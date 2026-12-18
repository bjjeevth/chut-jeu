/* =====================================================================
   BIBLE FAMILY GAMES — moteur multi-jeux (côté TV = autorité de la salle).

   La TV garde tout l'état : joueurs, équipes, phases, minuteur, scores.
   Les téléphones n'envoient que des actions ; la TV les vérifie (phase,
   délai, doublon) puis renvoie à chaque téléphone SA vue filtrée.
   Aucune bonne réponse n'est envoyée aux téléphones avant la révélation.

   Phases de la salle : lobby → setup → play → final
   Langue : l'organisateur choisit OBLIGATOIREMENT, avant chaque partie, « Français
   uniquement » (S.langMode = 'fr') ou « Bilingue français / tamoul » ('mix').
   Les menus restent toujours en français.
   Soirée familiale : S.evening = {list:[ids], idx, lang} enchaîne plusieurs jeux,
   les scores s'additionnent, le dernier jeu (finale) compte double.
   Chaque jeu gère ses propres sous-phases dans S.G (voir games/*.js).

   Interface d'un jeu (BFG.registerGame) :
     id, settings:[{k, label, opts:[{v,l}]}], defaults:{...}
     start(ctx)            prépare S.G et lance la première manche
     onTimer(ctx)          appelé quand le minuteur arrive à zéro
     onAction(ctx, p, m)   action d'un joueur (m.t === 'g')
     onNext(ctx)           bouton « Suivant » de l'animateur
     onPresence(ctx)       un joueur arrive/part (pour « tout le monde a répondu »)
     tv(ctx)               HTML de l'écran TV pendant le jeu
     phoneState(ctx, p)    données envoyées au téléphone du joueur p
     phone(v, P)           HTML du téléphone (exécuté sur le téléphone)
     phoneBind(root, P)    branchement des boutons du téléphone
   ===================================================================== */
(function(){
const BFG = window.BFG, A = () => BFG.audio, esc = BFG.esc;
const MAX_PLAYERS = 30, SAVE_KEY = 'bfg-host';

BFG.savedRoom = () => {
  const s = BFG.store.json(SAVE_KEY, null);
  return s && s.code && Date.now() - (s.saved || 0) < 12*3600e3 ? s : null;
};

BFG.startHost = function(opts = {}){
  const $app = document.getElementById('app');
  const newCode = () => Array.from({length:4}, () => 'ABCDEFGHJKMNPQRSTUVWXYZ'[Math.floor(Math.random()*23)]).join('');
  let S = opts.resume && BFG.savedRoom();
  if (S){
    for (const p of S.players) p.connected = false;
    S.langMode = BFG.normMode(S.langMode); S.hostAway = false;
    if (S.timer && S.timer.end){ S.timer.left = Math.max(1000, S.timer.end - S.saved); S.timer.end = 0; S.timer.paused = true }
  } else S = {
    v:1, code:newCode(), phase:'lobby', gameId:opts.gameId || null, settings:{}, teams:0,
    players:[], banned:[], timer:{end:0,total:1,paused:false,left:0}, G:null, langMode:null, games:0,
    evening: opts.evening && opts.evening.list && opts.evening.list.length ? {list:opts.evening.list.filter(id => BFG.GAMES[id]), idx:0, lang:BFG.normMode(opts.evening.lang)} : null
  };
  if (S.evening && !opts.resume){ S.gameId = S.evening.list[0]; S.langMode = S.evening.lang }
  if (S.gameId && !BFG.GAMES[S.gameId]) S.gameId = null;
  const pconn = new Map(), connP = new Map();     // joueur ↔ connexion (non sauvegardés)
  let netOk = false, netErr = '', showVol = false, lastKey = '', saveT = 0;

  const game = () => BFG.GAMES[S.gameId];
  const byId = id => S.players.find(p => p.id === id);
  const online = () => S.players.filter(p => p.connected);
  const chef = () => online()[0] || null;
  const evLast = () => !!(S.evening && S.evening.idx >= S.evening.list.length - 1);
  let canalLien = () => '';   // clé de salle (après le #) : uniquement dans le QR code
  const joinUrl = () => location.origin + location.pathname.replace(/games\/[^/]+\/(index\.html)?$/, '').replace(/index\.html$/, '') + '?p=' + S.code + (BFG.LOCAL ? '&local' : '') + (BFG.customBroker ? '&broker=' + encodeURIComponent(BFG.customBroker) : '') + canalLien();
  const secs = s => (BFG.FAST ? Math.min(s, 3) : s) * 1000;
  const sets = () => S.settings[S.gameId] || (S.settings[S.gameId] = {...(game() && game().defaults)});

  /* ----- Minuteur synchronisé ----- */
  function timer(ms, total){ S.timer = {end: ms ? Date.now() + ms : 0, total: total || ms || 1, paused:false, left:0} }
  function stopTimer(){ S.timer = {end:0, total:1, paused:false, left:0} }
  function timeLeft(){ const T = S.timer; return T.paused ? T.left : T.end ? Math.max(0, T.end - Date.now()) : 0 }
  function pause(){ const T = S.timer; if (T.paused || !T.end) return; T.left = Math.max(0, T.end - Date.now()); T.end = 0; T.paused = true; A().silence(); push() }
  function resume(){ const T = S.timer; if (!T.paused) return; T.end = Date.now() + T.left; T.paused = false; T.left = 0; push() }
  setInterval(() => {
    const T = S.timer;
    if (T.end && !T.paused && Date.now() >= T.end){ T.end = 0; const g = game(); if (S.phase === 'play' && g) g.onTimer(ctx); else push() }
  }, 120);

  /* ----- Scores ----- */
  function award(p, pts){ if (!p) return; if (pts > 0 && S.evening && evLast() && S.evening.list.length > 1) pts *= 2; p.score = Math.max(0, (p.score || 0) + pts); p.gain = (p.gain || 0) + pts }
  function resetGains(){ for (const p of S.players) p.gain = 0 }
  function teamList(){
    if (!S.teams) return [];
    return BFG.TEAMS.slice(0, S.teams).map((t, i) => {
      const mem = S.players.filter(p => p.team === i);
      return {...t, i, members:mem, score:mem.reduce((a, p) => a + (p.score || 0), 0), gain:mem.reduce((a, p) => a + (p.gain || 0), 0)};
    });
  }
  function balance(){
    if (!S.teams){ for (const p of S.players) p.team = null; return }
    BFG.shuffle(S.players).forEach((p, i) => { p.team = i % S.teams });
  }
  function smallestTeam(){
    const n = Array(S.teams).fill(0); for (const p of S.players) if (p.team != null && p.team < S.teams) n[p.team]++;
    return n.indexOf(Math.min(...n));
  }

  /* ----- Contexte donné aux jeux ----- */
  const ctx = {
    get S(){ return S }, get G(){ return S.G }, set G(v){ S.G = v },
    get set(){ return sets() }, get mode(){ return S.langMode },
    players: () => S.players, online, byId, teamList,
    timer:(sec, total) => timer(secs(sec), total ? secs(total) : 0), stopTimer, timeLeft, secs,
    get paused(){ return S.timer.paused },
    award, resetGains, push:() => push(), finish:() => finish(),
    sfx: n => A().sfx(n), music: m => A().music(m),
    get evening(){ return S.evening }, sendTo(p, m){ const c = pconn.get(p.id); if (c && p.connected) c.send(m) },
    L: o => BFG.bi(o, S.langMode), F: BFG.F,
    say(o, langs){                 // lit un texte {fr,ta} : français, puis tamoul en mode bilingue
      if (!BFG.prefs.voice || !o) return;
      const L = langs || (S.langMode === 'mix' ? ['fr','ta'] : ['fr']);
      A().speak(L.map(l => [BFG.tx(o, l), l]));
    }
  };

  /* ----- Déroulement de la salle ----- */
  function chooseGame(id){
    if (!BFG.GAMES[id] || (S.phase !== 'lobby' && S.phase !== 'setup')) return;
    if (S.evening) return;
    S.gameId = id; sets(); S.phase = 'setup'; S.langMode = null; A().sfx('click'); push();
  }
  function setLang(m){ if (S.phase !== 'setup' || S.evening) return; S.langMode = BFG.normMode(m); A().sfx('click'); push() }
  function startGame(){
    const g = game(); if (!g || S.phase !== 'setup') return;
    if (!online().length){ BFG.toast(BFG.F('waitPl')); return }
    if (!S.langMode){ BFG.toast('🌐 Choisissez d\'abord la langue de la partie.'); return }
    const meta = BFG.CATALOG.find(x => x.id === S.gameId), min = (meta && meta.min) || 1;
    if (online().length < min){ BFG.toast(`Il faut au moins ${min} joueurs pour ce jeu.`); return }
    if (!S.evening || S.evening.idx === 0) for (const p of S.players){ p.score = 0 }
    for (const p of S.players) p.gain = 0;
    if (S.teams) for (const p of S.players) if (p.team == null || p.team >= S.teams) p.team = smallestTeam();
    S.phase = 'play'; S.G = null; S.games++;
    g.start(ctx);
    if (S.phase === 'play') A().music((S.G && S.G.music) || 'quiz');
    push();
  }
  function finish(){
    stopTimer(); S.phase = 'final'; S.G && (S.G.done = true);
    A().music('fete'); A().sfx('win'); setTimeout(() => BFG.confetti(), 1800);
    const rk = BFG.rank(S.players), tl = BFG.rank(teamList());
    if (!S.evening || evLast()) BFG.history.add({at:Date.now(), game:S.evening ? 'soiree' : S.gameId, top:rk.slice(0,3).map(p => ({n:p.name, av:p.av, s:p.score})), team: tl[0] ? {n:tl[0].fr, e:tl[0].e, s:tl[0].score} : null, n:S.players.length});
    push();
  }
  function toLobby(){ stopTimer(); S.phase = 'lobby'; S.G = null; S.evening = null; S.langMode = null; for (const p of S.players){ p.score = 0; p.gain = 0 } A().music('calm'); push() }
  function again(){ stopTimer(); S.phase = 'setup'; S.G = null; if (!S.evening) S.langMode = null; A().music('calm'); push() }
  function evNext(){
    if (!S.evening || evLast() || S.phase !== 'final') return;
    S.evening.idx++; S.gameId = S.evening.list[S.evening.idx]; sets();
    stopTimer(); S.phase = 'setup'; S.G = null; A().music('calm'); A().sfx('round'); push();
  }
  function evRestart(){ if (!S.evening) return; S.evening.idx = 0; S.gameId = S.evening.list[0]; for (const p of S.players){ p.score = 0; p.gain = 0 } again() }

  function setOpt(k, v){
    if (S.phase !== 'setup') return;
    const g = game(), spec = (g.settings || []).find(s => s.k === k);
    if (k === 'teams'){ S.teams = [0,2,3,4].includes(+v) ? +v : 0; balance(); push(); return }
    if (!spec) return;
    const st = sets();
    if (spec.multi){
      const cur = new Set(st[k] || []);
      if (v === '*') st[k] = []; else { cur.has(v) ? cur.delete(v) : cur.add(v); st[k] = [...cur] }
    } else {
      const o = spec.opts.find(o => String(o.v) === String(v)); if (o) st[k] = o.v;
    }
    A().sfx('click'); push();
  }
  function cycleTeam(pid){
    const p = byId(pid); if (!p || !S.teams || S.phase !== 'setup') return;
    p.team = ((p.team ?? -1) + 1) % S.teams; push();
  }
  function kick(pid){
    const p = byId(pid); if (!p || (S.phase !== 'lobby' && S.phase !== 'setup')) return;
    const c = pconn.get(p.id); if (c) c.send({t:'kicked'});
    S.players = S.players.filter(x => x !== p); S.banned.push(p.id); pconn.delete(p.id); push();
  }
  function control(a){
    if (a === 'pause') pause();
    else if (a === 'resume') resume();
    else if (a === 'next' && S.phase === 'play' && game()){ if (S.timer.paused){ S.timer.paused = false } game().onNext(ctx); push() }
  }

  /* ----- Messages des téléphones ----- */
  function onMsg(c, m){
    if (!m || typeof m !== 'object') return;
    if (m.t === '__new'){ c.send({t:'who'}); return }
    if (m.t === 'join'){
      const id = String(m.id || '').slice(0, 40); if (!id) return;
      if (S.banned.includes(id)){ c.send({t:'kicked'}); return }
      let p = byId(id), ev = null;
      if (!p){
        if (S.players.length >= MAX_PLAYERS){ c.send({t:'refused', why:{fr:`La partie est pleine (${MAX_PLAYERS} joueurs maximum).`}}); return }
        const usedC = S.players.map(x => x.color);
        p = {id, color:BFG.COLORS.find(x => !usedC.includes(x)) || BFG.COLORS[S.players.length % BFG.COLORS.length], score:0, gain:0, team:null, joined:Date.now()};
        if (S.teams) p.team = smallestTeam();
        S.players.push(p); A().sfx('join'); ev = 'join';
      } else if (!p.connected && (p.lostShown || p.left)) ev = 'back';
      const usedA = S.players.filter(x => x !== p).map(x => x.av);
      let av = BFG.AVATARS.find(a => a.e === m.av && !usedA.includes(a.e));
      if (!av) av = BFG.AVATARS.find(a => a.e === p.av) || BFG.AVATARS.find(a => !usedA.includes(a.e)) || BFG.AVATARS[0];
      p.av = av.e; p.name = String(m.name || '').trim().slice(0, 14) || av.fr;
      const old = pconn.get(p.id); if (old && old !== c) connP.delete(old.id);
      clearTimeout(p.lostT); p.lostShown = false; p.left = false; p.offAt = 0;
      p.connected = true; pconn.set(p.id, c); connP.set(c.id, p.id);
      if (ev) news(ev, p);
      if (S.phase === 'play' && game() && game().onPresence) game().onPresence(ctx);
      push(); return;
    }
    const p = byId(connP.get(c.id)); if (!p){ c.send({t:'who'}); return }
    if (m.t === 'ctl'){ if (p === chef()) control(m.a); return }
    if (m.t === 'leave'){ leave(p, c); return }
    if (m.t === 'g' && S.phase === 'play' && game()) game().onAction(ctx, p, m);
  }
  function onClose(c){
    const p = byId(connP.get(c.id)); connP.delete(c.id);
    if (p && pconn.get(p.id) === c){
      // Déconnexion temporaire : le joueur garde sa place (salle comprise), son équipe et ses points.
      p.connected = false; pconn.delete(p.id); p.offAt = Date.now();
      clearTimeout(p.lostT);
      p.lostT = setTimeout(() => { if (!p.connected && !p.left && S.players.includes(p)){ p.lostShown = true; news('lost', p) } }, 4000);
      if (S.phase === 'play' && game() && game().onPresence) game().onPresence(ctx);
      push();
    }
  }
  /* ----- Présence : annonces, départs volontaires, panneau de l'organisateur ----- */
  function news(kind, p){
    BFG.Presence.event(kind, p.name);
    const txt = BFG.Presence.plain(kind, p.name);
    for (const o of S.players){ const c = pconn.get(o.id); if (o !== p && o.connected && c) c.send({t:'news', txt}) }
    BFG.Presence.refresh();
  }
  function leave(p, c){
    clearTimeout(p.lostT);
    connP.delete(c.id); pconn.delete(p.id);
    p.connected = false; p.left = true; p.offAt = Date.now();
    if (S.phase === 'lobby' || S.phase === 'setup') S.players = S.players.filter(x => x !== p);
    news('left', p);
    if (S.phase === 'play' && game() && game().onPresence) game().onPresence(ctx);
    push();
  }
  function openPlayers(){
    const inGame = S.phase === 'play';
    BFG.Presence.openPanel({
      note: inGame ? 'Partie en cours : un joueur déconnecté garde son équipe et ses points, et retrouve sa place en revenant. Sans réponse, il marque 0 point.'
        : 'La salle reste ouverte : les joueurs arrivent quand ils veulent.',
      players: () => S.players.map(p => ({id:p.id, name:p.name, av:p.av, color:p.color, status: p.left ? 'left' : p.connected ? 'on' : 'off', since:p.offAt,
        info: inGame || S.phase === 'final' ? (p.score || 0) + ' pts' : 'dans la salle'})),
      canKick: () => S.phase === 'lobby' || S.phase === 'setup',
      onKick: id => { const p = byId(id); if (p){ clearTimeout(p.lostT); kick(id); news('kick', p) } },
      onNudge: id => { const c = pconn.get(id); if (c) c.send({t:'nudge'}) },
      actions: [...(inGame ? [{label:'Terminer la partie', confirm:'Vraiment terminer ?', cls:'danger', run:finish}] : []),
        {label:'Fermer le salon pour tout le monde', confirm:'Fermer le salon ? Tous les téléphones seront déconnectés.', cls:'danger', run:closeRoom}]
    });
  }

  /* ----- Bouton HOME de la TV : quitter l'écran principal sans casser la partie des autres ----- */
  const goHome = () => { location.href = BFG.homeUrl() };
  function broadcast(m){ for (const p of S.players){ const c = pconn.get(p.id); if (c && p.connected) c.send(m) } }
  function hostLeave(){
    // La partie est mise en pause et sauvegardée : l'organisateur peut la reprendre (« Reprendre la salle »).
    if (S.timer.end && !S.timer.paused) pause();
    S.hostAway = true; broadcast({t:'hostAway'});
    clearTimeout(saveT); BFG.store.set(SAVE_KEY, JSON.stringify(snapshot()));
    setTimeout(() => { try { net && net.end() } catch(e){} goHome() }, 500);
  }
  function closeRoom(){
    S.closed = true; clearTimeout(saveT); broadcast({t:'closed'}); BFG.store.del(SAVE_KEY);
    setTimeout(() => { try { net && net.end() } catch(e){} goHome() }, 500);
  }
  function askEnd(){
    A().unlock();
    const btns = [{label:'Non, continuer', cls:'gold'}];
    if (S.phase === 'play') btns.push({label:'Afficher le classement final', cls:'sky', run:finish});
    btns.push({label:'Oui, terminer et fermer le salon', cls:'danger', run:closeRoom});
    BFG.modal({icon:'⏹', title:'Terminer la partie et fermer le salon ?', text:'Tous les téléphones seront prévenus et déconnectés ; la partie ne restera pas ouverte dans le vide.', buttons:btns});
  }
  function askHome(){
    A().unlock();
    if (!S.players.length) return closeRoom();
    BFG.confirmHome(hostLeave, [{label:'Fermer le salon pour tout le monde', cls:'danger small', run:() =>
      BFG.modal({icon:'🚪', title:'Fermer le salon ?', text:'Tous les joueurs seront déconnectés et la partie ne pourra pas être reprise.',
        buttons:[{label:'Non, garder le salon', cls:'gold'}, {label:'Oui, fermer le salon', cls:'danger', run:closeRoom}]})}]);
    document.querySelector('.bfg-modal .box').insertAdjacentHTML('beforeend', '<p class="dim small">« Quitter » met la partie en pause : les joueurs gardent leurs points et vous pourrez la reprendre depuis l\'accueil (« Reprendre la salle »).</p>');
  }

  /* ----- Envoi de l'état à chaque téléphone ----- */
  const pub = p => ({id:p.id, name:p.name, av:p.av, color:p.color, team:p.team, score:p.score || 0, gain:p.gain || 0, on:!!p.connected});
  function push(){
    const g = game(), ch = chef(), T = S.timer;
    const timerOut = {left: timeLeft(), total: T.total, paused: T.paused, on: !!(T.end || T.paused)};
    const ranked = BFG.rank(S.players.map(pub));
    const teams = teamList().map(t => ({i:t.i, e:t.e, fr:t.fr, ta:t.ta, c:t.c, score:t.score, gain:t.gain}));
    const ev = S.evening ? {idx:S.evening.idx, n:S.evening.list.length, list:S.evening.list, last:evLast()} : null;
    const base = {t:'state', code:S.code, phase:S.phase, gameId:S.gameId, mode:S.langMode || 'fr', teams, ranked, timer:timerOut, n:S.players.length, ev};
    for (const p of S.players){
      const c = pconn.get(p.id); if (!p.connected || !c) continue;
      let view = null;
      if (S.phase === 'play' && g && S.G) try { view = g.phoneState(ctx, p) } catch(e){ console.error(e) }
      c.send({...base, me:pub(p), chef: ch === p, view});
    }
    render(); save(); BFG.Presence.refresh();
  }
  const snapshot = () => ({...S, saved:Date.now(), players:S.players.map(({lostT, ...p}) => ({...p}))});
  function save(){
    if (S.closed) return;
    clearTimeout(saveT);
    saveT = setTimeout(() => { if (!S.closed) BFG.store.set(SAVE_KEY, JSON.stringify(snapshot())) }, 300);
  }

  /* ----- Affichage TV (interface entièrement en français) ----- */
  const F = BFG.F, L = o => BFG.bi(o, S.langMode || 'fr');
  const modeChip = () => S.langMode ? `<span class="chip lang">${BFG.MODES[S.langMode].e} ${S.langMode === 'fr' ? 'Français' : 'Bilingue'}</span>` : '';
  const evChip = () => S.evening ? `<span class="chip ev">🎉 Soirée · jeu ${S.evening.idx + 1}/${S.evening.list.length}${evLast() && S.evening.list.length > 1 ? ' · finale x2' : ''}</span>` : '';
  function header(extra=''){
    const g = BFG.CATALOG.find(x => x.id === S.gameId);
    return `<header>
      <div class="row">${BFG.homeBtn()}${BFG.logo('inline')}${g && S.phase !== 'lobby' ? `<span class="chip">${g.art.split(' ')[0]} ${esc(g.name.fr)}</span>` : ''}${S.phase === 'play' || S.phase === 'final' ? modeChip() : ''}${evChip()}</div>
      <div class="hinfo">${extra}
        <span class="chip">🔑 ${S.code}</span><button class="tool pr-open" data-a="players" title="Joueurs : connectés, déconnectés, partis">👥 ${online().length}</button>
        ${netErr ? `<span class="err">${esc(netErr)}</span>` : netOk ? '' : '<span class="chip">⏳</span>'}
        <button class="tool" data-a="vol" title="Son">${BFG.prefs.mute ? '🔇' : '🔊'}</button>
        <button class="tool" data-a="fs" title="Plein écran">⛶</button>
        <button class="endbtn" data-a="end" title="Terminer la partie et fermer le salon">⏹ Terminer la partie</button>
        ${S.phase !== 'lobby' && !S.evening ? `<button class="tool" data-a="lobby" title="Changer de jeu (les joueurs restent dans le salon)">🎮</button>` : ''}
      </div></header>
      ${showVol ? `<div class="vol panel">
        <label>🎵 Musique<input type="range" min="0" max="1" step=".05" value="${BFG.prefs.music}" data-vol="music"></label>
        <label>🔔 Effets<input type="range" min="0" max="1" step=".05" value="${BFG.prefs.sfx}" data-vol="sfx"></label>
        <div class="row"><button class="small ghost" data-a="mute">${BFG.prefs.mute ? '🔊 Remettre le son' : '🔇 Couper le son'}</button>
        <button class="small ghost" data-a="voice">${BFG.prefs.voice ? '🗣️ Voix : oui' : '🗣️ Voix : non'}</button></div></div>` : ''}`;
  }
  function qrSvg(){
    try { const qr = qrcode(0, 'M'); qr.addData(joinUrl()); qr.make(); return qr.createSvgTag({cellSize:6, margin:2, scalable:true}) }
    catch(e){ return '<div style="font-size:60px;display:grid;place-items:center;height:100%">📱</div>' }
  }
  function joinBox(){
    return `<div class="joinbox enter"><div class="qr">${qrSvg()}</div>
      <div style="display:flex;flex-direction:column;gap:8px;text-align:left"><div class="how">${F('scan')}</div>
      <div class="code">${S.code}</div><div class="how">${F('orType')}</div><div class="url">${esc(joinUrl().replace(/^https?:\/\//, '').replace(/\?.*$/, ''))}</div></div></div>`;
  }
  function plist(extra = () => ''){
    const ps = S.players;
    return ps.length ? `<div class="pls ${ps.length > 16 ? 'many' : ''}">${ps.map(p => BFG.avatar(p, (p.connected ? '' : 'off ') + 'pop', extra(p))).join('')}</div>`
      : `<p class="dim float">${F('waitPl')}</p>`;
  }
  const kickX = p => `<button class="x" data-a="kick" data-id="${esc(p.id)}" title="Retirer">✕</button>`;
  function viewLobby(){
    return `<div class="screen tv">${header()}
      <main><div class="lobbygrid">
        <div style="display:flex;flex-direction:column;gap:16px">${joinBox()}
          <div class="panel"><h3 style="margin-bottom:10px">👥 Joueurs dans le salon (${online().length})${S.players.length > online().length ? ` <span class="dim" style="font-size:.7em">· ${S.players.length - online().length} en reconnexion 📶</span>` : ''}</h3>${plist(kickX)}
          <p class="dim small">Le salon reste ouvert : chacun peut arriver quand il veut, jusqu'à ${MAX_PLAYERS} joueurs.</p></div></div>
        <div style="display:flex;flex-direction:column;gap:12px"><h2 class="big" style="font-size:clamp(24px,2.4vw,40px)">🎮 ${F('chooseGame')}</h2>
          <div class="cards">${BFG.CATALOG.map(g => BFG.gameCard(g, {tv:true, sel:S.gameId === g.id})).join('')}</div></div>
      </div></main></div>`;
  }
  function langPanel(){
    if (S.evening) return `<div class="panel langpanel locked"><div class="lab">🌐 Langue de la soirée</div><div class="modes"><div class="mode on"><b>${BFG.MODES[S.langMode].e} ${BFG.MODES[S.langMode].label}</b><span>Choisie au début de la soirée, gardée pour tous les jeux.</span></div></div></div>`;
    return `<div class="panel langpanel ${S.langMode ? '' : 'need'}"><div class="lab">🌐 Langue de la partie <span class="chip ${S.langMode ? '' : 'warn'}">${S.langMode ? 'choisie' : 'à choisir'}</span></div>
      <div class="modes">${Object.entries(BFG.MODES).map(([k, m]) => `<button class="mode ${S.langMode === k ? 'on' : ''}" data-a="langmode" data-v="${k}"><b>${m.e} ${m.label}</b><span>${m.desc}</span></button>`).join('')}</div>
      <p class="dim small">Le choix s'applique à tous les joueurs pour toute la partie. Les menus restent en français.${S.langMode === 'mix' ? ' ⚠️ Les textes tamouls ont été rédigés sans relecture par un tamoulophone : ils sont marqués « à vérifier ».' : ''}</p></div>`;
  }
  function viewSetup(){
    const g = game(), meta = BFG.CATALOG.find(x => x.id === S.gameId), st = sets();
    const seg = (k, opts, cur, multi) => `<div class="seg">${opts.map(o => `<button data-a="set" data-k="${k}" data-v="${esc(o.v)}" class="${(multi ? (cur || []).includes(o.v) : String(cur) === String(o.v)) ? 'on' : ''}">${F(o.l)}</button>`).join('')}${multi ? `<button data-a="set" data-k="${k}" data-v="*" class="${!(cur || []).length ? 'on' : ''}">Tous</button>` : ''}</div>`;
    const teamsOpts = [{v:0, l:BFG.UI.solo}, {v:2, l:'2 équipes'}, {v:3, l:'3 équipes'}, {v:4, l:'4 équipes'}];
    const tl = teamList(), min = meta.min || 1, enough = online().length >= min;
    const settings = (g.settings || []).filter(s => !s.when || s.when(st));
    return `<div class="screen tv">${header()}
      <main><h2 class="big enter">${meta.art.split(' ')[0]} ${esc(meta.name.fr)}</h2>
      ${meta.rules ? `<p class="rules">${esc(meta.rules)}</p>` : ''}
      <div class="setup">
        <div style="display:flex;flex-direction:column;gap:12px">${langPanel()}
        <div class="panel">${settings.map(s => `<div class="opt-line"><span class="lab">${F(s.label)}</span>${seg(s.k, s.opts, st[s.k], s.multi)}</div>`).join('')}</div></div>
        <div style="display:flex;flex-direction:column;gap:12px">
          ${g.noTeams ? '' : `<div class="panel"><div class="opt-line"><span class="lab">👥 ${F('teams')}</span>${seg('teams', teamsOpts, S.teams)}</div>
          ${S.teams ? `<div class="teams">${tl.map(t => `<div class="team" style="--tc:${t.c}"><h3>${t.e} ${esc(t.fr)}</h3><div class="pls">${t.members.map(p => BFG.avatar(p, p.connected ? '' : 'off')).join('')}</div></div>`).join('')}</div>
            <div class="row center" style="margin-top:8px"><button class="small ghost" data-a="balance">🔀 Répartir au hasard</button><span class="dim small">Touchez un joueur pour changer son équipe</span></div>`
            : plist(kickX)}</div>`}
          ${g.noTeams ? `<div class="panel">${plist(kickX)}</div>` : ''}
          <div class="panel" style="display:flex;gap:12px;align-items:center">${joinBoxMini()}</div>
          ${!enough ? `<p class="err">Il faut au moins ${min} joueurs connectés pour ce jeu.</p>` : !S.langMode ? `<p class="err">🌐 Choisissez la langue de la partie pour pouvoir démarrer.</p>` : ''}
          <div class="btns gobar">${S.evening ? '' : `<button class="ghost" data-a="lobby">← ${F('back')}</button>`}<button class="gold" data-a="start" ${online().length && S.langMode && enough ? '' : 'disabled'}>▶ ${F('start')}</button></div>
        </div></div></main></div>`;
  }
  function joinBoxMini(){
    return `<div class="qr" style="width:90px;background:#fff;border-radius:12px;padding:4px">${qrSvg()}</div><div style="text-align:left"><div class="dim small">Encore des joueurs ? Code</div><div class="code" style="font-size:44px;color:var(--gold)">${S.code}</div></div>`;
  }
  function viewPlay(){
    const g = game(); let body = '';
    try { body = g.tv(ctx) } catch(e){ console.error(e); body = `<p class="err">${esc(e.message)}</p>` }
    const ctl = `<button class="tool" data-a="${S.timer.paused ? 'resume' : 'pause'}" title="${S.timer.paused ? 'Reprendre' : 'Pause'}">${S.timer.paused ? '▶' : '⏸'}</button><button class="tool" data-a="next" title="Suivant">⏭</button>`;
    return `<div class="screen tv playing">${header(ctl)}<main>${body}</main></div>${S.timer.paused ? `<div class="pausebar" data-a="resume">⏸ ${F('paused')}<div style="font-size:.35em" class="dim">Touchez pour reprendre</div></div>` : ''}`;
  }
  function viewFinal(){
    const rk = BFG.rank(S.players), tl = BFG.rank(teamList());
    const evMid = S.evening && !evLast(), evEnd = S.evening && evLast();
    const nextMeta = evMid && BFG.CATALOG.find(x => x.id === S.evening.list[S.evening.idx + 1]);
    const st = (p, cls) => p ? `<div class="step ${cls}">${BFG.avatar(p)}<div class="pts">${p.score} pts</div><div class="block">${cls.slice(1)}</div></div>` : `<div class="step ${cls}"></div>`;
    const top = [rk.find(p => p.rk === 1), rk.filter(p => p.rk <= 2)[1] || rk[1], rk[2]];
    const extra = game() && game().finalTv ? game().finalTv(ctx) : '';
    const title = evMid ? `📊 Classement après le jeu ${S.evening.idx + 1} / ${S.evening.list.length}` : evEnd ? '🏆 Classement général de la soirée' : '🏆 ' + F('final');
    return `<div class="screen tv">${header()}<main>
      <h2 class="big enter">${title}</h2>${extra}
      ${S.teams && tl[0] ? `<div class="panel enter" style="border-top:8px solid ${tl[0].c}"><div class="dim">${evMid ? 'Équipe en tête' : F('winTeam')}</div><div class="big">${tl[0].e} ${esc(tl[0].fr)} · ${tl[0].score} pts</div>${tl.length > 1 && tl[1].score === tl[0].score ? `<div>Égalité !</div>` : ''}</div>` : ''}
      <div class="podium">${st(top[1], 's2')}${st(top[0], 's1')}${st(top[2], 's3')}</div>
      ${rk.length > 3 ? `<div class="board">${rk.slice(3).map((p, i) => `<div class="r" style="animation-delay:${2.2 + i*.1}s"><span class="rk">${p.rk}</span><div class="av" style="--c:${p.color}">${p.av}</div>${esc(p.name)}<span class="pts">${p.score}</span></div>`).join('')}</div>` : ''}
      <div class="btns">${evMid ? `<button class="gold" data-a="evnext">▶ Jeu suivant : ${nextMeta.art.split(' ')[0]} ${esc(nextMeta.name.fr)}${S.evening.idx + 1 === S.evening.list.length - 1 ? ' (finale x2)' : ''}</button>`
        : evEnd ? `<button class="gold" data-a="evrestart">🔁 Recommencer la soirée</button><button class="sky" data-a="lobby">🎮 Autre jeu</button>`
        : `<button class="gold" data-a="again">🔁 ${F('again')}</button><button class="sky" data-a="lobby">🎮 ${F('otherGame')}</button>`}</div>
    </main></div>`;
  }
  function render(){
    const key = S.phase + '|' + (S.G ? S.G.key || '' : '') + '|' + S.gameId;
    const still = key === lastKey; lastKey = key;
    BFG.mood(S.phase === 'final' ? 'win' : S.phase === 'play' ? (S.G && S.G.mood) || 'quiz' : 'lobby');
    const y = scrollY;
    $app.innerHTML = S.phase === 'lobby' ? viewLobby() : S.phase === 'setup' ? viewSetup() : S.phase === 'play' ? viewPlay() : viewFinal();
    $app.classList.toggle('still', still);
    if (still) scrollTo(0, y);
    const g = game(); if (S.phase === 'play' && g && g.tvBind) g.tvBind($app, ctx);
    BFG.setTimer({left:timeLeft(), total:S.timer.total, paused:S.timer.paused});
  }
  BFG.onSecond = sec => { if (S.phase === 'play' && sec > 0 && sec <= 5 && S.G && S.G.ticking) A().sfx('tick') };

  $app.addEventListener('click', e => {
    const b = e.target.closest('[data-a]'); const pl = e.target.closest('.team .pl');
    if (pl && !b){ cycleTeam(pl.dataset.pid); return }
    if (!b) { const card = e.target.closest('.gcard[data-id]'); if (card && S.phase === 'lobby' && !card.classList.contains('soon')) chooseGame(card.dataset.id); return }
    if (S.closed) return;
    A().unlock();
    const a = b.dataset.a;
    if (a === 'home') askHome();
    else if (a === 'end') askEnd();
    else if (a === 'play') chooseGame(b.dataset.id);
    else if (a === 'langmode') setLang(b.dataset.v);
    else if (a === 'evnext') evNext();
    else if (a === 'evrestart') evRestart();
    else if (a === 'set') setOpt(b.dataset.k, b.dataset.v);
    else if (a === 'start') startGame();
    else if (a === 'kick'){ const p = byId(b.dataset.id); if (p){ clearTimeout(p.lostT); kick(b.dataset.id); news('kick', p) } }
    else if (a === 'players') openPlayers();
    else if (a === 'balance'){ balance(); push() }
    else if (a === 'lobby') toLobby();
    else if (a === 'again') again();
    else if (a === 'pause') pause();
    else if (a === 'resume') resume();
    else if (a === 'next') control('next');
    else if (a === 'vol'){ showVol = !showVol; render() }
    else if (a === 'mute'){ BFG.prefs.mute = !BFG.prefs.mute; BFG.savePrefs(); A().apply(); render() }
    else if (a === 'voice'){ BFG.prefs.voice = !BFG.prefs.voice; BFG.savePrefs(); if (!BFG.prefs.voice) A().silence(); render() }
    else if (a === 'fs'){ try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen() } catch(e){} }
    else if (a === 'g' && game() && game().tvAction) game().tvAction(ctx, b.dataset);
  });
  $app.addEventListener('input', e => {
    const k = e.target.dataset.vol; if (!k) return;
    BFG.prefs[k] = +e.target.value; BFG.savePrefs(); A().apply();
  });

  let net;
  function openNet(){
    net = BFG.makeHost(S.code, {msg:onMsg, close:onClose,
      ready:() => { netOk = true; netErr = ''; render() },
      error:() => { netErr = 'Connexion perdue, nouvelle tentative…'; netOk = false; render() }}, !!opts.resume);
    canalLien = () => net && net.lien ? net.lien() : '';
  }
  
  openNet(); A().unlock(); A().music(S.phase === 'play' ? 'quiz' : 'calm');
  if (!opts.resume && S.gameId && S.phase === 'lobby') S.phase = 'setup';
  if (opts.resume && S.phase === 'play') setTimeout(() => BFG.toast('↩️ Salle reprise : la partie est en pause. Touchez ▶ pour continuer.'), 400);
  push();
  BFG.keepAwake();
  window.__bfgHost = {get S(){ return S }, ctx, push, askHome, closeRoom, hostLeave, lien:() => joinUrl()};   // pour les tests automatiques
};
})();

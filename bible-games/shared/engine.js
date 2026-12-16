/* =====================================================================
   BIBLE FAMILY GAMES — moteur multi-jeux (côté TV = autorité de la salle).

   La TV garde tout l'état : joueurs, équipes, phases, minuteur, scores.
   Les téléphones n'envoient que des actions ; la TV les vérifie (phase,
   délai, doublon) puis renvoie à chaque téléphone SA vue filtrée.
   Aucune bonne réponse n'est envoyée aux téléphones avant la révélation.

   Phases de la salle : lobby → setup → play → final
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
    if (S.timer && S.timer.end){ S.timer.left = Math.max(1000, S.timer.end - S.saved); S.timer.end = 0; S.timer.paused = true }
  } else S = {
    v:1, code:newCode(), phase:'lobby', gameId:opts.gameId || null, settings:{}, teams:0,
    players:[], banned:[], timer:{end:0,total:1,paused:false,left:0}, G:null, langMode:BFG.prefs.tvLang || 'mix', games:0
  };
  if (S.gameId && !BFG.GAMES[S.gameId]) S.gameId = null;
  const pconn = new Map(), connP = new Map();     // joueur ↔ connexion (non sauvegardés)
  let netOk = false, netErr = '', showVol = false, lastKey = '', saveT = 0;

  const game = () => BFG.GAMES[S.gameId];
  const byId = id => S.players.find(p => p.id === id);
  const online = () => S.players.filter(p => p.connected);
  const chef = () => online()[0] || null;
  const joinUrl = () => location.origin + location.pathname.replace(/games\/[^/]+\/(index\.html)?$/, '').replace(/index\.html$/, '') + '?p=' + S.code + (BFG.LOCAL ? '&local' : '') + (BFG.customBroker ? '&broker=' + encodeURIComponent(BFG.customBroker) : '');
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
  function award(p, pts){ if (!p) return; p.score = Math.max(0, (p.score || 0) + pts); p.gain = (p.gain || 0) + pts }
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
    say(o, langs){                 // lit un texte {fr,ta} selon le mode de langue de la TV
      if (!BFG.prefs.voice) return;
      const L = langs || (S.langMode === 'mix' ? ['fr','ta'] : [S.langMode]);
      A().speak(L.map(l => [BFG.tx(o, l), l]));
    }
  };

  /* ----- Déroulement de la salle ----- */
  function chooseGame(id){
    if (!BFG.GAMES[id] || (S.phase !== 'lobby' && S.phase !== 'setup')) return;
    S.gameId = id; sets(); S.phase = 'setup'; A().sfx('click'); push();
  }
  function startGame(){
    const g = game(); if (!g || S.phase !== 'setup') return;
    if (!online().length){ BFG.toast(BFG.bi('waitPl')); return }
    for (const p of S.players){ p.score = 0; p.gain = 0 }
    if (S.teams) for (const p of S.players) if (p.team == null || p.team >= S.teams) p.team = smallestTeam();
    S.phase = 'play'; S.G = null; S.games++;
    g.start(ctx); push();
  }
  function finish(){
    stopTimer(); S.phase = 'final'; S.G && (S.G.done = true);
    A().music('fete'); A().sfx('win'); setTimeout(() => BFG.confetti(), 1800);
    const rk = BFG.rank(S.players), tl = BFG.rank(teamList());
    BFG.history.add({at:Date.now(), game:S.gameId, top:rk.slice(0,3).map(p => ({n:p.name, av:p.av, s:p.score})), team: tl[0] ? {n:tl[0].fr, e:tl[0].e, s:tl[0].score} : null, n:S.players.length});
    push();
  }
  function toLobby(){ stopTimer(); S.phase = 'lobby'; S.G = null; for (const p of S.players){ p.score = 0; p.gain = 0 } A().music('calm'); push() }
  function again(){ stopTimer(); S.phase = 'setup'; S.G = null; A().music('calm'); push() }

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
        if (S.players.length >= MAX_PLAYERS){ c.send({t:'refused', why:{fr:`La partie est pleine (${MAX_PLAYERS} joueurs maximum).`, ta:`இடம் இல்லை (அதிகபட்சம் ${MAX_PLAYERS} பேர்).`}}); return }
        const usedC = S.players.map(x => x.color);
        p = {id, color:BFG.COLORS.find(x => !usedC.includes(x)) || BFG.COLORS[S.players.length % BFG.COLORS.length], score:0, gain:0, team:null, joined:Date.now()};
        if (S.teams) p.team = smallestTeam();
        S.players.push(p); A().sfx('join'); ev = 'join';
      } else if (!p.connected && (p.lostShown || p.left)) ev = 'back';
      const usedA = S.players.filter(x => x !== p).map(x => x.av);
      let av = BFG.AVATARS.find(a => a.e === m.av && !usedA.includes(a.e));
      if (!av) av = BFG.AVATARS.find(a => a.e === p.av) || BFG.AVATARS.find(a => !usedA.includes(a.e)) || BFG.AVATARS[0];
      p.av = av.e; p.name = String(m.name || '').trim().slice(0, 14) || av.fr;
      p.lang = BFG.LANGS[m.lang] ? m.lang : (p.lang || 'fr');
      const old = pconn.get(p.id); if (old && old !== c) connP.delete(old.id);
      clearTimeout(p.lostT); p.lostShown = false; p.left = false; p.offAt = 0;
      p.connected = true; pconn.set(p.id, c); connP.set(c.id, p.id);
      if (ev) news(ev, p);
      if (S.phase === 'play' && game() && game().onPresence) game().onPresence(ctx);
      push(); return;
    }
    const p = byId(connP.get(c.id)); if (!p){ c.send({t:'who'}); return }
    if (m.t === 'lang' && BFG.LANGS[m.lang]){ p.lang = m.lang; push(); return }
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
      actions: inGame ? [{label:'Terminer la partie', confirm:'Vraiment terminer ?', cls:'danger', run:finish}] : []
    });
  }

  /* ----- Envoi de l'état à chaque téléphone ----- */
  const pub = p => ({id:p.id, name:p.name, av:p.av, color:p.color, team:p.team, score:p.score || 0, gain:p.gain || 0, on:!!p.connected, lang:p.lang});
  function push(){
    const g = game(), ch = chef(), T = S.timer;
    const timerOut = {left: timeLeft(), total: T.total, paused: T.paused, on: !!(T.end || T.paused)};
    const ranked = BFG.rank(S.players.map(pub));
    const teams = teamList().map(t => ({i:t.i, e:t.e, fr:t.fr, ta:t.ta, c:t.c, score:t.score, gain:t.gain}));
    const base = {t:'state', code:S.code, phase:S.phase, gameId:S.gameId, mode:S.langMode, teams, ranked, timer:timerOut, n:S.players.length};
    for (const p of S.players){
      const c = pconn.get(p.id); if (!p.connected || !c) continue;
      let view = null;
      if (S.phase === 'play' && g && S.G) try { view = g.phoneState(ctx, p) } catch(e){ console.error(e) }
      c.send({...base, me:pub(p), chef: ch === p, view});
    }
    render(); save(); BFG.Presence.refresh();
  }
  function save(){
    clearTimeout(saveT);
    saveT = setTimeout(() => {
      const copy = {...S, saved:Date.now(), players:S.players.map(({lostT, ...p}) => ({...p}))};
      BFG.store.set(SAVE_KEY, JSON.stringify(copy));
    }, 300);
  }

  /* ----- Affichage TV ----- */
  const L = o => BFG.bi(o, S.langMode);
  function header(extra=''){
    const g = BFG.CATALOG.find(x => x.id === S.gameId);
    return `<header>
      <div class="row">${BFG.logo('inline')}${g && S.phase !== 'lobby' ? `<span class="chip">${g.art.split(' ')[0]} ${L(g.name)}</span>` : ''}</div>
      <div class="hinfo">${extra}
        <span class="chip">🔑 ${S.code}</span><button class="tool pr-open" data-a="players" title="Joueurs : connectés, déconnectés, partis">👥 ${online().length}</button>
        ${netErr ? `<span class="err">${esc(netErr)}</span>` : netOk ? '' : '<span class="chip">⏳</span>'}
        <button class="tool" data-a="lang" title="Langue de l'écran">${S.langMode === 'fr' ? 'FR' : S.langMode === 'ta' ? 'தமிழ்' : 'FR+த'}</button>
        <button class="tool" data-a="vol" title="Son">${BFG.prefs.mute ? '🔇' : '🔊'}</button>
        <button class="tool" data-a="fs" title="Plein écran">⛶</button>
        ${S.phase !== 'lobby' ? `<button class="tool" data-a="lobby" title="Retour à la salle">🏠</button>` : ''}
      </div></header>
      ${showVol ? `<div class="vol panel">
        <label>🎵 ${L({fr:'Musique', ta:'இசை'})}<input type="range" min="0" max="1" step=".05" value="${BFG.prefs.music}" data-vol="music"></label>
        <label>🔔 ${L({fr:'Effets', ta:'ஒலிகள்'})}<input type="range" min="0" max="1" step=".05" value="${BFG.prefs.sfx}" data-vol="sfx"></label>
        <div class="row"><button class="small ghost" data-a="mute">${BFG.prefs.mute ? '🔊 Remettre le son' : '🔇 Couper le son'}</button>
        <button class="small ghost" data-a="voice">${BFG.prefs.voice ? '🗣️ Voix : oui' : '🗣️ Voix : non'}</button></div></div>` : ''}`;
  }
  function qrSvg(){
    try { const qr = qrcode(0, 'M'); qr.addData(joinUrl()); qr.make(); return qr.createSvgTag({cellSize:6, margin:2, scalable:true}) }
    catch(e){ return '<div style="font-size:60px;display:grid;place-items:center;height:100%">📱</div>' }
  }
  function joinBox(){
    return `<div class="joinbox enter"><div class="qr">${qrSvg()}</div>
      <div style="display:flex;flex-direction:column;gap:8px;text-align:left"><div class="how">${L('scan')}</div>
      <div class="code">${S.code}</div><div class="how">${L('orType')}</div><div class="url">${esc(joinUrl().replace(/^https?:\/\//, '').replace(/\?.*$/, ''))}</div></div></div>`;
  }
  function plist(extra = () => ''){
    const ps = S.players;
    return ps.length ? `<div class="pls ${ps.length > 16 ? 'many' : ''}">${ps.map(p => BFG.avatar(p, (p.connected ? '' : 'off ') + 'pop', extra(p))).join('')}</div>`
      : `<p class="dim float">${L('waitPl')}</p>`;
  }
  function viewLobby(){
    return `<div class="screen tv">${header()}
      <main><div class="lobbygrid">
        <div style="display:flex;flex-direction:column;gap:16px">${joinBox()}
          <div class="panel"><h3 style="margin-bottom:10px">👥 ${L('players')} (${online().length})${S.players.length > online().length ? ` <span class="dim" style="font-size:.7em">· ${S.players.length - online().length} en reconnexion 📶</span>` : ''}</h3>${plist(p => `<button class="x" data-a="kick" data-id="${esc(p.id)}" title="Retirer">✕</button>`)}</div></div>
        <div style="display:flex;flex-direction:column;gap:12px"><h2 class="big" style="font-size:clamp(24px,2.4vw,40px)">🎮 ${L('chooseGame')}</h2>
          <div class="cards">${BFG.CATALOG.map(g => BFG.gameCard(g, {lang:S.langMode, tv:true, sel:S.gameId === g.id})).join('')}</div></div>
      </div></main></div>`;
  }
  function viewSetup(){
    const g = game(), meta = BFG.CATALOG.find(x => x.id === S.gameId), st = sets();
    const seg = (k, opts, cur, multi) => `<div class="seg">${opts.map(o => `<button data-a="set" data-k="${k}" data-v="${esc(o.v)}" class="${(multi ? (cur || []).includes(o.v) : String(cur) === String(o.v)) ? 'on' : ''}">${L(o.l)}</button>`).join('')}${multi ? `<button data-a="set" data-k="${k}" data-v="*" class="${!(cur || []).length ? 'on' : ''}">${L({fr:'Tous', ta:'அனைத்தும்'})}</button>` : ''}</div>`;
    const teamsOpts = [{v:0, l:BFG.UI.solo}, {v:2, l:{fr:'2 équipes', ta:'2 அணிகள்'}}, {v:3, l:{fr:'3 équipes', ta:'3 அணிகள்'}}, {v:4, l:{fr:'4 équipes', ta:'4 அணிகள்'}}];
    const tl = teamList();
    return `<div class="screen tv">${header()}
      <main><h2 class="big enter">${meta.art.split(' ')[0]} ${L(meta.name)}</h2>
      <div class="setup">
        <div class="panel">${(g.settings || []).map(s => `<div class="opt-line"><span class="lab">${esc(s.label.fr)}${S.langMode !== 'fr' ? `<span class="ta">${esc(s.label.ta)}</span>` : ''}</span>${seg(s.k, s.opts, st[s.k], s.multi)}</div>`).join('')}</div>
        <div style="display:flex;flex-direction:column;gap:12px">
          <div class="panel"><div class="opt-line"><span class="lab">👥 ${esc(BFG.UI.teams.fr)}<span class="ta">${esc(BFG.UI.teams.ta)}</span></span>${seg('teams', teamsOpts, S.teams)}</div>
          ${S.teams ? `<div class="teams">${tl.map(t => `<div class="team" style="--tc:${t.c}"><h3>${t.e} ${L(t)}</h3><div class="pls">${t.members.map(p => BFG.avatar(p, p.connected ? '' : 'off')).join('')}</div></div>`).join('')}</div>
            <div class="row center" style="margin-top:8px"><button class="small ghost" data-a="balance">🔀 ${L({fr:'Répartir au hasard', ta:'தானாகப் பிரி'})}</button><span class="dim small">${L({fr:'Touchez un joueur pour changer son équipe', ta:'அணியை மாற்ற ஒருவரைத் தொடுங்கள்'})}</span></div>`
            : plist(p => `<button class="x" data-a="kick" data-id="${esc(p.id)}" title="Retirer">✕</button>`)}</div>
          <div class="panel" style="display:flex;gap:12px;align-items:center">${joinBoxMini()}</div>
          <div class="btns gobar"><button class="ghost" data-a="lobby">← ${L('back')}</button><button class="gold" data-a="start" ${online().length ? '' : 'disabled'}>▶ ${L('start')}</button></div>
        </div></div></main></div>`;
  }
  function joinBoxMini(){
    return `<div class="qr" style="width:90px;background:#fff;border-radius:12px;padding:4px">${qrSvg()}</div><div style="text-align:left"><div class="dim small">${L({fr:'Encore des joueurs ? Code', ta:'மேலும் சேர குறியீடு'})}</div><div class="code" style="font-size:44px;color:var(--gold)">${S.code}</div></div>`;
  }
  function viewPlay(){
    const g = game(); let body = '';
    try { body = g.tv(ctx) } catch(e){ console.error(e); body = `<p class="err">${esc(e.message)}</p>` }
    const ctl = `<button class="tool" data-a="${S.timer.paused ? 'resume' : 'pause'}">${S.timer.paused ? '▶' : '⏸'}</button><button class="tool" data-a="next" title="${esc(BFG.UI.next.fr)}">⏭</button>`;
    return `<div class="screen tv playing">${header(ctl)}<main>${body}</main></div>${S.timer.paused ? `<div class="pausebar" data-a="resume">⏸ ${L('paused')}<div style="font-size:.35em" class="dim">${L({fr:'Touchez pour reprendre', ta:'தொடர தொடுங்கள்'})}</div></div>` : ''}`;
  }
  function viewFinal(){
    const rk = BFG.rank(S.players), tl = BFG.rank(teamList());
    const st = (p, cls) => p ? `<div class="step ${cls}">${BFG.avatar(p)}<div class="pts">${p.score} ${BFG.UI.pts.fr}</div><div class="block">${cls.slice(1)}</div></div>` : `<div class="step ${cls}"></div>`;
    const top = [rk.find(p => p.rk === 1), rk.filter(p => p.rk <= 2)[1] || rk[1], rk[2]];
    return `<div class="screen tv">${header()}<main>
      <h2 class="big enter">🏆 ${L('final')}</h2>
      ${S.teams && tl[0] ? `<div class="panel enter" style="border-top:8px solid ${tl[0].c}"><div class="dim">${L('winTeam')}</div><div class="big">${tl[0].e} ${L(tl[0])} · ${tl[0].score} ${BFG.UI.pts.fr}</div>${tl.length > 1 && tl[1].score === tl[0].score ? `<div>${L({fr:'Égalité !', ta:'சமநிலை!'})}</div>` : ''}</div>` : ''}
      <div class="podium">${st(top[1], 's2')}${st(top[0], 's1')}${st(top[2], 's3')}</div>
      ${rk.length > 3 ? `<div class="board">${rk.slice(3).map((p, i) => `<div class="r" style="animation-delay:${2.2 + i*.1}s"><span class="rk">${p.rk}</span><div class="av" style="--c:${p.color}">${p.av}</div>${esc(p.name)}<span class="pts">${p.score}</span></div>`).join('')}</div>` : ''}
      <div class="btns"><button class="gold" data-a="again">🔁 ${L('again')}</button><button class="sky" data-a="lobby">🎮 ${L('otherGame')}</button></div>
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
    A().unlock();
    const a = b.dataset.a;
    if (a === 'play') chooseGame(b.dataset.id);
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
    else if (a === 'lang'){ S.langMode = {mix:'fr', fr:'ta', ta:'mix'}[S.langMode]; BFG.prefs.tvLang = S.langMode; BFG.savePrefs(); push() }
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
      error:() => { netErr = 'Connexion perdue, nouvelle tentative…'; netOk = false; render() }});
  }
  
  openNet(); A().unlock(); A().music(S.phase === 'play' ? 'quiz' : 'calm');
  if (!opts.resume && S.gameId && S.phase === 'lobby') S.phase = 'setup';
  push();
  BFG.keepAwake();
  window.__bfgHost = {S, ctx, push};   // pour les tests automatiques
};
})();

/* =====================================================================
   BIBLE FAMILY GAMES — écran téléphone (générique).
   Le téléphone n'a jamais à naviguer : il suit automatiquement la phase
   envoyée par la TV et affiche la vue du jeu en cours.
   Interface toujours en français. Le contenu suit le mode choisi par
   l'organisateur pour la partie : 'fr' (français seul) ou 'mix' (français +
   tamoul + prononciation + boutons d'écoute dans chaque langue).
   ===================================================================== */
(function(){
const BFG = window.BFG, A = () => BFG.audio, esc = BFG.esc, F = k => BFG.F(k);

BFG.startPlayer = function(code){
  code = String(code).toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
  const $app = document.getElementById('app');
  document.body.classList.add('phone');
  const myId = BFG.store.get('bfg-id') || BFG.uid(); BFG.store.set('bfg-id', myId);
  let name = BFG.store.get('bfg-name') || '', av = BFG.store.get('bfg-av') || '';
  let send = null, st = null, status = name && av ? 'connecting' : 'form', err = null, link = null, waitT, lastKey = '';
  const local = {};                       // mémoire locale du jeu (réponse choisie, etc.), remise à zéro à chaque manche
  const T = k => BFG.t(k, 'fr');          // interface : toujours en français
  const mode = () => (st && st.mode) === 'mix' ? 'mix' : 'fr';
  // Contenu de jeu : français, + tamoul et prononciation en mode bilingue.
  const TX = (o, withRo = true) => {
    if (!o) return '';
    if (typeof o === 'string') return esc(o);
    const fr = esc(o.fr || '');
    if (mode() !== 'mix' || !o.ta) return fr;
    return `${fr}<span class="ta">${esc(o.ta)}</span>${o.ro && withRo ? `<span class="ro">${esc(o.ro)}</span>` : ''}`;
  };
  const say = (o, l = 'fr') => {
    if (!o) return;
    if (typeof o === 'string') o = {fr:o};
    if (l === 'ta' && !o.ta) l = 'fr';
    const ok = A().speak([[BFG.tx(o, l), l]], {force:true});
    if (!ok || (l === 'ta' && !A().hasVoice('ta'))) BFG.toast('🔇 ' + esc(T('noVoice')) + (l === 'ta' && o.ro ? `<br>Prononciation : <i>${esc(o.ro)}</i>` : ''));
  };
  // Boutons d'écoute : un seul en français, deux (français / tamoul) en mode bilingue.
  const listen = (key, small) => mode() === 'mix'
    ? `<span class="listens"><button class="listen ${small ? 'sm' : ''}" data-say="${key}" data-l="fr">🔈 ${small ? 'FR' : 'Français'}</button><button class="listen ${small ? 'sm' : ''}" data-say="${key}" data-l="ta">🔈 ${small ? 'Tamoul' : 'Tamoul'}</button></span>`
    : `<button class="listen ${small ? 'sm' : ''}" data-say="${key}" data-l="fr">🔈 ${small ? '' : esc(T('listen'))}</button>`;
  const bindSay = (root, get) => root.querySelectorAll('[data-say]').forEach(b => b.onclick = e => { e.stopPropagation(); say(get(b.dataset.say), b.dataset.l) });
  const P = {                             // ce qui est donné à la vue du jeu
    get st(){ return st }, get mode(){ return mode() }, lang:'fr', local, T, TX, say, esc, listen, bindSay,
    get me(){ return st && st.me },
    send(m){ if (send) send({t:'g', ...m}) },
    render: () => render()
  };

  function connect(){
    if (link) link.end();
    status = 'connecting'; st = null; render();
    clearTimeout(waitT);
    waitT = setTimeout(() => { if (!st){ if (link) link.end(); link = null; status = 'error'; err = {fr:'Aucune partie avec le code ' + code + '. Vérifiez le code sur la télé.', ta:'இந்தக் குறியீட்டில் விளையாட்டு இல்லை. டிவியில் பாருங்கள்.'}; render() } }, 12000);
    link = BFG.makeClient(code, {
      open: s => { send = s; hello(); if (status === 'lost'){ status = 'in'; render() } },
      msg: onMsg,
      lost: () => { if (status === 'in'){ status = 'lost'; render() } }   // (en « away », on garde l'écran d'attente)
    });
  }
  const hello = () => send && send({t:'join', id:myId, name, av});
  function onMsg(m){
    if (!m || typeof m !== 'object') return;
    if (m.t === 'refused'){ link && link.end(); link = null; status = 'error'; err = m.why; render(); return }
    if (m.t === 'kicked'){ link && link.end(); link = null; status = 'error'; err = BFG.UI.kicked; render(); return }
    if (m.t === 'who'){ hello(); return }
    if (m.t === 'news'){ if (status === 'in') BFG.Presence.toast(m.txt); return }
    if (m.t === 'nudge'){ BFG.Presence.nudged(); return }
    if (m.t === 'hostAway'){ status = 'away'; render(); return }
    if (m.t === 'closed'){ link && link.end(); link = null; status = 'closed'; st = null; render(); return }
    if (m.t === 'private'){ local.priv = m; render(); return }
    if (m.t !== 'state' || status === 'left' || status === 'closed') return;
    const prev = st; st = m; status = 'in'; clearTimeout(waitT);
    BFG.keepAwake();                      // écran gardé allumé pendant la partie (quand le navigateur le permet)
    const vk = m.view && m.view.key;
    if (!prev || (prev.view && prev.view.key) !== vk || prev.phase !== m.phase){ for (const k in local) delete local[k]; BFG.buzz([60]) }
    if (m.phase === 'final' && (!prev || prev.phase !== 'final')){ A().sfx('win'); BFG.confetti(60) }
    BFG.setTimer(m.timer && m.timer.on ? m.timer : null);
    render();
  }

  /* ----- Écrans ----- */
  function top(){
    const me = st && st.me;
    return `<div class="top">${BFG.homeBtn('sm')}
      <div class="row">${st && st.phase === 'play' ? `<span class="chip lang">${st.mode === 'mix' ? '🇫🇷🇮🇳' : '🇫🇷'}</span>` : ''}${me ? `<div class="me"><div class="av" style="--c:${me.color}">${me.av}</div>${me.team != null && BFG.TEAMS[me.team] ? BFG.TEAMS[me.team].e : ''}<span>${me.score}</span></div>` : ''}</div></div>`;
  }
  function form(){
    const usedAv = [];
    return `<div class="screen ph"><div class="top">${BFG.homeBtn('sm')}${BFG.logo('inline')}<span class="chip">🔑 ${esc(code)}</span></div><main>
      ${err ? `<p class="err">${esc(err.fr)}</p>` : ''}
      <div style="width:100%;text-align:left"><b>✏️ ${F('name')}</b></div>
      <input id="nm" maxlength="14" value="${esc(name)}" placeholder="${F('name')}" autocomplete="off">
      <div style="width:100%;text-align:left"><b>🐾 ${F('avatar')}</b> <span class="dim small">(sans écrire : touche simplement ton animal)</span></div>
      <div class="avpick">${BFG.AVATARS.map(a => `<button data-a="pickAv" data-e="${a.e}" class="${av === a.e ? 'on' : ''}" title="${a.fr}" ${usedAv.includes(a.e) ? 'disabled' : ''}>${a.e}</button>`).join('')}</div>
      <div class="act"><button class="gold" data-a="go" ${av ? '' : 'disabled'}>🚀 ${F('go')}</button></div>
      <p class="dim small">Pas de compte, pas d'application : tout se passe dans le navigateur. La langue de la partie est choisie par l'organisateur.</p>
    </main></div>`;
  }
  function waiting(msg){
    return `<div class="screen ph">${top()}<main><div class="big float">${msg}</div></main></div>`;
  }
  function lobby(){
    const me = st.me, team = me.team != null ? st.teams.find(t => t.i === me.team) : null;
    const g = st.gameId && BFG.CATALOG.find(x => x.id === st.gameId);
    return `<div class="screen ph">${top()}<main>
      <div class="pl enter" style="--s:130px;--c:${me.color};width:auto"><div class="av">${me.av}</div><div class="nm" style="font-size:28px">${esc(me.name)}</div></div>
      ${team ? `<div class="chip" style="background:${team.c};color:var(--ink);font-size:22px">${team.e} ${esc(team.fr)}</div>` : ''}
      ${st.ev ? `<div class="chip ev">🎉 Soirée familiale · jeu ${st.ev.idx + 1} / ${st.ev.n}${st.ev.last && st.ev.n > 1 ? ' · finale x2' : ''}</div>` : ''}
      ${g ? `<div class="panel"><div style="font-size:50px">${g.art.split(' ')[0]}</div><div class="big">${esc(g.name.fr)}</div><p class="hint">${esc(g.desc.fr)}</p></div>` : ''}
      <p class="hint">👀 ${st.phase === 'setup' ? 'L\'organisateur règle la partie et choisit la langue. Regarde la télé !' : esc(T('waitGame'))}</p>
      ${ctlbar()}</main></div>`;
  }
  function ctlbar(){
    if (!st.chef || st.phase !== 'play') return '';
    return `<div class="ctlbar"><span class="dim small">🎙️ ${esc(T('host'))}</span>
      <button data-a="ctl" data-c="${st.timer.paused ? 'resume' : 'pause'}">${st.timer.paused ? '▶ ' + esc(T('resume')) : '⏸ ' + esc(T('pause'))}</button>
      <button data-a="ctl" data-c="next">⏭ ${esc(T('next'))}</button></div>`;
  }
  function final(){
    const me = st.ranked.find(p => p.id === st.me.id) || st.me;
    const team = st.teams.length ? BFG.rank(st.teams)[0] : null;
    return `<div class="screen ph">${top()}<main>
      <div class="big enter">${me.rk === 1 ? '🏆' : me.rk <= 3 ? '🥇🥈🥉'[0] && ['🥇','🥈','🥉'][me.rk-1] : '🎉'}</div>
      <div class="big">${esc(T('rank'))} ${me.rk} / ${st.ranked.length}</div>
      <div class="result none"><div class="pts">${me.score} ${esc(T('pts'))}</div></div>
      ${st.ev ? `<div class="chip ev">${st.ev.last ? '🎉 Classement général de la soirée' : `🎉 Après le jeu ${st.ev.idx + 1} / ${st.ev.n}`}</div>` : ''}
      ${team ? `<div class="chip" style="background:${team.c};color:var(--ink);font-size:20px">${st.ev && !st.ev.last ? 'Équipe en tête' : esc(T('winTeam'))} : ${team.e} ${esc(team.fr)}</div>` : ''}
      <p class="hint">👀 ${esc(T('lookTv'))}</p></main></div>`;
  }
  function play(){
    const g = BFG.GAMES[st.gameId];
    let body = '';
    if (!g || !st.view) body = `<div class="big float">👀 ${esc(T('lookTv'))}</div>`;
    else try { body = g.phone(st.view, P) } catch(e){ console.error(e); body = `<p class="err">${esc(e.message)}</p>` }
    return `<div class="screen ph">${top()}<main>${body}${st.timer.paused ? `<div class="chip">⏸ ${esc(T('paused'))}</div>` : ''}${ctlbar()}</main></div>`;
  }
  function quit(){
    send && send({t:'leave'});
    BFG.store.set('bfg-left', code);
    { const old = link; setTimeout(() => { if (old) old.end(); if (link === old){ link = null; send = null } }, 400) }   // « Revenir » touché tout de suite : ne pas couper la nouvelle connexion
    clearTimeout(waitT); status = 'left'; st = null; render();
  }
  function render(){
    let html;
    if (status === 'left'){ lastKey = ''; BFG.Presence.leftScreen($app, () => { BFG.store.del('bfg-left'); connect() }); $app.querySelector('.pr-leftscr > div')?.insertAdjacentHTML('beforeend', '<p>' + BFG.homeBtn() + '</p>'); return }
    if (status === 'away'){ lastKey = ''; $app.innerHTML = `<div class="screen ph">${top()}<main><div class="big float">⏸</div><div class="big">L'organisateur a quitté l'écran principal</div>
      <p class="hint">La partie est en pause. Tu gardes ta place et tes points : elle reprendra dès que l'organisateur rouvrira la salle.</p></main></div>`; return }
    if (status === 'closed'){ lastKey = ''; $app.innerHTML = `<div class="screen ph"><div class="top">${BFG.homeBtn('sm')}</div><main><div class="big">🚪</div><div class="big">Le salon a été fermé par l'organisateur</div>
      <p class="hint">Merci d'avoir joué !</p><button class="gold" data-a="home">🏠 Revenir à l'accueil</button></main></div>`; return }
    if (status === 'form' || status === 'error') html = form();
    else if (status === 'connecting') html = waiting(`⏳<br>Connexion à la partie ${esc(code)}…`);
    else if (status === 'lost' && !st) html = waiting(`📡<br>${esc(T('lost'))}`);
    else html = st.phase === 'play' ? play() : st.phase === 'final' ? final() : lobby();
    if (status === 'lost') html += `<div class="toast">📡 ${esc(T('lost'))}</div>`;
    const key = status + (st ? st.phase + (st.view ? st.view.key + '|' + (st.view.sub || '') : '') : '');
    const still = key === lastKey; lastKey = key;
    const active = document.activeElement && document.activeElement.id, val = active && document.getElementById(active) && document.getElementById(active).value;
    if (status === 'in' || status === 'lost') html = html.replace(/<\/main><\/div>$/, BFG.Presence.quitButton() + '</main></div>');
    $app.innerHTML = html; $app.classList.toggle('still', still);
    BFG.Presence.bindQuit($app, quit);
    if (active && document.getElementById(active)){ const el = document.getElementById(active); el.value = val; el.focus() }
    const g = st && BFG.GAMES[st.gameId];
    if (status === 'in' && st.phase === 'play' && g && g.phoneBind && st.view) g.phoneBind($app, P);
  }

  $app.addEventListener('click', e => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    A().unlock();
    const a = b.dataset.a;
    if (a === 'home'){
      const goHome = () => { location.href = BFG.homeUrl() };
      if (status === 'in' || status === 'lost' || status === 'away') BFG.confirmHome(() => { quit(); setTimeout(goHome, 450) });
      else { if (link) link.end(); goHome() }
    }
    else if (a === 'pickAv'){ av = b.dataset.e; name = ($app.querySelector('#nm') || {}).value || name; A().sfx('click'); render() }
    else if (a === 'go'){
      name = ($app.querySelector('#nm').value || '').trim().slice(0, 14);
      BFG.store.set('bfg-name', name); BFG.store.set('bfg-av', av);
      err = null; connect();
    }
    else if (a === 'ctl'){ send && send({t:'ctl', a:b.dataset.c}) }
  });

  if (BFG.store.get('bfg-left') === code) status = 'left';
  if (status === 'connecting') connect(); else render();
  window.__bfgPlayer = P;
};
})();

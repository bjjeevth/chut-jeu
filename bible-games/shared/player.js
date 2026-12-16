/* =====================================================================
   BIBLE FAMILY GAMES — écran téléphone (générique).
   Le téléphone n'a jamais à naviguer : il suit automatiquement la phase
   envoyée par la TV et affiche la vue du jeu en cours.
   ===================================================================== */
(function(){
const BFG = window.BFG, A = () => BFG.audio, esc = BFG.esc;

BFG.startPlayer = function(code){
  code = String(code).toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
  const $app = document.getElementById('app');
  document.body.classList.add('phone');
  const myId = BFG.store.get('bfg-id') || BFG.uid(); BFG.store.set('bfg-id', myId);
  let name = BFG.store.get('bfg-name') || '', av = BFG.store.get('bfg-av') || '', lang = BFG.store.get('bfg-lang') || '';
  let send = null, st = null, status = name && av && lang ? 'connecting' : 'form', err = null, link = null, waitT, lastKey = '';
  const local = {};                       // mémoire locale du jeu (réponse choisie, etc.), remise à zéro à chaque manche
  const T = k => BFG.t(k, lang || 'fr');
  // Texte dans la langue du joueur (+ prononciation si tamoul) avec drapeau si traduction manquante
  const TX = (o, withRo = true) => {
    if (!o) return '';
    if (typeof o === 'string') return esc(o);
    const miss = BFG.missing(o, lang);
    return esc(BFG.tx(o, lang)) + (lang === 'ta' && o.ro && withRo ? `<span class="ro">${esc(o.ro)}</span>` : '') + (miss ? ` <span class="chip warn small">${esc(BFG.UI.noTa.fr)}</span>` : '');
  };
  const say = (o) => {
    if (!o) return;
    const l = lang || 'fr', ok = A().speak([[BFG.tx(o, l), l]], {force:true});
    if (!ok || (l === 'ta' && !A().hasVoice('ta'))) BFG.toast('🔇 ' + esc(T('noVoice')) + (l === 'ta' && o.ro ? `<br><i>${esc(o.ro)}</i>` : ''));
  };
  const P = {                             // ce qui est donné à la vue du jeu
    get st(){ return st }, get lang(){ return lang || 'fr' }, local, T, TX, say, esc,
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
      lost: () => { if (status === 'in'){ status = 'lost'; render() } }
    });
  }
  const hello = () => send && send({t:'join', id:myId, name, av, lang});
  function onMsg(m){
    if (!m || typeof m !== 'object') return;
    if (m.t === 'refused'){ link && link.end(); link = null; status = 'error'; err = m.why; render(); return }
    if (m.t === 'kicked'){ link && link.end(); link = null; status = 'error'; err = BFG.UI.kicked; render(); return }
    if (m.t === 'who'){ hello(); return }
    if (m.t === 'news'){ if (status === 'in') BFG.Presence.toast(m.txt); return }
    if (m.t === 'nudge'){ BFG.Presence.nudged(); return }
    if (m.t !== 'state' || status === 'left') return;
    const prev = st; st = m; status = 'in'; clearTimeout(waitT);
    const vk = m.view && m.view.key;
    if (!prev || (prev.view && prev.view.key) !== vk || prev.phase !== m.phase){ for (const k in local) delete local[k]; BFG.buzz([60]) }
    if (m.phase === 'final' && (!prev || prev.phase !== 'final')){ A().sfx('win'); BFG.confetti(60) }
    BFG.setTimer(m.timer && m.timer.on ? m.timer : null);
    render();
  }

  /* ----- Écrans ----- */
  function top(){
    const me = st && st.me;
    return `<div class="top">${BFG.logo('inline')}
      <div class="row">${me ? `<div class="me"><div class="av" style="--c:${me.color}">${me.av}</div>${me.team != null && BFG.TEAMS[me.team] ? BFG.TEAMS[me.team].e : ''}<span>${me.score}</span></div>` : ''}
      <button class="small ghost" data-a="lang">${lang === 'ta' ? 'FR' : 'தமிழ்'}</button></div></div>`;
  }
  function form(){
    const usedAv = [];
    return `<div class="screen ph"><div class="top">${BFG.logo('inline')}<span class="chip">🔑 ${esc(code)}</span></div><main>
      ${err ? `<p class="err">${esc(err.fr)}${err.ta ? `<br>${esc(err.ta)}` : ''}</p>` : ''}
      <div style="width:100%;text-align:left"><b>🌐 ${BFG.bi('lang')}</b></div>
      <div class="langpick">${Object.entries(BFG.LANGS).map(([k, l]) => `<button data-a="pickLang" data-l="${k}" class="${lang === k ? 'on' : ''}"><span class="flag">${l.flag}</span>${l.native}</button>`).join('')}</div>
      <div style="width:100%;text-align:left"><b>✏️ ${BFG.bi('name')}</b></div>
      <input id="nm" maxlength="14" value="${esc(name)}" placeholder="${esc(BFG.UI.name.fr)} · ${esc(BFG.UI.name.ta)}" autocomplete="off">
      <div style="width:100%;text-align:left"><b>🐾 ${BFG.bi('avatar')}</b></div>
      <div class="avpick">${BFG.AVATARS.map(a => `<button data-a="pickAv" data-e="${a.e}" class="${av === a.e ? 'on' : ''}" title="${a.fr} · ${a.ta}" ${usedAv.includes(a.e) ? 'disabled' : ''}>${a.e}</button>`).join('')}</div>
      <div class="act"><button class="gold" data-a="go" ${av && lang ? '' : 'disabled'}>🚀 ${BFG.bi('go')}</button></div>
      <p class="dim small">${BFG.bi({fr:'Pas de compte, pas d\'application : tout se passe dans le navigateur.', ta:'கணக்கு தேவையில்லை, செயலி தேவையில்லை.'})}</p>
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
      ${team ? `<div class="chip" style="background:${team.c};color:var(--ink);font-size:22px">${team.e} ${esc(BFG.tx(team, lang))}</div>` : ''}
      ${g ? `<div class="panel"><div style="font-size:50px">${g.art.split(' ')[0]}</div><div class="big">${esc(BFG.tx(g.name, lang))}</div><p class="hint">${esc(BFG.tx(g.desc, lang))}</p></div>` : ''}
      <p class="hint">👀 ${esc(T('waitGame'))}</p>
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
      ${team ? `<div class="chip" style="background:${team.c};color:var(--ink);font-size:20px">${esc(T('winTeam'))} : ${team.e} ${esc(BFG.tx(team, lang))}</div>` : ''}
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
    setTimeout(() => { if (link) link.end(); link = null; send = null }, 400);
    clearTimeout(waitT); status = 'left'; st = null; render();
  }
  function render(){
    let html;
    if (status === 'left'){ lastKey = ''; BFG.Presence.leftScreen($app, () => { BFG.store.del('bfg-left'); connect() }); return }
    if (status === 'form' || status === 'error') html = form();
    else if (status === 'connecting') html = waiting(`⏳<br>${BFG.bi({fr:'Connexion à la partie ' + code + '…', ta:'இணைக்கிறது…'})}`);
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
    if (a === 'pickLang'){ lang = b.dataset.l; BFG.store.set('bfg-lang', lang); name = ($app.querySelector('#nm') || {}).value || name; render() }
    else if (a === 'pickAv'){ av = b.dataset.e; name = ($app.querySelector('#nm') || {}).value || name; A().sfx('click'); render() }
    else if (a === 'go'){
      name = ($app.querySelector('#nm').value || '').trim().slice(0, 14);
      BFG.store.set('bfg-name', name); BFG.store.set('bfg-av', av); BFG.store.set('bfg-lang', lang);
      err = null; connect();
    }
    else if (a === 'lang'){ lang = lang === 'ta' ? 'fr' : 'ta'; BFG.store.set('bfg-lang', lang); send && send({t:'lang', lang}); render() }
    else if (a === 'ctl'){ send && send({t:'ctl', a:b.dataset.c}) }
  });

  if (BFG.store.get('bfg-left') === code) status = 'left';
  if (status === 'connecting') connect(); else render();
  window.__bfgPlayer = P;
};
})();

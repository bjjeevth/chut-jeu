/* =====================================================================
   SOIRÉE MULTIJEUX — pont entre la soirée et un jeu.
   Inclus dans la page de chaque jeu, AVANT le script du jeu :
     <script src="../soiree/bridge.js" data-game="kallan"></script>
   Sans soirée en cours (pas de ?soiree=CODE dans l'adresse), ce fichier ne fait
   RIEN : le jeu fonctionne exactement comme avant, et il fonctionne aussi si ce
   fichier est absent.

   Pendant une soirée :
   - Téléphone : reprend le prénom et l'identité de la soirée (le joueur entre
     tout seul dans la salle du jeu) et revient à la soirée quand le jeu est fini.
   - Télé : crée la salle du jeu, l'annonce aux téléphones, continue de répondre
     aux joueurs de la soirée, lit le résultat à la fin et revient au classement.
   Le pont ne modifie ni les règles ni l'état des jeux : il lit seulement
   window.__game (ou __bfgHost pour Bible Family Games).
   ===================================================================== */
(function(){
'use strict';
const me = document.currentScript, GAME = me && me.dataset.game;
if (!GAME) return;
let q, ss, ls;
try { q = new URLSearchParams(location.search); ss = sessionStorage; ls = localStorage; ss.getItem('x') } catch(e){ return }
const CTX_KEY = 'soiree-ctx-' + GAME;
const get = k => { try { return ls.getItem(k) } catch(e){ return null } };
const set = (k, v) => { try { ls.setItem(k, v) } catch(e){} };
const del = k => { try { ls.removeItem(k) } catch(e){} };
const json = (s, d) => { try { const v = JSON.parse(s); return v == null ? d : v } catch(e){ return d } };

/* ---------- Y a-t-il une soirée pour cette page ? ---------- */
const roomParam = q.get('p') || q.get('c');
let ctx = null;
if (q.get('soiree')){
  const code = String(q.get('soiree')).toUpperCase().replace(/[^A-Z]/g, '').slice(0, 5);
  if (code.length === 5){ ctx = {code, role: roomParam ? 'phone' : 'tv', room: roomParam ? roomParam.toUpperCase() : null}; ss.setItem(CTX_KEY, JSON.stringify(ctx)) }
} else {
  // Même onglet, adresse réécrite par le jeu ou page rechargée : on retrouve le contexte.
  ctx = json(ss.getItem(CTX_KEY), null);
  if (ctx && ctx.role === 'phone' && (!roomParam || roomParam.toUpperCase() !== ctx.room)) ctx = null;
  if (ctx && ctx.role === 'tv' && roomParam) ctx = null;
}
if (!ctx) return;
const stop = () => { ss.removeItem(CTX_KEY) };

/* ---------- Téléphone : identité de la soirée, avant le démarrage du jeu ---------- */
if (ctx.role === 'phone'){
  const sid = get('soiree-id'), name = get('soiree-name'), av = get('soiree-av') || '🦁';
  if (!sid || !name){ location.replace(new URL('../soiree/?j=' + ctx.code, me.src).href); return }
  const room = ctx.room;
  if (GAME === 'chut'){ set('chut-id', sid); set('chut-name', name); if (get('chut-left') === room) del('chut-left') }
  else if (GAME === 'kallan'){ set('kallan-id', sid); set('kallan-name', name); set('kallan-av', av); set('kallan-code', room); if (get('kallan-left') === room) del('kallan-left') }
  else if (GAME === 'petitbac'){ set('pb-id', sid); set('pb-name', name); set('pb-av', av); if (get('pb-left') === room) del('pb-left') }
  else if (GAME === 'kirukkal'){
    const prof = json(get('kirukkal-jeu-profil'), {}) || {};
    prof.name = name; prof.av = av; if (!prof.lang || q.has('fr')) prof.lang = prof.lang && !q.has('fr') ? prof.lang : 'fr';
    set('kirukkal-jeu-profil', JSON.stringify(prof)); set('kirukkal-jeu-id-' + room, sid); del('kirukkal-jeu-left-' + room);
  }
  else if (GAME === 'bible'){ set('bfg-id', sid); set('bfg-name', name); set('bfg-av', av); if (get('bfg-left') === room) del('bfg-left') }
}
/* ---------- Télé : langue de la soirée pour Kallan ! (lue au démarrage du jeu) ---------- */
let E0 = null;
if (ctx.role === 'tv'){
  E0 = json(get('soiree-host'), null);
  if (!E0 || E0.code !== ctx.code || E0.phase !== 'game' || !E0.program[E0.idx] || E0.program[E0.idx].g.split(':')[0] !== GAME){ stop(); return }
  if (GAME === 'kallan'){ const st = json(get('kallan-set'), {}) || {}; st.lang = E0.lang === 'bi' ? 'bi' : 'fr'; set('kallan-set', JSON.stringify(st)) }
}

/* ---------- La suite attend le chargement de la page et du cœur commun ---------- */
function boot(){
  const s = document.createElement('script'); s.src = new URL('core.js?v=2', me.src).href;
  // canal.js (chiffrement) est chargé par la page du jeu : sans lui, pas de soirée (le jeu marche seul).
  s.onload = () => { if (!window.SoireeCore || typeof mqtt === 'undefined' || !(window.Canal && Canal.disponible)) return; ctx.role === 'tv' ? tv(window.SoireeCore) : phone(window.SoireeCore) };
  document.head.append(s);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

function css(){
  const s = document.createElement('style');
  s.textContent = `
.sr-pill{position:fixed;left:max(12px,env(safe-area-inset-left));bottom:max(12px,env(safe-area-inset-bottom));white-space:nowrap;z-index:8950;display:flex;align-items:center;gap:10px;background:#1d0f45;color:#fff;border:2px solid #ffc93c;border-radius:14px;padding:3px 4px 3px 12px;font:700 clamp(12px,1vw,16px)/1.15 system-ui,sans-serif;box-shadow:0 8px 26px rgba(0,0,0,.45)}
.sr-pill small{display:block;font-weight:500;opacity:.8}
.sr-pill button{padding:7px 12px!important;border-radius:10px!important}
.sr-pill button,.sr-box button{border:0;border-radius:12px;padding:10px 16px;font:800 clamp(13px,1.05vw,18px) system-ui,sans-serif;cursor:pointer;background:#ffc93c;color:#1d0f45}
.sr-pill.ready button{animation:srPulse 1.2s ease-in-out infinite}
@keyframes srPulse{50%{transform:scale(1.07);box-shadow:0 0 0 8px rgba(255,201,60,.25)}}
@media (prefers-reduced-motion:reduce){.sr-pill.ready button{animation:none}}
@media (max-width:900px){.sr-pill{padding:6px 8px 6px 12px;border-radius:14px}.sr-pill small{display:none}.sr-pill button{padding:7px 10px}}
.sr-ov{position:fixed;inset:0;z-index:9200;background:rgba(10,4,20,.78);display:grid;place-items:center;padding:14px}
.sr-box{background:#fff;color:#241238;border-radius:24px;padding:22px;width:min(94vw,520px);text-align:center;font:17px/1.4 system-ui,sans-serif}
.sr-box h2{margin:0 0 8px;font-size:24px}.sr-box .b{display:flex;flex-direction:column;gap:10px;margin-top:16px}
.sr-box button.g{background:#e4dbef}.sr-box button.d{background:#ff5d73;color:#fff}
.sr-back{position:fixed;inset:0;z-index:9300;background:#1d0f45;color:#fff;display:grid;place-items:center;text-align:center;font:700 22px/1.4 system-ui,sans-serif;padding:24px}`;
  document.head.append(s);
}

/* =====================================================================
   TÉLÉPHONE : suit la soirée et y retourne quand le jeu est terminé
   ===================================================================== */
function phone(C){
  const sid = get('soiree-id'); let gone = false;
  const backToHub = () => {
    if (gone) return; gone = true; stop(); css();
    const d = document.createElement('div'); d.className = 'sr-back'; d.innerHTML = '<div>🎉<br>Retour à la soirée…</div>'; document.body.append(d);
    setTimeout(() => location.replace(C.hubPhone(ctx.code)), 500);
  };
  const check = (phase, room) => { if (phase !== 'game' || (room && room !== ctx.room)) backToHub() };
  // L'adresse du jeu porte la clé du JEU (#k=…) : pour la soirée, on garde la clé enregistrée sur ce téléphone.
  const cl = C.makeClient(ctx.code, sid, {
    state: E => check(E.phase, E.room && E.room.code),
    hb: m => check(m.phase, m.room),
    closed: backToHub
  }, {sansQR:true});
  cl.hello(get('soiree-name'), get('soiree-av'));
}

/* =====================================================================
   TÉLÉ : salle du jeu, joueurs de la soirée, résultat, retour au classement
   ===================================================================== */
function tv(C){
  const E = C.loadHost(ctx.code);
  if (!E || E.phase !== 'game'){ stop(); return }
  const key = C.gameKey(E.program[E.idx].g), meta = C.GAMES[E.program[E.idx].g];
  css();
  const $ = s => document.querySelector(s);
  const click = s => { const b = $(s); if (b && !b.disabled){ b.click(); return true } return false };
  const host = () => key === 'bible' ? (window.__bfgHost ? {code:window.__bfgHost.S.code, state:() => window.__bfgHost.S, lien:window.__bfgHost.lien} : null) : (window.__game || null);
  /* Clé de la salle du jeu (la partie « #k=… » de son QR code) : la soirée chiffrée la transmet aux téléphones. */
  const cleDe = h => { let u = ''; try { u = h.lien ? String(h.lien()) : '' } catch(e){} const m = /#k=[\w-]{22}/.exec(u); return m ? m[0] : '' };
  const savedCode = k => { const s = json(get(k), null); return s && (s.code || (s.S && s.S.code)) };
  const sameRoom = k => !!(E.room && savedCode(k) === E.room.code);

  /* Crée la salle du jeu (ou la reprend si la télé a été rechargée en pleine partie). */
  const CREATE = {
    chut: () => (sameRoom('chut-host') && click('#resume')) || click('#tv'),
    kallan: () => click('#tv'),                                  // avec ?tv=CODE dans l'adresse, Kallan ! reprend tout seul
    petitbac: () => (sameRoom('pb-host') && click('#resume')) || click('#host'),
    kirukkal: () => (sameRoom('kirukkal-jeu-hote') && click('[data-a=resume]')) || click('[data-a=host]'),
    bible: () => { if (sameRoom('bfg-host') && window.BFG && BFG.startHost){ BFG.startHost({resume:true}); return true } return click('[data-a=play][data-id="' + meta.host + '"]') }
  };
  /* Applique la langue de la soirée quand le jeu en a une (réglage normal de l'organisateur, il reste modifiable). */
  function applyLang(h){
    try {
      const S = h.state();
      if (key === 'kirukkal' && S.phase === 'lobby' && !S.players.length && S.settings) S.settings.lang = E.lang === 'bi' ? 'bi' : 'fr';
      if (key === 'bible' && S.phase === 'setup' && !S.langMode) click('[data-a=langmode][data-v="' + (E.lang === 'bi' ? 'mix' : 'fr') + '"]');
    } catch(e){}
  }

  const net = C.makeHost(E, {change: draw, ready: draw, error: draw, event(kind, p){
    if (window.Presence && Presence.event && (kind === 'join')) Presence.announce('<span>🎉</span><span><b>' + C.esc(p.name) + '</b> rejoint la soirée : il entrera au prochain jeu possible.</span>', 'info');
  }});
  let latched = null, tries = 0, lastTry = 0, left = false;
  const pill = document.createElement('div'); pill.className = 'sr-pill'; document.body.append(pill);
  function draw(){
    if (left) return;
    pill.classList.toggle('ready', !!latched);
    pill.innerHTML = `<span>🎉 Soirée · jeu ${E.idx + 1}/${E.program.length}<small>${latched ? 'Partie terminée : résultat prêt' : C.esc(meta.name) + ' en cours'}</small></span><button data-sr="end">🏁 Classement</button>`;
    place();
  }
  pill.addEventListener('click', e => { if (e.target.closest('[data-sr=end]')) askEnd() });
  /* La pastille se range à droite des boutons HOME / Terminer (ou au-dessus si l'écran est étroit) :
     elle ne doit jamais recouvrir un bouton du jeu. */
  function place(){
    const d = [...document.querySelectorAll('.pr-dock')].find(x => !x.hidden && x.offsetWidth);
    if (!d){ pill.style.left = pill.style.bottom = ''; return }
    const r = d.getBoundingClientRect(), w = pill.offsetWidth;
    if (r.right + 10 + w <= innerWidth - 8){ pill.style.left = (r.right + 10) + 'px'; pill.style.bottom = Math.max(0, innerHeight - r.bottom) + 'px' }
    else { pill.style.left = r.left + 'px'; pill.style.bottom = (innerHeight - r.top + 8) + 'px' }
  }
  addEventListener('resize', place);
  draw();

  const iv = setInterval(() => {
    if (left) return;
    place();
    const h = host();
    if (!h){ if (tries < 20 && Date.now() - lastTry > 3000 && CREATE[key]()){ tries++; lastTry = Date.now() } return }   // un seul clic à la fois : certaines salles se créent en différé
    const k = cleDe(h);
    if (!E.room || E.room.code !== h.code || (E.room.k || '') !== k){ E.room = k ? {code:h.code, k} : {code:h.code}; net.bump() }
    applyLang(h);
    let r = null; try { r = C.extract(E.program[E.idx].g, h.state()) } catch(e){}
    if (r && r.rows.length){
      // Chut ! : on garde la meilleure partie ; les autres jeux : le dernier classement affiché.
      const better = !latched || !r.coop || !latched.coop || r.coop.cleared >= latched.coop.cleared;
      if (better){ const was = !!latched; latched = r; if (!was) draw() }
    }
  }, 400);

  function askEnd(){
    if (latched){ finish(latched); return }
    const h = host(); let cur = null; try { cur = h && C.extract(E.program[E.idx].g, h.state(), true) } catch(e){}
    const ov = document.createElement('div'); ov.className = 'sr-ov';
    ov.innerHTML = `<div class="sr-box" role="dialog"><h2>La partie n'est pas terminée</h2><p>Que voulez-vous faire de ce jeu dans la soirée ?</p><div class="b">
      <button class="g" data-k="stay">Continuer à jouer</button>
      ${cur && cur.rows.length ? '<button data-k="now">Arrêter ici et compter les scores actuels</button>' : ''}
      <button class="d" data-k="skip">Passer ce jeu sans donner de points</button></div></div>`;
    ov.addEventListener('click', e => {
      const k = e.target.dataset && e.target.dataset.k; if (!k && e.target !== ov) return;
      ov.remove();
      if (k === 'now') finish(cur); else if (k === 'skip') finish(null);
    });
    document.body.append(ov);
  }
  /* Fin du jeu : résultat enregistré UNE fois dans la soirée, salle du jeu rangée, retour au classement. */
  function finish(res){
    if (left) return; left = true; clearInterval(iv);
    if (res) C.record(E, E.idx, res); else C.skip(E, E.idx);
    E.phase = E.idx >= E.program.length - 1 ? 'final' : 'board'; E.room = null;
    net.bump();                                         // les téléphones reviennent à la soirée
    // Le salon du jeu est fermé proprement (les téléphones encore dessus voient « salon fermé »).
    try {
      if (window.__bfgHost){ if (window.BFG) BFG.homeUrl = () => C.hubTv(E.code); window.__bfgHost.closeRoom() }   // Bible revient seul à « l'accueil » : on lui donne la soirée comme accueil
      else { const b = $('[data-pr-dend]'); if (b){ b.click(); const y = $('.pr-confirm [data-yes]'); if (y) y.click() } }
    } catch(e){}
    ['chut-host', 'kallan-host', 'pb-host', 'kirukkal-jeu-hote', 'bfg-host'].forEach(del);
    stop();
    const d = document.createElement('div'); d.className = 'sr-back'; d.innerHTML = '<div>🏁<br>Classement de la soirée…</div>'; document.body.append(d);
    setTimeout(() => { net.end(); location.href = C.hubTv(E.code) }, 900);
  }
  window.__soireeBridge = {E, finish, get latched(){ return latched }};       // pour les tests automatiques
}
})();

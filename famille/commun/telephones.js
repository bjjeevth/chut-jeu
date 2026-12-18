/* =====================================================================
   JEUX EN FAMILLE — téléphones (facultatifs), côté télé
   Chaque joueur (ou chaque équipe) peut connecter un téléphone en
   scannant le QR code : buzzer, réponses A B C D, mot secret à mimer,
   ardoise de dessin, vidéo du mime affichée sur la télé.

   - Sans téléphone, sans Internet ou si l'organisateur choisit
     « 🚫 Sans téléphone », les jeux marchent exactement comme avant.
   - Un seul « salon » pour les 5 jeux de la Page 2 : on scanne une fois
     pour la soirée, les téléphones suivent la télé d'un jeu à l'autre
     (même code et même clé pendant 12 h sur cet appareil).
   - Liaison chiffrée de bout en bout : canal.js (copie identique de la
     brique commune), relais MQTT publics HiveMQ + EMQX en même temps.
     Les mots secrets ne partent que vers le téléphone qui doit les voir.
   - La vidéo va directement du téléphone à la télé (WebRTC), sans
     serveur vidéo ; seul l'échange de mise en relation passe par le canal.
   La télé reste l'arbitre : scores, tours et buzzers sont décidés ici.
   ===================================================================== */
(function(){
'use strict';
const F = window.Famille;
if (!F || F.tel) return;
const S = F.etat, esc = F.esc, prefs = F.prefs, store = F.store;
const ICI = document.currentScript ? new URL('.', document.currentScript.src).href : new URL('../commun/', location.href).href;
const SUJET = 'famillejeu/v1/';
const params = new URLSearchParams(location.search);
// Relais de test (développement uniquement) : ?broker=ws://localhost:PORT
const TEST_BROKER = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && (params.get('broker') || '').split(',').every(u => /^wss?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/[\w\/-]*)?$/.test(u)) ? params.get('broker') || '' : '';
const RELAIS = TEST_BROKER ? TEST_BROKER.split(',') : ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt'];
const LETTRES = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const ICE = [{urls:['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478']}];
if (typeof prefs.telephones !== 'boolean') prefs.telephones = true;
if (typeof prefs.video !== 'boolean') prefs.video = true;
const sauverPrefs = () => store.set('famille-prefs', prefs);

let etat = 'off', canal = null, salon = null, seqVue = 0, dernierEnvoi = '', dernierT = 0, timerEtat = 0;
const tels = new Map();           // f → {f, id, qui, vu, ouvert, vue}
const ecoutes = new Set();        // boutons attendus sur des téléphones : {ids, permis, fn}
const traitsCb = new Set();       // ardoises qui reçoivent les traits d'un téléphone
let buzzOuvert = null;            // {equipes, fn}
const stockCanal = {get(k){ try { return localStorage.getItem(k) } catch(e){ return null } }, set(k, v){ try { localStorage.setItem(k, v) } catch(e){} }, del(k){ try { localStorage.removeItem(k) } catch(e){} }};
const memeNom = (a, b) => String(a || '').toLowerCase() === String(b || '').toLowerCase();

/* ---------- Salon de la soirée : même code pour les 5 jeux pendant 12 h ---------- */
function salonCourant(){
  let s = store.get('famille-salon', null);
  if (!s || !/^[A-Z]{4}$/.test(s.code || '') || Date.now() - (s.t || 0) > 12 * 3600e3){
    const r = crypto.getRandomValues(new Uint8Array(4));
    s = {code:[...r].map(x => LETTRES[x % LETTRES.length]).join(''), t:Date.now()};
  }
  s.t = Date.now(); store.set('famille-salon', s);
  return s;
}
const charger = src => new Promise((ok, ko) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => ko(new Error(src)); document.head.append(s) });

async function demarrer(){
  if (canal || etat === 'chargement' || !prefs.telephones) return;
  if (!navigator.onLine && !TEST_BROKER){ etat = 'horsligne'; majUI(); return }
  etat = 'chargement'; majUI();
  try {
    if (!window.mqtt) await charger(ICI + 'lib/mqtt.min.js');
    if (!window.Canal) await charger(ICI + 'canal.js');
    if (!window.qrcode) await charger(ICI + 'lib/qrcode.js');
  } catch(e){ etat = 'erreur'; majUI(); return }
  if (!(window.Canal && Canal.disponible)){ etat = 'incompatible'; majUI(); return }
  if (!prefs.telephones){ etat = 'off'; majUI(); return }
  salon = salonCourant();
  etat = 'connexion'; majUI();
  try {
    canal = Canal.hote({sujet:SUJET, code:salon.code, relais:RELAIS, stock:stockCanal, reprise:true,
      ouverture:f => { const t = tels.get(f); if (t) t.ouvert = false }},
      m => { try { recu(m.f, m.d) } catch(e){ console.error(e) } },
      () => { if (etat !== 'pret'){ etat = 'pret'; majUI(); diffuser(true) } });
  } catch(e){ etat = 'incompatible'; majUI(); return }
  setTimeout(() => { if (etat === 'connexion'){ etat = 'erreur'; majUI() } }, 15000);
}
function arreter(){
  if (canal){ try { canal.diffuser({t:'depart', raison:'off'}) } catch(e){} const c = canal; canal = null; setTimeout(() => c.end(), 400) }
  tels.clear(); fermerVideo(); etat = 'off'; majUI();
}
function envoyer(t, d){ if (canal && t) canal.envoyer(t.f, d) }

/* ---------- Qui tient ce téléphone ? ---------- */
const actifs = () => [...tels.values()].filter(t => t.ouvert && !t.absent && t.qui && t.qui.ok);
function equipeDe(t){
  const q = t && t.qui; if (!q || !q.ok) return -1;
  if (q.type === 'equipe') return S.mode === 'equipes' && q.eq < S.equipes.length && !S.equipes.some(e => e.solo) ? q.eq : -1;
  if (q.type === 'joueur') return S.equipes.findIndex(e => e.joueurs.some(j => memeNom(j, q.nom)));
  return -1;
}
function definirQui(t, q){
  t.qui = null;
  if (!q || typeof q !== 'object') return;
  if (q.type === 'joueur'){
    const nom = String(q.nom || '').replace(/\s+/g, ' ').trim().slice(0, 18);
    if (!nom) return;
    let ex = S.joueurs.find(j => memeNom(j, nom));
    if (!ex && q.ajout) ex = F.ajouterJoueur(nom);
    t.qui = ex ? {type:'joueur', nom:ex, ok:true} : {type:'joueur', nom, ok:false};
  } else if (q.type === 'equipe' && Number.isInteger(q.eq) && q.eq >= 0 && q.eq < 4) t.qui = {type:'equipe', eq:q.eq, ok:true};
  else if (q.type === 'partage') t.qui = {type:'partage', ok:true};
}
function nomDe(t){
  const q = t.qui; if (!q) return 'Téléphone sans nom';
  if (q.type === 'joueur') return q.nom;
  if (q.type === 'equipe'){ const e = S.equipes[q.eq]; return '👥 ' + (e && !e.solo ? e.em + ' ' + e.nom : 'Équipe ' + (q.eq + 1)) }
  return '🔄 Téléphone partagé';
}
function toi(t){ envoyer(t, {t:'toi', qui:t.qui ? {type:t.qui.type, nom:t.qui.nom, eq:t.qui.eq, ok:t.qui.ok} : null, peutAjouter:!(S.ecran === 'jeu' || S.ecran === 'fin') && !!S.def, video:!!prefs.video}) }

/* ---------- Messages reçus des téléphones ---------- */
function recu(f, d){
  if (!d || typeof d !== 'object' || typeof d.t !== 'string') return;
  let t = tels.get(f);
  if (!t){ t = {f, id:'', qui:null, vu:0, ouvert:true, vue:null}; tels.set(f, t) }
  const revenu = !t.ouvert || t.absent;
  t.vu = Date.now(); t.absent = false; t.ouvert = true;
  if (d.t === 'join'){
    t.id = String(d.id || '').slice(0, 40);
    const avant = t.qui && t.qui.ok;
    definirQui(t, d.qui);
    toi(t); envoyer(t, etatPublic()); envoyer(t, {t:'vue', v:t.vue || null});     // vue null : efface un ancien écran privé (autre jeu, télé rechargée)
    if (t.qui && t.qui.ok && (!avant || revenu)) F.toast(`📱 ${nomDe(t)} : téléphone connecté`, 'ok', 2200);
    majUI(); diffuser(true); return;
  }
  if (d.t === 'ping'){ envoyer(t, {t:'pong'}); if (!t.id) envoyer(t, {t:'qui?'}); if (revenu) majUI(); return }
  if (!t.id){ envoyer(t, {t:'qui?'}); return }
  if (d.t === 'bye'){ t.ouvert = false; t.absent = true; if (S.buzz && S.buzz.f === f) S.buzz.f = null; majUI(); return }
  if (d.t === 'qui'){
    definirQui(t, d.qui); toi(t); envoyer(t, etatPublic());
    if (t.qui && t.qui.ok && !(d.qui && d.qui.ajout)) F.toast(`📱 ${nomDe(t)} : téléphone prêt`, 'ok', 2000);
    majUI(); diffuser(true); return;
  }
  if (d.t === 'buzz'){
    const eq = equipeDe(t);
    if (!buzzOuvert || F.enPause() || eq < 0 || !buzzOuvert.equipes.includes(eq)){ envoyer(t, {t:'buzz-non'}); return }
    const b = buzzOuvert; buzzOuvert = null;
    b.fn(eq);
    if (S.buzz) S.buzz.f = f;
    if (t.qui.type === 'joueur' && S.mode === 'equipes') F.toast(`📱 ${t.qui.nom} a buzzé pour ${S.equipes[eq].em} ${S.equipes[eq].nom}`, 'ok', 2200);
    diffuser(true); return;
  }
  if (d.t === 'action'){
    const id = String(d.id || '').slice(0, 24);
    if (!id || !t.vue || d.k !== t.vue.k) return;      // bouton d'un ancien écran : ignoré
    if (F.enPause() && id !== 'camera'){ envoyer(t, {t:'info', m:'⏸ La partie est en pause sur la télé.'}); return }
    for (const e of [...ecoutes]) if (e.ids.has(f) && (!e.permis || e.permis.includes(id))){ e.fn({id, v:typeof d.v === 'string' ? d.v.slice(0, 40) : null, f}); break }
    return;
  }
  if (d.t === 'trait'){ const tr = traitPropre(d); if (tr) for (const e of traitsCb) if (e.ids.has(f)) e.fn(tr); return }
  if (d.t === 'rtc') return rtc(t, d);
}
function traitPropre(d){
  const a = String(d.a || '');
  if (a === 'u' || a === 'x') return {a};
  if (a !== 'd' && a !== 's') return null;
  const p = Array.isArray(d.p) ? d.p.slice(0, 300).filter(q => Array.isArray(q) && q.length === 2 && q.every(v => typeof v === 'number' && v >= -0.05 && v <= 1.05)) : [];
  if (!p.length) return null;
  return {a, p, c:/^#[0-9a-f]{6}$/i.test(d.c || '') ? d.c : '#1d1d35', e:Math.max(.002, Math.min(.05, +d.e || .011)), g:!!d.g};
}

/* ---------- État public envoyé à tous les téléphones (aucun secret) ---------- */
function etatPublic(){
  const d = S.def || {}, prep = S.ecran !== 'intro' && S.ecran !== 'joueurs' && S.ecran;
  return {t:'etat', jeu:{id:d.id || '', titre:d.titre || '', em:d.emoji || '🎲', g:d.degrade || ''}, ecran:S.ecran || 'intro', mode:S.mode || '', pause:F.enPause(),
    joueurs:S.joueurs.slice(0, 40), avecTel:actifs().filter(t => t.qui.type === 'joueur').map(t => t.qui.nom),
    equipes:prep ? S.equipes.map(e => ({nom:e.nom, em:e.em, c:e.c, j:e.joueurs.slice(), solo:!!e.solo})) : [],
    scores:S.ecran === 'jeu' || S.ecran === 'fin' ? S.scores.slice() : [], tour:S.tour, bloques:(S.bloques || []).slice(),
    buzz:S.buzz ? {o:!!S.buzz.ouvert && !!buzzOuvert, e:S.buzz.equipes, q:S.buzz.qui, f:S.buzz.f || null} : null,
    fin:S.ecran === 'fin' && S.classement ? S.classement : null};
}
function diffuser(force){
  if (!canal || etat !== 'pret') return;
  const e = etatPublic(), j = JSON.stringify(e);
  if (!force && j === dernierEnvoi && Date.now() - dernierT < 5000) return;
  dernierEnvoi = j; dernierT = Date.now();
  canal.diffuser(e);
}
setInterval(() => {
  const t = Date.now(); let change = false;
  for (const x of tels.values()){
    if (x.ouvert && !x.absent && t - x.vu > 15000){ x.absent = true; change = true }
    if (x.absent && t - x.vu > 30 * 60e3) tels.delete(x.f);
  }
  if (change) majUI();
  diffuser(false);
}, 400);
addEventListener('pagehide', () => { if (canal) try { canal.diffuser({t:'depart'}) } catch(e){} });

/* ---------- Vidéo du téléphone affichée sur la télé (WebRTC, de pair à pair) ---------- */
let video = null;      // {f, k, pc, el}
function fermerVideo(prevenir){
  if (!video) return;
  const v = video; video = null;
  try { v.pc.close() } catch(e){}
  v.el.remove(); document.body.classList.remove('fx-avec-video');
  if (prevenir){ const t = tels.get(v.f); envoyer(t, {t:'rtc', type:'stop', k:v.k}) }
}
async function rtc(t, d){
  const k = String(d.k || '').slice(0, 20);
  if (d.type === 'offre'){
    if (!prefs.video || !window.RTCPeerConnection){ envoyer(t, {t:'rtc', type:'refus', k, m:prefs.video ? 'Vidéo impossible sur cette télé.' : 'La vidéo est désactivée sur la télé.'}); return }
    if (typeof d.sdp !== 'string' || d.sdp.length > 20000) return;
    fermerVideo(true);
    const pc = new RTCPeerConnection({iceServers:ICE});
    const el = document.createElement('div'); el.className = 'fx-video attente' + (d.face === 'environment' ? ' dos' : '');
    document.body.classList.add('fx-avec-video');
    el.innerHTML = `<video autoplay playsinline muted></video><div class="lab">📹 ${esc(nomDe(t))}<span class="etat"> · connexion…</span></div><button class="fantome" data-fermer title="Masquer la vidéo">✖</button>`;
    document.body.append(el);
    el.querySelector('[data-fermer]').onclick = () => fermerVideo(true);
    video = {f:t.f, k, pc, el};
    pc.ontrack = e => { const v = el.querySelector('video'); v.srcObject = e.streams[0] || new MediaStream([e.track]); v.play().catch(() => {}); el.classList.remove('attente'); el.querySelector('.etat').textContent = ' · en direct' };
    pc.onicecandidate = e => { if (e.candidate) envoyer(t, {t:'rtc', type:'ice', k, c:e.candidate.toJSON()}) };
    pc.onconnectionstatechange = () => {
      if (!video || video.pc !== pc) return;
      if (pc.connectionState === 'failed'){ F.toast('📹 La vidéo du téléphone n\'a pas pu s\'afficher (réseau). Astuce : mettez la télé et le téléphone sur le même Wi-Fi.', 'err', 7000); envoyer(t, {t:'rtc', type:'refus', k, m:'Connexion vidéo impossible : mettez le téléphone sur le même Wi-Fi que la télé.'}); fermerVideo() }
    };
    /* Les candidats réseau du téléphone peuvent arriver avant la fin de cette mise en place : ils attendent « pret ». */
    video.pret = (async () => {
      await pc.setRemoteDescription({type:'offer', sdp:d.sdp});
      const r = await pc.createAnswer(); await pc.setLocalDescription(r);
      envoyer(t, {t:'rtc', type:'reponse', k, sdp:pc.localDescription.sdp});
    })().catch(() => { if (video && video.pc === pc) fermerVideo(); envoyer(t, {t:'rtc', type:'refus', k, m:'Vidéo refusée par la télé.'}) });
    return;
  }
  if (!video || video.f !== t.f || video.k !== k) return;
  if (d.type === 'ice' && d.c && typeof d.c === 'object'){ const v = video; try { await v.pret; await v.pc.addIceCandidate(d.c) } catch(e){} }
  if (d.type === 'stop') fermerVideo();
}

/* ---------- Interface sur la télé ---------- */
function lienQR(){
  const u = new URL('../manette/', ICI);
  u.search = '?c=' + salon.code + (TEST_BROKER ? '&broker=' + encodeURIComponent(TEST_BROKER) : '');
  return u.href + (canal ? canal.lien() : '');
}
function qrSvg(){
  try { const q = qrcode(0, 'M'); q.addData(lienQR()); q.make(); return q.createSvgTag({cellSize:4, margin:2, scalable:true}) } catch(e){ return '' }
}
const listeTels = () => [...tels.values()].filter(t => t.id && (t.ouvert || Date.now() - t.vu < 10 * 60e3));
function puces(){
  const l = listeTels();
  if (!l.length) return '<span class="dim">Aucun téléphone pour l\'instant.</span>';
  return l.map(t => `<span class="fx-tel-puce ${t.absent || !t.ouvert ? 'absent' : ''} ${t.qui && !t.qui.ok ? 'attente' : ''}">${t.absent || !t.ouvert ? '⏳' : t.qui && t.qui.ok ? '✅' : '❔'} ${esc(t.qui ? nomDe(t) : 'Choisit son nom…')}${t.qui && !t.qui.ok ? ' (pas dans la partie)' : ''}<button class="petit" data-tel-oublier="${esc(t.f)}" title="Retirer ce téléphone" aria-label="Retirer ce téléphone">✖</button></span>`).join('');
}
function contenuPanneau(grand){
  if (etat === 'off') return `<div class="fx-tel-off"><b>📱 Téléphones désactivés</b><span class="dim">Le jeu se joue sur la télé seule.</span><button class="ciel petit" data-tel-act="on">📱 Jouer aussi avec les téléphones</button></div>`;
  if (etat === 'chargement' || etat === 'connexion') return `<div class="fx-tel-off"><b>📱 Téléphones</b><span class="dim">⏳ Connexion en cours…</span></div>`;
  if (etat !== 'pret') return `<div class="fx-tel-off"><b>📱 Téléphones indisponibles</b><span class="dim">${etat === 'horsligne' ? 'Pas d\'Internet : les téléphones ont besoin d\'Internet. Le jeu marche sans eux.' : etat === 'incompatible' ? 'Ce navigateur ne permet pas la connexion chiffrée des téléphones. Le jeu marche sans eux.' : 'Le relais ne répond pas. Le jeu marche sans téléphone.'}</span><button class="fantome petit" data-tel-act="reessayer">↻ Réessayer</button></div>`;
  const url = lienQR().split('#')[0].replace(/\?.*$/, '');
  return `<div class="fx-tel-qr ${grand ? 'grand' : ''}"><div class="qr">${qrSvg()}</div>
    <div class="txt"><b>📱 Jouez avec votre téléphone</b><span class="dim">Scannez le QR code : buzzer, réponses, mot secret à mimer. Un téléphone par joueur, par équipe, ou un seul qu'on se passe.</span>
    <span class="fx-tel-code">Code : <b>${salon.code}</b></span>${grand ? `<span class="dim" style="font-size:var(--t-s)">Sans QR code : ${esc(url)} puis le code.</span>` : ''}</div></div>
    <div class="fx-tel-liste" data-tel-liste>${puces()}</div>`;
}
function majUI(){
  document.querySelectorAll('[data-tel-panneau]').forEach(el => {
    const grand = el.hasAttribute('data-grand'), cle = etat + '|' + (salon ? salon.code : '') + '|' + grand;
    if (el.dataset.cle !== cle){ el.dataset.cle = cle; el.innerHTML = contenuPanneau(grand) }
    else { const l = el.querySelector('[data-tel-liste]'); if (l) l.innerHTML = puces() }
  });
  const n = actifs().length;
  document.querySelectorAll('.fx-tel-btn').forEach(b => { b.classList.toggle('coupee', etat === 'off'); const s = b.querySelector('.fx-tel-nb'); if (s){ s.textContent = n; s.hidden = !n } });
  document.querySelectorAll('.fx-score[data-eq]').forEach(el => { const i = +el.dataset.eq, b = el.querySelector('.fx-tel-eq'); if (b) b.hidden = !actifs().some(t => equipeDe(t) === i) });
  clearTimeout(timerEtat); timerEtat = setTimeout(() => { if (rafraichirPrepa()) {} }, 50);
}
/* Les écrans de préparation affichent 📱 à côté des joueurs connectés : petit rafraîchissement ciblé. */
let derniersNoms = '';
function rafraichirPrepa(){
  const noms = actifs().map(t => t.qui.type === 'joueur' ? t.qui.nom : '').join('|');
  if (noms === derniersNoms) return false;
  derniersNoms = noms;
  document.querySelectorAll('.fx-joueur[data-i]').forEach(el => {
    const nom = S.joueurs[+el.dataset.i], n = el.querySelector('.n'); if (!n || nom == null) return;
    const a = n.querySelector('.fx-tel-mini'), doit = aUnTel(nom);
    if (doit && !a) n.insertAdjacentHTML('afterbegin', '<span class="fx-tel-mini" title="Joue avec son téléphone">📱</span>');
    if (!doit && a) a.remove();
  });
  return true;
}
const aUnTel = nom => actifs().some(t => t.qui.type === 'joueur' && memeNom(t.qui.nom, nom));
document.addEventListener('click', e => {
  const a = e.target.closest('[data-tel-act]'), o = e.target.closest('[data-tel-oublier]');
  if (a){
    e.stopPropagation();
    if (a.dataset.telAct === 'on' || a.dataset.telAct === 'reessayer'){ prefs.telephones = true; sauverPrefs(); if (canal){ canal.end(); canal = null } etat = 'off'; demarrer() }
  }
  if (o){
    e.stopPropagation();
    const t = tels.get(o.dataset.telOublier); if (t){ envoyer(t, {t:'oublie'}); tels.delete(t.f) }
    majUI(); diffuser(true);
  }
});
addEventListener('online', () => { if (prefs.telephones && (etat === 'horsligne' || etat === 'erreur')){ etat = 'off'; demarrer() } });

function fenetre(){
  const f = F.fenetre(`<h2>📱 Téléphones</h2>
    <div data-tel-panneau data-grand class="fx-tel-panneau"></div>
    <div class="grille" style="margin-top:10px">
      <button class="fantome" data-o="video">${prefs.video ? '📹 Vidéo des téléphones : autorisée' : '📹 Vidéo des téléphones : refusée'}</button>
      <button class="fantome" data-o="off">${prefs.telephones ? '🚫 Jouer sans téléphone' : '📱 Activer les téléphones'}</button>
    </div>
    <p class="dim" style="text-align:center;font-size:var(--t-s)">Liaison chiffrée de bout en bout. La vidéo passe directement du téléphone à la télé (même Wi-Fi conseillé).</p>
    <div class="fx-actions"><button class="or" data-o="ok" data-primaire>OK</button></div>`);
  majUI();
  f.boite.addEventListener('click', e => {
    const o = e.target.closest('[data-o]')?.dataset.o; if (!o) return;
    if (o === 'ok') return f.fermer();
    if (o === 'video'){ prefs.video = !prefs.video; sauverPrefs(); if (!prefs.video) fermerVideo(true); tels.forEach(t => toi(t)); f.fermer(); fenetre(); return }
    if (o === 'off'){ prefs.telephones = !prefs.telephones; sauverPrefs(); if (prefs.telephones) demarrer(); else arreter(); f.fermer(); fenetre() }
  });
}

/* ---------- API utilisée par le socle (famille.js) et les jeux ---------- */
F.tel = {
  bouton: () => `<button class="fantome fx-tel-btn${etat === 'off' ? ' coupee' : ''}" data-nav="tel" title="Téléphones : QR code, buzzers">📱<span class="fx-tel-nb" ${actifs().length ? '' : 'hidden'}>${actifs().length}</span></button>`,
  panneau: () => `<div class="fx-tel-panneau" data-tel-panneau></div>`,
  resume(){
    if (etat === 'off') return '';
    const l = actifs();
    return `<div class="fx-tel-resume">${l.length ? `📱 ${l.length} téléphone${l.length > 1 ? 's' : ''} : ${l.map(t => esc(nomDe(t))).join(', ')}` : '📱 Aucun téléphone connecté (facultatif)'}<button class="fantome petit" data-nav="tel">${l.length ? 'QR code' : '📱 Connecter des téléphones'}</button></div>`;
  },
  resumeEquipe: i => { const n = actifs().filter(t => equipeDe(t) === i).length; return n ? ` · 📱 ${n}` : '' },
  aUnTel,
  apresRendu(){ derniersNoms = ''; majUI(); diffuser(true) },
  fenetre,
  /* Buzzer ouvert : les téléphones des équipes (ou joueurs) autorisées peuvent buzzer. */
  buzzer(equipes, fn){
    const b = buzzOuvert = {equipes:equipes.slice(), fn};
    diffuser(true);
    return () => { if (buzzOuvert === b) buzzOuvert = null; diffuser(true) };
  },
  /* Téléphones qui doivent recevoir une vue : celui du joueur, sinon celui de son équipe, sinon le téléphone partagé. */
  pour({eq = null, joueur = null, partage = false} = {}){
    const l = actifs(), ids = a => a.map(t => t.f);
    if (joueur){
      const a = l.filter(t => t.qui.type === 'joueur' && memeNom(t.qui.nom, joueur)); if (a.length) return ids(a);
      if (eq != null && S.mode === 'equipes'){ const b = l.filter(t => t.qui.type === 'equipe' && t.qui.eq === eq); if (b.length) return ids(b) }
    } else if (eq != null){ const a = l.filter(t => equipeDe(t) === eq); if (a.length) return ids(a) }
    if (partage){ const a = l.filter(t => t.qui.type === 'partage'); if (a.length) return ids(a) }
    return [];
  },
  nom: ids => { const t = tels.get((ids || [])[0]); return t ? nomDe(t) : '' },
  vue(ids, v){
    for (const f of ids){
      const t = tels.get(f); if (!t) continue;
      t.vue = v ? {...v, k:++seqVue} : null;
      envoyer(t, {t:'vue', v:t.vue});
    }
  },
  ecouter(ids, permis, fn){ const e = {ids:new Set(ids), permis, fn}; ecoutes.add(e); return () => ecoutes.delete(e) },
  traits(ids, fn){ const e = {ids:new Set(ids), fn}; traitsCb.add(e); return () => traitsCb.delete(e) },
  liberer(){
    for (const t of tels.values()) if (t.vue){ t.vue = null; envoyer(t, {t:'vue', v:null}) }
    ecoutes.clear(); traitsCb.clear(); buzzOuvert = null; fermerVideo(true); diffuser(true);
  },
  fermerVideo: () => fermerVideo(true),
  /* Pour les tests automatisés : état courant (lecture seule). */
  etat: () => ({etat, code:salon ? salon.code : '', lien:canal && salon ? lienQR() : '', tels:[...tels.values()].map(t => ({f:t.f, id:t.id, qui:t.qui, absent:!!t.absent, ouvert:t.ouvert, eq:equipeDe(t), vue:t.vue ? t.vue.type : null})), buzz:!!buzzOuvert, video:video ? {f:video.f, live:!video.el.classList.contains('attente')} : null}),
  activer(on){ prefs.telephones = !!on; sauverPrefs(); on ? demarrer() : arreter() },
  actif: () => !!prefs.telephones,       // téléphones voulus par l'organisateur (règles affichées en conséquence)
};
if (prefs.telephones) setTimeout(demarrer, 0); else majUI();
})();

/* =====================================================================
   JEUX EN FAMILLE — socle commun des 5 jeux « un seul écran »
   Inscription des joueurs, équipes, réglages, présentation, scores,
   chronomètre, buzzer, pause, sauvegarde locale, podium, sons, voix.
   Ce fichier n'est chargé que par les pages du dossier famille/ :
   il ne touche à aucun jeu de la page 1.

   Un jeu se déclare avec  Famille.jeu({ id, titre, …, demarrer })  ;
   demarrer(api, etatSauvegarde) est une fonction async qui pilote
   la partie avec les briques de l'api (voir README.md du dossier).
   ===================================================================== */
(function(){
'use strict';
const F = window.Famille = {};
const ABANDON = F.ABANDON = {abandon:true, toString(){ return 'Partie interrompue' }};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
F.$ = $; F.$$ = $$; F.esc = esc;
F.melanger = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
F.hasard = a => a[Math.floor(Math.random() * a.length)];
F.entre = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
/* Empreinte courte d'un texte (nom des fichiers audio de secours) : FNV-1a 32 bits. */
F.empreinte = s => { let h = 0x811c9dc5; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0 } return h.toString(16).padStart(8, '0') };

const PAGE2 = '../', ACCUEIL = '../../jeux/';
F.PAGE2 = PAGE2; F.ACCUEIL = ACCUEIL;

/* ---------- Messages ---------- */
function toast(msg, type = '', ms = 4200){
  let box = $('.fx-toasts');
  if (!box){ box = document.createElement('div'); box.className = 'fx-toasts'; box.setAttribute('role', 'status'); document.body.append(box) }
  const d = document.createElement('div'); d.className = 'fx-toast ' + type; d.textContent = msg; box.append(d);
  setTimeout(() => d.remove(), ms);
}
F.toast = toast;
addEventListener('error', e => {
  if (e.target && e.target !== window) return;               // ressource manquante : gérée par chaque jeu
  toast('Petit souci technique (' + (e.message || 'erreur') + '). La partie continue.', 'err');
}, true);
addEventListener('unhandledrejection', e => {
  if (e.reason === ABANDON){ e.preventDefault(); return }
  toast('Petit souci technique (' + ((e.reason && e.reason.message) || e.reason) + '). La partie continue.', 'err');
});

/* ---------- Stockage local (jamais envoyé ailleurs) ---------- */
let alerteStockage = false;
const store = F.store = {
  get(k, d){ try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v) } catch(e){ return d } },
  set(k, v){
    try { localStorage.setItem(k, JSON.stringify(v)); return true }
    catch(e){ if (!alerteStockage){ alerteStockage = true; toast('Sauvegarde impossible sur ce navigateur (navigation privée ou mémoire pleine) : la partie continue sans sauvegarde.', 'err', 7000) } return false }
  },
  del(k){ try { localStorage.removeItem(k) } catch(e){} }
};
const prefs = Object.assign({volume:.8, muet:false, lite:null}, store.get('famille-prefs', {}));
const sauverPrefs = () => store.set('famille-prefs', prefs);
F.prefs = prefs;

/* ---------- Sons (générés dans le navigateur, aucun fichier) ---------- */
let ctx = null, sortie = null;
function audio(){
  if (!ctx){
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); sortie = ctx.createGain(); sortie.connect(ctx.destination); majVolume() }
    catch(e){ return null }
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}
function majVolume(){ if (sortie) sortie.gain.value = prefs.muet ? 0 : prefs.volume }
F.audio = audio; F.sortieAudio = () => (audio(), sortie);
function bip(f, t, d, o = {}){
  const a = audio(); if (!a) return;
  const osc = a.createOscillator(), g = a.createGain();
  osc.type = o.type || 'sine'; osc.frequency.setValueAtTime(f, t);
  if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, t + d);
  const v = o.vol ?? .22;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + (o.att ?? .01)); g.gain.exponentialRampToValueAtTime(.0008, t + d);
  osc.connect(g); g.connect(sortie); osc.start(t); osc.stop(t + d + .05);
}
function bruit(t, d, vol = .15, f = 1200){
  const a = audio(); if (!a) return;
  const b = a.createBuffer(1, Math.ceil(a.sampleRate * d), a.sampleRate), x = b.getChannelData(0);
  for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length);
  const s = a.createBufferSource(), fl = a.createBiquadFilter(), g = a.createGain();
  fl.type = 'bandpass'; fl.frequency.setValueAtTime(f, t); fl.frequency.exponentialRampToValueAtTime(f * 4, t + d);
  g.gain.value = vol; s.buffer = b; s.connect(fl); fl.connect(g); g.connect(sortie); s.start(t);
}
const SONS = {
  clic: t => bip(880, t, .06, {type:'triangle', vol:.12}),
  buzz: t => { bip(196, t, .42, {type:'square', vol:.16, f2:150}); bip(294, t, .42, {type:'sawtooth', vol:.08, f2:220}) },
  bon: t => [523, 659, 784, 1047].forEach((f, i) => bip(f, t + i * .08, .28, {type:'triangle', vol:.2})),
  faux: t => { bip(220, t, .3, {type:'sawtooth', vol:.12, f2:180}); bip(165, t + .22, .45, {type:'sawtooth', vol:.12, f2:110}) },
  tic: t => bip(1200, t, .04, {type:'square', vol:.06}),
  fin: t => [0, .18, .36].forEach((d, i) => bip(i === 2 ? 440 : 660, t + d, .16, {type:'square', vol:.12})),
  points: t => [660, 880, 1320].forEach((f, i) => bip(f, t + i * .06, .14, {type:'triangle', vol:.16})),
  fanfare: t => [[523, 0], [659, .14], [784, .28], [1047, .42], [784, .62], [1047, .76]].forEach(([f, d]) => { bip(f, t + d, .35, {type:'triangle', vol:.2}); bip(f / 2, t + d, .35, {type:'sine', vol:.12}) }),
  whoosh: t => bruit(t, .45, .2, 500),
  revele: t => [784, 988, 1175, 1568].forEach((f, i) => bip(f, t + i * .05, .5, {type:'sine', vol:.12})),
  pop: t => bip(600, t, .09, {type:'sine', vol:.18, f2:1200}),
};
F.son = nom => { const a = audio(); if (!a || !SONS[nom] || prefs.muet) return; try { SONS[nom](a.currentTime + .01) } catch(e){} };

/* ---------- Voix : voix de l'appareil, sinon fichier de secours, sinon le texte reste affiché ---------- */
let voix = [];
const chargeVoix = () => { try { voix = speechSynthesis.getVoices() } catch(e){} };
if ('speechSynthesis' in window){ chargeVoix(); try { speechSynthesis.addEventListener('voiceschanged', chargeVoix) } catch(e){} }
const voixPour = l => voix.find(v => (v.lang || '').toLowerCase().replace('_', '-').startsWith(l === 'ta' ? 'ta' : 'fr'));
F.voixDispo = l => !!voixPour(l);
const lecteur = new Audio(); lecteur.preload = 'none';
let dejaPrevenu = {};
F.audioSecours = null;          // { dossier:'audio-ta/', liste:{empreinte:1} } fourni par un jeu
F.taire = () => { try { speechSynthesis.cancel() } catch(e){} try { lecteur.pause() } catch(e){} };
F.dire = (texte, l = 'fr') => {
  if (!texte) return false;
  F.taire();
  const v = voixPour(l);
  if (v && 'speechSynthesis' in window){
    try { const u = new SpeechSynthesisUtterance(texte); u.lang = v.lang; u.voice = v; u.rate = l === 'ta' ? .9 : .95; u.volume = prefs.muet ? 0 : Math.max(.2, prefs.volume); speechSynthesis.speak(u); return true } catch(e){}
  }
  const s = F.audioSecours, h = F.empreinte(texte);
  if (l === 'ta' && s && s.liste && s.liste[h]){
    lecteur.src = s.dossier + h + '.mp3'; lecteur.volume = prefs.muet ? 0 : prefs.volume;
    lecteur.play().catch(() => toast('Fichier audio tamoul introuvable : le texte reste affiché.', 'err'));
    if (!dejaPrevenu.sec){ dejaPrevenu.sec = 1; toast('Pas de voix tamoule sur cet appareil : voix de secours enregistrée (robotique).') }
    return true;
  }
  if (!dejaPrevenu[l]){ dejaPrevenu[l] = 1; toast(l === 'ta' ? 'Pas de voix tamoule sur cet appareil : lisez le texte tamoul ou sa prononciation affichée.' : 'Pas de voix française disponible : le texte reste affiché.', 'err', 6000) }
  if ('speechSynthesis' in window && l === 'fr' && !voix.length){ try { const u = new SpeechSynthesisUtterance(texte); u.lang = 'fr-FR'; speechSynthesis.speak(u); return true } catch(e){} }
  return false;
};

/* ---------- Horloge que l'on peut mettre en pause ---------- */
let enPause = false, debutPause = 0, cumulPause = 0;
const maintenant = () => performance.now() - cumulPause - (enPause ? performance.now() - debutPause : 0);
const abonnes = new Set();
setInterval(() => { const t = maintenant(); abonnes.forEach(f => { try { f(t) } catch(e){ console.error(e) } }) }, 100);
F.maintenant = maintenant;

/* ---------- Divers navigateur ---------- */
let verrou = null;
async function garderEcran(){ try { if ('wakeLock' in navigator && document.visibilityState === 'visible' && !verrou){ verrou = await navigator.wakeLock.request('screen'); verrou.addEventListener('release', () => verrou = null) } } catch(e){} }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && S.ecran === 'jeu') garderEcran() });
const pleinEcranDispo = !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen);
function pleinEcran(){
  try {
    if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen).call(document.documentElement).catch?.(() => toast('Plein écran refusé par le navigateur.', 'err'));
  } catch(e){ toast('Plein écran non disponible sur ce navigateur.', 'err') }
}
function appliquerLite(){ document.documentElement.classList.toggle('fx-lite', !!prefs.lite) }
appliquerLite();
/* Appareil lent : on mesure la fluidité une fois et on réduit les animations si besoin. */
if (prefs.lite === null && window.requestAnimationFrame){
  let n = 0, t0 = 0;
  const f = t => { if (!t0) t0 = t; if (++n < 45) return requestAnimationFrame(f); const ms = (t - t0) / 44; prefs.lite = ms > 45; sauverPrefs(); appliquerLite(); if (prefs.lite) toast('Animations réduites pour garder le jeu fluide sur cet appareil (modifiable dans 🔊 Son et affichage).') };
  setTimeout(() => requestAnimationFrame(f), 1200);
}
/* Fonctionnement hors ligne : mise en cache des fichiers des 5 jeux. */
if ('serviceWorker' in navigator && /^(https:|http:\/\/(localhost|127\.0\.0\.1))/.test(location.href) && !/[?&]nosw/.test(location.search))
  addEventListener('load', () => navigator.serviceWorker.register('../sw.js', {scope:'../'}).catch(() => {}));

/* ---------- Fenêtres ---------- */
const pileFenetres = [];
function fenetre(html, {fermable = true, onFerme} = {}){
  const v = document.createElement('div'); v.className = 'fx-voile';
  v.innerHTML = `<div class="fx-fenetre" role="dialog" aria-modal="true">${html}</div>`;
  const precedent = document.activeElement;
  const f = {el:v, boite:v.firstChild, fermable, fermer(val){ if (!v.isConnected) return; v.remove(); pileFenetres.splice(pileFenetres.indexOf(f), 1); onFerme && onFerme(val); try { precedent && precedent.isConnected && precedent.focus() } catch(e){} }};
  pileFenetres.push(f); document.body.append(v);
  v.addEventListener('click', e => { if (e.target === v && fermable) f.fermer() });
  setTimeout(() => (v.querySelector('[data-primaire]') || v.querySelector('button, input'))?.focus(), 30);
  return f;
}
F.fenetre = fenetre;
F.confirmer = (titre, texte, oui = 'Oui', non = 'Annuler') => new Promise(res => {
  const f = fenetre(`<h2>${esc(titre)}</h2><p style="text-align:center;font-size:var(--t-m)">${esc(texte)}</p>
    <div class="fx-actions"><button class="fantome" data-r="0">${esc(non)}</button><button class="or" data-r="1" data-primaire>${esc(oui)}</button></div>`, {onFerme:v => res(!!v)});
  f.boite.addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (b) f.fermer(b.dataset.r === '1') });
});

function fenetreSon(){
  const f = fenetre(`<h2>🔊 Son et affichage</h2>
    <label class="fx-reglage"><span class="lab">Volume : <b id="fxv">${Math.round(prefs.volume * 100)} %</b></span><input type="range" min="0" max="1" step="0.05" value="${prefs.volume}" id="fxvol"></label>
    ${F.musique ? `<label class="fx-reglage"><span class="lab">🎵 Musique d'ambiance : <b id="fxmv">${prefs.musiqueOff ? 'coupée' : Math.round(prefs.musique * 100) + ' %'}</b></span><input type="range" min="0" max="1" step="0.05" value="${prefs.musiqueOff ? 0 : prefs.musique}" id="fxmus"></label>` : ''}
    <div class="grille">
      <button class="ciel" data-a="test">🎵 Test sonore</button>
      <button class="fantome" data-a="muet">${prefs.muet ? '🔈 Remettre le son' : '🔇 Couper le son'}</button>
      <button class="fantome" data-a="lite">${prefs.lite ? '✨ Animations complètes' : '🐢 Animations réduites'}</button>
      ${pleinEcranDispo ? '<button class="fantome" data-a="pe">⛶ Plein écran</button>' : ''}
    </div>
    <p class="dim" style="text-align:center">Voix française : ${F.voixDispo('fr') ? '✅ disponible' : '❌ absente'} · Voix tamoule : ${F.voixDispo('ta') ? '✅ disponible' : '❌ absente sur cet appareil'}</p>
    <div class="fx-actions"><button class="or" data-a="ok" data-primaire>OK</button></div>`);
  const r = $('#fxvol', f.boite);
  r.addEventListener('input', () => { prefs.volume = +r.value; prefs.muet = false; majVolume(); $('#fxv', f.boite).textContent = Math.round(prefs.volume * 100) + ' %'; sauverPrefs() });
  r.addEventListener('change', () => F.son('points'));
  const rm = $('#fxmus', f.boite);
  if (rm) rm.addEventListener('input', () => { F.musique.volume(+rm.value); if (+rm.value === 0 && !prefs.musiqueOff) F.musique.basculer(); $('#fxmv', f.boite).textContent = prefs.musiqueOff ? 'coupée' : Math.round(prefs.musique * 100) + ' %' });
  f.boite.addEventListener('click', e => {
    const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
    if (a === 'ok') return f.fermer();
    if (a === 'test'){ prefs.muet = false; majVolume(); sauverPrefs(); F.son('fanfare'); return }
    if (a === 'muet'){ prefs.muet = !prefs.muet; majVolume(); sauverPrefs(); f.fermer(); fenetreSon(); return }
    if (a === 'lite'){ prefs.lite = !prefs.lite; sauverPrefs(); appliquerLite(); f.fermer(); fenetreSon(); return }
    if (a === 'pe') pleinEcran();
  });
}
F.fenetreSon = fenetreSon;

/* ---------- Clavier, télécommande, navigation par flèches ---------- */
const FOCUSABLE = 'button:not([disabled]), a[href], input:not([type=hidden]):not([disabled]), select, [tabindex]:not([tabindex="-1"])';
const visible = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden' };
function couche(){ return pileFenetres.length ? pileFenetres[pileFenetres.length - 1].el : ($('.fx-banniere') || document) }
function naviguer(dir){
  const zone = couche(), els = $$(FOCUSABLE, zone).filter(visible);
  if (!els.length) return;
  const cur = document.activeElement;
  if (!cur || cur === document.body || !els.includes(cur)){ (zone.querySelector('[data-primaire]') || els[0]).focus(); return }
  const r = cur.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  let best = null, bd = Infinity;
  for (const e of els){
    if (e === cur) continue;
    const q = e.getBoundingClientRect(), x = q.left + q.width / 2, y = q.top + q.height / 2, dx = x - cx, dy = y - cy;
    let ok, d;
    if (dir === 'ArrowRight'){ ok = q.left >= r.right - 8 || dx > r.width / 2; d = Math.abs(dx) + Math.abs(dy) * 2.5 }
    if (dir === 'ArrowLeft'){ ok = q.right <= r.left + 8 || -dx > r.width / 2; d = Math.abs(dx) + Math.abs(dy) * 2.5 }
    if (dir === 'ArrowDown'){ ok = q.top >= r.bottom - 8 || dy > r.height / 2; d = Math.abs(dy) + Math.abs(dx) * 1.5 }
    if (dir === 'ArrowUp'){ ok = q.bottom <= r.top + 8 || -dy > r.height / 2; d = Math.abs(dy) + Math.abs(dx) * 1.5 }
    if (ok && d < bd){ bd = d; best = e }
  }
  if (best){ best.focus(); best.scrollIntoView?.({block:'nearest', inline:'nearest'}) }
}
const liaisons = [];       // raccourcis actifs du jeu : {touches:Set, fn}
F.lier = (touches, fn, {modal = false} = {}) => { const l = {touches:new Set(touches.map(t => t.length === 1 ? t.toLowerCase() : t)), fn, modal}; liaisons.push(l); return () => { const i = liaisons.indexOf(l); if (i >= 0) liaisons.splice(i, 1) } };
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key, t = e.target;
  const saisie = t && (t.tagName === 'INPUT' && !['range', 'checkbox', 'button'].includes(t.type) || t.tagName === 'TEXTAREA');
  if (k === 'Escape'){
    e.preventDefault();
    const f = pileFenetres[pileFenetres.length - 1];
    if (f){ if (f.fermable) f.fermer(); return }
    if (saisie){ t.blur(); return }
    if (S.ecran === 'jeu') return S.api && S.api.pause();
    const r = $('[data-retour]'); if (r) r.click();
    return;
  }
  if (k.startsWith('Arrow')){
    if (saisie && (k === 'ArrowLeft' || k === 'ArrowRight')) return;
    if (t && t.closest && t.closest('[data-fleches]')) return;      // zone qui gère elle-même les flèches
    e.preventDefault(); naviguer(k); return;
  }
  if (pileFenetres.length || $('.fx-banniere')){
    if (pileFenetres.length) for (let i = liaisons.length - 1; i >= 0; i--) if (liaisons[i].modal && liaisons[i].touches.has(k)){ e.preventDefault(); liaisons[i].fn(k, e); return }
    if (k === 'Enter' && (!t || t === document.body)){ const p = couche().querySelector('[data-primaire]'); if (p){ e.preventDefault(); p.click() } }
    if ($('.fx-banniere') && !pileFenetres.length && (k === 'Enter' || k === ' ')){ e.preventDefault(); $('.fx-banniere').click() }
    return;
  }
  if (saisie) return;
  if (k === 'Enter' && t && t !== document.body && t.matches(FOCUSABLE)) return;    // Entrée active le bouton choisi
  for (let i = liaisons.length - 1; i >= 0; i--){
    if (liaisons[i].touches.has(k)){ e.preventDefault(); liaisons[i].fn(k, e); return }
  }
  if (k === 'Enter'){ const p = $('[data-primaire]:not([disabled])'); if (p){ e.preventDefault(); p.click() } return }
  if (k === 'p' && S.ecran === 'jeu'){ e.preventDefault(); S.api && S.api.pause() }
});
/* Boutons « écouter » des blocs bilingues */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-dire]'); if (!b) return;
  e.stopPropagation(); F.dire(b.dataset.dire, b.dataset.l || 'fr');
});
/* Le premier contact déverrouille le son (règle des navigateurs). */
['pointerdown', 'keydown'].forEach(ev => addEventListener(ev, () => audio(), {once:true, capture:true}));

/* ---------- Bloc bilingue (français / tamoul / prononciation + écoute) ---------- */
F.bi = (o, {ecoute = true, langue = S.langue, cls = ''} = {}) => {
  if (!o) return '';
  if (typeof o === 'string') o = {fr:o};
  const ta = langue !== 'fr' && o.ta;
  return `<div class="fx-bi ${cls}"><div class="fr">${esc(o.fr)}</div>${ta ? `<div class="ta" lang="ta">${esc(o.ta)}</div>${o.tr ? `<div class="tr">${esc(o.tr)}</div>` : ''}` : ''}${ecoute ? `<div class="ecoute"><button class="petit" data-dire="${esc(o.dit || o.fr)}" data-l="fr" tabindex="-1">🔊 Français</button>${ta ? `<button class="petit" data-dire="${esc(o.ta)}" data-l="ta" tabindex="-1">🔊 தமிழ்</button>` : ''}</div>` : ''}</div>`;
};

/* =====================================================================
   DÉROULEMENT D'UN JEU
   ===================================================================== */
const MODELES = [
  {nom:'Les Tigres', em:'🐯', c:'#ff5d73'},
  {nom:'Les Dauphins', em:'🐬', c:'#3fb6ff'},
  {nom:'Les Perroquets', em:'🦜', c:'#3ee08f'},
  {nom:'Les Abeilles', em:'🐝', c:'#ffc83d'},
];
F.MODELES = MODELES;
const conseil = n => n <= 5 ? [2] : n <= 8 ? [2, 3] : n <= 12 ? [3] : [4];
/* Chacun pour soi (ou seul) : chaque joueur est son propre camp, avec sa couleur et son animal. */
const PERSOS = [['🦊', '#ff8c42'], ['🐬', '#3fb6ff'], ['🐸', '#3ee08f'], ['🦁', '#ffc83d'], ['🦄', '#f7a8ff'], ['🐯', '#ff5d73'], ['🐨', '#b8c8ff'], ['🐢', '#c8f26b'],
  ['🐙', '#ff9fb3'], ['🐧', '#6bf2e0'], ['🦉', '#ffb86b'], ['🐝', '#ffe08a'], ['🐵', '#e0b48a'], ['🦖', '#a3f7bf'], ['🐞', '#ff7a7a'], ['🐳', '#90e8ff']];
const MAX_SOLO = F.MAX_SOLO = 16;
F.individuels = joueurs => joueurs.map((j, i) => ({nom:j, em:PERSOS[i % PERSOS.length][0], c:PERSOS[i % PERSOS.length][1], joueurs:[j], solo:true}));
F.individuel = () => S.mode === 'solo';
/* Mots qui changent selon le mode : « équipe » ou « joueur ». */
F.mots = () => S.mode === 'solo' ? {equipe:'joueur', Equipe:'Joueur', equipes:'joueurs', autres:'les autres joueurs', auxAutres:'aux autres joueurs', pourAutres:'pour les autres joueurs', quelle:'Quel joueur', uneAutre:'Un autre joueur', vous:'toi', aVous:'à toi'}
  : {equipe:'équipe', Equipe:'Équipe', equipes:'équipes', autres:'les autres équipes', auxAutres:'aux autres équipes', pourAutres:'pour les autres équipes', quelle:'Quelle équipe', uneAutre:'Une autre équipe', vous:'vous', aVous:'à vous'};
F.conseilEquipes = conseil;
F.repartir = (joueurs, nb) => {
  const eq = MODELES.slice(0, nb).map(m => ({...m, joueurs:[]}));
  F.melanger(joueurs).forEach((j, i) => eq[i % nb].joueurs.push(j));
  return eq;
};

const S = F.etat = {ecran:null, def:null, joueurs:[], equipes:[], mode:'', cfg:{}, langue:'bi', scores:[], histo:[], stats:{bons:[]}, etatJeu:null, api:null, termine:false, tour:null, bloques:[], buzz:null};
let app;
let rafraichir = null;    // redessine l'écran de préparation affiché (joueur ajouté depuis un téléphone)

F.jeu = def => {
  S.def = def;
  document.title = def.titre + ' · Jeux en famille';
  document.documentElement.style.setProperty('--jeu', def.degrade);
  const fond = document.createElement('div'); fond.className = 'fx-fond'; fond.innerHTML = '<i></i><i></i><i></i>';
  (def.couleurs || []).forEach((c, i) => fond.style.setProperty('--c' + (i + 1), c));
  document.body.prepend(fond);
  app = $('#app') || document.body.appendChild(Object.assign(document.createElement('div'), {id:'app'}));
  S.joueurs = store.get('famille-joueurs', []);
  const cfgSauve = store.get('famille-cfg-' + def.id, {});
  S.cfg = {};
  (def.reglages || []).forEach(r => { S.cfg[r.id] = cfgSauve[r.id] !== undefined ? cfgSauve[r.id] : (r.type === 'bareme' ? Object.fromEntries(r.lignes.map(l => [l.id, l.def])) : r.def) });
  if (def.bilingue) S.cfg.langue = cfgSauve.langue || 'bi';
  S.langue = S.cfg.langue || 'fr';
  if (def.audioSecours) F.audioSecours = def.audioSecours;
  ecranIntro();
};

function barre(extra = ''){
  return `<header class="fx-barre">
    <button class="fx-home" data-nav="page2" title="Revenir aux jeux en famille">🏠<span class="lbl"> Jeux en famille</span></button>
    <div class="titre"><span class="em">${S.def.emoji}</span>${esc(S.def.titre)}${extra}</div>
    ${F.tel ? F.tel.bouton() : ''}
    ${F.musique ? `<button class="fantome fx-musique${prefs.musiqueOff ? ' coupee' : ''}" data-nav="musique" aria-pressed="${!prefs.musiqueOff}" title="${prefs.musiqueOff ? 'Remettre' : 'Couper'} la musique d'ambiance">🎵</button>` : ''}
    <button class="fantome" data-nav="son" title="Son et affichage">🔊</button>
    ${S.ecran === 'jeu' ? '<button class="or" data-nav="pause">⏸ Pause <span class="kbd">Échap</span></button>' : ''}
  </header>`;
}
function rendre(html){
  document.body.classList.toggle('fx-en-jeu', S.ecran === 'jeu');
  app.innerHTML = html;
  app.querySelectorAll('[data-nav]').forEach(b => b.addEventListener('click', () => nav(b.dataset.nav)));
  if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
  setTimeout(() => { const p = app.querySelector('[data-primaire]:not([disabled])') || (S.ecran !== 'jeu' && app.querySelector('main ' + FOCUSABLE.split(',').join(', main '))); if (p && !app.contains(document.activeElement)) p.focus({preventScroll:true}) }, 40);
  if (F.tel) F.tel.apresRendu();
}
async function nav(a){
  if (a === 'son') return fenetreSon();
  if (a === 'musique') return F.musique && F.musique.basculer();
  if (a === 'tel') return F.tel && F.tel.fenetre();
  if (a === 'pause') return S.api && S.api.pause();
  if (a === 'page2' || a === 'accueil'){
    if (S.ecran === 'jeu' && !S.termine){
      if (S.api) S.api.pause(true);
      const ok = await F.confirmer('Quitter la partie ?', 'La partie reste sauvegardée sur cet appareil : vous pourrez la reprendre plus tard.', 'Quitter', 'Continuer la partie');
      if (!ok){ if (S.api) S.api.reprendre(); return }
    }
    location.href = a === 'page2' ? PAGE2 : ACCUEIL;
  }
}
const ETAPES = ['Joueurs', 'Équipes', 'Réglages', 'Présentation'];
const etapes = i => `<div class="fx-etapes">${ETAPES.map(e => e === 'Équipes' && S.mode === 'solo' ? (S.joueurs.length === 1 ? 'Solo' : 'Chacun pour soi') : e).map((e, j) => `<span class="${j < i ? 'ok' : j === i ? 'ici' : ''}">${j < i ? '✓' : (j + 1) + '.'} ${e}</span>`).join('')}</div>`;

/* ----- 0. Accueil du jeu ----- */
function cleSession(){ return 'famille-partie-' + S.def.id }
function ecranIntro(){
  S.ecran = 'intro'; rafraichir = null;
  const d = S.def, sv = store.get(cleSession());
  const recent = sv && sv.v === 1 && Date.now() - sv.t < 14 * 864e5 ? sv : null;
  const age = recent ? Math.max(1, Math.round((Date.now() - recent.t) / 60000)) : 0;
  const ageTxt = age < 60 ? `il y a ${age} min` : age < 1440 ? `il y a ${Math.round(age / 60)} h` : `il y a ${Math.round(age / 1440)} j`;
  rendre(barre() + `<main class="fx-ecran"><div class="fx-intro">
    <div class="fx-affiche" aria-hidden="true"><span class="deco d1">${d.deco[0]}</span><span class="deco d3">${d.deco[2] || ''}</span><span class="gros">${d.emoji}</span><span class="deco d2">${d.deco[1]}</span></div>
    <div class="texte">
      <h1>${esc(d.titre)}${d.sousTitre ? `<small>${esc(d.sousTitre)}</small>` : ''}</h1>
      <p class="desc">${esc(d.desc)}</p>
      <div class="rangee"><span class="pastille">${d.bilingue ? '🇫🇷 Français + தமிழ் Tamoul' : '🇫🇷 Français'}</span><span class="pastille">${(d.minJoueurs || 1) > 1 ? '👥 2 joueurs et plus' : '👤 Seul, chacun pour soi ou en équipes'}</span><span class="pastille">📺 Un seul écran${F.tel ? ' · 📱 téléphones en option' : ''}</span></div>
      ${recent ? `<div class="fx-reprise"><b>⏯ Une partie est en cours (${esc(recent.resume || '')}, ${ageTxt})</b>
        <div class="dim">${recent.equipes.slice(0, 8).map((e, i) => `${e.em} ${esc(e.nom)} : ${recent.scores[i]} pts`).join(' · ')}${recent.equipes.length > 8 ? ' …' : ''}</div>
        <div class="rangee"><button class="or" data-a="reprendre" data-primaire>⏯ Reprendre la partie</button><button class="fantome petit" data-a="effacer">🗑 Effacer</button></div></div>` : ''}
      <div class="boutons">
        <button class="${recent ? 'ciel' : 'or'} geant" data-a="nouvelle" ${recent ? '' : 'data-primaire'}>▶ Nouvelle partie</button>
        ${(d.boutonsIntro || []).map((b, i) => `<button class="fantome" data-bi="${i}">${b.label}</button>`).join('')}
        <button class="fantome petit" data-retour data-nav="page2">← Retour aux jeux en famille</button>
      </div>
    </div></div></main>`);
  app.onclick = e => {
    const a = e.target.closest('[data-a]')?.dataset.a, b = e.target.closest('[data-bi]');
    if (b) return d.boutonsIntro[+b.dataset.bi].action();
    if (a === 'nouvelle') ecranJoueurs();
    if (a === 'effacer') F.confirmer('Effacer la partie en cours ?', 'Les scores de cette partie seront perdus.', 'Effacer').then(ok => { if (ok){ store.del(cleSession()); ecranIntro() } });
    if (a === 'reprendre') restaurer(recent);
  };
}

/* ----- 1. Joueurs ----- */
const MAX_JOUEURS = 40;
const minJoueurs = () => S.def.minJoueurs || 1;
/* Joueur ajouté depuis son téléphone (avant le lancement de la partie seulement). Renvoie le nom retenu, ou null. */
F.ajouterJoueur = nom => {
  nom = String(nom || '').replace(/\s+/g, ' ').trim().slice(0, 18);
  if (!nom || !S.def || S.ecran === 'jeu' || S.ecran === 'fin') return null;
  const deja = S.joueurs.find(j => j.toLowerCase() === nom.toLowerCase());
  if (deja) return deja;
  const prepa = S.ecran === 'equipes' || S.ecran === 'reglages' || S.ecran === 'presentation';
  if (S.joueurs.length >= MAX_JOUEURS || (prepa && S.mode === 'solo' && S.joueurs.length >= MAX_SOLO)) return null;
  S.joueurs.push(nom); store.set('famille-joueurs', S.joueurs);
  if (prepa && S.equipes.length){
    if (S.mode === 'solo') S.equipes = F.individuels(S.joueurs);
    else { const e = S.equipes.reduce((a, b) => b.joueurs.length < a.joueurs.length ? b : a); e.joueurs.push(nom); store.set('famille-equipes', S.equipes) }
  }
  F.son('pop'); toast(`📱 ${nom} a rejoint la partie`, 'ok', 2600);
  if (rafraichir) rafraichir();
  return nom;
};
function ecranJoueurs(){
  S.ecran = 'joueurs';
  const derniers = store.get('famille-derniers-joueurs', []);
  const html = () => `${barre()}<main class="fx-ecran">${etapes(0)}
    <h1 class="fx-h1">Qui joue ?</h1>
    <div class="fx-joueurs">
      <div class="panneau" style="display:flex;flex-direction:column;gap:12px">
        <form class="fx-ajout" id="fxForm" autocomplete="off"><input id="fxNom" maxlength="18" placeholder="Prénom ou pseudo" aria-label="Prénom ou pseudo du joueur" enterkeyhint="done"><button class="menthe" type="submit">➕ Ajouter</button></form>
        <div class="rangee">
          <button class="fantome petit" type="button" data-a="clavier">⌨️ Clavier à l'écran</button>
          ${derniers.length && !S.joueurs.length ? `<button class="ciel petit" data-a="derniers">↺ Reprendre les ${derniers.length} joueurs de la dernière fois</button>` : ''}
        </div>
        <div id="fxClavier"></div>
        <p class="dim" style="font-size:var(--t-s)">Astuce : tapez un prénom puis Entrée. Cliquez sur ✏️ pour corriger un nom, sur ✖ pour retirer un joueur.</p>
        ${F.tel ? F.tel.panneau() : ''}
      </div>
      <div class="panneau" style="display:flex;flex-direction:column;gap:12px;min-height:30vh">
        <div class="rangee"><span class="fx-compte">${S.joueurs.length} joueur${S.joueurs.length > 1 ? 's' : ''}</span>${S.joueurs.length ? '<button class="fantome petit" data-a="vider" style="margin-left:auto">🗑 Tout effacer</button>' : ''}</div>
        <div class="fx-liste" id="fxListe">${S.joueurs.map((j, i) => `<span class="fx-joueur" data-i="${i}"><span class="n">${F.tel && F.tel.aUnTel(j) ? '<span class="fx-tel-mini" title="Joue avec son téléphone">📱</span>' : ''}${esc(j)}</span><button data-a="edit" aria-label="Modifier ${esc(j)}">✏️</button><button data-a="suppr" aria-label="Retirer ${esc(j)}">✖</button></span>`).join('') || `<span class="dim">${minJoueurs() > 1 ? 'Ajoutez au moins 2 joueurs.' : 'Ajoutez les joueurs (un seul suffit pour jouer en solo).'}</span>`}</div>
      </div>
    </div>
    <div class="fx-actions"><button class="fantome" data-retour data-a="retour">← Retour</button><button class="or geant" data-a="suite" ${S.joueurs.length >= minJoueurs() ? 'data-primaire' : 'disabled'}>${S.joueurs.length === 1 ? 'Suivant : jouer en solo →' : 'Suivant : les équipes →'}</button></div>
  </main>`;
  let clavierOuvert = false;
  const maj = (focus = '#fxNom') => {
    rendre(html());
    if (clavierOuvert) dessinerClavier();
    const f = focus && $(focus, app); if (f) setTimeout(() => f.focus(), 50);
    $('#fxForm', app).addEventListener('submit', e => { e.preventDefault(); ajouter($('#fxNom', app).value) });
  };
  /* Un joueur arrive depuis son téléphone : on redessine sans perdre la saisie en cours. */
  rafraichir = () => {
    const inp = $('#fxNom', app), v = inp ? inp.value : '', foc = document.activeElement === inp;
    maj(foc ? '#fxNom' : null); const i2 = $('#fxNom', app); if (i2) i2.value = v;
  };
  const sauver = () => store.set('famille-joueurs', S.joueurs);
  function ajouter(nom){
    nom = String(nom || '').replace(/\s+/g, ' ').trim().slice(0, 18);
    if (!nom) return;
    if (S.joueurs.length >= MAX_JOUEURS) return toast(`${MAX_JOUEURS} joueurs au maximum.`, 'err');
    let n = nom, k = 2;
    while (S.joueurs.some(j => j.toLowerCase() === n.toLowerCase())) n = nom + ' ' + k++;
    S.joueurs.push(n); sauver(); F.son('pop'); maj();
  }
  function dessinerClavier(){
    const L = ['AZERTYUIOP', 'QSDFGHJKLM', 'WXCVBNÉÈ-\''];
    $('#fxClavier', app).innerHTML = `<div class="fx-clavier">${L.map(l => [...l].map(c => `<button type="button" data-k="${esc(c)}">${esc(c)}</button>`).join('')).join('')}
      <button type="button" class="large" data-k=" ">Espace</button><button type="button" class="large" data-k="⌫">⌫ Effacer</button><button type="button" class="large menthe" data-k="OK" style="grid-column:span 6">➕ Ajouter le joueur</button></div>`;
  }
  maj();
  app.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    const a = b.dataset.a, k = b.dataset.k, puce = b.closest('.fx-joueur'), i = puce ? +puce.dataset.i : -1;
    if (k !== undefined){
      const inp = $('#fxNom', app);
      if (k === 'OK') return ajouter(inp.value);
      if (k === '⌫') inp.value = inp.value.slice(0, -1);
      else if (inp.value.length < 18) inp.value += inp.value && !/[ \-']$/.test(inp.value) ? k.toLowerCase() : k;
      F.son('clic'); return;
    }
    if (a === 'clavier'){ clavierOuvert = !clavierOuvert; maj(clavierOuvert ? '[data-k="A"]' : '#fxNom') }
    if (a === 'derniers'){ S.joueurs = derniers.slice(0, MAX_JOUEURS); sauver(); maj() }
    if (a === 'vider') F.confirmer('Effacer tous les joueurs ?', 'La liste sera vidée.', 'Effacer').then(ok => { if (ok){ S.joueurs = []; sauver(); maj() } });
    if (a === 'suppr'){ S.joueurs.splice(i, 1); sauver(); maj(S.joueurs.length ? `.fx-joueur[data-i="${Math.min(i, S.joueurs.length - 1)}"] [data-a=suppr]` : '#fxNom') }
    if (a === 'edit'){
      const ancien = S.joueurs[i];
      puce.innerHTML = `<input value="${esc(ancien)}" maxlength="18" aria-label="Nouveau nom"><button data-a="okedit" aria-label="Valider">✔</button>`;
      const inp = puce.querySelector('input'); inp.focus(); inp.select();
      const valider = () => { const v = inp.value.replace(/\s+/g, ' ').trim().slice(0, 18); if (v && !S.joueurs.some((j, x) => x !== i && j.toLowerCase() === v.toLowerCase())) S.joueurs[i] = v; else if (v && v !== ancien) toast('Ce nom existe déjà.', 'err'); sauver(); maj(`.fx-joueur[data-i="${i}"] [data-a=edit]`) };
      inp.addEventListener('keydown', ev => { if (ev.key === 'Enter'){ ev.preventDefault(); valider() } if (ev.key === 'Escape'){ ev.stopPropagation(); maj() } });
      puce.querySelector('[data-a=okedit]').addEventListener('click', ev => { ev.stopPropagation(); valider() });
    }
    if (a === 'retour') ecranIntro();
    if (a === 'suite'){
      if (S.joueurs.length < minJoueurs()) return toast(minJoueurs() > 1 ? 'Il faut au moins 2 joueurs pour ce jeu.' : 'Ajoutez au moins un joueur.', 'err');
      store.set('famille-derniers-joueurs', S.joueurs);
      ecranEquipes();
    }
  };
}

/* Remet le focus sur un bouton après un nouvel affichage, sauf si l'organisateur est déjà en train d'écrire (nom d'équipe). */
const focusLibre = el => { const a = document.activeElement; if (el && !(a && /^(INPUT|TEXTAREA)$/.test(a.tagName))) el.focus() };
/* ----- 2. Équipes ou chacun pour soi ----- */
function ecranEquipes(garder){
  S.ecran = 'equipes'; rafraichir = () => ecranEquipes(true);
  const n = S.joueurs.length;
  if (n <= 1) S.mode = 'solo';
  else if (!S.mode) S.mode = store.get('famille-mode', '') || (n <= 3 ? 'solo' : 'equipes');
  if (S.mode === 'solo' && n > MAX_SOLO) S.mode = 'equipes';
  const memes = (eqs) => eqs && eqs.length && !eqs.some(e => e.solo) && eqs.flatMap(e => e.joueurs).sort().join('|') === [...S.joueurs].sort().join('|');
  if (S.mode === 'solo') S.equipes = F.individuels(S.joueurs);
  else if (!garder || !memes(S.equipes)){
    const prec = store.get('famille-equipes');
    if (memes(S.equipes)){ /* on garde la répartition actuelle */ }
    else if (memes(prec)) S.equipes = prec;
    else S.equipes = F.repartir(S.joueurs, Math.min(conseil(n)[0], n));
  }
  const solo = S.mode === 'solo', nb = S.equipes.length, reco = conseil(n);
  const choixMode = n > 1 ? `<div class="fx-mode" role="group" aria-label="Façon de jouer">
      <button data-mode="equipes" aria-pressed="${!solo}"><span class="em">👥</span><span>En équipes<small>On s'entraide, les points sont pour l'équipe</small></span></button>
      <button data-mode="solo" aria-pressed="${solo}" ${n > MAX_SOLO ? 'disabled' : ''}><span class="em">🙋</span><span>Chacun pour soi<small>${n > MAX_SOLO ? MAX_SOLO + ' joueurs au maximum' : 'Pas d\'équipe : chacun son score'}</small></span></button></div>` : '';
  const corps = solo
    ? `${n === 1 ? '<p class="fx-aide" style="font-size:var(--t-m)">🙋 Partie en solo : marquez un maximum de points et essayez de battre votre record !</p>' : ''}
       <div class="fx-persos">${S.equipes.map(e => `<div class="fx-perso" style="--c:${e.c}"><span class="em">${e.em}</span><b>${esc(e.nom)}</b>${F.tel && F.tel.aUnTel(e.nom) ? '<span class="fx-tel-mini" title="Joue avec son téléphone">📱</span>' : ''}</div>`).join('')}</div>
       <p class="fx-aide">Chaque joueur a sa couleur et son score.${F.tel && F.tel.actif() ? ' Avec un téléphone, chacun a son propre buzzer.' : ''}</p>`
    : `<div class="fx-nb"><span class="fx-h2" style="font-size:var(--t-m)">Nombre d'équipes :</span>
      ${[2, 3, 4].map(k => `<button class="fantome" data-nb="${k}" aria-pressed="${k === nb}" ${k > n ? 'disabled' : ''}>${k} équipes${reco.includes(k) ? '<span class="reco">conseillé</span>' : ''}</button>`).join('')}
      <button class="ciel" data-a="melange">🔀 Mélanger</button></div>
    <div class="fx-equipes" style="--n:${nb}">${S.equipes.map((e, i) => `<section class="fx-eq" style="--c:${e.c}">
      <div class="nom"><span class="em">${e.em}</span><input value="${esc(e.nom)}" maxlength="22" data-nom="${i}" aria-label="Nom de l'équipe ${i + 1}"></div>
      <div class="membres">${e.joueurs.map(j => `<button data-j="${esc(j)}" title="Changer d'équipe">${F.tel && F.tel.aUnTel(j) ? '📱 ' : ''}${esc(j)}</button>`).join('') || '<span class="vide">Équipe vide</span>'}</div>
      <div class="dim" style="font-size:var(--t-s);margin-top:auto">${e.joueurs.length} joueur${e.joueurs.length > 1 ? 's' : ''}${F.tel ? F.tel.resumeEquipe(i) : ''}</div></section>`).join('')}</div>
    <p class="fx-aide">Cliquez sur un joueur (ou Entrée) pour l'envoyer dans l'équipe suivante. Cliquez sur un nom d'équipe pour le changer.</p>`;
  rendre(`${barre()}<main class="fx-ecran">${etapes(1)}
    <h1 class="fx-h1">${solo ? (n === 1 ? 'Partie en solo' : 'Chacun pour soi') : 'Les équipes'}</h1>
    ${choixMode}${corps}
    <div class="fx-actions"><button class="fantome" data-retour data-a="retour">← Joueurs</button><button class="or geant" data-a="suite" data-primaire>Suivant →</button></div></main>`);
  const sauver = () => { if (!solo) store.set('famille-equipes', S.equipes) };
  app.querySelectorAll('[data-nom]').forEach(inp => {
    inp.addEventListener('input', () => { S.equipes[+inp.dataset.nom].nom = inp.value.trim() || MODELES[+inp.dataset.nom].nom; sauver() });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter'){ e.preventDefault(); inp.blur(); $('[data-primaire]', app).focus() } });
  });
  app.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.mode){
      if (b.dataset.mode === S.mode) return;
      S.mode = b.dataset.mode; store.set('famille-mode', S.mode); F.son('whoosh');
      if (S.mode === 'equipes'){ const prec = store.get('famille-equipes'); S.equipes = memes(prec) ? prec : F.repartir(S.joueurs, Math.min(conseil(n)[0], n)) }
      ecranEquipes(true); setTimeout(() => focusLibre($(`[data-mode="${S.mode}"]`, app)), 60); return;
    }
    if (b.dataset.nb){ const k = +b.dataset.nb; S.equipes = F.repartir(S.joueurs, k).map((e, i) => ({...e, nom:S.equipes[i] ? S.equipes[i].nom : e.nom})); sauver(); F.son('whoosh'); return ecranEquipes(true) }
    if (b.dataset.a === 'melange'){ S.equipes = F.repartir(S.joueurs, nb).map((e, i) => ({...e, nom:S.equipes[i].nom})); sauver(); F.son('whoosh'); ecranEquipes(true); setTimeout(() => focusLibre($('[data-a=melange]', app)), 60); return }
    if (b.dataset.j !== undefined){
      const j = b.dataset.j, from = S.equipes.findIndex(e => e.joueurs.includes(j)), to = (from + 1) % nb;
      S.equipes[from].joueurs = S.equipes[from].joueurs.filter(x => x !== j); S.equipes[to].joueurs.push(j); sauver(); F.son('clic');
      ecranEquipes(true);
      setTimeout(() => focusLibre([...app.querySelectorAll('[data-j]')].find(x => x.dataset.j === j)), 50);
      return;
    }
    if (b.dataset.a === 'retour') ecranJoueurs();
    if (b.dataset.a === 'suite'){
      if (!solo && S.equipes.some(e => !e.joueurs.length)) return toast('Chaque équipe doit avoir au moins un joueur.', 'err');
      if (S.def.verifierMode){ const m = S.def.verifierMode(S); if (m) return toast(m, 'err') }
      sauver(); (S.def.reglages && S.def.reglages.length || S.def.bilingue) ? ecranReglages() : ecranPresentation();
    }
  };
}

/* ----- 3. Réglages ----- */
function ecranReglages(){
  S.ecran = 'reglages'; rafraichir = null;
  const regs = [...(S.def.bilingue ? [{id:'langue', label:'Langue du contenu', aide:'Les boutons et menus restent toujours en français.', type:'choix', options:[{v:'bi', label:'🇫🇷 + தமிழ் Bilingue'}, {v:'fr', label:'🇫🇷 Français uniquement'}]}] : []), ...(S.def.reglages || [])];
  const ligne = r => {
    const v = S.cfg[r.id];
    let c = '';
    if (r.type === 'choix') c = `<div class="fx-choix">${r.options.map(o => `<button data-r="${r.id}" data-v="${esc(o.v)}" aria-pressed="${String(o.v) === String(v)}">${o.label}</button>`).join('')}</div>`;
    if (r.type === 'multi') c = `<div class="fx-choix">${r.options.map(o => `<button data-m="${r.id}" data-v="${esc(o.v)}" aria-pressed="${(v || []).includes(o.v)}">${o.label}</button>`).join('')}</div>`;
    if (r.type === 'oui') c = `<div class="fx-choix"><button data-r="${r.id}" data-v="1" aria-pressed="${!!v}">✅ Oui</button><button data-r="${r.id}" data-v="0" aria-pressed="${!v}">❌ Non</button></div>`;
    if (r.type === 'bareme') c = `<div class="fx-bareme">${r.lignes.map(l => `<span>${esc(l.label)}</span><input type="number" min="0" max="1000" step="5" inputmode="numeric" data-b="${r.id}" data-k="${l.id}" value="${(v || {})[l.id] ?? l.def}">`).join('')}</div>`;
    return `<div class="fx-reglage panneau"><span class="lab">${esc(r.label)}</span>${r.aide ? `<span class="aide">${esc(r.aide)}</span>` : ''}${c}</div>`;
  };
  rendre(`${barre()}<main class="fx-ecran">${etapes(2)}<h1 class="fx-h1">Réglages de la partie</h1>
    <div class="fx-reglages">${regs.map(ligne).join('')}</div>
    <div class="fx-actions"><button class="fantome" data-retour data-a="retour">← Équipes</button><button class="fantome" data-a="defaut">↺ Réglages conseillés</button><button class="or geant" data-a="suite" data-primaire>Suivant →</button></div></main>`);
  const sauver = () => { S.langue = S.cfg.langue || 'fr'; store.set('famille-cfg-' + S.def.id, S.cfg) };
  app.querySelectorAll('[data-b]').forEach(inp => inp.addEventListener('change', () => {
    const r = S.cfg[inp.dataset.b] = {...S.cfg[inp.dataset.b]}; r[inp.dataset.k] = Math.max(0, Math.min(1000, Math.round(+inp.value || 0))); inp.value = r[inp.dataset.k]; sauver();
  }));
  app.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.r){
      const r = regs.find(x => x.id === b.dataset.r);
      let v = b.dataset.v; if (r.type === 'oui') v = v === '1'; else { const o = r.options.find(o => String(o.v) === v); v = o ? o.v : v }
      S.cfg[r.id] = v; sauver();
      b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); F.son('clic'); return;
    }
    if (b.dataset.m){
      const id = b.dataset.m, r = regs.find(x => x.id === id), o = r.options.find(o => String(o.v) === b.dataset.v);
      let l = [...(S.cfg[id] || [])];
      l = l.includes(o.v) ? l.filter(x => x !== o.v) : [...l, o.v];
      if (!l.length) return toast('Gardez au moins un choix.', 'err');
      S.cfg[id] = r.options.map(x => x.v).filter(x => l.includes(x)); sauver();
      b.setAttribute('aria-pressed', S.cfg[id].includes(o.v)); F.son('clic'); return;
    }
    if (b.dataset.a === 'defaut'){ (S.def.reglages || []).forEach(r => S.cfg[r.id] = r.type === 'bareme' ? Object.fromEntries(r.lignes.map(l => [l.id, l.def])) : r.def); if (S.def.bilingue) S.cfg.langue = 'bi'; sauver(); ecranReglages(); return }
    if (b.dataset.a === 'retour') ecranEquipes(true);
    if (b.dataset.a === 'suite'){ if (S.def.verifierReglages){ const m = S.def.verifierReglages(S.cfg); if (m) return toast(m, 'err') } sauver(); ecranPresentation() }
  };
}

/* ----- 4. Présentation ----- */
const CMD_BASE = () => [['Flèches', 'Se déplacer'], ['Entrée', 'Valider'], ['Échap', 'Pause / retour'],
  ...(S.equipes.length > 1 ? [['Espace', S.mode === 'solo' ? 'Buzzer (puis choisir le joueur)' : 'Buzzer (puis choisir l\'équipe)'], [S.equipes.length > 4 ? '1 à ' + Math.min(9, S.equipes.length) : '1 2 3 4', S.mode === 'solo' ? 'Buzzer direct du joueur 1, 2, 3…' : 'Buzzer direct de l\'équipe 1, 2, 3 ou 4']] : [['Espace', 'Buzzer']])];
function ecranPresentation(){
  S.ecran = 'presentation'; rafraichir = () => ecranPresentation();
  const p = S.def.presentation(S.cfg, S);
  const cmd = [...CMD_BASE(), ...(p.commandes || [])];
  rendre(`${barre()}<main class="fx-ecran">${etapes(3)}<h1 class="fx-h1">${S.def.emoji} ${esc(S.def.titre)}</h1>
    <div class="fx-mini-eq">${S.equipes.map(e => `<span style="--c:${e.c}">${e.em} ${esc(e.nom)}${e.solo ? '' : ' · ' + e.joueurs.map(esc).join(', ')}</span>`).join('')}</div>
    ${F.tel ? F.tel.resume() : ''}
    <div class="fx-pres">
      <div style="display:flex;flex-direction:column;gap:clamp(10px,1.6vh,20px)">
        <div class="panneau"><h3>📜 Règles</h3><ul>${p.regles.map(r => `<li>${r}</li>`).join('')}</ul></div>
        <div class="panneau"><h3>🔁 Les manches</h3><ol>${p.manches.map(r => `<li>${r}</li>`).join('')}</ol></div>
      </div>
      <div style="display:flex;flex-direction:column;gap:clamp(10px,1.6vh,20px)">
        <div class="panneau"><h3>🏅 Points</h3><table class="fx-pts">${p.points.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table></div>
        <div class="panneau"><h3>🎮 Commandes</h3><div class="fx-cmd">${cmd.map(([a, b]) => `<span class="kbd">${esc(a)}</span><span>${esc(b)}</span>`).join('')}</div>
          <p class="dim" style="font-size:var(--t-s);margin-top:6px">Tout se fait aussi à la souris ou au doigt. L'organisateur valide les réponses orales et peut corriger un score depuis la pause.</p></div>
      </div>
    </div>
    <div class="fx-actions"><button class="fantome" data-retour data-a="retour">← Réglages</button>${p.testSon ? '<button class="ciel" data-a="test">🎵 Test sonore</button>' : ''}<button class="or geant" data-a="go" data-primaire>▶ Lancer la partie</button></div></main>`);
  app.onclick = e => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'retour') (S.def.reglages && S.def.reglages.length || S.def.bilingue) ? ecranReglages() : ecranEquipes(true);
    if (a === 'test') p.testSon();
    if (a === 'go') lancer(null);
  };
}

/* ----- 5. Partie ----- */
function restaurer(sv){
  S.equipes = sv.equipes; S.cfg = sv.cfg; S.langue = sv.cfg.langue || 'fr';
  S.mode = sv.mode || (sv.equipes.every(e => e.solo) ? 'solo' : 'equipes');
  S.joueurs = sv.equipes.flatMap(e => e.joueurs);
  lancer(sv);
}
let jetonCourant = null;
function lancer(sv){
  if (jetonCourant) tuer(jetonCourant);
  S.ecran = 'jeu'; S.termine = false; rafraichir = null; S.tour = null; S.bloques = []; S.buzz = null;
  S.scores = sv ? sv.scores.slice() : S.equipes.map(() => 0);
  S.histo = sv ? (sv.histo || []) : [];
  S.stats = sv ? (sv.stats || {bons:S.equipes.map(() => 0)}) : {bons:S.equipes.map(() => 0)};
  S.etatJeu = sv ? sv.etat : null;
  S.resume = sv ? sv.resume : '';
  const n = S.equipes.length, cols = n <= 4 ? n : Math.ceil(n / 2);
  document.body.classList.toggle('fx-solo', S.mode === 'solo');
  rendre(barre('<small id="fxManche"></small>') + `<main class="fx-jeu">
    <div class="fx-scores ${n > 4 ? 'nombreux' : ''}" style="--n:${cols}">${S.equipes.map((e, i) => `<div class="fx-score" data-eq="${i}" style="--c:${e.c}"><span class="em">${e.em}</span><span class="nom">${esc(e.nom)}<small>${e.solo ? '' : e.joueurs.map(esc).join(', ')}</small></span><span class="fx-tel-eq" hidden title="Téléphone connecté">📱</span><span class="pts">${S.scores[i]}</span></div>`).join('')}</div>
    <div class="fx-info"><span class="manche" id="fxEtape"></span><span class="qui" id="fxQui"></span><span id="fxChrono"></span></div>
    <section class="fx-scene" id="fxScene"></section>
    <div class="fx-buzzers n${Math.min(n, 4)} ${n > 4 ? 'nombreux' : ''}" id="fxBuzz" style="--n:${cols}" hidden></div>
    <div class="fx-bas" id="fxBas"></div>
    <div class="fx-aidecmd" id="fxAide"></div>
  </main>`);
  garderEcran();
  const jeton = {mort:false, rejets:new Set(), pauseCb:[], repriseCb:[]};
  jetonCourant = jeton;
  const api = S.api = creerApi(jeton);
  (async () => {
    try {
      if (sv) await api.banniere({em:'⏯', titre:'On reprend !', texte:'La partie continue là où elle s\'était arrêtée.', duree:1800});
      await S.def.demarrer(api, S.etatJeu);
      if (!jeton.mort) finPartie();
    } catch(e){
      if (e === ABANDON || jeton.mort) return;
      console.error(e); toast('Erreur dans le jeu : ' + (e.message || e) + '. Vous pouvez recommencer depuis la pause.', 'err', 9000);
    }
  })();
}
function tuer(j){ j.mort = true; [...j.rejets].forEach(r => r()); j.rejets.clear(); liaisons.length = 0; F.taire(); S.buzz = null; S.tour = null; if (F.tel) F.tel.liberer(); if (enPause){ cumulPause += performance.now() - debutPause; enPause = false; document.body.classList.remove("fx-pause") } }

function creerApi(jeton){
  const scene = $('#fxScene'), bas = $('#fxBas'), zoneBuzz = $('#fxBuzz');
  /* Promesse annulable, rejetée si la partie est interrompue (recommencer, quitter). */
  function attente(exec){
    let nettoyages = [], fini = false, rej;
    const p = new Promise((res, rj) => {
      rej = () => { if (fini) return; fini = true; nettoie(); rj(ABANDON) };
      if (jeton.mort) return rej();
      jeton.rejets.add(rej);
      exec(v => { if (fini) return; fini = true; nettoie(); res(v) }, f => nettoyages.push(f));
    });
    const nettoie = () => { jeton.rejets.delete(rej); nettoyages.forEach(f => { try { f() } catch(e){} }); nettoyages = [] };
    p.annuler = () => { if (!fini){ fini = true; nettoie() } };
    p.catch(() => {});
    return p;
  }
  const api = {
    equipes:S.equipes, cfg:S.cfg, get langue(){ return S.langue }, scene, bas, n:S.equipes.length,
    get scores(){ return S.scores },
    vivant:() => !jeton.mort,
    verifier(){ if (jeton.mort) throw ABANDON },
    /* attendre(ms) : pause comprise */
    attendre:ms => attente((ok, sur) => { const t0 = maintenant(); const f = t => { if (t - t0 >= ms) ok() }; abonnes.add(f); sur(() => abonnes.delete(f)) }),
    /* course([...]) : la première promesse qui aboutit ; les autres sont annulées */
    course(liste){ return Promise.race(liste).finally(() => liste.forEach(p => p && p.annuler && p.annuler())) },
    etape(txt){ $('#fxEtape').textContent = txt; $('#fxEtape').hidden = !txt; const m = $('#fxManche'); if (m) m.textContent = '' },
    resume(txt){ S.resume = txt },
    qui(html, eq){ const q = $('#fxQui'); q.innerHTML = html || ''; q.style.setProperty('--c', eq != null ? S.equipes[eq].c : 'var(--or)') },
    aide(liste){ $('#fxAide').innerHTML = (liste || []).map(([k, t]) => `<span><span class="kbd">${esc(k)}</span> ${esc(t)}</span>`).join('') },
    tour(eq){
      S.tour = eq == null ? null : eq;
      if (eq == null && S.buzz && !S.buzz.ouvert) S.buzz = null;      // fin d'un tour : le « X a buzzé » des téléphones s'efface
      $$('.fx-score').forEach((el, i) => el.classList.toggle('tour', i === eq));
      if (eq != null) api.qui(`${S.equipes[eq].em} <b>${esc(S.equipes[eq].nom)}</b>, ${F.mots().aVous} de jouer !`, eq);
    },
    bloquer(liste){ S.bloques = (liste || []).slice(); $$('.fx-score').forEach((el, i) => el.classList.toggle('bloque', (liste || []).includes(i))) },
    mots:() => F.mots(),
    get individuel(){ return S.mode === 'solo' },
    points(eq, n, {bon = n > 0, label = ''} = {}){
      if (!n) return;
      S.scores[eq] += n; if (bon) S.stats.bons[eq] = (S.stats.bons[eq] || 0) + 1;
      S.histo.push({eq, n, label, t:Date.now()}); if (S.histo.length > 80) S.histo.shift();
      majScores(eq, n); F.son(n > 0 ? 'points' : 'faux');
    },
    /* Chronomètre visible, pause comprise. */
    minuteur(sec, {ou = $('#fxChrono'), tic = true} = {}){
      ou.innerHTML = `<div class="fx-chrono"><b>${sec}</b></div>`;
      const el = ou.firstChild, b = el.firstChild, t0 = maintenant(); let total = sec * 1000, dern = sec, arret = false, finOk;
      const fin = attente(ok => finOk = ok);
      const f = t => {
        if (arret) return;
        const reste = Math.max(0, total - (t - t0)), s = Math.ceil(reste / 1000);
        el.style.setProperty('--p', (reste / total).toFixed(3));
        el.classList.toggle('urgent', s <= 5); el.classList.toggle('moyen', s > 5 && s <= Math.max(10, sec / 3));
        el.classList.toggle('pause', enPause);
        if (s !== dern){ dern = s; b.textContent = s; if (tic && s <= 5 && s > 0) F.son('tic') }
        if (reste <= 0){ arret = true; abonnes.delete(f); F.son('fin'); finOk(true) }
      };
      abonnes.add(f); f(maintenant());
      jeton.rejets.add(() => abonnes.delete(f));
      return {
        fin, el,
        stop(){ arret = true; abonnes.delete(f); fin.annuler() },
        ecoule(){ return maintenant() - t0 },
        reste(){ return Math.max(0, total - (maintenant() - t0)) },
        ajouter(s){ total += s * 1000 },
        cacher(){ arret = true; abonnes.delete(f); fin.annuler(); ou.innerHTML = '' },
      };
    },
    /* Boutons d'action en bas de l'écran ; résout avec l'id choisi. */
    actions(liste, {ou = bas, garder = false} = {}){
      return attente((ok, sur) => {
        const box = document.createElement('div'); box.className = 'rangee centre';
        box.innerHTML = liste.filter(Boolean).map((a, i) => `<button class="${a.cls || 'fantome'}" data-id="${esc(a.id)}" ${a.primaire ? 'data-primaire' : ''} ${a.off ? 'disabled' : ''}>${a.label}${a.touche ? ` <span class="kbd">${esc(a.toucheTxt || a.touche)}</span>` : ''}</button>`).join('');
        if (!garder) ou.innerHTML = '';
        ou.append(box);
        box.addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b && !b.disabled){ F.son('clic'); ok(b.dataset.id) } });
        const defs = liste.filter(a => a && a.touche && !a.off);
        const off = F.lier(defs.flatMap(a => [a.touche, ...(a.touches || [])]), k => { const a = defs.find(a => [a.touche, ...(a.touches || [])].map(x => x.length === 1 ? x.toLowerCase() : x).includes(k)); if (a){ F.son('clic'); ok(a.id) } });
        sur(off); sur(() => box.remove());
        const p = box.querySelector('[data-primaire]:not([disabled])');
        if (p && !pileFenetres.length) setTimeout(() => { if (p.isConnected && !app.querySelector('input:focus')) p.focus({preventScroll:true}) }, 30);
      });
    },
    /* Buzzer : boutons d'équipe, touches 1-4, Espace (puis choix de l'équipe). */
    buzzer({equipes = S.equipes.map((e, i) => i)} = {}){
      return attente((ok, sur) => {
        zoneBuzz.hidden = false;
        zoneBuzz.innerHTML = S.equipes.map((e, i) => `<button data-b="${i}" style="--c:${e.c}" ${equipes.includes(i) ? '' : 'disabled'}>🔔 ${e.em} ${esc(e.nom)}${i < 9 ? ` <span class="kbd">${i + 1}</span>` : ''}</button>`).join('');
        let fini = false;
        const buzz = (i, parTel) => { if (fini || !equipes.includes(i) || enPause) return; fini = true; S.buzz = {ouvert:false, equipes:equipes.slice(), qui:i, tel:!!parTel}; flash(i); ok(i) };
        zoneBuzz.onclick = e => { const b = e.target.closest('[data-b]'); if (b) buzz(+b.dataset.b) };
        const off = F.lier(['1', '2', '3', '4', '5', '6', '7', '8', '9', ' '], k => {
          if (k === ' '){
            if (equipes.length === 1) return buzz(equipes[0]);
            F.son('buzz');
            choisirEquipe(`🔔 ${F.mots().quelle} a buzzé ?`, equipes).then(i => { if (i != null) buzz(i) });
            return;
          }
          buzz(+k - 1);
        });
        S.buzz = {ouvert:true, equipes:equipes.slice(), qui:null};
        /* Téléphones : chaque joueur (ou équipe) qui a un téléphone buzze depuis l'appareil. */
        if (F.tel) sur(F.tel.buzzer(equipes, i => buzz(i, true)));
        sur(off); sur(() => { zoneBuzz.hidden = true; zoneBuzz.innerHTML = ''; if (S.buzz && S.buzz.ouvert) S.buzz = null });
      });
    },
    choisirEquipe:(titre, equipes, aucun) => attente(ok => choisirEquipe(titre, equipes, aucun).then(ok)),
    /* Validation d'une réponse orale par l'organisateur. */
    valider(eq, {texte = 'Bonne réponse ?', bon = '✅ Bonne réponse', faux = '❌ Mauvaise réponse', extra = []} = {}){
      if (eq != null) api.qui(`${S.equipes[eq].em} <b>${esc(S.equipes[eq].nom)}</b> répond… ${esc(texte)}`, eq);
      return api.actions([{id:'ok', label:bon, cls:'menthe', touche:'o', toucheTxt:'O', primaire:true}, {id:'ko', label:faux, cls:'', touche:'n', toucheTxt:'N'}, ...extra]).then(id => id === 'ok' ? true : id === 'ko' ? false : id);
    },
    banniere({em = '', titre = '', texte = '', ta = '', duree = 2600, son = 'whoosh'} = {}){
      return attente((ok, sur) => {
        const b = document.createElement('div'); b.className = 'fx-banniere';
        b.innerHTML = `<div class="boite"><div class="em">${em}</div><h2>${esc(titre)}</h2>${texte ? `<p>${texte}</p>` : ''}${ta && S.langue !== 'fr' ? `<p class="ta" lang="ta">${ta}</p>` : ''}<p class="dim" style="font-size:var(--t-s);margin-top:.6em">Entrée pour continuer</p></div>`;
        document.body.append(b); F.son(son);
        const t0 = maintenant(), f = t => { if (t - t0 >= duree) ok() };
        abonnes.add(f); b.addEventListener('click', () => ok());
        sur(() => { abonnes.delete(f); b.remove() });
      });
    },
    bi:(o, opt) => F.bi(o, opt),
    /* Téléphones (facultatifs) : un jeu peut afficher une « vue » sur le téléphone d'un joueur ou d'une équipe
       (mot secret, réponses A B C D, ardoise…) et attendre qu'il touche un bouton. Sans téléphone : liste vide. */
    tel:{
      pour:o => F.tel ? F.tel.pour(o) : [],
      equipe:eq => F.tel ? F.tel.pour({eq}) : [],
      vue:(ids, v) => { if (F.tel && ids && ids.length) F.tel.vue(ids, v) },
      liberer:ids => { if (F.tel && ids && ids.length) F.tel.vue(ids, null) },
      nom:ids => F.tel ? F.tel.nom(ids) : '',
      /* Attend un bouton touché sur l'un de ces téléphones ; résout avec {id, v, f}. */
      action:(ids, permis) => attente((ok, sur) => { if (F.tel && ids && ids.length) sur(F.tel.ecouter(ids, permis || null, ok)) }),
      /* Reçoit les traits dessinés sur le téléphone (manche Dessin). */
      traits:(ids, fn) => { if (!F.tel || !ids || !ids.length) return () => {}; const off = F.tel.traits(ids, fn); jeton.rejets.add(off); return off },
    },
    sauver(etat){
      S.etatJeu = etat;
      if (S.termine) return;
      store.set(cleSession(), {v:1, t:Date.now(), id:S.def.id, mode:S.mode, equipes:S.equipes, cfg:S.cfg, scores:S.scores, histo:S.histo.slice(-40), stats:S.stats, etat, resume:S.resume});
    },
    surPause(f){ jeton.pauseCb.push(f) }, surReprise(f){ jeton.repriseCb.push(f) },
    pause(silencieux){
      if (enPause || jeton.mort) return;
      enPause = true; debutPause = performance.now(); document.body.classList.add("fx-pause");
      jeton.pauseCb.forEach(f => { try { f() } catch(e){} }); F.taire();
      if (silencieux) return;
      const fen = fenetre(`<h2>⏸ Pause</h2><div class="grille">
        <button class="or" data-p="reprendre" data-primaire>▶ Reprendre <span class="kbd">Échap</span></button>
        <button class="ciel" data-p="corriger">✏️ Corriger les scores</button>
        <button class="fantome" data-p="regles">📜 Revoir les règles</button>
        <button class="fantome" data-p="son">🔊 Son et affichage</button>
        <button class="fantome" data-p="recommencer">🔁 Recommencer la partie</button>
        <button class="fantome" data-p="finir">🏁 Terminer et voir le podium</button>
        <button class="fantome" data-p="page2">🎲 Jeux en famille</button>
        <button class="fantome" data-p="accueil">🏠 Accueil principal</button></div>
        <p class="dim" style="text-align:center;font-size:var(--t-s)">La partie est sauvegardée sur cet appareil.</p>`, {onFerme:() => api.reprendre()});
      fen.boite.addEventListener('click', async e => {
        const a = e.target.closest('[data-p]')?.dataset.p; if (!a) return;
        if (a === 'reprendre') return fen.fermer();
        if (a === 'son') return fenetreSon();
        if (a === 'corriger') return correction();
        if (a === 'regles') return revoirRegles();
        if (a === 'recommencer'){ if (await F.confirmer('Recommencer la partie ?', 'Les scores reviennent à zéro. Les équipes et les réglages sont gardés.', 'Recommencer', 'Annuler')){ store.del(cleSession()); fen.fermer(); lancer(null) } return }
        if (a === 'finir'){ if (await F.confirmer('Terminer la partie maintenant ?', 'Le classement sera établi avec les scores actuels.', 'Terminer', 'Annuler')){ fen.fermer(); tuer(jeton); finPartie() } return }
        if (a === 'page2' || a === 'accueil'){ if (await F.confirmer('Quitter la partie ?', 'Elle reste sauvegardée sur cet appareil : vous pourrez la reprendre.', 'Quitter', 'Rester')) location.href = a === 'page2' ? PAGE2 : ACCUEIL }
      });
    },
    reprendre(){
      if (!enPause || jeton.mort) return;
      cumulPause += performance.now() - debutPause; enPause = false; document.body.classList.remove("fx-pause");
      jeton.repriseCb.forEach(f => { try { f() } catch(e){} });
    },
    get enPause(){ return enPause },
    confettis, flash,
    son:F.son, dire:F.dire, taire:F.taire,
  };
  return api;
}
function revoirRegles(){
  const p = S.def.presentation(S.cfg, S);
  const f = fenetre(`<h2>📜 Règles</h2><ul>${p.regles.map(r => `<li>${r}</li>`).join('')}</ul><h3>🏅 Points</h3><table class="fx-pts">${p.points.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table><div class="fx-actions"><button class="or" data-primaire>OK</button></div>`);
  f.boite.querySelector('[data-primaire]').onclick = () => f.fermer();
}
function choisirEquipe(titre, equipes = S.equipes.map((e, i) => i), aucun){
  return new Promise(res => {
    const f = fenetre(`<h2>${esc(titre)}</h2><div class="fx-buzzers n${Math.min(equipes.length + (aucun ? 1 : 0), 4)}" style="--n:${Math.min(equipes.length + (aucun ? 1 : 0), 4)}">${equipes.map((i, k) => `<button data-e="${i}" style="--c:${S.equipes[i].c}" ${k === 0 ? 'data-primaire' : ''}>${S.equipes[i].em} ${esc(S.equipes[i].nom)}${i < 9 ? ` <span class="kbd">${i + 1}</span>` : ''}</button>`).join('')}${aucun ? `<button data-e="-1" style="--c:#ddd">${esc(aucun)}</button>` : ''}</div>`, {onFerme:v => res(v == null ? null : v)});
    const fin = v => { off(); f.fermer(v) };
    const off = F.lier(['1', '2', '3', '4', '5', '6', '7', '8', '9'], k => { const i = +k - 1; if (equipes.includes(i)) fin(i) }, {modal:true});
    f.boite.addEventListener('click', e => { const b = e.target.closest('[data-e]'); if (b){ const v = +b.dataset.e; fin(v < 0 ? null : v) } });
    const o = f.fermer; f.fermer = v => { off(); o.call(f, v) };
  });
}
function flash(i){
  F.son('buzz');
  const d = document.createElement('div'); d.className = 'fx-buzz-flash'; d.style.setProperty('--c', S.equipes[i].c);
  d.innerHTML = `<b>${S.equipes[i].em} ${esc(S.equipes[i].nom)} !</b>`; document.body.append(d); setTimeout(() => d.remove(), 950);
  const s = $(`.fx-score[data-eq="${i}"]`); if (s){ s.classList.remove('repond'); void s.offsetWidth; s.classList.add('repond') }
}
function majScores(eq, n){
  $$('.fx-score').forEach((el, i) => { el.querySelector('.pts').textContent = S.scores[i] });
  if (eq != null && n){
    const el = $(`.fx-score[data-eq="${eq}"]`); if (!el) return;
    const d = document.createElement('span'); d.className = 'delta' + (n < 0 ? ' neg' : ''); d.textContent = (n > 0 ? '+' : '') + n; el.append(d); setTimeout(() => d.remove(), 1500);
  }
}
function correction(){
  const html = () => `<h2>✏️ Corriger les scores</h2><div class="fx-corr">${S.equipes.map((e, i) => `<span class="n">${e.em} ${esc(e.nom)}</span><span class="b">${[-100, -50, -25, -10, 10, 25, 50, 100].map(v => `<button class="${v < 0 ? 'fantome' : 'menthe'}" data-eq="${i}" data-v="${v}">${v > 0 ? '+' : ''}${v}</button>`).join('')}</span><span class="v">${S.scores[i]}</span>`).join('')}</div>
    ${S.histo.length ? `<button class="ciel" data-u="1">↩ Annuler le dernier point : ${S.histo[S.histo.length - 1].n > 0 ? '+' : ''}${S.histo[S.histo.length - 1].n} pour ${esc(S.equipes[S.histo[S.histo.length - 1].eq].nom)}</button>` : ''}
    <div class="fx-actions"><button class="or" data-ok="1" data-primaire>OK</button></div>`;
  const f = fenetre(html());
  f.boite.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.ok) return f.fermer();
    if (b.dataset.u){ const h = S.histo.pop(); S.scores[h.eq] -= h.n; if (h.n > 0 && S.stats.bons[h.eq]) S.stats.bons[h.eq]--; majScores(h.eq, -h.n) }
    if (b.dataset.eq){ const i = +b.dataset.eq, v = +b.dataset.v; S.scores[i] += v; S.histo.push({eq:i, n:v, label:'correction', t:Date.now()}); majScores(i, v) }
    if (S.api) S.api.sauver(S.etatJeu);
    f.boite.innerHTML = html(); f.boite.querySelector('[data-primaire]').focus();
  });
}
function confettis(n = 140){
  if (prefs.lite) n = 30;
  const c = document.createElement('div'); c.className = 'fx-confetti';
  const cols = ['#ff5d73', '#3fb6ff', '#3ee08f', '#ffc83d', '#b892ff', '#fff'];
  for (let i = 0; i < n; i++){ const p = document.createElement('i'); p.style.cssText = `left:${Math.random() * 100}%;background:${cols[i % cols.length]};animation-duration:${2.2 + Math.random() * 2.6}s;animation-delay:${Math.random() * .9}s;transform:rotate(${Math.random() * 360}deg)`; c.append(p) }
  document.body.append(c); setTimeout(() => c.remove(), 6000);
}

/* ----- 6. Fin de partie : podium ----- */
function finPartie(){
  S.termine = true; S.ecran = 'fin'; store.del(cleSession()); F.taire(); rafraichir = null;
  if (jetonCourant) tuer(jetonCourant);
  const ordre = S.equipes.map((e, i) => ({...e, i, s:S.scores[i], bons:S.stats.bons[i] || 0})).sort((a, b) => b.s - a.s);
  let rang = 0; ordre.forEach((e, k) => { if (k === 0 || e.s < ordre[k - 1].s) rang = k + 1; e.rang = rang });
  const premiers = ordre.filter(e => e.rang === 1);
  const titre = premiers.length > 1 ? `🤝 Égalité : ${premiers.map(e => e.em + ' ' + e.nom).join(' et ')} !` : ordre.length === 1 ? `🏆 Bravo ${premiers[0].nom} : ${premiers[0].s} points !` : (!premiers[0].solo && /^Les /i.test(premiers[0].nom) ? `🏆 Victoire des ${premiers[0].nom.slice(4)} !` : `🏆 Victoire : ${premiers[0].em} ${premiers[0].nom} !`);
  const max = Math.max(1, ...ordre.map(e => e.s));
  const pod = [ordre[1], ordre[0], ordre[2]].filter(Boolean);
  const extra = S.def.bilan ? S.def.bilan(S) : [];
  rendre(barre() + `<main class="fx-fin">
    <h1 class="fx-gagnant">${esc(titre)}</h1>
    <div class="fx-podium">${pod.map(e => `<div class="fx-marche" style="--c:${e.c};--h:${Math.round(28 + 62 * Math.max(0, e.s) / max)}%;--d:${e.rang === 1 ? 1.1 : e.rang === 2 ? .55 : 0}"><div class="col"><div class="qui"><span class="em">${e.em}</span>${esc(e.nom)}<small>${e.solo ? '' : e.joueurs.map(esc).join(', ')}</small></div><div class="bloc"><span class="rang">${e.rang === 1 ? '🥇' : e.rang === 2 ? '🥈' : '🥉'}</span><span class="pts">${e.s} pts</span></div></div></div>`).join('')}</div>
    <div class="fx-classement">${ordre.map(e => `<div style="--c:${e.c}"><b>${e.rang}${e.rang === 1 ? 'er' : 'e'}</b><span>${e.em} ${esc(e.nom)}</span><i>${e.bons} bonne${e.bons > 1 ? 's' : ''} réponse${e.bons > 1 ? 's' : ''}</i><b>${e.s} pts</b></div>`).join('')}</div>
    ${extra.length ? `<div class="dim" style="text-align:center">${extra.map(esc).join(' · ')}</div>` : ''}
    <div class="fx-actions"><button class="or geant" data-a="rejouer" data-primaire>🔁 Rejouer</button><button class="ciel" data-nav="page2">🎲 Jeux en famille</button><button class="fantome" data-nav="accueil">🏠 Accueil principal</button></div>
  </main>`);
  S.classement = ordre.map(e => ({i:e.i, rang:e.rang, s:e.s}));
  F.son('fanfare'); setTimeout(() => confettis(), 900);
  app.onclick = e => { if (e.target.closest('[data-a=rejouer]')) ecranPresentation() };
}
F.finPartie = () => { if (S.api && jetonCourant) { tuer(jetonCourant); finPartie() } };

/* Utilitaire pour les tests automatisés : état courant (lecture seule). */
F.__etat = () => ({ecran:S.ecran, mode:S.mode, scores:S.scores.slice(), equipes:S.equipes.map(e => ({nom:e.nom, joueurs:e.joueurs.slice()})), cfg:{...S.cfg}, langue:S.langue, etat:S.etatJeu, enPause, tour:S.tour, buzz:S.buzz});
F.enPause = () => enPause;
})();

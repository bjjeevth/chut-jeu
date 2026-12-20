/* =====================================================================
   BIBLE FAMILY GAMES — outils communs, langues, réglages locaux.
   Tout est rangé dans window.BFG pour ne rien mélanger avec les autres jeux.
   ===================================================================== */
(function(){
const BFG = window.BFG = window.BFG || {};
BFG.Presence = window.Presence;            // brique commune « présence » (shared/presence.js)
const params = new URLSearchParams(location.search);

BFG.params = params;
BFG.LOCAL = params.has('local');          // test sur un seul ordinateur (onglets)
BFG.FAST = params.has('fast');            // tests : minuteurs très courts
BFG.VERSION = '0.2.0';

/* ---------- Petits outils ---------- */
BFG.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
BFG.uid = () => Math.random().toString(36).slice(2,10) + Math.random().toString(36).slice(2,6);
BFG.shuffle = a => { a = a.slice(); for (let i = a.length-1; i > 0; i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]] } return a };
BFG.pick = a => a[Math.floor(Math.random()*a.length)];
BFG.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// En mode ?local tous les onglets partagent le même navigateur : sessionStorage évite qu'ils aient le même identifiant.
BFG.store = {
  get(k){ try { return (BFG.LOCAL && !k.startsWith('bfg-pref') ? sessionStorage : localStorage).getItem(k) } catch(e){ return null } },
  set(k,v){ try { (BFG.LOCAL && !k.startsWith('bfg-pref') ? sessionStorage : localStorage).setItem(k,v) } catch(e){} },
  del(k){ try { (BFG.LOCAL && !k.startsWith('bfg-pref') ? sessionStorage : localStorage).removeItem(k) } catch(e){} },
  json(k, d){ try { return JSON.parse(this.get(k)) ?? d } catch(e){ return d } }
};
// Normalise une réponse tapée : minuscules, sans accents, sans articles ni ponctuation.
BFG.norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[’'`]/g, ' ').replace(/[^a-z0-9஀-௿ ]+/g, ' ')
  .replace(/\b(le|la|les|l|un|une|des|du|de|d|the|a|an)\b/g, ' ').replace(/\s+/g, ' ').trim();

/* ---------- Langues ----------
   Chaque texte de contenu est un objet {fr, ta, ro} (ro = prononciation tamoule en alphabet latin).
   Pour ajouter une langue plus tard : ajouter son code dans LANGS et ses textes dans les contenus. */
BFG.LANGS = {
  fr: {name:'Français', native:'Français', flag:'🇫🇷', tts:'fr-FR'},
  ta: {name:'Tamoul',   native:'தமிழ்',    flag:'🇮🇳', tts:'ta-IN'}
};
// Texte dans une langue, avec repli sur le français si la traduction manque.
BFG.tx = (o, lang) => {
  if (o == null) return '';
  if (typeof o === 'string') return o;
  return o[lang] || o.fr || '';
};
BFG.missing = (o, lang) => o && typeof o === 'object' && lang !== 'fr' && !o[lang];

// Textes de l'interface. Les textes tamouls de l'interface sont aussi « à vérifier ».
const UI = {
  create:     {fr:'Créer une partie', ta:'விளையாட்டை உருவாக்கு'},
  join:       {fr:'Rejoindre', ta:'சேர்'},
  code:       {fr:'Code', ta:'குறியீடு'},
  scan:       {fr:'Scannez le QR code avec votre téléphone', ta:'உங்கள் போனில் QR குறியீட்டை ஸ்கேன் செய்யுங்கள்'},
  orType:     {fr:'ou tapez le code sur', ta:'அல்லது குறியீட்டை இங்கே தட்டச்சு செய்யுங்கள்'},
  players:    {fr:'Joueurs', ta:'விளையாடுபவர்கள்'},
  waitPl:     {fr:'En attente des joueurs…', ta:'விளையாடுபவர்களுக்காக காத்திருக்கிறோம்…'},
  chooseGame: {fr:'Choisissez un jeu', ta:'ஒரு விளையாட்டைத் தேர்ந்தெடுங்கள்'},
  play:       {fr:'Jouer', ta:'விளையாடு'},
  start:      {fr:'Démarrer', ta:'தொடங்கு'},
  next:       {fr:'Suivant', ta:'அடுத்தது'},
  pause:      {fr:'Pause', ta:'இடைநிறுத்து'},
  resume:     {fr:'Reprendre', ta:'தொடர்'},
  back:       {fr:'Retour', ta:'பின்செல்'},
  again:      {fr:'Rejouer', ta:'மீண்டும் விளையாடு'},
  otherGame:  {fr:'Autre jeu', ta:'வேறு விளையாட்டு'},
  name:       {fr:'Ton prénom', ta:'உன் பெயர்'},
  avatar:     {fr:'Choisis ton animal', ta:'உன் விலங்கைத் தேர்ந்தெடு'},
  lang:       {fr:'Ta langue', ta:'உன் மொழி'},
  go:         {fr:"C'est parti !", ta:'தொடங்குவோம்!'},
  waitGame:   {fr:"Regarde la télé : l'animateur choisit le jeu.", ta:'டிவியைப் பாருங்கள்: விளையாட்டு தேர்வு செய்யப்படுகிறது.'},
  sent:       {fr:'Réponse envoyée !', ta:'பதில் அனுப்பப்பட்டது!'},
  lookTv:     {fr:'Regarde la télé', ta:'டிவியைப் பாருங்கள்'},
  good:       {fr:'Bonne réponse !', ta:'சரியான பதில்!'},
  bad:        {fr:'Raté…', ta:'தவறு…'},
  noAns:      {fr:'Pas de réponse', ta:'பதில் இல்லை'},
  answerWas:  {fr:'La bonne réponse :', ta:'சரியான பதில்:'},
  score:      {fr:'Score', ta:'மதிப்பெண்'},
  rank:       {fr:'Place', ta:'இடம்'},
  listen:     {fr:'Écouter', ta:'கேள்'},
  paused:     {fr:'Pause', ta:'இடைநிறுத்தம்'},
  teams:      {fr:'Équipes', ta:'அணிகள்'},
  solo:       {fr:'Chacun pour soi', ta:'தனித்தனியாக'},
  final:      {fr:'Classement final', ta:'இறுதி தரவரிசை'},
  ranking:    {fr:'Classement', ta:'தரவரிசை'},
  winTeam:    {fr:"L'équipe gagnante", ta:'வெற்றி பெற்ற அணி'},
  question:   {fr:'Question', ta:'கேள்வி'},
  true:       {fr:'VRAI', ta:'சரி'},
  false:      {fr:'FAUX', ta:'தவறு'},
  type:       {fr:'Écris ta réponse', ta:'உன் பதிலை எழுது'},
  send:       {fr:'Envoyer', ta:'அனுப்பு'},
  clue:       {fr:'Indice', ta:'குறிப்பு'},
  bonus:      {fr:'Question bonus : points x2 !', ta:'போனஸ் கேள்வி: புள்ளிகள் x2!'},
  noTa:       {fr:'traduction tamoule manquante', ta:'தமிழ் மொழிபெயர்ப்பு இல்லை'},
  toCheck:    {fr:'tamoul à vérifier', ta:'தமிழ் சரிபார்க்கப்படவில்லை'},
  lost:       {fr:'Connexion perdue… on réessaie.', ta:'இணைப்பு துண்டிக்கப்பட்டது… மீண்டும் முயற்சிக்கிறோம்.'},
  kicked:     {fr:"L'animateur t'a retiré de la partie.", ta:'நீங்கள் விளையாட்டிலிருந்து நீக்கப்பட்டீர்கள்.'},
  noVoice:    {fr:'Voix indisponible sur cet appareil', ta:'இந்த சாதனத்தில் குரல் இல்லை'},
  you:        {fr:'Toi', ta:'நீ'},
  host:       {fr:'Animateur', ta:'நடத்துநர்'},
  pts:        {fr:'pts', ta:'புள்ளி'}
};
BFG.UI = UI;
BFG.t = (k, lang) => BFG.tx(UI[k] || {fr:k}, lang || 'fr');
/* Deux modes de langue, choisis par l'organisateur AVANT chaque partie :
     'fr'  = Français uniquement : aucun texte tamoul n'apparaît.
     'mix' = Bilingue : le CONTENU (questions, réponses, indices, explications) est en français
             ET en tamoul (+ prononciation latine + écoute). Les menus restent en français. */
BFG.MODES = {
  fr:  {e:'🇫🇷', label:'Français uniquement', desc:'Tout le contenu du jeu est en français. Aucun texte tamoul.'},
  mix: {e:'🇫🇷🇮🇳', label:'Bilingue français / tamoul', desc:'Questions, réponses, indices et explications en français et en tamoul, avec prononciation et écoute.'}
};
BFG.normMode = m => m === 'fr' ? 'fr' : m ? 'mix' : null;
// Libellé d'interface : TOUJOURS en français (clé de BFG.UI, texte, ou objet {fr}).
BFG.F = o => BFG.esc(typeof o === 'string' ? (UI[o] ? UI[o].fr : o) : (o && o.fr) || '');
// Contenu de jeu selon le mode : français seul, ou français + tamoul (+ prononciation).
BFG.bi = (o, mode='fr', cls='') => {
  if (typeof o === 'string') return `<span class="bi ${cls}"><span class="fr">${BFG.F(o)}</span></span>`;
  o = o || {};
  const fr = BFG.esc(o.fr || ''), ta = BFG.esc(o.ta || '');
  if (mode !== 'mix' || !ta) return `<span class="bi ${cls}"><span class="fr">${fr}</span></span>`;
  return `<span class="bi ${cls}"><span class="fr">${fr}</span><span class="ta">${ta}</span>${o.ro ? `<span class="ro">${BFG.esc(o.ro)}</span>` : ''}</span>`;
};
// Adresse de l'accueil général de la plateforme (page jeux/ à côté de bible-games/).
BFG.homeUrl = () => {
  const path = location.pathname, i = path.indexOf('/bible-games/');
  return (i >= 0 ? path.slice(0, i) : path.replace(/\/[^/]*$/, '')) + '/jeux/' + (BFG.LOCAL ? '?local' : '');
};
BFG.homeBtn = (cls = '') => `<button class="homebtn ${cls}" data-a="home" title="Revenir à l'accueil des jeux">🏠 HOME</button>`;
// Fenêtre de confirmation maison (pas de boîte de dialogue du navigateur).
BFG.modal = ({icon = '❔', title, text = '', buttons = []}) => {
  document.querySelector('.bfg-modal')?.remove();
  const d = document.createElement('div'); d.className = 'bfg-modal';
  d.innerHTML = `<div class="box enter"><div class="ic">${icon}</div><h3>${BFG.esc(title)}</h3>${text ? `<p>${text}</p>` : ''}
    <div class="mbtns">${buttons.map((b, i) => `<button class="${b.cls || 'ghost'}" data-m="${i}">${BFG.esc(b.label)}</button>`).join('')}</div></div>`;
  d.addEventListener('click', e => {
    const b = e.target.closest('[data-m]');
    if (!b && e.target !== d) return;
    d.remove(); if (b && buttons[+b.dataset.m].run) buttons[+b.dataset.m].run();
  });
  document.body.append(d); return d;
};
BFG.QUIT_Q = 'Voulez-vous vraiment quitter la partie et revenir à l\'accueil ?';
BFG.confirmHome = (onQuit, extra = []) => BFG.modal({icon:'🏠', title:BFG.QUIT_Q,
  buttons:[{label:'Continuer la partie', cls:'gold'}, {label:'Quitter et revenir à l\'accueil', cls:'sky', run:onQuit}, ...extra]});

/* ---------- Avatars, couleurs, équipes ---------- */
BFG.AVATARS = '🦁|Lion|சிங்கம்,🐑|Brebis|ஆடு,🕊️|Colombe|புறா,🐟|Poisson|மீன்,🐫|Chameau|ஒட்டகம்,🐘|Éléphant|யானை,🦚|Paon|மயில்,🐢|Tortue|ஆமை,🐰|Lapin|முயல்,🦉|Hibou|ஆந்தை,🐻|Ours|கரடி,🐱|Chat|பூனை,🐶|Chien|நாய்,🦊|Renard|நரி,🐸|Grenouille|தவளை,🦜|Perroquet|கிளி'
  .split(',').map(s => { const [e,fr,ta] = s.split('|'); return {e,fr,ta} });
BFG.COLORS = ['#ffc93c','#7ee0ff','#ff9f5a','#b8f27a','#f7a8ff','#ffffff','#ffb3c1','#9fb4ff','#7cf0b3','#ffcf9e','#d0b3ff','#ff8fa3','#c3f0ff','#fff3a6','#b0ffd9','#ffd0f0',
  '#ffe0a0','#b0ffe0','#ffd0d0','#d0e0ff','#f0ffb0','#ffb0e0','#a0d0ff','#e0ffa0','#ffc0a0','#c0a0ff','#a0ffd0','#fff0d0','#d0fff0','#ffa0c0'];
BFG.TEAMS = [
  {e:'☀️', fr:'Soleil',  ta:'சூரியன்',    c:'#ffc93c'},
  {e:'🌊', fr:'Océan',   ta:'கடல்',       c:'#3ec5f0'},
  {e:'🌿', fr:'Olivier', ta:'ஒலிவம்',     c:'#4be0a0'},
  {e:'🔥', fr:'Flamme',  ta:'சுடர்',      c:'#ff5d73'}
];
BFG.OPT_STYLE = [{k:'A', c:'var(--o0)', s:'🕊️'}, {k:'B', c:'var(--o1)', s:'⭐'}, {k:'C', c:'var(--o2)', s:'🍇'}, {k:'D', c:'var(--o3)', s:'🌿'}];

BFG.avatar = (p, extra='', inner='') => `<div class="pl ${extra}" style="--c:${p.color}" data-pid="${BFG.esc(p.id)}">${p.team != null && BFG.TEAMS[p.team] ? `<span class="tm">${BFG.TEAMS[p.team].e}</span>` : ''}<div class="av">${p.av}</div><div class="nm">${BFG.esc(p.name)}</div>${inner}</div>`;
BFG.logo = (cls='') => `<span class="logo ${cls}"><span class="book">📖</span><span class="l1">BIBLE</span><span class="l2">FAMILY GAMES</span>${cls.includes('inline') ? '' : '<span class="l3">Jeux bibliques en famille</span>'}</span>`;

/* ---------- Classement (ex aequo = même place) ---------- */
BFG.rank = (list, key = x => x.score) => {
  const s = list.slice().sort((a,b) => key(b) - key(a));
  let last = null, r = 0;
  return s.map((x, i) => { const v = key(x); if (v !== last){ r = i + 1; last = v } return {...x, rk:r} });
};

/* ---------- Préférences locales (volumes, voix, langue TV) ---------- */
BFG.prefs = Object.assign({music:.5, sfx:.8, mute:false, voice:true, tvLang:'mix', calm:false}, BFG.store.json('bfg-prefs', {}));
BFG.savePrefs = () => BFG.store.set('bfg-prefs', JSON.stringify(BFG.prefs));

/* ---------- Historique des parties (page Classements) ---------- */
BFG.history = {
  all(){ return BFG.store.json('bfg-pref-history', []) },
  add(e){ const h = this.all(); h.unshift(e); BFG.store.set('bfg-pref-history', JSON.stringify(h.slice(0, 30))) }
};

/* ---------- Décor ---------- */
BFG.mood = m => { document.body.dataset.mood = m };
BFG.stars = () => {
  const bg = document.getElementById('bg'); if (!bg || bg.dataset.ok) return; bg.dataset.ok = 1;
  for (let i = 0; i < 70; i++){ const s = document.createElement('i'); s.className = 'star';
    s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*3.5}s;opacity:${.3+Math.random()*.7}`; bg.append(s) }
};
BFG.confetti = (n = 140) => {
  const d = document.createElement('div'); d.className = 'confetti';
  const cols = ['#ffc93c','#ff5d73','#4be0a0','#3ec5f0','#fff','#c9a7ff'];
  for (let i = 0; i < n; i++){
    const c = document.createElement('i');
    c.style.cssText = `left:${Math.random()*100}%;background:${BFG.pick(cols)};animation-duration:${2.5+Math.random()*3}s;animation-delay:${Math.random()*1.5}s;rotate:${Math.random()*180}deg`;
    d.append(c);
  }
  document.body.append(d); setTimeout(() => d.remove(), 7500);
};
let toastT;
BFG.toast = html => {
  clearTimeout(toastT); document.querySelector('.toast')?.remove();
  const d = document.createElement('div'); d.className = 'toast'; d.innerHTML = html; document.body.append(d);
  toastT = setTimeout(() => d.remove(), 2800);
};
BFG.buzz = p => { try { navigator.vibrate && navigator.vibrate(p) } catch(e){} };
/* Garde l'écran allumé (télé et téléphones) quand le navigateur le permet. Peut être appelé souvent :
   un seul verrou à la fois, redemandé au retour sur la page et au premier toucher (certains navigateurs l'exigent). */
let wakeLock = null, wakeAsk = false, wakeOn = false;
BFG.keepAwake = () => {
  if (!wakeOn){
    wakeOn = true;
    document.addEventListener('visibilitychange', BFG.keepAwake);
    document.addEventListener('pointerdown', BFG.keepAwake, {passive:true});
  }
  if (wakeLock || wakeAsk || !('wakeLock' in navigator) || document.visibilityState !== 'visible') return;
  wakeAsk = true;
  try {
    navigator.wakeLock.request('screen').then(w => { wakeLock = w; w.addEventListener('release', () => { wakeLock = null }) }).catch(() => {}).finally(() => { wakeAsk = false });
  } catch(e){ wakeAsk = false }
};

/* ---------- Minuteur affiché (TV + téléphones) ----------
   L'autorité (la TV) envoie le temps restant ; chaque écran recalcule une heure de fin locale
   à la réception. Ainsi les horloges différentes des téléphones ne posent pas de problème. */
BFG.TIMER = {end:0, total:1, paused:false, left:0};
BFG.setTimer = (t) => {
  if (!t){ BFG.TIMER = {end:0, total:1, paused:false, left:0}; return }
  BFG.TIMER = {end: t.paused || !(t.left > 0) ? 0 : Date.now() + t.left, total:Math.max(1, t.total || 1), paused:!!t.paused, left:t.left || 0};
};
BFG.timeLeft = () => { const T = BFG.TIMER; return T.paused ? T.left : T.end ? Math.max(0, T.end - Date.now()) : 0 };
BFG.ring = size => `<div class="ring js-ring" style="width:${size};height:${size}"><svg viewBox="0 0 100 100"><circle class="bgc" cx="50" cy="50" r="44"/><circle class="fg" cx="50" cy="50" r="44" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><b class="js-left" style="font-size:calc(${size} * .4)"></b></div>`;
BFG.bar = () => `<div class="bar js-bar"><i></i></div>`;
let lastSec = -1;
BFG.onSecond = null;
(function tick(){
  const T = BFG.TIMER, left = BFG.timeLeft(), on = T.end || T.paused;
  const sec = Math.ceil(left/1000), frac = left / T.total, hurry = on && !T.paused && sec <= 5;
  for (const el of document.querySelectorAll('.js-left')) el.textContent = on ? (T.paused ? '⏸' : sec) : '';
  for (const el of document.querySelectorAll('.js-ring')){ el.querySelector('.fg').setAttribute('stroke-dashoffset', String(100 - (on ? frac : 0)*100)); el.classList.toggle('hurry', !!hurry); el.classList.toggle('paused', !!T.paused) }
  for (const el of document.querySelectorAll('.js-bar')){ el.querySelector('i').style.transform = `scaleX(${on ? frac : 0})`; el.classList.toggle('hurry', !!hurry) }
  if (sec !== lastSec){ lastSec = sec; if (BFG.onSecond && T.end) BFG.onSecond(sec) }
  requestAnimationFrame(tick);
})();

/* ---------- Registre des jeux ---------- */
BFG.GAMES = BFG.GAMES || {};     // modules jouables : BFG.GAMES['bible-quiz'] = {...}
BFG.registerGame = g => { BFG.GAMES[g.id] = g };
})();

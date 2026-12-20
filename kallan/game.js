/* Kallan ! (கள்ளன்) — jeu d'imposteur bilingue tamoul-français.
   L'écran TV est l'hôte : il garde seul l'état de la partie (rôles, mots, votes, minuteurs)
   et parle à chaque téléphone par un canal chiffré (ECDH + AES-GCM) via un relais MQTT public. */
{
/* ---------- Réglages ---------- */
const PREFIX = 'kallan-jeu-';
const MAX_PLAYERS = 30;
const POINTS = {good:2, under:10, white:6};
const COLORS = ['#ffd23f','#7ee0ff','#ff9f5a','#b8f27a','#f7a8ff','#ffffff','#ffb3c1','#9fb4ff','#7cf0b3','#ffcf9e','#d0b3ff','#ff8fa3','#a0f0ff','#e6ff8f','#ffc4f0','#c9c3ff',
  '#ffe0a0','#b0ffe0','#ffd0d0','#d0e0ff','#f0ffb0','#ffb0e0','#a0d0ff','#e0ffa0','#ffc0a0','#c0a0ff','#a0ffd0','#fff0d0','#d0fff0','#ffa0c0'];
const AVATARS = '🦁|Lion|சிங்கம்,🐯|Tigre|புலி,🐘|Éléphant|யானை,🐒|Singe|குரங்கு,🦚|Paon|மயில்,🐼|Panda|பாண்டா,🦊|Renard|நரி,🐸|Grenouille|தவளை,🐢|Tortue|ஆமை,🐰|Lapin|முயல்,🐻|Ours|கரடி,🐱|Chat|பூனை,🐶|Chien|நாய்,🦉|Hibou|ஆந்தை,🐧|Pingouin|பென்குயின்,🦜|Perroquet|கிளி'
  .split(',').map(s => { const [e,fr,ta] = s.split('|'); return {e,fr,ta} });
const ROLES = {
  good:  {e:'😇', fr:'Civil',       ta:'நல்லவர்'},
  under: {e:'🕵️', fr:'Undercover',  ta:'அண்டர்கவர்'},
  white: {e:'👻', fr:'Mister White', ta:'மிஸ்டர் வைட்'}
};
const TIMES = {clue:[15,20,30,45,60], talk:[30,60,90,120,180], vote:[15,20,30,45,60]};
const DIFFS = {facile:['Facile','எளிது','🙂'], moyen:['Moyen','நடுத்தரம்','🤔'], difficile:['Difficile','கடினம்','🔥']};
const PHASES = [['reveal','🌙','Secret','ரகசியம்'],['clues','🎤','Indices','குறிப்புகள்'],['talk','🗣️','Débat','விவாதம்'],['vote','🗳️','Vote','வாக்கு'],['elim','⚖️','Verdict','தீர்ப்பு']];
const params = new URLSearchParams(location.search);
const LOCAL = params.has('local');
const FAST = params.has('fast');             // tests : minuteurs très courts

const parseWord = s => { const [fr,ta,ro,e] = s.trim().split('|'); return {fr,ta:ta||'',ro:ro||'',e:e||'❓'} };
const parsePair = l => { const hard = l.startsWith('!'); const [a,b] = l.replace(/^!/,'').split(' / ').map(parseWord); return {a, b, hard} };
const BASE_THEMES = (window.KALLAN_THEMES || []).map(t => ({...t, pairs:t.pairs.map(parsePair)}));
const MIX = {id:'mix', e:'🎲', fr:'Mélange', ta:'கலவை'};
const PHRASES = window.KALLAN_PHRASES || {};
const AUDIO = window.KALLAN_AUDIO || {};

const $app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let PHONE = false, LANG = 'both';           // préférence de langue (téléphone)
let MODEFR = false;                          // réglage de l'organisateur : « Français uniquement »
/* Menus et boutons restent en français (voir style.css) ; le tamoul sert au contenu du jeu. */
const bi = (fr, ta, cls='') => {
  if (MODEFR || (PHONE && LANG === 'fr')) return `<span class="bi ${cls}"><span class="fr">${fr}</span></span>`;
  if (PHONE && (LANG === 'ta' || LANG === 'tav')) return `<span class="bi ${cls} only-ta"><span class="fr">${ta}</span><span class="navfr">${fr}</span></span>`;
  return `<span class="bi ${cls}"><span class="fr">${fr}</span><span class="ta">${ta}</span></span>`;
};
const store = {
  get(k){ try { return (LOCAL ? sessionStorage : localStorage).getItem(k) } catch(e){ return null } },
  set(k,v){ try { (LOCAL ? sessionStorage : localStorage).setItem(k,v) } catch(e){} },
  del(k){ try { (LOCAL ? sessionStorage : localStorage).removeItem(k) } catch(e){} },
  json(k, d){ try { return JSON.parse(this.get(k)) ?? d } catch(e){ return d } }
};
const uid = () => Math.random().toString(36).slice(2,10);
const shuffle = a => { a = a.slice(); for (let i = a.length-1; i > 0; i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]] } return a };
const pick = a => a[Math.floor(Math.random()*a.length)];
const logo = (small) => `<span class="logo"><span class="k">Kallan !</span>${small ? '' : '<span class="t">கள்ளன்</span>'}</span>`;
const avatar = (p, extra='', style='') => `<div class="pl ${extra}" style="--c:${p.color};${style}"><div class="av">${p.av}</div><div class="nm">${esc(p.name)}</div></div>`;
const sky = s => { document.body.dataset.sky = s };
const wordCard = (w, who='') => w ? `<div class="word enter"><span class="e">${w.e}</span><span class="fr">${esc(w.fr)}</span><span class="ta">${esc(w.ta)}</span><span class="ro rom">${esc(w.ro)}</span>${who ? `<span class="who">${who}</span>` : ''}</div>` : '';

/* ---------- Règles des rôles ---------- */
function recommend(n){
  n = Math.max(3, n);
  const white = n >= 13 ? 2 : n >= 5 ? 1 : 0;
  const under = n <= 6 ? 1 : n <= 10 ? 2 : n <= 14 ? 3 : n <= 20 ? 4 : 5;   // jusqu'à 16 : inchangé
  return {under, white};
}
function counts(set, n){ return set.auto ? recommend(n) : {under:set.under, white:set.white} }
function validity(set, n){
  const {under, white} = counts(set, n), bad = under + white, good = n - bad;
  if (n < 3) return {ok:false, fr:`Il faut au moins 3 joueurs (${n} connectés)`, ta:`குறைந்தது 3 பேர் தேவை (${n} பேர்)`, under, white, good};
  if (bad < 1) return {ok:false, fr:'Il faut au moins 1 imposteur', ta:'குறைந்தது 1 கள்ளன் தேவை', under, white, good};
  if (good < 2 || good <= bad) return {ok:false, fr:`Trop d'imposteurs : il faut plus de civils (${good}) que d'imposteurs (${bad})`, ta:`கள்ளர்கள் அதிகம்: நல்லவர்கள் (${good}) கள்ளர்களை (${bad}) விட அதிகமாக இருக்க வேண்டும்`, under, white, good};
  return {ok:true, under, white, good};
}

/* ---------- Chiffrement de bout en bout (Web Crypto) ----------
   Depuis le lot 1 de sécurisation, les échanges passent par canal.js (brique commune) :
   clé de salle dans le QR code, échange de clés authentifié, identité liée à l'appareil.
   Ce chiffrement-ci (ECDH non authentifié) ne sert plus qu'en mode ?local (onglets d'un
   même navigateur) : avec canal.js, le téléphone n'envoie plus de clé et la télé ne
   rechiffre pas (un seul chiffrement, messages plus légers). */
const E2E = !LOCAL;   // canal.js actif (relais MQTT)
const CR = window.crypto && crypto.subtle;
const b64 = buf => { const a = new Uint8Array(buf); let s = ''; for (let i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return btoa(s) };
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const genKP = () => CR ? CR.generateKey({name:'ECDH', namedCurve:'P-256'}, false, ['deriveKey']).catch(() => null) : Promise.resolve(null);
const pubOf = async kp => kp ? b64(await CR.exportKey('raw', kp.publicKey)) : null;
async function deriveKey(kp, pub){
  if (!kp || !pub) return null;
  try {
    const k = await CR.importKey('raw', unb64(pub), {name:'ECDH', namedCurve:'P-256'}, false, []);
    return await CR.deriveKey({name:'ECDH', public:k}, kp.privateKey, {name:'AES-GCM', length:256}, false, ['encrypt','decrypt']);
  } catch(e){ return null }
}
async function seal(key, obj){
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await CR.encrypt({name:'AES-GCM', iv}, key, new TextEncoder().encode(JSON.stringify(obj))));
  const out = new Uint8Array(12 + ct.length); out.set(iv); out.set(ct, 12);
  return {x:b64(out)};
}
async function unseal(key, x){
  const d = unb64(x);
  const pt = await CR.decrypt({name:'AES-GCM', iv:d.slice(0,12)}, key, d.slice(12));
  return JSON.parse(new TextDecoder().decode(pt));
}

/* ---------- Minuteur (affichage commun TV + téléphone) ---------- */
let TIMER = {end:0, total:1};
function setTimer(left, total){ TIMER = {end: left > 0 ? Date.now() + left : 0, total: Math.max(1,total||1)} }
const ring = (size, cls='') => `<div class="ring js-ring ${cls}" style="width:${size};height:${size}"><svg viewBox="0 0 100 100"><circle class="bgc" cx="50" cy="50" r="44"/><circle class="fg" cx="50" cy="50" r="44" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><b class="js-left" style="font-size:calc(${size} * .38)"></b></div>`;
const bar = () => `<div class="bar js-bar" style="width:100%"><i></i></div>`;
let lastSec = -1, onSecond = null;
function tick(){
  const left = TIMER.end ? Math.max(0, TIMER.end - Date.now()) : 0;
  const sec = Math.ceil(left/1000), frac = left / TIMER.total, hurry = TIMER.end && sec <= 5;
  for (const el of document.querySelectorAll('.js-left')) el.textContent = TIMER.end ? sec : '';
  for (const el of document.querySelectorAll('.js-ring')){ el.querySelector('.fg').setAttribute('stroke-dashoffset', String(100 - frac*100)); el.classList.toggle('hurry', !!hurry) }
  for (const el of document.querySelectorAll('.js-bar')){ el.querySelector('i').style.transform = `scaleX(${frac})`; el.classList.toggle('hurry', !!hurry) }
  if (sec !== lastSec){ lastSec = sec; if (onSecond && TIMER.end) onSecond(sec) }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

/* ---------- Réseau (relais MQTT public, ou BroadcastChannel en mode local) ---------- */
/* Deux relais publics en parallèle : si l'un tombe, l'autre continue (messages dédoublonnés) */
// Relais de test (développement uniquement, page servie en local) : ?broker=ws://localhost:PORT
const TEST_BROKER = (() => { const b = params.get('broker') || ''; return b && /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && b.split(',').every(u => /^wss?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/[\w\/-]*)?$/.test(u)) ? b : '' })();
const BQ = TEST_BROKER ? '&broker=' + encodeURIComponent(TEST_BROKER) : '';
const BROKERS = TEST_BROKER ? TEST_BROKER.split(',') : ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt'], TOPIC = 'kallanjeu/v3/';   // v3 : canal.js (chiffrement de bout en bout authentifié)
function makeHost(code, onMsg, onClose, onReady, onError, reprise){
  const conns = {}, seen = {}, dup = new Map();
  function inbound(f, i, d, reply){
    if (i != null){ const k = f + ':' + i; if (dup.has(k)) return; dup.set(k, 1); if (dup.size > 1500) dup.delete(dup.keys().next().value) }
    let c = conns[f];
    if (d === '__bye'){ if (c){ delete conns[f]; onClose(c) } return }
    if (!c) c = conns[f] = {id:f, send:reply};
    seen[f] = Date.now();
    if (d === '__ping'){ c.send('__pong'); onMsg(c, '__ping'); return }
    onMsg(c, d);
  }
  setInterval(() => { for (const k in conns) if (Date.now() - seen[k] > 20000){ const c = conns[k]; delete conns[k]; onClose(c) } }, 3000);
  if (LOCAL){
    const bc = new BroadcastChannel(PREFIX+code);
    bc.onmessage = e => { const m = e.data; if (m.to === 'host') inbound(m.from, m.i, m.data, d => bc.postMessage({to:m.from, data:d})) };
    setTimeout(onReady, 0);
    return {lien: () => ''};
  }
  let wasUp = false;
  const r = Canal.hote({sujet:TOPIC, code, relais:BROKERS, stock:store, reprise:!!reprise, ouverture:f => { delete conns[f] }}, m => {
    inbound(m.f, m.i, m.d, d => r.envoyer(m.f, d));
  }, () => { if (!wasUp){ wasUp = true; onReady() } });
  setInterval(() => { const up = r.up(); if (up !== wasUp){ wasUp = up; up ? onReady() : onError() } }, 2000);
  return r;
}
function makeClient(code, onMsg, onOpen, onClose){
  const me = uid();
  let last = Date.now(), lost = false, n = 0, send, r = null, bc = null;
  const got = m => { last = Date.now(); lost = false; if (m !== '__pong') onMsg(m) };
  if (LOCAL){
    bc = new BroadcastChannel(PREFIX+code);
    bc.onmessage = e => { if (e.data.to === me) got(e.data.data) };
    send = d => bc.postMessage({to:'host', from:me, i:++n, data:d});
    setTimeout(() => onOpen(send), 0);
  } else {
    send = d => r.envoyer(d);
    r = Canal.client({sujet:TOPIC, code, relais:BROKERS, stock:store, f:me}, got, () => onOpen(send));   // chaque (re)connexion refait la présentation du joueur
  }
  const iv = setInterval(() => {
    if (!r || r.up()) send('__ping');
    if (!lost && Date.now() - last > 20000){ lost = true; onClose() }
  }, 5000);
  const bye = () => send('__bye');
  addEventListener('pagehide', bye);
  return {end(){ clearInterval(iv); removeEventListener('pagehide', bye); try { send('__bye') } catch(e){} try { r && r.end(); bc && bc.close() } catch(e){} }};
}

/* ---------- Sons, musique, voix ---------- */
let actx, master, musicBus, sfxBus;
function audio(){
  if (!actx){
    try {
      actx = new (window.AudioContext||window.webkitAudioContext)();
      master = actx.createGain(); master.gain.value = +(store.get('kallan-vol') ?? .8); master.connect(actx.destination);
      musicBus = actx.createGain(); musicBus.gain.value = 0; musicBus.connect(master);
      sfxBus = actx.createGain(); sfxBus.gain.value = 1; sfxBus.connect(master);
    } catch(e){ return null }
  }
  if (actx.state === 'suspended') actx.resume().catch(() => {});
  return actx;
}
function beep(notes, type='triangle', vol=.22){
  const a = audio(); if (!a) return;
  try {
    let t = a.currentTime;
    for (const [f,d] of notes){
      const o = a.createOscillator(), g = a.createGain();
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+.02); g.gain.exponentialRampToValueAtTime(.0001,t+d);
      o.connect(g).connect(sfxBus); o.start(t); o.stop(t+d+.05); t += d*.85;
    }
  } catch(e){}
}
function noise(dur=.4, vol=.15, freq=1200){
  const a = audio(); if (!a) return;
  try {
    const b = a.createBuffer(1, a.sampleRate*dur, a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random()*2-1) * (1 - i/d.length);
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    f.type = 'bandpass'; f.frequency.setValueAtTime(freq, a.currentTime); f.frequency.exponentialRampToValueAtTime(freq*3, a.currentTime+dur);
    g.gain.value = vol; s.buffer = b; s.connect(f).connect(g).connect(sfxBus); s.start();
  } catch(e){}
}
const SFX = {
  join:  () => beep([[660,.1],[880,.14]]),
  night: () => beep([[392,.4],[330,.4],[262,.7]], 'sine'),
  day:   () => beep([[523,.15],[659,.15],[784,.15],[1047,.3]]),
  turn:  () => { noise(.35,.12,600); beep([[880,.12]]) },
  tick:  () => beep([[1200,.05]], 'square', .08),
  vote:  () => beep([[300,.15],[300,.15],[450,.3]], 'sawtooth', .12),
  ballot:() => { beep([[520,.08],[780,.12]], 'triangle', .18) },
  drum:  () => { for (let i = 0; i < 16; i++) setTimeout(() => beep([[90+i*5,.07]], 'square', .09), i*110) },
  reveal:() => beep([[784,.12],[988,.12],[1319,.35]]),
  win:   () => beep([[523,.15],[659,.15],[784,.15],[1047,.2],[784,.12],[1047,.5]]),
  lose:  () => beep([[392,.3],[311,.3],[262,.6]], 'sawtooth', .12),
  click: () => beep([[700,.04]], 'square', .05),
  heart: () => { beep([[60,.12]], 'sine', .35); setTimeout(() => beep([[55,.14]], 'sine', .3), 180) }
};
/* Musique d'ambiance générée (aucun fichier) : nappe douce + notes de cloche, humeur selon la phase */
const MOODS = {
  lobby: {chord:[130.8,196,246.9,329.6], bells:[523,587,659,784,880], every:1.7, pulse:0},
  night: {chord:[110,164.8,220,261.6], bells:[440,523,587,659,784], every:2.4, pulse:0},
  day:   {chord:[174.6,220,261.6,349.2], bells:[523,659,698,784,880,1047], every:1.3, pulse:0},
  tense: {chord:[146.8,174.6,220,233.1], bells:[587,622,698,880,932], every:1.9, pulse:.9},
  win:   {chord:[130.8,164.8,196,261.6], bells:[523,659,784,1047,1319], every:.7, pulse:0}
};
const MUSIC = {on: store.get('kallan-music') !== '0', mood:null, pad:[], next:0, nextPulse:0, iv:null,
  set(mood){
    const a = audio(); if (!a || mood === this.mood) return;
    this.mood = mood; const m = MOODS[mood], t = a.currentTime;
    for (const v of this.pad){ v.g.gain.setTargetAtTime(0, t, .8); v.o.stop(t+4) }
    this.pad = m.chord.map((f,i) => {
      const o = a.createOscillator(), g = a.createGain(), fl = a.createBiquadFilter();
      o.type = i % 2 ? 'triangle' : 'sine'; o.frequency.value = f; o.detune.value = (i-1.5)*4;
      fl.type = 'lowpass'; fl.frequency.value = 900;
      g.gain.value = 0; g.gain.setTargetAtTime(.05, t, 1.5);
      o.connect(fl).connect(g).connect(musicBus); o.start();
      return {o, g};
    });
    musicBus.gain.setTargetAtTime(this.on ? .9 : 0, t, .5);
    if (!this.iv) this.iv = setInterval(() => this.loop(), 200);
  },
  loop(){
    const a = actx; if (!a || !this.mood || !this.on) return;
    const m = MOODS[this.mood], t = a.currentTime;
    if (t >= this.next){
      this.next = t + m.every * (.6 + Math.random()*.8);
      const o = a.createOscillator(), g = a.createGain();
      o.type = 'sine'; o.frequency.value = pick(m.bells);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.06, t+.02); g.gain.exponentialRampToValueAtTime(.0001, t+2.2);
      o.connect(g).connect(musicBus); o.start(t); o.stop(t+2.3);
    }
    if (m.pulse && t >= this.nextPulse){
      this.nextPulse = t + m.pulse;
      const o = a.createOscillator(), g = a.createGain();
      o.type = 'sine'; o.frequency.value = 55;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t+.02); g.gain.exponentialRampToValueAtTime(.0001, t+.3);
      o.connect(g).connect(musicBus); o.start(t); o.stop(t+.35);
    }
  },
  toggle(){ this.on = !this.on; store.set('kallan-music', this.on ? '1' : '0'); if (musicBus) musicBus.gain.setTargetAtTime(this.on ? .9 : 0, actx.currentTime, .3) }
};
function setVolume(v){ store.set('kallan-vol', v); if (master) master.gain.value = v }

let voices = [];
const loadVoices = () => { try { voices = speechSynthesis.getVoices() } catch(e){} };
if ('speechSynthesis' in window){ loadVoices(); speechSynthesis.onvoiceschanged = loadVoices }
const voiceFor = l => voices.find(v => v.lang.replace('_','-').toLowerCase().startsWith(l));
const player = new Audio();       // lecteur unique : débloqué au premier toucher (iPhone)
let playerUnlocked = false;
function unlockPlayer(){ if (playerUnlocked) return; playerUnlocked = true; try { player.src = 'data:audio/mp3;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4LjI5LjEwMAAAAAAAAAAAAAAA//tQAAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAACAAABIADAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA//////////////////////////////////////////////////////////////////8AAAAATGF2YzU4LjU0AAAAAAAAAAAAAAAAJAAAAAAAAAAAASDs90hvAAAAAAAAAAAAAAAAAAAA//tQxAADwAABpAAAACAAADSAAAAETEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV'; player.play().catch(() => {}) } catch(e){} }
/* Tamoul : voix de l'appareil si elle existe, sinon l'enregistrement de secours */
function sayTa(text){
  if (voiceFor('ta')){ speakParts([[text,'ta']]); return 'tts' }
  const f = AUDIO[text];
  if (f){ try { speechSynthesis && speechSynthesis.cancel() } catch(e){} try { player.src = 'audio/' + f; player.play().catch(() => {}) } catch(e){} return 'file' }
  speakParts([[text,'ta']], true); return 'try';
}
function speakParts(parts, force){
  if (!('speechSynthesis' in window)) return;
  try {
    speechSynthesis.cancel();
    for (const [text, l] of parts){
      const v = voiceFor(l);
      if (!v && !force && l !== 'fr') continue;
      const u = new SpeechSynthesisUtterance(text);
      u.lang = l === 'ta' ? 'ta-IN' : 'fr-FR'; if (v) u.voice = v; u.rate = .95;
      speechSynthesis.speak(u);
    }
  } catch(e){}
}
function rain(chars, n=60, cls='rain'){
  const d = document.createElement('div'); d.className = cls;
  for (let i = 0; i < n; i++){
    const c = document.createElement('i');
    if (cls === 'confetti'){ c.style.background = pick(['#ffd23f','#ff5c8a','#3ee0c5','#7ee0ff','#fff','#b8f27a']) }
    else { c.textContent = pick(chars); c.style.fontSize = (24 + Math.random()*30) + 'px' }
    c.style.left = Math.random()*100 + '%';
    c.style.animationDuration = (2.5 + Math.random()*3) + 's';
    c.style.animationDelay = Math.random()*1.5 + 's';
    d.append(c);
  }
  document.body.append(d); setTimeout(() => d.remove(), 7500);
}
const confetti = () => rain(null, 130, 'confetti');

/* ---------- Thèmes : sélection des paires ---------- */
function allThemes(custom){
  const t = BASE_THEMES.slice();
  if (custom && custom.length) t.push({id:'perso', e:'✏️', fr:'Mes mots', ta:'என் சொற்கள்', pairs:custom.map(parsePair)});
  return t;
}
function choosePair(set, custom, recent){
  const themes = allThemes(custom);
  let pool;
  if (set.surprise) pool = [pick(BASE_THEMES)];
  else if (set.themes.includes('mix')) pool = themes;
  else pool = themes.filter(t => set.themes.includes(t.id));
  if (!pool.length) pool = [themes[0]];
  const key = (a,b) => [a.fr,b.fr].sort().join('|');
  const cands = [];
  for (const th of pool){
    if (set.diff === 'facile'){
      for (let i = 0; i < th.pairs.length; i++) for (let j = 0; j < th.pairs.length; j++){
        if (i === j || th.pairs[i].hard || th.pairs[j].hard) continue;
        const a = pick([th.pairs[i].a, th.pairs[i].b]), b = pick([th.pairs[j].a, th.pairs[j].b]);
        if (a.fr !== b.fr) cands.push({a, b, th});
      }
    } else {
      const want = set.diff === 'difficile';
      let ps = th.pairs.filter(p => p.hard === want);
      if (!ps.length) ps = th.pairs;
      for (const p of ps) cands.push({a:p.a, b:p.b, th});
    }
  }
  const fresh = cands.filter(c => !recent.includes(key(c.a, c.b)));
  const c = pick(fresh.length ? fresh : cands);
  const [civ, und] = shuffle([c.a, c.b]);
  return {civ, und, theme:c.th.id, themeInfo:{e:c.th.e, fr:c.th.fr, ta:c.th.ta}, key:key(c.a, c.b), themeObj:c.th};
}

/* ================================================================
   ÉCRAN TV (hôte) : source de vérité de la partie
   ================================================================ */
async function startHost(resumeCode){
  const saved = resumeCode ? store.json('kallan-host', null) : null;
  const code = resumeCode || Array.from({length:4}, () => 'ABCDEFGHJKMNPQRSTUVWXYZ'[Math.floor(Math.random()*23)]).join('');
  history.replaceState(null, '', '?tv=' + code + (LOCAL ? '&local' : '') + (FAST ? '&fast' : '') + BQ);
  const DEFAULT_SET = {lang:'bi', themes:['maison'], surprise:false, diff:'moyen', auto:true, under:1, white:0, clue:30, talk:90, vote:30, win:'parity', wwin:'solo'};
  let S = {
    phase:'lobby', seq:0, round:0, players:[], set:{...DEFAULT_SET, ...store.json('kallan-set', {})},
    pair:null, order:[], turn:0, votes:{}, cands:[], tie:false, noVote:false, none:null, elim:null, lastVotes:{},
    guess:null, opts:[], winner:null, end:0, total:1, games:0
  };
  let reprise = false;
  if (saved && saved.code === code && Date.now() - saved.t < 6*3600e3){
    S = saved.S; S.players.forEach(p => { p.connected = false; p.conn = null }); reprise = true;
  }
  const conns = new Map();
  const waiters = new Set();          // téléphones arrivés pendant la partie (annoncés une seule fois)
  let closed = false;                 // salon fermé par « Terminer la partie »
  let net = null;                     // liaison chiffrée : la clé de salle part dans le QR code (après le #)
  window.__game = {id:'kallan', code, state:() => S, lien:() => joinUrl()};   // lu par la soirée multijeux (soiree/bridge.js) et les tests
  const hostKP = await genKP(), hostPub = await pubOf(hostKP);
  let netOk = false, netErr = '', voiceOn = store.get('kallan-voice') !== '0', lastKey = '', modal = null, firstRender = true;
  let custom = store.json('kallan-custom', []), recent = store.json('kallan-recent', []), hist = store.json('kallan-history', []);
  const needTap = !!saved;

  const joinUrl = () => location.origin + location.pathname + '?p=' + code + (LOCAL ? '&local' : '') + (FAST ? '&fast' : '') + (S.set.lang === 'fr' ? '&fr' : '') + BQ + (net ? net.lien() : '');
  const byId = id => S.players.find(p => p.id === id);
  const alive = () => S.players.filter(p => p.alive);
  const chef = () => S.players.find(p => p.connected) || null;
  const secs = s => (FAST ? Math.min(s, 4) : s) * 1000;
  const bump = () => { S.seq++ };
  function timer(ms){ S.end = ms ? Date.now() + ms : 0; S.total = ms || 1 }
  /* Un seul aiguillage pour la fin des minuteurs : une phase ne peut avancer qu'une fois */
  function onTimeout(){
    const ph = S.phase;
    if (ph === 'clues') nextTurn(S.seq);
    else if (ph === 'talk') startVote();
    else if (ph === 'vote') tally();
    else if (ph === 'elim') afterReveal();
    else if (ph === 'none') afterNone();
    else if (ph === 'guess') doGuess(-1);
    else if (ph === 'guessres'){ S.guess.ok ? finish(S.set.wwin === 'team' ? 'bad' : 'white') : afterElim() }
  }
  setInterval(() => { if (S.end && Date.now() >= S.end){ S.end = 0; onTimeout() } }, 150);
  const say = (fr, ta) => { if (voiceOn) speakParts(MODEFR ? [[fr,'fr']] : [[fr,'fr'],[ta,'ta']]) };
  const persist = () => {
    try {
      const copy = JSON.parse(JSON.stringify(S, (k,v) => k === 'conn' || k === 'lostT' || k === 'graceT' ? undefined : v));
      store.set('kallan-host', JSON.stringify({code, t:Date.now(), S:copy}));
    } catch(e){}
  };

  function setOpt(k, v){
    if (S.phase !== 'lobby' && S.phase !== 'end') return;
    const st = S.set;
    if (k === 'theme'){
      const ok = v === 'mix' || allThemes(custom).some(t => t.id === v); if (!ok) return;
      st.surprise = false;
      if (v === 'mix') st.themes = ['mix'];
      else {
        let th = st.themes.filter(x => x !== 'mix');
        th = th.includes(v) ? th.filter(x => x !== v) : [...th, v];
        st.themes = th.length ? th : [v];
      }
    }
    else if (k === 'surprise') st.surprise = !st.surprise;
    else if (k === 'diff' && DIFFS[v]) st.diff = v;
    else if (k === 'auto'){ st.auto = !!+v; if (!st.auto){ const r = recommend(S.players.length); st.under = r.under; st.white = r.white } }
    else if (k === 'under' || k === 'white'){
      if (st.auto){ const r = recommend(S.players.length); st.under = r.under; st.white = r.white; st.auto = false }
      st[k] = Math.max(0, Math.min(k === 'under' ? 8 : 4, st[k] + (v > 0 ? 1 : -1)));
    }
    else if (k === 'win' && (v === 'parity' || v === 'last')) st.win = v;
    else if (k === 'lang' && (v === 'fr' || v === 'bi')) st.lang = v;
    else if (k === 'wwin' && (v === 'solo' || v === 'team')) st.wwin = v;
    else if (TIMES[k] && TIMES[k].includes(+v)) st[k] = +v;
    else return;
    store.set('kallan-set', JSON.stringify(st));
    SFX.click(); push();
  }

  /* --- Déroulement --- */
  function startGame(){
    if (S.phase !== 'lobby' && S.phase !== 'end') return;
    const v = validity(S.set, online().length);
    if (!v.ok){ push(); return }
    S.players.filter(p => !p.connected).forEach(p => { clearTimeout(p.lostT); Presence.event('late', p.name) });
    S.players = S.players.filter(p => p.connected);
    const pr = choosePair(S.set, custom, recent);
    S.pair = {civ:pr.civ, und:pr.und, theme:pr.theme, themeInfo:pr.themeInfo, key:pr.key};
    recent = [pr.key, ...recent.filter(k => k !== pr.key)].slice(0, 60); store.set('kallan-recent', JSON.stringify(recent));
    const roles = shuffle([...Array(v.under).fill('under'), ...Array(v.white).fill('white'), ...Array(v.good).fill('good')]);
    S.players.forEach((p,i) => { p.role = roles[i]; p.alive = true; p.seen = false; p.gain = 0; p.won = false });
    S.round = 1; S.winner = null; S.elim = null; S.guess = null; S.tie = false; S.votes = {}; S.lastVotes = {};
    S.counts = {under:v.under, white:v.white, good:v.good};
    S.phase = 'reveal'; bump(); timer(0);
    SFX.night(); say('La nuit tombe. Chacun regarde son mot en secret, sans le montrer.', 'இரவு வந்துவிட்டது. உங்கள் சொல்லை ரகசியமாகப் பாருங்கள். யாருக்கும் காட்டாதீர்கள்.');
    push();
  }
  function seen(p){ if (S.phase !== 'reveal' || p.seen) return; p.seen = true; SFX.click(); if (S.players.every(x => x.seen || !x.connected)) setTimeout(() => startClues(S.seq), 900); push() }
  function startClues(seq){
    if (seq !== undefined && seq !== S.seq) return;
    if (S.phase !== 'reveal' && S.phase !== 'elim' && S.phase !== 'guessres' && S.phase !== 'none') return;
    let order = shuffle(alive().map(p => p.id));
    if (order.length > 1 && byId(order[0]).role === 'white') order.push(order.shift());   // Mister White ne commence jamais
    S.order = order; S.turn = 0; S.phase = 'clues'; S.tie = false; S.noVote = false; bump();
    SFX.day();
    say(S.round === 1 ? 'Le jour se lève ! Chacun son tour, donnez un indice sur votre mot.' : 'Nouveau tour d\'indices !',
        S.round === 1 ? 'விடிந்துவிட்டது! ஒவ்வொருவராக உங்கள் சொல்லைப் பற்றி ஒரு குறிப்பு சொல்லுங்கள்.' : 'புதிய சுற்று!');
    const s0 = S.seq; setTimeout(() => { if (S.seq === s0) announceTurn() }, 2600);
    timer(turnTime() + 2600);
    push();
  }
  function announceTurn(){ const p = byId(S.order[S.turn]); if (p && S.phase === 'clues'){ SFX.turn(); say('À ' + p.name, p.name + ', உங்கள் முறை') } }
  // Un joueur déconnecté n'a que 30 secondes pour son indice : il ne bloque pas la partie.
  const ABSENT_TURN = 30;
  const turnTime = () => { const p = byId(S.order[S.turn]); return secs(p && !p.connected ? Math.min(ABSENT_TURN, S.set.clue) : S.set.clue) };
  function nextTurn(seq){
    if (S.phase !== 'clues' || seq !== S.seq) return;    // déjà avancé : on ignore
    S.turn++; bump();
    while (S.turn < S.order.length && !(byId(S.order[S.turn]) || {}).alive) S.turn++;   // joueur sorti entre-temps
    if (S.turn >= S.order.length){ startTalk(); return }
    timer(turnTime()); announceTurn(); push();
  }
  function startTalk(){
    S.phase = 'talk'; bump(); timer(secs(S.set.talk));
    SFX.vote(); say('Discutez et trouvez l\'imposteur !', 'விவாதித்து கள்ளனைக் கண்டுபிடியுங்கள்!'); push();
  }
  function moreTime(){ if (S.phase === 'talk' && S.end){ S.end += 30000; S.total += 30000; push() } }
  function startVote(cands){
    if (S.phase !== 'talk' && !(S.phase === 'vote' && cands)) return;
    S.phase = 'vote'; S.votes = {}; S.cands = cands || alive().map(p => p.id); bump();
    timer(secs(S.set.vote));
    SFX.vote();
    if (cands && S.noVote) say('Personne n\'a voté ! Votez maintenant.', 'யாரும் வாக்களிக்கவில்லை! இப்போது வாக்களியுங்கள்.');
    else if (cands) say('Égalité ! On revote entre les ex æquo.', 'சமநிலை! மீண்டும் வாக்களியுங்கள்.');
    else say('Votez sur vos téléphones !', 'உங்கள் போனில் வாக்களியுங்கள்!');
    push();
  }
  function vote(p, target){
    if (S.phase !== 'vote' || !p.alive || S.votes[p.id] || !S.cands.includes(target) || target === p.id) return;
    S.votes[p.id] = target; SFX.ballot();
    const voters = alive().filter(x => x.connected && S.cands.some(c => c !== x.id));
    if (voters.every(x => S.votes[x.id])){ timer(0); const s0 = S.seq; setTimeout(() => { if (S.seq === s0) tally() }, 700) }
    push();
  }
  function tally(){
    if (S.phase !== 'vote') return;
    const count = {}; for (const c of S.cands) count[c] = 0;
    for (const v in S.votes) count[S.votes[v]]++;
    const max = Math.max(...Object.values(count)), top = S.cands.filter(c => count[c] === max);
    S.lastVotes = {...S.votes};
    // Règle (décembre 2026) : jamais de tirage au sort. Le joueur le plus voté est éliminé, même s'il n'y a qu'un seul vote.
    if (top.length === 1 && max > 0){ eliminate(top[0]); return }
    // Égalité, ou personne n'a voté : on revote une fois (entre les ex æquo, ou entre tous si personne n'a voté).
    if (!S.tie){ S.tie = true; S.noVote = max === 0; startVote(top); return }
    // Encore égalité (ou toujours aucun vote) : personne n'est éliminé, nouveau tour d'indices.
    noElim(max === 0 ? 'novote' : 'tie', top);
  }
  function noElim(kind, top){
    S.phase = 'none'; S.none = {kind, ids: kind === 'tie' ? top : []}; S.elim = null; S.tie = false; S.noVote = false; bump();
    SFX.drum();
    if (kind === 'tie') say('Encore égalité : personne n\'est éliminé. Nouveau tour d\'indices !', 'மீண்டும் சமநிலை: யாரும் வெளியேறவில்லை. புதிய சுற்று!');
    else say('Personne n\'a voté : personne n\'est éliminé. Nouveau tour d\'indices !', 'யாரும் வாக்களிக்கவில்லை: யாரும் வெளியேறவில்லை. புதிய சுற்று!');
    timer(FAST ? 4000 : 7000);
    push();
  }
  function afterNone(){
    if (S.phase !== 'none') return;
    S.none = null;
    const w = winnerNow();
    if (w) return finish(w);
    S.round++; startClues();
  }
  function eliminate(id){
    const p = byId(id); p.alive = false;
    S.elim = {id, role:p.role}; S.phase = 'elim'; S.tie = false; bump();
    SFX.drum(); setTimeout(() => p.role === 'good' ? SFX.lose() : SFX.reveal(), 2900);
    const s0 = S.seq;
    setTimeout(() => {
      if (S.seq !== s0) return;
      const r = ROLES[p.role];
      say(p.name + ' est éliminé. C\'était : ' + r.fr, p.name + ' வெளியே! அவர் ' + r.ta);
    }, 2800);
    timer(FAST ? 5000 : 9500);
    push();
  }
  function afterReveal(){
    if (S.phase !== 'elim') return;
    if (S.elim.role === 'white'){
      const th = allThemes(custom).find(t => t.id === S.pair.theme) || BASE_THEMES[0];
      const pool = th.pairs.flatMap(p => [p.a, p.b]).filter(w => w.fr !== S.pair.civ.fr && w.fr !== S.pair.und.fr);
      const opts = [S.pair.civ, S.pair.und], used = new Set(opts.map(w => w.fr));
      for (const w of shuffle(pool.length >= 6 ? pool : BASE_THEMES.flatMap(t => t.pairs.flatMap(p => [p.a, p.b])))){ if (opts.length >= 8) break; if (!used.has(w.fr)){ used.add(w.fr); opts.push(w) } }
      S.opts = shuffle(opts); S.guess = null; S.phase = 'guess'; bump();
      timer(secs(30));
      say('Mister White a une dernière chance : trouver le mot des civils !', 'மிஸ்டர் வைட்டுக்கு கடைசி வாய்ப்பு: நல்லவர்களின் சொல்லைக் கண்டுபிடி!');
      push(); return;
    }
    afterElim();
  }
  function doGuess(i){
    if (S.phase !== 'guess') return;
    const w = S.opts[i], ok = !!w && w.fr === S.pair.civ.fr;
    S.guess = {i, ok, w:w || null}; S.phase = 'guessres'; bump();
    ok ? SFX.win() : SFX.lose();
    say(ok ? 'Incroyable ! Mister White a trouvé le mot !' : 'Raté ! Ce n\'était pas le bon mot.', ok ? 'அருமை! மிஸ்டர் வைட் சொல்லைக் கண்டுபிடித்தார்!' : 'தவறு! அது சரியான சொல் இல்லை.');
    timer(FAST ? 3000 : 6000);
    push();
  }
  function winnerNow(){
    const a = alive(), good = a.filter(p => p.role === 'good').length, bad = a.length - good;
    if (bad === 0) return 'good';
    if (S.set.win === 'parity' ? good <= bad : good <= 1) return 'bad';
    return null;
  }
  function afterElim(){
    if (S.phase !== 'elim' && S.phase !== 'guessres') return;
    const w = winnerNow();
    if (w) return finish(w);
    S.round++; startClues();
  }
  function finish(w){
    if (S.phase === 'end') return;
    S.phase = 'end'; S.winner = w; timer(0); S.games++; bump();
    for (const p of S.players){
      const won = w === 'good' ? p.role === 'good' : w === 'white' ? p.role === 'white' && S.elim && p.id === S.elim.id : p.role !== 'good';
      p.gain = won ? POINTS[p.role] : 0; p.score = (p.score||0) + p.gain; p.won = won;
    }
    hist = [{d:Date.now(), th:S.pair.themeInfo, civ:S.pair.civ.e + ' ' + S.pair.civ.fr, und:S.pair.und.e + ' ' + S.pair.und.fr, w, n:S.players.length}, ...hist].slice(0, 8);
    store.set('kallan-history', JSON.stringify(hist));
    SFX.win(); MUSIC.set('win'); setTimeout(confetti, 300);
    const t = w === 'good' ? ['Les civils ont gagné !', 'நல்லவர்கள் வெற்றி!'] : w === 'white' ? ['Mister White a gagné !', 'மிஸ்டர் வைட் வெற்றி!'] : ['Les imposteurs ont gagné !', 'கள்ளர்கள் வெற்றி!'];
    say(t[0], t[1]); push();
  }
  function again(direct){
    if (S.phase !== 'end') return;
    S.players = S.players.filter(p => p.connected);
    S.players.forEach(p => { p.alive = true; p.role = null; p.seen = false });
    S.elim = null; S.guess = null; timer(0);
    if (direct){ startGame(); return }
    S.phase = 'lobby'; bump(); push();
  }
  function forceNext(seq){
    if (seq !== undefined && seq !== S.seq) return;
    if (S.phase === 'reveal') startClues();
    else if (S.phase === 'clues') nextTurn(S.seq);
    else if (S.phase === 'talk') startVote();
    else if (S.phase === 'vote'){ timer(0); tally() }
    else if (S.phase === 'elim'){ timer(0); afterReveal() }
    else if (S.phase === 'none'){ timer(0); afterNone() }
    else if (S.phase === 'guessres'){ timer(0); onTimeout() }
  }

  function act(p, m){
    const isChef = !p || p === chef();       // p == null : bouton touché sur la TV
    const seq = m.s === undefined ? undefined : +m.s;
    switch (m.t){
      case 'set': if (isChef) setOpt(m.k, m.v); break;
      case 'start': if (isChef && S.phase === 'lobby') startGame(); break;
      case 'seen': if (p) seen(p); break;
      case 'done': if (S.phase === 'clues' && (isChef || (p && S.order[S.turn] === p.id))) nextTurn(seq ?? S.seq); break;
      case 'next': if (isChef) forceNext(seq); break;
      case 'more': if (isChef) moreTime(); break;
      case 'vote': if (p) vote(p, String(m.id)); break;
      case 'guess': if (p && S.phase === 'guess' && S.elim.id === p.id) doGuess(+m.i); break;
      case 'again': if (isChef) again(true); break;
      case 'settings': if (isChef) again(false); break;
      case 'leave': if (p) leave(p); break;
      case 'full': if (p) sendFull(p); break;
    }
  }
  /* --- Présence : annonces, départs volontaires, panneau de l'organisateur --- */
  const online = () => S.players.filter(p => p.connected);
  function news(kind, p){
    Presence.event(kind, p.name);
    const txt = Presence.plain(kind, p.name);
    for (const o of S.players) if (o !== p && o.connected && o.conn) sendTo(o.conn, {t:'news', txt});
    Presence.refresh();
  }
  const inGame = () => S.phase !== 'lobby' && S.phase !== 'end';
  function leave(p){
    clearTimeout(p.lostT); clearTimeout(p.graceT);
    if (p.conn) conns.delete(p.conn.id);
    p.connected = false; p.conn = null; p.left = true; p.offAt = Date.now();
    if (!inGame()){ S.players = S.players.filter(x => x !== p); news('left', p); push(); return }
    if (p.alive) out(p, 'a quitté la partie'); else { news('left', p); push() }
  }
  /* Un joueur qui quitte (ou est retiré) en pleine partie est éliminé : son rôle est révélé et la victoire recalculée. */
  function out(p, what){
    p.alive = false;
    const r = ROLES[p.role] || ROLES.good;
    Presence.announce(`<span>🚪</span><span><b>${Presence.esc(p.name)}</b> ${what}. C'était : <b>${r.e} ${r.fr}</b>.</span>`, 'left');
    const txt = `${p.name} ${what}. C'était : ${r.e} ${r.fr}.`;
    for (const o of S.players) if (o !== p && o.connected && o.conn) sendTo(o.conn, {t:'news', txt});
    // Tour d'indices, vote et devinette ne doivent pas l'attendre.
    if (S.phase === 'vote'){
      delete S.votes[p.id];
      for (const v in S.votes) if (S.votes[v] === p.id) delete S.votes[v];   // ces joueurs revotent
      S.cands = S.cands.filter(c => c !== p.id);
    }
    if (S.phase === 'guess' && S.elim && S.elim.id === p.id){ doGuess(-1); return }
    const w = ['reveal','clues','talk','vote'].includes(S.phase) ? winnerNow() : null;
    if (w){ finish(w); return }
    if (S.phase === 'reveal' && S.players.every(x => x.seen || !x.connected)){ startClues(); return }
    if (S.phase === 'clues' && S.order[S.turn] === p.id){ timer(0); nextTurn(S.seq); return }
    if (S.phase === 'vote'){
      if (S.cands.length < 2){ S.tie = false; S.phase = 'talk'; startVote(); return }   // revote entre tous les joueurs en jeu
      const voters = alive().filter(x => x.connected && S.cands.some(c => c !== x.id));
      if (voters.length && voters.every(x => S.votes[x.id])){ timer(0); tally(); return }
    }
    bump(); push();
  }
  // En partie, l'organisateur peut retirer un joueur parti, ou absent depuis plus de 2 minutes.
  const GRACE = 120000;
  const removable = p => !inGame() || p.left || (!p.connected && p.offAt && Date.now() - p.offAt >= GRACE);
  function kick(id){
    const p = byId(id); if (!p || !removable(p)) return;
    clearTimeout(p.lostT); clearTimeout(p.graceT);
    if (p.conn){ sendTo(p.conn, {t:'refused', why:'L\'organisateur t\'a retiré de la partie.', ta:''}); conns.delete(p.conn.id) }
    if (!inGame()){ S.players = S.players.filter(x => x !== p); news('kick', p); push(); return }
    p.left = true; p.connected = false; p.conn = null;
    if (p.alive) out(p, 'a été retiré de la partie'); else { news('kick', p); push() }
  }
  function endGame(){
    if (S.phase === 'lobby' || S.phase === 'end') return;
    timer(0);
    S.players = S.players.filter(p => p.connected);
    S.players.forEach(p => { p.alive = true; p.role = null; p.seen = false });
    S.elim = null; S.guess = null; S.votes = {}; S.phase = 'lobby'; bump(); push();
  }
  /* Bouton « Terminer la partie » (ou HOME) : ferme le salon pour tout le monde. */
  function closeAll(){
    if (closed) return;
    closed = true; timer(0);
    for (const p of S.players){ clearTimeout(p.lostT); clearTimeout(p.graceT); if (p.connected && p.conn) sendTo(p.conn, {t:'closed'}) }
    store.del('kallan-host'); Presence.dismissAll(); Presence.closePanel();
    try { speechSynthesis.cancel() } catch(e){}
    try { if (musicBus) musicBus.gain.value = 0 } catch(e){}
    render();
  }
  function openPlayers(){
    const inGame = S.phase !== 'lobby' && S.phase !== 'end';
    Presence.openPanel({
      note: inGame ? 'Partie en cours : un joueur déconnecté garde son rôle et son mot, et retrouve sa place en revenant. Il ne bloque ni les indices (30 s pour son tour) ni le vote. Après 2 minutes d\'absence, vous pouvez le retirer : il est éliminé et son rôle est révélé.'
        : 'Le salon reste ouvert : les joueurs arrivent quand ils veulent.',
      players: () => S.players.map(p => ({id:p.id, name:p.name, av:p.av, color:p.color, status: p.left ? 'left' : p.connected ? 'on' : 'off', since:p.offAt,
        info: inGame ? (p.alive ? 'en jeu' : 'éliminé') : 'dans le salon'})),
      canKick: r => { const p = byId(r.id); return !!p && removable(p) },
      onKick: kick,
      onNudge: id => { const p = byId(id); if (p && p.conn) sendTo(p.conn, {t:'nudge'}) },
      actions: inGame ? [{label:'↩ Arrêter et revenir au salon', confirm:'Vraiment revenir au salon ?', cls:'danger', run:endGame}] : []
    });
  }
  /* --- Messages des téléphones (chiffrés après la poignée de main) --- */
  function sendTo(c, obj){
    c.chain = (c.chain || Promise.resolve()).then(async () => {
      const k = await c.keyP;
      c.send(k ? await seal(k, obj) : obj);
    }).catch(() => {});
  }
  function onRaw(c, m){
    if (m === '__ping'){ if (!conns.has(c.id)) c.send({t:'who'}); return }
    if (!m || typeof m !== 'object') return;
    if (m.x){
      c.rchain = (c.rchain || Promise.resolve()).then(async () => {
        const k = c.keyP && await c.keyP;
        if (!k){ c.send({t:'who'}); return }
        let d; try { d = await unseal(k, m.x) } catch(e){ c.send({t:'who'}); return }
        onMsg(c, d);
      });
      return;
    }
    if (m.t === 'join'){
      // Mode ?local : chiffrement propre au jeu. Avec canal.js, le téléphone n'envoie pas de clé : déjà chiffré de bout en bout.
      c.keyP = m.pub ? deriveKey(hostKP, m.pub) : null;
      c.chain = null;
      if (m.pub) c.send({t:'hello', pub:hostPub});
      onMsg(c, m); return;
    }
    if (c.keyP) return;             // une fois chiffré, on refuse le texte en clair
    onMsg(c, m);
  }
  function onMsg(c, m){
    if (closed){ sendTo(c, {t:'closed'}); return }          // salon fermé par l'organisateur
    if (m.t === 'join'){
      const name = String(m.name||'').trim().slice(0,14);
      let p = byId(String(m.id||'')), ev = null;
      if (!p){
        if (S.phase !== 'lobby' && S.phase !== 'end'){
          // Arrivée tardive : le téléphone patiente et entre tout seul dans le salon de la prochaine partie.
          sendTo(c, {t:'refused', wait:true, why:'Une partie est en cours. Tu entreras automatiquement dans le salon de la prochaine partie.', ta:'விளையாட்டு நடக்கிறது. அடுத்த விளையாட்டில் தானாகச் சேர்வீர்கள்.'});
          const wid = String(m.id || '');
          if (wid && !waiters.has(wid)){ waiters.add(wid); Presence.event('wait', name || 'Un joueur') }
          return;
        }
        if (S.players.length >= MAX_PLAYERS){ sendTo(c, {t:'refused', why:`La partie est pleine (${MAX_PLAYERS} joueurs maximum).`, ta:`இடம் இல்லை (அதிகபட்சம் ${MAX_PLAYERS} பேர்).`}); return }
        const usedC = S.players.map(x => x.color);
        p = {id:String(m.id||uid()), color:COLORS.find(x => !usedC.includes(x)) || COLORS[S.players.length % COLORS.length], alive:true, score:0, gain:0};
        S.players.push(p); SFX.join(); ev = 'join';
      } else if (!p.connected && (p.lostShown || p.left)) ev = 'back';
      const usedA = S.players.filter(x => x !== p).map(x => x.av);
      let av = AVATARS.find(a => a.e === m.av && !usedA.includes(a.e));
      if (!av) av = AVATARS.find(a => a.e === p.av) || AVATARS.find(a => !usedA.includes(a.e)) || AVATARS[0];
      p.av = av.e; p.name = name || av.fr;
      if (p.conn && p.conn !== c) conns.delete(p.conn.id);
      clearTimeout(p.lostT); clearTimeout(p.graceT); p.lostShown = false; p.left = false; p.offAt = 0;
      p.connected = true; p.conn = c; conns.set(c.id, p.id);
      if (ev) news(ev, p);
      push(); return;
    }
    const p = byId(conns.get(c.id)); if (!p){ c.send({t:'who'}); return }
    act(p, m);
  }
  function onClose(c){
    const p = byId(conns.get(c.id)); conns.delete(c.id);
    if (p && p.conn === c){
      // Déconnexion temporaire : le joueur garde sa place (salon compris), son rôle et son mot.
      p.connected = false; p.offAt = Date.now();
      clearTimeout(p.lostT);
      p.lostT = setTimeout(() => { if (!p.connected && !p.left && S.players.includes(p)){ p.lostShown = true; news('lost', p) } }, 4000);
      clearTimeout(p.graceT);
      if (inGame()) p.graceT = setTimeout(() => { if (!p.connected && !p.left && S.players.includes(p) && inGame()){ Presence.event('absent', p.name); Presence.refresh() } }, GRACE + 100);
      // C'était son tour d'indice : il ne lui reste que 30 secondes.
      if (S.phase === 'clues' && S.order[S.turn] === p.id && S.end){ S.end = Math.min(S.end, Date.now() + secs(ABSENT_TURN)); S.total = Math.min(S.total, secs(ABSENT_TURN)) }
      if (S.phase === 'reveal' && S.players.every(x => x.seen || !x.connected)) startClues(); else push();
    }
  }

  /* Liste des joueurs en format compact (environ 3 fois plus léger) : [id, nom, avatar, couleur, drapeaux, score, gain, rôle].
     Drapeaux : 1 en jeu, 2 connecté, 4 a quitté, 8 a vu son mot, 16 a voté, 32 gagnant. Le téléphone la redéplie (déplier()). */
  function pubPlayers(){
    const showAll = S.phase === 'end';
    return S.players.map(p => [p.id, p.name, p.av, p.color,
      (p.alive ? 1 : 0) | (p.connected ? 2 : 0) | (p.left ? 4 : 0) | (p.seen ? 8 : 0) | (S.votes[p.id] && S.phase === 'vote' ? 16 : 0) | (p.won ? 32 : 0),
      p.score || 0, p.gain || 0, showAll || (p.role && !p.alive) ? p.role : null]);
  }
  /* Envoi de l'état aux téléphones, allégé (au-delà de 15-20 joueurs, l'ancien envoi saturait les relais) :
     - les changements rapprochés (votes, arrivées…) sont regroupés en un seul envoi toutes les 80 ms au plus ;
     - la partie commune (ce que la télé affiche aussi) part UNE fois pour tous, chiffrée avec la clé de diffusion
       de canal.js ; chaque téléphone ne reçoit à part que sa petite partie secrète (son mot, son vote).
     Les deux parties portent le même numéro (pn) : le téléphone n'affiche que des paires complètes.
     pn part de l'heure : après un rechargement de la télé, les numéros restent croissants. */
  let saveT, pn = Date.now(), flushT = null, lastFlush = null;
  const fullAsked = new Map();       // dernière demande d'état complet par joueur (limite de fréquence)
  function pubState(){
    const ch = chef();
    return {seq:S.seq, phase:S.phase, round:S.round, set:S.set, n:online().length, pl:pubPlayers(), chef:ch && ch.id,
      order:S.order, turn:S.turn, cands:S.cands, tie:S.tie, noVote:!!S.noVote, none:S.none || null, elim:S.elim, winner:S.winner,
      votes: S.phase === 'elim' || S.phase === 'none' ? S.lastVotes : null, nVotes:Object.keys(S.votes).length, left:S.end ? S.end - Date.now() : 0, total:S.total,
      guess: S.guess && {ok:S.guess.ok, w:S.guess.w}, valid:validity(S.set, online().length), custom:custom.length,
      themeInfo: S.phase !== 'lobby' && S.pair ? S.pair.themeInfo : null,
      pair: S.phase === 'end' ? S.pair : null};
  }
  function privState(p){
    const mine = p.role === 'good' ? S.pair && S.pair.civ : p.role === 'under' ? S.pair && S.pair.und : null;
    return {me:p.id, word: S.phase === 'lobby' ? null : mine, white: S.phase !== 'lobby' && p.role === 'white', myVote:S.votes[p.id] || null,
      opts: S.phase === 'guess' && S.elim.id === p.id ? S.opts : null};
  }
  function flush(){
    flushT = null;
    if (closed) return;
    pn++;
    const base = {t:'state', pn, ...pubState()}, priv = new Map();
    for (const p of S.players) if (p.connected && p.conn) priv.set(p.id, privState(p));
    lastFlush = {base, priv};
    const diffusion = net && typeof net.diffuser === 'function';
    if (diffusion) net.diffuser(base);
    for (const p of S.players){
      const v = priv.get(p.id); if (!v) continue;
      sendTo(p.conn, diffusion ? {t:'me', pn, ...v} : {...base, ...v});   // mode ?local : état complet, comme avant
    }
  }
  // Un téléphone qui ne reçoit plus la partie commune redemande l'état complet (au plus une fois toutes les 2 s).
  function sendFull(p){
    if (!p || !p.conn || closed) return;
    const t = Date.now(); if (t - (fullAsked.get(p.id) || 0) < 2000) return; fullAsked.set(p.id, t);
    const v = lastFlush && lastFlush.priv.get(p.id);
    if (v) sendTo(p.conn, {...lastFlush.base, ...v}); else if (!flushT) flushT = setTimeout(flush, 80);
  }
  function push(){
    if (!flushT) flushT = setTimeout(flush, 80);
    render(); Presence.refresh();
    clearTimeout(saveT); saveT = setTimeout(persist, 300);
  }

  /* --- Affichage TV --- */
  function phaseBar(){
    const ph = S.phase === 'guess' || S.phase === 'guessres' || S.phase === 'none' ? 'elim' : S.phase, idx = PHASES.findIndex(x => x[0] === ph);
    return `<div class="phases">${PHASES.map((x,i) => `<span class="${i === idx ? 'on' : i < idx ? 'done' : ''}">${x[1]} ${x[2]}</span>`).join('')}</div>`;
  }
  function render(){
    if (closed){ document.querySelectorAll('.rain').forEach(r => r.remove()); Presence.endedScreen($app, true, () => { location.href = location.pathname + (LOCAL ? '?local' : '') + (FAST ? (LOCAL ? '&' : '?') + 'fast' : '') }); return }
    Presence.dock({busy: () => S.players.length > 0, onEnd: closeAll, lobby: S.phase === 'lobby' || S.phase === 'end'});
    MODEFR = S.set.lang === 'fr'; document.body.classList.toggle('mode-fr', MODEFR);
    const key = S.phase + '|' + S.seq;
    const still = key === lastKey; lastKey = key;
    if (!still && S.phase !== 'elim') document.querySelectorAll('.rain').forEach(r => r.remove());
    const ch = chef(), ti = S.pair && S.phase !== 'lobby' ? S.pair.themeInfo : null;
    const pls = (list, extra) => `<div class="pls">${list.map(p => avatar(p, [!p.alive ? 'dead' : '', !p.connected ? 'off' : '', extra ? extra(p) : ''].join(' '))).join('')}</div>`;
    const inGame = S.phase !== 'lobby' && S.phase !== 'end';
    const info = inGame ? `<span class="chip">${ti.e} ${esc(ti.fr)}</span><span class="chip">${bi('Tour ' + S.round, 'சுற்று ' + S.round)}</span><span class="chip">👥 ${alive().length}</span>` : '';
    const ctrls = `<div class="ctrls"><button class="toggle" data-a="voice" title="Voix du conteur">${voiceOn ? '🗣️' : '🤐'}</button><button class="toggle" data-a="music" title="Musique">${MUSIC.on ? '🎵' : '🔇'}</button><input type="range" min="0" max="1" step="0.05" value="${master ? master.gain.value : (store.get('kallan-vol') ?? .8)}" id="vol" aria-label="Volume">${document.fullscreenEnabled ? `<button class="toggle" data-a="fs" title="Plein écran">⛶</button>` : ''}<button class="toggle pr-open" data-a="players" title="Joueurs : connectés, déconnectés, partis">👥 ${S.players.filter(p => p.connected).length}</button></div>`;
    const head = `<header>${logo()}${inGame ? phaseBar() : ''}<div class="hinfo">${info}${ctrls}${netErr ? `<span class="err">${netErr}</span>` : ''}</div></header>`;
    let body = '';
    onSecond = s => { if (s <= 5 && s > 0) SFX.tick(); else if (S.phase === 'talk' && s % 2 === 0) SFX.heart() };

    if (S.phase === 'lobby'){
      sky('lobby'); MUSIC.set('lobby');
      const qr = qrcode(0,'M'); qr.addData(joinUrl()); qr.make();
      const n = online().length, nOff = S.players.length - n;
      body = `<div class="gofloat"><button class="gold" data-a="start" ${validity(S.set, n).ok ? '' : 'disabled'}>▶ Démarrer la partie · ${n} 👥</button></div><div class="lobby3">
        <div class="col">
          <div class="joinbox enter"><div class="qr">${qr.createSvgTag({cellSize:4, margin:0, scalable:true})}</div>
            <div><div class="how">${bi('Scannez pour jouer', 'விளையாட ஸ்கேன் செய்யுங்கள்')}</div><div class="code">${netOk || LOCAL ? code : '····'}</div><div class="url">${esc(joinUrl().split('#')[0])}</div></div></div>
          <div class="panel"><h3 style="margin-bottom:12px">${bi(`Joueurs connectés : ${n}`, `இணைந்தவர்கள்: ${n}`)}${nOff ? ` <span class="dim" style="font-size:.7em">· ${nOff} en reconnexion 📶</span>` : ''}</h3>
            ${S.players.length ? `<div class="pls ${S.players.length > 16 ? 'many' : ''}">${S.players.map(p => `<div style="position:relative">${p === ch ? '<span class="chef">👑</span>' : ''}${avatar(p, 'enter' + (p.connected ? '' : ' off'))}</div>`).join('')}</div>`
                : `<p class="dim">${bi('En attente des joueurs…', 'விளையாட்டாளர்களுக்காக காத்திருக்கிறோம்…')}</p>`}
          </div>
        </div>
        ${configHTML(S.set, n, custom.length, true, hist.length ? `<div class="panel"><h3 style="margin-bottom:8px">🕘 ${bi('Dernières parties', 'கடைசி விளையாட்டுகள்')}</h3><div class="hist">${hist.slice(0,3).map(h => `<div>${h.th.e} <b>${esc(h.civ)}</b> / ${esc(h.und)} · ${h.w === 'good' ? '😇' : h.w === 'white' ? '👻' : '🕵️'}<span class="when">${new Date(h.d).toLocaleDateString('fr-FR', {day:'numeric', month:'short'})} ${new Date(h.d).toLocaleTimeString('fr-FR', {hour:'2-digit', minute:'2-digit'})}</span></div>`).join('')}</div></div>` : '')}
      </div>`;
    }
    else if (S.phase === 'reveal'){
      sky('night'); MUSIC.set('night');
      const nSeen = S.players.filter(p => p.seen).length;
      body = `<main><div class="big enter">🌙 ${bi('La nuit tombe…', 'இரவு வந்துவிட்டது…')}</div>
        <div class="big enter" style="font-size:clamp(22px,2.4vw,40px)">${bi('Regardez votre mot en secret sur votre téléphone', 'உங்கள் சொல்லை போனில் ரகசியமாகப் பாருங்கள்')}</div>
        ${pls(S.players, p => p.seen ? 'ok' : 'float')}
        <div class="chip" style="font-size:24px">${bi(`${nSeen} / ${S.players.length} ont compris`, `${nSeen} / ${S.players.length} பேர் புரிந்தனர்`)} ✓</div>
        <div class="btns"><button class="ghost" data-a="next">⏭ ${bi('Tout le monde a vu', 'எல்லோரும் பார்த்தார்கள்')}</button></div></main>`;
    }
    else if (S.phase === 'clues'){
      sky('day'); MUSIC.set('day');
      const cur = byId(S.order[S.turn]), nxt = byId(S.order[S.turn+1]);
      body = `<main><div class="big enter">☀️ ${bi('Donnez un indice !', 'ஒரு குறிப்பு சொல்லுங்கள்!')}</div>
        <div class="spot">${cur ? avatar(cur, 'now enter') : ''}${ring('clamp(150px,15vw,240px)')}</div>
        <div class="big enter" style="font-size:clamp(22px,2.2vw,36px)">${bi(`À ${esc(cur ? cur.name : '')} de parler`, `${esc(cur ? cur.name : '')} பேசும் முறை`)}</div>
        <div class="order">${S.order.map((id,i) => { const p = byId(id); return avatar(p, i < S.turn ? 'done' : i === S.turn ? 'ok' : '') }).join('')}</div>
        ${nxt ? `<p class="dim">${bi(`Ensuite : ${esc(nxt.name)}`, `அடுத்து: ${esc(nxt.name)}`)}</p>` : ''}
        <div class="btns"><button class="ghost" data-a="next">⏭ ${bi('Passer ce joueur', 'இவரைத் தவிர்')}</button></div></main>`;
    }
    else if (S.phase === 'talk'){
      sky('day'); MUSIC.set('tense');
      body = `<main><div class="big enter">🗣️ ${bi('Discutez et trouvez l\'imposteur !', 'விவாதித்து கள்ளனைக் கண்டுபிடியுங்கள்!')}</div>
        ${ring('clamp(180px,20vw,320px)', 'heart')}
        ${pls(alive())}
        <div class="btns"><button class="ghost" data-a="more">➕ 30 s</button><button class="gold" data-a="next">🗳️ ${bi('Voter maintenant', 'இப்போதே வாக்களி')}</button></div></main>`;
    }
    else if (S.phase === 'vote'){
      sky('dusk'); MUSIC.set('tense');
      const voters = alive(), nv = Object.keys(S.votes).length;
      body = `<main><div class="big enter">🗳️ ${S.tie && S.noVote ? bi('Personne n\'a voté ! On revote', 'யாரும் வாக்களிக்கவில்லை! மீண்டும் வாக்களியுங்கள்') : S.tie ? bi('Égalité ! On revote', 'சமநிலை! மீண்டும் வாக்களியுங்கள்') : bi('Votez sur votre téléphone !', 'உங்கள் போனில் வாக்களியுங்கள்!')}</div>
        <div class="spot"><div class="ballot">🗳️</div>${ring('clamp(150px,15vw,240px)')}<div><div class="vcount">${nv} / ${voters.length}</div><div class="dim">${bi('votes reçus', 'வாக்குகள்')}</div></div></div>
        ${S.tie && !S.noVote ? `<div class="pls">${S.cands.map(id => avatar(byId(id), 'now')).join('')}</div>` : ''}
        ${pls(voters, p => S.votes[p.id] ? 'ok' : '')}
        <p class="dim">${bi('Les votes restent secrets jusqu\'au dépouillement', 'எண்ணும் வரை வாக்குகள் ரகசியம்')}</p>
        <div class="btns"><button class="ghost" data-a="next">⏭ ${bi('Dépouiller', 'எண்ணு')}</button></div></main>`;
    }
    else if (S.phase === 'elim'){
      sky('dusk'); MUSIC.set('night');
      const p = byId(S.elim.id), r = ROLES[S.elim.role];
      const cnt = {}; for (const v in S.lastVotes) (cnt[S.lastVotes[v]] = cnt[S.lastVotes[v]] || []).push(v);
      const cols = Object.keys(cnt).sort((a,b) => cnt[b].length - cnt[a].length);
      body = `<div class="veil"></div><main><div class="spot" style="align-items:center">
        <div class="seq1" style="display:flex;flex-direction:column;gap:14px;align-items:center"><div class="tally">${cols.map(id => { const t = byId(id); return `<div class="col"><div class="voters">${cnt[id].map((v,i) => { const x = byId(v); return `<div class="av" style="--c:${x.color};animation-delay:${.8+i*.25}s">${x.av}</div>` }).join('')}</div><span class="n">${cnt[id].length}</span>${avatar(t)}</div>` }).join('') || `<p class="dim">${bi('Personne n\'a voté…', 'யாரும் வாக்களிக்கவில்லை…')}</p>`}</div>
</div>
        <div style="display:flex;flex-direction:column;gap:16px;align-items:center"><div class="big enter" style="font-size:clamp(26px,2.6vw,46px)">${bi(esc(p.name) + ' est éliminé !', esc(p.name) + ' வெளியே!')}</div>
        <div class="reveal"><div class="rcard"><div class="front">${p.av}</div><div class="backf"><span class="e">${r.e}</span><span class="r">${r.fr}</span><span class="ta">${r.ta}</span></div></div></div>
        <div class="stamp ${S.elim.role === 'good' ? '' : 'good'}">${S.elim.role === 'good' ? bi('Oups, un civil !', 'அச்சச்சோ, நல்லவர்!') : S.elim.role === 'white' ? bi('Démasqué !', 'பிடிபட்டார்!') : bi('Bien joué !', 'சபாஷ்!')}</div></div></div></main>`;
      if (!still){ const role = S.elim.role; setTimeout(() => { if (S.phase === 'elim') rain(role === 'good' ? ['😢','💧','😭'] : role === 'white' ? ['👻','🫥','🤍'] : ['🕵️','🔍','🎭'], 40) }, 3000) }
    }
    else if (S.phase === 'none'){
      // Égalité après le revote, ou aucun vote : personne n'est éliminé (pas de tirage au sort).
      sky('dusk'); MUSIC.set('night');
      const cnt = {}; for (const v in S.lastVotes) if (byId(v) && byId(S.lastVotes[v])) (cnt[S.lastVotes[v]] = cnt[S.lastVotes[v]] || []).push(v);
      const cols = Object.keys(cnt).sort((a,b) => cnt[b].length - cnt[a].length), tie = !!(S.none && S.none.kind === 'tie');
      body = `<main><div class="big enter">⚖️ ${tie ? bi('Encore égalité !', 'மீண்டும் சமநிலை!') : bi('Personne n\'a voté', 'யாரும் வாக்களிக்கவில்லை')}</div>
        ${cols.length ? `<div class="tally">${cols.map(id => { const t = byId(id); return `<div class="col"><div class="voters">${cnt[id].map((v,i) => { const x = byId(v); return `<div class="av" style="--c:${x.color};animation-delay:${.3+i*.15}s">${x.av}</div>` }).join('')}</div><span class="n">${cnt[id].length}</span>${avatar(t)}</div>` }).join('')}</div>` : ''}
        <div class="big enter" style="font-size:clamp(26px,2.6vw,46px)">🤝 ${bi('Personne n\'est éliminé', 'யாரும் வெளியேறவில்லை')}</div>
        <p class="dim" style="font-size:clamp(18px,1.6vw,28px)">${bi('Nouveau tour d\'indices…', 'புதிய சுற்று குறிப்புகள்…')}</p>
        <div class="btns"><button class="ghost" data-a="next">⏭ ${bi('Continuer', 'தொடர்')}</button></div></main>`;
    }
    else if (S.phase === 'guess' || S.phase === 'guessres'){
      sky('night'); MUSIC.set('night');
      const p = byId(S.elim.id);
      body = `<main><div class="big enter">👻 ${bi('Dernière chance pour Mister White !', 'மிஸ்டர் வைட்டுக்கு கடைசி வாய்ப்பு!')}</div>
        <div class="spot">${avatar(p, S.phase === 'guess' ? 'now' : '')}${S.phase === 'guess' ? ring('clamp(140px,13vw,210px)') : ''}</div>
        ${S.phase === 'guess' ? `<div class="big float" style="font-size:clamp(22px,2.2vw,36px)">${bi('Il choisit le mot des civils sur son téléphone…', 'நல்லவர்களின் சொல்லை போனில் தேர்ந்தெடுக்கிறார்…')}</div>`
          : `${S.guess.w ? `<div class="words">${wordCard(S.guess.w, S.guess.ok ? '✅' : '❌')}</div>` : `<p class="dim">${bi('Pas de réponse', 'பதில் இல்லை')}</p>`}
             <div class="stamp ${S.guess.ok ? 'good' : ''}" style="animation-delay:.3s">${S.guess.ok ? bi('Trouvé !', 'கண்டுபிடித்தார்!') : bi('Raté ! La partie continue', 'தவறு! விளையாட்டு தொடர்கிறது')}</div>`}</main>`;
    }
    else if (S.phase === 'end'){
      sky('win'); MUSIC.set('win');
      const t = S.winner === 'good' ? ['😇 Les civils ont gagné !', 'நல்லவர்கள் வெற்றி!'] : S.winner === 'white' ? ['👻 Mister White a gagné !', 'மிஸ்டர் வைட் வெற்றி!'] : ['🕵️ Les imposteurs ont gagné !', 'கள்ளர்கள் வெற்றி!'];
      const who = role => S.players.filter(p => p.role === role).map(p => p.av).join(' ');
      const ranked = S.players.slice().sort((a,b) => (b.score||0) - (a.score||0));
      body = `<main><div class="big enter">${bi(t[0], t[1])}</div>
        <div class="winners">${S.players.filter(p => p.won).map(p => avatar(p)).join('')}</div>
        <div class="words">${wordCard(S.pair.civ, '😇 ' + who('good'))}${who('under') ? wordCard(S.pair.und, '🕵️ ' + who('under')) : ''}${who('white') ? `<div class="word enter"><span class="e">👻</span><span class="fr">Mister White</span><span class="ta">மிஸ்டர் வைட்</span><span class="who">${who('white')}</span></div>` : ''}</div>
        <div class="allroles">${S.players.map((p,i) => `<span class="rr ${p.won ? 'w' : ''}" style="animation-delay:${.6+i*.12}s"><span class="av" style="--c:${p.color}">${p.av}</span>${esc(p.name)} ${ROLES[p.role] ? ROLES[p.role].e : ''}</span>`).join('')}</div>
        <div class="board">${ranked.slice(0,8).map(p => `<div class="row ${p.won ? 'win' : ''}"><div class="av" style="--c:${p.color}">${p.av}</div>${esc(p.name)}<span class="pts">⭐ ${p.score||0} <span class="plus">${p.gain ? '+' + p.gain : ''}</span></span></div>`).join('')}</div>
        <div class="btns"><button class="gold" data-a="again">🔁 ${bi('Rejouer', 'மீண்டும் விளையாடு')}</button><button class="ghost" data-a="settings">⚙️ ${bi('Changer les réglages', 'அமைப்புகளை மாற்று')}</button></div></main>`;
    }
    const tap = needTap && (!actx || actx.state !== 'running') ? `<button class="gold snd" data-a="sound">🔊 ${bi('Touchez pour activer le son', 'ஒலிக்கு தொடுங்கள்')}</button>` : '';
    const intro = firstRender && !saved ? `<div class="intro"><div style="display:flex;flex-direction:column;align-items:center;gap:10px"><span class="masks">🎭</span>${logo()}<p class="sub" style="font-size:clamp(20px,2vw,32px);font-weight:700">${bi('Qui est l\'imposteur ?', 'யார் அந்த கள்ளன்?')}</p></div></div>` : '';
    firstRender = false;
    $app.innerHTML = `<div class="screen tv ${still ? 'still' : ''}">${head}${body}</div>${tap}${intro}${modal ? modal() : ''}`;
    setTimer(S.end ? S.end - Date.now() : 0, S.total);
    const vol = $app.querySelector('#vol'); if (vol) vol.oninput = () => { audio(); setVolume(+vol.value) };
  }

  /* Éditeur de mots personnalisés (stockés sur cet appareil) */
  const customModal = () => `<div class="modal"><div class="panel">
    <h2>✏️ ${bi('Mes mots', 'என் சொற்கள்')}</h2>
    <p class="dim" style="margin:6px 0">${bi('Ajoutez deux mots proches. Le tamoul et la prononciation sont facultatifs. Ils sont gardés sur cet appareil.', 'இரண்டு நெருக்கமான சொற்களைச் சேர்க்கவும்.')}</p>
    <form id="cwf"><div class="cw">
      <input name="fa" placeholder="Mot 1 (français)" required maxlength="30"><input name="ta" placeholder="தமிழ் 1" maxlength="30"><input name="ra" placeholder="Prononciation 1" maxlength="30"><input name="ea" placeholder="Emoji 1" maxlength="8">
      <input name="fb" placeholder="Mot 2 (français)" required maxlength="30"><input name="tb" placeholder="தமிழ் 2" maxlength="30"><input name="rb" placeholder="Prononciation 2" maxlength="30"><input name="eb" placeholder="Emoji 2" maxlength="8">
    </div><label style="display:flex;gap:8px;align-items:center;margin:6px 0"><input type="checkbox" name="hard" style="width:auto"> ${bi('Paire difficile (mots très proches)', 'கடினமான ஜோடி')}</label>
    <div class="btns" style="justify-content:flex-start"><button class="gold" type="submit">➕ ${bi('Ajouter', 'சேர்')}</button><button class="ghost" type="button" data-a="closecw">✖ ${bi('Fermer', 'மூடு')}</button></div></form>
    <div class="cwlist">${custom.map((l,i) => { const p = parsePair(l); return `<div>${p.hard ? '🔥' : ''} ${p.a.e} ${esc(p.a.fr)} <span class="dim">${esc(p.a.ta)}</span> / ${p.b.e} ${esc(p.b.fr)} <span class="dim">${esc(p.b.ta)}</span><button class="ghost" data-a="delcw" data-v="${i}">🗑️</button></div>` }).join('') || `<p class="dim">${bi('Aucun mot pour l\'instant.', 'இன்னும் சொற்கள் இல்லை.')}</p>`}</div>
  </div></div>`;
  $app.addEventListener('submit', e => {
    if (e.target.id !== 'cwf') return; e.preventDefault();
    const f = new FormData(e.target), cl = s => String(f.get(s)||'').replace(/[|\/]/g,' ').trim();
    if (!cl('fa') || !cl('fb')) return;
    custom.push((f.get('hard') ? '!' : '') + `${cl('fa')}|${cl('ta')}|${cl('ra')}|${cl('ea') || '❓'} / ${cl('fb')}|${cl('tb')}|${cl('rb')}|${cl('eb') || '❓'}`);
    store.set('kallan-custom', JSON.stringify(custom)); SFX.join(); push();
  });
  $app.addEventListener('click', e => {
    const b = e.target.closest('[data-a]'); if (!b || !$app.querySelector('.tv')) return;
    audio();
    const a = b.dataset.a;
    if (a === 'voice'){ voiceOn = !voiceOn; store.set('kallan-voice', voiceOn ? '1' : '0'); if (!voiceOn) try { speechSynthesis.cancel() } catch(e){}; render(); return }
    if (a === 'music'){ MUSIC.toggle(); render(); return }
    if (a === 'sound'){ render(); return }
    if (a === 'fs'){ const d = document.documentElement; (document.fullscreenElement ? document.exitFullscreen() : d.requestFullscreen().then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => {}))).catch(() => {}); return }
    if (a === 'rules'){ showRules(() => { lastKey = ''; render() }); return }
    if (a === 'players'){ openPlayers(); return }
    if (a === 'custom'){ modal = customModal; render(); return }
    if (a === 'closecw'){ modal = null; render(); return }
    if (a === 'delcw'){ custom.splice(+b.dataset.v, 1); store.set('kallan-custom', JSON.stringify(custom)); if (!custom.length) S.set.themes = S.set.themes.filter(x => x !== 'perso'); if (!S.set.themes.length) S.set.themes = ['maison']; push(); return }
    act(null, {t:a, k:b.dataset.k, v: b.dataset.v, s:S.seq});
  });
  function openNet(){
    net = makeHost(code, onRaw, onClose,
      () => { netOk = true; netErr = ''; render() },
      () => { netErr = 'Connexion perdue, nouvelle tentative…'; netOk = false; render() },
      reprise);
  }
  openNet(); render();
  if (S.end && Date.now() >= S.end){ S.end = 0; setTimeout(onTimeout, 500) }
  // Garde l'écran allumé (utile quand un téléphone diffuse la partie sur la télé)
  const keepAwake = () => { try { navigator.wakeLock && navigator.wakeLock.request('screen').catch(() => {}) } catch(e){} };
  keepAwake(); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') keepAwake() });
  window.__kallanHost = () => S;     // pour les tests
}

/* Panneau de réglages (TV et téléphone du chef) */
function configHTML(st, n, nCustom, tv, after = ''){   // after : bloc ajouté sous les thèmes (télé : dernières parties)
  const v = validity(st, n), themes = [...allThemes(nCustom ? [''] : []).map(t => ({id:t.id, e:t.e, fr:t.fr, ta:t.ta})), MIX];
  const seg = (k, opts) => `<div class="seg">${opts.map(([val, label]) => `<button data-a="set" data-k="${k}" data-v="${val}" class="${String(st[k]) === String(val) ? 'on' : ''}">${label}</button>`).join('')}</div>`;
  const tlabel = v => v < 60 || v % 60 ? v + ' s' : v/60 + ' min';
  const step = k => `<div class="step"><span class="lab"><span class="e">${ROLES[k].e}</span>${bi(ROLES[k].fr, ROLES[k].ta)}</span><span class="ctl"><button data-a="set" data-k="${k}" data-v="-1" aria-label="moins">−</button><b>${v[k]}</b><button data-a="set" data-k="${k}" data-v="1" aria-label="plus">+</button></span></div>`;
  const themesBlock = `<div class="panel cfg">
      <h3>🌐 Langue de la partie</h3>
      ${seg('lang', [['bi', '🗣️ Bilingue français-tamoul'], ['fr', '🇫🇷 Français uniquement']])}
      <h3>🎨 ${bi('Thèmes (un ou plusieurs)', 'தலைப்புகள்')}</h3>
      <div class="themes">${themes.map(t => { const on = !st.surprise && st.themes.includes(t.id); return `<button class="theme ${on ? 'on' : ''}" data-a="set" data-k="theme" data-v="${t.id}">${on ? '<span class="chk">✔</span>' : ''}<span class="e">${t.e}</span>${esc(t.fr)}<span class="ta">${esc(t.ta)}</span></button>` }).join('')}
        <button class="theme sur ${st.surprise ? 'on' : ''}" data-a="set" data-k="surprise" data-v="1"><span class="e">🎁</span>Surprise<span class="ta">ஆச்சரியம்</span></button></div>
      ${tv ? `<button class="ghost" data-a="custom" style="align-self:flex-start;min-height:40px;font-size:16px">✏️ ${bi('Ajouter mes mots', 'என் சொற்களைச் சேர்')}</button>` : ''}
      <h3>🎯 ${bi('Difficulté', 'கடினம்')}</h3>
      ${seg('diff', Object.entries(DIFFS).map(([k,[fr,ta,e]]) => [k, `${e} ${bi(fr, ta)}`]))}
      <p class="dim" style="font-size:14px">${st.diff === 'facile' ? bi('Mots très différents', 'மிகவும் வேறுபட்ட சொற்கள்') : st.diff === 'moyen' ? bi('Mots proches', 'நெருக்கமான சொற்கள்') : bi('Mots presque pareils', 'கிட்டத்தட்ட ஒரே சொற்கள்')}</p>
    </div>`;
  const rolesBlock = `<div class="panel cfg">
      <h3>🎭 ${bi(`Rôles pour ${n} joueur${n > 1 ? 's' : ''}`, `${n} பேருக்கு பாத்திரங்கள்`)}</h3>
      ${seg('auto', [[1, `🤖 ${bi('Auto', 'தானியங்கி')}`], [0, `✋ ${bi('Manuel', 'கைமுறை')}`]])}
      <div class="steps">${step('under')}${step('white')}</div>
      <div class="civ">😇 ${bi(`Civils : ${Math.max(0, v.good)}`, `நல்லவர்கள்: ${Math.max(0, v.good)}`)}</div>
      ${v.ok ? `<div class="okmsg">✅ ${bi('Configuration valide', 'அமைப்பு சரி')}</div>` : `<div class="warn">⚠️ ${bi(v.fr, v.ta)}</div>`}
      <h3>⏱️ ${bi('Chronomètres', 'நேரம்')}</h3>
      <div class="timers">
        <span class="lab">${bi('🎤 Indice', 'குறிப்பு')}</span>${seg('clue', TIMES.clue.map(x => [x, tlabel(x)]))}
        <span class="lab">${bi('🗣️ Débat', 'விவாதம்')}</span>${seg('talk', TIMES.talk.map(x => [x, tlabel(x)]))}
        <span class="lab">${bi('🗳️ Vote', 'வாக்கு')}</span>${seg('vote', TIMES.vote.map(x => [x, tlabel(x)]))}
      </div>
      <h3>🏆 ${bi('Victoire des imposteurs', 'கள்ளர்களின் வெற்றி')}</h3>
      ${seg('win', [['parity', bi('À égalité avec les civils', 'நல்லவர்களுக்குச் சமமாக')], ['last', bi('Quand il reste 1 civil', '1 நல்லவர் மட்டும் மீதி')]])}
      ${seg('wwin', [['solo', bi('👻 trouve le mot : il gagne seul', '👻 தனியாக வெற்றி')], ['team', bi('👻 trouve le mot : les imposteurs gagnent', '👻 கள்ளர்கள் அனைவரும் வெற்றி')]])}
      <div class="btns" style="margin-top:6px;justify-content:flex-start"><button class="gold" data-a="start" ${v.ok ? '' : 'disabled'}>▶ ${bi('Lancer la partie', 'விளையாட்டைத் தொடங்கு')}</button>${tv ? `<button class="ghost" data-a="rules">📖 ${bi('Règles', 'விதிகள்')}</button>` : ''}</div>
      ${tv ? `<p class="dim" style="font-size:14px">${bi('👑 Le premier joueur connecté peut aussi régler depuis son téléphone.', '👑 முதலில் சேர்ந்தவர் தன் போனிலிருந்தும் அமைக்கலாம்.')}</p>` : ''}
    </div>`;
  return tv ? `<div class="col">${themesBlock}${after}</div><div class="col">${rolesBlock}</div>` : `${themesBlock}${rolesBlock}`;
}

/* ================================================================
   ÉCRAN JOUEUR (téléphone)
   ================================================================ */
async function startPlayer(code){
  code = code.toUpperCase();
  PHONE = true; document.body.classList.add('phone');
  if (params.has('fr')){ MODEFR = true; document.body.classList.add('mode-fr') }   // lien du QR code en « Français uniquement »
  const myId = store.get('kallan-id') || uid(); store.set('kallan-id', myId);
  let name = store.get('kallan-name') || '', av = store.get('kallan-av') || '';
  LANG = store.get('kallan-lang') || 'both';
  let send = null, key = null, st = null, status = 'form', err = '', errTa = '', link = null, waitT, toastT, retryT;
  let open = false, peek = false, sel = null, lastKey = '', lastPhase = '', lastSpoken = '';
  const kp = await genKP(), myPub = await pubOf(kp);
  let rchain = Promise.resolve(), wchain = Promise.resolve(), hostPubSeen = null, lastPn = 0;
  // Écran gardé allumé pendant la partie (quand le navigateur le permet) : redemandé au retour sur la page,
  // à chaque état reçu et au premier toucher (certains navigateurs l'exigent).
  let wake = null, wakeAsk = false;
  function keepAwake(){
    if (wake || wakeAsk || status === 'closed' || !('wakeLock' in navigator) || document.visibilityState !== 'visible') return;
    wakeAsk = true;
    navigator.wakeLock.request('screen').then(w => { wake = w; w.addEventListener('release', () => { wake = null }) }).catch(() => {}).finally(() => { wakeAsk = false });
  }
  document.addEventListener('visibilitychange', keepAwake);
  document.addEventListener('pointerdown', keepAwake, {passive:true});

  function toast(t){
    clearTimeout(toastT); document.querySelector('.toast')?.remove();
    const d = document.createElement('div'); d.className = 'toast'; d.innerHTML = t; document.body.append(d);
    toastT = setTimeout(() => d.remove(), 2500);
  }
  const join = () => { if (send) send(E2E ? {t:'join', id:myId, name, av} : {t:'join', id:myId, name, av, pub:myPub}) };
  function connect(){
    if (link) link.end();
    if (status !== 'lost' && status !== 'waiting') status = 'connecting';
    key = null; render();
    clearTimeout(waitT); clearTimeout(retryT);
    waitT = setTimeout(() => {
      if (status === 'waiting'){ if (link) link.end(); link = null; retryT = setTimeout(connect, 8000); return }
      if (!st || status === 'connecting'){ if (link) link.end(); link = null; status = 'error'; err = 'Aucune partie avec le code ' + code + '. Vérifiez le code sur la télé.'; errTa = 'இந்தக் குறியீட்டில் விளையாட்டு இல்லை. டிவியில் பாருங்கள்.'; render() } }, 10000);
    link = makeClient(code, onRaw, s => { send = s; join() },
      () => { if (status === 'in'){ status = 'lost'; render(); clearTimeout(retryT); retryT = setTimeout(connect, 2500) } });
    store.set('kallan-code', code);
  }
  function onRaw(m){
    if (!m) return;
    if (m.t === 'hello'){ if (E2E) return; if (m.pub === hostPubSeen && key) return; hostPubSeen = m.pub; lastPn = 0; rchain = rchain.then(async () => { key = await deriveKey(kp, m.pub) }); return }
    if (m.t === 'who'){ join(); return }
    if (m.x){ rchain = rchain.then(async () => { if (!key) return; try { onMsg(await unseal(key, m.x)) } catch(e){} }); return }
    if (!kp || E2E) onMsg(m);        // canal.js (déjà chiffré de bout en bout), ou appareil sans chiffrement en mode local
  }
  function onMsg(m){
    if (m.t === 'closed'){ try { wake && wake.release() } catch(e){} if (link) link.end(); link = null; send = null; clearTimeout(waitT); clearTimeout(retryT); store.del('kallan-left'); store.del('kallan-code'); status = 'closed'; render(); return }
    if (m.t === 'news'){ if (status === 'in') Presence.toast(m.txt); return }
    if (m.t === 'nudge'){ Presence.nudged(); return }
    if (m.t === 'refused'){
      if (link) link.end(); link = null; clearTimeout(waitT); clearTimeout(retryT);
      err = m.why; errTa = m.ta || '';
      if (m.wait){ status = 'waiting'; render(); retryT = setTimeout(connect, 8000); return }   // on réessaie jusqu'à l'ouverture du salon
      status = 'error'; render(); return
    }
    if ((m.t !== 'state' && m.t !== 'me') || status === 'left' || status === 'closed') return;
    if (!(m.pn > lastPn)) return;        // doublon (deux relais) ou message en retard
    if (m.t === 'me' || m.me === undefined){ part(m); return }   // état en deux parties (commune + secrète)
    applyState(m);
  }
  /* L'état arrive en deux parties de même numéro : la commune (diffusée à tous) et la secrète (pour ce téléphone).
     On n'affiche qu'une paire complète, la plus récente. Partie commune absente depuis 2,5 s : on redemande l'état complet. */
  const parts = {b:new Map(), m:new Map()};
  let partT = 0;
  function part(m){
    const box = m.t === 'me' ? parts.m : parts.b; box.set(m.pn, m);
    let best = 0; for (const k of parts.b.keys()) if (k > best && parts.m.has(k)) best = k;
    if (best){
      const full = {...parts.b.get(best), ...parts.m.get(best), t:'state'};
      for (const bx of [parts.b, parts.m]) for (const k of [...bx.keys()]) if (k <= best) bx.delete(k);
      applyState(full); return;
    }
    for (const bx of [parts.b, parts.m]) while (bx.size > 8) bx.delete(bx.keys().next().value);
    if (parts.m.size && !partT) partT = setTimeout(() => { partT = 0; if (Math.max(0, ...parts.m.keys()) > lastPn) tell('full') }, 2500);
  }
  // Liste des joueurs reçue en format compact (voir pubPlayers côté télé)
  const deplier = pl => pl.map(([id, name, av, color, f, score, gain, role]) => ({id, name, av, color, alive:!!(f & 1), on:!!(f & 2), left:!!(f & 4), seen:!!(f & 8), voted:!!(f & 16), won:!!(f & 32), score, gain, role}));
  function applyState(m){
    if (!(m.pn > lastPn)) return;
    if (Array.isArray(m.pl)){ m = {...m, players:deplier(m.pl)}; delete m.pl }
    if (!Array.isArray(m.players)) return;
    lastPn = m.pn;
    keepAwake();
    clearTimeout(retryT);
    MODEFR = !!(m.set && m.set.lang === 'fr'); document.body.classList.toggle('mode-fr', MODEFR);
    const prev = st; st = m; status = 'in';
    if (!prev || prev.phase !== m.phase){
      if (m.phase === 'reveal'){ open = false; sel = null }
      if (m.phase === 'vote') sel = null;
      if (m.phase === 'clues' || m.phase === 'vote') buzz([80]);
    }
    if (prev && prev.seq !== m.seq) sel = m.phase === 'vote' && prev.phase === 'vote' ? null : sel;
    if (m.phase === 'clues' && m.order[m.turn] === m.me && (!prev || prev.turn !== m.turn || prev.phase !== 'clues')) buzz([200,80,200]);
    if (m.phase === 'elim' && m.elim && m.elim.id === m.me && (!prev || prev.phase !== 'elim')) buzz([400]);
    render();
  }
  const buzz = p => { try { navigator.vibrate && navigator.vibrate(p) } catch(e){} };
  const tell = (t, extra={}) => {
    if (!send) return;
    const msg = {t, s:st && st.seq, ...extra};
    wchain = wchain.then(async () => send(key ? await seal(key, msg) : msg)).catch(() => {});
  };
  /* Consigne vocale : automatique en mode « tamoul à l'oreille », sinon avec le bouton 🔊 */
  function instr(id, auto){
    const ph = PHRASES[id]; if (!ph) return;
    if (auto){ if (LANG !== 'tav' || MODEFR || lastSpoken === id + (st && st.seq)) return; lastSpoken = id + (st && st.seq) }
    if (LANG === 'fr' || MODEFR) speakParts([[ph[0], 'fr']], true); else sayTa(ph[1]);
  }
  const listenBtn = id => `<button class="ghost" data-listen="${id}" style="min-height:44px;font-size:17px">🔊 ${bi('Écouter la consigne', 'அறிவுரையைக் கேள்')}</button>`;

  function myWordCard(){
    const w = st.word;
    const back = st.white
      ? `<span class="lbl">${bi('Tu es', 'நீ தான்')}</span><span class="e">👻</span><span class="fr">Mister White</span><span class="ta">மிஸ்டர் வைட்</span><span class="ro">${bi('Tu n\'as pas de mot : écoute et devine le mot des autres !', 'உனக்கு சொல் இல்லை: கேட்டு மற்றவர்களின் சொல்லைக் கண்டுபிடி!')}</span>
         <span class="say"><button class="big" data-listen="white">🔊 ${bi('Écouter (tout bas)', 'மெதுவாகக் கேள்')}</button></span>`
      : `<span class="lbl">${bi('Ton mot', 'உன் சொல்')}</span><span class="e">${w.e}</span><span class="fr">${esc(w.fr)}</span><span class="ta">${esc(w.ta)}</span><span class="ro rom">« ${esc(w.ro)} »</span>
         <span class="say">${MODEFR ? `<button class="big" data-say="fr">🔊 Écouter</button>` : `<button class="big" data-say="ta">🔊 ${bi('Écouter', 'கேள்')}</button><button data-say="fr">🔈 FR</button>`}</span>`;
    return `<div class="flipcard ${open ? 'open' : ''} ${st.white ? 'white-card' : ''}" role="button" tabindex="0" id="fc"><div class="in">
      <div class="f"><span class="e">🤫</span><span class="t">${bi('Touche pour voir ton mot', 'உன் சொல்லைப் பார்க்க தொடு')}</span><span class="t" style="font-size:18px">${bi('Cache ton écran !', 'திரையை மறை!')}</span></div>
      <div class="b">${back}</div></div></div>`;
  }
  const langPicker = () => `<div class="langs">${[['both','🇫🇷 + தமிழ்','Les deux'],['fr','🇫🇷 Français','Écrit'],['ta','தமிழ்','படிக்க'],['tav','🔊 தமிழ்','கேட்க (à l\'oreille)']].map(([k,l,s]) => `<button data-lang="${k}" class="${LANG === k ? 'on' : ''}">${l}<small>${s}</small></button>`).join('')}</div>`;

  function quit(){
    tell('leave');
    store.set('kallan-left', code);
    { const old = link; setTimeout(() => { if (old) old.end(); if (link === old){ link = null; send = null } }, 500) }   // « Revenir » touché tout de suite : ne pas couper la nouvelle connexion
    clearTimeout(waitT); clearTimeout(retryT); status = 'left'; st = null; render();
  }
  function render(){
    if (status === 'closed'){ sky('lobby'); Presence.endedScreen($app, false); return }
    if (status === 'left'){
      sky('lobby');
      Presence.leftScreen($app, () => { store.del('kallan-left'); status = 'connecting'; connect() });
      return;
    }
    if (status === 'waiting'){ sky('lobby'); Presence.waitScreen($app, 'Partie en cours…', err); return }
    if (status === 'form' || status === 'error'){
      sky('lobby');
      $app.innerHTML = `<div class="screen ph"><div class="top">${logo()}<button class="ghost" data-listen="join" style="min-height:40px;padding:4px 12px">🔊</button></div><main>
        ${status === 'error' ? `<p class="err">${bi(esc(err), esc(errTa))}</p>` : ''}
        <div class="big langhd" style="font-size:24px">🌐 ${bi('Ma langue', 'என் மொழி')}</div>
        ${langPicker()}
        <div class="big" style="font-size:24px">${bi('Choisis ton animal', 'உன் விலங்கைத் தேர்ந்தெடு')}</div>
        <div class="avpick">${AVATARS.map(a => `<button type="button" data-av="${a.e}" class="${av === a.e ? 'on' : ''}" aria-label="${a.fr}">${a.e}</button>`).join('')}</div>
        <input class="name" id="n" maxlength="14" placeholder="${MODEFR ? 'Prénom (facultatif)' : 'Prénom (facultatif) · பெயர்'}" value="${esc(name)}" autocomplete="off">
        <div class="act"><button class="gold" id="go" ${av ? '' : 'disabled'}>▶ ${bi('Jouer', 'விளையாடு')}</button></div>
        <p class="hint">${bi('Partie', 'விளையாட்டு')} <b>${esc(code)}</b></p></main></div>`;
      bindCommon();
      $app.querySelectorAll('[data-av]').forEach(b => b.onclick = () => { unlockPlayer(); av = b.dataset.av; store.set('kallan-av', av); SFX.click(); name = $app.querySelector('#n').value; render() });
      $app.querySelector('#go').onclick = () => {
        unlockPlayer(); audio();
        name = $app.querySelector('#n').value.trim().slice(0,14); store.set('kallan-name', name);
        if (!av) return; connect();
      };
      return;
    }
    if (status === 'connecting'){
      $app.innerHTML = `<div class="screen ph"><main><div class="big float">${av || '⏳'}</div><p class="hint">${bi('Connexion à la partie…', 'இணைக்கிறது…')}</p></main></div>`; return;
    }
    if (status === 'lost' && !st){
      $app.innerHTML = `<div class="screen ph"><main><div class="big">📡 ${bi('Reconnexion…', 'மீண்டும் இணைக்கிறது…')}</div><div class="act"><button class="gold" id="re">🔁 ${bi('Réessayer', 'மீண்டும் முயற்சி')}</button></div></main></div>`;
      $app.querySelector('#re').onclick = connect; return;
    }
    const me = st.players.find(p => p.id === st.me) || {};
    const isChef = st.chef === st.me, ph = st.phase;
    const key_ = ph + '|' + st.seq;
    const still = key_ === lastKey; lastKey = key_;
    const byId = id => st.players.find(p => p.id === id);
    const top = `<div class="top">${logo(true)}<div class="topbtns"><button data-a="lang" title="Langue">🌐</button><div class="me">${isChef ? '👑' : ''}<span>${esc(me.name||'')}</span><div class="av" style="--c:${me.color}">${me.av||''}</div></div></div></div>`;
    const peekBtn = st.word || st.white ? `<button class="ghost" id="pk">👁️ ${bi('Revoir mon mot', 'என் சொல்லை மீண்டும் பார்')}</button>` : '';
    const chefBtn = (fr, ta, a='next', cls='ghost') => isChef ? `<button class="${cls}" data-a="${a}">${bi(fr, ta)}</button>` : '';
    let body = '', auto = null;

    if (ph === 'lobby'){
      sky('lobby');
      if (isChef){
        body = `<div class="big enter">👑 ${bi('Tu es le chef de partie', 'நீ தான் தலைவர்')}</div>
          <div style="width:100%;display:flex;flex-direction:column;gap:12px">${configHTML(st.set, st.n, st.custom, false)}</div>`;
      } else {
        const ch = byId(st.chef);
        body = `<div class="av float enter" style="--s:140px;--c:${me.color}">${me.av}</div>
          <div class="big">✅ ${bi('Tu es dans la partie !', 'நீ சேர்ந்துவிட்டாய்!')}</div>
          <p class="hint">${bi(`Regarde la télé. ${ch ? esc(ch.name) + ' 👑' : 'Le chef'} va lancer la partie.`, `டிவியைப் பாருங்கள். ${ch ? esc(ch.name) + ' 👑' : 'தலைவர்'} விளையாட்டைத் தொடங்குவார்.`)}</p>${listenBtn('wait')}`;
        auto = 'wait';
      }
    }
    else if (ph === 'reveal'){
      sky('night');
      body = `${myWordCard()}
        <div class="act">${me.seen ? `<p class="hint">✅ ${bi('Attends les autres…', 'மற்றவர்களுக்காக காத்திரு…')}</p>`
          : `<button class="gold" data-a="seen" ${open ? '' : 'disabled'}>👍 ${bi('J\'ai compris', 'புரிந்தது')}</button>`}
          ${!open ? listenBtn('reveal') : ''}${chefBtn('⏭ Tout le monde a vu', 'எல்லோரும் பார்த்தார்கள்')}</div>`;
      auto = 'reveal';
    }
    else if (!me.alive && ph !== 'end' && !(ph === 'elim' && st.elim && st.elim.id === st.me) && !((ph === 'guess' || ph === 'guessres') && st.elim.id === st.me)){
      sky('night');
      body = `<div class="av enter" style="--s:120px;--c:${me.color};filter:grayscale(1)">${me.av}</div>
        <div class="big">👻 ${bi('Tu es éliminé', 'நீ வெளியே')}</div>
        <p class="hint">${bi('Tu peux regarder, mais tu ne parles plus et tu ne votes plus. Chut !', 'நீ பார்க்கலாம், ஆனால் பேசவோ வாக்களிக்கவோ முடியாது. உஷ்!')}</p>
        ${me.role ? `<div class="chip">${ROLES[me.role].e} ${bi(ROLES[me.role].fr, ROLES[me.role].ta)}</div>` : ''}
        <div class="act">${listenBtn('dead')}${chefBtn('⏭ Suivant', 'அடுத்து')}</div>`;
      auto = 'dead';
    }
    else if (ph === 'clues'){
      sky('day');
      const cur = byId(st.order[st.turn]), mine = cur && cur.id === st.me;
      body = mine
        ? `<div class="av enter" style="--s:130px;--c:${me.color};animation:talk .8s infinite">${me.av}</div>
           <div class="big">🎤 ${bi('À toi !', 'உன் முறை!')}</div>
           <p class="hint">${bi('Dis un indice à voix haute sur ton mot, sans le dire.', 'உன் சொல்லைச் சொல்லாமல், ஒரு குறிப்பை சத்தமாகச் சொல்.')}</p>
           ${bar()}<div class="act"><button class="gold" data-a="done">✅ ${bi('J\'ai fini', 'முடிந்தது')}</button>${peekBtn}</div>`
        : `<div class="av enter" style="--s:110px;--c:${cur ? cur.color : '#fff'}">${cur ? cur.av : ''}</div>
           <div class="big">👂 ${bi(`Écoute ${esc(cur ? cur.name : '')}`, `${esc(cur ? cur.name : '')} சொல்வதைக் கேள்`)}</div>
           ${bar()}<div class="act">${peekBtn}${chefBtn('⏭ Passer ce joueur', 'இவரைத் தவிர்')}</div>`;
      if (mine) auto = 'myturn';
    }
    else if (ph === 'talk'){
      sky('day');
      body = `<div class="big enter">🗣️ ${bi('Discutez !', 'விவாதியுங்கள்!')}</div>
        <p class="hint">${bi('Qui a un mot différent ? Accusez, défendez-vous !', 'யாருக்கு வேறு சொல்? குற்றம் சாட்டுங்கள், உங்களைக் காப்பாற்றுங்கள்!')}</p>
        ${ring('150px', 'heart')}
        <div class="act">${peekBtn}${isChef ? `<button class="ghost" data-a="more">➕ 30 s</button><button class="gold" data-a="next">🗳️ ${bi('Voter maintenant', 'இப்போதே வாக்களி')}</button>` : ''}</div>`;
      auto = 'talk';
    }
    else if (ph === 'vote'){
      sky('dusk');
      const cands = st.cands.filter(id => id !== st.me).map(byId);
      body = st.myVote
        ? `<div class="big enter">🗳️ ${bi('A voté !', 'வாக்களித்தாய்!')}</div>
           <div class="av enter" style="--s:110px;--c:${byId(st.myVote).color}">${byId(st.myVote).av}</div>
           <p class="hint">${bi('Attends les autres…', 'மற்றவர்களுக்காக காத்திரு…')}</p>${bar()}${chefBtn('⏭ Dépouiller', 'எண்ணு')}`
        : `<div class="big enter">🗳️ ${st.tie && st.noVote ? bi('Personne n\'a voté ! Vote', 'யாரும் வாக்களிக்கவில்லை! வாக்களி') : st.tie ? bi('Égalité ! Revote', 'சமநிலை! மீண்டும் வாக்களி') : bi('Qui est l\'imposteur ?', 'யார் அந்த கள்ளன்?')}</div>${bar()}
           <div class="vgrid">${cands.map(p => `<button data-sel="${p.id}" class="${sel === p.id ? 'on' : ''}"><div class="av" style="--c:${p.color}">${p.av}</div>${esc(p.name)}</button>`).join('')}</div>
           <div class="act"><button class="gold" data-a="vote" ${sel ? '' : 'disabled'}>✅ ${bi('Valider mon vote', 'என் வாக்கை உறுதி செய்')}</button>${listenBtn('vote')}</div>`;
      if (!st.myVote) auto = 'vote';
    }
    else if (ph === 'elim'){
      sky('dusk');
      const p = byId(st.elim.id), r = ROLES[st.elim.role], mine = p.id === st.me;
      body = `<div class="big enter">${mine ? '😱 ' + bi('Tu es éliminé !', 'நீ வெளியே!') : bi(`${esc(p.name)} est éliminé`, `${esc(p.name)} வெளியே!`)}</div>
        <div class="reveal"><div class="rcard" style="width:200px"><div class="front">${p.av}</div><div class="backf"><span class="e">${r.e}</span><span class="r" style="font-size:26px">${r.fr}</span><span class="ta" style="font-size:18px">${r.ta}</span></div></div></div>
        <div class="act">${chefBtn('⏭ Continuer', 'தொடர்')}</div>`;
    }
    else if (ph === 'none'){
      sky('dusk');
      const tie = !!(st.none && st.none.kind === 'tie');
      body = `<div class="big enter">⚖️ ${tie ? bi('Encore égalité !', 'மீண்டும் சமநிலை!') : bi('Personne n\'a voté', 'யாரும் வாக்களிக்கவில்லை')}</div>
        <div class="big">🤝 ${bi('Personne n\'est éliminé', 'யாரும் வெளியேறவில்லை')}</div>
        <p class="hint">${bi('Nouveau tour d\'indices…', 'புதிய சுற்று குறிப்புகள்…')}</p>
        <div class="act">${chefBtn('⏭ Continuer', 'தொடர்')}</div>`;
    }
    else if (ph === 'guess' || ph === 'guessres'){
      sky('night');
      const mine = st.elim.id === st.me;
      if (mine && ph === 'guess' && st.opts){
        body = `<div class="big enter">👻 ${bi('Dernière chance !', 'கடைசி வாய்ப்பு!')}</div>
          <p class="hint">${bi('Touche le mot des civils. Si tu trouves, tu gagnes !', 'நல்லவர்களின் சொல்லைத் தொடு. சரியென்றால் நீ வெற்றி!')}</p>${bar()}
          <div class="guessopts" style="grid-template-columns:repeat(2,1fr);width:100%">${st.opts.map((w,i) => `<button class="gopt" data-g="${i}"><span class="e">${w.e}</span>${esc(w.fr)}<span class="ta">${esc(w.ta)}</span></button>`).join('')}</div>${listenBtn('guess')}`;
        auto = 'guess';
      } else if (ph === 'guess'){
        body = `<div class="big enter float">👻 ${bi('Mister White cherche le mot…', 'மிஸ்டர் வைட் சொல்லைத் தேடுகிறார்…')}</div>${bar()}`;
      } else {
        body = `<div class="big enter">${st.guess.ok ? '🎯 ' + bi('Trouvé !', 'கண்டுபிடித்தார்!') : '❌ ' + bi('Raté !', 'தவறு!')}</div>
          ${st.guess.w ? wordCard(st.guess.w) : `<p class="hint">${bi('Pas de réponse', 'பதில் இல்லை')}</p>`}<div class="act">${chefBtn('⏭ Continuer', 'தொடர்')}</div>`;
      }
    }
    else if (ph === 'end'){
      sky('win');
      const won = me.won;
      const t = st.winner === 'good' ? ['Les civils gagnent !', 'நல்லவர்கள் வெற்றி!'] : st.winner === 'white' ? ['Mister White gagne !', 'மிஸ்டர் வைட் வெற்றி!'] : ['Les imposteurs gagnent !', 'கள்ளர்கள் வெற்றி!'];
      body = `<div class="big enter" style="font-size:54px">${won ? '🏆' : '😅'}</div>
        <div class="big">${won ? bi('Gagné !', 'வெற்றி!') : bi('Perdu !', 'தோல்வி!')}</div>
        <p class="hint">${bi(t[0], t[1])}</p>
        ${me.role ? `<div class="chip" style="font-size:20px">${ROLES[me.role].e} ${bi(ROLES[me.role].fr, ROLES[me.role].ta)}</div>` : ''}
        <div class="words">${wordCard(st.pair.civ, '😇')}${st.players.some(p => p.role === 'under') ? wordCard(st.pair.und, '🕵️') : ''}</div>
        <div class="chip" style="font-size:22px">⭐ ${me.score} ${me.gain ? `(+${me.gain})` : ''}</div>
        <div class="act">${isChef ? `<button class="gold" data-a="again">🔁 ${bi('Rejouer', 'மீண்டும் விளையாடு')}</button><button class="ghost" data-a="settings">⚙️ ${bi('Changer les réglages', 'அமைப்புகளை மாற்று')}</button>` : `<p class="hint">${bi('Le chef 👑 peut relancer une partie.', 'தலைவர் 👑 மீண்டும் தொடங்கலாம்.')}</p>`}</div>`;
      if (lastPhase !== 'end'){ setTimeout(confetti, 200); auto = won ? 'win' : 'lose' }
    }
    lastPhase = ph;
    const banner = status === 'lost' ? `<div class="banner">📡 ${bi('Reconnexion en cours…', 'மீண்டும் இணைக்கிறது…')}</div>` : '';
    $app.innerHTML = `${banner}<div class="screen ph ${still ? 'still' : ''}">${top}<main>${body}${Presence.quitButton()}</main><p class="lock center">🔒 ${bi('Connexion chiffrée', 'பாதுகாப்பான இணைப்பு')}</p></div>${peek ? `<div class="peek" id="pkx">${myWordCard().replace('flipcard ', 'flipcard open ')}</div>` : ''}${modalLang ? `<div class="modal"><div class="panel" style="display:flex;flex-direction:column;gap:12px;align-items:center">${langPicker()}<button class="gold" data-a="closelang">👍 OK</button></div></div>` : ''}`;
    setTimer(st.left > 0 ? st.left : 0, st.total);
    st.left = TIMER.end ? TIMER.end - Date.now() : 0;   // évite de repartir de zéro au prochain affichage
    onSecond = s => { if (s <= 5 && s > 0 && ((ph === 'clues' && st.order[st.turn] === st.me) || (ph === 'vote' && !st.myVote))) buzz([30]) };
    if (auto && !still) instr(auto, true);

    const fc = $app.querySelector('#fc');
    if (fc) fc.onclick = e => { if (e.target.closest('[data-say],[data-listen]')) return; open = !open; SFX.click(); if (open && st.white) buzz([100,60,100,60,300]); render() };
    $app.querySelectorAll('[data-say]').forEach(b => b.onclick = e => { e.stopPropagation(); const w = st.word; if (!w) return; if (b.dataset.say === 'ta') sayTa(w.ta); else speakParts([[w.fr, 'fr']], true) });
    const pk = $app.querySelector('#pk'); if (pk) pk.onclick = () => { peek = true; render() };
    const pkx = $app.querySelector('#pkx'); if (pkx) pkx.onclick = e => { if (e.target.closest('[data-say],[data-listen]')) return; peek = false; render() };
    $app.querySelectorAll('[data-sel]').forEach(b => b.onclick = () => { sel = b.dataset.sel; SFX.click(); render() });
    $app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { tell('guess', {i:+b.dataset.g}) });
    bindCommon();
    Presence.bindQuit($app, quit);
    $app.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
      const a = b.dataset.a;
      if (a === 'lang'){ modalLang = true; render(); return }
      if (a === 'closelang'){ modalLang = false; render(); return }
      if (a === 'set') tell('set', {k:b.dataset.k, v:b.dataset.v});
      else if (a === 'vote'){ if (sel){ tell('vote', {id:sel}); SFX.ballot(); buzz([60]) } }
      else tell(a);
    });
  }
  let modalLang = false;
  function bindCommon(){
    $app.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { LANG = b.dataset.lang; store.set('kallan-lang', LANG); SFX.click(); unlockPlayer(); render() });
    $app.querySelectorAll('[data-listen]').forEach(b => b.onclick = e => { e.stopPropagation(); unlockPlayer(); instr(b.dataset.listen, false) });
  }
  // Reconnexion automatique si ce téléphone était déjà dans cette partie
  if (store.get('kallan-left') === code){ status = 'left'; render() }
  else if (av && store.get('kallan-code') === code) connect(); else render();
}

/* ================================================================
   ACCUEIL + RÈGLES
   ================================================================ */
function showRules(backFn){
  sky('lobby');
  const li = (fr, ta) => `<li>${fr}<span class="ta">${ta}</span></li>`;
  $app.innerHTML = `<div class="screen home">${logo()}<div class="panel rules"><h2 style="margin-bottom:6px">${bi('Les règles', 'விதிகள்')}</h2><ol>
    ${li('Chacun reçoit un mot secret sur son téléphone : image, français, tamoul, prononciation et 🔊 pour l\'écouter.', 'ஒவ்வொருவருக்கும் போனில் ஒரு ரகசிய சொல்: படம், பிரெஞ்சு, தமிழ், உச்சரிப்பு, 🔊 கேட்க.')}
    ${li('😇 Les civils ont tous le même mot. 🕵️ L\'Undercover a un mot proche, mais il ne le sait pas ! 👻 Mister White n\'a aucun mot.', '😇 நல்லவர்களுக்கு ஒரே சொல். 🕵️ அண்டர்கவருக்கு கொஞ்சம் வேறு சொல், ஆனால் அவருக்கே தெரியாது! 👻 மிஸ்டர் வைட்டுக்கு சொல் இல்லை.')}
    ${li('☀️ Chacun son tour, dites un indice sur votre mot à voix haute, en tamoul ou en français, sans dire le mot.', '☀️ ஒவ்வொருவராக, சொல்லைச் சொல்லாமல், தமிழிலோ பிரெஞ்சிலோ ஒரு குறிப்பு சொல்லுங்கள்.')}
    ${li('🗣️ Discutez, puis 🗳️ votez en secret sur le téléphone pour éliminer un suspect.', '🗣️ விவாதியுங்கள், பிறகு 🗳️ போனில் ரகசியமாக வாக்களியுங்கள்.')}
    ${li('⚖️ Le plus voté est éliminé, même avec un seul vote. Égalité (ou aucun vote) : on revote une fois ; si c\'est encore le cas, personne n\'est éliminé et on refait un tour d\'indices. Jamais de tirage au sort.', '⚖️ அதிக வாக்கு பெற்றவர் வெளியேறுவார், ஒரு வாக்கு மட்டும் இருந்தாலும். சமநிலை என்றால் மீண்டும் ஒருமுறை வாக்களிப்பு; அப்போதும் சமநிலை என்றால் யாரும் வெளியேறமாட்டார்கள், புதிய சுற்று.')}
    ${li('👻 Mister White éliminé ? Il peut encore gagner s\'il trouve le mot des civils !', '👻 மிஸ்டர் வைட் வெளியேறினால், நல்லவர்களின் சொல்லைக் கண்டுபிடித்தால் அவர் வெற்றி!')}
    ${li('🏆 Les civils gagnent quand tous les imposteurs sont éliminés. Les imposteurs gagnent s\'ils sont aussi nombreux que les civils (réglable).', '🏆 எல்லா கள்ளர்களும் வெளியேறினால் நல்லவர்கள் வெற்றி. கள்ளர்கள் நல்லவர்களுக்குச் சமமானால் கள்ளர்கள் வெற்றி.')}
    </ol></div><button class="gold" id="b">👍 ${bi('Compris', 'புரிந்தது')}</button></div>`;
  $app.querySelector('#b').onclick = backFn;
}
function home(){
  sky('lobby');
  const saved = store.json('kallan-host', null), resumable = saved && Date.now() - saved.t < 6*3600e3 && saved.S && saved.S.phase !== 'lobby';
  $app.innerHTML = `<div class="screen home">
    <h1 class="enter">${logo()}</h1>
    <p class="sub">${bi('Qui est l\'imposteur ?', 'யார் அந்த கள்ளன்?')}</p>
    <div class="roles"><span class="chip">😇 ${bi('Civils', 'நல்லவர்கள்')}</span><span class="chip">🕵️ Undercover</span><span class="chip">👻 Mister White</span></div>
    ${resumable ? `<button class="teal" id="resume">📺 ${bi(`Revenir à l'écran TV (partie ${esc(saved.code)})`, `டிவி திரைக்குத் திரும்பு (${esc(saved.code)})`)}</button>` : ''}
    <button class="gold" id="tv">📺 ${bi('Créer une partie sur la télé', 'டிவியில் விளையாட்டை உருவாக்கு')}</button>
    <p class="dim" style="max-width:520px;font-size:16px">${bi('À ouvrir sur l\'ordinateur ou le téléphone qui est partagé sur la télé. Cet appareil sert d\'écran : les joueurs jouent avec leur propre téléphone.', 'டிவியில் பகிரப்படும் கணினி அல்லது போனில் திறக்கவும். விளையாடுபவர்கள் தங்கள் சொந்த போனைப் பயன்படுத்துவார்கள்.')}</p>
    <form id="j" style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;max-width:460px">
      <input id="c" maxlength="4" placeholder="Code · குறியீடு" autocomplete="off" autocapitalize="characters" style="flex:1 1 180px;text-transform:uppercase">
      <button class="teal" type="submit">📱 ${bi('Rejoindre', 'சேர்')}</button>
    </form>
    <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="ghost" id="r">📖 ${bi('Les règles', 'விதிகள்')}</button><a class="ghost" href="mots.html" style="color:#fff;text-decoration:none;padding:12px 20px;border-radius:99px;background:rgba(255,255,255,.14);font-weight:700">🔤 ${bi('Tous les mots', 'எல்லா சொற்களும்')}</a></div>
  </div>`;
  $app.querySelector('#tv').onclick = () => { audio(); startHost() };
  const rs = $app.querySelector('#resume'); if (rs) rs.onclick = () => { audio(); startHost(saved.code) };
  $app.querySelector('#r').onclick = () => showRules(home);
  $app.querySelector('#j').onsubmit = e => {
    e.preventDefault(); const c = $app.querySelector('#c').value.trim().toUpperCase();
    if (c.length !== 4) return;
    history.replaceState(null, '', '?p=' + c + (LOCAL ? '&local' : '')); startPlayer(c);
  };
}

if (!LOCAL && typeof mqtt === 'undefined'){
  $app.innerHTML = `<div class="screen home">${logo()}<p>${bi('La bibliothèque réseau n\'a pas pu se charger. Vérifiez Internet puis rechargez.', 'இணையத்தைச் சரிபார்த்து மீண்டும் ஏற்றுங்கள்.')}</p></div>`;
} else if (!LOCAL && !(window.Canal && Canal.disponible)){
  $app.innerHTML = `<div class="screen home">${logo()}<p>${bi('Ce navigateur ne permet pas la connexion chiffrée du jeu. Mettez-le à jour (ou essayez Chrome, Safari ou Firefox récents), puis rechargez.', 'உலாவியைப் புதுப்பித்து மீண்டும் ஏற்றுங்கள்.')}</p></div>`;
} else if (!BASE_THEMES.length){
  $app.innerHTML = `<div class="screen home">${logo()}<p>Fichier des mots introuvable (words.js).</p></div>`;
} else if (params.get('p')) startPlayer(params.get('p'));
else if (params.get('tv')) startHost(params.get('tv').toUpperCase());
else home();
}

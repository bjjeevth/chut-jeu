/* =====================================================================
   JEUX EN FAMILLE — musique d'ambiance
   Une petite musique de fond différente pour chacun des 5 jeux, jouée
   en boucle et composée en direct par le navigateur (Web Audio) :
   aucun fichier audio, aucun droit d'auteur, fonctionne hors ligne.

   - Elle démarre au premier clic ou à la première touche (règle des
     navigateurs : pas de son avant un geste de l'utilisateur).
   - Bouton 🎵 dans la barre du haut : couper / remettre. Volume dans
     🔊 Son et affichage. Le choix est gardé sur l'appareil.
   - Elle baisse quand la voix parle et s'arrête quand un jeu le demande
     (extraits du Blind Test) : F.musique.suspendre('raison') / reprendre.
   - Le bouton « Couper le son » coupe aussi la musique.
   Ce fichier n'est chargé que par les jeux du dossier famille/.
   ===================================================================== */
(function(){
'use strict';
const F = window.Famille;
if (!F || F.musique) return;
const prefs = F.prefs;
if (typeof prefs.musique !== 'number') prefs.musique = .6;      // volume de la musique (0 à 1), relatif au volume général
if (typeof prefs.musiqueOff !== 'boolean') prefs.musiqueOff = false;
const sauver = () => F.store.set('famille-prefs', prefs);
const NIVEAU = .3;          // la musique reste en fond, sous les effets sonores et la voix
const BAISSE = .3;          // quand la voix parle : 30 % du volume

const hz = n => 440 * Math.pow(2, (n - 69) / 12);
const ACCORDS = {maj:[0, 4, 7], m:[0, 3, 7], maj7:[0, 4, 7, 11], m7:[0, 3, 7, 10], 7:[0, 4, 7, 10], 6:[0, 4, 7, 9], m6:[0, 3, 7, 9], sus:[0, 5, 7]};

/* Les 5 ambiances. Grille : 16 pas par mesure (doubles croches), un accord par mesure.
   basse.p / basse.o : pas joués et décalage (demi-tons) ; arp.ordre : rang dans l'accord (+ octave au-delà) ;
   batterie : k grosse caisse, s caisse claire, h charleston ; cloche : petites notes aiguës. */
const STYLES = {
  /* Logo Mystère : enquête « pop détective », groove léger */
  'logo-mystere':{bpm:104, swing:.12, prog:[[57, 'm7'], [53, 'maj7'], [50, 'm7'], [52, '7']],
    nappe:{vol:.028, filtre:1100, type:'sawtooth'},
    basse:{p:[0, 3, 6, 8, 10, 14], o:[0, 0, 12, 0, 7, 0], d:1.6, vol:.16, type:'triangle'},
    arp:{p:[0, 2, 4, 6, 8, 10, 12, 14], ordre:[0, 1, 2, 3, 4, 3, 2, 1], ordre2:[0, 2, 4, 2, 3, 1, 2, 0], o:12, vol:.045, type:'square', dec:.16, filtre:2200},
    batterie:{k:[0, 7, 8], s:[4, 12], h:[2, 6, 10, 14], hv:.05}},
  /* Blind Test : disco-lounge (coupée pendant les extraits) */
  'blind-test':{bpm:116, swing:0, prog:[[50, 'm7'], [55, '7'], [48, 'maj7'], [57, '7']],
    nappe:{vol:.03, filtre:1600, type:'sawtooth'},
    basse:{p:[0, 2, 4, 6, 8, 10, 12, 14], o:[0, 12, 0, 12, 0, 12, 0, 12], d:1.4, vol:.14, type:'triangle'},
    arp:{p:[3, 6, 11, 14], ordre:[1, 2, 3, 2], ordre2:[2, 3, 4, 3], o:12, vol:.05, type:'triangle', dec:.3},
    batterie:{k:[0, 4, 8, 12], s:[4, 12], h:[2, 6, 10, 14], hv:.07}},
  /* Le Grand Quiz : réflexion, calme, petite horloge */
  'grand-quiz':{bpm:90, swing:0, prog:[[48, 'maj7'], [57, 'm7'], [53, 'maj7'], [55, '6']],
    nappe:{vol:.034, filtre:900, type:'triangle'},
    basse:{p:[0, 8], o:[0, 7], d:7, vol:.15, type:'sine'},
    arp:{p:[0, 6, 10], ordre:[2, 3, 4], ordre2:[4, 3, 1], o:24, vol:.05, type:'sine', dec:1.1, cloche:true},
    batterie:{k:[0], s:[], h:[0, 4, 8, 12], hv:.03}},
  /* Devine-moi ! : festif et rigolo (basse « oum-pa », accords pizzicato) */
  'devine-moi':{bpm:124, swing:.08, prog:[[48, 'maj'], [57, 'm'], [53, 'maj'], [55, '7']],
    nappe:null,
    basse:{p:[0, 4, 8, 12], o:[0, 7, 0, 7], d:1.2, vol:.17, type:'triangle'},
    accords:{p:[2, 6, 10, 14], vol:.03, type:'square', dec:.12, filtre:2400},
    arp:{p:[0, 3, 6, 8, 11, 14], ordre:[2, 1, 0, 2, 3, 2], ordre2:[0, 1, 2, 3, 2, 1], o:24, vol:.035, type:'triangle', dec:.2},
    batterie:{k:[0, 8], s:[4, 12], h:[2, 6, 10, 14], hv:.05}},
  /* Œil de Lynx : mystère et suspense, basse qui pulse, notes en écho */
  'oeil-de-lynx':{bpm:96, swing:0, prog:[[52, 'm'], [48, 'maj7'], [57, 'm'], [59, '7']],
    nappe:{vol:.032, filtre:800, type:'sawtooth'},
    basse:{p:[0, 2, 4, 6, 8, 10, 12, 14], o:[0, 0, 0, 0, 0, 0, 12, 0], d:.9, vol:.13, type:'triangle'},
    arp:{p:[0, 5, 10], ordre:[0, 2, 4], ordre2:[4, 3, 1], o:24, vol:.045, type:'sine', dec:.7, cloche:true, echo:3},
    batterie:{k:[0, 10], s:[], h:[0, 2, 4, 6, 8, 10, 12, 14], hv:.025}},
};

let ctx = null, bus = null, duck = null, comp = null, bruit = null, style = null, idJeu = '';
let actif = false, timer = null, prochain = 0, pas = 0, coupeA = 0, baisse = false;
const raisons = new Set();

function brancher(){
  ctx = F.audio(); if (!ctx) return false;
  if (!bus){
    bus = ctx.createGain(); duck = ctx.createGain(); comp = ctx.createDynamicsCompressor();
    bus.gain.value = 0; duck.gain.value = 1;
    comp.threshold.value = -20; comp.ratio.value = 4;
    bus.connect(duck); duck.connect(comp); comp.connect(F.sortieAudio());
    const n = Math.round(ctx.sampleRate * .5); bruit = ctx.createBuffer(1, n, ctx.sampleRate);
    const x = bruit.getChannelData(0); for (let i = 0; i < n; i++) x[i] = Math.random() * 2 - 1;
  }
  return true;
}
const cible = () => actif && !prefs.musiqueOff && !raisons.size && document.visibilityState !== 'hidden' ? NIVEAU * prefs.musique : 0;

/* ---------- Instruments ---------- */
function note(t, f, d, {type = 'triangle', vol = .1, att = .01, rel = 0, filtre = 0, det = 0} = {}){
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (det) o.detune.setValueAtTime(det, t);
  let n = o;
  if (filtre){ const fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = filtre; fl.Q.value = .5; o.connect(fl); n = fl }
  n.connect(g); g.connect(bus);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + att);
  if (rel){ g.gain.setValueAtTime(vol, t + d); g.gain.linearRampToValueAtTime(.0001, t + d + rel) }
  else g.gain.exponentialRampToValueAtTime(.0001, t + Math.max(att + .01, d));
  o.start(t); o.stop(t + d + rel + .05);
}
function cloche(t, f, vol, d){ note(t, f, d, {type:'sine', vol, att:.005}); note(t, f * 2.76, d * .4, {type:'sine', vol:vol * .25, att:.005}) }
function caisse(t){
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + .14);
  g.gain.setValueAtTime(.32, t); g.gain.exponentialRampToValueAtTime(.0001, t + .26);
  o.connect(g); g.connect(bus); o.start(t); o.stop(t + .3);
}
function souffle(t, {f = 7000, type = 'highpass', vol = .05, d = .05, q = .7} = {}){
  const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = bruit; fl.type = type; fl.frequency.value = f; fl.Q.value = q;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  s.connect(fl); fl.connect(g); g.connect(bus); s.start(t, Math.random() * .3); s.stop(t + d + .02);
}
const claire = (t, v = 1) => { souffle(t, {f:1800, type:'bandpass', vol:.1 * v, d:.14, q:.8}); note(t, 190, .08, {type:'sine', vol:.06 * v, att:.002}) };

/* ---------- Séquenceur : un pas = une double croche ---------- */
function jouerPas(n, t, dt){
  const st = style, s = n % 16, mes = Math.floor(n / 16), [fond, type] = st.prog[mes % st.prog.length];
  const acc = ACCORDS[type] || ACCORDS.maj, cyc = mes % 16;
  const leger = cyc < 4 || cyc === 12;          // passages plus calmes : moins de batterie
  const ton = k => fond + acc[k % acc.length] + 12 * Math.floor(k / acc.length);
  if (st.nappe && s === 0){
    const d = dt * 16, v = st.nappe.vol / acc.length;
    acc.forEach(iv => [-7, 7].forEach(det => note(t, hz(fond + 12 + iv), d * .92, {type:st.nappe.type, vol:v, att:d * .25, rel:d * .3, filtre:st.nappe.filtre, det})));
  }
  const b = st.basse, ib = b.p.indexOf(s);
  if (ib >= 0) note(t, hz(fond - 12 + b.o[ib]), dt * b.d, {type:b.type, vol:b.vol, att:.006, filtre:600});
  if (st.accords && st.accords.p.includes(s) && !(leger && s === 14))
    acc.slice(0, 3).forEach(iv => note(t, hz(fond + 12 + iv), st.accords.dec, {type:st.accords.type, vol:st.accords.vol, att:.004, filtre:st.accords.filtre}));
  const a = st.arp, ia = a.p.indexOf(s);
  if (ia >= 0 && !(cyc === 15 && s > 8)){
    const ordre = Math.floor(mes / 4) % 2 ? (a.ordre2 || a.ordre) : a.ordre, f = hz(ton(ordre[ia % ordre.length]) + a.o - 12);
    if (a.cloche) cloche(t, f, a.vol, a.dec); else note(t, f, a.dec, {type:a.type, vol:a.vol, att:.004, filtre:a.filtre || 0});
    if (a.echo){ if (a.cloche) cloche(t + a.echo * dt, f, a.vol * .3, a.dec); else note(t + a.echo * dt, f, a.dec, {type:a.type, vol:a.vol * .3, att:.004}) }
  }
  const bt = st.batterie;
  if (!leger){ if (bt.k.includes(s)) caisse(t); if (bt.s.includes(s)) claire(t) }
  else if (s === 0 && bt.k.length) caisse(t);
  if (bt.h.includes(s)) souffle(t, {vol:bt.hv * (s % 4 === 2 ? 1 : .6), d:.045});
  if (cyc === 15 && s >= 12 && bt.s.length) claire(t, .5 + (s - 12) * .15);       // petit roulement avant la reprise
}
function tic(){
  if (!ctx || !style) return;
  const dt = 60 / style.bpm / 4, now = ctx.currentTime;
  if (prochain < now - .2) prochain = now + .06;   // onglet resté en arrière-plan : on repart proprement
  while (prochain < now + .3){
    jouerPas(pas, prochain + (pas % 2 ? style.swing * dt : 0), dt);
    prochain += dt; pas++;
  }
}
function majVolume(rapide){
  if (!bus) return;
  const v = cible(), t = ctx.currentTime;
  try { bus.gain.cancelScheduledValues(t); bus.gain.setValueAtTime(bus.gain.value, t); bus.gain.linearRampToValueAtTime(v, t + (rapide ? .15 : v ? 1.8 : .6)) } catch(e){}
  if (v > 0){
    clearTimeout(coupeA); coupeA = 0;
    if (!timer){ prochain = ctx.currentTime + .08; timer = setInterval(tic, 90); tic() }
  } else if (timer && !coupeA){
    coupeA = setTimeout(() => { coupeA = 0; if (!cible()){ clearInterval(timer); timer = null } }, 900);   // on arrête de composer une fois le son éteint
  }
}
function majBaisse(on){
  if (!duck || baisse === on) return;
  baisse = on; const t = ctx.currentTime;
  try { duck.gain.cancelScheduledValues(t); duck.gain.setValueAtTime(duck.gain.value, t); duck.gain.linearRampToValueAtTime(on ? BAISSE : 1, t + (on ? .2 : .8)) } catch(e){}
}

const M = F.musique = {
  styles:Object.keys(STYLES),
  /* Lance la musique du jeu (au premier geste de l'utilisateur). */
  demarrer(id = idJeu){
    idJeu = id; style = STYLES[id] || STYLES['grand-quiz'];
    if (!brancher()) return false;
    actif = true; majVolume(); majBouton();
    return true;
  },
  arreter(){ actif = false; majVolume(true) },
  basculer(){
    prefs.musiqueOff = !prefs.musiqueOff; sauver();
    if (!prefs.musiqueOff && !actif) M.demarrer(); else majVolume();
    majBouton();
    F.toast(prefs.musiqueOff ? '🎵 Musique d\'ambiance coupée' : '🎵 Musique d\'ambiance remise', '', 1800);
  },
  volume(v){ prefs.musique = Math.max(0, Math.min(1, +v || 0)); if (prefs.musique > 0) prefs.musiqueOff = false; sauver(); if (!actif) M.demarrer(); else majVolume(true); majBouton() },
  /* Un jeu coupe la musique le temps d'un moment précis (ex. : un extrait du Blind Test). */
  suspendre(r = 'jeu'){ raisons.add(r); majVolume(true) },
  reprendre(r = 'jeu'){ raisons.delete(r); majVolume() },
  attenuer: on => majBaisse(!!on),
  get coupee(){ return !!prefs.musiqueOff },
  /* Pour les tests : état courant (lecture seule). */
  etat: () => ({actif, coupee:!!prefs.musiqueOff, raisons:[...raisons], volume:bus ? +bus.gain.value.toFixed(3) : 0, compose:!!timer, style:idJeu, baisse}),
};
function majBouton(){ document.querySelectorAll('[data-nav="musique"]').forEach(b => { b.classList.toggle('coupee', !!prefs.musiqueOff); b.title = prefs.musiqueOff ? 'Remettre la musique d\'ambiance' : 'Couper la musique d\'ambiance'; b.setAttribute('aria-pressed', String(!prefs.musiqueOff)) }) }
M.majBouton = majBouton;

/* La voix passe devant la musique : on baisse pendant qu'elle parle. */
const dire = F.dire, taire = F.taire;
let suivi = 0;
F.dire = (texte, l) => {
  const r = dire(texte, l);
  if (r){
    majBaisse(true); clearInterval(suivi);
    let n = 0;
    suivi = setInterval(() => { n++; let parle = false; try { parle = speechSynthesis.speaking } catch(e){} if ((!parle && n > 3) || n > 120){ clearInterval(suivi); majBaisse(false) } }, 250);
  }
  return r;
};
F.taire = () => { taire(); clearInterval(suivi); majBaisse(false) };
document.addEventListener('visibilitychange', () => majVolume(true));
/* Démarrage au premier geste (ou tout de suite si le navigateur l'autorise déjà). */
const premier = () => { if (!actif && F.etat && F.etat.def) M.demarrer(F.etat.def.id) };
['pointerdown', 'keydown'].forEach(ev => addEventListener(ev, premier, {once:true, capture:true}));
})();

/* =====================================================================
   BIBLE FAMILY GAMES — sons, musique originale et voix.
   Tout est synthétisé dans le navigateur (Web Audio) : aucune musique
   enregistrée, donc aucun droit d'auteur en jeu.
   Les navigateurs n'autorisent le son qu'après un premier geste (clic/toucher) :
   BFG.audio.unlock() est appelé au premier clic.
   ===================================================================== */
(function(){
const BFG = window.BFG, P = BFG.prefs;
let ctx = null, musicGain, sfxGain, musicTimer = null, mood = null, step = 0;

function ensure(){
  if (ctx) return ctx;
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    musicGain = ctx.createGain(); sfxGain = ctx.createGain();
    musicGain.connect(ctx.destination); sfxGain.connect(ctx.destination);
    apply();
  } catch(e){ ctx = null }
  return ctx;
}
function apply(){
  if (!ctx) return;
  musicGain.gain.value = P.mute ? 0 : P.music * .35;
  sfxGain.gain.value = P.mute ? 0 : P.sfx;
}
function note(f, d, {type='triangle', vol=.22, at=0, out=sfxGain} = {}){
  if (!ensure() || !out) return;
  const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  o.connect(g).connect(out); o.start(t); o.stop(t + d + .05);
}
const seq = (notes, opt={}) => { let at = 0; for (const [f, d] of notes){ note(f, d, {...opt, at}); at += d * .85 } };

const SFX = {
  join:   () => seq([[660,.1],[880,.14]]),
  click:  () => note(700, .04, {type:'square', vol:.05}),
  round:  () => seq([[523,.12],[659,.12],[784,.12],[1047,.3]]),
  tick:   () => note(1200, .05, {type:'square', vol:.08}),
  hurry:  () => seq([[988,.08],[988,.08]], {type:'square', vol:.1}),
  sent:   () => seq([[880,.06],[1175,.1]]),
  good:   () => seq([[784,.1],[988,.1],[1319,.3]]),
  bad:    () => seq([[330,.18],[262,.35]], {type:'sawtooth', vol:.1}),
  reveal: () => { for (let i = 0; i < 10; i++) note(110 + i*8, .07, {type:'square', vol:.08, at:i*.09}); seq([[784,.12],[1047,.4]]) },
  points: () => seq([[1047,.06],[1319,.06],[1568,.12]], {vol:.12}),
  win:    () => seq([[523,.15],[659,.15],[784,.15],[1047,.2],[784,.12],[1047,.6]]),
  end:    () => seq([[392,.25],[523,.25],[659,.5]], {type:'sine'})
};

/* Musique d'ambiance originale : petites boucles d'accords + arpèges.
   calm = accueil, quiz = dynamique, suspense = énigmes, fete = victoire. */
const MOODS = {
  calm:     {bpm:76,  chords:[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7]], arp:[0,1,2,1], wave:'sine'},
  quiz:     {bpm:118, chords:[[293.7,370,440],[246.9,293.7,370],[196,246.9,293.7],[220,277.2,329.6]], arp:[0,2,1,2,0,2,1,2], wave:'triangle'},
  suspense: {bpm:84,  chords:[[220,261.6,329.6],[207.7,261.6,311.1],[196,246.9,293.7],[207.7,246.9,329.6]], arp:[0,1,0,2], wave:'sine'},
  fete:     {bpm:132, chords:[[261.6,329.6,392],[349.2,440,523.3],[392,493.9,587.3],[261.6,329.6,392]], arp:[0,1,2,1,0,2,1,2], wave:'triangle'}
};
function playMusic(m){
  if (mood === m) return;
  stopMusic(); mood = m;
  if (!m || !MOODS[m] || !ensure()) return;
  const M = MOODS[m], beat = 60 / M.bpm, perBar = M.arp.length;
  step = 0;
  const run = () => {
    const bar = Math.floor(step / perBar) % M.chords.length, ch = M.chords[bar], i = step % perBar;
    if (i === 0) for (const f of ch) note(f/2, beat*perBar*.95, {type:'sine', vol:.05, out:musicGain});
    note(ch[M.arp[i] % ch.length] * 2, beat*.9, {type:M.wave, vol:.06, out:musicGain});
    if (m === 'fete' || m === 'quiz') if (i % 2 === 0) note(ch[0]/4, beat*.5, {type:'triangle', vol:.08, out:musicGain});
    step++;
  };
  run(); musicTimer = setInterval(run, beat * 1000 / (perBar > 4 ? 2 : 1));
}
function stopMusic(){ clearInterval(musicTimer); musicTimer = null; mood = null }

/* Voix (synthèse vocale du navigateur). Une voix tamoule n'existe pas sur tous les appareils :
   hasVoice('ta') le dit, et l'interface prévient alors le joueur. */
let voices = [];
const loadVoices = () => { try { voices = speechSynthesis.getVoices() } catch(e){} };
if ('speechSynthesis' in window){ loadVoices(); speechSynthesis.onvoiceschanged = loadVoices }
const voiceFor = l => voices.find(v => v.lang.replace('_','-').toLowerCase().startsWith(l));
function hasVoice(l){ return 'speechSynthesis' in window && (!!voiceFor(l) || (l === 'fr' && voices.length === 0)) }
// parts = [[texte, 'fr'|'ta'], ...]. Renvoie false si rien n'a pu être lu.
function speak(parts, {force=false} = {}){
  if (!('speechSynthesis' in window) || (!P.voice && !force)) return false;
  let ok = false;
  try {
    speechSynthesis.cancel();
    for (const [text, l] of parts){
      if (!text) continue;
      const v = voiceFor(l);
      if (!v && l !== 'fr' && !force) continue;
      const u = new SpeechSynthesisUtterance(text);
      u.lang = (BFG.LANGS[l] || BFG.LANGS.fr).tts; if (v) u.voice = v; u.rate = .92;
      speechSynthesis.speak(u); ok = true;
    }
  } catch(e){ return false }
  return ok;
}
const silence = () => { try { speechSynthesis.cancel() } catch(e){} };

BFG.audio = {
  unlock(){ ensure(); if (ctx && ctx.state === 'suspended') ctx.resume() },
  sfx(name){ if (SFX[name]) try { SFX[name]() } catch(e){} },
  music: playMusic, stopMusic, apply, speak, silence, hasVoice,
  get mood(){ return mood }
};
addEventListener('pointerdown', () => BFG.audio.unlock(), {once:true});
})();

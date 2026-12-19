/* Voix tamoule de secours de Kallan ! (kallan/audio/).
   Crée l'enregistrement des mots tamouls (words.js) et des consignes (phrases.js) qui n'en ont pas encore,
   puis réécrit kallan/audio/index.js. Les fichiers existants ne sont pas refaits.
   Nom d'un fichier : 10 premiers caractères du SHA-1 du texte tamoul + .mp3
   Prérequis : espeak-ng (voix « ta ») et ffmpeg.
   Usage (depuis la racine du dépôt) :  node kallan/outils/generer-audio.js [--nettoyer]
   --nettoyer supprime les enregistrements qui ne servent plus à aucun mot. */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto'), {execFileSync} = require('child_process');
const DOSSIER = path.join(__dirname, '..');
const AUDIO = path.join(DOSSIER, 'audio');
const charger = f => { const w = {}; new Function('window', fs.readFileSync(path.join(DOSSIER, f), 'utf8'))(w); return w };
const W = {...charger('words.js'), ...charger('phrases.js')};
const textes = new Set();
for (const t of W.KALLAN_THEMES) for (const p of t.pairs) for (const m of p.replace(/^!/, '').split(' / ')) textes.add(m.split('|')[1].trim());
for (const k in W.KALLAN_PHRASES) textes.add(W.KALLAN_PHRASES[k][1]);
const nom = t => crypto.createHash('sha1').update(t).digest('hex').slice(0, 10) + '.mp3';
const tmp = path.join(require('os').tmpdir(), 'kallan-voix.wav');
let crees = 0;
for (const t of textes){
  const f = path.join(AUDIO, nom(t));
  if (fs.existsSync(f)) continue;
  execFileSync('espeak-ng', ['-v', 'ta', '-s', '140', '-w', tmp, t]);
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', tmp, '-ar', '22050', '-ac', '1', '-b:a', '32k', f]);
  crees++;
}
const liste = [...textes].sort();
fs.writeFileSync(path.join(AUDIO, 'index.js'), '/* Voix tamoule de secours (synthèse eSpeak NG), utilisée si le téléphone n\'a pas de voix tamoule. */\nwindow.KALLAN_AUDIO = {\n'
  + liste.map(t => JSON.stringify(t) + ': ' + JSON.stringify(nom(t))).join(',\n') + '\n};\n');
let suppr = 0;
if (process.argv.includes('--nettoyer')){
  const utiles = new Set(liste.map(nom));
  for (const f of fs.readdirSync(AUDIO)) if (f.endsWith('.mp3') && !utiles.has(f)){ fs.unlinkSync(path.join(AUDIO, f)); suppr++ }
}
console.log(`${textes.size} textes tamouls · ${crees} enregistrement(s) créé(s)` + (suppr ? ` · ${suppr} supprimé(s)` : ''));

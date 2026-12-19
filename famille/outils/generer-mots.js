/* Génère famille/devine-moi/mots.js à partir de la base de mots de Kirukkal (kirukkal/words.js).
   La Page 2 garde sa PROPRE COPIE : Kirukkal n'est ni modifié ni chargé par la Page 2.
   Usage (depuis la racine du dépôt) :  node famille/outils/generer-mots.js
   Les ajouts propres à Devine-moi (films et dessins animés, mots interdits, défis fous) sont dans
   famille/devine-moi/contenus.js, écrit à la main : ce script n'y touche pas. */
'use strict';
const fs = require('fs'), path = require('path');
const {translit, ressemblance} = require('./translit-ta.js');
const RACINE = path.join(__dirname, '..', '..');
const SOURCE = path.join(RACINE, 'kirukkal', 'words.js');
const CIBLE = path.join(RACINE, 'famille', 'devine-moi', 'mots.js');

/* catégorie de Devine-moi  <=  catégories de Kirukkal */
const CATS = [
  {id:'animaux', e:'🐾', fr:'Animaux', ta:'விலங்குகள்', tr:'Vilangugal', de:['animaux']},
  {id:'metiers', e:'👩‍🚒', fr:'Métiers', ta:'தொழில்கள்', tr:'Thozhilgal', de:['metiers']},
  {id:'actions', e:'🏃', fr:'Actions', ta:'செயல்கள்', tr:'Seyalgal', de:['actions']},
  {id:'objets', e:'🔑', fr:'Objets et maison', ta:'பொருட்கள், வீடு', tr:'Porutkal, veedu', de:['objets', 'maison']},
  {id:'cuisine', e:'🍲', fr:'Cuisine', ta:'சமையல்', tr:'Samaiyal', de:['nourriture', 'cuisine']},
  {id:'ecole', e:'🎒', fr:'École', ta:'பள்ளி', tr:'Palli', de:['ecole']},
  {id:'personnages', e:'🦸', fr:'Personnages', ta:'கதாபாத்திரங்கள்', tr:'Kathaapaaththirangal', de:['personnages']},
  {id:'expressions', e:'💬', fr:'Expressions', ta:'சொற்றொடர்கள்', tr:'Sotrodargal', de:['expressions']},
  {id:'films', e:'🎬', fr:'Films et dessins animés', ta:'திரைப்படங்கள், கார்ட்டூன்கள்', tr:'Thiraippadangal, kaarttoongal', de:['films']},
];
/* niveaux 1-8 de Kirukkal  =>  1 Facile, 2 Moyen, 3 Difficile */
const NIV = n => n <= 3 ? 1 : n <= 5 ? 2 : 3;
/* Prononciation : parmi les variantes de Kirukkal, celle qui ressemble le plus au tamoul écrit
   (la première est parfois un mot anglais) ; à défaut, translittération automatique. */
const FORCE = {'பிரெஞ்சு பிரைஸ்':'French fries', 'ஆஃப் பாயில்':'Half boil', 'கேம் கண்ட்ரோலர்':'Game controller', 'டார்ச் லைட்':'Torch light', 'கிறிஸ்துமஸ் குட்டி உதவியாளர்':'Kiristhumas kutti uthaviyaalar'};
function prononciation(ta, ph){
  if (FORCE[ta]) return FORCE[ta];
  const auto = translit(ta);
  let best = '', score = 0;
  for (const v of (ph || '').split(',').map(x => x.trim()).filter(Boolean)){ const r = ressemblance(v, auto); if (r > score || !best){ score = Math.max(score, r); best = r >= score ? v : best } }
  /* mot d'origine anglaise (lettres ஜ ஷ ஸ ஹ, ou mot court) : la variante anglaise se prononce presque pareil */
  const emprunt = /[ஜஷஸஹ]/.test(ta) || (!/\s/.test(ta) && ta.length < 12);
  if (!best || (!emprunt && score < .3)){ remplaces.push(score.toFixed(2) + ' ' + ta + ' : « ' + (ph || '') + ' » → ' + auto); return auto }
  return maj(best);
}
const remplaces = [];

global.window = {};
new Function('window', fs.readFileSync(SOURCE, 'utf8'))(global.window);
const src = Object.fromEntries(global.window.KIRUKKAL_CATS.map(c => [c.id, c]));
const vus = new Set(), lignes = [], compte = {};
const maj = s => s ? s[0].toUpperCase() + s.slice(1) : s;
for (const c of CATS){
  for (const id of c.de){
    if (!src[id]) throw new Error('Catégorie absente de Kirukkal : ' + id);
    for (const l of src[id].words.split('\n').map(x => x.trim()).filter(Boolean)){
      const [n, em, fr, ta, ph, st] = l.split('|');
      const frs = fr.split(',').map(s => s.trim()), mot = frs[0];
      const cle = mot.toLowerCase();
      if (vus.has(cle)) continue;
      vus.add(cle);
      const tr = prononciation(ta.split(',')[0].trim(), ph);
      lignes.push([c.id, NIV(+n), em, mot, ta.split(',')[0].trim(), tr, (st || 'r').trim()].join('|'));
      compte[c.id] = (compte[c.id] || 0) + 1;
    }
  }
}
const sortie = `/* DEVINE-MOI ! — banque de mots (FICHIER GÉNÉRÉ, ne pas modifier à la main)
   Copie d'une sélection de la base de Kirukkal (kirukkal/words.js), regroupée en 3 niveaux.
   Régénérer :  node famille/outils/generer-mots.js
   Ajouter des mots propres à Devine-moi : famille/devine-moi/contenus.js (DEVINE_MOTS_PLUS).
   Format d'une ligne :  catégorie | niveau (1 Facile, 2 Moyen, 3 Difficile) | pictogramme | français | tamoul | prononciation | statut
   Statut du tamoul : r = à relire (écrit par Claude, non vérifié par un locuteur), v = validé. */
window.DEVINE_CATS = ${JSON.stringify(CATS.map(({de, ...c}) => c), null, 0).replace(/},{/g, '},\n{')};
window.DEVINE_MOTS = \`
${lignes.join('\n')}
\`;
`;
fs.writeFileSync(CIBLE, sortie);
if (process.argv.includes('--details')) console.log(remplaces.join('\n'));
console.log(remplaces.length + ' prononciations recalculées (option --details pour la liste)');
console.log(lignes.length + ' mots écrits dans ' + path.relative(RACINE, CIBLE), JSON.stringify(compte));

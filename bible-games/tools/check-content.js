#!/usr/bin/env node
/* =====================================================================
   BIBLE FAMILY GAMES — contrôle automatique des contenus.

   Usage (depuis le dossier bible-games/) :
     node tools/check-content.js                 contrôle complet + inventaire
     node tools/check-content.js --statuts       liste chaque contenu avec son statut de traduction
     node tools/check-content.js --json          inventaire au format JSON (pour un tableau de bord)
     node tools/check-content.js --bible lsg.json   vérifie en plus le texte exact des versets
                                                 (fichier Louis Segond 1910 : voir BIBLE_FAMILY_CONTENTS.md)
     node tools/check-content.js --tamoul bible.json   vérifie en plus le texte tamoul des versets
                                                 (Bible tamoule Old Version : voir BIBLE_FAMILY_CONTENTS.md)

   Aucune dépendance : Node.js suffit. Le script charge les fichiers content/*.js dans l'ordre de
   index.html, exactement comme le navigateur, puis vérifie :
     - identifiants présents et uniques ; contenus en double (même texte français) ;
     - champs obligatoires (question, réponse, explication, référence, indices, propositions…) ;
     - niveaux dans les bornes ; données mal formées ;
     - français ET tamoul présents ; statut de validation connu ;
     - références : livre connu, chapitre et verset existants ; alerte si le chapitre est numéroté
       différemment selon les éditions (dans ce cas, citer le chapitre entier) ;
     - liens entre fichiers (une énigme Emoji ou une scène Mystère doit pointer vers une histoire existante) ;
     - objectifs chiffrés de chaque jeu.
   Code de sortie : 0 si aucune ERREUR (les AVERTISSEMENTS n'empêchent pas la publication), 1 sinon.
   ===================================================================== */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..'), args = process.argv.slice(2);
const opt = n => args.includes('--' + n), val = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : null };

/* ---------- chargement, comme dans le navigateur ---------- */
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="(content\/[^"]+)"/g)].map(m => m[1]);
const store = {}, window = {localStorage:{getItem:k => store[k] || null, setItem:(k, v) => { store[k] = String(v) }}};
const ctx = vm.createContext({window, console, localStorage:window.localStorage});
const errors = [], warns = [];
const err = (where, msg) => errors.push(`${where} : ${msg}`), warn = (where, msg) => warns.push(`${where} : ${msg}`);
for (const f of files){
  try { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, {filename:f}) }
  catch (e){ err(f, 'le fichier ne se charge pas : ' + e.message) }
}
const onDisk = fs.readdirSync(path.join(ROOT, 'content')).filter(f => f.endsWith('.js')).map(f => 'content/' + f);
for (const f of onDisk) if (!files.includes(f)) err(f, 'fichier présent mais non chargé par index.html');
const C = window.BFGC;
if (!C){ console.error('content/_lib.js introuvable ou non chargé en premier.'); process.exit(1) }

/* ---------- références bibliques ---------- */
const VERS = JSON.parse(fs.readFileSync(path.join(__dirname, 'versification.json'), 'utf8'));
const BOOKS = VERS.livres, ONE = BOOKS.filter((b, i) => VERS.versets[i].length === 1);
// Chapitres dont la numérotation des versets change selon les éditions (hébreu / Segond imprimée / KJV).
const DECALES = {'Genèse':[32], 'Exode':[8, 22], 'Lévitique':[6], 'Nombres':[17, 30], 'Deutéronome':[13, 23, 29], '1 Samuel':[21, 24], '2 Samuel':[19],
  '1 Rois':[5], '2 Rois':[12], '1 Chroniques':[6], '2 Chroniques':[2, 14], 'Néhémie':[4, 10], 'Job':[41], 'Ecclésiaste':[5], 'Cantique des cantiques':[7],
  'Ésaïe':[9], 'Jérémie':[9], 'Ézéchiel':[21], 'Daniel':[4, 6], 'Osée':[2, 12, 14], 'Joël':[2, 3, 4], 'Jonas':[2], 'Michée':[5], 'Nahum':[2], 'Zacharie':[2], 'Malachie':[3, 4]};
// Psaumes dont le titre ne décale PAS les versets (liste blanche des psaumes cités au verset près).
// 8, 19, 34 et 46 en ont été retirés le 19/12/2026 : leur titre est un verset à part dans la Segond imprimée
// (ex. « Psaume 46.2 Dieu est pour nous un refuge »), alors que les fichiers numériques le fusionnent au verset 1.
const PS_OK = [1, 2, 23, 24, 27, 33, 37, 91, 100, 103, 107, 117, 118, 119, 121, 126, 127, 133, 136, 139, 145, 150];
const PS_TITRE = [3, 4, 5, 6, 7, 8, 9, 12, 13, 18, 19, 20, 21, 22, 30, 31, 34, 36, 38, 39, 40, 41, 42, 44, 45, 46, 47, 48, 49, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 67, 68, 69, 70, 75, 76, 77, 80, 81, 83, 84, 85, 88, 89, 92, 102, 108, 140, 142];
function checkRef(where, ref){
  const fr = ref && (ref.fr || (typeof ref === 'string' ? ref : ''));
  if (!fr){ err(where, 'référence absente'); return }
  if (/^(Sommaire|Table) /.test(fr)) return;            // organisation de la Bible : pas de verset à citer
  if (ref.fr && !ref.ta) warn(where, `référence sans équivalent tamoul (« ${fr} »)`);
  let book = null;
  for (let seg of fr.replace(/\([^)]*\)/g, '').split(';').map(s => s.trim()).filter(Boolean)){
    seg = seg.replace(/^Psaume /, 'Psaumes ');
    let rest = seg;
    const b = BOOKS.filter(n => seg === n || seg.startsWith(n + ' ')).sort((a, z) => z.length - a.length)[0];
    if (b){ book = b; rest = seg.slice(b.length).trim() }
    else if (!/^\d/.test(seg)){ err(where, `livre inconnu dans la référence « ${fr} »`); return }
    if (!book){ err(where, `référence sans nom de livre : « ${fr} »`); return }
    if (!rest) continue;                                   // livre entier
    const chapters = VERS.versets[BOOKS.indexOf(book)], single = chapters.length === 1;
    let chap = null;
    for (const part of rest.split(',').map(s => s.trim()).filter(Boolean)){
      let m;
      const okC = c => { if (c < 1 || c > chapters.length){ err(where, `${book} n'a pas de chapitre ${c} (« ${fr} »)`); return false } return true };
      const okV = (c, v) => {
        if (v < 1 || v > chapters[c - 1]){ err(where, `${book} ${c} n'a pas de verset ${v} (« ${fr} »)`); return }
        if ((DECALES[book] || []).includes(c) || (book === 'Psaumes' && PS_TITRE.includes(c) && !PS_OK.includes(c)))
          warn(where, `${book} ${c} est numéroté différemment selon les éditions : citer le chapitre entier plutôt que « ${fr} »`);
      };
      if ((m = part.match(/^(\d+)\.(\d+)(?:-(\d+))?$/))){ chap = +m[1]; if (okC(chap)){ okV(chap, +m[2]); if (m[3]){ okV(chap, +m[3]); if (+m[3] <= +m[2]) err(where, `plage de versets inversée (« ${fr} »)`) } } }
      else if ((m = part.match(/^(\d+)\.(\d+)\s*(?:-|à)\s*(\d+)\.(\d+)$/))){ if (okC(+m[1]) && okC(+m[3])){ okV(+m[1], +m[2]); okV(+m[3], +m[4]) } chap = +m[3] }
      else if ((m = part.match(/^(\d+)(?:\s*(?:-|à|et)\s*(\d+))?$/))){
        if (single || chap !== null){ const c = single ? 1 : chap; okV(c, +m[1]); if (m[2]) okV(c, +m[2]) }
        else { okC(+m[1]); if (m[2]) okC(+m[2]) }
      }
      else warn(where, `référence non analysée : « ${part} » dans « ${fr} »`);
    }
  }
}

/* ---------- outils ---------- */
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const hasTa = s => /[஀-௿]/.test(s || '');
function bi(where, o, what, needTa = true){
  if (!o || typeof o !== 'object'){ err(where, `${what} absent(e)`); return }
  if (!o.fr || !String(o.fr).trim()) err(where, `${what} : français manquant`);
  if (needTa){
    if (!o.ta || !String(o.ta).trim()) err(where, `${what} : tamoul manquant (statut « À traduire »)`);
    else if (!hasTa(o.ta) && !/^[\d\s.,:;%+\-]+$/.test(o.ta)) warn(where, `${what} : le texte tamoul ne contient aucune lettre tamoule (« ${o.ta} »)`);
    if (hasTa(o.fr)) err(where, `${what} : lettres tamoules dans le texte français`);
  }
}
const inv = {};          // inventaire : jeu → {total, niveaux, statuts, catégories}
const all = [];          // tous les contenus (pour --statuts)
function collection(game, label, items, {levels, idOf = x => x.id, textOf, levelOf = x => x.l, catOf, each, target, unit}){
  const I = inv[game] = {jeu:label, unite:unit, total:items.length, objectif:target, niveaux:{}, statuts:{}, categories:{}};
  const ids = new Map(), texts = new Map();
  items.forEach((x, i) => {
    const id = idOf(x), where = `${label} › ${id || '(n° ' + (i + 1) + ')'}`;
    if (!id) err(where, 'identifiant manquant');
    else if (ids.has(id)) err(where, `identifiant en double (déjà utilisé par le n° ${ids.get(id) + 1})`);
    else ids.set(id, i);
    const t = textOf && (norm(textOf(x)) || String(textOf(x)).trim());
    if (t){ if (texts.has(t)) err(where, `doublon : même texte que « ${texts.get(t)} »`); else texts.set(t, id) }
    const l = levelOf(x);
    if (levels){ if (!Number.isInteger(l) || l < 1 || l > levels) err(where, `niveau incorrect (${l}), attendu de 1 à ${levels}`); else I.niveaux[l] = (I.niveaux[l] || 0) + 1 }
    const st = C.status(x); if (!C.STATUS[st]) err(where, `statut de validation inconnu (${st})`);
    I.statuts[st] = (I.statuts[st] || 0) + 1;
    if (catOf) for (const c of [].concat(catOf(x) || [])) I.categories[c] = (I.categories[c] || 0) + 1;
    all.push({jeu:label, id, statut:C.STATUS[st] ? C.STATUS[st].fr : st, texte:textOf ? textOf(x) : ''});
    try { each(x, where) } catch (e){ err(where, 'donnée mal formée : ' + e.message) }
  });
  if (target && items.length < target) err(label, `objectif non atteint : ${items.length} ${unit} sur ${target}`);
}

/* ---------- 1. Bible Quiz ---------- */
const QC = window.BFG_CONTENT || {themes:[], questions:[]};
const themeIds = new Set(QC.themes.map(t => t.id));
collection('bible-quiz', 'Bible Quiz', QC.questions, {levels:6, levelOf:x => x.level, target:300, unit:'questions',
  textOf:x => x.type === 'indices' ? (x.clues || []).map(c => c.fr).join(' ') : x.q && x.q.fr, catOf:x => x.themes,
  each(q, w){
    if (!['qcm', 'vf', 'indices', 'image', 'audio', 'direct'].includes(q.type)) err(w, `type de question inconnu (${q.type})`);
    bi(w, q.q, 'question'); bi(w, q.expl, 'explication'); checkRef(w, q.ref);
    if (!Array.isArray(q.themes) || !q.themes.length) err(w, 'aucun thème'); else q.themes.forEach(t => { if (!themeIds.has(t)) err(w, `thème inconnu (${t})`) });
    if (q.type === 'vf'){ if (typeof q.answer !== 'boolean') err(w, 'réponse vrai/faux manquante') }
    else if (q.type === 'direct'){ if (!Array.isArray(q.accept) || !q.accept.length) err(w, 'liste des réponses acceptées manquante'); bi(w, q.answerText, 'réponse affichée') }
    else {
      if (!Array.isArray(q.opts) || q.opts.length !== 4) err(w, 'il faut exactement 4 propositions');
      else { q.opts.forEach((o, i) => bi(w, o, 'proposition ' + (i + 1))); if (new Set(q.opts.map(o => norm(o.fr))).size !== 4) err(w, 'deux propositions identiques') }
    }
    if (q.type === 'indices' && (!Array.isArray(q.clues) || q.clues.length < 2)) err(w, 'indices manquants');
  }});

/* ---------- Histoires communes (Emoji, Mystère, Mime) ---------- */
const ST = window.BFG_STORIES || {};
collection('histoires', 'Histoires communes', Object.entries(ST).map(([k, s]) => ({...s, key:k})), {textOf:x => x.n && x.n.fr, catOf:x => [x.t, x.cat], unit:'histoires',
  each(s, w){ bi(w, s.n, 'titre'); bi(w, s.x, 'explication'); checkRef(w, s.ref); if (!['AT', 'NT'].includes(s.t)) err(w, 'testament (AT/NT) manquant') }});

/* ---------- 2. Bible Emoji ---------- */
const PS = window.BFG_PERSONNAGES || [];
collection('bible-emoji', 'Bible Emoji', window.BFG_EMOJI || [], {levels:3, target:150, unit:'énigmes', textOf:x => 'émojis ' + [...String(x.e || '')].map(c => c.codePointAt(0).toString(36)).join(' '),
  catOf:x => x.s ? (ST[x.s] ? ST[x.s].cat || 'histoire' : '?') : x.p ? 'personnage' : x.k,
  each(x, w){
    if (!x.e || [...x.e.replace(/\s/g, '')].length < 2) err(w, 'émojis manquants');
    if (x.s){ if (!ST[x.s]) err(w, `histoire inconnue (${x.s})`) }
    else if (x.p){ if (!PS.some(p => p.id === x.p)) err(w, `personnage inconnu (${x.p})`) }
    else { bi(w, x.a, 'réponse'); bi(w, x.x, 'explication'); checkRef(w, x.ref); if (!['lieu', 'objet', 'livre'].includes(x.k)) err(w, `sorte inconnue (${x.k})`) }
  }});
for (const k of ['lieu', 'objet', 'livre']){ const n = (window.BFG_EMOJI || []).filter(x => x.k === k).length; if (n && n < 4) err('Bible Emoji', `il faut au moins 4 énigmes « ${k} » pour former les propositions (${n})`) }

/* ---------- 3. Qui suis-je ? ---------- */
collection('qui-suis-je', 'Qui suis-je ?', PS, {levels:3, target:100, unit:'personnages', textOf:x => x.n && x.n.fr, catOf:x => x.t,
  each(p, w){
    bi(w, p.n, 'nom'); checkRef(w, p.ref); if (!['AT', 'NT'].includes(p.t)) err(w, 'testament (AT/NT) manquant'); if (!p.e) err(w, 'portrait (émojis) manquant');
    if (!Array.isArray(p.c) || p.c.length !== 4) err(w, 'il faut exactement 4 indices (du plus difficile au plus facile)');
    else {
      // le premier mot distinctif du nom ne doit apparaître dans aucun indice (« Marie de Magdala » peut citer une autre Marie)
      const partage = ['marie', 'jean', 'simon', 'joseph', 'jacques', 'judas', 'anne', 'zacharie', 'reine'];
      const nom = norm(p.n.fr).split(' ').filter(m => !['la', 'le', 'l', 'les'].includes(m));
      const mots = nom.length > 1 && partage.includes(nom[0]) ? [] : nom.slice(0, 1).filter(m => m.length > 2);
      p.c.forEach((c, i) => { bi(w, c, 'indice ' + (i + 1)); if (c.fr && mots.some(m => norm(c.fr).split(' ').includes(m))) err(w, `l'indice ${i + 1} contient le nom du personnage`) });
    }
  }});

/* ---------- 4. Mime biblique ---------- */
collection('mime-biblique', 'Mime biblique', window.BFG_MIMES || [], {levels:3, target:150, unit:'cartes', textOf:x => x.w && x.w.fr, catOf:x => x.k,
  each(m, w){ bi(w, m.w, 'texte de la carte'); checkRef(w, m.ref); if (!m.e) err(w, 'émoji manquant'); if (!['action', 'scene', 'miracle'].includes(m.k)) err(w, `sorte inconnue (${m.k})`) }});

/* ---------- 5. Bible Mystère ---------- */
collection('bible-mystere', 'Bible Mystère', window.BFG_MYSTERES || [], {levels:3, target:100, unit:'scènes', textOf:x => x.s,
  each(m, w){
    if (!ST[m.s]) err(w, `histoire inconnue (${m.s})`);
    if (!m.bg) err(w, 'fond de scène manquant');
    if (!Array.isArray(m.it) || m.it.length < 3) err(w, 'une scène doit avoir au moins 3 éléments');
    else m.it.forEach(([e, x, y, s], i) => { if (!e || !(x >= 0 && x <= 100) || !(y >= 0 && y <= 100) || !(s > 0 && s <= 14)) err(w, `élément ${i + 1} mal placé (${e}, ${x}, ${y}, ${s})`) });
  }});

/* ---------- 6. Verset mélangé ---------- */
collection('verset-melange', 'Verset mélangé', window.BFG_VERSETS || [], {levels:3, target:100, unit:'versets', textOf:x => x.fr, catOf:x => x.cat,
  each(v, w){
    checkRef(w, v.ref);
    if (!v.fr || v.fr.split(/\s+/).length < 3) err(w, 'verset trop court pour être mélangé (moins de 3 mots)');
    if (!v.ta) warn(w, 'pas de texte tamoul : ce verset n\'est proposé qu\'en français');
    if (v.cat && window.BFG_VERSET_CATS && !window.BFG_VERSET_CATS[v.cat]) err(w, `thème inconnu (${v.cat})`);
  }});

/* ---------- 7. Vrai ou Faux ---------- */
collection('vrai-faux', 'Vrai ou Faux', window.BFG_VRAIFAUX || [], {levels:3, target:200, unit:'affirmations', textOf:x => x.s && x.s.fr, catOf:x => x.cat,
  each(v, w){
    if (typeof v.a !== 'boolean') err(w, 'réponse (vrai ou faux) manquante');
    bi(w, v.s, 'affirmation'); bi(w, v.x, 'explication'); checkRef(w, v.ref);
    if (v.x && v.x.fr && !new RegExp('^' + (v.a ? 'Vrai' : 'Faux')).test(v.x.fr)) warn(w, `l'explication devrait commencer par « ${v.a ? 'Vrai' : 'Faux'} »`);
  }});
{ const V = window.BFG_VRAIFAUX || [], t = V.filter(v => v.a).length; if (V.length && (t / V.length < .4 || t / V.length > .6)) warn('Vrai ou Faux', `déséquilibre : ${t} « vrai » sur ${V.length}`) }

/* ---------- 8. Escape Game ---------- */
const ES = window.BFG_ESCAPES || (window.BFG_ESCAPE ? [window.BFG_ESCAPE] : []);
collection('escape-game', 'Escape Game', ES, {levels:3, levelOf:x => x.level, target:5, unit:'scénarios', textOf:x => x.title && x.title.fr,
  each(s, w){
    bi(w, s.title, 'titre'); bi(w, s.story, 'histoire'); bi(w, s.goal, 'objectif'); bi(w, s.end, 'conclusion'); bi(w, s.fail, 'texte de défaite');
    if (!Array.isArray(s.doors) || s.doors.length < 5) err(w, 'un scénario doit avoir au moins 5 étapes');
    const types = new Set();
    (s.doors || []).forEach((D, i) => {
      const dw = `${w} › étape ${i + 1}`; types.add(D.type);
      bi(dw, D.title, 'titre'); bi(dw, D.text, 'énoncé'); checkRef(dw, {fr:D.ref, ta:'-'});
      const hints = D.hints || (D.hint ? [D.hint] : []); if (!hints.length) err(dw, 'aucun indice'); hints.forEach((h, k) => bi(dw, h, 'indice ' + (k + 1)));
      if (D.type === 'choice'){ if (!Array.isArray(D.opts) || D.opts.length !== 4) err(dw, 'il faut 4 propositions'); else { D.opts.forEach((o, k) => bi(dw, o, 'proposition ' + (k + 1))); if (new Set(D.opts.map(o => norm(o.fr))).size !== 4) err(dw, 'deux propositions identiques') } }
      else if (D.type === 'code'){ if (!/^\d{1,6}$/.test(D.answer || '')) err(dw, 'le code doit être un nombre de 1 à 6 chiffres') }
      else if (D.type === 'word'){ if (!/^[A-Z]{3,20}$/.test(D.answer || '')) err(dw, 'le mot doit être en majuscules sans accent (3 à 20 lettres)') }
      else if (D.type === 'order'){ if (!Array.isArray(D.items) || D.items.length < 4) err(dw, 'il faut au moins 4 éléments à ordonner'); else D.items.forEach((o, k) => bi(dw, o, 'élément ' + (k + 1))) }
      else err(dw, `type d'étape inconnu (${D.type})`);
      if (D.clues) D.clues.forEach((c, k) => bi(dw, c, 'renseignement ' + (k + 1)));
    });
    if (types.size < 3) err(w, 'énigmes trop peu variées (moins de 3 types différents)');
  }});

/* ---------- vérification du texte des versets (facultatif) ---------- */
if (val('bible')){
  const lsg = JSON.parse(fs.readFileSync(val('bible'), 'utf8')).books;
  const flat = s => norm(String(s).replace(/œ/g, 'oe').replace(/Œ/g, 'Oe').replace(/''/g, "'"));
  let n = 0;
  for (const v of window.BFG_VERSETS || []){
    const m = v.ref.fr.replace(/^Psaume /, 'Psaumes ').replace(/\s*\(extrait\)$/, '').match(/^(.+?) (\d+)\.(\d+)$/); if (!m){ warn('Verset mélangé › ' + v.id, 'référence à plusieurs versets : texte non comparé'); continue }
    const b = lsg[BOOKS.indexOf(m[1])], ch = b && b.chapters[+m[2] - 1], vs = ch && ch.verses.find(x => x.number === +m[3]);
    if (!vs){ err('Verset mélangé › ' + v.id, 'verset introuvable dans le texte de référence'); continue }
    n++;
    if (!flat(vs.text).includes(flat(v.fr))) err('Verset mélangé › ' + v.id, `le texte ne correspond pas à Louis Segond 1910 (${v.ref.fr})`);
  }
  console.log(`Texte des versets comparé à Louis Segond 1910 : ${n} versets.`);
}

/* ---------- vérification du texte tamoul des versets (facultatif) ----------
   --tamoul bible.json : fichier « Bible-Database » de la Bible tamoule Old Version (voir BIBLE_FAMILY_CONTENTS.md).
   Le texte tamoul de chaque verset doit être une partie exacte du verset source (espaces et ponctuation ignorés).
   La référence tamoule (ref.ta) désigne le ou les versets à comparer : elle peut différer de la référence
   française quand la Bible tamoule découpe autrement (« சங்கீதம் 127:1-2 »).
   ERRATA_TA : coquilles du fichier source corrigées dans les contenus, chacune recoupée avec l'édition
   de la Bible Society of India (bible.com, « TAOVBSI ») : [texte du fichier source, texte retenu]. */
const ERRATA_TA = {
  'v40-7-7':   [['Εொ', 'கொ']],                                       // caractère corrompu dans le fichier
  'v40-11-28': [['இளைப்பாருதல்', 'இளைப்பாறுதல்']],
  'v41-10-45': [['ஊழியஞ்செய்யுவும்', 'ஊழியஞ்செய்யவும்']],
  'v43-10-11': [['ஆடுகளுக்குக்காகத்', 'ஆடுகளுக்காகத்']],
  'v20-22-1':  [['ஐசுவரியத்தைப்பார்ககிலும்', 'ஐசுவரியத்தைப்பார்க்கிலும்']],
  'v23-40-31': [['புதுப்பெலனடைத்து', 'புதுப்பெலனடைந்து']],
  'v49-4-32':  [['ஒருவருக்காருவர்', 'ஒருவருக்கொருவர்']],
  'v24-29-11': [['உங்களுக்கு கொடுக்கும்படிக்கு', 'உங்களுக்குக் கொடுக்கும்படிக்கு']],
  'v45-8-28':  [['அழைக்கப்பட்டவர்களாய் தேவனிடத்தில்', 'அழைக்கப்பட்டவர்களாய்த் தேவனிடத்தில்']],
  'v44-1-8':   [['கடைசிபரியந்தமும்', 'கடைசிப்பரியந்தமும்']],
  'v19-66-1':  [['கெம்பீராய்', 'கெம்பீரமாய்']],
};
if (val('tamoul')){
  const src = JSON.parse(fs.readFileSync(val('tamoul'), 'utf8')).Book;
  const keep = s => String(s || '').replace(/ுூ/g, 'ூ').replace(/[^஀-௿]/g, '');   // lettres tamoules seulement
  let n = 0;
  for (const v of window.BFG_VERSETS || []){
    if (!v.ta) continue;
    const w = 'Verset mélangé › ' + v.id;
    const fm = v.ref.fr.replace(/^Psaume /, 'Psaumes ').replace(/\s*\(extrait\)$/, '').match(/^(.+?) \d+\./);
    const b = fm ? BOOKS.indexOf(fm[1]) : -1, m = String(v.ref.ta || '').match(/(\d+):(\d+)(?:-(\d+))?/);
    if (b < 0 || !m){ warn(w, 'référence tamoule non analysée : texte tamoul non comparé'); continue }
    const ch = src[b] && src[b].Chapter[+m[1] - 1], parts = [];
    for (let i = +m[2]; i <= +(m[3] || m[2]); i++){ const x = ch && ch.Verse[i - 1]; if (x) parts.push(x.Verse) }
    if (!parts.length){ err(w, `verset tamoul introuvable dans le texte de référence (${v.ref.ta})`); continue }
    let t = parts.join(' ');
    for (const [a, z] of ERRATA_TA[v.id] || []){ if (!t.includes(a)) err(w, `correction prévue mais absente du texte source (« ${a} »)`); t = t.split(a).join(z) }
    n++;
    const S = keep(t), T = keep(v.ta);
    if (!S.includes(T)) err(w, `le texte tamoul ne correspond pas à la Bible tamoule Old Version (${v.ref.ta})`);
    else if (!/\(பகுதி\)/.test(v.ref.ta) && T.length < S.length * .9) warn(w, `texte tamoul partiel : ajouter « (பகுதி) » à la référence tamoule (${v.ref.ta})`);
    if (/[^஀-௿\s.,;:!?()'"\-]/.test(v.ta)) err(w, 'caractère étranger dans le texte tamoul');
  }
  console.log(`Texte tamoul des versets comparé à la Bible tamoule Old Version : ${n} versets.`);
}

/* ---------- sorties ---------- */
if (opt('json')){ console.log(JSON.stringify({inventaire:inv, erreurs:errors, avertissements:warns}, null, 1)); process.exit(errors.length ? 1 : 0) }
if (opt('statuts')){
  for (const x of all) console.log([x.jeu, x.id, x.statut, String(x.texte).replace(/\s+/g, ' ').slice(0, 70)].join('\t'));
  process.exit(0);
}
const pad = (s, n) => String(s).padEnd(n);
console.log('\nINVENTAIRE DES CONTENUS — Bible Family Games\n');
for (const I of Object.values(inv)){
  const lv = Object.entries(I.niveaux).map(([l, n]) => `niv. ${l} : ${n}`).join(' · ');
  const st = Object.entries(I.statuts).map(([s, n]) => `${C.STATUS[s] ? C.STATUS[s].fr : s} : ${n}`).join(' · ');
  console.log(`${pad(I.jeu, 20)} ${pad(I.total + ' ' + I.unite, 18)} ${I.objectif ? (I.total >= I.objectif ? '✔' : '✘') + ' objectif ' + I.objectif : ''}`);
  if (lv) console.log(`${pad('', 20)} ${lv}`);
  console.log(`${pad('', 20)} tamoul → ${st}`);
}
console.log(`\n${warns.length} avertissement(s)`); warns.forEach(w => console.log('  ⚠ ' + w));
console.log(`\n${errors.length} erreur(s)`); errors.forEach(e => console.log('  ✘ ' + e));
console.log(errors.length ? '\nÀ CORRIGER avant publication.' : '\nAucune erreur bloquante.');
process.exit(errors.length ? 1 : 0);

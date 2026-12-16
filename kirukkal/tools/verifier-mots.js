#!/usr/bin/env node
/* Contrôle automatique de la base de mots de Kirukkal !
   Utilisation :
     node kirukkal/tools/verifier-mots.js            contrôle + résumé (code de sortie 1 s'il y a une erreur)
     node kirukkal/tools/verifier-mots.js --md       ajoute l'inventaire au format Markdown (pour CONTENUS_KIRUKKAL.md)
     node kirukkal/tools/verifier-mots.js --json     ajoute les statistiques en JSON
     node kirukkal/tools/verifier-mots.js chemin/words.js   contrôle un autre fichier (par exemple celui téléchargé depuis ?admin)
   Aucune dépendance : Node.js suffit. */
const fs = require('fs'), path = require('path'), vm = require('vm');

const args = process.argv.slice(2);
const file = args.find(a => !a.startsWith('--')) || path.join(__dirname, '..', 'words.js');
const LEVELS = ['', 'Découverte', 'Facile', 'Intermédiaire', 'Confirmé', 'Difficile', 'Expert', 'Challenge', 'Maître'];
const STATUTS = {t: 'À traduire', a: 'Traduit automatiquement', r: 'À relire', v: 'Validé par un locuteur compétent'};
const MIN_PAR_NIVEAU = 60;      // en dessous : avertissement (risque de répétition quand on joue sur un seul niveau)
const MIN_PAR_CATEGORIE = 15;   // en dessous : avertissement

/* Mêmes règles de normalisation que le jeu (index.html : strip / norm) */
const strip = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').trim();
const norm = s => strip(s).replace(/^(?:(?:le|la|les|un|une|des|du|the|an?)\s+|l['’]\s*)/, '').replace(/[^a-z0-9஀-௿]/g, '');
const sp = s => String(s).split(',').map(x => x.trim()).filter(Boolean);
const TAMIL = /[஀-௿]/, LATIN = /[a-z]/i;

function check(src){
  const errors = [], warns = [], words = [];
  const ctx = {window: {}};
  try { vm.runInNewContext(src, ctx) } catch (e){ return {errors: ['Le fichier ne se charge pas : ' + e.message], warns, words, cats: []} }
  const cats = ctx.window.KIRUKKAL_CATS;
  if (!Array.isArray(cats) || !cats.length) return {errors: ['window.KIRUKKAL_CATS est absent ou vide'], warns, words, cats: []};
  const catIds = new Set();
  for (const c of cats){
    for (const k of ['id', 'e', 'fr', 'ta', 'words']) if (!c[k]) errors.push(`Catégorie ${c.id || '?'} : champ « ${k} » manquant`);
    if (catIds.has(c.id)) errors.push(`Catégorie en double : ${c.id}`);
    catIds.add(c.id);
    if (c.id && !/^[a-z0-9-]+$/.test(c.id)) errors.push(`Catégorie ${c.id} : identifiant invalide (minuscules, chiffres, tirets)`);
    String(c.words || '').split('\n').forEach((line, i) => {
      if (!line.trim()) return;
      const where = `${c.id} · « ${line.slice(0, 60)} »`;
      const f = line.split('|').map(s => s.trim());
      if (f.length < 5 || f.length > 6){ errors.push(`${where} : ${f.length} champs au lieu de 5 ou 6`); return }
      const [lvS, e, frS, taS, roS, st = 'r'] = f;
      const lv = +lvS, fr = sp(frS), ta = sp(taS), ro = sp(roS);
      if (!/^[1-8]$/.test(lvS)) errors.push(`${where} : niveau « ${lvS} » hors de 1 à 8`);
      if (!e) errors.push(`${where} : image (emoji) manquante`);
      else if (/[a-z0-9]/i.test(e)) errors.push(`${where} : l'image « ${e} » n'est pas un emoji`);
      if (!fr.length){ errors.push(`${where} : mot français manquant`); return }
      if (/[`\\$]/.test(line)) errors.push(`${where} : caractère interdit (\` \\ ou $)`);
      if (!(st in STATUTS)) errors.push(`${where} : statut « ${st} » inconnu (t, a, r ou v)`);
      if (st === 't'){ if (ta.length && TAMIL.test(taS)) warns.push(`${where} : statut « à traduire » alors qu'un texte tamoul est présent`) }
      else {
        if (!ta.length) errors.push(`${where} : tamoul manquant (ou mettre le statut t = à traduire)`);
        else if (!TAMIL.test(ta[0])) errors.push(`${where} : le champ tamoul ne contient pas d'écriture tamoule`);
        if (!ro.length) errors.push(`${where} : phonétique manquante`);
        else if (TAMIL.test(roS)) errors.push(`${where} : la phonétique doit être en lettres latines`);
        else if (!LATIN.test(ro[0]) && !/[0-9]/.test(ro[0])) errors.push(`${where} : phonétique illisible`);
      }
      if (fr[0].length > 48) warns.push(`${where} : mot affiché très long (${fr[0].length} caractères)`);
      for (const list of [fr, ta, ro]){ const seen = new Set(); for (const x of list){ const k = norm(x); if (!k) errors.push(`${where} : réponse vide après normalisation (« ${x} »)`); if (seen.has(k) && k) warns.push(`${where} : réponse répétée « ${x} »`); seen.add(k) } }
      words.push({id: c.id + ':' + norm(fr[0]), cat: c.id, lv, e, fr, ta, ro, st, line});
    });
  }
  /* Doublons */
  const byId = new Map(), byFr = new Map(), byAlt = new Map(), byTa = new Map();
  for (const w of words){
    if (byId.has(w.id)) errors.push(`Identifiant en double : ${w.id}`); byId.set(w.id, w);
    const k = norm(w.fr[0]);
    if (byFr.has(k)) errors.push(`Mot en double : « ${w.fr[0]} » (${w.cat}) et « ${byFr.get(k).fr[0]} » (${byFr.get(k).cat})`); else byFr.set(k, w);
  }
  for (const w of words){
    for (const a of w.fr.slice(1)){ const k = norm(a), o = byFr.get(k); if (o && o !== w) warns.push(`Réponse acceptée « ${a} » de « ${w.fr[0]} » (${w.cat}) = mot principal « ${o.fr[0]} » (${o.cat})`) }
    for (const a of w.fr){ const k = norm(a); if (!byAlt.has(k)) byAlt.set(k, w) }
    if (w.st !== 't'){ const k = norm(w.ta[0]); if (byTa.has(k) && byTa.get(k) !== w) warns.push(`Même mot tamoul « ${w.ta[0]} » pour « ${w.fr[0]} » (${w.cat}) et « ${byTa.get(k).fr[0]} » (${byTa.get(k).cat})`); else byTa.set(k, w) }
  }
  /* Répartition */
  const perLv = Array(9).fill(0); words.forEach(w => perLv[w.lv]++);
  for (let l = 1; l <= 8; l++) if (perLv[l] < MIN_PAR_NIVEAU) warns.push(`Niveau ${l} (${LEVELS[l]}) : seulement ${perLv[l]} mots (minimum conseillé ${MIN_PAR_NIVEAU})`);
  for (const c of cats){ const n = words.filter(w => w.cat === c.id).length; if (n < MIN_PAR_CATEGORIE) warns.push(`Catégorie ${c.id} : seulement ${n} mots (minimum conseillé ${MIN_PAR_CATEGORIE})`) }
  return {errors, warns, words, cats, perLv};
}

function stats(r){
  const perCat = r.cats.map(c => { const ws = r.words.filter(w => w.cat === c.id); const lv = Array(9).fill(0); ws.forEach(w => lv[w.lv]++); return {id: c.id, e: c.e, fr: c.fr, n: ws.length, lv: lv.slice(1)} });
  const st = {}; for (const k in STATUTS) st[k] = r.words.filter(w => w.st === k).length;
  return {total: r.words.length, categories: r.cats.length, parNiveau: r.perLv.slice(1), parCategorie: perCat, statuts: st};
}
function markdown(r){
  const s = stats(r);
  let md = `| Catégorie | Total | ${LEVELS.slice(1).map((n, i) => `N${i + 1}`).join(' | ')} |\n|---|---:|${'---:|'.repeat(8)}\n`;
  for (const c of s.parCategorie) md += `| ${c.e} ${c.fr} (\`${c.id}\`) | ${c.n} | ${c.lv.join(' | ')} |\n`;
  md += `| **Total** | **${s.total}** | ${s.parNiveau.map(n => `**${n}**`).join(' | ')} |\n\n`;
  md += `| Statut de la traduction tamoule | Mots |\n|---|---:|\n` + Object.entries(STATUTS).map(([k, n]) => `| ${n} (\`${k}\`) | ${s.statuts[k]} |`).join('\n') + '\n';
  return md;
}

if (require.main === module){
  const r = check(fs.readFileSync(file, 'utf8'));
  if (r.words.length){
    const s = stats(r);
    console.log(`Fichier : ${file}`);
    console.log(`${s.total} mots · ${s.categories} catégories`);
    console.log('Par niveau : ' + s.parNiveau.map((n, i) => `N${i + 1} ${LEVELS[i + 1]} ${n}`).join(' · '));
    console.log('Statuts : ' + Object.entries(STATUTS).map(([k, n]) => `${n} ${s.statuts[k]}`).join(' · '));
    if (args.includes('--md')) console.log('\n' + markdown(r));
    if (args.includes('--json')) console.log(JSON.stringify(s));
  }
  if (r.warns.length){ console.log(`\n${r.warns.length} avertissement(s) :`); r.warns.forEach(w => console.log('  ⚠ ' + w)) }
  if (r.errors.length){ console.log(`\n${r.errors.length} ERREUR(S) :`); r.errors.forEach(e => console.log('  ✖ ' + e)); process.exit(1) }
  console.log('\n✔ Aucune erreur.');
}
module.exports = {check, stats, markdown, norm, strip, LEVELS, STATUTS};

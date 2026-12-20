/* Génère RAPPORT_TESTS.md et GRILLE_RECETTE.md à partir de tests/results/*.json.
   Règle d'or : un statut n'est écrit que s'il vient d'un test réellement exécuté.
   - Les tests automatisés sont des SIMULATIONS (une machine, Chromium, relais locaux).
   - Les tests réels (vrais appareils) viennent uniquement de tests/recette-reelle.json,
     rempli à la main après un vrai essai. Sans lui : « non exécuté ».
     node report.js */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), RES = path.join(__dirname, 'results');
const read = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')) } catch(e){ return null } };
const esc = s => String(s == null ? '' : s).replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ').trim();
const SUITES = [
  ['unit', 'Calculs de la soirée (tests unitaires)', 'node unit.test.js'],
  ['canal', 'Chiffrement de bout en bout : brique canal.js (Node)', 'node canal.test.js'],
  ['charge', 'Charge : 2, 5, 10, 20, 30 joueurs et 31e joueur', 'node charge.test.js'],
  ['soiree', 'Soirée multijeux de bout en bout', 'node soiree.test.js'],
  ['resistance', 'Résistance : coupures, rechargements, doublons, pannes de relais', 'node resistance.test.js'],
  ['securite', 'Sécurité et cohérence : messages forgés, secrets', 'node securite.test.js'],
  ['intrusion', 'Intrusion : écoute du relais, usurpation, rejeu (chiffrement)', 'node intrusion.test.js'],
  ['acces', 'Code d\'accès et page de bienvenue', 'node acces.test.js'],
  ['organisateur', 'Organisateur seul aux commandes : co-animateur, « Passer » (Chut !, Petit Bac)', 'node organisateur.test.js'],
  ['famille', 'Page 2 : téléphones (QR, buzzers, mot secret, vidéo), modes de jeu, musique', 'node famille-telephones.test.js'],
  ['correctifs', 'Correctifs du 19/12 : fermetures du salon, vote Kallan, trafic Kallan, dessins Kirukkal, Duel, écran allumé', 'node correctifs.test.js'],
  ['ecrans', 'Multi-écrans : télé, téléphones, tablette', 'node ecrans.test.js'],
  ['endurance', 'Endurance : parties enchaînées', 'node endurance.test.js'],
];
const files = fs.existsSync(RES) ? fs.readdirSync(RES).filter(f => f.endsWith('.json')).map(f => ({f, d:read(path.join(RES, f))})).filter(x => x.d) : [];
files.sort((a, b) => String(a.d.date).localeCompare(String(b.d.date)));

/* Lignes des suites : la dernière exécution d'un identifiant fait foi ; on garde la trace d'un échec antérieur. */
const byId = new Map();
for (const {d} of files) for (const r of d.rows || []){
  const prev = byId.get(r.id), suite = String(d.suite).split('-')[0];
  const row = {...r, suite, date:d.date, nature:d.nature || 'simulation'};
  if (prev && prev.statut === 'échoué' && r.statut === 'réussi') row.avant = `premier essai échoué (${prev.anomalie || prev.obtenu}), puis réussi`;
  else if (prev && prev.avant) row.avant = prev.avant;
  byId.set(r.id, row);
}
const rows = [...byId.values()];
/* Tests de règles (tests/regles/*.js) et tests des autres dossiers : listes de vérifications. */
const checks = files.filter(x => x.d.checks).map(x => ({suite:x.d.suite, date:x.d.date, duree:x.d.duree, checks:x.d.checks}));
const fixes = read(path.join(__dirname, 'corrections.json')) || {};
const reel = read(path.join(__dirname, 'recette-reelle.json')) || {};
const notes = fs.existsSync(path.join(__dirname, 'rapport-notes.md')) ? fs.readFileSync(path.join(__dirname, 'rapport-notes.md'), 'utf8').trim() : '';
const norm = j => /^KIRUKKAL/i.test(j) ? 'KIRUKKAL !' : /^BIBLE FAMILY/i.test(j) ? 'BIBLE FAMILY GAMES' : j;
const count = (l, s) => l.filter(r => r.statut === s).length;
const sum = l => `${count(l, 'réussi')} réussis, ${count(l, 'échoué')} échoués, ${count(l, 'non applicable')} non applicables, ${count(l, 'non exécuté')} non exécutés`;
const icon = s => ({'réussi':'✅ réussi', 'échoué':'❌ échoué', 'non applicable':'➖ non applicable', 'non exécuté':'⬜ non exécuté'}[s] || s);
const proof = p => !p ? '' : /\.(jpg|png)$/.test(p) ? `[capture](${p})` : '`' + p + '`';
const fixOf = r => { const k = Object.keys(fixes).filter(k => r.id === k || (k.endsWith('*') && r.id.startsWith(k.slice(0, -1)))); return k.map(x => fixes[x]).join(' ') };
const last = files.length ? files[files.length - 1].d.date : '';
const day = d => d ? new Date(d).toISOString().slice(0, 16).replace('T', ' ') + ' UTC' : '';

/* ------------------------------ RAPPORT_TESTS.md ------------------------------ */
let R = `# Rapport de tests

Généré par \`tests/report.js\` à partir des résultats enregistrés dans \`tests/results/\`. Dernière exécution prise en compte : ${day(last)}.

## À lire d'abord

- **Tous les tests de ce rapport sont des simulations automatisées** : une seule machine (4 cœurs), des navigateurs Chromium sans écran pilotés par Playwright, chaque « téléphone » étant un navigateur séparé avec son propre stockage, reliés par deux relais MQTT locaux (aedes).
- **Aucun test réel n'a été fait** : ni vrais téléphones, ni vraie télévision, ni Wi-Fi, ni relais publics HiveMQ / EMQX. L'environnement de travail ne peut pas les joindre. La grille \`GRILLE_RECETTE.md\` liste ce qu'il reste à jouer en vrai.
- Un test « réussi » veut dire : le scénario a été réellement exécuté dans la simulation et le résultat obtenu correspond à l'attendu. Un test qui n'a pas tourné est marqué « non exécuté ».
- Pour rejouer : \`cd tests && npm install && npm test\` (voir \`tests/README.md\`).

## Synthèse

| Suite | Commande | Résultat |
|---|---|---|
`;
for (const [k, label, cmd] of SUITES){ const l = rows.filter(r => r.suite === k); R += `| ${label} | \`${cmd}\` | ${l.length ? sum(l) : 'non exécutée'} |\n` }
const ck = checks.flatMap(c => c.checks);
R += `| Règles des jeux, présence, tests propres à Kirukkal et à Bible (${checks.length} scripts) | \`node run.js regles kirukkal-niveaux bible bible-quiz\` | ${ck.filter(c => c.ok).length} vérifications réussies, ${ck.filter(c => !c.ok).length} échouées |\n`;
R += `\nTotal des tests identifiés : **${sum(rows)}** (${rows.length} tests), plus ${ck.length} vérifications de règles.\n\n`;
R += `### Par jeu\n\n| Jeu | Réussis | Échoués | Non applicables | Non exécutés |\n|---|---|---|---|---|\n`;
for (const j of [...new Set(rows.map(r => norm(r.jeu)))]){ const l = rows.filter(r => norm(r.jeu) === j); R += `| ${j} | ${count(l, 'réussi')} | ${count(l, 'échoué')} | ${count(l, 'non applicable')} | ${count(l, 'non exécuté')} |\n` }
const ko = rows.filter(r => r.statut === 'échoué');
R += `\n### Tests en échec\n\n` + (ko.length ? ko.map(r => `- **${r.id}** (${r.jeu}) : ${esc(r.scenario)}. Obtenu : ${esc(r.obtenu)}. ${esc(r.anomalie)}`).join('\n') : 'Aucun test en échec dans la dernière exécution.') + '\n';
const re = rows.filter(r => r.avant);
if (re.length) R += `\n### Tests réussis après un premier échec\n\n` + re.map(r => `- **${r.id}** : ${esc(r.avant)}. ${esc(fixOf(r))}`).join('\n') + '\n';
if (notes) R += '\n' + notes + '\n';
R += `\n## Détail des tests\n`;
for (const [k, label] of SUITES){
  const l = rows.filter(r => r.suite === k); if (!l.length) continue;
  R += `\n### ${label}\n\n| ID | Jeu | Scénario | Joueurs | Résultat attendu | Résultat obtenu | Statut | Durée | Anomalie | Preuve |\n|---|---|---|---|---|---|---|---|---|---|\n`;
  for (const r of l) R += `| ${r.id} | ${esc(r.jeu)} | ${esc(r.scenario)} | ${r.joueurs} | ${esc(r.attendu)} | ${esc(r.obtenu)} | ${icon(r.statut)} | ${r.duree} s | ${esc(r.anomalie) || (r.avant ? esc(r.avant) : '')} | ${proof(r.preuve)} |\n`;
}
R += `\n### Règles des jeux et brique de présence\n\nScripts repris des livraisons précédentes (\`tests/regles/\`) et tests propres à Kirukkal (\`kirukkal/tests/\`) et à Bible Family Games (\`bible-games/tests/\`), écrits par les fils de ces jeux. Chaque ligne est une vérification réellement exécutée.\n`;
for (const c of checks){
  R += `\n<details><summary><b>${c.suite}</b> : ${c.checks.filter(x => x.ok).length} / ${c.checks.length} réussies (${c.duree} s, ${day(c.date)})</summary>\n\n`;
  R += c.checks.map(x => `- ${x.ok ? '✅' : '❌'} ${esc(x.what)}`).join('\n') + '\n\n</details>\n';
}
fs.writeFileSync(path.join(ROOT, 'RAPPORT_TESTS.md'), R);

/* ------------------------------ GRILLE_RECETTE.md ------------------------------ */
const M = require('./recette.js');
const head = `| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |\n|---|---|---|---|---|---|---|---|---|---|---|\n`;
const line = r => `| ${r.id} | ${esc(r.jeu)} | ${esc(r.fonction)} | ${esc(r.scenario)} | ${esc(r.attendu)} | ${esc(r.obtenu)} | ${r.joueurs == null ? '' : r.joueurs} | ${icon(r.statut)} | ${esc(r.anomalie)} | ${proof(r.preuve)} | ${esc(r.fix || '')} |\n`;
const man = M.rows.map(r => ({...r, obtenu:'', joueurs:'', statut:'non exécuté', anomalie:'', preuve:'', ...(reel[r.id] || {})}));
let G = `# Grille de recette

Générée par \`tests/report.js\`. Deux parties, à ne pas confondre :

1. **Recette automatisée (simulation)** : ce qui a réellement tourné sur une machine, avec des navigateurs simulant la télé et les téléphones et des relais locaux. Dernière exécution : ${day(last)}.
2. **Recette réelle** : ce qu'il faut jouer avec de vrais téléphones, une vraie télé et les relais publics. **Rien n'y est coché tant qu'un test réel n'a pas eu lieu.** À ce jour : ${count(man, 'non exécuté')} lignes sur ${man.length} non exécutées.

Pour enregistrer un test réel : ajouter la ligne dans \`tests/recette-reelle.json\` puis relancer \`node tests/report.js\`.

## 1. Recette automatisée (simulation)

Bilan : ${sum(rows)}.
`;
const jeux = ['CHUT !', 'KALLAN !', 'PETIT BAC', 'KIRUKKAL !', 'BIBLE FAMILY GAMES', 'SOIRÉE'];
const seen = new Set();
for (const j of [...jeux, ...new Set(rows.map(r => norm(r.jeu)).filter(j => !jeux.includes(j)))]){
  const l = rows.filter(r => norm(r.jeu) === j); if (!l.length) continue; l.forEach(r => seen.add(r.id));
  G += `\n### ${j}\n\n${sum(l)}.\n\n` + head + l.map(r => line({...r, fix:fixOf(r) || (r.avant ? r.avant : '')})).join('');
}
G += `\n## 2. Recette réelle (vrais appareils) : à faire

Statuts possibles : ⬜ non exécuté, ✅ réussi, ❌ échoué. Noter le nombre de joueurs, les appareils utilisés et une preuve (photo, vidéo, note datée).
`;
for (const [k, jeu] of M.JEUX){ const l = man.filter(r => r.bloc === 'jeu' && r.jeu === jeu); G += `\n### Grille fonctionnelle : ${jeu}\n\n` + head + l.map(line).join('') }
G += `\n### Grilles des 8 jeux de Bible Family Games\n`;
for (const [, name] of M.BIBLE){ const l = man.filter(r => r.jeu === 'Bible : ' + name); G += `\n#### ${name}\n\n` + head + l.map(line).join('') }
const sec = man.filter(r => r.bloc === 'securite');
if (sec.length) G += `\n### Chiffrement des échanges (tous les jeux, voir SECURITE.md)\n\n` + head + sec.map(line).join('');
const acc = man.filter(r => r.bloc === 'acces');
if (acc.length) G += `\n### Code d'accès et page de bienvenue (voir SECURITE.md § 6)\n\n` + head + acc.map(line).join('');
const sr = man.filter(r => r.bloc === 'soiree');
G += `\n### Checklist de la soirée multijeux\n\nUne case n'est cochée que si la ligne a été jouée en vrai.\n\n` + sr.map(r => `- [${r.statut === 'réussi' ? 'x' : ' '}] **${r.id}** ${r.fonction} : ${r.scenario}. Attendu : ${r.attendu}.${r.statut === 'échoué' ? ' ❌ ' + esc(r.anomalie) : ''}`).join('\n') + '\n\n' + head + sr.map(line).join('');
fs.writeFileSync(path.join(ROOT, 'GRILLE_RECETTE.md'), G);
console.log(`RAPPORT_TESTS.md et GRILLE_RECETTE.md générés : ${sum(rows)} ; ${ck.filter(c => c.ok).length}/${ck.length} vérifications de règles ; recette réelle ${count(man, 'non exécuté')}/${man.length} non exécutées.`);

/* Lance toute la campagne, une suite après l'autre (les suites saturent déjà la machine),
   puis régénère RAPPORT_TESTS.md et GRILLE_RECETTE.md.
     node run.js              toute la campagne (environ 1 h)
     node run.js rapide       sans la charge à 20 / 30 joueurs ni l'endurance
     node run.js unit soiree  seulement les suites nommées */
const {spawnSync} = require('child_process'), path = require('path'), fs = require('fs');
const args = process.argv.slice(2), rapide = args.includes('rapide'), only = args.filter(a => a !== 'rapide');
const SUITES = [
  ['unit', 'unit.test.js', []],
  ['regles', null, []],
  ['charge', 'charge.test.js', rapide ? ['N=2,5,10'] : []],
  ['soiree', 'soiree.test.js', []],
  ['resistance', 'resistance.test.js', []],
  ['securite', 'securite.test.js', []],
  ['ecrans', 'ecrans.test.js', []],
  ['endurance', 'endurance.test.js', rapide ? ['MIN=3'] : []],
  ['kirukkal-niveaux', '../kirukkal/tests/niveaux.test.js', []],
  ['bible', '../bible-games/tests/games.test.js', []],
];
const NM = [path.join(__dirname, 'node_modules'), '/home/user/tdeps/node_modules'].filter(fs.existsSync);
const env = {...process.env, NODE_PATH:[...NM, process.env.NODE_PATH || ''].filter(Boolean).join(path.delimiter)};
let bad = 0;
const go = (file, a, cwd) => { console.log('\n===== ' + file + ' ' + a.join(' ')); const r = spawnSync(process.execPath, [file, ...a], {cwd, env, stdio:'inherit'}); if (r.status) bad++ };
for (const [name, file, a] of SUITES){
  if (only.length && !only.includes(name)) continue;
  if (name === 'regles'){ for (const f of fs.readdirSync(path.join(__dirname, 'regles')).filter(f => !['h.js', 'games.js'].includes(f)).sort()) go(f, [], path.join(__dirname, 'regles')); continue }
  if (!fs.existsSync(path.join(__dirname, file))){ console.log('(suite absente : ' + file + ')'); continue }
  go(path.basename(file), a, path.dirname(path.join(__dirname, file)));
}
go('report.js', [], __dirname);
console.log(bad ? `\n${bad} suite(s) avec au moins un échec : voir RAPPORT_TESTS.md` : '\nToutes les suites lancées sont réussies.');
process.exit(bad ? 1 : 0);

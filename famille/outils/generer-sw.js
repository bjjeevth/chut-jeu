#!/usr/bin/env node
/* Régénère la liste des fichiers gardés hors ligne dans famille/sw.js et change sa version.
   À lancer depuis la racine du dépôt après tout ajout ou modification de fichier dans famille/ :
     node famille/outils/generer-sw.js
   Fichiers exclus : outils/, tests/, documents .md, et sw.js lui-même. */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const RACINE = path.join(__dirname, '..');
const EXCLUS = /^(outils|tests)\/|\.(md|txt)$|^sw\.js$|(^|\/)\./;

function lister(dossier){
  return fs.readdirSync(path.join(RACINE, dossier), {withFileTypes:true}).flatMap(d => {
    const rel = dossier ? dossier + '/' + d.name : d.name;
    if (EXCLUS.test(rel) || EXCLUS.test(rel + '/')) return [];
    return d.isDirectory() ? lister(rel) : [rel];
  });
}
const fichiers = lister('').sort();
const hash = crypto.createHash('sha1');
fichiers.forEach(f => { hash.update(f); hash.update(fs.readFileSync(path.join(RACINE, f))) });
const version = 'chut-jeu-famille-' + hash.digest('hex').slice(0, 10);
/* Les pages sont demandées par leur dossier (« logo-mystere/ ») : on garde l'adresse du dossier. */
const urls = fichiers.map(f => './' + f.replace(/(^|\/)index\.html$/, '$1'));

const sw = path.join(RACINE, 'sw.js');
let src = fs.readFileSync(sw, 'utf8');
src = src.replace(/const VERSION = '[^']*';/, `const VERSION = '${version}';`)
         .replace(/const FICHIERS = \[[\s\S]*?\];/, `const FICHIERS = [\n${urls.map(u => `  '${u}',`).join('\n')}\n];`);
fs.writeFileSync(sw, src);
const taille = fichiers.reduce((t, f) => t + fs.statSync(path.join(RACINE, f)).size, 0);
console.log(`${version} : ${urls.length} fichiers, ${(taille / 1024).toFixed(0)} Ko`);

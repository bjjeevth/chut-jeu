/* Code d'accès (acces/) dans les tests.
   - session(ctx) : les pages gardées (jeux/, famille/) s'ouvrent comme pour quelqu'un qui a déjà tapé
     le code sur cet appareil. Le code n'est pas nécessaire : seule la version de acces/config.js est lue.
   - configTest(code) : un acces/config.js de test pour un code connu (servi à la place du vrai
     par page.route), pour vérifier l'écran de bienvenue sans jamais connaître le vrai code. */
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const ROOT = path.resolve(__dirname, '../..');
function config(){ const s = {window:{}}; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'acces/config.js'), 'utf8'), s); return s.window.CHUTJEU_ACCES }
async function session(ctx, heures = 6){
  const v = config().version;
  await ctx.addInitScript(([v, ms]) => { try { if (!localStorage.getItem('chutjeu-acces')) localStorage.setItem('chutjeu-acces', JSON.stringify({v, exp: Date.now() + ms})) } catch(e){} }, [v, heures * 3600e3]);
}
const normaliser = c => String(c).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
function configTest(code, o = {}){
  const sel = crypto.randomBytes(16).toString('base64'), iterations = o.iterations || 310000;
  const empreinte = crypto.pbkdf2Sync(Buffer.from(normaliser(code)), Buffer.from(sel, 'base64'), iterations, 32, 'sha256').toString('base64');
  const c = {version: o.version || 7, sel, empreinte, iterations, heures: o.heures || 12};
  return {c, js: 'window.CHUTJEU_ACCES = ' + JSON.stringify(c) + ';'};
}
module.exports = {config, session, configTest, normaliser};

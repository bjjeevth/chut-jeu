/* Outils des tests automatisés de la page 2 « Jeux en famille ».
   - un petit serveur de fichiers statiques (comme GitHub Pages) sur 127.0.0.1 ;
   - un « joueur automatique » qui mène une partie jusqu'au podium en lisant l'écran ;
   - quelques vérifications communes.
   Tout ceci est une SIMULATION dans Chromium sans écran : ce n'est pas un test sur de vrais appareils. */
const http = require('http'), fs = require('fs'), path = require('path');

let playwright;
try { playwright = require('playwright') }
catch (e){ playwright = require(path.join(require('child_process').execSync('npm root -g').toString().trim(), 'playwright')) }

const RACINE = path.resolve(__dirname, '..', '..');
const TYPES = {'.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.json':'application/json',
  '.png':'image/png', '.jpg':'image/jpeg', '.svg':'image/svg+xml', '.woff2':'font/woff2', '.mp3':'audio/mpeg', '.wav':'audio/wav', '.ogg':'audio/ogg', '.txt':'text/plain; charset=utf-8', '.md':'text/markdown; charset=utf-8'};

/* Serveur statique : / → racine du dépôt, servie sous /chut-jeu/ comme sur GitHub Pages. */
function serveur(){
  return new Promise(ok => {
    const srv = http.createServer((req, rep) => {
      let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (!p.startsWith('/chut-jeu/')){ rep.writeHead(404); return rep.end('404') }
      p = p.slice('/chut-jeu'.length);
      let f = path.join(RACINE, p);
      if (!f.startsWith(RACINE)){ rep.writeHead(403); return rep.end() }
      try {
        if (fs.statSync(f).isDirectory()){
          if (!p.endsWith('/')){ rep.writeHead(301, {Location:'/chut-jeu' + p + '/'}); return rep.end() }
          f = path.join(f, 'index.html');
        }
        const data = fs.readFileSync(f);
        rep.writeHead(200, {'Content-Type':TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control':'no-cache'});
        rep.end(req.method === 'HEAD' ? undefined : data);
      } catch (e){ rep.writeHead(404, {'Content-Type':'text/plain'}); rep.end('404') }
    });
    srv.listen(0, '127.0.0.1', () => ok({srv, base:`http://127.0.0.1:${srv.address().port}/chut-jeu/`}));
  });
}

const attendre = ms => new Promise(r => setTimeout(r, ms));
const PRENOMS = ['Alice', 'Bruno', 'Chloé', 'David', 'Emma', 'Farid', 'Gina', 'Hugo', 'Inès', 'Jules', 'Kavya', 'Léo', 'Maya', 'Nathan', 'Olivia', 'Priya', 'Quentin', 'Rania', 'Sami', 'Tara', 'Ugo', 'Vanessa'];
const joueurs = n => PRENOMS.slice(0, n);
const conseil = n => n <= 5 ? [2] : n <= 8 ? [2, 3] : n <= 12 ? [3] : [4];

/* Réglages courts pour que les parties complètes tiennent en quelques minutes. */
const COURT = {
  'logo-mystere':{nb:10, auto:6},
  'grand-quiz':{tours:1, lecture:0, temps:30},
  'devine-moi':{tours:1, temps:'court'},
  'oeil-de-lynx':{questions:2, temps:15},
  'blind-test':{questions:3, source:'melodies'},
};
const JEUX = Object.keys(COURT);

/* Ouvre une page et enregistre les erreurs JavaScript et les requêtes vers d'autres sites. */
async function ouvrir(ctx, url, journal){
  const p = await ctx.newPage();
  p.on('pageerror', e => journal.erreurs.push(`${url} : ${e.message}`));
  p.on('console', m => { if (m.type() === 'error') journal.erreurs.push(`${url} (console) : ${m.text()}`) });
  /* Seules les pages de la Page 2 sont surveillées (la Page 1 charge sa police chez Google, ce qui n'est pas modifié). */
  p.on('request', r => { const u = r.url(); if (p.url().includes('/famille/') && !u.startsWith(journal.base) && !u.startsWith('data:') && !u.startsWith('blob:')) journal.externes.push(u) });
  await p.goto(url);
  return p;
}

/* Prépare une partie : joueurs → équipes → réglages → présentation → lancement. */
async function preparer(p, id, n, {cfg = {}, nbEquipes} = {}){
  await p.evaluate(({id, liste, cfg}) => {
    localStorage.clear();
    localStorage.setItem('famille-joueurs', JSON.stringify(liste));
    localStorage.setItem('famille-prefs', JSON.stringify({volume:.8, muet:false, lite:false, telephones:false}));
    localStorage.setItem('famille-mode', JSON.stringify('equipes'));       // parties en équipes (les modes solo / chacun pour soi ont leurs propres tests)
    localStorage.setItem('famille-cfg-' + id, JSON.stringify(cfg));
  }, {id, liste:joueurs(n), cfg});
  await p.reload();
  await p.click('[data-a=nouvelle]');
  await p.click('[data-a=suite]');
  if (nbEquipes) await p.click(`[data-nb="${nbEquipes}"]`);
  const eq = await p.evaluate(() => Famille.__etat().equipes);
  await p.click('[data-a=suite]');
  await p.waitForSelector('.fx-reglages'); await p.click('[data-a=suite]');
  await p.waitForSelector('[data-a=go]');
  return eq;
}

/* Joueur automatique : lit l'écran et agit comme un organisateur pressé (touches et clics). */
async function jouer(p, {maxMs = 8 * 60e3, hasard = Math.random} = {}){
  const t0 = Date.now(); let actions = 0, dessine = false, fenetres = 0;
  await p.evaluate(() => {
    const h = Famille.etat.histo; window.__registre = window.__registre || [];
    if (!h.__suivi){ const o = h.push; h.push = function(x){ window.__registre.push(x); return o.apply(this, arguments) }; h.__suivi = true }
  });
  while (Date.now() - t0 < maxMs){
    await attendre(180);
    const st = await p.evaluate(() => {
      const E = Famille.__etat();
      if (!Famille.etat.histo.__suivi){ const h = Famille.etat.histo, o = h.push; h.push = function(x){ window.__registre.push(x); return o.apply(this, arguments) }; h.__suivi = true }
      return {ecran:E.ecran, pause:E.enPause, ban:!!document.querySelector('.fx-banniere'), fen:!!document.querySelector('.fx-fenetre'),
        buzz:[...document.querySelectorAll('#fxBuzz:not([hidden]) [data-b]:not([disabled])')].map(b => +b.dataset.b),
        qcm:document.querySelectorAll('.fx-qcm.actif button:not([disabled])').length,
        cases:document.querySelectorAll('.ol-g.actif .ol-case').length, choix:0,
        toile:!!document.querySelector('.dm-toile canvas'),
        touches:[...document.querySelectorAll('#fxBas button:not([disabled]) .kbd')].map(k => k.textContent.trim())};
    });
    if (st.ecran !== 'jeu') return {fini:st.ecran === 'fin', actions, ms:Date.now() - t0, fenetres};
    actions++;
    if (st.ban){ await p.keyboard.press('Enter'); continue }
    if (st.fen){ fenetres++; await p.click('.fx-fenetre button:not([disabled])'); continue }
    if (st.buzz.length){ if (hasard() < .7) await p.keyboard.press(String(st.buzz[Math.floor(hasard() * st.buzz.length)] + 1)); else await attendre(400); continue }
    if (st.qcm){ const bs = await p.$$('.fx-qcm.actif button:not([disabled])'); await bs[Math.floor(hasard() * bs.length)].click().catch(() => {}); continue }
    if (st.cases){ const cs = await p.$$('.ol-g.actif .ol-case'); await cs[Math.floor(hasard() * cs.length)].click().catch(() => {}); continue }
    if (st.toile && !dessine){
      dessine = true;
      const bb = await (await p.$('.dm-toile canvas')).boundingBox();
      await p.mouse.move(bb.x + bb.width * .3, bb.y + bb.height * .3); await p.mouse.down();
      await p.mouse.move(bb.x + bb.width * .7, bb.y + bb.height * .6, {steps:10}); await p.mouse.up();
    }
    if (!st.toile) dessine = false;
    if (st.touches.includes('O')){ const r = hasard(); await p.keyboard.press(r < .6 ? 'o' : (r < .75 && st.touches.includes('A')) ? 'a' : st.touches.includes('N') ? 'n' : 'o'); continue }
    await p.keyboard.press('Enter');
  }
  return {fini:false, actions, ms:Date.now() - t0, fenetres, delai:true};
}

/* Vérifie l'écran de fin : podium, classement, scores = somme des points enregistrés. */
async function verifierFin(p){
  await attendre(3200);
  return p.evaluate(() => {
    const E = Famille.__etat(), reg = window.__registre || [];
    const somme = E.scores.map((_, i) => reg.filter(h => h.eq === i).reduce((t, h) => t + h.n, 0));
    const lignes = [...document.querySelectorAll('.fx-classement > div')].map(d => +d.lastElementChild.textContent.replace(/\D/g, ''));
    const marches = [...document.querySelectorAll('.fx-marche')].map(m => ({pts:+m.querySelector('.pts').textContent.replace(/\D/g, ''), h:m.querySelector('.bloc').getBoundingClientRect().height, rang:m.querySelector('.rang').textContent}));
    const tri = [...E.scores].sort((a, b) => b - a);
    const hauteursOk = marches.every(a => marches.every(b => a.pts <= b.pts || a.h >= b.h - 1));
    const boutons = ['rejouer', 'page2', 'accueil'].map(k => !!document.querySelector(`[data-a=${k}], [data-nav=${k}]`));
    return {scores:E.scores, somme, sommeOk:somme.every((s, i) => s === E.scores[i]), classementOk:JSON.stringify(lignes) === JSON.stringify(tri),
      nbMarches:marches.length, hauteursOk, titre:document.querySelector('.fx-gagnant')?.textContent, boutonsOk:boutons.every(Boolean),
      pointsAnormaux:reg.filter(h => !Number.isInteger(h.n) || Math.abs(h.n) > 2000 || h.n % 5 !== 0).length, nbPoints:reg.length};
  });
}

/* Fichier WAV de test (un simple son de 6 s), pour « Mes extraits ». */
function wavTest(fichier, sec = 6){
  const fr = 16000, n = fr * sec, buf = Buffer.alloc(44 + n * 2);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(fr, 24); buf.writeUInt32LE(fr * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) buf.writeInt16LE(Math.round(Math.sin(i / fr * 2 * Math.PI * (330 + 110 * Math.floor(i / fr))) * 8000), 44 + i * 2);
  fs.writeFileSync(fichier, buf);
}

module.exports = {playwright, RACINE, serveur, attendre, joueurs, conseil, COURT, JEUX, ouvrir, preparer, jouer, verifierFin, wavTest};

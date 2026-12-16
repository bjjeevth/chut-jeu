#!/usr/bin/env node
/* Tests automatisés de Kirukkal ! : base de mots, 8 niveaux, progression, anti-répétition, page « Gérer les mots ».
   Ce sont des SIMULATIONS : une télé et des téléphones simulés dans un navigateur sans écran (mode ?local,
   sans passer par les relais MQTT). Elles ne remplacent pas un essai réel sur de vrais téléphones.

   Préparation (une fois) :   npm install playwright mqtt qrcode-generator   &&   npx playwright install chromium
   Lancement :                node kirukkal/tests/niveaux.test.js
   Options :  SHOTS=dossier  enregistre des captures d'écran ;  TDEPS=dossier/node_modules  où trouver mqtt et qrcode-generator. */
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..', '..');
const {check: checkWords, stats} = require('../tools/verifier-mots.js');
const {chromium} = require('playwright');
const SHOTS = process.env.SHOTS || '';
const find = (mod, file) => { for (const base of [process.env.TDEPS, path.join(ROOT, 'node_modules'), '/home/user/tdeps/node_modules'].filter(Boolean)){ const f = path.join(base, mod, file); if (fs.existsSync(f)) return fs.readFileSync(f) } return null };
const CDN = {'mqtt.min.js': find('mqtt', 'dist/mqtt.min.js'), 'qrcode.js': find('qrcode-generator', 'dist/qrcode.js')};
const MIME = {'.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.png':'image/png'};
const results = []; let failed = 0;
const check = (ok, id, what) => { results.push({id, ok: !!ok, what}); if (!ok) failed++; console.log(`${ok ? 'OK  ' : 'FAIL'} ${id} ${what}`) };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const F = {force: true};

(async () => {
  /* ---------- 1. Contrôle de la base de mots (sans navigateur) ---------- */
  const r = checkWords(fs.readFileSync(path.join(ROOT, 'kirukkal', 'words.js'), 'utf8')), s = stats(r);
  check(r.errors.length === 0, 'KIR-D01', `base de mots sans erreur (${r.errors.length} erreur(s)${r.errors[0] ? ' : ' + r.errors[0] : ''})`);
  check(s.total >= 1000, 'KIR-D02', `au moins 1 000 mots (${s.total})`);
  check(s.parNiveau.every(n => n >= 60), 'KIR-D03', `au moins 60 mots dans chacun des 8 niveaux (${s.parNiveau.join(', ')})`);
  check(s.statuts.v === 0 && s.statuts.r === s.total, 'KIR-D04', `aucune traduction tamoule marquée « validée » sans relecture (${s.statuts.r} à relire, ${s.statuts.v} validées)`);

  /* ---------- 2. Parties simulées ---------- */
  const srv = http.createServer((q, res) => { let p = decodeURIComponent(q.url.split('?')[0]); let f = path.join(ROOT, p); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!f.startsWith(ROOT) || !fs.existsSync(f)){ res.writeHead(404); res.end(); return } res.writeHead(200, {'content-type': MIME[path.extname(f)] || 'application/octet-stream'}); res.end(fs.readFileSync(f)) });
  await new Promise(ok => srv.listen(0, ok));
  const B = `http://localhost:${srv.address().port}/kirukkal/`;
  const browser = await chromium.launch();
  const errors = [];
  async function room(names, {fast = true, tvSize = {width: 1600, height: 900}} = {}){
    const c = await browser.newContext({viewport: tvSize});
    await c.route(/cdn\.jsdelivr\.net/, rt => { const u = rt.request().url(), k = Object.keys(CDN).find(k => u.endsWith(k)); k && CDN[k] ? rt.fulfill({body: CDN[k], contentType: 'text/javascript'}) : rt.abort() });
    await c.route(/fonts\.(googleapis|gstatic)\.com|translate\.google/, rt => rt.abort());
    c.on('page', p => p.on('pageerror', e => errors.push(e.message)));
    const tv = await c.newPage(); await tv.goto(B + '?local' + (fast ? '&fast' : ''));
    await tv.click('[data-a=host]', F); await sleep(1200);
    const code = await tv.evaluate(() => JSON.parse(sessionStorage.getItem('kirukkal-jeu-hote') || '{}').code || (document.body.innerText.match(/\b[A-HJKMNP-Z]{4}\b/) || [])[0]);
    const phones = [];
    for (const [i, n] of names.entries()){
      const p = await c.newPage(); await p.setViewportSize({width: 412, height: 915}); await p.goto(B + '?c=' + code + '&local' + (fast ? '&fast' : '')); await sleep(350);
      await p.locator('[data-a=lang][data-v=fr]').click(F).catch(() => {}); await sleep(250);
      await p.locator('[data-a=av]').nth(i).click(F); await p.fill('#namein', n); await p.locator('[data-a=go]').click(F); phones.push(p); await sleep(350);
    }
    await sleep(800);
    const set = async (k, v) => { await tv.locator(`[data-a=set][data-k=${k}][data-v="${v}"]`).first().click(F); await sleep(150) };
    const host = () => tv.evaluate(() => JSON.parse(sessionStorage.getItem('kirukkal-jeu-hote') || 'null'));
    /* Attend le tour suivant : rend le téléphone du dessinateur et les niveaux des trois mots proposés. */
    async function turn(){
      for (let t = 0; t < 80; t++){
        for (const p of phones) if (await p.locator('[data-a=choose]').count()){
          const lv = await p.locator('[data-a=choose] .lv').allInnerTexts();
          return {drawer: p, levels: lv.map(x => +(x.match(/Niv\. (\d)/) || [])[1]), labels: lv};
        }
        if (await tv.locator('[data-a=again]').count()) return null;
        await sleep(250);
      }
      return null;
    }
    /* Le dessinateur choisit le mot n° i, un autre joueur donne la bonne réponse : la manche se termine. */
    async function play(t, i = 0){
      await t.drawer.locator('[data-a=choose]').nth(i).click(F); await sleep(700);
      const word = (await t.drawer.locator('.wchip .tx').evaluate(e => e.firstChild.textContent)).trim();
      const g = phones.find(p => p !== t.drawer);
      await g.fill('#guess', word); await g.locator('#gform').evaluate(f => f.requestSubmit()); await sleep(600);
      for (let k = 0; k < 40 && await t.drawer.locator('.wchip').count(); k++) await sleep(250);
      return word;
    }
    return {c, tv, phones, set, host, turn, play, code};
  }
  const shot = async (page, name) => { if (SHOTS){ fs.mkdirSync(SHOTS, {recursive: true}); await page.screenshot({path: path.join(SHOTS, name), scale: 'css'}) } };

  /* A. Un seul niveau choisi */
  {
    const g = await room(['Papa', 'Léa']);
    const seg = await g.tv.locator('[data-a=set][data-k=level]').allInnerTexts();
    check(seg.length === 10 && /Mélange/.test(seg[0]) && /Progression/.test(seg[1]) && /8 · Maître/.test(seg[9]), 'KIR-N01', `réglage « Difficulté » : mélange, progression et 8 niveaux (${seg.length} choix)`);
    await g.set('level', 5); await shot(g.tv, 'niveaux-reglages-tv.png');
    await g.tv.locator('[data-a=start]').click(F);
    const t = await g.turn();
    check(t && t.levels.length === 3 && t.levels.every(l => l === 5), 'KIR-N02', `niveau 5 choisi : les trois mots proposés sont de niveau 5 (${t && t.levels.join(', ')})`);
    check(t && t.labels.every(x => /×1,5/.test(x)), 'KIR-N03', `le dessinateur voit le niveau et le multiplicateur de points (« ${t && t.labels[0]} »)`);
    await shot(t.drawer, 'niveaux-choix-telephone.png');
    await t.drawer.locator('[data-a=choose]').first().click(F); await sleep(900);
    const tvTxt = (await g.tv.innerText('body')).replace(/\s+/g, ' ');
    check(/Niv\. 5 · Difficile/.test(tvTxt), 'KIR-N04', 'la télé affiche la catégorie et le niveau du mot en cours, sans le mot');
    await g.c.close();
  }
  /* B. Mélange : un mot simple, un moyen, un corsé */
  {
    const g = await room(['Papa', 'Léa']);
    await g.tv.locator('[data-a=start]').click(F);
    const t = await g.turn(), l = t ? t.levels : [];
    check(l.length === 3 && l[0] <= 3 && l[1] >= 4 && l[1] <= 5 && l[2] >= 6, 'KIR-N05', `mélange : un mot des niveaux 1-3, un des niveaux 4-5, un des niveaux 6-8 (${l.join(', ')})`);
    await g.c.close();
  }
  /* C. Mode Enfants : niveaux 1 et 2 seulement */
  {
    const g = await room(['Papa', 'Léa']);
    await g.set('level', 8); await g.set('mode', 'kids');
    await g.tv.locator('[data-a=start]').click(F);
    const t = await g.turn(), l = t ? t.levels : [];
    check(l.length === 3 && l.every(x => x <= 2), 'KIR-N06', `mode Enfants : uniquement des mots de niveau 1 ou 2 (${l.join(', ')})`);
    await g.c.close();
  }
  /* D. Progression sur une partie complète + scores + pas de répétition + mémoire des mots joués */
  {
    const g = await room(['Papa', 'Léa', 'Arun']);
    await g.set('level', 9); await g.set('turns', 2);
    await g.tv.locator('[data-a=start]').click(F);
    const seen = [], lvs = []; let t;
    while ((t = await g.turn())){ lvs.push(t.levels); seen.push(await g.play(t, 0)); if (seen.length > 12) break }
    const first = lvs.map(l => l[0]), expected = [1, 2, 3, 5, 6, 7];
    check(seen.length === 6, 'KIR-N07', `partie complète de 6 manches jouée jusqu'au classement (${seen.length} manches)`);
    check(JSON.stringify(first) === JSON.stringify(expected), 'KIR-N08', `progression : le niveau monte au fil des manches (${first.join(' → ')}, attendu ${expected.join(' → ')})`);
    check(lvs.every(l => l[2] === Math.min(8, l[0] + 1) && l[1] === l[0]), 'KIR-N09', 'progression : deux mots du niveau en cours et un mot du niveau suivant');
    check(new Set(seen).size === seen.length, 'KIR-N10', `aucun mot répété dans la partie (${seen.join(', ')})`);
    const S = await g.host();
    const sc = S.players.map(p => p.score);
    check(sc.every(n => Number.isFinite(n)) && sc.some(n => n > 0), 'KIR-N11', `scores cohérents en fin de partie (${S.players.map(p => p.name + ' ' + p.score).join(', ')})`);
    const vus = await g.tv.evaluate(() => JSON.parse(sessionStorage.getItem('kirukkal-jeu-vus') || '[]'));
    check(vus.length === 6, 'KIR-N12', `les 6 mots joués sont mémorisés sur l'écran de la télé (${vus.length})`);
    /* nouvelle soirée sur le même écran : les mots déjà joués ne sont pas reproposés */
    await g.tv.evaluate(() => sessionStorage.removeItem('kirukkal-jeu-hote'));
    await g.tv.reload(); await sleep(600); await g.tv.click('[data-a=host]', F); await sleep(1000);
    await g.set('level', 3); await sleep(1500);                                 // un réglage déclenche l'enregistrement de l'état
    const S2 = await g.host();
    check(S2 && S2.code !== g.code && S2.used.length === 6, 'KIR-N13', `nouveau salon sur le même écran : il repart avec la liste des ${S2 && S2.used.length} mots déjà joués`);
    await g.c.close();
  }
  /* E. Temps bonus aux niveaux élevés (chronos réels, sans &fast) */
  {
    const g = await room(['Papa', 'Léa'], {fast: false});
    await g.set('level', 8); await g.set('time', 30);
    await g.tv.locator('[data-a=start]').click(F);
    const t = await g.turn();
    await t.drawer.locator('[data-a=choose]').first().click(F); await sleep(1500);
    await g.tv.locator('[data-a=pause]').click(F); await sleep(500);          // la mise en pause enregistre l'état
    const S = await g.host();
    check(S && S.total === 60000, 'KIR-N14', `niveau 8 : 30 s de dessin + 30 s de bonus (${S && S.total / 1000} s)`);
    await g.c.close();
  }
  /* F. Lisibilité des réglages sur les écrans courants (aucun débordement horizontal) */
  for (const [id, name, size] of [['KIR-E01', 'TV 1920 × 1080', {width: 1920, height: 1080}], ['KIR-E02', 'ordinateur 1366 × 768', {width: 1366, height: 768}], ['KIR-E03', 'téléphone portrait 390 × 844 (télé diffusée depuis un téléphone)', {width: 390, height: 844}], ['KIR-E04', 'téléphone paysage 844 × 390', {width: 844, height: 390}]]){
    const g = await room(['Papa'], {tvSize: size});
    const o = await g.tv.evaluate(() => { const b = [...document.querySelectorAll('[data-a=set][data-k=level]')]; const w = document.documentElement.clientWidth; return {n: b.length, out: b.filter(x => { const r = x.getBoundingClientRect(); return r.left < -1 || r.right > w + 1 || r.width < 40 }).length, scroll: document.documentElement.scrollWidth - w} });
    check(o.n === 10 && o.out === 0 && o.scroll <= 1, id, `${name} : les 10 choix de difficulté tiennent dans l'écran (${o.out} bouton(s) hors écran, débordement ${o.scroll} px)`);
    await shot(g.tv, `niveaux-ecran-${size.width}x${size.height}.png`);
    await g.c.close();
  }
  /* G. Page « Gérer les mots » */
  {
    const c = await browser.newContext({viewport: {width: 1366, height: 900}});
    await c.route(/cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com|translate\.google/, rt => rt.abort());
    c.on('page', p => p.on('pageerror', e => errors.push(e.message)));
    /* une modification enregistrée avant le passage à 8 niveaux (ancien niveau 3) doit être convertie (niveau 5) */
    await c.addInitScript(() => { try { if (!localStorage.getItem('kirukkal-jeu-mots')) localStorage.setItem('kirukkal-jeu-mots', JSON.stringify({ov: {}, add: [{id: 'old1', cat: 'animaux', line: '3|🦄|Okapi|ஒகாபி|okapi'}]})) } catch (e){} });
    const p = await c.newPage(); await p.goto(B + '?admin&local'); await sleep(600);
    const txt = (await p.innerText('body')).replace(/\s+/g, ' ');
    check(new RegExp(`${s.total + 1} mots`).test(txt) && /À relire : \d{4}/.test(txt) && /Validé par un locuteur : 0/.test(txt), 'KIR-A01', 'page des mots : total, répartition par niveau et état des traductions affichés');
    check(await p.locator('tr[data-k] select[data-f=lv]').first().locator('option').count() === 8, 'KIR-A02', 'page des mots : 8 niveaux proposés pour chaque mot');
    const mig = await p.evaluate(() => JSON.parse(localStorage.getItem('kirukkal-jeu-mots')));
    check(mig.v === 2 && mig.add[0].line.startsWith('5|'), 'KIR-A03', `ancien mot personnel de niveau 3 converti en niveau 5 (« ${mig.add[0].line} »)`);
    const row = p.locator('tr[data-k="animaux:elephant"]');
    await row.locator('select[data-f=st]').selectOption('v'); await row.locator('[data-a=save]').click(F); await sleep(300);
    const ed = await p.evaluate(() => JSON.parse(localStorage.getItem('kirukkal-jeu-mots')));
    check(/\|v$/.test(ed.ov['animaux:elephant'] || ''), 'KIR-A04', `une traduction relue peut être marquée « validée » (« ${ed.ov['animaux:elephant']} »)`);
    await shot(p, 'niveaux-gerer-les-mots.png');
    const [dl] = await Promise.all([p.waitForEvent('download'), p.locator('[data-a=export]').click(F)]);
    const out = fs.readFileSync(await dl.path(), 'utf8'), re = checkWords(out);
    check(re.errors.length === 0 && re.words.length === s.total + 1 && /Éléphant\|யானை\|[^|\n]*\|v\n/.test(out), 'KIR-A05', `le fichier words.js téléchargé passe le contrôle automatique (${re.words.length} mots, ${re.errors.length} erreur(s))`);
    await c.close();
  }
  check(errors.length === 0, 'KIR-Z01', `aucune erreur JavaScript pendant les tests (${errors.slice(0, 3).join(' | ')})`);
  await browser.close(); srv.close();
  console.log(`\n${results.length - failed} / ${results.length} vérifications réussies (simulation dans un navigateur, pas un test réel sur plusieurs appareils)`);
  if (process.env.REPORT) fs.writeFileSync(process.env.REPORT, JSON.stringify(results, null, 1));
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2) });

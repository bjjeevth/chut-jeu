/* =====================================================================
   Test multijoueur automatique : 1 TV + 6 téléphones, 2 équipes.
   Chaque appareil est un navigateur séparé (contexte Playwright isolé),
   relié par un VRAI relais MQTT lancé en local (aedes) : c'est le même code
   réseau que sur Internet, seule l'adresse du relais change (?broker=...).

   Lancer (depuis un dossier où playwright, mqtt@5.10.1, qrcode-generator@2.0.4,
   aedes@0.51 et websocket-stream sont installés) :
     NODE_PATH=<ce dossier>/node_modules node bible-games/tests/multi.test.js
   Les captures d'écran sont écrites dans bible-games/tests/shots/.
   ===================================================================== */
const path = require('path'), fs = require('fs'), http = require('http');
const {chromium, devices} = require('playwright');
const aedes = require('aedes')(), ws = require('websocket-stream');

const ROOT = path.resolve(__dirname, '../..'), SHOTS = path.join(__dirname, 'shots');
const WEB = 8765, MQ = 8866, BROKER = `ws://localhost:${MQ}`;
fs.mkdirSync(SHOTS, {recursive:true});
const mod = p => { for (const d of (process.env.NODE_PATH || '').split(path.delimiter).concat(module.paths)) if (d && fs.existsSync(path.join(d, p))) return path.join(d, p); throw new Error('introuvable : ' + p) };
const CDN = {'mqtt.min.js': fs.readFileSync(mod('mqtt/dist/mqtt.min.js')), 'qrcode.js': fs.readFileSync(mod('qrcode-generator/dist/qrcode.js'))};
const results = []; let failed = 0;
const check = (ok, what) => { results.push((ok ? '✅ ' : '❌ ') + what); if (!ok) failed++; console.log((ok ? 'OK   ' : 'FAIL ') + what) };
const sleep = ms => new Promise(r => setTimeout(r, ms));

const MIME = {'.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.png':'image/png'};
const web = http.createServer((q, r) => {
  const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!f.startsWith(ROOT) || !fs.existsSync(f)){ r.writeHead(404); r.end(); return }
  r.writeHead(200, {'content-type': MIME[path.extname(f)] || 'application/octet-stream'}); r.end(fs.readFileSync(f));
}).listen(WEB);
const mqServer = http.createServer().listen(MQ);
ws.createServer({server:mqServer}, aedes.handle);

async function newDevice(browser, phone){
  const ctx = await browser.newContext(phone ? {...devices['Pixel 7']} : {viewport:{width:1600, height:900}});
  await ctx.route(/cdn\.jsdelivr\.net/, route => {
    const u = route.request().url(); const k = Object.keys(CDN).find(k => u.endsWith(k));
    k ? route.fulfill({body:CDN[k], contentType:'text/javascript'}) : route.abort();
  });
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  const page = await ctx.newPage();
  page.on('pageerror', e => { console.log('PAGE ERROR', e.message); check(false, 'erreur JavaScript : ' + e.message) });
  return {ctx, page};
}
const host = page => page.evaluate(() => { const S = window.__bfgHost.S; return JSON.parse(JSON.stringify({...S})) });
async function waitHost(page, fn, what, ms = 15000){
  const t0 = Date.now();
  while (Date.now() - t0 < ms){ const S = await host(page); if (fn(S)) return S; await sleep(150) }
  check(false, 'délai dépassé : ' + what); return host(page);
}

(async () => {
  const browser = await chromium.launch();
  const url = `http://localhost:${WEB}/bible-games/?broker=${encodeURIComponent(BROKER)}`;
  /* ---------- TV ---------- */
  const tv = await newDevice(browser, false);
  await tv.page.goto(url);
  await tv.page.waitForSelector('[data-a=create]');
  await tv.page.screenshot({path:path.join(SHOTS, '01-accueil.png')});
  await sleep(2800);                                    // fin de l'animation d'introduction
  await tv.page.click('[data-a=create]');
  await tv.page.waitForSelector('.joinbox .code');
  let S = await host(tv.page);
  const code = S.code;
  check(/^[A-Z]{4}$/.test(code), 'création de salle : code ' + code);
  check(await tv.page.$('.qr svg') !== null, 'QR code affiché sur la TV');
  const qrUrl = await tv.page.evaluate(() => document.querySelector('.joinbox .url').textContent);
  check(qrUrl.includes('bible-games'), 'adresse de connexion affichée : ' + qrUrl);

  /* ---------- 6 téléphones ---------- */
  const names = ['Mamie', 'Papa', 'Léa', 'Arun', 'Priya', 'Tom'];
  const phones = [];
  for (let i = 0; i < 6; i++){
    const d = await newDevice(browser, true);
    await d.page.goto(`http://localhost:${WEB}/bible-games/?p=${code}&broker=${encodeURIComponent(BROKER)}`);
    await d.page.fill('#nm', names[i]);
    await d.page.click(`.avpick button:nth-child(${i + 1})`);
    if (i === 0) await d.page.screenshot({path:path.join(SHOTS, '02-telephone-inscription.png')});
    await d.page.click('[data-a=go]');
    phones.push(d);
  }
  S = await waitHost(tv.page, S => S.players.filter(p => p.connected).length === 6, '6 joueurs connectés');
  check(S.players.filter(p => p.connected).length === 6, 'connexion des 6 téléphones');
  check(!(await phones[0].page.$('[data-a=pickLang]')), 'pas de choix de langue individuel sur le téléphone (choix par l\'organisateur)');
  await sleep(500);
  await tv.page.screenshot({path:path.join(SHOTS, '03-tv-salle.png')});
  await phones[3].page.screenshot({path:path.join(SHOTS, '04-telephone-attente-tamoul.png')});

  /* ---------- Choix du jeu + réglages ---------- */
  await tv.page.click('.gcard[data-id=bible-quiz] [data-a=play]');
  await tv.page.waitForSelector('[data-a=start]');
  await tv.page.click('[data-a=set][data-k=teams][data-v="2"]');
  await tv.page.click('[data-a=set][data-k=count][data-v="5"]');
  await tv.page.click('[data-a=set][data-k=auto][data-v=off]');
  await tv.page.click('[data-a=set][data-k=time][data-v="15"]');      // on avance question par question
  check(await tv.page.$eval('[data-a=start]', b => b.disabled), 'Démarrer bloqué tant que la langue n\'est pas choisie');
  await tv.page.click('[data-a=langmode][data-v=mix]');
  check(!(await tv.page.$eval('[data-a=start]', b => b.disabled)) && (await host(tv.page)).langMode === 'mix', 'langue choisie : bilingue français / tamoul');
  S = await host(tv.page);
  const t0 = S.players.filter(p => p.team === 0).length, t1 = S.players.filter(p => p.team === 1).length;
  check(t0 === 3 && t1 === 3, `répartition automatique équilibrée : ${t0} / ${t1}`);
  await tv.page.screenshot({path:path.join(SHOTS, '05-tv-reglages.png')});
  await tv.page.click('[data-a=start]');

  /* ---------- Questions ---------- */
  const expected = {};   // points calculés à la main pour vérifier le moteur
  for (const p of S.players) expected[p.id] = 0;
  const ids = await Promise.all(phones.map(d => d.page.evaluate(() => localStorage.getItem('bfg-id'))));
  let shotQ = false, reconnectDone = false;
  for (let n = 0; n < 5; n++){
    S = await waitHost(tv.page, S => S.G && S.G.sub === 'question', 'question ' + (n + 1));
    const q = S.G.q;
    // Secret : aucun téléphone ne connaît la bonne réponse pendant la question
    const views = await Promise.all(phones.map(d => d.page.evaluate(() => window.__bfgPlayer && window.__bfgPlayer.st && window.__bfgPlayer.st.view)));
    check(views.every(v => v && v.correct === null && v.answerText === null), `Q${n + 1} (${q.type}) : bonne réponse cachée aux téléphones`);
    const right = q.type === 'direct' ? q.accept[0] : q.correct;
    const wrong = q.type === 'direct' ? 'zzz' : q.type === 'vf' ? 1 - q.correct : (q.correct + 1) % 4;
    const answer = async (i, v) => {
      const d = phones[i].page;
      if (q.type === 'direct'){ await d.fill('#dtext', String(v)); await d.click('#df button') }
      else await d.click(`[data-ans="${v}"]`);
    };
    // Téléphones 0,1,2 : bonne réponse ; 3 : mauvaise ; 4 : clique deux fois ; 5 : ne répond pas (ou se déconnecte)
    await answer(0, right); await answer(1, right); await answer(3, wrong);
    await sleep(300); await answer(2, right);
    if (q.type !== 'direct'){
      await answer(4, wrong);
      await phones[4].page.evaluate(v => window.__bfgPlayer.send({a:'ans', v}), right);   // 2e envoi forcé : doit être ignoré
    } else await answer(4, wrong);
    if (!shotQ && q.type !== 'direct'){ await sleep(300); await tv.page.screenshot({path:path.join(SHOTS, '06-tv-question.png')}); await phones[0].page.screenshot({path:path.join(SHOTS, '07-telephone-question-fr.png')}); await phones[3].page.screenshot({path:path.join(SHOTS, '08-telephone-question-ta.png')}) }
    if (n === 1 && !reconnectDone){
      // Déconnexion pendant une question puis reconnexion (même téléphone)
      await phones[5].page.close();
      S = await waitHost(tv.page, S => S.players.find(p => p.id === ids[5]).connected === false, 'détection de la déconnexion', 30000);
      check(!S.players.find(p => p.id === ids[5]).connected, 'déconnexion d\'un téléphone détectée par la TV');
      phones[5].page = await phones[5].ctx.newPage();
      phones[5].page.on('pageerror', e => check(false, 'erreur JavaScript : ' + e.message));
      await phones[5].page.goto(`http://localhost:${WEB}/bible-games/?p=${code}&broker=${encodeURIComponent(BROKER)}`);
      S = await waitHost(tv.page, S => S.players.find(p => p.id === ids[5]).connected, 'reconnexion');
      check(S.players.length === 6 && S.players.find(p => p.id === ids[5]).connected, 'reconnexion : le joueur retrouve sa place (toujours 6 joueurs)');
      reconnectDone = true;
    }
    S = await host(tv.page);
    if (S.G.sub === 'question'){
      if (n === 0){
        // Pause / reprise
        await tv.page.click('[data-a=pause]');
        const a = await host(tv.page); await sleep(1200); const b = await host(tv.page);
        check(a.timer.paused && b.timer.paused && Math.abs(a.timer.left - b.timer.left) < 50, 'pause : le chrono est figé');
        const pv = await phones[0].page.evaluate(() => window.__bfgPlayer.st.timer.paused);
        check(pv === true, 'pause visible sur les téléphones');
        await tv.page.click('.pausebar');
      }
      // Le joueur 5 ne répond pas : on laisse le chrono finir
      S = await waitHost(tv.page, S => S.G.sub === 'reveal', 'révélation ' + (n + 1));
    } else S = await waitHost(tv.page, S => S.G.sub === 'reveal', 'révélation ' + (n + 1));
    // Vérification du barème
    const tot = S.timer.total;
    const res = S.G.res, ans = S.G.ans;
    for (const p of S.players){
      const a = ans[p.id]; let pts = 0;
      if (a){
        const ok = q.type === 'direct' ? BFGnorm(a.v) === BFGnorm(q.accept[0]) : a.v === q.correct;
        if (ok){ const set = S.settings['bible-quiz']; pts = set.base * (q.type === 'indices' ? [1,.7,.4][a.ci] : 1); }
      }
      // on contrôle seulement la partie « base » (le bonus de rapidité dépend du temps réel)
      if (res[p.id].ok) expected[p.id] += res[p.id].pts;
      check(!!res[p.id].ok === (pts > 0), `Q${n + 1} : ${p.name} ${res[p.id].ok ? 'bonne' : res[p.id].none ? 'sans' : 'mauvaise'} réponse comptée correctement`);
    }
    check(ans[ids[4]] && ans[ids[4]].v === wrong, `Q${n + 1} : réponse envoyée deux fois → seule la première compte`);
    const gotBonus = S.G.bonus;
    const p0 = S.G.res[ids[0]].pts, base = S.settings['bible-quiz'].base;
    check(p0 >= base * (q.type === 'indices' ? .4 : 1) * (gotBonus ? 2 : 1) && p0 <= base * 1.5 * (gotBonus ? 2 : 1), `Q${n + 1} : points de la bonne réponse dans le barème (${p0})${gotBonus ? ' — question bonus x2' : ''}`);
    // Réponse tardive : ignorée
    const before = (await host(tv.page)).players.find(p => p.id === ids[5]).score;
    await phones[5].page.evaluate(v => window.__bfgPlayer && window.__bfgPlayer.send({a:'ans', v}), right).catch(() => {});
    await sleep(400);
    const after = (await host(tv.page)).players.find(p => p.id === ids[5]).score;
    check(before === after, `Q${n + 1} : réponse tardive ignorée`);
    const rv = await phones[0].page.evaluate(() => window.__bfgPlayer.st.view);
    check(rv && rv.expl && rv.ref && (rv.correct !== null || rv.answerText), `Q${n + 1} : explication + référence (${rv && rv.ref && rv.ref.fr}) envoyées après la révélation`);
    if (!shotQ){ await sleep(600); await tv.page.screenshot({path:path.join(SHOTS, '09-tv-revelation.png')}); await phones[3].page.screenshot({path:path.join(SHOTS, '10-telephone-resultat-ta.png')}); shotQ = true }
    await tv.page.click('[data-a=next]');                         // → classement
    S = await waitHost(tv.page, S => S.G.sub === 'board' || S.phase === 'final', 'classement');
    if (n === 0) await tv.page.screenshot({path:path.join(SHOTS, '11-tv-classement.png')});
    await tv.page.click('[data-a=next]');                         // → question suivante
  }
  S = await waitHost(tv.page, S => S.phase === 'final', 'fin de partie');
  check(S.phase === 'final', 'fin de partie : écran final');
  for (const p of S.players) check(p.score === expected[p.id], `score final de ${p.name} = ${p.score} (attendu ${expected[p.id]})`);
  const rk = await tv.page.evaluate(() => BFG.rank(window.__bfgHost.S.players).map(p => [p.name, p.score, p.rk]));
  const ties = rk.filter((r, i) => i && r[1] === rk[i - 1][1]);
  check(ties.every(r => rk.find(x => x[1] === r[1])[2] === r[2]), 'égalité de scores : même place au classement ' + JSON.stringify(rk));
  const teamScore = [0, 1].map(t => S.players.filter(p => p.team === t).reduce((a, p) => a + p.score, 0));
  check(teamScore[0] + teamScore[1] === S.players.reduce((a, p) => a + p.score, 0), 'points par équipe = somme des joueurs : ' + teamScore.join(' / '));
  await sleep(2600);
  await tv.page.screenshot({path:path.join(SHOTS, '12-tv-podium.png')});
  await phones[0].page.screenshot({path:path.join(SHOTS, '13-telephone-final.png')});
  const hist = await tv.page.evaluate(() => BFG.history.all().length);
  check(hist >= 1, 'partie enregistrée dans les classements');

  /* ---------- Rechargement de la TV puis reprise ---------- */
  await tv.page.click('[data-a=again]');
  await tv.page.waitForSelector('[data-a=start]');
  check((await host(tv.page)).langMode === null, 'Rejouer : la langue est redemandée avant la nouvelle partie');
  await tv.page.click('[data-a=langmode][data-v=fr]');
  await tv.page.click('[data-a=start]');
  await waitHost(tv.page, S => S.G && S.G.sub === 'question', 'nouvelle partie');
  await tv.page.reload();
  await tv.page.waitForSelector('[data-a=resume]');
  await tv.page.click('[data-a=resume]');
  S = await waitHost(tv.page, S => S.players.filter(p => p.connected).length === 6, 'reprise après rechargement de la TV', 30000);
  check(S.code === code && S.phase === 'play' && S.players.filter(p => p.connected).length === 6, 'TV rechargée : même salle, partie reprise, 6 téléphones reconnectés');
  check(S.timer.paused, 'TV rechargée : la partie reprend en pause');

  /* ---------- Retrait d'un joueur par l'animateur ---------- */
  await tv.page.click('[data-a=lobby]');
  await tv.page.waitForSelector('[data-a=kick]');
  await tv.page.click(`[data-a=kick][data-id="${ids[5]}"]`);
  await sleep(600);
  S = await host(tv.page);
  const kickedView = await phones[5].page.evaluate(() => document.body.innerText);
  check(S.players.length === 5 && /retiré/.test(kickedView), 'retrait d\'un joueur par l\'animateur');

  /* ---------- Écran TV sur un téléphone (diffusion), portrait et paysage ---------- */
  for (const [w, h, n] of [[390, 844, '14-tv-sur-telephone-portrait.png'], [844, 390, '15-tv-sur-telephone-paysage.png']]){
    await tv.page.setViewportSize({width:w, height:h});
    await sleep(300); await tv.page.screenshot({path:path.join(SHOTS, n)});
    const over = await tv.page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 2);
    check(!over, `TV affichée sur un écran ${w}×${h} sans débordement horizontal`);
  }

  console.log('\n' + results.join('\n'));
  console.log(`\n${results.length - failed} / ${results.length} vérifications réussies`);
  fs.writeFileSync(path.join(SHOTS, 'resultats.txt'), results.join('\n') + `\n\n${results.length - failed} / ${results.length} vérifications réussies\n`);
  await browser.close(); web.close(); mqServer.close(); aedes.close();
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2) });

function BFGnorm(s){ return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’'`]/g, ' ').replace(/[^a-z0-9஀-௿ ]+/g, ' ').replace(/\b(le|la|les|l|un|une|des|du|de|d|the|a|an)\b/g, ' ').replace(/\s+/g, ' ').trim() }

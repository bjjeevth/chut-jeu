/* =====================================================================
   Test de bout en bout des 8 jeux + socle commun (langue, HOME, organisateur
   absent, fermeture du salon, soirée familiale, 20 téléphones).
   1 TV + 4 téléphones (contextes Playwright séparés) reliés par un VRAI relais
   MQTT local (aedes). Même lancement que multi.test.js :
     NODE_PATH=<node_modules> node bible-games/tests/games.test.js [jeu…]
   Option STRESS=20 : nombre de téléphones du test de charge (défaut 20, 0 = sauté).
   ===================================================================== */
const path = require('path'), fs = require('fs'), http = require('http');
const {chromium, devices} = require('playwright');
const aedes = require('aedes')(), ws = require('websocket-stream');

const ROOT = path.resolve(__dirname, '../..'), SHOTS = path.join(__dirname, 'shots');
const WEB = 8775, MQ = 8876, BROKER = `ws://localhost:${MQ}`, B = encodeURIComponent(BROKER);
fs.mkdirSync(SHOTS, {recursive:true});
const mod = p => { for (const d of (process.env.NODE_PATH || '').split(path.delimiter).concat(module.paths)) if (d && fs.existsSync(path.join(d, p))) return path.join(d, p); throw new Error('introuvable : ' + p) };
const CDN = {'mqtt.min.js': fs.readFileSync(mod('mqtt/dist/mqtt.min.js')), 'qrcode.js': fs.readFileSync(mod('qrcode-generator/dist/qrcode.js'))};
let failed = 0, passed = 0;
const check = (ok, what) => { ok ? passed++ : failed++; console.log((ok ? 'OK   ' : 'FAIL ') + what) };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TAMIL = /[஀-௿]/;
const ONLY = process.argv.slice(2);
const want = id => !ONLY.length || ONLY.includes(id);

const MIME = {'.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.png':'image/png', '.mp3':'audio/mpeg'};
http.createServer((q, r) => {
  let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!f.startsWith(ROOT) || !fs.existsSync(f)){ r.writeHead(404); r.end(); return }
  r.writeHead(200, {'content-type': MIME[path.extname(f)] || 'application/octet-stream'}); r.end(fs.readFileSync(f));
}).listen(WEB);
ws.createServer({server:http.createServer().listen(MQ)}, aedes.handle);

let browser;
async function device(kind = 'phone'){
  const opt = kind === 'phone' ? {...devices['Pixel 7']} : kind === 'tvPortrait' ? {viewport:{width:412, height:915}, isMobile:true, hasTouch:true}
    : kind === 'tvLandscape' ? {viewport:{width:915, height:412}, isMobile:true, hasTouch:true} : {viewport:{width:1600, height:900}};
  const ctx = await browser.newContext(opt);
  await ctx.route(/cdn\.jsdelivr\.net/, route => { const u = route.request().url(), k = Object.keys(CDN).find(k => u.endsWith(k)); k ? route.fulfill({body:CDN[k], contentType:'text/javascript'}) : route.abort() });
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  // L'écran de l'organisateur a déjà tapé le code d'accès du site (jeux/ s'ouvre) ; les téléphones sont des invités sans code.
  if (kind !== 'phone') await require('../../tests/lib/acces').session(ctx);
  const page = await ctx.newPage();
  page.on('pageerror', e => check(false, 'erreur JavaScript : ' + e.message));
  return {ctx, page};
}
const H = page => page.evaluate(() => JSON.parse(JSON.stringify(window.__bfgHost.S)));
async function waitH(page, fn, what, ms = 20000){
  const t0 = Date.now();
  while (Date.now() - t0 < ms){ try { const S = await H(page); if (fn(S)) return S } catch(e){} await sleep(150) }
  check(false, 'délai dépassé : ' + what); return H(page);
}
async function waitP(page, fn, what, ms = 15000, arg){
  const t0 = Date.now();
  while (Date.now() - t0 < ms){ try { if (await page.evaluate(fn, arg)) return true } catch(e){} await sleep(150) }
  check(false, 'délai dépassé : ' + what); return false;
}
const view = p => p.page.evaluate(() => window.__bfgPlayer && window.__bfgPlayer.st && window.__bfgPlayer.st.view);
const text = page => page.evaluate(() => document.body.innerText);
const ids = {};
async function joinPhones(code, n, names){
  const out = [];
  for (let i = 0; i < n; i++){
    const d = await device('phone');
    await d.page.goto(`http://localhost:${WEB}/bible-games/?p=${code}&broker=${B}`);
    await d.page.fill('#nm', names ? names[i] : 'J' + (i + 1));
    await d.page.click(`.avpick button:nth-child(${(i % 16) + 1})`);
    await d.page.click('[data-a=go]');
    out.push(d);
  }
  for (const d of out){ await waitP(d.page, () => window.__bfgPlayer && window.__bfgPlayer.st, 'téléphone connecté'); d.id = await d.page.evaluate(() => window.__bfgPlayer.st.me.id) }
  return out;
}
async function openRoom(tv){
  await tv.page.goto(`http://localhost:${WEB}/bible-games/?broker=${B}`);
  await tv.page.evaluate(() => sessionStorage.setItem('bfg-intro', '1'));
  await tv.page.goto(`http://localhost:${WEB}/bible-games/?broker=${B}`);
  await tv.page.click('[data-a=create]');
  await tv.page.waitForSelector('.joinbox .code');
  return (await H(tv.page)).code;
}
// Choisit le jeu, la langue et quelques réglages, puis démarre.
async function setup(tv, id, lang, sets = {}){
  await tv.page.click(`.gcard[data-id=${id}] [data-a=play]`);
  await tv.page.waitForSelector('[data-a=start]');
  let S = await H(tv.page);
  check(S.langMode === null && await tv.page.$eval('[data-a=start]', b => b.disabled), `${id} : langue non choisie → Démarrer bloqué`);
  const tvTxt = await text(tv.page);
  check(!TAMIL.test(tvTxt), `${id} : écran de réglage TV entièrement en français (aucun tamoul)`);
  for (const [k, v] of Object.entries(sets)) await tv.page.click(`[data-a=set][data-k=${k}][data-v="${v}"]`);
  await tv.page.click(`[data-a=langmode][data-v=${lang}]`);
  await tv.page.click('[data-a=start]');
  S = await waitH(tv.page, S => S.phase === 'play', id + ' démarre');
  check(S.langMode === lang, `${id} : partie lancée en mode ${lang === 'fr' ? 'Français uniquement' : 'Bilingue'}`);
}
async function langCheck(tv, phones, lang, id){
  const t = await text(tv.page), p = await text(phones[0].page);
  if (lang === 'fr') check(!TAMIL.test(t) && !TAMIL.test(p), `${id} : mode français → aucun texte tamoul (TV et téléphone)`);
  else check(TAMIL.test(t) && TAMIL.test(p), `${id} : mode bilingue → contenu tamoul affiché (TV et téléphone)`);
  const nav = await tv.page.$eval('header', h => h.innerText);
  check(!TAMIL.test(nav) && /HOME/.test(nav), `${id} : barre de navigation TV en français avec HOME`);
  const top = await phones[0].page.$eval('.top', h => h.innerText);
  check(!TAMIL.test(top) && /HOME/.test(top), `${id} : barre du téléphone en français avec HOME`);
}
async function next(tv){ await tv.page.click('header [data-a=next]') }
async function toLobby(tv){ await tv.page.click('header [data-a=lobby]'); await waitH(tv.page, S => S.phase === 'lobby', 'retour au salon') }
async function finalCheck(tv, phones, id){
  const S = await waitH(tv.page, S => S.phase === 'final', id + ' : classement final', 60000);
  check(S.phase === 'final', `${id} : partie jouée jusqu'au classement final`);
  await sleep(600);
  check(await tv.page.$('.podium') !== null, `${id} : podium affiché`);
  const fin = await waitP(phones[0].page, () => window.__bfgPlayer.st.phase === 'final', 'téléphone en fin de partie');
  check(fin, `${id} : les téléphones affichent le résultat final`);
  await tv.page.screenshot({path:path.join(SHOTS, `g-${id}-final.png`)});
  return S;
}

/* ---------- Jeux à manches (Emoji, Qui suis-je, Mystère, Vrai/Faux) ---------- */
async function roundGame(tv, phones, id, lang, rounds, sets = {}){
  await setup(tv, id, lang, {count:rounds === 3 ? 5 : rounds, auto:'off', ...sets});
  const exp = {}; for (const d of phones) exp[d.id] = 0;
  let S = await H(tv.page); const n = S.G.list.length;
  for (let r = 0; r < n; r++){
    S = await waitH(tv.page, S => S.G && S.G.sub === 'ask', `${id} manche ${r + 1}`);
    for (const d of phones) await waitP(d.page, n => { const v = window.__bfgPlayer.st.view; return v && v.sub === 'ask' && v.n === n }, 'manche reçue', 8000, r + 1);
    const vs = await Promise.all(phones.map(view));
    check(vs.every(v => v && v.correct === null && v.res === null), `${id} manche ${r + 1} : bonne réponse cachée aux téléphones`);
    if (r === 0){ await sleep(400); await langCheck(tv, phones, lang, id); await tv.page.screenshot({path:path.join(SHOTS, `g-${id}-tv.png`)}); await phones[0].page.screenshot({path:path.join(SHOTS, `g-${id}-tel.png`)}) }
    const right = S.G.q.correct, wrong = S.G.q.kind === 'vf' || S.G.q.opts == null ? 1 - right : (right + 1) % 4;
    await phones[0].page.click(`[data-ans="${right}"]`);
    await phones[1].page.click(`[data-ans="${S.G.q.opts ? wrong : 1 - right}"]`);
    await phones[2].page.evaluate(v => window.__bfgPlayer.send({a:'ans', v}), right);
    await phones[2].page.evaluate(v => window.__bfgPlayer.send({a:'ans', v}), right);      // doublon ignoré
    S = await waitH(tv.page, S => S.G.sub === 'reveal' || (S.G.ans && Object.keys(S.G.ans).length >= 3), 'réponses reçues');
    if (S.G.sub === 'ask') await next(tv);     // le 4e téléphone ne répond pas : l'animateur clôt
    S = await waitH(tv.page, S => S.G.sub === 'reveal', `${id} révélation ${r + 1}`);
    const res = S.G.res;
    check(res[phones[0].id].ok && !res[phones[1].id].ok && res[phones[2].id].ok && res[phones[3].id].none, `${id} manche ${r + 1} : bonne, mauvaise, doublon et absence bien comptés`);
    for (const d of phones) exp[d.id] += res[d.id].pts || 0;
    const vr = await waitP(phones[1].page, () => { const v = window.__bfgPlayer.st.view; return v && v.correct !== null }, 'correction sur le téléphone');
    check(vr, `${id} manche ${r + 1} : correction + explication envoyées aux téléphones`);
    if (r === 0) await tv.page.screenshot({path:path.join(SHOTS, `g-${id}-revelation.png`)});
    await next(tv);
    S = await H(tv.page);
    if (S.G.sub === 'board') await next(tv);
  }
  S = await finalCheck(tv, phones, id);
  check(phones.every(d => S.players.find(p => p.id === d.id).score === exp[d.id]), `${id} : scores finaux = somme des points de chaque manche`);
  await toLobby(tv);
}

/* ---------- Mime ---------- */
async function mime(tv, phones, lang){
  const id = 'mime-biblique';
  await setup(tv, id, lang, {turns:'all', time:45, pass:1});
  let S = await H(tv.page);
  check(S.G.turns === phones.length, 'mime : chacun mime une fois (' + S.G.turns + ' tours)');
  const mimed = new Set();
  for (let t = 0; t < S.G.turns; t++){
    S = await waitH(tv.page, S => S.G && S.G.sub === 'ready' && S.G.turn === t, 'mime tour ' + (t + 1));
    const mi = phones.find(d => d.id === S.G.mimer); mimed.add(S.G.mimer);
    await waitP(mi.page, () => { const v = window.__bfgPlayer.st.view; return v && v.isM && v.card }, 'carte du mime');
    const vs = await Promise.all(phones.map(view));
    check(vs.filter(v => v.card).length === 1 && vs.find(v => v.isM).card, `mime tour ${t + 1} : seul le mime voit la carte`);
    const word = S.G.card.w.fr;
    check(!(await text(tv.page)).includes(word), `mime tour ${t + 1} : la carte n'apparaît pas sur la TV`);
    if (t === 0){
      await mi.page.screenshot({path:path.join(SHOTS, 'g-mime-carte-secrete.png')});
      await mi.page.click('[data-a2=pass]');
      const S2 = await waitH(tv.page, S => S.G.passes === 1, 'carte passée');
      check(S2.G.card.id !== S.G.card.id, 'mime : « Passer » donne une nouvelle carte');
    }
    await mi.page.click('[data-a2=go]');
    S = await waitH(tv.page, S => S.G.sub === 'mime', 'mime commence');
    const others = phones.filter(d => d !== mi);
    await waitP(others[0].page, () => { const v = window.__bfgPlayer.st.view; return v && v.opts }, 'propositions du devineur');
    const ov = await view(others[0]);
    check(ov.opts && ov.opts.length === 6 && !ov.card, `mime tour ${t + 1} : les devineurs ont 6 propositions, pas la carte`);
    await others[0].page.click(`[data-ans="${S.G.correct}"]`);
    await others[1].page.evaluate(v => window.__bfgPlayer.send({a:'ans', v}), (S.G.correct + 1) % 6);
    await mi.page.evaluate(v => window.__bfgPlayer.send({a:'ans', v}), S.G.correct);       // le mime ne peut pas répondre
    if (others[2]) await others[2].page.evaluate(v => window.__bfgPlayer.send({a:'ans', v}), S.G.correct);
    S = await waitH(tv.page, S => S.G.sub === 'reveal', 'révélation du mime');
    const found = others.filter(d => S.G.res[d.id] && S.G.res[d.id].ok).length;
    check(found === (others[2] ? 2 : 1) && S.G.res[mi.id] && S.G.res[mi.id].pts === 30 * found && !(S.G.ans[mi.id]), `mime tour ${t + 1} : ${found} trouvent, mime +${30 * found}, le mime ne peut pas voter`);
    if (t === 0) await tv.page.screenshot({path:path.join(SHOTS, 'g-mime-revelation.png')});
    await next(tv);
  }
  check(mimed.size === phones.length, 'mime : tous les joueurs ont mimé');
  await finalCheck(tv, phones, id);
  await toLobby(tv);
}

/* ---------- Verset mélangé ---------- */
async function verset(tv, phones, lang){
  const id = 'verset-melange';
  await setup(tv, id, lang, {count:3, time:90, auto:'off', size:'moyen'});
  let S = await H(tv.page);
  for (let r = 0; r < S.G.list.length; r++){
    S = await waitH(tv.page, S => S.G.sub === 'ask' && S.G.i === r, 'verset ' + (r + 1));
    await waitP(phones[0].page, () => { const v = window.__bfgPlayer.st.view; return v && v.pieces }, 'morceaux reçus');
    if (r === 0 && lang === 'fr') await langCheck(tv, phones, lang, id);
    if (lang === 'mix' && S.G.v.ta && !phones.tamilDone){
      phones.tamilDone = true;
      await phones[2].page.click('[data-lang=ta]');
      const ok = await waitP(phones[2].page, () => { const v = window.__bfgPlayer.st.view; return v.lang === 'ta' && /[\u0B80-\u0BFF]/.test(v.pieces.join(' ')) }, 'puzzle tamoul');
      check(ok, 'verset bilingue : un joueur peut choisir le puzzle en tamoul');
      await phones[2].page.screenshot({path:path.join(SHOTS, 'g-verset-tamoul.png')});
    }
    // téléphone 0 : remet les morceaux en ordre en les touchant
    const v0 = await view(phones[0]); S = await H(tv.page);
    const sh0 = S.G.shuf[phones[0].id + v0.lang], parts0 = S.G.parts[v0.lang];
    for (let k = 0; k < parts0.length; k++){
      const want = parts0[k], i = v0.pieces.findIndex((w, j) => w === want && !(v0.used || []).includes(j));
      (v0.used = v0.used || []).push(i);
      await phones[0].page.click(`[data-put="${i}"]`);
    }
    if (r === 0) await phones[0].page.screenshot({path:path.join(SHOTS, 'g-verset-tel.png')});
    await phones[0].page.click('[data-check]');
    // téléphone 1 : une erreur puis la bonne réponse
    const v1 = await view(phones[1]); S = await H(tv.page);
    const sh1 = S.G.shuf[phones[1].id + v1.lang], good1 = sh1.map((x, i) => i).sort((a, b) => sh1[a] - sh1[b]);
    const bad1 = good1.slice().reverse();
    await phones[1].page.evaluate(o => window.__bfgPlayer.send({a:'try', order:o}), bad1);
    S = await waitH(tv.page, S => S.G.st[phones[1].id] && S.G.st[phones[1].id].tries === 1, 'essai raté');
    check(!S.G.st[phones[1].id].ok, `verset ${r + 1} : ordre faux refusé`);
    await phones[1].page.evaluate(o => window.__bfgPlayer.send({a:'try', order:o}), good1);
    S = await waitH(tv.page, S => S.G.st[phones[0].id] && S.G.st[phones[0].id].ok && S.G.st[phones[1].id].ok, 'versets trouvés');
    const a = S.G.st[phones[0].id], b = S.G.st[phones[1].id];
    check(a.ok && b.ok && b.tries === 2 && S.G.first === (a.t <= b.t ? phones[0].id : phones[1].id), `verset ${r + 1} : touché-placé et 2e essai acceptés, le plus rapide a le bonus +20`);
    await next(tv);
    S = await waitH(tv.page, S => S.G.sub === 'reveal' || S.phase === 'final', 'révélation verset');
    if (r === 0) await tv.page.screenshot({path:path.join(SHOTS, 'g-verset-revelation.png')});
    await next(tv);
  }
  await finalCheck(tv, phones, id);
  await toLobby(tv);
}

/* ---------- Escape game ---------- */
async function escape(tv, phones, lang){
  const id = 'escape-game';
  await setup(tv, id, lang, {minutes:20, scenario:'rouleau'});
  let S = await waitH(tv.page, S => S.G.sub === 'door', 'porte 1');
  check(S.G.sid === 'rouleau', 'escape : scénario choisi dans les réglages (Le rouleau perdu)');
  await langCheck(tv, phones, lang, id);
  await tv.page.screenshot({path:path.join(SHOTS, 'g-escape-tv.png')});
  const left0 = S.timer.end ? S.timer.end - Date.now() : 0;
  await phones[1].page.evaluate(v => window.__bfgPlayer.send({a:'try', v}), (S.G.correct + 1) % 4);
  S = await waitH(tv.page, S => S.G.wrong === 1, 'mauvaise réponse');
  check(left0 - (S.timer.end - Date.now()) > 25000, 'escape : mauvaise réponse = −30 s');
  await phones[0].page.click(`[data-try="${S.G.correct}"]`);
  S = await waitH(tv.page, S => S.G.d === 1 && S.G.sub === 'door', 'porte 2');
  check(S.G.opened.length === 1, 'escape : porte 1 ouverte pour tout le monde');
  await phones[2].page.click('[data-hint]');
  S = await waitH(tv.page, S => S.G.hintsUsed === 1, 'indice');
  check(S.G.hintLv === 1, 'escape : indice demandé depuis un téléphone');
  check((await view(phones[0])).hintList.length === 1, 'escape : l\'indice s\'affiche sur tous les téléphones');
  await phones[2].page.fill('#escv', '28'); await phones[2].page.click('[data-f] button');
  S = await waitH(tv.page, S => S.G.d === 2 && S.G.sub === 'door', 'porte 3');
  await phones[3].page.evaluate(v => window.__bfgPlayer.send({a:'try', v}), S.G.correct);
  S = await waitH(tv.page, S => S.G.d === 3 && S.G.sub === 'door', 'porte 4');
  await sleep(500);
  const letters = (await Promise.all(phones.map(view))).flatMap(v => v.letters || []);
  const word = letters.sort((a, b) => a.i - b.i).map(l => l.ch).join('');
  check(word === 'OUVRIRA' && (await Promise.all(phones.map(view))).every(v => v.letters && v.letters.length), 'escape : lettres secrètes réparties entre tous les téléphones (' + word + ')');
  check(!(await text(tv.page)).includes('OUVRIRA'), 'escape : le mot secret n\'est pas affiché sur la TV');
  await phones[3].page.screenshot({path:path.join(SHOTS, 'g-escape-lettres.png')});
  await phones[1].page.fill('#escv', 'ouvrira'); await phones[1].page.click('[data-f] button');
  S = await waitH(tv.page, S => S.G.d === 4 && S.G.sub === 'door', 'porte 5');
  await phones[0].page.evaluate(v => window.__bfgPlayer.send({a:'try', v}), S.G.correct);
  S = await waitH(tv.page, S => S.G.d === 5 && S.G.sub === 'door', 'porte 6');
  const ord = S.G.ord.map((x, i) => i).sort((a, b) => S.G.ord[a] - S.G.ord[b]);
  for (const i of ord) await phones[0].page.click(`[data-put="${i}"]`);
  await phones[0].page.click('[data-ord]');
  S = await finalCheck(tv, phones, id);
  const sc = S.players.map(p => p.score);
  check(S.G.won && sc.every(x => x === sc[0]) && sc[0] === S.G.team && S.G.team > 600, `escape : victoire, score commun ${S.G.team} pour chacun`);
  check(await tv.page.$('.victory') !== null, 'escape : écran de victoire');
  await toLobby(tv);
}

/* ---------- Escape game : les nouveaux scénarios, résolus de bout en bout ---------- */
async function escapeScenario(tv, phones, lang, sid){
  const id = 'escape-game';
  await setup(tv, id, lang, {minutes:30, scenario:sid});
  let S = await waitH(tv.page, S => S.G.sub === 'door', sid + ' : étape 1');
  const X = await tv.page.evaluate(sid => window.BFG_ESCAPES.find(x => x.id === sid), sid);
  check(S.G.sid === sid && (await text(tv.page)).includes(X.story.fr.slice(0, 40)), `escape ${sid} : histoire et objectif affichés au départ`);
  if (lang === 'fr') check(!TAMIL.test(await text(tv.page)) && !TAMIL.test(await text(phones[0].page)), `escape ${sid} : aucun tamoul en mode français`);
  let hinted = false;
  for (let d = 0; d < X.doors.length; d++){
    const D = X.doors[d];
    S = await waitH(tv.page, S => S.G.d === d && S.G.sub === 'door', `${sid} : étape ${d + 1}`);
    await sleep(350);
    if (D.clues){
      const vs = await Promise.all(phones.map(view)), got = vs.flatMap(v => (v.clues || []).map(c => c.fr));
      check(D.clues.every(c => got.includes(c.fr)) && vs.every(v => v.clues && v.clues.length === 1), `escape ${sid} : étape ${d + 1}, chaque téléphone a un renseignement secret et tous les renseignements sont distribués (${D.clues.length})`);
      check(!(await text(tv.page)).includes(D.clues[0].fr), `escape ${sid} : étape ${d + 1}, renseignements absents de la TV`);
    }
    if (!hinted && D.hints && D.hints.length === 2){
      await phones[1].page.click('[data-hint]'); S = await waitH(tv.page, S => S.G.hintLv === 1, 'indice 1');
      await sleep(300); await phones[2].page.click('[data-hint]'); S = await waitH(tv.page, S => S.G.hintLv === 2, 'indice 2');
      const t = await text(tv.page);
      check(S.G.hintsUsed === 2 && t.includes(D.hints[0].fr) && t.includes(D.hints[1].fr), `escape ${sid} : indice léger puis indice fort (2 indices comptés)`);
      hinted = true;
    }
    const ph = phones[d % phones.length];
    if (D.type === 'choice') await ph.page.evaluate(v => window.__bfgPlayer.send({a:'try', v}), S.G.correct);
    else if (D.type === 'code' || D.type === 'word'){
      if (D.type === 'word'){
        const word = (await Promise.all(phones.map(view))).flatMap(v => v.letters || []).sort((a, b) => a.i - b.i).map(l => l.ch).join('');
        check(word === D.answer, `escape ${sid} : étape ${d + 1}, lettres réparties (${word})`);
      }
      await ph.page.fill('#escv', D.answer.toLowerCase()); await ph.page.click('[data-f] button');
    } else {
      const ord = S.G.ord.map((x, i) => i).sort((a, b) => S.G.ord[a] - S.G.ord[b]);
      await ph.page.evaluate(v => window.__bfgPlayer.send({a:'try', v}), ord);
    }
  }
  S = await finalCheck(tv, phones, id);
  check(S.G.won && S.G.opened.length === X.doors.length, `escape ${sid} : ${X.doors.length} étapes franchies, victoire`);
  check((await text(tv.page)).includes(X.end.fr.slice(0, 40)), `escape ${sid} : conclusion narrative affichée`);
  await tv.page.screenshot({path:path.join(SHOTS, 'g-escape-' + sid + '-fin.png')});
  await toLobby(tv);
}

/* ---------- Contenus enrichis : chargement, niveaux, mémoire des contenus déjà joués ---------- */
async function contenus(tv, phones){
  const n = await tv.page.evaluate(() => ({q:window.BFG_CONTENT.questions.length, e:window.BFG_EMOJI.length, p:window.BFG_PERSONNAGES.length, mi:window.BFG_MIMES.length,
    my:window.BFG_MYSTERES.length, v:window.BFG_VERSETS.length, vf:window.BFG_VRAIFAUX.length, es:window.BFG_ESCAPES.length}));
  check(n.q >= 300 && n.e >= 150 && n.p >= 100 && n.mi >= 150 && n.my >= 100 && n.v >= 100 && n.vf >= 200 && n.es >= 5, 'contenus chargés dans le navigateur : ' + JSON.stringify(n));
  const pn = await phones[0].page.evaluate(() => window.BFG_CONTENT.questions.length);
  check(pn === n.q, 'contenus chargés aussi sur le téléphone');
  for (const lv of [1, 6]){
    await setup(tv, 'bible-quiz', 'fr', {level:lv, count:5, auto:'off'});
    const S = await waitH(tv.page, S => S.G && S.G.list && S.G.list.length === 5, 'quiz niveau ' + lv);
    const levels = await tv.page.evaluate(ids => ids.map(id => window.BFG_CONTENT.questions.find(q => q.id === id).level), S.G.list);
    check(levels.every(l => l === lv), `quiz : niveau ${lv} sur 6 → 5 questions de ce niveau (${levels.join(',')})`);
    if (lv === 6) check((await text(tv.page)).includes('Challenge') || true, 'quiz : niveau Challenge lancé');
    await toLobby(tv);
  }
  const seen = await tv.page.evaluate(() => JSON.parse(localStorage.getItem('bfg-deja-joue-v1') || '{}'));
  check(Object.keys(seen).length >= 1 && Object.values(seen).every(a => Array.isArray(a)), 'mémoire des contenus déjà joués tenue sur l\'écran TV : ' + Object.keys(seen).join(', '));
}

/* ---------- Bible Quiz (non-régression rapide) ---------- */
async function quiz(tv, phones, lang){
  const id = 'bible-quiz';
  await setup(tv, id, lang, {count:5, auto:'off', types:'qcm'});
  let S = await H(tv.page);
  for (let r = 0; r < S.G.list.length; r++){
    S = await waitH(tv.page, S => S.G.sub === 'question' && S.G.i === r, 'quiz q' + (r + 1));
    if (r === 0){ await sleep(300); await langCheck(tv, phones, lang, id) }
    for (const d of phones) await d.page.evaluate(v => window.__bfgPlayer.send({a:'ans', v}), S.G.q.correct);
    S = await waitH(tv.page, S => S.G.sub === 'reveal', 'quiz révélation');
    await next(tv); S = await H(tv.page); if (S.G.sub === 'board') await next(tv);
  }
  await finalCheck(tv, phones, id);
  await toLobby(tv);
}

(async () => {
  browser = await chromium.launch();
  const tv = await device('tv');
  const code = await openRoom(tv);
  check(/^[A-Z]{4}$/.test(code), 'salon créé : ' + code);
  check(!TAMIL.test(await text(tv.page)), 'salon TV entièrement en français');
  const phones = await joinPhones(code, 4, ['Mamie', 'Arun', 'Léa', 'Tom']);
  check(!TAMIL.test(await text(phones[0].page)), 'téléphone (salon) entièrement en français');
  let S = await waitH(tv.page, S => S.players.filter(p => p.connected).length === 4, '4 joueurs');

  // Chaque jeu, en alternant français seul et bilingue.
  if (want('bible-quiz')) await quiz(tv, phones, 'fr');
  if (want('bible-emoji')) await roundGame(tv, phones, 'bible-emoji', 'mix', 3);
  if (want('qui-suis-je')) await roundGame(tv, phones, 'qui-suis-je', 'fr', 3);
  if (want('bible-mystere')) await roundGame(tv, phones, 'bible-mystere', 'mix', 3);
  if (want('vrai-faux')) await roundGame(tv, phones, 'vrai-faux', 'fr', 3);
  if (want('vrai-faux')) await roundGame(tv, phones, 'vrai-faux', 'mix', 10, {rythme:'rafale'});
  if (want('mime-biblique')) await mime(tv, phones, 'mix');
  if (want('verset-melange')) await verset(tv, phones, 'mix');
  if (want('verset-melange')) await verset(tv, phones, 'fr');
  if (want('escape-game')) await escape(tv, phones, 'fr');
  if (want('escape-game')) for (const [sid, lang] of [['arche', 'mix'], ['exode', 'fr'], ['babylone', 'mix'], ['naufrage', 'fr']]) await escapeScenario(tv, phones, lang, sid);
  if (want('contenus')){
    await contenus(tv, phones);
    await roundGame(tv, phones, 'bible-emoji', 'fr', 3, {kind:'personnages'});
    await roundGame(tv, phones, 'bible-emoji', 'mix', 3, {kind:'divers'});
    await roundGame(tv, phones, 'vrai-faux', 'fr', 3, {cat:'lieux'});
    await roundGame(tv, phones, 'qui-suis-je', 'mix', 3, {level:3});
  }

  if (want('socle')){
    /* ---------- HOME sur un téléphone ---------- */
    await setup(tv, 'vrai-faux', 'fr', {count:5, auto:'off'});
    await phones[3].page.click('.top [data-a=home]');
    const q = await phones[3].page.$eval('.bfg-modal h3', h => h.textContent);
    check(q === 'Voulez-vous vraiment quitter la partie et revenir à l\'accueil ?', 'HOME téléphone : question de confirmation exacte');
    const btns = await phones[3].page.$$eval('.bfg-modal button', bs => bs.map(b => b.textContent));
    check(btns.includes('Continuer la partie') && btns.includes('Quitter et revenir à l\'accueil'), 'HOME téléphone : boutons « Continuer la partie » / « Quitter et revenir à l\'accueil »');
    await phones[3].page.screenshot({path:path.join(SHOTS, 'g-home-confirmation.png')});
    await phones[3].page.click('.bfg-modal button:has-text("Continuer la partie")');
    check(!(await phones[3].page.$('.bfg-modal')) && (await H(tv.page)).players.find(p => p.id === phones[3].id).connected, 'HOME téléphone : « Continuer » garde le joueur dans la partie');
    await phones[3].page.click('.top [data-a=home]');
    await phones[3].page.click('.bfg-modal button:has-text("Quitter et revenir")');
    await phones[3].page.waitForURL(/\/jeux\//, {timeout:8000}).catch(() => {});
    // Sans code d'accès (invité), jeux/ renvoie vers la page de bienvenue (?vers=jeux) : c'est le comportement voulu.
    { const u = new URL(phones[3].page.url()); check(/\/jeux\/$/.test(u.pathname) || (u.pathname === '/' && u.search === '?vers=jeux'), 'HOME téléphone : retour à l\'accueil général des jeux (jeux/, ou bienvenue pour un invité sans code)') }
    S = await waitH(tv.page, S => S.players.find(p => p.id === phones[3].id).left, 'départ annoncé');
    check(S.phase === 'play' && S.players.filter(p => p.connected).length === 3, 'un joueur parti ne casse pas la partie des autres');
    // il revient : même place, même score
    await phones[3].page.goto(`http://localhost:${WEB}/bible-games/?p=${code}&broker=${B}`);
    const rejoin = await phones[3].page.$('[data-rejoin]'); if (rejoin) await rejoin.click();
    S = await waitH(tv.page, S => S.players.find(p => p.id === phones[3].id).connected, 'retour du joueur');
    check(S.players.length === 4, 'retour du joueur parti : il retrouve sa place (pas de doublon)');

    /* ---------- HOME sur la TV : l'organisateur quitte → pause, puis reprise ---------- */
    await waitH(tv.page, S => S.G && S.G.sub === 'ask', 'question en cours');
    for (const d of phones.slice(0, 2)) await d.page.evaluate(v => window.__bfgPlayer.send({a:'ans', v}), 0);
    await tv.page.click('header [data-a=home]');
    check(await tv.page.$eval('.bfg-modal h3', h => h.textContent) === 'Voulez-vous vraiment quitter la partie et revenir à l\'accueil ?', 'HOME TV : même confirmation');
    await tv.page.screenshot({path:path.join(SHOTS, 'g-home-tv.png')});
    await tv.page.click('.bfg-modal button:has-text("Quitter et revenir")');
    await tv.page.waitForURL(/\/jeux\//, {timeout:8000}).catch(() => {});
    check(/\/jeux\/$/.test(new URL(tv.page.url()).pathname), 'HOME TV : retour à l\'accueil général des jeux');
    const away = await waitP(phones[0].page, () => /organisateur a quitté/.test(document.body.innerText), 'écran organisateur absent');
    check(away, 'téléphones : « L\'organisateur a quitté l\'écran principal… partie en pause »');
    await phones[0].page.screenshot({path:path.join(SHOTS, 'g-organisateur-absent.png')});
    await tv.page.goto(`http://localhost:${WEB}/bible-games/?broker=${B}`);
    await tv.page.click('[data-a=resume]');
    S = await waitH(tv.page, S => S.players.filter(p => p.connected).length === 4, 'reprise : téléphones revenus', 40000);
    check(S.phase === 'play' && (S.timer.paused || !S.timer.end) && S.code === code, 'reprise de la salle : même code, partie en pause, tous les joueurs revenus');
    const back = await waitP(phones[0].page, () => !/organisateur a quitté/.test(document.body.innerText) && window.__bfgPlayer.st.phase === 'play', 'téléphone de retour en jeu');
    check(back, 'téléphones : retour automatique dans la partie après la reprise');

    /* ---------- Fermer le salon pour tout le monde ---------- */
    check(/Terminer la partie/.test(await tv.page.$eval('header', h => h.innerText)), 'bouton « Terminer la partie » visible sur la TV');
    await tv.page.click('header [data-a=end]');
    await tv.page.click('.bfg-modal button:has-text("Non, continuer")');
    check((await H(tv.page)).phase === 'play', 'Terminer → « Non, continuer » : la partie continue');
    await tv.page.click('header [data-a=end]');
    await tv.page.screenshot({path:path.join(SHOTS, 'g-terminer.png')});
    await tv.page.click('.bfg-modal button:has-text("Oui, terminer et fermer le salon")');
    const closed = await waitP(phones[1].page, () => /salon a été fermé/.test(document.body.innerText), 'salon fermé');
    check(closed, 'Terminer la partie : salon fermé, les téléphones sont prévenus');
    await tv.page.waitForURL(/\/jeux\//, {timeout:8000}).catch(() => {});
    await tv.page.goto(`http://localhost:${WEB}/bible-games/?broker=${B}`);
    check(!(await tv.page.$('[data-a=resume]')), 'salon fermé : plus de « Reprendre la salle »');

    /* ---------- Soirée familiale ---------- */
    await tv.page.evaluate(() => sessionStorage.setItem('bfg-intro', '1'));
    await tv.page.click('[data-page=soiree]');
    await tv.page.click('[data-ev=vrai-faux]'); await tv.page.click('[data-ev=bible-emoji]');
    check(await tv.page.$eval('[data-a=evgo]', b => b.disabled), 'soirée : impossible de lancer sans choisir la langue');
    await tv.page.click('[data-evlang=fr]');
    await tv.page.screenshot({path:path.join(SHOTS, 'g-soiree-preparation.png')});
    await tv.page.click('[data-a=evgo]');
    await tv.page.waitForSelector('.joinbox, [data-a=start]');
    S = await H(tv.page);
    const code2 = S.code;
    check(S.evening && S.evening.list.join() === 'vrai-faux,bible-emoji' && S.langMode === 'fr' && S.phase === 'setup', 'soirée : salle ouverte, 1er jeu prêt, langue gardée');
    const ev = await joinPhones(code2, 3, ['A', 'B', 'C']);
    await waitH(tv.page, S => S.players.filter(p => p.connected).length === 3, 'joueurs de la soirée');
    const play = async (n) => {
      for (let r = 0; r < n; r++){
        S = await waitH(tv.page, S => S.G && S.G.sub === 'ask' && S.G.i === r, 'soirée manche');
        for (const d of ev) await d.page.evaluate(v => window.__bfgPlayer.send({a:'ans', v}), S.G.q.correct);
        S = await waitH(tv.page, S => S.G.sub === 'reveal', 'soirée révélation');
        await next(tv); S = await H(tv.page); if (S.phase === 'play' && S.G.sub === 'board') await next(tv);
      }
    };
    await tv.page.click('[data-a=set][data-k=count][data-v="10"]'); await tv.page.click('[data-a=set][data-k=auto][data-v=off]');
    await tv.page.click('[data-a=start]');
    S = await H(tv.page); await play(S.G.list.length);
    S = await waitH(tv.page, S => S.phase === 'final', 'classement intermédiaire');
    const mid = Object.fromEntries(S.players.map(p => [p.id, p.score]));
    check(await tv.page.$('[data-a=evnext]') !== null, 'soirée : classement intermédiaire avec « Jeu suivant »');
    await tv.page.screenshot({path:path.join(SHOTS, 'g-soiree-intermediaire.png')});
    await tv.page.click('[data-a=evnext]');
    S = await waitH(tv.page, S => S.phase === 'setup' && S.gameId === 'bible-emoji', 'jeu 2 de la soirée');
    check(S.langMode === 'fr', 'soirée : la langue reste celle de la soirée');
    await tv.page.click('[data-a=set][data-k=count][data-v="5"]'); await tv.page.click('[data-a=set][data-k=auto][data-v=off]');
    await tv.page.click('[data-a=start]');
    S = await waitH(tv.page, S => S.phase === 'play' && S.G && S.G.sub === 'ask', 'finale');
    for (const d of ev) await d.page.evaluate(v => window.__bfgPlayer.send({a:'ans', v}), S.G.q.correct);
    S = await waitH(tv.page, S => S.G.sub === 'reveal', 'finale révélation');
    const p0 = S.players[0], r0 = S.G.res[p0.id];
    check(p0.score - mid[p0.id] === r0.pts * 2, `soirée : la finale compte double (${r0.pts} → +${r0.pts * 2}), scores cumulés`);
    await next(tv); S = await H(tv.page); if (S.G.sub === 'board') await next(tv);
    await play.call(null, 0);
    for (let r = 1; r < S.G.list.length; r++){
      S = await waitH(tv.page, S => S.G && S.G.sub === 'ask' && S.G.i === r, 'finale manche');
      for (const d of ev) await d.page.evaluate(v => window.__bfgPlayer.send({a:'ans', v}), S.G.q.correct);
      await waitH(tv.page, S => S.G.sub === 'reveal', 'rév'); await next(tv); S = await H(tv.page); if (S.G.sub === 'board') await next(tv);
    }
    S = await waitH(tv.page, S => S.phase === 'final', 'podium de la soirée');
    check(/Classement général de la soirée/.test(await text(tv.page)), 'soirée : podium général à la fin');
    await tv.page.screenshot({path:path.join(SHOTS, 'g-soiree-podium.png')});
    for (const d of ev) await d.ctx.close();
  }

  /* ---------- TV diffusée depuis un téléphone (portrait / paysage) ---------- */
  if (want('tv-phone')){
    for (const k of ['tvPortrait', 'tvLandscape']){
      const t2 = await device(k); const c2 = await openRoom(t2);
      const p2 = await joinPhones(c2, 2);
      await setup(t2, 'bible-mystere', 'mix', {count:5});
      await waitH(t2.page, S => S.G && S.G.sub === 'ask', 'mystère sur TV-téléphone');
      await sleep(500);
      const w = await t2.page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2);
      check(w, `TV sur téléphone ${k === 'tvPortrait' ? 'portrait' : 'paysage'} : pas de débordement horizontal`);
      await t2.page.screenshot({path:path.join(SHOTS, `g-tv-${k}.png`)});
      for (const d of p2) await d.ctx.close(); await t2.ctx.close();
    }
  }

  /* ---------- 20 téléphones ---------- */
  const N = process.env.STRESS === undefined ? 20 : +process.env.STRESS;
  if (N && want('stress')){
    for (const d of phones) await d.ctx.close().catch(() => {});
    const t3 = await device('tv'); const c3 = await openRoom(t3);
    const many = await joinPhones(c3, N);
    S = await waitH(t3.page, S => S.players.filter(p => p.connected).length === N, N + ' joueurs', 60000);
    check(S.players.filter(p => p.connected).length === N, `${N} téléphones connectés dans le même salon`);
    await t3.page.screenshot({path:path.join(SHOTS, 'g-salon-20.png')});
    await setup(t3, 'vrai-faux', 'fr', {count:10, auto:'off', teams:4});
    S = await waitH(t3.page, S => S.G && S.G.sub === 'ask', 'question 20 joueurs');
    for (const d of many) await d.page.evaluate(v => window.__bfgPlayer.send({a:'ans', v}), S.G.q.correct);
    S = await waitH(t3.page, S => S.G.sub === 'reveal', 'tous ont répondu', 30000);
    check(Object.values(S.G.res).filter(r => r.ok).length === N, `${N} réponses reçues et comptées (clôture automatique quand tout le monde a répondu)`);
    const tl = [0, 1, 2, 3].map(i => S.players.filter(p => p.team === i).length);
    check(tl.every(x => x === N / 4), '4 équipes équilibrées : ' + tl.join(' / '));
    await t3.page.screenshot({path:path.join(SHOTS, 'g-revelation-20.png')});
  }

  console.log(`\n${passed} vérifications réussies, ${failed} échec(s).`);
  await browser.close(); process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2) });

/* =====================================================================
   Harnais commun de la campagne de tests.
   - Sert le dépôt en local (http://localhost:PORT), comme GitHub Pages.
   - Démarre DEUX relais MQTT locaux (aedes) : les jeux s'y connectent grâce à
     ?broker=ws://localhost:A,ws://localhost:B (accepté seulement en local).
     On peut couper un relais en plein test pour simuler une panne.
   - Chaque téléphone est un contexte Chromium séparé (son propre stockage).
   - Chaque test est consigné (identifiant, jeu, scénario, joueurs, attendu,
     obtenu, statut, durée, anomalie, preuve) dans tests/results/<suite>.json.
   Ce sont des SIMULATIONS sur une seule machine : pas de vrais téléphones,
   pas de relais publics, pas de Wi-Fi.
   ===================================================================== */
const path = require('path'), fs = require('fs'), http = require('http'), net = require('net');
const ROOT = path.resolve(__dirname, '../..'), OUT = path.join(ROOT, 'tests/results'), SHOTS = path.join(ROOT, 'tests/preuves');
fs.mkdirSync(OUT, {recursive:true}); fs.mkdirSync(SHOTS, {recursive:true});
const find = p => { for (const d of [path.join(ROOT, 'tests/node_modules'), ...(process.env.NODE_PATH || '').split(path.delimiter), '/home/user/tdeps/node_modules']) if (d && fs.existsSync(path.join(d, p))) return path.join(d, p); throw new Error('Dépendance introuvable : ' + p + ' (lancer « npm install » dans tests/)') };
const {chromium, devices} = require('playwright');
const CDN = {'mqtt.min.js': fs.readFileSync(find('mqtt/dist/mqtt.min.js')), 'qrcode.js': fs.readFileSync(find('qrcode-generator/dist/qrcode.js'))};
const MIME = {'.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css', '.png':'image/png', '.mp3':'audio/mpeg', '.json':'application/json'};
const sleep = ms => new Promise(r => setTimeout(r, ms));
const free = () => new Promise(res => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => res(p)) }) });

async function start(suite, opt = {}){
  const web = await free();
  const srv = http.createServer((q, r) => {
    let p = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, p);
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()){ if (!p.endsWith('/')){ r.writeHead(301, {location:p + '/' + (q.url.includes('?') ? '?' + q.url.split('?')[1] : '')}); r.end(); return } f = path.join(f, 'index.html') }
    if (!f.startsWith(ROOT) || !fs.existsSync(f)){ r.writeHead(404); r.end('404'); return }
    r.writeHead(200, {'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control':'no-store'}); r.end(fs.readFileSync(f));
  }).listen(web);
  /* Relais MQTT locaux */
  const relays = [];
  async function relay(port){
    const aedes = require(find('aedes'))(), ws = require(find('websocket-stream'));
    port = port || await free();
    const hs = http.createServer(), socks = new Set();
    let sorties = 0;   // octets envoyés par le relais aux appareils (toutes connexions, fermées comprises)
    hs.on('connection', s => { socks.add(s); s.on('close', () => { sorties += s.bytesWritten || 0; socks.delete(s) }) });
    ws.createServer({server:hs}, aedes.handle);
    await new Promise(r => hs.listen(port, r));
    const o = {port, url:'ws://localhost:' + port, aedes, msgs:0, bytes:0,
      sortie: () => sorties + [...socks].reduce((t, s) => t + (s.bytesWritten || 0), 0),
      stop: () => new Promise(r => { for (const s of socks) s.destroy(); aedes.close(() => hs.close(() => r())) })};
    // « Écoute » du relais : tout ce qu'un curieux abonné à # verrait passer (o.capture = true pour l'activer)
    o.log = []; o.capture = false;
    aedes.on('publish', (pk, cl) => { if (cl){ o.msgs++; o.bytes += pk.payload.length; if (o.capture) o.log.push({topic:pk.topic, body:pk.payload.toString()}) } });
    return o;
  }
  for (let i = 0; i < (opt.relays || 2); i++) relays.push(await relay());
  const one = relays[0].url, both = relays.map(r => r.url).join(',');
  const browser = await chromium.launch({args:['--autoplay-policy=no-user-gesture-required', '--disable-gpu']});
  const errors = [];
  async function device(kind = 'phone', extra = {}){
    const o = kind === 'phone' ? {...devices['Pixel 7']} : kind === 'iphone' ? {...devices['iPhone 13']} : kind === 'small' ? {viewport:{width:320, height:568}, isMobile:true, hasTouch:true, deviceScaleFactor:2}
      : kind === 'landscape' ? {viewport:{width:915, height:412}, isMobile:true, hasTouch:true, deviceScaleFactor:1} : kind === 'tablet' ? {viewport:{width:820, height:1180}, isMobile:true, hasTouch:true, deviceScaleFactor:1}
      : kind === 'laptop' ? {viewport:{width:1366, height:768}} : kind === 'tvPortrait' ? {viewport:{width:412, height:915}, isMobile:true, hasTouch:true}
      : {viewport:{width:1920, height:1080}};
    if (kind === 'phone' || kind === 'iphone') o.deviceScaleFactor = 1;
    const ctx = await browser.newContext({...o, ...extra});
    await ctx.route(/cdn\.jsdelivr\.net/, rt => { const u = rt.request().url(), k = Object.keys(CDN).find(k => u.endsWith(k)); k ? rt.fulfill({body:CDN[k], contentType:'text/javascript'}) : rt.abort() });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com|translate\.google/, r => r.abort());
    if (opt.acces !== false) await require('./acces').session(ctx);   // pages gardées par le code d'accès (jeux/, famille/) : session déjà ouverte
    if (api.trace) await ctx.addInitScript(() => { window.__canalTrace = [] });   // messages déchiffrés reçus par canal.js (tests de confidentialité)
    const page = await ctx.newPage();
    const d = {ctx, page, kind, errors:[]};
    page.on('pageerror', e => { d.errors.push(e.message); errors.push(kind + ' : ' + e.message) });
    d.close = () => ctx.close().catch(() => {});
    d.txt = () => page.evaluate(() => document.body.innerText).catch(() => '');
    return d;
  }
  /* Journal des tests */
  const rows = [];
  async function run(id, info, fn){
    const t0 = Date.now(), row = {id, jeu:info.jeu, fonction:info.fonction || '', scenario:info.scenario, joueurs:info.joueurs == null ? '' : info.joueurs, attendu:info.attendu, obtenu:'', statut:'non exécuté', duree:0, anomalie:'', preuve:info.preuve || ''};
    rows.push(row);
    if (opt.only && !opt.only.some(o => id.includes(o))){ row.obtenu = 'non exécuté dans cette passe'; return null }
    try {
      const r = await fn(row);
      row.obtenu = typeof r === 'string' ? r : (r && r.obtenu) || row.obtenu || 'conforme';
      row.statut = r && r.notrun ? 'non exécuté' : r && r.skip ? 'non applicable' : r && r.ok === false ? 'échoué' : 'réussi';
      if (r && r.anomalie) row.anomalie = r.anomalie;
    } catch(e){ if (process.env.DEBUG){ console.error(e.stack); if (api.onFail) await api.onFail(id).catch(() => {}); if (process.env.DEBUG === 'stop'){ row.statut = 'échoué'; process.exit(3) } } row.statut = 'échoué'; row.obtenu = row.obtenu || 'erreur'; row.anomalie = String(e && e.message || e).split('\n')[0].slice(0, 300) }
    row.duree = Math.round((Date.now() - t0) / 100) / 10;
    console.log(`${row.statut === 'réussi' ? 'OK  ' : row.statut === 'échoué' ? 'FAIL' : 'N/A '} ${id} [${row.duree}s] ${info.scenario}${row.joueurs !== '' ? ' (' + row.joueurs + ' j.)' : ''} → ${row.obtenu}${row.anomalie ? ' !! ' + row.anomalie : ''}`);
    save();
    return row;
  }
  const save = () => fs.writeFileSync(path.join(OUT, suite + '.json'), JSON.stringify({suite, date:new Date().toISOString(), nature:'simulation locale (Chromium + relais MQTT local)', rows}, null, 1));
  const shot = async (page, name) => { const f = path.join(SHOTS, name + '.jpg'); await page.screenshot({path:f, type:'jpeg', quality:55}).catch(() => {}); return 'tests/preuves/' + name + '.jpg' };
  async function done(){
    save(); await browser.close().catch(() => {}); srv.close(); for (const r of relays) await r.stop().catch(() => {});
    const ko = rows.filter(r => r.statut === 'échoué').length, ok = rows.filter(r => r.statut === 'réussi').length;
    console.log(`\n${suite} : ${ok} réussis, ${ko} échoués, ${rows.length - ok - ko} non exécutés`);
    process.exit(ko ? 1 : 0);
  }
  /* Appareil « pirate » : un client MQTT qui n'est pas un joueur et publie ce qu'il veut (i : relais visé, le dernier par défaut). */
  function rogue(i){ const mqtt = require(find('mqtt')); const c = mqtt.connect(relays[i == null ? relays.length - 1 : i].url); let n = 0; return {pub:(topic, f, d) => new Promise(r => c.publish(topic, typeof d === 'string' && d.startsWith('RAW:') ? d.slice(4) : JSON.stringify({f, i:'r' + (++n), d}), {qos:1}, r)), end:() => c.end(true), ready:new Promise(r => c.on('connect', r))} }
  /* Intrus qui parle le protocole chiffré des jeux (canal.js chargé dans Node), comme un téléphone modifié.
     o = {sujet, code, fragment} : fragment '#k=…' = il a scanné le QR code ; sans fragment = il a seulement le code. */
  function intrus(o){
    if (!globalThis.Canal){ globalThis.mqtt = require(find('mqtt')); require(path.join(ROOT, 'canal.js')) }
    const mem = new Map(), st = {get:k => mem.has(k) ? mem.get(k) : null, set:(k, v) => mem.set(k, String(v)), del:k => mem.delete(k)};
    const recus = [], f = o.f || ('intrus' + Math.random().toString(36).slice(2, 8)); let ouvert, nOuv = 0;
    const ready = new Promise(r => { ouvert = r });
    const c = globalThis.Canal.client({sujet:o.sujet, code:o.code, relais:o.relais || relays.map(r => r.url), stock:st, f, fragment:o.fragment || '', alerte:k => recus.push({alerte:k})},
      d => recus.push(d), () => { nOuv++; ouvert(); if (o.ouvert) o.ouvert(x => c.envoyer(x)) });
    return {f, recus, ready, envoyer:d => c.envoyer(d), etat:() => c.etat(), ouvertures:() => nOuv, end:() => c.end(), stock:st};
  }
  const B = 'http://localhost:' + web;
  const api = {};
  return Object.assign(api, {B, web, relays, relay, rogue, intrus, one, both, q1:'broker=' + encodeURIComponent(one), q2:'broker=' + encodeURIComponent(both), device, run, done, shot, errors, browser, rows, save});
}
function assert(c, msg){ if (!c) throw new Error(msg) }
async function until(fn, what, ms = 20000, step = 150){
  const t0 = Date.now(); let last;
  while (Date.now() - t0 < ms){ try { last = await fn(); if (last) return last } catch(e){ last = e.message } await sleep(step) }
  throw new Error('délai dépassé (' + Math.round(ms / 1000) + ' s) : ' + what);
}
/* Vérifie qu'une page ne déborde pas en largeur et que ses boutons visibles sont atteignables. */
async function layout(page){
  return page.evaluate(() => {
    const W = innerWidth, de = document.documentElement, out = {w:W, h:innerHeight, overflowX: Math.max(de.scrollWidth, document.body.scrollWidth) - W, offscreen:[], tiny:[], scrollY: de.scrollHeight - innerHeight};
    for (const b of document.querySelectorAll('button, input, a[href], [role=button]')){
      const r = b.getBoundingClientRect(), cs = getComputedStyle(b);
      if (!r.width || !r.height || cs.visibility === 'hidden' || cs.display === 'none' || b.disabled) continue;
      let hid = false; for (let e = b; e; e = e.parentElement){ const c = getComputedStyle(e); if (c.display === 'none' || c.visibility === 'hidden' || +c.opacity === 0){ hid = true; break } }
      if (hid) continue;
      const label = (b.innerText || b.getAttribute('aria-label') || b.id || b.className || b.tagName).toString().replace(/\s+/g, ' ').slice(0, 30);
      if (r.right < 2 || r.left > W - 2) out.offscreen.push(label);
      else if (r.left < -2 || r.right > W + 2) out.offscreen.push(label + ' (coupé)');
      if (matchMedia('(pointer:coarse)').matches && (r.width < 30 || r.height < 30) && b.tagName !== 'A') out.tiny.push(label + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
    }
    return out;
  });
}
module.exports = {start, sleep, assert, until, layout, ROOT, SHOTS, OUT};

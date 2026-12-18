/* =====================================================================
   TESTS DE LA BRIQUE DE CHIFFREMENT canal.js (Node, sans navigateur)
   Deux relais MQTT locaux (aedes), une « télé » et des « téléphones » canal.js
   chargés dans Node (Web Crypto de Node), plus des attaquants qui parlent
   directement au relais : écoute, usurpation, message forgé ou rejoué,
   fausse télé (interception), rechargement de la télé, nouvelle salle.
   Vérifie aussi que les copies de canal.js dans les dossiers des jeux sont
   identiques à canal.js (racine) : chaque jeu garde sa copie pour rester autonome.
     node canal.test.js
   SIMULATION locale. Aucun appareil réel, aucun relais public.
   ===================================================================== */
const path = require('path'), http = require('http'), net = require('net'), fs = require('fs'), crypto = require('crypto');
const ROOT = path.resolve(__dirname, '..');
const NM = [path.join(__dirname, 'node_modules'), '/home/user/tdeps/node_modules', ...String(process.env.NODE_PATH || '').split(path.delimiter)].filter(Boolean);
const find = m => { for (const d of NM){ try { return require.resolve(m, {paths:[d]}) } catch(e){} } return require.resolve(m) };
globalThis.mqtt = require(find('mqtt'));
const aedesF = require(find('aedes')), wsS = require(find('websocket-stream'));
require(path.join(ROOT, 'canal.js'));
const C = globalThis.Canal;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const free = () => new Promise(res => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => res(p)) }) });
async function relay(){
  const port = await free(), a = aedesF(), hs = http.createServer(), socks = new Set();
  hs.on('connection', s => { socks.add(s); s.on('close', () => socks.delete(s)) });
  wsS.createServer({server:hs}, a.handle);
  await new Promise(r => hs.listen(port, r));
  const o = {url:'ws://localhost:' + port, log:[], a, stop:() => new Promise(r => { for (const s of socks) s.destroy(); a.close(() => hs.close(() => r())) })};
  a.on('publish', (pk, cl) => { if (cl) o.log.push({t:pk.topic, b:pk.payload.toString()}) });
  // o.bloque(sujet, texte) → true : le relais ne transmet pas ce message (message perdu en route)
  a.authorizeForward = (cl, pk) => o.bloque && o.bloque(pk.topic, pk.payload.toString()) ? null : pk;
  return o;
}
const store = () => { const m = new Map(); return {m, get:k => m.has(k) ? m.get(k) : null, set:(k, v) => m.set(k, String(v)), del:k => m.delete(k)} };
const rows = []; let ok = 0, ko = 0, n = 0;
const check = (c, msg) => {
  const id = 'CAN-' + String(++n).padStart(2, '0');
  rows.push({id, jeu:'TOUS (canal.js)', fonction:'Chiffrement de bout en bout', scenario:msg, joueurs:'', attendu:'conforme', obtenu:c ? 'conforme' : 'non conforme', statut:c ? 'réussi' : 'échoué', duree:0, anomalie:c ? '' : msg, preuve:'tests/canal.test.js'});
  if (c){ ok++; console.log('OK   ' + id + ' ' + msg) } else { ko++; console.log('FAIL ' + id + ' ' + msg) }
};
const until = async (fn, ms = 8000) => { const t = Date.now(); while (Date.now() - t < ms){ if (await fn()) return true; await sleep(50) } return false };
function save(){
  fs.mkdirSync(path.join(__dirname, 'results'), {recursive:true});
  fs.writeFileSync(path.join(__dirname, 'results/canal.json'), JSON.stringify({suite:'canal', date:new Date().toISOString(), nature:'test automatisé (Node, relais MQTT locaux)', rows}, null, 1));
}

(async () => {
  // ---------- Copies de canal.js dans les jeux ----------
  const ref = fs.readFileSync(path.join(ROOT, 'canal.js'), 'utf8');
  for (const c of ['petit-bac/canal.js', 'kirukkal/canal.js', 'kallan/canal.js', 'bible-games/shared/canal.js', 'soiree/canal.js', 'famille/commun/canal.js']){
    const p = path.join(ROOT, c);
    check(fs.existsSync(p) && fs.readFileSync(p, 'utf8') === ref, 'copie ' + c + ' identique à canal.js (racine)');
  }
  const R1 = await relay(), R2 = await relay(), URLS = [R1.url, R2.url];
  const SUJ = 'testjeu/v9/', CODE = 'ABCD';
  // ---------- TV ----------
  const tvStore = store(), recus = [];
  let tvUp = 0;
  const conns = {};
  function tvMsg(m){ recus.push(m); if (m.d && m.d.t === 'join') conns[m.d.id] = m.f; if (m.d === '__ping') tv.envoyer(m.f, '__pong'); if (m.d && m.d.t === 'echo') tv.envoyer(m.f, {t:'echo', v:m.d.v}) }
  let tv = C.hote({sujet:SUJ, code:CODE, relais:URLS, stock:tvStore}, tvMsg, () => tvUp++);
  await tv.pret; await until(() => tv.up());
  check(tv.up(), 'télé prête (2 relais)');
  const lien = tv.lien();
  check(/^#k=[\w-]{22}$/.test(lien), 'lien QR : ' + lien.slice(0, 6) + '…');

  // ---------- Téléphone A par QR ----------
  function phone(name, opts = {}){
    const st = opts.stock || store(), got = [], o = {f:opts.f || ('f' + name + Math.random().toString(36).slice(2, 7)), ups:0, got, st, alertes:[]};
    o.c = C.client(Object.assign({sujet:SUJ, code:CODE, relais:URLS, stock:st, f:o.f, alerte:k => o.alertes.push(k)}, opts.qr === false ? {} : {fragment:opts.fragment || lien}), (d, tous) => got.push({d, tous}), () => { o.ups++; if (opts.join !== false) o.c.envoyer({t:'join', id:opts.id || name, name}) });
    return o;
  }
  const A = phone('A');
  check(await until(() => A.ups > 0), 'A : canal ouvert par QR (' + JSON.stringify(A.c.etat()) + ')');
  check(await until(() => recus.some(m => m.d && m.d.t === 'join' && m.d.id === 'A')), 'télé : join de A reçu, déchiffré');
  check(recus.filter(m => m.d && m.d.t === 'join' && m.d.id === 'A').length === 1, 'join de A reçu une seule fois malgré 2 relais');
  // ordre des messages
  for (let i = 0; i < 30; i++) A.c.envoyer({t:'echo', v:i});
  await until(() => A.got.filter(g => g.d && g.d.t === 'echo').length >= 30);
  const ech = A.got.filter(g => g.d && g.d.t === 'echo').map(g => g.d.v);
  check(ech.length === 30 && ech.every((v, i) => v === i), '30 messages aller-retour, dans l\'ordre, sans doublon (' + ech.length + ')');

  // ---------- Téléphone B par code (sans QR) ----------
  const B = phone('B', {qr:false});
  check(await until(() => B.ups > 0, 12000), 'B : canal ouvert avec le code seul (' + JSON.stringify(B.c.etat()) + ')');
  check(!!B.st.get('canal-cle:' + SUJ + CODE), 'B : clé de salle gardée pour une reconnexion');

  // ---------- Écoute du relais ----------
  const all = R1.log.concat(R2.log);
  const clair = all.filter(x => /"join"|"echo"|"name"/.test(x.b));
  check(!clair.length, 'écoute : aucun message lisible (join, echo, prénom) sur le relais (' + all.length + ' messages)');
  const avecCode = all.filter(x => x.t.includes('/' + CODE + '/'));
  check(avecCode.every(x => x.t.startsWith(SUJ + 'c/' + CODE + '/')), 'écoute : le code n\'apparaît que sur le sujet de demande de clé (chemin sans QR)');
  const qrSeul = R1.log.slice(0, R1.log.findIndex(x => x.t.startsWith(SUJ + 'c/' + CODE + '/')));
  // Code cherché comme valeur (sujet « /ABCD/ » ou texte JSON « "ABCD" ») : une suite de lettres au hasard dans du base64 ne compte pas.
  const montreCode = x => x.t.includes('/' + CODE + '/') || x.t.endsWith('/' + CODE) || x.b.includes('"' + CODE + '"') || x.b.includes('|' + CODE + '|');
  check(qrSeul.length > 3 && !qrSeul.some(montreCode), 'écoute : avec le QR seul, le code n\'apparaît jamais');

  // ---------- Usurpation : un joueur de la salle (connaît la clé) réclame l'identifiant de A ----------
  const nJoinA = recus.filter(m => m.d && m.d.t === 'join' && m.d.id === 'A').length;
  const X = phone('X', {id:'A'});
  await until(() => X.ups > 0);
  await sleep(1500);
  check(X.ups > 0, 'intrus X : canal ouvert (il a scanné le QR)');
  check(recus.filter(m => m.d && m.d.t === 'join' && m.d.id === 'A').length === nJoinA, 'intrus X : son « join » avec l\'identifiant de A est refusé par la télé');
  // A peut toujours revenir avec son identifiant (même appareil = même jeton)
  const A2 = phone('A', {stock:A.st});
  await until(() => recus.filter(m => m.d && m.d.t === 'join' && m.d.id === 'A').length > nJoinA);
  check(recus.filter(m => m.d && m.d.t === 'join' && m.d.id === 'A').length > nJoinA, 'A revient (nouvelle connexion, même appareil) : accepté');
  A2.c.end();

  // ---------- Un joueur de la salle reprend l'identifiant de connexion de A (jeux où l'identité est la connexion) ----------
  const id0 = tv.etat().stats.identite;
  const Y = phone('Y', {f:A.f, join:false});
  await sleep(3500);
  const idY = tv.etat().stats.identite - id0;
  check(Y.ups === 0 && Y.alertes.includes('refus'), 'intrus Y avec l\'identifiant de connexion de A : connexion refusée (' + Y.alertes.join(', ') + ')');
  check(idY >= 1 && idY <= 4, 'refus traité une seule fois, sans relance en boucle (' + idY + ' refus en 3,5 s)');
  Y.c.end();

  // ---------- Faux message au nom de A (sans sa clé) ----------
  const n0 = recus.length;
  const sess = JSON.parse(R1.log.filter(x => x.b.includes('"k":"d"') && x.b.includes('"f":"' + A.f + '"')).pop().b);
  const cl = globalThis.mqtt.connect(R1.url); await new Promise(r => cl.on('connect', r));
  cl.publish(R1.log.find(x => x.b.includes('"k":"h1"')).t, JSON.stringify({k:'d', f:A.f, s:sess.s, x:Buffer.from('nimporte quoi chiffré mais faux').toString('base64')}));
  // rejeu d'un vrai message chiffré de A
  cl.publish(R1.log.find(x => x.b.includes('"k":"h1"')).t, JSON.stringify(sess));
  await sleep(1200);
  check(recus.length === n0, 'faux message et message rejoué au nom de A : ignorés (' + (recus.length - n0) + ' reçu)');

  // ---------- Diffusion ----------
  tv.diffuser({t:'tous', v:42});
  check(await until(() => A.got.some(g => g.tous && g.d.v === 42) && B.got.some(g => g.tous && g.d.v === 42)), 'diffusion chiffrée reçue par A et B');
  check(!R1.log.some(x => x.b.includes('"tous"')), 'diffusion illisible sur le relais');

  // ---------- Interception : une fausse télé répond au téléphone ----------
  // L'attaquant connaît la clé de salle (joueur présent), répond plus vite que la vraie télé,
  // déchiffre la confirmation du téléphone et tente de la rejouer auprès de la vraie télé.
  const r = lien.slice(3), sub = globalThis.mqtt.connect(R1.url); await new Promise(rr => sub.on('connect', rr));
  const cr = crypto.webcrypto.subtle, te = new TextEncoder(), td = new TextDecoder();
  const b64u = u => Buffer.from(u).toString('base64url'), ub = s => new Uint8Array(Buffer.from(s, 'base64url'));
  const kR = await cr.importKey('raw', ub(r), {name:'HMAC', hash:'SHA-256'}, false, ['sign']);
  const mac = async t => b64u(new Uint8Array(await cr.sign('HMAC', kR, te.encode(t)))).slice(0, 22);
  const ecdh = () => cr.generateKey({name:'ECDH', namedCurve:'P-256'}, true, ['deriveBits']);
  const pubOf = async kp => b64u(new Uint8Array(await cr.exportKey('raw', kp.publicKey)));
  async function keys(kp, pub, info){
    const pk = await cr.importKey('raw', ub(pub), {name:'ECDH', namedCurve:'P-256'}, false, []);
    const ikm = await cr.deriveBits({name:'ECDH', public:pk}, kp.privateKey, 256);
    const bk = await cr.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
    const bits = new Uint8Array(await cr.deriveBits({name:'HKDF', hash:'SHA-256', salt:ub(r), info:te.encode(info)}, bk, 512));
    return [await cr.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']), await cr.importKey('raw', bits.slice(32), 'AES-GCM', false, ['encrypt', 'decrypt'])];
  }
  const open_ = async (k, x) => { const u = Buffer.from(x, 'base64'); return JSON.parse(td.decode(await cr.decrypt({name:'AES-GCM', iv:u.subarray(0, 12)}, k, u.subarray(12)))) };
  const seal_ = async (k, o) => { const iv = crypto.webcrypto.getRandomValues(new Uint8Array(12)); const ct = new Uint8Array(await cr.encrypt({name:'AES-GCM', iv}, k, te.encode(JSON.stringify(o)))); return Buffer.concat([iv, ct]).toString('base64') };
  const fake = await ecdh(), fakePub = await pubOf(fake);
  const baseH = R1.log.find(x => x.b.includes('"k":"h1"')).t, base = baseH.slice(0, -1);
  let forged = 0, vole = null, mitm = {ok:false, essai:false};
  const vs = {};
  sub.subscribe(baseH); sub.subscribe(base + 'p/#');
  sub.on('message', async (t, buf) => {
    let m; try { m = JSON.parse(buf) } catch(e){ return }
    if (t === baseH && m.k === 'h1' && m.f.startsWith('fV')){ forged++; vs[m.s] = m; sub.publish(base + 'p/' + m.f, JSON.stringify({k:'h2', s:m.s, p:fakePub, m:await mac('h2|' + m.f + '|' + m.s + '|' + m.p + '|' + fakePub)})) }
    if (t === baseH && m.k === 'c' && m.f.startsWith('fV') && vs[m.s] && !vole){
      try { const [up] = await keys(fake, vs[m.s].p, 'canal|' + SUJ + '|' + m.f + '|' + m.s); vole = await open_(up, m.x) } catch(e){ vole = {erreur:String(e)} }
    }
    if (t.startsWith(base + 'p/fM') && mitm.s && m.s === mitm.s){
      if (m.k === 'h2' && !mitm.essai){
        mitm.essai = true;
        const [up, down] = await keys(mitm.kp, m.p, 'canal|' + SUJ + '|' + mitm.f + '|' + mitm.s); mitm.down = down;
        sub.publish(baseH, JSON.stringify({k:'c', f:mitm.f, s:mitm.s, x:await seal_(up, {n:0, pk:vole.pk, v:vole.v})}));
      }
      if (m.k === 'ok') mitm.ok = true;
    }
  });
  const V = phone('V');
  await until(() => !!vole, 15000);
  check(forged > 0, 'interception : la fausse télé a répondu (' + forged + ' fois)');
  check(vole && vole.pk && vole.v, 'interception : l\'attaquant a déchiffré la confirmation du téléphone (signature de connexion)');
  check(await until(() => V.alertes.includes('conflit')), 'interception détectée par le téléphone (' + V.alertes.length + ' alerte(s))');
  // L'attaquant rejoue la signature volée auprès de la vraie télé.
  mitm.kp = await ecdh(); mitm.f = 'fM' + Date.now() % 1e6; mitm.s = 'sM' + Date.now() % 1e6;
  const mp = await pubOf(mitm.kp);
  sub.subscribe(base + 'p/' + mitm.f);
  sub.publish(baseH, JSON.stringify({k:'h1', v:3, f:mitm.f, s:mitm.s, p:mp, m:await mac('h1|' + mitm.f + '|' + mitm.s + '|' + mp)}));
  await until(() => mitm.essai, 5000); await sleep(2500);
  check(mitm.essai && !mitm.ok, 'signature volée rejouée auprès de la vraie télé : refusée (essai ' + mitm.essai + ', accepté ' + mitm.ok + ')');
  // Contrôle : le même attaquant, avec SA propre clé et une signature valide, est accepté (il a scanné le QR).
  { const sk = await cr.generateKey({name:'ECDSA', namedCurve:'P-256'}, true, ['sign', 'verify']), spk = b64u(new Uint8Array(await cr.exportKey('raw', sk.publicKey)));
    const kp = await ecdh(), f = 'fM' + (Date.now() % 1e6 + 7), s2 = 'sN' + Date.now() % 1e6, p2 = await pubOf(kp); let ok2 = false;
    sub.subscribe(base + 'p/' + f);
    sub.on('message', async (t, buf) => { let m; try { m = JSON.parse(buf) } catch(e){ return } if (t !== base + 'p/' + f || m.s !== s2) return;
      if (m.k === 'h2'){ const [up] = await keys(kp, m.p, 'canal|' + SUJ + '|' + f + '|' + s2); const v = b64u(new Uint8Array(await cr.sign({name:'ECDSA', hash:'SHA-256'}, sk.privateKey, te.encode('c|' + SUJ + '|' + f + '|' + s2 + '|' + p2 + '|' + m.p)))); sub.publish(baseH, JSON.stringify({k:'c', f, s:s2, x:await seal_(up, {n:0, pk:spk, v})})) }
      if (m.k === 'ok') ok2 = true });
    sub.publish(baseH, JSON.stringify({k:'h1', v:3, f, s:s2, p:p2, m:await mac('h1|' + f + '|' + s2 + '|' + p2)}));
    check(await until(() => ok2, 6000), 'contrôle : avec sa propre clé et une signature valide, la connexion est acceptée (le refus précédent vient bien de la signature)');
  }
  const upsPendant = V.ups;
  sub.end(true);
  check(await until(() => V.ups > 0, 15000), 'fausse télé partie : le téléphone se connecte à la vraie télé (ouvert pendant l\'attaque : ' + upsPendant + ' fois)');

  // ---------- Rechargement de la télé (reprise) ----------
  tv.end(); const nUpA = A.ups;
  tv = C.hote({sujet:SUJ, code:CODE, relais:URLS, stock:tvStore, reprise:true}, tvMsg, () => {});
  await tv.pret;
  check(tv.lien() === lien, 'reprise : même clé de salle (même QR code)');
  // le téléphone envoie un ping : la télé ne connaît pas la session → réinitialisation → nouvelle poignée de main
  const pinger = setInterval(() => { A.c.envoyer('__ping'); B.c.envoyer('__ping') }, 1000);
  check(await until(() => A.ups > nUpA, 15000), 'reprise : A refait la poignée de main tout seul');
  clearInterval(pinger);
  const nJ = recus.length; A.c.envoyer({t:'join', id:'A', name:'A'});
  check(await until(() => recus.length > nJ), 'reprise : A peut rejouer (identifiant toujours lié à son appareil)');
  const X2 = phone('X2', {id:'A'}); await until(() => X2.ups > 0); await sleep(1000);
  check(recus.slice(nJ + 1).every(m => !(m.d && m.d.t === 'join' && m.d.id === 'A')) , 'reprise : l\'intrus ne peut toujours pas prendre l\'identifiant de A');

  // ---------- Nouvelle salle avec le même code : nouvelle clé ----------
  tv.end();
  const nA3 = A.ups, nB3 = B.ups, vus3 = new Set();
  const tv3 = C.hote({sujet:SUJ, code:CODE, relais:URLS, stock:tvStore}, m => vus3.add(m.f), () => {});
  check(tv3.lien() !== lien, 'nouvelle salle : nouvelle clé de salle');
  // Télé remplacée (mémoire effacée) : chaque téléphone remarque le silence (12 s), essaie l'ancienne clé,
  // puis redemande la nouvelle avec le code. Y compris B, dont la clé venait déjà du code (défaut trouvé par SOI-17).
  const t3 = Date.now();
  check(await until(() => A.ups > nA3 && B.ups > nB3, 45000), `nouvelle télé : A (QR) et B (code) se reconnectent seuls en ${Math.round((Date.now() - t3) / 1000)} s (${JSON.stringify(B.c.etat())})`);
  A.c.envoyer('__ping'); B.c.envoyer('__ping');
  check(await until(() => vus3.has(A.f) && vus3.has(B.f), 5000), 'nouvelle télé : messages de A et B reçus avec la nouvelle clé');
  tv3.end();

  // ---------- Télé disparue au milieu d'une poignée de main ----------
  // Le dernier message du téléphone (« c ») est perdu, puis la télé est remplacée : le téléphone ne doit pas rester bloqué.
  const tv4 = C.hote({sujet:SUJ, code:CODE, relais:URLS, stock:store()}, () => {}, () => {});
  await tv4.pret; await until(() => tv4.up());
  const perdC = (t, b) => { try { return JSON.parse(b).k === 'c' } catch(e){ return false } };
  R1.bloque = R2.bloque = perdC;
  const D = phone('D', {fragment:tv4.lien()});
  check(await until(() => D.c.etat().etape === 'c', 8000), 'poignée de main interrompue : D attend la confirmation (' + JSON.stringify(D.c.etat()) + ')');
  tv4.end(); R1.bloque = R2.bloque = null;
  const vus5 = new Set(), tv5 = C.hote({sujet:SUJ, code:CODE, relais:URLS, stock:store()}, m => vus5.add(m.f), () => {});
  const t5 = Date.now();
  check(await until(() => D.ups > 0, 60000), `télé remplacée pendant la poignée de main : D se connecte à la nouvelle télé en ${Math.round((Date.now() - t5) / 1000)} s (${JSON.stringify(D.c.etat())})`);
  D.c.envoyer('__ping'); check(await until(() => vus5.has(D.f), 5000), 'nouvelle télé : message de D reçu');
  tv5.end(); D.c.end();

  for (const p of [A, B, X, V, X2]) p.c.end();
  cl.end(true);
  await R1.stop(); await R2.stop();
  save();
  console.log(`\ncanal : ${ok} réussis, ${ko} échoués`);
  process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); check(false, 'erreur inattendue : ' + e.message); save(); process.exit(2) });

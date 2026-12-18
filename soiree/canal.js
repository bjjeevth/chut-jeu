/* =====================================================================
   CANAL — liaison chiffrée de bout en bout entre la télé et les téléphones.
   Brique commune, copiée dans chaque jeu (comme presence.js) : chaque jeu
   reste indépendant. Les copies doivent rester identiques (test unitaire).

   Pourquoi : les relais MQTT publics (HiveMQ, EMQX) sont ouverts à tous.
   Sans ce canal, n'importe qui abonné au relais pouvait lire les cartes,
   les mots, les réponses, et prendre la place d'un joueur.

   Ce que fait le canal :
   - Une clé de salle R (128 bits, tirée au hasard par la télé) voyage
     uniquement dans le QR code, après le « # » de l'adresse : le navigateur
     ne l'envoie jamais à un serveur. Les sujets MQTT sont masqués (dérivés
     de R) : le code de la partie n'apparaît plus sur le relais.
   - Chaque téléphone fait un échange de clés ECDH P-256 avec la télé,
     authentifié par R (HMAC-SHA-256). Une clé AES-GCM 256 bits par sens et
     par connexion : un joueur ne peut pas lire les messages d'un autre.
   - Chaque téléphone a sa clé de signature (ECDSA P-256, une par salle,
     gardée sur l'appareil). Il signe chaque connexion ; la télé lie chaque
     identifiant de joueur à cette clé : rejouer l'identifiant d'un autre ne
     permet plus de prendre sa place, et rien de réutilisable ne circule.
   - Messages numérotés : un message rejoué ou reçu deux fois (deux relais)
     est ignoré. Les messages pour tous (diffusion) ont leur propre clé.
   - Code saisi à la main (sans QR) : le téléphone demande R à la télé par un
     échange de clés ECDH sur un sujet qui contient le code. Ce chemin est
     moins sûr (le code passe sur le relais) : quelqu'un qui surveille le
     relais au bon moment pourrait entrer dans le salon comme un nouveau
     joueur, visible à l'écran, mais ne pourrait ni lire les secrets des
     autres ni prendre la place de quelqu'un.
   - Si deux « télés » différentes répondent au même téléphone (tentative
     d'interception), le téléphone abandonne cette connexion et recommence.

   Limites (dites honnêtement) : un joueur présent dans la salle connaît R ;
   avec un programme spécialisé il pourrait tenter d'intercepter un autre
   téléphone au moment exact de sa connexion : la double réponse est alors
   détectée et la connexion recommencée. Le relais voit toujours qui
   communique, quand, et la taille des messages.

   Utilisation (le jeu garde sa propre logique de connexion) :
     Télé :      const r = Canal.hote({sujet, code, relais, stock}, m => …, () => …)
                 m = {f, i, d} comme avant ; r.envoyer(f, d) ; r.diffuser(d) ;
                 r.up() ; r.lien() → '#k=…' à ajouter à l'adresse du QR code.
                 Option ouverture(f) : appelée quand un téléphone ouvre une nouvelle
                 liaison (après une coupure, la précédente est abandonnée). Le jeu y
                 oublie sa connexion f : le message suivant du téléphone est traité
                 comme une arrivée (le téléphone se réinscrit, comme avant).
     Téléphone : const r = Canal.client({sujet, code, relais, stock, f}, (d, tous) => …, () => …)
                 r.envoyer(d) ; r.up() ; r.end().
   ===================================================================== */
(function(root){
'use strict';
if (root.Canal) return;
const VERSION = 3;
const CR = root.crypto && root.crypto.subtle;
const TE = new TextEncoder(), TD = new TextDecoder();
const rnd = n => root.crypto.getRandomValues(new Uint8Array(n));
const b64 = u => { let s = ''; for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s) };
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const b64u = u => b64(u).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = s => unb64(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4));
const alea = n => b64u(rnd(n)).replace(/[-_]/g, 'x').slice(0, n);   // identifiant court (lettres et chiffres)
const str = (v, max) => typeof v === 'string' && v.length > 0 && v.length <= max;
const ID_OK = /^[\w.-]{1,40}$/;
// Clé de salle lue dans l'adresse au chargement de la page (avant toute réécriture de l'adresse par le jeu).
const FRAG = (() => { try { const m = /[#&]k=([\w-]{22})(?:&|$)/.exec(root.location ? root.location.hash : ''); return m ? m[1] : '' } catch(e){ return '' } })();

/* ---------- Briques cryptographiques (Web Crypto) ---------- */
const hmacCle = raw => CR.importKey('raw', raw, {name:'HMAC', hash:'SHA-256'}, false, ['sign']);
const mac = async (cle, txt) => b64u(new Uint8Array(await CR.sign('HMAC', cle, TE.encode(txt)))).slice(0, 22);
const sha = async u => new Uint8Array(await CR.digest('SHA-256', u));
const paire = () => CR.generateKey({name:'ECDH', namedCurve:'P-256'}, false, ['deriveBits']);
const pubDe = async kp => b64u(new Uint8Array(await CR.exportKey('raw', kp.publicKey)));
async function cles(kp, pubTxt, sel, info, n){
  const pub = await CR.importKey('raw', unb64u(pubTxt), {name:'ECDH', namedCurve:'P-256'}, false, []);
  const ikm = await CR.deriveBits({name:'ECDH', public:pub}, kp.privateKey, 256);
  const base = await CR.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  const bits = new Uint8Array(await CR.deriveBits({name:'HKDF', hash:'SHA-256', salt:sel, info:TE.encode(info)}, base, 256 * n));
  const out = [];
  for (let i = 0; i < n; i++) out.push(await CR.importKey('raw', bits.slice(32 * i, 32 * i + 32), 'AES-GCM', false, ['encrypt', 'decrypt']));
  return out;
}
const aesCle = raw => CR.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']);
async function scelle(cle, obj){
  const iv = rnd(12), ct = new Uint8Array(await CR.encrypt({name:'AES-GCM', iv}, cle, TE.encode(JSON.stringify(obj))));
  const out = new Uint8Array(12 + ct.length); out.set(iv); out.set(ct, 12);
  return b64(out);
}
async function ouvre(cle, x){
  const u = unb64(x);
  return JSON.parse(TD.decode(await CR.decrypt({name:'AES-GCM', iv:u.slice(0, 12)}, cle, u.slice(12))));
}
// Fenêtre anti-doublon : chaque numéro n'est accepté qu'une fois ; trop vieux = refusé.
function fenetre(){
  const vus = new Set(), file = []; let bas = -1;
  return n => {
    if (!Number.isInteger(n) || n <= bas || vus.has(n)) return false;
    vus.add(n); file.push(n);
    if (file.length > 2048){ const v = file.shift(); vus.delete(v); if (v > bas) bas = v }
    return true;
  };
}
// File d'attente : les opérations chiffrées (asynchrones) restent dans l'ordre d'arrivée.
function file(){ let p = Promise.resolve(); return fn => { p = p.then(fn).catch(() => {}); return p } }

/* ---------- Relais MQTT (plusieurs en même temps, abonnements dynamiques) ---------- */
function bus(urls, qos, surMsg, surUp){
  const subs = new Set();
  const cls = urls.map(u => {
    const cl = root.mqtt.connect(u, {reconnectPeriod:3000, connectTimeout:10000, keepalive:30});
    cl.on('connect', () => {
      const l = [...subs];
      if (!l.length){ surUp(); return }
      cl.subscribe(l, {qos}, e => { if (!e) surUp() });
    });
    cl.on('message', (t, buf) => {
      if (buf.length > 262144) return;
      let m; try { m = JSON.parse(buf) } catch(e){ return }
      if (m && typeof m === 'object' && !Array.isArray(m)) surMsg(String(t), m);
    });
    cl.on('error', () => {});
    return cl;
  });
  return {
    sub(t){ if (subs.has(t)) return; subs.add(t); cls.forEach(c => { if (c.connected) c.subscribe(t, {qos}) }) },
    unsub(t){ if (!subs.delete(t)) return; cls.forEach(c => { if (c.connected) c.unsubscribe(t) }) },
    pub(t, o){ const s = JSON.stringify(o); cls.forEach(c => { if (c.connected) c.publish(t, s, {qos}) }) },
    up: () => cls.some(c => c.connected),
    end(){ cls.forEach(c => { try { c.end(true) } catch(e){} }) }
  };
}
const stockSur = s => s && s.get ? s : {get(){ return null }, set(){}, del(){}};
const lire = (st, k) => { try { return JSON.parse(st.get(k) || 'null') } catch(e){ return null } };
const sujetDe = (o, tag) => o.sujet + 's/' + tag + '/';
const codeDe = o => String(o.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
const actifs = new Set();      // liaisons ouvertes sur cette page (diagnostic et tests)
const identiteParDefaut = d => d && typeof d === 'object' && d.t === 'join' && d.id != null ? String(d.id).slice(0, 40) : null;

/* =====================================================================
   TÉLÉ (hôte, arbitre de la partie)
   ===================================================================== */
function hote(o, surMsg, surUp){
  if (!CR) throw new Error('Web Crypto indisponible');
  const st = stockSur(o.stock), code = codeDe(o), CLE = 'canal-tv:' + o.sujet + code;
  const identite = o.identite || identiteParDefaut, qos = o.qos == null ? 1 : o.qos;
  // Clé de salle : reprise après un rechargement de la télé (même code = même QR code).
  let mem = lire(st, CLE);
  // Nouvelle salle : toujours une nouvelle clé. Reprise d'une partie sauvegardée : on garde la même.
  if (!o.reprise || !mem || !str(mem.r, 22) || Date.now() - (mem.t || 0) > 24 * 3600e3) mem = {r:b64u(rnd(16)), t:Date.now(), l:{}};
  const R = unb64u(mem.r), liens = mem.l || {};
  let notee = null;
  const garde = () => { clearTimeout(notee); notee = setTimeout(() => {
    const k = Object.keys(liens); if (k.length > 1500) k.slice(0, k.length - 1500).forEach(x => delete liens[x]);
    try { st.set(CLE, JSON.stringify({r:mem.r, t:mem.t, l:liens})) } catch(e){}
  }, 300) };
  garde();
  // Nettoyage des salles de plus de 24 h laissées par d'anciennes parties.
  try { const ls = root.localStorage; for (let i = ls.length - 1; i >= 0; i--){ const k = ls.key(i); if (k && k.startsWith('canal-tv:') && k !== CLE){ let v = null; try { v = JSON.parse(ls.getItem(k)) } catch(e){} if (!v || Date.now() - (v.t || 0) > 24 * 3600e3) ls.removeItem(k) } } } catch(e){}

  const sessions = new Map(), courante = {}, diff = file();
  const refusees = new Set();   // connexions refusées (identité d'un autre appareil) : jamais relancées
  let kR, base, tv, tvPub, G, gRaw, ep, gn = 0, b = null, pret = false, fini = false;
  const t0 = {};               // limites de fréquence (réinitialisation, demandes de clé)
  const trop = (k, ms) => { const t = Date.now(); if (t0[k] && t - t0[k] < ms) return true; t0[k] = t; return false };
  let demandes = 0, fenetreDem = Date.now();
  // Compteurs : messages refusés par motif (visibles dans les tests et pour le diagnostic).
  const stats = {messages:0, mac:0, inconnu:0, dechiffrement:0, rejeu:0, signature:0, identite:0};

  async function init(){
    kR = await hmacCle(R);
    base = sujetDe(o, await mac(kR, 'sujet|' + o.sujet));
    tv = await paire(); tvPub = await pubDe(tv);
    gRaw = b64u(rnd(32)); G = await aesCle(unb64u(gRaw)); ep = alea(8);
    b = bus(o.relais, qos, recu, () => { if (!fini && pret) surUp() });
    b.sub(base + 'h'); b.sub(o.sujet + 'c/' + code + '/h');
    pret = true;
    if (b.up()) surUp();
  }
  const ok = init().catch(e => { try { console.error('Canal :', e) } catch(_){} });

  function reinit(f, s){
    if (!ID_OK.test(f) || !str(s, 24) || trop('r' + s, 3000)) return;
    mac(kR, 'r|' + f + '|' + s).then(m => b.pub(base + 'p/' + f, {k:'r', s, m}));
  }
  function recu(t, m){
    if (fini) return;
    if (t === base + 'h') return deTel(m);
    if (t === o.sujet + 'c/' + code + '/h' && m.k === 'q') return demande(m);
  }
  // Code saisi à la main : le téléphone obtient la clé de salle par un échange ECDH.
  async function demande(m){
    if (!ID_OK.test(m.f || '') || !str(m.p, 100)) return;
    if (Date.now() - fenetreDem > 60000){ fenetreDem = Date.now(); demandes = 0 }
    if (++demandes > 120 || trop('q' + m.f, 1500)) return;
    try {
      const [K] = await cles(tv, m.p, TE.encode('code'), 'code|' + o.sujet + '|' + code + '|' + m.f + '|' + m.p, 1);
      b.pub(o.sujet + 'c/' + code + '/p/' + m.f, {k:'q', p:tvPub, x:await scelle(K, {r:mem.r})});
    } catch(e){}
  }
  async function deTel(m){
    const f = m.f, s = m.s;
    if (!ID_OK.test(f || '') || !str(s, 24)) return;
    let S = sessions.get(s);
    if (m.k === 'h1'){
      if (!str(m.p, 100) || !str(m.m, 30) || m.v !== VERSION) return;
      if (S){ if (S.pp === m.p && S.f === f && Date.now() - (S.th || 0) > 1000) S.pret.then(() => { if (S.h2){ S.th = Date.now(); b.pub(base + 'p/' + f, S.h2) } }); return }
      if (await mac(kR, 'h1|' + f + '|' + s + '|' + m.p) !== m.m){ stats.mac++; return }
      if (sessions.has(s)) return;
      // Limite : 400 connexions en cours au maximum (les plus anciennes non abouties sont retirées).
      if (sessions.size >= 400){ for (const [k, v] of sessions) if (!v.ouverte){ sessions.delete(k); break } }
      if (sessions.size >= 400) return;
      S = {s, f, pp:m.p, ouverte:false, vu:Date.now(), fen:fenetre(), q:file(), out:file(), n:0};
      sessions.set(s, S);
      S.pret = (async () => {
        const [up, down] = await cles(tv, m.p, R, 'canal|' + o.sujet + '|' + f + '|' + s, 2);
        S.up = up; S.down = down;
        S.h2 = {k:'h2', s, p:tvPub, m:await mac(kR, 'h2|' + f + '|' + s + '|' + m.p + '|' + tvPub)};
        S.th = Date.now(); b.pub(base + 'p/' + f, S.h2);
      })().catch(() => sessions.delete(s));
      return;
    }
    if (!S || S.f !== f || !str(m.x, 200000)){ stats.inconnu++; if ((m.k === 'd' || m.k === 'c') && !refusees.has(s)) reinit(f, s); return }
    S.q(async () => {
      await S.pret; if (!S.up) return;
      let p; try { p = await ouvre(S.up, m.x) } catch(e){ stats.dechiffrement++; return }
      if (!p || typeof p !== 'object') return;
      S.vu = Date.now();
      if (m.k === 'c'){
        if (S.ouverte){ if (Date.now() - (S.tok || 0) > 1000) envoyerS(S, null, true); return }
        if (!str(p.pk, 100) || !str(p.v, 100)) return;
        // Signature de la connexion par la clé de l'appareil (inutilisable pour une autre connexion).
        try {
          const pk = await CR.importKey('raw', unb64u(p.pk), {name:'ECDSA', namedCurve:'P-256'}, false, ['verify']);
          if (!await CR.verify({name:'ECDSA', hash:'SHA-256'}, pk, unb64u(p.v), TE.encode('c|' + o.sujet + '|' + f + '|' + s + '|' + S.pp + '|' + tvPub))){ stats.signature++; return }
        } catch(e){ stats.signature++; return }
        const h = b64u(await sha(unb64u(p.pk))).slice(0, 22);
        const lf = 'f:' + f;
        if (liens[lf] && liens[lf] !== h){
          stats.identite++; envoyerBrut(S, {k:'e', e:'id'}); sessions.delete(s);
          if (refusees.size > 500) refusees.clear();
          refusees.add(s); return;          // la copie reçue par l'autre relais ne doit pas relancer cette connexion
        }
        if (!liens[lf]){ liens[lf] = h; garde() }
        S.h = h; S.ouverte = true;
        const anc = courante[f]; courante[f] = s;
        if (anc && anc !== s) sessions.delete(anc);
        // Ce que le jeu a envoyé sur l'ancienne liaison (ex. « qui es-tu ? ») n'arrivera jamais :
        // le jeu repart d'une connexion neuve pour ce téléphone.
        if (o.ouverture) try { o.ouverture(f) } catch(e){}
        envoyerS(S, null, true);
        return;
      }
      if (m.k !== 'd' || !S.ouverte) return;
      if (courante[f] !== s){ stats.inconnu++; reinit(f, s); return }
      if (!S.fen(p.n)){ stats.rejeu++; return }
      const d = p.d, id = identite(d);
      if (id != null){
        const li = 'i:' + id;
        if (liens[li] && liens[li] !== S.h){ stats.identite++; return }      // identifiant d'un autre appareil : refusé
        if (!liens[li]){ liens[li] = S.h; garde() }
      }
      stats.messages++;
      surMsg({f, i:null, d});
    });
  }
  function envoyerBrut(S, obj){
    S.out(async () => { b.pub(base + 'p/' + S.f, {k:obj.k, s:S.s, x:await scelle(S.down, {e:obj.e})}) });
  }
  function envoyerS(S, d, accueil){
    S.out(async () => {
      await S.pret; if (!S.down) return;
      if (accueil){ S.tok = Date.now(); b.pub(base + 'p/' + S.f, {k:'ok', s:S.s, x:await scelle(S.down, {n:0, g:gRaw, e:ep})}); return }
      b.pub(base + 'p/' + S.f, {k:'d', s:S.s, x:await scelle(S.down, {n:++S.n, d})});
    });
  }
  setInterval(() => {
    const t = Date.now();
    for (const k in t0) if (t - t0[k] > 60000) delete t0[k];
    for (const [k, S] of sessions) if ((!S.ouverte && t - S.vu > 60000) || t - S.vu > 30 * 60000){ sessions.delete(k); if (courante[S.f] === k) delete courante[S.f] }
  }, 30000);

  const H = {
    version: VERSION,
    role: 'tv',
    pret: ok,
    up: () => pret && !!b && b.up(),
    lien: () => '#k=' + mem.r,
    envoyer(f, d){ const S = sessions.get(courante[f]); if (S && S.ouverte) envoyerS(S, d) },
    diffuser(d){ if (!pret) return; diff(async () => { b.pub(base + 'a', {k:'a', e:ep, x:await scelle(G, {n:++gn, d})}) }) },
    etat: () => ({role:'tv', sessions:[...sessions.values()].filter(S => S.ouverte).length, stats:Object.assign({}, stats)}),
    end(){ fini = true; actifs.delete(H); if (b) b.end() }
  };
  actifs.add(H);
  return H;
}

/* =====================================================================
   TÉLÉPHONE
   ===================================================================== */
function client(o, surMsg, surUp){
  if (!CR) throw new Error('Web Crypto indisponible');
  const st = stockSur(o.stock), code = codeDe(o), f = String(o.f), qos = o.qos == null ? 1 : o.qos;
  const CLE = 'canal-cle:' + o.sujet + code;
  let dernier = Date.now(), dem = null, fini = false, ouvert = false, b = null, kR = null, base = '', S = null, G = null, ep = '', gfen = null, essais = 0, tDem = null, chemin = '', confirmee = true;
  const alerte = k => { try { o.alerte && o.alerte(k) } catch(e){} };
  // Tests automatiques uniquement : window.__canalTrace (tableau créé par le test) reçoit chaque message déchiffré.
  const livre = (d, tous) => { if (root.__canalTrace) try { root.__canalTrace.push({d, tous}) } catch(e){} surMsg(d, tous) };
  // Clé de signature de l'appareil pour cette salle : prouve à la télé que c'est bien le même téléphone.
  const SIG = 'canal-sig:' + o.sujet + code;
  let sig = null;
  const signataire = async () => {
    if (sig) return sig;
    const v = lire(st, SIG), alg = {name:'ECDSA', namedCurve:'P-256'};
    if (v && v.j && str(v.p, 100) && Date.now() - (v.t || 0) < 24 * 3600e3){
      try { sig = {k:await CR.importKey('jwk', v.j, alg, false, ['sign']), p:v.p}; return sig } catch(e){}
    }
    const kp = await CR.generateKey(alg, true, ['sign', 'verify']), j = await CR.exportKey('jwk', kp.privateKey);
    sig = {k:await CR.importKey('jwk', j, alg, false, ['sign']), p:b64u(new Uint8Array(await CR.exportKey('raw', kp.publicKey)))};
    st.set(SIG, JSON.stringify({j, p:sig.p, t:Date.now()}));
    return sig;
  };
  // Clé de salle : QR code (#k=…) en priorité, sinon celle gardée pour ce code (moins de 12 h).
  let r = '', deQR = false;
  const frag = o.fragment != null ? ((/[#&]?k=([\w-]{22})(?:&|$)/.exec(String(o.fragment)) || [])[1] || '') : FRAG;
  if (frag){ r = frag; deQR = true; st.set(CLE, JSON.stringify({r, t:Date.now()})) }
  else { const v = lire(st, CLE); if (v && str(v.r, 22) && Date.now() - v.t < 12 * 3600e3) r = v.r }

  b = bus(o.relais, qos, recu, () => {
    if (fini) return;
    if (ouvert) surUp();
    else if (S) relance();
    else if (!r) demander();
  });
  if (r) avecCle(); else { chemin = 'code'; b.sub(o.sujet + 'c/' + code + '/p/' + f); demander() }

  // Télé silencieuse depuis 12 s alors que le relais répond : nouvelle poignée de main (télé rechargée ou remplacée).
  // Les jeux envoient un message de vie toutes les 4 à 5 s, et la télé y répond.
  const veille = setInterval(() => { if (!fini && ouvert && b.up() && Date.now() - dernier > 12000){ ouvert = false; dernier = Date.now(); nouvelle() } }, 3000);
  /* --- Code saisi à la main : demander la clé de salle à la télé --- */
  async function demander(){
    if (fini || r) return;
    if (!dem){ const kp = await paire(); dem = {kp, p:await pubDe(kp), recus:new Map()} }
    if (b.up()) b.pub(o.sujet + 'c/' + code + '/h', {k:'q', f, p:dem.p});
    clearTimeout(tDem); tDem = setTimeout(demander, 3000);
  }
  async function reponse(m){
    if (!dem || r || !str(m.p, 100) || !str(m.x, 400)) return;
    let v; try {
      const [K] = await cles(dem.kp, m.p, TE.encode('code'), 'code|' + o.sujet + '|' + code + '|' + f + '|' + dem.p, 1);
      v = await ouvre(K, m.x);
    } catch(e){ return }
    if (!v || !str(v.r, 22) || r) return;
    dem.recus.set(v.r, 1);
    if (dem.attente) return;
    // On attend un instant : deux réponses différentes = quelqu'un se fait passer pour la télé.
    dem.attente = setTimeout(() => {
      if (fini || r) return;
      if (dem.recus.size !== 1){ alerte('conflit'); dem = null; setTimeout(demander, 1000); return }
      clearTimeout(tDem); r = [...dem.recus.keys()][0]; dem = null; confirmee = false;
      st.set(CLE, JSON.stringify({r, t:Date.now()}));
      b.unsub(o.sujet + 'c/' + code + '/p/' + f);
      avecCle();
    }, 700);
  }

  /* --- Avec la clé de salle : poignée de main authentifiée --- */
  async function avecCle(){
    if (!chemin) chemin = deQR ? 'qr' : 'memoire';
    kR = await hmacCle(unb64u(r));
    base = sujetDe(o, await mac(kR, 'sujet|' + o.sujet));
    b.sub(base + 'p/' + f); b.sub(base + 'a');
    nouvelle();
  }
  async function nouvelle(){
    if (fini) return;
    ouvert = false; essais = 0;
    const kp = await paire(), p = await pubDe(kp), s = alea(10);
    S = {s, kp, p, tvp:'', etape:'h1', n:0, fen:fenetre(), q:file(), out:file()};
    S.h1 = {k:'h1', v:VERSION, f, s, p, m:await mac(kR, 'h1|' + f + '|' + s + '|' + p)};
    relance();
  }
  function relance(){
    if (fini || !S || ouvert) return;
    clearTimeout(S.t);
    if (b.up()){
      if (S.etape === 'h1') b.pub(base + 'h', S.h1);
      else if (S.c) b.pub(base + 'h', S.c);
      essais++;
    }
    // Aucune réponse avec cette clé de salle : la télé a peut-être été remplacée (nouvelle clé),
    // on redemande la clé avec le code de la partie (clé gardée en mémoire ou déjà utilisée : vite ;
    // clé du QR code : un peu plus tard ; clé que la télé vient de donner et pas encore utilisée : bien plus tard).
    // Poignée de main commencée mais jamais confirmée (télé disparue ou remplacée entre-temps) : on recommence.
    if (S.etape === 'c' && essais >= 4){ nouvelle(); return }
    if (S.etape === 'h1' && essais >= (deQR ? 3 : confirmee ? 2 : 6)){
      st.del(CLE); r = ''; deQR = false; chemin = 'code'; b.unsub(base + 'p/' + f); b.unsub(base + 'a'); S = null;
      b.sub(o.sujet + 'c/' + code + '/p/' + f); demander(); return;
    }
    S.t = setTimeout(relance, 3000);
  }
  function recu(t, m){
    if (fini) return;
    if (!r){ if (t === o.sujet + 'c/' + code + '/p/' + f && m.k === 'q') reponse(m); return }
    if (t === base + 'a'){ if (ouvert && m.k === 'a' && m.e === ep && str(m.x, 300000)){ dernier = Date.now(); diffusion(m) } return }
    if (t !== base + 'p/' + f || !S || m.s !== S.s) return;
    const s = S;
    dernier = Date.now();
    s.q(async () => {
      if (s !== S || fini) return;
      if (m.k === 'h2'){
        if (!str(m.p, 100) || !str(m.m, 30)) return;
        if (await mac(kR, 'h2|' + f + '|' + s.s + '|' + s.p + '|' + m.p) !== m.m) return;
        if (s.tvp){ if (s.tvp !== m.p){ alerte('conflit'); setTimeout(nouvelle, 500) } return }   // deux télés différentes : connexion abandonnée
        s.tvp = m.p;
        [s.up, s.down] = await cles(s.kp, m.p, unb64u(r), 'canal|' + o.sujet + '|' + f + '|' + s.s, 2);
        const sg = await signataire();
        const v = b64u(new Uint8Array(await CR.sign({name:'ECDSA', hash:'SHA-256'}, sg.k, TE.encode('c|' + o.sujet + '|' + f + '|' + s.s + '|' + s.p + '|' + m.p))));
        s.c = {k:'c', f, s:s.s, x:await scelle(s.up, {n:0, pk:sg.p, v})};
        s.etape = 'c'; essais = 0; relance();
        return;
      }
      if (m.k === 'r'){
        if (s.etape === 'refus' || !str(m.m, 30) || await mac(kR, 'r|' + f + '|' + s.s) !== m.m) return;   // connexion refusée : pas de relance
        ouvert = false; nouvelle(); return;          // la télé a été rechargée : nouvelle poignée de main
      }
      if (!s.down || !str(m.x, 300000)) return;
      let p; try { p = await ouvre(s.down, m.x) } catch(e){ return }
      if (!p || typeof p !== 'object') return;
      if (m.k === 'ok'){
        if (ouvert || !str(p.g, 50)) return;
        if (String(p.e || '') !== ep || !G){ G = await aesCle(unb64u(p.g)); ep = String(p.e || ''); gfen = fenetre() }
        // La clé a fonctionné : si la télé se tait plus tard, elle a sans doute été remplacée (on redemandera la clé plus vite).
        clearTimeout(s.t); s.etape = 'ok'; ouvert = true; deQR = false; confirmee = true; dernier = Date.now(); surUp();
        return;
      }
      if (m.k === 'e'){ alerte('refus'); clearTimeout(s.t); s.etape = 'refus'; return }
      if (m.k === 'd' && ouvert && s.fen(p.n)) livre(p.d, false);
    });
  }
  async function diffusion(m){
    const s = S;
    s.q(async () => {
      let p; try { p = await ouvre(G, m.x) } catch(e){ return }
      if (p && gfen(p.n)) livre(p.d, true);
    });
  }
  const H = {
    version: VERSION,
    role: 'telephone',
    up: () => ouvert && b.up(),
    envoyer(d){
      if (!ouvert || !S || !S.up) return false;
      const s = S;
      s.out(async () => { if (s === S && ouvert) b.pub(base + 'h', {k:'d', f, s:s.s, x:await scelle(s.up, {n:++s.n, d})}) });
      return true;
    },
    etat: () => ({role:'telephone', chemin, ouvert, f, s:S ? S.s : '', etape:S ? S.etape : (r ? 'cle' : 'demande')}),
    end(){ fini = true; ouvert = false; actifs.delete(H); clearInterval(veille); clearTimeout(tDem); if (S) clearTimeout(S.t); b.end() }
  };
  actifs.add(H);
  return H;
}

root.Canal = {version:VERSION, hote, client, disponible: !!CR, fragment: () => FRAG, actifs};
})(typeof window !== 'undefined' ? window : globalThis);

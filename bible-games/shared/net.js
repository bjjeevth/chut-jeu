/* =====================================================================
   BIBLE FAMILY GAMES — réseau temps réel.
   Repris (copie adaptée) du relais MQTT de Chut ! : chaque appareil se connecte
   à DEUX relais publics en même temps (HiveMQ + EMQX). Si l'un tombe en panne,
   l'autre continue. Les messages reçus en double sont ignorés (numéro par expéditeur).
   Sujet propre à Bible Family Games : aucun lien avec les autres jeux.

   Chiffrement de bout en bout (shared/canal.js, copie de la brique commune) :
   clé de salle dans le QR code (après le #), sujets masqués, une clé par
   téléphone, identité de chaque joueur liée à son appareil. Les relais ne
   voient plus que des messages illisibles (avant : biblefg/v1/<CODE>/… en clair).
   Mode ?local : BroadcastChannel entre onglets d'un même navigateur (tests sans Internet).
   ===================================================================== */
(function(){
const BFG = window.BFG;
const PREFIX = 'biblefg-', TOPIC = 'biblefg/v2/';
let BROKERS = ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt'];
// ?broker=ws://localhost:xxxx n'est accepté que pour les tests automatiques sur l'ordinateur.
const custom = BFG.params.get('broker');
// (plusieurs relais de test séparés par une virgule : permet de tester la panne d'un relais)
if (custom && /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && custom.split(',').every(u => /^wss?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/.test(u))) BROKERS = custom.split(',');
BFG.BROKERS = BROKERS;
BFG.customBroker = custom && BROKERS.join(',') === custom ? custom : null;

/* Côté TV (autorité). cb = {msg(conn, data), close(conn), ready(), error()} ; reprise = salle reprise après un rechargement */
BFG.makeHost = function(code, cb, reprise){
  const conns = {}, seen = {}, dup = new Map();
  function inbound(f, i, d, reply){
    if (typeof f !== 'string' || f.length > 40) return;
    if (i != null){ const k = f + ':' + i; if (dup.has(k)) return; dup.set(k, 1); if (dup.size > 2000) dup.delete(dup.keys().next().value) }
    let c = conns[f], fresh = false;
    if (d === '__bye'){ if (c){ delete conns[f]; cb.close(c) } return }
    if (!c){ c = conns[f] = {id:f, send:reply}; fresh = true }
    seen[f] = Date.now();
    if (d === '__ping'){ c.send('__pong'); if (fresh) cb.msg(c, {t:'__new'}); return }
    cb.msg(c, d);
  }
  setInterval(() => { for (const k in conns) if (Date.now() - seen[k] > 20000){ const c = conns[k]; delete conns[k]; cb.close(c) } }, 3000);
  if (BFG.LOCAL){
    const bc = new BroadcastChannel(PREFIX+code);
    bc.onmessage = e => { const m = e.data; if (m && m.to === 'host') inbound(m.from, m.i, m.data, d => bc.postMessage({to:m.from, data:d})) };
    setTimeout(cb.ready, 0);
    return {end(){ bc.close() }, lien: () => ''};
  }
  let wasUp = false;
  const r = Canal.hote({sujet:TOPIC, code, relais:BROKERS, stock:BFG.store, reprise:!!reprise, ouverture:f => { delete conns[f] }}, m => {
    inbound(m.f, m.i, m.d, d => r.envoyer(m.f, d));
  }, () => { if (!wasUp){ wasUp = true; cb.ready() } });
  setInterval(() => { const up = r.up(); if (up !== wasUp){ wasUp = up; up ? cb.ready() : cb.error() } }, 2000);
  return {end(){ r.end() }, lien: () => r.lien()};
};

/* Côté téléphone. cb = {msg(data), open(send), lost()} — reconnexion automatique. */
BFG.makeClient = function(code, cb){
  const me = BFG.uid();
  let last = Date.now(), lost = false, n = 0, send, r = null, bc = null;
  const got = d => {
    last = Date.now();
    if (lost){ lost = false; cb.open(send) }          // le lien revient : on se présente à nouveau
    if (d !== '__pong') cb.msg(d);
  };
  if (BFG.LOCAL){
    bc = new BroadcastChannel(PREFIX+code);
    bc.onmessage = e => { if (e.data && e.data.to === me) got(e.data.data) };
    send = d => bc.postMessage({to:'host', from:me, i:++n, data:d});
    setTimeout(() => cb.open(send), 0);
  } else {
    send = d => r.envoyer(d);
    r = Canal.client({sujet:TOPIC, code, relais:BROKERS, stock:BFG.store, f:me}, got, () => cb.open(send));
  }
  const iv = setInterval(() => {
    if (!r || r.up()) send('__ping');
    if (!lost && Date.now() - last > 15000){ lost = true; cb.lost() }
  }, 4000);
  const bye = () => send('__bye');
  addEventListener('pagehide', bye);
  return {end(){ clearInterval(iv); removeEventListener('pagehide', bye); try { r && r.end(); bc && bc.close() } catch(e){} }};
};
})();

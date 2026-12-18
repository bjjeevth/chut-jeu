/* JEUX EN FAMILLE — fonctionnement hors ligne (service worker).
   Portée : le dossier famille/ uniquement. Les jeux de la page 1 ne sont jamais concernés.
   Stratégie : réseau d'abord (pour recevoir les mises à jour), copie gardée sur l'appareil si le réseau
   ne répond pas. Tous les fichiers des 5 jeux sont téléchargés dès la première visite.
   La liste et la version sont régénérées par : node famille/outils/generer-sw.js */
const VERSION = 'chut-jeu-famille-0a57bf9da8';
const FICHIERS = [
  './blind-test/audio/extraits.js',
  './blind-test/',
  './blind-test/jeu.js',
  './blind-test/melodies.js',
  './blind-test/titres.js',
  './commun/canal.js',
  './commun/famille.css',
  './commun/famille.js',
  './commun/lib/mqtt.min.js',
  './commun/lib/qrcode.js',
  './commun/musique.js',
  './commun/polices/baloo-thambi-2-latin-ext.woff2',
  './commun/polices/baloo-thambi-2-latin.woff2',
  './commun/polices/baloo-thambi-2-tamil.woff2',
  './commun/telephones.js',
  './devine-moi/contenus.js',
  './devine-moi/',
  './devine-moi/jeu.js',
  './devine-moi/mots.js',
  './grand-quiz/',
  './grand-quiz/jeu.js',
  './grand-quiz/questions.js',
  './',
  './logo-mystere/',
  './logo-mystere/jeu.js',
  './logo-mystere/logos.js',
  './manette/',
  './manette/manette.js',
  './oeil-de-lynx/',
  './oeil-de-lynx/jeu.js',
  './oeil-de-lynx/objets.js',
];
const DELAI_RESEAU = 3500;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(FICHIERS.map(f => new Request(f, {cache:'reload'}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(cles => Promise.all(cles.filter(k => k.startsWith('chut-jeu-famille-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || !url.pathname.startsWith(new URL('./', location).pathname)) return;
  if (/\/blind-test\/audio\/.+\.(mp3|ogg|oga|m4a|aac|wav|webm|opus|flac)$/i.test(url.pathname)) return e.respondWith(audio(req));
  e.respondWith(reseauDabord(req));
});

/* Réseau d'abord, avec un délai : sur une connexion lente ou coupée, la copie locale prend le relais. */
async function reseauDabord(req){
  const cache = await caches.open(VERSION);
  const reseau = fetch(req).then(rep => {
    if (rep && rep.ok && rep.type === 'basic') cache.put(req, rep.clone()).catch(() => {});
    return rep;
  });
  reseau.catch(() => {});
  const copie = () => cache.match(req, {ignoreSearch:true});
  try {
    const rep = await Promise.race([reseau, new Promise((_, non) => setTimeout(() => non(new Error('lent')), DELAI_RESEAU))]);
    if (rep.ok) return rep;
    return (await copie()) || rep;
  } catch (err){
    const c = await copie();
    if (c) return c;
    try { return await reseau } catch (e){ return new Response('Hors ligne : cette page n\'a pas encore été gardée sur cet appareil.', {status:503, headers:{'Content-Type':'text/plain; charset=utf-8'}}) }
  }
}

/* Extraits audio publiés avec le site : copie locale, et réponse « partielle » (Range) pour Safari. */
async function audio(req){
  const cache = await caches.open(VERSION);
  let rep = await cache.match(req.url, {ignoreSearch:true});
  if (!rep){
    try {
      const net = await fetch(req.url);
      if (!net.ok) return net;
      await cache.put(req.url, net.clone());
      rep = net;
    } catch (err){ return Response.error() }
  }
  const plage = req.headers.get('range');
  if (!plage) return rep;
  const buf = await rep.arrayBuffer(), n = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(plage) || [];
  const debut = m[1] ? +m[1] : 0, fin = m[2] ? Math.min(+m[2], n - 1) : n - 1;
  return new Response(buf.slice(debut, fin + 1), {status:206, headers:{
    'Content-Type':rep.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range':`bytes ${debut}-${fin}/${n}`,
    'Content-Length':String(fin - debut + 1), 'Accept-Ranges':'bytes'}});
}

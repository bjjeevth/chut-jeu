/* =====================================================================
   CODE D'ACCÈS ET PAGE DE BIENVENUE (acces/, index.html à la racine)
   Le vrai code n'est jamais utilisé ni connu des tests : un acces/config.js
   de test (code connu, même algorithme) est servi à la place du vrai.
   COD-01..18 : bienvenue, erreurs, attente progressive, session, garde de
   jeux/ et famille/, déconnexion, expiration, révocation, hors ligne,
   anciennes adresses de Chut !, page « nouveau code », écrans, clavier.
   Ce sont des SIMULATIONS (Chromium) : pas de vrais appareils.
     node acces.test.js
   ===================================================================== */
const {start, sleep, assert, until} = require('./lib/h');
const {configTest, normaliser} = require('./lib/acces');
const crypto = require('crypto');

const CODE = 'Girafe tambour cerise nuage';   // code de TEST (le vrai n'apparaît nulle part)
const T = configTest(CODE), T2 = configTest('Autre code de test', {version: T.c.version + 1});
const J = {jeu:'ACCÈS'};

(async () => {
  const h = await start('acces', {relays:1, acces:false});
  /* Appareil sans session ; config = version du fichier de test servi. */
  async function appareil(kind = 'tv', cfg = T){
    const d = await h.device(kind);
    d.cfg = cfg;
    await d.ctx.route(/\/acces\/config\.js(\?.*)?$/, rt => rt.fulfill({body: d.cfg.js, contentType:'text/javascript'}));
    d.consoles = []; d.page.on('console', m => d.consoles.push(m.text()));
    d.urls = []; d.page.on('framenavigated', f => { if (f === d.page.mainFrame()) d.urls.push(f.url()) });
    d.ctx.on('request', r => d.urls.push(r.url() + ' ' + (r.postData() || '')));
    return d;
  }
  // Après le bon code, la page peut changer (retour vers jeux/ ou famille/) : le bouton n'existe alors plus.
  const taper = async (p, code) => { await p.fill('#code', code); await p.click('#go'); await until(() => p.evaluate(() => { const g = document.getElementById('go'); return !g || !/VÉRIFICATION/.test(g.textContent) }).catch(() => false), 'vérification terminée', 15000) };
  const msg = p => p.textContent('#msg');
  const stockage = p => p.evaluate(() => JSON.stringify({l:{...localStorage}, s:{...sessionStorage}, c:document.cookie}));
  const vu = s => s.includes(CODE) || s.includes(normaliser(CODE)) || s.includes(encodeURIComponent(CODE)) || s.includes(T.c.empreinte);

  await h.run('COD-01', {...J, fonction:'Bienvenue', scenario:'Ouvrir le site (racine) sans session', attendu:'logo CHUT-JEU, « BIENVENUE SUR CHUT-JEU », phrase, champ du code, bouton « ACCÉDER AUX JEUX », bouton afficher/masquer'}, async row => {
    const d = await appareil();
    await d.page.goto(h.B + '/'); await sleep(900);
    const t = await d.txt();
    assert(await d.page.isVisible('#bienvenue') && !(await d.page.isVisible('#espaces')), 'la page de bienvenue n\'est pas affichée');
    assert(/BIENVENUE SUR CHUT-JEU/.test(t) && /CHUT-JEU/.test(await d.page.textContent('.logo')), 'titre ou logo absent');
    assert(/Retrouvez nos jeux familiaux/.test(t) && /Entrez votre code d'accès/.test(t), 'phrase d\'accueil absente');
    assert(await d.page.getAttribute('#code', 'type') === 'password' && await d.page.getAttribute('#code', 'name') === null, 'champ du code mal configuré');
    assert(/ACCÉDER AUX JEUX/.test(await d.page.textContent('#go')), 'bouton absent');
    await d.page.click('#voir'); assert(await d.page.getAttribute('#code', 'type') === 'text', 'afficher le code ne marche pas');
    await d.page.click('#voir'); assert(await d.page.getAttribute('#code', 'type') === 'password', 'masquer le code ne marche pas');
    assert(!d.errors.length, 'erreur JavaScript : ' + d.errors[0]);
    row.preuve = await h.shot(d.page, 'COD-01-bienvenue');
    await d.close(); return 'page de bienvenue complète, afficher/masquer fonctionne';
  });

  await h.run('COD-02', {...J, fonction:'Erreur', scenario:'Code faux', attendu:'message clair, le code n\'apparaît ni dans l\'adresse, ni dans la console, ni dans le message, ni dans le stockage'}, async row => {
    const d = await appareil();
    await d.page.goto(h.B + '/'); await sleep(500);
    await taper(d.page, 'mauvais code de test');
    const m = await msg(d.page);
    assert(/pas le bon/.test(m), 'message d\'erreur absent : ' + m);
    assert(!m.includes('mauvais'), 'le message répète le code tapé');
    await taper(d.page, CODE.slice(0, -2));   // presque le bon
    const tout = d.urls.join('\n') + d.consoles.join('\n') + await stockage(d.page) + await msg(d.page);
    assert(!vu(tout) && !tout.includes('mauvais code'), 'code ou empreinte visible');
    assert(!(await d.page.isVisible('#espaces')), 'accès ouvert avec un code faux');
    row.preuve = await h.shot(d.page, 'COD-02-erreur');
    await d.close(); return `« ${m.trim()} » ; rien dans l'adresse, la console ni le stockage`;
  });

  await h.run('COD-03', {...J, fonction:'Limite d\'essais', scenario:'5 codes faux puis encore 1', attendu:'après 5 erreurs : attente de 30 s avec compte à rebours, bouton désactivé, bon code refusé pendant l\'attente ; attente doublée à l\'erreur suivante'}, async row => {
    const d = await appareil();
    await d.page.goto(h.B + '/'); await sleep(400);
    for (let i = 1; i <= 5; i++) await taper(d.page, 'faux ' + i);
    const m = await msg(d.page), dis = await d.page.isDisabled('#go');
    assert(/Patientez (2\d|30) s/.test(m) && dis, 'pas d\'attente après 5 erreurs : ' + m);
    const r = await d.page.evaluate(c => ChutAcces.verifier(c), CODE);
    assert(!r.ok && r.attente > 0, 'le bon code est accepté pendant l\'attente');
    await sleep(1300); const m2 = await msg(d.page);
    assert(m2 !== m, 'le compte à rebours ne bouge pas');
    row.preuve = await h.shot(d.page, 'COD-03-attente');
    // fin de l'attente simulée (on avance la date dans le stockage), 6e erreur : 60 s
    await d.page.evaluate(() => { const e = JSON.parse(localStorage.getItem('chutjeu-acces-essais')); e.jusqua = Date.now() - 1; localStorage.setItem('chutjeu-acces-essais', JSON.stringify(e)) });
    await until(() => d.page.isEnabled('#go'), 'bouton réactivé', 3000);
    await taper(d.page, 'faux 6');
    const m3 = await msg(d.page);
    assert(/Patientez (5\d|1 min 00) s/.test(m3) || /Patientez 1 min/.test(m3), 'attente non doublée : ' + m3);
    // fin de l'attente : le bon code passe et remet le compteur à zéro
    await d.page.evaluate(() => { const e = JSON.parse(localStorage.getItem('chutjeu-acces-essais')); e.jusqua = Date.now() - 1; localStorage.setItem('chutjeu-acces-essais', JSON.stringify(e)) });
    await until(() => d.page.isEnabled('#go'), 'bouton réactivé', 3000);
    await taper(d.page, CODE);
    assert(await until(() => d.page.isVisible('#espaces'), 'espaces', 5000).catch(() => false), 'bon code refusé après l\'attente');
    assert(await d.page.evaluate(() => localStorage.getItem('chutjeu-acces-essais')) === null, 'compteur d\'essais non remis à zéro');
    await d.close(); return `5 erreurs → « ${m.trim()} » ; 6e → « ${m3.trim()} » ; bon code ensuite accepté`;
  });

  let sessionOk = null;
  await h.run('COD-04', {...J, fonction:'Accès', scenario:'Bon code tapé avec majuscules, accent, espaces en trop', attendu:'« CHUT-JEU – CHOISIS TON ESPACE » : deux cartes Page 1 (5 jeux) et Page 2 (5 jeux), bouton de déconnexion ; seuls la version et la date de fin sont gardées'}, async row => {
    const d = await appareil();
    await d.page.goto(h.B + '/'); await sleep(400);
    await taper(d.page, '  GIRAFE  Tambour cérise-nuage ');
    await until(() => d.page.isVisible('#espaces'), 'choix de l\'espace affiché', 5000);
    const t = await d.txt();
    assert(/CHUT-JEU – CHOISIS TON ESPACE/.test(t), 'titre absent');
    for (const n of ['PAGE 1', 'JEUX AVEC SON TÉLÉPHONE', 'CHUT !', 'KALLAN !', 'PETIT BAC', 'KIRUKKAL !', 'BIBLE FAMILY GAMES', 'PAGE 2', 'JEUX EN FAMILLE', 'LOGO MYSTÈRE', 'BLIND TEST', 'LE GRAND QUIZ', 'DEVINE-MOI !', 'ŒIL DE LYNX'])
      assert(t.includes(n), 'absent : ' + n);
    assert(await d.page.isVisible('#sortir'), 'bouton de déconnexion absent');
    const s = await d.page.evaluate(() => JSON.parse(localStorage.getItem('chutjeu-acces')));
    assert(s && Object.keys(s).sort().join() === 'exp,v' && s.v === T.c.version, 'session inattendue : ' + JSON.stringify(s));
    assert(s.exp - Date.now() > 11.9 * 3600e3 && s.exp - Date.now() <= 12 * 3600e3, 'durée de session inattendue');
    assert(!vu(await stockage(d.page) + d.urls.join('\n') + d.consoles.join('\n')), 'code visible quelque part');
    assert(!d.page.url().includes('?'), 'adresse modifiée : ' + d.page.url());
    sessionOk = s;
    row.preuve = await h.shot(d.page, 'COD-04-espaces');
    await d.close(); return 'choix de l\'espace affiché ; stockage = {v, exp} uniquement (12 h)';
  });

  await h.run('COD-05', {...J, fonction:'Garde', scenario:'Ouvrir jeux/ puis famille/ sans session, taper le code', attendu:'renvoi vers la bienvenue, puis retour automatique sur la page demandée'}, async () => {
    const out = [];
    for (const [page, titre] of [['jeux', /Nos\s+jeux\s+en\s+famille/], ['famille', /Jeux\s+en\s+famille/]]){
      const d = await appareil();
      await d.page.goto(h.B + '/' + page + '/' + (page === 'famille' ? '?nosw' : ''));
      await until(() => d.page.isVisible('#bienvenue'), 'renvoi vers la bienvenue', 8000);
      assert(new URL(d.page.url()).search === '?vers=' + page, 'adresse de renvoi inattendue : ' + d.page.url());
      await taper(d.page, CODE);
      await d.page.waitForURL(u => u.pathname === '/' + page + '/', {timeout:8000});
      await sleep(600);
      assert(titre.test(await d.page.textContent('h1')), page + '/ ne s\'ouvre pas après le code');
      out.push(page + '/ → bienvenue → ' + page + '/');
      await d.close();
    }
    // destination inconnue : jamais suivie
    const d = await appareil();
    await d.page.goto(h.B + '/?vers=https://exemple.org'); await taper(d.page, CODE); await sleep(600);
    assert(new URL(d.page.url()).host === new URL(h.B).host && await d.page.isVisible('#espaces'), 'destination inconnue suivie : ' + d.page.url());
    await d.close();
    return out.join(' ; ') + ' ; destination inconnue ignorée';
  });

  await h.run('COD-06', {...J, fonction:'Déconnexion', scenario:'Se déconnecter depuis le choix de l\'espace, puis rouvrir jeux/', attendu:'session effacée, retour à la bienvenue, jeux/ renvoie de nouveau vers la bienvenue'}, async () => {
    const d = await appareil();
    await d.page.goto(h.B + '/'); await taper(d.page, CODE);
    await until(() => d.page.isVisible('#espaces'), 'espaces', 5000);
    await d.page.click('#sortir');
    assert(await d.page.isVisible('#bienvenue') && await d.page.evaluate(() => localStorage.getItem('chutjeu-acces')) === null, 'session non effacée');
    await d.page.goto(h.B + '/jeux/');
    await until(() => d.page.isVisible('#bienvenue'), 'renvoi vers la bienvenue', 8000);
    await d.close(); return 'session effacée ; jeux/ de nouveau gardé';
  });

  await h.run('COD-07', {...J, fonction:'Expiration', scenario:'Session arrivée à son terme (12 h) ou date trafiquée (plus de 12 h)', attendu:'la session n\'est plus acceptée : bienvenue'}, async () => {
    const d = await appareil();
    await d.page.goto(h.B + '/'); await taper(d.page, CODE);
    await until(() => d.page.isVisible('#espaces'), 'espaces', 5000);
    await d.page.evaluate(() => { const s = JSON.parse(localStorage.getItem('chutjeu-acces')); s.exp = Date.now() - 1000; localStorage.setItem('chutjeu-acces', JSON.stringify(s)) });
    await d.page.goto(h.B + '/jeux/'); await until(() => d.page.isVisible('#bienvenue'), 'session expirée refusée', 8000);
    await d.page.evaluate(v => localStorage.setItem('chutjeu-acces', JSON.stringify({v, exp: Date.now() + 400 * 24 * 3600e3})), T.c.version);
    await d.page.goto(h.B + '/'); await sleep(500);
    assert(await d.page.isVisible('#bienvenue'), 'session de plus de 12 h acceptée');
    await d.close(); return 'session expirée et session trafiquée (400 jours) refusées';
  });

  await h.run('COD-08', {...J, fonction:'Révocation', scenario:'L\'organisateur publie un nouveau code (version suivante)', attendu:'les sessions ouvertes avec l\'ancien code se ferment ; l\'ancien code est refusé, le nouveau accepté'}, async () => {
    const d = await appareil();
    await d.page.goto(h.B + '/'); await taper(d.page, CODE);
    await until(() => d.page.isVisible('#espaces'), 'espaces', 5000);
    d.cfg = T2;   // le site est mis à jour avec un nouveau code
    await d.page.goto(h.B + '/jeux/'); await until(() => d.page.isVisible('#bienvenue'), 'ancienne session refusée', 8000);
    await taper(d.page, CODE);
    assert(/pas le bon/.test(await msg(d.page)), 'ancien code accepté');
    await taper(d.page, 'autre CODE de test');
    await d.page.waitForURL(u => u.pathname === '/jeux/', {timeout:8000});
    await d.close(); return 'ancienne session fermée, ancien code refusé, nouveau code accepté';
  });

  await h.run('COD-09', {...J, fonction:'Hors connexion', scenario:'Appareil hors connexion, sans session, ouvre la Page 2', attendu:'la page s\'ouvre sans code (jeux en famille jouables sans Internet)'}, async () => {
    const d = await appareil();
    await d.ctx.addInitScript(() => Object.defineProperty(Navigator.prototype, 'onLine', {get: () => false}));
    await d.page.goto(h.B + '/famille/?nosw'); await sleep(800);
    assert(new URL(d.page.url()).pathname === '/famille/' && /Jeux\s+en\s+famille/.test(await d.page.textContent('h1')), 'Page 2 bloquée hors connexion');
    await d.close(); return 'Page 2 ouverte hors connexion sans code (comportement voulu, documenté)';
  });

  await h.run('COD-10', {...J, fonction:'Anciennes adresses', scenario:'QR codes et liens de Chut ! d\'avant le déplacement (?p=CODE#k=…, ?local, ?soiree=…)', attendu:'renvoyés vers chut/ avec les mêmes paramètres et la même clé'}, async () => {
    const d = await appareil('phone');
    const out = [];
    for (const q of ['?p=ABCD#k=AAAAAAAAAAAAAAAAAAAAAA', '?local', '?p=WXYZ&local', '?tv=1&p=ABCD']){
      await d.page.goto(h.B + '/' + q); await sleep(300);
      const u = new URL(d.page.url());
      assert(u.pathname === '/chut/' && u.search + u.hash === q, `${q} → ${u.pathname}${u.search}${u.hash}`);
      out.push(q.split('#')[0]);
    }
    // Lien de soirée vers Chut ! : passe par chut/ (puis la passerelle de la soirée fait son travail habituel)
    await d.page.goto(h.B + '/?soiree=QWERT&p=ABCD'); await sleep(600);
    assert(d.urls.some(u => u.startsWith(h.B + '/chut/?soiree=QWERT&p=ABCD')), 'lien de soirée non renvoyé vers chut/');
    out.push('?soiree=…');
    await d.page.goto(h.B + '/?vers=jeux'); await sleep(300);
    assert(new URL(d.page.url()).pathname === '/', '?vers renvoyé à tort vers Chut !');
    await d.close(); return out.join(', ') + ' → chut/ (clé #k conservée)';
  });

  await h.run('COD-11', {...J, fonction:'Jeux non gardés', scenario:'Invité qui scanne un QR code ou ouvre un jeu sans session', attendu:'le jeu s\'ouvre directement (aucun code demandé aux invités)'}, async () => {
    const d = await appareil('phone');
    for (const u of ['/chut/?p=ABCD', '/kallan/', '/petit-bac/?p=ABCD', '/kirukkal/?c=ABCD', '/bible-games/?p=ABCD', '/soiree/?j=ABCDE', '/famille/logo-mystere/?nosw']){
      await d.page.goto(h.B + u); await sleep(250);
      assert(new URL(d.page.url()).pathname === u.split('?')[0], u + ' renvoyé vers ' + d.page.url());
    }
    await d.close(); return '7 adresses de jeux ouvertes sans code';
  });

  await h.run('COD-12', {...J, fonction:'Changer le code', scenario:'Page acces/nouveau-code.html : code au hasard, confirmation, texte à coller', attendu:'texte avec version suivante, sel et empreinte ; l\'empreinte correspond au code ; codes différents ou trop courts refusés ; le code n\'est envoyé nulle part'}, async row => {
    const d = await appareil();
    await d.page.goto(h.B + '/acces/nouveau-code.html'); await sleep(300);
    await d.page.fill('#c1', 'deux mots'); await d.page.fill('#c2', 'deux mots'); await d.page.click('#preparer');
    assert(/trop court/.test(await d.page.textContent('#msg')), 'code trop court accepté');
    await d.page.fill('#c1', 'un code assez long'); await d.page.fill('#c2', 'un code assez lon'); await d.page.click('#preparer');
    assert(/pas identiques/.test(await d.page.textContent('#msg')), 'codes différents acceptés');
    await d.page.click('#hasard');
    const code = await d.page.inputValue('#c1');
    assert(code.split('-').length === 4 && code === await d.page.inputValue('#c2'), 'code au hasard inattendu : ' + code);
    const avant = d.urls.length;
    await d.page.click('#preparer');
    await until(() => d.page.isVisible('#etape2'), 'texte préparé', 15000);
    const bloc = await d.page.textContent('#bloc');
    const v = +(bloc.match(/version: (\d+)/) || [])[1], sel = (bloc.match(/sel: '([^']+)'/) || [])[1], emp = (bloc.match(/empreinte: '([^']+)'/) || [])[1];
    assert(v === T.c.version + 1, 'version non augmentée : ' + v);
    const attendu = crypto.pbkdf2Sync(Buffer.from(normaliser(code)), Buffer.from(sel, 'base64'), 310000, 32, 'sha256').toString('base64');
    assert(emp === attendu, 'empreinte fausse');
    assert(!bloc.includes(code) && !d.urls.slice(avant).some(u => u.includes(code)), 'le code apparaît dans le texte ou dans une requête');
    row.preuve = await h.shot(d.page, 'COD-12-nouveau-code');
    await d.close(); return `version ${v}, empreinte vérifiée en dehors du navigateur ; code jamais envoyé`;
  });

  await h.run('COD-13', {...J, fonction:'Écrans', scenario:'Bienvenue et choix de l\'espace : télé 1920×1080, ordinateur 1366×768, téléphone portrait, paysage, petit téléphone', attendu:'rien ne dépasse en largeur, bouton et champ visibles, cartes lisibles'}, async () => {
    const out = [];
    for (const kind of ['tv', 'laptop', 'phone', 'landscape', 'small', 'tvPortrait']){
      const d = await appareil(kind);
      await d.page.goto(h.B + '/'); await sleep(1100);
      const m1 = await d.page.evaluate(() => ({w:document.documentElement.scrollWidth - innerWidth, go:(r => r.width > 0 && r.left >= 0 && r.right <= innerWidth)(document.getElementById('go').getBoundingClientRect()), fs:parseFloat(getComputedStyle(document.getElementById('code')).fontSize)}));
      assert(m1.w <= 1 && m1.go && m1.fs >= 16, `${kind} bienvenue : ${JSON.stringify(m1)}`);
      await h.shot(d.page, 'COD-13-' + kind + '-bienvenue');
      await taper(d.page, CODE); await until(() => d.page.isVisible('#espaces'), 'espaces', 5000); await sleep(1200);
      const m2 = await d.page.evaluate(() => ({w:document.documentElement.scrollWidth - innerWidth, cartes:[...document.querySelectorAll('.carte')].every(c => { const r = c.getBoundingClientRect(); return r.left >= -1 && r.right <= innerWidth + 1 && r.height > 120 })}));
      assert(m2.w <= 1 && m2.cartes, `${kind} espaces : ${JSON.stringify(m2)}`);
      await h.shot(d.page, 'COD-13-' + kind + '-espaces');
      out.push(kind); await d.close();
    }
    return out.join(', ') + ' : aucun débordement';
  });

  await h.run('COD-14', {...J, fonction:'Clavier / télécommande', scenario:'Taper le code au clavier, Entrée ; flèches sur le choix de l\'espace, Entrée', attendu:'tout se fait sans souris'}, async () => {
    const d = await appareil();
    await d.page.goto(h.B + '/'); await sleep(900);
    assert(await d.page.evaluate(() => document.activeElement.id) === 'code', 'le champ n\'a pas le focus');
    await d.page.keyboard.type(CODE); await d.page.keyboard.press('Enter');
    await until(() => d.page.isVisible('#espaces'), 'espaces', 8000);
    await d.page.keyboard.press('ArrowRight'); const a = await d.page.evaluate(() => document.activeElement.getAttribute('href'));
    await d.page.keyboard.press('ArrowRight'); const b = await d.page.evaluate(() => document.activeElement.getAttribute('href'));
    assert(a === 'jeux/' && b === 'famille/', `flèches : ${a} → ${b}`);
    await d.page.keyboard.press('Enter');
    await d.page.waitForURL(u => u.pathname === '/famille/', {timeout:8000});
    await d.close(); return 'code + Entrée → espaces ; → → famille/ ; Entrée ouvre la Page 2';
  });

  await h.run('COD-15', {...J, fonction:'Retour', scenario:'Depuis jeux/ et famille/, lien « 🏠 Accueil »', attendu:'retour au choix de l\'espace (session ouverte), où se trouve la déconnexion'}, async () => {
    const d = await appareil();
    await d.page.goto(h.B + '/'); await taper(d.page, CODE); await until(() => d.page.isVisible('#espaces'), 'espaces', 5000);
    for (const p of ['jeux/', 'famille/?nosw']){
      await d.page.goto(h.B + '/' + p); await sleep(500);
      await d.page.click('.pages a[href="../"]');
      await d.page.waitForURL(u => u.pathname === '/', {timeout:5000});
      assert(await d.page.isVisible('#espaces'), 'le choix de l\'espace n\'est pas affiché');
    }
    await d.close(); return 'jeux/ → accueil, famille/ → accueil';
  });

  await h.run('COD-16', {...J, fonction:'Sans le fichier de configuration', scenario:'acces/config.js introuvable', attendu:'message clair sur la page de bienvenue, aucune erreur JavaScript'}, async () => {
    const d = await h.device('tv');
    await d.ctx.route(/\/acces\/config\.js/, rt => rt.fulfill({status:404, body:''}));
    await d.page.goto(h.B + '/'); await sleep(500);
    const m = await msg(d.page);
    assert(/pas encore configuré/.test(m) && !d.errors.length, 'message : ' + m + ' / ' + d.errors[0]);
    await d.close(); return m.trim();
  });

  await h.done();
})();

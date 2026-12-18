/* =====================================================================
   SOIRÉE MULTIJEUX — test de bout en bout.
   1 télé + N téléphones (contextes Chromium séparés), 2 relais MQTT locaux.
   La soirée enchaîne les 5 jeux (Chut !, Petit Bac, Kallan !, Kirukkal, Bible Quiz)
   avec de VRAIES parties jouées par des robots, et on vérifie à chaque étape
   les joueurs, les identités, les points et la reprise après incident.
     node soiree.test.js [N=6]
   ===================================================================== */
const {start, sleep, assert, until, layout} = require('./lib/h');
const {G, state, waitS, all} = require('./lib/games');
const C = require('../soiree/core.js');
const N = +((process.argv.find(a => a.startsWith('N=')) || 'N=6').slice(2));
const names = ['Papa', 'Maman', 'Léa', 'Arun', 'Priya', 'Tom', 'Inès', 'Ravi', 'Zoé', 'Hugo', 'Mila', 'Noé', 'Jade', 'Sam', 'Lina', 'Eli', 'Nina', 'Paul', 'Rose', 'Yann'].slice(0, N);

(async () => {
  const h = await start('soiree');
  const info = (fonction, scenario, attendu, joueurs = N) => ({jeu:'SOIRÉE', fonction, scenario, attendu, joueurs});
  const tv = await h.device('tv'), phones = [];
  const E = () => tv.page.evaluate(() => JSON.parse(JSON.stringify(window.__soiree.E)));
  const waitE = (fn, what, ms = 20000) => until(async () => { const e = await E().catch(() => null); return e && fn(e) ? e : null }, what, ms);
  const hub = d => /\/soiree\//.test(d.page.url());
  const totals = e => Object.fromEntries(C.standings(e).map(r => [r.name, r.total]));
  const tvClick = a => tv.page.click(`[data-a=${a}]`);
  /* Les joueurs entrent par le QR code (adresse + clé de la soirée après le #) ; avec parCode, en tapant seulement le code. */
  const lienSoiree = () => tv.page.evaluate(() => window.__soiree && window.__soiree.net.lien ? window.__soiree.net.lien() : '').catch(() => '');
  async function join(name, i, parCode){
    const d = await h.device(i % 5 === 4 ? 'iphone' : 'phone'); d.name = name; d.i = i;
    const k = parCode ? '' : await lienSoiree();
    if (!parCode) assert(/^#k=[\w-]{22}$/.test(k), 'QR code de la soirée sans clé : ' + k);
    await d.page.goto(h.B + '/soiree/?j=' + code + '&fast&' + h.q2 + k);
    await d.page.fill('#n', name); await d.page.click(`.avpick button:nth-child(${(i % 30) + 1})`); await d.page.click('button[type=submit]');
    return d;
  }
  let code = '';
  if (process.env.DEBUG){ tv.page.on('framenavigated', f => f === tv.page.mainFrame() && console.error('  NAV', f.url().replace(/broker=[^&]*&?/, ''))); tv.page.on('console', m => /soiree|Soirée|error/i.test(m.text()) && console.error('  LOG', m.text().slice(0, 200))) }
  h.onFail = async id => {
    console.error('TV', tv.page.url(), (await tv.txt()).slice(0, 600)); await h.shot(tv.page, 'ECHEC-' + id);
    for (const d of phones) console.error('TEL', d.name, d.page.url().replace(/broker=[^&]*&?/, '').slice(0, 70), await d.page.evaluate(() => JSON.stringify([...(window.Canal ? Canal.actifs : [])].map(a => a.etat()))).catch(() => '?'), (await d.txt()).replace(/\s+/g, ' ').slice(0, 120), await d.page.evaluate(() => (document.querySelector('.err') || {}).textContent || '').catch(() => ''));
  };

  /* ---------- Création, salon, programme, réglages ---------- */
  await h.run('SOI-01', info('Création d\'une soirée', 'La télé crée une soirée', 'code à 5 lettres, QR code, salon ouvert sans nombre de joueurs à saisir', 0), async row => {
    await tv.page.goto(h.B + '/soiree/?fast&' + h.q2);
    await tv.page.click('#create');
    code = (await waitE(e => e.phase === 'lobby', 'salon')).code;
    assert(/^[A-Z]{5}$/.test(code), 'code : ' + code);
    assert(await tv.page.locator('.joinbox .qr svg').count() === 1, 'QR code absent');
    assert(!/nombre de joueurs/i.test(await tv.txt()), 'un nombre de joueurs est demandé');
    await tv.page.waitForFunction(() => /En ligne/.test(document.body.innerText));
    row.preuve = await h.shot(tv.page, 'SOI-01-salon-vide'); return 'soirée ' + code + ' créée, relais connecté';
  });
  await h.run('SOI-02', info('Connexion des joueurs', 'Arrivée progressive par le QR code (prénom + avatar)', 'chaque joueur apparaît sur la télé, une seule fois'), async () => {
    for (let i = 0; i < N; i++){ phones.push(await join(names[i], i)); if (i < 3) await waitE(e => e.players.length === i + 1, 'joueur ' + (i + 1)) }
    const e = await waitE(e => e.players.filter(p => p.on).length === N, N + ' joueurs');
    assert(new Set(e.players.map(p => p.id)).size === N && e.players.every(p => /^[a-z0-9]{12}$/.test(p.id)), 'identifiants');
    const t = await tv.txt(); assert(names.every(n => t.includes(n)), 'prénom manquant sur la télé');
    return N + ' joueurs affichés, identifiants aléatoires de 12 caractères';
  });
  await h.run('SOI-03', info('Connexion des joueurs', 'Deux joueurs choisissent le même prénom', 'le second est renommé (« Léa 2 ») : pas de confusion dans les jeux', N + 1), async () => {
    const d = await join(names[2], N); phones.push(d);
    const e = await waitE(e => e.players.length === N + 1, 'doublon accepté');
    const nm = e.players[N].name; assert(nm !== names[2] && nm.startsWith(names[2].slice(0, 3)), 'nom : ' + nm);
    d.name = nm; return 'renommé « ' + nm + ' »';
  });
  await h.run('SOI-04', info('Ajout de plusieurs jeux', 'Ajouter 6 jeux au programme, en retirer un', 'programme enregistré dans l\'ordre choisi', 0), async () => {
    for (const g of ['kirukkal', 'chut', 'petitbac', 'kallan', 'bible:bible-quiz', 'bible:vrai-faux']) await tv.page.click(`[data-a=add][data-g="${g}"]`);
    await waitE(e => e.program.length === 6, '6 jeux');
    await tv.page.click('[data-a=del][data-i="5"]');
    const e = await waitE(e => e.program.length === 5, '5 jeux');
    return e.program.map(x => x.g).join(' → ');
  });
  await h.run('SOI-05', info('Modification de l\'ordre', 'Descendre Kirukkal de la 1re à la 4e place', 'ordre : Chut !, Petit Bac, Kallan !, Kirukkal, Bible Quiz', 0), async () => {
    for (const i of [0, 1, 2]) await tv.page.click(`[data-a=down][data-i="${i}"]`);
    const e = await waitE(e => e.program.map(x => x.g).join() === 'chut,petitbac,kallan,kirukkal,bible:bible-quiz', 'ordre');
    const p = await phones[0].txt(); assert(p.indexOf('Chut') < p.indexOf('Kirukkal') && p.indexOf('Petit Bac') < p.indexOf('Kallan'), 'programme non synchronisé sur le téléphone');
    return 'ordre appliqué sur la télé et sur les téléphones';
  });
  await h.run('SOI-06', info('Réglages', 'Langue bilingue, 2 équipes, barème « Serré » puis barème personnalisé 12, 9, 7, 5, 3 (participation 2)', 'réglages enregistrés avant le démarrage ; équipes équilibrées', N + 1), async row => {
    await tv.page.click('[data-a=lang][data-v=bi]'); await tv.page.click('[data-a=teams][data-v="2"]'); await tv.page.click('[data-a=preset][data-v=serre]');
    let e = await waitE(e => e.rules.preset === 'serre' && e.teams === 2 && e.lang === 'bi', 'réglages');
    const sizes = [0, 1].map(t => e.players.filter(p => p.team === t).length); assert(Math.abs(sizes[0] - sizes[1]) <= 1, 'équipes : ' + sizes);
    await tv.page.click('[data-a=rules]'); await tv.page.fill('#sc', '12, 9, 7, 5, 3'); await tv.page.fill('#rs', '2'); await tv.page.click('[data-a=saverules]');
    e = await waitE(e => e.rules.scale.join() === '12,9,7,5,3' && e.rules.rest === 2, 'barème personnalisé');
    await tv.page.click('[data-a=preset][data-v=standard]'); await tv.page.click('[data-a=lang][data-v=fr]');
    e = await waitE(e => e.rules.preset === 'standard' && e.lang === 'fr', 'retour au standard');
    row.preuve = await h.shot(tv.page, 'SOI-06-salon-programme');
    const lo = await layout(tv.page); assert(lo.overflowX <= 2, 'la télé déborde en largeur de ' + lo.overflowX + ' px');
    return 'équipes ' + sizes.join(' / ') + ' ; barème personnalisé accepté puis standard rétabli';
  });
  await h.run('SOI-07', info('Démarrage', 'L\'organisateur démarre la soirée', 'annonce du jeu 1 sur la télé et sur les téléphones', N + 1), async row => {
    await tvClick('start');
    await waitE(e => e.phase === 'ready' && e.idx === 0, 'jeu 1 annoncé');
    await until(async () => /Chut/.test(await phones[1].txt()), 'annonce sur le téléphone');
    row.preuve = await h.shot(tv.page, 'SOI-07-annonce-jeu'); await h.shot(phones[1].page, 'SOI-07-telephone-annonce');
    return 'jeu 1/5 annoncé partout';
  });

  /* ---------- Un jeu de la soirée, du lancement au classement ---------- */
  let expected = {};                                  // totaux attendus, recalculés indépendamment
  async function launch(key){
    await waitE(e => e.players.filter(p => p.on).length >= phones.filter(d => !d.gone).length, 'téléphones de retour dans la soirée', 30000);
    await tvClick('launch');
    await tv.page.waitForURL(u => !/\/soiree\//.test(String(u)), {timeout:15000});
    const S = await waitS(tv, S => S.__code && S.players, 'salle du jeu créée par le pont', 30000);
    return S.__code;
  }
  async function everyoneIn(key, who, ms = 40000){
    await until(async () => who.every(d => !hub(d)), 'téléphones redirigés vers le jeu', ms);
    return waitS(tv, S => who.every(d => S.players.some(p => p.name === d.name && (p.connected || p.on))), 'tous les joueurs de la soirée dans la salle du jeu', ms);
  }
  async function finishGame(idx, S, who){
    const g = (await tv.page.evaluate(() => window.__soireeBridge.E.program.map(x => x.g)))[idx];
    await until(() => tv.page.evaluate(() => !!window.__soireeBridge.latched), 'résultat détecté par le pont', 15000);
    const rules = await tv.page.evaluate(() => window.__soireeBridge.E.rules);
    const res = C.extract(g, S); assert(res, 'résultat illisible');
    const pts = C.points({rows:res.rows.filter(r => who.some(d => d.name === r.name)), coop:res.coop}, rules, idx === 4);
    for (const r of pts) expected[r.name] = (expected[r.name] || 0) + r.pts;
    await tv.page.evaluate(() => document.querySelector('[data-sr=end]').click());
    await tv.page.waitForURL(/\/soiree\/\?tv=/, {timeout:15000});
    const e = await waitE(e => (e.phase === 'board' || e.phase === 'final') && e.results[idx], 'classement de la soirée');
    await until(async () => phones.filter(d => !d.gone).every(hub), 'téléphones revenus à la soirée', 30000);
    const got = totals(e);
    for (const d of who) assert(got[d.name] === (expected[d.name] || 0), `total de ${d.name} : ${got[d.name]} au lieu de ${expected[d.name] || 0}`);
    return {e, pts};
  }

  /* Jeu 1 : Chut ! (coopératif) */
  let roomChut = '';
  await h.run('SOI-08', info('Passage au premier jeu', 'Lancer Chut ! : la télé ouvre le jeu, les téléphones suivent tout seuls', 'salle créée automatiquement, tous les joueurs entrés sans retaper leur prénom', N + 1), async row => {
    roomChut = await launch('chut');
    const S = await everyoneIn('chut', phones);
    assert(S.players.length === N + 1, 'joueurs dans Chut : ' + S.players.length);
    const ids = await E_ids(); assert(S.players.every(p => ids.includes(p.id)), 'identité de soirée non conservée dans le jeu');
    row.preuve = await h.shot(tv.page, 'SOI-08-chut-salon');
    return `salle ${roomChut}, ${S.players.length} joueurs entrés avec leur identité de soirée`;
  });
  async function E_ids(){ return tv.page.evaluate(() => (window.__soireeBridge || window.__soiree).E.players.map(p => p.id)) }
  await h.run('SOI-09', info('Conservation des scores', 'Chut ! joué (niveau 1 réussi puis défaite), retour au classement', 'mêmes points pour tous selon les niveaux réussis ; téléphones revenus à la soirée', N + 1), async row => {
    await G.chut.start(tv);
    const r = await G.chut.play(h, tv, phones);
    const {e, pts} = await finishGame(0, r.S, phones);
    assert(e.results[0].coop && pts.every(p => p.pts === pts[0].pts), 'points coopératifs inégaux');
    row.preuve = await h.shot(tv.page, 'SOI-09-classement-apres-chut'); await h.shot(phones[0].page, 'SOI-09-telephone-classement');
    return `${e.results[0].coop.cleared}/${e.results[0].coop.max} niveaux → ${pts[0].pts} point(s) chacun ; classement intermédiaire affiché`;
  });
  await h.run('SOI-10', info('Reprise après actualisation', 'Recharger la page de la télé sur le classement', 'même soirée, mêmes joueurs, mêmes points, téléphones toujours reliés', N + 1), async () => {
    const before = totals(await E());
    await tv.page.reload();
    const e = await waitE(e => e.phase === 'board' && e.players.filter(p => p.on).length === N + 1, 'reprise', 30000);
    assert(JSON.stringify(totals(e)) === JSON.stringify(before), 'totaux modifiés');
    return 'soirée restaurée depuis la sauvegarde de la télé, ' + (N + 1) + ' téléphones reconnectés';
  });
  await h.run('SOI-11', info('Pause', 'Mettre la soirée en pause puis la reprendre', 'les téléphones affichent la pause ; rien n\'est perdu', N + 1), async () => {
    await tvClick('pause'); await until(async () => /pause/i.test(await phones[0].txt()), 'pause sur le téléphone');
    await tvClick('unpause'); await until(async () => !/Soirée en pause/i.test(await phones[0].txt()), 'reprise sur le téléphone');
    return 'pause et reprise visibles sur les téléphones';
  });

  /* Jeu 2 : Petit Bac, avec rechargement de la télé en pleine partie et joueur en retard */
  let late = null;
  await h.run('SOI-12', info('Arrivée tardive', 'Un nouveau joueur rejoint la soirée après le premier jeu', 'il entre avec 0 point ; les points des autres ne changent pas', N + 2), async () => {
    const before = totals(await E());
    late = await join('Tardif', N + 1, true); phones.push(late);      // celui-ci tape le code de la soirée au lieu de scanner
    const e = await waitE(e => e.players.some(p => p.name === 'Tardif'), 'retardataire');
    const got = totals(e); assert(got.Tardif === 0, 'points du retardataire : ' + got.Tardif);
    for (const k in before) assert(got[k] === before[k], 'points modifiés pour ' + k);
    return 'Tardif inscrit avec 0 point, classement des autres inchangé';
  });
  await h.run('SOI-13', info('Reprise après actualisation', 'Petit Bac : la télé est rechargée en pleine manche', 'le pont reprend la même salle, la partie continue, les points arrivent au classement', N + 2), async row => {
    await tvClick('next'); await waitE(e => e.phase === 'ready' && e.idx === 1, 'jeu 2');
    const room = await launch('petitbac');
    await everyoneIn('petitbac', phones);
    await G.petitbac.start(tv, {rounds:1});
    await waitS(tv, S => S.phase === 'play', 'manche lancée', 30000);
    await tv.page.reload();
    const S1 = await waitS(tv, S => S.__code === room && S.phase === 'play' && S.players.filter(p => p.connected).length === phones.length, 'même salle reprise après rechargement', 40000);
    const r = await G.petitbac.play(h, tv, phones);
    const {e} = await finishGame(1, r.S, phones);
    row.preuve = await h.shot(tv.page, 'SOI-13-classement-apres-petit-bac');
    return `salle ${room} reprise (manche en cours), partie finie, totaux exacts : ${JSON.stringify(totals(e))}`;
  });

  /* Jeu 3 : Kallan !, avec un téléphone rechargé et un téléphone absent */
  await h.run('SOI-14', info('Gestion des déconnexions', 'Kallan ! : un téléphone est rechargé en pleine partie, un autre est fermé (absent)', 'le joueur rechargé retrouve sa place ; l\'absent garde ses points de soirée', N + 2), async row => {
    await tvClick('next'); await waitE(e => e.phase === 'ready' && e.idx === 2, 'jeu 3');
    await launch('kallan');
    await everyoneIn('kallan', phones);
    const gone = phones[phones.length - 2]; gone.gone = true;            // ferme son navigateur avant la partie
    const goneUrl = gone.page.url(); await gone.page.goto('about:blank');
    await waitS(tv, S => S.players.some(p => p.name === gone.name && !p.connected), 'absence détectée', 30000);
    const active = phones.filter(d => !d.gone);
    await G.kallan.start(tv);
    await waitS(tv, S => S.phase !== 'lobby', 'partie lancée');
    await active[1].page.reload();
    const r = await G.kallan.play(h, tv, active);
    assert(r.S.players.filter(p => p.name === active[1].name).length === 1, 'joueur rechargé compté deux fois');
    const who = phones.filter(d => r.S.players.some(p => p.name === d.name));
    const {e} = await finishGame(2, r.S, who);
    row.preuve = await h.shot(tv.page, 'SOI-14-classement-apres-kallan');
    // l'absent rouvre son téléphone sur la page de la soirée : il retrouve son identité et ses points
    const before = totals(e)[gone.name];
    await gone.page.goto(h.B + '/soiree/?j=' + code + '&fast&' + h.q2); gone.gone = false;
    await until(async () => new RegExp(gone.name).test(await gone.txt()) && /points/.test(await gone.txt()), 'retour de l\'absent', 20000);
    const e2 = await E(); assert(e2.players.filter(p => p.name === gone.name).length === 1 && totals(e2)[gone.name] === before, 'identité ou points perdus');
    return `joueur rechargé : une seule fiche ; ${gone.name} absent pendant Kallan ! puis revenu avec ses ${before} points`;
  });
  await h.run('SOI-15', info('Reprise après perte réseau', 'Panne d\'un des deux relais pendant la soirée', 'la soirée continue sur le relais restant', N + 2), async () => {
    await h.relays[0].stop();
    await sleep(1500);
    await tvClick('pause'); await until(async () => /pause/i.test(await phones[0].txt()), 'pause reçue par le second relais', 15000);
    await tvClick('unpause'); await until(async () => !/Soirée en pause/i.test(await phones[0].txt()), 'reprise reçue');
    return 'relais 1 coupé : messages toujours transmis par le relais 2';
  });

  /* Jeu 4 : Kirukkal, sur un seul relais */
  await h.run('SOI-16', info('Passage au jeu suivant', 'Kirukkal joué avec un seul relais en service', 'tous les joueurs entrent, dessins et réponses fonctionnent, points ajoutés', N + 2), async row => {
    await tvClick('next'); await waitE(e => e.phase === 'ready' && e.idx === 3, 'jeu 4');
    await launch('kirukkal');
    await everyoneIn('kirukkal', phones);
    await G.kirukkal.start(tv);
    const r = await G.kirukkal.play(h, tv, phones);
    const {e} = await finishGame(3, r.S, phones);
    row.preuve = await h.shot(tv.page, 'SOI-16-classement-apres-kirukkal');
    return `${r.rounds} dessins joués ; totaux exacts : ${JSON.stringify(totals(e))}`;
  });
  await h.run('SOI-17', info('Reprise après déconnexion de l\'organisateur', 'La télé perd toute sa mémoire (stockage effacé) puis rouvre ?tv=CODE', 'la soirée est récupérée depuis la copie gardée par les téléphones : mêmes joueurs, mêmes points, même étape', N + 2), async () => {
    const before = await E(), t0 = Date.now();
    await tv.page.evaluate(() => { localStorage.clear(); sessionStorage.clear() });
    await tv.page.goto(h.B + '/soiree/?tv=' + code + '&fast&' + h.q2);
    // Avec le chiffrement, la nouvelle télé a une nouvelle clé : chaque téléphone remarque d'abord que l'ancienne télé
    // se tait (12 s), puis redemande la clé avec le code de la soirée. Compter 20 à 30 s.
    // DEBUG : état de chaque téléphone toutes les 5 s pendant la récupération
    const suivi = process.env.DEBUG ? setInterval(async () => {
      const l = await Promise.all(phones.map(d => d.page.evaluate(() => [...(window.Canal ? Canal.actifs : [])].map(a => { const x = a.etat(); return x.chemin + ':' + x.etape + (x.ouvert ? '+' : '-') }).join('|') + ' ' + document.body.innerText.replace(/\s+/g, ' ').slice(14, 40)).catch(() => '?')));
      console.error('  ' + Math.round((Date.now() - t0) / 1000) + 's', l.join(' ; '));
    }, 5000) : null;
    const e = await waitE(e => e.phase === 'board' && e.idx === 3 && e.players.filter(p => p.on).length === phones.length, 'soirée récupérée', 60000).finally(() => clearInterval(suivi));
    const duree = Math.round((Date.now() - t0) / 1000);
    assert(JSON.stringify(totals(e)) === JSON.stringify(totals(before)), 'totaux différents après récupération');
    assert(e.program.length === 5 && e.results.filter(Boolean).length === 4, 'programme ou résultats perdus');
    return 'récupérée depuis un téléphone en ' + duree + ' s : 4 résultats, ' + e.players.length + ' joueurs, totaux identiques';
  });

  /* Jeu 5 : Bible Quiz (Bible Family Games) */
  await h.run('SOI-18', info('Passage au jeu suivant', 'Bible Quiz (Bible Family Games) comme dernier jeu, langue de la soirée appliquée', 'salle créée, langue « Français uniquement » déjà choisie, quiz joué, podium final', N + 2), async row => {
    await tvClick('next'); await waitE(e => e.phase === 'ready' && e.idx === 4, 'jeu 5');
    await tv.page.evaluate(() => sessionStorage.setItem('bfg-intro', '1'));
    await launch('bible');
    await everyoneIn('bible', phones);
    const S0 = await waitS(tv, S => S.phase === 'setup' && S.langMode === 'fr', 'langue de la soirée appliquée', 15000);
    await tv.page.click('[data-a=start]');
    const r = await G.bible.play(h, tv, phones);
    const {e} = await finishGame(4, r.S, phones);
    assert(e.phase === 'final', 'phase : ' + e.phase);
    await sleep(3200); row.preuve = await h.shot(tv.page, 'SOI-18-podium-final'); await h.shot(phones[0].page, 'SOI-18-telephone-final');
    return `${r.questions} questions ; dernier jeu → podium ; totaux exacts`;
  });
  await h.run('SOI-19', info('Podium final', 'Classement général après 5 jeux', 'podium, classement complet, équipes, détail par jeu ; total = somme des jeux ; aucun point en double', N + 2), async row => {
    const e = await E(), st = C.standings(e);
    for (const r of st) assert(r.total === r.per.reduce((s, v) => s + (v || 0), 0), 'total ≠ somme pour ' + r.name);
    for (const d of phones) assert(st.find(r => r.name === d.name).total === (expected[d.name] || 0), 'total inattendu pour ' + d.name);
    assert(st.find(r => r.name === 'Tardif').per[0] === null, 'le retardataire a reçu des points pour un jeu manqué');
    assert(await tv.page.locator('.podium .step .av').count() >= 3, 'podium incomplet');
    await tvClick('detail'); await tv.page.waitForSelector('table.det'); row.preuve = await h.shot(tv.page, 'SOI-19-detail-par-jeu');
    const lo = await layout(tv.page); assert(lo.overflowX <= 2, 'débordement ' + lo.overflowX);
    return 'vainqueur : ' + st.filter(r => r.rank === 1).map(r => r.name + ' (' + r.total + ')').join(', ') + ' ; ' + st.length + ' joueurs classés';
  });
  await h.run('SOI-20', info('Prévention des doubles points', 'Rejouer l\'enregistrement du dernier jeu et recharger la télé', 'les totaux ne bougent pas', N + 2), async () => {
    const before = totals(await E());
    await tv.page.evaluate(() => { const C = SoireeCore, E = window.__soiree.E, r = E.results[4]; C.record(E, 4, {rows:r.rows.map(x => ({id:x.id, name:x.name, score:x.score}))}); C.record(E, 4, {rows:r.rows.map(x => ({id:x.id, name:x.name, score:x.score}))}); window.__soiree.net.bump() });
    await tv.page.reload(); const e = await waitE(e => e.phase === 'final', 'rechargée');
    assert(JSON.stringify(totals(e)) === JSON.stringify(before), 'totaux modifiés'); return 'totaux identiques après 2 ré-enregistrements et un rechargement';
  });
  await h.run('SOI-21', info('Fermeture propre de la soirée', 'L\'organisateur ferme la soirée', 'tous les téléphones affichent « La soirée est terminée » ; la sauvegarde est effacée', N + 2), async row => {
    await tvClick('close'); await tv.page.click('.ov [data-yes]');
    await until(async () => (await Promise.all(phones.map(d => d.txt()))).every(t => /soirée est terminée/i.test(t)), 'téléphones prévenus', 20000);
    assert(await tv.page.evaluate(() => localStorage.getItem('soiree-host')) === null, 'sauvegarde encore présente');
    row.preuve = await h.shot(phones[0].page, 'SOI-21-telephone-fin'); return 'soirée fermée pour ' + phones.length + ' téléphones, sauvegarde effacée';
  });
  await h.run('SOI-22', info('Qualité', 'Erreurs JavaScript pendant toute la soirée', 'aucune', N + 2), async () => { assert(!h.errors.length, h.errors.slice(0, 3).join(' | ')); return 'aucune erreur JavaScript sur la télé ni sur les ' + phones.length + ' téléphones' });
  await h.done();
})().catch(e => { console.error(e); process.exit(2) });

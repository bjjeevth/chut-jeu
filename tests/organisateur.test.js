/* =====================================================================
   ORGANISATEUR SEUL AUX COMMANDES (lot 3) — Chut ! et Petit Bac
   Décision de Jackson (18/12/2026) : seuls la télé ou un co-animateur
   désigné par la télé (👑) lancent, font avancer et relancent la partie ;
   dans Chut !, un joueur qui ne se met pas « prêt » peut être « passé »
   par la télé après 45 secondes (il garde ses cartes).
   Les refus sont vérifiés côté télé : un téléphone modifié qui envoie
   quand même la commande (chiffrée, avec sa vraie clé) est ignoré.
   ORG-CHU-01..05, ORG-PBA-01..04.
   SIMULATION locale (Chromium + relais MQTT locaux). Aucun appareil réel.
     node organisateur.test.js [chut petitbac]
   ===================================================================== */
const {start, sleep, assert, until} = require('./lib/h');
const {G, state, waitS, joinAll, isOn, all} = require('./lib/games');

const args = process.argv.slice(2), jeux = args.length ? args : ['chut', 'petitbac'];
/* Un vrai téléphone de la salle (bonne clé) envoie une commande que son écran ne propose pas. */
const forger = (d, m) => d.page.evaluate(m => { const a = [...Canal.actifs].find(x => x.etat().role === 'telephone'); a.envoyer(m); return true }, m);
const txt = d => d.txt().then(t => t.replace(/\s+/g, ' '));
const compter = (d, sel) => d.page.locator(sel).count();

(async () => {
  const h = await start('organisateur');

  if (jeux.includes('chut')){
    const D = G.chut, info = (fonction, scenario, attendu, joueurs = 3) => ({jeu:D.label, fonction, scenario, attendu, joueurs});
    const tv = await h.device('tv');
    const code = await D.open(h, tv);
    const phones = await joinAll(h, D, code, 3);
    await waitS(tv, S => S.players.filter(isOn).length === 3, 'Chut : 3 joueurs');
    const [J1, J2, J3] = phones;
    const id = async n => (await state(tv)).players.find(p => p.name === n).id;

    await h.run('ORG-CHU-01', info('Organisateur seul', 'Sans co-animateur : les téléphones n\'ont pas de bouton « Lancer » ; un téléphone modifié envoie quand même « démarrer »', 'aucun bouton sur les téléphones ; la commande est ignorée par la télé'), async () => {
      await until(async () => (await all(phones, () => /L’organisateur lance/.test(document.body.innerText))).every(Boolean), 'message « l\'organisateur lance » sur les téléphones', 8000);
      for (const d of phones) assert(!(await compter(d, '#start')), 'bouton « Lancer » sur ' + d.name);
      await forger(J2, {t:'start'}); await sleep(1500);
      const S = await state(tv);
      assert(S.phase === 'lobby', 'la partie a démarré (phase ' + S.phase + ')');
      return 'aucun bouton « Lancer » sur les 3 téléphones ; « démarrer » envoyé par un téléphone modifié : ignoré, partie toujours au salon';
    });

    await h.run('ORG-CHU-02', info('Co-animateur', 'La télé désigne J01 co-animateur ; J02 (non désigné) tente de lancer ; J01 lance depuis son téléphone', 'J01 voit 👑 et le bouton ; J02 refusé ; J01 lance'), async () => {
      await tv.page.selectOption('#anim', await id('J01'));
      await until(() => compter(J1, '#start'), 'bouton « Lancer » chez J01', 8000);
      assert(/👑/.test(await txt(J1)), 'couronne absente chez J01');
      assert(!(await compter(J2, '#start')), 'bouton « Lancer » chez J02');
      assert(/👑/.test(await tv.txt()), 'couronne absente sur la télé');
      await forger(J2, {t:'start'}); await sleep(1500);
      assert((await state(tv)).phase === 'lobby', 'J02 a lancé la partie');
      await J1.page.evaluate(() => document.querySelector('#start').click());
      const S = await waitS(tv, S => S.phase === 'ready', 'partie lancée par J01', 10000);
      return `J01 co-animateur (👑 sur la télé et son téléphone) ; « démarrer » de J02 ignoré ; partie lancée par J01 (niveau ${S.level})`;
    });

    await h.run('ORG-CHU-03', info('Joueur inactif', 'J01 et J02 sont prêts, J03 ne touche pas « Je suis prêt » ; on avance l\'horloge de 45 s ; la télé touche « ⏭ Passer »', 'pas de bouton avant 45 s ; après : J03 mis prêt, il garde sa carte, la partie continue'), async () => {
      for (const d of [J1, J2]) await until(() => d.page.evaluate(() => { const b = document.querySelector('#ready'); if (b) b.click(); return !b }), 'prêt ' + d.name, 8000);
      const j3 = await id('J03');
      await waitS(tv, S => S.players.filter(p => p.ready).length === 2, '2 joueurs prêts', 8000);
      assert(!(await compter(tv, '[data-passer]')), 'bouton « Passer » avant 45 s');
      await forger(J2, {t:'ready', id:j3}); await sleep(800);                       // un joueur ne peut pas mettre un autre prêt
      assert(!(await state(tv)).players.find(p => p.id === j3).ready, 'J03 mis prêt par J02');
      // Horloge avancée de 46 s (comme si J03 était resté inactif), puis rendu de la télé (bouton musique touché deux fois)
      await tv.page.evaluate(() => { window.__game.state().readyAt -= 46000 });
      await tv.page.click('#mus'); await tv.page.click('#mus');
      await until(() => compter(tv, `[data-passer="${j3}"]`), 'bouton « Passer » sous J03', 5000);
      const n = await compter(tv, '[data-passer]');
      assert(n === 1, n + ' bouton(s) « Passer » (attendu : 1, J03 seulement)');
      const avant = (await state(tv)).players.find(p => p.id === j3).hand.length;
      await tv.page.click(`[data-passer="${j3}"]`);
      const S = await waitS(tv, S => S.phase === 'countdown' || S.phase === 'playing', 'compte à rebours après « Passer »', 8000);
      const p3 = S.players.find(p => p.id === j3);
      assert(p3.ready && p3.hand.length === avant, 'J03 : prêt ' + p3.ready + ', cartes ' + p3.hand.length);
      await until(() => J3.page.evaluate(() => /t’a mis « prêt »/.test(document.body.innerText)), 'J03 prévenu', 5000);
      return `aucun bouton avant 45 s ; un joueur ne peut pas mettre un autre prêt ; après 45 s : « ⏭ Passer » sous J03 seulement ; J03 prêt avec ses ${avant} carte(s), prévenu sur son téléphone ; compte à rebours lancé`;
    });

    await h.run('ORG-CHU-04', info('Organisateur seul', 'Niveau 1 réussi : J02 envoie « niveau suivant », puis le co-animateur J01 touche « Niveau suivant »', 'J02 ignoré ; J01 fait passer au niveau 2 ; J02 et J03 n\'ont pas le bouton'), async () => {
      await waitS(tv, S => S.phase === 'playing', 'jeu', 10000);
      for (;;){
        const S = await state(tv); if (S.phase !== 'playing') break;
        const nx = S.players.filter(p => p.hand.length).sort((a, b) => a.hand[0] - b.hand[0])[0];
        await D.playCard(tv, phones, nx.name, nx.hand[0]);
      }
      await waitS(tv, S => S.phase === 'levelWon', 'niveau 1 réussi', 8000);
      await until(() => compter(J1, '#next'), 'bouton chez J01', 5000);
      assert(!(await compter(J2, '#next')) && !(await compter(J3, '#next')), 'bouton « Niveau suivant » chez un joueur non désigné');
      await forger(J2, {t:'next', lv:1}); await sleep(1500);
      assert((await state(tv)).phase === 'levelWon', 'J02 a fait avancer la partie');
      await J1.page.evaluate(() => document.querySelector('#next').click());
      const S = await waitS(tv, S => S.phase === 'ready' && S.level === 2, 'niveau 2', 8000);
      return `« niveau suivant » de J02 ignoré ; niveau ${S.level} lancé par J01 ; bouton absent chez J02 et J03`;
    });

    await h.run('ORG-CHU-05', info('Co-animateur', 'Partie perdue : J02 envoie « rejouer » ; la télé relance, puis retire le rôle de co-animateur (« Personne »)', 'J02 ignoré ; retour au salon par la télé ; J01 perd la couronne et le bouton'), async () => {
      let S = await state(tv);
      for (let k = 0; k < 30 && S.phase !== 'lost' && S.phase !== 'won'; k++){
        if (S.phase === 'levelWon'){ await tv.page.click('#next'); await waitS(tv, x => x.phase === 'ready', 'niveau suivant') }
        S = await D.blunder(tv, phones);
      }
      assert(S.phase === 'lost' || S.phase === 'won', 'fin de partie non atteinte (' + S.phase + ')');
      await until(() => compter(J1, '#again'), 'bouton « Rejouer » chez J01', 5000);
      assert(!(await compter(J2, '#again')), 'bouton « Rejouer » chez J02');
      await forger(J2, {t:'again'}); await sleep(1500);
      assert((await state(tv)).phase === S.phase, 'J02 a relancé la partie');
      await D.again(tv);
      await until(() => compter(J1, '#start'), 'J01 toujours co-animateur au salon', 5000);
      await tv.page.selectOption('#anim', '');
      await until(async () => !(await compter(J1, '#start')) && /L’organisateur lance/.test(await txt(J1)), 'rôle retiré à J01', 8000);
      assert(!(await state(tv)).anim, 'co-animateur encore enregistré');
      assert(!/👑/.test(await txt(J1)), 'couronne encore affichée chez J01');
      return `partie ${S.phase === 'lost' ? 'perdue' : 'gagnée'} ; « rejouer » de J02 ignoré ; la télé relance ; « Personne » choisi : J01 n'a plus ni couronne ni bouton`;
    });
    for (const d of phones) await d.close();
    await tv.close();
  }

  if (jeux.includes('petitbac')){
    const D = G.petitbac, info = (fonction, scenario, attendu, joueurs = 3) => ({jeu:D.label, fonction, scenario, attendu, joueurs});
    const tv = await h.device('tv');
    const code = await D.open(h, tv);
    const phones = await joinAll(h, D, code, 3);
    await waitS(tv, S => S.players.filter(isOn).length === 3, 'Petit Bac : 3 joueurs');
    const [J1, J2, J3] = phones;
    const id = async n => (await state(tv)).players.find(p => p.name === n).id;

    await h.run('ORG-PBA-01', info('Organisateur seul', 'Sans co-animateur : un téléphone modifié envoie « démarrer »', 'pas de bouton sur les téléphones ; commande ignorée'), async () => {
      await until(async () => (await all(phones, () => /L’organisateur lance/.test(document.body.innerText))).every(Boolean), 'message sur les téléphones', 8000);
      for (const d of phones) assert(!(await compter(d, '#start')), 'bouton « Démarrer » sur ' + d.name);
      await forger(J3, {t:'start'}); await sleep(1500);
      assert((await state(tv)).phase === 'lobby', 'la partie a démarré');
      return 'aucun bouton « Démarrer » sur les téléphones ; « démarrer » envoyé par un téléphone modifié : ignoré';
    });

    await h.run('ORG-PBA-02', info('Co-animateur', 'La télé désigne J01 co-animateur ; J01 démarre depuis son téléphone', 'J01 voit 👑 et le bouton ; la manche commence'), async () => {
      await tv.page.evaluate(() => { window.__pb.S.rounds = 1; window.__pb.S.duration = 120 });
      await tv.page.selectOption('#anim', await id('J01'));
      await until(() => compter(J1, '#start'), 'bouton chez J01', 8000);
      assert(!(await compter(J2, '#start')), 'bouton chez J02');
      await J1.page.evaluate(() => document.querySelector('#start').click());
      await waitS(tv, S => S.phase === 'draw' || S.phase === 'play', 'manche lancée par J01', 15000);
      return 'J01 co-animateur (👑) ; manche lancée depuis son téléphone';
    });

    await h.run('ORG-PBA-03', info('Organisateur seul', 'Correction : J02 (non désigné) envoie « catégorie suivante » ; puis le co-animateur J01 avance', 'J02 ignoré ; J01 fait avancer la correction'), async () => {
      await waitS(tv, S => S.phase === 'play', 'manche', 20000);
      await until(async () => (await all(phones, () => document.querySelectorAll('#fields input').length)).every(n => n > 0), 'champs', 15000);
      await J3.page.evaluate(() => { const b = document.querySelector('#stop'); b && b.click() }); await sleep(200);
      await J3.page.evaluate(() => { const y = document.querySelector('#yes'); y && y.click() });
      const S0 = await waitS(tv, S => S.phase === 'review', 'correction', 30000);
      await until(() => compter(J1, '#next'), 'bouton « Catégorie suivante » chez J01', 8000);
      assert(!(await compter(J2, '#next')), 'bouton chez J02');
      await forger(J2, {t:'next'}); await sleep(1500);
      let S = await state(tv);
      assert(S.phase === 'review' && S.rc === S0.rc, 'J02 a fait avancer (rc ' + S.rc + ')');
      await J1.page.evaluate(() => document.querySelector('#next').click());
      S = await waitS(tv, S => S.phase !== 'review' || S.rc !== S0.rc, 'correction avancée par J01', 8000);
      return `« catégorie suivante » de J02 ignoré (catégorie ${S0.rc + 1} toujours affichée) ; J01 avance (${S.phase === 'review' ? 'catégorie ' + (S.rc + 1) : S.phase})`;
    });

    await h.run('ORG-PBA-04', info('Organisateur seul', 'La télé termine la correction ; podium : J02 envoie « rejouer »', 'J02 ignoré ; la télé (ou J01) garde la main'), async () => {
      for (let k = 0; k < 40; k++){ const S = await state(tv); if (S.phase === 'scores') break; await tv.page.evaluate(() => { const b = document.querySelector('#next'); if (b && !b.disabled) b.click() }); await sleep(250) }
      await waitS(tv, S => S.phase === 'scores', 'classement', 10000);
      await tv.page.click('#next');
      await waitS(tv, S => S.phase === 'final', 'podium', 10000);
      await until(() => compter(J1, '#again'), 'bouton « Rejouer » chez J01', 8000);
      assert(!(await compter(J2, '#again')), 'bouton chez J02');
      await forger(J2, {t:'again'}); await sleep(1500);
      assert((await state(tv)).phase === 'final', 'J02 a relancé la partie');
      return '« rejouer » de J02 ignoré ; bouton « Rejouer » seulement chez le co-animateur J01';
    });
    for (const d of phones) await d.close();
    await tv.close();
  }
  await h.done();
})().catch(e => { console.error(e); process.exit(2) });

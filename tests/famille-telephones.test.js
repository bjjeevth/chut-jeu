/* =====================================================================
   Page 2 « Jeux en famille » : téléphones, modes de jeu et musique.
   SIMULATION locale : la télé et les téléphones sont des navigateurs
   Chromium sans écran sur la même machine, reliés par deux relais MQTT
   locaux (aedes) au lieu de HiveMQ / EMQX. La vidéo passe entre deux
   navigateurs locaux avec une fausse caméra. Rien ici n'a été fait sur
   de vrais téléphones, une vraie télé ou un vrai Wi-Fi.
     node famille-telephones.test.js            toute la suite
     node famille-telephones.test.js TEL-06     seulement les tests nommés
   ===================================================================== */
const h = require('./lib/h'), {sleep, until, assert} = h;
const {chromium, devices} = require('playwright');
const only = process.argv.slice(2).filter(a => /^TEL-/.test(a));

(async () => {
  const H = await h.start('famille-telephones', {only:only.length ? only : null});
  H.trace = true;                            // messages déchiffrés reçus par chaque appareil (confidentialité)
  const J = 'Page 2';
  /* Appareils ouverts par un test : fermés à la fin du test, même s'il a échoué (sinon leurs messages gênent les suivants). */
  const ouverts = new Set();
  const run = async (id, info, fn) => { const r = await H.run(id, info, fn); for (const d of [...ouverts]){ ouverts.delete(d); await d.close().catch(() => {}) } return r };
  const plat = s => String(s || '').replace(/\s+/g, ' ');

  /* ---------- Télé ---------- */
  async function tele(jeu, joueurs, {mode = 'equipes', cfg = {}, prefs = {}, nbEquipes, garderSalon = false} = {}){
    const tv = await H.device('tv'); ouverts.add(tv);
    tv.page.on('console', m => { if (m.type() === 'error' && !/WebSocket|ERR_|404/.test(m.text())) tv.errors.push('console : ' + m.text().slice(0, 160)) });
    await tv.page.goto(H.B + '/famille/' + jeu + '/?nosw&' + H.q2);
    await tv.page.evaluate(({jeu, joueurs, mode, cfg, prefs}) => {
      localStorage.setItem('famille-joueurs', JSON.stringify(joueurs));
      localStorage.setItem('famille-mode', JSON.stringify(mode));
      localStorage.setItem('famille-cfg-' + jeu, JSON.stringify(cfg));
      localStorage.setItem('famille-prefs', JSON.stringify({volume:.8, muet:false, lite:true, ...prefs}));
      localStorage.removeItem('famille-partie-' + jeu);
    }, {jeu, joueurs, mode, cfg, prefs});
    await tv.page.reload();
    tv.nbEquipes = nbEquipes;
    if (prefs.telephones !== false) await until(() => tv.page.evaluate(() => Famille.tel.etat().etat === 'pret'), 'télé connectée au relais', 15000);
    return tv;
  }
  const etatTV = tv => tv.page.evaluate(() => ({...Famille.__etat(), tel:Famille.tel.etat()}));
  /* Préparation : joueurs → mode / équipes → réglages → présentation → « C'est parti ». */
  async function lancer(tv){
    await tv.page.click('[data-a=nouvelle]'); await sleep(250);
    await tv.page.click('[data-a=suite]'); await sleep(250);
    if (tv.nbEquipes) await tv.page.click(`[data-nb="${tv.nbEquipes}"]`);
    await tv.page.click('[data-a=suite]');
    await tv.page.waitForSelector('.fx-reglages'); await tv.page.click('[data-a=suite]');
    await tv.page.waitForSelector('[data-a=go]'); await tv.page.click('[data-a=go]');
    await sleep(400);
  }

  /* ---------- Téléphones ---------- */
  async function telephone(lien, qui, {browser, extra} = {}){
    let ph;
    if (browser){                              // navigateur à part (fausse caméra)
      const ctx = await browser.newContext({...devices['Pixel 7'], deviceScaleFactor:1, permissions:['camera'], ...extra});
      await ctx.addInitScript(() => { window.__canalTrace = [] });
      const page = await ctx.newPage();
      ph = {ctx, page, kind:'phone', errors:[], close:() => ctx.close().catch(() => {}), txt:() => page.evaluate(() => document.body.innerText).catch(() => '')};
      page.on('pageerror', e => { ph.errors.push(e.message); H.errors.push('phone : ' + e.message) });
    } else ph = await H.device('phone', extra);
    ouverts.add(ph);
    ph.page.on('console', m => { if (m.type() === 'error' && !/WebSocket|ERR_/.test(m.text())) ph.errors.push('console : ' + m.text().slice(0, 160)) });
    await ph.page.goto(lien);
    await until(() => ph.page.evaluate(() => window.__manette && __manette().ouvert && !!document.querySelector('[data-partage]')), 'téléphone connecté (écran « Qui tient ce téléphone ? »)', 20000);
    if (qui) await choisir(ph, qui);
    return ph;
  }
  async function choisir(ph, qui){
    if (qui.ajout){ await ph.page.fill('#mNom', qui.ajout); await ph.page.click('#mAjout button') }
    else await ph.page.click(qui.nom ? `[data-nom="${qui.nom}"]` : qui.eq != null ? `[data-eq="${qui.eq}"]` : '[data-partage]');
    await until(() => ph.page.evaluate(() => { const m = __manette(); return m.toi && m.toi.qui && m.toi.qui.ok }), 'la télé a reconnu le téléphone');
  }
  const man = ph => ph.page.evaluate(() => __manette());
  const vueDe = ph => ph.page.evaluate(() => __manette().vue && __manette().vue.type);
  const trace = d => d.page.evaluate(() => JSON.stringify(window.__canalTrace || []));
  const fermer = async (...l) => { for (const d of l) if (d) await d.close().catch(() => {}) };
  const sansErreur = (...l) => { const e = l.flatMap(d => d ? d.errors : []); assert(!e.length, 'erreur JS : ' + e[0]) };
  /* Avance l'organisateur (Entrée) jusqu'à ce que cond() soit vrai. */
  const avancer = (tv, cond, what, ms = 30000) => until(async () => { if (await cond()) return true; await tv.page.keyboard.press('Enter').catch(() => {}); return false }, what, ms, 600);

  /* ===================== Connexion ===================== */
  await run('TEL-01', {jeu:J, fonction:'QR code', scenario:'La télé affiche le QR code dès l\'écran des joueurs ; un téléphone le suit et choisit son nom', joueurs:3, attendu:'QR + code sur la télé ; téléphone reconnu ; 📱 à côté du nom sur la télé'}, async () => {
    const tv = await tele('logo-mystere', ['Alice', 'Bruno', 'Chloé']);
    await tv.page.click('[data-a=nouvelle]');
    await tv.page.waitForSelector('.fx-tel-qr svg');
    const e = await etatTV(tv);
    assert(/^[A-Z]{4}$/.test(e.tel.code) && e.tel.lien.includes('/famille/manette/?c=' + e.tel.code) && /#k=/.test(e.tel.lien), 'lien du QR inattendu : ' + e.tel.lien);
    assert((await tv.txt()).includes(e.tel.code), 'code absent de l\'écran');
    const ph = await telephone(e.tel.lien, {nom:'Bruno'});
    await until(() => tv.page.evaluate(() => [...document.querySelectorAll('.fx-joueur')].some(j => j.textContent.includes('Bruno') && j.querySelector('.fx-tel-mini'))), '📱 à côté de Bruno');
    const m = await man(ph);
    assert(m.qui && m.qui.nom === 'Bruno', 'identité non gardée sur le téléphone');
    await H.shot(tv.page, 'famille-tel-01-qr'); await H.shot(ph.page, 'famille-tel-01-telephone');
    sansErreur(tv, ph); await fermer(tv, ph);
    return `code ${e.tel.code}, lien ?c=…#k=… ; Bruno reconnu, 📱 affiché`;
  });

  await run('TEL-02', {jeu:J, fonction:'Ajout depuis le téléphone', scenario:'Un joueur absent de la liste s\'ajoute depuis son téléphone', joueurs:2, attendu:'nouveau joueur dans la liste de la télé, téléphone prêt'}, async () => {
    const tv = await tele('grand-quiz', ['Alice', 'Bruno']);
    await tv.page.click('[data-a=nouvelle]');
    const lien = (await etatTV(tv)).tel.lien;
    const ph = await telephone(lien, {ajout:'Zoé'});
    await until(() => tv.page.evaluate(() => Famille.etat.joueurs.includes('Zoé')), 'Zoé dans la liste');
    await until(async () => (await tv.txt()).includes('Zoé'), 'Zoé affichée');
    sansErreur(tv, ph); await fermer(tv, ph);
    return 'Zoé ajoutée par son téléphone';
  });

  /* ===================== Modes de jeu (télé seule) ===================== */
  await run('TEL-03', {jeu:J, fonction:'Modes', scenario:'1 joueur = solo ; 5 joueurs « chacun pour soi » ; 17 joueurs = équipes obligatoires', joueurs:'1 / 5 / 17', attendu:'solo : 1 score ; chacun pour soi : 5 scores ; 17 : équipes'}, async () => {
    const out = [];
    for (const [n, mode, att] of [[1, 'equipes', 'solo'], [5, 'solo', 'solo'], [17, 'solo', 'equipes']]){
      const noms = Array.from({length:n}, (_, i) => 'J' + (i + 1));
      const tv = await tele('oeil-de-lynx', noms, {mode, prefs:{telephones:false}});
      await tv.page.click('[data-a=nouvelle]'); await sleep(200); await tv.page.click('[data-a=suite]'); await sleep(300);
      const e = await etatTV(tv);
      assert(e.mode === att, `${n} joueur(s) : mode ${e.mode} au lieu de ${att}`);
      if (att === 'solo') assert(e.equipes.length === n && e.equipes.every((q, i) => q.joueurs.length === 1 && q.joueurs[0] === noms[i]), `${n} joueurs : ${e.equipes.length} scores`);
      if (n === 5){
        await H.shot(tv.page, 'famille-tel-03-chacun-pour-soi');
        await tv.page.click('[data-mode=equipes]'); await sleep(200);
        const e2 = await etatTV(tv); assert(e2.mode === 'equipes' && e2.equipes.length >= 2 && e2.equipes.length < 5, 'retour en équipes impossible');
        await tv.page.click('[data-mode=solo]'); await sleep(200);
      }
      if (n === 1){ await tv.page.click('[data-a=suite]'); await tv.page.waitForSelector('.fx-reglages'); await tv.page.click('[data-a=suite]'); await tv.page.waitForSelector('[data-a=go]'); await tv.page.click('[data-a=go]'); await sleep(500)
        assert((await etatTV(tv)).ecran === 'jeu', 'partie solo non lancée') }
      out.push(`${n} → ${e.mode} (${e.equipes.length})`);
      sansErreur(tv); await fermer(tv);
    }
    return out.join(' ; ');
  });

  /* ===================== Buzzers ===================== */
  await run('TEL-04', {jeu:'Logo Mystère', fonction:'Buzzer', scenario:'Chacun pour soi, 3 joueurs dont 2 avec téléphone : buzzer sur les téléphones, deux appuis en même temps', joueurs:3, attendu:'un seul buzz retenu ; les autres téléphones voient qui a buzzé ; points au bon joueur'}, async () => {
    const tv = await tele('logo-mystere', ['Alice', 'Bruno', 'Chloé'], {mode:'solo', cfg:{nb:10}});
    const lien = (await etatTV(tv)).tel.lien;
    const pa = await telephone(lien, {nom:'Alice'}), pb = await telephone(lien, {nom:'Bruno'});
    await lancer(tv);
    await avancer(tv, () => tv.page.evaluate(() => Famille.tel.etat().buzz), 'buzzer ouvert');
    await until(() => pa.page.$('[data-a=buzz]').then(Boolean), 'buzzer sur le téléphone d\'Alice');
    await until(() => pb.page.$('[data-a=buzz]').then(Boolean), 'buzzer sur le téléphone de Bruno');
    await H.shot(pb.page, 'famille-tel-04-buzzer');
    await Promise.all([pa.page.click('[data-a=buzz]'), pb.page.click('[data-a=buzz]')]);
    const qui = await until(() => tv.page.evaluate(() => Famille.__etat().buzz && Famille.__etat().buzz.qui != null && Famille.__etat().buzz.qui + 1), 'buzz reçu') - 1;
    assert(qui === 0 || qui === 1, 'buzz attribué à ' + qui);
    const [gagne, perd] = qui === 0 ? [pa, pb] : [pb, pa], nom = qui === 0 ? 'Alice' : 'Bruno';
    await until(async () => /en premier/.test(await gagne.txt()), 'le gagnant voit « Tu as buzzé en premier »');
    await until(async () => (await perd.txt()).includes(nom + ' a buzzé'), 'l\'autre voit qui a buzzé');
    await sleep(300);
    await tv.page.keyboard.press('o');
    await until(async () => (await etatTV(tv)).scores[qui] > 0, 'points du buzzeur');
    const s = (await etatTV(tv)).scores;
    assert(s.filter(x => x > 0).length === 1, 'points à plusieurs joueurs : ' + s);
    await until(async () => (await gagne.page.$eval('.m-haut', e => e.textContent).catch(() => '')).includes(String(s[qui])), 'score affiché sur le téléphone');
    sansErreur(tv, pa, pb); await fermer(tv, pa, pb);
    return `${nom} a buzzé en premier (2 appuis simultanés) ; scores ${s.join('/')}`;
  });

  await run('TEL-05', {jeu:'Logo Mystère', fonction:'Buzzer d\'équipe', scenario:'Équipes : un téléphone pour l\'équipe 1 et le téléphone personnel d\'un joueur de l\'équipe 2', joueurs:4, attendu:'chaque téléphone buzze pour sa propre équipe'}, async () => {
    const tv = await tele('logo-mystere', ['Alice', 'Bruno', 'Chloé', 'David'], {mode:'equipes', cfg:{nb:10}, nbEquipes:2});
    await tv.page.click('[data-a=nouvelle]'); await sleep(200); await tv.page.click('[data-a=suite]'); await tv.page.click('[data-nb="2"]'); await sleep(200);
    const eqs = (await etatTV(tv)).equipes, j2 = eqs[1].joueurs[0];
    const lien = (await etatTV(tv)).tel.lien;
    const p1 = await telephone(lien, {eq:0}), p2 = await telephone(lien, {nom:j2});
    await tv.page.click('[data-a=suite]'); await tv.page.waitForSelector('.fx-reglages'); await tv.page.click('[data-a=suite]');
    await tv.page.waitForSelector('[data-a=go]'); await tv.page.click('[data-a=go]');
    await avancer(tv, () => tv.page.evaluate(() => Famille.tel.etat().buzz), 'buzzer ouvert');
    await until(() => p2.page.$('[data-a=buzz]').then(Boolean), 'buzzer sur le téléphone du joueur');
    await p2.page.click('[data-a=buzz]');
    const q = await until(() => tv.page.evaluate(() => Famille.__etat().buzz && Famille.__etat().buzz.qui != null && 'e' + Famille.__etat().buzz.qui), 'buzz reçu');
    assert(q === 'e1', 'le joueur a buzzé pour ' + q);
    await until(async () => /en premier/.test(await p2.txt()), 'le joueur voit qu\'il a buzzé en premier');
    await tv.page.keyboard.press('n'); await sleep(500);          // mauvaise réponse : seconde chance pour l'équipe 1
    await until(() => p1.page.$('[data-a=buzz]').then(Boolean), 'seconde chance : buzzer sur le téléphone de l\'équipe 1', 15000);
    assert(!(await p2.page.$('[data-a=buzz]')), 'l\'équipe bloquée a encore un buzzer actif');
    await p1.page.click('[data-a=buzz]');
    await until(() => tv.page.evaluate(() => Famille.__etat().buzz && Famille.__etat().buzz.qui === 0), 'buzz de l\'équipe 1');
    sansErreur(tv, p1, p2); await fermer(tv, p1, p2);
    return `${j2} (téléphone perso) → équipe 2 ; téléphone d'équipe → équipe 1 (seconde chance), équipe bloquée sans buzzer`;
  });

  /* ===================== Réponses A B C D ===================== */
  await run('TEL-06', {jeu:'Le Grand Quiz', fonction:'Réponse sur téléphone', scenario:'Équipes, un téléphone par équipe : l\'équipe qui a la main répond A B C D sur son téléphone', joueurs:4, attendu:'seul le téléphone de l\'équipe qui a la main propose les réponses ; la réponse touchée est jouée par la télé'}, async () => {
    const tv = await tele('grand-quiz', ['Alice', 'Bruno', 'Chloé', 'David'], {mode:'equipes', cfg:{tours:1, niveaux:[1], finale:false, lecture:0, temps:30, rebond:true}, nbEquipes:2});
    await tv.page.click('[data-a=nouvelle]'); await sleep(200); await tv.page.click('[data-a=suite]'); await tv.page.click('[data-nb="2"]'); await sleep(200);
    const lien = (await etatTV(tv)).tel.lien;
    const tels = [await telephone(lien, {eq:0}), await telephone(lien, {eq:1})];
    await tv.page.click('[data-a=suite]'); await tv.page.waitForSelector('.fx-reglages'); await tv.page.click('[data-a=suite]');
    await tv.page.waitForSelector('[data-a=go]'); await tv.page.click('[data-a=go]');
    await avancer(tv, async () => (await vueDe(tels[0])) === 'choix' || (await vueDe(tels[1])) === 'choix', 'réponses A B C D sur un téléphone');
    const tour = (await etatTV(tv)).tour, main = tels[tour], autre = tels[1 - tour];
    assert(await vueDe(main) === 'choix', 'le téléphone de l\'équipe qui a la main n\'a pas les réponses');
    assert(!(await vueDe(autre)), 'l\'autre équipe a aussi les réponses');
    const n = await main.page.$$eval('.m-choix button', b => b.length);
    assert(n >= 2 && n <= 4, n + ' réponses');
    await H.shot(main.page, 'famille-tel-06-reponses');
    await main.page.click('.m-choix button[data-act=c0]');
    await until(() => tv.page.evaluate(() => { const t = document.querySelector('.fx-qcm button[data-i="0"]'); return t && (t.classList.contains('faux') || t.classList.contains('bon')) }), 'la télé joue la réponse A');
    const bon = await tv.page.evaluate(() => document.querySelector('.fx-qcm button[data-i="0"]').classList.contains('bon'));
    let detail = bon ? 'réponse A juste : points' : 'réponse A fausse';
    if (bon) assert((await etatTV(tv)).scores[tour] > 0, 'pas de points pour la bonne réponse');
    else if (n <= 2){
      /* Vrai ou faux : pas de rebond (règle du jeu) ; les réponses doivent quitter les téléphones */
      detail += ' (vrai ou faux : pas de rebond, règle inchangée)';
      assert(!(await autre.page.$('[data-a=buzz]')), 'buzzer de rebond sur une question vrai ou faux');
    } else {
      /* Rebond : l'autre équipe buzze puis répond sur son téléphone, sans la réponse déjà fausse */
      await until(() => autre.page.$('[data-a=buzz]').then(Boolean), 'rebond : buzzer sur l\'autre téléphone');
      await autre.page.click('[data-a=buzz]');
      await until(async () => (await vueDe(autre)) === 'choix', 'rebond : réponses sur l\'autre téléphone');
      const ids = await autre.page.$$eval('.m-choix button', b => b.map(x => x.dataset.act));
      assert(!ids.includes('c0'), 'la réponse fausse est encore proposée');
      await autre.page.click(`.m-choix button[data-act=${ids[0]}]`);
      await until(() => tv.page.evaluate(i => { const t = document.querySelector(`.fx-qcm button[data-i="${i}"]`); return t && (t.classList.contains('faux') || t.classList.contains('bon')) }, +ids[0].slice(1)), 'la télé joue la réponse du rebond');
      detail += ` ; rebond de l'autre équipe sur son téléphone (${ids.length} réponses proposées)`;
    }
    await until(async () => !(await vueDe(main)) && !(await vueDe(autre)), 'réponses retirées des téléphones');
    sansErreur(tv, ...tels); await fermer(tv, ...tels);
    return detail;
  });

  await run('TEL-07', {jeu:'Œil de Lynx', fonction:'Buzzer + réponse', scenario:'Chacun pour soi, 2 joueurs avec téléphone : buzz puis réponse A B C D sur le téléphone, jusqu\'au podium', joueurs:2, attendu:'réponse jouée par la télé ; podium affiché sur les téléphones'}, async () => {
    const tv = await tele('oeil-de-lynx', ['Alice', 'Bruno'], {mode:'solo', cfg:{manches:['flash'], questions:2, niveau:'1', temps:15}});
    const lien = (await etatTV(tv)).tel.lien;
    const pa = await telephone(lien, {nom:'Alice'}), pb = await telephone(lien, {nom:'Bruno'});
    await lancer(tv);
    let reponses = 0;
    await until(async () => {
      const e = await etatTV(tv);
      if (e.ecran === 'fin') return true;
      if (await pa.page.$('[data-a=buzz]')){ await pa.page.click('[data-a=buzz]').catch(() => {}); await sleep(300) }
      else if (await vueDe(pa) === 'choix'){ await pa.page.click('.m-choix button').catch(() => {}); reponses++; await sleep(300) }
      else if (!e.tel.buzz && !(await vueDe(pa))) await tv.page.keyboard.press('Enter').catch(() => {});
      return false;
    }, 'partie jouée jusqu\'au podium', 120000, 500);
    assert(reponses >= 1, 'aucune réponse donnée sur le téléphone');
    await until(async () => /place|Victoire/.test(await pa.txt()) && /place|Victoire/.test(await pb.txt()), 'podium sur les téléphones');
    await H.shot(pa.page, 'famille-tel-07-podium');
    const podium = plat(await pa.page.$eval('.m-corps', e => e.innerText).catch(() => '')).slice(0, 70);
    sansErreur(tv, pa, pb); await fermer(tv, pa, pb);
    return `${reponses} réponse(s) touchée(s) sur le téléphone ; podium sur le téléphone d'Alice : ${podium}`;
  });

  /* ===================== Devine-moi : mot secret ===================== */
  let suivi = null;            // téléphone gardé pour TEL-11 (changement de jeu)
  await run('TEL-08', {jeu:'Devine-moi !', fonction:'Mot secret', scenario:'Équipes, un téléphone par équipe : le mot à mimer s\'affiche seulement sur le téléphone de l\'équipe qui joue', joueurs:4, attendu:'mot absent de la télé, de l\'autre téléphone et du relais (chiffré) ; « Trouvé » sur le téléphone donne les points'}, async () => {
    H.relays.forEach(r => { r.capture = true; r.log = [] });
    const tv = await tele('devine-moi', ['Alice', 'Bruno', 'Chloé', 'David'], {mode:'equipes', cfg:{manches:['mime'], tours:1, temps:'court', langue:'fr'}, nbEquipes:2});
    await tv.page.click('[data-a=nouvelle]'); await sleep(200); await tv.page.click('[data-a=suite]'); await tv.page.click('[data-nb="2"]'); await sleep(200);
    const lien = (await etatTV(tv)).tel.lien;
    const tels = [await telephone(lien, {eq:0}), await telephone(lien, {eq:1})];
    await tv.page.click('[data-a=suite]'); await tv.page.waitForSelector('.fx-reglages'); await tv.page.click('[data-a=suite]');
    await tv.page.waitForSelector('[data-a=go]'); await tv.page.click('[data-a=go]');
    await avancer(tv, async () => (await vueDe(tels[0])) === 'message' || (await vueDe(tels[1])) === 'message', '« C\'est ton tour » sur un téléphone');
    const tour = (await etatTV(tv)).tour, main = tels[tour], autre = tels[1 - tour];
    await H.shot(tv.page, 'famille-tel-08-tele-attente');
    await main.page.click('[data-act=voir]');
    await until(async () => (await vueDe(main)) === 'carte', 'mot affiché sur le téléphone');
    const mot = await main.page.$eval('.m-carte .fr', e => e.textContent.trim());
    await H.shot(main.page, 'famille-tel-08-mot-secret');
    assert(mot.length > 1, 'mot vide');
    assert(!(await tv.txt()).includes(mot), 'le mot est visible sur la télé');
    await main.page.click('[data-act=go]');
    await until(() => main.page.$('[data-act=trouve]').then(Boolean), 'bouton « Trouvé » sur le téléphone');
    await sleep(700);
    assert(!(await tv.txt()).includes(mot), 'le mot est visible sur la télé pendant le mime');
    assert(!(await autre.txt()).includes(mot) && !(await trace(autre)).includes(mot), 'l\'autre téléphone a reçu le mot');
    const clair = H.relays.flatMap(r => r.log).filter(l => l.body.includes(mot));
    assert(!clair.length, 'le mot passe en clair sur le relais');
    await main.page.click('[data-act=trouve]');
    await until(async () => (await etatTV(tv)).scores[tour] > 0, 'points de l\'équipe qui a mimé');
    await until(async () => (await main.txt()).includes('Bravo'), '« Bravo » sur le téléphone');
    H.relays.forEach(r => { r.capture = false; r.log = [] });
    sansErreur(tv, ...tels);
    suivi = {tv, ph:main, autre};
    [tv, ...tels].forEach(d => ouverts.delete(d));        // gardés pour TEL-11 (changement de jeu)
    return `« ${mot} » seulement sur le téléphone de l'équipe ${tour + 1} (absent de la télé, de l'autre téléphone et du relais) ; Trouvé → ${(await etatTV(tv)).scores.join('/')}`;
  });

  await run('TEL-09', {jeu:'Devine-moi !', fonction:'Téléphone qu\'on se passe', scenario:'Chacun pour soi, 3 joueurs, un seul téléphone partagé : il affiche le mot de celui dont c\'est le tour', joueurs:3, attendu:'« Passe le téléphone à … » puis mot sur le téléphone ; télé sans le mot'}, async () => {
    const tv = await tele('devine-moi', ['Alice', 'Bruno', 'Chloé'], {mode:'solo', cfg:{manches:['mime'], tours:1, temps:'court', langue:'fr'}});
    const ph = await telephone((await etatTV(tv)).tel.lien, {partage:true});
    await lancer(tv);
    await avancer(tv, async () => (await vueDe(ph)) === 'message', '« C\'est ton tour » sur le téléphone partagé');
    const texte = plat(await ph.txt()), e = await etatTV(tv), joueur = e.equipes[e.tour].nom;
    assert(texte.includes(`C'est ton tour, ${joueur}`), 'nom du joueur absent : ' + texte.slice(0, 80));
    assert((await tv.txt()).includes('le téléphone « 🔄 Téléphone partagé »'), 'la télé ne dit pas de passer le téléphone partagé');
    await ph.page.click('[data-act=voir]');
    await until(async () => (await vueDe(ph)) === 'carte', 'mot sur le téléphone partagé');
    const mot = await ph.page.$eval('.m-carte .fr', x => x.textContent.trim());
    assert(!(await tv.txt()).includes(mot), 'mot visible sur la télé');
    await ph.page.click('[data-act=go]');
    await until(() => ph.page.$('[data-act=rate]').then(Boolean), 'boutons de fin sur le téléphone');
    await ph.page.click('[data-act=rate]');
    await until(async () => (await ph.txt()).includes('Le mot était'), 'fin du tour sur le téléphone');
    sansErreur(tv, ph); await fermer(tv, ph);
    return `tour de ${joueur} sur le téléphone partagé, « ${mot} » absent de la télé`;
  });

  await run('TEL-10', {jeu:'Devine-moi !', fonction:'Ardoise sur le téléphone', scenario:'Manche Dessin : le joueur dessine sur son téléphone, le dessin apparaît en direct sur la télé ; chrono stable', joueurs:2, attendu:'traits visibles sur la télé ; le chrono du téléphone ne repart pas à zéro'}, async () => {
    const tv = await tele('devine-moi', ['Alice', 'Bruno'], {mode:'solo', cfg:{manches:['dessin'], tours:1, temps:'long', langue:'fr'}});
    const lien = (await etatTV(tv)).tel.lien;
    const pa = await telephone(lien, {nom:'Alice'}), pb = await telephone(lien, {nom:'Bruno'});
    await lancer(tv);
    let ph = null;
    await avancer(tv, async () => { for (const p of [pa, pb]) if (await vueDe(p) === 'message'){ ph = p; return true } }, '« C\'est ton tour » sur un téléphone');
    await ph.page.click('[data-act=voir]');
    await until(async () => (await vueDe(ph)) === 'carte', 'mot sur le téléphone');
    await ph.page.click('[data-act=go]');
    await until(async () => (await vueDe(ph)) === 'dessin' && await ph.page.$('.m-toile canvas'), 'ardoise sur le téléphone');
    await sleep(400);
    const c0 = +(await ph.page.$eval('#mChrono', e => e.textContent));
    const r = await ph.page.$eval('.m-toile canvas', c => { const b = c.getBoundingClientRect(); return {x:b.left, y:b.top, w:b.width, h:b.height} });
    await ph.page.mouse.move(r.x + r.w * .2, r.y + r.h * .3); await ph.page.mouse.down();
    for (let i = 1; i <= 12; i++){ await ph.page.mouse.move(r.x + r.w * (.2 + i * .05), r.y + r.h * (.3 + (i % 2) * .2)); await sleep(60) }
    await ph.page.mouse.up();
    const encre = () => tv.page.evaluate(() => { const c = document.querySelector('.dm-toile canvas'); if (!c) return 0; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 16) if (d[i] < 200) n++; return n });
    const px = await until(encre, 'traits du téléphone visibles sur la télé', 10000);
    await sleep(6500);                       // au moins un nouvel état de la télé est arrivé entre-temps
    const c1 = +(await ph.page.$eval('#mChrono', e => e.textContent));
    assert(c1 <= c0 - 5, `chrono du téléphone : ${c0} puis ${c1} (il ne devrait pas repartir)`);
    assert((await man(ph)).traits >= 1, 'trait perdu sur le téléphone');
    await H.shot(tv.page, 'famille-tel-10-dessin-tele'); await H.shot(ph.page, 'famille-tel-10-dessin-telephone');
    await ph.page.click('[data-act=trouve]');
    await until(async () => (await etatTV(tv)).scores.some(s => s > 0), 'points après « Trouvé »');
    sansErreur(tv, pa, pb); await fermer(tv, pa, pb);
    return `${px} points d'encre sur la télé ; chrono ${c0} → ${c1} s en 6,5 s`;
  });

  /* ===================== Changement de jeu ===================== */
  await run('TEL-11', {jeu:J, fonction:'Salon unique', scenario:'La télé passe de Devine-moi au Grand Quiz : le téléphone suit sans rescanner', joueurs:4, attendu:'même téléphone, même identité, nouveau jeu affiché, ancien écran privé effacé'}, async () => {
    if (!suivi) return {notrun:true, obtenu:'TEL-08 non exécuté'};
    const {tv, ph, autre} = suivi, avant = await man(ph);
    [tv, ph, autre].forEach(d => ouverts.add(d));
    await tv.page.goto(H.B + '/famille/grand-quiz/?nosw&' + H.q2);
    await until(() => tv.page.evaluate(() => Famille.tel.etat().etat === 'pret'), 'télé prête dans le Grand Quiz', 15000);
    await until(async () => { const m = await man(ph); return m.ouvert && !m.depart && !m.vue && /Grand Quiz/.test(await ph.page.$eval('.m-haut', e => e.textContent).catch(() => '')) }, 'le téléphone affiche le Grand Quiz', 30000);
    const apres = await man(ph);
    assert(apres.id === avant.id && JSON.stringify(apres.qui) === JSON.stringify(avant.qui), 'identité perdue');
    const tels = (await etatTV(tv)).tel.tels.filter(t => t.qui && t.qui.ok);
    assert(tels.length >= 1, 'la télé ne voit pas le téléphone');
    sansErreur(tv, ph, autre); await fermer(tv, ph, autre);
    return `code ${apres.code} gardé ; ${tels.length} téléphone(s) revenu(s) sans rescanner`;
  });

  /* ===================== Vidéo ===================== */
  await run('TEL-12', {jeu:'Devine-moi !', fonction:'Vidéo du mime', scenario:'Le téléphone du mimeur filme (fausse caméra) : la vidéo s\'affiche sur la télé, puis se ferme à la fin du tour', joueurs:2, attendu:'vidéo « en direct » sur la télé ; fermée après « Trouvé »'}, async () => {
    const br = await chromium.launch({args:['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream']});
    try {
      const tv = await tele('devine-moi', ['Alice', 'Bruno'], {mode:'solo', cfg:{manches:['mime'], tours:1, temps:'long', langue:'fr'}});
      const lien = (await etatTV(tv)).tel.lien;
      const pa = await telephone(lien, {nom:'Alice'}, {browser:br}), pb = await telephone(lien, {nom:'Bruno'}, {browser:br});
      await lancer(tv);
      let ph = null;
      await avancer(tv, async () => { for (const p of [pa, pb]) if (await vueDe(p) === 'message'){ ph = p; return true } }, '« C\'est ton tour » sur un téléphone');
      await ph.page.click('[data-act=voir]');
      await until(async () => (await vueDe(ph)) === 'carte', 'mot sur le téléphone');
      await ph.page.click('[data-act=go]');
      await until(() => ph.page.$('[data-a=camera]').then(Boolean), 'bouton « Me filmer »');
      await ph.page.click('[data-a=camera]');
      await until(() => tv.page.evaluate(() => Famille.tel.etat().video && Famille.tel.etat().video.live), 'vidéo en direct sur la télé', 25000);
      await sleep(1500);
      const joue = await tv.page.evaluate(() => { const v = document.querySelector('.fx-video video'); return v && v.videoWidth > 0 && !v.paused });
      assert(joue, 'la vidéo ne joue pas sur la télé');
      await H.shot(tv.page, 'famille-tel-12-video-tele'); await H.shot(ph.page, 'famille-tel-12-video-telephone');
      await ph.page.click('[data-act=trouve]');
      await until(() => tv.page.evaluate(() => !Famille.tel.etat().video && !document.querySelector('.fx-video')), 'vidéo fermée sur la télé');
      await until(async () => !(await man(ph)).camera, 'caméra coupée sur le téléphone');
      sansErreur(tv, pa, pb); await fermer(tv, pa, pb);
      return 'vidéo en direct (WebRTC local), fermée à la fin du tour, caméra coupée';
    } finally { await br.close().catch(() => {}) }
  });

  /* ===================== Sécurité ===================== */
  await run('TEL-13', {jeu:J, fonction:'Sécurité', scenario:'Un appareil qui a scanné le QR forge des messages : buzz hors buzzer, réponse d\'un ancien écran, réponse à la place d\'une autre équipe ; avec le code seul', joueurs:4, attendu:'tout est refusé ou ignoré ; avec le code seul, impossible de prendre l\'identité d\'un autre téléphone'}, async () => {
    const tv = await tele('grand-quiz', ['Alice', 'Bruno', 'Chloé', 'David'], {mode:'equipes', cfg:{tours:1, niveaux:[1], finale:false, lecture:0, temps:30, rebond:false}, nbEquipes:2});
    await tv.page.click('[data-a=nouvelle]'); await sleep(200); await tv.page.click('[data-a=suite]'); await tv.page.click('[data-nb="2"]'); await sleep(200);
    const e0 = await etatTV(tv), lien = e0.tel.lien, frag = lien.slice(lien.indexOf('#'));
    const p0 = await telephone(lien, {eq:0});
    /* Intrus 1 : a scanné le QR, se déclare dans l'équipe 2 */
    const x = H.intrus({sujet:'famillejeu/v1/', code:e0.tel.code, fragment:frag, ouvert:env => env({t:'join', id:'intrus-1', qui:{type:'equipe', eq:1}})});
    await x.ready;
    await until(() => x.recus.some(d => d.t === 'toi'), 'intrus reconnu comme téléphone d\'équipe');
    x.envoyer({t:'buzz'});
    await until(() => x.recus.some(d => d.t === 'buzz-non'), 'buzz hors buzzer refusé');
    await tv.page.click('[data-a=suite]'); await tv.page.waitForSelector('.fx-reglages'); await tv.page.click('[data-a=suite]');
    await tv.page.waitForSelector('[data-a=go]'); await tv.page.click('[data-a=go]');
    await avancer(tv, async () => (await etatTV(tv)).tour != null && ((await vueDe(p0)) === 'choix' || x.recus.some(d => d.t === 'vue' && d.v)), 'une équipe a la main');
    const tour = (await etatTV(tv)).tour;
    const scores0 = (await etatTV(tv)).scores.join('/');
    if (tour === 0){
      /* L'intrus (équipe 2) répond à la place de l'équipe 1, avec la clé d'écran de l'équipe 1 devinée */
      for (let k = 0; k < 40; k++) x.envoyer({t:'action', id:'c' + (k % 4), k});
    } else {
      /* Ancien écran : l'intrus renvoie un vieux numéro d'écran */
      const v = x.recus.filter(d => d.t === 'vue' && d.v).pop();
      x.envoyer({t:'action', id:'c0', k:(v ? v.v.k : 1) - 1});
    }
    await sleep(1500);
    const touche = await tv.page.evaluate(() => [...document.querySelectorAll('.fx-qcm button')].some(t => t.classList.contains('faux') || t.classList.contains('bon')));
    assert(!touche && (await etatTV(tv)).scores.join('/') === scores0, 'une réponse forgée a été jouée');
    if (tour === 0) assert(!x.recus.some(d => d.t === 'vue' && d.v), 'l\'équipe 2 a reçu l\'écran privé de l\'équipe 1');
    /* Intrus 2 : connaît seulement le code tapé à la main (chemin prévu, voir SECURITE.md § 4) : il entre comme un
       nouveau téléphone, visible sur la télé (compteur 📱), sans pouvoir prendre l'identité d'un téléphone déjà là. */
    const n0 = await tv.page.evaluate(() => +(document.querySelector('.fx-tel-nb') || {}).textContent || 0);
    const p0id = (await man(p0)).id;
    const y = H.intrus({sujet:'famillejeu/v1/', code:e0.tel.code, ouvert:env => env({t:'join', id:p0id, qui:{type:'partage'}})});
    await sleep(5000);
    const vus = (await etatTV(tv)).tel.tels.filter(t => t.id === p0id);
    assert(vus.length <= 1 || vus.every(t => t.f !== y.f), 'l\'intrus a pris l\'identité du téléphone de l\'équipe 1');
    const n1 = await tv.page.evaluate(() => +(document.querySelector('.fx-tel-nb') || {}).textContent || 0);
    x.end(); y.end();
    sansErreur(tv, p0); await fermer(tv, p0);
    return `buzz hors buzzer refusé ; réponse forgée (${tour === 0 ? 'autre équipe, sans recevoir son écran privé' : 'ancien écran'}) ignorée ; code seul : identité d'un autre téléphone refusée (compteur 📱 ${n0} → ${n1})`;
  });

  await run('TEL-14', {jeu:'Logo Mystère', fonction:'Pause', scenario:'La télé se met en pause pendant que le buzzer est ouvert', joueurs:2, attendu:'« Pause » sur le téléphone ; buzz refusé pendant la pause'}, async () => {
    const tv = await tele('logo-mystere', ['Alice', 'Bruno'], {mode:'solo', cfg:{nb:10}});
    const ph = await telephone((await etatTV(tv)).tel.lien, {nom:'Alice'});
    await lancer(tv);
    await avancer(tv, () => tv.page.evaluate(() => Famille.tel.etat().buzz), 'buzzer ouvert');
    await tv.page.keyboard.press('Escape');
    await until(async () => (await etatTV(tv)).enPause, 'pause sur la télé');
    await until(async () => /Pause/.test(await ph.txt()), '« Pause » sur le téléphone');
    assert(!(await ph.page.$('[data-a=buzz]')), 'buzzer encore actif pendant la pause');
    await tv.page.keyboard.press('Escape');
    await until(async () => !(await etatTV(tv)).enPause, 'reprise');
    await until(() => ph.page.$('[data-a=buzz]').then(Boolean), 'buzzer revenu après la pause');
    sansErreur(tv, ph); await fermer(tv, ph);
    return 'pause affichée sur le téléphone, buzzer masqué puis revenu';
  });

  /* ===================== Sans téléphone ===================== */
  await run('TEL-15', {jeu:J, fonction:'Sans téléphone', scenario:'« Jouer sans téléphone » puis télé sans Internet', joueurs:3, attendu:'aucune connexion au relais ; bouton pour réactiver ; sans Internet : message clair, jeu utilisable'}, async () => {
    const tv = await tele('blind-test', ['Alice', 'Bruno', 'Chloé'], {prefs:{telephones:false}});
    const ws = [];
    tv.page.on('websocket', w => ws.push(w.url()));
    await tv.page.reload();
    await sleep(1500);
    assert((await etatTV(tv)).tel.etat === 'off', 'téléphones actifs malgré le réglage');
    await tv.page.click('[data-a=nouvelle]');
    await tv.page.waitForSelector('[data-tel-act=on]');
    const charge = await tv.page.evaluate(() => ({mqtt:typeof window.mqtt !== 'undefined', canal:typeof window.Canal !== 'undefined'}));
    assert(!ws.length && !charge.mqtt && !charge.canal, 'connexion au relais sans téléphone : ' + JSON.stringify({ws, charge}));
    await fermer(tv);
    /* Sans Internet (adresse publique, navigateur « hors ligne ») : message, et la partie se lance */
    const tv2 = await H.device('tv'); ouverts.add(tv2);
    await tv2.page.addInitScript(() => Object.defineProperty(navigator, 'onLine', {get:() => false, configurable:true}));
    await tv2.page.goto(H.B + '/famille/grand-quiz/?nosw');
    await tv2.page.evaluate(() => { localStorage.setItem('famille-joueurs', JSON.stringify(['Alice', 'Bruno', 'Chloé'])); localStorage.setItem('famille-prefs', JSON.stringify({lite:true, telephones:true})) });
    await tv2.page.reload();
    await until(() => tv2.page.evaluate(() => Famille.tel.etat().etat === 'horsligne'), 'état « sans Internet »');
    await tv2.page.click('[data-a=nouvelle]');
    await until(async () => /Pas d'Internet/.test(await tv2.txt()), 'message « Pas d\'Internet »');
    await tv2.page.click('[data-a=suite]'); await tv2.page.click('[data-a=suite]'); await tv2.page.waitForSelector('.fx-reglages'); await tv2.page.click('[data-a=suite]');
    await tv2.page.waitForSelector('[data-a=go]'); await tv2.page.click('[data-a=go]'); await sleep(600);
    assert((await etatTV(tv2)).ecran === 'jeu', 'partie non lancée sans Internet');
    sansErreur(tv, tv2); await fermer(tv2);
    return 'réglage « sans téléphone » : aucune connexion au relais (ni MQTT ni canal chargés) ; sans Internet : message et partie lancée';
  });

  /* ===================== Musique ===================== */
  await run('TEL-16', {jeu:J, fonction:'Musique d\'ambiance', scenario:'Chaque jeu a sa musique ; bouton 🎵 ; Blind Test : musique coupée pendant les extraits', joueurs:2, attendu:'musique composée après le premier appui ; 🎵 la coupe et le choix est gardé ; Blind Test sans musique pendant la partie'}, async () => {
    const out = [];
    for (const jeu of ['logo-mystere', 'blind-test', 'grand-quiz', 'devine-moi', 'oeil-de-lynx']){
      const tv = await tele(jeu, ['Alice', 'Bruno'], {prefs:{telephones:false}});
      await tv.page.click('[data-a=nouvelle]'); await sleep(900);
      const m = await tv.page.evaluate(() => Famille.musique.etat());
      assert(m.actif && m.compose && m.style === jeu, `${jeu} : musique non lancée ${JSON.stringify(m)}`);
      out.push(jeu + ' ♪');
      if (jeu === 'blind-test'){
        await tv.page.click('[data-a=suite]'); await tv.page.click('[data-a=suite]'); await tv.page.waitForSelector('.fx-reglages'); await tv.page.click('[data-a=suite]');
        await tv.page.waitForSelector('[data-a=go]'); await tv.page.click('[data-a=go]'); await sleep(1500);
        const m2 = await tv.page.evaluate(() => Famille.musique.etat());
        assert(m2.raisons.includes('blind-test') && !m2.compose, 'Blind Test : la musique joue pendant la partie');
        out.push('coupée pendant le Blind Test');
      }
      if (jeu === 'grand-quiz'){
        await tv.page.click('[data-nav=musique]'); await sleep(300);
        const m3 = await tv.page.evaluate(() => ({...Famille.musique.etat(), p:JSON.parse(localStorage.getItem('famille-prefs')).musiqueOff}));
        assert(m3.coupee && m3.p === true, 'bouton 🎵 sans effet');
        await tv.page.reload(); await tv.page.click('[data-a=nouvelle]'); await sleep(900);
        assert(!(await tv.page.evaluate(() => Famille.musique.etat().compose)), 'musique relancée malgré le choix');
        out.push('🎵 coupe et garde le choix');
      }
      sansErreur(tv); await fermer(tv);
    }
    return out.join(' ; ');
  });

  /* ===================== Affichage des téléphones ===================== */
  await run('TEL-17', {jeu:J, fonction:'Écrans du téléphone', scenario:'Manette sur petit écran (320 px), iPhone et téléphone en paysage', joueurs:2, attendu:'rien ne déborde, boutons assez grands'}, async () => {
    const tv = await tele('logo-mystere', ['Alice', 'Bruno'], {mode:'solo', cfg:{nb:10}});
    const lien = (await etatTV(tv)).tel.lien, out = [];
    for (const k of ['small', 'iphone', 'landscape']){
      const d = await H.device(k); ouverts.add(d); await d.page.goto(lien);
      await until(() => d.page.evaluate(() => window.__manette && __manette().ouvert && !!document.querySelector('[data-partage]')), 'manette ' + k, 20000);
      const l = await h.layout(d.page);
      assert(l.overflowX <= 2 && !l.offscreen.length, `${k} : débordement ${l.overflowX}px ${l.offscreen.join(',')}`);
      await H.shot(d.page, 'famille-tel-17-' + k);
      out.push(`${k} ${l.w}×${l.h} OK`);
      sansErreur(d); await fermer(d);
    }
    await fermer(tv);
    return out.join(' ; ');
  });

  await H.done();
})().catch(e => { console.error(e); process.exit(1) });

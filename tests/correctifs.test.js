/* =====================================================================
   CORRECTIFS DU 19/12/2026 — bugs et améliorations relevés par l'audit du 17/12
   - Petit Bac : « Retour à l'accueil » du podium ferme le salon (COR-PBA-01)
   - Kirukkal ! : bouton 🚪 de la télé (COR-KIR-01), commandes du téléphone de
     l'animateur limitées (COR-KIR-02), Duel « Manche n / N » stable (COR-KIR-03),
     resynchronisation des dessins (COR-KIR-04)
   - Kallan ! : règle du vote sans tirage au sort (COR-KAL-01..03), état en deux
     parties et état complet de secours (COR-KAL-04), salon télé 1920 × 1080
     (COR-KAL-05), écran gardé allumé sur les téléphones (COR-KAL-06)
   - Bible Family Games : écran gardé allumé sur les téléphones (COR-BFG-01)
   SIMULATION locale (Chromium + relais MQTT locaux). Aucun appareil réel.
     node correctifs.test.js [petitbac kirukkal kallan bible]
   ===================================================================== */
const {start, sleep, assert, until} = require('./lib/h');
const {G, state, waitS, joinAll, isOn, all} = require('./lib/games');

const args = process.argv.slice(2), jeux = args.length ? args : ['petitbac', 'kirukkal', 'kallan', 'bible'];
const txt = d => d.txt().then(t => t.replace(/\s+/g, ' '));
const FERME = /salon a été fermé/i;
/* Faux verrou d'écran : compte les demandes « garder l'écran allumé » (Chromium sans écran ne les accorde pas). */
const fauxVerrou = ctx => ctx.addInitScript(() => {
  window.__wl = 0;
  Object.defineProperty(navigator, 'wakeLock', {configurable:true, value:{request(){ window.__wl++; return Promise.resolve({addEventListener(){}, release(){ return Promise.resolve() }}) }}});
});

(async () => {
  const h = await start('correctifs');

  /* ---------------- PETIT BAC ---------------- */
  if (jeux.includes('petitbac')){
    const D = G.petitbac;
    await h.run('COR-PBA-01', {jeu:D.label, fonction:'Fin de partie', scenario:'Partie d\'une manche jusqu\'au podium, puis « Retour à l\'accueil » sur la télé', joueurs:2,
      attendu:'les 2 téléphones affichent « Le salon a été fermé par l\'organisateur » ; la télé revient à l\'accueil de Petit Bac sans proposer de reprendre la partie'}, async () => {
      const tv = await h.device('tv'); let phones = [];
      try {
        const code = await D.open(h, tv);
        phones = await joinAll(h, D, code, 2);
        await waitS(tv, S => S.players.filter(isOn).length === 2, 'Petit Bac : 2 joueurs');
        await D.start(tv, {rounds:1});
        await D.play(h, tv, phones);
        await tv.page.waitForSelector('#home');
        await tv.page.click('#home');
        const t0 = Date.now();
        await until(async () => (await Promise.all(phones.map(txt))).every(t => FERME.test(t)), 'téléphones prévenus de la fermeture', 10000);
        const dt = Date.now() - t0;
        await until(() => tv.page.evaluate(() => !/[?&]p=/.test(location.search) && !!document.querySelector('#host')), 'télé revenue à l\'accueil de Petit Bac', 10000);
        const resume = await tv.page.locator('#resume').count();
        assert(!resume, 'la télé propose encore de reprendre la partie fermée');
        return `2/2 téléphones sur « Le salon a été fermé par l'organisateur » en ${(dt / 1000).toFixed(1)} s ; télé revenue à l'accueil de Petit Bac, pas de « Reprendre »`;
      } finally { await Promise.all(phones.map(p => p.close())); await tv.close() }
    });
  }

  /* ---------------- KIRUKKAL ! ---------------- */
  if (jeux.includes('kirukkal')){
    const D = G.kirukkal;
    const ouvrir = async (n, avant) => {
      const tv = await h.device('tv'), code = await D.open(h, tv);
      const phones = await joinAll(h, D, code, n);
      await waitS(tv, S => S.players.filter(isOn).length === n, 'Kirukkal : ' + n + ' joueurs');
      if (avant) await tv.page.evaluate(avant);
      return {tv, phones};
    };
    const par = (S, phones, id) => phones.find(d => d.name === (S.players.find(p => p.id === id) || {}).name);
    const choisir = async (tv, phones) => {
      const S = await waitS(tv, S => S.phase === 'choose' && S.R, 'Kirukkal : choix du mot', 20000);
      const d = par(S, phones, S.R.drawers[0]);
      await until(async () => { await d.page.evaluate(() => { const b = document.querySelector('[data-a=choose]'); b && b.click() }); return (await state(tv)).phase === 'draw' }, 'Kirukkal : mot choisi', 12000, 300);
      return state(tv);
    };

    await h.run('COR-KIR-01', {jeu:D.label, fonction:'Fin de partie', scenario:'Partie complète jusqu\'au classement final, puis la télé appuie deux fois sur 🚪 (en-tête)', joueurs:3,
      attendu:'les 3 téléphones affichent « Le salon a été fermé par l\'organisateur » ; la télé revient à l\'accueil de Kirukkal'}, async () => {
      const {tv, phones} = await ouvrir(3);
      try {
        await D.start(tv); await D.play(h, tv, phones);
        const porte = () => tv.page.evaluate(() => { const b = document.querySelector('header [data-a=quit]'); b.click() });   // bouton 🚪 de l'en-tête
        await porte(); await sleep(300); await porte();
        const t0 = Date.now();
        await until(async () => (await Promise.all(phones.map(txt))).every(t => FERME.test(t)), 'téléphones prévenus de la fermeture', 10000);
        const dt = Date.now() - t0;
        await until(() => tv.page.evaluate(() => !!document.querySelector('[data-a=host]')), 'télé revenue à l\'accueil de Kirukkal', 10000);
        return `3/3 téléphones sur « Le salon a été fermé par l'organisateur » en ${(dt / 1000).toFixed(1)} s ; télé revenue à l'accueil`;
      } finally { await Promise.all(phones.map(p => p.close())); await tv.close() }
    });

    await h.run('COR-KIR-02', {jeu:D.label, fonction:'Animateur', scenario:'Le téléphone de l\'animateur (modifié) envoie « quit », « reset », « again », « stop », puis « pause »', joueurs:3,
      attendu:'les 4 premières commandes sont ignorées (partie et scores intacts) ; « pause » fonctionne'}, async () => {
      const {tv, phones} = await ouvrir(3);
      try {
        await D.start(tv); await choisir(tv, phones);
        const S0 = await state(tv), adm = par(S0, phones, S0.admin);
        assert(adm, 'animateur introuvable');
        const forger = m => adm.page.evaluate(m => { const a = [...Canal.actifs].find(x => x.etat().role === 'telephone'); a.envoyer(m) }, m);
        for (const a of ['quit', 'quit', 'reset', 'again', 'stop']){ await forger({t:'ctl', a}); await sleep(250) }
        await sleep(1500);
        const S1 = await state(tv);
        assert(S1.phase === 'draw' && S1.R && S1.R.n === S0.R.n, 'la partie a changé : phase ' + S1.phase);
        assert(!(await tv.page.evaluate(() => !!document.querySelector('.pr-endscr'))), 'la télé a fermé le salon');
        assert(!S1.paused, 'pause déjà active');
        await forger({t:'ctl', a:'pause'});
        await waitS(tv, S => S.paused, 'pause demandée par l\'animateur', 6000);
        return '« quit » ×2, « reset », « again », « stop » ignorés (partie toujours en dessin, manche ' + S1.R.n + ') ; « pause » acceptée';
      } finally { await Promise.all(phones.map(p => p.close())); await tv.close() }
    });

    await h.run('COR-KIR-03', {jeu:D.label, fonction:'Mode Duel', scenario:'Duel à 6 joueurs en difficulté « Progression », partie complète', joueurs:6,
      attendu:'la télé affiche « Manche 1 / 3 », « 2 / 3 », « 3 / 3 » (jamais un numéro plus grand que le total) ; niveaux proposés croissants sans saut à 8'}, async () => {
      const {tv, phones} = await ouvrir(6, () => { const S = window.__game.state(); S.settings.mode = 'duel'; S.settings.level = 9 });
      try {
        await tv.page.evaluate(() => { const b = document.querySelector('[data-a=cfg]'); b && b.click() });   // redessine la télé avec le mode Duel
        await D.start(tv);
        const vus = [], niveaux = [];
        const t0 = Date.now();
        for (;;){
          const S = await state(tv);
          if (S.phase === 'end') break;
          assert(Date.now() - t0 < 240000, 'partie non terminée (phase ' + S.phase + ')');
          const m = /Manche (\d+) \/ (\d+)/.exec(await txt(tv));
          if (m && !vus.includes(m[0])) vus.push(m[0]);
          if (S.phase === 'choose' && S.R){
            if (niveaux.length < S.R.n) niveaux.push(S.R.choices.map(w => w.lv).join('-'));
            const d = par(S, phones, S.R.drawers[0]); if (d) await d.page.evaluate(() => { const b = document.querySelector('[data-a=choose]'); b && b.click() });
          } else if (S.phase === 'draw' && S.R && S.R.word){
            const g = phones.filter(d => { const p = S.players.find(x => x.name === d.name); return p && !S.R.drawers.includes(p.id) });
            await all(g, w => { const i = document.querySelector('#guess'), f = document.querySelector('#gform'); if (i && f){ i.value = w; f.requestSubmit() } }, S.R.word.fr[0]);
          }
          await sleep(300);
        }
        const nums = vus.map(v => v.match(/(\d+) \/ (\d+)/).slice(1).map(Number));
        assert(nums.length >= 2, 'numéros de manche non lus : ' + vus.join(', '));
        assert(nums.every(([a, b]) => a <= b), 'numéro de manche plus grand que le total : ' + vus.join(', '));
        assert(new Set(nums.map(x => x[1])).size === 1, 'total de manches qui change : ' + vus.join(', '));
        const prem = niveaux.map(x => +x.split('-')[0]);
        assert(prem.every((v, i) => !i || v >= prem[i - 1]), 'niveaux non croissants : ' + niveaux.join(' | '));
        assert(prem.length < 2 || prem[1] < 8, 'niveau qui saute dès la 2e manche : ' + niveaux.join(' | '));
        return `affiché : ${vus.join(', ')} ; niveaux proposés par manche : ${niveaux.join(' | ')}`;
      } finally { await Promise.all(phones.map(p => p.close())); await tv.close() }
    });

    await h.run('COR-KIR-04', {jeu:D.label, fonction:'Dessin', scenario:'Le dessinateur trace 3 traits ; un devineur perd 2 traits (réseau) ; puis la télé perd le dernier trait du dessinateur', joueurs:3,
      attendu:'en moins de 10 s, le devineur récupère l\'image complète ; puis le téléphone du dessinateur se recale sur l\'image de la télé (la même pour tous)'}, async () => {
      const {tv, phones} = await ouvrir(3, () => { const S = window.__game.state(); S.settings.time = 90 });
      try {
        await D.start(tv);
        let S = await choisir(tv, phones);
        const drawer = par(S, phones, S.R.drawers[0]), viewer = phones.find(d => d !== drawer);
        const sig = d => d.page.evaluate(() => window.__ardoise.sig(0));
        const tvSig = () => tv.page.evaluate(() => window.__ardoise.sig(0));
        // 3 traits tracés au doigt (souris) sur l'ardoise du dessinateur
        const cv = drawer.page.locator('.padwrap canvas'); await cv.waitFor();
        const b = await cv.boundingBox();
        for (let k = 0; k < 3; k++){
          await drawer.page.mouse.move(b.x + 30 + k * 40, b.y + 30); await drawer.page.mouse.down();
          for (let j = 1; j <= 6; j++) await drawer.page.mouse.move(b.x + 30 + k * 40 + j * 8, b.y + 30 + j * 12);
          await drawer.page.mouse.up(); await sleep(150);
        }
        await until(async () => (await tvSig()) === (await sig(drawer)) && (await sig(viewer)) === (await tvSig()) && (await tvSig()).startsWith('3.'), 'les 3 traits arrivés partout', 8000);
        const ref = await tvSig();
        // Le devineur « perd » 2 traits
        await viewer.page.evaluate(() => { window.__ardoise.b[0].splice(0, 2); window.__ardoise.redessiner() });
        assert((await sig(viewer)) !== ref, 'perte non simulée');
        const t0 = Date.now();
        await until(async () => (await sig(viewer)) === ref, 'devineur resynchronisé', 10000, 250);
        const dt1 = Date.now() - t0;
        // La télé « n'a pas reçu » le dernier trait du dessinateur
        await tv.page.evaluate(() => { window.__ardoise.b[0].pop(); window.__ardoise.redessiner() });
        const ref2 = await tvSig();
        const t1 = Date.now();
        await until(async () => (await sig(drawer)) === ref2 && (await sig(viewer)) === ref2, 'dessinateur et devineur recalés sur la télé', 12000, 250);
        const dt2 = Date.now() - t1;
        return `image du devineur complétée en ${(dt1 / 1000).toFixed(1)} s (${ref}) ; trait manquant à la télé : dessinateur et devineur recalés sur l'image de la télé en ${(dt2 / 1000).toFixed(1)} s (${ref2})`;
      } finally { await Promise.all(phones.map(p => p.close())); await tv.close() }
    });
  }

  /* ---------------- KALLAN ! ---------------- */
  if (jeux.includes('kallan')){
    const D = G.kallan;
    const ouvrir = async (n, opt = {}) => {
      const tv = await h.device('tv'), code = await D.open(h, tv);
      const phones = await joinAll(h, D, code, n, opt);
      await waitS(tv, S => S.players.filter(isOn).length === n, 'Kallan : ' + n + ' joueurs');
      return {tv, phones, code};
    };
    const fermer = async ({tv, phones}) => { await Promise.all(phones.map(p => p.close())); await tv.close() };
    // La télé fait avancer la partie (« Tout le monde a vu », « Passer ce joueur », « Voter maintenant ») jusqu'au vote.
    const jusquAuVote = async tv => {
      await D.start(tv);
      await until(async () => {
        const S = await state(tv); if (S.phase === 'vote') return S;
        await tv.page.evaluate(() => { const b = document.querySelector('.btns [data-a=next]'); b && b.click() });
        await sleep(300); return null;
      }, 'Kallan : phase de vote', 40000, 200);
      return state(tv);
    };
    const voter = async (d, cible) => {
      await until(() => d.page.evaluate(id => { const b = document.querySelector(`[data-sel="${id}"]`); if (!b) return false; b.click(); return true }, cible), 'bouton de vote ' + d.name, 8000);
      await until(() => d.page.evaluate(() => { const v = document.querySelector('[data-a=vote]'); if (!v || v.disabled) return false; v.click(); return true }), 'valider le vote ' + d.name, 5000);
    };
    const idDe = (S, nom) => S.players.find(p => p.name === nom).id;

    await h.run('COR-KAL-01', {jeu:'KALLAN !', fonction:'Vote', scenario:'Un seul joueur vote (J01 vote contre J02), les 3 autres ne votent pas', joueurs:4,
      attendu:'J02 est éliminé (un seul vote suffit) ; aucun tirage au sort'}, async () => {
      const x = await ouvrir(4);
      try {
        let S = await jusquAuVote(x.tv);
        const j2 = idDe(S, 'J02');
        await voter(x.phones[0], j2);
        S = await waitS(x.tv, S => S.phase !== 'vote', 'fin du vote', 15000);
        const p = S.players.find(p => p.id === j2);
        assert(S.elim && S.elim.id === j2 && !p.alive, 'J02 non éliminé (phase ' + S.phase + ', éliminé : ' + (S.elim && S.elim.id) + ')');
        assert(!S.tie, 'revote déclenché');
        return `J02 éliminé avec 1 vote sur 4 (phase « ${S.phase} »), sans revote ni tirage au sort`;
      } finally { await fermer(x) }
    });

    await h.run('COR-KAL-02', {jeu:'KALLAN !', fonction:'Vote', scenario:'Égalité 1-1 (J01 → J02, J02 → J01), revote entre J01 et J02, encore égalité (J03 → J01, J04 → J02)', joueurs:4,
      attendu:'revote entre les deux ex æquo, puis « Personne n\'est éliminé » et nouveau tour d\'indices ; les 4 joueurs restent en jeu'}, async () => {
      const x = await ouvrir(4);
      try {
        let S = await jusquAuVote(x.tv);
        const j1 = idDe(S, 'J01'), j2 = idDe(S, 'J02');
        await voter(x.phones[0], j2); await voter(x.phones[1], j1);
        S = await waitS(x.tv, S => S.phase === 'vote' && S.tie, 'revote entre ex æquo', 15000);
        assert(S.cands.length === 2 && S.cands.includes(j1) && S.cands.includes(j2), 'candidats du revote : ' + S.cands.length);
        await voter(x.phones[2], j1); await voter(x.phones[3], j2);
        S = await waitS(x.tv, S => S.phase === 'none', 'écran « personne n\'est éliminé »', 15000);
        assert(S.none && S.none.kind === 'tie', 'motif : ' + JSON.stringify(S.none));
        const tvTxt = await txt(x.tv), telTxt = await txt(x.phones[2]);
        assert(/Personne n.est éliminé/.test(tvTxt), 'message absent de la télé');
        await until(async () => /Personne n.est éliminé/.test(await txt(x.phones[2])), 'message sur le téléphone', 6000);
        S = await waitS(x.tv, S => S.phase === 'clues', 'nouveau tour d\'indices', 15000);
        assert(S.round === 2 && S.players.every(p => p.alive), 'tour ' + S.round + ', en jeu : ' + S.players.filter(p => p.alive).length);
        return 'revote entre J01 et J02, puis « Encore égalité ! Personne n\'est éliminé » sur la télé et les téléphones ; tour 2 d\'indices, 4 joueurs en jeu';
      } finally { await fermer(x) }
    });

    await h.run('COR-KAL-03', {jeu:'KALLAN !', fonction:'Vote', scenario:'Personne ne vote, deux fois de suite', joueurs:4,
      attendu:'1er vote vide : « Personne n\'a voté ! On revote » entre tous ; 2e vote vide : personne n\'est éliminé, nouveau tour d\'indices'}, async () => {
      const x = await ouvrir(4);
      try {
        let S = await jusquAuVote(x.tv);
        S = await waitS(x.tv, S => S.phase === 'vote' && S.tie, 'revote après un vote vide', 15000);
        assert(S.noVote && S.cands.length === 4, 'revote : ' + JSON.stringify({noVote:S.noVote, cands:S.cands.length}));
        assert(/Personne n.a voté/.test(await txt(x.tv)), 'message « Personne n\'a voté » absent de la télé');
        S = await waitS(x.tv, S => S.phase === 'none', 'écran « personne n\'est éliminé »', 15000);
        assert(S.none && S.none.kind === 'novote', 'motif : ' + JSON.stringify(S.none));
        S = await waitS(x.tv, S => S.phase === 'clues', 'nouveau tour d\'indices', 15000);
        assert(S.round === 2 && S.players.every(p => p.alive), 'tour ' + S.round);
        return '« Personne n\'a voté ! On revote » entre les 4, puis personne n\'est éliminé ; tour 2 d\'indices, 4 joueurs en jeu';
      } finally { await fermer(x) }
    });

    await h.run('COR-KAL-04', {jeu:'KALLAN !', fonction:'Réseau', scenario:'État en deux parties (commune diffusée une fois + secrète par téléphone) ; puis la diffusion commune est coupée côté télé', joueurs:4,
      attendu:'chaque téléphone affiche son propre mot ; la partie commune ne contient aucun mot ni rôle caché ; diffusion coupée : les téléphones redemandent l\'état complet et suivent la partie'}, async () => {
      const x = await ouvrir(4);
      try {
        await x.tv.page.evaluate(() => { const r = [...Canal.actifs].find(a => a.role === 'tv'); r.__diff = 0; const f = r.diffuser; r.diffuser = d => { r.__diff++; r.__last = JSON.stringify(d); return f.call(r, d) } });
        await D.start(x.tv);
        const S = await waitS(x.tv, S => S.phase === 'reveal', 'phase secrète', 10000);
        const mots = await Promise.all(x.phones.map(d => until(() => d.page.evaluate(() => { const fc = document.querySelector('#fc'); if (!fc) return null; fc.click(); const e = document.querySelector('.flipcard .b > .fr'); return e ? e.textContent : (document.querySelector('.white-card') ? '(Mister White)' : null) }), 'mot affiché sur ' + d.name, 10000)));
        const attendus = x.phones.map(d => { const p = S.players.find(q => q.name === d.name); return p.role === 'good' ? S.pair.civ.fr : p.role === 'under' ? S.pair.und.fr : '(Mister White)' });
        assert(mots.every((m, i) => m === attendus[i] || (attendus[i] === '(Mister White)' && /White/.test(m))), 'mots affichés ' + mots.join(', ') + ' / attendus ' + attendus.join(', '));
        const diff = await x.tv.page.evaluate(() => { const r = [...Canal.actifs].find(a => a.role === 'tv'); return {n:r.__diff, last:r.__last} });
        assert(diff.n > 0, 'aucune diffusion commune');
        const fuite = [S.pair.civ.fr, S.pair.und.fr].filter(w => diff.last.includes(JSON.stringify(w)));
        const commune = JSON.parse(diff.last), roles = (commune.pl || []).filter(x => x[7] != null).length;
        assert(!fuite.length && !roles, 'secret dans la partie commune : ' + fuite.join(', ') + (roles ? roles + ' rôle(s)' : ''));
        // Diffusion commune coupée (relais qui la perd) : les téléphones doivent suivre quand même
        await x.tv.page.evaluate(() => { const r = [...Canal.actifs].find(a => a.role === 'tv'); r.diffuser = () => {} });
        await x.tv.page.evaluate(() => { const b = document.querySelector('.btns [data-a=next]'); b && b.click() });   // « Tout le monde a vu » → indices
        await waitS(x.tv, S => S.phase === 'clues', 'tour d\'indices', 10000);
        const t0 = Date.now();
        await until(async () => (await Promise.all(x.phones.map(txt))).every(t => /À toi !|Écoute J\d/.test(t)), 'téléphones passés au tour d\'indices sans la diffusion commune', 15000);
        const dt = Date.now() - t0;
        return `4/4 téléphones affichent leur propre mot ; ${diff.n} diffusion(s) commune(s) sans mot ni rôle caché ; diffusion coupée : les 4 téléphones passent au tour d'indices en ${(dt / 1000).toFixed(1)} s grâce à l'état complet redemandé`;
      } finally { await fermer(x) }
    });

    await h.run('COR-KAL-05', {jeu:'KALLAN !', fonction:'Écran télé', scenario:'Salon sur une télé 1920 × 1080 : 8 puis 30 joueurs, annonces d\'arrivée', joueurs:30,
      attendu:'rien à faire défiler, aucun avatar sous les boutons HOME / Terminer, annonces qui ne couvrent pas les réglages'}, async () => {
      const tv = await h.device('tv'), code = await D.open(h, tv); let phones = [];
      const mesure = () => tv.page.evaluate(() => {
        const dock = document.querySelector('.pr-dock').getBoundingClientRect(), pls = [...document.querySelectorAll('.lobby3 .pls .pl')].map(e => e.getBoundingClientRect());
        const news = [...document.querySelectorAll('.pr-news > div')].map(e => e.getBoundingClientRect()), cfg = [...document.querySelectorAll('.lobby3 .panel')].map(e => e.getBoundingClientRect());
        const inter = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
        return {scroll:document.documentElement.scrollHeight - innerHeight, sous:pls.filter(r => inter(r, dock)).length, bas:pls.filter(r => r.bottom > innerHeight).length, annonces:news.length, cache:news.filter(n => cfg.some(c => inter(n, c))).length};
      });
      try {
        phones = await joinAll(h, D, code, 8, {burst:8});
        await waitS(tv, S => S.players.length === 8, '8 joueurs'); await sleep(600);
        const m8 = await mesure();
        phones = phones.concat(await joinAll(h, D, code, 22, {from:8, burst:11}));
        await waitS(tv, S => S.players.length === 30, '30 joueurs'); await sleep(600);
        const m30 = await mesure();
        await h.shot(tv.page, 'COR-KAL-05-salon-30');
        for (const [n, m] of [[8, m8], [30, m30]]){
          assert(m.scroll <= 0, n + ' joueurs : ' + m.scroll + ' px à faire défiler');
          assert(!m.sous && !m.bas, n + ' joueurs : ' + m.sous + ' avatars sous le dock, ' + m.bas + ' sous le bord');
          assert(!m.cache, n + ' joueurs : ' + m.cache + ' annonces sur les réglages');
        }
        return `8 joueurs : 0 px à défiler, 0 avatar caché, ${m8.annonces} annonces hors des réglages ; 30 joueurs : 0 px à défiler, 0 avatar caché, ${m30.annonces} annonces hors des réglages`;
      } finally { await Promise.all(phones.map(p => p.close())); await tv.close() }
    });

    await h.run('COR-KAL-06', {jeu:'KALLAN !', fonction:'Écran gardé allumé', scenario:'Un téléphone entre dans le salon puis la partie démarre', joueurs:3,
      attendu:'le téléphone demande à garder l\'écran allumé (comme Chut ! et Petit Bac)'}, async () => {
      const tv = await h.device('tv'), code = await D.open(h, tv); const phones = [];
      try {
        for (let i = 0; i < 3; i++){ const d = await h.device('phone'); await fauxVerrou(d.ctx); d.name = 'J0' + (i + 1); await d.page.goto(h.B + D.phone(h, code)); await D.join(d, d.name, i); phones.push(d) }
        await waitS(tv, S => S.players.filter(isOn).length === 3, '3 joueurs');
        const n = await until(async () => { const v = await all(phones, () => window.__wl); return v.every(x => x > 0) ? v : null }, 'demandes « écran allumé »', 8000);
        return `demandes « garder l'écran allumé » par téléphone : ${n.join(', ')}`;
      } finally { await Promise.all(phones.map(p => p.close())); await tv.close() }
    });
  }

  /* ---------------- BIBLE FAMILY GAMES ---------------- */
  if (jeux.includes('bible')){
    const D = G.bible;
    await h.run('COR-BFG-01', {jeu:D.label, fonction:'Écran gardé allumé', scenario:'Deux téléphones entrent dans la salle', joueurs:2,
      attendu:'chaque téléphone demande à garder l\'écran allumé'}, async () => {
      const tv = await h.device('tv'), code = await D.open(h, tv); const phones = [];
      try {
        for (let i = 0; i < 2; i++){ const d = await h.device('phone'); await fauxVerrou(d.ctx); d.name = 'J0' + (i + 1); await d.page.goto(h.B + D.phone(h, code)); await D.join(d, d.name, i); phones.push(d) }
        await waitS(tv, S => S.players.filter(isOn).length === 2, '2 joueurs');
        const n = await until(async () => { const v = await all(phones, () => window.__wl); return v.every(x => x > 0) ? v : null }, 'demandes « écran allumé »', 8000);
        return `demandes « garder l'écran allumé » par téléphone : ${n.join(', ')}`;
      } finally { await Promise.all(phones.map(p => p.close())); await tv.close() }
    });
  }

  await h.done();
})();

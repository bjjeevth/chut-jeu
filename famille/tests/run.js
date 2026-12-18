#!/usr/bin/env node
/* TESTS AUTOMATISÉS — PAGE 2 « JEUX EN FAMILLE »
   Lancement depuis la racine du dépôt :   node famille/tests/run.js
   Options : --tailles=2,20 (nombres de joueurs des parties complètes, par défaut 2,5,8,12,16,20)
             --jeux=grand-quiz,blind-test   --sans-parties (saute les parties complètes)   --paralleles=2
   Résultat : famille/tests/RAPPORT.md (+ resultats.json) et captures dans famille/tests/captures/.
   IMPORTANT : ce sont des SIMULATIONS dans Chromium sans écran (Playwright). Elles ne remplacent pas
   un essai réel sur une télévision, un ordinateur, une tablette ou un téléphone. */
const fs = require('fs'), path = require('path'), {execSync} = require('child_process');
const O = require('./outils');
const {playwright, serveur, attendre, joueurs, conseil, COURT, JEUX, ouvrir, preparer, jouer, verifierFin, wavTest} = O;

const arg = (k, d) => { const a = process.argv.find(x => x.startsWith('--' + k)); return a ? (a.includes('=') ? a.split('=')[1] : true) : d };
const TAILLES = String(arg('tailles', '2,5,8,12,16,20')).split(',').map(Number);
const JEUX_TESTES = String(arg('jeux', JEUX.join(','))).split(',');
const PARALLELES = +arg('paralleles', 2);
const CAPT = path.join(__dirname, 'captures');
fs.mkdirSync(CAPT, {recursive:true});

const resultats = [];
const verif = (c, msg) => { if (!c) throw new Error(msg) };
async function cas(groupe, nom, fn){
  const t = Date.now(); process.stdout.write(`• ${groupe} — ${nom} … `);
  try { const d = await fn(); resultats.push({groupe, nom, ok:true, detail:d || '', ms:Date.now() - t}); console.log('OK', d ? `(${d})` : '') }
  catch (e){ resultats.push({groupe, nom, ok:false, detail:String(e.message || e).split('\n')[0], ms:Date.now() - t}); console.log('ÉCHEC :', e.message) }
}
const capture = (p, nom) => p.screenshot({path:path.join(CAPT, nom + '.jpg'), type:'jpeg', quality:72}).catch(() => {});

(async () => {
  const {srv, base} = await serveur();
  const journal = {base:base.replace(/chut-jeu\/$/, ''), erreurs:[], externes:[]};
  const nav = await playwright.chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
  // Code d'accès : session déjà ouverte (comme quelqu'un qui a tapé le code) ; voir tests/acces.test.js pour l'écran du code.
  /* Ces tests vérifient le jeu « télé seule » (comme avant les téléphones) : téléphones désactivés par défaut.
     Les téléphones ont leur propre suite (tests/famille-telephones.test.js, relais locaux). */
  const sansTel = c => c.addInitScript(() => { try { const p = JSON.parse(localStorage.getItem('famille-prefs') || '{}'); if (typeof p.telephones !== 'boolean'){ p.telephones = false; localStorage.setItem('famille-prefs', JSON.stringify(p)) } } catch(e){} });
  const contexte = async (o = {}) => { const c = await nav.newContext({viewport:{width:1600, height:900}, serviceWorkers:'block', ...o}); await require('../../tests/lib/acces').session(c); await sansTel(c); return c };
  const debut = Date.now();
  const erreursDe = url => journal.erreurs.filter(e => e.startsWith(url));

  /* ================= PAGE 2 ================= */
  {
    const ctx = await contexte();
    const url = base + 'famille/?nosw';
    await cas('Page 2', 'Accueil : 5 jeux, liens valides, aucune erreur', async () => {
      const p = await ouvrir(ctx, url, journal);
      await attendre(900);
      const cartes = await p.$$eval('.carte', cs => cs.map(c => c.getAttribute('href')));
      verif(cartes.length === 5, `${cartes.length} cartes au lieu de 5`);
      for (const h of [...cartes, '../jeux/']){ const r = await p.request.get(new URL(h, url).href); verif(r.status() === 200, `${h} → ${r.status()}`) }
      const choix = await p.$$eval('.pages a', as => as.map(a => a.textContent));
      verif(choix.length === 3 && /Page 1/.test(choix[0]) && /Page 2/.test(choix[1]) && /Accueil/.test(choix[2]), 'choix Page 1 / Page 2 (+ « Accueil ») absent : ' + choix.join(' | '));   // « 🏠 Accueil » ajouté en fin de menu (code d'accès, 18/12)
      await capture(p, '01-page2-paysage');
      await p.setViewportSize({width:390, height:844}); await attendre(300); await capture(p, '02-page2-portrait');
      verif(!erreursDe(url).length, erreursDe(url)[0]);
      await p.close();
      return `${cartes.join(', ')}`;
    });
    await cas('Page 2', 'Accueil : télécommande / clavier (flèches, Entrée)', async () => {
      const p = await ouvrir(ctx, url, journal); await attendre(900);
      const foc = () => p.evaluate(() => { const a = document.activeElement; return a.classList.contains('carte') ? 'carte:' + a.dataset.id : a.closest('.pages') ? 'page:' + a.textContent.slice(0, 6) : a.tagName });
      await p.keyboard.press('ArrowRight'); const a = await foc();
      await p.keyboard.press('ArrowRight'); const b = await foc();
      await p.keyboard.press('ArrowUp'); const c = await foc();
      await p.keyboard.press(c.includes('📱') ? 'ArrowRight' : 'ArrowLeft'); const d = await foc();
      await p.keyboard.press('ArrowDown'); const e = await foc();
      verif(a.startsWith('carte') && b.startsWith('carte') && a !== b, `déplacement entre jeux : ${a} → ${b}`);
      verif(c.startsWith('page') && d.startsWith('page') && c !== d, `montée vers le choix de page : ${c} → ${d}`);
      verif(e.startsWith('carte'), `retour vers les jeux : ${e}`);
      await p.keyboard.press('Enter'); await p.waitForURL(/famille\/[a-z-]+\//, {timeout:5000});
      const fin = p.url(); await p.close();
      return `${a} → ${b} → ${c} → ${d} → ${e} → Entrée ouvre ${fin.split('famille/')[1]}`;
    });
    await cas('Page 2', 'Accueil : badge « Partie en cours »', async () => {
      const p = await ouvrir(ctx, url, journal);
      await p.evaluate(() => localStorage.setItem('famille-partie-grand-quiz', JSON.stringify({v:1, t:Date.now(), id:'grand-quiz', resume:'Famille, question 2 sur 6', equipes:[], scores:[]})));
      await p.reload(); await attendre(700);
      const badge = await p.$eval('[data-id=grand-quiz] .badge', b => b.textContent).catch(() => '');
      const autres = await p.$$eval('.carte:not([data-id=grand-quiz]) .badge', b => b.length);
      verif(/Partie en cours/.test(badge) && !autres, `badge : « ${badge} », autres : ${autres}`);
      await p.evaluate(() => localStorage.clear()); await p.close();
      return badge;
    });
    await ctx.close();
  }

  /* ================= PAGE 1 : NON-RÉGRESSION ================= */
  {
    const ctx = await contexte();
    const url = base + 'jeux/';
    await cas('Page 1 (non-régression)', 'Choix Page 1 / Page 2 ajouté, jeux existants présents, aucune erreur', async () => {
      const p = await ouvrir(ctx, url, journal); await attendre(1000);
      const cartes = await p.$$eval('#grid .card', cs => cs.map(c => c.dataset.id));
      const liens = await p.$$eval('#pages a', as => as.map(a => a.getAttribute('href')));
      verif(liens.length === 3 && liens[1] === '../famille/' && liens[2] === '../', 'lien vers la Page 2 ou vers l\'accueil CHUT-JEU absent');
      verif(cartes.length >= 5 && ['chut', 'kallan', 'petit-bac', 'kirukkal', 'bible-games'].every(id => cartes.includes(id)), 'un jeu de la page 1 a disparu');
      await capture(p, '03-page1-avec-choix');
      await p.click('#pages a[href="../famille/"]'); await p.waitForURL(/\/famille\/$/);
      const h1 = await p.textContent('h1');
      verif(/Jeux en famille/.test(h1), 'la Page 2 ne s\'ouvre pas');
      verif(!erreursDe(url).length, erreursDe(url)[0]);
      await p.close();
      return `${cartes.length} jeux : ${cartes.join(', ')}`;
    });
    await cas('Page 1 (non-régression)', 'Flèches entre les jeux inchangées ; ↑ mène au choix de page', async () => {
      const p = await ouvrir(ctx, url, journal); await attendre(1000);
      const foc = () => p.evaluate(() => { const a = document.activeElement; return a.classList.contains('card') ? a.dataset.id : a.closest('#pages') ? 'choix:' + a.getAttribute('href') : a.tagName });
      await p.keyboard.press('ArrowRight'); const a = await foc();
      await p.keyboard.press('ArrowRight'); const b = await foc();
      await p.keyboard.press('ArrowLeft'); const c = await foc();
      await p.keyboard.press('ArrowUp'); const d = await foc();
      await p.keyboard.press('ArrowLeft'); const e = await foc();
      await p.keyboard.press('ArrowDown'); const f = await foc();
      verif(a !== b && c === a, `gauche/droite entre jeux : ${a} → ${b} → ${c}`);
      verif(d === 'choix:../famille/' && e === 'choix:./', `choix de page : ${d} → ${e}`);
      verif(!f.startsWith('choix') && f !== 'BODY', `retour vers les jeux : ${f}`);
      await p.close();
      return `${a} → ${b} → ${c} → ↑ ${d} → ← ${e} → ↓ ${f}`;
    });
    await cas('Page 1 (non-régression)', 'Fichiers existants : seul jeux/index.html modifié, par ajouts uniquement', async () => {
      let ref = 'origin/main';
      try { execSync('git rev-parse --verify origin/main', {cwd:O.RACINE, stdio:'pipe'}) } catch (e){ return 'non exécuté (git ou origin/main absent)' }
      const lignes = execSync(`git diff --numstat ${ref} -- . ':(exclude)famille'`, {cwd:O.RACINE}).toString().trim().split('\n').filter(Boolean);
      const modifs = lignes.map(l => l.split('\t')).map(([a, s, f]) => ({f, ajouts:+a, retraits:+s}));
      const codes = modifs.filter(m => !/\.md$/.test(m.f));
      verif(codes.every(m => m.f === 'jeux/index.html'), 'autre fichier de code modifié : ' + codes.map(m => m.f).join(', '));
      verif(modifs.every(m => m.retraits === 0), 'lignes retirées : ' + modifs.filter(m => m.retraits).map(m => `${m.f} (−${m.retraits})`).join(', '));
      const supprimes = execSync(`git diff --name-only --diff-filter=DR ${ref}`, {cwd:O.RACINE}).toString().trim();
      verif(!supprimes, 'fichiers supprimés ou renommés : ' + supprimes);
      return modifs.map(m => `${m.f} +${m.ajouts}/−${m.retraits}`).join(', ') || 'aucun';
    });
    await ctx.close();
  }

  /* ================= JOUEURS ET ÉQUIPES ================= */
  {
    const ctx = await contexte();
    const url = base + 'famille/logo-mystere/?nosw';
    await cas('Joueurs et équipes', 'Ajouter, modifier, supprimer des joueurs (doublon renommé)', async () => {
      const p = await ouvrir(ctx, url, journal);
      await p.evaluate(() => localStorage.clear()); await p.reload();
      await p.click('[data-a=nouvelle]');
      for (const n of ['Zoé', 'Yanis', 'Xavier', 'Zoé']){ await p.fill('#fxNom', n); await p.keyboard.press('Enter'); await attendre(120) }
      let liste = await p.evaluate(() => Famille.etat.joueurs.slice());
      verif(liste.length === 4 && liste[3] === 'Zoé 2', 'ajout : ' + liste.join(', '));
      await p.click('.fx-joueur[data-i="1"] [data-a=edit]');
      const champ = await p.waitForSelector('.fx-joueur input');
      await champ.fill('Yanis B'); await champ.press('Enter'); await attendre(150);
      await p.click('.fx-joueur[data-i="2"] [data-a=suppr]'); await attendre(150);
      liste = await p.evaluate(() => Famille.etat.joueurs.slice());
      verif(liste.join('|') === 'Zoé|Yanis B|Zoé 2', 'modification / suppression : ' + liste.join(', '));
      await capture(p, '04-joueurs');
      await p.close();
      return liste.join(', ');
    });
    for (const n of TAILLES){
      await cas('Joueurs et équipes', `Équipes automatiques et commandes, ${n} joueurs`, async () => {
        const p = await ouvrir(ctx, url, journal);
        // Mode « en équipes » choisi (depuis le 18/12, 2 ou 3 joueurs démarrent en « chacun pour soi » par défaut)
        await p.evaluate(liste => { localStorage.clear(); localStorage.setItem('famille-joueurs', JSON.stringify(liste)); localStorage.setItem('famille-mode', JSON.stringify('equipes')) }, joueurs(n));
        await p.reload(); await p.click('[data-a=nouvelle]'); await p.click('[data-a=suite]');
        const lire = () => p.evaluate(() => Famille.__etat().equipes);
        const equilibre = (eq, k) => {
          const tous = eq.flatMap(e => e.joueurs).sort(), t = eq.map(e => e.joueurs.length);
          verif(eq.length === k, `${eq.length} équipes au lieu de ${k}`);
          verif(tous.join('|') === joueurs(n).slice().sort().join('|'), 'un joueur manque ou est en double');
          verif(Math.max(...t) - Math.min(...t) <= 1, 'équipes déséquilibrées : ' + t.join('/'));
          return t.join('/');
        };
        const auto = equilibre(await lire(), Math.min(conseil(n)[0], n));
        const essais = [];
        for (const k of [2, 3, 4].filter(k => k <= n)){ await p.click(`[data-nb="${k}"]`); essais.push(k + ' : ' + equilibre(await lire(), k)) }
        await p.click(`[data-nb="${Math.min(conseil(n)[0], n)}"]`);
        const avant = JSON.stringify(await lire());
        await p.click('[data-a=melange]'); const apres = await lire(); equilibre(apres, Math.min(conseil(n)[0], n));
        const j = apres[0].joueurs[0];
        await p.click(`[data-j="${j}"]`); const dep = await lire();
        verif(dep[1].joueurs.includes(j) && !dep[0].joueurs.includes(j), 'déplacement d\'un joueur impossible');
        await p.fill('[data-nom="0"]', 'Les Champions'); await attendre(100);
        verif((await lire())[0].nom === 'Les Champions', 'renommage impossible');
        if (n === 20) await capture(p, '05-equipes-20-joueurs');
        await p.close();
        return `auto ${auto} ; ${essais.join(' ; ')} ; mélange ${avant !== JSON.stringify(apres) ? 'fait' : 'identique (hasard)'}`;
      });
    }
    await ctx.close();
  }

  /* ================= PARTIES COMPLÈTES ================= */
  if (!arg('sans-parties')){
    const taches = [];
    for (const id of JEUX_TESTES) for (const n of TAILLES) taches.push({id, n});
    const files = Array.from({length:PARALLELES}, () => []);
    taches.forEach((t, i) => files[i % PARALLELES].push(t));
    const parties = [];
    await Promise.all(files.map(async file => {
      const ctx = await contexte();
      for (const {id, n} of file){
        const t = Date.now(), url = base + `famille/${id}/?nosw`;
        let r = {groupe:'Parties complètes', nom:`${id}, ${n} joueurs`, ok:false, detail:'', ms:0};
        try {
          const p = await ouvrir(ctx, url, journal);
          const eqs = await preparer(p, id, n, {cfg:COURT[id]});
          if (n === 8){ await p.evaluate(() => scrollTo(0, 0)); await capture(p, `10-${id}-presentation`) }
          await p.click('[data-a=go]');
          if (n === 8){ setTimeout(() => capture(p, `11-${id}-en-jeu`), 6500) }
          const j = await jouer(p, {maxMs:9 * 60e3});
          verif(j.fini, `partie non terminée après ${Math.round(j.ms / 1000)} s`);
          const f = await verifierFin(p);
          if (n === 8) await capture(p, `12-${id}-podium`);
          const err = erreursDe(url.split('?')[0]);
          verif(f.sommeOk, `scores ${f.scores} ≠ somme des points ${f.somme}`);
          verif(f.classementOk, 'classement mal trié');
          verif(f.nbMarches === Math.min(3, eqs.length), `${f.nbMarches} marches de podium pour ${eqs.length} équipes`);
          verif(f.hauteursOk, 'hauteur des marches incohérente');
          verif(f.boutonsOk, 'boutons de fin manquants');
          verif(!f.pointsAnormaux, f.pointsAnormaux + ' attributions de points anormales');
          verif(!err.length, err[0]);
          r.ok = true;
          r.detail = `${eqs.length} équipes (${eqs.map(e => e.joueurs.length).join('/')}), ${f.nbPoints} attributions de points, scores ${f.scores.join(' / ')}, ${Math.round(j.ms / 1000)} s, ${j.actions} actions`;
          await p.close();
        } catch (e){ r.detail = String(e.message).split('\n')[0] }
        r.ms = Date.now() - t; parties.push(r);
        console.log(`• Parties complètes — ${r.nom} … ${r.ok ? 'OK' : 'ÉCHEC'} (${r.detail})`);
      }
      await ctx.close();
    }));
    parties.sort((a, b) => a.nom.localeCompare(b.nom, 'fr', {numeric:true})).forEach(r => resultats.push(r));
  }

  /* ================= PENDANT LA PARTIE ================= */
  {
    const ctx = await contexte();
    const url = base + 'famille/grand-quiz/?nosw';
    let p;
    const chrono = () => p.evaluate(() => +(document.querySelector('#fxChrono b')?.textContent || NaN));
    await cas('Pendant la partie', 'Pause (Échap) : chrono arrêté, puis reprise', async () => {
      p = await ouvrir(ctx, url, journal);
      await preparer(p, 'grand-quiz', 5, {cfg:{tours:2, lecture:0, temps:30}});
      await p.click('[data-a=go]'); await attendre(800); await p.keyboard.press('Enter');
      await p.waitForSelector('#fxChrono b', {timeout:8000}); await attendre(1500);
      await p.keyboard.press('Escape'); await attendre(300);
      const enPause = await p.evaluate(() => document.body.classList.contains('fx-pause') && !!document.querySelector('.fx-fenetre'));
      const c1 = await chrono(); await capture(p, '20-pause'); await attendre(2600); const c2 = await chrono();
      await p.keyboard.press('Escape'); await attendre(2300);
      const c3 = await chrono(), repris = await p.evaluate(() => !document.body.classList.contains('fx-pause'));
      verif(enPause, 'la pause ne s\'affiche pas');
      verif(c1 === c2, `le chrono continue pendant la pause (${c1} → ${c2})`);
      verif(repris && c3 < c2, `pas de reprise (${c2} → ${c3})`);
      return `chrono ${c1} s figé pendant 2,6 s, puis ${c3} s après la reprise`;
    });
    await cas('Pendant la partie', 'Correction des scores par l\'organisateur (+50, puis annulation)', async () => {
      const s0 = (await p.evaluate(() => Famille.__etat().scores))[1];
      await p.keyboard.press('Escape'); await p.click('[data-p=corriger]');
      await p.click('[data-eq="1"][data-v="50"]'); const s1 = (await p.evaluate(() => Famille.__etat().scores))[1];
      await p.click('[data-eq="1"][data-v="25"]'); await p.click('[data-u="1"]'); const s2 = (await p.evaluate(() => Famille.__etat().scores))[1];
      await capture(p, '21-correction-scores');
      await p.click('.fx-fenetre [data-ok]'); await p.keyboard.press('Escape'); await attendre(300);
      verif(s1 === s0 + 50 && s2 === s0 + 50, `scores ${s0} → ${s1} → ${s2}`);
      return `équipe 2 : ${s0} → ${s1} (+50), +25 annulé → ${s2}`;
    });
    await cas('Pendant la partie', 'Sauvegarde : rechargement de la page puis reprise', async () => {
      await attendre(600);
      const avant = await p.evaluate(() => ({scores:Famille.__etat().scores, etat:Famille.__etat().etat}));
      await p.reload(); await attendre(600);
      const proposee = await p.$eval('.fx-reprise', r => r.textContent).catch(() => '');
      verif(/partie est en cours/.test(proposee), 'la reprise n\'est pas proposée');
      await capture(p, '22-reprise-proposee');
      await p.click('[data-a=reprendre]'); await attendre(1500);
      const apres = await p.evaluate(() => ({ecran:Famille.__etat().ecran, scores:Famille.__etat().scores, etat:Famille.__etat().etat}));
      verif(apres.ecran === 'jeu', 'la partie ne reprend pas');
      verif(JSON.stringify(apres.scores) === JSON.stringify(avant.scores), `scores perdus : ${avant.scores} → ${apres.scores}`);
      verif(JSON.stringify(apres.etat) === JSON.stringify(avant.etat), 'la partie ne reprend pas à la même question');
      return `scores ${apres.scores.join(' / ')} et question ${JSON.stringify(apres.etat.q)} retrouvés`;
    });
    await cas('Pendant la partie', 'Terminer, puis Rejouer (scores remis à zéro) et boutons de retour', async () => {
      await p.keyboard.press('Escape'); await p.click('[data-p=finir]'); await p.click('.fx-fenetre [data-r="1"]');
      await p.waitForSelector('.fx-podium', {timeout:5000});
      await p.click('[data-a=rejouer]'); await p.waitForSelector('[data-a=go]');
      await p.click('[data-a=go]'); await attendre(800);
      const sc = await p.evaluate(() => Famille.__etat().scores);
      verif(sc.every(s => s === 0), 'scores non remis à zéro : ' + sc);
      await p.evaluate(() => Famille.finPartie()); await attendre(500);
      await p.click('.fx-fin [data-nav=page2]'); await p.waitForURL(/\/famille\/$/);
      await p.goBack(); await attendre(500);
      await p.goto(url); await p.evaluate(() => localStorage.removeItem('famille-partie-grand-quiz'));
      await preparer(p, 'grand-quiz', 3, {cfg:{tours:1, lecture:0}}); await p.click('[data-a=go]'); await attendre(800);
      await p.evaluate(() => Famille.finPartie()); await attendre(400);
      await p.click('.fx-fin [data-nav=accueil]'); await p.waitForURL(/\/jeux\/$/);
      await p.close();
      return 'podium, Rejouer → 0 / 0, « Jeux en famille » → famille/, « Accueil principal » → jeux/';
    });
    await ctx.close();
  }

  /* ================= LANGUES ================= */
  {
    const ctx = await contexte();
    const tamoul = /[\u0B80-\u0BFF]/;
    for (const id of ['grand-quiz', 'devine-moi', 'oeil-de-lynx']) for (const langue of ['fr', 'bi']){
      await cas('Langues', `${id} : ${langue === 'fr' ? 'Français uniquement (aucun tamoul affiché)' : 'Bilingue (tamoul présent, boutons en français)'}`, async () => {
        const url = base + `famille/${id}/?nosw`;
        const p = await ouvrir(ctx, url, journal);
        await preparer(p, id, 4, {cfg:{...COURT[id], ...(id === 'grand-quiz' ? {tours:3} : {}), langue}});
        await p.click('[data-a=go]');
        let vu = 0, boutonsTa = 0, echantillons = 0;
        for (let k = 0; k < 10; k++){
          await jouer(p, {maxMs:1000});
          const s = await p.evaluate(() => ({ecran:Famille.__etat().ecran, texte:document.body.innerText, boutons:[...document.querySelectorAll('#fxBas button, .fx-barre button, .fx-fenetre button')].map(b => b.textContent).join(' ')}));
          if (s.ecran !== 'jeu') break;
          echantillons++; if (tamoul.test(s.texte)) vu++; if (tamoul.test(s.boutons)) boutonsTa++;
        }
        if (langue === 'bi') await capture(p, `30-${id}-bilingue`);
        await p.close();
        verif(echantillons >= 3, 'trop peu d\'écrans observés');
        if (langue === 'fr') verif(vu === 0, `tamoul affiché sur ${vu} écrans sur ${echantillons}`);
        else verif(vu > 0, 'aucun tamoul affiché en mode bilingue');
        verif(boutonsTa === 0, 'tamoul dans les boutons ou menus');
        return `${echantillons} écrans observés, tamoul visible sur ${vu}`;
      });
    }
    await ctx.close();
  }

  /* ================= CONTENUS SECRETS ================= */
  {
    const ctx = await contexte();
    await cas('Contenus', 'Devine-moi : « Cacher le mot » fait disparaître le mot de l\'écran', async () => {
      const p = await ouvrir(ctx, base + 'famille/devine-moi/?nosw', journal);
      await preparer(p, 'devine-moi', 4, {cfg:{langue:'bi', manches:['mime']}});
      await p.click('[data-a=go]'); await attendre(800); await p.keyboard.press('Enter'); await attendre(500);
      await p.keyboard.press('Enter'); await p.waitForSelector('.dm-mot');
      const mot = await p.evaluate(() => ({fr:document.querySelector('.dm-mot .fr').textContent, ta:document.querySelector('.dm-mot .ta')?.textContent || ''}));
      await capture(p, '31-devine-mot-visible');
      await p.keyboard.press('Enter'); await attendre(400);
      const html = await p.content();
      await capture(p, '32-devine-mot-cache');
      verif(!html.includes(mot.fr) && (!mot.ta || !html.includes(mot.ta)), `le mot « ${mot.fr} » est encore dans la page`);
      await p.close();
      return `« ${mot.fr} » / « ${mot.ta} » absent de la page après « Cacher »`;
    });
    await cas('Contenus', 'Blind Test : « Cacher le titre » (fredonnement) fait disparaître le titre', async () => {
      const p = await ouvrir(ctx, base + 'famille/blind-test/?nosw', journal);
      await preparer(p, 'blind-test', 4, {cfg:{manches:['fredonne'], questions:3}});
      await p.click('[data-a=go]'); await attendre(800); await p.keyboard.press('Enter'); await attendre(500);
      await p.keyboard.press('Enter'); await p.waitForSelector('.bt-nom');
      const titre = await p.textContent('.bt-nom');
      await p.keyboard.press('Enter'); await attendre(400);
      verif(!(await p.content()).includes(titre), `le titre « ${titre} » est encore dans la page`);
      await p.close();
      return `« ${titre} » absent de la page après « Cacher »`;
    });
    await cas('Contenus', 'Blind Test : « Mes extraits » (fichier ajouté, gardé après rechargement)', async () => {
      const wav = path.join(require('os').tmpdir(), 'Artiste Essai - Chanson test.wav'); wavTest(wav);
      const p = await ouvrir(ctx, base + 'famille/blind-test/?nosw', journal);
      await p.evaluate(() => { localStorage.clear(); return new Promise(r => { const q = indexedDB.deleteDatabase('famille-blind-test'); q.onsuccess = q.onerror = q.onblocked = r }) });
      await p.reload();
      await p.click('text=Mes extraits'); await p.setInputFiles('.fx-fenetre input[type=file]', wav); await attendre(900);
      const lignes = () => p.$$eval('.bt-table tr[data-id]', rs => rs.map(r => [...r.querySelectorAll('input, select')].map(i => i.value).join(' / ')));
      const l1 = await lignes();
      await capture(p, '33-blind-test-mes-extraits');
      await p.reload(); await p.click('text=Mes extraits'); await attendre(700);
      const l2 = (await lignes()).length;
      await p.close();
      verif(l1.length === 1 && /Chanson test/.test(l1[0]) && /Artiste Essai/.test(l1[0]), 'extrait non ajouté : ' + l1.join(' | '));
      verif(l2 === 1, 'extrait perdu après rechargement');
      return l1[0].slice(0, 80);
    });
    await cas('Contenus', 'Banques de contenus chargées', async () => {
      const p = await ouvrir(ctx, base + 'famille/devine-moi/?nosw', journal);
      const dm = await p.evaluate(() => ({mots:(window.DEVINE_MOTS || '').trim().split('\n').length, interdits:(window.DEVINE_INTERDITS || '').trim().split('\n').length}));
      await p.goto(base + 'famille/logo-mystere/?nosw'); const lm = await p.evaluate(() => (window.LOGOS || []).filter(l => l.id && l.nom && l.d).length);
      await p.goto(base + 'famille/grand-quiz/?nosw'); const gq = await p.evaluate(() => (window.QUIZ_TEXTE || '').split('\n').filter(l => /^[1-4]\s*\|/.test(l)).length);
      await p.goto(base + 'famille/blind-test/?nosw'); const bt = await p.evaluate(() => ({m:(window.BT_MELODIES || '').trim().split('\n').length, t:(window.BT_TITRES || '').trim().split('\n').length}));
      await p.close();
      return `logos ${lm}, questions ${gq}, mots ${dm.mots}, listes de mots interdits ${dm.interdits}, mélodies ${bt.m}, titres à fredonner ${bt.t}`;
    });
    await ctx.close();
  }

  /* ================= ÉCRANS ================= */
  {
    const tailles = [[1920, 1080, 'TV Full HD'], [1280, 720, 'TV HD / ordinateur'], [1024, 768, 'tablette paysage'], [768, 1024, 'tablette portrait'], [390, 844, 'téléphone portrait'], [844, 390, 'téléphone paysage']];
    for (const id of JEUX){
      await cas('Écrans', `${id} : 6 tailles d'écran (rien ne déborde, boutons visibles)`, async () => {
        const ctx = await contexte({viewport:{width:1280, height:720}});
        const p = await ouvrir(ctx, base + `famille/${id}/?nosw`, journal);
        await preparer(p, id, 8, {cfg:COURT[id]});
        await p.click('[data-a=go]'); await attendre(800); await p.keyboard.press('Enter'); await attendre(1800);
        const pb = [], defile = [];
        for (const [w, h, nom] of tailles){
          await p.setViewportSize({width:w, height:h}); await attendre(500);
          const m = await p.evaluate(() => {
            const W = innerWidth, H = innerHeight, dans = el => { const r = el.getBoundingClientRect(); return r.width && r.left >= -1 && r.right <= W + 1 && r.top >= -1 && r.bottom <= H + 1 };
            const boutons = [...document.querySelectorAll('#fxBas button, #fxBuzz:not([hidden]) button')].filter(b => b.offsetParent);
            const sc = document.querySelector('.fx-scene');
            return {deborde:document.documentElement.scrollWidth > W + 1, horsEcran:boutons.filter(b => !dans(b)).map(b => b.textContent.trim().slice(0, 20)), scores:[...document.querySelectorAll('.fx-scores > *')].every(dans), ecran:Famille.__etat().ecran,
              defile:sc ? Math.max(0, sc.scrollHeight - sc.clientHeight) : 0};
          });
          if (m.ecran !== 'jeu') continue;
          if (m.defile > 4) defile.push(`${w}×${h} : ${m.defile} px à faire défiler`);
          if (m.deborde) pb.push(`${nom} : défilement horizontal`);
          if (m.horsEcran.length) pb.push(`${nom} : bouton hors écran (${m.horsEcran.join(', ')})`);
          if (!m.scores) pb.push(`${nom} : scores hors écran`);
          if ((id === 'grand-quiz' && (w === 390 || w === 1920)) || (id === 'devine-moi' && w === 844) || (id === 'oeil-de-lynx' && w === 768)) await capture(p, `40-${id}-${w}x${h}`);
        }
        await ctx.close();
        verif(!pb.length, pb.join(' ; '));
        return tailles.map(t => t[0] + '×' + t[1]).join(', ') + (defile.length ? ` ; zone de jeu à faire défiler (premier écran du jeu) : ${defile.join(', ')}` : ' ; tout tient sans défiler');
      });
    }
  }

  /* ================= HORS LIGNE ================= */
  {
    const ctx = await nav.newContext({viewport:{width:1280, height:720}}); await require('../../tests/lib/acces').session(ctx); await sansTel(ctx);
    await cas('Hors ligne', 'Après une première visite, la Page 2 et les 5 jeux s\'ouvrent sans réseau', async () => {
      const p = await ouvrir(ctx, base + 'famille/', journal);
      await p.waitForSelector('#horsligne.ok', {timeout:30000});
      const texte = await p.textContent('#horsligne');
      await ctx.setOffline(true);
      const vus = [];
      for (const id of ['', ...JEUX]){
        await p.goto(base + 'famille/' + (id ? id + '/' : ''));
        await attendre(400);
        const ok = await p.evaluate(id => id ? (!!window.Famille && !!document.querySelector('[data-a=nouvelle]')) : document.querySelectorAll('.carte').length === 5, id);
        verif(ok, `${id || 'page 2'} ne s'ouvre pas hors ligne`);
        vus.push(id || 'page 2');
      }
      await p.goto(base + 'famille/grand-quiz/');
      await preparer(p, 'grand-quiz', 4, {cfg:{tours:1, lecture:0}});
      await p.click('[data-a=go]'); const j = await jouer(p, {maxMs:4 * 60e3});
      verif(j.fini, 'partie hors ligne non terminée');
      const police = await p.evaluate(() => document.fonts.check('800 24px "Baloo Thambi 2"') && [...document.fonts].some(f => f.family.includes('Baloo') && f.status === 'loaded'));
      verif(police, 'police non chargée hors ligne');
      await ctx.setOffline(false);
      await p.close();
      return `${texte.trim()} — ouverts sans réseau : ${vus.join(', ')} ; partie complète du Grand Quiz jouée hors ligne ; police locale chargée`;
    });
    await ctx.close();
  }

  await cas('Hors ligne', 'Aucune requête vers un autre site pendant tous les tests', async () => {
    const ext = [...new Set(journal.externes)];
    verif(!ext.length, ext.slice(0, 3).join(', '));
    return 'aucune';
  });
  await cas('Affichage', 'Animations réduites : réglage appliqué', async () => {
    const ctx = await contexte(); const p = await ouvrir(ctx, base + 'famille/oeil-de-lynx/?nosw', journal);
    await p.evaluate(() => localStorage.setItem('famille-prefs', JSON.stringify({volume:.8, muet:false, lite:true}))); await p.reload();
    const lite = await p.evaluate(() => document.documentElement.classList.contains('fx-lite'));
    await p.goto(base + 'famille/?nosw'); const lite2 = await p.evaluate(() => document.documentElement.classList.contains('fx-lite'));
    await ctx.close();
    verif(lite && lite2, 'classe fx-lite absente');
    return 'jeu et page 2 en animations réduites';
  });

  await nav.close(); srv.close();

  /* ================= RAPPORT ================= */
  const ok = resultats.filter(r => r.ok).length, ko = resultats.length - ok;
  const groupes = [...new Set(resultats.map(r => r.groupe))];
  const md = [
    '# Rapport des tests automatisés : Page 2 « Jeux en famille »', '',
    `Généré le ${new Date().toLocaleString('fr-FR', {timeZone:'Europe/Paris'})} (heure de Paris) par \`node famille/tests/run.js\`, durée ${Math.round((Date.now() - debut) / 60000)} min.`, '',
    '> **Nature des tests : simulation automatisée.** Chromium sans écran (Playwright) piloté par un script qui joue le rôle de l\'organisateur',
    '> (touches, clics, réponses au hasard). Aucun test n\'a été fait sur une vraie télévision, un vrai téléphone ou une vraie tablette :',
    '> les tailles d\'écran sont simulées, le son n\'est pas écouté. Voir la grille de recette réelle dans famille/README.md.', '',
    `**Bilan : ${ok} réussis, ${ko} en échec, sur ${resultats.length}.**`, '',
    ...groupes.flatMap(g => ['## ' + g, '', '| Test | Résultat | Détail | Durée |', '|---|---|---|---|',
      ...resultats.filter(r => r.groupe === g).map(r => `| ${r.nom} | ${r.ok ? '✅ réussi' : '❌ échec'} | ${String(r.detail).replace(/\|/g, '/')} | ${(r.ms / 1000).toFixed(1)} s |`), '']),
    journal.erreurs.length ? ['## Erreurs JavaScript relevées', '', ...[...new Set(journal.erreurs)].slice(0, 30).map(e => '- ' + e), ''].join('\n') : '## Erreurs JavaScript relevées\n\nAucune.\n',
    '## Captures', '', 'Dans famille/tests/captures/ (prises pendant ces simulations).', '',
  ].join('\n');
  fs.writeFileSync(path.join(__dirname, 'RAPPORT.md'), md);
  fs.writeFileSync(path.join(__dirname, 'resultats.json'), JSON.stringify({date:new Date().toISOString(), ok, ko, resultats, erreurs:journal.erreurs, externes:journal.externes}, null, 1));
  console.log(`\n${ok} réussis, ${ko} en échec. Rapport : famille/tests/RAPPORT.md`);
  process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2) });

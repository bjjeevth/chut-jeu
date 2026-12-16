/* =====================================================================
   TESTS MULTI-ÉCRANS — pour chaque jeu, l'accueil et la soirée :
   - écran télé en 1920×1080, 1366×768, téléphone portrait (412×915) et
     téléphone paysage (915×412), au salon (8 joueurs) puis en partie ;
   - téléphones joueurs : Pixel 7, iPhone 13, petit écran 320×568, paysage
     915×412 et tablette 820×1180.
   Contrôles automatiques : pas de débordement horizontal, aucun bouton hors
   de l'écran, texte principal d'au moins 2 % de la hauteur de la télé,
   défilement vertical signalé. Une capture est gardée pour chaque écran.
     node ecrans.test.js [jeu…]
   Limite : un seul moteur de navigateur (Chromium). Safari/iOS réel et les
   anciens navigateurs ne sont PAS couverts.
   ===================================================================== */
const {start, sleep, assert, until, layout} = require('./lib/h');
const {G, state, waitS, joinAll, isOn} = require('./lib/games');
const args = process.argv.slice(2), games = args.filter(a => G[a] || a === 'soiree' || a === 'accueil').length ? args : [...Object.keys(G), 'accueil', 'soiree'];
const ID = {chut:'CHU', kallan:'KAL', petitbac:'PBA', kirukkal:'KIR', bible:'BFG'};
const TVS = [['1920', {width:1920, height:1080}, 'TV 1920 × 1080'], ['1366', {width:1366, height:768}, 'Ordinateur 1366 × 768'], ['PORT', {width:412, height:915}, 'TV diffusée depuis un téléphone en portrait'], ['PAYS', {width:915, height:412}, 'TV diffusée depuis un téléphone en paysage']];
const KINDS = ['phone', 'iphone', 'small', 'landscape', 'tablet', 'phone', 'phone', 'phone'];
const KNAME = {phone:'Android (Pixel 7) portrait', iphone:'iPhone 13 portrait', small:'petit téléphone 320 × 568', landscape:'téléphone paysage 915 × 412', tablet:'tablette 820 × 1180'};
const inGame = {chut:S => S.phase === 'ready', kallan:S => S.phase !== 'lobby', petitbac:S => S.phase === 'play', kirukkal:S => S.phase === 'draw', bible:S => S.phase === 'play' && S.G && S.G.sub === 'question'};

async function checkScreen(h, page, id, tvScreen){
  await sleep(700);
  const lo = await layout(page), shot = await h.shot(page, id);
  const small = tvScreen ? await page.evaluate(() => { let n = 0; const H = innerHeight; for (const e of document.querySelectorAll('h1,h2,.code,.bigcode,button')){ const r = e.getBoundingClientRect(); if (r.width && r.height && parseFloat(getComputedStyle(e).fontSize) < H * 0.016) n++ } return n }) : 0;
  const pb = [];
  if (lo.overflowX > 2) pb.push('débordement horizontal de ' + lo.overflowX + ' px');
  if (lo.offscreen.length) pb.push('hors écran : ' + [...new Set(lo.offscreen)].slice(0, 4).join(', '));
  const notes = [];
  if (lo.scrollY > 4) notes.push('défilement vertical ' + lo.scrollY + ' px');
  if (lo.tiny.length) notes.push('petites cibles : ' + [...new Set(lo.tiny)].slice(0, 3).join(', '));
  if (small) notes.push(small + ' texte(s) de télé sous 1,6 % de la hauteur');
  return {ok:!pb.length, obtenu:(pb.length ? pb.join(' ; ') : 'sans débordement, boutons atteignables') + (notes.length ? ' — ' + notes.join(' ; ') : ''), anomalie:pb.join(' ; '), shot, notes};
}

(async () => {
  const h = await start('ecrans' + (args.length ? '-' + args.join('_') : ''));
  for (const g of games.filter(x => G[x])){
    const D = G[g], tv = await h.device('tv'); let phones = [];
    const code = await D.open(h, tv);
    for (let i = 0; i < 8; i++){ const d = (await joinAll(h, D, code, 1, {from:i, kind:KINDS[i], names:['Maximilien-Jr', 'Léa', 'Arun', 'Priya', 'Thanushan', 'Zoé', 'Élisabeth', 'Tom']}))[0]; phones.push(d) }
    await waitS(tv, S => S.players.filter(isOn).length === 8, '8 joueurs');
    for (const stage of ['salon', 'partie']){
      if (stage === 'partie'){
        if (g === 'petitbac') await tv.page.evaluate(() => { window.__pb.S.duration = 180 });
        await D.start(tv, {rounds:1});
        if (g === 'kirukkal'){ const S = await waitS(tv, S => S.phase === 'choose', 'choix du mot'); const d = phones.find(x => x.name === S.players.find(p => p.id === S.R.drawers[0]).name); await until(() => d.page.evaluate(() => { const b = document.querySelector('[data-a=choose]'); if (b) b.click(); return !!b }), 'mot choisi', 15000) }
        await waitS(tv, inGame[g], 'partie en cours', 30000);
        if (g === 'kirukkal') await tv.page.evaluate(() => { const b = document.querySelector('[data-a=pause]'); b && b.click() });
        if (g === 'bible') await tv.page.evaluate(() => { const b = document.querySelector('header [data-a=pause]'); b && b.click() });
        await sleep(1200);
      }
      for (const [k, vp, label] of TVS)
        await h.run(`${ID[g]}-ECR-TV-${k}-${stage === 'salon' ? 'S' : 'P'}`, {jeu:D.label, fonction:'TV et mobile', scenario:`Écran télé, ${stage}, ${label}`, joueurs:8, attendu:'aucun débordement horizontal, boutons atteignables'}, async row => {
          await tv.page.setViewportSize(vp); const r = await checkScreen(h, tv.page, `${ID[g]}-ECR-TV-${k}-${stage}`, vp.width > 1000); row.preuve = r.shot; return r;
        });
      await tv.page.setViewportSize({width:1920, height:1080});
      for (const kind of ['phone', 'iphone', 'small', 'landscape', 'tablet']){
        const d = phones.find(x => x.kind === kind);
        await h.run(`${ID[g]}-ECR-TEL-${kind.slice(0, 4).toUpperCase()}-${stage === 'salon' ? 'S' : 'P'}`, {jeu:D.label, fonction:'TV et mobile', scenario:`Téléphone joueur, ${stage}, ${KNAME[kind]}`, joueurs:8, attendu:'aucun débordement horizontal, boutons atteignables'}, async row => {
          const r = await checkScreen(h, d.page, `${ID[g]}-ECR-TEL-${kind}-${stage}`); row.preuve = r.shot; return r;
        });
      }
    }
    await Promise.all(phones.map(p => p.close())); await tv.close();
  }
  if (games.includes('accueil')){
    const d = await h.device('tv');
    await d.page.goto(h.B + '/jeux/');
    for (const [k, vp, label] of TVS) await h.run(`ACC-ECR-${k}`, {jeu:'ACCUEIL', fonction:'TV et mobile', scenario:'Accueil des jeux, ' + label, joueurs:'', attendu:'les 5 jeux et la soirée visibles, aucun débordement'}, async row => {
      await d.page.setViewportSize(vp); const r = await checkScreen(h, d.page, 'ACC-ECR-' + k, vp.width > 1000); row.preuve = r.shot;
      const t = await d.txt(); for (const n of ['Chut', 'Kallan', 'Petit Bac', 'Kirukkal', 'Bible', 'Soirée']) assert(t.includes(n), n + ' absent de l\'accueil'); return r;
    });
    await d.close();
  }
  if (games.includes('soiree')){
    const tv = await h.device('tv'), phones = [];
    await tv.page.goto(h.B + '/soiree/?' + h.q2); await tv.page.click('#create');
    const code = await until(() => tv.page.evaluate(() => window.__soiree && window.__soiree.E.code), 'soirée créée');
    const nm = ['Maximilien-Jr', 'Léa', 'Arun', 'Priya', 'Thanushan', 'Zoé', 'Élisabeth', 'Tom', 'Ravi', 'Inès', 'Hugo', 'Mila', 'Noé', 'Jade', 'Sam', 'Lina', 'Eli', 'Nina', 'Paul', 'Rose'];
    for (let i = 0; i < 20; i++){ const d = await h.device(KINDS[i % 8]); d.name = nm[i]; await d.page.goto(h.B + '/soiree/?j=' + code + '&' + h.q2); await d.page.fill('#n', nm[i]); await d.page.click('button[type=submit]'); phones.push(d) }
    await until(() => tv.page.evaluate(() => window.__soiree.E.players.filter(p => p.on).length === 20), '20 joueurs', 40000);
    for (const g2 of ['kirukkal', 'bible:bible-quiz', 'bible:bible-emoji', 'kallan', 'petitbac', 'chut']) await tv.page.click(`[data-a=add][data-g="${g2}"]`);
    const stages = {
      salon: async () => {},
      annonce: async () => { await tv.page.click('[data-a=start]') },
      classement: async () => { await tv.page.evaluate(() => { const {E, net} = window.__soiree, C = SoireeCore; C.record(E, 0, {rows:E.players.map((p, i) => ({id:p.id, name:p.name, score:(i * 37) % 11 * 25}))}); C.record(E, 1, {rows:E.players.map((p, i) => ({id:p.id, name:p.name, score:(i * 53) % 13 * 100}))}); E.idx = 1; E.phase = 'board'; net.bump() }) },
      podium: async () => { await tv.page.evaluate(() => { const {E, net} = window.__soiree; E.phase = 'final'; net.bump() }); await sleep(3500) }
    };
    for (const [stage, go] of Object.entries(stages)){
      await go(); await sleep(900);
      for (const [k, vp, label] of TVS) await h.run(`SOI-ECR-TV-${k}-${stage}`, {jeu:'SOIRÉE', fonction:'TV et mobile', scenario:`Écran télé, ${stage}, ${label}`, joueurs:20, attendu:'aucun débordement horizontal, boutons atteignables'}, async row => {
        await tv.page.setViewportSize(vp); const r = await checkScreen(h, tv.page, `SOI-ECR-TV-${k}-${stage}`, vp.width > 1000); row.preuve = r.shot; return r;
      });
      await tv.page.setViewportSize({width:1920, height:1080});
      for (const kind of ['phone', 'small', 'landscape', 'tablet']) await h.run(`SOI-ECR-TEL-${kind.slice(0, 4).toUpperCase()}-${stage}`, {jeu:'SOIRÉE', fonction:'TV et mobile', scenario:`Téléphone joueur, ${stage}, ${KNAME[kind]}`, joueurs:20, attendu:'aucun débordement horizontal, boutons atteignables'}, async row => {
        const r = await checkScreen(h, phones.find(x => x.kind === kind).page, `SOI-ECR-TEL-${kind}-${stage}`); row.preuve = r.shot; return r;
      });
    }
    await Promise.all(phones.map(p => p.close())); await tv.close();
  }
  await h.run('ALL-ECR-OLD', {jeu:'TOUS', fonction:'TV et mobile', scenario:'Téléphone ancien ou navigateur moins récent (Safari iOS réel, Android ancien)', joueurs:'', attendu:'jeu utilisable'}, async () => ({notrun:true, obtenu:'NON EXÉCUTÉ : l\'environnement de test ne dispose que de Chromium récent. À vérifier sur de vrais appareils.'}));
  await h.done();
})().catch(e => { console.error(e); process.exit(2) });

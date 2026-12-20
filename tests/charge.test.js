/* =====================================================================
   TESTS DE CHARGE — une partie complète de chaque jeu avec 2, 5, 10, 20 et 30
   téléphones simulés (contextes Chromium séparés, deux relais MQTT locaux),
   puis un 31e téléphone pour vérifier la limite annoncée.
     node charge.test.js [jeu…] [N=2,5,10]
   Exemple : node charge.test.js kallan N=20,30
   ===================================================================== */
const {start, sleep, assert, until} = require('./lib/h');
const {G, state, waitS, joinAll, isOn} = require('./lib/games');
const args = process.argv.slice(2), sizes = (args.find(a => a.startsWith('N=')) || 'N=2,5,10,20,30').slice(2).split(',').map(Number);
const games = args.filter(a => G[a]).length ? args.filter(a => G[a]) : Object.keys(G);
const ID = {chut:'CHU', kallan:'KAL', petitbac:'PBA', kirukkal:'KIR', bible:'BFG'};

(async () => {
  const h = await start('charge' + (args.length ? '-' + args.join('_').replace(/[^\w]/g, '') : ''));
  for (const g of games) for (const n of sizes){
    const D = G[g], id = `${ID[g]}-CH-${String(n).padStart(2, '0')}`;
    if (n < D.min){ await h.run(id, {jeu:D.label, fonction:'Charge', scenario:'Partie complète', joueurs:n, attendu:`au moins ${D.min} joueurs exigés par la règle`}, async () => ({skip:true, obtenu:'non applicable : ' + D.label + ' se joue à ' + D.min + ' joueurs minimum'})); continue }
    await h.run(id, {jeu:D.label, fonction:'Charge', scenario:`Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon`, joueurs:n,
      attendu:`${n} joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript`}, async row => {
      const tv = await h.device('tv'), err0 = h.errors.length, m0 = h.relays[0].msgs, b0 = h.relays[0].bytes, o0 = h.relays[0].sortie();
      let phones = [];
      try {
        const code = await D.open(h, tv);
        assert(/^[A-Z]{4}$/.test(code), 'code de salle invalide : ' + code);
        assert(await tv.page.locator('svg').count() > 0, 'QR code absent');
        const half = Math.ceil(n / 2), t0 = Date.now();
        phones = await joinAll(h, D, code, half, {gap:100});                              // arrivée progressive
        if (n > half) phones = phones.concat(await joinAll(h, D, code, n - half, {from:half, burst:8}));   // arrivée groupée
        let S = await waitS(tv, S => S.players.filter(isOn).length === n, n + ' joueurs connectés sur la télé', 45000);
        const tJoin = Date.now() - t0;
        assert(S.players.length === n && new Set(S.players.map(p => p.name)).size === n, 'doublon ou joueur manquant : ' + S.players.length);
        const proof = await h.shot(tv.page, `${id}-salon`); row.preuve = proof;
        await D.start(tv, {rounds:1});
        const r = await D.play(h, tv, phones, {ms:120000 + n * 40000});
        S = r.S;
        assert(D.end(S), 'partie non terminée : ' + S.phase);
        assert(S.players.length === n, 'joueurs perdus en cours de partie : ' + S.players.length + '/' + n);
        const sc = S.players.map(D.score);
        assert(sc.every(v => Number.isFinite(v) && v >= 0), 'score invalide : ' + JSON.stringify(sc));
        const tvTxt = await tv.txt(); assert(!/undefined|NaN/.test(tvTxt), '« undefined » ou « NaN » affiché sur la télé');
        await h.shot(tv.page, `${id}-fin`);
        await D.again(tv);
        const errs = h.errors.slice(err0); assert(!errs.length, 'erreur JavaScript : ' + errs[0]);
        const extra = g === 'chut' ? `niveau 1 ${r.lv1 === 'levelWon' || r.lv1 === 'won' ? 'réussi' : r.lv1}, fin « ${S.phase} » au niveau ${S.level}` : g === 'kirukkal' ? `${r.rounds} dessins` : g === 'bible' ? `${r.questions} questions` : g === 'kallan' ? `gagnant : ${S.winner}` : `lettre ${S.letter}`;
        return `${n}/${n} connectés en ${(tJoin / 1000).toFixed(1)} s ; partie terminée (${extra}) ; scores max ${Math.max(...sc)} ; ${h.relays[0].msgs - m0} messages, ${Math.round((h.relays[0].bytes - b0) / 1024)} Ko reçus par le relais 1, ${Math.round((h.relays[0].sortie() - o0) / 1024)} Ko envoyés par le relais 1`;
      } finally { await Promise.all(phones.map(p => p.close())); await tv.close() }
    });
  }
  /* Limite : le 31e téléphone est refusé proprement, le salon de 30 n'est pas perturbé. */
  if (sizes.includes(30)) for (const g of games){
    const D = G[g];
    await h.run(`${ID[g]}-CH-31`, {jeu:D.label, fonction:'Capacité', scenario:'31e téléphone dans un salon de 30', joueurs:31, attendu:'30 joueurs gardés, le 31e reçoit un message clair « partie pleine »'}, async () => {
      const tv = await h.device('tv'); let phones = [];
      try {
        const code = await D.open(h, tv);
        phones = await joinAll(h, D, code, 30, {burst:10});
        await waitS(tv, S => S.players.length === 30, '30 joueurs', 60000);
        const x = (await joinAll(h, D, code, 1, {from:30}))[0]; phones.push(x);
        const msg = await until(async () => { const t = await x.txt(); return /pleine|complète|maximum/i.test(t) ? t.replace(/\s+/g, ' ').match(/[^.!]*(pleine|complète|maximum)[^.!]*/i)[0].trim() : null }, 'message de refus', 15000);
        const S = await state(tv); assert(S.players.length === 30, 'le salon a changé : ' + S.players.length);
        return '31e refusé : « ' + msg.slice(0, 80) + ' » ; 30 joueurs intacts';
      } finally { await Promise.all(phones.map(p => p.close())); await tv.close() }
    });
  }
  await h.done();
})().catch(e => { console.error(e); process.exit(2) });

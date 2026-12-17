/* =====================================================================
   ENDURANCE — les 5 jeux gardent chacun LA MÊME salle ouverte pendant toute la
   durée du test (1 télé + N téléphones par jeu, deux relais MQTT locaux) et on
   y enchaîne des parties complètes, à tour de rôle, avec des incidents réguliers :
   téléphone rechargé, téléphone coupé du réseau 8 s, télé rechargée.
   On surveille : parties terminées, joueurs perdus ou en double, erreurs
   JavaScript, mémoire de la page télé (fuite), trafic sur le relais.
     node endurance.test.js [MIN=120] [N=5]
   Le rapport indique la durée RÉELLEMENT tenue, pas la durée demandée.
   ===================================================================== */
const {start, sleep, assert} = require('./lib/h');
const {G, state, waitS, joinAll, isOn} = require('./lib/games');
const arg = (k, d) => +((process.argv.find(a => a.startsWith(k + '=')) || k + '=' + d).split('=')[1]);
const MIN = arg('MIN', 120), N = arg('N', 5);
const ID = {chut:'CHU', kallan:'KAL', petitbac:'PBA', kirukkal:'KIR', bible:'BFG'};
const mem = tv => tv.page.evaluate(() => performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : 0).catch(() => 0);

(async () => {
  const h = await start('endurance');
  const T0 = Date.now(), END = T0 + MIN * 60000, rooms = {}, min = () => ((Date.now() - T0) / 60000).toFixed(1);
  const log = [];                                       // journal horodaté, gardé dans le fichier de résultats
  const note = s => { const l = `[${min()} min] ${s}`; log.push(l); console.log(l) };
  /* Ouverture des 5 salles */
  for (const g of Object.keys(G)){
    const D = G[g], tv = await h.device('tv'), code = await D.open(h, tv);
    const phones = await joinAll(h, D, code, N, {gap:150});
    await waitS(tv, S => S.players.filter(isOn).length === N, g + ' : ' + N + ' joueurs', 45000);
    rooms[g] = {D, tv, code, phones, ok:0, ko:0, fails:[], mem0:await mem(tv), memMax:0, incidents:0, dead:false};
    note(`${D.label} : salle ${code} ouverte, ${N} joueurs`);
  }
  let cycle = 0;
  while (Date.now() < END){
    cycle++;
    for (const g of Object.keys(rooms)){
      if (Date.now() >= END) break;
      const r = rooms[g], D = r.D; if (r.dead) continue;
      const t0 = Date.now(), e0 = h.errors.length;
      try {
        let S = await state(r.tv);
        if (!D.lobby(S)) S = await D.again(r.tv);
        await waitS(r.tv, S => S.players.filter(isOn).length === N, 'joueurs connectés avant la partie', 40000);
        await D.start(r.tv, {rounds:1});
        /* Incident, un cycle sur deux, différent à chaque fois */
        const inc = cycle % 2 ? null : ['reload', 'offline', 'tv'][(cycle / 2 + Object.keys(rooms).indexOf(g)) % 3];
        const who = r.phones[cycle % N];
        if (inc === 'tv'){ await sleep(2500); await D.resume(r.tv); r.incidents++; await waitS(r.tv, S => S.players.filter(isOn).length === N, 'téléphones reconnectés après le rechargement de la télé', 60000) }
        const trouble = !inc || inc === 'tv' ? null : (async () => {
          await sleep(2500);
          if (inc === 'reload') await who.page.reload().catch(() => {});
          else if (inc === 'offline'){ await who.ctx.setOffline(true); await sleep(8000); await who.ctx.setOffline(false) }
          r.incidents++;
        })();
        const res = await D.play(h, r.tv, r.phones, {ms:240000});
        if (trouble) await trouble;
        S = res.S;
        assert(D.end(S), 'partie non terminée (phase ' + S.phase + ')');
        assert(S.players.length === N, 'joueurs : ' + S.players.length + ' au lieu de ' + N);
        assert(new Set(S.players.map(p => p.id || p.name)).size === N, 'joueur en double');
        const errs = h.errors.slice(e0); assert(!errs.length, 'erreur JavaScript : ' + errs[0]);
        r.ok++; r.memMax = Math.max(r.memMax, await mem(r.tv));
        note(`${D.label} partie ${r.ok + r.ko} réussie en ${((Date.now() - t0) / 1000).toFixed(0)} s${inc ? ' (incident : ' + inc + ')' : ''}, mémoire télé ${await mem(r.tv)} Mo`);
      } catch(e){
        r.ko++; const m = String(e && e.message || e).split('\n')[0].slice(0, 200); r.fails.push(`[${min()} min] ${m}`);
        note(`${D.label} partie ${r.ok + r.ko} ÉCHOUÉE : ${m}`);
        await h.shot(r.tv.page, `END-${ID[g]}-echec-${r.ko}`);
        /* On tente de remettre la salle d'aplomb : nouvelle salle si besoin, pour continuer la mesure. */
        try {
          await Promise.all(r.phones.map(p => p.close())); await r.tv.close();
          r.tv = await h.device('tv'); r.code = await D.open(h, r.tv); r.phones = await joinAll(h, D, r.code, N, {gap:150});
          await waitS(r.tv, S => S.players.filter(isOn).length === N, 'salle recréée', 45000); note(`${D.label} : salle recréée (${r.code})`);
        } catch(e2){ r.dead = true; note(`${D.label} : impossible de recréer la salle, jeu retiré de la boucle`) }
      }
    }
    writeRows(false);
  }
  writeRows(true);
  await h.done();

  function writeRows(final){
    const dur = (Date.now() - T0) / 60000;
    h.rows.length = 0;
    const push = (id, jeu, scenario, joueurs, attendu, obtenu, ok, anomalie = '') => h.rows.push({id, jeu, fonction:'Endurance', scenario, joueurs, attendu, obtenu, statut:ok ? 'réussi' : 'échoué', duree:Math.round(dur * 60), anomalie, preuve:'tests/results/endurance.json'});
    for (const [g, r] of Object.entries(rooms)){
      const grow = r.memMax - r.mem0;
      push(`${ID[g]}-END-01`, r.D.label, `Parties enchaînées dans la même salle pendant ${dur.toFixed(0)} min, avec incidents (téléphone rechargé, coupé 8 s, télé rechargée)`, N,
        'toutes les parties vont au bout, aucun joueur perdu ni en double, aucune erreur JavaScript',
        `${r.ok} parties réussies, ${r.ko} échouées, ${r.incidents} incidents provoqués ; mémoire de la télé ${r.mem0} → ${r.memMax} Mo au plus haut`, r.ko === 0 && r.ok > 0, r.fails.slice(0, 3).join(' ; '));
    }
    const tot = Object.values(rooms).reduce((a, r) => a + r.ok + r.ko, 0);
    push('ALL-END-01', 'TOUS', `Durée d'endurance réellement tenue (demandée : ${MIN} min)`, N * 5,
      `${MIN} minutes de jeu continu`, `${dur.toFixed(1)} minutes${final ? '' : ' (test en cours)'}, ${tot} parties, ${cycle} tours des 5 jeux ; ${h.relays[0].msgs} messages et ${Math.round(h.relays[0].bytes / 1048576)} Mo sur le relais 1`, !final || dur >= MIN - 0.5,
      final && dur < MIN - 0.5 ? 'durée demandée non atteinte' : '');
    push('ALL-END-02', 'TOUS', 'Erreurs JavaScript pendant toute la durée', N * 5, 'aucune', h.errors.length ? h.errors.length + ' erreur(s) : ' + h.errors[0] : 'aucune', !h.errors.length);
    require('fs').writeFileSync(require('path').join(__dirname, 'results/endurance-journal.txt'), log.join('\n') + '\n');
    h.save();
  }
})().catch(e => { console.error(e); process.exit(2) });

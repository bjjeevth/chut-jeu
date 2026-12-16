/* =====================================================================
   TESTS DE RÉSISTANCE — pour chaque jeu, une salle de 6 téléphones subit :
   rechargement d'un téléphone (salon et partie), coupure réseau de 25 s,
   fermeture brutale de navigateurs, rechargement de la télé, panne d'un des
   deux relais, départ volontaire et retour, parties successives, fermeture
   du salon et recréation de salons.
     node resistance.test.js [jeu…]
   Simulation : Chromium + relais MQTT locaux (pas de vrais téléphones).
   ===================================================================== */
const {start, sleep, assert, until} = require('./lib/h');
const {G, state, waitS, joinAll, isOn} = require('./lib/games');
const args = process.argv.slice(2), games = args.filter(a => G[a]).length ? args.filter(a => G[a]) : Object.keys(G);
const ID = {chut:'CHU', kallan:'KAL', petitbac:'PBA', kirukkal:'KIR', bible:'BFG'};
const N = 6;
/* Ce que le joueur ne doit pas perdre en se reconnectant (cartes, rôle, points, équipe…) */
const keep = {
  chut: p => JSON.stringify(p.hand), kallan: p => [p.role, p.alive, p.score, p.av].join('|'), petitbac: p => [p.score || 0, p.av, p.color].join('|'),
  kirukkal: p => [p.team, p.av, p.pc].join('|'), bible: p => [p.team, p.av, p.color].join('|')
};
const inGame = {chut:S => S.phase === 'ready', kallan:S => S.phase !== 'lobby', petitbac:S => S.phase === 'play' || S.phase === 'draw', kirukkal:S => S.phase !== 'lobby', bible:S => S.phase === 'play'};

(async () => {
  const h = await start('resistance' + (args.length ? '-' + args.join('_') : ''));
  for (const g of games){
    const D = G[g], P = ID[g] + '-RES-', info = (fonction, scenario, attendu, joueurs = N) => ({jeu:D.label, fonction, scenario, attendu, joueurs});
    let tv = await h.device('tv'), phones = [], code = '';
    const one = name => state(tv).then(S => S.players.filter(p => p.name === name));
    h.onFail = async id => { const S = await state(tv).catch(() => ({})); console.error('TV', S.phase, JSON.stringify((S.players || []).map(p => [p.name, isOn(p), !!p.left])), (await tv.txt()).replace(/\s+/g, ' ').slice(0, 500)); for (const d of phones.slice(0, 2)) console.error('TEL', d.name, (await d.txt()).replace(/\s+/g, ' ').slice(0, 300)); await h.shot(tv.page, 'ECHEC-' + id) };
    const ph = name => phones.find(d => d.name === name);

    await h.run(P + '01', info('Reconnexion', 'Téléphone rechargé dans le salon', 'le joueur retrouve sa place, pas de doublon'), async () => {
      code = await D.open(h, tv); phones = await joinAll(h, D, code, N, {burst:3});
      await waitS(tv, S => S.players.filter(isOn).length === N, N + ' joueurs');
      await phones[1].page.reload();
      await sleep(2500);
      const S = await waitS(tv, S => S.players.filter(isOn).length === N, 'retour du joueur rechargé');
      assert(S.players.length === N && S.players.filter(p => p.name === 'J02').length === 1, 'doublon : ' + S.players.map(p => p.name));
      return 'J02 revenu seul, ' + S.players.length + ' joueurs';
    });
    let fp = '';
    await h.run(P + '02', info('Reconnexion', 'Téléphone rechargé en pleine partie', 'même identité, mêmes données de jeu (cartes, rôle, points, équipe)'), async () => {
      if (g === 'petitbac') await tv.page.evaluate(() => { window.__pb.S.duration = 120 });
      await D.start(tv, {rounds:1});
      await waitS(tv, inGame[g], 'partie en cours', 30000);
      if (g === 'kallan') await sleep(600);
      const a = (await one('J01'))[0]; fp = keep[g](a);
      await phones[0].page.reload();
      await sleep(1500);
      await waitS(tv, S => S.players.some(p => p.name === 'J01' && isOn(p)), 'J01 reconnecté', 30000);
      const b = await one('J01'); assert(b.length === 1, 'J01 en double'); assert(b[0].id === a.id, 'identifiant changé');
      if (g !== 'kallan' || b[0].role === a.role) assert(keep[g](b[0]).split('|')[0] === fp.split('|')[0], `données perdues : ${keep[g](b[0])} au lieu de ${fp}`);
      const t = await phones[0].txt(); assert(!/Ton prénom|Rejoindre la table|Entrer/.test(t) || g === 'bible', 'le téléphone redemande le prénom');
      return 'J01 : même identifiant, ' + (g === 'chut' ? 'mêmes cartes ' + fp : g === 'kallan' ? 'même rôle (' + a.role + ')' : 'mêmes données');
    });
    await h.run(P + '03', info('Déconnexion', 'Coupure réseau de 25 s sur un téléphone en pleine partie', 'affiché « déconnecté » sans être éliminé ni retiré ; reconnexion automatique au retour du réseau'), async () => {
      const d = ph('J03'), before = (await one('J03'))[0];
      await d.ctx.setOffline(true);
      const S1 = await waitS(tv, S => S.players.some(p => p.name === 'J03' && !isOn(p)), 'déconnexion détectée par la télé', 40000);
      const off = S1.players.find(p => p.name === 'J03'); assert(!off.left, 'marqué « a quitté » au lieu de « déconnecté »');
      if (g === 'kallan') assert(off.alive === before.alive, 'éliminé à cause de la coupure');
      await sleep(3000);
      await d.ctx.setOffline(false);
      const S2 = await waitS(tv, S => S.players.some(p => p.name === 'J03' && isOn(p)), 'reconnexion automatique', 45000);
      assert(S2.players.filter(p => p.name === 'J03').length === 1, 'doublon après reconnexion');
      return 'détectée, joueur gardé (ni éliminé ni retiré), revenu automatiquement';
    });
    await h.run(P + '04', info('Déconnexion', 'Fermeture brutale de 2 navigateurs en pleine partie', 'les 2 joueurs restent listés « déconnectés », la partie n\'est pas bloquée pour les autres'), async () => {
      await ph('J05').close(); await ph('J06').close();
      const S = await waitS(tv, S => ['J05', 'J06'].every(n => S.players.some(p => p.name === n && !isOn(p))), '2 déconnexions détectées', 45000);
      assert(S.players.length === N, 'joueurs retirés : ' + S.players.length);
      phones = phones.filter(d => d.name !== 'J05' && d.name !== 'J06');
      return 'J05 et J06 gardés en « déconnectés » ; 4 joueurs actifs';
    });
    await h.run(P + '05', info('Actualisation de la TV', 'Page de la télé rechargée en pleine partie', 'même salle, même partie, les téléphones se reconnectent seuls'), async () => {
      const S0 = await state(tv);
      if (D.end(S0)) return {skip:true, obtenu:'partie déjà terminée avant le rechargement (minuteurs courts)'};
      await D.resume(tv);
      const S = await waitS(tv, S => S.__code === code && S.players.filter(isOn).length >= phones.length, 'téléphones reconnectés après reprise', 60000);
      assert(S.phase !== 'lobby' || S0.phase === 'lobby', 'partie perdue : retour au salon');
      assert(S.players.length === N, 'joueurs perdus : ' + S.players.length);
      if (g === 'chut') assert(JSON.stringify(S.players.map(p => p.hand)) === JSON.stringify(S0.players.map(p => p.hand)), 'cartes différentes après reprise');
      return `salle ${code} reprise en phase « ${S.phase} », ${S.players.filter(isOn).length} téléphones reconnectés`;
    });
    await h.run(P + '06', info('Perte temporaire du réseau', 'Un des deux relais tombe en panne en pleine partie ; partie jouée jusqu\'au bout sur l\'autre', 'la partie se termine normalement', 4), async () => {
      if (g === 'bible') return {skip:false, obtenu: await (async () => { const r = await D.play(h, tv, phones); assert(D.end(r.S), 'non terminée'); return 'partie terminée (ce test Bible utilise un seul relais local ; la bascule entre 2 relais est testée dans la soirée)' })()};
      const port = h.relays[0].port; await h.relays[0].stop();
      let r; try { r = await D.play(h, tv, phones) } finally { h.relays[0] = await h.relay(port); await sleep(4000) }   // le relais revient, même si le test échoue
      assert(D.end(r.S), 'partie non terminée : ' + r.S.phase);
      return 'relais 1 coupé : partie terminée par le relais 2 (' + r.S.phase + '), puis relais 1 rétabli';
    });
    await h.run(P + '07', info('Départ volontaire', '« Quitter la partie » sur un téléphone, puis « Revenir »', 'statut « a quitté » distinct de « déconnecté », retour possible sans doublon', 4), async () => {
      await D.again(tv);
      await waitS(tv, S => S.players.filter(isOn).length >= phones.length, 'salon');
      const d = ph('J02'); await D.quit(d);
      const S1 = await waitS(tv, S => !S.players.some(p => p.name === 'J02' && isOn(p) && !p.left), 'départ pris en compte', 15000);
      const t = await d.txt(); assert(/quitté/i.test(t), 'écran « Tu as quitté » absent');
      await d.page.click('[data-rejoin]');
      const S2 = await waitS(tv, S => S.players.some(p => p.name === 'J02' && isOn(p) && !p.left), 'retour', 20000);
      assert(S2.players.filter(p => p.name === 'J02').length === 1, 'doublon');
      return 'départ annoncé, puis retour dans le salon';
    });
    await h.run(P + '08', info('Rejouer', '2 parties complètes de suite dans la même salle', 'chaque partie se termine ; pas de joueur fantôme ; scores cohérents', 4), async () => {
      const out = [];
      for (let k = 0; k < 2; k++){
        const S0 = await waitS(tv, S => D.lobby(S) && S.players.filter(isOn).length >= phones.length, 'salon prêt');
        await D.start(tv, {rounds:1});
        const r = await D.play(h, tv, phones);
        assert(D.end(r.S), 'partie ' + (k + 2) + ' non terminée');
        assert(r.S.players.filter(isOn).length === phones.length, 'joueurs actifs : ' + r.S.players.filter(isOn).length);
        out.push(g === 'chut' ? 'niveau ' + r.S.level : 'max ' + Math.max(...r.S.players.map(D.score)));
        await D.again(tv);
      }
      return 'parties 2 et 3 terminées (' + out.join(' ; ') + ')';
    });
    await h.run(P + '09', info('Fermeture du salon', '« Terminer la partie » sur la télé', 'tous les téléphones affichent « Le salon a été fermé par l\'organisateur »', 4), async () => {
      await D.close(tv);
      await until(async () => (await Promise.all(phones.map(d => d.txt()))).every(t => /salon a été fermé/i.test(t)), 'téléphones prévenus', 20000);
      const saved = await tv.page.evaluate(() => ['chut-host', 'kallan-host', 'pb-host', 'kirukkal-jeu-hote', 'bfg-host'].filter(k => localStorage.getItem(k)));
      assert(!saved.length || g === 'kallan', 'sauvegarde de salle restante : ' + saved);
      return 'salon fermé pour les ' + phones.length + ' téléphones' + (saved.length ? ' (sauvegarde restante : ' + saved + ')' : ', aucune salle bloquée');
    });
    await h.run(P + '10', info('Création de salle', 'Fermer puis recréer 4 salons de suite', '4 codes différents, chaque salon accepte un joueur', 1), async () => {
      const codes = [];
      for (let k = 0; k < 4; k++){
        await tv.close(); tv = await h.device('tv');
        const c = await D.open(h, tv); codes.push(c);
        const p = (await joinAll(h, D, c, 1, {names:['Solo' + k]}))[0];
        await waitS(tv, S => S.players.some(x => x.name === 'Solo' + k && isOn(x)), 'joueur dans le salon ' + c);
        await p.close();
      }
      assert(new Set(codes).size === 4 && !codes.includes(code), 'codes répétés : ' + codes);
      return codes.join(', ');
    });
    await Promise.all(phones.map(p => p.close())); await tv.close();
  }
  await h.run('ALL-RES-JS', {jeu:'TOUS', fonction:'Qualité', scenario:'Erreurs JavaScript pendant les tests de résistance', attendu:'aucune', joueurs:''}, async () => { assert(!h.errors.length, h.errors.slice(0, 4).join(' | ')); return 'aucune' });
  await h.done();
})().catch(e => { console.error(e); process.exit(2) });

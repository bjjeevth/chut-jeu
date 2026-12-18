/* =====================================================================
   TESTS D'INTRUSION — chiffrement de bout en bout (canal.js), lot 1.
   Rejoue les attaques reproduites lors de l'audit du 18/12/2026 et vérifie
   qu'elles échouent désormais. Un « intrus » est :
     - un simple abonné au relais public (il voit tout ce qui y passe) ;
     - quelqu'un qui connaît le code de la partie (vu sur la télé ou sur le relais) ;
     - un joueur de la salle (il a scanné le QR code) qui modifie sa page.
   INT-05  Commandes publiées sur le relais par quelqu'un qui n'a pas la clé
   INT-01a Écoute du relais pendant que les joueurs entrent par le QR code : ni code, ni prénom
   INT-02  Téléphone entré avec le code tapé à la main : ce qui reste visible sur le relais
   INT-01b Écoute du relais pendant la partie : aucun message de jeu ni secret lisible
   INT-03  Usurpation : réclamer l'identité d'un joueur pour prendre sa place
   INT-04  Message rejoué ou forgé au nom d'un joueur
   INT-06  Téléphone modifié qui envoie des messages invalides (chiffrés) : la télé reste stable
   SIMULATION locale (Chromium + relais MQTT locaux). Aucun appareil réel.
     node intrusion.test.js [chut kallan petitbac kirukkal bible]
   ===================================================================== */
const {start, sleep, assert, until} = require('./lib/h');
const {G, state, waitS, joinAll, isOn, all} = require('./lib/games');
const T = 'J01';
/* Par jeu : sujet chiffré, nombre de téléphones, démarrage + secrets de la partie, message d'arrivée à usurper. */
const CFG = {
  chut: {id:'CHU', sujet:'chutjeu/v2/', noms:4,
    async jouer(tv){ await G.chut.start(tv); const S = await waitS(tv, S => S.phase === 'ready' && S.players.every(p => p.hand.length), 'cartes distribuées'); return {S, secrets:[]} },
    usurpe:(v, f) => ({f, ouvert:send => send({t:'join', id:v.id, name:'Pirate'})})},
  kallan: {id:'KAL', sujet:'kallanjeu/v3/', noms:4,
    async jouer(tv){ await G.kallan.start(tv); const S = await waitS(tv, S => S.phase !== 'lobby' && S.pair, 'rôles distribués'); return {S, secrets:[S.pair.civ.fr, S.pair.und.fr, S.pair.civ.ta, S.pair.und.ta].filter(Boolean)} },
    usurpe:(v, f) => ({f, ouvert:send => send({t:'join', id:v.id, name:'Pirate', av:'🦊'})})},
  petitbac: {id:'PBA', sujet:'petitbacjeu/v3/', noms:4,
    async jouer(tv, phones){
      await tv.page.evaluate(() => { window.__pb.S.duration = 120 }); await G.petitbac.start(tv, {rounds:1});
      const S = await waitS(tv, S => S.phase === 'play', 'manche', 30000);
      await until(async () => (await all(phones, () => document.querySelectorAll('#fields input').length)).every(n => n > 0), 'champs');
      await phones[0].page.evaluate(() => { const i = document.querySelector('#fields input'); i.value = 'REPONSESECRETE'; i.dispatchEvent(new Event('input', {bubbles:true})) });
      await sleep(1500); return {S, secrets:['REPONSESECRETE']};
    },
    usurpe:(v, f) => ({f, ouvert:send => send({t:'join', id:v.id, name:'Pirate', av:'🦊'})})},
  kirukkal: {id:'KIR', sujet:'kirukkaljeu/v2/', noms:4,
    async jouer(tv, phones){
      await G.kirukkal.start(tv);
      let S = await waitS(tv, S => ['choose', 'draw'].includes(S.phase) && S.R, 'manche', 30000);
      if (S.phase === 'choose'){ const dn = S.players.find(p => p.id === S.R.drawers[0]).name; const dp = phones.find(d => d.name === dn).page; await until(() => dp.evaluate(() => { const b = document.querySelector('[data-a=choose]'); if (b) b.click(); return !!b }), 'mot choisi', 15000) }
      S = await waitS(tv, S => S.phase === 'draw' && S.R && S.R.word, 'dessin', 30000); await sleep(900);
      return {S, secrets:[S.R.word.fr[0], S.R.word.key].filter(Boolean)};
    },
    // Kirukkal ! : l'identité d'un joueur est son identifiant de connexion
    usurpe:(v) => ({f:v.id, ouvert:send => send({t:'hello', name:'Pirate', av:'🦊', lang:'fr'})})},
  bible: {id:'BFG', sujet:'biblefg/v2/', noms:4,
    async jouer(tv){ await G.bible.start(tv); const S = await waitS(tv, S => S.phase === 'play' && S.G && S.G.sub === 'question', 'question', 30000); await sleep(700); return {S, secrets:[]} },
    usurpe:(v, f) => ({f, ouvert:send => send({t:'join', id:v.id, name:'Pirate', av:'🦊'})})}
};
const args = process.argv.slice(2), games = args.filter(a => CFG[a]).length ? args.filter(a => CFG[a]) : Object.keys(CFG);
const parse = b => { try { return JSON.parse(b) } catch(e){ return null } };
const canal = page => page.evaluate(() => window.Canal ? [...Canal.actifs].map(a => a.etat()) : []);
const statsTv = async tv => ((await canal(tv.page)).find(e => e.role === 'tv') || {}).stats || {};
// Recherche sans faux positif dans du base64 (qui ne contient ni guillemet ni barre oblique entourant le code)
const montreCode = (m, code) => m.topic.includes(code) || m.body.includes('"' + code) || m.body.includes(code + '"') || m.body.includes('/' + code);
const montreNom = b => /"J0[1-9]/.test(b);
const jeuLisible = b => { const d = parse(b); return !d || typeof d !== 'object' || 't' in d || 'd' in d || /"(t|phase|name|hand|word|view|state)":/.test(b) };

(async () => {
  const h = await start('intrusion' + (args.length ? '-' + args.join('_') : ''));
  const relay = h.relays[0];
  for (const g of games){
    const D = G[g], C = CFG[g], P = C.id + '-INT-';
    const info = (fonction, scenario, attendu, joueurs = C.noms) => ({jeu:D.label, fonction, scenario, attendu, joueurs});
    relay.log.length = 0; relay.capture = true;
    const tv = await h.device('tv');
    const code = await D.open(h, tv);
    const phones = await joinAll(h, D, code, C.noms - 1);           // entrés en scannant le QR code
    await waitS(tv, S => S.players.filter(isOn).length === C.noms - 1, 'joueurs entrés par le QR code');
    await sleep(600);
    const masque = (relay.log.find(m => m.topic.startsWith(C.sujet + 's/')) || {topic:''}).topic.split('/').slice(0, 4).join('/') + '/';
    const bruit = m => /pirate1|faux-mac/.test(m.body);

    await h.run(P + '05', info('Autorisations', 'Quelqu\'un qui écoute le relais (sans la clé du QR code) publie « démarrer », de faux messages et de fausses connexions sur les sujets de la partie', 'rien n\'est accepté : la partie reste dans le salon, la télé compte les refus'), async () => {
      const s0 = await statsTv(tv), S0 = await state(tv), r = h.rogue(0); await r.ready;
      const raw = (t, o) => r.pub(t, '', 'RAW:' + JSON.stringify(o));
      const anciens = {chut:'chutjeu/v1/', kallan:'kallanjeu/v2/', petitbac:'petitbacjeu/v2/', kirukkal:'kirukkaljeu/v1/', bible:'biblefg/v1/'}[g];
      for (const t of [masque + 'h', C.sujet + code + '/h', anciens + code + '/h']){
        for (const d of [{t:'start'}, {t:'ctl', a:'start'}, {t:'ctl', a:'reset'}, {t:'next'}]) await r.pub(t, 'pirate1', d);
        await raw(t, {k:'h1', v:3, f:'pirate1', s:'abc', p:'AAAA', m:'faux-mac-faux-mac-faux'});
        await raw(t, {k:'d', f:'pirate1', s:'abc', x:'AAAAAAAAAAAAAAAAAAAAAAAAAAAA'});
        await raw(t, {k:'c', f:'pirate1', s:'abc', x:'AAAAAAAAAAAAAAAAAAAAAAAAAAAA'});
      }
      await sleep(1500); r.end();
      const S = await state(tv), s1 = await statsTv(tv);
      assert(D.lobby(S), 'la partie a démarré (phase ' + S.phase + ')');
      assert(S.players.length === S0.players.length, 'joueurs : ' + S.players.length);
      const refus = (s1.mac - s0.mac) + (s1.inconnu - s0.inconnu);
      assert(refus >= 3, 'refus comptés par la télé : ' + refus);
      return `partie toujours dans le salon ; ${s1.mac - s0.mac} fausse(s) connexion(s) et ${s1.inconnu - s0.inconnu} message(s) inconnu(s) refusés ; les anciens messages en clair ne sont plus lus`;
    });

    await h.run(P + '01a', info('Confidentialité', 'Écoute du relais pendant que les joueurs entrent en scannant le QR code', 'le code de la partie et les prénoms n\'apparaissent nulle part sur le relais'), async () => {
      const L = relay.log.filter(m => !bruit(m));
      assert(L.length > 10, 'trop peu de messages captés : ' + L.length);
      const vuCode = L.filter(m => montreCode(m, code));
      const vuNom = L.filter(m => montreNom(m.body));
      assert(!vuCode.length, 'code visible : ' + (vuCode[0] && vuCode[0].topic));
      assert(!vuNom.length, 'prénom visible : ' + (vuNom[0] && vuNom[0].body.slice(0, 80)));
      const clair = L.filter(m => jeuLisible(m.body));
      assert(!clair.length, 'message de jeu lisible : ' + (clair[0] && clair[0].body.slice(0, 80)));
      return `${L.length} messages captés (hors messages de l'intrus), tous chiffrés ou de poignée de main ; sujets masqués (« ${masque}… ») ; ni code, ni prénom`;
    });

    await h.run(P + '02', info('Confidentialité', 'Un téléphone entre avec le code tapé à la main (sans QR code)', 'il entre normalement ; le code n\'apparaît que sur le sujet de demande de clé, et rien n\'y est lisible', C.noms), async () => {
      const n0 = relay.log.length; let manuel;
      h.sansQR = true; try { [manuel] = await joinAll(h, D, code, 1, {from:C.noms - 1}) } finally { h.sansQR = false }
      phones.push(manuel);
      await waitS(tv, S => S.players.filter(isOn).length === C.noms, 'téléphone entré avec le code');
      const e = (await canal(manuel.page)).find(x => x.role === 'telephone');
      assert(e && e.chemin === 'code' && e.ouvert, 'chemin du téléphone : ' + JSON.stringify(e));
      const L = relay.log.slice(n0), vu = L.filter(m => montreCode(m, code));
      assert(vu.every(m => m.topic.startsWith(C.sujet + 'c/' + code + '/')), 'code visible ailleurs : ' + (vu.find(m => !m.topic.startsWith(C.sujet + 'c/')) || {}).topic);
      assert(!L.some(m => montreNom(m.body) || jeuLisible(m.body)), 'prénom ou message de jeu lisible');
      return `entré (chemin « code ») ; le code apparaît sur ${vu.length} message(s) du sujet « ${C.sujet}c/${code}/… » (demande de la clé de salle), contenu illisible. Risque restant : quelqu'un qui surveille le relais à ce moment pourrait entrer comme nouveau joueur, visible sur la télé`;
    });

    let S = null;
    await h.run(P + '01b', info('Confidentialité', 'Écoute du relais pendant la partie (distribution des secrets)', 'aucun message de jeu, aucun secret lisible sur le relais'), async () => {
      const n0 = relay.log.length, r = await C.jouer(tv, phones); S = r.S;
      await sleep(800);
      const L = relay.log.slice(n0);
      const lisible = L.filter(m => jeuLisible(m.body) || r.secrets.some(w => m.body.includes(w)));
      assert(L.length > 3, 'trop peu de messages : ' + L.length);
      assert(!lisible.length, 'lisible sur le relais : ' + (lisible[0] && lisible[0].body.slice(0, 80)));
      return `${L.length} messages pendant la partie, aucun lisible${r.secrets.length ? ' ; secrets cherchés en vain : ' + r.secrets.map(w => '« ' + w + ' »').join(', ') : ''}`;
    });

    await h.run(P + '03', info('Identité', 'Usurpation : un intrus qui connaît le code, puis un joueur de la salle (QR code), réclament l\'identité de J01 en pleine partie', 'refusé : J01 garde sa place, les intrus ne reçoivent rien à son nom', C.noms + 2), async () => {
      S = await state(tv);
      const v = S.players.find(p => p.name === T), s0 = await statsTv(tv);
      const X1 = h.intrus(Object.assign({sujet:C.sujet, code}, C.usurpe(v)));
      const X2 = h.intrus(Object.assign({sujet:C.sujet, code, fragment:(h.liens || {})[code]}, C.usurpe(v)));
      await Promise.race([Promise.all([X1.ready, X2.ready]), sleep(8000)]);
      await sleep(2500);
      const S2 = await state(tv), v2 = S2.players.find(p => p.id === v.id), s1 = await statsTv(tv);
      const e1 = X1.etat(), e2 = X2.etat(), r1 = X1.recus.concat(X2.recus).filter(d => d && !d.alerte);
      X1.end(); X2.end();
      assert(v2 && v2.name === T && isOn(v2), 'J01 a perdu sa place : ' + JSON.stringify(v2 && {name:v2.name, on:isOn(v2)}));
      const aSonNom = r1.filter(d => typeof d === 'object' && (d.me === v.id || (d.me && d.me.id === v.id) || d.name === T || d.you === v.id));
      assert(!aSonNom.length, 'l\'intrus a reçu un message au nom de J01 : ' + String(JSON.stringify(aSonNom[0])).slice(0, 100));
      assert(s1.identite - s0.identite >= 2, 'refus d\'identité comptés : ' + (s1.identite - s0.identite));
      return `les 2 intrus (chemins « ${e1.chemin} » et « ${e2.chemin} ») sont refusés (${s1.identite - s0.identite} refus d'identité par la télé) ; J01 garde sa place ; rien n'est envoyé aux intrus au nom de J01`;
    });

    await h.run(P + '04', info('Identité', 'Messages de J01 recopiés depuis le relais et renvoyés (rejeu), puis messages forgés au nom de J01', 'tous refusés par la télé'), async () => {
      const j = phones.find(d => d.name === T), e = (await canal(j.page)).find(x => x.role === 'telephone');
      assert(e && e.f, 'canal de J01 introuvable');
      const siens = relay.log.filter(m => { const d = parse(m.body); return d && d.k === 'd' && d.f === e.f }).slice(-6);
      assert(siens.length >= 1, 'messages de J01 captés : ' + siens.length);
      const s0 = await statsTv(tv), S0 = await state(tv), r = h.rogue(0); await r.ready;
      for (const m of siens) await r.pub(m.topic, '', 'RAW:' + m.body);
      const t = siens[0].topic;
      for (let k = 0; k < 3; k++) await r.pub(t, '', 'RAW:' + JSON.stringify({k:'d', f:e.f, s:e.s, x:Buffer.from('message forgé ' + k + ' sans la clé de J01 !!').toString('base64')}));
      await sleep(1500); r.end();
      const s1 = await statsTv(tv), S1 = await state(tv);
      const rejeu = s1.rejeu - s0.rejeu, dech = s1.dechiffrement - s0.dechiffrement;
      assert(rejeu >= siens.length, 'rejeux refusés : ' + rejeu + ' / ' + siens.length);
      assert(dech >= 3, 'faux messages refusés : ' + dech);
      assert(s1.messages - s0.messages < 50, 'messages acceptés pendant l\'attaque : ' + (s1.messages - s0.messages));
      assert(JSON.stringify(S1.players.map(p => [p.id, p.name])) === JSON.stringify(S0.players.map(p => [p.id, p.name])), 'joueurs modifiés');
      return `${siens.length} message(s) rejoué(s) : ${rejeu} refusé(s) (déjà reçus) ; 3 messages forgés : ${dech} refusés (illisibles) ; joueurs inchangés`;
    });

    await h.run(P + '06', info('Contrôle des messages', 'Un joueur de la salle (QR code) modifie sa page et envoie, chiffrés, du texte invalide, de faux scores, des commandes, un prénom de 5 000 caractères et du HTML', 'la télé ne plante pas, aucun joueur modifié, aucun HTML interprété', C.noms + 1), async () => {
      const before = await state(tv), err0 = h.errors.length, html = '<img src=x onerror=window.__xss=1>';
      const X = h.intrus({sujet:C.sujet, code, fragment:(h.liens || {})[code]}); await Promise.race([X.ready, sleep(12000)]);
      assert(X.etat().ouvert, 'canal de l\'intrus non ouvert');
      for (const d of ['RAW', null, 42, 'chaine', [1, 2, 3], {t:{}}, {t:'join'}, {t:'join', id:{a:1}, name:['x']}, {t:'score', score:9999, pts:9999}, {t:'play', k:1}, {t:'g', a:'ans', v:0, score:9999},
        {t:'ctl', a:'reset'}, {t:'vote', i:0, v:'ok'}, {t:'guess', text:'x'}, {t:'stop', r:1}, {t:'next', lv:99}, {t:'leave'},
        {t:'join', id:'longnom', name:'N'.repeat(5000), av:'🦁'}, {t:'join', id:'html', name:html, av:html}, {t:'hello', name:html, av:html, lang:7}]) X.envoyer(d);
      await sleep(2500); X.end();
      const after = await state(tv);
      assert(h.errors.length === err0, 'erreur JavaScript : ' + h.errors[err0]);
      const known = after.players.filter(p => before.players.some(q => q.id === p.id));
      assert(known.length === before.players.length, 'un joueur a disparu');
      for (const p of known){ const q = before.players.find(x => x.id === p.id); assert(p.name === q.name, 'joueur ' + p.name + ' modifié') }
      assert(after.players.every(p => String(p.name).length <= 30), 'prénom non tronqué');
      const xss = await tv.page.evaluate(() => !!window.__xss || !!document.querySelector('img[src="x"]')); assert(!xss, 'HTML interprété sur la télé');
      const px = (await all(phones, () => !!window.__xss || !!document.querySelector('img[src="x"]'))).some(Boolean); assert(!px, 'HTML interprété sur un téléphone');
      return `télé stable, joueurs intacts, HTML non interprété ; ${after.players.length - before.players.length} intrus ajouté(s) selon la règle d'arrivée du jeu`;
    });
    await D.close(tv).catch(() => {});
    relay.capture = false;
    for (const d of phones) await d.close();
    await tv.close();
  }
  await h.done();
})().catch(e => { console.error(e); process.exit(2) });

/* =====================================================================
   TESTS DE SÉCURITÉ ET DE COHÉRENCE — pour chaque jeu (4 téléphones) :
   01  Écoute du relais : ce qu'un curieux abonné au relais public verrait
       passer pendant une partie (secrets en clair ? secrets envoyés aux
       mauvais joueurs ?).
   02  Écran de la télé : aucun secret affiché pendant la partie.
   03  Messages forgés par un appareil qui n'est pas un joueur (texte
       invalide, faux scores, prénom trop long, HTML) : la télé ne plante pas,
       les scores ne bougent pas.
   04  Réponses en double et réponses tardives : comptées une seule fois / ignorées.
   Jeux passés au chiffrement de bout en bout (canal.js, lot 1) : l'écoute du relais
   ne montre plus rien de lisible ; ce que chaque téléphone reçoit est lu sur le
   téléphone lui-même (messages déchiffrés), et les messages « pirates » passent
   par un vrai canal chiffré (joueur de la salle qui modifie sa page).
     node securite.test.js [jeu…]
   ===================================================================== */
const {start, sleep, assert, until} = require('./lib/h');
const {G, state, waitS, joinAll, isOn, all} = require('./lib/games');
const args = process.argv.slice(2), games = args.filter(a => G[a]).length ? args.filter(a => G[a]) : Object.keys(G);
const ID = {chut:'CHU', kallan:'KAL', petitbac:'PBA', kirukkal:'KIR', bible:'BFG'};
const TOPIC = {chut:'chutjeu/v1/', kallan:'kallanjeu/v2/', petitbac:'petitbacjeu/v2/', kirukkal:'kirukkaljeu/v1/', bible:'biblefg/v1/'};
const CANAL = {chut:'chutjeu/v2/', kallan:'kallanjeu/v3/', petitbac:'petitbacjeu/v3/', kirukkal:'kirukkaljeu/v2/', bible:'biblefg/v2/'};   // jeux chiffrés de bout en bout
const parse = b => { try { return JSON.parse(b) } catch(e){ return null } };
// Ce que chaque téléphone a reçu, déchiffré (canal.js) : [{name, d, tous}]
const recus = phones => Promise.all(phones.map(p => p.page.evaluate(() => (window.__canalTrace || []).map(x => ({d:x.d, tous:x.tous}))).then(l => l.map(x => Object.assign(x, {name:p.name}))).catch(() => []))).then(a => a.flat());
// Envoyer un message depuis le canal chiffré d'un vrai téléphone (comme un joueur qui modifie sa page)
const depuis = (d, msg) => d.page.evaluate(m => { const c = [...Canal.actifs].find(a => a.role === 'telephone' && a.etat().ouvert); return !!c && c.envoyer(m) }, msg);
// « Pirate » qui a scanné le QR code : un canal chiffré par identifiant d'appareil
function pirateCanal(h, sujet, code){
  const xs = {};
  const get = f => xs[f] || (xs[f] = h.intrus({sujet, code, fragment:(h.liens || {})[code], f:/^[\w.-]{1,40}$/.test(f) ? f : undefined}));
  return {ready:Promise.resolve(), end(){ for (const k in xs) xs[k].end() },
    async pub(topic, f, d){
      if (typeof d === 'string' && d.startsWith('RAW:')){ try { d = JSON.parse(d.slice(4)) } catch(e){ d = d.slice(4) } }
      const x = get(f); await Promise.race([x.ready, sleep(8000)]); x.envoyer(d);
    }};
}

(async () => {
  const h = await start('securite' + (args.length ? '-' + args.join('_') : ''));
  h.trace = true;
  const relay = h.relays[0];
  for (const g of games){
    const D = G[g], P = ID[g] + '-SEC-', info = (fonction, scenario, attendu) => ({jeu:D.label, fonction, scenario, attendu, joueurs:4});
    const tv = await h.device('tv'); let phones = [], code = '', S = null, secret = null;
    relay.log.length = 0; relay.capture = true;
    code = await D.open(h, tv); phones = await joinAll(h, D, code, 4);
    await waitS(tv, S => S.players.filter(isOn).length === 4, '4 joueurs');
    const chiffre = !!CANAL[g], base = (CANAL[g] || TOPIC[g]) + code;
    const toPhone = () => relay.log.filter(m => m.topic.startsWith(base + '/p/') || m.topic === base + '/a');
    const lisible = txt => relay.log.filter(m => m.body.includes(txt));      // ce qu'un curieux lirait sur le relais

    await h.run(P + '01', info('Confidentialité', 'Écoute du relais pendant une partie : les secrets sont-ils envoyés aux mauvais joueurs ?', 'chaque téléphone ne reçoit que ses propres secrets ; rien de secret sur un sujet commun'), async row => {
      if (g === 'petitbac') await tv.page.evaluate(() => { window.__pb.S.duration = 120 });
      await D.start(tv, {rounds:1});
      if (g === 'chut'){
        S = await waitS(tv, S => S.phase === 'ready' && S.players.every(p => p.hand.length), 'cartes distribuées'); await sleep(800);
        if (chiffre){
          const st = (await recus(phones)).filter(x => x.d && x.d.t === 'state' && x.d.phase === 'ready');
          assert(st.length >= 4, 'aucun état reçu par les téléphones');
          for (const x of st){ const me = S.players.find(p => p.name === x.name); assert(x.d.name === x.name, 'état d\'un autre joueur reçu par ' + x.name); assert(JSON.stringify(x.d.hand) === JSON.stringify(me.hand), 'main d\'un autre joueur reçue'); assert(x.d.players.every(p => p.hand === undefined), 'cartes des autres dans la liste publique') }
          const vu = relay.log.filter(m => /"hand"|"state"/.test(m.body));
          assert(!vu.length, 'état lisible sur le relais');
          secret = S.players.map(p => p.hand);
          return {obtenu:`chaque téléphone ne reçoit que sa propre main (les autres : seulement le nombre de cartes) ; sur le relais, ${relay.log.length} messages tous chiffrés : aucune main lisible`, anomalie:''};
        }
        const st = toPhone().map(m => parse(m.body)).filter(d => d && d.t === 'state' && d.phase === 'ready');
        assert(st.length >= 4, 'aucun état capté');
        for (const d of st){ const me = S.players.find(p => p.name === d.name); assert(JSON.stringify(d.hand) === JSON.stringify(me.hand), 'main d\'un autre joueur reçue'); assert(d.players.every(p => p.hand === undefined), 'cartes des autres dans la liste publique') }
        secret = S.players.map(p => p.hand);
        return {obtenu:'chaque téléphone ne reçoit que sa propre main (les autres : seulement le nombre de cartes). Messages lisibles en clair par qui écouterait le relais', anomalie:''};
      }
      if (g === 'kallan'){
        S = await waitS(tv, S => S.phase !== 'lobby' && S.pair, 'rôles distribués'); await sleep(1200);
        const words = [S.pair.civ.fr, S.pair.und.fr, S.pair.civ.ta, S.pair.und.ta].filter(Boolean); secret = words;
        if (chiffre){
          const vu = relay.log.filter(m => words.some(w => m.body.includes(w)) || /"role"|"word"/.test(m.body));
          assert(!vu.length, 'mot ou rôle lisible sur le relais : ' + (vu[0] && vu[0].body.slice(0, 80)));
          // Depuis le 19/12, l'état arrive en deux parties : la commune (diffusée une fois à tous) ne doit contenir
          // ni mot ni rôle caché ; la secrète (pour ce téléphone seulement) porte SON identifiant et SON mot
          // (civil : mot civil ; imposteur : l'autre ; Mister White : aucun).
          const recu = await recus(phones);
          const communs = recu.filter(x => x.d && x.d.t === 'state' && x.tous && x.d.phase !== 'lobby' && x.d.phase !== 'end');
          assert(communs.length >= 4, 'parties communes reçues : ' + communs.length);
          for (const x of communs){
            const j = JSON.stringify(x.d);
            assert(!words.some(w => j.includes(JSON.stringify(w))), 'mot secret dans la partie commune reçue par ' + x.name);
            assert((x.d.pl || x.d.players || []).every(q => (Array.isArray(q) ? q[7] : q.role) == null), 'rôle caché dans la partie commune');
          }
          const st = recu.filter(x => x.d && !x.tous && (x.d.t === 'me' || (x.d.t === 'state' && x.d.me !== undefined)));
          assert(st.filter(x => x.d.word || x.d.white).length >= 4, 'parties secrètes en jeu reçues : ' + st.filter(x => x.d.word || x.d.white).length);
          for (const x of st){
            const p = S.players.find(q => q.name === x.name), mine = p.role === 'good' ? S.pair.civ : p.role === 'under' ? S.pair.und : null;
            assert(x.d.me === p.id, x.name + ' a reçu l\'état d\'un autre joueur');
            assert(x.d.word == null || JSON.stringify(x.d.word) === JSON.stringify(mine), x.name + ' a reçu un autre mot que le sien');
            assert(!JSON.stringify(x.d).includes(p.role === 'good' ? S.pair.und.fr : S.pair.civ.fr), x.name + ' a reçu le mot de l\'autre camp');
          }
          return {obtenu:`chaque téléphone ne reçoit que son propre mot (${st.length} parties secrètes vérifiées) ; ${communs.length} parties communes reçues, sans mot ni rôle caché ; ${relay.log.length} messages sur le relais, aucun mot ni rôle lisible`, anomalie:''};
        }
        const after = relay.log.filter(m => m.topic.startsWith(base));
        const clear = after.filter(m => words.some(w => m.body.includes(w)) || /"role"/.test(m.body));
        assert(!clear.length, 'mot ou rôle en clair sur le relais : ' + (clear[0] && clear[0].body.slice(0, 80)));
        const enc = after.filter(m => /^\{"x":"/.test(m.body) || /"d":\{"x":"/.test(m.body)).length;
        assert(enc > 8, 'messages chiffrés attendus, trouvés : ' + enc);
        return `${enc} messages chiffrés (AES-GCM), aucun mot secret ni rôle lisible sur le relais`;
      }
      if (g === 'petitbac'){
        S = await waitS(tv, S => S.phase === 'play', 'manche', 30000);
        await until(async () => (await all(phones, () => document.querySelectorAll('#fields input').length)).every(n => n > 0), 'champs');
        await phones[0].page.evaluate(() => { const i = document.querySelector('#fields input'); i.value = 'SECRETXYZ'; i.dispatchEvent(new Event('input', {bubbles:true})) });
        await sleep(2500);
        if (chiffre){
          const fuites = (await recus(phones)).filter(x => x.name !== 'J01' && JSON.stringify(x.d).includes('SECRETXYZ'));
          assert(!fuites.length, 'réponse de J01 reçue par ' + (fuites[0] && fuites[0].name));
          assert(!lisible('SECRETXYZ').length, 'réponse lisible sur le relais');
          return {obtenu:'la réponse de J01 n\'est envoyée à aucun autre téléphone avant la correction ; illisible sur le relais (chiffrée)', anomalie:''};
        }
        const leaks = toPhone().filter(m => m.body.includes('SECRETXYZ')).map(m => parse(m.body)).filter(d => d && d.name !== 'J01');
        assert(!leaks.length, 'réponse de J01 envoyée à ' + (leaks[0] && leaks[0].name));
        const up = relay.log.filter(m => m.topic === base + '/h' && m.body.includes('SECRETXYZ')).length;
        return {obtenu:`la réponse de J01 n'est envoyée à aucun autre téléphone avant la correction (${up} envoi(s) vers la télé, lisible(s) en clair sur le relais)`};
      }
      if (g === 'kirukkal'){
        S = await waitS(tv, S => S.phase === 'choose' && S.R, 'choix');
        const dn = S.players.find(p => p.id === S.R.drawers[0]).name;
        { const dp = phones.find(d => d.name === dn).page; await until(() => dp.evaluate(() => { const b = document.querySelector('[data-a=choose]'); if (b) b.click(); return !!b }), 'mot choisi', 15000) }
        S = await waitS(tv, S => S.phase === 'draw' && S.R.word, 'dessin'); await sleep(900);
        const w = S.R.word.fr[0]; secret = w;
        if (chiffre){
          const dn2 = S.players.find(p => p.id === S.R.drawers[0]).name;
          const fuites = (await recus(phones)).filter(x => x.name !== dn2 && x.d && x.d.me && x.d.me.word);
          assert(!fuites.length, 'mot envoyé à un joueur qui devine : ' + (fuites[0] && fuites[0].name));
          assert(!lisible(w).length && !lisible(S.R.word.key).length, 'mot lisible sur le relais');
          return {obtenu:`le mot « ${w} » n'est envoyé qu'au dessinateur ; illisible sur le relais (chiffré)`, anomalie:''};
        }
        const leaks = toPhone().filter(m => m.body.includes('"' + w + '"') || m.body.includes(S.R.word.key)).filter(m => !m.topic.endsWith('/p/' + S.R.drawers[0]));
        // les réponses en images envoient une liste de choix (dont le bon mot) : ce n'est pas une fuite si le mot n'est pas désigné
        const real = leaks.filter(m => { const d = parse(m.body); return d && d.d && d.d.me && d.d.me.word });
        assert(!real.length, 'mot envoyé à un joueur qui devine');
        return {obtenu:`le mot « ${w} » n'est envoyé qu'au dessinateur ; il circule en clair sur son sujet privé du relais`};
      }
      if (g === 'bible'){
        S = await waitS(tv, S => S.phase === 'play' && S.G && S.G.sub === 'question', 'question'); await sleep(700);
        const st = chiffre ? (await recus(phones)).map(x => x.d).filter(d => d && d.view) : toPhone().map(m => parse(m.body)).filter(d => d && d.view);
        if (chiffre) assert(!relay.log.some(m => /"view"|"state"/.test(m.body)), 'état lisible sur le relais');
        const bad = st.filter(d => d.view && d.view.sub === 'question' && (d.view.correct != null || d.view.expl || d.view.answerText));
        assert(st.length > 0, 'aucun état capté'); assert(!bad.length, 'bonne réponse envoyée avant la révélation');
        return `${st.length} états ${chiffre ? 'reçus par les téléphones' : 'envoyés'} pendant la question : ni bonne réponse, ni explication avant la révélation${chiffre ? ' ; rien de lisible sur le relais (chiffré)' : ''}`;
      }
    });
    await h.run(P + '02', info('Confidentialité', 'Écran de la télé pendant la partie', 'aucun secret (cartes, mots, rôles, réponses) visible sur la télé'), async row => {
      const t = await tv.txt(); row.preuve = await h.shot(tv.page, P + '02-tv');
      if (g === 'chut'){ const shown = (await tv.page.$$eval('.seat .card', e => e.map(x => x.textContent.trim()))).filter(Boolean); assert(!shown.length, 'cartes visibles : ' + shown); return 'cartes des joueurs affichées de dos' }
      if (g === 'kallan'){ for (const w of secret) assert(!t.includes(w), 'mot « ' + w + ' » visible sur la télé'); assert(!/Undercover : J0|Mister White : J0/.test(t), 'rôle visible'); return 'ni mots ni rôles sur la télé' }
      if (g === 'petitbac'){ assert(!t.includes('SECRETXYZ'), 'réponse visible pendant la manche'); return 'aucune réponse affichée pendant la manche' }
      if (g === 'kirukkal'){ assert(!new RegExp('\\b' + secret + '\\b', 'i').test(t), 'mot visible sur la télé'); return 'mot à deviner absent de la télé' }
      if (g === 'bible'){ const ok = await tv.page.evaluate(() => document.querySelectorAll('.opt.ok, .opt.good, .correct').length); assert(!ok, 'bonne réponse déjà marquée'); return 'bonne réponse non marquée avant la révélation' }
    });
    await h.run(P + '03', info('Contrôle des messages', 'Un appareil inconnu envoie du texte invalide, de faux scores, un prénom de 5 000 caractères et du HTML', 'la télé ne plante pas, aucun score ni joueur modifié, aucun HTML interprété'), async () => {
      const before = await state(tv), err0 = h.errors.length, r = chiffre ? pirateCanal(h, CANAL[g], code) : h.rogue(); await r.ready;
      const hT = base + '/h', f = 'pirate' + Math.random().toString(36).slice(2, 8);
      await r.pub(hT, f, 'RAW:{pas du json');
      await r.pub(hT, f, 'RAW:null'); await r.pub(hT, f, 'RAW:[1,2,3]'); await r.pub(hT, f, 'RAW:{"f":{"a":1},"i":1,"d":{"t":"join"}}');
      await r.pub(hT, 'x'.repeat(500), {t:'join', id:'zz', name:'Long'});
      for (const d of [{t:'score', score:9999, pts:9999}, {t:'play', k:1}, {t:'ctl', a:'again'}, {t:'g', a:'ans', v:0, score:9999}, {t:'vote', i:0, v:'ok'}, {t:'guess', text:'x'}, {t:'stop', r:1}, {t:'start'}, {t:'next'}, {t:'again'}, {t:'leave'}, 'chaine', 42, null, {t:{}}, {t:'join'}, {t:'hello', name:{a:1}, av:[], lang:7}])
        await r.pub(hT, f, d);
      const html = '<img src=x onerror=window.__xss=1>';
      await r.pub(hT, f + 'b', {t:'join', id:f + 'b', name:'N'.repeat(5000), av:'🦁', pub:'AAAA'});
      await r.pub(hT, f + 'c', {t:'join', id:f + 'c', name:html, av:html, pub:'AAAA'});
      await r.pub(hT, f + 'd', {t:'hello', name:html, av:html, lang:'fr'});
      await sleep(2500); r.end();
      const after = await state(tv);
      assert(h.errors.length === err0, 'erreur JavaScript sur la télé : ' + h.errors[err0]);
      const known = after.players.filter(p => before.players.some(q => q.id === p.id));
      assert(known.length === before.players.length, 'un joueur a disparu');
      for (const p of known){ const q = before.players.find(x => x.id === p.id); assert(D.score(p) === D.score(q), 'score de ' + p.name + ' modifié'); assert(p.name === q.name, 'nom modifié') }
      assert(after.phase !== 'lobby', 'la partie a été interrompue (phase ' + after.phase + ')');
      assert(after.players.every(p => String(p.name).length <= 14), 'prénom non tronqué');
      const xss = await tv.page.evaluate(() => !!window.__xss || !!document.querySelector('img[src="x"]')); assert(!xss, 'HTML interprété sur la télé');
      const px = (await Promise.all(phones.map(d => d.page.evaluate(() => !!window.__xss || !!document.querySelector('img[src="x"]'))))).some(Boolean); assert(!px, 'HTML interprété sur un téléphone');
      const extra = after.players.length - before.players.length;
      return `télé stable, scores et joueurs intacts, HTML non interprété${extra ? ` ; ${extra} intrus mis en attente ou ajoutés selon la règle d'arrivée tardive du jeu` : ' ; intrus refusés (partie en cours)'}`;
    });
    await h.run(P + '04', info('Réponses multiples et tardives', 'Même réponse envoyée plusieurs fois ; réponse envoyée après la fin', 'une réponse ne compte qu\'une fois ; une réponse tardive est ignorée'), async () => {
      if (g === 'chut'){
        // prêt → jeu ; le joueur qui a la plus petite carte « double-clique » 3 fois
        await G.chut.ready(tv, phones); let S = await state(tv);
        const p = S.players.filter(x => x.hand.length).sort((a, b) => a.hand[0] - b.hand[0])[0], d = phones.find(x => x.name === p.name), n0 = S.pile.length, lives = S.lives;
        await d.page.evaluate(() => { const b = document.querySelector('#play'); b.click(); b.disabled = false; b.click(); b.click() });
        await sleep(1500); S = await state(tv);
        assert(S.pile.length === n0 + 1 || S.phase !== 'playing', 'cartes posées : ' + (S.pile.length - n0)); assert(S.lives === lives, 'vie perdue à cause du double envoi');
        return 'triple clic : une seule carte posée, aucune vie perdue';
      }
      if (g === 'kallan'){
        const r = await G.kallan.play(h, tv, phones, {each: async S => { if (S.phase === 'vote') await all(phones, () => { const v = document.querySelector('[data-a=vote]'); if (v){ v.disabled = false; v.click(); v.click() } }) }});
        const S = r.S, tot = Object.keys(S.lastVotes || {}).length;
        assert(tot <= 4, 'votes comptés : ' + tot);
        const s0 = S.players.map(p => p.score); await all(phones, () => { const v = document.querySelector('[data-a=vote]'); v && v.click() }); await sleep(800);
        assert(JSON.stringify((await state(tv)).players.map(p => p.score)) === JSON.stringify(s0), 'scores modifiés après la fin');
        return `au plus un vote par joueur (${tot} votes au dernier tour) ; rien ne bouge après la fin`;
      }
      if (g === 'petitbac'){
        const S0 = await state(tv);
        await all(phones, ({L}) => { document.querySelectorAll('#fields input').forEach((inp, k) => { inp.value = L + 'UNIQUE' + k + Math.random().toString(36).slice(2, 6); inp.dispatchEvent(new Event('input', {bubbles:true})) }) }, {L:S0.letter});
        await sleep(1200);
        await all(phones, () => { const b = document.querySelector('#stop'); if (b){ b.click(); const y = document.querySelector('#yes'); y && y.click(); b.disabled = false; b.click() } });   // 4 STOP en même temps, deux fois
        const Sr = await waitS(tv, S => S.phase === 'review', 'manche arrêtée une seule fois, correction ouverte', 20000);
        // réponse tardive : un pirate rejoue les messages de réponse d'un joueur une fois la correction commencée
        if (chiffre){
          // le téléphone de J01 (vrai canal chiffré) renvoie des réponses après le STOP
          const j = phones.find(d => d.name === 'J01');
          assert(await depuis(j, {t:'ans', i:0, v:S0.letter + 'TARDIF'}), 'canal de J01 fermé');
          await depuis(j, {t:'all', r:Sr.round, a:Sr.cats.map(() => S0.letter + 'TARDIF')});
          await sleep(1200);
        } else {
        const r = h.rogue(); await r.ready; const victim = relay.log.filter(m => m.topic === base + '/h').map(m => parse(m.body)).filter(d => d && d.d && (d.d.t === 'ans' || d.d.t === 'all')).pop();
        assert(victim, 'aucun message de réponse capté');
        await r.pub(base + '/h', victim.f, {t:'ans', i:0, v:S0.letter + 'TARDIF'}); await r.pub(base + '/h', victim.f, {t:'all', r:Sr.round, a:Sr.cats.map(() => S0.letter + 'TARDIF')});
        await sleep(1200); r.end();
        }
        const S1 = await state(tv); assert(!JSON.stringify(S1.players.map(p => p.ans)).includes('TARDIF'), 'réponse tardive acceptée après le STOP');
        const rr = await G.petitbac.play(h, tv, phones); const cats = rr.S.cats.length;
        assert(rr.S.players.every(p => p.score <= cats * rr.S.ptsUnique), 'score supérieur au maximum possible : ' + rr.S.players.map(p => p.score));
        return `STOP simultanés : une seule fin de manche ; réponse envoyée après le STOP ignorée ; scores ≤ ${cats * rr.S.ptsUnique}`;
      }
      if (g === 'kirukkal'){
        let S = await state(tv); const w = S.R.word.fr[0], guessers = phones.filter(d => d.name !== S.players.find(p => p.id === S.R.drawers[0]).name);
        const d = guessers[0];
        await d.page.evaluate(w => { const i = document.querySelector('#guess'), f = document.querySelector('#gform'); i.value = w; f.requestSubmit() }, w);
        S = await waitS(tv, S => S.R && S.R.found[S.players.find(p => p.name === d.name).id], 'trouvé');
        const sc = S.players.find(p => p.name === d.name).score;
        const r = h.rogue(); await r.ready; const pid = S.players.find(p => p.name === d.name).id;
        for (let k = 0; k < 5; k++){ if (chiffre) await depuis(d, {t:'guess', text:w}); else await r.pub(base + '/h', pid, {t:'guess', text:w}) }   // la même bonne réponse rejouée 5 fois
        await sleep(1200);
        S = await state(tv); assert(S.players.find(p => p.name === d.name).score === sc, 'points comptés plusieurs fois : ' + S.players.find(p => p.name === d.name).score + ' au lieu de ' + sc);
        // réponse tardive : après la fin du dessin
        await waitS(tv, S => S.phase !== 'draw', 'fin du dessin', 30000);
        const s2 = (await state(tv)).players.map(p => p.score);
        const late = S.players.find(p => guessers.some(x => x.name === p.name) && p.name !== d.name);
        if (chiffre) await depuis(phones.find(x => x.name === late.name), {t:'guess', text:w}); else await r.pub(base + '/h', late.id, {t:'guess', text:w});
        await sleep(1000); r.end();
        assert(JSON.stringify((await state(tv)).players.map(p => p.score)) === JSON.stringify(s2), 'réponse tardive comptée');
        return `bonne réponse rejouée 5 fois : ${sc} points une seule fois ; réponse après la fin du dessin ignorée`;
      }
      if (g === 'bible'){
        let S = await state(tv);
        await all(phones, () => { const b = [...document.querySelectorAll('[data-ans]')]; if (b.length){ b[0].click(); b.forEach(x => x.disabled = false); b[1] && b[1].click(); b[0].click() } });
        await sleep(1200); S = await state(tv);
        const multi = Object.values(S.G.ans || {}).length; assert(multi <= 4, 'réponses enregistrées : ' + multi);
        S = await waitS(tv, S => S.G.sub !== 'question', 'révélation', 30000);
        const s1 = S.players.map(p => p.score);
        await all(phones, () => { const p = window.__bfgPlayer; p && p.send && p.send({a:'ans', v:0}); p && p.send && p.send({a:'ans', v:1}) });
        await sleep(1000); assert(JSON.stringify((await state(tv)).players.map(p => p.score)) === JSON.stringify(s1), 'réponse tardive comptée');
        return 'une seule réponse par joueur ; réponses après la révélation ignorées';
      }
    });
    relay.capture = false; await Promise.all(phones.map(p => p.close())); await tv.close();
  }
  await h.done();
})().catch(e => { console.error(e); process.exit(2) });

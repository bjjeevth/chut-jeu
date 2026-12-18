/* =====================================================================
   Pilotes des 5 jeux pour les tests : ouvrir la télé, faire entrer N téléphones,
   démarrer, jouer une partie complète avec des « robots » et lire l'état de la
   télé (window.__game / __bfgHost, exposés par les jeux pour les tests).
   Les jeux tournent avec leurs minuteurs courts (?fast) quand ils en ont.
   ===================================================================== */
const {sleep, until, assert} = require('./h');

/* État de la télé, sans les objets de connexion */
const state = tv => tv.page.evaluate(() => {
  const g = window.__game || (window.__bfgHost && {state:() => window.__bfgHost.S, code:window.__bfgHost.S.code});
  if (!g) return null;
  const S = JSON.parse(JSON.stringify(g.state(), (k, v) => k === 'conn' || k === 'keyP' || k === 'chain' || k === 'rchain' || k === 'strokes' ? undefined : v));
  S.__code = g.code; return S;
});
const waitS = (tv, fn, what, ms = 30000) => until(async () => { const S = await state(tv); return S && fn(S) ? S : null }, what, ms);
const all = (phones, fn, arg) => Promise.all(phones.map(d => d.page.evaluate(fn, arg).catch(() => null)));
const isOn = p => p.connected !== undefined ? !!p.connected : !!p.on;
const names = n => Array.from({length:n}, (_, i) => 'J' + String(i + 1).padStart(2, '0'));

async function joinAll(h, G, code, n, opt = {}){
  // n téléphones, numérotés à partir de opt.from (0 par défaut)
  const phones = [], from = opt.from || 0, nm = opt.names || names(from + n), gap = opt.gap == null ? 0 : opt.gap;
  const one = async k => {
    const i = from + k, d = await h.device(opt.kind || 'phone'); d.name = nm[i]; d.i = i;
    await d.page.goto(h.B + G.phone(h, code));
    await G.join(d, nm[i], i); phones[k] = d;
  };
  if (opt.burst){                                   // presque au même instant
    for (let i = 0; i < n; i += opt.burst) await Promise.all(Array.from({length:Math.min(opt.burst, n - i)}, (_, k) => one(i + k)));
  } else for (let i = 0; i < n; i++){ await one(i); if (gap) await sleep(gap) }
  return phones;
}

const G = {};

/* Clé de salle du QR code (canal.js) : les téléphones de test entrent comme en scannant le QR code.
   h.sansQR = true : ils entrent avec le code seul (chemin « code tapé à la main »). */
async function lien(h, tv, code){
  const l = await tv.page.evaluate(() => { const g = window.__game || window.__bfgHost; return g && g.lien ? g.lien() : '' }).catch(() => '');
  const k = /#k=[\w-]{22}/.exec(l || '');
  (h.liens = h.liens || {})[code] = k ? k[0] : '';
  return code;
}
const frag = (h, code) => h.sansQR ? '' : ((h.liens || {})[code] || '');

/* ---------------- CHUT ! ---------------- */
G.chut = {
  label:'CHUT !', min:2, end:S => S.phase === 'won' || S.phase === 'lost', lobby:S => S.phase === 'lobby',
  tv: h => '/chut/?' + h.q2, phone: (h, code) => '/chut/?p=' + code + '&' + h.q2 + frag(h, code),
  async open(h, tv){ await tv.page.goto(h.B + this.tv(h)); await tv.page.click('#tv'); await tv.page.waitForSelector('.code'); return lien(h, tv, (await tv.page.textContent('.code')).trim()) },
  async join(d, name){ await d.page.fill('#n', name); await d.page.click('button[type=submit]') },
  async start(tv){ await tv.page.click('#go') },
  score: p => 0,
  async ready(tv, phones){
    await waitS(tv, S => S.phase === 'ready', 'Chut : phase « prêt »');
    await until(async () => { await all(phones, () => { const b = document.querySelector('#ready'); b && b.click() }); const S = await state(tv); return S.phase !== 'ready' }, 'Chut : tous prêts', 20000, 300);
    return waitS(tv, S => S.phase === 'playing', 'Chut : compte à rebours terminé', 15000);
  },
  /* Pose une carte depuis le téléphone du joueur (clic sur le vrai bouton). */
  async playCard(tv, phones, who, card){
    const d = phones.find(x => x.name === who);
    await until(async () => { await d.page.evaluate(() => { const b = document.querySelector('#play'); if (b && !b.disabled) b.click() }); const S = await state(tv); return S.pile.some(c => c.n === card) }, 'Chut : carte ' + card + ' posée par ' + who, 12000, 200);
  },
  async level(tv, phones){                           // un niveau joué sans faute
    await this.ready(tv, phones);
    for (;;){
      const S = await state(tv); if (S.phase !== 'playing') return S;
      const next = S.players.filter(p => p.hand.length && phones.some(d => d.name === p.name)).sort((a, b) => a.hand[0] - b.hand[0])[0];   // seuls les téléphones présents jouent
      if (!next){ if (await this.retirerAbsents(tv, phones)) continue; return S }
      await this.playCard(tv, phones, next.name, next.hand[0]);
    }
  },
  /* Niveau bloqué par les cartes d'un joueur absent (navigateur fermé) : comme le ferait l'organisateur,
     on le retire depuis le panneau 👥 (« Retirer », possible après 2 minutes d'absence : le test avance
     cette horloge de 2 minutes). Ses cartes sont écartées et le niveau continue. Règle du jeu inchangée. */
  async retirerAbsents(tv, phones){
    const ids = await tv.page.evaluate(names => {
      const S = window.__game.state(), l = S.players.filter(p => p.hand.length && !names.includes(p.name) && !p.connected);
      l.forEach(p => { p.offAt = Date.now() - 121000 }); return l.map(p => p.id);
    }, phones.map(d => d.name));
    if (!ids.length) return false;
    for (const id of ids){
      await tv.page.click('#pls');
      const b = tv.page.locator(`[data-pr-kick="${id}"]`); await b.click(); await b.click();     // « Retirer » puis « Confirmer ? »
      await tv.page.evaluate(() => { const c = document.querySelector('[data-pr-close]'); c && c.click() });
    }
    await waitS(tv, S => !S.players.some(p => ids.includes(p.id)), 'Chut : joueurs absents retirés', 10000);
    return true;
  },
  async blunder(tv, phones){                          // la plus grosse carte d'abord : une vie perdue
    let S = await state(tv); if (S.phase === 'ready') S = await this.ready(tv, phones);
    const worst = S.players.filter(p => p.hand.length && phones.some(d => d.name === p.name)).sort((a, b) => b.hand[0] - a.hand[0])[0];
    if (!worst){ if (S.phase === 'playing' && await this.retirerAbsents(tv, phones)) return state(tv); return S }
    await this.playCard(tv, phones, worst.name, worst.hand[0]);
    return state(tv);
  },
  /* Partie complète : niveau 1 sans faute, puis fautes jusqu'à la défaite (ou victoire si win). */
  async play(h, tv, phones, opt = {}){
    let S = await this.level(tv, phones), lv1 = S.phase;
    if (opt.win){
      while (S.phase === 'levelWon'){ await tv.page.click('#next'); S = await this.level(tv, phones) }
      return {S, lv1};
    }
    for (let k = 0; k < 40 && S.phase !== 'lost' && S.phase !== 'won'; k++){
      if (S.phase === 'levelWon'){ await tv.page.click('#next'); await waitS(tv, x => x.phase === 'ready', 'Chut : niveau suivant') }
      S = await this.blunder(tv, phones);
    }
    return {S, lv1};
  },
  async again(tv){ await tv.page.click('#again'); return waitS(tv, S => S.phase === 'lobby', 'Chut : retour au salon') }
};

/* ---------------- KALLAN ! ---------------- */
G.kallan = {
  label:'KALLAN !', min:3, end:S => S.phase === 'end', lobby:S => S.phase === 'lobby',
  tv: h => '/kallan/?fast&' + h.q2, phone: (h, code) => '/kallan/?p=' + code + '&fast&' + h.q2 + frag(h, code),
  async open(h, tv){ await tv.page.goto(h.B + this.tv(h)); await tv.page.click('#tv'); const code = (await waitS(tv, S => S.__code, 'Kallan : salle créée')).__code;
    await until(() => tv.page.evaluate(() => /#k=/.test(window.__game.lien())), 'Kallan : lien du QR code', 5000).catch(() => {});
    return lien(h, tv, code) },
  async join(d, name, i){ const a = d.page.locator('[data-av]'); await a.nth(i % (await a.count())).click(); await d.page.fill('#n', name); await d.page.click('#go') },
  async start(tv){ await tv.page.locator('[data-a=start]').first().click() },
  score: p => p.score || 0,
  bot(){
    const q = s => document.querySelector(s);
    const seen = q('[data-a=seen]'), fc = q('#fc');
    if (seen){ if (seen.disabled && fc) fc.click(); else seen.click(); return 'seen' }
    const d = q('[data-a=done]'); if (d){ d.click(); return 'done' }
    const sel = document.querySelectorAll('[data-sel]'), v = q('[data-a=vote]');
    if (sel.length && v){ if (v.disabled) sel[Math.floor(Math.random() * sel.length)].click(); const v2 = q('[data-a=vote]'); if (v2 && !v2.disabled) v2.click(); return 'vote' }
    const g = q('[data-g]'); if (g){ g.click(); return 'guess' }
    return '';
  },
  async play(h, tv, phones, opt = {}){
    const t0 = Date.now(), phases = new Set();
    for (;;){
      const S = await state(tv); phases.add(S.phase);
      if (S.phase === 'end'){ await all(phones, () => { clearInterval(window.__bot); window.__bot = null }); return {S, phases:[...phases]} }
      assert(Date.now() - t0 < (opt.ms || 240000), 'Kallan : partie non terminée (phase ' + S.phase + ')');
      // Robot installé dans chaque téléphone (il agit seul toutes les 300 ms, comme un joueur attentif) ; réinstallé si la page a été rechargée.
      await all(opt.silent ? phones.filter(d => !opt.silent.includes(d.name)) : phones, src => { if (!window.__bot){ const f = new Function('return (' + src + ')')(); window.__bot = setInterval(() => { try { f() } catch(e){} }, 300) } }, '() => {' + this.bot.toString().replace(/^[^{]*\{/, '').replace(/\}$/, '') + '}');
      if (opt.each) await opt.each(S);
      await sleep(500);
    }
  },
  async again(tv){ await tv.page.evaluate(() => { const b = document.querySelector('[data-a=settings]') || document.querySelector('[data-a=lobby]'); b && b.click() }); return waitS(tv, S => S.phase === 'lobby', 'Kallan : retour au salon (« Changer les réglages »)') }
};

/* ---------------- PETIT BAC ---------------- */
G.petitbac = {
  label:'PETIT BAC', min:2, end:S => S.phase === 'final', lobby:S => S.phase === 'lobby',
  tv: h => '/petit-bac/?' + h.q2, phone: (h, code) => '/petit-bac/?p=' + code + '&' + h.q2 + frag(h, code),
  async open(h, tv){ await tv.page.goto(h.B + this.tv(h)); await tv.page.click('#host'); await tv.page.waitForFunction(() => /^[A-Z]{4}$/.test((document.querySelector('.bigcode') || {}).textContent || '')); return lien(h, tv, (await tv.page.textContent('.bigcode')).trim()) },
  async join(d, name){ await d.page.fill('#n', name); await d.page.locator('#f button[type=submit], #f button').last().click() },
  async start(tv, opt = {}){ await tv.page.evaluate(r => { window.__pb.S.rounds = r }, opt.rounds || 1); await tv.page.click('#go') },
  score: p => p.score || 0,
  /* Une manche : tout le monde écrit (réponses différentes sauf la 1re catégorie pour les 2 premiers), un joueur dit STOP. */
  async round(tv, phones, opt = {}){
    const S0 = await waitS(tv, S => ['play', 'collect', 'review', 'scores'].includes(S.phase), 'Petit Bac : manche lancée', 30000);
    if (S0.phase !== 'play'){                        // manche déjà arrêtée (chrono) : on passe directement à la correction
      await waitS(tv, S => S.phase === 'review' || S.phase === 'scores', 'Petit Bac : correction', 20000);
      for (let k = 0; k < 60; k++){ const S = await state(tv); if (S.phase === 'scores') return S; await tv.page.evaluate(() => { const b = document.querySelector('#next'); if (b && !b.disabled) b.click() }); await sleep(250) }
    }
    const letter = S0.letter, writers = opt.silent ? phones.filter(d => !opt.silent.includes(d.name)) : phones;
    await until(async () => (await all(writers, () => document.querySelectorAll('#fields input').length)).every(n => n > 0), 'Petit Bac : champs affichés', 20000);
    await all(writers, ({L, i}) => { document.querySelectorAll('#fields input').forEach((inp, k) => { inp.value = (k === 0 && i < 2 ? L + 'COMMUN' : L + 'MOT' + 'ABCDEFGHIJKLMNOPQRSTUVWXYZABCDEF'[i] + k); inp.dispatchEvent(new Event('input', {bubbles:true})) }) }, null).catch(() => {});
    for (const d of writers) await d.page.evaluate(({L, i}) => { document.querySelectorAll('#fields input').forEach((inp, k) => { inp.value = (k === 0 && i < 2 ? L + 'COMMUN' : L + 'MOT' + 'ABCDEFGHIJKLMNOPQRSTUVWXYZABCDEF'[i] + k); inp.dispatchEvent(new Event('input', {bubbles:true})) }) }, {L:letter, i:d.i}).catch(() => {});
    await sleep(900);
    if (opt.beforeStop) await opt.beforeStop(S0);
    const stopper = writers[writers.length - 1];
    await stopper.page.evaluate(() => { const b = document.querySelector('#stop'); b && b.click() });           // bouton animé en continu : clic direct
    await sleep(200); await stopper.page.evaluate(() => { const y = document.querySelector('#yes'); y && y.click() });
    await waitS(tv, S => S.phase === 'review' || S.phase === 'scores', 'Petit Bac : correction', 75000);
    for (let k = 0; k < 60; k++){
      const S = await state(tv);
      if (S.phase === 'scores') return S;
      await tv.page.evaluate(() => { const b = document.querySelector('#next'); if (b && !b.disabled) b.click() });
      await sleep(250);
    }
    throw new Error('Petit Bac : la correction ne se termine pas');
  },
  async play(h, tv, phones, opt = {}){
    let S;
    for (let r = 0; r < 20; r++){
      S = await this.round(tv, phones, opt);
      await tv.page.click('#next');
      S = await waitS(tv, x => x.phase === 'final' || x.phase === 'draw' || x.phase === 'play', 'Petit Bac : manche suivante ou podium');
      if (S.phase === 'final') return {S};
    }
    throw new Error('Petit Bac : pas de podium');
  },
  async again(tv){ await tv.page.click('#lobby'); return waitS(tv, S => S.phase === 'lobby', 'Petit Bac : retour au salon') }
};

/* ---------------- KIRUKKAL ! ---------------- */
G.kirukkal = {
  label:'KIRUKKAL', min:2, end:S => S.phase === 'end', lobby:S => S.phase === 'lobby',
  tv: h => '/kirukkal/?fast&' + h.q2, phone: (h, code) => '/kirukkal/?c=' + code + '&fast&' + h.q2 + frag(h, code),
  async open(h, tv){ await tv.page.goto(h.B + this.tv(h)); await tv.page.click('[data-a=host]'); return lien(h, tv, (await waitS(tv, S => S.__code, 'Kirukkal : salle créée')).__code) },
  async join(d, name, i){
    await d.page.locator('[data-a=lang][data-v=fr]').click();
    const a = d.page.locator('[data-a=av]'); await a.first().waitFor(); await a.nth(i % (await a.count())).click();
    await d.page.fill('#namein', name); await d.page.locator('[data-a=go]').click();
  },
  async start(tv){ await tv.page.locator('[data-a=start]').click() },
  score: p => p.score || 0,
  async play(h, tv, phones, opt = {}){
    const t0 = Date.now(); let rounds = 0, lastN = -1, drew = false;
    for (;;){
      const S = await state(tv);
      if (S.phase === 'end') return {S, rounds};
      assert(Date.now() - t0 < (opt.ms || 420000), 'Kirukkal : partie non terminée (phase ' + S.phase + ')');
      const R = S.R, by = id => phones.find(d => d.name === (S.players.find(p => p.id === id) || {}).name);
      if (S.phase === 'choose' && R){ const d = by(R.drawers[0]); if (d) await d.page.evaluate(() => { const b = document.querySelector('[data-a=choose]'); b && b.click() }) }
      else if (S.phase === 'draw' && R && R.word){
        if (R.n !== lastN){ lastN = R.n; rounds++; drew = false }
        if (!drew && opt.draw){ drew = true; const d = by(R.drawers[0]); if (d) await opt.draw(d, S) }
        const word = R.word.fr[0];
        const guessers = phones.filter(d => { const p = S.players.find(x => x.name === d.name); return p && !R.drawers.includes(p.id) && !R.found[p.id] && !(opt.silent || []).includes(d.name) });
        await all(guessers, w => { const i = document.querySelector('#guess'), f = document.querySelector('#gform'); if (i && f){ i.value = w; f.requestSubmit() } else { const pk = document.querySelector('[data-a=pk]'); pk && pk.click() } }, word);
        if (opt.each) await opt.each(S);
      }
      await sleep(300);
    }
  },
  async again(tv){ await tv.page.evaluate(() => { const b = document.querySelector('[data-a=again]'); b && b.click() }); return waitS(tv, S => S.phase === 'lobby', 'Kirukkal : retour au salon') }
};

/* ---------------- BIBLE FAMILY GAMES (Bible Quiz pour la charge) ---------------- */
G.bible = {
  label:'BIBLE FAMILY', min:1, end:S => S.phase === 'final', lobby:S => S.phase === 'lobby' || S.phase === 'setup',
  tv: h => '/bible-games/?fast&' + h.q1, phone: (h, code) => '/bible-games/?p=' + code + '&fast&' + h.q1 + frag(h, code),
  async open(h, tv){
    await tv.page.goto(h.B + '/bible-games/?fast&' + h.q1); await tv.page.evaluate(() => sessionStorage.setItem('bfg-intro', '1')); await tv.page.goto(h.B + this.tv(h));
    await tv.page.click('[data-a=create]'); const code = (await waitS(tv, S => S.__code, 'Bible : salle créée')).__code;
    await until(() => tv.page.evaluate(() => /#k=/.test(window.__bfgHost && window.__bfgHost.lien ? window.__bfgHost.lien() : '')), 'Bible : lien du QR code', 5000).catch(() => {});
    return lien(h, tv, code);
  },
  async join(d, name, i){ await d.page.fill('#nm', name); await d.page.click(`.avpick button:nth-child(${(i % 16) + 1})`); await d.page.click('[data-a=go]') },
  async start(tv, opt = {}){
    const id = opt.game || 'bible-quiz';
    await tv.page.click(`.gcard[data-id=${id}] [data-a=play]`); await tv.page.waitForSelector('[data-a=start]');
    for (const [k, v] of Object.entries(opt.sets || {})) await tv.page.click(`[data-a=set][data-k=${k}][data-v="${v}"]`).catch(() => {});
    await tv.page.click(`[data-a=langmode][data-v=${opt.lang || 'fr'}]`); await tv.page.click('[data-a=start]');
  },
  score: p => p.score || 0,
  async play(h, tv, phones, opt = {}){
    const t0 = Date.now(); let q = 0, lastQ = null;
    for (;;){
      const S = await state(tv);
      if (S.phase === 'final') return {S, questions:q};
      assert(Date.now() - t0 < (opt.ms || 300000), 'Bible : partie non terminée');
      const key = S.G && (S.G.i != null ? S.G.i : S.G.n); if (S.G && S.G.sub === 'question' && key !== lastQ){ lastQ = key; q++ }
      await all(opt.silent ? phones.filter(d => !opt.silent.includes(d.name)) : phones, () => { const b = [...document.querySelectorAll('[data-ans]')].filter(x => !x.disabled); if (b.length) b[Math.floor(Math.random() * b.length)].click() });
      if (opt.each) await opt.each(S);
      await tv.page.evaluate(() => { const S = window.__bfgHost.S; if (S.G && S.G.sub !== 'question'){ const b = document.querySelector('header [data-a=next]') || document.querySelector('[data-a=next]'); b && b.click() } });
      await sleep(350);
    }
  },
  async again(tv){ await tv.page.click('[data-a=lobby]'); return waitS(tv, S => S.phase === 'lobby', 'Bible : retour au salon') }
};

/* Rechargement de la télé en pleine partie, puis reprise de la même salle. */
G.chut.resume = async tv => { await tv.page.reload(); await tv.page.click('#resume') };
G.kallan.resume = async tv => { await tv.page.reload() };                                   // ?tv=CODE : reprise automatique
G.petitbac.resume = async tv => { await tv.page.reload(); await tv.page.click('#resume') };
G.kirukkal.resume = async tv => { await tv.page.reload(); await tv.page.click('[data-a=resume]'); await sleep(800); await tv.page.evaluate(() => { const S = window.__game.state(); if (S.paused){ const b = document.querySelector('[data-a=pause]'); b && b.click() } }) };
G.bible.resume = async tv => { await tv.page.reload(); await tv.page.click('[data-a=resume]'); await sleep(800); await tv.page.evaluate(() => { const b = document.querySelector('.pausebar'); b && b.click() }) };
/* Bouton « Terminer la partie » de la télé (ferme le salon pour tous). */
const endDock = async tv => { await tv.page.evaluate(() => document.querySelector('[data-pr-dend]').click()); await tv.page.click('.pr-confirm [data-yes]') };
G.chut.close = G.kallan.close = G.petitbac.close = G.kirukkal.close = endDock;
G.bible.close = async tv => { await tv.page.evaluate(() => window.__bfgHost.closeRoom()) };
/* Bouton « Quitter la partie » d'un téléphone. */
const quitPhone = async d => { await d.page.evaluate(() => document.querySelector('[data-pr-quit]').click()); await d.page.click('.pr-confirm [data-yes]') };
G.chut.quit = G.kallan.quit = G.petitbac.quit = G.kirukkal.quit = G.bible.quit = quitPhone;
module.exports = {G, state, waitS, all, isOn, names, joinAll, lien, frag};

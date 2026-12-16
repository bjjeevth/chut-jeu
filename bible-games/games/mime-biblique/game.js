/* =====================================================================
   JEU 4 — MIME BIBLIQUE
   À chaque tour, un joueur (le « mime ») reçoit une carte SECRÈTE sur son téléphone.
   Il la mime sans parler ; les autres choisissent la bonne réponse parmi 6 sur leur
   téléphone (une seule tentative). En équipes : seule l'équipe du mime devine.
   Points : devineur = 50 à 100 selon la rapidité ; mime = 30 par joueur qui trouve.
   La télé n'affiche jamais la carte avant la révélation ; le mime ne voit pas les réponses.
   Sous-phases : ready (le mime regarde sa carte) → mime (chrono) → reveal → (tour suivant)
   ===================================================================== */
(function(){
const BFG = window.BFG, esc = BFG.esc;
const ST = () => window.BFG_STORIES || {}, PS = () => window.BFG_PERSONNAGES || [], MI = () => window.BFG_MIMES || [], LIB = () => window.BFGC || null;
/* Paquet de cartes : « actions et scènes » (content/mimes*.js, niveaux 1 à 3), personnages et histoires.
   facile = cartes de niveau 1 ; actions = toutes les cartes de mimes*.js ; tout = tout ; difficile = niveau 3 + personnages + histoires. */
function deck(kind){
  const all = MI().map((m, i) => ({id:m.id || 'a' + i, cat:'act', l:m.l || 1, e:m.e, w:m.w, ref:m.ref, st:m.st}));
  if (kind === 'actions') return all;
  const easy = all.filter(c => c.l === 1), act = kind === 'facile' ? (easy.length >= 12 ? easy : all) : kind === 'difficile' ? all.filter(c => c.l === 3) : all;
  const per = PS().map(p => ({id:'p' + p.id, cat:'per', e:p.e, w:p.n, ref:p.ref}));
  const his = Object.entries(ST()).map(([k, s]) => ({id:'h' + k, cat:'his', e:((window.BFG_EMOJI || []).find(x => x.s === k) || {e:'📖'}).e, w:s.n, ref:s.ref}));
  return kind === 'facile' ? act : act.concat(per, his);
}
const CAT = {act:'Action', per:'Personnage', his:'Histoire'};
function eligible(ctx){
  const G = ctx.G, m = ctx.byId(G.mimer);
  return ctx.online().filter(p => p.id !== G.mimer && (!ctx.S.teams || !m || p.team === m.team));
}
function nextMimer(ctx){
  const G = ctx.G, on = ctx.online(); if (!on.length) return null;
  if (ctx.S.teams){
    // on alterne les équipes, et dans chaque équipe les joueurs à tour de rôle
    const teams = [...new Set(on.map(p => p.team))].sort();
    const t = teams[G.turn % teams.length], mem = on.filter(p => p.team === t);
    const n = (G.tcount[t] = (G.tcount[t] || 0) + 1);
    return mem[(n - 1) % mem.length];
  }
  const order = on.slice().sort((a, b) => (G.done[a.id] || 0) - (G.done[b.id] || 0) || a.joined - b.joined);
  return order[0];
}
function newCard(ctx){
  const G = ctx.G;
  let pool = G.deck.filter(c => !G.used.includes(c.id));
  if (!pool.length){ G.used = []; pool = G.deck.slice() }
  // d'abord les cartes jamais jouées sur cet écran (mémoire du navigateur)
  if (LIB()) pool = LIB().fresh('mime-biblique:' + (ctx.set.cards || 'tout'), pool, 1);
  const card = BFG.pick(pool); G.used.push(card.id);
  if (LIB()) LIB().seen('mime-biblique:' + (ctx.set.cards || 'tout'), card.id);
  const same = BFG.shuffle(G.deck.filter(c => c.cat === card.cat && c.id !== card.id)).slice(0, 5);
  const opts = BFG.shuffle([card, ...same]);
  G.card = card; G.opts = opts.map(c => c.w); G.correct = opts.indexOf(card); G.ans = {};
}
function turn(ctx){
  const G = ctx.G;
  if (G.turn >= G.turns){ ctx.finish(); return }
  const m = nextMimer(ctx); if (!m){ ctx.finish(); return }
  G.mimer = m.id; G.done[m.id] = (G.done[m.id] || 0) + 1; G.passes = 0;
  newCard(ctx);
  G.sub = 'ready'; G.key = 't' + G.turn + 'ready'; G.ticking = false; G.mood = 'quiz'; G.closing = false;
  ctx.resetGains(); ctx.timer(25); ctx.sfx('round'); ctx.push();
}
function go(ctx){
  const G = ctx.G; G.sub = 'mime'; G.key = 't' + G.turn + 'mime'; G.ticking = true; G.ans = {}; G.closing = false;
  ctx.timer(+ctx.set.time); ctx.music('suspense'); ctx.sfx('round'); ctx.push();
}
function reveal(ctx){
  const G = ctx.G, tot = ctx.S.timer.total || 1, mimer = ctx.byId(G.mimer);
  ctx.stopTimer(); G.sub = 'reveal'; G.key = 't' + G.turn + 'reveal'; G.ticking = false; G.mood = 'reveal'; G.res = {};
  let found = 0;
  for (const p of ctx.players()){
    const a = G.ans[p.id]; if (!a){ continue }
    const ok = a.v === G.correct, pts = ok ? Math.round((50 + 50 * Math.max(0, 1 - a.t / tot)) / 5) * 5 : 0;
    G.res[p.id] = {ok, pts}; if (ok){ found++; ctx.award(p, pts) }
  }
  if (mimer && found){ const mp = found * 30; ctx.award(mimer, mp); G.res[mimer.id] = {ok:true, pts:mp, mimer:true} }
  G.found = found;
  ctx.music(null); ctx.sfx(found ? 'good' : 'bad'); ctx.say(G.card.w);
  ctx.timer(10); ctx.push();
}
const allIn = ctx => { const el = eligible(ctx); return el.length > 0 && el.every(p => ctx.G.ans[p.id]) };

BFG.registerGame({
  id:'mime-biblique',
  settings:[
    {k:'cards', label:'Cartes', opts:[{v:'facile', l:'Faciles : gestes simples (enfants)'}, {v:'actions', l:'Actions et scènes (tous niveaux)'}, {v:'tout', l:'Tout mélangé'}, {v:'difficile', l:'Difficiles : scènes, personnages, histoires'}]},
    {k:'turns', label:'Nombre de tours', opts:[{v:'all', l:'Chacun mime une fois'}, {v:6, l:'6'}, {v:10, l:'10'}, {v:16, l:'16'}]},
    {k:'time', label:'Temps pour mimer', opts:[45, 60, 90].map(v => ({v, l:v + ' s'}))},
    {k:'pass', label:'Cartes passées par tour', opts:[{v:0, l:'Aucune'}, {v:1, l:'1'}, {v:2, l:'2'}]}
  ],
  defaults:{cards:'tout', turns:'all', time:60, pass:1},
  start(ctx){
    const d = deck(ctx.set.cards);
    ctx.G = {deck:d, used:[], turn:0, turns: ctx.set.turns === 'all' ? ctx.online().length : +ctx.set.turns, done:{}, tcount:{}, music:'calm'};
    turn(ctx);
  },
  onTimer(ctx){
    const G = ctx.G; if (!G) return;
    if (G.sub === 'ready') go(ctx);
    else if (G.sub === 'mime') reveal(ctx);
    else if (G.sub === 'reveal'){ G.turn++; turn(ctx) }
  },
  onNext(ctx){ this.onTimer(ctx) },
  onPresence(ctx){
    const G = ctx.G; if (!G) return;
    if (G.sub === 'mime' && !G.closing && allIn(ctx)){ G.closing = true; ctx.timer(.8, ctx.S.timer.total / 1000) }
    // le mime s'est déconnecté avant de commencer : on passe à quelqu'un d'autre
    const m = ctx.byId(G.mimer); if (G.sub === 'ready' && (!m || !m.connected)) setTimeout(() => { if (ctx.G === G && G.sub === 'ready' && !(ctx.byId(G.mimer) || {}).connected){ G.done[G.mimer]--; turn(ctx) } }, 8000);
  },
  onAction(ctx, p, m){
    const G = ctx.G; if (!G || ctx.paused) return;
    if (p.id === G.mimer){
      if (m.a === 'go' && G.sub === 'ready'){ go(ctx); return }
      if (m.a === 'pass' && (G.sub === 'ready' || G.sub === 'mime') && G.passes < +ctx.set.pass){ G.passes++; newCard(ctx); G.key += 'p'; ctx.sfx('click'); ctx.push(); return }
      return;
    }
    if (m.a !== 'ans' || G.sub !== 'mime' || G.closing || G.ans[p.id]) return;
    if (!eligible(ctx).includes(p)) return;
    if (!Number.isInteger(m.v) || m.v < 0 || m.v >= G.opts.length) return;
    G.ans[p.id] = {v:m.v, t:(ctx.S.timer.total || 1) - ctx.timeLeft()};
    ctx.sfx('click'); this.onPresence(ctx); ctx.push();
  },
  tv(ctx){
    const G = ctx.G, M = ctx.mode, L = o => BFG.bi(o, M), m = ctx.byId(G.mimer) || {name:'?', av:'❔', color:'#fff'}, el = eligible(ctx);
    const team = ctx.S.teams && m.team != null ? BFG.TEAMS[m.team] : null;
    const head = `<div class="row center"><span class="chip">🎭 Tour ${G.turn + 1} / ${G.turns}</span>${team ? `<span class="chip" style="background:${team.c};color:var(--ink)">${team.e} Équipe ${esc(team.fr)} devine</span>` : ''}</div>`;
    if (G.sub === 'ready') return `${head}<div class="big enter">C'est au tour de</div>${BFG.avatar(m, 'pop big1')}
      <div class="panel">🤫 ${esc(m.name)} regarde sa carte secrète sur son téléphone, puis appuie sur « Je commence ».<br><span class="dim">Interdit de parler, de montrer du doigt un objet ou d'écrire !</span></div>${BFG.ring('clamp(70px,7vw,110px)')}`;
    if (G.sub === 'mime'){
      const n = el.filter(p => G.ans[p.id]).length;
      return `${head}<div class="mimebig enter">🤫🎭</div><div class="big">${esc(m.name)} mime…</div>
        <div class="panel" style="font-size:clamp(18px,1.8vw,28px)">📱 ${team ? 'Équipe ' + esc(team.fr) + ' : devinez' : 'Devinez'} sur votre téléphone (une seule tentative)</div>
        <div class="row center" style="gap:24px">${BFG.ring('clamp(90px,9vw,150px)')}<div class="pls">${el.map(p => BFG.avatar(p, (p.connected ? '' : 'off ') + (G.ans[p.id] ? 'ok' : ''), G.ans[p.id] ? '<span class="badge">✅</span>' : '')).join('')}</div><span class="chip">📨 ${n} / ${el.length}</span></div>`;
    }
    return `${head}<div class="big enter">La carte était :</div><div class="card-reveal enter"><div class="e">${esc(G.card.e)}</div><div>${L(G.card.w)}</div><div class="dim small">${CAT[G.card.cat]} · 📖 ${esc(G.card.ref.fr)}</div></div>
      <div class="big">${G.found ? `🎉 ${G.found} joueur${G.found > 1 ? 's ont' : ' a'} trouvé !` : '😅 Personne n\'a trouvé'}</div>
      <div class="pls">${[m, ...el.filter(p => G.res[p.id])].map(p => { const r = G.res[p.id] || {}; return BFG.avatar(p, r.ok ? 'ok' : 'bad', r.pts ? `<span class="gain">+${r.pts}${r.mimer ? ' 🎭' : ''}</span>` : '') }).join('')}</div>`;
  },
  phoneState(ctx, p){
    const G = ctx.G, isM = p.id === G.mimer, m = ctx.byId(G.mimer) || {};
    const can = !isM && eligible(ctx).includes(p);
    return {key:'t' + G.turn + (isM ? 'm' + G.passes : ''), sub:G.sub, turn:G.turn + 1, turns:G.turns, isM, mimer:{name:m.name, av:m.av, color:m.color},
      card: isM || G.sub === 'reveal' ? {e:G.card.e, w:G.card.w, cat:CAT[G.card.cat]} : null,
      passLeft: isM ? +ctx.set.pass - G.passes : 0,
      opts: can && G.sub === 'mime' ? G.opts : null, can, mine: G.ans[p.id] ? G.ans[p.id].v : null,
      res: G.sub === 'reveal' ? G.res[p.id] || null : null, found:G.found};
  },
  phone(v, P){
    const esc = P.esc, head = `<div class="row center"><span class="chip">🎭 Tour ${v.turn} / ${v.turns}</span></div>`;
    if (v.isM){
      if (v.sub === 'reveal') return `${head}<div class="big">🎭 Bravo !</div><div class="result ${v.found ? 'good' : 'none'}"><div class="e">${v.found ? '🎉' : '😅'}</div><div class="big">${v.found ? v.found + ' joueur(s) ont trouvé' : 'Personne n\'a trouvé'}</div>${v.res && v.res.pts ? `<div class="pts">+${v.res.pts}</div>` : ''}</div>`;
      const card = `<div class="card-secret ${P.local.hide ? 'hidden' : ''}" data-a2="toggle"><div class="dim small">🤫 Ta carte secrète · ${esc(v.card.cat)}</div>${P.local.hide ? '<div class="big">👆 Touche pour voir</div>' : `<div class="e">${esc(v.card.e)}</div><div class="w">${P.TX(v.card.w)}</div>`}</div>`;
      return `${head}${card}${v.sub === 'mime' ? BFG.bar() : ''}
        <div class="act">${v.sub === 'ready' ? `<button class="gold" data-a2="go">▶ Je commence à mimer</button>` : '<div class="chip">🤫 Mime sans parler !</div>'}
        ${v.passLeft > 0 ? `<button class="ghost" data-a2="pass">🔄 Passer cette carte (${v.passLeft})</button>` : ''}
        <button class="small ghost" data-a2="toggle">${P.local.hide ? '👁️ Montrer' : '🙈 Cacher'} la carte</button></div>`;
    }
    const who = `<div class="row center">${BFG.avatar({...v.mimer, id:'m'}, '')}</div>`;
    if (v.sub === 'ready') return `${head}${who}<div class="big">${esc(v.mimer.name)} va mimer</div><p class="hint">👀 Regarde ${esc(v.mimer.name)}${v.can ? ' : tu pourras deviner sur ton téléphone.' : '. Ce tour, c\'est une autre équipe qui devine.'}</p>`;
    if (v.sub === 'mime'){
      if (!v.can) return `${head}${who}<div class="big">🍿 Regarde le mime</div><p class="hint">Ce tour, c'est l'équipe du mime qui devine.</p>${BFG.bar()}`;
      const answered = v.mine !== null && v.mine !== undefined;
      return `${head}<div class="big">Que mime ${esc(v.mimer.name)} ?</div>${BFG.bar()}${answered ? `<div class="chip" style="background:var(--mint);color:var(--ink)">✔ Réponse envoyée</div>` : ''}
        <div class="popts">${v.opts.map((o, i) => { const s = BFG.OPT_STYLE[i % 4]; return `<div class="popt ${answered ? v.mine === i ? 'chosen' : 'dim' : ''}"><button class="pick" style="--c:${s.c}" data-ans="${i}" ${answered ? 'disabled' : ''}><span>${P.TX(o)}</span></button></div>` }).join('')}</div>`;
    }
    const r = v.res;
    return `${head}<div class="card-reveal"><div class="e">${esc(v.card.e)}</div><div>${P.TX(v.card.w)}</div><div class="dim small">${esc(v.card.cat)}</div><div>${P.listen('w')}</div></div>
      ${r ? `<div class="result ${r.ok ? 'good' : 'bad'}"><div class="e">${r.ok ? '🎉' : '😕'}</div>${r.ok ? `<div class="pts">+${r.pts}</div>` : '<div class="big">Raté…</div>'}</div>` : ''}`;
  },
  phoneBind(root, P){
    const v = P.st.view;
    root.querySelectorAll('[data-a2]').forEach(b => b.onclick = e => {
      e.stopPropagation(); const a = b.dataset.a2;
      if (a === 'toggle'){ P.local.hide = !P.local.hide; P.render(); return }
      BFG.audio.sfx('click'); P.send({a});
    });
    root.querySelectorAll('[data-ans]').forEach(b => b.onclick = () => {
      if (P.local.sent) return; P.local.sent = true; const i = +b.dataset.ans;
      BFG.audio.sfx('sent'); BFG.buzz([40]); P.send({a:'ans', v:i}); v.mine = i; P.render();
    });
    P.bindSay(root, k => k === 'w' && v.card ? v.card.w : null);
  }
});
})();

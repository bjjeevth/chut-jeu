/* =====================================================================
   BIBLE FAMILY GAMES — moteur de « manches à réponse » commun à
   Bible Emoji, Qui suis-je ?, Bible Mystère et Vrai ou Faux.
   (Bible Quiz garde son propre fichier, inchangé dans ses règles.)

   Déroulement d'une manche (S.G.sub) :
     intro (3 s) → ask (chrono, étapes d'indices) → reveal (réponse + explication + référence)
     → board (classement) → manche suivante… → classement final.
   Étapes : pendant le chrono, l'écran dévoile de plus en plus d'aide (indice, image moins floue…).
   Plus on répond tôt (étape basse), plus on marque : base × mult[étape] + bonus de rapidité.
   Le téléphone ne reçoit JAMAIS la bonne réponse avant la révélation.

   cfg : {
     id, icon, unit:'Émoji'|…, settings:[…], defaults:{…},
     items(set)           → liste d'objets de contenu (déjà filtrés/mélangés)
     prepare(src, set)    → {opts?, correct, expl, ref, check, level, …} (opts mélangées)
     kind                 'opts' (4 propositions) | 'vf' (vrai/faux)
     stageAt(q)           → fractions de temps où chaque étape commence, ex. [0, .5]
     mult                 → multiplicateur de points par étape, ex. [1, .6]
     tvPrompt(ctx, q, G, stage, open)   → HTML du centre de l'écran TV
     phonePrompt(v, P)    → HTML du haut de l'écran téléphone (v.stage, v.p = données publiques)
     pub(q, stage, open)  → données publiques de la manche envoyées aux téléphones
     sayAt(q, stage)      → texte {fr,ta} à lire à voix haute au début d'une étape
     timeOf(set)          → durée du chrono ; rafale(set) → vrai si mode rafale
   }
   ===================================================================== */
(function(){
const BFG = window.BFG, esc = BFG.esc;
const LV = {1:'Facile (enfants)', 2:'Moyen', 3:'Difficile (adultes)'};
BFG.LV = LV;

BFG.makeRoundGame = function(cfg){
  let hostCtx = null;
  const rafale = set => !!(cfg.rafale && cfg.rafale(set));
  const stageAt = q => (cfg.stageAt ? cfg.stageAt(q) : [0]);
  const multOf = (q, i) => { const m = typeof cfg.mult === 'function' ? cfg.mult(q) : (cfg.mult || [1]); return m[Math.min(i, m.length - 1)] };

  // Les étapes avancent avec le temps : on vérifie 4 fois par seconde.
  setInterval(() => {
    const ctx = hostCtx; if (!ctx || ctx.S.phase !== 'play' || ctx.S.gameId !== cfg.id) return;
    const G = ctx.G; if (!G || G.sub !== 'ask' || !G.q || ctx.paused) return;
    const st = stageNow(ctx);
    if (st !== G.stage){ G.stage = st; ctx.sfx('round'); if (cfg.sayAt){ const o = cfg.sayAt(G.q, st); if (o) ctx.say(o) } ctx.push() }
  }, 250);
  function stageNow(ctx){
    const at = stageAt(ctx.G.q), tot = ctx.S.timer.total || 1, f = (tot - ctx.timeLeft()) / tot;
    let s = 0; at.forEach((a, i) => { if (f >= a) s = i }); return s;
  }

  function pickItems(ctx){
    const set = ctx.set;
    let all = cfg.items(set);
    let pool = all.filter(x => set.level === 'mix' || !set.level || x.level === +set.level);
    const count = +set.count || 10;
    if (pool.length < count) pool = pool.concat(BFG.shuffle(all.filter(x => !pool.includes(x))).sort((a, b) => Math.abs((a.level || 2) - (+set.level || 2)) - Math.abs((b.level || 2) - (+set.level || 2))).slice(0, count - pool.length));
    let list = BFG.shuffle(pool).slice(0, count);
    if (set.level === 'mix') list.sort((a, b) => (a.level || 1) - (b.level || 1));
    return list;
  }
  function intro(ctx){
    const G = ctx.G;
    G.q = cfg.prepare(G.list[G.i], ctx.set);
    G.sub = 'intro'; G.ans = {}; G.res = null; G.stage = 0; G.ticking = false; G.mood = 'quiz'; G.closing = false;
    G.key = 'r' + G.i + 'intro';
    ctx.resetGains();
    if (rafale(ctx.set) && G.i > 0){ ask(ctx); return }
    ctx.timer(rafale(ctx.set) ? 3 : 3); ctx.sfx('round'); ctx.push();
  }
  function ask(ctx){
    const G = ctx.G;
    G.sub = 'ask'; G.ans = {}; G.res = null; G.stage = 0; G.closing = false; G.ticking = true; G.key = 'r' + G.i + 'ask';
    ctx.resetGains();
    ctx.timer(cfg.timeOf ? cfg.timeOf(ctx.set) : +ctx.set.time || 20); ctx.music('quiz'); ctx.sfx('round');
    if (cfg.sayAt){ const o = cfg.sayAt(G.q, 0); if (o) ctx.say(o) }
    ctx.push();
  }
  function isRight(q, v){ return v === q.correct }
  function reveal(ctx){
    const G = ctx.G, set = ctx.set, q = G.q, tot = ctx.S.timer.total || 1, base = +set.base || 100;
    ctx.stopTimer();
    G.sub = 'reveal'; G.ticking = false; G.mood = 'reveal'; G.key = 'r' + G.i + 'reveal'; G.res = {};
    let streakBonus = rafale(set);
    for (const p of ctx.players()){
      const a = G.ans[p.id];
      if (!a){ G.res[p.id] = {ok:false, pts:0, none:true}; if (streakBonus) G.streak[p.id] = 0; continue }
      const ok = isRight(q, a.v);
      let pts = 0;
      if (ok){
        pts = base * multOf(q, a.st);
        if (set.speed !== 'off') pts += base * .5 * Math.max(0, 1 - a.t / tot);
        if (streakBonus){ G.streak[p.id] = (G.streak[p.id] || 0) + 1; if (G.streak[p.id] >= 3) pts += base * .25 }
        pts = Math.round(pts / 5) * 5;
      } else if (streakBonus) G.streak[p.id] = 0;
      G.res[p.id] = {ok, pts, streak: streakBonus ? G.streak[p.id] : 0};
      ctx.award(p, pts);
    }
    ctx.music(null); ctx.sfx('reveal');
    setTimeout(() => { if (ctx.G === G && G.sub === 'reveal') ctx.sfx(Object.values(G.res).some(r => r.ok) ? 'good' : 'bad') }, 700);
    if (!rafale(set)) ctx.say(q.expl);
    if (set.auto !== 'off') ctx.timer(rafale(set) ? 4 : 12);
    ctx.push();
  }
  function board(ctx){
    const G = ctx.G;
    if (rafale(ctx.set) && (G.i + 1) % 5 && G.i + 1 < G.list.length){ next(ctx); return }
    G.sub = 'board'; G.key = 'r' + G.i + 'board'; G.mood = 'quiz';
    ctx.sfx('points');
    if (ctx.set.auto !== 'off') ctx.timer(G.i + 1 >= G.list.length ? 5 : 7);
    ctx.push();
  }
  function next(ctx){
    const G = ctx.G; G.i++;
    if (G.i >= G.list.length){ ctx.finish(); return }
    intro(ctx);
  }
  const allAnswered = ctx => { const on = ctx.online(); return on.length > 0 && on.every(p => ctx.G.ans[p.id]) };

  const common = [
    {k:'level', label:'Difficulté', opts:[{v:'mix', l:'Progressive'}, {v:1, l:LV[1]}, {v:2, l:LV[2]}, {v:3, l:LV[3]}]},
    {k:'count', label:'Nombre de manches', opts:(cfg.counts || [5,10,15,20]).map(v => ({v, l:String(v)}))},
    ...(cfg.noTime ? [] : [{k:'time', label:'Temps de réponse', opts:(cfg.times || [15,20,30,45]).map(v => ({v, l:v + ' s'}))}]),
    {k:'base', label:'Points par bonne réponse', opts:[50,100,200].map(v => ({v, l:String(v)}))},
    {k:'speed', label:'Bonus de rapidité', opts:[{v:'on', l:'Oui'}, {v:'off', l:'Non'}]},
    {k:'auto', label:'Enchaînement', opts:[{v:'on', l:'Automatique'}, {v:'off', l:'Bouton Suivant'}]}
  ];

  const game = {
    id: cfg.id,
    settings: [...(cfg.settings || []), ...common],
    defaults: Object.assign({level:'mix', count:10, time:20, base:100, speed:'on', auto:'on'}, cfg.defaults || {}),
    start(ctx){
      hostCtx = ctx;
      const list = pickItems(ctx);
      if (!list.length){ BFG.toast('Aucun contenu pour ces réglages.'); ctx.S.phase = 'setup'; return }
      ctx.G = {list, i:0, streak:{}};
      intro(ctx);
    },
    onTimer(ctx){
      hostCtx = ctx; const G = ctx.G; if (!G) return;
      if (G.sub === 'intro') ask(ctx);
      else if (G.sub === 'ask') reveal(ctx);
      else if (G.sub === 'reveal') board(ctx);
      else if (G.sub === 'board') next(ctx);
    },
    onNext(ctx){ this.onTimer(ctx) },
    onPresence(ctx){
      const G = ctx.G;
      if (G && G.sub === 'ask' && !G.closing && allAnswered(ctx)){ G.closing = true; ctx.timer(.8, ctx.S.timer.total / 1000) }
    },
    onAction(ctx, p, m){
      const G = ctx.G;
      if (!G || m.a !== 'ans' || G.sub !== 'ask' || G.closing || ctx.paused || G.ans[p.id]) return;
      const v = m.v, q = G.q;
      if (cfg.kind === 'vf'){ if (v !== 0 && v !== 1) return }
      else if (!Number.isInteger(v) || v < 0 || v >= q.opts.length) return;
      const tot = ctx.S.timer.total || 1;
      G.ans[p.id] = {v, t: tot - ctx.timeLeft(), st: G.stage || 0};
      ctx.sfx('click'); this.onPresence(ctx); ctx.push();
    },
    tvAction(ctx, d){ if (d.g === 'replay' && ctx.G && ctx.G.q && cfg.sayAt) ctx.say(cfg.sayAt(ctx.G.q, ctx.G.stage || 0)) },

    tv(ctx){
      hostCtx = ctx;
      const G = ctx.G, q = G.q, M = ctx.mode, L = o => BFG.bi(o, M), F = BFG.F, players = ctx.players();
      const open = G.sub === 'reveal' || G.sub === 'board';
      const head = `<div class="row center" style="width:100%"><span class="chip">${cfg.icon} ${esc(cfg.unit)} ${G.i + 1} / ${G.list.length}</span>
        ${q.level ? `<span class="chip">⭐ ${esc(LV[q.level])}</span>` : ''}${rafale(ctx.set) ? '<span class="chip ev">⚡ Rafale</span>' : ''}
        ${M === 'mix' && (!q.check || q.check.ta !== 'ok') ? '<span class="chip warn">⚠️ tamoul à vérifier</span>' : ''}</div>`;
      if (G.sub === 'intro') return `${head}<div class="big enter" style="font-size:clamp(60px,9vw,150px)">${cfg.icon}</div>
        <div class="big enter">${esc(cfg.unit)} ${G.i + 1}</div>${cfg.introNote ? `<p class="rules">${esc(cfg.introNote)}</p>` : ''}${BFG.ring('clamp(80px,9vw,140px)')}`;
      if (G.sub === 'board'){
        const rk = BFG.rank(players), teams = BFG.rank(ctx.teamList());
        return `<h2 class="big enter">📊 ${F('ranking')}</h2>
          ${teams.length ? `<div class="teams">${teams.map(t => `<div class="team enter" style="--tc:${t.c}"><h3>${t.rk === 1 ? '👑' : ''}${t.e} ${esc(t.fr)}<span class="sc">${t.score}</span></h3><div class="dim">+${t.gain}</div></div>`).join('')}</div>` : ''}
          <div class="board">${rk.slice(0, 10).map((p, i) => `<div class="r ${p.rk === 1 ? 'top' : ''}" style="animation-delay:${i * .08}s"><span class="rk">${p.rk}</span><div class="av" style="--c:${p.color}">${p.av}</div>${p.team != null && BFG.TEAMS[p.team] ? BFG.TEAMS[p.team].e : ''} ${esc(p.name)}<span class="plus">${p.gain ? '+' + p.gain : ''}</span><span class="pts">${p.score}</span></div>`).join('')}</div>
          <div class="dim">${G.i + 1 < G.list.length ? `Suivant : ${esc(cfg.unit)} ${G.i + 2} / ${G.list.length}` : '🏁'}</div>`;
      }
      const prompt = cfg.tvPrompt(ctx, q, G, G.stage || 0, open);
      const voters = i => !open ? '' : `<span class="cnt">${players.filter(p => G.ans[p.id] && G.ans[p.id].v === i).map(p => `<div class="av" style="--c:${p.color}" title="${esc(p.name)}">${p.av}</div>`).join('')}</span>`;
      const cls = i => !open ? '' : i === q.correct ? 'right' : 'fade';
      const opts = cfg.kind === 'vf'
        ? `<div class="opts" style="max-width:900px">${[['true','var(--o3)','✅'], ['false','var(--o0)','❌']].map(([k, c, e], i) => `<div class="opt ${cls(i)}" style="--c:${c};justify-content:center"><span>${e}</span>${F(k)}${voters(i)}</div>`).join('')}</div>`
        : `<div class="opts">${q.opts.map((o, i) => { const s = BFG.OPT_STYLE[i]; return `<div class="opt ${cls(i)}" style="--c:${s.c}"><span class="k">${s.s}</span>${L(o)}${voters(i)}</div>` }).join('')}</div>`;
      if (G.sub === 'ask'){
        const n = players.filter(p => G.ans[p.id]).length;
        return `${head}${prompt}${opts}
          <div class="row center" style="width:100%;gap:24px">${BFG.ring('clamp(80px,8vw,130px)')}
            <div class="pls">${players.map(p => BFG.avatar(p, (p.connected ? '' : 'off ') + (G.ans[p.id] ? 'ok' : ''), G.ans[p.id] ? '<span class="badge">✅</span>' : '')).join('')}</div>
            <span class="chip">📨 ${n} / ${ctx.online().length}</span></div>`;
      }
      return `${head}${prompt}${opts}
        ${q.expl ? `<div class="expl enter">💡 ${L(q.expl)}${q.ref ? `<br><span class="ref">📖 ${esc(q.ref.fr)}${M === 'mix' && q.ref.ta ? ' · ' + esc(q.ref.ta) : ''}</span>` : ''}</div>` : ''}
        <div class="pls">${players.map(p => { const r = G.res[p.id] || {}; return BFG.avatar(p, r.ok ? 'ok' : r.none ? 'off' : 'bad', r.ok ? `<span class="gain">+${r.pts}</span>` : '') }).join('')}</div>`;
    },

    phoneState(ctx, p){
      const G = ctx.G, q = G.q; if (!q) return null;
      const open = G.sub === 'reveal' || G.sub === 'board', mine = G.ans[p.id];
      const rk = BFG.rank(ctx.players()).find(x => x.id === p.id);
      return {key:'r' + G.i, sub:G.sub, n:G.i + 1, total:G.list.length, stage:G.stage || 0, kind:cfg.kind,
        p: G.sub === 'intro' ? null : cfg.pub(q, G.stage || 0, open),
        opts: G.sub === 'intro' ? null : q.opts || null, mine: mine ? mine.v : null,
        correct: open ? q.correct : null, res: open && G.res ? G.res[p.id] : null,
        expl: open ? q.expl : null, ref: open ? q.ref : null, rank: rk ? rk.rk : null, of: ctx.players().length,
        mult: G.sub === 'ask' ? Math.round(multOf(q, G.stage || 0) * 100) : null};
    },
    phone(v, P){
      const T = P.T, TX = P.TX, esc = P.esc;
      const head = `<div class="row center"><span class="chip">${cfg.icon} ${esc(cfg.unit)} ${v.n} / ${v.total}</span>${v.mult != null && v.mult < 100 ? `<span class="chip warn">💡 ${v.mult} % des points</span>` : ''}</div>`;
      if (v.sub === 'intro') return `${head}<div class="big enter" style="font-size:80px">${cfg.icon}</div><div class="big">${esc(T('lookTv'))}</div>`;
      const answered = v.mine !== null && v.mine !== undefined;
      const prompt = cfg.phonePrompt ? cfg.phonePrompt(v, P) : '';
      if (v.sub === 'ask'){
        const inp = v.kind === 'vf'
          ? `<div class="vf"><button class="t ${answered ? v.mine === 0 ? 'chosen' : 'dim' : ''}" data-ans="0" ${answered ? 'disabled' : ''}>✅<span>${esc(T('true'))}</span></button><button class="f ${answered ? v.mine === 1 ? 'chosen' : 'dim' : ''}" data-ans="1" ${answered ? 'disabled' : ''}>❌<span>${esc(T('false'))}</span></button></div>`
          : `<div class="popts">${v.opts.map((o, i) => { const s = BFG.OPT_STYLE[i]; return `<div class="popt ${answered ? v.mine === i ? 'chosen' : 'dim' : ''}"><button class="pick" style="--c:${s.c}" data-ans="${i}" ${answered ? 'disabled' : ''}><span class="k">${s.s}</span><span>${TX(o)}</span></button>${P.mode === 'mix' ? `<span class="say2">${P.listen('o' + i, true)}</span>` : `<button class="say" data-say="o${i}" data-l="fr" aria-label="Écouter">🔈</button>`}</div>` }).join('')}</div>`;
        return `${head}${prompt}${BFG.bar()}${answered ? `<div class="chip" style="background:var(--mint);color:var(--ink);font-size:20px">✔ ${esc(T('sent'))}</div>` : ''}${inp}`;
      }
      const r = v.res || {none:true};
      const right = v.kind === 'vf' ? esc(T(v.correct === 0 ? 'true' : 'false')) : TX(v.opts[v.correct]);
      return `${head}<div class="result ${r.ok ? 'good' : r.none ? 'none' : 'bad'} enter">
          <div class="e">${r.ok ? '🎉' : r.none ? '⌛' : '😕'}</div><div class="big">${esc(T(r.ok ? 'good' : r.none ? 'noAns' : 'bad'))}</div>
          ${r.ok ? `<div class="pts">+${r.pts}</div>` : ''}${r.streak >= 3 ? `<div class="chip ev">🔥 Série de ${r.streak} !</div>` : ''}</div>
        <div class="pq"><span class="small">${esc(T('answerWas'))}</span><br>${right}</div>
        ${v.expl ? `<div class="expl" style="font-size:18px">💡 ${TX(v.expl, false)}${v.ref ? `<br><span class="ref">📖 ${esc(v.ref.fr)}${P.mode === 'mix' && v.ref.ta ? ' · ' + esc(v.ref.ta) : ''}</span>` : ''}<div style="margin-top:6px">${P.listen('e')}</div></div>` : ''}
        ${v.rank ? `<div class="chip" style="font-size:20px">🏅 ${esc(T('rank'))} ${v.rank} / ${v.of}</div>` : ''}`;
    },
    phoneBind(root, P){
      const v = P.st.view;
      root.querySelectorAll('[data-ans]').forEach(b => b.onclick = () => {
        if (P.local.sent) return; P.local.sent = true;
        const i = +b.dataset.ans; BFG.audio.sfx('sent'); BFG.buzz([40]);
        P.send({a:'ans', v:i}); v.mine = i; P.render();
      });
      P.bindSay(root, k => k === 'e' ? v.expl : k[0] === 'o' ? v.opts[+k.slice(1)] : cfg.sayKey ? cfg.sayKey(v, k) : null);
    }
  };
  if (cfg.extend) Object.assign(game, cfg.extend);
  BFG.registerGame(game);
  return game;
};
})();

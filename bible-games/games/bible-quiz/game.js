/* =====================================================================
   JEU 1 — BIBLE QUIZ : LE GRAND DÉFI
   Utilise le moteur commun (shared/engine.js) : salle, joueurs, équipes,
   minuteur synchronisé, scores. Ce fichier ne contient que les règles du quiz,
   l'écran TV et l'écran téléphone de ce jeu.

   Déroulement d'une question (sous-phases de S.G.sub) :
     intro (3 s) → question (chrono) → reveal (bonne réponse + explication) → board (classement) → …
   Barème : base (configurable) + bonus de rapidité (jusqu'à +50 % de la base)
            × 2 pour la question bonus. Questions à indices : 100 % / 70 % / 40 % selon l'indice affiché.
   ===================================================================== */
(function(){
const BFG = window.BFG, esc = BFG.esc;
const C = () => window.BFG_CONTENT || {questions:[], themes:[]};
const TYPES = {
  qcm:    {e:'❓', fr:'Choix multiple', ta:'பல தேர்வு'},
  vf:     {e:'✅', fr:'Vrai ou faux', ta:'சரியா தவறா'},
  indices:{e:'🕵️', fr:'Indices', ta:'குறிப்புகள்'},
  image:  {e:'🖼️', fr:'Image', ta:'படம்'},
  audio:  {e:'🎧', fr:'Audio', ta:'ஒலி'},
  direct: {e:'✏️', fr:'Réponse directe', ta:'நேரடி பதில்'}
};
const CLUE_MULT = [1, .7, .4];
// 6 niveaux (content/questions-2.js remet les 56 premières questions sur cette échelle).
const lv = {1:{fr:'Débutant', ta:'தொடக்கம்'}, 2:{fr:'Facile', ta:'எளிது'}, 3:{fr:'Intermédiaire', ta:'நடுத்தரம்'}, 4:{fr:'Avancé', ta:'மேம்பட்டது'}, 5:{fr:'Expert', ta:'நிபுணர்'}, 6:{fr:'Challenge', ta:'சவால்'}};
const LIB = () => window.BFGC || null;

let hostCtx = null;   // contexte de la TV (pour faire apparaître les indices au fil du temps)
setInterval(() => {
  const ctx = hostCtx; if (!ctx || ctx.S.phase !== 'play' || ctx.S.gameId !== 'bible-quiz') return;
  const G = ctx.G; if (!G || G.sub !== 'question' || !G.q || G.q.type !== 'indices') return;
  const ci = clueIndex(ctx);
  if (ci !== G.ci){ G.ci = ci; ctx.sfx('round'); ctx.say(G.q.clues[ci]); ctx.push() }
}, 250);
function clueIndex(ctx){
  const G = ctx.G, n = G.q.clues.length, tot = ctx.S.timer.total || 1, el = tot - ctx.timeLeft();
  return Math.min(n - 1, Math.floor(el / (tot / n)));
}

/* ---------- Préparation de la partie ---------- */
function pickQuestions(set){
  const all = C().questions.filter(q => !set.types.length || set.types.includes(q.type));
  const byTheme = all.filter(q => !set.themes.length || q.themes.some(t => set.themes.includes(t)));
  let pool = byTheme.filter(q => set.level === 'mix' || q.level === +set.level);
  // on évite de reposer les questions déjà jouées sur cet écran tant qu'il en reste assez de nouvelles
  if (LIB() && pool.length >= set.count) pool = LIB().fresh('bible-quiz' + (set.level === 'mix' ? '' : ':' + set.level), pool, +set.count);
  if (pool.length < set.count){   // pas assez : on complète avec les niveaux voisins du même thème
    const more = BFG.shuffle(byTheme.filter(q => !pool.includes(q))).sort((a,b) => Math.abs(a.level - +set.level || 0) - Math.abs(b.level - +set.level || 0));
    pool = pool.concat(more.slice(0, set.count - pool.length));
  }
  let list = BFG.shuffle(pool).slice(0, set.count);
  if (set.level === 'mix') list.sort((a,b) => a.level - b.level);   // de plus en plus difficile
  return list.map(q => q.id);
}
function prepare(id){
  const src = C().questions.find(q => q.id === id); if (!src) return null;
  const q = {id:src.id, type:src.type, level:src.level, themes:src.themes, q:src.q, img:src.img || null, clues:src.clues || null,
    expl:src.expl, ref:src.ref, check: LIB() && src.check && src.check.ta !== 'ok' ? LIB().check(src) : src.check, answerText:src.answerText || null, accept:src.accept || null};
  if (src.opts){
    const order = BFG.shuffle(src.opts.map((o, i) => i));
    q.opts = order.map(i => src.opts[i]); q.correct = order.indexOf(0);
  }
  if (src.type === 'vf') q.correct = src.answer ? 0 : 1;      // 0 = VRAI, 1 = FAUX
  return q;
}

/* ---------- Déroulement ---------- */
function startQuestion(ctx){
  const G = ctx.G;
  G.sub = 'question'; G.ans = {}; G.res = null; G.ci = 0; G.closing = false; G.ticking = true; G.mood = 'quiz';
  G.key = 'q' + G.i + 'question';
  ctx.timer(ctx.set.time); ctx.music('quiz');
  ctx.sfx('round'); ctx.say(G.q.type === 'indices' ? G.q.clues[0] : G.q.q);
  ctx.push();
}
function intro(ctx){
  const G = ctx.G;
  G.q = prepare(G.list[G.i]);
  if (!G.q){ next(ctx); return }
  if (LIB()) LIB().played('bible-quiz', ctx.set, G.q.id);
  G.bonus = G.i === G.bonusAt; G.sub = 'intro'; G.ans = {}; G.res = null; G.ticking = false; G.mood = 'quiz';
  G.key = 'q' + G.i + 'intro';
  ctx.resetGains();
  ctx.timer(G.bonus ? 4 : 3);
  if (G.bonus) ctx.sfx('win'); else ctx.sfx('round');
  ctx.push();
}
function isRight(q, v){
  if (q.type === 'direct'){
    const n = BFG.norm(v), ns = n.replace(/\s/g, '');
    return !!n && q.accept.some(a => { const x = BFG.norm(a); return x === n || x.replace(/\s/g, '') === ns });
  }
  return v === q.correct;
}
function reveal(ctx){
  const G = ctx.G, set = ctx.set, q = G.q, tot = ctx.S.timer.total || 1;
  ctx.stopTimer();
  G.sub = 'reveal'; G.ticking = false; G.mood = 'reveal'; G.key = 'q' + G.i + 'reveal';
  G.res = {};
  for (const p of ctx.players()){
    const a = G.ans[p.id];
    if (!a){ G.res[p.id] = {ok:false, pts:0, none:true}; continue }
    const ok = isRight(q, a.v);
    let pts = 0;
    if (ok){
      pts = set.base * (q.type === 'indices' ? CLUE_MULT[a.ci] || .4 : 1);
      if (set.speed === 'on') pts += set.base * .5 * Math.max(0, 1 - a.t / tot);
      if (G.bonus) pts *= 2;
      pts = Math.round(pts / 5) * 5;
    }
    G.res[p.id] = {ok, pts};
    ctx.award(p, pts);
  }
  ctx.music(null); ctx.sfx('reveal');
  setTimeout(() => { if (ctx.G === G && G.sub === 'reveal'){ ctx.sfx(Object.values(G.res).some(r => r.ok) ? 'good' : 'bad') } }, 900);
  ctx.say(q.expl);
  if (set.auto === 'on') ctx.timer(q.type === 'direct' ? 10 : 12);
  ctx.push();
}
function board(ctx){
  const G = ctx.G;
  G.sub = 'board'; G.key = 'q' + G.i + 'board'; G.mood = 'quiz';
  ctx.sfx('points');
  if (ctx.set.auto === 'on') ctx.timer(G.i + 1 >= G.list.length ? 5 : 7);
  ctx.push();
}
function next(ctx){
  const G = ctx.G;
  G.i++;
  if (G.i >= G.list.length){ ctx.finish(); return }
  intro(ctx);
}
function allAnswered(ctx){
  const on = ctx.online(); return on.length > 0 && on.every(p => ctx.G.ans[p.id]);
}

BFG.registerGame({
  id:'bible-quiz',
  settings:[
    {k:'level', label:{fr:'Difficulté', ta:'கடினம்'}, opts:[{v:'mix', l:{fr:'Progressif', ta:'படிப்படியாக'}}, ...[1,2,3,4,5,6].map(v => ({v, l:lv[v]}))]},
    {k:'count', label:{fr:'Nombre de questions', ta:'கேள்விகளின் எண்ணிக்கை'}, opts:[5,10,15,20].map(v => ({v, l:{fr:String(v), ta:String(v)}}))},
    {k:'time', label:{fr:'Temps par question', ta:'ஒவ்வொரு கேள்விக்கும் நேரம்'}, opts:[15,20,30,45].map(v => ({v, l:{fr:v + ' s', ta:v + ' வி'}}))},
    {k:'themes', multi:true, label:{fr:'Thèmes', ta:'தலைப்புகள்'}, get opts(){ return C().themes.map(t => ({v:t.id, l:t})) }},
    {k:'types', multi:true, label:{fr:'Types de questions', ta:'கேள்வி வகைகள்'}, opts:Object.entries(TYPES).map(([v, t]) => ({v, l:{fr:t.e + ' ' + t.fr, ta:t.e + ' ' + t.ta}}))},
    {k:'base', label:{fr:'Points par bonne réponse', ta:'சரியான பதிலுக்குப் புள்ளிகள்'}, opts:[50,100,200].map(v => ({v, l:{fr:String(v), ta:String(v)}}))},
    {k:'speed', label:{fr:'Bonus de rapidité', ta:'வேகப் போனஸ்'}, opts:[{v:'on', l:{fr:'Oui', ta:'ஆம்'}}, {v:'off', l:{fr:'Non', ta:'இல்லை'}}]},
    {k:'bonus', label:{fr:'Question bonus (points x2)', ta:'போனஸ் கேள்வி (x2)'}, opts:[{v:'last', l:{fr:'La dernière', ta:'கடைசி'}}, {v:'random', l:{fr:'Au hasard', ta:'சீரற்ற'}}, {v:'off', l:{fr:'Aucune', ta:'இல்லை'}}]},
    {k:'auto', label:{fr:'Enchaînement automatique', ta:'தானாக அடுத்தது'}, opts:[{v:'on', l:{fr:'Oui', ta:'ஆம்'}}, {v:'off', l:{fr:'Non (bouton Suivant)', ta:'இல்லை'}}]}
  ],
  defaults:{level:'mix', count:10, time:20, themes:[], types:[], base:100, speed:'on', bonus:'last', auto:'on'},

  start(ctx){
    hostCtx = ctx;
    const set = ctx.set, list = pickQuestions(set);
    if (!list.length){ BFG.toast('Aucune question pour ces réglages.'); ctx.S.phase = 'setup'; return }
    ctx.G = {list, i:0, bonusAt: set.bonus === 'last' ? list.length - 1 : set.bonus === 'random' ? Math.floor(Math.random() * list.length) : -1};
    intro(ctx);
  },
  onTimer(ctx){
    hostCtx = ctx;
    const G = ctx.G; if (!G) return;
    if (G.sub === 'intro') startQuestion(ctx);
    else if (G.sub === 'question') reveal(ctx);
    else if (G.sub === 'reveal') board(ctx);
    else if (G.sub === 'board') next(ctx);
  },
  onNext(ctx){ this.onTimer(ctx) },
  onPresence(ctx){
    const G = ctx.G;
    if (G && G.sub === 'question' && !G.closing && allAnswered(ctx)){ G.closing = true; ctx.timer(.8, ctx.S.timer.total / 1000) }
  },
  onAction(ctx, p, m){
    const G = ctx.G;
    if (!G || m.a !== 'ans') return;
    if (G.sub !== 'question' || G.closing || ctx.paused) return;     // réponse tardive ou partie en pause : ignorée
    if (G.ans[p.id]) return;                                          // déjà répondu : la première réponse compte
    const q = G.q; let v = m.v;
    if (q.type === 'direct'){ if (typeof v !== 'string' || !v.trim()) return; v = v.trim().slice(0, 60) }
    else if (q.type === 'vf'){ if (v !== 0 && v !== 1) return }
    else if (!Number.isInteger(v) || v < 0 || v >= q.opts.length) return;
    const tot = ctx.S.timer.total || 1;
    G.ans[p.id] = {v, t: tot - ctx.timeLeft(), ci: G.ci || 0};
    ctx.sfx('click');
    this.onPresence(ctx);
    ctx.push();
  },
  tvAction(ctx, d){ if (d.g === 'replay' && ctx.G && ctx.G.q) ctx.say(ctx.G.q.type === 'indices' ? ctx.G.q.clues[ctx.G.ci || 0] : ctx.G.q.q) },

  /* ---------- Écran TV ---------- */
  tv(ctx){
    hostCtx = ctx;
    const G = ctx.G, q = G.q, M = ctx.mode, L = o => BFG.bi(o, M), F = BFG.F, set = ctx.set;
    const ty = TYPES[q.type];
    const head = `<div class="row center" style="width:100%"><span class="chip">${esc(BFG.UI.question.fr)} ${G.i + 1} / ${G.list.length}</span>
      <span class="chip">${ty.e} ${F(ty)}</span><span class="chip">⭐ ${F(lv[q.level])}</span>
      ${q.check && q.check.ta !== 'ok' && M === 'mix' ? `<span class="chip warn">${esc(LIB() && LIB().STATUS[q.check.ta] ? LIB().STATUS[q.check.ta].badge : '⚠️ ' + BFG.UI.toCheck.fr)}</span>` : ''}</div>`;
    if (G.sub === 'intro') return `${head}
      <div class="big enter" style="font-size:clamp(50px,8vw,140px)">${ty.e}</div>
      <div class="big enter">${esc(BFG.UI.question.fr)} ${G.i + 1}</div>
      ${G.bonus ? `<div class="panel enter" style="font-size:clamp(24px,3vw,50px);font-weight:800;color:var(--gold)">⭐ ${F('bonus')} ⭐</div>` : ''}
      ${BFG.ring('clamp(80px,9vw,140px)')}`;

    const players = ctx.players();
    const showQ = q.type !== 'audio' || G.sub !== 'question';
    const qbox = `<div class="qbox enter"><span class="tag">${ty.e} ${esc(ty.fr)}</span>${G.bonus ? `<span class="tag bonus">⭐ x2</span>` : ''}
      ${q.img ? `<div class="img">${q.img}</div>` : ''}
      ${showQ ? `<div class="q">${L(q.q)}</div>` : `<div class="img float">🎧</div><div class="q">Écoutez la question…</div>`}
      ${q.type === 'audio' || q.type === 'indices' ? `<button class="small ghost" style="background:var(--violet);margin-top:8px" data-a="g" data-g="replay">🔁 Réécouter</button>` : ''}</div>`;
    const clues = q.type === 'indices' ? `<div class="clues">${q.clues.map((c, i) => i <= (G.sub === 'question' ? G.ci : 9) ? `<div class="clue slide"><span class="n">${i + 1}</span>${L(c)}<span class="chip" style="margin-left:auto;font-size:.6em">${Math.round(CLUE_MULT[i] * 100)} %</span></div>` : `<div class="clue hidden"><span class="n">${i + 1}</span>…</div>`).join('')}</div>` : '';
    const voters = i => G.sub === 'question' ? '' : `<span class="cnt">${players.filter(p => G.ans[p.id] && G.ans[p.id].v === i).map(p => `<div class="av" style="--c:${p.color}" title="${esc(p.name)}">${p.av}</div>`).join('')}</span>`;
    const cls = i => G.sub === 'question' ? '' : i === q.correct ? 'right' : 'fade';
    let opts = '';
    if (q.type === 'vf') opts = `<div class="opts" style="max-width:900px">${[['true','var(--o3)','✅'], ['false','var(--o0)','❌']].map(([k, c, e], i) => `<div class="opt ${cls(i)}" style="--c:${c};justify-content:center"><span>${e}</span>${F(k)}${voters(i)}</div>`).join('')}</div>`;
    else if (q.type === 'direct') opts = G.sub === 'question' ? `<div class="panel" style="font-size:clamp(20px,2vw,32px)">✏️ Écrivez votre réponse sur votre téléphone</div>`
      : `<div class="opt right enter" style="--c:var(--o3);max-width:900px;justify-content:center">${L(q.answerText)}</div>`;
    else opts = `<div class="opts">${q.opts.map((o, i) => { const s = BFG.OPT_STYLE[i]; return `<div class="opt ${cls(i)}" style="--c:${s.c}"><span class="k">${s.s}</span>${L(o)}${voters(i)}</div>` }).join('')}</div>`;

    if (G.sub === 'question'){
      const n = players.filter(p => G.ans[p.id]).length;
      return `${head}${qbox}${clues}${opts}
        <div class="row center" style="width:100%;gap:24px">${BFG.ring('clamp(80px,8vw,130px)')}
          <div class="pls">${players.map(p => BFG.avatar(p, (p.connected ? '' : 'off ') + (G.ans[p.id] ? 'ok' : ''), G.ans[p.id] ? '<span class="badge">✅</span>' : '')).join('')}</div>
          <span class="chip">📨 ${n} / ${ctx.online().length}</span></div>`;
    }
    if (G.sub === 'reveal'){
      return `${head}${qbox}${clues}${opts}
        <div class="expl enter">💡 ${L(q.expl)}<br><span class="ref">📖 ${esc(q.ref.fr)}${M === 'mix' && q.ref.ta ? ' · ' + esc(q.ref.ta) : ''}</span></div>
        <div class="pls">${players.map(p => { const r = G.res[p.id] || {}; return BFG.avatar(p, r.ok ? 'ok' : r.none ? 'off' : 'bad', r.ok ? `<span class="gain">+${r.pts}</span>` : '') }).join('')}</div>`;
    }
    // board
    const rk = BFG.rank(players);
    const teams = BFG.rank(ctx.teamList());
    return `<h2 class="big enter">📊 ${F('ranking')}</h2>
      ${teams.length ? `<div class="teams">${teams.map(t => `<div class="team enter" style="--tc:${t.c}"><h3>${t.rk === 1 ? '👑' : ''}${t.e} ${esc(t.fr)}<span class="sc">${t.score}</span></h3><div class="dim">+${t.gain}</div></div>`).join('')}</div>` : ''}
      <div class="board">${rk.slice(0, 10).map((p, i) => `<div class="r ${p.rk === 1 ? 'top' : ''}" style="animation-delay:${i * .08}s"><span class="rk">${p.rk}</span><div class="av" style="--c:${p.color}">${p.av}</div>${p.team != null && BFG.TEAMS[p.team] ? BFG.TEAMS[p.team].e : ''} ${esc(p.name)}<span class="plus">${p.gain ? '+' + p.gain : ''}</span><span class="pts">${p.score}</span></div>`).join('')}</div>
      <div class="dim">${G.i + 1 < G.list.length ? `${esc(BFG.UI.next.fr)} : ${esc(BFG.UI.question.fr)} ${G.i + 2} / ${G.list.length}${G.i + 1 === G.bonusAt ? ' ⭐ x2' : ''}` : '🏁'}</div>`;
  },

  /* ---------- Ce que reçoit chaque téléphone (jamais la bonne réponse avant la révélation) ---------- */
  phoneState(ctx, p){
    const G = ctx.G, q = G.q; if (!q) return null;
    const open = G.sub === 'reveal' || G.sub === 'board';
    const mine = G.ans[p.id];
    const rk = BFG.rank(ctx.players()).find(x => x.id === p.id);
    return {key:'q' + G.i, sub:G.sub, n:G.i + 1, total:G.list.length, type:q.type, bonus:G.bonus,
      q: G.sub === 'intro' ? null : q.q, img: G.sub === 'intro' ? null : q.img,
      opts: q.opts || null, clues: q.type === 'indices' && G.sub !== 'intro' ? q.clues.slice(0, open ? 9 : (G.ci || 0) + 1) : null,
      mine: mine ? mine.v : null,
      correct: open ? q.correct : null, answerText: open ? q.answerText : null,
      res: open && G.res ? G.res[p.id] : null, expl: open ? q.expl : null, ref: open ? q.ref : null,
      rank: rk ? rk.rk : null, of: ctx.players().length};
  },

  /* ---------- Écran téléphone ---------- */
  phone(v, P){
    const T = P.T, TX = P.TX, esc = P.esc, L = 'fr';
    const head = `<div class="row center"><span class="chip">${esc(T('question'))} ${v.n} / ${v.total}</span><span class="chip">${TYPES[v.type].e} ${esc(BFG.tx(TYPES[v.type], L))}</span>${v.bonus ? '<span class="chip" style="background:var(--gold);color:var(--ink)">⭐ x2</span>' : ''}</div>`;
    if (v.sub === 'intro') return `${head}<div class="big enter" style="font-size:80px">${TYPES[v.type].e}</div><div class="big">${esc(T('lookTv'))}</div>${v.bonus ? `<div class="panel"><b>⭐ ${esc(T('bonus'))}</b></div>` : ''}`;
    const listen = o => P.listen(o);
    const qText = v.type === 'audio' && v.sub === 'question'
      ? `<div class="img">🎧</div><div>${listen('q')}</div>`
      : `${v.img ? `<div class="img">${v.img}</div>` : ''}${v.type === 'indices' ? '' : TX(v.q)}<div style="margin-top:8px">${listen('q')}</div>`;
    const clues = v.clues ? `<div class="clues">${v.clues.map((c, i) => `<div class="clue slide" style="font-size:19px"><span class="n">${i + 1}</span><span>${TX(c)}</span><span style="margin-left:auto">${P.listen('c' + i, true)}</span></div>`).join('')}</div>` : '';
    const answered = v.mine !== null && v.mine !== undefined;

    if (v.sub === 'question'){
      let inp;
      if (v.type === 'vf') inp = `<div class="vf"><button class="t ${answered ? v.mine === 0 ? 'chosen' : 'dim' : ''}" data-ans="0" ${answered ? 'disabled' : ''}>✅<span>${esc(T('true'))}</span></button><button class="f ${answered ? v.mine === 1 ? 'chosen' : 'dim' : ''}" data-ans="1" ${answered ? 'disabled' : ''}>❌<span>${esc(T('false'))}</span></button></div>`;
      else if (v.type === 'direct') inp = answered ? `<div class="panel"><b>« ${esc(v.mine)} »</b></div>` : `<form id="df" style="width:100%;display:flex;flex-direction:column;gap:10px"><input id="dtext" maxlength="60" autocomplete="off" placeholder="${esc(T('type'))}"><button class="gold" type="submit">📨 ${esc(T('send'))}</button></form>`;
      else inp = `<div class="popts">${v.opts.map((o, i) => { const s = BFG.OPT_STYLE[i]; return `<div class="popt ${answered ? v.mine === i ? 'chosen' : 'dim' : ''}"><button class="pick" style="--c:${s.c}" data-ans="${i}" ${answered ? 'disabled' : ''}><span class="k">${s.s}</span><span>${TX(o)}</span></button>${P.mode === 'mix' ? `<span class="say2">${P.listen('o' + i, true)}</span>` : `<button class="say" data-say="o${i}" data-l="fr" aria-label="${esc(T('listen'))}">🔈</button>`}</div>` }).join('')}</div>`;
      return `${head}<div class="pq">${qText}</div>${clues}${BFG.bar()}${answered ? `<div class="chip" style="background:var(--mint);color:var(--ink);font-size:20px">✔ ${esc(T('sent'))}</div>` : ''}${inp}`;
    }
    // reveal / board
    const r = v.res || {none:true};
    const right = v.type === 'vf' ? T(v.correct === 0 ? 'true' : 'false') : v.type === 'direct' ? TX(v.answerText) : TX(v.opts[v.correct]);
    return `${head}<div class="result ${r.ok ? 'good' : r.none ? 'none' : 'bad'} enter">
        <div class="e">${r.ok ? '🎉' : r.none ? '⌛' : '😕'}</div><div class="big">${esc(T(r.ok ? 'good' : r.none ? 'noAns' : 'bad'))}</div>
        ${r.ok ? `<div class="pts">+${r.pts}</div>` : ''}</div>
      ${r.ok ? '' : `<div class="pq"><span class="small">${esc(T('answerWas'))}</span><br>${right}</div>`}
      ${v.expl ? `<div class="expl" style="font-size:18px">💡 ${TX(v.expl, false)}<br><span class="ref">📖 ${esc(v.ref.fr)}${P.mode === 'mix' && v.ref.ta ? ' · ' + esc(v.ref.ta) : ''}</span><div style="margin-top:6px">${listen('e')}</div></div>` : ''}
      ${v.rank ? `<div class="chip" style="font-size:20px">🏅 ${esc(T('rank'))} ${v.rank} / ${v.of}</div>` : ''}`;
  },
  phoneBind(root, P){
    const v = P.st.view;
    root.querySelectorAll('[data-ans]').forEach(b => b.onclick = () => {
      if (P.local.sent) return; P.local.sent = true;
      const i = +b.dataset.ans; BFG.audio.sfx('sent'); BFG.buzz([40]);
      P.send({a:'ans', v:i});
      // retour visuel immédiat, avant la confirmation de la TV
      v.mine = i; P.render();
    });
    const f = root.querySelector('#df');
    if (f) f.onsubmit = e => {
      e.preventDefault(); const t = root.querySelector('#dtext').value.trim(); if (!t || P.local.sent) return;
      P.local.sent = true; BFG.audio.sfx('sent'); P.send({a:'ans', v:t}); v.mine = t; P.render();
    };
    P.bindSay(root, k => k === 'q' ? v.q : k === 'e' ? v.expl : k[0] === 'o' ? v.opts[+k.slice(1)] : k[0] === 'c' ? v.clues[+k.slice(1)] : null);
  }
});
})();

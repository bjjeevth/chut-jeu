/* =====================================================================
   JEU 8 — ESCAPE GAME BIBLIQUE (coopératif)
   Toute la salle joue ensemble contre la montre : un scénario de 6 ou 7 portes
   (content/escape.js + content/escape-2.js : 5 scénarios, choisis dans les réglages).
   N'importe quel joueur peut proposer une réponse depuis son téléphone.
   Bonne réponse : la porte s'ouvre pour tous. Mauvaise réponse : −30 s.
   3 indices pour toute la partie (demandés depuis un téléphone ou la télé) ; chaque porte a
   un indice léger puis un indice fort (le second compte aussi pour un indice).
   Portes « mot » : les lettres sont réparties en secret entre les téléphones.
   Portes avec « renseignements » (clues) : chaque téléphone reçoit un renseignement à lire aux autres.
   Score commun : 100 par porte + victoire (500 + 2 par seconde restante − 100 par indice).
   ===================================================================== */
(function(){
const BFG = window.BFG, esc = BFG.esc, LIB = () => window.BFGC || null;
const LISTE = () => (window.BFG_ESCAPES && window.BFG_ESCAPES.length ? window.BFG_ESCAPES : [window.BFG_ESCAPE]);
const EX = ctx => LISTE().find(s => s.id === (ctx.G && ctx.G.sid)) || LISTE()[0];
const hintsOf = D => D.hints && D.hints.length ? D.hints : D.hint ? [D.hint] : [];
const NIV = {1:'facile', 2:'moyen', 3:'difficile'};
const PENALTY = 30, HINTS = 3;
function door(ctx){ return EX(ctx).doors[ctx.G.d] }
function prep(ctx){
  const G = ctx.G, D = door(ctx);
  G.sub = 'door'; G.key = 'd' + G.d; G.hintLv = 0; G.wrong = 0; G.clues = null;
  if (D.clues){
        const on = BFG.shuffle(ctx.online().length ? ctx.online() : ctx.players()); G.clues = {};
    const order = BFG.shuffle(D.clues.map((c, i) => i)), n = Math.max(on.length, order.length);
    // tout le monde reçoit au moins un renseignement, et chaque renseignement est donné au moins une fois
    if (on.length) for (let k = 0; k < n; k++){ const p = on[k % on.length]; (G.clues[p.id] = G.clues[p.id] || []).push(order[k % order.length]) }
  }
  if (D.type === 'choice'){ G.ord = BFG.shuffle(D.opts.map((o, i) => i)); G.correct = G.ord.indexOf(0) }
  if (D.type === 'order'){ let o; do { o = BFG.shuffle(D.items.map((x, i) => i)) } while (o.every((x, i) => x === i)); G.ord = o }
  if (D.type === 'word'){
    // chaque lettre (avec sa position) va à un joueur ; avec peu de joueurs, certains en reçoivent plusieurs
    const on = ctx.online().length ? ctx.online() : ctx.players(); G.letters = {};
    D.answer.split('').forEach((ch, i) => { const p = on[i % on.length]; (G.letters[p.id] = G.letters[p.id] || []).push({i:i + 1, ch}) });
  }
  ctx.push();
}
function open(ctx, p){
  const G = ctx.G; G.opened.push({d:G.d, by:p ? p.name : '', t:Date.now()});
  ctx.sfx('good'); BFG.confetti(40);
  G.d++; G.flash = 'open';
  if (G.d >= EX(ctx).doors.length){ win(ctx); return }
  G.sub = 'opening'; G.key = 'd' + G.d + 'open';
  ctx.push(); setTimeout(() => { if (ctx.G === G && G.sub === 'opening') prep(ctx) }, 2200);
}
function scoreAll(ctx, won){
  const G = ctx.G, left = Math.round(ctx.timeLeft() / 1000);
  G.team = G.opened.length * 100 + (won ? 500 + left * 2 - G.hintsUsed * 100 : 0);
  G.team = Math.max(0, G.team); G.left = left;
  for (const p of ctx.players()) ctx.award(p, G.team);
}
function win(ctx){ const G = ctx.G; G.won = true; scoreAll(ctx, true); ctx.stopTimer(); G.sub = 'end'; ctx.sfx('win'); ctx.finish() }
function lose(ctx){ const G = ctx.G; G.won = false; scoreAll(ctx, false); G.sub = 'end'; ctx.sfx('bad'); ctx.finish() }
const norm = s => BFG.norm(s).replace(/\s/g, '').toUpperCase();
BFG.registerGame({
  id:'escape-game', noTeams:true,
  settings:[{k:'scenario', label:'Scénario', get opts(){ return [{v:'auto', l:'🎲 Un scénario différent à chaque partie'}, ...LISTE().map(x => ({v:x.id, l:(x.icon || '🗝️') + ' ' + x.title.fr + (NIV[x.level] ? ' (' + NIV[x.level] + ')' : '')}))] }},
    {k:'minutes', label:'Temps total', opts:[{v:12, l:'12 min (rapide)'}, {v:20, l:'20 min'}, {v:30, l:'30 min (enfants)'}]}],
  defaults:{scenario:'auto', minutes:20},
  start(ctx){
    let sid = ctx.set.scenario;
    if (!LISTE().some(x => x.id === sid)){      // « auto » : d'abord un scénario jamais joué sur cet écran
      const pool = LIB() ? LIB().fresh('escape-game', LISTE(), 1) : LISTE();
      sid = BFG.pick(pool).id;
    }
    if (LIB()) LIB().seen('escape-game', sid);
    ctx.G = {sid, d:0, opened:[], hintsUsed:0, log:[], last:{}, mood:'suspense', music:'suspense'};
    ctx.timer(+ctx.set.minutes * 60); ctx.G.ticking = false; prep(ctx);
  },
  onTimer(ctx){ if (ctx.G && ctx.G.sub !== 'end') lose(ctx) },
  onNext(ctx){ /* pas de « Suivant » : on ne saute pas une porte. L'animateur peut donner un indice. */ this.tvAction(ctx, {g:'hint'}) },
  onAction(ctx, p, m){
    const G = ctx.G; if (!G || G.sub !== 'door' || ctx.paused) return;
    if (m.a === 'hint'){ this.tvAction(ctx, {g:'hint', by:p.name}); return }
    if (m.a !== 'try') return;
    const now = Date.now(); if (now - (G.last[p.id] || 0) < 1500) return; G.last[p.id] = now;
    const D = door(ctx); let ok = false, shown = '';
    if (D.type === 'choice'){ if (!Number.isInteger(m.v)) return; ok = m.v === G.correct; shown = BFG.tx(D.opts[G.ord[m.v]] || {}, 'fr') }
    else if (D.type === 'code' || D.type === 'word'){ const v = String(m.v || '').slice(0, 30); ok = norm(v) === norm(D.answer); shown = v }
    else if (D.type === 'order'){ if (!Array.isArray(m.v) || m.v.length !== D.items.length) return; ok = m.v.every((x, i) => G.ord[x] === i); shown = 'ordre proposé' }
    G.log.unshift({n:p.name, av:p.av, ok, txt:shown}); G.log = G.log.slice(0, 5);
    if (ok) open(ctx, p);
    else {
      G.wrong++; ctx.sfx('bad'); G.flash = 'bad';
      const left = ctx.timeLeft() / 1000 - PENALTY;
      if (left <= 0){ lose(ctx); return }
      ctx.S.timer.end -= PENALTY * 1000; ctx.push();
    }
  },
  tvAction(ctx, d){
    const G = ctx.G; if (!G || d.g !== 'hint' || G.sub !== 'door' || G.hintsUsed >= HINTS) return;
    const H = hintsOf(door(ctx)); if ((G.hintLv || 0) >= H.length) return;
    G.hintLv = (G.hintLv || 0) + 1; G.hintsUsed++; ctx.sfx('reveal'); ctx.say(H[G.hintLv - 1]); ctx.push();
  },
  tv(ctx){
    const G = ctx.G, X = EX(ctx), M = ctx.mode, L = o => BFG.bi(o, M), N = X.doors.length;
    const doors = `<div class="doors">${X.doors.map((D, i) => `<div class="door ${i < G.d ? 'open' : i === G.d ? 'cur' : ''}"><span>${i < G.d ? '🔓' : i === G.d ? D.icon : '🔒'}</span><b>${i + 1}</b></div>`).join('')}</div>`;
    const top = `<div class="row center" style="width:100%"><span class="chip">🗝️ ${L(X.title)}</span><span class="chip">🚪 ${G.d} / ${N} portes ouvertes</span><span class="chip">💡 Indices : ${HINTS - G.hintsUsed} / ${HINTS}</span></div>`;
    const clock = `<div class="bigclock ${ctx.timeLeft() < 60000 ? 'hurry' : ''}">⏳ <b class="js-clock"></b></div>`;
    if (G.sub === 'opening') return `${top}${clock}${doors}<div class="dooropen enter">🚪✨</div><div class="big">Porte ${G.d} ouverte ! ${esc(G.opened[G.opened.length - 1].by)} a trouvé.</div>`;
    const D = door(ctx);
    let body = '';
    if (D.type === 'choice') body = `<div class="opts">${G.ord.map((oi, i) => { const s = BFG.OPT_STYLE[i]; return `<div class="opt" style="--c:${s.c}"><span class="k">${s.s}</span>${L(D.opts[oi])}</div>` }).join('')}</div>`;
    if (D.type === 'code') body = `<div class="panel" style="font-size:clamp(20px,2vw,32px)">🔢 Tapez le code sur un téléphone</div>`;
    if (D.type === 'word') body = `<div class="panel" style="font-size:clamp(20px,2vw,32px)">✉️ ${D.answer.split('').map(() => '<span class="blank">＿</span>').join(' ')}<br><span class="dim small">Chacun a une ou plusieurs lettres numérotées sur son téléphone. Dites-les à voix haute !</span></div>`;
    if (D.clues) body += `<div class="panel" style="font-size:clamp(18px,1.6vw,26px)">🤫 Des renseignements secrets sont répartis sur vos téléphones : lisez-les à voix haute !</div>`;
    if (D.type === 'order') body += `<div class="opts">${G.ord.map((oi, i) => `<div class="opt" style="--c:var(--o${i % 4})"><span class="k">${String.fromCharCode(65 + i)}</span>${L(D.items[oi])}</div>`).join('')}</div>`;
    return `${top}${clock}${doors}
      ${G.d === 0 && !G.wrong ? `<p class="rules">${L(X.story)}${X.goal ? `<br>🎯 ${L(X.goal)}` : ''}</p>` : ''}
      <div class="qbox enter"><span class="tag">${D.icon} ${esc(D.title.fr)}</span><div class="q">${L(D.text)}</div></div>${body}
      ${hintsOf(D).slice(0, G.hintLv || 0).map((h, i) => `<div class="expl slide">💡 Indice ${i + 1} : ${L(h)}</div>`).join('')}
      ${(G.hintLv || 0) < hintsOf(D).length ? `<button class="small ghost" style="background:var(--violet)" data-a="g" data-g="hint" ${G.hintsUsed >= HINTS ? 'disabled' : ''}>💡 ${G.hintLv ? 'Indice plus précis' : 'Utiliser un indice'} (−100 pts au score final)</button>` : ''}
      ${G.log.length ? `<div class="log">${G.log.map(l => `<span class="${l.ok ? 'ok' : 'bad'}">${l.av} ${esc(l.n)} : ${esc(l.txt)} ${l.ok ? '✅' : '❌ −30 s'}</span>`).join('')}</div>` : ''}`;
  },
  tvBind(root, ctx){
    const tick = () => { const el = root.querySelector('.js-clock'); if (!el) return; const s = Math.ceil(BFG.timeLeft() / 1000); el.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); requestAnimationFrame(tick) };
    tick();
  },
  finalTv(ctx){
    const G = ctx.G; if (!G) return '';
    return G.won ? `<div class="panel enter victory">🎉🗝️ Victoire !${EX(ctx).end ? `<br><span style="font-size:.8em">${BFG.bi(EX(ctx).end, ctx.mode)}</span>` : ''}<br><span class="dim">${G.left} s restantes · ${G.hintsUsed} indice(s) · score commun ${G.team} pts pour chacun</span></div>`
      : `<div class="panel enter defeat">⌛ Le temps est écoulé… ${G.opened.length} porte(s) ouverte(s) sur ${EX(ctx).doors.length}.${EX(ctx).fail ? `<br><span style="font-size:.8em">${BFG.bi(EX(ctx).fail, ctx.mode)}</span>` : ''}<br><span class="dim">Score commun : ${G.team} pts pour chacun. Retentez votre chance !</span></div>`;
  },
  phoneState(ctx, p){
    const G = ctx.G, X = EX(ctx), D = X.doors[G.d];
    const base = {key:G.key, sub:G.sub, d:G.d, n:X.doors.length, hints:HINTS - G.hintsUsed, title:D ? D.title : null};
    if (G.sub !== 'door') return base;
    return {...base, type:D.type, text:D.text, icon:D.icon, hintList: hintsOf(D).slice(0, G.hintLv || 0), canHint: (G.hintLv || 0) < hintsOf(D).length && G.hintsUsed < HINTS,
      clues: D.clues ? (G.clues && G.clues[p.id] ? G.clues[p.id] : [((p.joined || 0) + G.d) % D.clues.length]).map(i => D.clues[i]) : null,   // arrivé en cours d'étape : un renseignement au hasard
      opts: D.type === 'choice' ? G.ord.map(i => D.opts[i]) : D.type === 'order' ? G.ord.map(i => D.items[i]) : null,
      letters: D.type === 'word' ? (G.letters[p.id] || []) : null, len: D.type === 'word' ? D.answer.length : null, wrong:G.wrong,
      last: G.log[0] || null};
  },
  phone(v, P){
    const esc = P.esc, L = P.local;
    const head = `<div class="row center"><span class="chip">🗝️ Porte ${Math.min(v.d + 1, v.n)} / ${v.n}</span><span class="chip">⏳ <b class="js-clock"></b></span><span class="chip">💡 ${v.hints}</span></div>`;
    if (v.sub !== 'door') return `${head}<div class="dooropen">🚪✨</div><div class="big">Porte ouverte !</div>`;
    let inp = '';
    if (v.type === 'choice') inp = `<div class="popts">${v.opts.map((o, i) => { const s = BFG.OPT_STYLE[i]; return `<div class="popt"><button class="pick" style="--c:${s.c}" data-try="${i}"><span class="k">${s.s}</span><span>${P.TX(o)}</span></button></div>` }).join('')}</div>`;
    if (v.type === 'code') inp = `<form data-f style="width:100%;display:flex;flex-direction:column;gap:10px"><input id="escv" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="Code"><button class="gold" type="submit">🔓 Essayer ce code</button></form>`;
    if (v.type === 'word') inp = `<div class="panel"><div class="dim small">🤫 Tes lettres secrètes (lis-les aux autres) :</div><div class="letters">${v.letters.map(l => `<span><small>${l.i}</small>${esc(l.ch)}</span>`).join('') || '—'}</div><div class="dim small">Le mot a ${v.len} lettres.</div></div>
      <form data-f style="width:100%;display:flex;flex-direction:column;gap:10px"><input id="escv" maxlength="20" autocomplete="off" autocapitalize="characters" placeholder="Le mot complet"><button class="gold" type="submit">🔓 Essayer ce mot</button></form>`;
    if (v.type === 'order'){
      if (!L.placed) L.placed = [];
      const free = v.opts.map((o, i) => i).filter(i => !L.placed.includes(i));
      inp = `<div class="vline">${L.placed.length ? L.placed.map((i, k) => `<button class="piece in" data-un="${k}">${k + 1}. ${P.TX(v.opts[i])}</button>`).join('') : '<span class="dim">Touche les éléments dans le bon ordre, du premier au dernier…</span>'}</div>
        <div class="vbank">${free.map(i => `<button class="piece" data-put="${i}">${P.TX(v.opts[i])}</button>`).join('')}</div>
        <div class="act"><button class="gold" data-ord ${free.length ? 'disabled' : ''}>🔓 Essayer cet ordre</button><button class="small ghost" data-reset>↺ Recommencer</button></div>`;
    }
    return `${head}<div class="pq"><b>${v.icon} ${esc(v.title.fr)}</b><br>${P.TX(v.text)}<div style="margin-top:6px">${P.listen('t')}</div></div>
      ${v.clues && v.clues.length ? `<div class="panel"><div class="dim small">🤫 Ton renseignement secret (lis-le aux autres) :</div>${v.clues.map(c => `<div style="margin-top:6px;font-weight:800">${P.TX(c)}</div>`).join('')}</div>` : ''}
      ${(v.hintList || []).map((h, i) => `<div class="expl">💡 Indice ${i + 1} : ${P.TX(h)}</div>`).join('')}${v.canHint ? `<button class="small ghost" data-hint>💡 ${(v.hintList || []).length ? 'Demander un indice plus précis' : 'Demander un indice'}</button>` : ''}
      ${inp}${v.last ? `<div class="chip ${v.last.ok ? '' : 'warn'}">${v.last.av} ${esc(v.last.n)} : ${esc(v.last.txt)} ${v.last.ok ? '✅' : '❌ −30 s'}</div>` : ''}`;
  },
  phoneBind(root, P){
    const v = P.st.view, L = P.local;
    const tick = () => { const el = root.querySelector('.js-clock'); if (!el || !el.isConnected) return; const s = Math.ceil(BFG.timeLeft() / 1000); el.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); requestAnimationFrame(tick) };
    tick();
    root.querySelectorAll('[data-try]').forEach(b => b.onclick = () => { BFG.audio.sfx('sent'); P.send({a:'try', v:+b.dataset.try}) });
    const f = root.querySelector('[data-f]'); if (f) f.onsubmit = e => { e.preventDefault(); const x = root.querySelector('#escv'); if (!x.value.trim()) return; BFG.audio.sfx('sent'); P.send({a:'try', v:x.value.trim()}); x.value = '' };
    const h = root.querySelector('[data-hint]'); if (h) h.onclick = () => P.send({a:'hint'});
    root.querySelectorAll('[data-put]').forEach(b => b.onclick = () => { L.placed.push(+b.dataset.put); P.render() });
    root.querySelectorAll('[data-un]').forEach(b => b.onclick = () => { L.placed.splice(+b.dataset.un, 1); P.render() });
    const r = root.querySelector('[data-reset]'); if (r) r.onclick = () => { L.placed = []; P.render() };
    const o = root.querySelector('[data-ord]'); if (o) o.onclick = () => { BFG.audio.sfx('sent'); P.send({a:'try', v:L.placed.slice()}) };
    P.bindSay(root, k => k === 't' ? v.text : null);
  }
});
})();

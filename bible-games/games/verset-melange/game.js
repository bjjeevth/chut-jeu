/* =====================================================================
   JEU 6 — LE VERSET MÉLANGÉ
   Chaque joueur reçoit sur son téléphone les morceaux d'un verset dans le désordre.
   Il les remet en ordre (toucher un morceau pour le placer, ou le glisser-déposer),
   puis valide. 3 essais ; après une erreur, les morceaux bien placés sont montrés.
   Points : base − 25 % par essai raté, + bonus de rapidité. Premier à trouver : +20.
   En mode bilingue, un joueur peut choisir le puzzle en tamoul pour les versets
   qui ont un texte tamoul (texte et droits à vérifier).
   ===================================================================== */
(function(){
const BFG = window.BFG, esc = BFG.esc, VS = () => window.BFG_VERSETS || [], LIB = () => window.BFGC || null;
const CATS = () => window.BFG_VERSET_CATS || {};
const MAXTRY = 3;
function chunks(text, size){
  const w = text.split(/\s+/).filter(Boolean);
  if (size === 'mots') return w;
  const target = size === 'gros' ? 5 : 8, n = Math.max(1, Math.ceil(w.length / target)), out = [];
  for (let i = 0; i < w.length; i += n) out.push(w.slice(i, i + n).join(' '));
  return out;
}
function intro(ctx){
  const G = ctx.G, v = G.list[G.i];
  if (LIB() && v.id){ const set = ctx.set; LIB().seen('verset-melange' + (set.level === 'mix' ? '' : ':' + set.level) + (set.cat && set.cat !== 'all' ? ':' + set.cat : ''), v.id) }
  G.v = v; G.parts = {fr:chunks(v.fr, ctx.set.size)}; if (v.ta) G.parts.ta = chunks(v.ta, ctx.set.size);
  G.shuf = {}; G.st = {}; G.first = null; G.sub = 'intro'; G.key = 'v' + G.i + 'intro'; G.ticking = false; G.closing = false; G.mood = 'quiz';
  ctx.resetGains(); ctx.timer(3); ctx.sfx('round'); ctx.push();
}
function ask(ctx){
  const G = ctx.G; G.sub = 'ask'; G.key = 'v' + G.i + 'ask'; G.ticking = true;
  ctx.timer(+ctx.set.time); ctx.music('quiz'); ctx.push();
}
function reveal(ctx){
  const G = ctx.G; ctx.stopTimer(); G.sub = 'reveal'; G.key = 'v' + G.i + 'reveal'; G.ticking = false; G.mood = 'reveal';
  ctx.music(null); ctx.sfx(Object.values(G.st).some(s => s.ok) ? 'good' : 'bad'); ctx.say({fr:G.v.fr, ta:G.v.ta});
  if (ctx.set.auto !== 'off') ctx.timer(12); ctx.push();
}
function shufFor(G, pid, lang){
  const k = pid + lang;
  if (!G.shuf[k]){ const n = G.parts[lang].length; let o; do { o = BFG.shuffle([...Array(n).keys()]) } while (n > 2 && o.every((x, i) => x === i)); G.shuf[k] = o }
  return G.shuf[k];
}
const allDone = ctx => { const on = ctx.online(); return on.length > 0 && on.every(p => { const s = ctx.G.st[p.id]; return s && (s.ok || s.tries >= MAXTRY) }) };
BFG.registerGame({
  id:'verset-melange',
  settings:[
    {k:'cat', label:'Thème', get opts(){ return [{v:'all', l:'Tous les versets'}, ...Object.entries(CATS()).map(([v, l]) => ({v, l}))] }},
    {k:'level', label:'Longueur des versets', opts:[{v:'mix', l:'Progressive'}, {v:1, l:'Courts (enfants)'}, {v:2, l:'Moyens'}, {v:3, l:'Longs (adultes)'}]},
    {k:'size', label:'Morceaux', opts:[{v:'gros', l:'Gros morceaux (facile)'}, {v:'moyen', l:'Moyens'}, {v:'mots', l:'Mot par mot (difficile)'}]},
    {k:'count', label:'Nombre de versets', opts:[3, 5, 8, 10].map(v => ({v, l:String(v)}))},
    {k:'time', label:'Temps par verset', opts:[45, 60, 90, 120].map(v => ({v, l:v + ' s'}))},
    {k:'base', label:'Points par verset', opts:[50, 100, 200].map(v => ({v, l:String(v)}))},
    {k:'auto', label:'Enchaînement', opts:[{v:'on', l:'Automatique'}, {v:'off', l:'Bouton Suivant'}]}
  ],
  defaults:{cat:'all', level:'mix', size:'moyen', count:5, time:60, base:100, auto:'on'},
  start(ctx){
    const set = ctx.set;
    let all = VS().filter(v => !set.cat || set.cat === 'all' || v.cat === set.cat); if (all.length < set.count) all = VS();
    let pool = all.filter(v => set.level === 'mix' || v.l === +set.level);
    if (pool.length < set.count) pool = pool.concat(BFG.shuffle(all.filter(v => !pool.includes(v))));
    else if (LIB()) pool = LIB().fresh('verset-melange' + (set.level === 'mix' ? '' : ':' + set.level) + (set.cat && set.cat !== 'all' ? ':' + set.cat : ''), pool, +set.count);
    let list = BFG.shuffle(pool).slice(0, +set.count); if (set.level === 'mix') list.sort((a, b) => a.l - b.l);
    ctx.G = {list, i:0}; intro(ctx);
  },
  onTimer(ctx){
    const G = ctx.G; if (!G) return;
    if (G.sub === 'intro') ask(ctx);
    else if (G.sub === 'ask') reveal(ctx);
    else if (G.sub === 'reveal'){ G.i++; if (G.i >= G.list.length) ctx.finish(); else intro(ctx) }
  },
  onNext(ctx){ this.onTimer(ctx) },
  onPresence(ctx){ const G = ctx.G; if (G && G.sub === 'ask' && !G.closing && allDone(ctx)){ G.closing = true; ctx.timer(1.5, ctx.S.timer.total / 1000) } },
  onAction(ctx, p, m){
    const G = ctx.G; if (!G || G.sub !== 'ask' || G.closing || ctx.paused) return;
    const s = G.st[p.id] || (G.st[p.id] = {tries:0, ok:false, lang:'fr'});
    if (m.a === 'lang'){ if (ctx.mode === 'mix' && G.parts.ta && !s.tries && !s.ok){ s.lang = m.v === 'ta' ? 'ta' : 'fr'; ctx.push() } return }
    if (m.a !== 'try' || s.ok || s.tries >= MAXTRY || !Array.isArray(m.order)) return;
    const parts = G.parts[s.lang], shuf = shufFor(G, p.id, s.lang);
    if (m.order.length !== parts.length || new Set(m.order).size !== parts.length || m.order.some(i => !Number.isInteger(i) || i < 0 || i >= parts.length)) return;
    // m.order = indices dans la liste mélangée envoyée au téléphone
    const got = m.order.map(i => parts[shuf[i]]);
    s.good = got.map((w, i) => w === parts[i]);
    s.tries++;
    if (s.good.every(Boolean)){
      s.ok = true; s.t = (ctx.S.timer.total || 1) - ctx.timeLeft();
      const base = +ctx.set.base;
      let pts = base * Math.max(.25, 1 - .25 * (s.tries - 1)) + base * .5 * Math.max(0, 1 - s.t / (ctx.S.timer.total || 1));
      if (!G.first){ G.first = p.id; pts += 20 }
      s.pts = Math.round(pts / 5) * 5; ctx.award(p, s.pts); ctx.sfx('good');
    } else ctx.sfx('bad');
    this.onPresence(ctx); ctx.push();
  },
  tv(ctx){
    const G = ctx.G, v = G.v, M = ctx.mode, players = ctx.players();
    const head = `<div class="row center"><span class="chip">📜 Verset ${G.i + 1} / ${G.list.length}</span><span class="chip">📖 ${esc(v.ref.fr)}${M === 'mix' && v.ref.ta ? ' · ' + esc(v.ref.ta) : ''}</span>${M === 'mix' && v.ta && !(LIB() && LIB().status(v) === 'ok') ? '<span class="chip warn">⚠️ texte tamoul et droits à vérifier</span>' : ''}</div>`;
    if (G.sub === 'intro') return `${head}<div class="big enter" style="font-size:clamp(60px,9vw,150px)">📜🧩</div><div class="big">Verset ${G.i + 1}</div><p class="rules">Sur votre téléphone, remettez les morceaux dans l'ordre puis validez. 3 essais.</p>${BFG.ring('clamp(80px,9vw,140px)')}`;
    const blanks = G.parts.fr.map(w => `<span class="blank">${'＿'.repeat(Math.min(6, Math.max(2, Math.round(w.length / 3))))}</span>`).join(' ');
    if (G.sub === 'ask') return `${head}<div class="qbox verse">${blanks}</div>
      <div class="row center" style="gap:24px">${BFG.ring('clamp(80px,8vw,130px)')}<div class="pls">${players.map(p => { const s = G.st[p.id]; return BFG.avatar(p, (p.connected ? '' : 'off ') + (s && s.ok ? 'ok' : s && s.tries >= MAXTRY ? 'bad' : ''), s && s.ok ? '<span class="badge">✅</span>' : s && s.tries ? `<span class="badge">${s.tries}/${MAXTRY}</span>` : '') }).join('')}</div></div>`;
    const order = players.filter(p => G.st[p.id] && G.st[p.id].ok).sort((a, b) => G.st[a.id].t - G.st[b.id].t);
    return `${head}<div class="qbox verse enter">« ${esc(v.fr)} »${M === 'mix' && v.ta ? `<span class="ta" style="display:block;margin-top:10px">« ${esc(v.ta)} »</span>` : ''}<div class="ref">📖 ${esc(v.ref.fr)} (Louis Segond 1910)</div></div>
      <div class="pls">${players.map(p => { const s = G.st[p.id]; return BFG.avatar(p, s && s.ok ? 'ok' : 'off', s && s.ok ? `<span class="gain">+${s.pts}${G.first === p.id ? ' 🥇' : ''}</span>` : '') }).join('')}</div>
      ${order.length ? '' : '<div class="big">Personne n\'a trouvé cette fois !</div>'}`;
  },
  phoneState(ctx, p){
    const G = ctx.G, s = G.st[p.id] || {tries:0, ok:false, lang:'fr'};
    const lang = ctx.mode === 'mix' && G.parts.ta ? s.lang : 'fr', parts = G.parts[lang];
    const shuf = G.sub === 'intro' ? null : shufFor(G, p.id, lang);
    return {key:'v' + G.i + lang, sub:G.sub, n:G.i + 1, total:G.list.length, ref:G.v.ref, hasTa: ctx.mode === 'mix' && !!G.parts.ta, lang,
      pieces: shuf ? shuf.map(i => parts[i]) : null, tries:s.tries, max:MAXTRY, ok:s.ok, good:s.good || null, pts:s.pts || 0, sub2:s.tries + (s.ok ? 'ok' : ''),
      verse: G.sub === 'reveal' ? {fr:G.v.fr, ta: ctx.mode === 'mix' ? G.v.ta : null} : null};
  },
  phone(v, P){
    const esc = P.esc, L = P.local;
    const head = `<div class="row center"><span class="chip">📜 Verset ${v.n} / ${v.total}</span><span class="chip">📖 ${esc(v.ref.fr)}</span></div>`;
    if (v.sub === 'intro') return `${head}<div class="big">📜🧩</div><div class="big">Prépare-toi !</div>`;
    if (v.sub === 'reveal') return `${head}<div class="result ${v.ok ? 'good' : 'bad'} enter"><div class="e">${v.ok ? '🎉' : '😕'}</div>${v.ok ? `<div class="pts">+${v.pts}</div>` : '<div class="big">Pas cette fois</div>'}</div>
      <div class="pq verse">« ${esc(v.verse.fr)} »${v.verse.ta ? `<span class="ta">« ${esc(v.verse.ta)} »</span>` : ''}<div style="margin-top:8px">${P.listen('v')}</div></div>`;
    if (v.ok) return `${head}<div class="result good enter"><div class="e">🎉</div><div class="big">Bravo, c'est juste !</div><div class="pts">+${v.pts}</div></div><p class="hint">👀 Regarde la télé</p>`;
    if (v.tries >= v.max) return `${head}<div class="result bad"><div class="e">😕</div><div class="big">Plus d'essai</div></div><p class="hint">La réponse arrive sur la télé.</p>`;
    if (!L.placed) L.placed = [];
    const placed = L.placed, free = v.pieces.map((w, i) => i).filter(i => !placed.includes(i));
    const good = v.good && !L.touched ? v.good : null;
    return `${head}${v.hasTa && !v.tries ? `<div class="seg"><button data-lang="fr" class="${v.lang === 'fr' ? 'on' : ''}">Puzzle en français</button><button data-lang="ta" class="${v.lang === 'ta' ? 'on' : ''}">Puzzle en tamoul</button></div>` : ''}
      ${BFG.bar()}<div class="chip">Essai ${v.tries + 1} / ${v.max}${v.good ? ' · ' + v.good.filter(Boolean).length + ' morceaux bien placés au dernier essai' : ''}</div>
      <div class="vline" data-drop="line">${placed.length ? placed.map((i, k) => `<button class="piece in ${good ? good[k] ? 'g' : 'b' : ''}" data-un="${k}" draggable="true" data-i="${i}">${esc(v.pieces[i])}</button>`).join('') : '<span class="dim">Touche les morceaux dans le bon ordre…</span>'}</div>
      <div class="vbank">${free.map(i => `<button class="piece" data-put="${i}" draggable="true" data-i="${i}">${esc(v.pieces[i])}</button>`).join('')}</div>
      <div class="act"><button class="gold" data-check ${free.length ? 'disabled' : ''}>✔ Valider</button><button class="small ghost" data-reset>↺ Tout reprendre</button></div>`;
  },
  phoneBind(root, P){
    const v = P.st.view, L = P.local;
    const upd = () => { L.touched = true; P.render() };
    root.querySelectorAll('[data-put]').forEach(b => b.onclick = () => { L.placed.push(+b.dataset.put); BFG.audio.sfx('click'); upd() });
    root.querySelectorAll('[data-un]').forEach(b => b.onclick = () => { L.placed.splice(+b.dataset.un, 1); upd() });
    root.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => P.send({a:'lang', v:b.dataset.lang}));
    const r = root.querySelector('[data-reset]'); if (r) r.onclick = () => { L.placed = []; upd() };
    const c = root.querySelector('[data-check]'); if (c) c.onclick = () => { if (L.placed.length !== v.pieces.length) return; P.send({a:'try', order:L.placed.slice()}); BFG.audio.sfx('sent'); L.touched = false; c.disabled = true };
    // glisser-déposer (souris / tactile récent) : déposer sur un morceau placé = insérer avant lui
    root.querySelectorAll('.piece[draggable]').forEach(b => b.ondragstart = e => e.dataTransfer.setData('text/plain', b.dataset.i));
    const line = root.querySelector('[data-drop]');
    if (line){
      line.ondragover = e => e.preventDefault();
      line.ondrop = e => {
        e.preventDefault(); const i = +e.dataTransfer.getData('text/plain'); if (isNaN(i)) return;
        const tgt = e.target.closest('[data-un]'); const at = tgt ? +tgt.dataset.un : L.placed.length;
        const was = L.placed.indexOf(i); if (was >= 0) L.placed.splice(was, 1);
        L.placed.splice(was >= 0 && was < at ? at - 1 : at, 0, i); upd();
      };
    }
    P.bindSay(root, k => k === 'v' && v.verse ? {fr:v.verse.fr, ta:v.verse.ta} : null);
  }
});
})();

/* =====================================================================
   JEU 5 — BIBLE MYSTÈRE
   Une scène cachée sous 16 tuiles se dévoile peu à peu (et devient de moins en moins
   floue). Reconnaître l'histoire tôt rapporte plus : 100 % / 75 % / 50 % / 30 %.
   Les scènes sont des compositions originales d'émojis (content/mysteres*.js).
   Moteur commun : shared/rounds.js.
   ===================================================================== */
(function(){
const BFG = window.BFG, esc = BFG.esc, ST = () => window.BFG_STORIES || {}, MY = () => window.BFG_MYSTERES || [], LIB = () => window.BFGC || null;
const OPEN = [3, 7, 11, 16], BLUR = [9, 5, 2, 0], MULT = [1, .75, .5, .3];
function scene(sc, order, stage, open, small){
  const n = open ? 16 : OPEN[stage], shown = new Set(order.slice(0, n)), blur = open ? 0 : BLUR[stage];
  return `<div class="mystere ${small ? 'sm' : ''}"><div class="scene" style="background:${sc.bg};filter:blur(${blur}px)">${sc.it.map(([e, x, y, s]) => `<span style="left:${x}%;top:${y}%;font-size:${s}em">${esc(e)}</span>`).join('')}</div>
    <div class="tiles">${Array.from({length:16}, (_, i) => `<i class="${shown.has(i) ? 'off' : ''}">${shown.has(i) ? '' : '❔'}</i>`).join('')}</div></div>`;
}
BFG.makeRoundGame({
  id:'bible-mystere', icon:'🖼️', unit:'Mystère', kind:'opts',
  introNote:'La scène se dévoile peu à peu. Reconnaissez l\'histoire le plus tôt possible !',
  settings:[], defaults:{time:32, count:8}, times:[24,32,40], counts:[5,8,12,20],
  items: set => { const all = MY().filter(x => ST()[x.s]).map(x => ({...x, level:x.l})); return LIB() ? LIB().pool('bible-mystere', all, set) : all },
  prepare(src, set){
    if (LIB()) LIB().played('bible-mystere', set, src.id);
    const st = ST()[src.s], others = BFG.shuffle(Object.keys(ST()).filter(k => k !== src.s && ST()[k].t === st.t)).slice(0, 3);
    const keys = BFG.shuffle([src.s, ...others]);
    return {sc:{bg:src.bg, it:src.it}, order:BFG.shuffle([...Array(16).keys()]), level:src.l, opts:keys.map(k => ST()[k].n), correct:keys.indexOf(src.s), expl:st.x, ref:st.ref, check: LIB() ? LIB().check(st) : null};
  },
  stageAt: () => [0, .25, .5, .75], mult:MULT,
  tvPrompt: (ctx, q, G, stage, open) => scene(q.sc, q.order, stage, open),
  pub: (q, stage, open) => ({sc:q.sc, order:q.order, stage, open}),
  phonePrompt: (v, P) => v.p ? scene(v.p.sc, v.p.order, v.p.stage, v.p.open, true) : ''
});
})();

/* =====================================================================
   JEU 2 — BIBLE EMOJI
   Des émojis racontent une histoire biblique : 4 propositions sur le téléphone.
   À mi-temps, un indice apparaît (le livre biblique) : une réponse donnée après
   l'indice vaut 60 % des points. Bonus de rapidité en plus.
   Moteur commun : shared/rounds.js. Contenu : content/emoji.js + content/stories.js.
   ===================================================================== */
(function(){
const BFG = window.BFG, esc = BFG.esc;
const ST = () => window.BFG_STORIES || {}, EM = () => window.BFG_EMOJI || [];
const book = r => ({fr:'Livre : ' + r.fr.replace(/\s[\d.,\s;à-]+$/, '').replace(/ \d.*$/, ''), ta:r.ta.replace(/\s[\d:\-]+$/, '')});
BFG.makeRoundGame({
  id:'bible-emoji', icon:'😀', unit:'Émoji', kind:'opts',
  introNote:'Quelle histoire racontent ces émojis ? Indice à mi-temps (60 % des points).',
  settings:[{k:'testament', label:'Histoires', opts:[{v:'all', l:'Toute la Bible'}, {v:'AT', l:'Ancien Testament'}, {v:'NT', l:'Nouveau Testament'}]}],
  defaults:{testament:'all', time:25},
  times:[15,25,35,45],
  items: set => EM().filter(x => ST()[x.s] && (set.testament === 'all' || ST()[x.s].t === set.testament)).map(x => ({...x, level:x.l})),
  prepare(src){
    const st = ST()[src.s], others = BFG.shuffle(Object.keys(ST()).filter(k => k !== src.s && ST()[k].t === st.t)).slice(0, 3);
    const keys = BFG.shuffle([src.s, ...others]);
    return {e:src.e, level:src.l, opts:keys.map(k => ST()[k].n), correct:keys.indexOf(src.s), expl:st.x, ref:st.ref, hint:book(st.ref)};
  },
  stageAt: () => [0, .5], mult:[1, .6],
  tvPrompt(ctx, q, G, stage, open){
    return `<div class="qbox enter emo"><div class="emoji-line">${esc(q.e)}</div>
      ${stage >= 1 || open ? `<div class="hintline slide">💡 ${BFG.bi(q.hint, ctx.mode)}</div>` : `<div class="dim">💡 Indice à mi-temps</div>`}</div>`;
  },
  pub: (q, stage, open) => ({e:q.e, hint: stage >= 1 || open ? q.hint : null}),
  phonePrompt: (v, P) => v.p ? `<div class="pq"><div class="emoji-line sm">${P.esc(v.p.e)}</div>${v.p.hint ? `<div class="hintline">💡 ${P.TX(v.p.hint)}</div>` : ''}</div>` : '',
  sayAt: (q, stage) => stage >= 1 ? q.hint : null
});
})();

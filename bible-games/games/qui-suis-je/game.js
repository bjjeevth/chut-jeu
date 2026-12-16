/* =====================================================================
   JEU 3 — QUI SUIS-JE ?
   4 indices apparaissent un par un, du plus difficile au plus facile.
   Répondre au 1er indice = 100 % des points, 2e = 75 %, 3e = 50 %, 4e = 30 %
   (+ bonus de rapidité). Portrait du personnage à la révélation.
   Moteur commun : shared/rounds.js. Contenu : content/personnages*.js.
   ===================================================================== */
(function(){
const BFG = window.BFG, esc = BFG.esc, PS = () => window.BFG_PERSONNAGES || [], LIB = () => window.BFGC || null;
const MULT = [1, .75, .5, .3];
BFG.makeRoundGame({
  id:'qui-suis-je', icon:'🕵️', unit:'Personnage', kind:'opts',
  introNote:'Un nouvel indice toutes les quelques secondes. Plus vous répondez tôt, plus vous gagnez !',
  settings:[{k:'testament', label:'Personnages', opts:[{v:'all', l:'Toute la Bible'}, {v:'AT', l:'Ancien Testament'}, {v:'NT', l:'Nouveau Testament'}]}],
  defaults:{testament:'all', time:40, count:10},
  times:[30,40,60],
  items: set => { const all = PS().filter(x => set.testament === 'all' || x.t === set.testament).map(x => ({...x, level:x.l})); return LIB() ? LIB().pool('qui-suis-je', all, set) : all },
  prepare(src, set){
    if (LIB()) LIB().played('qui-suis-je', set, src.id);
    const others = BFG.shuffle(PS().filter(x => x.id !== src.id && x.t === src.t)).slice(0, 3);
    const list = BFG.shuffle([src, ...others]);
    return {src, level:src.l, clues:src.c, portrait:src.e, opts:list.map(x => x.n), correct:list.findIndex(x => x.id === src.id),
      expl:{fr:'Je suis ' + src.n.fr + '.', ta:'நான் ' + src.n.ta + '.'}, ref:src.ref, check: LIB() ? LIB().check(src) : null};
  },
  stageAt: () => [0, .25, .5, .75], mult:MULT,
  tvPrompt(ctx, q, G, stage, open){
    const L = o => BFG.bi(o, ctx.mode), show = open ? 9 : stage;
    return `<div class="qui">${open ? `<div class="portrait enter">${esc(q.portrait)}</div>` : `<div class="portrait mystery float">❔</div>`}
      <div class="clues">${q.clues.map((c, i) => i <= show ? `<div class="clue slide"><span class="n">${i + 1}</span>${L(c)}<span class="chip" style="margin-left:auto;font-size:.6em">${Math.round(MULT[i] * 100)} %</span></div>` : `<div class="clue hidden"><span class="n">${i + 1}</span>…</div>`).join('')}</div>
      ${G.sub === 'ask' ? `<button class="small ghost" style="background:var(--violet)" data-a="g" data-g="replay">🔁 Réécouter l'indice</button>` : ''}</div>`;
  },
  pub: (q, stage, open) => ({clues:q.clues.slice(0, open ? 9 : stage + 1), portrait: open ? q.portrait : null}),
  phonePrompt: (v, P) => v.p ? `${v.p.portrait ? `<div class="portrait sm">${P.esc(v.p.portrait)}</div>` : ''}<div class="clues">${v.p.clues.map((c, i) => `<div class="clue slide" style="font-size:18px"><span class="n">${i + 1}</span><span>${P.TX(c)}</span><span style="margin-left:auto">${P.listen('c' + i, true)}</span></div>`).join('')}</div>` : '',
  sayKey: (v, k) => k[0] === 'c' && v.p ? v.p.clues[+k.slice(1)] : null,
  sayAt: (q, stage) => q.clues[stage]
});
})();

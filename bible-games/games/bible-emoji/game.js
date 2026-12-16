/* =====================================================================
   JEU 2 — BIBLE EMOJI
   Des émojis racontent une histoire biblique : 4 propositions sur le téléphone.
   À mi-temps, un indice apparaît (le livre biblique) : une réponse donnée après
   l'indice vaut 60 % des points. Bonus de rapidité en plus.
   Moteur commun : shared/rounds.js. Contenu : content/emoji*.js + content/stories*.js
   (+ content/personnages*.js pour les énigmes « personnage »).
   ===================================================================== */
(function(){
const BFG = window.BFG, esc = BFG.esc;
const ST = () => window.BFG_STORIES || {}, EM = () => window.BFG_EMOJI || [], PS = () => window.BFG_PERSONNAGES || [], LIB = () => window.BFGC || null;
const book = r => ({fr:'Livre : ' + r.fr.replace(/\s[\d.,\s;à-]+$/, '').replace(/ \d.*$/, ''), ta:r.ta.replace(/\s[\d:\-]+$/, '')});
/* Trois sortes d'énigmes (content/emoji.js, emoji-2.js) :
   {s:'clé d'histoire'} → une histoire de content/stories*.js ; {p:'id'} → un personnage de content/personnages*.js ;
   {k:'lieu'|'objet'|'livre', a:{fr,ta}, x, ref} → un lieu, un objet ou un livre biblique. */
const person = x => PS().find(p => p.id === x.p);
const kindOf = x => x.s ? 'histoire' : x.p ? 'personnage' : x.k;
const testOf = x => x.s ? (ST()[x.s] || {}).t : x.p ? (person(x) || {}).t : x.t || null;
const valid = x => x.s ? !!ST()[x.s] : x.p ? !!person(x) : !!(x.a && x.ref);
const KINDS = {all:null, histoires:['histoire'], personnages:['personnage'], divers:['lieu', 'objet', 'livre']};
function list(set){
  const kinds = KINDS[set.kind] || null;
  return EM().filter(x => valid(x) && (!kinds || kinds.includes(kindOf(x))) && (set.testament === 'all' || !testOf(x) || testOf(x) === set.testament)).map(x => ({...x, level:x.l}));
}
BFG.makeRoundGame({
  id:'bible-emoji', icon:'😀', unit:'Émoji', kind:'opts',
  introNote:'Que racontent ces émojis ? Indice à mi-temps (60 % des points).',
  settings:[{k:'testament', label:'Partie de la Bible', opts:[{v:'all', l:'Toute la Bible'}, {v:'AT', l:'Ancien Testament'}, {v:'NT', l:'Nouveau Testament'}]},
    {k:'kind', label:'Énigmes', opts:[{v:'all', l:'Tout mélangé'}, {v:'histoires', l:'Histoires'}, {v:'personnages', l:'Personnages'}, {v:'divers', l:'Lieux, objets, livres'}]}],
  defaults:{testament:'all', kind:'all', time:25},
  times:[15,25,35,45],
  items: set => { const all = list(set); return LIB() ? LIB().pool('bible-emoji', all, set) : all },
  prepare(src, set){
    if (LIB()) LIB().played('bible-emoji', set, src.id);
    const check = LIB() ? LIB().check(src) : null;
    if (src.p){                                   // un personnage : 3 autres personnages du même testament
      const me = person(src), others = BFG.shuffle(PS().filter(p => p.id !== me.id && p.t === me.t)).slice(0, 3), l = BFG.shuffle([me, ...others]);
      return {e:src.e, level:src.l, opts:l.map(p => p.n), correct:l.indexOf(me), expl:{fr:'C\'est ' + me.n.fr + '.', ta:me.n.ta + '.'}, ref:me.ref, hint:book(me.ref), check};
    }
    if (src.a){                                   // un lieu, un objet ou un livre : 3 autres de la même sorte
      const others = BFG.shuffle(EM().filter(x => x.a && x.k === src.k && x.id !== src.id)).slice(0, 3), l = BFG.shuffle([src, ...others]);
      return {e:src.e, level:src.l, opts:l.map(x => x.a), correct:l.findIndex(x => x.id === src.id), expl:src.x, ref:src.ref, hint:book(src.ref), check};
    }
    const st = ST()[src.s], others = BFG.shuffle(Object.keys(ST()).filter(k => k !== src.s && ST()[k].t === st.t)).slice(0, 3);
    const keys = BFG.shuffle([src.s, ...others]);
    return {e:src.e, level:src.l, opts:keys.map(k => ST()[k].n), correct:keys.indexOf(src.s), expl:st.x, ref:st.ref, hint:book(st.ref), check};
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

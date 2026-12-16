/* =====================================================================
   JEU 7 — VRAI OU FAUX BIBLIQUE
   Une affirmation : VRAI ou FAUX ? Correction et référence après chaque réponse.
   Mode « Rafale » : 6 s par affirmation, enchaînement sans pause, bonus de série
   (+25 % à partir de 3 bonnes réponses d'affilée), classement toutes les 5.
   Moteur commun : shared/rounds.js. Contenu : content/vraifaux.js.
   ===================================================================== */
(function(){
const BFG = window.BFG, VF = () => window.BFG_VRAIFAUX || [];
BFG.makeRoundGame({
  id:'vrai-faux', icon:'✅', unit:'Affirmation', kind:'vf',
  introNote:'Vrai ou faux ? Répondez vite : la rapidité rapporte des points.',
  settings:[{k:'rythme', label:'Rythme', opts:[{v:'normal', l:'Normal'}, {v:'rafale', l:'⚡ Rafale (6 s, bonus de série)'}]}],
  defaults:{rythme:'normal', time:15, count:15},
  times:[10,15,20],
  counts:[5,10,15,20,30],
  rafale: set => set.rythme === 'rafale',
  timeOf: set => set.rythme === 'rafale' ? 6 : +set.time || 15,
  items: () => VF().map(x => ({...x, level:x.l})),
  prepare: src => ({s:src.s, level:src.l, correct: src.a ? 0 : 1, expl:src.x, ref:src.ref}),
  tvPrompt: (ctx, q) => `<div class="qbox enter"><div class="q">${BFG.bi(q.s, ctx.mode)}</div></div>`,
  pub: q => ({s:q.s}),
  phonePrompt: (v, P) => v.p ? `<div class="pq">${P.TX(v.p.s)}<div style="margin-top:8px">${P.listen('s')}</div></div>` : '',
  sayKey: (v, k) => k === 's' && v.p ? v.p.s : null,
  sayAt: (q, stage) => stage === 0 ? q.s : null
});
})();

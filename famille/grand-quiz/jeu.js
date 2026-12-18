/* LE GRAND QUIZ — quiz familial bilingue français / tamoul, trois niveaux puis une grande finale.
   Contenu : questions.js (format décrit en tête du fichier). */
(function(){
'use strict';
const F = window.Famille, esc = F.esc;
const CATS = [
  {v:'cfr', label:'🇫🇷 Culture française'}, {v:'cta', label:'🪷 Culture tamoule'}, {v:'geo', label:'🌍 Géographie'}, {v:'ani', label:'🐾 Animaux'},
  {v:'cui', label:'🍲 Cuisine'}, {v:'sci', label:'🔬 Sciences'}, {v:'cin', label:'🎬 Cinéma et musique'}, {v:'his', label:'🏛️ Histoire'},
  {v:'bib', label:'📖 Bible et culture générale'}, {v:'log', label:'🧩 Logique'},
];
const NOM_CAT = Object.fromEntries(CATS.map(c => [c.v, c.label]));
const NIVEAUX = {1:{nom:'Famille', em:'🟢', ta:'குடும்பம்', tr:'Kudumbam'}, 2:{nom:'Challenge', em:'🟠', ta:'சவால்', tr:'Savaal'}, 3:{nom:'Expert', em:'🔴', ta:'நிபுணர்', tr:'Nipunar'}, 4:{nom:'Grande finale', em:'🏆', ta:'இறுதிச் சுற்று', tr:'Irudhich chutru'}};
const TYPES = {qcm:'❓ Question', vf:'✔️ Vrai ou faux', image:'🖼️ Image mystère', piege:'⚠️ Question piège'};
const VF = [{fr:'Vrai', ta:'சரி', tr:'Sari'}, {fr:'Faux', ta:'தவறு', tr:'Thavaru'}];
const VUES = 'famille-quiz-vues';

/* ---------- Lecture de la banque de questions ---------- */
function lire(txt){
  const res = [];
  (txt || '').trim().split(/\n\s*\n/).forEach((bloc, k) => {
    try {
      const L = bloc.trim().split('\n').map(l => l.trim()).filter(Boolean);
      const h = L[0].split('|');
      const q = {id:'q' + F.empreinte(h[3]), n:+h[0], c:h[1], t:h[2], q:{fr:h[3], ta:h[4] || '', tr:h[5] || ''}, img:h[6] || '', choix:[], x:null};
      for (const l of L.slice(1)){
        const [fr, ta = '', tr = ''] = l.slice(1).split('|');
        if (l[0] === '=' || l[0] === '-') q.choix.push({fr, ta, tr, ok:l[0] === '='});
        if (l[0] === '>') q.x = {fr, ta, tr};
      }
      if (q.t === 'vf'){ const vrai = q.choix[0] && q.choix[0].fr === 'Vrai'; q.choix = VF.map((v, i) => ({...v, ok:i === 0 ? vrai : !vrai})) }
      if (!q.n || !q.q.fr || q.choix.filter(c => c.ok).length !== 1 || q.choix.length < 2) throw new Error('question incomplète');
      res.push(q);
    } catch(e){ console.warn('Question ignorée (bloc ' + (k + 1) + ') : ' + e.message) }
  });
  return res;
}
const BANQUE = lire(window.QUIZ_TEXTE);
const PAR_ID = Object.fromEntries(BANQUE.map(q => [q.id, q]));

/* ---------- Choix des questions d'une partie ---------- */
function tirer(cfg, n, niveau, deja){
  const vues = new Set(F.store.get(VUES, []));
  const cats = cfg.cats && cfg.cats.length ? cfg.cats : CATS.map(c => c.v);
  const ordre = q => (vues.has(q.id) ? 1 : 0) + Math.random() * .5;
  const trier = l => l.filter(q => !deja.has(q.id)).sort((a, b) => ordre(a) - ordre(b));
  let pool = trier(BANQUE.filter(q => q.n === niveau && cats.includes(q.c)));
  if (pool.length < n) pool = [...pool, ...trier(BANQUE.filter(q => q.n === niveau && !cats.includes(q.c)))];
  if (pool.length < n) pool = [...pool, ...trier(BANQUE.filter(q => Math.abs(q.n - niveau) === 1 && !pool.includes(q)))];
  /* variété : surtout des QCM, avec quelques vrai/faux, images et pièges */
  const res = [], par = t => pool.filter(q => q.t === t && !res.includes(q));
  const cible = {vf:Math.max(1, Math.round(n * .15)), image:Math.max(1, Math.round(n * .15)), piege:Math.max(niveau === 4 ? 0 : 1, Math.round(n * .12))};
  for (const t of ['vf', 'image', 'piege']) par(t).slice(0, cible[t]).forEach(q => res.length < n && res.push(q));
  for (const q of pool) if (res.length < n && !res.includes(q)) res.push(q);
  res.forEach(q => deja.add(q.id));
  return F.melanger(res).map(q => q.id);
}
function programme(cfg, nbEq){
  const deja = new Set(), plan = [];
  const tours = +cfg.tours || 2;
  for (const niv of (cfg.niveaux || [1, 2, 3]).map(Number).sort()) plan.push({niv, ids:tirer(cfg, tours * nbEq, niv, deja)});
  if (cfg.finale) plan.push({niv:4, ids:tirer(cfg, nbEq, 4, deja)});
  return plan;
}
function retenir(id){ const v = F.store.get(VUES, []).filter(x => x !== id); v.push(id); F.store.set(VUES, v.slice(-220)) }

/* ---------- Une question ---------- */
const LETTRES = ['A', 'B', 'C', 'D'];
async function uneQuestion(api, q, niv, eq, num, total){
  const cfg = api.cfg, b = cfg.bareme || {}, bi = api.langue !== 'fr';
  const base = (niv === 4 ? (b.n3 ?? 200) * 2 : niv === 3 ? (b.n3 ?? 200) : niv === 2 ? (b.n2 ?? 150) : (b.n1 ?? 100));
  const bonus = b.bonus ?? 50, reflexion = +cfg.temps || 45, lecture = +cfg.lecture || 0;
  const choix = q.t === 'vf' ? q.choix : F.melanger(q.choix);
  const bon = choix.findIndex(c => c.ok);
  api.tour(eq); api.bloquer([]);
  api.qui(`${api.equipes[eq].em} <b>${esc(api.equipes[eq].nom)}</b> : ${api.mots().aVous} de répondre !`, eq);
  const s = api.scene;
  s.innerHTML = `<div class="gq">
    <div class="gq-badges"><span class="pastille niv">${NIVEAUX[niv].em} ${esc(NIVEAUX[niv].nom)}${niv === 4 ? ' · points doublés' : ''}</span><span class="pastille">${esc(NOM_CAT[q.c] || '')}</span><span class="pastille ${q.t === 'piege' ? 'piege' : ''}">${TYPES[q.t]}</span></div>
    <div class="gq-q">${F.bi({...q.q, dit:q.q.fr}, {langue:api.langue})}</div>
    <div class="gq-corps">${q.t === 'image' ? `<div class="gq-img"><span>${esc(q.img)}</span></div>` : ''}
      <div class="fx-qcm ${q.t === 'vf' ? 'vf' : ''}">${choix.map((c, i) => `<button data-i="${i}"><span class="l">${LETTRES[i]}</span><span class="t"><span>${esc(c.fr)}</span>${bi && c.ta && c.ta !== c.fr ? `<span class="ta" lang="ta">${esc(c.ta)}</span>${c.tr ? `<span class="tr">${esc(c.tr)}</span>` : ''}` : ''}</span></button>`).join('')}</div>
    </div>
    ${lecture ? '<div class="gq-lecture" title="Temps de lecture"><i></i></div>' : ''}
  </div>`;
  const tuiles = [...s.querySelectorAll('.fx-qcm button')];
  /* Image mystère : zoom qui recule peu à peu */
  if (q.t === 'image'){
    const sp = s.querySelector('.gq-img span'), ox = F.entre(25, 75), oy = F.entre(25, 75);
    sp.style.transformOrigin = `${ox}% ${oy}%`; sp.style.transform = 'scale(5.5)'; sp.style.filter = 'blur(6px)';
    const d = (lecture + reflexion * .6) * 1000;
    requestAnimationFrame(() => requestAnimationFrame(() => { sp.style.transitionDuration = d + 'ms'; sp.style.transform = 'scale(1)'; sp.style.filter = 'blur(0)' }));
  }
  /* Lecture à voix haute automatique (réglage) */
  if (cfg.voix === 'fr' || cfg.voix === 'bi'){
    F.dire(q.q.fr, 'fr');
    if (cfg.voix === 'bi' && bi && q.q.ta) setTimeout(() => { if (api.vivant()) F.dire(q.q.ta, 'ta') }, Math.min(9000, 900 + q.q.fr.length * 70));
  }
  /* Temps de lecture : la question est visible, le chrono démarre ensuite */
  if (lecture){
    const barre = s.querySelector('.gq-lecture i');
    requestAnimationFrame(() => { barre.style.transitionDuration = lecture + 's'; barre.style.width = '100%' });
    api.aide([['Entrée', 'Passer le temps de lecture']]);
    await api.course([api.attendre(lecture * 1000), api.actions([{id:'go', label:'📖 Temps de lecture… lancer le chrono', cls:'ciel', primaire:true}])]);
    s.querySelector('.gq-lecture')?.remove();
  }
  api.aide([['A B C D', 'Réponse de l\'équipe'], ['Échap', 'Pause'], ['S', 'Passer']]);
  /* Réponse : touches A B C D (V / F), clic sur une tuile, ou « Passer » */
  const repondre = (permis) => {
    let off = () => {}, h = null;
    const p = new Promise(res => {
      off = F.lier([...permis.map(i => LETTRES[i].toLowerCase()), ...(q.t === 'vf' ? ['v', 'f'] : [])], k => {
        const i = k === 'v' ? 0 : k === 'f' && q.t === 'vf' ? 1 : LETTRES.findIndex(l => l.toLowerCase() === k);
        if (permis.includes(i)){ F.son('clic'); res('c' + i) }
      });
      h = e => { const t = e.target.closest('.fx-qcm button'); if (t && permis.includes(+t.dataset.i)){ F.son('clic'); res('c' + t.dataset.i) } };
      s.addEventListener('click', h);
    });
    const grille = s.querySelector('.fx-qcm'); grille.classList.add('actif');
    p.annuler = () => { off(); s.removeEventListener('click', h); grille.classList.remove('actif') };
    return p;
  };
  const passer = () => api.actions([{id:'passer', label:'⏭ Passer', touche:'s', toucheTxt:'S'}]);
  /* Téléphones de l'équipe (ou du joueur) qui a la main : ils affichent A B C D et peuvent répondre. */
  const surTel = (ids, permis, secondes) => {
    if (!ids.length) return [];
    api.tel.vue(ids, {type:'choix', titre:'Ta réponse ?', texte:q.q.fr, chrono:secondes, alerte:true,
      options:permis.map(i => ({id:'c' + i, l:LETTRES[i], t:choix[i].fr, ta:bi && choix[i].ta !== choix[i].fr ? choix[i].ta : ''}))});
    return [api.tel.action(ids, permis.map(i => 'c' + i)).then(x => x.id)];
  };
  const telEq = api.tel.equipe(eq);
  const mt = api.minuteur(reflexion);
  let r = await api.course([repondre([0, 1, 2, 3].slice(0, choix.length)), passer(), mt.fin.then(() => 'temps'), ...surTel(telEq, [0, 1, 2, 3].slice(0, choix.length), reflexion)]);
  api.tel.liberer(telEq);
  const ecoule = mt.ecoule(); mt.cacher();
  let gagnant = null, faux = -1;
  if (r && r[0] === 'c'){
    const i = +r.slice(1);
    if (i === bon){
      gagnant = eq;
      const rapide = bonus > 0 && ecoule <= reflexion * 1000 / 3;
      api.points(eq, base + (rapide ? bonus : 0), {label:q.q.fr});
      if (rapide) F.toast(`⚡ Bonus de rapidité : +${bonus} !`, 'ok');
    } else { faux = i; tuiles[i].classList.add('faux'); F.son('faux') }
  } else if (r === 'temps') F.toast('⏰ Temps écoulé !');
  /* Rebond : une autre équipe peut tenter sa chance pour la moitié des points */
  if (gagnant == null && r !== 'passer' && cfg.rebond && api.n > 1 && choix.length > 2){
    const autres = api.equipes.map((e, i) => i).filter(i => i !== eq);
    api.tour(null); api.bloquer([eq]);
    api.qui(`🔁 <b>Rebond !</b> ${api.mots().uneAutre} connaît la réponse ? Buzzez !`);
    api.aide([['Espace / 1-4', 'Buzzer'], ['S', 'Personne']]);
    const t2 = api.minuteur(12);
    const rb = await api.course([api.buzzer({equipes:autres}), t2.fin.then(() => null), api.actions([{id:'personne', label:'🙅 Personne', touche:'s', toucheTxt:'S'}]).then(() => null)]);
    t2.cacher();
    if (rb != null){
      api.tour(rb); api.qui(`${api.equipes[rb].em} <b>${esc(api.equipes[rb].nom)}</b> tente le rebond : quelle réponse ?`, rb);
      api.aide([['A B C D', 'Réponse'], ['Échap', 'Pause']]);
      const permis = [0, 1, 2, 3].slice(0, choix.length).filter(i => i !== faux);
      const telRb = api.tel.equipe(rb);
      const r2 = await api.course([repondre(permis), api.actions([{id:'non', label:'Aucune réponse', touche:'s', toucheTxt:'S'}]), ...surTel(telRb, permis, 0)]);
      api.tel.liberer(telRb);
      if (r2 && r2[0] === 'c' && +r2.slice(1) === bon){ gagnant = rb; api.points(rb, Math.round(base * (b.rebond ?? 50) / 100), {label:q.q.fr + ' (rebond)'}) }
      else if (r2 && r2[0] === 'c'){ tuiles[+r2.slice(1)].classList.add('faux'); F.son('faux') }
    }
  }
  /* Révélation */
  F.taire();
  tuiles.forEach((t, i) => { t.classList.toggle('bon', i === bon); if (i !== bon && !t.classList.contains('faux')) t.classList.add('eteint') });
  if (gagnant != null){ F.son('bon'); api.confettis(40) } else F.son('revele');
  if (q.x) s.querySelector('.gq').insertAdjacentHTML('beforeend', `<div class="gq-expli">💡 ${esc(q.x.fr)}${bi && q.x.ta ? `<div class="ta" lang="ta">${esc(q.x.ta)}</div>` : ''}</div>`);
  const sp = s.querySelector('.gq-img span'); if (sp){ sp.style.transitionDuration = '.6s'; sp.style.transform = 'scale(1)'; sp.style.filter = 'none' }
  retenir(q.id);
  api.tour(null); api.bloquer([]);
  api.qui(gagnant != null ? `✅ Bravo ${api.equipes[gagnant].em} <b>${esc(api.equipes[gagnant].nom)}</b> !` : `La bonne réponse était <b>${LETTRES[bon]}</b> : ${esc(choix[bon].fr)}`, gagnant);
  api.aide([['Entrée', num < total ? 'Question suivante' : 'Suite']]);
  await api.actions([
    {id:'ecoute', label:'🔊 Réponse', cls:'fantome', touche:'r', toucheTxt:'R'},
    {id:'suite', label:num < total ? 'Question suivante →' : 'Suite →', cls:'or', primaire:true},
  ]).then(async function boucle(id){
    if (id === 'ecoute'){ F.dire(choix[bon].fr, 'fr'); if (bi && choix[bon].ta) setTimeout(() => F.dire(choix[bon].ta, 'ta'), 1600); return api.actions([{id:'ecoute', label:'🔊 Réponse', cls:'fantome', touche:'r', toucheTxt:'R'}, {id:'suite', label:num < total ? 'Question suivante →' : 'Suite →', cls:'or', primaire:true}]).then(boucle) }
  });
  F.taire();
}

/* ---------- Déclaration du jeu ---------- */
F.jeu({
  id:'grand-quiz', titre:'Le Grand Quiz', sousTitre:'பெரிய வினாடி வினா', emoji:'🧠', deco:['❓', '🏆', '💡'], bilingue:true,
  degrade:'linear-gradient(135deg,#11998e,#38ef7d)', couleurs:['#11998e', '#f7b733', '#7f5af0'],
  desc:'Un grand quiz familial en français et en tamoul : trois niveaux de plus en plus corsés, puis une grande finale à points doublés.',
  audioSecours:window.QUIZ_AUDIO_TA ? {dossier:'audio-ta/', liste:window.QUIZ_AUDIO_TA} : null,
  reglages:[
    {id:'tours', label:'Questions par niveau', aide:'Chaque équipe reçoit ce nombre de questions à chaque niveau.', type:'choix', def:2, options:[1, 2, 3, 4].map(v => ({v, label:v + ' par équipe'}))},
    {id:'niveaux', label:'Niveaux joués', type:'multi', def:[1, 2, 3], options:[1, 2, 3].map(v => ({v, label:NIVEAUX[v].em + ' ' + NIVEAUX[v].nom}))},
    {id:'finale', label:'Grande finale (points doublés)', type:'oui', def:true},
    {id:'cats', label:'Catégories', type:'multi', def:CATS.map(c => c.v), options:CATS},
    {id:'temps', label:'Temps de réflexion', aide:'Assez long pour laisser lire tout le monde.', type:'choix', def:45, options:[30, 45, 60, 90].map(v => ({v, label:v + ' s'}))},
    {id:'lecture', label:'Temps de lecture avant le chrono', type:'choix', def:6, options:[{v:0, label:'Aucun'}, {v:6, label:'6 s'}, {v:10, label:'10 s'}, {v:15, label:'15 s'}]},
    {id:'voix', label:'Lire la question à voix haute', aide:'Sinon, boutons 🔊 Français et 🔊 தமிழ் sous chaque question.', type:'choix', def:'non', options:[{v:'non', label:'🔇 Non'}, {v:'fr', label:'🔊 En français'}, {v:'bi', label:'🔊 Français puis tamoul'}]},
    {id:'rebond', label:'Rebond', aide:'Si l\'équipe se trompe, les autres peuvent buzzer pour la moitié des points.', type:'oui', def:true},
    {id:'bareme', label:'Barème (points)', type:'bareme', lignes:[
      {id:'n1', label:'Niveau Famille', def:100}, {id:'n2', label:'Niveau Challenge', def:150}, {id:'n3', label:'Niveau Expert (finale : × 2)', def:200},
      {id:'bonus', label:'Bonus de rapidité (premier tiers du temps)', def:50}, {id:'rebond', label:'Rebond (% des points)', def:50}]},
  ],
  presentation(cfg, S){
    const b = cfg.bareme || {}, n = S.equipes.length, tours = +cfg.tours || 2;
    const nivs = (cfg.niveaux || [1, 2, 3]).map(Number).sort();
    return {
      regles:[
        S.mode === 'solo' ? 'Chaque question est posée à <b>un joueur</b>, à tour de rôle. Il répond à voix haute ; l\'organisateur appuie sur <b>A, B, C ou D</b>.' : 'Chaque question est posée à <b>une équipe</b>, à tour de rôle. Elle répond à voix haute ; l\'organisateur appuie sur <b>A, B, C ou D</b>.',
        ...(F.tel && F.tel.actif() ? ['📱 <b>Avec un téléphone</b> : la réponse A, B, C ou D se touche directement sur le téléphone de celui (ou de l\'équipe) qui a la main. Au rebond, le buzzer est sur les téléphones.'] : []),
        `La question s'affiche en français${cfg.langue !== 'fr' ? ', en tamoul et en lettres latines (prononciation)' : ''}. Les boutons 🔊 la lisent à voix haute.`,
        `${cfg.lecture ? `Un temps de lecture de ${cfg.lecture} s, puis ` : ''}${cfg.temps} secondes pour répondre.`,
        cfg.rebond ? `Mauvaise réponse : <b>rebond</b> ! ${S.mode === 'solo' ? 'Les autres joueurs' : 'Les autres équipes'} peuvent buzzer pour gagner la moitié des points.` : 'Mauvaise réponse : la bonne réponse est révélée.',
        'Types de questions : choix multiples, vrai ou faux, image mystère et questions pièges ⚠️.',
      ],
      manches:[...nivs.map(v => `${NIVEAUX[v].em} Niveau ${NIVEAUX[v].nom} : ${tours * n} questions`), ...(cfg.finale ? [`🏆 Grande finale : ${n} questions difficiles, points doublés`] : [])],
      points:[['Niveau Famille', (b.n1 ?? 100) + ' pts'], ['Niveau Challenge', (b.n2 ?? 150) + ' pts'], ['Niveau Expert', (b.n3 ?? 200) + ' pts'], ['Bonus de rapidité', '+' + (b.bonus ?? 50) + ' pts'], ['Grande finale', 'points doublés'], ...(cfg.rebond ? [['Rebond', (b.rebond ?? 50) + ' % des points']] : [])],
      commandes:[['A B C D', 'Réponse de l\'équipe (V / F pour vrai ou faux)'], ['S', 'Passer la question'], ['R', 'Réécouter la réponse']],
    };
  },
  bilan(S){ return [`${BANQUE.length} questions dans la banque`] },
  async demarrer(api, etat){
    if (!BANQUE.length){ F.toast('La banque de questions est vide ou illisible.', 'err'); return }
    const plan = etat && etat.plan || programme(api.cfg, api.n);
    let p0 = etat ? etat.p : 0, q0 = etat ? etat.q : 0;
    const total = plan.reduce((s, x) => s + x.ids.length, 0);
    let num = plan.slice(0, p0).reduce((s, x) => s + x.ids.length, 0) + q0;
    for (let p = p0; p < plan.length; p++){
      const {niv, ids} = plan[p];
      if (!ids.length) continue;
      if (!(etat && p === p0 && q0 > 0)){
        const N = NIVEAUX[niv];
        await api.banniere({em:N.em, titre:niv === 4 ? 'Grande finale !' : `Niveau ${p + 1} : ${N.nom}`, texte:niv === 4 ? 'Les questions les plus difficiles. Tous les points sont doublés !' : `${ids.length} questions${niv === 1 ? ' pour tout le monde' : niv === 2 ? ', un peu plus corsées' : ' pour les experts'}.`, ta:`${N.ta} (${N.tr})`, duree:3200});
      }
      for (let k = (p === p0 ? q0 : 0); k < ids.length; k++){
        const q = PAR_ID[ids[k]]; num++;
        if (!q) continue;
        api.sauver({plan, p, q:k}); api.resume(`${NIVEAUX[niv].nom}, question ${k + 1} sur ${ids.length}`);
        api.etape(`${NIVEAUX[niv].em} ${NIVEAUX[niv].nom} · ${k + 1} / ${ids.length}`);
        const eq = (k + p) % api.n;
        await uneQuestion(api, q, niv, eq, num, total);
      }
    }
  },
});
})();

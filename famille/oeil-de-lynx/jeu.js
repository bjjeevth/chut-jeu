/* ŒIL DE LYNX — jeu d'observation : image flash, différence, objet disparu, séquence, scène complexe.
   Les scènes sont fabriquées par le jeu à partir des objets de objets.js : aucune image à télécharger. */
(function(){
'use strict';
const F = window.Famille, esc = F.esc;
const lignes = t => (t || '').trim().split('\n').map(l => l.trim()).filter(Boolean);
const OBJ = lignes(window.LYNX_OBJETS).map(l => { const [e, f, fr, ta, tr] = l.split('|'); return {e, f, fr, ta, tr} });
const FORMES = lignes(window.LYNX_FORMES).map(l => { const [id, fr, ta, tr] = l.split('|'); return {id, fr, ta, tr} });
const COULEURS = lignes(window.LYNX_COULEURS).map(l => { const [c, fr, ta, tr] = l.split('|'); return {c, fr, ta, tr} });
const DESSINS = {
  rond:'<circle cx="50" cy="50" r="42"/>', carre:'<rect x="9" y="9" width="82" height="82" rx="10"/>', triangle:'<polygon points="50,6 95,90 5,90"/>',
  etoile:'<polygon points="50,4 61,37 96,37 68,58 79,93 50,72 21,93 32,58 4,37 39,37"/>', coeur:'<path d="M50 90C20 68 4 50 4 31A23 23 0 0 1 50 23A23 23 0 0 1 96 31C96 50 80 68 50 90Z"/>',
  losange:'<polygon points="50,3 95,50 50,97 5,50"/>',
};
const forme = (f, c) => `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="${c}" stroke="#fff" stroke-width="5" stroke-linejoin="round">${DESSINS[f] || DESSINS.rond}</g></svg>`;
/* objets qui ne se ressemblent pas une fois retournés (pour la différence « en miroir ») */
const ASYM = new Set(['auto', 'transport', 'ciel', 'mer', 'grand', 'petit', 'chien', 'ferme', 'rongeur']);

const MANCHES = {
  flash:{em:'⚡', nom:'Image flash', fr:'Une image s\'affiche quelques secondes : mémorisez-la !', ta:'சில விநாடிகள் ஒரு படம் தோன்றும்: அதை நினைவில் வையுங்கள்!', tr:'Sila vinaadigal oru padam thondrum: athai ninaivil vaiyungal!'},
  difference:{em:'🔍', nom:'Trouve la différence', fr:'Deux images presque identiques : trouvez ce qui a changé !', ta:'ஏறக்குறைய ஒரே மாதிரியான இரண்டு படங்கள்: என்ன மாறியது என்று கண்டுபிடியுங்கள்!', tr:'Erakkuraiya ore maathiriyaana irandu padangal: enna maariyathu endru kandupidiyungal!'},
  disparu:{em:'🫥', nom:'L\'objet disparu', fr:'Mémorisez la scène : un objet va disparaître !', ta:'காட்சியை நினைவில் வையுங்கள்: ஒரு பொருள் மறைந்துவிடும்!', tr:'Kaatchiyai ninaivil vaiyungal: oru porul marainthuvidum!'},
  sequence:{em:'🔷', nom:'Séquence', fr:'Des formes de couleur défilent : retrouvez le bon ordre !', ta:'வண்ண வடிவங்கள் ஒவ்வொன்றாக வரும்: சரியான வரிசையைக் கண்டுபிடியுங்கள்!', tr:'Vanna vadivangal ovvondraaga varum: sariyaana varisaiyaik kandupidiyungal!'},
  scene:{em:'🏙️', nom:'Scène complexe', fr:'Une grande scène pleine d\'objets : comptez vite et bien !', ta:'பொருட்கள் நிறைந்த ஒரு பெரிய காட்சி: வேகமாகவும் சரியாகவும் எண்ணுங்கள்!', tr:'Porutkal niraintha oru periya kaatchi: vegamaagavum sariyaagavum ennungal!'},
};
const ORDRE = ['flash', 'difference', 'disparu', 'sequence', 'scene'];
const NIV = {
  1:{nom:'Facile', em:'🟢', flash:{c:4, r:3, n:7, types:3, vue:6}, disparu:{c:4, r:2, n:6, vue:7}, diff:{c:4, r:3}, seq:{n:3, vue:1100}, scene:{c:6, r:4, n:15, types:4}},
  2:{nom:'Moyen', em:'🟠', flash:{c:5, r:3, n:10, types:4, vue:5}, disparu:{c:5, r:3, n:9, vue:6}, diff:{c:5, r:4}, seq:{n:4, vue:850}, scene:{c:7, r:5, n:23, types:5}},
  3:{nom:'Difficile', em:'🔴', flash:{c:6, r:4, n:14, types:5, vue:4}, disparu:{c:6, r:3, n:12, vue:5}, diff:{c:6, r:4}, seq:{n:5, vue:650}, scene:{c:8, r:5, n:30, types:6}},
};
const TXT = {
  memorise:{fr:'Mémorisez !', ta:'நினைவில் வையுங்கள்!', tr:'Ninaivil vaiyungal!'},
  present:{fr:'Quel objet était dans l\'image ?', ta:'படத்தில் இருந்த பொருள் எது?', tr:'Padaththil iruntha porul ethu?'},
  disparu:{fr:'Quel objet a disparu ?', ta:'எந்தப் பொருள் மறைந்தது?', tr:'Enthap porul marainthathu?'},
  difference:{fr:'Où est la différence ? Touchez la case qui a changé.', ta:'வித்தியாசம் எங்கே? மாறிய கட்டத்தைத் தொடுங்கள்.', tr:'Viththiyaasam enge? Maariya kattaththaith thodungal.'},
  sequence:{fr:'Quelle était la bonne séquence ?', ta:'சரியான வரிசை எது?', tr:'Sariyaana varisai ethu?'},
  regarde:{fr:'Regardez bien…', ta:'நன்றாகப் பாருங்கள்…', tr:'Nandraagap paarungal…'},
};
const combienEtait = o => ({fr:`Combien y avait-il de ${o.e} (${o.fr}) ?`, ta:`${o.ta} எத்தனை இருந்தன?`, tr:`${o.tr} ethanai irunthana?`});
const combienVois = o => ({fr:`Combien voyez-vous de ${o.e} (${o.fr}) ?`, ta:`${o.ta} எத்தனை தெரிகின்றன?`, tr:`${o.tr} ethanai therigindrana?`});

/* ---------- Fabrication des scènes ---------- */
const melange = F.melanger;
function choisirTypes(k, niv, sauf = []){
  const libres = OBJ.filter(o => !sauf.includes(o));
  if (niv >= 3){
    /* niveau difficile : des objets qui se ressemblent */
    const fams = melange([...new Set(libres.map(o => o.f))]).filter(f => libres.filter(o => o.f === f).length >= 2);
    const res = [];
    for (const f of fams){ for (const o of melange(libres.filter(o => o.f === f)).slice(0, 3)) if (res.length < k) res.push(o); if (res.length >= k) break }
    return melange(res);
  }
  const res = [], fams = new Set();
  for (const o of melange(libres)) if (res.length < k && (niv === 2 || !fams.has(o.f))){ res.push(o); fams.add(o.f) }
  return res;
}
function placer(c, r, liste){
  const cases = new Array(c * r).fill(null);
  const pos = melange(cases.map((x, i) => i)).slice(0, liste.length);
  liste.forEach((o, k) => cases[pos[k]] = {...o});
  return cases;
}
function remplir(cible, nC, autres, total){
  const liste = new Array(nC).fill(cible);
  autres.forEach(o => liste.push(o));
  while (liste.length < total) liste.push(F.hasard(autres));
  return liste;
}
function nombres(n){
  const cand = melange([n - 2, n - 1, n + 1, n + 2, n + 3].filter(x => x >= 1 && x !== n)).slice(0, 3);
  const choix = [n, ...cand].sort((a, b) => a - b);
  return {choix:choix.map(x => ({num:x})), bon:choix.indexOf(n)};
}
function voisins(o, k, sauf, niv){
  const exclus = new Set(sauf.map(x => x.e));
  const memes = melange(OBJ.filter(x => x.f === o.f && !exclus.has(x.e)));
  const autres = melange(OBJ.filter(x => x.f !== o.f && !exclus.has(x.e)));
  return (niv >= 2 ? [...memes, ...autres] : autres).slice(0, k);
}
function genFlash(niv){
  const P = NIV[niv].flash, types = choisirTypes(P.types, niv);
  const cible = types[0], nC = F.entre(niv === 1 ? 1 : 2, niv === 1 ? 3 : 5);
  const cases = placer(P.c, P.r, melange(remplir(cible, nC, types.slice(1), P.n)));
  if (Math.random() < .65) return {P, cases, q:combienEtait(cible), ...nombres(nC), cible:cible.e};
  const present = F.hasard(types), faux = voisins(present, 3, types, niv);
  const choix = melange([present, ...faux]);
  return {P, cases, q:TXT.present, choix:choix.map(o => ({obj:o})), bon:choix.indexOf(present), cible:present.e};
}
function genDisparu(niv){
  const P = NIV[niv].disparu, objets = choisirTypes(P.n, niv >= 3 ? 3 : 1);
  while (objets.length < P.n){ const o = F.hasard(OBJ); if (!objets.includes(o)) objets.push(o) }
  const avant = placer(P.c, P.r, objets);
  const pleines = avant.map((x, i) => x ? i : -1).filter(i => i >= 0);
  const idx = F.hasard(pleines), manquant = avant[idx];
  let apres = avant.map((x, i) => i === idx ? null : x);
  if (niv >= 3){ const rest = apres.filter(Boolean); apres = placer(P.c, P.r, rest) }
  const presents = melange(objets.filter(o => o.e !== manquant.e));
  const nbAbs = niv === 1 ? 0 : niv === 2 ? 1 : 2;
  const absents = voisins(manquant, nbAbs, objets, niv);
  const choix = melange([manquant, ...absents, ...presents.slice(0, 3 - absents.length)]);
  return {P, avant, apres, idx, q:TXT.disparu, choix:choix.map(o => ({obj:o})), bon:choix.findIndex(o => o.e === manquant.e), manquant};
}
function genDiff(niv){
  const P = NIV[niv].diff, n = P.c * P.r;
  const types = choisirTypes(Math.min(9, Math.ceil(n / 2.4)), niv === 3 ? 2 : 1);
  const liste = []; for (let k = 0; k < Math.round(n * .85); k++) liste.push(types[k % types.length]);
  const g = placer(P.c, P.r, melange(liste));
  const pleines = g.map((x, i) => x ? i : -1).filter(i => i >= 0);
  const idx = F.hasard(pleines), o = g[idx];
  const d = g.map(x => x && {...x});
  const memes = OBJ.filter(x => x.f === o.f && x.e !== o.e);
  if (niv === 1){ const autre = F.hasard(OBJ.filter(x => x.f !== o.f && !types.includes(x))); d[idx] = {...autre} }
  else if (niv === 2 || !ASYM.has(o.f)){ d[idx] = {...(memes.length ? F.hasard(memes) : F.hasard(OBJ.filter(x => x.e !== o.e)))} }
  else d[idx] = {...o, t:'scaleX(-1)'};
  return {P, gauche:g, droite:d, idx};
}
function genSequence(niv){
  const n = NIV[niv].seq.n, nbF = niv === 1 ? 4 : 6, nbC = niv === 1 ? 4 : 6;
  const fs = melange(FORMES.slice()).slice(0, nbF), cs = melange(COULEURS.slice()).slice(0, nbC);
  const seq = [];
  while (seq.length < n){
    const it = {f:F.hasard(fs).id, c:F.hasard(cs).c};
    const p = seq[seq.length - 1];
    if (p && p.f === it.f && p.c === it.c) continue;
    if (niv === 1 && seq.some(x => x.f === it.f || x.c === it.c)) continue;
    seq.push(it);
  }
  const cle = s => s.map(x => x.f + x.c).join(',');
  const vus = new Set([cle(seq)]), variantes = [];
  const essais = [
    () => { const s = seq.map(x => ({...x})); const i = F.entre(0, n - 2); [s[i], s[i + 1]] = [s[i + 1], s[i]]; return s },
    () => { const s = seq.map(x => ({...x})); const i = F.entre(0, n - 1); s[i].c = F.hasard(cs.filter(c => c.c !== s[i].c)).c; return s },
    () => { const s = seq.map(x => ({...x})); const i = F.entre(0, n - 1); s[i].f = F.hasard(fs.filter(f => f.id !== s[i].f)).id; return s },
    () => seq.map(x => ({...x})).reverse(),
  ];
  for (let k = 0; variantes.length < 3 && k < 80; k++){ const v = essais[k % essais.length](); const c = cle(v); if (!vus.has(c)){ vus.add(c); variantes.push(v) } }
  const choix = melange([seq, ...variantes]);
  return {seq, vue:NIV[niv].seq.vue, q:TXT.sequence, choix:choix.map(s => ({seq:s})), bon:choix.indexOf(seq)};
}
function genScene(niv){
  const P = NIV[niv].scene, types = choisirTypes(P.types, niv);
  const cible = types[0], nC = F.entre(3, niv === 1 ? 6 : niv === 2 ? 8 : 10);
  const cases = placer(P.c, P.r, melange(remplir(cible, nC, types.slice(1), P.n)));
  return {P, cases, q:combienVois(cible), ...nombres(nC), cible:cible.e};
}

/* ---------- Affichage ---------- */
const LETTRES = ['A', 'B', 'C', 'D'];
function grille(cases, c, r, {cls = '', boutons = false, coord = false, marques = [], vide = false} = {}){
  const tag = boutons ? 'button' : 'div';
  return `<div class="ol-g ${cls}" style="--c:${c};--r:${r}">${cases.map((x, i) => `<${tag} class="ol-case ${marques.includes(i) ? 'marque' : ''}" data-i="${i}" ${boutons ? 'tabindex="-1"' : ''}>${x && !vide ? `<span${x.t ? ` style="transform:${x.t}"` : ''}>${x.e}</span>` : ''}${coord ? `<i>${'ABCDEFGH'[i % c]}${Math.floor(i / c) + 1}</i>` : ''}</${tag}>`).join('')}</div>`;
}
function tuiles(choix, bi){
  return `<div class="fx-qcm ol-choix">${choix.map((x, i) => `<button data-i="${i}" tabindex="-1"><span class="l">${LETTRES[i]}</span><span class="t">${
    x.num != null ? `<span class="ol-num">${x.num}</span>` :
    x.seq ? `<span class="ol-mini">${x.seq.map(s => forme(s.f, s.c)).join('')}</span>` :
    `<span class="ol-obj"><b>${x.obj.e}</b><span><span>${esc(x.obj.fr)}</span>${bi ? `<span class="ta" lang="ta">${esc(x.obj.ta)}</span><span class="tr">${esc(x.obj.tr)}</span>` : ''}</span></span>`
  }</span></button>`).join('')}</div>`;
}
const question = (q, langue) => `<div class="ol-q">${F.bi(q, {langue, ecoute:true})}</div>`;

/* Réponse par lettre (A B C D) ou en touchant une tuile / une case */
function attendreChoix(api, zone, permis, mode){
  let off = () => {}, h = null;
  const p = new Promise(res => {
    if (mode === 'choix') off = F.lier(permis.map(i => LETTRES[i].toLowerCase()), k => { const i = LETTRES.findIndex(l => l.toLowerCase() === k); if (permis.includes(i)) res(i) });
    h = e => {
      const b = e.target.closest(mode === 'choix' ? '.ol-choix button' : '.ol-case');
      if (b && zone.contains(b) && (mode !== 'choix' || permis.includes(+b.dataset.i))){ F.son('clic'); res(+b.dataset.i) }
    };
    zone.addEventListener('click', h);
  });
  const actives = [...zone.querySelectorAll(mode === 'choix' ? '.ol-choix' : '.ol-g')];
  actives.forEach(el => el.classList.add('actif'));
  p.annuler = () => { off(); zone.removeEventListener('click', h); actives.forEach(el => el.classList.remove('actif')) };
  return p;
}

/* ---------- Duel au buzzer (commun à toutes les manches) ---------- */
async function duel(api, ctx, {bon, nbChoix = 4, mode = 'choix', niv, temps, label, surFaux}){
  const b = api.cfg.bareme || {}, s = api.scene, total = temps * 1000;
  const bloques = [], tentes = [];
  let reste = total, gagnant = null, gain = 0;
  while (bloques.length < api.n){
    const libres = api.equipes.map((e, i) => i).filter(i => !bloques.includes(i));
    api.tour(null); api.bloquer(bloques);
    api.qui(bloques.length ? `🔁 ${api.mots().uneAutre} ? <b>Buzzez !</b>` : '🔔 Dès que vous savez : <b>buzzez !</b>');
    api.aide([['Espace / 1-4', 'Buzzer'], ['S', 'Personne ne sait'], ['Échap', 'Pause']]);
    const mt = api.minuteur(Math.max(3, Math.round(reste / 1000)));
    const r = await api.course([api.buzzer({equipes:libres}), mt.fin.then(() => 'temps'), api.actions([{id:'personne', label:'🙅 Personne ne sait', touche:'s', toucheTxt:'S'}])]);
    const pris = mt.ecoule(); mt.cacher(); reste = Math.max(5000, reste - pris);
    if (r === 'temps' || r === 'personne'){ if (r === 'temps') F.toast('⏰ Temps écoulé !'); break }
    const eq = r, premier = !bloques.length, rapide = premier && (b.rapide ?? 50) > 0 && (total - reste + 0) <= (b.delai ?? 5) * 1000 + 200;
    const E = api.equipes[eq];
    api.tour(eq);
    api.qui(`${E.em} <b>${esc(E.nom)}</b> : ${mode === 'case' ? 'touchez la case qui a changé !' : 'quelle réponse ?'}`, eq);
    api.aide(mode === 'case' ? [['Clic ou flèches + Entrée', 'Choisir la case'], ['S', 'Aucune réponse']] : [['A B C D', 'Réponse'], ['S', 'Aucune réponse']]);
    if (mode === 'case'){ const c = s.querySelector('.ol-g.droite .ol-case'); if (c) setTimeout(() => c.isConnected && c.focus({preventScroll:true}), 60) }
    const permis = [0, 1, 2, 3].slice(0, nbChoix).filter(i => !tentes.includes(i));
    const ma = api.minuteur(+(b.reponse ?? 12) || 12);
    /* Téléphone de celui qui a buzzé : il peut toucher sa réponse A B C D (les cases de la manche Différence se touchent sur la télé). */
    const telEq = mode === 'choix' ? api.tel.equipe(eq) : [];
    if (telEq.length){
      const tuiles = [...s.querySelectorAll('.ol-choix button')];
      api.tel.vue(telEq, {type:'choix', titre:'Ta réponse ?', texte:(s.querySelector('.ol-q .fr') || {}).textContent || '', chrono:+(b.reponse ?? 12) || 12, alerte:true,
        options:permis.map(i => ({id:'c' + i, l:LETTRES[i], t:tuiles[i] ? (tuiles[i].querySelector('.ol-num, .ol-obj span span') || {}).textContent || '' : ''}))});
    }
    const rep = await api.course([attendreChoix(api, s, permis, mode), ma.fin.then(() => null), api.actions([{id:'non', label:'Aucune réponse', touche:'s', toucheTxt:'S'}]).then(() => null), ...(telEq.length ? [api.tel.action(telEq, permis.map(i => 'c' + i)).then(x => +x.id.slice(1))] : [])]);
    api.tel.liberer(telEq);
    ma.cacher();
    if (rep != null && rep === bon){
      gagnant = eq;
      const base = niv >= 3 ? (b.difficile ?? 200) : (b.base ?? 100);
      ctx.combo = ctx.combo.map((v, i) => i === eq ? v + 1 : 0);
      const serie = ctx.combo[eq], bonusCombo = serie >= 2 ? Math.min(3, serie - 1) * (b.combo ?? 25) : 0;
      gain = base + (rapide ? b.rapide ?? 50 : 0) + bonusCombo;
      api.points(eq, gain, {label});
      if (rapide) F.toast(`⚡ Bonus de rapidité : +${b.rapide ?? 50}`, 'ok');
      if (bonusCombo) setTimeout(() => F.toast(`🔥 Combo × ${serie} : +${bonusCombo}`, 'ok'), rapide ? 700 : 0);
      break;
    }
    F.son('faux'); bloques.push(eq); ctx.combo[eq] = 0;
    if (rep != null){ tentes.push(rep); if (surFaux) surFaux(rep) }
    if (mode === 'choix' && permis.length <= 2) break;
  }
  api.bloquer([]); api.tour(null);
  return {gagnant, gain};
}

async function decompte(api){
  const s = api.scene;
  for (const n of ['3', '2', '1']){ s.innerHTML = `<div class="ol-decompte"><b>${n}</b></div>`; F.son('tic'); await api.attendre(550) }
}
async function revelation(api, gagnant, gain, num, nbQ, texteBon){
  if (gagnant != null){ F.son('bon'); api.confettis(40) } else F.son('revele');
  const E = gagnant != null ? api.equipes[gagnant] : null;
  api.qui(E ? `✅ Bravo ${E.em} <b>${esc(E.nom)}</b> ! (+${gain})` : `Personne n'a trouvé. ${texteBon || ''}`, gagnant);
  api.aide([['Entrée', num < nbQ ? 'Question suivante' : 'Suite']]);
  await api.actions([{id:'suite', label:num < nbQ ? 'Question suivante →' : 'Suite →', cls:'or', primaire:true}]);
}

/* ---------- Une question ---------- */
async function uneQuestion(api, ctx, t, num, nbQ){
  const s = api.scene, cfg = api.cfg, langue = api.langue, bi = langue !== 'fr', temps = +cfg.temps || 20, niv = t.niv;
  const marquer = (sel, cls) => s.querySelectorAll(sel).forEach(el => el.classList.add(cls));
  const tuileEtat = (bon) => s.querySelectorAll('.ol-choix button').forEach((el, i) => { el.classList.toggle('bon', i === bon); if (i !== bon && !el.classList.contains('faux')) el.classList.add('eteint') });
  const surFaux = i => s.querySelector(`.ol-choix button[data-i="${i}"]`)?.classList.add('faux');
  api.tour(null); api.bloquer([]);

  if (t.m === 'flash'){
    const g = genFlash(niv), P = g.P;
    api.qui('⚡ Tout le monde regarde l\'écran !'); api.aide([]);
    await decompte(api);
    s.innerHTML = `<div class="ol-col"><div class="ol-titre">${F.bi(TXT.memorise, {langue, ecoute:false})}</div>${grille(g.cases, P.c, P.r, {cls:'flash'})}<div class="ol-barre"><i style="animation-duration:${P.vue}s"></i></div></div>`;
    await api.attendre(P.vue * 1000);
    s.innerHTML = `<div class="ol-col">${question(g.q, langue)}<div class="ol-cache">❓</div>${tuiles(g.choix, bi)}</div>`;
    const r = await duel(api, ctx, {bon:g.bon, niv, temps, label:'Image flash', surFaux});
    const cibles = g.cases.map((x, i) => x && x.e === g.cible ? i : -1).filter(i => i >= 0);
    s.querySelector('.ol-cache').outerHTML = grille(g.cases, P.c, P.r, {cls:'petite', marques:cibles});
    tuileEtat(g.bon);
    return revelation(api, r.gagnant, r.gain, num, nbQ);
  }
  if (t.m === 'disparu'){
    const g = genDisparu(niv), P = g.P;
    api.qui('🫥 Tout le monde regarde l\'écran !'); api.aide([]);
    await decompte(api);
    s.innerHTML = `<div class="ol-col"><div class="ol-titre">${F.bi(TXT.memorise, {langue, ecoute:false})}</div>${grille(g.avant, P.c, P.r)}<div class="ol-barre"><i style="animation-duration:${P.vue}s"></i></div></div>`;
    await api.attendre(P.vue * 1000);
    s.innerHTML = `<div class="ol-rideau">🙈</div>`; F.son('whoosh');
    await api.attendre(1100);
    s.innerHTML = `<div class="ol-duo">${grille(g.apres, P.c, P.r, {cls:'moyenne'})}<div class="ol-col">${question(g.q, langue)}${tuiles(g.choix, bi)}</div></div>`;
    const r = await duel(api, ctx, {bon:g.bon, niv, temps, label:'Objet disparu', surFaux});
    s.querySelector('.ol-g').outerHTML = grille(g.avant, P.c, P.r, {cls:'moyenne', marques:[g.idx]});
    tuileEtat(g.bon);
    return revelation(api, r.gagnant, r.gain, num, nbQ, `Il manquait ${g.manquant.e} ${esc(g.manquant.fr)}.`);
  }
  if (t.m === 'difference'){
    const g = genDiff(niv), P = g.P;
    s.innerHTML = `<div class="ol-col">${question(TXT.difference, langue)}<div class="ol-paire">${grille(g.gauche, P.c, P.r, {cls:'gauche', boutons:true})}${grille(g.droite, P.c, P.r, {cls:'droite', boutons:true, coord:true})}</div></div>`;
    const surFauxCase = i => s.querySelectorAll(`.ol-case[data-i="${i}"]`).forEach(el => el.classList.add('faux'));
    const r = await duel(api, ctx, {bon:g.idx, nbChoix:P.c * P.r, mode:'case', niv, temps:temps + 10, label:'Différence', surFaux:surFauxCase});
    marquer(`.ol-case[data-i="${g.idx}"]`, 'marque');
    return revelation(api, r.gagnant, r.gain, num, nbQ, 'La différence est entourée.');
  }
  if (t.m === 'sequence'){
    const g = genSequence(niv);
    api.qui('🔷 Tout le monde regarde l\'écran !'); api.aide([]);
    await decompte(api);
    s.innerHTML = `<div class="ol-col"><div class="ol-titre">${F.bi(TXT.memorise, {langue, ecoute:false})}</div><div class="ol-defile"></div><div class="ol-points">${g.seq.map(() => '<i></i>').join('')}</div></div>`;
    const zone = s.querySelector('.ol-defile'), pts = s.querySelectorAll('.ol-points i');
    for (let k = 0; k < g.seq.length; k++){
      zone.innerHTML = `<div class="ol-forme">${forme(g.seq[k].f, g.seq[k].c)}</div>`; pts[k].classList.add('on'); F.son('pop');
      await api.attendre(g.vue);
      zone.innerHTML = ''; await api.attendre(180);
    }
    s.innerHTML = `<div class="ol-col">${question(g.q, langue)}${tuiles(g.choix, bi)}</div>`;
    const r = await duel(api, ctx, {bon:g.bon, niv, temps, label:'Séquence', surFaux});
    tuileEtat(g.bon);
    return revelation(api, r.gagnant, r.gain, num, nbQ);
  }
  /* scène complexe */
  const g = genScene(niv), P = g.P;
  s.innerHTML = `<div class="ol-duo large">${grille(g.cases, P.c, P.r, {cls:'grande'})}<div class="ol-col">${question(g.q, langue)}${tuiles(g.choix, bi)}</div></div>`;
  const r = await duel(api, ctx, {bon:g.bon, niv, temps:temps + 10, label:'Scène complexe', surFaux});
  const cibles = g.cases.map((x, i) => x && x.e === g.cible ? i : -1).filter(i => i >= 0);
  cibles.forEach(i => s.querySelector(`.ol-g .ol-case[data-i="${i}"]`)?.classList.add('marque'));
  tuileEtat(g.bon);
  return revelation(api, r.gagnant, r.gain, num, nbQ);
}

function programme(cfg){
  const manches = ORDRE.filter(m => (cfg.manches || ORDRE).includes(m)), n = +cfg.questions || 3, plan = [];
  for (const m of manches) for (let k = 0; k < n; k++) plan.push({m});
  const v = String(cfg.niveau || 'prog');
  plan.forEach((t, i) => t.niv = v === 'prog' ? (i < plan.length / 3 ? 1 : i < plan.length * 2 / 3 ? 2 : 3) : v === 'mix' ? F.entre(1, 3) : +v || 1);
  return plan;
}

/* ---------- Déclaration du jeu ---------- */
F.jeu({
  id:'oeil-de-lynx', titre:'Œil de Lynx', sousTitre:'கழுகுக் கண்', emoji:'👁️', deco:['🔍', '⚡', '🐆'], bilingue:true,
  degrade:'linear-gradient(135deg,#00c6ff,#0072ff)', couleurs:['#00c6ff', '#ffd447', '#7f5af0'],
  desc:'Image flash, différences, objet disparu, séquences et scènes géantes : qui a le meilleur œil de la famille ?',
  reglages:[
    {id:'manches', label:'Manches jouées', aide:'Dans cet ordre.', type:'multi', def:ORDRE.slice(), options:ORDRE.map(m => ({v:m, label:MANCHES[m].em + ' ' + MANCHES[m].nom}))},
    {id:'questions', label:'Questions par manche', type:'choix', def:3, options:[2, 3, 4, 5].map(v => ({v, label:String(v)}))},
    {id:'niveau', label:'Difficulté', type:'choix', def:'prog', options:[{v:'1', label:'🟢 Facile'}, {v:'2', label:'🟠 Moyen'}, {v:'3', label:'🔴 Difficile'}, {v:'prog', label:'📈 De plus en plus dur'}, {v:'mix', label:'🎲 Mélangé'}]},
    {id:'temps', label:'Temps pour buzzer', type:'choix', def:20, options:[15, 20, 30, 45].map(v => ({v, label:v + ' s'}))},
    {id:'bareme', label:'Barème (points)', type:'bareme', lignes:[
      {id:'base', label:'Bonne réponse', def:100}, {id:'difficile', label:'Bonne réponse au niveau difficile', def:200}, {id:'rapide', label:'Bonus de rapidité', def:50}, {id:'delai', label:'… si buzz en moins de (secondes)', def:5}, {id:'combo', label:'Bonus combo (par victoire d\'affilée, × 3 max)', def:25}]},
  ],
  verifierReglages(cfg){ return (cfg.manches || []).length ? '' : 'Choisissez au moins une manche.' },
  presentation(cfg, S){
    const b = cfg.bareme || {}, bi = cfg.langue !== 'fr', n = +cfg.questions || 3, solo = F.etat.mode === 'solo';
    const manches = ORDRE.filter(m => (cfg.manches || ORDRE).includes(m));
    return {
      regles:[
        solo ? 'Tous les joueurs jouent <b>en même temps</b> : le premier qui <b>buzze</b> (Espace, ou touches 1 à 9) répond.' : 'Toutes les équipes jouent <b>en même temps</b> : la première qui <b>buzze</b> (Espace, ou touches 1 à 4) répond.',
        ...(F.tel && F.tel.actif() ? ['📱 <b>Avec un téléphone</b> : on buzze sur le téléphone, puis on touche sa réponse A B C D sur le même téléphone (la case qui a changé se touche sur la télé).'] : []),
        `Mauvaise réponse : ${solo ? 'le joueur est bloqué' : 'l\'équipe est bloquée'} et les autres peuvent buzzer.`,
        'Réponses : touches <b>A B C D</b> ou toucher la réponse. Pour la différence : toucher la case qui a changé (ou flèches + Entrée).',
        `🔥 <b>Combo</b> : ${solo ? 'un joueur' : 'une équipe'} qui gagne plusieurs questions d'affilée reçoit un bonus.`,
        bi ? 'Les consignes s\'affichent aussi en tamoul et en lettres latines ; le jeu est surtout visuel.' : 'Le jeu est surtout visuel : tout le monde peut jouer, même les petits.',
      ],
      manches:manches.map(m => `${MANCHES[m].em} ${MANCHES[m].nom} : ${MANCHES[m].fr} (${n} questions)`),
      points:[['Bonne réponse', (b.base ?? 100) + ' pts'], ['Niveau difficile', (b.difficile ?? 200) + ' pts'], [`Buzz en moins de ${b.delai ?? 5} s`, '+' + (b.rapide ?? 50) + ' pts'], ['Combo (2, 3, 4 victoires d\'affilée)', `+${b.combo ?? 25}, +${2 * (b.combo ?? 25)}, +${3 * (b.combo ?? 25)} pts`]],
      commandes:[['Espace / 1-4', 'Buzzer'], ['A B C D', 'Réponse'], ['Flèches + Entrée', 'Choisir une case'], ['S', 'Personne ne sait']],
    };
  },
  async demarrer(api, etat){
    const plan = etat && etat.plan || programme(api.cfg);
    const ctx = {combo:etat && etat.combo || api.equipes.map(() => 0)};
    const i0 = etat ? etat.i : 0;
    for (let i = i0; i < plan.length; i++){
      const t = plan[i], M = MANCHES[t.m];
      if (!plan[i - 1] || plan[i - 1].m !== t.m){
        const k = ORDRE.filter(m => plan.some(x => x.m === m)).indexOf(t.m) + 1;
        await api.banniere({em:M.em, titre:`Manche ${k} : ${M.nom}`, texte:esc(M.fr), ta:`${esc(M.ta)}<br><i>${esc(M.tr)}</i>`, duree:4000});
      }
      const nb = plan.filter(x => x.m === t.m).length, k = plan.slice(0, i).filter(x => x.m === t.m).length + 1;
      api.sauver({plan, i, combo:ctx.combo});
      api.resume(`${M.nom}, question ${k} sur ${nb}`);
      api.etape(`${M.em} ${M.nom} · ${k} / ${nb} · ${NIV[t.niv].em} ${NIV[t.niv].nom}`);
      await uneQuestion(api, ctx, t, i + 1, plan.length);
    }
  },
});
})();

/* DEVINE-MOI ! — mime, mots interdits, une seule phrase, dessin et défis fous, en français et en tamoul.
   Contenu : mots.js (généré depuis la base de Kirukkal) et contenus.js (films, mots interdits, défis). */
(function(){
'use strict';
const F = window.Famille, esc = F.esc;
const CATS = window.DEVINE_CATS || [];
const NOM_CAT = Object.fromEntries(CATS.map(c => [c.id, c]));
const NIV = {1:{nom:'Facile', em:'🟢'}, 2:{nom:'Moyen', em:'🟠'}, 3:{nom:'Difficile', em:'🔴'}};
const MANCHES = {
  mime:{em:'🎭', nom:'Mime express', duree:45,
    fr:'Mime le mot sans parler et sans faire de bruit.', ta:'பேசாமல், சத்தம் இல்லாமல் சொல்லை நடித்துக் காட்டு.', tr:'Pesaamal, saththam illaamal sollai nadiththuk kaattu.'},
  interdits:{em:'🚫', nom:'Mots interdits', duree:60,
    fr:'Fais deviner en parlant, sans dire le mot ni les 3 mots interdits.', ta:'சொல்லையும் தடைசெய்யப்பட்ட 3 சொற்களையும் சொல்லாமல், பேசி விளக்கு.', tr:'Sollaiyum thadaiseiyappatta 3 sorkalaiyum sollaamal, pesi vilakku.'},
  phrase:{em:'💬', nom:'Une seule phrase', duree:30,
    fr:'Une seule phrase pour faire deviner, puis plus un mot !', ta:'ஒரே ஒரு வாக்கியம் மட்டும் சொல், பிறகு எதுவும் பேசக்கூடாது!', tr:'Ore oru vaakkiyam mattum sol, piragu ethuvum pesakkoodaathu!'},
  dessin:{em:'🎨', nom:'Dessin numérique', duree:75,
    fr:'Dessine le mot à l\'écran. Ni lettres, ni chiffres !', ta:'திரையில் சொல்லை வரை. எழுத்துகளும் எண்களும் கூடாது!', tr:'Thiraiyil sollai varai. Ezhuththugalum engalum koodaathu!'},
  defi:{em:'🤪', nom:'Défi fou', duree:60,
    fr:'Mime le mot en respectant le défi tiré au sort.', ta:'குலுக்கலில் வந்த சவாலைப் பின்பற்றி சொல்லை நடித்துக் காட்டு.', tr:'Kulukkalil vantha savaalaip pinpatri sollai nadiththuk kaattu.'},
};
const ORDRE = ['mime', 'interdits', 'phrase', 'dessin', 'defi'];
const VUS = 'famille-devine-vus';

/* ---------- Lecture des contenus ---------- */
const lignes = t => (t || '').trim().split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));
const MOTS = [], connus = new Set();
for (const l of [...lignes(window.DEVINE_MOTS), ...lignes(window.DEVINE_MOTS_PLUS)]){
  const [cat, niv, em, fr, ta = '', tr = '', st = 'r'] = l.split('|');
  if (!fr || !NOM_CAT[cat] || connus.has(fr.toLowerCase())) continue;
  connus.add(fr.toLowerCase());
  MOTS.push({id:cat + ':' + fr, cat, niv:Math.min(3, Math.max(1, +niv || 1)), em:em || '❓', fr, ta, tr, st});
}
const PAR_ID = Object.fromEntries(MOTS.map(m => [m.id, m]));
const INTERDITS = {};
for (const l of lignes(window.DEVINE_INTERDITS)){
  const [mot, fr = '', ta = ''] = l.split('|');
  INTERDITS[mot.toLowerCase()] = {fr:fr.split(',').map(s => s.trim()).filter(Boolean), ta:ta.split(',').map(s => s.trim()).filter(Boolean).map(s => { const m = s.match(/^(.*?)\s*\((.*)\)$/); return m ? {ta:m[1], tr:m[2]} : {ta:s, tr:''} })};
}
const interditsDe = m => INTERDITS[m.fr.toLowerCase()];
const DEFIS = lignes(window.DEVINE_DEFIS).map(l => { const [em, fr, ta, tr] = l.split('|'); return {em, fr, ta, tr} });

/* ---------- Choix des mots ---------- */
function niveauDuTour(cfg, i, total){
  const v = String(cfg.niveau || '12');
  if (v === 'prog') return i < total / 3 ? 1 : i < total * 2 / 3 ? 2 : 3;
  if (v === 'mix') return F.entre(1, 3);
  if (v === '12') return Math.random() < .6 ? 1 : 2;
  return +v || 1;
}
function candidats(cfg, manche, exclus){
  const cats = cfg.cats && cfg.cats.length ? cfg.cats : CATS.map(c => c.id);
  let pool = MOTS.filter(m => cats.includes(m.cat) && !exclus.has(m.id));
  if (manche === 'interdits'){
    const p = pool.filter(interditsDe);
    pool = p.length ? p : MOTS.filter(m => interditsDe(m) && !exclus.has(m.id));
  }
  if (manche === 'dessin'){ const p = pool.filter(m => m.cat !== 'expressions'); if (p.length) pool = p }
  return pool;
}
function tirerMot(cfg, manche, niv, exclus){
  const vus = new Set(F.store.get(VUS, []));
  const pool = candidats(cfg, manche, exclus);
  const ordre = m => (vus.has(m.id) ? 2 : 0) + Math.abs(m.niv - niv) * 3 + Math.random();
  return pool.sort((a, b) => ordre(a) - ordre(b))[0] || null;
}
function retenir(id){ const v = F.store.get(VUS, []).filter(x => x !== id); v.push(id); F.store.set(VUS, v.slice(-400)) }
function programme(cfg, nbEq){
  const manches = ORDRE.filter(m => (cfg.manches || ORDRE).includes(m));
  const tours = +cfg.tours || 1, plan = [];
  for (const m of manches) for (let t = 0; t < tours; t++) for (let e = 0; e < nbEq; e++) plan.push({m, eq:e});
  plan.forEach((t, i) => t.niv = niveauDuTour(cfg, i, plan.length));
  return plan;
}
const ajustTemps = v => v === 'court' ? -15 : v === 'long' ? 30 : 0;

/* ---------- Affichage ---------- */
function consigne(M, bi){
  return `<div class="dm-consigne"><div class="fr">${M.em} ${esc(M.fr)}</div>${bi ? `<div class="ta" lang="ta">${esc(M.ta)}</div><div class="tr">${esc(M.tr)}</div>` : ''}</div>`;
}
function carteDefi(d, bi){
  return d ? `<div class="dm-defi"><span class="em">${d.em}</span><div><div class="fr">Défi : ${esc(d.fr)}</div>${bi ? `<div class="ta" lang="ta">${esc(d.ta)}</div><div class="tr">${esc(d.tr)}</div>` : ''}</div></div>` : '';
}
function carteMot(m, {bi, manche, defi, ecoute = false, petit = false} = {}){
  const c = NOM_CAT[m.cat] || {}, I = manche === 'interdits' ? interditsDe(m) : null;
  return `<div class="dm-carte ${petit ? 'petit' : ''}">
    <div class="dm-badges"><span class="pastille">${c.e || ''} ${esc(c.fr || '')}</span><span class="pastille">${NIV[m.niv].em} ${NIV[m.niv].nom}</span></div>
    <div class="dm-picto">${m.em}</div>
    <div class="dm-mot">${F.bi({fr:m.fr, ta:bi ? m.ta : '', tr:m.tr}, {ecoute, langue:bi ? 'bi' : 'fr'})}</div>
    ${I ? `<div class="dm-interdits"><div class="t">🚫 Mots interdits</div><ul>${I.fr.map((f, k) => `<li><b>${esc(f)}</b>${bi && I.ta[k] ? `<span class="ta" lang="ta">${esc(I.ta[k].ta)}</span><span class="tr">${esc(I.ta[k].tr)}</span>` : ''}</li>`).join('')}</ul></div>` : ''}
    ${carteDefi(defi, bi)}
  </div>`;
}

/* ---------- Ardoise de dessin (souris, doigt ou stylet) ---------- */
const COULEURS = ['#1d1d35', '#ff3b5c', '#ff9f1c', '#ffd447', '#2ecc71', '#3fb6ff', '#9b5de5', '#8d5524'];
const TAILLES = [.005, .011, .022];
function ardoise(zone, {distant = false, qui = ''} = {}){
  zone.innerHTML = `<div class="dm-ardoise ${distant ? 'distant' : ''}">${distant ? `<div class="dm-direct">📱 ${esc(qui)} dessine sur son téléphone…</div>` : ''}<div class="dm-toile"><canvas aria-label="Ardoise de dessin"></canvas></div>
    <div class="dm-outils">
      ${COULEURS.map((c, i) => `<button class="pastel ${i === 0 ? 'on' : ''}" data-c="${c}" style="--c:${c}" aria-label="Couleur" tabindex="-1"></button>`).join('')}
      <span class="sep"></span>
      ${TAILLES.map((t, i) => `<button class="taille ${i === 1 ? 'on' : ''}" data-t="${i}" aria-label="Épaisseur ${i + 1}" tabindex="-1"><i style="--d:${6 + i * 7}px"></i></button>`).join('')}
      <span class="sep"></span>
      <button data-o="gomme" tabindex="-1" title="Gomme">🧽</button>
      <button data-o="annuler" tabindex="-1" title="Annuler (Z)">↩️</button>
      <button data-o="effacer" tabindex="-1" title="Tout effacer">🗑️</button>
    </div></div>`;
  const cv = zone.querySelector('canvas'), cx = cv.getContext('2d'), outils = zone.querySelector('.dm-outils');
  const traits = []; let cour = null, couleur = COULEURS[0], taille = 1, gomme = false, fige = false;
  const trace = (t, depuis = 0) => {
    const W = cv.width, H = cv.height, p = t.p;
    cx.strokeStyle = cx.fillStyle = t.g ? '#fff' : t.c; cx.lineWidth = t.e * W * (t.g ? 2.2 : 1); cx.lineCap = 'round'; cx.lineJoin = 'round';
    if (p.length === 1){ cx.beginPath(); cx.arc(p[0][0] * W, p[0][1] * H, cx.lineWidth / 2, 0, 7); cx.fill(); return }
    cx.beginPath(); cx.moveTo(p[Math.max(0, depuis - 1)][0] * W, p[Math.max(0, depuis - 1)][1] * H);
    for (let k = Math.max(1, depuis); k < p.length; k++) cx.lineTo(p[k][0] * W, p[k][1] * H);
    cx.stroke();
  };
  const redessine = () => { cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height); traits.forEach(t => trace(t)) };
  const dim = () => {
    const r = cv.parentElement.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    if (!r.width || !r.height) return;
    cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
    cv.style.width = r.width + 'px'; cv.style.height = r.height + 'px'; redessine();
  };
  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height] };
  cv.addEventListener('pointerdown', e => {
    if (fige) return; e.preventDefault();
    try { cv.setPointerCapture(e.pointerId) } catch(x){}
    cour = {c:couleur, e:TAILLES[taille], g:gomme, p:[pos(e)]}; traits.push(cour); trace(cour);
  });
  cv.addEventListener('pointermove', e => { if (!cour || fige) return; const n = cour.p.length; cour.p.push(pos(e)); trace(cour, n) });
  const lacher = () => { cour = null };
  cv.addEventListener('pointerup', lacher); cv.addEventListener('pointercancel', lacher); cv.addEventListener('lostpointercapture', lacher);
  const annuler = () => { if (fige) return; traits.pop(); redessine() };
  outils.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || fige) return;
    if (b.dataset.c){ couleur = b.dataset.c; gomme = false; outils.querySelectorAll('[data-c],[data-o=gomme]').forEach(x => x.classList.toggle('on', x === b)) }
    else if (b.dataset.t){ taille = +b.dataset.t; outils.querySelectorAll('[data-t]').forEach(x => x.classList.toggle('on', x === b)) }
    else if (b.dataset.o === 'gomme'){ gomme = !gomme; b.classList.toggle('on', gomme); if (!gomme) outils.querySelector(`[data-c="${couleur}"]`).classList.add('on'); else outils.querySelectorAll('[data-c]').forEach(x => x.classList.remove('on')) }
    else if (b.dataset.o === 'annuler') annuler();
    else if (b.dataset.o === 'effacer'){ traits.length = 0; redessine() }
  });
  const off = F.lier(['z'], annuler);
  const ro = window.ResizeObserver ? new ResizeObserver(dim) : null;
  if (ro) ro.observe(cv.parentElement); else window.addEventListener('resize', dim);
  dim();
  /* Traits dessinés sur le téléphone du joueur : d = début d'un trait, s = suite, u = annuler, x = tout effacer. */
  let dist = null;
  const recevoir = tr => {
    if (fige) return;
    if (tr.a === 'd'){ dist = {c:tr.c, e:tr.e, g:tr.g, p:tr.p.slice()}; traits.push(dist); trace(dist) }
    else if (tr.a === 's' && dist){ const n = dist.p.length; dist.p.push(...tr.p); trace(dist, n) }
    else if (tr.a === 'u'){ const i = traits.lastIndexOf(dist); if (i >= 0) traits.splice(i, 1); else traits.pop(); dist = null; redessine() }
    else if (tr.a === 'x'){ traits.length = 0; dist = null; redessine() }
  };
  return {
    distant:recevoir,
    figer(){ fige = true; cour = null; zone.querySelector('.dm-ardoise').classList.add('fige') },
    image(){ try { return traits.length ? cv.toDataURL('image/png') : '' } catch(e){ return '' } },
    detruire(){ off(); if (ro) ro.disconnect(); else window.removeEventListener('resize', dim) },
  };
}

/* ---------- Un tour ---------- */
async function unTour(api, t, num, nbTours, ctx){
  const cfg = api.cfg, b = cfg.bareme || {}, bi = api.langue !== 'fr', s = api.scene;
  const M = MANCHES[t.m], eq = t.eq, E = api.equipes[eq];
  const joueurs = E.joueurs && E.joueurs.length ? E.joueurs : [E.nom];
  const joueur = joueurs[(ctx.rot[eq] || 0) % joueurs.length];
  const seul = (E.joueurs || []).length <= 1 && api.n > 1;
  const exclus = new Set(ctx.exclus);
  let mot = tirerMot(cfg, t.m, t.niv, exclus);
  if (!mot){ F.toast('Plus aucun mot disponible avec ces réglages.', 'err'); return }
  ctx.exclus.push(mot.id);
  const defi = t.m === 'defi' ? DEFIS[F.entre(0, DEFIS.length - 1)] : null;
  const duree = Math.max(15, M.duree + ajustTemps(cfg.temps));
  api.tour(eq); api.bloquer([]);
  api.qui(`${E.em} <b>${esc(joueur)}</b> fait deviner ${seul ? api.mots().auxAutres : 'à son équipe'}`, eq);

  /* Téléphones : le mot va sur le téléphone du joueur (le sien, sinon celui de son équipe, sinon le téléphone qu'on se passe). */
  let tel = api.tel.pour({eq, joueur, partage:true});
  const nomTel = tel.length ? api.tel.nom(tel) : '';
  const carteTel = (petite) => ({badges:[`${(NOM_CAT[mot.cat] || {}).e || ''} ${(NOM_CAT[mot.cat] || {}).fr || ''}`, `${NIV[mot.niv].em} ${NIV[mot.niv].nom}`], em:mot.em,
    mot:{fr:mot.fr, ta:bi ? mot.ta : '', tr:bi ? mot.tr : ''},
    interdits:t.m === 'interdits' && interditsDe(mot) ? interditsDe(mot).fr.map((f, k) => ({fr:f, ta:bi && interditsDe(mot).ta[k] ? interditsDe(mot).ta[k].ta : ''})) : [],
    defi:defi ? {em:defi.em, fr:defi.fr, ta:bi ? defi.ta : ''} : null, petite});
  const versTele = () => { api.tel.liberer(tel); tel = []; F.toast('📺 Le mot s\'affiche sur la télé : les autres ne regardent pas !') };
  let autre = cfg.autre !== false, cache = false;

  if (tel.length){
    /* 1. Annonce : on passe le téléphone au joueur, la télé montre une animation (aucun mot à l'écran) */
    s.innerHTML = `<div class="dm-annonce dm-attente" style="--c:${E.c}">
      <div class="dm-manche">${M.em} ${esc(M.nom)}</div>
      <div class="dm-joueur">${E.em} ${esc(joueur)}</div>
      <div class="dm-tel"><span class="onde"></span><span class="onde o2"></span><span class="ic">📱</span></div>
      <div class="dm-yeux ok">📱 ${esc(joueur)}, prends ${nomTel && nomTel !== joueur ? `le téléphone « ${esc(nomTel)} »` : 'ton téléphone'} : ton mot est dessus !</div>
      ${consigne(M, bi)}
    </div>`;
    api.tel.vue(tel, {type:'message', em:M.em, titre:`C'est ton tour, ${joueur} !`, texte:`${M.nom} : ${M.fr} Cache bien l'écran aux autres.`, boutons:[{id:'voir', label:'👀 Voir mon mot', cls:'or', plein:true}], alerte:true});
    api.aide([['Échap', 'Pause'], ['T', 'Montrer le mot sur la télé']]);
    const r0 = await api.course([api.tel.action(tel, ['voir']).then(() => 'voir'), api.actions([{id:'tv', label:'📺 Montrer le mot sur la télé', cls:'fantome', touche:'t', toucheTxt:'T'}])]);
    if (r0 === 'tv') versTele();
  }
  if (tel.length){
    /* 2. Le joueur lit son mot sur le téléphone ; la télé fait patienter les autres */
    s.innerHTML = `<div class="dm-cache dm-attente" style="--c:${E.c}"><div class="dm-masques"><span>🎭</span><span>🤫</span><span>🎭</span></div>
      <div class="dm-titre">${esc(joueur)} découvre son mot en secret…</div>
      <div class="dm-consigne"><div class="fr">Les autres : préparez-vous à deviner !</div></div>${carteDefi(defi, bi)}</div>`;
    while (!cache && tel.length){
      api.tel.vue(tel, {type:'carte', titre:'Ton mot (ne le montre pas !)', carte:carteTel(false), boutons:[autre && {id:'autre', label:'🔄 Autre mot'}, {id:'go', label:`▶ C'est parti ! (${duree} s)`, cls:'menthe', plein:true}].filter(Boolean)});
      api.aide([['Entrée', 'Lancer le chrono'], ['T', 'Montrer le mot sur la télé']]);
      const r = await api.course([api.tel.action(tel, ['autre', 'go']).then(x => x.id), api.actions([{id:'tv', label:'📺 Mot sur la télé', cls:'fantome', touche:'t', toucheTxt:'T'}, {id:'go', label:`▶ Lancer le chrono (${duree} s)`, cls:'menthe', primaire:true}])]);
      if (r === 'tv'){ versTele(); break }
      if (r === 'autre'){
        autre = false; exclus.add(mot.id);
        const m2 = tirerMot(cfg, t.m, t.niv, exclus);
        if (m2){ mot = m2; ctx.exclus.push(mot.id) }
        continue;
      }
      cache = true;
    }
  }
  if (!tel.length){
    /* 1. Annonce : seul le joueur regarde l'écran */
    s.innerHTML = `<div class="dm-annonce" style="--c:${E.c}">
      <div class="dm-manche">${M.em} ${esc(M.nom)}</div>
      <div class="dm-joueur">${E.em} ${esc(joueur)}</div>
      <div class="dm-equipe">${esc(E.nom)}</div>
      <div class="dm-yeux">🙈 Les autres joueurs : ne regardez pas l'écran !${bi ? `<div class="ta" lang="ta">மற்றவர்கள் திரையைப் பார்க்க வேண்டாம்!</div><div class="tr">Matravargal thiraiyaip paarkka vendaam!</div>` : ''}</div>
      ${consigne(M, bi)}
    </div>`;
    api.aide([['Entrée', 'Voir le mot'], ['Échap', 'Pause']]);
    await api.actions([{id:'voir', label:`👀 ${esc(joueur)} : voir le mot`, cls:'or', primaire:true}]);

    /* 2. Le mot est visible : on le mémorise, puis on le cache */
    while (!cache){
      s.innerHTML = `<div class="dm-centre">${carteMot(mot, {bi, manche:t.m, defi})}</div>`;
      api.aide([['Entrée', 'Cacher le mot'], ...(autre ? [['A', 'Autre mot']] : [])]);
      const r = await api.actions([autre && {id:'autre', label:'🔄 Autre mot', touche:'a', toucheTxt:'A'}, {id:'cacher', label:'🙈 Cacher le mot', cls:'or', primaire:true}]);
      if (r === 'autre'){
        autre = false; exclus.add(mot.id);
        const m2 = tirerMot(cfg, t.m, t.niv, exclus);
        if (m2){ mot = m2; ctx.exclus.push(mot.id) }
        continue;
      }
      /* 3. Mot caché : il a complètement disparu de l'écran */
      s.innerHTML = `<div class="dm-cache"><div class="dm-chut">🤫</div><div class="dm-titre">Mot caché</div>${consigne(M, bi)}${carteDefi(defi, bi)}</div>`;
      api.aide([['Entrée', 'Lancer le chrono'], ['M', 'Revoir le mot']]);
      const r2 = await api.actions([{id:'revoir', label:'👁 Revoir le mot', touche:'m', toucheTxt:'M'}, {id:'go', label:`▶ C'est parti ! (${duree} s)`, cls:'menthe', primaire:true}]);
      if (r2 === 'go') cache = true;
    }
  }

  /* 4. On joue : chrono, « Trouvé ! » (sur la télé ou sur le téléphone du joueur) */
  let ard = null, offTraits = null;
  if (t.m === 'dessin'){
    ard = ardoise(s, {distant:!!tel.length, qui:joueur});
    if (tel.length) offTraits = api.tel.traits(tel, tr => ard.distant(tr));
  }
  else s.innerHTML = `<div class="dm-cache joue"><div class="dm-chut">${M.em}</div><div class="dm-titre">${esc(joueur)} fait deviner…</div>${consigne(M, bi)}${carteDefi(defi, bi)}</div>`;
  const finTel = [{id:'trouve', label:'✅ Trouvé !', cls:'menthe', plein:true}, t.m === 'interdits' && {id:'interdit', label:'🚫 Mot interdit'}, {id:'rate', label:'⏭ Passer'}].filter(Boolean);
  if (tel.length){
    if (t.m === 'dessin') api.tel.vue(tel, {type:'dessin', carte:{mot:{fr:mot.fr}}, chrono:duree, cle:mot.id + ':' + num, boutons:finTel});
    else api.tel.vue(tel, {type:'carte', carte:carteTel(true), petite:true, chrono:duree, camera:true, texte:t.m === 'mime' || t.m === 'defi' ? 'Mime ! Pas un bruit 🤫' : '', boutons:finTel});
  }
  api.aide([['O', 'Trouvé !'], ...(t.m === 'interdits' ? [['X', 'Mot interdit prononcé']] : []), ['N', 'Abandonner'], ...(ard && !tel.length ? [['Z', 'Annuler le dernier trait']] : []), ['Échap', 'Pause']]);
  const mt = api.minuteur(duree);
  const r = await api.course([
    api.actions([{id:'trouve', label:'✅ Trouvé !', cls:'menthe', touche:'o', toucheTxt:'O', primaire:!ard}, t.m === 'interdits' && {id:'interdit', label:'🚫 Mot interdit !', cls:'', touche:'x', toucheTxt:'X'}, {id:'rate', label:'⏭ Abandonner', cls:'fantome', touche:'n', toucheTxt:'N'}]),
    mt.fin.then(() => 'temps'),
    api.tel.action(tel, ['trouve', 'interdit', 'rate']).then(x => x.id),
  ]);
  if (offTraits) offTraits();
  if (tel.length){ F.tel && F.tel.fermerVideo(); api.tel.vue(tel, {type:'message', em:r === 'trouve' ? '🎉' : '⏳', titre:r === 'trouve' ? 'Bravo !' : 'Fin du tour', texte:`Le mot était : ${mot.fr}`}) }
  const ecoule = mt.ecoule(); mt.cacher();
  let image = '';
  if (ard){ ard.figer(); image = ard.image(); ard.detruire() }
  let gagnant = null, gain = 0, lignesRes = [];
  if (r === 'trouve'){
    let devin = eq;
    if (seul){
      const autres = api.equipes.map((e, i) => i).filter(i => i !== eq);
      devin = autres.length === 1 ? autres[0] : await api.choisirEquipe(`${api.mots().quelle} a trouvé ?`, autres);
      if (devin == null) devin = autres[0];
    }
    const base = b.trouve ?? 100, rapide = (b.rapide ?? 50) > 0 && ecoule <= (b.seuil ?? 15) * 1000;
    gain = base + (rapide ? b.rapide ?? 50 : 0);
    lignesRes.push(`✅ Trouvé en ${Math.max(1, Math.round(ecoule / 1000))} s : +${base}`);
    if (rapide) lignesRes.push(`⚡ Moins de ${b.seuil ?? 15} s : +${b.rapide ?? 50}`);
    if (defi && (b.defi ?? 50) > 0){
      api.aide([['O', 'Défi respecté'], ['N', 'Pas respecté']]);
      api.qui(`${defi.em} Le défi « ${esc(defi.fr)} » a-t-il été respecté ?`, eq);
      const ok = await api.valider(null, {texte:'', bon:`✅ Défi respecté (+${b.defi ?? 50})`, faux:'❌ Défi pas respecté'});
      if (ok === true){ gain += b.defi ?? 50; lignesRes.push(`${defi.em} Défi respecté : +${b.defi ?? 50}`) }
    }
    gagnant = eq;
    api.points(eq, gain, {label:mot.fr});
    if (seul && devin !== eq){ api.points(devin, gain, {label:mot.fr + ' (deviné)'}); lignesRes.push(`${api.equipes[devin].em} ${esc(api.equipes[devin].nom)} a trouvé : +${gain} aussi`) }
    F.son('bon'); api.confettis(50);
  } else {
    F.son(r === 'interdit' ? 'faux' : 'revele');
    lignesRes.push(r === 'interdit' ? '🚫 Mot interdit prononcé : pas de points.' : r === 'temps' ? '⏰ Temps écoulé : pas de points.' : '⏭ Abandon : pas de points.');
  }
  retenir(mot.id);

  /* 5. Révélation à tout le monde */
  api.tour(null);
  api.qui(gagnant != null ? `✅ Bravo ${E.em} <b>${esc(E.nom)}</b> ! (+${gain})` : `Le mot était : <b>${esc(mot.fr)}</b>`, gagnant);
  s.innerHTML = `<div class="dm-revele ${image ? 'avec-dessin' : ''}">
    ${image ? `<figure class="dm-dessin"><img src="${image}" alt="Dessin de ${esc(joueur)}"><figcaption>🎨 Dessin de ${esc(joueur)}</figcaption></figure>` : ''}
    <div class="dm-droite">${carteMot(mot, {bi, manche:t.m, defi, ecoute:true})}<div class="dm-res ${gagnant != null ? 'ok' : 'ko'}">${lignesRes.map(l => `<div>${l}</div>`).join('')}</div></div>
  </div>`;
  ctx.rot[eq] = (ctx.rot[eq] || 0) + 1;
  const boutons = () => [{id:'ecoute', label:'🔊 Écouter', cls:'fantome', touche:'r', toucheTxt:'R'}, {id:'suite', label:num < nbTours ? 'Tour suivant →' : 'Suite →', cls:'or', primaire:true}];
  api.aide([['Entrée', 'Tour suivant'], ['R', 'Écouter le mot']]);
  let id = await api.actions(boutons());
  while (id === 'ecoute'){
    F.dire(mot.fr, 'fr'); if (bi && mot.ta) setTimeout(() => { if (api.vivant()) F.dire(mot.ta, 'ta') }, 1500);
    id = await api.actions(boutons());
  }
  F.taire();
  api.tel.liberer(tel);
}

/* ---------- Déclaration du jeu ---------- */
F.jeu({
  id:'devine-moi', titre:'Devine-moi !', sousTitre:'என்னைக் கண்டுபிடி!', emoji:'🎭', deco:['🤫', '🎨', '🤪'], bilingue:true, minJoueurs:2,
  degrade:'linear-gradient(135deg,#f857a6,#ff5858)', couleurs:['#f857a6', '#ffb347', '#7f5af0'],
  desc:'Mime, mots interdits, une seule phrase, dessin à l\'écran et défis fous : faites deviner des mots à votre équipe, en français ou en tamoul.',
  reglages:[
    {id:'manches', label:'Manches jouées', aide:'Dans cet ordre.', type:'multi', def:ORDRE.slice(), options:ORDRE.map(m => ({v:m, label:MANCHES[m].em + ' ' + MANCHES[m].nom}))},
    {id:'tours', label:'Tours par équipe dans chaque manche', type:'choix', def:1, options:[1, 2, 3].map(v => ({v, label:v + (v > 1 ? ' tours' : ' tour')}))},
    {id:'niveau', label:'Difficulté des mots', type:'choix', def:'12', options:[{v:'1', label:'🟢 Facile'}, {v:'12', label:'🟢🟠 Facile et moyen'}, {v:'2', label:'🟠 Moyen'}, {v:'3', label:'🔴 Difficile'}, {v:'prog', label:'📈 De plus en plus dur'}, {v:'mix', label:'🎲 Tout mélangé'}]},
    {id:'cats', label:'Catégories', type:'multi', def:CATS.map(c => c.id), options:CATS.map(c => ({v:c.id, label:c.e + ' ' + c.fr}))},
    {id:'temps', label:'Temps de jeu', aide:'Mime 45 s, mots interdits 60 s, une phrase 30 s, dessin 75 s, défi fou 60 s.', type:'choix', def:'normal', options:[{v:'court', label:'⚡ Plus court (−15 s)'}, {v:'normal', label:'⏱ Normal'}, {v:'long', label:'🐢 Plus long (+30 s)'}]},
    {id:'autre', label:'Bouton « Autre mot » (une fois par tour)', aide:'Utile si le joueur ne connaît pas le mot.', type:'oui', def:true},
    {id:'bareme', label:'Barème (points)', type:'bareme', lignes:[
      {id:'trouve', label:'Mot trouvé', def:100}, {id:'rapide', label:'Bonus si trouvé vite', def:50}, {id:'seuil', label:'… en moins de (secondes)', def:15}, {id:'defi', label:'Défi fou respecté', def:50}]},
  ],
  verifierReglages(cfg){
    if (!(cfg.manches || []).length) return 'Choisissez au moins une manche.';
    if (!candidats(cfg, 'mime', new Set()).length) return 'Aucun mot dans ces catégories.';
    return '';
  },
  presentation(cfg, S){
    const b = cfg.bareme || {}, n = S.equipes.length, bi = cfg.langue !== 'fr', tours = +cfg.tours || 1;
    const manches = ORDRE.filter(m => (cfg.manches || ORDRE).includes(m));
    const seuls = S.equipes.some(e => (e.joueurs || []).length <= 1) && n > 1;
    return {
      regles:[
        'À chaque tour, <b>un joueur</b> fait deviner un mot à son équipe. Son nom s\'affiche : les autres détournent les yeux 🙈.',
        'Il appuie sur <b>« Voir le mot »</b>, le mémorise, puis sur <b>« Cacher le mot »</b> : le mot disparaît complètement de l\'écran.',
        '<b>« C\'est parti ! »</b> lance le chrono. Dès que l\'équipe trouve, l\'organisateur appuie sur <b>« Trouvé ! »</b> (touche O).',
        bi ? 'Le mot s\'affiche en français, en tamoul et en lettres latines : chacun le fait deviner dans la langue de son choix.' : 'Les mots sont en français.',
        ...(S.mode === 'solo' ? ['Chacun pour soi : le joueur fait deviner <b>à tous les autres</b>. Celui qui trouve marque les mêmes points que lui.'] : seuls ? ['Une équipe d\'un seul joueur fait deviner <b>aux autres équipes</b> : celle qui trouve marque les mêmes points.'] : []),
        ...(F.tel && F.tel.actif() ? ['📱 <b>Avec un téléphone</b> (le sien, celui de l\'équipe ou un téléphone qu\'on se passe) : le mot s\'affiche <b>sur le téléphone</b>, jamais sur la télé. Le joueur peut se filmer : la télé montre son mime en direct. Dans la manche Dessin, il dessine sur le téléphone.'] : []),
      ],
      manches:manches.map(m => `${MANCHES[m].em} ${MANCHES[m].nom} (${Math.max(15, MANCHES[m].duree + ajustTemps(cfg.temps))} s) : ${MANCHES[m].fr} ${tours * n} tour${tours * n > 1 ? 's' : ''}.`),
      points:[['Mot trouvé', (b.trouve ?? 100) + ' pts'], [`Trouvé en moins de ${b.seuil ?? 15} s`, '+' + (b.rapide ?? 50) + ' pts'], ...(manches.includes('defi') ? [['Défi fou respecté', '+' + (b.defi ?? 50) + ' pts']] : []), ['Temps écoulé ou abandon', '0 pt']],
      commandes:[['Entrée', 'Voir le mot, le cacher, lancer le chrono'], ['O', 'Trouvé !'], ['N', 'Abandonner'], ['X', 'Mot interdit prononcé'], ['A', 'Autre mot (une fois par tour)'], ['M', 'Revoir le mot avant le chrono'], ['Z', 'Dessin : annuler le dernier trait']],
    };
  },
  bilan(){ return [`${MOTS.length} mots dans la banque`] },
  async demarrer(api, etat){
    if (!MOTS.length){ F.toast('La banque de mots est vide ou illisible.', 'err'); return }
    const plan = etat && etat.plan || programme(api.cfg, api.n);
    const ctx = {rot:etat && etat.rot || api.equipes.map(() => 0), exclus:etat && etat.exclus || []};
    let i0 = etat ? etat.i : 0;
    for (let i = i0; i < plan.length; i++){
      const t = plan[i], M = MANCHES[t.m];
      if (!plan[i - 1] || plan[i - 1].m !== t.m){
        const k = ORDRE.filter(m => plan.some(x => x.m === m)).indexOf(t.m) + 1;
        await api.banniere({em:M.em, titre:`Manche ${k} : ${M.nom}`, texte:esc(M.fr), ta:`${esc(M.ta)}<br><i>${esc(M.tr)}</i>`, duree:4200});
      }
      const nb = plan.filter(x => x.m === t.m).length, k = plan.slice(0, i).filter(x => x.m === t.m).length + 1;
      api.sauver({plan, i, rot:ctx.rot, exclus:ctx.exclus.slice(-200)});
      api.resume(`${M.nom}, tour ${k} sur ${nb}`);
      api.etape(`${M.em} ${M.nom} · ${k} / ${nb}`);
      await unTour(api, t, i + 1, plan.length, ctx);
    }
  },
});
})();

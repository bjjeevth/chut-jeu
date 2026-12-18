/* LOGO MYSTÈRE — reconnaître une marque à partir de son logo révélé peu à peu.
   Français uniquement. Contenu : logos.js (généré, voir famille/outils/generer-logos.js). */
(function(){
'use strict';
const F = window.Famille, esc = F.esc;
const LOGOS = (window.LOGOS || []).filter(l => l && l.d && l.nom);
const PAR_ID = Object.fromEntries(LOGOS.map(l => [l.id, l]));
const CATS = [
  {v:'inter', label:'🌍 Internationales'}, {v:'auto', label:'🚗 Automobile'}, {v:'alim', label:'🍔 Alimentation'}, {v:'tech', label:'💻 Technologie'},
  {v:'sport', label:'⚽ Sport'}, {v:'mode', label:'👗 Mode'}, {v:'ens', label:'🛒 Enseignes'}, {v:'fr', label:'🇫🇷 Marques françaises'},
];
const NOM_CAT = Object.fromEntries(CATS.map(c => [c.v, c.label]));
const EFFETS = [
  {v:'mix', label:'🎲 Mélange'}, {v:'flou', label:'🌫️ Flou'}, {v:'zoom', label:'🔎 Zoom'}, {v:'pixels', label:'🟪 Pixels'},
  {v:'mosaique', label:'🧩 Mosaïque'}, {v:'silhouette', label:'👤 Silhouette'},
];
const NOM_EFFET = {flou:'Logo flouté', zoom:'Zoom sur un détail', pixels:'Logo pixelisé', mosaique:'Logo caché sous des tuiles', silhouette:'Silhouette sans couleur'};
const VUS = 'famille-logos-vus';
const path2d = typeof Path2D === 'function';

/* ---------- Choix des logos de la partie ---------- */
function choisir(cfg){
  const vus = new Set(F.store.get(VUS, []));
  const cats = cfg.cats && cfg.cats.length ? cfg.cats : CATS.map(c => c.v);
  const dispo = LOGOS.filter(l => l.cats.some(c => cats.includes(c)));
  const prendre = (liste, n) => {
    const neufs = F.melanger(liste.filter(l => !vus.has(l.id))), anciens = F.melanger(liste.filter(l => vus.has(l.id)));
    return [...neufs, ...anciens].slice(0, n);
  };
  const nb = +cfg.nb || 15;
  let res;
  if (cfg.niveau === 'prog'){
    const a = Math.round(nb / 3), b = Math.round(nb / 3), c = nb - a - b;
    res = [...prendre(dispo.filter(l => l.niv === 1), a), ...prendre(dispo.filter(l => l.niv === 2), b), ...prendre(dispo.filter(l => l.niv === 3), c)];
    if (res.length < nb) res = [...res, ...prendre(dispo.filter(l => !res.includes(l)), nb - res.length)];
  } else if (cfg.niveau === 'mix') res = prendre(dispo, nb);
  else {
    res = prendre(dispo.filter(l => l.niv === +cfg.niveau), nb);
    if (res.length < nb) res = [...res, ...prendre(dispo.filter(l => !res.includes(l) && Math.abs(l.niv - cfg.niveau) === 1), nb - res.length)];
  }
  return res.map(l => l.id);
}
function retenir(id){ const v = F.store.get(VUS, []).filter(x => x !== id); v.push(id); F.store.set(VUS, v.slice(-120)) }

/* ---------- Affichage d'un logo et de ses effets ---------- */
const clair = hex => { const n = parseInt(hex, 16), r = n >> 16 & 255, g = n >> 8 & 255, b = n & 255; return (.299 * r + .587 * g + .114 * b) / 255 > .82 };
function pointDedans(d){
  if (!path2d) return [50, 50];
  try {
    const c = document.createElement('canvas'); c.width = c.height = 240; const x = c.getContext('2d'), p = new Path2D(d); x.scale(10, 10);
    for (let k = 0; k < 400; k++){ const a = 1 + Math.random() * 22, b = 1 + Math.random() * 22; if (x.isPointInPath(p, a, b)) return [a / 24 * 100, b / 24 * 100] }
  } catch(e){}
  return [50, 50];
}
function vue(scene, logo, effet){
  const sombre = clair(logo.hex);
  scene.innerHTML = `<div class="lm-zone">
    <div class="lm-carte${sombre ? ' sombre' : ''}" style="--hex:#${logo.hex}">
      <svg viewBox="0 0 24 24" role="img" aria-label="Logo mystère"><path d="${logo.d}"/></svg>
    </div>
    <div class="lm-cote">
      <span class="pastille">${esc(NOM_EFFET[effet])}</span>
      <div class="lm-enjeu">En jeu : <b id="lmEnjeu">—</b></div>
      <div class="lm-points" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <div id="lmIndices" style="display:flex;flex-direction:column;gap:10px"></div>
    </div></div>`;
  const carte = scene.querySelector('.lm-carte'), svg = carte.querySelector('svg');
  let canvas = null, tuiles = null, ordre = null;
  const [ox, oy] = effet === 'zoom' ? pointDedans(logo.d) : [50, 50];
  if (effet === 'pixels'){ canvas = document.createElement('canvas'); carte.append(canvas); svg.style.opacity = 0 }
  if (effet === 'mosaique'){
    tuiles = document.createElement('div'); tuiles.className = 'lm-tuiles'; tuiles.innerHTML = '<i>?</i>'.repeat(36); carte.append(tuiles);
    ordre = F.melanger([...Array(36).keys()]);
  }
  const t = logo.texte;
  const pixeliser = n => {
    try {
      canvas.width = canvas.height = n; const x = canvas.getContext('2d'); x.clearRect(0, 0, n, n);
      x.save(); x.scale(n / 24, n / 24); x.fillStyle = '#' + logo.hex; x.fill(new Path2D(logo.d)); x.restore();
    } catch(e){ canvas.remove(); canvas = null; svg.style.opacity = 1; svg.style.filter = 'blur(2vmin)' }
  };
  return {
    etape(n){
      carte.classList.toggle('gris', effet === 'silhouette');
      if (effet === 'flou') svg.style.filter = `blur(${(t ? [4.4, 2.8, 1.6, .8] : [3.6, 2.2, 1.2, .55])[n]}vmin)`;
      if (effet === 'zoom'){ svg.style.transformOrigin = `${ox}% ${oy}%`; svg.style.transform = `scale(${(t ? [9, 5.5, 3.2, 1.9] : [7, 4.2, 2.4, 1.5])[n]})` }
      if (effet === 'pixels' && canvas) pixeliser((t ? [7, 10, 15, 24] : [5, 8, 13, 21])[n]);
      if (effet === 'silhouette') svg.style.filter = `blur(${[1.6, .9, .35, 0][n]}vmin)`;
      if (effet === 'mosaique'){ const visibles = [5, 11, 19, 27][n]; ordre.forEach((k, j) => tuiles.children[k].classList.toggle('parti', j < visibles)) }
      scene.querySelectorAll('.lm-points i').forEach((p, j) => p.classList.toggle('on', j <= n));
    },
    reveler(){
      carte.classList.remove('gris'); carte.classList.add('revele');
      svg.style.filter = 'none'; svg.style.transform = 'none'; svg.style.opacity = 1;
      if (canvas) canvas.style.opacity = 0;
      if (tuiles) [...tuiles.children].forEach(i => i.classList.add('parti'));
      F.son('revele');
    },
    indice(html){ const d = scene.querySelector('#lmIndices'); if (d && !d.innerHTML.includes(html)) d.insertAdjacentHTML('beforeend', `<div class="lm-indice">${html}</div>`) },
    enjeu(txt){ const e = scene.querySelector('#lmEnjeu'); if (e) e.textContent = txt },
    cote(html){ const c = scene.querySelector('.lm-cote'); if (c) c.innerHTML = html },
  };
}
function choisirEffet(logo, voulu){
  const ok = logo.texte ? ['flou', 'zoom', 'pixels'] : ['flou', 'zoom', 'pixels', 'mosaique', 'silhouette'];
  let e = voulu === 'mix' || !voulu ? F.hasard(ok) : voulu;
  if (!ok.includes(e)) e = F.hasard(['flou', 'zoom']);       // un logo qui contient son nom écrit : pas de mosaïque ni de silhouette
  if (e === 'pixels' && !path2d) e = 'flou';
  return e;
}
const lettres = nom => [...nom].map(c => /[\s'&.-]/.test(c) ? (c === ' ' ? '&nbsp;&nbsp;' : esc(c)) : '_').join(' ');

/* ---------- Un logo ---------- */
async function unLogo(api, logo, num, total){
  const cfg = api.cfg, b = cfg.bareme || {}, P = [b.p0 ?? 100, b.p1 ?? 75, b.p2 ?? 50, b.p2 ?? 50];
  const bonus = b.bonus ?? 25, delai = (b.delai ?? 5) * 1000;
  const effet = choisirEffet(logo, cfg.effet), v = vue(api.scene, logo, effet);
  const intervalle = +cfg.auto || 0, duree = intervalle ? intervalle * 4 + 6 : 45;
  let etape = 0, bloques = [], gagnant = null, vu = false;
  const montrer = () => {
    v.etape(etape); v.enjeu(P[etape] + ' pts');
    if (etape >= 2) v.indice(`💡 ${esc(logo.indice)}`);
    if (etape >= 3) v.indice(`🔤 <b>${lettres(logo.nom)}</b>`);
  };
  montrer();
  api.tour(null); api.bloquer([]);
  api.qui('🔔 Qui reconnaît ce logo ? <b>Buzzez !</b>');
  api.aide([['Espace / 1-4', 'Buzzer'], ['I', 'Indice suivant'], ['S', 'Passer ce logo'], ['Échap', 'Pause']]);
  let mt = api.minuteur(duree);
  while (true){
    const libres = api.equipes.map((e, i) => i).filter(i => !bloques.includes(i));
    const attentes = [
      api.buzzer({equipes:libres}).then(e => ({buzz:e})),
      mt.fin.then(() => ({fin:1})),
      api.actions([{id:'indice', label:'💡 Indice suivant', touche:'i', toucheTxt:'I', off:etape >= 3}, {id:'passer', label:'⏭ Passer', touche:'s', toucheTxt:'S'}]).then(a => ({a})),
    ];
    if (intervalle && etape < 3) attentes.push(api.attendre(Math.max(0, (etape + 1) * intervalle * 1000 - mt.ecoule())).then(() => ({auto:1})));
    const r = await api.course(attentes);
    if (r.auto || r.a === 'indice'){ etape = Math.min(3, etape + 1); montrer(); F.son('whoosh'); continue }
    if (r.a === 'passer' || r.fin) break;
    const eq = r.buzz, tBuzz = mt.ecoule(), reste = mt.reste(), etapeBuzz = etape;
    mt.stop(); api.tour(eq);
    let ok = await api.valider(eq, {texte:'La réponse est-elle juste ?', extra:[{id:'voir', label:'🔎 Vérifier (montre la réponse)', touche:'v', toucheTxt:'V'}]});
    if (ok === 'voir'){
      vu = true; v.reveler(); v.cote(`<div class="lm-nom">${esc(logo.nom)}</div>`);
      ok = await api.valider(eq, {texte:'La réponse donnée était-elle juste ?'});
    }
    if (ok === true){
      gagnant = eq;
      const rapide = !bloques.length && tBuzz <= delai && bonus > 0;
      const pts = P[etapeBuzz] + (rapide ? bonus : 0);
      api.points(eq, pts, {label:logo.nom});
      if (rapide) F.toast(`⚡ Bonus de rapidité : +${bonus} !`, 'ok');
      F.son('bon'); api.confettis(50);
      break;
    }
    F.son('faux'); bloques.push(eq); api.bloquer(bloques);
    if (vu || !cfg.seconde || bloques.length >= api.n || reste < 1500) break;
    etape = Math.min(3, etape + 1); montrer();
    api.tour(null); api.qui(`❌ Raté ! <b>Seconde chance</b> pour ${api.mots().autres}…`);
    mt = api.minuteur(Math.max(8, Math.ceil(reste / 1000)));
  }
  mt.cacher(); api.bloquer([]); api.tour(null);
  v.reveler(); retenir(logo.id);
  v.cote(`<div class="lm-nom">${esc(logo.nom)}</div><span class="pastille">${logo.cats.map(c => NOM_CAT[c]).join(' · ')}</span><div class="lm-res">${gagnant != null ? `✅ Trouvé par ${api.equipes[gagnant].em} ${esc(api.equipes[gagnant].nom)}` : '😮 Personne n\'a trouvé'}</div>`);
  api.qui(gagnant != null ? `Bravo ${api.equipes[gagnant].em} <b>${esc(api.equipes[gagnant].nom)}</b> !` : 'La réponse était…', gagnant);
  api.aide([['Entrée', num < total ? 'Logo suivant' : 'Voir le podium']]);
  await api.actions([{id:'suite', label:num < total ? 'Logo suivant →' : '🏆 Voir le podium', cls:'or', primaire:true}]);
}

/* ---------- Déclaration du jeu ---------- */
F.jeu({
  id:'logo-mystere', titre:'Logo Mystère', emoji:'🔍', deco:['🏷️', '❓', '✨'],
  degrade:'linear-gradient(135deg,#ff7a18,#ff3d77)', couleurs:['#ff7a18', '#ff3d77', '#7f5af0'],
  desc:'Un logo flouté, zoomé ou caché se dévoile peu à peu. Buzzez dès que vous reconnaissez la marque : moins il y a d\'indices, plus ça rapporte !',
  boutonsIntro:[{label:'ℹ️ D\'où viennent les logos ?', action:() => {
    const f = F.fenetre(`<h2>ℹ️ Les logos</h2><p>${LOGOS.length} logos de marques, dessinés par le projet libre <b>Simple Icons</b> (${esc((window.LOGOS_SOURCE || {}).version || '')}, licence CC0), intégrés au jeu : rien n'est téléchargé pendant la partie.</p>
      <p>Les noms et logos restent des marques de leurs propriétaires. Ils servent seulement à les faire reconnaître dans ce jeu familial, sans lien ni partenariat avec ces marques. Le robot Android est une œuvre de Google, sous licence CC BY 3.0.</p>
      <p class="dim">Retirer ou ajouter un logo : voir famille/CONTENUS.md.</p><div class="fx-actions"><button class="or" data-primaire>OK</button></div>`);
    f.boite.querySelector('[data-primaire]').onclick = () => f.fermer();
  }}],
  reglages:[
    {id:'nb', label:'Nombre de logos', type:'choix', def:15, options:[10, 15, 20, 30].map(v => ({v, label:v + ' logos'}))},
    {id:'niveau', label:'Difficulté', type:'choix', def:'prog', options:[{v:'prog', label:'📈 Progressive'}, {v:1, label:'🟢 Facile'}, {v:2, label:'🟠 Moyen'}, {v:3, label:'🔴 Difficile'}, {v:'mix', label:'🎲 Mélange'}]},
    {id:'cats', label:'Catégories', type:'multi', def:CATS.map(c => c.v), options:CATS},
    {id:'effet', label:'Façon de cacher le logo', type:'choix', def:'mix', options:EFFETS},
    {id:'auto', label:'Indices', aide:'Le logo se dévoile un peu plus à chaque indice.', type:'choix', def:8, options:[{v:6, label:'⏩ Toutes les 6 s'}, {v:8, label:'⏱️ Toutes les 8 s'}, {v:12, label:'🐢 Toutes les 12 s'}, {v:0, label:'✋ À la main (touche I)'}]},
    {id:'seconde', label:'Seconde chance', aide:'Après une mauvaise réponse, les autres équipes peuvent encore buzzer.', type:'oui', def:true},
    {id:'bareme', label:'Barème (points)', type:'bareme', lignes:[
      {id:'p0', label:'Réponse sans indice', def:100}, {id:'p1', label:'Après un premier indice', def:75}, {id:'p2', label:'Après plusieurs indices', def:50},
      {id:'bonus', label:'Bonus de rapidité', def:25}, {id:'delai', label:'… si on buzze en moins de (secondes)', def:5}]},
  ],
  verifierReglages(cfg){ const ids = choisir(cfg); return ids.length ? '' : 'Aucun logo ne correspond à ces catégories et à cette difficulté.' },
  presentation(cfg){
    const b = cfg.bareme || {}, solo = F.etat.mode === 'solo';
    return {
      regles:[
        'Un logo de marque apparaît, <b>caché</b> : flou, zoomé, pixelisé, sous des tuiles ou en silhouette.',
        `Il se dévoile peu à peu (${+cfg.auto ? `un indice toutes les ${cfg.auto} secondes` : 'indice suivant avec la touche I'}). Au 3e indice : le secteur, au 4e : les lettres du nom.`,
        solo ? 'Dès qu\'un joueur reconnaît la marque, il <b>buzze</b> et donne sa réponse à voix haute.' : 'Dès qu\'une équipe reconnaît la marque, elle <b>buzze</b> et donne sa réponse à voix haute.',
        ...(F.tel && F.tel.actif() ? [`📱 <b>Avec un téléphone</b> : ${solo ? 'chaque joueur' : 'chaque équipe'} a son buzzer sur le téléphone (ou buzze sur la télé : Espace, touches 1 à 9).`] : []),
        'L\'organisateur valide. En cas de doute, « 🔎 Vérifier » montre la réponse avant de valider.',
        cfg.seconde ? `Mauvaise réponse : ${solo ? 'le joueur est bloqué' : 'l\'équipe est bloquée'} pour ce logo, les autres ont une <b>seconde chance</b>.` : 'Mauvaise réponse : le logo est révélé.',
      ],
      manches:[`${cfg.nb} logos${cfg.niveau === 'prog' ? ' : un tiers faciles, un tiers moyens, un tiers difficiles' : ''}.`, 'Le logo complet est révélé à la fin de chaque tour.', solo ? 'Le joueur qui a le plus de points gagne.' : 'L\'équipe qui a le plus de points gagne.'],
      points:[['Réponse sans indice', (b.p0 ?? 100) + ' pts'], ['Après un premier indice', (b.p1 ?? 75) + ' pts'], ['Après plusieurs indices', (b.p2 ?? 50) + ' pts'], [`Bonus de rapidité (moins de ${b.delai ?? 5} s)`, '+' + (b.bonus ?? 25) + ' pts']],
      commandes:[['I', 'Indice suivant'], ['S', 'Passer le logo'], ['O / N', 'Bonne / mauvaise réponse'], ['V', 'Vérifier la réponse']],
    };
  },
  async demarrer(api, etat){
    const ids = (etat && etat.ids || choisir(api.cfg)).filter(id => PAR_ID[id]);
    if (!ids.length){ F.toast('Aucun logo disponible pour ces réglages.', 'err'); return }
    const debut = etat ? etat.i : 0;
    if (!etat) await api.banniere({em:'🔍', titre:'Logo Mystère', texte:`${ids.length} logos à reconnaître. Buzzez dès que vous savez !`});
    const tiers = Math.round(ids.length / 3);
    for (let i = debut; i < ids.length; i++){
      api.sauver({ids, i}); api.resume(`logo ${i + 1} sur ${ids.length}`);
      if (api.cfg.niveau === 'prog' && (i === tiers || i === 2 * tiers) && i !== debut)
        await api.banniere({em:i === tiers ? '🟠' : '🔴', titre:i === tiers ? 'Niveau moyen' : 'Niveau difficile', texte:'Les logos deviennent plus difficiles…', duree:2200});
      api.etape(`Logo ${i + 1} / ${ids.length}`);
      await unLogo(api, PAR_ID[ids[i]], i + 1, ids.length);
    }
  },
});
})();

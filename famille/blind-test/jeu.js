/* BLIND TEST — reconnaître une musique le plus vite possible (jeu entièrement en français).
   Trois sources de musique, toutes hors ligne :
   1. les mélodies du jeu (melodies.js), jouées par le navigateur, domaine public ;
   2. « Mes extraits » : vos fichiers audio, gardés sur CET appareil (IndexedDB), jamais envoyés sur Internet ;
   3. le dossier audio/ (audio/extraits.js), vide par défaut, pour des fichiers libres de droits.
   Aucune plateforme de streaming, aucune vidéo, aucun téléchargement pendant la partie. */
(function(){
'use strict';
const F = window.Famille, esc = F.esc;
const lignes = t => (t || '').trim().split('\n').map(l => l.trim()).filter(Boolean);

const CATS = [
  {v:'comptines', label:'🧸 Comptines', m:true}, {v:'noel', label:'🎄 Noël', m:true}, {v:'classique', label:'🎻 Classique', m:true},
  {v:'films', label:'🎬 Films (musiques célèbres)', m:true}, {v:'hymnes', label:'🎺 Hymnes et fêtes', m:true}, {v:'monde', label:'🌍 Airs du monde', m:true},
  {v:'annees80', label:'📼 Années 80'}, {v:'annees90', label:'💿 Années 90'}, {v:'annees2000', label:'📱 Années 2000'},
  {v:'francaises', label:'🇫🇷 Chansons françaises'}, {v:'dessins', label:'🐭 Dessins animés'}, {v:'generiques', label:'📺 Génériques'},
  {v:'international', label:'🌐 International'}, {v:'intergen', label:'👵 Intergénérationnels'}, {v:'perso', label:'⭐ Mes musiques'},
];
const NOM_CAT = Object.fromEntries(CATS.map(c => [c.v, c.label]));
const TRAD = a => !a || /^traditionnel$/i.test(a.trim());

const MELODIES = lignes(window.BT_MELODIES).map((l, k) => {
  const [cat, titre, artiste, bpm, indice, notes] = l.split('|');
  return {id:'m' + k + '-' + F.empreinte(titre), src:'melodie', cat, titre, artiste, bpm:+bpm || 110, indice, notes};
}).filter(m => m.titre && m.notes);
const TITRES = lignes(window.BT_TITRES).map(l => { const [cat, titre, artiste] = l.split('|'); return {cat, titre, artiste} }).filter(t => t.titre);
const FICHIERS = (window.BT_FICHIERS || []).filter(f => f && f.fichier && f.titre).map(f => ({...f, id:'f-' + F.empreinte(f.fichier), src:'fichier', url:'audio/' + f.fichier, cat:f.cat || 'perso'}));

const MANCHES = {
  classique:{em:'🎧', nom:'Blind test classique', txt:'Écoutez l\'extrait et buzzez dès que vous reconnaissez la musique.'},
  secondes:{em:'⏱️', nom:'Les premières secondes', txt:'Seulement 3 secondes de musique ! Deux réécoutes possibles, un peu plus longues.'},
  fredonne:{em:'🎤', nom:'Devine en fredonnant', txt:'Un joueur lit un titre en secret, le cache, puis le fredonne à son équipe : bouche fermée, pas de paroles !'},
  mystere:{em:'🌀', nom:'Mélodie mystère', txt:'La musique est transformée : au ralenti, en accéléré, version jeu vidéo ou boîte à musique…'},
  finale:{em:'🏆', nom:'Grande finale', txt:'Les derniers extraits : tous les points sont doublés !'},
};
const ORDRE = ['classique', 'secondes', 'fredonne', 'mystere', 'finale'];
const TRANSFOS = [
  {nom:'🐢 Au ralenti', vitesse:.62}, {nom:'⚡ En accéléré', vitesse:1.55}, {nom:'👾 Version jeu vidéo', instrument:'8bit'},
  {nom:'🎐 Boîte à musique', instrument:'boite', octave:1}, {nom:'🐻 Version grave', instrument:'orgue', octave:-1},
];
const TRANSFOS_FICHIER = [{nom:'🐢 Au ralenti', vitesse:.72}, {nom:'⚡ En accéléré', vitesse:1.38}];

/* =====================================================================
   Mes extraits : fichiers de l'utilisateur, gardés dans le navigateur (IndexedDB)
   ===================================================================== */
const DB = {
  ouvrir(){
    return new Promise((ok, ko) => {
      if (!window.indexedDB) return ko(new Error('Ce navigateur ne peut pas garder de fichiers.'));
      const r = indexedDB.open('famille-blind-test', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('extraits', {keyPath:'id'});
      r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error);
    });
  },
  async op(mode, f){
    const db = await DB.ouvrir();
    return new Promise((ok, ko) => { const t = db.transaction('extraits', mode), st = t.objectStore('extraits'), r = f(st); t.oncomplete = () => ok(r && r.result); t.onerror = () => ko(t.error); t.onabort = () => ko(t.error || new Error('Enregistrement impossible (mémoire pleine ?)')) });
  },
  tous(){ return DB.op('readonly', st => st.getAll()).then(l => l || []) },
  mettre(x){ return DB.op('readwrite', st => st.put(x)) },
  enlever(id){ return DB.op('readwrite', st => st.delete(id)) },
};
let EXTRAITS = [];
const chargerExtraits = () => DB.tous().then(l => { EXTRAITS = l.map(x => ({...x, src:'perso'})); return EXTRAITS }).catch(() => (EXTRAITS = []));
chargerExtraits();

const nomDeFichier = n => (n || '').replace(/\.[a-z0-9]{2,4}$/i, '').replace(/[_]+/g, ' ').replace(/\s*-\s*/g, ' - ').trim();
async function gererExtraits(){
  await chargerExtraits();
  const catsExtraits = CATS.filter(c => !c.m);
  const f = F.fenetre(`<h2>💾 Mes extraits audio</h2>
    <p class="dim" style="font-size:var(--t-s)">Vos fichiers restent <b>sur cet appareil</b>, dans ce navigateur : ils ne sont jamais envoyés sur Internet. Utilisez uniquement des musiques que vous avez le droit d'écouter en famille (achetées, libres de droits ou enregistrées par vous).</p>
    <div class="bt-gestion"></div>
    <div class="fx-actions"><label class="bouton ciel">➕ Ajouter des fichiers audio<input type="file" accept="audio/*" multiple hidden></label><button class="or" data-a="ok" data-primaire>Terminé</button></div>`);
  f.boite.classList.add('bt-large');
  const zone = f.boite.querySelector('.bt-gestion');
  let ecoute = null;
  const arreterEcoute = () => { if (ecoute){ ecoute.stop(); ecoute = null } };
  const rendre = () => {
    zone.innerHTML = EXTRAITS.length ? `<table class="bt-table"><tr><th>Titre</th><th>Artiste</th><th>Catégorie</th><th>Début (s)</th><th></th></tr>${EXTRAITS.map(x => `<tr data-id="${esc(x.id)}">
      <td><input data-c="titre" value="${esc(x.titre)}" aria-label="Titre"></td><td><input data-c="artiste" value="${esc(x.artiste || '')}" aria-label="Artiste"></td>
      <td><select data-c="cat" aria-label="Catégorie">${catsExtraits.map(c => `<option value="${c.v}" ${x.cat === c.v ? 'selected' : ''}>${c.label}</option>`).join('')}</select></td>
      <td><input data-c="debut" type="number" min="0" step="1" value="${+x.debut || 0}" style="width:5em" aria-label="Début en secondes"></td>
      <td class="bt-act"><button class="petit" data-a="ecouter" title="Écouter 10 secondes">▶</button><button class="petit" data-a="suppr" title="Supprimer">🗑</button></td></tr>`).join('')}</table>
      <p class="dim" style="font-size:var(--t-s)">${EXTRAITS.length} extrait${EXTRAITS.length > 1 ? 's' : ''}. « Début » : à quelle seconde du fichier commence l'extrait.</p>`
      : '<p class="bt-vide">Aucun extrait pour l\'instant. Ajoutez des fichiers MP3, M4A, OGG ou WAV.</p>';
  };
  rendre();
  f.boite.querySelector('input[type=file]').addEventListener('change', async e => {
    const fichiers = [...e.target.files]; e.target.value = '';
    let n = 0;
    for (const fi of fichiers){
      if (!/^audio\//.test(fi.type) && !/\.(mp3|m4a|aac|ogg|oga|wav|flac|opus|webm)$/i.test(fi.name)){ F.toast(`« ${fi.name} » n'est pas un fichier audio.`, 'err'); continue }
      const nom = nomDeFichier(fi.name), p = nom.split(' - ');
      const x = {id:'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), titre:p.length > 1 ? p.slice(1).join(' - ') : nom, artiste:p.length > 1 ? p[0] : '', cat:'perso', debut:0, nom:fi.name, type:fi.type, blob:fi, ajoute:Date.now()};
      try { await DB.mettre(x); n++ } catch(err){ F.toast('Impossible de garder « ' + fi.name + ' » : ' + (err && err.message || 'mémoire pleine ?'), 'err', 6000) }
    }
    await chargerExtraits(); rendre();
    if (n) F.toast(`✅ ${n} extrait${n > 1 ? 's' : ''} ajouté${n > 1 ? 's' : ''}. Vérifiez les titres et artistes.`, 'ok');
  });
  zone.addEventListener('change', async e => {
    const el = e.target.closest('[data-c]'), tr = e.target.closest('tr[data-id]'); if (!el || !tr) return;
    const x = EXTRAITS.find(y => y.id === tr.dataset.id); if (!x) return;
    x[el.dataset.c] = el.dataset.c === 'debut' ? Math.max(0, +el.value || 0) : el.value.trim();
    const {src, ...brut} = x;
    try { await DB.mettre(brut) } catch(err){ F.toast('Modification non enregistrée.', 'err') }
  });
  f.boite.addEventListener('click', async e => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    if (b.dataset.a === 'ok'){ arreterEcoute(); return f.fermer() }
    const tr = b.closest('tr[data-id]'), x = tr && EXTRAITS.find(y => y.id === tr.dataset.id);
    if (!x) return;
    if (b.dataset.a === 'ecouter'){ arreterEcoute(); ecoute = creerLecteur(x, {duree:10}); ecoute.fin.then(r => { if (r === 'erreur') F.toast('Ce fichier ne peut pas être lu par ce navigateur.', 'err') }); ecoute.jouer() }
    if (b.dataset.a === 'suppr'){
      arreterEcoute();
      if (!(await F.confirmer('Supprimer cet extrait ?', `« ${x.titre} » sera retiré de cet appareil.`, '🗑 Supprimer', 'Annuler'))) return;
      try { await DB.enlever(x.id) } catch(err){}
      await chargerExtraits(); rendre();
    }
  });
  const o = f.fermer; f.fermer = v => { arreterEcoute(); o.call(f, v) };
}

/* =====================================================================
   Lecture : synthèse des mélodies (WebAudio) ou fichier audio
   ===================================================================== */
const DEMI = {C:0, D:2, E:4, F:5, G:7, A:9, B:11};
function frequence(n){
  const m = /^([A-G])(#|b)?(-?\d)$/.exec(n); if (!m) return null;
  const midi = 12 * (+m[3] + 1) + DEMI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
  return 440 * Math.pow(2, (midi - 69) / 12);
}
function partition(notes){
  return notes.trim().split(/\s+/).map(t => { const [n, d] = t.split('*'); return {f:n === 'R' ? null : frequence(n), d:+(d || 1) || 1} }).filter(x => x.f !== undefined);
}
function note(a, dest, f, t, d, inst){
  const g = a.createGain(); g.connect(dest);
  const oscs = [];
  const osc = (type, mult, vol) => { const o = a.createOscillator(); o.type = type; o.frequency.setValueAtTime(f * mult, t); const og = a.createGain(); og.gain.value = vol; o.connect(og); og.connect(g); oscs.push(o); return o };
  let fin = t + d;
  if (inst === '8bit'){ osc('square', 1, .13); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .005); g.gain.setValueAtTime(1, Math.max(t + .01, fin - .03)); g.gain.linearRampToValueAtTime(0, fin) }
  else if (inst === 'boite'){ osc('sine', 2, .45); osc('sine', 4, .1); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .004); g.gain.exponentialRampToValueAtTime(.001, t + 1.3); fin = t + 1.3 }
  else if (inst === 'flute'){
    const o = osc('sine', 1, .5); osc('triangle', 2, .05);
    const lfo = a.createOscillator(), lg = a.createGain(); lfo.frequency.value = 5.5; lg.gain.value = f * .006; lfo.connect(lg); lg.connect(o.frequency); oscs.push(lfo);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .05); g.gain.setValueAtTime(1, Math.max(t + .06, fin - .06)); g.gain.linearRampToValueAtTime(0, fin);
  }
  else if (inst === 'orgue'){ osc('sine', 1, .32); osc('sine', 2, .18); osc('sine', 3, .08); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .02); g.gain.setValueAtTime(1, Math.max(t + .03, fin - .05)); g.gain.linearRampToValueAtTime(0, fin) }
  else { osc('triangle', 1, .42); osc('sine', 2, .12); osc('sine', 3, .035); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .006); g.gain.exponentialRampToValueAtTime(.25, t + Math.min(.9, d)); g.gain.setValueAtTime(.25, Math.max(t + .01, fin - .04)); g.gain.linearRampToValueAtTime(0, fin + .05); fin += .05 }
  oscs.forEach(o => { o.start(t); o.stop(fin + .05) });
}
/* Lecteur commun : jouer(), pause(), reprendre(), stop() ; fin = promesse ('fin' ou 'erreur') */
function creerLecteur(piece, {debut = 0, duree = 15, vitesse = 1, instrument = 'piano', octave = 0} = {}){
  let pos = 0, enCours = false, fini = false, finOk, timer = null;
  const fin = new Promise(r => finOk = r);
  const terminer = r => { if (fini) return; fini = true; enCours = false; clearInterval(timer); arret(); finOk(r) };
  let arret = () => {}, longueur = duree, lancer, position;
  if (piece.src === 'melodie'){
    const spb = 60 / piece.bpm / vitesse, ev = [];
    /* une mélodie plus courte que l'extrait est rejouée (au plus 4 fois), après un temps de silence */
    const P = partition(piece.notes);
    let t = 0;
    for (let rep = 0; rep < 4 && (rep === 0 || t < debut + duree); rep++){
      if (rep) t += spb;
      for (const n of P){ ev.push({t, d:n.d * spb, f:n.f ? n.f * Math.pow(2, octave) : null}); t += n.d * spb }
    }
    longueur = Math.max(1, Math.min(duree, t - debut));
    let t0 = 0, noeud = null;
    lancer = () => {
      const a = F.audio(); if (!a){ terminer('erreur'); return }
      noeud = a.createGain(); noeud.connect(F.sortieAudio());
      const now = a.currentTime + .06; t0 = now - pos;
      for (const e of ev){ const rel = e.t - debut; if (!e.f || rel < pos - .001 || rel >= longueur) continue; note(a, noeud, e.f, now + rel - pos, Math.min(e.d * .95, longueur - rel), instrument) }
    };
    position = () => { const a = F.audio(); return enCours && a ? Math.max(0, a.currentTime - t0) : pos };
    arret = () => { if (noeud){ const n = noeud; try { n.gain.setTargetAtTime(0, F.audio().currentTime, .015) } catch(e){} setTimeout(() => { try { n.disconnect() } catch(e){} }, 120); noeud = null } };
  } else {
    const au = new Audio(); let url = piece.url, objet = null;
    if (piece.blob){ objet = URL.createObjectURL(piece.blob); url = objet }
    au.preload = 'auto'; au.src = url; au.playbackRate = vitesse;
    if (vitesse !== 1){ au.preservesPitch = false; au.mozPreservesPitch = false; au.webkitPreservesPitch = false }
    au.addEventListener('error', () => terminer('erreur'));
    au.addEventListener('ended', () => terminer('fin'));
    const d0 = +piece.debut || +debut || 0;
    lancer = () => {
      au.volume = F.prefs.muet ? 0 : Math.min(1, F.prefs.volume);
      const go = () => { try { au.currentTime = d0 + pos * vitesse } catch(e){} au.play().catch(err => { if (err && err.name === 'NotAllowedError') F.toast('Le navigateur bloque le son : appuyez sur 🔁 Réécouter.', 'err'); else terminer('erreur') }) };
      if (au.readyState >= 1) go(); else au.addEventListener('loadedmetadata', go, {once:true});
    };
    position = () => Math.max(0, (au.currentTime - d0) / vitesse);
    arret = () => { try { au.pause() } catch(e){} if (fini && objet){ setTimeout(() => URL.revokeObjectURL(objet), 1000) } };
  }
  const tic = () => { pos = Math.min(longueur, position()); if (pos >= longueur - .02) terminer('fin') };
  return {
    fin, get longueur(){ return longueur }, get enCours(){ return enCours }, get fini(){ return fini },
    position(){ return fini ? longueur : enCours ? Math.min(longueur, position()) : pos },
    jouer(){ if (fini) return; pos = 0; enCours = true; lancer(); clearInterval(timer); timer = setInterval(tic, 60) },
    pause(){ if (!enCours || fini) return; pos = Math.min(longueur, position()); enCours = false; clearInterval(timer); arret() },
    reprendre(){ if (enCours || fini) return; enCours = true; lancer(); clearInterval(timer); timer = setInterval(tic, 60) },
    stop(){ terminer('stop') },
  };
}

/* =====================================================================
   Partie
   ===================================================================== */
let lecteur = null;   // lecteur en cours (mis en pause avec la partie)
const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

function catalogue(cfg){
  const cats = cfg.cats && cfg.cats.length ? cfg.cats : CATS.map(c => c.v);
  const src = cfg.source || 'auto';
  let l = [];
  if (src !== 'extraits') l = l.concat(MELODIES.filter(m => cats.includes(m.cat)));
  if (src !== 'melodies') l = l.concat(EXTRAITS.filter(x => cats.includes(x.cat || 'perso')), FICHIERS.filter(x => cats.includes(x.cat)));
  return l;
}
function programme(cfg, nbEq){
  const manches = ORDRE.filter(m => (cfg.manches || ORDRE).includes(m)), n = +cfg.questions || 4;
  const pool = F.melanger(catalogue(cfg)), plan = [];
  let k = 0;
  const suivant = () => pool.length ? pool[k++ % pool.length].id : null;
  for (const m of manches){
    if (m === 'fredonne'){ const t = nbEq * Math.max(1, Math.ceil(n / nbEq)); for (let i = 0; i < t; i++) plan.push({m, eq:i % nbEq}); continue }
    const nb = m === 'finale' ? Math.max(2, Math.ceil(n / 2)) : n;
    for (let i = 0; i < nb; i++){ const id = suivant(); if (id) plan.push({m, id, tr:m === 'mystere' ? F.entre(0, 99) : null}) }
  }
  return plan;
}
const trouver = id => MELODIES.find(x => x.id === id) || EXTRAITS.find(x => x.id === id) || FICHIERS.find(x => x.id === id);

/* ----- Une question écoutée (manches classique, secondes, mystère, finale) ----- */
async function uneEcoute(api, t, num, nbQ){
  const cfg = api.cfg, b = cfg.bareme || {}, s = api.scene, M = MANCHES[t.m];
  const piece = trouver(t.id);
  if (!piece){ F.toast('Extrait introuvable : passé.', 'err'); return }
  const fois = t.m === 'finale' ? 2 : 1;
  let options = {duree:+cfg.duree || 15, instrument:cfg.instrument || 'piano'}, transfo = null;
  const durees = [3, 5, 8];
  if (t.m === 'secondes') options.duree = durees[0];
  if (t.m === 'mystere'){
    const L = piece.src === 'melodie' ? TRANSFOS : TRANSFOS_FICHIER; transfo = L[(t.tr || 0) % L.length];
    options = {...options, ...transfo};
  }
  let ecoutes = 0;
  const reecoutesMax = t.m === 'secondes' ? 2 : 1;
  api.tour(null); api.bloquer([]);
  s.innerHTML = `<div class="bt">
    <div class="bt-disque"><div class="bt-sillons"></div><div class="bt-etiquette">${M.em}</div></div>
    <div class="bt-info">
      <div class="bt-badges"><span class="pastille">${esc(NOM_CAT[piece.cat] || '⭐ Musique')}</span>${transfo ? `<span class="pastille or">${esc(transfo.nom)}</span>` : ''}${fois > 1 ? '<span class="pastille or">Points × 2</span>' : ''}</div>
      <div class="bt-titre">🎵 Quelle est cette musique ?</div>
      <div class="bt-temps"><div class="bt-barre"><i></i></div><span class="bt-t">0:00 / 0:00</span></div>
      <div class="bt-reponse" hidden></div>
    </div></div>`;
  const disque = s.querySelector('.bt-disque'), barre = s.querySelector('.bt-barre i'), txt = s.querySelector('.bt-t');
  let raf = 0;
  const anime = () => {
    if (!lecteur || !s.isConnected) return;
    const p = lecteur.position(), L = lecteur.longueur;
    barre.style.width = Math.min(100, p / L * 100) + '%'; txt.textContent = `${fmt(p)} / ${fmt(L)}`;
    disque.classList.toggle('tourne', lecteur.enCours);
    raf = requestAnimationFrame(anime);
  };
  const ecouter = () => {
    if (lecteur) lecteur.stop();
    lecteur = creerLecteur(piece, {...options, duree:t.m === 'secondes' ? durees[Math.min(ecoutes, 2)] : options.duree});
    ecoutes++; lecteur.jouer(); cancelAnimationFrame(raf); anime();
    return lecteur;
  };
  const bloques = [];
  let gagnant = null, gain = 0, derniereChance = false;
  try {
    ecouter();
    while (bloques.length < api.n){
      const libres = api.equipes.map((e, i) => i).filter(i => !bloques.includes(i));
      api.bloquer(bloques); api.tour(null);
      api.qui(derniereChance ? '⏳ <b>Dernière chance</b> pour buzzer !' : bloques.length ? `🔁 ${api.mots().uneAutre} ? <b>Buzzez !</b>` : '🔔 Vous reconnaissez ? <b>Buzzez !</b>');
      api.aide([['Espace / 1-4', 'Buzzer'], ['L', 'Lecture / pause'], ['R', 'Réécouter'], ['S', 'Personne']]);
      const reec = ecoutes <= reecoutesMax;
      const mt = derniereChance ? api.minuteur(10) : null;
      const r = await api.course([
        api.buzzer({equipes:libres}),
        api.actions([{id:'lecture', label:lecteur.enCours ? '⏸ Pause' : '▶ Lecture', cls:'fantome', touche:'l', toucheTxt:'L', off:lecteur.fini}, {id:'reecouter', label:`🔁 Réécouter${t.m === 'secondes' ? ` (${durees[Math.min(ecoutes, 2)]} s)` : ''}`, cls:'ciel', touche:'r', toucheTxt:'R', off:!reec}, {id:'personne', label:'🙅 Personne', touche:'s', toucheTxt:'S'}]),
        ...(!lecteur.fini ? [lecteur.fin.then(x => x === 'stop' ? new Promise(() => {}) : 'fin:' + x)] : []),
        ...(mt ? [mt.fin.then(() => 'temps')] : []),
      ]);
      if (mt) mt.cacher();
      if (r === 'lecture'){ lecteur.enCours ? lecteur.pause() : lecteur.reprendre(); continue }
      if (r === 'reecouter'){ ecouter(); derniereChance = false; continue }
      if (r === 'fin:erreur'){ F.toast('Cet extrait ne peut pas être lu (fichier manquant ou format non pris en charge) : il est passé.', 'err', 6000); break }
      if (r === 'fin:fin'){ derniereChance = true; continue }
      if (r === 'personne' || r === 'temps') break;
      /* une équipe a buzzé : la musique s'arrête */
      const eq = r, E = api.equipes[eq], premier = !bloques.length;
      const tBuzz = lecteur.position() + (ecoutes > 1 ? 99 : 0);
      lecteur.pause();
      api.tour(eq);
      const avecArtiste = !TRAD(piece.artiste) && (b.artiste ?? 50) > 0;
      const rep = s.querySelector('.bt-reponse');
      let v;
      do {
        v = await api.valider(eq, {texte:'Titre ?', bon:'✅ Titre trouvé', faux:'❌ Raté', extra:[
          ...(avecArtiste ? [{id:'artiste', label:`🌟 Titre + artiste (+${b.artiste ?? 50})`, cls:'or', touche:'a', toucheTxt:'A'}] : []),
          {id:'voir', label:'🔎 Voir la réponse', cls:'fantome', touche:'v', toucheTxt:'V'}]});
        if (v === 'voir'){ rep.hidden = false; rep.innerHTML = `<b>${esc(piece.titre)}</b>${piece.artiste ? ` · ${esc(piece.artiste)}` : ''}` }
      } while (v === 'voir');
      if (v === true || v === 'artiste'){
        gagnant = eq;
        const rapide = premier && (b.rapide ?? 50) > 0 && tBuzz <= (b.delai ?? 5);
        gain = ((b.titre ?? 100) + (v === 'artiste' ? b.artiste ?? 50 : 0) + (rapide ? b.rapide ?? 50 : 0)) * fois;
        api.points(eq, gain, {label:piece.titre});
        if (rapide) F.toast(`⚡ Bonus de rapidité : +${(b.rapide ?? 50) * fois}`, 'ok');
        break;
      }
      F.son('faux'); bloques.push(eq); rep.hidden = true;
      if (bloques.length < api.n && !lecteur.fini) lecteur.reprendre();
    }
  } finally {
    if (lecteur) lecteur.stop();
    cancelAnimationFrame(raf);
  }
  /* Révélation */
  api.bloquer([]); api.tour(null);
  if (gagnant != null){ F.son('bon'); api.confettis(40) } else F.son('revele');
  disque.classList.remove('tourne'); disque.classList.add('revele');
  s.querySelector('.bt-titre').innerHTML = `<span class="bt-nom">${esc(piece.titre)}</span>${piece.artiste ? `<span class="bt-artiste">${esc(piece.artiste)}</span>` : ''}${piece.indice ? `<span class="bt-indice">💡 ${esc(piece.indice)}</span>` : ''}`;
  s.querySelector('.bt-reponse').hidden = true;
  const E = gagnant != null ? api.equipes[gagnant] : null;
  api.qui(E ? `✅ Bravo ${E.em} <b>${esc(E.nom)}</b> ! (+${gain})` : 'Personne n\'a trouvé.', gagnant);
  api.aide([['Entrée', num < nbQ ? 'Question suivante' : 'Suite'], ['R', 'Réécouter la vraie version']]);
  const boutons = () => [{id:'ecoute', label:'🔁 Réécouter', cls:'fantome', touche:'r', toucheTxt:'R'}, {id:'suite', label:num < nbQ ? 'Question suivante →' : 'Suite →', cls:'or', primaire:true}];
  let id = await api.actions(boutons());
  try {
    while (id === 'ecoute'){
      if (lecteur) lecteur.stop();
      lecteur = creerLecteur(piece, {duree:Math.max(15, +cfg.duree || 15), instrument:cfg.instrument || 'piano'}); lecteur.jouer();
      id = await api.actions(boutons());
    }
  } finally { if (lecteur) lecteur.stop() }
}

/* ----- Devine en fredonnant ----- */
async function unFredonnement(api, t, num, nbQ, ctx){
  const cfg = api.cfg, b = cfg.bareme || {}, s = api.scene, M = MANCHES.fredonne;
  const eq = t.eq, E = api.equipes[eq];
  const joueurs = E.joueurs && E.joueurs.length ? E.joueurs : [E.nom];
  const joueur = joueurs[(ctx.rot[eq] || 0) % joueurs.length];
  const seul = (E.joueurs || []).length <= 1 && api.n > 1;
  const cats = cfg.cats && cfg.cats.length ? cfg.cats : CATS.map(c => c.v);
  const pool = [...TITRES, ...MELODIES, ...EXTRAITS].filter(x => cats.includes(x.cat || 'perso') && !ctx.vus.includes(x.titre));
  const tirer = () => { const p = pool.filter(x => !ctx.vus.includes(x.titre)); const x = p.length ? F.hasard(p) : F.hasard(TITRES); ctx.vus.push(x.titre); return x };
  let titre = tirer();
  api.tour(eq); api.bloquer([]);
  api.qui(`${E.em} <b>${esc(joueur)}</b> fredonne ${seul ? api.mots().pourAutres : 'pour son équipe'}`, eq);
  /* Téléphones : le titre s'affiche sur le téléphone du joueur (le sien, celui de son équipe ou le téléphone qu'on se passe). */
  let tel = api.tel.pour({eq, joueur, partage:true});
  const nomTel = tel.length ? api.tel.nom(tel) : '';
  const carteTel = petite => ({badges:[NOM_CAT[titre.cat] || '🎵'], em:'🎤', mot:{fr:titre.titre, ta:'', tr:titre.artiste || ''}, petite});
  let autre = true;
  if (tel.length){
    s.innerHTML = `<div class="bt-annonce" style="--c:${E.c}"><div class="bt-manche">${M.em} ${M.nom}</div><div class="bt-joueur">${E.em} ${esc(joueur)}</div><div class="bt-yeux ok">📱 ${esc(joueur)}, prends ${nomTel && nomTel !== joueur ? `le téléphone « ${esc(nomTel)} »` : 'ton téléphone'} : ton titre est dessus !</div><p class="bt-consigne">${esc(M.txt)}</p></div>`;
    api.tel.vue(tel, {type:'message', em:'🎤', titre:`C'est ton tour, ${joueur} !`, texte:'Tu vas lire un titre en secret, puis le fredonner bouche fermée.', boutons:[{id:'voir', label:'👀 Voir mon titre', cls:'or', plein:true}], alerte:true});
    api.aide([['T', 'Montrer le titre sur la télé']]);
    const r0 = await api.course([api.tel.action(tel, ['voir']).then(() => 'voir'), api.actions([{id:'tv', label:'📺 Montrer le titre sur la télé', cls:'fantome', touche:'t', toucheTxt:'T'}])]);
    if (r0 === 'tv'){ api.tel.liberer(tel); tel = [] }
  }
  if (tel.length){
    s.innerHTML = `<div class="bt-annonce"><div class="bt-chut">🤫</div><div class="bt-manche">${esc(joueur)} lit son titre en secret…</div><p class="bt-consigne">Les autres : tendez l'oreille !</p></div>`;
    for (;;){
      api.tel.vue(tel, {type:'carte', titre:'Ton titre (ne le montre pas !)', carte:carteTel(false), texte:'Fredonne bouche fermée, sans paroles !', boutons:[autre && {id:'autre', label:'🔄 Autre titre'}, {id:'go', label:'▶ C\'est parti ! (30 s)', cls:'menthe', plein:true}].filter(Boolean)});
      api.aide([['Entrée', 'Lancer le chrono'], ['T', 'Titre sur la télé']]);
      const r = await api.course([api.tel.action(tel, ['autre', 'go']).then(x => x.id), api.actions([{id:'tv', label:'📺 Titre sur la télé', cls:'fantome', touche:'t', toucheTxt:'T'}, {id:'go', label:'▶ Lancer le chrono (30 s)', cls:'menthe', primaire:true}])]);
      if (r === 'autre'){ autre = false; titre = tirer(); continue }
      if (r === 'tv'){ api.tel.liberer(tel); tel = [] }
      break;
    }
  }
  if (!tel.length){
    s.innerHTML = `<div class="bt-annonce" style="--c:${E.c}"><div class="bt-manche">${M.em} ${M.nom}</div><div class="bt-joueur">${E.em} ${esc(joueur)}</div><div class="bt-yeux">🙈 Les autres joueurs : ne regardez pas l'écran !</div><p class="bt-consigne">${esc(M.txt)}</p></div>`;
    api.aide([['Entrée', 'Voir le titre']]);
    await api.actions([{id:'voir', label:`👀 ${esc(joueur)} : voir le titre`, cls:'or', primaire:true}]);
    for (;;){
      s.innerHTML = `<div class="bt-annonce"><div class="bt-carte"><div class="bt-cat">${esc(NOM_CAT[titre.cat] || '')}</div><div class="bt-nom">${esc(titre.titre)}</div>${titre.artiste ? `<div class="bt-artiste">${esc(titre.artiste)}</div>` : ''}</div><p class="bt-consigne">Mémorisez le titre, puis cachez-le.</p></div>`;
      api.aide([['Entrée', 'Cacher le titre'], ...(autre ? [['A', 'Autre titre']] : [])]);
      const r = await api.actions([autre && {id:'autre', label:'🔄 Autre titre', touche:'a', toucheTxt:'A'}, {id:'cacher', label:'🙈 Cacher le titre', cls:'or', primaire:true}]);
      if (r === 'autre'){ autre = false; titre = tirer(); continue }
      s.innerHTML = `<div class="bt-annonce"><div class="bt-chut">🤫</div><div class="bt-manche">Titre caché</div><p class="bt-consigne">Fredonnez bouche fermée, sans paroles !</p></div>`;
      api.aide([['Entrée', 'Lancer le chrono'], ['M', 'Revoir le titre']]);
      const r2 = await api.actions([{id:'revoir', label:'👁 Revoir le titre', touche:'m', toucheTxt:'M'}, {id:'go', label:'▶ C\'est parti ! (30 s)', cls:'menthe', primaire:true}]);
      if (r2 === 'go') break;
    }
  }
  s.innerHTML = `<div class="bt-annonce"><div class="bt-chut bat">🎤</div><div class="bt-manche">${esc(joueur)} fredonne…</div><p class="bt-consigne">${seul ? (api.individuel ? 'Les autres joueurs devinent.' : 'Les autres équipes devinent.') : 'Son équipe devine.'}</p></div>`;
  api.aide([['O', 'Trouvé !'], ['N', 'Raté']]);
  if (tel.length) api.tel.vue(tel, {type:'carte', carte:carteTel(true), petite:true, chrono:30, texte:'Fredonne ! 🎤', boutons:[{id:'ok', label:'✅ Trouvé !', cls:'menthe', plein:true}, {id:'non', label:'❌ Raté'}]});
  const mt = api.minuteur(30);
  const r = await api.course([api.actions([{id:'ok', label:'✅ Trouvé !', cls:'menthe', touche:'o', toucheTxt:'O', primaire:true}, {id:'non', label:'❌ Raté', touche:'n', toucheTxt:'N'}]), mt.fin.then(() => 'temps'), api.tel.action(tel, ['ok', 'non']).then(x => x.id)]);
  mt.cacher();
  if (tel.length) api.tel.vue(tel, {type:'message', em:r === 'ok' ? '🎉' : '⏳', titre:r === 'ok' ? 'Bravo !' : 'Fin du tour', texte:`Le titre était : ${titre.titre}`});
  let gain = 0;
  if (r === 'ok'){
    gain = b.fredonne ?? 150;
    api.points(eq, gain, {label:titre.titre});
    if (seul){
      const autres = api.equipes.map((e, i) => i).filter(i => i !== eq);
      const d = autres.length === 1 ? autres[0] : await api.choisirEquipe(`${api.mots().quelle} a trouvé ?`, autres);
      if (d != null) api.points(d, gain, {label:titre.titre + ' (deviné)'});
    }
    F.son('bon'); api.confettis(40);
  } else F.son('revele');
  ctx.rot[eq] = (ctx.rot[eq] || 0) + 1;
  s.innerHTML = `<div class="bt-annonce"><div class="bt-carte"><div class="bt-cat">${esc(NOM_CAT[titre.cat] || '')}</div><div class="bt-nom">${esc(titre.titre)}</div>${titre.artiste ? `<div class="bt-artiste">${esc(titre.artiste)}</div>` : ''}</div></div>`;
  api.tour(null);
  api.qui(r === 'ok' ? `✅ Bravo ${E.em} <b>${esc(E.nom)}</b> ! (+${gain})` : r === 'temps' ? '⏰ Temps écoulé !' : 'Pas trouvé…', r === 'ok' ? eq : null);
  api.aide([['Entrée', num < nbQ ? 'Tour suivant' : 'Suite']]);
  await api.actions([{id:'suite', label:num < nbQ ? 'Tour suivant →' : 'Suite →', cls:'or', primaire:true}]);
  api.tel.liberer(tel);
}

/* ----- Déclaration du jeu ----- */
F.jeu({
  id:'blind-test', titre:'Blind Test', sousTitre:'Quelle est cette musique ?', emoji:'🎧', deco:['🎵', '🎤', '💿'],
  degrade:'linear-gradient(135deg,#8e2de2,#4a00e0)', couleurs:['#8e2de2', '#ff5d73', '#ffd447'],
  desc:'Reconnaissez les musiques le plus vite possible : extraits, premières secondes, fredonnement, mélodies transformées et grande finale.',
  boutonsIntro:[
    {label:'💾 Mes extraits audio', action:gererExtraits},
    {label:'ℹ️ D\'où vient la musique ?', action(){
      const f = F.fenetre(`<h2>ℹ️ La musique du Blind Test</h2>
        <p><b>${MELODIES.length} mélodies</b> sont jouées directement par le navigateur, note par note : comptines, chants de Noël, musique classique, hymnes et airs du monde, tous du <b>domaine public</b>. Aucun enregistrement, aucun fichier, rien n'est téléchargé.</p>
        <p><b>Mes extraits</b> : vous pouvez ajouter vos propres fichiers audio. Ils restent sur cet appareil et ne sont jamais publiés ni envoyés.</p>
        <p>La manche « Devine en fredonnant » n'affiche que des <b>titres</b> (années 80, 90, 2000, dessins animés, films…) : aucune musique n'est jouée.</p>
        <p class="dim">Les mélodies ont été transcrites à la main : signalez une note qui sonne faux. Détails : famille/CONTENUS.md.</p>
        <div class="fx-actions"><button class="or" data-primaire>OK</button></div>`);
      f.boite.querySelector('[data-primaire]').onclick = () => f.fermer();
    }},
  ],
  reglages:[
    {id:'source', label:'Musiques utilisées', type:'choix', def:'auto', options:[{v:'auto', label:'🎵 Mélodies du jeu + mes extraits'}, {v:'melodies', label:'🎹 Mélodies du jeu seulement'}, {v:'extraits', label:'💾 Mes extraits seulement'}]},
    {id:'cats', label:'Catégories', aide:'Mélodies du jeu : comptines à airs du monde. Les autres catégories servent à vos extraits et aux titres à fredonner.', type:'multi', def:CATS.map(c => c.v), options:CATS},
    {id:'manches', label:'Manches jouées', aide:'Dans cet ordre.', type:'multi', def:ORDRE.slice(), options:ORDRE.map(m => ({v:m, label:MANCHES[m].em + ' ' + MANCHES[m].nom}))},
    {id:'questions', label:'Extraits par manche', type:'choix', def:4, options:[3, 4, 5, 6].map(v => ({v, label:String(v)}))},
    {id:'duree', label:'Durée d\'un extrait', type:'choix', def:15, options:[10, 15, 20, 30].map(v => ({v, label:v + ' s'}))},
    {id:'instrument', label:'Son des mélodies du jeu', type:'choix', def:'piano', options:[{v:'piano', label:'🎹 Piano'}, {v:'boite', label:'🎐 Boîte à musique'}, {v:'flute', label:'🪈 Flûte'}, {v:'8bit', label:'👾 Jeu vidéo'}]},
    {id:'bareme', label:'Barème (points)', type:'bareme', lignes:[
      {id:'titre', label:'Titre trouvé', def:100}, {id:'artiste', label:'Bonus artiste', def:50}, {id:'rapide', label:'Bonus de rapidité', def:50}, {id:'delai', label:'… si buzz en moins de (secondes)', def:5}, {id:'fredonne', label:'Fredonnement trouvé', def:150}]},
  ],
  verifierReglages(cfg){
    if (!(cfg.manches || []).length) return 'Choisissez au moins une manche.';
    const ecoute = (cfg.manches || []).some(m => m !== 'fredonne');
    if (ecoute && !catalogue(cfg).length) return cfg.source === 'extraits' ? 'Aucun extrait dans ces catégories : ajoutez vos fichiers avec « 💾 Mes extraits audio » (écran d\'accueil du jeu).' : 'Aucune musique dans ces catégories.';
    return '';
  },
  presentation(cfg, S){
    const b = cfg.bareme || {}, n = +cfg.questions || 4, nb = catalogue(cfg).length, solo = F.etat.mode === 'solo';
    const manches = ORDRE.filter(m => (cfg.manches || ORDRE).includes(m));
    return {
      regles:[
        solo ? 'Tous les joueurs écoutent <b>en même temps</b>. Le premier qui <b>buzze</b> (Espace, ou touches 1 à 9) arrête la musique et répond à voix haute.' : 'Toutes les équipes écoutent <b>en même temps</b>. La première qui <b>buzze</b> (Espace, ou touches 1 à 4) arrête la musique et répond à voix haute.',
        `L'organisateur valide : <b>titre</b> (O), <b>titre + artiste</b> (A) ou <b>raté</b> (N). Raté : ${solo ? 'le joueur est bloqué' : 'l\'équipe est bloquée'}, la musique reprend pour les autres.`,
        ...(F.tel && F.tel.actif() ? [`📱 <b>Avec un téléphone</b> : le buzzer est sur le téléphone.${manches.includes('fredonne') ? ' Pour « Devine en fredonnant », le titre s\'affiche sur le téléphone de celui qui fredonne, jamais sur la télé.' : ''}`] : []),
        `Fin de l'extrait : encore 10 secondes pour buzzer. ${nb} musique${nb > 1 ? 's' : ''} disponible${nb > 1 ? 's' : ''} avec ces réglages.`,
        'Avant de commencer : appuyez sur <b>🎵 Test sonore</b> et réglez le volume de la télévision.',
      ],
      manches:manches.map(m => `${MANCHES[m].em} ${MANCHES[m].nom} : ${MANCHES[m].txt}${m === 'fredonne' ? '' : ` (${m === 'finale' ? Math.max(2, Math.ceil(n / 2)) : n} extraits)`}`),
      points:[['Titre trouvé', (b.titre ?? 100) + ' pts'], ['Artiste en plus', '+' + (b.artiste ?? 50) + ' pts'], [`Buzz en moins de ${b.delai ?? 5} s`, '+' + (b.rapide ?? 50) + ' pts'], ['Fredonnement trouvé', (b.fredonne ?? 150) + ' pts'], ['Grande finale', 'points doublés']],
      commandes:[['L', 'Lecture / pause de la musique'], ['R', 'Réécouter'], ['O / A / N', 'Titre / titre + artiste / raté'], ['V', 'Voir la réponse'], ['S', 'Personne ne trouve']],
      testSon(){
        const p = MELODIES.find(m => /joie/i.test(m.titre)) || MELODIES[0];
        if (!p) return;
        if (lecteur) lecteur.stop();
        lecteur = creerLecteur(p, {duree:5, instrument:cfg.instrument || 'piano'}); lecteur.jouer();
        if (F.musique){ F.musique.suspendre('test'); setTimeout(() => F.musique.reprendre('test'), 5800) }
        F.toast('🎵 Vous devez entendre l\'« Hymne à la joie ». Réglez le volume de la télévision. Pas de son ? Bouton 🔊 en haut.', 'ok', 6000);
      },
    };
  },
  bilan(){ return [`${MELODIES.length} mélodies du jeu${EXTRAITS.length ? ` et ${EXTRAITS.length} extraits personnels` : ''}`] },
  async demarrer(api, etat){
    /* La musique d'ambiance se tait pendant la partie : on écoute les extraits et les fredonnements. Elle revient au podium. */
    if (F.musique) F.musique.suspendre('blind-test');
    await chargerExtraits();
    api.surPause(() => { if (lecteur && lecteur.enCours){ lecteur.pause(); lecteur.__pause = true } });
    api.surReprise(() => { if (lecteur && lecteur.__pause){ lecteur.__pause = false; lecteur.reprendre() } });
    const plan = etat && etat.plan || programme(api.cfg, api.n);
    if (!plan.length){ F.toast('Aucune musique disponible avec ces réglages.', 'err'); return }
    const ctx = {rot:etat && etat.rot || api.equipes.map(() => 0), vus:etat && etat.vus || []};
    const i0 = etat ? etat.i : 0;
    try {
      for (let i = i0; i < plan.length; i++){
        const t = plan[i], M = MANCHES[t.m];
        if (!plan[i - 1] || plan[i - 1].m !== t.m){
          const k = ORDRE.filter(m => plan.some(x => x.m === m)).indexOf(t.m) + 1;
          await api.banniere({em:M.em, titre:`Manche ${k} : ${M.nom}`, texte:esc(M.txt), duree:4000});
        }
        const nb = plan.filter(x => x.m === t.m).length, k = plan.slice(0, i).filter(x => x.m === t.m).length + 1;
        api.sauver({plan, i, rot:ctx.rot, vus:ctx.vus.slice(-150)});
        api.resume(`${M.nom}, ${t.m === 'fredonne' ? 'tour' : 'extrait'} ${k} sur ${nb}`);
        api.etape(`${M.em} ${M.nom} · ${k} / ${nb}`);
        if (t.m === 'fredonne') await unFredonnement(api, t, i + 1, plan.length, ctx);
        else await uneEcoute(api, t, i + 1, plan.length);
      }
    } finally { if (lecteur){ lecteur.stop(); lecteur = null } if (F.musique) F.musique.reprendre('blind-test') }
  },
});
F.__blindTest = {MELODIES, TITRES, partition, creerLecteur, catalogue, extraits:() => EXTRAITS};
})();

/* =====================================================================
   MANETTE — le téléphone d'un joueur, d'une équipe, ou un téléphone
   qu'on se passe, pour les 5 jeux de la Page 2 « Jeux en famille ».
   On arrive ici en scannant le QR code de la télé (adresse ?c=CODE#k=…).
   - La télé décide de tout (scores, tours, buzzer) : ce téléphone ne fait
     qu'afficher ce qu'elle envoie et lui transmettre les appuis.
   - Liaison chiffrée de bout en bout avec la télé : ../commun/canal.js.
   - On choisit « qui tient ce téléphone » une fois ; le choix est gardé
     12 h sur l'appareil et suit la télé d'un jeu à l'autre.
   ===================================================================== */
(function(){
'use strict';
const SUJET = 'famillejeu/v1/';
const params = new URLSearchParams(location.search);
const TEST_BROKER = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && (params.get('broker') || '').split(',').every(u => /^wss?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/[\w\/-]*)?$/.test(u)) ? params.get('broker') || '' : '';
const RELAIS = TEST_BROKER ? TEST_BROKER.split(',') : ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt'];
const ICE = [{urls:['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478']}];
const $app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);
const store = {get(k){ try { return localStorage.getItem(k) } catch(e){ return null } }, set(k, v){ try { localStorage.setItem(k, v) } catch(e){} }, del(k){ try { localStorage.removeItem(k) } catch(e){} }};
const lire = (k, d) => { try { return JSON.parse(store.get(k)) ?? d } catch(e){ return d } };
const vibre = ms => { try { navigator.vibrate && navigator.vibrate(ms) } catch(e){} };
const memeNom = (a, b) => String(a || '').toLowerCase() === String(b || '').toLowerCase();

/* ---------- Code de la partie ---------- */
const code = (params.get('c') || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
if (!/^[A-Z]{4}$/.test(code)){ ecranCode(); return }
if (typeof mqtt === 'undefined'){ $app.innerHTML = `<div class="m-corps"><div class="m-gros">📡</div><p class="m-titre">Impossible de charger la manette.</p><p class="m-texte">Vérifiez Internet puis rechargez la page.</p><button class="or" onclick="location.reload()">↻ Recharger</button></div>`; return }
if (!(window.Canal && Canal.disponible)){ $app.innerHTML = `<div class="m-corps"><div class="m-gros">🔒</div><p class="m-titre">Navigateur trop ancien</p><p class="m-texte">Ce navigateur ne permet pas la connexion chiffrée. Mettez-le à jour (ou essayez Chrome, Safari ou Firefox récents).</p></div>`; return }

/* Identité de ce téléphone : un identifiant tiré au hasard, et « qui le tient » (gardé 12 h). */
const CLE = 'famille-manette';
let mem = lire(CLE, {});
if (!mem.id || !/^[\w-]{8,40}$/.test(mem.id)) mem = {id:'m' + Array.from(crypto.getRandomValues(new Uint8Array(9)), b => b.toString(36).padStart(2, '0')).join('').slice(0, 14)};
if (mem.code !== code || Date.now() - (mem.t || 0) > 12 * 3600e3){ mem.qui = null; mem.code = code }
mem.t = Date.now();
const garder = () => store.set(CLE, JSON.stringify(mem));
garder();

let E = null;            // dernier état public de la télé
let toi = null;          // ce que la télé sait de ce téléphone
let vue = null;          // vue privée envoyée par la télé (mot secret, réponses…)
let ouvert = false, dernier = 0, perdu = false, depart = false, choixForce = false, attenteBuzz = 0;
let canal = null;

function envoyer(d){ return canal && canal.envoyer(d) }
function rejoindre(){ envoyer({t:'join', id:mem.id, qui:mem.qui || null, v:1}) }
canal = Canal.client({sujet:SUJET, code, relais:RELAIS, stock:store, f:mem.id}, recu, () => { ouvert = true; dernier = Date.now(); perdu = false; depart = false; rejoindre(); rendre() });
setInterval(() => {
  if (canal.up()) envoyer({t:'ping'});
  const muet = Date.now() - dernier > 12000;
  if (muet !== perdu){ perdu = muet; rendre() }
}, 4000);
addEventListener('pagehide', () => { envoyer({t:'bye'}); arreterCam(true) });
setTimeout(() => { if (!ouvert) rendre() }, 6000);

/* Garder l'écran allumé pendant la partie. */
let verrou = null;
async function garderEcran(){ try { if ('wakeLock' in navigator && document.visibilityState === 'visible' && !verrou){ verrou = await navigator.wakeLock.request('screen'); verrou.addEventListener('release', () => verrou = null) } } catch(e){} }
document.addEventListener('visibilitychange', garderEcran);
addEventListener('pointerdown', garderEcran, {once:true});

/* ---------- Messages de la télé ---------- */
function recu(d){
  dernier = Date.now();
  if (perdu){ perdu = false; rendre() }
  if (!d || typeof d !== 'object') return;
  switch (d.t){
    case 'pong': return;
    case 'qui?': return rejoindre();
    case 'depart': depart = true; vue = null; arreterCam(true); return rendre(true);
    case 'etat': {
      const avant = E; E = d; depart = false;
      if (avant && avant.buzz && d.buzz && d.buzz.q != null && avant.buzz.q == null){ const moi = monEq(); if (d.buzz.q === moi){ vibre([60, 40, 120]); flash() } }
      return rendre();
    }
    case 'toi': toi = d; if (d.qui && d.qui.ok){ mem.qui = {type:d.qui.type, nom:d.qui.nom, eq:d.qui.eq}; garder() } return rendre(true);
    case 'oublie': mem.qui = null; toi = null; vue = null; garder(); arreterCam(true); info('L\'organisateur a retiré ce téléphone. Choisis qui le tient.'); return rendre();
    case 'vue': {
      const v = d.v && typeof d.v === 'object' ? d.v : null;
      if (!v || !v.camera) arreterCam(true);
      const neuve = v && (!vue || v.k !== vue.k);
      if (neuve && v.alerte) vibre(120);
      if (neuve && v.chrono) chronoFin = Date.now() + v.chrono * 1000;      // le chrono part à l'arrivée de la vue, pas à chaque affichage
      vue = v; return rendre();
    }
    case 'buzz-non': clearTimeout(attenteBuzz); info('Trop tard ou pas encore !'); vibre(30); return rendre();
    case 'info': return info(String(d.m || '').slice(0, 140));
    case 'rtc': return rtc(d);
  }
}

/* ---------- Qui suis-je dans la partie ? ---------- */
function monEq(){
  if (!E || !toi || !toi.qui || !toi.qui.ok || !E.equipes) return -1;
  const q = toi.qui;
  if (q.type === 'equipe') return E.mode === 'equipes' && q.eq < E.equipes.length ? q.eq : -1;
  if (q.type === 'joueur') return E.equipes.findIndex(e => (e.j || []).some(j => memeNom(j, q.nom)));
  return -1;
}
function moi(){
  const q = toi && toi.qui, eq = monEq(), e = E && E.equipes && eq >= 0 ? E.equipes[eq] : null;
  if (!q) return {nom:'?', em:'📱', c:'#fff'};
  if (q.type === 'partage') return {nom:'Téléphone partagé', em:'🔄', c:'#b892ff'};
  if (q.type === 'equipe') return {nom:e ? e.nom : 'Équipe ' + (q.eq + 1), em:e ? e.em : '👥', c:e ? e.c : '#fff', eq};
  return {nom:q.nom, em:e ? e.em : '🙂', c:e ? e.c : '#fff', eq, equipe:e && !e.solo ? e.nom : ''};
}

/* ---------- Affichage ---------- */
let chronoT = 0, chronoFin = 0, vueRendue = 0;
/* force : tout redessiner. Sinon, pendant une vue privée déjà affichée (mot secret, ardoise, réponses),
   un simple nouvel état de la télé ne met à jour que le bandeau : le trait en cours, le chrono,
   l'aperçu caméra et les boutons déjà touchés ne sont pas interrompus. */
function rendre(force){
  if (!force && vue && vueRendue === vue.k && ouvert && E && toi && toi.qui && toi.qui.ok && !choixForce && $app.querySelector('.m-haut')){
    const m = moi(), eq = m.eq ?? -1;
    $app.querySelector('.m-haut').outerHTML = bandeau(m, eq);
    $app.querySelectorAll('.m-voile').forEach(x => x.remove());
    if (perdu || depart) $app.insertAdjacentHTML('beforeend', voile());
    return;
  }
  clearInterval(chronoT);
  vueRendue = 0;
  if (!ouvert){ $app.innerHTML = `<div class="m-corps"><div class="m-gros">📡</div><p class="m-titre">Connexion à la télé…</p><p class="m-texte">Code de la partie : <b>${code}</b>. Gardez la page du jeu ouverte sur la télé.</p></div>`; return }
  if (!E){ $app.innerHTML = `<div class="m-corps"><div class="m-gros">⏳</div><p class="m-titre">Connecté ! En attente de la télé…</p></div>`; return }
  document.documentElement.style.setProperty('--jeu', E.jeu.g || '');
  if (!toi || !toi.qui || !toi.qui.ok || choixForce) return ecranQui();
  const m = moi(), eq = m.eq ?? -1;
  $app.innerHTML = bandeau(m, eq) + `<main class="m-corps">${corps(m, eq)}</main>` + (perdu || depart ? voile() : '');
  if (vue) vueRendue = vue.k;
  brancher();
}
function bandeau(m, eq){
  const pts = E.scores && eq >= 0 && E.scores[eq] != null ? E.scores[eq] : null;
  return `<header class="m-haut" style="--c:${m.c}"><div class="moi"><span class="em">${m.em}</span><span>${esc(m.nom)}</span></div>
    <div class="jeu">${esc(E.jeu.em)} ${esc(E.jeu.titre)}${m.equipe ? ' · ' + esc(m.equipe) : ''}</div>${pts != null ? `<span class="pts">${pts}</span>` : ''}
    <button class="fantome" data-a="changer" title="Changer qui tient ce téléphone">✏️</button></header>`;
}
function voile(){
  return `<div class="m-voile"><div><div class="m-gros">🔄</div><p class="m-titre" style="margin-top:12px">${depart ? 'La télé change de jeu…' : 'Connexion avec la télé perdue…'}</p><p class="m-texte">Restez sur cette page : le téléphone se reconnecte tout seul dès que la télé ouvre le jeu suivant.</p></div></div>`;
}
function corps(m, eq){
  if (vue) return rendreVue(vue);
  if (E.pause) return `<div class="m-attente"><div class="m-gros">⏸</div><p class="m-titre">Pause</p><p class="m-texte">La partie reprend bientôt sur la télé.</p></div>`;
  if (E.ecran === 'fin' && E.fin) return rendreFin(eq);
  if (E.ecran === 'jeu'){
    const b = E.buzz;
    if (toi.qui.type === 'partage') return `<div class="m-attente"><div class="m-gros">🔄</div><p class="m-titre">Téléphone partagé</p><p class="m-texte">Quand c'est son tour, la télé dit à qui passer ce téléphone. Gardez-le à portée de main !</p></div>${miniScores(eq)}`;
    if (eq < 0) return `<div class="m-attente"><div class="m-gros">👀</div><p class="m-titre">Tu regardes la partie</p><p class="m-texte">Tu n'es pas dans cette partie. Tu pourras être ajouté à la prochaine.</p></div>${miniScores(eq)}`;
    if (b && b.o && b.e.includes(eq)) return `<button class="m-buzzer" data-a="buzz" aria-label="Buzzer">BUZZ !</button><p class="m-texte">Appuie dès que tu as la réponse !</p>`;
    if (b && b.q != null){
      const e = E.equipes[b.q] || {};
      if (b.q === eq) return `<div class="m-attente"><div class="m-gros">🎉</div><p class="m-titre">${b.f === mem.id || toi.qui.type === 'equipe' ? 'Tu as buzzé en premier !' : 'Ton équipe a la main !'}</p><p class="m-texte">Réponds à voix haute… la télé valide.</p></div>`;
      return `<div class="m-attente"><div class="m-gros">🔔</div><p class="m-titre">${esc(e.em || '')} ${esc(e.nom || '')} a buzzé</p><p class="m-texte">Attends la suite…</p></div>${b.o ? '' : `<button class="m-buzzer" disabled>…</button>`}`;
    }
    if (b && b.o) return `<button class="m-buzzer" disabled>🔒</button><p class="m-texte">Ce n'est pas ${E.mode === 'solo' ? 'ton' : 'le tour de ton équipe'} pour cette fois.</p>`;
    if (E.tour === eq) return `<div class="m-attente"><div class="m-gros">🎯</div><p class="m-titre">${E.mode === 'solo' ? 'À toi de jouer !' : 'À ton équipe de jouer !'}</p><p class="m-texte">Regarde la télé.</p></div>${miniScores(eq)}`;
    return `<div class="m-attente"><div class="m-gros">👀</div><p class="m-titre">Regarde la télé !</p><p class="m-texte">Le buzzer s'allumera ici au bon moment.</p></div>${miniScores(eq)}`;
  }
  const eqs = E.equipes && eq >= 0 && E.mode === 'equipes' ? `<p class="m-texte">Ton équipe : <b style="color:${esc(m.c)}">${esc(E.equipes[eq].em)} ${esc(E.equipes[eq].nom)}</b></p>` : '';
  return `<div class="m-attente"><div class="m-gros">${esc(E.jeu.em)}</div><p class="m-titre">${esc(E.jeu.titre)}</p><p class="m-texte">L'organisateur prépare la partie sur la télé…</p>${eqs}</div>`;
}
function miniScores(eq){
  if (!E.scores || !E.scores.length || E.equipes.length < 2) return '';
  const l = E.equipes.map((e, i) => ({...e, i, s:E.scores[i]})).sort((a, b) => b.s - a.s).slice(0, 8);
  return `<div class="m-scores">${l.map(e => `<div class="${e.i === eq ? 'moi' : ''}" style="--c:${esc(e.c)}"><span>${esc(e.em)} ${esc(e.nom)}</span><b>${e.s}</b></div>`).join('')}</div>`;
}
function rendreFin(eq){
  const l = E.fin.map(r => ({...r, e:E.equipes[r.i] || {}}));
  const mien = l.find(r => r.i === eq);
  const titre = !mien ? '🏁 Partie terminée' : mien.rang === 1 ? '🏆 Victoire !' : mien.rang === 2 ? '🥈 Deuxième place !' : mien.rang === 3 ? '🥉 Troisième place !' : `${mien.rang}e place`;
  if (mien && mien.rang === 1) vibre([80, 60, 80, 60, 200]);
  return `<div class="m-attente"><div class="m-gros">${mien && mien.rang === 1 ? '🏆' : '🎉'}</div><p class="m-titre">${titre}</p></div>
    <div class="m-scores">${l.slice(0, 10).map(r => `<div class="${r.i === eq ? 'moi' : ''}" style="--c:${esc(r.e.c)}"><b>${r.rang}${r.rang === 1 ? 'er' : 'e'}</b><span>${esc(r.e.em)} ${esc(r.e.nom)}</span><b>${r.s}</b></div>`).join('')}</div>`;
}
const bi = (o, cls = '') => !o ? '' : `<div class="fr ${cls}">${esc(o.fr)}</div>${o.ta ? `<div class="ta" lang="ta">${esc(o.ta)}</div>` : ''}${o.tr ? `<div class="tr">${esc(o.tr)}</div>` : ''}`;
function boutons(v){
  const l = (v.boutons || []).slice(0, 6);
  const cam = v.camera && toi && toi.video && navigator.mediaDevices && window.RTCPeerConnection;
  return `${l.length ? `<div class="m-boutons">${l.map(b => `<button class="${esc(b.cls || 'fantome')} ${b.plein ? 'plein' : ''}" data-act="${esc(b.id)}">${esc(b.label)}</button>`).join('')}</div>` : ''}
    ${cam ? `<div class="m-cam">${cameraActive ? `<video id="mApercu" autoplay playsinline muted class="${face === 'environment' ? 'dos' : ''}"></video><div class="m-boutons"><button class="fantome" data-a="face">🔄 Caméra</button><button class="fantome" data-a="camera">⏹ Arrêter la vidéo</button></div>` : `<button class="ciel" data-a="camera">📹 Me filmer pour la télé</button><span class="m-texte" style="font-size:var(--t-s)">Pose le téléphone face à toi, puis mime !</span>`}</div>` : ''}`;
}
function rendreVue(v){
  const chrono = v.chrono ? `<div class="m-chrono" id="mChrono">${Math.max(0, Math.ceil((chronoFin - Date.now()) / 1000))}</div>` : '';
  if (v.type === 'choix'){
    return `${v.titre ? `<p class="m-titre">${esc(v.titre)}</p>` : ''}${v.texte ? `<p class="m-texte">${esc(v.texte)}</p>` : ''}${chrono}
      <div class="m-choix ${v.options.length > 4 || v.une ? 'une' : ''}">${v.options.slice(0, 6).map(o => `<button data-act="${esc(o.id)}"><span class="l">${esc(o.l)}</span>${o.t ? `<span>${esc(o.t)}</span>` : ''}${o.ta ? `<span class="ta" lang="ta">${esc(o.ta)}</span>` : ''}</button>`).join('')}</div>`;
  }
  if (v.type === 'carte'){
    const c = v.carte || {};
    return `${v.titre ? `<p class="m-titre">${esc(v.titre)}</p>` : ''}${chrono}
      <div class="m-carte ${v.petite ? 'petite' : ''}">${c.badges ? `<div class="rangee centre">${c.badges.map(b => `<span class="pastille">${esc(b)}</span>`).join('')}</div>` : ''}
        ${c.em ? `<div class="picto">${esc(c.em)}</div>` : ''}${bi(c.mot)}
        ${c.interdits && c.interdits.length ? `<div class="m-interdits"><b>🚫 Mots interdits</b><ul>${c.interdits.map(i => `<li><s>${esc(i.fr)}</s>${i.ta ? `<small lang="ta">${esc(i.ta)}</small>` : ''}</li>`).join('')}</ul></div>` : ''}
        ${c.defi ? `<div class="m-defi">${esc(c.defi.em)} Défi : ${esc(c.defi.fr)}${c.defi.ta ? `<div style="font-size:.8em;font-weight:600" lang="ta">${esc(c.defi.ta)}</div>` : ''}</div>` : ''}
      </div>${v.texte ? `<p class="m-texte">${esc(v.texte)}</p>` : ''}${boutons(v)}`;
  }
  if (v.type === 'dessin'){
    const c = v.carte || {};
    return `<div class="rangee centre" style="gap:10px"><span class="m-titre" style="font-size:var(--t-m)">🎨 Dessine : <b>${esc(c.mot ? c.mot.fr : '')}</b></span>${chrono}</div>
      <div class="m-ardoise"><div class="m-toile"><canvas></canvas></div><div class="m-outils">${COULEURS.map((k, i) => `<button class="pastel ${i === ard.c ? 'on' : ''}" data-c="${i}" style="--c:${k}" aria-label="Couleur"></button>`).join('')}
        ${TAILLES.map((t, i) => `<button class="taille ${i === ard.t ? 'on' : ''}" data-t="${i}" aria-label="Épaisseur ${i + 1}"><i style="--d:${6 + i * 6}px"></i></button>`).join('')}
        <button data-o="gomme" class="${ard.g ? 'on' : ''}" title="Gomme">🧽</button><button data-o="annuler" title="Annuler">↩️</button><button data-o="effacer" title="Tout effacer">🗑️</button></div></div>${boutons(v)}`;
  }
  // 'message' : titre, texte, boutons
  return `${v.em ? `<div class="m-gros">${esc(v.em)}</div>` : ''}${v.titre ? `<p class="m-titre">${esc(v.titre)}</p>` : ''}${v.texte ? `<p class="m-texte">${esc(v.texte)}</p>` : ''}${chrono}${boutons(v)}`;
}
function brancher(){
  $app.onclick = e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    const a = b.dataset.a, act = b.dataset.act;
    if (a === 'changer'){ choixForce = true; return rendre(true) }
    if (a === 'buzz'){ b.classList.add('appui'); vibre(60); envoyer({t:'buzz'}); b.disabled = true; b.textContent = '⏳'; clearTimeout(attenteBuzz); attenteBuzz = setTimeout(rendre, 2500); return }
    if (a === 'camera') return filmer();
    if (a === 'face'){ face = face === 'user' ? 'environment' : 'user'; arreterCam(true); return filmer() }
    if (act && vue){ vibre(25); envoyer({t:'action', id:act, k:vue.k}); $app.querySelectorAll('[data-act]').forEach(x => x.disabled = true); return }
  };
  if (vue && vue.chrono){
    const el = document.getElementById('mChrono');
    const maj = () => { const s = Math.max(0, Math.ceil((chronoFin - Date.now()) / 1000)); if (el){ el.textContent = s; el.classList.toggle('urgent', s <= 5) } if (!s) clearInterval(chronoT) };
    maj(); chronoT = setInterval(maj, 250);
  }
  if (vue && vue.type === 'dessin') ardoise();
  if (cameraActive && flux){ const v = document.getElementById('mApercu'); if (v){ v.srcObject = flux; v.play().catch(() => {}) } }
}
let infoT = 0;
function info(m){
  document.querySelectorAll('.m-info').forEach(x => x.remove());
  const d = document.createElement('div'); d.className = 'm-info'; d.textContent = m; document.body.append(d);
  clearTimeout(infoT); infoT = setTimeout(() => d.remove(), 3200);
}
function flash(){ const d = document.createElement('div'); d.className = 'm-flash'; d.style.setProperty('--c', moi().c); document.body.append(d); setTimeout(() => d.remove(), 700) }

/* ---------- Écran « Qui tient ce téléphone ? » ---------- */
function ecranQui(){
  const noms = (E.joueurs || []), pris = new Set((E.avecTel || []).map(n => n.toLowerCase()));
  const peutAjouter = !toi || toi.peutAjouter !== false;
  const equipes = E.mode === 'equipes' && E.equipes && E.equipes.length && !E.equipes.some(e => e.solo) ? E.equipes : [];
  const pasDansPartie = toi && toi.qui && !toi.qui.ok && toi.qui.type === 'joueur';
  $app.innerHTML = `<main class="m-corps">
    <div class="m-gros">${esc(E.jeu.em)}</div>
    <p class="m-titre">Qui tient ce téléphone ?</p>
    ${pasDansPartie ? `<p class="m-texte">« ${esc(toi.qui.nom)} » n'est pas dans la liste des joueurs de cette partie.</p>` : ''}
    ${noms.length ? `<div class="m-noms">${noms.map(n => `<button data-nom="${esc(n)}" class="${pris.has(n.toLowerCase()) ? 'pris' : ''}">${pris.has(n.toLowerCase()) ? '📱 ' : ''}${esc(n)}</button>`).join('')}</div>` : '<p class="m-texte">Aucun joueur pour l\'instant : ajoute ton prénom !</p>'}
    ${peutAjouter ? `<form class="m-ajout" id="mAjout" autocomplete="off"><input id="mNom" maxlength="18" placeholder="Mon prénom" aria-label="Mon prénom" enterkeyhint="done"><button class="menthe" type="submit">➕ M'ajouter</button></form>`
      : '<p class="m-texte" style="font-size:var(--t-s)">La partie a commencé : choisis ton nom dans la liste (pour être ajouté, attends la prochaine partie).</p>'}
    ${equipes.length ? `<div class="m-sep">ou un téléphone pour toute l'équipe</div><div class="m-noms">${equipes.map((e, i) => `<button class="eq" style="--c:${esc(e.c)}" data-eq="${i}">👥 ${esc(e.em)} ${esc(e.nom)}</button>`).join('')}</div>` : ''}
    <div class="m-sep">ou</div>
    <div class="m-col"><button class="lilas" data-partage="1">🔄 Téléphone qu'on se passe<small style="display:block;font-size:.7em;font-weight:600">(pour afficher le mot secret de celui qui joue)</small></button>
      ${choixForce && toi && toi.qui && toi.qui.ok ? '<button class="fantome" data-annuler="1">← Garder mon choix</button>' : ''}</div>
  </main>${perdu || depart ? voile() : ''}`;
  const choisir = qui => { mem.qui = qui; garder(); choixForce = false; vue = null; envoyer({t:'qui', qui}); vibre(30); $app.innerHTML = `<div class="m-corps"><div class="m-gros">⏳</div><p class="m-titre">Un instant…</p></div>` };
  $app.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.nom) return choisir({type:'joueur', nom:b.dataset.nom});
    if (b.dataset.eq) return choisir({type:'equipe', eq:+b.dataset.eq});
    if (b.dataset.partage) return choisir({type:'partage'});
    if (b.dataset.annuler){ choixForce = false; return rendre(true) }
  };
  const f = document.getElementById('mAjout');
  if (f) f.onsubmit = e => { e.preventDefault(); const n = document.getElementById('mNom').value.replace(/\s+/g, ' ').trim().slice(0, 18); if (n) choisir({type:'joueur', nom:n, ajout:true}) };
}

/* ---------- Ardoise : on dessine ici, le dessin apparaît en direct sur la télé ---------- */
const COULEURS = ['#1d1d35', '#ff3b5c', '#ff9f1c', '#ffd447', '#2ecc71', '#3fb6ff', '#9b5de5', '#8d5524'];
const TAILLES = [.005, .011, .022];
const ard = {c:0, t:1, g:false, traits:[]};
let envoiT = 0, attente = [];
function ardoise(){
  const cv = $app.querySelector('.m-toile canvas'); if (!cv) return;
  const cx = cv.getContext('2d');
  const dim = () => { const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr); redessine() };
  const trace = (t, depuis = 0) => {
    const W = cv.width, H = cv.height, p = t.p;
    cx.strokeStyle = cx.fillStyle = t.g ? '#fff' : t.c; cx.lineWidth = t.e * W * (t.g ? 2.2 : 1); cx.lineCap = 'round'; cx.lineJoin = 'round';
    if (p.length === 1){ cx.beginPath(); cx.arc(p[0][0] * W, p[0][1] * H, cx.lineWidth / 2, 0, 7); cx.fill(); return }
    cx.beginPath(); cx.moveTo(p[Math.max(0, depuis - 1)][0] * W, p[Math.max(0, depuis - 1)][1] * H);
    for (let k = Math.max(1, depuis); k < p.length; k++) cx.lineTo(p[k][0] * W, p[k][1] * H);
    cx.stroke();
  };
  const redessine = () => { cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height); ard.traits.forEach(t => trace(t)) };
  const pos = e => { const r = cv.getBoundingClientRect(); return [+((e.clientX - r.left) / r.width).toFixed(3), +((e.clientY - r.top) / r.height).toFixed(3)] };
  const vider = () => { if (attente.length){ envoyer({t:'trait', a:'s', p:attente}); attente = [] } };
  let cour = null;
  cv.onpointerdown = e => {
    e.preventDefault(); try { cv.setPointerCapture(e.pointerId) } catch(x){}
    vider();
    cour = {c:COULEURS[ard.c], e:TAILLES[ard.t], g:ard.g, p:[pos(e)]}; ard.traits.push(cour); trace(cour);
    envoyer({t:'trait', a:'d', p:cour.p.slice(), c:cour.c, e:cour.e, g:cour.g});
  };
  cv.onpointermove = e => {
    if (!cour) return;
    const n = cour.p.length, q = pos(e); cour.p.push(q); trace(cour, n); attente.push(q);
    if (!envoiT) envoiT = setTimeout(() => { envoiT = 0; vider() }, 70);
  };
  cv.onpointerup = cv.onpointercancel = () => { cour = null; vider() };
  $app.querySelector('.m-outils').onclick = e => {
    const b = e.target.closest('button'); if (!b) return; e.stopPropagation();
    if (b.dataset.c){ ard.c = +b.dataset.c; ard.g = false }
    else if (b.dataset.t) ard.t = +b.dataset.t;
    else if (b.dataset.o === 'gomme') ard.g = !ard.g;
    else if (b.dataset.o === 'annuler'){ ard.traits.pop(); envoyer({t:'trait', a:'u'}); redessine() }
    else if (b.dataset.o === 'effacer'){ ard.traits = []; envoyer({t:'trait', a:'x'}); redessine() }
    $app.querySelectorAll('.m-outils [data-c]').forEach(x => x.classList.toggle('on', !ard.g && +x.dataset.c === ard.c));
    $app.querySelectorAll('.m-outils [data-t]').forEach(x => x.classList.toggle('on', +x.dataset.t === ard.t));
    $app.querySelector('.m-outils [data-o=gomme]').classList.toggle('on', ard.g);
  };
  if (vue && ard.k !== vue.cle){ ard.k = vue.cle; ard.traits = [] }       // nouveau dessin : ardoise vide
  requestAnimationFrame(dim);
}

/* ---------- Vidéo : ce téléphone filme, la télé affiche (WebRTC, de pair à pair) ---------- */
let cameraActive = false, flux = null, pc = null, rtcK = '', face = 'user', iceAttente = [];
async function filmer(){
  if (cameraActive){ arreterCam(); return rendre(true) }
  try { flux = await navigator.mediaDevices.getUserMedia({video:{facingMode:face, width:{ideal:640}, height:{ideal:480}, frameRate:{ideal:24, max:30}}, audio:false}) }
  catch(e){ info('Caméra refusée ou indisponible sur ce téléphone.'); return }
  rtcK = Math.random().toString(36).slice(2, 10); iceAttente = [];
  pc = new RTCPeerConnection({iceServers:ICE});
  flux.getTracks().forEach(t => pc.addTrack(t, flux));
  const k = rtcK;
  pc.onicecandidate = e => { if (e.candidate && k === rtcK) envoyer({t:'rtc', type:'ice', k, c:e.candidate.toJSON()}) };
  pc.onconnectionstatechange = () => { if (pc && pc.connectionState === 'failed'){ info('La vidéo ne passe pas : mets le téléphone sur le même Wi-Fi que la télé.'); arreterCam(); rendre(true) } };
  cameraActive = true; rendre(true);
  try { const o = await pc.createOffer(); await pc.setLocalDescription(o); envoyer({t:'rtc', type:'offre', k, face, sdp:pc.localDescription.sdp}) }
  catch(e){ info('Vidéo impossible sur ce téléphone.'); arreterCam(); rendre(true) }
}
function arreterCam(prevenir){
  if (!cameraActive && !flux) return;
  if (prevenir !== false && rtcK) envoyer({t:'rtc', type:'stop', k:rtcK});
  cameraActive = false; rtcK = '';
  if (flux) flux.getTracks().forEach(t => t.stop()); flux = null;
  if (pc) try { pc.close() } catch(e){} pc = null;
}
async function rtc(d){
  if (!pc || d.k !== rtcK) return;
  if (d.type === 'reponse' && typeof d.sdp === 'string'){
    try { await pc.setRemoteDescription({type:'answer', sdp:d.sdp}); for (const c of iceAttente.splice(0)) await pc.addIceCandidate(c).catch(() => {}) } catch(e){}
  } else if (d.type === 'ice' && d.c){
    if (pc.remoteDescription) pc.addIceCandidate(d.c).catch(() => {}); else iceAttente.push(d.c);
  } else if (d.type === 'refus' || d.type === 'stop'){
    if (d.m) info(String(d.m).slice(0, 140));
    arreterCam(false); rendre(true);
  }
}
window.__manette = () => ({ouvert, perdu, depart, code, id:mem.id, qui:mem.qui, toi, vue:vue ? {type:vue.type, k:vue.k} : null, ecran:E && E.ecran, buzz:E && E.buzz, monEq:monEq(), camera:cameraActive, traits:ard.traits.length});

/* ---------- Sans code dans l'adresse : saisie du code ---------- */
function ecranCode(){
  $app.innerHTML = `<main class="m-corps"><div class="m-gros">📱</div><p class="m-titre">Rejoindre la partie</p><p class="m-texte">Tapez le code affiché sur la télé (4 lettres).</p>
    <form class="m-ajout" id="mCode" autocomplete="off"><input id="mC" maxlength="4" placeholder="CODE" style="text-transform:uppercase;text-align:center;font-weight:800;letter-spacing:.2em" aria-label="Code de la partie"><button class="or" type="submit">OK</button></form></main>`;
  document.getElementById('mCode').onsubmit = e => { e.preventDefault(); const c = document.getElementById('mC').value.toUpperCase().replace(/[^A-Z]/g, ''); if (c.length === 4) location.href = '?c=' + c + (TEST_BROKER ? '&broker=' + encodeURIComponent(TEST_BROKER) : '') };
}
})();

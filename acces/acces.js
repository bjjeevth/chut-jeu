/* =====================================================================
   CHUT-JEU · CODE D'ACCÈS (barrière de courtoisie)
   ---------------------------------------------------------------------
   Ce que ce code fait : il évite qu'une personne qui tombe sur le site par
   hasard arrive directement sur les pages d'accueil des jeux (jeux/, famille/).
   Ce qu'il NE fait PAS : il ne protège pas réellement le site. GitHub Pages
   ne sert que des fichiers publics ; la vérification a lieu dans le navigateur,
   donc une personne qui connaît l'adresse d'un jeu peut l'ouvrir, et une
   personne déterminée peut contourner l'écran. La vraie protection des parties
   est le chiffrement de bout en bout des échanges (canal.js, SECURITE.md).

   Fonctionnement :
   - acces/config.js ne contient que le numéro de version, un sel et une
     empreinte PBKDF2-SHA-256 du code. Le code lui-même n'est écrit nulle part
     (ni dans le dépôt, ni dans l'adresse, ni dans la console, ni dans le
     navigateur).
   - Le navigateur calcule l'empreinte du code tapé et la compare.
   - Session : seulement { version, date de fin } dans localStorage (12 h).
     Changer le code change la version : toutes les sessions se ferment.
   - Après 5 erreurs : attente de 30 s, doublée à chaque nouvelle erreur,
     jusqu'à 15 min (compteur dans ce navigateur seulement).
   - Les majuscules, les accents, les espaces et les tirets ne comptent pas :
     « Girafe tambour » = « girafe-tambour ».

   Utilisation :
   - Page gardée :  <script src="../acces/config.js"></script>
                    <script src="../acces/acces.js" data-garde="jeux"></script>
     (en haut du <head>). Sans session valide, la page renvoie vers la page
     de bienvenue, qui y ramène après le code. Hors connexion, la page s'ouvre
     sans code (jeux en famille utilisables sans Internet).
   - Page de bienvenue : window.ChutAcces.verifier(code) → {ok, restants, attente, erreur}
   Aucune dépendance. Aucun jeu ne dépend de ce fichier.
   ===================================================================== */
(function(){
  'use strict';
  if (window.ChutAcces) return;
  const CFG = window.CHUTJEU_ACCES || null;
  const me = document.currentScript;
  const RACINE = new URL('../', (me && me.src) || location.href).href;
  const CLE = 'chutjeu-acces', ESSAIS = 'chutjeu-acces-essais';
  const LIBRES = 5, ATTENTE0 = 30e3, ATTENTE_MAX = 15 * 60e3, OUBLI = 24 * 3600e3;
  const DUREE = () => Math.max(1, +(CFG && CFG.heures) || 12) * 3600e3;
  const PAGES = {jeux:'jeux/', famille:'famille/'};   // destinations permises après le code (liste fermée)

  const lire = k => { try { return JSON.parse(localStorage.getItem(k) || 'null') } catch(e){ return null } };
  const ecrire = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)) } catch(e){} };
  const versB64 = buf => btoa(String.fromCharCode.apply(null, new Uint8Array(buf)));
  const deB64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const normaliser = c => String(c == null ? '' : c).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const disponible = !!(window.crypto && crypto.subtle && window.TextEncoder);

  async function empreinte(code, sel, iterations){
    const cle = await crypto.subtle.importKey('raw', new TextEncoder().encode(normaliser(code)), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({name:'PBKDF2', hash:'SHA-256', salt:deB64(sel), iterations}, cle, 256);
    return versB64(bits);
  }
  // Comparaison sans sortie anticipée (même durée quel que soit l'endroit de la première différence).
  const egal = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0 };

  /* Session : rien d'autre que la version du code et la date de fin. */
  function session(){
    const s = lire(CLE), now = Date.now();
    if (!CFG || !s || s.v !== CFG.version || !(s.exp > now) || s.exp - now > DUREE()) return null;
    return {fin: s.exp};
  }
  const ouvrir = () => ecrire(CLE, {v: CFG.version, exp: Date.now() + DUREE()});
  const fermer = () => ecrire(CLE, null);

  /* Essais : 5 libres, puis 30 s, 1 min, 2 min… jusqu'à 15 min. Oubliés après 24 h sans essai. */
  function essais(){ const e = lire(ESSAIS); return e && Date.now() - (e.t || 0) < OUBLI ? e : {n:0, jusqua:0, t:0} }
  const attente = () => Math.max(0, (essais().jusqua || 0) - Date.now());
  function echec(){
    const e = essais(); e.n++; e.t = Date.now();
    e.jusqua = e.n >= LIBRES ? e.t + Math.min(ATTENTE_MAX, ATTENTE0 * Math.pow(2, e.n - LIBRES)) : 0;
    ecrire(ESSAIS, e); return e;
  }

  let enCours = false;
  async function verifier(code){
    if (!CFG || !CFG.sel || !CFG.empreinte) return {ok:false, erreur:'config'};
    if (!disponible) return {ok:false, erreur:'navigateur'};
    if (enCours) return {ok:false, erreur:'occupe'};
    const w = attente(); if (w) return {ok:false, attente:w};
    if (!normaliser(code)) return {ok:false, erreur:'vide'};
    enCours = true;
    try {
      const h = await empreinte(code, CFG.sel, CFG.iterations || 310000);
      if (egal(h, CFG.empreinte)){ ecrire(ESSAIS, null); ouvrir(); return {ok:true} }
      const e = echec();
      return {ok:false, restants: Math.max(0, LIBRES - e.n), attente: attente()};
    } catch(e){ return {ok:false, erreur:'navigateur'} }
    finally { enCours = false }
  }

  /* Adresse de retour après le code : uniquement une des pages connues (jamais une adresse reçue telle quelle). */
  const destination = v => PAGES[v] ? RACINE + PAGES[v] : null;

  window.ChutAcces = {config: CFG, disponible, normaliser, empreinte, verifier, session, fermer, attente, destination, racine: RACINE, LIBRES};

  /* Garde d'une page (jeux/, famille/) : sans session, retour à la page de bienvenue. */
  const garde = me && me.getAttribute('data-garde');
  if (garde != null && CFG && !session() && navigator.onLine !== false){
    document.documentElement.style.visibility = 'hidden';
    location.replace(RACINE + (PAGES[garde] ? '?vers=' + garde : ''));
  }
  // Retour arrière du navigateur vers une page gardée après déconnexion : revérifier.
  if (garde != null) addEventListener('pageshow', e => { if (e.persisted && CFG && !session() && navigator.onLine !== false) location.replace(RACINE + (PAGES[garde] ? '?vers=' + garde : '')) });
})();

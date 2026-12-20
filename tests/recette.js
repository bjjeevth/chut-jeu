/* Grille de recette MANUELLE : les scénarios à jouer avec de vrais appareils.
   report.js les écrit dans GRILLE_RECETTE.md avec le statut « non exécuté ».
   Seul un test réel permet de changer ce statut : le faire à la main dans
   tests/recette-reelle.json ({"R-CHU-01": {"statut":"réussi","obtenu":"…","joueurs":6,"preuve":"…","anomalie":""}}). */
const JEUX = [
  ['CHU', 'CHUT !', false], ['KAL', 'KALLAN !', true], ['PBA', 'PETIT BAC', false], ['KIR', 'KIRUKKAL !', true], ['BFG', 'BIBLE FAMILY GAMES', true]
];
const COMMUN = [
  ['Création de la salle', 'Ouvrir le jeu sur l\'appareil relié à la télé et créer la partie', 'code et QR code affichés, lisibles depuis le canapé'],
  ['Connexion Android', 'Scanner le QR code avec un téléphone Android (Chrome)', 'le joueur apparaît sur la télé en moins de 5 s'],
  ['Connexion iPhone', 'Scanner le QR code avec un iPhone (Safari)', 'le joueur apparaît sur la télé en moins de 5 s'],
  ['Connexion par code', 'Rejoindre en tapant le code, sans QR code', 'le joueur apparaît sur la télé'],
  ['Connexion hors Wi-Fi', 'Un joueur rejoint en 4G / 5G pendant que la télé est en Wi-Fi', 'le joueur joue normalement'],
  ['Salon ouvert', 'Faire arriver les joueurs un par un, puis lancer', 'aucun nombre de joueurs demandé, départ décidé par l\'organisateur'],
  ['Partie complète', 'Jouer une partie entière', 'la partie va jusqu\'à l\'écran de fin, scores justes'],
  ['Grand groupe', 'Jouer à 10 joueurs ou plus sur les relais publics', 'pas de blocage ni de retard gênant'],
  ['Veille du téléphone', 'Verrouiller un téléphone 30 s en pleine partie puis le rallumer', 'le joueur retrouve sa place et son score, sans rescanner'],
  ['Changement d\'application', 'Passer sur une autre application puis revenir au jeu', 'le joueur retrouve sa place'],
  ['Quitter la partie', 'Un joueur touche « Quitter la partie »', 'annonce sur la télé, statut « a quitté », la partie continue'],
  ['Arrivée tardive', 'Un joueur scanne le QR code après le début', 'accueil selon la règle du jeu, sans gêner la partie'],
  ['Rechargement de la télé', 'Recharger la page de la télé en pleine partie', 'reprise de la partie, joueurs et scores conservés'],
  ['HOME et Terminer', 'Utiliser « 🏠 HOME » puis « ⏹ Terminer la partie »', 'confirmation demandée, téléphones prévenus'],
  ['Rejouer', 'Relancer une partie avec les mêmes joueurs', 'personne ne doit rescanner'],
  ['Télé en paysage', 'Vérifier l\'écran sur la télévision (HDMI ou partage d\'écran)', 'tout est lisible à 3 m, rien n\'est coupé'],
  ['Télé depuis un téléphone', 'Diffuser l\'écran principal depuis un téléphone, en portrait et en paysage', 'affichage adapté, rien n\'est coupé'],
  ['Écran actif', 'Laisser la télé 10 minutes sans y toucher', 'l\'écran ne se met pas en veille'],
  ['Sons et animations', 'Écouter les sons, couper le son', 'sons audibles, réglage respecté'],
];
const BILINGUE = [
  ['Mode « Français uniquement »', 'Choisir « Français uniquement » et jouer', 'aucun texte tamoul affiché'],
  ['Mode bilingue', 'Choisir « Bilingue français / tamoul » et jouer', 'contenu dans les deux langues, menus en français'],
  ['Audio tamoul', 'Écouter un mot ou une question en tamoul sur Android et sur iPhone', 'audio audible ; sinon solution de secours visible'],
  ['Relecture du tamoul', 'Faire relire le contenu tamoul par un locuteur', 'erreurs notées ; aucune traduction n\'est considérée validée avant cette relecture'],
];
const PROPRES = {
  CHU: [['Cartes secrètes', 'Chaque joueur regarde son téléphone', 'chacun ne voit que ses propres cartes'], ['Erreur de carte', 'Poser une carte trop haute', 'une vie perdue, cartes plus basses défaussées'], ['Joueur absent', 'Laisser un téléphone déconnecté 2 minutes', 'ses cartes sont défaussées sans perte de vie'],
    ['Organisateur seul (lot 3)', 'Sans co-animateur, chercher un bouton « Lancer » ou « Niveau suivant » sur les téléphones ; puis désigner un co-animateur 👑 dans le salon', 'seule la télé lance et avance ; le co-animateur reçoit les boutons sur son téléphone'],
    ['Passer un joueur inactif (lot 3)', 'Un joueur ne touche pas « Je suis prêt » pendant 45 s ; toucher « ⏭ Passer » sous son nom sur la télé', 'le bouton apparaît après 45 s ; le joueur est mis prêt, garde ses cartes et voit un message']],
  KAL: [['Rôles secrets', 'Distribuer les rôles', 'chaque joueur ne voit que son mot ; rien sur la télé'], ['Vote', 'Voter, avec une égalité', 'règle d\'égalité appliquée, résultat annoncé'], ['Joueur absent à son tour', 'Un joueur ne donne pas son indice', 'tour passé après 30 s'],
    ['Vote à une voix (19/12)', 'Un seul joueur vote, les autres ne votent pas', 'le joueur visé est éliminé ; aucun tirage au sort'],
    ['Égalité persistante (19/12)', 'Faire deux égalités de suite, puis deux votes vides de suite', 'un revote, puis « Personne n\'est éliminé » et un nouveau tour d\'indices ; jamais de tirage au sort'],
    ['Grand groupe, trafic (19/12)', 'Jouer à 15 joueurs ou plus sur les relais publics', 'pas de retard gênant ; chaque téléphone affiche son mot, les indices et les votes'],
    ['Écran du téléphone allumé (19/12)', 'Ne pas toucher un téléphone pendant 2 minutes en pleine partie', 'l\'écran du téléphone ne se met pas en veille (si le navigateur le permet)'],
    ['Salon sur grande télé (19/12)', 'Salon de 15 joueurs ou plus sur une télé 1920 × 1080', 'tout est visible sans défiler ; les annonces d\'arrivée ne cachent pas les réglages']],
  PBA: [['STOP', 'Un joueur touche STOP', 'la manche s\'arrête pour tous en même temps'], ['Votes', 'Valider, refuser, discuter des réponses', 'points 10 / 5 / 0 justes'], ['Égalité finale', 'Finir à égalité', 'l\'animateur départage'],
    ['Organisateur seul (lot 3)', 'Sans co-animateur : chercher « Démarrer », « Catégorie suivante », « Manche suivante » ou « Rejouer » sur les téléphones ; puis désigner un co-animateur 👑', 'seule la télé avance ; le co-animateur reçoit ces boutons sur son téléphone'],
    ['Retour à l\'accueil (19/12)', 'Sur le podium, toucher « Retour à l\'accueil » sur la télé', 'les téléphones affichent « Le salon a été fermé par l\'organisateur »']],
  KIR: [['Dessin en direct', 'Dessiner sur un téléphone', 'le dessin apparaît sur la télé sans retard gênant ni trait manquant'], ['Mot secret', 'Regarder la télé pendant le dessin', 'le mot n\'est visible que du dessinateur'], ['Niveaux', 'Jouer en « Progression »', 'les mots deviennent plus difficiles'], ['Dessinateur absent', 'Le dessinateur verrouille son téléphone', 'tour passé après 30 s, sans points'],
    ['Quitter avec 🚪 (19/12)', 'Au classement final, toucher deux fois 🚪 sur la télé', 'les téléphones affichent « Le salon a été fermé par l\'organisateur »'],
    ['Dessin rattrapé (19/12)', 'Pendant un dessin, couper le Wi-Fi d\'un téléphone 10 s puis le rétablir', 'le dessin complet réapparaît sur ce téléphone en quelques secondes'],
    ['Mode Duel (19/12)', 'Jouer une partie en mode Duel à 5 ou 6 joueurs', 'le compteur ne dépasse jamais le total (pas de « Manche 3 / 2 »)']],
  BFG: [['Écran du téléphone allumé (19/12)', 'Ne pas toucher un téléphone pendant 2 minutes en pleine partie', 'l\'écran du téléphone ne se met pas en veille (si le navigateur le permet)']],
};
const BIBLE = [
  ['bible-quiz', 'Bible Quiz'], ['bible-emoji', 'Bible Emoji'], ['qui-suis-je', 'Qui suis-je ?'], ['mime-biblique', 'Mime biblique'],
  ['bible-mystere', 'Bible Mystère'], ['verset-melange', 'Verset mélangé'], ['vrai-faux', 'Vrai ou Faux'], ['escape-game', 'Escape Game'],
];
const BIBLE_SC = [
  ['Lancement', 'Choisir le jeu, la langue, les réglages, lancer', 'la partie démarre sur la télé et sur tous les téléphones'],
  ['Partie complète', 'Jouer jusqu\'au podium', 'scores justes, podium affiché'],
  ['Réponses simultanées', 'Tous les joueurs répondent en même temps', 'chaque réponse est comptée une seule fois'],
  ['Réponse tardive', 'Répondre après la fin du chrono', 'réponse refusée, pas de point'],
  ['Mode bilingue', 'Rejouer en « Bilingue français / tamoul »', 'contenu dans les deux langues, écoute disponible'],
  ['Reconnexion', 'Verrouiller un téléphone 30 s en pleine manche', 'le joueur retrouve sa place et son score'],
  ['Contenu', 'Relire les questions et les réponses affichées', 'pas d\'erreur de fond ; références bibliques exactes'],
];
const SOIREE = [
  ['Création', 'Créer une soirée, afficher le QR code', 'code à 5 lettres et QR code lisibles'],
  ['Arrivée des joueurs', 'Faire rejoindre Android et iPhone, un par un', 'tous apparaissent, aucun nombre de joueurs demandé'],
  ['Programme', 'Ajouter 3 jeux, changer l\'ordre, en retirer un', 'programme mis à jour sur la télé et les téléphones'],
  ['Langue', 'Choisir français ou bilingue', 'réglage appliqué aux jeux bilingues ; Chut ! et Petit Bac restent en français'],
  ['Premier jeu', 'Lancer la soirée', 'tous les téléphones arrivent dans le jeu sans rescanner, avec leur prénom'],
  ['Fin d\'un jeu', 'Terminer le premier jeu', 'retour au classement, points de soirée justes'],
  ['Jeu suivant', 'Passer au jeu suivant', 'tous les téléphones suivent'],
  ['Pause et reprise', 'Mettre en pause entre deux jeux, reprendre', 'téléphones prévenus, reprise au bon jeu'],
  ['Arrivée tardive', 'Un joueur rejoint entre deux jeux', 'il entre dans le classement avec 0 point'],
  ['Départ', 'Un joueur quitte la soirée', 'ses points restent au classement, marqué « a quitté »'],
  ['Rechargement de la télé', 'Recharger la télé pendant un jeu', 'le jeu reprend, la soirée continue'],
  ['Coupure réseau', 'Couper le Wi-Fi de la télé 30 s', 'reprise sans perte de points'],
  ['Récupération', 'Rouvrir la soirée sur un autre appareil avec « 🛟 Récupérer »', 'classement retrouvé depuis un téléphone'],
  ['Équipes', 'Jouer en équipes', 'classement des équipes juste (moyenne des joueurs)'],
  ['Podium final', 'Terminer la soirée', 'podium, égalités signalées, pas de point compté deux fois'],
  ['Soirée interne Bible', 'Lancer la « soirée familiale » de Bible Family Games, hors soirée multijeux', 'fonctionne comme avant'],
];
// Chiffrement de bout en bout (lot 1 du 18/12/2026, voir SECURITE.md) : à vérifier en vrai sur les relais publics.
const SECURITE = [
  ['Clé dans le QR code', 'Scanner le QR code d\'un jeu et regarder l\'adresse ouverte sur le téléphone', 'l\'adresse se termine par « #k=… » ; le texte affiché sous le QR code sur la télé ne la montre pas'],
  ['Relais publics', 'Jouer une partie de chaque jeu sur les relais publics (HiveMQ et EMQX), Android et iPhone', 'connexion et partie aussi rapides qu\'avant le chiffrement'],
  ['Pages mises à jour', 'Après la publication, ouvrir la télé et recharger les pages des téléphones déjà ouvertes', 'tout le monde se connecte ; une page d\'avant la mise à jour ne trouve pas la partie'],
  ['Veille longue', 'Verrouiller un téléphone 2 minutes en pleine partie puis le rallumer', 'le joueur revient seul à sa place, sans rescanner'],
  ['Navigateur trop ancien', 'Ouvrir un jeu sur un navigateur ancien, ou sur une adresse en http (pas https)', 'une explication s\'affiche ; aucune partie ne se lance sans chiffrement'],
  ['Télé remplacée', 'Pendant une soirée, rouvrir la soirée (?tv=CODE) sur un autre ordinateur ou après avoir effacé les données du navigateur de la télé, avec des joueurs entrés par le QR code et d\'autres par le code', 'tous les téléphones reviennent seuls en moins d\'une minute, points conservés'],
];
const rows = [];
for (const [k, jeu, bi] of JEUX){
  let n = 0; const add = ([f, s, a]) => rows.push({id:`R-${k}-${String(++n).padStart(2, '0')}`, jeu, fonction:f, scenario:s, attendu:a, bloc:'jeu'});
  COMMUN.forEach(add); if (bi) BILINGUE.forEach(add); (PROPRES[k] || []).forEach(add);
}
BIBLE.forEach(([id, name], i) => BIBLE_SC.forEach(([f, s, a], j) => rows.push({id:`R-BIB${i + 1}-${String(j + 1).padStart(2, '0')}`, jeu:'Bible : ' + name, fonction:f, scenario:s, attendu:a, bloc:'bible'})));
SOIREE.forEach(([f, s, a], j) => rows.push({id:`R-SOI-${String(j + 1).padStart(2, '0')}`, jeu:'SOIRÉE', fonction:f, scenario:s, attendu:a, bloc:'soiree'}));
SECURITE.forEach(([f, s, a], j) => rows.push({id:`R-SEC-${String(j + 1).padStart(2, '0')}`, jeu:'TOUS LES JEUX', fonction:f, scenario:s, attendu:a, bloc:'securite'}));
// Code d'accès et page de bienvenue (lot 2 du 18/12/2026, voir SECURITE.md § 6).
const ACCES = [
  ['Bienvenue sur la télé', 'Ouvrir https://bjjeevth.github.io/chut-jeu/ sur l\'ordinateur ou le téléphone qui diffuse la télé', 'page « Bienvenue sur CHUT-JEU » lisible de loin ; le code se tape au clavier, Entrée valide'],
  ['Code sur téléphone', 'Taper le code sur Android et sur iPhone (majuscule automatique, correcteur, espaces)', 'le bon code est accepté ; le clavier ne cache pas le bouton'],
  ['Choix de l\'espace', 'Après le code : ouvrir la Page 1 puis la Page 2, revenir par « 🏠 Accueil », se déconnecter', 'les deux pages s\'ouvrent ; après déconnexion, jeux/ redemande le code'],
  ['Invités', 'Un invité sans code scanne le QR code d\'une partie (chaque jeu)', 'il entre directement dans la partie, aucun code demandé'],
  ['Anciens QR codes', 'Ouvrir un ancien lien de Chut ! (https://bjjeevth.github.io/chut-jeu/?p=CODE)', 'la page Chut ! s\'ouvre (adresse chut/?p=CODE)'],
  ['Changer le code', 'Préparer un nouveau code avec acces/nouveau-code.html, le coller dans acces/config.js sur GitHub, attendre la publication', 'le nouveau code marche ; l\'ancien est refusé ; les sessions ouvertes se ferment'],
  ['Hors connexion', 'Ouvrir la Page 2 déjà visitée, appareil sans Internet', 'la Page 2 et ses jeux s\'ouvrent sans code'],
];
ACCES.forEach(([f, s, a], j) => rows.push({id:`R-ACC-${String(j + 1).padStart(2, '0')}`, jeu:'ACCÈS', fonction:f, scenario:s, attendu:a, bloc:'acces'}));
module.exports = {rows, BIBLE, JEUX};

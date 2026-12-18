/* Code d'accès de CHUT-JEU : barrière de courtoisie (voir acces/acces.js et SECURITE.md, § 6).
   Ce fichier ne contient PAS le code, seulement son empreinte (PBKDF2-SHA-256 avec un sel).
   Pour changer le code, fermer l'accès de tout le monde ou remplacer un code oublié :
   ouvrir acces/nouveau-code.html sur le site et suivre les étapes.
   Ne jamais écrire le code lui-même dans le dépôt (fichier, message de commit, ticket). */
window.CHUTJEU_ACCES = {
  version: 1,          // augmente à chaque nouveau code : toutes les sessions se ferment
  sel: '4NEGEbA5OcaKZRqaGfaWwQ==',
  empreinte: '/6dtvICM4Chxf5t8uxv4wzR9j/yXxlLld797Wc5sbMA=',
  iterations: 310000,
  heures: 12              // durée d'une session sur un appareil
};

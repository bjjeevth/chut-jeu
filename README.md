# CHUT-JEU

Collection de jeux familiaux à jouer ensemble : https://bjjeevth.github.io/chut-jeu/

- L'adresse du site ouvre la page **« Bienvenue sur CHUT-JEU »** : code d'accès, puis **« Choisis ton espace »** : Page 1, jeux avec la télé et les téléphones ([`jeux/`](jeux/)) ; Page 2, jeux en famille sur un seul écran ([`famille/`](famille/)).
- Le code d'accès est une **barrière de courtoisie**, pas une vraie protection : voir [`SECURITE.md`](SECURITE.md), § 6. Changer le code, fermer l'accès de tout le monde ou remplacer un code oublié : page `acces/nouveau-code.html`.
- Les invités n'ont pas besoin du code : ils rejoignent une partie en scannant le QR code affiché sur la télé.

---

# Chut !

Jeu de cartes coopératif à jouer en groupe : la partie s'affiche sur la télé, chaque joueur rejoint avec son téléphone (QR code), sans compte ni appli.

Posez toutes les cartes (1 à 100) dans l'ordre croissant, sans parler. L'équipe a 3 vies.

## Jouer

1. Ouvrir https://bjjeevth.github.io/chut-jeu/chut/ (ou la carte Chut ! de la Page 1) sur l'appareil diffusé sur la télé (ordinateur en HDMI, ou téléphone en Chromecast / AirPlay / Smart View / duplication d'écran) et cliquer « Créer une partie sur cet écran ».
2. Les joueurs scannent le QR code (ou tapent le code à 4 lettres) avec leur propre téléphone.
3. L'organisateur lance la partie depuis la télé (ou un co-animateur 👑 qu'il désigne dans le salon, depuis son téléphone). Avant chaque manche : « Je suis prêt », compte à rebours, puis silence. Si un joueur ne se met pas prêt pendant 45 secondes, la télé peut le « ⏭ Passer » (il garde ses cartes).

## Fonctionnement

- Un seul fichier `chut/index.html`, hébergé sur GitHub Pages. (Jusqu'au 18/12/2026, Chut ! était à la racine du site : les anciens liens et QR codes `?p=CODE` y sont renvoyés automatiquement.)
- La télé est l'arbitre : elle garde les cartes, les vies et les niveaux, et envoie à chaque téléphone uniquement ses propres cartes.
- Les messages passent par deux relais MQTT publics en parallèle (HiveMQ et EMQX), ce qui marche même si les appareils ne sont pas sur le même Wi-Fi et même si l'un des deux relais tombe. Ils sont chiffrés de bout en bout (`canal.js`, clé de salle dans le QR code) : le relais ne voit que des messages illisibles. Détails et limites : [`SECURITE.md`](SECURITE.md).
- Si la page de la télé est rechargée, « Reprendre la partie » restaure la partie et les téléphones se reconnectent seuls.
- Musique et effets sonores générés dans le navigateur (aucun fichier audio), réglables dans « Réglages ».
- Le fichier vide `.nojekyll` à la racine demande à GitHub Pages de publier les fichiers tels quels (sans Jekyll, qui ignore les fichiers commençant par `_`, comme `bible-games/content/_lib.js`). Ne pas le supprimer.

## Tester sur un seul ordinateur

Ajouter `?local` à l'adresse et ouvrir la télé et les joueurs dans plusieurs onglets.

---

# Kallan ! (கள்ளன்)

Jeu d'imposteur bilingue tamoul-français, dans le dossier [`kallan/`](kallan/) : https://bjjeevth.github.io/chut-jeu/kallan/

- L'écran TV (ordinateur ou téléphone partagé sur la télé) est l'hôte : il garde seul les rôles, les mots, les votes et les minuteurs. Rechargé, il reprend la partie (`?tv=CODE`).
- Chaque téléphone échange avec la télé par un canal chiffré de bout en bout (`kallan/canal.js`, commun aux 5 jeux : ECDH P-256 + AES-GCM, identité liée à l'appareil) via deux relais MQTT publics en parallèle (HiveMQ et EMQX). Voir [`SECURITE.md`](SECURITE.md).
- Mots : `kallan/words.js`, 395 paires dans 13 thèmes (français | tamoul | prononciation | emoji ; « ! » = paire difficile, 112 paires). Page de vérification : `kallan/mots.html`.
- Voix tamoule de secours : `kallan/audio/` (synthèse eSpeak NG, robotique), utilisée si le téléphone n'a pas de voix tamoule. Après modification des mots : `node kallan/outils/generer-audio.js` (il faut `espeak-ng` et `ffmpeg`), puis augmenter le `?v=` de `words.js` et `audio/index.js` dans `kallan/index.html` et `kallan/mots.html`.
- Consignes vocales des téléphones : `kallan/phrases.js`.
- Test sur un seul ordinateur : `kallan/?local` dans plusieurs onglets (ajouter `&fast` pour des minuteurs de 4 s).

---

# Petit Bac

Le jeu du baccalauréat (petit bac) : une lettre tirée au sort, des catégories, un chronomètre. La télé affiche la partie, chaque joueur écrit sur son téléphone.

- Adresse : `/petit-bac/` (par exemple https://bjjeevth.github.io/chut-jeu/petit-bac/).
- Test sur un seul ordinateur : ajouter `?local` et ouvrir plusieurs onglets.

---

# Soirée de jeux

Enchaîner plusieurs jeux dans une même soirée, avec un seul salon, un seul QR code et un classement cumulé : dossier [`soiree/`](soiree/), https://bjjeevth.github.io/chut-jeu/soiree/

- Mode d'emploi, barème des points et limites : [`SOIREE_DE_JEUX.md`](SOIREE_DE_JEUX.md).
- Chaque jeu reste jouable seul, à la même adresse qu'avant.

---

# Jeux en famille (Page 2)

Cinq jeux sur un seul écran, seul, chacun pour soi ou en équipes, avec musique d'ambiance : Logo Mystère, Blind Test, Le Grand Quiz, Devine-moi ! et Œil de Lynx.
Téléphones en option (QR code) : buzzer, réponses, mot secret à mimer, vidéo du mime et dessin affichés sur la télé. Sans téléphone, tout se joue sur la télé.
Dossier [`famille/`](famille/), https://bjjeevth.github.io/chut-jeu/famille/ (après publication). Détails : [`famille/README.md`](famille/README.md).

# Qualité et tests

- [`SECURITE.md`](SECURITE.md) : chiffrement de bout en bout des échanges télé-téléphones, ce qu'il protège et ses limites.
- [`AUDIT_TECHNIQUE.md`](AUDIT_TECHNIQUE.md) : architecture réelle, constats et limites de sécurité des relais publics.
- [`PLAN_CORRECTIONS.md`](PLAN_CORRECTIONS.md) : anomalies classées et état des corrections.
- [`RAPPORT_TESTS.md`](RAPPORT_TESTS.md) et [`GRILLE_RECETTE.md`](GRILLE_RECETTE.md) : résultats des tests automatisés (simulations) et grille de recette à remplir en test réel.
- [`tests/`](tests/) : la campagne de tests rejouable (`cd tests && npm install && npm test`).
- [`CHANGELOG.md`](CHANGELOG.md) : journal des changements.

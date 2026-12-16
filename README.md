# Chut !

Jeu de cartes coopératif à jouer en groupe : la partie s'affiche sur la télé, chaque joueur rejoint avec son téléphone (QR code), sans compte ni appli.

Posez toutes les cartes (1 à 100) dans l'ordre croissant, sans parler. L'équipe a 3 vies.

## Jouer

1. Ouvrir https://bjjeevth.github.io/chut-jeu/ sur l'appareil diffusé sur la télé (ordinateur en HDMI, ou téléphone en Chromecast / AirPlay / Smart View / duplication d'écran) et cliquer « Créer une partie sur cet écran ».
2. Les joueurs scannent le QR code (ou tapent le code à 4 lettres) avec leur propre téléphone.
3. Un joueur lance la partie. Avant chaque manche : « Je suis prêt », compte à rebours, puis silence.

## Fonctionnement

- Un seul fichier `index.html`, hébergé sur GitHub Pages.
- La télé est l'arbitre : elle garde les cartes, les vies et les niveaux, et envoie à chaque téléphone uniquement ses propres cartes.
- Les messages passent par un relais MQTT public (`wss://broker.emqx.io:8084/mqtt`), ce qui marche même si les appareils ne sont pas sur le même Wi-Fi.
- Si la page de la télé est rechargée, « Reprendre la partie » restaure la partie et les téléphones se reconnectent seuls.
- Musique et effets sonores générés dans le navigateur (aucun fichier audio), réglables dans « Réglages ».

## Tester sur un seul ordinateur

Ajouter `?local` à l'adresse et ouvrir la télé et les joueurs dans plusieurs onglets.

---

# Kallan ! (கள்ளன்)

Jeu d'imposteur bilingue tamoul-français, dans le dossier [`kallan/`](kallan/) : https://bjjeevth.github.io/chut-jeu/kallan/

Chaque joueur reçoit un mot secret sur son téléphone (image + français + tamoul + prononciation, avec lecture vocale). Les gentils ont le même mot, l'Undercover un mot proche, Mister White aucun mot. Indices à tour de rôle, débat, vote, avec minuteurs et un conteur vocal sur la télé.

- Thèmes : Maison & famille, Cuisine, Animaux, Bible, Délirant, Fêtes & loisirs, Métiers, Mélange.
- Ajouter des mots : modifier `kallan/words.js` (une ligne = deux mots proches).
- Test sur un seul ordinateur : `kallan/?local` dans plusieurs onglets (ajouter `&fast` pour des minuteurs de 4 s).

---

# Petit Bac

Le jeu du baccalauréat (petit bac) : une lettre tirée au sort, des catégories, un chronomètre. La télé affiche la partie, chaque joueur écrit sur son téléphone.

- Adresse : `/petit-bac/` (par exemple https://bjjeevth.github.io/chut-jeu/petit-bac/).
- Test sur un seul ordinateur : ajouter `?local` et ouvrir plusieurs onglets.

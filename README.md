# Chut !

Jeu de cartes coopératif à jouer en groupe : la partie s'affiche sur la télé, chaque joueur rejoint avec son téléphone (QR code), sans compte ni appli.

Posez toutes les cartes (1 à 100) dans l'ordre croissant, sans parler. L'équipe a 3 vies.

- Ouvrir le site sur l'écran de la télé et cliquer « Créer une partie sur cet écran ».
- Les joueurs scannent le QR code ou tapent le code à 4 lettres.
- Test sur un seul ordinateur : ajouter `?local` à l'adresse et ouvrir plusieurs onglets.

---

# Kallan ! (கள்ளன்)

Jeu d'imposteur bilingue tamoul-français, dans le dossier [`kallan/`](kallan/) : https://bjjeevth.github.io/chut-jeu/kallan/

- L'écran TV (ordinateur ou téléphone partagé sur la télé) est l'hôte : il garde seul les rôles, les mots, les votes et les minuteurs. Rechargé, il reprend la partie (`?tv=CODE`).
- Chaque téléphone échange avec la télé par un canal chiffré (ECDH P-256 + AES-GCM) via deux relais MQTT publics en parallèle (HiveMQ et EMQX).
- Mots : `kallan/words.js` (français | tamoul | prononciation | emoji ; « ! » = paire difficile). Page de vérification : `kallan/mots.html`.
- Voix tamoule de secours : `kallan/audio/` (synthèse eSpeak NG, robotique), utilisée si le téléphone n'a pas de voix tamoule. Régénérer après modification des mots.
- Consignes vocales des téléphones : `kallan/phrases.js`.
- Test sur un seul ordinateur : `kallan/?local` dans plusieurs onglets (ajouter `&fast` pour des minuteurs de 4 s).

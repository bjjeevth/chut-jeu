# Bible Family Games

Plateforme familiale de jeux bibliques multijoueurs, en français et en tamoul.
La télé est le plateau de jeu, chaque joueur répond avec son téléphone (QR code, sans compte ni application).

Adresse (une fois fusionné sur `main`) : https://bjjeevth.github.io/chut-jeu/bible-games/
Pages directes : `bible-games/games/<jeu>/` (bible-quiz, bible-emoji, qui-suis-je, mime-biblique, bible-mystere, verset-melange, vrai-faux, escape-game).

Ce dossier est totalement indépendant de Chut !, Kallan ! et Petit Bac : aucun fichier de ces jeux n'est
chargé ni modifié. Les briques techniques éprouvées (relais MQTT, minuteur, sons, voix) y ont été copiées et adaptées.

## État des fonctionnalités (v0.2)

| Élément | État |
| --- | --- |
| Langue choisie par l'organisateur **avant chaque partie** : « Français uniquement » ou « Bilingue français / tamoul » ; Démarrer bloqué tant que ce n'est pas choisi ; gardée toute la partie | Terminé, testé |
| Menus, boutons, messages, classements : **toujours en français** (aucun tamoul en mode français) | Terminé, testé (recherche automatique de caractères tamouls) |
| Bilingue : contenu FR + tamoul + prononciation latine + boutons 🔈 Français / 🔈 Tamoul | Terminé ; **textes tamouls non vérifiés** |
| Bouton 🏠 HOME (TV, téléphone, accueil) vers l'accueil général `jeux/`, avec confirmation « Continuer la partie » / « Quitter et revenir à l'accueil » | Terminé, testé |
| Organisateur qui quitte : partie en pause et sauvegardée, téléphones prévenus, reprise par « Reprendre la salle » ; ou « Fermer le salon pour tout le monde » | Terminé, testé |
| Salon ouvert (QR + code), jusqu'à 30 joueurs, arrivées en cours, annonces, déconnexion / reconnexion avec place et points gardés, départ volontaire, panneau 👥 | Terminé, testé jusqu'à 20 téléphones simulés |
| Équipes 0/2/3/4, minuteur synchronisé, pause, scores, ex aequo, podium, historique | Terminé, testé |
| **1 Bible Quiz** (323 questions, 6 niveaux, 16 thèmes) | Terminé, testé |
| **2 Bible Emoji** (184 énigmes : histoires, personnages, lieux, objets, livres ; indice à mi-temps à 60 %) | Terminé, testé |
| **3 Qui suis-je ?** (103 personnages, 4 indices 100/75/50/30 %) | Terminé, testé |
| **4 Mime biblique** (164 cartes sur 3 niveaux + personnages et histoires ; carte secrète sur le téléphone du mime, passer, 6 propositions, équipes) | Terminé, testé |
| **5 Bible Mystère** (110 scènes originales en émojis, 16 tuiles + flou) | Terminé, testé |
| **6 Verset mélangé** (239 versets LSG 1910, 6 thèmes, toucher ou glisser, 3 essais, puzzle tamoul pour les 239 versets) | Terminé, testé |
| **7 Vrai ou Faux** (215 affirmations, 6 sujets, mode Rafale avec bonus de série) | Terminé, testé |
| **8 Escape Game** (5 scénarios de 6 ou 7 étapes, −30 s par erreur, 3 indices en deux temps, lettres et renseignements secrets répartis) | Terminé, testé |
| Mode soirée familiale (jeux au choix et dans l'ordre, une langue, scores cumulés, classement entre jeux, finale x2, podium général) | Terminé, testé |
| Double relais HiveMQ + EMQX | Code en place ; **pas testé sur Internet depuis ici** |

## Organisation du code

```
bible-games/
├── index.html              accueil + menu ; devient l'écran TV ou l'écran téléphone
├── shared/
│   ├── style.css           identité visuelle (TV + téléphone)
│   ├── core.js             outils, langues (BFG.LANGS, textes d'interface), avatars, équipes, minuteur affiché
│   ├── net.js              relais temps réel (2 relais MQTT publics, ou ?local entre onglets)
│   ├── audio.js            effets, musique originale, voix (synthèse du navigateur)
│   ├── engine.js           moteur de salle côté TV : joueurs, équipes, langue, phases, minuteur, scores, HOME, soirée
│   ├── rounds.js           moteur commun des jeux à manches (Emoji, Qui suis-je, Mystère, Vrai/Faux)
│   ├── presence.js         brique commune de présence (copie de /presence.js, ne pas modifier ici)
│   └── player.js           écran téléphone générique (suit la TV, aucune navigation)
├── games/
│   ├── registry.js         les 8 cartes de jeux
│   └── <jeu>/              game.js (règles + écrans TV et téléphone) et index.html (page directe)
├── content/                contenus des jeux (voir ../BIBLE_FAMILY_CONTENTS.md)
│   ├── _lib.js             outils de contenu : noms tamouls, prononciation, références, statuts, anti-répétition
│   ├── questions*.js       323 questions du quiz, 6 niveaux
│   ├── stories*.js         144 histoires communes (Emoji, Mystère, Mime)
│   ├── emoji*.js           184 énigmes                           ├── mysteres*.js  110 scènes
│   ├── personnages*.js     103 personnages (Qui suis-je, Mime)   ├── mimes*.js     164 cartes
│   ├── vraifaux*.js        215 affirmations                      ├── escape*.js    5 scénarios
│   ├── versets.js          239 versets Louis Segond 1910
│   └── validation.js       statut de relecture du tamoul, contenu par contenu
├── tools/
│   ├── check-content.js    contrôle automatique de tous les contenus (node tools/check-content.js)
│   └── versification.json  nombre de versets par chapitre (pour vérifier les références)
└── tests/
    ├── multi.test.js       Bible Quiz : 1 TV + 6 téléphones, 2 équipes
    └── games.test.js       les 8 jeux + socle (langue, HOME, organisateur absent, soirée, 20 téléphones)
```

### Comment fonctionne le multijoueur

- GitHub Pages ne sert que des fichiers. **L'autorité de la salle est l'écran TV** : il garde l'état, vérifie
  chaque réponse (bonne phase, dans le temps, une seule fois), calcule les points et envoie à chaque téléphone sa vue.
- Les téléphones ne reçoivent **jamais** la bonne réponse avant la révélation.
- Les échanges sont chiffrés de bout en bout par `shared/canal.js` (brique commune aux 5 jeux, voir `SECURITE.md` à la
  racine) : clé de salle dans le QR code, une clé par téléphone, identité de chaque joueur liée à son appareil. Les
  relais publics ne voient que des messages illisibles ; les messages d'un joueur ne peuvent être lus que par la télé.
- Limite connue : un joueur qui tape le code à la main le fait passer sur le relais pendant la demande de clé (voir
  `SECURITE.md`). Un relais privé pourra remplacer les relais publics plus tard (une ligne dans `shared/net.js`).

### Ajouter un jeu

1. Créer `games/<id>/game.js` qui appelle `BFG.registerGame({...})` (voir l'en-tête de `shared/engine.js`).
2. Passer sa carte à `status:'ok'` dans `games/registry.js`.
3. Ajouter la balise `<script>` dans `index.html` et une page `games/<id>/index.html` (copier celle du quiz).

### Ajouter ou corriger un contenu

Tout est décrit dans [`BIBLE_FAMILY_CONTENTS.md`](../BIBLE_FAMILY_CONTENTS.md). En résumé : chaque fichier de
`content/` commence par un mode d'emploi ; on ajoute une ligne **à la fin** du dernier fichier de la série
(par exemple `Q(niveau, 'thèmes', question, question en tamoul, [4 propositions, la bonne en premier], explication, …)`),
puis on lance `node tools/check-content.js`, qui signale doublons, références inexistantes, traductions manquantes
et données mal formées. Aucun fichier du moteur n'est à modifier.

Le tamoul rédigé par Claude porte le statut « Traduit automatiquement ». Quand une personne qui maîtrise le tamoul a
relu un contenu, elle note son identifiant dans `content/validation.js` : le badge d'avertissement disparaît alors.

### Contenu biblique et droits

- Références françaises : Louis Segond 1910 (domaine public). Seules de très courtes citations sont utilisées.
- Les traductions et prononciations tamoules ont été rédigées par Claude et **n'ont pas été validées**.
- Verset mélangé : 239 versets dont le texte français a été comparé mot à mot à la Louis Segond 1910 (contrôle automatique) ; tous ont aussi un texte tamoul repris de la Bible tamoule « Old Version » et comparé automatiquement à celle-ci : **statut « À relire », droits à confirmer**.
- Scènes de Bible Mystère et émojis : compositions originales (émojis du système).
- Musique et sons : synthétisés dans le navigateur, aucune œuvre protégée.

## Tester

- Sur un seul ordinateur : ouvrir `bible-games/?local` dans un onglet (TV) et `bible-games/?local&p=CODE` dans d'autres.
- Test automatique (1 TV + 6 téléphones, 2 équipes, vrai relais MQTT lancé en local) :

  ```
  npm i playwright mqtt@5.10.1 qrcode-generator@2.0.4 aedes@0.51.3 websocket-stream ws   # dans un dossier à part
  NODE_PATH=<ce dossier>/node_modules node bible-games/tests/multi.test.js
  NODE_PATH=<ce dossier>/node_modules node bible-games/tests/games.test.js          # tous les jeux
  NODE_PATH=<ce dossier>/node_modules node bible-games/tests/games.test.js mime-biblique socle   # une partie seulement
  ```

  Résultat : 80 vérifications (création de salle, QR, connexions, langues, équipes, pause, réponses, double envoi,
  réponse tardive, déconnexion/reconnexion, barème, ex aequo, podium, rechargement de la TV, retrait d'un joueur,
  affichage TV sur téléphone portrait et paysage).

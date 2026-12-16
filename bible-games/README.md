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
| **1 Bible Quiz** | Terminé, testé |
| **2 Bible Emoji** (40 énigmes, indice à mi-temps à 60 %) | Terminé, testé |
| **3 Qui suis-je ?** (20 personnages, 4 indices 100/75/50/30 %) | Terminé, testé |
| **4 Mime biblique** (carte secrète sur le téléphone du mime, passer, 6 propositions, équipes) | Terminé, testé |
| **5 Bible Mystère** (20 scènes originales en émojis, 16 tuiles + flou) | Terminé, testé |
| **6 Verset mélangé** (23 versets LSG 1910, toucher ou glisser, 3 essais, puzzle tamoul pour 8 versets) | Terminé, testé |
| **7 Vrai ou Faux** (32 affirmations, mode Rafale avec bonus de série) | Terminé, testé |
| **8 Escape Game** « Le rouleau perdu » (6 portes, −30 s par erreur, 3 indices, lettres secrètes réparties) | Terminé, testé |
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
├── content/
│   ├── questions.js        56 questions du quiz
│   ├── stories.js          40 histoires (Emoji, Mystère, Mime)   ├── emoji.js / mysteres.js
│   ├── personnages.js      20 personnages (Qui suis-je, Mime)    ├── vraifaux.js / mimes.js
│   ├── versets.js          23 versets LSG 1910                   └── escape.js (scénario)
└── tests/
    ├── multi.test.js       Bible Quiz : 1 TV + 6 téléphones, 2 équipes
    └── games.test.js       les 8 jeux + socle (langue, HOME, organisateur absent, soirée, 20 téléphones)
```

### Comment fonctionne le multijoueur

- GitHub Pages ne sert que des fichiers. **L'autorité de la salle est l'écran TV** : il garde l'état, vérifie
  chaque réponse (bonne phase, dans le temps, une seule fois), calcule les points et envoie à chaque téléphone sa vue.
- Les téléphones ne reçoivent **jamais** la bonne réponse avant la révélation.
- Chaque téléphone a son propre sujet MQTT (`biblefg/v1/<CODE>/p/<id>`) : les messages d'un joueur ne vont qu'à lui.
- Limite connue : les relais sont publics ; quelqu'un qui connaîtrait le code et l'identifiant aléatoire d'un joueur
  pourrait lire ses messages. Aucune donnée personnelle n'y passe (prénom + animal). Un relais privé pourra remplacer
  les relais publics plus tard (une seule ligne à changer dans `shared/net.js`).

### Ajouter un jeu

1. Créer `games/<id>/game.js` qui appelle `BFG.registerGame({...})` (voir l'en-tête de `shared/engine.js`).
2. Passer sa carte à `status:'ok'` dans `games/registry.js`.
3. Ajouter la balise `<script>` dans `index.html` et une page `games/<id>/index.html` (copier celle du quiz).

### Ajouter ou corriger une question

Dans `content/questions.js` : une question = un objet. **La première proposition de `opts` est la bonne réponse**
(le jeu mélange l'ordre). Chaque question doit avoir une référence précise. Quand une personne qui maîtrise le tamoul a
relu une question, mettre `check:{ta:'ok'}` : le badge « tamoul à vérifier » disparaît alors pour cette question.

### Contenu biblique et droits

- Références françaises : Louis Segond 1910 (domaine public). Seules de très courtes citations sont utilisées.
- Les traductions et prononciations tamoules ont été rédigées par Claude et **n'ont pas été validées**.
- Verset mélangé : texte français cité d'après la Louis Segond 1910, à confronter à une édition imprimée ; les 8 versets tamouls suivent la version tamoule traditionnelle de mémoire : **texte et droits à vérifier**.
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

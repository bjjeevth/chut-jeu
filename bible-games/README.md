# Bible Family Games · குடும்ப வேதாகம விளையாட்டுகள்

Plateforme familiale de jeux bibliques multijoueurs, en français et en tamoul.
La télé est le plateau de jeu, chaque joueur répond avec son téléphone (QR code, sans compte ni application).

Adresse (une fois fusionné sur `main`) : https://bjjeevth.github.io/chut-jeu/bible-games/
Page directe du premier jeu : https://bjjeevth.github.io/chut-jeu/bible-games/games/bible-quiz/

Ce dossier est totalement indépendant de Chut !, Kallan ! et Petit Bac : aucun fichier de ces jeux n'est
chargé ni modifié. Les briques techniques éprouvées (relais MQTT, minuteur, sons, voix) y ont été copiées et adaptées.

## État des fonctionnalités

| Élément | État |
| --- | --- |
| Accueil, menu (Accueil, Tous les jeux, Mode soirée, Classements, Paramètres, Aide), intro animée | Terminé, testé |
| Salle : code, QR code, connexion, déconnexion, reconnexion, retrait d'un joueur | Terminé, testé (relais local) |
| Joueur : prénom, avatar, langue FR / tamoul, score, équipe | Terminé, testé |
| Équipes : 0, 2, 3 ou 4, répartition auto équilibrée ou manuelle (toucher un joueur) | Terminé, testé (2 équipes) |
| Minuteur synchronisé (heure de fin fixée par la TV), pause / reprise | Terminé, testé |
| Scores individuels et par équipe, classement avec ex aequo, podium | Terminé, testé |
| Langues : TV en FR, tamoul ou les deux ; chaque téléphone dans sa langue ; prononciation latine ; boutons 🔈 | Terminé ; **textes tamouls non vérifiés** |
| Musique originale générée + effets, volumes séparés, muet | Terminé ; écouté nulle part (tests sans son) |
| Reprise de la salle après rechargement de la page TV | Terminé, testé |
| Double relais HiveMQ + EMQX (comme le correctif de Chut !) | Code en place ; **pas testé sur Internet depuis ici** |
| **Jeu 1 — Bible Quiz** (choix multiple, vrai/faux, indices, image, audio, réponse directe ; bonus x2 ; rapidité) | Terminé, testé |
| Jeux 2 à 8 | Cartes visibles « Bientôt », pas encore développés |
| Mode soirée familiale | Page d'explication, pas encore développé |

## Organisation du code

```
bible-games/
├── index.html              accueil + menu ; devient l'écran TV ou l'écran téléphone
├── shared/
│   ├── style.css           identité visuelle (TV + téléphone)
│   ├── core.js             outils, langues (BFG.LANGS, textes d'interface), avatars, équipes, minuteur affiché
│   ├── net.js              relais temps réel (2 relais MQTT publics, ou ?local entre onglets)
│   ├── audio.js            effets, musique originale, voix (synthèse du navigateur)
│   ├── engine.js           moteur de salle côté TV : joueurs, équipes, phases, minuteur, scores, sauvegarde
│   └── player.js           écran téléphone générique (suit la TV, aucune navigation)
├── games/
│   ├── registry.js         les 8 cartes de jeux
│   └── bible-quiz/
│       ├── game.js         règles et écrans du Bible Quiz
│       └── index.html      page directe du jeu
├── content/
│   └── questions.js        56 questions FR / tamoul / prononciation / références
└── tests/
    └── multi.test.js       test automatique 1 TV + 6 téléphones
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
- Musique et sons : synthétisés dans le navigateur, aucune œuvre protégée.

## Tester

- Sur un seul ordinateur : ouvrir `bible-games/?local` dans un onglet (TV) et `bible-games/?local&p=CODE` dans d'autres.
- Test automatique (1 TV + 6 téléphones, 2 équipes, vrai relais MQTT lancé en local) :

  ```
  npm i playwright mqtt@5.10.1 qrcode-generator@2.0.4 aedes@0.51.3 websocket-stream ws   # dans un dossier à part
  NODE_PATH=<ce dossier>/node_modules node bible-games/tests/multi.test.js
  ```

  Résultat : 80 vérifications (création de salle, QR, connexions, langues, équipes, pause, réponses, double envoi,
  réponse tardive, déconnexion/reconnexion, barème, ex aequo, podium, rechargement de la TV, retrait d'un joueur,
  affichage TV sur téléphone portrait et paysage).

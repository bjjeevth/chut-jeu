# Soirée de jeux : enchaîner plusieurs jeux avec un classement général

Adresse : `soiree/` (https://bjjeevth.github.io/chut-jeu/soiree/ une fois publié), aussi accessible par la carte « 🎉 Soirée de jeux » de l'accueil `jeux/`.

Une soirée, c'est **un seul QR code pour toute la soirée** : les joueurs entrent une fois, puis leurs téléphones suivent la télé de jeu en jeu. Après chaque jeu, la télé affiche le classement général.

## 1. Déroulement pour l'organisateur

1. Ouvrir `soiree/` sur l'appareil affiché sur la télé, puis « Créer une soirée sur cet écran ».
2. La télé affiche le QR code et un code à 5 lettres. Le salon reste ouvert : aucun nombre de joueurs à annoncer, jusqu'à 30 joueurs, arrivées possibles pendant toute la soirée.
3. Composer le programme : ajouter des jeux, changer l'ordre (▲ ▼), en retirer (✕). Jeux disponibles : Kirukkal !, Kallan !, Petit Bac, Chut ! et chacun des 8 jeux de Bible Family Games (12 entrées au total, 12 jeux maximum par soirée).
4. Choisir la langue (« Français uniquement » ou « Bilingue français / tamoul »), les équipes (aucune, 2, 3 ou 4) et le barème de points.
5. « Démarrer la soirée ». Pour chaque jeu : annonce sur la télé, bouton « Lancer ». La télé ouvre le jeu, crée sa salle, et tous les téléphones y entrent seuls avec le prénom de la soirée.
6. Dans le jeu, un bandeau « 🎉 Soirée · jeu 2/5 » reste affiché en bas de la télé, à côté des boutons « HOME » et « Terminer la partie ». Quand la partie est finie, le bouton « 🏁 Classement » clignote : il enregistre le résultat et ramène la télé et les téléphones au classement de la soirée.
7. Depuis le classement : « Jeu suivant », « Pause », « Détail par jeu » ou « Terminer la soirée ». Après le dernier jeu : podium final, puis « Nouvelle soirée avec les mêmes joueurs » ou « Fermer la soirée ».

Durée, nombre de manches et options de chaque jeu se règlent dans le salon du jeu, au moment où il s'ouvre (les écrans de réglage des jeux ne sont pas dupliqués dans la soirée).

## 2. Points de la soirée

Chaque jeu compte ses points à sa façon (100 points par dessin à Kirukkal, 10 par mot au Petit Bac, 2 à 10 par partie à Kallan…). Pour qu'aucun jeu ne pèse plus qu'un autre, **la soirée ne garde que le rang obtenu dans le jeu**.

| Règle | Détail |
|---|---|
| Barème « Standard » (par défaut) | 1er 10, 2e 8, 3e 6, 4e 5, 5e 4, 6e 3, 7e 2, 8e 1, puis 1 point de participation |
| Barème « Serré » | 5, 4, 3, 2, puis 1 point de participation |
| Barème « Podium » | 5, 3, 1, rien ensuite |
| Barème personnalisé | bouton « Régler… » : points par rang et point de participation, avant le démarrage |
| Égalité dans un jeu | même rang, mêmes points ; le joueur suivant saute un rang (1er, 1er, 3e) |
| 0 point dans le jeu | seulement le point de participation |
| Chut ! (coopératif) | mêmes points pour tous les participants : points du 1er × niveaux réussis / niveaux à réussir (au moins le point de participation). La meilleure partie jouée compte |
| Kallan ! | plusieurs manches peuvent être jouées : c'est le cumul affiché à l'écran de fin qui est classé |
| Option « Dernier jeu x2 » | désactivée par défaut |
| Joueur absent d'un jeu | pas de points pour ce jeu, les points déjà acquis sont gardés |
| Joueur arrivé en retard | il entre au prochain jeu (ou selon la règle d'arrivée tardive du jeu en cours) avec 0 point ; les points des autres ne changent pas |
| Jeu passé ou abandonné | aucun point (ou, au choix de l'organisateur, les scores du moment) |
| Classement général | total des points ; à égalité : nombre de jeux gagnés, puis points du dernier jeu ; sinon ex æquo (même rang, victoire partagée) |
| Équipes | moyenne des points par joueur de l'équipe, pour rester juste avec des équipes de tailles différentes |

Les totaux sont toujours **recalculés** à partir des résultats enregistrés jeu par jeu : enregistrer deux fois le même jeu remplace le résultat, il ne s'additionne pas. Un point ne peut donc pas compter deux fois.

Les équipes de la soirée servent au classement par équipes. Les jeux gardent leurs propres équipes internes (Kirukkal, Bible Quiz) : elles ne sont pas imposées par la soirée.

## 3. Architecture

Tout est statique (GitHub Pages), sans serveur à nous. Trois fichiers, dans `soiree/` :

| Fichier | Rôle |
|---|---|
| `core.js` | Catalogue des jeux, barèmes, calcul des points et du classement (fonctions pures, testées avec Node), réseau de la soirée |
| `index.html` | Page de la soirée : écran de la télé (`?tv=CODE`) et écran des téléphones (`?j=CODE`) |
| `bridge.js` | « Pont » inclus dans la page de chaque jeu. Sans `?soiree=CODE` dans l'adresse il ne fait rien |

Les jeux ne sont pas modifiés dans leurs règles. Chaque jeu a reçu : une ligne `<script src="…/soiree/bridge.js" data-game="…">` et une ligne `window.__game = {id, code, state}` qui laisse le pont lire le code de la salle et l'état de fin (Bible Family Games exposait déjà `__bfgHost`). Si `soiree/` est absent, les jeux fonctionnent comme avant.

### La télé est l'autorité

L'état de la soirée (programme, joueurs, équipes, résultats, étape) vit sur l'appareil de la télé, dans `localStorage` (`soiree-host`). Comme tous les jeux sont sur le même site, la page de la soirée et les pages des jeux partagent ce stockage : quand la télé passe dans un jeu, le pont y reprend le rôle d'hôte de la soirée (il continue de répondre aux téléphones, y compris aux retardataires).

### Réseau

Même principe que les jeux : deux relais MQTT publics en parallèle (HiveMQ et EMQX), messages chiffrés de bout en bout par `soiree/canal.js` (voir `SECURITE.md`). La clé de la soirée est dans le QR code de la soirée (après le `#`) ; un joueur qui tape le code la demande à la télé.

- Messages des téléphones vers la télé : `hello`, `hi` toutes les 5 s, `leave`, `get`.
- Télé vers un téléphone : état, `who`, `refused`, `closed`, `recover`.
- Télé vers tous : état complet à chaque changement, battement toutes les 4 s.
- Sujets masqués sous `soireejeu/v2/` : le code de la soirée n'y apparaît pas quand on entre par le QR code.

### Passage d'un jeu à l'autre

1. « Lancer » : la soirée passe en phase `game`, la télé ouvre `…/<jeu>/?soiree=CODE`.
2. Le pont crée la salle du jeu (ou la reprend si la télé a été rechargée), puis publie son code et sa clé (celle du QR code du jeu) dans l'état de la soirée, qui ne circule que chiffré.
3. Chaque téléphone ouvre `…/<jeu>/?p=SALLE&soiree=CODE`. Le pont y recopie l'identité de la soirée (identifiant, prénom, avatar) dans le stockage du jeu, avant que le jeu ne démarre : le joueur entre sans rien retaper, et son identifiant dans le jeu **est** son identifiant de soirée.
4. À la fin, le pont lit le classement du jeu, l'enregistre, ferme la salle du jeu et la télé revient à `soiree/?tv=CODE`. Les téléphones voient la soirée quitter la phase `game` et reviennent seuls.

### Identité

Chaque téléphone garde un identifiant aléatoire de 12 caractères (`soiree-id`). Un joueur qui recharge sa page, ferme son navigateur ou perd le réseau retrouve sa fiche, son équipe et ses points : il n'est jamais recréé. Deux joueurs ne peuvent pas porter le même prénom (le second devient « Léa 2 »), car le prénom sert de repère de secours pour rattacher un résultat.

## 4. Continuité et reprise

| Situation | Ce qui se passe |
|---|---|
| Téléphone rechargé ou réseau coupé | Reconnexion automatique, même identité, mêmes points. S'il était dans un jeu, il y revient |
| Télé rechargée sur la soirée | L'état est relu dans `localStorage`, les téléphones se reconnectent |
| Télé rechargée pendant un jeu | Le pont reprend la même salle (reprise propre à chaque jeu) et la soirée continue |
| Navigateur de la télé fermé | Rouvrir `soiree/` : « Reprendre la soirée CODE » (valable 24 h). Si un jeu était en cours : « Revenir au jeu » ou « Abandonner ce jeu » |
| La télé a tout perdu (autre appareil, stockage effacé) | « 🛟 Récupérer sur cette télé » avec le code : chaque téléphone garde une copie de la soirée et la plus récente est reprise. Le jeu en cours, lui, est à relancer |
| Un des deux relais tombe | L'autre continue, sans action |
| Pause | Bouton « Pause » ; quitter par « HOME » met aussi la soirée en pause |

## 5. Garanties et limites réelles

- **Persistance** : `localStorage` de l'appareil de la télé, plus une copie sur chaque téléphone. Il n'y a pas de base de données. Si la télé et tous les téléphones perdent leur stockage (navigation privée, données effacées), la soirée est perdue. La sauvegarde de la télé expire après 24 h.
- **Récupération depuis un téléphone** : elle fait confiance à la copie du téléphone. Un joueur de mauvaise foi pourrait fournir une copie modifiée. Acceptable en famille, à savoir.
- **Relais publics** : les messages de la soirée sont chiffrés de bout en bout ; les relais ne voient ni les prénoms, ni les points, ni le code (entrée par le QR code). Un joueur qui tape le code à la main le fait passer sur le relais pendant la demande de clé. Détails et limites : `SECURITE.md`.
- **Une seule télé à la fois** : ouvrir la même soirée sur deux écrans en même temps n'est pas prévu.
- **Son** : la salle du jeu est créée automatiquement, sans clic. Certains navigateurs ne lancent la musique du jeu qu'après le premier toucher sur la télé.
- **Joueur entré dans un jeu sans passer par la soirée** (QR code du jeu scanné directement) : il joue, mais ne reçoit pas de points de soirée ; son prénom est signalé « hors soirée ».
- **Réglages des jeux** : la soirée ne règle que la langue. Manches et durées se règlent dans chaque jeu.
- **Tests** : voir `RAPPORT_TESTS.md`. Tout a été vérifié en simulation (Chromium et relais locaux), rien encore sur de vrais téléphones ni sur les relais publics.

## 6. Ajouter un jeu à la soirée

1. Dans `soiree/core.js`, ajouter le jeu à `C.GAMES` (nom, dossier, paramètre du code de salle, nombre minimum de joueurs) et la phase de fin dans `C.extract`.
2. Dans la page du jeu, inclure `bridge.js` avec `data-game="<clé>"` avant le script du jeu et exposer `window.__game = {id, code, state: () => S}` côté télé.
3. Dans `soiree/bridge.js`, indiquer comment créer la salle (`CREATE`) et quelles clés de stockage portent l'identité du joueur.
4. Ajouter un cas dans `tests/unit.test.js` et dans `tests/soiree.test.js`.

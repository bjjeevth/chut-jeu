# Kirukkal ! (கிறுக்கல்) · Dessine et devine

Jeu de dessin familial en français et en tamoul. La télé affiche le dessin en direct, chaque joueur utilise son téléphone (QR code, sans appli ni compte).

Adresse une fois en ligne : https://bjjeevth.github.io/chut-jeu/kirukkal/

## Jouer

1. Sur l'ordinateur (ou le téléphone) branché à la télé : ouvrir l'adresse, toucher **Créer la partie sur cet écran**.
2. Les joueurs scannent le QR code (ou tapent le code à 4 lettres), choisissent leur langue, leur animal et leur prénom.
3. Régler le mode, les équipes, le temps, la difficulté et les catégories, puis **Lancer la partie** (depuis la télé ou le téléphone de l'animateur 👑).

Langues, au choix de chaque joueur : français, tamoul écrit, tamoul en lettres latines, tamoul audio (le joueur répond en touchant des images qui parlent).

Modes : Classique, Relais (en équipes), Duel, À l'aveugle, Défi (une couleur / un seul trait), Enfants (mots faciles, réponses en images).

Difficulté : 8 niveaux de mots, de « Découverte » à « Maître ». L'organisateur choisit Mélange (un mot simple, un moyen, un corsé à chaque tour), Progression (la difficulté monte pendant la partie) ou un niveau précis. Un mot déjà joué ne revient pas tant qu'il reste des mots neufs, même d'une soirée à l'autre sur le même écran télé.

Points : 100 / 75 / 50 / 25 selon la rapidité (niveaux 3-4 ×1,25, niveaux 5-6 ×1,5, niveau 7 ×1,75, niveau 8 ×2), points pour le dessinateur, bonus sans indice, premier, série. Tout se règle dans « ✏️ Modifier ». Les niveaux 6 à 8 donnent 15 à 30 secondes de dessin en plus.

## Mots et traductions

- 1 526 mots dans 26 catégories : inventaire, critères des niveaux et tests dans [CONTENUS_KIRUKKAL.md](../CONTENUS_KIRUKKAL.md).
- Fichier `words.js` : une ligne par mot, `niveau|emoji|français|tamoul|phonétique|statut`, niveau de 1 à 8, plusieurs réponses séparées par des virgules. Le statut dit où en est la traduction tamoule : `t` à traduire, `a` traduit automatiquement, `r` à relire (par défaut), `v` validé par un locuteur.
- Page **Gérer les mots et traductions** (`kirukkal/?admin`) : ajouter, corriger, supprimer des mots, écouter le tamoul, puis **Télécharger words.js** pour remplacer le fichier du site.
- Les traductions tamoules et la phonétique ont été écrites par Claude : toutes sont au statut « à relire ». Une personne qui parle tamoul peut les marquer « validées » une à une dans la page **Gérer les mots**.
- Contrôle automatique après chaque modification (doublons, champs manquants, niveaux) : `node kirukkal/tools/verifier-mots.js`.
- Tests automatisés (simulations) : `node kirukkal/tests/niveaux.test.js`.

## Technique

- Une seule page statique (HTML + JS), hébergée sur GitHub Pages, sans serveur à payer.
- La télé est l'arbitre : elle garde les mots secrets, le chrono, les points ; un mot n'est envoyé qu'au téléphone du dessinateur.
- Temps réel : deux relais MQTT publics en même temps (HiveMQ et EMQX), un message en double est ignoré.
- Reconnexion : un téléphone qui recharge la page retrouve sa place ; si la page de la télé se recharge, « Reprendre la partie » repart en pause.
- Voix tamoule : voix tamoule de l'appareil si elle existe, sinon synthèse en ligne de Google Traduction (service non officiel, peut ne pas marcher partout).

## Tester sur un seul ordinateur

```
cd chut-jeu
python3 -m http.server 8000
```

Ouvrir `http://localhost:8000/kirukkal/?local` dans un onglet (télé), puis `http://localhost:8000/kirukkal/?c=CODE&local` dans d'autres onglets (téléphones). Ajouter `&fast` pour des chronos très courts.

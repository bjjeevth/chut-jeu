# Page 2 : Jeux en famille (un seul écran)

Cinq jeux à jouer en équipes sur **un seul écran** (télévision, ordinateur ou tablette), **sans téléphone** :
l'organisateur saisit les prénoms, les équipes se forment toutes seules et il valide les réponses données à voix haute.

Adresse après publication : https://bjjeevth.github.io/chut-jeu/famille/
On y arrive aussi depuis l'accueil commun (`jeux/`) grâce au choix **📱 Jeux avec téléphones (Page 1) / 📺 Jeux en famille (Page 2)**.

| Jeu | Dossier | Langue du contenu | En bref |
|---|---|---|---|
| 🔍 Logo Mystère | `logo-mystere/` | Français | Un logo se dévoile peu à peu (flou, zoom, pixels, mosaïque, silhouette) ; buzzer ; seconde chance |
| 🎧 Blind Test | `blind-test/` | Français | 5 manches : classique, premières secondes, fredonnement, mélodie transformée, grande finale |
| 🧠 Le Grand Quiz | `grand-quiz/` | Français + tamoul | 3 niveaux (Famille, Challenge, Expert) puis grande finale ; QCM, vrai/faux, image mystère, question piège |
| 🎭 Devine-moi ! | `devine-moi/` | Français + tamoul | Mime express, mots interdits, une seule phrase, dessin à l'écran, défi fou |
| 👁️ Œil de Lynx | `oeil-de-lynx/` | Français + tamoul | Image flash, différence, objet disparu, séquence, scène complexe |

Les menus et boutons sont **toujours en français**. Pour les trois jeux bilingues, l'organisateur choisit dans les réglages
« 🇫🇷 + தமிழ் Bilingue » ou « 🇫🇷 Français uniquement » (aucun tamoul affiché).

## Déroulement commun

1. **Accueil du jeu** : règles en bref, « ▶ Nouvelle partie » ou « ⏯ Reprendre la partie » si une partie a été interrompue (moins de 14 jours).
2. **Joueurs** : ajouter (Entrée), modifier ✏️, retirer ✖, reprendre les joueurs de la dernière fois, clavier à l'écran pour la télécommande. 40 joueurs au plus.
3. **Équipes** : répartition automatique équilibrée (2 à 5 joueurs → 2 équipes ; 6 à 8 → 2 ou 3 ; 9 à 12 → 3 ; 13 et plus → 4),
   choix 2 / 3 / 4 équipes, 🔀 mélanger, déplacer un joueur (clic), renommer une équipe.
4. **Réglages** du jeu (niveau, catégories, nombre de questions, temps, barème de points…), gardés sur l'appareil.
5. **Présentation** : nom, équipes, règles, manches, points, commandes ; test du son pour le Blind Test.
6. **Partie** : chrono visible, équipe qui joue mise en avant, scores animés, buzzer, validation par l'organisateur.
7. **Fin** : podium animé, classement, nombre de bonnes réponses, « 🔁 Rejouer », « 🎲 Jeux en famille », « 🏠 Accueil principal ».

Pendant la partie, **Échap** (ou ⏸) ouvre la pause : reprendre, ✏️ corriger les scores (± points, annuler le dernier point),
revoir les règles, son et affichage, recommencer, terminer et voir le podium, quitter. La partie est sauvegardée après chaque
question : après un rechargement ou une coupure, l'accueil du jeu propose de la reprendre au même endroit.

## Commandes

| Touche | Action |
|---|---|
| Flèches | Se déplacer entre les boutons (télécommande ou clavier) |
| Entrée | Valider le bouton choisi ou l'action principale |
| Échap | Pause / retour |
| Espace | Buzzer (puis choix de l'équipe) ; 1, 2, 3, 4 : buzzer de l'équipe correspondante |
| A B C D | Réponse au quiz et à Œil de Lynx (V / F pour vrai ou faux) |
| O / N | Bonne / mauvaise réponse (validation par l'organisateur) |
| Autres | Indiquées à l'écran à côté de chaque bouton (I indice, S passer, R réécouter, M revoir le mot…) |

Tout se fait aussi à la souris ou au doigt.

## Architecture

```
famille/
  index.html            Page 2 : les 5 cartes de jeu, choix Page 1 / Page 2, état hors ligne
  sw.js                 fonctionnement hors ligne (service worker, portée famille/ uniquement)
  commun/famille.js     socle commun : joueurs, équipes, réglages, présentation, pause, scores, podium, sauvegarde
  commun/famille.css    styles communs (préfixe fx-), pensés pour la télé en paysage et le portrait
  commun/polices/       police Baloo Thambi 2 (latin + tamoul), servie localement, licence OFL
  <jeu>/index.html      page du jeu (styles propres au jeu)
  <jeu>/jeu.js          règles et déroulement du jeu
  <jeu>/*.js            banques de contenus (voir CONTENUS.md)
  outils/               scripts de génération (logos, mots, prononciation tamoule, liste hors ligne)
  tests/                tests automatisés (simulation)
```

Aucun fichier de la Page 1 n'est chargé par la Page 2, et inversement : les deux pages ne partagent que le lien du choix de page.
Chaque jeu de la Page 2 ne dépend que du socle `commun/`.

Un jeu se déclare avec `Famille.jeu({...})` : identité (titre, emoji, couleurs), `reglages`, `presentation(cfg)` et
`async demarrer(api, etat)`. L'objet `api` fournit tout le reste : `etape`, `qui`, `tour`, `minuteur`, `actions`, `buzzer`,
`valider`, `points`, `banniere`, `sauver`, `attendre`, `course`, `surPause`, `surReprise`, `confettis`. Le socle gère seul la pause
(chronos et animations figés), la sauvegarde, la correction des scores et la fin de partie. Ajouter un 6e jeu = un dossier
`famille/<id>/` (copie de `grand-quiz/index.html` pour la structure) + une ligne dans `JEUX` de `famille/index.html`.

Données gardées dans le navigateur (localStorage, préfixe `famille-`) : préférences d'affichage et de son, derniers joueurs,
équipes, réglages de chaque jeu, partie en cours de chaque jeu, contenus déjà joués (pour éviter les répétitions).
« Mes extraits » du Blind Test sont dans IndexedDB (`famille-blind-test`) et ne quittent jamais l'appareil.

## Hors ligne

Après la première visite de la Page 2 (avec Internet), tous les fichiers des 5 jeux sont gardés sur l'appareil : la page affiche
« ✅ Prêt : les jeux fonctionnent même sans Internet sur cet appareil ». Aucun jeu n'appelle de service extérieur
(pas de police Google, pas d'API, pas de streaming). Les voix 🔊 utilisent la synthèse vocale de l'appareil : si l'appareil
n'a pas de voix tamoule, un message le signale et la prononciation écrite reste affichée.

Après toute modification d'un fichier de `famille/`, régénérer la liste et la version du mode hors ligne :

```
node famille/outils/generer-sw.js
```

## Animations réduites

Sur un appareil lent, les animations sont réduites automatiquement (mesure de fluidité au premier lancement). Réglage manuel :
🔊 → « Animations réduites ». La préférence du système « réduire les animations » est aussi respectée.

## Tests

```
node famille/tests/run.js                  # tout (≈ 15 min)
node famille/tests/run.js --tailles=2,20   # parties complètes avec 2 et 20 joueurs seulement
node famille/tests/run.js --sans-parties   # sans les parties complètes
```

Le rapport est écrit dans `famille/tests/RAPPORT.md`, les captures dans `famille/tests/captures/`. Ce sont des **simulations**
(Chromium sans écran piloté par un script). Elles ne remplacent pas la recette réelle ci-dessous.

## Recette réelle à faire (non exécutée à ce jour)

À cocher sur de vrais appareils avant d'annoncer la page aux joueurs :

- [ ] Télé en HDMI depuis un ordinateur : lisibilité à 3 m, plein écran, son.
- [ ] Télé en partage d'écran depuis un téléphone Android et depuis un iPhone (portrait et paysage).
- [ ] Tablette au doigt : dessin de Devine-moi !, boutons, clavier à l'écran.
- [ ] Télécommande ou clavier seul : une partie complète sans souris.
- [ ] Blind Test : test du son, volume, mélodies reconnaissables (à écouter : elles ont été transcrites, pas enregistrées), « Mes extraits » avec un vrai fichier MP3.
- [ ] Coupure d'Internet en pleine partie, puis rechargement : la partie reprend.
- [ ] Relecture du tamoul (quiz, mots, consignes) par un locuteur.

## Limites connues

- Tout le tamoul est « à relire » (voir CONTENUS.md). Les mélodies du Blind Test sont à écouter une fois.
- Pas d'audio fourni pour la musique actuelle (droits) : utiliser « Mes extraits » et la manche de fredonnement.
- Téléphone couché diffusé sur la télé (écran très bas) : sur les questions longues, la zone de jeu défile de quelques dizaines de pixels ; rien n'est coupé.
- Hors ligne : il faut une première visite avec Internet sur chaque appareil.

## Publication

1. Les fichiers sont sur la branche dédiée ; la Pull Request décrit les changements.
2. Après accord explicite de Jackson, fusion sur `main` : GitHub Pages publie automatiquement le site (1 à 2 minutes).
3. Vérifier https://bjjeevth.github.io/chut-jeu/famille/ puis https://bjjeevth.github.io/chut-jeu/jeux/ (choix Page 1 / Page 2).
4. En cas de problème : « Revert » de la Pull Request sur GitHub. La Page 1 ne dépend pas de la Page 2.

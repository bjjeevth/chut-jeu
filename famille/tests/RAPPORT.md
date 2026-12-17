# Rapport des tests automatisés : Page 2 « Jeux en famille »

Généré le 17/12/2026 13:46:45 (heure de Paris) par `node famille/tests/run.js`, durée 10 min.

> **Nature des tests : simulation automatisée.** Chromium sans écran (Playwright) piloté par un script qui joue le rôle de l'organisateur
> (touches, clics, réponses au hasard). Aucun test n'a été fait sur une vraie télévision, un vrai téléphone ou une vraie tablette :
> les tailles d'écran sont simulées, le son n'est pas écouté. Voir la grille de recette réelle dans famille/README.md.

**Bilan : 65 réussis, 0 en échec, sur 65.**

## Page 2

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Accueil : 5 jeux, liens valides, aucune erreur | ✅ réussi | logo-mystere/, blind-test/, grand-quiz/, devine-moi/, oeil-de-lynx/ | 1.5 s |
| Accueil : télécommande / clavier (flèches, Entrée) | ✅ réussi | carte:logo-mystere → carte:blind-test → page:📱 Jeu → page:📺 Jeu → carte:grand-quiz → Entrée ouvre grand-quiz/ | 1.7 s |
| Accueil : badge « Partie en cours » | ✅ réussi | ⏯ Partie en coursFamille, question 2 sur 6 | 0.9 s |

## Page 1 (non-régression)

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Choix Page 1 / Page 2 ajouté, jeux existants présents, aucune erreur | ✅ réussi | 6 jeux : chut, kallan, petit-bac, kirukkal, bible-games, soiree | 2.0 s |
| Flèches entre les jeux inchangées ; ↑ mène au choix de page | ✅ réussi | chut → kallan → chut → ↑ choix:../famille/ → ← choix:./ → ↓ chut | 1.1 s |
| Fichiers existants : seul jeux/index.html modifié, par ajouts uniquement | ✅ réussi | CHANGELOG.md +12/−0, README.md +5/−0, jeux/index.html +32/−0 | 0.0 s |

## Joueurs et équipes

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Ajouter, modifier, supprimer des joueurs (doublon renommé) | ✅ réussi | Zoé, Yanis B, Zoé 2 | 1.8 s |
| Équipes automatiques et commandes, 2 joueurs | ✅ réussi | auto 1/1 ; 2 : 1/1 ; mélange fait | 0.5 s |
| Équipes automatiques et commandes, 5 joueurs | ✅ réussi | auto 3/2 ; 2 : 3/2 ; 3 : 2/2/1 ; 4 : 2/1/1/1 ; mélange fait | 0.5 s |
| Équipes automatiques et commandes, 8 joueurs | ✅ réussi | auto 4/4 ; 2 : 4/4 ; 3 : 3/3/2 ; 4 : 2/2/2/2 ; mélange fait | 0.5 s |
| Équipes automatiques et commandes, 12 joueurs | ✅ réussi | auto 4/4/4 ; 2 : 6/6 ; 3 : 4/4/4 ; 4 : 3/3/3/3 ; mélange fait | 0.5 s |
| Équipes automatiques et commandes, 16 joueurs | ✅ réussi | auto 4/4/4/4 ; 2 : 8/8 ; 3 : 6/5/5 ; 4 : 4/4/4/4 ; mélange fait | 0.6 s |
| Équipes automatiques et commandes, 20 joueurs | ✅ réussi | auto 5/5/5/5 ; 2 : 10/10 ; 3 : 7/7/6 ; 4 : 5/5/5/5 ; mélange fait | 0.6 s |

## Parties complètes

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| blind-test, 2 joueurs | ✅ réussi | 2 équipes (1/1), 12 attributions de points, scores 1100 / 1000, 14 s, 69 actions | 17.9 s |
| blind-test, 5 joueurs | ✅ réussi | 2 équipes (3/2), 12 attributions de points, scores 700 / 1350, 15 s, 73 actions | 19.3 s |
| blind-test, 8 joueurs | ✅ réussi | 2 équipes (4/4), 10 attributions de points, scores 800 / 800, 14 s, 72 actions | 18.4 s |
| blind-test, 12 joueurs | ✅ réussi | 3 équipes (4/4/4), 13 attributions de points, scores 550 / 450 / 950, 21 s, 79 actions | 24.3 s |
| blind-test, 16 joueurs | ✅ réussi | 4 équipes (4/4/4/4), 14 attributions de points, scores 650 / 400 / 650 / 450, 22 s, 85 actions | 25.8 s |
| blind-test, 20 joueurs | ✅ réussi | 4 équipes (5/5/5/5), 12 attributions de points, scores 300 / 550 / 550 / 650, 17 s, 73 actions | 21.0 s |
| devine-moi, 2 joueurs | ✅ réussi | 2 équipes (1/1), 2 attributions de points, scores 150 / 150, 11 s, 55 actions | 14.6 s |
| devine-moi, 5 joueurs | ✅ réussi | 2 équipes (3/2), 6 attributions de points, scores 600 / 300, 11 s, 56 actions | 15.1 s |
| devine-moi, 8 joueurs | ✅ réussi | 2 équipes (4/4), 6 attributions de points, scores 150 / 800, 11 s, 56 actions | 15.2 s |
| devine-moi, 12 joueurs | ✅ réussi | 3 équipes (4/4/4), 8 attributions de points, scores 300 / 450 / 450, 16 s, 81 actions | 20.0 s |
| devine-moi, 16 joueurs | ✅ réussi | 4 équipes (4/4/4/4), 12 attributions de points, scores 650 / 600 / 300 / 350, 22 s, 108 actions | 25.3 s |
| devine-moi, 20 joueurs | ✅ réussi | 4 équipes (5/5/5/5), 11 attributions de points, scores 300 / 350 / 350 / 800, 21 s, 108 actions | 25.3 s |
| grand-quiz, 2 joueurs | ✅ réussi | 2 équipes (1/1), 5 attributions de points, scores 400 / 450, 9 s, 35 actions | 13.0 s |
| grand-quiz, 5 joueurs | ✅ réussi | 2 équipes (3/2), 5 attributions de points, scores 450 / 400, 11 s, 38 actions | 14.6 s |
| grand-quiz, 8 joueurs | ✅ réussi | 2 équipes (4/4), 6 attributions de points, scores 450 / 1025, 8 s, 29 actions | 11.6 s |
| grand-quiz, 12 joueurs | ✅ réussi | 3 équipes (4/4/4), 6 attributions de points, scores 275 / 250 / 800, 11 s, 43 actions | 15.1 s |
| grand-quiz, 16 joueurs | ✅ réussi | 4 équipes (4/4/4/4), 8 attributions de points, scores 300 / 300 / 350 / 250, 15 s, 62 actions | 18.8 s |
| grand-quiz, 20 joueurs | ✅ réussi | 4 équipes (5/5/5/5), 9 attributions de points, scores 0 / 450 / 550 / 625, 19 s, 69 actions | 23.2 s |
| logo-mystere, 2 joueurs | ✅ réussi | 2 équipes (1/1), 8 attributions de points, scores 900 / 0, 11 s, 46 actions | 14.7 s |
| logo-mystere, 5 joueurs | ✅ réussi | 2 équipes (3/2), 9 attributions de points, scores 575 / 500, 9 s, 41 actions | 13.3 s |
| logo-mystere, 8 joueurs | ✅ réussi | 2 équipes (4/4), 9 attributions de points, scores 425 / 450, 14 s, 54 actions | 17.7 s |
| logo-mystere, 12 joueurs | ✅ réussi | 3 équipes (4/4/4), 10 attributions de points, scores 450 / 300 / 375, 10 s, 44 actions | 14.1 s |
| logo-mystere, 16 joueurs | ✅ réussi | 4 équipes (4/4/4/4), 10 attributions de points, scores 250 / 300 / 500 / 125, 12 s, 46 actions | 16.0 s |
| logo-mystere, 20 joueurs | ✅ réussi | 4 équipes (5/5/5/5), 10 attributions de points, scores 275 / 425 / 0 / 250, 17 s, 65 actions | 20.8 s |
| oeil-de-lynx, 2 joueurs | ✅ réussi | 2 équipes (1/1), 3 attributions de points, scores 100 / 300, 62 s, 316 actions | 65.8 s |
| oeil-de-lynx, 5 joueurs | ✅ réussi | 2 équipes (3/2), 3 attributions de points, scores 350 / 150, 62 s, 311 actions | 65.7 s |
| oeil-de-lynx, 8 joueurs | ✅ réussi | 2 équipes (4/4), 1 attributions de points, scores 200 / 0, 63 s, 315 actions | 67.0 s |
| oeil-de-lynx, 12 joueurs | ✅ réussi | 3 équipes (4/4/4), 6 attributions de points, scores 0 / 525 / 475, 67 s, 328 actions | 71.0 s |
| oeil-de-lynx, 16 joueurs | ✅ réussi | 4 équipes (4/4/4/4), 7 attributions de points, scores 900 / 200 / 100 / 0, 68 s, 328 actions | 71.5 s |
| oeil-de-lynx, 20 joueurs | ✅ réussi | 4 équipes (5/5/5/5), 9 attributions de points, scores 575 / 250 / 100 / 500, 70 s, 335 actions | 74.0 s |

## Pendant la partie

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Pause (Échap) : chrono arrêté, puis reprise | ✅ réussi | chrono 29 s figé pendant 2,6 s, puis 27 s après la reprise | 8.0 s |
| Correction des scores par l'organisateur (+50, puis annulation) | ✅ réussi | équipe 2 : 0 → 50 (+50), +25 annulé → 50 | 2.2 s |
| Sauvegarde : rechargement de la page puis reprise | ✅ réussi | scores 0 / 50 et question 0 retrouvés | 2.8 s |
| Terminer, puis Rejouer (scores remis à zéro) et boutons de retour | ✅ réussi | podium, Rejouer → 0 / 0, « Jeux en famille » → famille/, « Accueil principal » → jeux/ | 4.9 s |

## Langues

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| grand-quiz : Français uniquement (aucun tamoul affiché) | ✅ réussi | 10 écrans observés, tamoul visible sur 0 | 10.8 s |
| grand-quiz : Bilingue (tamoul présent, boutons en français) | ✅ réussi | 10 écrans observés, tamoul visible sur 10 | 11.9 s |
| devine-moi : Français uniquement (aucun tamoul affiché) | ✅ réussi | 9 écrans observés, tamoul visible sur 0 | 11.4 s |
| devine-moi : Bilingue (tamoul présent, boutons en français) | ✅ réussi | 9 écrans observés, tamoul visible sur 9 | 11.6 s |
| oeil-de-lynx : Français uniquement (aucun tamoul affiché) | ✅ réussi | 10 écrans observés, tamoul visible sur 0 | 11.5 s |
| oeil-de-lynx : Bilingue (tamoul présent, boutons en français) | ✅ réussi | 10 écrans observés, tamoul visible sur 7 | 11.5 s |

## Contenus

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Devine-moi : « Cacher le mot » fait disparaître le mot de l'écran | ✅ réussi | « Vikram » / « விக்ரம் » absent de la page après « Cacher » | 2.3 s |
| Blind Test : « Cacher le titre » (fredonnement) fait disparaître le titre | ✅ réussi | « Il est cinq heures, Paris s'éveille » absent de la page après « Cacher » | 2.1 s |
| Blind Test : « Mes extraits » (fichier ajouté, gardé après rechargement) | ✅ réussi | Chanson test / Artiste Essai / perso / 0 | 2.0 s |
| Banques de contenus chargées | ✅ réussi | logos 151, questions 167, mots 691, listes de mots interdits 148, mélodies 48, titres à fredonner 134 | 0.2 s |

## Écrans

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| logo-mystere : 6 tailles d'écran (rien ne déborde, boutons visibles) | ✅ réussi | 1920×1080, 1280×720, 1024×768, 768×1024, 390×844, 844×390 ; zone de jeu à faire défiler (premier écran du jeu) : 844×390 : 5 px à faire défiler | 6.1 s |
| grand-quiz : 6 tailles d'écran (rien ne déborde, boutons visibles) | ✅ réussi | 1920×1080, 1280×720, 1024×768, 768×1024, 390×844, 844×390 ; tout tient sans défiler | 6.1 s |
| devine-moi : 6 tailles d'écran (rien ne déborde, boutons visibles) | ✅ réussi | 1920×1080, 1280×720, 1024×768, 768×1024, 390×844, 844×390 ; zone de jeu à faire défiler (premier écran du jeu) : 844×390 : 42 px à faire défiler | 6.1 s |
| oeil-de-lynx : 6 tailles d'écran (rien ne déborde, boutons visibles) | ✅ réussi | 1920×1080, 1280×720, 1024×768, 768×1024, 390×844, 844×390 ; zone de jeu à faire défiler (premier écran du jeu) : 844×390 : 39 px à faire défiler | 6.0 s |
| blind-test : 6 tailles d'écran (rien ne déborde, boutons visibles) | ✅ réussi | 1920×1080, 1280×720, 1024×768, 768×1024, 390×844, 844×390 ; tout tient sans défiler | 6.0 s |

## Hors ligne

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Après une première visite, la Page 2 et les 5 jeux s'ouvrent sans réseau | ✅ réussi | ✅ Prêt : les jeux fonctionnent même sans Internet sur cet appareil. — ouverts sans réseau : page 2, logo-mystere, grand-quiz, devine-moi, oeil-de-lynx, blind-test ; partie complète du Grand Quiz jouée hors ligne ; police locale chargée | 7.8 s |
| Aucune requête vers un autre site pendant tous les tests | ✅ réussi | aucune | 0.0 s |

## Affichage

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Animations réduites : réglage appliqué | ✅ réussi | jeu et page 2 en animations réduites | 0.2 s |

## Erreurs JavaScript relevées

Aucune.

## Captures

Dans famille/tests/captures/ (prises pendant ces simulations).

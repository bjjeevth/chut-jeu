# Rapport des tests automatisés : Page 2 « Jeux en famille »

Généré le 18/12/2026 20:07:01 (heure de Paris) par `node famille/tests/run.js`, durée 10 min.

> **Nature des tests : simulation automatisée.** Chromium sans écran (Playwright) piloté par un script qui joue le rôle de l'organisateur
> (touches, clics, réponses au hasard). Aucun test n'a été fait sur une vraie télévision, un vrai téléphone ou une vraie tablette :
> les tailles d'écran sont simulées, le son n'est pas écouté. Voir la grille de recette réelle dans famille/README.md.

**Bilan : 64 réussis, 1 en échec, sur 65.**

## Page 2

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Accueil : 5 jeux, liens valides, aucune erreur | ✅ réussi | logo-mystere/, blind-test/, grand-quiz/, devine-moi/, oeil-de-lynx/ | 1.5 s |
| Accueil : télécommande / clavier (flèches, Entrée) | ✅ réussi | carte:logo-mystere → carte:blind-test → page:📱 Jeu → page:📺 Jeu → carte:grand-quiz → Entrée ouvre grand-quiz/ | 1.9 s |
| Accueil : badge « Partie en cours » | ✅ réussi | ⏯ Partie en coursFamille, question 2 sur 6 | 1.0 s |

## Page 1 (non-régression)

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Choix Page 1 / Page 2 ajouté, jeux existants présents, aucune erreur | ✅ réussi | 6 jeux : chut, kallan, petit-bac, kirukkal, bible-games, soiree | 2.1 s |
| Flèches entre les jeux inchangées ; ↑ mène au choix de page | ✅ réussi | chut → kallan → chut → ↑ choix:../famille/ → ← choix:./ → ↓ chut | 1.2 s |
| Fichiers existants : seul jeux/index.html modifié, par ajouts uniquement | ❌ échec | autre fichier de code modifié : tests/canal.test.js, tests/famille-telephones.test.js, tests/preuves/famille-tel-01-qr.jpg, tests/preuves/famille-tel-01-telephone.jpg, tests/preuves/famille-tel-03-chacun-pour-soi.jpg, tests/preuves/famille-tel-04-buzzer.jpg, tests/preuves/famille-tel-06-reponses.jpg, tests/preuves/famille-tel-07-podium.jpg, tests/preuves/famille-tel-08-mot-secret.jpg, tests/preuves/famille-tel-08-tele-attente.jpg, tests/preuves/famille-tel-10-dessin-tele.jpg, tests/preuves/famille-tel-10-dessin-telephone.jpg, tests/preuves/famille-tel-12-video-tele.jpg, tests/preuves/famille-tel-12-video-telephone.jpg, tests/preuves/famille-tel-17-iphone.jpg, tests/preuves/famille-tel-17-landscape.jpg, tests/preuves/famille-tel-17-small.jpg, tests/report.js, tests/results/canal.json, tests/results/famille-telephones.json, tests/run.js | 0.1 s |

## Joueurs et équipes

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Ajouter, modifier, supprimer des joueurs (doublon renommé) | ✅ réussi | Zoé, Yanis B, Zoé 2 | 2.1 s |
| Équipes automatiques et commandes, 2 joueurs | ✅ réussi | auto 1/1 ; 2 : 1/1 ; mélange identique (hasard) | 0.8 s |
| Équipes automatiques et commandes, 5 joueurs | ✅ réussi | auto 3/2 ; 2 : 3/2 ; 3 : 2/2/1 ; 4 : 2/1/1/1 ; mélange fait | 0.9 s |
| Équipes automatiques et commandes, 8 joueurs | ✅ réussi | auto 4/4 ; 2 : 4/4 ; 3 : 3/3/2 ; 4 : 2/2/2/2 ; mélange fait | 0.9 s |
| Équipes automatiques et commandes, 12 joueurs | ✅ réussi | auto 4/4/4 ; 2 : 6/6 ; 3 : 4/4/4 ; 4 : 3/3/3/3 ; mélange fait | 0.9 s |
| Équipes automatiques et commandes, 16 joueurs | ✅ réussi | auto 4/4/4/4 ; 2 : 8/8 ; 3 : 6/5/5 ; 4 : 4/4/4/4 ; mélange fait | 0.9 s |
| Équipes automatiques et commandes, 20 joueurs | ✅ réussi | auto 5/5/5/5 ; 2 : 10/10 ; 3 : 7/7/6 ; 4 : 5/5/5/5 ; mélange fait | 1.0 s |

## Parties complètes

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| blind-test, 2 joueurs | ✅ réussi | 2 équipes (1/1), 17 attributions de points, scores 1050 / 1600, 19 s, 76 actions | 22.8 s |
| blind-test, 5 joueurs | ✅ réussi | 2 équipes (3/2), 13 attributions de points, scores 1150 / 1050, 15 s, 67 actions | 19.4 s |
| blind-test, 8 joueurs | ✅ réussi | 2 équipes (4/4), 10 attributions de points, scores 900 / 600, 22 s, 82 actions | 26.2 s |
| blind-test, 12 joueurs | ✅ réussi | 3 équipes (4/4/4), 11 attributions de points, scores 650 / 200 / 800, 16 s, 73 actions | 20.0 s |
| blind-test, 16 joueurs | ✅ réussi | 4 équipes (4/4/4/4), 14 attributions de points, scores 300 / 1050 / 550 / 300, 18 s, 76 actions | 22.2 s |
| blind-test, 20 joueurs | ✅ réussi | 4 équipes (5/5/5/5), 14 attributions de points, scores 100 / 450 / 450 / 1400, 15 s, 66 actions | 18.8 s |
| devine-moi, 2 joueurs | ✅ réussi | 2 équipes (1/1), 16 attributions de points, scores 1250 / 1250, 12 s, 57 actions | 16.4 s |
| devine-moi, 5 joueurs | ✅ réussi | 2 équipes (3/2), 9 attributions de points, scores 750 / 650, 12 s, 57 actions | 16.2 s |
| devine-moi, 8 joueurs | ✅ réussi | 2 équipes (4/4), 5 attributions de points, scores 450 / 350, 12 s, 56 actions | 16.1 s |
| devine-moi, 12 joueurs | ✅ réussi | 3 équipes (4/4/4), 12 attributions de points, scores 750 / 450 / 600, 18 s, 82 actions | 21.7 s |
| devine-moi, 16 joueurs | ✅ réussi | 4 équipes (4/4/4/4), 10 attributions de points, scores 500 / 300 / 500 / 350, 23 s, 108 actions | 26.7 s |
| devine-moi, 20 joueurs | ✅ réussi | 4 équipes (5/5/5/5), 12 attributions de points, scores 300 / 650 / 600 / 350, 23 s, 108 actions | 27.0 s |
| grand-quiz, 2 joueurs | ✅ réussi | 2 équipes (1/1), 3 attributions de points, scores 600 / 0, 9 s, 31 actions | 12.9 s |
| grand-quiz, 5 joueurs | ✅ réussi | 2 équipes (3/2), 1 attributions de points, scores 0 / 75, 8 s, 32 actions | 12.3 s |
| grand-quiz, 8 joueurs | ✅ réussi | 2 équipes (4/4), 2 attributions de points, scores 650 / 0, 10 s, 36 actions | 14.1 s |
| grand-quiz, 12 joueurs | ✅ réussi | 3 équipes (4/4/4), 6 attributions de points, scores 150 / 600 / 425, 17 s, 57 actions | 20.9 s |
| grand-quiz, 16 joueurs | ✅ réussi | 4 équipes (4/4/4/4), 9 attributions de points, scores 925 / 350 / 200 / 450, 18 s, 64 actions | 22.2 s |
| grand-quiz, 20 joueurs | ✅ réussi | 4 équipes (5/5/5/5), 7 attributions de points, scores 350 / 550 / 450 / 250, 17 s, 58 actions | 20.7 s |
| logo-mystere, 2 joueurs | ✅ réussi | 2 équipes (1/1), 7 attributions de points, scores 200 / 525, 12 s, 51 actions | 16.4 s |
| logo-mystere, 5 joueurs | ✅ réussi | 2 équipes (3/2), 10 attributions de points, scores 625 / 575, 11 s, 42 actions | 15.4 s |
| logo-mystere, 8 joueurs | ✅ réussi | 2 équipes (4/4), 8 attributions de points, scores 525 / 375, 9 s, 43 actions | 14.2 s |
| logo-mystere, 12 joueurs | ✅ réussi | 3 équipes (4/4/4), 9 attributions de points, scores 0 / 400 / 500, 14 s, 55 actions | 18.0 s |
| logo-mystere, 16 joueurs | ✅ réussi | 4 équipes (4/4/4/4), 10 attributions de points, scores 250 / 350 / 125 / 100, 20 s, 69 actions | 23.8 s |
| logo-mystere, 20 joueurs | ✅ réussi | 4 équipes (5/5/5/5), 10 attributions de points, scores 375 / 450 / 200 / 0, 10 s, 46 actions | 14.3 s |
| oeil-de-lynx, 2 joueurs | ✅ réussi | 2 équipes (1/1), 6 attributions de points, scores 500 / 500, 61 s, 305 actions | 65.0 s |
| oeil-de-lynx, 5 joueurs | ✅ réussi | 2 équipes (3/2), 3 attributions de points, scores 300 / 150, 66 s, 314 actions | 70.0 s |
| oeil-de-lynx, 8 joueurs | ✅ réussi | 2 équipes (4/4), 4 attributions de points, scores 300 / 250, 67 s, 316 actions | 71.6 s |
| oeil-de-lynx, 12 joueurs | ✅ réussi | 3 équipes (4/4/4), 8 attributions de points, scores 775 / 475 / 150, 66 s, 315 actions | 70.1 s |
| oeil-de-lynx, 16 joueurs | ✅ réussi | 4 équipes (4/4/4/4), 7 attributions de points, scores 200 / 425 / 250 / 150, 73 s, 336 actions | 77.1 s |
| oeil-de-lynx, 20 joueurs | ✅ réussi | 4 équipes (5/5/5/5), 4 attributions de points, scores 0 / 0 / 875 / 0, 68 s, 325 actions | 71.9 s |

## Pendant la partie

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Pause (Échap) : chrono arrêté, puis reprise | ✅ réussi | chrono 29 s figé pendant 2,6 s, puis 27 s après la reprise | 8.5 s |
| Correction des scores par l'organisateur (+50, puis annulation) | ✅ réussi | équipe 2 : 0 → 50 (+50), +25 annulé → 50 | 2.1 s |
| Sauvegarde : rechargement de la page puis reprise | ✅ réussi | scores 0 / 50 et question 0 retrouvés | 2.9 s |
| Terminer, puis Rejouer (scores remis à zéro) et boutons de retour | ✅ réussi | podium, Rejouer → 0 / 0, « Jeux en famille » → famille/, « Accueil principal » → jeux/ | 6.2 s |

## Langues

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| grand-quiz : Français uniquement (aucun tamoul affiché) | ✅ réussi | 10 écrans observés, tamoul visible sur 0 | 12.2 s |
| grand-quiz : Bilingue (tamoul présent, boutons en français) | ✅ réussi | 10 écrans observés, tamoul visible sur 10 | 12.2 s |
| devine-moi : Français uniquement (aucun tamoul affiché) | ✅ réussi | 9 écrans observés, tamoul visible sur 0 | 12.2 s |
| devine-moi : Bilingue (tamoul présent, boutons en français) | ✅ réussi | 9 écrans observés, tamoul visible sur 9 | 12.2 s |
| oeil-de-lynx : Français uniquement (aucun tamoul affiché) | ✅ réussi | 10 écrans observés, tamoul visible sur 0 | 11.8 s |
| oeil-de-lynx : Bilingue (tamoul présent, boutons en français) | ✅ réussi | 10 écrans observés, tamoul visible sur 8 | 12.1 s |

## Contenus

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Devine-moi : « Cacher le mot » fait disparaître le mot de l'écran | ✅ réussi | « Le Roi Lion » / « தி லயன் கிங் » absent de la page après « Cacher » | 2.7 s |
| Blind Test : « Cacher le titre » (fredonnement) fait disparaître le titre | ✅ réussi | « Je t'emmène au vent » absent de la page après « Cacher » | 2.7 s |
| Blind Test : « Mes extraits » (fichier ajouté, gardé après rechargement) | ✅ réussi | Chanson test / Artiste Essai / perso / 0 | 2.4 s |
| Banques de contenus chargées | ✅ réussi | logos 151, questions 167, mots 691, listes de mots interdits 148, mélodies 48, titres à fredonner 134 | 0.5 s |

## Écrans

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| logo-mystere : 6 tailles d'écran (rien ne déborde, boutons visibles) | ✅ réussi | 1920×1080, 1280×720, 1024×768, 768×1024, 390×844, 844×390 ; zone de jeu à faire défiler (premier écran du jeu) : 844×390 : 5 px à faire défiler | 6.5 s |
| grand-quiz : 6 tailles d'écran (rien ne déborde, boutons visibles) | ✅ réussi | 1920×1080, 1280×720, 1024×768, 768×1024, 390×844, 844×390 ; tout tient sans défiler | 6.4 s |
| devine-moi : 6 tailles d'écran (rien ne déborde, boutons visibles) | ✅ réussi | 1920×1080, 1280×720, 1024×768, 768×1024, 390×844, 844×390 ; zone de jeu à faire défiler (premier écran du jeu) : 844×390 : 42 px à faire défiler | 6.5 s |
| oeil-de-lynx : 6 tailles d'écran (rien ne déborde, boutons visibles) | ✅ réussi | 1920×1080, 1280×720, 1024×768, 768×1024, 390×844, 844×390 ; zone de jeu à faire défiler (premier écran du jeu) : 844×390 : 39 px à faire défiler | 6.5 s |
| blind-test : 6 tailles d'écran (rien ne déborde, boutons visibles) | ✅ réussi | 1920×1080, 1280×720, 1024×768, 768×1024, 390×844, 844×390 ; tout tient sans défiler | 6.5 s |

## Hors ligne

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Après une première visite, la Page 2 et les 5 jeux s'ouvrent sans réseau | ✅ réussi | ✅ Prêt : les jeux fonctionnent même sans Internet sur cet appareil. — ouverts sans réseau : page 2, logo-mystere, grand-quiz, devine-moi, oeil-de-lynx, blind-test ; partie complète du Grand Quiz jouée hors ligne ; police locale chargée | 10.9 s |
| Aucune requête vers un autre site pendant tous les tests | ✅ réussi | aucune | 0.0 s |

## Affichage

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Animations réduites : réglage appliqué | ✅ réussi | jeu et page 2 en animations réduites | 0.4 s |

## Erreurs JavaScript relevées

- http://127.0.0.1:46353/chut-jeu/famille/ (console) : Failed to load resource: net::ERR_INTERNET_DISCONNECTED

## Captures

Dans famille/tests/captures/ (prises pendant ces simulations).

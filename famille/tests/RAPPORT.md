# Rapport des tests automatisés : Page 2 « Jeux en famille »

Généré le 18/12/2026 17:45:11 (heure de Paris) par `node famille/tests/run.js`, durée 10 min.

> **Nature des tests : simulation automatisée.** Chromium sans écran (Playwright) piloté par un script qui joue le rôle de l'organisateur
> (touches, clics, réponses au hasard). Aucun test n'a été fait sur une vraie télévision, un vrai téléphone ou une vraie tablette :
> les tailles d'écran sont simulées, le son n'est pas écouté. Voir la grille de recette réelle dans famille/README.md.

**Bilan : 64 réussis, 1 en échec, sur 65.**

## Page 2

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Accueil : 5 jeux, liens valides, aucune erreur | ✅ réussi | logo-mystere/, blind-test/, grand-quiz/, devine-moi/, oeil-de-lynx/ | 1.5 s |
| Accueil : télécommande / clavier (flèches, Entrée) | ✅ réussi | carte:logo-mystere → carte:blind-test → page:📱 Jeu → page:📺 Jeu → carte:grand-quiz → Entrée ouvre grand-quiz/ | 1.8 s |
| Accueil : badge « Partie en cours » | ✅ réussi | ⏯ Partie en coursFamille, question 2 sur 6 | 0.9 s |

## Page 1 (non-régression)

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Choix Page 1 / Page 2 ajouté, jeux existants présents, aucune erreur | ✅ réussi | 6 jeux : chut, kallan, petit-bac, kirukkal, bible-games, soiree | 2.1 s |
| Flèches entre les jeux inchangées ; ↑ mène au choix de page | ✅ réussi | chut → kallan → chut → ↑ choix:../famille/ → ← choix:./ → ↓ chut | 1.1 s |
| Fichiers existants : seul jeux/index.html modifié, par ajouts uniquement | ❌ échec | autre fichier de code modifié : acces/acces.js, acces/config.js, acces/nouveau-code.html, bible-games/index.html, bible-games/shared/canal.js, bible-games/shared/engine.js, bible-games/shared/net.js, bible-games/tests/games.test.js, canal.js, chut/index.html, index.html, jeux/index.html, kallan/canal.js, kallan/game.js, kallan/index.html, kirukkal/canal.js, kirukkal/index.html, petit-bac/canal.js, petit-bac/index.html, soiree/bridge.js, soiree/canal.js, soiree/core.js, soiree/index.html, tests/acces.test.js, tests/canal.test.js, tests/corrections.json, tests/intrusion.test.js, tests/lib/acces.js, tests/lib/games.js, tests/lib/h.js, tests/organisateur.test.js, tests/preuves/ACC-ECR-1366.jpg, tests/preuves/ACC-ECR-1920.jpg, tests/preuves/ACC-ECR-PAYS.jpg, tests/preuves/ACC-ECR-PORT.jpg, tests/preuves/BFG-CH-02-salon.jpg, tests/preuves/BFG-CH-05-fin.jpg, tests/preuves/BFG-CH-05-salon.jpg, tests/preuves/BFG-CH-10-fin.jpg, tests/preuves/BFG-CH-10-salon.jpg, tests/preuves/BFG-CH-20-fin.jpg, tests/preuves/BFG-CH-20-salon.jpg, tests/preuves/BFG-CH-30-salon.jpg, tests/preuves/BFG-ECR-TEL-iphone-partie.jpg, tests/preuves/BFG-ECR-TEL-iphone-salon.jpg, tests/preuves/BFG-ECR-TEL-landscape-partie.jpg, tests/preuves/BFG-ECR-TEL-landscape-salon.jpg, tests/preuves/BFG-ECR-TEL-phone-partie.jpg, tests/preuves/BFG-ECR-TEL-phone-salon.jpg, tests/preuves/BFG-ECR-TEL-small-partie.jpg, tests/preuves/BFG-ECR-TEL-small-salon.jpg, tests/preuves/BFG-ECR-TEL-tablet-partie.jpg, tests/preuves/BFG-ECR-TEL-tablet-salon.jpg, tests/preuves/BFG-ECR-TV-1366-partie.jpg, tests/preuves/BFG-ECR-TV-1366-salon.jpg, tests/preuves/BFG-ECR-TV-1920-partie.jpg, tests/preuves/BFG-ECR-TV-1920-salon.jpg, tests/preuves/BFG-ECR-TV-PAYS-partie.jpg, tests/preuves/BFG-ECR-TV-PAYS-salon.jpg, tests/preuves/BFG-ECR-TV-PORT-partie.jpg, tests/preuves/BFG-ECR-TV-PORT-salon.jpg, tests/preuves/BFG-SEC-02-tv.jpg, tests/preuves/CHU-CH-02-salon.jpg, tests/preuves/CHU-CH-05-salon.jpg, tests/preuves/CHU-CH-10-salon.jpg, tests/preuves/CHU-CH-20-salon.jpg, tests/preuves/CHU-CH-30-salon.jpg, tests/preuves/CHU-ECR-TEL-iphone-partie.jpg, tests/preuves/CHU-ECR-TEL-iphone-salon.jpg, tests/preuves/CHU-ECR-TEL-landscape-partie.jpg, tests/preuves/CHU-ECR-TEL-landscape-salon.jpg, tests/preuves/CHU-ECR-TEL-phone-partie.jpg, tests/preuves/CHU-ECR-TEL-phone-salon.jpg, tests/preuves/CHU-ECR-TEL-small-partie.jpg, tests/preuves/CHU-ECR-TEL-small-salon.jpg, tests/preuves/CHU-ECR-TEL-tablet-partie.jpg, tests/preuves/CHU-ECR-TEL-tablet-salon.jpg, tests/preuves/CHU-ECR-TV-1366-partie.jpg, tests/preuves/CHU-ECR-TV-1366-salon.jpg, tests/preuves/CHU-ECR-TV-1920-partie.jpg, tests/preuves/CHU-ECR-TV-1920-salon.jpg, tests/preuves/CHU-ECR-TV-PAYS-partie.jpg, tests/preuves/CHU-ECR-TV-PAYS-salon.jpg, tests/preuves/CHU-ECR-TV-PORT-partie.jpg, tests/preuves/CHU-ECR-TV-PORT-salon.jpg, tests/preuves/CHU-SEC-02-tv.jpg, tests/preuves/KAL-CH-05-salon.jpg, tests/preuves/KAL-CH-10-salon.jpg, tests/preuves/KAL-CH-20-salon.jpg, tests/preuves/KAL-CH-30-salon.jpg, tests/preuves/KAL-ECR-TEL-iphone-partie.jpg, tests/preuves/KAL-ECR-TEL-iphone-salon.jpg, tests/preuves/KAL-ECR-TEL-landscape-partie.jpg, tests/preuves/KAL-ECR-TEL-landscape-salon.jpg, tests/preuves/KAL-ECR-TEL-phone-partie.jpg, tests/preuves/KAL-ECR-TEL-phone-salon.jpg, tests/preuves/KAL-ECR-TEL-small-partie.jpg, tests/preuves/KAL-ECR-TEL-small-salon.jpg, tests/preuves/KAL-ECR-TEL-tablet-partie.jpg, tests/preuves/KAL-ECR-TEL-tablet-salon.jpg, tests/preuves/KAL-ECR-TV-1366-partie.jpg, tests/preuves/KAL-ECR-TV-1366-salon.jpg, tests/preuves/KAL-ECR-TV-1920-partie.jpg, tests/preuves/KAL-ECR-TV-1920-salon.jpg, tests/preuves/KAL-ECR-TV-PAYS-partie.jpg, tests/preuves/KAL-ECR-TV-PAYS-salon.jpg, tests/preuves/KAL-ECR-TV-PORT-partie.jpg, tests/preuves/KAL-ECR-TV-PORT-salon.jpg, tests/preuves/KAL-SEC-02-tv.jpg, tests/preuves/KIR-CH-02-salon.jpg, tests/preuves/KIR-CH-05-fin.jpg, tests/preuves/KIR-CH-05-salon.jpg, tests/preuves/KIR-CH-10-fin.jpg, tests/preuves/KIR-CH-10-salon.jpg, tests/preuves/KIR-CH-20-fin.jpg, tests/preuves/KIR-CH-20-salon.jpg, tests/preuves/KIR-CH-30-salon.jpg, tests/preuves/KIR-ECR-TEL-iphone-partie.jpg, tests/preuves/KIR-ECR-TEL-iphone-salon.jpg, tests/preuves/KIR-ECR-TEL-landscape-partie.jpg, tests/preuves/KIR-ECR-TEL-landscape-salon.jpg, tests/preuves/KIR-ECR-TEL-phone-partie.jpg, tests/preuves/KIR-ECR-TEL-phone-salon.jpg, tests/preuves/KIR-ECR-TEL-small-partie.jpg, tests/preuves/KIR-ECR-TEL-small-salon.jpg, tests/preuves/KIR-ECR-TEL-tablet-partie.jpg, tests/preuves/KIR-ECR-TEL-tablet-salon.jpg, tests/preuves/KIR-ECR-TV-1366-partie.jpg, tests/preuves/KIR-ECR-TV-1366-salon.jpg, tests/preuves/KIR-ECR-TV-1920-partie.jpg, tests/preuves/KIR-ECR-TV-1920-salon.jpg, tests/preuves/KIR-ECR-TV-PAYS-partie.jpg, tests/preuves/KIR-ECR-TV-PAYS-salon.jpg, tests/preuves/KIR-ECR-TV-PORT-partie.jpg, tests/preuves/KIR-ECR-TV-PORT-salon.jpg, tests/preuves/KIR-SEC-02-tv.jpg, tests/preuves/PBA-CH-02-salon.jpg, tests/preuves/PBA-CH-05-salon.jpg, tests/preuves/PBA-CH-10-salon.jpg, tests/preuves/PBA-CH-20-salon.jpg, tests/preuves/PBA-CH-30-salon.jpg, tests/preuves/PBA-ECR-TEL-iphone-partie.jpg, tests/preuves/PBA-ECR-TEL-iphone-salon.jpg, tests/preuves/PBA-ECR-TEL-landscape-partie.jpg, tests/preuves/PBA-ECR-TEL-landscape-salon.jpg, tests/preuves/PBA-ECR-TEL-phone-partie.jpg, tests/preuves/PBA-ECR-TEL-phone-salon.jpg, tests/preuves/PBA-ECR-TEL-small-partie.jpg, tests/preuves/PBA-ECR-TEL-small-salon.jpg, tests/preuves/PBA-ECR-TEL-tablet-partie.jpg, tests/preuves/PBA-ECR-TEL-tablet-salon.jpg, tests/preuves/PBA-ECR-TV-1366-partie.jpg, tests/preuves/PBA-ECR-TV-1366-salon.jpg, tests/preuves/PBA-ECR-TV-1920-partie.jpg, tests/preuves/PBA-ECR-TV-1920-salon.jpg, tests/preuves/PBA-ECR-TV-PAYS-partie.jpg, tests/preuves/PBA-ECR-TV-PAYS-salon.jpg, tests/preuves/PBA-ECR-TV-PORT-partie.jpg, tests/preuves/PBA-ECR-TV-PORT-salon.jpg, tests/preuves/PBA-SEC-02-tv.jpg, tests/preuves/SOI-01-salon-vide.jpg, tests/preuves/SOI-06-salon-programme.jpg, tests/preuves/SOI-07-annonce-jeu.jpg, tests/preuves/SOI-08-chut-salon.jpg, tests/preuves/SOI-09-classement-apres-chut.jpg, tests/preuves/SOI-09-telephone-classement.jpg, tests/preuves/SOI-13-classement-apres-petit-bac.jpg, tests/preuves/SOI-14-classement-apres-kallan.jpg, tests/preuves/SOI-16-classement-apres-kirukkal.jpg, tests/preuves/SOI-18-podium-final.jpg, tests/preuves/SOI-18-telephone-final.jpg, tests/preuves/SOI-19-detail-par-jeu.jpg, tests/preuves/SOI-ECR-TEL-landscape-annonce.jpg, tests/preuves/SOI-ECR-TEL-landscape-classement.jpg, tests/preuves/SOI-ECR-TEL-landscape-podium.jpg, tests/preuves/SOI-ECR-TEL-landscape-salon.jpg, tests/preuves/SOI-ECR-TEL-phone-annonce.jpg, tests/preuves/SOI-ECR-TEL-phone-classement.jpg, tests/preuves/SOI-ECR-TEL-phone-podium.jpg, tests/preuves/SOI-ECR-TEL-phone-salon.jpg, tests/preuves/SOI-ECR-TEL-small-annonce.jpg, tests/preuves/SOI-ECR-TEL-small-classement.jpg, tests/preuves/SOI-ECR-TEL-small-podium.jpg, tests/preuves/SOI-ECR-TEL-small-salon.jpg, tests/preuves/SOI-ECR-TEL-tablet-annonce.jpg, tests/preuves/SOI-ECR-TEL-tablet-classement.jpg, tests/preuves/SOI-ECR-TEL-tablet-podium.jpg, tests/preuves/SOI-ECR-TEL-tablet-salon.jpg, tests/preuves/SOI-ECR-TV-1366-annonce.jpg, tests/preuves/SOI-ECR-TV-1366-classement.jpg, tests/preuves/SOI-ECR-TV-1366-podium.jpg, tests/preuves/SOI-ECR-TV-1366-salon.jpg, tests/preuves/SOI-ECR-TV-1920-annonce.jpg, tests/preuves/SOI-ECR-TV-1920-classement.jpg, tests/preuves/SOI-ECR-TV-1920-podium.jpg, tests/preuves/SOI-ECR-TV-1920-salon.jpg, tests/preuves/SOI-ECR-TV-PAYS-annonce.jpg, tests/preuves/SOI-ECR-TV-PAYS-classement.jpg, tests/preuves/SOI-ECR-TV-PAYS-podium.jpg, tests/preuves/SOI-ECR-TV-PAYS-salon.jpg, tests/preuves/SOI-ECR-TV-PORT-annonce.jpg, tests/preuves/SOI-ECR-TV-PORT-classement.jpg, tests/preuves/SOI-ECR-TV-PORT-podium.jpg, tests/preuves/SOI-ECR-TV-PORT-salon.jpg, tests/recette.js, tests/regles/chut.js, tests/regles/games.js, tests/regles/h.js, tests/regles/hub.js, tests/regles/midgame.js, tests/report.js, tests/results/charge.json, tests/results/ecrans.json, tests/results/endurance.json, tests/results/ext-bible-contenus.json, tests/results/ext-bible-quiz.json, tests/results/ext-bible.json, tests/results/ext-kirukkal-mots.json, tests/results/ext-kirukkal-niveaux.json, tests/results/regles-absent30.json, tests/results/regles-chut.json, tests/results/regles-grace.json, tests/results/regles-home.json, tests/results/regles-hub.json, tests/results/regles-kallan.json, tests/results/regles-kirukkal.json, tests/results/regles-lots345.json, tests/results/regles-midgame.json, tests/results/regles-petitbac.json, tests/results/regles-presence.json, tests/results/resistance.json, tests/results/securite.json, tests/results/soiree.json, tests/results/unit.json, tests/run.js, tests/securite.test.js, tests/soiree.test.js | 0.1 s |

## Joueurs et équipes

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Ajouter, modifier, supprimer des joueurs (doublon renommé) | ✅ réussi | Zoé, Yanis B, Zoé 2 | 1.7 s |
| Équipes automatiques et commandes, 2 joueurs | ✅ réussi | auto 1/1 ; 2 : 1/1 ; mélange identique (hasard) | 0.6 s |
| Équipes automatiques et commandes, 5 joueurs | ✅ réussi | auto 3/2 ; 2 : 3/2 ; 3 : 2/2/1 ; 4 : 2/1/1/1 ; mélange fait | 0.7 s |
| Équipes automatiques et commandes, 8 joueurs | ✅ réussi | auto 4/4 ; 2 : 4/4 ; 3 : 3/3/2 ; 4 : 2/2/2/2 ; mélange fait | 0.6 s |
| Équipes automatiques et commandes, 12 joueurs | ✅ réussi | auto 4/4/4 ; 2 : 6/6 ; 3 : 4/4/4 ; 4 : 3/3/3/3 ; mélange fait | 0.6 s |
| Équipes automatiques et commandes, 16 joueurs | ✅ réussi | auto 4/4/4/4 ; 2 : 8/8 ; 3 : 6/5/5 ; 4 : 4/4/4/4 ; mélange fait | 0.6 s |
| Équipes automatiques et commandes, 20 joueurs | ✅ réussi | auto 5/5/5/5 ; 2 : 10/10 ; 3 : 7/7/6 ; 4 : 5/5/5/5 ; mélange fait | 0.7 s |

## Parties complètes

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| blind-test, 2 joueurs | ✅ réussi | 2 équipes (1/1), 15 attributions de points, scores 900 / 1350, 17 s, 77 actions | 21.1 s |
| blind-test, 5 joueurs | ✅ réussi | 2 équipes (3/2), 12 attributions de points, scores 750 / 1350, 18 s, 74 actions | 21.9 s |
| blind-test, 8 joueurs | ✅ réussi | 2 équipes (4/4), 13 attributions de points, scores 900 / 1050, 16 s, 72 actions | 20.4 s |
| blind-test, 12 joueurs | ✅ réussi | 3 équipes (4/4/4), 12 attributions de points, scores 600 / 700 / 550, 20 s, 77 actions | 24.3 s |
| blind-test, 16 joueurs | ✅ réussi | 4 équipes (4/4/4/4), 14 attributions de points, scores 750 / 150 / 750 / 650, 15 s, 68 actions | 18.6 s |
| blind-test, 20 joueurs | ✅ réussi | 4 équipes (5/5/5/5), 15 attributions de points, scores 450 / 700 / 600 / 650, 18 s, 76 actions | 21.4 s |
| devine-moi, 2 joueurs | ✅ réussi | 2 équipes (1/1), 8 attributions de points, scores 650 / 650, 11 s, 56 actions | 15.1 s |
| devine-moi, 5 joueurs | ✅ réussi | 2 équipes (3/2), 5 attributions de points, scores 300 / 450, 11 s, 55 actions | 15.0 s |
| devine-moi, 8 joueurs | ✅ réussi | 2 équipes (4/4), 3 attributions de points, scores 450 / 0, 11 s, 55 actions | 15.4 s |
| devine-moi, 12 joueurs | ✅ réussi | 3 équipes (4/4/4), 11 attributions de points, scores 600 / 450 / 600, 17 s, 83 actions | 20.6 s |
| devine-moi, 16 joueurs | ✅ réussi | 4 équipes (4/4/4/4), 16 attributions de points, scores 300 / 800 / 800 / 600, 22 s, 109 actions | 25.9 s |
| devine-moi, 20 joueurs | ✅ réussi | 4 équipes (5/5/5/5), 12 attributions de points, scores 500 / 650 / 500 / 300, 22 s, 108 actions | 25.9 s |
| grand-quiz, 2 joueurs | ✅ réussi | 2 équipes (1/1), 3 attributions de points, scores 400 / 250, 7 s, 32 actions | 11.3 s |
| grand-quiz, 5 joueurs | ✅ réussi | 2 équipes (3/2), 3 attributions de points, scores 200 / 350, 11 s, 37 actions | 14.9 s |
| grand-quiz, 8 joueurs | ✅ réussi | 2 équipes (4/4), 2 attributions de points, scores 250 / 75, 9 s, 34 actions | 12.9 s |
| grand-quiz, 12 joueurs | ✅ réussi | 3 équipes (4/4/4), 3 attributions de points, scores 50 / 200 / 250, 14 s, 53 actions | 17.9 s |
| grand-quiz, 16 joueurs | ✅ réussi | 4 équipes (4/4/4/4), 6 attributions de points, scores 500 / 200 / 350 / 100, 16 s, 65 actions | 20.1 s |
| grand-quiz, 20 joueurs | ✅ réussi | 4 équipes (5/5/5/5), 10 attributions de points, scores 650 / 400 / 75 / 850, 14 s, 56 actions | 17.3 s |
| logo-mystere, 2 joueurs | ✅ réussi | 2 équipes (1/1), 9 attributions de points, scores 350 / 425, 12 s, 54 actions | 16.2 s |
| logo-mystere, 5 joueurs | ✅ réussi | 2 équipes (3/2), 9 attributions de points, scores 700 / 275, 13 s, 49 actions | 16.5 s |
| logo-mystere, 8 joueurs | ✅ réussi | 2 équipes (4/4), 7 attributions de points, scores 250 / 425, 14 s, 56 actions | 18.5 s |
| logo-mystere, 12 joueurs | ✅ réussi | 3 équipes (4/4/4), 10 attributions de points, scores 175 / 575 / 250, 11 s, 49 actions | 14.9 s |
| logo-mystere, 16 joueurs | ✅ réussi | 4 équipes (4/4/4/4), 9 attributions de points, scores 75 / 225 / 125 / 350, 18 s, 67 actions | 21.5 s |
| logo-mystere, 20 joueurs | ✅ réussi | 4 équipes (5/5/5/5), 10 attributions de points, scores 50 / 375 / 400 / 50, 11 s, 54 actions | 14.5 s |
| oeil-de-lynx, 2 joueurs | ✅ réussi | 2 équipes (1/1), 4 attributions de points, scores 525 / 250, 61 s, 311 actions | 65.0 s |
| oeil-de-lynx, 5 joueurs | ✅ réussi | 2 équipes (3/2), 4 attributions de points, scores 0 / 650, 64 s, 316 actions | 67.7 s |
| oeil-de-lynx, 8 joueurs | ✅ réussi | 2 équipes (4/4), 5 attributions de points, scores 425 / 400, 60 s, 306 actions | 64.6 s |
| oeil-de-lynx, 12 joueurs | ✅ réussi | 3 équipes (4/4/4), 4 attributions de points, scores 100 / 300 / 100, 67 s, 331 actions | 70.4 s |
| oeil-de-lynx, 16 joueurs | ✅ réussi | 4 équipes (4/4/4/4), 7 attributions de points, scores 1050 / 275 / 0 / 0, 71 s, 334 actions | 74.9 s |
| oeil-de-lynx, 20 joueurs | ✅ réussi | 4 équipes (5/5/5/5), 8 attributions de points, scores 300 / 150 / 525 / 200, 65 s, 322 actions | 68.9 s |

## Pendant la partie

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Pause (Échap) : chrono arrêté, puis reprise | ✅ réussi | chrono 29 s figé pendant 2,6 s, puis 27 s après la reprise | 8.1 s |
| Correction des scores par l'organisateur (+50, puis annulation) | ✅ réussi | équipe 2 : 0 → 50 (+50), +25 annulé → 50 | 2.1 s |
| Sauvegarde : rechargement de la page puis reprise | ✅ réussi | scores 0 / 50 et question 0 retrouvés | 2.8 s |
| Terminer, puis Rejouer (scores remis à zéro) et boutons de retour | ✅ réussi | podium, Rejouer → 0 / 0, « Jeux en famille » → famille/, « Accueil principal » → jeux/ | 4.8 s |

## Langues

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| grand-quiz : Français uniquement (aucun tamoul affiché) | ✅ réussi | 10 écrans observés, tamoul visible sur 0 | 12.0 s |
| grand-quiz : Bilingue (tamoul présent, boutons en français) | ✅ réussi | 10 écrans observés, tamoul visible sur 10 | 11.7 s |
| devine-moi : Français uniquement (aucun tamoul affiché) | ✅ réussi | 9 écrans observés, tamoul visible sur 0 | 11.8 s |
| devine-moi : Bilingue (tamoul présent, boutons en français) | ✅ réussi | 9 écrans observés, tamoul visible sur 9 | 11.4 s |
| oeil-de-lynx : Français uniquement (aucun tamoul affiché) | ✅ réussi | 10 écrans observés, tamoul visible sur 0 | 11.7 s |
| oeil-de-lynx : Bilingue (tamoul présent, boutons en français) | ✅ réussi | 10 écrans observés, tamoul visible sur 7 | 11.6 s |

## Contenus

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Devine-moi : « Cacher le mot » fait disparaître le mot de l'écran | ✅ réussi | « Montre » / « கடிகாரம் » absent de la page après « Cacher » | 2.3 s |
| Blind Test : « Cacher le titre » (fredonnement) fait disparaître le titre | ✅ réussi | « Non, je ne regrette rien » absent de la page après « Cacher » | 2.1 s |
| Blind Test : « Mes extraits » (fichier ajouté, gardé après rechargement) | ✅ réussi | Chanson test / Artiste Essai / perso / 0 | 2.1 s |
| Banques de contenus chargées | ✅ réussi | logos 151, questions 167, mots 691, listes de mots interdits 148, mélodies 48, titres à fredonner 134 | 0.2 s |

## Écrans

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| logo-mystere : 6 tailles d'écran (rien ne déborde, boutons visibles) | ✅ réussi | 1920×1080, 1280×720, 1024×768, 768×1024, 390×844, 844×390 ; zone de jeu à faire défiler (premier écran du jeu) : 844×390 : 5 px à faire défiler | 6.1 s |
| grand-quiz : 6 tailles d'écran (rien ne déborde, boutons visibles) | ✅ réussi | 1920×1080, 1280×720, 1024×768, 768×1024, 390×844, 844×390 ; tout tient sans défiler | 6.1 s |
| devine-moi : 6 tailles d'écran (rien ne déborde, boutons visibles) | ✅ réussi | 1920×1080, 1280×720, 1024×768, 768×1024, 390×844, 844×390 ; zone de jeu à faire défiler (premier écran du jeu) : 844×390 : 42 px à faire défiler | 6.1 s |
| oeil-de-lynx : 6 tailles d'écran (rien ne déborde, boutons visibles) | ✅ réussi | 1920×1080, 1280×720, 1024×768, 768×1024, 390×844, 844×390 ; zone de jeu à faire défiler (premier écran du jeu) : 844×390 : 39 px à faire défiler | 6.1 s |
| blind-test : 6 tailles d'écran (rien ne déborde, boutons visibles) | ✅ réussi | 1920×1080, 1280×720, 1024×768, 768×1024, 390×844, 844×390 ; tout tient sans défiler | 6.1 s |

## Hors ligne

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Après une première visite, la Page 2 et les 5 jeux s'ouvrent sans réseau | ✅ réussi | ✅ Prêt : les jeux fonctionnent même sans Internet sur cet appareil. — ouverts sans réseau : page 2, logo-mystere, grand-quiz, devine-moi, oeil-de-lynx, blind-test ; partie complète du Grand Quiz jouée hors ligne ; police locale chargée | 10.8 s |
| Aucune requête vers un autre site pendant tous les tests | ✅ réussi | aucune | 0.0 s |

## Affichage

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Animations réduites : réglage appliqué | ✅ réussi | jeu et page 2 en animations réduites | 0.2 s |

## Erreurs JavaScript relevées

- http://127.0.0.1:36161/chut-jeu/famille/ (console) : Failed to load resource: net::ERR_INTERNET_DISCONNECTED

## Captures

Dans famille/tests/captures/ (prises pendant ces simulations).

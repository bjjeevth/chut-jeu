# Rapport des tests automatisés : Page 2 « Jeux en famille »

Généré le 18/12/2026 19:39:21 (heure de Paris) par `node famille/tests/run.js`, durée 3 min.

> **Nature des tests : simulation automatisée.** Chromium sans écran (Playwright) piloté par un script qui joue le rôle de l'organisateur
> (touches, clics, réponses au hasard). Aucun test n'a été fait sur une vraie télévision, un vrai téléphone ou une vraie tablette :
> les tailles d'écran sont simulées, le son n'est pas écouté. Voir la grille de recette réelle dans famille/README.md.

**Bilan : 31 réussis, 1 en échec, sur 32.**

## Page 2

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Accueil : 5 jeux, liens valides, aucune erreur | ✅ réussi | logo-mystere/, blind-test/, grand-quiz/, devine-moi/, oeil-de-lynx/ | 1.9 s |
| Accueil : télécommande / clavier (flèches, Entrée) | ✅ réussi | carte:logo-mystere → carte:blind-test → page:📱 Jeu → page:📺 Jeu → carte:grand-quiz → Entrée ouvre grand-quiz/ | 1.9 s |
| Accueil : badge « Partie en cours » | ✅ réussi | ⏯ Partie en coursFamille, question 2 sur 6 | 1.0 s |

## Page 1 (non-régression)

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Choix Page 1 / Page 2 ajouté, jeux existants présents, aucune erreur | ✅ réussi | 6 jeux : chut, kallan, petit-bac, kirukkal, bible-games, soiree | 2.1 s |
| Flèches entre les jeux inchangées ; ↑ mène au choix de page | ✅ réussi | chut → kallan → chut → ↑ choix:../famille/ → ← choix:./ → ↓ chut | 1.1 s |
| Fichiers existants : seul jeux/index.html modifié, par ajouts uniquement | ❌ échec | autre fichier de code modifié : tests/canal.test.js, tests/results/canal.json, tests/run.js | 0.1 s |

## Joueurs et équipes

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Ajouter, modifier, supprimer des joueurs (doublon renommé) | ✅ réussi | Zoé, Yanis B, Zoé 2 | 2.1 s |
| Équipes automatiques et commandes, 2 joueurs | ✅ réussi | auto 1/1 ; 2 : 1/1 ; mélange identique (hasard) | 0.8 s |
| Équipes automatiques et commandes, 5 joueurs | ✅ réussi | auto 3/2 ; 2 : 3/2 ; 3 : 2/2/1 ; 4 : 2/1/1/1 ; mélange fait | 0.9 s |
| Équipes automatiques et commandes, 20 joueurs | ✅ réussi | auto 5/5/5/5 ; 2 : 10/10 ; 3 : 7/7/6 ; 4 : 5/5/5/5 ; mélange fait | 1.0 s |

## Pendant la partie

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Pause (Échap) : chrono arrêté, puis reprise | ✅ réussi | chrono 29 s figé pendant 2,6 s, puis 27 s après la reprise | 8.7 s |
| Correction des scores par l'organisateur (+50, puis annulation) | ✅ réussi | équipe 2 : 0 → 50 (+50), +25 annulé → 50 | 2.7 s |
| Sauvegarde : rechargement de la page puis reprise | ✅ réussi | scores 0 / 50 et question 0 retrouvés | 2.9 s |
| Terminer, puis Rejouer (scores remis à zéro) et boutons de retour | ✅ réussi | podium, Rejouer → 0 / 0, « Jeux en famille » → famille/, « Accueil principal » → jeux/ | 5.9 s |

## Langues

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| grand-quiz : Français uniquement (aucun tamoul affiché) | ✅ réussi | 10 écrans observés, tamoul visible sur 0 | 11.9 s |
| grand-quiz : Bilingue (tamoul présent, boutons en français) | ✅ réussi | 10 écrans observés, tamoul visible sur 10 | 12.3 s |
| devine-moi : Français uniquement (aucun tamoul affiché) | ✅ réussi | 9 écrans observés, tamoul visible sur 0 | 12.3 s |
| devine-moi : Bilingue (tamoul présent, boutons en français) | ✅ réussi | 9 écrans observés, tamoul visible sur 9 | 12.6 s |
| oeil-de-lynx : Français uniquement (aucun tamoul affiché) | ✅ réussi | 10 écrans observés, tamoul visible sur 0 | 11.9 s |
| oeil-de-lynx : Bilingue (tamoul présent, boutons en français) | ✅ réussi | 10 écrans observés, tamoul visible sur 7 | 12.1 s |

## Contenus

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Devine-moi : « Cacher le mot » fait disparaître le mot de l'écran | ✅ réussi | « Tom et Jerry » / « டாம் அண்ட் ஜெர்ரி » absent de la page après « Cacher » | 2.8 s |
| Blind Test : « Cacher le titre » (fredonnement) fait disparaître le titre | ✅ réussi | « Quand la musique est bonne » absent de la page après « Cacher » | 2.6 s |
| Blind Test : « Mes extraits » (fichier ajouté, gardé après rechargement) | ✅ réussi | Chanson test / Artiste Essai / perso / 0 | 2.5 s |
| Banques de contenus chargées | ✅ réussi | logos 151, questions 167, mots 691, listes de mots interdits 148, mélodies 48, titres à fredonner 134 | 0.5 s |

## Écrans

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| logo-mystere : 6 tailles d'écran (rien ne déborde, boutons visibles) | ✅ réussi | 1920×1080, 1280×720, 1024×768, 768×1024, 390×844, 844×390 ; zone de jeu à faire défiler (premier écran du jeu) : 844×390 : 5 px à faire défiler | 6.4 s |
| grand-quiz : 6 tailles d'écran (rien ne déborde, boutons visibles) | ✅ réussi | 1920×1080, 1280×720, 1024×768, 768×1024, 390×844, 844×390 ; tout tient sans défiler | 6.6 s |
| devine-moi : 6 tailles d'écran (rien ne déborde, boutons visibles) | ✅ réussi | 1920×1080, 1280×720, 1024×768, 768×1024, 390×844, 844×390 ; zone de jeu à faire défiler (premier écran du jeu) : 844×390 : 42 px à faire défiler | 6.5 s |
| oeil-de-lynx : 6 tailles d'écran (rien ne déborde, boutons visibles) | ✅ réussi | 1920×1080, 1280×720, 1024×768, 768×1024, 390×844, 844×390 ; zone de jeu à faire défiler (premier écran du jeu) : 844×390 : 39 px à faire défiler | 6.4 s |
| blind-test : 6 tailles d'écran (rien ne déborde, boutons visibles) | ✅ réussi | 1920×1080, 1280×720, 1024×768, 768×1024, 390×844, 844×390 ; tout tient sans défiler | 6.4 s |

## Hors ligne

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Après une première visite, la Page 2 et les 5 jeux s'ouvrent sans réseau | ✅ réussi | ✅ Prêt : les jeux fonctionnent même sans Internet sur cet appareil. — ouverts sans réseau : page 2, logo-mystere, grand-quiz, devine-moi, oeil-de-lynx, blind-test ; partie complète du Grand Quiz jouée hors ligne ; police locale chargée | 10.3 s |
| Aucune requête vers un autre site pendant tous les tests | ✅ réussi | aucune | 0.0 s |

## Affichage

| Test | Résultat | Détail | Durée |
|---|---|---|---|
| Animations réduites : réglage appliqué | ✅ réussi | jeu et page 2 en animations réduites | 0.4 s |

## Erreurs JavaScript relevées

- http://127.0.0.1:40935/chut-jeu/famille/ (console) : Failed to load resource: net::ERR_INTERNET_DISCONNECTED

## Captures

Dans famille/tests/captures/ (prises pendant ces simulations).

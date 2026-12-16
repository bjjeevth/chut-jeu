# Rapport de tests

Généré par `tests/report.js` à partir des résultats enregistrés dans `tests/results/`. Dernière exécution prise en compte : 2026-12-16 18:19 UTC.

## À lire d'abord

- **Tous les tests de ce rapport sont des simulations automatisées** : une seule machine (4 cœurs), des navigateurs Chromium sans écran pilotés par Playwright, chaque « téléphone » étant un navigateur séparé avec son propre stockage, reliés par deux relais MQTT locaux (aedes).
- **Aucun test réel n'a été fait** : ni vrais téléphones, ni vraie télévision, ni Wi-Fi, ni relais publics HiveMQ / EMQX. L'environnement de travail ne peut pas les joindre. La grille `GRILLE_RECETTE.md` liste ce qu'il reste à jouer en vrai.
- Un test « réussi » veut dire : le scénario a été réellement exécuté dans la simulation et le résultat obtenu correspond à l'attendu. Un test qui n'a pas tourné est marqué « non exécuté ».
- Pour rejouer : `cd tests && npm install && npm test` (voir `tests/README.md`).

## Synthèse

| Suite | Commande | Résultat |
|---|---|---|
| Calculs de la soirée (tests unitaires) | `node unit.test.js` | 22 réussis, 0 échoués, 0 non applicables, 0 non exécutés |
| Charge : 2, 5, 10, 20, 30 joueurs et 31e joueur | `node charge.test.js` | 29 réussis, 0 échoués, 1 non applicables, 0 non exécutés |
| Soirée multijeux de bout en bout | `node soiree.test.js` | 22 réussis, 0 échoués, 0 non applicables, 0 non exécutés |
| Résistance : coupures, rechargements, doublons, pannes de relais | `node resistance.test.js` | 51 réussis, 0 échoués, 0 non applicables, 0 non exécutés |
| Sécurité et cohérence : messages forgés, secrets | `node securite.test.js` | 20 réussis, 0 échoués, 0 non applicables, 0 non exécutés |
| Multi-écrans : télé, téléphones, tablette | `node ecrans.test.js` | 126 réussis, 0 échoués, 0 non applicables, 1 non exécutés |
| Endurance : parties enchaînées | `node endurance.test.js` | 7 réussis, 0 échoués, 0 non applicables, 0 non exécutés |
| Règles des jeux, présence, tests propres à Kirukkal et à Bible (16 scripts) | `node run.js regles kirukkal-niveaux bible bible-quiz` | 788 vérifications réussies, 0 échouées |

Total des tests identifiés : **277 réussis, 0 échoués, 1 non applicables, 1 non exécutés** (279 tests), plus 788 vérifications de règles.

### Par jeu

| Jeu | Réussis | Échoués | Non applicables | Non exécutés |
|---|---|---|---|---|
| SOIRÉE | 76 | 0 | 0 | 0 |
| CHUT ! | 39 | 0 | 0 | 0 |
| KALLAN ! | 38 | 0 | 1 | 0 |
| PETIT BAC | 39 | 0 | 0 | 0 |
| KIRUKKAL ! | 39 | 0 | 0 | 0 |
| BIBLE FAMILY GAMES | 39 | 0 | 0 | 0 |
| TOUS | 3 | 0 | 0 | 1 |
| ACCUEIL | 4 | 0 | 0 | 0 |

### Tests en échec

Aucun test en échec dans la dernière exécution.

### Tests réussis après un premier échec

- **KAL-CH-20** : premier essai échoué (Kallan : partie non terminée (phase talk)), puis réussi. Robot de test corrigé (il était trop lent) ; aucun changement dans le jeu.
- **KAL-CH-30** : premier essai échoué (Kallan : partie non terminée (phase clues)), puis réussi. Robot de test corrigé (il était trop lent) ; aucun changement dans le jeu.
- **CHU-RES-06** : premier essai échoué (délai dépassé (12 s) : Chut : carte 63 posée par J06), puis réussi. Robot de test corrigé (il voulait faire jouer un téléphone fermé) ; aucun changement dans le jeu.
- **CHU-RES-07** : premier essai échoué (page.click: Timeout 30000ms exceeded.), puis réussi. Conséquence de l'échec de CHU-RES-06 dans la même salle ; rejoué avec succès.
- **CHU-RES-08** : premier essai échoué (délai dépassé (30 s) : salon prêt), puis réussi. Conséquence de l'échec de CHU-RES-06 dans la même salle ; rejoué avec succès.
- **KAL-RES-08** : premier essai échoué (délai dépassé (30 s) : salon prêt), puis réussi. A-22 (joueur revenu vu « déconnecté ») corrigé dans le jeu, et robot corrigé (« Rejouer » relance directement une partie dans Kallan).
- **KAL-RES-09** : premier essai échoué (délai dépassé (20 s) : téléphones prévenus), puis réussi. Conséquence de KAL-RES-08 ; rejoué avec succès.
- **PBA-RES-08** : premier essai échoué (délai dépassé (20 s) : Petit Bac : champs affichés), puis réussi. Cause probable : A-22 (joueur revenu vu « déconnecté »), corrigé dans le jeu ; rejoué avec succès.
- **PBA-RES-09** : premier essai échoué (délai dépassé (20 s) : téléphones prévenus), puis réussi. Conséquence de PBA-RES-08 ; rejoué avec succès.
- **KIR-SEC-01** : premier essai échoué (page.evaluate: TypeError: Cannot read properties of null (reading 'click')), puis réussi. Robot de test corrigé (clic avant l'affichage du bouton) ; aucun changement dans le jeu.
- **KIR-SEC-04** : premier essai échoué (Cannot read properties of null (reading 'fr')), puis réussi. Robot de test corrigé (conséquence de KIR-SEC-01) ; aucun changement dans le jeu.

## Ce que les tests ont appris

### Vrais défauts trouvés et corrigés

- **« Quitter » puis « Revenir » aussitôt** (Chut !, Kallan !, Petit Bac, Bible Family Games) : la télé voyait le joueur « déconnecté » alors que son téléphone affichait le jeu. Trouvé par les tests de résistance `*-RES-07` et `*-RES-08`, corrigé, tests rejoués avec succès.
- **Soirée** : placement en équipe, pastille qui cachait un bouton de la télé, retour au classement après un jeu biblique. Trouvés par `SOI-U-17`, `SOI-16`, `SOI-18`, corrigés avant livraison.

### Échecs qui venaient du test et non du jeu

À dire clairement, pour ne pas présenter une correction de test comme une correction de jeu :

- `KAL-CH-20` et `KAL-CH-30` (Kallan à 20 et 30 joueurs) : au premier essai la partie n'était pas finie dans le temps accordé, parce que le robot qui joue les 30 téléphones était trop lent sur une machine de 4 cœurs. Robot réécrit, délai allongé, second essai réussi (4 min 26 s et 5 min 34 s de partie simulée). Le jeu n'a pas été modifié.
- `KIR-SEC-01` et `KIR-SEC-04` : après l'intégration des nouveaux mots de Kirukkal, le robot cliquait sur le choix du mot avant son affichage. Robot corrigé, tests rejoués avec succès.
- Tests de résistance de Chut ! : le robot voulait faire jouer un téléphone fermé. Corrigé dans le robot.
- Deux suites ont été interrompues une fois par la limite de temps de l'environnement ; les lignes concernées ont été rejouées, aucune n'est comptée sans avoir tourné.

### Mesures de trafic (simulation, un relais, une partie courte)

| Jeu | 10 joueurs | 20 joueurs | 30 joueurs |
|---|---|---|---|
| Chut ! | 822 messages, 0,6 Mo | 2 867 messages, 4,2 Mo | 6 390 messages, 13,6 Mo |
| Petit Bac | 402 messages, 0,3 Mo | 1 012 messages, 1,4 Mo | 1 809 messages, 3,2 Mo |
| Kirukkal ! | 771 messages, 0,6 Mo | 3 020 messages, 3,9 Mo | 6 751 messages, 12 Mo |
| Bible Quiz | 2 096 messages, 3,8 Mo | 6 462 messages, 17,8 Mo | 12 223 messages, 45,8 Mo |
| Kallan ! | 2 371 messages, 5,7 Mo | 15 134 messages, 66 Mo | 39 877 messages, 246 Mo |

Lecture : le trafic grossit beaucoup plus vite que le nombre de joueurs, surtout dans Kallan ! et Bible. Les relais locaux du test l'acceptent sans limite ; **rien ne dit que les relais publics l'acceptent**. C'est le point à vérifier en premier en test réel (constat A-05 de l'audit).

### Endurance : 2 heures réellement tenues, en simulation

Le test `endurance.test.js` a tourné 120,0 minutes d'affilée le 16/12/2026 : 5 salles (une par jeu, 5 téléphones chacune) gardées ouvertes du début à la fin, 339 parties complètes enchaînées, 169 incidents provoqués (téléphone rechargé, téléphone coupé du réseau 8 s, télé rechargée). Résultat : aucune partie en échec, aucun joueur perdu ou en double, aucune erreur JavaScript, mémoire de la page télé stable (13 à 18 Mo du début à la fin). Journal horodaté : `tests/results/endurance-journal.txt`.

Ce que ce test ne dit pas : il ne mesure ni la tenue des relais publics pendant 2 heures, ni la batterie, ni la mise en veille de vrais téléphones. Ce n'est pas une soirée réelle de 2 heures.

### Temps de connexion (simulation)

30 téléphones connectés en 7 s (Petit Bac) à 32 s (Kirukkal !) sur une machine saturée par 30 navigateurs. Ces durées mesurent surtout la machine de test, pas le réseau.

### Tests et contenus fusionnés en cours de route

Les contenus de Kirukkal (PR 12) et de Bible Family Games (PR 13) ont été fusionnés pendant la campagne. Après ces fusions ont été rejoués : la soirée de bout en bout, la charge de Kirukkal et de Bible à 5, 10 et 20 joueurs, la résistance de ces deux jeux, la sécurité, les écrans, les règles, ainsi que les tests propres à ces deux jeux (28 et 428 vérifications, contrôles automatiques des contenus). Les tests à 30 joueurs de Kirukkal et de Bible, le 31e joueur et l'endurance ont tourné avant la fusion des contenus bibliques et n'ont pas été rejoués après.

## Ce qui n'a pas été testé

| Sujet | Statut | Pourquoi |
|---|---|---|
| Vrais téléphones Android et iPhone | non exécuté | pas d'appareil dans l'environnement de test |
| Vraie télévision, partage d'écran, HDMI | non exécuté | idem |
| Relais publics HiveMQ et EMQX | non exécuté | l'environnement ne peut pas les joindre |
| Wi-Fi faible, 4G, changement de réseau | non exécuté | la coupure réseau est simulée par le navigateur |
| Mise en veille réelle d'un téléphone | non exécuté | simulée par une coupure de 25 s |
| Safari, anciens navigateurs | non exécuté (`ALL-ECR-OLD`) | seul Chromium récent est disponible |
| Voix tamoule, audio | non exécuté | dépend de l'appareil |
| Exactitude des contenus et du tamoul | hors périmètre | traitée par les fils Kirukkal et Bible ; rien n'est déclaré validé |

## Détail des tests

### Calculs de la soirée (tests unitaires)

| ID | Jeu | Scénario | Joueurs | Résultat attendu | Résultat obtenu | Statut | Durée | Anomalie | Preuve |
|---|---|---|---|---|---|---|---|---|---|
| SOI-U-01 | SOIRÉE | Barème standard, 4 joueurs classés |  | points 10, 8, 6, 5 selon le rang | 10 / 8 / 6 / 5 | ✅ réussi | 0 s |  | `tests/unit.test.js` |
| SOI-U-02 | SOIRÉE | Égalité dans un jeu |  | ex æquo : même rang, mêmes points, le suivant saute un rang | rangs 1, 1, 3 → 10, 10, 6 | ✅ réussi | 0 s |  | `tests/unit.test.js` |
| SOI-U-03 | SOIRÉE | Joueur à 0 point dans le jeu |  | seulement le point de participation | 10, 1, 1 | ✅ réussi | 0 s |  | `tests/unit.test.js` |
| SOI-U-04 | SOIRÉE | Plus de joueurs que de rangs au barème |  | du 9e au 30e : point de participation | 30 joueurs, total distribué 61 | ✅ réussi | 0 s |  | `tests/unit.test.js` |
| SOI-U-05 | SOIRÉE | Échelles très différentes entre jeux |  | un jeu à gros scores ne rapporte pas plus qu'un jeu à petits scores | mêmes points de soirée : 10, 8, 6 | ✅ réussi | 0 s |  | `tests/unit.test.js` |
| SOI-U-06 | SOIRÉE | Jeu coopératif (Chut !) |  | mêmes points pour tous, proportionnels aux niveaux réussis | 8/8 → 10 ; 4/8 → 5 ; 0/8 → 1 (participation) | ✅ réussi | 0 s |  | `tests/unit.test.js` |
| SOI-U-07 | SOIRÉE | Option « dernier jeu x2 » |  | points doublés seulement pour le dernier jeu | x2 appliqué au dernier jeu uniquement | ✅ réussi | 0 s |  | `tests/unit.test.js` |
| SOI-U-08 | SOIRÉE | Barème personnalisé invalide |  | valeurs nettoyées : triées, bornées, participation ≤ dernier rang | scale 9,6,3, participation 3 | ✅ réussi | 0 s |  | `tests/unit.test.js` |
| SOI-U-09 | SOIRÉE | Résultat enregistré deux fois pour le même jeu |  | le second remplace le premier : aucun point compté en double | totaux inchangés après 3 enregistrements : 10, 8, 1 | ✅ réussi | 0 s |  | `tests/unit.test.js` |
| SOI-U-10 | SOIRÉE | Cumul sur 3 jeux |  | total = somme des points de chaque jeu | J2 20, J1 18, J3 11 | ✅ réussi | 0 s |  | `tests/unit.test.js` |
| SOI-U-11 | SOIRÉE | Égalité au classement général |  | départage : nombre de jeux gagnés, puis dernier jeu ; sinon ex æquo | J2 et J3 premiers ex æquo ; égalité parfaite gardée | ✅ réussi | 0 s |  | `tests/unit.test.js` |
| SOI-U-12 | SOIRÉE | Joueur arrivé en retard |  | ses points ne comptent qu'à partir de son premier jeu ; les autres ne changent pas | J3 : – puis 10 ; totaux J1 16, J2 16, J3 10 | ✅ réussi | 0 s |  | `tests/unit.test.js` |
| SOI-U-13 | SOIRÉE | Joueur inconnu de la soirée dans le résultat d'un jeu |  | ignoré pour les points et signalé | Intrus non compté, J1 reste premier | ✅ réussi | 0 s |  | `tests/unit.test.js` |
| SOI-U-14 | SOIRÉE | Correspondance par prénom si l'identifiant diffère |  | le joueur est retrouvé par son prénom (accents et majuscules ignorés) | Élodie retrouvée | ✅ réussi | 0 s |  | `tests/unit.test.js` |
| SOI-U-15 | SOIRÉE | Jeu passé |  | aucun point, le classement ne change pas | totaux 10 / 8 | ✅ réussi | 0 s |  | `tests/unit.test.js` |
| SOI-U-16 | SOIRÉE | Équipes de tailles différentes |  | classement à la moyenne par joueur | Rouge 8 de moyenne (3 j.), Bleue 4,5 (2 j.) | ✅ réussi | 0 s |  | `tests/unit.test.js` |
| SOI-U-17 | SOIRÉE | Répartition automatique en équipes |  | équipes équilibrées à 1 joueur près | 4 / 4 / 3 | ✅ réussi | 0 s |  | `tests/unit.test.js` |
| SOI-U-18 | SOIRÉE | Lecture du résultat de Chut ! |  | victoire, défaite, partie en cours | gagné 8/8, perdu au niveau 3 → 2/8, en cours → rien | ✅ réussi | 0 s |  | `tests/unit.test.js` |
| SOI-U-19 | SOIRÉE | Lecture du résultat des 4 autres jeux |  | scores lus seulement à l'écran de fin | kallan, petitbac, kirukkal, bible | ✅ réussi | 0 s |  | `tests/unit.test.js` |
| SOI-U-20 | SOIRÉE | État de soirée corrompu ou étranger |  | refusé à la récupération | 7 états invalides refusés | ✅ réussi | 0 s |  | `tests/unit.test.js` |
| SOI-U-21 | SOIRÉE | Catalogue des jeux de la soirée |  | les 5 jeux : 4 jeux + les 8 jeux bibliques | kirukkal, kallan, petitbac, chut, bible:bible-quiz, bible:bible-emoji, bible:qui-suis-je, bible:mime-biblique, bible:bible-mystere, bible:verset-melange, bible:vrai-faux, bible:escape-game | ✅ réussi | 0 s |  | `tests/unit.test.js` |
| SOI-U-22 | SOIRÉE | Code de soirée |  | 5 lettres sans lettres ambiguës (I, L, O) | 500 codes conformes (23^5 = 6,4 millions de combinaisons) | ✅ réussi | 0 s |  | `tests/unit.test.js` |

### Charge : 2, 5, 10, 20, 30 joueurs et 31e joueur

| ID | Jeu | Scénario | Joueurs | Résultat attendu | Résultat obtenu | Statut | Durée | Anomalie | Preuve |
|---|---|---|---|---|---|---|---|---|---|
| CHU-CH-02 | CHUT ! | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 2 | 2 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 2/2 connectés en 0.7 s ; partie terminée (niveau 1 réussi, fin « lost » au niveau 3) ; scores max 0 ; 76 messages, 19 Ko sur le relais 1 | ✅ réussi | 15.8 s |  | [capture](tests/preuves/CHU-CH-02-salon.jpg) |
| CHU-CH-05 | CHUT ! | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 1.7 s ; partie terminée (niveau 1 réussi, fin « lost » au niveau 3) ; scores max 0 ; 271 messages, 125 Ko sur le relais 1 | ✅ réussi | 17.5 s |  | [capture](tests/preuves/CHU-CH-05-salon.jpg) |
| CHU-CH-10 | CHUT ! | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 2.7 s ; partie terminée (niveau 1 réussi, fin « lost » au niveau 3) ; scores max 0 ; 822 messages, 665 Ko sur le relais 1 | ✅ réussi | 19.2 s |  | [capture](tests/preuves/CHU-CH-10-salon.jpg) |
| CHU-CH-20 | CHUT ! | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 5.8 s ; partie terminée (niveau 1 réussi, fin « lost » au niveau 3) ; scores max 0 ; 2867 messages, 4283 Ko sur le relais 1 | ✅ réussi | 26.5 s |  | [capture](tests/preuves/CHU-CH-20-salon.jpg) |
| CHU-CH-30 | CHUT ! | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 10.4 s ; partie terminée (niveau 1 réussi, fin « lost » au niveau 3) ; scores max 0 ; 6390 messages, 13921 Ko sur le relais 1 | ✅ réussi | 35.7 s |  | [capture](tests/preuves/CHU-CH-30-salon.jpg) |
| KAL-CH-02 | KALLAN ! | Partie complète | 2 | au moins 3 joueurs exigés par la règle | non applicable : KALLAN ! se joue à 3 joueurs minimum | ➖ non applicable | 0 s |  |  |
| KAL-CH-05 | KALLAN ! | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 2.6 s ; partie terminée (gagnant : bad) ; scores max 10 ; 245 messages, 338 Ko sur le relais 1 | ✅ réussi | 18.5 s |  | [capture](tests/preuves/KAL-CH-05-salon.jpg) |
| KAL-CH-10 | KALLAN ! | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 4.7 s ; partie terminée (gagnant : good) ; scores max 2 ; 2371 messages, 5886 Ko sur le relais 1 | ✅ réussi | 104.7 s |  | [capture](tests/preuves/KAL-CH-10-salon.jpg) |
| KAL-CH-20 | KALLAN ! | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 8.0 s ; partie terminée (gagnant : good) ; scores max 2 ; 15134 messages, 67589 Ko sur le relais 1 | ✅ réussi | 265.6 s | premier essai échoué (Kallan : partie non terminée (phase talk)), puis réussi | [capture](tests/shots/KAL-CH-20-salon.png) |
| KAL-CH-30 | KALLAN ! | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 13.4 s ; partie terminée (gagnant : white) ; scores max 6 ; 39877 messages, 251495 Ko sur le relais 1 | ✅ réussi | 334 s | premier essai échoué (Kallan : partie non terminée (phase clues)), puis réussi | [capture](tests/shots/KAL-CH-30-salon.png) |
| PBA-CH-02 | PETIT BAC | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 2 | 2 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 2/2 connectés en 0.7 s ; partie terminée (lettre U) ; scores max 75 ; 63 messages, 25 Ko sur le relais 1 | ✅ réussi | 12.9 s |  | [capture](tests/preuves/PBA-CH-02-salon.jpg) |
| PBA-CH-05 | PETIT BAC | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 1.3 s ; partie terminée (lettre C) ; scores max 80 ; 170 messages, 103 Ko sur le relais 1 | ✅ réussi | 13.4 s |  | [capture](tests/preuves/PBA-CH-05-salon.jpg) |
| PBA-CH-10 | PETIT BAC | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 2.3 s ; partie terminée (lettre F) ; scores max 80 ; 402 messages, 354 Ko sur le relais 1 | ✅ réussi | 14.8 s |  | [capture](tests/preuves/PBA-CH-10-salon.jpg) |
| PBA-CH-20 | PETIT BAC | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 5.1 s ; partie terminée (lettre U) ; scores max 80 ; 1012 messages, 1390 Ko sur le relais 1 | ✅ réussi | 18.3 s |  | [capture](tests/preuves/PBA-CH-20-salon.jpg) |
| PBA-CH-30 | PETIT BAC | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 7.4 s ; partie terminée (lettre R) ; scores max 80 ; 1809 messages, 3272 Ko sur le relais 1 | ✅ réussi | 21.7 s |  | [capture](tests/preuves/PBA-CH-30-salon.jpg) |
| KIR-CH-02 | KIRUKKAL | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 2 | 2 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 2/2 connectés en 1.4 s ; partie terminée (2 dessins) ; scores max 170 ; 39 messages, 18 Ko sur le relais 1 | ✅ réussi | 11.1 s |  | [capture](tests/preuves/KIR-CH-02-salon.jpg) |
| KIR-CH-05 | KIRUKKAL | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 3.4 s ; partie terminée (5 dessins) ; scores max 300 ; 205 messages, 121 Ko sur le relais 1 | ✅ réussi | 25.2 s |  | [capture](tests/preuves/KIR-CH-05-salon.jpg) |
| KIR-CH-10 | KIRUKKAL | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 6.4 s ; partie terminée (10 dessins) ; scores max 495 ; 771 messages, 648 Ko sur le relais 1 | ✅ réussi | 48.5 s |  | [capture](tests/preuves/KIR-CH-10-salon.jpg) |
| KIR-CH-20 | KIRUKKAL | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 18.8 s ; partie terminée (20 dessins) ; scores max 870 ; 3020 messages, 4013 Ko sur le relais 1 | ✅ réussi | 102.9 s |  | [capture](tests/preuves/KIR-CH-20-salon.jpg) |
| KIR-CH-30 | KIRUKKAL | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 32.2 s ; partie terminée (30 dessins) ; scores max 1060 ; 6751 messages, 12268 Ko sur le relais 1 | ✅ réussi | 159.2 s |  | [capture](tests/preuves/KIR-CH-30-salon.jpg) |
| BFG-CH-02 | BIBLE FAMILY | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 2 | 2 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 2/2 connectés en 1.1 s ; partie terminée (10 questions) ; scores max 290 ; 236 messages, 246 Ko sur le relais 1 | ✅ réussi | 26.4 s |  | [capture](tests/preuves/BFG-CH-02-salon.jpg) |
| BFG-CH-05 | BIBLE FAMILY | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 2.5 s ; partie terminée (10 questions) ; scores max 580 ; 754 messages, 1070 Ko sur le relais 1 | ✅ réussi | 26.1 s |  | [capture](tests/preuves/BFG-CH-05-salon.jpg) |
| BFG-CH-10 | BIBLE FAMILY | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 4.5 s ; partie terminée (10 questions) ; scores max 720 ; 2068 messages, 3951 Ko sur le relais 1 | ✅ réussi | 29 s |  | [capture](tests/preuves/BFG-CH-10-salon.jpg) |
| BFG-CH-20 | BIBLE FAMILY | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 9.0 s ; partie terminée (10 questions) ; scores max 705 ; 5982 messages, 17456 Ko sur le relais 1 | ✅ réussi | 37.9 s |  | [capture](tests/preuves/BFG-CH-20-salon.jpg) |
| BFG-CH-30 | BIBLE FAMILY | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 23.0 s ; partie terminée (10 questions) ; scores max 810 ; 12223 messages, 46869 Ko sur le relais 1 | ✅ réussi | 62.9 s |  | [capture](tests/preuves/BFG-CH-30-salon.jpg) |
| CHU-CH-31 | CHUT ! | 31e téléphone dans un salon de 30 | 31 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « Partie TNQG Rejoindre la table La table est pleine (30 joueurs maximum) » ; 30 joueurs intacts | ✅ réussi | 8.5 s |  |  |
| KAL-CH-31 | KALLAN ! | 31e téléphone dans un salon de 30 | 31 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « கள்ளன் 🔊 La partie est pleine (30 joueurs maximum) » ; 30 joueurs intacts | ✅ réussi | 12.9 s |  |  |
| PBA-CH-31 | PETIT BAC | 31e téléphone dans un salon de 30 | 31 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « C U R I A O O F O B L I P E T I T B A C Partie KWVU Choisis ton avatar 🦊 🐼 🐸  » ; 30 joueurs intacts | ✅ réussi | 8.2 s |  |  |
| KIR-CH-31 | KIRUKKAL | 31e téléphone dans un salon de 30 | 31 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « கிறுக்கல் La partie est complète விளையாட்டு நிரம்பியது 30 joueurs maximum » ; 30 joueurs intacts | ✅ réussi | 16.8 s |  |  |
| BFG-CH-31 | BIBLE FAMILY | 31e téléphone dans un salon de 30 | 31 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « 🏠 HOME 📖 BIBLE FAMILY GAMES 🔑 GZWM La partie est pleine (30 joueurs maximum) » ; 30 joueurs intacts | ✅ réussi | 13.6 s |  |  |

### Soirée multijeux de bout en bout

| ID | Jeu | Scénario | Joueurs | Résultat attendu | Résultat obtenu | Statut | Durée | Anomalie | Preuve |
|---|---|---|---|---|---|---|---|---|---|
| SOI-01 | SOIRÉE | La télé crée une soirée | 0 | code à 5 lettres, QR code, salon ouvert sans nombre de joueurs à saisir | soirée YBZVV créée, relais connecté | ✅ réussi | 0.4 s |  | [capture](tests/preuves/SOI-01-salon-vide.jpg) |
| SOI-02 | SOIRÉE | Arrivée progressive par le QR code (prénom + avatar) | 6 | chaque joueur apparaît sur la télé, une seule fois | 6 joueurs affichés, identifiants aléatoires de 12 caractères | ✅ réussi | 2.5 s |  |  |
| SOI-03 | SOIRÉE | Deux joueurs choisissent le même prénom | 7 | le second est renommé (« Léa 2 ») : pas de confusion dans les jeux | renommé « Léa 2 » | ✅ réussi | 0.5 s |  |  |
| SOI-04 | SOIRÉE | Ajouter 6 jeux au programme, en retirer un | 0 | programme enregistré dans l'ordre choisi | kirukkal → chut → petitbac → kallan → bible:bible-quiz | ✅ réussi | 0.7 s |  |  |
| SOI-05 | SOIRÉE | Descendre Kirukkal de la 1re à la 4e place | 0 | ordre : Chut !, Petit Bac, Kallan !, Kirukkal, Bible Quiz | ordre appliqué sur la télé et sur les téléphones | ✅ réussi | 0.4 s |  |  |
| SOI-06 | SOIRÉE | Langue bilingue, 2 équipes, barème « Serré » puis barème personnalisé 12, 9, 7, 5, 3 (participation 2) | 7 | réglages enregistrés avant le démarrage ; équipes équilibrées | équipes 4 / 3 ; barème personnalisé accepté puis standard rétabli | ✅ réussi | 0.8 s |  | [capture](tests/preuves/SOI-06-salon-programme.jpg) |
| SOI-07 | SOIRÉE | L'organisateur démarre la soirée | 7 | annonce du jeu 1 sur la télé et sur les téléphones | jeu 1/5 annoncé partout | ✅ réussi | 0.3 s |  | [capture](tests/preuves/SOI-07-annonce-jeu.jpg) |
| SOI-08 | SOIRÉE | Lancer Chut ! : la télé ouvre le jeu, les téléphones suivent tout seuls | 7 | salle créée automatiquement, tous les joueurs entrés sans retaper leur prénom | salle PJSF, 7 joueurs entrés avec leur identité de soirée | ✅ réussi | 2.6 s |  | [capture](tests/preuves/SOI-08-chut-salon.jpg) |
| SOI-09 | SOIRÉE | Chut ! joué (niveau 1 réussi puis défaite), retour au classement | 7 | mêmes points pour tous selon les niveaux réussis ; téléphones revenus à la soirée | 2/6 niveaux → 3 point(s) chacun ; classement intermédiaire affiché | ✅ réussi | 16 s |  | [capture](tests/preuves/SOI-09-classement-apres-chut.jpg) |
| SOI-10 | SOIRÉE | Recharger la page de la télé sur le classement | 7 | même soirée, mêmes joueurs, mêmes points, téléphones toujours reliés | soirée restaurée depuis la sauvegarde de la télé, 7 téléphones reconnectés | ✅ réussi | 4.7 s |  |  |
| SOI-11 | SOIRÉE | Mettre la soirée en pause puis la reprendre | 7 | les téléphones affichent la pause ; rien n'est perdu | pause et reprise visibles sur les téléphones | ✅ réussi | 0.4 s |  |  |
| SOI-12 | SOIRÉE | Un nouveau joueur rejoint la soirée après le premier jeu | 8 | il entre avec 0 point ; les points des autres ne changent pas | Tardif inscrit avec 0 point, classement des autres inchangé | ✅ réussi | 0.5 s |  |  |
| SOI-13 | SOIRÉE | Petit Bac : la télé est rechargée en pleine manche | 8 | le pont reprend la même salle, la partie continue, les points arrivent au classement | salle DTPF reprise (manche en cours), partie finie, totaux exacts : {"Arun":13,"Léa":13,"Léa 2":13,"Priya":13,"Tom":13,"Tardif":10,"Maman":5,"Papa":5} | ✅ réussi | 17.5 s |  | [capture](tests/preuves/SOI-13-classement-apres-petit-bac.jpg) |
| SOI-14 | SOIRÉE | Kallan ! : un téléphone est rechargé en pleine partie, un autre est fermé (absent) | 8 | le joueur rechargé retrouve sa place ; l'absent garde ses points de soirée | joueur rechargé : une seule fiche ; Léa 2 absent pendant Kallan ! puis revenu avec ses 13 points | ✅ réussi | 45.8 s |  | [capture](tests/preuves/SOI-14-classement-apres-kallan.jpg) |
| SOI-15 | SOIRÉE | Panne d'un des deux relais pendant la soirée | 8 | la soirée continue sur le relais restant | relais 1 coupé : messages toujours transmis par le relais 2 | ✅ réussi | 1.9 s |  |  |
| SOI-16 | SOIRÉE | Kirukkal joué avec un seul relais en service | 8 | tous les joueurs entrent, dessins et réponses fonctionnent, points ajoutés | 8 dessins joués ; totaux exacts : {"Léa":29,"Priya":27,"Arun":24,"Papa":19,"Tom":18,"Léa 2":17,"Tardif":15,"Maman":12} | ✅ réussi | 39.3 s |  | [capture](tests/preuves/SOI-16-classement-apres-kirukkal.jpg) |
| SOI-17 | SOIRÉE | La télé perd toute sa mémoire (stockage effacé) puis rouvre ?tv=CODE | 8 | la soirée est récupérée depuis la copie gardée par les téléphones : mêmes joueurs, mêmes points, même étape | récupérée depuis un téléphone : 4 résultats, 8 joueurs, totaux identiques | ✅ réussi | 9.6 s |  |  |
| SOI-18 | SOIRÉE | Bible Quiz (Bible Family Games) comme dernier jeu, langue de la soirée appliquée | 8 | salle créée, langue « Français uniquement » déjà choisie, quiz joué, podium final | 10 questions ; dernier jeu → podium ; totaux exacts | ✅ réussi | 30.1 s |  | [capture](tests/preuves/SOI-18-podium-final.jpg) |
| SOI-19 | SOIRÉE | Classement général après 5 jeux | 8 | podium, classement complet, équipes, détail par jeu ; total = somme des jeux ; aucun point en double | vainqueur : Priya (35) ; 8 joueurs classés | ✅ réussi | 0.2 s |  | [capture](tests/preuves/SOI-19-detail-par-jeu.jpg) |
| SOI-20 | SOIRÉE | Rejouer l'enregistrement du dernier jeu et recharger la télé | 8 | les totaux ne bougent pas | totaux identiques après 2 ré-enregistrements et un rechargement | ✅ réussi | 0.1 s |  |  |
| SOI-21 | SOIRÉE | L'organisateur ferme la soirée | 8 | tous les téléphones affichent « La soirée est terminée » ; la sauvegarde est effacée | soirée fermée pour 8 téléphones, sauvegarde effacée | ✅ réussi | 0.2 s |  | [capture](tests/preuves/SOI-21-telephone-fin.jpg) |
| SOI-22 | SOIRÉE | Erreurs JavaScript pendant toute la soirée | 8 | aucune | aucune erreur JavaScript sur la télé ni sur les 8 téléphones | ✅ réussi | 0 s |  |  |

### Résistance : coupures, rechargements, doublons, pannes de relais

| ID | Jeu | Scénario | Joueurs | Résultat attendu | Résultat obtenu | Statut | Durée | Anomalie | Preuve |
|---|---|---|---|---|---|---|---|---|---|
| CHU-RES-01 | CHUT ! | Téléphone rechargé dans le salon | 6 | le joueur retrouve sa place, pas de doublon | J02 revenu seul, 6 joueurs | ✅ réussi | 3.8 s |  |  |
| CHU-RES-02 | CHUT ! | Téléphone rechargé en pleine partie | 6 | même identité, mêmes données de jeu (cartes, rôle, points, équipe) | J01 : même identifiant, mêmes cartes [73] | ✅ réussi | 1.7 s |  |  |
| CHU-RES-03 | CHUT ! | Coupure réseau de 25 s sur un téléphone en pleine partie | 6 | affiché « déconnecté » sans être éliminé ni retiré ; reconnexion automatique au retour du réseau | détectée, joueur gardé (ni éliminé ni retiré), revenu automatiquement | ✅ réussi | 19 s |  |  |
| CHU-RES-04 | CHUT ! | Fermeture brutale de 2 navigateurs en pleine partie | 6 | les 2 joueurs restent listés « déconnectés », la partie n'est pas bloquée pour les autres | J05 et J06 gardés en « déconnectés » ; 4 joueurs actifs | ✅ réussi | 17.8 s |  |  |
| CHU-RES-05 | CHUT ! | Page de la télé rechargée en pleine partie | 6 | même salle, même partie, les téléphones se reconnectent seuls | salle ARUW reprise en phase « ready », 4 téléphones reconnectés | ✅ réussi | 4.2 s |  |  |
| CHU-RES-06 | CHUT ! | Un des deux relais tombe en panne en pleine partie ; partie jouée jusqu'au bout sur l'autre | 4 | la partie se termine normalement | relais 1 coupé : partie terminée par le relais 2 (lost), puis relais 1 rétabli | ✅ réussi | 13.9 s | premier essai échoué (délai dépassé (12 s) : Chut : carte 63 posée par J06), puis réussi |  |
| CHU-RES-07 | CHUT ! | « Quitter la partie » sur un téléphone, puis « Revenir » | 4 | statut « a quitté » distinct de « déconnecté », retour possible sans doublon | départ annoncé, puis retour dans le salon | ✅ réussi | 0.5 s | premier essai échoué (page.click: Timeout 30000ms exceeded.), puis réussi |  |
| CHU-RES-08 | CHUT ! | 2 parties complètes de suite dans la même salle | 4 | chaque partie se termine ; pas de joueur fantôme ; scores cohérents | parties 2 et 3 terminées (niveau 3 ; niveau 3) | ✅ réussi | 28.3 s | premier essai échoué (délai dépassé (30 s) : salon prêt), puis réussi |  |
| CHU-RES-09 | CHUT ! | « Terminer la partie » sur la télé | 4 | tous les téléphones affichent « Le salon a été fermé par l'organisateur » | salon fermé pour les 4 téléphones, aucune salle bloquée | ✅ réussi | 0.2 s |  |  |
| CHU-RES-10 | CHUT ! | Fermer puis recréer 4 salons de suite | 1 | 4 codes différents, chaque salon accepte un joueur | YEHP, CYZR, BAMS, SDRH | ✅ réussi | 2.7 s |  |  |
| KAL-RES-01 | KALLAN ! | Téléphone rechargé dans le salon | 6 | le joueur retrouve sa place, pas de doublon | J02 revenu seul, 6 joueurs | ✅ réussi | 4.4 s |  |  |
| KAL-RES-02 | KALLAN ! | Téléphone rechargé en pleine partie | 6 | même identité, mêmes données de jeu (cartes, rôle, points, équipe) | J01 : même identifiant, même rôle (good) | ✅ réussi | 2.3 s |  |  |
| KAL-RES-03 | KALLAN ! | Coupure réseau de 25 s sur un téléphone en pleine partie | 6 | affiché « déconnecté » sans être éliminé ni retiré ; reconnexion automatique au retour du réseau | détectée, joueur gardé (ni éliminé ni retiré), revenu automatiquement | ✅ réussi | 23.8 s |  |  |
| KAL-RES-04 | KALLAN ! | Fermeture brutale de 2 navigateurs en pleine partie | 6 | les 2 joueurs restent listés « déconnectés », la partie n'est pas bloquée pour les autres | J05 et J06 gardés en « déconnectés » ; 4 joueurs actifs | ✅ réussi | 17.7 s |  |  |
| KAL-RES-05 | KALLAN ! | Page de la télé rechargée en pleine partie | 6 | même salle, même partie, les téléphones se reconnectent seuls | salle KKBA reprise en phase « reveal », 4 téléphones reconnectés | ✅ réussi | 3.7 s |  |  |
| KAL-RES-06 | KALLAN ! | Un des deux relais tombe en panne en pleine partie ; partie jouée jusqu'au bout sur l'autre | 4 | la partie se termine normalement | relais 1 coupé : partie terminée par le relais 2 (end), puis relais 1 rétabli | ✅ réussi | 49.7 s |  |  |
| KAL-RES-07 | KALLAN ! | « Quitter la partie » sur un téléphone, puis « Revenir » | 4 | statut « a quitté » distinct de « déconnecté », retour possible sans doublon | départ annoncé, puis retour dans le salon | ✅ réussi | 0.8 s |  |  |
| KAL-RES-08 | KALLAN ! | 2 parties complètes de suite dans la même salle | 4 | chaque partie se termine ; pas de joueur fantôme ; scores cohérents | parties 2 et 3 terminées (max 2 ; max 10) | ✅ réussi | 38.1 s | premier essai échoué (délai dépassé (30 s) : salon prêt), puis réussi |  |
| KAL-RES-09 | KALLAN ! | « Terminer la partie » sur la télé | 4 | tous les téléphones affichent « Le salon a été fermé par l'organisateur » | salon fermé pour les 4 téléphones, aucune salle bloquée | ✅ réussi | 0.1 s | premier essai échoué (délai dépassé (20 s) : téléphones prévenus), puis réussi |  |
| KAL-RES-10 | KALLAN ! | Fermer puis recréer 4 salons de suite | 1 | 4 codes différents, chaque salon accepte un joueur | KHCW, UXYR, GNCT, SGWQ | ✅ réussi | 3.4 s |  |  |
| PBA-RES-01 | PETIT BAC | Téléphone rechargé dans le salon | 6 | le joueur retrouve sa place, pas de doublon | J02 revenu seul, 6 joueurs | ✅ réussi | 3.8 s |  |  |
| PBA-RES-02 | PETIT BAC | Téléphone rechargé en pleine partie | 6 | même identité, mêmes données de jeu (cartes, rôle, points, équipe) | J01 : même identifiant, mêmes données | ✅ réussi | 1.7 s |  |  |
| PBA-RES-03 | PETIT BAC | Coupure réseau de 25 s sur un téléphone en pleine partie | 6 | affiché « déconnecté » sans être éliminé ni retiré ; reconnexion automatique au retour du réseau | détectée, joueur gardé (ni éliminé ni retiré), revenu automatiquement | ✅ réussi | 24.9 s |  |  |
| PBA-RES-04 | PETIT BAC | Fermeture brutale de 2 navigateurs en pleine partie | 6 | les 2 joueurs restent listés « déconnectés », la partie n'est pas bloquée pour les autres | J05 et J06 gardés en « déconnectés » ; 4 joueurs actifs | ✅ réussi | 20.9 s |  |  |
| PBA-RES-05 | PETIT BAC | Page de la télé rechargée en pleine partie | 6 | même salle, même partie, les téléphones se reconnectent seuls | salle RMYW reprise en phase « play », 4 téléphones reconnectés | ✅ réussi | 2 s |  |  |
| PBA-RES-06 | PETIT BAC | Un des deux relais tombe en panne en pleine partie ; partie jouée jusqu'au bout sur l'autre | 4 | la partie se termine normalement | relais 1 coupé : partie terminée par le relais 2 (final), puis relais 1 rétabli | ✅ réussi | 9.9 s |  |  |
| PBA-RES-07 | PETIT BAC | « Quitter la partie » sur un téléphone, puis « Revenir » | 4 | statut « a quitté » distinct de « déconnecté », retour possible sans doublon | départ annoncé, puis retour dans le salon | ✅ réussi | 0.6 s |  |  |
| PBA-RES-08 | PETIT BAC | 2 parties complètes de suite dans la même salle | 4 | chaque partie se termine ; pas de joueur fantôme ; scores cohérents | parties 2 et 3 terminées (max 80 ; max 80) | ✅ réussi | 23.3 s | premier essai échoué (délai dépassé (20 s) : Petit Bac : champs affichés), puis réussi |  |
| PBA-RES-09 | PETIT BAC | « Terminer la partie » sur la télé | 4 | tous les téléphones affichent « Le salon a été fermé par l'organisateur » | salon fermé pour les 4 téléphones, aucune salle bloquée | ✅ réussi | 0.2 s | premier essai échoué (délai dépassé (20 s) : téléphones prévenus), puis réussi |  |
| PBA-RES-10 | PETIT BAC | Fermer puis recréer 4 salons de suite | 1 | 4 codes différents, chaque salon accepte un joueur | BCCZ, WTTA, NUQW, ECKK | ✅ réussi | 2.9 s |  |  |
| KIR-RES-01 | KIRUKKAL | Téléphone rechargé dans le salon | 6 | le joueur retrouve sa place, pas de doublon | J02 revenu seul, 6 joueurs | ✅ réussi | 5.5 s |  |  |
| KIR-RES-02 | KIRUKKAL | Téléphone rechargé en pleine partie | 6 | même identité, mêmes données de jeu (cartes, rôle, points, équipe) | J01 : même identifiant, mêmes données | ✅ réussi | 1.7 s |  |  |
| KIR-RES-03 | KIRUKKAL | Coupure réseau de 25 s sur un téléphone en pleine partie | 6 | affiché « déconnecté » sans être éliminé ni retiré ; reconnexion automatique au retour du réseau | détectée, joueur gardé (ni éliminé ni retiré), revenu automatiquement | ✅ réussi | 23.4 s |  |  |
| KIR-RES-04 | KIRUKKAL | Fermeture brutale de 2 navigateurs en pleine partie | 6 | les 2 joueurs restent listés « déconnectés », la partie n'est pas bloquée pour les autres | J05 et J06 gardés en « déconnectés » ; 4 joueurs actifs | ✅ réussi | 17.8 s |  |  |
| KIR-RES-05 | KIRUKKAL | Page de la télé rechargée en pleine partie | 6 | même salle, même partie, les téléphones se reconnectent seuls | salle DYDD reprise en phase « choose », 4 téléphones reconnectés | ✅ réussi | 4.7 s |  |  |
| KIR-RES-06 | KIRUKKAL | Un des deux relais tombe en panne en pleine partie ; partie jouée jusqu'au bout sur l'autre | 4 | la partie se termine normalement | relais 1 coupé : partie terminée par le relais 2 (end), puis relais 1 rétabli | ✅ réussi | 12.3 s |  |  |
| KIR-RES-07 | KIRUKKAL | « Quitter la partie » sur un téléphone, puis « Revenir » | 4 | statut « a quitté » distinct de « déconnecté », retour possible sans doublon | départ annoncé, puis retour dans le salon | ✅ réussi | 0.8 s |  |  |
| KIR-RES-08 | KIRUKKAL | 2 parties complètes de suite dans la même salle | 4 | chaque partie se termine ; pas de joueur fantôme ; scores cohérents | parties 2 et 3 terminées (max 325 ; max 340) | ✅ réussi | 32.8 s |  |  |
| KIR-RES-09 | KIRUKKAL | « Terminer la partie » sur la télé | 4 | tous les téléphones affichent « Le salon a été fermé par l'organisateur » | salon fermé pour les 4 téléphones, aucune salle bloquée | ✅ réussi | 0.3 s |  |  |
| KIR-RES-10 | KIRUKKAL | Fermer puis recréer 4 salons de suite | 1 | 4 codes différents, chaque salon accepte un joueur | YHBN, WTTG, QUYK, BFFF | ✅ réussi | 6.4 s |  |  |
| BFG-RES-01 | BIBLE FAMILY | Téléphone rechargé dans le salon | 6 | le joueur retrouve sa place, pas de doublon | J02 revenu seul, 6 joueurs | ✅ réussi | 4.7 s |  |  |
| BFG-RES-02 | BIBLE FAMILY | Téléphone rechargé en pleine partie | 6 | même identité, mêmes données de jeu (cartes, rôle, points, équipe) | J01 : même identifiant, mêmes données | ✅ réussi | 2.1 s |  |  |
| BFG-RES-03 | BIBLE FAMILY | Coupure réseau de 25 s sur un téléphone en pleine partie | 6 | affiché « déconnecté » sans être éliminé ni retiré ; reconnexion automatique au retour du réseau | détectée, joueur gardé (ni éliminé ni retiré), revenu automatiquement | ✅ réussi | 23.9 s |  |  |
| BFG-RES-04 | BIBLE FAMILY | Fermeture brutale de 2 navigateurs en pleine partie | 6 | les 2 joueurs restent listés « déconnectés », la partie n'est pas bloquée pour les autres | J05 et J06 gardés en « déconnectés » ; 4 joueurs actifs | ✅ réussi | 20.8 s |  |  |
| BFG-RES-05 | BIBLE FAMILY | Page de la télé rechargée en pleine partie | 6 | même salle, même partie, les téléphones se reconnectent seuls | salle QWQE reprise en phase « play », 4 téléphones reconnectés | ✅ réussi | 2.7 s |  |  |
| BFG-RES-06 | BIBLE FAMILY | Un des deux relais tombe en panne en pleine partie ; partie jouée jusqu'au bout sur l'autre | 4 | la partie se termine normalement | partie terminée (ce test Bible utilise un seul relais local ; la bascule entre 2 relais est testée dans la soirée) | ✅ réussi | 13.4 s |  |  |
| BFG-RES-07 | BIBLE FAMILY | « Quitter la partie » sur un téléphone, puis « Revenir » | 4 | statut « a quitté » distinct de « déconnecté », retour possible sans doublon | départ annoncé, puis retour dans le salon | ✅ réussi | 0.7 s |  |  |
| ALL-RES-JS | TOUS | Erreurs JavaScript pendant les tests de résistance |  | aucune | aucune | ✅ réussi | 0 s |  |  |
| BFG-RES-08 | BIBLE FAMILY | 2 parties complètes de suite dans la même salle | 4 | chaque partie se termine ; pas de joueur fantôme ; scores cohérents | parties 2 et 3 terminées (max 435 ; max 1010) | ✅ réussi | 44.9 s |  |  |
| BFG-RES-09 | BIBLE FAMILY | « Terminer la partie » sur la télé | 4 | tous les téléphones affichent « Le salon a été fermé par l'organisateur » | salon fermé pour les 4 téléphones, aucune salle bloquée | ✅ réussi | 0.2 s |  |  |
| BFG-RES-10 | BIBLE FAMILY | Fermer puis recréer 4 salons de suite | 1 | 4 codes différents, chaque salon accepte un joueur | WYJT, HWKD, YEER, AAZR | ✅ réussi | 5.9 s |  |  |

### Sécurité et cohérence : messages forgés, secrets

| ID | Jeu | Scénario | Joueurs | Résultat attendu | Résultat obtenu | Statut | Durée | Anomalie | Preuve |
|---|---|---|---|---|---|---|---|---|---|
| CHU-SEC-01 | CHUT ! | Écoute du relais pendant une partie : les secrets sont-ils envoyés aux mauvais joueurs ? | 4 | chaque téléphone ne reçoit que ses propres secrets ; rien de secret sur un sujet commun | chaque téléphone ne reçoit que sa propre main (les autres : seulement le nombre de cartes). Messages lisibles en clair par qui écouterait le relais | ✅ réussi | 0.9 s |  |  |
| CHU-SEC-02 | CHUT ! | Écran de la télé pendant la partie | 4 | aucun secret (cartes, mots, rôles, réponses) visible sur la télé | cartes des joueurs affichées de dos | ✅ réussi | 0.1 s |  | [capture](tests/preuves/CHU-SEC-02-tv.jpg) |
| CHU-SEC-03 | CHUT ! | Un appareil inconnu envoie du texte invalide, de faux scores, un prénom de 5 000 caractères et du HTML | 4 | la télé ne plante pas, aucun score ni joueur modifié, aucun HTML interprété | télé stable, scores et joueurs intacts, HTML non interprété ; intrus refusés (partie en cours) | ✅ réussi | 2.6 s |  |  |
| CHU-SEC-04 | CHUT ! | Même réponse envoyée plusieurs fois ; réponse envoyée après la fin | 4 | une réponse ne compte qu'une fois ; une réponse tardive est ignorée | triple clic : une seule carte posée, aucune vie perdue | ✅ réussi | 4.6 s |  |  |
| KAL-SEC-01 | KALLAN ! | Écoute du relais pendant une partie : les secrets sont-ils envoyés aux mauvais joueurs ? | 4 | chaque téléphone ne reçoit que ses propres secrets ; rien de secret sur un sujet commun | 30 messages chiffrés (AES-GCM), aucun mot secret ni rôle lisible sur le relais | ✅ réussi | 1.3 s |  |  |
| KAL-SEC-02 | KALLAN ! | Écran de la télé pendant la partie | 4 | aucun secret (cartes, mots, rôles, réponses) visible sur la télé | ni mots ni rôles sur la télé | ✅ réussi | 0.1 s |  | [capture](tests/preuves/KAL-SEC-02-tv.jpg) |
| KAL-SEC-03 | KALLAN ! | Un appareil inconnu envoie du texte invalide, de faux scores, un prénom de 5 000 caractères et du HTML | 4 | la télé ne plante pas, aucun score ni joueur modifié, aucun HTML interprété | télé stable, scores et joueurs intacts, HTML non interprété ; intrus refusés (partie en cours) | ✅ réussi | 2.5 s |  |  |
| KAL-SEC-04 | KALLAN ! | Même réponse envoyée plusieurs fois ; réponse envoyée après la fin | 4 | une réponse ne compte qu'une fois ; une réponse tardive est ignorée | au plus un vote par joueur (3 votes au dernier tour) ; rien ne bouge après la fin | ✅ réussi | 24.4 s |  |  |
| PBA-SEC-01 | PETIT BAC | Écoute du relais pendant une partie : les secrets sont-ils envoyés aux mauvais joueurs ? | 4 | chaque téléphone ne reçoit que ses propres secrets ; rien de secret sur un sujet commun | la réponse de J01 n'est envoyée à aucun autre téléphone avant la correction (1 envoi(s) vers la télé, lisible(s) en clair sur le relais) | ✅ réussi | 8.3 s |  |  |
| PBA-SEC-02 | PETIT BAC | Écran de la télé pendant la partie | 4 | aucun secret (cartes, mots, rôles, réponses) visible sur la télé | aucune réponse affichée pendant la manche | ✅ réussi | 0.1 s |  | [capture](tests/preuves/PBA-SEC-02-tv.jpg) |
| PBA-SEC-03 | PETIT BAC | Un appareil inconnu envoie du texte invalide, de faux scores, un prénom de 5 000 caractères et du HTML | 4 | la télé ne plante pas, aucun score ni joueur modifié, aucun HTML interprété | télé stable, scores et joueurs intacts, HTML non interprété ; intrus refusés (partie en cours) | ✅ réussi | 2.5 s |  |  |
| PBA-SEC-04 | PETIT BAC | Même réponse envoyée plusieurs fois ; réponse envoyée après la fin | 4 | une réponse ne compte qu'une fois ; une réponse tardive est ignorée | STOP simultanés : une seule fin de manche ; réponse envoyée après le STOP ignorée ; scores ≤ 80 | ✅ réussi | 7.5 s |  |  |
| KIR-SEC-01 | KIRUKKAL | Écoute du relais pendant une partie : les secrets sont-ils envoyés aux mauvais joueurs ? | 4 | chaque téléphone ne reçoit que ses propres secrets ; rien de secret sur un sujet commun | le mot « Sac à main » n'est envoyé qu'au dessinateur ; il circule en clair sur son sujet privé du relais | ✅ réussi | 1.2 s | premier essai échoué (page.evaluate: TypeError: Cannot read properties of null (reading 'click')), puis réussi |  |
| KIR-SEC-02 | KIRUKKAL | Écran de la télé pendant la partie | 4 | aucun secret (cartes, mots, rôles, réponses) visible sur la télé | mot à deviner absent de la télé | ✅ réussi | 0.2 s |  | [capture](tests/preuves/KIR-SEC-02-tv.jpg) |
| KIR-SEC-03 | KIRUKKAL | Un appareil inconnu envoie du texte invalide, de faux scores, un prénom de 5 000 caractères et du HTML | 4 | la télé ne plante pas, aucun score ni joueur modifié, aucun HTML interprété | télé stable, scores et joueurs intacts, HTML non interprété ; intrus refusés (partie en cours) | ✅ réussi | 2.6 s |  |  |
| KIR-SEC-04 | KIRUKKAL | Même réponse envoyée plusieurs fois ; réponse envoyée après la fin | 4 | une réponse ne compte qu'une fois ; une réponse tardive est ignorée | bonne réponse rejouée 5 fois : 95 points une seule fois ; réponse après la fin du dessin ignorée | ✅ réussi | 2.3 s | premier essai échoué (Cannot read properties of null (reading 'fr')), puis réussi |  |
| BFG-SEC-01 | BIBLE FAMILY | Écoute du relais pendant une partie : les secrets sont-ils envoyés aux mauvais joueurs ? | 4 | chaque téléphone ne reçoit que ses propres secrets ; rien de secret sur un sujet commun | 12 états envoyés pendant la question : ni bonne réponse, ni explication avant la révélation | ✅ réussi | 4.2 s |  |  |
| BFG-SEC-02 | BIBLE FAMILY | Écran de la télé pendant la partie | 4 | aucun secret (cartes, mots, rôles, réponses) visible sur la télé | bonne réponse non marquée avant la révélation | ✅ réussi | 0.2 s |  | [capture](tests/preuves/BFG-SEC-02-tv.jpg) |
| BFG-SEC-03 | BIBLE FAMILY | Un appareil inconnu envoie du texte invalide, de faux scores, un prénom de 5 000 caractères et du HTML | 4 | la télé ne plante pas, aucun score ni joueur modifié, aucun HTML interprété | télé stable, scores et joueurs intacts, HTML non interprété ; intrus refusés (partie en cours) | ✅ réussi | 2.5 s |  |  |
| BFG-SEC-04 | BIBLE FAMILY | Même réponse envoyée plusieurs fois ; réponse envoyée après la fin | 4 | une réponse ne compte qu'une fois ; une réponse tardive est ignorée | une seule réponse par joueur ; réponses après la révélation ignorées | ✅ réussi | 2.2 s |  |  |

### Multi-écrans : télé, téléphones, tablette

| ID | Jeu | Scénario | Joueurs | Résultat attendu | Résultat obtenu | Statut | Durée | Anomalie | Preuve |
|---|---|---|---|---|---|---|---|---|---|
| CHU-ECR-TV-1920-S | CHUT ! | Écran télé, salon, TV 1920 × 1080 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/CHU-ECR-TV-1920-salon.jpg) |
| CHU-ECR-TV-1366-S | CHUT ! | Écran télé, salon, Ordinateur 1366 × 768 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/CHU-ECR-TV-1366-salon.jpg) |
| CHU-ECR-TV-PORT-S | CHUT ! | Écran télé, salon, TV diffusée depuis un téléphone en portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 142 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/CHU-ECR-TV-PORT-salon.jpg) |
| CHU-ECR-TV-PAYS-S | CHUT ! | Écran télé, salon, TV diffusée depuis un téléphone en paysage | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 77 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/CHU-ECR-TV-PAYS-salon.jpg) |
| CHU-ECR-TEL-PHON-S | CHUT ! | Téléphone joueur, salon, Android (Pixel 7) portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/CHU-ECR-TEL-phone-salon.jpg) |
| CHU-ECR-TEL-IPHO-S | CHUT ! | Téléphone joueur, salon, iPhone 13 portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/CHU-ECR-TEL-iphone-salon.jpg) |
| CHU-ECR-TEL-SMAL-S | CHUT ! | Téléphone joueur, salon, petit téléphone 320 × 568 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 10 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/CHU-ECR-TEL-small-salon.jpg) |
| CHU-ECR-TEL-LAND-S | CHUT ! | Téléphone joueur, salon, téléphone paysage 915 × 412 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 28 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/CHU-ECR-TEL-landscape-salon.jpg) |
| CHU-ECR-TEL-TABL-S | CHUT ! | Téléphone joueur, salon, tablette 820 × 1180 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/CHU-ECR-TEL-tablet-salon.jpg) |
| CHU-ECR-TV-1920-P | CHUT ! | Écran télé, partie, TV 1920 × 1080 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/CHU-ECR-TV-1920-partie.jpg) |
| CHU-ECR-TV-1366-P | CHUT ! | Écran télé, partie, Ordinateur 1366 × 768 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 12 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/CHU-ECR-TV-1366-partie.jpg) |
| CHU-ECR-TV-PORT-P | CHUT ! | Écran télé, partie, TV diffusée depuis un téléphone en portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 314 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/CHU-ECR-TV-PORT-partie.jpg) |
| CHU-ECR-TV-PAYS-P | CHUT ! | Écran télé, partie, TV diffusée depuis un téléphone en paysage | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 11 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/CHU-ECR-TV-PAYS-partie.jpg) |
| CHU-ECR-TEL-PHON-P | CHUT ! | Téléphone joueur, partie, Android (Pixel 7) portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/CHU-ECR-TEL-phone-partie.jpg) |
| CHU-ECR-TEL-IPHO-P | CHUT ! | Téléphone joueur, partie, iPhone 13 portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/CHU-ECR-TEL-iphone-partie.jpg) |
| CHU-ECR-TEL-SMAL-P | CHUT ! | Téléphone joueur, partie, petit téléphone 320 × 568 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/CHU-ECR-TEL-small-partie.jpg) |
| CHU-ECR-TEL-LAND-P | CHUT ! | Téléphone joueur, partie, téléphone paysage 915 × 412 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 126 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/CHU-ECR-TEL-landscape-partie.jpg) |
| CHU-ECR-TEL-TABL-P | CHUT ! | Téléphone joueur, partie, tablette 820 × 1180 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/CHU-ECR-TEL-tablet-partie.jpg) |
| KAL-ECR-TV-1920-S | KALLAN ! | Écran télé, salon, TV 1920 × 1080 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 249 px ; 40 texte(s) de télé sous 1,6 % de la hauteur | ✅ réussi | 0.9 s |  | [capture](tests/preuves/KAL-ECR-TV-1920-salon.jpg) |
| KAL-ECR-TV-1366-S | KALLAN ! | Écran télé, salon, Ordinateur 1366 × 768 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 437 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/KAL-ECR-TV-1366-salon.jpg) |
| KAL-ECR-TV-PORT-S | KALLAN ! | Écran télé, salon, TV diffusée depuis un téléphone en portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 1756 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/KAL-ECR-TV-PORT-salon.jpg) |
| KAL-ECR-TV-PAYS-S | KALLAN ! | Écran télé, salon, TV diffusée depuis un téléphone en paysage | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 1159 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/KAL-ECR-TV-PAYS-salon.jpg) |
| KAL-ECR-TEL-PHON-S | KALLAN ! | Téléphone joueur, salon, Android (Pixel 7) portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 1165 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/KAL-ECR-TEL-phone-salon.jpg) |
| KAL-ECR-TEL-IPHO-S | KALLAN ! | Téléphone joueur, salon, iPhone 13 portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/KAL-ECR-TEL-iphone-salon.jpg) |
| KAL-ECR-TEL-SMAL-S | KALLAN ! | Téléphone joueur, salon, petit téléphone 320 × 568 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 109 px | ✅ réussi | 1 s |  | [capture](tests/preuves/KAL-ECR-TEL-small-salon.jpg) |
| KAL-ECR-TEL-LAND-S | KALLAN ! | Téléphone joueur, salon, téléphone paysage 915 × 412 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 149 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/KAL-ECR-TEL-landscape-salon.jpg) |
| KAL-ECR-TEL-TABL-S | KALLAN ! | Téléphone joueur, salon, tablette 820 × 1180 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/KAL-ECR-TEL-tablet-salon.jpg) |
| KAL-ECR-TV-1920-P | KALLAN ! | Écran télé, partie, TV 1920 × 1080 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/KAL-ECR-TV-1920-partie.jpg) |
| KAL-ECR-TV-1366-P | KALLAN ! | Écran télé, partie, Ordinateur 1366 × 768 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/KAL-ECR-TV-1366-partie.jpg) |
| KAL-ECR-TV-PORT-P | KALLAN ! | Écran télé, partie, TV diffusée depuis un téléphone en portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/KAL-ECR-TV-PORT-partie.jpg) |
| KAL-ECR-TV-PAYS-P | KALLAN ! | Écran télé, partie, TV diffusée depuis un téléphone en paysage | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/KAL-ECR-TV-PAYS-partie.jpg) |
| KAL-ECR-TEL-PHON-P | KALLAN ! | Téléphone joueur, partie, Android (Pixel 7) portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.7 s |  | [capture](tests/preuves/KAL-ECR-TEL-phone-partie.jpg) |
| KAL-ECR-TEL-IPHO-P | KALLAN ! | Téléphone joueur, partie, iPhone 13 portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 91 px | ✅ réussi | 0.7 s |  | [capture](tests/preuves/KAL-ECR-TEL-iphone-partie.jpg) |
| KAL-ECR-TEL-SMAL-P | KALLAN ! | Téléphone joueur, partie, petit téléphone 320 × 568 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 115 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/KAL-ECR-TEL-small-partie.jpg) |
| KAL-ECR-TEL-LAND-P | KALLAN ! | Téléphone joueur, partie, téléphone paysage 915 × 412 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 378 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/KAL-ECR-TEL-landscape-partie.jpg) |
| KAL-ECR-TEL-TABL-P | KALLAN ! | Téléphone joueur, partie, tablette 820 × 1180 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/KAL-ECR-TEL-tablet-partie.jpg) |
| PBA-ECR-TV-1920-S | PETIT BAC | Écran télé, salon, TV 1920 × 1080 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — 19 texte(s) de télé sous 1,6 % de la hauteur | ✅ réussi | 0.9 s |  | [capture](tests/preuves/PBA-ECR-TV-1920-salon.jpg) |
| PBA-ECR-TV-1366-S | PETIT BAC | Écran télé, salon, Ordinateur 1366 × 768 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 244 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TV-1366-salon.jpg) |
| PBA-ECR-TV-PORT-S | PETIT BAC | Écran télé, salon, TV diffusée depuis un téléphone en portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 463 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TV-PORT-salon.jpg) |
| PBA-ECR-TV-PAYS-S | PETIT BAC | Écran télé, salon, TV diffusée depuis un téléphone en paysage | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 387 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TV-PAYS-salon.jpg) |
| PBA-ECR-TEL-PHON-S | PETIT BAC | Téléphone joueur, salon, Android (Pixel 7) portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TEL-phone-salon.jpg) |
| PBA-ECR-TEL-IPHO-S | PETIT BAC | Téléphone joueur, salon, iPhone 13 portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/PBA-ECR-TEL-iphone-salon.jpg) |
| PBA-ECR-TEL-SMAL-S | PETIT BAC | Téléphone joueur, salon, petit téléphone 320 × 568 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 38 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/PBA-ECR-TEL-small-salon.jpg) |
| PBA-ECR-TEL-LAND-S | PETIT BAC | Téléphone joueur, salon, téléphone paysage 915 × 412 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 91 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/PBA-ECR-TEL-landscape-salon.jpg) |
| PBA-ECR-TEL-TABL-S | PETIT BAC | Téléphone joueur, salon, tablette 820 × 1180 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TEL-tablet-salon.jpg) |
| PBA-ECR-TV-1920-P | PETIT BAC | Écran télé, partie, TV 1920 × 1080 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TV-1920-partie.jpg) |
| PBA-ECR-TV-1366-P | PETIT BAC | Écran télé, partie, Ordinateur 1366 × 768 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TV-1366-partie.jpg) |
| PBA-ECR-TV-PORT-P | PETIT BAC | Écran télé, partie, TV diffusée depuis un téléphone en portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 182 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TV-PORT-partie.jpg) |
| PBA-ECR-TV-PAYS-P | PETIT BAC | Écran télé, partie, TV diffusée depuis un téléphone en paysage | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TV-PAYS-partie.jpg) |
| PBA-ECR-TEL-PHON-P | PETIT BAC | Téléphone joueur, partie, Android (Pixel 7) portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 342 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/PBA-ECR-TEL-phone-partie.jpg) |
| PBA-ECR-TEL-IPHO-P | PETIT BAC | Téléphone joueur, partie, iPhone 13 portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 517 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/PBA-ECR-TEL-iphone-partie.jpg) |
| PBA-ECR-TEL-SMAL-P | PETIT BAC | Téléphone joueur, partie, petit téléphone 320 × 568 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 613 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/PBA-ECR-TEL-small-partie.jpg) |
| PBA-ECR-TEL-LAND-P | PETIT BAC | Téléphone joueur, partie, téléphone paysage 915 × 412 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 769 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TEL-landscape-partie.jpg) |
| PBA-ECR-TEL-TABL-P | PETIT BAC | Téléphone joueur, partie, tablette 820 × 1180 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TEL-tablet-partie.jpg) |
| KIR-ECR-TV-1920-S | KIRUKKAL | Écran télé, salon, TV 1920 × 1080 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 14 px ; 81 texte(s) de télé sous 1,6 % de la hauteur | ✅ réussi | 1.1 s |  | [capture](tests/preuves/KIR-ECR-TV-1920-salon.jpg) |
| KIR-ECR-TV-1366-S | KIRUKKAL | Écran télé, salon, Ordinateur 1366 × 768 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 143 px | ✅ réussi | 1 s |  | [capture](tests/preuves/KIR-ECR-TV-1366-salon.jpg) |
| KIR-ECR-TV-PORT-S | KIRUKKAL | Écran télé, salon, TV diffusée depuis un téléphone en portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 2349 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/KIR-ECR-TV-PORT-salon.jpg) |
| KIR-ECR-TV-PAYS-S | KIRUKKAL | Écran télé, salon, TV diffusée depuis un téléphone en paysage | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 464 px | ✅ réussi | 1 s |  | [capture](tests/preuves/KIR-ECR-TV-PAYS-salon.jpg) |
| KIR-ECR-TEL-PHON-S | KIRUKKAL | Téléphone joueur, salon, Android (Pixel 7) portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1.1 s |  | [capture](tests/preuves/KIR-ECR-TEL-phone-salon.jpg) |
| KIR-ECR-TEL-IPHO-S | KIRUKKAL | Téléphone joueur, salon, iPhone 13 portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1.1 s |  | [capture](tests/preuves/KIR-ECR-TEL-iphone-salon.jpg) |
| KIR-ECR-TEL-SMAL-S | KIRUKKAL | Téléphone joueur, salon, petit téléphone 320 × 568 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1.1 s |  | [capture](tests/preuves/KIR-ECR-TEL-small-salon.jpg) |
| KIR-ECR-TEL-LAND-S | KIRUKKAL | Téléphone joueur, salon, téléphone paysage 915 × 412 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1 s |  | [capture](tests/preuves/KIR-ECR-TEL-landscape-salon.jpg) |
| KIR-ECR-TEL-TABL-S | KIRUKKAL | Téléphone joueur, salon, tablette 820 × 1180 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1.3 s |  | [capture](tests/preuves/KIR-ECR-TEL-tablet-salon.jpg) |
| KIR-ECR-TV-1920-P | KIRUKKAL | Écran télé, partie, TV 1920 × 1080 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1.1 s |  | [capture](tests/preuves/KIR-ECR-TV-1920-partie.jpg) |
| KIR-ECR-TV-1366-P | KIRUKKAL | Écran télé, partie, Ordinateur 1366 × 768 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1.1 s |  | [capture](tests/preuves/KIR-ECR-TV-1366-partie.jpg) |
| KIR-ECR-TV-PORT-P | KIRUKKAL | Écran télé, partie, TV diffusée depuis un téléphone en portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 138 px | ✅ réussi | 1 s |  | [capture](tests/preuves/KIR-ECR-TV-PORT-partie.jpg) |
| KIR-ECR-TV-PAYS-P | KIRUKKAL | Écran télé, partie, TV diffusée depuis un téléphone en paysage | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1.1 s |  | [capture](tests/preuves/KIR-ECR-TV-PAYS-partie.jpg) |
| KIR-ECR-TEL-PHON-P | KIRUKKAL | Téléphone joueur, partie, Android (Pixel 7) portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1.1 s |  | [capture](tests/preuves/KIR-ECR-TEL-phone-partie.jpg) |
| KIR-ECR-TEL-IPHO-P | KIRUKKAL | Téléphone joueur, partie, iPhone 13 portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1.1 s |  | [capture](tests/preuves/KIR-ECR-TEL-iphone-partie.jpg) |
| KIR-ECR-TEL-SMAL-P | KIRUKKAL | Téléphone joueur, partie, petit téléphone 320 × 568 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1.2 s |  | [capture](tests/preuves/KIR-ECR-TEL-small-partie.jpg) |
| KIR-ECR-TEL-LAND-P | KIRUKKAL | Téléphone joueur, partie, téléphone paysage 915 × 412 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1.1 s |  | [capture](tests/preuves/KIR-ECR-TEL-landscape-partie.jpg) |
| KIR-ECR-TEL-TABL-P | KIRUKKAL | Téléphone joueur, partie, tablette 820 × 1180 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1.1 s |  | [capture](tests/preuves/KIR-ECR-TEL-tablet-partie.jpg) |
| BFG-ECR-TV-1920-S | BIBLE FAMILY | Écran télé, salon, TV 1920 × 1080 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — 17 texte(s) de télé sous 1,6 % de la hauteur | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TV-1920-salon.jpg) |
| BFG-ECR-TV-1366-S | BIBLE FAMILY | Écran télé, salon, Ordinateur 1366 × 768 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 143 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TV-1366-salon.jpg) |
| BFG-ECR-TV-PORT-S | BIBLE FAMILY | Écran télé, salon, TV diffusée depuis un téléphone en portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 914 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/BFG-ECR-TV-PORT-salon.jpg) |
| BFG-ECR-TV-PAYS-S | BIBLE FAMILY | Écran télé, salon, TV diffusée depuis un téléphone en paysage | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 902 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/BFG-ECR-TV-PAYS-salon.jpg) |
| BFG-ECR-TEL-PHON-S | BIBLE FAMILY | Téléphone joueur, salon, Android (Pixel 7) portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1 s |  | [capture](tests/preuves/BFG-ECR-TEL-phone-salon.jpg) |
| BFG-ECR-TEL-IPHO-S | BIBLE FAMILY | Téléphone joueur, salon, iPhone 13 portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TEL-iphone-salon.jpg) |
| BFG-ECR-TEL-SMAL-S | BIBLE FAMILY | Téléphone joueur, salon, petit téléphone 320 × 568 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1 s |  | [capture](tests/preuves/BFG-ECR-TEL-small-salon.jpg) |
| BFG-ECR-TEL-LAND-S | BIBLE FAMILY | Téléphone joueur, salon, téléphone paysage 915 × 412 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TEL-landscape-salon.jpg) |
| BFG-ECR-TEL-TABL-S | BIBLE FAMILY | Téléphone joueur, salon, tablette 820 × 1180 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TEL-tablet-salon.jpg) |
| BFG-ECR-TV-1920-P | BIBLE FAMILY | Écran télé, partie, TV 1920 × 1080 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — 1 texte(s) de télé sous 1,6 % de la hauteur | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TV-1920-partie.jpg) |
| BFG-ECR-TV-1366-P | BIBLE FAMILY | Écran télé, partie, Ordinateur 1366 × 768 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TV-1366-partie.jpg) |
| BFG-ECR-TV-PORT-P | BIBLE FAMILY | Écran télé, partie, TV diffusée depuis un téléphone en portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 33 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/BFG-ECR-TV-PORT-partie.jpg) |
| BFG-ECR-TV-PAYS-P | BIBLE FAMILY | Écran télé, partie, TV diffusée depuis un téléphone en paysage | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/BFG-ECR-TV-PAYS-partie.jpg) |
| BFG-ECR-TEL-PHON-P | BIBLE FAMILY | Téléphone joueur, partie, Android (Pixel 7) portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TEL-phone-partie.jpg) |
| BFG-ECR-TEL-IPHO-P | BIBLE FAMILY | Téléphone joueur, partie, iPhone 13 portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 69 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TEL-iphone-partie.jpg) |
| BFG-ECR-TEL-SMAL-P | BIBLE FAMILY | Téléphone joueur, partie, petit téléphone 320 × 568 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 236 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TEL-small-partie.jpg) |
| BFG-ECR-TEL-LAND-P | BIBLE FAMILY | Téléphone joueur, partie, téléphone paysage 915 × 412 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 321 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/BFG-ECR-TEL-landscape-partie.jpg) |
| BFG-ECR-TEL-TABL-P | BIBLE FAMILY | Téléphone joueur, partie, tablette 820 × 1180 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TEL-tablet-partie.jpg) |
| ACC-ECR-1920 | ACCUEIL | Accueil des jeux, TV 1920 × 1080 |  | les 5 jeux et la soirée visibles, aucun débordement | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/ACC-ECR-1920.jpg) |
| ACC-ECR-1366 | ACCUEIL | Accueil des jeux, Ordinateur 1366 × 768 |  | les 5 jeux et la soirée visibles, aucun débordement | sans débordement, boutons atteignables — défilement vertical 350 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/ACC-ECR-1366.jpg) |
| ACC-ECR-PORT | ACCUEIL | Accueil des jeux, TV diffusée depuis un téléphone en portrait |  | les 5 jeux et la soirée visibles, aucun débordement | sans débordement, boutons atteignables — défilement vertical 922 px | ✅ réussi | 0.7 s |  | [capture](tests/preuves/ACC-ECR-PORT.jpg) |
| ACC-ECR-PAYS | ACCUEIL | Accueil des jeux, TV diffusée depuis un téléphone en paysage |  | les 5 jeux et la soirée visibles, aucun débordement | sans débordement, boutons atteignables — défilement vertical 183 px | ✅ réussi | 0.7 s |  | [capture](tests/preuves/ACC-ECR-PAYS.jpg) |
| SOI-ECR-TV-1920-salon | SOIRÉE | Écran télé, salon, TV 1920 × 1080 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 211 px ; 20 texte(s) de télé sous 1,6 % de la hauteur | ✅ réussi | 0.9 s |  | [capture](tests/preuves/SOI-ECR-TV-1920-salon.jpg) |
| SOI-ECR-TV-1366-salon | SOIRÉE | Écran télé, salon, Ordinateur 1366 × 768 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 313 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/SOI-ECR-TV-1366-salon.jpg) |
| SOI-ECR-TV-PORT-salon | SOIRÉE | Écran télé, salon, TV diffusée depuis un téléphone en portrait | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 1238 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/SOI-ECR-TV-PORT-salon.jpg) |
| SOI-ECR-TV-PAYS-salon | SOIRÉE | Écran télé, salon, TV diffusée depuis un téléphone en paysage | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 906 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/SOI-ECR-TV-PAYS-salon.jpg) |
| SOI-ECR-TEL-PHON-salon | SOIRÉE | Téléphone joueur, salon, Android (Pixel 7) portrait | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 1 s |  | [capture](tests/preuves/SOI-ECR-TEL-phone-salon.jpg) |
| SOI-ECR-TEL-SMAL-salon | SOIRÉE | Téléphone joueur, salon, petit téléphone 320 × 568 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 290 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 1 s |  | [capture](tests/preuves/SOI-ECR-TEL-small-salon.jpg) |
| SOI-ECR-TEL-LAND-salon | SOIRÉE | Téléphone joueur, salon, téléphone paysage 915 × 412 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 373 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 1.1 s |  | [capture](tests/preuves/SOI-ECR-TEL-landscape-salon.jpg) |
| SOI-ECR-TEL-TABL-salon | SOIRÉE | Téléphone joueur, salon, tablette 820 × 1180 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.9 s |  | [capture](tests/preuves/SOI-ECR-TEL-tablet-salon.jpg) |
| SOI-ECR-TV-1920-annonce | SOIRÉE | Écran télé, annonce, TV 1920 × 1080 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TV-1920-annonce.jpg) |
| SOI-ECR-TV-1366-annonce | SOIRÉE | Écran télé, annonce, Ordinateur 1366 × 768 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TV-1366-annonce.jpg) |
| SOI-ECR-TV-PORT-annonce | SOIRÉE | Écran télé, annonce, TV diffusée depuis un téléphone en portrait | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TV-PORT-annonce.jpg) |
| SOI-ECR-TV-PAYS-annonce | SOIRÉE | Écran télé, annonce, TV diffusée depuis un téléphone en paysage | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 24 px | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TV-PAYS-annonce.jpg) |
| SOI-ECR-TEL-PHON-annonce | SOIRÉE | Téléphone joueur, annonce, Android (Pixel 7) portrait | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TEL-phone-annonce.jpg) |
| SOI-ECR-TEL-SMAL-annonce | SOIRÉE | Téléphone joueur, annonce, petit téléphone 320 × 568 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.8 s |  | [capture](tests/preuves/SOI-ECR-TEL-small-annonce.jpg) |
| SOI-ECR-TEL-LAND-annonce | SOIRÉE | Téléphone joueur, annonce, téléphone paysage 915 × 412 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 36 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TEL-landscape-annonce.jpg) |
| SOI-ECR-TEL-TABL-annonce | SOIRÉE | Téléphone joueur, annonce, tablette 820 × 1180 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TEL-tablet-annonce.jpg) |
| SOI-ECR-TV-1920-classement | SOIRÉE | Écran télé, classement, TV 1920 × 1080 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/SOI-ECR-TV-1920-classement.jpg) |
| SOI-ECR-TV-1366-classement | SOIRÉE | Écran télé, classement, Ordinateur 1366 × 768 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/SOI-ECR-TV-1366-classement.jpg) |
| SOI-ECR-TV-PORT-classement | SOIRÉE | Écran télé, classement, TV diffusée depuis un téléphone en portrait | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 220 px | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TV-PORT-classement.jpg) |
| SOI-ECR-TV-PAYS-classement | SOIRÉE | Écran télé, classement, TV diffusée depuis un téléphone en paysage | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 167 px | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TV-PAYS-classement.jpg) |
| SOI-ECR-TEL-PHON-classement | SOIRÉE | Téléphone joueur, classement, Android (Pixel 7) portrait | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 309 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TEL-phone-classement.jpg) |
| SOI-ECR-TEL-SMAL-classement | SOIRÉE | Téléphone joueur, classement, petit téléphone 320 × 568 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 599 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.8 s |  | [capture](tests/preuves/SOI-ECR-TEL-small-classement.jpg) |
| SOI-ECR-TEL-LAND-classement | SOIRÉE | Téléphone joueur, classement, téléphone paysage 915 × 412 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 358 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TEL-landscape-classement.jpg) |
| SOI-ECR-TEL-TABL-classement | SOIRÉE | Téléphone joueur, classement, tablette 820 × 1180 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.8 s |  | [capture](tests/preuves/SOI-ECR-TEL-tablet-classement.jpg) |
| SOI-ECR-TV-1920-podium | SOIRÉE | Écran télé, podium, TV 1920 × 1080 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 64 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/SOI-ECR-TV-1920-podium.jpg) |
| SOI-ECR-TV-1366-podium | SOIRÉE | Écran télé, podium, Ordinateur 1366 × 768 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 125 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/SOI-ECR-TV-1366-podium.jpg) |
| SOI-ECR-TV-PORT-podium | SOIRÉE | Écran télé, podium, TV diffusée depuis un téléphone en portrait | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 477 px | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TV-PORT-podium.jpg) |
| SOI-ECR-TV-PAYS-podium | SOIRÉE | Écran télé, podium, TV diffusée depuis un téléphone en paysage | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 327 px | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TV-PAYS-podium.jpg) |
| SOI-ECR-TEL-PHON-podium | SOIRÉE | Téléphone joueur, podium, Android (Pixel 7) portrait | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 277 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TEL-phone-podium.jpg) |
| SOI-ECR-TEL-SMAL-podium | SOIRÉE | Téléphone joueur, podium, petit téléphone 320 × 568 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 541 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.8 s |  | [capture](tests/preuves/SOI-ECR-TEL-small-podium.jpg) |
| SOI-ECR-TEL-LAND-podium | SOIRÉE | Téléphone joueur, podium, téléphone paysage 915 × 412 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 327 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TEL-landscape-podium.jpg) |
| SOI-ECR-TEL-TABL-podium | SOIRÉE | Téléphone joueur, podium, tablette 820 × 1180 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TEL-tablet-podium.jpg) |
| ALL-ECR-OLD | TOUS | Téléphone ancien ou navigateur moins récent (Safari iOS réel, Android ancien) |  | jeu utilisable | NON EXÉCUTÉ : l'environnement de test ne dispose que de Chromium récent. À vérifier sur de vrais appareils. | ⬜ non exécuté | 0 s |  |  |

### Endurance : parties enchaînées

| ID | Jeu | Scénario | Joueurs | Résultat attendu | Résultat obtenu | Statut | Durée | Anomalie | Preuve |
|---|---|---|---|---|---|---|---|---|---|
| CHU-END-01 | CHUT ! | Parties enchaînées dans la même salle pendant 120 min, avec incidents (téléphone rechargé, coupé 8 s, télé rechargée) | 5 | toutes les parties vont au bout, aucun joueur perdu ni en double, aucune erreur JavaScript | 68 parties réussies, 0 échouées, 34 incidents provoqués ; mémoire de la télé 14 → 14 Mo au plus haut | ✅ réussi | 7201 s |  | `tests/results/endurance.json` |
| KAL-END-01 | KALLAN ! | Parties enchaînées dans la même salle pendant 120 min, avec incidents (téléphone rechargé, coupé 8 s, télé rechargée) | 5 | toutes les parties vont au bout, aucun joueur perdu ni en double, aucune erreur JavaScript | 68 parties réussies, 0 échouées, 34 incidents provoqués ; mémoire de la télé 18 → 18 Mo au plus haut | ✅ réussi | 7201 s |  | `tests/results/endurance.json` |
| PBA-END-01 | PETIT BAC | Parties enchaînées dans la même salle pendant 120 min, avec incidents (téléphone rechargé, coupé 8 s, télé rechargée) | 5 | toutes les parties vont au bout, aucun joueur perdu ni en double, aucune erreur JavaScript | 68 parties réussies, 0 échouées, 34 incidents provoqués ; mémoire de la télé 17 → 17 Mo au plus haut | ✅ réussi | 7201 s |  | `tests/results/endurance.json` |
| KIR-END-01 | KIRUKKAL | Parties enchaînées dans la même salle pendant 120 min, avec incidents (téléphone rechargé, coupé 8 s, télé rechargée) | 5 | toutes les parties vont au bout, aucun joueur perdu ni en double, aucune erreur JavaScript | 68 parties réussies, 0 échouées, 34 incidents provoqués ; mémoire de la télé 18 → 18 Mo au plus haut | ✅ réussi | 7201 s |  | `tests/results/endurance.json` |
| BFG-END-01 | BIBLE FAMILY | Parties enchaînées dans la même salle pendant 120 min, avec incidents (téléphone rechargé, coupé 8 s, télé rechargée) | 5 | toutes les parties vont au bout, aucun joueur perdu ni en double, aucune erreur JavaScript | 67 parties réussies, 0 échouées, 33 incidents provoqués ; mémoire de la télé 17 → 17 Mo au plus haut | ✅ réussi | 7201 s |  | `tests/results/endurance.json` |
| ALL-END-01 | TOUS | Durée d'endurance réellement tenue (demandée : 120 min) | 25 | 120 minutes de jeu continu | 120.0 minutes, 339 parties, 68 tours des 5 jeux ; 167254 messages et 111 Mo sur le relais 1 | ✅ réussi | 7201 s |  | `tests/results/endurance.json` |
| ALL-END-02 | TOUS | Erreurs JavaScript pendant toute la durée | 25 | aucune | aucune | ✅ réussi | 7201 s |  | `tests/results/endurance.json` |

### Règles des jeux et brique de présence

Scripts repris des livraisons précédentes (`tests/regles/`) et tests propres à Kirukkal (`kirukkal/tests/`) et à Bible Family Games (`bible-games/tests/`), écrits par les fils de ces jeux. Chaque ligne est une vérification réellement exécutée.

<details><summary><b>regles-chut</b> : 11 / 11 réussies (18.9 s, 2026-12-16 14:13 UTC)</summary>

- ✅ Chut ! : la télé crée une partie (code XKSP)
- ✅ Chut ! : QR code affiché
- ✅ Chut ! : 3 téléphones connectés visibles sur la télé
- ✅ Chut ! : niveau 1, une carte par joueur [[11],[59],[52]]
- ✅ Chut ! : niveau 1 réussi en posant les cartes dans l'ordre
- ✅ Chut ! : niveau 2, deux cartes par joueur
- ✅ Chut ! : carte posée trop tôt → vie perdue, manche relancée (« 92 Oups ! Une vie de perdue. Je suis prêt »)
- ✅ Chut ! : aucun « undefined/NaN » à l'écran de la télé
- ✅ Chut ! : « Reprendre la partie » proposé après rechargement de la télé
- ✅ Chut ! : partie reprise sur la télé
- ✅ Chut ! : aucune erreur JavaScript ()

</details>

<details><summary><b>regles-kallan</b> : 10 / 10 réussies (22 s, 2026-12-16 14:13 UTC)</summary>

- ✅ Kallan ! : la télé crée une partie (code UGEA)
- ✅ Kallan ! : QR code affiché
- ✅ Kallan ! : 4 joueurs visibles sur la télé
- ✅ Kallan ! : bouton Lancer actif avec 4 joueurs
- ✅ Kallan ! : chaque téléphone reçoit sa carte secrète
- ✅ Kallan ! : au moins un joueur a une carte différente (imposteur/blanc)
- ✅ Kallan ! : partie menée jusqu'au vote et à une élimination
- ✅ Kallan ! : aucun « undefined/NaN » sur la télé
- ✅ Kallan ! : télé rechargée → la partie en cours est reprise automatiquement
- ✅ Kallan ! : aucune erreur JavaScript ()

</details>

<details><summary><b>regles-petitbac</b> : 9 / 9 réussies (62.5 s, 2026-12-16 14:14 UTC)</summary>

- ✅ Petit Bac : la télé crée une partie via un vrai relais MQTT local (code DCYP)
- ✅ Petit Bac : QR code affiché
- ✅ Petit Bac : 3 joueurs (3 navigateurs séparés) visibles sur la télé
- ✅ Petit Bac : lettre E tirée, 8 catégories sur chaque téléphone
- ✅ Petit Bac : STOP d'un joueur arrête la manche sur les autres téléphones
- ✅ Petit Bac : scores corrects (doublon = 5, unique = 10, vide = 0) attendus {"Papa":75,"Léa":75,"Arun":70}
- ✅ Petit Bac : aucun « undefined/NaN » sur la télé
- ✅ Petit Bac : « Reprendre la partie » après rechargement de la télé
- ✅ Petit Bac : aucune erreur JavaScript ()

</details>

<details><summary><b>regles-lots345</b> : 44 / 44 réussies (210.8 s, 2026-12-16 14:22 UTC)</summary>

- ✅ chut : retardataire — écran « Partie en cours… », entrée à la prochaine partie
- ✅ chut : la télé annonce « Mia attend la prochaine partie »
- ✅ chut : départ en partie annoncé
- ✅ chut : en partie, « Retirer » proposé seulement pour le joueur parti (1)
- ✅ chut : cartes du joueur parti défaussées, sans perte de vie (0 carte, vies 3 → 3)
- ✅ chut : « Retirer » enlève le joueur parti de la partie
- ✅ chut : à la fin de la partie, le retardataire entre automatiquement dans le salon
- ✅ chut : aucune erreur JavaScript ()
- ✅ kallan : retardataire — écran « Partie en cours… »
- ✅ kallan : la télé annonce le retardataire
- ✅ kallan : départ en partie = éliminé, rôle révélé (« Tom a quitté la partie. C'était : … »)
- ✅ kallan : le joueur parti n'est plus en jeu (rôle : good, phase : end)
- ✅ kallan : aucune erreur JavaScript ()
- ✅ petitbac : nouveau joueur en cours de partie — « Demande envoyée… » sur son téléphone
- ✅ petitbac : la télé demande « Mia veut rejoindre la partie en cours » (Accepter / Plus tard)
- ✅ petitbac : après « Accepter », Mia est dans la partie
- ✅ petitbac : après « Plus tard », le téléphone attend la prochaine partie
- ✅ petitbac : un joueur reporté ne redemande pas à chaque reconnexion
- ✅ petitbac : aucune erreur JavaScript ()
- ✅ kirukkal : nouveau joueur en cours de partie — « Demande envoyée… » sur son téléphone
- ✅ kirukkal : la télé demande « Mia veut rejoindre la partie en cours » (Accepter / Plus tard)
- ✅ kirukkal : après « Accepter », Mia est dans la partie
- ✅ kirukkal : après « Plus tard », le téléphone attend la prochaine partie
- ✅ kirukkal : un joueur reporté ne redemande pas à chaque reconnexion
- ✅ kirukkal : aucune erreur JavaScript ()
- ✅ kirukkal : un dessinateur a reçu ses mots
- ✅ kirukkal : dessinateur parti = tour passé, sans points
- ✅ kirukkal (départ dessinateur) : aucune erreur JavaScript ()
- ✅ kallan : bilingue — aucun bouton en tamoul sur la télé ()
- ✅ kallan : bilingue — aucun bouton en tamoul sur le téléphone ()
- ✅ kallan : bilingue — le contenu tamoul reste affiché sur la télé
- ✅ kallan : « Français uniquement » — aucun tamoul sur la télé au salon ()
- ✅ kallan : « Français uniquement » — aucun tamoul sur le téléphone au salon ()
- ✅ kallan : « Français uniquement » — aucun tamoul sur la télé en partie ()
- ✅ kallan : « Français uniquement » — aucun tamoul sur les téléphones en partie ()
- ✅ kallan (langue) : aucune erreur JavaScript ()
- ✅ kirukkal : bilingue — aucun bouton en tamoul sur la télé ()
- ✅ kirukkal : bilingue — aucun bouton en tamoul sur le téléphone ()
- ✅ kirukkal : bilingue — le contenu tamoul reste affiché sur la télé
- ✅ kirukkal : « Français uniquement » — aucun tamoul sur la télé au salon ()
- ✅ kirukkal : « Français uniquement » — aucun tamoul sur le téléphone au salon ()
- ✅ kirukkal : « Français uniquement » — aucun tamoul sur la télé en partie ()
- ✅ kirukkal : « Français uniquement » — aucun tamoul sur les téléphones en partie ()
- ✅ kirukkal (langue) : aucune erreur JavaScript ()

</details>

<details><summary><b>regles-grace</b> : 10 / 10 réussies (129.6 s, 2026-12-16 14:26 UTC)</summary>

- ✅ chut : avant 2 minutes, un absent ne peut pas être retiré
- ✅ kallan : avant 2 minutes, un absent ne peut pas être retiré
- ✅ chut : après 2 minutes, annonce « Priya est absent depuis 2 minutes »
- ✅ kallan : après 2 minutes, annonce « Priya est absent depuis 2 minutes »
- ✅ chut : après 2 minutes, « Retirer » est proposé pour l'absent
- ✅ kallan : après 2 minutes, « Retirer » est proposé pour l'absent
- ✅ chut : retrait annoncé (cartes défaussées)
- ✅ chut : aucune erreur JavaScript ()
- ✅ kallan : retrait annoncé (rôle révélé)
- ✅ kallan : aucune erreur JavaScript ()

</details>

<details><summary><b>regles-absent30</b> : 3 / 3 réussies (39.4 s, 2026-12-16 14:26 UTC)</summary>

- ✅ kirukkal : dessinateur trouvé
- ✅ kirukkal : dessinateur absent → tour passé après ~30 s (vu à 30.2 s)
- ✅ kirukkal : aucune erreur JavaScript ()

</details>

<details><summary><b>kirukkal-niveaux</b> : 28 / 28 réussies (74.8 s, 2026-12-16 17:52 UTC)</summary>

- ✅ KIR-D01 base de mots sans erreur (0 erreur(s))
- ✅ KIR-D02 au moins 1 000 mots (1526)
- ✅ KIR-D03 au moins 60 mots dans chacun des 8 niveaux (98, 206, 324, 309, 258, 162, 104, 65)
- ✅ KIR-D04 aucune traduction tamoule marquée « validée » sans relecture (1526 à relire, 0 validées)
- ✅ KIR-N01 réglage « Difficulté » : mélange, progression et 8 niveaux (10 choix)
- ✅ KIR-N02 niveau 5 choisi : les trois mots proposés sont de niveau 5 (5, 5, 5)
- ✅ KIR-N03 le dessinateur voit le niveau et le multiplicateur de points (« Niv. 5 · Difficile · ×1,5 »)
- ✅ KIR-N04 la télé affiche la catégorie et le niveau du mot en cours, sans le mot
- ✅ KIR-N05 mélange : un mot des niveaux 1-3, un des niveaux 4-5, un des niveaux 6-8 (2, 5, 6)
- ✅ KIR-N06 mode Enfants : uniquement des mots de niveau 1 ou 2 (1, 2, 2)
- ✅ KIR-N07 partie complète de 6 manches jouée jusqu'au classement (6 manches)
- ✅ KIR-N08 progression : le niveau monte au fil des manches (1 → 2 → 3 → 5 → 6 → 7, attendu 1 → 2 → 3 → 5 → 6 → 7)
- ✅ KIR-N09 progression : deux mots du niveau en cours et un mot du niveau suivant
- ✅ KIR-N10 aucun mot répété dans la partie (Nuit, Cahier, Sorcier, Guirlande de feuilles de manguier, S'entraîner, Intimité)
- ✅ KIR-N11 scores cohérents en fin de partie (Papa 795, Léa 465, Arun 125)
- ✅ KIR-N12 les 6 mots joués sont mémorisés sur l'écran de la télé (6)
- ✅ KIR-N13 nouveau salon sur le même écran : il repart avec la liste des 6 mots déjà joués
- ✅ KIR-N14 niveau 8 : 30 s de dessin + 30 s de bonus (60 s)
- ✅ KIR-E01 TV 1920 × 1080 : les 10 choix de difficulté tiennent dans l'écran (0 bouton(s) hors écran, débordement 0 px)
- ✅ KIR-E02 ordinateur 1366 × 768 : les 10 choix de difficulté tiennent dans l'écran (0 bouton(s) hors écran, débordement 0 px)
- ✅ KIR-E03 téléphone portrait 390 × 844 (télé diffusée depuis un téléphone) : les 10 choix de difficulté tiennent dans l'écran (0 bouton(s) hors écran, débordement 0 px)
- ✅ KIR-E04 téléphone paysage 844 × 390 : les 10 choix de difficulté tiennent dans l'écran (0 bouton(s) hors écran, débordement 0 px)
- ✅ KIR-A01 page des mots : total, répartition par niveau et état des traductions affichés
- ✅ KIR-A02 page des mots : 8 niveaux proposés pour chaque mot
- ✅ KIR-A03 ancien mot personnel de niveau 3 converti en niveau 5 (« 5\|🦄\|Okapi\|ஒகாபி\|okapi »)
- ✅ KIR-A04 une traduction relue peut être marquée « validée » (« 1\|🐘\|Éléphant\|யானை\|yaanai, yanai, elephant\|v »)
- ✅ KIR-A05 le fichier words.js téléchargé passe le contrôle automatique (1527 mots, 0 erreur(s))
- ✅ KIR-Z01 aucune erreur JavaScript pendant les tests ()

</details>

<details><summary><b>bible</b> : 428 / 428 réussies (458.9 s, 2026-12-16 17:59 UTC)</summary>

- ✅ salon créé : QPEE
- ✅ salon TV entièrement en français
- ✅ téléphone (salon) entièrement en français
- ✅ bible-quiz : langue non choisie → Démarrer bloqué
- ✅ bible-quiz : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ bible-quiz : partie lancée en mode Français uniquement
- ✅ bible-quiz : mode français → aucun texte tamoul (TV et téléphone)
- ✅ bible-quiz : barre de navigation TV en français avec HOME
- ✅ bible-quiz : barre du téléphone en français avec HOME
- ✅ bible-quiz : partie jouée jusqu'au classement final
- ✅ bible-quiz : podium affiché
- ✅ bible-quiz : les téléphones affichent le résultat final
- ✅ bible-emoji : langue non choisie → Démarrer bloqué
- ✅ bible-emoji : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ bible-emoji : partie lancée en mode Bilingue
- ✅ bible-emoji manche 1 : bonne réponse cachée aux téléphones
- ✅ bible-emoji : mode bilingue → contenu tamoul affiché (TV et téléphone)
- ✅ bible-emoji : barre de navigation TV en français avec HOME
- ✅ bible-emoji : barre du téléphone en français avec HOME
- ✅ bible-emoji manche 1 : bonne, mauvaise, doublon et absence bien comptés
- ✅ bible-emoji manche 1 : correction + explication envoyées aux téléphones
- ✅ bible-emoji manche 2 : bonne réponse cachée aux téléphones
- ✅ bible-emoji manche 2 : bonne, mauvaise, doublon et absence bien comptés
- ✅ bible-emoji manche 2 : correction + explication envoyées aux téléphones
- ✅ bible-emoji manche 3 : bonne réponse cachée aux téléphones
- ✅ bible-emoji manche 3 : bonne, mauvaise, doublon et absence bien comptés
- ✅ bible-emoji manche 3 : correction + explication envoyées aux téléphones
- ✅ bible-emoji manche 4 : bonne réponse cachée aux téléphones
- ✅ bible-emoji manche 4 : bonne, mauvaise, doublon et absence bien comptés
- ✅ bible-emoji manche 4 : correction + explication envoyées aux téléphones
- ✅ bible-emoji manche 5 : bonne réponse cachée aux téléphones
- ✅ bible-emoji manche 5 : bonne, mauvaise, doublon et absence bien comptés
- ✅ bible-emoji manche 5 : correction + explication envoyées aux téléphones
- ✅ bible-emoji : partie jouée jusqu'au classement final
- ✅ bible-emoji : podium affiché
- ✅ bible-emoji : les téléphones affichent le résultat final
- ✅ bible-emoji : scores finaux = somme des points de chaque manche
- ✅ qui-suis-je : langue non choisie → Démarrer bloqué
- ✅ qui-suis-je : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ qui-suis-je : partie lancée en mode Français uniquement
- ✅ qui-suis-je manche 1 : bonne réponse cachée aux téléphones
- ✅ qui-suis-je : mode français → aucun texte tamoul (TV et téléphone)
- ✅ qui-suis-je : barre de navigation TV en français avec HOME
- ✅ qui-suis-je : barre du téléphone en français avec HOME
- ✅ qui-suis-je manche 1 : bonne, mauvaise, doublon et absence bien comptés
- ✅ qui-suis-je manche 1 : correction + explication envoyées aux téléphones
- ✅ qui-suis-je manche 2 : bonne réponse cachée aux téléphones
- ✅ qui-suis-je manche 2 : bonne, mauvaise, doublon et absence bien comptés
- ✅ qui-suis-je manche 2 : correction + explication envoyées aux téléphones
- ✅ qui-suis-je manche 3 : bonne réponse cachée aux téléphones
- ✅ qui-suis-je manche 3 : bonne, mauvaise, doublon et absence bien comptés
- ✅ qui-suis-je manche 3 : correction + explication envoyées aux téléphones
- ✅ qui-suis-je manche 4 : bonne réponse cachée aux téléphones
- ✅ qui-suis-je manche 4 : bonne, mauvaise, doublon et absence bien comptés
- ✅ qui-suis-je manche 4 : correction + explication envoyées aux téléphones
- ✅ qui-suis-je manche 5 : bonne réponse cachée aux téléphones
- ✅ qui-suis-je manche 5 : bonne, mauvaise, doublon et absence bien comptés
- ✅ qui-suis-je manche 5 : correction + explication envoyées aux téléphones
- ✅ qui-suis-je : partie jouée jusqu'au classement final
- ✅ qui-suis-je : podium affiché
- ✅ qui-suis-je : les téléphones affichent le résultat final
- ✅ qui-suis-je : scores finaux = somme des points de chaque manche
- ✅ bible-mystere : langue non choisie → Démarrer bloqué
- ✅ bible-mystere : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ bible-mystere : partie lancée en mode Bilingue
- ✅ bible-mystere manche 1 : bonne réponse cachée aux téléphones
- ✅ bible-mystere : mode bilingue → contenu tamoul affiché (TV et téléphone)
- ✅ bible-mystere : barre de navigation TV en français avec HOME
- ✅ bible-mystere : barre du téléphone en français avec HOME
- ✅ bible-mystere manche 1 : bonne, mauvaise, doublon et absence bien comptés
- ✅ bible-mystere manche 1 : correction + explication envoyées aux téléphones
- ✅ bible-mystere manche 2 : bonne réponse cachée aux téléphones
- ✅ bible-mystere manche 2 : bonne, mauvaise, doublon et absence bien comptés
- ✅ bible-mystere manche 2 : correction + explication envoyées aux téléphones
- ✅ bible-mystere manche 3 : bonne réponse cachée aux téléphones
- ✅ bible-mystere manche 3 : bonne, mauvaise, doublon et absence bien comptés
- ✅ bible-mystere manche 3 : correction + explication envoyées aux téléphones
- ✅ bible-mystere manche 4 : bonne réponse cachée aux téléphones
- ✅ bible-mystere manche 4 : bonne, mauvaise, doublon et absence bien comptés
- ✅ bible-mystere manche 4 : correction + explication envoyées aux téléphones
- ✅ bible-mystere manche 5 : bonne réponse cachée aux téléphones
- ✅ bible-mystere manche 5 : bonne, mauvaise, doublon et absence bien comptés
- ✅ bible-mystere manche 5 : correction + explication envoyées aux téléphones
- ✅ bible-mystere : partie jouée jusqu'au classement final
- ✅ bible-mystere : podium affiché
- ✅ bible-mystere : les téléphones affichent le résultat final
- ✅ bible-mystere : scores finaux = somme des points de chaque manche
- ✅ vrai-faux : langue non choisie → Démarrer bloqué
- ✅ vrai-faux : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ vrai-faux : partie lancée en mode Français uniquement
- ✅ vrai-faux manche 1 : bonne réponse cachée aux téléphones
- ✅ vrai-faux : mode français → aucun texte tamoul (TV et téléphone)
- ✅ vrai-faux : barre de navigation TV en français avec HOME
- ✅ vrai-faux : barre du téléphone en français avec HOME
- ✅ vrai-faux manche 1 : bonne, mauvaise, doublon et absence bien comptés
- ✅ vrai-faux manche 1 : correction + explication envoyées aux téléphones
- ✅ vrai-faux manche 2 : bonne réponse cachée aux téléphones
- ✅ vrai-faux manche 2 : bonne, mauvaise, doublon et absence bien comptés
- ✅ vrai-faux manche 2 : correction + explication envoyées aux téléphones
- ✅ vrai-faux manche 3 : bonne réponse cachée aux téléphones
- ✅ vrai-faux manche 3 : bonne, mauvaise, doublon et absence bien comptés
- ✅ vrai-faux manche 3 : correction + explication envoyées aux téléphones
- ✅ vrai-faux manche 4 : bonne réponse cachée aux téléphones
- ✅ vrai-faux manche 4 : bonne, mauvaise, doublon et absence bien comptés
- ✅ vrai-faux manche 4 : correction + explication envoyées aux téléphones
- ✅ vrai-faux manche 5 : bonne réponse cachée aux téléphones
- ✅ vrai-faux manche 5 : bonne, mauvaise, doublon et absence bien comptés
- ✅ vrai-faux manche 5 : correction + explication envoyées aux téléphones
- ✅ vrai-faux : partie jouée jusqu'au classement final
- ✅ vrai-faux : podium affiché
- ✅ vrai-faux : les téléphones affichent le résultat final
- ✅ vrai-faux : scores finaux = somme des points de chaque manche
- ✅ vrai-faux : langue non choisie → Démarrer bloqué
- ✅ vrai-faux : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ vrai-faux : partie lancée en mode Bilingue
- ✅ vrai-faux manche 1 : bonne réponse cachée aux téléphones
- ✅ vrai-faux : mode bilingue → contenu tamoul affiché (TV et téléphone)
- ✅ vrai-faux : barre de navigation TV en français avec HOME
- ✅ vrai-faux : barre du téléphone en français avec HOME
- ✅ vrai-faux manche 1 : bonne, mauvaise, doublon et absence bien comptés
- ✅ vrai-faux manche 1 : correction + explication envoyées aux téléphones
- ✅ vrai-faux manche 2 : bonne réponse cachée aux téléphones
- ✅ vrai-faux manche 2 : bonne, mauvaise, doublon et absence bien comptés
- ✅ vrai-faux manche 2 : correction + explication envoyées aux téléphones
- ✅ vrai-faux manche 3 : bonne réponse cachée aux téléphones
- ✅ vrai-faux manche 3 : bonne, mauvaise, doublon et absence bien comptés
- ✅ vrai-faux manche 3 : correction + explication envoyées aux téléphones
- ✅ vrai-faux manche 4 : bonne réponse cachée aux téléphones
- ✅ vrai-faux manche 4 : bonne, mauvaise, doublon et absence bien comptés
- ✅ vrai-faux manche 4 : correction + explication envoyées aux téléphones
- ✅ vrai-faux manche 5 : bonne réponse cachée aux téléphones
- ✅ vrai-faux manche 5 : bonne, mauvaise, doublon et absence bien comptés
- ✅ vrai-faux manche 5 : correction + explication envoyées aux téléphones
- ✅ vrai-faux manche 6 : bonne réponse cachée aux téléphones
- ✅ vrai-faux manche 6 : bonne, mauvaise, doublon et absence bien comptés
- ✅ vrai-faux manche 6 : correction + explication envoyées aux téléphones
- ✅ vrai-faux manche 7 : bonne réponse cachée aux téléphones
- ✅ vrai-faux manche 7 : bonne, mauvaise, doublon et absence bien comptés
- ✅ vrai-faux manche 7 : correction + explication envoyées aux téléphones
- ✅ vrai-faux manche 8 : bonne réponse cachée aux téléphones
- ✅ vrai-faux manche 8 : bonne, mauvaise, doublon et absence bien comptés
- ✅ vrai-faux manche 8 : correction + explication envoyées aux téléphones
- ✅ vrai-faux manche 9 : bonne réponse cachée aux téléphones
- ✅ vrai-faux manche 9 : bonne, mauvaise, doublon et absence bien comptés
- ✅ vrai-faux manche 9 : correction + explication envoyées aux téléphones
- ✅ vrai-faux manche 10 : bonne réponse cachée aux téléphones
- ✅ vrai-faux manche 10 : bonne, mauvaise, doublon et absence bien comptés
- ✅ vrai-faux manche 10 : correction + explication envoyées aux téléphones
- ✅ vrai-faux : partie jouée jusqu'au classement final
- ✅ vrai-faux : podium affiché
- ✅ vrai-faux : les téléphones affichent le résultat final
- ✅ vrai-faux : scores finaux = somme des points de chaque manche
- ✅ mime-biblique : langue non choisie → Démarrer bloqué
- ✅ mime-biblique : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ mime-biblique : partie lancée en mode Bilingue
- ✅ mime : chacun mime une fois (4 tours)
- ✅ mime tour 1 : seul le mime voit la carte
- ✅ mime tour 1 : la carte n'apparaît pas sur la TV
- ✅ mime : « Passer » donne une nouvelle carte
- ✅ mime tour 1 : les devineurs ont 6 propositions, pas la carte
- ✅ mime tour 1 : 2 trouvent, mime +60, le mime ne peut pas voter
- ✅ mime tour 2 : seul le mime voit la carte
- ✅ mime tour 2 : la carte n'apparaît pas sur la TV
- ✅ mime tour 2 : les devineurs ont 6 propositions, pas la carte
- ✅ mime tour 2 : 2 trouvent, mime +60, le mime ne peut pas voter
- ✅ mime tour 3 : seul le mime voit la carte
- ✅ mime tour 3 : la carte n'apparaît pas sur la TV
- ✅ mime tour 3 : les devineurs ont 6 propositions, pas la carte
- ✅ mime tour 3 : 2 trouvent, mime +60, le mime ne peut pas voter
- ✅ mime tour 4 : seul le mime voit la carte
- ✅ mime tour 4 : la carte n'apparaît pas sur la TV
- ✅ mime tour 4 : les devineurs ont 6 propositions, pas la carte
- ✅ mime tour 4 : 2 trouvent, mime +60, le mime ne peut pas voter
- ✅ mime : tous les joueurs ont mimé
- ✅ mime-biblique : partie jouée jusqu'au classement final
- ✅ mime-biblique : podium affiché
- ✅ mime-biblique : les téléphones affichent le résultat final
- ✅ verset-melange : langue non choisie → Démarrer bloqué
- ✅ verset-melange : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ verset-melange : partie lancée en mode Bilingue
- ✅ verset bilingue : un joueur peut choisir le puzzle en tamoul
- ✅ verset 1 : ordre faux refusé
- ✅ verset 1 : touché-placé et 2e essai acceptés, le plus rapide a le bonus +20
- ✅ verset 2 : ordre faux refusé
- ✅ verset 2 : touché-placé et 2e essai acceptés, le plus rapide a le bonus +20
- ✅ verset 3 : ordre faux refusé
- ✅ verset 3 : touché-placé et 2e essai acceptés, le plus rapide a le bonus +20
- ✅ verset-melange : partie jouée jusqu'au classement final
- ✅ verset-melange : podium affiché
- ✅ verset-melange : les téléphones affichent le résultat final
- ✅ verset-melange : langue non choisie → Démarrer bloqué
- ✅ verset-melange : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ verset-melange : partie lancée en mode Français uniquement
- ✅ verset-melange : mode français → aucun texte tamoul (TV et téléphone)
- ✅ verset-melange : barre de navigation TV en français avec HOME
- ✅ verset-melange : barre du téléphone en français avec HOME
- ✅ verset 1 : ordre faux refusé
- ✅ verset 1 : touché-placé et 2e essai acceptés, le plus rapide a le bonus +20
- ✅ verset 2 : ordre faux refusé
- ✅ verset 2 : touché-placé et 2e essai acceptés, le plus rapide a le bonus +20
- ✅ verset 3 : ordre faux refusé
- ✅ verset 3 : touché-placé et 2e essai acceptés, le plus rapide a le bonus +20
- ✅ verset-melange : partie jouée jusqu'au classement final
- ✅ verset-melange : podium affiché
- ✅ verset-melange : les téléphones affichent le résultat final
- ✅ escape-game : langue non choisie → Démarrer bloqué
- ✅ escape-game : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ escape-game : partie lancée en mode Français uniquement
- ✅ escape : scénario choisi dans les réglages (Le rouleau perdu)
- ✅ escape-game : mode français → aucun texte tamoul (TV et téléphone)
- ✅ escape-game : barre de navigation TV en français avec HOME
- ✅ escape-game : barre du téléphone en français avec HOME
- ✅ escape : mauvaise réponse = −30 s
- ✅ escape : porte 1 ouverte pour tout le monde
- ✅ escape : indice demandé depuis un téléphone
- ✅ escape : l'indice s'affiche sur tous les téléphones
- ✅ escape : lettres secrètes réparties entre tous les téléphones (OUVRIRA)
- ✅ escape : le mot secret n'est pas affiché sur la TV
- ✅ escape-game : partie jouée jusqu'au classement final
- ✅ escape-game : podium affiché
- ✅ escape-game : les téléphones affichent le résultat final
- ✅ escape : victoire, score commun 3312 pour chacun
- ✅ escape : écran de victoire
- ✅ escape-game : langue non choisie → Démarrer bloqué
- ✅ escape-game : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ escape-game : partie lancée en mode Bilingue
- ✅ escape arche : histoire et objectif affichés au départ
- ✅ escape arche : indice léger puis indice fort (2 indices comptés)
- ✅ escape arche : étape 2, chaque téléphone a un renseignement secret et tous les renseignements sont distribués (3)
- ✅ escape arche : étape 2, renseignements absents de la TV
- ✅ escape arche : étape 5, lettres réparties (COLOMBE)
- ✅ escape-game : partie jouée jusqu'au classement final
- ✅ escape-game : podium affiché
- ✅ escape-game : les téléphones affichent le résultat final
- ✅ escape arche : 6 étapes franchies, victoire
- ✅ escape arche : conclusion narrative affichée
- ✅ escape-game : langue non choisie → Démarrer bloqué
- ✅ escape-game : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ escape-game : partie lancée en mode Français uniquement
- ✅ escape exode : histoire et objectif affichés au départ
- ✅ escape exode : aucun tamoul en mode français
- ✅ escape exode : indice léger puis indice fort (2 indices comptés)
- ✅ escape exode : étape 2, lettres réparties (SERPENT)
- ✅ escape exode : étape 3, chaque téléphone a un renseignement secret et tous les renseignements sont distribués (2)
- ✅ escape exode : étape 3, renseignements absents de la TV
- ✅ escape exode : étape 7, lettres réparties (TAMBOURIN)
- ✅ escape-game : partie jouée jusqu'au classement final
- ✅ escape-game : podium affiché
- ✅ escape-game : les téléphones affichent le résultat final
- ✅ escape exode : 7 étapes franchies, victoire
- ✅ escape exode : conclusion narrative affichée
- ✅ escape-game : langue non choisie → Démarrer bloqué
- ✅ escape-game : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ escape-game : partie lancée en mode Bilingue
- ✅ escape babylone : histoire et objectif affichés au départ
- ✅ escape babylone : indice léger puis indice fort (2 indices comptés)
- ✅ escape babylone : étape 3, chaque téléphone a un renseignement secret et tous les renseignements sont distribués (4)
- ✅ escape babylone : étape 3, renseignements absents de la TV
- ✅ escape babylone : étape 4, lettres réparties (BALANCE)
- ✅ escape-game : partie jouée jusqu'au classement final
- ✅ escape-game : podium affiché
- ✅ escape-game : les téléphones affichent le résultat final
- ✅ escape babylone : 6 étapes franchies, victoire
- ✅ escape babylone : conclusion narrative affichée
- ✅ escape-game : langue non choisie → Démarrer bloqué
- ✅ escape-game : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ escape-game : partie lancée en mode Français uniquement
- ✅ escape naufrage : histoire et objectif affichés au départ
- ✅ escape naufrage : aucun tamoul en mode français
- ✅ escape naufrage : indice léger puis indice fort (2 indices comptés)
- ✅ escape naufrage : étape 2, lettres réparties (EURAQUILON)
- ✅ escape naufrage : étape 4, chaque téléphone a un renseignement secret et tous les renseignements sont distribués (2)
- ✅ escape naufrage : étape 4, renseignements absents de la TV
- ✅ escape-game : partie jouée jusqu'au classement final
- ✅ escape-game : podium affiché
- ✅ escape-game : les téléphones affichent le résultat final
- ✅ escape naufrage : 6 étapes franchies, victoire
- ✅ escape naufrage : conclusion narrative affichée
- ✅ contenus chargés dans le navigateur : {"q":323,"e":184,"p":103,"mi":164,"my":110,"v":124,"vf":215,"es":5}
- ✅ contenus chargés aussi sur le téléphone
- ✅ bible-quiz : langue non choisie → Démarrer bloqué
- ✅ bible-quiz : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ bible-quiz : partie lancée en mode Français uniquement
- ✅ quiz : niveau 1 sur 6 → 5 questions de ce niveau (1,1,1,1,1)
- ✅ bible-quiz : langue non choisie → Démarrer bloqué
- ✅ bible-quiz : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ bible-quiz : partie lancée en mode Français uniquement
- ✅ quiz : niveau 6 sur 6 → 5 questions de ce niveau (6,6,6,6,6)
- ✅ quiz : niveau Challenge lancé
- ✅ mémoire des contenus déjà joués tenue sur l'écran TV : bible-quiz, bible-emoji, qui-suis-je, bible-mystere, vrai-faux, mime-biblique:tout, verset-melange, escape-game, bible-quiz:1, bible-quiz:6
- ✅ bible-emoji : langue non choisie → Démarrer bloqué
- ✅ bible-emoji : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ bible-emoji : partie lancée en mode Français uniquement
- ✅ bible-emoji manche 1 : bonne réponse cachée aux téléphones
- ✅ bible-emoji : mode français → aucun texte tamoul (TV et téléphone)
- ✅ bible-emoji : barre de navigation TV en français avec HOME
- ✅ bible-emoji : barre du téléphone en français avec HOME
- ✅ bible-emoji manche 1 : bonne, mauvaise, doublon et absence bien comptés
- ✅ bible-emoji manche 1 : correction + explication envoyées aux téléphones
- ✅ bible-emoji manche 2 : bonne réponse cachée aux téléphones
- ✅ bible-emoji manche 2 : bonne, mauvaise, doublon et absence bien comptés
- ✅ bible-emoji manche 2 : correction + explication envoyées aux téléphones
- ✅ bible-emoji manche 3 : bonne réponse cachée aux téléphones
- ✅ bible-emoji manche 3 : bonne, mauvaise, doublon et absence bien comptés
- ✅ bible-emoji manche 3 : correction + explication envoyées aux téléphones
- ✅ bible-emoji manche 4 : bonne réponse cachée aux téléphones
- ✅ bible-emoji manche 4 : bonne, mauvaise, doublon et absence bien comptés
- ✅ bible-emoji manche 4 : correction + explication envoyées aux téléphones
- ✅ bible-emoji manche 5 : bonne réponse cachée aux téléphones
- ✅ bible-emoji manche 5 : bonne, mauvaise, doublon et absence bien comptés
- ✅ bible-emoji manche 5 : correction + explication envoyées aux téléphones
- ✅ bible-emoji : partie jouée jusqu'au classement final
- ✅ bible-emoji : podium affiché
- ✅ bible-emoji : les téléphones affichent le résultat final
- ✅ bible-emoji : scores finaux = somme des points de chaque manche
- ✅ bible-emoji : langue non choisie → Démarrer bloqué
- ✅ bible-emoji : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ bible-emoji : partie lancée en mode Bilingue
- ✅ bible-emoji manche 1 : bonne réponse cachée aux téléphones
- ✅ bible-emoji : mode bilingue → contenu tamoul affiché (TV et téléphone)
- ✅ bible-emoji : barre de navigation TV en français avec HOME
- ✅ bible-emoji : barre du téléphone en français avec HOME
- ✅ bible-emoji manche 1 : bonne, mauvaise, doublon et absence bien comptés
- ✅ bible-emoji manche 1 : correction + explication envoyées aux téléphones
- ✅ bible-emoji manche 2 : bonne réponse cachée aux téléphones
- ✅ bible-emoji manche 2 : bonne, mauvaise, doublon et absence bien comptés
- ✅ bible-emoji manche 2 : correction + explication envoyées aux téléphones
- ✅ bible-emoji manche 3 : bonne réponse cachée aux téléphones
- ✅ bible-emoji manche 3 : bonne, mauvaise, doublon et absence bien comptés
- ✅ bible-emoji manche 3 : correction + explication envoyées aux téléphones
- ✅ bible-emoji manche 4 : bonne réponse cachée aux téléphones
- ✅ bible-emoji manche 4 : bonne, mauvaise, doublon et absence bien comptés
- ✅ bible-emoji manche 4 : correction + explication envoyées aux téléphones
- ✅ bible-emoji manche 5 : bonne réponse cachée aux téléphones
- ✅ bible-emoji manche 5 : bonne, mauvaise, doublon et absence bien comptés
- ✅ bible-emoji manche 5 : correction + explication envoyées aux téléphones
- ✅ bible-emoji : partie jouée jusqu'au classement final
- ✅ bible-emoji : podium affiché
- ✅ bible-emoji : les téléphones affichent le résultat final
- ✅ bible-emoji : scores finaux = somme des points de chaque manche
- ✅ vrai-faux : langue non choisie → Démarrer bloqué
- ✅ vrai-faux : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ vrai-faux : partie lancée en mode Français uniquement
- ✅ vrai-faux manche 1 : bonne réponse cachée aux téléphones
- ✅ vrai-faux : mode français → aucun texte tamoul (TV et téléphone)
- ✅ vrai-faux : barre de navigation TV en français avec HOME
- ✅ vrai-faux : barre du téléphone en français avec HOME
- ✅ vrai-faux manche 1 : bonne, mauvaise, doublon et absence bien comptés
- ✅ vrai-faux manche 1 : correction + explication envoyées aux téléphones
- ✅ vrai-faux manche 2 : bonne réponse cachée aux téléphones
- ✅ vrai-faux manche 2 : bonne, mauvaise, doublon et absence bien comptés
- ✅ vrai-faux manche 2 : correction + explication envoyées aux téléphones
- ✅ vrai-faux manche 3 : bonne réponse cachée aux téléphones
- ✅ vrai-faux manche 3 : bonne, mauvaise, doublon et absence bien comptés
- ✅ vrai-faux manche 3 : correction + explication envoyées aux téléphones
- ✅ vrai-faux manche 4 : bonne réponse cachée aux téléphones
- ✅ vrai-faux manche 4 : bonne, mauvaise, doublon et absence bien comptés
- ✅ vrai-faux manche 4 : correction + explication envoyées aux téléphones
- ✅ vrai-faux manche 5 : bonne réponse cachée aux téléphones
- ✅ vrai-faux manche 5 : bonne, mauvaise, doublon et absence bien comptés
- ✅ vrai-faux manche 5 : correction + explication envoyées aux téléphones
- ✅ vrai-faux : partie jouée jusqu'au classement final
- ✅ vrai-faux : podium affiché
- ✅ vrai-faux : les téléphones affichent le résultat final
- ✅ vrai-faux : scores finaux = somme des points de chaque manche
- ✅ qui-suis-je : langue non choisie → Démarrer bloqué
- ✅ qui-suis-je : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ qui-suis-je : partie lancée en mode Bilingue
- ✅ qui-suis-je manche 1 : bonne réponse cachée aux téléphones
- ✅ qui-suis-je : mode bilingue → contenu tamoul affiché (TV et téléphone)
- ✅ qui-suis-je : barre de navigation TV en français avec HOME
- ✅ qui-suis-je : barre du téléphone en français avec HOME
- ✅ qui-suis-je manche 1 : bonne, mauvaise, doublon et absence bien comptés
- ✅ qui-suis-je manche 1 : correction + explication envoyées aux téléphones
- ✅ qui-suis-je manche 2 : bonne réponse cachée aux téléphones
- ✅ qui-suis-je manche 2 : bonne, mauvaise, doublon et absence bien comptés
- ✅ qui-suis-je manche 2 : correction + explication envoyées aux téléphones
- ✅ qui-suis-je manche 3 : bonne réponse cachée aux téléphones
- ✅ qui-suis-je manche 3 : bonne, mauvaise, doublon et absence bien comptés
- ✅ qui-suis-je manche 3 : correction + explication envoyées aux téléphones
- ✅ qui-suis-je manche 4 : bonne réponse cachée aux téléphones
- ✅ qui-suis-je manche 4 : bonne, mauvaise, doublon et absence bien comptés
- ✅ qui-suis-je manche 4 : correction + explication envoyées aux téléphones
- ✅ qui-suis-je manche 5 : bonne réponse cachée aux téléphones
- ✅ qui-suis-je manche 5 : bonne, mauvaise, doublon et absence bien comptés
- ✅ qui-suis-je manche 5 : correction + explication envoyées aux téléphones
- ✅ qui-suis-je : partie jouée jusqu'au classement final
- ✅ qui-suis-je : podium affiché
- ✅ qui-suis-je : les téléphones affichent le résultat final
- ✅ qui-suis-je : scores finaux = somme des points de chaque manche
- ✅ vrai-faux : langue non choisie → Démarrer bloqué
- ✅ vrai-faux : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ vrai-faux : partie lancée en mode Français uniquement
- ✅ HOME téléphone : question de confirmation exacte
- ✅ HOME téléphone : boutons « Continuer la partie » / « Quitter et revenir à l'accueil »
- ✅ HOME téléphone : « Continuer » garde le joueur dans la partie
- ✅ HOME téléphone : retour à l'accueil général des jeux (jeux/)
- ✅ un joueur parti ne casse pas la partie des autres
- ✅ retour du joueur parti : il retrouve sa place (pas de doublon)
- ✅ HOME TV : même confirmation
- ✅ HOME TV : retour à l'accueil général des jeux
- ✅ téléphones : « L'organisateur a quitté l'écran principal… partie en pause »
- ✅ reprise de la salle : même code, partie en pause, tous les joueurs revenus
- ✅ téléphones : retour automatique dans la partie après la reprise
- ✅ bouton « Terminer la partie » visible sur la TV
- ✅ Terminer → « Non, continuer » : la partie continue
- ✅ Terminer la partie : salon fermé, les téléphones sont prévenus
- ✅ salon fermé : plus de « Reprendre la salle »
- ✅ soirée : impossible de lancer sans choisir la langue
- ✅ soirée : salle ouverte, 1er jeu prêt, langue gardée
- ✅ soirée : classement intermédiaire avec « Jeu suivant »
- ✅ soirée : la langue reste celle de la soirée
- ✅ soirée : la finale compte double (150 → +300), scores cumulés
- ✅ soirée : podium général à la fin
- ✅ bible-mystere : langue non choisie → Démarrer bloqué
- ✅ bible-mystere : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ bible-mystere : partie lancée en mode Bilingue
- ✅ TV sur téléphone portrait : pas de débordement horizontal
- ✅ bible-mystere : langue non choisie → Démarrer bloqué
- ✅ bible-mystere : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ bible-mystere : partie lancée en mode Bilingue
- ✅ TV sur téléphone paysage : pas de débordement horizontal
- ✅ 20 téléphones connectés dans le même salon
- ✅ vrai-faux : langue non choisie → Démarrer bloqué
- ✅ vrai-faux : écran de réglage TV entièrement en français (aucun tamoul)
- ✅ vrai-faux : partie lancée en mode Français uniquement
- ✅ 20 réponses reçues et comptées (clôture automatique quand tout le monde a répondu)
- ✅ 4 équipes équilibrées : 5 / 5 / 5 / 5

</details>

<details><summary><b>bible-quiz</b> : 83 / 83 réussies (107.3 s, 2026-12-16 18:01 UTC)</summary>

- ✅ création de salle : code HYHQ
- ✅ QR code affiché sur la TV
- ✅ adresse de connexion affichée : localhost:8765/bible-games/
- ✅ connexion des 6 téléphones
- ✅ pas de choix de langue individuel sur le téléphone (choix par l'organisateur)
- ✅ Démarrer bloqué tant que la langue n'est pas choisie
- ✅ langue choisie : bilingue français / tamoul
- ✅ répartition automatique équilibrée : 3 / 3
- ✅ Q1 (qcm) : bonne réponse cachée aux téléphones
- ✅ pause : le chrono est figé
- ✅ pause visible sur les téléphones
- ✅ Q1 : Mamie bonne réponse comptée correctement
- ✅ Q1 : Papa bonne réponse comptée correctement
- ✅ Q1 : Léa bonne réponse comptée correctement
- ✅ Q1 : Arun mauvaise réponse comptée correctement
- ✅ Q1 : Priya mauvaise réponse comptée correctement
- ✅ Q1 : Tom sans réponse comptée correctement
- ✅ Q1 : réponse envoyée deux fois → seule la première compte
- ✅ Q1 : points de la bonne réponse dans le barème (150)
- ✅ Q1 : réponse tardive ignorée
- ✅ Q1 : explication + référence (Sommaire de la Bible (66 livres)) envoyées après la révélation
- ✅ Q2 (qcm) : bonne réponse cachée aux téléphones
- ✅ déconnexion d'un téléphone détectée par la TV
- ✅ reconnexion : le joueur retrouve sa place (toujours 6 joueurs)
- ✅ Q2 : Mamie bonne réponse comptée correctement
- ✅ Q2 : Papa bonne réponse comptée correctement
- ✅ Q2 : Léa bonne réponse comptée correctement
- ✅ Q2 : Arun mauvaise réponse comptée correctement
- ✅ Q2 : Priya mauvaise réponse comptée correctement
- ✅ Q2 : Tom sans réponse comptée correctement
- ✅ Q2 : réponse envoyée deux fois → seule la première compte
- ✅ Q2 : points de la bonne réponse dans le barème (150)
- ✅ Q2 : réponse tardive ignorée
- ✅ Q2 : explication + référence (Matthieu 4.1-2) envoyées après la révélation
- ✅ Q3 (indices) : bonne réponse cachée aux téléphones
- ✅ Q3 : Mamie bonne réponse comptée correctement
- ✅ Q3 : Papa bonne réponse comptée correctement
- ✅ Q3 : Léa bonne réponse comptée correctement
- ✅ Q3 : Arun mauvaise réponse comptée correctement
- ✅ Q3 : Priya mauvaise réponse comptée correctement
- ✅ Q3 : Tom sans réponse comptée correctement
- ✅ Q3 : réponse envoyée deux fois → seule la première compte
- ✅ Q3 : points de la bonne réponse dans le barème (150)
- ✅ Q3 : réponse tardive ignorée
- ✅ Q3 : explication + référence (Luc 19.1-10) envoyées après la révélation
- ✅ Q4 (qcm) : bonne réponse cachée aux téléphones
- ✅ Q4 : Mamie bonne réponse comptée correctement
- ✅ Q4 : Papa bonne réponse comptée correctement
- ✅ Q4 : Léa bonne réponse comptée correctement
- ✅ Q4 : Arun mauvaise réponse comptée correctement
- ✅ Q4 : Priya mauvaise réponse comptée correctement
- ✅ Q4 : Tom sans réponse comptée correctement
- ✅ Q4 : réponse envoyée deux fois → seule la première compte
- ✅ Q4 : points de la bonne réponse dans le barème (150)
- ✅ Q4 : réponse tardive ignorée
- ✅ Q4 : explication + référence (Deutéronome 6.4-5) envoyées après la révélation
- ✅ Q5 (qcm) : bonne réponse cachée aux téléphones
- ✅ Q5 : Mamie bonne réponse comptée correctement
- ✅ Q5 : Papa bonne réponse comptée correctement
- ✅ Q5 : Léa bonne réponse comptée correctement
- ✅ Q5 : Arun mauvaise réponse comptée correctement
- ✅ Q5 : Priya mauvaise réponse comptée correctement
- ✅ Q5 : Tom sans réponse comptée correctement
- ✅ Q5 : réponse envoyée deux fois → seule la première compte
- ✅ Q5 : points de la bonne réponse dans le barème (300) — question bonus x2
- ✅ Q5 : réponse tardive ignorée
- ✅ Q5 : explication + référence (1 Rois 12.16-20) envoyées après la révélation
- ✅ fin de partie : écran final
- ✅ score final de Mamie = 900 (attendu 900)
- ✅ score final de Papa = 895 (attendu 895)
- ✅ score final de Léa = 875 (attendu 875)
- ✅ score final de Arun = 0 (attendu 0)
- ✅ score final de Priya = 0 (attendu 0)
- ✅ score final de Tom = 0 (attendu 0)
- ✅ égalité de scores : même place au classement [["Mamie",900,1],["Papa",895,2],["Léa",875,3],["Arun",0,4],["Priya",0,4],["Tom",0,4]]
- ✅ points par équipe = somme des joueurs : 1770 / 900
- ✅ partie enregistrée dans les classements
- ✅ Rejouer : la langue est redemandée avant la nouvelle partie
- ✅ TV rechargée : même salle, partie reprise, 6 téléphones reconnectés
- ✅ TV rechargée : la partie reprend en pause
- ✅ retrait d'un joueur par l'animateur
- ✅ TV affichée sur un écran 390×844 sans débordement horizontal
- ✅ TV affichée sur un écran 844×390 sans débordement horizontal

</details>

<details><summary><b>bible-contenus</b> : 0 / 0 réussies (0.1 s, 2026-12-16 18:01 UTC)</summary>



</details>

<details><summary><b>kirukkal-mots</b> : 0 / 0 réussies (0.1 s, 2026-12-16 18:01 UTC)</summary>



</details>

<details><summary><b>regles-presence</b> : 65 / 65 réussies (131.8 s, 2026-12-16 18:12 UTC)</summary>

- ✅ chut : annonce « Tom a rejoint la partie ! » sur la télé
- ✅ chut : annonce « Tom a quitté la partie » sur la télé
- ✅ chut : le téléphone affiche « Tu as quitté la partie »
- ✅ chut : les autres téléphones sont prévenus du départ
- ✅ chut : après rechargement, le joueur parti ne revient pas tout seul
- ✅ chut : « Revenir dans la partie » le remet dans le salon
- ✅ chut : salon — un téléphone fermé reste affiché (grisé) au lieu de disparaître
- ✅ chut : annonce « Priya a perdu la connexion. En attente de reconnexion… »
- ✅ chut : panneau organisateur — 4 connectés, 1 déconnecté (Connectés (4), Déconnectés (1), Ont quitté la partie (0))
- ✅ chut : « Relancer » fait vibrer le téléphone du joueur
- ✅ chut : en partie — annonce du départ volontaire
- ✅ chut : panneau — Léa listée dans « Ont quitté la partie » (Connectés (3), Déconnectés (0), Ont quitté la partie (1))
- ✅ chut : aucune erreur JavaScript ()
- ✅ kallan : annonce « Tom a rejoint la partie ! » sur la télé
- ✅ kallan : annonce « Tom a quitté la partie » sur la télé
- ✅ kallan : le téléphone affiche « Tu as quitté la partie »
- ✅ kallan : les autres téléphones sont prévenus du départ
- ✅ kallan : après rechargement, le joueur parti ne revient pas tout seul
- ✅ kallan : « Revenir dans la partie » le remet dans le salon
- ✅ kallan : salon — un téléphone fermé reste affiché (grisé) au lieu de disparaître
- ✅ kallan : annonce « Priya a perdu la connexion. En attente de reconnexion… »
- ✅ kallan : panneau organisateur — 4 connectés, 1 déconnecté (Connectés (4), Déconnectés (1), Ont quitté la partie (0))
- ✅ kallan : « Relancer » fait vibrer le téléphone du joueur
- ✅ kallan : en partie — annonce du départ volontaire
- ✅ kallan : panneau — Léa listée dans « Ont quitté la partie » (Connectés (3), Déconnectés (0), Ont quitté la partie (1))
- ✅ kallan : aucune erreur JavaScript ()
- ✅ petitbac : annonce « Tom a rejoint la partie ! » sur la télé
- ✅ petitbac : annonce « Tom a quitté la partie » sur la télé
- ✅ petitbac : le téléphone affiche « Tu as quitté la partie »
- ✅ petitbac : les autres téléphones sont prévenus du départ
- ✅ petitbac : après rechargement, le joueur parti ne revient pas tout seul
- ✅ petitbac : « Revenir dans la partie » le remet dans le salon
- ✅ petitbac : salon — un téléphone fermé reste affiché (grisé) au lieu de disparaître
- ✅ petitbac : annonce « Priya a perdu la connexion. En attente de reconnexion… »
- ✅ petitbac : panneau organisateur — 4 connectés, 1 déconnecté (Connectés (4), Déconnectés (1), Ont quitté la partie (0))
- ✅ petitbac : « Relancer » fait vibrer le téléphone du joueur
- ✅ petitbac : en partie — annonce du départ volontaire
- ✅ petitbac : panneau — Léa listée dans « Ont quitté la partie » (Connectés (3), Déconnectés (0), Ont quitté la partie (1))
- ✅ petitbac : aucune erreur JavaScript ()
- ✅ kirukkal : annonce « Tom a rejoint la partie ! » sur la télé
- ✅ kirukkal : annonce « Tom a quitté la partie » sur la télé
- ✅ kirukkal : le téléphone affiche « Tu as quitté la partie »
- ✅ kirukkal : les autres téléphones sont prévenus du départ
- ✅ kirukkal : après rechargement, le joueur parti ne revient pas tout seul
- ✅ kirukkal : « Revenir dans la partie » le remet dans le salon
- ✅ kirukkal : salon — un téléphone fermé reste affiché (grisé) au lieu de disparaître
- ✅ kirukkal : annonce « Priya a perdu la connexion. En attente de reconnexion… »
- ✅ kirukkal : panneau organisateur — 4 connectés, 1 déconnecté (Connectés (4), Déconnectés (1), Ont quitté la partie (0))
- ✅ kirukkal : « Relancer » fait vibrer le téléphone du joueur
- ✅ kirukkal : en partie — annonce du départ volontaire
- ✅ kirukkal : panneau — Léa listée dans « Ont quitté la partie » (Connectés (3), Déconnectés (1), Ont quitté la partie (1))
- ✅ kirukkal : aucune erreur JavaScript ()
- ✅ bible : annonce « Tom a rejoint la partie ! » sur la télé
- ✅ bible : annonce « Tom a quitté la partie » sur la télé
- ✅ bible : le téléphone affiche « Tu as quitté la partie »
- ✅ bible : les autres téléphones sont prévenus du départ
- ✅ bible : après rechargement, le joueur parti ne revient pas tout seul
- ✅ bible : « Revenir dans la partie » le remet dans le salon
- ✅ bible : salon — un téléphone fermé reste affiché (grisé) au lieu de disparaître
- ✅ bible : annonce « Priya a perdu la connexion. En attente de reconnexion… »
- ✅ bible : panneau organisateur — 4 connectés, 1 déconnecté (Connectés (4), Déconnectés (1), Ont quitté la partie (0))
- ✅ bible : « Relancer » fait vibrer le téléphone du joueur
- ✅ bible : en partie — annonce du départ volontaire
- ✅ bible : panneau — Léa listée dans « Ont quitté la partie » (Connectés (3), Déconnectés (1), Ont quitté la partie (1))
- ✅ bible : aucune erreur JavaScript ()

</details>

<details><summary><b>regles-midgame</b> : 10 / 10 réussies (80.7 s, 2026-12-16 18:13 UTC)</summary>

- ✅ chut : rechargement en pleine partie → le joueur retrouve sa partie sans ressaisie
- ✅ chut : un joueur qui ferme sa page reste visible sur la TV
- ✅ kallan : rechargement en pleine partie → le joueur retrouve sa partie sans ressaisie
- ✅ kallan : un joueur qui ferme sa page reste visible sur la TV
- ✅ petitbac : rechargement en pleine partie → le joueur retrouve sa partie sans ressaisie
- ✅ petitbac : un joueur qui ferme sa page reste visible sur la TV
- ✅ kirukkal : rechargement en pleine partie → le joueur retrouve sa partie sans ressaisie
- ✅ kirukkal : un joueur qui ferme sa page reste visible sur la TV
- ✅ bible : rechargement en pleine partie → le joueur retrouve sa partie sans ressaisie
- ✅ bible : un joueur qui ferme sa page reste visible sur la TV

</details>

<details><summary><b>regles-home</b> : 48 / 48 réussies (86.2 s, 2026-12-16 18:15 UTC)</summary>

- ✅ chut : télé — boutons « 🏠 HOME » et « ⏹ Terminer la partie » visibles
- ✅ chut : téléphone — bouton « 🏠 HOME » présent
- ✅ chut : téléphone — HOME demande confirmation
- ✅ chut : téléphone — HOME ouvre la page d'accueil des jeux (/jeux/)
- ✅ chut : télé — le départ par HOME est annoncé
- ✅ chut : télé — « Terminer la partie » demande confirmation
- ✅ chut : télé — écran « Partie terminée »
- ✅ chut : téléphones — « Le salon a été fermé par l'organisateur »
- ✅ chut : la télé reste fermée après un rechargement de téléphone
- ✅ chut : un nouveau téléphone ne peut plus entrer dans le salon fermé
- ✅ chut : télé — « Revenir à l'accueil » ouvre la page des jeux
- ✅ chut : aucune erreur JavaScript ()
- ✅ kallan : télé — boutons « 🏠 HOME » et « ⏹ Terminer la partie » visibles
- ✅ kallan : téléphone — bouton « 🏠 HOME » présent
- ✅ kallan : téléphone — HOME demande confirmation
- ✅ kallan : téléphone — HOME ouvre la page d'accueil des jeux (/jeux/)
- ✅ kallan : télé — le départ par HOME est annoncé
- ✅ kallan : télé — « Terminer la partie » demande confirmation
- ✅ kallan : télé — écran « Partie terminée »
- ✅ kallan : téléphones — « Le salon a été fermé par l'organisateur »
- ✅ kallan : la télé reste fermée après un rechargement de téléphone
- ✅ kallan : un nouveau téléphone ne peut plus entrer dans le salon fermé
- ✅ kallan : télé — « Revenir à l'accueil » ouvre la page des jeux
- ✅ kallan : aucune erreur JavaScript ()
- ✅ petitbac : télé — boutons « 🏠 HOME » et « ⏹ Terminer la partie » visibles
- ✅ petitbac : téléphone — bouton « 🏠 HOME » présent
- ✅ petitbac : téléphone — HOME demande confirmation
- ✅ petitbac : téléphone — HOME ouvre la page d'accueil des jeux (/jeux/)
- ✅ petitbac : télé — le départ par HOME est annoncé
- ✅ petitbac : télé — « Terminer la partie » demande confirmation
- ✅ petitbac : télé — écran « Partie terminée »
- ✅ petitbac : téléphones — « Le salon a été fermé par l'organisateur »
- ✅ petitbac : la télé reste fermée après un rechargement de téléphone
- ✅ petitbac : un nouveau téléphone ne peut plus entrer dans le salon fermé
- ✅ petitbac : télé — « Revenir à l'accueil » ouvre la page des jeux
- ✅ petitbac : aucune erreur JavaScript ()
- ✅ kirukkal : télé — boutons « 🏠 HOME » et « ⏹ Terminer la partie » visibles
- ✅ kirukkal : téléphone — bouton « 🏠 HOME » présent
- ✅ kirukkal : téléphone — HOME demande confirmation
- ✅ kirukkal : téléphone — HOME ouvre la page d'accueil des jeux (/jeux/)
- ✅ kirukkal : télé — le départ par HOME est annoncé
- ✅ kirukkal : télé — « Terminer la partie » demande confirmation
- ✅ kirukkal : télé — écran « Partie terminée »
- ✅ kirukkal : téléphones — « Le salon a été fermé par l'organisateur »
- ✅ kirukkal : la télé reste fermée après un rechargement de téléphone
- ✅ kirukkal : un nouveau téléphone ne peut plus entrer dans le salon fermé
- ✅ kirukkal : télé — « Revenir à l'accueil » ouvre la page des jeux
- ✅ kirukkal : aucune erreur JavaScript ()

</details>

<details><summary><b>regles-kirukkal</b> : 12 / 12 réussies (17.7 s, 2026-12-16 18:15 UTC)</summary>

- ✅ Kirukkal ! : la télé crée une partie (code AHEG)
- ✅ Kirukkal ! : QR code affiché
- ✅ Kirukkal ! : 3 joueurs visibles sur la télé
- ✅ Kirukkal ! : un dessinateur reçoit le choix de mots (Papa)
- ✅ Kirukkal ! : les autres téléphones ne voient pas les mots proposés
- ✅ Kirukkal ! : le dessinateur voit son mot (« Oncle »)
- ✅ Kirukkal ! : le mot n'apparaît pas sur la télé
- ✅ Kirukkal ! : le dessin du téléphone apparaît sur la télé (5457 pixels)
- ✅ Kirukkal ! : bonne réponse → points pour celui qui devine et pour le dessinateur ; la mauvaise réponse ne rapporte rien
- ✅ Kirukkal ! : aucun « undefined/NaN » sur la télé
- ✅ Kirukkal ! : télé rechargée → partie reprise
- ✅ Kirukkal ! : aucune erreur JavaScript ()

</details>

<details><summary><b>regles-hub</b> : 27 / 27 réussies (26 s, 2026-12-16 18:16 UTC)</summary>

- ✅ Accueil tv : pas de débordement horizontal
- ✅ Accueil tv : aucune erreur JS
- ✅ Accueil tel-paysage : pas de débordement horizontal
- ✅ Accueil tel-paysage : aucune erreur JS
- ✅ Accueil tel-portrait : pas de débordement horizontal
- ✅ Accueil tel-portrait : aucune erreur JS
- ✅ Accueil tv-portrait : pas de débordement horizontal
- ✅ Accueil tv-portrait : aucune erreur JS
- ✅ Accueil : la carte chut ouvre /
- ✅ Accueil : retour arrière depuis chut → accueil propre
- ✅ Accueil : chut marqué « Dernier joué »
- ✅ Accueil : la carte kallan ouvre /kallan/
- ✅ Accueil : retour arrière depuis kallan → accueil propre
- ✅ Accueil : kallan marqué « Dernier joué »
- ✅ Accueil : la carte petit-bac ouvre /petit-bac/
- ✅ Accueil : retour arrière depuis petit-bac → accueil propre
- ✅ Accueil : petit-bac marqué « Dernier joué »
- ✅ Accueil : la carte kirukkal ouvre /kirukkal/
- ✅ Accueil : retour arrière depuis kirukkal → accueil propre
- ✅ Accueil : kirukkal marqué « Dernier joué »
- ✅ Accueil : la carte bible-games ouvre /bible-games/
- ✅ Accueil : retour arrière depuis bible-games → accueil propre
- ✅ Accueil : bible-games marqué « Dernier joué »
- ✅ Accueil : la carte soiree ouvre /soiree/
- ✅ Accueil : retour arrière depuis soiree → accueil propre
- ✅ Accueil : soiree marqué « Dernier joué »
- ✅ Accueil : flèches du clavier / télécommande (soiree → bible-games)

</details>

# Rapport de tests

Généré par `tests/report.js` à partir des résultats enregistrés dans `tests/results/`. Dernière exécution prise en compte : 2026-12-16 14:43 UTC.

## À lire d'abord

- **Tous les tests de ce rapport sont des simulations automatisées** : une seule machine (4 cœurs), des navigateurs Chromium sans écran pilotés par Playwright, chaque « téléphone » étant un navigateur séparé avec son propre stockage, reliés par deux relais MQTT locaux (aedes).
- **Aucun test réel n'a été fait** : ni vrais téléphones, ni vraie télévision, ni Wi-Fi, ni relais publics HiveMQ / EMQX. L'environnement de travail ne peut pas les joindre. La grille `GRILLE_RECETTE.md` liste ce qu'il reste à jouer en vrai.
- Un test « réussi » veut dire : le scénario a été réellement exécuté dans la simulation et le résultat obtenu correspond à l'attendu. Un test qui n'a pas tourné est marqué « non exécuté ».
- Pour rejouer : `cd tests && npm install && npm test` (voir `tests/README.md`).

## Synthèse

| Suite | Commande | Résultat |
|---|---|---|
| Calculs de la soirée (tests unitaires) | `node unit.test.js` | 22 réussis, 0 échoués, 0 non applicables, 0 non exécutés |
| Charge : 2, 5, 10, 20, 30 joueurs et 31e joueur | `node charge.test.js` | 30 réussis, 0 échoués, 0 non applicables, 0 non exécutés |
| Soirée multijeux de bout en bout | `node soiree.test.js` | non exécutée |
| Résistance : coupures, rechargements, doublons, pannes de relais | `node resistance.test.js` | non exécutée |
| Sécurité et cohérence : messages forgés, secrets | `node securite.test.js` | non exécutée |
| Multi-écrans : télé, téléphones, tablette | `node ecrans.test.js` | non exécutée |
| Endurance : parties enchaînées | `node endurance.test.js` | non exécutée |
| Règles des jeux et brique de présence (11 scripts) | `node run.js regles` | 249 vérifications réussies, 0 échouées |

Total des tests identifiés : **52 réussis, 0 échoués, 0 non applicables, 0 non exécutés** (52 tests), plus 249 vérifications de règles.

### Par jeu

| Jeu | Réussis | Échoués | Non applicables | Non exécutés |
|---|---|---|---|---|
| SOIRÉE | 22 | 0 | 0 | 0 |
| CHUT ! | 6 | 0 | 0 | 0 |
| KALLAN ! | 6 | 0 | 0 | 0 |
| PETIT BAC | 6 | 0 | 0 | 0 |
| KIRUKKAL ! | 6 | 0 | 0 | 0 |
| BIBLE FAMILY GAMES | 6 | 0 | 0 | 0 |

### Tests en échec

Aucun test en échec dans la dernière exécution.

### Tests réussis après un premier échec

- **KAL-CH-20** : premier essai échoué (Kallan : partie non terminée (phase talk)), puis réussi. 
- **KAL-CH-30** : premier essai échoué (Kallan : partie non terminée (phase clues)), puis réussi. 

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
| KAL-CH-02 | KALLAN ! | Partie complète | 2 | au moins 3 joueurs exigés par la règle | non applicable : KALLAN ! se joue à 3 joueurs minimum | ✅ réussi | 0 s |  |  |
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
| KIR-CH-05 | KIRUKKAL | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 4.1 s ; partie terminée (5 dessins) ; scores max 490 ; 206 messages, 121 Ko sur le relais 1 | ✅ réussi | 26.1 s |  | [capture](tests/preuves/KIR-CH-05-salon.jpg) |
| KIR-CH-10 | KIRUKKAL | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 6.2 s ; partie terminée (10 dessins) ; scores max 540 ; 771 messages, 646 Ko sur le relais 1 | ✅ réussi | 48.7 s |  | [capture](tests/preuves/KIR-CH-10-salon.jpg) |
| KIR-CH-20 | KIRUKKAL | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 17.2 s ; partie terminée (20 dessins) ; scores max 1250 ; 3020 messages, 4014 Ko sur le relais 1 | ✅ réussi | 101.9 s |  | [capture](tests/preuves/KIR-CH-20-salon.jpg) |
| KIR-CH-30 | KIRUKKAL | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 32.2 s ; partie terminée (30 dessins) ; scores max 1060 ; 6751 messages, 12268 Ko sur le relais 1 | ✅ réussi | 159.2 s |  | [capture](tests/preuves/KIR-CH-30-salon.jpg) |
| BFG-CH-02 | BIBLE FAMILY | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 2 | 2 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 2/2 connectés en 1.1 s ; partie terminée (10 questions) ; scores max 290 ; 236 messages, 246 Ko sur le relais 1 | ✅ réussi | 26.4 s |  | [capture](tests/preuves/BFG-CH-02-salon.jpg) |
| BFG-CH-05 | BIBLE FAMILY | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 2.7 s ; partie terminée (10 questions) ; scores max 720 ; 740 messages, 986 Ko sur le relais 1 | ✅ réussi | 29 s |  | [capture](tests/preuves/BFG-CH-05-salon.jpg) |
| BFG-CH-10 | BIBLE FAMILY | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 5.1 s ; partie terminée (10 questions) ; scores max 715 ; 2096 messages, 3860 Ko sur le relais 1 | ✅ réussi | 30.7 s |  | [capture](tests/preuves/BFG-CH-10-salon.jpg) |
| BFG-CH-20 | BIBLE FAMILY | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 11.6 s ; partie terminée (10 questions) ; scores max 850 ; 6462 messages, 18216 Ko sur le relais 1 | ✅ réussi | 42.3 s |  | [capture](tests/preuves/BFG-CH-20-salon.jpg) |
| BFG-CH-30 | BIBLE FAMILY | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 23.0 s ; partie terminée (10 questions) ; scores max 810 ; 12223 messages, 46869 Ko sur le relais 1 | ✅ réussi | 62.9 s |  | [capture](tests/preuves/BFG-CH-30-salon.jpg) |
| CHU-CH-31 | CHUT ! | 31e téléphone dans un salon de 30 | 31 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « Partie TNQG Rejoindre la table La table est pleine (30 joueurs maximum) » ; 30 joueurs intacts | ✅ réussi | 8.5 s |  |  |
| KAL-CH-31 | KALLAN ! | 31e téléphone dans un salon de 30 | 31 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « கள்ளன் 🔊 La partie est pleine (30 joueurs maximum) » ; 30 joueurs intacts | ✅ réussi | 12.9 s |  |  |
| PBA-CH-31 | PETIT BAC | 31e téléphone dans un salon de 30 | 31 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « C U R I A O O F O B L I P E T I T B A C Partie KWVU Choisis ton avatar 🦊 🐼 🐸  » ; 30 joueurs intacts | ✅ réussi | 8.2 s |  |  |
| KIR-CH-31 | KIRUKKAL | 31e téléphone dans un salon de 30 | 31 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « கிறுக்கல் La partie est complète விளையாட்டு நிரம்பியது 30 joueurs maximum » ; 30 joueurs intacts | ✅ réussi | 16.8 s |  |  |
| BFG-CH-31 | BIBLE FAMILY | 31e téléphone dans un salon de 30 | 31 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « 🏠 HOME 📖 BIBLE FAMILY GAMES 🔑 GZWM La partie est pleine (30 joueurs maximum) » ; 30 joueurs intacts | ✅ réussi | 13.6 s |  |  |

### Règles des jeux et brique de présence

Scripts repris des livraisons précédentes (`tests/regles/`). Chaque ligne est une vérification réellement exécutée.

<details><summary><b>regles-hub</b> : 27 / 27 réussies (27.2 s, 2026-12-16 14:12 UTC)</summary>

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

<details><summary><b>regles-kirukkal</b> : 12 / 12 réussies (19.1 s, 2026-12-16 14:14 UTC)</summary>

- ✅ Kirukkal ! : la télé crée une partie (code BHCK)
- ✅ Kirukkal ! : QR code affiché
- ✅ Kirukkal ! : 3 joueurs visibles sur la télé
- ✅ Kirukkal ! : un dessinateur reçoit le choix de mots (Arun)
- ✅ Kirukkal ! : les autres téléphones ne voient pas les mots proposés
- ✅ Kirukkal ! : le dessinateur voit son mot (« Lampe à huile »)
- ✅ Kirukkal ! : le mot n'apparaît pas sur la télé
- ✅ Kirukkal ! : le dessin du téléphone apparaît sur la télé (5460 pixels)
- ✅ Kirukkal ! : bonne réponse → points pour celui qui devine et pour le dessinateur ; la mauvaise réponse ne rapporte rien
- ✅ Kirukkal ! : aucun « undefined/NaN » sur la télé
- ✅ Kirukkal ! : télé rechargée → partie reprise
- ✅ Kirukkal ! : aucune erreur JavaScript ()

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

<details><summary><b>regles-home</b> : 48 / 48 réussies (86.3 s, 2026-12-16 14:23 UTC)</summary>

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

<details><summary><b>regles-midgame</b> : 10 / 10 réussies (80.7 s, 2026-12-16 14:30 UTC)</summary>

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

<details><summary><b>regles-presence</b> : 65 / 65 réussies (131.3 s, 2026-12-16 14:33 UTC)</summary>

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

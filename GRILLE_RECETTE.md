# Grille de recette

Générée par `tests/report.js`. Deux parties, à ne pas confondre :

1. **Recette automatisée (simulation)** : ce qui a réellement tourné sur une machine, avec des navigateurs simulant la télé et les téléphones et des relais locaux. Dernière exécution : 2026-12-16 14:43 UTC.
2. **Recette réelle** : ce qu'il faut jouer avec de vrais téléphones, une vraie télé et les relais publics. **Rien n'y est coché tant qu'un test réel n'a pas eu lieu.** À ce jour : 192 lignes sur 192 non exécutées.

Pour enregistrer un test réel : ajouter la ligne dans `tests/recette-reelle.json` puis relancer `node tests/report.js`.

## 1. Recette automatisée (simulation)

Bilan : 52 réussis, 0 échoués, 0 non applicables, 0 non exécutés.

### CHUT !

6 réussis, 0 échoués, 0 non applicables, 0 non exécutés.

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| CHU-CH-02 | CHUT ! | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 2 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 2/2 connectés en 0.7 s ; partie terminée (niveau 1 réussi, fin « lost » au niveau 3) ; scores max 0 ; 76 messages, 19 Ko sur le relais 1 | 2 | ✅ réussi |  | [capture](tests/preuves/CHU-CH-02-salon.jpg) |  |
| CHU-CH-05 | CHUT ! | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 1.7 s ; partie terminée (niveau 1 réussi, fin « lost » au niveau 3) ; scores max 0 ; 271 messages, 125 Ko sur le relais 1 | 5 | ✅ réussi |  | [capture](tests/preuves/CHU-CH-05-salon.jpg) |  |
| CHU-CH-10 | CHUT ! | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 2.7 s ; partie terminée (niveau 1 réussi, fin « lost » au niveau 3) ; scores max 0 ; 822 messages, 665 Ko sur le relais 1 | 10 | ✅ réussi |  | [capture](tests/preuves/CHU-CH-10-salon.jpg) |  |
| CHU-CH-20 | CHUT ! | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 5.8 s ; partie terminée (niveau 1 réussi, fin « lost » au niveau 3) ; scores max 0 ; 2867 messages, 4283 Ko sur le relais 1 | 20 | ✅ réussi |  | [capture](tests/preuves/CHU-CH-20-salon.jpg) |  |
| CHU-CH-30 | CHUT ! | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 10.4 s ; partie terminée (niveau 1 réussi, fin « lost » au niveau 3) ; scores max 0 ; 6390 messages, 13921 Ko sur le relais 1 | 30 | ✅ réussi |  | [capture](tests/preuves/CHU-CH-30-salon.jpg) |  |
| CHU-CH-31 | CHUT ! | Capacité | 31e téléphone dans un salon de 30 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « Partie TNQG Rejoindre la table La table est pleine (30 joueurs maximum) » ; 30 joueurs intacts | 31 | ✅ réussi |  |  |  |

### KALLAN !

6 réussis, 0 échoués, 0 non applicables, 0 non exécutés.

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| KAL-CH-02 | KALLAN ! | Charge | Partie complète | au moins 3 joueurs exigés par la règle | non applicable : KALLAN ! se joue à 3 joueurs minimum | 2 | ✅ réussi |  |  |  |
| KAL-CH-05 | KALLAN ! | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 2.6 s ; partie terminée (gagnant : bad) ; scores max 10 ; 245 messages, 338 Ko sur le relais 1 | 5 | ✅ réussi |  | [capture](tests/preuves/KAL-CH-05-salon.jpg) |  |
| KAL-CH-10 | KALLAN ! | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 4.7 s ; partie terminée (gagnant : good) ; scores max 2 ; 2371 messages, 5886 Ko sur le relais 1 | 10 | ✅ réussi |  | [capture](tests/preuves/KAL-CH-10-salon.jpg) |  |
| KAL-CH-20 | KALLAN ! | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 8.0 s ; partie terminée (gagnant : good) ; scores max 2 ; 15134 messages, 67589 Ko sur le relais 1 | 20 | ✅ réussi |  | [capture](tests/shots/KAL-CH-20-salon.png) | premier essai échoué (Kallan : partie non terminée (phase talk)), puis réussi |
| KAL-CH-30 | KALLAN ! | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 13.4 s ; partie terminée (gagnant : white) ; scores max 6 ; 39877 messages, 251495 Ko sur le relais 1 | 30 | ✅ réussi |  | [capture](tests/shots/KAL-CH-30-salon.png) | premier essai échoué (Kallan : partie non terminée (phase clues)), puis réussi |
| KAL-CH-31 | KALLAN ! | Capacité | 31e téléphone dans un salon de 30 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « கள்ளன் 🔊 La partie est pleine (30 joueurs maximum) » ; 30 joueurs intacts | 31 | ✅ réussi |  |  |  |

### PETIT BAC

6 réussis, 0 échoués, 0 non applicables, 0 non exécutés.

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| PBA-CH-02 | PETIT BAC | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 2 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 2/2 connectés en 0.7 s ; partie terminée (lettre U) ; scores max 75 ; 63 messages, 25 Ko sur le relais 1 | 2 | ✅ réussi |  | [capture](tests/preuves/PBA-CH-02-salon.jpg) |  |
| PBA-CH-05 | PETIT BAC | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 1.3 s ; partie terminée (lettre C) ; scores max 80 ; 170 messages, 103 Ko sur le relais 1 | 5 | ✅ réussi |  | [capture](tests/preuves/PBA-CH-05-salon.jpg) |  |
| PBA-CH-10 | PETIT BAC | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 2.3 s ; partie terminée (lettre F) ; scores max 80 ; 402 messages, 354 Ko sur le relais 1 | 10 | ✅ réussi |  | [capture](tests/preuves/PBA-CH-10-salon.jpg) |  |
| PBA-CH-20 | PETIT BAC | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 5.1 s ; partie terminée (lettre U) ; scores max 80 ; 1012 messages, 1390 Ko sur le relais 1 | 20 | ✅ réussi |  | [capture](tests/preuves/PBA-CH-20-salon.jpg) |  |
| PBA-CH-30 | PETIT BAC | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 7.4 s ; partie terminée (lettre R) ; scores max 80 ; 1809 messages, 3272 Ko sur le relais 1 | 30 | ✅ réussi |  | [capture](tests/preuves/PBA-CH-30-salon.jpg) |  |
| PBA-CH-31 | PETIT BAC | Capacité | 31e téléphone dans un salon de 30 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « C U R I A O O F O B L I P E T I T B A C Partie KWVU Choisis ton avatar 🦊 🐼 🐸  » ; 30 joueurs intacts | 31 | ✅ réussi |  |  |  |

### KIRUKKAL !

6 réussis, 0 échoués, 0 non applicables, 0 non exécutés.

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| KIR-CH-02 | KIRUKKAL | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 2 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 2/2 connectés en 1.4 s ; partie terminée (2 dessins) ; scores max 170 ; 39 messages, 18 Ko sur le relais 1 | 2 | ✅ réussi |  | [capture](tests/preuves/KIR-CH-02-salon.jpg) |  |
| KIR-CH-05 | KIRUKKAL | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 4.1 s ; partie terminée (5 dessins) ; scores max 490 ; 206 messages, 121 Ko sur le relais 1 | 5 | ✅ réussi |  | [capture](tests/preuves/KIR-CH-05-salon.jpg) |  |
| KIR-CH-10 | KIRUKKAL | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 6.2 s ; partie terminée (10 dessins) ; scores max 540 ; 771 messages, 646 Ko sur le relais 1 | 10 | ✅ réussi |  | [capture](tests/preuves/KIR-CH-10-salon.jpg) |  |
| KIR-CH-20 | KIRUKKAL | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 17.2 s ; partie terminée (20 dessins) ; scores max 1250 ; 3020 messages, 4014 Ko sur le relais 1 | 20 | ✅ réussi |  | [capture](tests/preuves/KIR-CH-20-salon.jpg) |  |
| KIR-CH-30 | KIRUKKAL | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 32.2 s ; partie terminée (30 dessins) ; scores max 1060 ; 6751 messages, 12268 Ko sur le relais 1 | 30 | ✅ réussi |  | [capture](tests/preuves/KIR-CH-30-salon.jpg) |  |
| KIR-CH-31 | KIRUKKAL | Capacité | 31e téléphone dans un salon de 30 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « கிறுக்கல் La partie est complète விளையாட்டு நிரம்பியது 30 joueurs maximum » ; 30 joueurs intacts | 31 | ✅ réussi |  |  |  |

### BIBLE FAMILY GAMES

6 réussis, 0 échoués, 0 non applicables, 0 non exécutés.

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| BFG-CH-02 | BIBLE FAMILY | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 2 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 2/2 connectés en 1.1 s ; partie terminée (10 questions) ; scores max 290 ; 236 messages, 246 Ko sur le relais 1 | 2 | ✅ réussi |  | [capture](tests/preuves/BFG-CH-02-salon.jpg) |  |
| BFG-CH-05 | BIBLE FAMILY | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 2.7 s ; partie terminée (10 questions) ; scores max 720 ; 740 messages, 986 Ko sur le relais 1 | 5 | ✅ réussi |  | [capture](tests/preuves/BFG-CH-05-salon.jpg) |  |
| BFG-CH-10 | BIBLE FAMILY | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 5.1 s ; partie terminée (10 questions) ; scores max 715 ; 2096 messages, 3860 Ko sur le relais 1 | 10 | ✅ réussi |  | [capture](tests/preuves/BFG-CH-10-salon.jpg) |  |
| BFG-CH-20 | BIBLE FAMILY | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 11.6 s ; partie terminée (10 questions) ; scores max 850 ; 6462 messages, 18216 Ko sur le relais 1 | 20 | ✅ réussi |  | [capture](tests/preuves/BFG-CH-20-salon.jpg) |  |
| BFG-CH-30 | BIBLE FAMILY | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 23.0 s ; partie terminée (10 questions) ; scores max 810 ; 12223 messages, 46869 Ko sur le relais 1 | 30 | ✅ réussi |  | [capture](tests/preuves/BFG-CH-30-salon.jpg) |  |
| BFG-CH-31 | BIBLE FAMILY | Capacité | 31e téléphone dans un salon de 30 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « 🏠 HOME 📖 BIBLE FAMILY GAMES 🔑 GZWM La partie est pleine (30 joueurs maximum) » ; 30 joueurs intacts | 31 | ✅ réussi |  |  |  |

### SOIRÉE

22 réussis, 0 échoués, 0 non applicables, 0 non exécutés.

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| SOI-U-01 | SOIRÉE | Calcul des points | Barème standard, 4 joueurs classés | points 10, 8, 6, 5 selon le rang | 10 / 8 / 6 / 5 |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-02 | SOIRÉE | Calcul des points | Égalité dans un jeu | ex æquo : même rang, mêmes points, le suivant saute un rang | rangs 1, 1, 3 → 10, 10, 6 |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-03 | SOIRÉE | Calcul des points | Joueur à 0 point dans le jeu | seulement le point de participation | 10, 1, 1 |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-04 | SOIRÉE | Calcul des points | Plus de joueurs que de rangs au barème | du 9e au 30e : point de participation | 30 joueurs, total distribué 61 |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-05 | SOIRÉE | Calcul des points | Échelles très différentes entre jeux | un jeu à gros scores ne rapporte pas plus qu'un jeu à petits scores | mêmes points de soirée : 10, 8, 6 |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-06 | SOIRÉE | Calcul des points | Jeu coopératif (Chut !) | mêmes points pour tous, proportionnels aux niveaux réussis | 8/8 → 10 ; 4/8 → 5 ; 0/8 → 1 (participation) |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-07 | SOIRÉE | Calcul des points | Option « dernier jeu x2 » | points doublés seulement pour le dernier jeu | x2 appliqué au dernier jeu uniquement |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-08 | SOIRÉE | Calcul des points | Barème personnalisé invalide | valeurs nettoyées : triées, bornées, participation ≤ dernier rang | scale 9,6,3, participation 3 |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-09 | SOIRÉE | Calcul des points | Résultat enregistré deux fois pour le même jeu | le second remplace le premier : aucun point compté en double | totaux inchangés après 3 enregistrements : 10, 8, 1 |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-10 | SOIRÉE | Calcul des points | Cumul sur 3 jeux | total = somme des points de chaque jeu | J2 20, J1 18, J3 11 |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-11 | SOIRÉE | Calcul des points | Égalité au classement général | départage : nombre de jeux gagnés, puis dernier jeu ; sinon ex æquo | J2 et J3 premiers ex æquo ; égalité parfaite gardée |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-12 | SOIRÉE | Calcul des points | Joueur arrivé en retard | ses points ne comptent qu'à partir de son premier jeu ; les autres ne changent pas | J3 : – puis 10 ; totaux J1 16, J2 16, J3 10 |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-13 | SOIRÉE | Calcul des points | Joueur inconnu de la soirée dans le résultat d'un jeu | ignoré pour les points et signalé | Intrus non compté, J1 reste premier |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-14 | SOIRÉE | Calcul des points | Correspondance par prénom si l'identifiant diffère | le joueur est retrouvé par son prénom (accents et majuscules ignorés) | Élodie retrouvée |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-15 | SOIRÉE | Calcul des points | Jeu passé | aucun point, le classement ne change pas | totaux 10 / 8 |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-16 | SOIRÉE | Calcul des points | Équipes de tailles différentes | classement à la moyenne par joueur | Rouge 8 de moyenne (3 j.), Bleue 4,5 (2 j.) |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-17 | SOIRÉE | Calcul des points | Répartition automatique en équipes | équipes équilibrées à 1 joueur près | 4 / 4 / 3 |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-18 | SOIRÉE | Calcul des points | Lecture du résultat de Chut ! | victoire, défaite, partie en cours | gagné 8/8, perdu au niveau 3 → 2/8, en cours → rien |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-19 | SOIRÉE | Calcul des points | Lecture du résultat des 4 autres jeux | scores lus seulement à l'écran de fin | kallan, petitbac, kirukkal, bible |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-20 | SOIRÉE | Calcul des points | État de soirée corrompu ou étranger | refusé à la récupération | 7 états invalides refusés |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-21 | SOIRÉE | Calcul des points | Catalogue des jeux de la soirée | les 5 jeux : 4 jeux + les 8 jeux bibliques | kirukkal, kallan, petitbac, chut, bible:bible-quiz, bible:bible-emoji, bible:qui-suis-je, bible:mime-biblique, bible:bible-mystere, bible:verset-melange, bible:vrai-faux, bible:escape-game |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-22 | SOIRÉE | Calcul des points | Code de soirée | 5 lettres sans lettres ambiguës (I, L, O) | 500 codes conformes (23^5 = 6,4 millions de combinaisons) |  | ✅ réussi |  | `tests/unit.test.js` |  |

## 2. Recette réelle (vrais appareils) : à faire

Statuts possibles : ⬜ non exécuté, ✅ réussi, ❌ échoué. Noter le nombre de joueurs, les appareils utilisés et une preuve (photo, vidéo, note datée).

### Grille fonctionnelle : CHUT !

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| R-CHU-01 | CHUT ! | Création de la salle | Ouvrir le jeu sur l'appareil relié à la télé et créer la partie | code et QR code affichés, lisibles depuis le canapé |  |  | ⬜ non exécuté |  |  |  |
| R-CHU-02 | CHUT ! | Connexion Android | Scanner le QR code avec un téléphone Android (Chrome) | le joueur apparaît sur la télé en moins de 5 s |  |  | ⬜ non exécuté |  |  |  |
| R-CHU-03 | CHUT ! | Connexion iPhone | Scanner le QR code avec un iPhone (Safari) | le joueur apparaît sur la télé en moins de 5 s |  |  | ⬜ non exécuté |  |  |  |
| R-CHU-04 | CHUT ! | Connexion par code | Rejoindre en tapant le code, sans QR code | le joueur apparaît sur la télé |  |  | ⬜ non exécuté |  |  |  |
| R-CHU-05 | CHUT ! | Connexion hors Wi-Fi | Un joueur rejoint en 4G / 5G pendant que la télé est en Wi-Fi | le joueur joue normalement |  |  | ⬜ non exécuté |  |  |  |
| R-CHU-06 | CHUT ! | Salon ouvert | Faire arriver les joueurs un par un, puis lancer | aucun nombre de joueurs demandé, départ décidé par l'organisateur |  |  | ⬜ non exécuté |  |  |  |
| R-CHU-07 | CHUT ! | Partie complète | Jouer une partie entière | la partie va jusqu'à l'écran de fin, scores justes |  |  | ⬜ non exécuté |  |  |  |
| R-CHU-08 | CHUT ! | Grand groupe | Jouer à 10 joueurs ou plus sur les relais publics | pas de blocage ni de retard gênant |  |  | ⬜ non exécuté |  |  |  |
| R-CHU-09 | CHUT ! | Veille du téléphone | Verrouiller un téléphone 30 s en pleine partie puis le rallumer | le joueur retrouve sa place et son score, sans rescanner |  |  | ⬜ non exécuté |  |  |  |
| R-CHU-10 | CHUT ! | Changement d'application | Passer sur une autre application puis revenir au jeu | le joueur retrouve sa place |  |  | ⬜ non exécuté |  |  |  |
| R-CHU-11 | CHUT ! | Quitter la partie | Un joueur touche « Quitter la partie » | annonce sur la télé, statut « a quitté », la partie continue |  |  | ⬜ non exécuté |  |  |  |
| R-CHU-12 | CHUT ! | Arrivée tardive | Un joueur scanne le QR code après le début | accueil selon la règle du jeu, sans gêner la partie |  |  | ⬜ non exécuté |  |  |  |
| R-CHU-13 | CHUT ! | Rechargement de la télé | Recharger la page de la télé en pleine partie | reprise de la partie, joueurs et scores conservés |  |  | ⬜ non exécuté |  |  |  |
| R-CHU-14 | CHUT ! | HOME et Terminer | Utiliser « 🏠 HOME » puis « ⏹ Terminer la partie » | confirmation demandée, téléphones prévenus |  |  | ⬜ non exécuté |  |  |  |
| R-CHU-15 | CHUT ! | Rejouer | Relancer une partie avec les mêmes joueurs | personne ne doit rescanner |  |  | ⬜ non exécuté |  |  |  |
| R-CHU-16 | CHUT ! | Télé en paysage | Vérifier l'écran sur la télévision (HDMI ou partage d'écran) | tout est lisible à 3 m, rien n'est coupé |  |  | ⬜ non exécuté |  |  |  |
| R-CHU-17 | CHUT ! | Télé depuis un téléphone | Diffuser l'écran principal depuis un téléphone, en portrait et en paysage | affichage adapté, rien n'est coupé |  |  | ⬜ non exécuté |  |  |  |
| R-CHU-18 | CHUT ! | Écran actif | Laisser la télé 10 minutes sans y toucher | l'écran ne se met pas en veille |  |  | ⬜ non exécuté |  |  |  |
| R-CHU-19 | CHUT ! | Sons et animations | Écouter les sons, couper le son | sons audibles, réglage respecté |  |  | ⬜ non exécuté |  |  |  |
| R-CHU-20 | CHUT ! | Cartes secrètes | Chaque joueur regarde son téléphone | chacun ne voit que ses propres cartes |  |  | ⬜ non exécuté |  |  |  |
| R-CHU-21 | CHUT ! | Erreur de carte | Poser une carte trop haute | une vie perdue, cartes plus basses défaussées |  |  | ⬜ non exécuté |  |  |  |
| R-CHU-22 | CHUT ! | Joueur absent | Laisser un téléphone déconnecté 2 minutes | ses cartes sont défaussées sans perte de vie |  |  | ⬜ non exécuté |  |  |  |

### Grille fonctionnelle : KALLAN !

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| R-KAL-01 | KALLAN ! | Création de la salle | Ouvrir le jeu sur l'appareil relié à la télé et créer la partie | code et QR code affichés, lisibles depuis le canapé |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-02 | KALLAN ! | Connexion Android | Scanner le QR code avec un téléphone Android (Chrome) | le joueur apparaît sur la télé en moins de 5 s |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-03 | KALLAN ! | Connexion iPhone | Scanner le QR code avec un iPhone (Safari) | le joueur apparaît sur la télé en moins de 5 s |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-04 | KALLAN ! | Connexion par code | Rejoindre en tapant le code, sans QR code | le joueur apparaît sur la télé |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-05 | KALLAN ! | Connexion hors Wi-Fi | Un joueur rejoint en 4G / 5G pendant que la télé est en Wi-Fi | le joueur joue normalement |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-06 | KALLAN ! | Salon ouvert | Faire arriver les joueurs un par un, puis lancer | aucun nombre de joueurs demandé, départ décidé par l'organisateur |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-07 | KALLAN ! | Partie complète | Jouer une partie entière | la partie va jusqu'à l'écran de fin, scores justes |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-08 | KALLAN ! | Grand groupe | Jouer à 10 joueurs ou plus sur les relais publics | pas de blocage ni de retard gênant |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-09 | KALLAN ! | Veille du téléphone | Verrouiller un téléphone 30 s en pleine partie puis le rallumer | le joueur retrouve sa place et son score, sans rescanner |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-10 | KALLAN ! | Changement d'application | Passer sur une autre application puis revenir au jeu | le joueur retrouve sa place |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-11 | KALLAN ! | Quitter la partie | Un joueur touche « Quitter la partie » | annonce sur la télé, statut « a quitté », la partie continue |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-12 | KALLAN ! | Arrivée tardive | Un joueur scanne le QR code après le début | accueil selon la règle du jeu, sans gêner la partie |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-13 | KALLAN ! | Rechargement de la télé | Recharger la page de la télé en pleine partie | reprise de la partie, joueurs et scores conservés |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-14 | KALLAN ! | HOME et Terminer | Utiliser « 🏠 HOME » puis « ⏹ Terminer la partie » | confirmation demandée, téléphones prévenus |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-15 | KALLAN ! | Rejouer | Relancer une partie avec les mêmes joueurs | personne ne doit rescanner |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-16 | KALLAN ! | Télé en paysage | Vérifier l'écran sur la télévision (HDMI ou partage d'écran) | tout est lisible à 3 m, rien n'est coupé |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-17 | KALLAN ! | Télé depuis un téléphone | Diffuser l'écran principal depuis un téléphone, en portrait et en paysage | affichage adapté, rien n'est coupé |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-18 | KALLAN ! | Écran actif | Laisser la télé 10 minutes sans y toucher | l'écran ne se met pas en veille |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-19 | KALLAN ! | Sons et animations | Écouter les sons, couper le son | sons audibles, réglage respecté |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-20 | KALLAN ! | Mode « Français uniquement » | Choisir « Français uniquement » et jouer | aucun texte tamoul affiché |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-21 | KALLAN ! | Mode bilingue | Choisir « Bilingue français / tamoul » et jouer | contenu dans les deux langues, menus en français |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-22 | KALLAN ! | Audio tamoul | Écouter un mot ou une question en tamoul sur Android et sur iPhone | audio audible ; sinon solution de secours visible |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-23 | KALLAN ! | Relecture du tamoul | Faire relire le contenu tamoul par un locuteur | erreurs notées ; aucune traduction n'est considérée validée avant cette relecture |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-24 | KALLAN ! | Rôles secrets | Distribuer les rôles | chaque joueur ne voit que son mot ; rien sur la télé |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-25 | KALLAN ! | Vote | Voter, avec une égalité | règle d'égalité appliquée, résultat annoncé |  |  | ⬜ non exécuté |  |  |  |
| R-KAL-26 | KALLAN ! | Joueur absent à son tour | Un joueur ne donne pas son indice | tour passé après 30 s |  |  | ⬜ non exécuté |  |  |  |

### Grille fonctionnelle : PETIT BAC

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| R-PBA-01 | PETIT BAC | Création de la salle | Ouvrir le jeu sur l'appareil relié à la télé et créer la partie | code et QR code affichés, lisibles depuis le canapé |  |  | ⬜ non exécuté |  |  |  |
| R-PBA-02 | PETIT BAC | Connexion Android | Scanner le QR code avec un téléphone Android (Chrome) | le joueur apparaît sur la télé en moins de 5 s |  |  | ⬜ non exécuté |  |  |  |
| R-PBA-03 | PETIT BAC | Connexion iPhone | Scanner le QR code avec un iPhone (Safari) | le joueur apparaît sur la télé en moins de 5 s |  |  | ⬜ non exécuté |  |  |  |
| R-PBA-04 | PETIT BAC | Connexion par code | Rejoindre en tapant le code, sans QR code | le joueur apparaît sur la télé |  |  | ⬜ non exécuté |  |  |  |
| R-PBA-05 | PETIT BAC | Connexion hors Wi-Fi | Un joueur rejoint en 4G / 5G pendant que la télé est en Wi-Fi | le joueur joue normalement |  |  | ⬜ non exécuté |  |  |  |
| R-PBA-06 | PETIT BAC | Salon ouvert | Faire arriver les joueurs un par un, puis lancer | aucun nombre de joueurs demandé, départ décidé par l'organisateur |  |  | ⬜ non exécuté |  |  |  |
| R-PBA-07 | PETIT BAC | Partie complète | Jouer une partie entière | la partie va jusqu'à l'écran de fin, scores justes |  |  | ⬜ non exécuté |  |  |  |
| R-PBA-08 | PETIT BAC | Grand groupe | Jouer à 10 joueurs ou plus sur les relais publics | pas de blocage ni de retard gênant |  |  | ⬜ non exécuté |  |  |  |
| R-PBA-09 | PETIT BAC | Veille du téléphone | Verrouiller un téléphone 30 s en pleine partie puis le rallumer | le joueur retrouve sa place et son score, sans rescanner |  |  | ⬜ non exécuté |  |  |  |
| R-PBA-10 | PETIT BAC | Changement d'application | Passer sur une autre application puis revenir au jeu | le joueur retrouve sa place |  |  | ⬜ non exécuté |  |  |  |
| R-PBA-11 | PETIT BAC | Quitter la partie | Un joueur touche « Quitter la partie » | annonce sur la télé, statut « a quitté », la partie continue |  |  | ⬜ non exécuté |  |  |  |
| R-PBA-12 | PETIT BAC | Arrivée tardive | Un joueur scanne le QR code après le début | accueil selon la règle du jeu, sans gêner la partie |  |  | ⬜ non exécuté |  |  |  |
| R-PBA-13 | PETIT BAC | Rechargement de la télé | Recharger la page de la télé en pleine partie | reprise de la partie, joueurs et scores conservés |  |  | ⬜ non exécuté |  |  |  |
| R-PBA-14 | PETIT BAC | HOME et Terminer | Utiliser « 🏠 HOME » puis « ⏹ Terminer la partie » | confirmation demandée, téléphones prévenus |  |  | ⬜ non exécuté |  |  |  |
| R-PBA-15 | PETIT BAC | Rejouer | Relancer une partie avec les mêmes joueurs | personne ne doit rescanner |  |  | ⬜ non exécuté |  |  |  |
| R-PBA-16 | PETIT BAC | Télé en paysage | Vérifier l'écran sur la télévision (HDMI ou partage d'écran) | tout est lisible à 3 m, rien n'est coupé |  |  | ⬜ non exécuté |  |  |  |
| R-PBA-17 | PETIT BAC | Télé depuis un téléphone | Diffuser l'écran principal depuis un téléphone, en portrait et en paysage | affichage adapté, rien n'est coupé |  |  | ⬜ non exécuté |  |  |  |
| R-PBA-18 | PETIT BAC | Écran actif | Laisser la télé 10 minutes sans y toucher | l'écran ne se met pas en veille |  |  | ⬜ non exécuté |  |  |  |
| R-PBA-19 | PETIT BAC | Sons et animations | Écouter les sons, couper le son | sons audibles, réglage respecté |  |  | ⬜ non exécuté |  |  |  |
| R-PBA-20 | PETIT BAC | STOP | Un joueur touche STOP | la manche s'arrête pour tous en même temps |  |  | ⬜ non exécuté |  |  |  |
| R-PBA-21 | PETIT BAC | Votes | Valider, refuser, discuter des réponses | points 10 / 5 / 0 justes |  |  | ⬜ non exécuté |  |  |  |
| R-PBA-22 | PETIT BAC | Égalité finale | Finir à égalité | l'animateur départage |  |  | ⬜ non exécuté |  |  |  |

### Grille fonctionnelle : KIRUKKAL !

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| R-KIR-01 | KIRUKKAL ! | Création de la salle | Ouvrir le jeu sur l'appareil relié à la télé et créer la partie | code et QR code affichés, lisibles depuis le canapé |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-02 | KIRUKKAL ! | Connexion Android | Scanner le QR code avec un téléphone Android (Chrome) | le joueur apparaît sur la télé en moins de 5 s |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-03 | KIRUKKAL ! | Connexion iPhone | Scanner le QR code avec un iPhone (Safari) | le joueur apparaît sur la télé en moins de 5 s |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-04 | KIRUKKAL ! | Connexion par code | Rejoindre en tapant le code, sans QR code | le joueur apparaît sur la télé |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-05 | KIRUKKAL ! | Connexion hors Wi-Fi | Un joueur rejoint en 4G / 5G pendant que la télé est en Wi-Fi | le joueur joue normalement |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-06 | KIRUKKAL ! | Salon ouvert | Faire arriver les joueurs un par un, puis lancer | aucun nombre de joueurs demandé, départ décidé par l'organisateur |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-07 | KIRUKKAL ! | Partie complète | Jouer une partie entière | la partie va jusqu'à l'écran de fin, scores justes |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-08 | KIRUKKAL ! | Grand groupe | Jouer à 10 joueurs ou plus sur les relais publics | pas de blocage ni de retard gênant |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-09 | KIRUKKAL ! | Veille du téléphone | Verrouiller un téléphone 30 s en pleine partie puis le rallumer | le joueur retrouve sa place et son score, sans rescanner |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-10 | KIRUKKAL ! | Changement d'application | Passer sur une autre application puis revenir au jeu | le joueur retrouve sa place |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-11 | KIRUKKAL ! | Quitter la partie | Un joueur touche « Quitter la partie » | annonce sur la télé, statut « a quitté », la partie continue |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-12 | KIRUKKAL ! | Arrivée tardive | Un joueur scanne le QR code après le début | accueil selon la règle du jeu, sans gêner la partie |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-13 | KIRUKKAL ! | Rechargement de la télé | Recharger la page de la télé en pleine partie | reprise de la partie, joueurs et scores conservés |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-14 | KIRUKKAL ! | HOME et Terminer | Utiliser « 🏠 HOME » puis « ⏹ Terminer la partie » | confirmation demandée, téléphones prévenus |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-15 | KIRUKKAL ! | Rejouer | Relancer une partie avec les mêmes joueurs | personne ne doit rescanner |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-16 | KIRUKKAL ! | Télé en paysage | Vérifier l'écran sur la télévision (HDMI ou partage d'écran) | tout est lisible à 3 m, rien n'est coupé |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-17 | KIRUKKAL ! | Télé depuis un téléphone | Diffuser l'écran principal depuis un téléphone, en portrait et en paysage | affichage adapté, rien n'est coupé |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-18 | KIRUKKAL ! | Écran actif | Laisser la télé 10 minutes sans y toucher | l'écran ne se met pas en veille |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-19 | KIRUKKAL ! | Sons et animations | Écouter les sons, couper le son | sons audibles, réglage respecté |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-20 | KIRUKKAL ! | Mode « Français uniquement » | Choisir « Français uniquement » et jouer | aucun texte tamoul affiché |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-21 | KIRUKKAL ! | Mode bilingue | Choisir « Bilingue français / tamoul » et jouer | contenu dans les deux langues, menus en français |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-22 | KIRUKKAL ! | Audio tamoul | Écouter un mot ou une question en tamoul sur Android et sur iPhone | audio audible ; sinon solution de secours visible |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-23 | KIRUKKAL ! | Relecture du tamoul | Faire relire le contenu tamoul par un locuteur | erreurs notées ; aucune traduction n'est considérée validée avant cette relecture |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-24 | KIRUKKAL ! | Dessin en direct | Dessiner sur un téléphone | le dessin apparaît sur la télé sans retard gênant ni trait manquant |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-25 | KIRUKKAL ! | Mot secret | Regarder la télé pendant le dessin | le mot n'est visible que du dessinateur |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-26 | KIRUKKAL ! | Niveaux | Jouer en « Progression » | les mots deviennent plus difficiles |  |  | ⬜ non exécuté |  |  |  |
| R-KIR-27 | KIRUKKAL ! | Dessinateur absent | Le dessinateur verrouille son téléphone | tour passé après 30 s, sans points |  |  | ⬜ non exécuté |  |  |  |

### Grille fonctionnelle : BIBLE FAMILY GAMES

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| R-BFG-01 | BIBLE FAMILY GAMES | Création de la salle | Ouvrir le jeu sur l'appareil relié à la télé et créer la partie | code et QR code affichés, lisibles depuis le canapé |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-02 | BIBLE FAMILY GAMES | Connexion Android | Scanner le QR code avec un téléphone Android (Chrome) | le joueur apparaît sur la télé en moins de 5 s |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-03 | BIBLE FAMILY GAMES | Connexion iPhone | Scanner le QR code avec un iPhone (Safari) | le joueur apparaît sur la télé en moins de 5 s |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-04 | BIBLE FAMILY GAMES | Connexion par code | Rejoindre en tapant le code, sans QR code | le joueur apparaît sur la télé |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-05 | BIBLE FAMILY GAMES | Connexion hors Wi-Fi | Un joueur rejoint en 4G / 5G pendant que la télé est en Wi-Fi | le joueur joue normalement |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-06 | BIBLE FAMILY GAMES | Salon ouvert | Faire arriver les joueurs un par un, puis lancer | aucun nombre de joueurs demandé, départ décidé par l'organisateur |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-07 | BIBLE FAMILY GAMES | Partie complète | Jouer une partie entière | la partie va jusqu'à l'écran de fin, scores justes |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-08 | BIBLE FAMILY GAMES | Grand groupe | Jouer à 10 joueurs ou plus sur les relais publics | pas de blocage ni de retard gênant |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-09 | BIBLE FAMILY GAMES | Veille du téléphone | Verrouiller un téléphone 30 s en pleine partie puis le rallumer | le joueur retrouve sa place et son score, sans rescanner |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-10 | BIBLE FAMILY GAMES | Changement d'application | Passer sur une autre application puis revenir au jeu | le joueur retrouve sa place |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-11 | BIBLE FAMILY GAMES | Quitter la partie | Un joueur touche « Quitter la partie » | annonce sur la télé, statut « a quitté », la partie continue |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-12 | BIBLE FAMILY GAMES | Arrivée tardive | Un joueur scanne le QR code après le début | accueil selon la règle du jeu, sans gêner la partie |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-13 | BIBLE FAMILY GAMES | Rechargement de la télé | Recharger la page de la télé en pleine partie | reprise de la partie, joueurs et scores conservés |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-14 | BIBLE FAMILY GAMES | HOME et Terminer | Utiliser « 🏠 HOME » puis « ⏹ Terminer la partie » | confirmation demandée, téléphones prévenus |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-15 | BIBLE FAMILY GAMES | Rejouer | Relancer une partie avec les mêmes joueurs | personne ne doit rescanner |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-16 | BIBLE FAMILY GAMES | Télé en paysage | Vérifier l'écran sur la télévision (HDMI ou partage d'écran) | tout est lisible à 3 m, rien n'est coupé |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-17 | BIBLE FAMILY GAMES | Télé depuis un téléphone | Diffuser l'écran principal depuis un téléphone, en portrait et en paysage | affichage adapté, rien n'est coupé |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-18 | BIBLE FAMILY GAMES | Écran actif | Laisser la télé 10 minutes sans y toucher | l'écran ne se met pas en veille |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-19 | BIBLE FAMILY GAMES | Sons et animations | Écouter les sons, couper le son | sons audibles, réglage respecté |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-20 | BIBLE FAMILY GAMES | Mode « Français uniquement » | Choisir « Français uniquement » et jouer | aucun texte tamoul affiché |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-21 | BIBLE FAMILY GAMES | Mode bilingue | Choisir « Bilingue français / tamoul » et jouer | contenu dans les deux langues, menus en français |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-22 | BIBLE FAMILY GAMES | Audio tamoul | Écouter un mot ou une question en tamoul sur Android et sur iPhone | audio audible ; sinon solution de secours visible |  |  | ⬜ non exécuté |  |  |  |
| R-BFG-23 | BIBLE FAMILY GAMES | Relecture du tamoul | Faire relire le contenu tamoul par un locuteur | erreurs notées ; aucune traduction n'est considérée validée avant cette relecture |  |  | ⬜ non exécuté |  |  |  |

### Grilles des 8 jeux de Bible Family Games

#### Bible Quiz

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| R-BIB1-01 | Bible : Bible Quiz | Lancement | Choisir le jeu, la langue, les réglages, lancer | la partie démarre sur la télé et sur tous les téléphones |  |  | ⬜ non exécuté |  |  |  |
| R-BIB1-02 | Bible : Bible Quiz | Partie complète | Jouer jusqu'au podium | scores justes, podium affiché |  |  | ⬜ non exécuté |  |  |  |
| R-BIB1-03 | Bible : Bible Quiz | Réponses simultanées | Tous les joueurs répondent en même temps | chaque réponse est comptée une seule fois |  |  | ⬜ non exécuté |  |  |  |
| R-BIB1-04 | Bible : Bible Quiz | Réponse tardive | Répondre après la fin du chrono | réponse refusée, pas de point |  |  | ⬜ non exécuté |  |  |  |
| R-BIB1-05 | Bible : Bible Quiz | Mode bilingue | Rejouer en « Bilingue français / tamoul » | contenu dans les deux langues, écoute disponible |  |  | ⬜ non exécuté |  |  |  |
| R-BIB1-06 | Bible : Bible Quiz | Reconnexion | Verrouiller un téléphone 30 s en pleine manche | le joueur retrouve sa place et son score |  |  | ⬜ non exécuté |  |  |  |
| R-BIB1-07 | Bible : Bible Quiz | Contenu | Relire les questions et les réponses affichées | pas d'erreur de fond ; références bibliques exactes |  |  | ⬜ non exécuté |  |  |  |

#### Bible Emoji

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| R-BIB2-01 | Bible : Bible Emoji | Lancement | Choisir le jeu, la langue, les réglages, lancer | la partie démarre sur la télé et sur tous les téléphones |  |  | ⬜ non exécuté |  |  |  |
| R-BIB2-02 | Bible : Bible Emoji | Partie complète | Jouer jusqu'au podium | scores justes, podium affiché |  |  | ⬜ non exécuté |  |  |  |
| R-BIB2-03 | Bible : Bible Emoji | Réponses simultanées | Tous les joueurs répondent en même temps | chaque réponse est comptée une seule fois |  |  | ⬜ non exécuté |  |  |  |
| R-BIB2-04 | Bible : Bible Emoji | Réponse tardive | Répondre après la fin du chrono | réponse refusée, pas de point |  |  | ⬜ non exécuté |  |  |  |
| R-BIB2-05 | Bible : Bible Emoji | Mode bilingue | Rejouer en « Bilingue français / tamoul » | contenu dans les deux langues, écoute disponible |  |  | ⬜ non exécuté |  |  |  |
| R-BIB2-06 | Bible : Bible Emoji | Reconnexion | Verrouiller un téléphone 30 s en pleine manche | le joueur retrouve sa place et son score |  |  | ⬜ non exécuté |  |  |  |
| R-BIB2-07 | Bible : Bible Emoji | Contenu | Relire les questions et les réponses affichées | pas d'erreur de fond ; références bibliques exactes |  |  | ⬜ non exécuté |  |  |  |

#### Qui suis-je ?

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| R-BIB3-01 | Bible : Qui suis-je ? | Lancement | Choisir le jeu, la langue, les réglages, lancer | la partie démarre sur la télé et sur tous les téléphones |  |  | ⬜ non exécuté |  |  |  |
| R-BIB3-02 | Bible : Qui suis-je ? | Partie complète | Jouer jusqu'au podium | scores justes, podium affiché |  |  | ⬜ non exécuté |  |  |  |
| R-BIB3-03 | Bible : Qui suis-je ? | Réponses simultanées | Tous les joueurs répondent en même temps | chaque réponse est comptée une seule fois |  |  | ⬜ non exécuté |  |  |  |
| R-BIB3-04 | Bible : Qui suis-je ? | Réponse tardive | Répondre après la fin du chrono | réponse refusée, pas de point |  |  | ⬜ non exécuté |  |  |  |
| R-BIB3-05 | Bible : Qui suis-je ? | Mode bilingue | Rejouer en « Bilingue français / tamoul » | contenu dans les deux langues, écoute disponible |  |  | ⬜ non exécuté |  |  |  |
| R-BIB3-06 | Bible : Qui suis-je ? | Reconnexion | Verrouiller un téléphone 30 s en pleine manche | le joueur retrouve sa place et son score |  |  | ⬜ non exécuté |  |  |  |
| R-BIB3-07 | Bible : Qui suis-je ? | Contenu | Relire les questions et les réponses affichées | pas d'erreur de fond ; références bibliques exactes |  |  | ⬜ non exécuté |  |  |  |

#### Mime biblique

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| R-BIB4-01 | Bible : Mime biblique | Lancement | Choisir le jeu, la langue, les réglages, lancer | la partie démarre sur la télé et sur tous les téléphones |  |  | ⬜ non exécuté |  |  |  |
| R-BIB4-02 | Bible : Mime biblique | Partie complète | Jouer jusqu'au podium | scores justes, podium affiché |  |  | ⬜ non exécuté |  |  |  |
| R-BIB4-03 | Bible : Mime biblique | Réponses simultanées | Tous les joueurs répondent en même temps | chaque réponse est comptée une seule fois |  |  | ⬜ non exécuté |  |  |  |
| R-BIB4-04 | Bible : Mime biblique | Réponse tardive | Répondre après la fin du chrono | réponse refusée, pas de point |  |  | ⬜ non exécuté |  |  |  |
| R-BIB4-05 | Bible : Mime biblique | Mode bilingue | Rejouer en « Bilingue français / tamoul » | contenu dans les deux langues, écoute disponible |  |  | ⬜ non exécuté |  |  |  |
| R-BIB4-06 | Bible : Mime biblique | Reconnexion | Verrouiller un téléphone 30 s en pleine manche | le joueur retrouve sa place et son score |  |  | ⬜ non exécuté |  |  |  |
| R-BIB4-07 | Bible : Mime biblique | Contenu | Relire les questions et les réponses affichées | pas d'erreur de fond ; références bibliques exactes |  |  | ⬜ non exécuté |  |  |  |

#### Bible Mystère

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| R-BIB5-01 | Bible : Bible Mystère | Lancement | Choisir le jeu, la langue, les réglages, lancer | la partie démarre sur la télé et sur tous les téléphones |  |  | ⬜ non exécuté |  |  |  |
| R-BIB5-02 | Bible : Bible Mystère | Partie complète | Jouer jusqu'au podium | scores justes, podium affiché |  |  | ⬜ non exécuté |  |  |  |
| R-BIB5-03 | Bible : Bible Mystère | Réponses simultanées | Tous les joueurs répondent en même temps | chaque réponse est comptée une seule fois |  |  | ⬜ non exécuté |  |  |  |
| R-BIB5-04 | Bible : Bible Mystère | Réponse tardive | Répondre après la fin du chrono | réponse refusée, pas de point |  |  | ⬜ non exécuté |  |  |  |
| R-BIB5-05 | Bible : Bible Mystère | Mode bilingue | Rejouer en « Bilingue français / tamoul » | contenu dans les deux langues, écoute disponible |  |  | ⬜ non exécuté |  |  |  |
| R-BIB5-06 | Bible : Bible Mystère | Reconnexion | Verrouiller un téléphone 30 s en pleine manche | le joueur retrouve sa place et son score |  |  | ⬜ non exécuté |  |  |  |
| R-BIB5-07 | Bible : Bible Mystère | Contenu | Relire les questions et les réponses affichées | pas d'erreur de fond ; références bibliques exactes |  |  | ⬜ non exécuté |  |  |  |

#### Verset mélangé

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| R-BIB6-01 | Bible : Verset mélangé | Lancement | Choisir le jeu, la langue, les réglages, lancer | la partie démarre sur la télé et sur tous les téléphones |  |  | ⬜ non exécuté |  |  |  |
| R-BIB6-02 | Bible : Verset mélangé | Partie complète | Jouer jusqu'au podium | scores justes, podium affiché |  |  | ⬜ non exécuté |  |  |  |
| R-BIB6-03 | Bible : Verset mélangé | Réponses simultanées | Tous les joueurs répondent en même temps | chaque réponse est comptée une seule fois |  |  | ⬜ non exécuté |  |  |  |
| R-BIB6-04 | Bible : Verset mélangé | Réponse tardive | Répondre après la fin du chrono | réponse refusée, pas de point |  |  | ⬜ non exécuté |  |  |  |
| R-BIB6-05 | Bible : Verset mélangé | Mode bilingue | Rejouer en « Bilingue français / tamoul » | contenu dans les deux langues, écoute disponible |  |  | ⬜ non exécuté |  |  |  |
| R-BIB6-06 | Bible : Verset mélangé | Reconnexion | Verrouiller un téléphone 30 s en pleine manche | le joueur retrouve sa place et son score |  |  | ⬜ non exécuté |  |  |  |
| R-BIB6-07 | Bible : Verset mélangé | Contenu | Relire les questions et les réponses affichées | pas d'erreur de fond ; références bibliques exactes |  |  | ⬜ non exécuté |  |  |  |

#### Vrai ou Faux

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| R-BIB7-01 | Bible : Vrai ou Faux | Lancement | Choisir le jeu, la langue, les réglages, lancer | la partie démarre sur la télé et sur tous les téléphones |  |  | ⬜ non exécuté |  |  |  |
| R-BIB7-02 | Bible : Vrai ou Faux | Partie complète | Jouer jusqu'au podium | scores justes, podium affiché |  |  | ⬜ non exécuté |  |  |  |
| R-BIB7-03 | Bible : Vrai ou Faux | Réponses simultanées | Tous les joueurs répondent en même temps | chaque réponse est comptée une seule fois |  |  | ⬜ non exécuté |  |  |  |
| R-BIB7-04 | Bible : Vrai ou Faux | Réponse tardive | Répondre après la fin du chrono | réponse refusée, pas de point |  |  | ⬜ non exécuté |  |  |  |
| R-BIB7-05 | Bible : Vrai ou Faux | Mode bilingue | Rejouer en « Bilingue français / tamoul » | contenu dans les deux langues, écoute disponible |  |  | ⬜ non exécuté |  |  |  |
| R-BIB7-06 | Bible : Vrai ou Faux | Reconnexion | Verrouiller un téléphone 30 s en pleine manche | le joueur retrouve sa place et son score |  |  | ⬜ non exécuté |  |  |  |
| R-BIB7-07 | Bible : Vrai ou Faux | Contenu | Relire les questions et les réponses affichées | pas d'erreur de fond ; références bibliques exactes |  |  | ⬜ non exécuté |  |  |  |

#### Escape Game

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| R-BIB8-01 | Bible : Escape Game | Lancement | Choisir le jeu, la langue, les réglages, lancer | la partie démarre sur la télé et sur tous les téléphones |  |  | ⬜ non exécuté |  |  |  |
| R-BIB8-02 | Bible : Escape Game | Partie complète | Jouer jusqu'au podium | scores justes, podium affiché |  |  | ⬜ non exécuté |  |  |  |
| R-BIB8-03 | Bible : Escape Game | Réponses simultanées | Tous les joueurs répondent en même temps | chaque réponse est comptée une seule fois |  |  | ⬜ non exécuté |  |  |  |
| R-BIB8-04 | Bible : Escape Game | Réponse tardive | Répondre après la fin du chrono | réponse refusée, pas de point |  |  | ⬜ non exécuté |  |  |  |
| R-BIB8-05 | Bible : Escape Game | Mode bilingue | Rejouer en « Bilingue français / tamoul » | contenu dans les deux langues, écoute disponible |  |  | ⬜ non exécuté |  |  |  |
| R-BIB8-06 | Bible : Escape Game | Reconnexion | Verrouiller un téléphone 30 s en pleine manche | le joueur retrouve sa place et son score |  |  | ⬜ non exécuté |  |  |  |
| R-BIB8-07 | Bible : Escape Game | Contenu | Relire les questions et les réponses affichées | pas d'erreur de fond ; références bibliques exactes |  |  | ⬜ non exécuté |  |  |  |

### Checklist de la soirée multijeux

Une case n'est cochée que si la ligne a été jouée en vrai.

- [ ] **R-SOI-01** Création : Créer une soirée, afficher le QR code. Attendu : code à 5 lettres et QR code lisibles.
- [ ] **R-SOI-02** Arrivée des joueurs : Faire rejoindre Android et iPhone, un par un. Attendu : tous apparaissent, aucun nombre de joueurs demandé.
- [ ] **R-SOI-03** Programme : Ajouter 3 jeux, changer l'ordre, en retirer un. Attendu : programme mis à jour sur la télé et les téléphones.
- [ ] **R-SOI-04** Langue : Choisir français ou bilingue. Attendu : réglage appliqué aux jeux bilingues ; Chut ! et Petit Bac restent en français.
- [ ] **R-SOI-05** Premier jeu : Lancer la soirée. Attendu : tous les téléphones arrivent dans le jeu sans rescanner, avec leur prénom.
- [ ] **R-SOI-06** Fin d'un jeu : Terminer le premier jeu. Attendu : retour au classement, points de soirée justes.
- [ ] **R-SOI-07** Jeu suivant : Passer au jeu suivant. Attendu : tous les téléphones suivent.
- [ ] **R-SOI-08** Pause et reprise : Mettre en pause entre deux jeux, reprendre. Attendu : téléphones prévenus, reprise au bon jeu.
- [ ] **R-SOI-09** Arrivée tardive : Un joueur rejoint entre deux jeux. Attendu : il entre dans le classement avec 0 point.
- [ ] **R-SOI-10** Départ : Un joueur quitte la soirée. Attendu : ses points restent au classement, marqué « a quitté ».
- [ ] **R-SOI-11** Rechargement de la télé : Recharger la télé pendant un jeu. Attendu : le jeu reprend, la soirée continue.
- [ ] **R-SOI-12** Coupure réseau : Couper le Wi-Fi de la télé 30 s. Attendu : reprise sans perte de points.
- [ ] **R-SOI-13** Récupération : Rouvrir la soirée sur un autre appareil avec « 🛟 Récupérer ». Attendu : classement retrouvé depuis un téléphone.
- [ ] **R-SOI-14** Équipes : Jouer en équipes. Attendu : classement des équipes juste (moyenne des joueurs).
- [ ] **R-SOI-15** Podium final : Terminer la soirée. Attendu : podium, égalités signalées, pas de point compté deux fois.
- [ ] **R-SOI-16** Soirée interne Bible : Lancer la « soirée familiale » de Bible Family Games, hors soirée multijeux. Attendu : fonctionne comme avant.

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| R-SOI-01 | SOIRÉE | Création | Créer une soirée, afficher le QR code | code à 5 lettres et QR code lisibles |  |  | ⬜ non exécuté |  |  |  |
| R-SOI-02 | SOIRÉE | Arrivée des joueurs | Faire rejoindre Android et iPhone, un par un | tous apparaissent, aucun nombre de joueurs demandé |  |  | ⬜ non exécuté |  |  |  |
| R-SOI-03 | SOIRÉE | Programme | Ajouter 3 jeux, changer l'ordre, en retirer un | programme mis à jour sur la télé et les téléphones |  |  | ⬜ non exécuté |  |  |  |
| R-SOI-04 | SOIRÉE | Langue | Choisir français ou bilingue | réglage appliqué aux jeux bilingues ; Chut ! et Petit Bac restent en français |  |  | ⬜ non exécuté |  |  |  |
| R-SOI-05 | SOIRÉE | Premier jeu | Lancer la soirée | tous les téléphones arrivent dans le jeu sans rescanner, avec leur prénom |  |  | ⬜ non exécuté |  |  |  |
| R-SOI-06 | SOIRÉE | Fin d'un jeu | Terminer le premier jeu | retour au classement, points de soirée justes |  |  | ⬜ non exécuté |  |  |  |
| R-SOI-07 | SOIRÉE | Jeu suivant | Passer au jeu suivant | tous les téléphones suivent |  |  | ⬜ non exécuté |  |  |  |
| R-SOI-08 | SOIRÉE | Pause et reprise | Mettre en pause entre deux jeux, reprendre | téléphones prévenus, reprise au bon jeu |  |  | ⬜ non exécuté |  |  |  |
| R-SOI-09 | SOIRÉE | Arrivée tardive | Un joueur rejoint entre deux jeux | il entre dans le classement avec 0 point |  |  | ⬜ non exécuté |  |  |  |
| R-SOI-10 | SOIRÉE | Départ | Un joueur quitte la soirée | ses points restent au classement, marqué « a quitté » |  |  | ⬜ non exécuté |  |  |  |
| R-SOI-11 | SOIRÉE | Rechargement de la télé | Recharger la télé pendant un jeu | le jeu reprend, la soirée continue |  |  | ⬜ non exécuté |  |  |  |
| R-SOI-12 | SOIRÉE | Coupure réseau | Couper le Wi-Fi de la télé 30 s | reprise sans perte de points |  |  | ⬜ non exécuté |  |  |  |
| R-SOI-13 | SOIRÉE | Récupération | Rouvrir la soirée sur un autre appareil avec « 🛟 Récupérer » | classement retrouvé depuis un téléphone |  |  | ⬜ non exécuté |  |  |  |
| R-SOI-14 | SOIRÉE | Équipes | Jouer en équipes | classement des équipes juste (moyenne des joueurs) |  |  | ⬜ non exécuté |  |  |  |
| R-SOI-15 | SOIRÉE | Podium final | Terminer la soirée | podium, égalités signalées, pas de point compté deux fois |  |  | ⬜ non exécuté |  |  |  |
| R-SOI-16 | SOIRÉE | Soirée interne Bible | Lancer la « soirée familiale » de Bible Family Games, hors soirée multijeux | fonctionne comme avant |  |  | ⬜ non exécuté |  |  |  |

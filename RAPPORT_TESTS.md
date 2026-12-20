# Rapport de tests

Généré par `tests/report.js` à partir des résultats enregistrés dans `tests/results/`. Dernière exécution prise en compte : 2026-12-20 00:07 UTC.

## À lire d'abord

- **Tous les tests de ce rapport sont des simulations automatisées** : une seule machine (4 cœurs), des navigateurs Chromium sans écran pilotés par Playwright, chaque « téléphone » étant un navigateur séparé avec son propre stockage, reliés par deux relais MQTT locaux (aedes).
- **Aucun test réel n'a été fait** : ni vrais téléphones, ni vraie télévision, ni Wi-Fi, ni relais publics HiveMQ / EMQX. L'environnement de travail ne peut pas les joindre. La grille `GRILLE_RECETTE.md` liste ce qu'il reste à jouer en vrai.
- Un test « réussi » veut dire : le scénario a été réellement exécuté dans la simulation et le résultat obtenu correspond à l'attendu. Un test qui n'a pas tourné est marqué « non exécuté ».
- Pour rejouer : `cd tests && npm install && npm test` (voir `tests/README.md`).

## Synthèse

| Suite | Commande | Résultat |
|---|---|---|
| Calculs de la soirée (tests unitaires) | `node unit.test.js` | 22 réussis, 0 échoués, 0 non applicables, 0 non exécutés |
| Chiffrement de bout en bout : brique canal.js (Node) | `node canal.test.js` | 41 réussis, 0 échoués, 0 non applicables, 0 non exécutés |
| Charge : 2, 5, 10, 20, 30 joueurs et 31e joueur | `node charge.test.js` | 29 réussis, 0 échoués, 1 non applicables, 0 non exécutés |
| Soirée multijeux de bout en bout | `node soiree.test.js` | 22 réussis, 0 échoués, 0 non applicables, 0 non exécutés |
| Résistance : coupures, rechargements, doublons, pannes de relais | `node resistance.test.js` | 51 réussis, 0 échoués, 0 non applicables, 0 non exécutés |
| Sécurité et cohérence : messages forgés, secrets | `node securite.test.js` | 20 réussis, 0 échoués, 0 non applicables, 0 non exécutés |
| Intrusion : écoute du relais, usurpation, rejeu (chiffrement) | `node intrusion.test.js` | 35 réussis, 0 échoués, 0 non applicables, 0 non exécutés |
| Code d'accès et page de bienvenue | `node acces.test.js` | 16 réussis, 0 échoués, 0 non applicables, 0 non exécutés |
| Organisateur seul aux commandes : co-animateur, « Passer » (Chut !, Petit Bac) | `node organisateur.test.js` | 9 réussis, 0 échoués, 0 non applicables, 0 non exécutés |
| Page 2 : téléphones (QR, buzzers, mot secret, vidéo), modes de jeu, musique | `node famille-telephones.test.js` | 17 réussis, 0 échoués, 0 non applicables, 0 non exécutés |
| Correctifs du 19/12 : fermetures du salon, vote Kallan, trafic Kallan, dessins Kirukkal, Duel, écran allumé | `node correctifs.test.js` | 12 réussis, 0 échoués, 0 non applicables, 0 non exécutés |
| Multi-écrans : télé, téléphones, tablette | `node ecrans.test.js` | 126 réussis, 0 échoués, 0 non applicables, 1 non exécutés |
| Endurance : parties enchaînées | `node endurance.test.js` | 7 réussis, 0 échoués, 0 non applicables, 0 non exécutés |
| Règles des jeux, présence, tests propres à Kirukkal et à Bible (16 scripts) | `node run.js regles kirukkal-niveaux bible bible-quiz` | 790 vérifications réussies, 0 échouées |

Total des tests identifiés : **407 réussis, 0 échoués, 1 non applicables, 1 non exécutés** (409 tests), plus 790 vérifications de règles.

### Par jeu

| Jeu | Réussis | Échoués | Non applicables | Non exécutés |
|---|---|---|---|---|
| KIRUKKAL ! | 50 | 0 | 0 | 0 |
| KALLAN ! | 51 | 0 | 1 | 0 |
| TOUS | 3 | 0 | 0 | 1 |
| CHUT ! | 51 | 0 | 0 | 0 |
| PETIT BAC | 51 | 0 | 0 | 0 |
| BIBLE FAMILY GAMES | 47 | 0 | 0 | 0 |
| SOIRÉE | 76 | 0 | 0 | 0 |
| ACCÈS | 16 | 0 | 0 | 0 |
| ACCUEIL | 4 | 0 | 0 | 0 |
| TOUS (canal.js) | 41 | 0 | 0 | 0 |
| Page 2 | 8 | 0 | 0 | 0 |
| Logo Mystère | 3 | 0 | 0 | 0 |
| Le Grand Quiz | 1 | 0 | 0 | 0 |
| Œil de Lynx | 1 | 0 | 0 | 0 |
| Devine-moi ! | 4 | 0 | 0 | 0 |

### Tests en échec

Aucun test en échec dans la dernière exécution.

### Tests réussis après un premier échec

- **CHU-RES-06** : premier essai échoué (partie non terminée : playing), puis réussi. Robot de test corrigé (il voulait faire jouer un téléphone fermé) ; aucun changement dans le jeu. 18/12 (chiffrement) : échec aléatoire, une chance sur trois selon la donne : les cartes des 2 joueurs absents (navigateurs fermés par CHU-RES-04) bloquaient le niveau. Le robot les retire maintenant comme le ferait l'organisateur (bouton « Retirer » après 2 minutes d'absence, horloge avancée par le test). Aucun changement dans le jeu.
- **CHU-RES-07** : premier essai échoué (page.click: Timeout 30000ms exceeded.), puis réussi. Conséquence de l'échec de CHU-RES-06 dans la même salle ; rejoué avec succès.
- **CHU-RES-08** : premier essai échoué (délai dépassé (30 s) : salon prêt), puis réussi. Conséquence de l'échec de CHU-RES-06 dans la même salle ; rejoué avec succès.
- **PBA-RES-03** : premier essai échoué (délai dépassé (45 s) : reconnexion automatique), puis réussi. Vrai défaut du chiffrement (lot 1, 18/12) : après une coupure de réseau, la télé envoyait « qui es-tu ? » sur l'ancienne liaison chiffrée et le téléphone ne se réinscrivait pas. Corrigé (canal.js prévient le jeu de chaque nouvelle liaison) ; rejoué avec succès.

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

Le 18/12/2026, après le chiffrement, le code d'accès et le lot « organisateur seul », l'endurance a été relancée **10 minutes seulement** (`MIN=10`) : 27 parties, 12 incidents, aucun échec, mémoire stable (journal : `tests/results/endurance-journal-18-12.txt`). Les lignes `*-END-*` du tableau sont celles de cette relance courte ; les 2 heures n'ont pas été refaites sur la nouvelle version.

Ce que ce test ne dit pas : il ne mesure ni la tenue des relais publics pendant 2 heures, ni la batterie, ni la mise en veille de vrais téléphones. Ce n'est pas une soirée réelle de 2 heures.

### Temps de connexion (simulation)

30 téléphones connectés en 7 s (Petit Bac) à 32 s (Kirukkal !) sur une machine saturée par 30 navigateurs. Ces durées mesurent surtout la machine de test, pas le réseau.

### Tests et contenus fusionnés en cours de route

Les contenus de Kirukkal (PR 12) et de Bible Family Games (PR 13) ont été fusionnés pendant la campagne. Après ces fusions ont été rejoués : la soirée de bout en bout, la charge de Kirukkal et de Bible à 5, 10 et 20 joueurs, la résistance de ces deux jeux, la sécurité, les écrans, les règles, ainsi que les tests propres à ces deux jeux (28 et 428 vérifications, contrôles automatiques des contenus). Les tests à 30 joueurs de Kirukkal et de Bible, le 31e joueur et l'endurance ont tourné avant la fusion des contenus bibliques et n'ont pas été rejoués après.

## Sécurisation du 18/12/2026 (lot 1 : chiffrement de bout en bout)

Branche `audit-corrections-securisation`, partie du commit `6bcda3f` (point de restauration). Tout ce qui suit est **simulation** (Chromium + relais MQTT locaux), comme le reste de ce rapport.

- **Référence avant modification** (`6bcda3f`, même campagne) : 277 réussis, 0 échec ; 788 vérifications de règles.
- **Nouvelles suites** : `canal` (brique de chiffrement seule : poignée de main, ordre, rejeux, faux messages, fausse télé, copies identiques) et `intrusion` (attaques SEC-1 à SEC-4 de l'audit rejouées contre les 5 jeux : elles échouent toutes).
- **Vrai défaut trouvé et corrigé** : `PBA-RES-03` (Petit Bac, téléphone coupé 25 s) : après la coupure, la télé répondait sur l'ancienne session chiffrée du téléphone, qui ne se réinscrivait jamais. Corrigé dans `canal.js` (option `ouverture`, utilisée par les 5 jeux).
- **Défaut de la brique corrigé avant livraison** : un téléphone refusé (identité usurpée) relançait sa connexion en boucle (environ 2 000 refus en 10 s, vu par `KIR-INT-03`). Corrigé ; tests `CAN-20` et `CAN-21` ajoutés.
- **Vrai défaut trouvé et corrigé** : `SOI-17` (soirée, la télé perd toute sa mémoire puis rouvre la soirée) : un téléphone qui avait reçu la clé de salle en tapant le code (et non par le QR code) ne redemandait jamais la nouvelle clé de la télé remplacée ; il restait déconnecté. Reproduit seul (8 téléphones, 1 sur 8 bloqué), corrigé dans `canal.js`, test `CAN-36` ajouté. La soirée garde aussi sa liaison ouverte pendant la récupération ; délai accordé 60 s (les téléphones constatent d'abord 12 s de silence), durée mesurée affichée. Deuxième cause trouvée ensuite : un téléphone qui revenait d'un jeu au moment exact où la télé était effacée restait bloqué au milieu de la poignée de main avec l'ancienne télé (étape « c ») ; il recommence maintenant après 4 relances (tests `CAN-38` à `CAN-40`, qui échouent avec la version précédente). Soirée rejouée seule ensuite : 22/22.
- **Échec venant du test** : `CHU-RES-06` échouait au hasard (1 fois sur 3) avant toute modification : les joueurs absents qui gardent les plus hautes cartes bloquent le niveau. Le robot les retire maintenant comme le ferait l'organisateur. Aucune règle de Chut ! modifiée.
- **Échec non reproduit** : `KIR-N01` (niveaux de Kirukkal, mode `?local` sans chiffrement) a échoué une fois pendant la campagne, au moment où les copies de `canal.js` étaient remplacées ; relancée seule : 28/28.

### Trafic avec le chiffrement (simulation, un relais, une partie courte, 30 joueurs)

| Jeu | Avant (`6bcda3f`) | Après (lot 1) |
|---|---|---|
| Chut ! | 6 390 messages, 13,9 Mo | 5 810 messages, 16,9 Mo |
| Petit Bac | 1 809 messages, 3,3 Mo | 1 988 messages, 4,5 Mo |
| Kirukkal ! | 6 751 messages, 12,3 Mo | 6 332 messages, 15,1 Mo |
| Bible Quiz | 12 223 messages, 46,9 Mo | 13 136 messages, 68,9 Mo |
| Kallan ! | (292 Mo à l'audit du 17/12) | 47 565 messages, 303 Mo |

Lecture : le nombre de messages ne change presque pas ; le volume augmente de 20 à 45 % (texte chiffré encodé en base64, numéros et signatures). Le problème de volume de Kallan ! à 20-30 joueurs (déjà signalé) reste entier : il est traité dans un lot à part.

## Sécurisation du 18/12/2026 (lots 2 et 3)

- **Lot 2, code d'accès et page de bienvenue** : nouvelle suite `acces` (COD-01 à COD-16). Le vrai code n'est jamais utilisé par les tests : un `acces/config.js` de test (code connu, même algorithme) est servi à sa place. Les autres suites ouvrent une session de code avant d'ouvrir `jeux/` ou `famille/`. Chut ! est maintenant dans `chut/` : les pilotes de test utilisent cette adresse et `COD-10` vérifie le renvoi des anciennes adresses.
- **Lot 3, organisateur seul aux commandes** (changement de règle validé par Jackson) : nouvelle suite `organisateur` (ORG-CHU-01 à 05, ORG-PBA-01 à 04). Les commandes refusées sont envoyées par un vrai téléphone de la salle (avec sa vraie clé), comme le ferait une page modifiée : la télé les ignore. Le délai de 45 s de « Passer » est simulé en avançant l'horloge de la télé. Les tests de règles de Chut ! lancent maintenant la partie depuis la télé ou depuis un co-animateur désigné.
- **Échec venant du test** : `midgame.js` (règles, « le joueur retrouve sa partie sans ressaisie ») cherchait le mot « rejoindre » sans tenir compte des majuscules ; il échouait quand la question biblique tirée au sort contenait ce mot. Test corrigé, rejoué : 10/10. Le jeu n'a pas changé.
- **Tests adaptés au code d'accès** (aucun jeu modifié) : dans les tests des 8 jeux bibliques, l'écran de l'organisateur a maintenant une session de code (comme en vrai : il vient de `jeux/`), les téléphones restent des invités sans code ; le bouton HOME de la télé ramène donc à `jeux/` (428/428). Dans les tests de la Page 2, le menu compte maintenant 3 liens (Page 1, Page 2, « 🏠 Accueil »).
- **Page 2** (`famille/tests/run.js`, simulation) : 64 réussis sur 65. L'échec restant est le contrôle de périmètre de la PR #15 (« par rapport à `main`, seul `jeux/index.html` est modifié ») : cette branche modifie volontairement la Page 1 (chiffrement, code d'accès, Chut ! dans `chut/`). Ce n'est pas une régression de la Page 2 ; le contrôle redeviendra vrai une fois la branche fusionnée.

## Corrections du 19/12/2026 (Petit Bac, Kirukkal !, Kallan !, Bible Family Games)

- **Nouvelle suite `correctifs`** (COR-PBA-01, COR-KIR-01 à 04, COR-KAL-01 à 06, COR-BFG-01) : 12/12 sur la branche. Sur `main` (`c39d4c1`), 11 échouent : 9 reproduisent les défauts corrigés, COR-KIR-04 et COR-KAL-04 échouent par construction (fonctions nouvelles), COR-KAL-01 (un seul vote suffit) passait déjà. L'écran allumé est vérifié avec un faux `navigator.wakeLock` (Chromium sans écran n'en a pas).
- **Trafic de Kallan !** (simulation, un relais local, une partie complète) :

| Joueurs | `main` (c39d4c1) | Après |
|---|---|---|
| 20 | 8 369 messages, 37,6 Mo reçus / 38,1 Mo envoyés par le relais | 8 641 messages, 2,7 Mo reçus / 17,4 Mo envoyés |
| 30 | 45 937 messages, 283,7 Mo reçus / 286,5 Mo envoyés | 30 019 messages, 10,1 Mo reçus / 79,3 Mo envoyés |

Lecture : « reçus » = ce que la télé et les téléphones envoient au relais (surtout la télé) ; « envoyés » = ce que le relais distribue. Les parties n'ont pas la même durée (tirage des rôles et des votes), les chiffres donnent un ordre de grandeur. Le test de charge compte maintenant les deux sens (`sortie()` dans `tests/lib/h.js`).
- **Campagne rapide sur la branche** (`node run.js rapide`) : 403 réussis, 4 échecs, tous relancés seuls et réussis. `KAL-SEC-01` : le test attendait l'ancien format (état complet par téléphone) ; adapté à l'état en deux parties (partie commune sans mot ni rôle, partie privée avec le seul mot du joueur), 4/4. `CHU-RES-06`, `07`, `08` : délais dépassés en fin de campagne ; Chut ! n'est pas modifié ; relancés seuls, 11/11 sur la branche comme sur `main`. `KIR-N01` : `run.js` ne disait pas au test des niveaux où trouver `mqtt` et `qrcode-generator` dans un nouveau conteneur (corrigé, variable `TDEPS`) ; relancé : 28/28. Bible « reprise de la salle » : relancé seul, 428/428.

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

### Chiffrement de bout en bout : brique canal.js (Node)

| ID | Jeu | Scénario | Joueurs | Résultat attendu | Résultat obtenu | Statut | Durée | Anomalie | Preuve |
|---|---|---|---|---|---|---|---|---|---|
| CAN-01 | TOUS (canal.js) | copie petit-bac/canal.js identique à canal.js (racine) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-02 | TOUS (canal.js) | copie kirukkal/canal.js identique à canal.js (racine) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-03 | TOUS (canal.js) | copie kallan/canal.js identique à canal.js (racine) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-04 | TOUS (canal.js) | copie bible-games/shared/canal.js identique à canal.js (racine) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-05 | TOUS (canal.js) | copie soiree/canal.js identique à canal.js (racine) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-06 | TOUS (canal.js) | copie famille/commun/canal.js identique à canal.js (racine) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-07 | TOUS (canal.js) | télé prête (2 relais) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-08 | TOUS (canal.js) | lien QR : #k=SJY… |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-09 | TOUS (canal.js) | A : canal ouvert par QR ({"role":"telephone","chemin":"qr","ouvert":true,"f":"fAlh0h7","s":"FtghxHS0Qn","etape":"ok"}) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-10 | TOUS (canal.js) | télé : join de A reçu, déchiffré |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-11 | TOUS (canal.js) | join de A reçu une seule fois malgré 2 relais |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-12 | TOUS (canal.js) | 30 messages aller-retour, dans l'ordre, sans doublon (30) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-13 | TOUS (canal.js) | B : canal ouvert avec le code seul ({"role":"telephone","chemin":"code","ouvert":true,"f":"fBsqktm","s":"kgeTIac62B","etape":"ok"}) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-14 | TOUS (canal.js) | B : clé de salle gardée pour une reconnexion |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-15 | TOUS (canal.js) | écoute : aucun message lisible (join, echo, prénom) sur le relais (148 messages) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-16 | TOUS (canal.js) | écoute : le code n'apparaît que sur le sujet de demande de clé (chemin sans QR) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-17 | TOUS (canal.js) | écoute : avec le QR seul, le code n'apparaît jamais |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-18 | TOUS (canal.js) | intrus X : canal ouvert (il a scanné le QR) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-19 | TOUS (canal.js) | intrus X : son « join » avec l'identifiant de A est refusé par la télé |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-20 | TOUS (canal.js) | A revient (nouvelle connexion, même appareil) : accepté |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-21 | TOUS (canal.js) | intrus Y avec l'identifiant de connexion de A : connexion refusée (refus, refus, refus, refus) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-22 | TOUS (canal.js) | refus traité une seule fois, sans relance en boucle (2 refus en 3,5 s) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-23 | TOUS (canal.js) | faux message et message rejoué au nom de A : ignorés (0 reçu) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-24 | TOUS (canal.js) | diffusion chiffrée reçue par A et B |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-25 | TOUS (canal.js) | diffusion illisible sur le relais |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-26 | TOUS (canal.js) | interception : la fausse télé a répondu (2 fois) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-27 | TOUS (canal.js) | interception : l'attaquant a déchiffré la confirmation du téléphone (signature de connexion) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-28 | TOUS (canal.js) | interception détectée par le téléphone (2 alerte(s)) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-29 | TOUS (canal.js) | signature volée rejouée auprès de la vraie télé : refusée (essai true, accepté false) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-30 | TOUS (canal.js) | contrôle : avec sa propre clé et une signature valide, la connexion est acceptée (le refus précédent vient bien de la signature) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-31 | TOUS (canal.js) | fausse télé partie : le téléphone se connecte à la vraie télé (ouvert pendant l'attaque : 0 fois) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-32 | TOUS (canal.js) | reprise : même clé de salle (même QR code) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-33 | TOUS (canal.js) | reprise : A refait la poignée de main tout seul |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-34 | TOUS (canal.js) | reprise : A peut rejouer (identifiant toujours lié à son appareil) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-35 | TOUS (canal.js) | reprise : l'intrus ne peut toujours pas prendre l'identifiant de A |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-36 | TOUS (canal.js) | nouvelle salle : nouvelle clé de salle |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-37 | TOUS (canal.js) | nouvelle télé : A (QR) et B (code) se reconnectent seuls en 17 s ({"role":"telephone","chemin":"code","ouvert":true,"f":"fBsqktm","s":"xXfV0SiyJz","etape":"ok"}) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-38 | TOUS (canal.js) | nouvelle télé : messages de A et B reçus avec la nouvelle clé |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-39 | TOUS (canal.js) | poignée de main interrompue : D attend la confirmation ({"role":"telephone","chemin":"qr","ouvert":false,"f":"fD9aa0o","s":"GQ3tIAffwt","etape":"c"}) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-40 | TOUS (canal.js) | télé remplacée pendant la poignée de main : D se connecte à la nouvelle télé en 16 s ({"role":"telephone","chemin":"code","ouvert":true,"f":"fD9aa0o","s":"VFO8RrvTYY","etape":"ok"}) |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |
| CAN-41 | TOUS (canal.js) | nouvelle télé : message de D reçu |  | conforme | conforme | ✅ réussi | 0 s |  | `tests/canal.test.js` |

### Charge : 2, 5, 10, 20, 30 joueurs et 31e joueur

| ID | Jeu | Scénario | Joueurs | Résultat attendu | Résultat obtenu | Statut | Durée | Anomalie | Preuve |
|---|---|---|---|---|---|---|---|---|---|
| KIR-CH-05 | KIRUKKAL | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 4.6 s ; partie terminée (5 dessins) ; scores max 640 ; 212 messages, 163 Ko sur le relais 1 | ✅ réussi | 26.4 s |  | [capture](tests/preuves/KIR-CH-05-salon.jpg) |
| BFG-CH-05 | BIBLE FAMILY | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 2.2 s ; partie terminée (10 questions) ; scores max 435 ; 774 messages, 1483 Ko sur le relais 1 | ✅ réussi | 25.3 s |  | [capture](tests/preuves/BFG-CH-05-salon.jpg) |
| BFG-CH-10 | BIBLE FAMILY | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 3.6 s ; partie terminée (10 questions) ; scores max 725 ; 2100 messages, 5660 Ko sur le relais 1 | ✅ réussi | 27.6 s |  | [capture](tests/preuves/BFG-CH-10-salon.jpg) |
| KIR-CH-10 | KIRUKKAL | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 6.9 s ; partie terminée (10 dessins) ; scores max 780 ; 756 messages, 833 Ko sur le relais 1 | ✅ réussi | 49.5 s |  | [capture](tests/preuves/KIR-CH-10-salon.jpg) |
| KIR-CH-20 | KIRUKKAL | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 18.3 s ; partie terminée (20 dessins) ; scores max 1070 ; 2890 messages, 5046 Ko sur le relais 1 | ✅ réussi | 102.5 s |  | [capture](tests/preuves/KIR-CH-20-salon.jpg) |
| BFG-CH-20 | BIBLE FAMILY | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 8.5 s ; partie terminée (10 questions) ; scores max 705 ; 6470 messages, 25638 Ko sur le relais 1 | ✅ réussi | 36.2 s |  | [capture](tests/preuves/BFG-CH-20-salon.jpg) |
| CHU-CH-02 | CHUT ! | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 2 | 2 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 2/2 connectés en 0.7 s ; partie terminée (niveau 1 réussi, fin « lost » au niveau 3) ; scores max 0 ; 81 messages, 33 Ko sur le relais 1 | ✅ réussi | 15.6 s |  | [capture](tests/preuves/CHU-CH-02-salon.jpg) |
| CHU-CH-05 | CHUT ! | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 1.2 s ; partie terminée (niveau 1 réussi, fin « lost » au niveau 3) ; scores max 0 ; 276 messages, 190 Ko sur le relais 1 | ✅ réussi | 15.9 s |  | [capture](tests/preuves/CHU-CH-05-salon.jpg) |
| CHU-CH-10 | CHUT ! | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 2.1 s ; partie terminée (niveau 1 réussi, fin « lost » au niveau 3) ; scores max 0 ; 785 messages, 874 Ko sur le relais 1 | ✅ réussi | 18 s |  | [capture](tests/preuves/CHU-CH-10-salon.jpg) |
| CHU-CH-20 | CHUT ! | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 5.0 s ; partie terminée (niveau 1 réussi, fin « lost » au niveau 3) ; scores max 0 ; 2779 messages, 5781 Ko sur le relais 1 | ✅ réussi | 24.6 s |  | [capture](tests/preuves/CHU-CH-20-salon.jpg) |
| CHU-CH-30 | CHUT ! | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 8.6 s ; partie terminée (niveau 1 réussi, fin « lost » au niveau 3) ; scores max 0 ; 5761 messages, 16788 Ko sur le relais 1 | ✅ réussi | 32.3 s |  | [capture](tests/preuves/CHU-CH-30-salon.jpg) |
| KAL-CH-02 | KALLAN ! | Partie complète | 2 | au moins 3 joueurs exigés par la règle | non applicable : KALLAN ! se joue à 3 joueurs minimum | ➖ non applicable | 0 s |  |  |
| KAL-CH-05 | KALLAN ! | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 2.1 s ; partie terminée (gagnant : bad) ; scores max 10 ; 394 messages, 555 Ko sur le relais 1 | ✅ réussi | 39.1 s |  | [capture](tests/preuves/KAL-CH-05-salon.jpg) |
| KAL-CH-10 | KALLAN ! | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 3.3 s ; partie terminée (gagnant : bad) ; scores max 10 ; 1682 messages, 4234 Ko sur le relais 1 | ✅ réussi | 59.2 s |  | [capture](tests/preuves/KAL-CH-10-salon.jpg) |
| KAL-CH-20 | KALLAN ! | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 8.0 s ; partie terminée (gagnant : bad) ; scores max 10 ; 8641 messages, 2666 Ko reçus par le relais 1, 17357 Ko envoyés par le relais 1 | ✅ réussi | 223.3 s |  | [capture](tests/preuves/KAL-CH-20-salon.jpg) |
| KAL-CH-30 | KALLAN ! | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 12.1 s ; partie terminée (gagnant : good) ; scores max 2 ; 30019 messages, 10119 Ko reçus par le relais 1, 79282 Ko envoyés par le relais 1 | ✅ réussi | 504.9 s |  | [capture](tests/preuves/KAL-CH-30-salon.jpg) |
| PBA-CH-02 | PETIT BAC | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 2 | 2 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 2/2 connectés en 0.6 s ; partie terminée (lettre P) ; scores max 75 ; 74 messages, 42 Ko sur le relais 1 | ✅ réussi | 12.8 s |  | [capture](tests/preuves/PBA-CH-02-salon.jpg) |
| PBA-CH-05 | PETIT BAC | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 1.2 s ; partie terminée (lettre N) ; scores max 80 ; 197 messages, 157 Ko sur le relais 1 | ✅ réussi | 13.4 s |  | [capture](tests/preuves/PBA-CH-05-salon.jpg) |
| PBA-CH-10 | PETIT BAC | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 2.1 s ; partie terminée (lettre L) ; scores max 80 ; 452 messages, 517 Ko sur le relais 1 | ✅ réussi | 14.5 s |  | [capture](tests/preuves/PBA-CH-10-salon.jpg) |
| PBA-CH-20 | PETIT BAC | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 4.6 s ; partie terminée (lettre E) ; scores max 80 ; 1090 messages, 1958 Ko sur le relais 1 | ✅ réussi | 17.7 s |  | [capture](tests/preuves/PBA-CH-20-salon.jpg) |
| PBA-CH-30 | PETIT BAC | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 7.0 s ; partie terminée (lettre M) ; scores max 80 ; 1950 messages, 4554 Ko sur le relais 1 | ✅ réussi | 20.8 s |  | [capture](tests/preuves/PBA-CH-30-salon.jpg) |
| KIR-CH-02 | KIRUKKAL | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 2 | 2 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 2/2 connectés en 1.3 s ; partie terminée (2 dessins) ; scores max 195 ; 42 messages, 24 Ko sur le relais 1 | ✅ réussi | 10.7 s |  | [capture](tests/preuves/KIR-CH-02-salon.jpg) |
| KIR-CH-30 | KIRUKKAL | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 32.0 s ; partie terminée (30 dessins) ; scores max 1590 ; 6394 messages, 15268 Ko sur le relais 1 | ✅ réussi | 158.6 s |  | [capture](tests/preuves/KIR-CH-30-salon.jpg) |
| BFG-CH-02 | BIBLE FAMILY | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 2 | 2 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 2/2 connectés en 0.9 s ; partie terminée (10 questions) ; scores max 435 ; 244 messages, 384 Ko sur le relais 1 | ✅ réussi | 23.6 s |  | [capture](tests/preuves/BFG-CH-02-salon.jpg) |
| BFG-CH-30 | BIBLE FAMILY | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 17.2 s ; partie terminée (10 questions) ; scores max 805 ; 13178 messages, 69464 Ko sur le relais 1 | ✅ réussi | 53.5 s |  | [capture](tests/preuves/BFG-CH-30-salon.jpg) |
| CHU-CH-31 | CHUT ! | 31e téléphone dans un salon de 30 | 31 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « Partie YNVP Rejoindre la table La table est pleine (30 joueurs maximum) » ; 30 joueurs intacts | ✅ réussi | 5.8 s |  |  |
| KAL-CH-31 | KALLAN ! | 31e téléphone dans un salon de 30 | 31 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « கள்ளன் 🔊 La partie est pleine (30 joueurs maximum) » ; 30 joueurs intacts | ✅ réussi | 7.3 s |  |  |
| PBA-CH-31 | PETIT BAC | 31e téléphone dans un salon de 30 | 31 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « D S D H M P B B B J J N P E T I T B A C Partie RDBZ Choisis ton avatar 🦊 🐼 🐸  » ; 30 joueurs intacts | ✅ réussi | 5.2 s |  |  |
| KIR-CH-31 | KIRUKKAL | 31e téléphone dans un salon de 30 | 31 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « கிறுக்கல் La partie est complète விளையாட்டு நிரம்பியது 30 joueurs maximum » ; 30 joueurs intacts | ✅ réussi | 12.6 s |  |  |
| BFG-CH-31 | BIBLE FAMILY | 31e téléphone dans un salon de 30 | 31 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « 🏠 HOME 📖 BIBLE FAMILY GAMES 🔑 ZCNH La partie est pleine (30 joueurs maximum) » ; 30 joueurs intacts | ✅ réussi | 10.8 s |  |  |

### Soirée multijeux de bout en bout

| ID | Jeu | Scénario | Joueurs | Résultat attendu | Résultat obtenu | Statut | Durée | Anomalie | Preuve |
|---|---|---|---|---|---|---|---|---|---|
| SOI-01 | SOIRÉE | La télé crée une soirée | 0 | code à 5 lettres, QR code, salon ouvert sans nombre de joueurs à saisir | soirée BEHYK créée, relais connecté | ✅ réussi | 0.5 s |  | [capture](tests/preuves/SOI-01-salon-vide.jpg) |
| SOI-02 | SOIRÉE | Arrivée progressive par le QR code (prénom + avatar) | 6 | chaque joueur apparaît sur la télé, une seule fois | 6 joueurs affichés, identifiants aléatoires de 12 caractères | ✅ réussi | 3.3 s |  |  |
| SOI-03 | SOIRÉE | Deux joueurs choisissent le même prénom | 7 | le second est renommé (« Léa 2 ») : pas de confusion dans les jeux | renommé « Léa 2 » | ✅ réussi | 0.6 s |  |  |
| SOI-04 | SOIRÉE | Ajouter 6 jeux au programme, en retirer un | 0 | programme enregistré dans l'ordre choisi | kirukkal → chut → petitbac → kallan → bible:bible-quiz | ✅ réussi | 0.9 s |  |  |
| SOI-05 | SOIRÉE | Descendre Kirukkal de la 1re à la 4e place | 0 | ordre : Chut !, Petit Bac, Kallan !, Kirukkal, Bible Quiz | ordre appliqué sur la télé et sur les téléphones | ✅ réussi | 0.4 s |  |  |
| SOI-06 | SOIRÉE | Langue bilingue, 2 équipes, barème « Serré » puis barème personnalisé 12, 9, 7, 5, 3 (participation 2) | 7 | réglages enregistrés avant le démarrage ; équipes équilibrées | équipes 4 / 3 ; barème personnalisé accepté puis standard rétabli | ✅ réussi | 1.1 s |  | [capture](tests/preuves/SOI-06-salon-programme.jpg) |
| SOI-07 | SOIRÉE | L'organisateur démarre la soirée | 7 | annonce du jeu 1 sur la télé et sur les téléphones | jeu 1/5 annoncé partout | ✅ réussi | 0.4 s |  | [capture](tests/preuves/SOI-07-annonce-jeu.jpg) |
| SOI-08 | SOIRÉE | Lancer Chut ! : la télé ouvre le jeu, les téléphones suivent tout seuls | 7 | salle créée automatiquement, tous les joueurs entrés sans retaper leur prénom | salle UYKD, 7 joueurs entrés avec leur identité de soirée | ✅ réussi | 6 s |  | [capture](tests/preuves/SOI-08-chut-salon.jpg) |
| SOI-09 | SOIRÉE | Chut ! joué (niveau 1 réussi puis défaite), retour au classement | 7 | mêmes points pour tous selon les niveaux réussis ; téléphones revenus à la soirée | 2/6 niveaux → 3 point(s) chacun ; classement intermédiaire affiché | ✅ réussi | 16.5 s |  | [capture](tests/preuves/SOI-09-classement-apres-chut.jpg) |
| SOI-10 | SOIRÉE | Recharger la page de la télé sur le classement | 7 | même soirée, mêmes joueurs, mêmes points, téléphones toujours reliés | soirée restaurée depuis la sauvegarde de la télé, 7 téléphones reconnectés | ✅ réussi | 3.5 s |  |  |
| SOI-11 | SOIRÉE | Mettre la soirée en pause puis la reprendre | 7 | les téléphones affichent la pause ; rien n'est perdu | pause et reprise visibles sur les téléphones | ✅ réussi | 0.4 s |  |  |
| SOI-12 | SOIRÉE | Un nouveau joueur rejoint la soirée après le premier jeu | 8 | il entre avec 0 point ; les points des autres ne changent pas | Tardif inscrit avec 0 point, classement des autres inchangé | ✅ réussi | 1 s |  |  |
| SOI-13 | SOIRÉE | Petit Bac : la télé est rechargée en pleine manche | 8 | le pont reprend la même salle, la partie continue, les points arrivent au classement | salle EFDF reprise (manche en cours), partie finie, totaux exacts : {"Arun":13,"Léa":13,"Léa 2":13,"Priya":13,"Tom":13,"Tardif":10,"Maman":5,"Papa":5} | ✅ réussi | 24.4 s |  | [capture](tests/preuves/SOI-13-classement-apres-petit-bac.jpg) |
| SOI-14 | SOIRÉE | Kallan ! : un téléphone est rechargé en pleine partie, un autre est fermé (absent) | 8 | le joueur rechargé retrouve sa place ; l'absent garde ses points de soirée | joueur rechargé : une seule fiche ; Léa 2 absent pendant Kallan ! puis revenu avec ses 13 points | ✅ réussi | 50.2 s |  | [capture](tests/preuves/SOI-14-classement-apres-kallan.jpg) |
| SOI-15 | SOIRÉE | Panne d'un des deux relais pendant la soirée | 8 | la soirée continue sur le relais restant | relais 1 coupé : messages toujours transmis par le relais 2 | ✅ réussi | 1.9 s |  |  |
| SOI-16 | SOIRÉE | Kirukkal joué avec un seul relais en service | 8 | tous les joueurs entrent, dessins et réponses fonctionnent, points ajoutés | 8 dessins joués ; totaux exacts : {"Priya":29,"Tardif":24,"Papa":21,"Léa 2":19,"Léa":18,"Tom":18,"Arun":15,"Maman":14} | ✅ réussi | 37.7 s |  | [capture](tests/preuves/SOI-16-classement-apres-kirukkal.jpg) |
| SOI-17 | SOIRÉE | La télé perd toute sa mémoire (stockage effacé) puis rouvre ?tv=CODE | 8 | la soirée est récupérée depuis la copie gardée par les téléphones : mêmes joueurs, mêmes points, même étape | récupérée depuis un téléphone en 18 s : 4 résultats, 8 joueurs, totaux identiques | ✅ réussi | 18.5 s |  |  |
| SOI-18 | SOIRÉE | Bible Quiz (Bible Family Games) comme dernier jeu, langue de la soirée appliquée | 8 | salle créée, langue « Français uniquement » déjà choisie, quiz joué, podium final | 10 questions ; dernier jeu → podium ; totaux exacts | ✅ réussi | 29.3 s |  | [capture](tests/preuves/SOI-18-podium-final.jpg) |
| SOI-19 | SOIRÉE | Classement général après 5 jeux | 8 | podium, classement complet, équipes, détail par jeu ; total = somme des jeux ; aucun point en double | vainqueur : Priya (32) ; 8 joueurs classés | ✅ réussi | 0.1 s |  | [capture](tests/preuves/SOI-19-detail-par-jeu.jpg) |
| SOI-20 | SOIRÉE | Rejouer l'enregistrement du dernier jeu et recharger la télé | 8 | les totaux ne bougent pas | totaux identiques après 2 ré-enregistrements et un rechargement | ✅ réussi | 0.1 s |  |  |
| SOI-21 | SOIRÉE | L'organisateur ferme la soirée | 8 | tous les téléphones affichent « La soirée est terminée » ; la sauvegarde est effacée | soirée fermée pour 8 téléphones, sauvegarde effacée | ✅ réussi | 1.5 s |  | [capture](tests/preuves/SOI-21-telephone-fin.jpg) |
| SOI-22 | SOIRÉE | Erreurs JavaScript pendant toute la soirée | 8 | aucune | aucune erreur JavaScript sur la télé ni sur les 8 téléphones | ✅ réussi | 0 s |  |  |

### Résistance : coupures, rechargements, doublons, pannes de relais

| ID | Jeu | Scénario | Joueurs | Résultat attendu | Résultat obtenu | Statut | Durée | Anomalie | Preuve |
|---|---|---|---|---|---|---|---|---|---|
| KAL-RES-01 | KALLAN ! | Téléphone rechargé dans le salon | 6 | le joueur retrouve sa place, pas de doublon | J02 revenu seul, 6 joueurs | ✅ réussi | 4 s |  |  |
| KAL-RES-02 | KALLAN ! | Téléphone rechargé en pleine partie | 6 | même identité, mêmes données de jeu (cartes, rôle, points, équipe) | J01 : même identifiant, même rôle (under) | ✅ réussi | 2.3 s |  |  |
| KAL-RES-03 | KALLAN ! | Coupure réseau de 25 s sur un téléphone en pleine partie | 6 | affiché « déconnecté » sans être éliminé ni retiré ; reconnexion automatique au retour du réseau | détectée, joueur gardé (ni éliminé ni retiré), revenu automatiquement | ✅ réussi | 24.7 s |  |  |
| KAL-RES-04 | KALLAN ! | Fermeture brutale de 2 navigateurs en pleine partie | 6 | les 2 joueurs restent listés « déconnectés », la partie n'est pas bloquée pour les autres | J05 et J06 gardés en « déconnectés » ; 4 joueurs actifs | ✅ réussi | 17.2 s |  |  |
| KAL-RES-05 | KALLAN ! | Page de la télé rechargée en pleine partie | 6 | même salle, même partie, les téléphones se reconnectent seuls | salle KSTW reprise en phase « reveal », 4 téléphones reconnectés | ✅ réussi | 3.5 s |  |  |
| KAL-RES-06 | KALLAN ! | Un des deux relais tombe en panne en pleine partie ; partie jouée jusqu'au bout sur l'autre | 4 | la partie se termine normalement | relais 1 coupé : partie terminée par le relais 2 (end), puis relais 1 rétabli | ✅ réussi | 98.2 s |  |  |
| KAL-RES-07 | KALLAN ! | « Quitter la partie » sur un téléphone, puis « Revenir » | 4 | statut « a quitté » distinct de « déconnecté », retour possible sans doublon | départ annoncé, puis retour dans le salon | ✅ réussi | 0.6 s |  |  |
| KAL-RES-08 | KALLAN ! | 2 parties complètes de suite dans la même salle | 4 | chaque partie se termine ; pas de joueur fantôme ; scores cohérents | parties 2 et 3 terminées (max 10 ; max 20) | ✅ réussi | 48.1 s |  |  |
| KAL-RES-09 | KALLAN ! | « Terminer la partie » sur la télé | 4 | tous les téléphones affichent « Le salon a été fermé par l'organisateur » | salon fermé pour les 4 téléphones, aucune salle bloquée | ✅ réussi | 0.3 s |  |  |
| KAL-RES-10 | KALLAN ! | Fermer puis recréer 4 salons de suite | 1 | 4 codes différents, chaque salon accepte un joueur | KTVP, BAUZ, XPVB, HUGU | ✅ réussi | 3.8 s |  |  |
| ALL-RES-JS | TOUS | Erreurs JavaScript pendant les tests de résistance |  | aucune | aucune | ✅ réussi | 0 s |  |  |
| CHU-RES-01 | CHUT ! | Téléphone rechargé dans le salon | 6 | le joueur retrouve sa place, pas de doublon | J02 revenu seul, 6 joueurs | ✅ réussi | 3.6 s |  |  |
| CHU-RES-02 | CHUT ! | Téléphone rechargé en pleine partie | 6 | même identité, mêmes données de jeu (cartes, rôle, points, équipe) | J01 : même identifiant, mêmes cartes [84] | ✅ réussi | 1.7 s |  |  |
| CHU-RES-03 | CHUT ! | Coupure réseau de 25 s sur un téléphone en pleine partie | 6 | affiché « déconnecté » sans être éliminé ni retiré ; reconnexion automatique au retour du réseau | détectée, joueur gardé (ni éliminé ni retiré), revenu automatiquement | ✅ réussi | 19.1 s |  |  |
| CHU-RES-04 | CHUT ! | Fermeture brutale de 2 navigateurs en pleine partie | 6 | les 2 joueurs restent listés « déconnectés », la partie n'est pas bloquée pour les autres | J05 et J06 gardés en « déconnectés » ; 4 joueurs actifs | ✅ réussi | 17.9 s |  |  |
| CHU-RES-05 | CHUT ! | Page de la télé rechargée en pleine partie | 6 | même salle, même partie, les téléphones se reconnectent seuls | salle JMRE reprise en phase « ready », 4 téléphones reconnectés | ✅ réussi | 4 s |  |  |
| CHU-RES-06 | CHUT ! | Un des deux relais tombe en panne en pleine partie ; partie jouée jusqu'au bout sur l'autre | 4 | la partie se termine normalement | relais 1 coupé : partie terminée par le relais 2 (lost), puis relais 1 rétabli | ✅ réussi | 14.1 s | premier essai échoué (partie non terminée : playing), puis réussi |  |
| CHU-RES-07 | CHUT ! | « Quitter la partie » sur un téléphone, puis « Revenir » | 4 | statut « a quitté » distinct de « déconnecté », retour possible sans doublon | départ annoncé, puis retour dans le salon | ✅ réussi | 0.5 s | premier essai échoué (page.click: Timeout 30000ms exceeded.), puis réussi |  |
| CHU-RES-08 | CHUT ! | 2 parties complètes de suite dans la même salle | 4 | chaque partie se termine ; pas de joueur fantôme ; scores cohérents | parties 2 et 3 terminées (niveau 3 ; niveau 3) | ✅ réussi | 28.8 s | premier essai échoué (délai dépassé (30 s) : salon prêt), puis réussi |  |
| CHU-RES-09 | CHUT ! | « Terminer la partie » sur la télé | 4 | tous les téléphones affichent « Le salon a été fermé par l'organisateur » | salon fermé pour les 4 téléphones, aucune salle bloquée | ✅ réussi | 0.2 s |  |  |
| CHU-RES-10 | CHUT ! | Fermer puis recréer 4 salons de suite | 1 | 4 codes différents, chaque salon accepte un joueur | SCBS, WZGC, EDEE, UAGC | ✅ réussi | 2.4 s |  |  |
| PBA-RES-01 | PETIT BAC | Téléphone rechargé dans le salon | 6 | le joueur retrouve sa place, pas de doublon | J02 revenu seul, 6 joueurs | ✅ réussi | 3.6 s |  |  |
| PBA-RES-02 | PETIT BAC | Téléphone rechargé en pleine partie | 6 | même identité, mêmes données de jeu (cartes, rôle, points, équipe) | J01 : même identifiant, mêmes données | ✅ réussi | 1.7 s |  |  |
| PBA-RES-03 | PETIT BAC | Coupure réseau de 25 s sur un téléphone en pleine partie | 6 | affiché « déconnecté » sans être éliminé ni retiré ; reconnexion automatique au retour du réseau | détectée, joueur gardé (ni éliminé ni retiré), revenu automatiquement | ✅ réussi | 27.3 s | premier essai échoué (délai dépassé (45 s) : reconnexion automatique), puis réussi |  |
| PBA-RES-04 | PETIT BAC | Fermeture brutale de 2 navigateurs en pleine partie | 6 | les 2 joueurs restent listés « déconnectés », la partie n'est pas bloquée pour les autres | J05 et J06 gardés en « déconnectés » ; 4 joueurs actifs | ✅ réussi | 18.7 s |  |  |
| PBA-RES-05 | PETIT BAC | Page de la télé rechargée en pleine partie | 6 | même salle, même partie, les téléphones se reconnectent seuls | salle NTMA reprise en phase « play », 4 téléphones reconnectés | ✅ réussi | 5.8 s |  |  |
| PBA-RES-06 | PETIT BAC | Un des deux relais tombe en panne en pleine partie ; partie jouée jusqu'au bout sur l'autre | 4 | la partie se termine normalement | relais 1 coupé : partie terminée par le relais 2 (final), puis relais 1 rétabli | ✅ réussi | 9.9 s |  |  |
| PBA-RES-07 | PETIT BAC | « Quitter la partie » sur un téléphone, puis « Revenir » | 4 | statut « a quitté » distinct de « déconnecté », retour possible sans doublon | départ annoncé, puis retour dans le salon | ✅ réussi | 0.6 s |  |  |
| PBA-RES-08 | PETIT BAC | 2 parties complètes de suite dans la même salle | 4 | chaque partie se termine ; pas de joueur fantôme ; scores cohérents | parties 2 et 3 terminées (max 80 ; max 80) | ✅ réussi | 23.4 s |  |  |
| PBA-RES-09 | PETIT BAC | « Terminer la partie » sur la télé | 4 | tous les téléphones affichent « Le salon a été fermé par l'organisateur » | salon fermé pour les 4 téléphones, aucune salle bloquée | ✅ réussi | 0.2 s |  |  |
| PBA-RES-10 | PETIT BAC | Fermer puis recréer 4 salons de suite | 1 | 4 codes différents, chaque salon accepte un joueur | PVHR, WSJX, WTJM, PWUD | ✅ réussi | 2.8 s |  |  |
| BFG-RES-01 | BIBLE FAMILY | Téléphone rechargé dans le salon | 6 | le joueur retrouve sa place, pas de doublon | J02 revenu seul, 6 joueurs | ✅ réussi | 4.8 s |  |  |
| BFG-RES-02 | BIBLE FAMILY | Téléphone rechargé en pleine partie | 6 | même identité, mêmes données de jeu (cartes, rôle, points, équipe) | J01 : même identifiant, mêmes données | ✅ réussi | 2.1 s |  |  |
| BFG-RES-03 | BIBLE FAMILY | Coupure réseau de 25 s sur un téléphone en pleine partie | 6 | affiché « déconnecté » sans être éliminé ni retiré ; reconnexion automatique au retour du réseau | détectée, joueur gardé (ni éliminé ni retiré), revenu automatiquement | ✅ réussi | 24.3 s |  |  |
| BFG-RES-04 | BIBLE FAMILY | Fermeture brutale de 2 navigateurs en pleine partie | 6 | les 2 joueurs restent listés « déconnectés », la partie n'est pas bloquée pour les autres | J05 et J06 gardés en « déconnectés » ; 4 joueurs actifs | ✅ réussi | 20.3 s |  |  |
| BFG-RES-05 | BIBLE FAMILY | Page de la télé rechargée en pleine partie | 6 | même salle, même partie, les téléphones se reconnectent seuls | salle AVAR reprise en phase « play », 4 téléphones reconnectés | ✅ réussi | 2.9 s |  |  |
| BFG-RES-06 | BIBLE FAMILY | Un des deux relais tombe en panne en pleine partie ; partie jouée jusqu'au bout sur l'autre | 4 | la partie se termine normalement | partie terminée (ce test Bible utilise un seul relais local ; la bascule entre 2 relais est testée dans la soirée) | ✅ réussi | 13.8 s |  |  |
| BFG-RES-07 | BIBLE FAMILY | « Quitter la partie » sur un téléphone, puis « Revenir » | 4 | statut « a quitté » distinct de « déconnecté », retour possible sans doublon | départ annoncé, puis retour dans le salon | ✅ réussi | 0.7 s |  |  |
| BFG-RES-08 | BIBLE FAMILY | 2 parties complètes de suite dans la même salle | 4 | chaque partie se termine ; pas de joueur fantôme ; scores cohérents | parties 2 et 3 terminées (max 580 ; max 435) | ✅ réussi | 44.3 s |  |  |
| BFG-RES-09 | BIBLE FAMILY | « Terminer la partie » sur la télé | 4 | tous les téléphones affichent « Le salon a été fermé par l'organisateur » | salon fermé pour les 4 téléphones, aucune salle bloquée | ✅ réussi | 0.2 s |  |  |
| BFG-RES-10 | BIBLE FAMILY | Fermer puis recréer 4 salons de suite | 1 | 4 codes différents, chaque salon accepte un joueur | SFPN, SSZE, KGQF, KDEH | ✅ réussi | 4.6 s |  |  |
| KIR-RES-01 | KIRUKKAL | Téléphone rechargé dans le salon | 6 | le joueur retrouve sa place, pas de doublon | J02 revenu seul, 6 joueurs | ✅ réussi | 4.8 s |  |  |
| KIR-RES-02 | KIRUKKAL | Téléphone rechargé en pleine partie | 6 | même identité, mêmes données de jeu (cartes, rôle, points, équipe) | J01 : même identifiant, mêmes données | ✅ réussi | 1.8 s |  |  |
| KIR-RES-03 | KIRUKKAL | Coupure réseau de 25 s sur un téléphone en pleine partie | 6 | affiché « déconnecté » sans être éliminé ni retiré ; reconnexion automatique au retour du réseau | détectée, joueur gardé (ni éliminé ni retiré), revenu automatiquement | ✅ réussi | 23.8 s |  |  |
| KIR-RES-04 | KIRUKKAL | Fermeture brutale de 2 navigateurs en pleine partie | 6 | les 2 joueurs restent listés « déconnectés », la partie n'est pas bloquée pour les autres | J05 et J06 gardés en « déconnectés » ; 4 joueurs actifs | ✅ réussi | 18 s |  |  |
| KIR-RES-05 | KIRUKKAL | Page de la télé rechargée en pleine partie | 6 | même salle, même partie, les téléphones se reconnectent seuls | salle ACGK reprise en phase « choose », 4 téléphones reconnectés | ✅ réussi | 4 s |  |  |
| KIR-RES-06 | KIRUKKAL | Un des deux relais tombe en panne en pleine partie ; partie jouée jusqu'au bout sur l'autre | 4 | la partie se termine normalement | relais 1 coupé : partie terminée par le relais 2 (end), puis relais 1 rétabli | ✅ réussi | 12 s |  |  |
| KIR-RES-07 | KIRUKKAL | « Quitter la partie » sur un téléphone, puis « Revenir » | 4 | statut « a quitté » distinct de « déconnecté », retour possible sans doublon | départ annoncé, puis retour dans le salon | ✅ réussi | 0.8 s |  |  |
| KIR-RES-08 | KIRUKKAL | 2 parties complètes de suite dans la même salle | 4 | chaque partie se termine ; pas de joueur fantôme ; scores cohérents | parties 2 et 3 terminées (max 340 ; max 490) | ✅ réussi | 33.2 s |  |  |
| KIR-RES-09 | KIRUKKAL | « Terminer la partie » sur la télé | 4 | tous les téléphones affichent « Le salon a été fermé par l'organisateur » | salon fermé pour les 4 téléphones, aucune salle bloquée | ✅ réussi | 0.3 s |  |  |
| KIR-RES-10 | KIRUKKAL | Fermer puis recréer 4 salons de suite | 1 | 4 codes différents, chaque salon accepte un joueur | PXXA, RNGK, ZDCA, VJDC | ✅ réussi | 6.6 s |  |  |

### Sécurité et cohérence : messages forgés, secrets

| ID | Jeu | Scénario | Joueurs | Résultat attendu | Résultat obtenu | Statut | Durée | Anomalie | Preuve |
|---|---|---|---|---|---|---|---|---|---|
| KIR-SEC-01 | KIRUKKAL | Écoute du relais pendant une partie : les secrets sont-ils envoyés aux mauvais joueurs ? | 4 | chaque téléphone ne reçoit que ses propres secrets ; rien de secret sur un sujet commun | le mot « Eau » n'est envoyé qu'au dessinateur ; illisible sur le relais (chiffré) | ✅ réussi | 1.4 s |  |  |
| KIR-SEC-02 | KIRUKKAL | Écran de la télé pendant la partie | 4 | aucun secret (cartes, mots, rôles, réponses) visible sur la télé | mot à deviner absent de la télé | ✅ réussi | 0.2 s |  | [capture](tests/preuves/KIR-SEC-02-tv.jpg) |
| KIR-SEC-03 | KIRUKKAL | Un appareil inconnu envoie du texte invalide, de faux scores, un prénom de 5 000 caractères et du HTML | 4 | la télé ne plante pas, aucun score ni joueur modifié, aucun HTML interprété | télé stable, scores et joueurs intacts, HTML non interprété ; intrus refusés (partie en cours) | ✅ réussi | 2.6 s |  |  |
| KIR-SEC-04 | KIRUKKAL | Même réponse envoyée plusieurs fois ; réponse envoyée après la fin | 4 | une réponse ne compte qu'une fois ; une réponse tardive est ignorée | bonne réponse rejouée 5 fois : 95 points une seule fois ; réponse après la fin du dessin ignorée | ✅ réussi | 2.3 s |  |  |
| CHU-SEC-01 | CHUT ! | Écoute du relais pendant une partie : les secrets sont-ils envoyés aux mauvais joueurs ? | 4 | chaque téléphone ne reçoit que ses propres secrets ; rien de secret sur un sujet commun | chaque téléphone ne reçoit que sa propre main (les autres : seulement le nombre de cartes) ; sur le relais, 44 messages tous chiffrés : aucune main lisible | ✅ réussi | 0.9 s |  |  |
| CHU-SEC-02 | CHUT ! | Écran de la télé pendant la partie | 4 | aucun secret (cartes, mots, rôles, réponses) visible sur la télé | cartes des joueurs affichées de dos | ✅ réussi | 0.1 s |  | [capture](tests/preuves/CHU-SEC-02-tv.jpg) |
| CHU-SEC-03 | CHUT ! | Un appareil inconnu envoie du texte invalide, de faux scores, un prénom de 5 000 caractères et du HTML | 4 | la télé ne plante pas, aucun score ni joueur modifié, aucun HTML interprété | télé stable, scores et joueurs intacts, HTML non interprété ; intrus refusés (partie en cours) | ✅ réussi | 2.6 s |  |  |
| CHU-SEC-04 | CHUT ! | Même réponse envoyée plusieurs fois ; réponse envoyée après la fin | 4 | une réponse ne compte qu'une fois ; une réponse tardive est ignorée | triple clic : une seule carte posée, aucune vie perdue | ✅ réussi | 4.6 s |  |  |
| PBA-SEC-01 | PETIT BAC | Écoute du relais pendant une partie : les secrets sont-ils envoyés aux mauvais joueurs ? | 4 | chaque téléphone ne reçoit que ses propres secrets ; rien de secret sur un sujet commun | la réponse de J01 n'est envoyée à aucun autre téléphone avant la correction ; illisible sur le relais (chiffrée) | ✅ réussi | 8.2 s |  |  |
| PBA-SEC-02 | PETIT BAC | Écran de la télé pendant la partie | 4 | aucun secret (cartes, mots, rôles, réponses) visible sur la télé | aucune réponse affichée pendant la manche | ✅ réussi | 0.1 s |  | [capture](tests/preuves/PBA-SEC-02-tv.jpg) |
| PBA-SEC-03 | PETIT BAC | Un appareil inconnu envoie du texte invalide, de faux scores, un prénom de 5 000 caractères et du HTML | 4 | la télé ne plante pas, aucun score ni joueur modifié, aucun HTML interprété | télé stable, scores et joueurs intacts, HTML non interprété ; intrus refusés (partie en cours) | ✅ réussi | 2.6 s |  |  |
| PBA-SEC-04 | PETIT BAC | Même réponse envoyée plusieurs fois ; réponse envoyée après la fin | 4 | une réponse ne compte qu'une fois ; une réponse tardive est ignorée | STOP simultanés : une seule fin de manche ; réponse envoyée après le STOP ignorée ; scores ≤ 80 | ✅ réussi | 7.5 s |  |  |
| KAL-SEC-01 | KALLAN ! | Écoute du relais pendant une partie : les secrets sont-ils envoyés aux mauvais joueurs ? | 4 | chaque téléphone ne reçoit que ses propres secrets ; rien de secret sur un sujet commun | chaque téléphone ne reçoit que son propre mot (14 parties secrètes vérifiées) ; 4 parties communes reçues, sans mot ni rôle caché ; 49 messages sur le relais, aucun mot ni rôle lisible | ✅ réussi | 1.3 s |  |  |
| KAL-SEC-02 | KALLAN ! | Écran de la télé pendant la partie | 4 | aucun secret (cartes, mots, rôles, réponses) visible sur la télé | ni mots ni rôles sur la télé | ✅ réussi | 0.1 s |  | [capture](tests/preuves/KAL-SEC-02-tv.jpg) |
| KAL-SEC-03 | KALLAN ! | Un appareil inconnu envoie du texte invalide, de faux scores, un prénom de 5 000 caractères et du HTML | 4 | la télé ne plante pas, aucun score ni joueur modifié, aucun HTML interprété | télé stable, scores et joueurs intacts, HTML non interprété ; intrus refusés (partie en cours) | ✅ réussi | 3.4 s |  |  |
| KAL-SEC-04 | KALLAN ! | Même réponse envoyée plusieurs fois ; réponse envoyée après la fin | 4 | une réponse ne compte qu'une fois ; une réponse tardive est ignorée | au plus un vote par joueur (4 votes au dernier tour) ; rien ne bouge après la fin | ✅ réussi | 14.1 s |  |  |
| BFG-SEC-01 | BIBLE FAMILY | Écoute du relais pendant une partie : les secrets sont-ils envoyés aux mauvais joueurs ? | 4 | chaque téléphone ne reçoit que ses propres secrets ; rien de secret sur un sujet commun | 12 états reçus par les téléphones pendant la question : ni bonne réponse, ni explication avant la révélation ; rien de lisible sur le relais (chiffré) | ✅ réussi | 4.2 s |  |  |
| BFG-SEC-02 | BIBLE FAMILY | Écran de la télé pendant la partie | 4 | aucun secret (cartes, mots, rôles, réponses) visible sur la télé | bonne réponse non marquée avant la révélation | ✅ réussi | 0.1 s |  | [capture](tests/preuves/BFG-SEC-02-tv.jpg) |
| BFG-SEC-03 | BIBLE FAMILY | Un appareil inconnu envoie du texte invalide, de faux scores, un prénom de 5 000 caractères et du HTML | 4 | la télé ne plante pas, aucun score ni joueur modifié, aucun HTML interprété | télé stable, scores et joueurs intacts, HTML non interprété ; 3 intrus mis en attente ou ajoutés selon la règle d'arrivée tardive du jeu | ✅ réussi | 2.6 s |  |  |
| BFG-SEC-04 | BIBLE FAMILY | Même réponse envoyée plusieurs fois ; réponse envoyée après la fin | 4 | une réponse ne compte qu'une fois ; une réponse tardive est ignorée | une seule réponse par joueur ; réponses après la révélation ignorées | ✅ réussi | 2.2 s |  |  |

### Intrusion : écoute du relais, usurpation, rejeu (chiffrement)

| ID | Jeu | Scénario | Joueurs | Résultat attendu | Résultat obtenu | Statut | Durée | Anomalie | Preuve |
|---|---|---|---|---|---|---|---|---|---|
| CHU-INT-05 | CHUT ! | Quelqu'un qui écoute le relais (sans la clé du QR code) publie « démarrer », de faux messages et de fausses connexions sur les sujets de la partie | 4 | rien n'est accepté : la partie reste dans le salon, la télé compte les refus | partie toujours dans le salon ; 1 fausse(s) connexion(s) et 2 message(s) inconnu(s) refusés ; les anciens messages en clair ne sont plus lus | ✅ réussi | 1.6 s |  |  |
| CHU-INT-01a | CHUT ! | Écoute du relais pendant que les joueurs entrent en scannant le QR code | 4 | le code de la partie et les prénoms n'apparaissent nulle part sur le relais | 28 messages captés (hors messages de l'intrus), tous chiffrés ou de poignée de main ; sujets masqués (« chutjeu/v2/s/Cyf1yQQSKviAj8JIp4NL8Z/… ») ; ni code, ni prénom | ✅ réussi | 0 s |  |  |
| CHU-INT-02 | CHUT ! | Un téléphone entre avec le code tapé à la main (sans QR code) | 4 | il entre normalement ; le code n'apparaît que sur le sujet de demande de clé, et rien n'y est lisible | entré (chemin « code ») ; le code apparaît sur 3 message(s) du sujet « chutjeu/v2/c/TURT/… » (demande de la clé de salle), contenu illisible. Risque restant : quelqu'un qui surveille le relais à ce moment pourrait entrer comme nouveau joueur, visible sur la télé | ✅ réussi | 1 s |  |  |
| CHU-INT-01b | CHUT ! | Écoute du relais pendant la partie (distribution des secrets) | 4 | aucun message de jeu, aucun secret lisible sur le relais | 4 messages pendant la partie, aucun lisible | ✅ réussi | 0.9 s |  |  |
| CHU-INT-03 | CHUT ! | Usurpation : un intrus qui connaît le code, puis un joueur de la salle (QR code), réclament l'identité de J01 en pleine partie | 6 | refusé : J01 garde sa place, les intrus ne reçoivent rien à son nom | les 2 intrus (chemins « code » et « qr ») sont refusés (2 refus d'identité par la télé) ; J01 garde sa place ; rien n'est envoyé aux intrus au nom de J01 | ✅ réussi | 3.2 s |  |  |
| CHU-INT-04 | CHUT ! | Messages de J01 recopiés depuis le relais et renvoyés (rejeu), puis messages forgés au nom de J01 | 4 | tous refusés par la télé | 2 message(s) rejoué(s) : 3 refusé(s) (déjà reçus) ; 3 messages forgés : 3 refusés (illisibles) ; joueurs inchangés | ✅ réussi | 1.5 s |  |  |
| CHU-INT-06 | CHUT ! | Un joueur de la salle (QR code) modifie sa page et envoie, chiffrés, du texte invalide, de faux scores, des commandes, un prénom de 5 000 caractères et du HTML | 5 | la télé ne plante pas, aucun joueur modifié, aucun HTML interprété | télé stable, joueurs intacts, HTML non interprété ; 0 intrus ajouté(s) selon la règle d'arrivée du jeu | ✅ réussi | 2.5 s |  |  |
| KAL-INT-05 | KALLAN ! | Quelqu'un qui écoute le relais (sans la clé du QR code) publie « démarrer », de faux messages et de fausses connexions sur les sujets de la partie | 4 | rien n'est accepté : la partie reste dans le salon, la télé compte les refus | partie toujours dans le salon ; 1 fausse(s) connexion(s) et 2 message(s) inconnu(s) refusés ; les anciens messages en clair ne sont plus lus | ✅ réussi | 1.5 s |  |  |
| KAL-INT-01a | KALLAN ! | Écoute du relais pendant que les joueurs entrent en scannant le QR code | 4 | le code de la partie et les prénoms n'apparaissent nulle part sur le relais | 28 messages captés (hors messages de l'intrus), tous chiffrés ou de poignée de main ; sujets masqués (« kallanjeu/v3/s/ikvyKuQJqCHFE2MJ5ppRxI/… ») ; ni code, ni prénom | ✅ réussi | 0 s |  |  |
| KAL-INT-02 | KALLAN ! | Un téléphone entre avec le code tapé à la main (sans QR code) | 4 | il entre normalement ; le code n'apparaît que sur le sujet de demande de clé, et rien n'y est lisible | entré (chemin « code ») ; le code apparaît sur 3 message(s) du sujet « kallanjeu/v3/c/FDZG/… » (demande de la clé de salle), contenu illisible. Risque restant : quelqu'un qui surveille le relais à ce moment pourrait entrer comme nouveau joueur, visible sur la télé | ✅ réussi | 1.1 s |  |  |
| KAL-INT-01b | KALLAN ! | Écoute du relais pendant la partie (distribution des secrets) | 4 | aucun message de jeu, aucun secret lisible sur le relais | 4 messages pendant la partie, aucun lisible ; secrets cherchés en vain : « Téléphone », « Télé », « போன் », « டிவி » | ✅ réussi | 0.9 s |  |  |
| KAL-INT-03 | KALLAN ! | Usurpation : un intrus qui connaît le code, puis un joueur de la salle (QR code), réclament l'identité de J01 en pleine partie | 6 | refusé : J01 garde sa place, les intrus ne reçoivent rien à son nom | les 2 intrus (chemins « code » et « qr ») sont refusés (2 refus d'identité par la télé) ; J01 garde sa place ; rien n'est envoyé aux intrus au nom de J01 | ✅ réussi | 3.2 s |  |  |
| KAL-INT-04 | KALLAN ! | Messages de J01 recopiés depuis le relais et renvoyés (rejeu), puis messages forgés au nom de J01 | 4 | tous refusés par la télé | 2 message(s) rejoué(s) : 3 refusé(s) (déjà reçus) ; 3 messages forgés : 3 refusés (illisibles) ; joueurs inchangés | ✅ réussi | 1.5 s |  |  |
| KAL-INT-06 | KALLAN ! | Un joueur de la salle (QR code) modifie sa page et envoie, chiffrés, du texte invalide, de faux scores, des commandes, un prénom de 5 000 caractères et du HTML | 5 | la télé ne plante pas, aucun joueur modifié, aucun HTML interprété | télé stable, joueurs intacts, HTML non interprété ; 0 intrus ajouté(s) selon la règle d'arrivée du jeu | ✅ réussi | 2.5 s |  |  |
| PBA-INT-05 | PETIT BAC | Quelqu'un qui écoute le relais (sans la clé du QR code) publie « démarrer », de faux messages et de fausses connexions sur les sujets de la partie | 4 | rien n'est accepté : la partie reste dans le salon, la télé compte les refus | partie toujours dans le salon ; 1 fausse(s) connexion(s) et 2 message(s) inconnu(s) refusés ; les anciens messages en clair ne sont plus lus | ✅ réussi | 1.5 s |  |  |
| PBA-INT-01a | PETIT BAC | Écoute du relais pendant que les joueurs entrent en scannant le QR code | 4 | le code de la partie et les prénoms n'apparaissent nulle part sur le relais | 28 messages captés (hors messages de l'intrus), tous chiffrés ou de poignée de main ; sujets masqués (« petitbacjeu/v3/s/Et6NBbX9o4cjnYJNAiwahi/… ») ; ni code, ni prénom | ✅ réussi | 0 s |  |  |
| PBA-INT-02 | PETIT BAC | Un téléphone entre avec le code tapé à la main (sans QR code) | 4 | il entre normalement ; le code n'apparaît que sur le sujet de demande de clé, et rien n'y est lisible | entré (chemin « code ») ; le code apparaît sur 3 message(s) du sujet « petitbacjeu/v3/c/JDAQ/… » (demande de la clé de salle), contenu illisible. Risque restant : quelqu'un qui surveille le relais à ce moment pourrait entrer comme nouveau joueur, visible sur la télé | ✅ réussi | 1 s |  |  |
| PBA-INT-01b | PETIT BAC | Écoute du relais pendant la partie (distribution des secrets) | 4 | aucun message de jeu, aucun secret lisible sur le relais | 25 messages pendant la partie, aucun lisible ; secrets cherchés en vain : « REPONSESECRETE » | ✅ réussi | 8 s |  |  |
| PBA-INT-03 | PETIT BAC | Usurpation : un intrus qui connaît le code, puis un joueur de la salle (QR code), réclament l'identité de J01 en pleine partie | 6 | refusé : J01 garde sa place, les intrus ne reçoivent rien à son nom | les 2 intrus (chemins « code » et « qr ») sont refusés (2 refus d'identité par la télé) ; J01 garde sa place ; rien n'est envoyé aux intrus au nom de J01 | ✅ réussi | 3.3 s |  |  |
| PBA-INT-04 | PETIT BAC | Messages de J01 recopiés depuis le relais et renvoyés (rejeu), puis messages forgés au nom de J01 | 4 | tous refusés par la télé | 5 message(s) rejoué(s) : 8 refusé(s) (déjà reçus) ; 3 messages forgés : 3 refusés (illisibles) ; joueurs inchangés | ✅ réussi | 1.5 s |  |  |
| PBA-INT-06 | PETIT BAC | Un joueur de la salle (QR code) modifie sa page et envoie, chiffrés, du texte invalide, de faux scores, des commandes, un prénom de 5 000 caractères et du HTML | 5 | la télé ne plante pas, aucun joueur modifié, aucun HTML interprété | télé stable, joueurs intacts, HTML non interprété ; 0 intrus ajouté(s) selon la règle d'arrivée du jeu | ✅ réussi | 2.5 s |  |  |
| KIR-INT-05 | KIRUKKAL | Quelqu'un qui écoute le relais (sans la clé du QR code) publie « démarrer », de faux messages et de fausses connexions sur les sujets de la partie | 4 | rien n'est accepté : la partie reste dans le salon, la télé compte les refus | partie toujours dans le salon ; 1 fausse(s) connexion(s) et 2 message(s) inconnu(s) refusés ; les anciens messages en clair ne sont plus lus | ✅ réussi | 1.5 s |  |  |
| KIR-INT-01a | KIRUKKAL | Écoute du relais pendant que les joueurs entrent en scannant le QR code | 4 | le code de la partie et les prénoms n'apparaissent nulle part sur le relais | 28 messages captés (hors messages de l'intrus), tous chiffrés ou de poignée de main ; sujets masqués (« kirukkaljeu/v2/s/m4JTZKd_u5nUV62EY8Mrni/… ») ; ni code, ni prénom | ✅ réussi | 0 s |  |  |
| KIR-INT-02 | KIRUKKAL | Un téléphone entre avec le code tapé à la main (sans QR code) | 4 | il entre normalement ; le code n'apparaît que sur le sujet de demande de clé, et rien n'y est lisible | entré (chemin « code ») ; le code apparaît sur 3 message(s) du sujet « kirukkaljeu/v2/c/GTSF/… » (demande de la clé de salle), contenu illisible. Risque restant : quelqu'un qui surveille le relais à ce moment pourrait entrer comme nouveau joueur, visible sur la télé | ✅ réussi | 1.7 s |  |  |
| KIR-INT-01b | KIRUKKAL | Écoute du relais pendant la partie (distribution des secrets) | 4 | aucun message de jeu, aucun secret lisible sur le relais | 13 messages pendant la partie, aucun lisible ; secrets cherchés en vain : « Myrtille », « fruits:myrtille » | ✅ réussi | 2 s |  |  |
| KIR-INT-03 | KIRUKKAL | Usurpation : un intrus qui connaît le code, puis un joueur de la salle (QR code), réclament l'identité de J01 en pleine partie | 6 | refusé : J01 garde sa place, les intrus ne reçoivent rien à son nom | les 2 intrus (chemins « code » et « qr ») sont refusés (2 refus d'identité par la télé) ; J01 garde sa place ; rien n'est envoyé aux intrus au nom de J01 | ✅ réussi | 10.5 s |  |  |
| KIR-INT-04 | KIRUKKAL | Messages de J01 recopiés depuis le relais et renvoyés (rejeu), puis messages forgés au nom de J01 | 4 | tous refusés par la télé | 4 message(s) rejoué(s) : 4 refusé(s) (déjà reçus) ; 3 messages forgés : 3 refusés (illisibles) ; joueurs inchangés | ✅ réussi | 1.5 s |  |  |
| KIR-INT-06 | KIRUKKAL | Un joueur de la salle (QR code) modifie sa page et envoie, chiffrés, du texte invalide, de faux scores, des commandes, un prénom de 5 000 caractères et du HTML | 5 | la télé ne plante pas, aucun joueur modifié, aucun HTML interprété | télé stable, joueurs intacts, HTML non interprété ; 0 intrus ajouté(s) selon la règle d'arrivée du jeu | ✅ réussi | 2.5 s |  |  |
| BFG-INT-05 | BIBLE FAMILY | Quelqu'un qui écoute le relais (sans la clé du QR code) publie « démarrer », de faux messages et de fausses connexions sur les sujets de la partie | 4 | rien n'est accepté : la partie reste dans le salon, la télé compte les refus | partie toujours dans le salon ; 1 fausse(s) connexion(s) et 2 message(s) inconnu(s) refusés ; les anciens messages en clair ne sont plus lus | ✅ réussi | 1.5 s |  |  |
| BFG-INT-01a | BIBLE FAMILY | Écoute du relais pendant que les joueurs entrent en scannant le QR code | 4 | le code de la partie et les prénoms n'apparaissent nulle part sur le relais | 25 messages captés (hors messages de l'intrus), tous chiffrés ou de poignée de main ; sujets masqués (« biblefg/v2/s/RD_NpT5XO8IAgFKOpg0IHi/… ») ; ni code, ni prénom | ✅ réussi | 0 s |  |  |
| BFG-INT-02 | BIBLE FAMILY | Un téléphone entre avec le code tapé à la main (sans QR code) | 4 | il entre normalement ; le code n'apparaît que sur le sujet de demande de clé, et rien n'y est lisible | entré (chemin « code ») ; le code apparaît sur 2 message(s) du sujet « biblefg/v2/c/ZCGQ/… » (demande de la clé de salle), contenu illisible. Risque restant : quelqu'un qui surveille le relais à ce moment pourrait entrer comme nouveau joueur, visible sur la télé | ✅ réussi | 1.2 s |  |  |
| BFG-INT-01b | BIBLE FAMILY | Écoute du relais pendant la partie (distribution des secrets) | 4 | aucun message de jeu, aucun secret lisible sur le relais | 32 messages pendant la partie, aucun lisible | ✅ réussi | 5 s |  |  |
| BFG-INT-03 | BIBLE FAMILY | Usurpation : un intrus qui connaît le code, puis un joueur de la salle (QR code), réclament l'identité de J01 en pleine partie | 6 | refusé : J01 garde sa place, les intrus ne reçoivent rien à son nom | les 2 intrus (chemins « code » et « qr ») sont refusés (2 refus d'identité par la télé) ; J01 garde sa place ; rien n'est envoyé aux intrus au nom de J01 | ✅ réussi | 3.2 s |  |  |
| BFG-INT-04 | BIBLE FAMILY | Messages de J01 recopiés depuis le relais et renvoyés (rejeu), puis messages forgés au nom de J01 | 4 | tous refusés par la télé | 4 message(s) rejoué(s) : 4 refusé(s) (déjà reçus) ; 3 messages forgés : 3 refusés (illisibles) ; joueurs inchangés | ✅ réussi | 1.5 s |  |  |
| BFG-INT-06 | BIBLE FAMILY | Un joueur de la salle (QR code) modifie sa page et envoie, chiffrés, du texte invalide, de faux scores, des commandes, un prénom de 5 000 caractères et du HTML | 5 | la télé ne plante pas, aucun joueur modifié, aucun HTML interprété | télé stable, joueurs intacts, HTML non interprété ; 3 intrus ajouté(s) selon la règle d'arrivée du jeu | ✅ réussi | 2.5 s |  |  |

### Code d'accès et page de bienvenue

| ID | Jeu | Scénario | Joueurs | Résultat attendu | Résultat obtenu | Statut | Durée | Anomalie | Preuve |
|---|---|---|---|---|---|---|---|---|---|
| COD-01 | ACCÈS | Ouvrir le site (racine) sans session |  | logo CHUT-JEU, « BIENVENUE SUR CHUT-JEU », phrase, champ du code, bouton « ACCÉDER AUX JEUX », bouton afficher/masquer | page de bienvenue complète, afficher/masquer fonctionne | ✅ réussi | 2 s |  | [capture](tests/preuves/COD-01-bienvenue.jpg) |
| COD-02 | ACCÈS | Code faux |  | message clair, le code n'apparaît ni dans l'adresse, ni dans la console, ni dans le message, ni dans le stockage | « Ce code n'est pas le bon. Vérifiez-le et réessayez. » ; rien dans l'adresse, la console ni le stockage | ✅ réussi | 1.5 s |  | [capture](tests/preuves/COD-02-erreur.jpg) |
| COD-03 | ACCÈS | 5 codes faux puis encore 1 |  | après 5 erreurs : attente de 30 s avec compte à rebours, bouton désactivé, bon code refusé pendant l'attente ; attente doublée à l'erreur suivante | 5 erreurs → « Trop d'essais. Patientez 30 s avant de réessayer. » ; 6e → « Trop d'essais. Patientez 1 min 00 s avant de réessayer. » ; bon code ensuite accepté | ✅ réussi | 6.8 s |  | [capture](tests/preuves/COD-03-attente.jpg) |
| COD-04 | ACCÈS | Bon code tapé avec majuscules, accent, espaces en trop |  | « CHUT-JEU – CHOISIS TON ESPACE » : deux cartes Page 1 (5 jeux) et Page 2 (5 jeux), bouton de déconnexion ; seuls la version et la date de fin sont gardées | choix de l'espace affiché ; stockage = {v, exp} uniquement (12 h) | ✅ réussi | 1 s |  | [capture](tests/preuves/COD-04-espaces.jpg) |
| COD-05 | ACCÈS | Ouvrir jeux/ puis famille/ sans session, taper le code |  | renvoi vers la bienvenue, puis retour automatique sur la page demandée | jeux/ → bienvenue → jeux/ ; famille/ → bienvenue → famille/ ; destination inconnue ignorée | ✅ réussi | 2.9 s |  |  |
| COD-06 | ACCÈS | Se déconnecter depuis le choix de l'espace, puis rouvrir jeux/ |  | session effacée, retour à la bienvenue, jeux/ renvoie de nouveau vers la bienvenue | session effacée ; jeux/ de nouveau gardé | ✅ réussi | 0.8 s |  |  |
| COD-07 | ACCÈS | Session arrivée à son terme (12 h) ou date trafiquée (plus de 12 h) |  | la session n'est plus acceptée : bienvenue | session expirée et session trafiquée (400 jours) refusées | ✅ réussi | 1.3 s |  |  |
| COD-08 | ACCÈS | L'organisateur publie un nouveau code (version suivante) |  | les sessions ouvertes avec l'ancien code se ferment ; l'ancien code est refusé, le nouveau accepté | ancienne session fermée, ancien code refusé, nouveau code accepté | ✅ réussi | 1.7 s |  |  |
| COD-09 | ACCÈS | Appareil hors connexion, sans session, ouvre la Page 2 |  | la page s'ouvre sans code (jeux en famille jouables sans Internet) | Page 2 ouverte hors connexion sans code (comportement voulu, documenté) | ✅ réussi | 1.1 s |  |  |
| COD-10 | ACCÈS | QR codes et liens de Chut ! d'avant le déplacement (?p=CODE#k=…, ?local, ?soiree=…) |  | renvoyés vers chut/ avec les mêmes paramètres et la même clé | ?p=ABCD, ?local, ?p=WXYZ&local, ?tv=1&p=ABCD, ?soiree=… → chut/ (clé #k conservée) | ✅ réussi | 2.5 s |  |  |
| COD-11 | ACCÈS | Invité qui scanne un QR code ou ouvre un jeu sans session |  | le jeu s'ouvre directement (aucun code demandé aux invités) | 7 adresses de jeux ouvertes sans code | ✅ réussi | 2.1 s |  |  |
| COD-12 | ACCÈS | Page acces/nouveau-code.html : code au hasard, confirmation, texte à coller |  | texte avec version suivante, sel et empreinte ; l'empreinte correspond au code ; codes différents ou trop courts refusés ; le code n'est envoyé nulle part | version 8, empreinte vérifiée en dehors du navigateur ; code jamais envoyé | ✅ réussi | 0.8 s |  | [capture](tests/preuves/COD-12-nouveau-code.jpg) |
| COD-13 | ACCÈS | Bienvenue et choix de l'espace : télé 1920×1080, ordinateur 1366×768, téléphone portrait, paysage, petit téléphone |  | rien ne dépasse en largeur, bouton et champ visibles, cartes lisibles | tv, laptop, phone, landscape, small, tvPortrait : aucun débordement | ✅ réussi | 20.3 s |  |  |
| COD-14 | ACCÈS | Taper le code au clavier, Entrée ; flèches sur le choix de l'espace, Entrée |  | tout se fait sans souris | code + Entrée → espaces ; → → famille/ ; Entrée ouvre la Page 2 | ✅ réussi | 2.2 s |  |  |
| COD-15 | ACCÈS | Depuis jeux/ et famille/, lien « 🏠 Accueil » |  | retour au choix de l'espace (session ouverte), où se trouve la déconnexion | jeux/ → accueil, famille/ → accueil | ✅ réussi | 2 s |  |  |
| COD-16 | ACCÈS | acces/config.js introuvable |  | message clair sur la page de bienvenue, aucune erreur JavaScript | Le code d'accès n'est pas encore configuré sur ce site. | ✅ réussi | 0.6 s |  |  |

### Organisateur seul aux commandes : co-animateur, « Passer » (Chut !, Petit Bac)

| ID | Jeu | Scénario | Joueurs | Résultat attendu | Résultat obtenu | Statut | Durée | Anomalie | Preuve |
|---|---|---|---|---|---|---|---|---|---|
| ORG-CHU-01 | CHUT ! | Sans co-animateur : les téléphones n'ont pas de bouton « Lancer » ; un téléphone modifié envoie quand même « démarrer » | 3 | aucun bouton sur les téléphones ; la commande est ignorée par la télé | aucun bouton « Lancer » sur les 3 téléphones ; « démarrer » envoyé par un téléphone modifié : ignoré, partie toujours au salon | ✅ réussi | 1.5 s |  |  |
| ORG-CHU-02 | CHUT ! | La télé désigne J01 co-animateur ; J02 (non désigné) tente de lancer ; J01 lance depuis son téléphone | 3 | J01 voit 👑 et le bouton ; J02 refusé ; J01 lance | J01 co-animateur (👑 sur la télé et son téléphone) ; « démarrer » de J02 ignoré ; partie lancée par J01 (niveau 1) | ✅ réussi | 1.7 s |  |  |
| ORG-CHU-03 | CHUT ! | J01 et J02 sont prêts, J03 ne touche pas « Je suis prêt » ; on avance l'horloge de 45 s ; la télé touche « ⏭ Passer » | 3 | pas de bouton avant 45 s ; après : J03 mis prêt, il garde sa carte, la partie continue | aucun bouton avant 45 s ; un joueur ne peut pas mettre un autre prêt ; après 45 s : « ⏭ Passer » sous J03 seulement ; J03 prêt avec ses 1 carte(s), prévenu sur son téléphone ; compte à rebours lancé | ✅ réussi | 1.4 s |  |  |
| ORG-CHU-04 | CHUT ! | Niveau 1 réussi : J02 envoie « niveau suivant », puis le co-animateur J01 touche « Niveau suivant » | 3 | J02 ignoré ; J01 fait passer au niveau 2 ; J02 et J03 n'ont pas le bouton | « niveau suivant » de J02 ignoré ; niveau 2 lancé par J01 ; bouton absent chez J02 et J03 | ✅ réussi | 4.9 s |  |  |
| ORG-CHU-05 | CHUT ! | Partie perdue : J02 envoie « rejouer » ; la télé relance, puis retire le rôle de co-animateur (« Personne ») | 3 | J02 ignoré ; retour au salon par la télé ; J01 perd la couronne et le bouton | partie perdue ; « rejouer » de J02 ignoré ; la télé relance ; « Personne » choisi : J01 n'a plus ni couronne ni bouton | ✅ réussi | 11.2 s |  |  |
| ORG-PBA-01 | PETIT BAC | Sans co-animateur : un téléphone modifié envoie « démarrer » | 3 | pas de bouton sur les téléphones ; commande ignorée | aucun bouton « Démarrer » sur les téléphones ; « démarrer » envoyé par un téléphone modifié : ignoré | ✅ réussi | 1.5 s |  |  |
| ORG-PBA-02 | PETIT BAC | La télé désigne J01 co-animateur ; J01 démarre depuis son téléphone | 3 | J01 voit 👑 et le bouton ; la manche commence | J01 co-animateur (👑) ; manche lancée depuis son téléphone | ✅ réussi | 0.3 s |  |  |
| ORG-PBA-03 | PETIT BAC | Correction : J02 (non désigné) envoie « catégorie suivante » ; puis le co-animateur J01 avance | 3 | J02 ignoré ; J01 fait avancer la correction | « catégorie suivante » de J02 ignoré (catégorie 1 toujours affichée) ; J01 avance (catégorie 2) | ✅ réussi | 10.3 s |  |  |
| ORG-PBA-04 | PETIT BAC | La télé termine la correction ; podium : J02 envoie « rejouer » | 3 | J02 ignoré ; la télé (ou J01) garde la main | « rejouer » de J02 ignoré ; bouton « Rejouer » seulement chez le co-animateur J01 | ✅ réussi | 3.4 s |  |  |

### Page 2 : téléphones (QR, buzzers, mot secret, vidéo), modes de jeu, musique

| ID | Jeu | Scénario | Joueurs | Résultat attendu | Résultat obtenu | Statut | Durée | Anomalie | Preuve |
|---|---|---|---|---|---|---|---|---|---|
| TEL-01 | Page 2 | La télé affiche le QR code dès l'écran des joueurs ; un téléphone le suit et choisit son nom | 3 | QR + code sur la télé ; téléphone reconnu ; 📱 à côté du nom sur la télé | code MJBP, lien ?c=…#k=… ; Bruno reconnu, 📱 affiché | ✅ réussi | 1.7 s |  |  |
| TEL-02 | Page 2 | Un joueur absent de la liste s'ajoute depuis son téléphone | 2 | nouveau joueur dans la liste de la télé, téléphone prêt | Zoé ajoutée par son téléphone | ✅ réussi | 1.2 s |  |  |
| TEL-03 | Page 2 | 1 joueur = solo ; 5 joueurs « chacun pour soi » ; 17 joueurs = équipes obligatoires | 1 / 5 / 17 | solo : 1 score ; chacun pour soi : 5 scores ; 17 : équipes | 1 → solo (1) ; 5 → solo (5) ; 17 → equipes (4) | ✅ réussi | 4.3 s |  |  |
| TEL-04 | Logo Mystère | Chacun pour soi, 3 joueurs dont 2 avec téléphone : buzzer sur les téléphones, deux appuis en même temps | 3 | un seul buzz retenu ; les autres téléphones voient qui a buzzé ; points au bon joueur | Alice a buzzé en premier (2 appuis simultanés) ; scores 125/0/0 | ✅ réussi | 4.4 s |  |  |
| TEL-05 | Logo Mystère | Équipes : un téléphone pour l'équipe 1 et le téléphone personnel d'un joueur de l'équipe 2 | 4 | chaque téléphone buzze pour sa propre équipe | Chloé (téléphone perso) → équipe 2 ; téléphone d'équipe → équipe 1 (seconde chance), équipe bloquée sans buzzer | ✅ réussi | 4.1 s |  |  |
| TEL-06 | Le Grand Quiz | Équipes, un téléphone par équipe : l'équipe qui a la main répond A B C D sur son téléphone | 4 | seul le téléphone de l'équipe qui a la main propose les réponses ; la réponse touchée est jouée par la télé | réponse A fausse ; rebond de l'autre équipe sur son téléphone (3 réponses proposées) | ✅ réussi | 3.8 s |  |  |
| TEL-07 | Œil de Lynx | Chacun pour soi, 2 joueurs avec téléphone : buzz puis réponse A B C D sur le téléphone, jusqu'au podium | 2 | réponse jouée par la télé ; podium affiché sur les téléphones | 2 réponse(s) touchée(s) sur le téléphone ; podium sur le téléphone d'Alice : 🏆 🏆 Victoire ! 1er 🦊 Alice 325 2e 🐬 Bruno 0 | ✅ réussi | 23.3 s |  |  |
| TEL-08 | Devine-moi ! | Équipes, un téléphone par équipe : le mot à mimer s'affiche seulement sur le téléphone de l'équipe qui joue | 4 | mot absent de la télé, de l'autre téléphone et du relais (chiffré) ; « Trouvé » sur le téléphone donne les points | « Fromage » seulement sur le téléphone de l'équipe 1 (absent de la télé, de l'autre téléphone et du relais) ; Trouvé → 150/0 | ✅ réussi | 4.5 s |  |  |
| TEL-09 | Devine-moi ! | Chacun pour soi, 3 joueurs, un seul téléphone partagé : il affiche le mot de celui dont c'est le tour | 3 | « Passe le téléphone à … » puis mot sur le téléphone ; télé sans le mot | tour de Alice sur le téléphone partagé, « Pendaison de crémaillère » absent de la télé | ✅ réussi | 3.6 s |  |  |
| TEL-10 | Devine-moi ! | Manche Dessin : le joueur dessine sur son téléphone, le dessin apparaît en direct sur la télé ; chrono stable | 2 | traits visibles sur la télé ; le chrono du téléphone ne repart pas à zéro | 4265 points d'encre sur la télé ; chrono 105 → 97 s en 6,5 s | ✅ réussi | 12.4 s |  |  |
| TEL-11 | Page 2 | La télé passe de Devine-moi au Grand Quiz : le téléphone suit sans rescanner | 4 | même téléphone, même identité, nouveau jeu affiché, ancien écran privé effacé | code AUYR gardé ; 1 téléphone(s) revenu(s) sans rescanner | ✅ réussi | 0.8 s |  |  |
| TEL-12 | Devine-moi ! | Le téléphone du mimeur filme (fausse caméra) : la vidéo s'affiche sur la télé, puis se ferme à la fin du tour | 2 | vidéo « en direct » sur la télé ; fermée après « Trouvé » | vidéo en direct (WebRTC local), fermée à la fin du tour, caméra coupée | ✅ réussi | 6.2 s |  |  |
| TEL-13 | Page 2 | Un appareil qui a scanné le QR forge des messages : buzz hors buzzer, réponse d'un ancien écran, réponse à la place d'une autre équipe ; avec le code seul | 4 | tout est refusé ou ignoré ; avec le code seul, impossible de prendre l'identité d'un autre téléphone | buzz hors buzzer refusé ; réponse forgée (autre équipe, sans recevoir son écran privé) ignorée ; code seul : identité d'un autre téléphone refusée (compteur 📱 2 → 2) | ✅ réussi | 9.6 s |  |  |
| TEL-14 | Logo Mystère | La télé se met en pause pendant que le buzzer est ouvert | 2 | « Pause » sur le téléphone ; buzz refusé pendant la pause | pause affichée sur le téléphone, buzzer masqué puis revenu | ✅ réussi | 3.6 s |  |  |
| TEL-15 | Page 2 | « Jouer sans téléphone » puis télé sans Internet | 3 | aucune connexion au relais ; bouton pour réactiver ; sans Internet : message clair, jeu utilisable | réglage « sans téléphone » : aucune connexion au relais (ni MQTT ni canal chargés) ; sans Internet : message et partie lancée | ✅ réussi | 3.3 s |  |  |
| TEL-16 | Page 2 | Chaque jeu a sa musique ; bouton 🎵 ; Blind Test : musique coupée pendant les extraits | 2 | musique composée après le premier appui ; 🎵 la coupe et le choix est gardé ; Blind Test sans musique pendant la partie | logo-mystere ♪ ; blind-test ♪ ; coupée pendant le Blind Test ; grand-quiz ♪ ; 🎵 coupe et garde le choix ; devine-moi ♪ ; oeil-de-lynx ♪ | ✅ réussi | 9.8 s |  |  |
| TEL-17 | Page 2 | Manette sur petit écran (320 px), iPhone et téléphone en paysage | 2 | rien ne déborde, boutons assez grands | small 320×568 OK ; iphone 390×664 OK ; landscape 915×412 OK | ✅ réussi | 1.9 s |  |  |

### Correctifs du 19/12 : fermetures du salon, vote Kallan, trafic Kallan, dessins Kirukkal, Duel, écran allumé

| ID | Jeu | Scénario | Joueurs | Résultat attendu | Résultat obtenu | Statut | Durée | Anomalie | Preuve |
|---|---|---|---|---|---|---|---|---|---|
| COR-PBA-01 | PETIT BAC | Partie d'une manche jusqu'au podium, puis « Retour à l'accueil » sur la télé | 2 | les 2 téléphones affichent « Le salon a été fermé par l'organisateur » ; la télé revient à l'accueil de Petit Bac sans proposer de reprendre la partie | 2/2 téléphones sur « Le salon a été fermé par l'organisateur » en 0.2 s ; télé revenue à l'accueil de Petit Bac, pas de « Reprendre » | ✅ réussi | 13.3 s |  |  |
| COR-KIR-01 | KIRUKKAL | Partie complète jusqu'au classement final, puis la télé appuie deux fois sur 🚪 (en-tête) | 3 | les 3 téléphones affichent « Le salon a été fermé par l'organisateur » ; la télé revient à l'accueil de Kirukkal | 3/3 téléphones sur « Le salon a été fermé par l'organisateur » en 0.2 s ; télé revenue à l'accueil | ✅ réussi | 16.3 s |  |  |
| COR-KIR-02 | KIRUKKAL | Le téléphone de l'animateur (modifié) envoie « quit », « reset », « again », « stop », puis « pause » | 3 | les 4 premières commandes sont ignorées (partie et scores intacts) ; « pause » fonctionne | « quit » ×2, « reset », « again », « stop » ignorés (partie toujours en dessin, manche 1) ; « pause » acceptée | ✅ réussi | 5.8 s |  |  |
| COR-KIR-03 | KIRUKKAL | Duel à 6 joueurs en difficulté « Progression », partie complète | 6 | la télé affiche « Manche 1 / 3 », « 2 / 3 », « 3 / 3 » (jamais un numéro plus grand que le total) ; niveaux proposés croissants sans saut à 8 | affiché : Manche 1 / 3, Manche 2 / 3, Manche 3 / 3 ; niveaux proposés par manche : 1-1-2 \| 3-3-4 \| 6-6-7 | ✅ réussi | 18.3 s |  |  |
| COR-KIR-04 | KIRUKKAL | Le dessinateur trace 3 traits ; un devineur perd 2 traits (réseau) ; puis la télé perd le dernier trait du dessinateur | 3 | en moins de 10 s, le devineur récupère l'image complète ; puis le téléphone du dessinateur se recale sur l'image de la télé (la même pour tous) | image du devineur complétée en 2.3 s (3.42) ; trait manquant à la télé : dessinateur et devineur recalés sur l'image de la télé en 6.1 s (2.28) | ✅ réussi | 12.6 s |  |  |
| COR-KAL-01 | KALLAN ! | Un seul joueur vote (J01 vote contre J02), les 3 autres ne votent pas | 4 | J02 est éliminé (un seul vote suffit) ; aucun tirage au sort | J02 éliminé avec 1 vote sur 4 (phase « elim »), sans revote ni tirage au sort | ✅ réussi | 8.9 s |  |  |
| COR-KAL-02 | KALLAN ! | Égalité 1-1 (J01 → J02, J02 → J01), revote entre J01 et J02, encore égalité (J03 → J01, J04 → J02) | 4 | revote entre les deux ex æquo, puis « Personne n'est éliminé » et nouveau tour d'indices ; les 4 joueurs restent en jeu | revote entre J01 et J02, puis « Encore égalité ! Personne n'est éliminé » sur la télé et les téléphones ; tour 2 d'indices, 4 joueurs en jeu | ✅ réussi | 17.2 s |  |  |
| COR-KAL-03 | KALLAN ! | Personne ne vote, deux fois de suite | 4 | 1er vote vide : « Personne n'a voté ! On revote » entre tous ; 2e vote vide : personne n'est éliminé, nouveau tour d'indices | « Personne n'a voté ! On revote » entre les 4, puis personne n'est éliminé ; tour 2 d'indices, 4 joueurs en jeu | ✅ réussi | 17 s |  |  |
| COR-KAL-04 | KALLAN ! | État en deux parties (commune diffusée une fois + secrète par téléphone) ; puis la diffusion commune est coupée côté télé | 4 | chaque téléphone affiche son propre mot ; la partie commune ne contient aucun mot ni rôle caché ; diffusion coupée : les téléphones redemandent l'état complet et suivent la partie | 4/4 téléphones affichent leur propre mot ; 1 diffusion(s) commune(s) sans mot ni rôle caché ; diffusion coupée : les 4 téléphones passent au tour d'indices en 2.6 s grâce à l'état complet redemandé | ✅ réussi | 4.8 s |  |  |
| COR-KAL-05 | KALLAN ! | Salon sur une télé 1920 × 1080 : 8 puis 30 joueurs, annonces d'arrivée | 30 | rien à faire défiler, aucun avatar sous les boutons HOME / Terminer, annonces qui ne couvrent pas les réglages | 8 joueurs : 0 px à défiler, 0 avatar caché, 3 annonces hors des réglages ; 30 joueurs : 0 px à défiler, 0 avatar caché, 3 annonces hors des réglages | ✅ réussi | 7.9 s |  |  |
| COR-KAL-06 | KALLAN ! | Un téléphone entre dans le salon puis la partie démarre | 3 | le téléphone demande à garder l'écran allumé (comme Chut ! et Petit Bac) | demandes « garder l'écran allumé » par téléphone : 1, 1, 1 | ✅ réussi | 1.5 s |  |  |
| COR-BFG-01 | BIBLE FAMILY | Deux téléphones entrent dans la salle | 2 | chaque téléphone demande à garder l'écran allumé | demandes « garder l'écran allumé » par téléphone : 1, 1 | ✅ réussi | 1.6 s |  |  |

### Multi-écrans : télé, téléphones, tablette

| ID | Jeu | Scénario | Joueurs | Résultat attendu | Résultat obtenu | Statut | Durée | Anomalie | Preuve |
|---|---|---|---|---|---|---|---|---|---|
| CHU-ECR-TV-1920-S | CHUT ! | Écran télé, salon, TV 1920 × 1080 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/CHU-ECR-TV-1920-salon.jpg) |
| CHU-ECR-TV-1366-S | CHUT ! | Écran télé, salon, Ordinateur 1366 × 768 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/CHU-ECR-TV-1366-salon.jpg) |
| CHU-ECR-TV-PORT-S | CHUT ! | Écran télé, salon, TV diffusée depuis un téléphone en portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 320 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/CHU-ECR-TV-PORT-salon.jpg) |
| CHU-ECR-TV-PAYS-S | CHUT ! | Écran télé, salon, TV diffusée depuis un téléphone en paysage | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 196 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/CHU-ECR-TV-PAYS-salon.jpg) |
| CHU-ECR-TEL-PHON-S | CHUT ! | Téléphone joueur, salon, Android (Pixel 7) portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/CHU-ECR-TEL-phone-salon.jpg) |
| CHU-ECR-TEL-IPHO-S | CHUT ! | Téléphone joueur, salon, iPhone 13 portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/CHU-ECR-TEL-iphone-salon.jpg) |
| CHU-ECR-TEL-SMAL-S | CHUT ! | Téléphone joueur, salon, petit téléphone 320 × 568 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/CHU-ECR-TEL-small-salon.jpg) |
| CHU-ECR-TEL-LAND-S | CHUT ! | Téléphone joueur, salon, téléphone paysage 915 × 412 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/CHU-ECR-TEL-landscape-salon.jpg) |
| CHU-ECR-TEL-TABL-S | CHUT ! | Téléphone joueur, salon, tablette 820 × 1180 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/CHU-ECR-TEL-tablet-salon.jpg) |
| CHU-ECR-TV-1920-P | CHUT ! | Écran télé, partie, TV 1920 × 1080 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/CHU-ECR-TV-1920-partie.jpg) |
| CHU-ECR-TV-1366-P | CHUT ! | Écran télé, partie, Ordinateur 1366 × 768 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 12 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/CHU-ECR-TV-1366-partie.jpg) |
| CHU-ECR-TV-PORT-P | CHUT ! | Écran télé, partie, TV diffusée depuis un téléphone en portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 374 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/CHU-ECR-TV-PORT-partie.jpg) |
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
| KAL-ECR-TEL-PHON-S | KALLAN ! | Téléphone joueur, salon, Android (Pixel 7) portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 1165 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/KAL-ECR-TEL-phone-salon.jpg) |
| KAL-ECR-TEL-IPHO-S | KALLAN ! | Téléphone joueur, salon, iPhone 13 portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/KAL-ECR-TEL-iphone-salon.jpg) |
| KAL-ECR-TEL-SMAL-S | KALLAN ! | Téléphone joueur, salon, petit téléphone 320 × 568 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 109 px | ✅ réussi | 1 s |  | [capture](tests/preuves/KAL-ECR-TEL-small-salon.jpg) |
| KAL-ECR-TEL-LAND-S | KALLAN ! | Téléphone joueur, salon, téléphone paysage 915 × 412 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 149 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/KAL-ECR-TEL-landscape-salon.jpg) |
| KAL-ECR-TEL-TABL-S | KALLAN ! | Téléphone joueur, salon, tablette 820 × 1180 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/KAL-ECR-TEL-tablet-salon.jpg) |
| KAL-ECR-TV-1920-P | KALLAN ! | Écran télé, partie, TV 1920 × 1080 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/KAL-ECR-TV-1920-partie.jpg) |
| KAL-ECR-TV-1366-P | KALLAN ! | Écran télé, partie, Ordinateur 1366 × 768 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/KAL-ECR-TV-1366-partie.jpg) |
| KAL-ECR-TV-PORT-P | KALLAN ! | Écran télé, partie, TV diffusée depuis un téléphone en portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/KAL-ECR-TV-PORT-partie.jpg) |
| KAL-ECR-TV-PAYS-P | KALLAN ! | Écran télé, partie, TV diffusée depuis un téléphone en paysage | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.7 s |  | [capture](tests/preuves/KAL-ECR-TV-PAYS-partie.jpg) |
| KAL-ECR-TEL-PHON-P | KALLAN ! | Téléphone joueur, partie, Android (Pixel 7) portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.7 s |  | [capture](tests/preuves/KAL-ECR-TEL-phone-partie.jpg) |
| KAL-ECR-TEL-IPHO-P | KALLAN ! | Téléphone joueur, partie, iPhone 13 portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 91 px | ✅ réussi | 0.7 s |  | [capture](tests/preuves/KAL-ECR-TEL-iphone-partie.jpg) |
| KAL-ECR-TEL-SMAL-P | KALLAN ! | Téléphone joueur, partie, petit téléphone 320 × 568 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 115 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/KAL-ECR-TEL-small-partie.jpg) |
| KAL-ECR-TEL-LAND-P | KALLAN ! | Téléphone joueur, partie, téléphone paysage 915 × 412 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 378 px | ✅ réussi | 0.7 s |  | [capture](tests/preuves/KAL-ECR-TEL-landscape-partie.jpg) |
| KAL-ECR-TEL-TABL-P | KALLAN ! | Téléphone joueur, partie, tablette 820 × 1180 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.7 s |  | [capture](tests/preuves/KAL-ECR-TEL-tablet-partie.jpg) |
| PBA-ECR-TV-1920-S | PETIT BAC | Écran télé, salon, TV 1920 × 1080 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — 19 texte(s) de télé sous 1,6 % de la hauteur | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TV-1920-salon.jpg) |
| PBA-ECR-TV-1366-S | PETIT BAC | Écran télé, salon, Ordinateur 1366 × 768 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 335 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TV-1366-salon.jpg) |
| PBA-ECR-TV-PORT-S | PETIT BAC | Écran télé, salon, TV diffusée depuis un téléphone en portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 577 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TV-PORT-salon.jpg) |
| PBA-ECR-TV-PAYS-S | PETIT BAC | Écran télé, salon, TV diffusée depuis un téléphone en paysage | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 502 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TV-PAYS-salon.jpg) |
| PBA-ECR-TEL-PHON-S | PETIT BAC | Téléphone joueur, salon, Android (Pixel 7) portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TEL-phone-salon.jpg) |
| PBA-ECR-TEL-IPHO-S | PETIT BAC | Téléphone joueur, salon, iPhone 13 portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TEL-iphone-salon.jpg) |
| PBA-ECR-TEL-SMAL-S | PETIT BAC | Téléphone joueur, salon, petit téléphone 320 × 568 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 27 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TEL-small-salon.jpg) |
| PBA-ECR-TEL-LAND-S | PETIT BAC | Téléphone joueur, salon, téléphone paysage 915 × 412 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 54 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TEL-landscape-salon.jpg) |
| PBA-ECR-TEL-TABL-S | PETIT BAC | Téléphone joueur, salon, tablette 820 × 1180 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/PBA-ECR-TEL-tablet-salon.jpg) |
| PBA-ECR-TV-1920-P | PETIT BAC | Écran télé, partie, TV 1920 × 1080 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TV-1920-partie.jpg) |
| PBA-ECR-TV-1366-P | PETIT BAC | Écran télé, partie, Ordinateur 1366 × 768 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TV-1366-partie.jpg) |
| PBA-ECR-TV-PORT-P | PETIT BAC | Écran télé, partie, TV diffusée depuis un téléphone en portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 182 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TV-PORT-partie.jpg) |
| PBA-ECR-TV-PAYS-P | PETIT BAC | Écran télé, partie, TV diffusée depuis un téléphone en paysage | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TV-PAYS-partie.jpg) |
| PBA-ECR-TEL-PHON-P | PETIT BAC | Téléphone joueur, partie, Android (Pixel 7) portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 342 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TEL-phone-partie.jpg) |
| PBA-ECR-TEL-IPHO-P | PETIT BAC | Téléphone joueur, partie, iPhone 13 portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 517 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TEL-iphone-partie.jpg) |
| PBA-ECR-TEL-SMAL-P | PETIT BAC | Téléphone joueur, partie, petit téléphone 320 × 568 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 613 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/PBA-ECR-TEL-small-partie.jpg) |
| PBA-ECR-TEL-LAND-P | PETIT BAC | Téléphone joueur, partie, téléphone paysage 915 × 412 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 769 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TEL-landscape-partie.jpg) |
| PBA-ECR-TEL-TABL-P | PETIT BAC | Téléphone joueur, partie, tablette 820 × 1180 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/PBA-ECR-TEL-tablet-partie.jpg) |
| KIR-ECR-TV-1920-S | KIRUKKAL | Écran télé, salon, TV 1920 × 1080 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 14 px ; 81 texte(s) de télé sous 1,6 % de la hauteur | ✅ réussi | 1.1 s |  | [capture](tests/preuves/KIR-ECR-TV-1920-salon.jpg) |
| KIR-ECR-TV-1366-S | KIRUKKAL | Écran télé, salon, Ordinateur 1366 × 768 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 143 px | ✅ réussi | 1 s |  | [capture](tests/preuves/KIR-ECR-TV-1366-salon.jpg) |
| KIR-ECR-TV-PORT-S | KIRUKKAL | Écran télé, salon, TV diffusée depuis un téléphone en portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 2349 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/KIR-ECR-TV-PORT-salon.jpg) |
| KIR-ECR-TV-PAYS-S | KIRUKKAL | Écran télé, salon, TV diffusée depuis un téléphone en paysage | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 464 px | ✅ réussi | 1 s |  | [capture](tests/preuves/KIR-ECR-TV-PAYS-salon.jpg) |
| KIR-ECR-TEL-PHON-S | KIRUKKAL | Téléphone joueur, salon, Android (Pixel 7) portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1 s |  | [capture](tests/preuves/KIR-ECR-TEL-phone-salon.jpg) |
| KIR-ECR-TEL-IPHO-S | KIRUKKAL | Téléphone joueur, salon, iPhone 13 portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1 s |  | [capture](tests/preuves/KIR-ECR-TEL-iphone-salon.jpg) |
| KIR-ECR-TEL-SMAL-S | KIRUKKAL | Téléphone joueur, salon, petit téléphone 320 × 568 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1.1 s |  | [capture](tests/preuves/KIR-ECR-TEL-small-salon.jpg) |
| KIR-ECR-TEL-LAND-S | KIRUKKAL | Téléphone joueur, salon, téléphone paysage 915 × 412 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1 s |  | [capture](tests/preuves/KIR-ECR-TEL-landscape-salon.jpg) |
| KIR-ECR-TEL-TABL-S | KIRUKKAL | Téléphone joueur, salon, tablette 820 × 1180 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1.1 s |  | [capture](tests/preuves/KIR-ECR-TEL-tablet-salon.jpg) |
| KIR-ECR-TV-1920-P | KIRUKKAL | Écran télé, partie, TV 1920 × 1080 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1 s |  | [capture](tests/preuves/KIR-ECR-TV-1920-partie.jpg) |
| KIR-ECR-TV-1366-P | KIRUKKAL | Écran télé, partie, Ordinateur 1366 × 768 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1.1 s |  | [capture](tests/preuves/KIR-ECR-TV-1366-partie.jpg) |
| KIR-ECR-TV-PORT-P | KIRUKKAL | Écran télé, partie, TV diffusée depuis un téléphone en portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 185 px | ✅ réussi | 1 s |  | [capture](tests/preuves/KIR-ECR-TV-PORT-partie.jpg) |
| KIR-ECR-TV-PAYS-P | KIRUKKAL | Écran télé, partie, TV diffusée depuis un téléphone en paysage | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1 s |  | [capture](tests/preuves/KIR-ECR-TV-PAYS-partie.jpg) |
| KIR-ECR-TEL-PHON-P | KIRUKKAL | Téléphone joueur, partie, Android (Pixel 7) portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1.1 s |  | [capture](tests/preuves/KIR-ECR-TEL-phone-partie.jpg) |
| KIR-ECR-TEL-IPHO-P | KIRUKKAL | Téléphone joueur, partie, iPhone 13 portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1 s |  | [capture](tests/preuves/KIR-ECR-TEL-iphone-partie.jpg) |
| KIR-ECR-TEL-SMAL-P | KIRUKKAL | Téléphone joueur, partie, petit téléphone 320 × 568 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1.2 s |  | [capture](tests/preuves/KIR-ECR-TEL-small-partie.jpg) |
| KIR-ECR-TEL-LAND-P | KIRUKKAL | Téléphone joueur, partie, téléphone paysage 915 × 412 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1 s |  | [capture](tests/preuves/KIR-ECR-TEL-landscape-partie.jpg) |
| KIR-ECR-TEL-TABL-P | KIRUKKAL | Téléphone joueur, partie, tablette 820 × 1180 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 1 s |  | [capture](tests/preuves/KIR-ECR-TEL-tablet-partie.jpg) |
| BFG-ECR-TV-1920-S | BIBLE FAMILY | Écran télé, salon, TV 1920 × 1080 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — 17 texte(s) de télé sous 1,6 % de la hauteur | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TV-1920-salon.jpg) |
| BFG-ECR-TV-1366-S | BIBLE FAMILY | Écran télé, salon, Ordinateur 1366 × 768 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 143 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/BFG-ECR-TV-1366-salon.jpg) |
| BFG-ECR-TV-PORT-S | BIBLE FAMILY | Écran télé, salon, TV diffusée depuis un téléphone en portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 914 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TV-PORT-salon.jpg) |
| BFG-ECR-TV-PAYS-S | BIBLE FAMILY | Écran télé, salon, TV diffusée depuis un téléphone en paysage | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 902 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/BFG-ECR-TV-PAYS-salon.jpg) |
| BFG-ECR-TEL-PHON-S | BIBLE FAMILY | Téléphone joueur, salon, Android (Pixel 7) portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TEL-phone-salon.jpg) |
| BFG-ECR-TEL-IPHO-S | BIBLE FAMILY | Téléphone joueur, salon, iPhone 13 portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TEL-iphone-salon.jpg) |
| BFG-ECR-TEL-SMAL-S | BIBLE FAMILY | Téléphone joueur, salon, petit téléphone 320 × 568 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TEL-small-salon.jpg) |
| BFG-ECR-TEL-LAND-S | BIBLE FAMILY | Téléphone joueur, salon, téléphone paysage 915 × 412 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TEL-landscape-salon.jpg) |
| BFG-ECR-TEL-TABL-S | BIBLE FAMILY | Téléphone joueur, salon, tablette 820 × 1180 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TEL-tablet-salon.jpg) |
| BFG-ECR-TV-1920-P | BIBLE FAMILY | Écran télé, partie, TV 1920 × 1080 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — 1 texte(s) de télé sous 1,6 % de la hauteur | ✅ réussi | 1 s |  | [capture](tests/preuves/BFG-ECR-TV-1920-partie.jpg) |
| BFG-ECR-TV-1366-P | BIBLE FAMILY | Écran télé, partie, Ordinateur 1366 × 768 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/BFG-ECR-TV-1366-partie.jpg) |
| BFG-ECR-TV-PORT-P | BIBLE FAMILY | Écran télé, partie, TV diffusée depuis un téléphone en portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/BFG-ECR-TV-PORT-partie.jpg) |
| BFG-ECR-TV-PAYS-P | BIBLE FAMILY | Écran télé, partie, TV diffusée depuis un téléphone en paysage | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/BFG-ECR-TV-PAYS-partie.jpg) |
| BFG-ECR-TEL-PHON-P | BIBLE FAMILY | Téléphone joueur, partie, Android (Pixel 7) portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TEL-phone-partie.jpg) |
| BFG-ECR-TEL-IPHO-P | BIBLE FAMILY | Téléphone joueur, partie, iPhone 13 portrait | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/BFG-ECR-TEL-iphone-partie.jpg) |
| BFG-ECR-TEL-SMAL-P | BIBLE FAMILY | Téléphone joueur, partie, petit téléphone 320 × 568 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 13 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TEL-small-partie.jpg) |
| BFG-ECR-TEL-LAND-P | BIBLE FAMILY | Téléphone joueur, partie, téléphone paysage 915 × 412 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 124 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TEL-landscape-partie.jpg) |
| BFG-ECR-TEL-TABL-P | BIBLE FAMILY | Téléphone joueur, partie, tablette 820 × 1180 | 8 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.9 s |  | [capture](tests/preuves/BFG-ECR-TEL-tablet-partie.jpg) |
| ACC-ECR-1920 | ACCUEIL | Accueil des jeux, TV 1920 × 1080 |  | les 5 jeux et la soirée visibles, aucun débordement | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/ACC-ECR-1920.jpg) |
| ACC-ECR-1366 | ACCUEIL | Accueil des jeux, Ordinateur 1366 × 768 |  | les 5 jeux et la soirée visibles, aucun débordement | sans débordement, boutons atteignables — défilement vertical 432 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/ACC-ECR-1366.jpg) |
| ACC-ECR-PORT | ACCUEIL | Accueil des jeux, TV diffusée depuis un téléphone en portrait |  | les 5 jeux et la soirée visibles, aucun débordement | sans débordement, boutons atteignables — défilement vertical 1021 px | ✅ réussi | 0.7 s |  | [capture](tests/preuves/ACC-ECR-PORT.jpg) |
| ACC-ECR-PAYS | ACCUEIL | Accueil des jeux, TV diffusée depuis un téléphone en paysage |  | les 5 jeux et la soirée visibles, aucun débordement | sans débordement, boutons atteignables — défilement vertical 261 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/ACC-ECR-PAYS.jpg) |
| SOI-ECR-TV-1920-salon | SOIRÉE | Écran télé, salon, TV 1920 × 1080 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 211 px ; 20 texte(s) de télé sous 1,6 % de la hauteur | ✅ réussi | 1 s |  | [capture](tests/preuves/SOI-ECR-TV-1920-salon.jpg) |
| SOI-ECR-TV-1366-salon | SOIRÉE | Écran télé, salon, Ordinateur 1366 × 768 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 313 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/SOI-ECR-TV-1366-salon.jpg) |
| SOI-ECR-TV-PORT-salon | SOIRÉE | Écran télé, salon, TV diffusée depuis un téléphone en portrait | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 1238 px | ✅ réussi | 0.9 s |  | [capture](tests/preuves/SOI-ECR-TV-PORT-salon.jpg) |
| SOI-ECR-TV-PAYS-salon | SOIRÉE | Écran télé, salon, TV diffusée depuis un téléphone en paysage | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 906 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/SOI-ECR-TV-PAYS-salon.jpg) |
| SOI-ECR-TEL-PHON-salon | SOIRÉE | Téléphone joueur, salon, Android (Pixel 7) portrait | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.8 s |  | [capture](tests/preuves/SOI-ECR-TEL-phone-salon.jpg) |
| SOI-ECR-TEL-SMAL-salon | SOIRÉE | Téléphone joueur, salon, petit téléphone 320 × 568 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 290 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.9 s |  | [capture](tests/preuves/SOI-ECR-TEL-small-salon.jpg) |
| SOI-ECR-TEL-LAND-salon | SOIRÉE | Téléphone joueur, salon, téléphone paysage 915 × 412 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 373 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.8 s |  | [capture](tests/preuves/SOI-ECR-TEL-landscape-salon.jpg) |
| SOI-ECR-TEL-TABL-salon | SOIRÉE | Téléphone joueur, salon, tablette 820 × 1180 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.8 s |  | [capture](tests/preuves/SOI-ECR-TEL-tablet-salon.jpg) |
| SOI-ECR-TV-1920-annonce | SOIRÉE | Écran télé, annonce, TV 1920 × 1080 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TV-1920-annonce.jpg) |
| SOI-ECR-TV-1366-annonce | SOIRÉE | Écran télé, annonce, Ordinateur 1366 × 768 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TV-1366-annonce.jpg) |
| SOI-ECR-TV-PORT-annonce | SOIRÉE | Écran télé, annonce, TV diffusée depuis un téléphone en portrait | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TV-PORT-annonce.jpg) |
| SOI-ECR-TV-PAYS-annonce | SOIRÉE | Écran télé, annonce, TV diffusée depuis un téléphone en paysage | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 24 px | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TV-PAYS-annonce.jpg) |
| SOI-ECR-TEL-PHON-annonce | SOIRÉE | Téléphone joueur, annonce, Android (Pixel 7) portrait | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TEL-phone-annonce.jpg) |
| SOI-ECR-TEL-SMAL-annonce | SOIRÉE | Téléphone joueur, annonce, petit téléphone 320 × 568 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.8 s |  | [capture](tests/preuves/SOI-ECR-TEL-small-annonce.jpg) |
| SOI-ECR-TEL-LAND-annonce | SOIRÉE | Téléphone joueur, annonce, téléphone paysage 915 × 412 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 36 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TEL-landscape-annonce.jpg) |
| SOI-ECR-TEL-TABL-annonce | SOIRÉE | Téléphone joueur, annonce, tablette 820 × 1180 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TEL-tablet-annonce.jpg) |
| SOI-ECR-TV-1920-classement | SOIRÉE | Écran télé, classement, TV 1920 × 1080 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TV-1920-classement.jpg) |
| SOI-ECR-TV-1366-classement | SOIRÉE | Écran télé, classement, Ordinateur 1366 × 768 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | ✅ réussi | 0.8 s |  | [capture](tests/preuves/SOI-ECR-TV-1366-classement.jpg) |
| SOI-ECR-TV-PORT-classement | SOIRÉE | Écran télé, classement, TV diffusée depuis un téléphone en portrait | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 220 px | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TV-PORT-classement.jpg) |
| SOI-ECR-TV-PAYS-classement | SOIRÉE | Écran télé, classement, TV diffusée depuis un téléphone en paysage | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 167 px | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TV-PAYS-classement.jpg) |
| SOI-ECR-TEL-PHON-classement | SOIRÉE | Téléphone joueur, classement, Android (Pixel 7) portrait | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 309 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TEL-phone-classement.jpg) |
| SOI-ECR-TEL-SMAL-classement | SOIRÉE | Téléphone joueur, classement, petit téléphone 320 × 568 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 599 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.8 s |  | [capture](tests/preuves/SOI-ECR-TEL-small-classement.jpg) |
| SOI-ECR-TEL-LAND-classement | SOIRÉE | Téléphone joueur, classement, téléphone paysage 915 × 412 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 358 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TEL-landscape-classement.jpg) |
| SOI-ECR-TEL-TABL-classement | SOIRÉE | Téléphone joueur, classement, tablette 820 × 1180 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TEL-tablet-classement.jpg) |
| SOI-ECR-TV-1920-podium | SOIRÉE | Écran télé, podium, TV 1920 × 1080 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 64 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/SOI-ECR-TV-1920-podium.jpg) |
| SOI-ECR-TV-1366-podium | SOIRÉE | Écran télé, podium, Ordinateur 1366 × 768 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 125 px | ✅ réussi | 0.8 s |  | [capture](tests/preuves/SOI-ECR-TV-1366-podium.jpg) |
| SOI-ECR-TV-PORT-podium | SOIRÉE | Écran télé, podium, TV diffusée depuis un téléphone en portrait | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 477 px | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TV-PORT-podium.jpg) |
| SOI-ECR-TV-PAYS-podium | SOIRÉE | Écran télé, podium, TV diffusée depuis un téléphone en paysage | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 327 px | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TV-PAYS-podium.jpg) |
| SOI-ECR-TEL-PHON-podium | SOIRÉE | Téléphone joueur, podium, Android (Pixel 7) portrait | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 277 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TEL-phone-podium.jpg) |
| SOI-ECR-TEL-SMAL-podium | SOIRÉE | Téléphone joueur, podium, petit téléphone 320 × 568 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 541 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TEL-small-podium.jpg) |
| SOI-ECR-TEL-LAND-podium | SOIRÉE | Téléphone joueur, podium, téléphone paysage 915 × 412 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 327 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TEL-landscape-podium.jpg) |
| SOI-ECR-TEL-TABL-podium | SOIRÉE | Téléphone joueur, podium, tablette 820 × 1180 | 20 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | ✅ réussi | 0.7 s |  | [capture](tests/preuves/SOI-ECR-TEL-tablet-podium.jpg) |
| ALL-ECR-OLD | TOUS | Téléphone ancien ou navigateur moins récent (Safari iOS réel, Android ancien) |  | jeu utilisable | NON EXÉCUTÉ : l'environnement de test ne dispose que de Chromium récent. À vérifier sur de vrais appareils. | ⬜ non exécuté | 0 s |  |  |

### Endurance : parties enchaînées

| ID | Jeu | Scénario | Joueurs | Résultat attendu | Résultat obtenu | Statut | Durée | Anomalie | Preuve |
|---|---|---|---|---|---|---|---|---|---|
| CHU-END-01 | CHUT ! | Parties enchaînées dans la même salle pendant 11 min, avec incidents (téléphone rechargé, coupé 8 s, télé rechargée) | 5 | toutes les parties vont au bout, aucun joueur perdu ni en double, aucune erreur JavaScript | 6 parties réussies, 0 échouées, 3 incidents provoqués ; mémoire de la télé 15 → 15 Mo au plus haut | ✅ réussi | 633 s |  | `tests/results/endurance.json` |
| KAL-END-01 | KALLAN ! | Parties enchaînées dans la même salle pendant 11 min, avec incidents (téléphone rechargé, coupé 8 s, télé rechargée) | 5 | toutes les parties vont au bout, aucun joueur perdu ni en double, aucune erreur JavaScript | 6 parties réussies, 0 échouées, 3 incidents provoqués ; mémoire de la télé 15 → 15 Mo au plus haut | ✅ réussi | 633 s |  | `tests/results/endurance.json` |
| PBA-END-01 | PETIT BAC | Parties enchaînées dans la même salle pendant 11 min, avec incidents (téléphone rechargé, coupé 8 s, télé rechargée) | 5 | toutes les parties vont au bout, aucun joueur perdu ni en double, aucune erreur JavaScript | 5 parties réussies, 0 échouées, 2 incidents provoqués ; mémoire de la télé 15 → 15 Mo au plus haut | ✅ réussi | 633 s |  | `tests/results/endurance.json` |
| KIR-END-01 | KIRUKKAL | Parties enchaînées dans la même salle pendant 11 min, avec incidents (téléphone rechargé, coupé 8 s, télé rechargée) | 5 | toutes les parties vont au bout, aucun joueur perdu ni en double, aucune erreur JavaScript | 5 parties réussies, 0 échouées, 2 incidents provoqués ; mémoire de la télé 18 → 18 Mo au plus haut | ✅ réussi | 633 s |  | `tests/results/endurance.json` |
| BFG-END-01 | BIBLE FAMILY | Parties enchaînées dans la même salle pendant 11 min, avec incidents (téléphone rechargé, coupé 8 s, télé rechargée) | 5 | toutes les parties vont au bout, aucun joueur perdu ni en double, aucune erreur JavaScript | 5 parties réussies, 0 échouées, 2 incidents provoqués ; mémoire de la télé 18 → 18 Mo au plus haut | ✅ réussi | 633 s |  | `tests/results/endurance.json` |
| ALL-END-01 | TOUS | Durée d'endurance réellement tenue (demandée : 10 min) | 25 | 10 minutes de jeu continu | 10.5 minutes, 27 parties, 6 tours des 5 jeux ; 15268 messages et 12 Mo sur le relais 1 | ✅ réussi | 633 s |  | `tests/results/endurance.json` |
| ALL-END-02 | TOUS | Erreurs JavaScript pendant toute la durée | 25 | aucune | aucune | ✅ réussi | 633 s |  | `tests/results/endurance.json` |

### Règles des jeux et brique de présence

Scripts repris des livraisons précédentes (`tests/regles/`) et tests propres à Kirukkal (`kirukkal/tests/`) et à Bible Family Games (`bible-games/tests/`), écrits par les fils de ces jeux. Chaque ligne est une vérification réellement exécutée.

<details><summary><b>regles-absent30</b> : 3 / 3 réussies (39.3 s, 2026-12-18 14:48 UTC)</summary>

- ✅ kirukkal : dessinateur trouvé
- ✅ kirukkal : dessinateur absent → tour passé après ~30 s (vu à 30.2 s)
- ✅ kirukkal : aucune erreur JavaScript ()

</details>

<details><summary><b>regles-chut</b> : 13 / 13 réussies (18.3 s, 2026-12-18 14:49 UTC)</summary>

- ✅ Chut ! : la télé crée une partie (code VQHP)
- ✅ Chut ! : QR code affiché
- ✅ Chut ! : 3 téléphones connectés visibles sur la télé
- ✅ Chut ! : pas de bouton « Lancer » sur un téléphone non désigné (seul l'organisateur lance)
- ✅ Chut ! : la télé désigne Papa co-animateur 👑, il reçoit le bouton « Lancer »
- ✅ Chut ! : niveau 1, une carte par joueur [[86],[90],[56]]
- ✅ Chut ! : niveau 1 réussi en posant les cartes dans l'ordre
- ✅ Chut ! : niveau 2, deux cartes par joueur
- ✅ Chut ! : carte posée trop tôt → vie perdue, manche relancée (« Oups ! Une vie de perdue. Plus de cartes pour toi Les autres »)
- ✅ Chut ! : aucun « undefined/NaN » à l'écran de la télé
- ✅ Chut ! : « Reprendre la partie » proposé après rechargement de la télé
- ✅ Chut ! : partie reprise sur la télé
- ✅ Chut ! : aucune erreur JavaScript ()

</details>

<details><summary><b>regles-grace</b> : 10 / 10 réussies (129.3 s, 2026-12-18 14:51 UTC)</summary>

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

<details><summary><b>regles-home</b> : 48 / 48 réussies (85.3 s, 2026-12-18 14:52 UTC)</summary>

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

<details><summary><b>regles-hub</b> : 27 / 27 réussies (25 s, 2026-12-18 14:53 UTC)</summary>

- ✅ Accueil tv : pas de débordement horizontal
- ✅ Accueil tv : aucune erreur JS
- ✅ Accueil tel-paysage : pas de débordement horizontal
- ✅ Accueil tel-paysage : aucune erreur JS
- ✅ Accueil tel-portrait : pas de débordement horizontal
- ✅ Accueil tel-portrait : aucune erreur JS
- ✅ Accueil tv-portrait : pas de débordement horizontal
- ✅ Accueil tv-portrait : aucune erreur JS
- ✅ Accueil : la carte chut ouvre /chut/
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

<details><summary><b>regles-kallan</b> : 10 / 10 réussies (19.8 s, 2026-12-18 14:53 UTC)</summary>

- ✅ Kallan ! : la télé crée une partie (code DVUN)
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

<details><summary><b>regles-kirukkal</b> : 12 / 12 réussies (17.3 s, 2026-12-18 14:53 UTC)</summary>

- ✅ Kirukkal ! : la télé crée une partie (code JDNZ)
- ✅ Kirukkal ! : QR code affiché
- ✅ Kirukkal ! : 3 joueurs visibles sur la télé
- ✅ Kirukkal ! : un dessinateur reçoit le choix de mots (Arun)
- ✅ Kirukkal ! : les autres téléphones ne voient pas les mots proposés
- ✅ Kirukkal ! : le dessinateur voit son mot (« Hibou »)
- ✅ Kirukkal ! : le mot n'apparaît pas sur la télé
- ✅ Kirukkal ! : le dessin du téléphone apparaît sur la télé (5457 pixels)
- ✅ Kirukkal ! : bonne réponse → points pour celui qui devine et pour le dessinateur ; la mauvaise réponse ne rapporte rien
- ✅ Kirukkal ! : aucun « undefined/NaN » sur la télé
- ✅ Kirukkal ! : télé rechargée → partie reprise
- ✅ Kirukkal ! : aucune erreur JavaScript ()

</details>

<details><summary><b>regles-lots345</b> : 44 / 44 réussies (208.7 s, 2026-12-18 14:57 UTC)</summary>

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

<details><summary><b>regles-petitbac</b> : 9 / 9 réussies (61.1 s, 2026-12-18 14:59 UTC)</summary>

- ✅ Petit Bac : la télé crée une partie via un vrai relais MQTT local (code HAFH)
- ✅ Petit Bac : QR code affiché
- ✅ Petit Bac : 3 joueurs (3 navigateurs séparés) visibles sur la télé
- ✅ Petit Bac : lettre J tirée, 8 catégories sur chaque téléphone
- ✅ Petit Bac : STOP d'un joueur arrête la manche sur les autres téléphones
- ✅ Petit Bac : scores corrects (doublon = 5, unique = 10, vide = 0) attendus {"Papa":75,"Léa":75,"Arun":70}
- ✅ Petit Bac : aucun « undefined/NaN » sur la télé
- ✅ Petit Bac : « Reprendre la partie » après rechargement de la télé
- ✅ Petit Bac : aucune erreur JavaScript ()

</details>

<details><summary><b>regles-presence</b> : 65 / 65 réussies (130.3 s, 2026-12-18 15:01 UTC)</summary>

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

<details><summary><b>regles-midgame</b> : 10 / 10 réussies (80.7 s, 2026-12-18 15:03 UTC)</summary>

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

<details><summary><b>kirukkal-niveaux</b> : 28 / 28 réussies (73 s, 2026-12-18 15:54 UTC)</summary>

- ✅ KIR-D01 base de mots sans erreur (0 erreur(s))
- ✅ KIR-D02 au moins 1 000 mots (1526)
- ✅ KIR-D03 au moins 60 mots dans chacun des 8 niveaux (98, 206, 324, 309, 258, 162, 104, 65)
- ✅ KIR-D04 aucune traduction tamoule marquée « validée » sans relecture (1526 à relire, 0 validées)
- ✅ KIR-N01 réglage « Difficulté » : mélange, progression et 8 niveaux (10 choix)
- ✅ KIR-N02 niveau 5 choisi : les trois mots proposés sont de niveau 5 (5, 5, 5)
- ✅ KIR-N03 le dessinateur voit le niveau et le multiplicateur de points (« Niv. 5 · Difficile · ×1,5 »)
- ✅ KIR-N04 la télé affiche la catégorie et le niveau du mot en cours, sans le mot
- ✅ KIR-N05 mélange : un mot des niveaux 1-3, un des niveaux 4-5, un des niveaux 6-8 (3, 4, 8)
- ✅ KIR-N06 mode Enfants : uniquement des mots de niveau 1 ou 2 (1, 2, 2)
- ✅ KIR-N07 partie complète de 6 manches jouée jusqu'au classement (6 manches)
- ✅ KIR-N08 progression : le niveau monte au fil des manches (1 → 2 → 3 → 5 → 6 → 7, attendu 1 → 2 → 3 → 5 → 6 → 7)
- ✅ KIR-N09 progression : deux mots du niveau en cours et un mot du niveau suivant
- ✅ KIR-N10 aucun mot répété dans la partie (Fourchette, Trottinette, Chaussette trouée, Sigiriya, Imagination, Secret de grand-mère)
- ✅ KIR-N11 scores cohérents en fin de partie (Papa 815, Léa 415, Arun 155)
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

<details><summary><b>bible-quiz</b> : 83 / 83 réussies (105 s, 2026-12-18 16:03 UTC)</summary>

- ✅ création de salle : code EEHQ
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
- ✅ Q1 : explication + référence (Matthieu 4.18) envoyées après la révélation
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
- ✅ Q2 : explication + référence (Luc 10.38-42) envoyées après la révélation
- ✅ Q3 (qcm) : bonne réponse cachée aux téléphones
- ✅ Q3 : Mamie bonne réponse comptée correctement
- ✅ Q3 : Papa bonne réponse comptée correctement
- ✅ Q3 : Léa bonne réponse comptée correctement
- ✅ Q3 : Arun mauvaise réponse comptée correctement
- ✅ Q3 : Priya mauvaise réponse comptée correctement
- ✅ Q3 : Tom sans réponse comptée correctement
- ✅ Q3 : réponse envoyée deux fois → seule la première compte
- ✅ Q3 : points de la bonne réponse dans le barème (150)
- ✅ Q3 : réponse tardive ignorée
- ✅ Q3 : explication + référence (Juges 7.3-7) envoyées après la révélation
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
- ✅ Q4 : explication + référence (Matthieu 27.20-21) envoyées après la révélation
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
- ✅ Q5 : explication + référence (Ésaïe 6.8) envoyées après la révélation
- ✅ fin de partie : écran final
- ✅ score final de Mamie = 900 (attendu 900)
- ✅ score final de Papa = 895 (attendu 895)
- ✅ score final de Léa = 875 (attendu 875)
- ✅ score final de Arun = 0 (attendu 0)
- ✅ score final de Priya = 0 (attendu 0)
- ✅ score final de Tom = 0 (attendu 0)
- ✅ égalité de scores : même place au classement [["Mamie",900,1],["Papa",895,2],["Léa",875,3],["Arun",0,4],["Priya",0,4],["Tom",0,4]]
- ✅ points par équipe = somme des joueurs : 900 / 1770
- ✅ partie enregistrée dans les classements
- ✅ Rejouer : la langue est redemandée avant la nouvelle partie
- ✅ TV rechargée : même salle, partie reprise, 6 téléphones reconnectés
- ✅ TV rechargée : la partie reprend en pause
- ✅ retrait d'un joueur par l'animateur
- ✅ TV affichée sur un écran 390×844 sans débordement horizontal
- ✅ TV affichée sur un écran 844×390 sans débordement horizontal

</details>

<details><summary><b>bible-contenus</b> : 0 / 0 réussies (0.1 s, 2026-12-18 16:03 UTC)</summary>



</details>

<details><summary><b>kirukkal-mots</b> : 0 / 0 réussies (0 s, 2026-12-18 16:03 UTC)</summary>



</details>

<details><summary><b>bible</b> : 428 / 428 réussies (442.4 s, 2026-12-18 16:35 UTC)</summary>

- ✅ salon créé : QSES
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
- ✅ HOME téléphone : retour à l'accueil général des jeux (jeux/, ou bienvenue pour un invité sans code)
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

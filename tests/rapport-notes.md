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

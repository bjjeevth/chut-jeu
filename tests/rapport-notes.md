## Ce que les tests ont appris

### Vrais défauts trouvés et corrigés

- **« Quitter » puis « Revenir » aussitôt** (Chut !, Kallan !, Petit Bac, Bible Family Games) : la télé voyait le joueur « déconnecté » alors que son téléphone affichait le jeu. Trouvé par les tests de résistance `*-RES-07` et `*-RES-08`, corrigé, tests rejoués avec succès.
- **Soirée** : placement en équipe, pastille qui cachait un bouton de la télé, retour au classement après un jeu biblique. Trouvés par `SOI-U-17`, `SOI-16`, `SOI-18`, corrigés avant livraison.

### Échecs qui venaient du test et non du jeu

À dire clairement, pour ne pas présenter une correction de test comme une correction de jeu :

- `KAL-CH-20` et `KAL-CH-30` (Kallan à 20 et 30 joueurs) : au premier essai la partie n'était pas finie dans le temps accordé, parce que le robot qui joue les 30 téléphones était trop lent sur une machine de 4 cœurs. Robot réécrit, délai allongé, second essai réussi (4 min 26 s et 5 min 34 s de partie simulée). Le jeu n'a pas été modifié.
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

### Temps de connexion (simulation)

30 téléphones connectés en 7 s (Petit Bac) à 32 s (Kirukkal !) sur une machine saturée par 30 navigateurs. Ces durées mesurent surtout la machine de test, pas le réseau.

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

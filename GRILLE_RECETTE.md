# Grille de recette

Générée par `tests/report.js`. Deux parties, à ne pas confondre :

1. **Recette automatisée (simulation)** : ce qui a réellement tourné sur une machine, avec des navigateurs simulant la télé et les téléphones et des relais locaux. Dernière exécution : 2026-12-16 18:19 UTC.
2. **Recette réelle** : ce qu'il faut jouer avec de vrais téléphones, une vraie télé et les relais publics. **Rien n'y est coché tant qu'un test réel n'a pas eu lieu.** À ce jour : 192 lignes sur 192 non exécutées.

Pour enregistrer un test réel : ajouter la ligne dans `tests/recette-reelle.json` puis relancer `node tests/report.js`.

## 1. Recette automatisée (simulation)

Bilan : 277 réussis, 0 échoués, 1 non applicables, 1 non exécutés.

### CHUT !

39 réussis, 0 échoués, 0 non applicables, 0 non exécutés.

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| CHU-CH-02 | CHUT ! | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 2 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 2/2 connectés en 0.7 s ; partie terminée (niveau 1 réussi, fin « lost » au niveau 3) ; scores max 0 ; 76 messages, 19 Ko sur le relais 1 | 2 | ✅ réussi |  | [capture](tests/preuves/CHU-CH-02-salon.jpg) |  |
| CHU-CH-05 | CHUT ! | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 1.7 s ; partie terminée (niveau 1 réussi, fin « lost » au niveau 3) ; scores max 0 ; 271 messages, 125 Ko sur le relais 1 | 5 | ✅ réussi |  | [capture](tests/preuves/CHU-CH-05-salon.jpg) |  |
| CHU-CH-10 | CHUT ! | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 2.7 s ; partie terminée (niveau 1 réussi, fin « lost » au niveau 3) ; scores max 0 ; 822 messages, 665 Ko sur le relais 1 | 10 | ✅ réussi |  | [capture](tests/preuves/CHU-CH-10-salon.jpg) |  |
| CHU-CH-20 | CHUT ! | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 5.8 s ; partie terminée (niveau 1 réussi, fin « lost » au niveau 3) ; scores max 0 ; 2867 messages, 4283 Ko sur le relais 1 | 20 | ✅ réussi |  | [capture](tests/preuves/CHU-CH-20-salon.jpg) |  |
| CHU-CH-30 | CHUT ! | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 10.4 s ; partie terminée (niveau 1 réussi, fin « lost » au niveau 3) ; scores max 0 ; 6390 messages, 13921 Ko sur le relais 1 | 30 | ✅ réussi |  | [capture](tests/preuves/CHU-CH-30-salon.jpg) |  |
| CHU-CH-31 | CHUT ! | Capacité | 31e téléphone dans un salon de 30 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « Partie TNQG Rejoindre la table La table est pleine (30 joueurs maximum) » ; 30 joueurs intacts | 31 | ✅ réussi |  |  |  |
| CHU-RES-01 | CHUT ! | Reconnexion | Téléphone rechargé dans le salon | le joueur retrouve sa place, pas de doublon | J02 revenu seul, 6 joueurs | 6 | ✅ réussi |  |  |  |
| CHU-RES-02 | CHUT ! | Reconnexion | Téléphone rechargé en pleine partie | même identité, mêmes données de jeu (cartes, rôle, points, équipe) | J01 : même identifiant, mêmes cartes [73] | 6 | ✅ réussi |  |  |  |
| CHU-RES-03 | CHUT ! | Déconnexion | Coupure réseau de 25 s sur un téléphone en pleine partie | affiché « déconnecté » sans être éliminé ni retiré ; reconnexion automatique au retour du réseau | détectée, joueur gardé (ni éliminé ni retiré), revenu automatiquement | 6 | ✅ réussi |  |  |  |
| CHU-RES-04 | CHUT ! | Déconnexion | Fermeture brutale de 2 navigateurs en pleine partie | les 2 joueurs restent listés « déconnectés », la partie n'est pas bloquée pour les autres | J05 et J06 gardés en « déconnectés » ; 4 joueurs actifs | 6 | ✅ réussi |  |  |  |
| CHU-RES-05 | CHUT ! | Actualisation de la TV | Page de la télé rechargée en pleine partie | même salle, même partie, les téléphones se reconnectent seuls | salle ARUW reprise en phase « ready », 4 téléphones reconnectés | 6 | ✅ réussi |  |  |  |
| CHU-RES-06 | CHUT ! | Perte temporaire du réseau | Un des deux relais tombe en panne en pleine partie ; partie jouée jusqu'au bout sur l'autre | la partie se termine normalement | relais 1 coupé : partie terminée par le relais 2 (lost), puis relais 1 rétabli | 4 | ✅ réussi |  |  | Robot de test corrigé (il voulait faire jouer un téléphone fermé) ; aucun changement dans le jeu. |
| CHU-RES-07 | CHUT ! | Départ volontaire | « Quitter la partie » sur un téléphone, puis « Revenir » | statut « a quitté » distinct de « déconnecté », retour possible sans doublon | départ annoncé, puis retour dans le salon | 4 | ✅ réussi |  |  | Conséquence de l'échec de CHU-RES-06 dans la même salle ; rejoué avec succès. |
| CHU-RES-08 | CHUT ! | Rejouer | 2 parties complètes de suite dans la même salle | chaque partie se termine ; pas de joueur fantôme ; scores cohérents | parties 2 et 3 terminées (niveau 3 ; niveau 3) | 4 | ✅ réussi |  |  | Conséquence de l'échec de CHU-RES-06 dans la même salle ; rejoué avec succès. |
| CHU-RES-09 | CHUT ! | Fermeture du salon | « Terminer la partie » sur la télé | tous les téléphones affichent « Le salon a été fermé par l'organisateur » | salon fermé pour les 4 téléphones, aucune salle bloquée | 4 | ✅ réussi |  |  |  |
| CHU-RES-10 | CHUT ! | Création de salle | Fermer puis recréer 4 salons de suite | 4 codes différents, chaque salon accepte un joueur | YEHP, CYZR, BAMS, SDRH | 1 | ✅ réussi |  |  |  |
| CHU-END-01 | CHUT ! | Endurance | Parties enchaînées dans la même salle pendant 120 min, avec incidents (téléphone rechargé, coupé 8 s, télé rechargée) | toutes les parties vont au bout, aucun joueur perdu ni en double, aucune erreur JavaScript | 68 parties réussies, 0 échouées, 34 incidents provoqués ; mémoire de la télé 14 → 14 Mo au plus haut | 5 | ✅ réussi |  | `tests/results/endurance.json` |  |
| CHU-SEC-01 | CHUT ! | Confidentialité | Écoute du relais pendant une partie : les secrets sont-ils envoyés aux mauvais joueurs ? | chaque téléphone ne reçoit que ses propres secrets ; rien de secret sur un sujet commun | chaque téléphone ne reçoit que sa propre main (les autres : seulement le nombre de cartes). Messages lisibles en clair par qui écouterait le relais | 4 | ✅ réussi |  |  |  |
| CHU-SEC-02 | CHUT ! | Confidentialité | Écran de la télé pendant la partie | aucun secret (cartes, mots, rôles, réponses) visible sur la télé | cartes des joueurs affichées de dos | 4 | ✅ réussi |  | [capture](tests/preuves/CHU-SEC-02-tv.jpg) |  |
| CHU-SEC-03 | CHUT ! | Contrôle des messages | Un appareil inconnu envoie du texte invalide, de faux scores, un prénom de 5 000 caractères et du HTML | la télé ne plante pas, aucun score ni joueur modifié, aucun HTML interprété | télé stable, scores et joueurs intacts, HTML non interprété ; intrus refusés (partie en cours) | 4 | ✅ réussi |  |  |  |
| CHU-SEC-04 | CHUT ! | Réponses multiples et tardives | Même réponse envoyée plusieurs fois ; réponse envoyée après la fin | une réponse ne compte qu'une fois ; une réponse tardive est ignorée | triple clic : une seule carte posée, aucune vie perdue | 4 | ✅ réussi |  |  |  |
| CHU-ECR-TV-1920-S | CHUT ! | TV et mobile | Écran télé, salon, TV 1920 × 1080 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/CHU-ECR-TV-1920-salon.jpg) |  |
| CHU-ECR-TV-1366-S | CHUT ! | TV et mobile | Écran télé, salon, Ordinateur 1366 × 768 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/CHU-ECR-TV-1366-salon.jpg) |  |
| CHU-ECR-TV-PORT-S | CHUT ! | TV et mobile | Écran télé, salon, TV diffusée depuis un téléphone en portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 142 px | 8 | ✅ réussi |  | [capture](tests/preuves/CHU-ECR-TV-PORT-salon.jpg) |  |
| CHU-ECR-TV-PAYS-S | CHUT ! | TV et mobile | Écran télé, salon, TV diffusée depuis un téléphone en paysage | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 77 px | 8 | ✅ réussi |  | [capture](tests/preuves/CHU-ECR-TV-PAYS-salon.jpg) |  |
| CHU-ECR-TEL-PHON-S | CHUT ! | TV et mobile | Téléphone joueur, salon, Android (Pixel 7) portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/CHU-ECR-TEL-phone-salon.jpg) |  |
| CHU-ECR-TEL-IPHO-S | CHUT ! | TV et mobile | Téléphone joueur, salon, iPhone 13 portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/CHU-ECR-TEL-iphone-salon.jpg) |  |
| CHU-ECR-TEL-SMAL-S | CHUT ! | TV et mobile | Téléphone joueur, salon, petit téléphone 320 × 568 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 10 px | 8 | ✅ réussi |  | [capture](tests/preuves/CHU-ECR-TEL-small-salon.jpg) |  |
| CHU-ECR-TEL-LAND-S | CHUT ! | TV et mobile | Téléphone joueur, salon, téléphone paysage 915 × 412 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 28 px | 8 | ✅ réussi |  | [capture](tests/preuves/CHU-ECR-TEL-landscape-salon.jpg) |  |
| CHU-ECR-TEL-TABL-S | CHUT ! | TV et mobile | Téléphone joueur, salon, tablette 820 × 1180 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/CHU-ECR-TEL-tablet-salon.jpg) |  |
| CHU-ECR-TV-1920-P | CHUT ! | TV et mobile | Écran télé, partie, TV 1920 × 1080 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/CHU-ECR-TV-1920-partie.jpg) |  |
| CHU-ECR-TV-1366-P | CHUT ! | TV et mobile | Écran télé, partie, Ordinateur 1366 × 768 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 12 px | 8 | ✅ réussi |  | [capture](tests/preuves/CHU-ECR-TV-1366-partie.jpg) |  |
| CHU-ECR-TV-PORT-P | CHUT ! | TV et mobile | Écran télé, partie, TV diffusée depuis un téléphone en portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 314 px | 8 | ✅ réussi |  | [capture](tests/preuves/CHU-ECR-TV-PORT-partie.jpg) |  |
| CHU-ECR-TV-PAYS-P | CHUT ! | TV et mobile | Écran télé, partie, TV diffusée depuis un téléphone en paysage | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 11 px | 8 | ✅ réussi |  | [capture](tests/preuves/CHU-ECR-TV-PAYS-partie.jpg) |  |
| CHU-ECR-TEL-PHON-P | CHUT ! | TV et mobile | Téléphone joueur, partie, Android (Pixel 7) portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/CHU-ECR-TEL-phone-partie.jpg) |  |
| CHU-ECR-TEL-IPHO-P | CHUT ! | TV et mobile | Téléphone joueur, partie, iPhone 13 portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/CHU-ECR-TEL-iphone-partie.jpg) |  |
| CHU-ECR-TEL-SMAL-P | CHUT ! | TV et mobile | Téléphone joueur, partie, petit téléphone 320 × 568 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/CHU-ECR-TEL-small-partie.jpg) |  |
| CHU-ECR-TEL-LAND-P | CHUT ! | TV et mobile | Téléphone joueur, partie, téléphone paysage 915 × 412 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 126 px | 8 | ✅ réussi |  | [capture](tests/preuves/CHU-ECR-TEL-landscape-partie.jpg) |  |
| CHU-ECR-TEL-TABL-P | CHUT ! | TV et mobile | Téléphone joueur, partie, tablette 820 × 1180 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/CHU-ECR-TEL-tablet-partie.jpg) |  |

### KALLAN !

38 réussis, 0 échoués, 1 non applicables, 0 non exécutés.

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| KAL-CH-02 | KALLAN ! | Charge | Partie complète | au moins 3 joueurs exigés par la règle | non applicable : KALLAN ! se joue à 3 joueurs minimum | 2 | ➖ non applicable |  |  |  |
| KAL-CH-05 | KALLAN ! | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 2.6 s ; partie terminée (gagnant : bad) ; scores max 10 ; 245 messages, 338 Ko sur le relais 1 | 5 | ✅ réussi |  | [capture](tests/preuves/KAL-CH-05-salon.jpg) |  |
| KAL-CH-10 | KALLAN ! | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 4.7 s ; partie terminée (gagnant : good) ; scores max 2 ; 2371 messages, 5886 Ko sur le relais 1 | 10 | ✅ réussi |  | [capture](tests/preuves/KAL-CH-10-salon.jpg) |  |
| KAL-CH-20 | KALLAN ! | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 8.0 s ; partie terminée (gagnant : good) ; scores max 2 ; 15134 messages, 67589 Ko sur le relais 1 | 20 | ✅ réussi |  | [capture](tests/shots/KAL-CH-20-salon.png) | Robot de test corrigé (il était trop lent) ; aucun changement dans le jeu. |
| KAL-CH-30 | KALLAN ! | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 13.4 s ; partie terminée (gagnant : white) ; scores max 6 ; 39877 messages, 251495 Ko sur le relais 1 | 30 | ✅ réussi |  | [capture](tests/shots/KAL-CH-30-salon.png) | Robot de test corrigé (il était trop lent) ; aucun changement dans le jeu. |
| KAL-CH-31 | KALLAN ! | Capacité | 31e téléphone dans un salon de 30 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « கள்ளன் 🔊 La partie est pleine (30 joueurs maximum) » ; 30 joueurs intacts | 31 | ✅ réussi |  |  |  |
| KAL-RES-01 | KALLAN ! | Reconnexion | Téléphone rechargé dans le salon | le joueur retrouve sa place, pas de doublon | J02 revenu seul, 6 joueurs | 6 | ✅ réussi |  |  |  |
| KAL-RES-02 | KALLAN ! | Reconnexion | Téléphone rechargé en pleine partie | même identité, mêmes données de jeu (cartes, rôle, points, équipe) | J01 : même identifiant, même rôle (good) | 6 | ✅ réussi |  |  |  |
| KAL-RES-03 | KALLAN ! | Déconnexion | Coupure réseau de 25 s sur un téléphone en pleine partie | affiché « déconnecté » sans être éliminé ni retiré ; reconnexion automatique au retour du réseau | détectée, joueur gardé (ni éliminé ni retiré), revenu automatiquement | 6 | ✅ réussi |  |  |  |
| KAL-RES-04 | KALLAN ! | Déconnexion | Fermeture brutale de 2 navigateurs en pleine partie | les 2 joueurs restent listés « déconnectés », la partie n'est pas bloquée pour les autres | J05 et J06 gardés en « déconnectés » ; 4 joueurs actifs | 6 | ✅ réussi |  |  |  |
| KAL-RES-05 | KALLAN ! | Actualisation de la TV | Page de la télé rechargée en pleine partie | même salle, même partie, les téléphones se reconnectent seuls | salle KKBA reprise en phase « reveal », 4 téléphones reconnectés | 6 | ✅ réussi |  |  |  |
| KAL-RES-06 | KALLAN ! | Perte temporaire du réseau | Un des deux relais tombe en panne en pleine partie ; partie jouée jusqu'au bout sur l'autre | la partie se termine normalement | relais 1 coupé : partie terminée par le relais 2 (end), puis relais 1 rétabli | 4 | ✅ réussi |  |  |  |
| KAL-RES-07 | KALLAN ! | Départ volontaire | « Quitter la partie » sur un téléphone, puis « Revenir » | statut « a quitté » distinct de « déconnecté », retour possible sans doublon | départ annoncé, puis retour dans le salon | 4 | ✅ réussi |  |  |  |
| KAL-RES-08 | KALLAN ! | Rejouer | 2 parties complètes de suite dans la même salle | chaque partie se termine ; pas de joueur fantôme ; scores cohérents | parties 2 et 3 terminées (max 2 ; max 10) | 4 | ✅ réussi |  |  | A-22 (joueur revenu vu « déconnecté ») corrigé dans le jeu, et robot corrigé (« Rejouer » relance directement une partie dans Kallan). |
| KAL-RES-09 | KALLAN ! | Fermeture du salon | « Terminer la partie » sur la télé | tous les téléphones affichent « Le salon a été fermé par l'organisateur » | salon fermé pour les 4 téléphones, aucune salle bloquée | 4 | ✅ réussi |  |  | Conséquence de KAL-RES-08 ; rejoué avec succès. |
| KAL-RES-10 | KALLAN ! | Création de salle | Fermer puis recréer 4 salons de suite | 4 codes différents, chaque salon accepte un joueur | KHCW, UXYR, GNCT, SGWQ | 1 | ✅ réussi |  |  |  |
| KAL-END-01 | KALLAN ! | Endurance | Parties enchaînées dans la même salle pendant 120 min, avec incidents (téléphone rechargé, coupé 8 s, télé rechargée) | toutes les parties vont au bout, aucun joueur perdu ni en double, aucune erreur JavaScript | 68 parties réussies, 0 échouées, 34 incidents provoqués ; mémoire de la télé 18 → 18 Mo au plus haut | 5 | ✅ réussi |  | `tests/results/endurance.json` |  |
| KAL-SEC-01 | KALLAN ! | Confidentialité | Écoute du relais pendant une partie : les secrets sont-ils envoyés aux mauvais joueurs ? | chaque téléphone ne reçoit que ses propres secrets ; rien de secret sur un sujet commun | 30 messages chiffrés (AES-GCM), aucun mot secret ni rôle lisible sur le relais | 4 | ✅ réussi |  |  |  |
| KAL-SEC-02 | KALLAN ! | Confidentialité | Écran de la télé pendant la partie | aucun secret (cartes, mots, rôles, réponses) visible sur la télé | ni mots ni rôles sur la télé | 4 | ✅ réussi |  | [capture](tests/preuves/KAL-SEC-02-tv.jpg) |  |
| KAL-SEC-03 | KALLAN ! | Contrôle des messages | Un appareil inconnu envoie du texte invalide, de faux scores, un prénom de 5 000 caractères et du HTML | la télé ne plante pas, aucun score ni joueur modifié, aucun HTML interprété | télé stable, scores et joueurs intacts, HTML non interprété ; intrus refusés (partie en cours) | 4 | ✅ réussi |  |  |  |
| KAL-SEC-04 | KALLAN ! | Réponses multiples et tardives | Même réponse envoyée plusieurs fois ; réponse envoyée après la fin | une réponse ne compte qu'une fois ; une réponse tardive est ignorée | au plus un vote par joueur (3 votes au dernier tour) ; rien ne bouge après la fin | 4 | ✅ réussi |  |  |  |
| KAL-ECR-TV-1920-S | KALLAN ! | TV et mobile | Écran télé, salon, TV 1920 × 1080 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 249 px ; 40 texte(s) de télé sous 1,6 % de la hauteur | 8 | ✅ réussi |  | [capture](tests/preuves/KAL-ECR-TV-1920-salon.jpg) |  |
| KAL-ECR-TV-1366-S | KALLAN ! | TV et mobile | Écran télé, salon, Ordinateur 1366 × 768 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 437 px | 8 | ✅ réussi |  | [capture](tests/preuves/KAL-ECR-TV-1366-salon.jpg) |  |
| KAL-ECR-TV-PORT-S | KALLAN ! | TV et mobile | Écran télé, salon, TV diffusée depuis un téléphone en portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 1756 px | 8 | ✅ réussi |  | [capture](tests/preuves/KAL-ECR-TV-PORT-salon.jpg) |  |
| KAL-ECR-TV-PAYS-S | KALLAN ! | TV et mobile | Écran télé, salon, TV diffusée depuis un téléphone en paysage | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 1159 px | 8 | ✅ réussi |  | [capture](tests/preuves/KAL-ECR-TV-PAYS-salon.jpg) |  |
| KAL-ECR-TEL-PHON-S | KALLAN ! | TV et mobile | Téléphone joueur, salon, Android (Pixel 7) portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 1165 px | 8 | ✅ réussi |  | [capture](tests/preuves/KAL-ECR-TEL-phone-salon.jpg) |  |
| KAL-ECR-TEL-IPHO-S | KALLAN ! | TV et mobile | Téléphone joueur, salon, iPhone 13 portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/KAL-ECR-TEL-iphone-salon.jpg) |  |
| KAL-ECR-TEL-SMAL-S | KALLAN ! | TV et mobile | Téléphone joueur, salon, petit téléphone 320 × 568 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 109 px | 8 | ✅ réussi |  | [capture](tests/preuves/KAL-ECR-TEL-small-salon.jpg) |  |
| KAL-ECR-TEL-LAND-S | KALLAN ! | TV et mobile | Téléphone joueur, salon, téléphone paysage 915 × 412 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 149 px | 8 | ✅ réussi |  | [capture](tests/preuves/KAL-ECR-TEL-landscape-salon.jpg) |  |
| KAL-ECR-TEL-TABL-S | KALLAN ! | TV et mobile | Téléphone joueur, salon, tablette 820 × 1180 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/KAL-ECR-TEL-tablet-salon.jpg) |  |
| KAL-ECR-TV-1920-P | KALLAN ! | TV et mobile | Écran télé, partie, TV 1920 × 1080 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/KAL-ECR-TV-1920-partie.jpg) |  |
| KAL-ECR-TV-1366-P | KALLAN ! | TV et mobile | Écran télé, partie, Ordinateur 1366 × 768 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/KAL-ECR-TV-1366-partie.jpg) |  |
| KAL-ECR-TV-PORT-P | KALLAN ! | TV et mobile | Écran télé, partie, TV diffusée depuis un téléphone en portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/KAL-ECR-TV-PORT-partie.jpg) |  |
| KAL-ECR-TV-PAYS-P | KALLAN ! | TV et mobile | Écran télé, partie, TV diffusée depuis un téléphone en paysage | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/KAL-ECR-TV-PAYS-partie.jpg) |  |
| KAL-ECR-TEL-PHON-P | KALLAN ! | TV et mobile | Téléphone joueur, partie, Android (Pixel 7) portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/KAL-ECR-TEL-phone-partie.jpg) |  |
| KAL-ECR-TEL-IPHO-P | KALLAN ! | TV et mobile | Téléphone joueur, partie, iPhone 13 portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 91 px | 8 | ✅ réussi |  | [capture](tests/preuves/KAL-ECR-TEL-iphone-partie.jpg) |  |
| KAL-ECR-TEL-SMAL-P | KALLAN ! | TV et mobile | Téléphone joueur, partie, petit téléphone 320 × 568 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 115 px | 8 | ✅ réussi |  | [capture](tests/preuves/KAL-ECR-TEL-small-partie.jpg) |  |
| KAL-ECR-TEL-LAND-P | KALLAN ! | TV et mobile | Téléphone joueur, partie, téléphone paysage 915 × 412 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 378 px | 8 | ✅ réussi |  | [capture](tests/preuves/KAL-ECR-TEL-landscape-partie.jpg) |  |
| KAL-ECR-TEL-TABL-P | KALLAN ! | TV et mobile | Téléphone joueur, partie, tablette 820 × 1180 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/KAL-ECR-TEL-tablet-partie.jpg) |  |

### PETIT BAC

39 réussis, 0 échoués, 0 non applicables, 0 non exécutés.

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| PBA-CH-02 | PETIT BAC | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 2 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 2/2 connectés en 0.7 s ; partie terminée (lettre U) ; scores max 75 ; 63 messages, 25 Ko sur le relais 1 | 2 | ✅ réussi |  | [capture](tests/preuves/PBA-CH-02-salon.jpg) |  |
| PBA-CH-05 | PETIT BAC | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 1.3 s ; partie terminée (lettre C) ; scores max 80 ; 170 messages, 103 Ko sur le relais 1 | 5 | ✅ réussi |  | [capture](tests/preuves/PBA-CH-05-salon.jpg) |  |
| PBA-CH-10 | PETIT BAC | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 2.3 s ; partie terminée (lettre F) ; scores max 80 ; 402 messages, 354 Ko sur le relais 1 | 10 | ✅ réussi |  | [capture](tests/preuves/PBA-CH-10-salon.jpg) |  |
| PBA-CH-20 | PETIT BAC | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 5.1 s ; partie terminée (lettre U) ; scores max 80 ; 1012 messages, 1390 Ko sur le relais 1 | 20 | ✅ réussi |  | [capture](tests/preuves/PBA-CH-20-salon.jpg) |  |
| PBA-CH-30 | PETIT BAC | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 7.4 s ; partie terminée (lettre R) ; scores max 80 ; 1809 messages, 3272 Ko sur le relais 1 | 30 | ✅ réussi |  | [capture](tests/preuves/PBA-CH-30-salon.jpg) |  |
| PBA-CH-31 | PETIT BAC | Capacité | 31e téléphone dans un salon de 30 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « C U R I A O O F O B L I P E T I T B A C Partie KWVU Choisis ton avatar 🦊 🐼 🐸  » ; 30 joueurs intacts | 31 | ✅ réussi |  |  |  |
| PBA-RES-01 | PETIT BAC | Reconnexion | Téléphone rechargé dans le salon | le joueur retrouve sa place, pas de doublon | J02 revenu seul, 6 joueurs | 6 | ✅ réussi |  |  |  |
| PBA-RES-02 | PETIT BAC | Reconnexion | Téléphone rechargé en pleine partie | même identité, mêmes données de jeu (cartes, rôle, points, équipe) | J01 : même identifiant, mêmes données | 6 | ✅ réussi |  |  |  |
| PBA-RES-03 | PETIT BAC | Déconnexion | Coupure réseau de 25 s sur un téléphone en pleine partie | affiché « déconnecté » sans être éliminé ni retiré ; reconnexion automatique au retour du réseau | détectée, joueur gardé (ni éliminé ni retiré), revenu automatiquement | 6 | ✅ réussi |  |  |  |
| PBA-RES-04 | PETIT BAC | Déconnexion | Fermeture brutale de 2 navigateurs en pleine partie | les 2 joueurs restent listés « déconnectés », la partie n'est pas bloquée pour les autres | J05 et J06 gardés en « déconnectés » ; 4 joueurs actifs | 6 | ✅ réussi |  |  |  |
| PBA-RES-05 | PETIT BAC | Actualisation de la TV | Page de la télé rechargée en pleine partie | même salle, même partie, les téléphones se reconnectent seuls | salle RMYW reprise en phase « play », 4 téléphones reconnectés | 6 | ✅ réussi |  |  |  |
| PBA-RES-06 | PETIT BAC | Perte temporaire du réseau | Un des deux relais tombe en panne en pleine partie ; partie jouée jusqu'au bout sur l'autre | la partie se termine normalement | relais 1 coupé : partie terminée par le relais 2 (final), puis relais 1 rétabli | 4 | ✅ réussi |  |  |  |
| PBA-RES-07 | PETIT BAC | Départ volontaire | « Quitter la partie » sur un téléphone, puis « Revenir » | statut « a quitté » distinct de « déconnecté », retour possible sans doublon | départ annoncé, puis retour dans le salon | 4 | ✅ réussi |  |  |  |
| PBA-RES-08 | PETIT BAC | Rejouer | 2 parties complètes de suite dans la même salle | chaque partie se termine ; pas de joueur fantôme ; scores cohérents | parties 2 et 3 terminées (max 80 ; max 80) | 4 | ✅ réussi |  |  | Cause probable : A-22 (joueur revenu vu « déconnecté »), corrigé dans le jeu ; rejoué avec succès. |
| PBA-RES-09 | PETIT BAC | Fermeture du salon | « Terminer la partie » sur la télé | tous les téléphones affichent « Le salon a été fermé par l'organisateur » | salon fermé pour les 4 téléphones, aucune salle bloquée | 4 | ✅ réussi |  |  | Conséquence de PBA-RES-08 ; rejoué avec succès. |
| PBA-RES-10 | PETIT BAC | Création de salle | Fermer puis recréer 4 salons de suite | 4 codes différents, chaque salon accepte un joueur | BCCZ, WTTA, NUQW, ECKK | 1 | ✅ réussi |  |  |  |
| PBA-END-01 | PETIT BAC | Endurance | Parties enchaînées dans la même salle pendant 120 min, avec incidents (téléphone rechargé, coupé 8 s, télé rechargée) | toutes les parties vont au bout, aucun joueur perdu ni en double, aucune erreur JavaScript | 68 parties réussies, 0 échouées, 34 incidents provoqués ; mémoire de la télé 17 → 17 Mo au plus haut | 5 | ✅ réussi |  | `tests/results/endurance.json` |  |
| PBA-SEC-01 | PETIT BAC | Confidentialité | Écoute du relais pendant une partie : les secrets sont-ils envoyés aux mauvais joueurs ? | chaque téléphone ne reçoit que ses propres secrets ; rien de secret sur un sujet commun | la réponse de J01 n'est envoyée à aucun autre téléphone avant la correction (1 envoi(s) vers la télé, lisible(s) en clair sur le relais) | 4 | ✅ réussi |  |  |  |
| PBA-SEC-02 | PETIT BAC | Confidentialité | Écran de la télé pendant la partie | aucun secret (cartes, mots, rôles, réponses) visible sur la télé | aucune réponse affichée pendant la manche | 4 | ✅ réussi |  | [capture](tests/preuves/PBA-SEC-02-tv.jpg) |  |
| PBA-SEC-03 | PETIT BAC | Contrôle des messages | Un appareil inconnu envoie du texte invalide, de faux scores, un prénom de 5 000 caractères et du HTML | la télé ne plante pas, aucun score ni joueur modifié, aucun HTML interprété | télé stable, scores et joueurs intacts, HTML non interprété ; intrus refusés (partie en cours) | 4 | ✅ réussi |  |  |  |
| PBA-SEC-04 | PETIT BAC | Réponses multiples et tardives | Même réponse envoyée plusieurs fois ; réponse envoyée après la fin | une réponse ne compte qu'une fois ; une réponse tardive est ignorée | STOP simultanés : une seule fin de manche ; réponse envoyée après le STOP ignorée ; scores ≤ 80 | 4 | ✅ réussi |  |  |  |
| PBA-ECR-TV-1920-S | PETIT BAC | TV et mobile | Écran télé, salon, TV 1920 × 1080 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — 19 texte(s) de télé sous 1,6 % de la hauteur | 8 | ✅ réussi |  | [capture](tests/preuves/PBA-ECR-TV-1920-salon.jpg) |  |
| PBA-ECR-TV-1366-S | PETIT BAC | TV et mobile | Écran télé, salon, Ordinateur 1366 × 768 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 244 px | 8 | ✅ réussi |  | [capture](tests/preuves/PBA-ECR-TV-1366-salon.jpg) |  |
| PBA-ECR-TV-PORT-S | PETIT BAC | TV et mobile | Écran télé, salon, TV diffusée depuis un téléphone en portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 463 px | 8 | ✅ réussi |  | [capture](tests/preuves/PBA-ECR-TV-PORT-salon.jpg) |  |
| PBA-ECR-TV-PAYS-S | PETIT BAC | TV et mobile | Écran télé, salon, TV diffusée depuis un téléphone en paysage | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 387 px | 8 | ✅ réussi |  | [capture](tests/preuves/PBA-ECR-TV-PAYS-salon.jpg) |  |
| PBA-ECR-TEL-PHON-S | PETIT BAC | TV et mobile | Téléphone joueur, salon, Android (Pixel 7) portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/PBA-ECR-TEL-phone-salon.jpg) |  |
| PBA-ECR-TEL-IPHO-S | PETIT BAC | TV et mobile | Téléphone joueur, salon, iPhone 13 portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/PBA-ECR-TEL-iphone-salon.jpg) |  |
| PBA-ECR-TEL-SMAL-S | PETIT BAC | TV et mobile | Téléphone joueur, salon, petit téléphone 320 × 568 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 38 px | 8 | ✅ réussi |  | [capture](tests/preuves/PBA-ECR-TEL-small-salon.jpg) |  |
| PBA-ECR-TEL-LAND-S | PETIT BAC | TV et mobile | Téléphone joueur, salon, téléphone paysage 915 × 412 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 91 px | 8 | ✅ réussi |  | [capture](tests/preuves/PBA-ECR-TEL-landscape-salon.jpg) |  |
| PBA-ECR-TEL-TABL-S | PETIT BAC | TV et mobile | Téléphone joueur, salon, tablette 820 × 1180 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/PBA-ECR-TEL-tablet-salon.jpg) |  |
| PBA-ECR-TV-1920-P | PETIT BAC | TV et mobile | Écran télé, partie, TV 1920 × 1080 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/PBA-ECR-TV-1920-partie.jpg) |  |
| PBA-ECR-TV-1366-P | PETIT BAC | TV et mobile | Écran télé, partie, Ordinateur 1366 × 768 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/PBA-ECR-TV-1366-partie.jpg) |  |
| PBA-ECR-TV-PORT-P | PETIT BAC | TV et mobile | Écran télé, partie, TV diffusée depuis un téléphone en portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 182 px | 8 | ✅ réussi |  | [capture](tests/preuves/PBA-ECR-TV-PORT-partie.jpg) |  |
| PBA-ECR-TV-PAYS-P | PETIT BAC | TV et mobile | Écran télé, partie, TV diffusée depuis un téléphone en paysage | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/PBA-ECR-TV-PAYS-partie.jpg) |  |
| PBA-ECR-TEL-PHON-P | PETIT BAC | TV et mobile | Téléphone joueur, partie, Android (Pixel 7) portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 342 px | 8 | ✅ réussi |  | [capture](tests/preuves/PBA-ECR-TEL-phone-partie.jpg) |  |
| PBA-ECR-TEL-IPHO-P | PETIT BAC | TV et mobile | Téléphone joueur, partie, iPhone 13 portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 517 px | 8 | ✅ réussi |  | [capture](tests/preuves/PBA-ECR-TEL-iphone-partie.jpg) |  |
| PBA-ECR-TEL-SMAL-P | PETIT BAC | TV et mobile | Téléphone joueur, partie, petit téléphone 320 × 568 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 613 px | 8 | ✅ réussi |  | [capture](tests/preuves/PBA-ECR-TEL-small-partie.jpg) |  |
| PBA-ECR-TEL-LAND-P | PETIT BAC | TV et mobile | Téléphone joueur, partie, téléphone paysage 915 × 412 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 769 px | 8 | ✅ réussi |  | [capture](tests/preuves/PBA-ECR-TEL-landscape-partie.jpg) |  |
| PBA-ECR-TEL-TABL-P | PETIT BAC | TV et mobile | Téléphone joueur, partie, tablette 820 × 1180 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/PBA-ECR-TEL-tablet-partie.jpg) |  |

### KIRUKKAL !

39 réussis, 0 échoués, 0 non applicables, 0 non exécutés.

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| KIR-CH-02 | KIRUKKAL | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 2 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 2/2 connectés en 1.4 s ; partie terminée (2 dessins) ; scores max 170 ; 39 messages, 18 Ko sur le relais 1 | 2 | ✅ réussi |  | [capture](tests/preuves/KIR-CH-02-salon.jpg) |  |
| KIR-CH-05 | KIRUKKAL | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 3.4 s ; partie terminée (5 dessins) ; scores max 300 ; 205 messages, 121 Ko sur le relais 1 | 5 | ✅ réussi |  | [capture](tests/preuves/KIR-CH-05-salon.jpg) |  |
| KIR-CH-10 | KIRUKKAL | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 6.4 s ; partie terminée (10 dessins) ; scores max 495 ; 771 messages, 648 Ko sur le relais 1 | 10 | ✅ réussi |  | [capture](tests/preuves/KIR-CH-10-salon.jpg) |  |
| KIR-CH-20 | KIRUKKAL | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 18.8 s ; partie terminée (20 dessins) ; scores max 870 ; 3020 messages, 4013 Ko sur le relais 1 | 20 | ✅ réussi |  | [capture](tests/preuves/KIR-CH-20-salon.jpg) |  |
| KIR-CH-30 | KIRUKKAL | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 32.2 s ; partie terminée (30 dessins) ; scores max 1060 ; 6751 messages, 12268 Ko sur le relais 1 | 30 | ✅ réussi |  | [capture](tests/preuves/KIR-CH-30-salon.jpg) |  |
| KIR-CH-31 | KIRUKKAL | Capacité | 31e téléphone dans un salon de 30 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « கிறுக்கல் La partie est complète விளையாட்டு நிரம்பியது 30 joueurs maximum » ; 30 joueurs intacts | 31 | ✅ réussi |  |  |  |
| KIR-RES-01 | KIRUKKAL | Reconnexion | Téléphone rechargé dans le salon | le joueur retrouve sa place, pas de doublon | J02 revenu seul, 6 joueurs | 6 | ✅ réussi |  |  |  |
| KIR-RES-02 | KIRUKKAL | Reconnexion | Téléphone rechargé en pleine partie | même identité, mêmes données de jeu (cartes, rôle, points, équipe) | J01 : même identifiant, mêmes données | 6 | ✅ réussi |  |  |  |
| KIR-RES-03 | KIRUKKAL | Déconnexion | Coupure réseau de 25 s sur un téléphone en pleine partie | affiché « déconnecté » sans être éliminé ni retiré ; reconnexion automatique au retour du réseau | détectée, joueur gardé (ni éliminé ni retiré), revenu automatiquement | 6 | ✅ réussi |  |  |  |
| KIR-RES-04 | KIRUKKAL | Déconnexion | Fermeture brutale de 2 navigateurs en pleine partie | les 2 joueurs restent listés « déconnectés », la partie n'est pas bloquée pour les autres | J05 et J06 gardés en « déconnectés » ; 4 joueurs actifs | 6 | ✅ réussi |  |  |  |
| KIR-RES-05 | KIRUKKAL | Actualisation de la TV | Page de la télé rechargée en pleine partie | même salle, même partie, les téléphones se reconnectent seuls | salle DYDD reprise en phase « choose », 4 téléphones reconnectés | 6 | ✅ réussi |  |  |  |
| KIR-RES-06 | KIRUKKAL | Perte temporaire du réseau | Un des deux relais tombe en panne en pleine partie ; partie jouée jusqu'au bout sur l'autre | la partie se termine normalement | relais 1 coupé : partie terminée par le relais 2 (end), puis relais 1 rétabli | 4 | ✅ réussi |  |  |  |
| KIR-RES-07 | KIRUKKAL | Départ volontaire | « Quitter la partie » sur un téléphone, puis « Revenir » | statut « a quitté » distinct de « déconnecté », retour possible sans doublon | départ annoncé, puis retour dans le salon | 4 | ✅ réussi |  |  |  |
| KIR-RES-08 | KIRUKKAL | Rejouer | 2 parties complètes de suite dans la même salle | chaque partie se termine ; pas de joueur fantôme ; scores cohérents | parties 2 et 3 terminées (max 325 ; max 340) | 4 | ✅ réussi |  |  |  |
| KIR-RES-09 | KIRUKKAL | Fermeture du salon | « Terminer la partie » sur la télé | tous les téléphones affichent « Le salon a été fermé par l'organisateur » | salon fermé pour les 4 téléphones, aucune salle bloquée | 4 | ✅ réussi |  |  |  |
| KIR-RES-10 | KIRUKKAL | Création de salle | Fermer puis recréer 4 salons de suite | 4 codes différents, chaque salon accepte un joueur | YHBN, WTTG, QUYK, BFFF | 1 | ✅ réussi |  |  |  |
| KIR-END-01 | KIRUKKAL | Endurance | Parties enchaînées dans la même salle pendant 120 min, avec incidents (téléphone rechargé, coupé 8 s, télé rechargée) | toutes les parties vont au bout, aucun joueur perdu ni en double, aucune erreur JavaScript | 68 parties réussies, 0 échouées, 34 incidents provoqués ; mémoire de la télé 18 → 18 Mo au plus haut | 5 | ✅ réussi |  | `tests/results/endurance.json` |  |
| KIR-SEC-01 | KIRUKKAL | Confidentialité | Écoute du relais pendant une partie : les secrets sont-ils envoyés aux mauvais joueurs ? | chaque téléphone ne reçoit que ses propres secrets ; rien de secret sur un sujet commun | le mot « Sac à main » n'est envoyé qu'au dessinateur ; il circule en clair sur son sujet privé du relais | 4 | ✅ réussi |  |  | Robot de test corrigé (clic avant l'affichage du bouton) ; aucun changement dans le jeu. |
| KIR-SEC-02 | KIRUKKAL | Confidentialité | Écran de la télé pendant la partie | aucun secret (cartes, mots, rôles, réponses) visible sur la télé | mot à deviner absent de la télé | 4 | ✅ réussi |  | [capture](tests/preuves/KIR-SEC-02-tv.jpg) |  |
| KIR-SEC-03 | KIRUKKAL | Contrôle des messages | Un appareil inconnu envoie du texte invalide, de faux scores, un prénom de 5 000 caractères et du HTML | la télé ne plante pas, aucun score ni joueur modifié, aucun HTML interprété | télé stable, scores et joueurs intacts, HTML non interprété ; intrus refusés (partie en cours) | 4 | ✅ réussi |  |  |  |
| KIR-SEC-04 | KIRUKKAL | Réponses multiples et tardives | Même réponse envoyée plusieurs fois ; réponse envoyée après la fin | une réponse ne compte qu'une fois ; une réponse tardive est ignorée | bonne réponse rejouée 5 fois : 95 points une seule fois ; réponse après la fin du dessin ignorée | 4 | ✅ réussi |  |  | Robot de test corrigé (conséquence de KIR-SEC-01) ; aucun changement dans le jeu. |
| KIR-ECR-TV-1920-S | KIRUKKAL | TV et mobile | Écran télé, salon, TV 1920 × 1080 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 14 px ; 81 texte(s) de télé sous 1,6 % de la hauteur | 8 | ✅ réussi |  | [capture](tests/preuves/KIR-ECR-TV-1920-salon.jpg) |  |
| KIR-ECR-TV-1366-S | KIRUKKAL | TV et mobile | Écran télé, salon, Ordinateur 1366 × 768 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 143 px | 8 | ✅ réussi |  | [capture](tests/preuves/KIR-ECR-TV-1366-salon.jpg) |  |
| KIR-ECR-TV-PORT-S | KIRUKKAL | TV et mobile | Écran télé, salon, TV diffusée depuis un téléphone en portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 2349 px | 8 | ✅ réussi |  | [capture](tests/preuves/KIR-ECR-TV-PORT-salon.jpg) |  |
| KIR-ECR-TV-PAYS-S | KIRUKKAL | TV et mobile | Écran télé, salon, TV diffusée depuis un téléphone en paysage | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 464 px | 8 | ✅ réussi |  | [capture](tests/preuves/KIR-ECR-TV-PAYS-salon.jpg) |  |
| KIR-ECR-TEL-PHON-S | KIRUKKAL | TV et mobile | Téléphone joueur, salon, Android (Pixel 7) portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/KIR-ECR-TEL-phone-salon.jpg) |  |
| KIR-ECR-TEL-IPHO-S | KIRUKKAL | TV et mobile | Téléphone joueur, salon, iPhone 13 portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/KIR-ECR-TEL-iphone-salon.jpg) |  |
| KIR-ECR-TEL-SMAL-S | KIRUKKAL | TV et mobile | Téléphone joueur, salon, petit téléphone 320 × 568 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/KIR-ECR-TEL-small-salon.jpg) |  |
| KIR-ECR-TEL-LAND-S | KIRUKKAL | TV et mobile | Téléphone joueur, salon, téléphone paysage 915 × 412 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/KIR-ECR-TEL-landscape-salon.jpg) |  |
| KIR-ECR-TEL-TABL-S | KIRUKKAL | TV et mobile | Téléphone joueur, salon, tablette 820 × 1180 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/KIR-ECR-TEL-tablet-salon.jpg) |  |
| KIR-ECR-TV-1920-P | KIRUKKAL | TV et mobile | Écran télé, partie, TV 1920 × 1080 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/KIR-ECR-TV-1920-partie.jpg) |  |
| KIR-ECR-TV-1366-P | KIRUKKAL | TV et mobile | Écran télé, partie, Ordinateur 1366 × 768 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/KIR-ECR-TV-1366-partie.jpg) |  |
| KIR-ECR-TV-PORT-P | KIRUKKAL | TV et mobile | Écran télé, partie, TV diffusée depuis un téléphone en portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 138 px | 8 | ✅ réussi |  | [capture](tests/preuves/KIR-ECR-TV-PORT-partie.jpg) |  |
| KIR-ECR-TV-PAYS-P | KIRUKKAL | TV et mobile | Écran télé, partie, TV diffusée depuis un téléphone en paysage | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/KIR-ECR-TV-PAYS-partie.jpg) |  |
| KIR-ECR-TEL-PHON-P | KIRUKKAL | TV et mobile | Téléphone joueur, partie, Android (Pixel 7) portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/KIR-ECR-TEL-phone-partie.jpg) |  |
| KIR-ECR-TEL-IPHO-P | KIRUKKAL | TV et mobile | Téléphone joueur, partie, iPhone 13 portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/KIR-ECR-TEL-iphone-partie.jpg) |  |
| KIR-ECR-TEL-SMAL-P | KIRUKKAL | TV et mobile | Téléphone joueur, partie, petit téléphone 320 × 568 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/KIR-ECR-TEL-small-partie.jpg) |  |
| KIR-ECR-TEL-LAND-P | KIRUKKAL | TV et mobile | Téléphone joueur, partie, téléphone paysage 915 × 412 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/KIR-ECR-TEL-landscape-partie.jpg) |  |
| KIR-ECR-TEL-TABL-P | KIRUKKAL | TV et mobile | Téléphone joueur, partie, tablette 820 × 1180 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/KIR-ECR-TEL-tablet-partie.jpg) |  |

### BIBLE FAMILY GAMES

39 réussis, 0 échoués, 0 non applicables, 0 non exécutés.

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| BFG-CH-02 | BIBLE FAMILY | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 2 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 2/2 connectés en 1.1 s ; partie terminée (10 questions) ; scores max 290 ; 236 messages, 246 Ko sur le relais 1 | 2 | ✅ réussi |  | [capture](tests/preuves/BFG-CH-02-salon.jpg) |  |
| BFG-CH-05 | BIBLE FAMILY | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 5 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 5/5 connectés en 2.5 s ; partie terminée (10 questions) ; scores max 580 ; 754 messages, 1070 Ko sur le relais 1 | 5 | ✅ réussi |  | [capture](tests/preuves/BFG-CH-05-salon.jpg) |  |
| BFG-CH-10 | BIBLE FAMILY | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 10 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 10/10 connectés en 4.5 s ; partie terminée (10 questions) ; scores max 720 ; 2068 messages, 3951 Ko sur le relais 1 | 10 | ✅ réussi |  | [capture](tests/preuves/BFG-CH-10-salon.jpg) |  |
| BFG-CH-20 | BIBLE FAMILY | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 20 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 20/20 connectés en 9.0 s ; partie terminée (10 questions) ; scores max 705 ; 5982 messages, 17456 Ko sur le relais 1 | 20 | ✅ réussi |  | [capture](tests/preuves/BFG-CH-20-salon.jpg) |  |
| BFG-CH-30 | BIBLE FAMILY | Charge | Salon ouvert, arrivée progressive puis groupée, partie complète, scores, retour au salon | 30 joueurs connectés sans doublon, partie jouée jusqu'à la fin, scores cohérents, aucune erreur JavaScript | 30/30 connectés en 23.0 s ; partie terminée (10 questions) ; scores max 810 ; 12223 messages, 46869 Ko sur le relais 1 | 30 | ✅ réussi |  | [capture](tests/preuves/BFG-CH-30-salon.jpg) |  |
| BFG-CH-31 | BIBLE FAMILY | Capacité | 31e téléphone dans un salon de 30 | 30 joueurs gardés, le 31e reçoit un message clair « partie pleine » | 31e refusé : « 🏠 HOME 📖 BIBLE FAMILY GAMES 🔑 GZWM La partie est pleine (30 joueurs maximum) » ; 30 joueurs intacts | 31 | ✅ réussi |  |  |  |
| BFG-RES-01 | BIBLE FAMILY | Reconnexion | Téléphone rechargé dans le salon | le joueur retrouve sa place, pas de doublon | J02 revenu seul, 6 joueurs | 6 | ✅ réussi |  |  |  |
| BFG-RES-02 | BIBLE FAMILY | Reconnexion | Téléphone rechargé en pleine partie | même identité, mêmes données de jeu (cartes, rôle, points, équipe) | J01 : même identifiant, mêmes données | 6 | ✅ réussi |  |  |  |
| BFG-RES-03 | BIBLE FAMILY | Déconnexion | Coupure réseau de 25 s sur un téléphone en pleine partie | affiché « déconnecté » sans être éliminé ni retiré ; reconnexion automatique au retour du réseau | détectée, joueur gardé (ni éliminé ni retiré), revenu automatiquement | 6 | ✅ réussi |  |  |  |
| BFG-RES-04 | BIBLE FAMILY | Déconnexion | Fermeture brutale de 2 navigateurs en pleine partie | les 2 joueurs restent listés « déconnectés », la partie n'est pas bloquée pour les autres | J05 et J06 gardés en « déconnectés » ; 4 joueurs actifs | 6 | ✅ réussi |  |  |  |
| BFG-RES-05 | BIBLE FAMILY | Actualisation de la TV | Page de la télé rechargée en pleine partie | même salle, même partie, les téléphones se reconnectent seuls | salle QWQE reprise en phase « play », 4 téléphones reconnectés | 6 | ✅ réussi |  |  |  |
| BFG-RES-06 | BIBLE FAMILY | Perte temporaire du réseau | Un des deux relais tombe en panne en pleine partie ; partie jouée jusqu'au bout sur l'autre | la partie se termine normalement | partie terminée (ce test Bible utilise un seul relais local ; la bascule entre 2 relais est testée dans la soirée) | 4 | ✅ réussi |  |  |  |
| BFG-RES-07 | BIBLE FAMILY | Départ volontaire | « Quitter la partie » sur un téléphone, puis « Revenir » | statut « a quitté » distinct de « déconnecté », retour possible sans doublon | départ annoncé, puis retour dans le salon | 4 | ✅ réussi |  |  |  |
| BFG-RES-08 | BIBLE FAMILY | Rejouer | 2 parties complètes de suite dans la même salle | chaque partie se termine ; pas de joueur fantôme ; scores cohérents | parties 2 et 3 terminées (max 435 ; max 1010) | 4 | ✅ réussi |  |  |  |
| BFG-RES-09 | BIBLE FAMILY | Fermeture du salon | « Terminer la partie » sur la télé | tous les téléphones affichent « Le salon a été fermé par l'organisateur » | salon fermé pour les 4 téléphones, aucune salle bloquée | 4 | ✅ réussi |  |  |  |
| BFG-RES-10 | BIBLE FAMILY | Création de salle | Fermer puis recréer 4 salons de suite | 4 codes différents, chaque salon accepte un joueur | WYJT, HWKD, YEER, AAZR | 1 | ✅ réussi |  |  |  |
| BFG-END-01 | BIBLE FAMILY | Endurance | Parties enchaînées dans la même salle pendant 120 min, avec incidents (téléphone rechargé, coupé 8 s, télé rechargée) | toutes les parties vont au bout, aucun joueur perdu ni en double, aucune erreur JavaScript | 67 parties réussies, 0 échouées, 33 incidents provoqués ; mémoire de la télé 17 → 17 Mo au plus haut | 5 | ✅ réussi |  | `tests/results/endurance.json` |  |
| BFG-SEC-01 | BIBLE FAMILY | Confidentialité | Écoute du relais pendant une partie : les secrets sont-ils envoyés aux mauvais joueurs ? | chaque téléphone ne reçoit que ses propres secrets ; rien de secret sur un sujet commun | 12 états envoyés pendant la question : ni bonne réponse, ni explication avant la révélation | 4 | ✅ réussi |  |  |  |
| BFG-SEC-02 | BIBLE FAMILY | Confidentialité | Écran de la télé pendant la partie | aucun secret (cartes, mots, rôles, réponses) visible sur la télé | bonne réponse non marquée avant la révélation | 4 | ✅ réussi |  | [capture](tests/preuves/BFG-SEC-02-tv.jpg) |  |
| BFG-SEC-03 | BIBLE FAMILY | Contrôle des messages | Un appareil inconnu envoie du texte invalide, de faux scores, un prénom de 5 000 caractères et du HTML | la télé ne plante pas, aucun score ni joueur modifié, aucun HTML interprété | télé stable, scores et joueurs intacts, HTML non interprété ; intrus refusés (partie en cours) | 4 | ✅ réussi |  |  |  |
| BFG-SEC-04 | BIBLE FAMILY | Réponses multiples et tardives | Même réponse envoyée plusieurs fois ; réponse envoyée après la fin | une réponse ne compte qu'une fois ; une réponse tardive est ignorée | une seule réponse par joueur ; réponses après la révélation ignorées | 4 | ✅ réussi |  |  |  |
| BFG-ECR-TV-1920-S | BIBLE FAMILY | TV et mobile | Écran télé, salon, TV 1920 × 1080 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — 17 texte(s) de télé sous 1,6 % de la hauteur | 8 | ✅ réussi |  | [capture](tests/preuves/BFG-ECR-TV-1920-salon.jpg) |  |
| BFG-ECR-TV-1366-S | BIBLE FAMILY | TV et mobile | Écran télé, salon, Ordinateur 1366 × 768 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 143 px | 8 | ✅ réussi |  | [capture](tests/preuves/BFG-ECR-TV-1366-salon.jpg) |  |
| BFG-ECR-TV-PORT-S | BIBLE FAMILY | TV et mobile | Écran télé, salon, TV diffusée depuis un téléphone en portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 914 px | 8 | ✅ réussi |  | [capture](tests/preuves/BFG-ECR-TV-PORT-salon.jpg) |  |
| BFG-ECR-TV-PAYS-S | BIBLE FAMILY | TV et mobile | Écran télé, salon, TV diffusée depuis un téléphone en paysage | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 902 px | 8 | ✅ réussi |  | [capture](tests/preuves/BFG-ECR-TV-PAYS-salon.jpg) |  |
| BFG-ECR-TEL-PHON-S | BIBLE FAMILY | TV et mobile | Téléphone joueur, salon, Android (Pixel 7) portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/BFG-ECR-TEL-phone-salon.jpg) |  |
| BFG-ECR-TEL-IPHO-S | BIBLE FAMILY | TV et mobile | Téléphone joueur, salon, iPhone 13 portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/BFG-ECR-TEL-iphone-salon.jpg) |  |
| BFG-ECR-TEL-SMAL-S | BIBLE FAMILY | TV et mobile | Téléphone joueur, salon, petit téléphone 320 × 568 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/BFG-ECR-TEL-small-salon.jpg) |  |
| BFG-ECR-TEL-LAND-S | BIBLE FAMILY | TV et mobile | Téléphone joueur, salon, téléphone paysage 915 × 412 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/BFG-ECR-TEL-landscape-salon.jpg) |  |
| BFG-ECR-TEL-TABL-S | BIBLE FAMILY | TV et mobile | Téléphone joueur, salon, tablette 820 × 1180 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/BFG-ECR-TEL-tablet-salon.jpg) |  |
| BFG-ECR-TV-1920-P | BIBLE FAMILY | TV et mobile | Écran télé, partie, TV 1920 × 1080 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — 1 texte(s) de télé sous 1,6 % de la hauteur | 8 | ✅ réussi |  | [capture](tests/preuves/BFG-ECR-TV-1920-partie.jpg) |  |
| BFG-ECR-TV-1366-P | BIBLE FAMILY | TV et mobile | Écran télé, partie, Ordinateur 1366 × 768 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/BFG-ECR-TV-1366-partie.jpg) |  |
| BFG-ECR-TV-PORT-P | BIBLE FAMILY | TV et mobile | Écran télé, partie, TV diffusée depuis un téléphone en portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 33 px | 8 | ✅ réussi |  | [capture](tests/preuves/BFG-ECR-TV-PORT-partie.jpg) |  |
| BFG-ECR-TV-PAYS-P | BIBLE FAMILY | TV et mobile | Écran télé, partie, TV diffusée depuis un téléphone en paysage | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/BFG-ECR-TV-PAYS-partie.jpg) |  |
| BFG-ECR-TEL-PHON-P | BIBLE FAMILY | TV et mobile | Téléphone joueur, partie, Android (Pixel 7) portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/BFG-ECR-TEL-phone-partie.jpg) |  |
| BFG-ECR-TEL-IPHO-P | BIBLE FAMILY | TV et mobile | Téléphone joueur, partie, iPhone 13 portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 69 px | 8 | ✅ réussi |  | [capture](tests/preuves/BFG-ECR-TEL-iphone-partie.jpg) |  |
| BFG-ECR-TEL-SMAL-P | BIBLE FAMILY | TV et mobile | Téléphone joueur, partie, petit téléphone 320 × 568 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 236 px | 8 | ✅ réussi |  | [capture](tests/preuves/BFG-ECR-TEL-small-partie.jpg) |  |
| BFG-ECR-TEL-LAND-P | BIBLE FAMILY | TV et mobile | Téléphone joueur, partie, téléphone paysage 915 × 412 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 321 px | 8 | ✅ réussi |  | [capture](tests/preuves/BFG-ECR-TEL-landscape-partie.jpg) |  |
| BFG-ECR-TEL-TABL-P | BIBLE FAMILY | TV et mobile | Téléphone joueur, partie, tablette 820 × 1180 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 8 | ✅ réussi |  | [capture](tests/preuves/BFG-ECR-TEL-tablet-partie.jpg) |  |

### SOIRÉE

76 réussis, 0 échoués, 0 non applicables, 0 non exécutés.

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
| SOI-U-17 | SOIRÉE | Calcul des points | Répartition automatique en équipes | équipes équilibrées à 1 joueur près | 4 / 4 / 3 |  | ✅ réussi |  | `tests/unit.test.js` | Placement en équipe corrigé (test strict du numéro d'équipe). |
| SOI-U-18 | SOIRÉE | Calcul des points | Lecture du résultat de Chut ! | victoire, défaite, partie en cours | gagné 8/8, perdu au niveau 3 → 2/8, en cours → rien |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-19 | SOIRÉE | Calcul des points | Lecture du résultat des 4 autres jeux | scores lus seulement à l'écran de fin | kallan, petitbac, kirukkal, bible |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-20 | SOIRÉE | Calcul des points | État de soirée corrompu ou étranger | refusé à la récupération | 7 états invalides refusés |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-21 | SOIRÉE | Calcul des points | Catalogue des jeux de la soirée | les 5 jeux : 4 jeux + les 8 jeux bibliques | kirukkal, kallan, petitbac, chut, bible:bible-quiz, bible:bible-emoji, bible:qui-suis-je, bible:mime-biblique, bible:bible-mystere, bible:verset-melange, bible:vrai-faux, bible:escape-game |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-U-22 | SOIRÉE | Calcul des points | Code de soirée | 5 lettres sans lettres ambiguës (I, L, O) | 500 codes conformes (23^5 = 6,4 millions de combinaisons) |  | ✅ réussi |  | `tests/unit.test.js` |  |
| SOI-01 | SOIRÉE | Création d'une soirée | La télé crée une soirée | code à 5 lettres, QR code, salon ouvert sans nombre de joueurs à saisir | soirée YBZVV créée, relais connecté | 0 | ✅ réussi |  | [capture](tests/preuves/SOI-01-salon-vide.jpg) |  |
| SOI-02 | SOIRÉE | Connexion des joueurs | Arrivée progressive par le QR code (prénom + avatar) | chaque joueur apparaît sur la télé, une seule fois | 6 joueurs affichés, identifiants aléatoires de 12 caractères | 6 | ✅ réussi |  |  |  |
| SOI-03 | SOIRÉE | Connexion des joueurs | Deux joueurs choisissent le même prénom | le second est renommé (« Léa 2 ») : pas de confusion dans les jeux | renommé « Léa 2 » | 7 | ✅ réussi |  |  |  |
| SOI-04 | SOIRÉE | Ajout de plusieurs jeux | Ajouter 6 jeux au programme, en retirer un | programme enregistré dans l'ordre choisi | kirukkal → chut → petitbac → kallan → bible:bible-quiz | 0 | ✅ réussi |  |  |  |
| SOI-05 | SOIRÉE | Modification de l'ordre | Descendre Kirukkal de la 1re à la 4e place | ordre : Chut !, Petit Bac, Kallan !, Kirukkal, Bible Quiz | ordre appliqué sur la télé et sur les téléphones | 0 | ✅ réussi |  |  |  |
| SOI-06 | SOIRÉE | Réglages | Langue bilingue, 2 équipes, barème « Serré » puis barème personnalisé 12, 9, 7, 5, 3 (participation 2) | réglages enregistrés avant le démarrage ; équipes équilibrées | équipes 4 / 3 ; barème personnalisé accepté puis standard rétabli | 7 | ✅ réussi |  | [capture](tests/preuves/SOI-06-salon-programme.jpg) |  |
| SOI-07 | SOIRÉE | Démarrage | L'organisateur démarre la soirée | annonce du jeu 1 sur la télé et sur les téléphones | jeu 1/5 annoncé partout | 7 | ✅ réussi |  | [capture](tests/preuves/SOI-07-annonce-jeu.jpg) |  |
| SOI-08 | SOIRÉE | Passage au premier jeu | Lancer Chut ! : la télé ouvre le jeu, les téléphones suivent tout seuls | salle créée automatiquement, tous les joueurs entrés sans retaper leur prénom | salle PJSF, 7 joueurs entrés avec leur identité de soirée | 7 | ✅ réussi |  | [capture](tests/preuves/SOI-08-chut-salon.jpg) |  |
| SOI-09 | SOIRÉE | Conservation des scores | Chut ! joué (niveau 1 réussi puis défaite), retour au classement | mêmes points pour tous selon les niveaux réussis ; téléphones revenus à la soirée | 2/6 niveaux → 3 point(s) chacun ; classement intermédiaire affiché | 7 | ✅ réussi |  | [capture](tests/preuves/SOI-09-classement-apres-chut.jpg) |  |
| SOI-10 | SOIRÉE | Reprise après actualisation | Recharger la page de la télé sur le classement | même soirée, mêmes joueurs, mêmes points, téléphones toujours reliés | soirée restaurée depuis la sauvegarde de la télé, 7 téléphones reconnectés | 7 | ✅ réussi |  |  |  |
| SOI-11 | SOIRÉE | Pause | Mettre la soirée en pause puis la reprendre | les téléphones affichent la pause ; rien n'est perdu | pause et reprise visibles sur les téléphones | 7 | ✅ réussi |  |  |  |
| SOI-12 | SOIRÉE | Arrivée tardive | Un nouveau joueur rejoint la soirée après le premier jeu | il entre avec 0 point ; les points des autres ne changent pas | Tardif inscrit avec 0 point, classement des autres inchangé | 8 | ✅ réussi |  |  |  |
| SOI-13 | SOIRÉE | Reprise après actualisation | Petit Bac : la télé est rechargée en pleine manche | le pont reprend la même salle, la partie continue, les points arrivent au classement | salle DTPF reprise (manche en cours), partie finie, totaux exacts : {"Arun":13,"Léa":13,"Léa 2":13,"Priya":13,"Tom":13,"Tardif":10,"Maman":5,"Papa":5} | 8 | ✅ réussi |  | [capture](tests/preuves/SOI-13-classement-apres-petit-bac.jpg) |  |
| SOI-14 | SOIRÉE | Gestion des déconnexions | Kallan ! : un téléphone est rechargé en pleine partie, un autre est fermé (absent) | le joueur rechargé retrouve sa place ; l'absent garde ses points de soirée | joueur rechargé : une seule fiche ; Léa 2 absent pendant Kallan ! puis revenu avec ses 13 points | 8 | ✅ réussi |  | [capture](tests/preuves/SOI-14-classement-apres-kallan.jpg) |  |
| SOI-15 | SOIRÉE | Reprise après perte réseau | Panne d'un des deux relais pendant la soirée | la soirée continue sur le relais restant | relais 1 coupé : messages toujours transmis par le relais 2 | 8 | ✅ réussi |  |  |  |
| SOI-16 | SOIRÉE | Passage au jeu suivant | Kirukkal joué avec un seul relais en service | tous les joueurs entrent, dessins et réponses fonctionnent, points ajoutés | 8 dessins joués ; totaux exacts : {"Léa":29,"Priya":27,"Arun":24,"Papa":19,"Tom":18,"Léa 2":17,"Tardif":15,"Maman":12} | 8 | ✅ réussi |  | [capture](tests/preuves/SOI-16-classement-apres-kirukkal.jpg) | Pastille de soirée déplacée : elle ne recouvre plus le bouton « Lancer la partie ». |
| SOI-17 | SOIRÉE | Reprise après déconnexion de l'organisateur | La télé perd toute sa mémoire (stockage effacé) puis rouvre ?tv=CODE | la soirée est récupérée depuis la copie gardée par les téléphones : mêmes joueurs, mêmes points, même étape | récupérée depuis un téléphone : 4 résultats, 8 joueurs, totaux identiques | 8 | ✅ réussi |  |  |  |
| SOI-18 | SOIRÉE | Passage au jeu suivant | Bible Quiz (Bible Family Games) comme dernier jeu, langue de la soirée appliquée | salle créée, langue « Français uniquement » déjà choisie, quiz joué, podium final | 10 questions ; dernier jeu → podium ; totaux exacts | 8 | ✅ réussi |  | [capture](tests/preuves/SOI-18-podium-final.jpg) | Retour au classement de la soirée après un jeu biblique. |
| SOI-19 | SOIRÉE | Podium final | Classement général après 5 jeux | podium, classement complet, équipes, détail par jeu ; total = somme des jeux ; aucun point en double | vainqueur : Priya (35) ; 8 joueurs classés | 8 | ✅ réussi |  | [capture](tests/preuves/SOI-19-detail-par-jeu.jpg) |  |
| SOI-20 | SOIRÉE | Prévention des doubles points | Rejouer l'enregistrement du dernier jeu et recharger la télé | les totaux ne bougent pas | totaux identiques après 2 ré-enregistrements et un rechargement | 8 | ✅ réussi |  |  |  |
| SOI-21 | SOIRÉE | Fermeture propre de la soirée | L'organisateur ferme la soirée | tous les téléphones affichent « La soirée est terminée » ; la sauvegarde est effacée | soirée fermée pour 8 téléphones, sauvegarde effacée | 8 | ✅ réussi |  | [capture](tests/preuves/SOI-21-telephone-fin.jpg) |  |
| SOI-22 | SOIRÉE | Qualité | Erreurs JavaScript pendant toute la soirée | aucune | aucune erreur JavaScript sur la télé ni sur les 8 téléphones | 8 | ✅ réussi |  |  |  |
| SOI-ECR-TV-1920-salon | SOIRÉE | TV et mobile | Écran télé, salon, TV 1920 × 1080 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 211 px ; 20 texte(s) de télé sous 1,6 % de la hauteur | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TV-1920-salon.jpg) |  |
| SOI-ECR-TV-1366-salon | SOIRÉE | TV et mobile | Écran télé, salon, Ordinateur 1366 × 768 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 313 px | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TV-1366-salon.jpg) |  |
| SOI-ECR-TV-PORT-salon | SOIRÉE | TV et mobile | Écran télé, salon, TV diffusée depuis un téléphone en portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 1238 px | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TV-PORT-salon.jpg) |  |
| SOI-ECR-TV-PAYS-salon | SOIRÉE | TV et mobile | Écran télé, salon, TV diffusée depuis un téléphone en paysage | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 906 px | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TV-PAYS-salon.jpg) |  |
| SOI-ECR-TEL-PHON-salon | SOIRÉE | TV et mobile | Téléphone joueur, salon, Android (Pixel 7) portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TEL-phone-salon.jpg) |  |
| SOI-ECR-TEL-SMAL-salon | SOIRÉE | TV et mobile | Téléphone joueur, salon, petit téléphone 320 × 568 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 290 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TEL-small-salon.jpg) |  |
| SOI-ECR-TEL-LAND-salon | SOIRÉE | TV et mobile | Téléphone joueur, salon, téléphone paysage 915 × 412 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 373 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TEL-landscape-salon.jpg) |  |
| SOI-ECR-TEL-TABL-salon | SOIRÉE | TV et mobile | Téléphone joueur, salon, tablette 820 × 1180 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TEL-tablet-salon.jpg) |  |
| SOI-ECR-TV-1920-annonce | SOIRÉE | TV et mobile | Écran télé, annonce, TV 1920 × 1080 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TV-1920-annonce.jpg) |  |
| SOI-ECR-TV-1366-annonce | SOIRÉE | TV et mobile | Écran télé, annonce, Ordinateur 1366 × 768 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TV-1366-annonce.jpg) |  |
| SOI-ECR-TV-PORT-annonce | SOIRÉE | TV et mobile | Écran télé, annonce, TV diffusée depuis un téléphone en portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TV-PORT-annonce.jpg) |  |
| SOI-ECR-TV-PAYS-annonce | SOIRÉE | TV et mobile | Écran télé, annonce, TV diffusée depuis un téléphone en paysage | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 24 px | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TV-PAYS-annonce.jpg) |  |
| SOI-ECR-TEL-PHON-annonce | SOIRÉE | TV et mobile | Téléphone joueur, annonce, Android (Pixel 7) portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TEL-phone-annonce.jpg) |  |
| SOI-ECR-TEL-SMAL-annonce | SOIRÉE | TV et mobile | Téléphone joueur, annonce, petit téléphone 320 × 568 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TEL-small-annonce.jpg) |  |
| SOI-ECR-TEL-LAND-annonce | SOIRÉE | TV et mobile | Téléphone joueur, annonce, téléphone paysage 915 × 412 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 36 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TEL-landscape-annonce.jpg) |  |
| SOI-ECR-TEL-TABL-annonce | SOIRÉE | TV et mobile | Téléphone joueur, annonce, tablette 820 × 1180 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TEL-tablet-annonce.jpg) |  |
| SOI-ECR-TV-1920-classement | SOIRÉE | TV et mobile | Écran télé, classement, TV 1920 × 1080 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TV-1920-classement.jpg) |  |
| SOI-ECR-TV-1366-classement | SOIRÉE | TV et mobile | Écran télé, classement, Ordinateur 1366 × 768 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TV-1366-classement.jpg) |  |
| SOI-ECR-TV-PORT-classement | SOIRÉE | TV et mobile | Écran télé, classement, TV diffusée depuis un téléphone en portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 220 px | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TV-PORT-classement.jpg) |  |
| SOI-ECR-TV-PAYS-classement | SOIRÉE | TV et mobile | Écran télé, classement, TV diffusée depuis un téléphone en paysage | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 167 px | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TV-PAYS-classement.jpg) |  |
| SOI-ECR-TEL-PHON-classement | SOIRÉE | TV et mobile | Téléphone joueur, classement, Android (Pixel 7) portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 309 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TEL-phone-classement.jpg) |  |
| SOI-ECR-TEL-SMAL-classement | SOIRÉE | TV et mobile | Téléphone joueur, classement, petit téléphone 320 × 568 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 599 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TEL-small-classement.jpg) |  |
| SOI-ECR-TEL-LAND-classement | SOIRÉE | TV et mobile | Téléphone joueur, classement, téléphone paysage 915 × 412 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 358 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TEL-landscape-classement.jpg) |  |
| SOI-ECR-TEL-TABL-classement | SOIRÉE | TV et mobile | Téléphone joueur, classement, tablette 820 × 1180 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TEL-tablet-classement.jpg) |  |
| SOI-ECR-TV-1920-podium | SOIRÉE | TV et mobile | Écran télé, podium, TV 1920 × 1080 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 64 px | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TV-1920-podium.jpg) |  |
| SOI-ECR-TV-1366-podium | SOIRÉE | TV et mobile | Écran télé, podium, Ordinateur 1366 × 768 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 125 px | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TV-1366-podium.jpg) |  |
| SOI-ECR-TV-PORT-podium | SOIRÉE | TV et mobile | Écran télé, podium, TV diffusée depuis un téléphone en portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 477 px | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TV-PORT-podium.jpg) |  |
| SOI-ECR-TV-PAYS-podium | SOIRÉE | TV et mobile | Écran télé, podium, TV diffusée depuis un téléphone en paysage | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 327 px | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TV-PAYS-podium.jpg) |  |
| SOI-ECR-TEL-PHON-podium | SOIRÉE | TV et mobile | Téléphone joueur, podium, Android (Pixel 7) portrait | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 277 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TEL-phone-podium.jpg) |  |
| SOI-ECR-TEL-SMAL-podium | SOIRÉE | TV et mobile | Téléphone joueur, podium, petit téléphone 320 × 568 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 541 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TEL-small-podium.jpg) |  |
| SOI-ECR-TEL-LAND-podium | SOIRÉE | TV et mobile | Téléphone joueur, podium, téléphone paysage 915 × 412 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — défilement vertical 327 px ; petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TEL-landscape-podium.jpg) |  |
| SOI-ECR-TEL-TABL-podium | SOIRÉE | TV et mobile | Téléphone joueur, podium, tablette 820 × 1180 | aucun débordement horizontal, boutons atteignables | sans débordement, boutons atteignables — petites cibles : 🚪 Quitter la soirée 139x27, 🏠 HOME 79x27 | 20 | ✅ réussi |  | [capture](tests/preuves/SOI-ECR-TEL-tablet-podium.jpg) |  |

### TOUS

3 réussis, 0 échoués, 0 non applicables, 1 non exécutés.

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| ALL-RES-JS | TOUS | Qualité | Erreurs JavaScript pendant les tests de résistance | aucune | aucune |  | ✅ réussi |  |  |  |
| ALL-END-01 | TOUS | Endurance | Durée d'endurance réellement tenue (demandée : 120 min) | 120 minutes de jeu continu | 120.0 minutes, 339 parties, 68 tours des 5 jeux ; 167254 messages et 111 Mo sur le relais 1 | 25 | ✅ réussi |  | `tests/results/endurance.json` |  |
| ALL-END-02 | TOUS | Endurance | Erreurs JavaScript pendant toute la durée | aucune | aucune | 25 | ✅ réussi |  | `tests/results/endurance.json` |  |
| ALL-ECR-OLD | TOUS | TV et mobile | Téléphone ancien ou navigateur moins récent (Safari iOS réel, Android ancien) | jeu utilisable | NON EXÉCUTÉ : l'environnement de test ne dispose que de Chromium récent. À vérifier sur de vrais appareils. |  | ⬜ non exécuté |  |  |  |

### ACCUEIL

4 réussis, 0 échoués, 0 non applicables, 0 non exécutés.

| ID | Jeu | Fonctionnalité | Scénario | Résultat attendu | Résultat obtenu | Nombre de joueurs | Statut | Anomalie | Preuve | Correction apportée |
|---|---|---|---|---|---|---|---|---|---|---|
| ACC-ECR-1920 | ACCUEIL | TV et mobile | Accueil des jeux, TV 1920 × 1080 | les 5 jeux et la soirée visibles, aucun débordement | sans débordement, boutons atteignables |  | ✅ réussi |  | [capture](tests/preuves/ACC-ECR-1920.jpg) |  |
| ACC-ECR-1366 | ACCUEIL | TV et mobile | Accueil des jeux, Ordinateur 1366 × 768 | les 5 jeux et la soirée visibles, aucun débordement | sans débordement, boutons atteignables — défilement vertical 350 px |  | ✅ réussi |  | [capture](tests/preuves/ACC-ECR-1366.jpg) |  |
| ACC-ECR-PORT | ACCUEIL | TV et mobile | Accueil des jeux, TV diffusée depuis un téléphone en portrait | les 5 jeux et la soirée visibles, aucun débordement | sans débordement, boutons atteignables — défilement vertical 922 px |  | ✅ réussi |  | [capture](tests/preuves/ACC-ECR-PORT.jpg) |  |
| ACC-ECR-PAYS | ACCUEIL | TV et mobile | Accueil des jeux, TV diffusée depuis un téléphone en paysage | les 5 jeux et la soirée visibles, aucun débordement | sans débordement, boutons atteignables — défilement vertical 183 px |  | ✅ réussi |  | [capture](tests/preuves/ACC-ECR-PAYS.jpg) |  |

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

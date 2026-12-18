# Plan de corrections

Suite de `AUDIT_TECHNIQUE.md`. Chaque ligne indique la gravité, ce qui a été fait dans cette Pull Request, et ce qui reste à décider. Les tests cités sont dans `RAPPORT_TESTS.md` (simulations automatisées, pas de test réel).

## 1. Corrigé dans cette Pull Request

| ID | Gravité | Jeu | Anomalie | Correction | Vérifié par |
|---|---|---|---|---|---|
| A-22 | Importante | Chut, Kallan, Petit Bac, Bible | « Quitter la partie » puis « Revenir » aussitôt : la nouvelle connexion était coupée par la fermeture différée de l'ancienne. | La fermeture différée ne vise plus que l'ancienne connexion (une ligne par jeu). | `*-RES-07`, `*-RES-08` (échec avant, réussite après) |
| A-11 | Mineure | Petit Bac | Paramètre de test `?broker=` accepté hors `localhost`. | Accepté seulement quand la page est servie depuis `localhost`, comme dans les autres jeux. | `PBA-CH-*`, `PBA-RES-06` |
| A-12 | Mineure | Bible | `?broker=` limité à un relais de test. | Liste de relais acceptée (localhost uniquement). Aucun effet en production. | `SOI-15`, `SOI-18` |
| A-15 | Mineure | Accueil | Étiquettes « nombre de joueurs » dépassées. | « 2 à 30 », « 3 à 30 », « jusqu'à 30 ». | `tests/regles/hub.js` |
| A-16 | Mineure | Documentation | README racine : un seul relais décrit. | README mis à jour, sections Soirée et Qualité ajoutées. | relecture |
| A-18 | Amélioration | Tous | Pas de soirée multijeux. | Nouveau dossier `soiree/` + passerelle `soiree/bridge.js` (inerte hors soirée). | `SOI-U-*`, `SOI-*` |
| A-19 | Amélioration | Tous | Pas de campagne de tests rejouable. | Dossier `tests/`. | `npm test` |

Défauts de la nouvelle soirée trouvés par ses propres tests, corrigés avant livraison :

| Défaut | Correction | Vérifié par |
|---|---|---|
| Personne n'était placé dans une équipe (comparaison `null >= 0`). | Test strict du numéro d'équipe. | `SOI-U-17` |
| La pastille « Soirée » recouvrait le bouton « Lancer la partie » de Kirukkal sur la télé. | Pastille plus petite, rangée à côté de « HOME / Terminer », ou au-dessus sur écran étroit. | `SOI-16`, `SOI-ECR-*` |
| Après un jeu biblique, la télé repartait vers l'accueil au lieu du classement de la soirée. | Pendant une soirée, « l'accueil » de Bible Family Games est le classement de la soirée. | `SOI-18` |
| Chaque « bonjour » d'un téléphone déjà connu renvoyait tout l'état à tout le monde. | Diffusion seulement si quelque chose a changé. | `SOI-02`, `SOI-10` |

Modifications apportées aux jeux existants (toutes isolées, aucune règle de jeu changée) :

- Les 5 jeux : une ligne `window.__game` (lecture de l'état par la soirée et par les tests) et une balise `<script>` pour la passerelle, qui ne fait rien sans `?soiree=CODE` dans l'adresse.
- Chut, Kallan, Kirukkal : paramètre de test `?broker=` limité à `localhost` (déjà présent dans Petit Bac et Bible).
- Chut, Kallan, Petit Bac, Bible : la correction A-22.

## 2. À décider par Jackson (non modifié)

> **Mise à jour du 18/12/2026** : A-01 et A-02 sont traités sur la branche `audit-corrections-securisation` (chiffrement de bout en bout `canal.js`, identité liée à l'appareil), en attente de fusion. Détails et limites : `SECURITE.md`.

Ces points changent une règle, un choix d'architecture ou le périmètre d'un autre fil. Rien n'a été touché.

| ID | Gravité | Sujet | Proposition | Effort | Risque si on ne fait rien |
|---|---|---|---|---|---|
| A-01 | Critique | Messages en clair (Chut, Petit Bac, Kirukkal, Bible) | Chiffrer avec une clé portée par le QR code (partie `#` de l'adresse) ; les codes tapés à la main gardent le mode actuel ou reçoivent un code plus long. | Moyen, jeu par jeu | Un tiers motivé peut lire les cartes, le mot à dessiner, les réponses. |
| A-02 | Critique | Usurpation d'un joueur | Jeton secret par joueur, jamais renvoyé en clair, vérifié par la télé. Demande le chiffrement A-01 pour être solide. | Moyen | Un tiers motivé peut jouer à la place de quelqu'un. |
| A-03 | Critique | Dépendance aux relais publics | Court terme : test réel à 10, 20, 30 joueurs. Long terme : un petit serveur à nous (WebSocket) si les relais limitent. | Test : 1 soirée. Serveur : important, avec un coût d'hébergement | Partie coupée sans prévenir. |
| A-05 | Importante | Trafic au carré (Kallan surtout : 246 Mo pour 30 joueurs en simulation) | N'envoyer que les changements, ou un état commun + une part privée. Kallan : chiffrer l'état commun une seule fois avec une clé de salle. | Moyen à important par jeu | Lenteurs ou coupures par les relais publics à partir de 15 à 20 joueurs. C'est le point à vérifier en premier en test réel. |
| A-04, A-17 | Importante | Codes et identifiants tirés avec `Math.random` | Passer à `crypto.getRandomValues`. Allonger le code à 5 lettres casserait les habitudes : à décider. | Faible | Faible aujourd'hui, utile avec A-01. |
| A-06 | Importante | Chut et Petit Bac : tout téléphone peut lancer ou avancer | Option « seul l'organisateur lance ». Change une habitude de jeu. | Faible | Départ lancé trop tôt par un joueur. |
| A-07 | Importante | Chut : un joueur connecté mais inactif bloque « prêt » | Bouton « passer ce joueur » pour l'organisateur après 30 s. Change une règle. | Faible | Partie bloquée jusqu'à intervention. |
| A-08 | Importante | Télé non transférable dans les jeux | Reprendre la mécanique de récupération de la soirée (copie de l'état sur un téléphone). | Moyen par jeu | Partie perdue si l'appareil télé tombe en panne. |
| A-09 | Importante | Kirukkal : traits sans accusé de réception | Renvoyer le dessin complet à intervalle régulier. Zone du fil Kirukkal. | Faible | Traits manquants sur réseau instable. |
| A-10 | Importante | Sauvegardes qui expirent (3 à 12 h) | Harmoniser à 12 h. | Faible | Reprise impossible le lendemain. |
| A-13, A-14 | Mineure | Kirukkal et Kallan : réglages son et animations incomplets | Un bouton « effets sonores » et le respect de « réduire les animations », comme dans la soirée. | Faible | Confort. |
| B-01 | Amélioration | Bible : plus de 3 niveaux hors Quiz | Demande de modifier le moteur commun `bible-games/shared/` (signalé par le fil des contenus bibliques). À planifier avec ce fil. | Moyen | Aucun. |

## 3. Ordre conseillé

1. Test réel d'une soirée (grille `GRILLE_RECETTE.md`), d'abord à 6 joueurs puis à 15 ou plus : c'est le seul moyen de savoir si A-03 et A-05 sont de vrais problèmes chez vous.
2. Selon le résultat : A-05 pour Kallan et Bible.
3. A-01 et A-02 ensemble, si les jeux sortent du cercle familial.
4. A-06, A-07, A-10, A-13, A-14 : petites améliorations de confort, au fil de l'eau.

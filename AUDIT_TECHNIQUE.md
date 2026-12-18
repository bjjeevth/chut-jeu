# Audit technique de chut-jeu

Date de l'audit : 16 décembre 2026. Périmètre : les 5 jeux publiés (CHUT !, KALLAN !, PETIT BAC, KIRUKKAL !, BIBLE FAMILY GAMES), l'accueil `jeux/` et la brique commune `presence.js`.

Méthode : lecture du code de chaque jeu, puis vérification par des tests automatisés (voir `RAPPORT_TESTS.md`). Tout ce qui est dit « mesuré » vient d'une **simulation sur une seule machine** (navigateurs Chromium pilotés par Playwright, relais MQTT locaux). Rien n'a été mesuré sur de vrais téléphones ni sur les relais publics : l'environnement de travail ne peut pas les joindre.

## 1. Architecture réelle

| Élément | Réalité |
|---|---|
| Hébergement | GitHub Pages : fichiers statiques uniquement, aucun serveur à nous. |
| Arbitre | La page ouverte sur la télé. Elle détient l'état de la partie, calcule les scores et l'envoie aux téléphones. |
| Téléphones | Simples télécommandes : ils affichent l'état reçu et envoient des actions. |
| Transport | Deux relais MQTT publics et gratuits en parallèle : `broker.hivemq.com:8884` et `broker.emqx.io:8084` (WebSocket chiffré TLS). Chaque message part sur les deux, le récepteur écarte les doublons. Si un relais tombe, l'autre suffit. |
| Sauvegarde | `localStorage` du navigateur de la télé (reprise après rechargement). Les téléphones gardent leur identifiant en `localStorage`. |
| Dépendances externes | `mqtt.js` et `qrcode-generator` chargés depuis jsDelivr, polices Google. Sans Internet rien ne fonctionne. |

Conséquence directe : **il n'y a aucun serveur qui fasse autorité**. La sécurité et la fiabilité reposent sur la page télé et sur deux services publics que nous ne maîtrisons pas (pas de garantie de disponibilité, de débit ni de confidentialité).

### Par jeu

| Jeu | Fichiers | Canal MQTT | Sauvegarde télé | Durée de la sauvegarde | Particularités |
|---|---|---|---|---|---|
| CHUT ! | `index.html` (racine) | `chutjeu/v1/CODE` | `chut-host` | 3 h | État complet renvoyé à chaque joueur à chaque action. |
| KALLAN ! | `kallan/index.html`, `kallan/game.js` | `kallanjeu/v2/CODE` | `kallan-host` | 6 h | Seul jeu chiffré de bout en bout (ECDH P-256 + AES-GCM). Adresse télé `?tv=CODE` pour reprendre. |
| PETIT BAC | `petit-bac/index.html` | `petitbacjeu/v2/CODE` | `pb-host` | 3 h | Phases salon, tirage, jeu, collecte, relecture, scores, final. |
| KIRUKKAL ! | `kirukkal/index.html`, `words.js` | `kirukkaljeu/v1/CODE` | `kirukkal-jeu-hote` | 6 h | Traits de dessin diffusés en continu, sans accusé de réception (QoS 0). |
| BIBLE FAMILY GAMES | `bible-games/` (moteur `shared/`, 8 jeux `games/`) | `biblefg/v1/CODE` | `bfg-host` | 12 h | Moteur commun, mode soirée interne aux 8 jeux bibliques. |

## 2. Ce qui fonctionne bien

- Salon ouvert sans saisir le nombre de joueurs, démarrage par l'organisateur, jusqu'à 30 joueurs dans les 5 jeux (le 31e est refusé proprement avec un message en français).
- Double relais avec dédoublonnage dans les 5 jeux.
- Reconnexion automatique d'un téléphone, statut « a quitté » distinct de « déconnecté », annonces d'arrivée et de départ, panneau organisateur (brique `presence.js`).
- Reprise de la partie après rechargement de la télé dans les 5 jeux.
- Boutons « 🏠 HOME » et « ⏹ Terminer la partie » partout, avec confirmation.
- Menus et navigation en français dans les 5 jeux. CHUT ! et PETIT BAC sont entièrement en français.

## 3. Constats, classés par gravité

Les identifiants renvoient au plan de corrections (`PLAN_CORRECTIONS.md`).

### Bloquants

Aucun constat bloquant : dans la simulation, les 5 jeux vont au bout d'une partie de 2 à 30 joueurs.

### Critiques

| ID | Jeu | Constat |
|---|---|---|
| A-01 | Chut, Petit Bac, Kirukkal, Bible | **Les messages circulent en clair sur des relais publics.** Toute personne qui connaît (ou devine) le code de la partie peut s'abonner au canal et lire : les cartes de chaque joueur (Chut), le mot secret du dessinateur (Kirukkal), les réponses de chacun avant la relecture (Petit Bac), les réponses données par les joueurs (Bible ; la bonne réponse, elle, n'est envoyée qu'à la révélation, vérifié par le test BFG-SEC-01). Un abonnement générique (`chutjeu/v1/#`) permet même d'écouter toutes les parties en cours. Seul Kallan chiffre ses messages. |
| A-02 | Tous | **Usurpation d'un joueur possible.** L'identité d'un joueur est un identifiant aléatoire envoyé dans les messages. Quiconque écoute le relais peut le relire et jouer à la place du joueur. Dans Kallan, le premier message d'arrivée (avec l'identifiant) passe aussi en clair. |
| A-03 | Tous | **Aucune garantie de service des relais.** HiveMQ et EMQX publics sont des services de démonstration : coupures, limites de débit ou de taille de message possibles sans préavis (une panne d'EMQX a déjà été vécue en test réel le 16/12). Le double relais réduit le risque, il ne le supprime pas. |

### Importants

| ID | Jeu | Constat |
|---|---|---|
| A-04 | Tous | Codes de partie de 4 lettres parmi 23 (279 841 possibilités) tirés avec `Math.random`. Suffisant contre le hasard, pas contre quelqu'un qui écoute le relais. |
| A-05 | Kallan, Bible, Chut, Kirukkal | Trafic qui croît comme le carré du nombre de joueurs : chaque action renvoie l'état à tous. Mesuré en simulation sur un relais pour une partie courte : Chut 30 joueurs = 6 390 messages et 13,6 Mo ; Kirukkal 30 joueurs = 6 751 messages et 12 Mo ; Bible Quiz 30 joueurs, 10 questions = 12 223 messages et 45,8 Mo. Le plus lourd est Kallan, parce que chaque état est chiffré séparément pour chaque joueur : 20 joueurs = 15 134 messages et 66 Mo, 30 joueurs = 39 877 messages et 246 Mo pour une seule partie. Les relais locaux l'encaissent ; un relais public peut limiter ou couper. C'est le premier risque pour une vraie partie à 20 ou 30. |
| A-06 | Chut, Petit Bac | N'importe quel téléphone peut lancer la partie, passer à la suite ou rejouer. Pratique en famille, mais un joueur peut faire avancer la partie sans l'organisateur. |
| A-07 | Chut | Un joueur connecté mais inactif bloque la phase « prêt » : l'exclusion automatique ne vise que les joueurs déconnectés depuis 2 minutes. L'organisateur doit le retirer à la main. |
| A-08 | Tous les jeux | La télé ne peut pas être transférée sur un autre appareil en cours de partie : si l'appareil de la télé tombe en panne, la partie est perdue (la sauvegarde est sur cet appareil). La nouvelle soirée multijeux, elle, peut être récupérée depuis les téléphones. |
| A-09 | Kirukkal | Traits de dessin envoyés sans accusé de réception : sur un réseau instable, des morceaux de dessin peuvent manquer. Choix de performance assumé, à vérifier en vrai. |
| A-10 | Tous | Les sauvegardes expirent (3 h à 12 h selon le jeu) et dépendent du navigateur : la navigation privée ou un nettoyage du navigateur les efface. |

### Mineurs

| ID | Jeu | Constat |
|---|---|---|
| A-22 | Chut, Kallan, Petit Bac, Bible | Un joueur qui touchait « Quitter la partie » puis « Revenir » dans la demi-seconde perdait sa nouvelle connexion : la télé le voyait « déconnecté » alors que son téléphone affichait le jeu. Trouvé par les tests de résistance, corrigé dans cette PR. |
| A-11 | Petit Bac | Le paramètre de test `?broker=` n'était pas limité à `localhost` (les 4 autres jeux le sont). Corrigé dans cette PR. |
| A-12 | Bible | `?broker=` n'acceptait qu'un seul relais de test : impossible de tester la panne d'un relais. Corrigé dans cette PR. |
| A-13 | Kirukkal | Pas de prise en compte du réglage système « réduire les animations », pas de bouton pour couper les effets sonores (seulement la voix). |
| A-14 | Kallan | Pas de bouton dédié aux effets sonores (musique et volume seulement). |
| A-15 | Accueil | Les étiquettes « nombre de joueurs » étaient dépassées (elles n'annonçaient pas 30). Corrigé dans cette PR. |
| A-16 | Documentation | Le `README.md` racine décrivait encore un seul relais pour Chut. Corrigé dans cette PR. |
| A-17 | Tous | Identifiants de joueurs tirés avec `Math.random` (8 caractères, 12 pour Bible) et non avec le générateur cryptographique du navigateur. |

### Améliorations

| ID | Sujet | Proposition |
|---|---|---|
| A-18 | Tous | Une soirée enchaînant plusieurs jeux avec classement cumulé. Réalisé dans cette PR (`soiree/`, voir `SOIREE_DE_JEUX.md`). |
| A-19 | Tous | Campagne de tests automatisés rejouable. Réalisé dans cette PR (`tests/`). |
| A-20 | Tous | N'envoyer que les changements d'état (ou un état public commun + une part privée) pour ramener le trafic à une croissance linéaire. |
| A-21 | Tous | Chiffrer les messages des 4 jeux en clair avec une clé portée par le QR code (dans la partie `#` de l'adresse, qui n'est jamais envoyée au relais). |

## 4. Limites réelles de sécurité des relais MQTT publics

> **Mise à jour du 18/12/2026 (branche `audit-corrections-securisation`, non fusionnée)** : les 5 jeux et la soirée chiffrent désormais leurs échanges de bout en bout et lient l'identité de chaque joueur à son appareil (A-01, A-02, A-21). Ce qui suit décrit la situation avant ce changement. Situation après, et limites qui restent : `SECURITE.md`.

Il faut le dire clairement : **le système n'est pas sécurisé au sens strict et ne doit pas être présenté comme tel.**

- Le transport est chiffré (TLS) entre chaque appareil et le relais, mais le relais lui-même voit tout, et tout abonné au bon canal aussi.
- Il n'y a ni compte ni mot de passe : la seule « barrière » est le code de 4 lettres, qui n'est pas un secret (il est affiché sur la télé et il circule dans le nom du canal).
- Rien n'empêche un tiers de publier de faux messages sur le canal d'une partie. Les jeux ignorent les messages mal formés (vérifié par `tests/securite.test.js`, voir le rapport), mais un tiers qui imite un joueur connu ne peut pas être distingué du vrai.
- Kallan chiffre le contenu de bout en bout : ses rôles secrets ne sont pas lisibles sur le relais. Cela ne protège pas contre l'usurpation d'un siège à l'arrivée.
- Aucune donnée personnelle n'est demandée : un prénom et un avatar, rien d'autre. Rien n'est stocké côté serveur par nous. Les relais publics peuvent en revanche journaliser ce qui passe.

Niveau de risque réaliste : pour un usage familial (code affiché dans le salon, partie de quelques dizaines de minutes), le risque est faible, car il faut qu'un tiers veuille nuire et connaisse les canaux. Pour un usage public (événement, diffusion du code en ligne), ces limites deviennent sérieuses.

Pour une vraie garantie il faudrait un serveur à nous (WebSocket avec salles et jetons), ce qui sort du « gratuit, rien à maintenir » choisi jusqu'ici. À décider par Jackson, voir le plan.

## 5. Ce qui n'a pas pu être vérifié

- Comportement sur de vrais téléphones Android et iPhone, sur de vraies télévisions, en Wi-Fi ou en 4G.
- Tenue des relais publics à 20 ou 30 joueurs.
- Mise en veille réelle d'un téléphone (simulée par une coupure réseau du navigateur).
- Anciens navigateurs : seul Chromium récent est disponible dans l'environnement de test.
- Voix tamoule et audio : dépendent de l'appareil.
- Exactitude des traductions tamoules : hors périmètre, aucune n'est déclarée validée.

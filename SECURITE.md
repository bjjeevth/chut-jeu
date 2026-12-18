# Sécurité des parties : chiffrement de bout en bout

Ce document décrit la protection des échanges entre la télé et les téléphones (lot 1 de la mission « audit correctif et sécurisation » du 18/12/2026), ce qu'elle protège, ce qu'elle ne protège pas, et comment la vérifier.

Il ne concerne pas le code d'accès au site (page « Bienvenue sur Chut-Jeu ») : voir la section 6.

## 1. Le problème corrigé

Les jeux passent par deux relais MQTT publics et gratuits (HiveMQ et EMQX), ouverts à tous. Le lien entre chaque appareil et le relais est chiffré (TLS), mais le relais lui-même, et toute personne abonnée au bon sujet, voyaient les messages. L'audit du 18/12 a reproduit, en simulation, 22 attaques :

| Réf. | Ce qu'un inconnu pouvait faire | Jeux concernés |
|---|---|---|
| SEC-1 | Voir le code de chaque partie en s'abonnant à `<jeu>/#` | Chut, Kallan, Petit Bac, Kirukkal, Bible |
| SEC-2 | Lire les secrets : cartes (Chut), réponses (Petit Bac), mot à dessiner (Kirukkal), réponses des joueurs (Bible) | 4 jeux (Kallan chiffrait déjà) |
| SEC-3 | Prendre la place d'un joueur en rejouant son identifiant lu sur le relais | les 5 jeux |
| SEC-4 | Envoyer des commandes d'organisateur (lancer, passer, remettre les scores à 0) | Chut, Petit Bac, Kirukkal |

## 2. Ce qui a changé

Une brique commune, `canal.js`, chiffre tous les échanges. Elle est copiée telle quelle dans chaque dossier de jeu (`canal.js` pour Chut, `petit-bac/`, `kirukkal/`, `kallan/`, `bible-games/shared/`, `soiree/`, `famille/commun/`) pour que chaque jeu reste indépendant. Un test vérifie que les copies sont identiques.

- **Clé de salle dans le QR code.** La télé tire au hasard une clé de 128 bits. Elle est ajoutée au QR code après le `#` de l'adresse (`…?p=ABCD#k=…`). Cette partie de l'adresse n'est jamais envoyée par le navigateur à un serveur ni au relais. Le texte de l'adresse affiché sous le QR code ne la montre pas.
- **Sujets masqués.** Les sujets MQTT sont dérivés de la clé : le code de la partie n'apparaît plus sur le relais quand on entre par le QR code.
- **Une clé par téléphone.** Chaque téléphone fait un échange de clés (ECDH P-256) avec la télé, authentifié par la clé de salle. Chaque connexion a deux clés AES-GCM de 256 bits (une par sens) : un joueur ne peut pas lire les messages d'un autre joueur, même s'il a scanné le même QR code.
- **Identité liée à l'appareil.** Chaque téléphone a une clé de signature (ECDSA P-256) propre à la salle, gardée sur l'appareil. Il signe chaque connexion. La télé lie l'identifiant du joueur à cette clé : rejouer l'identifiant d'un autre ne donne plus sa place.
- **Messages numérotés.** Un message rejoué, forgé ou reçu deux fois (deux relais) est écarté.
- **Code tapé à la main.** Sans QR code, le téléphone demande la clé à la télé par un échange de clés sur un sujet qui contient le code. Ce chemin reste disponible (il est utile), mais il est moins sûr : voir la section 4.
- **Interception détectée.** Si deux « télés » différentes répondent au même téléphone, il abandonne la connexion et recommence.
- **Reprise.** Une télé rechargée avec « Reprendre la partie » garde la même clé de salle : les téléphones se reconnectent seuls, sans rescanner. Une nouvelle partie a toujours une nouvelle clé.
- **Soirée de jeux.** La soirée a sa propre clé (dans son QR code) ; elle transmet aux téléphones la clé de la salle de chaque jeu.

Aucune règle de jeu n'a été modifiée. Le mode `?local` (onglets d'un même ordinateur, sans relais) n'est pas chiffré, comme avant : rien ne sort de l'ordinateur.

## 3. Ce qui est vérifié (simulation)

Tous ces tests sont des **simulations** sur une seule machine (Chromium sans écran, relais MQTT locaux). Aucun test réel sur plusieurs appareils ni sur les relais publics n'a été fait.

- `tests/canal.test.js` : la brique seule, dans Node (écoute du relais, usurpation, message forgé et rejoué, fausse télé, reprise, nouvelle salle, copies identiques).
- `tests/intrusion.test.js` : les attaques de l'audit rejouées sur les 5 jeux (écoute par le QR code et par le code, usurpation, rejeu, messages invalides).
- `tests/securite.test.js` : secrets visibles seulement par leur destinataire, commandes forgées refusées.
- `tests/organisateur.test.js` : commandes d'organisateur envoyées par un vrai téléphone de la salle, non désigné, refusées (Chut !, Petit Bac) ; co-animateur ; « Passer » un joueur inactif.
- Les autres suites (charge, résistance, soirée, écrans, endurance, règles) vérifient qu'aucun jeu n'est cassé.

Commande : `cd tests && npm install && node run.js canal intrusion securite organisateur`.

## 4. Limites réelles (ce que le chiffrement ne fait pas)

- **Un joueur présent connaît la clé de salle** (il a scanné le QR code). Il ne peut ni lire les messages privés des autres ni prendre leur place, mais il peut, avec un programme modifié, perturber la connexion d'un autre téléphone au moment où elle s'établit (la tentative est détectée et la connexion recommence).
- **Code tapé à la main** : le code passe sur le relais pendant la demande de clé. Quelqu'un qui surveille le relais à ce moment-là pourrait entrer dans le salon comme un nouveau joueur, visible sur la télé. Il ne pourrait ni lire les secrets des autres joueurs ni prendre leur place. Scanner le QR code évite ce risque.
- **Le relais voit toujours** qui communique, quand, et la taille des messages (pas leur contenu).
- **Navigateur récent obligatoire** : le chiffrement utilise Web Crypto, disponible dans les navigateurs actuels en `https`. Un navigateur trop ancien affiche une explication au lieu de jouer sans chiffrement.
- **Appareil de la télé** : la clé de salle est gardée dans le stockage du navigateur de la télé (pour la reprise), au plus 24 h. Quelqu'un qui a accès à cet appareil peut la lire.
- **Commandes d'organisateur** (SEC-4) : un inconnu ne peut plus les envoyer (chiffrement). Depuis le lot 3 (décision de Jackson du 18/12/2026), un joueur présent ne peut plus non plus lancer, faire avancer ou relancer Chut ! et Petit Bac : seuls la télé et le co-animateur 👑 qu'elle désigne le peuvent, et la télé vérifie l'expéditeur (un téléphone modifié est ignoré). Kirukkal réservait déjà ces commandes à son administrateur. Limite : le co-animateur désigné a les mêmes droits que la télé pour ces commandes.

## 5. Pour les développeurs

- Télé : `Canal.hote({sujet, code, relais, stock, reprise, ouverture}, m => …, onUp)` ; `r.envoyer(f, d)`, `r.diffuser(d)`, `r.lien()` (à ajouter à l'adresse du QR code).
- Téléphone : `Canal.client({sujet, code, relais, stock, f}, (d, tous) => …, onUp)` ; `r.envoyer(d)`.
- Après une modification de `canal.js` à la racine, recopier le fichier dans les 5 dossiers et lancer `node tests/canal.test.js`.
- Sujets : `chutjeu/v2/`, `petitbacjeu/v3/`, `kirukkaljeu/v2/`, `kallanjeu/v3/`, `biblefg/v2/`, `soireejeu/v2/`, `famillejeu/v1/` (téléphones de la Page 2, copie `famille/commun/canal.js` ; la vidéo du mime passe de pair à pair en WebRTC, chiffrée par le navigateur, seule sa mise en relation passe par le canal). Les anciennes versions ne se parlent pas avec les nouvelles : une télé et des téléphones doivent avoir la même version de la page (recharger les pages après une mise à jour).

## 6. Code d'accès au site (barrière de courtoisie)

Décision du 18/12/2026 : **solution A**, code d'accès vérifié dans le navigateur, sur GitHub Pages, sans service payant ni changement d'adresse. La protection réelle des parties reste le chiffrement décrit plus haut.

### Ce que fait le code

- L'adresse du site (`https://bjjeevth.github.io/chut-jeu/`) ouvre la page « Bienvenue sur CHUT-JEU » : logo, champ du code, bouton « ACCÉDER AUX JEUX », bouton pour afficher ou masquer le code.
- Après le bon code : « CHUT-JEU – CHOISIS TON ESPACE », avec la Page 1 (jeux avec téléphones) et la Page 2 (jeux en famille), et un bouton « Se déconnecter ».
- Les pages d'accueil des jeux `jeux/` et `famille/` sont gardées : sans session, elles renvoient vers la bienvenue, qui y ramène après le code.
- **Les jeux eux-mêmes ne demandent pas de code** : un invité qui scanne le QR code de la télé arrive directement dans la partie.
- Chut ! a quitté la racine pour `chut/`. Les anciens liens et QR codes (`?p=CODE`, `?local`, `?soiree=…`, clé `#k=…`) sont renvoyés automatiquement vers `chut/`.

### Comment c'est fait

- `acces/config.js` contient seulement : un numéro de version, un sel aléatoire et l'**empreinte** du code (PBKDF2-SHA-256, 310 000 itérations). Le code lui-même n'est écrit nulle part dans le dépôt.
- Le navigateur calcule l'empreinte du code tapé et la compare. Le code n'est jamais mis dans l'adresse (le champ n'a pas de nom de formulaire), ni dans la console, ni dans les messages d'erreur, ni dans le stockage du navigateur.
- Session : le navigateur garde seulement `{version, date de fin}` pendant 12 h. « Se déconnecter » l'efface.
- Essais : 5 libres, puis 30 s d'attente, doublée à chaque nouvelle erreur, jusqu'à 15 min (compte à rebours affiché).
- Majuscules, accents, espaces et tirets ne comptent pas (« Girafe tambour » = « girafe-tambour »).
- Hors connexion, les pages s'ouvrent sans code (pour que les jeux en famille restent jouables sans Internet).
- Pages non indexées par les moteurs de recherche (`noindex`).

### Changer le code, fermer l'accès de tout le monde, code oublié

Une seule procédure pour les trois cas, sans interface d'administration :

1. Ouvrir `https://bjjeevth.github.io/chut-jeu/acces/nouveau-code.html`.
2. Taper le nouveau code deux fois (ou « 🎲 Proposer un code au hasard » : 4 mots), puis « Préparer le nouveau code ».
3. Copier le texte affiché et le coller à la place du contenu de `acces/config.js` sur GitHub (crayon ✏️, puis « Commit changes »). Ne jamais écrire le code lui-même dans GitHub.
4. Attendre la mise à jour du site (1 à 2 min, jusqu'à 10 min selon les caches).

Le numéro de version augmente : **toutes les sessions ouvertes se ferment** et chacun doit taper le nouveau code. L'ancien code n'est pas nécessaire : c'est le compte GitHub du projet qui fait foi (à protéger par la double authentification).

### Limites, à dire franchement

- C'est une **barrière de courtoisie**, pas une protection : la vérification a lieu dans le navigateur. Quelqu'un qui connaît l'adresse d'un jeu (`chut/`, `kallan/`…) l'ouvre sans code, et une personne qui sait modifier une page dans son navigateur peut faire croire à une session.
- L'empreinte est publique (le dépôt est public). Avec un code court, elle peut être retrouvée par essais massifs hors du site. D'où la règle : au moins 3 mots ; le code proposé au hasard en a 4, pris dans une liste de 637 mots (environ 37 bits : de l'ordre d'un mois de calcul sur une carte graphique haut de gamme pour le retrouver, en sachant comment il est fabriqué). Un code plus long est plus sûr.
- L'attente après 5 erreurs est comptée dans le navigateur : vider le stockage du navigateur la remet à zéro.
- Une vraie protection d'accès demande un serveur (solution B présentée dans le rapport : Cloudflare Workers, ou Cloudflare Access), avec un changement d'hébergement.

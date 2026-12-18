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

Une brique commune, `canal.js`, chiffre tous les échanges. Elle est copiée telle quelle dans chaque dossier de jeu (`canal.js` pour Chut, `petit-bac/`, `kirukkal/`, `kallan/`, `bible-games/shared/`, `soiree/`) pour que chaque jeu reste indépendant. Un test vérifie que les copies sont identiques.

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
- Les autres suites (charge, résistance, soirée, écrans, endurance, règles) vérifient qu'aucun jeu n'est cassé.

Commande : `cd tests && npm install && node run.js canal intrusion securite`.

## 4. Limites réelles (ce que le chiffrement ne fait pas)

- **Un joueur présent connaît la clé de salle** (il a scanné le QR code). Il ne peut ni lire les messages privés des autres ni prendre leur place, mais il peut, avec un programme modifié, perturber la connexion d'un autre téléphone au moment où elle s'établit (la tentative est détectée et la connexion recommence).
- **Code tapé à la main** : le code passe sur le relais pendant la demande de clé. Quelqu'un qui surveille le relais à ce moment-là pourrait entrer dans le salon comme un nouveau joueur, visible sur la télé. Il ne pourrait ni lire les secrets des autres joueurs ni prendre leur place. Scanner le QR code évite ce risque.
- **Le relais voit toujours** qui communique, quand, et la taille des messages (pas leur contenu).
- **Navigateur récent obligatoire** : le chiffrement utilise Web Crypto, disponible dans les navigateurs actuels en `https`. Un navigateur trop ancien affiche une explication au lieu de jouer sans chiffrement.
- **Appareil de la télé** : la clé de salle est gardée dans le stockage du navigateur de la télé (pour la reprise), au plus 24 h. Quelqu'un qui a accès à cet appareil peut la lire.
- **Commandes d'organisateur** (SEC-4) : un inconnu ne peut plus les envoyer. En revanche, un joueur présent peut toujours lancer ou faire avancer la partie là où les règles actuelles le permettent (Chut, Petit Bac) : c'est une question de règle, en attente de décision, pas de chiffrement.

## 5. Pour les développeurs

- Télé : `Canal.hote({sujet, code, relais, stock, reprise, ouverture}, m => …, onUp)` ; `r.envoyer(f, d)`, `r.diffuser(d)`, `r.lien()` (à ajouter à l'adresse du QR code).
- Téléphone : `Canal.client({sujet, code, relais, stock, f}, (d, tous) => …, onUp)` ; `r.envoyer(d)`.
- Après une modification de `canal.js` à la racine, recopier le fichier dans les 5 dossiers et lancer `node tests/canal.test.js`.
- Sujets : `chutjeu/v2/`, `petitbacjeu/v3/`, `kirukkaljeu/v2/`, `kallanjeu/v3/`, `biblefg/v2/`, `soireejeu/v2/`. Les anciennes versions ne se parlent pas avec les nouvelles : une télé et des téléphones doivent avoir la même version de la page (recharger les pages après une mise à jour).

## 6. Code d'accès au site

Le site est hébergé sur GitHub Pages, qui ne sert que des fichiers statiques. Un code d'accès vérifié dans le navigateur ne peut être qu'une barrière de courtoisie : quelqu'un qui lit le code source ou connaît l'adresse d'un jeu peut passer outre. Une vraie protection d'accès demande un serveur (par exemple Cloudflare). Le choix entre les deux solutions est présenté dans le rapport d'audit et attend une décision.

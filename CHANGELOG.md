# Journal des changements

Les versions publiées sont celles fusionnées sur `main` (GitHub Pages). Une ligne « non fusionné » décrit une Pull Request en attente d'accord.

## 19/12/2026 : plus de mots dans les jeux (PR #21, fusionnée)

Aucune règle de jeu ne change.

- **Kallan !** : 163 → **395 paires** (paires difficiles 23 → 112), environ 15 paires de plus par thème et 2 thèmes nouveaux, « 🌳 Nature & météo » et « 🗺️ Lieux & voyages ». La grille des thèmes garde le même nombre de lignes à l'écran. **408 voix tamoules de secours** créées (eSpeak NG), avec l'outil `kallan/outils/generer-audio.js` pour les régénérer. Version des scripts `words.js` et `audio/index.js` passée à `?v=3` pour que les navigateurs prennent la nouvelle liste.
- **Kirukkal !** : 1 526 → **1 739 mots** (mode Enfants 304 → 343), surtout des mots faciles à dessiner et les catégories les moins fournies (films tamouls, famille, maison, cuisine, mots insolites). Le vérificateur ne signale aucune erreur et aucun avertissement nouveau.
- **Petit Bac** : **16 catégories en option** (36 au lieu de 20), par exemple Couleur, Fruit ou légume, Dessin animé, Mot anglais, Chose qui vole, Lieu biblique. Elles apparaissent en touchant « + 16 autres idées » dans l'onglet Catégories : par défaut l'écran reste exactement comme avant (même hauteur en 1920×1080, 1366×768 et 1280×720). Les préréglages Classique, Famille et Expert ne changent pas. Tout reste en français.
- **Page 2, Devine-moi !** : 729 → **867 mots** (mots repris de Kirukkal ! régénérés, 35 films et dessins animés en plus), 148 → **230 fiches « mots interdits »**, 22 → **39 défis fous**.
- **Page 2, Œil de Lynx** : 90 → **147 objets**, dont deux familles nouvelles (oiseaux, instruments de musique).
- Tout le tamoul ajouté a été écrit par Claude et porte le statut « à relire » : il n'est validé nulle part.
- Ajouts de contenu seulement, à une exception près : ce bouton « + 16 autres idées » de Petit Bac (quelques lignes dans `petit-bac/index.html`).

## 19/12/2026 : corrections de l'audit et améliorations (Petit Bac, Kirukkal !, Kallan !, Bible Family Games) (PR #22, fusionnée le 20/12/2026)

Corrections

- **Petit Bac** : « Retour à l'accueil » sur le podium ferme maintenant le salon. Avant, les téléphones restaient bloqués sur « reconnexion » ; ils affichent désormais « Le salon a été fermé par l'organisateur », et la télé ne propose plus de « Reprendre » la partie fermée.
- **Kirukkal !** : le bouton 🚪 de l'en-tête de la télé (salon et classement final, double appui) ferme aussi le salon pour tous les téléphones avant de quitter.
- **Kirukkal !** : le téléphone de l'animateur ne peut plus envoyer que les commandes de son écran (lancer, pause, indice, passer). Un téléphone modifié pouvait auparavant quitter ou remettre les scores à zéro sur la télé.
- **Kirukkal !, mode Duel** : le nombre de manches est compté une seule fois au lancement. Fini « Manche 3 / 2 » ; en difficulté « Progression », les niveaux montent régulièrement (1, 3, 6 à 6 joueurs au lieu de 1, 5, 8).
- **Kallan !, trafic** : la télé envoie la partie commune de l'état (ce que la télé affiche aussi) une seule fois pour tous, chiffrée avec la clé de diffusion de `canal.js`, et seulement la partie secrète (mot, vote) à chaque téléphone. Les changements rapprochés sont regroupés (un envoi toutes les 80 ms au plus) et la liste des joueurs part en format compact. Mesures en simulation dans la description de la PR. Si la partie commune ne lui parvient plus, un téléphone redemande l'état complet au bout de 2,5 s.

Améliorations

- **Kirukkal !, dessins resynchronisés** : toutes les 3 s pendant le dessin, la télé diffuse une signature de chaque ardoise (quelques octets). Un téléphone dont l'image diffère redemande l'image complète ; le dessinateur se recale sur l'image de la télé (la même pour tous), sans perdre le trait qu'il est en train de tracer.
- **Écran gardé allumé** sur les téléphones de Kallan ! et de Bible Family Games (comme Chut ! et Petit Bac), quand le navigateur le permet.
- **Kallan !, salon de la télé** : tout tient sur une télé 1920 × 1080 jusqu'à 30 joueurs, sans rien faire défiler ni passer sous les boutons HOME / Terminer (QR code à côté du code, avatars plus petits, dernières parties sous les thèmes). Les annonces d'arrivée s'affichent dans la bande du titre au lieu de couvrir le choix de la langue.

Règle modifiée (**décision de Jackson le 19/12/2026 ; cas « personne n'est éliminé » validé avec la fusion le 20/12/2026**)

- **Kallan !, vote** : plus de tirage au sort. Le joueur le plus voté est éliminé, même s'il n'a reçu qu'un seul vote (c'était déjà le cas). En cas d'égalité, on revote une fois entre les ex æquo ; si personne n'a voté, on revote une fois entre tous. Si l'égalité (ou l'absence de vote) persiste, **personne n'est éliminé** et un nouveau tour d'indices commence ; avant, le sort désignait un éliminé. Règle affichée dans « 📖 Règles ».

Tests

- Nouvelle suite `tests/correctifs.test.js` (12 scénarios, simulation). Compteur d'octets envoyés par le relais ajouté au test de charge. Test de confidentialité de Kallan ! (KAL-SEC-01) adapté à l'état en deux parties. `tests/run.js` indique à `kirukkal/tests/niveaux.test.js` où trouver ses bibliothèques (KIR-N01 échouait dans un nouveau conteneur). 10 lignes ajoutées à la recette réelle (`GRILLE_RECETTE.md`).

Sans changement

- Aucun contenu modifié (mots, versets). Chut !, la soirée de jeux, la Page 2 et les autres règles ne changent pas. Une télé et des téléphones doivent avoir la même version des pages (recharger après la mise à jour).

## 19/12/2026 : Bible Family Games, versets vérifiés et enrichis (PR #20, fusionnée)

Contenus (Verset mélangé et une référence de Vrai ou Faux)

- **239 versets au lieu de 124** : 115 versets ajoutés. Répartition : 56 paroles de Jésus, 52 psaumes, 46 enseignements, 33 promesses, 29 proverbes, 23 grands textes. Texte français recopié par programme de la Louis Segond 1910 et texte tamoul de la Bible tamoule Old Version, puis chaque paire relue pour vérifier qu'elle dit la même chose.
- **Tous les versets ont maintenant leur texte tamoul** : les 15 versets qui n'étaient proposés qu'en français (14 extraits et le Psaume 127.1) ont reçu le passage correspondant de la Bible tamoule.
- **Vérification** : texte français comparé à deux éditions numériques de la Segond 1910 (239/239 conformes) ; texte tamoul comparé à deux éditions numériques de la Old Version. 9 coquilles tamoules corrigées dans les versets existants, et la ponctuation du Psaume 27.1.
- Vrai ou Faux n° 4 (Jonas) : référence française `Jonas 2` au lieu de `Jonas 2.1`, numéroté différemment selon les éditions ; la référence tamoule `யோனா 1:17` est inchangée.
- Contrôle automatique : nouvelle option `--tamoul` (texte tamoul des versets) ; les Psaumes 8, 19, 34 et 46 sont maintenant signalés comme numérotés différemment selon les éditions. Résultat : 0 erreur, 0 avertissement (au lieu de 16).

Sans changement

- Aucun fichier de jeu ni du moteur commun modifié (`games/`, `shared/`, `index.html`). Le tamoul reste au statut « À relire » : rien n'est déclaré validé sans relecture par une personne qui maîtrise le tamoul.

## 18/12/2026 : Page 2, musique d'ambiance, modes de jeu et téléphones (PR #19, fusionnée)

Ajouts (Page 2 « Jeux en famille » seulement)

- **Musique d'ambiance** dans chacun des 5 jeux, composée en direct par le navigateur (aucun fichier, aucun droit) : un style par jeu. Bouton 🎵 pour la couper (choix gardé), curseur « Musique » dans 🔊. Coupée pendant le Blind Test (pour entendre les extraits).
- **Modes de jeu** : « 👤 Chacun pour soi » (un score par joueur, jusqu'à 16 ; « Solo » avec un seul joueur) ou « 👥 En équipes » (comme avant). Tous les jeux se jouent seul ou à plusieurs, sauf Devine-moi ! (2 joueurs au moins).
- **Téléphones en option** : QR code dès l'écran des joueurs ; un téléphone par joueur, par équipe, ou un seul qu'on se passe ; nouvelle page `famille/manette/`. Un seul scan pour la soirée : les téléphones suivent la télé d'un jeu à l'autre. Buzzer sur le téléphone (Logo Mystère, Blind Test, Œil de Lynx, rebond du Grand Quiz) ; réponses A B C D sur le téléphone (Grand Quiz, Œil de Lynx) ; **mot secret sur le téléphone** dans Devine-moi ! (et titre à fredonner dans le Blind Test), la télé montrant une animation ; **vidéo du mime** filmée par le téléphone et affichée sur la télé ; **dessin sur le téléphone** affiché en direct sur la télé.
- Liaison chiffrée de bout en bout (`famille/commun/canal.js`, copie identique de la brique commune) sur les relais HiveMQ + EMQX ; vidéo de pair à pair (WebRTC), même Wi-Fi conseillé.
- Nouvelle suite de tests : `tests/famille-telephones.test.js` (17 scénarios, simulation).

Sans changement

- Sans téléphone (ou « 🚫 Jouer sans téléphone »), les jeux se jouent sur la télé exactement comme avant, hors ligne compris. Règles des jeux inchangées ; seuls les textes s'adaptent au mode (« joueur » au lieu d'« équipe ») et les règles affichées mentionnent les téléphones. Aucun fichier de la Page 1 ni d'un autre jeu modifié.

## 18/12/2026 : nouveaux titres des cartes Page 1 et Page 2 (PR #18, fusionnée)

- Page « Choisis ton espace », titres choisis par Jackson : carte Page 1 « JEUX INTERACTIFS » (au lieu de « JEUX EXISTANTS ») et carte Page 2 « JEUX EN ÉQUIPES » (au lieu de « JEUX EN FAMILLE »). Seuls ces deux titres changent : les adresses, les jeux et le nom des pages elles-mêmes (en-tête de la Page 2, choix sur `jeux/`) restent identiques.

## 18/12/2026 : contenus enrichis de Bible Family Games visibles en ligne (PR #17, fusionnée)

Correction

- **Bible Family Games en ligne** : GitHub Pages passe le site dans Jekyll, qui ne publie pas les fichiers dont le nom commence par `_`. `bible-games/content/_lib.js` (ajouté le 16/12 avec la PR #13) n'était donc pas servi : en ligne, les contenus enrichis ne se chargeaient pas (13 erreurs JavaScript ; par exemple 40 émojis au lieu de 184, 32 Vrai/Faux au lieu de 215). Ajout d'un fichier vide `.nojekyll` à la racine : GitHub Pages publie alors les fichiers tels quels. Aucun fichier de jeu modifié, aucun renommage.
- Effet secondaire, sans lien avec les jeux : les copies HTML que Jekyll fabriquait à partir des documents `.md` (par exemple `CHANGELOG.html`) disparaissent ; les `.md` restent publiés tels quels.

## 18/12/2026 : audit correctif et sécurisation (PR #16, fusionnée)

Lot 1 : chiffrement des échanges

- **Chiffrement de bout en bout** des échanges télé-téléphones dans Chut !, Petit Bac, Kirukkal, Kallan !, Bible Family Games et la soirée de jeux : brique commune `canal.js` (copiée dans chaque dossier). Clé de salle dans le QR code (après le `#`), sujets masqués, une clé par téléphone, messages numérotés. Les relais publics ne voient plus ni le code (entrée par QR code), ni les cartes, mots, réponses ou prénoms.
- **Identité liée à l'appareil** : rejouer l'identifiant d'un autre joueur ne donne plus sa place.
- Navigateur sans Web Crypto : explication affichée au lieu de jouer sans chiffrement.
- Documentation : `SECURITE.md` (ce qui est protégé, limites réelles).
- Défauts trouvés par les tests et corrigés : reconnexion après une coupure (Petit Bac), boucle de refus d'un téléphone usurpateur, téléphone entré par le code qui ne retrouvait pas une télé remplacée ; dans la soirée, un téléphone déjà inscrit patiente 60 s (au lieu de 12) quand la télé redémarre.

Lot 2 : page de bienvenue et code d'accès

- L'adresse du site ouvre **« Bienvenue sur CHUT-JEU »** : logo, code d'accès (afficher / masquer), bouton « ACCÉDER AUX JEUX », puis **« CHUT-JEU – Choisis ton espace »** (Page 1 / Page 2) et « Se déconnecter ».
- Code d'accès = **barrière de courtoisie** : seule son empreinte (PBKDF2) est dans `acces/config.js` ; 5 essais puis attente de 30 s doublée à chaque erreur (15 min au plus) ; session de 12 h ; changer le code, fermer l'accès de tout le monde ou remplacer un code oublié avec `acces/nouveau-code.html`. Limites dites dans `SECURITE.md` § 6.
- **Chut ! déplacé dans `chut/`** (seule adresse de jeu modifiée) : les anciens liens et QR codes (`?p=CODE`, `?local`, `?soiree=…`) sont renvoyés automatiquement.
- `jeux/` et `famille/` sont gardées par le code (pas les jeux : les invités entrent par le QR code sans code) et gagnent un lien « 🏠 Accueil ». Hors connexion, la Page 2 s'ouvre sans code.

Lot 3 : organisateur seul aux commandes (**changement de règle validé par Jackson le 18/12/2026**)

- **Chut ! et Petit Bac** : seuls la télé ou un **co-animateur 👑** que la télé désigne dans le salon (liste « Co-animateur », « Personne : la télé seulement » par défaut) lancent la partie, font avancer (niveau suivant, correction, manche suivante) et relancent. Avant, n'importe quel téléphone pouvait le faire. Le refus est vérifié par la télé : un téléphone modifié qui envoie quand même la commande est ignoré. Les autres téléphones affichent « L'organisateur lance… depuis la télé ».
- **Chut !, joueur inactif** : si un joueur connecté ne touche pas « Je suis prêt » pendant 45 secondes, un bouton « ⏭ Passer » apparaît sous son nom sur la télé. Il le met prêt pour ne pas bloquer la table ; il garde ses cartes et est prévenu sur son téléphone. Un joueur déconnecté ne bloquait déjà pas la table (inchangé).
- Règles affichées dans les deux jeux mises à jour.

Tests

- Nouvelles suites : `tests/canal.test.js` (brique seule, Node), `tests/intrusion.test.js` (attaques de l'audit rejouées sur les 5 jeux), `tests/acces.test.js` (code d'accès, bienvenue, anciennes adresses) et `tests/organisateur.test.js` (commandes réservées, co-animateur, « Passer »). Simulations uniquement.

Sans changement

- Aucune autre règle modifiée (Kallan !, Kirukkal, Bible Family Games, Page 2). Aucun contenu modifié ; aucune adresse de jeu modifiée sauf Chut ! (renvoi automatique). Mode `?local` inchangé. Une télé et des téléphones doivent avoir la même version des pages (recharger après la mise à jour).

## 17/12/2026 : Page 2 « Jeux en famille » (PR #15, fusionnée)

Ajouts

- **Page 2** (`famille/`) : cinq jeux à jouer sur un seul écran, sans téléphone, en équipes : Logo Mystère, Blind Test, Le Grand Quiz, Devine-moi ! et Œil de Lynx. Socle commun (joueurs, équipes automatiques, réglages, présentation, pause, correction des scores, sauvegarde et reprise, podium), fonctionnement hors ligne après la première visite. Documentation : `famille/README.md`, `famille/CONTENUS.md`.
- Accueil commun (`jeux/`) : choix « 📱 Jeux avec téléphones (Page 1) / 📺 Jeux en famille (Page 2) ». Ajout seulement : aucune ligne existante modifiée.
- Tests automatisés de la Page 2 : `famille/tests/` (simulations, voir `famille/tests/RAPPORT.md`).

Sans changement

- Aucun jeu de la Page 1 modifié. `kirukkal/words.js` est lu par un outil de la Page 2, pas modifié.

## 17/12/2026 : audit, tests de résistance et soirée multijeux (PR #14, fusionnée)

Ajouts

- **Soirée de jeux** (`soiree/`) : un seul salon et un seul QR code pour enchaîner plusieurs jeux parmi les 5 (et les 8 jeux bibliques), programme modifiable, langue, équipes, classement cumulé individuel et par équipes, podium final, barème de points réglable, arrivées tardives, pause, reprise après rechargement de la télé, récupération de la soirée depuis un téléphone. Mode d'emploi : `SOIREE_DE_JEUX.md`.
- **Passerelle** `soiree/bridge.js`, chargée par les 5 jeux et inactive hors soirée : elle fait entrer les joueurs dans chaque jeu avec leur identité de soirée et rapporte le résultat.
- **Campagne de tests automatisés** (`tests/`) : charge de 2 à 30 joueurs, résistance, sécurité, multi-écrans, endurance, soirée de bout en bout. Ce sont des simulations ; aucun test réel n'est revendiqué.
- Documents : `AUDIT_TECHNIQUE.md`, `PLAN_CORRECTIONS.md`, `RAPPORT_TESTS.md`, `GRILLE_RECETTE.md`, `SOIREE_DE_JEUX.md`, ce journal.
- Accueil : carte « Soirée de jeux », étiquettes de nombre de joueurs à jour.

Corrections

- Chut !, Kallan !, Petit Bac, Bible Family Games : « Quitter la partie » puis « Revenir » aussitôt ne coupe plus la nouvelle connexion.
- Petit Bac : le paramètre de test `?broker=` n'est accepté que depuis `localhost`.
- Bible Family Games : le paramètre de test `?broker=` accepte deux relais locaux.
- README racine : description du double relais.

Sans changement

- Aucune règle de jeu modifiée. Aucun contenu modifié (`kirukkal/words.js`, `bible-games/content/`). Les adresses des jeux sont inchangées.

## 16/12/2026

- Bible Family Games : contenus enrichis des 8 jeux, 6 niveaux au quiz, 5 scénarios d'Escape Game, contrôle automatique des contenus (PR 13). Détail : `BIBLE_FAMILY_CONTENTS.md`.
- Kirukkal ! : 1 526 mots, 26 catégories, 8 niveaux, réglage Difficulté, points et temps bonus aux niveaux élevés, mémoire des mots joués, contrôle automatique des mots (PR 12). Détail : `CONTENUS_KIRUKKAL.md`. Tests `kirukkal/tests/niveaux.test.js` : KIR-D01 à D04 (base de mots), N01 à N14 (niveaux et progression), E01 à E04 (écrans), A01 à A05 (page des mots), Z01 (erreurs JavaScript). Tout le tamoul reste « à relire ».
- Absences, arrivées en cours de partie, choix de langue par l'organisateur, boutons « HOME » et « Terminer la partie » dans Chut !, Kallan !, Petit Bac et Kirukkal ! (PR 11).
- Bible Family Games v0.2 : les 8 jeux, langue avant chaque partie, HOME, Terminer, soirée familiale interne (PR 10).
- Salon ouvert jusqu'à 30 joueurs et brique de présence commune `presence.js` dans les 5 jeux (PR 9).
- Accueil commun `jeux/` (PR 8).
- Bible Family Games : socle et Bible Quiz (PR 7).
- Petit Bac : version complète (PR 6).
- Nouveau jeu Kirukkal ! (PR 5).
- Kallan ! v2 : chiffrement, double relais, reprise de la télé, voix tamoule de secours (PR 4).
- Chut ! : double relais HiveMQ + EMQX après une panne d'EMQX en test réel (PR 3).
- Premières versions de Petit Bac (PR 2) et de Kallan ! (PR 1).

## 15/12/2026

- Première version de Chut !, puis passage de WebRTC à un relais MQTT.

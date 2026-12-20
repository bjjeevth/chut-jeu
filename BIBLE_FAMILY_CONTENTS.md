# Bible Family Games — inventaire des contenus

Document de référence des contenus des 8 jeux de `bible-games/` : ce qui existe, d'où cela vient,
ce qui a été contrôlé, ce qui ne l'a pas été, et comment ajouter du contenu sans toucher au moteur.

Dernière mise à jour : 19 décembre 2026 (versets vérifiés et enrichis). Les chiffres ci-dessous sont ceux affichés par
`node bible-games/tools/check-content.js --bible lsg.json --tamoul bible.json` (0 erreur, 0 avertissement).

## 1. Où en est-on : développé, testé, validé

| | État |
|---|---|
| **Développé** | Tous les contenus ci-dessous sont écrits, chargés par les 8 jeux et jouables. |
| **Contrôlé automatiquement** | Structure, doublons, niveaux, références (livre, chapitre, verset existants), présence du français et du tamoul, liens entre fichiers : 0 erreur. Texte français des 239 versets comparé mot à mot à la Louis Segond 1910 ; texte tamoul des 239 versets comparé à la Bible tamoule Old Version (contrôle `--tamoul`, ajouté le 19/12). |
| **Vérifié à la main par Claude** | Les faits des nouvelles questions, affirmations, indices, cartes et scénarios ont été relus un par un contre le texte Louis Segond 1910 (plus de 400 versets consultés). Cela reste une relecture par une IA, pas par un bibliste. |
| **Testé en simulation** | Parties automatiques sur 1 écran TV + 4 téléphones simulés (navigateurs Chromium, relais MQTT local) : les 8 jeux, les 5 scénarios d'Escape Game résolus de bout en bout, les nouveaux réglages. **Aucun test sur de vrais téléphones ni sur Internet.** |
| **Validé par un locuteur tamoul** | **Rien.** Aucune traduction tamoule n'a été relue par une personne compétente. |
| **Validé par une personne référente pour le contenu biblique** | **Rien.** À faire relire avant un usage en groupe d'église. |

## 2. Inventaire

| Jeu | Contenu | Objectif | Niveaux | Répartition |
|---|---|---|---|---|
| Bible Quiz | **323 questions** | 300 | Débutant 46 · Facile 48 · Intermédiaire 80 · Avancé 64 · Expert 55 · Challenge 30 | Ancien Testament 165, Nouveau Testament 155 ; 16 thèmes |
| Bible Emoji | **184 énigmes** | 150 | Facile 41 · Moyen 88 · Difficile 55 | 144 histoires (dont 41 miracles, 18 paraboles, 21 événements), 16 personnages, 8 lieux, 8 objets, 8 livres |
| Qui suis-je ? | **103 personnages** | 100 | Facile 16 · Moyen 29 · Difficile 58 | Ancien Testament 59, Nouveau Testament 44 ; 4 indices chacun |
| Mime biblique | **164 cartes** | 150 | Facile 63 · Moyen 62 · Difficile 39 | 63 actions, 87 scènes, 14 miracles (le jeu ajoute, selon le réglage, les 103 personnages et les 144 histoires) |
| Bible Mystère | **110 scènes** | 100 | Facile 31 · Moyen 58 · Difficile 21 | Scènes originales composées d'émojis |
| Verset mélangé | **239 versets** | 100 | Courts 38 · Moyens 139 · Longs 62 | Paroles de Jésus 56, Psaumes 52, Enseignements 46, Promesses 33, Proverbes 29, Grands textes 23 ; tous en français et en tamoul |
| Vrai ou Faux | **215 affirmations** | 200 | Facile 25 · Moyen 118 · Difficile 72 | 121 vraies, 94 fausses ; événements 102, personnages 51, enseignements 20, culture 20, lieux 12, chronologie 10 |
| Escape Game | **5 scénarios** | 5 | Facile 2 · Moyen 1 · Difficile 2 | 31 étapes au total |

Les **144 histoires communes** (`stories*.js`) servent de réponses à Bible Emoji, Bible Mystère et Mime.

### Thèmes du Bible Quiz (une question peut avoir plusieurs thèmes)

Ancien Testament 165 · Nouveau Testament 155 · Vie de Jésus 59 · Hommes de la Bible 53 · Familles bibliques 44 ·
Miracles 38 · Géographie biblique 37 · Femmes de la Bible 34 · Église primitive 32 · Livres bibliques 32 ·
Rois 30 · Culture biblique 30 · Prophètes 26 · Histoire et événements 26 · Disciples et apôtres 23 · Paraboles 13.

### Les 5 scénarios d'Escape Game

| Scénario | Niveau | Étapes | Passage | Énigmes |
|---|---|---|---|---|
| Le rouleau perdu (déjà publié) | facile | 6 | Toute la Bible | choix, code, mot à lettres réparties, frise à ordonner |
| L'arche avant la pluie | facile | 6 | Genèse 6 à 9 | mesures réparties entre les téléphones, calcul, mot, récit à ordonner |
| La grande sortie d'Égypte | moyen | 7 | Exode 3 à 15 | deux mots à lettres réparties, âges répartis, plaies à ordonner |
| Une nuit à Babylone | difficile | 6 | Daniel 1 à 6 | statue à ordonner, quatre renseignements répartis, mot manquant |
| Tempête sur le navire de Paul | difficile | 6 | Actes 27 et 28 | mot rare, journal de bord à ordonner, citations réparties |

Chaque scénario a une histoire, un objectif, deux indices par étape (un léger, puis un fort),
des réponses contrôlées et une conclusion narrative tirée du texte biblique.

## 3. Ce qui n'atteint pas tout à fait la demande

- **Niveaux** : seul le Bible Quiz a les 6 niveaux demandés. Les autres jeux gardent 3 niveaux, parce que leur
  moteur commun (`shared/rounds.js`) en prévoit 3 et que ce fichier n'était pas à modifier dans ce lot.
- **Bible Quiz, niveau Challenge** : 30 questions seulement, et 13 questions sur les paraboles. C'est jouable
  (une partie fait 5 à 20 questions) mais ce sont les deux zones les plus minces.
- **Qui suis-je ?** : 58 personnages sur 103 sont classés « difficile », car au-delà des 45 figures les plus
  connues, les personnages bibliques sont peu familiers des enfants.
- **Prononciation** : la prononciation en lettres latines des nouveaux contenus est calculée automatiquement
  à partir du texte tamoul. Elle est régulière, mais reste une aide approximative, à faire écouter.
- **Images et audio** : aucune image ni enregistrement n'a été ajouté. Les illustrations restent des émojis,
  la voix reste la synthèse vocale du navigateur.

## 4. Sources et droits

| Élément | Source | Droits |
|---|---|---|
| Références et citations françaises | Louis Segond 1910 | Domaine public |
| Texte français des versets (Verset mélangé) | Louis Segond 1910, fichier `versions/fr/lsg/lsg.json` du dépôt GitHub `midvash/bible-data`, comparé automatiquement | Domaine public. Typographie restaurée à la main (É, À, œ). À confronter une fois à une édition imprimée. |
| Texte tamoul des versets | Bible tamoule « Old Version », fichier `Tamil/bible.json` du dépôt GitHub `godlytalias/Bible-Database`, recoupé le 19/12/2026 avec l'édition de la Bible Society of India publiée sur bible.com (« TAOVBSI ») | **Droits à confirmer** : l'édition de la Bible Society of India porte la mention « Copyright © 2017 by The Bible Society of India. All rights reserved » (le texte de 1871 lui-même est ancien). Coquilles de la source corrigées (liste `ERRATA_TA` dans `tools/check-content.js`). Statut « À relire ». |
| Noms propres tamouls (281 noms de personnes, lieux et livres) | Orthographe relevée dans cette même Bible tamoule | Chaque nom a été retrouvé dans le texte. |
| Tout le reste du tamoul (questions, indices, explications, cartes, scénarios) | Rédigé par Claude dans le vocabulaire de la Bible tamoule | Statut « Traduit automatiquement ». **Non validé.** |
| Questions, indices, affirmations, cartes, scènes, scénarios | Rédaction originale de Claude à partir du texte biblique | Aucun contenu repris d'un jeu ou d'un livre existant. |
| Illustrations | Émojis du système de chaque appareil | Libres ; l'aspect varie d'un téléphone à l'autre. |

**Numérotation des versets.** Dans quelques chapitres (Daniel 4 et 6, Jonas 2, Genèse 32, Néhémie 4, certains
psaumes…), les versets ne portent pas le même numéro dans toutes les éditions. Pour ces passages, les nouveaux
contenus citent le chapitre entier. Le contrôle automatique signale toute référence au verset près dans un
chapitre concerné.

## 5. Statut de validation du tamoul

Chaque contenu a un identifiant et un statut :

| Statut | Signification | Contenus aujourd'hui |
|---|---|---|
| À traduire | Pas de tamoul | 0 |
| Traduit automatiquement | Tamoul rédigé par Claude, jamais relu | tous les contenus sauf les versets (1 248 éléments) |
| À relire | Texte tamoul repris d'une Bible existante, à confronter | 239 versets |
| Validé par un locuteur compétent | Relu et accepté par une personne qui maîtrise le tamoul | **0** |

En mode bilingue, l'écran TV affiche un avertissement tant qu'un contenu n'est pas « Validé ».
En mode « Français uniquement », aucun tamoul n'est affiché.

**Pour valider un contenu** : ouvrir `bible-games/content/validation.js` et ajouter une ligne
`'identifiant': 'ok',`. La liste de tous les identifiants avec leur statut s'obtient par
`node bible-games/tools/check-content.js --statuts` (une ligne par contenu, à ouvrir dans un tableur).

## 6. Structure des données

Tous les contenus sont dans `bible-games/content/`. Chaque fichier commence par son mode d'emploi.

| Champ | Rôle |
|---|---|
| `id` | Identifiant unique et stable (`q057`, `e-arche`, `noe`, `m-arche`, `mi-019`, `vf-101`, `v43-3-16`, `h-arche`) |
| `l` ou `level` | Niveau (1 à 3, ou 1 à 6 pour le quiz) |
| `cat`, `themes`, `k`, `t` | Catégorie, thèmes, sorte de contenu, testament |
| `fr`, `ta`, `ro` | Français, tamoul, prononciation du tamoul en lettres latines |
| réponse | 1re proposition (`opts`), `a` (vrai/faux), `answer` (code ou mot) |
| `expl` ou `x` | Explication affichée à la correction |
| `ref` | Référence biblique en français et en tamoul |
| statut | Calculé par `content/_lib.js` à partir de `validation.js` |

`content/_lib.js` fournit aux fichiers de contenu : le dictionnaire des noms propres, la prononciation
automatique, la traduction des références, les statuts, et la mémoire des contenus déjà joués.

### Éviter les répétitions

L'écran TV retient (dans le stockage du navigateur) les contenus déjà joués, jeu par jeu et niveau par niveau.
Une nouvelle partie pioche d'abord dans ce qui n'a jamais été joué ; quand tout a été vu, le cycle recommence.
Cette mémoire est propre à l'appareil qui sert d'écran TV. En navigation privée, le tirage reste simplement aléatoire.

## 7. Ajouter du contenu sans toucher au moteur

1. Ouvrir le **dernier** fichier de la série (`questions-4.js`, `vraifaux-3.js`, `mimes-3.js`, `personnages-3.js`,
   `emoji-2.js`, `mysteres-2.js`, `stories-2.js`, `escape-2.js`) et ajouter une ligne **à la fin**, sur le modèle des
   lignes voisines. Ajouter à la fin garde les identifiants existants inchangés.
2. Exemple, une question de quiz :
   `Q(3, "nt,jesus", "Question ?", "கேள்வி?", ["Bonne réponse", "Autre", "Autre", "Autre"], "Explication.", "விளக்கம்.", "Jean 3.16");`
   Une proposition peut être un nom du dictionnaire (`"Moïse"`), un nombre (`"12"`) ou `"français|தமிழ்"`.
3. Pour un nouveau fichier (`questions-5.js`…), ajouter sa balise `<script>` dans `bible-games/index.html`,
   après le fichier précédent de la série.
4. Lancer le contrôle : `node bible-games/tools/check-content.js`.
   Il refuse (code de sortie 1) : identifiant ou texte en double, réponse, explication ou référence manquante,
   traduction manquante, niveau hors bornes, livre, chapitre ou verset inexistant, histoire ou personnage inconnu,
   scénario d'Escape Game incomplet, objectif chiffré non atteint, fichier présent mais non chargé.
5. Pour contrôler aussi le texte exact des versets : télécharger les deux fichiers cités en section 4
   (`raw.githubusercontent.com/midvash/bible-data/main/versions/fr/lsg/lsg.json` et
   `raw.githubusercontent.com/godlytalias/Bible-Database/master/Tamil/bible.json`), puis
   `node bible-games/tools/check-content.js --bible chemin/vers/lsg.json --tamoul chemin/vers/bible.json`.

Les versets de `versets.js` ont été produits à partir des deux fichiers sources par un script de travail
qui n'est pas dans le dépôt ; un verset ajouté à la main doit être recopié d'une Bible Louis Segond 1910 et
de la Bible tamoule Old Version, puis contrôlé par la commande du point 5.

**Ajouter un verset** (à la fin de `versets.js`, avant la ligne `].map(…)`) :
`{id:'v43-3-16', cat:'jesus', l:3, ref:R('Jean 3.16'), fr:'…', ta:'…'},`
- `id` = « v » + numéro du livre (1 à 66) + chapitre + verset ; `l` = 1 jusqu'à 10 mots, 2 jusqu'à 20, 3 au-delà.
- Extrait : `R('Matthieu 5.14 (extrait)')` ; le tamoul est alors la partie correspondante du verset tamoul.
- Ne choisir que des versets numérotés de la même façon partout : pas de psaume dont le titre forme un verset
  à part (3 à 9, 18 à 22, 34, 51…), ni les chapitres listés dans `DECALES` (le contrôle le signale).
- Vérifier que le verset tamoul dit bien la même chose : la Bible tamoule réordonne parfois deux versets
  (Philippiens 1.3-6, Colossiens 3.23-24, 2 Timothée 3.16-17), le contrôle automatique ne le voit pas.

## 8. Avertissements restants du contrôle automatique (0)

Corrigés le 19/12/2026 :

- Les 15 versets sans texte tamoul (14 extraits et le Psaume 127.1) ont reçu le passage correspondant de la
  Bible tamoule. Le Psaume 127.1 français correspond aux versets 127:1-2 de la Bible tamoule, qui le coupe en deux :
  sa référence tamoule l'indique.
- Vrai ou Faux n° 4 (Jonas et le grand poisson) : la référence française devient `Jonas 2` (le chapitre entier),
  car le verset s'appelle Jonas 2.1 dans la Segond imprimée et 1.17 ailleurs ; la référence tamoule `யோனா 1:17`
  reste exacte.

### Vérification des versets du 19/12/2026

- **Français** : les 239 versets correspondent mot pour mot à deux éditions numériques de la Louis Segond 1910
  (`midvash/bible-data` et bible.com).
- **Tamoul** : les 239 versets ont été comparés à deux éditions numériques de la Bible tamoule Old Version.
  Coquilles trouvées dans nos textes et corrigées (avec l'édition de la Bible Society of India) : Matthieu 11.28
  (இளைப்பாறுதல்), Marc 10.45 (செய்யவும்), Jean 10.11 (ஆடுகளுக்காக), Proverbes 22.1 (பார்க்கிலும்),
  Ésaïe 40.31 (அடைந்து), Éphésiens 4.32 (ஒருவருக்கொருவர்), plus trois liaisons (Jérémie 29.11, Romains 8.28,
  Actes 1.8) et la ponctuation du Psaume 27.1.
- **Variantes entre les deux éditions tamoules**, laissées comme dans la source, à trancher par un relecteur :
  Matthieu 5.16 (இவ்விதமாக / இவ்விதமாய்), Psaume 23.4 (ஏனெனில் en plus dans l'édition BSI), Psaume 27.1
  (பெலனானவர் / அரணானவர்), Psaume 23.6, Psaume 24.1, Matthieu 5.7, Galates 6.2.
- **Sens** : chaque paire français / tamoul a été relue par Claude pour vérifier qu'elle dit la même chose.
  Neuf versets envisagés ont été écartés, surtout parce que la Bible tamoule y place le texte dans un autre
  verset (Psaume 1.1, Philippiens 1.6 et 2.14, Colossiens 3.23, 2 Timothée 3.16, 1 Jean 4.7).
- **Contrôle des psaumes corrigé** : les Psaumes 8, 19, 34 et 46 étaient considérés à tort comme numérotés
  comme partout ; ils sont maintenant signalés (aucun contenu actuel ne les cite au verset près).

## 9. Ce qui a changé dans les jeux (hors contenu)

Aucune règle de jeu n'a changé. Les fichiers `games/*/game.js` ont reçu les réglages nécessaires au nouveau contenu :

| Jeu | Ajout |
|---|---|
| Bible Quiz | Difficulté sur 6 niveaux. Les 56 questions d'origine sont reclassées : Facile → Débutant, Moyen → Intermédiaire, Difficile → Expert. |
| Bible Emoji | Réglage « Énigmes » : tout, histoires, personnages, ou lieux, objets et livres. |
| Mime biblique | Réglage « Cartes » à 4 choix. Le choix « Difficiles » contient désormais aussi les scènes de niveau 3. |
| Verset mélangé | Réglage « Thème ». |
| Vrai ou Faux | Réglage « Sujet ». |
| Escape Game | Réglage « Scénario » (par défaut, un scénario différent à chaque partie). Indices en deux temps : le total reste de 3 indices par partie. Renseignements secrets répartis entre les téléphones. Conclusion narrative. |
| Tous | Les contenus déjà joués sur cet écran ne reviennent pas tant qu'il en reste de nouveaux. |

`shared/` (moteur, réseau, présence) n'a pas été modifié.

## 10. Reste à faire

1. **Relecture du tamoul par une personne compétente**, en commençant par les contenus de niveau 1 et les versets
   (239 versets « À relire », dont 115 ajoutés le 19/12).
2. **Relecture biblique** des questions et des affirmations « piège » par une personne référente.
3. Confirmer les droits du texte tamoul « Old Version ».
4. Test réel en famille avec de vrais téléphones, en particulier les scénarios d'Escape Game (durée, difficulté).
5. Étoffer le niveau Challenge du quiz et le thème Paraboles ; ajouter des personnages faciles.
6. Passer Emoji, Qui suis-je, Mystère, Mime et Vrai ou Faux à 6 niveaux, ce qui demande d'adapter le moteur commun.

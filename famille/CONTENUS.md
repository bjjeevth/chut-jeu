# Contenus de la Page 2 « Jeux en famille » : sources, droits, relecture

Règle suivie : aucun contenu protégé récupéré sur Internet (pas d'images de logos aspirées, pas de musique du commerce,
pas de YouTube ni de streaming). Tout ce qui est publié avec le site est libre de droits, du domaine public, ou écrit pour ce projet.

**Tamoul** : tout le tamoul des jeux (questions, réponses, mots, consignes, prononciations) a été rédigé par Claude.
Il est marqué « à relire » (statut `r`) et ne doit pas être considéré comme validé tant qu'une personne qui parle tamoul
couramment ne l'a pas relu. Une ligne relue peut passer au statut `v` (validé).

## 🔍 Logo Mystère — 151 logos

| | |
|---|---|
| Fichier | `logo-mystere/logos.js` (généré, ne pas modifier à la main) |
| Source des dessins | paquet [Simple Icons](https://simpleicons.org) 16.41.0, licence **CC0 1.0** (domaine public) ; logo Android : **CC BY 3.0** (Google), attribution indiquée dans le jeu |
| Catégories | internationales, technologie, automobile, alimentation, sport, enseignes, mode, marques françaises |
| Niveaux | 1 facile, 2 moyen, 3 difficile (choix de Claude, d'après la notoriété en France) |

Les logos restent des **marques déposées** de leurs propriétaires : ils servent ici uniquement à un jeu de reconnaissance familial,
non commercial. Le bouton « ℹ️ D'où viennent les logos ? » de l'accueil du jeu le rappelle. Ne pas utiliser ce jeu dans un cadre commercial.

Ajouter ou retirer un logo : modifier la liste `LISTE` en tête de `outils/generer-logos.js`, puis

```
npm install simple-icons@16.41.0 --prefix /tmp/si
node famille/outils/generer-logos.js /tmp/si/node_modules/simple-icons
node famille/outils/generer-sw.js
```

## 🎧 Blind Test

| Contenu | Nombre | Origine | Droits |
|---|---|---|---|
| Mélodies jouées par le jeu (`blind-test/melodies.js`) | 48 : comptines 11, Noël 6, classique 19, airs connus au cinéma 6, hymnes 3, airs du monde 3 | notes transcrites par Claude, jouées par le synthétiseur du navigateur (aucun enregistrement) | œuvres du **domaine public** (compositeurs morts depuis plus de 70 ans, airs traditionnels) |
| Titres à fredonner (`blind-test/titres.js`) | 134 : années 80, 90, 2000, chansons françaises, dessins animés, génériques, films, international, intergénérationnel | liste écrite par Claude | **titres seulement** : aucun son, aucune parole ; ce sont les joueurs qui fredonnent |
| Extraits publiés avec le site (`blind-test/audio/`) | 0 | à ajouter par vous | uniquement des fichiers que vous avez le droit de diffuser publiquement (musique libre, domaine public, enregistrement personnel) |
| « 💾 Mes extraits » | à votre choix | vos fichiers audio, ajoutés depuis le jeu | restent sur l'appareil (IndexedDB), jamais publiés ni envoyés |

Les mélodies sont à **écouter** avant une vraie partie : elles ont été transcrites de mémoire, une note fausse est possible.
Les 9 catégories du cahier des charges (années 80, 90, 2000, chansons françaises, dessins animés, génériques, films, international,
intergénérationnels) sont jouables par « Mes extraits » (vos fichiers) et par la manche de fredonnement (titres). Elles ne peuvent
pas être fournies en audio avec le site, faute de droits de diffusion.

Ajouter une mélodie : une ligne `catégorie|titre|artiste|tempo|indice|notes` dans `melodies.js` (format expliqué en tête du fichier).
Ajouter un titre à fredonner : une ligne `catégorie|titre|artiste` dans `titres.js`.
Ajouter un extrait publié : déposer le fichier dans `blind-test/audio/` et une ligne dans `audio/extraits.js`, puis `node famille/outils/generer-sw.js`.

## 🧠 Le Grand Quiz — 167 questions

| | |
|---|---|
| Fichier | `grand-quiz/questions.js` (format expliqué en tête du fichier) |
| Niveaux | Famille 58, Challenge 57, Expert 39, Grande finale 13 |
| Types | QCM 120, vrai/faux 20, image mystère (emoji) 15, question piège 12 |
| Catégories | géographie 20, culture tamoule 16, animaux 20, cuisine 16, sciences 22, cinéma et musique 16, histoire 15, Bible et culture générale 13, logique 18, culture française 11 |
| Rédaction | questions, réponses et explications écrites par Claude ; à relire (faits et tamoul) |

## 🎭 Devine-moi ! — 867 mots

| Contenu | Nombre | Origine |
|---|---|---|
| Mots (`devine-moi/mots.js`, généré) | 794 : animaux 111, métiers 76, actions 97, objets et maison 142, cuisine 138, école 52, personnages 64, expressions 75, films 39 | repris de la banque de Kirukkal ! (`kirukkal/words.js`, lu sans être modifié), niveaux ramenés à 3 |
| Mots en plus (`devine-moi/contenus.js`) | 73 titres de films et dessins animés (noms seulement) | écrits par Claude |
| Mots interdits | 230 listes de 3 mots, en français et en tamoul | écrits par Claude |
| Défis fous | 39 | écrits par Claude |

Les prononciations tamoules en lettres latines viennent de Kirukkal ! ; quand la version de Kirukkal était un mot anglais
alors que le tamoul ne l'est pas, une prononciation est calculée par `outils/translit-ta.js` (25 mots). Régénérer après une
modification de Kirukkal : `node famille/outils/generer-mots.js` puis `node famille/outils/generer-sw.js`.

## 👁️ Œil de Lynx

Images construites à partir d'**emojis** du système (aucune image téléchargée) et de formes dessinées en SVG.
`oeil-de-lynx/objets.js` : 147 objets classés par 29 familles qui se ressemblent, 6 formes, 6 couleurs, avec leur nom en français
et en tamoul (tamoul à relire). Les questions sont tirées au hasard à chaque partie.

## Police

Baloo Thambi 2 (latin, latin étendu, tamoul), © The Baloo 2 Project Authors, **SIL Open Font License 1.1**
(`commun/polices/OFL.txt`), copiée depuis Google Fonts pour fonctionner hors ligne.

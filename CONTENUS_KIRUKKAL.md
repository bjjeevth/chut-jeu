# Kirukkal ! : inventaire et organisation des contenus

Document de référence de la base de mots du jeu de dessin Kirukkal ! (dossier `kirukkal/`).
État au 16/12/2026, branche `claude/project-thread-ztonjd`. Le 19/12/2026 : 213 mots ajoutés (surtout des mots faciles pour le mode Enfants et les catégories les moins fournies), même format, tous « à relire ».

## 1. En bref

| | Avant | Maintenant |
|---|---:|---:|
| Mots | 218 | **1 739** |
| Catégories | 14 | **26** |
| Niveaux de difficulté | 3 | **8** |
| Réglages de difficulté | Mélange, Facile, Moyen, Difficile | Mélange, **Progression**, niveaux 1 à 8 |
| Mémoire des mots déjà joués | le temps d'un salon | d'une soirée à l'autre, sur l'écran de la télé |
| Statut de validation du tamoul | aucun | un statut par mot (tous « à relire » aujourd'hui) |
| Contrôle automatique | aucun | `node kirukkal/tools/verifier-mots.js` |

Les 218 mots d'origine sont tous conservés, avec le même texte français, tamoul et phonétique (vérifié par script : 0 mot manquant, 0 mot modifié). Seul leur niveau a été reporté sur la nouvelle échelle.

## 2. Ce que l'audit de l'existant a montré

- **Mécanique** : la télé est l'arbitre. À chaque manche, le dessinateur reçoit trois mots sur son téléphone, en choisit un, le dessine, et les autres devinent en écrivant (ou en touchant des images pour le mode Enfants et la langue « tamoul audio »). Cette mécanique est inchangée.
- **Mots** : 218 mots, 14 à 20 par catégorie. Avec une difficulté fixe et quelques catégories cochées, les mêmes mots revenaient dès la deuxième ou troisième partie.
- **Niveaux** : 3 niveaux seulement, qui mesuraient surtout la rareté du mot. Le niveau 3 mélangeait « Miel » et « Jeter l'argent par les fenêtres ».
- **Répétitions** : la liste des mots déjà joués était remise à zéro à chaque nouveau salon, donc à chaque soirée.
- **Points** : 100 / 75 / 50 / 25 selon la rapidité, multipliés par 1, 1,25 ou 1,5 selon le niveau. Le temps de dessin était le même pour tous les mots.
- **Modes** : Classique, Relais, Duel, À l'aveugle, Défi, Enfants. Ils sont tous conservés.
- **Traductions** : écrites par Claude, sans aucun suivi de relecture.

## 3. Les 8 niveaux

Pour un jeu de dessin, la difficulté ne vient pas de l'orthographe mais de **ce qu'il faut réussir à montrer**. Chaque niveau correspond à un type de mot différent.

| Niveau | Nom | Ce qu'on dessine | Exemples | Points | Temps |
|---:|---|---|---|---:|---|
| 1 | Découverte | Un objet très simple, quelques traits, connu d'un enfant de 5 ans | Soleil, Chat, Pomme, Main | ×1 | normal |
| 2 | Facile | Vocabulaire courant et concret | Tigre, Escalier, Trompette, Roi | ×1 | normal |
| 3 | Intermédiaire | Objet concret qui demande un détail distinctif | Écureuil, Robinet, Taj Mahal, Moustache | ×1,25 | normal |
| 4 | Confirmé | Métiers, lieux, actions, monuments : il faut souvent une petite scène | Plombier, Phare, Faire la vaisselle, Big Ben | ×1,25 | normal |
| 5 | Difficile | Scènes composées, situations, mots de culture | Embouteillage, Ronfler, Jalousie, Nid-de-poule | ×1,5 | normal |
| 6 | Expert | Émotions, expressions imagées, idées | Mémoire d'éléphant, Espoir, Trou de mémoire, Chair de poule | ×1,5 | +15 s |
| 7 | Challenge | Mots rares, subtils ou abstraits | Nostalgie, Larmes de crocodile, Camouflage, Démocratie | ×1,75 | +30 s |
| 8 | Maître | Proverbes et notions abstraites | Procrastiner, Bouc émissaire, Poser un lapin, Paradoxe | ×2 | +30 s |

Report des anciens niveaux, mot par mot : par défaut ancien 1 → niveau 1, ancien 2 → niveau 3, ancien 3 → niveau 5, puis ajustement à la main (par exemple « Robot » descend au niveau 2, « Il pleut des cordes » monte au niveau 7). Les films tamouls sont aux niveaux 5 à 7 (dessiner un titre de film est toujours difficile).

**Changement de règle à signaler** : les multiplicateurs ×1,75 et ×2 et le temps supplémentaire des niveaux 6 à 8 sont nouveaux. Les barèmes ×1, ×1,25 et ×1,5 existants sont conservés pour les niveaux 1 à 6.

## 4. Réglage « Difficulté » et modes de jeu

Le réglage « Difficulté » de l'organisateur propose maintenant :

- **🎲 Mélange** (par défaut) : trois mots à chaque tour, un simple (niveaux 1 à 3), un moyen (4 ou 5), un corsé (6 à 8). Le dessinateur choisit son risque : plus le mot est dur, plus il rapporte.
- **📈 Progression** : la difficulté monte du niveau 1 au niveau 8 au fil de la partie, répartie sur le nombre total de manches. À chaque tour : deux mots du niveau en cours et un mot du niveau suivant. Exemple vérifié sur 6 manches : niveaux 1, 2, 3, 5, 6, 7.
- **Niveaux 1 à 8** : les trois mots proposés sont du niveau choisi.
- Mode **Enfants** : uniquement des mots des niveaux 1 et 2 (avant : niveau 1 de l'ancienne échelle).

Modes demandés dans la mission, et ce qui a été retenu :

| Demande | Réponse |
|---|---|
| Classique | Existe déjà, inchangé |
| Chronométré | Toutes les manches sont déjà chronométrées (30 s à 2 min au choix) : pas de mode séparé |
| Challenge | Existe déjà sous le nom « Défi » (une couleur ou un seul trait). Se combine avec les niveaux 7 et 8 |
| Expert | Couvert par les niveaux 6 à 8, combinables avec tous les modes : pas de mode séparé |
| Aléatoire | C'est le réglage « Mélange » |
| Progression | **Ajouté**, comme réglage de difficulté pour pouvoir le combiner avec les 6 modes |
| Soirée familiale | Traité dans le système de soirée multijeux (autre lot de la mission) |

Aucun mode « artificiel » n'a été ajouté : un mode qui ne change que le nom n'apporte rien au jeu.

## 5. Les 26 catégories

Nouvelles catégories : Maison, Cuisine, Nature et météo, Pays villes et monuments, École et apprentissage, Loisirs et musique, Corps et vêtements, Vie quotidienne, Culture générale, Émotions et idées (mots difficiles et vocabulaire avancé), Mots insolites, Mots à pièges.

Les « mots à pièges » sont des mots dont le dessin évident trompe : mots à double sens (Grue, Trompe, Mousse) et mots composés qui ne désignent pas ce qu'ils décrivent (Nid-de-poule, Langue de chat, Queue de cheval, Larmes de crocodile).


| Catégorie | Total | N1 | N2 | N3 | N4 | N5 | N6 | N7 | N8 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 🐘 Animaux (`animaux`) | 111 | 16 | 28 | 29 | 18 | 12 | 3 | 3 | 2 |
| 🍛 Nourriture (`nourriture`) | 88 | 12 | 20 | 19 | 17 | 13 | 4 | 2 | 1 |
| 🥭 Fruits et légumes (`fruits`) | 73 | 10 | 10 | 22 | 16 | 10 | 3 | 2 | 0 |
| 🔑 Objets du quotidien (`objets`) | 87 | 9 | 17 | 30 | 17 | 9 | 3 | 2 | 0 |
| 👩‍⚕️ Métiers (`metiers`) | 76 | 1 | 6 | 15 | 25 | 17 | 7 | 3 | 2 |
| ⚽ Sports (`sports`) | 67 | 1 | 8 | 19 | 19 | 12 | 5 | 2 | 1 |
| 🦸 Personnages (`personnages`) | 64 | 3 | 12 | 18 | 13 | 8 | 6 | 3 | 1 |
| 🚗 Transports (`transports`) | 68 | 3 | 14 | 18 | 16 | 9 | 4 | 3 | 1 |
| 🎬 Films tamouls (`films`) | 39 | 0 | 0 | 0 | 0 | 12 | 20 | 7 | 0 |
| 🪔 Culture tamoule (`culture`) | 57 | 0 | 3 | 10 | 12 | 17 | 11 | 2 | 2 |
| 💬 Expressions (`expressions`) | 75 | 0 | 0 | 0 | 7 | 11 | 21 | 20 | 16 |
| 👨‍👩‍👧 Famille (`famille`) | 52 | 1 | 8 | 15 | 12 | 10 | 3 | 2 | 1 |
| 🏃 Actions et verbes (`actions`) | 97 | 5 | 17 | 21 | 17 | 16 | 10 | 7 | 4 |
| 🗺️ Lieux (`lieux`) | 84 | 3 | 12 | 24 | 19 | 15 | 6 | 3 | 2 |
| 🏠 Maison (`maison`) | 55 | 5 | 9 | 13 | 15 | 8 | 3 | 2 | 0 |
| 🍳 Cuisine (`cuisine`) | 50 | 5 | 6 | 11 | 14 | 9 | 3 | 2 | 0 |
| 🌿 Nature et météo (`nature`) | 71 | 9 | 13 | 16 | 14 | 8 | 6 | 3 | 2 |
| 🌍 Pays, villes et monuments (`pays`) | 58 | 0 | 4 | 10 | 17 | 16 | 6 | 4 | 1 |
| 🎒 École et apprentissage (`ecole`) | 52 | 4 | 10 | 9 | 9 | 10 | 5 | 3 | 2 |
| 🎸 Loisirs et musique (`loisirs`) | 68 | 4 | 12 | 15 | 15 | 12 | 5 | 3 | 2 |
| 🧍 Corps et vêtements (`corps`) | 78 | 11 | 18 | 15 | 14 | 10 | 5 | 3 | 2 |
| 🕗 Vie quotidienne (`quotidien`) | 49 | 2 | 5 | 13 | 9 | 9 | 6 | 3 | 2 |
| 🔭 Culture générale (`savoir`) | 59 | 0 | 3 | 10 | 11 | 13 | 9 | 8 | 5 |
| 💭 Émotions et idées (`emotions`) | 61 | 0 | 4 | 5 | 10 | 12 | 9 | 11 | 10 |
| 🤪 Mots insolites (`insolites`) | 46 | 0 | 0 | 4 | 10 | 14 | 10 | 5 | 3 |
| 🪤 Mots à pièges (`pieges`) | 54 | 0 | 0 | 4 | 13 | 14 | 11 | 7 | 5 |
| **Total** | **1739** | **104** | **239** | **365** | **359** | **306** | **184** | **115** | **67** |

| Statut de la traduction tamoule | Mots |
|---|---:|
| À traduire (`t`) | 0 |
| Traduit automatiquement (`a`) | 0 |

Le tableau ci-dessus est produit par `node kirukkal/tools/verifier-mots.js --md`.

## 6. Équilibrage et répétitions

- **Un mot joué ne revient pas** tant qu'il reste des mots neufs du même niveau dans les catégories choisies. Quand un niveau est épuisé, seuls les mots de ce niveau redeviennent disponibles.
- **D'une soirée à l'autre** : la liste des mots joués (1 200 au maximum) est gardée dans le navigateur de l'écran télé. Limite réelle : elle est perdue si on change d'appareil ou de navigateur pour la télé, ou si on efface les données du site.
- **Variété** : les trois mots proposés viennent de trois catégories différentes quand c'est possible.
- **Ordres de grandeur** (calcul, une partie de 8 joueurs où chacun dessine 2 fois = 16 mots joués) :

| Réglage | Mots disponibles | Parties de 16 manches avant répétition |
|---|---:|---:|
| Mélange, toutes catégories | 1 739 | environ 108 |
| Niveau 3 seul | 365 | 22 |
| Niveau 7 seul | 115 | 7 |
| Niveau 8 seul | 67 | 4 |
| Mode Enfants (niveaux 1 et 2) | 343 | 21 |

- **Points** : l'écart maximal entre un mot de niveau 1 et un mot de niveau 8 trouvé à la même vitesse est de ×2. Le dessinateur touche le même multiplicateur. Les bonus (sans indice, série, premier) ne sont pas multipliés, ce qui limite les écarts.
- **Temps** : +15 s au niveau 6, +30 s aux niveaux 7 et 8, en plus du temps choisi par l'organisateur.
- **Équité** : en Mélange, chaque dessinateur reçoit la même structure de choix (simple, moyen, corsé). En Progression, les derniers dessinateurs ont des mots plus durs mais qui rapportent plus.

Ces réglages sont des choix de conception vérifiés par simulation. Ils n'ont pas encore été éprouvés en partie réelle : les niveaux de certains mots seront sûrement à ajuster après quelques soirées (la page `?admin` permet de le faire en deux clics).

## 7. Structure d'un mot

Fichier `kirukkal/words.js`, une ligne par mot :

```
niveau | emoji | français | tamoul | phonétique | statut
5|🚨|Embouteillage|போக்குவரத்து நெரிசல்|pokkuvaraththu nerisal,traffic jam
1|🐘|Éléphant|யானை|yaanai,yanai,elephant|v
```

| Champ | Contenu |
|---|---|
| Identifiant | `catégorie:mot français normalisé` (par exemple `animaux:elephant`), calculé automatiquement, unique |
| Catégorie | celle du bloc où la ligne est écrite |
| Niveau | 1 à 8 |
| Emoji | l'image utilisée pour les réponses en images (mode Enfants, tamoul audio) |
| Français | la première forme est affichée, les suivantes sont des réponses acceptées |
| Tamoul | idem, en écriture tamoule |
| Phonétique | tamoul en lettres latines, plus les réponses acceptées en lettres latines |
| Réponse | pour un jeu de dessin, la réponse est le mot lui-même (français, tamoul ou phonétique) |
| Source | vocabulaire courant rédigé pour le jeu, pas de source externe à citer |
| Statut | `t` à traduire, `a` traduit automatiquement, `r` à relire (valeur quand rien n'est écrit), `v` validé par un locuteur compétent |

Le moteur du jeu lit ce fichier tel quel : **ajouter des mots ne demande aucune modification du code**.

## 8. Traductions tamoules : rien n'est validé

Les 1 739 traductions tamoules et leur phonétique ont été écrites par Claude. **Aucune n'a été relue par une personne qui parle tamoul** : elles portent toutes le statut « à relire », et le test KIR-D04 échoue si l'une d'elles est marquée « validée » dans cette livraison.

Points à relire en priorité :

- les expressions et proverbes (niveaux 6 à 8) : le tamoul donne le sens, pas une expression tamoule équivalente ;
- les mots sans équivalent courant, rendus par un emprunt (பிஸ்கட், ஹெட்ஃபோன்) ou une périphrase ;
- les mots tamouls identiques pour deux mots français (6 cas signalés par le contrôle, par exemple புலி pour « Tigre » et le film « Puli ») ;
- le registre : tamoul écrit ou tamoul parlé à la maison, à harmoniser selon la famille.

Pour valider : page `kirukkal/?admin`, colonne « Traduction », choisir « Validé par un locuteur », enregistrer (💾), puis « Télécharger words.js » et remplacer le fichier du dépôt.

## 9. Choix éditoriaux

- Chaque mot doit pouvoir se dessiner sans lettres ni chiffres. Les mots écartés pendant la relecture : mots impossibles à représenter (Saperlipopette, Rocambolesque, Abracadabrant), quasi-doublons d'un mot existant (Mensonge / Mentir, Jongler / Jongleur, Pas de tortue / Lent comme une tortue).
- Les divinités n'ont pas été ajoutées comme mots à dessiner (Ganesh, Murugan, Krishna…), par prudence. Les mots de culture déjà présents (Temple, Pongal, Deepavali, Pottu) sont conservés. À ajouter ou non selon le souhait de la famille.
- Le niveau et le caractère « dessinable » de chaque mot sont un jugement éditorial, pas une mesure.

## 10. Contrôles automatiques

```
node kirukkal/tools/verifier-mots.js          # contrôle et résumé
node kirukkal/tools/verifier-mots.js --md     # + inventaire en Markdown
node kirukkal/tools/verifier-mots.js fichier  # contrôle un words.js téléchargé depuis ?admin
```

Erreurs (le script sort en échec) : fichier illisible, nombre de champs, niveau hors de 1 à 8, emoji manquant, mot français manquant, tamoul manquant ou sans écriture tamoule, phonétique manquante ou en écriture tamoule, statut inconnu, identifiant en double, **même mot dans deux catégories**, caractère interdit.

Avertissements : réponse acceptée qui est aussi le mot principal d'un autre mot, même mot tamoul pour deux mots, mot affiché trop long, moins de 60 mots dans un niveau, moins de 15 mots dans une catégorie.

Résultat sur la base livrée : **0 erreur, 9 avertissements** (2 réponses répétées dans les mots d'origine, 1 réponse partagée « vélo », 6 homonymes tamouls réels).

## 11. Tests

`node kirukkal/tests/niveaux.test.js` : 28 vérifications, toutes réussies le 16/12/2026 (durée : environ 2 minutes).

| ID | Vérification | Joueurs | Statut |
|---|---|---:|---|
| KIR-D01 à D04 | Base sans erreur, plus de 1 000 mots, 60 mots ou plus par niveau, aucune traduction « validée » | 0 | Réussi |
| KIR-N01 | Réglage : mélange, progression et 8 niveaux | 2 | Réussi |
| KIR-N02 à N04 | Niveau 5 choisi : trois mots de niveau 5, niveau et multiplicateur visibles du dessinateur, niveau sur la télé sans le mot | 2 | Réussi |
| KIR-N05 | Mélange : un mot simple, un moyen, un corsé | 2 | Réussi |
| KIR-N06 | Mode Enfants : niveaux 1 et 2 seulement | 2 | Réussi |
| KIR-N07 à N11 | Partie complète de 6 manches en progression : niveaux 1, 2, 3, 5, 6, 7, aucun mot répété, scores cohérents | 3 | Réussi |
| KIR-N12, N13 | Mots joués mémorisés et repris par un nouveau salon sur le même écran | 3 | Réussi |
| KIR-N14 | Niveau 8 : 30 s + 30 s de bonus | 2 | Réussi |
| KIR-E01 à E04 | Réglages sans débordement : TV 1920 × 1080, ordinateur 1366 × 768, téléphone portrait et paysage | 1 | Réussi |
| KIR-A01 à A05 | Page des mots : compteurs, 8 niveaux, conversion des anciens mots personnels, statut « validé », fichier exporté conforme | 0 | Réussi |
| KIR-Z01 | Aucune erreur JavaScript | | Réussi |

Non-régression avec les tests existants de la plateforme : 47 vérifications Kirukkal réussies (partie complète 12, salon de 30 joueurs 3, arrivées en cours de partie et langues 17, dessinateur absent 3, HOME et Terminer 12).

**Nature de ces tests** : ce sont des simulations dans un navigateur sans écran, en mode `?local` (sans les relais MQTT). **Aucun test réel sur plusieurs téléphones n'a été fait** pour cette livraison. Non exécuté : test de charge à 20 ou 30 joueurs sur une partie complète avec les nouveaux niveaux, test d'endurance, test sur un vrai téléphone ancien (ils relèvent de la campagne de recette générale).

## 12. Reste à faire

- Relecture du tamoul par un locuteur (1 739 mots, à faire par catégorie).
- Essai réel en famille pour ajuster les niveaux des mots et le temps bonus.
- Les mots personnels ajoutés avant cette version sur un appareil sont convertis automatiquement (ancien niveau 2 → 3, ancien 3 → 5) : à vérifier une fois sur l'appareil concerné.

# Campagne de tests automatisés

Ces tests pilotent de vrais navigateurs (Chromium, via Playwright) : une « télé » et jusqu'à 30 « téléphones », chacun avec son propre stockage, reliés par deux relais MQTT locaux lancés par le test. Ce sont des **simulations sur une seule machine**. Elles ne remplacent pas un essai avec de vrais téléphones, une vraie télé et les relais publics : pour cela, voir la partie 2 de `GRILLE_RECETTE.md`.

## Installation (une fois)

```
cd tests
npm install
npm install playwright && npx playwright install chromium
```

## Lancer

| Commande | Ce qui tourne | Durée indicative |
|---|---|---|
| `npm test` | toute la campagne, puis les rapports | environ 3 h, dont 2 h d'endurance |
| `node run.js rapide` | tout, sans la charge à 20 et 30 joueurs, endurance de 3 minutes | environ 30 min |
| `node unit.test.js` | calculs de points de la soirée (sans navigateur) | 1 s |
| `node charge.test.js [jeu…] [N=2,5,10,20,30]` | une partie complète par taille de groupe, puis le 31e joueur | 20 min |
| `node soiree.test.js [N=6]` | une soirée de 5 jeux avec pannes et reprises | 4 min |
| `node resistance.test.js [jeu…]` | coupures, rechargements, panne d'un relais, départs, salons recréés | 15 min |
| `node securite.test.js` | écoute du relais, messages forgés, réponses en double ou tardives | 3 min |
| `node correctifs.test.js [jeu…]` | correctifs du 19/12 : fermeture du salon (Petit Bac, Kirukkal), vote sans tirage au sort et trafic allégé (Kallan), dessins resynchronisés et Duel (Kirukkal), écran gardé allumé (Kallan, Bible) | 4 min |
| `node ecrans.test.js` | télé 1920×1080, 1366×768, portrait ; téléphones, tablette | 6 min |
| `node endurance.test.js [MIN=120] [N=5]` | parties enchaînées dans les mêmes salles | la durée demandée |
| `node run.js regles` | règles de chaque jeu et brique de présence (`regles/`) | 8 min |
| `node report.js` | régénère `RAPPORT_TESTS.md` et `GRILLE_RECETTE.md` | 1 s |

Jeux : `chut`, `kallan`, `petitbac`, `kirukkal`, `bible`. Ajouter `DEBUG=1` devant une commande pour voir le détail d'un échec.

## Comment ça marche

- `lib/h.js` : sert le dépôt en local, lance les relais, crée les appareils, consigne chaque test dans `results/<suite>.json` (identifiant, jeu, scénario, joueurs, attendu, obtenu, statut, durée, anomalie, preuve).
- `lib/games.js` : un « pilote » par jeu, qui clique sur les vrais boutons comme le ferait un joueur.
- Les jeux acceptent `?broker=ws://localhost:PORT,ws://localhost:PORT2` **uniquement quand la page est servie depuis `localhost`** : c'est ce qui permet de couper un relais en plein test. En production ce paramètre est ignoré.
- `preuves/` : captures d'écran citées dans le rapport. `results/` : résultats bruts.
- `recette.js` : les scénarios à jouer en vrai. `recette-reelle.json` (à créer) : les résultats des tests réels, saisis à la main. Sans ce fichier, tout reste « non exécuté ».
- `corrections.json` : corrections rattachées aux tests, reprises dans la grille.

## Règles

- Un test n'est « réussi » que s'il a réellement tourné et que le résultat obtenu correspond à l'attendu.
- Un test interrompu ou non lancé est « non exécuté ».
- Les tests lisent les contenus (`kirukkal/words.js`, `bible-games/content/`) tels qu'ils sont, sans les modifier.

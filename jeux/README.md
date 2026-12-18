# Accueil : choisir un jeu

Page `jeux/index.html` : https://bjjeevth.github.io/chut-jeu/jeux/

- Présente les 5 jeux en grandes cartes animées et ouvre celui qu'on choisit, sur le même écran (télé).
- Ne dépend d'aucun jeu et aucun jeu ne dépend d'elle : elle ne contient que des liens.
- Depuis le 18/12/2026, Chut ! est dans `chut/` (la racine du site est la page de bienvenue avec le code d'accès) ; les anciens liens et QR codes `?p=CODE` sont renvoyés vers `chut/`.
- Page gardée par le code d'accès (`acces/`, barrière de courtoisie, voir `SECURITE.md` § 6) : sans session, renvoi vers la bienvenue. Le lien « 🏠 Accueil » ramène au choix de l'espace (et à la déconnexion).
- Un jeu dont le dossier n'est pas encore publié (réponse 404) est affiché « Bientôt » au lieu d'ouvrir une page d'erreur.
- Télé : flèches du clavier ou de la télécommande + Entrée. Le dernier jeu lancé est marqué « Dernier joué ».
- Ajouter un jeu : une ligne de plus dans la liste `GAMES` en haut du script.

## Présence des joueurs (commune aux 5 jeux)

Fichier `presence.js`, copié à l'identique dans `presence.js` (racine, utilisé par Chut ! dans `chut/`), `kallan/`, `petit-bac/` et `kirukkal/` (Bible Family Games garde sa propre copie dans `bible-games/shared/`) : aucun jeu n'en importe un autre. Après modification, recopier le fichier dans ces quatre dossiers. L'adresse de l'accueil se règle avec `data-home` sur la balise `<script>`.

- Salon ouvert jusqu'à 30 joueurs, sans nombre à annoncer ; l'organisateur démarre quand il veut.
- Un joueur déconnecté reste affiché (grisé, 📶) avec ses données ; il retrouve sa place en revenant.
- Annonces animées sur la télé et sur les téléphones : arrivée, perte de connexion (après 4 s), retour, départ.
- Bouton « Quitter la partie » (avec confirmation) sur chaque téléphone ; statut « a quitté » distinct de « déconnecté ».
- Bouton 👥 sur la télé : connectés / déconnectés / partis, « Relancer » (fait vibrer le téléphone), « Retirer » (dans le salon), « Terminer la partie ».
- Boutons toujours visibles sur la télé : « 🏠 HOME » (retour à l'accueil, avec confirmation si des joueurs sont là) et « ⏹ Terminer la partie » (ferme le salon pour tous : les téléphones affichent « Le salon a été fermé par l'organisateur »). « 🏠 HOME » aussi sur chaque téléphone, à côté de « Quitter la partie ».
- Absences en partie : Chut ! (retrait possible après 2 min, cartes défaussées sans perte de vie), Kallan ! (30 s pour l'indice d'un absent ; partir = éliminé, rôle révélé), Petit Bac (« a quitté », points gardés), Kirukkal ! (dessinateur absent 30 s = tour passé sans points ; équipes rééquilibrées après un départ).
- Arrivées en cours de partie : Chut ! et Kallan ! mettent le téléphone en attente et le font entrer seul au salon suivant ; Petit Bac et Kirukkal ! demandent l'accord de l'organisateur (Accepter / Plus tard).
- Langue (Kallan !, Kirukkal !) : l'organisateur choisit « Bilingue français-tamoul » ou « Français uniquement » ; boutons et menus toujours en français.

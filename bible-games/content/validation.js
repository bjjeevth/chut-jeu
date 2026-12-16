/* =====================================================================
   VALIDATION LINGUISTIQUE DU TAMOUL — à remplir par la personne qui relit.

   Chaque contenu porte un identifiant (q057, e-arche, noe, m-arche, mi-019, vf-101, v43-3-16, h-arche…).
   Par défaut, tout le tamoul rédigé par l'assistant a le statut « Traduit automatiquement », et les
   versets tamouls copiés d'une Bible existante ont le statut « À relire ».
   Pour changer le statut d'un contenu, ajouter une ligne ci-dessous :
       'q057': 'ok',        → « Validé par un locuteur compétent » (le badge d'avertissement disparaît)
       'q058': 'review',    → « À relire »
       'q059': 'todo',      → « À traduire »
   Ne mettre 'ok' que lorsqu'une personne qui maîtrise le tamoul a réellement relu le texte.
   La liste complète des contenus et de leurs statuts : node tools/check-content.js --statuts
   ===================================================================== */
Object.assign(window.BFGC.VALID, {
  // (aucun contenu validé pour l'instant)
});

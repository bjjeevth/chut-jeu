/* =====================================================================
   TESTS UNITAIRES (Node, sans navigateur) du cœur de la soirée multijeux :
   barème, égalités, jeu coopératif, anti-doublon des points, classement
   général, équipes, lecture du résultat de chaque jeu, contrôle des états.
     node unit.test.js
   ===================================================================== */
const C = require('../soiree/core.js'), fs = require('fs'), path = require('path');
const rows = []; let ko = 0;
function t(id, scenario, attendu, fn){
  const row = {id, jeu:'SOIRÉE', fonction:'Calcul des points', scenario, joueurs:'', attendu, obtenu:'', statut:'réussi', duree:0, anomalie:'', preuve:'tests/unit.test.js'};
  try { row.obtenu = String(fn() || 'conforme') } catch(e){ row.statut = 'échoué'; row.anomalie = e.message; ko++ }
  rows.push(row); console.log((row.statut === 'réussi' ? 'OK   ' : 'FAIL ') + id + ' ' + scenario + (row.anomalie ? ' !! ' + row.anomalie : ' → ' + row.obtenu));
}
const eq = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error((m || 'différent') + ' : obtenu ' + JSON.stringify(a) + ', attendu ' + JSON.stringify(b)) };
const mk = (n, prog) => { const E = C.newState('ABCDE'); E.program = prog.map(g => ({g})); E.players = Array.from({length:n}, (_, i) => ({id:'id' + String(i).padStart(8, '0'), name:'J' + (i + 1), av:'🦁', team:null, on:true, left:false})); return E };
const res = scores => ({rows:scores.map((s, i) => ({id:'id' + String(i).padStart(8, '0'), name:'J' + (i + 1), score:s}))});

t('SOI-U-01', 'Barème standard, 4 joueurs classés', 'points 10, 8, 6, 5 selon le rang', () => { const p = C.points(res([50, 300, 100, 200]), C.defaultRules()); eq(p.map(r => [r.name, r.rank, r.pts]), [['J2',1,10],['J4',2,8],['J3',3,6],['J1',4,5]]); return '10 / 8 / 6 / 5' });
t('SOI-U-02', 'Égalité dans un jeu', 'ex æquo : même rang, mêmes points, le suivant saute un rang', () => { const p = C.points(res([100, 100, 50]), C.defaultRules()); eq(p.map(r => [r.rank, r.pts]), [[1,10],[1,10],[3,6]]); return 'rangs 1, 1, 3 → 10, 10, 6' });
t('SOI-U-03', 'Joueur à 0 point dans le jeu', 'seulement le point de participation', () => { const p = C.points(res([0, 0, 40]), C.defaultRules()); eq(p.map(r => r.pts), [10, 1, 1]); return '10, 1, 1' });
t('SOI-U-04', 'Plus de joueurs que de rangs au barème', 'du 9e au 30e : point de participation', () => { const p = C.points(res(Array.from({length:30}, (_, i) => 300 - i)), C.defaultRules()); eq(p.slice(7).map(r => r.pts), [1, ...Array(22).fill(1)]); return '30 joueurs, total distribué ' + p.reduce((s, r) => s + r.pts, 0) });
t('SOI-U-05', 'Échelles très différentes entre jeux', 'un jeu à gros scores ne rapporte pas plus qu\'un jeu à petits scores', () => { const a = C.points(res([12000, 9000, 100]), C.defaultRules()), b = C.points(res([3, 2, 1]), C.defaultRules()); eq(a.map(r => r.pts), b.map(r => r.pts)); return 'mêmes points de soirée : ' + a.map(r => r.pts).join(', ') });
t('SOI-U-06', 'Jeu coopératif (Chut !)', 'mêmes points pour tous, proportionnels aux niveaux réussis', () => {
  const r = lv => C.points({rows:res([0, 0, 0]).rows, coop:{cleared:lv, max:8}}, C.defaultRules()).map(x => x.pts);
  eq(r(8), [10, 10, 10]); eq(r(4), [5, 5, 5]); eq(r(0), [1, 1, 1]); return '8/8 → 10 ; 4/8 → 5 ; 0/8 → 1 (participation)' });
t('SOI-U-07', 'Option « dernier jeu x2 »', 'points doublés seulement pour le dernier jeu', () => { const R = {...C.defaultRules(), finalDouble:true}; eq(C.points(res([5, 3]), R, true).map(r => r.pts), [20, 16]); eq(C.points(res([5, 3]), R, false).map(r => r.pts), [10, 8]); return 'x2 appliqué au dernier jeu uniquement' });
t('SOI-U-08', 'Barème personnalisé invalide', 'valeurs nettoyées : triées, bornées, participation ≤ dernier rang', () => { const r = C.cleanRules({scale:[3, 'x', 9, -4, 500, 6], rest:50}); eq(r.scale, [9, 6, 3]); eq(r.rest, 3); eq(C.cleanRules({scale:[]}).scale, C.defaultRules().scale); return 'scale ' + r.scale + ', participation ' + r.rest });
t('SOI-U-09', 'Résultat enregistré deux fois pour le même jeu', 'le second remplace le premier : aucun point compté en double', () => {
  const E = mk(3, ['kallan', 'petitbac']); C.record(E, 0, res([2, 10, 0])); const a = C.standings(E).map(r => r.total); C.record(E, 0, res([2, 10, 0])); C.record(E, 0, res([2, 10, 0]));
  eq(C.standings(E).map(r => r.total), a); return 'totaux inchangés après 3 enregistrements : ' + a.join(', ') });
t('SOI-U-10', 'Cumul sur 3 jeux', 'total = somme des points de chaque jeu', () => {
  const E = mk(3, ['kallan', 'petitbac', 'chut']); C.record(E, 0, res([10, 2, 0])); C.record(E, 1, res([30, 80, 55])); C.record(E, 2, {rows:res([0, 0, 0]).rows, coop:{cleared:2, max:10}});
  const st = C.standings(E); eq(st.map(r => [r.name, r.total]), [['J1', 18], ['J2', 20], ['J3', 11]].sort((a, b) => b[1] - a[1])); return st.map(r => r.name + ' ' + r.total).join(', ') });
t('SOI-U-11', 'Égalité au classement général', 'départage : nombre de jeux gagnés, puis dernier jeu ; sinon ex æquo', () => {
  const E = mk(3, ['kallan', 'petitbac']); C.record(E, 0, res([9, 5, 5])); C.record(E, 1, res([1, 7, 7]));
  const st = C.standings(E); eq(st.map(r => [r.name, r.total, r.rank]), [['J2', 18, 1], ['J3', 18, 1], ['J1', 16, 3]]);
  const F = mk(2, ['kallan', 'petitbac', 'kirukkal']); C.record(F, 0, res([9, 5])); C.record(F, 1, res([1, 7])); C.record(F, 2, res([4, 4]));
  eq(C.standings(F).map(r => r.rank), [1, 1]); return 'J2 et J3 premiers ex æquo ; égalité parfaite gardée' });
t('SOI-U-12', 'Joueur arrivé en retard', 'ses points ne comptent qu\'à partir de son premier jeu ; les autres ne changent pas', () => {
  const E = mk(2, ['kallan', 'petitbac']); C.record(E, 0, res([9, 5])); const before = C.standings(E).map(r => r.total);
  E.players.push({id:'id00000002', name:'J3', av:'🐯', team:null, on:true, left:false}); eq(C.standings(E).slice(0, 2).map(r => r.total), before);
  C.record(E, 1, res([1, 2, 3])); const st = C.standings(E); eq(st.find(r => r.name === 'J3').per, [null, 10]); return 'J3 : – puis 10 ; totaux ' + st.map(r => r.name + ' ' + r.total).join(', ') });
t('SOI-U-13', 'Joueur inconnu de la soirée dans le résultat d\'un jeu', 'ignoré pour les points et signalé', () => {
  const E = mk(2, ['kallan']); const r = C.record(E, 0, {rows:[...res([4, 2]).rows, {id:'zzzzzzzzzz', name:'Intrus', score:99}]}); eq(r.unknown, ['Intrus']); eq(r.rows.map(x => x.pts), [10, 8]); return 'Intrus non compté, J1 reste premier' });
t('SOI-U-14', 'Correspondance par prénom si l\'identifiant diffère', 'le joueur est retrouvé par son prénom (accents et majuscules ignorés)', () => {
  const E = mk(2, ['kallan']); E.players[0].name = 'Élodie'; const r = C.record(E, 0, {rows:[{id:'autre', name:'elodie', score:5}, {id:'id00000001', name:'J2', score:1}]}); eq(r.rows.map(x => [x.name, x.pts]), [['Élodie', 10], ['J2', 8]]); return 'Élodie retrouvée' });
t('SOI-U-15', 'Jeu passé', 'aucun point, le classement ne change pas', () => { const E = mk(2, ['kallan', 'chut']); C.record(E, 0, res([3, 1])); C.skip(E, 1); eq(C.standings(E).map(r => r.total), [10, 8]); return 'totaux 10 / 8' });
t('SOI-U-16', 'Équipes de tailles différentes', 'classement à la moyenne par joueur', () => {
  const E = mk(5, ['kallan']); E.teams = 2; E.players.forEach((p, i) => p.team = i < 3 ? 0 : 1); C.record(E, 0, res([10, 9, 8, 7, 6]));
  const tm = C.teamStandings(E); eq(tm.map(x => [x.name, x.n, x.total, x.avg]), [['Rouge', 3, 24, 8], ['Bleue', 2, 9, 4.5]]); return 'Rouge 8 de moyenne (3 j.), Bleue 4,5 (2 j.)' });
t('SOI-U-17', 'Répartition automatique en équipes', 'équipes équilibrées à 1 joueur près', () => { const E = mk(11, []); E.teams = 3; C.fixTeams(E); const n = [0, 1, 2].map(t => E.players.filter(p => p.team === t).length); if (Math.max(...n) - Math.min(...n) > 1) throw new Error(n.join('/')); return n.join(' / ') });
t('SOI-U-18', 'Lecture du résultat de Chut !', 'victoire, défaite, partie en cours', () => {
  const P = [{id:'a', name:'A'}, {id:'b', name:'B'}];
  eq(C.extract('chut', {phase:'won', level:8, maxLevel:8, players:P}).coop, {cleared:8, max:8, won:true});
  eq(C.extract('chut', {phase:'lost', level:3, maxLevel:8, players:P}).coop, {cleared:2, max:8, won:false});
  eq(C.extract('chut', {phase:'playing', level:3, maxLevel:8, players:P}), null); eq(C.extract('chut', {phase:'playing', level:3, maxLevel:8, players:P}, true).coop.cleared, 2); return 'gagné 8/8, perdu au niveau 3 → 2/8, en cours → rien' });
t('SOI-U-19', 'Lecture du résultat des 4 autres jeux', 'scores lus seulement à l\'écran de fin', () => {
  const P = [{id:'a', name:'A', score:12}, {id:'b', name:'B', score:7.4}];
  for (const [g, end] of [['kallan', 'end'], ['petitbac', 'final'], ['kirukkal', 'end'], ['bible:bible-quiz', 'final']]){
    eq(C.extract(g, {phase:end, games:1, players:P}).rows.map(r => r.score), [12, 7]); eq(C.extract(g, {phase:'lobby', players:P}), null); eq(C.extract(g, {phase:'lobby', players:P}, true), null);
  } return 'kallan, petitbac, kirukkal, bible' });
t('SOI-U-20', 'État de soirée corrompu ou étranger', 'refusé à la récupération', () => {
  const E = mk(2, ['kallan']); if (!C.valid(E, 'ABCDE')) throw new Error('état valide refusé');
  for (const bad of [null, {}, {...E, code:'abc'}, {...E, v:9}, {...E, program:[{g:'inconnu'}]}, {...E, players:Array(31).fill({})}, {...E, phase:'zzz'}]) if (C.valid(bad, 'ABCDE')) throw new Error('état invalide accepté');
  if (C.valid(E, 'ZZZZZ')) throw new Error('mauvais code accepté'); return '7 états invalides refusés' });
t('SOI-U-21', 'Catalogue des jeux de la soirée', 'les 5 jeux : 4 jeux + les 8 jeux bibliques', () => { const k = Object.keys(C.GAMES); eq(k.length, 12); eq(k.filter(x => x.startsWith('bible:')).length, 8); return k.join(', ') });
t('SOI-U-22', 'Code de soirée', '5 lettres sans lettres ambiguës (I, L, O)', () => { for (let i = 0; i < 500; i++){ const c = C.newCode(); if (!/^[A-HJKMNP-Z]{5}$/.test(c)) throw new Error(c) } return '500 codes conformes (23^5 = 6,4 millions de combinaisons)' });

fs.mkdirSync(path.join(__dirname, 'results'), {recursive:true});
fs.writeFileSync(path.join(__dirname, 'results/unit.json'), JSON.stringify({suite:'unit', date:new Date().toISOString(), nature:'test unitaire (Node)', rows}, null, 1));
console.log(`\nunit : ${rows.length - ko} réussis, ${ko} échoués`); process.exit(ko ? 1 : 0);

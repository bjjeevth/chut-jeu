/* =====================================================================
   SOIRÉE MULTIJEUX — cœur commun (règles de points, classement, réseau).
   Chargé par la page soiree/index.html (télé et téléphones) et, pendant un
   jeu lancé depuis une soirée, par soiree/bridge.js.
   Aucun jeu n'en dépend : sans soirée en cours, ce fichier n'est jamais chargé
   par les jeux. Les fonctions de calcul sont pures (testables avec Node).
   Voir SOIREE_DE_JEUX.md à la racine du dépôt.
   ===================================================================== */
(function(root){
'use strict';
const C = {};
C.VERSION = 1;
C.MAX_PLAYERS = 30;
C.TOPIC = 'soireejeu/v2/';             // v2 : messages chiffrés de bout en bout (canal.js)
C.SAVE_KEY = 'soiree-host';            // état de la soirée sur l'appareil de la télé
C.SNAP_KEY = 'soiree-snap-';           // copie de secours gardée par chaque téléphone (+ code)

/* ---------- Catalogue : les jeux que l'on peut mettre au programme ---------- */
const BIBLE = [
  ['bible-quiz', '📖', 'Bible Quiz', 'Questions à choix, seul ou par équipes'],
  ['bible-emoji', '😇', 'Bible Emoji', 'Une histoire cachée derrière des émojis'],
  ['qui-suis-je', '🕵️', 'Qui suis-je ?', 'Un personnage, des indices progressifs'],
  ['mime-biblique', '🎭', 'Mime biblique', 'Un joueur mime, les autres devinent'],
  ['bible-mystere', '🔍', 'Bible Mystère', 'Une image dévoilée peu à peu'],
  ['verset-melange', '🧩', 'Verset mélangé', 'Remettre les mots dans l\'ordre'],
  ['vrai-faux', '✅', 'Vrai ou Faux', 'Affirmations bibliques, vite !'],
  ['escape-game', '🗝️', 'Escape Game', 'Le rouleau perdu : énigmes en équipe']
];
C.GAMES = {
  kirukkal: {name:'Kirukkal !', e:'🖍️', path:'kirukkal/', join:'c', min:2, bi:true, format:'Dessine et devine', minutes:20},
  kallan:   {name:'Kallan !', e:'🥷', path:'kallan/', join:'p', min:3, bi:true, format:'Déduction et rôles cachés', minutes:15},
  petitbac: {name:'Petit Bac', e:'🔤', path:'petit-bac/', join:'p', min:2, bi:false, format:'Lettres et catégories', minutes:20},
  chut:     {name:'Chut !', e:'🤫', path:'chut/', join:'p', min:2, bi:false, coop:true, format:'Défi collectif en silence', minutes:10}
};
for (const [id, e, name, format] of BIBLE)
  C.GAMES['bible:' + id] = {name, e, path:'bible-games/', join:'p', host:id, min: id === 'mime-biblique' ? 3 : 1, bi:true, bible:true, format, minutes:12};
C.gameKey = g => String(g).split(':')[0];          // 'bible:bible-quiz' → 'bible' (= data-game du pont)

/* ---------- Barèmes : conversion du classement d'un jeu en points de soirée ----------
   Chaque jeu a sa propre échelle (100 points par dessin à Kirukkal, 10 par mot au Petit Bac…).
   Pour qu'aucun jeu ne pèse plus lourd qu'un autre, on ne garde que le RANG obtenu dans le jeu. */
C.SCALES = {
  standard: {label:'Standard', desc:'10 · 8 · 6 · 5 · 4 · 3 · 2 · 1, puis 1 point de participation', scale:[10,8,6,5,4,3,2,1], rest:1},
  serre:    {label:'Serré', desc:'5 · 4 · 3 · 2, puis 1 point de participation', scale:[5,4,3,2], rest:1},
  podium:   {label:'Podium', desc:'Seuls les trois premiers marquent : 5 · 3 · 1', scale:[5,3,1], rest:0}
};
C.defaultRules = () => ({preset:'standard', scale:C.SCALES.standard.scale.slice(), rest:1, finalDouble:false});
C.cleanRules = r => {
  const d = C.defaultRules(); r = r || {};
  let scale = Array.isArray(r.scale) ? r.scale.map(n => Math.round(+n)).filter(n => n >= 0 && n <= 100).slice(0, 12) : d.scale;
  if (!scale.length) scale = d.scale;
  scale = scale.slice().sort((a, b) => b - a);                    // le premier ne peut pas gagner moins que le deuxième
  const rest = Math.max(0, Math.min(scale[scale.length - 1], Math.round(+r.rest || 0)));
  return {preset: C.SCALES[r.preset] ? r.preset : 'perso', scale, rest, finalDouble: !!r.finalDouble};
};

C.norm = s => String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9஀-௿]/g, '');
C.newState = code => ({v:C.VERSION, code, rev:0, t:Date.now(), created:Date.now(), phase:'lobby', paused:false, lang:'fr', teams:0,
  rules:C.defaultRules(), program:[], idx:-1, players:[], results:[], room:null});
C.newCode = rnd => { const A = 'ABCDEFGHJKMNPQRSTUVWXYZ'; let s = ''; for (let i = 0; i < 5; i++) s += A[Math.floor((rnd || Math.random)() * A.length)]; return s };
C.TEAMS = [{c:'#ff4d6d', e:'🔴', name:'Rouge'}, {c:'#3fa9ff', e:'🔵', name:'Bleue'}, {c:'#3ee08f', e:'🟢', name:'Verte'}, {c:'#ffc93c', e:'🟡', name:'Jaune'}];
C.AVATARS = ['🦁','🐯','🐘','🐒','🦚','🐼','🦊','🐸','🐢','🐰','🐻','🦉','🐬','🦋','🐝','🐧','🐨','🦄','🐙','🦖','🐷','🐮','🐔','🦀','🐳','🦒','🐞','🦜','🐺','🦔'];

/* ---------- Lecture du résultat d'un jeu (à partir de son état côté télé) ----------
   Rend null tant que la partie n'est pas terminée (sauf force = scores actuels).
   Format : {rows:[{id, name, score}], coop?:{cleared, max, won}} */
C.extract = function(game, S, force){
  if (!S || !Array.isArray(S.players)) return null;
  const key = C.gameKey(game);
  const rows = (f, keep) => S.players.filter(p => !keep || keep(p)).map(p => ({id:String(p.id), name:String(p.name || ''), score:Math.max(0, Math.round(+f(p) || 0))}));
  if (key === 'chut'){
    const done = S.phase === 'won' || S.phase === 'lost';
    if (!done && !(force && S.phase !== 'lobby')) return null;
    const max = S.maxLevel || 1, cleared = S.phase === 'won' ? max : Math.max(0, (S.level || 1) - (S.phase === 'levelWon' ? 0 : 1));
    return {rows: rows(() => cleared), coop:{cleared, max, won:S.phase === 'won'}};
  }
  const END = {kallan:'end', petitbac:'final', kirukkal:'end', bible:'final'}[key];
  if (!END) return null;
  if (S.phase !== END && !(force && S.phase !== 'lobby')) return null;
  if (key === 'kallan' && !S.games && !force) return null;
  return {rows: rows(p => p.score)};
};

/* ---------- Points de soirée d'un jeu ----------
   - Jeu classique : rang dans le jeu (ex æquo = même rang, même nombre de points) → barème.
     Un joueur à 0 point dans le jeu ne reçoit que les points de participation.
   - Jeu coopératif (Chut !) : tout le monde reçoit la même chose, selon les niveaux réussis.
   - « Finale x2 » (option) : le dernier jeu du programme compte double. */
C.points = function(res, rules, isLast){
  rules = C.cleanRules(rules);
  const mult = rules.finalDouble && isLast ? 2 : 1, top = rules.scale[0];
  if (res.coop){
    const pts = Math.max(rules.rest, Math.round(top * Math.min(1, res.coop.cleared / Math.max(1, res.coop.max)))) * mult;
    return res.rows.map(r => ({...r, rank:1, pts}));
  }
  const sorted = res.rows.slice().sort((a, b) => b.score - a.score);
  let rank = 0, prev = null;
  return sorted.map((r, i) => {
    if (r.score !== prev){ rank = i + 1; prev = r.score }
    const pts = (r.score > 0 ? (rules.scale[rank - 1] != null ? rules.scale[rank - 1] : rules.rest) : rules.rest) * mult;
    return {...r, rank, pts};
  });
};

/* Enregistre le résultat du jeu n° idx. Rejouer l'enregistrement REMPLACE l'ancien :
   les totaux étant toujours recalculés à partir de E.results, aucun point ne peut compter deux fois. */
C.record = function(E, idx, res, now){
  const g = E.program[idx]; if (!g || !res) return null;
  const byId = new Map(E.players.map(p => [p.id, p])), byName = new Map(E.players.map(p => [C.norm(p.name), p]));
  const mine = [], unknown = [], used = new Set();
  for (const r of res.rows){
    const p = byId.get(r.id) || byName.get(C.norm(r.name));
    if (p && !used.has(p.id)){ used.add(p.id); mine.push({id:p.id, name:p.name, score:r.score}) } else unknown.push(r.name);
  }
  const rows = C.points({rows:mine, coop:res.coop}, E.rules, idx === E.program.length - 1);
  E.results[idx] = {idx, g:g.g, at:now || Date.now(), rows, coop:res.coop || null, unknown, skipped:false};
  return E.results[idx];
};
C.skip = function(E, idx, now){ const g = E.program[idx]; if (g) E.results[idx] = {idx, g:g.g, at:now || Date.now(), rows:[], coop:null, unknown:[], skipped:true} };

/* ---------- Classement général ----------
   Tri : total, puis nombre de jeux gagnés, puis meilleur dernier jeu. Si tout est égal : ex æquo (même rang). */
C.standings = function(E){
  const done = (E.results || []).filter(Boolean);
  const rows = E.players.map(p => {
    const per = E.program.map((_, i) => { const r = E.results[i] && E.results[i].rows.find(x => x.id === p.id); return r ? r.pts : null });
    const wins = done.filter(r => !r.coop && r.rows.some(x => x.id === p.id && x.rank === 1 && x.score > 0)).length;
    const total = per.reduce((s, v) => s + (v || 0), 0);
    let last = 0; for (let i = per.length - 1; i >= 0; i--) if (E.results[i] && !E.results[i].skipped){ last = per[i] || 0; break }
    return {id:p.id, name:p.name, av:p.av, team:p.team, on:!!p.on, left:!!p.left, total, wins, last, per, played:per.filter(v => v != null).length};
  });
  rows.sort((a, b) => b.total - a.total || b.wins - a.wins || b.last - a.last || a.name.localeCompare(b.name, 'fr'));
  let rank = 0;
  rows.forEach((r, i) => { const q = rows[i - 1]; if (!q || q.total !== r.total || q.wins !== r.wins || q.last !== r.last) rank = i + 1; r.rank = rank });
  return rows;
};
/* Équipes : moyenne des points par joueur (juste même si les équipes n'ont pas la même taille). */
C.teamStandings = function(E){
  if (!E.teams) return [];
  const st = C.standings(E);
  const rows = C.TEAMS.slice(0, E.teams).map((t, i) => {
    const m = st.filter(r => r.team === i), total = m.reduce((s, r) => s + r.total, 0);
    return {...t, i, n:m.length, total, avg: m.length ? Math.round(total / m.length * 10) / 10 : 0};
  });
  rows.sort((a, b) => b.avg - a.avg || b.total - a.total);
  let rank = 0; rows.forEach((r, i) => { if (!i || rows[i - 1].avg !== r.avg) rank = i + 1; r.rank = rank });
  return rows;
};
C.smallestTeam = function(E){ const n = Array(E.teams).fill(0); E.players.forEach(p => { if (!p.left && Number.isInteger(p.team) && p.team >= 0 && p.team < n.length) n[p.team]++ }); return n.indexOf(Math.min(...n)) };
C.fixTeams = function(E){ for (const p of E.players) if (!E.teams) p.team = null; else if (!(Number.isInteger(p.team) && p.team >= 0 && p.team < E.teams)) p.team = C.smallestTeam(E) };

/* ---------- Contrôle d'un état reçu (récupération depuis un téléphone, localStorage) ---------- */
C.valid = function(E, code){
  return !!E && typeof E === 'object' && E.v === C.VERSION && typeof E.code === 'string' && /^[A-Z]{5}$/.test(E.code) && (!code || E.code === code)
    && Array.isArray(E.players) && E.players.length <= C.MAX_PLAYERS && Array.isArray(E.program) && E.program.length <= 20 && E.program.every(g => g && C.GAMES[g.g])
    && Array.isArray(E.results) && typeof E.rev === 'number' && ['lobby','ready','game','board','final','closed'].includes(E.phase);
};

if (typeof module !== 'undefined' && module.exports){ module.exports = C; return }

/* =====================================================================
   Partie navigateur : adresses, stockage, réseau
   ===================================================================== */
const me = document.currentScript;
C.ROOT = new URL('../', (me && me.src) || location.href).href;          // racine du site (…/chut-jeu/)
const params = new URLSearchParams(location.search);
// Relais de test (développement uniquement, page servie en local) : ?broker=ws://localhost:PORT
C.TEST_BROKER = (() => { const b = params.get('broker') || ''; return b && /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && b.split(',').every(u => /^wss?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/[\w\/-]*)?$/.test(u)) ? b : '' })();
C.BQ = C.TEST_BROKER ? '&broker=' + encodeURIComponent(C.TEST_BROKER) + (params.has('fast') ? '&fast' : '') : '';   // ?fast : minuteurs courts des jeux, tests seulement
C.BROKERS = C.TEST_BROKER ? C.TEST_BROKER.split(',') : ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt'];
C.store = {
  get(k){ try { return localStorage.getItem(k) } catch(e){ return null } },
  set(k, v){ try { localStorage.setItem(k, v); return true } catch(e){ return false } },
  del(k){ try { localStorage.removeItem(k) } catch(e){} },
  json(k, d){ try { const v = JSON.parse(this.get(k)); return v == null ? d : v } catch(e){ return d } }
};
C.uid = n => { const a = new Uint8Array(n || 12); try { crypto.getRandomValues(a) } catch(e){ for (let i = 0; i < a.length; i++) a[i] = Math.random() * 256 } return Array.from(a, b => 'abcdefghijklmnopqrstuvwxyz0123456789'[b % 36]).join('') };
C.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

C.hubTv = code => C.ROOT + 'soiree/?tv=' + code + C.BQ;
C.hubPhone = code => C.ROOT + 'soiree/?j=' + code + C.BQ;
C.tvUrl = (E, room) => {
  const g = C.GAMES[E.program[E.idx].g], key = C.gameKey(E.program[E.idx].g);
  return C.ROOT + g.path + '?soiree=' + E.code + (g.host ? '&host=' + g.host : '') + (room && key === 'kallan' ? '&tv=' + room : '') + C.BQ;
};
C.phoneUrl = (E) => {
  const g = C.GAMES[E.program[E.idx].g];
  // E.room.k : clé de la salle du jeu (comme dans son QR code), transmise par la soirée chiffrée
  const k = E.room && /^#k=[\w-]{22}$/.test(E.room.k || '') ? E.room.k : '';
  return C.ROOT + g.path + '?' + g.join + '=' + E.room.code + (g.bi && !g.bible && E.lang === 'fr' ? '&fr' : '') + '&soiree=' + E.code + C.BQ + k;
};

C.loadHost = code => { const E = C.store.json(C.SAVE_KEY, null); return C.valid(E, code) && Date.now() - E.t < 24 * 3600e3 ? E : null };
C.saveHost = E => C.store.set(C.SAVE_KEY, JSON.stringify(E));

/* Réseau chiffré de bout en bout : canal.js (chargé par la page de la soirée et par chaque jeu).
   Clé de la soirée dans le QR code (après le #), une clé par téléphone, identité liée à l'appareil.
   Doublons et rejeux écartés par canal.js. */
const canalHote = (code, recu, up, reprise) => {
  // Liaison laissée ouverte par une récupération (C.recover) : la nouvelle télé la reprend telle quelle,
  // les téléphones déjà reconnectés n'ont pas à refaire leur poignée de main.
  const p = C._repris; C._repris = null;
  if (p && p.code === code && Date.now() - p.t < 60000){ p.relai.msg = recu; p.relai.up = up; if (p.r.up()) setTimeout(up, 0); return p.r }
  if (p) p.r.end();
  const relai = {msg:recu, up};
  const r = root.Canal.hote({sujet:C.TOPIC, code, relais:C.BROKERS, stock:C.store, reprise:!!reprise}, m => relai.msg && relai.msg(m), () => relai.up && relai.up());
  r.relai = relai;
  return r;
};

/* ---------- Télé : autorité de la soirée ----------
   cb = {change(), ready(), error(), event(kind, player)}
   Fonctionne aussi bien dans la page de la soirée que dans la page d'un jeu (pont). */
C.makeHost = function(E, cb){
  const seen = {};
  let wasUp = false, ended = false;
  E.players.forEach(p => p.on = false);
  // reprise : même clé de soirée sur cet appareil (page de la soirée, puis page de chaque jeu)
  const r = canalHote(E.code, m => {
    if (ended || typeof m.f !== 'string' || !/^[a-z0-9]{8,24}$/.test(m.f)) return;
    inbound(m.f, m.d);
  }, () => { if (!wasUp){ wasUp = true; cb.ready && cb.ready() } all({t:'st', E}) }, true);
  const send = (id, d) => r.envoyer(id, d);
  const all = d => r.diffuser(d);
  const byId = id => E.players.find(p => p.id === id);
  const hb = () => all({t:'hb', rev:E.rev, phase:E.phase, idx:E.idx, room:E.room && E.room.code, paused:!!E.paused});
  function bump(){ E.rev++; E.t = Date.now(); C.saveHost(E); all({t:'st', E}); cb.change && cb.change() }
  function inbound(id, d){
    if (!d || typeof d !== 'object') return;
    if (E.phase === 'closed'){ send(id, {t:'closed'}); return }
    let p = byId(id);
    if (d.t === 'hello'){
      let name = String(d.name || '').replace(/\s+/g, ' ').trim().slice(0, 14);
      const av = C.AVATARS.includes(d.av) ? d.av : C.AVATARS[E.players.length % C.AVATARS.length];
      if (!p){
        if (E.players.length >= C.MAX_PLAYERS){ send(id, {t:'refused', why:'La soirée est complète (' + C.MAX_PLAYERS + ' joueurs maximum).'}); return }
        if (!name) name = 'Joueur ' + (E.players.length + 1);
        // Deux joueurs ne peuvent pas porter le même prénom : il sert de repère dans tous les jeux.
        const taken = x => E.players.some(q => C.norm(q.name) === C.norm(x));
        if (taken(name)){ let k = 2; while (taken(name.slice(0, 12) + ' ' + k)) k++; name = name.slice(0, 12) + ' ' + k }
        p = {id, name, av, team:null, joined:Date.now(), since:Math.max(0, E.idx + (E.phase === 'game' ? 1 : 0)), on:true, left:false};
        E.players.push(p); C.fixTeams(E); seen[id] = Date.now();
        cb.event && cb.event('join', p); bump(); return;
      }
      // Joueur déjà connu : il retrouve sa place, son équipe et ses points (jamais un « nouveau joueur »).
      const back = !p.on || p.left, before = p.name + '|' + p.av + '|' + p.left + '|' + p.team;
      if (name && !E.players.some(q => q !== p && C.norm(q.name) === C.norm(name)) && E.phase === 'lobby') p.name = name;
      if (C.AVATARS.includes(d.av)) p.av = d.av;
      p.on = true; p.left = false; seen[id] = Date.now(); C.fixTeams(E);
      if (back) cb.event && cb.event('back', p);
      if (before !== p.name + '|' + p.av + '|' + p.left + '|' + p.team) bump();
      else { send(id, {t:'st', E}); cb.change && cb.change() }
      return;
    }
    if (d.t === 'snap') return;                       // réponse à une récupération : ignorée par une télé déjà en place
    if (!p){ send(id, {t:'who'}); return }
    seen[id] = Date.now();
    if (d.t === 'leave'){ p.left = true; p.on = false; cb.event && cb.event('left', p); bump(); return }
    if (p.left) return;
    if (!p.on){ p.on = true; cb.event && cb.event('back', p); cb.change && cb.change() }
    if (d.t === 'get' || (d.t === 'hi' && d.rev !== E.rev)) send(id, {t:'st', E});
    else if (d.t === 'hi') send(id, {t:'ok'});
  }
  const iv1 = setInterval(() => {
    let ch = false;
    for (const p of E.players) if (p.on && Date.now() - (seen[p.id] || 0) > 16000){ p.on = false; ch = true; cb.event && cb.event('lost', p) }
    if (ch) cb.change && cb.change();
    const up = r.up(); if (up !== wasUp){ wasUp = up; up ? (cb.ready && cb.ready()) : (cb.error && cb.error()) }
  }, 2000);
  const iv2 = setInterval(hb, 4000);
  return {E, bump, send, all, up: () => r.up(), lien: () => r.lien(), end(){ ended = true; clearInterval(iv1); clearInterval(iv2); setTimeout(() => r.end(), 300) }};
};

/* ---------- Téléphone ----------
   cb = {state(E), hb(m), refused(why), closed(), lost(), back()}
   Le téléphone garde une copie de la soirée : elle sert à la récupérer si la télé perd tout. */
C.makeClient = function(code, sid, cb, opt){
  let last = Date.now(), lost = false, rev = -1, opened = false, hello = null, ended = false;
  const send = d => r.envoyer(d);
  // opt.sansQR : page d'un jeu, dont l'adresse porte la clé du jeu et non celle de la soirée.
  const r = root.Canal.client({sujet:C.TOPIC, code, relais:C.BROKERS, stock:C.store, f:sid, fragment:opt && opt.sansQR ? '' : undefined}, d => {
    if (ended || !d || typeof d !== 'object') return;
    last = Date.now(); if (lost){ lost = false; cb.back && cb.back() }
    if (d.t === 'st' && C.valid(d.E, code)){
      if (d.E.rev < rev && Date.now() - d.E.t > 60000) return;
      rev = d.E.rev; C.store.set(C.SNAP_KEY + code, JSON.stringify(d.E)); cb.state && cb.state(d.E);
    }
    else if (d.t === 'hb'){ if (d.rev !== rev) send({t:'get'}); cb.hb && cb.hb(d) }
    else if (d.t === 'who'){ if (hello) send(hello) }
    else if (d.t === 'refused') cb.refused && cb.refused(d.why);
    else if (d.t === 'closed'){ C.store.del(C.SNAP_KEY + code); cb.closed && cb.closed() }
    else if (d.t === 'recover'){
      // Une télé qui a tout perdu demande la dernière copie : chaque téléphone répond, la plus récente gagne.
      const snap = C.store.json(C.SNAP_KEY + code, null);
      if (C.valid(snap, code)) setTimeout(() => send({t:'snap', E:snap}), Math.random() * 1200);
    }
  }, () => { opened = true; if (hello) send(hello); cb.open && cb.open() });
  const iv = setInterval(() => {
    if (r.up() && hello) send({t:'hi', rev});
    if (!lost && Date.now() - last > 16000){ lost = true; cb.lost && cb.lost() }
  }, 5000);
  return {
    send, up: () => r.up(),
    hello(name, av){ hello = {t:'hello', name, av}; if (opened) send(hello) },
    leave(){ send({t:'leave'}); hello = null },
    end(){ ended = true; clearInterval(iv); setTimeout(() => r.end(), 300) }
  };
};

/* ---------- Récupération : une télé sans sauvegarde demande leur copie aux téléphones ----------
   Les téléphones de la soirée se reconnectent seuls (avec la clé gardée sur cet appareil, ou en
   redemandant la clé avec le code de la soirée si la télé a tout perdu), puis chacun envoie sa copie
   par son canal chiffré : la plus récente gagne. Fin 2,5 s après la première copie (au plus ms). */
C.recover = function(code, ms){
  return new Promise(res => {
    let best = null, fin = null, finie = false;
    const copies = {}, demande = {};
    const r = canalHote(code, m => {
      const d = m.d; if (finie || !d || typeof d !== 'object') return;
      if (d.t === 'snap'){
        if (C.valid(d.E, code)){ copies[m.f] = 1; if (!best || d.E.rev > best.rev) best = d.E; if (!fin) fin = setTimeout(done, 2500) }
        return;
      }
      if (!copies[m.f] && Date.now() - (demande[m.f] || 0) > 2500){ demande[m.f] = Date.now(); r.envoyer(m.f, {t:'recover'}) }
    }, () => {}, true);
    const limite = setTimeout(done, ms || 45000);
    function done(){
      if (finie) return; finie = true; clearTimeout(limite); clearTimeout(fin);
      if (best){ r.relai.msg = null; C._repris = {code, r, relai:r.relai, t:Date.now()} } else r.end();   // la liaison sert à la télé qui reprend la soirée
      res(best);
    }
  });
};

root.SoireeCore = C;
})(typeof window !== 'undefined' ? window : globalThis);

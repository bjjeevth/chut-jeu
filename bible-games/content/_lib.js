/* =====================================================================
   BIBLE FAMILY GAMES — outils communs aux fichiers de contenu (chargé AVANT eux).

   Ce fichier ne contient aucune règle de jeu. Il sert à écrire le contenu plus vite
   et avec moins d'erreurs :
   - BFGC.BOOKS      les 66 livres (français + tamoul) ;
   - BFGC.refTa()    traduit une référence française (« Jean 3.16 ») en référence tamoule (« யோவான் 3:16 ») ;
   - BFGC.ro()       prononciation en alphabet latin calculée à partir de l'écriture tamoule ;
   - BFGC.NAMES      dictionnaire des noms propres (français → tamoul) ; BFGC.nm('Noé') → {fr, ta, ro} ;
   - BFGC.t()        fabrique un texte {fr, ta, ro} ;
   - BFGC.STATUS     les 4 statuts de validation linguistique ; BFGC.status(id) → statut d'un contenu ;
   - BFGC.fresh()    évite de reproposer trop vite un contenu déjà joué sur cet écran TV.

   ⚠️ TAMOUL : tout le tamoul écrit ici a été rédigé par l'assistant (Claude). Statut par défaut :
   « Traduit automatiquement ». Rien n'est « validé » tant qu'une personne compétente ne l'a pas
   noté dans content/validation.js.
   ===================================================================== */
(function(){
const C = window.BFGC = {};

/* ---------- Livres de la Bible ---------- */
C.BOOKS = [
  ['Genèse','ஆதியாகமம்'],['Exode','யாத்திராகமம்'],['Lévitique','லேவியராகமம்'],['Nombres','எண்ணாகமம்'],['Deutéronome','உபாகமம்'],
  ['Josué','யோசுவா'],['Juges','நியாயாதிபதிகள்'],['Ruth','ரூத்'],['1 Samuel','1 சாமுவேல்'],['2 Samuel','2 சாமுவேல்'],
  ['1 Rois','1 இராஜாக்கள்'],['2 Rois','2 இராஜாக்கள்'],['1 Chroniques','1 நாளாகமம்'],['2 Chroniques','2 நாளாகமம்'],
  ['Esdras','எஸ்றா'],['Néhémie','நெகேமியா'],['Esther','எஸ்தர்'],['Job','யோபு'],['Psaumes','சங்கீதம்'],['Proverbes','நீதிமொழிகள்'],
  ['Ecclésiaste','பிரசங்கி'],['Cantique des cantiques','உன்னதப்பாட்டு'],['Ésaïe','ஏசாயா'],['Jérémie','எரேமியா'],['Lamentations','புலம்பல்'],
  ['Ézéchiel','எசேக்கியேல்'],['Daniel','தானியேல்'],['Osée','ஓசியா'],['Joël','யோவேல்'],['Amos','ஆமோஸ்'],['Abdias','ஒபதியா'],
  ['Jonas','யோனா'],['Michée','மீகா'],['Nahum','நாகூம்'],['Habacuc','ஆபகூக்'],['Sophonie','செப்பனியா'],['Aggée','ஆகாய்'],
  ['Zacharie','சகரியா'],['Malachie','மல்கியா'],
  ['Matthieu','மத்தேயு'],['Marc','மாற்கு'],['Luc','லூக்கா'],['Jean','யோவான்'],['Actes','அப்போஸ்தலர்'],['Romains','ரோமர்'],
  ['1 Corinthiens','1 கொரிந்தியர்'],['2 Corinthiens','2 கொரிந்தியர்'],['Galates','கலாத்தியர்'],['Éphésiens','எபேசியர்'],
  ['Philippiens','பிலிப்பியர்'],['Colossiens','கொலோசெயர்'],['1 Thessaloniciens','1 தெசலோனிக்கேயர்'],['2 Thessaloniciens','2 தெசலோனிக்கேயர்'],
  ['1 Timothée','1 தீமோத்தேயு'],['2 Timothée','2 தீமோத்தேயு'],['Tite','தீத்து'],['Philémon','பிலேமோன்'],['Hébreux','எபிரெயர்'],
  ['Jacques','யாக்கோபு'],['1 Pierre','1 பேதுரு'],['2 Pierre','2 பேதுரு'],['1 Jean','1 யோவான்'],['2 Jean','2 யோவான்'],['3 Jean','3 யோவான்'],
  ['Jude','யூதா'],['Apocalypse','வெளிப்படுத்தின விசேஷம்']
];
const BOOK_TA = {}; C.BOOKS.forEach(([fr, ta]) => BOOK_TA[fr] = ta); BOOK_TA['Psaume'] = 'சங்கீதம்';
const BOOK_RE = new RegExp('(^|[;,(]\\s*|\\bet\\s+)(' + Object.keys(BOOK_TA).sort((a, b) => b.length - a.length).join('|') + ')(?=\\s+\\d)', 'g');

// « 1 Samuel 17.49-50 ; 18.1 » → « 1 சாமுவேல் 17:49-50; 18:1 ». Renvoie '' si aucun livre n'est reconnu.
C.refTa = function(fr){
  if (!fr) return '';
  let found = false;
  let s = String(fr).replace(BOOK_RE, (m, pre, b) => { found = true; return pre + BOOK_TA[b] });
  if (!found) return '';
  return s.replace(/\(extrait\)/g, '(பகுதி)').replace(/\(titres?\)/g, '(தலைப்பு)').replace(/(\d)\.(\d)/g, '$1:$2').replace(/\s+à\s+/g, '-').replace(/\s+et\s+/g, ', ').replace(/\s+;/g, ';');
};
C.ref = fr => ({fr, ta:C.refTa(fr)});

/* ---------- Prononciation latine calculée depuis l'écriture tamoule ----------
   Règles simples de lecture (approximation pour ceux qui ne lisent pas le tamoul) :
   voyelles longues avec un trait (ā ī ū ē ō) ; க/ச/ட/த/ப adoucis entre deux voyelles ou après une nasale. */
const VOW = {'அ':'a','ஆ':'ā','இ':'i','ஈ':'ī','உ':'u','ஊ':'ū','எ':'e','ஏ':'ē','ஐ':'ai','ஒ':'o','ஓ':'ō','ஔ':'au'};
const SIGN = {'ா':'ā','ி':'i','ீ':'ī','ு':'u','ூ':'ū','ெ':'e','ே':'ē','ை':'ai','ொ':'o','ோ':'ō','ௌ':'au'};
const CONS = {'க':'k','ங':'ng','ச':'s','ஞ':'nj','ட':'t','ண':'n','த':'th','ந':'n','ப':'p','ம':'m','ய':'y','ர':'r','ல':'l','வ':'v','ழ':'zh','ள':'l','ற':'r','ன':'n','ஜ':'j','ஷ':'sh','ஸ':'s','ஹ':'h'};
const SOFT = {'க':'g','ச':'s','ட':'d','த':'dh','ப':'b'};
const NASAL = {'ங':1,'ஞ':1,'ண':1,'ந':1,'ம':1,'ன':1};
C.ro = function(ta){
  if (!ta) return '';
  const ch = Array.from(String(ta)); let out = '', prev = null;   // prev : {c, pure} dernière consonne, ou 'v' voyelle, ou null
  for (let i = 0; i < ch.length; i++){
    const c = ch[i], n = ch[i + 1];
    if (VOW[c]){ out += VOW[c]; prev = 'v'; continue }
    if (CONS[c]){
      const pure = n === '்';
      let r = CONS[c];
      if (SOFT[c]){
        const doubled = pure && ch[i + 2] === c;
        const afterSame = prev && prev.c === c && prev.pure;
        if (prev && prev.pure && NASAL[prev.c]) r = c === 'ச' ? 'j' : SOFT[c];
        else if (prev === 'v' && !doubled && !pure) r = SOFT[c];
        else if (afterSame && c === 'ச') r = 'ch';
        else if (afterSame && c === 'த') r = 'th';
        if (doubled && c === 'ச') r = 'c';
        if (doubled && c === 'த') r = 't';
      }
      if (c === 'ற'){
        if (pure && ch[i + 2] === 'ற') r = 't';
        else if (prev && prev.pure && prev.c === 'ற') r = 'tr';
        else if (prev && prev.pure && prev.c === 'ன') r = 'dr';
      }
      if (c === 'ங' && pure && ch[i + 2] === 'க') r = 'n';
      out += r;
      if (pure){ i++; prev = {c, pure:true} }
      else if (SIGN[n]){ out += SIGN[n]; i++; prev = 'v' }
      else { out += 'a'; prev = 'v' }
      continue;
    }
    if (c === 'ஃ'){ out += 'h'; prev = null; continue }
    out += c; prev = null;
  }
  return out.replace(/(^|[.!?«»:;]\s*|^\s*)([a-zāīūēō])/g, (m, a, b) => a + b.toUpperCase());
};

/* ---------- Textes ---------- */
// t('Noé', 'நோவா')            → {fr, ta, ro}  (ro calculé)
// t('Noé')                    → nom pris dans le dictionnaire, ou nombre, sinon tamoul vide (= « à traduire »)
// t('fr|ta')                  → forme courte utilisée dans les listes de propositions
C.t = function(fr, ta, ro){
  if (fr && typeof fr === 'object') return fr;
  fr = String(fr);
  if (ta === undefined && fr.includes('|')){ const i = fr.indexOf('|'); ta = fr.slice(i + 1); fr = fr.slice(0, i) }
  if (ta === undefined){
    if (C.NAMES[fr]) ta = C.NAMES[fr];
    else if (/^[\d\s.,:%+–-]+$/.test(fr)) return {fr, ta:fr, ro:''};
    else ta = '';
  }
  return {fr, ta, ro: ro !== undefined ? ro : C.ro(ta)};
};
// Phrase sans prononciation (explications, indices longs) : {fr, ta}
C.s = (fr, ta) => ({fr, ta:ta || ''});
C.nm = fr => { if (!C.NAMES[fr]) throw new Error('Nom absent du dictionnaire BFGC.NAMES : ' + fr); return C.t(fr) };

/* ---------- Dictionnaire des noms propres (français → tamoul, orthographe de la Bible tamoule courante) ---------- */
C.NAMES = {
  // Ancien Testament — personnes
  'Adam':'ஆதாம்','Ève':'ஏவாள்','Caïn':'காயீன்','Abel':'ஆபேல்','Seth':'சேத்','Hénoc':'ஏனோக்கு','Mathusalem':'மெத்தூசலா','Noé':'நோவா',
  'Sem':'சேம்','Cham':'காம்','Japhet':'யாப்பேத்','Abraham':'ஆபிரகாம்','Sara':'சாராள்','Agar':'ஆகார்','Ismaël':'இஸ்மவேல்','Lot':'லோத்து',
  'Isaac':'ஈசாக்கு','Rebecca':'ரெபெக்காள்','Ésaü':'ஏசா','Jacob':'யாக்கோபு','Léa':'லேயாள்','Rachel':'ராகேல்','Laban':'லாபான்',
  'Joseph':'யோசேப்பு','Benjamin':'பென்யமீன்','Juda':'யூதா','Ruben':'ரூபன்','Siméon':'சிமியோன்','Lévi':'லேவி','Dan':'தாண்',
  'Melchisédek':'மெல்கிசேதேக்கு','Potiphar':'போத்திபார்','Pharaon':'பார்வோன்','Moïse':'மோசே','Aaron':'ஆரோன்','Marie (sœur de Moïse)':'மிரியாம்',
  'Jéthro':'எத்திரோ','Séphora':'சிப்போராள்','Josué':'யோசுவா','Caleb':'காலேப்','Rahab':'ராகாப்','Balaam':'பிலேயாம்','Acan':'ஆகான்',
  'Débora':'தெபொராள்','Barak':'பாராக்','Gédéon':'கிதியோன்','Jephthé':'யெப்தா','Samson':'சிம்சோன்','Delila':'தெலீலாள்',
  'Ruth':'ரூத்','Naomi':'நகோமி','Boaz':'போவாஸ்','Orpa':'ஒர்பாள்','Obed':'ஓபேத்','Isaï':'ஈசாய்',
  'Anne':'அன்னாள்','Éli':'ஏலி','Samuel':'சாமுவேல்','Saül':'சவுல்','Jonathan':'யோனத்தான்','David':'தாவீது','Goliath':'கோலியாத்',
  'Mical':'மீகாள்','Abigaïl':'அபிகாயில்','Nabal':'நாபால்','Bath-Schéba':'பத்சேபாள்','Urie':'உரியா','Nathan':'நாத்தான்','Absalom':'அப்சலோம்',
  'Mephiboscheth':'மேவிபோசேத்','Joab':'யோவாப்','Salomon':'சாலொமோன்','Roboam':'ரெகொபெயாம்','Jéroboam':'யெரொபெயாம்',
  'Achab':'ஆகாப்','Jézabel':'யேசபேல்','Naboth':'நாபோத்','Élie':'எலியா','Élisée':'எலிசா','Naaman':'நாகமான்','Guéhazi':'கேயாசி',
  'Ézéchias':'எசேக்கியா','Josias':'யோசியா','Joas':'யோவாஸ்','Manassé':'மனாசே','Ozias':'உசியா','Jéhu':'யெகூ','Athalie':'அத்தாலியாள்',
  'Nebucadnetsar':'நேபுகாத்நேச்சார்','Belschatsar':'பெல்ஷாத்சார்','Darius':'தரியு','Cyrus':'கோரேஸ்','Assuérus':'அகாஸ்வேரு',
  'Esdras':'எஸ்றா','Néhémie':'நெகேமியா','Zorobabel':'செருபாபேல்','Esther':'எஸ்தர்','Mardochée':'மொர்தெகாய்','Haman':'ஆமான்','Vasthi':'வஸ்தி',
  'Job':'யோபு','Ésaïe':'ஏசாயா','Jérémie':'எரேமியா','Baruc':'பாருக்','Ézéchiel':'எசேக்கியேல்','Daniel':'தானியேல்',
  'Schadrac':'சாத்ராக்','Méschac':'மேஷாக்','Abed-Nego':'ஆபேத்நேகோ','Osée':'ஓசியா','Joël':'யோவேல்','Amos':'ஆமோஸ்','Abdias':'ஒபதியா',
  'Jonas':'யோனா','Michée':'மீகா','Nahum':'நாகூம்','Habacuc':'ஆபகூக்','Sophonie':'செப்பனியா','Aggée':'ஆகாய்','Zacharie':'சகரியா','Malachie':'மல்கியா',
  // Nouveau Testament — personnes
  'Jésus':'இயேசு','Marie':'மரியாள்','Élisabeth':'எலிசபெத்','Jean-Baptiste':'யோவான்ஸ்நானன்','Hérode':'ஏரோது','Siméon (au temple)':'சிமியோன்',
  'Anne (prophétesse)':'அன்னாள்','Pierre':'பேதுரு','André':'அந்திரேயா','Jacques':'யாக்கோபு','Jean':'யோவான்','Philippe':'பிலிப்பு',
  'Barthélemy':'பர்த்தொலொமேயு','Nathanaël':'நாத்தான்வேல்','Matthieu':'மத்தேயு','Thomas':'தோமா','Judas Iscariot':'யூதாஸ்காரியோத்து','Matthias':'மத்தியா',
  'Marthe':'மார்த்தாள்','Marie de Béthanie':'பெத்தானியா மரியாள்','Lazare':'லாசரு','Marie de Magdala':'மகதலேனா மரியாள்','Zachée':'சகேயு',
  'Nicodème':'நிக்கொதேமு','Bartimée':'பர்திமேயு','Jaïrus':'யவீரு','Pilate':'பிலாத்து','Barabbas':'பரபாஸ்','Caïphe':'காய்பா',
  'Joseph d\'Arimathée':'அரிமத்தியா யோசேப்பு','Simon de Cyrène':'சிரேனே ஊரானாகிய சீமோன்','Cléopas':'கிலெயோப்பா',
  'Étienne':'ஸ்தேவான்','Paul':'பவுல்','Saul':'சவுல்','Barnabas':'பர்னபா','Silas':'சீலா','Timothée':'தீமோத்தேயு','Tite':'தீத்து','Luc':'லூக்கா','Marc':'மாற்கு',
  'Ananias':'அனனியா','Saphira':'சப்பீராள்','Corneille':'கொர்நேலியு','Dorcas':'தொற்காள்','Lydie':'லீதியாள்','Priscille':'பிரிஸ்கில்லாள்','Aquilas':'ஆக்கில்லா',
  'Apollos':'அப்பொல்லோ','Eutychus':'ஐத்திகு','Rhode':'ரோதை','Gamaliel':'கமாலியேல்','Philémon':'பிலேமோன்','Onésime':'ஒநேசிமு','Félix':'பேலிக்ஸ்',
  'Festus':'பெஸ்து','Agrippa':'அகிரிப்பா','Zacharie (père de Jean-Baptiste)':'சகரியா','Gabriel':'காபிரியேல்','Michel':'மிகாவேல்',
  // Lieux
  'Éden':'ஏதேன்','Babel':'பாபேல்','Ur':'ஊர்','Canaan':'கானான்','Égypte':'எகிப்து','Sodome':'சோதோம்','Béthel':'பெத்தேல்','Sinaï':'சீனாய்',
  'Jéricho':'எரிகோ','Jérusalem':'எருசலேம்','Bethléhem':'பெத்லகேம்','Nazareth':'நாசரேத்து','Capernaüm':'கப்பர்நகூம்','Cana':'கானா','Béthanie':'பெத்தானியா',
  'Galilée':'கலிலேயா','Samarie':'சமாரியா','Judée':'யூதேயா','Ninive':'நினிவே','Babylone':'பாபிலோன்','Tarsis':'தர்ஷீஸ்','Damas':'தமஸ்கு',
  'Antioche':'அந்தியோகியா','Éphèse':'எபேசு','Corinthe':'கொரிந்து','Philippes':'பிலிப்பி','Athènes':'அத்தேனே','Rome':'ரோமாபுரி','Malte':'மெலித்தா',
  'Patmos':'பத்மு','Emmaüs':'எம்மாவு','Gethsémané':'கெத்செமனே','Golgotha':'கொல்கொதா','Ararat':'அரராத்','Carmel':'கர்மேல்','Moab':'மோவாப்',
  'Le Jourdain':'யோர்தான்','La mer Rouge':'சிவந்த சமுத்திரம்','La mer de Galilée':'கலிலேயாக் கடல்','Le mont des Oliviers':'ஒலிவமலை','Horeb':'ஓரேப்',
  'Tarse':'தர்சு','Joppé':'யோப்பா','Césarée':'செசரியா','Thessalonique':'தெசலோனிக்கே','Hébron':'எப்ரோன்','Silo':'சீலோ','Morija':'மோரியா',
  'Nébo':'நேபோ','Sion':'சீயோன்','Tyr':'தீரு','Perse':'பெர்சியா','Assyrie':'அசீரியா','Israël':'இஸ்ரவேல்','Béthesda':'பெதஸ்தா','Siloé':'சீலோவாம்',
  'Goshen':'கோசேன்','Madian':'மீதியான்','Philistins':'பெலிஸ்தர்','Gomorrhe':'கொமோரா','Susan':'சூசான்','Béer-Schéba':'பெயெர்செபா','Sichem':'சீகேம்'
};
// Les 66 livres sont aussi des noms connus.
C.BOOKS.forEach(([fr, ta]) => { if (!C.NAMES[fr]) C.NAMES[fr] = ta });

/* ---------- Statut de validation linguistique ----------
   Statut par défaut d'un contenu : 'auto' s'il a un texte tamoul, 'todo' sinon.
   Pour changer le statut d'un contenu, ajouter son identifiant dans content/validation.js. */
C.STATUS = {
  todo:   {fr:'À traduire', badge:'⚠️ tamoul à traduire'},
  auto:   {fr:'Traduit automatiquement', badge:'⚠️ tamoul à vérifier'},
  review: {fr:'À relire', badge:'⚠️ tamoul à relire'},
  ok:     {fr:'Validé par un locuteur compétent', badge:''}
};
C.VALID = {};                    // rempli par content/validation.js : {identifiant: 'review' | 'ok'}
C.status = function(item){
  if (!item) return 'auto';
  const id = typeof item === 'string' ? item : item.id;
  if (id && C.VALID[id] && C.STATUS[C.VALID[id]]) return C.VALID[id];
  if (typeof item === 'object' && item.st && C.STATUS[item.st]) return item.st;
  return 'auto';
};
// Format attendu par le moteur : {ta:'ok'} fait disparaître le badge « tamoul à vérifier ».
C.check = item => ({ta:C.status(item)});

/* ---------- Niveaux ---------- */
C.LEVELS3 = {1:'Facile', 2:'Moyen', 3:'Difficile'};
C.LEVELS6 = {1:'Débutant', 2:'Facile', 3:'Intermédiaire', 4:'Avancé', 5:'Expert', 6:'Challenge'};

/* ---------- Éviter les répétitions d'une partie à l'autre ----------
   L'écran TV garde (dans le stockage du navigateur) les identifiants déjà joués pour chaque jeu.
   fresh() renvoie d'abord les contenus jamais joués ; quand tout a été vu, la mémoire du jeu repart de zéro.
   Sans stockage disponible (navigation privée…), le tirage reste simplement aléatoire. */
const KEY = 'bfg-deja-joue-v1';
function load(){ try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {} } catch(e){ return {} } }
function save(h){ try { localStorage.setItem(KEY, JSON.stringify(h)) } catch(e){} }
C.seen = function(game, id){
  if (!id) return; const h = load(), a = h[game] || (h[game] = []);
  if (!a.includes(id)){ a.push(id); if (a.length > 1500) a.splice(0, a.length - 1500); save(h) }
};
C.fresh = function(game, items, need, idOf){
  idOf = idOf || (x => x.id);
  const h = load(), seen = new Set(h[game] || []);
  const unseen = items.filter(x => !seen.has(idOf(x)));
  if (unseen.length >= Math.min(need || 1, items.length)) return unseen;
  h[game] = []; save(h);          // tout (ou presque) a été joué : on recommence un cycle
  return items;
};
// Pour un jeu à niveaux : contenus du niveau demandé pas encore joués (le moteur complète si le niveau est trop court).
C.pool = function(game, all, set, levelOf){
  levelOf = levelOf || (x => x.level || x.l);
  const need = +set.count || 10, lv = set.level;
  const inLv = all.filter(x => lv === 'mix' || lv == null || lv === '' || levelOf(x) === +lv);
  if (inLv.length < need) return all;
  return C.fresh(game + (lv === 'mix' || lv == null ? '' : ':' + lv), inLv, need);
};
C.played = function(game, set, id){ const lv = set && set.level; C.seen(game + (lv === 'mix' || lv == null || lv === '' ? '' : ':' + lv), id) };
C.forget = function(game){ const h = load(); if (game) delete h[game]; else Object.keys(h).forEach(k => delete h[k]); save(h) };
})();

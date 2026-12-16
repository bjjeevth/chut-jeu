/* =====================================================================
   ESCAPE GAME BIBLIQUE — bibliothèque de scénarios (window.BFG_ESCAPES).
   Le 1er scénario (« Le rouleau perdu ») reste dans escape.js ; ce fichier en ajoute 4.

   Un scénario : {id, level (1 facile · 2 moyen · 3 difficile), icon, title, story (histoire),
     goal (objectif), doors:[…], end (conclusion si l'on gagne), fail (si le temps est écoulé)}.
   Une porte : {type, icon, title, text, hints:[indice léger, indice fort], ref, …}
     - choice : opts (LA PREMIÈRE PROPOSITION EST LA BONNE, le jeu mélange) ;
     - code   : answer (nombre) ;
     - word   : answer (mot français en MAJUSCULES sans accent ; lettres réparties entre les téléphones) ;
     - order  : items (donnés dans le BON ordre, le jeu mélange) ;
     - clues (facultatif, tous types) : renseignements répartis EN SECRET entre les téléphones,
       que les joueurs doivent se lire à voix haute.
   Pour ajouter un scénario : copier un bloc S({...}) à la fin, puis lancer « node tools/check-content.js ».
   ⚠️ TAMOUL : rédigé par l'assistant (Claude), « Traduit automatiquement », à relire.
   ===================================================================== */
(function(){
const T = (fr, ta) => ({fr, ta});
const first = window.BFG_ESCAPE;
Object.assign(first, {id:'rouleau', level:1, icon:'📜',
  goal:T('Ouvrir les six portes de la bibliothèque et retrouver le rouleau avant la fin du temps.', 'நேரம் முடியுமுன் நூலகத்தின் ஆறு கதவுகளையும் திறந்து சுருளைக் கண்டுபிடியுங்கள்.'),
  end:T('La dernière porte s\'ouvre : le rouleau est là, intact. Vous le déroulez et lisez ensemble : « Ta parole est une lampe à mes pieds, et une lumière sur mon sentier. » (Psaumes 119.105)', 'கடைசிக் கதவு திறக்கிறது: சுருள் அங்கே பத்திரமாக இருக்கிறது. நீங்கள் சேர்ந்து வாசிக்கிறீர்கள்: «உம்முடைய வசனம் என் கால்களுக்குத் தீபமும், என் பாதைக்கு வெளிச்சமுமாயிருக்கிறது.» (சங்கீதம் 119:105)'),
  fail:T('La bibliothèque se referme pour aujourd\'hui… Le rouleau attend toujours derrière les portes.', 'நூலகம் இன்றைக்கு மூடப்படுகிறது… சுருள் இன்னும் கதவுகளுக்குப் பின்னால் காத்திருக்கிறது.')});
const LIST = window.BFG_ESCAPES = [first];
const S = x => { if (LIST.some(y => y.id === x.id)) throw new Error('Scénario en double : ' + x.id); LIST.push(x) };

/* ------------------------------------------------------------------ 2 */
S({id:'arche', level:1, icon:'🚢',
  title:T('L\'arche avant la pluie', 'மழைக்கு முன் பேழை'),
  story:T('Le ciel s\'assombrit. Noé a presque terminé l\'arche, mais il reste six choses à régler avant que la porte se ferme. Vous êtes sa famille : aidez-le, vite et ensemble !', 'வானம் இருளுகிறது. நோவா பேழையை ஏறக்குறைய முடித்துவிட்டான்; கதவு மூடப்படுமுன் ஆறு காரியங்கள் மீதமிருக்கின்றன. நீங்கள் அவன் குடும்பத்தார்: சீக்கிரமாய், ஒன்றாக உதவுங்கள்!'),
  goal:T('Préparer l\'arche et traverser le déluge jusqu\'au signe de l\'alliance.', 'பேழையை ஆயத்தம்பண்ணி, உடன்படிக்கையின் அடையாளம் வரை ஜலப்பிரளயத்தைக் கடந்துசெல்லுங்கள்.'),
  doors:[
    {type:'choice', icon:'🪚', title:T('Étape 1 · Le plan de l\'arche', 'படி 1 · பேழையின் அமைப்பு'),
      text:T('Dieu a donné le plan à Noé. Combien d\'étages l\'arche doit-elle avoir ?', 'தேவன் நோவாவுக்கு அமைப்பைக் கொடுத்தார். பேழைக்கு எத்தனை தட்டுகள் இருக்கவேண்டும்?'),
      opts:[T('3', '3'), T('1', '1'), T('2', '2'), T('7', '7')],
      hints:[T('Lisez Genèse 6.16.', 'ஆதியாகமம் 6:16-ஐ வாசியுங்கள்.'), T('« Un étage inférieur, un second et un troisième. »', '«கீழ்த்தட்டு, இரண்டாம் தட்டு, மூன்றாம் தட்டு».')], ref:'Genèse 6.16'},
    {type:'code', icon:'📏', title:T('Étape 2 · Les mesures', 'படி 2 · அளவுகள்'),
      text:T('Chacun a reçu une mesure de l\'arche sur son téléphone. Additionnez la longueur, la largeur et la hauteur (en coudées) et tapez le total.', 'ஒவ்வொருவரின் போனிலும் பேழையின் ஒரு அளவு உள்ளது. நீளம், அகலம், உயரம் (முழங்களில்) மூன்றையும் கூட்டி மொத்தத்தைத் தட்டச்சு செய்யுங்கள்.'),
      clues:[T('📏 Longueur : 300 coudées', '📏 நீளம்: 300 முழம்'), T('📏 Largeur : 50 coudées', '📏 அகலம்: 50 முழம்'), T('📏 Hauteur : 30 coudées', '📏 உயரம்: 30 முழம்')],
      answer:'380', hints:[T('Lisez vos trois mesures à voix haute (Genèse 6.15).', 'உங்கள் மூன்று அளவுகளையும் சத்தமாய் வாசியுங்கள் (ஆதியாகமம் 6:15).'), T('300 + 50 + 30.', '300 + 50 + 30.')], ref:'Genèse 6.15'},
    {type:'choice', icon:'👨‍👩‍👦', title:T('Étape 3 · Qui monte à bord ?', 'படி 3 · யார் ஏறுகிறார்கள்?'),
      text:T('Noé, sa femme, ses trois fils Sem, Cham et Japhet, et les femmes de ses fils entrent dans l\'arche. Combien de personnes en tout ?', 'நோவா, அவன் மனைவி, அவன் மூன்று குமாரர் சேம், காம், யாப்பேத், அவர்களுடைய மனைவிகள் பேழைக்குள் பிரவேசிக்கிறார்கள். மொத்தம் எத்தனை பேர்?'),
      opts:[T('8', '8'), T('5', '5'), T('6', '6'), T('12', '12')],
      hints:[T('Comptez : Noé et sa femme, trois fils, trois belles-filles.', 'எண்ணுங்கள்: நோவாவும் மனைவியும், மூன்று குமாரர், மூன்று மருமக்கள்.'), T('2 + 3 + 3.', '2 + 3 + 3.')], ref:'Genèse 7.13'},
    {type:'code', icon:'🌧️', title:T('Étape 4 · Le calendrier du déluge', 'படி 4 · ஜலப்பிரளய நாட்காட்டி'),
      text:T('Additionnez : le nombre de jours où la pluie est tombée + le nombre de jours où les eaux sont restées grosses sur la terre.', 'கூட்டுங்கள்: மழை பெய்த நாட்கள் + ஜலம் பூமியின்மேல் பிரவாகித்திருந்த நாட்கள்.'),
      answer:'190', hints:[T('Cherchez dans Genèse 7.12 et Genèse 7.24.', 'ஆதியாகமம் 7:12, 7:24-இல் தேடுங்கள்.'), T('40 jours de pluie + 150 jours de grandes eaux.', '40 நாள் மழை + 150 நாள் பெருவெள்ளம்.')], ref:'Genèse 7.12, 7.24'},
    {type:'word', icon:'🕊️', title:T('Étape 5 · L\'oiseau messager', 'படி 5 · செய்தி கொண்டுவந்த பறவை'),
      text:T('Quel oiseau est revenu vers Noé, sur le soir, avec une feuille d\'olivier dans son bec ? Rassemblez les lettres cachées sur vos téléphones.', 'சாயங்காலத்தில் ஒலிவ இலையைத் தன் அலகில் கொண்டு நோவாவிடம் திரும்பிவந்த பறவை எது? போன்களில் மறைந்துள்ள எழுத்துகளைச் சேருங்கள் (பிரெஞ்சு சொல்).'),
      answer:'COLOMBE', hints:[T('Ce n\'est pas le corbeau (Genèse 8.11).', 'அது காகம் அல்ல (ஆதியாகமம் 8:11).'), T('Le mot commence par C et finit par E : c\'est l\'oiseau de la paix.', 'சொல் C-யில் தொடங்கி E-யில் முடியும்: புறா (colombe).')], ref:'Genèse 8.11'},
    {type:'order', icon:'🌈', title:T('Étape 6 · Le récit complet', 'படி 6 · முழு வரலாறு'),
      text:T('Dernière étape ! Remettez les moments du déluge dans l\'ordre du récit.', 'கடைசிப் படி! ஜலப்பிரளயத்தின் நிகழ்வுகளை வரிசைப்படுத்துங்கள்.'),
      items:[T('🐘 Les animaux entrent dans l\'arche', '🐘 மிருகங்கள் பேழைக்குள் பிரவேசிக்கின்றன'), T('🚪 L\'Éternel ferme la porte', '🚪 கர்த்தர் கதவை அடைக்கிறார்'), T('🌧️ La pluie tombe quarante jours', '🌧️ நாற்பது நாள் மழை பெய்கிறது'), T('⛰️ L\'arche s\'arrête sur les montagnes d\'Ararat', '⛰️ பேழை அரராத் மலைகளின்மேல் தங்குகிறது'), T('🕊️ La colombe rapporte une feuille d\'olivier', '🕊️ புறா ஒலிவ இலையைக் கொண்டுவருகிறது'), T('🌈 L\'arc paraît dans la nue', '🌈 மேகத்தில் வில் தோன்றுகிறது')],
      hints:[T('La porte se ferme juste après l\'entrée des animaux ; l\'arc vient tout à la fin.', 'மிருகங்கள் நுழைந்தவுடன் கதவு மூடப்படுகிறது; வில் கடைசியில் வருகிறது.'), T('Animaux, porte, pluie, Ararat, colombe, arc.', 'மிருகங்கள், கதவு, மழை, அரராத், புறா, வில்.')], ref:'Genèse 7.16 ; 8.4 ; 8.11 ; 9.13'}
  ],
  end:T('Les eaux se sont retirées. Vous sortez de l\'arche, et dans le ciel paraît un arc immense. Dieu dit : « J\'ai placé mon arc dans la nue, et il servira de signe d\'alliance entre moi et la terre. » (Genèse 9.13)', 'ஜலம் வற்றிப்போயிற்று. நீங்கள் பேழையிலிருந்து வெளியே வருகிறீர்கள்; வானத்தில் பெரிய வில் தோன்றுகிறது. தேவன்: «நான் என் வில்லை மேகத்தில் வைத்தேன்; அது எனக்கும் பூமிக்கும் உண்டான உடன்படிக்கைக்கு அடையாளமாயிருக்கும்» என்றார். (ஆதியாகமம் 9:13)'),
  fail:T('Les premières gouttes tombent et tout n\'est pas prêt… Recommencez : Noé compte sur vous !', 'முதல் மழைத்துளிகள் விழுகின்றன; இன்னும் எல்லாம் ஆயத்தமாகவில்லை… மறுபடியும் முயலுங்கள்!')});

/* ------------------------------------------------------------------ 3 */
S({id:'exode', level:2, icon:'🌊',
  title:T('La grande sortie d\'Égypte', 'எகிப்திலிருந்து மகா புறப்பாடு'),
  story:T('Le peuple d\'Israël est esclave en Égypte. Dieu envoie Moïse dire à Pharaon : « Laisse aller mon peuple. » Suivez Moïse, du buisson ardent jusqu\'à l\'autre rive de la mer Rouge, avant que les chars de Pharaon vous rattrapent !', 'இஸ்ரவேல் ஜனங்கள் எகிப்தில் அடிமைகளாயிருக்கிறார்கள். «என் ஜனங்களைப் போகவிடு» என்று பார்வோனிடம் சொல்ல தேவன் மோசேயை அனுப்புகிறார். பார்வோனின் இரதங்கள் உங்களைப் பிடிக்குமுன், எரிகிற முட்செடியிலிருந்து செங்கடலின் அக்கரை வரை மோசேயைப் பின்பற்றுங்கள்!'),
  goal:T('Franchir sept étapes pour conduire le peuple de l\'autre côté de la mer.', 'ஏழு படிகளைக் கடந்து ஜனங்களைச் சமுத்திரத்தின் அக்கரைக்கு நடத்துங்கள்.'),
  doors:[
    {type:'choice', icon:'🔥', title:T('Étape 1 · Le buisson ardent', 'படி 1 · எரிகிற முட்செடி'),
      text:T('Du milieu du buisson, Dieu dit à Moïse : « N\'approche pas d\'ici. » Que doit-il ôter, car ce lieu est une terre sainte ?', 'முட்செடியின் நடுவிலிருந்து தேவன் மோசேயிடம்: «இங்கே கிட்டிச் சேராதே» என்றார். இது பரிசுத்த பூமியாதலால் அவன் எதைக் கழற்றவேண்டும்?'),
      opts:[T('Ses souliers', 'தன் பாதரட்சைகளை'), T('Son manteau', 'தன் சால்வையை'), T('Sa ceinture', 'தன் கச்சையை'), T('Son turban', 'தன் பாகையை')],
      hints:[T('Lisez Exode 3.5.', 'யாத்திராகமம் 3:5-ஐ வாசியுங்கள்.'), T('On les porte aux pieds.', 'அவை கால்களில் அணியப்படுகின்றன.')], ref:'Exode 3.5'},
    {type:'word', icon:'🪄', title:T('Étape 2 · Le signe de la verge', 'படி 2 · கோலின் அடையாளம்'),
      text:T('Moïse jette sa verge par terre : en quoi se change-t-elle ? Rassemblez vos lettres !', 'மோசே தன் கோலைத் தரையிலே போடுகிறான்: அது என்னவாக மாறுகிறது? எழுத்துகளைச் சேருங்கள் (பிரெஞ்சு சொல்)!'),
      answer:'SERPENT', hints:[T('Moïse s\'est enfui devant lui (Exode 4.3).', 'மோசே அதற்கு விலகி ஓடினான் (யாத்திராகமம் 4:3).'), T('Un animal sans pattes, en sept lettres, qui commence par S.', 'கால் இல்லாத பிராணி; ஏழு எழுத்து; S-இல் தொடங்கும் (பாம்பு = serpent).')], ref:'Exode 4.3'},
    {type:'code', icon:'👑', title:T('Étape 3 · Devant Pharaon', 'படி 3 · பார்வோனுக்கு முன்'),
      text:T('Pour entrer au palais, additionnez l\'âge de Moïse et l\'âge d\'Aaron lorsqu\'ils parlèrent à Pharaon.', 'அரண்மனைக்குள் செல்ல, பார்வோனோடு பேசினபோது மோசேயின் வயதையும் ஆரோனின் வயதையும் கூட்டுங்கள்.'),
      clues:[T('🧔 Moïse était âgé de quatre-vingts ans.', '🧔 மோசேக்கு எண்பது வயது.'), T('🧓 Aaron était âgé de quatre-vingt-trois ans.', '🧓 ஆரோனுக்கு எண்பத்துமூன்று வயது.')],
      answer:'163', hints:[T('Deux d\'entre vous ont un âge sur leur téléphone (Exode 7.7).', 'உங்களில் இருவரின் போனில் ஒரு வயது உள்ளது (யாத்திராகமம் 7:7).'), T('80 + 83.', '80 + 83.')], ref:'Exode 7.7'},
    {type:'order', icon:'🐸', title:T('Étape 4 · Les plaies', 'படி 4 · வாதைகள்'),
      text:T('Pharaon refuse. Remettez ces cinq plaies dans l\'ordre où elles ont frappé l\'Égypte.', 'பார்வோன் மறுக்கிறான். இந்த ஐந்து வாதைகளையும் அவை எகிப்தைத் தாக்கின வரிசையில் வையுங்கள்.'),
      items:[T('🩸 Les eaux changées en sang', '🩸 தண்ணீர் இரத்தமாக மாறுதல்'), T('🐸 Les grenouilles', '🐸 தவளைகள்'), T('🌩️ La grêle', '🌩️ கல்மழை'), T('🦗 Les sauterelles', '🦗 வெட்டுக்கிளிகள்'), T('🌑 Les ténèbres', '🌑 காரிருள்')],
      hints:[T('Le fleuve est frappé en premier ; les ténèbres viennent juste avant la dernière plaie.', 'நதி முதலில் அடிக்கப்படுகிறது; காரிருள் கடைசி வாதைக்குச் சற்றுமுன் வருகிறது.'), T('Sang, grenouilles, grêle, sauterelles, ténèbres.', 'இரத்தம், தவளைகள், கல்மழை, வெட்டுக்கிளிகள், காரிருள்.')], ref:'Exode 7 à 10'},
    {type:'choice', icon:'🍞', title:T('Étape 5 · La nuit de la Pâque', 'படி 5 · பஸ்காவின் இரவு'),
      text:T('Cette nuit-là, avec quoi fallait-il manger l\'agneau rôti au feu ?', 'அன்று இராத்திரியிலே நெருப்பினால் சுடப்பட்ட ஆட்டுக்குட்டியின் மாம்சத்தை எதனோடு புசிக்கவேண்டும்?'),
      opts:[T('Des pains sans levain et des herbes amères', 'புளிப்பில்லா அப்பமும் கசப்பான கீரையும்'), T('Du miel et des figues', 'தேனும் அத்திப்பழமும்'), T('Du poisson et du vin', 'மீனும் திராட்சரசமும்'), T('De la manne et des cailles', 'மன்னாவும் காடைகளும்')],
      hints:[T('Lisez Exode 12.8.', 'யாத்திராகமம் 12:8-ஐ வாசியுங்கள்.'), T('Le peuple devait partir vite : la pâte n\'avait pas le temps de lever.', 'ஜனங்கள் சீக்கிரமாய்ப் புறப்படவேண்டும்: மா புளிக்க நேரமில்லை.')], ref:'Exode 12.8'},
    {type:'choice', icon:'☁️', title:T('Étape 6 · Les chars approchent', 'படி 6 · இரதங்கள் நெருங்குகின்றன'),
      text:T('Les Égyptiens vous poursuivent ! Qu\'est-ce qui s\'est placé toute la nuit entre le camp des Égyptiens et le camp d\'Israël ?', 'எகிப்தியர் உங்களைப் பின்தொடருகிறார்கள்! இராமுழுதும் எகிப்தியரின் சேனைக்கும் இஸ்ரவேலின் சேனைக்கும் நடுவே நின்றது எது?'),
      opts:[T('La colonne de nuée', 'மேகஸ்தம்பம்'), T('Un mur de pierre', 'கல்மதில்'), T('Un troupeau de brebis', 'ஆட்டுமந்தை'), T('Un fleuve de feu', 'அக்கினி நதி')],
      hints:[T('Lisez Exode 14.19-20.', 'யாத்திராகமம் 14:19-20-ஐ வாசியுங்கள்.'), T('Elle était ténébreuse d\'un côté, et de l\'autre elle éclairait la nuit.', 'அது ஒரு பக்கத்தில் இருளாயும், மறுபக்கத்தில் இரவை வெளிச்சமாக்குகிறதாயும் இருந்தது.')], ref:'Exode 14.19-20'},
    {type:'word', icon:'🥁', title:T('Étape 7 · Le chant de la délivrance', 'படி 7 · விடுதலையின் பாடல்'),
      text:T('La mer est traversée ! Marie, la prophétesse, prend un instrument et toutes les femmes la suivent en dansant. Quel instrument ?', 'சமுத்திரத்தைக் கடந்துவிட்டீர்கள்! தீர்க்கதரிசியான மிரியாம் ஒரு வாத்தியத்தை எடுக்கிறாள்; ஸ்திரீகள் எல்லாரும் நடனத்தோடே அவளுக்குப் பின்செல்லுகிறார்கள். எந்த வாத்தியம்? (பிரெஞ்சு சொல்)'),
      answer:'TAMBOURIN', hints:[T('Lisez Exode 15.20.', 'யாத்திராகமம் 15:20-ஐ வாசியுங்கள்.'), T('On le frappe de la main ; neuf lettres, commence par T.', 'கையால் தட்டி வாசிப்பது; ஒன்பது எழுத்து; T-இல் தொடங்கும் (தம்புரு = tambourin).')], ref:'Exode 15.20'}
  ],
  end:T('Vous êtes de l\'autre côté ! Les eaux sont revenues derrière vous, et tout le peuple chante : « L\'Éternel est ma force et le sujet de mes louanges ; c\'est lui qui m\'a sauvé. » (Exode 15.2)', 'நீங்கள் அக்கரை சேர்ந்தீர்கள்! தண்ணீர் உங்களுக்குப் பின்னால் திரும்பிவந்தது; ஜனங்கள் எல்லாரும் பாடுகிறார்கள்: «கர்த்தர் என் பெலனும் என் கீதமுமானவர்; அவர் எனக்கு இரட்சிப்புமானவர்.» (யாத்திராகமம் 15:2)'),
  fail:T('Les chars de Pharaon vous ont rattrapés avant la mer… Reprenez la route : le peuple attend !', 'சமுத்திரத்தைச் சேருமுன் பார்வோனின் இரதங்கள் உங்களைப் பிடித்துவிட்டன… மறுபடியும் புறப்படுங்கள்!')});

/* ------------------------------------------------------------------ 4 */
S({id:'babylone', level:3, icon:'🦁',
  title:T('Une nuit à Babylone', 'பாபிலோனில் ஓர் இரவு'),
  story:T('Vous voici à la cour de Babylone avec Daniel et ses compagnons. Les épreuves s\'enchaînent : la table du roi, un songe étrange, une fournaise, une main qui écrit sur le mur, une fosse aux lions… Restez fidèles et sortez du palais avant l\'aube !', 'நீங்கள் தானியேலோடும் அவன் தோழரோடும் பாபிலோன் அரமனையில் இருக்கிறீர்கள். சோதனைகள் தொடருகின்றன: ராஜாவின் போஜனம், விநோதமான சொப்பனம், அக்கினிச்சூளை, சுவரில் எழுதும் கை, சிங்கக்கெபி… உண்மையாயிருந்து விடியுமுன் அரமனையிலிருந்து வெளியேறுங்கள்!'),
  goal:T('Traverser les six épreuves du livre de Daniel.', 'தானியேல் புஸ்தகத்தின் ஆறு சோதனைகளையும் கடந்துசெல்லுங்கள்.'),
  doors:[
    {type:'choice', icon:'🥕', title:T('Épreuve 1 · La table du roi', 'சோதனை 1 · ராஜாவின் போஜனம்'),
      text:T('Daniel ne veut pas se souiller par les mets du roi. Que demande-t-il pour lui et ses compagnons, pendant dix jours ?', 'ராஜாவின் போஜனத்தினால் தன்னைத் தீட்டுப்படுத்த தானியேலுக்கு மனதில்லை. பத்து நாளளவும் தனக்கும் தன் தோழருக்கும் அவன் என்ன கேட்கிறான்?'),
      opts:[T('Des légumes à manger et de l\'eau à boire', 'புசிக்க மரக்கறிகளும் குடிக்கத் தண்ணீரும்'), T('Du pain et du miel', 'அப்பமும் தேனும்'), T('Du poisson grillé', 'சுட்ட மீன்'), T('Rien du tout : un jeûne complet', 'ஒன்றுமில்லை: முழு உபவாசம்')],
      hints:[T('Lisez Daniel 1.12.', 'தானியேல் 1:12-ஐ வாசியுங்கள்.'), T('Cela pousse dans un jardin, et cela coule d\'une source.', 'ஒன்று தோட்டத்தில் விளைகிறது; மற்றது ஊற்றிலிருந்து வருகிறது.')], ref:'Daniel 1.12'},
    {type:'order', icon:'🗿', title:T('Épreuve 2 · La statue du songe', 'சோதனை 2 · சொப்பனத்தின் சிலை'),
      text:T('Le roi a vu en songe une grande statue. Rangez ses parties de haut en bas, de la tête aux pieds.', 'ராஜா சொப்பனத்தில் ஒரு பெரிய சிலையைக் கண்டான். அதன் பாகங்களைத் தலை முதல் பாதம் வரை மேலிருந்து கீழாக வரிசைப்படுத்துங்கள்.'),
      items:[T('🟡 La tête d\'or pur', '🟡 பசும்பொன்னான தலை'), T('⚪ La poitrine et les bras d\'argent', '⚪ வெள்ளியான மார்பும் புயங்களும்'), T('🟤 Le ventre et les cuisses d\'airain', '🟤 வெண்கலமான வயிறும் தொடையும்'), T('⚫ Les jambes de fer', '⚫ இரும்பான கால்கள்'), T('🧱 Les pieds de fer et d\'argile', '🧱 இரும்பும் களிமண்ணுமான பாதங்கள்')],
      hints:[T('Lisez Daniel 2.32-33 : le métal le plus précieux est en haut.', 'தானியேல் 2:32-33-ஐ வாசியுங்கள்: மிக விலையேறப்பெற்ற உலோகம் மேலே.'), T('Or, argent, airain, fer, fer mêlé d\'argile.', 'பொன், வெள்ளி, வெண்கலம், இரும்பு, இரும்பும் களிமண்ணும்.')], ref:'Daniel 2.32-33'},
    {type:'code', icon:'🔥', title:T('Épreuve 3 · La fournaise', 'சோதனை 3 · அக்கினிச்சூளை'),
      text:T('Les renseignements sont répartis sur vos téléphones. Additionnez : la hauteur de la statue d\'or + sa largeur + combien de fois plus on chauffa la fournaise + le nombre d\'hommes que le roi vit marcher dans le feu.', 'தகவல்கள் உங்கள் போன்களில் பகிர்ந்து உள்ளன. கூட்டுங்கள்: பொற்சிலையின் உயரம் + அதன் அகலம் + சூளை எத்தனை மடங்கு அதிகமாய்ச் சூடாக்கப்பட்டது + அக்கினியில் நடக்கிறதாக ராஜா கண்ட மனுஷர் எண்ணிக்கை.'),
      clues:[T('🗿 La statue d\'or était haute de soixante coudées.', '🗿 பொற்சிலையின் உயரம் அறுபது முழம்.'), T('🗿 La statue d\'or était large de six coudées.', '🗿 பொற்சிலையின் அகலம் ஆறு முழம்.'), T('🔥 On chauffa la fournaise sept fois plus qu\'il ne convenait.', '🔥 சூளை வழக்கத்தைவிட ஏழு மடங்கு அதிகமாய்ச் சூடாக்கப்பட்டது.'), T('👀 Le roi dit : « Je vois quatre hommes sans liens, qui marchent au milieu du feu. »', '👀 ராஜா: «நாலு பேர் விடுதலையாய் அக்கினியின் நடுவிலே உலாவுகிறதைக் காண்கிறேன்» என்றான்.')],
      answer:'77', hints:[T('Lisez à voix haute tout ce qui est écrit sur vos téléphones (Daniel 3).', 'உங்கள் போன்களில் எழுதியிருப்பதைச் சத்தமாய் வாசியுங்கள் (தானியேல் 3).'), T('60 + 6 + 7 + 4.', '60 + 6 + 7 + 4.')], ref:'Daniel 3.1, 3.19, 3.25'},
    {type:'word', icon:'✍️', title:T('Épreuve 4 · L\'écriture sur le mur', 'சோதனை 4 · சுவரில் எழுத்து'),
      text:T('Pendant le festin de Belschatsar, une main écrit sur le mur. Daniel explique : « Tu as été pesé dans la _______, et tu as été trouvé léger. » Quel mot manque ?', 'பெல்ஷாத்சாரின் விருந்தின்போது ஒரு கை சுவரில் எழுதுகிறது. தானியேல் விளக்குகிறான்: «நீ _______ நிறுக்கப்பட்டு, குறையக் காணப்பட்டாய்.» விடுபட்ட சொல் எது? (பிரெஞ்சு சொல்)'),
      answer:'BALANCE', hints:[T('Lisez Daniel 5.27.', 'தானியேல் 5:27-ஐ வாசியுங்கள்.'), T('L\'instrument qui sert à peser ; sept lettres, commence par B.', 'நிறுக்கப் பயன்படும் கருவி; ஏழு எழுத்து; B-இல் தொடங்கும் (தராசு = balance).')], ref:'Daniel 5.27'},
    {type:'choice', icon:'🪟', title:T('Épreuve 5 · La fenêtre ouverte', 'சோதனை 5 · திறந்த பலகணி'),
      text:T('Un décret interdit de prier un autre que le roi. Daniel continue, les fenêtres ouvertes vers Jérusalem. Combien de fois par jour se met-il à genoux pour prier ?', 'ராஜாவைத் தவிர வேறொருவரிடம் விண்ணப்பம்பண்ணக்கூடாது என்று கட்டளை பிறந்தது. தானியேல் எருசலேமுக்கு நேராகப் பலகணிகளைத் திறந்து தொடர்ந்து ஜெபிக்கிறான். தினம் எத்தனை வேளை முழங்காற்படியிட்டு ஜெபிக்கிறான்?'),
      opts:[T('3', '3'), T('1', '1'), T('2', '2'), T('7', '7')],
      hints:[T('Lisez Daniel 6 (le décret et la prière de Daniel).', 'தானியேல் 6-ஐ வாசியுங்கள் (கட்டளையும் தானியேலின் ஜெபமும்).'), T('Autant de fois que Daniel avait de compagnons dans la fournaise.', 'சூளையில் போடப்பட்ட தானியேலின் தோழர் எண்ணிக்கை அளவு.')], ref:'Daniel 6'},
    {type:'choice', icon:'🦁', title:T('Épreuve 6 · La fosse aux lions', 'சோதனை 6 · சிங்கக்கெபி'),
      text:T('Au point du jour, le roi court à la fosse. Daniel est vivant ! Comment explique-t-il que les lions ne lui ont fait aucun mal ?', 'விடியற்காலத்தில் ராஜா கெபிக்கு ஓடுகிறான். தானியேல் உயிரோடிருக்கிறான்! சிங்கங்கள் தனக்கு ஒரு தீங்கும் செய்யாததை அவன் எப்படி விளக்குகிறான்?'),
      opts:[T('« Mon Dieu a envoyé son ange et fermé la gueule des lions »', '«என் தேவன் தம்முடைய தூதனை அனுப்பி, சிங்கங்களின் வாயைக் கட்டிப்போட்டார்»'), T('« Les lions avaient déjà mangé »', '«சிங்கங்கள் ஏற்கெனவே தின்றிருந்தன»'), T('« Je me suis caché derrière un rocher »', '«நான் ஒரு கன்மலைக்குப் பின்னால் ஒளிந்துகொண்டேன்»'), T('« Les gardes m\'ont donné une épée »', '«காவலர் எனக்கு ஒரு பட்டயம் கொடுத்தார்கள்»')],
      hints:[T('Lisez la fin de Daniel 6.', 'தானியேல் 6-இன் முடிவை வாசியுங்கள்.'), T('Daniel parle d\'un envoyé de Dieu.', 'தானியேல் தேவன் அனுப்பின ஒருவரைக் குறித்துப் பேசுகிறான்.')], ref:'Daniel 6'}
  ],
  end:T('Daniel est retiré de la fosse, et l\'on ne trouve sur lui aucune blessure, « parce qu\'il avait eu confiance en son Dieu ». Le jour se lève sur Babylone : vous êtes libres ! (Daniel 6)', 'தானியேல் கெபியிலிருந்து தூக்கிவிடப்பட்டான்; «அவன் தன் தேவன்பேரில் விசுவாசித்திருந்தபடியால்» அவனில் ஒரு சேதமும் காணப்படவில்லை. பாபிலோனில் பொழுது விடிகிறது: நீங்கள் விடுதலையானீர்கள்! (தானியேல் 6)'),
  fail:T('L\'aube se lève et vous êtes encore dans le palais… Courage : Daniel, lui, n\'a jamais abandonné.', 'பொழுது விடிகிறது; நீங்கள் இன்னும் அரமனையில் இருக்கிறீர்கள்… திடன்கொள்ளுங்கள்: தானியேல் ஒருபோதும் விட்டுவிடவில்லை.')});

/* ------------------------------------------------------------------ 5 */
S({id:'naufrage', level:3, icon:'⛵',
  title:T('Tempête sur le navire de Paul', 'பவுலின் கப்பலில் புயல்'),
  story:T('Vous êtes à bord du navire qui emmène Paul, prisonnier, vers l\'Italie. Un vent terrible se lève, on ne voit plus ni soleil ni étoiles pendant plusieurs jours. Paul dit : « Prenez courage ! » Aidez l\'équipage à atteindre la terre.', 'கைதியான பவுலை இத்தாலியாவுக்குக் கொண்டுபோகும் கப்பலில் நீங்கள் இருக்கிறீர்கள். கடும் காற்று எழும்புகிறது; அநேக நாளாய்ச் சூரியனும் நட்சத்திரங்களும் காணப்படவில்லை. பவுல்: «திடமனதாயிருங்கள்!» என்கிறான். கப்பலாட்கள் கரைசேர உதவுங்கள்.'),
  goal:T('Résoudre six énigmes tirées d\'Actes 27 et 28 pour que tous parviennent à terre.', 'எல்லாரும் கரைசேரும்படி அப்போஸ்தலர் 27, 28-இலிருந்து எடுக்கப்பட்ட ஆறு புதிர்களைத் தீருங்கள்.'),
  doors:[
    {type:'choice', icon:'🧭', title:T('Énigme 1 · L\'embarquement', 'புதிர் 1 · கப்பலேறுதல்'),
      text:T('À quel centenier de la cohorte Auguste a-t-on remis Paul et les autres prisonniers ?', 'அகுஸ்து பட்டாளத்தைச் சேர்ந்த எந்த நூற்றுக்கு அதிபதியிடம் பவுலும் மற்றக் காவற்காரரும் ஒப்புவிக்கப்பட்டார்கள்?'),
      opts:[T('Julius', 'யூலியு'), T('Corneille', 'கொர்நேலியு'), T('Publius', 'புபிலியு'), T('Félix', 'பேலிக்ஸ்')],
      hints:[T('Lisez Actes 27.1.', 'அப்போஸ்தலர் 27:1-ஐ வாசியுங்கள்.'), T('Son nom commence par J ; Corneille, lui, était à Césarée bien plus tôt.', 'அவன் பெயர் J-இல் தொடங்கும்; கொர்நேலியு வெகுகாலத்துக்கு முன் செசரியாவில் இருந்தவன்.')], ref:'Actes 27.1'},
    {type:'word', icon:'🌬️', title:T('Énigme 2 · Le nom du vent', 'புதிர் 2 · காற்றின் பெயர்'),
      text:T('Un vent impétueux se déchaîne sur l\'île. Comment l\'appelle-t-on ? Chacun a des lettres : c\'est un mot rare, lisez-les bien dans l\'ordre !', 'கடும் காற்று தீவின்மேல் மோதுகிறது. அதன் பெயர் என்ன? ஒவ்வொருவரிடமும் எழுத்துகள் உள்ளன: அரிதான சொல், வரிசைப்படி வாசியுங்கள்! (பிரெஞ்சு சொல்)'),
      answer:'EURAQUILON', hints:[T('Lisez Actes 27.14.', 'அப்போஸ்தலர் 27:14-ஐ வாசியுங்கள்.'), T('Dix lettres : il commence par EUR et finit par LON.', 'பத்து எழுத்து: EUR-இல் தொடங்கி LON-இல் முடியும் (யூரோக்கிலிதோன்).')], ref:'Actes 27.14'},
    {type:'choice', icon:'⚓', title:T('Énigme 3 · Les écueils', 'புதிர் 3 · பாறைகள்'),
      text:T('La nuit, dans la crainte de heurter contre des écueils, combien d\'ancres les matelots jettent-ils de la poupe ?', 'இராத்திரியில் பாறைகளில் மோதுவோம் என்று பயந்து, கப்பலாட்கள் பின்னணியத்திலிருந்து எத்தனை நங்கூரங்களைப் போட்டார்கள்?'),
      opts:[T('4', '4'), T('1', '1'), T('2', '2'), T('7', '7')],
      hints:[T('Lisez Actes 27.29.', 'அப்போஸ்தலர் 27:29-ஐ வாசியுங்கள்.'), T('Autant que d\'évangiles.', 'சுவிசேஷங்களின் எண்ணிக்கை அளவு.')], ref:'Actes 27.29'},
    {type:'code', icon:'🍞', title:T('Énigme 4 · Le compte du bord', 'புதிர் 4 · கப்பலின் கணக்கு'),
      text:T('Paul prend du pain, rend grâces devant tous et se met à manger. Additionnez : le nombre de personnes à bord + le nombre de jours passés sans manger.', 'பவுல் அப்பத்தை எடுத்து, எல்லாருக்கும் முன்பாகத் தேவனை ஸ்தோத்திரித்து, புசிக்கத் தொடங்குகிறான். கூட்டுங்கள்: கப்பலிலிருந்த பேர் + சாப்பிடாமல் கழிந்த நாட்கள்.'),
      clues:[T('👥 « Nous étions, dans le navire, deux cent soixante-seize personnes en tout. »', '👥 «கப்பலில் நாங்கள் இருநூற்று எழுபத்தாறு பேர் இருந்தோம்.»'), T('📅 « C\'est aujourd\'hui le quatorzième jour que vous persistez à vous abstenir de manger. »', '📅 «நீங்கள் ஒன்றும் சாப்பிடாமல் பட்டினியாயிருக்கிறது இன்று பதினான்காம் நாள்.»')],
      answer:'290', hints:[T('Deux d\'entre vous ont une phrase d\'Actes 27 sur leur téléphone (versets 33 et 37).', 'உங்களில் இருவரின் போனில் அப்போஸ்தலர் 27-இன் வாக்கியம் உள்ளது (வசனங்கள் 33, 37).'), T('276 + 14.', '276 + 14.')], ref:'Actes 27.33, 27.37'},
    {type:'order', icon:'🏝️', title:T('Énigme 5 · Le journal de bord', 'புதிர் 5 · கப்பல் நாட்குறிப்பு'),
      text:T('Remettez les événements du voyage dans l\'ordre.', 'பிரயாணத்தின் நிகழ்வுகளை வரிசைப்படுத்துங்கள்.'),
      items:[T('🌬️ Le vent impétueux se déchaîne', '🌬️ கடும் காற்று மோதுகிறது'), T('👼 Paul annonce : « Aucun de vous ne périra »', '👼 பவுல்: «உங்களில் ஒருவனுக்கும் பிராணச்சேதம் வராது»'), T('🍞 Paul rompt le pain et tous mangent', '🍞 பவுல் அப்பத்தைப் பிட்கிறான்; எல்லாரும் புசிக்கிறார்கள்'), T('💥 Le navire échoue sur une langue de terre', '💥 கப்பல் தரைதட்டுகிறது'), T('🏊 Tous parviennent à terre sains et saufs', '🏊 எல்லாரும் தப்பிக் கரைசேருகிறார்கள்'), T('🐍 Une vipère s\'attache à la main de Paul', '🐍 ஒரு விரியன்பாம்பு பவுலின் கையைக் கவ்வுகிறது')],
      hints:[T('La vipère n\'apparaît qu\'une fois à terre, près du feu.', 'விரியன்பாம்பு கரையில், நெருப்பருகே மட்டுமே வருகிறது.'), T('Vent, annonce de Paul, pain, naufrage, tous à terre, vipère.', 'காற்று, பவுலின் அறிவிப்பு, அப்பம், கப்பற்சேதம், கரைசேருதல், விரியன்பாம்பு.')], ref:'Actes 27.14, 27.22, 27.35, 27.41, 27.44 ; 28.3'},
    {type:'choice', icon:'🤒', title:T('Énigme 6 · Sur l\'île de Malte', 'புதிர் 6 · மெலித்தா தீவில்'),
      text:T('Sur l\'île, Paul prie, impose les mains à un malade et le guérit. De qui ce malade était-il le père ?', 'தீவில் பவுல் ஜெபம்பண்ணி, ஒரு வியாதிக்காரன்மேல் கைகளை வைத்து அவனைக் குணமாக்குகிறான். அந்த வியாதிக்காரன் யாருடைய தகப்பன்?'),
      opts:[T('De Publius, le principal personnage de l\'île', 'தீவுக்கு முதலாளியான புபிலியுவின்'), T('Du centenier Julius', 'நூற்றுக்கு அதிபதி யூலியுவின்'), T('Du pilote du navire', 'கப்பலின் மாலுமியின்'), T('De Luc', 'லூக்காவின்')],
      hints:[T('Lisez Actes 28.7-8.', 'அப்போஸ்தலர் 28:7-8-ஐ வாசியுங்கள்.'), T('Cet homme avait reçu et logé Paul pendant trois jours.', 'அந்த மனுஷன் பவுலை மூன்று நாள் ஏற்றுக்கொண்டு உபசரித்தான்.')], ref:'Actes 28.7-8'}
  ],
  end:T('Tous sont parvenus à terre sains et saufs, comme Paul l\'avait annoncé. Trois mois plus tard, le voyage reprend, et Paul arrive à Rome, où il enseigne « en toute liberté et sans obstacle ». (Actes 28.31)', 'பவுல் சொன்னபடியே எல்லாரும் தப்பிக் கரைசேர்ந்தார்கள். மூன்று மாதத்துக்குப் பின் பிரயாணம் தொடருகிறது; பவுல் ரோமாபுரிக்கு வந்து, «மிகுந்த தைரியத்துடனே தடையில்லாமல்» உபதேசிக்கிறான். (அப்போஸ்தலர் 28:31)'),
  fail:T('Le navire se brise avant que tout soit prêt… Mais souvenez-vous de la promesse : « Prenez courage ! » Recommencez.', 'எல்லாம் ஆயத்தமாகுமுன் கப்பல் உடைகிறது… வாக்குத்தத்தத்தை நினையுங்கள்: «திடமனதாயிருங்கள்!» மறுபடியும் முயலுங்கள்.')});
})();

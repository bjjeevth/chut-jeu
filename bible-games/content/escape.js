/* =====================================================================
   ESCAPE GAME BIBLIQUE — scénario « Le rouleau perdu » (original).
   6 portes à ouvrir ensemble avant la fin du temps. Chaque porte : type
   choice (propositions, la PREMIÈRE est la bonne), code (nombre), word (mot à taper,
   lettres réparties secrètement entre les téléphones), order (remettre dans l'ordre :
   la liste est donnée dans le BON ordre, le jeu la mélange).
   ⚠️ Textes tamouls rédigés par l'assistant, NON VÉRIFIÉS.
   ===================================================================== */
window.BFG_ESCAPE = {
  title:{fr:'Le rouleau perdu', ta:'தொலைந்த சுருள்'},
  story:{fr:'Un vieux rouleau des Écritures a été caché dans une bibliothèque aux six portes. Chaque porte s\'ouvre avec la bonne réponse. Travaillez ensemble : parlez-vous, partagez ce que vous voyez sur vos téléphones !', ta:'ஒரு பழைய வேதச் சுருள் ஆறு கதவுகள் கொண்ட நூலகத்தில் மறைக்கப்பட்டுள்ளது. சரியான பதிலால் ஒவ்வொரு கதவும் திறக்கும். ஒன்றாக வேலை செய்யுங்கள்!'},
  doors:[
    {type:'choice', icon:'🧔', title:{fr:'Porte 1 · Le gardien', ta:'கதவு 1 · காவலன்'},
      text:{fr:'Le gardien dit : « J\'ai construit un bateau immense, j\'y ai fait entrer les animaux, puis j\'ai vu un arc-en-ciel. Qui suis-je ? »', ta:'காவலன்: «நான் பெரிய பேழையைக் கட்டினேன், மிருகங்களை உள்ளே கொண்டுபோனேன், பின்பு வானவில்லைக் கண்டேன். நான் யார்?»'},
      opts:[{fr:'Noé', ta:'நோவா'}, {fr:'Moïse', ta:'மோசே'}, {fr:'Abraham', ta:'ஆபிரகாம்'}, {fr:'Jonas', ta:'யோனா'}],
      hint:{fr:'Pensez au déluge (Genèse 6 à 9).', ta:'ஜலப்பிரளயத்தை நினையுங்கள் (ஆதியாகமம் 6-9).'}, ref:'Genèse 6 à 9'},
    {type:'code', icon:'🔢', title:{fr:'Porte 2 · Le cadenas à chiffres', ta:'கதவு 2 · எண் பூட்டு'},
      text:{fr:'Additionnez : le nombre de fils de Jacob + le nombre de jours où Dieu a travaillé pour créer le monde + le nombre de plaies d\'Égypte.', ta:'கூட்டுங்கள்: யாக்கோபின் மகன்களின் எண்ணிக்கை + உலகைப் படைக்க தேவன் வேலை செய்த நாட்கள் + எகிப்தின் வாதைகள்.'},
      answer:'28', hint:{fr:'12 fils + 6 jours + 10 plaies.', ta:'12 மகன்கள் + 6 நாட்கள் + 10 வாதைகள்.'}, ref:'Genèse 35.22 ; Genèse 1 ; Exode 7 à 12'},
    {type:'choice', icon:'📚', title:{fr:'Porte 3 · L\'étagère des livres', ta:'கதவு 3 · புஸ்தக அலமாரி'},
      text:{fr:'Sur l\'étagère, un seul livre raconte comment Moïse a fait sortir le peuple d\'Égypte. Lequel ?', ta:'மோசே ஜனங்களை எகிப்திலிருந்து வெளியே நடத்தியதைச் சொல்லும் புஸ்தகம் எது?'},
      opts:[{fr:'Exode', ta:'யாத்திராகமம்'}, {fr:'Genèse', ta:'ஆதியாகமம்'}, {fr:'Psaumes', ta:'சங்கீதம்'}, {fr:'Actes', ta:'அப்போஸ்தலர்'}],
      hint:{fr:'Son nom veut dire « sortie ».', ta:'அதன் பெயருக்கு «வெளியேறுதல்» என்று அர்த்தம்.'}, ref:'Exode 12 à 14'},
    {type:'word', icon:'✉️', title:{fr:'Porte 4 · Le message en morceaux', ta:'கதவு 4 · துண்டு செய்தி'},
      text:{fr:'Complétez le verset : « Frappez, et l\'on vous _______. » Les lettres du mot sont cachées sur vos téléphones : rassemblez-les !', ta:'வசனத்தை நிறைவு செய்யுங்கள்: «தட்டுங்கள், அப்பொழுது உங்களுக்குத் _______.» எழுத்துகள் உங்கள் போன்களில் உள்ளன (பிரெஞ்சு சொல்).'},
      answer:'OUVRIRA', hint:{fr:'Le mot commence par O et finit par A (Matthieu 7.7).', ta:'சொல் O-வில் தொடங்கி A-வில் முடியும் (மத்தேயு 7:7).'}, ref:'Matthieu 7.7'},
    {type:'choice', icon:'🧺', title:{fr:'Porte 5 · Le panier', ta:'கதவு 5 · கூடை'},
      text:{fr:'Un jeune garçon avait quelques pains d\'orge et deux poissons, et Jésus a nourri une grande foule. Combien de pains ?', ta:'ஒரு சிறுவனிடம் சில வாற்கோதுமை அப்பங்களும் இரண்டு மீன்களும் இருந்தன. எத்தனை அப்பங்கள்?'},
      opts:[{fr:'5', ta:'5'}, {fr:'2', ta:'2'}, {fr:'7', ta:'7'}, {fr:'12', ta:'12'}],
      hint:{fr:'Autant que les doigts d\'une main.', ta:'ஒரு கையின் விரல்களின் எண்ணிக்கை.'}, ref:'Jean 6.9'},
    {type:'order', icon:'⏳', title:{fr:'Porte 6 · La frise du temps', ta:'கதவு 6 · கால வரிசை'},
      text:{fr:'Dernière porte ! Remettez ces événements dans l\'ordre où la Bible les raconte.', ta:'கடைசிக் கதவு! இந்த நிகழ்வுகளை வேதாகமம் சொல்லும் வரிசையில் வையுங்கள்.'},
      items:[{fr:'🌍 La création', ta:'🌍 படைப்பு'}, {fr:'🚢 L\'arche de Noé', ta:'🚢 நோவாவின் பேழை'}, {fr:'⭐ Abraham quitte son pays', ta:'⭐ ஆபிரகாம் தன் தேசத்தை விட்டுப் புறப்படுதல்'}, {fr:'🌊 La mer Rouge', ta:'🌊 செங்கடல்'}, {fr:'🪨 David et Goliath', ta:'🪨 தாவீதும் கோலியாத்தும்'}, {fr:'👶 La naissance de Jésus', ta:'👶 இயேசுவின் பிறப்பு'}],
      hint:{fr:'La création est la 1re et Jésus le dernier ; Noé vient avant Abraham.', ta:'படைப்பு முதலில், இயேசு கடைசியில்; நோவா ஆபிரகாமுக்கு முன்.'}, ref:'Genèse ; Exode ; 1 Samuel ; Luc'}
  ]
};

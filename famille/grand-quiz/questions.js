/* Banque de questions du GRAND QUIZ (français + tamoul)
   ------------------------------------------------------------------
   Une question = un bloc de lignes, les blocs sont séparés par une ligne vide.
   1re ligne :  niveau | catégorie | type | question française | question tamoule | prononciation | image (emoji, type « image » seulement)
     niveau     : 1 Famille · 2 Challenge · 3 Expert · 4 Grande finale
     catégorie  : cfr culture française · cta culture tamoule · geo géographie · ani animaux · cui cuisine · sci sciences
                  cin cinéma et musique · his histoire · bib Bible et culture générale · log logique
     type       : qcm (4 choix) · vf (vrai ou faux) · image (image mystère + 4 choix) · piege (question piège + 4 choix)
   Lignes suivantes :
     =français | tamoul | prononciation   → la bonne réponse
     -français | tamoul | prononciation   → une mauvaise réponse (3 pour un QCM)
     >français | tamoul | prononciation   → explication affichée après la réponse (facultatif)
   Pour un vrai ou faux : une seule ligne  =Vrai  ou  =Faux .
   Les choix sont mélangés à l'affichage.
   TRADUCTIONS : le tamoul et la prononciation ont été rédigés par Claude et doivent être RELUS par une personne
   qui maîtrise le tamoul avant d'être considérés comme validés (voir famille/CONTENUS.md). */
window.QUIZ_TEXTE = `
1|geo|qcm|Quelle est la capitale de la France ?|பிரான்சின் தலைநகரம் எது?|Piraansin thalainagaram ethu?
=Paris|பாரிஸ்|Paaris
-Lyon|லியோன்|Liyon
-Marseille|மார்செய்|Maarsey
-Nice|நீஸ்|Nees

1|geo|qcm|Quelle est la capitale de l'Inde ?|இந்தியாவின் தலைநகரம் எது?|Indhiyaavin thalainagaram ethu?
=New Delhi|புது தில்லி|Puthu Thilli
-Mumbai|மும்பை|Mumbai
-Chennai|சென்னை|Chennai
-Calcutta|கொல்கத்தா|Kolkatthaa

1|geo|qcm|Sur quel continent se trouve l'Inde ?|இந்தியா எந்தக் கண்டத்தில் உள்ளது?|Indhiyaa endhak kandatthil ulladhu?
=L'Asie|ஆசியா|Aasiyaa
-L'Afrique|ஆப்பிரிக்கா|Aappirikkaa
-L'Europe|ஐரோப்பா|Airoppaa
-L'Amérique|அமெரிக்கா|Amerikkaa

1|geo|vf|La tour Eiffel se trouve à Paris.|ஈபிள் கோபுரம் பாரிஸில் உள்ளது.|Eepil kopuram Paarisil ulladhu.
=Vrai
>Elle a été construite pour l'Exposition universelle de 1889.|இது 1889 உலகக் கண்காட்சிக்காகக் கட்டப்பட்டது.|Idhu 1889 ulagak kankaatchikkaagak kattappattadhu.

1|geo|qcm|Quel fleuve traverse Paris ?|பாரிஸ் நகரின் வழியாக ஓடும் ஆறு எது?|Paaris nagarin vazhiyaaga odum aaru ethu?
=La Seine|செய்ன்|Seyn
-La Loire|லுவார்|Luvaar
-Le Rhône|ரோன்|Ron
-La Garonne|கரோன்|Karon

1|cta|qcm|De quelle couleur est la roue au centre du drapeau indien ?|இந்தியக் கொடியின் நடுவில் உள்ள சக்கரம் என்ன நிறம்?|Indhiyak kodiyin naduvil ulla chakkaram enna niram?
=Bleue|நீலம்|Neelam
-Verte|பச்சை|Pachchai
-Rouge|சிவப்பு|Sivappu
-Jaune|மஞ்சள்|Manjal

1|ani|qcm|Quel est le plus grand animal du monde ?|உலகின் மிகப் பெரிய விலங்கு எது?|Ulagin migap periya vilangu ethu?
=La baleine bleue|நீலத் திமிங்கலம்|Neelath thimingalam
-L'éléphant|யானை|Yaanai
-La girafe|ஒட்டகச்சிவிங்கி|Ottagachchivingi
-Le requin blanc|வெள்ளைச் சுறா|Vellaich churaa

1|ani|qcm|Combien de pattes a une araignée ?|சிலந்திக்கு எத்தனை கால்கள்?|Silandhikku etthanai kaalgal?
=8|எட்டு|Ettu
-6|ஆறு|Aaru
-4|நான்கு|Naangu
-10|பத்து|Patthu

1|ani|vf|Le dauphin est un poisson.|டால்பின் ஒரு மீன்.|Taalpin oru meen.
=Faux
>Le dauphin est un mammifère : il respire de l'air.|டால்பின் ஒரு பாலூட்டி; அது காற்றைச் சுவாசிக்கிறது.|Taalpin oru paalootti; adhu kaatraich chuvaasikkiradhu.

1|ani|qcm|Quel animal est surnommé « le roi de la jungle » ?|« காட்டின் ராஜா » என்று அழைக்கப்படும் விலங்கு எது?|« Kaattin raajaa » endru azhaikkappadum vilangu ethu?
=Le lion|சிங்கம்|Singam
-Le tigre|புலி|Puli
-L'éléphant|யானை|Yaanai
-Le singe|குரங்கு|Kurangu

1|ani|image|Quel animal se cache dans cette image ?|இந்தப் படத்தில் ஒளிந்திருக்கும் விலங்கு எது?|Indhap padatthil olindhirukkum vilangu ethu?|🦒
=La girafe|ஒட்டகச்சிவிங்கி|Ottagachchivingi
-Le zèbre|வரிக்குதிரை|Varikkudhirai
-Le chameau|ஒட்டகம்|Ottagam
-Le cheval|குதிரை|Kudhirai

1|ani|image|Quel animal se cache dans cette image ?|இந்தப் படத்தில் ஒளிந்திருக்கும் விலங்கு எது?|Indhap padatthil olindhirukkum vilangu ethu?|🐘
=L'éléphant|யானை|Yaanai
-Le rhinocéros|காண்டாமிருகம்|Kaandaamirugam
-L'hippopotame|நீர்யானை|Neeryaanai
-Le buffle|எருமை|Erumai

1|ani|qcm|Quel animal fait « cocorico » ?|« கொக்கரக்கோ » என்று கூவுவது எது?|« Kokkarakko » endru koovuvadhu ethu?
=Le coq|சேவல்|Seval
-Le canard|வாத்து|Vaatthu
-La vache|பசு|Pasu
-Le chat|பூனை|Poonai

1|ani|qcm|Combien de pattes a un insecte ?|ஒரு பூச்சிக்கு எத்தனை கால்கள்?|Oru poochchikku etthanai kaalgal?
=6|ஆறு|Aaru
-8|எட்டு|Ettu
-4|நான்கு|Naangu
-2|இரண்டு|Irandu

1|cui|qcm|Quel fruit est jaune et courbé ?|மஞ்சளாகவும் வளைந்தும் இருக்கும் பழம் எது?|Manjalaagavum valaindhum irukkum pazham ethu?
=La banane|வாழைப்பழம்|Vaazhaippazham
-La pomme|ஆப்பிள்|Aappil
-La fraise|ஸ்ட்ராபெரி|Straaberi
-Le raisin|திராட்சை|Thiraatchai

1|cui|qcm|Avec quoi fait-on les frites ?|பிரெஞ்சு ஃப்ரைஸ் எதில் செய்யப்படுகிறது?|Frenchu fraiz ethil seyyappadugiradhu?
=Des pommes de terre|உருளைக்கிழங்கு|Urulaikkizhangu
-Du riz|அரிசி|Arisi
-Des carottes|கேரட்|Keerat
-Des pommes|ஆப்பிள்|Aappil

1|cui|qcm|Avec quels ingrédients prépare-t-on la pâte à dosa ?|தோசை மாவு எதனால் செய்யப்படுகிறது?|Thosai maavu edhanaal seyyappadugiradhu?
=Du riz et des lentilles noires|அரிசியும் உளுந்தும்|Arisiyum ulundhum
-Du blé|கோதுமை|Kodhumai
-Du maïs|சோளம்|Solam
-Des pommes de terre|உருளைக்கிழங்கு|Urulaikkizhangu

1|cui|vf|Le chocolat est fait avec des fèves de cacao.|சாக்லேட் கொக்கோ விதைகளால் செய்யப்படுகிறது.|Chaaklet kokko vidhaigalaal seyyappadugiradhu.
=Vrai

1|cui|qcm|Quel pain français est long et fin ?|நீளமாகவும் மெல்லியதாகவும் இருக்கும் பிரெஞ்சு ரொட்டி எது?|Neelamaagavum melliyadhaagavum irukkum Frenchu rotti ethu?
=La baguette|பகெட்|Baget
-Le croissant|குரோசான்|Kurosaan
-La brioche|பிரியோஷ்|Briyosh
-Le pain de mie|சதுர ரொட்டி|Sadhura rotti

1|cui|image|Quel fruit se cache dans cette image ?|இந்தப் படத்தில் ஒளிந்திருக்கும் பழம் எது?|Indhap padatthil olindhirukkum pazham ethu?|🍍
=L'ananas|அன்னாசி|Annaasi
-La mangue|மாம்பழம்|Maambazham
-La noix de coco|தேங்காய்|Thengaai
-La papaye|பப்பாளி|Pappaali

1|sci|qcm|Sur quelle planète vivons-nous ?|நாம் வாழும் கோள் எது?|Naam vaazhum kol ethu?
=La Terre|பூமி|Boomi
-Mars|செவ்வாய்|Sevvaai
-Vénus|வெள்ளி|Velli
-Jupiter|வியாழன்|Viyaazhan

1|sci|qcm|À quelle température l'eau bout-elle ?|தண்ணீர் எத்தனை டிகிரியில் கொதிக்கும்?|Thanneer etthanai digiriyil kodhikkum?
=100 °C|100 °C|
-50 °C|50 °C|
-0 °C|0 °C|
-200 °C|200 °C|
>À 0 °C, l'eau gèle ; à 100 °C, elle bout.|0 °C-இல் நீர் உறையும்; 100 °C-இல் கொதிக்கும்.|0 °C-il neer uraiyum; 100 °C-il kodhikkum.

1|sci|vf|Le Soleil est une étoile.|சூரியன் ஒரு நட்சத்திரம்.|Sooriyan oru natchatthiram.
=Vrai

1|sci|qcm|Combien y a-t-il de jours dans une semaine ?|ஒரு வாரத்தில் எத்தனை நாட்கள்?|Oru vaaratthil etthanai naatkal?
=7|ஏழு|Ezhu
-5|ஐந்து|Aindhu
-6|ஆறு|Aaru
-10|பத்து|Patthu

1|sci|qcm|Quel organe fait circuler le sang dans le corps ?|இரத்தத்தை உடல் முழுவதும் செலுத்தும் உறுப்பு எது?|Iratthatthai udal muzhuvadhum seluttum uruppu ethu?
=Le cœur|இதயம்|Idhayam
-Les poumons|நுரையீரல்|Nuraiyeeral
-Le foie|கல்லீரல்|Kalleeral
-L'estomac|வயிறு|Vayiru

1|sci|image|Qu'est-ce qui se cache dans cette image ?|இந்தப் படத்தில் ஒளிந்திருப்பது என்ன?|Indhap padatthil olindhiruppadhu enna?|🌈
=Un arc-en-ciel|வானவில்|Vaanavil
-Un éclair|மின்னல்|Minnal
-Un nuage|மேகம்|Megam
-Un coucher de soleil|சூரிய அஸ்தமனம்|Sooriya asthamanam

1|cin|qcm|Dans « Le Roi Lion », comment s'appelle le jeune lion ?|« தி லயன் கிங் » படத்தில் சிங்கக் குட்டியின் பெயர் என்ன?|« The Lion King » padatthil singak kuttiyin peyar enna?
=Simba|சிம்பா|Simbaa
-Nala|நாலா|Naalaa
-Mufasa|முஃபாசா|Mufaasaa
-Scar|ஸ்கார்|Skaar

1|cin|qcm|Quel personnage voit son nez s'allonger quand il ment ?|பொய் சொல்லும்போது மூக்கு நீளும் கதாபாத்திரம் யார்?|Poi sollumbodhu mookku neelum kadhaapaatthiram yaar?
=Pinocchio|பினோக்கியோ|Pinokkiyo
-Peter Pan|பீட்டர் பான்|Peettar Paan
-Aladdin|அலாதீன்|Alaadheen
-Tintin|டின்டின்|Tintin

1|cin|qcm|Combien de nains accompagnent Blanche-Neige ?|ஸ்னோ ஒயிட்டுடன் எத்தனை குள்ளர்கள் இருக்கிறார்கள்?|Sno Oyittudan etthanai kullargal irukkiraargal?
=7|ஏழு|Ezhu
-5|ஐந்து|Aindhu
-3|மூன்று|Moondru
-10|பத்து|Patthu

1|cin|qcm|Quel instrument a des touches noires et blanches ?|கருப்பு வெள்ளை விசைகள் கொண்ட இசைக்கருவி எது?|Karuppu vellai visaigal konda isaikkaruvi ethu?
=Le piano|பியானோ|Piyaano
-La guitare|கிட்டார்|Kittaar
-Le violon|வயலின்|Vayalin
-La flûte|புல்லாங்குழல்|Pullaangkuzhal

1|cin|qcm|Quel super-héros est surnommé « l'homme-araignée » ?|« சிலந்தி மனிதன் » என்று அழைக்கப்படும் சூப்பர் ஹீரோ யார்?|« Silandhi manidhan » endru azhaikkappadum super hero yaar?
=Spider-Man|ஸ்பைடர்-மேன்|Spaidar-Men
-Batman|பேட்மேன்|Betmen
-Superman|சூப்பர்மேன்|Supparmen
-Iron Man|அயர்ன் மேன்|Ayarn Men

1|cin|image|Quel instrument se cache dans cette image ?|இந்தப் படத்தில் ஒளிந்திருக்கும் இசைக்கருவி எது?|Indhap padatthil olindhirukkum isaikkaruvi ethu?|🎻
=Le violon|வயலின்|Vayalin
-La guitare|கிட்டார்|Kittaar
-La harpe|யாழ்|Yaazh
-La trompette|டிரம்பெட்|Trampet

1|his|qcm|Quels monuments égyptiens ont une forme de triangle ?|எகிப்தில் உள்ள முக்கோண வடிவக் கட்டடங்கள் எவை?|Egipthil ulla mukkona vadivak kattadangal evai?
=Les pyramides|பிரமிடுகள்|Piramidugal
-Le Sphinx|ஸ்பிங்க்ஸ்|Spinks
-Le Colisée|கொலோசியம்|Kolosiyam
-La tour de Pise|பைசா கோபுரம்|Paisaa kopuram

1|his|vf|Les dinosaures et les humains ont vécu à la même époque.|டைனோசர்களும் மனிதர்களும் ஒரே காலத்தில் வாழ்ந்தனர்.|Dainosargalum manidhargalum ore kaalatthil vaazhndhanar.
=Faux
>Les dinosaures ont disparu des millions d'années avant l'apparition des humains.|மனிதர்கள் தோன்றுவதற்குப் பல கோடி ஆண்டுகளுக்கு முன்பே டைனோசர்கள் அழிந்துவிட்டன.|Manidhargal thondruvadharkup pala kodi aandugalukku munbe dainosargal azhindhuvittana.

1|his|image|Quel monument se cache dans cette image ?|இந்தப் படத்தில் ஒளிந்திருக்கும் நினைவுச் சின்னம் எது?|Indhap padatthil olindhirukkum ninaivuch chinnam ethu?|🗽
=La statue de la Liberté|சுதந்திர தேவி சிலை|Sudhandhira Dhevi silai
-La tour Eiffel|ஈபிள் கோபுரம்|Eepil kopuram
-Big Ben|பிக் பென்|Big Ben
-Le Colisée|கொலோசியம்|Kolosiyam
>Elle a été offerte par la France aux États-Unis en 1886.|இதை 1886-இல் பிரான்ஸ் அமெரிக்காவுக்குப் பரிசாக அளித்தது.|Idhai 1886-il Piraans Amerikkaavukkup parisaaga alitthadhu.

1|cta|qcm|Quelle fête tamoule célèbre la récolte avec un plat de riz sucré ?|இனிப்புப் பொங்கலுடன் அறுவடையைக் கொண்டாடும் தமிழர் திருநாள் எது?|Inippup pongaludan aruvadaiyaik kondaadum Thamizhar thirunaal ethu?
=Pongal|பொங்கல்|Pongal
-Diwali|தீபாவளி|Theepaavali
-Holi|ஹோலி|Holi
-Onam|ஓணம்|Onam

1|cta|qcm|Quelle est la capitale du Tamil Nadu ?|தமிழ்நாட்டின் தலைநகரம் எது?|Thamizhnaattin thalainagaram ethu?
=Chennai|சென்னை|Chennai
-Madurai|மதுரை|Madhurai
-Coimbatore|கோயம்புத்தூர்|Koyamputthoor
-Trichy|திருச்சி|Thiruchchi

1|cta|qcm|Comment dit-on « bonjour » en tamoul ?|தமிழில் « bonjour » என்பதை எப்படிச் சொல்வோம்?|Thamizhil « bonjour » enbadhai eppadich cholvom?
=Vanakkam|வணக்கம்|Vanakkam
-Nandri|நன்றி|Nandri
-Poyittu varen|போயிட்டு வரேன்|Poyittu varen
-Sari|சரி|Sari

1|cta|qcm|Comment dit-on « merci » en tamoul ?|தமிழில் « merci » என்பதை எப்படிச் சொல்வோம்?|Thamizhil « merci » enbadhai eppadich cholvom?
=Nandri|நன்றி|Nandri
-Vanakkam|வணக்கம்|Vanakkam
-Vaanga|வாங்க|Vaanga
-Saappidu|சாப்பிடு|Saappidu

1|cta|vf|Le tamoul s'écrit avec le même alphabet que le français.|தமிழ் பிரெஞ்சு மொழியின் அதே எழுத்துகளில் எழுதப்படுகிறது.|Thamizh Frenchu mozhiyin adhe ezhutthugalil ezhudhappadugiradhu.
=Faux
>Le tamoul a son propre alphabet.|தமிழுக்குத் தனி எழுத்து முறை உள்ளது.|Thamizhukkuth thani ezhutthu murai ulladhu.

1|cta|image|Quel fruit, très aimé en Inde, se cache dans cette image ?|இந்தியாவில் மிகவும் விரும்பப்படும் எந்தப் பழம் இந்தப் படத்தில் உள்ளது?|Indhiyaavil migavum virumbappadum endhap pazham indhap padatthil ulladhu?|🥭
=La mangue|மாம்பழம்|Maambazham
-La papaye|பப்பாளி|Pappaali
-La pêche|பீச் பழம்|Peech pazham
-L'abricot|சர்க்கரை பாதாமி|Sarkkarai paadhaami

1|bib|qcm|Qui a construit l'arche pour sauver les animaux du déluge ?|பெருவெள்ளத்திலிருந்து விலங்குகளைக் காப்பாற்றப் பேழையைக் கட்டியவர் யார்?|Peruvellatthilirundhu vilangugalaik kaappaatrap pezhaiyaik kattiyavar yaar?
=Noé|நோவா|Novaa
-Moïse|மோசே|Mose
-Abraham|ஆபிரகாம்|Aabiragaam
-David|தாவீது|Thaaveedhu

1|bib|qcm|Quel jeune berger a vaincu le géant Goliath ?|கோலியாத் என்ற இராட்சதனை வென்ற இளம் மேய்ப்பன் யார்?|Koliyaath endra iraatchadhanai vendra ilam meyppan yaar?
=David|தாவீது|Thaaveedhu
-Samuel|சாமுவேல்|Saamuvel
-Joseph|யோசேப்பு|Yoseppu
-Daniel|தானியேல்|Thaaniyel

1|bib|vf|Jésus est né à Bethléem.|இயேசு பெத்லகேமில் பிறந்தார்.|Yesu Bethlagemil pirandhaar.
=Vrai

1|log|qcm|Quel nombre vient ensuite : 2, 4, 6, 8, … ?|அடுத்த எண் எது: 2, 4, 6, 8, …?|Adutha en ethu: 2, 4, 6, 8, …?
=10|10|
-9|9|
-12|12|
-16|16|

1|log|qcm|Combien de faces a un dé à jouer ?|ஒரு பகடைக்கு எத்தனை பக்கங்கள்?|Oru pagadaikku etthanai pakkangal?
=6|ஆறு|Aaru
-4|நான்கு|Naangu
-8|எட்டு|Ettu
-12|பன்னிரண்டு|Pannirandu

1|log|qcm|Quel mot est l'intrus : pomme, banane, carotte, cerise ?|மற்றவற்றோடு பொருந்தாதது எது: ஆப்பிள், வாழைப்பழம், கேரட், செர்ரி?|Matravatrodu porundhaadhadhu ethu: aappil, vaazhaippazham, keerat, cherri?
=La carotte|கேரட்|Keerat
-La pomme|ஆப்பிள்|Aappil
-La banane|வாழைப்பழம்|Vaazhaippazham
-La cerise|செர்ரி|Cherri
>La carotte est un légume, les autres sont des fruits.|கேரட் ஒரு காய்கறி; மற்றவை பழங்கள்.|Keerat oru kaaykari; matravai pazhangal.

1|log|piege|Combien de mois ont 28 jours ?|எத்தனை மாதங்களில் 28 நாட்கள் உள்ளன?|Etthanai maadhangalil 28 naatkal ullana?
=Tous les 12|எல்லா 12 மாதங்களும்|Ellaa 12 maadhangalum
-Un seul (février)|ஒன்று (பிப்ரவரி)|Ondru (Pibravari)
-Deux|இரண்டு|Irandu
-Aucun|எதுவும் இல்லை|Edhuvum illai
>Tous les mois ont au moins 28 jours !|எல்லா மாதங்களிலும் குறைந்தது 28 நாட்கள் உள்ளன!|Ellaa maadhangalilum kuraindhadhu 28 naatkal ullana!

1|log|piege|Qu'est-ce qui est le plus lourd : un kilo de plumes ou un kilo de plomb ?|ஒரு கிலோ இறகா, ஒரு கிலோ ஈயமா — எது அதிக எடை?|Oru kilo iragaa, oru kilo eeyamaa — edhu adhiga edai?
=Les deux pèsent pareil|இரண்டும் ஒரே எடை|Irandum ore edai
-Le plomb|ஈயம்|Eeyam
-Les plumes|இறகு|Iragu
-Ça dépend|சொல்ல முடியாது|Solla mudiyaadhu

1|log|piege|De quelle couleur était le cheval blanc d'Henri IV ?|நான்காம் ஹென்றி மன்னரின் வெள்ளைக் குதிரை என்ன நிறம்?|Naangaam Henri mannarin vellaik kudhirai enna niram?
=Blanc|வெள்ளை|Vellai
-Noir|கருப்பு|Karuppu
-Gris|சாம்பல்|Saambal
-Marron|பழுப்பு|Pazhuppu

1|log|piege|Combien de pattes ont, ensemble, 2 canards et 1 chien ?|2 வாத்துகளுக்கும் 1 நாய்க்கும் சேர்த்து எத்தனை கால்கள்?|2 vaatthugalukkum 1 naaykkum seratthu etthanai kaalgal?
=8|எட்டு|Ettu
-6|ஆறு|Aaru
-10|பத்து|Patthu
-12|பன்னிரண்டு|Pannirandu
>2 × 2 pattes + 4 pattes = 8.|2 × 2 கால்கள் + 4 கால்கள் = 8.|2 × 2 kaalgal + 4 kaalgal = 8.

1|log|piege|Un fermier a 15 moutons. Tous s'enfuient sauf 8. Combien lui en reste-t-il ?|ஒரு விவசாயியிடம் 15 ஆடுகள் இருந்தன. 8 தவிர மற்றவை எல்லாம் ஓடிவிட்டன. எத்தனை ஆடுகள் மீதி?|Oru vivasaayiyidam 15 aadugal irundhana. 8 thavira matravai ellaam odivittana. Etthanai aadugal meedhi?
=8|எட்டு|Ettu
-7|ஏழு|Ezhu
-15|பதினைந்து|Padhinaindhu
-0|பூஜ்ஜியம்|Poojjiyam

1|cfr|qcm|Quel animal est le symbole de la France ?|பிரான்சின் சின்னமான விலங்கு எது?|Piraansin chinnamaana vilangu ethu?
=Le coq|சேவல்|Seval
-L'aigle|கழுகு|Kazhugu
-Le lion|சிங்கம்|Singam
-L'ours|கரடி|Karadi

1|cfr|qcm|Quelles sont les couleurs du drapeau français ?|பிரெஞ்சுக் கொடியின் நிறங்கள் எவை?|Frenchuk kodiyin nirangal evai?
=Bleu, blanc, rouge|நீலம், வெள்ளை, சிவப்பு|Neelam, vellai, sivappu
-Vert, blanc, rouge|பச்சை, வெள்ளை, சிவப்பு|Pachchai, vellai, sivappu
-Bleu, jaune, rouge|நீலம், மஞ்சள், சிவப்பு|Neelam, manjal, sivappu
-Noir, rouge, or|கருப்பு, சிவப்பு, தங்கம்|Karuppu, sivappu, thangam

1|cfr|vf|Le 14 juillet est la fête nationale française.|ஜூலை 14 பிரான்சின் தேசிய தினம்.|Joolai 14 Piraansin dhesiya dhinam.
=Vrai

1|cfr|qcm|Quel gâteau mange-t-on en janvier pour l'Épiphanie ?|பிரான்சில் ஜனவரியில் « அரசர்களின் திருநாளில் » உண்ணும் கேக் எது?|Piraansil Janavariyil « arasargalin thirunaalil » unnum kek ethu?
=La galette des rois|கலெத் தே ருவா (அரசர்களின் கேக்)|Galet dhe ruvaa (arasargalin kek)
-La bûche|பூஷ் (கிறிஸ்துமஸ் கேக்)|Boosh (Kirisdhumas kek)
-Le fraisier|ஸ்ட்ராபெரி கேக்|Straaberi kek
-Le macaron|மக்கரோன்|Makkaron

1|cfr|image|Quelle viennoiserie se cache dans cette image ?|இந்தப் படத்தில் ஒளிந்திருக்கும் பிரெஞ்சு ரொட்டி எது?|Indhap padatthil olindhirukkum Frenchu rotti ethu?|🥐
=Le croissant|குரோசான்|Kurosaan
-La brioche|பிரியோஷ்|Briyosh
-Le pain au chocolat|சாக்லேட் ரொட்டி|Chaaklet rotti
-La baguette|பகெட்|Baget

1|ani|image|Quel animal se cache dans cette image ?|இந்தப் படத்தில் ஒளிந்திருக்கும் விலங்கு எது?|Indhap padatthil olindhirukkum vilangu ethu?|🐢
=La tortue|ஆமை|Aamai
-L'escargot|நத்தை|Naththai
-La grenouille|தவளை|Thavalai
-Le crocodile|முதலை|Mudhalai

2|geo|qcm|Quel est le plus long fleuve de France ?|பிரான்சின் மிக நீளமான ஆறு எது?|Piraansin miga neelamaana aaru ethu?
=La Loire|லுவார்|Luvaar
-La Seine|செய்ன்|Seyn
-Le Rhône|ரோன்|Ron
-La Garonne|கரோன்|Karon

2|geo|qcm|Quel est le plus grand océan du monde ?|உலகின் மிகப் பெரிய பெருங்கடல் எது?|Ulagin migap periya perungkadal ethu?
=L'océan Pacifique|பசிபிக் பெருங்கடல்|Pasifik perungkadal
-L'océan Atlantique|அட்லாண்டிக் பெருங்கடல்|Atlaantik perungkadal
-L'océan Indien|இந்தியப் பெருங்கடல்|Indhiyap perungkadal
-L'océan Arctique|ஆர்க்டிக் பெருங்கடல்|Aarktik perungkadal

2|geo|qcm|Quelle est la plus haute montagne du monde ?|உலகின் மிக உயரமான மலை எது?|Ulagin miga uyaramaana malai ethu?
=L'Everest|எவரெஸ்ட்|Evarest
-Le mont Blanc|மோன் ப்ளான்|Mon Blaan
-Le Kilimandjaro|கிளிமஞ்சாரோ|Kilimanjaaro
-Le K2|கே2|Ke-2

2|geo|qcm|Quel pays a la forme d'une botte ?|பூட்ஸ் காலணி வடிவில் உள்ள நாடு எது?|Boots kaalani vadivil ulla naadu ethu?
=L'Italie|இத்தாலி|Itthaali
-L'Espagne|ஸ்பெயின்|Spein
-La Grèce|கிரீஸ்|Krees
-Le Portugal|போர்ச்சுகல்|Porchugal

2|geo|vf|Le Sahara est le plus grand désert chaud du monde.|சஹாரா உலகின் மிகப் பெரிய வெப்பப் பாலைவனம்.|Sahaaraa ulagin migap periya veppap paalaivanam.
=Vrai

2|geo|qcm|Quel bras de mer sépare l'Inde du Sri Lanka ?|இந்தியாவையும் இலங்கையையும் பிரிக்கும் கடல் பகுதி எது?|Indhiyaavaiyum Ilangaiyaiyum pirikkum kadal pagudhi ethu?
=Le détroit de Palk|பாக் நீரிணை|Paak neerinai
-La mer Rouge|செங்கடல்|Sengadal
-La Méditerranée|மத்தியதரைக் கடல்|Matthiyatharaik kadal
-La mer Noire|கருங்கடல்|Karungadal

2|geo|qcm|Quelle est la capitale du Japon ?|ஜப்பானின் தலைநகரம் எது?|Jappaanin thalainagaram ethu?
=Tokyo|டோக்கியோ|Tokkiyo
-Pékin|பெய்ஜிங்|Beijing
-Séoul|சியோல்|Siyol
-Osaka|ஒசாகா|Osaakaa

2|cta|qcm|Dans quel pays se trouve la ville de Jaffna ?|யாழ்ப்பாணம் எந்த நாட்டில் உள்ளது?|Yaazhppaanam endha naattil ulladhu?
=Le Sri Lanka|இலங்கை|Ilangai
-L'Inde|இந்தியா|Indhiyaa
-La Malaisie|மலேசியா|Malesiyaa
-Singapour|சிங்கப்பூர்|Singappoor

2|ani|qcm|Quel est l'animal national de l'Inde ?|இந்தியாவின் தேசிய விலங்கு எது?|Indhiyaavin dhesiya vilangu ethu?
=Le tigre|புலி|Puli
-Le lion|சிங்கம்|Singam
-L'éléphant|யானை|Yaanai
-Le paon|மயில்|Mayil

2|ani|qcm|Quel est l'oiseau national de l'Inde ?|இந்தியாவின் தேசியப் பறவை எது?|Indhiyaavin dhesiyap paravai ethu?
=Le paon|மயில்|Mayil
-Le perroquet|கிளி|Kili
-L'aigle|கழுகு|Kazhugu
-Le flamant rose|பூநாரை|Poonaarai

2|ani|qcm|Quel animal est le plus rapide sur terre ?|நிலத்தில் மிக வேகமாக ஓடும் விலங்கு எது?|Nilatthil miga vegamaaga odum vilangu ethu?
=Le guépard|சிவிங்கிப்புலி (சீட்டா)|Sivingippuli (Cheetah)
-Le lion|சிங்கம்|Singam
-Le cheval|குதிரை|Kudhirai
-L'antilope|மான்|Maan

2|ani|vf|La chauve-souris est un oiseau.|வௌவால் ஒரு பறவை.|Vauvaal oru paravai.
=Faux
>C'est un mammifère qui vole.|அது பறக்கும் ஒரு பாலூட்டி.|Adhu parakkum oru paalootti.

2|ani|qcm|Quel animal peut dormir debout ?|நின்றுகொண்டே தூங்கக்கூடிய விலங்கு எது?|Nindrukonde thoongakkoodiya vilangu ethu?
=Le cheval|குதிரை|Kudhirai
-Le chien|நாய்|Naai
-Le chat|பூனை|Poonai
-Le lapin|முயல்|Muyal

2|ani|image|Quel oiseau se cache dans cette image ?|இந்தப் படத்தில் ஒளிந்திருக்கும் பறவை எது?|Indhap padatthil olindhirukkum paravai ethu?|🦜
=Le perroquet|கிளி|Kili
-Le toucan|டூக்கான்|Tookkaan
-Le paon|மயில்|Mayil
-Le pigeon|புறா|Puraa

2|ani|image|Quel animal se cache dans cette image ?|இந்தப் படத்தில் ஒளிந்திருக்கும் விலங்கு எது?|Indhap padatthil olindhirukkum vilangu ethu?|🐙
=La pieuvre|ஆக்டோபஸ்|Aaktopas
-Le calamar|கணவாய்|Kanavaai
-La méduse|ஜெல்லிமீன்|Jellimeen
-Le crabe|நண்டு|Nandu

2|cui|qcm|De quel pays vient la pizza ?|பீட்சா எந்த நாட்டிலிருந்து வந்தது?|Peetsaa endha naattilirundhu vandhadhu?
=L'Italie|இத்தாலி|Itthaali
-La France|பிரான்ஸ்|Piraans
-La Grèce|கிரீஸ்|Krees
-Les États-Unis|அமெரிக்கா|Amerikkaa

2|cui|qcm|Quelle épice donne sa couleur jaune au curry ?|கறிக்கு மஞ்சள் நிறம் தரும் மசாலா எது?|Karikku manjal niram tharum masaalaa ethu?
=Le curcuma|மஞ்சள்|Manjal
-Le piment|மிளகாய்|Milagaai
-Le poivre|மிளகு|Milagu
-La cannelle|இலவங்கப்பட்டை|Ilavangappattai

2|cui|qcm|Quel fromage rond et blanc vient de Normandie ?|நார்மாண்டியில் இருந்து வரும் வட்டமான வெள்ளைப் பாலாடைக்கட்டி எது?|Naarmaandiyil irundhu varum vattamaana vellaip paalaadaikkatti ethu?
=Le camembert|கமாம்பெர்|Kamaamber
-Le roquefort|ரொக்போர்|Rokfor
-Le comté|கொம்தே|Komthe
-Le gruyère|க்ருயேர்|Kruyer

2|cui|vf|Le riz pousse dans des champs inondés appelés rizières.|நெல் தண்ணீர் நிறைந்த வயல்களில் வளர்கிறது.|Nel thanneer niraindha vayalgalil valargiradhu.
=Vrai

2|cui|qcm|Quel fruit est surnommé « le roi des fruits » en Inde ?|இந்தியாவில் « பழங்களின் அரசன் » என்று அழைக்கப்படும் பழம் எது?|Indhiyaavil « pazhangalin arasan » endru azhaikkappadum pazham ethu?
=La mangue|மாம்பழம்|Maambazham
-La banane|வாழைப்பழம்|Vaazhaippazham
-La goyave|கொய்யா|Koyyaa
-Le fruit du jacquier|பலாப்பழம்|Palaappazham

2|cui|qcm|Quel ingrédient fait gonfler la pâte à pain ?|ரொட்டி மாவை உப்ப வைப்பது எது?|Rotti maavai uppa vaippadhu ethu?
=La levure|ஈஸ்ட்|Eest
-Le sel|உப்பு|Uppu
-Le sucre|சர்க்கரை|Sarkkarai
-L'huile|எண்ணெய்|Ennai

2|cui|image|Qu'est-ce qui se cache dans cette image ?|இந்தப் படத்தில் ஒளிந்திருப்பது என்ன?|Indhap padatthil olindhiruppadhu enna?|🥥
=Une noix de coco|தேங்காய்|Thengaai
-Un œuf|முட்டை|Muttai
-Un melon|முலாம்பழம்|Mulaampazham
-Un ananas|அன்னாசி|Annaasi

2|sci|qcm|Quelle planète est la plus proche du Soleil ?|சூரியனுக்கு மிக அருகில் உள்ள கோள் எது?|Sooriyanukku miga arugil ulla kol ethu?
=Mercure|புதன்|Pudhan
-Vénus|வெள்ளி|Velli
-Mars|செவ்வாய்|Sevvaai
-La Terre|பூமி|Boomi

2|sci|qcm|Quel gaz les plantes rejettent-elles le jour ?|பகலில் தாவரங்கள் வெளியிடும் வாயு எது?|Pagalil thaavarangal veliyidum vaayu ethu?
=L'oxygène|ஆக்சிஜன்|Aaksijan
-Le dioxyde de carbone|கார்பன் டை ஆக்சைடு|Kaarban dai aaksaidu
-L'azote|நைட்ரஜன்|Naitrajan
-L'hélium|ஹீலியம்|Heeliyam

2|sci|vf|Le son voyage plus vite que la lumière.|ஒலி ஒளியை விட வேகமாகப் பயணிக்கும்.|Oli oliyai vida vegamaagap payanikkum.
=Faux
>C'est pour cela qu'on voit l'éclair avant d'entendre le tonnerre.|அதனால்தான் இடியின் சத்தத்திற்கு முன் மின்னலைப் பார்க்கிறோம்.|Adhanaal-dhaan idiyin satthatthirku mun minnalaip paarkkirom.

2|sci|qcm|Quelle est la formule chimique de l'eau ?|நீரின் வேதியியல் சூத்திரம் என்ன?|Neerin vedhiyiyal sootthiram enna?
=H₂O|H₂O|
-CO₂|CO₂|
-O₂|O₂|
-NaCl|NaCl|

2|sci|qcm|Quelle est la plus grande planète du système solaire ?|சூரியக் குடும்பத்தின் மிகப் பெரிய கோள் எது?|Sooriyak kudumbatthin migap periya kol ethu?
=Jupiter|வியாழன்|Viyaazhan
-Saturne|சனி|Sani
-Neptune|நெப்டியூன்|Neptiyoon
-La Terre|பூமி|Boomi

2|sci|image|Quel objet se cache dans cette image ?|இந்தப் படத்தில் ஒளிந்திருக்கும் பொருள் எது?|Indhap padatthil olindhirukkum porul ethu?|🧲
=Un aimant|காந்தம்|Kaandham
-Un fer à cheval|லாடம்|Laadam
-Une pince|இடுக்கி|Idukki
-Un crochet|கொக்கி|Kokki

2|cin|qcm|Quel compositeur tamoul a gagné deux Oscars en 2009 ?|2009-இல் இரண்டு ஆஸ்கர் விருதுகளை வென்ற தமிழ் இசையமைப்பாளர் யார்?|2009-il irandu Aaskar virudhugalai vendra Thamizh isaiyamaippaalar yaar?
=A. R. Rahman|ஏ. ஆர். ரஹ்மான்|E. R. Rahmaan
-Ilaiyaraaja|இளையராஜா|Ilaiyaraajaa
-Anirudh|அனிருத்|Anirudh
-Harris Jayaraj|ஹாரிஸ் ஜெயராஜ்|Haaris Jeyaraaj

2|cin|qcm|Dans quel film d'animation la reine Elsa a-t-elle des pouvoirs de glace ?|எல்சா என்ற பனி அரசி வரும் அனிமேஷன் படம் எது?|Elsaa endra pani arasi varum animeshan padam ethu?
=La Reine des neiges|ஃப்ரோஸன்|Frozen
-Raiponce|ராபன்செல்|Raapansel
-Vaiana|மோவானா|Movaanaa
-Cendrillon|சிண்ட்ரெல்லா|Sindrellaa

2|cin|qcm|Quel instrument à cordes est typique de la musique classique du sud de l'Inde ?|தென்னிந்திய கர்நாடக இசையில் புகழ்பெற்ற நரம்பிசைக் கருவி எது?|Thennindhiya Karnaataga isaiyil pugazhpetra narambisaik karuvi ethu?
=La veena|வீணை|Veenai
-La guitare|கிட்டார்|Kittaar
-Le piano|பியானோ|Piyaano
-L'accordéon|அக்கார்டியன்|Akkaardiyan

2|cin|qcm|Qui chante « La Vie en rose » ?|« La Vie en rose » பாடலைப் பாடியவர் யார்?|« La Vie en rose » paadalaip paadiyavar yaar?
=Édith Piaf|எடித் பியாஃப்|Editth Piyaaf
-Céline Dion|செலின் டியான்|Selin Diyaan
-Dalida|டலிடா|Dalidaa
-Indila|இண்டிலா|Indilaa

2|cin|vf|Le film « Titanic » raconte le naufrage d'un vrai paquebot.|« டைட்டானிக் » படம் உண்மையில் மூழ்கிய ஒரு கப்பலின் கதை.|« Titanic » padam unmaiyil moozhgiya oru kappalin kadhai.
=Vrai
>Le Titanic a coulé en 1912.|டைட்டானிக் கப்பல் 1912-இல் மூழ்கியது.|Titanic kappal 1912-il moozhgiyadhu.

2|cin|qcm|Combien de cordes a une guitare classique ?|ஒரு சாதாரண கிட்டாருக்கு எத்தனை நரம்புகள்?|Oru saadhaarana kittaarukku etthanai narambugal?
=6|ஆறு|Aaru
-4|நான்கு|Naangu
-5|ஐந்து|Aindhu
-12|பன்னிரண்டு|Pannirandu

2|his|qcm|En quelle année a commencé la Révolution française ?|பிரெஞ்சுப் புரட்சி எந்த ஆண்டில் தொடங்கியது?|Frenchup puratchi endha aandil thodangiyadhu?
=1789|1789|
-1492|1492|
-1914|1914|
-1815|1815|

2|his|qcm|Qui a mené l'Inde vers l'indépendance par la non-violence ?|அகிம்சை வழியில் இந்திய சுதந்திரப் போராட்டத்தை வழிநடத்தியவர் யார்?|Agimsai vazhiyil Indhiya sudhandhirap poraattatthai vazhinadatthiyavar yaar?
=Gandhi|மகாத்மா காந்தி|Magaathmaa Gaandhi
-Nehru|நேரு|Neru
-Subhas Chandra Bose|சுபாஷ் சந்திர போஸ்|Subaash Chandhira Bos
-Ambedkar|அம்பேத்கர்|Ambedhkar

2|his|qcm|En quelle année l'Inde est-elle devenue indépendante ?|இந்தியா எந்த ஆண்டு சுதந்திரம் பெற்றது?|Indhiyaa endha aandu sudhandhiram petradhu?
=1947|1947|
-1857|1857|
-1950|1950|
-1962|1962|

2|his|qcm|Qui était Napoléon Bonaparte ?|நெப்போலியன் போனபார்ட் யார்?|Neppoliyan Bonaapaart yaar?
=Un empereur des Français|பிரெஞ்சுப் பேரரசர்|Frenchup perarasar
-Un roi d'Angleterre|இங்கிலாந்து மன்னர்|Ingilaandhu mannar
-Un peintre|ஓவியர்|Oviyar
-Un explorateur|கடல் பயணி|Kadal payani

2|his|qcm|Qui a été le premier homme à marcher sur la Lune ?|நிலவில் முதன்முதலில் நடந்த மனிதர் யார்?|Nilavil mudhanmudhalil nadandha manidhar yaar?
=Neil Armstrong|நீல் ஆம்ஸ்ட்ராங்|Neel Aamstraang
-Youri Gagarine|யூரி ககாரின்|Yoori Kagaarin
-Thomas Pesquet|தாமஸ் பெஸ்கே|Thomas Peske
-Buzz Aldrin|பஸ் ஆல்ட்ரின்|Bas Aaldrin

2|cta|qcm|Qui a écrit le Thirukkural ?|திருக்குறளை எழுதியவர் யார்?|Thirukkuralai ezhudhiyavar yaar?
=Thiruvalluvar|திருவள்ளுவர்|Thiruvalluvar
-Kambar|கம்பர்|Kambar
-Bharathiyar|பாரதியார்|Baaradhiyaar
-Avvaiyar|ஔவையார்|Auvaiyaar

2|cta|qcm|Quelle danse classique vient du Tamil Nadu ?|தமிழ்நாட்டின் பாரம்பரிய நடனம் எது?|Thamizhnaattin paarambariya nadanam ethu?
=Le Bharatanatyam|பரதநாட்டியம்|Baradhanaattiyam
-Le Kathak|கதக்|Kathak
-Le flamenco|ஃபிளமெங்கோ|Flamengo
-La salsa|சல்சா|Salsaa

2|cta|vf|Le tamoul est l'une des plus anciennes langues encore parlées aujourd'hui.|தமிழ், இன்றும் பேசப்படும் உலகின் மிகப் பழமையான மொழிகளில் ஒன்று.|Thamizh, indrum pesappadum ulagin migap pazhamaiyaana mozhigalil ondru.
=Vrai

2|cta|qcm|En plus de l'Inde et du Sri Lanka, dans quel pays le tamoul est-il une langue officielle ?|இந்தியா, இலங்கை தவிர தமிழ் அலுவல் மொழியாக உள்ள நாடு எது?|Indhiyaa, Ilangai thavira Thamizh aluval mozhiyaaga ulla naadu ethu?
=Singapour|சிங்கப்பூர்|Singappoor
-Le Japon|ஜப்பான்|Jappaan
-Le Brésil|பிரேசில்|Bresil
-Le Canada|கனடா|Kanadaa

2|bib|qcm|Qui a été avalé par un grand poisson ?|பெரிய மீனால் விழுங்கப்பட்டவர் யார்?|Periya meenaal vizhungappattavar yaar?
=Jonas|யோனா|Yonaa
-Pierre|பேதுரு|Pedhuru
-Paul|பவுல்|Pavul
-Élie|எலியா|Eliyaa

2|bib|qcm|Combien d'apôtres Jésus a-t-il choisis ?|இயேசு எத்தனை அப்போஸ்தலர்களைத் தேர்ந்தெடுத்தார்?|Yesu etthanai apposthalargalaith therndhedutthaar?
=12|பன்னிரண்டு|Pannirandu
-7|ஏழு|Ezhu
-10|பத்து|Patthu
-40|நாற்பது|Naarpadhu

2|bib|qcm|Quel est le premier livre de la Bible ?|வேதாகமத்தின் முதல் புத்தகம் எது?|Vedhaagamatthin mudhal putthagam ethu?
=La Genèse|ஆதியாகமம்|Aadhiyaagamam
-L'Exode|யாத்திராகமம்|Yaatthiraagamam
-Les Psaumes|சங்கீதம்|Sangeedham
-Matthieu|மத்தேயு|Mattheyu

2|bib|vf|Moïse a reçu les Dix Commandements sur le mont Sinaï.|மோசே சீனாய் மலையில் பத்துக் கட்டளைகளைப் பெற்றார்.|Mose Seenaai malaiyil patthuk kattalaigalaip petraar.
=Vrai

2|bib|qcm|Pendant combien de jours et de nuits a-t-il plu pendant le déluge ?|பெருவெள்ளத்தின்போது எத்தனை நாட்கள் இரவும் பகலும் மழை பெய்தது?|Peruvellatthinbodhu etthanai naatkal iravum pagalum mazhai peydhadhu?
=40|நாற்பது|Naarpadhu
-7|ஏழு|Ezhu
-12|பன்னிரண்டு|Pannirandu
-100|நூறு|Nooru

2|log|qcm|Combien font 5 + 5 × 2 ?|5 + 5 × 2 எவ்வளவு?|5 + 5 × 2 evvalavu?
=15|15|
-20|20|
-12|12|
-25|25|
>On fait d'abord la multiplication : 5 × 2 = 10, puis 5 + 10 = 15.|முதலில் பெருக்கல்: 5 × 2 = 10, பிறகு 5 + 10 = 15.|Mudhalil perukkal: 5 × 2 = 10, piragu 5 + 10 = 15.

2|log|piege|Dans une course, tu dépasses le deuxième. Tu deviens…|ஓட்டப் பந்தயத்தில் இரண்டாவது நபரை நீ முந்துகிறாய். இப்போது நீ எத்தனையாவது?|Ottap pandhayatthil irandaavadhu nabarai nee mundhugiraai. Ippodhu nee etthanaiyaavadhu?
=Deuxième|இரண்டாவது|Irandaavadhu
-Premier|முதலாவது|Mudhalaavadhu
-Troisième|மூன்றாவது|Moondraavadhu
-Dernier|கடைசி|Kadaisi
>Tu prends sa place : tu deviens deuxième !|நீ அவருடைய இடத்தைப் பிடிக்கிறாய்: இரண்டாவது!|Nee avarudaiya idatthaip pidikkiraai: irandaavadhu!

2|log|piege|Qu'est-ce qui monte et ne redescend jamais ?|மேலே ஏறும், ஆனால் ஒருபோதும் இறங்காது — அது என்ன?|Mele erum, aanaal orupodhum irangaadhu — adhu enna?
=L'âge|வயது|Vayadhu
-Un ballon|பலூன்|Paloon
-La fumée|புகை|Pugai
-Un avion|விமானம்|Vimaanam

2|log|piege|Plus on lui en enlève, plus il devient grand. Qu'est-ce que c'est ?|எவ்வளவு எடுக்கிறோமோ அவ்வளவு பெரிதாகும் — அது என்ன?|Evvalavu edukkiromo avvalavu peridhaagum — adhu enna?
=Un trou|குழி|Kuzhi
-Un ballon|பலூன்|Paloon
-Une montagne|மலை|Malai
-Un arbre|மரம்|Maram

2|log|piege|Quel jour vient juste après le lendemain de lundi ?|திங்கட்கிழமையின் மறுநாளுக்கு அடுத்த நாள் எது?|Thingatkizhamaiyin marunaalukku adutha naal ethu?
=Mercredi|புதன்கிழமை|Pudhankizhamai
-Mardi|செவ்வாய்க்கிழமை|Sevvaaykkizhamai
-Jeudi|வியாழக்கிழமை|Viyaazhakkizhamai
-Dimanche|ஞாயிற்றுக்கிழமை|Nyaayitrukkizhamai

2|bib|piege|Combien d'animaux de chaque espèce Moïse a-t-il fait entrer dans l'arche ?|மோசே ஒவ்வொரு இனத்திலும் எத்தனை விலங்குகளைப் பேழைக்குள் கொண்டு சென்றார்?|Mose ovvoru inatthilum etthanai vilangugalaip pezhaikkul kondu sendraar?
=Aucun : c'était Noé !|எதுவும் இல்லை: அது நோவா!|Edhuvum illai: adhu Novaa!
-2|இரண்டு|Irandu
-7|ஏழு|Ezhu
-1|ஒன்று|Ondru

2|cfr|qcm|Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?|1889 உலகக் கண்காட்சிக்காகக் கட்டப்பட்ட பாரிஸ் நினைவுச் சின்னம் எது?|1889 ulagak kankaatchikkaagak kattappatta Paaris ninaivuch chinnam ethu?
=La tour Eiffel|ஈபிள் கோபுரம்|Eepil kopuram
-L'Arc de triomphe|வெற்றி வளைவு|Vetri valaivu
-Notre-Dame|நோத்ர் டாம்|Nothr Daam
-Le Louvre|லூவ்ர்|Loovr

2|cfr|qcm|Quel écrivain français a écrit « Les Misérables » ?|« லே மிசரபிள் » நாவலை எழுதிய பிரெஞ்சு எழுத்தாளர் யார்?|« Les Misérables » naavalai ezhudhiya Frenchu ezhutthaalar yaar?
=Victor Hugo|விக்டர் ஹியூகோ|Viktar Hiyoogo
-Molière|மோலியேர்|Moliyer
-Jules Verne|ஜூல்ஸ் வெர்ன்|Jools Vern
-Albert Camus|ஆல்பெர் காமு|Aalber Kaamu

2|cfr|vf|Le Tour de France est une course cycliste.|டூர் தே பிரான்ஸ் ஒரு சைக்கிள் பந்தயம்.|Toor dhe Piraans oru saikkil pandhayam.
=Vrai

3|geo|qcm|Quelle est la capitale de l'Australie ?|ஆஸ்திரேலியாவின் தலைநகரம் எது?|Aasthireliyaavin thalainagaram ethu?
=Canberra|கான்பெரா|Kaanberaa
-Sydney|சிட்னி|Sidni
-Melbourne|மெல்போர்ன்|Melborn
-Perth|பெர்த்|Perth

3|geo|qcm|Quel est le plus petit pays du monde ?|உலகின் மிகச் சிறிய நாடு எது?|Ulagin migach chiriya naadu ethu?
=Le Vatican|வத்திக்கான்|Vatthikkaan
-Monaco|மொனாக்கோ|Monaakko
-Malte|மால்ட்டா|Maalttaa
-Saint-Marin|சான் மரீனோ|Saan Mareeno

3|geo|qcm|Avec combien de pays la France métropolitaine partage-t-elle une frontière terrestre ?|ஐரோப்பாவில் உள்ள பிரான்ஸ் எத்தனை நாடுகளுடன் நில எல்லையைப் பகிர்ந்துகொள்கிறது?|Airoppaavil ulla Piraans etthanai naadugaludan nila ellaiyaip pagirndhukolgiradhu?
=8|எட்டு|Ettu
-5|ஐந்து|Aindhu
-6|ஆறு|Aaru
-10|பத்து|Patthu
>Belgique, Luxembourg, Allemagne, Suisse, Italie, Monaco, Espagne et Andorre.|பெல்ஜியம், லக்சம்பர்க், ஜெர்மனி, சுவிட்சர்லாந்து, இத்தாலி, மொனாக்கோ, ஸ்பெயின், அண்டோரா.|Beljiyam, Laksambark, Jermani, Suvitsarlaandhu, Itthaali, Monaakko, Spein, Andoraa.

3|geo|qcm|Au bord de quelle rivière la ville de Madurai est-elle bâtie ?|மதுரை எந்த ஆற்றின் கரையில் அமைந்துள்ளது?|Madhurai endha aatrin karaiyil amaindhulladhu?
=La Vaigai|வைகை|Vaigai
-La Kaveri|காவிரி|Kaaviri
-Le Gange|கங்கை|Gangai
-La Yamuna|யமுனை|Yamunai

3|geo|vf|Le mont Blanc est le plus haut sommet des Alpes.|மோன் ப்ளான் ஆல்ப்ஸ் மலைத்தொடரின் மிக உயரமான சிகரம்.|Mon Blaan Aalps malaitthodarin miga uyaramaana sigaram.
=Vrai

3|ani|qcm|Combien de cœurs a une pieuvre ?|ஆக்டோபஸுக்கு எத்தனை இதயங்கள்?|Aaktopasukku etthanai idhayangal?
=3|மூன்று|Moondru
-1|ஒன்று|Ondru
-2|இரண்டு|Irandu
-8|எட்டு|Ettu

3|ani|qcm|Quel mammifère pond des œufs ?|முட்டையிடும் பாலூட்டி எது?|Muttaiyidum paalootti ethu?
=L'ornithorynque|பிளாட்டிபஸ் (வாத்தலகி)|Plaattipas (vaatthalagi)
-Le kangourou|கங்காரு|Kangaaru
-Le koala|கோலா|Kolaa
-Le paresseux|ஸ்லாத்|Slaath

3|ani|qcm|Combien de temps dure la grossesse d'une éléphante ?|யானையின் கர்ப்ப காலம் எவ்வளவு?|Yaanaiyin karppa kaalam evvalavu?
=Environ 22 mois|சுமார் 22 மாதங்கள்|Sumaar 22 maadhangal
-9 mois|9 மாதங்கள்|9 maadhangal
-6 mois|6 மாதங்கள்|6 maadhangal
-3 ans|3 ஆண்டுகள்|3 aandugal

3|ani|vf|Le panda géant se nourrit surtout de bambou.|பாண்டா பெரும்பாலும் மூங்கிலைச் சாப்பிடுகிறது.|Paandaa perumbaalum moongilaich chaappidugiradhu.
=Vrai

3|cui|qcm|Quelle est l'épice la plus chère du monde ?|உலகின் மிக விலையுயர்ந்த மசாலா எது?|Ulagin miga vilaiyuyarndha masaalaa ethu?
=Le safran|குங்குமப்பூ|Kungumappoo
-La vanille|வெண்ணிலா|Vennilaa
-La cardamome|ஏலக்காய்|Elakkaai
-Le poivre|மிளகு|Milagu

3|cui|qcm|Avec quelle farine prépare-t-on l'idiyappam ?|இடியாப்பம் எந்த மாவால் செய்யப்படுகிறது?|Idiyaappam endha maavaal seyyappadugiradhu?
=De la farine de riz|அரிசி மாவு|Arisi maavu
-De la farine de blé|கோதுமை மாவு|Kodhumai maavu
-De la farine de maïs|சோள மாவு|Sola maavu
-De la farine de pois chiches|கடலை மாவு|Kadalai maavu

3|cui|vf|Les tomates sont, pour les botanistes, des fruits.|தாவரவியலின்படி தக்காளி ஒரு பழம்.|Thaavaraviyalinpadi thakkaali oru pazham.
=Vrai

3|sci|qcm|Combien d'os compte le squelette d'un adulte ?|ஒரு பெரியவரின் உடலில் எத்தனை எலும்புகள் உள்ளன?|Oru periyavarin udalil etthanai elumbugal ullana?
=206|206|
-106|106|
-306|306|
-56|56|

3|sci|qcm|Quelle est la vitesse de la lumière, environ ?|ஒளியின் வேகம் சுமார் எவ்வளவு?|Oliyin vegam sumaar evvalavu?
=300 000 km par seconde|வினாடிக்கு 3 லட்சம் கி.மீ.|Vinaadikku 3 latcham ki.mee.
-3 000 km par seconde|வினாடிக்கு 3,000 கி.மீ.|Vinaadikku 3,000 ki.mee.
-30 000 km par heure|மணிக்கு 30,000 கி.மீ.|Manikku 30,000 ki.mee.
-1 000 km par seconde|வினாடிக்கு 1,000 கி.மீ.|Vinaadikku 1,000 ki.mee.

3|sci|qcm|Quel scientifique a formulé la théorie de la relativité ?|சார்பியல் கோட்பாட்டை உருவாக்கிய விஞ்ஞானி யார்?|Saarbiyal kotpaattai uruvaakkiya vinjnyaani yaar?
=Albert Einstein|ஆல்பர்ட் ஐன்ஸ்டீன்|Aalbart Ainsteen
-Isaac Newton|ஐசக் நியூட்டன்|Aisak Niyoottan
-Marie Curie|மேரி கியூரி|Meri Kiyoori
-Louis Pasteur|லூயி பாஸ்டர்|Looyi Paastar

3|sci|qcm|Quel savant indien, né au Tamil Nadu, a reçu le prix Nobel de physique en 1930 ?|1930-இல் இயற்பியலுக்கான நோபல் பரிசு பெற்ற, தமிழ்நாட்டில் பிறந்த விஞ்ஞானி யார்?|1930-il iyarpiyalukkaana Nobel parisu petra, Thamizhnaattil pirandha vinjnyaani yaar?
=C. V. Raman|சி. வி. ராமன்|Si. Vi. Raaman
-Abdul Kalam|அப்துல் கலாம்|Abdul Kalaam
-Ramanujan|ராமானுஜன்|Raamaanujan
-Rabindranath Tagore|ரவீந்திரநாத் தாகூர்|Raveendhiranaath Thaagoor

3|sci|vf|Un éclair est plus chaud que la surface du Soleil.|மின்னல் சூரியனின் மேற்பரப்பை விட அதிக வெப்பமானது.|Minnal sooriyanin merparappai vida adhiga veppamaanadhu.
=Vrai
>Un éclair peut atteindre près de 30 000 °C, la surface du Soleil environ 5 500 °C.|மின்னல் சுமார் 30,000 °C வரை சூடாகும்; சூரியனின் மேற்பரப்பு சுமார் 5,500 °C.|Minnal sumaar 30,000 °C varai soodaagum; sooriyanin merparappu sumaar 5,500 °C.

3|sci|image|Qu'est-ce qui se cache dans cette image ?|இந்தப் படத்தில் ஒளிந்திருப்பது என்ன?|Indhap padatthil olindhiruppadhu enna?|🌋
=Un volcan|எரிமலை|Erimalai
-Une montagne enneigée|பனிமலை|Panimalai
-Un geyser|வெந்நீர் ஊற்று|Venneer ootru
-Une île|தீவு|Theevu

3|cin|qcm|Quel réalisateur a fait « Jurassic Park » et « E.T. » ?|« ஜுராசிக் பார்க் », « இ.டி. » படங்களை இயக்கியவர் யார்?|« Jurassic Park », « E.T. » padangalai iyakkiyavar yaar?
=Steven Spielberg|ஸ்டீவன் ஸ்பீல்பெர்க்|Steevan Speelberg
-James Cameron|ஜேம்ஸ் கேமரூன்|Jems Kemaroon
-George Lucas|ஜார்ஜ் லூகாஸ்|Jaarj Lookaas
-Luc Besson|லூக் பெசோன்|Look Beson

3|cin|qcm|Quel compositeur a écrit « La Lettre à Élise » ?|« ஃபர் எலீஸ் » இசையை இயற்றியவர் யார்?|« Für Elise » isaiyai iyatriyavar yaar?
=Beethoven|பீத்தோவன்|Beetthovan
-Mozart|மொஸார்ட்|Mosaart
-Bach|பாக்|Baak
-Chopin|ஷோப்பன்|Shoppan

3|cin|qcm|Quel musicien tamoul est surnommé « Isaignani », le génie de la musique ?|« இசைஞானி » என்று அழைக்கப்படுபவர் யார்?|« Isaignaani » endru azhaikkappaduvavar yaar?
=Ilaiyaraaja|இளையராஜா|Ilaiyaraajaa
-A. R. Rahman|ஏ. ஆர். ரஹ்மான்|E. R. Rahmaan
-M. S. Viswanathan|எம். எஸ். விஸ்வநாதன்|Em. Es. Visvanaathan
-Yuvan Shankar Raja|யுவன் சங்கர் ராஜா|Yuvan Sankar Raajaa

3|his|qcm|Quelle dynastie tamoule a lancé des expéditions maritimes jusqu'en Asie du Sud-Est ?|தென்கிழக்கு ஆசியா வரை கடல் வழியாகப் படையெடுத்த தமிழ் அரச மரபு எது?|Thenkizhakku Aasiyaa varai kadal vazhiyaagap padaiyedutha Thamizh arasa marabu ethu?
=Les Chola|சோழர்கள்|Chozhargal
-Les Moghols|முகலாயர்கள்|Mugalaayargal
-Les Maurya|மௌரியர்கள்|Mauriyargal
-Les Gupta|குப்தர்கள்|Guptargal

3|his|qcm|En quelle année est tombé le mur de Berlin ?|பெர்லின் சுவர் எந்த ஆண்டு இடிக்கப்பட்டது?|Berlin suvar endha aandu idikkappattadhu?
=1989|1989|
-1945|1945|
-1961|1961|
-2001|2001|

3|his|qcm|Qui a été le premier président de la Ve République française ?|பிரான்சின் ஐந்தாம் குடியரசின் முதல் அதிபர் யார்?|Piraansin aindhaam kudiyarasin mudhal adhibar yaar?
=Charles de Gaulle|ஷார்ல் தெ கோல்|Shaarl dhe Gol
-François Mitterrand|பிரான்சுவா மித்தெரான்|Piraansuvaa Mittheraan
-Jacques Chirac|ஜாக் சிராக்|Jaak Siraak
-Georges Pompidou|ஜார்ஜ் பொம்பிது|Jaarj Pombidhu

3|his|qcm|Quelle reine d'Égypte est célèbre pour son alliance avec Jules César ?|ஜூலியஸ் சீசருடன் கூட்டணி அமைத்த புகழ்பெற்ற எகிப்திய அரசி யார்?|Jooliyas Seesarudan koottani amaittha pugazhpetra Egipthiya arasi yaar?
=Cléopâtre|கிளியோபாட்ரா|Kiliyopaatraa
-Néfertiti|நெஃபர்டிட்டி|Nefarditti
-Hatchepsout|ஹட்செப்சுட்|Hatchepsut
-Isis|ஐசிஸ்|Aisis

3|his|image|Sur quelle île se trouvent ces statues géantes ?|இந்தப் பெரிய சிலைகள் எந்தத் தீவில் உள்ளன?|Indhap periya silaigal endhath theevil ullana?|🗿
=L'île de Pâques|ஈஸ்டர் தீவு|Eestar theevu
-Madagascar|மடகாஸ்கர்|Madagaaskar
-La Sicile|சிசிலி|Sisili
-La Corse|கோர்சிகா|Korsikaa

3|cta|qcm|Combien de distiques (kural) compte le Thirukkural ?|திருக்குறளில் எத்தனை குறள்கள் உள்ளன?|Thirukkuralil etthanai kuralgal ullana?
=1330|1330|
-133|133|
-500|500|
-2000|2000|

3|cta|qcm|Combien de lettres compte l'alphabet tamoul ?|தமிழ் எழுத்துகள் மொத்தம் எத்தனை?|Thamizh ezhutthugal mottham etthanai?
=247|247|
-26|26|
-52|52|
-100|100|

3|cta|qcm|Quelle grande épopée tamoule raconte l'histoire de Kannagi ?|கண்ணகியின் கதையைச் சொல்லும் தமிழ்க் காப்பியம் எது?|Kannagiyin kadhaiyaich chollum Thamizhk kaappiyam ethu?
=Le Silappatikaram|சிலப்பதிகாரம்|Silappadhigaaram
-Le Thirukkural|திருக்குறள்|Thirukkural
-Le Mahabharata|மகாபாரதம்|Magaabaaradham
-Le Ramayana|இராமாயணம்|Iraamaayanam

3|bib|qcm|Quel roi d'Israël était célèbre pour sa grande sagesse ?|பெரும் ஞானத்திற்குப் புகழ்பெற்ற இஸ்ரவேல் ராஜா யார்?|Perum gnaanatthirkup pugazhpetra Isravel raajaa yaar?
=Salomon|சாலொமோன்|Saalomon
-Saül|சவுல்|Savul
-David|தாவீது|Thaaveedhu
-Hérode|ஏரோது|Erodhu

3|bib|qcm|Combien de livres compte la Bible protestante ?|புராட்டஸ்டன்ட் வேதாகமத்தில் எத்தனை புத்தகங்கள் உள்ளன?|Puraattastant vedhaagamatthil etthanai putthagangal ullana?
=66|66|
-73|73|
-50|50|
-100|100|

3|bib|qcm|Qui a renié Jésus trois fois ?|இயேசுவை மூன்று முறை மறுதலித்தவர் யார்?|Yesuvai moondru murai marudhalitthavar yaar?
=Pierre|பேதுரு|Pedhuru
-Judas|யூதாஸ்|Yoodhaas
-Thomas|தோமா|Thomaa
-Jean|யோவான்|Yovaan

3|log|qcm|Quel nombre vient ensuite : 1, 1, 2, 3, 5, 8, … ?|அடுத்த எண் எது: 1, 1, 2, 3, 5, 8, …?|Adutha en ethu: 1, 1, 2, 3, 5, 8, …?
=13|13|
-11|11|
-10|10|
-16|16|
>Chaque nombre est la somme des deux précédents : 5 + 8 = 13.|ஒவ்வொரு எண்ணும் முந்தைய இரண்டின் கூட்டுத்தொகை: 5 + 8 = 13.|Ovvoru ennum mundhaiya irandin koottutthogai: 5 + 8 = 13.

3|log|qcm|Si aujourd'hui on est mercredi, quel jour serons-nous dans 10 jours ?|இன்று புதன்கிழமை என்றால், 10 நாட்களுக்குப் பிறகு என்ன கிழமை?|Indru Pudhankizhamai endraal, 10 naatkalukkup piragu enna kizhamai?
=Samedi|சனிக்கிழமை|Sanikkizhamai
-Vendredi|வெள்ளிக்கிழமை|Vellikkizhamai
-Dimanche|ஞாயிற்றுக்கிழமை|Nyaayitrukkizhamai
-Jeudi|வியாழக்கிழமை|Viyaazhakkizhamai

3|log|qcm|Un escargot grimpe un mur de 10 m : 3 m le jour, il redescend de 2 m la nuit. En combien de jours atteint-il le sommet ?|ஒரு நத்தை 10 மீட்டர் சுவரில் ஏறுகிறது: பகலில் 3 மீ. ஏறி, இரவில் 2 மீ. இறங்குகிறது. எத்தனை நாளில் உச்சியை அடையும்?|Oru naththai 10 meettar suvaril erugiradhu: pagalil 3 mee. eri, iravil 2 mee. irangugiradhu. Etthanai naalil uchchiyai adaiyum?
=8|எட்டு|Ettu
-10|பத்து|Patthu
-5|ஐந்து|Aindhu
-7|ஏழு|Ezhu
>Au matin du 8e jour il est à 7 m : il grimpe 3 m et arrive en haut.|8-ஆம் நாள் காலையில் அது 7 மீ. உயரத்தில் இருக்கும்; 3 மீ. ஏறி உச்சியை அடையும்.|8-aam naal kaalaiyil adhu 7 mee. uyaratthil irukkum; 3 mee. eri uchchiyai adaiyum.

3|log|piege|3 chats attrapent 3 souris en 3 minutes. Combien de temps faut-il à 100 chats pour attraper 100 souris ?|3 பூனைகள் 3 நிமிடங்களில் 3 எலிகளைப் பிடிக்கின்றன. 100 பூனைகள் 100 எலிகளைப் பிடிக்க எவ்வளவு நேரம் ஆகும்?|3 poonaigal 3 nimidangalil 3 eligalaip pidikkindrana. 100 poonaigal 100 eligalaip pidikka evvalavu neram aagum?
=3 minutes|3 நிமிடங்கள்|3 nimidangal
-100 minutes|100 நிமிடங்கள்|100 nimidangal
-33 minutes|33 நிமிடங்கள்|33 nimidangal
-300 minutes|300 நிமிடங்கள்|300 nimidangal
>Chaque chat attrape une souris en 3 minutes.|ஒவ்வொரு பூனையும் 3 நிமிடத்தில் ஒரு எலியைப் பிடிக்கும்.|Ovvoru poonaiyum 3 nimidatthil oru eliyaip pidikkum.

3|log|piege|Une batte et une balle coûtent 1,10 € en tout. La batte coûte 1 € de plus que la balle. Combien coûte la balle ?|ஒரு மட்டையும் பந்தும் சேர்ந்து 1.10 யூரோ. மட்டை பந்தை விட 1 யூரோ அதிகம். பந்தின் விலை என்ன?|Oru mattaiyum pandhum serndhu 1.10 yooro. Mattai pandhai vida 1 yooro adhigam. Pandhin vilai enna?
=5 centimes|5 சென்ட்|5 sent
-10 centimes|10 சென்ட்|10 sent
-1 €|1 யூரோ|1 yooro
-15 centimes|15 சென்ட்|15 sent
>Balle 0,05 € + batte 1,05 € = 1,10 €.|பந்து 0.05 + மட்டை 1.05 = 1.10 யூரோ.|Pandhu 0.05 + mattai 1.05 = 1.10 yooro.

3|cfr|qcm|Quel peintre impressionniste a peint les « Nymphéas » ?|« நீர் அல்லிகள் » ஓவியங்களை வரைந்த ஓவியர் யார்?|« Neer alligal » oviyangalai varaindha oviyar yaar?
=Claude Monet|கிளோட் மோனே|Kilod Mone
-Pablo Picasso|பாப்லோ பிக்காசோ|Paablo Pikkaaso
-Vincent van Gogh|வின்சென்ட் வான் கோ|Vinsent Vaan Go
-Paul Cézanne|பால் செசான்|Paal Sesaan

3|cfr|qcm|Combien de régions compte la France métropolitaine depuis 2016 ?|2016 முதல் ஐரோப்பியப் பிரான்சில் எத்தனை பிராந்தியங்கள் உள்ளன?|2016 mudhal Airoppiyap Piraansil etthanai piraandhiyangal ullana?
=13|13|
-22|22|
-18|18|
-10|10|

4|geo|qcm|Quelle est la capitale du Canada ?|கனடாவின் தலைநகரம் எது?|Kanadaavin thalainagaram ethu?
=Ottawa|ஒட்டாவா|Ottaavaa
-Toronto|டொரண்டோ|Torando
-Montréal|மொன்ட்ரியால்|Montriyaal
-Vancouver|வான்கூவர்|Vaankoovar

4|sci|qcm|Quel élément chimique a pour symbole « Fe » ?|« Fe » என்ற குறியீடு கொண்ட தனிமம் எது?|« Fe » endra kuriyeedu konda thanimam ethu?
=Le fer|இரும்பு|Irumbu
-Le fluor|ஃப்ளோரின்|Florin
-Le francium|பிரான்சியம்|Piraansiyam
-Le phosphore|பாஸ்பரஸ்|Paasparas

4|cta|qcm|Quel mathématicien, né au Tamil Nadu, a travaillé avec Hardy à Cambridge ?|கேம்பிரிட்ஜில் ஹார்டியுடன் பணியாற்றிய, தமிழ்நாட்டில் பிறந்த கணித மேதை யார்?|Kembiridjil Haardiyudan paniyaatriya, Thamizhnaattil pirandha kanidha medhai yaar?
=Srinivasa Ramanujan|சீனிவாச ராமானுஜன்|Seenivaasa Raamaanujan
-C. V. Raman|சி. வி. ராமன்|Si. Vi. Raaman
-Aryabhata|ஆரியபட்டா|Aariyapattaa
-Abdul Kalam|அப்துல் கலாம்|Abdul Kalaam

4|his|qcm|En quelle année l'homme a-t-il marché sur la Lune pour la première fois ?|மனிதன் முதன்முதலில் நிலவில் நடந்தது எந்த ஆண்டு?|Manidhan mudhanmudhalil nilavil nadandhadhu endha aandu?
=1969|1969|
-1961|1961|
-1972|1972|
-1957|1957|

4|cin|qcm|Quel peintre a réalisé « La Joconde » ?|« மோனா லிசா » ஓவியத்தை வரைந்தவர் யார்?|« Monaa Lisaa » oviyatthai varaindhavar yaar?
=Léonard de Vinci|லியோனார்டோ டா வின்சி|Liyonaardo Daa Vinsi
-Michel-Ange|மைக்கலாஞ்சலோ|Maikkalaanjalo
-Pablo Picasso|பாப்லோ பிக்காசோ|Paablo Pikkaaso
-Vincent van Gogh|வின்சென்ட் வான் கோ|Vinsent Vaan Go

4|geo|qcm|Selon l'ONU, quel pays est devenu le plus peuplé du monde en 2023 ?|ஐ.நா. கணக்குப்படி 2023-இல் உலகின் அதிக மக்கள்தொகை கொண்ட நாடாக மாறியது எது?|Ai.Naa. kanakkuppadi 2023-il ulagin adhiga makkalthogai konda naadaaga maariyadhu ethu?
=L'Inde|இந்தியா|Indhiyaa
-La Chine|சீனா|Seenaa
-Les États-Unis|அமெரிக்கா|Amerikkaa
-L'Indonésie|இந்தோனேசியா|Indhonesiyaa

4|sci|qcm|Combien de temps met la lumière du Soleil pour arriver jusqu'à la Terre ?|சூரிய ஒளி பூமியை அடைய எவ்வளவு நேரம் ஆகும்?|Sooriya oli boomiyai adaiya evvalavu neram aagum?
=Environ 8 minutes|சுமார் 8 நிமிடங்கள்|Sumaar 8 nimidangal
-8 secondes|8 வினாடிகள்|8 vinaadigal
-8 heures|8 மணி நேரம்|8 mani neram
-Un jour|ஒரு நாள்|Oru naal

4|bib|qcm|Dans quel livre de la Bible trouve-t-on Daniel dans la fosse aux lions ?|சிங்கக் கெபியில் தானியேல் இருந்த வரலாறு எந்தப் புத்தகத்தில் உள்ளது?|Singak kebiyil Thaaniyel irundha varalaaru endhap putthagatthil ulladhu?
=Daniel|தானியேல்|Thaaniyel
-Ézéchiel|எசேக்கியேல்|Esekkiyel
-Les Rois|இராஜாக்கள்|Iraajaakkal
-La Genèse|ஆதியாகமம்|Aadhiyaagamam

4|sci|qcm|Quel est l'os le plus long du corps humain ?|மனித உடலின் மிக நீளமான எலும்பு எது?|Manidha udalin miga neelamaana elumbu ethu?
=Le fémur|தொடை எலும்பு|Thodai elumbu
-Le tibia|முன்கால் எலும்பு|Munkaal elumbu
-L'humérus|மேற்கை எலும்பு|Merkai elumbu
-La colonne vertébrale|முதுகெலும்பு|Mudhugelumbu

4|his|qcm|Quelle ville était la capitale des Chola sous le roi Rajaraja Ier ?|முதலாம் இராஜராஜ சோழன் காலத்தில் சோழர்களின் தலைநகரம் எது?|Mudhalaam Iraajaraaja Chozhan kaalatthil Chozhargalin thalainagaram ethu?
=Thanjavur|தஞ்சாவூர்|Thanjaavoor
-Madurai|மதுரை|Madhurai
-Kanchipuram|காஞ்சிபுரம்|Kaanchipuram
-Chennai|சென்னை|Chennai

4|geo|qcm|Combien de pays compte l'Union européenne en 2025 ?|2025-இல் ஐரோப்பிய ஒன்றியத்தில் எத்தனை நாடுகள் உள்ளன?|2025-il Airoppiya ondriyatthil etthanai naadugal ullana?
=27|27|
-25|25|
-28|28|
-30|30|

4|cfr|qcm|Quel écrivain français a écrit « Le Petit Prince » ?|« குட்டி இளவரசன் » கதையை எழுதிய பிரெஞ்சு எழுத்தாளர் யார்?|« Kutti ilavarasan » kadhaiyai ezhudhiya Frenchu ezhutthaalar yaar?
=Antoine de Saint-Exupéry|அந்துவான் து செந்தெக்சுபெரி|Andhuvaan dhu Sendheksuperi
-Victor Hugo|விக்டர் ஹியூகோ|Viktar Hiyoogo
-Jules Verne|ஜூல்ஸ் வெர்ன்|Jools Vern
-Alexandre Dumas|அலெக்சாந்தர் டூமா|Aleksaandhar Doomaa

4|sci|qcm|Combien de dents compte la denture complète d'un adulte ?|ஒரு பெரியவருக்கு முழுமையாக எத்தனை பற்கள் இருக்கும்?|Oru periyavarukku muzhumaiyaaga etthanai parkal irukkum?
=32|32|
-28|28|
-24|24|
-36|36|
>Avec les 4 dents de sagesse : 32.|நான்கு ஞானப் பற்களுடன் சேர்த்து 32.|Naangu gnaanap parkaludan seratthu 32.
`;

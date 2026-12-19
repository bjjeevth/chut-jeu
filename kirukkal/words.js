/* Base de mots du jeu Kirukkal ! (கிறுக்கல்)
   Une ligne = un mot :  niveau | emoji | français | tamoul | phonétique | statut (facultatif)
   - niveau : de 1 à 8
       1 Découverte · 2 Facile · 3 Intermédiaire · 4 Confirmé · 5 Difficile · 6 Expert · 7 Challenge · 8 Maître
       (les critères de chaque niveau sont décrits dans CONTENUS_KIRUKKAL.md)
   - plusieurs réponses acceptées : les séparer par des virgules (la première est affichée)
   - statut de la traduction tamoule : t = à traduire, a = traduit automatiquement,
       r = à relire (valeur par défaut quand rien n'est écrit), v = validé par un locuteur compétent
   - l'identifiant d'un mot est « catégorie:mot français » (calculé automatiquement, doit rester unique)
   Exemple :  1|🐘|Éléphant|யானை|yaanai,yanai|v
   Vous pouvez aussi ajouter ou corriger des mots depuis la page « Gérer les mots » du jeu (kirukkal/?admin),
   puis télécharger le nouveau fichier words.js pour le remplacer ici.
   Après chaque modification :  node kirukkal/tools/verifier-mots.js */
window.KIRUKKAL_CATS = [
{id:'animaux', e:'🐘', fr:'Animaux', ta:'விலங்குகள்', ro:'vilangugal', words:`
1|🐘|Éléphant|யானை|yaanai,yanai,elephant
1|🐱|Chat|பூனை|poonai,punai,cat
1|🐶|Chien|நாய்|naai,nai,dog
1|🐟|Poisson|மீன்|meen,min,fish
1|🦁|Lion|சிங்கம்|singam,lion
1|🐦|Oiseau|பறவை|paravai,bird
1|🦆|Canard|வாத்து|vaaththu,vathu,duck
1|🐷|Cochon|பன்றி|pandri,panri,pig
1|🐰|Lapin|முயல்|muyal,rabbit
1|🐭|Souris|எலி|eli,mouse
1|🦋|Papillon|பட்டாம்பூச்சி|pattaampoochi,pattampuchi,butterfly
1|🐴|Cheval|குதிரை|kuthirai,horse
1|🐑|Mouton|செம்மறியாடு|semmariyaadu,sheep
1|🐝|Abeille|தேனீ|thenee,theni,bee
1|🕷️|Araignée|சிலந்தி|silanthi,spider
1|🐱|Chaton|பூனைக்குட்டி|poonaikkutti,kitten
2|🐍|Serpent|பாம்பு|paambu,pambu,snake
2|🐄|Vache|பசு,மாடு|pasu,maadu,cow
2|🐔|Poule|கோழி|kozhi,kozi,koli,poulet
2|🐢|Tortue|ஆமை|aamai,amai,turtle
2|🦒|Girafe|ஒட்டகச்சிவிங்கி|ottagachivingi,giraffe
2|🐌|Escargot|நத்தை|naththai,nathai,snail
2|🐅|Tigre|புலி|puli,tiger
2|🐻|Ours|கரடி|karadi,bear
2|🐸|Grenouille|தவளை|thavalai,frog
2|🐐|Chèvre|ஆடு|aadu,goat
2|🦓|Zèbre|வரிக்குதிரை|varikkuthirai,zebra
2|🐋|Baleine|திமிங்கலம்|thimingalam,whale
2|🐬|Dauphin|டால்பின்,ஓங்கில்|dolphin,ongil
2|🐧|Pingouin,manchot|பென்குயின்|penguin
2|🐓|Coq|சேவல்|seval,rooster
2|🦉|Hibou,chouette|ஆந்தை|aanthai,anthai,owl
2|🦀|Crabe|நண்டு|nandu,crab
2|🐜|Fourmi|எறும்பு|erumbu,ant
2|🐞|Coccinelle|பொறிவண்டு|porivandu,ladybug
2|🦘|Kangourou|கங்காரு|kangaaru,kangaroo
2|🦊|Renard|நரி|nari,fox
2|🐺|Loup|ஓநாய்|onaai,onai,wolf
2|🐼|Panda|பாண்டா|panda
2|🦕|Dinosaure|டைனோசர்|dinosaur
2|🐹|Hamster|வெள்ளெலி|vellelli,hamster
2|🐘|Bébé éléphant|குட்டி யானை|kutti yaanai,baby elephant
2|🐴|Poney|குட்டிக் குதிரை|kutti kuthirai,pony
2|🐻‍❄️|Ours polaire|பனிக்கரடி|panikkaradi,polar bear
3|🐒|Singe|குரங்கு|kurangu,monkey
3|🦚|Paon|மயில்|mayil,peacock
3|🐪|Chameau|ஒட்டகம்|ottagam,camel
3|🦜|Perroquet|கிளி|kili,parrot
3|🐊|Crocodile|முதலை|mudhalai,muthalai,crocodile
3|🐙|Pieuvre,poulpe|ஆக்டோபஸ்,எண்காலி|octopus,enkaali
3|🦈|Requin|சுறா|suraa,sura,shark
3|🦌|Cerf|மான்|maan,deer
3|🐿️|Écureuil|அணில்|anil,squirrel
3|🦏|Rhinocéros|காண்டாமிருகம்|kaandaamirugam,rhinoceros,rhino
3|🦛|Hippopotame|நீர்யானை|neeryaanai,hippopotamus,hippo
3|🦅|Aigle|கழுகு|kazhugu,kalugu,eagle
3|🐦|Corbeau|காகம்,காக்கா|kaagam,kaakkaa,crow
3|🦢|Cygne|அன்னம்|annam,swan
3|🦩|Flamant rose,flamant|பூநாரை|poonaarai,flamingo
3|🦂|Scorpion|தேள்|thel,scorpion
3|🦟|Moustique|கொசு|kosu,mosquito
3|🪰|Mouche|ஈ|ee,fly
3|🐛|Chenille|கம்பளிப்பூச்சி|kambalippoochi,caterpillar
3|🦎|Lézard|பல்லி|palli,lizard
3|🐃|Buffle|எருமை|erumai,buffalo
3|🦍|Gorille|கொரில்லா|gorilla
3|🐨|Koala|கோலா|koala
3|🦐|Crevette|இறால்|iraal,iral,prawn,shrimp
3|🕊️|Pigeon,colombe|புறா|puraa,pura,pigeon
3|🐥|Poussin|கோழிக்குஞ்சு|kozhikkunju,chick
3|🕸️|Toile d'araignée|சிலந்தி வலை|silanthi valai,spider web
3|🦙|Lama|லாமா|laamaa,llama
3|🐠|Poisson-clown|கோமாளி மீன்|komaali meen,clownfish
4|🦇|Chauve-souris|வௌவால்|vavvaal,vavval,bat
4|🦔|Hérisson|முள்ளம்பன்றி|mullampanri,mullampandri
4|🐂|Taureau|காளை|kaalai,bull
4|🐆|Léopard|சிறுத்தை|siruththai,leopard
4|🦃|Dindon,dinde|வான்கோழி|vaankozhi,turkey
4|🐤|Moineau|சிட்டுக்குருவி|chittukkuruvi,sparrow
4|🐕|Chiot|நாய்க்குட்டி|naaykkutti,puppy
4|🐍|Cobra|நாகப்பாம்பு|naagappaambu,nagapambu,cobra
4|🦗|Sauterelle,criquet|வெட்டுக்கிளி|vettukkili,grasshopper
4|🪱|Ver de terre|மண்புழு|manpuzhu,earthworm
4|🦭|Phoque|கடல்நாய்|kadalnaai,seal
4|🐠|Hippocampe|கடற்குதிரை|kadarkuthirai,seahorse
4|🌟|Étoile de mer|நட்சத்திர மீன்|natchaththira meen,starfish
4|🪺|Nid d'oiseau,nid|பறவைக் கூடு|paravai koodu,nest
4|🐝|Ruche|தேன்கூடு|thenkoodu,beehive
4|🦝|Raton laveur|ரக்கூன்|rakkoon,raccoon
4|🦬|Bison|காட்டெருமை|kaatterumai,bison
4|🦥|Paresseux|ஸ்லோத்|sloth
5|🦎|Caméléon|பச்சோந்தி|pachonthi,chameleon
5|🦡|Mangouste|கீரி|keeri,mongoose
5|✨|Luciole|மின்மினிப்பூச்சி|minminippoochi,firefly
5|🐛|Mille-pattes|பூரான்|pooraan,centipede
5|🦟|Libellule|தும்பி|thumbi,dragonfly
5|🦫|Castor|நீர்நாய்|neernaai,beaver
5|🦣|Mammouth|மாமத்|mammoth
5|🐜|Fourmilière|எறும்புப் புற்று|erumbu putru,anthill
5|🐑|Troupeau|மந்தை|manthai,herd
5|🐛|Ver à soie|பட்டுப்புழு|pattuppuzhu,silkworm
5|🐚|Bernard-l'ermite|துறவி நண்டு|thuravi nandu,hermit crab
5|🐟|Poisson volant|பறக்கும் மீன்|parakkum meen,flying fish
6|🐸|Têtard|தலைப்பிரட்டை|thalaippirattai,tadpole
6|🐕|Animal de compagnie|செல்லப்பிராணி|chellappiraani,pet
6|🦴|Squelette de dinosaure,fossile|டைனோசர் எலும்புக்கூடு|dinosaur elumbukkoodu,fossil
7|🦎|Camouflage|உருமறைப்பு|urumaraippu,camouflage
7|🐅|Prédateur|வேட்டையாடி|vettaiyaadi,predator
7|🐦|Migration des oiseaux,migration|பறவைகள் இடம்பெயர்வு|paravaigal idampeyarvu,migration
8|🐻|Hibernation|குளிர்கால உறக்கம்|kulirkaala urakkam,hibernation
8|🔗|Chaîne alimentaire|உணவுச் சங்கிலி|unavu changili,food chain
`},
{id:'nourriture', e:'🍛', fr:'Nourriture', ta:'உணவு', ro:'unavu', words:`
1|🍚|Riz|சாதம்,அரிசி|saatham,satham,arisi,rice
1|🥚|Œuf|முட்டை|muttai,egg
1|🍞|Pain|ரொட்டி,பிரெட்|rotti,bread
1|🧀|Fromage|சீஸ்,பாலாடைக்கட்டி|cheese,paalaadaikkatti
1|🍫|Chocolat|சாக்லேட்|chocolate
1|🍟|Frites|பிரெஞ்சு பிரைஸ்|french fries,fries
1|🍪|Biscuit,cookie|பிஸ்கட்|biscuit
1|🥤|Jus,jus de fruit|பழச்சாறு,ஜூஸ்|pazhachaaru,juice
1|💧|Eau|தண்ணீர்|thanneer,thanni,water
1|🍭|Sucette|லாலிபாப்|lollipop
1|🍩|Donut|டோனட்|donut,doughnut
1|🎂|Gâteau d'anniversaire|பிறந்தநாள் கேக்|piranthanaal cake,birthday cake
2|🍕|Pizza|பீட்சா|peetsaa,pizza
2|🍦|Glace|ஐஸ்கிரீம்|icecream,ice cream
2|🎂|Gâteau|கேக்|cake,keik
2|🍬|Bonbon|மிட்டாய்|mittaai,mittai,candy
2|🥐|Croissant|குரோசான்|croissant
2|🥖|Baguette|பகெத் ரொட்டி|baguette
2|🥞|Crêpe|கிரேப்|crepe
2|🍝|Spaghetti,pâtes|ஸ்பகெட்டி,பாஸ்தா|spaghetti,pasta
2|🥪|Sandwich|சாண்ட்விச்|sandwich
2|🌭|Hot-dog|ஹாட் டாக்|hot dog
2|🍗|Poulet rôti,poulet|கோழி வறுவல்|kozhi varuval,chicken
2|🍵|Thé|தேநீர்,டீ|theneer,tea,chai
2|🥗|Salade|சாலட்|salad
2|🍲|Soupe|சூப்|soup
2|🧈|Beurre|வெண்ணெய்|vennai,butter
2|🍬|Barbe à papa|பஞ்சு மிட்டாய்|panju mittaai,cotton candy
2|🍧|Esquimau|குச்சி ஐஸ்|kuchchi ice,ice stick
2|🧁|Cupcake|கப்கேக்|cupcake,muffin
2|🥚|Œuf dur|அவித்த முட்டை|aviththa muttai,boiled egg
2|🍳|Œuf au plat|ஆஃப் பாயில்|half boil,egg fry
3|🍔|Burger,hamburger|பர்கர்|burger
3|🍜|Nouilles|நூடுல்ஸ்|noodles
3|🥛|Lait|பால்|paal,pal,milk
3|☕|Café|காபி|kaapi,kapi,coffee
3|🍿|Pop-corn|பாப்கார்ன்|popcorn
3|🧂|Sel|உப்பு|uppu,salt
3|🍬|Sucre|சர்க்கரை|sarkkarai,sugar
3|🥓|Saucisse|சாசேஜ்|sausage
3|🍳|Omelette|ஆம்லெட்|omelette
3|🧇|Gaufre|வாஃபிள்|waffle
3|🥧|Tarte|பை,டார்ட்|pie,tart
3|🍣|Sushi|சுஷி|sushi
3|🌮|Tacos|டாக்கோ|taco,tacos
3|🥙|Kebab|கபாப்|kebab
3|🍛|Curry|குழம்பு,கறி|kuzhambu,kulambu,curry
3|🫓|Chapati,roti|சப்பாத்தி|chappaaththi,chapati
3|🥟|Samoussa,samosa|சமோசா|samosa
3|🍢|Brochette|சீக் கபாப்|brochette,skewer
3|🥜|Cacahuète|வேர்க்கடலை,நிலக்கடலை|verkkadalai,peanut
4|🫓|Dosa|தோசை|dosai,dosa,thosai
4|🍘|Idli|இட்லி|idli,itli
4|🍯|Miel|தேன்|thaen,then,honey
4|🥣|Sambar|சாம்பார்|saambaar,sambar
4|🍲|Rasam|ரசம்|rasam
4|🥥|Chutney|சட்னி|chutney,satni
4|🥛|Yaourt,yogourt|தயிர்|thayir,curd,yogurt
4|🍚|Riz au lait caillé|தயிர் சாதம்|thayir saatham,curd rice
4|🍡|Laddu,ladoo|லட்டு|laddu
4|🧆|Bonda|போண்டா|bonda
4|🍘|Murukku|முறுக்கு|murukku
4|🥮|Kozhukattai,modak|கொழுக்கட்டை|kozhukkattai,kolukattai
4|🫖|Théière|தேநீர் கெண்டி|theneer kendi,teapot
4|🍯|Confiture|ஜாம்|jam
4|🌶️|Épices|மசாலா|masala,spices
4|🥨|Jalebi|ஜிலேபி|jilebi,jalebi
4|🥛|Lassi|லஸ்ஸி|lassi
5|🍩|Vada|வடை|vadai,vada
5|🥘|Biryani|பிரியாணி|biriyaani,biryani
5|🍝|Idiyappam|இடியாப்பம்|idiyaappam,idiyappam,string hoppers
5|🥞|Appam|ஆப்பம்|aappam,appam
5|🎋|Puttu|புட்டு|puttu
5|🍮|Halwa|அல்வா|halwa,alva
5|🫓|Parotta|பரோட்டா|parotta,barotta
5|🥘|Kothu parotta,kottu|கொத்து பரோட்டா|kothu parotta,kottu roti
5|🧁|Petit-déjeuner|காலை உணவு|kaalai unavu,breakfast
5|🍽️|Repas sur feuille de bananier|வாழை இலை சாப்பாடு|vaazhai ilai saappaadu,banana leaf meal
5|🍾|Bouteille de champagne,champagne|ஷாம்பெயின்|champagne
5|🍘|Paniyaram|பணியாரம்|paniyaaram,paniyaram
5|🟨|Mysore pak|மைசூர்பாக்|mysore pak,maisoorpaak
6|🍮|Payasam|பாயசம்|paayasam,payasam
6|🧑‍🍳|Recette|சமையல் குறிப்பு|samaiyal kurippu,recipe
6|🥡|Plat à emporter|பார்சல் சாப்பாடு|parcel saappaadu,takeaway
6|🍴|Pique-nique|பிக்னிக்,உல்லாச உணவு|picnic
7|😋|Gourmandise|தின்பண்ட ஆசை|thinpanda aasai,gourmandise
7|🥗|Régime|உணவுக் கட்டுப்பாடு|unavu kattuppaadu,diet
8|🤤|Avoir l'eau à la bouche|வாயில் எச்சில் ஊறுதல்|vaayil echil ooruthal,mouth watering
`},
{id:'fruits', e:'🥭', fr:'Fruits et légumes', ta:'பழங்கள், காய்கறிகள்', ro:'pazhangal, kaaigarigal', words:`
1|🍎|Pomme|ஆப்பிள்|aappil,apple
1|🍌|Banane|வாழைப்பழம்|vaazhaippazham,vazhaipazham,banana
1|🥭|Mangue|மாம்பழம்|maambazham,mambazham,mango
1|🥕|Carotte|கேரட்|carrot
1|🍊|Orange|ஆரஞ்சு|orange
1|🍓|Fraise|ஸ்ட்ராபெர்ரி|strawberry
1|🍒|Cerise|செர்ரி|cherry
1|🌽|Maïs|சோளம்|solam,corn
1|🍄|Champignon|காளான்|kaalaan,kalan,mushroom
1|🍏|Pomme verte|பச்சை ஆப்பிள்|pachchai aappil,green apple
2|🍉|Pastèque|தர்பூசணி|tharboosani,tharpusani,watermelon
2|🍇|Raisin|திராட்சை|thiraatchai,thratchai,grapes
2|🍐|Poire|பேரிக்காய்|perikkaai,pear
2|🍑|Pêche|பீச் பழம்|peach
2|🥝|Kiwi|கிவி|kiwi
2|🥦|Brocoli|ப்ரோக்கோலி|broccoli
2|🎃|Citrouille,potiron|பூசணிக்காய்|poosanikkaai,pusanikai,pumpkin
2|🥬|Salade verte,laitue|கீரை|keerai,lettuce
2|🫑|Poivron|குடைமிளகாய்|kudaimilagaai,capsicum
2|🧄|Ail|பூண்டு|poondu,garlic
3|🍍|Ananas|அன்னாசி|annaasi,annasi,pineapple
3|🥥|Noix de coco,coco|தேங்காய்|thengaai,thengai,coconut
3|🍅|Tomate|தக்காளி|thakkaali,thakkali,tomato
3|🧅|Oignon|வெங்காயம்|vengaayam,vengayam,onion
3|🌶️|Piment|மிளகாய்|milagaai,milagai,chilli
3|🍋|Citron|எலுமிச்சை|elumichai,lemon
3|🥑|Avocat|அவகேடோ,வெண்ணெய்ப்பழம்|avocado,vennai pazham
3|🍈|Melon|முலாம்பழம்|mulaampazham,melon
3|🫐|Myrtille|புளூபெர்ரி|blueberry
3|🥜|Noix|வால்நட்,அக்ரூட்|walnut,akroot
3|🌰|Châtaigne,marron|செஸ்ட்நட்|chestnut
3|🟢|Petits pois|பட்டாணி|pattaani,peas
3|🟠|Papaye|பப்பாளி|pappaali,papaya
3|🟡|Goyave|கொய்யாப்பழம்|koyyaappazham,guava
3|🔴|Grenade|மாதுளை|maathulai,pomegranate
3|🟣|Betterave|பீட்ரூட்|beetroot
3|🥬|Chou|முட்டைக்கோஸ்|muttaikkos,cabbage
3|🤍|Chou-fleur|காலிஃபிளவர்|cauliflower
3|🌿|Haricots verts|பீன்ஸ்|beans
3|🍓|Framboise|ராஸ்பெர்ரி|raspberry
3|🫒|Olive|ஆலிவ்|olive
3|🥭|Mangue verte|மாங்காய்|maangaai,raw mango
4|🍆|Aubergine|கத்தரிக்காய்|kaththarikkaai,kathirikai,brinjal
4|🥔|Pomme de terre,patate|உருளைக்கிழங்கு|urulaikizhangu,urulaikilangu,potato
4|🥒|Concombre|வெள்ளரிக்காய்|vellarikkaai,vellarikai,cucumber
4|🥒|Courgette|சீமை சுரைக்காய்|seemai suraikkaai,zucchini
4|🎋|Canne à sucre|கரும்பு|karumbu,sugarcane
4|🌴|Datte|பேரீச்சம்பழம்|pereechampazham,dates
4|🟤|Tamarin|புளி|puli,tamarind
4|🟩|Gombo|வெண்டைக்காய்|vendaikkaai,okra,ladies finger
4|🥁|Pilon,drumstick,moringa|முருங்கைக்காய்|murungaikkaai,drumstick
4|🥒|Courge amère,margose|பாகற்காய்|paagarkaai,pavakkai,bitter gourd
4|🫚|Gingembre|இஞ்சி|inji,ginger
4|🌿|Menthe|புதினா|puthinaa,mint
4|🍃|Feuilles de curry|கறிவேப்பிலை|kariveppilai,curry leaves
4|🌱|Coriandre|கொத்தமல்லி|koththamalli,coriander
4|🥬|Épinards|பசலைக் கீரை|pasalai keerai,keerai,spinach
4|🌰|Amande|பாதாம்|baadhaam,badam,almond
5|🍈|Jacquier,jaque|பலாப்பழம்|palaappazham,palapazham,jackfruit
5|🍠|Patate douce|சர்க்கரைவள்ளிக் கிழங்கு|sarkkaraivalli kizhangu,sweet potato
5|🍌|Banane plantain|வாழைக்காய்|vaazhaikkaai,plantain
5|🍋|Citron vert|பச்சை எலுமிச்சை|pachai elumichai,lime
5|🥗|Radis|முள்ளங்கி|mullangi,radish
5|🌰|Noix de cajou|முந்திரிப் பருப்பு|munthiri paruppu,cashew
5|🥥|Noix de palmyre,fruit du palmier|நுங்கு|nungu,palm fruit
5|🧺|Récolte|அறுவடை|aruvadai,harvest
5|🥔|Sapotille|சப்போட்டா|sappottaa,chikoo
5|🍏|Pomme cannelle|சீத்தாப்பழம்|seeththaappazham,custard apple
6|🌱|Graine qui pousse,germe|முளை|mulai,sprout
6|🍷|Vendanges|திராட்சை அறுவடை|thiraatchai aruvadai,grape harvest
6|🧃|Fruit pressé|பழத்தைப் பிழிதல்|pazhaththai pizhithal,squeeze
7|🍎|Fruit défendu|தடை செய்யப்பட்ட பழம்|thadai seyyappatta pazham,forbidden fruit
7|🥕|Potager|காய்கறித் தோட்டம்|kaaykari thottam,vegetable garden
`},
{id:'objets', e:'🔑', fr:'Objets du quotidien', ta:'அன்றாடப் பொருட்கள்', ro:'andraada porutkal', words:`
1|🔑|Clé|சாவி|saavi,savi,key
1|🛏️|Lit|கட்டில்|kattil,bed
1|📖|Livre|புத்தகம்|puththagam,book
1|⚽|Ballon,balle|பந்து|panthu,ball
1|🎈|Ballon de baudruche|பலூன்|balloon
1|🧢|Casquette|தொப்பி|thoppi,cap
1|🚪|Porte|கதவு|kathavu,door
1|🕰️|Horloge,pendule|சுவர்க் கடிகாரம்|suvar kadigaaram,clock
1|🎁|Cadeau|பரிசு|parisu,gift
2|📱|Téléphone|போன்,கைபேசி|phone,kaipesi
2|📺|Télévision,télé|டிவி,தொலைக்காட்சி|tivi,tv,tholaikaatchi
2|☂️|Parapluie|குடை|kudai,umbrella
2|🪑|Chaise|நாற்காலி|naarkaali,narkali,chair
2|👓|Lunettes|கண்ணாடி|kannaadi,kannadi,glasses
2|🔨|Marteau|சுத்தியல்|suththiyal,hammer
2|🪜|Échelle|ஏணி|eni,ladder
2|🔦|Lampe de poche,lampe torche|டார்ச் லைட்|torch light
2|🧼|Savon|சோப்பு|soppu,soap
2|📷|Appareil photo|கேமரா|camera
2|💻|Ordinateur|கணினி|kanini,computer
2|🔔|Cloche|மணி|mani,bell
2|🧵|Fil et aiguille,aiguille|ஊசி நூல்|oosi nool,needle
2|👜|Sac à main,sac|கைப்பை|kaippai,handbag
2|🪙|Pièce de monnaie,pièce|நாணயம்,காசு|naanayam,kaasu,coin
2|🔒|Cadenas|பூட்டு|poottu,lock
2|🧹|Balai|துடைப்பம்|thudaippam,broom
3|⌚|Montre|கடிகாரம்|kadigaaram,kadikaram,watch
3|🪥|Brosse à dents|பல் துலக்கி,டூத் பிரஷ்|pal thulakki,toothbrush
3|🕯️|Bougie|மெழுகுவர்த்தி|mezhuguvarthi,meluguvarthi,candle
3|✂️|Ciseaux|கத்தரிக்கோல்|kaththarikkol,kathirikol,scissors
3|💡|Ampoule,lampe|விளக்கு,பல்பு|vilakku,bulb
3|🧺|Panier|கூடை|koodai,kudai,basket
3|🪮|Peigne|சீப்பு|seeppu,seepu,comb
3|🪁|Cerf-volant|பட்டம்|pattam,kite
3|🪣|Seau|வாளி|vaali,bucket
3|🔪|Couteau|கத்தி|kaththi,knife
3|🪞|Miroir|முகக்கண்ணாடி|mugakkannaadi,mirror
3|🧳|Valise|பெட்டி|petti,suitcase
3|🪢|Corde|கயிறு|kayiru,rope
3|🔗|Chaîne|சங்கிலி|sangili,chain
3|🧯|Extincteur|தீயணைப்பான்|theeyanaippaan,fire extinguisher
3|🔋|Pile,pile électrique|பேட்டரி|battery
3|🔌|Prise électrique,prise|பிளக்|plug
3|🪛|Tournevis|திருப்புளி|thiruppuli,screwdriver
3|🪚|Scie|ரம்பம்|rambam,saw
3|🧷|Épingle à nourrice|ஊக்கு|ookku,safety pin
3|💳|Carte bancaire|வங்கி அட்டை|vangi attai,bank card
3|💍|Bague|மோதிரம்|mothiram,ring
3|📿|Collier|கழுத்தணி,மாலை|kazhuththani,necklace
3|🪭|Éventail|விசிறி|visiri,fan
3|🖼️|Cadre photo|புகைப்படச் சட்டம்|pugaippada sattam,photo frame
3|🔍|Loupe|பூதக்கண்ணாடி|boothakkannaadi,magnifying glass
3|📢|Sifflet|விசில்|visil,whistle
3|🧺|Pince à linge|துணி கிளிப்|thuni clip,clothes peg
3|🌸|Parfum|வாசனைத் திரவியம்|vaasanai thiraviyam,perfume,sent
3|🧮|Calculatrice|கணிப்பான்|kanippaan,calculator
4|🧲|Aimant|காந்தம்|kaantham,kantham,magnet
4|🧭|Boussole|திசைகாட்டி|thisaikaatti,compass
4|🔭|Télescope|தொலைநோக்கி|tholainokki,telescope
4|🔬|Microscope|நுண்ணோக்கி|nunnokki,microscope
4|⏳|Sablier|மணல் கடிகாரம்|manal kadigaaram,hourglass
4|🪤|Piège à souris,tapette|எலிப்பொறி|elippori,mousetrap
4|⚖️|Balance|தராசு|tharaasu,scales
4|🧰|Boîte à outils|கருவிப் பெட்டி|karuvi petti,toolbox
4|🪝|Hameçon|தூண்டில்|thoondil,hook
4|📎|Trombone|காகிதப் பிடிப்பான்|paper clip
4|🔧|Clé à molette|ஸ்பானர்|spanner,wrench
4|🎒|Sac à dos,cartable|முதுகுப்பை|muthuguppai,backpack
4|🧨|Pétard|பட்டாசு|pattaasu,firecracker
4|💾|Clé USB|பென் டிரைவ்|pen drive,usb
4|👕|Cintre|ஹேங்கர்|hanger
4|🔐|Coffre-fort|பணப்பெட்டி|panappetti,safe
4|🟥|Rubik's cube|ரூபிக்ஸ் கியூப்|rubiks cube,rubik
5|🧿|Porte-bonheur|அதிர்ஷ்டப் பொருள்|athirshta porul,lucky charm
5|🕹️|Manette de jeu|கேம் கண்ட்ரோலர்|game controller,joystick
5|📡|Antenne parabolique|டிஷ் ஆண்டெனா|dish antenna
5|🎚️|Télécommande|ரிமோட்|remote
5|🪔|Lanterne|லாந்தர் விளக்கு|laanthar vilakku,lantern
5|🧲|Fer à cheval|குதிரை லாடம்|kuthirai laadam,horseshoe
5|⚙️|Engrenage|பற்சக்கரம்|parchakkaram,gear
5|📎|Agrafeuse|ஸ்டேப்லர்|stapler
5|🎶|Boîte à musique|இசைப் பெட்டி|isai petti,music box
6|🗝️|Passe-partout|எல்லாப் பூட்டுக்கும் சாவி|master key
6|📦|Colis|பார்சல்|parcel,package
6|🧩|Pièce manquante|காணாமல் போன துண்டு|missing piece
7|♻️|Recyclage|மறுசுழற்சி|marusuzharchi,recycling
7|🛠️|Bricolage|கைவேலை|kaivelai,diy
`},
{id:'metiers', e:'👩‍⚕️', fr:'Métiers', ta:'தொழில்கள்', ro:'thozhilgal', words:`
1|👨‍🌾|Jardinier|தோட்டக்காரர்|thottakkaarar,gardener
2|👩‍🎨|Peintre,artiste|ஓவியர்|oviyar,painter
2|🧑‍🍳|Boulanger|ரொட்டி சுடுபவர்,பேக்கர்|baker
2|🚌|Chauffeur de bus|பேருந்து ஓட்டுநர்|perunthu ottunar,bus driver
2|🎣|Pêcheur|மீனவர்|meenavar,fisherman
2|💂|Soldat,militaire|படைவீரர்|padaiveerar,soldier
2|👩‍⚕️|Infirmière,infirmier|செவிலியர்,நர்ஸ்|seviliyar,nurse
3|👮|Policier,police|போலீஸ்,காவலர்|police,kaavalar
3|🧑‍⚕️|Docteur,médecin|மருத்துவர்,டாக்டர்|maruththuvar,maruthuvar,doctor
3|🧑‍🍳|Cuisinier|சமையல்காரர்|samayalkaarar,samayalkarar,cook
3|👷|Maçon,ouvrier|கொத்தனார்|koththanaar,mason
3|🪚|Menuisier,charpentier|தச்சர்|thachar,carpenter
3|🧵|Couturier,tailleur|தையல்காரர்|thaiyalkaarar,tailor
3|📸|Photographe|புகைப்படக்காரர்|pugaippadakkaarar,photographer
3|🎹|Musicien|இசைக்கலைஞர்|isaikkalaignar,musician
3|💃|Danseur,danseuse|நடனக் கலைஞர்|nadana kalaignar,dancer
3|🎬|Acteur,actrice,comédien|நடிகர்|nadigar,actor
3|🛒|Vendeur,marchand|வியாபாரி,கடைக்காரர்|viyaabaari,kadaikkaarar,seller
3|🚕|Chauffeur de taxi|டாக்ஸி ஓட்டுநர்|taxi ottunar,taxi driver
3|🧹|Agent d'entretien,balayeur|துப்புரவுப் பணியாளர்|thuppuravu paniyaalar,cleaner
3|🐄|Vétérinaire|கால்நடை மருத்துவர்|kaalnadai maruththuvar,vet
3|🛵|Livreur|டெலிவரி பையன்|delivery paiyan,delivery boy
4|🧑‍🏫|Professeur,prof,maître,maîtresse|ஆசிரியர்,டீச்சர்|aasiriyar,asiriyar,teacher
4|🧑‍🚒|Pompier|தீயணைப்பு வீரர்|theeyanaippu veerar,fireman
4|🧑‍🌾|Agriculteur,fermier,paysan|விவசாயி|vivasaayi,vivasayi,farmer
4|🧑‍✈️|Pilote|விமானி,பைலட்|vimaani,vimani,pilot
4|💇|Coiffeur|முடிதிருத்துபவர்,பார்பர்|barber,mudithiruthubavar
4|🧑‍🚀|Astronaute|விண்வெளி வீரர்|vinveli veerar,astronaut
4|🎤|Chanteur|பாடகர்|paadagar,padagar,singer
4|🔧|Plombier|குழாய் பழுதுபார்ப்பவர்|plumber
4|💡|Électricien|மின்பணியாளர்|minpaniyaalar,electrician
4|👨‍🔬|Scientifique,chercheur|விஞ்ஞானி|vignaani,scientist
4|👨‍💻|Informaticien,programmeur|கணினி பொறியாளர்|kanini poriyaalar,programmer
4|🕵️|Détective|துப்பறிவாளர்|thuppparivaalar,detective
4|🤹|Jongleur|வித்தைக்காரர்|viththaikkaarar,juggler
4|🪄|Prestidigitateur,illusionniste|மாயவித்தைக்காரர்|maayaviththaikkaarar,magician
4|🧑‍🏭|Forgeron|கொல்லர்|kollar,blacksmith
4|🏺|Potier|குயவர்|kuyavar,potter
4|💍|Bijoutier,orfèvre|பொற்கொல்லர்|porkollar,goldsmith
4|🧺|Blanchisseur|சலவைத் தொழிலாளி|salavai thozhilaali,washerman
4|🍽️|Serveur,serveuse|பரிமாறுபவர்|parimaarubavar,waiter
4|✈️|Hôtesse de l'air,steward|விமானப் பணிப்பெண்|vimaana panippen,air hostess
4|🤿|Plongeur|ஆழ்கடல் நீச்சல்காரர்|aazhkadal neechalkaarar,diver
4|🥛|Laitier|பால்காரர்|paalkaarar,milkman
4|💐|Fleuriste|பூக்காரர்|pookkaarar,florist
4|🔪|Boucher|கசாப்புக்காரர்|kasaappukkaarar,butcher
4|📖|Pasteur|போதகர்|pothagar,pastor
5|🧑‍⚖️|Juge|நீதிபதி|neethipathi,nithipathi,judge
5|🧑‍🔧|Mécanicien|மெக்கானிக்|mechanic,mekanik
5|🦷|Dentiste|பல் மருத்துவர்|pal maruththuvar,dentist
5|📮|Facteur|தபால்காரர்|thabaalkaarar,thabalkarar,postman
5|📰|Journaliste|பத்திரிகையாளர்|paththirigaiyaalar,journalist
5|🏗️|Architecte|கட்டிடக் கலைஞர்|kattida kalaignar,architect
5|✍️|Écrivain,auteur|எழுத்தாளர்|ezhuththaalar,writer
5|💊|Pharmacien|மருந்தாளர்|marunthaalar,pharmacist
5|🏦|Banquier|வங்கியாளர்|vangiyaalar,banker
5|👩‍💼|Secrétaire|செயலாளர்|seyalaalar,secretary
5|📚|Bibliothécaire|நூலகர்|noolagar,librarian
5|🚦|Agent de circulation|போக்குவரத்துக் காவலர்|pokkuvaraththu kaavalar,traffic police
5|🛟|Maître-nageur,sauveteur|உயிர்காப்பாளர்|uyirkaappaalar,lifeguard
5|🪖|Garde du corps|மெய்க்காப்பாளர்|meykkaappaalar,bodyguard
5|🧗|Guide de montagne|மலை வழிகாட்டி|malai vazhikaatti,mountain guide
5|👞|Cordonnier|செருப்புத் தைப்பவர்|seruppu thaippavar,cobbler
5|🐍|Charmeur de serpents|பாம்பாட்டி|paambaatti,snake charmer
6|⚖️|Avocate,avocat au tribunal|வழக்கறிஞர்|vazhakkarignar,lawyer
6|🗳️|Maire|மேயர்|mayor
6|🧮|Comptable|கணக்காளர்|kanakkaalar,accountant
6|🌐|Traducteur,interprète|மொழிபெயர்ப்பாளர்|mozhipeyarppaalar,translator
6|🎻|Chef d'orchestre|இசைக்குழு நடத்துநர்|isaikkuzhu nadaththunar,conductor
6|🧑‍🏫|Directeur d'école|தலைமை ஆசிரியர்|thalaimai aasiriyar,headmaster
6|📹|Youtubeur|யூடியூபர்|youtuber
7|🏛️|Archéologue|தொல்லியலாளர்|tholliyalaalar,archaeologist
7|🌦️|Météorologue|வானிலை ஆய்வாளர்|vaanilai aayvaalar,meteorologist
7|🧠|Psychologue|உளவியலாளர்|ulaviyalaalar,psychologist
8|🤝|Diplomate|தூதர்|thoothar,diplomat
8|📈|Économiste|பொருளாதார நிபுணர்|porulaathaara nipunar,economist
`},
{id:'sports', e:'⚽', fr:'Sports', ta:'விளையாட்டு', ro:'vilaiyaattu', words:`
1|🤾|Saut,sauter|குதித்தல்|kuthiththal,jump
2|⚽|Football,foot|கால்பந்து|kaalpanthu,kalpanthu,football
2|🏓|Ping-pong,tennis de table|டேபிள் டென்னிஸ்|table tennis
2|⛷️|Ski|பனிச்சறுக்கு|panicharukku,skiing
2|🏐|Volley,volley-ball|கைப்பந்து|kaippanthu,volleyball
2|🥋|Karaté|கராத்தே|karate
2|🛹|Skateboard,skate|ஸ்கேட்போர்டு|skateboard
2|🏄|Surf|அலைச்சறுக்கு|alaicharukku,surfing
2|🏇|Équitation|குதிரையேற்றம்|kuthiraiyetram,horse riding
3|🏏|Cricket|கிரிக்கெட்|cricket,kirikket
3|🏊|Natation|நீச்சல்|neechal,nichal,swimming
3|🚴|Cyclisme,vélo|சைக்கிள் ஓட்டுதல்,சைக்கிள்|cycle,cycling
3|🏀|Basket,basketball|கூடைப்பந்து|koodaipanthu,basketball
3|🎾|Tennis|டென்னிஸ்|tennis
3|🏉|Rugby|ரக்பி|rugby
3|⛳|Golf|கோல்ஃப்|golf
3|🏒|Hockey|ஹாக்கி|hockey
3|⛸️|Patinage|பனிச்சறுக்கு நடனம்|ice skating
3|🤿|Plongée|ஆழ்கடல் நீச்சல்|aazhkadal neechal,diving
3|🎳|Bowling|பவுலிங்|bowling
3|🏋️|Haltérophilie,musculation|பளு தூக்குதல்|palu thookkuthal,weightlifting
3|🤺|Escrime|வாள்வீச்சு|vaalveechu,fencing
3|🚣|Aviron|துடுப்புப் படகோட்டம்|thuduppu padagottam,rowing
3|🥅|Gardien de but|கோல் கீப்பர்|goalkeeper
3|🏆|Coupe,trophée|வெற்றிக் கோப்பை|vetri koppai,trophy
3|🥇|Médaille d'or,médaille|தங்கப் பதக்கம்|thanga pathakkam,gold medal
3|🤸|Trampoline|ட்ராம்போலின்|trampoline
3|⭕|Cerceau|வளையம்|valaiyam,hula hoop
4|🏸|Badminton|பூப்பந்து,பேட்மிண்டன்|pooppanthu,badminton
4|🥊|Boxe|குத்துச்சண்டை|kuththuchandai,boxing
4|🏃|Course,course à pied|ஓட்டம்|ottam,running
4|♟️|Échecs|சதுரங்கம்|chathurangam,sathurangam,chess
4|🏹|Tir à l'arc|வில்வித்தை|vilviththai,vilvithai,archery
4|🧘|Yoga|யோகா|yoga
4|🤼|Lutte|மல்யுத்தம்|malyuththam,wrestling
4|🧗|Escalade|மலையேற்றம்|malaiyetram,climbing
4|🏃|Marathon|மாரத்தான்|marathon
4|🤸|Saut en hauteur|உயரம் தாண்டுதல்|uyaram thaanduthal,high jump
4|🪢|Tir à la corde|கயிறு இழுத்தல்|kayiru izhuththal,tug of war
4|🪂|Parachutisme,parachute|பாராசூட்|parachute
4|🎯|Fléchettes|டார்ட்ஸ்|darts
4|🛼|Roller,patins à roulettes|ரோலர் ஸ்கேட்டிங்|roller skating
4|🟨|Carton jaune|மஞ்சள் அட்டை|manjal attai,yellow card
4|🚩|Arbitre|நடுவர்|naduvar,referee
4|🥋|Judo|ஜூடோ|judo
4|⚾|Baseball|பேஸ்பால்|baseball
4|🛍️|Course en sac|சாக்கு ஓட்டம்|saakku ottam,sack race
5|🤸|Gymnastique|ஜிம்னாஸ்டிக்ஸ்|gymnastics
5|🏑|Silambam,combat au bâton|சிலம்பம்|silambam
5|🤾|Kho-kho|கோ-கோ|kho kho
5|🎲|Carrom|கேரம்|carrom
5|🏁|Ligne d'arrivée|இறுதிக் கோடு|iruthi kodu,finish line
5|🥈|Podium|வெற்றி மேடை|vetri medai,podium
5|🤽|Water-polo|நீர்ப் பந்தாட்டம்|neer panthaattam,water polo
5|⚽|Penalty,tir au but|பெனால்டி|penalty
5|🏏|Six au cricket,sixer|சிக்ஸர்|sixer
5|🥄|Course cuillère-citron|எலுமிச்சை கரண்டி ஓட்டம்|elumichchai karandi ottam,lemon spoon race
5|🤼|Sumo|சுமோ|sumo
5|🏏|Gilli-danda|கில்லி தாண்டு|gilli thaandu,gilli
6|🤼|Kabaddi|கபடி|kabadi,kabaddi
6|🤝|Esprit d'équipe,fair-play|அணி உணர்வு|ani unarvu,team spirit
6|🥵|Échauffement|உடற்பயிற்சி தொடக்கம்|warm up
6|🏟️|Jeux olympiques|ஒலிம்பிக் போட்டிகள்|olympic pottigal,olympics
6|⏱️|Record du monde,record|உலக சாதனை|ulaga saathanai,world record
7|😤|Mauvais perdant|தோல்வியை ஏற்காதவர்|tholviyai erkaathavar,sore loser
7|🔁|Match nul|சமநிலை|samanilai,draw
8|💪|Dépassement de soi|தன்னை வெல்லுதல்|thannai velluthal,surpass oneself
`},
{id:'personnages', e:'🦸', fr:'Personnages', ta:'கதாபாத்திரங்கள்', ro:'kathaapaaththirangal', words:`
1|👻|Fantôme|பேய்|pei,pey,ghost
1|👼|Ange|தேவதூதன்|thevathoothan,angel
1|🧒|Enfant|பிள்ளை,சிறுவன்|pillai,siruvan,child
2|👑|Roi|ராஜா,அரசன்|raja,raaja,arasan,king
2|👸|Princesse|இளவரசி|ilavarasi,princess
2|🤡|Clown|கோமாளி|komaali,komali,joker
2|🤖|Robot|ரோபோ,இயந்திர மனிதன்|robo,robot
2|🤴|Prince|இளவரசன்|ilavarasan,prince
2|👸|Reine|ராணி,அரசி|raani,arasi,queen
2|🧚|Fée|தேவதை|thevathai,fairy
2|🐉|Dragon|டிராகன்|dragon
2|🦄|Licorne|யூனிகார்ன்|unicorn
2|🤠|Cow-boy|கௌபாய்|cowboy
2|⛄|Bonhomme de neige|பனிமனிதன்|panimanithan,snowman
2|💀|Squelette|எலும்புக்கூடு|elumbukkoodu,skeleton
3|🧙|Sorcier,magicien|மந்திரவாதி|manthiravaathi,manthiravathi,magician
3|🧛|Vampire|ரத்தக் காட்டேரி,வாம்பயர்|vampire,raththa kaatteri
3|🦸|Super-héros|சூப்பர் ஹீரோ|superhero,super hero
3|🎅|Père Noël|கிறிஸ்துமஸ் தாத்தா|christmas thaathaa,christmas thatha,santa
3|🏴‍☠️|Pirate|கடற்கொள்ளையன்|kadarkollaiyan,pirate
3|🧜|Sirène|கடல்கன்னி|kadalkanni,mermaid
3|👽|Extraterrestre,alien|வேற்றுகிரகவாசி|vetrugragavaasi,alien
3|🧟|Zombie|ஜாம்பி|zombie
3|👹|Monstre,ogre|அரக்கன்,ராட்சசன்|arakkan,raatchasan,monster
3|🧝|Elfe,lutin|குட்டிச்சாத்தான்|kuttichaaththaan,elf
3|⚔️|Chevalier|வீரன்|veeran,knight
3|🧌|Géant|ராட்சதன்|raatchathan,giant
3|🧙‍♀️|Sorcière|சூனியக்காரி|sooniyakkaari,witch
3|🏹|Archer,Robin des Bois|வில்லாளி|villaali,archer
3|🦹|Méchant,voleur masqué|வில்லன்|villain
3|🕷️|Homme-araignée,Spider-Man|ஸ்பைடர்மேன்|spiderman
3|🦇|Batman|பேட்மேன்|batman
3|🦸‍♂️|Superman|சூப்பர்மேன்|superman
4|🧞|Génie|பூதம்|pootham,putham,genie
4|🥷|Ninja|நிஞ்ஜா|ninja
4|🧔|Homme des cavernes|குகை மனிதன்|kugai manithan,caveman
4|🤖|Cyborg|இயந்திர மனிதன்|iyanthira manithan,cyborg
4|🧞‍♂️|Aladin|அலாவுதீன்|alavudeen,aladdin
4|🧜‍♂️|Dieu de la mer,Neptune,Poséidon|கடல் தெய்வம்|kadal theyvam,sea god
4|🧑‍🎄|Lutin du Père Noël|கிறிஸ்துமஸ் குட்டி உதவியாளர்|christmas elf
4|🤥|Pinocchio|பினோக்கியோ|pinocchio
4|👠|Cendrillon|சிண்ட்ரெல்லா|cinderella
4|🐺|Loup-garou|ஓநாய் மனிதன்|onaai manithan,werewolf
4|👧|Petit Chaperon rouge|சிவப்புக் குல்லாய்ச் சிறுமி|sivappu kullaai sirumi,chaperon rouge,little red riding hood
4|🦍|Tarzan|டார்சான்|tarzan
4|💚|Hulk|ஹல்க்|hulk
5|🏺|Momie|மம்மி|mummy
5|🗡️|Gladiateur|கிளாடியேட்டர்|gladiator
5|👳|Maharaja|மகாராஜா|maharaja
5|🧓|Thiruvalluvar|திருவள்ளுவர்|thiruvalluvar
5|👵|Avvaiyar|ஔவையார்|avvaiyaar,auvaiyar
5|🦸‍♀️|Héroïne|கதாநாயகி|kathaanaayagi,heroine
5|🤴|Le Petit Prince|குட்டி இளவரசன்|kutti ilavarasan,little prince
5|🧚|Fée Clochette|டிங்கர் பெல்|tinker bell,clochette
6|🎭|Double,sosie|இரட்டை வேடம்|irattai vedam,double role
6|🕴️|Espion,agent secret|உளவாளி|ulavaali,spy
6|🧑‍🎤|Rock star,vedette|சூப்பர் ஸ்டார்|superstar
6|👤|Inconnu,étranger|அந்நியன்|anniyan,stranger
6|🤔|Tenali Raman|தெனாலி ராமன்|tenali raman,thenaali raaman
6|✒️|Bharathiyar|பாரதியார்|bharathiyar,bharathi
7|🦸|Héros du quotidien|அன்றாட நாயகன்|andraada naayagan,everyday hero
7|👥|Ombre,silhouette|நிழல்|nizhal,shadow
7|👑|Raja Raja Chola|ராஜராஜ சோழன்|rajaraja chozhan,raja raja cholan
8|🎭|Hypocrite|வேடதாரி|vedathaari,hypocrite
`},
{id:'transports', e:'🚗', fr:'Transports', ta:'வாகனங்கள்', ro:'vaaganangal', words:`
1|🚗|Voiture|கார்|car,kaar
1|⛵|Voilier|பாய்மரப் படகு|paaymara padagu,sailboat
1|🚕|Taxi|டாக்ஸி|taxi
2|🚌|Bus|பஸ்,பேருந்து|bus,perunthu
2|✈️|Avion|விமானம்|vimaanam,vimanam,flight,plane
2|🚲|Vélo,bicyclette|சைக்கிள்,மிதிவண்டி|cycle,mithivandi
2|🚆|Train|ரயில்|rayil,train
2|🚀|Fusée|ராக்கெட்|rocket
2|🚚|Camion|லாரி|laari,lari,lorry,truck
2|🚓|Voiture de police|போலீஸ் வண்டி|police vandi,police car
2|🚒|Camion de pompiers|தீயணைப்பு வண்டி|theeyanaippu vandi,fire engine
2|🛴|Trottinette|ஸ்கூட்டர் பலகை|kick scooter
2|🚇|Métro|மெட்ரோ ரயில்|metro
2|🚤|Bateau à moteur,hors-bord|மோட்டார் படகு|motor padagu,speedboat
2|🛞|Roue|சக்கரம்|sakkaram,wheel
2|🚦|Feu tricolore,feu rouge|போக்குவரத்து விளக்கு|pokkuvaraththu vilakku,signal,traffic light
2|🏎️|Voiture de course|பந்தயக் கார்|panthaya kaar,race car
3|🚢|Paquebot,bateau,navire|கப்பல்|kappal,ship
3|🛶|Barque,canoë|படகு|padagu,padaku,boat
3|🚁|Hélicoptère|ஹெலிகாப்டர்|helicopter
3|🏍️|Moto|பைக்,மோட்டார் சைக்கிள்|bike,motorcycle
3|🚑|Ambulance|ஆம்புலன்ஸ்|ambulance
3|🚜|Tracteur|டிராக்டர்|tractor
3|🛵|Scooter|ஸ்கூட்டர்|scooter
3|🚋|Tramway,tram|டிராம்|tram
3|🚠|Téléphérique|கம்பிவட ஊர்தி|kambivada oorthi,cable car
3|🛷|Luge,traîneau|பனிச்சறுக்கு வண்டி|sledge
3|🛸|Soucoupe volante,ovni|பறக்கும் தட்டு|parakkum thattu,ufo
3|🐂|Char à bœufs|மாட்டு வண்டி|maattu vandi,bullock cart
3|🚐|Camping-car,caravane|கேரவன்|caravan
3|⚓|Ancre|நங்கூரம்|nangooram,anchor
3|⛽|Station-service|பெட்ரோல் பங்க்|petrol bunk,petrol station
3|🛣️|Autoroute|நெடுஞ்சாலை|nedunchaalai,highway
3|🚧|Travaux,chantier|சாலைப் பணி|saalai pani,road work
3|🌊|Sous-marin|நீர்மூழ்கிக் கப்பல்|neermoozhgi kappal,submarine
4|🛺|Rickshaw,tuk-tuk|ஆட்டோ|auto
4|🎈|Montgolfière|வெப்பக்காற்று பலூன்|balloon,veppakkaatru balloon
4|🚛|Camion-citerne|டேங்கர் லாரி|tanker lorry
4|🛻|Pick-up|பிக்அப் வண்டி|pickup
4|🚟|Train suspendu,monorail|மோனோ ரயில்|monorail
4|🛥️|Yacht|சொகுசுப் படகு|sogusu padagu,yacht
4|🐎|Calèche,charrette à cheval|குதிரை வண்டி|kuthirai vandi,horse cart
4|🚂|Locomotive à vapeur|நீராவி இன்ஜின்|neeraavi engine,steam engine
4|🛩️|Planeur,petit avion|சிறு விமானம்|siru vimaanam,glider
4|🚲|Tandem|இருவர் மிதிவண்டி|iruvar mithivandi,tandem
4|🦽|Fauteuil roulant|சக்கர நாற்காலி|sakkara naarkaali,wheelchair
4|🛗|Ascenseur|மின்தூக்கி,லிஃப்ட்|minthookki,lift
4|🪜|Escalator,escalier roulant|நகரும் படிக்கட்டு|nagarum padikkattu,escalator
4|🚜|Bulldozer|ஜேசிபி|jcb,bulldozer
4|🚚|Dépanneuse|இழுவை வண்டி|izhuvai vandi,tow truck
4|🚌|Bus à impériale|இரட்டை அடுக்குப் பேருந்து|irattai adukku perunthu,double decker
5|🚥|Passage à niveau|ரயில்வே கேட்|railway gate,level crossing
5|🅿️|Parking|வாகன நிறுத்துமிடம்|vaagana niruththumidam,parking
5|🚏|Arrêt de bus|பேருந்து நிறுத்தம்|perunthu niruththam,bus stop
5|🚨|Embouteillage|போக்குவரத்து நெரிசல்|pokkuvaraththu nerisal,traffic jam
5|🛂|Contrôle des passeports,douane|பாஸ்போர்ட் சோதனை|passport sothanai,customs
5|🎫|Billet de train,ticket|பயணச்சீட்டு|payanacheettu,ticket
5|🛟|Bouée de sauvetage|உயிர்காப்பு வளையம்|uyirkaappu valaiyam,lifebuoy
5|🚀|Navette spatiale|விண்கலம்|vinkalam,space shuttle
5|🚤|Jet-ski|ஜெட் ஸ்கீ|jet ski
6|🧳|Excès de bagages|அதிக சுமை|athiga sumai,excess baggage
6|🔧|Panne de voiture,panne|வண்டி பழுது|vandi pazhuthu,breakdown
6|⛽|Panne d'essence|பெட்ரோல் தீர்ந்தது|petrol theernthathu,out of fuel
6|🚗|Covoiturage|பகிர்ந்து பயணம்|pagirnthu payanam,carpool
7|🧭|Itinéraire,trajet|பயண வழி|payana vazhi,route
7|🤢|Mal des transports|பயண வாந்தி|payana vaanthi,motion sickness
7|🛬|Atterrissage forcé|அவசர தரையிறக்கம்|avasara tharaiyirakkam,emergency landing
8|⏰|Décalage horaire|நேர மாறுபாட்டுச் சோர்வு|jet lag
`},
{id:'films', e:'🎬', fr:'Films tamouls', ta:'தமிழ் படங்கள்', ro:'thamizh padangal', words:`
5|🕶️|Baasha|பாட்ஷா|baasha,basha,batsha
5|🤖|Enthiran|எந்திரன்|enthiran,endhiran,robot
5|🔪|Kaththi|கத்தி|kaththi,kathi
5|🔫|Vikram|விக்ரம்|vikram
5|🤼|Ghilli|கில்லி|ghilli,gilli
5|🌹|Roja|ரோஜா|roja
5|🎓|Master|மாஸ்டர்|master
5|🦁|Singam|சிங்கம்|singam
5|🐅|Puli|புலி|puli
5|🧨|Thuppakki|துப்பாக்கி|thuppaakki,thuppakki
5|🥛|Annamalai|அண்ணாமலை|annaamalai,annamalai
5|⛓️|Kaithi|கைதி|kaithi
6|👑|Ponniyin Selvan|பொன்னியின் செல்வன்|ponniyin selvan,ps
6|⚽|Bigil|பிகில்|bigil
6|🦁|Leo|லியோ|leo
6|🕺|Muthu|முத்து|muthu
6|🎭|Anniyan|அந்நியன்|anniyan,aniyan
6|🔐|Jailer|ஜெயிலர்|jailer
6|🪄|Mersal|மெர்சல்|mersal
6|🔥|Kabali|கபாலி|kabali
6|⚡|Sivaji|சிவாஜி|sivaji
6|🐘|Kumki|கும்கி|kumki
6|🏹|Baahubali|பாகுபலி|baahubali,bahubali
6|🌊|Dasavatharam|தசாவதாரம்|dasaavathaaram,dasavatharam
6|👻|Chandramukhi|சந்திரமுகி|chandramukhi
6|🚕|Padayappa|படையப்பா|padaiyappa,padayappa
6|🧒|Anjali|அஞ்சலி|anjali
6|👴|Indian|இந்தியன்|indian
6|📝|Ghajini|கஜினி|gajini,ghajini
6|👮|Theri|தெறி|theri
6|😎|Petta|பேட்ட|petta,pettai
6|💃|Kadhalan|காதலன்|kaathalan,kadhalan
7|🎻|Thalapathi|தளபதி|thalapathi
7|🌧️|Mouna Ragam|மௌன ராகம்|mouna raagam
7|🪙|Nayakan|நாயகன்|naayagan,nayakan
7|🎓|Nanban|நண்பன்|nanban
7|✈️|Soorarai Pottru|சூரரைப் போற்று|soorarai potru,soorarai pottru
7|🐘|Vaaranam Aayiram|வாரணம் ஆயிரம்|vaaranam aayiram
7|🔥|Asuran|அசுரன்|asuran
`},
{id:'culture', e:'🪔', fr:'Culture tamoule', ta:'தமிழ் கலாச்சாரம்', ro:'thamizh kalaachaaram', words:`
2|🪔|Lampe à huile|விளக்கு,குத்துவிளக்கு|vilakku,kuthuvilakku
2|🥁|Tambour|மேளம்|melam,meelam,drum
2|🥥|Offrande de noix de coco|தேங்காய் உடைத்தல்|thengaai udaiththal,coconut offering
3|🥻|Sari|சேலை,புடவை|selai,saree,pudavai
3|🛕|Temple|கோவில்|kovil,koyil,temple
3|🪷|Lotus,fleur de lotus|தாமரை|thaamarai,thamarai,lotus
3|🌴|Palmier|பனை மரம்|panai maram,panai
3|🐘|Éléphant du temple|கோயில் யானை|koyil yaanai,temple elephant
3|🔔|Cloche du temple|கோயில் மணி|koyil mani,temple bell
3|🍌|Feuille de bananier|வாழை இலை|vaazhai ilai,banana leaf
3|👳|Turban|தலைப்பாகை|thalaippaagai,turban
3|🪘|Mridangam|மிருதங்கம்|miruthangam,mridangam
3|🎺|Nadaswaram|நாதஸ்வரம்|naathaswaram,nadaswaram
4|🌸|Kolam|கோலம்|kolam,rangoli
4|🍲|Pongal|பொங்கல்|pongal
4|🩳|Veshti,dhoti|வேட்டி|vetti,veshti,dhoti
4|✋|Henné,mehndi|மருதாணி|maruthaani,henna
4|📿|Bracelets,bangles|வளையல்|valaiyal,bangles
4|🦶|Bracelet de cheville|கொலுசு|kolusu,anklet
4|🛕|Gopuram,tour du temple|கோபுரம்|gopuram
4|🚩|Char de temple,ther|தேர்|ther,temple chariot
4|🌾|Rizière|வயல்|vayal,paddy field
4|🪔|Karthigai Deepam,fête des lampes|கார்த்திகை தீபம்|kaarththigai theepam,karthigai deepam
4|🩳|Lungi|லுங்கி|lungi
4|☕|Café filtre|ஃபில்டர் காபி|filter kaapi,filter coffee
5|💃|Bharatanatyam|பரதநாட்டியம்|bharathanaattiyam,bharathanatyam,bharatanatyam
5|🐂|Jallikattu|ஜல்லிக்கட்டு|jallikattu,jallikkattu
5|🎆|Deepavali,Diwali|தீபாவளி|deepavali,dipavali,diwali
5|🌼|Jasmin,guirlande de jasmin|மல்லிகைப்பூ,மல்லிகை|malligai,malligaipoo,jasmine
5|💒|Mariage|கல்யாணம்,திருமணம்|kalyaanam,kalyanam,thirumanam
5|🔴|Pottu,bindi|பொட்டு|pottu,bindi
5|🎭|Kathakali|கதகளி|kathakali
5|🥁|Parai|பறை|parai
5|🪆|Golu,poupées de Navaratri|கொலு|golu,kolu
5|🏺|Pot en terre,pot de Pongal|மண்பானை|manpaanai,clay pot
5|🌿|Guirlande de feuilles de manguier|மாவிலைத் தோரணம்|maavilai thoranam,thoranam
5|🪙|Étrennes du Nouvel An|கைவிசேஷம்|kaivisesham,new year gift
5|🎉|Nouvel An tamoul,Puthandu|தமிழ்ப் புத்தாண்டு|thamizh puththaandu,puthandu
5|🔥|Feu de Bhogi|போகி|bhogi,pogi
5|🐓|Combat de coqs|சேவல் சண்டை|seval sandai,cock fight
5|👗|Pattu pavadai|பட்டுப் பாவாடை|pattu paavaadai,pattu pavadai
5|🐄|Mattu Pongal|மாட்டுப் பொங்கல்|maattu pongal
6|💍|Thali|தாலி|thaali,thali
6|🎶|Veena|வீணை|veenai,veena
6|📜|Thirukkural|திருக்குறள்|thirukkural
6|🏛️|Temple de Madurai,Meenakshi|மதுரை மீனாட்சி கோயில்|madurai meenaatchi koyil,meenakshi temple
6|🎶|Musique carnatique|கர்நாடக இசை|karnaadaga isai,carnatic music
6|🙏|Bénédiction des aînés|பெரியோர் ஆசீர்வாதம்|periyor aaseervaatham,blessing
6|🤲|Hospitalité|விருந்தோம்பல்|virunthombal,hospitality
6|💃|Karagattam|கரகாட்டம்|karagaattam,karagattam
6|👏|Kummi|கும்மி|kummi
6|🏺|Uriyadi|உறியடி|uriyadi,uri adi
6|🧣|Oyilattam|ஒயிலாட்டம்|oyilaattam
7|🗣️|Langue maternelle|தாய்மொழி|thaaymozhi,mother tongue
7|🌍|Diaspora|புலம்பெயர்ந்தோர்|pulampeyarnthor,diaspora
8|🧬|Héritage culturel,patrimoine|பண்பாட்டு மரபு|panpaattu marabu,heritage
8|🕰️|Tradition|பாரம்பரியம்|paarambariyam,tradition
`},
{id:'expressions', e:'💬', fr:'Expressions', ta:'சொற்றொடர்கள்', ro:'sotrodargal', words:`
4|🎂|Joyeux anniversaire|பிறந்தநாள் வாழ்த்துக்கள்|piranthanaal vaazhthukkal,happy birthday
4|🙏|Bonjour,vanakkam|வணக்கம்|vanakkam
4|👋|Au revoir|போய் வருகிறேன்|poy varugiren,poittu varen,goodbye
4|🙏|Merci|நன்றி|nandri,thanks
4|🤫|Chut,silence|அமைதி|amaithi,silence
4|🌙|Bonne nuit|இனிய இரவு|iniya iravu,good night
4|🍽️|Bon appétit|நன்றாகச் சாப்பிடுங்கள்|nandraaga saappidungal,bon appetit
5|😴|Faire la sieste,sieste|குட்டித் தூக்கம்|kutti thookkam,nap
5|⏰|En retard|தாமதம்,லேட்|thaamatham,thamatham,late
5|💔|Cœur brisé|உடைந்த இதயம்|udaintha idhayam,broken heart
5|🎄|Joyeux Noël|கிறிஸ்துமஸ் வாழ்த்துகள்|christmas vaazhththugal,merry christmas
5|🍀|Bonne chance|நல்வாழ்த்துகள்|nalvaazhththugal,good luck
5|🥱|Mort de fatigue|களைப்பில் சோர்ந்து போதல்|kalaippil sornthu pothal,dead tired
5|🤐|Bouche cousue|வாயை மூடிக்கொள்|vaayai moodikkol,lips sealed
5|🙈|Fermer les yeux|கண்ணை மூடு|kannai moodu,close eyes
5|🏃|Prendre ses jambes à son cou|தலைதெறிக்க ஓடு|thalaitherikka odu,run away
5|😡|Rouge de colère|கோபத்தில் சிவந்த முகம்|kobaththil sivantha mugam,red with anger
5|🐟|Poisson d'avril|ஏப்ரல் முட்டாள்|april muttaal,april fool
6|😍|Coup de foudre|முதல் பார்வையில் காதல்|mudhal paarvaiyil kaadhal,love at first sight
6|😂|Éclater de rire|வாய்விட்டுச் சிரி|vaaivittu siri
6|🐢|Lent comme une tortue|ஆமை வேகம்|aamai vegam,amai vegam
6|🦊|Rusé comme un renard|நரித் தந்திரம்|nari thanthiram
6|🛌|Dormir comme un bébé|குழந்தை போல் தூங்கு|kuzhanthai pol thoongu
6|🐓|Se lever avec les poules|கோழி கூவும் முன் எழு|kozhi koovum mun ezhu,early bird
6|🐺|Avoir une faim de loup|பயங்கர பசி|bayangara pasi,very hungry
6|🐘|Mémoire d'éléphant|யானை நினைவாற்றல்|yaanai ninaivaatral,elephant memory
6|🐜|Avoir des fourmis dans les jambes|கால் மரத்துப் போதல்|kaal maraththu pothal,pins and needles
6|🐱|Donner sa langue au chat|விடை தெரியாமல் விட்டுவிடு|give up guessing
6|☁️|Être dans les nuages,tête en l'air|பகல் கனவு காணுதல்|pagal kanavu kaanuthal,daydream
6|🌙|Être dans la lune|கவனம் இல்லாமல் இருத்தல்|kavanam illaamal iruththal,distracted
6|💪|Fort comme un bœuf|காளை போல் பலம்|kaalai pol balam,strong as an ox
6|🐦|Appétit d'oiseau|சிட்டுக்குருவி போல் சாப்பிடு|eat like a bird
6|🧊|Briser la glace|தயக்கத்தை உடை|thayakkaththai udai,break the ice
6|🔥|Jouer avec le feu|நெருப்புடன் விளையாடு|neruppudan vilaiyaadu,play with fire
6|👀|Avoir les yeux plus gros que le ventre|கண் பசி|kan pasi,eyes bigger than stomach
6|🖐️|Donner un coup de main|கை கொடு|kai kodu,lend a hand
6|🦋|Avoir des papillons dans le ventre|வயிற்றில் பட்டாம்பூச்சி|vayitril pattaampoochi,butterflies
6|🦶|Casser les pieds|தொல்லை கொடு|thollai kodu
6|🌱|Avoir la main verte|தோட்டக் கலையில் வல்லவர்|thotta kalaiyil vallavar
7|🥶|Froid de canard|கடும் குளிர்|kadum kulir
7|🌧️|Il pleut des cordes|பேய் மழை|pei mazhai,pey mazhai
7|🍰|C'est du gâteau|ரொம்ப சுலபம்|romba sulabam
7|💸|Jeter l'argent par les fenêtres|பணத்தை வீணாக்கு|panaththai veenaakku
7|🐈|Avoir un chat dans la gorge|தொண்டை கரகரப்பு|thondai karakarappu,frog in throat
7|🥕|Les carottes sont cuites|எல்லாம் முடிந்துவிட்டது|ellaam mudinthuvittathu,it's over
7|🍎|Tomber dans les pommes|மயங்கி விழு|mayangi vizhu,faint
7|🐐|Devenir chèvre|பைத்தியம் பிடித்தல்|paiththiyam pidiththal,go crazy
7|🥖|Avoir du pain sur la planche|நிறைய வேலை இருக்கிறது|niraiya velai irukkirathu,lots of work
7|🌹|Voir la vie en rose|எல்லாம் அழகாகத் தெரிதல்|ellaam azhagaaga therithal,rose tinted
7|🧈|Compter pour du beurre|கணக்கில் சேராது|kanakkil seraathu,does not count
7|👂|Les murs ont des oreilles|சுவருக்கும் காது உண்டு|suvarukkum kaathu undu,walls have ears
7|🦶|Se lever du pied gauche|தவறான காலில் எழுதல்|wrong side of bed
7|🎩|Tirer son chapeau|தொப்பியைத் தூக்கி மரியாதை|hats off
7|🐎|Monter sur ses grands chevaux|கர்வத்துடன் கோபப்படு|high horse
7|🪙|Pile ou face|பூவா தலையா|poovaa thalaiyaa,heads or tails
7|🧵|Ne tenir qu'à un fil|நூலிழையில் தொங்குதல்|noolizhaiyil thonguthal,hang by a thread
7|❤️|Avoir le cœur sur la main|தாராளமாகக் கொடுப்பவர்|thaaraalamaaga koduppavar
7|🍯|Tourner autour du pot|சுற்றி வளைத்துப் பேசு|sutri valaiththu pesu
7|✋|Avoir un poil dans la main|சோம்பேறி|somberi
8|🐇|Poser un lapin|வராமல் ஏமாற்று|varaamal emaatru,stand someone up
8|🥬|Raconter des salades|கட்டுக்கதை சொல்|kattukkathai sol,tell lies
8|🪳|Avoir le cafard|மனச்சோர்வு|manachorvu,feel blue
8|🐄|Parler français comme une vache espagnole|மொழியைத் தப்பாகப் பேசு|speak badly
8|🍐|Couper la poire en deux|பாதி பாதியாகப் பிரி|paathi paathiyaaga piri,split the difference
8|🥄|Ne pas y aller avec le dos de la cuillère|அளவில்லாமல் செய்|not hold back
8|🐓|Passer du coq à l'âne|தலைப்பை விட்டுத் தாவு|jump topics
8|🌧️|Après la pluie le beau temps|துன்பத்துக்குப் பின் இன்பம்|thunbaththukku pin inbam,after rain sunshine
8|🐦|Faire d'une pierre deux coups|ஒரே கல்லில் இரண்டு மாங்காய்|ore kallil irandu maangaai,two birds one stone
8|🧂|Mettre son grain de sel|தேவையில்லாமல் தலையிடு|thevaiyillaamal thalaiyidu,interfere
8|🦷|Avoir une dent contre quelqu'un|மனக்கசப்பு|manakkasappu,grudge
8|🌾|Chercher une aiguille dans une botte de foin|வைக்கோல் போரில் ஊசி தேடு|vaikkol poril oosi thedu,needle in haystack
8|🎭|L'habit ne fait pas le moine|ஆடையால் ஆளை மதிப்பிடாதே|don't judge by clothes
8|🐱|Quand le chat n'est pas là les souris dansent|பூனை இல்லாத வீட்டில் எலிக்குக் கொண்டாட்டம்|poonai illaatha veettil elikku kondaattam,when the cat is away
8|👔|Être sur son trente-et-un|அலங்காரமாக உடுத்து|alangaaramaaga uduththu
8|🐍|Il y a anguille sous roche|ஏதோ மர்மம் இருக்கிறது|etho marmam irukkirathu
`},
{id:'famille', e:'👨‍👩‍👧', fr:'Famille', ta:'குடும்பம்', ro:'kudumbam', words:`
1|👶|Bébé|குழந்தை,பாப்பா|kuzhanthai,kulanthai,paappa,baby
2|👩|Maman,mère|அம்மா|amma
2|👨|Papa,père|அப்பா|appa
2|🧸|Nounours|கரடி பொம்மை|karadi bommai,teddy
2|👪|Parents|பெற்றோர்|petror,parents
2|🧒|Fils,garçon|மகன்|magan,son
2|👧|Fille|மகள்|magal,daughter
2|👦|Grand frère|அண்ணன்|annan,anna
2|👧|Petite sœur|தங்கை|thangai,thangachi
3|👵|Grand-mère,mamie|பாட்டி|paatti,patti
3|👴|Grand-père,papi,papy|தாத்தா|thaathaa,thatha
3|👰|Mariée|மணப்பெண்|manappen,manapen,bride
3|🤵|Marié|மணமகன்|manamagan,mappillai,groom
3|🍼|Biberon|பால் புட்டி|paal putti,feeding bottle
3|🧔|Oncle,tonton|மாமா,சித்தப்பா|maamaa,chiththappa,uncle
3|👩‍🦱|Tante,tata|அத்தை,சித்தி|aththai,chiththi,aunt
3|🧑‍🤝‍🧑|Cousin,cousine|உறவுப் பிள்ளை|uravu pillai,cousin
3|🫂|Câlin|கட்டிப்பிடித்தல்|kattippidiththal,hug
3|😘|Bisou|முத்தம்|muththam,kiss
3|🛒|Poussette|குழந்தை வண்டி|kuzhanthai vandi,pram
3|🛏️|Berceau|தொட்டில்|thottil,cradle
3|👩‍🍼|Nounou|ஆயா|aayaa,nanny
3|🛁|Bain de bébé|குழந்தைக் குளியல்|kuzhanthai kuliyal
3|📖|Histoire du soir|இரவுக் கதை|iravu kathai,bedtime story
4|👦|Frère|சகோதரன்,அண்ணன்,தம்பி|sagodharan,annan,anna,thambi
4|👧|Sœur|சகோதரி,அக்கா,தங்கை|sagodhari,akka,thangai
4|👯|Jumeaux,jumelles|இரட்டையர்|irattaiyar,rettai,twins
4|🎉|Anniversaire|பிறந்தநாள்|piranthanaal,birthday
4|👶|Petit-fils,petite-fille,petits-enfants|பேரன்,பேத்தி|peran,peththi,grandchild
4|🤰|Femme enceinte|கர்ப்பிணி|karppini,pregnant
4|💍|Fiançailles|நிச்சயதார்த்தம்|nichayathaarththam,engagement
4|🏡|Repas de famille|குடும்ப விருந்து|kudumba virunthu,family meal
4|🎶|Berceuse|தாலாட்டு|thaalaattu,lullaby
4|🧑‍🍼|Donner le biberon,nourrir bébé|குழந்தைக்குப் பால் கொடு|feed baby
4|👦|Neveu|மருமகன்|marumagan,nephew
4|👧|Nièce|மருமகள்|marumagal,niece
5|📸|Photo de famille|குடும்பப் புகைப்படம்|kudumba pugaippadam,family photo
5|🌳|Arbre généalogique|குடும்ப மரம்|kudumba maram,family tree
5|👫|Beau-frère,belle-sœur|மச்சான்,அண்ணி|machaan,anni,in-law
5|👩‍👧|Belle-mère|மாமியார்|maamiyaar,mother-in-law
5|🧓|Arrière-grand-père,arrière-grand-mère|கொள்ளுத் தாத்தா|kollu thaaththaa,great grandfather
5|👶|Premier pas de bébé|குழந்தையின் முதல் அடி|kuzhanthaiyin muthal adi,first step
5|🪔|Baptême,cérémonie du prénom|பெயர் சூட்டு விழா|peyar soottu vizhaa,naming ceremony
5|👴|Beau-père|மாமனார்|maamanaar
5|🎒|Premier jour d'école|பள்ளியின் முதல் நாள்|palliyin muthal naal
5|😤|Dispute entre frères et sœurs|உடன்பிறப்புச் சண்டை|udanpirappu sandai
6|👨‍👩‍👧‍👦|Famille nombreuse|பெரிய குடும்பம்|periya kudumbam,big family
6|🥰|Enfant gâté,chouchou|செல்லப் பிள்ளை|chella pillai,spoiled child
6|🏠|Mal du pays|வீட்டு ஏக்கம்|veettu ekkam,homesick
7|🧬|Ressemblance,air de famille|முக ஒற்றுமை|muga otrumai,resemblance
7|👴|Sagesse des anciens|முதியோர் அறிவுரை|muthiyor arivurai,elders wisdom
8|🫶|Amour inconditionnel|நிபந்தனையற்ற அன்பு|nibanthanaiyatra anbu,unconditional love
`},
{id:'actions', e:'🏃', fr:'Actions et verbes', ta:'செயல்கள்', ro:'seyalgal', words:`
1|🚶|Marcher|நட|nada,walk
1|🪑|S'asseoir|உட்கார்|utkaar,sit
1|🥤|Boire|குடி|kudi,drink
1|👋|Saluer,faire coucou|கை அசை|kai asai,wave
1|😊|Sourire|புன்னகை|punnagai,smile
2|😴|Dormir|தூங்கு|thoongu,thungu,sleep
2|🍽️|Manger|சாப்பிடு|saappidu,sapidu,eat
2|🏃|Courir|ஓடு|odu,run
2|😭|Pleurer|அழு|azhu,alu,cry
2|😂|Rire|சிரி|siri,laugh
2|🤸|Sauter à la corde|கயிறு தாண்டு|kayiru thaandu,skipping
2|👏|Applaudir|கை தட்டு|kai thattu,clap
2|🛁|Se laver,prendre un bain|குளி|kuli,bathe
2|🖌️|Peindre|வண்ணம் தீட்டு|vannam theettu,paint
2|📞|Téléphoner|போன் பேசு|phone pesu,call
2|🤗|Embrasser,faire un câlin|அணைத்துக்கொள்|anaiththukkol,embrace
2|⚽|Jouer|விளையாடு|vilaiyaadu,play
2|🎁|Offrir,donner|கொடு|kodu,give
2|✋|Pousser|தள்ளு|thallu,push
2|💇|Se coiffer|தலை சீவு|thalai seevu
2|🎂|Souffler les bougies|மெழுகுவர்த்தியை ஊது|mezhuguvarththiyai oothu
2|🚴|Faire du vélo|சைக்கிள் ஓட்டு|cycle ottu,saikkil ottu
3|💃|Danser|நடனமாடு,ஆடு|nadanamaadu,aadu,dance
3|🏊|Nager|நீந்து|neenthu,swim
3|🎤|Chanter|பாடு|paadu,padu,sing
3|📖|Lire|படி|padi,read
3|✍️|Écrire|எழுது|ezhuthu,eluthu,write
3|🧑‍🍳|Cuisiner|சமை|samai,cook
3|🚗|Conduire|வண்டி ஓட்டு|vandi ottu,drive
3|🪥|Se brosser les dents|பல் துலக்கு|pal thulakku,brush teeth
3|🤫|Chuchoter|கிசுகிசு|kisukisu,whisper
3|📣|Crier|கத்து|kaththu,shout
3|🙏|Prier|பிரார்த்தனை செய்|piraarththanai sey,pray
3|🤾|Lancer|எறி|eri,throw
3|🤲|Attraper|பிடி|pidi,catch
3|🚪|Frapper à la porte,toquer|கதவைத் தட்டு|kathavai thattu,knock
3|👃|Sentir,renifler|முகர்|mugar,smell
3|🪂|Tomber|விழு|vizhu,fall
3|🧍|Attendre|காத்திரு|kaaththiru,wait
3|👇|Ramasser|பொறுக்கு|porukku,pick up
3|🌱|Planter un arbre|மரம் நடு|maram nadu
3|⌨️|Taper au clavier|தட்டச்சு செய்|thattachchu sei,type
3|👶|Bercer un bébé|தொட்டிலை ஆட்டு|thottilai aattu
4|🧗|Grimper|ஏறு|eru,climb
4|🧹|Balayer|பெருக்கு|perukku,sweep
4|🤝|Serrer la main|கை குலுக்கு|kai kulukku,handshake
4|🎣|Pêcher|மீன் பிடி|meen pidi,fishing
4|🧺|Faire la lessive|துணி துவை|thuni thuvai,wash clothes
4|🍽️|Faire la vaisselle|பாத்திரம் கழுவு|paaththiram kazhuvu,wash dishes
4|👕|Repasser|இஸ்திரி போடு|isthiri podu,iron
4|🪡|Coudre|தை|thai,sew
4|🌱|Arroser|தண்ணீர் ஊற்று|thanneer ootru,water plants
4|⛏️|Creuser|தோண்டு|thondu,dig
4|🤔|Réfléchir,penser|யோசி|yosi,think
4|🫣|Se cacher|ஒளிந்துகொள்|olinthukol,hide
4|🤧|Tousser|இருமு|irumu,cough
4|😙|Siffler|விசில் அடி|visil adi,whistle
4|🧎|S'agenouiller|முழங்காலிடு|muzhangaalidu,kneel
4|🛒|Faire les courses|கடைக்குப் போ|kadaikku po,shopping
4|⚖️|Se peser|எடை பார்|edai paar
5|🤧|Éternuer|தும்மு|thummu,sneeze
5|🥱|Bâiller|கொட்டாவி விடு|kottaavi,kottavi vidu,yawn
5|😪|Ronfler|குறட்டை விடு|kurattai vidu,snore
5|🥶|Frissonner,grelotter|நடுங்கு|nadungu,shiver
5|🤭|Avoir le hoquet|விக்கல் எடு|vikkal edu,hiccup
5|😉|Faire un clin d'œil|கண் அடி|kan adi,wink
5|🤨|Hausser les sourcils|புருவத்தை உயர்த்து|puruvaththai uyarththu,raise eyebrows
5|🤷|Hausser les épaules|தோளைக் குலுக்கு|tholai kulukku,shrug
5|🫵|Montrer du doigt|விரல் நீட்டு|viral neettu,point
5|🤸|Faire la roue|கரணம் அடி|karanam adi,cartwheel
5|🦶|Marcher sur la pointe des pieds|நுனிக்காலில் நட|nunikkaalil nada,tiptoe
5|🧊|Glisser|வழுக்கு|vazhukku,slip
5|🫧|Faire des bulles|நுரைக்குமிழி ஊது|nuraikkumizhi oothu,blow bubbles
5|🪁|Faire voler un cerf-volant|பட்டம் விடு|pattam vidu,fly a kite
5|🤳|Prendre un selfie|செல்ஃபி எடு|selfie edu
5|🧘|Méditer|தியானம் செய்|thiyaanam sey,meditate
6|🤥|Mentir|பொய் சொல்|poy sol,lie
6|🕵️|Espionner|உளவு பார்|ulavu paar,spy
6|🤝|Se réconcilier,faire la paix|சமாதானம் ஆகு|samaathaanam aagu,make peace
6|😤|Bouder|முகத்தைத் தூக்கு|mugaththai thookku,sulk
6|🙄|Lever les yeux au ciel|கண்ணை உருட்டு|kannai uruttu,roll eyes
6|💭|Rêver|கனவு காண்|kanavu kaan,dream
6|🫢|Garder un secret|ரகசியம் காத்தல்|ragasiyam kaaththal,keep a secret
6|🙇|S'excuser,demander pardon|மன்னிப்பு கேள்|mannippu kel,apologize
6|🧮|Compter sur ses doigts|விரல் விட்டு எண்ணு|viral vittu ennu,count on fingers
6|🏋️|S'entraîner|பயிற்சி செய்|payirchi sey,train
7|🤔|Hésiter|தயங்கு|thayangu,hesitate
7|🫥|Disparaître|மறைந்து போ|marainthu po,disappear
7|🧠|Se souvenir|நினைவுகூர்|ninaivukoor,remember
7|😶|Ignorer quelqu'un|கண்டுகொள்ளாமல் இரு|kandukollaamal iru,ignore
7|🗣️|Négocier,marchander|பேரம் பேசு|peram pesu,bargain
7|🎭|Imiter|போல நடி|pola nadi,imitate
7|🫴|Convaincre,persuader|சம்மதிக்க வை|sammathikka vai,convince
8|⏳|Procrastiner,remettre à demain|தள்ளிப்போடு|thallippodu,procrastinate
8|🧘|Lâcher prise|மனதை விடுவி|manathai viduvi,let go
8|🔄|Improviser|தயாரிப்பின்றிச் செய்|improvise
8|🙅|Renoncer,abandonner|கைவிடு|kaividu,give up
`},
{id:'lieux', e:'🗺️', fr:'Lieux', ta:'இடங்கள்', ro:'idangal', words:`
1|🏠|Maison|வீடு|veedu,vidu,house
1|🌳|Parc,jardin public|பூங்கா|poongaa,park
1|🏡|Jardin|தோட்டம்|thottam,garden
2|🏫|École|பள்ளிக்கூடம்,பள்ளி|pallikoodam,palli,school
2|🏖️|Plage|கடற்கரை|kadarkarai,beach
2|⛰️|Montagne|மலை|malai,mountain
2|🏝️|Île|தீவு|theevu,thivu,island
2|🏪|Magasin,boutique|கடை|kadai,shop
2|🐄|Ferme|பண்ணை|pannai,farm
2|🦁|Zoo|மிருகக்காட்சி சாலை|mirugakkaatchi saalai,zoo
2|🎪|Cirque|சர்க்கஸ்|circus
2|🌉|Pont|பாலம்|paalam,bridge
2|🛝|Aire de jeux,toboggan|விளையாட்டு மைதானம்|vilaiyaattu maithaanam,playground
2|🏊|Piscine|நீச்சல் குளம்|neechal kulam,swimming pool
2|⛪|Église|தேவாலயம்|thevaalayam,church
3|🏥|Hôpital|மருத்துவமனை,ஆஸ்பத்திரி|maruththuvamanai,hospital,aaspathiri
3|🌳|Forêt|காடு|kaadu,kadu,forest
3|🏜️|Désert|பாலைவனம்|paalaivanam,palaivanam,desert
3|🗼|Tour Eiffel|ஈபிள் கோபுரம்|eiffel gopuram,eiffel tower,eiffel
3|🏰|Château|அரண்மனை,கோட்டை|aranmanai,kottai,castle
3|🌋|Volcan|எரிமலை|erimalai,volcano
3|🕌|Mosquée|மசூதி,பள்ளிவாசல்|masoothi,pallivaasal,mosque
3|🚉|Gare|ரயில் நிலையம்|rayil nilaiyam,railway station
3|🍽️|Restaurant|உணவகம்,ஹோட்டல்|unavagam,restaurant
3|🎦|Cinéma|திரையரங்கம்,தியேட்டர்|thiraiyarangam,theatre,cinema
3|📚|Bibliothèque|நூலகம்|noolagam,library
3|🏨|Hôtel|தங்கும் விடுதி|thangum viduthi,hotel
3|🏕️|Camping,tente|கூடாரம்|koodaaram,camp,tent
3|🕳️|Grotte,caverne|குகை|kugai,cave
3|🏞️|Lac|ஏரி|eri,lake
3|🌊|Rivière,fleuve|ஆறு,நதி|aaru,nathi,river
3|🗽|Statue de la Liberté|சுதந்திர தேவி சிலை|suthanthira thevi silai,statue of liberty
3|🛖|Hutte,cabane|குடிசை|kudisai,hut
3|🏘️|Village|கிராமம்|giraamam,village
3|🏙️|Ville|நகரம்|nagaram,city
3|🧊|Igloo|இக்லூ|igloo
3|🌳|Cabane dans un arbre|மர வீடு|mara veedu,tree house
3|🐠|Aquarium|மீன் காட்சியகம்|meen kaatchiyagam,aquarium
3|💈|Salon de coiffure|சலூன்|saloon,salon
4|🏟️|Stade|மைதானம்|maidhaanam,maithanam,stadium
4|🏞️|Cascade|நீர்வீழ்ச்சி|neervizhchi,nirvilchi,waterfall
4|🏛️|Musée|அருங்காட்சியகம்|arungaatchiyagam,museum
4|🏦|Banque|வங்கி|vangi,bank
4|🏤|Bureau de poste,poste|தபால் நிலையம்|thabaal nilaiyam,post office
4|💊|Pharmacie|மருந்துக் கடை|marunthu kadai,pharmacy
4|🥖|Boulangerie|பேக்கரி|bakery
4|🧺|Marché|சந்தை|santhai,market
4|⚓|Port|துறைமுகம்|thuraimugam,harbour
4|🗼|Phare|கலங்கரை விளக்கம்|kalangarai vilakkam,lighthouse
4|🏭|Usine|தொழிற்சாலை|thozhirchaalai,factory
4|⛲|Fontaine|நீரூற்று|neerootru,fountain
4|🚓|Commissariat|காவல் நிலையம்|kaaval nilaiyam,police station
4|⚰️|Cimetière|கல்லறை|kallarai,cemetery
4|🧊|Banquise,pôle Nord|வட துருவம்|vada thuruvam,north pole
4|🌴|Jungle|அடர்ந்த காடு|adarntha kaadu,jungle
4|🌬️|Moulin à vent|காற்றாலை|kaatraalai,windmill
4|🍵|Échoppe à thé|டீக்கடை|teekkadai,tea kadai
4|🏛️|Mairie|நகராட்சி அலுவலகம்|nagaraatchi aluvalagam
5|🎡|Fête foraine|கேளிக்கை பூங்கா|kelikkai poonga,funfair
5|🛒|Supermarché|சூப்பர் மார்க்கெட்|supermarket
5|🛫|Aéroport|விமான நிலையம்|vimaana nilaiyam,vimana nilayam,airport
5|⛏️|Mine|சுரங்கம்|surangam,mine
5|🚇|Tunnel|சுரங்கப்பாதை|surangappaathai,tunnel
5|🏚️|Maison hantée|பேய் வீடு|pey veedu,haunted house
5|🧱|Prison|சிறை|sirai,jail
5|⚖️|Tribunal|நீதிமன்றம்|neethimandram,court
5|🎓|Université|பல்கலைக்கழகம்|palkalaikkazhagam,university
5|🏢|Gratte-ciel,immeuble|அடுக்குமாடிக் கட்டிடம்|adukkumaadi kattidam,skyscraper
5|🌾|Champ de blé,champ|கோதுமை வயல்|kothumai vayal,wheat field
5|🍵|Plantation de thé|தேயிலைத் தோட்டம்|theyilai thottam,tea estate
5|🌅|Bord de mer au coucher du soleil|மாலைக் கடற்கரை|maalai kadarkarai,seaside sunset
5|🛤️|Carrefour,croisement|சந்திப்பு|santhippu,junction
5|🏝️|Oasis|பாலைவனச் சோலை|paalaivana solai,oasis
6|🧭|Bout du monde|உலகின் முடிவு|ulagin mudivu,end of the world
6|🏙️|Capitale|தலைநகரம்|thalainagaram,capital
6|🚧|Frontière|எல்லை|ellai,border
6|🌀|Labyrinthe|சிக்கல் வழி|sikkal vazhi,maze
6|🪦|Ruines|இடிபாடுகள்|idipaadugal,ruins
6|🏜️|Désert de sel,mirage|கானல் நீர்|kaanal neer,mirage
7|🏠|Chez-soi,foyer|சொந்த வீடு|sontha veedu,home
7|🌐|Pays natal|தாய்நாடு|thaaynaadu,homeland
7|🧳|Exil|நாடு கடத்தல்|naadu kadaththal,exile
8|☁️|Paradis|சொர்க்கம்|sorkkam,paradise
8|🗺️|Nulle part|எங்குமில்லை|engumillai,nowhere
`},
{id:'maison', e:'🏠', fr:'Maison', ta:'வீடு', ro:'veedu', words:`
1|🪟|Fenêtre|ஜன்னல்|jannal,window
1|🛋️|Canapé|சோஃபா|sofa
1|🍽️|Table|மேசை|mesai,table
1|🚿|Douche|ஷவர்|shower
1|🧸|Chambre|படுக்கையறை|padukkaiyarai,bedroom
2|🪜|Escalier|படிக்கட்டு|padikkattu,stairs
2|🏠|Toit|கூரை|koorai,roof
2|🛁|Baignoire|குளியல் தொட்டி|kuliyal thotti,bathtub
2|🚽|Toilettes,WC|கழிப்பறை|kazhipparai,toilet
2|🧱|Mur|சுவர்|suvar,wall
2|🛏️|Oreiller,coussin|தலையணை|thalaiyanai,pillow
2|🧣|Couverture|போர்வை|porvai,blanket
2|🗄️|Armoire,placard|அலமாரி|alamaari,cupboard
2|🖼️|Tableau,cadre|படச்சட்டம்|padachattam,picture frame
3|🚰|Robinet|குழாய்|kuzhaai,tap
3|🧊|Réfrigérateur,frigo|குளிர்சாதனப் பெட்டி,ஃப்ரிட்ஜ்|kulirsaathana petti,fridge
3|🌀|Ventilateur|மின்விசிறி|minvisiri,fan
3|🧺|Machine à laver,lave-linge|சலவை இயந்திரம்|salavai iyanthiram,washing machine
3|🧹|Aspirateur|தூசி உறிஞ்சி|thoosi urinji,vacuum cleaner
3|🔥|Cheminée|புகைபோக்கி|pugaipokki,chimney
3|🪴|Plante verte,pot de fleurs|பூந்தொட்டி|poonthotti,flower pot
3|🚪|Sonnette|அழைப்பு மணி|azhaippu mani,doorbell
3|🧶|Tapis|கம்பளம்|kambalam,carpet
3|🪟|Rideau|திரைச்சீலை|thiraicheelai,curtain
3|📚|Étagère|அலமாரித் தட்டு|alamaari thattu,shelf
3|🗑️|Poubelle|குப்பைத் தொட்டி|kuppai thotti,dustbin
3|🛏️|Lit superposé|அடுக்குக் கட்டில்|adukku kattil,bunk bed
4|🏡|Balcon|பால்கனி,மாடம்|balcony,maadam
4|🚗|Garage|வண்டிக் கொட்டகை|vandi kottagai,garage
4|📬|Boîte aux lettres|தபால் பெட்டி|thabaal petti,letterbox
4|🪵|Clôture,barrière|வேலி|veli,fence
4|🪑|Balançoire de véranda,oonjal|ஊஞ்சல்|oonjal,swing
4|🛖|Grenier|மச்சு|machu,attic
4|⬇️|Cave,sous-sol|நிலவறை|nilavarai,cellar
4|💡|Interrupteur|சுவிட்ச்|switch
4|❄️|Climatiseur|குளிரூட்டி,ஏசி|kulirootti,ac,air conditioner
4|🧴|Salle de bain|குளியலறை|kuliyalarai,bathroom
4|🏺|Puits|கிணறு|kinaru,well
4|🦟|Moustiquaire|கொசுவலை|kosuvalai,mosquito net
4|🏝️|Hamac|தொங்கு படுக்கை|thongu padukkai,hammock
4|🧥|Porte-manteau|கோட் ஸ்டாண்ட்|coat stand
4|💡|Lustre|சரவிளக்கு|saravilakku,chandelier
5|🔌|Coupure de courant|மின்தடை|minthadai,power cut
5|💧|Fuite d'eau|தண்ணீர் கசிவு|thanneer kasivu,leak
5|📦|Déménagement|வீடு மாறுதல்|veedu maaruthal,moving house
5|🎉|Pendaison de crémaillère|புதுமனை புகுவிழா|puthumanai puguvizhaa,housewarming
5|🧽|Grand ménage|வீடு சுத்தம்|veedu suththam,cleaning
5|🔑|Colocataire|அறைத் தோழன்|arai thozhan,roommate
5|🚪|Paillasson|மிதியடி|mithiyadi,doormat
5|🚿|Chauffe-eau|வெந்நீர் ஹீட்டர்|venneer heater,geyser
6|🏠|Loyer|வாடகை|vaadagai,rent
6|👋|Voisin,voisinage|அண்டை வீட்டார்|andai veettaar,neighbour
6|🧯|Alarme incendie|தீ எச்சரிக்கை மணி|thee echarikkai mani,fire alarm
7|🛋️|Confort|வசதி|vasathi,comfort
7|🤫|Intimité|தனிமை|thanimai,privacy
`},
{id:'cuisine', e:'🍳', fr:'Cuisine', ta:'சமையலறை', ro:'samaiyalarai', words:`
1|🥄|Cuillère|கரண்டி|karandi,spoon
1|🍴|Fourchette|முள்கரண்டி|mulkarandi,fork
1|🥛|Verre|கண்ணாடி டம்ளர்,கிளாஸ்|tumbler,glass
1|🍽️|Assiette|தட்டு|thattu,plate
1|☕|Tasse|கோப்பை|koppai,cup
2|🍳|Poêle|வாணலி|vaanali,frying pan
2|🥘|Casserole,marmite|பாத்திரம்|paaththiram,pot
2|🍼|Bouteille|பாட்டில்|bottle
2|🥣|Bol|கிண்ணம்|kinnam,bowl
2|🔥|Four|அடுப்பு,ஓவன்|aduppu,oven
2|🧊|Glaçon|பனிக்கட்டி|panikkatti,ice cube
3|🫖|Bouilloire|கெட்டில்|kettle
3|🥢|Baguettes chinoises|சாப் ஸ்டிக்ஸ்|chopsticks
3|🔪|Planche à découper|வெட்டுப் பலகை|vettu palagai,cutting board
3|🧂|Salière,poivrière|உப்புச் சாடி|uppu saadi,salt shaker
3|🫙|Bocal,pot|ஜாடி|jaadi,jar
3|🧻|Essuie-tout|சமையலறை துடைப்புத் தாள்|kitchen tissue
3|🧤|Gant de cuisine|அடுப்புக் கையுறை|aduppu kaiyurai,oven glove
3|🥡|Boîte à repas,gamelle|டிபன் பாக்ஸ்|tiffin box,lunch box
3|🧑‍🍳|Tablier|ஏப்ரான்|apron
3|🍞|Grille-pain|டோஸ்டர்|toaster
3|🍽️|Plateau|தட்டம்|thattam,tray
4|🌀|Mixeur|மிக்ஸி|mixie,mixer
4|♨️|Autocuiseur,cocotte-minute|பிரஷர் குக்கர்|pressure cooker
4|🪨|Mortier et pilon|உரல் உலக்கை|ural ulakkai,mortar and pestle
4|🫓|Rouleau à pâtisserie|சப்பாத்திக் கட்டை|chappaaththi kattai,rolling pin
4|🥥|Râpe à noix de coco|தேங்காய்த் துருவி|thengaai thuruvi,coconut scraper
4|🪣|Passoire|வடிகட்டி|vadikatti,strainer
4|⚖️|Balance de cuisine|சமையலறைத் தராசு|kitchen scale
4|🧽|Éponge|ஸ்பாஞ்ச்|sponge
4|🍾|Tire-bouchon|கார்க் திருகி|corkscrew
4|🥫|Boîte de conserve|டின் உணவு|tin food,can
4|🥄|Fouet|முட்டை அடிப்பான்|muttai adippaan,whisk
4|🍳|Spatule|தோசைக் கரண்டி|thosai karandi,spatula
4|🧴|Thermos|ஃபிளாஸ்க்|flask,thermos
4|🔥|Réchaud à gaz|கேஸ் அடுப்பு|gas aduppu,gas stove
5|🪨|Meule à dosa,pierre à moudre|ஆட்டுக்கல்|aattukkal,grinding stone
5|🫕|Fondue|ஃபாண்டு|fondue
5|🥄|Louche|அகப்பை|agappai,ladle
5|📻|Micro-ondes|மைக்ரோவேவ்|microwave
5|💨|Hotte de cuisine|புகைபோக்கி விசிறி|kitchen chimney
5|🧈|Faire fondre|உருக்கு|urukku,melt
5|🥚|Casser un œuf|முட்டையை உடை|muttaiyai udai,crack an egg
5|🍘|Moule à idli|இட்லி பாத்திரம்|idli paaththiram,idli cooker
5|🥫|Ouvre-boîte|டின் ஓப்பனர்|tin opener
6|🔥|Faire brûler le repas,plat brûlé|சாப்பாடு கருகியது|saappaadu karugiyathu,burnt food
6|🧅|Pleurer en coupant un oignon|வெங்காயம் நறுக்கி அழு|vengaayam narukki azhu,onion tears
6|🤏|Pincée de sel|ஒரு சிட்டிகை உப்பு|oru sittigai uppu,pinch of salt
7|👃|Bonne odeur,parfum du repas|சமையல் மணம்|samaiyal manam,aroma
7|👩‍🍳|Secret de grand-mère|பாட்டி கைப்பக்குவம்|paatti kaippakkuvam,grandma's secret
`},
{id:'nature', e:'🌿', fr:'Nature et météo', ta:'இயற்கை, வானிலை', ro:'iyarkai, vaanilai', words:`
1|☀️|Soleil|சூரியன்|sooriyan,sun
1|🌙|Lune|நிலா|nilaa,moon
1|⭐|Étoile|நட்சத்திரம்|natchaththiram,star
1|🌧️|Pluie|மழை|mazhai,malai,rain
1|🌳|Arbre|மரம்|maram,tree
1|🌸|Fleur|பூ|poo,flower
1|☁️|Nuage|மேகம்|megam,cloud
1|🌈|Arc-en-ciel|வானவில்|vaanavil,rainbow
1|🔥|Feu|நெருப்பு,தீ|neruppu,thee,fire
2|🌊|Mer,océan|கடல்|kadal,sea
2|❄️|Neige|பனி|pani,snow
2|⚡|Éclair,foudre|மின்னல்|minnal,lightning
2|🍃|Feuille|இலை|ilai,leaf
2|🌹|Rose|ரோஜா|rojaa,rose
2|🌻|Tournesol|சூரியகாந்தி|sooriyagaanthi,sunflower
2|🌵|Cactus|கள்ளிச்செடி|kallichedi,cactus
2|🪨|Pierre,caillou,rocher|கல்|kal,stone
2|💨|Vent|காற்று|kaatru,wind
2|🌾|Herbe|புல்|pul,grass
2|🌲|Sapin|தேவதாரு மரம்|thevathaaru maram,pine
2|❄️|Flocon de neige|பனித்துகள்|panithugal,snowflake
2|💐|Bouquet de fleurs|பூங்கொத்து|poongoththu,bouquet
3|🌪️|Tornade,tourbillon|சூறாவளி|sooraavali,tornado
3|🌱|Racine|வேர்|ver,root
3|🪵|Tronc,bûche|மரக்கட்டை|marakkattai,log
3|🏔️|Glacier|பனிப்பாறை|panippaarai,glacier
3|🌫️|Brouillard|மூடுபனி|moodupani,fog
3|💧|Goutte d'eau|நீர்த்துளி|neerththuli,water drop
3|🌅|Lever du soleil|சூரிய உதயம்|sooriya uthayam,sunrise
3|🌇|Coucher du soleil|சூரிய அஸ்தமனம்|sooriya asthamanam,sunset
3|🌴|Cocotier|தென்னை மரம்|thennai maram,coconut tree
3|🌳|Banian|ஆலமரம்|aalamaram,banyan
3|🐚|Coquillage|சிப்பி|sippi,shell
3|🏖️|Sable|மணல்|manal,sand
3|🌊|Vague|அலை|alai,wave
3|🎋|Bambou|மூங்கில்|moongil,bamboo
3|🍂|Feuille morte|உதிர்ந்த இலை|uthirntha ilai
3|🌌|Ciel étoilé|நட்சத்திர வானம்|natchaththira vaanam,starry sky
4|🌋|Lave|எரிமலைக் குழம்பு|erimalai kuzhambu,lava
4|🌧️|Mousson|பருவமழை|paruvamazhai,monsoon
4|🌊|Inondation|வெள்ளம்|vellam,flood
4|🏜️|Sécheresse|வறட்சி|varatchi,drought
4|🌿|Margousier,neem|வேப்பமரம்|veppamaram,neem
4|🪷|Étang,mare|குளம்|kulam,pond
4|🌑|Éclipse|கிரகணம்|giraganam,eclipse
4|☄️|Étoile filante,comète|எரிநட்சத்திரம்|erinatchaththiram,shooting star
4|🧊|Iceberg|பனிமலை|panimalai,iceberg
4|🍂|Automne,feuilles mortes|இலையுதிர் காலம்|ilaiyuthir kaalam,autumn
4|🌼|Printemps|வசந்த காலம்|vasantha kaalam,spring
4|🥵|Canicule,été|கோடை வெயில்|kodai veyil,summer heat
4|🥶|Hiver|குளிர்காலம்|kulirkaalam,winter
4|🍀|Trèfle à quatre feuilles|நான்கு இலை க்ளோவர்|naangu ilai clover
5|🌊|Tsunami|ஆழிப்பேரலை,சுனாமி|aazhipperalai,tsunami
5|🌏|Tremblement de terre,séisme|நிலநடுக்கம்|nilanadukkam,earthquake
5|🌀|Cyclone,ouragan|புயல்|puyal,cyclone
5|🏞️|Vallée|பள்ளத்தாக்கு|pallaththaakku,valley
5|🪸|Récif de corail,corail|பவளப்பாறை|pavalappaarai,coral
5|💦|Rosée|பனித்துளி|paniththuli,dew
5|🌌|Voie lactée|பால்வீதி|paalveethi,milky way
5|🌗|Marée|கடல் ஏற்ற இறக்கம்|kadal etra irakkam,tide
6|🌍|Réchauffement climatique|புவி வெப்பமயமாதல்|puvi veppamayamaathal,global warming
6|🏭|Pollution|மாசுபாடு|maasupaadu,pollution
6|🌫️|Horizon|தொடுவானம்|thoduvaanam,horizon
6|🔊|Écho|எதிரொலி|ethiroli,echo
6|🌬️|Brise,courant d'air|தென்றல்|thendral,breeze
6|🌌|Aurore boréale|துருவ ஒளி|thuruva oli,aurora
7|🌱|Écosystème|சூழல் மண்டலம்|soozhal mandalam,ecosystem
7|🌫️|Crépuscule|அந்தி நேரம்|anthi neram,twilight
7|🕳️|Érosion|மண் அரிப்பு|man arippu,erosion
8|♾️|Infini|முடிவிலி|mudivili,infinity
8|🌿|Biodiversité|பல்லுயிர் வளம்|palluyir valam,biodiversity
`},
{id:'pays', e:'🌍', fr:'Pays, villes et monuments', ta:'நாடுகள், நகரங்கள்', ro:'naadugal, nagarangal', words:`
2|🇫🇷|France|பிரான்ஸ்|france,piraans
2|🇮🇳|Inde|இந்தியா|india,inthiyaa
2|🇱🇰|Sri Lanka|இலங்கை|ilangai,sri lanka
2|🌍|Terre,planète Terre|பூமி|boomi,earth
3|🔺|Pyramides d'Égypte,pyramide|பிரமிடு|pyramid
3|🕌|Taj Mahal|தாஜ்மஹால்|taj mahal
3|🧱|Grande Muraille de Chine|சீனப் பெருஞ்சுவர்|seena perunchuvar,great wall
3|🇯🇵|Japon|ஜப்பான்|japan
3|🇨🇳|Chine|சீனா|seenaa,china
3|🇺🇸|États-Unis,Amérique|அமெரிக்கா|america,usa
3|🇬🇧|Angleterre,Royaume-Uni|இங்கிலாந்து|ingilaanthu,england
3|🇨🇦|Canada|கனடா|canada
3|🇮🇹|Italie|இத்தாலி|italy
3|🗺️|Carte du monde,planisphère|உலக வரைபடம்|ulaga varaipadam,world map
4|🕰️|Big Ben|பிக் பென்|big ben
4|🏛️|Colisée de Rome,Colisée|கொலோசியம்|colosseum
4|🗼|Tour de Pise|பைசா சாய்ந்த கோபுரம்|pisa saayntha gopuram,leaning tower
4|⛪|Notre-Dame de Paris|நோட்ர்-டாம் தேவாலயம்|notre dame
4|🏰|Château de Versailles,Versailles|வெர்சாய் அரண்மனை|versailles aranmanai
4|🎨|Musée du Louvre,Louvre|லூவ்ர் அருங்காட்சியகம்|louvre
4|🚪|Arc de triomphe|வெற்றி வளைவு|vetri valaivu,arc de triomphe
4|🇪🇸|Espagne|ஸ்பெயின்|spain
4|🇩🇪|Allemagne|ஜெர்மனி|germany
4|🇨🇭|Suisse|சுவிட்சர்லாந்து|switzerland
4|🇦🇺|Australie|ஆஸ்திரேலியா|australia
4|🇧🇷|Brésil|பிரேசில்|brazil
4|🇪🇬|Égypte|எகிப்து|egypt
4|🏖️|Marina Beach,plage de Chennai|மெரினா கடற்கரை|marina kadarkarai,marina beach
4|🪆|Russie|ரஷ்யா|rashyaa,russia
4|🌵|Mexique|மெக்சிகோ|mexico
4|🌴|Malaisie|மலேசியா|malaysia,malaisie
5|🌉|Pont du Golden Gate|கோல்டன் கேட் பாலம்|golden gate
5|🗿|Statues de l'île de Pâques,moaï|ஈஸ்டர் தீவு சிலைகள்|easter island
5|🎭|Opéra de Sydney|சிட்னி ஓபரா ஹவுஸ்|sydney opera house
5|🏙️|Burj Khalifa,Dubaï|புர்ஜ் கலீஃபா|burj khalifa,dubai
5|⛰️|Everest,Himalaya|எவரெஸ்ட் சிகரம்|everest sigaram,himalaya
5|🌊|Chutes du Niagara|நயாகரா நீர்வீழ்ச்சி|niagara
5|🗿|Statue de Thiruvalluvar,Kanyakumari|கன்னியாகுமரி வள்ளுவர் சிலை|kanyakumari valluvar silai
5|🏰|Fort de Jaffna,Jaffna|யாழ்ப்பாணக் கோட்டை|yaazhppaana kottai,jaffna fort
5|🪨|Sigiriya,rocher du Lion|சிகிரியா|sigiriya
5|🛕|Temple de Thanjavur,Grand Temple|தஞ்சைப் பெரிய கோயில்|thanjai periya koyil,thanjavur
5|🚤|Venise,gondole|வெனிஸ்|venice
5|❄️|Pôle Sud,Antarctique|அண்டார்டிகா|antarctica
5|🌳|Amazonie,forêt amazonienne|அமேசான் காடு|amazon kaadu
5|🏜️|Sahara|சஹாரா பாலைவனம்|sahara
5|🏛️|Grèce|கிரேக்கம்|kirekkam,greece
5|🌷|Pays-Bas|நெதர்லாந்து|netherlands,hollande
6|🇫🇷|Paris|பாரிஸ்|paris
6|🎥|Hollywood|ஹாலிவுட்|hollywood
6|🇮🇳|Chennai,Madras|சென்னை|chennai
6|🌴|Île Maurice|மொரிஷியஸ்|mauritius
6|🇸🇬|Singapour|சிங்கப்பூர்|singapore
6|🌐|Équateur|நிலநடுக்கோடு|nilanadukkodu,equator
7|🗳️|Europe|ஐரோப்பா|airoppaa,europe
7|🌏|Continent|கண்டம்|kandam,continent
7|🧭|Hémisphère|அரைக்கோளம்|araikkolam,hemisphere
7|⛰️|Machu Picchu|மச்சு பிச்சு|machu picchu
8|🌐|Mondialisation|உலகமயமாக்கல்|ulagamayamaakkal,globalization
`},
{id:'ecole', e:'🎒', fr:'École et apprentissage', ta:'பள்ளி, கல்வி', ro:'palli, kalvi', words:`
1|✏️|Crayon|பென்சில்|pencil
1|🖊️|Stylo|பேனா|penaa,pen
1|📏|Règle|அளவுகோல்|alavukol,ruler
1|🔤|Alphabet,lettres|எழுத்துக்கள்|ezhuththukkal,alphabet
2|📓|Cahier|நோட்டுப் புத்தகம்|notebook
2|🧽|Gomme|அழிப்பான்,ரப்பர்|azhippaan,eraser,rubber
2|🖍️|Crayons de couleur|வண்ணப் பென்சில்கள்|vanna pencilgal,colour pencils
2|🧮|Boulier|மணிச்சட்டம்|manichattam,abacus
2|🔢|Chiffres,nombres|எண்கள்|engal,numbers
2|⬛|Ardoise|சிலேட்டு|silettu,slate
2|👝|Trousse|பென்சில் பெட்டி|pencil box,compass box
2|✏️|Taille-crayon|ஷார்ப்னர்|sharpener
2|🧴|Colle|பசை|pasai,glue
2|⬜|Craie|சாக்பீஸ்|chalk piece,chalk
3|🖥️|Tableau noir|கரும்பலகை|karumpalagai,blackboard
3|🌍|Globe terrestre,globe|உலக உருண்டை|ulaga urundai,globe
3|📐|Équerre|முக்கோண அளவி|mukkona alavi,set square
3|🧷|Compas|கவராயம்|kavaraayam,compass
3|🔔|Récréation|இடைவேளை|idaivelai,recess
3|🚌|Car scolaire|பள்ளிப் பேருந்து|palli perunthu,school bus
3|🍱|Cantine|பள்ளி உணவகம்|palli unavagam,canteen
3|📖|Dictionnaire|அகராதி|agaraathi,dictionary
3|🧪|Expérience de chimie|வேதியியல் சோதனை|vethiyiyal sothanai,experiment
4|➕|Addition|கூட்டல்|koottal,addition
4|✖️|Multiplication,table de multiplication|பெருக்கல்|perukkal,multiplication
4|➗|Division|வகுத்தல்|vaguththal,division
4|📝|Dictée|சொல்வதெழுதல்|solvathezhuthal,dictation
4|🏫|Salle de classe|வகுப்பறை|vagupparai,classroom
4|🙋|Lever la main|கை உயர்த்து|kai uyarththu,raise hand
4|🎓|Diplôme|பட்டச் சான்றிதழ்|patta saandrithazh,degree
4|📅|Emploi du temps|கால அட்டவணை|kaala attavanai,timetable
4|👨‍🎓|Élève,écolier|மாணவர்|maanavar,student
5|📝|Examen,contrôle|தேர்வு,பரீட்சை|thervu,pareetchai,exam
5|💯|Bonne note,vingt sur vingt|முழு மதிப்பெண்|muzhu mathippen,full marks
5|📚|Devoirs|வீட்டுப்பாடம்|veettuppaadam,homework
5|👔|Uniforme scolaire|பள்ளிச் சீருடை|palli seerudai,uniform
5|🤓|Premier de la classe|வகுப்பில் முதல் மாணவர்|vaguppil muthal maanavar,class topper
5|😴|S'endormir en classe|வகுப்பில் தூங்கு|vaguppil thoongu,sleep in class
5|🧑‍🏫|Punition|தண்டனை|thandanai,punishment
5|📐|Rapporteur|கோணமானி|konamaani,protractor
5|📄|Bulletin de notes|மதிப்பெண் அட்டை|mathippen attai,report card
5|🚌|Sortie scolaire|பள்ளிச் சுற்றுலா|pallich chutrulaa,school trip
6|👀|Tricher,copier|காப்பி அடி|copy adi,cheat
6|🏖️|Grandes vacances|கோடை விடுமுறை|kodai vidumurai,summer holidays
6|🔁|Redoubler|மறுபடி அதே வகுப்பு|repeat a year
6|📜|Poésie,récitation|கவிதை|kavithai,poem
6|🗣️|Exposé|வாய்மொழி விளக்கம்|vaaymozhi vilakkam,presentation
7|🧠|Mémoire|நினைவாற்றல்|ninaivaatral,memory
7|✍️|Orthographe|எழுத்துப்பிழையின்மை|spelling
7|📖|Grammaire|இலக்கணம்|ilakkanam,grammar
8|💡|Curiosité|ஆர்வம்|aarvam,curiosity
8|🦉|Savoir,connaissance|அறிவு|arivu,knowledge
`},
{id:'loisirs', e:'🎸', fr:'Loisirs et musique', ta:'பொழுதுபோக்கு, இசை', ro:'pozhuthupokku, isai', words:`
1|🎸|Guitare|கிட்டார்|guitar
1|🎹|Piano|பியானோ|piano
1|🎲|Dé|பகடை|pagadai,dice
1|🪀|Yo-yo|யோ-யோ|yoyo
2|🎺|Trompette|ட்ரம்பெட்|trumpet
2|🎻|Violon|வயலின்|violin
2|🪈|Flûte|புல்லாங்குழல்|pullaanguzhal,flute
2|🎧|Casque audio,écouteurs|ஹெட்ஃபோன்|headphone
2|🎮|Jeu vidéo|வீடியோ கேம்|video game
2|🧩|Puzzle|புதிர்|puthir,puzzle
2|🃏|Jeu de cartes,cartes|சீட்டுக்கட்டு|seettukkattu,playing cards
2|🪁|Balançoire|ஊஞ்சல் விளையாட்டு|oonjal vilaiyaattu,swing
2|🎠|Manège,carrousel|ராட்டினம்|raattinam,merry go round
2|🧱|Lego|லெகோ|lego
2|🖍️|Coloriage|வண்ணம் தீட்டுதல்|vannam theettuthal,colouring
2|🟠|Pâte à modeler|களிமண்|kalimann,clay
3|🎡|Grande roue|ராட்சத ராட்டினம்|raatchatha raattinam,giant wheel
3|🎢|Montagnes russes|ரோலர் கோஸ்டர்|roller coaster
3|🥁|Batterie|டிரம்ஸ்|drums
3|🎷|Saxophone|சாக்ஸபோன்|saxophone
3|🎤|Karaoké|கரோக்கி|karaoke
3|📻|Radio|வானொலி|vaanoli,radio
3|🎬|Clap de cinéma,tournage|படப்பிடிப்பு|padappidippu,shooting
3|🎭|Théâtre|நாடகம்|naadagam,drama
3|🎆|Feu d'artifice|வாணவேடிக்கை|vaanavedikkai,fireworks
3|🏰|Château de sable|மணல் கோட்டை|manal kottai,sandcastle
3|🙈|Cache-cache|கண்ணாமூச்சி|kannaamoochi,hide and seek
3|🪢|Marelle|பாண்டி|paandi,hopscotch
3|🧶|Tricot|பின்னல் வேலை|pinnal velai,knitting
3|🔲|Dominos|டோமினோ|domino
3|🎲|Petits chevaux|லூடோ|ludo
4|🎪|Marionnette|பொம்மலாட்டம்|bommalaattam,puppet
4|🪄|Tour de magie|மாயாஜால வித்தை|maayaajaala viththai,magic trick
4|📚|Bande dessinée,BD|சித்திரக்கதை|siththirakkathai,comics
4|🎞️|Dessin animé|கார்ட்டூன்|cartoon
4|🎼|Partition,note de musique|இசைக்குறிப்பு|isaikkurippu,music note
4|🪇|Maracas|கிலுகிலுப்பை|kilukiluppai,rattle
4|🎵|Chorale,chœur|பாடகர் குழு|paadagar kuzhu,choir
4|🧗|Randonnée|நடைப்பயணம்|nadaippayanam,hiking
4|🌷|Jardinage|தோட்ட வேலை|thotta velai,gardening
4|🎨|Origami,pliage|காகித மடிப்புக் கலை|kaagitha madippu kalai,origami
4|📸|Album photo|புகைப்பட ஆல்பம்|photo album
4|🧸|Poupée|பொம்மை|bommai,doll
4|🫧|Billes|கோலிக்குண்டு|kolikkundu,goli,marbles
4|🌀|Toupie|பம்பரம்|pambaram,spinning top
4|🎵|Harmonica|மவுத் ஆர்கன்|mouth organ
5|🎲|Jeu de société|பலகை விளையாட்டு|palagai vilaiyaattu,board game
5|🐚|Pallanguzhi,awalé|பல்லாங்குழி|pallaanguzhi,pallanguzhi
5|🐍|Serpents et échelles,jeu de l'oie|பரமபதம்|paramapatham,snakes and ladders
5|🎶|Concert|இசை நிகழ்ச்சி|isai nigazhchi,concert
5|💃|Bal,soirée dansante|நடன விருந்து|nadana virunthu,dance party
5|🎤|Radio-crochet,concours de chant|பாட்டுப் போட்டி|paattu potti,singing contest
5|🔎|Chasse au trésor|புதையல் வேட்டை|puthaiyal vettai,treasure hunt
5|🏕️|Feu de camp|முகாம் நெருப்பு|mugaam neruppu,campfire
5|🎟️|Tombola,loterie|அதிர்ஷ்டச் சீட்டு|athirshta seettu,lottery
5|🪗|Accordéon|அக்கார்டியன்|accordion
5|🔢|Sudoku|சுடோகு|sudoku
5|📰|Mots croisés|குறுக்கெழுத்துப் புதிர்|kurukkezhuththu puthir,crossword
6|🎼|Mélodie|இசை மெட்டு|isai mettu,melody
6|🥁|Rythme|தாளம்|thaalam,rhythm
6|🧘|Détente,relaxation|ஓய்வு|oyvu,relax
6|📺|Série télé,feuilleton|தொலைக்காட்சித் தொடர்|tholaikkaatchi thodar,serial
6|🎤|Trac|மேடைப் பயம்|medai bayam,stage fright
7|🎨|Inspiration|உத்வேகம்|uthvegam,inspiration
7|🎭|Suspense|பரபரப்பு|paraparappu,suspense
7|🏆|Passion|தீவிர ஆர்வம்|theevira aarvam,passion
8|🎨|Chef-d'œuvre|தலைசிறந்த படைப்பு|thalaisirantha padaippu,masterpiece
8|🤹|Talent caché|மறைந்த திறமை|maraintha thiramai,hidden talent
`},
{id:'corps', e:'🧍', fr:'Corps et vêtements', ta:'உடல், உடைகள்', ro:'udal, udaigal', words:`
1|👁️|Œil,yeux|கண்|kan,eye
1|👃|Nez|மூக்கு|mookku,nose
1|👂|Oreille|காது|kaathu,ear
1|👄|Bouche|வாய்|vaay,mouth
1|✋|Main|கை|kai,hand
1|🦶|Pied|பாதம்,கால்|paatham,kaal,foot
1|❤️|Cœur|இதயம்|ithayam,heart
1|👕|T-shirt,tee-shirt|டி-ஷர்ட்|t shirt
1|👟|Chaussure,soulier|காலணி,ஷூ|kaalani,shoe
1|🎩|Chapeau|தொப்பி வகை|hat
1|🩳|Short|அரைக்கால் சட்டை|araikkaal sattai,shorts
2|🦷|Dent|பல்|pal,tooth
2|👅|Langue|நாக்கு|naakku,tongue
2|💇|Cheveux|முடி,தலைமுடி|mudi,thalaimudi,hair
2|☝️|Doigt|விரல்|viral,finger
2|🦵|Jambe|கால் பகுதி|leg
2|💪|Bras,muscle|புஜம்|bujam,arm
2|👖|Pantalon,jean|பேன்ட்|pant,trousers
2|👗|Robe|ஃப்ராக்,கவுன்|frock,dress
2|🧦|Chaussettes|காலுறை|kaalurai,socks
2|🧤|Gants|கையுறை|kaiyurai,gloves
2|🧣|Écharpe|கழுத்துத் துண்டு|kazhuththu thundu,scarf
2|👑|Couronne|கிரீடம்|kireedam,crown
2|😊|Joue|கன்னம்|kannam,cheek
2|👍|Pouce|கட்டைவிரல்|kattaiviral,thumb
2|🛌|Pyjama|இரவு உடை|iravu udai,pyjama
2|🧶|Bonnet|குல்லாய்|kullaai,beanie
2|🎗️|Ceinture|பெல்ட்|belt
2|👗|Jupe|பாவாடை|paavaadai,skirt
3|🧔|Barbe|தாடி|thaadi,beard
3|🥸|Moustache|மீசை|meesai,moustache
3|🧠|Cerveau|மூளை|moolai,brain
3|🦴|Os|எலும்பு|elumbu,bone
3|👔|Cravate|டை|tie
3|🧥|Manteau,veste|கோட்|coat
3|👢|Bottes|பூட்ஸ்|boots
3|🩴|Tongs,sandales|செருப்பு|seruppu,sandals
3|👙|Maillot de bain|நீச்சல் உடை|neechal udai,swimsuit
3|🕶️|Lunettes de soleil|கூலிங் கிளாஸ்|cooling glass,sunglasses
3|👂|Boucles d'oreilles|காதணி,தோடு|kaathani,thodu,earrings
3|🤚|Ongle|நகம்|nagam,nail
3|🦶|Empreinte de pas|காலடித் தடம்|kaaladi thadam,footprint
3|⭕|Nombril|தொப்புள்|thoppul,navel
3|💪|Muscles|தசைகள்|thasaigal,muscles
4|🫁|Poumons|நுரையீரல்|nuraiyeeral,lungs
4|🫃|Ventre,estomac|வயிறு|vayiru,stomach
4|🦴|Coude|முழங்கை|muzhangai,elbow
4|🦵|Genou|முழங்கால்|muzhangaal,knee
4|🧍|Épaule|தோள்|thol,shoulder
4|👁️|Sourcil|புருவம்|puruvam,eyebrow
4|🩹|Pansement|பிளாஸ்டர்|plaster,bandage
4|🩺|Stéthoscope|ஸ்டெதஸ்கோப்|stethoscope
4|💉|Piqûre,vaccin|ஊசி|oosi,injection
4|🌡️|Fièvre,thermomètre|காய்ச்சல்|kaaychal,fever
4|🧕|Foulard,voile|தலை முக்காடு|thalai mukkaadu,headscarf
4|🎀|Nœud,ruban|ரிப்பன்|ribbon
4|🪢|Tresse,natte|பின்னல்|pinnal,plait
4|👞|Lacet|ஷூ கயிறு|shoe kayiru,shoelace
5|🤕|Bosse,bleu|வீக்கம்|veekkam,bump
5|🦷|Mal de dents|பல்வலி|palvali,toothache
5|🤒|Rhume|சளி|sali,cold
5|🩼|Béquilles,jambe cassée|ஊன்றுகோல்|oondrukol,crutches
5|🫀|Battement de cœur|இதயத் துடிப்பு|ithaya thudippu,heartbeat
5|👆|Empreinte digitale|கைரேகை|kairegai,fingerprint
5|🥿|Fermeture éclair|ஜிப்|zip
5|🧵|Bouton de chemise|சட்டைப் பொத்தான்|sattai poththaan,button
5|🪞|Maquillage|ஒப்பனை|oppanai,makeup
5|💈|Coupe de cheveux|முடி வெட்டு|mudi vettu,haircut
6|😮‍💨|Respiration,souffle|மூச்சு|moochu,breath
6|🩸|Groupe sanguin|இரத்த வகை|iraththa vagai,blood group
6|🥴|Vertige|தலைச்சுற்றல்|thalaichutral,dizziness
6|😴|Insomnie|தூக்கமின்மை|thookkaminmai,insomnia
6|🤳|Reflet,image dans le miroir|பிம்பம்|pimbam,reflection
7|🧬|ADN|டி.என்.ஏ,மரபணு|dna,marabanu
7|🖐️|Cinq sens|ஐம்புலன்கள்|aimpulangal,five senses
7|💪|Santé|ஆரோக்கியம்|aarokkiyam,health
8|🧓|Vieillesse|முதுமை|muthumai,old age
8|🪞|Apparence|தோற்றம்|thotram,appearance
`},
{id:'quotidien', e:'🕗', fr:'Vie quotidienne', ta:'அன்றாட வாழ்க்கை', ro:'andraada vaazhkkai', words:`
1|🌞|Matin|காலை|kaalai,morning
1|🌃|Nuit|இரவு|iravu,night
2|⏰|Réveil|அலாரம் கடிகாரம்|alarm clock
2|🛍️|Courses,sac de courses|கடை சாமான்|kadai saamaan,shopping bag
2|💰|Argent,billets|பணம்|panam,money
2|✉️|Lettre,enveloppe|கடிதம்|kaditham,letter
2|📰|Journal|செய்தித்தாள்|seythiththaal,newspaper
3|📅|Calendrier|நாட்காட்டி|naatkaatti,calendar
3|🗓️|Week-end|வார இறுதி|vaara iruthi,weekend
3|🎂|Fête d'anniversaire|பிறந்தநாள் விழா|piranthanaal vizhaa,birthday party
3|🧾|Ticket de caisse,facture|ரசீது|raseethu,bill,receipt
3|🏧|Distributeur de billets|ஏடிஎம்|atm
3|🚶|File d'attente,queue|வரிசை|varisai,queue
3|🧴|Shampooing|ஷாம்பு|shampoo
3|🗝️|Trousseau de clés|சாவிக்கொத்து|saavikkoththu,key bunch
3|📶|Wifi|வைஃபை|wifi
3|🗑️|Sortir la poubelle|குப்பையை வெளியே வை|kuppaiyai veliye vai
3|🐕|Promener le chien|நாயை நடக்க அழைத்துச் செல்|naayai nadakka azhaiththu sel
3|🍽️|Mettre la table|மேசையைத் தயார் செய்|mesaiyai thayaar sei
3|🛏️|Faire son lit|படுக்கையைச் சரி செய்|padukkaiyai sari sei
4|🔋|Batterie déchargée|சார்ஜ் தீர்ந்தது|charge theernthathu,low battery
4|📵|Téléphone perdu|தொலைந்த போன்|tholaintha phone,lost phone
4|💬|Message,SMS|குறுஞ்செய்தி|kurunjeythi,message
4|🧑‍💻|Télétravail|வீட்டிலிருந்து வேலை|veettilirunthu velai,work from home
4|🚿|Douche froide|குளிர்ந்த நீர்க் குளியல்|kulirntha neer kuliyal,cold shower
4|☔|Oublier son parapluie|குடையை மறந்துவிடு|kudaiyai maranthuvidu,forget umbrella
4|🧦|Chaussette orpheline|ஒற்றைக் காலுறை|otrai kaalurai,odd sock
4|🛌|Grasse matinée|காலையில் நீண்ட தூக்கம்|sleep in
4|☕|Pause café|காபி இடைவேளை|kaapi idaivelai,coffee break
5|🏃|Rater son bus|பேருந்தைத் தவறவிடு|perunthai thavaravidu,miss the bus
5|🧹|Corvée,tâches ménagères|வீட்டு வேலை|veettu velai,chores
5|📋|Liste de courses|சாமான் பட்டியல்|saamaan pattiyal,shopping list
5|🕐|Rendez-vous|சந்திப்பு நேரம்|santhippu neram,appointment
5|🧑‍🤝‍🧑|Heure de pointe|நெரிசல் நேரம்|nerisal neram,rush hour
5|🎁|Surprise|ஆச்சரியம்|aachariyam,surprise
5|💸|Soldes,promotion|தள்ளுபடி விற்பனை|thallupadi virpanai,sale
5|📊|Code-barres|பார்கோடு|barcode
5|🔑|Mot de passe|கடவுச்சொல்|kadavuchchol,password
6|😩|Lundi matin|திங்கள் காலை|thingal kaalai,monday morning
6|🔁|Routine,train-train|அன்றாட வழக்கம்|andraada vazhakkam,routine
6|🪙|Économies,tirelire|சேமிப்பு,உண்டியல்|semippu,undiyal,savings
6|⌛|Retard de train|ரயில் தாமதம்|rayil thaamatham,train delay
6|🤯|Trou de mémoire|மறதி|marathi,forgetfulness
6|🔔|Notification|அறிவிப்பு|arivippu
7|⚖️|Équilibre|சமநிலை வாழ்க்கை|balance
7|🕰️|Ponctualité|நேரம் தவறாமை|neram thavaraamai,punctuality
7|😮‍💨|Soulagement|நிம்மதி|nimmathi,relief
8|🎯|Priorité|முன்னுரிமை|munnurimai,priority
8|🧘|Simplicité|எளிமை|elimai,simplicity
`},
{id:'savoir', e:'🔭', fr:'Culture générale', ta:'பொது அறிவு', ro:'pothu arivu', words:`
2|🪐|Planète,Saturne|கோள்,சனி கிரகம்|kol,sani giragam,planet,saturn
2|🚩|Drapeau|கொடி|kodi,flag
2|🗺️|Carte au trésor|புதையல் வரைபடம்|puthaiyal varaipadam,treasure map
3|🧑‍🚀|Station spatiale|விண்வெளி நிலையம்|vinveli nilaiyam,space station
3|🛰️|Satellite|செயற்கைக்கோள்|seyarkaikkol,satellite
3|🦠|Microbe,virus|கிருமி|kirumi,germ,virus
3|🧪|Laboratoire|ஆய்வுக்கூடம்|aayvukkoodam,laboratory
3|⚛️|Atome|அணு|anu,atom
3|🏺|Vase antique,poterie ancienne|பழங்காலப் பானை|pazhangaala paanai,ancient pot
3|👑|Trésor|புதையல்|puthaiyal,treasure
3|⚔️|Épée|வாள்|vaal,sword
3|🛡️|Bouclier|கேடயம்|kedayam,shield
3|🏹|Arc et flèche,flèche|வில் அம்பு|vil ambu,bow and arrow
4|🔴|Mars,planète rouge|செவ்வாய்க் கிரகம்|sevvaai giragam,mars
4|☀️|Système solaire|சூரியக் குடும்பம்|sooriya kudumbam,solar system
4|🕳️|Trou noir|கருந்துளை|karunthulai,black hole
4|🌌|Galaxie|விண்மீன் மண்டலம்|vinmeen mandalam,galaxy
4|🧲|Électricité|மின்சாரம்|minsaaram,electricity
4|🖨️|Imprimerie,imprimante|அச்சு இயந்திரம்|achu iyanthiram,printer
4|💡|Invention|கண்டுபிடிப்பு|kandupidippu,invention
4|🦖|Préhistoire|வரலாற்றுக்கு முந்தைய காலம்|prehistory
4|🏰|Moyen Âge|இடைக்காலம்|idaikkaalam,middle ages
4|📜|Parchemin,manuscrit|ஓலைச்சுவடி|olaichuvadi,palm leaf manuscript
4|🗿|Statue|சிலை|silai,statue
5|🍎|Gravité,Newton|புவியீர்ப்பு|puviyeerppu,gravity
5|🔥|Découverte du feu|நெருப்பின் கண்டுபிடிப்பு|neruppin kandupidippu,discovery of fire
5|☸️|Invention de la roue|சக்கரத்தின் கண்டுபிடிப்பு|sakkaraththin kandupidippu,invention of wheel
5|🌕|Premier pas sur la Lune|நிலவில் முதல் அடி|nilavil muthal adi,moon landing
5|🗳️|Élection,vote|தேர்தல்|therthal,election
5|👑|Royaume|அரசு,ராஜ்யம்|arasu,raajyam,kingdom
5|🏴|Révolution française,révolution|பிரெஞ்சுப் புரட்சி|french puratchi,revolution
5|🕊️|Gandhi|காந்தி|gandhi
5|🎨|La Joconde,Mona Lisa|மோனா லிசா|mona lisa
5|🧬|Robot humanoïde,intelligence artificielle|செயற்கை நுண்ணறிவு|seyarkai nunnarivu,ai
5|🌡️|Température|வெப்பநிலை|veppanilai,temperature
5|👑|Pharaon|பார்வோன்|paarvon,pharaoh
5|🪨|Astéroïde|சிறுகோள்|sirukol,asteroid
6|🌍|La Terre tourne|பூமி சுழல்கிறது|boomi suzhalgirathu,earth rotates
6|💰|Impôts|வரி|vari,tax
6|📜|Loi|சட்டம்|sattam,law
6|🏛️|Parlement,assemblée|நாடாளுமன்றம்|naadaalumandram,parliament
6|⏳|Siècle|நூற்றாண்டு|nootraandu,century
6|🔢|Zéro|பூஜ்யம்|poojyam,zero
6|🌐|Internet|இணையம்|inaiyam,internet
6|🧫|Vaccination|தடுப்பூசி|thaduppoosi,vaccine
6|🦁|Sphinx|ஸ்பிங்க்ஸ்|sphinx
7|⚖️|Justice|நீதி|neethi,justice
7|🕊️|Paix|அமைதி நிலை,சமாதானம்|samaathaanam,peace
7|🗽|Liberté|சுதந்திரம்|suthanthiram,freedom
7|🤝|Égalité|சமத்துவம்|samaththuvam,equality
7|🗳️|Démocratie|ஜனநாயகம்|jananaayagam,democracy
7|🧪|Hypothèse|கருதுகோள்|karuthukol,hypothesis
7|📈|Évolution|பரிணாமம்|parinaamam,evolution
7|📜|Hiéroglyphes|சித்திர எழுத்துகள்|siththira ezhuththugal,hieroglyphs
8|⏱️|Relativité,Einstein|சார்பியல் கொள்கை|saarpiyal kolgai,relativity
8|🤔|Philosophie|தத்துவம்|thaththuvam,philosophy
8|🏛️|Civilisation|நாகரிகம்|naagarigam,civilization
8|💭|Paradoxe|முரண்பாடு|muranpaadu,paradox
8|🧩|Coïncidence|தற்செயல்|tharcheyal,coincidence
`},
{id:'emotions', e:'💭', fr:'Émotions et idées', ta:'உணர்வுகள், எண்ணங்கள்', ro:'unarvugal, ennangal', words:`
2|😀|Joie,content|மகிழ்ச்சி|magizhchi,joy,happy
2|😢|Tristesse,triste|சோகம்|sogam,sad
2|😠|Colère,fâché|கோபம்|kobam,anger
2|😱|Peur|பயம்|bayam,fear
3|😲|Étonnement,surpris|வியப்பு|viyappu,surprised
3|😴|Fatigue,épuisé|களைப்பு|kalaippu,tired
3|🤒|Malade|நோய்வாய்ப்பட்டவர்|noyvaayppattavar,sick
3|😍|Amour,amoureux|காதல்,அன்பு|kaathal,anbu,love
3|🤝|Amitié,amis|நட்பு|natpu,friendship
4|😳|Timidité,timide|கூச்சம்|koocham,shy
4|😤|Fierté,fier|பெருமை|perumai,pride
4|🥱|Ennui|சலிப்பு|salippu,boredom
4|🤢|Dégoût|அருவருப்பு|aruvaruppu,disgust
4|💪|Courage|தைரியம்|thairiyam,courage
4|🤣|Fou rire|அடக்க முடியாத சிரிப்பு|adakka mudiyaatha sirippu,giggles
4|😰|Stress|மன அழுத்தம்|mana azhuththam,stress
4|💡|Idée|யோசனை|yosanai,idea
4|😄|Bonne humeur|நல்ல மனநிலை|nalla mananilai
4|😠|Mauvaise humeur|கெட்ட மனநிலை|ketta mananilai
5|😒|Jalousie|பொறாமை|poraamai,jealousy
5|😳|Honte|வெட்கம்|vetkam,shame
5|🤗|Tendresse|பாசம்|paasam,affection
5|😌|Calme,sérénité|மன அமைதி|mana amaithi,calm
5|🥺|Pitié,compassion|இரக்கம்|irakkam,pity
5|😖|Douleur|வலி|vali,pain
5|🧍|Solitude|தனிமை உணர்வு|thanimai unarvu,loneliness
5|🙌|Victoire|வெற்றி|vetri,victory
5|👎|Défaite,échec|தோல்வி|tholvi,defeat
5|🌠|Souhait,vœu|கனவு|kanavu,wish
5|😨|Cauchemar|கெட்ட கனவு|ketta kanavu,nightmare
5|🤩|Excitation|உற்சாகம்|utchaagam,urchagam
6|🤞|Espoir|நம்பிக்கை|nambikkai,hope
6|😔|Regret|வருத்தம்|varuththam,regret
6|😬|Gêne,embarras|சங்கடம்|sangadam,embarrassment
6|🫡|Respect|மரியாதை|mariyaathai,respect
6|🙏|Gratitude,reconnaissance|நன்றியுணர்வு|nandriyunarvu,gratitude
6|🤨|Doute|சந்தேகம்|santhegam,doubt
6|😇|Innocence|அப்பாவித்தனம்|appaaviththanam,innocence
6|🧠|Imagination|கற்பனை|karpanai,imagination
6|🫨|Panique|பீதி|peethi,panic
7|🥹|Nostalgie|பழைய நினைவு ஏக்கம்|pazhaiya ninaivu ekkam,nostalgia
7|🧘|Patience|பொறுமை|porumai,patience
7|😏|Orgueil|ஆணவம்|aanavam,arrogance
7|🤲|Générosité|தாராள மனம்|thaaraala manam,generosity
7|🕊️|Pardon|மன்னிப்பு|mannippu,forgiveness
7|🤝|Confiance|நம்பகத்தன்மை|nambagaththanmai,trust
7|😶|Indifférence|அலட்சியம்|alatchiyam,indifference
7|😵‍💫|Confusion|குழப்பம்|kuzhappam,confusion
7|🎯|Ambition|லட்சியம்|latchiyam,ambition
7|🍀|Chance,hasard|அதிர்ஷ்டம்|athirshtam,luck
7|✨|Émerveillement|பிரமிப்பு|pramippu,wonder
8|🧭|Destin|விதி|vithi,destiny
8|🪞|Conscience|மனசாட்சி|manasaatchi,conscience
8|🦉|Sagesse|ஞானம்|gnaanam,wisdom
8|⏳|Éternité|நித்தியம்|niththiyam,eternity
8|🎭|Ironie|நையாண்டி|naiyaandi,irony
8|🙇|Humilité|பணிவு|panivu,humility
8|🧩|Dilemme|இருதலைக்கொள்ளி நிலை|iruthalaikkolli nilai,dilemma
8|🫥|Vide,néant|வெறுமை|verumai,emptiness
8|💔|Trahison|துரோகம்|thurogam,betrayal
8|🌱|Optimisme|நேர்மறை எண்ணம்|nermarai ennam,optimism
`},
{id:'insolites', e:'🤪', fr:'Mots insolites', ta:'வினோதச் சொற்கள்', ro:'vinotha sorkal', words:`
3|🤖|Robot aspirateur|ரோபோ தூசி உறிஞ்சி|robot vacuum
3|🦶|Chatouilles|கிச்சு கிச்சு|kichu kichu,tickle
3|🫧|Bulle de savon|சோப்புக் குமிழி|soppu kumizhi,soap bubble
3|🧦|Chaussette trouée|ஓட்டைக் காலுறை|ottai kaalurai,sock with hole
4|🥸|Déguisement|மாறுவேடம்|maaruvedam,disguise
4|🪆|Poupées russes|ரஷ்யப் பொம்மைகள்|russian dolls
4|🧻|Rouleau de papier toilette|டாய்லெட் பேப்பர்|toilet paper
4|🦷|Dent de lait|பால் பல்|paal pal,milk tooth
4|🪰|Tapette à mouches|ஈ அடிக்கும் மட்டை|ee adikkum mattai,fly swatter
4|🧟|Épouvantail|சோளக்கொல்லை பொம்மை|solakkollai bommai,scarecrow
4|🎩|Lapin dans un chapeau|தொப்பியில் முயல்|thoppiyil muyal,rabbit in hat
4|🧊|Bonhomme de neige qui fond|உருகும் பனிமனிதன்|urugum panimanithan,melting snowman
4|🐰|Chaussons lapin|முயல் செருப்பு|muyal seruppu,bunny slippers
4|🥪|Sandwich géant|மிகப்பெரிய சாண்ட்விச்|migapperiya sandwich
5|🐘|Éléphant dans un magasin de porcelaine|பீங்கான் கடையில் யானை|peengaan kadaiyil yaanai,bull in china shop
5|🐟|Poisson rouge dans un bocal|கண்ணாடிக் குடுவையில் தங்கமீன்|goldfish bowl
5|🦜|Perroquet bavard|வாயாடிக் கிளி|vaayaadi kili,talking parrot
5|🧛|Dentier|பொய்ப்பல் செட்|poyppal set,dentures
5|🤧|Poil à gratter|அரிப்புப் பொடி|arippu podi,itching powder
5|🪤|Peau de banane,glissade|வாழைப்பழத் தோல்|vaazhaippazha thol,banana peel
5|🧙|Chapeau pointu|கூம்புத் தொப்பி|koombu thoppi,pointed hat
5|🐔|Poule mouillée|பயந்தாங்கொள்ளி|bayanthaangolli,coward
5|🛸|Enlèvement par des extraterrestres|வேற்றுகிரகவாசி கடத்தல்|vetrugiragavaasi kadaththal,alien abduction
5|🐄|Vache sur la Lune|நிலாவில் பசு|nilaavil pasu
5|🎹|Chat pianiste|பியானோ வாசிக்கும் பூனை|piano vaasikkum poonai
5|🩰|Éléphant en tutu|டுட்டு அணிந்த யானை|tutu anintha yaanai
5|🐌|Escargot de course|பந்தய நத்தை|panthaya naththai
5|🦒|Girafe à cravate|டை கட்டிய ஒட்டகச்சிவிங்கி|tie kattiya ottagachchivingi
6|🦖|Dinosaure à vélo|சைக்கிள் ஓட்டும் டைனோசர்|cycle ottum dinosaur
6|🐧|Pingouin au soleil|வெயிலில் பென்குயின்|veyilil penguin
6|🧞|Trois vœux|மூன்று வரங்கள்|moondru varangal,three wishes
6|🙃|Tête à l'envers|தலைகீழ்|thalaikeezh,upside down
6|🫠|Coup de chaleur|வெயில் மயக்கம்|veyil mayakkam,heat stroke
6|🥁|Charivari,tintamarre|கூச்சல் குழப்பம்|koochal kuzhappam,racket
6|🧲|Aimant à frigo|ஃப்ரிட்ஜ் காந்தம்|fridge magnet
6|👻|Fantôme peureux|பயந்த பேய்|bayantha pei
6|🐸|Pluie de grenouilles|தவளை மழை|thavalai mazhai
6|🍝|Moustache en spaghetti|ஸ்பாகெட்டி மீசை|spaghetti meesai
7|🌀|Tourbillon dans le lavabo|தொட்டியில் நீர்ச்சுழல்|thottiyil neerchuzhal,whirlpool
7|🧶|Méli-mélo|கலவைக் குழப்பம்|kalavai kuzhappam,jumble
7|🪩|Boule à facettes|டிஸ்கோ பந்து|disco ball
7|🫨|Tohu-bohu|பெரும் அமளி|perum amali,hubbub
7|👃|Éternuer en plein silence|அமைதியில் தும்மல்|amaithiyil thummal,sneeze in silence
8|🤸|Galipette,roulade|குட்டிக்கரணம்|kuttikkaranam,somersault
8|🐛|Farfelu,loufoque|விசித்திரமானவர்|visiththiramaanavar,eccentric
8|🗯️|Charabia|புரியாத பேச்சு|puriyaatha pechu,gibberish
`},
{id:'pieges', e:'🪤', fr:'Mots à pièges', ta:'தந்திரச் சொற்கள்', ro:'thanthira sorkal', words:`
3|🐭|Souris d'ordinateur|கணினி மவுஸ்|kanini mouse,computer mouse
3|🍃|Feuille de papier|காகிதத் தாள்|kaagitha thaal,sheet of paper
3|🪄|Baguette magique|மந்திரக்கோல்|manthirakkol,magic wand
3|🌲|Pomme de pin|பைன் கூம்பு|pine koombu,pine cone
4|🏗️|Grue|கிரேன்,பாரந்தூக்கி|crane,paaranthookki
4|🐘|Trompe|தும்பிக்கை|thumbikkai,trunk
4|🪶|Plume|இறகு|iragu,feather
4|📮|Timbre|தபால் தலை|thabaal thalai,stamp
4|🗺️|Carte|வரைபடம்|varaipadam,map
4|🧼|Mousse|நுரை|nurai,foam
4|🍾|Bouchon|தக்கை மூடி|thakkai moodi,cork
4|🥾|Botte de foin|வைக்கோல் கட்டு|vaikkol kattu,hay bale
4|💣|Canon|பீரங்கி|peerangi,cannon
4|👁️|Lentilles|பருப்பு|paruppu,lentils
4|🐴|Queue de cheval|குதிரைவால் கொண்டை|kuthiraivaal kondai,ponytail
4|🍰|Chou à la crème|கிரீம் பஃப்|cream puff
4|🦷|Dent de scie|ரம்பப் பல்|ramba pal,saw tooth
5|👅|Langue de chat|பூனை நாக்கு பிஸ்கட்|poonai naakku biscuit,cat tongue biscuit
5|🕳️|Nid-de-poule|சாலைக் குழி|saalai kuzhi,pothole
5|🪟|Œil-de-bœuf|வட்ட ஜன்னல்|vatta jannal,round window
5|🔨|Pied-de-biche|கடப்பாரை|kadappaarai,crowbar
5|🦵|Pied de table|மேசைக் கால்|mesai kaal,table leg
5|🌊|Bras de mer|கடல் கால்வாய்|kadal kaalvaay,sea inlet
5|🍄|Pied de champignon|காளான் தண்டு|kaalaan thandu,mushroom stem
5|🐓|Coq au vin|ஒயின் கோழிக்கறி|wine kozhikkari
5|🐸|Homme-grenouille|முக்குளிப்பு வீரர்|mukkulippu veerar,frogman
5|🐦|Tête de linotte|மறதிக்காரர்|marathikkaarar,scatterbrain
5|🎹|Queue de piano,piano à queue|பெரிய பியானோ|grand piano
5|🦁|Dent-de-lion,pissenlit|டேன்டேலியன் பூ|dandelion
5|🐟|Poisson-chat|கெளுத்தி மீன்|keluththi meen,catfish
5|🐟|Poisson-scie|ரம்ப மீன்|ramba meen,sawfish
6|🐫|Dos d'âne,ralentisseur|வேகத்தடை|vegaththadai,speed breaker
6|🐍|Langue de vipère|விஷ நாக்கு|visha naakku,gossip
6|🐺|Gueule de loup|ஓநாய் வாய்|onaai vaay,wolf mouth
6|🐂|Tête de mule,têtu|பிடிவாதக்காரர்|pidivaathakkaarar,stubborn
6|🦅|Œil de lynx|கூர்மையான பார்வை|koormaiyaana paarvai,sharp eyes
6|🐥|Chair de poule|மயிர்க்கூச்சம்|mayirkkoocham,goosebumps
6|🦢|Col de cygne|அன்னக் கழுத்து|anna kazhuththu,swan neck
6|🐈|Chat perché|தொட்டு விளையாட்டு|thottu vilaiyaattu,tag game
6|🪜|Saute-mouton|பச்சைக் குதிரை|pachai kuthirai,leapfrog
6|🍎|Pomme d'Adam|தொண்டை முடிச்சு|thondai mudichchu,adams apple
6|🤕|Œil au beurre noir|கண்ணில் அடி|kannil adi,black eye
7|🐜|Travail de fourmi|எறும்பு போல் உழைப்பு|erumbu pol uzhaippu,painstaking work
7|🐊|Larmes de crocodile|முதலைக் கண்ணீர்|muthalai kanneer,crocodile tears
7|🦁|Part du lion|சிங்கப் பங்கு|singa pangu,lion's share
7|🐑|Mouton noir|கருப்பு ஆடு|karuppu aadu,black sheep
7|🐎|Cheval de Troie|ட்ரோஜன் குதிரை|trojan kuthirai,trojan horse
7|🦋|Effet papillon|பட்டாம்பூச்சி விளைவு|pattaampoochi vilaivu,butterfly effect
7|🥬|Cœur d'artichaut|எளிதில் காதல் கொள்பவர்|elithil kaathal kolbavar
8|🐐|Bouc émissaire|பலிகடா|baligadaa,scapegoat
8|🐍|Serpent qui se mord la queue,cercle vicieux|தன் வாலைக் கடிக்கும் பாம்பு|vicious circle
8|🦚|Fier comme un paon|மயில் போல் கர்வம்|mayil pol karvam,proud as a peacock
8|🐘|L'éléphant dans la pièce|அறையில் யானை|araiyil yaanai,elephant in the room
8|🦜|Répéter comme un perroquet|கிளிப்பிள்ளை போல் சொல்|kilippillai pol sol,parrot fashion
`}
];

/* Base de mots du jeu Kirukkal ! (கிறுக்கல்)
   Une ligne = un mot :  niveau | emoji | français | tamoul | phonétique
   - niveau : 1 = facile, 2 = moyen, 3 = difficile
   - plusieurs réponses acceptées : les séparer par des virgules (la première est affichée)
   Exemple :  1|🐘|Éléphant|யானை|yaanai,yanai
   Vous pouvez aussi ajouter ou corriger des mots depuis la page « Gérer les mots » du jeu,
   puis télécharger le nouveau fichier words.js pour le remplacer ici. */
window.KIRUKKAL_CATS = [
{id:'animaux', e:'🐘', fr:'Animaux', ta:'விலங்குகள்', ro:'vilangugal', words:`
1|🐘|Éléphant|யானை|yaanai,yanai,elephant
1|🐱|Chat|பூனை|poonai,punai,cat
1|🐶|Chien|நாய்|naai,nai,dog
1|🐟|Poisson|மீன்|meen,min,fish
1|🐍|Serpent|பாம்பு|paambu,pambu,snake
1|🦁|Lion|சிங்கம்|singam,lion
1|🐄|Vache|பசு,மாடு|pasu,maadu,cow
1|🐔|Poule|கோழி|kozhi,kozi,koli,poulet
2|🐒|Singe|குரங்கு|kurangu,monkey
2|🦚|Paon|மயில்|mayil,peacock
2|🐢|Tortue|ஆமை|aamai,amai,turtle
2|🦒|Girafe|ஒட்டகச்சிவிங்கி|ottagachivingi,giraffe
2|🐪|Chameau|ஒட்டகம்|ottagam,camel
2|🦜|Perroquet|கிளி|kili,parrot
2|🐊|Crocodile|முதலை|mudhalai,muthalai,crocodile
2|🐌|Escargot|நத்தை|naththai,nathai,snail
3|🦇|Chauve-souris|வௌவால்|vavvaal,vavval,bat
3|🐙|Pieuvre,poulpe|ஆக்டோபஸ்,எண்காலி|octopus,enkaali
3|🦔|Hérisson|முள்ளம்பன்றி|mullampanri,mullampandri
3|🦈|Requin|சுறா|suraa,sura,shark
`},
{id:'nourriture', e:'🍛', fr:'Nourriture', ta:'உணவு', ro:'unavu', words:`
1|🍚|Riz|சாதம்,அரிசி|saatham,satham,arisi,rice
1|🥚|Œuf|முட்டை|muttai,egg
1|🍕|Pizza|பீட்சா|peetsaa,pizza
1|🍦|Glace|ஐஸ்கிரீம்|icecream,ice cream
1|🍞|Pain|ரொட்டி,பிரெட்|rotti,bread
1|🎂|Gâteau|கேக்|cake,keik
2|🫓|Dosa|தோசை|dosai,dosa,thosai
2|🍘|Idli|இட்லி|idli,itli
2|🍔|Burger,hamburger|பர்கர்|burger
2|🍜|Nouilles|நூடுல்ஸ்|noodles
2|🥛|Lait|பால்|paal,pal,milk
2|☕|Café|காபி|kaapi,kapi,coffee
2|🍬|Bonbon|மிட்டாய்|mittaai,mittai,candy
3|🍯|Miel|தேன்|thaen,then,honey
3|🍩|Vada|வடை|vadai,vada
3|🥘|Biryani|பிரியாணி|biriyaani,biryani
3|🍮|Payasam|பாயசம்|paayasam,payasam
3|🍿|Pop-corn|பாப்கார்ன்|popcorn
`},
{id:'fruits', e:'🥭', fr:'Fruits et légumes', ta:'பழங்கள், காய்கறிகள்', ro:'pazhangal, kaaigarigal', words:`
1|🍎|Pomme|ஆப்பிள்|aappil,apple
1|🍌|Banane|வாழைப்பழம்|vaazhaippazham,vazhaipazham,banana
1|🥭|Mangue|மாம்பழம்|maambazham,mambazham,mango
1|🍉|Pastèque|தர்பூசணி|tharboosani,tharpusani,watermelon
1|🥕|Carotte|கேரட்|carrot
1|🍇|Raisin|திராட்சை|thiraatchai,thratchai,grapes
2|🍍|Ananas|அன்னாசி|annaasi,annasi,pineapple
2|🥥|Noix de coco,coco|தேங்காய்|thengaai,thengai,coconut
2|🍅|Tomate|தக்காளி|thakkaali,thakkali,tomato
2|🧅|Oignon|வெங்காயம்|vengaayam,vengayam,onion
2|🌶️|Piment|மிளகாய்|milagaai,milagai,chilli
2|🍋|Citron|எலுமிச்சை|elumichai,lemon
3|🍆|Aubergine|கத்தரிக்காய்|kaththarikkaai,kathirikai,brinjal
3|🥔|Pomme de terre,patate|உருளைக்கிழங்கு|urulaikizhangu,urulaikilangu,potato
3|🍈|Jacquier,jaque|பலாப்பழம்|palaappazham,palapazham,jackfruit
3|🥒|Concombre|வெள்ளரிக்காய்|vellarikkaai,vellarikai,cucumber
`},
{id:'objets', e:'🔑', fr:'Objets du quotidien', ta:'அன்றாடப் பொருட்கள்', ro:'andraada porutkal', words:`
1|🔑|Clé|சாவி|saavi,savi,key
1|📱|Téléphone|போன்,கைபேசி|phone,kaipesi
1|📺|Télévision,télé|டிவி,தொலைக்காட்சி|tivi,tv,tholaikaatchi
1|☂️|Parapluie|குடை|kudai,umbrella
1|🛏️|Lit|கட்டில்|kattil,bed
1|🪑|Chaise|நாற்காலி|naarkaali,narkali,chair
1|👓|Lunettes|கண்ணாடி|kannaadi,kannadi,glasses
2|⌚|Montre|கடிகாரம்|kadigaaram,kadikaram,watch
2|🪥|Brosse à dents|பல் துலக்கி,டூத் பிரஷ்|pal thulakki,toothbrush
2|🕯️|Bougie|மெழுகுவர்த்தி|mezhuguvarthi,meluguvarthi,candle
2|✂️|Ciseaux|கத்தரிக்கோல்|kaththarikkol,kathirikol,scissors
2|💡|Ampoule,lampe|விளக்கு,பல்பு|vilakku,bulb
3|🧺|Panier|கூடை|koodai,kudai,basket
3|🪮|Peigne|சீப்பு|seeppu,seepu,comb
3|🧲|Aimant|காந்தம்|kaantham,kantham,magnet
3|🪁|Cerf-volant|பட்டம்|pattam,kite
`},
{id:'metiers', e:'👩‍⚕️', fr:'Métiers', ta:'தொழில்கள்', ro:'thozhilgal', words:`
1|👮|Policier,police|போலீஸ்,காவலர்|police,kaavalar
1|🧑‍⚕️|Docteur,médecin|மருத்துவர்,டாக்டர்|maruththuvar,maruthuvar,doctor
1|🧑‍🍳|Cuisinier|சமையல்காரர்|samayalkaarar,samayalkarar,cook
1|🧑‍🏫|Professeur,prof,maître,maîtresse|ஆசிரியர்,டீச்சர்|aasiriyar,asiriyar,teacher
2|🧑‍🚒|Pompier|தீயணைப்பு வீரர்|theeyanaippu veerar,fireman
2|🧑‍🌾|Agriculteur,fermier,paysan|விவசாயி|vivasaayi,vivasayi,farmer
2|🧑‍✈️|Pilote|விமானி,பைலட்|vimaani,vimani,pilot
2|💇|Coiffeur|முடிதிருத்துபவர்,பார்பர்|barber,mudithiruthubavar
2|🧑‍🚀|Astronaute|விண்வெளி வீரர்|vinveli veerar,astronaut
3|🧑‍⚖️|Juge|நீதிபதி|neethipathi,nithipathi,judge
3|🧑‍🔧|Mécanicien|மெக்கானிக்|mechanic,mekanik
3|🎤|Chanteur|பாடகர்|paadagar,padagar,singer
3|🦷|Dentiste|பல் மருத்துவர்|pal maruththuvar,dentist
3|📮|Facteur|தபால்காரர்|thabaalkaarar,thabalkarar,postman
`},
{id:'sports', e:'⚽', fr:'Sports', ta:'விளையாட்டு', ro:'vilaiyaattu', words:`
1|⚽|Football,foot|கால்பந்து|kaalpanthu,kalpanthu,football
1|🏏|Cricket|கிரிக்கெட்|cricket,kirikket
1|🏊|Natation|நீச்சல்|neechal,nichal,swimming
1|🚴|Cyclisme,vélo|சைக்கிள் ஓட்டுதல்,சைக்கிள்|cycle,cycling
2|🏀|Basket,basketball|கூடைப்பந்து|koodaipanthu,basketball
2|🎾|Tennis|டென்னிஸ்|tennis
2|🏸|Badminton|பூப்பந்து,பேட்மிண்டன்|pooppanthu,badminton
2|🥊|Boxe|குத்துச்சண்டை|kuththuchandai,boxing
2|🏃|Course,course à pied|ஓட்டம்|ottam,running
3|🤸|Gymnastique|ஜிம்னாஸ்டிக்ஸ்|gymnastics
3|♟️|Échecs|சதுரங்கம்|chathurangam,sathurangam,chess
3|🏹|Tir à l'arc|வில்வித்தை|vilviththai,vilvithai,archery
3|🤼|Kabaddi|கபடி|kabadi,kabaddi
3|🧘|Yoga|யோகா|yoga
`},
{id:'personnages', e:'🦸', fr:'Personnages', ta:'கதாபாத்திரங்கள்', ro:'kathaapaaththirangal', words:`
1|👑|Roi|ராஜா,அரசன்|raja,raaja,arasan,king
1|👸|Princesse|இளவரசி|ilavarasi,princess
1|🤡|Clown|கோமாளி|komaali,komali,joker
1|👻|Fantôme|பேய்|pei,pey,ghost
2|🧙|Sorcier,magicien|மந்திரவாதி|manthiravaathi,manthiravathi,magician
2|🧛|Vampire|ரத்தக் காட்டேரி,வாம்பயர்|vampire,raththa kaatteri
2|🦸|Super-héros|சூப்பர் ஹீரோ|superhero,super hero
2|🎅|Père Noël|கிறிஸ்துமஸ் தாத்தா|christmas thaathaa,christmas thatha,santa
2|🏴‍☠️|Pirate|கடற்கொள்ளையன்|kadarkollaiyan,pirate
3|🤖|Robot|ரோபோ,இயந்திர மனிதன்|robo,robot
3|🧜|Sirène|கடல்கன்னி|kadalkanni,mermaid
3|🧞|Génie|பூதம்|pootham,putham,genie
3|🥷|Ninja|நிஞ்ஜா|ninja
3|👽|Extraterrestre,alien|வேற்றுகிரகவாசி|vetrugragavaasi,alien
`},
{id:'transports', e:'🚗', fr:'Transports', ta:'வாகனங்கள்', ro:'vaaganangal', words:`
1|🚗|Voiture|கார்|car,kaar
1|🚌|Bus|பஸ்,பேருந்து|bus,perunthu
1|✈️|Avion|விமானம்|vimaanam,vimanam,flight,plane
1|🚲|Vélo,bicyclette|சைக்கிள்,மிதிவண்டி|cycle,mithivandi
1|🚆|Train|ரயில்|rayil,train
2|🛺|Rickshaw,tuk-tuk|ஆட்டோ|auto
2|🚢|Paquebot,bateau,navire|கப்பல்|kappal,ship
2|🛶|Barque,canoë|படகு|padagu,padaku,boat
2|🚁|Hélicoptère|ஹெலிகாப்டர்|helicopter
2|🏍️|Moto|பைக்,மோட்டார் சைக்கிள்|bike,motorcycle
2|🚀|Fusée|ராக்கெட்|rocket
3|🚑|Ambulance|ஆம்புலன்ஸ்|ambulance
3|🚜|Tracteur|டிராக்டர்|tractor
3|🚚|Camion|லாரி|laari,lari,lorry,truck
3|🎈|Montgolfière|வெப்பக்காற்று பலூன்|balloon,veppakkaatru balloon
`},
{id:'films', e:'🎬', fr:'Films tamouls', ta:'தமிழ் படங்கள்', ro:'thamizh padangal', words:`
2|🕶️|Baasha|பாட்ஷா|baasha,basha,batsha
2|🤖|Enthiran|எந்திரன்|enthiran,endhiran,robot
2|🔪|Kaththi|கத்தி|kaththi,kathi
2|🔫|Vikram|விக்ரம்|vikram
2|🤼|Ghilli|கில்லி|ghilli,gilli
2|🌹|Roja|ரோஜா|roja
2|🎓|Master|மாஸ்டர்|master
3|👑|Ponniyin Selvan|பொன்னியின் செல்வன்|ponniyin selvan,ps
3|⚽|Bigil|பிகில்|bigil
3|🦁|Leo|லியோ|leo
3|🕺|Muthu|முத்து|muthu
3|🎭|Anniyan|அந்நியன்|anniyan,aniyan
3|🔐|Jailer|ஜெயிலர்|jailer
3|🪄|Mersal|மெர்சல்|mersal
3|🔥|Kabali|கபாலி|kabali
`},
{id:'culture', e:'🪔', fr:'Culture tamoule', ta:'தமிழ் கலாச்சாரம்', ro:'thamizh kalaachaaram', words:`
1|🪔|Lampe à huile|விளக்கு,குத்துவிளக்கு|vilakku,kuthuvilakku
1|🥁|Tambour|மேளம்|melam,meelam,drum
2|🌸|Kolam|கோலம்|kolam,rangoli
2|🍲|Pongal|பொங்கல்|pongal
2|🥻|Sari|சேலை,புடவை|selai,saree,pudavai
2|💃|Bharatanatyam|பரதநாட்டியம்|bharathanaattiyam,bharathanatyam,bharatanatyam
2|🛕|Temple|கோவில்|kovil,koyil,temple
2|🐂|Jallikattu|ஜல்லிக்கட்டு|jallikattu,jallikkattu
2|🪷|Lotus,fleur de lotus|தாமரை|thaamarai,thamarai,lotus
3|🎆|Deepavali,Diwali|தீபாவளி|deepavali,dipavali,diwali
3|🌼|Jasmin,guirlande de jasmin|மல்லிகைப்பூ,மல்லிகை|malligai,malligaipoo,jasmine
3|💍|Thali|தாலி|thaali,thali
3|💒|Mariage|கல்யாணம்,திருமணம்|kalyaanam,kalyanam,thirumanam
3|🔴|Pottu,bindi|பொட்டு|pottu,bindi
3|🌴|Palmier|பனை மரம்|panai maram,panai
3|🎶|Veena|வீணை|veenai,veena
`},
{id:'expressions', e:'💬', fr:'Expressions', ta:'சொற்றொடர்கள்', ro:'sotrodargal', words:`
2|🎂|Joyeux anniversaire|பிறந்தநாள் வாழ்த்துக்கள்|piranthanaal vaazhthukkal,happy birthday
2|🙏|Bonjour,vanakkam|வணக்கம்|vanakkam
2|😴|Faire la sieste,sieste|குட்டித் தூக்கம்|kutti thookkam,nap
2|⏰|En retard|தாமதம்,லேட்|thaamatham,thamatham,late
3|😍|Coup de foudre|முதல் பார்வையில் காதல்|mudhal paarvaiyil kaadhal,love at first sight
3|😂|Éclater de rire|வாய்விட்டுச் சிரி|vaaivittu siri
3|🥶|Froid de canard|கடும் குளிர்|kadum kulir
3|🌧️|Il pleut des cordes|பேய் மழை|pei mazhai,pey mazhai
3|🐢|Lent comme une tortue|ஆமை வேகம்|aamai vegam,amai vegam
3|🦊|Rusé comme un renard|நரித் தந்திரம்|nari thanthiram
3|🍰|C'est du gâteau|ரொம்ப சுலபம்|romba sulabam
3|💔|Cœur brisé|உடைந்த இதயம்|udaintha idhayam,broken heart
3|💸|Jeter l'argent par les fenêtres|பணத்தை வீணாக்கு|panaththai veenaakku
3|🛌|Dormir comme un bébé|குழந்தை போல் தூங்கு|kuzhanthai pol thoongu
`},
{id:'famille', e:'👨‍👩‍👧', fr:'Famille', ta:'குடும்பம்', ro:'kudumbam', words:`
1|👶|Bébé|குழந்தை,பாப்பா|kuzhanthai,kulanthai,paappa,baby
1|👵|Grand-mère,mamie|பாட்டி|paatti,patti
1|👴|Grand-père,papi,papy|தாத்தா|thaathaa,thatha
1|👩|Maman,mère|அம்மா|amma
1|👨|Papa,père|அப்பா|appa
2|👦|Frère|சகோதரன்,அண்ணன்,தம்பி|sagodharan,annan,anna,thambi
2|👧|Sœur|சகோதரி,அக்கா,தங்கை|sagodhari,akka,thangai
2|👰|Mariée|மணப்பெண்|manappen,manapen,bride
2|🤵|Marié|மணமகன்|manamagan,mappillai,groom
2|👯|Jumeaux,jumelles|இரட்டையர்|irattaiyar,rettai,twins
3|🍼|Biberon|பால் புட்டி|paal putti,feeding bottle
3|🧸|Nounours|கரடி பொம்மை|karadi bommai,teddy
3|🎉|Anniversaire|பிறந்தநாள்|piranthanaal,birthday
3|📸|Photo de famille|குடும்பப் புகைப்படம்|kudumba pugaippadam,family photo
`},
{id:'actions', e:'🏃', fr:'Actions et verbes', ta:'செயல்கள்', ro:'seyalgal', words:`
1|😴|Dormir|தூங்கு|thoongu,thungu,sleep
1|🍽️|Manger|சாப்பிடு|saappidu,sapidu,eat
1|🏃|Courir|ஓடு|odu,run
1|😭|Pleurer|அழு|azhu,alu,cry
1|😂|Rire|சிரி|siri,laugh
2|💃|Danser|நடனமாடு,ஆடு|nadanamaadu,aadu,dance
2|🏊|Nager|நீந்து|neenthu,swim
2|🎤|Chanter|பாடு|paadu,padu,sing
2|📖|Lire|படி|padi,read
2|✍️|Écrire|எழுது|ezhuthu,eluthu,write
2|🧗|Grimper|ஏறு|eru,climb
3|🤧|Éternuer|தும்மு|thummu,sneeze
3|🥱|Bâiller|கொட்டாவி விடு|kottaavi,kottavi vidu,yawn
3|🧹|Balayer|பெருக்கு|perukku,sweep
3|🤝|Serrer la main|கை குலுக்கு|kai kulukku,handshake
3|🎣|Pêcher|மீன் பிடி|meen pidi,fishing
`},
{id:'lieux', e:'🗺️', fr:'Lieux', ta:'இடங்கள்', ro:'idangal', words:`
1|🏠|Maison|வீடு|veedu,vidu,house
1|🏫|École|பள்ளிக்கூடம்,பள்ளி|pallikoodam,palli,school
1|🏖️|Plage|கடற்கரை|kadarkarai,beach
1|🏥|Hôpital|மருத்துவமனை,ஆஸ்பத்திரி|maruththuvamanai,hospital,aaspathiri
2|⛰️|Montagne|மலை|malai,mountain
2|🌳|Forêt|காடு|kaadu,kadu,forest
2|🏝️|Île|தீவு|theevu,thivu,island
2|🏜️|Désert|பாலைவனம்|paalaivanam,palaivanam,desert
2|🗼|Tour Eiffel|ஈபிள் கோபுரம்|eiffel gopuram,eiffel tower,eiffel
2|🎡|Fête foraine|கேளிக்கை பூங்கா|kelikkai poonga,funfair
3|🏰|Château|அரண்மனை,கோட்டை|aranmanai,kottai,castle
3|🛒|Supermarché|சூப்பர் மார்க்கெட்|supermarket
3|🛫|Aéroport|விமான நிலையம்|vimaana nilaiyam,vimana nilayam,airport
3|🌋|Volcan|எரிமலை|erimalai,volcano
3|🏟️|Stade|மைதானம்|maidhaanam,maithanam,stadium
3|🏞️|Cascade|நீர்வீழ்ச்சி|neervizhchi,nirvilchi,waterfall
`}
];

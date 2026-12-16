/* =====================================================================
   QUI SUIS-JE ? — 2e série : personnages de l'Ancien Testament.

   P(id, nom, portrait en émojis, niveau, [4 indices [FR, TA]], référence)
   - nom : un nom du dictionnaire BFGC.NAMES (content/_lib.js), ou 'Français|தமிழ்' ;
   - les indices vont du plus difficile (1er) au plus facile (4e) ; chacun doit être exact
     et l'ensemble ne doit désigner qu'un seul personnage ;
   - niveau : 1 très connu, 2 connu, 3 moins connu ;
   - référence tamoule, prononciation et Testament : calculés.
   ⚠️ TAMOUL : rédigé par l'assistant (Claude), « Traduit automatiquement », à relire.
   ===================================================================== */
(function(){
const C = window.BFGC, L = window.BFG_PERSONNAGES = window.BFG_PERSONNAGES || [];
const NT_FIRST = C.BOOKS.findIndex(b => b[0] === 'Matthieu');
const P = window.BFG_P = (id, name, e, l, c, ref) => {
  if (L.some(x => x.id === id)) throw new Error('Personnage en double : ' + id);
  const i = C.BOOKS.findIndex(b => ref.startsWith(b[0] + ' '));
  L.push({id, n:C.t(name), e, t: i >= NT_FIRST ? 'NT' : 'AT', l, c:c.map(([fr, ta]) => C.s(fr, ta)), ref:C.ref(ref)});
};

P('adam', 'Adam', '🧑🌳🍎', 1, [
  ['J\'ai donné des noms à tous les animaux.', 'எல்லா மிருகங்களுக்கும் நான் பேரிட்டேன்.'],
  ['Pendant que je dormais, Dieu a pris une de mes côtes.', 'நான் நித்திரையாயிருக்கையில் தேவன் என் விலா எலும்புகளில் ஒன்றை எடுத்தார்.'],
  ['J\'ai été formé de la poussière de la terre.', 'நான் பூமியின் மண்ணினால் உருவாக்கப்பட்டேன்.'],
  ['Je suis le premier homme.', 'நான் முதல் மனுஷன்.']], 'Genèse 2.7, 2.19-22');
P('eve', 'Ève', '👩🍎🐍', 1, [
  ['Mon nom signifie que je suis la mère de tous les vivants.', 'உயிருள்ளோர் எல்லாருக்கும் தாய் என்பதால் எனக்கு இந்தப் பெயர் வந்தது.'],
  ['Mes fils s\'appelaient Caïn, Abel et Seth.', 'காயீன், ஆபேல், சேத் என் குமாரர்.'],
  ['Le serpent m\'a séduite et j\'ai mangé du fruit défendu.', 'சர்ப்பம் என்னை வஞ்சித்தது; விலக்கப்பட்ட கனியைப் புசித்தேன்.'],
  ['Je suis la première femme.', 'நான் முதல் ஸ்திரீ.']], 'Genèse 3.1-6, 3.20 ; 4.1-2, 4.25');
P('cain', 'Caïn', '👨‍🌾🌾😠', 2, [
  ['J\'ai bâti une ville et je lui ai donné le nom de mon fils Hénoc.', 'நான் ஒரு பட்டணத்தைக் கட்டி, என் குமாரன் ஏனோக்கின் பெயரை அதற்கு இட்டேன்.'],
  ['J\'étais laboureur et j\'ai offert à Dieu des fruits de la terre.', 'நான் நிலத்தைப் பயிரிடுகிறவன்; நிலத்தின் கனிகளைத் தேவனுக்குக் காணிக்கையாகக் கொண்டுவந்தேன்.'],
  ['J\'ai répondu à Dieu : « Suis-je le gardien de mon frère ? »', '«என் சகோதரனுக்கு நான் காவலாளியோ?» என்று தேவனிடம் சொன்னேன்.'],
  ['J\'ai tué mon frère Abel.', 'என் சகோதரன் ஆபேலைக் கொன்றேன்.']], 'Genèse 4.1-17');
P('mathusalem', 'Mathusalem', '👴⏳🎂', 3, [
  ['Mon père Hénoc marcha avec Dieu, puis il ne fut plus.', 'என் தகப்பன் ஏனோக்கு தேவனோடு சஞ்சரித்து, காணப்படாமற்போனான்.'],
  ['Mon fils s\'appelait Lémec.', 'என் குமாரனின் பெயர் லாமேக்கு.'],
  ['Noé était mon petit-fils.', 'நோவா என் பேரன்.'],
  ['J\'ai vécu neuf cent soixante-neuf ans.', 'நான் தொள்ளாயிரத்து அறுபத்தொன்பது வருஷம் உயிரோடிருந்தேன்.']], 'Genèse 5.21-29');
P('sara', 'Sara', '👵😄👶', 1, [
  ['Autrefois, je m\'appelais Saraï.', 'முன்பு என் பெயர் சாராய்.'],
  ['J\'ai ri en moi-même en entendant la promesse, à l\'entrée de la tente.', 'கூடார வாசலில் வாக்குத்தத்தத்தைக் கேட்டு எனக்குள்ளே நகைத்தேன்.'],
  ['J\'ai eu mon fils à quatre-vingt-dix ans.', 'தொண்ணூறு வயதில் என் மகனைப் பெற்றேன்.'],
  ['Je suis la femme d\'Abraham et la mère d\'Isaac.', 'நான் ஆபிரகாமின் மனைவி, ஈசாக்கின் தாய்.']], 'Genèse 17.15-17 ; 18.10-12 ; 21.1-3');
P('lot', 'Lot', '🏃🏙️🔥', 3, [
  ['J\'ai choisi pour moi toute la plaine du Jourdain.', 'யோர்தானுக்கு அருகான சமபூமி முழுவதையும் நான் தெரிந்துகொண்டேன்.'],
  ['Deux anges sont venus chez moi un soir.', 'ஒரு சாயங்காலம் இரண்டு தூதர்கள் என் வீட்டுக்கு வந்தார்கள்.'],
  ['Ma femme a regardé en arrière et elle est devenue une statue de sel.', 'என் மனைவி பின்னிட்டுப் பார்த்து உப்புத்தூணானாள்.'],
  ['Je suis le neveu d\'Abraham et j\'habitais Sodome.', 'நான் ஆபிரகாமின் சகோதரன் மகன்; சோதோமில் குடியிருந்தேன்.']], 'Genèse 13.10-12 ; 19.1, 19.26');
P('isaac', 'Isaac', '👦🪵🐏', 2, [
  ['J\'ai creusé de nouveau les puits que les Philistins avaient comblés.', 'பெலிஸ்தர் தூர்த்துப்போட்ட கிணறுகளை நான் மறுபடியும் தோண்டினேன்.'],
  ['Mon nom rappelle le rire de ma mère.', 'என் பெயர் என் தாயின் நகைப்பை நினைப்பூட்டுகிறது.'],
  ['J\'ai porté le bois sur la montagne ; un bélier a été offert à ma place.', 'நான் மலையில் கட்டைகளைச் சுமந்தேன்; எனக்குப் பதிலாக ஒரு ஆட்டுக்கடா பலியிடப்பட்டது.'],
  ['Je suis le fils d\'Abraham et le père d\'Ésaü et de Jacob.', 'நான் ஆபிரகாமின் குமாரன்; ஏசாவுக்கும் யாக்கோபுக்கும் தகப்பன்.']], 'Genèse 21.3-6 ; 22.6-13 ; 26.18');
P('rebecca', 'Rebecca', '👩🏺🐪', 2, [
  ['Mon frère s\'appelait Laban.', 'என் சகோதரனின் பெயர் லாபான்.'],
  ['J\'ai puisé de l\'eau pour un voyageur et pour ses dix chameaux.', 'ஒரு பிரயாணிக்கும் அவன் பத்து ஒட்டகங்களுக்கும் தண்ணீர் மொண்டு கொடுத்தேன்.'],
  ['J\'ai aidé mon fils préféré à recevoir la bénédiction de son père.', 'என் பிரியமான மகன் தகப்பனின் ஆசீர்வாதத்தைப் பெற உதவினேன்.'],
  ['Je suis la femme d\'Isaac et la mère de jumeaux.', 'நான் ஈசாக்கின் மனைவி; இரட்டைப் பிள்ளைகளின் தாய்.']], 'Genèse 24.15-29 ; 25.21-26 ; 27.5-17');
P('esau', 'Ésaü', '🏹🍲🧔', 2, [
  ['On m\'appelle aussi Édom.', 'எனக்கு ஏதோம் என்ற பெயரும் உண்டு.'],
  ['J\'étais un habile chasseur, un homme des champs.', 'நான் வேட்டையில் வல்லவன், வனசஞ்சாரி.'],
  ['J\'ai vendu mon droit d\'aînesse pour un potage de lentilles.', 'பயற்றங்கூழுக்காக என் சேஷ்டபுத்திரபாகத்தை விற்றேன்.'],
  ['Je suis le frère jumeau de Jacob.', 'நான் யாக்கோபின் இரட்டைச் சகோதரன்.']], 'Genèse 25.24-34');
P('jacob', 'Jacob', '🪜👼🐑', 1, [
  ['J\'ai travaillé quatorze ans chez mon oncle pour épouser ses deux filles.', 'என் மாமனின் இரண்டு குமாரத்திகளுக்காகப் பதினான்கு வருஷம் வேலைசெய்தேன்.'],
  ['J\'ai lutté toute une nuit et j\'ai reçu le nom d\'Israël.', 'இரவு முழுவதும் போராடி, இஸ்ரவேல் என்ற பெயரைப் பெற்றேன்.'],
  ['En songe, j\'ai vu une échelle qui touchait le ciel.', 'சொப்பனத்தில் வானத்தை எட்டும் ஏணியைக் கண்டேன்.'],
  ['J\'ai eu douze fils, dont Joseph.', 'யோசேப்பு உட்பட எனக்குப் பன்னிரண்டு குமாரர்.']], 'Genèse 28.12 ; 29.20-30 ; 32 ; 35.22');
P('rachel', 'Rachel', '👩🐑💕', 3, [
  ['Je suis morte en donnant naissance à mon second fils, sur le chemin d\'Éphrata.', 'எப்பிராத்தாவுக்குப் போகும் வழியில் என் இரண்டாம் மகனைப் பெற்று மரித்தேன்.'],
  ['J\'étais bergère : je gardais les brebis de mon père Laban.', 'நான் என் தகப்பன் லாபானின் ஆடுகளை மேய்த்தேன்.'],
  ['Jacob a servi sept années pour moi, et elles lui parurent comme quelques jours.', 'யாக்கோபு எனக்காக ஏழு வருஷம் வேலைசெய்தான்; அவை அவனுக்குக் கொஞ்ச நாளாகத் தோன்றின.'],
  ['Je suis la mère de Joseph et de Benjamin.', 'நான் யோசேப்புக்கும் பென்யமீனுக்கும் தாய்.']], 'Genèse 29.9-20 ; 30.22-24 ; 35.16-19');
P('aaron', 'Aaron', '🧔🪄🌸', 2, [
  ['Ma verge a fleuri et a produit des amandes.', 'என் கோல் துளிர்த்துப் பூத்து வாதுமைப் பழங்களைக் கொடுத்தது.'],
  ['Le peuple m\'a demandé de fabriquer un veau d\'or.', 'ஜனங்கள் என்னிடம் பொன் கன்றுக்குட்டியைச் செய்யும்படி கேட்டார்கள்.'],
  ['J\'ai été le premier souverain sacrificateur d\'Israël.', 'நான் இஸ்ரவேலின் முதல் பிரதான ஆசாரியன்.'],
  ['Je parlais à Pharaon à la place de mon frère Moïse.', 'என் சகோதரன் மோசேக்குப் பதிலாக நான் பார்வோனிடம் பேசினேன்.']], 'Exode 4.14-16 ; 32.1-4 ; Nombres 17');
P('marie-soeur', 'Marie (sœur de Moïse)', '👩🥁🌊', 3, [
  ['J\'ai été frappée de lèpre pendant sept jours après avoir parlé contre mon frère.', 'என் சகோதரனுக்கு விரோதமாய்ப் பேசினதால் ஏழு நாள் குஷ்டரோகியாயிருந்தேன்.'],
  ['On m\'appelle « la prophétesse ».', 'என்னைத் «தீர்க்கதரிசி» என்று அழைக்கிறார்கள்.'],
  ['Après la mer Rouge, j\'ai pris un tambourin et j\'ai chanté avec les femmes.', 'சிவந்த சமுத்திரத்தைக் கடந்தபின் தம்புரை எடுத்து ஸ்திரீகளோடு பாடினேன்.'],
  ['Je suis la sœur d\'Aaron et de Moïse.', 'நான் ஆரோனுக்கும் மோசேக்கும் சகோதரி.']], 'Exode 15.20-21 ; Nombres 12.1-15');
P('caleb', 'Caleb', '🕵️🍇⛰️', 3, [
  ['À quatre-vingt-cinq ans, j\'étais encore aussi vigoureux qu\'à quarante.', 'எண்பத்தைந்து வயதிலும் நாற்பது வயதில் இருந்ததுபோல் பலமுள்ளவனாயிருந்தேன்.'],
  ['J\'ai reçu Hébron en héritage.', 'எப்ரோன் எனக்குச் சுதந்தரமாகக் கொடுக்கப்பட்டது.'],
  ['J\'ai fait partie des douze hommes envoyés pour explorer Canaan.', 'கானானை வேவுபார்க்க அனுப்பப்பட்ட பன்னிரண்டு பேரில் நானும் ஒருவன்.'],
  ['Devant le peuple effrayé, j\'ai dit : « Montons, emparons-nous du pays, nous y serons vainqueurs ! »', 'பயந்த ஜனங்களுக்கு முன்: «நாம் உடனே போய் அதைச் சுதந்தரித்துக்கொள்வோம்; நாம் அதை எளிதாய் ஜெயித்துக்கொள்ளலாம்» என்றேன்.']], 'Nombres 13.30 ; 14.6-9 ; Josué 14.6-14');
P('balaam', 'Balaam', '🫏🗣️👼', 3, [
  ['Je suis fils de Beor et j\'habitais à Pethor, sur le fleuve.', 'நான் பேயோரின் குமாரன்; நதியருகே பெத்தோரில் குடியிருந்தேன்.'],
  ['Le roi Balak m\'a appelé pour maudire Israël.', 'இஸ்ரவேலைச் சபிக்கப் பாலாக் ராஜா என்னை அழைத்தான்.'],
  ['Au lieu de maudire, j\'ai béni le peuple trois fois.', 'சபிப்பதற்குப் பதிலாக மூன்று முறை ஜனங்களை ஆசீர்வதித்தேன்.'],
  ['Mon ânesse m\'a parlé.', 'என் கழுதை என்னோடு பேசியது.']], 'Nombres 22.5-6, 22.28 ; 24.10');
P('rahab', 'Rahab', '👩🏠🧵', 2, [
  ['Mon nom figure dans la généalogie de Jésus, comme mère de Boaz.', 'போவாசின் தாயாக என் பெயர் இயேசுவின் வம்ச வரலாற்றில் உள்ளது.'],
  ['Ma maison était sur la muraille de la ville.', 'என் வீடு பட்டணத்து அலங்கத்தின்மேல் இருந்தது.'],
  ['J\'ai attaché un cordon de fil cramoisi à ma fenêtre.', 'என் ஜன்னலில் சிவப்பு நூல் கயிற்றைக் கட்டினேன்.'],
  ['J\'ai caché les deux espions d\'Israël à Jéricho.', 'எரிகோவில் இஸ்ரவேலின் இரண்டு வேவுகாரரை ஒளித்துவைத்தேன்.']], 'Josué 2.1-21 ; Matthieu 1.5');
P('debora', 'Débora', '👩‍⚖️🌴⚔️', 3, [
  ['J\'ai chanté un cantique avec Barak après la victoire.', 'வெற்றிக்குப் பின் பாராக்குடன் ஒரு பாட்டுப் பாடினேன்.'],
  ['J\'étais la femme de Lappidoth.', 'நான் லபிதோத்தின் மனைவி.'],
  ['Je siégeais sous un palmier et les enfants d\'Israël montaient vers moi.', 'நான் ஒரு பேரீச்சமரத்தின் கீழ் அமர்ந்திருந்தேன்; இஸ்ரவேல் புத்திரர் என்னிடம் வந்தார்கள்.'],
  ['J\'étais prophétesse et juge en Israël.', 'நான் தீர்க்கதரிசியும் இஸ்ரவேலின் நியாயாதிபதியுமாயிருந்தேன்.']], 'Juges 4.4-9 ; 5.1');
P('gedeon', 'Gédéon', '🧶🎺🏺', 2, [
  ['L\'ange de l\'Éternel m\'a trouvé en train de battre du froment au pressoir.', 'நான் ஆலைக்கு அருகே கோதுமையைப் போரடிக்கையில் கர்த்தருடைய தூதன் எனக்குத் தரிசனமானார்.'],
  ['J\'ai demandé un signe avec une toison de laine et de la rosée.', 'ஆட்டுமயிர்த் தோலையும் பனியையும் கொண்டு அடையாளம் கேட்டேன்.'],
  ['Dieu a réduit mon armée à trois cents hommes.', 'தேவன் என் சேனையை முந்நூறு பேராகக் குறைத்தார்.'],
  ['Avec des trompettes et des cruches, j\'ai vaincu les Madianites.', 'எக்காளங்களாலும் பானைகளாலும் மீதியானியரை முறியடித்தேன்.']], 'Juges 6.11, 6.36-40 ; 7.7, 7.19-22');
P('samson', 'Samson', '💪💇🦁', 1, [
  ['J\'ai attaché des flambeaux à la queue de trois cents renards.', 'முந்நூறு நரிகளின் வால்களில் பந்தங்களைக் கட்டினேன்.'],
  ['J\'ai proposé une énigme sur un lion et du miel.', 'சிங்கத்தையும் தேனையும் பற்றி ஒரு விடுகதை சொன்னேன்.'],
  ['Le rasoir n\'avait jamais passé sur ma tête.', 'சவரகன் கத்தி என் தலையின்மேல் படவேயில்லை.'],
  ['Delila m\'a fait couper les cheveux et j\'ai perdu ma force.', 'தெலீலாள் என் தலைமயிரைச் சிரைக்கச் செய்தாள்; என் பலம் நீங்கியது.']], 'Juges 14.14 ; 15.4 ; 16.17-19');
P('delila', 'Delila', '👩✂️💰', 2, [
  ['J\'habitais dans la vallée de Sorek.', 'நான் சோரேக் ஆற்றங்கரையில் குடியிருந்தேன்.'],
  ['Les princes des Philistins m\'ont promis chacun mille cent sicles d\'argent.', 'பெலிஸ்தரின் அதிபதிகள் ஒவ்வொருவரும் ஆயிரத்து நூறு வெள்ளிக்காசு தருவதாகச் சொன்னார்கள்.'],
  ['J\'ai demandé plusieurs fois à un homme d\'où venait sa grande force.', 'ஒரு மனுஷனிடம் அவன் மகா பலம் எதினால் உண்டாயிருக்கிறது என்று பல முறை கேட்டேன்.'],
  ['J\'ai endormi Samson sur mes genoux.', 'சிம்சோனை என் மடியில் நித்திரைசெய்யப்பண்ணினேன்.']], 'Juges 16.4-19');
P('naomi', 'Naomi', '👵🌾😢', 3, [
  ['J\'ai dit : « Appelez-moi Mara, car le Tout-Puissant m\'a remplie d\'amertume. »', '«என்னை மாராள் என்று சொல்லுங்கள்; சர்வவல்லவர் எனக்கு மிகுந்த கசப்பைக் கட்டளையிட்டார்» என்றேன்.'],
  ['Mon mari Élimélec et mes deux fils sont morts au pays de Moab.', 'என் புருஷன் எலிமெலேக்கும் என் இரண்டு குமாரரும் மோவாப் தேசத்தில் மரித்தார்கள்.'],
  ['Je suis revenue à Bethléhem au commencement de la moisson des orges.', 'வாற்கோதுமை அறுப்பின் துவக்கத்தில் பெத்லகேமுக்குத் திரும்பிவந்தேன்.'],
  ['Je suis la belle-mère de Ruth.', 'நான் ரூத்தின் மாமி.']], 'Ruth 1.1-5, 1.20-22');
P('boaz', 'Boaz', '👨‍🌾🌾💍', 3, [
  ['Mon arrière-petit-fils est devenu roi d\'Israël.', 'என் கொள்ளுப்பேரன் இஸ்ரவேலின் ராஜாவானான்.'],
  ['J\'étais un homme puissant et riche de Bethléhem.', 'நான் பெத்லகேமின் மிகுந்த ஆஸ்திக்காரன்.'],
  ['J\'ai ordonné à mes serviteurs de laisser tomber des épis pour une étrangère.', 'அந்நிய தேசத்து ஸ்திரீக்காகக் கதிர்களைச் சிந்தவிடும்படி என் வேலைக்காரருக்குக் கட்டளையிட்டேன்.'],
  ['J\'ai épousé Ruth.', 'நான் ரூத்தை விவாகம்பண்ணினேன்.']], 'Ruth 2.1, 2.15-16 ; 4.13-17');
P('anne', 'Anne', '👩🙏👶', 2, [
  ['Chaque année, je faisais une petite robe pour mon fils.', 'வருஷந்தோறும் என் மகனுக்கு ஒரு சின்னச் சட்டை தைத்தேன்.'],
  ['Le sacrificateur Éli a cru que j\'étais ivre, alors que je priais.', 'நான் ஜெபிக்கையில் ஆசாரியன் ஏலி நான் வெறித்திருக்கிறேன் என்று நினைத்தான்.'],
  ['Mon mari s\'appelait Elkana.', 'என் புருஷனின் பெயர் எல்க்கானா.'],
  ['J\'ai demandé un fils à Dieu : je suis la mère de Samuel.', 'தேவனிடம் ஒரு மகனைக் கேட்டேன்: நான் சாமுவேலின் தாய்.']], '1 Samuel 1.1-20 ; 2.19');
P('eli', 'Éli', '👴🪑⛪', 3, [
  ['Je suis tombé de mon siège à la renverse en apprenant que l\'arche de Dieu était prise.', 'தேவனுடைய பெட்டி பிடிபட்டது என்று கேட்டு என் ஆசனத்திலிருந்து மல்லாக்க விழுந்தேன்.'],
  ['Mes fils Hophni et Phinées se conduisaient mal.', 'என் குமாரர் ஓப்னியும் பினெகாசும் பொல்லாதவர்களாயிருந்தார்கள்.'],
  ['J\'étais sacrificateur à Silo et j\'ai jugé Israël quarante ans.', 'நான் சீலோவில் ஆசாரியன்; நாற்பது வருஷம் இஸ்ரவேலை நியாயம் விசாரித்தேன்.'],
  ['J\'ai dit au jeune Samuel de répondre : « Parle, Éternel, car ton serviteur écoute. »', '«கர்த்தாவே சொல்லும், அடியேன் கேட்கிறேன்» என்று சொல்லும்படி சிறுவன் சாமுவேலுக்குச் சொன்னேன்.']], '1 Samuel 2.12 ; 3.9 ; 4.18');
P('saul', 'Saül', '👑🫏🗡️', 2, [
  ['Je cherchais les ânesses perdues de mon père Kis.', 'என் தகப்பன் கீசின் காணாமற்போன கழுதைகளைத் தேடிக்கொண்டிருந்தேன்.'],
  ['Je dépassais tout le peuple de la tête.', 'எல்லா ஜனங்களுக்கும் தோளுக்கு மேல் உயரமாயிருந்தேன்.'],
  ['J\'étais jaloux de David et j\'ai lancé ma lance contre lui.', 'தாவீதின்மேல் பொறாமைகொண்டு அவன்மேல் ஈட்டியை எறிந்தேன்.'],
  ['J\'ai été le premier roi d\'Israël.', 'நான் இஸ்ரவேலின் முதல் ராஜா.']], '1 Samuel 9.2-3 ; 10.1 ; 18.8-11');
P('jonathan', 'Jonathan', '🏹🤝🍯', 3, [
  ['J\'ai goûté un peu de miel avec le bout de mon bâton, sans connaître le serment de mon père.', 'என் தகப்பனின் ஆணையை அறியாமல் கோலின் நுனியால் கொஞ்சம் தேனை ருசிபார்த்தேன்.'],
  ['J\'ai tiré trois flèches pour avertir mon ami.', 'என் சிநேகிதனை எச்சரிக்க மூன்று அம்புகளை எய்தேன்.'],
  ['Mon fils Mephiboscheth a mangé à la table du roi David.', 'என் குமாரன் மேவிபோசேத் தாவீது ராஜாவின் பந்தியில் புசித்தான்.'],
  ['Je suis le fils du roi Saül et le grand ami de David.', 'நான் சவுல் ராஜாவின் குமாரன்; தாவீதின் உயிர் நண்பன்.']], '1 Samuel 14.27 ; 18.1 ; 20.20 ; 2 Samuel 9.6-7');
P('goliath', 'Goliath', '🧌🛡️🗡️', 1, [
  ['Je venais de la ville de Gath.', 'நான் காத் ஊரான்.'],
  ['Pendant quarante jours, matin et soir, j\'ai défié l\'armée d\'Israël.', 'நாற்பது நாள் காலையிலும் மாலையிலும் இஸ்ரவேலின் சேனையை நிந்தித்தேன்.'],
  ['Je mesurais six coudées et un empan.', 'என் உயரம் ஆறு முழமும் ஒரு ஜாணும்.'],
  ['Un jeune berger m\'a frappé au front avec une pierre.', 'ஒரு இளம் மேய்ப்பன் கல்லால் என் நெற்றியில் அடித்தான்.']], '1 Samuel 17.4, 17.16, 17.49');
P('abigail', 'Abigaïl', '👩🍞🫏', 3, [
  ['Mon mari, un homme de Maon, possédait à Carmel trois mille brebis et mille chèvres.', 'மாகோன் ஊரானான என் புருஷனுக்குக் கர்மேலில் மூவாயிரம் ஆடுகளும் ஆயிரம் வெள்ளாடுகளும் இருந்தன.'],
  ['Je suis partie en hâte avec des pains, du vin et des figues chargés sur des ânes.', 'அப்பங்களையும் திராட்சரசத்தையும் அத்திப்பழங்களையும் கழுதைகளில் ஏற்றித் தீவிரமாய்ப் புறப்பட்டேன்.'],
  ['Mon mari Nabal était dur et méchant.', 'என் புருஷன் நாபால் கடினமும் துர்க்குணமுமுள்ளவன்.'],
  ['Par ma sagesse, j\'ai empêché David de se venger ; plus tard il m\'a épousée.', 'என் விவேகத்தினால் தாவீது பழிவாங்காதபடி தடுத்தேன்; பின்பு அவன் என்னை விவாகம்பண்ணினான்.']], '1 Samuel 25.2-3, 25.18, 25.32-42');
P('nathan', 'Nathan', '🧔☝️🐑', 3, [
  ['J\'ai aidé Bath-Schéba à faire monter Salomon sur le trône.', 'சாலொமோன் சிங்காசனம் ஏற பத்சேபாளுக்கு உதவினேன்.'],
  ['J\'ai annoncé au roi que son fils bâtirait une maison pour l\'Éternel.', 'ராஜாவின் குமாரன் கர்த்தருக்கு ஆலயம் கட்டுவான் என்று அறிவித்தேன்.'],
  ['J\'ai raconté l\'histoire d\'un riche qui prit la petite brebis d\'un pauvre.', 'ஒரு ஏழையின் சின்ன ஆட்டுக்குட்டியைப் பிடித்த ஐசுவரியவானின் கதையைச் சொன்னேன்.'],
  ['Prophète, j\'ai dit au roi David : « Tu es cet homme-là ! »', 'தீர்க்கதரிசியான நான் தாவீது ராஜாவிடம்: «நீயே அந்த மனுஷன்» என்றேன்.']], '2 Samuel 7.12-17 ; 12.1-7 ; 1 Rois 1.11-14');
P('absalom', 'Absalom', '💇‍♂️🌳🫏', 3, [
  ['Il n\'y avait pas en Israël d\'homme aussi renommé que moi pour sa beauté.', 'இஸ்ரவேலில் என்னைப்போல் அழகில் புகழ்பெற்றவன் ஒருவனும் இல்லை.'],
  ['Je me tenais au bord du chemin de la porte pour gagner le cœur des gens d\'Israël.', 'இஸ்ரவேலரின் இருதயத்தைக் கவர வாசல் வழியருகே நிற்பேன்.'],
  ['Je me suis révolté contre mon père, le roi David.', 'என் தகப்பனாகிய தாவீது ராஜாவுக்கு விரோதமாய்க் கலகம்பண்ணினேன்.'],
  ['Monté sur un mulet, je suis resté suspendu par la tête aux branches d\'un térébinthe.', 'கோவேறு கழுதையின்மேல் போகையில் என் தலை கர்வாலி மரக்கிளைகளில் மாட்டிக்கொண்டு தொங்கினேன்.']], '2 Samuel 14.25 ; 15.1-6 ; 18.9');
P('reine-seba', 'La reine de Séba|சேபாவின் ராஜஸ்திரீ', '👸🐪🎁', 3, [
  ['Jésus a dit que je me lèverai au jour du jugement, car je suis venue des extrémités de la terre.', 'நான் பூமியின் எல்லைகளிலிருந்து வந்ததால் நியாயத்தீர்ப்பு நாளில் எழுந்து நிற்பேன் என்று இயேசு சொன்னார்.'],
  ['J\'ai offert au roi cent vingt talents d\'or et une très grande quantité d\'aromates.', 'ராஜாவுக்கு நூற்றிருபது தாலந்து பொன்னையும் மிகுதியான கந்தவர்க்கங்களையும் கொடுத்தேன்.'],
  ['Je suis venue éprouver un roi par des énigmes.', 'விடுகதைகளால் ஒரு ராஜாவைச் சோதிக்க வந்தேன்.'],
  ['J\'ai dit à Salomon : « On ne m\'en avait pas dit la moitié ! »', 'சாலொமோனிடம்: «இவற்றில் பாதியாகிலும் எனக்கு அறிவிக்கப்படவில்லை» என்றேன்.']], '1 Rois 10.1-10 ; Matthieu 12.42');
P('achab', 'Achab', '👑🍇😠', 3, [
  ['J\'ai été blessé par une flèche tirée au hasard, alors que je m\'étais déguisé pour le combat.', 'யுத்தத்துக்கு வேஷம் மாறிப் போனபோது, நாதாங்கலாய் எய்த அம்பினால் காயப்பட்டேன்.'],
  ['J\'ai voulu la vigne de Naboth et je me suis couché tout triste quand il a refusé.', 'நாபோத்தின் திராட்சத்தோட்டத்தை விரும்பினேன்; அவன் மறுத்தபோது சலிப்புடன் படுத்துக்கொண்டேன்.'],
  ['J\'ai appelé Élie « toi qui jettes le trouble en Israël ».', 'எலியாவை «இஸ்ரவேலைக் கலங்கப்பண்ணுகிறவன்» என்றேன்.'],
  ['J\'étais roi d\'Israël et le mari de Jézabel.', 'நான் இஸ்ரவேலின் ராஜா; யேசபேலின் புருஷன்.']], '1 Rois 16.29-31 ; 18.17 ; 21.1-4 ; 22.30-34');
P('jezabel', 'Jézabel', '👸✉️😈', 3, [
  ['J\'étais la fille d\'Ethbaal, roi des Sidoniens.', 'நான் சீதோனியரின் ராஜாவாகிய ஏத்பாகாலின் குமாரத்தி.'],
  ['J\'ai écrit des lettres au nom du roi et je les ai scellées de son sceau.', 'ராஜாவின் பெயரால் நிருபங்களை எழுதி, அவன் முத்திரையைப் போட்டேன்.'],
  ['J\'ai menacé de mort le prophète Élie, qui s\'est enfui au désert.', 'எலியா தீர்க்கதரிசியைக் கொல்லுவேன் என்று பயமுறுத்தினேன்; அவன் வனாந்தரத்துக்கு ஓடினான்.'],
  ['J\'étais la femme du roi Achab.', 'நான் ஆகாப் ராஜாவின் மனைவி.']], '1 Rois 16.31 ; 19.1-3 ; 21.8');
P('elisee', 'Élisée', '🧔🧥🫒', 2, [
  ['Je labourais avec douze paires de bœufs quand j\'ai été appelé.', 'நான் அழைக்கப்பட்டபோது பன்னிரண்டு ஏர்மாடுகளால் உழுதுகொண்டிருந்தேன்.'],
  ['J\'ai fait flotter le fer d\'une hache tombé dans l\'eau.', 'தண்ணீரில் விழுந்த கோடரியின் இரும்பை மிதக்கப்பண்ணினேன்.'],
  ['J\'ai dit à Naaman de se laver sept fois dans le Jourdain.', 'நாகமானிடம் யோர்தானில் ஏழுதரம் ஸ்நானம்பண்ணச் சொன்னேன்.'],
  ['J\'ai ramassé le manteau d\'Élie et je lui ai succédé.', 'எலியாவின் சால்வையை எடுத்துக்கொண்டு, அவனுக்குப் பின் தீர்க்கதரிசியானேன்.']], '1 Rois 19.19 ; 2 Rois 2.13 ; 5.10 ; 6.6');
P('naaman', 'Naaman', '🪖🤒🏞️', 3, [
  ['J\'ai emporté de la terre d\'Israël, la charge de deux mulets.', 'இரண்டு கோவேறு கழுதைகள் சுமக்கத்தக்க இஸ்ரவேலின் மண்ணைக் கொண்டுபோனேன்.'],
  ['Une petite fille d\'Israël, servante de ma femme, m\'a parlé d\'un prophète.', 'என் மனைவியின் பணிவிடைக்காரியான இஸ்ரவேல் சிறுபெண் ஒரு தீர்க்கதரிசியைப்பற்றிச் சொன்னாள்.'],
  ['Je trouvais les fleuves de Damas meilleurs que toutes les eaux d\'Israël.', 'இஸ்ரவேலின் தண்ணீர்களைவிட தமஸ்குவின் நதிகள் நல்லவை என்று நினைத்தேன்.'],
  ['Chef de l\'armée de Syrie, j\'ai été guéri de la lèpre dans le Jourdain.', 'சீரிய படைத்தலைவனான நான் யோர்தானில் குஷ்டரோகம் நீங்கிச் சுத்தமானேன்.']], '2 Rois 5.1-17');
P('ezechias', 'Ézéchias', '👑☀️🙏', 3, [
  ['J\'ai fait un étang et un aqueduc pour amener les eaux dans la ville.', 'ஒரு குளத்தையும் வாய்க்காலையும் உண்டாக்கி, தண்ணீரை நகரத்துக்குள் கொண்டுவந்தேன்.'],
  ['J\'ai déployé devant l\'Éternel la lettre menaçante du roi d\'Assyrie.', 'அசீரியா ராஜாவின் நிருபத்தைக் கர்த்தருக்கு முன்பாக விரித்தேன்.'],
  ['Comme signe, l\'ombre a reculé de dix degrés.', 'அடையாளமாக நிழல் பத்துப் பாகை பின்னிட்டுப் போனது.'],
  ['Roi de Juda, malade à la mort, j\'ai prié et Dieu a ajouté quinze années à ma vie.', 'யூதாவின் ராஜாவான நான் மரணத்துக்கேதுவான வியாதியில் ஜெபித்தேன்; தேவன் என் ஆயுசுடன் பதினைந்து வருஷம் கூட்டினார்.']], '2 Rois 19.14 ; 20.1-11, 20.20');
P('josias', 'Josias', '👦👑📜', 3, [
  ['J\'ai été tué à Meguiddo par le Pharaon Néco.', 'மெகிதோவில் பார்வோன் நேகோவினால் கொல்லப்பட்டேன்.'],
  ['J\'ai célébré une Pâque comme on n\'en avait pas célébré depuis le temps des juges.', 'நியாயாதிபதிகளின் நாட்கள் முதல் ஆசரிக்கப்படாத வகையில் பஸ்காவை ஆசரித்தேன்.'],
  ['Sous mon règne, on a retrouvé le livre de la loi dans le temple.', 'என் ராஜ்யபாரத்தில் ஆலயத்தில் நியாயப்பிரமாண புஸ்தகம் கண்டெடுக்கப்பட்டது.'],
  ['Je suis devenu roi de Juda à l\'âge de huit ans.', 'எட்டு வயதில் யூதாவின் ராஜாவானேன்.']], '2 Rois 22.1, 22.8 ; 23.21-23, 23.29');
P('esdras', 'Esdras', '🧔📜🗣️', 3, [
  ['J\'ai eu honte de demander au roi une escorte, et nous avons jeûné près du fleuve d\'Ahava.', 'ராஜாவிடம் சேவகரைக் கேட்க வெட்கப்பட்டேன்; அகாவா நதியண்டையில் உபவாசித்தோம்.'],
  ['Le roi Artaxerxès m\'a donné une lettre pour monter à Jérusalem.', 'அர்தசஷ்டா ராஜா எருசலேமுக்குப் போக எனக்கு ஒரு நிருபம் கொடுத்தான்.'],
  ['Debout sur une estrade de bois, j\'ai lu la loi devant tout le peuple, du matin jusqu\'à midi.', 'மரப் பிரசங்கபீடத்தின்மேல் நின்று, காலை முதல் மத்தியானம் வரை ஜனங்களுக்கு முன் நியாயப்பிரமாணத்தை வாசித்தேன்.'],
  ['Je suis sacrificateur et scribe, versé dans la loi de Moïse ; un livre porte mon nom.', 'நான் ஆசாரியனும் மோசேயின் நியாயப்பிரமாணத்தில் தேறின வேதபாரகனும்; என் பெயரில் ஒரு புஸ்தகம் உண்டு.']], 'Esdras 7.6-12 ; 8.21-22 ; Néhémie 8.2-4');
P('nehemie', 'Néhémie', '🧱🍷🗡️', 3, [
  ['J\'ai inspecté les murailles de nuit, monté sur une bête, sans rien dire à personne.', 'யாருக்கும் சொல்லாமல் இரவிலே ஒரு மிருகத்தின்மேல் ஏறி அலங்கத்தைப் பார்வையிட்டேன்.'],
  ['J\'ai pleuré en apprenant que les portes de Jérusalem étaient consumées par le feu.', 'எருசலேமின் வாசல்கள் அக்கினியால் சுட்டெரிக்கப்பட்டன என்று கேட்டு அழுதேன்.'],
  ['J\'étais l\'échanson du roi Artaxerxès.', 'நான் அர்தசஷ்டா ராஜாவுக்குப் பானபாத்திரக்காரன்.'],
  ['J\'ai fait rebâtir la muraille de Jérusalem en cinquante-deux jours.', 'எருசலேமின் அலங்கத்தை ஐம்பத்திரண்டு நாளில் கட்டுவித்தேன்.']], 'Néhémie 1.3-4, 1.11 ; 2.12-15 ; 6.15');
P('mardochee', 'Mardochée', '🧔🚪🐎', 3, [
  ['J\'ai découvert le complot de deux eunuques contre le roi.', 'ராஜாவுக்கு விரோதமான இரண்டு பிரதானிகளின் சதியைக் கண்டுபிடித்தேன்.'],
  ['J\'ai refusé de fléchir le genou devant Haman.', 'ஆமானுக்கு முன் முழங்கால்படியிட மறுத்தேன்.'],
  ['On m\'a promené à cheval dans la ville, revêtu du vêtement royal.', 'ராஜவஸ்திரம் தரித்து, குதிரையின்மேல் நகர வீதியில் உலாவரப்பண்ணப்பட்டேன்.'],
  ['J\'ai élevé ma cousine Esther comme ma fille.', 'என் சிறிய தகப்பன் மகள் எஸ்தரை என் மகளாக வளர்த்தேன்.']], 'Esther 2.7, 2.21-22 ; 3.2 ; 6.11');
P('haman', 'Haman', '😠🪢📜', 3, [
  ['J\'ai fait préparer un bois haut de cinquante coudées.', 'ஐம்பது முழ உயரமான தூக்குமரத்தைச் செய்வித்தேன்.'],
  ['J\'ai fait jeter le « pur », c\'est-à-dire le sort, pour choisir un jour.', 'ஒரு நாளைத் தெரிந்துகொள்ள «பூர்» என்னும் சீட்டைப் போடுவித்தேன்.'],
  ['J\'ai dû promener à cheval dans la ville l\'homme que je détestais.', 'நான் பகைத்த மனுஷனைக் குதிரையின்மேல் நகரத்தில் உலாவரப்பண்ண வேண்டியதாயிற்று.'],
  ['J\'ai voulu faire périr tous les Juifs du royaume d\'Assuérus.', 'அகாஸ்வேருவின் ராஜ்யத்திலுள்ள யூதர் எல்லாரையும் அழிக்க நினைத்தேன்.']], 'Esther 3.5-7 ; 5.14 ; 6.10-11');
P('job', 'Job', '🧔🤕🐪', 2, [
  ['J\'habitais au pays d\'Uts.', 'நான் ஊத்ஸ் தேசத்தில் குடியிருந்தேன்.'],
  ['Trois amis sont venus me consoler et sont restés assis sept jours sans rien dire.', 'மூன்று சிநேகிதர் என்னைத் தேற்ற வந்து, ஏழு நாள் ஒன்றும் பேசாமல் உட்கார்ந்திருந்தார்கள்.'],
  ['J\'ai dit : « L\'Éternel a donné, et l\'Éternel a ôté ; que le nom de l\'Éternel soit béni ! »', '«கர்த்தர் கொடுத்தார், கர்த்தர் எடுத்தார்; கர்த்தருடைய நாமத்துக்கு ஸ்தோத்திரம்» என்றேன்.'],
  ['J\'ai perdu mes biens, mes enfants et ma santé ; puis Dieu m\'a accordé le double de ce que j\'avais.', 'என் ஆஸ்தியையும் பிள்ளைகளையும் உடல்நலத்தையும் இழந்தேன்; பின்பு தேவன் எனக்கு இரண்டத்தனையாய்க் கொடுத்தார்.']], 'Job 1.1, 1.21 ; 2.11-13 ; 42.10');
P('esaie', 'Ésaïe', '🧔🔥👄', 3, [
  ['Je suis fils d\'Amots.', 'நான் ஆமோத்சின் குமாரன்.'],
  ['J\'ai annoncé au roi Ézéchias, malade, qu\'il vivrait quinze années de plus.', 'வியாதியாயிருந்த எசேக்கியா ராஜா இன்னும் பதினைந்து வருஷம் வாழ்வான் என்று அறிவித்தேன்.'],
  ['J\'ai vu le Seigneur sur un trône ; un séraphin a touché ma bouche avec une pierre ardente.', 'ஆண்டவரைச் சிங்காசனத்தில் கண்டேன்; ஒரு சேராபீன் நெருப்புத்தழலால் என் வாயைத் தொட்டான்.'],
  ['Prophète, j\'ai répondu : « Me voici, envoie-moi. » Mon livre compte soixante-six chapitres.', 'தீர்க்கதரிசியான நான் «இதோ அடியேன், என்னை அனுப்பும்» என்றேன். என் புஸ்தகத்தில் அறுபத்தாறு அதிகாரங்கள் உள்ளன.']], 'Ésaïe 1.1 ; 6.1-8 ; 38.4-5');
P('jeremie', 'Jérémie', '🧔😢🕳️', 3, [
  ['Je suis fils de Hilkija, des sacrificateurs d\'Anathoth.', 'நான் ஆனதோத்திலுள்ள ஆசாரியரில் ஒருவனான இல்க்கியாவின் குமாரன்.'],
  ['Baruc écrivait dans un livre les paroles que je lui dictais ; le roi a brûlé le livre.', 'நான் சொன்ன வார்த்தைகளைப் பாருக் புஸ்தகச்சுருளில் எழுதினான்; ராஜா அதைச் சுட்டெரித்தான்.'],
  ['Quand Dieu m\'a appelé, j\'ai répondu : « Je ne sais point parler, car je suis un enfant. »', 'தேவன் என்னை அழைத்தபோது: «நான் பேச அறியேன், சிறுபிள்ளையாயிருக்கிறேன்» என்றேன்.'],
  ['Prophète, j\'ai été jeté dans une citerne pleine de boue.', 'தீர்க்கதரிசியான என்னைச் சேறு நிறைந்த துரவில் போட்டார்கள்.']], 'Jérémie 1.1-6 ; 36.4, 36.23 ; 38.6');
P('ezechiel', 'Ézéchiel', '🧔🦴🛞', 3, [
  ['Je suis fils de Buzi, sacrificateur.', 'நான் பூசியின் குமாரன், ஆசாரியன்.'],
  ['J\'ai mangé un rouleau qui fut dans ma bouche doux comme du miel.', 'ஒரு சுருளைப் புசித்தேன்; அது என் வாய்க்குத் தேனைப்போல் தித்திப்பாயிருந்தது.'],
  ['Parmi les captifs, près du fleuve du Kebar, j\'ai vu des roues et quatre êtres vivants.', 'சிறைப்பட்டவர்கள் நடுவில், கேபார் நதியண்டையில், சக்கரங்களையும் நான்கு ஜீவன்களையும் கண்டேன்.'],
  ['Prophète, j\'ai vu une vallée d\'ossements desséchés reprendre vie.', 'தீர்க்கதரிசியான நான் உலர்ந்த எலும்புகளின் பள்ளத்தாக்கு உயிரடைவதைக் கண்டேன்.']], 'Ézéchiel 1.1-3, 1.15 ; 3.1-3 ; 37.1-10');
P('nebucadnetsar', 'Nebucadnetsar', '👑🗿🐂', 3, [
  ['J\'ai vu en songe un grand arbre que l\'on abattait.', 'வெட்டப்படும் ஒரு பெரிய விருட்சத்தைச் சொப்பனத்தில் கண்டேன்.'],
  ['Pendant un temps, j\'ai mangé de l\'herbe comme les bœufs.', 'ஒரு காலம் மாடுகளைப்போல் புல்லை மேய்ந்தேன்.'],
  ['J\'ai fait dresser une statue d\'or haute de soixante coudées.', 'அறுபது முழ உயரமான பொற்சிலையை நிறுத்தினேன்.'],
  ['Roi de Babylone, j\'ai fait jeter trois hommes dans une fournaise ardente.', 'பாபிலோனின் ராஜாவான நான் மூன்று புருஷரை எரிகிற அக்கினிச்சூளையில் போடுவித்தேன்.']], 'Daniel 3.1, 3.19-20 ; 4');
})();

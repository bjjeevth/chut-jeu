/* =====================================================================
   QUI SUIS-JE ? — personnages bibliques, 4 indices du plus difficile au plus facile.
   n = nom {fr, ta, ro}, e = portrait en émojis (affiché à la révélation), t = AT|NT,
   l = niveau, c = indices {fr, ta}, ref = passage principal (Louis Segond 1910).
   ⚠️ Textes tamouls rédigés par l'assistant, NON VÉRIFIÉS par un tamoulophone.
   ===================================================================== */
(function(){
const P = (id, fr, ta, ro, e, t, l, c, rfr, rta) => ({id, n:{fr, ta, ro}, e, t, l, c:c.map(([fr, ta]) => ({fr, ta})), ref:{fr:rfr, ta:rta}});
window.BFG_PERSONNAGES = [
  P('noe', 'Noé', 'நோவா', 'Nōvā', '🧔🚢🌈', 'AT', 1, [
    ['J\'ai vécu très longtemps et j\'ai eu trois fils : Sem, Cham et Japhet.', 'நான் நீண்டகாலம் வாழ்ந்தேன்; சேம், காம், யாப்பேத் என் மூன்று மகன்கள்.'],
    ['Dieu m\'a demandé de construire quelque chose de très grand, en bois.', 'மரத்தால் மிகப் பெரிய ஒன்றைக் கட்டும்படி தேவன் சொன்னார்.'],
    ['J\'ai fait entrer des animaux deux par deux.', 'மிருகங்களை ஜோடி ஜோடியாக உள்ளே கொண்டுபோனேன்.'],
    ['Après le déluge, j\'ai vu un arc-en-ciel.', 'ஜலப்பிரளயத்துக்குப் பின் வானவில்லைக் கண்டேன்.']], 'Genèse 6 à 9', 'ஆதியாகமம் 6-9'),
  P('abraham', 'Abraham', 'ஆபிரகாம்', 'Āpirakām', '🧔⭐🐏', 'AT', 1, [
    ['J\'ai quitté mon pays, Ur, sans savoir où j\'allais.', 'எங்கே போகிறேன் என்று தெரியாமல் ஊர் தேசத்தை விட்டுப் புறப்பட்டேன்.'],
    ['Dieu m\'a promis une descendance aussi nombreuse que les étoiles.', 'நட்சத்திரங்களைப்போல் திரளான சந்ததியைத் தேவன் எனக்கு வாக்களித்தார்.'],
    ['Ma femme Sara a eu un fils alors qu\'elle était très âgée.', 'என் மனைவி சாராள் முதிர்வயதில் ஒரு மகனைப் பெற்றாள்.'],
    ['Mon fils s\'appelle Isaac.', 'என் மகனின் பெயர் ஈசாக்கு.']], 'Genèse 12 ; 15 ; 21', 'ஆதியாகமம் 12, 15, 21'),
  P('joseph', 'Joseph (fils de Jacob)', 'யோசேப்பு', 'Yōsēppu', '🧥🌈🌾👑', 'AT', 2, [
    ['J\'expliquais les rêves.', 'நான் சொப்பனங்களுக்கு அர்த்தம் சொன்னேன்.'],
    ['J\'ai été en prison en Égypte alors que j\'étais innocent.', 'குற்றமில்லாதிருந்தும் எகிப்தில் சிறையில் இருந்தேன்.'],
    ['Mes frères jaloux m\'ont vendu comme esclave.', 'பொறாமை கொண்ட என் சகோதரர்கள் என்னை அடிமையாக விற்றார்கள்.'],
    ['Mon père m\'avait donné une tunique de plusieurs couleurs.', 'என் தகப்பன் எனக்குப் பலவர்ண அங்கியைக் கொடுத்தார்.']], 'Genèse 37 à 50', 'ஆதியாகமம் 37-50'),
  P('moise', 'Moïse', 'மோசே', 'Mōsē', '🧔🪄🌊📜', 'AT', 1, [
    ['J\'ai grandi dans le palais du pharaon.', 'நான் பார்வோனின் அரண்மனையில் வளர்ந்தேன்.'],
    ['Dieu m\'a parlé depuis un buisson en feu.', 'எரியும் முட்செடியிலிருந்து தேவன் என்னோடு பேசினார்.'],
    ['J\'ai conduit le peuple d\'Israël hors d\'Égypte.', 'இஸ்ரவேல் ஜனங்களை எகிப்திலிருந்து வெளியே நடத்தினேன்.'],
    ['J\'ai étendu la main et la mer Rouge s\'est ouverte.', 'நான் கையை நீட்டினேன், செங்கடல் பிரிந்தது.']], 'Exode 2 ; 3 ; 14', 'யாத்திராகமம் 2, 3, 14'),
  P('josue', 'Josué', 'யோசுவா', 'Yōsuvā', '🛡️🎺🏰', 'AT', 2, [
    ['J\'étais l\'assistant de Moïse.', 'நான் மோசேயின் ஊழியக்காரனாயிருந்தேன்.'],
    ['Avec Caleb, j\'ai fait partie des espions envoyés en Canaan.', 'காலேபோடு கானானை வேவுபார்க்க அனுப்பப்பட்டேன்.'],
    ['Après Moïse, j\'ai conduit le peuple dans le pays promis.', 'மோசேக்குப் பின் ஜனங்களை வாக்குத்தத்த தேசத்துக்குள் நடத்தினேன்.'],
    ['Les murailles de Jéricho sont tombées devant nous.', 'எரிகோவின் மதில்கள் எங்களுக்கு முன் விழுந்தன.']], 'Nombres 13-14 ; Josué 1 ; 6', 'எண்ணாகமம் 13-14; யோசுவா 1, 6'),
  P('ruth', 'Ruth', 'ரூத்', 'Rūt', '👩🌾🤝', 'AT', 2, [
    ['Je suis Moabite.', 'நான் மோவாபிய ஸ்திரீ.'],
    ['J\'ai dit à ma belle-mère : « Ton peuple sera mon peuple, et ton Dieu sera mon Dieu. »', '«உன் ஜனம் என் ஜனம், உன் தேவன் என் தேவன்» என்று என் மாமியாரிடம் சொன்னேன்.'],
    ['Je ramassais des épis dans le champ de Boaz.', 'போவாசின் வயலில் கதிர் பொறுக்கினேன்.'],
    ['Ma belle-mère s\'appelait Naomi.', 'என் மாமியாரின் பெயர் நகோமி.']], 'Ruth 1 et 2', 'ரூத் 1-2'),
  P('samuel', 'Samuel', 'சாமுவேல்', 'Sāmuvēl', '👦🛐🫒', 'AT', 3, [
    ['Ma mère Anne avait prié longtemps pour avoir un enfant.', 'பிள்ளைக்காக என் தாய் அன்னாள் நீண்ட நேரம் ஜெபித்தாள்.'],
    ['Enfant, j\'ai servi au temple auprès du prêtre Éli.', 'சிறுவனாக ஆசாரியன் ஏலியிடம் ஊழியம் செய்தேன்.'],
    ['Une nuit, Dieu m\'a appelé par mon nom et j\'ai répondu : « Parle, car ton serviteur écoute. »', 'ஒரு இரவு தேவன் என் பெயரைச் சொல்லி அழைத்தார்; «சொல்லும், அடியேன் கேட்கிறேன்» என்றேன்.'],
    ['J\'ai versé l\'huile sur la tête de Saül puis de David pour les faire rois.', 'சவுலையும் பின்பு தாவீதையும் ராஜாக்களாக அபிஷேகம் செய்தேன்.']], '1 Samuel 1 ; 3 ; 10 ; 16', '1 சாமுவேல் 1, 3, 10, 16'),
  P('david', 'David', 'தாவீது', 'Tāvītu', '👦🪨🎶👑', 'AT', 1, [
    ['J\'ai écrit beaucoup de psaumes.', 'நான் பல சங்கீதங்களை எழுதினேன்.'],
    ['Je jouais de la harpe pour le roi Saül.', 'சவுல் ராஜாவுக்காகச் சுரமண்டலம் வாசித்தேன்.'],
    ['J\'étais berger et le plus jeune de mes frères.', 'நான் மேய்ப்பன், என் சகோதரர்களில் இளையவன்.'],
    ['J\'ai vaincu le géant Goliath avec une fronde.', 'கவணால் இராட்சதன் கோலியாத்தை வென்றேன்.']], '1 Samuel 16 et 17', '1 சாமுவேல் 16-17'),
  P('salomon', 'Salomon', 'சாலொமோன்', 'Sālomōṉ', '👑🦉🏛️', 'AT', 2, [
    ['Je suis fils de David et de Bath-Schéba.', 'நான் தாவீதுக்கும் பத்சேபாளுக்கும் பிறந்த மகன்.'],
    ['J\'ai construit le temple de Jérusalem.', 'எருசலேம் தேவாலயத்தைக் கட்டினேன்.'],
    ['La reine de Saba est venue me voir.', 'சேபாவின் ராஜஸ்திரீ என்னைப் பார்க்க வந்தாள்.'],
    ['J\'ai demandé à Dieu la sagesse plutôt que la richesse.', 'ஐசுவரியத்தைவிட ஞானத்தைத் தேவனிடம் கேட்டேன்.']], '1 Rois 3 ; 6 ; 10', '1 இராஜாக்கள் 3, 6, 10'),
  P('elie', 'Élie', 'எலியா', 'Eliyā', '🧔🐦‍⬛🔥', 'AT', 2, [
    ['Des corbeaux m\'apportaient du pain et de la viande.', 'காகங்கள் எனக்கு அப்பமும் இறைச்சியும் கொண்டுவந்தன.'],
    ['J\'ai affronté les prophètes de Baal sur le mont Carmel.', 'கர்மேல் மலையில் பாகாலின் தீர்க்கதரிசிகளை எதிர்த்து நின்றேன்.'],
    ['Le feu du ciel est tombé sur mon autel.', 'வானத்திலிருந்து அக்கினி என் பலிபீடத்தின்மேல் இறங்கியது.'],
    ['Je suis monté au ciel avec un char de feu.', 'அக்கினி இரதத்தோடு பரலோகத்துக்கு ஏறிப்போனேன்.']], '1 Rois 17 et 18 ; 2 Rois 2', '1 இராஜாக்கள் 17-18; 2 இராஜாக்கள் 2'),
  P('esther', 'Esther', 'எஸ்தர்', 'Estar', '👸📜🙏', 'AT', 3, [
    ['J\'ai été élevée par mon cousin Mardochée.', 'என் சிறிய தகப்பன் மகன் மொர்தெகாய் என்னை வளர்த்தார்.'],
    ['Je suis devenue reine de Perse.', 'நான் பெர்சியாவின் ராணியானேன்.'],
    ['J\'ai osé aller voir le roi sans être appelée.', 'அழைக்கப்படாமல் ராஜாவிடம் போகத் துணிந்தேன்.'],
    ['J\'ai sauvé mon peuple du plan d\'Haman.', 'ஆமானின் சதியிலிருந்து என் ஜனங்களைக் காப்பாற்றினேன்.']], 'Esther 2 ; 4 ; 7', 'எஸ்தர் 2, 4, 7'),
  P('daniel', 'Daniel', 'தானியேல்', 'Tāṉiyēl', '🙏🦁📜', 'AT', 1, [
    ['J\'ai été emmené à Babylone quand j\'étais jeune.', 'இளவயதில் பாபிலோனுக்குக் கொண்டுபோகப்பட்டேன்.'],
    ['J\'ai expliqué le rêve du roi Nebucadnetsar.', 'நேபுகாத்நேச்சார் ராஜாவின் சொப்பனத்துக்கு அர்த்தம் சொன்னேன்.'],
    ['Je priais trois fois par jour, fenêtre ouverte vers Jérusalem.', 'எருசலேமை நோக்கி ஜன்னலைத் திறந்து தினமும் மூன்று முறை ஜெபித்தேன்.'],
    ['J\'ai passé une nuit dans la fosse aux lions.', 'சிங்கக் கெபியில் ஒரு இரவு இருந்தேன்.']], 'Daniel 1 ; 2 ; 6', 'தானியேல் 1, 2, 6'),
  P('jonas', 'Jonas', 'யோனா', 'Yōṉā', '🧔🐋🌿', 'AT', 1, [
    ['Dieu m\'a envoyé à Ninive, mais je suis parti dans l\'autre direction.', 'தேவன் என்னை நினிவேக்கு அனுப்பினார்; நான் எதிர்த் திசையில் போனேன்.'],
    ['Pendant une tempête, les marins m\'ont jeté à la mer.', 'புயலின்போது கப்பலோட்டிகள் என்னைக் கடலில் போட்டார்கள்.'],
    ['J\'ai prié depuis le ventre d\'un poisson.', 'மீனின் வயிற்றிலிருந்து ஜெபித்தேன்.'],
    ['J\'ai passé trois jours et trois nuits dans un grand poisson.', 'ஒரு பெரிய மீனின் வயிற்றில் மூன்று நாள் இருந்தேன்.']], 'Jonas 1 à 3', 'யோனா 1-3'),
  P('marie', 'Marie, mère de Jésus', 'மரியாள்', 'Mariyāḷ', '👩👶⭐', 'NT', 1, [
    ['J\'habitais à Nazareth.', 'நான் நாசரேத்தில் வசித்தேன்.'],
    ['L\'ange Gabriel m\'a rendu visite.', 'காபிரியேல் தூதன் என்னைச் சந்தித்தான்.'],
    ['J\'étais fiancée à Joseph, un charpentier.', 'தச்சனாகிய யோசேப்புக்கு நியமிக்கப்பட்டிருந்தேன்.'],
    ['J\'ai mis au monde Jésus à Bethléhem.', 'பெத்லகேமில் இயேசுவைப் பெற்றெடுத்தேன்.']], 'Luc 1 et 2', 'லூக்கா 1-2'),
  P('jean-baptiste', 'Jean-Baptiste', 'யோவான் ஸ்நானகன்', 'Yōvāṉ Snāṉakaṉ', '🧔🍯🦗💧', 'NT', 2, [
    ['Mes parents, Zacharie et Élisabeth, étaient âgés quand je suis né.', 'என் பெற்றோர் சகரியாவும் எலிசபெத்தும் முதிர்வயதில் இருந்தார்கள்.'],
    ['Je portais un vêtement de poils de chameau.', 'ஒட்டக மயிர் உடை உடுத்தியிருந்தேன்.'],
    ['Je mangeais des sauterelles et du miel sauvage.', 'வெட்டுக்கிளியும் காட்டுத்தேனும் சாப்பிட்டேன்.'],
    ['J\'ai baptisé Jésus dans le Jourdain.', 'யோர்தானில் இயேசுவுக்கு ஞானஸ்நானம் கொடுத்தேன்.']], 'Luc 1 ; Matthieu 3', 'லூக்கா 1; மத்தேயு 3'),
  P('pierre', 'Pierre', 'பேதுரு', 'Pēturu', '🎣🗝️🐓', 'NT', 1, [
    ['Mon frère s\'appelle André.', 'என் சகோதரன் பெயர் அந்திரேயா.'],
    ['J\'ai marché sur l\'eau quelques pas, puis j\'ai eu peur.', 'சில அடிகள் தண்ணீர்மேல் நடந்தேன், பின்பு பயந்தேன்.'],
    ['J\'ai dit trois fois que je ne connaissais pas Jésus, avant que le coq chante.', 'சேவல் கூவுமுன் இயேசுவை அறியேன் என்று மூன்று முறை சொன்னேன்.'],
    ['J\'étais pêcheur et Jésus m\'a appelé à devenir pêcheur d\'hommes.', 'நான் மீன்பிடிப்பவன்; மனுஷரைப் பிடிக்கிறவனாக்குவேன் என்று இயேசு அழைத்தார்.']], 'Matthieu 4 ; 14 ; 26', 'மத்தேயு 4, 14, 26'),
  P('zachee', 'Zachée', 'சகேயு', 'Sakēyu', '🧍🌳💰', 'NT', 1, [
    ['J\'étais chef des collecteurs d\'impôts à Jéricho.', 'எரிகோவில் ஆயக்காரருக்குத் தலைவனாயிருந்தேன்.'],
    ['J\'étais riche, mais pas très aimé.', 'நான் ஐசுவரியவான், ஆனால் ஜனங்கள் என்னை விரும்பவில்லை.'],
    ['J\'ai promis de rendre quatre fois ce que j\'avais pris injustement.', 'அநியாயமாக வாங்கியதை நான்கு மடங்காகத் திருப்பித் தருவேன் என்றேன்.'],
    ['Comme j\'étais petit, je suis monté dans un arbre pour voir Jésus.', 'குள்ளனாயிருந்ததால் இயேசுவைப் பார்க்க மரத்தில் ஏறினேன்.']], 'Luc 19.1-10', 'லூக்கா 19:1-10'),
  P('marthe', 'Marthe', 'மார்த்தாள்', 'Mārttāḷ', '👩🍲🏠', 'NT', 3, [
    ['J\'habitais à Béthanie.', 'நான் பெத்தானியாவில் வசித்தேன்.'],
    ['Ma sœur Marie écoutait Jésus pendant que je préparais le repas.', 'நான் சமைக்கும்போது என் சகோதரி மரியாள் இயேசுவின் பாதத்தருகே கேட்டுக்கொண்டிருந்தாள்.'],
    ['Jésus m\'a dit : « Tu t\'inquiètes et tu t\'agites pour beaucoup de choses. »', '«நீ அநேக காரியங்களைக்குறித்துக் கவலைப்படுகிறாய்» என்று இயேசு சொன்னார்.'],
    ['Mon frère Lazare est revenu à la vie.', 'என் சகோதரன் லாசரு உயிரோடு எழுந்தான்.']], 'Luc 10.38-42 ; Jean 11', 'லூக்கா 10:38-42; யோவான் 11'),
  P('thomas', 'Thomas', 'தோமா', 'Tōmā', '🤔✋👀', 'NT', 3, [
    ['J\'étais l\'un des douze apôtres.', 'நான் பன்னிரண்டு அப்போஸ்தலரில் ஒருவன்.'],
    ['On m\'appelait aussi Didyme.', 'என்னைத் திதிமு என்றும் அழைத்தார்கள்.'],
    ['Je n\'étais pas là quand Jésus ressuscité est apparu aux autres disciples.', 'உயிர்த்தெழுந்த இயேசு மற்றவர்களுக்குத் தோன்றியபோது நான் அங்கே இல்லை.'],
    ['J\'ai dit que je ne croirais pas sans voir les marques des clous.', 'ஆணிகளின் தழும்பைக் காணாவிட்டால் விசுவாசிக்கமாட்டேன் என்றேன்.']], 'Jean 20.24-29', 'யோவான் 20:24-29'),
  P('paul', 'Paul', 'பவுல்', 'Pavul', '✉️⛓️🛣️', 'NT', 2, [
    ['Avant, je m\'appelais Saul de Tarse.', 'முன்பு என் பெயர் தர்சு பட்டணத்து சவுல்.'],
    ['J\'ai écrit beaucoup de lettres aux Églises.', 'சபைகளுக்குப் பல நிருபங்களை எழுதினேன்.'],
    ['J\'ai fait naufrage sur l\'île de Malte.', 'மெலித்தா தீவில் கப்பற்சேதம் அடைந்தேன்.'],
    ['Une lumière m\'a aveuglé sur le chemin de Damas.', 'தமஸ்கு வழியில் ஒரு ஒளி என்னைக் குருடாக்கியது.']], 'Actes 9 ; 27 et 28', 'அப்போஸ்தலர் 9, 27-28')
];
})();

/* =====================================================================
   MIME BIBLIQUE — 2e série de cartes « actions » et « scènes » (ajoutée aux 18 de mimes.js).

   A(niveau, sorte, émoji, texte FR, texte TA, référence)
   - niveau : 1 geste simple (enfants), 2 scène à plusieurs gestes, 3 scène plus difficile à faire deviner ;
   - sorte : action | scene | miracle ;
   - toutes les cartes doivent pouvoir se mimer sans parler et sans accessoire.
   Les cartes « personnages » et « histoires » viennent de personnages*.js et stories*.js.
   ⚠️ TAMOUL : rédigé par l'assistant (Claude), « Traduit automatiquement », à relire.
   ===================================================================== */
(function(){
const C = window.BFGC, L = window.BFG_MIMES = window.BFG_MIMES || [];
L.forEach((m, i) => { m.id = m.id || 'mi-' + String(i + 1).padStart(3, '0'); m.l = m.l || 1; m.k = m.k || 'action'; if (!m.ref.ta) m.ref = C.ref(m.ref.fr) });
let n = L.length;
const A = window.BFG_A = (l, k, e, fr, ta, ref) => { if (L.some(m => m.w.fr === fr)) throw new Error('Carte de mime en double : ' + fr); L.push({id:'mi-' + String(++n).padStart(3, '0'), l, k, e, w:C.t(fr, ta), ref:C.ref(ref)}) };

/* ----- Niveau 1 : gestes simples ----- */
A(1, 'action', '🌱', 'Semer des graines', 'விதைகளை விதைத்தல்', 'Matthieu 13.3');
A(1, 'action', '🥁', 'Jouer du tambourin en dansant', 'தம்புரு வாசித்து நடனமாடுதல்', 'Exode 15.20');
A(1, 'action', '🧹', 'Balayer la maison pour chercher une pièce', 'காசைத் தேடி வீட்டைப் பெருக்குதல்', 'Luc 15.8');
A(1, 'action', '🪔', 'Allumer une lampe', 'விளக்கைக் கொளுத்துதல்', 'Matthieu 5.15');
A(1, 'action', '🏺', 'Puiser de l\'eau au puits', 'கிணற்றிலிருந்து தண்ணீர் மொள்ளுதல்', 'Jean 4.7');
A(1, 'action', '🚪', 'Frapper à une porte', 'கதவைத் தட்டுதல்', 'Apocalypse 3.20');
A(1, 'action', '🐟', 'Compter des poissons dans un filet', 'வலையிலுள்ள மீன்களை எண்ணுதல்', 'Jean 21.11');
A(1, 'action', '🦁', 'Dormir tranquillement au milieu des lions', 'சிங்கங்கள் நடுவே அமைதியாய்த் தூங்குதல்', 'Daniel 6');
A(1, 'action', '👑', 'Poser une couronne sur sa tête', 'தலையில் கிரீடம் வைத்தல்', 'Esther 2.17');
A(1, 'action', '🧺', 'Ramasser des restes de pain dans des paniers', 'மீதியான அப்பத்துணிக்கைகளைக் கூடைகளில் சேர்த்தல்', 'Jean 6.13');
A(1, 'action', '🪨', 'Rouler une grosse pierre', 'பெரிய கல்லைப் புரட்டுதல்', 'Marc 16.3-4');
A(1, 'action', '✍️', 'Écrire avec le doigt sur la terre', 'விரலால் தரையில் எழுதுதல்', 'Jean 8.6');
A(1, 'action', '🐑', 'Porter une brebis sur ses épaules', 'ஆட்டைத் தோளின்மேல் சுமத்தல்', 'Luc 15.5');
A(1, 'action', '🌊', 'Ramer dans une barque', 'படகில் துடுப்பு வலித்தல்', 'Marc 6.48');
A(1, 'action', '🎶', 'Chanter en étant enchaîné', 'சங்கிலிகளால் கட்டப்பட்டுப் பாடுதல்', 'Actes 16.25');
A(1, 'action', '🍇', 'Porter une énorme grappe de raisin à deux', 'இருவராகப் பெரிய திராட்சக்குலையைச் சுமத்தல்', 'Nombres 13.23');
A(1, 'action', '🧱', 'Fabriquer des briques', 'செங்கல் அறுத்தல்', 'Exode 5.7-8');
A(1, 'action', '🙌', 'Lever les bras très longtemps', 'கைகளை நெடுநேரம் உயர்த்திப் பிடித்தல்', 'Exode 17.11-12');
A(1, 'action', '👀', 'Regarder le ciel et compter les étoiles', 'வானத்தைப் பார்த்து நட்சத்திரங்களை எண்ணுதல்', 'Genèse 15.5');
A(1, 'action', '🕊️', 'Lâcher une colombe par la fenêtre', 'ஜன்னல் வழியாகப் புறாவை விடுதல்', 'Genèse 8.8');
A(1, 'action', '🍯', 'Manger du miel', 'தேன் சாப்பிடுதல்', '1 Samuel 14.27');
A(1, 'action', '🧥', 'Jeter son manteau et se lever d\'un bond', 'மேல்வஸ்திரத்தை எறிந்து குதித்து எழுதல்', 'Marc 10.50');
A(1, 'action', '🤫', 'Marcher autour d\'une ville sans faire de bruit', 'சத்தமில்லாமல் பட்டணத்தைச் சுற்றி நடத்தல்', 'Josué 6.10');
A(1, 'action', '🥣', 'Cuisiner un potage', 'கூழ் சமைத்தல்', 'Genèse 25.29');

/* ----- Niveau 2 : petites scènes ----- */
A(2, 'scene', '🪜', 'Rêver d\'une échelle qui monte au ciel', 'வானம்வரை எட்டும் ஏணியைச் சொப்பனம் காணுதல்', 'Genèse 28.12');
A(2, 'scene', '🔥', 'Enlever ses sandales devant un buisson en feu', 'எரியும் முட்செடிக்கு முன் பாதரட்சைகளைக் கழற்றுதல்', 'Exode 3.5');
A(2, 'miracle', '🌊', 'Étendre son bâton pour ouvrir la mer', 'கோலை நீட்டிச் சமுத்திரத்தைப் பிளத்தல்', 'Exode 14.21');
A(2, 'miracle', '💦', 'Frapper un rocher pour en faire sortir de l\'eau', 'கன்மலையை அடித்துத் தண்ணீர் வரச்செய்தல்', 'Exode 17.6');
A(2, 'scene', '🪨', 'Descendre d\'une montagne en portant deux tables de pierre', 'இரண்டு கற்பலகைகளுடன் மலையிலிருந்து இறங்குதல்', 'Exode 32.15');
A(2, 'scene', '🏺', 'Casser une cruche et brandir un flambeau', 'பானையை உடைத்துத் தீவட்டியைப் பிடித்தல்', 'Juges 7.20');
A(2, 'scene', '👅', 'Laper l\'eau dans sa main comme un chien', 'நாய் நக்குவதுபோல் கையால் தண்ணீரை நக்கிக் குடித்தல்', 'Juges 7.5-6');
A(2, 'scene', '🏛️', 'Pousser deux colonnes de toutes ses forces', 'இரண்டு தூண்களை முழுப் பலத்தோடு தள்ளுதல்', 'Juges 16.29-30');
A(2, 'scene', '🛏️', 'Être réveillé trois fois par une voix dans la nuit', 'இரவில் ஒரு சத்தத்தால் மூன்று முறை எழுப்பப்படுதல்', '1 Samuel 3.8');
A(2, 'scene', '🫙', 'Verser de l\'huile sur la tête d\'un futur roi', 'வருங்கால ராஜாவின் தலையில் எண்ணெய் வார்த்தல்', '1 Samuel 16.13');
A(2, 'scene', '🛡️', 'Essayer une armure trop lourde et l\'enlever', 'மிகப் பாரமான போர்க்கவசத்தை அணிந்து பார்த்துக் கழற்றுதல்', '1 Samuel 17.38-39');
A(2, 'scene', '✂️', 'Couper en cachette le bord d\'un manteau', 'சால்வையின் ஓரத்தை இரகசியமாய் அறுத்தல்', '1 Samuel 24');
A(2, 'scene', '💃', 'Danser de toute sa force devant l\'arche', 'பெட்டிக்கு முன் முழுப் பலத்தோடு நடனமாடுதல்', '2 Samuel 6.14');
A(2, 'scene', '🐦‍⬛', 'Recevoir du pain apporté par des corbeaux', 'காகங்கள் கொண்டுவரும் அப்பத்தைப் பெறுதல்', '1 Rois 17.6');
A(2, 'miracle', '🤿', 'Se plonger sept fois dans un fleuve', 'நதியில் ஏழுதரம் முழுகுதல்', '2 Rois 5.14');
A(2, 'scene', '🧥', 'Ramasser un manteau tombé du ciel et frapper l\'eau', 'வானத்திலிருந்து விழுந்த சால்வையை எடுத்துத் தண்ணீரை அடித்தல்', '2 Rois 2.13-14');
A(2, 'scene', '🧱', 'Bâtir un mur, une épée à la ceinture', 'இடுப்பில் பட்டயம் கட்டிக்கொண்டு மதில் கட்டுதல்', 'Néhémie 4');
A(2, 'scene', '👑', 'S\'approcher d\'un roi et toucher le bout de son sceptre', 'ராஜாவை அணுகி அவன் செங்கோலின் நுனியைத் தொடுதல்', 'Esther 5.2');
A(2, 'scene', '⛵', 'Être jeté d\'un bateau dans la mer', 'கப்பலிலிருந்து கடலில் எறியப்படுதல்', 'Jonas 1.15');
A(2, 'scene', '🌿', 'S\'asseoir à l\'ombre d\'une plante, puis avoir très chaud', 'ஒரு செடியின் நிழலில் உட்கார்ந்து, பின்பு வெயிலால் சோர்ந்துபோதல்', 'Jonas 4.6-8');
A(2, 'scene', '🔥', 'Marcher au milieu du feu sans se brûler', 'அக்கினியின் நடுவே வேகாமல் நடத்தல்', 'Daniel 3.25');
A(2, 'scene', '🎁', 'S\'agenouiller et offrir un cadeau à un petit enfant', 'முழங்கால்படியிட்டுக் குழந்தைக்குக் காணிக்கை கொடுத்தல்', 'Matthieu 2.11');
A(2, 'scene', '🦗', 'Manger des sauterelles et du miel sauvage', 'வெட்டுக்கிளியும் காட்டுத்தேனும் சாப்பிடுதல்', 'Matthieu 3.4');
A(2, 'scene', '🎣', 'Laisser ses filets et suivre quelqu\'un', 'வலைகளை விட்டு ஒருவரைப் பின்பற்றுதல்', 'Matthieu 4.20');
A(2, 'miracle', '🛏️', 'Se lever, prendre son lit et marcher', 'எழுந்து படுக்கையை எடுத்துக்கொண்டு நடத்தல்', 'Marc 2.11-12');
A(2, 'scene', '🏠', 'Faire un trou dans un toit et descendre un ami', 'கூரையைப் பிரித்து நண்பனை இறக்குதல்', 'Marc 2.4');
A(2, 'miracle', '🌪️', 'Se réveiller dans une barque et calmer la tempête', 'படகில் விழித்துப் புயலை அடக்குதல்', 'Marc 4.39');
A(2, 'scene', '🤏', 'Toucher discrètement le vêtement de quelqu\'un dans la foule', 'கூட்டத்தில் ஒருவரின் வஸ்திரத்தை மறைவாய்த் தொடுதல்', 'Marc 5.27');
A(2, 'miracle', '🍞', 'Partager cinq pains à une foule immense', 'ஐந்து அப்பங்களைப் பெருங்கூட்டத்துக்குப் பங்கிடுதல்', 'Marc 6.41');
A(2, 'miracle', '👁️', 'Mettre de la boue sur ses yeux, se laver et voir', 'கண்களில் சேறு பூசி, கழுவி, பார்வையடைதல்', 'Jean 9.6-7');
A(2, 'scene', '🪙', 'Mettre deux petites pièces dans le tronc', 'காணிக்கைப்பெட்டியில் இரண்டு காசு போடுதல்', 'Marc 12.42');
A(2, 'scene', '🌿', 'Agiter des branches de palmier en criant de joie', 'குருத்தோலைகளை அசைத்துச் சந்தோஷமாய் ஆர்ப்பரித்தல்', 'Jean 12.13');
A(2, 'scene', '🪢', 'Renverser les tables des marchands', 'வியாபாரிகளின் பலகைகளைக் கவிழ்த்தல்', 'Jean 2.15');
A(2, 'scene', '🧴', 'Verser un parfum précieux sur des pieds et les essuyer avec ses cheveux', 'விலையேறப்பெற்ற தைலத்தைப் பாதங்களில் பூசி, தலைமயிரால் துடைத்தல்', 'Jean 12.3');
A(2, 'scene', '🐓', 'Entendre le coq chanter et pleurer', 'சேவல் கூவுவதைக் கேட்டு அழுதல்', 'Luc 22.60-62');
A(2, 'scene', '💧', 'Se laver les mains devant la foule', 'ஜனங்களுக்கு முன் கைகளைக் கழுவுதல்', 'Matthieu 27.24');
A(2, 'scene', '✝️', 'Porter une croix très lourde', 'மிகப் பாரமான சிலுவையைச் சுமத்தல்', 'Marc 15.21');
A(2, 'scene', '🏃', 'Courir vers un tombeau et le trouver vide', 'கல்லறைக்கு ஓடி, அது வெறுமையாயிருக்கக் காணுதல்', 'Jean 20.4-6');
A(2, 'miracle', '🤸', 'Se lever pour la première fois, marcher et sauter de joie', 'முதல் முறையாக எழுந்து நடந்து சந்தோஷத்தால் குதித்தல்', 'Actes 3.8');
A(2, 'scene', '🧺', 'S\'échapper d\'une ville dans une corbeille', 'கூடையில் இறக்கப்பட்டுப் பட்டணத்திலிருந்து தப்புதல்', 'Actes 9.25');
A(2, 'scene', '🐍', 'Secouer un serpent accroché à sa main', 'கையில் தொங்கும் பாம்பை உதறுதல்', 'Actes 28.5');
A(2, 'scene', '🪟', 'S\'endormir à la fenêtre et tomber', 'ஜன்னலில் தூங்கி விழுதல்', 'Actes 20.9');
A(2, 'scene', '🧵', 'Coudre des vêtements pour les pauvres', 'ஏழைகளுக்கு வஸ்திரங்கள் தைத்தல்', 'Actes 9.39');
A(2, 'scene', '⛺', 'Fabriquer une tente', 'கூடாரம் செய்தல்', 'Actes 18.3');

/* ----- Niveau 3 : scènes plus difficiles à faire deviner ----- */
A(3, 'scene', '🤼', 'Lutter toute la nuit, puis repartir en boitant', 'இரவு முழுவதும் போராடி, பின்பு நொண்டி நடத்தல்', 'Genèse 32');
A(3, 'scene', '🧂', 'Fuir, se retourner et se figer comme une statue', 'ஓடும்போது பின்னிட்டுப் பார்த்துச் சிலைபோல் நிற்றல்', 'Genèse 19.26');
A(3, 'scene', '🐐', 'Se déguiser avec des peaux pour tromper un aveugle', 'குருடனை ஏமாற்றத் தோல்களைப் போர்த்திக்கொள்ளுதல்', 'Genèse 27.16');
A(3, 'scene', '🐄', 'Expliquer à un roi son rêve de vaches grasses et maigres', 'கொழுத்த பசுக்களும் இளைத்த பசுக்களும் பற்றிய சொப்பனத்தை ராஜாவுக்கு விளக்குதல்', 'Genèse 41.25-27');
A(3, 'scene', '🫏', 'Monter un âne qui refuse d\'avancer', 'முன்னே போக மறுக்கும் கழுதையின்மேல் ஏறிச் செல்லுதல்', 'Nombres 22.23');
A(3, 'scene', '🧶', 'Presser une toison pour en faire sortir la rosée', 'ஆட்டுத்தோலைப் பிழிந்து பனிநீரை எடுத்தல்', 'Juges 6.38');
A(3, 'scene', '🙏', 'Prier en remuant les lèvres sans faire entendre sa voix', 'சத்தமில்லாமல் உதடுகளை மட்டும் அசைத்து ஜெபித்தல்', '1 Samuel 1.13');
A(3, 'scene', '⚖️', 'Juger deux femmes qui se disputent un bébé', 'ஒரு குழந்தைக்காகச் சண்டையிடும் இரண்டு ஸ்திரீகளுக்கு நியாயம் தீர்த்தல்', '1 Rois 3.24-27');
A(3, 'scene', '🤫', 'Sortir d\'une caverne en se couvrant le visage de son manteau', 'சால்வையால் முகத்தை மூடிக்கொண்டு குகையிலிருந்து வெளியே வருதல்', '1 Rois 19.13');
A(3, 'scene', '🪓', 'Perdre le fer de sa hache dans l\'eau et le voir flotter', 'கோடரியின் இரும்பைத் தண்ணீரில் இழந்து, அது மிதப்பதைக் காணுதல்', '2 Rois 6.5-6');
A(3, 'scene', '📜', 'Déchirer ses vêtements en écoutant la lecture d\'un livre', 'ஒரு புஸ்தகம் வாசிக்கப்படுவதைக் கேட்டு வஸ்திரங்களைக் கிழித்தல்', '2 Rois 22.11');
A(3, 'scene', '🏺', 'Façonner un vase d\'argile, le rater et le refaire', 'களிமண் பாண்டத்தை வனைந்து, கெட்டுப்போனதைத் திரும்ப வனைதல்', 'Jérémie 18.4');
A(3, 'scene', '🍯', 'Manger un rouleau doux comme du miel', 'தேனைப்போல் தித்திப்பான சுருளைப் புசித்தல்', 'Ézéchiel 3.3');
A(3, 'scene', '🧱', 'Voir une main écrire sur le mur et trembler de peur', 'சுவரில் ஒரு கை எழுதுவதைக் கண்டு பயத்தால் நடுங்குதல்', 'Daniel 5.5-6');
A(3, 'scene', '🤐', 'Devenir muet et écrire un nom sur une tablette', 'ஊமையாகி, எழுத்துப் பலகையில் ஒரு பெயரை எழுதுதல்', 'Luc 1.63');
A(3, 'scene', '🌙', 'Venir poser des questions en secret, la nuit', 'இரவில் இரகசியமாய் வந்து கேள்விகள் கேட்டல்', 'Jean 3.2');
A(3, 'scene', '🧾', 'Quitter son bureau de percepteur pour suivre quelqu\'un', 'ஆயத்துறையை விட்டு ஒருவரைப் பின்பற்றுதல்', 'Matthieu 9.9');
A(3, 'scene', '🪙', 'Pêcher un poisson et trouver une pièce dans sa bouche', 'மீன் பிடித்து அதின் வாயில் காசைக் கண்டெடுத்தல்', 'Matthieu 17.27');
A(3, 'scene', '⛏️', 'Creuser un trou pour y cacher de l\'argent', 'பணத்தை ஒளிக்க நிலத்தைத் தோண்டுதல்', 'Matthieu 25.18');
A(3, 'scene', '🤜', 'Se frapper la poitrine sans oser lever les yeux', 'கண்களை ஏறெடுக்கத் துணியாமல் மார்பில் அடித்துக்கொள்ளுதல்', 'Luc 18.13');
A(3, 'scene', '🍞', 'Reconnaître un ami au moment où il rompt le pain', 'அப்பத்தைப் பிட்கும் வேளையில் நண்பரை அடையாளம் காணுதல்', 'Luc 24.30-31');
A(3, 'scene', '☝️', 'Vouloir toucher des cicatrices pour croire', 'விசுவாசிக்கக் காயங்களைத் தொட விரும்புதல்', 'Jean 20.25');
A(3, 'scene', '⚡', 'Tomber à terre, ébloui par une lumière', 'ஒளியால் கண் கூசித் தரையில் விழுதல்', 'Actes 9.3-4');
A(3, 'scene', '🚪', 'Reconnaître une voix à la porte et oublier d\'ouvrir tant on est content', 'வாசலில் குரலை அறிந்து, சந்தோஷத்தால் கதவைத் திறக்க மறந்துபோதல்', 'Actes 12.14');
A(3, 'scene', '🛞', 'Lire un rouleau à voix haute, assis sur un char', 'இரதத்தில் உட்கார்ந்து சுருளைச் சத்தமாய் வாசித்தல்', 'Actes 8.28-30');
A(3, 'scene', '⛓️', 'Dormir entre deux soldats et être réveillé par un ange', 'இரண்டு சேவகர் நடுவே தூங்கி, தூதனால் எழுப்பப்படுதல்', 'Actes 12.6-7');
})();

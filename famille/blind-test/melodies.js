/* BLIND TEST — mélodies jouées par le navigateur (aucun fichier audio, aucun enregistrement).
   Uniquement des airs du domaine public : chansons traditionnelles, chants anciens, musique classique
   dont les compositeurs sont morts depuis plus de 70 ans. Ce sont des transcriptions simplifiées
   de la mélodie, écrites par Claude : à écouter une fois et à corriger si une note sonne faux.

   Format d'une ligne :  catégorie | titre | artiste ou compositeur | tempo (noires par minute) | indice | notes
   Notes : Do = C, Ré = D, Mi = E, Fa = F, Sol = G, La = A, Si = B ; # = dièse, b = bémol ; le chiffre = l'octave
   (C4 = do du milieu du piano). Durée après * en temps (1 = noire, .5 = croche, 2 = blanche). R = silence.
   « Traditionnel » : pas de bonus pour l'artiste. */
window.BT_MELODIES = `
comptines|Frère Jacques|Traditionnel|120|Une comptine qu'on chante en canon|C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4*2 E4 F4 G4*2 G4*.5 A4*.5 G4*.5 F4*.5 E4 C4 G4*.5 A4*.5 G4*.5 F4*.5 E4 C4 C4 G3 C4*2 C4 G3 C4*2
comptines|Au clair de la lune|Traditionnel|112|Mon ami Pierrot…|C4 C4 C4 D4 E4*2 D4*2 C4 E4 D4 D4 C4*4 C4 C4 C4 D4 E4*2 D4*2 C4 E4 D4 D4 C4*4 D4 D4 D4 D4 A3*2 A3*2 D4 C4 B3 A3 G3*4
comptines|Ah ! vous dirai-je, maman|Traditionnel|112|Aussi chantée sur « Brille, brille, petite étoile »|C4 C4 G4 G4 A4 A4 G4*2 F4 F4 E4 E4 D4 D4 C4*2 G4 G4 F4 F4 E4 E4 D4*2 G4 G4 F4 F4 E4 E4 D4*2 C4 C4 G4 G4 A4 A4 G4*2 F4 F4 E4 E4 D4 D4 C4*2
comptines|Sur le pont d'Avignon|Traditionnel|132|On y danse, tout en rond|C4 C4 C4*2 D4 D4 D4*2 E4 F4 G4 C4 B3 C4 D4 G3 C4 C4 C4*2 D4 D4 D4*2 E4 F4 G4 C4 D4 B3 C4*2
comptines|Alouette|Traditionnel|132|Je te plumerai…|C4*1.5 D4*.5 E4 E4 D4*.5 C4*.5 D4*.5 E4*.5 C4 G3 C4*1.5 D4*.5 E4 E4 D4*.5 C4*.5 D4*.5 E4*.5 C4*2
comptines|Dans la ferme de Mathurin|Traditionnel|132|Ia ia o !|G4 G4 G4 D4 E4 E4 D4*2 B4 B4 A4 A4 G4*3 D4 G4 G4 G4 D4 E4 E4 D4*2 B4 B4 A4 A4 G4*3
comptines|Malbrough s'en va-t-en guerre|Traditionnel|100|Mironton, mironton, mirontaine|C4*.5 E4 E4*.5 E4 D4*.5 E4 F4*.5 E4*1.5 D4 D4*.5 D4 C4*.5 D4 E4*.5 C4*1.5 C4*.5 E4 E4*.5 E4 D4*.5 E4 F4*.5 G4*1.5 F4 E4*.5 D4 E4*.5 C4*1.5
comptines|Marie avait un petit agneau|Traditionnel|120|Comptine anglaise : « Mary Had a Little Lamb »|E4 D4 C4 D4 E4 E4 E4*2 D4 D4 D4*2 E4 G4 G4*2 E4 D4 C4 D4 E4 E4 E4 E4 D4 D4 E4 D4 C4*4
comptines|Le pont de Londres|Traditionnel|120|Comptine anglaise : « London Bridge Is Falling Down »|G4*1.5 A4*.5 G4 F4 E4 F4 G4*2 D4 E4 F4*2 E4 F4 G4*2 G4*1.5 A4*.5 G4 F4 E4 F4 G4*2 D4*2 G4 E4 C4*2
comptines|Rame, rame, rameurs|Traditionnel|100|Comptine anglaise : « Row, Row, Row Your Boat »|C4*1.5 C4*1.5 C4 D4*.5 E4*1.5 E4 D4*.5 E4 F4*.5 G4*3 C5*.5 C5*.5 C5*.5 G4*.5 G4*.5 G4*.5 E4*.5 E4*.5 E4*.5 C4*.5 C4*.5 C4*.5 G4 F4*.5 E4 D4*.5 C4*3
comptines|Joyeux anniversaire|Mildred et Patty Hill|96|On la chante une fois par an|G3*.75 G3*.25 A3 G3 C4 B3*2 G3*.75 G3*.25 A3 G3 D4 C4*2 G3*.75 G3*.25 G4 E4 C4 B3 A3*2 F4*.75 F4*.25 E4 C4 D4 C4*2
noel|Vive le vent|James Lord Pierpont|150|Chant de Noël : « Jingle Bells »|E4 E4 E4*2 E4 E4 E4*2 E4 G4 C4*1.5 D4*.5 E4*4 F4 F4 F4*1.5 F4*.5 F4 E4 E4 E4*.5 E4*.5 E4 D4 D4 E4 D4*2 G4*2 E4 E4 E4*2 E4 E4 E4*2 E4 G4 C4*1.5 D4*.5 E4*4 F4 F4 F4*1.5 F4*.5 F4 E4 E4 E4*.5 E4*.5 G4 G4 F4 D4 C4*4
noel|Douce nuit|Franz Xaver Gruber|76|Chant de Noël né en Autriche en 1818|G4*1.5 A4*.5 G4 E4*3 G4*1.5 A4*.5 G4 E4*3 D5*2 D5 B4*3 C5*2 C5 G4*3 A4*2 A4 C5*1.5 B4*.5 A4 G4*1.5 A4*.5 G4 E4*3
noel|Mon beau sapin|Traditionnel|90|Roi des forêts…|D4 G4*.75 G4*.25 G4*1.5 A4*.5 B4*.75 B4*.25 B4*1.5 B4*.5 A4*.5 B4*.5 C5 F#4 A4 G4*2 D4 G4*.75 G4*.25 G4*1.5 A4*.5 B4*.75 B4*.25 B4*1.5 B4*.5 A4*.5 B4*.5 C5 F#4 A4 G4*2
noel|Les anges dans nos campagnes|Traditionnel|100|Gloria in excelsis Deo !|E4 E4 E4 G4 G4*1.5 F4*.5 E4*2 E4 D4 E4 G4 E4*1.5 D4*.5 C4*2 G4*2 A4*.5 G4*.5 F4*.5 E4*.5 F4*2 G4*.5 F4*.5 E4*.5 D4*.5 E4*2 F4*.5 E4*.5 D4*.5 C4*.5 D4*1.5 G3*.5 C4 D4 E4*2
noel|Nous vous souhaitons un joyeux Noël|Traditionnel|120|Chant anglais : « We Wish You a Merry Christmas »|D4 G4 G4*.5 A4*.5 G4*.5 F#4*.5 E4 E4 E4 A4 A4*.5 B4*.5 A4*.5 G4*.5 F#4 D4 D4 B4 B4*.5 C5*.5 B4*.5 A4*.5 G4 E4 D4*.5 D4*.5 E4 A4 F#4 G4*2
noel|Deck the Halls|Traditionnel|120|Fa la la la la, la la la la !|G4*1.5 F4*.5 E4 D4 C4 D4 E4 C4 D4*.5 E4*.5 F4*.5 D4*.5 E4*1.5 D4*.5 C4 B3 C4*2 G4*1.5 F4*.5 E4 D4 C4 D4 E4 C4 D4*.5 E4*.5 F4*.5 D4*.5 E4*1.5 D4*.5 C4 B3 C4*2
classique|Hymne à la joie|Ludwig van Beethoven|120|Aussi l'hymne de l'Europe|E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4*1.5 D4*.5 D4*2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4*1.5 C4*.5 C4*2
classique|La Lettre à Élise|Ludwig van Beethoven|130|Un petit morceau de piano très célèbre|E5*.5 D#5*.5 E5*.5 D#5*.5 E5*.5 B4*.5 D5*.5 C5*.5 A4 R*.5 C4*.5 E4*.5 A4*.5 B4 R*.5 E4*.5 G#4*.5 B4*.5 C5 R*.5 E4*.5 E5*.5 D#5*.5 E5*.5 D#5*.5 E5*.5 B4*.5 D5*.5 C5*.5 A4 R*.5 C4*.5 E4*.5 A4*.5 B4 R*.5 E4*.5 C5*.5 B4*.5 A4*2
classique|La Marche turque|Wolfgang Amadeus Mozart|120|Rondo alla turca|B4*.25 A4*.25 G#4*.25 A4*.25 C5 R D5*.25 C5*.25 B4*.25 C5*.25 E5 R F5*.25 E5*.25 D#5*.25 E5*.25 B5*.25 A5*.25 G#5*.25 A5*.25 B5*.25 A5*.25 G#5*.25 A5*.25 C6*2 A5*.5 C6*.5 B5*.5 A5*.5 G5*.5 A5*.5 B5*.5 A5*.5 G5*.5 A5*.5 B5*.5 A5*.5 G5*.5 F#5*.5 E5
classique|Une petite musique de nuit|Wolfgang Amadeus Mozart|132|Sérénade pour cordes|G4 R*.5 D4*.5 G4 R*.5 D4*.5 G4*.5 D4*.5 G4*.5 B4*.5 D5*2 C5 R*.5 A4*.5 C5 R*.5 A4*.5 C5*.5 A4*.5 F#4*.5 A4*.5 D4*2
classique|Le Printemps (Les Quatre Saisons)|Antonio Vivaldi|110|Une saison en musique|E4 G#4 G#4 G#4 F#4*.5 E4*.5 B4*1.5 B4*.5 A4*.5 G#4*.5 G#4 G#4 G#4 F#4*.5 E4*.5 B4*1.5 B4*.5 A4*.5 G#4*.5 A4*.5 B4*.5 A4 G#4 F#4*2
classique|Le Beau Danube bleu|Johann Strauss fils|160|Une valse de Vienne|C4 C4 E4 G4 G4*2 G5 G5*2 E5 E5*2 C4 C4 E4 G4 G4*2 G5 G5*2 F5 F5*2 B3 B3 D4 A4 A4*2 A5 A5*2 F5 F5*2 B3 B3 D4 A4 A4*2 A5 A5*2 E5 E5*2
classique|Dans l'antre du roi de la montagne|Edvard Grieg|140|Peer Gynt : ça accélère…|B3*.5 C#4*.5 D4*.5 E4*.5 F#4*.5 D4*.5 F#4 F4*.5 C#4*.5 F4 E4*.5 C4*.5 E4 B3*.5 C#4*.5 D4*.5 E4*.5 F#4*.5 D4*.5 F#4*.5 B4*.5 A4*.5 F#4*.5 D4*.5 F#4*.5 A4*2
classique|Le Matin (Peer Gynt)|Edvard Grieg|96|Le soleil se lève…|G4 E4*.5 D4 C4*.5 D4 E4*.5 G4 E4*.5 D4 C4*.5 D4*.5 E4*.5 D4*.5 E4 G4*.5 E4 G4*.5 A4 E4*.5 A4 G4*.5 E4 D4*.5 C4*1.5
classique|La Cinquième Symphonie|Ludwig van Beethoven|108|Pom pom pom pooom !|R*.5 G4*.5 G4*.5 G4*.5 D#4*2 R*.5 F4*.5 F4*.5 F4*.5 D4*3 R*.5 G4*.5 G4*.5 G4*.5 D#4*.5 G#4*.5 G#4*.5 G#4*.5 G4*.5 D#5*.5 D#5*.5 D#5*.5 C5*2
classique|Toccata et fugue en ré mineur|Jean-Sébastien Bach|72|Un grand air d'orgue, un peu effrayant|A5*.25 G5*.25 A5*2.5 R*.5 G5*.25 F5*.25 E5*.25 D5*.25 C#5 D5*2.5 R A4*.25 G4*.25 A4*2.5 R*.5 E4*.5 F4*.5 C#4*.5 D4*2.5
classique|Le Canon de Pachelbel|Johann Pachelbel|66|Souvent joué aux mariages|F#5*2 E5*2 D5*2 C#5*2 B4*2 A4*2 B4*2 C#5*2 D5 C#5 B4 A4 G4 F#4 G4 E4
classique|Le Lac des cygnes|Piotr Ilitch Tchaïkovski|76|Un ballet très célèbre|F#4*3 B3*.5 C#4*.5 D4*.5 E4*.5 F#4*1.5 D4*.5 F#4*1.5 D4*.5 F#4*1.5 B3*.5 D4*.5 B3*.5 G3*.5 D4*.5 B3*3
classique|Le Vol du bourdon|Nikolaï Rimski-Korsakov|110|Ça vole très vite !|E5*.25 D#5*.25 D5*.25 C#5*.25 D5*.25 C#5*.25 C5*.25 B4*.25 C5*.25 B4*.25 A#4*.25 A4*.25 G#4*.25 G4*.25 F#4*.25 F4*.25 E4*.25 D#4*.25 D4*.25 C#4*.25 D4*.25 C#4*.25 C4*.25 B3*.25 C4*.25 B3*.25 A#3*.25 A3*.25 G#3*.25 G3*.25 F#3*.25 F3*.25 E3*.25 F3*.25 F#3*.25 G3*.25 G#3*.25 A3*.25 A#3*.25 B3*.25 C4*.25 C#4*.25 D4*.25 D#4*.25 E4*1
classique|La Berceuse de Brahms|Johannes Brahms|90|Pour s'endormir…|E4*.5 E4*.5 G4*2 E4*.5 E4*.5 G4*2 E4*.5 G4*.5 C5 B4*1.5 A4*.5 A4 G4 D4*.5 E4*.5 F4 D4 D4*.5 E4*.5 F4*2 D4*.5 F4*.5 B4*.5 A4*.5 G4 B4 C5*2
classique|Gymnopédie n° 1|Erik Satie|66|Lent et douloureux|R*3 F#5 A5 G5 F#5 C#5 B4 C#5 D5 A4*3 F#4*3
classique|La donna è mobile (Rigoletto)|Giuseppe Verdi|132|Un air d'opéra italien|D5*.75 D5*.25 D5 F5*.5 E5*.5 C5*2 C5*.75 C5*.25 C5 E5*.5 D5*.5 B4*2 D5*.75 D5*.25 D5 F5*.5 E5*.5 C5*2 D5 C5*.5 B4*.5 A4*.5 G4*.5 C5*2
classique|La Habanera (Carmen)|Georges Bizet|100|L'amour est un oiseau rebelle…|D5 C#5*.75 C5*.25 C5 B4*.5 A#4*.5 A4*.5 A4*.5 G#4*.5 G4*.5 F#4 F4*.5 E4*1.5
classique|Le French cancan|Jacques Offenbach|150|On lève la jambe !|C4*2 D4*.5 F4*.5 E4*.5 D4*.5 G4 G4 G4*.5 A4*.5 E4*.5 F4*.5 D4 D4 D4*.5 F4*.5 E4*.5 D4*.5 C4*.5 C5*.5 B4*.5 A4*.5 G4*.5 F4*.5 E4*.5 D4*.5 C4*2
classique|Guillaume Tell (ouverture)|Gioachino Rossini|150|Au galop !|E4*.5 E4*.5 E4 E4*.5 E4*.5 E4 E4*.5 E4*.5 A4 B4 C#5 E4*.5 E4*.5 E4 E4*.5 E4*.5 A4 C#5*.5 C#5*.5 B4 G#4 E4*2
films|Ainsi parlait Zarathoustra|Richard Strauss|60|Le début du film « 2001, l'Odyssée de l'espace »|C3*3 G3*3 C4*3 E4*.5 D#4*4
films|La Chevauchée des Walkyries|Richard Wagner|120|Dans le film « Apocalypse Now »|F#4*.5 B4*.75 F#4*.25 B4*.5 D5*1.5 B4*1.5 D5*.5 B4*.75 D5*.25 F#5*.5 D5*1.5 F#5*.5 D5*.75 F#5*.25 A5*.5 A4*1.5 D5*1.5
films|La Marche nuptiale (Lohengrin)|Richard Wagner|80|Voici la mariée !|C4 F4*.75 F4*.25 F4*2 C4 G4*.75 E4*.25 F4*2 C4 F4*.75 A#4*.25 A#4 A4*.75 G4*.25 F4 E4*.75 F4*.25 G4*2
films|The Entertainer|Scott Joplin|96|Un ragtime, dans le film « L'Arnaque »|D4*.25 D#4*.25 E4*.25 C5*.5 E4*.25 C5*.5 E4*.25 C5*1.5 C5*.25 D5*.25 D#5*.25 E5*.25 C5*.25 D5*.25 E5*.5 B4*.25 D5*.5 C5*1.5
films|La Marche du colonel Bogey|Kenneth Alford|120|Sifflée dans « Le Pont de la rivière Kwaï »|G4*.5 E4*.75 E4*.25 F4*.25 G4*.25 E5 E5 C5*2 G4*.5 E4*.75 E4*.25 F4*.25 G4*.25 D5 D5 B4*2
films|Korobeïniki|Traditionnel|140|Chanson russe devenue la musique d'un jeu vidéo de blocs qui tombent|E5 B4*.5 C5*.5 D5 C5*.5 B4*.5 A4 A4*.5 C5*.5 E5 D5*.5 C5*.5 B4*1.5 C5*.5 D5 E5 C5 A4 A4*2 R*.5 D5*1.5 F5*.5 A5 G5*.5 F5*.5 E5*1.5 C5*.5 E5 D5*.5 C5*.5 B4 B4*.5 C5*.5 D5 E5 C5 A4 A4*2
hymnes|La Marseillaise|Claude Joseph Rouget de Lisle|100|L'hymne national français|D4*.75 D4*.25 G4 G4 A4 A4 D5*1.5 B4*.5 G4*.75 G4*.25 B4*.75 G4*.25 E4 C5*2 A4*.75 F#4*.25 G4*2
hymnes|God Save the King|Traditionnel|90|L'hymne du Royaume-Uni|G4 G4 A4 F#4*1.5 G4*.5 A4 B4 B4 C5 B4*1.5 A4*.5 G4 A4 G4 F#4 G4*3
hymnes|Ce n'est qu'un au revoir|Traditionnel|96|Chanté à la fin d'une fête, venu d'Écosse|C4 F4*1.5 F4*.5 F4 A4 G4*1.5 F4*.5 G4 A4*.5 G4*.5 F4*1.5 F4*.5 A4 C5 D5*3 D5 C5*1.5 A4*.5 A4 F4 G4*1.5 F4*.5 G4 A4*.5 G4*.5 F4*1.5 D4*.5 D4 C4 F4*3
monde|Greensleeves|Traditionnel|120|Une vieille chanson anglaise|A4 C5*2 D5 E5*1.5 F5*.5 E5 D5*2 B4 G4*1.5 A4*.5 B4 C5*2 A4 A4*1.5 G#4*.5 A4 B4*2 G#4 E4*2 A4 C5*2 D5 E5*1.5 F5*.5 E5 D5*2 B4 G4*1.5 A4*.5 B4 C5*1.5 B4*.5 A4 G#4*1.5 F#4*.5 G#4 A4*3
monde|La Cucaracha|Traditionnel|150|Une chanson mexicaine|C4*.5 C4*.5 C4*.5 F4*1.5 A4 C4*.5 C4*.5 C4*.5 F4*1.5 A4*2 F4 F4*.5 E4*.5 E4*.5 D4*.5 D4*.5 C4*3 C4*.5 C4*.5 C4*.5 E4*1.5 G4 C4*.5 C4*.5 C4*.5 E4*1.5 G4*2 C5 D5*.5 C5*.5 A#4*.5 A4*.5 G4*.5 F4*2
monde|Oh! Susanna|Stephen Foster|130|Une chanson américaine avec un banjo|C4*.5 D4*.5 E4 G4 G4*1.5 A4*.5 G4 E4 C4*1.5 D4*.5 E4 E4 D4 C4 D4*3 C4*.5 D4*.5 E4 G4 G4*1.5 A4*.5 G4 E4 C4*1.5 D4*.5 E4 E4 D4 D4 C4*3
`;

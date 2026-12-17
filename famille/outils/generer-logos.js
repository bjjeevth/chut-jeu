/* Génère famille/logo-mystere/logos.js à partir du paquet npm « simple-icons » (licence CC0).
   Usage :  npm install simple-icons@16.41.0 --prefix /tmp/si   puis
            node famille/outils/generer-logos.js /tmp/si/node_modules/simple-icons
   Les marques restent la propriété de leurs titulaires : voir famille/CONTENUS.md.
   Une ligne :  slug | Nom affiché | autres réponses acceptées (virgules) | catégories | niveau 1-3 | indice | t si le logo contient le nom écrit */
const fs = require('fs'), path = require('path');
const LISTE = `
apple|Apple||inter,tech|1|Ordinateurs et téléphones
google|Google||inter,tech|1|Moteur de recherche
facebook|Facebook||inter|1|Réseau social
instagram|Instagram|Insta|inter|1|Réseau social de photos
youtube|YouTube||inter|1|Vidéos en ligne
whatsapp|WhatsApp||inter|1|Messagerie
snapchat|Snapchat|Snap|inter|1|Messagerie aux photos éphémères
tiktok|TikTok||inter|1|Courtes vidéos
x|X|Twitter|inter|2|Réseau social (ancien oiseau bleu)
spotify|Spotify||inter|2|Musique en ligne
netflix|Netflix||inter|1|Films et séries
android|Android||inter,tech|1|Système des téléphones
paypal|PayPal||inter|2|Paiement en ligne
mastercard|Mastercard||inter|1|Carte bancaire
visa|Visa||inter|1|Carte bancaire|t
airbnb|Airbnb||inter|2|Location de logements
wikipedia|Wikipédia|Wikipedia|inter|2|Encyclopédie en ligne
firefox|Firefox|Mozilla Firefox|inter,tech|2|Navigateur internet
googlechrome|Google Chrome|Chrome|inter,tech|1|Navigateur internet
safari|Safari||inter,tech|2|Navigateur internet
discord|Discord||inter|2|Discussions entre joueurs
twitch|Twitch||inter|3|Vidéos de jeux en direct
pinterest|Pinterest||inter|2|Idées et images
reddit|Reddit||inter|3|Forum géant
telegram|Telegram||inter|2|Messagerie
messenger|Messenger|Facebook Messenger|inter|2|Messagerie
googlemaps|Google Maps|Maps|inter|2|Cartes et itinéraires
waze|Waze||inter|2|GPS
shazam|Shazam||inter|2|Reconnaît la musique
steam|Steam||inter,tech|3|Jeux vidéo sur ordinateur
roblox|Roblox||inter|2|Jeu vidéo
threads|Threads||inter|3|Réseau social
duolingo|Duolingo||inter|2|Apprendre les langues
gmail|Gmail|Google Mail|inter|1|Courrier électronique
googledrive|Google Drive|Drive|inter|2|Stockage de fichiers
signal|Signal||inter|3|Messagerie
vimeo|Vimeo||inter|3|Vidéos en ligne
soundcloud|SoundCloud||inter|3|Musique en ligne
tinder|Tinder||inter|2|Application de rencontres
fortnite|Fortnite||inter|3|Jeu vidéo
ebay|eBay||inter|2|Enchères en ligne|t
zoom|Zoom||inter|2|Visioconférence|t
uber|Uber||inter|2|Voiture avec chauffeur|t
renault|Renault||auto,fr|1|Voitures
peugeot|Peugeot||auto,fr|1|Voitures|t
citroen|Citroën|Citroen|auto,fr|1|Voitures
dacia|Dacia||auto,fr|3|Voitures
toyota|Toyota||auto|1|Voitures
honda|Honda||auto|2|Voitures et motos
bmw|BMW||auto|1|Voitures|t
audi|Audi||auto|1|Voitures
volkswagen|Volkswagen|VW|auto|1|Voitures
ferrari|Ferrari||auto|1|Voitures de sport
lamborghini|Lamborghini||auto|2|Voitures de sport
porsche|Porsche||auto|2|Voitures de sport|t
tesla|Tesla||auto|2|Voitures électriques
ford|Ford||auto|1|Voitures|t
fiat|Fiat||auto|2|Voitures|t
nissan|Nissan||auto|2|Voitures|t
hyundai|Hyundai||auto|2|Voitures
kia|Kia||auto|2|Voitures|t
mitsubishi|Mitsubishi||auto|2|Voitures
mazda|Mazda||auto|2|Voitures
suzuki|Suzuki||auto|2|Voitures et motos
subaru|Subaru||auto|3|Voitures
volvo|Volvo||auto|2|Voitures|t
chevrolet|Chevrolet|Chevy|auto|2|Voitures
jeep|Jeep||auto|2|Voitures tout-terrain|t
maserati|Maserati||auto|3|Voitures de luxe
bugatti|Bugatti||auto,fr|3|Voitures de course
mini|Mini||auto|2|Petites voitures|t
skoda|Škoda|Skoda|auto|3|Voitures
seat|Seat||auto|3|Voitures
opel|Opel||auto|2|Voitures
bentley|Bentley||auto|3|Voitures de luxe
rollsroyce|Rolls-Royce|Rolls Royce|auto|3|Voitures de luxe
cadillac|Cadillac||auto|3|Voitures de luxe
smart|Smart||auto|3|Petites voitures
polestar|Polestar||auto|3|Voitures électriques
ducati|Ducati||auto|3|Motos|t
mcdonalds|McDonald's|McDo,MacDo,McDonalds,Mac Do|alim|1|Restauration rapide
kfc|KFC||alim|1|Poulet frit|t
burgerking|Burger King|BK|alim|1|Restauration rapide|t
starbucks|Starbucks||alim|1|Cafés
cocacola|Coca-Cola|Coca|alim|1|Boisson|t
redbull|Red Bull||alim,sport|2|Boisson énergisante
tacobell|Taco Bell||alim|3|Restauration rapide
picardsurgeles|Picard|Picard Surgelés|alim,ens,fr|3|Produits surgelés
deliveroo|Deliveroo||alim|2|Livraison de repas
ubereats|Uber Eats||alim|2|Livraison de repas|t
justeat|Just Eat||alim|3|Livraison de repas
samsung|Samsung||tech|1|Téléphones et télévisions|t
intel|Intel||tech|2|Processeurs|t
amd|AMD||tech|3|Processeurs|t
nvidia|Nvidia||tech|2|Cartes graphiques
hp|HP|Hewlett-Packard|tech|1|Ordinateurs et imprimantes
dell|Dell||tech|2|Ordinateurs|t
lenovo|Lenovo||tech|2|Ordinateurs|t
asus|Asus||tech|2|Ordinateurs|t
huawei|Huawei||tech|2|Téléphones
xiaomi|Xiaomi|Mi|tech|2|Téléphones
sony|Sony||tech|1|Électronique et jeux vidéo|t
lg|LG||tech|2|Télévisions et électroménager
nokia|Nokia||tech|2|Téléphones|t
motorola|Motorola||tech|2|Téléphones
nikon|Nikon||tech|3|Appareils photo|t
panasonic|Panasonic||tech|3|Électronique|t
toshiba|Toshiba||tech|3|Électronique|t
jbl|JBL||tech|2|Enceintes|t
beats|Beats|Beats by Dre|tech|3|Casques audio
kodak|Kodak||tech|3|Photographie
oneplus|OnePlus||tech|3|Téléphones
blackberry|BlackBerry||tech|3|Téléphones
playstation|PlayStation|Play,PS|tech|1|Console de jeux
sega|Sega||tech|3|Jeux vidéo|t
atari|Atari||tech|3|Jeux vidéo
ubisoft|Ubisoft||tech,fr|2|Jeux vidéo
adidas|Adidas||sport,mode|1|Vêtements de sport
nike|Nike||sport,mode|1|Vêtements de sport
puma|Puma||sport,mode|1|Vêtements de sport
reebok|Reebok||sport|2|Vêtements de sport
newbalance|New Balance||sport|2|Chaussures de sport
underarmour|Under Armour||sport|2|Vêtements de sport
fila|Fila||sport,mode|2|Vêtements de sport|t
fifa|FIFA||sport|2|Football mondial|t
nba|NBA||sport|2|Basket américain
zara|Zara||mode,ens|2|Vêtements|t
uniqlo|Uniqlo||mode,ens|3|Vêtements|t
dior|Dior|Christian Dior|mode,fr|2|Haute couture|t
thenorthface|The North Face|North Face|mode,sport|2|Vêtements de montagne|t
handm|H&M|H et M,HM|mode,ens|1|Vêtements|t
vinted|Vinted||mode|2|Vêtements d'occasion
carrefour|Carrefour||ens,fr|1|Supermarchés
auchan|Auchan||ens,fr|1|Supermarchés
lidl|Lidl||ens|1|Supermarchés|t
aldinord|Aldi|Aldi Nord|ens|2|Supermarchés|t
ikea|Ikea||ens|1|Meubles|t
fnac|Fnac||ens,fr|2|Livres, musique, électronique|t
darty|Darty||ens,fr|2|Électroménager|t
intermarche|Intermarché|Intermarche|ens,fr|2|Supermarchés|t
monoprix|Monoprix||ens,fr|3|Magasins en centre-ville
leroymerlin|Leroy Merlin||ens,fr|2|Bricolage|t
castorama|Castorama|Casto|ens,fr|2|Bricolage
boulanger|Boulanger||ens,fr|2|Électroménager
shell|Shell||ens|1|Stations-service
airfrance|Air France||fr,inter|2|Compagnie aérienne
sncf|SNCF||fr|1|Trains|t
orange|Orange||fr,tech|1|Téléphone et internet
dailymotion|Dailymotion||fr|3|Vidéos en ligne
deezer|Deezer||fr|2|Musique en ligne
airbus|Airbus||fr,inter|2|Avions|t
`;
const dir = process.argv[2];
if (!dir) { console.error('Indiquer le dossier du paquet simple-icons'); process.exit(1) }
const data = require(path.join(dir, 'data/simple-icons.json')), pkg = require(path.join(dir, 'package.json'));
const by = Object.fromEntries(data.map(i => [i.slug, i]));
const out = [];
for (const l of LISTE.trim().split('\n')){
  const [slug, nom, alias, cats, niv, indice, t] = l.split('|');
  const i = by[slug]; if (!i){ console.error('absent :', slug); continue }
  const svg = fs.readFileSync(path.join(dir, 'icons', slug + '.svg'), 'utf8');
  const d = (svg.match(/ d="([^"]+)"/) || [])[1]; if (!d){ console.error('pas de tracé :', slug); continue }
  out.push({id:slug, nom, alias:alias ? alias.split(',') : [], cats:cats.split(','), niv:+niv, indice, texte:t === 't', hex:i.hex, source:i.source, licence:i.license ? i.license.type : '', d});
}
const js = `/* Banque de logos de LOGO MYSTÈRE — fichier généré par famille/outils/generer-logos.js
   Dessins : paquet « simple-icons » ${pkg.version} (https://simpleicons.org), publié sous licence CC0 1.0.
   Les noms et logos restent des marques de leurs titulaires ; ils servent ici uniquement à les faire reconnaître
   dans un jeu familial, sans lien ni partenariat. Voir famille/CONTENUS.md (droits, retrait d'un logo).
   Pour retirer un logo : supprimer sa ligne dans famille/outils/generer-logos.js puis relancer le script
   (ou supprimer directement son entrée ci-dessous).
   Champs : id, nom (réponse), alias (autres réponses acceptées), cats (catégories), niv (1 facile, 2 moyen, 3 difficile),
   indice, texte (le logo contient le nom écrit), hex (couleur officielle), d (tracé SVG 24×24). */
window.LOGOS_SOURCE = ${JSON.stringify({nom:'Simple Icons', version:pkg.version, licence:'CC0 1.0', url:'https://simpleicons.org'})};
window.LOGOS = [
${out.map(o => '  ' + JSON.stringify(o)).join(',\n')}
];
`;
const dest = path.join(__dirname, '..', 'logo-mystere', 'logos.js');
fs.writeFileSync(dest, js);
console.log(out.length + ' logos écrits dans ' + dest);

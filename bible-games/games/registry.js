/* =====================================================================
   BIBLE FAMILY GAMES — catalogue des 8 jeux (cartes de l'accueil et de la TV).
   status : 'ok' = jouable, 'soon' = prévu (phase suivante du plan).
   Textes tamouls : à vérifier par une personne qui maîtrise le tamoul.
   ===================================================================== */
(function(){
const BFG = window.BFG, esc = BFG.esc;
BFG.CATALOG = [
  {id:'bible-quiz', n:1, status:'ok', art:'❓ 📖 🏆', g:'linear-gradient(135deg,#6c3ce0,#3ec5f0)',
   name:{fr:'Bible Quiz : le grand défi', ta:'வேதாகம வினாடி வினா'},
   desc:{fr:'Questions à choix, vrai ou faux, indices, images et questions audio. Bonus de rapidité et question bonus x2.', ta:'பல தேர்வு, சரி/தவறு, குறிப்புகள், படங்கள், ஒலி கேள்விகள்.'},
   players:'1-16', time:'10-25 min', level:{fr:'Facile à difficile', ta:'எளிது முதல் கடினம்'}},
  {id:'bible-emoji', n:2, status:'soon', art:'🌊 🚶 🦁', g:'linear-gradient(135deg,#ff9f1c,#ff5d73)',
   name:{fr:'Bible Emoji', ta:'வேதாகம எமோஜி'},
   desc:{fr:'Retrouvez une histoire biblique à partir d\'émojis.', ta:'எமோஜிகளிலிருந்து வேதாகமக் கதையைக் கண்டுபிடியுங்கள்.'},
   players:'2-16', time:'10-15 min', level:{fr:'Facile', ta:'எளிது'}},
  {id:'qui-suis-je', n:3, status:'soon', art:'🕵️ 👑 🐑', g:'linear-gradient(135deg,#4be0a0,#3ec5f0)',
   name:{fr:'Qui suis-je ?', ta:'நான் யார்?'},
   desc:{fr:'Des indices de plus en plus clairs : trouvez le personnage le plus tôt possible.', ta:'குறிப்புகளை வைத்து வேதாகம நபரைக் கண்டுபிடியுங்கள்.'},
   players:'2-16', time:'10-20 min', level:{fr:'Moyen', ta:'நடுத்தரம்'}},
  {id:'mime-biblique', n:4, status:'soon', art:'🤸 🤫 🎭', g:'linear-gradient(135deg,#c9a7ff,#ff5d73)',
   name:{fr:'Mime biblique', ta:'வேதாகம நடிப்பு'},
   desc:{fr:'Un joueur mime une histoire en secret, les autres devinent sur leur téléphone.', ta:'ஒருவர் பேசாமல் நடிக்கிறார், மற்றவர்கள் கண்டுபிடிக்கிறார்கள்.'},
   players:'3-16', time:'15-30 min', level:{fr:'Facile', ta:'எளிது'}},
  {id:'bible-mystere', n:5, status:'soon', art:'🖼️ 🔍 ✨', g:'linear-gradient(135deg,#1f5fd1,#a63fd8)',
   name:{fr:'Bible Mystère', ta:'வேதாகம மர்மம்'},
   desc:{fr:'Une image se dévoile peu à peu : qui, où, quel événement ?', ta:'படம் மெல்ல மெல்லத் தெரியும்: யார், எங்கே, என்ன?'},
   players:'2-16', time:'10-20 min', level:{fr:'Moyen', ta:'நடுத்தரம்'}},
  {id:'verset-melange', n:6, status:'soon', art:'📜 🔀 🧩', g:'linear-gradient(135deg,#ffc93c,#ff9f1c)',
   name:{fr:'Le verset mélangé', ta:'கலைந்த வசனம்'},
   desc:{fr:'Remettez les mots d\'un verset dans le bon ordre.', ta:'வசனத்தின் சொற்களைச் சரியான வரிசையில் வையுங்கள்.'},
   players:'1-16', time:'10-20 min', level:{fr:'Moyen à difficile', ta:'நடுத்தரம் - கடினம்'}},
  {id:'vrai-faux', n:7, status:'soon', art:'✅ ❌ ⚡', g:'linear-gradient(135deg,#4be0a0,#ff5d73)',
   name:{fr:'Vrai ou Faux biblique', ta:'சரியா தவறா?'},
   desc:{fr:'Des affirmations à juger vite, avec un mode rafale.', ta:'வேகமாகச் சரியா தவறா என்று சொல்லுங்கள்.'},
   players:'1-16', time:'5-15 min', level:{fr:'Facile à difficile', ta:'எளிது - கடினம்'}},
  {id:'escape-game', n:8, status:'soon', art:'🗝️ 🚪 ⏳', g:'linear-gradient(135deg,#2a1468,#ff9f1c)',
   name:{fr:'Escape Game biblique', ta:'வேதாகம தப்பிக்கும் விளையாட்டு'},
   desc:{fr:'Toute la famille coopère pour résoudre des énigmes avant la fin du temps.', ta:'நேரம் முடியும் முன் குடும்பமாகப் புதிர்களைத் தீருங்கள்.'},
   players:'2-12', time:'20-40 min', level:{fr:'Moyen', ta:'நடுத்தரம்'}}
];

// Carte visuelle d'un jeu. lang : 'fr' | 'ta' | 'mix'
BFG.gameCard = (g, {lang = 'mix', tv = false, sel = false} = {}) => {
  const soon = g.status !== 'ok';
  const nm = lang === 'fr' ? esc(g.name.fr) : lang === 'ta' ? esc(g.name.ta) : `${esc(g.name.fr)}<span class="ta">${esc(g.name.ta)}</span>`;
  const ds = lang === 'ta' ? g.desc.ta : g.desc.fr;
  return `<div class="gcard ${soon ? 'soon' : ''} ${sel ? 'sel' : ''}" data-id="${g.id}">
    <div class="art" style="--g:${g.g}"><span class="n">${g.n}</span><span class="st ${soon ? 'soon' : ''}">${soon ? 'Bientôt · விரைவில்' : 'Disponible'}</span>${g.art}</div>
    <div class="body"><h3>${nm}</h3><p>${esc(ds)}</p>
      <div class="meta"><span>👥 ${g.players}</span><span>⏱️ ${g.time}</span><span>⭐ ${esc(lang === 'ta' ? g.level.ta : g.level.fr)}</span></div>
      ${soon ? '' : `<button class="gold small" data-a="play" data-id="${g.id}">▶ ${tv ? 'Choisir' : 'Jouer'}</button>`}
    </div></div>`;
};
})();

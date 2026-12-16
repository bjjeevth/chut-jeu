/* =====================================================================
   BIBLE FAMILY GAMES — catalogue des 8 jeux (cartes de l'accueil et de la TV).
   status : 'ok' = jouable, 'soon' = prévu.  min : joueurs connectés minimum.
   rules : règle en une phrase, affichée à l'écran de réglage (en français).
   L'interface (cartes, menus) est toujours en français ; les champs ta ne sont pas affichés.
   ===================================================================== */
(function(){
const BFG = window.BFG, esc = BFG.esc;
BFG.CATALOG = [
  {id:'bible-quiz', min:1, rules:'Une question sur la télé, chacun répond sur son téléphone avant la fin du chrono. Bonne réponse = points, + bonus de rapidité.', n:1, status:'ok', art:'❓ 📖 🏆', g:'linear-gradient(135deg,#6c3ce0,#3ec5f0)',
   name:{fr:'Bible Quiz : le grand défi', ta:'வேதாகம வினாடி வினா'},
   desc:{fr:'Questions à choix, vrai ou faux, indices, images et questions audio. Bonus de rapidité et question bonus x2.', ta:'பல தேர்வு, சரி/தவறு, குறிப்புகள், படங்கள், ஒலி கேள்விகள்.'},
   players:'1-30', time:'10-25 min', level:{fr:'Facile à difficile', ta:'எளிது முதல் கடினம்'}},
  {id:'bible-emoji', min:1, rules:'Des émojis racontent une histoire, un personnage ou un objet biblique : trouvez lequel. Un indice apparaît à mi-temps (moins de points).', n:2, status:'ok', art:'🌊 🚶 🦁', g:'linear-gradient(135deg,#ff9f1c,#ff5d73)',
   name:{fr:'Bible Emoji', ta:'வேதாகம எமோஜி'},
   desc:{fr:'Retrouvez une histoire biblique à partir d\'émojis.', ta:'எமோஜிகளிலிருந்து வேதாகமக் கதையைக் கண்டுபிடியுங்கள்.'},
   players:'1-30', time:'10-15 min', level:{fr:'Facile', ta:'எளிது'}},
  {id:'qui-suis-je', min:1, rules:'Des indices de plus en plus faciles décrivent un personnage : répondez tôt pour gagner plus de points.', n:3, status:'ok', art:'🕵️ 👑 🐑', g:'linear-gradient(135deg,#4be0a0,#3ec5f0)',
   name:{fr:'Qui suis-je ?', ta:'நான் யார்?'},
   desc:{fr:'Des indices de plus en plus clairs : trouvez le personnage le plus tôt possible.', ta:'குறிப்புகளை வைத்து வேதாகம நபரைக் கண்டுபிடியுங்கள்.'},
   players:'1-30', time:'10-20 min', level:{fr:'Moyen', ta:'நடுத்தரம்'}},
  {id:'mime-biblique', min:2, rules:'Un joueur reçoit une carte secrète sur son téléphone et la mime sans parler. Les autres devinent sur leur téléphone.', n:4, status:'ok', art:'🤸 🤫 🎭', g:'linear-gradient(135deg,#c9a7ff,#ff5d73)',
   name:{fr:'Mime biblique', ta:'வேதாகம நடிப்பு'},
   desc:{fr:'Un joueur mime une histoire en secret, les autres devinent sur leur téléphone.', ta:'ஒருவர் பேசாமல் நடிக்கிறார், மற்றவர்கள் கண்டுபிடிக்கிறார்கள்.'},
   players:'2-30', time:'15-30 min', level:{fr:'Facile', ta:'எளிது'}},
  {id:'bible-mystere', min:1, rules:"Une scène cachée se dévoile peu à peu : reconnaissez l'histoire le plus tôt possible.", n:5, status:'ok', art:'🖼️ 🔍 ✨', g:'linear-gradient(135deg,#1f5fd1,#a63fd8)',
   name:{fr:'Bible Mystère', ta:'வேதாகம மர்மம்'},
   desc:{fr:'Une image se dévoile peu à peu : qui, où, quel événement ?', ta:'படம் மெல்ல மெல்லத் தெரியும்: யார், எங்கே, என்ன?'},
   players:'1-30', time:'10-20 min', level:{fr:'Moyen', ta:'நடுத்தரம்'}},
  {id:'verset-melange', min:1, rules:"Remettez les mots d'un verset (Louis Segond 1910) dans l'ordre, le plus vite possible.", n:6, status:'ok', art:'📜 🔀 🧩', g:'linear-gradient(135deg,#ffc93c,#ff9f1c)',
   name:{fr:'Le verset mélangé', ta:'கலைந்த வசனம்'},
   desc:{fr:'Remettez les mots d\'un verset dans le bon ordre.', ta:'வசனத்தின் சொற்களைச் சரியான வரிசையில் வையுங்கள்.'},
   players:'1-30', time:'10-20 min', level:{fr:'Moyen à difficile', ta:'நடுத்தரம் - கடினம்'}},
  {id:'vrai-faux', min:1, rules:'Une affirmation : vrai ou faux ? Répondez vite. Le mode rafale enchaîne les affirmations sans pause.', n:7, status:'ok', art:'✅ ❌ ⚡', g:'linear-gradient(135deg,#4be0a0,#ff5d73)',
   name:{fr:'Vrai ou Faux biblique', ta:'சரியா தவறா?'},
   desc:{fr:'Des affirmations à juger vite, avec un mode rafale.', ta:'வேகமாகச் சரியா தவறா என்று சொல்லுங்கள்.'},
   players:'1-30', time:'5-15 min', level:{fr:'Facile à difficile', ta:'எளிது - கடினம்'}},
  {id:'escape-game', min:1, rules:"Toute la famille coopère pour ouvrir 6 portes d'énigmes avant la fin du temps. Chacun a un morceau d'indice sur son téléphone.", n:8, status:'ok', art:'🗝️ 🚪 ⏳', g:'linear-gradient(135deg,#2a1468,#ff9f1c)',
   name:{fr:'Escape Game biblique', ta:'வேதாகம தப்பிக்கும் விளையாட்டு'},
   desc:{fr:'Toute la famille coopère pour résoudre des énigmes avant la fin du temps.', ta:'நேரம் முடியும் முன் குடும்பமாகப் புதிர்களைத் தீருங்கள்.'},
   players:'1-30', time:'20-40 min', level:{fr:'Moyen', ta:'நடுத்தரம்'}}
];

// Carte visuelle d'un jeu (toujours en français).
BFG.gameCard = (g, {tv = false, sel = false} = {}) => {
  const soon = g.status !== 'ok';
  return `<div class="gcard ${soon ? 'soon' : ''} ${sel ? 'sel' : ''}" data-id="${g.id}">
    <div class="art" style="--g:${g.g}"><span class="n">${g.n}</span><span class="st ${soon ? 'soon' : ''}">${soon ? 'Bientôt' : 'Disponible'}</span>${g.art}</div>
    <div class="body"><h3>${esc(g.name.fr)}</h3><p>${esc(g.desc.fr)}</p>
      <div class="meta"><span>👥 ${g.players}</span><span>⏱️ ${g.time}</span><span>⭐ ${esc(g.level.fr)}</span></div>
      ${soon ? '' : `<button class="gold small" data-a="play" data-id="${g.id}">▶ ${tv ? 'Choisir' : 'Jouer'}</button>`}
    </div></div>`;
};
})();

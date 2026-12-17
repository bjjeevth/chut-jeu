/* Translittération simple du tamoul en lettres latines (style « prononciation » utilisé dans les jeux).
   Sert d'aide quand une prononciation manque ou n'est pas en tamoul ; le résultat reste « à relire ». */
'use strict';
const V = {'அ':'a','ஆ':'aa','இ':'i','ஈ':'ee','உ':'u','ஊ':'oo','எ':'e','ஏ':'e','ஐ':'ai','ஒ':'o','ஓ':'o','ஔ':'au'};
const S = {'ா':'aa','ி':'i','ீ':'ee','ு':'u','ூ':'oo','ெ':'e','ே':'e','ை':'ai','ொ':'o','ோ':'o','ௌ':'au'};
const C = {'க':'k','ங':'ng','ச':'s','ஞ':'nj','ட':'t','ண':'n','த':'th','ந':'n','ப':'p','ம':'m','ய':'y','ர':'r','ல':'l','வ':'v','ழ':'zh','ள':'l','ற':'r','ன':'n','ஜ':'j','ஷ':'sh','ஸ':'s','ஹ':'h'};
const VIRAMA = '்';
function translit(ta){
  const mots = [];
  for (const mot of (ta || '').split(/(\s+|[,.;:!?«»"'()-]+)/)){
    if (!/[\u0B80-\u0BFF]/.test(mot)){ mots.push(mot); continue }
    /* découpage en syllabes : consonne (+ signe vocalique ou virama) ou voyelle seule */
    const sy = [];
    for (let i = 0; i < mot.length; i++){
      const ch = mot[i];
      if (V[ch]){ sy.push({v:V[ch]}); continue }
      if (C[ch]){
        const n = mot[i + 1];
        if (n === VIRAMA){ sy.push({c:ch, v:''}); i++ }
        else if (S[n]){ sy.push({c:ch, v:S[n]}); i++ }
        else sy.push({c:ch, v:'a'});
        continue;
      }
      if (ch === 'ஃ'){ sy.push({c:'ஃ', v:''}); continue }
    }
    const DUR = {'க':'k', 'ச':'ch', 'ட':'t', 'த':'th', 'ப':'p', 'ற':'tr'};
    const DOUX = {'க':'g', 'ச':'s', 'ட':'d', 'த':'th', 'ப':'p', 'ற':'r'};
    const APRES_NASALE = {'ங':['க', 'g'], 'ஞ':['ச', 'j'], 'ண':['ட', 'd'], 'ந':['த', 'th'], 'ம':['ப', 'b'], 'ன':['ற', 'dr']};
    let out = '';
    sy.forEach((s, k) => {
      if (!s.c){ out += s.v; return }
      const p = sy[k - 1], n = sy[k + 1], mort = s.v === '';
      let r = C[s.c] || '';
      if (s.c === 'ஃ') r = n && n.c === 'ப' ? '' : 'f';
      else if (mort && n && n.c === s.c) r = {'க':'k', 'ச':'', 'ட':'t', 'த':'th', 'ப':'p', 'ற':''}[s.c] ?? r;
      else if (mort && n && s.c === 'ங' && n.c === 'க') r = 'n';
      else if (mort && n && s.c === 'ஞ' && n.c === 'ச') r = 'n';
      else if (mort) r = {'க':'k', 'ச':n ? 's' : 'ch', 'ட':'t', 'த':'th', 'ப':'p', 'ற':'r'}[s.c] ?? r;
      else if (k === 0 || !p) r = {'ச':'s', 'ற':'r', 'க':'k', 'ட':'t', 'ப':'p'}[s.c] ?? r;
      else if (p.c === 'ஃ') r = s.c === 'ப' ? 'f' : r;
      else if (p.v === '' && p.c === s.c) r = DUR[s.c] ?? r;
      else if (p.v === '' && APRES_NASALE[p.c] && APRES_NASALE[p.c][0] === s.c) r = APRES_NASALE[p.c][1];
      else if (p.v === '') r = DUR[s.c] && s.c !== 'ற' ? DUR[s.c] : r;
      else r = DOUX[s.c] ?? r;
      out += r + s.v;
    });
    mots.push(out);
  }
  const t = mots.join('');
  return t ? t[0].toUpperCase() + t.slice(1) : t;
}
/* ressemblance entre deux prononciations (0 à 1), sur les paires de lettres */
function ressemblance(a, b){
  const n = s => (s || '').toLowerCase().normalize('NFD').replace(/[^a-z]/g, '').replace(/(.)\1+/g, '$1').replace(/h/g, '');
  const bi = s => { const r = []; for (let i = 0; i < s.length - 1; i++) r.push(s.slice(i, i + 2)); return r };
  const A = bi(n(a)), B = bi(n(b)); if (!A.length || !B.length) return 0;
  let c = 0; const reste = [...B];
  for (const x of A){ const i = reste.indexOf(x); if (i >= 0){ c++; reste.splice(i, 1) } }
  return 2 * c / (A.length + B.length);
}
module.exports = {translit, ressemblance};
if (require.main === module) for (const a of process.argv.slice(2)) console.log(a, '→', translit(a));

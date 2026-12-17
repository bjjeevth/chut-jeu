const {serve,check,sleep,ctx,done,chromium,NM}=require('./h');
const http=require('http'),aedes=require(NM+'/aedes')(),ws=require(NM+'/websocket-stream');
const F={force:true};
(async()=>{await serve(8703);const mq=http.createServer().listen(8866);ws.createServer({server:mq},aedes.handle);
const Q='?broker='+encodeURIComponent('ws://localhost:8866');const B='http://localhost:8703/petit-bac/';const browser=await chromium.launch();
const c=await ctx(browser,false);const tv=await c.newPage();await tv.goto(B+Q);
await tv.click('#host',F);await tv.waitForFunction(()=>/^[A-Z]{4}$/.test((document.querySelector('.bigcode')||{}).textContent||''),null,{timeout:15000});
const code=(await tv.textContent('.bigcode')).trim();check(true,'Petit Bac : la télé crée une partie via un vrai relais MQTT local (code '+code+')');
check(await tv.locator('.qr svg, svg').count()>0,'Petit Bac : QR code affiché');
const names=['Papa','Léa','Arun'],phones=[],ctxs=[];
for(const n of names){const pc=await ctx(browser,true);ctxs.push(pc);const p=await pc.newPage();await p.goto(B+'?p='+code+'&broker='+encodeURIComponent('ws://localhost:8866'));await p.fill('#n',n);await p.locator('#f button[type=submit], #f button').last().click(F);phones.push(p)}
await sleep(2500);const lt=await tv.innerText('body');check(names.every(n=>lt.includes(n)),'Petit Bac : 3 joueurs (3 navigateurs séparés) visibles sur la télé');
await tv.click('#go',F);
await phones[0].waitForSelector('#fields input',{timeout:20000});await sleep(500);
const letter=(await phones[0].textContent('#ptop .tile')).trim();const N=await phones[0].locator('#fields input').count();
check(/^[A-Z]$/.test(letter)&&N>=3,'Petit Bac : lettre '+letter+' tirée, '+N+' catégories sur chaque téléphone');
const L=letter.toLowerCase();
for(let k=0;k<3;k++){const ins=phones[k].locator('#fields input');for(let i=0;i<N;i++){if(k===2&&i===2)continue;
 const w=i===0&&k<2?L+'mmmm':L+'ab'+'xyz'[k]+'q'+i;await ins.nth(i).fill(w.toUpperCase())}}
await sleep(1200);await phones[0].click('#stop',F);await sleep(600);
const locked=await phones[1].locator('#fields input').first().isDisabled().catch(()=>true);
check(locked,'Petit Bac : STOP d\'un joueur arrête la manche sur les autres téléphones');
// correction : passer chaque catégorie
let guard=0;while(guard++<N+6){await sleep(1800);const b=await tv.innerText('body');if(/Classement|Scores|Manche 1 terminée|points/i.test(b)&&!(await tv.locator('#next').count()))break;
 if(await tv.locator('#next').count()){const txt=b.replace(/\s+/g,' ');if(/classement|score/i.test(txt)&&guard>N)break;await tv.click('#next',F)}}
await sleep(1500);const sc=(await tv.innerText('body')).replace(/\s+/g,' ');console.log('  TV :',sc.slice(0,400));
const exp={Papa:5+10*(N-1),Léa:5+10*(N-1),Arun:10*(N-1)};
const ok=Object.entries(exp).every(([n,v])=>new RegExp(n+'[^0-9]{0,40}'+v+'\\b').test(sc)||new RegExp(v+'[^0-9]{0,20}'+n).test(sc));
check(ok,'Petit Bac : scores corrects (doublon = 5, unique = 10, vide = 0) attendus '+JSON.stringify(exp));
check(!/undefined|NaN/.test(sc),'Petit Bac : aucun « undefined/NaN » sur la télé');
await tv.reload();await sleep(1500);check(await tv.locator('#resume').count()>0||/Manche/.test(await tv.innerText('body')),'Petit Bac : « Reprendre la partie » après rechargement de la télé');
const errs=c.errors.concat(...ctxs.map(x=>x.errors));check(errs.length===0,'Petit Bac : aucune erreur JavaScript ('+errs.slice(0,3).join(' | ')+')');
mq.close();await done(browser)})().catch(e=>{console.error(e);process.exit(2)});

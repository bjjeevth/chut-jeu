const {serve,check,sleep,ctx,done,chromium}=require('./h');
const F={force:true};
(async()=>{await serve(8702);const B='http://localhost:8702/kallan/';const browser=await chromium.launch();
const c=await ctx(browser,false);const tv=await c.newPage();await tv.goto(B+'?local&fast');
await tv.click('#tv',F);await tv.waitForSelector('.code');await sleep(500);const code=(await tv.textContent('.code')).trim();
check(/^[A-Z]{4}$/.test(code),'Kallan ! : la télé crée une partie (code '+code+')');
check(await tv.locator('.qr svg').count()===1,'Kallan ! : QR code affiché');
const phones=[];const names=['Papa','Léa','Arun','Priya'];
for(const n of names){const p=await c.newPage();await p.setViewportSize({width:412,height:915});await p.goto(B+'?p='+code+'&local&fast');
 await p.locator('[data-av]').nth(phones.length).click(F);await p.fill('#n',n);await p.click('#go',F);phones.push(p);await sleep(400)}
await sleep(1500);
const tvTxt=await tv.innerText('body');check(names.every(n=>tvTxt.includes(n)),'Kallan ! : 4 joueurs visibles sur la télé');
const st=phones[0].locator('[data-a=start]');const startBtn=(await st.count())?st:tv.locator('[data-a=start]');
check(await startBtn.isEnabled(),'Kallan ! : bouton Lancer actif avec 4 joueurs');await startBtn.first().click(F);await sleep(1500);
// cartes secrètes
const words=[];for(const p of phones){const fc=p.locator('#fc');if(await fc.count()){await fc.click(F);await sleep(300)}words.push((await p.locator('#fc').textContent().catch(()=>'' )).replace(/\s+/g,' ').replace(/.*Touche pour voir ton mot\S*\s*\S*\s*\S*/,'').trim().slice(0,50))}
console.log('  mots :',words);
check(words.every(w=>w.length>0),'Kallan ! : chaque téléphone reçoit sa carte secrète');
check(new Set(words).size>=2,'Kallan ! : au moins un joueur a une carte différente (imposteur/blanc)');
const tvAfter=await tv.innerText('body');console.log('  TV pendant la distribution :',tvAfter.replace(/\s+/g,' ').slice(0,160));
// boucle d'actions jusqu'à une élimination
let elim=false,phasesSeen=new Set();const t0=Date.now();
while(Date.now()-t0<90000&&!elim){
 for(const p of phones){
  for(const s of ['[data-a=seen]:not([disabled])','[data-a=done]','[data-g]']){const l=p.locator(s).first();if(await l.count()){await l.click(F).catch(()=>{});await sleep(150)}}
  const sel=p.locator('[data-sel]');if(await sel.count()){const k=await sel.count();await sel.nth(Math.floor(Math.random()*k)).click(F).catch(()=>{});await sleep(100);await p.locator('[data-a=vote]').click(F).catch(()=>{})}
  const fc=p.locator('#fc');if(await fc.count()&&await p.locator('[data-a=seen][disabled]').count()){await fc.click(F).catch(()=>{})}
 }
 const tb=await tv.innerText('body');for(const k of ['Indice','Débat','Vote','élimin','Éliminé','gagn'])if(tb.includes(k))phasesSeen.add(k);
 if(/élimin|Éliminé|gagn|Victoire/i.test(tb))elim=true;await sleep(700)}
console.log('  phases vues sur la télé :',[...phasesSeen]);
check(elim,'Kallan ! : partie menée jusqu\'au vote et à une élimination');
check(!/undefined|NaN/.test(await tv.innerText('body')),'Kallan ! : aucun « undefined/NaN » sur la télé');
await tv.reload();await sleep(2500);console.log('  TV après rechargement :',tv.url(),(await tv.innerText('body')).replace(/\s+/g,' ').slice(0,200));const rb=await tv.innerText('body');const resumed=/Tour 1/.test(rb)&&/Priya|Léa|Arun|Papa/.test(rb);
check(!!resumed,'Kallan ! : télé rechargée → la partie en cours est reprise automatiquement');
check(c.errors.length===0,'Kallan ! : aucune erreur JavaScript ('+c.errors.slice(0,3).join(' | ')+')');
await done(browser)})().catch(e=>{console.error(e);process.exit(2)});

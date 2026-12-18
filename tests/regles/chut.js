const {serve,check,sleep,ctx,done,chromium}=require('./h');
(async()=>{await serve(8701);const B='http://localhost:8701/';const browser=await chromium.launch();
const c=await ctx(browser,false);const tv=await c.newPage();await tv.goto(B+'?local');
await tv.click('#tv',{force:true});await tv.waitForSelector('.code');const code=(await tv.textContent('.code')).trim();
check(/^[A-Z]{4}$/.test(code),'Chut ! : la télé crée une partie (code '+code+')');
const qr=await tv.locator('.qr svg').count();check(qr===1,'Chut ! : QR code affiché');
const phones=[];for(const n of ['Papa','Léa','Arun']){const p=await c.newPage();await p.setViewportSize({width:412,height:915});await p.goto(B+'?p='+code+'&local');await p.fill('#n',n);await p.click('button[type=submit]',{force:true});phones.push(p)}
await tv.waitForFunction(()=>document.querySelectorAll('.pchip').length===3,null,{timeout:10000}).catch(()=>{});
check(await tv.locator('.pchip').count()===3,'Chut ! : 3 téléphones connectés visibles sur la télé');
check(!(await phones[1].locator('#start').count()),'Chut ! : pas de bouton « Lancer » sur un téléphone non désigné (seul l\'organisateur lance)');
await tv.selectOption('#anim',await tv.evaluate(()=>window.__game.state().players.find(p=>p.name==='Papa').id));
await phones[0].waitForSelector('#start',{timeout:8000});check(true,'Chut ! : la télé désigne Papa co-animateur 👑, il reçoit le bouton « Lancer »');
await phones[0].click('#start',{force:true});
for(const p of phones){await p.waitForSelector('#ready',{timeout:10000});await p.click('#ready',{force:true})}
await sleep(4500);
const hands=[];for(const p of phones)hands.push(await p.$$eval('.hand .card',e=>e.map(x=>+x.textContent)));
check(hands.every(h=>h.length===1),'Chut ! : niveau 1, une carte par joueur '+JSON.stringify(hands));
const order=hands.map((h,i)=>[h[0],i]).sort((a,b)=>a[0]-b[0]);
for(const [n,i] of order){await phones[i].waitForSelector('#play:not([disabled])',{timeout:8000});await phones[i].click('#play',{force:true});await sleep(600)}
await sleep(1500);
const ph=await phones[0].textContent('.zone');check(/Niveau réussi/.test(ph),'Chut ! : niveau 1 réussi en posant les cartes dans l\'ordre');
// erreur volontaire au niveau 2
await phones[0].click('#next',{force:true}).catch(()=>{});
for(const p of phones){await p.waitForSelector('#ready',{timeout:10000});await p.click('#ready',{force:true})}
await sleep(4500);
const h2=[];for(const p of phones)h2.push(await p.$$eval('.hand .card',e=>e.map(x=>+x.textContent)));
check(h2.every(h=>h.length===2),'Chut ! : niveau 2, deux cartes par joueur');
let maxI=h2.map((h,i)=>[h[0],i]).sort((a,b)=>b[0]-a[0])[0][1];await phones[maxI].click('#play',{force:true});await sleep(1500);
const lives=await phones[0].locator('header .right').innerHTML();
const z=await phones[(maxI+1)%3].innerText('.zone');check(/Oups|vie|Prêt|prêt/.test(z),'Chut ! : carte posée trop tôt → vie perdue, manche relancée (« '+z.replace(/\s+/g,' ').slice(0,60)+' »)');
const tvTxt=await tv.innerText('body');check(!/undefined|NaN/.test(tvTxt),'Chut ! : aucun « undefined/NaN » à l\'écran de la télé');
// reprise après rechargement de la TV
await tv.reload();await sleep(800);const res=await tv.locator('#resume').count();check(res===1,'Chut ! : « Reprendre la partie » proposé après rechargement de la télé');
if(res){await tv.click('#resume',{force:true});await sleep(2500);check(!(await tv.locator('#tv').count()),'Chut ! : partie reprise sur la télé')}
check(c.errors.length===0,'Chut ! : aucune erreur JavaScript ('+c.errors.slice(0,3).join(' | ')+')');
await done(browser)})().catch(e=>{console.error(e);process.exit(2)});

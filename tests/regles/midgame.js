// Audit : partie en cours, un téléphone recharge sa page (même onglet), puis un téléphone ferme sa page.
const {serve,check,sleep,ctx,done,chromium}=require('./h');
const F={force:true}, names=['Papa','Lea','Arun','Priya'];
const G=require('./games.js');
(async()=>{await serve(8712);const B='http://localhost:8712';const browser=await chromium.launch();
for(const [g,d] of Object.entries(G).filter(([g])=>!process.argv[2]||process.argv.includes(g))){
 if(!d.start) continue;
 const c=await ctx(browser,false);const tv=await c.newPage();await tv.goto(B+d.url);const code=await d.tv(tv);
 const phones=[];for(let i=0;i<4;i++){const p=await c.newPage();await p.setViewportSize({width:412,height:915});await p.goto(B+d.ph(code));await sleep(250);await d.join(p,names[i],i);phones.push(p);await sleep(300)}
 await sleep(1500);await d.start(tv,phones);await sleep(3000);
 const before=(await phones[1].innerText('body')).replace(/\s+/g,' ');
 await phones[1].reload();await sleep(4000);
 const after=(await phones[1].innerText('body')).replace(/\s+/g,' ');
 const tvt=await tv.innerText('body');
 console.log(`  ${g} avant : ${before.slice(0,110)}\n  ${g} après : ${after.slice(0,110)}`);
 check(!/Rejoindre|Ton prénom|Choisis ton/i.test(after) && (tvt.match(/Lea/g)||[]).length>=1,`${g} : rechargement en pleine partie → le joueur retrouve sa partie sans ressaisie`);
 // fermeture d'un téléphone
 await phones[2].close();await sleep(2500);
 const tv2=(await tv.innerText('body')).replace(/\s+/g,' ');
 const html=await tv.content();
 console.log(`  ${g} TV après fermeture d'Arun : Arun ${tv2.includes('Arun')?'toujours affiché':'disparu'} ; marqueur hors-ligne : ${/class="[^"]*\boff\b/.test(html)}; message : ${/(connexion|déconnect)/i.test(tv2)}`);
 check(tv2.includes('Arun'),`${g} : un joueur qui ferme sa page reste visible sur la TV`);
 await c.close();
}
await done(browser)})().catch(e=>{console.error(e);process.exit(2)});

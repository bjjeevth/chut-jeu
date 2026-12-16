// Kirukkal ! : dessinateur absent (onglet fermé) — tour passé après 30 s, pas avant (simulation).
const {serve,check,sleep,ctx,done,chromium}=require('./h');const G=require('./games.js');
const txt=async p=>(await p.innerText('body')).replace(/\s+/g,' ');
(async()=>{await serve(8718);const B='http://localhost:8718';const browser=await chromium.launch();const d={...G.kirukkal,url:'/kirukkal/?local',ph:c=>'/kirukkal/?c='+c+'&local'};
 const c=await ctx(browser,false);const tv=await c.newPage();await tv.goto(B+d.url);const code=await d.tv(tv);
 const ph=[];for(let i=0;i<3;i++){const p=await c.newPage();await p.goto(B+d.ph(code));await sleep(250);await d.join(p,['Papa','Lea','Arun'][i],i);ph.push(p);await sleep(300)}
 await sleep(1500);await d.start(tv,ph);await sleep(2000);
 let dr=null;for(const p of ph)if(await p.locator('.chs, [data-a=choose]').count()){dr=p;break}
 check(!!dr,'kirukkal : dessinateur trouvé');
 await tv.locator('[data-a=pause]').count();
 await dr.close();let seen=false,t0=Date.now(),at=0;
 for(let k=0;k<90&&!seen;k++){await sleep(500);seen=/tour passé, sans points/.test(await txt(tv));if(seen)at=(Date.now()-t0)/1000}
 check(seen&&at>=25,'kirukkal : dessinateur absent → tour passé après ~30 s (vu à '+at.toFixed(1)+' s)');
 check(c.errors.length===0,'kirukkal : aucune erreur JavaScript ('+c.errors.slice(0,3).join(' | ')+')');await done(browser)})();

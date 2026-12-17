// Délai de grâce de 2 minutes (Chut ! et Kallan !) — simulation.
const {serve,check,sleep,ctx,done,chromium}=require('./h');const G=require('./games.js');const F={force:true};
const txt=async p=>(await p.innerText('body')).replace(/\s+/g,' ');
(async()=>{await serve(8715);const B='http://localhost:8715';const browser=await chromium.launch();
 const runs=[];
 for(const g of ['chut','kallan'])runs.push((async()=>{const d=G[g];const c=await ctx(browser,false);const tv=await c.newPage();await tv.goto(B+d.url);const code=await d.tv(tv);
  const ph=[];for(let i=0;i<4;i++){const p=await c.newPage();await p.goto(B+d.ph(code));await sleep(250);await d.join(p,['Papa','Lea','Arun','Priya'][i],i);ph.push(p);await sleep(300)}
  await sleep(1500);await d.start(tv,ph);await sleep(3000);
  await ph[3].close();await sleep(6000);
  await tv.locator('.pr-open').first().click(F);await sleep(300);
  check(await tv.locator('[data-pr-kick]').count()===0,g+' : avant 2 minutes, un absent ne peut pas être retiré');
  await tv.locator('[data-pr-close]').click(F);
  let seen=false;await sleep(106000);for(let k=0;k<40&&!seen;k++){await sleep(500);seen=/Priya est absent depuis 2 minutes/.test(await txt(tv))}
  check(seen,g+' : après 2 minutes, annonce « Priya est absent depuis 2 minutes »');
  await tv.locator('.pr-open').first().click(F);await sleep(300);
  check(await tv.locator('[data-pr-kick]').count()===1,g+' : après 2 minutes, « Retirer » est proposé pour l\'absent');
  await tv.locator('[data-pr-kick]').click(F);await sleep(100);await tv.locator('[data-pr-kick]').click(F);await sleep(800);
  const t=await txt(tv);
  check(g==='chut'?/Priya a été retiré de la partie : ses cartes sont défaussées/.test(t):/Priya a été retiré de la partie\. C'était/.test(t),g+' : retrait annoncé ('+(g==='chut'?'cartes défaussées':'rôle révélé')+')');
  check(c.errors.length===0,g+' : aucune erreur JavaScript ('+c.errors.slice(0,3).join(' | ')+')');await c.close()})());
 await Promise.all(runs);await done(browser);
})();

// Lots 3-5 : absences, arrivées tardives, langue (simulation : onglets ?local, aucun appareil réel).
const {serve,check,sleep,ctx,done,chromium}=require('./h');
const G=require('./games.js');const F={force:true};
const txt=async p=>(await p.innerText('body')).replace(/\s+/g,' ');
const TA=/[஀-௿]/;
const only=process.argv.slice(2);const want=g=>!only.length||only.includes(g);
async function setup(browser,B,g,n,names,before){
 const d=G[g];const c=await ctx(browser,false);const tv=await c.newPage();await tv.goto(B+d.url);const code=await d.tv(tv);
 if(before)await before(tv);
 const ph=[];for(let i=0;i<n;i++){const p=await c.newPage();await p.setViewportSize({width:412,height:915});await p.goto(B+d.ph(code)+(before?'&fr':''));await sleep(250);await d.join(p,names[i],i);ph.push(p);await sleep(300)}
 await sleep(1500);return {c,tv,code,ph,d};
}
async function newPhone(c,B,d,code,name,i){const p=await c.newPage();await p.setViewportSize({width:412,height:915});await p.goto(B+d.ph(code));await sleep(250);await d.join(p,name,i);await sleep(2500);return p}
const quit=async p=>{await p.locator('[data-pr-quit]').click(F);await sleep(200);await p.locator('.pr-confirm [data-yes]').click(F);await sleep(1500)};
const names=['Papa','Lea','Arun','Priya','Tom','Mia'];
(async()=>{await serve(8714);const B='http://localhost:8714';const browser=await chromium.launch();
 /* ---------- Chut ! ---------- */
 if(want('chut')){const {c,tv,code,ph,d}=await setup(browser,B,'chut',3,names);
  await d.start(tv,ph);await sleep(2500);
  const late=await newPhone(c,B,d,code,'Mia',5);
  const lives0=await tv.evaluate(()=>window.__chutHost().lives);
  check(/Partie en cours/.test(await txt(late))&&/prochaine partie/.test(await txt(late)),'chut : retardataire — écran « Partie en cours… », entrée à la prochaine partie');
  check(/Mia attend la prochaine partie/.test(await txt(tv)),'chut : la télé annonce « Mia attend la prochaine partie »');
  await quit(ph[2]);let t=await txt(tv);
  check(/Arun a quitté la partie/.test(t),'chut : départ en partie annoncé');
  await tv.locator('.pr-open').first().click(F);await sleep(400);
  check(await tv.locator('[data-pr-kick]').count()===1,'chut : en partie, « Retirer » proposé seulement pour le joueur parti ('+await tv.locator('[data-pr-kick]').count()+')');
  const h=await tv.evaluate(()=>{const S=window.__chutHost();return {n:S.players.find(p=>p.name==='Arun').hand.length,lives:S.lives}});
  check(h.n===0&&h.lives===lives0,'chut : cartes du joueur parti défaussées, sans perte de vie ('+h.n+' carte, vies '+lives0+' → '+h.lives+')');
  await tv.locator('[data-pr-kick]').click(F);await sleep(100);await tv.locator('[data-pr-kick]').click(F);await sleep(600);
  check(/Arun a été retiré/.test(await txt(tv))&&!(await tv.evaluate(()=>window.__chutHost().players.some(p=>p.name==='Arun'))),'chut : « Retirer » enlève le joueur parti de la partie');
  await tv.locator('[data-pr-close]').click(F);
  // Fin de partie -> le retardataire entre seul dans le salon
  await tv.locator('.pr-open').first().click(F);await sleep(300);await tv.locator('[data-pr-act]').click(F);await sleep(150);await tv.locator('[data-pr-act]').click(F);await sleep(10000);
  check(/Mia/.test(await txt(tv))&&!/Partie en cours/.test(await txt(late)),'chut : à la fin de la partie, le retardataire entre automatiquement dans le salon');
  check(c.errors.length===0,'chut : aucune erreur JavaScript ('+c.errors.slice(0,3).join(' | ')+')');await c.close()}
 /* ---------- Kallan ! ---------- */
 if(want('kallan')){const {c,tv,code,ph,d}=await setup(browser,B,'kallan',5,names);
  await d.start(tv,ph);await sleep(3000);
  const late=await newPhone(c,B,d,code,'Mia',5);
  check(/Partie en cours/.test(await txt(late)),'kallan : retardataire — écran « Partie en cours… »');
  check(/attend la prochaine partie/.test(await txt(tv)),'kallan : la télé annonce le retardataire');
  const before=await tv.evaluate(()=>window.__kallanHost().players.find(p=>p.name==='Tom').role);
  await quit(ph[4]);const t=await txt(tv);
  check(/Tom a quitté la partie\. C'était/.test(t),'kallan : départ en partie = éliminé, rôle révélé (« Tom a quitté la partie. C\'était : … »)');
  const st=await tv.evaluate(()=>{const S=window.__kallanHost();const p=S.players.find(p=>p.name==='Tom');return {alive:p.alive,phase:S.phase}});
  check(st.alive===false,'kallan : le joueur parti n\'est plus en jeu (rôle : '+before+', phase : '+st.phase+')');
  check(c.errors.length===0,'kallan : aucune erreur JavaScript ('+c.errors.slice(0,3).join(' | ')+')');await c.close()}
 /* ---------- Petit Bac / Kirukkal : arrivée avec accord ---------- */
 for(const g of ['petitbac','kirukkal']){if(!want(g))continue;
  const {c,tv,code,ph,d}=await setup(browser,B,g,3,names);
  await d.start(tv,ph);await sleep(3000);
  const a=await newPhone(c,B,d,code,'Mia',4);
  check(/Demande envoyée/.test(await txt(a)),g+' : nouveau joueur en cours de partie — « Demande envoyée… » sur son téléphone');
  check(/Mia veut rejoindre la partie en cours/.test(await txt(tv)),g+' : la télé demande « Mia veut rejoindre la partie en cours » (Accepter / Plus tard)');
  await tv.locator('.pr-req [data-yes]').click(F);await sleep(2500);
  check(!/Demande envoyée/.test(await txt(a))&&await tv.evaluate(()=>!!document.body.innerText.match(/Mia/)),g+' : après « Accepter », Mia est dans la partie');
  const b=await newPhone(c,B,d,code,'Tom',5);
  await tv.locator('.pr-req [data-no]').click(F);await sleep(1500);
  check(/Partie en cours/.test(await txt(b))&&/prochaine partie/.test(await txt(b)),g+' : après « Plus tard », le téléphone attend la prochaine partie');
  await b.reload();await sleep(3000);
  check(!/veut rejoindre/.test(await txt(tv)),g+' : un joueur reporté ne redemande pas à chaque reconnexion');
  check(c.errors.length===0,g+' : aucune erreur JavaScript ('+c.errors.slice(0,3).join(' | ')+')');await c.close()}
 /* ---------- Kirukkal : dessinateur qui part ---------- */
 if(want('kirukkal')){const {c,tv,ph,d}=await setup(browser,B,'kirukkal',3,names);
  await d.start(tv,ph);await sleep(2500);
  let drawer=null;for(const p of ph){if(await p.locator('.chs, [data-a=choose]').count()){drawer=p;break}}
  check(!!drawer,'kirukkal : un dessinateur a reçu ses mots');
  if(drawer){await quit(drawer);await sleep(800);check(/tour passé, sans points/.test(await txt(tv)),'kirukkal : dessinateur parti = tour passé, sans points')}
  check(c.errors.length===0,'kirukkal (départ dessinateur) : aucune erreur JavaScript ('+c.errors.slice(0,3).join(' | ')+')');await c.close()}
 /* ---------- Lot 5 : langue ---------- */
 const setFr=async tv=>{if(!(await tv.locator('[data-a=set][data-k=lang][data-v=fr]').count())){const cfg=tv.locator('[data-a=cfg]');if(await cfg.count())await cfg.first().click(F);await sleep(400)}
  await tv.locator('[data-a=set][data-k=lang][data-v=fr]').first().click(F);await sleep(600);const close=tv.locator('[data-a=cfg]');if(await tv.locator('.sets').count()&&await close.count())await close.first().click(F);await sleep(300)};
 for(const g of ['kallan','kirukkal']){if(!want(g))continue;
  // Bilingue : boutons en français uniquement
  {const {c,tv,ph}=await setup(browser,B,g,2,names);
   const bt=async p=>p.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&/[஀-௿]/.test(b.innerText)&&!b.closest('.langs')).map(b=>b.innerText.trim().slice(0,30)));
   const a=await bt(tv),b=await bt(ph[0]);
   check(!a.length,g+' : bilingue — aucun bouton en tamoul sur la télé ('+a.slice(0,4).join(' | ')+')');
   check(!b.length,g+' : bilingue — aucun bouton en tamoul sur le téléphone ('+b.slice(0,4).join(' | ')+')');
   check(TA.test(await txt(tv)),g+' : bilingue — le contenu tamoul reste affiché sur la télé');
   await c.close()}
  // Français uniquement
  {const {c,tv,ph,d}=await setup(browser,B,g,3,names,setFr);
   const m=async p=>((await p.innerText('body')).match(/[^\s]*[஀-௿][^\s]*/g)||[]).slice(0,5).join(' ');
   let x=await m(tv);check(!x,g+' : « Français uniquement » — aucun tamoul sur la télé au salon ('+x+')');
   x=await m(ph[0]);check(!x,g+' : « Français uniquement » — aucun tamoul sur le téléphone au salon ('+x+')');
   await d.start(tv,ph);await sleep(3500);
   x=await m(tv);check(!x,g+' : « Français uniquement » — aucun tamoul sur la télé en partie ('+x+')');
   let all='';for(const p of ph)all+=await m(p);check(!all,g+' : « Français uniquement » — aucun tamoul sur les téléphones en partie ('+all+')');
   check(c.errors.length===0,g+' (langue) : aucune erreur JavaScript ('+c.errors.slice(0,3).join(' | ')+')');await c.close()}
 }
 await done(browser);
})();

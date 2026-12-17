// Test présence : annonces, Quitter (salon + partie), déconnexion conservée en salon, panneau organisateur.
const {serve,check,sleep,ctx,done,chromium}=require('./h');
const F={force:true}, names=['Papa','Lea','Arun','Priya','Tom'];
const G=require('./games.js');
const txt=async p=>(await p.innerText('body')).replace(/\s+/g,' ');
(async()=>{await serve(8713);const B='http://localhost:8713';const browser=await chromium.launch();
for(const [g,d] of Object.entries(G).filter(([g])=>!process.argv[2]||process.argv.includes(g))){
 const c=await ctx(browser,false);const tv=await c.newPage();await tv.goto(B+d.url);const code=await d.tv(tv);
 const phones=[];for(let i=0;i<5;i++){const p=await c.newPage();await p.setViewportSize({width:412,height:915});await p.goto(B+d.ph(code));await sleep(250);await d.join(p,names[i],i);phones.push(p);await sleep(300)}
 await sleep(1200);
 check(/Tom<\/b> a rejoint la partie|Tom a rejoint la partie/.test(await txt(tv)),g+' : annonce « Tom a rejoint la partie ! » sur la télé');
 // Quitter dans le salon
 await phones[4].locator('[data-pr-quit]').click(F);await sleep(200);await phones[4].locator('.pr-confirm [data-yes]').click(F);await sleep(1500);
 let t=await txt(tv);
 check(/Tom a quitté la partie/.test(t),g+' : annonce « Tom a quitté la partie » sur la télé');
 check(/Tu as quitté la partie/.test(await txt(phones[4])),g+' : le téléphone affiche « Tu as quitté la partie »');
 const othersInformed=/Tom a quitté/.test(await txt(phones[0]));check(othersInformed,g+' : les autres téléphones sont prévenus du départ');
 await phones[4].reload();await sleep(2000);check(/Tu as quitté la partie/.test(await txt(phones[4])),g+' : après rechargement, le joueur parti ne revient pas tout seul');
 await phones[4].locator('[data-rejoin]').click(F);await sleep(2500);
 check(/Tom/.test(await txt(tv))&&!/Tu as quitté/.test(await txt(phones[4])),g+' : « Revenir dans la partie » le remet dans le salon');
 // Déconnexion dans le salon : le joueur reste affiché
 await phones[3].close();await sleep(5500);t=await txt(tv);
 check(/Priya/.test(t),g+' : salon — un téléphone fermé reste affiché (grisé) au lieu de disparaître');
 check(/Priya a perdu la connexion/.test(t),g+' : annonce « Priya a perdu la connexion. En attente de reconnexion… »');
 // Panneau organisateur
 await tv.locator('.pr-open').first().click(F);await sleep(500);t=await txt(tv);
 check(/Connectés \(4\)/.test(t)&&/Déconnectés \(1\)/.test(t),g+' : panneau organisateur — 4 connectés, 1 déconnecté ('+(t.match(/Connectés \(\d+\)|Déconnectés \(\d+\)|Ont quitté la partie \(\d+\)/g)||[]).join(', ')+')');
 await tv.locator('[data-pr-nudge]').first().click(F);await sleep(800);
 check(/organisateur t.attend/.test(await txt(phones[0]))||/organisateur t.attend/.test(await txt(phones[1]))||/organisateur t.attend/.test(await txt(phones[2]))||/organisateur t.attend/.test(await txt(phones[4])),g+' : « Relancer » fait vibrer le téléphone du joueur');
 await tv.locator('[data-pr-close]').click(F);await sleep(300);
 // Démarrage
 if(d.start){await d.start(tv,[phones[0],phones[1],phones[2],phones[4]]);await sleep(3500);
  // Quitter en pleine partie
  await phones[1].locator('[data-pr-quit]').click(F);await sleep(200);await phones[1].locator('.pr-confirm [data-yes]').click(F);await sleep(1500);
  t=await txt(tv);check(/Lea a quitté la partie/.test(t),g+' : en partie — annonce du départ volontaire');
  await tv.locator('.pr-open').first().click(F);await sleep(500);t=await txt(tv);
  check(/Ont quitté la partie \(1\)/.test(t),g+' : panneau — Léa listée dans « Ont quitté la partie » ('+(t.match(/Connectés \(\d+\)|Déconnectés \(\d+\)|Ont quitté la partie \(\d+\)/g)||[]).join(', ')+')');
  await tv.locator('[data-pr-close]').click(F);
 }
 check(c.errors.length===0,g+' : aucune erreur JavaScript ('+c.errors.slice(0,3).join(' | ')+')');
 await c.close();
}
await done(browser)})().catch(e=>{console.error(e);process.exit(2)});

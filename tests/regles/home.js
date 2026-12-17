// Boutons « 🏠 HOME » et « ⏹ Terminer la partie » (simulation, onglets ?local).
const {serve,check,sleep,ctx,done,chromium}=require('./h');const G=require('./games.js');const F={force:true};
const txt=async p=>(await p.innerText('body')).replace(/\s+/g,' ');
(async()=>{await serve(8716);const B='http://localhost:8716';const browser=await chromium.launch();
 for(const g of ['chut','kallan','petitbac','kirukkal']){const d=G[g];const c=await ctx(browser,false);const tv=await c.newPage();await tv.goto(B+d.url);const code=await d.tv(tv);
  const ph=[];for(let i=0;i<3;i++){const p=await c.newPage();await p.setViewportSize({width:412,height:915});await p.goto(B+d.ph(code));await sleep(250);await d.join(p,['Papa','Lea','Arun'][i],i);ph.push(p);await sleep(300)}
  await sleep(1500);
  check(await tv.locator('.pr-dock [data-pr-dhome]').isVisible()&&await tv.locator('.pr-dock [data-pr-dend]').isVisible(),g+' : télé — boutons « 🏠 HOME » et « ⏹ Terminer la partie » visibles');
  check(await ph[0].locator('[data-pr-home]').count()>0,g+' : téléphone — bouton « 🏠 HOME » présent');
  // HOME sur un téléphone : confirmation puis accueil
  await ph[2].locator('[data-pr-home]').first().click(F);await sleep(300);
  check(/Voulez-vous vraiment quitter la partie et revenir à l.accueil/.test(await txt(ph[2])),g+' : téléphone — HOME demande confirmation');
  await ph[2].locator('.pr-confirm [data-yes]').click(F);await sleep(1800);
  check(/\/jeux\/$/.test(new URL(ph[2].url()).pathname),g+' : téléphone — HOME ouvre la page d\'accueil des jeux ('+new URL(ph[2].url()).pathname+')');
  check(/Arun a quitté la partie/.test(await txt(tv)),g+' : télé — le départ par HOME est annoncé');
  if(d.start){await d.start(tv,ph);await sleep(3000)}
  // Terminer la partie : confirmation puis fermeture pour tous
  await tv.locator('[data-pr-dend]').click(F);await sleep(300);
  check(/Terminer la partie et fermer le salon/.test(await txt(tv)),g+' : télé — « Terminer la partie » demande confirmation');
  await tv.locator('.pr-confirm [data-yes]').click(F);await sleep(2500);
  check(/Partie terminée/.test(await txt(tv))&&!(await tv.locator('.pr-dock').isVisible()),g+' : télé — écran « Partie terminée »');
  check(/Le salon a été fermé par l.organisateur/.test(await txt(ph[0]))&&/Le salon a été fermé par l.organisateur/.test(await txt(ph[1])),g+' : téléphones — « Le salon a été fermé par l\'organisateur »');
  await ph[0].reload();await sleep(4000);
  check(!/Papa/.test(await txt(tv))||/Partie terminée/.test(await txt(tv)),g+' : la télé reste fermée après un rechargement de téléphone');
  const p4=await c.newPage();await p4.goto(B+d.ph(code));await sleep(250);await d.join(p4,'Mia',4);await sleep(3000);
  check(/fermé par l.organisateur/.test(await txt(p4))||/Aucune partie/.test(await txt(p4)),g+' : un nouveau téléphone ne peut plus entrer dans le salon fermé');
  await tv.locator('[data-pr-ehome]').click(F);await sleep(1200);
  check(/\/jeux\/$/.test(new URL(tv.url()).pathname),g+' : télé — « Revenir à l\'accueil » ouvre la page des jeux');
  check(c.errors.length===0,g+' : aucune erreur JavaScript ('+c.errors.slice(0,3).join(' | ')+')');await c.close()}
 await done(browser);
})();

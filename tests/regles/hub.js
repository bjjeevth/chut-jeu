const {serve,check,sleep,ctx,done,chromium,devices,SHOTS}=require('./h');
(async()=>{await serve(+process.env.PORT||8705);const B='http://localhost:'+(+process.env.PORT||8705)+'/jeux/';const browser=await chromium.launch();const tag=process.env.TAG||'';
for(const [nm,opt] of [['tv',{viewport:{width:1920,height:1080},deviceScaleFactor:1}],['tel-paysage',{viewport:{width:844,height:390},deviceScaleFactor:2,isMobile:true,hasTouch:true}],['tel-portrait',{...devices['iPhone 13']}],['tv-portrait',{viewport:{width:1080,height:1920},deviceScaleFactor:.5}]]){
 const c=await browser.newContext(opt);await require('../lib/acces').session(c);await c.route(/fonts\./,r=>r.abort());const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(B);await sleep(1600);await p.screenshot({path:`${SHOTS}/accueil-${nm}${tag}.png`,fullPage:nm.includes('portrait')&&nm.startsWith('tel')});
 const ov=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);check(ov<=0,`Accueil ${nm} : pas de débordement horizontal`);
 check(errs.length===0,`Accueil ${nm} : aucune erreur JS`);
 const soon=await p.locator('.card.soon').count();console.log('  cartes « Bientôt » :',soon,await p.$$eval('.card.soon',e=>e.map(x=>x.dataset.id)));
 await c.close()}
// navigation : chaque carte active ouvre bien le jeu
const c=await browser.newContext({viewport:{width:1600,height:900}});await require('../lib/acces').session(c);await c.route(/fonts\.|jsdelivr/,r=>r.abort());const p=await c.newPage();
await p.goto(B);await sleep(800);
const ids=await p.$$eval('.card:not(.soon)',e=>e.map(x=>x.dataset.id));
for(const id of ids){await p.goto(B);await sleep(500);await p.click(`.card[data-id="${id}"]`);await p.waitForURL(u=>!u.pathname.endsWith('/jeux/'),{timeout:5000});
 const u=new URL(p.url()).pathname;const exp={chut:'/chut/','petit-bac':'/petit-bac/',kallan:'/kallan/',kirukkal:'/kirukkal/','bible-games':'/bible-games/',soiree:'/soiree/'}[id];check(u===exp,`Accueil : la carte ${id} ouvre ${u}`);
 await p.goBack();await sleep(600);check(await p.locator('.go').count()===0&&(await p.locator('.card').count())===6,`Accueil : retour arrière depuis ${id} → accueil propre`);
 check(await p.locator(`.card[data-id="${id}"] .flag`).innerText().catch(()=>'')==='Dernier joué',`Accueil : ${id} marqué « Dernier joué »`)}
// clavier
await p.goto(B);await sleep(600);await p.keyboard.press('ArrowRight');const f1=await p.evaluate(()=>document.activeElement.dataset.id);await p.keyboard.press('ArrowLeft');const f2=await p.evaluate(()=>document.activeElement.dataset.id);
check(!!f1&&!!f2&&f1!==f2,`Accueil : flèches du clavier / télécommande (${f1} → ${f2})`);
await done(browser)})().catch(e=>{console.error(e);process.exit(2)});

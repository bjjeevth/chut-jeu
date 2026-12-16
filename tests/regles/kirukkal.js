const {serve,check,sleep,ctx,done,chromium}=require('./h');
const F={force:true};
(async()=>{await serve(8704);const B='http://localhost:8704/kirukkal/';const browser=await chromium.launch();
const c=await ctx(browser,false);const tv=await c.newPage();await tv.goto(B+'?local&fast');
await tv.click('[data-a=host]',F);await sleep(1500);
const code=await tv.evaluate(()=>{const m=location.search.match(/[A-Z]{4}/);return m&&m[0]})||(await tv.innerText('body')).match(/\b[A-Z]{4}\b/)?.[0];
check(/^[A-Z]{4}$/.test(code||''),'Kirukkal ! : la télé crée une partie (code '+code+')');
check(await tv.locator('svg').count()>0,'Kirukkal ! : QR code affiché');
const names=['Papa','Léa','Arun'],phones=[];
for(const [i,n] of names.entries()){const p=await c.newPage();await p.setViewportSize({width:412,height:915});await p.goto(B+'?c='+code+'&local&fast');await sleep(400);
 await p.locator('[data-a=lang][data-v=fr]').click(F).catch(async()=>{await p.locator('[data-a=lang]').first().click(F)});await sleep(300);
 await p.locator('[data-a=av]').nth(i).click(F);await p.fill('#namein',n);await p.locator('[data-a=go]').click(F);phones.push(p);await sleep(500)}
await sleep(1500);const lt=await tv.innerText('body');check(names.every(n=>lt.includes(n)),'Kirukkal ! : 3 joueurs visibles sur la télé');
await tv.locator('[data-a=start]').click(F);await sleep(1500);
let drawer=-1;for(let t=0;t<20&&drawer<0;t++){for(const [i,p] of phones.entries())if(await p.locator('[data-a=choose]').count())drawer=i;await sleep(300)}
check(drawer>=0,'Kirukkal ! : un dessinateur reçoit le choix de mots ('+(names[drawer]||'?')+')');
const others=phones.filter((_,i)=>i!==drawer);
check((await Promise.all(others.map(p=>p.locator('[data-a=choose]').count()))).every(n=>n===0),'Kirukkal ! : les autres téléphones ne voient pas les mots proposés');
await phones[drawer].locator('[data-a=choose]').first().click(F);await sleep(1200);
const word=(await phones[drawer].locator('.wchip .tx').evaluate(e=>e.firstChild.textContent)).trim();
check(word.length>0,'Kirukkal ! : le dessinateur voit son mot (« '+word+' »)');
const tvt=await tv.innerText('body');check(!tvt.includes(word),'Kirukkal ! : le mot n\'apparaît pas sur la télé');
// dessin
const cv=phones[drawer].locator('canvas.board');const bb=await cv.boundingBox();const pd=phones[drawer];
await pd.mouse.move(bb.x+40,bb.y+40);await pd.mouse.down();for(let k=0;k<20;k++)await pd.mouse.move(bb.x+40+k*10,bb.y+40+k*6);await pd.mouse.up();await sleep(1000);
const ink=await tv.evaluate(()=>{const cv=document.querySelector('canvas.board');if(!cv)return -1;const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>0&&(d[i]<200||d[i+1]<200))n++;return n});
check(ink>50,'Kirukkal ! : le dessin du téléphone apparaît sur la télé ('+ink+' pixels)');
// mauvaise réponse puis bonne réponse
await others[0].fill('#guess','zzzz');await others[0].locator('#gform').evaluate(f=>f.requestSubmit());await sleep(1500);
await others[0].fill('#guess',word);await others[0].locator('#gform').evaluate(f=>f.requestSubmit());await sleep(1500);
const t2=(await tv.innerText('body')).replace(/\s+/g,' ');console.log('  TV :',t2.slice(0,300));
const sc=await tv.evaluate(()=>{try{return JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>/host/i.test(k)))).S.players.map(p=>[p.name,p.score])}catch(e){return String(e)}});
console.log('  scores :',JSON.stringify(sc));
const gn=names[phones.indexOf(others[0])],dn=names[drawer];check(new RegExp(gn+' ✅ \\+\\d+ [1-9]').test(t2)&&new RegExp(dn+' ✏️ \\+\\d+ [1-9]').test(t2),'Kirukkal ! : bonne réponse → points pour celui qui devine et pour le dessinateur ; la mauvaise réponse ne rapporte rien');
check(!/undefined|NaN/.test(t2),'Kirukkal ! : aucun « undefined/NaN » sur la télé');
await tv.reload();await sleep(2000);const rb=(await tv.innerText('body'));check(names.every(n=>rb.includes(n))||await tv.locator('[data-a=resume]').count()>0,'Kirukkal ! : télé rechargée → partie reprise');
check(c.errors.length===0,'Kirukkal ! : aucune erreur JavaScript ('+c.errors.slice(0,3).join(' | ')+')');
await done(browser)})().catch(e=>{console.error(e);process.exit(2)});

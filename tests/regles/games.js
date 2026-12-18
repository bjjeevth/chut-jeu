const {sleep}=require("./h");const F={force:true};
const G={
 chut:{url:'/chut/?local',tv:async t=>{await t.click('#tv',F);await t.waitForSelector('.code');return (await t.textContent('.code')).trim()},
  ph:c=>'/chut/?p='+c+'&local', join:async(p,n,i)=>{await p.fill('#n',n);await p.click('button[type=submit]',F)}},
 kallan:{url:'/kallan/?local&fast',tv:async t=>{await t.click('#tv',F);await t.waitForSelector('.code');return (await t.textContent('.code')).trim()},
  ph:c=>'/kallan/?p='+c+'&local&fast', join:async(p,n,i)=>{const a=p.locator('[data-av]');await a.nth(i%(await a.count())).click(F);await p.fill('#n',n);await p.click('#go',F)}},
 petitbac:{url:'/petit-bac/?local',tv:async t=>{await t.click('#host',F);await t.waitForFunction(()=>/^[A-Z]{4}$/.test((document.querySelector('.bigcode')||{}).textContent||''));return (await t.textContent('.bigcode')).trim()},
  ph:c=>'/petit-bac/?p='+c+'&local', join:async(p,n,i)=>{await p.fill('#n',n);await p.locator('#f button[type=submit], #f button').last().click(F)}},
 kirukkal:{url:'/kirukkal/?local&fast',tv:async t=>{await t.click('[data-a=host]',F);await sleep(1500);return (await t.innerText('body')).match(/\b[A-Z]{4}\b/)?.[0]},
  ph:c=>'/kirukkal/?c='+c+'&local&fast', join:async(p,n,i)=>{await sleep(300);await p.locator('[data-a=lang][data-v=fr]').click(F).catch(()=>{});await sleep(200);const a=p.locator('[data-a=av]');await a.nth(i%(await a.count())).click(F);await p.fill('#namein',n);await p.locator('[data-a=go]').click(F)}},
 bible:{url:'/bible-games/?local',tv:async t=>{await t.waitForSelector('[data-a=create]');await sleep(4800);await t.click('[data-a=create]');await t.waitForSelector('.joinbox .code');return (await t.textContent('.joinbox .code')).trim()},
  ph:c=>'/bible-games/?p='+c+'&local', join:async(p,n,i)=>{await p.waitForSelector('#nm');await p.fill('#nm',n);const a=p.locator('.avpick button');await a.nth(i%(await a.count())).click(F);await p.click('[data-a=go]',F)}},
};
G.chut.start=async(t,p)=>{await p[0].click("#start",F)};G.kallan.start=async(t,p)=>{const s=p[0].locator("[data-a=start]");(await s.count()?s:t.locator("[data-a=start]")).first().click(F)};G.petitbac.start=async t=>{await t.click("#go",F)};G.kirukkal.start=async t=>{await t.locator("[data-a=start]").click(F)};
G.chut.go='#go';G.kallan.go='[data-a=start]';G.petitbac.go='#go';G.kirukkal.go='[data-a=start]';

G.bible.start=async t=>{await t.click('.gcard[data-id=bible-quiz] [data-a=play]',{force:true});await sleep(800);await t.click('[data-a=langmode][data-v=fr]',{force:true}).catch(()=>{});await t.click('[data-a=start]',{force:true})};
module.exports=G;

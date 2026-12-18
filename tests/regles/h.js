// Harnais commun : serveur statique + routage CDN + suivi d'erreurs JS
const path=require('path'),fs=require('fs'),http=require('http');
const {chromium,devices}=require('playwright');
const ROOT=process.env.ROOT||path.resolve(__dirname,'../..');
const NM=[path.join(ROOT,'tests/node_modules'),...(process.env.NODE_PATH||'').split(path.delimiter),'/home/user/tdeps/node_modules'].find(d=>d&&fs.existsSync(path.join(d,'mqtt/dist/mqtt.min.js')));
if(!NM)throw new Error('Dépendances introuvables : lancer « npm install » dans tests/');
const SHOTS=path.join(ROOT,'tests/shots');fs.mkdirSync(SHOTS,{recursive:true});
const T0=Date.now(), NAME=path.basename(process.argv[1],'.js');
const CDN={'mqtt.min.js':fs.readFileSync(NM+'/mqtt/dist/mqtt.min.js'),'qrcode.js':fs.readFileSync(NM+'/qrcode-generator/dist/qrcode.js')};
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.mp3':'audio/mpeg','.ogg':'audio/ogg','.wav':'audio/wav','.json':'application/json'};
let srv;
function serve(port){return new Promise(res=>{srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);let f=path.join(ROOT,p);
 if(fs.existsSync(f)&&fs.statSync(f).isDirectory()){ if(!p.endsWith('/')){r.writeHead(301,{location:p+'/'});r.end();return} f=path.join(f,'index.html')}
 if(!f.startsWith(ROOT)||!fs.existsSync(f)){r.writeHead(404);r.end('404');return}
 r.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream'});r.end(fs.readFileSync(f))}).listen(port,res)})}
const results=[];let failed=0;
const check=(ok,what)=>{results.push((ok?'✅ ':'❌ ')+what);if(!ok)failed++;console.log((ok?'OK   ':'FAIL ')+what)};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function ctx(browser,phone,opts={}){const c=await browser.newContext(phone?{...devices['Pixel 7'],...opts}:{viewport:{width:1600,height:900},...opts});
 await c.route(/cdn\.jsdelivr\.net/,rt=>{const u=rt.request().url();const k=Object.keys(CDN).find(k=>u.endsWith(k));k?rt.fulfill({body:CDN[k],contentType:'text/javascript'}):rt.abort()});
 await c.route(/fonts\.(googleapis|gstatic)\.com|translate\.google/,r=>r.abort());
 await require('../lib/acces').session(c);
 c.errors=[];c.on('page',p=>{p.on('pageerror',e=>c.errors.push(e.message))});return c}
async function done(browser){await browser.close();srv&&srv.close();
 const out=path.join(ROOT,'tests/results');fs.mkdirSync(out,{recursive:true});
 fs.writeFileSync(path.join(out,'regles-'+NAME+'.json'),JSON.stringify({suite:'regles-'+NAME,date:new Date().toISOString(),duree:Math.round((Date.now()-T0)/100)/10,checks:results.map(r=>({ok:r.startsWith('✅'),what:r.slice(2)}))},null,1));console.log(`\n${results.length-failed} / ${results.length} vérifications réussies`);process.exit(failed?1:0)}
module.exports={serve,check,sleep,ctx,done,chromium,devices,results,NM,SHOTS,ROOT};

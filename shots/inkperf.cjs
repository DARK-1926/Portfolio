const { chromium } = require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core');
(async()=>{const b=await chromium.launch({channel:'chrome'});
for (const [w,h,thr] of [[1440,900,1],[390,844,4]]){const c=await b.newContext({viewport:{width:w,height:h}});const p=await c.newPage();
const s=await c.newCDPSession(p);await s.send('Emulation.setCPUThrottlingRate',{rate:thr});
await p.goto('http://localhost:3007');await p.waitForTimeout(6000);
await p.evaluate(()=>{window.__f=[];let t=performance.now();const f=n=>{window.__f.push(n-t);t=n;requestAnimationFrame(f)};requestAnimationFrame(f)});
for(let i=0;i<30;i++){await p.mouse.wheel(0,400);await p.waitForTimeout(120)}
if(w==390){await p.evaluate(()=>scrollTo(0,document.body.scrollHeight-1700));await p.waitForTimeout(1500);await p.screenshot({path:'shots/ink-390-contact.png'})}
const f=await p.evaluate(()=>window.__f.slice(2));const avg=f.reduce((a,b)=>a+b,0)/f.length;
console.log(w,'avg',avg.toFixed(1),'>33ms',f.filter(x=>x>33).length,'of',f.length);await c.close()}
await b.close()})();

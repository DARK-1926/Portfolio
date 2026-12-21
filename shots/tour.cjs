const { chromium } = require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core');
(async()=>{const b=await chromium.launch({channel:'chrome'});
for (const [w,h] of [[390,844]]){const p=await b.newPage({viewport:{width:w,height:h}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await p.goto('http://localhost:3007');await p.waitForTimeout(6000);
const H=await p.evaluate(()=>document.documentElement.scrollHeight);let i=0;
for(let y=0;y<H;y+=h*0.9){let cur=await p.evaluate(()=>scrollY);for(let k=0;k<40&&cur<y-40;k++){await p.evaluate(s=>scrollBy(0,s),Math.min(300,y-cur));await p.waitForTimeout(120);cur=await p.evaluate(()=>scrollY)}
await p.waitForTimeout(2600);await p.screenshot({path:`shots/tour-${w}-${String(i++).padStart(2,'0')}.png`,scale:'css'})}
console.log(w,i,errs.slice(0,5));await p.close()}
await b.close()})();

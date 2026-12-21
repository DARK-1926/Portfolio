const { chromium } = require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core');
(async()=>{const b=await chromium.launch({channel:'chrome'});
for (const [w,h] of [[1440,900],[390,844]]){const p=await b.newPage({viewport:{width:w,height:h}});
await p.goto('http://localhost:3007');await p.waitForTimeout(6000);
for (const id of ['experience','contact']){
 const y=await p.evaluate(id=>document.getElementById(id).getBoundingClientRect().top+scrollY,id);
 const target=y-h*0.25; let cur=await p.evaluate(()=>scrollY);
 while(Math.abs(target-cur)>50){await p.mouse.wheel(0,Math.sign(target-cur)*Math.min(400,Math.abs(target-cur)));await p.waitForTimeout(150);cur=await p.evaluate(()=>scrollY)}
 await p.waitForTimeout(6000);await p.screenshot({path:`shots/ink3-${w}-${id}.png`})}
await p.close()}
await b.close()})();

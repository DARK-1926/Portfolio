const { chromium } = require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core');
(async()=>{const b=await chromium.launch({channel:'chrome'});const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});const p=await c.newPage();
await p.goto('http://localhost:3007');await p.waitForTimeout(6000);
const pts=[0.18,0.3,0.45,0.75,0.9,0.99];let i=0;
for(const f of pts){const H=await p.evaluate(()=>document.documentElement.scrollHeight-innerHeight);
 for(let k=0;k<200;k++){const y=await p.evaluate(()=>scrollY);if(y>=H*f-30)break;await p.mouse.wheel(0,250);await p.waitForTimeout(60)}
 await p.waitForTimeout(2500);await p.screenshot({path:`shots/m2-${i++}.png`,scale:'css'})}
await b.close()})();

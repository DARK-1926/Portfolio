const { chromium } = require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core');
(async()=>{const b=await chromium.launch({channel:'chrome'});const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('http://localhost:3007');await p.waitForTimeout(5000);
for(let i=0;i<14;i++){await p.mouse.wheel(0,500);await p.waitForTimeout(250)}
await p.waitForTimeout(1500);await p.screenshot({path:'shots/ink-mid.png'});await b.close()})();

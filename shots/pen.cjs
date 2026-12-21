const { chromium } = require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core');
(async()=>{const b=await chromium.launch({channel:'chrome'});
for (const [w,h] of [[1440,900],[390,844]]){const p=await b.newPage({viewport:{width:w,height:h}});
await p.goto('http://localhost:3007');await p.waitForTimeout(6000);
const errs=[];p.on('pageerror',e=>errs.push(e.message));
for (const [i,sel] of [['recog','#recognition dt'],['contact','#contact .font-hand']]){
 for(let k=0;k<80;k++){const t=await p.evaluate(s=>document.querySelector(s).getBoundingClientRect().top,sel);if(t<h*0.68)break;await p.mouse.wheel(0,Math.min(300,t-h*0.66));await p.waitForTimeout(140)}
 await p.waitForTimeout(2500);await p.screenshot({path:`shots/pen-${w}-${i}.png`})}
console.log(w,errs);await p.close()}
await b.close()})();

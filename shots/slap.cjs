const {chromium}=require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core');
(async()=>{const b=await chromium.launch({channel:'chrome'});const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('http://localhost:3007',{waitUntil:'load'});await p.waitForTimeout(4500);
const el=await p.evaluate(()=>{const e=document.elementFromPoint(700,500);return e.tagName+'.'+e.className.toString().slice(0,40)});console.log(el);
for(const [x,y] of [[700,500],[200,300],[1200,650],[900,200],[300,700],[1000,300]]){await p.mouse.click(x,y);await p.waitForTimeout(60)}
await p.waitForTimeout(250);console.log(await p.evaluate(()=>document.querySelectorAll('.slap').length));await p.screenshot({path:'D:/portfolio-v2/shots/x-slap.png'});
await p.waitForTimeout(2600);console.log(await p.evaluate(()=>document.querySelectorAll('.slap').length));
await p.evaluate(()=>scrollTo(0,document.getElementById('work').getBoundingClientRect().top+scrollY-0.74*innerHeight));await p.waitForTimeout(600);await p.screenshot({path:'D:/portfolio-v2/shots/x-peel-b.png'});
await p.evaluate(()=>scrollTo(0,document.getElementById('work').getBoundingClientRect().top+scrollY-0.69*innerHeight));await p.waitForTimeout(600);await p.screenshot({path:'D:/portfolio-v2/shots/x-peel-c.png'});
await b.close()})();

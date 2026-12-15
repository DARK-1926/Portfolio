const {chromium}=require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core');
(async()=>{const b=await chromium.launch({channel:'chrome'});const w=+process.argv[2]||1440;const p=await b.newPage({viewport:{width:w,height:w>800?900:844}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3007',{waitUntil:'load'});await p.waitForTimeout(3000);
await p.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));await p.waitForTimeout(1500);
const t=await p.evaluate(()=>{const c=document.querySelector('canvas');return c?c.getBoundingClientRect().top+scrollY:null});
for(const f of [0.9,0.6,0.3]){await p.evaluate(([t,f])=>window.scrollTo(0,t-f*innerHeight),[t,f]);await p.waitForTimeout(2200);await p.screenshot({path:`D:/portfolio-v2/shots/lap-${w}-${f}.png`})}
if(w>800){await p.mouse.move(1300,400);await p.waitForTimeout(1500);await p.screenshot({path:`D:/portfolio-v2/shots/lap-${w}-mouse.png`})}
console.log(t,errs.slice(0,5));await b.close()})();

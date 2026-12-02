const {chromium}=require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core');
(async()=>{const tag=process.argv[2]||'x';const url=process.argv[3]||'http://localhost:3000';
const b=await chromium.launch({channel:'chrome'});
for(const [w,h] of [[1440,900],[390,844]]){const p=await b.newPage({viewport:{width:w,height:h}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await p.goto(url,{waitUntil:'load',timeout:90000});await p.waitForTimeout(4000);
await p.screenshot({path:`D:/portfolio-v2/shots/${tag}-${w}-top.png`});
const H=await p.evaluate(()=>document.body.scrollHeight);
for(let y=0;y<H;y+=400){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(120)}
await p.waitForTimeout(1500);
await p.screenshot({path:`D:/portfolio-v2/shots/${tag}-${w}-full.png`,fullPage:true});
const ov=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);const txt=await p.evaluate(()=>document.documentElement.outerHTML);const leaks=['94449','@iiitdwd.ac.in','mohitkumar2452007','Harness Hackathons','Creative Designer','MUSIC-BASED'].filter(k=>txt.includes(k));console.log('leaks',leaks);
console.log(w,'height',H,'hscroll',ov,'errors',errs.slice(0,5));await p.close()}
await b.close()})();

const {chromium}=require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core');
(async()=>{const url=process.argv[2];const b=await chromium.launch({channel:'chrome'});
for(const [w,h,thr,mob] of (process.env.ONLY==='m'?[[390,844,4,true]]:[[1440,900,1,false]])){
const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:mob?3:1,hasTouch:mob,isMobile:mob});const p=await ctx.newPage();
const c=await ctx.newCDPSession(p);if(thr>1)await c.send('Emulation.setCPUThrottlingRate',{rate:thr});
await p.goto(url,{waitUntil:'load'});if(process.env.CSS)await p.addStyleTag({content:process.env.CSS});await p.waitForTimeout(3500);
const tops=await p.evaluate(()=>[...document.querySelectorAll('[data-sun]')].map(e=>[e.id,Math.round(e.getBoundingClientRect().top+scrollY)]));
let all=[];
for(const [id,t] of tops.slice(1)){
 await p.evaluate(y=>{window.__lenis?window.__lenis.scrollTo(y,{immediate:true}):scrollTo(0,y)},Math.max(0,t-h*0.5-500));await p.waitForTimeout(1500);
 await p.evaluate(()=>{window.__f=[];window.__gen=(window.__gen||0)+1;const g=window.__gen;let l=performance.now();const t=n=>{if(g!==window.__gen)return;window.__f.push(n-l);l=n;requestAnimationFrame(t)};requestAnimationFrame(t)});
 for(let i=0;i<30;i++){if(mob)await p.evaluate(()=>scrollBy(0,40));else await p.mouse.wheel(0,40);await p.waitForTimeout(40)}
 for(let i=0;i<25;i++){if(mob)await p.evaluate(()=>scrollBy(0,40));else await p.mouse.wheel(0,40);await p.waitForTimeout(40)}
 await p.waitForTimeout(400);
 const f=(await p.evaluate(()=>window.__f)).slice(1);all.push(...f);
 const s=f.slice().sort((a,b)=>a-b);
 console.log(w,id.padEnd(12),'n',f.length,'avg',(f.reduce((a,b)=>a+b)/f.length).toFixed(1),'max',Math.max(...f).toFixed(0),'>33:',f.filter(x=>x>33).length,'>21:',f.filter(x=>x>21).length)}
console.log(w,'ALL avg',(all.reduce((a,b)=>a+b)/all.length).toFixed(1),'max',Math.max(...all).toFixed(0),'>33:',all.filter(x=>x>33).length);
await ctx.close()}
await b.close()})();

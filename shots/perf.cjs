const {chromium}=require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core');
(async()=>{const url=process.argv[2]||'http://localhost:3007';const b=await chromium.launch({channel:'chrome'});
for(const [w,h,thr,mob] of (process.env.ONLY==='m'?[[390,844,4,true]]:[[1440,900,1,false]])){
const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:mob?3:1,hasTouch:mob,isMobile:mob});const p=await ctx.newPage();
const c=await ctx.newCDPSession(p);if(thr>1)await c.send('Emulation.setCPUThrottlingRate',{rate:thr});
await p.goto(url,{waitUntil:'load',timeout:90000});if(process.env.CSS)await p.addStyleTag({content:process.env.CSS});await p.waitForTimeout(3000);
await c.send('Performance.enable');const m0=await c.send('Performance.getMetrics');await p.evaluate(()=>{window.__f=[];let l=performance.now();const t=n=>{window.__f.push([n,n-l,scrollY]);l=n;requestAnimationFrame(t)};requestAnimationFrame(t)});
const H=await p.evaluate(()=>document.documentElement.scrollHeight);await p.mouse.move(w/2,h/2);
const step=mob?250:300;let y=0;
while(y<H){ if(mob){await p.evaluate(s=>scrollBy(0,s),step)}else{await p.mouse.wheel(0,step);} await p.mouse.move(w/2+(y%200),h/2+(y%100));await p.waitForTimeout(mob?60:50);y+=step}
await p.waitForTimeout(500);
const m1=await c.send('Performance.getMetrics');const g=(m,n)=>m.metrics.find(x=>x.name===n).value;console.log(['ScriptDuration','LayoutDuration','RecalcStyleDuration','TaskDuration'].map(n=>n+' '+(g(m1,n)-g(m0,n)).toFixed(2)).join(' | '));const f=await p.evaluate(()=>window.__f);const secs=await p.evaluate(()=>[...document.querySelectorAll('section,main>div,footer')].map(e=>[e.id||e.className.toString().slice(0,20),e.getBoundingClientRect().top+scrollY,e.offsetHeight]));
const d=f.map(x=>x[1]).slice(1);const long=d.filter(x=>x>16.7*1.3);
console.log(w,'frames',d.length,'long(>21ms)',long.length,'max',Math.max(...d).toFixed(0),'avg',(d.reduce((a,b)=>a+b)/d.length).toFixed(1),'p95',d.slice().sort((a,b)=>a-b)[Math.floor(d.length*.95)].toFixed(1));
const per={};f.slice(1).forEach(x=>{if(x[1]>21){const s=secs.filter(s=>s[1]<=x[2]+h/2).pop();const k=s?s[0]:'?';per[k]=(per[k]||0)+1}});console.log(JSON.stringify(per));
await ctx.close()}
await b.close()})();

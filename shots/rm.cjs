const {chromium}=require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core');
(async()=>{const b=await chromium.launch({channel:'chrome'});
for(const [w,h] of [[1440,900],[390,844]]){const ctx=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await p.goto('http://localhost:3007',{waitUntil:'load'});await p.waitForTimeout(3000);
const H=await p.evaluate(()=>document.documentElement.scrollHeight);
for(let y=0;y<H;y+=400){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(100)}
await p.waitForTimeout(1500);
const info=await p.evaluate(()=>{const bad=[];document.querySelectorAll('main *').forEach(e=>{const s=getComputedStyle(e);if(s.opacity==='0'&&e.getBoundingClientRect().height>20&&!e.className.toString().match(/crt|sr-only|slap|invisible|opacity-0/))bad.push(e.tagName+'.'+e.className.toString().slice(0,50))});return {hs:document.documentElement.scrollWidth>innerWidth,bad:bad.slice(0,12),canvas:!!document.querySelector('canvas'),cuts:!!document.querySelector('.film-intro')}});
console.log(w,info,errs.slice(0,4));
await p.screenshot({path:`D:/portfolio-v2/shots/rm-${w}-full.png`,fullPage:true});await ctx.close()}
await b.close()})();

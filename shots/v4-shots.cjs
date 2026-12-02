const {chromium}=require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core');
(async()=>{const b=await chromium.launch({channel:'chrome'});
const extra=process.argv[2]||'';
for(const [w,h] of [[1440,900],[390,844]]){
 const p=await b.newPage({viewport:{width:w,height:h},reducedMotion:extra==='rm'?'reduce':'no-preference'});
 await p.goto('http://localhost:3000',{waitUntil:'load',timeout:90000});await p.waitForTimeout(2500);
 const H=await p.evaluate(()=>document.documentElement.scrollHeight);
 const ids=['top',0.12,0.22,'experience','work',0.55,0.7,'also','recognition','contact'];
 let n=0;
 const pos=[0,0.1,0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9,1].map(f=>Math.round((H-h)*f));
 for(const y of pos){ // step to trigger observers
   await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(1300);
   await p.screenshot({path:`D:/portfolio-v2/shots/v4${extra}-${w}-s${n++}.png`});}
 console.log(w,H,n);await p.close()}
await b.close()})();

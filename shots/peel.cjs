const {chromium}=require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core');
(async()=>{const b=await chromium.launch({channel:'chrome'});const p=await b.newPage({viewport:{width:1440,height:900}});
await p.addInitScript(()=>{const o=Element.prototype.animate;Element.prototype.animate=function(k,opt){if(String(this.className).includes('origin-bottom-right'))return o.call(this,[{transform:'scale(1) rotate(0deg)'},{transform:'scale(1) rotate(0deg)'}],{duration:20000,fill:'forwards'});return o.call(this,k,opt)}});await p.goto('http://localhost:3007',{waitUntil:'load'});await p.waitForTimeout(4000);
for(const [id,tag] of [['work','a'],['experience','b']]){
await p.evaluate(id=>scrollTo(0,document.getElementById(id).getBoundingClientRect().top+scrollY-0.9*innerHeight),id);await p.waitForTimeout(600);
await p.evaluate(id=>scrollTo(0,document.getElementById(id).getBoundingClientRect().top+scrollY-0.57*innerHeight),id);await p.waitForTimeout(120);

await p.waitForTimeout(100);await p.screenshot({path:`D:/portfolio-v2/shots/f-peel-${tag}.png`});}
await b.close()})();

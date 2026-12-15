const {chromium}=require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core');
(async()=>{const b=await chromium.launch({channel:'chrome'});const ctx=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});const p=await ctx.newPage();
await p.goto('http://localhost:3007',{waitUntil:'load'});await p.waitForTimeout(3000);
for(const id of ['intro','experience','recognition','contact']){await p.evaluate(id=>scrollTo(0,document.getElementById(id).getBoundingClientRect().top+scrollY-60),id);await p.waitForTimeout(1200);await p.screenshot({path:`D:/portfolio-v2/shots/rm-${id}.png`})}
await b.close()})();

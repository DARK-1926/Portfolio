const {chromium}=require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core');
(async()=>{const b=await chromium.launch({channel:'chrome'});
for(const [w,h] of [[1440,900],[390,844]]){
 const p=await b.newPage({viewport:{width:w,height:h}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('http://localhost:3000',{waitUntil:'networkidle'});await p.waitForTimeout(2500);
 await p.getByRole('button',{name:'Engineer'}).first().click();
 await p.getByRole('button',{name:/dark theme/}).click();
 const y=await p.evaluate(()=>document.getElementById('work').getBoundingClientRect().top+scrollY);
 await p.evaluate(y=>scrollTo(0,y+(innerWidth>1000?300:200)),y);await p.waitForTimeout(1800);
 await p.screenshot({path:`D:/portfolio-v2/shots/v4st-${w}-eng-dark.png`});
 await p.evaluate(y=>scrollTo(0,y+(innerWidth>1000?2300:1500)),y);await p.waitForTimeout(1500);
 await p.screenshot({path:`D:/portfolio-v2/shots/v4st-${w}-eng-dark2.png`});
 console.log(w,await p.evaluate(()=>document.documentElement.dataset.theme),errs);await p.close()}
await b.close()})();

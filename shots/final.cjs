const {chromium}=require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core');
(async()=>{const b=await chromium.launch({channel:'chrome'});const p=await b.newPage({viewport:{width:1440,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3007',{waitUntil:'load'});await p.waitForTimeout(4000);
await p.evaluate(()=>scrollTo(0,document.getElementById('work').getBoundingClientRect().top+scrollY-0.8*innerHeight));await p.waitForTimeout(700);
await p.evaluate(()=>scrollTo(0,document.getElementById('work').getBoundingClientRect().top+scrollY-0.57*innerHeight));
for(const [i,t] of [[1,260],[2,200]]){await p.waitForTimeout(t);await p.screenshot({path:`D:/portfolio-v2/shots/f-peel-${i}.png`})}
// arrow
for(let y=0;y<17000;y+=500){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(30)}
await p.evaluate(()=>{const e=document.querySelector('[aria-label="26/26"]');scrollTo(0,e.getBoundingClientRect().top+scrollY-400)});await p.waitForTimeout(1500);await p.screenshot({path:'D:/portfolio-v2/shots/f-arrow.png'});
// slap on text
await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const e=[...document.querySelectorAll('p')].find(x=>x.textContent.includes('Dharwad'));const b=e.getBoundingClientRect();return [b.x+30,b.y+b.height/2]});
await p.mouse.click(r[0],r[1]);await p.waitForTimeout(300);console.log('slaps on text',await p.evaluate(()=>document.querySelectorAll('.slap').length));
console.log(errs);await b.close()})();

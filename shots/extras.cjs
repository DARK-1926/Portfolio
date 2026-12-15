const {chromium}=require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core');
(async()=>{const b=await chromium.launch({channel:'chrome'});const p=await b.newPage({viewport:{width:1440,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3007',{waitUntil:'load'});await p.waitForTimeout(3500);
const go=async(id,f)=>{await p.evaluate(([id,f])=>{window.scrollTo(0,document.getElementById(id).getBoundingClientRect().top+scrollY-f*innerHeight)},[id,f]);await p.waitForTimeout(1200)};
const shot=n=>p.screenshot({path:`D:/portfolio-v2/shots/x-${n}.png`});
// scroll through to settle layout
for(let y=0;y<16000;y+=500){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(40)}
await go('work',-0.05);await p.waitForTimeout(800);
const tv=await p.$('.crt');const bb=await tv.boundingBox();await p.mouse.move(bb.x+bb.width/2,bb.y+bb.height/2);await p.waitForTimeout(70);await shot('tv-static');await p.waitForTimeout(600);await shot('tv-after');
await go('experience',0.1);await shot('mat-exp');
await go('experience',-0.9);await p.waitForTimeout(600);await shot('exp-arrow');
await go('stack',0.1);await shot('mat-stack');
await go('recognition',-0.35);await p.waitForTimeout(800);await shot('recog-doodles');
await go('recognition',-1.05);await p.waitForTimeout(800);await shot('recog-doodles2');
// slap
await p.mouse.click(60,600);await p.mouse.click(1380,700);await p.waitForTimeout(350);await shot('slap');
// magnetic
const nav=await p.$('header a[href*="work"], header nav a');if(nav){const r=await nav.boundingBox();await p.mouse.move(r.x+r.width-2,r.y+r.height/2,{steps:4});await p.waitForTimeout(400);console.log('magnetic translate',await nav.evaluate(e=>e.style.translate));}
// peel: work boundary
await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(800);
for(const f of [0.8,0.72,0.66]){await p.evaluate(f=>scrollTo(0,document.getElementById('work').getBoundingClientRect().top+scrollY-f*innerHeight),f);await p.waitForTimeout(500);await shot('peel-'+f)}
console.log(errs.slice(0,5));await b.close()})();

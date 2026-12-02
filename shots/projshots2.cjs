const {chromium}=require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core');
const list=[['tracker','https://tracker.darkproject.store'],['iiitonline','https://online.iiitdwd.ac.in'],['fff','https://found-friend-forever.vercel.app'],['fullstack','https://full-stack-development-sigma-two.vercel.app'],['iiitdwdlf','https://iiitdwd.vercel.app'],['relocateiq','https://relocateiq.darkproject.store']];
(async()=>{const b=await chromium.launch({channel:'chrome'});
for(const [n,u] of list){try{const p=await b.newPage({viewport:{width:1440,height:900}});await p.goto(u,{waitUntil:'load',timeout:45000});await p.waitForTimeout(5000);await p.screenshot({path:`D:/portfolio-v2/shots/cand-${n}.jpg`,type:'jpeg',quality:82});console.log('ok',n,(await p.title()).slice(0,60));await p.close()}catch(e){console.log('FAIL',n,e.message.slice(0,80))}}
await b.close()})();

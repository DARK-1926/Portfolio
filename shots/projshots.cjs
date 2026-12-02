const {chromium}=require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core');
const list=[['seance','https://hack404-drab.vercel.app'],['smartlink','https://smart-link-backend-web.vercel.app'],['aetheris','https://globalrelocationengine.vercel.app'],['multihub','https://codetrack-eight.vercel.app'],['mtech','https://onlinecse.vercel.app'],['pricemonitor','https://nisargasoft0101.vercel.app']];
(async()=>{const b=await chromium.launch({channel:'chrome'});
for(const [n,u] of list){try{const p=await b.newPage({viewport:{width:1440,height:900}});await p.goto(u,{waitUntil:'load',timeout:45000});await p.waitForTimeout(5000);await p.screenshot({path:`D:/portfolio-v2/public/work/${n}.jpg`,type:'jpeg',quality:82});console.log('ok',n);await p.close()}catch(e){console.log('FAIL',n,e.message.slice(0,80))}}
await b.close()})();

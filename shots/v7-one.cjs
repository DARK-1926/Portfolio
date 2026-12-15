// quick: node shots/v7-one.cjs <w> <h> <scrollY or 'id:xxx'> <out>
const { chromium } = require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core')
;(async () => {
  const [w, h, at, out] = [+process.argv[2], +process.argv[3], process.argv[4], process.argv[5]]
  const b = await chromium.launch({ channel: 'chrome', args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
  const p = await b.newPage({ viewport: { width: w, height: h } })
  const errs = []; p.on('pageerror', (e) => errs.push(e.message))
  await p.goto('http://localhost:3007', { waitUntil: 'load', timeout: 90000 })
  await p.waitForTimeout(3500)
  let y = 0
  if (at.startsWith('id:')) { const [id, off] = at.slice(3).split('~'); y = (await p.evaluate((id) => document.getElementById(id).getBoundingClientRect().top + scrollY, id)) + (+off || 0) }
  else y = +at
  const steps = 6
  for (let k = 1; k <= steps; k++) { await p.evaluate((v) => scrollTo(0, v), Math.round(y * k / steps)); await p.waitForTimeout(70) }
  await p.waitForTimeout(2600)
  await p.screenshot({ path: `D:/portfolio-v2/shots/${out}.png` })
  console.log('errors', errs.slice(0, 3))
  await b.close()
})()

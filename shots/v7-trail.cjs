const { chromium } = require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core')
;(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--use-gl=swiftshader'] })
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
  await p.goto('http://localhost:3007', { waitUntil: 'load' }); await p.waitForTimeout(3000)
  const y = await p.evaluate(() => document.getElementById('also').getBoundingClientRect().top + scrollY + 330)
  for (let k = 1; k <= 6; k++) { await p.evaluate((v) => scrollTo(0, v), y * k / 6); await p.waitForTimeout(80) }
  await p.waitForTimeout(2500)
  await p.mouse.move(300, 300)
  for (let i = 0; i < 40; i++) { await p.mouse.move(300 + i * 18, 350 + Math.sin(i / 4) * 60); await p.waitForTimeout(25) }
  await p.screenshot({ path: 'D:/portfolio-v2/shots/t9.png' })
  await b.close()
})()

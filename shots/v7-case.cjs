const { chromium } = require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core')
;(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--use-gl=swiftshader'] })
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } })
    await p.goto('http://localhost:3007', { waitUntil: 'load' }); await p.waitForTimeout(3000)
    const y = await p.evaluate(() => document.getElementById('work').getBoundingClientRect().top + scrollY + 150)
    for (let k = 1; k <= 6; k++) { await p.evaluate((v) => scrollTo(0, v), y * k / 6); await p.waitForTimeout(80) }
    await p.waitForTimeout(2000)
    if (w > 900) await p.mouse.click(w / 2, h / 2); else await p.locator('#work button').first().click()
    await p.waitForTimeout(2600)
    await p.screenshot({ path: `D:/portfolio-v2/shots/t6-${w}.png` })
    await p.getByRole('button', { name: 'Engineer' }).last().click().catch(() => {})
    await p.waitForTimeout(1200)
    await p.screenshot({ path: `D:/portfolio-v2/shots/t6e-${w}.png` })
    await p.close()
  }
  await b.close()
})()

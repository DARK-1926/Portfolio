const { chromium } = require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core')
;(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
  const extra = process.argv[2] || ''
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: extra === 'rm' ? 'reduce' : 'no-preference' })
    await p.goto('http://localhost:3000', { waitUntil: 'load', timeout: 90000 })
    await p.waitForTimeout(4500)
    const H = await p.evaluate(() => document.documentElement.scrollHeight)
    let n = 0
    const pos = [0, 0.08, 0.17, 0.27, 0.4, 0.52, 0.64, 0.75, 0.86, 0.95, 1].map((f) => Math.round((H - h) * f))
    for (const y of pos) {
      for (let k = 1; k <= 4; k++) {
        await p.evaluate((v) => scrollTo(0, v), Math.round(y * (k / 4)) )
        await p.waitForTimeout(60)
      }
      await p.evaluate((v) => scrollTo(0, v), y)
      await p.waitForTimeout(1600)
      await p.screenshot({ path: `D:/portfolio-v2/shots/v5${extra}-${w}-s${n++}.png` })
    }
    // case study overlay
    await p.evaluate(() => scrollTo(0, 0))
    await p.waitForTimeout(800)
    const wy = await p.evaluate(() => document.getElementById('work').getBoundingClientRect().top + scrollY)
    await p.evaluate((v) => scrollTo(0, v), wy + (w > 900 ? 100 : 400))
    await p.waitForTimeout(1500)
    if (w > 900) await p.mouse.click(w / 2, h / 2)
    else await p.locator('#work button').first().click()
    await p.waitForTimeout(2200)
    await p.screenshot({ path: `D:/portfolio-v2/shots/v5${extra}-${w}-case.png` })
    const eng = p.getByRole('button', { name: 'Engineer' }).last()
    await eng.click().catch(() => {})
    await p.waitForTimeout(1200)
    await p.screenshot({ path: `D:/portfolio-v2/shots/v5${extra}-${w}-case-eng.png` })
    console.log(w, H, n)
    await p.close()
  }
  await b.close()
})()

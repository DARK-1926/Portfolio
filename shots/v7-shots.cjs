// usage: node shots/v7-shots.cjs <url> [tag] [rm]
const { chromium } = require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core')
;(async () => {
  const url = process.argv[2] || 'http://localhost:3007'
  const tag = process.argv[3] || 'v7'
  const extra = process.argv[4] || ''
  const b = await chromium.launch({ channel: 'chrome', args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: extra === 'rm' ? 'reduce' : 'no-preference' })
    await p.goto(url, { waitUntil: 'load', timeout: 90000 })
    await p.waitForTimeout(4500)
    const H = await p.evaluate(() => document.documentElement.scrollHeight)
    let n = 0
    const pos = [0, 0.07, 0.15, 0.24, 0.36, 0.48, 0.6, 0.72, 0.82, 0.92, 1].map((f) => Math.round((H - h) * f))
    for (const y of pos) {
      for (let k = 1; k <= 4; k++) { await p.evaluate((v) => scrollTo(0, v), Math.round(y * (k / 4))); await p.waitForTimeout(60) }
      await p.evaluate((v) => scrollTo(0, v), y)
      await p.waitForTimeout(2400)
      await p.screenshot({ path: `D:/portfolio-v2/shots/${tag}${extra}-${w}-s${n++}.png` })
    }
    await p.evaluate(() => scrollTo(0, 0))
    await p.waitForTimeout(800)
    const wy = await p.evaluate(() => document.getElementById('work').getBoundingClientRect().top + scrollY)
    await p.evaluate((v) => scrollTo(0, v), wy + (w > 900 ? 100 : 400))
    await p.waitForTimeout(1800)
    if (w > 900) await p.mouse.click(w / 2, h / 2)
    else await p.locator('#work button').first().click()
    await p.waitForTimeout(2400)
    await p.screenshot({ path: `D:/portfolio-v2/shots/${tag}${extra}-${w}-case.png` })
    await p.getByRole('button', { name: 'Engineer' }).last().click().catch(() => {})
    await p.waitForTimeout(1200)
    await p.screenshot({ path: `D:/portfolio-v2/shots/${tag}${extra}-${w}-case-eng.png` })
    console.log(w, H, n)
    await p.close()
  }
  await b.close()
})()

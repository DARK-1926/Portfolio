const { chromium } = require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core')
;(async () => {
  const b = await chromium.launch({ channel: 'chrome' })
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } })
    const errs = []; p.on('pageerror', e => errs.push(e.message))
    await p.goto('http://localhost:3007', { waitUntil: 'load' }); await p.waitForTimeout(4500)
    const [y, H] = await p.evaluate(() => { const e = document.getElementById('work'); return [e.getBoundingClientRect().top + scrollY, e.offsetHeight] })
    const fr = w > 900 ? [0.02, 0.2, 0.4, 0.6, 0.8, 0.97] : [0.05, 0.25, 0.5, 0.75, 0.95]
    let n = 0
    for (const f of fr) { await p.evaluate(v => scrollTo(0, v), Math.round(y + (H - h) * f)); await p.waitForTimeout(1400); await p.screenshot({ path: `D:/portfolio-v2/shots/v8w-${w}-${n++}.png` }) }
    console.log(w, H, errs)
    await p.close()
  }
  await b.close()
})()

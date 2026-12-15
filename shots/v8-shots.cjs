const { chromium } = require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core')
;(async () => {
  const b = await chromium.launch({ channel: 'chrome' })
  const extra = process.argv[2] || ''
  const only = process.argv[3] ? +process.argv[3] : 0
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    if (only && only !== w) continue
    const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: extra === 'rm' ? 'reduce' : 'no-preference' })
    const errs = []; p.on('pageerror', e => errs.push(e.message))
    await p.goto('http://localhost:3007', { waitUntil: 'load', timeout: 90000 })
    await p.waitForTimeout(700)
    await p.screenshot({ path: `D:/portfolio-v2/shots/v8${extra}-${w}-intro.png` })
    await p.waitForTimeout(4000)
    const H = await p.evaluate(() => document.documentElement.scrollHeight)
    // hero pin positions, then each section top +/- offsets for mid-cut frames
    const pos = [0, 0.5, 1.0, 1.5, 1.85, 2.0, 2.2].map(f => ['hero' + f, Math.round(h * f)])
    for (const id of ['intro', 'work', 'experience', 'also', 'recognition', 'stack', 'contact']) {
      const y = await p.evaluate(i => document.getElementById(i).getBoundingClientRect().top + scrollY, id)
      for (const [tag, f] of [['a', -0.7], ['b', -0.55], ['c', -0.4], ['d', -0.15], ['e', 0.25], ['f', 0.9]]) pos.push([`${id}-${tag}`, Math.max(0, Math.round(y + f * h))])
    }
    for (const [name, y] of pos) {
      await p.evaluate(v => scrollTo(0, v), y)
      await p.waitForTimeout(1300)
      await p.screenshot({ path: `D:/portfolio-v2/shots/v8${extra}-${w}-${name}.png` })
    }
    console.log(w, H, errs.slice(0, 3))
    await p.close()
  }
  await b.close()
})()

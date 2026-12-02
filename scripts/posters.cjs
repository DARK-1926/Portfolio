const { chromium } = require('D:/Harness Hackathons/tools/demo/node_modules/playwright-core')
const path = require('path')
;(async () => {
  const b = await chromium.launch({ channel: 'chrome' })
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
  const url = 'file:///' + path.join(__dirname, 'posters.html').replace(/\\/g, '/')
  await p.goto(url, { waitUntil: 'networkidle' }).catch(() => {})
  for (const slug of ['jobmatch', 'kerala', 'rtos', 'price']) {
    await p.evaluate((s) => {
      document.querySelectorAll('.p').forEach((e) => e.classList.toggle('on', e.id === s))
    }, slug)
    await p.evaluate(() => document.fonts.ready)
    await p.waitForTimeout(400)
    await p.screenshot({ path: `D:/portfolio-v2/public/work/${slug}.jpg`, type: 'jpeg', quality: 90 })
    console.log('ok', slug)
  }
  await b.close()
})()

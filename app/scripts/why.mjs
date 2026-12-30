// ‘왜 안 되지?’ 의 두 그림(안 될 때 · 고친 뒤)이 정말로 달라 보이는지 재요: node scripts/why.mjs [--only=css:why-margin-auto,html:why-…] [--webkit · --firefox]
// (개발 서버가 켜져 있어야 해요. JS 는 두 코드가 찍는 값이 다른지 data.test.ts 가 봐요)
// 달라진 점의 비율이 1% 가 안 되면 알려 줘요: 무엇이 고쳐졌는지 그림만 보고는 모르는 항목이에요
import { chromium, firefox, webkit } from 'playwright-core'

const args = process.argv.slice(2), has = (f) => args.includes('--' + f)
const BASE = args.find((a) => /^https?:/.test(a)) || 'http://localhost:5185/'
const only = args.find((a) => a.startsWith('--only='))?.slice(7).split(',')
const b = has('webkit') ? await webkit.launch() : has('firefox') ? await firefox.launch() : await chromium.launch({ channel: 'chrome' })
const page = await b.newPage({ viewport: { width: 1180, height: 1000 } }), sheet = await b.newPage()
await page.goto(BASE)
const list = (await page.evaluate(async () => {
  const { PLAN } = await import('/src/data/plan.ts'), d = await import('/src/data/index.ts')
  return ['html', 'css'].flatMap((l) => Object.values(PLAN[l]).flat().filter((id) => id.startsWith('why-') && d.byId(l, id)).map((id) => `${l}:${id}`))
})).filter((r) => !only || only.includes(r))
const same = []
for (const r of list) {
  const [l, id] = r.split(':')
  await page.goto(`${BASE}${l}/w/${id}`)
  await page.waitForSelector('.pair figure:nth-child(2)')
  await page.waitForTimeout(500)
  // 사파리 · 파이어폭스에서만 그림 대신 코드가 나오는 것도 있었어요 (두 쪽이 다 코드면 서로 달라서 그냥 지나가요)
  if (await page.locator('.pair .shot').count() < 2) { same.push(`${r} 그림 대신 코드가 나와요`); continue }
  const [x, y] = await Promise.all([0, 1].map((i) => page.locator('.pair figure').nth(i).locator('> :first-child').screenshot({ animations: 'disabled' }).then((s) => s.toString('base64'))))
  const pct = await sheet.evaluate(async (two) => {
    const [p, q] = await Promise.all(two.map(async (s) => {
      const img = new Image(); img.src = 'data:image/png;base64,' + s; await img.decode()
      const c = Object.assign(document.createElement('canvas'), { width: img.width, height: img.height }).getContext('2d'); c.drawImage(img, 0, 0)
      return c.getImageData(0, 0, img.width, img.height).data
    }))
    let n = 0
    for (let i = 0; i < p.length; i += 4) if (Math.abs(p[i] - q[i]) + Math.abs(p[i + 1] - q[i + 1]) + Math.abs(p[i + 2] - q[i + 2]) > 24) n++
    return n / (p.length / 4) * 100
  }, [x, y])
  if (pct < 1) same.push(`${r} ${pct.toFixed(2)}%`)
}
await b.close()
console.log(`두 그림을 견준 항목 ${list.length}개 · 거의 같아 보이는 것 ${same.length}개`)
same.forEach((s) => console.log('  ' + s))
process.exitCode = same.length ? 1 : 0

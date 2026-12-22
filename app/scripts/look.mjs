// 항목 몇 개의 목록 카드와 항목 화면을 사진으로 모아요: node scripts/look.mjs css:make-triangle,js:make-dice 나올폴더 [--cards] [--dark] [--phone] [--webkit · --firefox]
// (개발 서버가 켜져 있어야 해요. 새로 쓴 항목은 npm run light, JS 의 그림은 npm run pics 를 먼저 돌려요)
// 사진 한 장에 항목 넷씩: 왼쪽이 목록 카드, 오른쪽이 항목 화면의 앞부분이에요. cards.png 는 카드만 모은 것이고, --cards 는 이것만 찍어요
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { chromium, firefox, webkit } from 'playwright-core'

const args = process.argv.slice(2), has = (f) => args.includes('--' + f)
const BASE = args.find((a) => /^https?:/.test(a)) || 'http://localhost:5185/'
const [refs, out] = args.filter((a) => !a.startsWith('--') && !/^https?:/.test(a))
const phone = has('phone'), w = phone ? 390 : 1180, H = phone ? 1900 : 1500
mkdirSync(out, { recursive: true })
const b = has('webkit') ? await webkit.launch() : has('firefox') ? await firefox.launch() : await chromium.launch({ channel: 'chrome', args: ['--disable-features=IsolateSandboxedIframes'] }) // 이 기능을 끄지 않으면 실행 창이 사진에 빈칸으로 나와요
const page = await b.newPage({ viewport: { width: w, height: 900 }, colorScheme: has('dark') ? 'dark' : 'light' })
const errs = []
page.on('pageerror', (e) => errs.push(e.message))
await page.goto(BASE)
const list = await page.evaluate(async (refs) => {
  const d = await import('/src/data/index.ts'), plan = await import('/src/data/plan.ts')
  return refs.map((r) => { const [l, id] = r.split(':'), e = d.byId(l, id); return e && { l, id, name: e.name, f: plan.FAMILIES[l].find((f) => f.cats.includes(e.cat)).id } })
}, refs.split(','))
refs.split(',').forEach((r, i) => { if (!list[i]) console.log(`사전에 아직 없어요: ${r} (npm run light 를 돌렸는지 봐요)`) })
const uri = (buf) => `data:image/png;base64,${buf.toString('base64')}`
const shots = []
let at
for (const e of list.filter(Boolean)) {
  const fam = `${BASE}${e.l}?f=${e.f}`
  if (at !== fam) { await page.goto(fam); at = fam }
  const card = page.locator(`main a.card[href$="/${e.l}/w/${e.id}"]`).first()
  await card.scrollIntoViewIfNeeded({ timeout: 5000 }).catch(() => {})
  await page.waitForTimeout(350)
  shots.push({ ...e, card: await card.screenshot({ timeout: 5000 }).then(uri, () => '') })
}
await page.setViewportSize({ width: w, height: H }) // 실행 창은 화면 밖이면 사진에 빈칸으로 나와서, 창을 길게 둬요
for (const s of has('cards') ? [] : shots) {
  await page.goto(`${BASE}${s.l}/w/${s.id}`)
  await page.waitForTimeout(900)
  const h = await page.evaluate(() => document.querySelector('main').getBoundingClientRect().bottom + scrollY)
  s.page = uri(await page.screenshot({ clip: { x: 0, y: 0, width: w, height: Math.min(h, H) } }))
}
const sheet = await b.newPage({ viewport: { width: 1240, height: 800 } })
const put = async (file, body) => { await sheet.setContent(`<body style="margin:10px;background:#777;color:#fff;font:600 14px system-ui">${body}`); await sheet.waitForTimeout(200); await sheet.screenshot({ path: join(out, file), fullPage: true }) }
await put('cards.png', `<div style="display:grid;grid-template-columns:repeat(4,290px);gap:12px">${shots.map((s) => `<figure style="margin:0"><img style="width:100%;display:block" src="${s.card}">${s.id}</figure>`).join('')}</div>`)
for (let i = 0; i < shots.length && !has('cards'); i += 4) await put(`page-${i / 4 + 1}.png`, `<div style="display:grid;grid-template-columns:repeat(2,605px);gap:12px;align-items:start">${shots.slice(i, i + 4).map((s) => `<figure style="margin:0">${s.l}:${s.id}<img style="width:${phone ? 390 : 605}px;display:block" src="${s.page}"></figure>`).join('')}</div>`)
await b.close()
console.log(`사진 ${out}: cards.png${has('cards') ? '' : ' · page-1.png'}${shots.length > 4 && !has('cards') ? ` ~ page-${Math.ceil(shots.length / 4)}.png` : ''}`)
if (errs.length) { console.log(`사이트 오류 ${errs.length}개`); errs.slice(0, 5).forEach((e) => console.log('  ' + e)) }

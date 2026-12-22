// 오류 글 항목(kind: 'msg')의 틀린 코드를 세 브라우저에서 진짜로 돌려, 저마다 하는 말을 보여 줘요: node scripts/says.mjs msg-read-undefined …
// (개발 서버가 켜져 있어야 해요. id 를 안 적으면 모두 돌리고, 항목에 적힌 says 와 다른 것만 알려 줘요)
import { chromium, firefox, webkit } from 'playwright-core'

const BASE = process.argv.find((a) => /^https?:/.test(a)) || 'http://localhost:5185/'
const ids = process.argv.slice(2).filter((a) => a.startsWith('msg-'))
const found = {}
let list
for (const [i, [type, opt]] of [[chromium, { channel: 'chrome' }], [webkit], [firefox]].entries()) {
  const b = await type.launch(opt), page = await b.newPage()
  if (!list) {
    await page.goto(BASE)
    list = await page.evaluate(async () => { const d = await import('/src/data/index.ts'); await d.load('js'); return d.JS.filter((e) => e.kind === 'msg').map(({ id, html, css, bad, says, err, norun, manual, module }) => ({ id, html, css, bad, says, err, norun, manual, module })) })
    list = list.filter((e) => ids.length ? ids.includes(e.id) : !e.norun && !e.manual)
  }
  let now
  await page.route(BASE + 'says/**', (r) => r.fulfill(r.request().url().endsWith('.js') ? { contentType: 'text/javascript; charset=utf-8', body: now.bad } : { contentType: 'text/html; charset=utf-8', body: `<!doctype html><meta charset="utf-8"><base href="${BASE}ex/"><script>window.__all = []; addEventListener('error', (e) => __all.push(e.message)); addEventListener('unhandledrejection', (e) => __all.push(String(e.reason)))</script><style>${now.css ?? ''}</style><body>${now.html ?? ''}<script${now.module ? ' type="module"' : ''} src="${BASE}says/user.js"></script>` }))
  for (const e of list) {
    now = e
    const told = []
    const hear = (m) => m.type() === 'error' && told.push(m.text())
    page.on('console', hear)
    await page.goto(BASE + 'says/')
    await page.waitForTimeout(ids.length ? 700 : 250)
    // 앞에 붙는 Uncaught · Unhandled Promise Rejection 은 떼어요
    const all = [...(await page.evaluate(() => window.__all)), ...told].map((m) => m.replace(/^(Uncaught \(in promise\) |Uncaught |Unhandled Promise Rejection: )/, ''))
    ;(found[e.id] ??= [])[i] = all[0] ?? '(오류가 나지 않아요)'
    page.off('console', hear)
  }
  await b.close()
}
let off = 0
for (const e of list) {
  const bad = found[e.id].map((m, i) => (e.says?.[i] === m ? '' : '≠') + (e.err && !new RegExp(e.err, 'iu').test(m) ? ' err 가 못 알아봐요' : ''))
  if (!ids.length && bad.every((x) => !x)) continue
  off++
  console.log(`── ${e.id}`)
  found[e.id].forEach((m, i) => console.log(`${['크롬', '사파리', '파이어폭스'][i].padEnd(6)} ${m}${bad[i] ? `   ${bad[i]}${bad[i].startsWith('≠') ? ` 적힌 것: ${e.says?.[i]}` : ''}` : ''}`))
}
console.log(`오류 글 ${list.length}개 · 다른 것 ${off}개`)

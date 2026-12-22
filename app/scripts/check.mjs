// 자가 점검을 브라우저로 돌려요: npm run check (서버가 켜져 있어야 해요. 주소는 첫 인자, 기본 http://localhost:5185/)
// 사이트의 /check?auto 를 열고, 모든 예시 · CSS 무대 값 · 선택자 · 배우기 정답을 돌린 결과를 받아요.
// 고칠 것이 있으면 실패로 끝나요. 배우기 '처음 코드가 이미 통과'와, 사파리 · 파이어폭스가 아직 모르는 CSS 값은 알림만 해요 (값이 맞는지는 크롬으로 봐요).
import { chromium, firefox, webkit } from 'playwright-core'

const BASE = process.argv.find((a) => /^https?:/.test(a)) || 'http://localhost:5185/'
// --webkit 이면 사파리 엔진(WebKit)으로, --firefox 면 파이어폭스로 돌려요. 아니면 컴퓨터에 깔린 크롬을 써요 (Playwright 판과 상관없이 늘 돌아요)
const browser = process.argv.includes('--webkit') ? await webkit.launch() : process.argv.includes('--firefox') ? await firefox.launch() : await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch())
const page = await browser.newPage()
const pageErrors = []
// 사이트 자체의 오류만 모아요. 예시는 갇힌 창(iframe)에서 돌고, 그 가운데 '오류 글' 항목은 일부러 오류를 내요
await page.exposeFunction('siteError', (m) => pageErrors.push(m))
await page.addInitScript(() => { if (window === top) for (const k of ['error', 'unhandledrejection']) addEventListener(k, (e) => window.siteError(String(e.message ?? e.reason))) })
// --only=css:fill,js:map 이면 그 항목만 돌려요 (배우기는 건너뛰어요)
const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7)
await page.goto(BASE + 'check?auto' + (only ? '&only=' + encodeURIComponent(only) : ''))
await page.waitForFunction(() => window.__hcjCheck?.done, null, { timeout: 1_800_000, polling: 500 })
const res = await page.evaluate(() => window.__hcjCheck)
await browser.close()
const mild = (f) => f.kind.includes('처음') || (/--(webkit|firefox)/.test(process.argv.join()) && f.kind === 'CSS 무대 값')
const hard = res.fails.filter((f) => !mild(f)), soft = res.fails.filter(mild)
console.log(`자가 점검: ${res.total}개 돌림 · 고칠 것 ${hard.length}개 · 알림 ${soft.length}개`)
for (const f of hard) console.log(`  ✗ [${f.kind}] ${f.what} — ${f.why}`)
for (const f of soft) console.log(`  △ [${f.kind}] ${f.what} — ${f.why}`)
if (pageErrors.length) { console.log(`사이트 오류 ${pageErrors.length}개`); for (const e of pageErrors.slice(0, 10)) console.log('  ' + e) }
if (!res.total) console.log(only ? '--only 에 맞는 항목이 하나도 없어요. id 를 다시 봐 주세요 (예: --only=css:fill,js:map)' : '아무것도 돌지 않았어요. /check 화면을 열어 봐 주세요')
process.exit(hard.length || pageErrors.length || !res.total ? 1 : 0)

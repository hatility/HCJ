// 화면 사진 찍기: npm run stills (개발 서버가 켜져 있어야 해요. 주소는 첫 인자, 기본 http://localhost:5185/)
// 결과: 개발/사진/<버전>/<화면>-<폭>.png  · 페이지 오류가 있으면 끝에 모아 보여 줘요
import { chromium, webkit } from 'playwright-core'
import { mkdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const args = process.argv.slice(2)
const BASE = args.find((a) => /^https?:/.test(a)) || 'http://localhost:5185/'
const ONLY = args.filter((a) => !/^https?:/.test(a) && !a.startsWith('--'))
const DARK = args.includes('--dark')
const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
// --to=폴더이름 이면 개발/사진/<폴더이름>/ 에 따로 모아요 (작업 단계별 사진)
const TO = args.find((a) => a.startsWith('--to='))?.slice(5)
const OUT = fileURLToPath(new URL(`../../사진/${TO ?? version}/`, import.meta.url))
const SHOTS = [
  ['home', ''], ['html', 'html'], ['html-button', 'html/w/button'], ['html-map', 'html?f=frame'],
  ['css', 'css'], ['css-radius', 'css/w/border-radius'], ['css-sel', 'css/w/nth-child'], ['css-pro', 'css', 'pro'], ['make', 'css?f=make'], ['vs', 'css/w/vs-flex-grid'], ['why', 'css/w/why-z-index'],
  ['js', 'js'], ['js-map', 'js/w/array-map'], ['js-event', 'js/w/add-event-listener'], ['msg', 'js/w/msg-cors'],
  ['learn', 'html/learn'], ['learn-1', 'html/learn/1'], ['learn-css', 'css/learn/7'], ['learn-js', 'js/learn/10'], ['level', 'js/level'], ['level-q', 'js/level', 'quiz'],
  ['sass-list', 'css/sass'], ['sass', 'css/sass/mixin'], ['sass-err', 'css/sass/err-scope'], ['tools-outline', 'html/tools/outline'], ['tools-color', 'css/tools/color'], ['tools-regex', 'js/tools/regex'],
  ['play', 'play'], ['find', '', 'find'], ['part', 'css?f=layout'], ['mine', 'mine'], ['about', 'about'],
].filter(([n]) => !ONLY.length || ONLY.includes(n))
const SIZES = args.includes('--pc') ? [[1440, 900]] : args.includes('--m') ? [[390, 844]] : [[1440, 900], [390, 844]]

mkdirSync(OUT, { recursive: true })
// --webkit 이면 사파리 엔진(WebKit)으로 돌려요. 아니면 컴퓨터에 깔린 크롬을 써요 (Playwright 판과 상관없이 늘 돌아요)
// 크롬은 실행 창(갇힌 iframe)을 따로 떼어 그리는데, 두 배 화면을 흉내 내면 그 창이 반쪽만 그려져요. 사진을 찍을 때만 떼지 않게 해요
const opt = { args: ['--disable-features=IsolateSandboxedIframes'] }
const browser = process.argv.includes('--webkit') ? await webkit.launch() : await chromium.launch({ channel: 'chrome', ...opt }).catch(() => chromium.launch(opt))
const errors = []
for (const [w, h] of SIZES) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, colorScheme: DARK ? 'dark' : 'light' })
  for (const [name, path, act] of SHOTS) {
    const page = await ctx.newPage()
    page.on('pageerror', (e) => errors.push(`${name}-${w}: ${e.message}`))
    page.on('console', (m) => { if (m.type() === 'error' && !/favicon|ERR_|Failed to load resource/.test(m.text())) errors.push(`${name}-${w} (console): ${m.text()}`) })
    await page.addInitScript(([level, theme]) => { try { localStorage.setItem('hcj', JSON.stringify({ ...JSON.parse(localStorage.getItem('hcj') ?? '{}'), level, theme })) } catch { /* 갇힌 실행 창 안에서는 건너뛰어요 */ } }, [act === 'pro' ? 'pro' : 'easy', DARK ? 'dark' : 'light'])
    await page.goto(BASE + path)
    await page.waitForTimeout(900)
    if (act === 'quiz') { await page.getByRole('button', { name: /시작/ }).click().catch(() => {}); await page.waitForTimeout(300); await page.locator('.pick').first().click().catch(() => {}) }
    if (act === 'find') { await page.keyboard.press('Meta+k'); await page.keyboard.type('둥글') }
    await page.waitForTimeout(900)
    await page.screenshot({ path: `${OUT}${name}-${w}${DARK ? '-dark' : ''}.png` })
    await page.close()
  }
  await ctx.close()
}
await browser.close()
console.log(`→ ${OUT} (${SHOTS.length * SIZES.length}장)`)
if (errors.length) { console.log(`페이지 오류 ${errors.length}개:`); for (const e of errors.slice(0, 40)) console.log('  ' + e) }

// 화면 점검: node scripts/probe.mjs [주소] — 개발 서버가 켜져 있어야 해요.
// 화면 크기 넷 × 주요 화면마다: 오류, 가로로 넘침, 꽉 채우는 화면인데 페이지가 굴러가는지, 스크롤한 뒤 겹치는 것(위에 붙는 요소가 내용을 가리는지)
// 스크롤한 모습은 개발/사진/점검/ 에 찍어요.
import { chromium, firefox, webkit } from 'playwright-core'
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const BASE = process.argv.find((a) => /^https?:/.test(a)) || 'http://localhost:5185/'
const OUT = fileURLToPath(new URL('../../사진/점검/', import.meta.url))
mkdirSync(OUT, { recursive: true })
const ROUTES = ['', 'html', 'html?f=frame', 'html/w/button', 'html/w/table', 'css', 'css?f=all', 'css/w/border-radius', 'css/w/nth-child', 'css/w/at-media', 'css/sass', 'css/sass/mixin', 'css/sass/err-scope', 'js', 'js?f=value', 'js/w/array-map', 'js/w/add-event-listener',
  'html/learn', 'html/learn/5', 'css/learn/7', 'js/learn/10', 'js/level', 'html/tools/outline', 'css/tools/color', 'css/tools/spec', 'js/tools/regex', 'js/tools/json', 'play', 'mine', 'about', 'check', 'nope']
const SIZES = [[1440, 900], [1024, 768], [768, 1024], [390, 844]]
const problems = []
// --webkit 이면 사파리 엔진(WebKit)으로, --firefox 면 파이어폭스로 돌려요. 아니면 컴퓨터에 깔린 크롬을 써요 (Playwright 판과 상관없이 늘 돌아요)
const browser = process.argv.includes('--webkit') ? await webkit.launch() : process.argv.includes('--firefox') ? await firefox.launch() : await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch())
for (const [w, h] of SIZES) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } })
  for (const route of ROUTES) {
    const page = await ctx.newPage()
    const tag = `/${route} @${w}`
    page.on('pageerror', (e) => problems.push(`${tag} 오류: ${e.message}`))
    page.on('console', (m) => { if (m.type() === 'error' && !/favicon|Failed to load resource/.test(m.text())) problems.push(`${tag} 콘솔: ${m.text().slice(0, 160)}`) })
    await page.addInitScript(() => { try { localStorage.setItem('hcj', JSON.stringify({ level: 'easy', theme: 'light' })) } catch {} })
    await page.goto(BASE + route)
    await page.waitForTimeout(1300)
    const r = await page.evaluate(() => {
      const out = []
      const doc = document.scrollingElement
      if (doc.scrollWidth > innerWidth + 1) {
        const wide = [...document.querySelectorAll('body *')].filter((el) => el.getBoundingClientRect().right > innerWidth + 1 && getComputedStyle(el).position !== 'fixed' && !el.closest('.frame-off, .pal-back')).slice(0, 4).map((el) => el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ').join('.') : ''))
        out.push(`가로로 넘쳐요 (${doc.scrollWidth} > ${innerWidth}): ${wide.join(', ')}`)
      }
      const fill = document.querySelector('.app')?.dataset.fill
      const bigEnough = (fill === 'learn' ? 1024 : 900) <= innerWidth
      if (fill && bigEnough && doc.scrollHeight > innerHeight + 2) out.push(`꽉 채우는 화면인데 페이지가 ${doc.scrollHeight - innerHeight}px 더 굴러가요`)
      // 스크롤되는 칸들을 끝까지 굴려 보고, 위에 붙는 요소가 다른 글자와 겹치는지 봐요
      const scrollers = [...document.querySelectorAll('.pane, .console, .pal-list, .gallery-pane')].filter((el) => el.scrollHeight > el.clientHeight + 4)
      for (const s of scrollers) s.scrollTop = s.scrollHeight * 0.55
      window.scrollTo(0, doc.scrollHeight * 0.55)
      return { out, scrollers: scrollers.map((s) => s.className.split(' ')[0]) }
    })
    for (const o of r.out) problems.push(`${tag} ${o}`)
    await page.waitForTimeout(400)
    // 위에 붙는 것(sticky · fixed)이 다른 내용과 겹치는지: 붙는 요소의 바탕이 비치거나, 붙는 요소 아래에 글자가 보이는지
    const overlap = await page.evaluate(() => {
      const out = []
      const stickies = [...document.querySelectorAll('*')].filter((el) => { const p = getComputedStyle(el).position; return (p === 'sticky' || p === 'fixed') && el.offsetParent !== null && !el.closest('.pal-back, .snack, .frame-off') })
      for (const el of stickies) {
        const cs = getComputedStyle(el)
        const bg = cs.backgroundColor
        const transparent = bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent'
        const r = el.getBoundingClientRect()
        if (r.height < 4 || r.width < 4) continue
        if (transparent && cs.position === 'sticky') out.push(`붙는 요소의 바탕이 투명해서 아래 글이 비쳐요: ${el.tagName.toLowerCase()}.${String(el.className).split(' ').join('.')}`)
        // 붙는 요소와 같은 자리에 있는 다른 붙는 요소
        for (const o of stickies) {
          if (o === el || el.contains(o) || o.contains(el)) continue
          const q = o.getBoundingClientRect()
          const ov = Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top)
          const ovx = Math.min(r.right, q.right) - Math.max(r.left, q.left)
          if (!(ov > 6 && ovx > 6 && getComputedStyle(o).position === 'sticky' && cs.position === 'sticky')) continue
          // 자리만 겹치는 것(아래로 스크롤되어 들어간 것)은 괜찮아요. 겹친 곳 가운데에서 실제로 위에 보이는 것이 위 줄이 아니면 문제예요
          const x = (Math.max(r.left, q.left) + Math.min(r.right, q.right)) / 2, y = (Math.max(r.top, q.top) + Math.min(r.bottom, q.bottom)) / 2
          const topEl = document.elementFromPoint(x, y)
          const header = el.classList.contains('top') ? el : o.classList.contains('top') ? o : null
          if (header && topEl && !header.contains(topEl)) out.push(`위 줄 위로 다른 것이 겹쳐 그려져요: ${topEl.tagName.toLowerCase()}.${String(topEl.className).split(' ').join('.')}`)
          if (!header && topEl) out.push(`붙는 요소 둘이 겹쳐요: ${el.className} ↔ ${o.className}`)
        }
      }
      return [...new Set(out)]
    })
    for (const o of overlap) problems.push(`${tag} ${o}`)
    const name = route.replace(/[/?=]+/g, '_') || 'home'
    await page.screenshot({ path: `${OUT}${name}@${w}.png` })
    await page.close()
  }
  await ctx.close()
}
await browser.close()
console.log(`점검한 화면 ${ROUTES.length * SIZES.length}개 · 문제 ${problems.length}개 → 사진 ${OUT}`)
for (const p of problems) console.log('  ' + p)

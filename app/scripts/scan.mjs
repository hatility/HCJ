// 사전의 모든 항목을 하나씩 열어 가로 넘침 · 제 칸을 넘은 글 · 눌린 글 · 지나치게 높은 단추 · 사이트 오류를 찾아요 (너비마다 10분쯤).
// node scripts/scan.mjs [주소] [--webkit | --firefox] [너비,너비]   기본은 http://localhost:5185/ 와 1280,820,390
// probe.mjs 는 화면 몇 곳만 깊게 봐요. 이것은 얕게 모두 봐서, 값이 유난히 긴 항목에서만 깨지는 일을 잡아요
import { readFileSync } from 'node:fs'
import { chromium, firefox, webkit } from 'playwright-core'
const ALL = JSON.parse(readFileSync(new URL('../src/data/light.json', import.meta.url), 'utf8'))
const BASE = process.argv.find((a) => /^https?:/.test(a)) || 'http://localhost:5185/'
const WEBKIT = process.argv.includes('--webkit')
const b = WEBKIT ? await webkit.launch() : process.argv.includes('--firefox') ? await firefox.launch() : await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch())
const widths = (process.argv.find((a) => /^\d+(,\d+)*$/.test(a)) ?? '1280,820,390').split(',').map(Number)
let total = 0
for (const w of widths) {
  const p = await (await b.newContext({ viewport: { width: w, height: 900 } })).newPage()
  // 사이트 자체의 오류만 모아요. '오류 글' 항목의 예시는 갇힌 창(iframe)에서 일부러 오류를 내요
  const errs = []
  await p.exposeFunction('siteError', (m) => errs.push(m))
  await p.addInitScript(() => { if (window === top) for (const k of ['error', 'unhandledrejection']) addEventListener(k, (e) => window.siteError(String(e.message ?? e.reason))) })
  const bad = new Map()
  let n = 0
  for (const l of ['html', 'css', 'js']) {
    await p.goto(BASE + l + '?f=all'); await p.waitForTimeout(900)
    const ids = await p.evaluate((l) => [...new Set([...document.querySelectorAll(`a[href^="/${l}/w/"]`)].map((a) => decodeURIComponent(a.getAttribute('href').split('/').pop())))], l)
    if (ids.length !== ALL[l].length) { console.log(`  ✗ ${l} 목록에서 ${ids.length}개를 찾았어요. 사전에는 ${ALL[l].length}개예요`); total++ }
    for (const id of ids) {
      // 사이트 안의 링크를 누른 것처럼 옮겨요. 사파리는 10초에 100번 넘게 주소를 고치면 막아요.
      // 실행 창이 있는 항목은 두 번씩 써서(주소 옮기기 · 창 안의 주소 지우기) 천천히 가요
      await p.evaluate((h) => { const a = document.createElement('a'); a.href = h; document.body.append(a); a.click(); a.remove() }, `/${l}/w/${id}`)
      await p.waitForTimeout(WEBKIT ? 215 : 90)
      // 그 항목의 글까지 다 그려졌을 때 봐요 (본문은 파일마다 나눠 받아요)
      await p.waitForFunction((h) => location.pathname === h && document.querySelector('article.detail') && !document.querySelector('#doc .boot'), `/${l}/w/${id}`, { timeout: 8000 }).catch(() => bad.set(`${l}:${id}`, ['글이 나오지 않아요']))
      n++
      const r = await p.evaluate(() => {
        const out = [], W = document.documentElement.clientWidth
        if (document.documentElement.scrollWidth > W + 1) out.push(`페이지가 옆으로 넘쳐요 (${document.documentElement.scrollWidth} > ${W})`)
        const root = document.querySelector('article.detail')
        if (!root) return ['상세 화면이 없어요']
        // 스크롤 칸 안은 빼고, 화면 밖으로 나간 것
        const inScroll = (el) => { for (let x = el.parentElement; x && x !== root; x = x.parentElement) { const o = getComputedStyle(x); if (/(auto|scroll|hidden|clip)/.test(o.overflowX)) return true } return false }
        for (const el of root.querySelectorAll('*')) {
          const q = el.getBoundingClientRect()
          if (!q.width || !q.height) continue
          if (q.right > W + 1 && !inScroll(el)) { out.push(`밖으로 나감 ${el.tagName}.${el.className} ${Math.round(q.right)}`); break }
        }
        // 제 칸보다 길어서 옆 칸 위로 겹치거나 카드 밖으로 나간 글
        for (const el of root.querySelectorAll('td, th, dt, dd, li, p')) if (el.clientWidth && el.scrollWidth - el.clientWidth > 8 && getComputedStyle(el).overflowX === 'visible' && !el.closest('.stage, .card-pic, .js-pic')) { out.push(`칸을 넘은 글 ${el.tagName} ${el.scrollWidth - el.clientWidth}px ‹${el.textContent.trim().slice(0, 30)}›`); break }
        for (const el of root.querySelectorAll('button, a')) if (el.getBoundingClientRect().height > 200) { out.push(`너무 높은 단추 ${el.className} ${Math.round(el.getBoundingClientRect().height)}px`); break }
        for (const el of root.querySelectorAll('p, li, dd, span, small')) { const q = el.getBoundingClientRect(); if (q.width > 0 && q.width < 40 && q.height > 90 && el.textContent.trim().length > 12) { out.push(`눌린 글 ${el.tagName}.${el.className} ${Math.round(q.width)}×${Math.round(q.height)}`); break } }
        return out
      })
      if (r.length) bad.set(`${l}:${id}`, r)
    }
  }
  console.log(`너비 ${w}: ${n}개 봄 · 문제 ${bad.size}개 · 사이트 오류 ${errs.length}개`)
  for (const [k, v] of bad) console.log('  ✗', k, '—', v.join(' / '))
  for (const e of new Set(errs)) console.log('  !', e)
  total += bad.size + errs.length
  await p.context().close()
}
await b.close()
process.exit(total ? 1 : 0)

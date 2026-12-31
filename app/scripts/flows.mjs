// 사용 흐름 점검: node scripts/flows.mjs [주소] — 개발 서버가 켜져 있어야 해요.
// 사람이 하듯 눌러 보고 적어 보며, 기대한 결과가 나오는지 확인해요. 실패하면 사진을 개발/사진/점검/흐름-*.png 로 남겨요.
import { chromium, firefox, webkit } from 'playwright-core'
import { fileURLToPath } from 'node:url'

const BASE = process.argv.find((a) => /^https?:/.test(a)) || 'http://localhost:5185/'
const SHOT = fileURLToPath(new URL('../../사진/점검/', import.meta.url))
const W = process.argv.includes('--m') ? [390, 844] : [1440, 900]
const results = []
// --webkit 이면 사파리 엔진(WebKit)으로, --firefox 면 파이어폭스로 돌려요. 아니면 컴퓨터에 깔린 크롬을 써요 (Playwright 판과 상관없이 늘 돌아요)
const browser = process.argv.includes('--webkit') ? await webkit.launch() : process.argv.includes('--firefox') ? await firefox.launch() : await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch())
const WEBKIT = process.argv.includes('--webkit')
// WebKit · 파이어폭스는 클립보드 권한 설정을 받지 않아요
const FIREFOX = process.argv.includes('--firefox'), CHROME = !WEBKIT && !FIREFOX
const ctx = await browser.newContext({ viewport: { width: W[0], height: W[1] }, permissions: CHROME ? ['clipboard-read', 'clipboard-write'] : [] })
const errors = []
// 사이트 자체의 오류만 모아요. 예시는 갇힌 창(iframe)에서 돌고, 일부러 오류를 내는 것도 있어요
let now = ''
await ctx.exposeFunction('siteError', (m) => errors.push(`${now}: ${m}`))
await ctx.addInitScript(() => { if (window === top) for (const k of ['error', 'unhandledrejection']) addEventListener(k, (e) => window.siteError(String(e.message ?? e.reason))) })
// 화면의 글에는 줄이 어색한 데서 끊기지 않게 넣은 '끊지 않는 빈칸'과 보이지 않는 이음 글자가 있어요 (lib/prose.ts 의 tidy). 글을 견줄 때는 보통 글로 읽어요
{
  const plain = (v) => (typeof v === 'string' ? v.replace(/\u00a0/g, ' ').replace(/\u2060/g, '') : Array.isArray(v) ? v.map(plain) : v)
  const first = await ctx.newPage(), proto = Object.getPrototypeOf(first.locator('body'))
  for (const name of ['innerText', 'textContent', 'allInnerTexts', 'allTextContents']) { const real = proto[name]; proto[name] = async function (...args) { return plain(await real.apply(this, args)) } }
  await first.close()
}

/** --only=글자 이면 이름에 그 글자가 든 흐름만 돌려요 */
const ONLY = process.argv.find((a) => a.startsWith('--only='))?.slice(7) ?? ''
async function flow(name, fn, { noisy = false } = {}) {
  if (!name.includes(ONLY)) return
  now = name
  const page = await ctx.newPage()
  // noisy 한 흐름(모든 예시를 돌리는 자가 점검)은 예시가 일부러 적은 없는 파일 · 없는 서버 탓에 콘솔이 시끄러워서 듣지 않아요
  page.on('console', (m) => { if (!noisy && m.type() === 'error' && !/favicon|Failed to load resource|downloadable font: download failed/.test(m.text())) errors.push(`${name} (콘솔): ${m.text().slice(0, 160)}`) })
  await page.addInitScript(() => { try { if (!sessionStorage.getItem('hcj-flow')) { localStorage.clear(); sessionStorage.setItem('hcj-flow', '1') } } catch {} })
  // 흐름이 글을 돌려주면 이 브라우저에서는 보지 않은 것이에요. 통과와 섞이지 않게 따로 적어요
  try { const skip = await fn(page); results.push(skip ? `– ${name} (안 봤어요: ${skip})` : `✓ ${name}`) }
  catch (e) { results.push(`✗ ${name} — ${String(e.message).split('\n')[0]}`); await page.screenshot({ path: `${SHOT}흐름-${name.replace(/[^\w가-힣]+/g, '-')}.png` }).catch(() => {}) }
  await page.close()
}
const expectTrue = (ok, msg) => { if (!ok) throw new Error(msg) }
/** 실행 창 안의 글자 (갇힌 창이라 프레임으로 읽어요) */
async function frameText(page, sel = 'body') {
  for (let i = 0; i < 30; i++) {
    for (const f of page.frames()) {
      if (!f.url().includes('run.html')) continue
      const t = await f.locator(sel).first().textContent({ timeout: 300 }).catch(() => null)
      if (t !== null) return t
    }
    await page.waitForTimeout(200)
  }
  return null
}
async function typeInEditor(page, editorIndex, text, { replace = true } = {}) {
  const ed = page.locator('.cm-content').nth(editorIndex)
  await ed.click()
  if (replace) { await page.keyboard.press(process.platform === 'darwin' ? 'Meta+A' : 'Control+A'); await page.keyboard.press('Backspace') }
  if (text) await page.keyboard.insertText(text) // 파이어폭스는 빈 글자를 넣으라고 하면 오류를 내요
}
/** 기록(localStorage 'hcj')을 이 값으로 두고 시작해요. 새로 고쳐도 다시 덮지 않아요 */
const withPrefs = (page, prefs) => page.addInitScript((v) => { if (window.top === window && !sessionStorage.getItem('hcj-seed')) { localStorage.setItem('hcj', v); sessionStorage.setItem('hcj-seed', '1') } }, JSON.stringify({ v: 1, ...prefs }))
const prefs = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('hcj') || '{}'))
/** 사이트 안의 링크를 누른 것처럼 옮겨요: 페이지를 새로 받지 않고 화면만 바뀌어요 (page.goto 는 새로 받아요) */
const open = async (page, href, wait = 700) => { await page.evaluate((h) => { const a = document.createElement('a'); a.href = h; document.body.append(a); a.click(); a.remove() }, href); await page.waitForTimeout(wait) }
/** 초점이 있는 항목의 제목 (항목이 아니면 초점이 있는 요소의 id) */
const title = (page) => page.evaluate(() => document.activeElement?.closest('article')?.querySelector('.dh-title')?.textContent ?? document.activeElement?.id ?? '')
const editorText = (page, i = 0) => page.locator('.cm-content').nth(i).innerText()

await flow('찾기 창으로 항목 열기', async (page) => {
  await page.goto(BASE + '')
  await page.waitForTimeout(500)
  await page.keyboard.press('Meta+k')
  await page.keyboard.type('둥글')
  await page.waitForTimeout(200)
  await page.keyboard.press('Enter')
  await page.waitForTimeout(600)
  expectTrue(page.url().endsWith('/css/w/border-radius'), `주소가 ${page.url()}`)
  expectTrue(await page.locator('.dh-title code').first().textContent() === 'border-radius', '제목이 border-radius 가 아니에요')
})

await flow('찾기: 오타가 나도 비슷한 말로 찾아 주고, 맞는 말에는 그 안내가 없어요', async (page) => {
  await page.goto(BASE + '')
  await page.waitForTimeout(500)
  await page.keyboard.press('Meta+k')
  await page.keyboard.type('boder-radius')
  await page.waitForTimeout(400)
  expectTrue(/비슷한 말로 찾았어요: border-radius/.test(await page.locator('.pal-h').textContent()), '무슨 말로 찾았는지 찾기 창이 알려 주지 않아요')
  expectTrue(await page.locator('.pal-item code').first().textContent() === 'border-radius', 'border-radius 가 첫째가 아니에요')
  // 이름이 아주 긴 항목(네 모서리)도 같이 나와요: 언어 꼬리표가 눌리거나, 줄 밖으로 나가거나, 이름이 잘리지 않아야 해요
  const odd = await page.locator('.pal-item').evaluateAll((rows) => rows.filter((r) => r.querySelector('.see-lang').offsetHeight > 26 || [...r.querySelectorAll('*')].some((c) => c.getBoundingClientRect().right > r.getBoundingClientRect().right + 1 || (c.clientWidth && c.scrollWidth > c.clientWidth + 1))).length)
  expectTrue(await page.locator('.pal-item').count() > 1 && odd === 0, `모양이 깨진 줄이 ${odd}개예요`)
  await page.locator('.pal input').fill('border-radius')
  await page.waitForTimeout(400)
  expectTrue(await page.locator('.pal-h').count() === 0, '맞는 말인데 비슷한 것이라고 해요')
  // 한영 키를 안 바꾸고 쳐도, 코드 조각을 붙여 넣어도 찾아요
  for (const [q, want] of [['ㅎ메', 'gap'], ['document.getElementById("box")', 'getElementById()']]) {
    await page.locator('.pal input').fill(q)
    await page.waitForTimeout(400)
    expectTrue(await page.locator('.pal-item code').first().textContent() === want, `'${q}' 로 ${want} 가 첫째가 아니에요`)
  }
  await page.goto(BASE + 'css')
  await page.waitForTimeout(700)
  await page.locator('.band input').fill('juctify-contnet')
  await page.waitForTimeout(600)
  expectTrue(await page.locator('.shelf-h h2').textContent() === '비슷한 것', `목차의 제목이 ${await page.locator('.shelf-h h2').textContent()}`)
  expectTrue(/justify-content/.test(await page.locator('.cards li').first().textContent()), 'justify-content 가 첫째가 아니에요')
})

await flow('HTML 예시를 고치면 미리보기가 바뀌어요', async (page) => {
  await page.goto(BASE + 'html/w/button')
  await page.waitForTimeout(1200)
  await typeInEditor(page, 0, '<button type="button">고친 단추</button>')
  await page.waitForTimeout(1500)
  const t = await frameText(page, 'button')
  expectTrue(t === '고친 단추', `미리보기의 단추 글자가 ${JSON.stringify(t)}`)
})

await flow('무대에서 고른 값의 항목으로 가요', async (page) => {
  await page.goto(BASE + 'css/w/display'); await page.waitForTimeout(900)
  // 따로 쓴 항목이 있는 값을 고를 때만 단추가 나와요
  await page.locator('.val', { has: page.locator('code', { hasText: /^none$/ }) }).click()
  await page.getByRole('link', { name: '이 값 자세히' }).click(); await page.waitForTimeout(500)
  expectTrue(page.url().endsWith('/css/w/display-none'), '고른 값의 항목으로 가지 않아요: ' + page.url())
  expectTrue(!(await page.getByRole('link', { name: '이 값 자세히' }).count()), '자기 항목에서도 단추가 나와요')
  await page.locator('.val-in input').fill('inherit'); await page.waitForTimeout(200)
  expectTrue(!(await page.getByRole('link', { name: '이 값 자세히' }).count()), '항목이 없는 값에도 단추가 나와요')
})
await flow('CSS 값을 누르면 규칙이 바뀌어요', async (page) => {
  await page.goto(BASE + 'css/w/border-radius')
  await page.waitForTimeout(800)
  await page.locator('.val').nth(2).click()
  await page.waitForTimeout(200)
  const rule = await page.locator('.rule .pre').textContent()
  const v = await page.locator('.val').nth(2).locator('code').textContent()
  expectTrue(rule.includes(`border-radius: ${v};`), `규칙에 ${v} 가 없어요: ${rule}`)
  await page.locator('.val-in input').fill('nope')
  await page.waitForTimeout(200)
  expectTrue(await page.locator('.field-err').count() === 1, '틀린 값을 적어도 알려 주지 않아요')
})

await flow('선택자를 고치면 개수가 바뀌어요', async (page) => {
  await page.goto(BASE + 'css/w/sel-class')
  await page.waitForTimeout(800)
  const before = await page.locator('.sel-count').textContent()
  await page.locator('.val-in input').fill('p')
  await page.waitForTimeout(300)
  const after = await page.locator('.sel-count').textContent()
  expectTrue(before !== after && /개/.test(after), `개수 글이 ${before} → ${after}`)
  await page.locator('.val-in input').fill('h3, h4, p')
  await page.waitForTimeout(300)
  expectTrue(await page.locator('.field-err').count() === 0, '선택자 목록을 틀렸다고 해요')
})

await flow('무대 안 링크는 사이트 주소를 바꾸지 않아요', async (page) => {
  await page.goto(BASE + 'css/w/link')
  await page.waitForTimeout(900)
  const before = page.url()
  await page.locator('.sel-stage a').first().click()
  await page.waitForTimeout(400)
  expectTrue(page.url() === before, `주소가 ${page.url()} 로 바뀌었어요`)
})

await flow(':hover 무대는 마우스를 올리면 세요', async (page) => {
  await page.goto(BASE + 'css/w/hover')
  await page.waitForTimeout(900)
  const first = await page.locator('.sel-count').textContent()
  expectTrue(/만지면/.test(first), `처음 안내가 ${first}`)
  const target = page.locator('.sel-stage .stage-root button').first()
  await target.hover()
  await page.waitForTimeout(300)
  const after = await page.locator('.sel-count').textContent()
  expectTrue(/개를 골랐어요/.test(after), `마우스를 올린 뒤에도 ${after}`)
})

await flow('무대의 굴리는 상자는 키보드로도 굴러요', async (page) => {
  await page.goto(BASE + 'css/w/overflow-auto')
  const [fits, long] = [0, 1].map((i) => page.locator('.stage:not([inert]) .stage-root ul.box').nth(i))
  await long.focus()
  // Playwright 의 WebKit 은 화살표로는 쪽 전체도 굴리지 않아요. PageDown 으로 봐요
  await page.keyboard.press('PageDown')
  await page.waitForTimeout(500)
  const at = await long.evaluate((x) => x.scrollTop)
  expectTrue(at > 0, `PageDown 을 눌러도 ${at}px 이에요`)
  expectTrue(await fits.evaluate((x) => x.tabIndex) < 0, '안 넘친 상자까지 초점을 받아요')
})

await flow('JS 예시가 돌아 콘솔에 찍혀요', async (page) => {
  await page.goto(BASE + 'js/w/array-map')
  // 여러 검사가 한꺼번에 돌 때는 예시가 늦게 돌기도 해요. 5초까지 기다려요
  let n = 0
  for (let i = 0; i < 10 && n < 2; i++) { await page.waitForTimeout(500); n = await page.locator('.console .cl').count() }
  expectTrue(n >= 2, `콘솔 줄이 ${n}개`)
  await typeInEditor(page, 0, "console.log('안녕', [1, 2]);")
  await page.keyboard.press('Meta+Enter')
  await page.waitForTimeout(1200)
  const t = await page.locator('.console .cl-text').first().textContent()
  expectTrue(t === "안녕 [1, 2]", `콘솔이 ${JSON.stringify(t)}`)
})

await flow('JS 오류를 쉬운 말로 풀고 줄로 가요', async (page) => {
  await page.goto(BASE + 'js/w/array-map')
  await page.waitForTimeout(1200)
  await typeInEditor(page, 0, 'const a = 1;\nconsole.log(b);')
  await page.keyboard.press('Meta+Enter')
  await page.waitForTimeout(1200)
  expectTrue(await page.locator('.cl-hint').count() >= 1, '오류 풀이가 없어요')
  const line = await page.locator('.cl-line').first().textContent()
  expectTrue(line.includes('2'), `오류 줄이 ${line}`)
})

await flow('끝나지 않는 반복을 멈춰요', async (page) => {
  await page.goto(BASE + 'js/w/array-map')
  await page.waitForTimeout(1200)
  await typeInEditor(page, 0, 'let i = 0;\nwhile (true) { i++ }\nconsole.log(i);')
  await page.keyboard.press('Meta+Enter')
  await page.locator('.console').getByText(/반복이 너무 오래/).first().waitFor({ timeout: 9000 }).catch(() => {})
  const t = (await page.locator('.console').textContent()) ?? ''
  expectTrue(/반복이 너무 오래/.test(t), `멈췄다는 말이 없어요: ${t.slice(0, 80)}`)
})

await flow('배우기: 정답을 넣으면 단계를 끝내요', async (page) => {
  await page.goto(BASE + 'html/learn/1')
  await page.waitForTimeout(1500)
  await page.getByRole('button', { name: /정답 보기/ }).click()
  await page.getByRole('button', { name: /정답을 편집기에 넣기/ }).click()
  await page.waitForTimeout(3000)
  expectTrue(await page.locator('.lt-done').count() === 1, '끝냈다는 표시가 없어요')
  await page.goto(BASE + 'html/learn')
  await page.waitForTimeout(600)
  expectTrue(await page.locator('.lesson.done').count() >= 1, '목록에 끝낸 표시가 없어요')
})

await flow('배우기: 검사가 보이는 화면을 건드리지 않아요', async (page) => {
  await page.goto(BASE + 'js/learn/10')
  await page.waitForTimeout(3000)
  const t = await frameText(page, '#out')
  expectTrue(t !== null && t.trim() === '0', `보이는 화면의 #out 이 ${JSON.stringify(t)}`)
})

await flow('수준 알아보기를 끝까지', async (page) => {
  await page.goto(BASE + 'html/level')
  await page.getByRole('button', { name: /시작/ }).click()
  for (let i = 0; i < 20; i++) {
    if (await page.locator('.lv-card').count()) break
    await page.locator('.pick').first().click()
    // 답 보기에 '다음' 이 든 문제도 있어요. 풀이 아래의 '다음' 단추만 짚어요
    await page.locator('.why .btn').click()
    await page.waitForTimeout(80)
  }
  expectTrue(await page.locator('.lv-card').count() === 1, '결과가 나오지 않아요')
  await page.reload()
  await page.waitForTimeout(800)
  expectTrue((await page.locator('.note').textContent()).includes('지난번 결과'), '지난 결과가 남지 않아요')
})

await flow('작업대: 시작 틀 · 저장 · 불러오기 · 링크', async (page) => {
  // 사파리 엔진 · 파이어폭스는 검사 도구가 클립보드를 읽지 못해서, 복사하는 글을 따로 받아 둬요
  if (!CHROME) await page.addInitScript(() => { if (window.top === window) Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (t) => { window.copied = t } } }) })
  await page.goto(BASE + 'play')
  await page.waitForTimeout(800)
  await page.getByRole('button', { name: '새로' }).click()
  await page.getByRole('button', { name: /누르면 세기/ }).click()
  await page.waitForTimeout(1500)
  expectTrue((await frameText(page, '#count')) === '0', '시작 틀이 그려지지 않아요')
  for (const f of page.frames()) if (f.url().includes('run.html')) await f.locator('#plus').click().catch(() => {})
  await page.waitForTimeout(300)
  expectTrue((await frameText(page, '#count')) === '1', '단추를 눌러도 세지 않아요')
  await page.getByRole('button', { name: '저장' }).click()
  await page.locator('.menu-form input').fill('세기 연습')
  await page.locator('.menu-form button').click()
  await page.getByRole('button', { name: '불러오기' }).click()
  expectTrue(await page.getByText('세기 연습').count() >= 1, '저장한 것이 불러오기에 없어요')
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: /링크/ }).click()
  await page.waitForTimeout(500)
  const url = await page.evaluate(() => window.copied ?? navigator.clipboard.readText())
  expectTrue(url.includes('/play#/play/s/'), `복사한 링크가 ${url.slice(0, 60)}`)
  const p2 = await ctx.newPage()
  await p2.goto(url)
  await p2.waitForTimeout(1800)
  const ok = await p2.locator('.cm-content').first().textContent()
  expectTrue(ok.includes('id="count"'), '나눔 링크로 연 작업대에 코드가 없어요')
  await p2.close()
})

await flow('작업대: 커서 낱말을 사전에서 알려 줘요', async (page) => {
  await page.goto(BASE + 'play')
  await page.waitForTimeout(800)
  await typeInEditor(page, 0, '<button>눌러</button>')
  await page.keyboard.press('Home')
  await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight')
  await page.waitForTimeout(500)
  const t = await page.locator('.wordbar').textContent()
  expectTrue(t.includes('<button>'), `낱말 알림이 ${t.slice(0, 60)}`)
  // 이름이 아무리 길어도 '사전에서 보기' 는 다 보여요
  await page.setViewportSize({ width: 320, height: 700 })
  await typeInEditor(page, 0, '<input autocomplete="one-time-code">')
  for (let i = 0; i < 10; i++) await page.keyboard.press('ArrowLeft')
  await page.locator('.wordbar a').waitFor({ timeout: 4000 })
  const gap = await page.evaluate(() => { const bar = document.querySelector('.wordbar'); return bar.getBoundingClientRect().right - bar.querySelector('a').getBoundingClientRect().right })
  expectTrue(gap >= 0, `'사전에서 보기' 가 ${-gap}px 잘려요: ${await page.locator('.wordbar').innerText()}`)
})

await flow('입문 · 전문 바꾸기와 밝기', async (page) => {
  await page.goto(BASE + 'css')
  await page.waitForTimeout(600)
  await page.getByRole('button', { name: '전문' }).click()
  await page.waitForTimeout(400)
  expectTrue(await page.locator('table.tbl').count() === 1, '전문 보기에서 표가 아니에요')
  await page.getByRole('button', { name: /밝기/ }).click()
  const theme = await page.evaluate(() => document.documentElement.dataset.theme)
  expectTrue(theme === 'light' || theme === 'dark', `밝기 값이 ${theme}`)
})

await flow('도구: 구조 보기 · 명시도 · JSON · 정규식', async (page) => {
  await page.goto(BASE + 'html/tools/outline')
  await page.waitForTimeout(800)
  expectTrue(await page.locator('.issues li').count() >= 3, '구조 점검이 문제를 찾지 못해요')
  await page.goto(BASE + 'css/tools/spec')
  await page.waitForTimeout(500)
  expectTrue(await page.locator('.specs li.win').count() === 1, '이기는 선택자 표시가 없어요')
  await page.goto(BASE + 'js/tools/json')
  await page.waitForTimeout(500)
  expectTrue(await page.locator('.why.no').count() === 1, '틀린 JSON 을 알려 주지 않아요')
  await page.goto(BASE + 'js/tools/regex')
  await page.waitForTimeout(500)
  expectTrue(await page.locator('.pre.marked mark').count() === 2, '정규식이 두 개를 찾지 못해요')
})

await flow('도구 색: 요즘 표기도 읽고, 비치는 바탕은 흰 바탕에 겹쳐 재요', async (page) => {
  await page.goto(BASE + 'css/tools/color'); await page.waitForTimeout(700)
  const fg = page.getByRole('textbox', { name: '글자색', exact: true }), bg = page.getByRole('textbox', { name: '바탕색', exact: true })
  const hex = async () => { await page.waitForTimeout(80); return (await page.locator('.color-field').first().locator('.conv code').allTextContents())[0] }
  for (const [css, want] of [['oklch(0.7 0.1 200)', '#40b1b7'], ['lab(50% 40 59.5)', '#bf5700'], ['color-mix(in srgb, red, blue)', '#800080'], ['color(display-p3 1 0 0)', '#ff0000'], ['rgb(255 99 71 / 1%)', '#ff634703'], ['light-dark(#123456, #654321)', '#123456']]) {
    await fg.fill(css)
    expectTrue(await hex() === want, `${css} 의 HEX 가 ${await hex()}`)
  }
  // 어둡게 바꾸면 light-dark 의 뒤쪽 색이에요 (자동 → 밝게 → 어둡게)
  await page.getByRole('button', { name: /밝기/ }).click(); await page.getByRole('button', { name: /밝기/ }).click()
  expectTrue(await hex() === '#654321', `어두울 때 light-dark 가 ${await hex()}`)
  for (const bad of ['nope', 'inherit', 'var(--nope)']) { await fg.fill(bad); expectTrue(await hex() === undefined && await page.locator('.color-field .field-err').count() === 1, `${bad} 을 색으로 읽어요`) }
  await fg.fill('#000'); await bg.fill('rgb(0 0 0 / 0.1)'); await page.waitForTimeout(80)
  expectTrue((await page.locator('.ratio').textContent()).startsWith('16.74'), `비치는 바탕의 대비가 ${await page.locator('.ratio').textContent()}`)
})

await flow('도구 정규식: g 가 없으면 하나만, 길이 0 도 세고, 다 못 보여 주면 알려요', async (page) => {
  await page.goto(BASE + 'js/tools/regex'); await page.waitForTimeout(900)
  const see = async (pat, flags, text) => {
    await page.getByRole('textbox', { name: '플래그' }).fill(flags); await page.getByRole('textbox', { name: '시험할 글' }).fill(text); await page.getByRole('textbox', { name: '정규식', exact: true }).fill(pat); await page.waitForTimeout(600)
    return [await page.locator('.tool-out h3 small').textContent(), await page.locator('.marked mark').count(), await page.locator('.tool-out').innerText()]
  }
  for (const [pat, flags, text, n, marks, has = '', not = '만 보여요'] of [
    ['\\d', '', '1 2 3', '1개', 1], ['\\d', 'g', '1 2 3', '3개', 3], ['', 'g', '글', '0개', 0],
    ['a*', 'g', 'baab', '4개', 4, '길이 0'], ['^', 'gm', '비\n눈', '2개', 2, '길이 0'],
    ['(\\d)', 'g', '1'.repeat(31), '31개', 31, '앞의 30개만', '200개까지만'], ['(\\d)', 'g', '1'.repeat(250), '200개 넘게', 200, '200개까지만', '글자 없이'],
  ]) {
    const [a, b, c] = await see(pat, flags, text)
    expectTrue(a === n && b === marks && c.includes(has) && !c.includes(not), `/${pat}/${flags} 는 ${a}, 칠한 곳 ${b}: ${c.slice(0, 80)}`)
  }
  expectTrue(await page.locator('.tool-out tbody tr').count() === 30, '표의 줄이 30개가 아니에요')
})

await flow('도구 정규식: /본문/gi 를 통째로 붙여 넣으면 나눠 넣어요', async (page) => {
  await page.goto(BASE + 'js/tools/regex'); await page.waitForTimeout(900)
  const re = page.getByRole('textbox', { name: '정규식', exact: true }), area = page.getByRole('textbox', { name: '시험할 글' })
  await area.fill('/jeju|제주/gi'); await area.press('ControlOrMeta+a'); await area.press('ControlOrMeta+c')
  await re.press('ControlOrMeta+a'); await re.press('ControlOrMeta+v'); await area.fill('JEJU 제주 서울'); await page.waitForTimeout(600)
  const got = [await re.inputValue(), await page.getByRole('textbox', { name: '플래그' }).inputValue(), await page.locator('.marked mark').count()].join()
  expectTrue(got === 'jeju|제주,gi,2', `붙여 넣은 뒤가 ${got}`)
  // 한 글자씩 친 것은 나누지 않아요: /api/ 라는 글을 찾으려는 것일 수 있어요
  await re.fill(''); await re.pressSequentially('/api/')
  expectTrue(await re.inputValue() === '/api/', `친 글이 ${await re.inputValue()} 로 바뀌었어요`)
})

await flow('도구 정규식: 일꾼을 늦게 받아도 기다리고, 못 받으면 알려요', async (page) => {
  let gone = false
  await page.route(/regex\.worker/, async (r) => { if (gone) return r.abort(); await new Promise((f) => setTimeout(f, 1500)); await r.continue() })
  await page.goto(BASE + 'js/tools/regex'); await page.waitForTimeout(1300)
  const err = page.locator('.field-err'), re = page.getByRole('textbox', { name: '정규식', exact: true })
  expectTrue(await err.count() === 0, '일꾼을 받는 중인데 틀렸다고 해요')
  await page.locator('.marked mark').nth(1).waitFor({ timeout: 4000 })
  gone = true; await re.fill('\\d')
  await err.filter({ hasText: '받지 못했어요' }).waitFor({ timeout: 4000 })
  // 정말 오래 걸리는 정규식은 멈춰요 ((a+)+$ 는 사파리 엔진이 0.5초쯤에 스스로 포기해서 쓰지 않아요)
  await page.unroute(/regex\.worker/)
  await page.getByRole('textbox', { name: '시험할 글' }).fill('a'.repeat(300) + '!'); await re.fill('a*a*a*a*a*a*a*b')
  await err.filter({ hasText: '너무 오래 걸려서' }).waitFor({ timeout: 4000 })
})

await flow('도구 JSON: 틀린 자리와 까닭, 겹친 이름을 알려요', async (page) => {
  await page.goto(BASE + 'js/tools/json'); await page.waitForTimeout(800)
  const why = page.locator('.why.no')
  expectTrue(/1번째 줄 93번째 글자.*마지막 값 뒤에는 쉼표/.test(await why.innerText()), `처음 글의 까닭이 ${await why.innerText()}`)
  await typeInEditor(page, 0, '{\n"city": "제주"\n"temp": 12 }'); await page.waitForTimeout(200)
  expectTrue(/2번째 줄 13번째 글자.*쉼표\(,\)가 빠졌/.test(await why.innerText()), `빠진 쉼표의 까닭이 ${await why.innerText()}`)
  await typeInEditor(page, 0, '{"city": "제주",\n"city": "부산"}'); await page.waitForTimeout(200)
  const out = await page.locator('.tool-out').innerText()
  expectTrue(await why.count() === 0 && /겹친 이름.*뒤의 값만 남아요.*"city" \(2번째 줄 1번째 글자\)/.test(out) && out.includes('부산') && !out.includes('제주'), `겹친 이름 알림이 ${out}`)
  await typeInEditor(page, 0, ''); await page.waitForTimeout(200)
  expectTrue(await why.count() === 0, '빈 칸을 틀렸다고 해요')
})

await flow('도구 구조 보기: 이름이 있는 단추와 링크는 넘어가고, 없는 것만 알려요', async (page) => {
  await page.goto(BASE + 'html/tools/outline'); await page.waitForTimeout(800)
  const issues = async (html) => { await typeInEditor(page, 0, '<h1>제주</h1>' + html); await page.waitForTimeout(200); return (await page.locator('.issues li').allInnerTexts()).join(' / ') }
  for (const ok of ['<h2 id="t">첫째 날</h2><a href="#" aria-labelledby="t"></a>', '<button><svg aria-label="닫기"></svg></button>', '<button><svg><title>닫기</title></svg></button>', '<a href="#"><img src="a.png" alt="산"></a>', '<input type="image" src="a.png" alt="보내기">', '<h2><img src="a.png" alt="산"></h2>']) expectTrue(await issues(ok) === '', `${ok} 에서 ${await issues(ok)}`)
  for (const [bad, text] of [['<button><svg><path d="M0 0"/></svg></button>', '단추에 읽을 이름이 없어요'], ['<a href="#" aria-labelledby="없음"></a>', '링크에 읽을 이름이 없어요'], ['<button><span aria-hidden="true">×</span></button>', '단추에 읽을 이름이 없어요'], ['<input type="image" src="a.png">', '그림 단추에 alt 가 없거나 비었어요']]) expectTrue((await issues(bad)).includes(text), `${bad} 에서 ${await issues(bad)}`)
})

await flow('도구 명시도: 더하면 새 칸, 지우면 옆 칸으로 초점이 가요', async (page) => {
  await page.goto(BASE + 'css/tools/spec'); await page.waitForTimeout(700)
  const at = () => page.evaluate(() => [...document.querySelectorAll('.specs input')].indexOf(document.activeElement))
  const row = page.locator('.specs li'), del = () => page.locator('.specs button')
  await page.getByRole('button', { name: '선택자 더하기' }).click()
  expectTrue(await at() === 5, `더한 뒤의 초점이 ${await at()}`)
  expectTrue(await row.last().locator('.field-err, [aria-invalid=true]').count() === 0, '빈 칸을 틀렸다고 해요')
  await page.keyboard.type('.md\\:grid')
  expectTrue((await row.last().innerText()).includes('(0, 1, 0)'), `.md\\:grid 가 ${await row.last().innerText()}`)
  const names = await del().evaluateAll((l) => l.map((b) => b.getAttribute('aria-label')))
  expectTrue(new Set(names).size === 6, `지우기 단추의 이름이 겹쳐요: ${names}`)
  await page.getByRole('button', { name: '‘.note’ 지우기' }).click()
  expectTrue(await at() === 1 && await row.nth(1).locator('input').inputValue() === 'main p.note', `지운 뒤의 초점이 ${await at()}`)
  await del().last().click()
  expectTrue(await at() === 3, `마지막 칸을 지운 뒤의 초점이 ${await at()}`)
  for (let i = 0; i < 4; i++) await del().first().click()
  expectTrue(await page.evaluate(() => document.activeElement.textContent) === '선택자 더하기', '다 지운 뒤 초점을 잃었어요')
})

await flow('도구: 다른 화면에 다녀와도 쓰던 글이 남아요 (새로 고치면 처음 글)', async (page) => {
  await page.goto(BASE + 'js/tools/json'); await page.waitForTimeout(800)
  const first = await page.locator('.cm-content').innerText()
  await typeInEditor(page, 0, '["내가 쓴 글"]')
  await open(page, '/js/tools/regex')
  await page.getByRole('textbox', { name: '시험할 글' }).fill('내가 쓴 글')
  await open(page, '/css/w/gap')
  await open(page, '/js/tools/regex')
  expectTrue(await page.getByRole('textbox', { name: '시험할 글' }).inputValue() === '내가 쓴 글', '정규식 도구의 글이 사라졌어요')
  await open(page, '/js/tools/json')
  expectTrue(await page.locator('.cm-content').innerText() === '["내가 쓴 글"]', 'JSON 도구의 글이 사라졌어요')
  expectTrue(!(await page.evaluate(() => JSON.stringify({ ...localStorage }) + JSON.stringify({ ...sessionStorage }))).includes('내가 쓴 글'), '저장소에 글이 남았어요')
  await page.reload(); await page.waitForTimeout(800)
  expectTrue(await page.locator('.cm-content').innerText() === first, '새로 고쳤는데 처음 글이 아니에요')
})

await flow('뒤로 · 앞으로 · 새로고침하면 보던 자리로, 새로 열면 맨 위로', async (page) => {
  const y = () => page.evaluate(() => Math.round(scrollY))
  const to = async (n) => { await page.evaluate((n) => scrollTo(0, n), n); await page.waitForTimeout(150) }
  await page.goto(BASE + 'css?f=all'); await page.waitForTimeout(1200)
  await to(2500); await open(page, '/css/w/grid')
  expectTrue(await y() === 0, `새로 연 항목이 맨 위가 아니에요 (${await y()})`)
  await to(300); await page.goBack(); await page.waitForTimeout(700)
  expectTrue(await y() === 2500, `목록으로 돌아왔는데 보던 자리(2500)가 아니에요 (${await y()})`)
  await page.goForward(); await page.waitForTimeout(700)
  expectTrue(await y() === 300, `앞으로 갔는데 보던 자리(300)가 아니에요 (${await y()})`)
  await page.goBack(); await page.waitForTimeout(700); await page.reload(); await page.waitForTimeout(1500)
  expectTrue(await y() === 2500, `새로고침했더니 자리를 잃었어요 (${await y()})`)
  await open(page, '/css/w/gap'); await page.reload(); await page.waitForTimeout(900); await page.goBack(); await page.waitForTimeout(1200)
  expectTrue(await y() === 2500, `항목에서 새로 고친 뒤 뒤로 갔더니 자리를 잃었어요 (${await y()})`)
  // 같은 탭에서 주소를 다시 쳐서 열면 번호가 1부터 다시 매겨져서, 뒤로 갔을 때 남의 자리로 굴러갔어요
  await page.goto(BASE + 'js?f=all'); await page.waitForTimeout(900); await to(700); await open(page, '/js/w/const'); await page.goBack(); await page.waitForTimeout(600); await page.goBack(); await page.waitForTimeout(1500)
  expectTrue(await y() === 2500, `주소를 새로 쳐서 다녀왔더니 자리가 섞였어요 (${await y()})`)
  await page.keyboard.press('/'); await page.waitForTimeout(300); await page.keyboard.press('Escape'); await page.waitForTimeout(300)
  expectTrue(await y() === 2500, `찾기 창을 닫았더니 자리가 튀었어요 (${await y()})`)
})

await flow('두 번 눌러도 새로 나온 문제의 답은 안 골라져요', async (page) => {
  await page.goto(BASE + 'css/level'); await page.getByRole('button', { name: /시작/ }).click()
  await page.locator('.pick').first().click()
  const next = page.getByRole('button', { name: '다음', exact: true }); await next.scrollIntoViewIfNeeded()
  // 둘째 누름이 새 문제의 보기에 닿게, '다음' 이 있던 자리를 보기의 자리로 맞춰요
  const r = await next.boundingBox(), x = r.x + r.width / 2, y = r.y + r.height / 2
  for (const clickCount of [1, 2]) { await page.mouse.move(x, y); await page.mouse.down({ clickCount }); await page.mouse.up({ clickCount }); await page.waitForTimeout(110); if (clickCount === 1) await page.evaluate(([x, y]) => { const p = document.querySelector('.pick'), r = p.getBoundingClientRect(); p.style.cssText = `position: relative; z-index: 999; translate: ${x - r.x - r.width / 2}px ${y - r.y - r.height / 2}px` }, [x, y]) }
  await page.waitForTimeout(200)
  expectTrue(/^2번째/.test(await page.locator('.quiz-top .tnum').innerText()), '다음 문제로 안 넘어갔어요')
  expectTrue(!(await page.locator('.pick.right').count()), '둘째 누름이 새 문제의 답을 골랐어요')
})

await flow('다른 언어에 다녀와도 찾던 말이 그대로예요', async (page) => {
  await page.goto(BASE + 'html'); await page.waitForTimeout(2500)
  const box = page.locator('.search input:visible').first(); await box.fill('버튼'); await page.waitForTimeout(700)
  await open(page, '/html/w/button'); await open(page, '/js/w/event-click'); await page.goBack(); await page.waitForTimeout(500); await page.goBack(); await page.waitForTimeout(700)
  expectTrue(await box.inputValue() === '버튼', `찾던 말이 사라졌어요 ('${await box.inputValue()}')`)
  await page.goto(BASE + 'css'); await open(page, '/html')
  expectTrue(await box.inputValue() === '', '새로 연 목록에 옛말이 남았어요')
})

await flow('저장하지 못하면 못 남겼다고, Enter 를 누르고 있으면 하나만 저장해요', async (page) => {
  const save = async (name, held = 1) => { await page.getByRole('button', { name: '저장', exact: true }).first().click(); await page.locator('.menu-form input').fill(name); for (let i = 0; i < held; i++) { await page.keyboard.down('Enter'); await page.waitForTimeout(40) } await page.keyboard.up('Enter'); await page.waitForTimeout(300) }
  await page.goto(BASE + 'play'); await page.waitForTimeout(700); await save('여행', 20)
  const names = (await prefs(page)).saved.map((x) => x.name)
  expectTrue(names.join() === '여행', `저장이 쌓였어요 (${names})`)
  await page.evaluate(() => { Storage.prototype.setItem = () => { throw new DOMException('꽉 참', 'QuotaExceededError') } })
  await save('둘째'); await save('셋째')
  const said = await page.locator('.snack').innerText()
  expectTrue(/남기지 못했어요/.test(said), `저장을 못 했는데 '${said}' 라고 해요`)
  await page.locator('.topbar, header').first().waitFor(); await page.getByRole('button', { name: '불러오기' }).first().click(); await page.waitForTimeout(200)
  expectTrue(!/둘째|셋째/.test(await page.locator('body').innerText()), '못 남긴 것이 불러오기 목록에 보여요')
})

await flow('주소를 아주 빨리 바꿔도 화면이 따라와요', async (page) => {
  await page.goto(BASE + 'css/w/gap'); await page.waitForTimeout(800)
  // 사파리는 10초에 100번이 넘으면 history 고치기는 오류를 던지고, 주소 바꾸기는 말없이 버려요. 그래도 화면은 지금 주소와 같아야 해요
  await page.evaluate(async () => {
    const to = (h) => { const a = document.createElement('a'); a.href = h; document.body.append(a); a.click(); a.remove() }
    for (let i = 0; i < 150; i++) { to(i % 2 ? '/css/w/gap' : '/css/w/flex'); await new Promise((r) => setTimeout(r, 5)) }
    to('/css/w/grid')
  })
  await page.waitForTimeout(600)
  const [at, name] = await page.evaluate(() => [location.hash.startsWith('#/') ? location.hash.slice(1) : location.pathname, document.querySelector('.dh-title code').textContent])
  expectTrue(at === '/css/w/' + name && (WEBKIT || name === 'grid'), `주소는 ${at} 인데 화면은 ${name} 예요`)
})

await flow('실행 창: # 링크는 :target 까지, 폼은 누른 단추의 formmethod 로', async (page) => {
  await page.addInitScript((v) => { if (window.top === window) try { localStorage.setItem('hcj', v) } catch {} }, JSON.stringify({ auto: true, play: {
    html: '<a id="go" href="#제주">가기</a><p style="height:1500px"></p><h2 id="제주">제주</h2><form method="dialog"><input name="a" value="1"><button id="send" formmethod="post">보내기</button></form>',
    css: ':target { color: rgb(255, 0, 0); }', js: 'window.mark = 1;' } }))
  await page.goto(BASE + 'play'); await page.waitForTimeout(1800)
  const f = page.frames().filter((f) => f.url().includes('run.html')).at(-1)
  await f.locator('#go').click(); await page.waitForTimeout(400)
  expectTrue(await f.evaluate(() => getComputedStyle(document.getElementById('제주')).color) === 'rgb(255, 0, 0)', ':target 이 먹지 않아요')
  expectTrue(await page.evaluate(() => scrollY) === 0, '바깥 페이지까지 굴러갔어요')
  await f.locator('#send').click(); await page.waitForTimeout(400)
  expectTrue((await page.locator('body').innerText()).includes('폼을 보냈어요 (POST): a=1'), 'formmethod 를 따르지 않아요')
  expectTrue(await f.evaluate(() => window.mark) === 1, '미리보기 창이 다른 문서로 넘어갔어요')
})

await flow('실행 창 주소를 탭에서 바로 열면 코드를 돌리지 않아요', async (page) => {
  // 코드를 실은 주소로 꾀어도, 갇히지 않은 창에서는 사이트 권한으로 돌면 안 돼요
  const doc = '<script>document.title = "뚫림"</script><h1>가짜 화면</h1>'
  await page.goto(`${BASE}run.html#${encodeURIComponent(JSON.stringify({ k: 1, doc, js: '', tail: '' }))}`); await page.waitForTimeout(700)
  expectTrue(await page.title() !== '뚫림' && !(await page.locator('body').innerText()).includes('가짜 화면'), '주소에 실린 코드가 사이트 권한으로 돌았어요')
})

await flow('코드가 꾸민 메시지를 보내도 작업대가 깨지지 않아요', async (page) => {
  // 확인 번호(k)를 훔쳐 엉뚱한 모양을 보내요. 작업대는 코드를 저장했다 다시 돌리니, 한 번 깨지면 열 때마다 깨져요
  const js = `Object.defineProperty(Object.prototype, 'k', { configurable: true, set(v) { window.key = v; Object.defineProperty(this, 'k', { value: v, enumerable: true, writable: true, configurable: true }) } });
    console.log('시작');
    setTimeout(() => { for (const m of [{ t: 'table', cols: null, rows: 1 }, { t: 'table', cols: [{}], rows: [[{}], 3] }, { t: 'size', h: 'x' }, { t: 'log', lv: {}, m: {}, g: 1e9 }, { t: 'checks', r: 'x' }, { t: 'error', m: {}, line: {} }, { t: 'store', kind: '__proto__', d: 1 }]) parent.postMessage({ k: key, ...m }, '*'); console.log('보냄'); }, 200);`
  await page.addInitScript((v) => { if (window.top === window) try { localStorage.setItem('hcj', v) } catch {} }, JSON.stringify({ auto: true, play: { html: '<p>안녕</p>', css: '', js } }))
  await page.goto(BASE + 'play'); await page.waitForTimeout(2200)
  expectTrue(await page.locator('.cm-editor').count() > 0, '작업대가 오류 화면으로 바뀌었어요')
  expectTrue((await page.locator('body').innerText()).includes('보냄'), '꾸민 메시지가 나가지 않아 시험이 되지 않았어요')
})

await flow('작업대: ! 와 Enter 로 HTML 기본 틀', async (page) => {
  await page.goto(BASE + 'play'); await page.waitForTimeout(1200)
  const text = () => page.evaluate(() => document.querySelector('.cm-content').innerText)
  // ① 목록이 뜨기 전에 빨리 쳐도 ② 목록이 뜬 뒤에 쳐도 ③ Tab 으로도 펼쳐져요
  for (const [how, wait, key] of [['빨리 쳤을 때', 0, 'Enter'], ['목록이 뜬 뒤', 600, 'Enter'], ['Tab 으로', 0, 'Tab']]) {
    await typeInEditor(page, 0, '')
    expectTrue((await text()).includes('기본 틀이 써져요'), '빈 칸에 쓰는 법이 안 보여요')
    await page.keyboard.type('!'); await page.waitForTimeout(wait)
    await page.keyboard.press(key); await page.waitForTimeout(150)
    const t = await text()
    expectTrue(/^<!doctype html>\n<html lang="ko">\n<head>/.test(t) && t.includes('</html>') && !/\n!/.test(t), `${how} 펼쳐지지 않아요: ${t.slice(0, 60)}`)
  }
  // 제목이 골라져 있어 바로 고치고, Tab 을 누르면 body 안으로
  await page.keyboard.type('제주 여행'); await page.keyboard.press('Tab'); await page.keyboard.type('맑음'); await page.waitForTimeout(150)
  const t = await text()
  expectTrue(t.includes('<title>제주 여행</title>') && /<body>\n {2}맑음\n<\/body>/.test(t), '제목 → body 차례로 가지 않아요: ' + t)
  await page.waitForTimeout(1200)
  expectTrue((await frameText(page))?.includes('맑음'), '펼친 문서가 실행되지 않아요')
  // 글 속의 ! 와 스크립트 안의 ! 는 그냥 줄을 바꿔요
  for (const pre of ['안녕!', '<script>\n!']) {
    await typeInEditor(page, 0, pre); await page.waitForTimeout(300)
    await page.keyboard.press('Enter'); await page.waitForTimeout(150)
    expectTrue(!(await text()).includes('doctype'), `'${pre}' 뒤의 Enter 가 틀을 펼쳤어요`)
  }
})

// ── 2026-12-11 실사용 시험에서 찾은 버그. 다시 깨지지 않게 하나씩 눌러 봐요 ──

await flow('내 기록: 엉뚱한 파일은 받지 않고, 맞는 파일은 물어본 뒤 넣어요', async (page) => {
  await withPrefs(page, { marks: ['html:button'], saved: [] })
  await page.goto(BASE + 'mine'); await page.waitForTimeout(900)
  const put = async (text) => { await page.locator('input[type=file]').setInputFiles({ name: 'a.json', mimeType: 'application/json', buffer: Buffer.from(text) }); await page.waitForTimeout(400) }
  for (const bad of ['{}', '[1,2]', '깨진 글', '{"name":"hcj","version":"1.0.0"}']) {
    await put(bad)
    expectTrue((await prefs(page)).marks.length === 1, `엉뚱한 파일(${bad})이 기록을 지웠어요`)
  }
  let asked = ''
  page.on('dialog', (d) => { asked = d.message(); void d.accept() })
  await put(JSON.stringify({ v: 1, marks: ['css:gap', 'js:array-map'], saved: [] }))
  expectTrue(/바꿀까요/.test(asked), '지금 기록을 덮기 전에 묻지 않아요')
  expectTrue((await prefs(page)).marks.join() === 'css:gap,js:array-map', '맞는 파일을 넣지 못해요')
})

await flow('기록에 없는 항목이 섞여 있어도 화면이 하얘지지 않아요', async (page) => {
  await withPrefs(page, { marks: ['html:nope', 'button', 'css:', 'html:button'], recent: ['js:없음', ':', 'css:gap'], saved: [{ id: 1 }, null], quiz: { html: 3 }, playBack: 'x' })
  for (const h of ['', 'mine']) {
    await page.goto(BASE + h); await page.waitForTimeout(900)
    expectTrue(await page.locator('#main h1').count() > 0, `/${h} 가 그려지지 않아요`)
    expectTrue(await page.getByText('문제가 생겼어요').count() === 0, `/${h} 가 오류 화면이에요`)
  }
  await page.keyboard.press('Meta+k'); await page.waitForTimeout(300)
  expectTrue(await page.locator('.pal-item').count() >= 3, '찾기 창이 열리지 않아요')
})

await flow('작업대: 예시를 열어도 쓰던 코드로 되돌리고, 되돌린 것도 취소해요', async (page) => {
  await page.goto(BASE + 'play'); await page.waitForTimeout(900)
  await typeInEditor(page, 0, '<p>내가 쓴 글</p>'); await page.waitForTimeout(600)
  // 예시를 둘 열어 봐도 내 코드가 맨 앞에 남아 있어야 해요
  for (const id of ['button', 'table']) { await open(page, '/html/w/' + id, 900); await page.getByRole('button', { name: '작업대에서 열기' }).first().click(); await page.waitForTimeout(700) }
  expectTrue(!(await editorText(page)).includes('내가 쓴 글'), '예시가 열리지 않았어요')
  await page.locator('.play-back').getByRole('button', { name: '되돌리기' }).click(); await page.waitForTimeout(300)
  expectTrue((await editorText(page)).includes('내가 쓴 글'), '쓰던 코드로 돌아오지 않아요')
  await page.locator('.snack button').click(); await page.waitForTimeout(300)
  expectTrue(!(await editorText(page)).includes('내가 쓴 글'), '되돌린 것을 취소하지 못해요')
})

await flow('작업대: 이름이 겹쳐도 저장한 것을 잃지 않아요', async (page) => {
  await page.goto(BASE + 'play'); await page.waitForTimeout(900)
  const save = async (name) => { await page.getByRole('button', { name: '저장' }).first().click(); if (name) await page.locator('.menu-form input').fill(name); await page.locator('.menu-form button').click(); await page.waitForTimeout(250) }
  const names = async () => (await prefs(page)).saved.map((x) => x.name).join()
  await typeInEditor(page, 0, '<p>하나</p>'); await page.waitForTimeout(500)
  await save(); await save(); await save()
  expectTrue(await names() === '작업 3,작업 2,작업 1', `기본 이름이 ${await names()}`)
  // 가운데 것을 지운 뒤에도 기본 이름이 남은 것과 겹치지 않아요. 지운 것은 되돌려요
  await page.getByRole('button', { name: '불러오기' }).click()
  await page.getByRole('button', { name: '작업 2 지우기' }).click(); await page.waitForTimeout(250)
  await page.locator('.snack button').click(); await page.waitForTimeout(250)
  expectTrue(await names() === '작업 3,작업 2,작업 1', `지운 것을 되돌리지 못해요 (${await names()})`)
  await page.getByRole('button', { name: '작업 1 지우기' }).click(); await page.waitForTimeout(250)
  await page.keyboard.press('Escape'); await save()
  expectTrue(await names() === '작업 4,작업 3,작업 2', `지운 뒤의 기본 이름이 ${await names()}`)
  // 같은 이름이면 물어보고, 아니라고 하면 그대로 둬요
  await typeInEditor(page, 0, '<p>둘</p>'); await page.waitForTimeout(500)
  page.once('dialog', (d) => void d.dismiss())
  await save('작업 2')
  expectTrue((await prefs(page)).saved.find((x) => x.name === '작업 2').src.html.includes('하나'), '아니라고 했는데 덮어썼어요')
})

await flow('배우기: 처음부터 다시 해도 쓰던 코드를 되돌려요', async (page) => {
  await page.goto(BASE + 'html/learn/2'); await page.waitForTimeout(1200)
  const first = await editorText(page)
  await typeInEditor(page, 0, '<p>고치던 글</p>'); await page.waitForTimeout(700)
  await page.getByRole('button', { name: '처음부터' }).click(); await page.waitForTimeout(400)
  expectTrue(await editorText(page) === first, '처음 코드로 돌아가지 않아요')
  await page.locator('.snack button').click(); await page.waitForTimeout(400)
  expectTrue((await editorText(page)).includes('고치던 글'), '쓰던 코드를 되돌리지 못해요')
  // 끝낸 단계도 처음 코드부터 다시 해 볼 수 있어요
  await page.getByRole('button', { name: /정답 보기/ }).click(); await page.getByRole('button', { name: /정답을 편집기에 넣기/ }).click()
  await page.locator('.lt-done').waitFor({ timeout: 8000 })
  await page.getByRole('button', { name: '다시 해 보기' }).click(); await page.waitForTimeout(2500)
  expectTrue(await editorText(page) === first && await page.locator('.lt-done').count() === 0, '끝낸 단계를 처음부터 다시 할 수 없어요')
})

await flow('수준 알아보기: 항목에 다녀와도 풀던 문제가 그대로, 초점은 새 문제로', async (page) => {
  await page.goto(BASE + 'css/level'); await page.waitForTimeout(700)
  const focused = () => page.evaluate(() => (document.activeElement?.tagName + ' ' + document.activeElement?.textContent).replace(/\u00a0/g, ' '))
  await page.getByRole('button', { name: /시작/ }).click(); await page.waitForTimeout(200)
  const q1 = await page.locator('.quiz-q').textContent()
  expectTrue(await focused() === 'H2 ' + q1, `시작한 뒤의 초점이 ${await focused()}`)
  await page.locator('.pick').first().click(); await page.getByRole('button', { name: '다음' }).click(); await page.waitForTimeout(200)
  const q2 = await page.locator('.quiz-q').textContent()
  expectTrue(await focused() === 'H2 ' + q2, `다음 문제의 초점이 ${await focused()}`)
  await page.locator('.pick').first().click()
  await open(page, '/css/w/gap'); await page.goBack(); await page.waitForTimeout(600)
  expectTrue(await page.locator('.quiz-q').textContent() === q2 && await page.locator('.why').count() === 1, '풀던 문제가 사라졌어요')
})

await flow('예시: 고치자마자 처음대로를 눌러도 옛 코드가 다시 돌지 않아요', async (page) => {
  await page.goto(BASE + 'html/w/button'); await page.waitForTimeout(1200)
  const before = await frameText(page, 'body')
  await typeInEditor(page, 0, '<b>고친 글</b>')
  await page.getByRole('button', { name: '처음대로' }).click(); await page.waitForTimeout(1500)
  expectTrue(await frameText(page, 'body') === before, '처음대로 뒤에 고친 코드가 다시 돌았어요')
})

await flow('떠 있는 대화 상자와 팝오버가 실행 화면에서 잘리지 않아요', async (page) => {
  for (const [id, opener] of [['html/w/dialog', ''], ['html/w/attr-open', ''], ['html/w/attr-popovertarget', 'button'], ['html/w/attr-command', 'button']]) {
    await page.goto(BASE + id); await page.waitForTimeout(1200)
    const f = page.frames().filter((f) => f.url().includes('run.html')).at(-1)
    if (opener) { await f.locator(opener).first().click(); await page.waitForTimeout(700) }
    const seen = await f.evaluate(() => [...document.querySelectorAll('dialog[open], :popover-open')].map((el) => {
      const r = el.getBoundingClientRect()
      return { bad: r.top < -1 || r.bottom > innerHeight + 1 || el.scrollHeight > el.clientHeight + 1, at: `${Math.round(r.top)}~${Math.round(r.bottom)} / 창 ${innerHeight}` }
    }))
    expectTrue(seen.length > 0, `${id}: 열린 상자가 없어요`)
    expectTrue(seen.every((x) => !x.bad), `${id}: 상자가 잘리거나 눌렸어요 (${seen.map((x) => x.at).join(', ')})`)
  }
})

await flow('작업대의 코드가 history.back() 을 불러도 사이트 화면은 뒤로 가지 않아요', async (page) => {
  await withPrefs(page, { auto: true, playMine: true, play: { html: '<p>뒤로</p>', css: '', js: "history.back(); history.go(-2); console.log('돌았어요')" } })
  await page.goto(BASE + 'css/w/gap'); await page.waitForTimeout(500)
  await page.goto(BASE + 'play'); await page.waitForTimeout(2500)
  expectTrue(new URL(page.url()).pathname === '/play', `주소가 ${page.url()} 로 갔어요`)
  const t = await page.locator('.console').innerText()
  expectTrue(t.includes('돌았어요') && t.includes('뒤로 갈 기록이 없어요'), `콘솔이 ${JSON.stringify(t)}`)
})

await flow('뒤로 가기를 쓰는 예시는 제가 쌓은 기록 안에서 그대로 움직여요', async (page) => {
  await page.goto(BASE + 'js/w/history'); await page.waitForTimeout(1300)
  const f = page.frames().filter((f) => f.url().includes('run.html')).at(-1)
  for (const id of ['#next', '#next', '#back']) { await f.locator(id).click(); await page.waitForTimeout(450) }
  const t = (await page.locator('.console').first().innerText()).replace(/\s+/g, ' ')
  expectTrue(new URL(page.url()).pathname === '/js/w/history', `주소가 ${page.url()} 로 갔어요`)
  expectTrue(/pushState \{day: 2\} popstate \{day: 1\}/.test(t), `콘솔이 ${JSON.stringify(t)}`)
})

await flow('연습용 저장소에 아주 큰 값을 넣어도 다음 코드가 돌아요', async (page) => {
  await withPrefs(page, { auto: false, playMine: true, play: { html: '', css: '', js: "localStorage.setItem('memo', 'x'.repeat(2500000)); console.log('넣었어요')" } })
  await page.goto(BASE + 'play'); await page.waitForTimeout(1000)
  const run = page.getByRole('button', { name: /^실행/ }).first()
  await run.click(); await page.waitForTimeout(1500); await run.click(); await page.waitForTimeout(1500)
  const t = await page.locator('.console').innerText()
  expectTrue(t.includes('넣었어요') && t.includes('비웠어요') && !t.includes('너무 커서 돌리지'), `콘솔이 ${JSON.stringify(t.slice(0, 200))}`)
})

await flow('자가 점검 화면을 떠나면 점검도 멈춰요', async (page) => {
  await page.goto(BASE + 'check'); await page.waitForTimeout(600)
  await page.getByRole('button', { name: /점검 시작/ }).click(); await page.waitForTimeout(1500)
  await page.evaluate(() => { window.__made = 0; new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((x) => { if (x.nodeName === 'IFRAME') window.__made++ }))).observe(document.body, { childList: true }) })
  // 떠난 바로 뒤(화면이 바뀌는 사이)에 만든 것은 빼고, 그다음 3초를 봐요
  await page.locator('a[href="/"]').first().click(); await page.waitForTimeout(400)
  await page.evaluate(() => { window.__made = 0 }); await page.waitForTimeout(3000)
  const made = await page.evaluate(() => window.__made)
  expectTrue(made === 0, `떠난 뒤에도 숨은 실행 창이 ${made}개 생겼어요`)
}, { noisy: true })

await flow('첫 화면의 J 공은 새로 고칠 때 한 번만 튀어요', async (page) => {
  await page.goto(BASE); await page.waitForTimeout(2200)
  const ball = () => page.evaluate(() => { const b = document.querySelector('.wall a[data-l="js"] circle'); return { cls: b.getAttribute('class'), moving: b.getAnimations().some((a) => a.playState === 'running') } })
  expectTrue((await ball()).cls.includes('ball') && !(await ball()).moving, `처음: ${JSON.stringify(await ball())}`)
  await page.hover('.wall a[data-l="js"]'); await page.waitForTimeout(250)
  expectTrue(!(await ball()).moving, '마우스를 올리니 공이 또 튀어요')
  await page.mouse.move(5, 5); await page.waitForTimeout(250)
  expectTrue(!(await ball()).moving, '마우스를 떼니 공이 처음부터 다시 튀어요')
  await open(page, '/about'); await open(page, '/')
  expectTrue(!(await ball()).cls.includes('ball'), '다른 화면에 다녀오니 공이 또 튀어요')
})

await flow('숨겨 둔 것들: 기둥 파도 · 찾기 창의 낱말 · 없는 주소 · 제목 · 옛 태그', async (page) => {
  const toast = () => page.locator('.snack, [role="status"]').allInnerTexts().then((t) => t.join(' '))
  await page.goto(BASE); await page.waitForTimeout(600)
  for (const k of ['h', 'c', 'j']) await page.keyboard.press(k)
  expectTrue(await page.evaluate(() => document.documentElement.classList.contains('egg-wave')), 'h c j 를 쳐도 기둥이 튀지 않아요')
  for (const [word, title] of [['blink', '<blink>'], ['42', '42'], ['sudo', 'sudo'], ['hello world', 'Hello, World!']]) {
    await page.keyboard.press('/'); await page.keyboard.insertText(word); await page.waitForTimeout(350)
    const last = (await page.locator('.pal-list li, [role="option"]').last().innerText()).replace(/\s+/g, ' ')
    expectTrue(last.includes(title), `찾기 창에 ${word}: 맨 아래가 ${JSON.stringify(last)}`)
    await page.keyboard.press('Escape'); await page.waitForTimeout(150)
  }
  await page.goto(BASE + '404'); await page.waitForTimeout(500)
  expectTrue((await page.locator('h1').innerText()).includes('404') && (await page.locator('.lost').innerText()).includes('이 주소만은 정말로 있어요'), '/404 화면이 달라요')
  await page.goto(BASE + 'html/w/title'); await page.waitForTimeout(700); await page.locator('.dh-title').click()
  expectTrue((await page.title()).startsWith('여기예요'), `탭 이름이 ${await page.title()}`)
  await page.goto(BASE + 'css/w/rotate'); await page.waitForTimeout(700); await page.locator('.dh-title').click()
  expectTrue(await page.locator('.dh-title.egg-spin').count() === 1, 'rotate 제목이 돌지 않아요')
  await page.goto(BASE + 'js/w/math-random'); await page.waitForTimeout(700); await page.locator('.dh-title').click(); await page.waitForTimeout(200)
  expectTrue((await toast()).includes('주사위'), `알림이 ${JSON.stringify(await toast())}`)
  await page.goto(BASE + 'play'); await page.waitForTimeout(900)
  await typeInEditor(page, 0, '<marquee>제주</marquee>'); await page.keyboard.press('Home'); await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight'); await page.waitForTimeout(500)
  const bar = await page.locator('.wordbar').innerText()
  expectTrue(bar.includes('<marquee>') && bar.includes('사전에서 보기'), `아래 줄이 ${JSON.stringify(bar)}`) // 옛 태그도 사전에 있어요
})

await flow('숨겨 둔 것들: 화면이 통째로 바뀌는 것은 끝나면 흔적을 남기지 않아요', async (page) => {
  const cls = () => page.evaluate(() => document.documentElement.className)
  const secret = async (word) => { await page.keyboard.press('/'); await page.keyboard.insertText(word); await page.waitForTimeout(350); const row = page.locator('.pal-list li', { hasText: '비밀' }).first(); await row.click(); await page.waitForTimeout(150) }
  await page.goto(BASE); await page.waitForTimeout(700)
  await page.keyboard.press('/'); await page.keyboard.insertText('비밀'); await page.waitForTimeout(350)
  const rows = await page.locator('.pal-list li .pal-go').allInnerTexts()
  expectTrue(rows.filter((t) => t === '비밀').length >= 12 && rows[0] === '비밀', `‘비밀’ 로 찾은 줄: ${rows.join(',')}`)
  await page.keyboard.press('Escape'); await page.waitForTimeout(150)
  await secret('상자'); expectTrue((await cls()).includes('egg-boxes'), '상자 보기가 켜지지 않아요')
  await secret('상자'); expectTrue(!(await cls()).includes('egg-boxes'), '상자 보기가 꺼지지 않아요')
  await secret('한 바퀴'); expectTrue((await cls()).includes('egg-roll'), '화면이 돌지 않아요')
  await secret('중력'); await page.waitForTimeout(600)
  expectTrue(await page.evaluate(() => [...document.querySelectorAll('#main *')].some((el) => el.style.translate)), '조각이 떨어지지 않아요')
  await secret('손전등'); expectTrue(await page.locator('.egg-torch').count() === 1, '손전등이 켜지지 않아요')
  await page.keyboard.press('Shift'); await page.waitForTimeout(3600)
  const left = await page.evaluate(() => ({ cls: document.documentElement.className, torch: document.querySelectorAll('.egg-torch').length, bits: [...document.querySelectorAll('#main *')].filter((el) => el.style.translate || el.style.rotate || el.style.transition).length }))
  expectTrue(!/egg-/.test(left.cls) && left.torch === 0 && left.bits === 0, `끝난 뒤 남은 것: ${JSON.stringify(left)}`)
  for (let i = 0; i < 5; i++) await page.locator('a.brand').click({ delay: 15 })
  expectTrue((await cls()).includes('egg-roll'), '로고를 다섯 번 눌러도 돌지 않아요')
})

await flow('숨겨 둔 것들: 하늘은 하나 · 재귀 창은 Esc 로 닫혀요 · 아무 쪽이나 펴기', async (page) => {
  const say = () => page.locator('.snack').allInnerTexts().then((t) => t.join(' '))
  const secret = async (word) => { await page.keyboard.press('/'); await page.keyboard.insertText(word); await page.waitForTimeout(350); await page.locator('.pal-list li:has(.pal-go:text-is("비밀"))').first().click(); await page.waitForTimeout(200) }
  await page.goto(BASE); await page.waitForTimeout(700)
  await secret('눈'); await secret('비')
  expectTrue(await page.locator('.snow').count() === 1 && await page.locator('.snow[data-kind="rain"]').count() === 1, '눈이 오는 동안 비를 골라도 비가 오지 않아요')
  await secret('재귀'); expectTrue((await say()).includes('혹시 ‘재귀’ 를 찾으셨나요?'), `재귀의 알림이 ${await say()}`)
  await page.keyboard.press('Escape'); await page.waitForTimeout(150)
  expectTrue(await page.locator('.pal').count() === 0, '줄을 누른 뒤에는 Esc 로 찾기 창이 닫히지 않아요')
  await page.getByRole('button', { name: '아무 쪽이나 펴기' }).click(); await page.waitForTimeout(700)
  const first = page.url(); expectTrue(/\/w\//.test(first) && (await say()).includes('쪽을 폈어요'), `편 곳이 ${first} · ${await say()}`)
  await page.getByRole('button', { name: '또 펴기' }).click(); await page.waitForTimeout(700)
  expectTrue(/\/w\//.test(page.url()) && page.url() !== first, `또 편 곳이 ${page.url()}`)
})

await flow('왜 안 되지?: 고친 곳을 보고, 벌레를 잡거나 직접 고치면 고친 코드가 돼요', async (page) => {
  const on = () => page.locator('.swap [aria-pressed="true"]').innerText(), gone = async () => await page.locator('.swap .bug').getAttribute('data-gone') !== null, say = () => page.locator('.snack').allInnerTexts().then((t) => t.join(' '))
  await page.goto(BASE + 'css/w/why-margin-auto'); await page.waitForTimeout(1200)
  expectTrue(await page.locator('.pair figure').count() === 2 && await page.locator('.fix ins').count() > 0, '두 그림이나 고친 줄이 안 보여요')
  await page.locator('.swap .bug').click(); await page.waitForTimeout(300)
  expectTrue(await on() === '고친 코드' && await gone() && (await say()).includes('버그를 잡았어요'), `벌레를 누른 뒤: ${await on()} · ${await say()}`)
  const fixed = await editorText(page)
  await page.getByRole('button', { name: '안 되는 코드', exact: true }).click(); await page.waitForTimeout(500)
  expectTrue(!(await gone()) && await editorText(page) !== fixed, '안 되는 코드로 돌아가지 않아요')
  await typeInEditor(page, 0, fixed); await page.waitForTimeout(400)
  expectTrue(await gone() && (await say()).includes('직접 고쳤네요'), `직접 고친 뒤: ${await say()}`)
  await page.getByRole('button', { name: '안 되는 코드', exact: true }).click(); await page.waitForTimeout(200)
  expectTrue(await gone(), '직접 고친 뒤 눌려 있는 단추를 또 눌렀더니 벌레가 돌아왔어요')
  await open(page, '/css/w/gap'); await open(page, '/css/w/why-margin-auto', 1200)
  expectTrue(await gone(), '고친 코드가 남아 있는데 벌레가 다시 붙었어요')
  await page.goto(BASE + 'js/w/why-sort-number'); await page.waitForTimeout(1800)
  const wrong = await page.locator('.console').innerText()
  await page.getByRole('button', { name: '고친 코드', exact: true }).click(); await page.waitForTimeout(1500)
  expectTrue(wrong && wrong !== await page.locator('.console').innerText(), `두 코드가 같은 것을 찍어요: ${wrong}`)
})

await flow('실행 화면은 창을 꽉 채우는 예시만 끝까지 커져요', async (page) => {
  await page.goto(BASE + 'html/w/div'); await page.waitForTimeout(1500)
  // 크롬은 화면 밖의 실행 화면을 쉬게 해요. 휴대폰 폭에서는 편집기 아래로 밀려나 있어서, 보이게 한 뒤에 재요
  const tall = async () => { const f = page.locator('.try iframe'); await f.scrollIntoViewIfNeeded(); await page.waitForTimeout(400); return f.evaluate((x) => x.offsetHeight) }, was = await tall()
  await typeInEditor(page, 0, `<body style="margin:0"><div style="height:${was}px">가</div>`); await page.waitForTimeout(1500)
  expectTrue(await tall() === was + 4, `높이가 창과 같은 예시: ${was} → ${await tall()}`)
  await typeInEditor(page, 0, '<body style="margin:0"><div style="height:100vh">가</div>'); await page.waitForTimeout(1500)
  expectTrue(await tall() === 440, `창을 꽉 채우는 예시: ${await tall()}`)
})

await flow('알림 창을 10초 넘게 띄워 둬도 실행 창을 닫지 않아요', async (page) => {
  await withPrefs(page, { auto: false, play: { html: '<p id="p">그대로</p>', css: '', js: "alert('잠깐'); console.log('닫은 뒤');" } })
  let asked = 0
  page.on('dialog', (d) => { asked++; setTimeout(() => void d.accept().catch(() => {}), 11_500) })
  await page.goto(BASE + 'play'); await page.waitForTimeout(13_500)
  const t = await page.locator('.console').innerText()
  expectTrue(asked === 1, `알림 창이 ${asked}번 떴어요`)
  expectTrue(t.includes('닫은 뒤') && !t.includes('10초'), `콘솔이 ${JSON.stringify(t)}`)
})

await flow('끝나지 않는 재귀 · HTML 칸의 스크립트 · 모듈 · 잡아도 도는 반복을 멈춰요', async (page) => {
  await page.goto(BASE + 'play'); await page.waitForTimeout(500)
  const fib = 'n < 2 ? n : fib(n - 1) + fib(n - 2)'
  for (const [what, play] of [
    ['재귀', { js: `function fib(n) { return ${fib} }\nconsole.log(fib(50));` }], ['화살표 재귀', { js: `const fib = (n) => ${fib};\nconsole.log(fib(50));` }],
    ['HTML 칸의 스크립트', { html: '<p>글</p><script>while (true) {}</script>' }], ['HTML 칸의 모듈', { html: '<p>글</p><script type="module">while (true) {}</script>' }],
    ['오류를 잡으며 도는 반복', { js: 'while (true) { try { for (;;) {} } catch {} }' }],
  ]) {
    // 새로 고치면 저장된 코드가 저절로 돌아요. 사파리는 멈추지 못하면 사이트까지 얼어요
    await page.evaluate((v) => localStorage.setItem('hcj', v), JSON.stringify({ v: 1, play })); await page.reload()
    await page.locator('.console').getByText(/반복이 너무 오래/).first().waitFor({ timeout: 9000 }).catch(() => { throw new Error(`${what}: 멈췄다는 말이 없어요`) })
  }
})

await flow('지킴이가 끼운 글은 콘솔에도 화면에도 보이지 않아요', async (page) => {
  const js = 'function f(a) {\n  for (;;) break;\n  return a + 1;\n}\nconst g = (x) => ({ y: x });\nconsole.log(String(f));\nconsole.log(`${g}`, f);\ndocument.querySelector("p").textContent = f;\ntry { structuredClone(g) } catch (e) { console.log(e.message) }'
  await withPrefs(page, { play: { html: '<p></p>', js } })
  await page.goto(BASE + 'play'); await page.locator('.console').getByText(/clone/).waitFor({ timeout: 5000 })
  const [a, b] = await page.locator('.console .cl-text').allInnerTexts()
  expectTrue(a === 'function f(a) {\n  for (;;) break;\n  return a + 1;\n}' && b === '(x) => ({ y: x }) ƒ f()', `함수의 원문이 ${JSON.stringify([a, b])}`)
  expectTrue(!(await page.locator('.console').innerText() + await frameText(page, 'p')).includes('__hcj'), '끼운 글이 보여요')
})

await flow('지난번에 끝나지 않은 코드는 저절로 돌지 않고, 실행을 누르면 돌아요', async (page) => {
  await page.addInitScript(() => { const set = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (k.startsWith('hcj-run:')) window.runMark = k; return set.call(this, k, v) } })
  const js = "console.log('돌았어요');", con = page.locator('.console'), ran = con.getByText('돌았어요'), held = con.getByText('지난번에 끝나지 않아서')
  const marks = () => page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('hcj-run:')).length)
  await withPrefs(page, { play: { html: '<p>글</p>', js } })
  await page.goto(BASE + 'play'); await ran.waitFor({ timeout: 5000 }); await page.waitForTimeout(200)
  expectTrue(await marks() === 0, '끝난 코드의 표시가 남았어요')
  // 돌다가 얼어서 탭이 꺼진 것처럼 표시를 남겨 둬요
  await page.evaluate(() => localStorage.setItem(window.runMark, '1')); await page.reload()
  await held.waitFor({ timeout: 5000 }); await page.waitForTimeout(700)
  expectTrue(await ran.count() === 0 && await page.locator('.play-frame iframe').count() === 0, '멈춰 둔 코드가 저절로 돌았어요')
  await page.getByRole('button', { name: '실행', exact: true }).click(); await ran.waitFor({ timeout: 5000 }); await page.waitForTimeout(200)
  expectTrue(await held.count() === 0 && await marks() === 0, '실행을 눌러 끝났는데 표시가 남았어요')
  await page.reload(); await ran.waitFor({ timeout: 5000 })
})

await flow('실행 창이 열리지 않으면 까닭을 알리고 멈춰요', async () => {
  // 새 창에서 봐요: 파이어폭스는 앞 흐름이 받아 둔 실행 창(?a · ?b)이 있으면 인터넷이 끊겨도 그냥 돌려요 (좋은 일이라 막지 않아요)
  const own = await browser.newContext({ viewport: { width: W[0], height: W[1] } }), page = await own.newPage()
  const con = page.locator('.console'), run = () => page.getByRole('button', { name: '실행', exact: true }).click()
  await withPrefs(page, { play: { html: '<p>글</p>', js: "console.log('돌았어요');" } })
  await page.goto(BASE + 'play'); await con.getByText('돌았어요').waitFor({ timeout: 5000 })
  // 끊긴 인터넷을 먼저 봐요: 파이어폭스는 가로챈 적이 있는 주소를 인터넷이 끊겨도 열어 줘요 (검사 도구의 일이에요)
  await own.setOffline(true)
  await run(); await con.getByText('실행 창을 열지 못했어요. 인터넷이').waitFor({ timeout: 6000 })
  await own.setOffline(false)
  await run(); await con.getByText('돌았어요').waitFor({ timeout: 5000 })
  await page.route(/run\.html/, (r) => r.fulfill({ status: 502, contentType: 'text/html', body: '<p>502</p>' }))
  await run(); await con.getByText('실행 창을 열지 못했어요. 통신이').waitFor({ timeout: 5000 })
  await page.waitForTimeout(300); expectTrue(page.frames().every((f) => !f.url().includes('run.html')), '오류 쪽이 남아 있어요')
  await page.unroute(/run\.html/)
  await run(); await con.getByText('돌았어요').waitFor({ timeout: 5000 })
  await own.close()
})

await flow('그림을 못 받아도 목록은 그대로 보이고, 다시 받으면 채워져요', async () => {
  const own = await browser.newContext({ viewport: { width: W[0], height: W[1] } }), page = await own.newPage()
  const BODY = /\/data\/css\/flex\.ts|\/assets\/flex-[\w-]+\.js/, WORDS = /\/data\/words\.json|\/assets\/words-[\w-]+\.js/
  const note = page.locator('.snack[role="alert"]'), gap = page.locator('.cards a[href="/css/w/gap"]')
  let asked = 0
  await page.route(BODY, (r) => r.abort()); await page.route(WORDS, (r) => { asked++; return r.abort() })
  await page.goto(BASE + 'css?f=layout'); await note.waitFor({ timeout: 8000 })
  expectTrue(await page.locator('.cards a').count() > 50 && await gap.count() === 1, '그림을 못 받았더니 목록까지 사라졌어요')
  // 찾는 말 묶음도 못 받은 때: 이름으로 찾고, 같은 것을 되풀이해 받지 않아요
  await page.locator('.band input').fill('gap'); await page.waitForTimeout(2000)
  expectTrue(await gap.count() === 1, '이름으로 찾지 못해요')
  expectTrue(asked > 0 && asked < 4, `못 받은 묶음을 ${asked}번 받으려 했어요`)
  // 찾던 말을 지우면 묶음의 그림을 저절로 다시 받아 봐요. 그것도 못 받은 다음에 이어져요
  await page.locator('.band input').fill(''); await page.waitForTimeout(800)
  expectTrue(await note.count() === 1, `알림이 ${await note.count()}개예요`)
  await page.unroute(BODY); await page.unroute(WORDS)
  await note.getByRole('button').click(); await note.waitFor({ state: 'detached', timeout: 8000 })
  expectTrue(await page.evaluate(() => document.activeElement?.id === 'main'), '다시 받기를 누른 뒤 초점을 잃어요')
  await page.waitForFunction(() => document.querySelector('.cards a[href="/css/w/gap"] .card-pic')?.childElementCount, null, { timeout: 8000 })
  await own.close()
})

await flow('글이 늦게 와도 쓰던 곳의 초점과 보던 자리를 지켜요', async () => {
  const own = await browser.newContext({ viewport: { width: W[0], height: W[1] } }), page = await own.newPage()
  // 목차의 첫 카드들은 글이 먼저 와 있어서 바로 열려요. 그 항목이 든 파일은 2.5초 뒤에 와요
  const BODY = /\/data\/css\/box\.ts|\/assets\/box-[\w-]+\.js/
  await page.route(BODY, async (r) => { await new Promise((f) => setTimeout(f, 2500)); await r.continue() })
  await page.goto(BASE + 'css'); const came = page.waitForResponse(BODY, { timeout: 15000 })
  await page.locator('.cards a[href="/css/w/padding"]').click()
  await page.locator('.dh-acts button').first().focus()
  await came; await page.waitForTimeout(600)
  expectTrue(await page.evaluate(() => !!document.activeElement?.closest('.dh-acts')), '글이 다 오면서 쓰던 곳의 초점을 뺏었어요')
  // 글을 기다리는 동안 찾기 창을 열어 적고 있으면 그대로 두고, 가만히 기다렸으면 새 글로 옮겨요
  for (const typing of [true, false]) {
    const slow = await own.newPage(); await slow.route(BODY, async (r) => { await new Promise((f) => setTimeout(f, 2500)); await r.continue() })
    await slow.goto(BASE + 'css'); await slow.locator('.cards').first().waitFor(); const late = slow.waitForResponse(BODY, { timeout: 15000 })
    await open(slow, '/css/w/box-sizing', 200)
    if (typing) { await slow.keyboard.press('Meta+k'); await slow.keyboard.type('여백') }
    await late; await slow.locator('.dh-title').waitFor({ timeout: 8000 }); await slow.waitForTimeout(400)
    const where = () => slow.evaluate(() => document.activeElement?.closest('.pal') ? '찾기 창' : document.activeElement?.matches('article.detail') ? '새 글' : document.activeElement?.tagName)
    // 컴퓨터가 바쁘면 화면이 그려진 뒤 초점이 조금 늦게 가요. 4초까지 지켜봐요
    let at = await where(); for (let n = 0; n < 20 && at !== (typing ? '찾기 창' : '새 글'); n++) { await slow.waitForTimeout(200); at = await where() }
    expectTrue(at === (typing ? '찾기 창' : '새 글'), `글이 늦게 온 뒤 초점이 ${at} 에 있어요 (${typing ? '찾기 창에 적던 중' : '기다리던 중'})`)
    await slow.close()
  }
  // 그림 목록은 카드 크기가 정해져 있어서, 그림이 오기 전에도 보던 자리로 돌아가요
  // (처음 그려질 때 화면을 맨 위로 맞춰요. 그보다 먼저 굴리면 굴린 것이 되돌려져요)
  await page.goto(BASE + 'css?f=all'); await page.waitForTimeout(400); await page.evaluate(() => scrollTo(0, 3000)); await page.waitForTimeout(200)
  await page.reload(); await page.locator('.cards a').first().waitFor({ timeout: 8000 }); await page.waitForTimeout(300)
  const y = await page.evaluate(() => scrollY)
  expectTrue(Math.abs(y - 3000) < 4, `새로 고친 뒤 보던 자리가 아니에요 (${y})`)
  await own.close()
})

await flow('갈래로 내려가는 단추는 모두 제자리로 가요', async (page) => {
  let seen = 0
  for (const l of ['html', 'css', 'js']) {
    await page.goto(BASE + l); await page.locator('.fams a').first().waitFor({ timeout: 8000 })
    for (const href of await page.locator('.fams a').evaluateAll((all) => all.map((a) => a.getAttribute('href')))) {
      await open(page, href, 250)
      const off = await page.evaluate(() => [...document.querySelectorAll('.jumps button')].map((b) => { b.click(); return document.activeElement?.id.startsWith('cat-') ? '' : b.textContent }))
      seen += off.length
      expectTrue(!off.some(Boolean), `${href} 에서 눌러도 그대로인 단추: ${off.filter(Boolean)}`)
    }
  }
  expectTrue(seen > 40, `갈래 단추를 ${seen}개밖에 못 봤어요`)
})

await flow('사전 본문이나 편집기를 못 받아도 이어서 쓸 수 있어요', async () => {
  const fresh = async () => (await browser.newContext({ viewport: { width: W[0], height: W[1] } })).newPage()
  let page = await fresh()
  const BODY = /\/data\/css\/flex\.ts|\/assets\/flex-[\w-]+\.js/, EDITOR = /\/ui\/Code\.tsx|\/assets\/Code-[\w-]+\.js/
  const name = page.locator('.dh-title code').first(), again = page.getByRole('button', { name: '다시 받기' })
  // 잠깐 끊긴 때: 다른 언어의 본문이 그사이 잘 와도 '받는 중' 으로 바뀌어 멈추지 않고, 이어진 뒤 다시 받으면 열려요
  await page.route(BODY, (r) => r.abort())
  await page.goto(BASE + 'html/w/nav'); await name.waitFor({ timeout: 8000 }); await page.waitForTimeout(2500)
  await open(page, '/css/w/gap'); await again.waitFor({ timeout: 8000 })
  await page.unroute(BODY)
  await again.click(); await page.waitForFunction(() => document.querySelector('.dh-title code')?.textContent === 'gap', null, { timeout: 8000 })
  // 새 판이 올라가서 옛 묶음이 서버에 없는 때: 다시 받기가 화면을 새로 열어요
  await page.route(BODY, (r) => r.fulfill({ status: 404, contentType: 'text/html', body: '' }))
  await page.goto(BASE + 'css/w/gap'); await again.waitFor({ timeout: 8000 })
  await page.evaluate(() => { window.oldPage = true })
  await again.click(); await page.waitForFunction(() => !window.oldPage, null, { timeout: 8000 })
  await page.context().close()
  // 목록에서 바로 찾은 때: 찾은 것의 그림을 바로 받고, 못 받으면 알려 줘요
  page = await fresh()
  await page.route(BODY, (r) => r.abort())
  await page.goto(BASE + 'css'); await page.locator('.band .search input').fill('flex-wrap'); const pics = page.locator('.cards li:first-child .card-pic > *'), part = page.locator('.snack[role="alert"]').getByRole('button', { name: '다시 받기' })
  await part.waitFor({ timeout: 8000 }); expectTrue(await pics.count() === 0, '못 받은 항목에 그림이 있어요')
  await page.unroute(BODY)
  await part.click(); await pics.first().waitFor({ timeout: 8000 }); expectTrue(await part.count() === 0, '다시 받은 뒤에도 알림이 남아 있어요')
  await page.context().close()
  // 편집기 묶음만 못 받은 때: 글 상자로 대신해서 고치고 실행할 수 있고, 이어지면 다음 화면부터 편집기가 나와요 (받아 둔 묶음을 쓰지 않게 새 창에서 봐요)
  page = await fresh()
  await page.route(EDITOR, (r) => r.abort())
  await page.goto(BASE + 'html/w/nav'); const box = page.locator('.try textarea').first(); await box.waitFor({ timeout: 8000 })
  await box.fill('<b>글 상자로 고쳤어요</b>'); await page.waitForTimeout(900)
  expectTrue(/글 상자로 고쳤어요/.test(await frameText(page)), '글 상자에서 고친 것이 실행 화면에 나오지 않아요')
  // ⌘ + Enter 와 오류의 '몇 번째 줄' 도 글 상자에서 그대로 돼요
  await page.goto(BASE + 'play'); await page.getByRole('tab', { name: 'JS' }).or(page.locator('[data-tab="js"]')).first().click().catch(() => {}); const js = page.locator('textarea[aria-label="JS 편집기"]'); await js.waitFor({ timeout: 8000 })
  await js.fill("console.log('하나');\n없는이름();"); await js.press('Control+Enter'); const line = page.getByRole('button', { name: /2번째 줄/ }); await line.waitFor({ timeout: 8000 }); await line.click()
  expectTrue(await js.evaluate((el) => document.activeElement === el && el.value.slice(el.selectionStart) === '없는이름();'), '오류의 줄로 가지 않아요')
  await page.unroute(EDITOR)
  await open(page, '/html/w/button'); await page.locator('.try .cm-editor').first().waitFor({ timeout: 8000 })
  await page.context().close()
})

await flow('멈추기: 금방 끝나면 나오지 않고, 오래 걸리면 콘솔 없는 예시에도 나와요', async (page) => {
  await page.addInitScript(() => document.addEventListener('DOMContentLoaded', () => new MutationObserver(() => { if ([...document.querySelectorAll('button')].some((b) => b.textContent === '멈추기')) window.sawStop = true }).observe(document.body, { childList: true, subtree: true })))
  await page.route('https://slow.test/**', () => {}) // 답하지 않는 주소
  await page.goto(BASE + 'html/w/button'); await page.waitForTimeout(1200)
  await typeInEditor(page, 0, '<b>금방</b>'); await page.waitForTimeout(1500)
  expectTrue(await page.evaluate(() => !window.sawStop), '금방 끝나는 코드인데 멈추기가 깜빡였어요')
  await typeInEditor(page, 0, '<b>느림</b><script src="https://slow.test/a.js"></script>')
  const stop = page.getByRole('button', { name: '멈추기' })
  await stop.waitFor({ timeout: 4000 })
  await page.getByText('아직 끝나지 않았어요').waitFor({ timeout: 12_000 })
  await stop.click()
  expectTrue(await stop.count() === 0 && await page.locator('.try iframe').count() === 0, '멈추기를 눌러도 멈추지 않아요')
})

await flow('지킴이가 못 막는 계산도 실행 · 멈추기 · 다른 화면으로 벗어나요', async (page) => {
  // 5초짜리 계산을 돌려 재 보면 사이트가 크롬은 0.07초, 사파리 엔진과 파이어폭스는 5초 멈춰요. 그때는 위의 '지난번에 끝나지 않은 코드…' 가 지켜요
  if (!CHROME) return '이 브라우저는 실행 창이 멈추면 사이트도 같이 멈춰요'
  const btn = (name) => page.getByRole('button', { name, exact: true }), fixed = page.locator('.console').getByText('고쳤어요')
  const stuck = async () => { await typeInEditor(page, 2, "eval('while (true) {}');"); await btn('멈추기').waitFor({ timeout: 5000 }) }
  await withPrefs(page, { tab: 'js', play: { html: '<p>글</p>', js: '' } })
  // 사전에서 넘어와야 해요: 앞 화면의 실행 창이 방문 기록에 남으면 벗어나는 길이 막혀요 (run.ts 의 leave)
  await page.goto(BASE + 'html/w/button'); await page.waitForTimeout(900); await open(page, '/play')
  for (const [what, out] of [['실행', () => btn('실행').click()], ['멈추기 뒤 실행', async () => { await btn('멈추기').click(); await btn('실행').click() }]]) {
    await stuck(); await typeInEditor(page, 2, "console.log('고쳤어요')"); await out()
    await fixed.waitFor({ timeout: 4000 }).catch(() => { throw new Error(`${what}(으)로 벗어나지 못해요`) })
  }
  for (let i = 0; i < 10; i++) await btn('실행').click()
  await page.waitForTimeout(500); expectTrue(await fixed.count() === 1 && await page.locator('iframe').count() === 1, '여러 번 눌렀더니 결과나 창이 겹쳐요')
  await stuck(); await typeInEditor(page, 2, "console.log('고쳤어요')"); await page.waitForTimeout(1300); await page.reload()
  await fixed.waitFor({ timeout: 4000 }).catch(() => { throw new Error('고치고 새로 고친 화면에서 고친 코드가 돌지 않아요') })
  await stuck(); await open(page, '/html/w/button', 900)
  expectTrue(await frameText(page, 'button') !== null, '떠난 뒤 다음 화면의 예시가 돌지 않아요')
  // 배우기는 보이지 않는 검사 창까지 같이 멈춰요
  await open(page, '/js/learn/1', 1200); await typeInEditor(page, 0, "eval('while (true) {}');"); await btn('멈추기').waitFor({ timeout: 5000 }); await open(page, '/js/learn/2')
  await page.locator('.console .cl').first().waitFor({ timeout: 4000 }).catch(() => { throw new Error('배우기의 다음 단계가 돌지 않아요') })
})

await flow('인터넷이 없어도 열리는 사이트(내 컴퓨터)에서 알림 창을 띄워 두면 창을 닫지 않아요', async (page) => {
  await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'onLine', { get: () => false }))
  await withPrefs(page, { play: { html: "<p>글</p><script>alert('잠깐'); console.log('닫은 뒤')</script>" } })
  page.on('dialog', (d) => setTimeout(() => void d.accept().catch(() => {}), 4500))
  await page.goto(BASE + 'play'); await page.locator('.console').getByText('닫은 뒤').waitFor({ timeout: 9000 })
  expectTrue(!(await page.locator('.console').innerText()).includes('열지 못했어요'), '열린 창을 열지 못했다고 해요')
})

await flow('알림 창이 막 열릴 때 실행을 또 눌러도 브라우저가 죽지 않아요', async (page) => {
  // 실행을 두 번 누르면 두 번째 누름이 알림 창과 겹칠 수 있어요. 그때 창을 떼면 크롬이 통째로 죽어요
  let asked = 0
  page.on('dialog', (d) => { if (++asked === 1) void page.evaluate(() => [...document.querySelectorAll('button')].find((b) => b.textContent === '실행').click()).catch(() => {}); setTimeout(() => void d.accept().catch(() => {}), 900) })
  await withPrefs(page, { play: { html: '<p>글</p>', js: "alert('잠깐'); console.log('닫은 뒤');" } })
  await page.goto(BASE + 'play'); await page.locator('.console').getByText('닫은 뒤').first().waitFor({ timeout: 9000 }); await page.waitForTimeout(1500)
  expectTrue(asked === 2 && await page.locator('.console .cl').count() === 1, `알림 ${asked}번, 콘솔 ${JSON.stringify(await page.locator('.console').innerText())}`)
})

await flow('작업대: 읽지 못하는 나눔 링크를 열어도 쓰던 화면이 그대로예요', async (page) => {
  await withPrefs(page, { play: { html: '<p>쓰던 글</p>' } })
  await page.goto(BASE + 'play'); await page.waitForTimeout(900); await open(page, '#/play/s/zzz')
  await page.getByText('링크에 담긴 코드를 읽지 못했어요').waitFor({ timeout: 3000 })
  expectTrue(await frameText(page, 'p') === '쓰던 글', '실행 화면이 비었어요')
})

await flow('나눔 링크로 받은 코드는 실행을 한 번 누를 때까지 저절로 돌지 않아요', async (page) => {
  const link = BASE + 'play#/play/s/j' + Buffer.from(JSON.stringify({ h: '<p>받은 글</p>', c: '', j: "console.log('받은 코드가 돌았어요')" })).toString('base64url')
  const line = (p, text) => p.locator('.console').getByText(text, { exact: true })
  const quiet = async (p, what) => {
    await p.waitForTimeout(1300)
    expectTrue((await p.locator('.cm-content').first().innerText()).includes('받은 글'), `${what}: 받은 코드가 없어요`)
    expectTrue(await line(p, '받은 코드가 돌았어요').count() === 0 && await line(p, '내 코드').count() === 0, `${what}: 저절로 돌았어요`)
    expectTrue(await p.locator('.play-empty').getByText('나눔 링크로 받은 코드').count() === 1, `${what}: 안 돌린 까닭이 없어요`)
  }
  await withPrefs(page, { play: { html: '<p>내 글</p>', js: "console.log('내 코드')" } })
  await page.goto(BASE + 'play'); await line(page, '내 코드').waitFor({ timeout: 5000 })
  const other = await ctx.newPage(); await other.goto(BASE + 'play'); await line(other, '내 코드').waitFor({ timeout: 5000 })
  await page.goto(link); await quiet(page, '링크 열기'); await quiet(other, '열려 있던 다른 탭'); await other.close()
  await page.reload(); await quiet(page, '새로 고침')
  await open(page, '/html'); await open(page, '/play'); await quiet(page, '다른 화면에 다녀오기')
  await page.goto(link); await quiet(page, '같은 링크 한 번 더')
  await page.getByRole('button', { name: '되돌리기' }).click(); await line(page, '내 코드').waitFor({ timeout: 5000 })
  await page.locator('.snack button', { hasText: '취소' }).click(); await quiet(page, '되돌렸다 취소')
  await typeInEditor(page, 0, '<p>받은 글을 고침</p>'); await quiet(page, '고치기')
  // 한 번 누르면 그다음부터는 고칠 때도, 새로 고칠 때도 저절로 돌아요
  await page.getByRole('button', { name: '실행해 보기' }).click(); await line(page, '받은 코드가 돌았어요').waitFor({ timeout: 5000 })
  expectTrue(await page.locator('.play-empty').count() === 0, '돌린 뒤에도 안내가 남아요')
  await typeInEditor(page, 0, '<p>받은 글을 또 고침</p>'); await page.waitForTimeout(1300)
  expectTrue(await frameText(page, 'p') === '받은 글을 또 고침', '실행을 누른 뒤에도 저절로 돌지 않아요')
  await page.reload(); await line(page, '받은 코드가 돌았어요').waitFor({ timeout: 5000 })
})

await flow('작업대를 두 탭에 열어도 고치는 탭이 저절로 돌아요', async (page) => {
  await page.goto(BASE + 'play'); await page.waitForTimeout(900)
  const other = await ctx.newPage(); await other.goto(BASE + 'play'); await other.waitForTimeout(900)
  for (let i = 1; i < 5; i++) {
    // 0.3초쯤 걸리는 코드: 다른 탭이 먼저 돌리는 동안 이 탭도 돌려요
    await typeInEditor(page, 0, `<p>글 ${i}</p><script>const t = Date.now(); while (Date.now() - t < 300) {}</script>`); await page.waitForTimeout(1700)
    expectTrue(!(await page.locator('.console').innerText()).includes('지난번에') && await frameText(page, 'p') === `글 ${i}`, `${i}번째로 고친 코드를 멈춰 뒀어요`)
  }
  await other.close()
})

await flow('코드가 parent · Node 같은 이름을 써도 콘솔과 끝 알림이 멀쩡해요', async (page) => {
  const js = "const parent = 1, performance = 2, clearTimeout = 3;\nclass Node { constructor(v) { this.v = v; } }\nclass Set {}\nclass Event {}\nconsole.log(new Node(7), [parent, performance, clearTimeout]);"
  await withPrefs(page, { play: { html: '<p>글</p>', js } })
  await page.goto(BASE + 'play'); await page.locator('.console').getByText('Node {v: 7} [1, 2, 3]').waitFor({ timeout: 4000 })
  await page.waitForTimeout(1000); expectTrue(await page.getByRole('button', { name: '멈추기' }).count() === 0, '끝났는데 멈추기가 남아요')
})

await flow('뒤로 가기로 되살아난 화면이 그사이의 기록을 지우지 않아요', async (page) => {
  await page.goto(BASE + 'css/w/gap'); await page.waitForTimeout(900)
  // 사파리는 얼려 둔 화면(bfcache)에 storage 알림을 주지 않아요. 다른 주소에서 책갈피를 담고 뒤로 온 것처럼 해요
  await page.evaluate(() => { localStorage.setItem('hcj', JSON.stringify({ ...JSON.parse(localStorage.getItem('hcj') ?? '{}'), v: 1, marks: ['html:button'] })); window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })) })
  await open(page, '/css/w/grid')
  const now = await prefs(page)
  expectTrue(now.marks.join() === 'html:button' && now.recent[0] === 'css:grid', `책갈피 ${JSON.stringify(now.marks)} · 최근 ${JSON.stringify(now.recent)}`)
})

await flow('찾기 창에는 방금 본 것이 바로 나와요', async (page) => {
  await page.goto(BASE); await page.waitForTimeout(700)
  for (const h of ['/css/w/gap', '/html/w/button']) await open(page, h, 400)
  const titles = async () => { await page.keyboard.press('Meta+k'); await page.waitForTimeout(250); const t = (await page.locator('.pal-item').allInnerTexts()).join(' | '); await page.keyboard.press('Escape'); await page.waitForTimeout(150); return t }
  const a = await titles(); expectTrue(a.includes('<button>') && a.includes('gap'), `최근에 본 것이 ${a}`)
  await open(page, '/css/w/grid', 400); const b = await titles(); expectTrue(/grid/.test(b), `그 뒤에 본 것이 없어요: ${b}`)
})

await flow('코드가 너무 크면 하얀 창 대신 까닭을 알려요', async (page) => {
  await withPrefs(page, { play: { html: '<p>큼</p>', css: '/*' + 'a'.repeat(2_100_000) + '*/', js: '' }, tab: 'html' })
  await page.goto(BASE + 'play'); await page.waitForTimeout(2500)
  expectTrue((await page.locator('.console').innerText()).includes('코드가 너무 커서'), '너무 크다는 말이 없어요')
})

await flow('목록으로 돌아오면 보던 자리, 찾기 창은 뒤로 가면 닫혀요', async (page) => {
  await page.goto(BASE + 'css'); await page.waitForTimeout(1200)
  // 휴대폰의 목차는 짧아서 2500 까지 내려가지 않아요. 실제로 내려간 자리와 견줘요
  const y = await page.evaluate(() => { scrollTo(0, 2500); return scrollY }); await page.waitForTimeout(200)
  expectTrue(y > 200, `목록이 ${y} 까지만 내려가요`)
  await open(page, '/css/w/grid')
  const back = page.locator('.dh-back')
  if (await back.isVisible()) {
    await back.click(); await page.waitForTimeout(800)
    expectTrue(Math.abs(await page.evaluate(() => scrollY) - y) < 3, `목록의 자리가 ${await page.evaluate(() => scrollY)} (떠날 때 ${y})`)
    await open(page, '/css/w/grid')
  }
  await open(page, '/css/w/gap'); await page.keyboard.press('Meta+k'); await page.waitForTimeout(250)
  expectTrue(await page.locator('.pal').count() === 1, '찾기 창이 열리지 않아요')
  await page.goBack(); await page.waitForTimeout(600)
  expectTrue(await page.locator('.pal').count() === 0, '뒤로 갔는데 찾기 창이 남아 있어요')
})

await flow('CSS 사전에서 작업대를 열면 CSS 칸이 열려요', async (page) => {
  await page.goto(BASE + 'css/w/border-radius'); await page.waitForTimeout(900)
  await page.getByRole('button', { name: '작업대에서 열기' }).first().click(); await page.waitForTimeout(800)
  expectTrue(await page.locator('.play-ed [role=tab][aria-selected=true]').textContent().then((t) => t.startsWith('CSS')), 'CSS 칸이 아니에요')
})

await flow('키보드: 건너뛰기는 본문으로, 보이지 않는 실행 창에는 서지 않아요', async (page) => {
  await page.goto(BASE + 'js/w/array-map'); await page.waitForTimeout(1500)
  await page.evaluate(() => document.querySelector('.skip').focus()); await page.keyboard.press('Enter'); await page.waitForTimeout(150)
  expectTrue(await page.evaluate(() => document.activeElement.id) === 'doc', '건너뛰기가 본문으로 가지 않아요')
  const hidden = await page.evaluate(() => [...document.querySelectorAll('iframe')].filter((f) => { const r = f.getBoundingClientRect(); return (r.width < 2 || r.height < 2 || r.right < 0) && (f.tabIndex >= 0 || f.getAttribute('aria-hidden') !== 'true') }).length)
  expectTrue(hidden === 0, `보이지 않는 실행 창 ${hidden}개에 초점이 서요`)
})

await flow('없는 주소는 없다고 알려요', async (page) => {
  for (const [h, text] of [['nope', '아무것도 없어요'], ['html/nope', '아무것도 없어요'], ['html/w/nope', 'HTML 사전에 ‘nope’ 항목이 없어요'], ['js/learn/99', 'JS 배우기에는 그런 단계가 없어요'], ['css/tools/nope', '아무것도 없어요'], ['css/w/gap/extra', '아무것도 없어요']]) {
    await page.goto(BASE + h); await page.waitForTimeout(700)
    expectTrue((await page.locator('#main').innerText()).includes(text), `/${h} 에서 없다고 하지 않아요`)
  }
  for (const h of ['', '#', 'html/', 'html/w/', 'css/tools/color', 'html/w/button?x=1']) {
    await page.goto(BASE + h); await page.waitForTimeout(500)
    expectTrue(!/없어요\n/.test((await page.locator('#main').innerText()).slice(0, 60)), `있는 주소 /${h} 를 없다고 해요`)
  }
})

await flow('작업대: 내려받은 파일은 연습 그림을 사이트 주소로 불러와요', async (page) => {
  await withPrefs(page, { play: { html: '<img src="mountain.svg" alt="산">', css: "body { background: url('weather.svg'); }", js: "fetch('cities.json');" } })
  await page.goto(BASE + 'play'); await page.waitForTimeout(900)
  const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: '내려받기' }).click()])
  const chunks = []; for await (const c of await file.createReadStream()) chunks.push(c)
  const t = Buffer.concat(chunks).toString()
  for (const f of ['mountain.svg', 'weather.svg', 'cities.json']) expectTrue(t.includes(`${BASE}ex/${f}`), `${f} 주소가 그대로예요`)
  expectTrue(t.startsWith('\uFEFF<!doctype html>'), '맨 앞에 UTF-8 표시(BOM)가 없어요: 옛 글자표를 적은 코드의 한글이 깨져요')
})

// ── 2026-12-11 첫 화면 · 목차 · 소개를 새로 짠 뒤의 흐름 ──
await flow('첫 화면: 기둥은 목차로, 찾기 칸은 찾기 창으로, 오늘의 낱말은 그 항목으로', async (page) => {
  await page.goto(BASE + ''); await page.waitForTimeout(700)
  expectTrue(await page.locator('.daily .card').count() === 3, '오늘의 낱말이 셋이 아니에요')
  await page.locator('.cover-find').press('Enter'); await page.waitForTimeout(150) // 사파리는 마우스로 누른 단추에 초점을 주지 않아서 키보드로 열어요
  expectTrue(await page.getByRole('dialog', { name: '사전에서 찾기' }).isVisible(), '찾기 창이 안 열려요')
  await page.keyboard.press('Escape'); await page.waitForTimeout(150)
  expectTrue(await page.evaluate(() => document.activeElement?.className === 'cover-find'), '찾기 창을 닫은 뒤 초점이 찾기 칸으로 안 돌아와요')
  for (const l of ['html', 'css', 'js']) {
    await page.locator(`.wall a[data-l=${l}]`).click(); await page.waitForTimeout(350)
    expectTrue(page.url().endsWith(`/${l}`) && await page.locator(`.contents[data-l=${l}] .cards > li`).count() === 10, `${l} 기둥이 목차를 안 열어요`)
    await page.goBack(); await page.waitForTimeout(300)
  }
  const href = await page.locator('.daily .card').nth(1).getAttribute('href')
  await page.locator('.daily .card').nth(1).click(); await page.waitForTimeout(500)
  expectTrue(page.url().endsWith(href) && await page.locator('.dh-title').isVisible(), '오늘의 낱말이 항목을 안 열어요')
})
await flow('목차: 묶음 · 찾기 · 그림과 표 · 없는 말, 뒤로 가면 보던 묶음', async (page) => {
  await page.goto(BASE + 'css'); await page.waitForTimeout(600)
  const n = async () => Number((await page.locator('.shelf-h small').textContent()).replace(/\D/g, ''))
  expectTrue(await page.locator('.tile').count() === 9, '묶음이 아홉이 아니에요')
  await page.locator('.tile', { hasText: '배치' }).click(); await page.waitForTimeout(400)
  const layout = await n()
  expectTrue(page.url().endsWith('?f=layout') && layout > 30 && await page.locator('.tile[aria-current]').count() === 1, '묶음이 안 걸러져요')
  await page.getByRole('button', { name: '표', exact: true }).click(); await page.waitForTimeout(250)
  expectTrue(await page.locator('.shelf tbody tr').count() === layout && await page.locator('.cards').count() === 0, '표로 안 바뀌어요')
  const find = page.locator('.band input')
  await find.fill('둥글게'); await page.waitForTimeout(400)
  expectTrue((await page.locator('.shelf tbody tr').first().textContent()).includes('border-radius'), '다른 묶음의 항목을 못 찾아요')
  expectTrue(await page.locator('.shelf-h small[aria-live=polite]').count() === 1, '찾은 수를 알려 주지 않아요')
  await find.fill('쀍뿔'); await page.waitForTimeout(400)
  expectTrue(await n() === 0 && await page.locator('.shelf .empty').isVisible(), '없는 말에 안내가 없어요')
  await find.fill(''); await page.waitForTimeout(400)
  await page.getByRole('button', { name: '그림', exact: true }).click(); await page.waitForTimeout(300)
  await page.locator('.cards > li > a').nth(3).click(); await page.waitForTimeout(500)
  expectTrue(page.url().includes('/css/w/') && (await title(page)).length > 1, '카드를 눌러도 항목이 안 열리거나 초점이 항목으로 안 가요')
  await page.goBack(); await page.waitForTimeout(500)
  expectTrue(page.url().endsWith('?f=layout') && await n() === layout, '뒤로 가도 보던 묶음이 아니에요')
  await page.goto(BASE + 'css?f=all'); await page.waitForTimeout(700)
  expectTrue(await n() > 500, '모두 보기가 모두를 안 보여 줘요')
})
await flow('오류 글: 콘솔의 오류에서 사전으로 가고, 틀린 코드와 고친 코드를 바꿔 봐요', async (page) => {
  await page.goto(BASE + 'js/w/array-map'); await page.waitForTimeout(1200)
  await typeInEditor(page, 0, '[].reduce((a, b) => a + b);'); await page.keyboard.press('Meta+Enter'); await page.waitForTimeout(1200)
  expectTrue((await page.locator('.cl-hint').innerText()).includes('처음 값'), '따로 적은 풀이가 없는 오류에 항목의 쉬운 설명이 안 나와요')
  await typeInEditor(page, 0, 'const trip = undefined;\nconsole.log(trip.city);'); await page.keyboard.press('Meta+Enter'); await page.waitForTimeout(1200)
  await page.locator('.cl-more').click(); await page.waitForTimeout(1500)
  expectTrue(page.url().endsWith('/js/w/msg-read-undefined'), `오류에서 간 곳이 ${page.url()}`)
  expectTrue(await page.locator('.says dd').count() === 3, '세 브라우저의 글이 셋이 아니에요')
  const red = page.locator('.console .cl[data-kind="error"]')
  expectTrue(await red.count() === 1 && await page.locator('.cl-more').count() === 0, '틀린 코드의 오류가 안 나오거나, 보고 있는 항목으로 또 가라고 해요')
  await page.getByRole('button', { name: '고친 코드', exact: true }).click(); await page.waitForTimeout(1500)
  expectTrue(await red.count() === 0 && (await page.locator('.console').innerText()).includes('아직 없어요'), `고친 코드의 콘솔이 ${JSON.stringify(await page.locator('.console').innerText())}`)
})
await flow('만들기: 목차의 칸에서 카드를 열면 결과가 바로 나오고, 찾기 창에서도 찾아요', async (page) => {
  await page.goto(BASE + 'css'); await page.waitForTimeout(600)
  await page.locator('.tile', { hasText: '만들기' }).click(); await page.waitForTimeout(400)
  expectTrue(page.url().endsWith('?f=make'), `만들기 묶음의 주소가 ${page.url()}`)
  // 카드 속의 떠 있는 창은 작은 화면의 가운데예요. 무대의 다른 여백 규칙에 지면 바닥에 붙어요
  const modal = page.locator('a.card[href$="/css/w/make-modal"]'); await modal.scrollIntoViewIfNeeded(); await modal.locator('dialog').waitFor()
  expectTrue(await modal.locator('dialog').evaluate((d) => { const s = getComputedStyle(d); return s.position === 'fixed' && Math.abs(parseFloat(s.marginTop) - parseFloat(s.marginBottom)) < 1 }), '카드 속의 떠 있는 창이 가운데에 없어요')
  await page.locator('a.card[href$="/css/w/make-triangle"]').click(); await page.waitForTimeout(800)
  expectTrue((await title(page)).includes('세모') && await frameText(page) !== null, '세모 항목이나 실행 화면이 안 나와요')
  await page.keyboard.press('Escape'); await page.keyboard.press('/'); await page.keyboard.insertText('주사위 만들기'); await page.waitForTimeout(400); await page.keyboard.press('Enter'); await page.waitForTimeout(900)
  expectTrue(page.url().endsWith('/js/w/make-dice'), `찾기 창에서 간 곳이 ${page.url()}`)
})
await flow('두 번 눌러도 처음 누른 화면에 남아요', async (page) => {
  // 첫 누름에 화면이 바뀌어서, 둘째 누름이 그 자리에 새로 온 링크로 한 번 더 들어갔어요
  for (const [from, link, to] of [['', '.cover-go a', 'html/learn'], ['html', 'a.card', 'html/w/h1'], ['js', 'a.card', 'js/w/console-log']]) {
    await page.goto(BASE + from); await page.waitForTimeout(700)
    const l = page.locator(link).first(); await l.scrollIntoViewIfNeeded(); const r = await l.boundingBox()
    await page.mouse.dblclick(r.x + r.width / 2, r.y + Math.min(r.height / 2, 60), { delay: 30 }); await page.waitForTimeout(500)
    expectTrue(page.url() === BASE + to, `/${from} 에서 두 번 누르니 ${page.url()} 로 갔어요`)
  }
  // 찾기 창의 줄은 링크가 아니고 새 화면에는 class 없는 링크가 있어요. 휴대폰의 두 번 탭은 둘 다 detail 이 1 이에요
  for (const detail of [2, 1]) {
    await page.goto(BASE + 'css/w/gap'); await page.waitForTimeout(700)
    const got = await page.evaluate((detail) => {
      const tap = (el, detail) => el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail, clientX: 200, clientY: 200 }))
      const li = document.createElement('li'), a = document.createElement('a'); a.href = '/js'; document.body.append(li, a)
      tap(li, 1); tap(a, detail); return location.pathname
    }, detail)
    expectTrue(got === '/css/w/gap', `줄을 두 번 누르니(detail ${detail}) 새로 온 링크까지 눌렸어요`)
  }
})
await flow('항목 옆 목록: 화살표로 옮기고, Enter 로 열면 초점이 항목으로, 찾은 수를 알려요', async (page) => {
  if (W[0] < 1024) return // 태블릿 · 휴대폰에는 옆 목록이 없어요
  await page.goto(BASE + 'js/w/array-map'); await page.waitForTimeout(900)
  await page.locator('.row[aria-current=true]').focus()
  await page.keyboard.press('ArrowDown'); await page.keyboard.press('ArrowDown'); await page.keyboard.press('ArrowUp')
  const to = await page.evaluate(() => document.activeElement.getAttribute('href'))
  await page.keyboard.press('Enter'); await page.waitForTimeout(500)
  expectTrue(to !== '/js/w/array-map' && page.url().endsWith(to) && (await title(page)).length > 1, `화살표와 Enter 로 ${to} 가 안 열려요`)
  await page.locator('.index input').fill('거꾸로')
  expectTrue(await page.locator('.index-opts [aria-live=polite]', { hasText: /찾은 것 \d+개/ }).waitFor({ timeout: 3000 }).then(() => true, () => false), '찾은 수를 알려 주지 않아요')
  // 입문은 쉬운 이름이 먼저, 전문은 코드 이름이 먼저
  const first = () => page.locator('.row .nm > *').first().evaluate((x) => x.className)
  expectTrue(/nm-ko/.test(await first()), '입문인데 코드 이름이 먼저예요')
  await page.getByRole('button', { name: '전문' }).click(); await page.waitForTimeout(200)
  expectTrue(/nm-code/.test(await first()), '전문인데 쉬운 이름이 먼저예요')
})
await flow('찾기 창: 고르면 초점이 새 항목으로, Esc 면 있던 자리로', async (page) => {
  await page.goto(BASE + 'html/w/button'); await page.waitForTimeout(800)
  const find = page.locator('.top .find')
  await find.focus(); await page.keyboard.press('Enter'); await page.keyboard.press('Escape'); await page.waitForTimeout(150)
  expectTrue(await page.evaluate(() => document.activeElement?.className === 'find'), 'Esc 뒤에 초점이 찾기 단추로 안 돌아와요')
  await page.keyboard.press('Enter'); await page.keyboard.type('gap'); await page.waitForTimeout(250); await page.keyboard.press('Enter'); await page.waitForTimeout(600)
  expectTrue(page.url().endsWith('/css/w/gap') && /gap/.test(await title(page)), '고른 항목으로 초점이 안 가요')
})
await flow('편집기: Tab 으로 들어오면 나가는 법을 알려 주고, Esc 다음 Tab 이면 나가요', async (page) => {
  await page.goto(BASE + 'js/w/array-map'); await page.waitForTimeout(900)
  const inside = () => page.evaluate(() => !!document.activeElement?.closest('.cm-editor'))
  await page.locator('.try-code .cm-content').first().click()
  expectTrue(!(await page.locator('.code[data-tab]').count()), '마우스로 들어왔는데 안내가 떠요')
  for (let i = 0; i < 60 && (i === 0 || !(await inside())); i++) { if (i === 0) await page.locator('.dh-title').evaluate((x) => { x.closest('article').focus() }); await page.keyboard.press('Tab') }
  expectTrue(await inside() && await page.locator('.code[data-tab]').count() === 1, 'Tab 으로 들어왔는데 안내가 없어요')
  const before = await page.locator('.try-code .cm-content').first().innerText()
  await page.keyboard.press('Escape'); await page.keyboard.press('Tab'); await page.waitForTimeout(100)
  expectTrue(!(await inside()) && await page.locator('.try-code .cm-content').first().innerText() === before, 'Esc 다음 Tab 으로 못 나가요')
})
await flow('Sass: 항목 한 쪽에서 설명이나 줄을 고르면 그 줄이 만든 CSS 가 켜져요', async (page) => {
  await page.goto(BASE + 'css/sass/mixin'); await page.waitForTimeout(900)
  const lit = (k) => page.locator(`[data-${k}].hit`).allInnerTexts()
  expectTrue((await lit('c'))[0]?.startsWith('.sun') && (await lit('c')).length === 5, `처음 켜진 CSS 가 ${await lit('c')}`)
  await page.locator('.val', { hasText: '.rain' }).click()
  expectTrue((await lit('c'))[0]?.startsWith('.rain') && await page.locator('.val[aria-pressed="true"]').innerText().then((t) => t.includes('.rain')), '설명을 눌러도 그 줄의 CSS 가 켜지지 않아요')
  await page.locator('[data-s="7"]').click()
  expectTrue((await lit('c'))[0]?.startsWith('.sun') && await page.locator('.val[aria-pressed="true"]').innerText().then((t) => t.includes('.sun')), '줄을 눌러도 설명과 CSS 가 따라오지 않아요')
  await page.locator('[data-c="2"]').click()
  expectTrue((await lit('c')).length === 1 && (await lit('s')).some((l) => l.includes('padding')), `CSS 줄을 눌렀는데 켜진 Sass 가 ${await lit('s')}`)
  await page.locator('pre[aria-label^="Sass 코드"]').focus(); await page.keyboard.press('ArrowDown')
  expectTrue((await lit('s')).length === 1 && (await lit('s'))[0].includes('border-radius'), `화살표로 옮긴 줄이 ${await lit('s')}`)
  const name = () => page.locator('.dh-title').innerText()
  await page.locator('.sp-step .next').click(); await page.waitForTimeout(500)
  expectTrue(!page.url().endsWith('/mixin') && !(await name()).startsWith('믹스인'), '다음으로 가지 않아요')
  await page.goBack(); await page.waitForTimeout(500)
  expectTrue((await name()).startsWith('믹스인'), '뒤로 가기로 믹스인에 돌아오지 않아요')
  await page.getByRole('button', { name: '작업대에서 열기' }).click(); await page.waitForTimeout(1200)
  expectTrue(page.url().includes('/play') && /맑음/.test(await frameText(page) ?? ''), '작업대로 옮겨지지 않아요')
  await page.goto(BASE + 'css/sass/err-scope'); await page.waitForTimeout(700)
  expectTrue((await page.locator('.sp-err').innerText()).includes('Undefined variable') && (await lit('s'))[0]?.includes('.badge') && await page.locator('.sp-ln.new').count() > 0, '막히는 곳에 오류 글 · 틀린 줄 · 고친 줄이 없어요')
})
await flow('Sass: 목차에서 찾고 골라 들어갔다가 보던 자리로 돌아와요', async (page) => {
  await page.goto(BASE + 'css/sass'); await page.waitForTimeout(900)
  const all = await page.locator('.cards > li').count(), group = await page.locator('.shelf h3').count()
  expectTrue(all > 80 && group === 8, `카드 ${all}장 · 묶음 ${group}개`)
  await page.locator('.tile', { hasText: '셈하기' }).click(); await page.waitForTimeout(700)
  const top = () => page.locator('.shelf h3', { hasText: '셈하기' }).evaluate((x) => Math.round(x.getBoundingClientRect().top))
  expectTrue(await top() > 100 && await top() < 300, `셈하기가 ${await top()}px 에 있어요`)
  const y = await page.evaluate(() => scrollY)
  await page.locator('.card[href="/css/sass/math"]').click(); await page.waitForTimeout(600)
  expectTrue(await page.locator('.dh-title').count() === 1 && await page.evaluate(() => scrollY) < 5, '카드를 눌러도 항목 쪽이 맨 위에서 열리지 않아요')
  await page.goBack(); await page.waitForTimeout(800)
  expectTrue(Math.abs(await page.evaluate(() => scrollY) - y) < 60, `돌아온 자리가 ${await page.evaluate(() => scrollY)}, 보던 자리는 ${y}`)
  await page.evaluate(() => scrollTo(0, 0)); await page.locator('.band input').fill('되풀이'); await page.waitForTimeout(400)
  const some = await page.locator('.cards > li').count()
  expectTrue(some > 1 && some < 20, `되풀이로 찾은 것이 ${some}개`)
  await page.locator('.band input').fill('ㅁㄴㅇㄹ'); await page.waitForTimeout(400)
  expectTrue(await page.locator('.empty').count() === 1, '없는 말에 안내가 없어요')
  await page.locator('.band input').fill(''); await page.getByRole('button', { name: '표', exact: true }).click(); await page.waitForTimeout(300)
  expectTrue(await page.locator('.tbl tbody tr').count() === all, '표에 모두 나오지 않아요')
})
await flow('Sass: 찾기 창에서 @mixin 을 적으면 그 쪽으로 가고, 사전 항목에서도 이어져요', async (page) => {
  await page.goto(BASE + ''); await page.waitForTimeout(500)
  await page.keyboard.press('Meta+k'); await page.keyboard.type('@mixin'); await page.waitForTimeout(400); await page.keyboard.press('Enter'); await page.waitForTimeout(700)
  expectTrue(page.url().endsWith('/css/sass/mixin'), `주소가 ${page.url()}`)
  await open(page, '/css/w/idea-sass', 900)
  await page.locator('.detail a[href="/css/sass"]').click(); await page.waitForTimeout(600)
  expectTrue((await page.locator('.band p').innerText()).startsWith('Sass'), '사전 항목에서 Sass 목차로 가지 않아요')
})
await flow('탭 제목이 화면마다 달라요', async (page) => {
  await page.goto(BASE + ''); await page.waitForTimeout(500)
  for (const [h, t] of [['/', 'HCJ · 눈으로 배우는'], ['/html', 'HTML 사전 · HCJ'], ['/css?f=layout', '배치 · CSS 사전'], ['/js/w/array-map', 'map'], ['/html/learn', '배우기'], ['/html/learn/2', '제목'], ['/css/level', '수준 알아보기'], ['/css/sass', 'Sass · CSS'], ['/css/sass/mixin', '믹스인'], ['/js/tools/json', '도구'], ['/play', '작업대'], ['/mine', '내 기록'], ['/about', '이 사이트에 대해'], ['/nope', '없는 주소']]) {
    await open(page, h, 250)
    expectTrue((await page.title()).includes(t), `${h} 의 제목이 '${await page.title()}' 예요`)
  }
})
await flow('숨긴 것: 눈이 오고, CSS 를 끄면 다시 입힐 수 있고, 418 은 찻주전자예요', async (page) => {
  await page.goto(BASE + ''); await page.waitForTimeout(600)
  await page.locator('.cover h1 span').click(); await page.waitForTimeout(200)
  expectTrue(await page.locator('.snow').count() === 1, '눈이 안 와요')
  expectTrue(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), '눈이 화면을 옆으로 늘려요')
  const off = () => page.evaluate(() => [...document.styleSheets].every((s) => s.disabled))
  const dress = page.getByRole('button', { name: /다시 입혀/ })
  await page.keyboard.press('Meta+k'); await page.keyboard.type('css 끄기'); await page.waitForTimeout(250); await page.keyboard.press('ArrowUp')
  for (let i = 0; i < 45; i++) await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter'); await page.waitForTimeout(250)
  expectTrue(await off() && await dress.isVisible(), '찾기 창으로 CSS 가 안 꺼져요')
  await dress.click(); await page.waitForTimeout(200)
  expectTrue(!(await off()) && await dress.count() === 0, 'CSS 가 다시 안 켜져요')
  for (const k of ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']) await page.keyboard.press(k)
  await page.waitForTimeout(200)
  expectTrue(await off(), '화살표 암호로 CSS 가 안 꺼져요')
  await open(page, '/html', 400)
  expectTrue(!(await off()), '다른 화면으로 가도 CSS 가 꺼져 있어요')
  await open(page, '/418', 300)
  expectTrue((await page.locator('.lost').textContent()).includes('찻주전자'), '418 이 찻주전자가 아니에요')
})
await flow('화면을 돌리거나 인쇄해도 고치던 예시가 남아요', async (page) => {
  await page.goto(BASE + 'html/w/p'); await page.waitForTimeout(900)
  await typeInEditor(page, 0, '<p>고치던 글</p>'); await page.waitForTimeout(700)
  await page.setViewportSize({ width: 900, height: 1200 }); await page.waitForTimeout(300)
  expectTrue((await editorText(page)).includes('고치던 글'), '좁게 바꾸니 고치던 글이 사라져요')
  await page.setViewportSize({ width: 1440, height: 900 }); await page.waitForTimeout(300)
  await page.emulateMedia({ media: 'print' }); await page.waitForTimeout(300); await page.emulateMedia({ media: 'screen' }); await page.waitForTimeout(300)
  expectTrue((await editorText(page)).includes('고치던 글'), '인쇄하고 나니 고치던 글이 사라져요')
  // 배우기의 편집기는 틀에 붙여 둔(absolute) 상자라, 인쇄할 때 풀지 않으면 종이를 통째로 덮어요
  await page.goto(BASE + 'html/learn/1'); await page.locator('.try-code .code').waitFor(); await page.emulateMedia({ media: 'print' })
  // 파이어폭스는 인쇄 모양으로 바뀌는 순간 편집기를 다시 그려요. 그 틈에 재면 떼어 낸 요소를 재게 돼서, 자리를 잡을 때까지 기다려요
  const printed = await page.waitForFunction(() => { const e = document.querySelector('.try-code .code'); return !!e && matchMedia('print').matches && getComputedStyle(e).position === 'static' }, null, { timeout: 3000 }).then(() => true, () => false)
  expectTrue(printed, '배우기를 인쇄하면 편집기가 글을 덮어요')
  // 다른 항목에 다녀오면 처음 예시예요 (앞 항목의 글이 따라오지 않아요)
  await open(page, '/html/w/h1'); expectTrue(!(await editorText(page)).includes('고치던 글'), '앞 항목의 글이 따라왔어요')
})
await flow('이 사이트 화면: 도판의 이름과 언어 이름이 그 항목 · 목차를 열어요', async (page) => {
  await page.goto(BASE + 'about'); await page.waitForTimeout(700)
  const refs = await page.locator('.plate-names a, .ways h3 a').evaluateAll((a) => a.map((x) => x.getAttribute('href')))
  expectTrue(refs.length === 12, `링크가 ${refs.length}개예요`)
  for (const h of refs) { await open(page, h, 250); expectTrue(!(await page.locator('.empty').count()) && await page.locator('.dh-title, .contents').count() > 0, `${h} 가 안 열려요`) }
})
await flow('수준 알아보기: 고르면 맞는 답을 글로도 알려요 (화면 낭독기)', async (page) => {
  await page.goto(BASE + 'css/level'); await page.waitForTimeout(500)
  await page.getByRole('button', { name: /시작/ }).click(); await page.waitForTimeout(250)
  expectTrue(await page.getByRole('group', { name: '답 고르기' }).getByRole('button').count() === 4, '보기가 단추 넷이 아니에요')
  await page.locator('.pick').first().click(); await page.waitForTimeout(250)
  expectTrue(await page.getByRole('button', { name: /맞는 답/ }).count() === 1 && await page.getByRole('button', { name: /내가 고른 답/ }).count() === 1, '맞는 답과 고른 답을 글로 알려 주지 않아요')
  expectTrue(await page.evaluate(() => document.activeElement?.textContent === '다음'), "초점이 '다음' 으로 안 가요")
})

// 2026-12-11 저녁 실사용 시험에서 찾은 것
await flow('배우기: 다음 · 이전 단계는 맨 위부터 보여 줘요', async (page) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(BASE + 'html/learn/2'); await page.waitForTimeout(800)
  const top = () => page.evaluate(() => scrollY)
  for (const [name, n] of [[/건너뛰기|다음/, 3], [/이전/, 2]]) {
    await page.evaluate(() => scrollTo(0, 99999)); await page.waitForTimeout(150)
    expectTrue(await top() > 150, '화면이 짧아서 시험할 수 없어요')
    await page.locator('#main').getByRole('link', { name }).first().click(); await page.waitForTimeout(500)
    expectTrue(page.url().endsWith(`/learn/${n}`) && await top() === 0, `${n}단계가 ${await top()}px 아래에서 열려요`)
  }
})
await flow('목차: 찾은 채 항목에 들어갔다가 묶음을 누르면 그 묶음, 뒤로 가면 찾던 것과 보던 자리', async (page) => {
  await page.goto(BASE + 'html'); await page.waitForTimeout(600)
  await page.locator('.band input').fill('버튼'); await page.waitForTimeout(400)
  const head = () => page.locator('.shelf-h h2').textContent()
  await page.locator('.cards > li > a').nth(9).click(); await page.waitForTimeout(500)
  const from = new URL(page.url()).pathname
  await page.goBack(); await page.waitForTimeout(600)
  expectTrue(await head() === '찾은 것' && await page.locator('.band input').inputValue() === '버튼', '뒤로 갔는데 찾던 것이 없어졌어요')
  expectTrue(await page.evaluate(() => document.activeElement?.getAttribute('href')) === from, '뒤로 왔는데 초점이 누른 카드에 없어요')
  await page.goForward(); await page.waitForTimeout(500)
  await page.locator('.dh-path a').last().click(); await page.waitForTimeout(500)
  expectTrue(await head() !== '찾은 것' && await page.locator('.band input').inputValue() === '', '묶음을 눌렀는데 찾은 것이 그대로 보여요')
  expectTrue(await page.evaluate(() => scrollY) === 0, '새로 연 묶음이 맨 위부터가 아니에요')
})
await flow('표: 줄의 빈 곳을 눌러도 열리고, 새 탭으로 열거나 글을 고를 때는 그대로 있어요', async (page) => {
  await page.goto(BASE + 'js?f=value'); await page.waitForTimeout(600)
  await page.getByRole('button', { name: '표', exact: true }).click(); await page.waitForTimeout(300)
  const url = page.url(), cell = page.locator('.shelf tbody tr').nth(2).locator('td').nth(1), link = page.locator('.shelf tbody tr').nth(2).locator('a')
  const key = process.platform === 'darwin' ? 'Meta' : 'Control'
  const [tab] = await Promise.all([ctx.waitForEvent('page'), link.click({ modifiers: [key] })]); await tab.close(); await page.waitForTimeout(200)
  expectTrue(page.url() === url, '새 탭으로 열었는데 지금 탭도 옮겨 가요')
  const box = await cell.boundingBox()
  await page.mouse.move(box.x + 16, box.y + 20); await page.mouse.down(); await page.mouse.move(box.x + 120, box.y + 20, { steps: 6 }); await page.mouse.up(); await page.waitForTimeout(200)
  expectTrue(page.url() === url && (await page.evaluate(() => getSelection().toString())).length > 1, '글을 끌어 고르니 항목으로 가요')
  await page.mouse.click(box.x + 4, box.y + box.height - 3); await page.waitForTimeout(150)
  if (page.url() === url) { await page.mouse.click(box.x + 4, box.y + box.height - 3); await page.waitForTimeout(400) }
  expectTrue(page.url().includes('/w/'), '줄의 빈 곳을 눌러도 안 열려요')
  // 코드 이름은 낱말 가운데서 갈라지지 않아요
  await page.setViewportSize({ width: 768, height: 1000 }); await open(page, '/js?f=value')
  const cut = await page.locator('.tbl .nm-code').evaluateAll((c) => c.filter((x) => x.textContent.length < 18 && x.getClientRects().length > 1).map((x) => x.textContent))
  expectTrue(cut.length === 0, `갈라진 이름: ${cut.slice(0, 4).join(', ')}`)
  // 카드와 왼쪽 목록의 긴 이름은 끝이 잘리지 않고 줄을 바꿔요 (nowrap 칸의 <wbr> 은 크롬에서만 먹어서, 세 엔진에서 모두 봐야 해요)
  await page.getByRole('button', { name: '그림', exact: true }).click()
  for (const [w, href] of [[390, '/css?f=all'], [1280, '/css?f=all'], [1280, '/js/w/msg-read-undefined']]) {
    await page.setViewportSize({ width: w, height: 900 }); await open(page, href, 900)
    const [n, short] = await page.locator('#root :is(.row, .card) :is(.nm-code, .nm-ko)').evaluateAll((all) => [all.length, all.filter((x) => x.scrollWidth > x.clientWidth + 1 && x.clientWidth).map((x) => x.textContent)])
    expectTrue(n > 900 && short.length === 0, `${w}px ${href}: 이름 ${n}개 가운데 잘린 것 ${short.length}개 (${short.slice(0, 3).join(', ')})`)
  }
})

await flow('함께 보기: 낱말에서 왜 안 되지? 로 이어지고, 이미 적어 둔 것은 두 번 나오지 않아요', async (page) => {
  await page.goto(BASE + 'css/w/z-index')
  const why = page.locator('.sees a[href="/css/w/why-z-index"]'); await why.waitFor({ timeout: 15000 }) // 나머지 본문이 온 뒤에 이어져요
  const all = await page.locator('.sees a').evaluateAll((x) => x.map((a) => a.getAttribute('href')))
  expectTrue(new Set(all).size === all.length, `같은 항목이 두 번 나와요: ${all.join(' ')}`)
  await why.click(); await page.waitForTimeout(600)
  expectTrue(page.url().endsWith('/css/w/why-z-index'), `왜 안 되지? 로 안 갔어요: ${page.url()}`)
})

await flow('예시: 고친 코드는 다른 화면에 다녀와도 남고, 처음대로를 누르면 처음 예시예요', async (page) => {
  await page.goto(BASE + 'html/w/p'); await page.waitForTimeout(900)
  const first = await editorText(page)
  await typeInEditor(page, 0, '<p>고치던 글</p>'); await page.waitForTimeout(700)
  await page.locator('.sees a').first().click(); await page.waitForTimeout(700)
  expectTrue(!(await page.locator('.cm-content').count()) || !(await editorText(page)).includes('고치던 글'), '다른 항목에 앞 항목의 글이 따라왔어요')
  await page.goBack(); await page.waitForTimeout(900)
  expectTrue((await editorText(page)).includes('고치던 글'), '다녀오니 고친 코드가 사라졌어요')
  expectTrue((await frameText(page))?.includes('고치던 글'), '다녀온 뒤 실행 화면이 고친 코드가 아니에요')
  await page.getByRole('button', { name: '작업대에서 열기' }).click(); await page.waitForTimeout(700)
  await page.goBack(); await page.waitForTimeout(900)
  expectTrue((await editorText(page)).includes('고치던 글'), '작업대에 다녀오니 고친 코드가 사라졌어요')
  await page.getByRole('button', { name: '처음대로' }).click(); await page.waitForTimeout(500)
  await open(page, '/html/w/h1'); await page.goBack(); await page.waitForTimeout(900)
  expectTrue(await editorText(page) === first, '처음대로를 눌렀는데 다녀오니 고친 코드가 돌아왔어요')
})

await flow('옛 주소(/#/…)로 와도 그 화면이 열리고 진짜 주소로 바뀌어요', async (page) => {
  await page.goto(BASE + '#/css/w/gap'); await page.waitForTimeout(900)
  expectTrue(page.url() === BASE + 'css/w/gap' && /gap/.test(await page.locator('.dh-title').textContent()), `옛 주소가 ${page.url()} 가 됐어요`)
  // 열어 둔 사이트의 주소 줄에 옛 주소를 붙여 넣어도 같아요
  await page.evaluate(() => { location.hash = '#/js?f=value' }); await page.waitForTimeout(500)
  expectTrue(page.url() === BASE + 'js?f=value' && await page.locator('.contents[data-l=js]').count() === 1, `붙여 넣은 옛 주소가 ${page.url()} 가 됐어요`)
  await page.goBack(); await page.waitForTimeout(500)
  expectTrue(page.url() === BASE + 'css/w/gap' && await page.locator('.dh-title').isVisible(), '뒤로 갔는데 앞 화면이 아니에요')
})
await flow('링크는 새 탭으로도 열리고, 화면만 바뀔 때 페이지를 새로 받지 않아요', async (page) => {
  await page.goto(BASE + 'html'); await page.waitForTimeout(700)
  await page.evaluate(() => { window.mark = 1 })
  const link = page.locator('.cards > li > a').first(), href = await link.getAttribute('href')
  const [tab] = await Promise.all([ctx.waitForEvent('page'), link.click({ modifiers: [process.platform === 'darwin' ? 'Meta' : 'Control'] })])
  await tab.waitForLoadState(); await tab.locator('.dh-title').waitFor({ timeout: 5000 })
  expectTrue(tab.url().endsWith(href), `새 탭이 ${tab.url()} 를 열었어요`); await tab.close()
  await link.click(); await page.waitForTimeout(500)
  expectTrue(page.url().endsWith(href) && await page.evaluate(() => window.mark) === 1, '화면을 바꿀 때 페이지를 새로 받아요')
  await page.locator('.top .logo').click(); await page.waitForTimeout(400)
  expectTrue(new URL(page.url()).pathname === '/' && await page.locator('.cover').count() === 1 && await page.evaluate(() => window.mark) === 1, '로고가 첫 화면을 안 열어요')
})
await flow('배우기: 단계를 끝내면 알림에서 다음 단계로 가요', async (page) => {
  await page.goto(BASE + 'css/learn/5'); await page.waitForTimeout(1000)
  await page.getByRole('button', { name: /정답 보기/ }).click(); await page.getByRole('button', { name: /정답을 편집기에 넣기/ }).click()
  const next = page.locator('.snack button', { hasText: '다음 단계' })
  await next.waitFor({ timeout: 9000 }); await next.click(); await page.waitForTimeout(500)
  expectTrue(page.url().endsWith('/css/learn/6'), `다음 단계가 ${page.url()}`)
})
await flow('배우기 · 수준 알아보기: 도움말은 누르면 바로 나오고, 글이 코드마다 쪼개지지 않아요', async (page) => {
  // flex · grid 상자에 글과 <code> 를 바로 두면 조각마다 따로 칸이 돼서, 한 문장이 기둥 여러 개로 갈라져요
  const split = () => page.evaluate(() => [...document.querySelectorAll('#root *')].filter((el) => /flex|grid/.test(getComputedStyle(el).display) && !el.closest('.cm-editor, svg, pre') && [...el.childNodes].some((n) => n.nodeType === 3 && n.data.trim()) && [...el.children].some((c) => c.matches('code'))).map((el) => el.className))
  for (const l of ['html', 'css', 'js']) {
    await page.goto(BASE + `${l}/learn/7`); await page.waitForTimeout(800)
    await page.getByRole('button', { name: /도움말/ }).click()
    expectTrue(await page.locator('.step-hint').count() > 0, `${l}: 도움말을 눌렀는데 안 나와요`)
    expectTrue(!(await split()).length, `${l} 배우기에서 쪼개진 글: ${await split()}`)
    await page.goto(BASE + `${l}/level`); await page.getByRole('button', { name: /시작/ }).click()
    let code = 0
    for (let i = 0; i < 20 && !(await page.locator('.lv-card').count()); i++) {
      await page.locator('.pick').first().click()
      expectTrue(!(await split()).length, `${l} 풀이에서 쪼개진 글: ${await split()}`)
      code += await page.locator('.why code').count()
      await page.locator('.why .btn').click(); await page.waitForTimeout(60)
    }
    expectTrue(code > 0, `${l}: 코드가 든 풀이를 하나도 못 봤어요`)
  }
})
await flow('작업대: 메뉴를 Esc 로 닫거나 저장하면 초점이 그 단추로 돌아와요', async (page) => {
  await page.goto(BASE + 'play'); await page.waitForTimeout(900)
  const focus = () => page.evaluate(() => document.activeElement?.textContent.trim() ?? '')
  const menu = (name) => page.locator('.menu > .btn', { hasText: name })
  for (const name of ['저장', '새로']) {
    await menu(name).focus(); await page.keyboard.press('Enter'); await page.locator('.menu-pop').waitFor(); await page.waitForTimeout(80)
    await page.keyboard.press('Escape'); await page.waitForTimeout(120)
    expectTrue(await focus() === name && await page.locator('.menu-pop').count() === 0, `${name} 메뉴를 닫은 뒤 초점이 '${await focus()}'`)
  }
  await menu('저장').click(); await page.keyboard.type('시험'); await page.keyboard.press('Enter'); await page.waitForTimeout(150)
  expectTrue(await focus() === '저장', `저장한 뒤 초점이 '${await focus()}'`)
  // 바깥을 눌러 닫으면 누른 곳에 초점이 남아요
  await menu('저장').click(); await page.locator('.play-code:not([hidden]) .cm-content').click(); await page.waitForTimeout(150)
  expectTrue(await page.evaluate(() => !!document.activeElement?.closest('.cm-editor')) && await page.locator('.menu-pop').count() === 0, '바깥을 눌렀는데 초점을 빼앗아요')
})
await flow('복사: https 가 아닌 주소에서도 코드와 주소를 복사해요', async (page) => {
  await page.addInitScript(() => { if (window.top === window) Object.defineProperty(navigator, 'clipboard', { value: undefined }) })
  await page.goto(BASE + 'html/w/button'); await page.waitForTimeout(900)
  await page.evaluate(() => { window.got = []; document.addEventListener('copy', () => window.got.push(document.activeElement.value)) })
  await page.locator('.try .icon-btn[aria-label$="코드 복사"]').click(); await page.waitForTimeout(150)
  await page.locator('[aria-label="이 항목의 주소 복사"]').click(); await page.waitForTimeout(200)
  const got = await page.evaluate(() => window.got)
  expectTrue(got[0]?.includes('<button') && got[1] === BASE + 'html/w/button', `복사한 것이 ${JSON.stringify(got)}`)
})

await browser.close()
if (!results.length) { console.log(`--only=${ONLY} 에 맞는 흐름이 하나도 없어요`); process.exit(1) }
console.log(`[${WEBKIT ? 'WebKit (사파리 엔진)' : FIREFOX ? '파이어폭스' : '크롬'}]`)
console.log(results.join('\n'))
if (errors.length) { console.log(`페이지 오류 ${errors.length}개`); for (const e of [...new Set(errors)].slice(0, 20)) console.log('  ' + e) }
process.exit(results.some((r) => r.startsWith('✗')) || errors.length ? 1 : 0)

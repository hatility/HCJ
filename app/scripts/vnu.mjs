// 웹 표준 검사: npm run vnu — W3C 의 Nu HTML 검사기(vnu-jar)로 봐요.
// ① 빌드한 화면 모두(dist) ② 사전의 예시를 내려받았을 때의 문서 ③ 주요 화면을 브라우저가 다 그린 뒤와, 거기서 단추를 하나씩 눌러 본 뒤의 HTML
// 검사기가 못 보는 것은 여기서 메워요: 경고로만 알리는 없어진 속성(WARN) · template 과 srcdoc 의 속(inside) · 없는 id 를 가리키는 속성(lost)
// 검사기는 npx 로만 불러요. 의존성에 넣으면 도커 빌드까지 자바를 내려받아서예요. (Java 가 없으면 vnu-jar 가 제 폴더에 받아요)
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { createServer, preview } from 'vite'
import { ROUTES } from './routes.mjs'

// 검사기의 새 버전은 하루에 한 번 찾아서 저절로 올려 써요. 못 찾으면(인터넷이 끊김 등) 마지막에 쓴 버전으로 검사해요
const SEEN = new URL('../node_modules/.cache/vnu.json', import.meta.url), DAY = 86_400_000
let vnu = { v: '26.12.22', at: 0 }, offline = false
try { vnu = JSON.parse(readFileSync(SEEN, 'utf8')) } catch {}
const old = vnu.v, age = Date.now() - vnu.at
if (!(age >= 0 && age < DAY)) try {
  const v = execFileSync('npm', ['view', 'vnu-jar', 'version'], { encoding: 'utf8', timeout: 20_000, stdio: ['ignore', 'pipe', 'ignore'] }).trim()
  if (!/^\d+\.\d+\.\d+$/.test(v)) throw 0
  if (v !== vnu.v) console.log(`검사기를 ${vnu.v} 에서 ${v} 로 올렸어요. 새로 나온 오류는 새 규칙 때문일 수 있어요`)
  vnu = { v, at: Date.now() }
} catch { offline = true; console.log('검사기의 새 버전을 확인하지 못했어요. 마지막에 쓴 것으로 검사해요') }
console.log(`vnu-jar ${vnu.v}`)
/** 검사기가 경고로만 알리지만 표준이 쓰지 말라고 한 것: <td align> 같은 없어진 속성, 그 태그에 못 쓰는 속성, 잘못 적은 값 */
const WARN = /is obsolete\. |is never allowed on|^Potentially bad value/
/** 검사기가 아직 모르는 새 표준과, 표준 밖이지만 브라우저가 알아듣는 것. CSS 는 새 문법을 많이 몰라서 보지 않아요 */
const UNKNOWN = /^CSS: |^Attribute “(?:part|pathLength|controlslist|credentialless|disablepictureinpicture|disableremoteplayback|elementtiming|interestfor|virtualkeyboardpolicy|webkitdirectory)” not allowed/
/** 알고 둔 예시: [까닭, 봐줄 말, 항목들]. 항목 뒤의 *3 은 셋까지 봐준다는 뜻이에요(안 적으면 하나). 더 나오거나 하나도 안 나오면 알려 줘요 */
const KNOWN = [
  ['틀린 모습을 보여 주는 예시', /No “p” element in scope|“false” for attribute “disabled”|between attributes|in attribute name|“(?:제주|여행)"” not allowed|must have an “alt”|Duplicate ID “day”|not terminated by a semicolon|for the “accept-charset”|past the end of its row group|violates nesting rules/, 'html:idea-boolean-attr html:idea-dom html:idea-nesting html:idea-validator*3 html:idea-validator#그림*3 html:char-amp html:char-quot*5 html:attr-rowspan html:attr-accept-charset js:remove-attribute'],
  ['지금은 안 쓰는 옛 태그와 속성', /obsolete|completely-unknown|missing required attribute “href”|“name” attribute is never allowed|Stray (?:start|end) tag “frame/, 'html:idea-old-tags*2 html:old-acronym html:old-align*5 html:old-applet html:old-bgcolor#속*3 html:old-big*2 html:old-blink*2 html:old-center html:old-font html:old-frameset#속*4 html:old-marquee html:old-name-anchor*3 html:old-nobr html:old-strike html:old-table-border*3 html:old-table-layout*4 html:old-tt'],
  ['메일은 아직 표와 옛 속성으로 짜요', /is obsolete/, 'html:idea-email-html*5 html:make-email-letter*13'],
  ['빈칸을 JS 가 채워요', /^Element “(?:img|a)” is missing|time-datetime format|“role=treeitem”/, 'html:accept-image html:idea-layout-shift*2 js:blob-file js:canvas-to-blob*2 js:canvas-to-data-url js:event-error js:file-reader js:make-comments js:make-comments#속 js:make-comments#그림 js:make-comments#그림#속 js:make-lazy-image*5 js:make-lightbox js:make-tab-title js:make-tree-view js:object-url js:offscreen-canvas'],
  ['data: 주소를 읽기 쉽게 줄을 나눴어요', /Line break is not allowed|Illegal character after “ta:”/, 'css:why-image-blur html:svg-view*2 html:svg-xmlns*2 js:barcode-detector'],
  ['검사기가 표준보다 좁게 봐요', /Incorrect length for color|“http” or “https”|missing required attribute “(?:role|order)”|never allowed on the “day-count”/, 'html:attr-alpha html:attr-ping*2 html:role-feed*2 html:svg-feconvolvematrix*2 js:element-internals'],
  ['표준 밖이지만 아직 쓰이는 것을 풀어 주는 항목', /for attribute “http-equiv”/, 'html:meta-pragma*2'],
  ['화면 두 개를 나란히 놓은 시범', /more than one visible “main”/, 'css:idea-content-width'],
  ['doctype 을 뺀 짧은 조각', /without seeing a doctype/, 'html:vs-header-head'],
  ['alt 가 없는 그림을 고르는 시범', /must have an “alt”/, 'css:pick-no-alt'],
  ['바뀌기 전과 후를 나란히 놓는 것처럼, 보기 좋게 손본 목록 그림', /Duplicate ID|must have an “alt”|“img” is missing|“svg” not allowed as child/, 'js:make-password-toggle#그림*2 js:make-hide-header#그림 js:make-theme-toggle#그림 js:make-lazy-image#그림*2 js:make-reveal#그림'],
  ['배우는 사람이 채워 넣는 처음 코드', /must have an “alt”|Must be non-empty|without seeing a doctype|child element “title”/, 'html/learn/5*2 html/learn/10*2'],
].flatMap(([, re, ids]) => ids.split(' ').map((x) => { const [id, n = 1] = x.split('*'); return [id, re, +n] }))

const tmp = mkdtempSync(join(tmpdir(), 'hcj-vnu-')), bad = new Map(), used = {}
const put = (name, html) => writeFileSync(join(tmp, `${name.replace(/[^\w-]+/g, '~')}.html`), html)
/** 폴더 안의 HTML 을 모두 검사해서 오류만 돌려줘요 */
const check = (dir) => JSON.parse(execFileSync('npx', ['--yes', ...(offline ? ['--prefer-offline'] : []), `vnu-jar@${vnu.v}`, '--format', 'json', '--stdout', '--exit-zero-always', '--skip-non-html', dir], { encoding: 'utf8', maxBuffer: 1 << 30 }))
  .messages.filter((m) => (m.type === 'error' || WARN.test(m.message)) && !UNKNOWN.test(m.message))
const say = (where, m) => { const what = `${m.message.replace(/\s+/g, ' ').slice(0, 200)}\n      ${(m.extract ?? '').replace(/\s+/g, ' ').slice(0, 120)}`; bad.set(what, [...(bad.get(what) ?? []), where]) }

/** 틀린 문서들. 검사기가 정말 잡는지부터 봐요: 아무것도 못 찾는 검사는 늘 ‘0개’ 라고 해요. 저절로 올린 버전이 하나라도 놓치거나 안 돌면 쓰던 것으로 돌아가요 */
const TRAPS = ['<p><div>가</div></p>', '<div>가', '<p>가</b></p>', '<p clas="a">가</p>', '<p align="left">가</p>', '<buton>가</buton>', '<center>가</center>', '<p title="a"id="b">가</p>', '<p id="a" id="b">가</p>', '<p id="a">가</p><p id="a">나</p>', '<p>가&nbsp나</p>', '<p>1 < 2</p>', '<img src="a.png">', '<input type="txt">', '<img src="a.png" alt="" width="9px">', '<a href="a b">가</a>', '<ul><p>가</p></ul>', '<a href="b"><button>가</button></a>', '<label for="x">가</label>', '<p role="buton">가</p>', '<div role="checkbox">가</div>', '<svg><rect widht="1"/></svg>']
TRAPS.forEach((x, i) => put(`t${i}`, `<!doctype html><html lang="ko"><head><title>t</title></head><body>${x}</body></html>`))
const works = () => { const seen = new Set(check(tmp).map((m) => basename(m.url, '.html'))), miss = TRAPS.filter((_, i) => !seen.has(`t${i}`)); if (miss.length) throw new Error(`검사기가 이것을 놓쳐요: ${miss.join('  ')}`) }
try { works() } catch (e) {
  if (vnu.v === old) throw e
  console.log(`${vnu.v} 이 제대로 돌지 않아서 쓰던 ${old} 로 검사해요. 내일 다시 올려 봐요\n  ${e.message.split('\n')[0]}`)
  vnu.v = old
  works()
}
rmSync(tmp, { recursive: true }); mkdirSync(tmp)
mkdirSync(new URL('.', SEEN), { recursive: true }); writeFileSync(SEEN, JSON.stringify(vnu))

/** 검사기는 template 과 iframe 의 srcdoc 속을 보지 않아요. 속만 꺼내서 따로 봐요 */
const inside = (html) => {
  const out = [...html.matchAll(/\ssrcdoc=(["'])([^]*?)\1/gi)].map((m) => m[2].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&amp;/g, '&'))
  for (let m; (m = /<template\b[^>]*>((?:(?!<template\b)[^])*?)<\/template>/i.exec(html)); html = html.replace(m[0], '')) out.push(/^\s*<li\b/.test(m[1]) ? `<ul>${m[1]}</ul>` : m[1])
  return out
}
/** 검사기가 보지 않는 것: 문서에 없는 id 를 가리키는 속성. 주석과 글에 적힌 것은 빼고 태그에서만 찾아요 */
const IDS = /\s(id|aria-(?:controls|describedby|details|errormessage|flowto|labelledby|owns)|popovertarget|(?<=<output\b[^<]*)for)=(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/gi
const lost = (html) => {
  const tags = html.replace(/<!--[^]*?-->/g, '').match(/<[a-z](?:"[^"]*"|'[^']*'|[^"'>])*>/gi) ?? [], at = [...tags.join('').matchAll(IDS)].map((m) => [m[1].toLowerCase(), m[2] ?? m[3] ?? m[4], m[0]])
  const ids = new Set(at.filter(([k]) => k === 'id').map(([, v]) => v))
  return at.filter(([k]) => k !== 'id').flatMap(([, v, extract]) => v.split(/\s+/).filter((id) => id && !ids.has(id)).map((id) => ({ message: `없는 id 를 가리켜요: ${id}`, extract })))
}
if (lost(`<!-- <p id="c"> --><p id=a aria-labelledby="a b" aria-describedby='c'>aria-owns="d"</p><output for="a e"><template for="f">`).map((m) => m.message.at(-1)).join('') !== 'bce' || inside('<template><template><li>가</template>나</template><iframe srcdoc="다">').join() !== '다,<ul><li>가</ul>,나') throw new Error('lost 나 inside 가 달라졌어요')

const vite = await createServer({ configFile: false, logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true } })
const d = await vite.ssrLoadModule('/src/data/index.ts'), { buildDoc } = await vite.ssrLoadModule('/src/lib/run.ts')
const { stageOf } = await vite.ssrLoadModule('/src/data/stage.ts'), { TEMPLATES } = await vite.ssrLoadModule('/src/data/samples.ts'), { SASS } = await vite.ssrLoadModule('/src/data/sass.ts')
await d.loadAll()
const docs = [], add = (ref, ...htmls) => { for (const h of htmls) if (h?.trim()) docs.push([ref, h], ...inside(h).map((x) => [`${ref}#속`, x])) }
for (const e of d.HTML) { add(`html:${e.id}`, e.code); add(`html:${e.id}#그림`, e.view, ...(e.views ?? [])) }
for (const e of d.CSS) { add(`css:${e.id}`, e.html, e.sel?.html, e.demo && stageOf(e.demo).html); add(`css:${e.id}#그림`, ...(e.views ?? [])) }
for (const e of d.JS) { add(`js:${e.id}`, e.html); add(`js:${e.id}#그림`, e.pic?.snap) }
for (const l of ['html', 'css', 'js']) d.LESSONS[l].forEach((x, i) => add(`${l}/learn/${i + 1}`, x.start.html, x.answer.html))
for (const t of TEMPLATES) add(`작업대 ${t.name}`, t.src.html)
for (const g of SASS) for (const x of g.items) add(`css/sass/${x.id}`, x.html)
await vite.close()
docs.forEach(([, html], i) => put(`${i}`, buildDoc({ html })))
/** 항목의 그림은 그림자 DOM 안에 그려요. 거기서는 본문 속의 style 이 잘못이 아니에요 */
const SHADE = /“style” element|^Style rule/
// 속(#속)에서 가리키는 id 는 바깥에 있을 수 있어서, 바깥 문서를 볼 때 함께 봐요
for (const [ref, m] of [...docs.flatMap(([ref, html]) => (ref.endsWith('#속') ? [] : lost(html).map((m) => [ref, m]))), ...check(tmp).map((m) => [docs[basename(m.url, '.html')][0], m])]) {
  if (ref.endsWith('#그림') && SHADE.test(m.message)) continue
  const ok = KNOWN.find(([id, re]) => id === ref && re.test(m.message))
  if (ok) used[ref] = (used[ref] ?? 0) + 1; else say(ref, m)
}
for (const [id, , n] of KNOWN) if (!(used[id] <= n)) say(id, { message: `알고 둔 잘못은 ${n}개인데 ${used[id] ?? 0}개가 나왔어요. 새 실수가 아니면 scripts/vnu.mjs 의 KNOWN 을 고쳐요` })
console.log(`예시와 그림 ${docs.length}개`)

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
if (!existsSync(dist)) throw new Error('dist 가 없어요. npm run build 를 먼저 돌려요')
// run.html 은 사용자의 문서를 제 안에 이어 쓰는 창이라 제목을 적지 않아요 (적으면 사용자의 제목을 가려요)
for (const m of check(dist)) if (!(m.url.endsWith('/run.html') && /child element “title”/.test(m.message))) say(decodeURIComponent(m.url).split('/dist/')[1], m)
console.log(`빌드한 화면 ${readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html')).length}장`)

// 편집기(CodeMirror)가 스스로 만드는 태그와, 뜬 뒤에 head 맨 앞에 끼우는 꾸밈(charset 이 밀려요. 받는 파일의 자리는 ① 에서 봐요)은 우리가 고칠 수 없어요
const EDITOR = /aria-readonly|found after the first 1024 bytes/, WIDGET = /class="cm-widgetBuffer"/
rmSync(tmp, { recursive: true }); mkdirSync(tmp)
const site = await preview({ logLevel: 'error', preview: { port: 0 } }), base = site.resolvedUrls.local[0]
const b = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch()), at = new Map(), jobs = [1440, 390].flatMap((w) => ROUTES.map((r) => [w, r])), tried = { 1440: {}, 390: {} }
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let job; (job = jobs.shift());) {
    const [w, route] = job, page = await b.newPage({ viewport: { width: w, height: 900 } }), find = page.locator('[aria-modal] [role=combobox]')
    const take = async (how = '') => {
      const html = await page.evaluate(() => document.documentElement.outerHTML), name = `s${at.size}`
      at.set(name, `/${route} @${w}${how}`); put(name, '<!doctype html>' + html); for (const m of lost(html)) say(at.get(name), m)
    }
    await page.goto(base + route); await page.waitForFunction(() => !document.querySelector('.boot') && !/불러오지 못했어요/.test(document.body.innerText)); await page.waitForTimeout(1500)
    await take()
    // 눌러야 나오는 것: 열린 창이 있으면 그 안에서, 뒤에 있는 단추부터 눌러요. 같은 단추는 모든 화면을 통틀어 세 번까지만요
    for (let i = 0; i < 80; i++) {
      const name = await page.evaluate((tried) => {
        const key = (x) => (x.ariaLabel ?? x.textContent).replace(/\d+/g, '0').slice(0, 40)
        const x = [...(document.querySelector('[aria-modal]') ?? document).querySelectorAll('button, summary')].findLast((x) => x.checkVisibility() && !x.disabled && !(tried[key(x)] >= 3))
        x?.click()
        return x && key(x)
      }, tried[w])
      if (name === undefined) break
      tried[w][name] = (tried[w][name] ?? 0) + 1
      if (await find.count()) await find.fill('button')
      await page.waitForTimeout(150)
      await take(` · ‘${name}’ 누른 뒤`)
    }
    await page.close()
  }
}))
await b.close(); await site.close()
for (const m of check(tmp)) if (!EDITOR.test(m.message) && !WIDGET.test(m.extract)) say(at.get(basename(m.url, '.html')), m)
console.log(`그려진 화면 ${at.size}개`)
rmSync(tmp, { recursive: true })

console.log(`표준 오류 ${bad.size}개`)
for (const [what, where] of bad) console.log(`  ${where[0]}${where.length > 1 ? ` (같은 것이 ${where.length}곳)` : ''}  ${what}`)
process.exit(bad.size ? 1 : 0)

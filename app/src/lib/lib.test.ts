// 핵심 로직 검사: 반복 지킴이, 문서 엮기, 오류 풀이, 찾기
import { describe, expect, it, vi } from 'vitest'
import vm from 'node:vm'
import ts from 'typescript'
import { readFileSync, readdirSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { UNGUARD, guard, guardHtml } from './guard'
import { EX, buildDoc, siteFiles } from './run'
import { explain, readable } from './explain'
import { lookup, norm, search } from './search'
import { tokens } from './highlight'
import { HTML, JS, LESSONS } from '../data'

/** 지킴이가 낀 코드를 돌려요. lp 가 limit 번 넘게 불리면 멈춰요 */
function runGuarded(code: string, limit = 5000) {
  let n = 0
  const out: unknown[] = []
  const box = { out, __hcj: { lp() { if (++n > limit) throw new Error('멈춤') } } }
  vm.runInNewContext(guard(code), box, { timeout: 2000 })
  return { out, n }
}
/** 실행 창(run.html)의 인라인 스크립트 */
const runHtml = () => { const html = readFileSync(new URL('../../public/run.html', import.meta.url), 'utf8'); return html.slice(html.indexOf('<script>') + 8, html.lastIndexOf('</script>')) }
/** 끼운 글을 도로 빼요 (실행 창이 함수의 원문을 보여 줄 때 하는 일) */
const unguard = (code: string) => code.replace(UNGUARD, '')

describe('반복 지킴이', () => {
  it('끝나지 않는 반복을 멈춰요', () => {
    for (const code of ['while (true) {}', 'for (;;) {}', 'do {} while (true)', 'while (true) out.push(1)', 'for (;;) for (;;) ;', 'let i = 0; while (i < 10) { i - 1 }'])
      expect(() => runGuarded(code), code).toThrow('멈춤')
  })
  it('끝나는 반복은 결과가 그대로예요', () => {
    expect(runGuarded('for (let i = 0; i < 3; i++) out.push(i)').out).toEqual([0, 1, 2])
    expect(runGuarded('for (const x of [1, 2]) { out.push(x * 2) }').out).toEqual([2, 4])
    expect(runGuarded('let i = 0; do out.push(i++); while (i < 2)').out).toEqual([0, 1])
    expect(runGuarded("for (const k in { a: 1, b: 2 }) out.push(k)").out).toEqual(['a', 'b'])
    expect(runGuarded('outer: for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) { if (j === 1) continue outer; out.push(i) } }').out).toEqual([0, 1, 2])
    expect(runGuarded('let n = 0; while (n < 2) if (n++ >= 0) out.push(n)').out).toEqual([1, 2])
  })
  it('끝나지 않는 함수도 멈춰요 (자기를 다시 부르는 함수)', () => {
    const body = 'n < 2 ? n : f(n - 1) + f(n - 2)'
    for (const code of [`function f(n) { return ${body} } f(50)`, `const f = function (n) { return ${body} }; f(50)`, `const f = (n) => ${body}; f(50)`, `const f = n => { return ${body} }; f(50)`,
      `const o = { f(n) { return n < 2 ? n : o.f(n - 1) + o.f(n - 2) } }; o.f(50)`, `class A { f(n) { return n < 2 ? n : this.f(n - 1) + this.f(n - 2) } } new A().f(50)`, `function f(n) { 'use strict'; return ${body} } f(50)`])
      expect(() => runGuarded(code), code).toThrow('멈춤')
  })
  it('함수의 결과 · this · arguments · 엄격 모드가 그대로예요', () => {
    for (const code of ['const f = (x) => ({ a: x }); out.push(f(1).a)', 'const f = x => y => x + y; out.push(f(1)(2))', 'const o = { v: 3, f() { return [1].map(() => this.v + arguments.length) } }; out.push(o.f(1, 2)[0])',
      "function f() { 'use strict'; return this } out.push(f())", "function f() { /* 말 */ 'use strict' // 끝\n return this }\nout.push(f())", 'function* g() { yield* [1, 2] } out.push(...g())', 'const f = (a = () => 1, [b] = [2]) => a() + b; out.push(f())',
      'let i = 0; do /* 말 */ { i++ } while (i < 3); out.push(i)', 'out.push([3, 1, 2].sort((a, b) => a - b).join())', 'const f = (a) => a, g = 2; out.push(f(1), g)', 'for (const k of [1, 2]) out.push(((x) => x * 2)(k))', 'class A { #p = 1; get p() { return this.#p } static s = () => 5 } out.push(new A().p, A.s())', 'const f = (s) => /\\d/.test(s); out.push(f("1"))']) {
      const out: unknown[] = []
      vm.runInNewContext(code, { out })
      expect(runGuarded(code).out, code).toEqual(out)
      expect(unguard(guard(code)), code).toBe(code)
    }
  })
  it('사전과 배우기의 모든 JS: 줄 수가 그대로고, 끼운 글을 빼면 원래 코드예요', () => {
    const codes = [...JS.map((e) => e.code), ...HTML.flatMap((e) => [...e.code.matchAll(/<script\b[^>]*>([^]*?)<\/script>/g)].map((m) => m[1])), ...LESSONS.js.flatMap((l) => [l.start.js ?? '', l.answer.js ?? ''])]
    let put = 0
    for (const code of codes) {
      const g = guard(code)
      if (g !== code) put++
      expect(g.split('\n').length, code).toBe(code.split('\n').length)
      expect(unguard(g), code).toBe(code)
    }
    expect(put).toBeGreaterThan(200)
  })
  it('HTML 칸의 script 에도 끼우고, 글로 적은 script 와 자료는 그대로 둬요', () => {
    for (const open of ['<script>', '<script type="module">', "<SCRIPT type='text/javascript'>", '<script type=module defer>', '<script type="">', '<script data-type="x">'])
      expect(guardHtml(`<p title="a > b">글</p>\n${open}\nwhile (true) {}\n</script>`), open).toBe(`<p title="a > b">글</p>\n${open}\nwhile (true) {__hcj.lp();}\n</script>`)
    const js = '<script>while (true) {}</script>'
    for (const same of [`<!-- ${js} -->`, `<textarea>${js}</textarea>`, `<iframe srcdoc="${js}"></iframe>`, `<style>a::after { content: "${js}" }</style>`, '<script type="application/json">{ "a": [1] }</script>', '<script type="importmap">{}</script>', '<script type="text/template">while (true) {}</script>', '<script>while (true {</script>'])
      expect(guardHtml(same), same).toBe(same)
    // 닫지 않은 주석 · 이상한 주석 뒤에서도 자리를 잃지 않아요
    expect(guardHtml(`<!-- 메모 --!>${js}`)).toContain('__hcj')
    expect(guardHtml(`<!-->${js}`)).toContain('__hcj')
    expect(guardHtml(`<!-- 닫지 않음 ${js}`)).not.toContain('__hcj')
  })
  it('닫히지 않은 태그가 길게 이어져도 금방 끝나요 (꾸민 나눔 링크가 사이트를 멈추지 못해요)', () => {
    const t = performance.now()
    for (const bad of ['<a', '<base ', '</body>', '<script', '<a "']) buildDoc({ html: `<!doctype html><html><body>${bad.repeat(30_000)}`, js: '1' }, true)
    expect(performance.now() - t).toBeLessThan(1500)
    // 고친 뒤에도 문서 전체를 쓴 코드의 스크립트는 마지막 </body> 앞에 들어가요
    expect(buildDoc({ html: '<html><body><p>가</p></body><!-- </body> --></html>', js: '1' })).toMatch(/<\/p><script>[^]*<\/script><\/body><!--/)
  })
  it('1.5초 넘게 쉬지 않고 돌면 멈추고, 그 오류를 잡으며 도는 코드도 멈춰요', () => {
    const part = /var STOP = [^]*?\n {2}\}\n(?=\n)/.exec(runHtml())![0]
    /** 한 번 부를 때마다 시계가 1ms 가요. 쉬게 하는 것은 wake 예요 */
    const make = () => {
      let t = 1, wake = () => {}, looks = 0
      const lp = new Function('W', 'Date', part + 'return lp')({ setTimeout: (f: () => void) => { wake = f } }, { now: () => { looks++; return t } }) as () => void
      return { lp: () => { t++; lp() }, wake: () => wake(), looks: () => looks }
    }
    const spin = (l: { lp: () => void }, max: number) => { for (let i = 1; i <= max; i++) try { l.lp() } catch { return i } return 0 }
    const a = make()
    expect(spin(a, 1500)).toBe(0)
    expect(a.looks()).toBe(15) // 100번마다 한 번만 시계를 봐요
    expect(spin(a, 1e6)).toBe(100)
    // 잡고(catch) 또 돌면 두 번째부터는 부를 때마다 던져요. 쉬고 나면 처음부터 다시예요
    expect(spin(a, 1e6)).toBe(1500)
    expect([spin(a, 1e6), spin(a, 1e6)]).toEqual([1, 1])
    a.wake()
    expect(spin(a, 1500)).toBe(0)
    // 쉬어 가며 도는 코드(setInterval 등)는 아무리 오래 돌아도 멈추지 않아요
    const b = make()
    for (let i = 0; i < 100; i++) { expect(spin(b, 1000)).toBe(0); b.wake() }
  })
  it('대화 상자가 떠 있던 시간은 세지 않지만, 뜨지도 않고 바로 답하는 반복은 멈춰요', () => {
    // 할 일 검사 창은 대화 상자를 못 띄워서 prompt 가 바로 null 을 돌려줘요. 흔한 숫자 맞히기가 그대로 끝나지 않는 반복이 됐어요 (2026-12-11 사파리 탭이 얼었어요)
    const body = runHtml(), part = /var STOP = [^]*?\n {2}\}\n(?=\n)/.exec(body)![0] + /;\['alert'[^]*?\n {2}\}\)\n/.exec(body)![0]
    const guess = (ms: number, times: number) => {
      let t = 1
      const W = { setTimeout() {}, alert() {}, confirm() {}, print() {}, prompt: (): null => { t += ms; return null } }
      const lp = new Function('W', 'Date', part + 'return lp')(W, { now: () => t }) as () => void
      for (let i = 1; i <= times; i++) try { t++; lp(); W.prompt() } catch { return i }
      return 0
    }
    expect(guess(0, 1e5)).toBeGreaterThan(1000)
    expect(guess(50, 1e5)).toBeGreaterThan(100)
    expect(guess(800, 5000)).toBe(0)
  })
  it('문자열 · 주석 속의 낱말과 문법이 틀린 코드는 건드리지 않아요', () => {
    expect(guard("const s = 'for (;;) {}' // while (true)")).toBe("const s = 'for (;;) {}' // while (true)")
    expect(guard('while (true {')).toBe('while (true {')
    expect(guard('const a = 1')).toBe('const a = 1')
  })
})

describe('문서 엮기', () => {
  it('실행 창(run.html)의 인라인 스크립트가 끝까지 한 덩어리예요', () => {
    // 주석에라도 HTML 주석 여는 기호 다음에 script 태그 글자가 오면, 브라우저가 스크립트 끝을 못 찾아 실행 창 전체가 멈춰요 (2026-12-11 실제로 났어요)
    const body = runHtml()
    expect(body).not.toMatch(/<\/?script/i)
    for (const open of body.matchAll(/<!--/g)) expect(body.indexOf('-->', open.index)).toBeGreaterThan(-1)
    expect(body.trimEnd().endsWith('})()')).toBe(true)
    // 문법도 맞아야 해요
    expect(() => new vm.Script(body)).not.toThrow()
  })
  it('실행 창이 쓰는 바깥 이름은 모두 미리 잡아 뒀어요', () => {
    // 사용자의 코드가 const parent = … 나 class Node { … } 를 맨 위에 적으면 그 이름은 사용자의 것이 돼요 (2026-12-11 콘솔이 통째로 멈췄어요)
    const body = runHtml(), none = () => undefined
    const host = { getSourceFile: (f: string) => (f === 'run.js' ? ts.createSourceFile(f, body, ts.ScriptTarget.ESNext, true) : undefined), writeFile: none, getDefaultLibFileName: () => '', useCaseSensitiveFileNames: () => true, getCanonicalFileName: (f: string) => f, getCurrentDirectory: () => '', getNewLine: () => '\n', fileExists: (f: string) => f === 'run.js', readFile: none }
    const found = ts.createProgram(['run.js'], { allowJs: true, checkJs: true, noLib: true, noResolve: true }, host).getSemanticDiagnostics()
      .flatMap((d) => /Cannot find name '(\w+)'/.exec(ts.flattenDiagnosticMessageText(d.messageText, ' '))?.[1] ?? [])
    expect([...new Set(found)].sort()).toEqual(['document', 'location', 'window'])
  })
  it('내려받은 파일에서도 연습 그림과 자료를 찾아요', () => {
    const files = readdirSync(new URL('../../public/ex/', import.meta.url)).filter((f) => f !== 'README.txt' && !f.startsWith('.'))
    expect([...EX].sort()).toEqual(files.sort())
    const at = (s: string) => siteFiles(s, 'https://a.b/')
    expect(at('<img src="weather.svg" srcset="night.svg 1x, mountain.svg 2x">')).toBe('<img src="https://a.b/ex/weather.svg" srcset="https://a.b/ex/night.svg 1x, https://a.b/ex/mountain.svg 2x">')
    expect(at("fetch('./cities.json'); background: url(night.svg)")).toBe("fetch('https://a.b/ex/cities.json'); background: url(https://a.b/ex/night.svg)")
    // 글 속의 이름, 다른 폴더나 다른 이름의 파일은 그대로
    for (const same of ['<p>weather.svg 를 넣어요</p>', '<img src="img/weather.svg">', '<img src="my-weather.svg">', '<img src="weather.svg.png">']) expect(at(same)).toBe(same)
  })
  it('세 칸을 문서 한 장으로 엮어요', () => {
    const doc = buildDoc({ html: '<p>안녕</p>', css: 'p { color: red }', js: 'console.log(1)' })
    expect(doc).toMatch(/^<!doctype html>/)
    expect(doc).toContain('<p>안녕</p>')
    expect(doc).toContain('<style>\np { color: red }\n</style>')
    expect(doc).toContain('<script>\nconsole.log(1)\n</script>')
    expect(doc).not.toContain('__hcj')
  })
  it('바탕 글꼴은 코드 뒤의 약한 층으로 붙어서 @import 가 살아 있어요', async () => {
    const { withBase } = await import('./run')
    const css = withBase("@import url('a.css');\np { color: red }")
    expect(css.startsWith('@import')).toBe(true)
    expect(css).toMatch(/@layer hcj-base \{[\s\S]*body \{/)
  })
  it('돌릴 문서에는 사용자 코드 자리표와 끝 알림이 들어가요', () => {
    const doc = buildDoc({ js: 'while (a) {}' }, true)
    expect(doc).toContain('<script src="hcj-user-script.js"></script><script type="module">__hcj.done()</script>')
    expect(buildDoc({ js: 'await 1', module: true }, true)).toContain('<script type="module" src="hcj-user-script.js"></script>')
  })
  it('코드 속의 닫는 태그가 문서를 깨지 않아요', () => {
    const doc = buildDoc({ js: "const s = '</script><b>'", css: "a::after { content: '</style>' }" })
    expect(doc.match(/<\/script>/g)?.length).toBe(1)
    expect(doc.match(/<\/style>/g)?.length).toBe(1)
  })
  it('문서 전체를 돌릴 때 기준 주소는 head 맨 앞에, 직접 적은 base 가 있으면 넣지 않아요', () => {
    vi.stubGlobal('location', { origin: 'http://hcj.test' })
    try {
      const doc = buildDoc({ html: '<!doctype html><html><head><link rel="stylesheet" href="style.css"></head><body></body></html>' }, true)
      expect(doc.indexOf('<base href="http://hcj.test')).toBeGreaterThan(-1)
      expect(doc.indexOf('<base href="http://hcj.test')).toBeLessThan(doc.indexOf('<link rel="stylesheet"'))
      expect(doc.indexOf('<header')).toBe(-1)
      const own = buildDoc({ html: '<!doctype html><html><head><base href="https://example.com/"></head><body><header>머리</header></body></html>' }, true)
      expect(own.match(/<base /g)?.length).toBe(1)
      const bare = buildDoc({ html: '<!doctype html><title>t</title><p>글</p>' }, true)
      expect(bare.startsWith('<base href="http://hcj.test')).toBe(true)
      // 스크립트 글자열 속의 doctype · html 태그는 건드리지 않아요
      const inner = "<p>글</p>\n<script>const a = ['<!doctype html>', '<html>', '</body>']</script>"
      expect(buildDoc({ html: inner }, true)).toContain(inner)
      const whole = `<!-- 머리 -->\n<!doctype html><html><head></head><body>${inner}</body></html>`
      const w = buildDoc({ html: whole, js: '1' }, true)
      expect(w).toContain(inner)
      expect(w.match(/<base /g)?.length).toBe(1)
    } finally { vi.unstubAllGlobals() }
  })
  it('주석 · 글상자 · 스크립트 글자열에 적은 태그에는 끼워 넣지 않아요', () => {
    const fake = '<!-- <head> </head> <body> </body> -->', box = '<textarea></head><body></body></textarea><script>const s = "</head><body></body>"</script>'
    const css = 'p { color: red }', js = 'console.log(1)'
    const doc = buildDoc({ html: `${fake}\n<!doctype html>${fake}<html>${fake}<head>${fake}<title>t</title></head>${fake}<body>${fake}${box}<p>글</p></body>${fake}</html>${fake}`, css, js })
    expect(doc).toContain(`<title>t</title><style>\n${css}\n</style></head>`)
    expect(doc).toContain(`<p>글</p><script>\n${js}\n</script></body>`)
    expect(doc.split(fake).length).toBe(9) // 주석 여덟이 그대로예요
    expect(doc).toContain(box)
    // head · body 태그를 적지 않은 문서: 꾸밈은 doctype 뒤에, 스크립트는 맨 끝에
    expect(buildDoc({ html: `${fake}<!doctype html>\n<html lang="ko">\n<title>t</title><p>글</p>`, css, js })).toBe(`${fake}<!doctype html>\n<html lang="ko"><style>\n${css}\n</style>\n<title>t</title><p>글</p><script>\n${js}\n</script>`)
    expect(buildDoc({ html: '<!doctype html><p>글</p></body>', css, js })).toBe(`<!doctype html><style>\n${css}\n</style><p>글</p><script>\n${js}\n</script></body>`)
  })
  it('돌릴 때만 HTML 칸의 script 에 지킴이를 끼워요', () => {
    const html = '<p>글</p><script>while (true) {}</script>'
    expect(buildDoc({ html }, true)).toContain('while (true) {__hcj.lp();}')
    expect(buildDoc({ html })).toContain(html)
  })
  it('HTML 칸에 문서 전체를 쓰면 그 안에 끼워 넣어요', () => {
    const doc = buildDoc({ html: '<!doctype html><html><head><title>내 것</title></head><body><p>$1 $& 그대로</p></body></html>', css: 'p{}', js: "x('$&')" })
    expect(doc).toContain('<title>내 것</title><style>\np{}\n</style></head>')
    expect(doc).toContain("x('$&')\n</script></body>")
    expect(doc).toContain('<p>$1 $& 그대로</p>')
    expect(doc.match(/<html/g)?.length).toBe(1)
  })
  it('head 용 태그나 body 부터 적은 HTML 은 그 부분만 head 로 올려요: body 안에 head 가 들어가거나 제목이 둘이 되지 않아요', () => {
    const C = '<meta charset="utf-8">\n', V = '<meta name="viewport" content="width=device-width, initial-scale=1">\n', T = '<title>HCJ 로 만든 페이지</title>\n', J = '\n<script>\n1\n</script>\n', END = '</body>\n</html>\n'
    const desc = '<meta name="description" content="meta charset 과 <body> 이야기">', own = '<meta charset="euc-kr"><meta name="viewport" content="width=600"><title>t</title>', svg = '<svg><title>해</title></svg>'
    for (const [html, head, body] of [
      ['<p>글</p>', C + V + T, `<body>\n<p>글</p>${J}${END}`],
      ['<title>t</title>', `${C}${V}<title>t</title>`, `<body>\n${J}${END}`],
      // script 부터는 body 에: head 에서 돌면 document.body 가 없어요
      ['<title>t</title>\n<script>a()</script>', `${C}${V}<title>t</title>`, `<body>\n\n<script>a()</script>${J}${END}`],
      // 사용자가 적은 것은 다시 넣지 않되, 속성 값 · 주석 · svg 에 적은 것에는 속지 않아요
      [`${own}글`, own, `<body>\n글${J}${END}`],
      [`${desc}<p title="</body>">글</p>`, C + V + T + desc, `<body>\n<p title="</body>">글</p>${J}${END}`],
      [`<style>b{}</style>${svg}`, `${C}${V}${T}<style>b{}</style>`, `<body>\n${svg}${J}${END}`],
      ['<!-- <title>t</title> --><body class="a">글</body>\n</html>', C + V + T, `<!-- <title>t</title> --><body class="a">글${J}</body>\n</html>`],
      ['<!--><title>t</title><!-- --><p>글</p>', `${C}${V}<!--><title>t</title>`, `<body>\n<!-- --><p>글</p>${J}${END}`],
    ]) expect(buildDoc({ html, js: '1' })).toBe(`<!doctype html>\n<html lang="ko">\n<head>\n${head}\n</head>\n${body}`)
    expect(buildDoc({ html: '<!-- 머리 -->\n<head data-a="a > b"><title>t</title></head>\n<body>글</body>', css: 'p{}', js: '1' }))
      .toBe(`<!doctype html>\n<html lang="ko">\n<!-- 머리 -->\n<head data-a="a > b">\n${C}${V}<title>t</title><style>\np{}\n</style>\n</head>\n\n<body>글${J}</body>`)
    // > 나 따옴표를 빠뜨려도 CSS 칸과 JS 칸이 그 태그에 먹히지 않아요
    expect(buildDoc({ html: '<body>\n<p>글</p\n</body>', js: '1' })).toContain(`</p\n</body>${J}`)
    expect(buildDoc({ html: '<head>\n<title>t</title>\n<link rel="icon" href="a.png"\n</head>\n<body>글</body>', css: 'p{}' })).toContain('</head>\n<style>')
    expect(buildDoc({ html: '<!doctype html><html lang=ko"><head></head><body><b title="a > b">글</b></body></html>', css: 'p{}', js: '1' })).toMatch(/<head><style>[^]*<\/style><\/head><body><b title="a > b">글<\/b><script>/)
    // 끝나지 않는 주석이 많아도 헤매지 않아요
    const t = performance.now(); buildDoc({ html: '<!---->'.repeat(20_000) }); expect(performance.now() - t).toBeLessThan(500)
  })
  it('모듈로 돌릴 수 있어요', () => { expect(buildDoc({ js: 'await 1', module: true })).toContain('<script type="module">') })
})

describe('오류 풀이', () => {
  // 크롬 · 사파리 글은 2026-12-11 에 실행 창에서 틀린 코드를 돌려 받은 그대로예요
  const cases: [msg: string, has: string, code?: string][] = [
    ['ReferenceError: foo is not defined', '‘foo’ 이름을'],
    ["ReferenceError: Can't find variable: foo", '‘foo’ 이름을'],
    ['ReferenceError: 안녕하세요 is not defined', '‘안녕하세요’ 이름을 찾지 못했어요. 철자와 대소문자가 맞는지, 쓰기 전에 만들었는지 봐 주세요. 글자를 쓰려던 것이면 앞뒤를 따옴표로'],
    ["ReferenceError: Can't find variable: 도씨", '‘도씨’ 이름을'],
    ["ReferenceError: Cannot access 'a' before initialization", '‘a’ 이름을 만드는 줄(let · const · class)보다 먼저'],
    ["ReferenceError: Cannot access '가격' before initialization.", '‘가격’ 이름을 만드는 줄'],
    ["SyntaxError: Identifier 'a' has already been declared", '두 번'],
    ["SyntaxError: Cannot declare a const variable twice: '가격'.", '‘가격’ 이름을 두 번'],
    ["SyntaxError: Cannot declare a var variable that shadows a let/const/class variable: 'x'.", '‘x’ 이름을 두 번'],
    ["SyntaxError: Cannot declare a class twice: 'A'.", '‘A’ 이름을 두 번'],
    ['TypeError: Assignment to constant variable.', 'const'],
    ['TypeError: Attempted to assign to readonly property.', 'const'],
    // null · undefined 에서 꺼내기 · 넣기
    ["TypeError: Cannot read properties of null (reading 'textContent')", '값이 null 인데 거기서 ‘textContent’ 속성을 꺼내려'],
    ["TypeError: Cannot read properties of undefined (reading '이름')", '값이 undefined 인데 거기서 ‘이름’ 속성을 꺼내려'],
    ["TypeError: Cannot set properties of null (setting 'textContent')", '값이 null 인데 거기에 ‘textContent’ 속성을 넣으려'],
    ["TypeError: null is not an object (evaluating 'el.textContent')", '거기서 ‘textContent’ 속성을 꺼내려'],
    ["TypeError: null is not an object (evaluating 'document.querySelector('.none').textContent')", '거기서 ‘textContent’ 속성을 꺼내려'],
    ["TypeError: null is not an object (evaluating 'document.querySelector('.none').textContent = '안녕'')", '거기에 ‘textContent’ 속성을 넣으려'],
    ["TypeError: null is not an object (evaluating 'document.querySelector('a[href=\"x.y=1\"]').href')", '거기서 ‘href’ 속성을 꺼내려'],
    ["TypeError: undefined is not an object (evaluating 'user.address.city')", '값이 undefined 인데 거기서 ‘city’ 속성을 꺼내려'],
    ["TypeError: undefined is not an object (evaluating 'a[0]')", '무언가를 꺼내려'],
    ["TypeError: undefined is not an object (evaluating 'Object.keys(user).list.first')", '거기서 ‘first’ 속성을 꺼내려'],
    ['TypeError: can\'t access property "textContent", el is null', 'null'],
    // 구조 분해
    ["TypeError: Cannot destructure property 'a' of 'undefined' as it is undefined.", '{ } 로 ‘a’ 속성을 꺼내려'],
    ["TypeError: Cannot destructure property '도시' from null or undefined value", '{ } 로 ‘도시’ 속성을 꺼내려'],
    ["TypeError: Cannot destructure 'null' as it is null.", '{ } 로 속성을 꺼내려'],
    ['TypeError: Cannot destructure null or undefined value', '{ } 로 속성을 꺼내려'],
    // 객체가 있어야 할 곳
    ['TypeError: Cannot convert undefined or null to object', '객체를 넣어야 할 곳에'],
    ["TypeError: null is not an object (evaluating 'Object.keys(null)')", '객체를 넣어야 할 곳에'],
    ['TypeError: Object.entries requires that input parameter not be null or undefined', '객체를 넣어야 할 곳에'],
    ['TypeError: null is not an object', '객체를 넣어야 할 곳에'],
    // 함수 · 펼치기 · new
    ['TypeError: btn.addEventListner is not a function', '함수가 아니'],
    ["TypeError: [1,2].foreach is not a function. (In '[1,2].foreach((x) => x)', '[1,2].foreach' is undefined)", '‘[1,2].foreach’ 부분은 함수가 아니'],
    ['TypeError: n is not iterable', '‘n’ 값은 하나씩'],
    ['TypeError: number 5 is not iterable (cannot read property Symbol(Symbol.iterator))', '‘number 5’ 값은 하나씩'],
    ['TypeError: Spread syntax requires ...iterable[Symbol.iterator] to be a function', '이 값은 하나씩'],
    ['TypeError: Spread syntax requires ...iterable not be null or undefined', '이 값은 하나씩'],
    ["TypeError: undefined is not an object (evaluating 'x of 목록')", '‘목록’ 값은 하나씩'],
    ["TypeError: null is not an object (evaluating '[a]')", '‘null’ 값은 하나씩'],
    ["TypeError: Object is not a constructor (evaluating 'new 집()')", '‘집’ 부분은 new'],
    ['RangeError: Maximum call stack size exceeded', '끝없이'],
    ['Error: 반복이 너무 오래 돌아서 멈췄어요. 끝나는 조건이 있는지 봐 주세요.', '조건'],
    ['Script error.', 'JS 칸으로 옮겨'],
    // JSON
    ['SyntaxError: Expected double-quoted property name in JSON at position 13 (line 1 column 14)', 'JSON 글의 모양'],
    ["SyntaxError: Expected property name or '}' in JSON at position 1 (line 1 column 2)", 'JSON 글의 모양'],
    ["SyntaxError: Expected ',' or '}' after property value in JSON at position 12 (line 1 column 13)", 'JSON 글의 모양'],
    ['SyntaxError: Unexpected non-whitespace character after JSON at position 8 (line 1 column 9)', 'JSON 글의 모양'],
    ['SyntaxError: Unexpected token \'}\', "{"a":1,}" is not valid JSON', 'JSON 글의 모양'],
    ["SyntaxError: JSON Parse error: Single quotes (') are not allowed in JSON", 'JSON 글의 모양'],
    ['SyntaxError: Unexpected end of JSON input', 'JSON 글이 비었거나'],
    ['SyntaxError: JSON Parse error: Unexpected EOF', 'JSON 글이 비었거나'],
    ['SyntaxError: The string did not match the expected pattern.', 'JSON 이 맞는지'],
    // 문법
    ['SyntaxError: Unexpected end of input', '닫아야'],
    ['SyntaxError: missing ) after argument list', '괄호'],
    ["SyntaxError: Unexpected identifier 'b'. Expected ')' to end an argument list.", '괄호의 짝'],
    ["SyntaxError: Invalid character '\\u201c'", '굽은 따옴표'],
    ["SyntaxError: Unexpected keyword 'var'. Expected ';' after variable declaration.", '문법이 맞지'],
    ['SyntaxError: Illegal return statement', 'return 은 함수 안'],
    ['SyntaxError: Return statements are only valid inside functions.', 'return 은 함수 안'],
    ['SyntaxError: Left side of assignment is not a reference.', '왼쪽'],
    ['SyntaxError: await is only valid in async functions and the top level bodies of modules', 'await 는 async'],
    ["SyntaxError: Unexpected identifier 'fetch'", 'await 는 async', "const r = 1;\nawait fetch('a')"],
    ["SyntaxError: Unexpected keyword 'new'. Expected ';' after variable declaration.", 'await 는 async', 'const r = await new Promise(() => {})'],
    ["SyntaxError: Unexpected identifier 'fetch'", '문법이 맞지', "let a fetch('a')"],
    ['SyntaxError: Cannot use import statement outside a module', 'import 와 export 는 모듈'],
    ["SyntaxError: Unexpected token '{'. import call expects one or two arguments.", 'import 와 export 는 모듈'],
    ["SyntaxError: Unexpected identifier 'a'. import call expects one or two arguments.", 'import 와 export 는 모듈'],
    ["SyntaxError: Unexpected token 'export'", 'import 와 export 는 모듈'],
    ["SyntaxError: Unexpected keyword 'export'", 'import 와 export 는 모듈'],
    ["SyntaxError: Cannot use 'import.meta' outside a module", 'import 와 export 는 모듈'],
    ['SyntaxError: import.meta is only valid inside modules.', 'import 와 export 는 모듈'],
    ['TypeError: Failed to fetch', '받아 오지'],
    ["SyntaxError: '#1' is not a valid selector.", '선택자'],
    // 파이어폭스 (한글 이름은 \\uXXXX 로 적어요)
    ['SyntaxError: redeclaration of let \\uB3C4\\uC2DC', '‘도시’ 이름을 두 번'],
    ['SyntaxError: redeclaration of formal parameter a', '‘a’ 이름을 두 번'],
    ['ReferenceError: assignment to undeclared variable x', '‘x’ 이름을 찾지'],
    ['TypeError: null has no properties', '꺼낼 객체가 없어요'],
    ['TypeError: user.address is undefined', '꺼낼 객체가 없어요'],
    ['TypeError: (destructured parameter) is undefined', '꺼낼 객체가 없어요'],
    ["TypeError: can't convert undefined to object", '객체를 넣어야 할 곳에'],
    ["TypeError: can't convert null to object", '객체를 넣어야 할 곳에'],
    ["TypeError: can't access property Symbol.iterator of null", '‘null’ 값은 하나씩'],
    ["TypeError: can't access property Symbol.iterator, \\uBAA9\\uB85D is undefined", '‘목록’ 값은 하나씩'],
    ['TypeError: can\'t access property "\\uC774\\uB984", a[0] is undefined', '값이 undefined 인데 거기서 ‘이름’'],
    ['TypeError: can\'t access property "foo" of null', '값이 null 인데 거기서 ‘foo’'],
    ["SyntaxError: '' literal not terminated before end of script", '따옴표'],
    ["SyntaxError: '' string literal contains an unescaped line break", '따옴표'],
    ['SyntaxError: missing ] after element list', '괄호의 짝'],
    ['SyntaxError: missing ) after condition', '괄호의 짝'],
    ['SyntaxError: missing ) in parenthetical', '괄호의 짝'],
    ['SyntaxError: missing } in compound statement', '닫아야 할 것'],
    ['SyntaxError: missing : after property id', '문법이 맞지'],
    ["SyntaxError: expected expression, got keyword 'else'", '문법이 맞지'],
    // 처음 배울 때 자주 나는 것 (크롬 · 사파리 · 파이어폭스)
    ['SyntaxError: Missing initializer in const declaration', '값을 바로 넣어야'],
    ["SyntaxError: Unexpected token ';'. const declared variable 'a' must have an initializer.", '값을 바로 넣어야'],
    ['SyntaxError: missing = in const declaration', '값을 바로 넣어야'],
    ['SyntaxError: No identifiers allowed directly after numeric literal', '100px'],
    ['SyntaxError: identifier starts immediately after numeric literal', '100px'],
    ["TypeError: Failed to execute 'appendChild' on 'Node': parameter 1 is not of type 'Node'.", '요소를 넣어야'],
    ["TypeError: Argument 1 ('node') to Node.appendChild must be an instance of Node", '요소를 넣어야'],
    ['TypeError: Node.appendChild: Argument 1 is not an object.', '요소를 넣어야'],
    ["TypeError: Class constructor A cannot be invoked without 'new'", 'new 를 붙여요'],
    ['TypeError: Cannot call a class constructor A without |new|', 'new 를 붙여요'],
    ["TypeError: class constructors must be invoked with 'new'", 'new 를 붙여요'],
    ['SyntaxError: Unexpected reserved word', 'await 는 async', 'function f() { const r = await fetch(1) }'],
    ['SyntaxError: Unexpected reserved word', '문법이 맞지', 'let enum = 1'],
  ]
  for (const [msg, has, code] of cases) it(msg + (code ? ` ← ${code.replace(/\n/g, ' ')}` : ''), () => {
    const said = explain(readable(msg), code)
    expect(said).toContain(has)
    // 이름 바로 뒤에 조사를 붙이면 "‘n’ 는" 처럼 틀려요
    expect(said).not.toMatch(/’\s?(?:[은는이가을를와과]|로|으로|이?라는)(?=\s|$)/)
  })
  it('아주 긴 오류 글에도 멈추지 않아요', () => {
    const t = performance.now()
    explain("null is not an object (evaluating 'x ".repeat(20000))
    expect(performance.now() - t).toBeLessThan(300)
  })
  it('모르는 오류에는 말을 지어내지 않아요', () => {
    for (const msg of ['Error: 내가 던진 오류', 'Error: foo is not defined', 'TypeError: Converting circular structure to JSON', 'InvalidCharacterError: The string contains invalid characters.']) expect(explain(msg), msg).toBeUndefined()
  })
})

describe('찾기', () => {
  it('기호와 띄어쓰기를 빼고 견줘요', () => { expect(norm('border radius')).toBe(norm('border-radius')); expect(norm('<Button>')).toBe('button') })
  it('코드 이름으로 찾아요', () => {
    expect(search('border radius')[0].entry.id).toBe('border-radius')
    expect(search('queryselector')[0].entry.id).toBe('query-selector')
    expect(search('button', { lang: 'html' })[0].entry.id).toBe('button')
    // 점 뒤의 이름만 적어도, 같은 글자로 시작하는 다른 것(parseInt …)보다 앞에 나와요
    for (const [q, name] of [['parse', 'JSON.parse()'], ['log', 'console.log()'], ['hasOwn', 'Object.hasOwn()'], ['keys', 'Object.keys()'], ['from', 'Array.from()']]) expect(search(q)[0].entry.name, q).toBe(name)
    for (const [q, name] of [['at', 'arr.at()'], ['all', 'Promise.all()'], ['of', 'for...of']]) expect(search(q, { limit: 4 }).map((h) => h.entry.name), q).toContain(name)
  })
  it('우리말과 찾는 말로 찾아요', () => {
    expect(search('둥글')[0].entry.id).toBe('border-radius')
    expect(search('안쪽 여백')[0].entry.id).toBe('padding')
    expect(search('정렬').map((h) => h.entry.id)).toContain('array-sort')
  })
  it('띄어 쓴 여러 낱말로도 찾아요', () => {
    expect(search('미디어 쿼리').map((h) => h.entry.id)).toContain('at-media')
    expect(search('모서리 둥글기')[0].entry.id).toBe('border-radius')
  })
  it('기호만 적어도 찾아요', () => {
    for (const [q, name] of [['?.', '?.'], ['??', '??'], ['===', '=== !=='], ['!==', '=== !=='], ['==', '=== !=='], ['&&', '&& || !'], ['!', '&& || !'], ['||', '&& || !'], ['...', '...펼치기'], ['=>', '화살표 함수'],
      ['++', '++ --'], ['+=', '= += -='], ['??=', '&&= ||= ??='], ['**', '+ - * / % **'], ['%', '+ - * / % **'], ['${}', '`템플릿 ${}`'], ['{ }', '{ }'], ['[]', '[ ] 배열'], ['//', '// · /* */'], ['<=', '< > <= >='], [';', ';']]) expect(search(q, { lang: 'js' })[0]?.entry.name, q).toBe(name)
    expect(search('&', { lang: 'css' })[0].entry.id).toBe('nesting')
    expect(search('*', { lang: 'css' })[0].entry.id).toBe('sel-universal')
    expect(search('>', { lang: 'css' })[0].entry.id).toBe('sel-child')
    expect(search('<!-- -->')[0].entry.id).toBe('comment')
  })
  it('없는 말이면 빈 목록이에요', () => { expect(search('zzzz없는말')).toEqual([]); expect(search('  ')).toEqual([]) })
  it('편집기의 낱말로 항목을 찾아요', () => {
    expect(lookup('html', 'BUTTON')[0].id).toBe('button')
    expect(lookup('html', 'h3')[0].id).toBe('h1')
    expect(lookup('html', '@class')[0].id).toBe('attr-class')
    expect(lookup('html', 'type=date')[0].id).toBe('input-date')
    expect(lookup('css', 'padding')[0].id).toBe('padding')
    expect(lookup('css', ':nth-child')[0].id).toBe('nth-child')
    expect(lookup('css', '::after')[0].id).toBe('before')
    expect(lookup('css', '@media')[0].id).toBe('at-media')
    expect(lookup('css', 'clamp')[0].id).toBe('fn-clamp')
    // 묶은 이름을 줄여 적으면(border-top · right) 편집기가 낱말을 못 찾아요
    expect(lookup('css', 'border-bottom')[0].id).toBe('border-sides')
    expect(lookup('css', 'stroke-linejoin')[0].id).toBe('stroke-linecap')
    expect(lookup('js', 'map')[0].id).toBe('array-map')
    expect(lookup('js', 'querySelector')[0].id).toBe('query-selector')
    expect(lookup('js', 'let')[0].id).toBe('let')
    expect(lookup('js', '없는것')).toEqual([])
    // '400 Bad Request' · '500 Internal Server Error' 의 낱말은 코드에 적는 이름이 아니에요
    expect(['Request', 'Error'].flatMap((w) => lookup('js', w)).filter((e) => /^(http|header)-/.test(e.id))).toEqual([])
  })
})

describe('코드 색칠', () => {
  it('조각을 이어 붙이면 원래 코드예요', () => {
    for (const [code, lang] of [['<a href="#x">글</a>', 'html'], ['.a { color: red; }', 'css'], ["const a = 'b' // 주석", 'js']] as const) {
      const t = tokens(code, lang)
      expect(t.map((x) => x.text).join('')).toBe(code)
      expect(t.some((x) => x.cls)).toBe(true)
    }
  })
})

describe('편집기 자동 완성: 줄임말 펼치기', async () => {
  const { abbrTemplate } = await import('./complete')
  it('태그 이름은 여닫는 태그로, 빈 태그는 하나로', () => {
    expect(abbrTemplate('h1')).toBe('<h1>${}</h1>')
    expect(abbrTemplate('br')).toBe('<br>')
    expect(abbrTemplate('img')).toBe('<img src="${}" alt="${}">')
  })
  it('점은 class, 샵은 id, 태그가 없으면 div', () => {
    expect(abbrTemplate('div.card#top')).toBe('<div id="top" class="card">${}</div>')
    expect(abbrTemplate('.note.big')).toBe('<div class="note big">${}</div>')
    expect(abbrTemplate('section#weather')).toBe('<section id="weather">${}</section>')
  })
  it('모르는 낱말은 펼치지 않아요', () => {
    expect(abbrTemplate('hello')).toBeNull()
    expect(abbrTemplate('')).toBeNull()
  })
})

describe('CSS 펼치기 (작업대로 보내는 무대 코드)', async () => {
  const { expandCss } = await import('./fmtcss')
  it('한 줄에 선언이 여럿이면 한 줄에 하나로', () => {
    expect(expandCss('.box { width: 250px; gap: 6px; }')).toBe('.box {\n  width: 250px;\n  gap: 6px;\n}')
  })
  it('짧은 한 줄 규칙 · 주석 · 이미 펼친 코드는 그대로', () => {
    for (const s of ['.a { color: red; }', '/* .a { b: 1; c: 2; } */', '.a {\n  b: 1;\n  c: 2;\n}', '/* 예:\n.a { b: 1; c: 2; }\n*/']) expect(expandCss(s)).toBe(s)
  })
  it('80칸이 넘는 선언은 값을 다음 줄로, 맨 바깥 쉼표마다 줄을 바꿔요', () => {
    const long = '.box { background: repeating-conic-gradient(#e3e6ee 0 25%, #fff 0 50%) 0 0 / 16px 16px; }'
    expect(expandCss(long)).toBe('.box {\n  background:\n    repeating-conic-gradient(#e3e6ee 0 25%, #fff 0 50%) 0 0 / 16px 16px;\n}')
    const layers = `  transition: background-color 0.3s ease-in-out, transform 0.3s ease-in-out, opacity 1s;`
    expect(expandCss(layers)).toBe('  transition:\n    background-color 0.3s ease-in-out,\n    transform 0.3s ease-in-out,\n    opacity 1s;')
  })
  it('그래도 긴 값은 첫 괄호 안을 쉼표마다, url( 안은 그대로', () => {
    const shape = '  clip-path: shape(from 0 0, hline to 100%, vline to 75%, hline to 40%, line to 25% 100%, close);'
    expect(expandCss(shape)).toBe('  clip-path:\n    shape(\n      from 0 0,\n      hline to 100%,\n      vline to 75%,\n      hline to 40%,\n      line to 25% 100%,\n      close\n    );')
    const url = `  background: url(data:image/svg+xml,${'a,'.repeat(40)}b);`
    expect(expandCss(url)).toBe(`  background:\n    url(data:image/svg+xml,${'a,'.repeat(40)}b);`)
    // 이미 펼친 코드는 다시 돌려도 그대로예요
    expect(expandCss(expandCss(shape))).toBe(expandCss(shape))
  })
  it('@media 안의 규칙도 펼쳐요', () => {
    expect(expandCss('@media (width < 600px) { .a { b: 1; c: 2; } }')).toBe('@media (width < 600px) {\n  .a {\n    b: 1;\n    c: 2;\n  }\n}')
  })
})

describe('편집기: 손으로 친 닫는 태그', async () => {
  const { EditorState } = await import('@codemirror/state')
  const { htmlLanguage } = await import('@codemirror/lang-html')
  const { skipCloseTag } = await import('./complete')
  /** | 자리에 글을 친 뒤의 코드 (커서는 |) */
  const typeAt = (doc: string, text: string, userEvent = 'input.type') => {
    const at = doc.indexOf('|')
    let st = EditorState.create({ doc: doc.replace('|', ''), selection: { anchor: at }, extensions: [htmlLanguage, skipCloseTag] })
    for (const ch of userEvent === 'input.type' ? text : [text]) st = st.update({ changes: { from: st.selection.main.head, insert: ch }, selection: { anchor: st.selection.main.head + ch.length }, userEvent }).state
    const d = st.doc.toString(), h = st.selection.main.head
    return d.slice(0, h) + '|' + d.slice(h)
  }
  it('저절로 들어간 닫는 태그와 겹치지 않아요', () => {
    expect(typeAt('<h1>부산 여행|</h1>', '</h1>')).toBe('<h1>부산 여행</h1>|')
    expect(typeAt('<ul><li>바다|</li></ul>', '</li>')).toBe('<ul><li>바다</li>|</ul>')
    expect(typeAt('<div><div>글|</div></div>', '</div>')).toBe('<div><div>글</div>|</div>')
    expect(typeAt('<p>글|</p>', '</p>', 'input.complete')).toBe('<p>글</p>|') // 목록에서 골랐을 때
  })
  it('짝이 있는 닫는 태그는 지우지 않아요', () => {
    expect(typeAt('<div><div>글|</div>', '</div>')).toBe('<div><div>글</div>|</div>')
    expect(typeAt('<p>글|', '</p>')).toBe('<p>글</p>|')
    expect(typeAt('<p>글|</div>', '</p>')).toBe('<p>글</p>|</div>')
  })
})
// 그림 · 점검 도구는 가끔만 돌려서, 문법이 틀려도 몇 주 동안 모를 수 있어요
it('scripts 의 도구가 모두 문법에 맞아요', () => {
  for (const f of readdirSync('scripts')) if (f.endsWith('.mjs')) expect(spawnSync(process.execPath, ['--check', `scripts/${f}`]).stderr.toString(), f).toBe('')
})

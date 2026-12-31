// JS 항목의 그림 자료를 만들어요: npm run pics (개발 서버가 켜져 있어야 해요. 주소는 첫 인자, 기본 http://localhost:5185/)
// 예시 코드에서 그 항목의 식을 골라 크롬에서 진짜로 돌리고, 처음 값 → 식 → 결과를 src/data/js/pics/ 에 적어요(항목 파일마다 하나: array.ts 의 그림은 array.json).
// 손으로 적지 않아서 그림이 코드와 어긋나지 않아요. 예시를 고쳤으면 다시 돌려요 (src/js/pics.test.ts 가 낡은 그림을 알려 줘요).
//  { as, of, do, to }  값이 보이는 것 (as 는 식에 쓴 변수의 이름, of 는 그 처음 값, self 면 to 는 돌려준 값이 아니라 바뀐 그 변수)
//  화면을 다루는 항목은 예시의 HTML 을 올려 두고 돌려서, 요소를 <li>우산</li> 처럼 적어요 (바뀐 요소가 새 칸이에요)
//  { rows }        식과 결과 여러 줄 (연산자처럼 견줘 봐야 아는 것)
//  { do, log }     console 을 쓰는 항목: 우리 콘솔에 찍힌 첫 줄들 [종류, 글, 들여 쓴 단계]
//  { do }          비동기 · 이벤트처럼 값을 그릴 수 없는 것: 쓰는 모습 한 줄
//  { snap }        만들기(화면이 있는 것): 예시를 돌린 뒤의 화면을 HTML 로 옮긴 것. act 가 있으면 그 일까지 한 뒤예요
//  헷갈리는 짝은 예시가 찍는 식 셋과 결과, 오류 글은 틀린 코드에서 오류가 난 줄과 그 글, 왜 안 되지? 는 안 되는 줄과 고친 줄에 저마다 찍힌 것이에요
//  적지 않은 항목은 코드의 앞부분을 보여 줘요
// --only=make-todo,msg-cors 면 그 항목만 다시 만들어 끼워 넣어요 (쓰는 중에 볼 때. 다 쓴 뒤에는 통째로 한 번 돌려요)
import { existsSync, readFileSync } from 'node:fs'
import ts from 'typescript'
import { chromium } from 'playwright-core'
import { save, sumOf } from './sum.mjs'

const BASE = process.argv.find((a) => /^https?:/.test(a)) || 'http://localhost:5185/'
const OUT = new URL('../src/data/js/pics/', import.meta.url)
const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7).replace(/js:/g, '').split(',')

// 저절로 고른 식이 엉뚱할 때 손으로 정해요. 0 은 그림 없이 코드, '?' 는 쓰는 모습 한 줄('?speak' 처럼 적으면 그 낱말을 부르는 줄), 글 하나는 그 식, 여럿은 여러 줄. 앞의 ! 는 결과 대신 바뀐 원본을 보여 줘요.
// { html, set, see } 는 예시의 값이 길어서 한눈에 안 들어올 때: 예시 대신 html 을 올리고 set 을 돌린 뒤 see(여럿이면 여러 줄)를 봐요. bare 면 처음 값은 빼요
const PICK = {
  ...Object.fromEntries('vs-promise-combinators vs-sequential-parallel vs-micro-macro vs-timeout-raf vs-storage comment semicolon var naming block hoisting strict-mode numeric-separator expression-statement string-literal while try-catch throw function function-expression return arguments default-parameters iife generator yield-star memoize closure once class constructor extends super static static-block private-fields private-methods class-getter class-expression new new-target prototype object-create get-prototype-of is-prototype-of op-ternary op-logical-assign string-normalize object-freeze object-seal object-define-property object-define-properties object-reference object-copy symbol well-known-symbols reflect weak-set weak-map weak-ref fetch-options error-cause aggregate-error console-error console-trace regex-has-indices regex-literal date-to-string date-add clear-timeout string-escape custom-error map-vs-object reserved-words tdz pure-function class-fields mixin debounce throttle'.split(' ').map((id) => [id, 0])),
  ...Object.fromEntries('bind proxy date-now promise-with-resolvers abort-signal-any get-random-values performance-mark shadow-dom tree-walker adopted-style-sheets highlight-api input-selection current-script performance-observer gamepad path2d canvas-to-blob'.split(' ').map((id) => [id, '?'])),
  'math-random': 'cities[Math.floor(Math.random() * cities.length)]', 'get-selection': '?',
  'temporal-now': '?plainDateISO', 'dom-parser': '?parseFromString', 'highlight-api': '?set', 'local-storage': '?getItem', 'session-storage': '?getItem',
  'iterator-helpers': 'skies.values().drop(1).take(2).toArray()',
  types: ["'3' + 1", '3 + 1'],
  typeof: ["typeof '서울'", 'typeof 18', 'typeof false'],
  null: ['null == undefined', 'null === undefined'],
  undefined: 'trip.days',
  boolean: ['temp > 25', 'temp === 30'],
  'type-conversion': ["Number('3200')", 'String(3200)', 'Boolean(1)'],
  'op-arithmetic': ['7 % 3', '2 ** 10', '1 + 2 * 3'],
  'op-unary': ["+'3.5'", "-'5'", "!'우산'"],
  'op-increment': ['a++', '++b'],
  'op-compare': ["'10' < '9'", '10 < 9', '3 > 2 > 1'],
  'op-equality': ["5 == '5'", "5 !== '5'"],
  'op-logical': ["'우산' && '모자'", "0 && '모자'", "'' || '이름 없음'"],
  'op-nullish': "saved.memo ?? '메모 없음'",
  'op-optional-chaining': 'trip.hotel?.name',
  'op-instanceof': ['plan instanceof DayTrip', 'plan instanceof Array'],
  'op-delete': '!delete trip.memo',
  'op-bitwise': ['5 & 3', '5 | 3', '5 ^ 3'],
  'op-precedence': ['2 + 3 * 4', '(2 + 3) * 4', '2 ** 3 ** 2'],
  'number-literals': ['0xff', '0b1010', '0o17'],
  'arrow-function': "[18, 21, 25].map((temp) => temp + '도')",
  'array-at': 'cities.at(-1)',
  'higher-order': '[30000, 50000].map(discount(0.1))',
  currying: 'cost(30000)(2)',
  compose: "round(toF(toNumber(trim(' 18 '))))",
  'string-index': 'city[0]',
  'string-iterate': '[...word]',
  'string-convert': ['String(true)', 'String(null)', "String(['우산', '지도'])"],
  'intl-segmenter': 'list.map((s) => s.segment)',
  'intl-plural-rules': '[1, 2, 3, 4, 11, 12, 21, 22].map(nth)',
  'number-type': ['0.1 + 0.2', '0.1 + 0.2 === 0.3'],
  infinity: ['Number.MAX_VALUE * 2', 'Infinity > 1e308'],
  'date-new': 'new Date(2026, 11, 20)',
  'date-get': 'trip.getFullYear()',
  'date-get-utc': 'start.getUTCHours()',
  'date-set': '!day.setDate(day.getDate() + 3)',
  'date-diff': 'trip - today',
  'date-timezone': 'local.getTimezoneOffset()',
  'regex-exec': 're.exec(memo)',
  'regex-constructor': "'Seoul, SEOUL'.match(loose)",
  'regex-flags': 'memo.match(/seoul/gi)',
  'regex-dot-all': 'memo.match(/날씨.*/)',
  'regex-sticky': "read('제주 18도 맑음')",
  'regex-v-flag': String.raw`memo.match(/[\p{N}&&\p{ASCII}]/gv)`,
  'regex-modifiers': [String.raw`/제주.맑음/.test('제주\n맑음')`, String.raw`/제주(?s:.)맑음/.test('제주\n맑음')`],
  'regex-unicode': String.raw`memo.match(/\p{Script=Hangul}+/gu)`,
  'regex-anchors': String.raw`list.match(/^\S+/gm)`,
  'regex-source-flags': ['temp.source', 'temp.flags'],
  'array-literal': "['서울', '부산', '제주']",
  'array-copy': '[...cities]',
  'array-like': 'Array.from(trip)',
  'array-holes': "days.map((d) => d + '!')",
  iterator: '[...countdown]',
  'property-access': 'weather.city',
  'symbol-for': ["id === Symbol.for('trip.id')", "id === Symbol('trip.id')"],
  'symbol-iterator': '[...week]',
  'to-primitive': ['+temp', '`오늘 ${temp}`', 'temp + 2'],
  map: { set: "const temps = new Map([['서울', 18], ['부산', 21]]);", see: "temps.get('부산')" },
  url: 'url.hostname',
  'truthy-falsy': { see: ['Boolean(0)', "Boolean('')", "Boolean('0')"] },
  // see 의 글이 set 에 먼저 나오면 그쪽(대입의 왼쪽)을 재요. 그래서 set 은 다른 꼴로 적어요
  'global-this': { set: "Object.assign(globalThis, { city: '서울' })", see: 'globalThis.city' },
  'tagged-template': { set: "const city = '제주', mark = (words, value) => words[0] + '[' + value + ']' + words[1]", see: 'mark`${city} 여행`' },
  'object-literal': { set: "const trip = { city: '제주', days: 3 }", see: 'trip.city' },
  'object-is': { see: ['Object.is(NaN, NaN)', 'NaN === NaN', 'Object.is(0, -0)'] },
  'property-order': { see: 'Object.keys({ b: 1, 2: 1, a: 1, 1: 1 })' },
  'object-get-own-property-descriptor': { see: "Object.getOwnPropertyDescriptor(['서울'], 'length')" },
  'object-group-by': { set: 'const temps = [18, -3, 21, 5]', see: "Object.groupBy(temps, (t) => t > 9 ? '낮' : '밤')" },
  'structured-clone': { set: "const trip = { city: '제주', items: ['우산'] }", see: 'structuredClone(trip)' },
  'to-json': { set: "const trip = { city: '제주', toJSON() { return this.city + ' 여행' } }", see: 'JSON.stringify(trip)' },
  'string-trim': { set: "const input = '  제주 여행  '", see: 'input.trim()' },
  'string-match-all': { set: "const memo = '서울 18도, 부산 21도'", see: String.raw`[...memo.matchAll(/(\d+)도/g)]` },
  'intl-collator': { set: "const ko = new Intl.Collator('ko'), cities = ['전주', '강릉', '서울']", see: 'cities.toSorted(ko.compare)' },
  'intl-supported-values': { see: "Intl.supportedValuesOf('calendar').slice(0, 3)" },
  bigint: { see: ['2 ** 53 + 1', '2n ** 53n + 1n'] },
  'encode-uri-component': { see: "encodeURIComponent('비 & 눈')" },
  document: { html: '<h1>여행</h1>', see: 'document.body' },
  'node-type': { see: ['document.body.nodeType', 'document.body.nodeName', "document.createTextNode('비').nodeType"] },
  'text-content': { html: '<p id="msg">맑음</p>', set: "const msg = document.querySelector('#msg')", see: "msg.textContent = '비'" },
  'inner-text': { html: '<p id="msg">맑음 <span hidden>(밤에 비)</span></p>', set: "const msg = document.querySelector('#msg')", see: ['msg.textContent', 'msg.innerText'] },
  'inner-html': { html: '<ul><li>서울</li></ul>', set: "const list = document.querySelector('ul')", see: "list.innerHTML = '<li>부산</li><li>제주</li>'" },
  'outer-html': { html: '<ul><li>흐림</li></ul>', set: "const sky = document.querySelector('li')", see: "sky.outerHTML = '<li><b>비</b></li>'" },
  dataset: { html: '<p data-temp="18">제주</p>', set: "const city = document.querySelector('p')", see: 'city.dataset.temp' },
  'class-list': { html: '<li>우산</li>', set: "const item = document.querySelector('li')", see: "item.classList.add('must')" },
  style: { html: '<p>서울</p>', set: "const city = document.querySelector('p')", see: "city.style.color = 'blue'" },
  'get-computed-style': { html: '<p style="color: blue">서울</p>', set: "const city = document.querySelector('p')", see: 'getComputedStyle(city).color', bare: 1 },
  'element-hidden': { html: '<p>비가 와요</p>', set: "const info = document.querySelector('p')", see: 'info.hidden = true' },
  remove: { html: '<ul><li>우산</li><li id="hat">모자</li></ul>', set: "const hat = document.querySelector('#hat')", see: 'hat.remove()' },
  append: { html: '<ul><li>우산</li></ul>', set: "const pack = document.querySelector('ul'), map = document.createElement('li'); map.textContent = '지도'", see: 'pack.append(map)' },
  'before-after': { html: '<ul><li id="jeju">제주</li></ul>', set: "const jeju = document.querySelector('#jeju'), busan = document.createElement('li'); busan.textContent = '부산'", see: 'jeju.before(busan)' },
  'insert-before': { html: '<ul><li>제주</li></ul>', set: "const route = document.querySelector('ul'), jeju = route.children[0], busan = document.createElement('li'); busan.textContent = '부산'", see: 'route.insertBefore(busan, jeju)' },
  'scroll-top': { html: '<div style="height: 40px; overflow: auto"><p style="height: 200px">날씨</p></div>', set: "const log = document.querySelector('div')", see: 'log.scrollTop = 10', bare: 1 },
  'regex-groups': { set: String.raw`const m = '2026-12-24'.match(/(?<year>\d+)-(?<month>\d+)-(?<day>\d+)/)`, see: 'm.groups', bare: 1 },
  'clone-node': { html: '<p id="card">서울 18도</p>', set: "const card = document.querySelector('#card')", see: 'card.cloneNode(true)' },
  'template-clone': { html: '<template><li>우산</li></template>', set: "const tpl = document.querySelector('template')", see: 'tpl.content.cloneNode(true).children', bare: 1 },
  'parent-element': { html: '<ul id="list"><li id="now">부산</li></ul>', set: "const now = document.querySelector('#now')", see: 'now.parentElement' },
  sibling: { html: '<ul><li id="now">부산</li><li>제주</li></ul>', set: "const now = document.querySelector('#now')", see: 'now.nextElementSibling' },
  'get-bounding-client-rect': { html: '<p style="width: 200px">메모</p>', set: "const note = document.querySelector('p')", see: 'note.getBoundingClientRect().width', bare: 1 },
  'element-size': { html: '<p style="width: 200px; border: 5px solid">메모</p>', set: "const note = document.querySelector('p')", see: ['note.offsetWidth', 'note.clientWidth'] },
  'element-from-point': { html: '<p style="position: fixed; inset: 0; margin: 0">지도</p>', see: 'document.elementFromPoint(120, 40)' },
  'active-element': { html: '<input id="city">', set: "document.querySelector('#city').focus()", see: 'document.activeElement' },
  'array-find': { set: 'const temps = [12, 18, 21, 25]', see: 'temps.find((t) => t >= 20)' },
  'array-find-last': { set: 'const temps = [12, 21, 25, 18]', see: 'temps.findLast((t) => t >= 20)' },
  'array-find-last-index': { set: 'const temps = [12, 21, 25, 18]', see: 'temps.findLastIndex((t) => t >= 20)' },
  'array-flat': { set: "const trips = ['서울', ['부산', '제주']]", see: 'trips.flat()' },
  'array-flat-map': { set: "const trips = ['서울 부산', '제주']", see: "trips.flatMap((t) => t.split(' '))" },
  'json-stringify': { set: "const trip = { city: '제주', days: 3 }", see: 'JSON.stringify(trip)' },
  'json-parse': { set: `const text = '{"city":"제주","days":3}'`, see: 'JSON.parse(text)' },
  'url-can-parse': "URL.canParse('/trips/jeju', 'https://example.com')",
}

/** 항목 이름에서 찾을 낱말: 'arr.slice()' → slice · 'Math.round()' → round · 'keydown · keyup' → keydown, keyup */
const needles = (e) => [...new Set([...e.name.split(' · ').map((n) => n.match(/([A-Za-z_$][\w$]*)\s*(?:\([^)]*\))?[\s….]*$/)?.[1]), ...(e.tok ?? [])].filter(Boolean))]
const parse = (code) => ts.createSourceFile('a.js', code, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS)
const isFn = ts.isFunctionLike

/** 코드 맨 바깥에서 const · let 으로 만든 값의 이름 (함수는 빼요) */
const topVars = (sf) => new Set(sf.statements.filter(ts.isVariableStatement).flatMap((s) => s.declarationList.declarations.filter((d) => ts.isIdentifier(d.name) && !(d.initializer && isFn(d.initializer))).map((d) => d.name.text)))
/** 식 안에서 처음 나오는 그 이름 */
function firstVar(node, vars) {
  let hit
  const walk = (n) => {
    if (hit || (n !== node && isFn(n))) return
    const p = n.parent
    if (ts.isIdentifier(n) && vars.has(n.text) && !(ts.isPropertyAccessExpression(p) && p.name === n) && !(ts.isPropertyAssignment(p) && p.name === n)) { hit = n.text; return }
    ts.forEachChild(n, walk)
  }
  walk(node)
  return hit
}

/** 속성은 그다음에 하는 일까지 한 식이에요: item.classList.add('must') · title.textContent = '…' */
function climb(n) {
  let at = n
  while ((ts.isPropertyAccessExpression(at.parent) || ts.isCallExpression(at.parent)) && at.parent.expression === at) { at = at.parent; if (ts.isCallExpression(at)) break }
  return isAssigned(at) ? at.parent : at
}
/** ① 돌려서 값을 볼 식들: 그 낱말을 쓴 식이 먼저, 짧고 앞에 있는 것부터. 화면을 다루는 항목은 바꾸는 식이 읽는 식보다 먼저예요 */
function candidates(e, sf) {
  const found = [], words = needles(e)
  const add = (node, w) => {
    // [...days.keys()] 처럼 펼쳐 담은 것은 배열째로 (반복자만으로는 볼 것이 없어요)
    if (ts.isSpreadElement(node.parent) && ts.isArrayLiteralExpression(node.parent.parent) && node.parent.parent.elements.length === 1) node = node.parent.parent
    if (node.getWidth(sf) <= 64 && !node.getText(sf).includes('\n')) found.push({ node, w })
  }
  const walk = (n) => {
    if (isFn(n) || ts.isClassLike(n) || ts.isIfStatement(n) || ts.isIterationStatement(n, false) || ts.isTryStatement(n) || ts.isSwitchStatement(n)) return
    if (ts.isCallExpression(n) || ts.isNewExpression(n)) {
      const c = n.expression
      if (words.includes(ts.isPropertyAccessExpression(c) ? c.name.text : ts.isIdentifier(c) ? c.text : '')) add(n, 0)
    } else if (ts.isPropertyAccessExpression(n) && words.includes(n.name.text)) {
      const up = climb(n)
      if (e.html !== undefined && up !== n) add(up, ts.isPropertyAccessExpression(up) ? 0.5 : 0)
      if (!((ts.isCallExpression(n.parent) || ts.isNewExpression(n.parent)) && n.parent.expression === n) && !isAssigned(n)) add(n, e.html !== undefined ? 0.6 : 0)
    }
    if (e.html === undefined && ts.isCallExpression(n) && n.expression.getText(sf) === 'console.log') for (const a of n.arguments) if (!ts.isIdentifier(a) && !ts.isLiteralExpression(a)) add(a, 1)
    ts.forEachChild(n, walk)
  }
  walk(sf)
  return found.sort((a, b) => a.w - b.w || (a.node.getWidth(sf) > 34) - (b.node.getWidth(sf) > 34) || a.node.pos - b.node.pos).map((f) => f.node)
}
const isAssigned = (n) => ts.isBinaryExpression(n.parent) && n.parent.left === n && n.parent.operatorToken.kind === ts.SyntaxKind.EqualsToken
/** 손으로 고른 식: 글이 같은 첫 식 */
function byText(sf, text) {
  let hit
  const walk = (n) => { if (hit) return; if (ts.isExpression(n) && n.getText(sf) === text) { hit = n; return } ts.forEachChild(n, walk) }
  walk(sf)
  if (!hit) throw new Error(`고른 식이 예시에 없어요: ${text}`)
  return hit
}

/** ② 쓰는 모습 한 줄: 함수와 긴 값은 … 로 줄여요. setTimeout(…, 1000) */
function brief(n, sf) {
  const arg = (a) => {
    const t = a.getText(sf)
    return isFn(a) ? '…' : ts.isCallExpression(a) ? brief(a, sf) : t.length <= 24 && !t.includes('\n') ? t : ts.isArrayLiteralExpression(a) ? '[…]' : ts.isObjectLiteralExpression(a) ? '{ … }' : ts.isStringLiteral(a) ? `${t.slice(0, 14)}…'` : '…'
  }
  if (ts.isCallExpression(n) || ts.isNewExpression(n)) return `${ts.isNewExpression(n) ? 'new ' : ''}${brief(n.expression, sf)}(${(n.arguments ?? []).map(arg).join(', ')})`
  if (ts.isPropertyAccessExpression(n)) return `${brief(n.expression, sf)}.${n.name.text}`
  if (ts.isBinaryExpression(n)) return `${brief(n.left, sf)} = ${arg(n.right)}`
  return n.getText(sf)
}
/** 그림 아래에 '돌려주는 것'(ret)이 붙어요. 그 설명은 문법(sig)의 것이라, 문법에 적힌 것을 부르는 줄부터 찾아요. 없으면 이름에 먼저 적힌 낱말부터예요.
 *  getUserMedia() 의 그림이 cam.srcObject = stream 이면 안 되니까요 */
function usage(e, sf, only) {
  const words = only ? [only] : [...new Set([e.ret && e.sig?.match(/([A-Za-z_$][\w$]*)\s*\(/)?.[1], ...needles(e)].filter(Boolean))], found = []
  // 속성이 아니면 부르는 모습이 먼저예요 (쓸 수 있는지 묻는 typeof Math.sumPrecise 같은 것보다)
  const put = (w, n, call) => { const t = brief(n, sf); if (t.length <= 60 && !t.includes('\n')) found.push({ t, w: words.indexOf(w) + (call || e.kind === 'prop' ? 0 : t.includes('(') ? 0.3 : 0.6) }) }
  const walk = (n) => {
    if (ts.isCallExpression(n) || ts.isNewExpression(n)) {
      const c = n.expression, name = ts.isPropertyAccessExpression(c) ? c.name.text : ts.isIdentifier(c) ? c.text : ''
      const w = e.kind !== 'event' ? name : name === 'addEventListener' ? n.arguments[0]?.text : undefined
      if (words.includes(w)) put(w, n, true)
    } else if (e.kind !== 'event' && (ts.isPropertyAccessExpression(n) && words.includes(n.name.text) || ts.isIdentifier(n) && words.includes(n.text) && !ts.isPropertyAccessExpression(n.parent) === false && n.parent.expression === n)) {
      put(ts.isPropertyAccessExpression(n) && words.includes(n.name.text) ? n.name.text : n.text, climb(n))
    }
    ts.forEachChild(n, walk)
  }
  walk(sf)
  const first = Math.min(...found.map((f) => f.w)), ok = found.filter((f) => f.w === first).map((f) => f.t)
  return ok.find((t) => t.length <= 44) ?? ok.sort((a, b) => a.length - b.length)[0]
}

const b = await chromium.launch({ channel: 'chrome' })
const p = await b.newPage({ locale: 'ko-KR', timezoneId: 'Asia/Seoul' }) // 날짜 그림이 이 컴퓨터의 시간대를 따라가지 않게
await p.goto(BASE)
const entries = await p.evaluate(async () => { const data = await import('/src/data/index.ts'); await data.load('js'); return data.JS.map(({ id, file, name, code, kind, mut, tok, html, css, sig, ret, bad, says, act, w, manual, norun, module, async: a, hit, talk }) => ({ drawn: !!(hit || talk), id, file, name, code, kind, mut, tok, html, css, sig, ret, bad, says, act, w, module, stuck: manual || norun, blind: manual || norun || module || a || kind === 'event' })) })
await p.goto('about:blank')
await p.addScriptTag({ content: `
// 값을 칸에 적을 글로 바꿔요: 배열은 글의 배열, 객체는 이름과 글의 짝, 나머지는 글 하나. 칸에 적을 수 없는 것은 null
const plain = (v) => Object.getPrototypeOf(v) === Object.prototype || Object.getPrototypeOf(v) === null
const two = (n) => String(n).padStart(2, '0')
const day = (d) => isNaN(d) ? 'Invalid Date' : d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()) + (d.getHours() || d.getMinutes() ? ' ' + two(d.getHours()) + ':' + two(d.getMinutes()) : '')
const many = (v) => Array.isArray(v) || ArrayBuffer.isView(v) && v.length !== undefined || v instanceof NodeList || v instanceof HTMLCollection || v instanceof DOMTokenList
// 요소는 여는 태그와 글만: <li class="must">우산</li> · <ul>…</ul>
const tag = (n) => n.nodeType === 3 ? one(n.data.trim()) : n.nodeType !== 1 ? n.nodeName : n.cloneNode(false).outerHTML.replace(/><\\/([\\w-]+)>$/, (_, t) => '>' + (n.childElementCount ? '…' : n.textContent.trim()) + '</' + t + '>')
const kids = (el) => el.childElementCount ? [...el.children].map(tag) : [tag(el)]
const one = (v, d = 0) => v instanceof Node ? tag(v) : v === null ? 'null' : typeof v === 'string' ? "'" + v + "'" : typeof v === 'bigint' ? v + 'n' : Object.is(v, -0) ? '-0' : typeof v === 'function' ? 'ƒ' : typeof v === 'symbol' ? String(v)
  : typeof v !== 'object' ? String(v) : v instanceof Date ? day(v)
  : many(v) ? d > 1 ? '[…]' : '[' + [...v].map((x) => one(x, d + 1)).join(', ') + ']'
  : plain(v) ? d > 1 ? '{…}' : Object.keys(v).length ? '{ ' + Object.entries(v).map(([k, x]) => k + ': ' + one(x, d + 1)).join(', ') + ' }' : '{ }'
  : v.constructor?.name ?? 'Object'
const val = (v) => {
  if (many(v)) { const a = []; for (let i = 0; i < Math.min(v.length, 8); i++) a.push(i in v ? one(v[i]) : ''); if (v.length > 8) a.push('…'); return a }
  if (v instanceof Set) return [...v].map((x) => one(x))
  // 객체는 0 · 10 같은 정수 키를 앞으로 당겨 놓아요. Map 의 넣은 차례가 그대로 보이게, 그런 키에는 빈칸을 붙여 정수가 아니게 해요
  if (v instanceof Map) return Object.fromEntries([...v].map(([k, x]) => [one(k).replace(/^\\d+$/, '$& '), one(x)]))
  if (v === null || typeof v !== 'object') return typeof v === 'function' || typeof v === 'symbol' ? null : one(v)
  if (v instanceof Date) return day(v)
  if (v instanceof Node) return v === document || v instanceof DocumentFragment ? null : tag(v)
  if (v instanceof DOMStringMap) v = { ...v }
  if (/^\\[object Temporal/.test(Object.prototype.toString.call(v))) return String(v)
  return plain(v) && Object.keys(v).length ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, one(x)])) : null
}
const quiet = new Proxy({}, { get: () => () => {} }), sheet = document.head.appendChild(document.createElement('style'))
window.go = (code, html = '', css = '') => {
  for (const k of Object.getOwnPropertyNames(window)) if (!had.has(k)) delete window[k] // 앞 항목이 남긴 전역 값
  let hit, s = 1234567
  // 무작위도 늘 같은 차례로: 그림이 만들 때마다 달라지지 않아요
  Math.random = () => (s = (s * 16807) % 2147483647) / 2147483647
  document.body.innerHTML = html; sheet.textContent = css
  const see = (of, f) => {
    if (hit) return f()
    const x = of && of(), el = x instanceof Element && x, up = el && el.parentElement
    const was = el ? kids(el) : of ? val(x) : undefined, upWas = up && kids(up), r = f()
    hit = { was, out: val(r), after: of && val(of()), set: x instanceof Set || r instanceof Set }
    // 요소를 다루는 식은 그 요소의 안쪽이 바뀌었으면 안쪽을, 아니면 부모의 안쪽(지우기 · 앞에 넣기 · class 바꾸기)을 보여 줘요
    for (const [box, before] of [[el, was], [up, upWas]]) if (box && JSON.stringify(kids(box)) !== JSON.stringify(before)) { hit = { was: before, after: kids(box), self: true }; break }
    return r
  }
  try { new Function('console', '__see', code)(quiet, see) } catch (e) { if (!hit) return { err: String(e) } }
  return hit ?? { err: '닿지 않음' }
}
const had = new Set(Object.getOwnPropertyNames(window))` })

// 만들기와 오류 글은 사이트의 실행 창처럼 문서 한 장으로 돌려요. 시각(2026-12-24 10:00)과 무작위는 늘 같게 해서, 다시 만들어도 그림이 그대로예요
const ctx = await b.newContext({ locale: 'ko-KR', timezoneId: 'Asia/Seoul' })
await ctx.addInitScript(() => {
  let s = 1234567
  Math.random = () => (s = (s * 16807) % 2147483647) / 2147483647
  addEventListener('error', (e) => (window.__at ??= [e.message, e.lineno]))
  addEventListener('unhandledrejection', (e) => (window.__at ??= [String(e.reason), Number(/user\.js:(\d+)/.exec(e.reason?.stack)?.[1])]))
})
const open = async (e, code) => {
  const page = await ctx.newPage()
  await page.clock.setFixedTime(new Date('2026-12-24T10:00:00+09:00'))
  await page.setViewportSize({ width: e.w ?? 380, height: 600 })
  await page.route(BASE + 'snap/**', (r) => r.fulfill(r.request().url().endsWith('.js') ? { contentType: 'text/javascript; charset=utf-8', body: code } : { contentType: 'text/html; charset=utf-8', body: `<!doctype html><html lang="ko"><meta charset="utf-8"><base href="${BASE}ex/"><style>body { font: 15px/1.6 system-ui, sans-serif; margin: 12px; }\n${e.css ?? ''}</style><body>${e.html ?? ''}<script${e.module ? ' type="module"' : ''} src="${BASE}snap/user.js"></script>` }))
  await page.goto(BASE + 'snap/')
  await page.evaluate(() => localStorage.clear())
  await page.waitForTimeout(400)
  return page
}
const snap = async (e) => {
  const page = await open(e, e.code)
  if (e.act) { await page.evaluate(`(async () => { ${e.act} })()`); await page.waitForTimeout(400) }
  const wrong = await page.evaluate(() => window.__at)
  if (wrong) throw new Error(`${e.id}: 그림을 찍다가 오류가 났어요 — ${wrong[0]}`)
  const html = await page.evaluate(() => {
    const all = (q) => document.body.querySelectorAll(q)
    // 보이는 크기의 두 배가 넘는 캔버스는 줄여서 적어요 (사진 한 장이 80KB 였어요)
    const small = (x) => {
      const k = (x.clientWidth * 2) / x.width
      if (k >= 1) return x
      const c = Object.assign(document.createElement('canvas'), { width: x.width * k, height: x.height * k })
      c.getContext('2d').drawImage(x, 0, 0, c.width, c.height)
      return c
    }
    all('script').forEach((x) => x.remove())
    // 스크립트 없이도 같은 모습이게: 적은 값은 속성으로, 캔버스의 그림은 바탕 그림으로
    all('input').forEach((x) => (/checkbox|radio/.test(x.type) ? x.toggleAttribute('checked', x.checked) : x.type !== 'file' && x.setAttribute('value', x.value)))
    all('textarea').forEach((x) => (x.textContent = x.value))
    all('option').forEach((x) => x.toggleAttribute('selected', x.selected))
    all('canvas').forEach((x) => { const s = getComputedStyle(x), own = s.backgroundImage === 'none' ? '' : `${s.backgroundImage} ${s.backgroundPosition} / ${s.backgroundSize} ${s.backgroundRepeat}`; x.style.background = `url(${small(x).toDataURL('image/webp', 0.8)}) 0 0 / 100% 100%, ${own} ${s.backgroundColor}` })
    all('[popover]').forEach((x) => (x.matches(':popover-open') ? x.removeAttribute('popover') : x.remove()))
    // act 가 그림에서 뺀 것을 가리키던 속성은 떼요
    for (const k of ['aria-labelledby', 'aria-describedby', 'aria-controls', 'popovertarget', 'for']) all(`[${k}]`).forEach((x) => x.getAttribute(k).split(' ').every((id) => document.getElementById(id)) || x.removeAttribute(k))
    return document.body.innerHTML.trim().replace(/\n\s+/g, '\n')
  })
  await page.close()
  // 캔버스의 바탕 그림은 셈한 값이라 이 개발 서버의 주소가 붙어 있어요. 연습 파일의 이름만 남기면 카드가 제 주소를 붙여요 (lib/run.ts 의 siteFiles)
  return html.replace(new RegExp(`&quot;${BASE}ex/([\\w.-]+)&quot;`, 'g'), '$1').replaceAll(BASE + 'ex/', '')
}
/** 틀린 코드에서 오류가 난 줄. 여기서 돌릴 수 없는 것은 마지막 줄이에요 */
const wrongLine = async (e) => {
  const page = e.stuck ? undefined : await open(e, e.bad), at = await page?.evaluate(() => window.__at)
  await page?.close()
  const all = e.bad.split('\n'), clean = (l = '') => l.replace(/\s*\/\/.*$/, '').trim().replace(/;$/, '')
  return clean(all[at?.[1] - 1]) || all.map(clean).filter((l) => /\w/.test(l)).at(-1)
}
/** 왜 안 되지?: [안 되는 줄, 찍힌 것] · [고친 줄, 찍힌 것]. 사이트의 실행 창에서 돌려서 콘솔에 보이는 꼴 그대로, 둘이 처음 갈라지는 줄을 골라요 */
let site
const both = async (e) => {
  if (!site) { site = await ctx.newPage(); await site.clock.setFixedTime(new Date('2026-12-24T10:00:00+09:00')); await site.goto(BASE + 'terms') }
  const [lines, bad, good] = await site.evaluate(async ({ html = '', css = '', module, bad, code }) => {
    const [{ diff }, { runOnce }] = await Promise.all([import('/src/lib/diff.ts'), import('/src/lib/run.ts')])
    const logs = async (js) => (await runOnce({ html, css, js, ...(module && { module }) }, { timeout: 6000 })).lines.filter((l) => l.kind !== 'note').map((l) => (l.rows ? l.rows.map((r) => r.join(' ')).join(' / ') : l.text))
    return [diff(bad, code), await logs(bad), await logs(code)]
  }, e)
  const clean = (l = '') => l.replace(/\s+\/\/.*$/, '').trim().replace(/;$/, '')
  // 줄을 더하거나 빼기만 했으면, 없는 쪽에는 그 줄을 품은 줄을 적어요
  const line = (mark) => { const i = lines.findIndex(([m]) => m === mark); return clean(lines[i < 0 ? Math.max(0, lines.findIndex(([m]) => m !== ' ') - 1) : i][1]) }
  const at = [...Array(Math.max(bad.length, good.length)).keys()].find((i) => bad[i] !== good[i])
  if (at === undefined) throw new Error(`${e.id}: 안 되는 코드와 고친 코드가 찍는 것이 같아요 — ${bad.join(' / ')}`)
  // 한쪽이 먼저 끝났으면 거기까지 찍힌 것을 이어 적어요 (앞줄은 찍혔는데 ‘아무것도’ 라고 하지 않게)
  const said = (logs) => at === Math.min(bad.length, good.length) ? logs.slice(0, at + 1).join(' / ') || '아무것도 안 찍혀요' : logs[at]
  return [[line('-'), said(bad)], [line('+'), said(good)]]
}
/** 칸에 적을 값을 한 줄로 */
const flat = (v) => typeof v === 'string' ? v : Array.isArray(v) ? `[${v.join(', ')}]` : `{ ${Object.entries(v).map(([k, x]) => `${k}: ${x}`).join(', ')} }`

for (const id of Object.keys(PICK)) if (!entries.some((e) => e.id === id)) throw new Error(`손으로 고른 항목이 사전에 없어요: ${id}`)
const pics = {}, left = { 코드: [], 쓰는모습: [], 값: [], 여러줄: [], 화면: [], 오류: [] }
for (const e of entries) {
  if (only && !only.includes(e.id)) continue
  const own = PICK[e.id]?.see, src = own ? `${[PICK[e.id].set ?? '', own].flat().join(';\n')}` : e.code
  const sf = parse(src), vars = topVars(sf), pick = own ?? PICK[e.id]
  const run = async (node) => {
    const of = firstVar(node, vars), at = node.getStart(sf)
    const code = `${src.slice(0, at)}__see(${of ? `() => ${of}` : 'null'}, () => (${node.getText(sf)}))${src.slice(node.end)}`
    const go = () => p.evaluate((a) => window.go(...a), [code, own ? PICK[e.id].html : e.html, e.css])
    const r = await go()
    // 부를 때마다 달라지는 것(시각 · 무작위)은 그림으로 적어 두지 않아요
    await p.waitForTimeout(2)
    return JSON.stringify(await go()) === JSON.stringify(r) ? { ...r, text: node.getText(sf), of } : { err: '부를 때마다 달라요' }
  }
  const flow = (r, self) => {
    const to = self ? r.after : r.out
    // 처음 값은 칸에 들어갈 만할 때만. 식 자체가 그 값이면 같은 것을 두 번 적지 않아요
    const was = !PICK[e.id]?.bare && r.was !== undefined && r.was !== null && r.of !== r.text && JSON.stringify(r.was).length <= (r.self ? 220 : 130) ? r.was : undefined
    return { ...(was === undefined ? {} : { as: r.of, of: was }), do: r.text, to, ...(self ? { self: 1 } : {}), ...(r.set ? { set: 1 } : {}) }
  }
  // 정규식 모음과 응답 번호는 항목에 적은 것(hit · talk)으로 그려요
  if (pick === 0 || e.drawn) { left.코드.push(e.id); continue }
  // 만들기와 캔버스는 식보다 그린 모습이 그 항목이에요
  if ((e.kind === 'make' || e.id.startsWith('canvas-')) && e.html && !pick) { pics[e.id] = { snap: await snap(e) }; left.화면.push(e.id); continue }
  if (e.kind === 'why') { pics[e.id] = { rows: await both(e) }; left.여러줄.push(e.id); continue }
  if (e.kind === 'msg') { pics[e.id] = { do: await wrongLine(e), log: [['error', e.says[0]]] }; left.오류.push(e.id); continue }
  if (e.kind === 'vs' && !pick && !e.blind) {
    const rows = []
    for (const { expression: c } of sf.statements.filter((s) => ts.isExpressionStatement(s) && ts.isCallExpression(s.expression) && s.expression.expression.getText(sf) === 'console.log')) {
      const a = c.arguments.at(-1), t = a?.getText(sf) ?? ''
      if (!a || ts.isLiteralExpression(a) || ts.isTemplateExpression(a) || t.length > 36 || t.includes('\n')) continue
      const r = await run(a)
      if (!r.err && r.out !== null && r.out !== undefined && flat(r.out).length <= 36) rows.push([t, flat(r.out)])
    }
    // 한 줄에 들어가는 식이 둘 넘으면 그것만 셋까지, 아니면 앞의 둘
    const short = rows.filter(([a, v]) => a.length + v.length <= 28), use = short.length > 1 ? short.slice(0, 3) : rows.filter(([a]) => !/^\w+$/.test(a)).slice(0, 2)
    if (use.length > 1) { pics[e.id] = { rows: use }; left.여러줄.push(e.id); continue }
  }
  if (Array.isArray(pick)) {
    const rows = []
    for (const t of pick) { const r = await run(byText(sf, t)); if (r.err || r.out === null) throw new Error(`${e.id}: ${t} — ${r.err ?? '칸에 적을 수 없는 값'}`); rows.push([t, flat(r.out)]) }
    pics[e.id] = { rows }; left.여러줄.push(e.id); continue
  }
  if (pick && pick[0] !== '?') {
    const self = pick[0] === '!' && !pick.startsWith("!'"), r = await run(byText(sf, self ? pick.slice(1) : pick)), f = r.err ? null : flow(r, r.self || self)
    if (!f || f.to === null) throw new Error(`${e.id}: ${pick} — ${r.err ?? '칸에 적을 수 없는 값'}`)
    pics[e.id] = f; left.값.push(e.id); continue
  }
  if (!e.blind && !pick) for (const node of candidates(e, sf)) {
    const r = await run(node)
    if (r.err) continue
    const f = flow(r, r.self || e.mut && r.of)
    if (f.to === null || f.to === undefined || f.to === 'undefined' || f.to === f.do || typeof f.to === 'string' && f.to.length > 64 || Array.isArray(f.to) && !f.to.length) continue
    pics[e.id] = f; left.값.push(e.id); break
  }
  if (pics[e.id]) continue
  const use = usage(e, sf, pick && pick.slice(1))
  if (pick && !use) throw new Error(`${e.id}: ${pick} — 쓰는 모습을 못 찾았어요`)
  if (use) { pics[e.id] = { do: use }; left.쓰는모습.push(e.id) } else left.코드.push(e.id)
}
// 콘솔에 찍는 것이 일인 항목은, 항목 화면을 열어 우리 콘솔에 찍힌 첫 줄들을 옮겨요
for (const e of entries.filter((x) => /^console-/.test(x.id) && !/time|dir/.test(x.id) && (!only || only.includes(x.id)))) {
  await p.goto(`${BASE}js/w/${e.id}`); await p.waitForSelector('.cl', { timeout: 8000 }); await p.waitForTimeout(400)
  // 보여 줄 식은 그 낱말을 부르는 첫 식, 콘솔은 그것이 찍은 줄 (경고 · 오류는 그 색 줄의 첫 줄, 묶기 · 세기 · 표는 세 줄)
  const word = e.id.slice(8), sf = parse(e.code)
  let call; const walk = (x) => { if (!call && ts.isCallExpression(x) && x.expression.getText(sf) === `console.${word}`) call = x; else ts.forEachChild(x, walk) }; walk(sf)
  const log = await p.$$eval('.cl', (rows, [lv, n]) => rows.filter((r) => !lv || r.dataset.lv === lv).flatMap((r) => r.classList.contains('cl-table')
      ? [...r.querySelectorAll('tr')].map((tr) => ['log', [...tr.cells].map((c) => c.textContent).join('\t')])
      : [[r.dataset.lv ?? 'log', r.querySelector('.cl-text').textContent.split('\n')[0], ...(r.style.paddingLeft ? [1] : [])]]).slice(0, n), [{ warn: 'warn', error: 'error', assert: 'error' }[word], /group|table|count/.test(word) ? 3 : 1])
  pics[e.id] = { do: brief(call, sf), log }
}
await b.close()
for (const [file, list] of Map.groupBy(entries, (e) => e.file)) {
  if (only && !list.some((e) => only.includes(e.id))) continue
  const out = new URL(`${file}.json`, OUT), old = only && existsSync(out) ? JSON.parse(readFileSync(out, 'utf8')) : {}
  const rows = list.flatMap(({ id }) => { const from = only && !only.includes(id) ? old : pics; return Object.hasOwn(from, id) ? `${JSON.stringify(id)}: ${JSON.stringify(from[id])}` : [] })
  save(out, '{\n' + [`"": ${JSON.stringify(only ? old[''] ?? '' : sumOf(list))}`, ...rows].join(',\n') + '\n}\n')
}
if (only) for (const id of only) if (!entries.some((e) => e.id === id)) console.log(`사전에 아직 없어요: ${id} (npm run light 를 돌렸는지 봐요)`)
console.log(`JS ${only ? only.length : entries.length}개 · ${Object.entries(left).map(([k, ids]) => `${k} ${ids.length}`).join(' · ')}`)
if (process.argv.includes('--list')) for (const [k, ids] of Object.entries(left)) console.log(`── ${k}\n` + ids.map((id) => `${id}  ${JSON.stringify(pics[id]) ?? ''}`).join('\n'))

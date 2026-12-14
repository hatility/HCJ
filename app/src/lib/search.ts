// 찾기: 이름(코드), 우리말 이름, 찾는 말, 설명에서 찾아요. 그리고 편집기의 낱말로 항목을 찾아요.
import type { AnyEntry, CssEntry, HtmlEntry, JsEntry, Lang } from '../types'
import { ALL } from '../data'
import { CATS, LANGS } from '../data/plan'

export interface Hit { lang: Lang; entry: AnyEntry; score: number }
interface Row { lang: Lang; entry: AnyEntry; name: string; parts: string[]; id: string; ko: string; kw: string[]; kwAll: string; cat: string; text: string }

/** 견주기 좋게: 소문자로, 띄어쓰기와 기호를 빼요 ('border radius' 와 'border-radius' 가 같아져요) */
export const norm = (s: string) => s.toLowerCase().replace(/[\s<>()[\]{}.:#\-_'"`·~=*+,;!?/\\@|&%$^]/g, '')

// 같은 말. 배우는 사람은 사전의 낱말이 아니라 아는 말로 찾으니, 찾는 말과 사전의 글을 같은 말로 바꿔 놓고 견줘요
const SAME: [RegExp, string][] = [
  [/플렉스박스|플렉스|flexbox/g, 'flex'], [/그리드/g, 'grid'], [/중앙정렬|정가운데|센터정렬/g, '가운데정렬'], [/글씨체|폰트/g, '글꼴'], [/글씨|텍스트/g, '글자'],
  [/동영상|비디오/g, '영상'], [/이미지|사진/g, '그림'], [/그래디언트|그라디언트/g, '그라데이션'], [/버튼/g, '단추'], [/박스/g, '상자'], [/리스트/g, '목록'],
  [/메소드/g, '메서드'], [/인풋/g, 'input'], [/와일/g, 'while'], [/이프/g, 'if'], [/스위치문/g, 'switch문'], [/삭제|제거|없애/g, '지우'], [/호버/g, 'hover'], [/사이즈/g, '크기'], [/에러|예외/g, '오류'],
  [/\d+초/g, '몇초'], [/(?<=.)하기/g, ''],
]
const same = (s: string) => SAME.reduce((t, [from, to]) => t.replace(from, to), norm(s))
/** 종류를 알려 주는 말: 'img 태그' 는 HTML 요소를, 'click 이벤트' 는 이벤트를, 'css 정렬' 은 CSS 를 앞에 둬요. 이 말 자체는 안 맞아도 돼요 */
const KIND = /^(태그|요소|속성|문|문법|함수|메서드|선택자|이벤트|효과|방법|설정|사용법|html|css|js|자바스크립트|javascript)$/
/** 하는 일을 알려 주는 말: '링크 넣기' 의 넣기. 맞으면 앞으로, 안 맞아도 찾아 줘요 */
const VERB = /^(넣기|추가|만들기|걸기|주기|바꾸기|변경|구|가져오기|세기|쓰기|실행)$/
/** 붙여 쓴 꼬리: 'for문' → for, 'map함수' → map, '클릭하면' → 클릭, '서버에서' → 서버 */
const TAIL = /(태그|요소|속성|문법|문|함수|메서드|이벤트|효과|추가|넣기|만들기|바꾸기|시키기|기|하면|마다|에서|으로|로|을|를|이|가|은|는)$/
const bare = (w: string) => { const t = w.replace(TAIL, ''); return t !== w && (/^[a-z0-9]+$/.test(t) || t.length > 1) ? t : '' }

const piece = (name: string) => name.split(' · ').map((x) => x.trim()).filter(Boolean)
/** JS 항목을 부르는 낱말: 'JSON.parse()' 는 parse, '.then() · .catch()' 는 then 과 catch */
const jsNames = (e: JsEntry) => e.tok ?? piece(e.name).map((p) => p.replace(/\(.*\)$/, '').match(/[A-Za-z_$][\w$]*$/)?.[0] ?? '')

let rows: Row[] | null = null
function index(): Row[] {
  if (rows) return rows
  rows = []
  for (const lang of LANGS) for (const entry of ALL[lang]) rows.push({
    lang, entry, name: same(entry.name), parts: [...piece(entry.name), ...(lang === 'js' ? jsNames(entry as JsEntry) : [])].map(same).filter(Boolean), id: norm(entry.id.replace(/^(attr|input|sel|unit|fn|val|at|mq|idea|op)-/, '')), ko: same(entry.ko),
    kw: (entry.kw ?? '').split(/\s+/).map(same).filter(Boolean), kwAll: same(entry.kw ?? ''), cat: same(CATS[lang][entry.cat].ko), text: same(entry.easy + ' ' + (entry.pro ?? '')),
  })
  return rows
}

/** 찾는 말(kw)은 중요한 것부터 적어요. 뒤로 갈수록 조금씩 깎아요 */
const late = (i: number) => Math.min(6, i * 1.5)
function scoreOf(r: Row, q: string): number {
  let s = 0
  if (r.name === q || r.id === q) s = 100
  else if (r.parts.includes(q)) s = 95 // 'parse' → JSON.parse(), 'max' → min() · max()
  else if (r.name.startsWith(q) || r.id.startsWith(q)) s = 82
  else if (r.ko === q) s = 90
  else if (r.kw.includes(q)) s = 76 - late(r.kw.indexOf(q))
  else if (r.ko.startsWith(q)) s = 72
  else if (r.name.includes(q) || r.id.includes(q)) s = 62
  else if (r.ko.includes(q)) s = 58
  else if (r.kw.some((k) => k.startsWith(q))) s = 50
  else if (r.kw.some((k) => k.includes(q))) s = 40
  else if (q.length >= 2 && r.cat.includes(q)) s = 39 // '배열 정렬' 의 배열은 묶음 이름이기도 해요
  else if (q.length >= 3 && r.kwAll.includes(q)) s = q.length > 3 ? 72 - late(r.kwAll.indexOf(q) / 3) : 38 // '구조분해할당' 처럼 붙여 쓴 말, '링크 걸기' 처럼 찾는 말에 적어 둔 묶음
  else if (q.length >= 2 && r.text.includes(q)) s = 20
  if (!s) return 0
  // 처음 만나는 것(수준 1)을 한 단계 앞에, 같은 점수면 짧은 이름을 앞에.
  // 이 점수들은 search.test.ts 의 흔한 말 379개에서 원하는 항목이 첫째로 가장 많이 나오는 값이에요
  return s + 8 * (3 - r.entry.lv) + 1 - Math.min(3, r.name.length / 12)
}

/** ?. · === · > 처럼 기호만 적었을 때: 기호를 빼지 않고 이름과 찾는 말에 적힌 그대로 견줘요 */
function symbolScore(e: AnyEntry, q: string): number {
  const whole = e.name.replace(/\s/g, ''), words = `${e.name} ${e.kw ?? ''}`.split(/[\s·]+/)
  const s = whole === q || words.includes(q) ? 100 : whole.startsWith(q) ? 80 : words.some((w) => w.startsWith(q)) ? 60 : 0
  return s && s + (4 - e.lv) - Math.min(3, whole.length / 12)
}

/** 낱말 하나의 점수. 꼬리를 떼고도 견줘 봐요 */
const wordScore = (r: Row, w: string) => { const s = scoreOf(r, w), b = bare(w); return b ? Math.max(s, scoreOf(r, b) - 4) : s }

export function search(query: string, opts: { lang?: Lang; limit?: number } = {}): Hit[] {
  const q = same(query), sign = q ? '' : query.replace(/\s/g, '')
  if (!q && !sign) return []
  // ‘미디어 쿼리’ 처럼 띄어 쓴 말은 붙여서도 맞춰 보고, 낱말마다도 맞춰 봐요 (종류 · 하는 일을 뺀 모든 낱말이 어딘가에 맞아야 해요)
  const words = query.trim().split(/[\s:]+/).map(same).filter(Boolean), many = words.length > 1
  const must = words.filter((w) => !KIND.test(w) && !VERB.test(w)), need = must.length ? must : words, rest = must.length ? words.filter((w) => !must.includes(w)) : []
  const of = words.find((w) => /^(html|css|js|자바스크립트|javascript)$/.test(w)), want = of && (/^(html|css)$/.test(of) ? of : 'js'), last = words.at(-1)
  const out: Hit[] = [], part: Hit[] = []
  for (const r of index()) {
    if (opts.lang && r.lang !== opts.lang) continue
    let score = sign ? symbolScore(r.entry, sign) : many ? scoreOf(r, q) : wordScore(r, q), half = 0
    if (many) {
      const each = need.map((w) => wordScore(r, w)), top = Math.max(...each)
      let s = 0
      if (each.every(Boolean)) s = each.reduce((a, b) => a + b) / each.length - 5
      else if (top >= 58) s = half = top - 45
      if (s) {
        for (const w of rest) { const hit = wordScore(r, w) >= 38; s += VERB.test(w) ? (hit ? 8 : -8) : hit ? 10 : 0 }
        if (want && r.lang === want) s += 15
        if (last === '태그' && (r.entry as HtmlEntry).kind === 'el' || last === '이벤트' && (r.entry as JsEntry).kind === 'event') s += 25
        if (half) half = s
        else score = Math.max(score, s, 1)
      }
    }
    if (score) out.push({ lang: r.lang, entry: r.entry, score })
    else if (half > 0) part.push({ lang: r.lang, entry: r.entry, score: half })
  }
  // 낱말이 다 맞는 것이 모자라면 하나라도 세게 맞는 것을 이어 붙여요
  if (out.length < 5) out.push(...part)
  out.sort((a, b) => b.score - a.score)
  return opts.limit ? out.slice(0, opts.limit) : out
}

// ─── 편집기의 낱말 → 항목 ───
let toks: Record<Lang, Map<string, AnyEntry[]>> | null = null
function tokenIndex() {
  if (toks) return toks
  const maps: Record<Lang, Map<string, AnyEntry[]>> = { html: new Map(), css: new Map(), js: new Map() }
  const add = (lang: Lang, key: string, e: AnyEntry) => { if (!key) return; const k = lang === 'js' ? key : key.toLowerCase(); const list = maps[lang].get(k); if (list) { if (!list.includes(e)) list.push(e) } else maps[lang].set(k, [e]) }
  for (const e of ALL.html as HtmlEntry[]) {
    if (e.kind === 'el') { add('html', e.id, e); if (e.id === 'h1') for (const h of ['h2', 'h3', 'h4', 'h5', 'h6']) add('html', h, e) }
    else if (e.kind === 'attr') for (const p of piece(e.name)) add('html', '@' + p.replace(/[*…]/g, ''), e)
    else if (e.kind === 'input') add('html', 'type=' + e.id.replace('input-', ''), e)
  }
  for (const e of ALL.css as CssEntry[]) for (const p of piece(e.name)) add('css', p.replace(/\(\)$/, ''), e)
  for (const e of ALL.js as JsEntry[]) for (const n of jsNames(e)) add('js', n, e)
  return (toks = maps)
}
/** 이벤트 이름으로 이벤트 항목을 찾아요: 'click', 'mousemove'. play 처럼 메서드와 이름이 같은 것도 이벤트 쪽만 줘요 */
export function eventEntries(name: string): AnyEntry[] {
  // 이름이 똑같은 것, 이름의 한 조각인 것, 찾는 낱말에 든 것 차례로
  const rank = (e: JsEntry) => (e.name === name ? 0 : piece(e.name).includes(name) ? 1 : e.tok?.includes(name) ? 2 : 9)
  return (ALL.js as JsEntry[]).filter((e) => e.kind === 'event' && rank(e) < 9).sort((a, b) => rank(a) - rank(b))
}
/**
 * 편집기에서 커서가 놓인 낱말로 항목을 찾아요.
 * HTML 은 태그 이름 그대로('button'), 속성은 '@class', 입력 종류는 'type=date' 로 물어요.
 * CSS 는 속성 이름('gap'), ':hover', '@media', 'clamp', 'rem' 으로 물어요. JS 는 낱말 그대로('map', 'const').
 */
export function lookup(lang: Lang, token: string): AnyEntry[] {
  const m = tokenIndex()[lang]
  const key = lang === 'js' ? token : token.toLowerCase()
  const hit = m.get(key)
  if (hit) return hit
  if (lang === 'html' && key.startsWith('@')) {
    if (key.startsWith('@data-')) return m.get('@data-') ?? []
    if (key.startsWith('@aria-')) return m.get('@aria-') ?? []
    if (/^@on[a-z]+$/.test(key)) return m.get('@on') ?? []
  }
  return []
}

// 찾기: 이름(코드), 우리말 이름, 찾는 말, 설명에서 찾아요. 그리고 편집기의 낱말로 항목을 찾아요.
import type { AnyEntry, CssEntry, HtmlEntry, JsEntry, Lang } from '../types'
import { ALL, JS, dataVersion, hasFailed, isReady, load } from '../data'
import { CATS, LANGS } from '../data/plan'
import { toKeys } from './keys'

export interface Hit { lang: Lang; entry: AnyEntry; score: number; /** 잘못 친 말이라서 대신 찾은 말 ('체크박수' → '체크박스') */ near?: string }
interface Row { lang: Lang; entry: AnyEntry; /** 적힌 그대로의 이름 ('@media') */ raw: string[]; /** 뒤로 물릴 점수 (BACK) */ back: number; name: string; parts: string[]; id: string; ko: string; /** 이름을 띄어쓰기에서 끊은 낱말들 */ heads: string[]; kw: string[]; kwAll: string; cat: string; text: string }

/** 견주기 좋게: 소문자로, 띄어쓰기와 기호를 빼요 ('border radius' 와 'border-radius' 가 같아져요) */
export const norm = (s: string) => s.toLowerCase().replace(/[\s<>()[\]{}.:#\-_'"`·~=*+,;!?/\\@|&%$^]/g, '')

// 같은 말. 배우는 사람은 사전의 낱말이 아니라 아는 말로 찾으니, 찾는 말과 사전의 글을 같은 말로 바꿔 놓고 견줘요
const SAME: [RegExp, string][] = [
  [/플렉스박스|플렉스|flexbox/g, 'flex'], [/그리드/g, 'grid'], [/중앙정렬|정가운데|센터정렬/g, '가운데정렬'], [/글씨체|폰트/g, '글꼴'], [/글씨|텍스트/g, '글자'],
  [/동영상|비디오/g, '영상'], [/이미지|사진/g, '그림'], [/그래디언트|그라디언트/g, '그라데이션'], [/버튼/g, '단추'], [/박스/g, '상자'], [/리스트/g, '목록'],
  [/핸드폰/g, '휴대폰'], [/메소드/g, '메서드'], [/인풋/g, 'input'], [/와일/g, 'while'], [/이프/g, 'if'], [/스위치문/g, 'switch문'], [/삭제|제거|없애/g, '지우'], [/호버/g, 'hover'], [/사이즈/g, '크기'], [/에러|예외/g, '오류'],
  [/받아오기|불러오기|받기/g, '가져오기'], [/포커스/g, '초점'], [/스크린리더|화면읽기프로그램/g, '화면낭독기'], [/템플릿문자열/g, '템플릿리터럴'],
  [/\d+초/g, '몇초'], [/\d+번째/g, 'n번째'], [/(?<=.)하기/g, ''],
]
/** 바꿀 말이 하나라도 든 글만 바꿔요. 색인을 만들 때 글이 이만 개가 넘어서 시간이 크게 달라져요 */
const ANY = new RegExp(SAME.map(([from]) => from.source).join('|'))
/** 안 되는 일을 묻는 말은 끝이 제각각이에요: '안 나와요' · '안보임' → 안나옴, '안 먹혀요' · '적용이 안 돼' → 안됨, '이상해요' → 이상. '안 보이게'(일부러 막기) 와 '안 보이는 글자' 는 다른 말이라 그대로 둬요 (‘동안 되풀이’ 의 안도요) */
const FAIL = [['나[오와온옴]|보[이여임]|뜨|떠|뜸|뜬', '안나옴'], ['되|돼|된|됨|됩|먹|바뀌|바뀜|바껴|적용|잡|맞|풀|눌|열|닫|지워|움직', '안됨']]
  .map(([w, to]): [RegExp, string] => [new RegExp(`(?<!동)안\\s*(${w})(?![가-힣]*(?:게|는(?!데)))[가-힣]*`, 'g'), to]).concat([[/이상[해하한함][가-힣]*/g, '이상']])
const failed = (s: string) => (/안|이상/.test(s) ? FAIL.reduce((t, [from, to]) => t.replace(from, to), s) : s)
const same = (s: string) => { const n = norm(failed(s)); return ANY.test(n) ? SAME.reduce((t, [from, to]) => t.replace(from, to), n) : n }
/** 종류를 알려 주는 말: 'img 태그' 는 HTML 요소를, 'click 이벤트' 는 이벤트를, 'css 정렬' 은 CSS 를 앞에 둬요. 이 말과 띄어 쓴 조사('== 과 === 차이')는 안 맞아도 돼요 */
const KIND = /^(태그|요소|속성|문|문법|함수|메서드|선택자|연산자|기호|이벤트|효과|방법|설정|사용법|뜻|의미|차이|vs|예시|예제|몇|때|왜|안|how|to|the|with|은|는|이|가|을|를|의|에|로|과|와|이랑|랑|html|css|js|자바스크립트|javascript)$/
/** 하는 일을 알려 주는 말: '링크 넣기' 의 넣기. 맞으면 앞으로, 안 맞아도 찾아 줘요 */
const VERB = /^(넣기|추가|만들기|걸기|주기|바꾸기|변경|구|가져오기|세기|쓰기|찾기|실행|조절|넓히기|좁히기|늘리기|줄이기|키우기)$/
/** 붙여 쓴 꼬리: 'for문' → for, 'map함수' → map, '클릭하면' → 클릭, '서버에서' → 서버 */
const JOSA = /(했는데|했더니|하는데|했을|했|할|하려|하면|하는|되면|되는|된|이란|란|마다|에서|에|으로|로|을|를|이|가|은|는)$/, TAIL = new RegExp('(태그|요소|속성|문법|문|함수|메서드|이벤트|효과|추가|넣기|만들기|바꾸기|시키기|기)$|' + JOSA.source)
const bare = (w: string) => { const t = w.replace(TAIL, ''); return t !== w && (/^[a-z0-9]+$/.test(t) || t.length > 1) ? t : '' }

/** 항목의 주소 이름에서 갈래를 뺀 것: 'idea-url-path' → 'url-path'. math-round 처럼 이름에 갈래가 든 JS 항목은 그대로 둬요 */
const head = (more: string) => new RegExp(`^(attr|input|sel|unit|fn|val|at|mq|idea|op|vs|make|${more})-`)
const HEAD: Record<Lang, RegExp> = { html: head('svg|math|aria|role|char|auto|old|why'), css: head('pick|why'), js: head('msg|why|http') }
const bareId = (lang: Lang, e: AnyEntry) => e.id.replace(HEAD[lang], '')
/** 바탕이 되는 항목을 앞에, 그것으로 만든 것 · 견준 것 · 그 값 하나는 뒤에 둬요: '표' 는 <table> 이 먼저고 시간표 만들기는 그다음이에요 */
const BACK: Record<Lang, Record<string, number>> = { html: { vs: 14, make: 14, why: 14, auto: 12, old: 10, svg: 6, math: 6, role: 6, aria: 6, char: 3 }, css: { vs: 14, make: 14, why: 14, pick: 8 }, js: { vs: 14, make: 14, why: 14, msg: 14, find: 14 } }
const piece = (name: string) => name.split(' · ').map((x) => x.trim()).filter(Boolean)
/** JS 항목을 부르는 낱말: 'JSON.parse()' 는 parse, '.then() · .catch()' 는 then 과 catch. '400 Bad Request' 의 Request 는 코드에 적는 이름이 아니에요 */
const jsNames = (e: JsEntry) => /^(vs|make|msg|why)$/.test(e.kind) || /^(http|header)-/.test(e.id) ? [] : e.tok ?? piece(e.name).map((p) => p.replace(/\(.*\)$/, '').match(/[A-Za-z_$][\w$]*$/)?.[0] ?? '')

let rows: Row[] | null = null, made = -1
function index(): Row[] {
  // 본문이 새로 오면 색인을 다시 만들어요. 자세한 설명(pro)에 든 말로도 찾게요
  if (rows && made === dataVersion()) return rows
  made = dataVersion()
  // 못 받았으면 여기서는 다시 받지 않아요. 못 받은 것도 '새 소식'이라 색인을 또 만들러 와서 끝없이 받거든요. 찾기 창을 열 때나 본문이 다 올 때 채워져요
  if (!isReady(['words']) && !hasFailed(['words'])) void load('words').catch(() => { /* 그동안은 이름으로 찾아요 */ })
  rows = []
  for (const lang of LANGS) for (const entry of ALL[lang]) rows.push({
    lang, entry, back: BACK[lang][/^(\w+)-/.exec(entry.id)?.[1] ?? ''] ?? (entry.kind === 'val' ? 4 : 0), raw: piece(entry.name.toLowerCase()), name: same(entry.name), parts: [...piece(entry.name), ...(lang === 'js' ? jsNames(entry as JsEntry) : []), ...(entry.kind === 'val' ? piece(entry.name.replace(/^[\w-]+: /, '')) : [])].map(same).filter(Boolean), id: norm(bareId(lang, entry)), ko: same(entry.ko), heads: `${entry.name} ${entry.ko}`.split(' ').map(same),
    kw: `${failed(entry.kw ?? '')}${entry.kind === 'why' ? ' 안됨 이상 문제' : ''}`.split(/\s+/).map(same).filter(Boolean), kwAll: same(entry.kw ?? ''), cat: same(CATS[lang][entry.cat].ko), text: same(`${entry.easy ?? ''} ${entry.pro ?? ''}`),
  })
  return rows
}

/** 찾는 말(kw)은 중요한 것부터 적어요. 뒤로 갈수록 조금씩 깎아요 */
const late = (i: number) => Math.min(6, i * 1.5)
function scoreOf(r: Row, q: string): number {
  let s = 0
  if (r.name === q || r.id === q) s = 100
  else if (r.parts.includes(q)) s = r.kw[0] === q ? 96 : 95 // 'parse' → JSON.parse(), 'max' → min() · max()
  else if (r.name.startsWith(q) || r.id.startsWith(q)) s = 82
  else if (r.ko === q) s = 90
  else if (r.kw.includes(q)) s = 76 - late(r.kw.indexOf(q))
  else if (r.ko.startsWith(q)) s = 72
  else if (q.length < 2 && HAN.test(q)) s = r.heads.some((w) => w.startsWith(q)) ? 58 : r.kw.some((k) => k.startsWith(q)) ? 50 : 0 // '원' 은 '회원' 의 토막이 아니에요
  else if (q.length < 3 && /^[a-z]+$/.test(q) ? [...r.heads, ...r.parts].some((w) => w.startsWith(q)) : r.name.includes(q) || r.id.includes(q)) s = 62 // 'og' 는 'dialog' 의 토막이 아니에요
  else if (r.ko.includes(q)) s = 58
  else if (r.kw.some((k) => k.startsWith(q))) s = 50
  else if (r.kw.some((k) => k.includes(q))) s = 40
  else if (q.length >= 2 && r.cat.includes(q)) s = 39 // '배열 정렬' 의 배열은 묶음 이름이기도 해요
  else if (q.length >= 3 && r.kwAll.includes(q) && r.kw.some((_, i) => r.kw.slice(i).join('').startsWith(q))) s = q.length > 3 ? 72 - late(r.kwAll.indexOf(q) / 3) : 38 // '구조분해할당' 처럼 붙여 쓴 말, '링크 걸기' 처럼 찾는 말에 적어 둔 묶음
  else if (q.length >= 2 && r.text.includes(q)) s = 20
  if (!s) return 0
  // 처음 만나는 것(수준 1)을 한 단계 앞에, 같은 점수면 짧은 이름을 앞에.
  // 이 점수들은 search.test.ts 의 흔한 말 388개에서 원하는 항목이 첫째로 가장 많이 나오는 값이에요
  return s + 8 * (3 - r.entry.lv) + 1 - Math.min(3, r.name.length / 12)
}

/** ?. · === · > 처럼 기호만 적었을 때: 기호를 빼지 않고 이름과 찾는 말에 적힌 그대로 견줘요 */
function symbolScore(e: AnyEntry, q: string): number {
  const whole = e.name.replace(/\s/g, ''), words = `${e.name} ${e.kw ?? ''}`.split(/[\s·]+/)
  const s = whole === q ? 104 : words.includes(q) ? 100 : whole.startsWith(q) ? 80 : words.some((w) => w.startsWith(q)) ? 60 : 0
  // 찾는 말에 그 기호를 따로 적어 둔 것이 앞이에요: ~ 는 '<h1> ~ <h6>' 이 아니라 A ~ B 선택자
  return s && s + (4 - e.lv) - Math.min(3, whole.length / 12) + (e.kw?.split(' ').includes(q) ? 3 : 0)
}

/** 낱말 하나의 점수. 꼬리를 떼고도 견줘 봐요. 사전에 그대로 있는 말이면, 조사가 아닌 꼬리를 뗀 쪽은 한참 뒤로 가요: '반복문' 은 정규식의 '반복' 보다 for 예요 */
const wordScore = (r: Row, w: string) => { const s = scoreOf(r, w), b = bare(w); return b ? Math.max(s, scoreOf(r, b) - (words().map.get(w)?.pair === false && !JOSA.test(w) ? 30 : 4)) : s }

// ─── 잘못 친 말 ───
const KEYS = 'qwertyuiop asdfghjkl zxcvbnm', HAN = /[ㄱ-ㅣ가-힣]/
/** 자판에서 바로 옆에 있는 키인지 (쌍자음처럼 Shift 만 다른 것도) */
const beside = (a: string, b: string) => { const x = KEYS.indexOf(a.toLowerCase()), y = KEYS.indexOf(b.toLowerCase()); return x >= 0 && y >= 0 && Math.abs(x - y) < 2 }
/** 견줄 때 쓰는 세 줄. 낱말 수만큼 새로 만들면 느려서 돌려 써요 (guess 가 60 글쇠까지만 물어요) */
let [two, one, now] = [0, 0, 0].map(() => new Float64Array(99))
/**
 * 두 말이 얼마나 다른지: 글자 넣기 · 빼기 · 바꾸기를 1 로, 흔한 실수인 옆 키 누르기 · 두 글자 자리 바꾸기 · 맨 앞 글자 빠뜨리기('ackground')는 0.8 로 세요.
 * a 가 b 의 앞머리면(적는 중) 앞머리와 견준 값에 0.5 를 더해요. max(2 까지)를 넘으면 더 세지 않고 99 예요
 */
export function apart(a: string, b: string, max: number): number {
  const band = Math.ceil(max), len = Math.min(b.length, a.length + band)
  if (a.length - b.length > band) return 99
  for (let j = 0; j <= len + 1; j++) one[j] = j && j - 0.2
  let last = 0, d = 99
  for (let i = 1; i <= a.length; i++) {
    // 대각선에서 band 보다 멀어진 칸은 어차피 max 를 넘어서 99 로 둬요
    const from = Math.max(1, i - band), to = Math.min(len, i + band), x = a[i - 1]
    let low = now[from - 1] = from === 1 ? i : 99
    now[to + 1] = 99
    for (let j = from; j <= to; j++) {
      const y = b[j - 1]
      let c = Math.min(one[j] + 1, now[j - 1] + 1, one[j - 1] + (x === y ? 0 : beside(x, y) ? 0.8 : 1))
      if (i > 1 && j > 1 && x === b[j - 2] && a[i - 2] === y) c = Math.min(c, two[j - 2] + 0.8)
      now[j] = c
      if (c < low) low = c
    }
    if (Math.min(low, last + 0.8) > max) return 99 // 자리 바꾸기는 두 줄 앞의 값을 봐요
    if (i === a.length) d = Math.min(to === b.length ? now[to] : 99, low + 0.5)
    last = low;
    [two, one, now] = [one, now, two]
  }
  return d > max + 0.5 ? 99 : d
}

/** 사전에 나오는 낱말. w 는 견줄 꼴, keys 는 칠 때 누르는 키(처음 견줄 때 채워요), rank 는 흔한 차례, show 는 적힌 그대로, pair 는 찾는 말 둘을 붙인 것('줄 간격' → 줄간격) */
interface Word { w: string; keys: string; rank: number; show: string; pair: boolean }
let vocab: { map: Map<string, Word>; list: Word[]; sorted: string[]; full: boolean } | null = null
function words() {
  // 찾는 말(kw)이 오기 전에 만든 것이면, 온 다음에 다시 만들어요
  const full = isReady(['words'])
  if (vocab && vocab.full === full) return vocab
  const map = new Map<string, Word>()
  const add = (show: string, rank: number, pair = false) => { const w = norm(show), was = map.get(w); if (w && (!was || (was.pair === pair ? rank < was.rank : was.pair))) map.set(w, { w, keys: '', rank, show, pair }) }
  for (const l of LANGS) for (const e of ALL[l]) {
    const kw = (e.kw ?? '').split(/\s+/)
    // 이름은 통째로도, 낱말로도: 'border-radius' → borderradius · border · radius, 'getElementById' → get · element · by · id. 오류 글은 문장이라 낱말로 나누지 않아요
    const id = bareId(l, e)
    for (const s of [e.name, ...(e.kind === 'msg' || e.kind === 'why' ? [] : [...piece(e.name), ...(l === 'js' ? jsNames(e as JsEntry) : []), ...(e.name.match(/[A-Z]?[a-z]+|[가-힣]+/g) ?? []), id, ...id.split('-')]), e.ko, ...e.ko.split(' ')]) add(s, e.lv)
    kw.forEach((w, i) => { add(w, e.lv + 0.5 + i / 50); if (i) add(`${kw[i - 1]} ${w}`, e.lv + 0.8 + i / 50, true) })
  }
  // 같은 말 · 종류 · 하는 일을 알려 주는 말도 잘못 칠 수 있어요
  for (const r of [...SAME.map((x) => x[0]), KIND, VERB]) for (const w of r.source.match(/[가-힣a-z]+/g) ?? []) add(w, 1)
  const list = [...map.values()]
  return (vocab = { map, list, full, sorted: list.filter((x) => !x.pair).map((x) => x.w).sort() })
}
/** 견줄 꼴들: 그대로, 같은 말로 바꾼 것, 꼬리를 뗀 것 */
const forms = (w: string) => [norm(w), same(w)].flatMap((x) => [x, bare(x)]).filter(Boolean)
/** 사전에 있는 낱말인지 */
const has = (w: string) => forms(w).some((x) => words().map.has(x))
/** 사전에 있거나, 사전의 어떤 낱말이 이 말로 시작하는지(적는 중). 'scalable' 의 토막에 맞은 'lable' 은 아는 말이 아니에요 */
const known = (w: string) => has(w) || forms(w).some((x) => {
  const { sorted } = words()
  let a = 0, b = sorted.length
  while (a < b) { const m = (a + b) >> 1; if (sorted[m] < x) a = m + 1; else b = m }
  return !!sorted[a]?.startsWith(x)
})

/**
 * 잘못 친 낱말 → 사전에서 가장 가까운 낱말들. 우리말은 글자가 아니라 누른 키로 세요: '페딩' 과 '패딩' 은 키 하나 차이예요.
 * 한영 키를 안 바꾸고 친 말('ㅎ메', 'qjxms')은 누른 키가 똑같아서 같은 길로 찾아져요
 */
function guess(w: string): { to: string; d: number; typo: boolean }[] {
  // 세 키짜리는 옆 키 · 자리 바꾸기 · 하나 빠뜨리기만, 일곱 키부터는 두 번까지 봐줘요. 더 짧거나 한 글자면 누른 키가 똑같아야 해요
  const k = toKeys(w), max = k.length < 4 ? 0.8 : k.length < 7 ? 1 : 2, ko = HAN.test(w), all: { to: string; d: number; rank: number; typo: boolean }[] = []
  if (k.length > 1 && k.length <= 60) for (const x of words().list) {
    const { w: t, rank, show: to, pair } = x, keys = (x.keys ||= toKeys(t))
    let d = keys === k ? 0 : w.length < 2 || k.length < 3 || t.length < 2 || (pair && keys.length - k.length > max) ? 99 : apart(k, keys, max)
    if (k.length === 3 && keys.length === 4 && k[0] === keys[0] && k[2] === keys[3] && (k[1] === keys[1] || k[1] === keys[2])) d = Math.min(d, 0.8) // 'htl' → html
    if (d && ko !== HAN.test(t)) d += 0.5 // 한영 키까지 안 바꿨다고 보는 것은 뒤로: 'ahs' 는 '모니터' 를 치는 중이 아니라 has 예요
    // 앞머리가 똑같으면(0.5) 적는 중이라서, 잘못 친 말이 아니에요
    if (d <= max && !(pair && d === 0.5)) all.push({ to, d, rank, typo: d !== 0.5 })
  }
  // 띄어쓰기를 안 한 말은 아는 낱말 둘로도 나눠 봐요 ('글자굵게' → '글자 굵게', '이너html' → '이너 html')
  const seam = /^(?:[가-힣]+(?=[a-z])|[a-z]+(?=[가-힣]))/.exec(w)?.[0].length
  if (seam || /^[가-힣]{4,}$/.test(w)) for (let i = seam ?? w.length - 2; i > 1; i = seam ? 0 : i - 1) if (has(w.slice(0, i)) && has(w.slice(i)) && find(`${w.slice(0, i)} ${w.slice(i)}`)[0].length) { all.push({ to: `${w.slice(0, i)} ${w.slice(i)}`, d: 0.5, rank: 0, typo: false }); break }
  // 거의 비슷하게 가까운 것도 봐요. 무엇이 맞는지는 찾은 결과가 알려 줘요 ('글자 크키' → 쿠키보다 크기)
  const best = Math.min(...all.map((x) => x.d)) + 0.3
  return all.filter((x) => x.d <= best).sort((a, b) => a.rank - b.rank + 4 * (a.d - b.d)).slice(0, 4)
}

/** CSS 의 긴 이름은 짧은 이름의 한 가족이에요: 'border-top-color' → 'border-top', '-webkit-box-shadow' → 'box-shadow'. 가족이 없으면 '' */
export function cssKin(name: string): string {
  let k = name.toLowerCase().replace(/^-[a-z]+-/, '')
  while (k && !lookup('css', k).some((e) => (e as CssEntry).kind === 'prop')) k = k.slice(0, Math.max(0, k.lastIndexOf('-')))
  return k
}

/** 오타 받아 주기: 모르는 낱말만 사전의 가까운 낱말로 바꿔서 다시 찾아요 ('체크박수 만들기' → '체크박스 만들기', 'boder radius' → 'border radius') */
function nearly(query: string, lang?: Lang): Hit[] {
  const all = split(query).words
  let tries: { q: string[]; d: number; typo: boolean }[] = [{ q: [], d: 0, typo: false }]
  for (const w of all) {
    const n = norm(w), whole = known(w) ? [] : guess(n), near = whole.length || known(w) || !bare(n) ? whole : guess(bare(n)) // 'buton태그' → buton
    const kin = near.length || known(w) || !w.includes('-') ? '' : cssKin(w)
    if (kin) near.push({ to: kin, d: 1, typo: true })
    tries = near.length ? tries.flatMap((t) => near.map((x) => ({ q: [...t.q, x.to], d: t.d + x.d, typo: t.typo || x.typo }))).slice(0, 5) : tries.map((t) => ({ ...t, q: [...t.q, w] }))
  }
  // 낱말이 하나뿐이면 무엇이 맞는지 알려 줄 다른 말이 없어서, 조금이라도 더 가까운 말을 훨씬 앞에 둬요 ('conat' → const, 그다음 concat)
  const best = Math.min(...tries.map((t) => t.d)), far = all.length > 1 ? 10 : 60
  return merge(...tries.map((t) => {
    const to = t.q.join(' ')
    return to === all.join(' ') ? [] : find(plain(to), lang, '')[0].map((h) => ({ ...h, score: h.score - 10 * best - far * (t.d - best), ...(t.typo && { near: to }) }))
  }))
}
/** 여러 목록을 하나로. 같은 항목은 점수가 높은 쪽만 남겨요 */
function merge(...lists: Hit[][]): Hit[] {
  const best = new Map<AnyEntry, Hit>()
  for (const h of lists.flat()) if (!(best.get(h.entry)?.score! >= h.score)) best.set(h.entry, h)
  return [...best.values()]
}

// ─── 찾기 ───
/** 묻는 말투와 코드 한 줄은 알맹이만 남겨요 */
const ASK: [RegExp, string][] = [
  // 코드는 맨 앞의 키워드로: 'for (let i = 0; …) {' → for, 'const name = …' → const, 'class Card extends HTMLElement {' → extends
  [/^[}\s]*(if|else if|for|while|switch|catch|function)\s*\(.*$/s, 'js $1'], [/^(const|let|var)\s+[\w$]+\s*=(?!=).*$/s, 'js $1'], [/^class\s+[\w$]+\s+extends\b.*$/s, 'js extends'],
  [/^(async function|function|class)\s+[\w$]+\s*[({].*$/s, 'js $1'], [/^import\b.*\bfrom\b.*$/s, 'js import'], [/^export\s+(const|let|function|class|async|\{).*$/s, 'js export'],
  [/^(const|let|var)\s*\{.*\}\s*=.*$/s, 'destructuring-object'], [/^(const|let|var)\s*\[.*\]\s*=.*$/s, 'destructuring-array'],
  // 기호 하나가 알맹이인 것: '(a, b) => a + b' → =>, 'i++' → ++, '!x' → !, 'a?.b' → ?., '(?<year>\d{4})' → 이름 붙인 묶음
  [/^\(\?<\w.*$/s, 'js 이름붙인묶음'], [/^\(?[\w$, ]*\)?\s*=>.*$/s, '=>'], [/^(!!?(?!important$)|\+\+|--|\.{3})[\w$]+$/, '$1'], [/^[\w$]+(\+\+|--|\?\.(?=\w))[\w$]*;?$/, '$1'],
  // '<input type="checkbox">' → type="checkbox", '--main-color: red' → CSS 변수, '[object HTMLDivElement]' → [object Object]
  [/^<\w+\s[^>]*?\b((?:type|role|rel)=["'][\w-]+["']).*$/s, '$1'], [/^--[a-z][\w-]*\s*(:.*)?$/is, 'css 변수'], [/^\[object HTML\w+\]$/i, '[object Object]'],
  [/^Failed to load resource.*status of (\d{3}).*$/is, '$1'],
  // '500 에러' · 'HTTP ERROR 502' · '403 떴어요' → 응답 번호. '100번 반복' · '100 나누기' 는 아니에요
  [/^(?:(?:https?|status|code|error|에러|오류|상태|응답|코드)[\s:]*)*([1-5]\d\d)[\s:]*[번이가]?\s*(?:(?:에러|오류|코드|응답|상태|페이지|error|status|안나옴|안됨|뜨|떠|떴|뜸|뜹|뜬|났|나[와왔오옴온요는서타]).*)?$/i, '$1'],
  // '가운데 정렬 어떻게 해요?' → 가운데 정렬, '정렬하는 법' · '정렬하려면' · '정렬하고 싶어요' → 정렬하기, '클릭했을 때' → 클릭 이벤트
  [/\s+(어떻게|뭐|뭔|무엇|무슨|알려)\S*(\s+\S+)?$/, ''],
  [/는\s*방?법\??$/, '기'], [/고\s*싶\S*$/, '기'], [/으?려면$/, '기'], [/(했을|할|됐을|될)\s*때/g, ' 이벤트'],
]
/** '자리 잡는 방법' · '움직임을 시작할 때' 처럼 묻는 말투로 된 제목을 그대로 적었는지. 그러면 말투를 다듬지 않아요 */
const titled = (s: string) => { const ko = same(s); return index().some((r) => r.ko === ko) }
/**
 * 코드 조각을 그대로 붙여 넣어도 찾게 다듬어요: 'rgba(0, 0, 0, .5)' → rgba, '10px' → px, '#ff8800' → #16진수
 */
const plain = (s: string) => (titled(s) ? s.trim() : ASK.reduce((t, [from, to]) => t.replace(from, to), failed(s.trim().slice(0, 80)))).replace(/^#[0-9a-f]{3,8};?$/i, '#16진수').replace(/^[-+]?[\d.]+(px|r?em|fr|[sdl]?v[whib]|vmin|vmax|ch|ex|deg|turn|m?s|%);?$/i, 'css $1')
  .replace(/(\S)\([^()]*\)/g, '$1').replace(/(\S)\(.*$/s, '$1')
/** 낱말로 나눠요. 값('100%', '"_blank"')과, 점으로 이은 말에서 이름이 아닌 쪽('list.map' 의 list)은 따로 둬요 */
let cut: { of: string; words: string[]; values: string[]; signs: string[] } | null = null // 한 번 찾을 때 같은 말을 세 번 물어서 하나만 기억해요
function split(query: string) {
  if (cut?.of === query) return cut
  const words: string[] = [], values: string[] = [], signs: string[] = []
  for (const t of query.split(/\s+/).flatMap((x) => (norm(x) ? x.split(/:+|=(?=["'])/) : x)).filter(Boolean)) {
    // 점으로 이은 말은 맨 뒤가 이름이에요. 통째로 잘못 친 이름('Math.foor' → Math.floor())이면 나누지 않아요.
    // 뒤쪽만 잘못 친 것('e.preventDefalt')이면 그대로 두고, 처음 보는 것('user.x1')이면 그 앞의 아는 이름을 써요
    const dots = t.split(/\.(?=[a-z_$])/i).filter(norm), tail = dots.at(-1), near = (w: string, dot: boolean) => guess(norm(w)).some((x) => x.d <= 1 && (!dot || x.to.includes('.')))
    const name = dots.length < 2 ? tail : !known(t) && near(t, true) ? t : known(tail!) || near(tail!, false) ? tail : dots.findLast(has) ?? tail
    const slash = /\\\S/.exec(t)?.[0] // '\d{3}' 과 '\n' 은 역슬래시 뒤의 글자까지가 기호예요
    if (!name || slash) signs.push(slash ?? t)
    else if (/^(["'`\d]|[-+.]\d)/.test(t) && !(/^\d+[가-힣]/.test(t) && has(t))) values.push(t) // '1초마다' 는 값이 아니라 말이에요
    else { words.push(name); if (name !== t) values.push(...dots.filter((x) => x !== name)) }
  }
  // '401 403 차이' 처럼 값 말고는 종류를 알려 주는 말뿐이면 그 값을 찾아요
  return (cut = words.some((w) => !KIND.test(w)) || !values.length ? { of: query, words, values, signs } : { of: query, words: [...values, ...words], values: [], signs })
}

/** 다듬은 말 그대로 찾아요: [낱말이 다 맞는 것, 그것이 모자랄 때 부를 비슷한 것] */
function find(query: string, lang?: Lang, typed = query): [Hit[], () => Hit[]] {
  const q = same(query), raw = typed.trim().toLowerCase(), { words: names, values, signs } = split(query)
  const tight = names.length > 1 && !values.length && !signs.length ? same(names.map((w) => w.replace(/(?<=[가-힣]{2})(을|를|이|가|은|는|에)$/, '')).join(' ')) : q
  // ‘미디어 쿼리’ 처럼 띄어 쓴 말은 붙여서도 맞춰 보고, 낱말마다도 맞춰 봐요 (종류 · 하는 일 · 값을 뺀 모든 낱말이 어딘가에 맞아야 해요)
  // 한 글자 영어는 아무렇게나 붙인 변수 이름이에요('const a' · 'a ?? b'). 다른 말이나 기호가 있으면 빼요
  const all = names.map(same).filter(Boolean), real = all.filter((w) => !/^[a-z]$/.test(w)), words = real.some((w) => !KIND.test(w)) || signs.length ? real : all
  const must = words.filter((w) => !KIND.test(w) && !VERB.test(w))
  // ?. · === · > 처럼 기호만 적었거나 '?? 연산자' 처럼 종류만 덧붙였으면 기호로 찾아요
  const bySign = signs.length > 0 && !must.length, joined = signs.join('')
  const need = must.length ? must : words, rest = [...(must.length || bySign ? words.filter((w) => !must.includes(w)) : []), ...values.map(same).filter(Boolean)]
  if (!need.length && !bySign) return [[], () => []]
  // 'css 정렬' 은 CSS 를, 'e.key' 처럼 점으로 이은 말은 JS 를 앞에 둬요
  const of = words.find((w) => /^(html|css|js|자바스크립트|javascript)$/.test(w)), want = of ? (/^(html|css)$/.test(of) ? of : 'js') : /[\w$)\]]\.[a-z_$]/.test(raw) && 'js', last = words.at(-1)
  const many = words.filter((w) => !KIND.test(w)).length + values.length > 1 // 두 낱말로 물은 말('배열 추가' · '500 에러')을 찾는 말에 통째로 적어 두었으면(배열추가) 앞으로 와요
  const pair = /차이|비교|다른 ?점|헷갈|뭐가 달|\bvs\b/.test(raw), making = /만들|그리/.test(raw)
  // '그림 안 나옴' · '글자 깨짐' 처럼 뜻대로 안 되는 일을 물으면 왜 안 되지? 가 앞이에요. '겹치게' · '사라지기' 는 하고 싶은 일이에요
  const failing = /안나옴|안됨/.test(q) || (/안\s?[붙생줄늘커]|못\s?[가-힣]|왜(\s|$)|않|이상[해하한함]|깨[져진짐]|틀어|삐[져진]|튀어|사라[져졌짐]|겹[쳐침]|찌그|잘[려림]|밀[려림]|넘[쳐침]|나[와옴]|생[겨김긴]|바뀌어|바뀜|바껴|줄어|늘어|늦[어음]|틈|엑박|문제|고장/.test(raw) && !/[게기](\s|$)/.test(raw))
  const out: Hit[] = []
  // '차이' 를 물으면 헷갈리는 짝이, '만들기' 를 물으면 만들기가 물러나지 않아요. '모달' · '토스트' 처럼 부품을 부르는 흔한 이름(첫 찾는 말)이면 조금만 물러나요
  // '전화번호 찾기' 는 정규식 모음이 물러나지 않고, 'history.back()' 같은 코드를 물으면 개념 글(백엔드 · 백오프)이 물러나요
  // '날짜 차이' 처럼 견줄 것이 하나뿐이고 그것이 짝의 이름에도 없으면, 둘을 견주는 말이 아니라 그런 이름의 일이에요
  const backOf = (r: Row) => r.entry.kind === 'vs' && pair && (need.length > 1 || bySign || r.name.includes(need[0])) ? -30 : r.entry.kind === 'why' && failing ? -10 : r.entry.kind === 'idea' && want === 'js' && !of ? 14 : r.entry.cat === 'find' && /찾기|정규식/.test(raw) ? 0 : r.entry.kind !== 'make' ? r.back : making ? 0 : r.kw[0] === q && r.id !== q ? 6 : r.back
  for (const r of index()) {
    if (lang && r.lang !== lang) continue
    const each = bySign ? signs.map((s) => symbolScore(r.entry, s)) : need.map((w) => wordScore(r, w))
    let score = bySign ? symbolScore(r.entry, joined) : Math.max(scoreOf(r, q), tight === q ? 0 : scoreOf(r, tight))
    if (!score || each.length > 1 || rest.length) {
      if (each.every(Boolean)) {
        let s = each.reduce((a, b) => a + b) / each.length - (each.length > 1 || rest.length ? 5 : 0)
        for (const w of rest) { const hit = wordScore(r, w) >= 38; s += VERB.test(w) ? (hit ? 8 : -8) : hit ? 10 : 0 }
        if (r.lang === want) s += of ? 15 : 25
        if (last === '태그' && (r.entry as HtmlEntry).kind === 'el' || last === '이벤트' && (r.entry as JsEntry).kind === 'event') s += 25
        score = Math.max(score, s, 1)
      }
    } else score = Math.max(score, ...each)
    // '@media' · '<map>' · 'rgb(from …)' 처럼 기호까지 똑같거나, 'console.table' · 'type="email"' 처럼 여러 낱말로 된 이름이 통째로 맞으면 그것이 맨 앞이에요
    if (score && /[@:<>(]/.test(raw) && r.raw.includes(raw)) score += 60
    else if (score && !/[@:<>]/.test(raw) && names.length + values.length > 1) score += r.name === q || r.id === q || r.ko === q || r.parts.includes(q) ? 40 : many && (r.kw.includes(q) || r.kw.includes(tight)) ? 25 : r.name.startsWith(q) && /\.[a-z_$]/.test(raw) ? 25 : 0 // 뒤의 것은 아직 적는 중인 'console.l'
    if (score) out.push({ lang: r.lang, entry: r.entry, score: Math.max(1, score - backOf(r)) })
  }
  // 말로 길게 적으면 낱말이 다 맞는 항목이 드물어요. 우리말은 두 글자씩 끊어 견주고('바뀌게' 의 바뀌 는 '바뀌어요' 에도 있어요), 어디에나 있는 단추 · 글자보다 드문 말을 무겁게 쳐요
  const near = (): Hit[] => {
    if (need.length < 2 || bySign) return []
    const all = index().filter((r) => !lang || r.lang === lang), sum = (l: number[]) => l.reduce((a, b) => a + b, 0)
    const parts = need.map((w) => {
      const bits = /^[가-힣]{3,}$/.test(w) ? Array.from(w.slice(1), (_, i) => w.slice(i, i + 2)) : [w]
      const hits = bits.map((b) => all.map((r) => (r.name.includes(b) || r.ko.includes(b) || r.kwAll.includes(b) ? 1 : r.text.includes(b) ? 0.35 : 0)))
      const rare = hits.map((h) => Math.log((all.length + 1) / (h.filter(Boolean).length + 1))), total = sum(rare) || 1
      return { rare: Math.max(...rare), fit: all.map((_, k) => sum(hits.map((h, i) => h[k] * rare[i])) / total) }
    })
    const total = sum(parts.map((w) => w.rare)) || 1, got = all.map((_, k) => (90 * sum(parts.map((w) => w.fit[k] * w.rare))) / total), least = Math.max(12, Math.max(...got) / 2)
    return all.flatMap((r, k) => (got[k] < least ? [] : { lang: r.lang, entry: r.entry, score: got[k] + 2 * (3 - r.entry.lv) - backOf(r) * (failing && r.entry.kind === 'why' ? 2 : 1) }))
  }
  return [out, near]
}

/** 사파리와 파이어폭스가 여러 오류에 함께 쓰는 글. 이 글만으로는 가릴 수 없어서, 앞에 적은 더 흔한 오류로 봐요 */
const VAGUE = /assign to readonly property|object can not be found here|not allowed by the user agent|fetch is aborted|operation was aborted|operation is insecure/i
/** 오류 글 → 그 오류의 항목. 콘솔의 글을 통째로 붙여 넣어도, 줄 번호가 붙어 있어도 찾아요 (err 는 세 브라우저의 글을 다 받는 정규식이에요). 나중에 적은 것이 더 좁은 오류라서 뒤에서부터 맞춰요 */
let errs: [RegExp, JsEntry][] | null = null
export const errorEntry = (text: string) => {
  const list = (errs ??= JS.filter((e) => e.err).map((e) => [new RegExp(e.err!, 'iu'), e])), all = text.trim().slice(0, 2000)
  const of = (said: string) => { const hit = ([re]: [RegExp, JsEntry]) => re.test(said); return (VAGUE.test(said) ? list.find(hit) : list.findLast(hit))?.[1] }
  // 'Uncaught (in promise) TypeError: Failed to fetch' 는 뒤에 적힌 것이 진짜 까닭이에요
  return of(all.replace(/^Uncaught \(in promise\)\s*/i, '')) ?? of(all)
}

export function search(query: string, opts: { lang?: Lang; limit?: number } = {}): Hit[] {
  cut = null // 그사이 찾는 말이 더 왔으면 나누는 법도 달라져요
  query = query.normalize('NFC') // 맥의 파일 이름에서 복사한 한글은 ㄱ ㅏ ㄴ 처럼 풀려 있어요
  const q = plain(query)
  let [out, more] = find(q, opts.lang, query)
  // 사전에 없는 낱말이 있으면 잘못 친 말로 보고 비슷한 이름을 찾아서 앞에 둬요
  const names = split(q).words
  if (norm(q) && names.length < 7 && !known(q) && !names.every(known)) {
    const near = nearly(q, opts.lang).sort((a, b) => b.score - a.score).slice(0, 12)
    if (near.length) out = merge(near, out.map((h) => ({ ...h, score: h.score - 40 })))
  }
  if (out.length < 5) out = merge(out, more())
  // 'a href' · 'input type' 처럼 태그와 속성을 나란히 적으면 그 속성과 태그가 먼저예요. 'table width' 처럼 CSS 에도 있는 이름과, 'form data' 처럼 붙이면 다른 이름이 되는 말은 빼요
  const [, tag, attr] = /^<?([a-z]\w*)\s+([a-z-]+)=?>?$/i.exec(query.trim()) ?? []
  if (attr && (opts.lang ?? 'html') === 'html' && !lookup('css', attr).some((e) => (e as CssEntry).kind === 'prop') && !out.some((h) => same(h.entry.name) === same(query))) {
    const now = (t: string) => lookup('html', t).filter((e) => !(e as HtmlEntry).old), a = now('@' + attr), t = now(tag)
    if (a.length && t.length) out = merge([...a, ...t].map((entry, i) => ({ lang: 'html', entry, score: 250 - i })), out)
  }
  // 'is not defined' · 'null is not an object' 처럼 오류 글의 한 토막만 적었으면, 항목에 적어 둔 브라우저의 말에서 찾아요
  const bit = query.trim().toLowerCase(), err = (opts.lang ?? 'js') === 'js' && (errorEntry(query) ?? (bit.length > 9 && bit.includes(' ') && (JS.find((e) => e.says && e.name.toLowerCase().startsWith(bit)) ?? JS.find((e) => e.says?.some((s) => s.toLowerCase().includes(bit))))))
  if (err) out = merge([{ lang: 'js', entry: err, score: 300 }], out)
  out = out.filter((h) => h.score > 0).sort((a, b) => b.score - a.score)
  return opts.limit ? out.slice(0, opts.limit) : out
}

// ─── 편집기의 낱말 → 항목 ───
let toks: Record<Lang, Map<string, AnyEntry[]>> | null = null
function tokenIndex() {
  if (toks) return toks
  const maps: Record<Lang, Map<string, AnyEntry[]>> = { html: new Map(), css: new Map(), js: new Map() }
  const add = (lang: Lang, key: string, e: AnyEntry) => { if (!key) return; const k = lang === 'js' ? key : key.toLowerCase(); const list = maps[lang].get(k); if (list) { if (!list.includes(e)) list.push(e) } else maps[lang].set(k, [e]) }
  for (const e of ALL.html as HtmlEntry[]) {
    if (e.kind === 'vs' || e.kind === 'make' || e.kind === 'why') continue
    if (e.kind === 'el') { for (const [, tag] of e.name.matchAll(/<([a-z][\w-]*)>/gi)) add('html', tag, e); if (e.id === 'h1') for (const h of ['h2', 'h3', 'h4', 'h5']) add('html', h, e) }
    else if (e.kind === 'attr') for (const p of piece(e.name)) add('html', '@' + p.replace(/[*…]/g, ''), e)
    // 값까지 적힌 이름: type="email" · role="button" · <meta name="robots">. 특수 문자는 &nbsp; 그대로
    for (const [, name, value] of e.name.matchAll(/([\w-]+)="([\w-]+)"/g)) add('html', `${name}=${value}`, e)
    for (const [it] of e.name.matchAll(/&#?\w+;/g)) add('html', it, e)
  }
  for (const e of ALL.css as CssEntry[]) if (!/^(vs|make|why)$/.test(e.kind)) for (const p of piece(e.name)) add('css', p.replace(/\(\)$/, ''), e)
  for (const e of ALL.js as JsEntry[]) for (const n of jsNames(e)) add('js', n, e)
  // 이름이 같으면 먼저 배우는 것을 앞에: async 는 async function, 그다음 async function*
  for (const l of LANGS) for (const list of maps[l].values()) list.sort((a, b) => a.lv - b.lv)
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
 * HTML 은 태그 이름 그대로('button'), 속성은 '@class', 값까지 정해진 것은 'type=date' · 'role=button', 특수 문자는 '&nbsp;' 로 물어요.
 * CSS 는 속성 이름('gap'), 'display: flex', ':hover', '@media', 'clamp', 'rem' 으로 물어요. JS 는 낱말 그대로('map', 'const').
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

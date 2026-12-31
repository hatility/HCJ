// 사전 자료 검사: 겹치는 id, 빠진 칸, 말투, 가리킴(see), JS 예시가 실제로 도는지.
// 파일 하나만 보려면: npx vitest run src/data -t "html/form"
// 모든 항목을 다 썼는지까지 보려면: HCJ_FULL=1 npm test
// JS 예시가 실제로 찍는 값을 보려면: HCJ_SHOW=1 npx vitest run src/data -t "js/array"
import { describe, expect, it } from 'vitest'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import type { CssEntry, Entry, HtmlEntry, JsEntry, Lang, Lesson, Quiz, Src } from '../types'
import { CAT_OF, CATS, FAMILIES, LANGS, LV1, PLAN } from './plan'
import { DAILY, DAYS, FACTS, FIRST, dayOf } from './home'
import { TEMPLATES } from './samples'
import { STAGES, demoSrc } from './stage'

const FULL = process.env.HCJ_FULL === '1'
type Mods<T> = Record<string, { default: T[] }>
const FILES = {
  html: import.meta.glob('./html/*.ts', { eager: true }) as Mods<HtmlEntry>,
  css: import.meta.glob('./css/*.ts', { eager: true }) as Mods<CssEntry>,
  js: import.meta.glob('./js/*.ts', { eager: true }) as Mods<JsEntry>,
}
const lines = (s: string) => s.split('\n').length
const isStr = (x: unknown): x is string => typeof x === 'string' && x.trim().length > 0

/**
 * 예시 코드 가독성: 화면에 보이는 코드는 처음 배우는 사람도 전문가도 보고 배우는 본보기예요.
 * 줄 넓이 80칸(한글 한 글자는 1.7칸) · 두 칸 들여쓰기 · CSS 는 한 줄에 선언 하나 · JS 는 한 줄에 문장 하나
 */
const WIDE = /[\u1100-\u11ff\u3000-\u9fff\uac00-\ud7af\uff00-\uffef]/
const width = (s: string) => [...s].reduce((n, c) => n + (WIDE.test(c) ? 1.7 : 1), 0)
const STRINGS = /'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\\n]|\\.)*`/g
export function readable(kind: Lang, code: string): string[] {
  const bad: string[] = []
  code.split('\n').forEach((l, i) => {
    const at = `${i + 1}번째 줄`
    if (width(l) > 80) bad.push(`${at}이 너무 길어요 (${Math.ceil(width(l))}칸, 80칸까지): ${l.trim().slice(0, 40)}…`)
    if (l.includes('\t')) bad.push(`${at}에 탭이 있어요 (빈칸 두 개로 들여 써요)`)
    if (/\s$/.test(l)) bad.push(`${at} 끝에 빈칸이 있어요`)
    if (l.match(/^ */)![0].length % 2) bad.push(`${at} 들여쓰기가 홀수예요 (두 칸씩)`)
    const bare = l.replace(/\/\*.*?\*\//g, '').replace(STRINGS, "''").replace(/url\([^)]*\)/g, 'url()')
    if (kind === 'css' && (bare.match(/[a-z-]+\s*:\s*[^;{}]+(;|(?=\s*}))/g) ?? []).length > 1) bad.push(`${at}에 선언이 여럿이에요 (한 줄에 하나씩): ${l.trim().slice(0, 40)}…`)
    if (kind === 'js' && !/\bfor\s*\(/.test(bare) && /;\s*[^\s})\]]/.test(bare.replace(/\/\/.*$/, ''))) bad.push(`${at}에 문장이 여럿이에요 (한 줄에 하나씩): ${l.trim().slice(0, 40)}…`)
  })
  if (/^[ ]*\n|\n[ ]*$/.test(code)) bad.push('처음이나 끝에 빈 줄이 있어요')
  if (/\n[ ]*\n[ ]*\n/.test(code)) bad.push('빈 줄이 두 줄 넘게 이어져요')
  return bad
}
/** 화면에 보이는 코드 칸마다 readable 을 돌려요 */
const look = (no: (msg: string) => void, field: string, kind: Lang, code: string | undefined) => { if (code) for (const m of readable(kind, code)) no(`${field} ${m}`) }

/** 세 언어가 같이 지키는 것 */
function common(lang: Lang, e: Entry): string[] {
  const bad: string[] = []
  const no = (msg: string) => bad.push(`${e.id}: ${msg}`)
  // 맨 앞 하이픈은 -webkit-text-stroke 같은 이름에만
  if (!/^(-webkit-)?[a-z0-9]+(-[a-z0-9]+)*$/.test(e.id)) no('id 는 영문 소문자, 숫자, 하이픈만 써요')
  const cat = CAT_OF[lang][e.id]
  if (!cat) no('plan.ts 에 없는 id 예요')
  else if (e.cat !== cat) no(`cat 은 '${cat}' 이어야 해요 (지금 '${e.cat}')`)
  const first = LV1[lang].includes(e.id)
  if (first && e.lv !== 1) no('LV1 목록에 있으니 lv: 1 이어야 해요')
  if (!first && e.lv !== 2 && e.lv !== 3) no('LV1 목록에 없으니 lv 는 2 나 3 이어야 해요')
  if (!isStr(e.name)) no('name 이 비었어요')
  if (!isStr(e.ko)) no('ko 가 비었어요')
  else if (e.ko.length > 16) no(`ko 가 너무 길어요 (${e.ko.length}자, 16자까지)`)
  if (!isStr(e.easy)) no('easy 가 비었어요')
  else {
    if (e.easy.length < 15 || e.easy.length > 170) no(`easy 길이가 맞지 않아요 (${e.easy.length}자, 15~170자)`)
    if (!/[.!?]$/.test(e.easy)) no('easy 는 마침표로 끝내요')
  }
  if (e.pro !== undefined && (!isStr(e.pro) || e.pro.length > 420)) no(`pro 가 비었거나 너무 길어요 (${e.pro?.length}자, 420자까지)`)
  if (e.tips) {
    if (e.tips.length > 3) no('tips 는 셋까지예요')
    e.tips.forEach((t, i) => { if (!isStr(t) || t.length > 130 || !/[.!?]$/.test(t)) no(`tips[${i}] 는 130자 안쪽 한 문장, 마침표로 끝내요`) })
  }
  for (const text of [e.easy, e.pro ?? '', ...(e.tips ?? [])]) {
    if (/(습니다|입니다|합니다|됩니다)[.!?]?/.test(text)) no(`'~니다' 대신 '~요' 로 써요: ${text.slice(0, 30)}…`)
    if (text.includes('→') && !e.id.startsWith('char-arrow')) no(`화살표(→)로 문장을 잇지 않아요: ${text.slice(0, 30)}…`)
  }
  for (const ref of e.see ?? []) {
    const [l, id] = ref.includes(':') ? (ref.split(':') as [Lang, string]) : [lang, ref]
    if (!LANGS.includes(l) || !CAT_OF[l][id]) no(`see 의 '${ref}' 는 plan.ts 에 없어요`)
    if (l === lang && id === e.id) no('see 에 자기 자신이 있어요')
  }
  if (/["'(]ex\//.test(Object.values(e).map((v) => (typeof v === 'string' ? v : JSON.stringify(v))).join('\n').replace(/\\"/g, '"'))) no('연습 파일은 이름만 적어요. ex/ 를 붙이면 사전의 주소에서 못 찾아요')
  if (e.since !== undefined && (e.since < 2015 || e.since > 2026)) no('since 는 연도 숫자예요')
  if (e.mdn && (!/^[A-Za-z]/.test(e.mdn) || /^https?:/.test(e.mdn))) no("mdn 은 'Web/…' 처럼 경로만 적어요")
  // 헷갈리는 짝: 이름마다 한 칸. 휴대폰에서도 읽히게 칸은 넷까지, 글은 짧게
  if ((e.id.startsWith('vs-')) !== !!e.vs) no('vs(견주는 표)는 헷갈리는 짝에만, 헷갈리는 짝에는 꼭 적어요')
  if (e.vs) {
    const { of, rows } = e.vs
    if (of.length < 2 || of.length > 4 || !of.every(isStr)) no('vs.of 는 견줄 이름 둘에서 넷이에요')
    if (rows.length < 3 || rows.length > 7) no(`vs.rows 는 셋에서 일곱 줄이에요 (${rows.length}줄)`)
    for (const r of rows) {
      if (r.length !== of.length + 1 || !r.every(isStr)) no(`vs.rows 의 한 줄은 [견줄 것, ${of.join(', ')}] 이에요: ${JSON.stringify(r)}`)
      if (r[0]?.length > 14) no(`vs 의 줄 이름은 14자까지예요: ${r[0]}`)
      for (const c of r.slice(1)) if (c?.length > 60) no(`vs 의 칸은 60자까지예요 (${c.length}자): ${c.slice(0, 24)}…`)
    }
  }
  // 왜 안 되지?: 안 되는 코드와 고친 코드가 짝이에요
  const w = e as Entry & { kind: string; bad?: string; code?: string; views?: unknown }
  if (e.id.startsWith('why-') !== (w.kind === 'why')) no("왜 안 되지? 는 id 를 why- 로 시작하고 kind 를 'why' 로 적어요")
  if (w.kind === 'why') {
    if (!isStr(w.bad) || !isStr(w.code)) no('왜 안 되지? 에는 bad(안 되는 코드)와 code(고친 코드)를 모두 적어요')
    else if (w.bad === w.code) no('bad 와 code 가 똑같아요')
    if (e.name.length > 22 || !/요$/.test(e.name)) no(`왜 안 되지? 의 name 은 눈에 보이는 일을 '~요' 로, 22자까지예요: ${e.name}`)
    if (/요$/.test(e.ko)) no(`왜 안 되지? 의 ko 는 까닭을 명사로 끝내요: ${e.ko}`)
    if (!e.kw || !e.see?.length) no('왜 안 되지? 에는 kw(찾는 말)와 see(함께 보기)를 꼭 적어요')
  } else if (w.views) no('views 는 왜 안 되지? 에만 적어요')
  // 왜 안 되지? 는 카드 반쪽에 그려서 더 좁은 화면이 잘 보여요
  const least = w.kind === 'why' ? 180 : 280
  if (e.w !== undefined && (e.w < least || e.w > 800)) no(`w(카드에서 보여 줄 화면 폭)는 ${least} 에서 800 사이예요`)
  if (e.still !== undefined && (e.still < 0 || e.still > 1)) no('still 은 0 에서 1 사이예요 (움직임의 어디쯤에서 멈춘 모습인지)')
  return bad
}

function htmlRules(e: HtmlEntry): string[] {
  const bad: string[] = []
  const no = (msg: string) => bad.push(`${e.id}: ${msg}`)
  const most = e.kind === 'make' ? 40 : e.id === 'role-tablist' ? 22 : 20 // 탭 세 짝은 서로 잇는 속성이 많아요
  if (!isStr(e.code)) no('code 가 비었어요')
  else if (lines(e.code) > most) no(`code 가 너무 길어요 (${lines(e.code)}줄, ${most}줄까지)`)
  if (e.bad && lines(e.bad) > most) no(`bad 가 너무 길어요 (${lines(e.bad)}줄, ${most}줄까지)`)
  if (e.css && lines(e.css) > 60) no(`css 가 너무 길어요 (${lines(e.css)}줄, 60줄까지)`)
  // SVG 그림과 수식은 태그만으로 다 그려져서 css 가 없어도 돼요
  if (e.kind === 'make' && !isStr(e.css) && !/^make-(svg|math)-/.test(e.id)) no('만들기는 css 도 적어요')
  if (e.kind === 'vs' && !e.vs) no('헷갈리는 짝의 id 는 vs- 로 시작해요')
  if (e.kind === 'el') {
    if (!e.box) no('요소는 box 를 적어요 (block · inline · hidden · etc · svg · math)')
    const tag = /<([A-Za-z][\w-]*)>/.exec(e.name)?.[1]
    if (!tag) no("요소의 name 은 '<태그>' 로 시작해요")
    // SVG 의 이름은 대소문자까지 같아야 해요 (linearGradient)
    else if (e.code && !new RegExp(`<${tag}[\\s>/]`, e.box === 'svg' ? '' : 'i').test(e.code)) no(`code 에 <${tag}> 가 없어요`)
    if (e.void && new RegExp(`</${tag}>`, 'i').test(e.code)) no('void 요소인데 닫는 태그가 있어요')
  }
  if (e.kind === 'attr' && (e.parent || e.child)) no('속성에는 parent · child 를 적지 않아요 (요소의 어디에 넣나요 칸이에요)')
  // 눈에 보이지 않는 것이라 읽는 말로 보여 줘요
  const heard = e.kind === 'role' || e.id.startsWith('aria-')
  if (heard !== !!e.say) no('say(낭독기가 읽는 말)는 aria-* 와 role 에만, 거기에는 꼭 적어요')
  if (e.say && e.say.length > 60) no(`say 가 너무 길어요 (${e.say.length}자, 60자까지)`)
  for (const [, name, value] of heard || e.id.startsWith('auto-') ? e.name.matchAll(/([\w-]+)="([\w-]+)"/g) : []) if (!new RegExp(`${name}="[^"]*\\b${value}\\b`).test(e.code)) no(`code 에 ${name}="${value}" 이 없어요`)
  if (e.kind === 'char' && (!e.attrs?.length || !e.attrs.every(([way]) => way.includes('&')))) no("특수 문자는 attrs 에 ['&nbsp;', 뜻, 번호] 를 적어요")
  if (e.kind === 'input') {
    const type = e.id.replace('input-', '')
    if (!e.code.includes(`type="${type}"`)) no(`code 에 type="${type}" 이 없어요`)
  }
  for (const a of e.attrs ?? []) if (!Array.isArray(a) || a.length < 2 || a.length > 3 || !a.every(isStr)) no(`attrs 의 한 줄은 [이름, 뜻, 값 예?] 꼴이에요: ${JSON.stringify(a)}`)
  for (const id of [...(e.parent ?? []), ...(e.child ?? [])]) if (!CAT_OF.html[id]) no(`parent · child 의 '${id}' 는 plan.ts 에 없어요`)
  // view 는 code 의 그림 주소를 차례대로 짝지어 바꿔요(HtmlDict 의 viewMap). 수가 다르면 미리보기가 빈 그림이 돼요
  const urls = (s: string) => s.match(/\b(src|poster|srcset|data|href)="/g)?.length ?? 0
  if (e.view && urls(e.view) !== urls(e.code)) no(`view 의 주소 속성 수(${urls(e.view)})가 code(${urls(e.code)})와 달라요`)
  // 카드는 예시를 사이트에 바로 그려요. 사이트의 보안 규칙(deploy/nginx.conf 의 CSP)은 data: 를 그림과 소리에만 열어 줘서, 창에 적으면 배포한 곳에서만 빈칸이 돼요
  if (/<(iframe|embed|object)\b[^>]*\b(src|data)="data:/.test(e.view ?? e.code)) no('iframe · embed · object 에는 data: 대신 연습 파일(mountain.svg …)을 적어요')
  look(no, 'code', 'html', e.code)
  look(no, 'bad', 'html', e.bad)
  look(no, 'css', 'css', e.css)
  return bad
}

function cssRules(e: CssEntry): string[] {
  const bad: string[] = []
  const no = (msg: string) => bad.push(`${e.id}: ${msg}`)
  if (e.kind === 'prop') {
    if (!e.demo) no('속성은 demo(무대)를 꼭 적어요')
    if (!isStr(e.init)) no('속성은 init(초깃값)을 적어요')
    if (typeof e.inh !== 'boolean') no('속성은 inh(상속 여부)를 적어요')
  }
  if (e.kind === 'sel' && !e.sel && !e.code) no('선택자는 sel(선택자 무대)을 꼭 적어요. 규칙이 여럿 있어야 보이는 가상 요소만 html 과 code 로 적어요')
  if (e.kind === 'val' && !e.code) {
    const at = e.name.indexOf(':'), prop = e.name.slice(0, at), value = e.name.slice(at + 1).trim()
    if (at < 1) no("값의 name 은 'display: flex' 꼴이에요")
    else if (e.demo?.prop !== prop || e.demo.vals[0]?.[0] !== value) no(`값은 demo.prop 이 '${prop}', 첫 값이 '${value}' 이거나, code 를 적어요`)
  }
  if (e.kind === 'make' && (!isStr(e.code) || e.demo || e.sel)) no('만들기는 html 과 code 만 적어요')
  if (e.kind === 'vs' && !e.vs) no('헷갈리는 짝의 id 는 vs- 로 시작해요')
  if (!e.demo && !e.sel && !isStr(e.code)) no('demo · sel · code 가운데 하나는 있어야 해요')
  if (e.code !== undefined) {
    const most = e.kind === 'make' ? 60 : e.id.startsWith('colors-') ? 40 : 28 // 색 이름표는 색마다 한 줄이에요
    if (!isStr(e.code)) no('code 가 비었어요')
    else if (lines(e.code) > most) no(`code 가 너무 길어요 (${lines(e.code)}줄, ${most}줄까지)`)
    if (!isStr(e.html)) no('code 가 있으면 짝이 되는 html 도 적어요')
    else if (lines(e.html) > 30) no(`html 이 너무 길어요 (${lines(e.html)}줄, 30줄까지)`)
    // 카드는 작은 상자라서 화면에 붙거나 화면 높이를 쓰는 것은 작은 화면으로 그려요
    if (e.kind === 'make' && !e.w && /position: fixed|\d(vh|dvh|svh|vw)\b/.test(e.code)) no('화면에 붙거나(fixed) 화면 높이(vh)를 쓰면 w(화면 폭)를 적어요')
  }
  const d = e.demo
  if (d) {
    if (d.on && !STAGES[d.on]) no(`demo.on '${d.on}' 은 없는 무대예요`)
    if (!Array.isArray(d.vals) || d.vals.length < 2) no('demo.vals 는 둘 이상 적어요')
    for (const v of d.vals ?? []) if (!Array.isArray(v) || v.length !== 2 || !v.every(isStr)) no(`demo.vals 의 한 줄은 [값, 뜻] 이에요: ${JSON.stringify(v)}`)
    if (d.html && !d.target && !/class="[^"]*\bbox\b/.test(d.html)) no('demo.html 에 class="box" 가 붙은 요소가 있어야 해요 (또는 target 을 적어요)')
    if (e.kind !== 'prop' && !isStr(d.prop)) no('속성이 아닌 항목의 demo 는 prop 을 적어요')
  }
  if (e.sel) {
    if (!isStr(e.sel.html) || !isStr(e.sel.pick)) no('sel 은 html 과 pick 을 적어요')
    else if (lines(e.sel.html) > 12) no('sel.html 은 열두 줄까지예요')
  }
  if (e.bad && lines(e.bad) > 28) no(`bad 가 너무 길어요 (${lines(e.bad)}줄, 28줄까지)`)
  look(no, 'code', 'css', e.code)
  look(no, 'bad', 'css', e.bad)
  look(no, 'html', 'html', e.html)
  look(no, 'sel.html', 'html', e.sel?.html)
  return bad
}

const NEEDS_PAGE = /\b(document|window|localStorage|sessionStorage|navigator|location|history|alert|confirm|prompt|requestAnimationFrame|matchMedia|getComputedStyle|IntersectionObserver|MutationObserver|ResizeObserver|Worker|WebSocket|Notification|HTMLElement|customElements|indexedDB|screen)\b/
function jsRules(e: JsEntry): string[] {
  const bad: string[] = []
  const no = (msg: string) => bad.push(`${e.id}: ${msg}`)
  if (!isStr(e.code)) no('code 가 비었어요')
  else {
    const most = e.kind === 'make' ? 50 : 28
    if (lines(e.code) > most) no(`code 가 너무 길어요 (${lines(e.code)}줄, ${most}줄까지)`)
    if (e.html === undefined && !e.norun && NEEDS_PAGE.test(e.code.replace(/\/\/.*$/gm, '').replace(/(['"`])(?:\\.|(?!\1).)*\1/g, ''))) no("브라우저 기능을 쓰는 예시는 html 을 적어요 (보여 줄 것이 없으면 html: '')")
    if (e.html === undefined && !e.norun && !e.code.includes('console.')) no('console.log 로 결과가 보이게 해요')
  }
  if ((e.kind === 'method' || e.kind === 'func') && !isStr(e.sig)) no('메서드 · 함수는 sig(서명)를 적어요')
  if (e.kind === 'method' && ['array', 'object', 'coll'].includes(e.cat) && typeof e.mut !== 'boolean') no('배열 · 객체 메서드는 mut(원본을 바꾸는지)를 적어요')
  if (!/^(idea|vs|make|msg|why)$/.test(e.kind) && !isStr(e.mdn)) no('mdn 경로를 적어요')
  if (e.kind === 'vs' && !e.vs) no('헷갈리는 짝의 id 는 vs- 로 시작해요')
  if ((e.kind === 'msg') !== !!(e.says && e.err) || (e.kind === 'msg' && !e.bad) || (e.bad && !/^(msg|why)$/.test(e.kind))) no('오류 글에는 bad(틀린 코드) · says(세 브라우저의 글) · err(알아보는 정규식)를 모두 적어요')
  // 정규식 모음은 찾은 곳을 칠해서, 응답 번호 · 헤더는 주고받는 말로 보여 줘요
  if ((e.cat === 'find') !== !!e.hit) no('hit([정규식, 글])은 정규식 모음에만, 거기에는 꼭 적어요')
  if (e.hit) {
    const [re, text] = e.hit, m = re.match(/^\/([^]+)\/(\w*)$/)
    if (!m) no("hit 의 첫 칸은 '/정규식/깃발' 꼴이에요")
    else {
      const found = text.match(new RegExp(m[1], m[2]))
      if (!e.code.includes(re)) no('hit 의 정규식이 code 에 없어요. 글자까지 같게 적어요')
      if (!found?.[0]) no('hit 의 글에서 찾은 것이 없어요')
      else if (found.length === 1 && found[0] === text) no('hit 의 글이 통째로 칠해져요. 안 맞는 글도 섞어 적어요')
    }
    if (text.length > 80) no(`hit 의 글이 너무 길어요 (${text.length}자, 80자까지)`)
    if (!e.params?.length) no('정규식 모음에는 params 에 [조각, 뜻] 을 적어요')
  }
  if ((e.cat === 'http') !== !!e.talk) no('talk(주고받는 말)는 응답 번호 · 헤더에만, 거기에는 꼭 적어요')
  if (e.talk) {
    if (e.talk.length < 2 || e.talk.length > 4) no('talk 는 둘에서 네 줄이에요')
    for (const [who, line] of e.talk) if (!/^(브라우저|서버)$/.test(who) || !isStr(line) || line.length > 52) no(`talk 의 한 줄은 ['브라우저' 나 '서버', 보낸 글(52자까지)] 이에요: ${line}`)
    if (!isStr(e.mdn)) no('응답 번호 · 헤더에는 mdn 경로를 적어요')
    const want = e.id.startsWith('http-') ? e.id.slice(5) : e.name.split(' · ')[0]
    if (!e.talk.some(([, line]) => line.includes(want))) no(`talk 에 ${want} 가 나와야 해요`)
  }
  if (e.says) {
    if (e.says.length !== 3 || !e.says.every(isStr)) no('says 는 [크롬, 사파리, 파이어폭스] 예요')
    try { const re = new RegExp(e.err!, 'iu'); for (const s of e.says) if (!re.test(s)) no(`err 가 이 글을 못 알아봐요: ${s}`) } catch (x) { no(`err 가 정규식이 아니에요: ${x}`) }
  }
  look(no, 'bad', 'js', e.bad)
  for (const p of e.params ?? []) if (!Array.isArray(p) || p.length !== 2 || !p.every(isStr)) no(`params 의 한 줄은 [이름, 뜻] 이에요: ${JSON.stringify(p)}`)
  look(no, 'code', 'js', e.code)
  look(no, 'html', 'html', e.html)
  look(no, 'css', 'css', e.css)
  return bad
}

/**
 * 화면 콘솔(public/run.html 의 fmt)과 같은 꼴로 값을 글자로 바꿔요. 그래야 '무엇이 찍힐까요' 문제의 정답이 화면과 같아요.
 * 맨 바깥 문자열은 따옴표 없이, 안쪽 문자열은 작은따옴표로: ['a', 'b'] · {name: '봄', age: 3} · Map(1) {'a' => 1} · Set(2) {1, 2}
 */
export function fmt(v: unknown, top = false, seen: unknown[] = [], depth = 0): string {
  const quote = (s: string) => "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'"
  if (typeof v === 'string') return top ? v : quote(v)
  if (typeof v === 'number') return Object.is(v, -0) ? '-0' : String(v)
  if (typeof v === 'boolean' || v === undefined) return String(v)
  if (typeof v === 'bigint') return v + 'n'
  if (typeof v === 'symbol') return v.toString()
  if (v === null) return 'null'
  if (typeof v === 'function') return /^class\b/.test(Function.prototype.toString.call(v)) ? 'class ' + (v.name || '') : 'ƒ ' + (v.name || '') + '()'
  if (seen.includes(v)) return '[돌고 도는 참조]'
  // 검사 상자(vm) 안에서 만든 값은 instanceof 로 알아볼 수 없어서, 값의 꼬리표(toString 태그)로 알아봐요
  const tag = Object.prototype.toString.call(v).slice(8, -1)
  const o0 = v as Record<string, unknown>
  if (tag === 'Error' || (typeof o0.message === 'string' && typeof o0.stack === 'string')) return (String(o0.name || 'Error')) + ': ' + String(o0.message)
  if (tag === 'Date') { const d = v as Date; return isNaN(d.getTime()) ? 'Invalid Date' : d.toString() }
  if (tag === 'RegExp') return String(v)
  if (tag === 'Promise') return 'Promise { … }'
  if (tag === 'WeakMap') return 'WeakMap { … }'
  if (tag === 'WeakSet') return 'WeakSet { … }'
  if (depth > 3) return Array.isArray(v) ? '[…]' : '{…}'
  const next = [...seen, v]
  const one = (x: unknown) => fmt(x, false, next, depth + 1)
  const list = (arr: ArrayLike<unknown>) => { const out: string[] = []; for (let i = 0; i < Math.min(arr.length, 100); i++) out.push(i in (arr as object) ? one(arr[i]) : '빈 칸'); if (arr.length > 100) out.push('… 외 ' + (arr.length - 100) + '개'); return out.join(', ') }
  const o = v as Record<string, unknown>
  const name = (o.constructor && (o.constructor as { name?: string }).name) || ''
  if (Array.isArray(v)) return '[' + list(v) + ']'
  if (tag === 'Map') { const m = v as Map<unknown, unknown>; return 'Map(' + m.size + ') {' + [...m].map(([k, x]) => one(k) + ' => ' + one(x)).join(', ') + '}' }
  if (tag === 'Set') { const m = v as Set<unknown>; return 'Set(' + m.size + ') {' + [...m].map(one).join(', ') + '}' }
  if (ArrayBuffer.isView(v) && !(v instanceof DataView)) return name + '(' + (v as unknown as unknown[]).length + ') [' + list(v as unknown as unknown[]) + ']'
  if (tag === 'ArrayBuffer') return 'ArrayBuffer(' + (v as ArrayBuffer).byteLength + ')'
  let keys = Object.keys(o), src = o
  if (!keys.length && typeof o.toJSON === 'function') { const j = (o.toJSON as () => unknown)(); if (typeof j === 'string') return name + ' ' + quote(j); if (j && typeof j === 'object') { src = j as Record<string, unknown>; keys = Object.keys(j) } }
  const parts = keys.slice(0, 40).map((k) => (/^[\p{ID_Start}$_][\p{ID_Continue}$\u200c\u200d]*$/u.test(k) ? k : quote(k)) + ': ' + one(src[k]))
  if (keys.length > 40) parts.push('…')
  return (name && name !== 'Object' ? name + ' ' : '') + '{' + parts.join(', ') + '}'
}

/** JS 예시를 Node 에서 돌려 봐요 (화면이 필요 없는 것만). 타이머는 기다리지 않고 차례대로 불러요 */
export async function runJs(code: string): Promise<{ logs: string[]; error?: string }> {
  const logs: string[] = []
  const show = (v: unknown) => fmt(v, true)
  const put = (...a: unknown[]) => void logs.push(a.map(show).join(' '))
  const counts: Record<string, number> = {}
  const con = {
    log: put, info: put, warn: put, error: put, debug: put, dir: put, table: put, trace: put,
    assert: (ok: unknown, ...a: unknown[]) => { if (!ok) put('Assertion failed:', ...a) },
    count: (l = 'default') => put(`${l}: ${(counts[l] = (counts[l] ?? 0) + 1)}`),
    time: () => {}, timeEnd: (l = 'default') => put(`${l}: 0ms`), timeLog: (l = 'default') => put(`${l}: 0ms`),
    group: put, groupCollapsed: put, groupEnd: () => {}, clear: () => {},
  }
  let now = 0, seq = 0
  const timers = new Map<number, { at: number; every?: number; fn: () => void }>()
  const box = {
    console: con,
    setTimeout: (fn: (...a: unknown[]) => void, ms = 0, ...a: unknown[]) => { timers.set(++seq, { at: now + Math.max(0, +ms || 0), fn: () => fn(...a) }); return seq },
    setInterval: (fn: (...a: unknown[]) => void, ms = 0, ...a: unknown[]) => { const every = Math.max(1, +ms || 0); timers.set(++seq, { at: now + every, every, fn: () => fn(...a) }); return seq },
    clearTimeout: (id: number) => void timers.delete(id), clearInterval: (id: number) => void timers.delete(id),
    queueMicrotask, structuredClone, URL, URLSearchParams, fetch, AbortController, AbortSignal, TextEncoder, TextDecoder, crypto, atob, btoa, performance,
    Blob, File, Response, Request, Headers, FormData, Event, EventTarget, CustomEvent, DOMException, Intl,
  }
  let error: string | undefined
  const onReject = (r: unknown) => { error ??= '처리하지 않은 프로미스 거부: ' + fmt(r, true) }
  process.on('unhandledRejection', onReject)
  const tick = (ms = 0) => new Promise((r) => (ms ? setTimeout(r, ms) : setImmediate(r)))
  const slow = /await|\.then\(|Promise|fetch|async/.test(code)
  try {
    new vm.Script(code, { filename: 'example.js' }).runInContext(vm.createContext(box), { timeout: 3000 })
    for (let i = 0, idle = 0; i < 400 && idle < (slow ? 10 : 2); i++) {
      await tick(); await tick(slow ? 2 : 0)
      if (!timers.size) { idle++; continue }
      idle = 0
      const [id, t] = [...timers].sort((a, b) => a[1].at - b[1].at)[0]
      now = t.at
      if (t.every) t.at += t.every
      else timers.delete(id)
      t.fn()
    }
  } catch (e) { error ??= fmt(e, true) }
  await tick(); await tick()
  process.off('unhandledRejection', onReject)
  return { logs, error }
}

const RULES = { html: htmlRules, css: cssRules, js: jsRules } as { [L in Lang]: (e: never) => string[] }

for (const lang of LANGS) {
  describe(`${lang} 항목`, () => {
    for (const [path, mod] of Object.entries(FILES[lang] as Mods<Entry>)) {
      const file = `${lang}/${path.replace('./' + lang + '/', '').replace('.ts', '')}`
      it(`${file} 의 칸과 말투`, () => {
        const bad = mod.default.flatMap((e) => [...common(lang, e), ...(RULES[lang] as (e: Entry) => string[])(e)])
        expect(bad, bad.join('\n')).toEqual([])
      })
      if (lang === 'js') it(`${file} 의 예시가 돌아가요`, async () => {
        const bad: string[] = []
        for (const e of mod.default as JsEntry[]) {
          if (e.html !== undefined || e.norun || e.manual || e.module) continue
          const r = await runJs(e.code)
          // HCJ_SHOW=1 이면 예시마다 실제로 찍힌 값을 보여 줘요 (설명과 맞는지 눈으로 볼 때)
          if (process.env.HCJ_SHOW === '1') console.info(`── ${e.id}\n${r.logs.join('\n')}`)
          if (r.error) bad.push(`${e.id}: 오류가 나요 — ${r.error.split('\n')[0]}`)
          else if (!r.logs.length) bad.push(`${e.id}: 아무것도 찍히지 않아요`)
          // 오류 글은 틀린 코드에서 정말 그 오류가 나야 하고, 왜 안 되지? 는 고치기 앞뒤로 찍히는 것이 달라야 해요
          const w = e.bad && await runJs(e.bad)
          if (w && process.env.HCJ_SHOW === '1') console.info(`   틀린 코드: ${[...(e.kind === 'why' ? w.logs : []), w.error ?? ''].join('\n   ')}`)
          if (w && e.kind === 'why') { if (w.error) bad.push(`${e.id}: 안 되는 코드에서 오류가 나요 (오류 글은 msg 로 써요) — ${w.error}`); else if (!w.logs.length || w.logs.join('\n') === r.logs.join('\n')) bad.push(`${e.id}: 안 되는 코드와 고친 코드가 찍는 것이 같아요`) }
          else if (w && !(w.error && new RegExp(e.err!, 'iu').test(w.error))) bad.push(`${e.id}: 틀린 코드에서 나는 오류가 달라요 — ${w.error ?? '오류가 나지 않아요'}`)
        }
        expect(bad, bad.join('\n')).toEqual([])
      }, 60_000)
    }
    it('id 가 겹치지 않아요', () => {
      const ids = Object.values(FILES[lang] as Mods<Entry>).flatMap((m) => m.default.map((e) => e.id))
      const dup = ids.filter((id, i) => ids.indexOf(id) !== i)
      expect(dup, `겹친 id: ${dup.join(', ')}`).toEqual([])
    })
    it('목록(plan.ts)에 있는 것을 다 썼는지', () => {
      const have = new Set(Object.values(FILES[lang] as Mods<Entry>).flatMap((m) => m.default.map((e) => e.id)))
      const todo = Object.values(PLAN[lang]).flat().filter((id) => !have.has(id))
      console.info(`[${lang}] ${have.size} / ${Object.values(PLAN[lang]).flat().length} 개 씀` + (todo.length ? ` · 남은 것 ${todo.length}개` : ''))
      if (FULL) expect(todo, `아직 안 쓴 항목: ${todo.join(', ')}`).toEqual([])
    })
  })
}

// 화면(HTML)이 있어야 도는 JS 예시는 위에서 돌려 보지 못해요. 그래도 문법은 여기서 봐요 (브라우저 점검 check 를 돌리기 전에 잡으려고요)
it('JS 예시는 모두 문법이 맞아요', async () => {
  const ts = (await import('typescript')).default
  const bad: string[] = []
  for (const mod of Object.values(FILES.js)) for (const e of mod.default as JsEntry[]) {
    const out = ts.transpileModule(e.code, { reportDiagnostics: true, compilerOptions: { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, allowJs: true }, fileName: `${e.id}.js` })
    for (const d of out.diagnostics ?? []) bad.push(`${e.id}: ${ts.flattenDiagnosticMessageText(d.messageText, ' ')}`)
  }
  expect(bad, bad.join('\n')).toEqual([])
})

// 무대가 보여 주는 규칙과 '작업대에서 열기' 코드는 화면이 만들어 줘요. 만들어진 것도 본보기라 같은 기준으로 봐요 (그림 주소 data: 는 줄일 수 없어서 빼고 세요)
it('CSS 무대의 코드도 읽기 좋아요', () => {
  const bad: string[] = []
  for (const mod of Object.values(FILES.css)) for (const e of mod.default) for (const [v] of e.demo?.vals ?? [])
    for (const m of readable('css', demoSrc(e, v).css.trimEnd().replace(/url\((["']?)data:.*?\1\)/g, 'url()'))) bad.push(`${e.id} (${v}): ${m}`)
  expect(bad, bad.slice(0, 30).join('\n')).toEqual([])
})

it('작업대 시작 틀의 코드도 읽기 좋아요', () => {
  const bad: string[] = []
  for (const t of TEMPLATES) for (const l of LANGS) look((m) => bad.push(`${t.name}: ${m}`), l, l, t.src[l])
  expect(bad, bad.join('\n')).toEqual([])
})

it('처음 만나는 것 · 오늘의 낱말 · 알고 있었나요 · 기념일이 맞아요', () => {
  for (const l of LANGS) for (const ids of [FIRST[l], DAILY[l]]) {
    expect(ids.filter((id) => !CAT_OF[l][id]), `${l} 에 없는 항목`).toEqual([])
    expect(new Set(ids).size, `${l} 에 겹친 항목이 있어요`).toBe(ids.length)
  }
  const css = Object.values(FILES.css).flatMap((m) => m.default)
  expect(DAILY.css.filter((id) => (css.find((e) => e.id === id)?.demo?.vals.length ?? 0) < 3), '값이 셋 이상인 무대가 있어야 해요').toEqual([])
  const facts = [...FACTS, ...Object.values(DAYS)]
  expect(facts.filter(([, ref]) => { const [l, id] = ref.split(':') as [Lang, string]; return !CAT_OF[l]?.[id] }), '없는 항목을 가리켜요').toEqual([])
  expect(facts.filter(([, , check]) => check && vm.runInNewContext(check) !== true), '사실과 달라요').toEqual([])
  // 제목 놀이(eggs.ts 의 TITLE)는 브라우저에서만 도는 파일이라 글로 읽어요
  const acts = [...readFileSync('src/eggs.ts', 'utf8').matchAll(/'(html|css|js):([\w-]+)':/g)]
  expect(acts.length).toBeGreaterThan(50)
  expect(acts.filter(([, l, id]) => !CAT_OF[l as Lang][id]).map(([ref]) => ref), '제목 놀이가 없는 항목을 가리켜요').toEqual([])
  // 프로그래머의 날(한 해의 256번째 날)은 윤년에 하루 빨라요
  expect([new Date(2027, 8, 13), new Date(2028, 8, 12), new Date(2028, 11, 25)].map((d) => dayOf(d))).toEqual([DAYS[256], DAYS[256], DAYS['12-25']])
  expect([new Date(2027, 8, 12), new Date(2028, 8, 13)].map((d) => dayOf(d))).toEqual([undefined, undefined])
})

it('integrity 예시의 지문은 연습 파일(public/ex)의 진짜 지문이에요', () => {
  const tags = Object.values(FILES.html).flatMap((m) => m.default).flatMap((e) => [...(e.code ?? '').matchAll(/(?:href|src)="([\w.-]+)"\s+integrity="sha256-([^"]+)"/g)])
  expect(tags.length).toBeGreaterThan(0)
  for (const [, file, hash] of tags) expect(hash, file).toBe(createHash('sha256').update(readFileSync(`public/ex/${file}`)).digest('base64'))
})

describe('목록(plan.ts) 자체', () => {
  it('갈래와 묶음이 짝이 맞아요', () => {
    for (const lang of LANGS) {
      const inFamily = FAMILIES[lang].flatMap((f) => f.cats)
      expect(new Set(inFamily).size).toBe(inFamily.length)
      expect([...inFamily].sort()).toEqual(Object.keys(PLAN[lang]).sort())
      expect(Object.keys(CATS[lang]).sort()).toEqual(Object.keys(PLAN[lang]).sort())
      expect(FAMILIES[lang].length).toBeLessThanOrEqual(9)
      const ids = Object.values(PLAN[lang]).flat()
      expect(new Set(ids).size).toBe(ids.length)
      for (const id of LV1[lang]) expect(CAT_OF[lang][id], `LV1 의 ${id}`).toBeTruthy()
    }
  })
})

// ─── 배우기 ───
const LEARN = import.meta.glob('./learn/*.ts', { eager: true }) as Mods<Lesson>
describe('배우기', () => {
  it('배우기 파일은 언어 이름으로 지어요', () => { for (const path of Object.keys(LEARN)) expect(path).toMatch(/\/(html|css|js)\.ts$/) })
  for (const [path, mod] of Object.entries(LEARN)) {
    const lang = path.replace(/^.*\/(\w+)\.ts$/, '$1') as Lang
    it(`learn/${lang} 의 틀`, () => {
      const bad: string[] = []
      mod.default.forEach((l, i) => {
        const no = (msg: string) => bad.push(`${l.id}: ${msg}`)
        if (l.id !== `${lang}-${String(i + 1).padStart(2, '0')}`) no(`id 는 차례대로 '${lang}-${String(i + 1).padStart(2, '0')}' 이어야 해요`)
        if (!isStr(l.title) || !isStr(l.goal)) no('title · goal 을 적어요')
        if (!Array.isArray(l.body) || !l.body.length || l.body.length > 5 || !l.body.every(isStr)) no('body 는 문단 하나에서 다섯까지예요')
        if (!Array.isArray(l.edit) || !l.edit.length || !l.edit.every((x) => LANGS.includes(x))) no('edit 에 고칠 칸을 적어요')
        if (!Array.isArray(l.steps) || !l.steps.length || l.steps.length > 5) no('steps 는 하나에서 다섯까지예요')
        for (const x of LANGS) { look(no, `start.${x}`, x, l.start[x]?.trimEnd()); look(no, `answer.${x}`, x, l.answer[x]?.trimEnd()) }
        for (const s of l.steps ?? []) if (!isStr(s.text) || !isStr(s.check)) no('step 은 text 와 check 를 적어요')
        if (!l.answer || !l.edit.every((x) => isStr(l.answer[x]))) no('answer 에 고칠 칸의 정답을 모두 적어요')
        for (const ref of l.see ?? []) { const [a, b] = ref.split(':') as [Lang, string]; if (!CAT_OF[a]?.[b]) no(`see 의 '${ref}' 는 plan.ts 에 없어요 ('html:h1' 꼴로 적어요)`) }
        for (const t of [l.title, l.goal, ...l.body, ...l.steps.map((s) => s.text)]) if (/(습니다|입니다|합니다|됩니다)/.test(t)) no(`'~니다' 대신 '~요' 로 써요: ${t.slice(0, 24)}…`)
      })
      expect(bad, bad.join('\n')).toEqual([])
    })
  }
})

// ─── 수준 알아보기 ───
const QUIZ = import.meta.glob('./quiz/*.ts', { eager: true }) as Mods<Quiz>
describe('수준 알아보기', () => {
  it('문제 파일은 언어 이름으로 지어요', () => { for (const path of Object.keys(QUIZ)) expect(path).toMatch(/\/(html|css|js)\.ts$/) })
  for (const [path, mod] of Object.entries(QUIZ)) {
    const lang = path.replace(/^.*\/(\w+)\.ts$/, '$1') as Lang
    it(`quiz/${lang} 의 틀`, async () => {
      const bad: string[] = []
      const ids = mod.default.map((q) => q.id)
      for (const q of mod.default) {
        const no = (msg: string) => bad.push(`${q.id}: ${msg}`)
        if (!new RegExp(`^${lang}-[1-4]-\\d\\d$`).test(q.id) || +q.id.split('-')[1] !== q.lv) no(`id 는 '${lang}-<lv>-<두 자리 번호>' 예요`)
        if (ids.indexOf(q.id) !== ids.lastIndexOf(q.id)) no('id 가 겹쳐요')
        if (!FAMILIES[lang].some((f) => f.id === q.topic)) no(`topic '${q.topic}' 은 plan.ts 의 FAMILIES 에 없어요`)
        if (!isStr(q.q) || !isStr(q.why)) no('q · why 를 적어요')
        look(no, 'code', q.codeLang ?? lang, q.code)
        if (!Array.isArray(q.pick) || q.pick.length !== 4 || !q.pick.every(isStr) || new Set(q.pick).size !== 4) no('pick 은 서로 다른 보기 넷이에요')
        for (const ref of q.see ?? []) { const [a, b] = ref.includes(':') ? (ref.split(':') as [Lang, string]) : [lang, ref]; if (!CAT_OF[a]?.[b]) no(`see 의 '${ref}' 는 plan.ts 에 없어요`) }
        if (q.run) {
          if (lang !== 'js' || !isStr(q.code)) no('run 은 JS 문제에 code 가 있을 때만 써요')
          else { const r = await runJs(q.code!); const out = r.logs.join('\n').trim(); if (r.error) no(`code 가 오류를 내요 — ${r.error.split('\n')[0]}`); else if (out !== q.pick[0].trim()) no(`정답(pick[0])이 실제로 찍히는 값과 달라요. 실제: ${JSON.stringify(out)}`) }
        }
      }
      if (FULL) for (const lv of [1, 2, 3, 4]) { const n = mod.default.filter((q) => q.lv === lv).length; if (n < 6) bad.push(`${lang} ${lv}단계 문제가 모자라요 (${n}개, 여섯 개 이상)`) }
      expect(bad, bad.join('\n')).toEqual([])
    }, 60_000)
  }
})

// 숨겨 둔 것들. 이 사이트가 하는 일과 이어지는 장난만 둬요.
//  · 눈으로 배우는 사전이라서 눈이 와요: 대문 · 소개의 '눈' 글자, 찾기 창에 '눈', 콘솔에 snow()
//  · CSS 를 끄면 뼈대만 남아요: 찾기 창에 'css 끄기', 또는 ↑ ↑ ↓ ↓ ← → ← → B A
//  · 없는 주소 둘(/418 · /404)은 App.tsx 의 Lost 에 있어요
//  · 첫 화면에서 h, c, j 를 차례로 치면 세 기둥이 차례로 튀어요
//  · 찾기 창에 blink · 42 · sudo · hello world
//  · 밝기 단추를 빠르게 여섯 번, 소개의 버전 번호를 일곱 번 누르면 한마디 해요
//  · 수준 알아보기에서 한 문제도 틀리지 않으면 그 언어의 기호가 내려요
//  · 항목의 제목을 누르면 제목이 그 뜻을 직접 해 보여요 (아래 TITLE: blur 는 흐려지고, reverse() 는 글자가 거꾸로 서고 …)
//  · 왜 안 되지? 의 안 되는 코드에는 벌레가 붙어 있어요. 고치면 달아나요 (ui/Why.tsx)
//  · 주소에 응답 번호만 적으면 그 번호의 항목이 열려요: /503 (lib/pages.ts). 웹의 기념일에는 첫 화면의 글이 달라져요 (data/home.ts)
//  · 화면이 통째로 바뀌는 것들 (찾기 창에 그 이름을 적어요. '비밀' 이라고 적으면 모두 나와요)
//      상자 보기: 모든 요소에 테두리 · 중력: 조각들이 떨어져요 · 한 바퀴: 화면이 돌아요(로고를 빠르게 다섯 번 눌러도)
//      무지개: 색이 한 바퀴(첫 화면의 날짜를 눌러도) · 손전등: 마우스 둘레만 보여요 · 코드 비: 0 과 1 · Comic Sans
//      버그: 벌레가 지나가요(누르면 잡혀요) · 비행기 · 비 · 꽃잎 · 재귀: 고를수록 되물어요
import type { Lang } from './types'
import { ALL, entryHref } from './data'
import { LANGS } from './data/plan'
import { go, onMove } from './lib/route'
import { getPrefs } from './lib/store'
import { say } from './ui/bits'

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const STILL = '움직임을 줄이도록 설정해 두셔서 보여 드리지 않았어요.'
/** 하늘에서 글자가 내려요. lang 을 주면 그 언어의 색으로, kind 를 주면 그 모양(app.css)으로 내려요 */
function fall(glyphs: string[], lang?: Lang, kind?: string) {
  if (still()) { if (!lang) say(STILL); return }
  document.querySelector('.snow')?.remove() // 하늘은 하나예요. 내리던 것은 걷어요
  const sky = document.createElement('div'), r = (a: number, b: number) => a + Math.random() * (b - a)
  sky.className = 'snow'
  if (lang) sky.dataset.l = lang
  if (kind) sky.dataset.kind = kind
  sky.setAttribute('aria-hidden', 'true')
  for (let i = 0; i < 70; i++) {
    const f = document.createElement('i')
    f.textContent = glyphs[i % glyphs.length]
    f.style.cssText = `left: ${r(0, 100)}%; font-size: ${r(10, 26)}px; --side: ${r(-80, 80)}px; animation-duration: ${r(6, 12)}s; animation-delay: ${r(0, 5)}s`
    sky.append(f)
  }
  document.body.append(sky)
  setTimeout(() => sky.remove(), 17_000)
}
export function snow() {
  say('눈으로 배우는 사전이라서, 눈이 와요.')
  fall(['❄︎']) // 그림 문자가 아니라 글자로
}
/** 눈과 같은 코드에 글자 · 빠르기 · 색만 바꿔요 (app.css 의 .snow[data-kind]) */
export function rain() {
  say('비가 와요. 눈과 같은 코드인데 빠르게만 했어요.')
  fall(['|'], undefined, 'rain')
}
export function petals() {
  say('꽃잎이 날려요. 눈과 같은 코드인데 글자와 색만 바꿨어요.')
  fall(['❀'], undefined, 'petal')
}
const SIGNS: Record<Lang, string[]> = { html: ['<', '/', '>'], css: ['{', ';', '}'], js: ['(', ')', '=>'] }
/** 그 언어의 기호가 내려요: 수준 알아보기에서 한 문제도 틀리지 않았을 때, 배우기를 끝까지 마쳤을 때 */
export const cheer = (lang: Lang) => fall(SIGNS[lang], lang)

/** 화면 전체에 잠깐 붙였다 떼는 이름표 (움직임 한 번) */
function flash(name: string, ms: number) {
  const root = document.documentElement
  root.classList.remove(name)
  void root.offsetWidth
  root.classList.add(name)
  setTimeout(() => root.classList.remove(name), ms)
}
/** n 번을 이어서(사이가 0.6초 안) 누르면 한 번 불러요 */
function taps(n: number, f: () => void) {
  let count = 0, last = 0
  return () => { const now = Date.now(); count = now - last < 600 ? count + 1 : 1; last = now; if (count === n) { count = 0; f() } }
}
/** 0 과 1 이 내려요 */
export function matrix() {
  say('0 과 1 이 내려요. 컴퓨터가 읽는 것은 결국 이 둘뿐이에요.')
  fall(['0', '1'], undefined, 'code')
}
/** 화면이 통째로 한 바퀴 돌아요. 보고 있는 자리를 축으로 돌려요 */
export function roll() {
  say('rotate: 360deg. CSS 한 줄로 돌렸어요.')
  document.documentElement.style.setProperty('--egg-mid', `${scrollY + innerHeight / 2}px`)
  flash('egg-roll', 1300)
}
export const logoTaps = taps(5, roll)
/** 색이 한 바퀴 돌아요 */
export function rainbow() { say('filter: hue-rotate() 로 색을 한 바퀴 돌려요.'); flash('egg-rainbow', 4200) }
/** 글꼴 하나로 사이트가 달라져요 */
export function comic() { say('font-family 한 줄을 바꿨어요. 10초 뒤에 돌아와요.'); flash('egg-comic', 10_000) }
/** 모든 요소에 테두리를 그려요. 한 번 더 부르면 꺼져요 */
export function boxes() {
  const on = document.documentElement.classList.toggle('egg-boxes')
  say(on ? '화면의 모든 것은 상자예요. 찾기 창에 ‘상자’ 를 한 번 더 적으면 꺼져요.' : '상자 보기를 껐어요.')
}
/** 화면에 보이는 조각들이 아래로 떨어졌다가 제자리로 돌아와요 */
export function gravity() {
  if (still()) return say(STILL)
  say('translate 와 rotate 로 떨어뜨렸어요. 곧 제자리로 돌아와요.')
  if (document.documentElement.classList.contains('egg-fallen')) return
  const all = [...document.querySelectorAll<HTMLElement>('#main :is(h1, h2, h3, p, li, pre, table, figure, .btn, .card, .badge, .cover-find, .wall a, .try, .stage, .js-pic)')]
    .filter((el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width > 0 && getComputedStyle(el).display !== 'inline' })
  // 가장 안쪽 조각만 떨어뜨려요 (겉 상자와 속 상자가 함께 움직이면 두 번 떨어져요)
  const bits = all.filter((el) => !all.some((x) => x !== el && el.contains(x))).slice(0, 120)
  const was = bits.map((el) => [el.style.transition, el.style.translate, el.style.rotate] as const)
  const r = (a: number, b: number) => a + Math.random() * (b - a)
  document.documentElement.classList.add('egg-fallen')
  const off = onMove(() => document.documentElement.classList.remove('egg-fallen')) // 다른 쪽으로 가면 바로 굴러가게요
  bits.forEach((el) => {
    el.style.transition = `translate 0.9s cubic-bezier(0.5, 0, 1, 0.6) ${r(0, 0.5)}s, rotate 0.9s ease-in ${r(0, 0.5)}s`
    el.style.translate = `0 ${innerHeight - el.getBoundingClientRect().top - r(20, 70)}px`
    el.style.rotate = `${r(-35, 35)}deg`
  })
  setTimeout(() => bits.forEach((el) => { el.style.transition = 'translate 0.7s cubic-bezier(0.2, 0.8, 0.2, 1), rotate 0.7s ease-out'; el.style.translate = ''; el.style.rotate = '' }), 2600)
  setTimeout(() => { bits.forEach((el, i) => { [el.style.transition, el.style.translate, el.style.rotate] = was[i] }); document.documentElement.classList.remove('egg-fallen'); off() }, 3500)
}
/** 화면이 어두워지고 마우스 둘레만 보여요. 누르거나 키를 치면 다시 밝아져요 */
export function torch() {
  if (document.querySelector('.egg-torch')) return
  say('불을 껐어요. 마우스를 움직여 비춰 보세요. 누르면 다시 밝아져요.')
  const dark = document.createElement('div')
  dark.className = 'egg-torch'
  dark.setAttribute('aria-hidden', 'true')
  const move = (e: PointerEvent) => { dark.style.setProperty('--x', `${e.clientX}px`); dark.style.setProperty('--y', `${e.clientY}px`) }
  const off = () => { clearTimeout(timer); dark.remove(); removeEventListener('pointermove', move); removeEventListener('pointerdown', off, true); removeEventListener('keydown', off, true) }
  const timer = setTimeout(off, 15_000)
  addEventListener('pointermove', move, { passive: true }); addEventListener('pointerdown', off, true); addEventListener('keydown', off, true)
  document.body.append(dark)
}
export function blink() { say('blink 는 2013년에 사라진 태그예요. 눈이 아파서요.'); flash('egg-blink', 1300) }

export const devMode = taps(7, () => say('개발자 모드는 따로 없어요. F12 를 누르면 진짜 개발자 도구가 열려요.'))
export const flick = taps(6, () => say('눈이 부시죠. 마음에 드는 쪽에서 멈추면 돼요.'))

/** 길(offset-path)을 따라 화면을 가로질러요. 머리는 저절로 가는 쪽을 봐요 */
function travel(name: string, path: string, ms: number, done?: () => void) {
  const el = document.createElement('i')
  el.className = name
  el.setAttribute('aria-hidden', 'true')
  el.style.offsetPath = `path("${path}")`
  document.body.append(el)
  el.animate([{ offsetDistance: still() ? '50%' : '0%' }, { offsetDistance: still() ? '50%' : '100%' }], ms).onfinish = () => { if (el.isConnected) { el.remove(); done?.() } }
  return el
}
/** 벌레 한 마리가 화면을 기어가요. 누르면 잡혀요 */
export function bug() {
  if (document.querySelector('.egg-bug')) return
  say('버그가 나타났어요. 눌러서 잡아 보세요.')
  const w = innerWidth, h = innerHeight
  const el = travel('bug egg-bug', `M-40 ${h * 0.7} C${w * 0.2} ${h * 0.35} ${w * 0.3} ${h} ${w * 0.5} ${h * 0.65} S${w * 0.7} ${h * 0.3} ${w + 40} ${h * 0.6}`, 9000, () => say('버그가 달아났어요. 버그는 늘 찾을 때만 숨어요.'))
  el.onclick = () => { el.remove(); say('버그를 잡았어요. 고치다가 하나를 더 만들지만 않으면 돼요.') }
}
/** 비행기가 날아가요 */
export function plane() {
  if (still()) return say(STILL)
  if (document.querySelector('.egg-plane')) return
  say('offset-path 로 길을 그려서 제주까지 날려 보냈어요.')
  const w = innerWidth, h = innerHeight
  travel('egg-plane', `M-60 ${h * 0.8} C${w * 0.3} ${h * 0.75} ${w * 0.45} ${h * 0.2} ${w + 60} ${h * 0.12}`, 4500)
}
/** 재귀: 고를 때마다 물음이 한 겹씩 깊어져요. 끝내는 조건이 없으면 브라우저도 이렇게 멈춰요 */
let deep = 0
export function again() {
  let text = '재귀'
  for (let i = 0; i <= deep; i++) text = `혹시 ‘${text}’ 를 찾으셨나요?`
  deep = (deep + 1) % 4
  say(deep ? text : 'Maximum call stack size exceeded. 끝내는 조건을 잊었어요.')
}

/** 사전을 아무 쪽이나 펴요. 입문 보기에서는 심화 항목을 건너뛰어요 */
export function openAny() {
  const all = LANGS.flatMap((l) => ALL[l].map((e) => ({ lv: e.lv, href: entryHref(l, e.id) }))), easy = getPrefs().level === 'easy'
  let i = 0
  do i = Math.floor(Math.random() * all.length); while ((easy && all[i].lv > 2) || all[i].href === location.pathname)
  flash('egg-page', 700)
  go(all[i].href)
  say(`${all.length.toLocaleString()}쪽 가운데 ${(i + 1).toLocaleString()}쪽을 폈어요.`, ['또 펴기', openAny])
}

// ─── 제목을 누르면 그 항목이 하는 일을 제목이 직접 해 보여요 ───
type Act = (h: HTMLElement) => void
/** 우리말 이름과 코드 이름을 따로따로 움직여요 (글자 꾸밈은 두 이름이 저마다 갖고 있어요) */
const each = (h: HTMLElement, frames: Keyframe[], ms: number, more?: KeyframeAnimationOptions) => { if (!still()) for (const el of h.children) el.animate(frames, { duration: ms, easing: 'ease-in-out', ...more }) }
/** 그 꾸밈을 잠깐 입었다가 벗어요 */
const wear = (look: Keyframe): Act => (h) => each(h, [{ ...look, offset: 0.2 }, { ...look, offset: 0.8 }], 2200)
/** 차례대로 한 번 움직여요 */
const move = (frames: Keyframe[], ms = 1000, more?: KeyframeAnimationOptions): Act => (h) => each(h, frames, ms, more)
/** 제목의 글자를 정말 그 함수로 바꿨다가 2초 뒤에 되돌려요. 그사이 다른 항목으로 갔으면 그대로 둬요 */
let writing = false
const write = (f: (text: string) => string): Act => (h) => {
  if (writing) return
  writing = true
  const walk = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), undo: (() => void)[] = []
  while (walk.nextNode()) { const t = walk.currentNode as Text, was = t.data, now = f(was); t.data = now; undo.push(() => { if (t.data === now) t.data = was }) }
  setTimeout(() => { writing = false; undo.forEach((back) => back()) }, 2000)
}
const turn = move([{ transform: 'perspective(500px) rotateY(0)' }, { transform: 'perspective(500px) rotateY(360deg)' }], 1400)
const hop = move([{ translate: '0 0' }, { translate: '0 -16px' }, { translate: '0 0' }, { translate: '0 -7px' }, { translate: '0 0' }], 900)
const press = move([{ transform: 'none' }, { transform: 'translateY(3px) scale(0.96)' }, { transform: 'none' }], 260)
const strike = wear({ textDecoration: 'line-through' }), line = wear({ textDecoration: 'underline' }), lean = wear({ fontStyle: 'italic' }), big = wear({ transform: 'scale(1.2)', transformOrigin: '0 100%' })
const gone = wear({ opacity: 0 }), blur = wear({ filter: 'blur(5px)' }), slide = wear({ translate: '28px 0' }), wavy = wear({ textDecoration: 'underline wavy' }), back = write((t) => [...t].reverse().join(''))
const dice: Act = () => say(`Math.random() 으로 주사위를 굴렸어요. 나온 수: ${1 + Math.floor(Math.random() * 6)}`)
let clicks = 0
const TITLE: Record<string, Act> = {
  'html:title': () => {
    const was = document.title, here = '여기예요. 이 자리가 title 이에요'
    document.title = here
    say('브라우저 탭을 보세요. 거기에 뜨는 글이 title 이에요.')
    setTimeout(() => { if (document.title === here) document.title = was }, 3000)
  },
  'html:mark': wear({ backgroundColor: '#ffe45c', color: '#1f1900' }),
  'html:del': strike, 'html:s': strike, 'html:u': line, 'html:ins': line, 'html:em': lean, 'html:i': lean, 'html:h1': big, 'html:old-big': big,
  'html:small': wear({ transform: 'scale(0.6)', transformOrigin: '0 100%' }),
  'html:sup': wear({ transform: 'translateY(-10px) scale(0.7)' }), 'html:sub': wear({ transform: 'translateY(10px) scale(0.7)' }),
  'html:kbd': press, 'html:button': press,
  'html:q': write((t) => `“${t}”`), 'html:bdo': back, 'html:input-password': write((t) => '•'.repeat(t.length)),
  'html:details': move([{ clipPath: 'inset(-9px)' }, { clipPath: 'inset(-9px -9px 100%)' }, { clipPath: 'inset(-9px)' }], 1600),
  'html:progress': move([{ background: 'linear-gradient(var(--dot) 0 0) 0 100% / 0 4px no-repeat' }, { background: 'linear-gradient(var(--dot) 0 0) 0 100% / 100% 4px no-repeat' }], 1800),
  'html:attr-hidden': gone,
  'html:old-marquee': move([{ translate: '100vw 0' }, { translate: '-100vw 0' }], 3500, { easing: 'linear' }),
  'html:old-blink': move([{ opacity: 1 }, { opacity: 0.1 }, { opacity: 1 }], 500, { iterations: 3 }),

  'css:color': wear({ color: 'tomato' }), 'css:background-color': wear({ backgroundColor: 'gold', color: '#1f1900' }),
  'css:opacity': wear({ opacity: 0.15 }), 'css:visibility': gone,
  'css:letter-spacing': wear({ letterSpacing: '0.3em' }), 'css:word-spacing': wear({ wordSpacing: '0.8em' }),
  'css:font-size': big, 'css:font-style': lean, 'css:font-weight': wear({ fontWeight: 300 }),
  'css:text-shadow': wear({ textShadow: '4px 4px 0 var(--soft)' }), 'css:text-transform': write((t) => t.toUpperCase()),
  'css:text-decoration': wavy, 'css:text-decoration-line': line, 'css:text-decoration-style': wavy,
  'css:box-shadow': wear({ boxShadow: '0 12px 24px rgb(16 24 40 / 0.35)' }), 'css:outline': wear({ outline: '3px dashed var(--dot)', outlineOffset: '4px' }),
  'css:border-radius': wear({ backgroundColor: 'var(--soft)', borderRadius: '99px' }),
  'css:filter': blur, 'css:fn-blur': blur, 'css:clip-path': move([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }], 1200),
  'css:rotate': (h) => { h.classList.remove('egg-spin'); void h.offsetWidth; h.classList.add('egg-spin') },
  'css:fn-rotate': wear({ transform: 'rotate(-5deg)' }), 'css:fn-skew': wear({ transform: 'skewX(-24deg)' }),
  'css:scale': big, 'css:translate': slide, 'css:fn-translate': slide, 'css:transition': wear({ translate: '28px 0', color: 'tomato' }), 'css:animation': hop,
  'css:perspective': turn, 'css:fn-perspective': turn, 'css:backface-visibility': turn,

  'js:math-random': dice, 'js:make-dice': dice,
  'js:make-coin-flip': () => say(Math.random() < 0.5 ? '동전을 던졌어요. 앞면이에요.' : '동전을 던졌어요. 뒷면이에요.'),
  'js:array-reverse': back, 'js:array-to-reversed': back, 'js:array-sort': write((t) => [...t].sort().join('')), 'js:array-join': write((t) => [...t].join('-')),
  'js:make-shuffle': write((t) => { const a = [...t]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a.join('') }),
  'js:string-to-upper-case': write((t) => t.toUpperCase()), 'js:string-repeat': write((t) => t.repeat(2)), 'js:string-split': write((t) => [...t].join(' ')),
  'js:string-slice': write((t) => t.slice(0, 2)),
  'js:string-length': (h) => say(`방금 length 로 셌어요. 이 제목은 ${h.textContent!.length}글자예요.`),
  'js:typeof': (h) => say(`typeof 로 이 제목을 봤어요. "${typeof h}" 예요. 화면의 글도 JS 에게는 객체예요.`),
  'js:number-is-nan': (h) => say(`이 제목을 숫자로 바꾸면 ${Number(h.textContent)} 이에요.`),
  'js:date-now': () => say(`지금 Date.now() 는 ${Date.now()} 이에요.`), 'js:date-new': () => say(`new Date() 로 봤어요. 지금은 ${new Date().toLocaleString('ko-KR')} 이에요.`),
  'js:set-timeout': () => { say('3초 뒤에 부르라고 맡겼어요. 기다려 보세요.'); setTimeout(() => say('3초가 지나서 불렸어요.'), 3000) },
  'js:set-interval': move([{ opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 1000, { iterations: 3 }),
  'js:event-click': () => say(`딸깍. ${++clicks}번째 click 이에요.`),
  'js:event-dblclick': (h) => { say('한 번으로는 모자라요. 빠르게 두 번 눌러 보세요.'); h.ondblclick = () => { h.ondblclick = null; say('두 번 눌렀어요. 이때 dblclick 이 일어나요.') } },
  'js:console-log': () => { console.log('제목을 눌렀어요. 여기가 콘솔이에요.'); say('콘솔에 한 줄 찍었어요. F12 를 눌러 열어 보세요.') },
  'js:recursion': () => say('재귀를 알려면, 먼저 재귀를 알아야 해요.'),
  'js:make-typing-effect': (h) => each(h, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }], 1600, { easing: 'steps(12)' }),
  'js:element-animate': hop,
  'js:vibrate': (h) => { navigator.vibrate?.(200); each(h, [{ translate: '-2px 0' }, { translate: '2px 0' }], 60, { iterations: 8, direction: 'alternate' }) },
}
/** 제목 놀이가 있는 항목들 */
export const ACTS = Object.keys(TITLE)
export function titleEgg(ref: string): ((e: { currentTarget: HTMLElement }) => void) | undefined {
  const f = Object.hasOwn(TITLE, ref) && TITLE[ref]
  return f ? (e) => { if (!getSelection()?.toString()) f(e.currentTarget) } : undefined // 글을 끌어 고른 것이면 그대로 둬요
}

/** 사이트의 CSS 를 모두 꺼요. 다시 켜는 단추 하나만 맨 위에 둬요 */
export function naked() {
  const sheets = [...document.styleSheets].filter((s) => !s.disabled)
  if (!sheets.length) return // 이미 껐어요
  const dress = document.createElement('button'), off = onMove(() => back())
  const back = () => { sheets.forEach((s) => { s.disabled = false }); dress.remove(); off() }
  sheets.forEach((s) => { s.disabled = true })
  dress.textContent = 'CSS 를 껐어요. 뼈대(HTML)만 남은 모습이에요. 눌러서 다시 입혀 주세요.'
  dress.onclick = back
  document.body.prepend(dress)
  window.scrollTo(0, 0)
  dress.focus()
}

const SECRET = 'ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight KeyB KeyA'
export function hide() {
  let keys: string[] = [], typed = ''
  window.addEventListener('keydown', (e) => {
    keys = [...keys, e.code].slice(-10)
    if (keys.join(' ') === SECRET) naked()
    // 글을 치는 칸 밖에서 h, c, j: 첫 화면의 세 기둥이 차례로 튀어요
    if (e.metaKey || e.ctrlKey || e.altKey || (e.target as Element | null)?.closest?.('input, textarea, select, [contenteditable]')) return
    typed = (typed + e.key.toLowerCase()).slice(-3)
    if (typed === 'hcj' && document.querySelector('.wall')) flash('egg-wave', 1200)
  })
  Object.assign(window, { snow })
  console.log('%cHCJ%c\n콘솔까지 열어 보셨네요. 여기서도 JS 를 연습할 수 있어요.\n%csnow()%c 라고 적고 Enter 를 눌러 보세요.', 'font: 800 28px system-ui', '', 'font-family: monospace; font-weight: 700', '')
}

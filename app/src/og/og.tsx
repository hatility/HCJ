// 링크 미리보기(OG) 그림 한 장(1200 × 630). 사이트에는 실리지 않고, 개발 서버에서 scripts/og.mjs 가 주소마다 찍어 public/og/ 에 둬요.
//  항목: 첫 화면 카드와 같은 그림을 크게 · 묶음: 그림 글자 · 나머지 화면: 진짜 화면을 창에 담아요
//  카카오톡은 위아래를 15px 쯤 잘라 2:1 로 보여 줘요. 그 자리에는 글을 두지 않아요
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import '../app.css'
import './og.css'
import { ALL, byId, loadAll } from '../data'
import { FAMILIES, LANGS, LANG_NAME, LANG_ROLE } from '../data/plan'
import { TEMPLATES } from '../data/samples'
import { PAGES, familyOf, isLang, metaOf, ogOf, parse } from '../lib/pages'
import { Letter, Logo, Picto } from '../ui/Picto'
import { koSpace } from '../ui/bits'
import { Thumb } from '../ui/Pic'
import { paint } from '../Sass'
import { SASS, madeOf, sassById, type SassItem } from '../data/sass'

/** 긴 이름은 한 줄에 들어갈 때까지 글자를 줄여요 */
function Fit({ as: As, children }: { as: 'b' | 'code'; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  useLayoutEffect(() => { const el = ref.current!; for (let s = parseFloat(getComputedStyle(el).fontSize); el.scrollWidth > el.clientWidth && s > 20; s -= 2) el.style.fontSize = `${s}px` })
  return <As ref={ref}>{children}</As>
}

/** Sass 는 분홍 바탕에 S 리본이에요 (공식 로고는 쓰지 않아요). 위의 한 줄이 아래의 CSS 가 돼요. 막히는 곳은 오류 글이 나오고, 목차는 묶음의 기호를 놓아요 */
function Ribbon({ x }: { x?: SassItem }) {
  if (!x) return <ul className="og-keys">{SASS.map((g) => <li key={g.ko}>{g.ch}</li>)}</ul>
  const m = madeOf(x.id), css = m.css.split('\n'), some = (m.made[x.on] ?? []).map((n) => css[n - 1]).filter((l) => l.trim()), cut = Math.min(...some.map((l) => l.search(/\S/)))
  return (
    <div className="og-sass">
      <Fit as="code">{x.scss.split('\n')[x.on - 1].trim()}</Fit>
      <pre data-n={m.err ? 'err' : Math.min(some.length, 4)}>{m.err ? m.err.text : some.map((l, i) => <span key={i}>{paint(l.slice(cut))}</span>)}</pre>
    </div>
  )
}

function Card({ path }: { path: string }) {
  const r = parse(path)
  if (r.page === 'home') {
    return (
      <div className="og og-home">
        <div className="og-wall">{LANGS.map((l) => <div key={l} data-l={l}><Letter l={l} /></div>)}</div>
        <div className="og-title"><Logo size={92} /><b>눈으로 배우는 HTML · CSS · JS 사전</b></div>
      </div>
    )
  }
  const l = isLang(r.page) ? r.page : undefined, f = l && familyOf(l, r.q.get('f')), e = l && r.sub === 'w' ? byId(l, r.arg) : undefined
  if (l && !f && !r.sub) {
    return (
      <div className="og og-lang" data-l={l}>
        <Logo size={56} />
        <Letter l={l} />
        <div><b>{LANG_NAME[l]} 사전</b><p>{LANG_ROLE[l]} 정해요</p><ul>{FAMILIES[l].map((x) => <li key={x.id}><Picto l={l} id={x.id} size={64} /></li>)}</ul></div>
      </div>
    )
  }
  const [name, where] = metaOf(r).title.split(' · ')
  return (
    <div className="og" data-l={l ?? 'none'} data-sub={r.sub || undefined}>
      <div className="og-paper">
        {r.sub === 'sass' ? <><svg className="og-s" viewBox="0 0 1200 422" aria-hidden><path d="M1136 206 C1120 128 984 112 966 192 C948 270 1138 262 1136 342 C1134 436 960 424 872 348" /></svg><Ribbon x={sassById(r.arg)} /></>
          : e ? <div className="daily" data-l={l}><Thumb lang={l!} e={e} big /></div>
          : f ? <Picto l={l!} id={f.id} size={300} />
          : <iframe src={path} title="" data-wide={r.page === 'play' || undefined} />}
      </div>
      <Logo size={56} />
      <div className="og-band">
        <div>{e?.kind === 'make' || e?.kind === 'why' ? <><Fit as="b">{e.name}</Fit><p>{e.ko}</p></> // 만들기의 이름은 '말풍선' 처럼 만드는 것이라, 왜 안 되지? 의 이름은 눈에 보이는 일이라 먼저예요 (ui/bits.tsx 의 Names 처럼)
          : e ? <><Fit as="b">{e.ko}</Fit><Fit as="code">{koSpace(e.name)}</Fit></> : <><Fit as="b">{name}</Fit><p>{f ? `${where} · ${ALL[l!].filter((x) => f.cats.includes(x.cat)).length}개` : where ?? '눈으로 배우는 HTML · CSS · JS 사전'}</p></>}</div>
        {l && <Letter l={l} />}
        {r.sub === 'sass' && <svg className="og-lash" viewBox="0 0 120 120" aria-hidden><path d="M45 52Q36 50 31 42M51 45Q45 39 43 29M60 42Q60 34 63 25M69 45Q75 39 82 34" /></svg>}
      </div>
    </div>
  )
}

const root = createRoot(document.getElementById('root')!)
// 작업대는 빈 화면보다 무엇이든 만들어 둔 모습이 나아요
localStorage.setItem('hcj', JSON.stringify({ theme: 'light', play: TEMPLATES[1].src }))
/** 그림자 DOM 속까지 모든 요소 */
const deep = (at: Document | ShadowRoot | Element): Element[] => [at instanceof Element && at.shadowRoot ? deep(at.shadowRoot) : [], [...at.querySelectorAll('*')].flatMap((el) => [el, ...(el.shadowRoot ? deep(el.shadowRoot) : [])])].flat()
/** 눈에 보이는 것이 차지한 자리 (글자 · 그림 · 칠하거나 테두리를 두른 상자). 칸의 왼쪽 위에서 잰 값이에요 */
function ink(box: Element) {
  const at = box.getBoundingClientRect(), range = document.createRange()
  let [l, t, r, b] = [1e9, 1e9, -1e9, -1e9]
  const add = (q: DOMRect) => {
    const [x, y, x2, y2] = [Math.max(q.left, at.left), Math.max(q.top, at.top), Math.min(q.right, at.right), Math.min(q.bottom, at.bottom)]
    if (x2 - x > 0.5 && y2 - y > 0.5) { l = Math.min(l, x - at.left); t = Math.min(t, y - at.top); r = Math.max(r, x2 - at.left); b = Math.max(b, y2 - at.top) }
  }
  for (const el of [box, ...deep(box)]) {
    const s = getComputedStyle(el)
    if (s.visibility === 'hidden' || s.opacity === '0') continue
    if (el !== box && (el.matches('img, video, audio, svg, canvas, iframe, object, embed, input, button, select, textarea, meter, progress, hr') || s.backgroundImage !== 'none' || !/^rgba.*, 0\)$/.test(s.backgroundColor)
      || s.boxShadow !== 'none' || (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth)) || ['Top', 'Right', 'Bottom', 'Left'].some((k) => parseFloat(s.getPropertyValue(`border-${k.toLowerCase()}-width`))))) add(el.getBoundingClientRect())
    // ::before · ::after 로 덧붙인 글자는 잴 길이 없어서, 그것을 품은 요소의 자리로 쳐요
    if (['::before', '::after'].some((k) => !/^(none|normal|""|-)/.test(getComputedStyle(el, k).content || 'none'))) for (const q of el.getClientRects()) add(q)
    for (const n of [...el.childNodes, ...(el.shadowRoot?.childNodes ?? [])]) if (n instanceof Text && n.data.trim()) { range.selectNodeContents(n); for (const q of range.getClientRects()) add(q) }
  }
  // 하트 · 부채꼴처럼 빈 ::before · ::after 만으로 그린 모양은 그것을 품은 요소의 자리로 쳐요
  if (r < l) for (const el of deep(box)) if (['::before', '::after'].some((k) => getComputedStyle(el, k).content === '""')) add(el.getBoundingClientRect())
  return { l, t, r, b }
}
/** 항목의 그림을 빈자리(1000 × 340)에 꽉 차게 키워요. CSS 는 값 셋을 나란히 또는 위아래로, 글씨가 너무 작아지면 둘만 둬요.
 *  값끼리 견줄 수 있게 배율과 옮긴 거리는 모두 같아요 */
function fit(): string {
  const pic = document.querySelector('.og-paper .card-pic')
  if (!pic) return ''
  const trio = pic.querySelector('.trio'), boxes = [...(trio ?? pic).children] as HTMLElement[], inks = boxes.map(ink)
  let best = { s: 0, n: 1, cols: 1, u: inks[0], rank: 0 }
  for (const [n, cols] of [[1, 1], [2, 2], [2, 1], [3, 3], [3, 1]]) {
    if (n > boxes.length || (n === 1 && boxes.length > 1)) continue
    const some = inks.slice(0, n), rows = n / cols
    const u = { l: Math.min(...some.map((i) => i.l)), t: Math.min(...some.map((i) => i.t)), r: Math.max(...some.map((i) => i.r)), b: Math.max(...some.map((i) => i.b)) }
    const s = Math.min((1000 - 56 * (cols - 1)) / cols / (u.r - u.l), (340 - 28 * (rows - 1)) / rows / (u.b - u.t), trio ? 6 : 4), rank = s * (n === 3 ? 1.35 : 1)
    if (rank > best.rank) best = { s, n, cols, u, rank }
  }
  const { s, n, cols, u } = best, rows = n / cols
  if (!(s > 0)) return '보이는 것이 없어요'
  boxes.forEach((el, i) => {
    if (i >= n) { el.style.display = 'none'; return }
    const at = el.getBoundingClientRect(), w = (1000 + 56) / cols, h = (340 + 28) / rows
    const x = 600 + ((i % cols) - (cols - 1) / 2) * w, y = 211 + (Math.floor(i / cols) - (rows - 1) / 2) * h
    el.dataset.to = `translate(${x - at.left - ((u.l + u.r) / 2) * s}px, ${y - at.top - ((u.t + u.b) / 2) * s}px) scale(${s})`
  })
  for (const el of boxes) { el.style.transformOrigin = '0 0'; el.style.transform = el.dataset.to ?? '' }
  return (u.r - u.l) * s < 120 && (u.b - u.t) * s < 60 ? '그림이 작아요' : ''
}
const frame = () => new Promise((ok) => requestAnimationFrame(() => setTimeout(ok)))
const within = (ms: number, p: Promise<unknown>) => Promise.race([p, new Promise((ok) => setTimeout(ok, ms))])
Object.assign(window, {
  /** 그릴 주소들 (그림을 같이 쓰는 화면은 한 번만) */
  pages: PAGES.filter((p) => ogOf(p) === ogOf(p.split('?f=all')[0]) && PAGES.find((q) => ogOf(q) === ogOf(p)) === p).map((p) => [p, ogOf(p)]),
  /** 그 주소의 그림을 그리고, 글꼴 · 그림 · 영상이 다 올 때까지 기다려요. 눈으로 볼 것이 있으면 한마디를 돌려줘요 */
  async show(path: string) {
    await loadAll() // 그림은 본문(예시 코드 · 무대)으로 그려요
    flushSync(() => root.render(<Card key={path} path={path} />))
    await frame(); await frame()
    // 작은 그림은 화면에 들어온 다음에 그려져요
    for (let i = 0; i < 90 && [...document.querySelectorAll('.og .stage, .og .shot')].some((el) => !el.shadowRoot?.lastElementChild); i++) await frame()
    const view = document.querySelector<HTMLIFrameElement>('.og-paper > iframe')
    if (view) {
      await within(8000, new Promise((ok) => { view.onload = ok }))
      const doc = view.contentDocument!
      const css = doc.createElement('style')
      css.textContent = '.top, .foot, .snack, .sp-step { display: none !important } html { scrollbar-width: none } * { caret-color: transparent !important; animation: none !important }'
      doc.head.append(css)
      await new Promise((ok) => setTimeout(ok, 1600))
      ;(doc.activeElement as HTMLElement | null)?.blur()
      await doc.fonts.ready
    }
    await within(3000, Promise.all(deep(document).map((el) => el instanceof HTMLImageElement ? el.decode().catch(() => 0)
      : el instanceof HTMLVideoElement && el.readyState < 2 ? new Promise((ok) => { el.onloadeddata = el.onerror = ok }) : 0)))
    // 크롬은 영상을 다 읽은 뒤에도 불러오는 중 표시(도는 호)를 잠깐 더 보여 줘요
    if (deep(document).some((el) => el instanceof HTMLVideoElement)) await new Promise((ok) => setTimeout(ok, 1200))
    await document.fonts.ready
    const note = fit()
    await frame(); await frame()
    return note
  },
})

// CSS 무대: 속성 값을 바꾸면 바로 달라지는 작은 화면.
// 그림자 DOM 안에 그려서 사이트의 CSS 와 무대의 CSS 가 서로 섞이지 않아요.
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { CssEntry } from '../types'
import { STAGE_ROOT, stageOf } from '../data/stage'
import { cx } from './bits'

/** 무대의 옅은 상자색은 작게 줄이면 잘 안 보여요. 작은 그림에서만 한 단계 진하게 칠해요 */
const vivid = (code: string) => code.replace(/#dbe1ff/g, '#a3b8f8').replace(/#eef0ff|#f4f5ff/g, '#d3ddfc')
/** 작은 그림 안의 바탕: 가운데에 두고, 넘치는 것은 칸에 맞춰요 */
const SHOT_CSS = `:host { display: grid; grid-template: minmax(0, 1fr) / minmax(0, 1fr); justify-items: center; align-items: center; overflow: hidden; contain: layout paint; }
.stage-root { display: flow-root; width: max-content; max-width: 256px; text-align: left; font-size: 15px; line-height: 1.6; word-break: keep-all; }
.stage-root > :first-child { margin-top: 0; } .stage-root > :last-child { margin-bottom: 0; }
video, audio { max-width: 100%; } dialog[open] { position: static; margin: 0; }
*, *::before, *::after { animation-play-state: paused !important; transition: none !important; }`
/** 목차의 작은 그림: HTML 예시를 칸에 맞춰 가운데에 그려요. 화면 가까이 왔을 때 한 번만 그려요. 스크립트는 돌지 않아요.
 *  스크립트가 있어야 보이는 예시라 아무것도 안 그려지면 children(코드)을 대신 보여 줘요 */
export function Shot({ html, css = '', children }: { html: string; css?: string; children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null)
  const [blank, setBlank] = useState(false)
  useEffect(() => {
    const el = host.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const root = el.shadowRoot ?? el.attachShadow({ mode: 'open' })
      // 영상 · 소리는 첫 장면까지만 받고 저절로 틀지 않아요. 누르면 하는 일(onclick …)과 스크립트 · 다른 파일(<link>)은 그림에 쓸모가 없으니 떼요
      const code = vivid(`<style>${STAGE_ROOT}\n${SHOT_CSS}\n${css}</style><div class="stage-root">${html.replace(/\s(autoplay|autofocus|on[a-z]+=("[^"]*"|'[^']*'))(?=[\s/>])/g, '').replace(/<link\b[^>]*>|<script\b[\s\S]*?<\/script>/g, '').replace(/<(video|audio)\b/g, '<$1 preload="metadata"')}</div>`)
      // innerHTML 은 <template shadowrootmode> 를 그리지 않아요. 옛 브라우저에는 setHTMLUnsafe 가 없어요
      if (root.setHTMLUnsafe) root.setHTMLUnsafe(code); else root.innerHTML = code
      const page = root.lastElementChild as HTMLElement
      if (page.offsetHeight < 8) return setBlank(true)
      // 작은 것(단추 하나)은 그대로(큰 카드에서는 조금 크게), 큰 것은 반까지 줄여요. 그래도 길면 위쪽부터 보여 줘요.
      // zoom 으로 줄이면 스크롤바 폭은 안 줄어서 <textarea> 가 칸을 넘어요. 그래서 그린 다음에 줄이는 scale 을 써요
      const k = Math.max(0.5, Math.min(Math.max(1, el.clientHeight / 140), (el.clientWidth - 28) / page.scrollWidth, (el.clientHeight - 24) / page.offsetHeight))
      page.style.scale = String(k)
      if (page.offsetHeight * k > el.clientHeight - 20) page.style.cssText += '; align-self: start; margin-top: 14px; transform-origin: top'
    }, { rootMargin: '400px' })
    io.observe(el)
    return () => io.disconnect()
  }, [html, css])
  return blank ? <>{children}</> : <div ref={host} className="shot" aria-hidden="true" {...{ inert: '' }} />
}

export function Stage({ entry, value, className, lazy, still }: {
  entry: CssEntry
  value: string
  className?: string
  /** 화면 가까이 왔을 때 그려요 (목록의 작은 그림) */
  lazy?: boolean
  /** 움직임을 멈춰 둬요 (목록에서는 여러 개가 한꺼번에 움직이지 않게) */
  still?: boolean
}) {
  const host = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(!lazy)
  const st = useMemo(() => stageOf(entry.demo!), [entry])
  const prop = entry.demo!.prop ?? entry.name

  useEffect(() => {
    if (seen) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { rootMargin: '400px' })
    io.observe(host.current!)
    return () => io.disconnect()
  }, [seen])

  useEffect(() => {
    if (!seen) return
    const el = host.current!
    const root = el.shadowRoot ?? el.attachShadow({ mode: 'open' })
    // 작은 그림(still)은 움직임을 멈춰요
    const thumb = still ? '\n*, *::before, *::after { animation-play-state: paused !important; transition: none !important; }' : ''
    const code = `<style>${STAGE_ROOT}\n${st.css}${thumb}</style><div class="stage-root">${st.html}</div>`
    root.innerHTML = still ? vivid(code) : code
    const pseudo = entry.demo!.pseudo
    root.querySelectorAll<HTMLElement>(st.target).forEach((t) => { if (st.base) t.style.cssText = st.base })
    if (pseudo) {
      // 가상 요소에는 style 을 줄 수 없어서 규칙을 하나 더해요. 사용자가 적은 값이 HTML 로 읽히지 않게 textContent 로 넣어요
      const rule = document.createElement('style')
      rule.textContent = `${st.target}${pseudo} { ${prop}: ${value.replace(/[{}<>]/g, '')}; }`
      root.appendChild(rule)
    } else {
      // 값은 글로 이어 붙이지 않고 style 에 넣어요. 틀린 값은 브라우저가 알아서 버려요
      root.querySelectorAll<HTMLElement>(st.target).forEach((t) => t.style.setProperty(prop, value))
    }
    // 작은 그림은 줄여서 그려요. 나란히 놓인 값끼리 견줄 수 있게 배율은 셋뿐이에요: 칸에 들어가는 것 가운데 가장 큰 것
    if (still) { const page = root.querySelector<HTMLElement>('.stage-root')!; page.style.maxWidth = 'none'; page.style.zoom = String([0.72, 0.44].find((z) => page.scrollWidth * z <= el.clientWidth - 8) ?? 0.32) }
  }, [seen, st, prop, value, still, entry])

  // 무대 안의 #링크를 누르면 사이트의 주소가 바뀌어 다른 화면으로 가 버려요. 주소는 그대로 두고 무대 안에서 그 자리로 굴려요
  useEffect(() => {
    const root = host.current?.shadowRoot
    if (!root || !seen) return
    const onClick = (e: Event) => stageLink(e, root)
    root.addEventListener('click', onClick)
    return () => root.removeEventListener('click', onClick)
  }, [seen])

  // 목록의 작은 그림(still)은 만질 수 없게(inert) 하고 화면 낭독기에서도 숨겨요. 큰 무대는 안의 입력 칸 · 단추를 쓸 수 있는 이름 붙은 묶음이에요
  return still
    ? <div ref={host} className={cx('stage', className)} aria-hidden="true" {...{ inert: '' }} />
    : <div ref={host} className={cx('stage', className)} role="group" aria-label={`${entry.name} 무대`} />
}
/** 그 값이 그 속성에 쓸 수 있는 값인지 */
export const validValue = (entry: CssEntry, value: string) => { try { return CSS.supports(entry.demo?.prop ?? entry.name, value) } catch { return false } }

/** 무대 안 링크 누르기: 사이트 주소를 바꾸지 않고, #id 면 무대 안의 그 요소로 굴려요 (스크롤 상자의 scroll-behavior 를 따라요) */
export function stageLink(e: Event, root: ShadowRoot) {
  const a = (e.target as Element | null)?.closest?.('a[href]')
  if (!a) return
  e.preventDefault()
  const href = a.getAttribute('href') || ''
  if (!href.startsWith('#') || href.length < 2) return
  const to = root.getElementById(decodeURIComponent(href.slice(1)))
  if (!to) return
  // 가장 가까운 스크롤 상자를 찾아 그 안에서만 굴려요 (페이지는 그대로)
  let box = to.parentElement
  while (box && box.scrollHeight <= box.clientHeight + 1 && box.scrollWidth <= box.clientWidth + 1) box = box.parentElement
  if (!box) return
  const smooth = getComputedStyle(box).scrollBehavior === 'smooth'
  const b = box.getBoundingClientRect(), t = to.getBoundingClientRect()
  box.scrollTo({ top: box.scrollTop + t.top - b.top, left: box.scrollLeft + t.left - b.left, behavior: smooth ? 'smooth' : 'auto' })
}

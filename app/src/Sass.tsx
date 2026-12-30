// Sass: 왼쪽에 Sass, 오른쪽에 그것이 만든 CSS 와 결과. Sass 한 줄을 가리키면 그 줄이 만든 CSS 가 같이 켜져요.
// 브라우저는 Sass 를 몰라서, 나온 CSS 는 미리 만들어 둔 것이에요 (data/sass-css.json). 고쳐 보는 것은 작업대에서 CSS 로 해요.
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type SyntheticEvent } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import { cssById, entryHref } from './data'
import { SASS, SASS_ALL, madeOf, sassById, sassHref, type SassItem } from './data/sass'
import { go, openInPlay, swap, type Route } from './lib/route'
import { setPrefs, usePrefs } from './lib/store'
import { tidy } from './lib/prose'
import { CopyBtn, Prose, cx, koSpace, nameText } from './ui/bits'

// 편집기의 문법 분석기에는 Sass 가 없어서, 한 줄씩 보고 칠해요. 두 칸의 색이 같게 나온 CSS 도 이것으로 칠해요
const PART = /(\/\/.*|\/\*.*?\*\/)|("[^"]*")|(@[\w-]+|![a-z]+|\b(?:in|from|through|as|with)\b(?= ))|(#\{|[{}();:,])|(\$[\w-]+)|(#[0-9a-f]{3,8}\b|-?\b\d[\d.]*(?:px|%|em)?)|([.%][a-zA-Z][\w-]*(?![\w-]*\()|&[\w.-]*|^\s*(?:b|small)\b)|((?:--)?[a-z][\w-]*)(?=:)/g
const HUE = ['comment', 'string', 'keyword', 'punctuation', 'macroName', 'number', 'typeName', 'propertyName']
function paint(line: string) {
  const out = []
  let at = 0
  for (const m of line.matchAll(PART)) {
    out.push(line.slice(at, m.index), <span key={m.index} className={`tok-${HUE[m.slice(1).findIndex((x) => x !== undefined)]}`}>{koSpace(m[0])}</span>)
    at = m.index + m[0].length
  }
  return [...out, line.slice(at) || (at ? '' : ' ')]
}

/** 결과 화면. 사이트의 CSS 와 섞이지 않게 그림자 DOM 안에 그려요 */
function Shown({ x, css }: { x: SassItem; css: string }) {
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = host.current!.shadowRoot ?? host.current!.attachShadow({ mode: 'open' })
    root.innerHTML = `<style>:host { color: #15181d; font-size: 16px; line-height: 1.6; word-break: keep-all; }\n${x.base}\n${css}</style>${x.html}`
  }, [x, css])
  return <div className="stage"><div ref={host} /></div>
}

/** 켜진 줄: Sass 의 줄들과 CSS 의 줄들 (1부터) */
interface Lit { s: number[]; c: number[] }

function Item({ x }: { x: SassItem }) {
  const m = madeOf(x.id), src = x.scss.split('\n'), css = m.css.split('\n')
  const ofSass = (n: number): Lit => ({ s: [n], c: m.made[n] ?? [] })
  const [lit, setLit] = useState<Lit>(() => ofSass(x.on))
  const box = useRef<HTMLDivElement>(null)
  const can = src.flatMap((l, i) => (/^\s*\}?\s*$/.test(l) ? [] : [i + 1])) // 빈 줄과 닫는 괄호는 고르지 않아요
  const point = (e: SyntheticEvent) => {
    const ln = (e.target as Element).closest<HTMLElement>('[data-s], [data-c]')
    if (!ln || m.err) return
    const s = Number(ln.dataset.s), c = Number(ln.dataset.c)
    if (s) { if (can.includes(s)) setLit(ofSass(s)) } else if (m.from[c - 1]?.length) setLit({ s: m.from[c - 1], c: [c] })
  }
  const keyed = useRef(false)
  const step = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0
    if (!d || m.err || e.metaKey || e.ctrlKey || e.altKey) return
    e.preventDefault()
    const now = lit.s[0], to = d > 0 ? can.find((n) => n > now) : can.findLast((n) => n < now)
    if (to) { keyed.current = true; setLit(ofSass(to)) }
  }
  // 낮은 화면에서 화살표로 옮긴 줄이 가려져 있으면 보이게 굴려요
  useEffect(() => { if (keyed.current) box.current?.querySelector('.hit')?.scrollIntoView({ block: 'nearest' }); keyed.current = false }, [lit])
  const to = cssById(x.to)!
  const none = !m.err && !lit.c.length
  return (
    <>
      <h3>{x.ko} <code>{nameText(x.code)}</code></h3>
      <p className="sp-line"><Prose text={x.line} /></p>
      <div className={cx('sp-box', m.err && 'err')} ref={box} onPointerOver={point} onClick={point}>
        <div className="sp-pane">
          <div className="sp-h"><b>Sass</b>{x.files && <small>main.scss</small>}<CopyBtn text={x.scss} label="Sass 복사" /></div>
          <pre className="pre" role="group" tabIndex={0} aria-label={m.err ? 'Sass 코드' : 'Sass 코드. 위아래 화살표로 줄을 골라요'} onKeyDown={step}><code>
            {src.map((l, i) => <span key={i} data-s={i + 1} className={cx('sp-ln', lit.s.includes(i + 1) && 'hit')}>{paint(l)}</span>)}
          </code></pre>
          {x.files?.map(([name, code]) => <p key={name} className="sp-file"><small>{name}</small><code>{paint(code)}</code></p>)}
        </div>
        {m.err ? <div className="sp-pane"><div className="sp-h"><b>나온 오류</b></div><p className="sp-err"><b>{m.err.text}</b><span>{m.err.line}번째 줄</span></p></div> : (
          <div className="sp-pane">
            <div className="sp-h"><b>나온 CSS</b>{none && <small>이 줄은 CSS 를 만들지 않아요</small>}
              <CopyBtn text={m.css} label="CSS 복사" />
              <button type="button" className="icon-btn sm" aria-label="작업대에서 고쳐 보기" title="작업대에서 고쳐 보기" onClick={() => openInPlay({ html: x.html, css: `/* 바탕 꾸밈 */\n${x.base}\n\n/* Sass 가 만든 CSS */\n${m.css}` }, `Sass ${x.ko}`, 'css')}><ExternalLink size={16} aria-hidden /></button>
            </div>
            <pre className="pre" role="group" tabIndex={0} aria-label="나온 CSS"><code>
              {css.map((l, i) => <span key={i} data-c={i + 1} className={cx('sp-ln', lit.c.includes(i + 1) && 'hit')}>{paint(l)}</span>)}
            </code></pre>
            <p className="sr" role="status">{keyed.current ? `${lit.s[0]}번째 줄. ` + (none ? '이 줄은 CSS 를 만들지 않아요' : lit.c.map((n) => css[n - 1].trim()).join(' ')) : ''}</p>
          </div>
        )}
        {x.html && <Shown x={x} css={m.css} />}
      </div>
      <p className="sp-now"><b>{m.err || x.id.startsWith('raw-') ? '이렇게 고쳐요' : '요즘 CSS 로는'}</b> <Prose text={x.now} /> <a className="link" href={entryHref('css', to.id)}>{to.ko}</a></p>
    </>
  )
}

export function Sass({ r }: { r: Route }) {
  const all = usePrefs((p) => p.sass) === 'all'
  // 쭉 볼 때 지금 화면에 있는 것 (굴리면 바뀌어요)
  const [seen, setSeen] = useState(SASS_ALL[0].id)
  const cur = (all ? sassById(seen) : sassById(r.arg)) ?? SASS_ALL[0], at = SASS_ALL.indexOf(cur)
  const nav = useRef<HTMLElement>(null)
  // 초점도 같이 옮겨야 Tab 이 거기서 이어져요
  const jump = (id: string) => { const el = document.getElementById(id); el?.scrollIntoView({ block: 'start' }); el?.focus({ preventScroll: true }) }
  // 보는 방법을 바꾸면 전에 적어 둔 자리(r.y)는 쪽의 길이가 달라져서 맞지 않아요
  const flipped = useRef(false)

  // 쭉 볼 때 주소에 이름이 있으면 그 자리로 가요. 화면이 바뀌면 맨 위로 올리는 것(App.tsx) 다음에 해야 해서 한 박자 늦춰요. 뒤로 가기로 왔으면 보던 자리를 되돌리니 그대로 둬요 (보는 방법을 바꿨으면 그 자리가 맞지 않아서 여기서 옮겨요)
  useEffect(() => {
    const stale = flipped.current && r.y !== undefined
    if (all ? !r.arg || (r.y !== undefined && !stale) : !stale) return
    const t = requestAnimationFrame(() => (all ? jump(r.arg) : scrollTo(0, 0)))
    return () => cancelAnimationFrame(t)
  }, [all, r])
  useEffect(() => {
    if (!all) return
    const spy = () => {
      const line = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--top')) + 120
      const end = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      const past = SASS_ALL.filter((x) => (document.getElementById(x.id)?.getBoundingClientRect().top ?? 1e9) < line)
      setSeen((end ? SASS_ALL.at(-1)! : past.at(-1) ?? SASS_ALL[0]).id)
    }
    spy()
    window.addEventListener('scroll', spy, { passive: true })
    return () => window.removeEventListener('scroll', spy)
  }, [all])
  // 왼쪽 목록도 지금 것이 보이게 굴려요 (페이지는 그대로 둬요)
  useLayoutEffect(() => {
    const box = nav.current, a = box?.querySelector<HTMLElement>('[aria-current]')
    if (!box || !a) return
    const n = box.getBoundingClientRect(), t = a.getBoundingClientRect(), end = Math.min(n.bottom, innerHeight)
    if (t.top < n.top + 40 || t.bottom > end - 40) box.scrollTop += t.top - (n.top + end) / 2
  }, [cur])

  const open = (id: string) => (all && r.arg === id ? jump(id) : go(sassHref(id)))
  /** 보는 방법을 바꿔도 보던 것이 그대로예요 */
  const show = (sass: 'one' | 'all') => { if (r.arg || at) swap(sassHref(cur.id)); flipped.current = true; setPrefs({ sass }) }
  const Step = ({ x, next }: { x?: SassItem; next?: boolean }) => x ? <a className={next ? 'next' : 'prev'} href={sassHref(x.id)}>{!next && <ChevronLeft size={18} aria-hidden />}<span><small>{next ? '다음' : '이전'}</small>{x.ko}</span>{next && <ChevronRight size={18} aria-hidden />}</a> : null

  return (
    <div className={cx('sass', all ? 'all' : 'one')}>
      <header className="sass-top">
        <div>
          <h2>Sass</h2>
          <p>{tidy('CSS 를 대신 적어 주는 말이에요. 브라우저는 Sass 를 몰라서, 도구가 바꿔 준 CSS 를 읽어요. Sass 줄을 가리키거나 누르면 그 줄이 만든 CSS 가 같이 켜져요.')}</p>
        </div>
        <div className="seg" role="group" aria-label="보는 방법">
          <button type="button" aria-pressed={!all} onClick={() => show('one')}>하나씩</button>
          <button type="button" aria-pressed={all} onClick={() => show('all')}>쭉</button>
        </div>
      </header>
      <nav className="sass-nav" aria-label="Sass 목록" ref={nav}>
        {SASS.map((g) => (
          <section key={g.ko}>
            <b>{g.ko}</b>
            <ul>{g.items.map((x) => <li key={x.id}><a href={sassHref(x.id)} aria-current={x === cur ? 'true' : undefined} onClick={(e) => { if (all && r.arg === x.id) { e.preventDefault(); jump(x.id) } }}>{x.ko}<code>{nameText(x.code)}</code></a></li>)}</ul>
          </section>
        ))}
      </nav>
      <div className="sass-pick">
        <select className="select" aria-label="볼 것 고르기" value={cur.id} onChange={(e) => open(e.target.value)}>
          {SASS.map((g) => <optgroup key={g.ko} label={g.ko}>{g.items.map((x) => <option key={x.id} value={x.id}>{x.ko} ({x.code})</option>)}</optgroup>)}
        </select>
        <span className="muted tnum">{at + 1} / {SASS_ALL.length}</span>
      </div>
      <div className="sass-main" id="doc" tabIndex={-1}>
        {all ? SASS_ALL.map((x) => <section key={x.id} id={x.id} className="sp" tabIndex={-1}><Item x={x} /></section>)
          : <><article className="sp" key={cur.id} tabIndex={-1}><Item x={cur} /></article><nav className="sp-step" aria-label="이전과 다음"><Step x={SASS_ALL[at - 1]} /><Step x={SASS_ALL[at + 1]} next /></nav></>}
      </div>
    </div>
  )
}

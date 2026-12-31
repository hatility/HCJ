// Sass (/css/sass): CSS 안의 작은 사전이에요. 목차 → 항목 한 쪽씩, 다른 사전과 같은 틀(ui/dict.tsx)을 써요.
// 항목은 결과 무대 · 차례대로 누르는 설명 · Sass 와 그것이 만든 CSS 예요. 설명이나 줄을 누르면 그 줄이 만든 CSS 가 같이 켜져요.
// 브라우저는 Sass 를 몰라서, 나온 CSS 는 미리 만들어 둔 것이에요 (data/sass-css.json). 고쳐 보는 것은 작업대에서 CSS 로 해요.
import { Fragment, useEffect, useRef, useState, type KeyboardEvent, type SyntheticEvent } from 'react'
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink, Link2, Search } from 'lucide-react'
import { cssById, entryHref } from './data'
import { SASS, SASS_ALL, findSass, madeOf, sassById, sassHref, type SassItem } from './data/sass'
import { keepList, openInPlay, type Route } from './lib/route'
import { setPrefs } from './lib/store'
import { tidy } from './lib/prose'
import { CopyBtn, Empty, Names, Prose, copyText, cx, koSpace, useView } from './ui/bits'
import { DictRows, openRow } from './ui/dict'
import { DocLayout } from './ui/DocLayout'
import { Letter } from './ui/Picto'

// 편집기의 문법 분석기에는 Sass 가 없어서, 한 줄씩 보고 칠해요. 두 칸의 색이 같게 나온 CSS 도 이것으로 칠해요
const PART = /(\/\/.*|\/\*.*?\*\/)|("[^"]*")|(@[\w-]+|![a-z]+|\b(?:in|from|through|to|as|with|using|and|or|not)\b(?= ))|(#\{|[{}();:,])|(\$[\w-]+)|(#[0-9a-f]{3,8}\b|-?\b\d[\d.]*(?:px|r?em|fr|deg|s|%)?)|([.%][a-zA-Z][\w-]*(?![\w-]*\()|&[\w.-]*|^\s*(?:b|small)\b)|((?:--)?[a-z][\w-]*)(?=:)/g
const HUE = ['comment', 'string', 'keyword', 'punctuation', 'macroName', 'number', 'typeName', 'propertyName']
export function paint(line: string) {
  const out = []
  let at = 0
  for (const m of line.matchAll(PART)) {
    out.push(line.slice(at, m.index), <span key={m.index} className={`tok-${HUE[m.slice(1).findIndex((x) => x !== undefined)]}`}>{koSpace(m[0])}</span>)
    at = m.index + m[0].length
  }
  return [...out, line.slice(at) || (at ? '' : ' ')]
}
/** 묶음 이름으로 만든 id. id 에는 빈칸을 쓸 수 없어요 */
const idOf = (ko: string) => ko.replace(/ /g, '-')

const lineOf = (x: SassItem, n: number) => x.scss.split('\n')[n - 1].trim()

/** 결과 화면. 사이트의 CSS 와 섞이지 않게 그림자 DOM 안에 그려요. still: 카드 안이라 만질 수 없어요 */
function Shown({ x, still }: { x: SassItem; still?: boolean }) {
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = host.current!, root = el.shadowRoot ?? el.attachShadow({ mode: 'open' })
    el.inert = !!still
    // 그림자 DOM 의 맨 위는 :root 가 아니라 :host 예요
    root.innerHTML = `<style>:host { color: #15181d; font-size: 16px; line-height: 1.6; word-break: keep-all; }\n${x.base}\n${madeOf(x.id).css.replaceAll(':root', ':host')}</style>${x.html}`
    // 카드에서는 칸을 넘지 않을 만큼만 줄여요
    const box = el.parentElement!
    if (still) el.style.scale = `${Math.min(0.72, (box.clientHeight - 16) / el.offsetHeight, (box.clientWidth - 16) / el.offsetWidth)}`
  }, [x, still])
  return <div className={cx('stage', !still && 'big')}><div ref={host} /></div>
}

/** 켜진 줄: Sass 의 줄들과 CSS 의 줄들 (1부터) */
interface Lit { s: number[]; c: number[] }

function Detail({ x }: { x: SassItem }) {
  const m = madeOf(x.id), src = x.scss.split('\n'), css = m.css.split('\n'), fixed = x.fix?.split('\n') ?? []
  const ofSass = (n: number): Lit => ({ s: [n], c: m.made[n] ?? [] })
  const [lit, setLit] = useState<Lit>(() => ofSass(x.on))
  const box = useRef<HTMLDivElement>(null)
  const can = src.flatMap((l, i) => (/^\s*[)}]?;?\s*$/.test(l) ? [] : [i + 1])) // 빈 줄과 닫는 괄호는 고르지 않아요
  const point = (e: SyntheticEvent) => {
    const ln = (e.target as Element).closest<HTMLElement>('[data-s], [data-c]')
    if (!ln || getSelection()?.toString()) return // 글을 끌어 고르는 중이면 그대로 둬요
    const s = Number(ln.dataset.s), c = Number(ln.dataset.c)
    if (s) { if (can.includes(s)) setLit(ofSass(s)) } else if (m.from[c - 1]?.length) setLit({ s: m.from[c - 1], c: [c] })
  }
  const keyed = useRef(false)
  const step = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0
    if (!d || e.metaKey || e.ctrlKey || e.altKey) return
    e.preventDefault()
    const now = lit.s[0], to = d > 0 ? can.find((n) => n > now) : can.findLast((n) => n < now)
    if (to) { keyed.current = true; setLit(ofSass(to)) }
  }
  // 낮은 화면에서 화살표로 옮긴 줄이 가려져 있으면 보이게 굴려요
  useEffect(() => { if (keyed.current) box.current?.querySelector('.hit')?.scrollIntoView({ block: 'nearest' }); keyed.current = false }, [lit])
  const to = cssById(x.to)!, at = SASS_ALL.indexOf(x)
  const none = !m.err && !lit.c.length
  const Step = ({ x, next }: { x?: SassItem; next?: boolean }) => x ? <a className={next ? 'next' : 'prev'} href={sassHref(x.id)}>{!next && <ChevronLeft size={18} aria-hidden />}<span><small>{next ? '다음' : '이전'}</small>{x.ko}</span>{next && <ChevronRight size={18} aria-hidden />}</a> : null
  return (
    <article className="detail" tabIndex={-1} aria-labelledby="dh">
      <header className="dh" data-l="css">
        <div className="dh-top">
          <a className="icon-btn dh-back" href="/css/sass" onClick={keepList} aria-label="목록으로"><ArrowLeft size={18} aria-hidden /></a>
          <p className="dh-path"><a href="/css">CSS</a><span aria-hidden> / </span><a href="/css/sass">Sass</a></p>
          <div className="dh-acts"><button type="button" className="icon-btn" aria-label="이 항목의 주소 복사" title="주소 복사" onClick={() => void copyText(location.href, '이 항목의 주소를 복사했어요.')}><Link2 size={18} aria-hidden /></button></div>
        </div>
        <h2 className="dh-title" id="dh"><Names e={x} /></h2>
      </header>
      <p className="lead"><Prose text={x.line} /></p>
      <section className="sec">
        <h3>한 줄씩 <small>누르면 그 줄이 아래 코드에서 켜져요</small></h3>
        <div className="demo sass-demo">
          {m.err ? <div className="sp-err"><small>{x.id.startsWith('warn-') ? '이런 경고가 나와요' : '이런 오류가 나와요'}</small><b>{m.err.text}</b><span>{m.err.line}번째 줄</span></div> : <Shown x={x} />}
          <div className="demo-side"><div className="vals" role="group" aria-label="차례대로 보기">
            {x.steps.map(([n, text]) => <button key={n} type="button" className="val" aria-pressed={lit.s.length === 1 && lit.s[0] === n} onClick={() => setLit(ofSass(n))}><code>{lineOf(x, n)}</code><span><Prose text={text} /></span></button>)}
          </div></div>
          <div className={cx('sp-box', m.err && 'err')} ref={box} onClick={point}>
            <div className="sp-pane">
              <div className="sp-h"><b>Sass</b>{x.files && <small>main.scss</small>}<CopyBtn text={x.scss} label="Sass 복사" /></div>
              <pre className="pre" role="group" tabIndex={0} aria-label="Sass 코드. 위아래 화살표로 줄을 골라요" onKeyDown={step}><code>
                {src.map((l, i) => <span key={i} data-s={i + 1} className={cx('sp-ln', lit.s.includes(i + 1) && 'hit')}>{paint(l)}</span>)}
              </code></pre>
              {x.files?.map(([name, code]) => <p key={name} className="sp-file"><small>{name}</small><code>{code.split('\n').map((l, i) => <Fragment key={i}>{i > 0 && '\n'}{paint(l)}</Fragment>)}</code></p>)}
            </div>
            {m.err ? (
              <div className="sp-pane">
                <div className="sp-h"><b>고친 Sass</b><CopyBtn text={x.fix!} label="고친 Sass 복사" /></div>
                <pre className="pre" role="group" tabIndex={0} aria-label="고친 Sass"><code>
                  {fixed.map((l, i) => <span key={i} className={cx('sp-ln', l.trim() && !src.includes(l) && 'new')}>{paint(l)}</span>)}
                </code></pre>
              </div>
            ) : (
              <div className="sp-pane">
                <div className="sp-h"><b>나온 CSS</b>{none && <small>이 줄은 CSS 를 만들지 않아요</small>}<CopyBtn text={m.css} label="CSS 복사" /></div>
                <pre className="pre" role="group" tabIndex={0} aria-label="나온 CSS"><code>
                  {css.map((l, i) => <span key={i} data-c={i + 1} className={cx('sp-ln', lit.c.includes(i + 1) && 'hit')}>{paint(l)}</span>)}
                </code></pre>
              </div>
            )}
            <p className="sr" role="status">{keyed.current ? `${lit.s[0]}번째 줄. ` + (m.err ? lineOf(x, lit.s[0]) : none ? '이 줄은 CSS 를 만들지 않아요' : lit.c.map((n) => css[n - 1].trim()).join(' ')) : ''}</p>
          </div>
        </div>
        {!m.err && <button type="button" className="btn sm text" onClick={() => openInPlay({ html: x.html!, css: `/* 바탕 꾸밈 */\n${x.base}\n\n/* Sass 가 만든 CSS */\n${m.css}` }, `Sass ${x.ko}`, 'css')}>작업대에서 열기 <ExternalLink size={14} aria-hidden /></button>}
      </section>
      <section className="sec">
        <h3>{/^(err|warn|raw)-/.test(x.id) ? '이렇게 고쳐요' : '요즘 CSS 로는'}</h3>
        <p className="sp-now"><Prose text={x.now} /></p>
        <ul className="sees"><li><a className="see" href={entryHref('css', to.id)}><Names e={to} /></a></li></ul>
      </section>
      <nav className="sp-step" aria-label="이전과 다음"><Step x={SASS_ALL[at - 1]} /><Step x={SASS_ALL[at + 1]} next /></nav>
    </article>
  )
}

const Card = ({ x }: { x: SassItem }) => {
  const { err } = madeOf(x.id)
  return <a className="card" data-l="css" href={sassHref(x.id)}><div className="card-pic sass-pic"><code>{paint(lineOf(x, x.on))}</code>{err ? <p>{err.text}</p> : <Shown x={x} still />}</div><Names e={x} /></a>
}

export function Sass({ r }: { r: Route }) {
  const [q, setQ] = useState(''), view = useView()
  const x = sassById(r.arg), searching = !!q.trim()
  // 여기서는 Sass 안에서만 찾아요. 앞에 sass 를 붙이면 흔한 말도 모두 찾아 줘요
  const list = searching ? findSass(`sass ${q}`).top : SASS_ALL
  const groups = searching ? [{ cat: '', items: list }] : SASS.map((g) => ({ cat: g.ko, items: g.items }))
  const find = (className?: string) => (
    <label className={cx('search', className)}>
      <span className="sr">Sass 에서 찾기</span>
      <Search size={18} aria-hidden />
      <input className="input" type="search" value={q} placeholder="하고 싶은 일로 찾기" onChange={(e) => setQ(e.target.value)} />
    </label>
  )
  if (x) return <DocLayout label="Sass 목차" main={<Detail key={x.id} x={x} />}
    index={<><div className="index-head">{find()}<div className="index-opts"><span className="muted" aria-live="polite">{searching ? '찾은 것 ' : 'Sass '}{list.length}개</span></div></div><DictRows d={{ list, groups }} lang="css" current={x.id} href={sassHref} /></>} />
  return (
    <div className="contents" id="doc" tabIndex={-1} data-l="css">
      <div className="band">
        <div className="band-in"><Letter l="css" /><p><b>Sass</b>CSS 를 대신 적어 줘요</p>{find()}</div>
      </div>
      <nav className="fams sass-fams" aria-label="묶음">
        {SASS.map((g) => <a key={g.ko} className="tile" href={`#${idOf(g.ko)}`} onClick={(e) => { e.preventDefault(); setQ(''); requestAnimationFrame(() => { const h = document.getElementById(idOf(g.ko)); h?.scrollIntoView({ block: 'start' }); h?.focus({ preventScroll: true }) }) }}><code aria-hidden>{g.ch}</code><b>{g.ko}</b></a>)}
      </nav>
      <div className="shelf">
        <div className="shelf-h">
          <h2>{searching ? '찾은 것' : '모든 항목'}</h2>
          <small aria-live="polite">{list.length}개</small>
          <div className="seg" role="group" aria-label="보는 모양">
            <button type="button" aria-pressed={view === 'grid'} onClick={() => setPrefs({ view: 'grid' })}>그림</button>
            <button type="button" aria-pressed={view === 'list'} onClick={() => setPrefs({ view: 'list' })}>표</button>
          </div>
        </div>
        {!searching && <p className="shelf-hint">{tidy('브라우저는 Sass 를 몰라요. 도구가 CSS 로 바꿔 준 것을 읽어요. 그래서 무엇을 적으면 어떤 CSS 가 나오는지 같이 봐요.')}</p>}
        {groups.map((g) => (
          <section key={g.cat}>
            {g.cat && <h3 id={idOf(g.cat)} tabIndex={-1}>{g.cat}<small>{SASS.find((s) => s.ko === g.cat)!.hint}</small></h3>}
            {view === 'grid'
              ? <ul className="cards">{g.items.map((e) => <li key={e.id}><Card x={e} /></li>)}</ul>
              : <div className="tbl-wrap flat"><table className="tbl">
                  <thead><tr><th>이름</th><th>풀이</th></tr></thead>
                  <tbody>{g.items.map((e) => <tr key={e.id} className="trow" onClick={(ev) => openRow(ev, sassHref(e.id))}><td><a className="see" href={sassHref(e.id)}><Names e={e} /></a></td><td><Prose text={e.line} /></td></tr>)}</tbody>
                </table></div>}
          </section>
        ))}
        {!list.length && <Empty title="찾는 것이 없어요">다른 낱말로 찾아보세요. ‘변수’, ‘되풀이’처럼 하고 싶은 일로 찾아도 돼요.</Empty>}
      </div>
    </div>
  )
}

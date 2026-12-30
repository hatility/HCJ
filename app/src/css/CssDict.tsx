// CSS 사전: CSS 는 눈으로 봐야 이해되니 '무대'를 앞에 둬요.
//  - 목차: 속성마다 작은 무대가 든 그림 카드 (입문) 또는 초깃값 · 상속이 보이는 표 (전문)
//  - 항목: 큰 무대에서 값을 누르거나 직접 적으면 바로 바뀌어요. 선택자는 고른 요소를 칠해 보여 줘요
import { useEffect, useMemo, useRef, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import type { CssEntry, Src } from '../types'
import { CSS, cssById, entryHref } from '../data'
import { STAGE_ROOT, demoRule, demoSrc } from '../data/stage'
import { siteFiles, withBase } from '../lib/run'
import { openInPlay } from '../lib/route'
import { noteRecent, refOf } from '../lib/store'
import { specificity, specText, validSelector } from '../lib/spec'
import { Contents, DetailHead, DictHead, DictRows, More, Tips, VsTable, useDict } from '../ui/dict'
import { DocLayout } from '../ui/DocLayout'
import { Badge, Prose, Related, useLevel } from '../ui/bits'
import { SEL_CSS, Stage, selRule, stageLink, validValue } from '../ui/Stage'
import { Try } from '../ui/Try'
import { Why, useSwap } from '../ui/Why'
import { Pre } from '../ui/Pre'

const KIND_NAME: Partial<Record<CssEntry['kind'], string>> = { prop: '속성', val: '값', sel: '선택자', unit: '단위', fn: '함수 · 값', at: '@규칙', idea: '개념', why: '왜 안 되지?', vs: '헷갈리는 짝' }

export function CssDict({ id }: { id: string }) {
  const d = useDict<CssEntry>('css')
  const entry = id ? cssById(id) : undefined
  useEffect(() => { if (entry) noteRecent(refOf('css', entry.id)) }, [entry])
  if (!entry) return (
    <Contents d={d} lang="css" placeholder="속성이나 하고 싶은 일로 찾기"
      cols={[['초깃값', (e) => e.init && <code className="muted">{e.init}</code>], ['물려받기', (e) => e.inh === undefined ? '' : e.inh ? <Badge tone="ok">예</Badge> : <span className="muted">아니요</span>]]} />
  )
  return <DocLayout e={entry} label="CSS 목차" index={<><DictHead d={d} lang="css" placeholder="속성이나 하고 싶은 일로 찾기" /><DictRows d={d} lang="css" current={id} /></>} main={<CssDetail key={entry.id} e={entry} />} />
}

function CssDetail({ e }: { e: CssEntry }) {
  const level = useLevel()
  return (
    <article className="detail" tabIndex={-1} aria-labelledby="dh">
      <DetailHead lang="css" e={e} badges={<>
        {KIND_NAME[e.kind] && <Badge tone="accent">{KIND_NAME[e.kind]}</Badge>}
        {e.inh !== undefined && <Badge tone={e.inh ? 'ok' : undefined} title="부모에게 정한 값을 자식이 저절로 물려받는지">{e.inh ? '물려받아요' : '물려받지 않아요'}</Badge>}
        {e.anim && <Badge title="값이 바뀔 때 transition 으로 부드럽게 이어져요">부드럽게 바뀌어요</Badge>}
      </>} />
      <p className="lead"><Prose text={e.easy} /></p>
      <VsTable e={e} />
      {e.bad && <Why lang="css" e={e} />}
      <More pro={e.pro} />
      {e.demo ? <DemoStage e={e} /> : e.sel ? <SelStage e={e} /> : e.code ? <CodeStage e={e} /> : null}
      <Facts e={e} />
      <Tips tips={e.tips} />
      {/sass/.test(e.id) && <p><a className="link" href="/css/sass">Sass 를 한 줄씩 눌러 보며 익히기</a></p>}
      <Related lang="css" e={e} />
    </article>
  )
}

/** 속성 무대: 값을 누르거나 적으면 바로 바뀌어요 */
function DemoStage({ e }: { e: CssEntry }) {
  const vals = e.demo!.vals
  const [value, setValue] = useState(vals[0][0])
  const [draft, setDraft] = useState('')
  const prop = e.demo!.prop ?? e.name
  const tryValue = (v: string) => { setDraft(v); if (v.trim() && validValue(e, v)) setValue(v.trim()) }
  // 고른 값만 따로 쓴 항목: display 의 무대에서 none 을 고르면 'display: none' 으로 갈 수 있어요
  const own = CSS.find((x) => x.name === `${prop}: ${value}`)
  // 브라우저는 '틀린 값'과 '아직 모르는 값'을 나눠 알려 주지 않아요. 옆의 목록에 있는 값은 맞는 값이니 모르는 쪽이에요
  const now = draft.trim() || value
  const err = validValue(e, now) ? '' : vals.some(([v]) => v === now) ? `이 브라우저는 아직 ‘${now}’ 값을 몰라서 무대가 바뀌지 않아요.` : `‘${now}’ 값은 ${prop} 에 쓸 수 없거나, 이 브라우저가 아직 몰라요.`
  return (
    <section className="sec">
      <h3>무대 <small>값을 눌러 보세요</small></h3>
      <div className="demo">
        <Stage entry={e} value={value} className="big" />
        <div className="demo-side">
          <div className="vals" role="group" aria-label={`${prop} 값`}>
            {vals.map(([v, ko]) => (
              <button key={v} type="button" className="val" aria-pressed={value === v} onClick={() => { setValue(v); setDraft('') }}>
                <code>{v}</code><span><Prose text={ko} /></span>
              </button>
            ))}
          </div>
          <label className="val-in">
            <span>직접 적기</span>
            <input className="input mono" value={draft} placeholder={vals[1]?.[0] ?? vals[0][0]} onChange={(ev) => tryValue(ev.target.value)} aria-invalid={!!draft && !!err} spellCheck={false} />
          </label>
          {err && <p className="field-err" role="alert">{err}</p>}
          {e.demo!.hover && <p className="note sm">마우스를 무대 위에 올려 보세요.</p>}
        </div>
        <div className="rule">
          <Pre lang="css" code={demoRule(e, value)} label="지금 무대에 적용된 규칙" copy />
          <div className="acts">
            <button type="button" className="btn sm text" onClick={() => openInPlay(demoSrc(e, value), `CSS 사전의 ${e.name} 무대`, 'css')}>작업대에서 열기 <ExternalLink size={14} aria-hidden /></button>
            {own && own.id !== e.id && <a className="btn sm text" href={entryHref('css', own.id)}>이 값 자세히</a>}
          </div>
        </div>
      </div>
    </section>
  )
}

/** 만져야 칠해지는 상태 선택자 (마우스 올리기, 초점, 체크, 값 고치기, 재생 …) */
const STATEFUL = /:(hover|active|focus|focus-visible|focus-within|checked|valid|invalid|user-invalid|user-valid|in-range|out-of-range|autofill|placeholder-shown|target|popover-open|modal|fullscreen|visited|indeterminate|open|playing|paused|seeking|buffering|stalled|muted|volume-locked|picture-in-picture)(?![\w-])/

/** 선택자 무대: 선택자를 고치면 고른 요소가 칠해져요. 상태 선택자는 만질 때마다 다시 세요 */
function SelStage({ e }: { e: CssEntry }) {
  const s = e.sel!
  const [sel, setSel] = useState(s.pick)
  const [info, setInfo] = useState<{ n: number | null; err: string }>({ n: null, err: '' })
  const host = useRef<HTMLDivElement>(null)
  const pseudoEl = /::|:(before|after|first-line|first-letter)\b/.test(sel)
  const stateful = STATEFUL.test(sel)
  useEffect(() => {
    const el = host.current!
    const root = el.shadowRoot ?? el.attachShadow({ mode: 'open' })
    // 브라우저는 '틀린 선택자'와 '아직 모르는 선택자'를 나눠 알려 주지 않아요. 처음 적힌 것은 문법이 맞으니 모르는 쪽이에요
    const err = validSelector(sel) ? '' : sel === s.pick ? '이 브라우저는 아직 모르는 선택자예요.' : '문법이 맞지 않거나, 이 브라우저가 아직 모르는 선택자예요.'
    root.innerHTML = `<style>${STAGE_ROOT}\n${SEL_CSS}</style><hcj-page class="stage-root">${siteFiles(s.html, import.meta.env.BASE_URL)}</hcj-page>`
    if (!err && sel.trim()) {
      // 사용자가 적은 글이 HTML 로 읽히지 않게 textContent 로 넣어요
      const rule = document.createElement('style')
      rule.textContent = selRule(s, sel)
      root.appendChild(rule)
    }
    const count = () => {
      if (err || pseudoEl) return setInfo({ n: null, err })
      try { setInfo({ n: root.querySelector('.stage-root')!.querySelectorAll(sel.replace(/^\s*&\s*/, '')).length, err }) } catch { setInfo({ n: null, err }) }
    }
    count()
    if (!stateful) return
    // 상태 선택자는 만질 때마다 다시 세요
    const evs = ['pointerover', 'pointerout', 'pointerdown', 'pointerup', 'focusin', 'focusout', 'input', 'change', 'click', 'toggle',
      'play', 'pause', 'ended', 'seeking', 'seeked', 'volumechange', 'enterpictureinpicture', 'leavepictureinpicture']
    const again = () => requestAnimationFrame(count)
    evs.forEach((t) => root.addEventListener(t, again, true))
    return () => evs.forEach((t) => root.removeEventListener(t, again, true))
  }, [sel, s, pseudoEl, stateful])
  // 무대 안의 #링크가 사이트 주소를 바꾸지 않게
  useEffect(() => {
    const root = host.current?.shadowRoot
    if (!root) return
    const onClick = (ev: Event) => stageLink(ev, root)
    root.addEventListener('click', onClick)
    return () => root.removeEventListener('click', onClick)
  }, [])
  const spec = info.err ? null : specificity(sel)
  return (
    <section className="sec">
      <h3>선택자 무대 <small>선택자를 고쳐 보세요</small></h3>
      <div className="demo">
        <div ref={host} className="stage big sel-stage" role="group" aria-label="선택자 무대" />
        <div className="demo-side">
          <label className="val-in">
            <span>선택자</span>
            <input className="input mono" value={sel} onChange={(ev) => setSel(ev.target.value)} aria-invalid={!!info.err} spellCheck={false} />
          </label>
          {info.err ? <p className="field-err" role="alert">{info.err}</p>
            : <p className="sel-count" aria-live="polite">{info.n === null ? '가상 요소는 개수를 세지 않아요.' : info.n ? <><b>{info.n}개</b>를 골랐어요.</> : stateful ? '무대를 만지면 칠해져요. 마우스를 올리거나 눌러 보세요.' : '고른 요소가 없어요.'}</p>}
          {spec && <p className="sel-spec" title="명시도: (id 수, class · 속성 · 가상 클래스 수, 태그 · 가상 요소 수)">명시도 <code>{specText(spec)}</code></p>}
          {sel !== s.pick && <button type="button" className="btn sm text" onClick={() => setSel(s.pick)}>처음대로</button>}
        </div>
      </div>
      <details className="sec more"><summary>연습용 HTML 보기</summary><Pre lang="html" code={s.html} /></details>
    </section>
  )
}

/** 코드 무대: @규칙 · 개념처럼 문서 전체가 필요한 것은 고쳐 보는 칸으로 */
function CodeStage({ e }: { e: CssEntry }) {
  const { wrong, swap, onEdit } = useSwap(e)
  const start = useMemo<Src>(() => ({ html: e.html ?? '', css: (wrong ? e.bad : e.code) ?? '' }), [e, wrong])
  const prep = useMemo(() => (s: Src): Src => ({ ...s, css: withBase(s.css ?? '') }), [])
  return (
    <section className="sec">
      <h3>직접 고쳐 보기 <small>고치면 바로 화면이 바뀌어요</small></h3>
      {swap}
      <Try edit={['css', 'html']} start={start} prep={prep} onEdit={onEdit} playNote={`CSS 사전의 ${e.name} 예시`} frameTitle={`${e.name} 예시 실행 화면`} />
    </section>
  )
}

function Facts({ e }: { e: CssEntry }) {
  const level = useLevel()
  if (!(e.init || e.syntax || e.applies || e.parts?.length)) return null
  const body = (
    <dl className="facts">
      {e.init && <div><dt>초깃값</dt><dd><code>{e.init}</code></dd></div>}
      {e.inh !== undefined && <div><dt>물려받나요</dt><dd>{e.inh ? '예. 부모의 값을 물려받아요.' : '아니요.'}</dd></div>}
      {(e.kind === 'prop' || e.applies) && <div><dt>적용 대상</dt><dd><Prose text={e.applies ?? '모든 요소'} /></dd></div>}
      {e.anim !== undefined && <div><dt>부드럽게 바뀌나요</dt><dd>{e.anim ? '예' : '아니요'}</dd></div>}
      {e.syntax && <div className="wide"><dt>문법</dt><dd><code>{e.syntax}</code></dd></div>}
      {e.parts?.length ? <div className="wide"><dt>묶는 세부 속성</dt><dd className="parts">{e.parts.map((p) => { const x = cssById(p); return x ? <a key={p} href={entryHref('css', p)}><code>{p}</code></a> : <code key={p}>{p}</code> })}</dd></div> : null}
    </dl>
  )
  return level === 'pro'
    ? <section className="sec"><h3>한눈에</h3>{body}</section>
    : <details className="sec more"><summary>한눈에 (초깃값, 문법)</summary>{body}</details>
}

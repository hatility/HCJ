// 도구: 언어마다 그 언어에 맞는 도구를 둬요.
//  HTML 구조 보기 · 특수 문자   CSS 명시도 · 색과 대비   JS JSON 정리 · 정규식 시험
import { tidy } from './lib/prose'
import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react'
import { flushSync } from 'react-dom'
import { AlertTriangle, CheckCircle2, Info, Plus, Trash2, XCircle } from 'lucide-react'
import type { Lang } from './types'
import { TOOLS } from './data/plan'
import { outline, escapeHtml, unescapeHtml } from './lib/outline'
import { compareSpec, specificity, specText, validSelector } from './lib/spec'
import { WHITE, contrast, over, parseColor, toHex, toHsl, toOklch, toRgb } from './lib/color'
import { placeOf, scanJson } from './lib/json'
import { Code } from './ui/CodeLazy'
import { CopyBtn, cx } from './ui/bits'

const kept = new Map<string, unknown>()
/** useState 와 같은데, 다른 도구나 화면에 다녀와도 쓰던 값이 남아요. 이 탭을 열어 둔 동안만이고 저장소에는 넣지 않아요 */
function useKeep<T>(key: string, init: T) {
  const state = useState(() => (kept.has(key) ? (kept.get(key) as T) : init))
  useEffect(() => { kept.set(key, state[0]) })
  return state
}

export function Tools({ lang, tool }: { lang: Lang; tool: string }) {
  const list = TOOLS[lang]
  const cur = list.find(([id]) => id === tool) ?? list[0]
  return (
    <div className="flow tools">
      <nav className="tool-tabs" aria-label="도구">
        {list.map(([id, name, line]) => (
          <a key={id} href={`/${lang}/tools/${id}`} aria-current={cur[0] === id ? 'page' : undefined}><b>{name}</b><span>{tidy(line)}</span></a>
        ))}
      </nav>
      <section className="tool" aria-label={cur[1]}>
        <h2 className="sr">{cur[1]}</h2>
        {cur[0] === 'outline' ? <OutlineTool /> : cur[0] === 'entity' ? <EntityTool /> : cur[0] === 'spec' ? <SpecTool /> : cur[0] === 'color' ? <ColorTool /> : cur[0] === 'json' ? <JsonTool /> : <RegexTool />}
      </section>
    </div>
  )
}

const SAMPLE_HTML = `<header>
  <h1>나의 여행 기록</h1>
  <nav><a href="/plan">일정</a> <a></a></nav>
</header>
<main>
  <h2>제주 여행</h2>
  <img src="jeju.png">
  <h4>첫째 날</h4>
  <form>
    <input type="text" placeholder="이름">
    <button></button>
  </form>
</main>`

function OutlineTool() {
  const [html, setHtml] = useKeep('outline', SAMPLE_HTML)
  const o = useMemo(() => outline(html), [html])
  const icon = { bad: <XCircle size={16} aria-hidden />, warn: <AlertTriangle size={16} aria-hidden />, info: <Info size={16} aria-hidden /> }
  return (
    <div className="tool-two">
      <div className="tool-in">
        <span className="cap" data-of="html"><i aria-hidden />살펴볼 HTML <small className="muted">직접 쓰거나 붙여 넣어요</small></span>
        <div className="tool-code"><Code lang="html" value={html} onChange={setHtml} label="살펴볼 HTML" /></div>
      </div>
      <div className="tool-out">
        <h3>제목 차례</h3>
        {o.heads.length ? <ol className="outline">{o.heads.map((h, i) => <li key={i} style={{ paddingLeft: (h.level - 1) * 18 }}><code>h{h.level}</code> {h.text}</li>)}</ol> : <p className="muted">제목(h1 ~ h6)이 없어요.</p>}
        <h3>구역</h3>
        {o.marks.length ? <ul className="outline">{o.marks.map((m, i) => <li key={i} style={{ paddingLeft: m.depth * 18 }}><code>&lt;{m.tag}&gt;</code> {m.label && <span className="muted">{m.label}</span>}</li>)}</ul> : <p className="muted">header, nav, main, footer 같은 구역이 없어요.</p>}
        <h3>점검 <small className="muted">{o.issues.length ? `${o.issues.length}가지` : ''}</small></h3>
        {o.issues.length ? (
          <ul className="issues">{o.issues.map((x, i) => <li key={i} data-tone={x.tone}>{icon[x.tone]}<span>{x.text}{x.where && <code className="where">{x.where}</code>}</span></li>)}</ul>
        ) : <p className="ok-line"><CheckCircle2 size={16} aria-hidden /> 찾은 문제가 없어요.</p>}
        <p className="muted">자주 하는 실수만 봐요. 표준에 모두 맞는지는 <a className="link" href="https://validator.w3.org/nu/#textarea" target="_blank" rel="noopener noreferrer">W3C 검사기</a>에 붙여 넣어 확인해요.</p>
      </div>
    </div>
  )
}

const ENTITIES: [string, string, string][] = [
  ['&lt;', '<', '꺾쇠 여는 것'], ['&gt;', '>', '꺾쇠 닫는 것'], ['&amp;', '&', '앰퍼샌드'], ['&quot;', '"', '큰따옴표'], ['&#39;', "'", '작은따옴표'],
  ['&nbsp;', '(빈칸)', '줄이 바뀌지 않는 빈칸'], ['&copy;', '©', '저작권'], ['&middot;', '·', '가운뎃점'], ['&hellip;', '…', '말줄임'], ['&rarr;', '→', '오른쪽 화살표'], ['&times;', '×', '곱하기'], ['&#8361;', '₩', '원'],
]
function EntityTool() {
  const [text, setText] = useKeep('entity-text', '<p>1 < 2 & "참"</p>')
  const [code, setCode] = useKeep('entity-code', '&lt;b&gt;굵게&lt;/b&gt; &amp; &copy; 2026')
  return (
    <div className="tool-stack">
      <div className="tool-pair">
        <label className="tool-field"><span>글자</span><textarea className="input area mono" value={text} onChange={(e) => setText(e.target.value)} rows={4} /></label>
        <div className="tool-field"><span>HTML 표기 <CopyBtn text={escapeHtml(text)} label="HTML 표기 복사" /></span><pre className="pre out">{escapeHtml(text)}</pre></div>
      </div>
      <div className="tool-pair">
        <label className="tool-field"><span>HTML 표기</span><textarea className="input area mono" value={code} onChange={(e) => setCode(e.target.value)} rows={4} /></label>
        <div className="tool-field"><span>글자로 되돌리면 <CopyBtn text={unescapeHtml(code)} label="글자 복사" /></span><pre className="pre out">{unescapeHtml(code)}</pre></div>
      </div>
      <h3>자주 쓰는 표기</h3>
      <div className="tbl-wrap"><table className="tbl"><thead><tr><th>표기</th><th>보이는 글자</th><th>뜻</th><th><span className="sr">복사</span></th></tr></thead>
        <tbody>{ENTITIES.map(([e, ch, ko]) => <tr key={e}><td><code>{e}</code></td><td>{ch}</td><td>{ko}</td><td><CopyBtn text={e} label={`${e} 복사`} /></td></tr>)}</tbody></table></div>
    </div>
  )
}

function SpecTool() {
  const [sels, setSels] = useKeep('spec', ['p', '.note', 'main p.note', '#intro p', ':is(#a, .b) span'])
  const list = useRef<HTMLOListElement>(null), more = useRef<HTMLButtonElement>(null)
  /** 칸을 더하거나 지우고, at 번째 칸으로 초점을 옮겨요. 마지막 칸을 지웠으면 그 앞 칸, 남은 칸이 없으면 더하기 단추예요 */
  const change = (next: string[], at: number) => {
    flushSync(() => setSels(next))
    ;(list.current!.querySelectorAll('input')[Math.min(at, next.length - 1)] ?? more.current!).focus()
  }
  const rows = sels.map((s, i) => {
    const ok = validSelector(s)
    // 빈 칸은 틀린 것이 아니라 아직 안 적은 것이에요
    return { s, i, blank: !s.trim(), ok, spec: ok ? specificity(s) : null }
  })
  const valid = rows.filter((r) => r.spec)
  // 명시도가 같으면 뒤에 적은 규칙이 이겨요
  const win = valid.reduce<typeof valid[number] | null>((m, r) => (!m || compareSpec(r.spec!, m.spec!) >= 0 ? r : m), null)
  const top = Math.max(1, ...valid.map((r) => r.spec![0] * 100 + r.spec![1] * 10 + r.spec![2]))
  return (
    <div className="tool-stack">
      <p className="note">같은 요소를 여러 규칙이 고르면 명시도가 큰 규칙이 이겨요. (id 수, class · 속성 · 가상 클래스 수, 태그 · 가상 요소 수)를 앞자리부터 견줘요. 같으면 뒤에 적은 규칙이 이겨요.</p>
      <ol className="specs" ref={list}>
        {rows.map((r) => (
          <li key={r.i} className={cx(win && r.i === win.i && 'win')}>
            <input className="input mono" value={r.s} aria-label={`${r.i + 1}번째 선택자`} aria-invalid={!r.ok && !r.blank} onChange={(e) => setSels(sels.map((x, k) => (k === r.i ? e.target.value : x)))} spellCheck={false} />
            {r.spec ? <span className="spec-v"><code>{specText(r.spec)}</code><i style={{ width: `${Math.min(100, ((r.spec[0] * 100 + r.spec[1] * 10 + r.spec[2]) / top) * 100)}%` }} /></span> : r.blank ? <span className="muted">선택자를 적어요</span> : <span className="field-err">틀렸거나, 브라우저가 모르는 선택자예요</span>}
            {win && r.i === win.i && <span className="badge" data-tone="ok">이겨요</span>}
            <button type="button" className="icon-btn sm" aria-label={`${r.i + 1}번째 ${r.blank ? '빈 칸' : `‘${r.s.trim()}’`} 지우기`} onClick={() => change(sels.filter((_, k) => k !== r.i), r.i)}><Trash2 size={15} aria-hidden /></button>
          </li>
        ))}
      </ol>
      <button ref={more} type="button" className="btn sm line" onClick={() => change([...sels, ''], sels.length)}><Plus size={14} aria-hidden />선택자 더하기</button>
    </div>
  )
}

function ColorTool() {
  const [fg, setFg] = useKeep('color-fg', '#3451c6')
  const [bg, setBg] = useKeep('color-bg', 'white')
  const f = parseColor(fg), b = parseColor(bg)
  const ratio = f && b ? contrast(f, b) : null
  const pass = (n: number) => (ratio !== null && ratio >= n ? <span className="badge" data-tone="ok">통과</span> : <span className="badge" data-tone="bad">모자라요</span>)
  const conv = (c: typeof f) => c ? [['HEX', toHex(c)], ['RGB', toRgb(c)], ['HSL', toHsl(c)], ['OKLCH', toOklch(c)]] : []
  const field = (label: string, v: string, set: (v: string) => void, c: typeof f) => (
    <div className="color-field">
      <div><label htmlFor={`in-${label}`}>{label}</label>
        <span className="color-in"><input type="color" value={c ? toHex({ ...c, a: 1 }) : '#000000'} onChange={(e) => set(e.target.value)} aria-label={`${label} 고르기`} /><input id={`in-${label}`} className="input mono" value={v} onChange={(e) => set(e.target.value)} aria-invalid={!c} spellCheck={false} /></span>
      </div>
      {!c && <p className="field-err">읽을 수 없는 색이에요. tomato, #ff6347, rgb(255 99 71) 같은 꼴로 적어요.</p>}
      <dl className="conv">{conv(c).map(([k, x]) => <div key={k}><dt>{k}</dt><dd><code>{x}</code><CopyBtn text={x} label={`${k} 복사`} /></dd></div>)}</dl>
    </div>
  )
  return (
    <div className="tool-two">
      <div className="tool-stack">{field('글자색', fg, setFg, f)}{field('바탕색', bg, setBg, b)}</div>
      <div className="tool-stack">
        <div className="sample" style={{ color: f ? toRgb(f) : undefined, background: b ? toRgb(over(b, WHITE)) : undefined }}>
          <b>오늘의 날씨</b><p>서울은 맑고 3도예요. 이 글자가 잘 읽히나요?</p>
        </div>
        {ratio !== null && (
          <>
            <p className="ratio">{/* 2.998 을 3.00 으로 올려 적으면 '3 : 1 이 모자라요'와 어긋나 보여요. 그래서 버려요 */}<b className="tnum">{(Math.floor(ratio * 100) / 100).toFixed(2)}</b> : 1</p>
            <ul className="wcag">
              <li><span>본문 글자 (AA, 4.5 이상)</span>{pass(4.5)}</li>
              <li><span>큰 글자 (AA, 3 이상)</span>{pass(3)}</li>
              <li><span>본문 글자 (AAA, 7 이상)</span>{pass(7)}</li>
            </ul>
            <p className="muted">큰 글자는 24px 이상, 또는 굵게 쓴 18.7px 이상이에요.</p>
            {b!.a < 1 && <p className="muted">바탕색이 비쳐서, 흰 바탕에 겹친 색으로 쟀어요.</p>}
          </>
        )}
      </div>
    </div>
  )
}

function JsonTool() {
  const [text, setText] = useKeep('json', '{"city":"제주","weather":"비","temp":12,"pack":["우산","충전기"],"days":{"from":"12-20","to":"12-22",}}')
  const [indent, setIndent] = useKeep('json-indent', 2)
  const res = useMemo(() => {
    const { err, dups } = scanJson(text)
    try { return { ok: true as const, value: JSON.parse(text), dups } }
    catch (e) { return { ok: false as const, msg: (e as Error).message, err } }
  }, [text])
  const out = res.ok ? JSON.stringify(res.value, null, indent || undefined) : ''
  return (
    <div className="tool-two">
      <div className="tool-in">
        <span className="cap" data-of="js"><i aria-hidden />JSON <small className="muted">붙여 넣거나 고쳐 보세요</small></span>
        <div className="tool-code"><Code lang="js" lint={false} value={text} onChange={setText} label="JSON 입력" /></div>
      </div>
      <div className="tool-out">
        <div className="acts">
          <div className="seg" role="group" aria-label="들여쓰기">
            {[[2, '두 칸'], [4, '네 칸'], [0, '한 줄']].map(([n, k]) => <button key={n} type="button" aria-pressed={indent === n} onClick={() => setIndent(n as number)}>{k}</button>)}
          </div>
          {res.ok && <CopyBtn text={out} label="결과 복사" />}
        </div>
        {res.ok && /(^|[^\d."])-?\d{16,}/.test(text) && <p className="muted">16자리가 넘는 정수는 JS 숫자로 바뀌면서 끝자리가 달라질 수 있어요 (Number.MAX_SAFE_INTEGER 보다 커요). 정확히 남기려면 문자열로 적어요.</p>}
        {res.ok && res.dups.length > 0 && (
          <p className="note sm">겹친 이름이 있어요. 뒤의 값만 남아요.{res.dups.slice(0, 5).map((d, i) => <span key={d.at}>{i ? ', ' : ' '}<code>{JSON.stringify(d.name)}</code> ({placeOf(text, d.at)})</span>)}{res.dups.length > 5 && ` 모두 ${res.dups.length}곳이에요.`}</p>
        )}
        {res.ok ? <pre className="pre out tall">{out}</pre> : !text.trim() ? <p className="muted">JSON 을 붙여 넣으면 여기에 펴서 보여 줘요.</p> : (
          <div className="why no"><b>JSON 이 아니에요.</b>{res.err && <span>{placeOf(text, res.err.at)}예요. {res.err.why}</span>}<code className="where">{res.msg}</code></div>
        )}
      </div>
    </div>
  )
}

const REGEX_TIPS: [string, string][] = [['\\d', '숫자 한 글자'], ['\\w', '영문 · 숫자 · _ 한 글자'], ['\\s', '빈칸 한 글자'], ['.', '아무 글자 하나'], ['[가-힣]', '한글 한 글자'], ['+', '앞의 것이 한 번 이상'], ['*', '앞의 것이 없거나 여러 번'], ['?', '앞의 것이 있거나 없거나'], ['{2,4}', '두 번에서 네 번'], ['^ · $', '줄의 처음 · 끝'], ['( )', '묶기 · 꺼내기'], ['a|b', 'a 또는 b']]
type ReRes = { ok: true; all: { i: number; g: (string | undefined)[] }[]; more: boolean } | { ok: false; msg: string } | { ok: 'slow' | 'gone' }
/** 정규식은 따로 도는 일꾼(Worker)에서 돌려요. 0.6초가 넘으면 일꾼을 끝내서 탭이 멈추지 않아요 */
function useRegex(pat: string, flags: string, text: string): ReRes | null {
  const [res, setRes] = useState<ReRes | null>(null)
  useEffect(() => {
    if (!pat) { setRes({ ok: true, all: [], more: false }); return }
    // 문법은 여기서 바로 봐요 (만들기만 하는 것은 금방 끝나요)
    try { new RegExp(pat, flags) } catch (e) { setRes({ ok: false, msg: (e as Error).message }); return }
    let w: Worker | null = null, dog = 0
    const end = (r: ReRes) => { clearTimeout(dog); w?.terminate(); setRes(r) }
    // 칠 때마다 일꾼을 만들지 않게 조금 기다려요
    const wait = window.setTimeout(() => {
      w = new Worker(new URL('./lib/regex.worker.ts', import.meta.url), { type: 'module' })
      w.onmessage = (e: MessageEvent<ReRes | 'ready'>) => {
        if (e.data !== 'ready') return end(e.data)
        // 일꾼 파일을 받는 동안은 세지 않고, 일을 맡긴 때부터 재요
        dog = window.setTimeout(() => end({ ok: 'slow' }), 600)
        w!.postMessage({ pat, flags, text })
      }
      w.onerror = () => end({ ok: 'gone' })
    }, 120)
    return () => { clearTimeout(wait); clearTimeout(dog); w?.terminate() }
  }, [pat, flags, text])
  return res
}
/** 코드에 적는 꼴 그대로의 정규식: /본문/플래그 */
const LITERAL = /^\s*\/((?:[^/\\[]|\\.|\[(?:[^\]\\]|\\.)*\])+)\/([dgimsuvy]*)\s*;?\s*$/
function RegexTool() {
  const [pat, setPat] = useKeep('re', '(\\d{3})-(\\d{4})-(\\d{4})')
  const [flags, setFlags] = useKeep('re-flags', 'g')
  const [text, setText] = useKeep('re-text', '숙소 전화 010-1234-5678\n봄 010-9876-5432 로 연락 주세요.\n틀린 번호 01-12-3')
  const res = useRegex(pat, flags, text)
  const found = res?.ok === true ? res.all : []
  const marked = useMemo(() => {
    const out: (string | JSX.Element)[] = []
    let pos = 0
    if (res?.ok === true) res.all.forEach((m, i) => { out.push(text.slice(pos, m.i), <mark key={i}>{m.g[0]}</mark>); pos = m.i + m.g[0]!.length })
    out.push(text.slice(pos))
    return out
  }, [res, text])
  /** /…/gi 를 통째로 붙여 넣으면 본문과 플래그로 나눠요. data 는 방금 들어온 글이라, 한 글자씩 친 /api/ 는 그대로예요 */
  const onPat = (e: ChangeEvent<HTMLInputElement>) => {
    const whole = (e.nativeEvent as InputEvent).data?.match(LITERAL)
    setPat(whole ? whole[1] : e.target.value)
    if (whole) setFlags(whole[2])
  }
  return (
    <div className="tool-two">
      <div className="tool-stack">
        <div className="tool-field"><span><label htmlFor="in-re">정규식</label></span>
          <span className="re-in"><span>/</span><input id="in-re" className="input mono" value={pat} onChange={onPat} aria-invalid={res?.ok === false} spellCheck={false} /><span>/</span><input className="input mono flags" value={flags} onChange={(e) => setFlags(e.target.value.replace(/[^dgimsuyv]/g, ''))} aria-label="플래그" /></span>
        </div>
        {res?.ok === false && <p className="field-err" role="alert">{/(.).*\1|u.*v|v.*u/.test(flags) ? '플래그는 하나씩만 적어요. u 와 v 는 함께 쓸 수 없어요.' : `정규식 문법이 맞지 않아요. ${res.msg}`}</p>}
        {res?.ok === 'slow' && <p className="field-err" role="alert">너무 오래 걸려서 멈췄어요. <code>(a+)+</code> 처럼 반복 안에 반복이 겹치면, 글이 조금만 길어도 끝없이 오래 걸릴 수 있어요.</p>}
        {res?.ok === 'gone' && <p className="field-err" role="alert">정규식을 돌릴 파일을 받지 못했어요. 인터넷이 되는지 보고, 그래도 안 되면 새로 고침해 주세요.</p>}
        <label className="tool-field"><span>시험할 글</span><textarea className="input area" value={text} onChange={(e) => setText(e.target.value)} rows={6} /></label>
        <h3>자주 쓰는 기호</h3>
        <dl className="re-tips">{REGEX_TIPS.map(([k, v]) => <div key={k}><dt><code>{k}</code></dt><dd>{v}</dd></div>)}</dl>
      </div>
      <div className="tool-out">
        <h3>찾은 것 <small className="muted">{!res ? '찾는 중이에요' : res.ok === true ? `${found.length}개${res.more ? ' 넘게' : ''}` : ''}</small></h3>
        <pre className="pre out marked">{marked}</pre>
        {res?.ok === true && res.more && <p className="muted">많아서 앞에서부터 200개까지만 찾았어요.</p>}
        {found.some((m) => !m.g[0]) && <p className="muted">세로줄은 글자 없이 자리만 맞은 곳(길이 0)이에요.</p>}
        {found.some((m) => m.g.length > 1) && (
          <div className="tbl-wrap"><table className="tbl"><thead><tr><th>찾은 것</th>{Array.from({ length: found[0].g.length - 1 }, (_, i) => <th key={i}>묶음 {i + 1}</th>)}</tr></thead>
            <tbody>{found.slice(0, 30).map((m, i) => <tr key={i}><td>{m.g[0] ? <code>{m.g[0]}</code> : <span className="muted">길이 0</span>}</td>{m.g.slice(1).map((g, k) => <td key={k}><code>{g ?? ''}</code></td>)}</tr>)}</tbody></table></div>
        )}
        {found.length > 30 && found[0].g.length > 1 && <p className="muted">표에는 앞의 30개만 보여요.</p>}
        <p className="muted">플래그: g&nbsp;모두&nbsp;찾기 · i&nbsp;대소문자&nbsp;무시 · m&nbsp;줄마다&nbsp;^&nbsp;$ · s&nbsp;점이&nbsp;줄바꿈도 · u&nbsp;유니코드</p>
      </div>
    </div>
  )
}

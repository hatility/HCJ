// 자가 점검: 사전의 모든 예시, CSS 무대 값, 선택자, 배우기 정답을 진짜 브라우저에서 돌려 봐요.
// 자동 점검(scripts/check.mjs)은 window.__hcjCheck 에 결과가 생길 때까지 기다려요.
import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, Play, XCircle } from 'lucide-react'
import type { Lang, Src } from './types'
import { CSS, HTML, JS, LESSONS, QUIZ, entryHref } from './data'
import { runOnce, withBase } from './lib/run'
import { validValue } from './ui/Stage'
import { viewMap } from './html/HtmlDict'
import { cx } from './ui/bits'
import { validSelector } from './lib/spec'

interface Fail { kind: string; what: string; href?: string; why: string }
declare global { interface Window { __hcjCheck?: { done: boolean; total: number; fails: Fail[] } } }

async function pool<T>(items: T[], n: number, fn: (x: T) => Promise<void>, tick: () => void, gone: AbortSignal) {
  let i = 0
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length && !gone.aborted) { const x = items[i++]; await fn(x); tick() } }))
}

export function Check() {
  const [state, setState] = useState<{ running: boolean; done: number; total: number; fails: Fail[]; log: string[] }>({ running: false, done: 0, total: 0, fails: [], log: [] })
  const started = useRef(false)
  // 이 화면을 떠나면 그만둬요. 안 그러면 다른 화면을 보는 내내 숨은 실행 창이 예시를 끝까지 돌려요
  const life = useRef<AbortController>()
  useEffect(() => { const ac = (life.current = new AbortController()); return () => { ac.abort(); started.current = false } }, [])
  const start = async () => {
    started.current = true
    const gone = life.current!.signal
    const fails: Fail[] = []
    const log: string[] = []
    const fail = (f: Fail) => { fails.push(f); setState((s) => ({ ...s, fails: [...fails] })) }
    // ?only=css:fill,js:map 처럼 주면 그 항목만 돌려요 (새 항목을 쓰는 도우미가 자기 것만 볼 때). 배우기는 건너뛰어요
    const only = new URLSearchParams(location.search).get('only')?.split(',')
    // 앞말(css: 같은 것) 없이 id 만 적어도 받아요. 앞말을 빠뜨려 0개만 돌고 통과처럼 보이는 일을 막아요
    const pick = (lang: Lang, id: string) => !only || only.includes(`${lang}:${id}`) || only.includes(id)
    // 1) 바로 볼 수 있는 것
    let cssVals = 0
    for (const e of CSS) {
      if (!pick('css', e.id)) continue
      for (const [v] of e.demo?.vals ?? []) { cssVals++; if (!validValue(e, v)) fail({ kind: 'CSS 무대 값', what: `${e.name}: ${v}`, href: entryHref('css', e.id), why: '이 브라우저가 아직 모르는 값이거나, 잘못 적은 값이에요' }) }
      if (e.sel && !validSelector(e.sel.pick)) fail({ kind: '선택자', what: `${e.name}: ${e.sel.pick}`, href: entryHref('css', e.id), why: '브라우저가 읽지 못하는 선택자예요' })
    }
    log.push(`CSS 무대 값 ${cssVals}개`)
    // 2) 돌려 봐야 하는 것
    type Job = { kind: string; what: string; href?: string; src: Src; checks?: string[]; expect?: 'all' | 'notall'; /** 이 오류가 나야 맞아요 */ err?: string }
    const jobs: Job[] = []
    for (const e of HTML) { if (!pick('html', e.id)) continue; const fix = viewMap(e); jobs.push({ kind: 'HTML 예시', what: e.name, href: entryHref('html', e.id), src: { html: fix(e.code), css: withBase(e.css ?? '') } }) }
    for (const e of CSS) if (e.code && pick('css', e.id)) jobs.push({ kind: 'CSS 예시', what: e.name, href: entryHref('css', e.id), src: { html: e.html ?? '', css: withBase(e.code) } })
    for (const e of JS) if (!e.norun && !e.manual && pick('js', e.id)) jobs.push({ kind: 'JS 예시', what: e.name, href: entryHref('js', e.id), src: { html: e.html ?? '', css: e.css ?? '', js: e.code, ...(e.module ? { module: true } : {}) } })
    // 왜 안 되지? 의 안 되는 코드는 오류 없이 돌아야 해요 (고친 코드와 찍는 것이 다른지는 npm run pics 가 봐요)
    for (const e of JS) if (e.bad && !e.norun && !e.manual && pick('js', e.id)) jobs.push({ kind: e.kind === 'why' ? 'JS 안 되는 코드' : 'JS 틀린 코드', what: e.name, href: entryHref('js', e.id), src: { html: e.html ?? '', css: e.css ?? '', js: e.bad, ...(e.module ? { module: true } : {}) }, err: e.err })
    if (!only) for (const l of ['html', 'css', 'js'] as Lang[]) LESSONS[l].forEach((les, i) => {
      const fixed = (s: Src): Src => ({ ...s, ...Object.fromEntries((['html', 'css', 'js'] as Lang[]).filter((x) => !les.edit.includes(x)).map((x) => [x, les.start[x] ?? ''])) })
      const checks = les.steps.map((s) => s.check)
      jobs.push({ kind: '배우기 정답', what: `${l} ${i + 1}단계 ${les.title}`, href: `/${l}/learn/${i + 1}`, src: fixed({ ...les.start, ...les.answer }), checks, expect: 'all' })
      jobs.push({ kind: '배우기 처음 코드', what: `${l} ${i + 1}단계 ${les.title}`, href: `/${l}/learn/${i + 1}`, src: fixed(les.start), checks, expect: 'notall' })
    })
    setState({ running: true, done: 0, total: jobs.length, fails: [...fails], log })
    let done = 0
    await pool(jobs, 4, async (j) => {
      const r = await runOnce(j.src, { checks: j.checks, timeout: j.checks ? 8000 : 5000, signal: gone })
      if (gone.aborted) return
      const errs = r.lines.filter((x) => x.kind === 'error')
      if (j.err) {
        if (!errs.some((x) => new RegExp(j.err!, 'iu').test(x.text))) fail({ kind: j.kind, what: j.what, href: j.href, why: `나야 할 오류가 아니에요: ${errs.map((x) => x.text).join(' / ') || '오류가 나지 않았어요'}` })
        return
      }
      // 답이 없으면 오류도 없어서 통과처럼 보여요. 시간 초과도 실패로 쳐요
      if (r.timedOut && j.expect !== 'notall') fail({ kind: j.kind, what: j.what, href: j.href, why: '실행 창이 시간 안에 답하지 않았어요' })
      if (errs.length && j.expect !== 'notall') fail({ kind: j.kind, what: j.what, href: j.href, why: errs.map((x) => x.text + (x.line ? ` (${x.line}번째 줄)` : '')).join(' / ') })
      if (j.expect === 'all') {
        if (!r.checks) fail({ kind: j.kind, what: j.what, href: j.href, why: '검사가 끝나지 않았어요' })
        else if (!r.checks.every(Boolean)) fail({ kind: j.kind, what: j.what, href: j.href, why: `할 일 ${r.checks.map((x, k) => (x ? '' : k + 1)).filter(Boolean).join(', ')}번이 정답에서 통과하지 않아요` })
      }
      if (j.expect === 'notall' && r.checks && r.checks.length && r.checks.every(Boolean)) fail({ kind: j.kind, what: j.what, href: j.href, why: '처음 코드가 이미 모든 할 일을 통과해요' })
    }, () => { done++; setState((s) => ({ ...s, done })) }, gone)
    if (gone.aborted) return
    const quizN = QUIZ.html.length + QUIZ.css.length + QUIZ.js.length
    log.push(`돌려 본 것 ${jobs.length}개`, `문제 ${quizN}개 (Node 검사에서 확인)`)
    setState({ running: false, done, total: jobs.length, fails, log })
    window.__hcjCheck = { done: true, total: jobs.length + cssVals, fails }
  }
  useEffect(() => { if (new URLSearchParams(location.search).has('auto') && !started.current) void start() }, [])
  const pct = state.total ? Math.round((state.done / state.total) * 100) : 0
  return (
    <div className="flow check">
      <h1 className="page-h">자가 점검</h1>
      <p className="muted">사전의 모든 예시, CSS 무대 값과 선택자, 배우기 정답을 이 브라우저에서 돌려 봐요. 1분쯤 걸려요.</p>
      <div className="acts">
        <button type="button" className="btn" onClick={() => void start()} disabled={state.running}><Play size={16} aria-hidden />{state.running ? '돌리는 중' : '점검 시작'}</button>
        {state.total > 0 && <span className="muted tnum">{state.done} / {state.total} ({pct}%)</span>}
      </div>
      {state.total > 0 && <div className="bar"><i style={{ width: `${pct}%` }} /></div>}
      {state.log.length > 0 && <p className="muted">{state.log.join(' · ')}</p>}
      {!state.running && state.total > 0 && (state.fails.length ? <p className="why no"><XCircle size={16} aria-hidden /> 고칠 것이 {state.fails.length}개 있어요.</p> : <p className="why ok"><CheckCircle2 size={16} aria-hidden /> 모두 통과했어요.</p>)}
      {state.fails.length > 0 && (
        <div className="tbl-wrap"><table className="tbl">
          <thead><tr><th>종류</th><th>무엇</th><th>까닭</th></tr></thead>
          <tbody>{state.fails.map((f, i) => <tr key={i} className={cx(f.kind.includes('처음') && 'soft')}><td>{f.kind}</td><td>{f.href ? <a className="link" href={f.href}><code>{f.what}</code></a> : <code>{f.what}</code>}</td><td>{f.why}</td></tr>)}</tbody>
        </table></div>
      )}
    </div>
  )
}

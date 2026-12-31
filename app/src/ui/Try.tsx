// 직접 고쳐 보기: 편집기 + 실행 화면 + 콘솔. 사전 · 배우기 · 작업대가 같이 써요.
// 고치면 잠시 뒤 저절로 다시 돌아가요(auto). ⌘/Ctrl + Enter 로 바로 돌릴 수도 있어요.
import { useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react'
import { ExternalLink, Play as PlayIcon, RotateCcw, Square } from 'lucide-react'
import type { Lang, Src } from '../types'
import { LANG_NAME } from '../data/plan'
import { runOnce, useRunner, type Runner } from '../lib/run'
import type { Word } from '../lib/word'
import { openInPlay } from '../lib/route'
import { Code } from './CodeLazy'
import { Console, RunFrame } from './Run'
import { CopyBtn, MOD, cx } from './bits'

export interface TryProps {
  /** 고칠 수 있는 칸 (첫째가 처음 열리는 칸) */
  edit: Lang[]
  /** 처음 코드 (고칠 수 없는 칸의 코드도 여기에) */
  start: Src
  /** 돌리기 전에 코드를 손질해요 (바탕 글꼴 더하기, 그림 이름 바꾸기 등) */
  prep?: (src: Src) => Src
  /** 콘솔을 보여 줘요 */
  console?: boolean
  /** 실행 화면을 보여 줘요 (기본 켬) */
  preview?: boolean
  /** 열자마자 돌려요 (기본 켬) */
  runOnOpen?: boolean
  /** 고치면 저절로 돌려요 (기본 켬) */
  auto?: boolean
  /** 작업대로 보낼 때 남길 말 ('HTML 사전의 <button> 예시') */
  playNote?: string
  /** 배우기: 할 일 검사 식 */
  checks?: string[]
  /** 코드가 바뀔 때마다 알려 줘요 (배우기의 쓰던 코드 저장) */
  onSrc?: (src: Src) => void
  /** 첫 칸의 코드를 고칠 때마다 알려 줘요 (왜 안 되지?: 직접 고쳤는지). opened 는 고친 것이 아니라 고치던 코드를 다시 연 것 */
  onEdit?: (now: string, opened?: boolean) => void
  /** 커서 낱말 */
  onWord?: (w: Word | null) => void
  /** 할 일 검사 결과 (돌릴 때마다) */
  onChecks?: (res: boolean[] | null) => void
  /** 실행 결과를 바깥에서 쓰고 싶을 때 */
  onRunner?: (r: Runner) => void
  /** 미리보기 높이: 'fit' 은 내용에 맞춰요, 숫자는 고정 */
  height?: 'fit' | number
  /** 칸 이름표 옆에 붙일 것 */
  extra?: ReactNode
  className?: string
  /** 둘레 칸의 높이를 꽉 채워요 (배우기 오른쪽 칸) */
  fill?: boolean
  /** 실행 화면의 이름 (화면 낭독기) */
  frameTitle?: string
}

const pick = (s: Src, l: Lang) => s[l] ?? ''
/** 고치던 예시. 다른 항목이나 작업대에 다녀와도 남게 화면 밖에 둬요 (새로 고침하면 처음 예시예요). 열쇠는 항목 이름과 처음 코드예요.
 *  배우기는 쓰던 코드를 기록에 따로 남겨서(onSrc) 여기에 두지 않아요 */
const drafts = new Map<string, Src>()

export function Try(p: TryProps) {
  const key = p.onSrc ? '' : p.playNote + JSON.stringify(p.start)
  const [src, setSrc] = useState<Src>(() => drafts.get(key) ?? p.start)
  const [tab, setTab] = useState<Lang>(p.edit[0])
  const [jump, setJump] = useState<{ line: number; n: number } | null>(null)
  const r = useRunner(), id = useId()
  const timer = useRef(0)
  const live = useRef(p)
  live.current = p
  const langs = useMemo(() => {
    const shown = new Set<Lang>(p.edit)
    for (const l of ['html', 'css', 'js'] as Lang[]) if (pick(p.start, l).trim()) shown.add(l)
    return (['html', 'css', 'js'] as Lang[]).filter((l) => shown.has(l)).sort((a, b) => (p.edit.includes(a) ? p.edit.indexOf(a) : 9) - (p.edit.includes(b) ? p.edit.indexOf(b) : 9))
  }, [p.edit, p.start])

  // 할 일 검사는 보이지 않는 따로 된 창에서 돌려요. 검사가 단추를 누르거나 글을 적어도 보이는 화면은 그대로예요
  const go = useCallback((s: Src, auto = false) => {
    clearTimeout(timer.current) // 기다리던 자동 실행은 버려요 (안 그러면 '처음대로' 뒤에 고친 코드가 다시 돌아요)
    const ready = live.current.prep ? live.current.prep(s) : s, signal = r.run(ready, auto), checks = live.current.checks
    if (!signal || !checks?.length) return // 돌리지 않은 코드는 검사도 하지 않아요
    void runOnce(ready, { checks, timeout: 8000, signal }).then((res) => { if (!signal.aborted) live.current.onChecks?.(res.checks ?? checks.map(() => false)) })
  }, [r.run])
  // 처음 코드가 바뀌면(다른 항목을 열면) 새로 시작해요
  useEffect(() => {
    const first = drafts.get(key) ?? p.start
    setSrc(first); setTab(p.edit[0]); live.current.onEdit?.(pick(first, p.edit[0]), true)
    if (p.runOnOpen !== false) go(first, true)
    else { clearTimeout(timer.current); r.stop(); r.clear() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.start])
  useEffect(() => { p.onRunner?.(r) })
  useEffect(() => () => clearTimeout(timer.current), [])

  const change = (l: Lang, v: string) => {
    const next = { ...src, [l]: v }
    setSrc(next)
    if (key) drafts.set(key, next)
    live.current.onSrc?.(next)
    if (l === p.edit[0]) live.current.onEdit?.(v)
    if (live.current.auto !== false) { clearTimeout(timer.current); timer.current = window.setTimeout(() => go(next, true), l === 'js' ? 900 : 450) }
  }
  const reset = () => { drafts.delete(key); setSrc(p.start); live.current.onSrc?.(p.start); live.current.onEdit?.(pick(p.start, p.edit[0])); go(p.start) }
  const changed = langs.some((l) => pick(src, l) !== pick(p.start, l))
  const showPreview = p.preview !== false
  const editable = p.edit.includes(tab)
  const fitH = Math.min(440, Math.max(96, r.height + 4))
  const bare = r.bare && !p.fill
  // 편집기는 내용만큼 자라요 (app.css 의 .try-code, 440px 까지). 칸을 바꿔도 화면이 덜컹이지 않게 가장 긴 칸의 줄 수만큼은 미리 잡아 둬요.
  // 다만 열 줄까지만: CSS 만 긴 예시(만들기)에서 짧은 HTML 칸이 휑해 보이지 않게
  const lines = Math.min(10, Math.max(...langs.map((l) => pick(p.start, l).split('\n').length)))

  return (
    <div className={cx('try', p.fill && 'fill', p.className)}>
      <div className="try-ed">
        <div className="try-bar">
          {langs.length > 1 ? (
            <div className="try-tabs" role="tablist" aria-label="코드 칸">
              {langs.map((l) => <button key={l} type="button" role="tab" id={`${id}t-${l}`} aria-controls={`${id}${l}`} aria-selected={tab === l} data-of={l} onClick={() => setTab(l)}><i aria-hidden />{LANG_NAME[l]}{!p.edit.includes(l) && <small>보기만</small>}</button>)}
            </div>
          ) : <span className="cap" data-of={langs[0]}><i aria-hidden />{LANG_NAME[langs[0]]}{p.extra}</span>}
          <div className="try-acts">
            {changed && !p.fill && <button type="button" className="btn sm text" onClick={reset} title="처음 코드로 되돌려요"><RotateCcw size={14} aria-hidden />처음대로</button>}
            <CopyBtn text={pick(src, tab)} label={`${LANG_NAME[tab]} 코드 복사`} />
            {p.playNote && <button type="button" className="icon-btn sm" title="작업대에서 열기" aria-label="작업대에서 열기" onClick={() => openInPlay(live.current.prep ? live.current.prep(src) : src, p.playNote!, tab)}><ExternalLink size={16} aria-hidden /></button>}
            {r.busy && <button type="button" className="btn sm line" onClick={r.stop}><Square size={12} aria-hidden />멈추기</button>}
            <button type="button" className="btn sm line" onClick={() => go(src)} title={`${MOD}Enter`}><PlayIcon size={14} aria-hidden />실행</button>
          </div>
        </div>
        {langs.map((l) => (
          <div key={l} hidden={tab !== l} {...(langs.length > 1 && { role: 'tabpanel', id: id + l, 'aria-labelledby': `${id}t-${l}` })} className={cx('try-code', l === 'js' && 'term')} style={p.fill ? undefined : { minHeight: Math.min(440, Math.max(88, lines * 23 + 22)) }}>
            <Code lang={l} value={pick(src, l)} onChange={(v) => change(l, v)} label={`${LANG_NAME[l]} 편집기`} readOnly={!p.edit.includes(l)} onRun={() => go(src)} onWord={p.onWord} jump={l === 'js' ? jump : null} />
          </div>
        ))}
        {!editable && <p className="try-ro">이 칸은 보기만 해요. 고칠 칸은 {p.edit.map((l) => LANG_NAME[l]).join(', ')} 이에요.</p>}
      </div>
      {showPreview ? (
        <div className="try-view">
          <span className="cap"><i aria-hidden />실행 화면</span>
          <RunFrame r={r} title={p.frameTitle ?? '실행 화면'} className={cx(bare && 'bare')} style={{ height: bare ? 0 : p.height === 'fit' || p.height === undefined ? fitH : p.height }} />
          {bare && <p className="frame-bare">화면에 그리는 것이 없는 예시예요.{p.console ? ' 결과는 아래 콘솔에 찍혀요.' : ''}</p>}
        </div>
      ) : (
        // 보여 줄 화면이 없어도 코드는 실행 창 안에서 돌아요. 그래서 창을 보이지 않게 둬요
        <RunFrame r={r} title={p.frameTitle ?? '실행 창'} className="frame-off" off />
      )}
      {p.console && (
        <div className="try-con term">
          <span className="cap"><i aria-hidden />콘솔<span className="sp" />{r.lines.length > 0 && <button type="button" className="btn sm text" onClick={r.clear}>비우기</button>}</span>
          <Console lines={r.lines} onJump={(line) => { setTab('js'); setJump({ line, n: Date.now() }) }} />
        </div>
      )}
      {!p.console && r.lines.some((l) => l.kind === 'error' || l.kind === 'note') && (
        <div className="try-con term small"><Console lines={r.lines.filter((l) => l.kind === 'error' || l.kind === 'note')} /></div>
      )}
    </div>
  )
}

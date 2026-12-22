// 실행 화면(갇힌 iframe)과 콘솔.
import { useEffect, useRef, type CSSProperties } from 'react'
import { entryHref } from '../data'
import type { Line, Runner } from '../lib/run'
import { errorEntry } from '../lib/search'
import { cx, Prose } from './bits'

/** 실행 창. sandbox 에 allow-same-origin 을 주지 않아서 안의 코드는 사이트의 기록을 읽지 못해요. off 는 보이지 않는 창이라 Tab 으로도, 화면 낭독기로도 들어가지 않아요 */
export function RunFrame({ r, title = '실행 화면', className, style, off }: { r: Runner; title?: string; className?: string; style?: CSSProperties; off?: boolean }) {
  if (!r.frame) return <div className={cx('frame frame-empty', className)} style={style} />
  return <iframe key={r.frame.n} ref={r.ref} src={r.frame.url} onLoad={r.loaded} title={title} className={cx('frame', className)} style={style} sandbox="allow-scripts allow-forms allow-modals" allow="clipboard-write; fullscreen" allowFullScreen tabIndex={off ? -1 : undefined} aria-hidden={off} />
}

/** 오류 줄 아래의 쉬운 풀이와, 사전에 있는 그 오류의 항목으로 바로 가기. 풀이(lib/explain.ts)가 없는 오류는 항목의 쉬운 설명을 보여 줘요. 그 항목을 보는 중이면 되풀이하지 않아요 */
function ErrHelp({ l }: { l: Line }) {
  const found = errorEntry(l.text), e = found && entryHref('js', found.id) !== location.pathname ? found : undefined, hint = l.hint ?? e?.easy
  return (
    <>
      {hint && <p className="cl-hint"><Prose text={hint} /></p>}
      {e && <a className="cl-more" href={entryHref('js', e.id)}>사전에서 이 오류 보기</a>}
    </>
  )
}

export function Console({ lines, onJump, empty, className }: { lines: Line[]; onJump?: (line: number) => void; empty?: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null)
  // 새 줄이 찍히면 맨 아래로 (사용자가 위를 보고 있으면 그대로 둬요)
  const stick = useRef(true)
  useEffect(() => { const el = box.current; if (el && stick.current) el.scrollTop = el.scrollHeight }, [lines])
  return (
    <div ref={box} className={cx('console', className)} role="log" aria-label="콘솔" tabIndex={0}
      onScroll={(e) => { const el = e.currentTarget; stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 24 }}>
      {lines.length === 0 && <p className="console-empty">{empty ?? 'console.log( ) 로 찍은 값이 여기에 나와요.'}</p>}
      {lines.map((l) => l.kind === 'table' ? (
        <div key={l.id} className="cl cl-table">
          <table><thead><tr>{l.cols!.map((c, i) => <th key={i}>{c}</th>)}</tr></thead>
            <tbody>{l.rows!.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody></table>
        </div>
      ) : (
        <div key={l.id} className="cl" data-kind={l.kind} data-lv={l.lv} style={l.depth ? { paddingLeft: 12 + l.depth * 16 } : undefined}>
          {l.count > 1 && <span className="cl-count" title="같은 줄이 이어서 찍힌 횟수">{l.count}</span>}
          <span className="cl-text">{l.text}</span>
          {l.line ? (onJump
            ? <button type="button" className="cl-line" onClick={() => onJump(l.line!)}>{l.line}번째 줄</button>
            : <span className="cl-line">{l.line}번째 줄</span>) : null}
          {l.kind === 'error' ? <ErrHelp l={l} /> : l.hint && <p className="cl-hint"><Prose text={l.hint} /></p>}
        </div>
      ))}
    </div>
  )
}

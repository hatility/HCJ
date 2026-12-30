// JS 항목의 그림: 처음 값 → 식 → 결과. 값은 배열 칸처럼 상자로 그려서, 무엇이 남고 무엇이 새로 생겼는지 눈으로 봐요.
// 자료는 예시를 진짜로 돌려서 만들어요 (scripts/pics.mjs → data/js/pics/)
import type { ReactNode } from 'react'
import type { JsPicData, PicVal as Val } from '../types'
import { Inline } from '../ui/Pre'
import { cx } from '../ui/bits'

/** 값을 칸의 글로 풀어요 (객체 하나는 통째로도 한 칸이에요: 찾은 것이 배열의 어느 칸인지 알아보게) */
const cells = (v: Val) => typeof v === 'string' ? [v] : Array.isArray(v) ? v : Object.entries(v).map(([k, x]) => `${k}: ${x}`)
const whole = (v: Val) => typeof v === 'string' || Array.isArray(v) ? [] : [`{ ${cells(v).join(', ')} }`]
/** 저쪽에도 있는 칸인지, 칸마다 한 번씩만 짝지어요 */
function kept(v: Val, other: Val): boolean[] {
  const pool = [...cells(other), ...whole(other)]
  return cells(v).map((c) => { const i = pool.indexOf(c); if (i >= 0) pool.splice(i, 1); return i >= 0 })
}
/** 글에서 골라낸 조각을 차례로 칠해요: '제주도 여행' 에서 '제주도' */
function inked(text: string, parts: string[]): ReactNode {
  const out: ReactNode[] = []
  let at = 0
  for (const p of parts) {
    const s = p.replace(/^'|'$/g, ''), i = s ? text.indexOf(s, at) : -1
    if (i < 0) continue
    out.push(text.slice(at, i), <mark key={i}>{s}</mark>)
    at = i + s.length
  }
  return out.length ? [...out, text.slice(at)] : text
}

function Cells({ v, other, from, at }: { v: Val; other?: Val; from?: boolean; at?: number }) {
  const same = other === undefined ? [] : kept(v, other)
  // 양쪽에 다 있는 칸은 옅게(같은 색끼리 이어 봐요), 새로 생긴 칸은 진하게, 없어진 칸은 흰 바탕 그대로
  const mark = (i: number) => same[i] || at === i ? 'keep' : from ? undefined : 'new'
  if (typeof v === 'string') return <span className="cells"><i data-m={from ? undefined : 'new'}>{from && other !== undefined ? inked(v, cells(other).filter((c) => c[0] === "'")) : v}</i></span>
  // <li>우산</li> 처럼 요소를 적은 칸은 자리 번호 없이 따로 떼어 놓아요
  if (Array.isArray(v)) return <span className={cx('cells', /^</.test(v[0]) ? 'tags' : 'list')}>{v.length ? v.map((x, i) => <i key={i} data-m={mark(i)}>{x || <em>빈 칸</em>}</i>) : <i><em>빈 배열</em></i>}</span>
  return <span className="cells">{Object.entries(v).map(([k, x], i) => <i key={k} data-m={mark(i)}><b>{k}</b>{x}</i>)}</span>
}

/** 정규식 모음의 그림: 글에서 찾은 곳을 칠하고, 그 아래에 정규식을 적어요. g 가 없는 정규식은 처음 하나만 찾아요 */
export function Hit({ hit: [re, text], big }: { hit: [string, string]; big?: boolean }) {
  const [, body, flags] = re.match(/^\/([^]+)\/(\w*)$/)!, out: ReactNode[] = []
  let at = 0, found: Iterable<RegExpMatchArray | null> = []
  try { const rx = new RegExp(body, flags); found = rx.global ? text.matchAll(rx) : [text.match(rx)] } catch { /* v 를 모르는 브라우저(사파리 16)에서는 칠하지 않고 글만 보여 줘요 */ }
  for (const m of found) if (m?.[0]) { out.push(text.slice(at, m.index), <mark key={m.index}>{m[0]}</mark>); at = m.index! + m[0].length }
  return <div data-l="js" className={cx('js-pic', 'hit', big && 'big')}><p className="hit-text">{out}{text.slice(at)}</p><p className="do"><Inline lang="js" code={re} /></p></div>
}

/** 응답 번호 · 헤더의 그림: 브라우저는 왼쪽에서, 서버는 오른쪽에서 말해요 */
export const Talk = ({ talk, big }: { talk: [string, string][]; big?: boolean }) =>
  <div data-l="js" className={cx('js-pic', 'talk', big && 'big')}>{talk.map(([who, line], i) => <p key={i} data-who={who}>{who !== talk[i - 1]?.[0] && <small>{who}</small>}<code>{line.split(' ').map((w, j) => <span key={j}>{w} </span>)}</code></p>)}</div>

export function JsPic({ p, ret, big }: { p: JsPicData; ret?: string; big?: boolean }) {
  const longest = (i: 0 | 1) => Math.max(...p.rows!.map((r) => r[i].length))
  if (p.rows) return <div data-l="js" className={cx('js-pic', 'rows', big && 'big', (p.rows.some(([a, b]) => a.length + b.length > 28) || longest(0) + longest(1) > 33) && 'tall')}>{p.rows.map(([a, b]) => <p key={a}><Inline lang="js" code={a} /><span className="cells"><i data-m="new">{b}</i></span></p>)}</div>
  // 자리 번호를 돌려주는 식(indexOf · findIndex · binarySearch)은 그 번호의 칸을 칠해요
  const at = /(ndex(Of)?|Search)\(/.test(p.do!) && typeof p.to === 'string' ? Number(p.to) : undefined
  return (
    <div data-l="js" className={cx('js-pic', big && 'big', p.set && 'no-at')}>
      {p.of !== undefined && <p>{big && <small><code>{p.as}</code></small>}<Cells v={p.of} other={at === undefined ? p.to : undefined} from at={at} /></p>}
      <p className="do">{big && <small>식</small>}<Inline lang="js" code={p.do!} /></p>
      {p.log ? <div className="log">{p.log.map(([lv, text, deep], i) => <p key={i} data-lv={lv} style={deep ? { paddingLeft: 24 } : undefined}>{text}</p>)}</div>
        : p.to !== undefined ? <p className="to">{big && <small>{p.self ? <code>{p.as}</code> : '결과'}</small>}<Cells v={p.to} other={p.of} /></p>
        : ret && !big && <p className="to"><span>{ret}</span></p>}
    </div>
  )
}

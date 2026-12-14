// JS 항목의 그림: 처음 값 → 식 → 결과. 값은 배열 칸처럼 상자로 그려서, 무엇이 남고 무엇이 새로 생겼는지 눈으로 봐요.
// 자료는 예시를 진짜로 돌려서 만들어요 (scripts/pics.mjs → data/js/pics.json)
import type { ReactNode } from 'react'
import PICS from '../data/js/pics.json'
import { Inline } from '../ui/Pre'
import { cx } from '../ui/bits'

type Val = string | string[] | Record<string, string>
export interface Pic {
  /** 식에 쓴 변수의 이름과 처음 값 */
  as?: string
  of?: Val
  do?: string
  to?: Val
  /** to 가 돌려준 값이 아니라 바뀐 그 변수예요 (push 처럼 원본을 바꾸는 것) */
  self?: 1
  /** 식과 결과 여러 줄 */
  rows?: [string, string][]
  /** 콘솔에 찍힌 줄: 종류(log · warn · error), 글, 들여 쓴 단계 */
  log?: [string, string, number?][]
}
/** 항목 이름에 constructor 가 있어서, 객체가 물려받은 것 말고 적어 둔 것만 봐요 */
export const picOf = (id: string): Pic | undefined => Object.hasOwn(PICS, id) ? (PICS as unknown as Record<string, Pic>)[id] : undefined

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

export function JsPic({ p, ret, big }: { p: Pic; ret?: string; big?: boolean }) {
  if (p.rows) return <div data-l="js" className={cx('js-pic', 'rows', big && 'big')}>{p.rows.map(([a, b]) => <p key={a}><Inline lang="js" code={a} /><span className="cells"><i data-m="new">{b}</i></span></p>)}</div>
  // 자리 번호를 돌려주는 식(indexOf · findIndex)은 그 번호의 칸을 칠해요
  const at = /ndex(Of)?\(/.test(p.do!) && typeof p.to === 'string' ? Number(p.to) : undefined
  return (
    <div data-l="js" className={cx('js-pic', big && 'big')}>
      {p.of !== undefined && <p>{big && <small><code>{p.as}</code></small>}<Cells v={p.of} other={p.to} from at={at} /></p>}
      <p className="do">{big && <small>식</small>}<Inline lang="js" code={p.do!} /></p>
      {p.log ? <div className="log">{p.log.map(([lv, text, deep], i) => <p key={i} data-lv={lv} style={deep ? { paddingLeft: 24 } : undefined}>{text}</p>)}</div>
        : p.to !== undefined ? <p className="to">{big && <small>{p.self ? <code>{p.as}</code> : '결과'}</small>}<Cells v={p.to} other={p.of} /></p>
        : ret && !big && <p className="to"><span>{ret}</span></p>}
    </div>
  )
}

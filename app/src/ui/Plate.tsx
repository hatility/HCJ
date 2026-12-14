// 도판: 화면 그림에서 궁금한 곳의 이름을 선으로 짚어 줘요 (그림 사전의 한 쪽처럼).
//  생김새는 아는데 이름을 모를 때 찾는 길이에요. 이름은 사전 항목에서 가져와서 서로 어긋나지 않아요.
import { entryHref, resolve } from '../data'
import { Names } from './bits'

/** [이름표가 놓이는 쪽, 이름표 높이, 짚는 자리 x, y, 항목]. 자리는 가운데 620 × 424 칸에서 잰 값이에요 */
export const PINS: [side: 'l' | 'r', y: number, px: number, py: number, ref: string][] = [
  ['l', 36, 196, 34, 'css:border-radius'],
  ['l', 112, 250, 108, 'html:img'],
  ['l', 190, 200, 188, 'html:h1'],
  ['l', 268, 258, 262, 'css:gap'],
  ['r', 60, 433, 78, 'css:box-shadow'],
  ['r', 140, 418, 186, 'js:fetch'],
  ['r', 218, 404, 250, 'js:array-for-each'],
  ['r', 296, 400, 322, 'html:button'],
  ['r', 368, 360, 336, 'js:event-click'],
]
const DAYS = [['월', 'sun'], ['화', 'cloud'], ['수', 'rain'], ['목', 'sun']]

export function Plate() {
  const pins = PINS.map(([side, y, px, py, ref]) => ({ side, y, px, py, ...resolve(ref, 'html')! }))
  return (
    <figure className="plate">
      <div className="plate-in">
        <div className="pg" aria-hidden>
          <svg viewBox="0 0 240 132"><rect width="240" height="132" fill="#cfdcff" /><circle cx="62" cy="44" r="20" fill="#ffc933" /><path d="M0 96 62 52l36 28 46-44 96 70v26H0z" fill="#2f5bd8" /><path d="M0 108q30-10 60 0t60 0 60 0 60 0v24H0z" fill="#17191e" /></svg>
          <div className="pg-t"><b>제주</b><b>22°</b></div><p>맑음, 바람 조금</p>
          <div className="pg-days">{DAYS.map(([d, w]) => <span key={d}><i data-w={w} />{d}</span>)}</div>
          <div className="pg-btn">일정에 담기</div>
        </div>
        <svg className="plate-ln" viewBox="0 0 620 424" aria-hidden>
          {pins.map((p) => <path key={p.entry.id} data-l={p.lang} d={p.side === 'l' ? `M160 ${p.y}h16L${p.px} ${p.py}` : `M460 ${p.y}h-16L${p.px} ${p.py}`} />)}
        </svg>
        {pins.map((p, i) => <i key={p.entry.id} className="pin" data-l={p.lang} style={{ left: `${(p.px / 620) * 100}%`, top: `${(p.py / 424) * 100}%` }} aria-hidden><b>{i + 1}</b></i>)}
      </div>
      <ol className="plate-names">
        {pins.map((p) => <li key={p.entry.id} className={p.side} style={{ top: `${(p.y / 424) * 100}%` }}><a href={entryHref(p.lang, p.entry.id)} data-l={p.lang}><Names e={p.entry} /></a></li>)}
      </ol>
    </figure>
  )
}

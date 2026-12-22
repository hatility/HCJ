// 그림 글자: 묶음 27개의 그림과 큰 글자 HCJ. 말로 읽기 전에 그림으로 알아보게 해요.
//  48칸 바둑판에 속을 채운 도형으로만 그려요. 색은 넷: c 언어의 색 · t 그 색을 옅게 · k 먹색 · w 바탕 (app.css 의 .art)
import { useEffect, useRef, type ReactNode } from 'react'
import type { Lang } from '../types'

/** 묶음(plan.ts 의 FAMILIES) id → 그림 */
export const ART: Record<Lang, Record<string, ReactNode>> = {
  html: {
    frame: <><rect className="c" x="4" y="5" width="40" height="9" rx="2"/><rect className="k" x="4" y="17" width="26" height="16" rx="2"/><rect className="t" x="33" y="17" width="11" height="16" rx="2"/><rect className="c" x="4" y="36" width="40" height="7" rx="2"/></>,
    text: <><rect className="k" x="4" y="6" width="26" height="9" rx="2"/><rect className="c" x="4" y="20" width="40" height="5" rx="1.5"/><rect className="c" x="4" y="29" width="40" height="5" rx="1.5"/><rect className="c" x="4" y="38" width="27" height="5" rx="1.5"/></>,
    table: <><rect className="k" x="4" y="6" width="40" height="10" rx="2"/><rect className="c" x="4" y="19" width="12" height="11" rx="1.5"/><rect className="t" x="18" y="19" width="12" height="11" rx="1.5"/><rect className="t" x="32" y="19" width="12" height="11" rx="1.5"/><rect className="c" x="4" y="33" width="12" height="11" rx="1.5"/><rect className="t" x="18" y="33" width="12" height="11" rx="1.5"/><rect className="t" x="32" y="33" width="12" height="11" rx="1.5"/></>,
    form: <><rect className="c" x="4" y="7" width="40" height="17" rx="3"/><rect className="w" x="7" y="10" width="34" height="11" rx="1"/><rect className="k" x="10.5" y="12" width="2.6" height="7"/><rect className="k" x="4" y="29" width="25" height="13" rx="3"/><rect className="w" x="10" y="34.2" width="13" height="2.6" rx="1.3"/></>,
    media: <><rect className="c" x="4" y="7" width="40" height="34" rx="3"/><circle className="w" cx="14.5" cy="17.5" r="4.5"/><path className="k" d="M4 36 16.5 24l8 8L33 21l11 13v4a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z"/></>,
    active: <><path className="k" d="M8 5h32a3 3 0 0 1 3 3v15a3 3 0 0 1-3 3H29l-5 6-5-6H8a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z"/><rect className="w" x="11" y="11" width="19" height="3" rx="1.5"/><rect className="w" x="11" y="17" width="12" height="3" rx="1.5"/><rect className="c" x="12" y="35" width="24" height="9" rx="3"/></>,
    attr: <><path className="c" d="M6 14h23.5a3 3 0 0 1 2.2 1L41 25a3 3 0 0 1 0 4l-9.3 10a3 3 0 0 1-2.2 1H6a3 3 0 0 1-3-3V17a3 3 0 0 1 3-3z"/><circle className="w" cx="32" cy="27" r="3.2"/><path className="kl" d="M32 27C40 26 42 17 39 6" strokeWidth="2.6"/><rect className="w" x="9" y="22" width="14" height="3" rx="1.5"/><rect className="w" x="9" y="29" width="9" height="3" rx="1.5"/></>,
    idea: <><path className="kl" d="M24 15v9M10 31v-7h28v7M24 24v7" strokeWidth="2.6"/><rect className="k" x="17" y="4" width="14" height="12" rx="2"/><rect className="c" x="3.5" y="30" width="13" height="13" rx="2"/><rect className="c" x="17.5" y="30" width="13" height="13" rx="2"/><rect className="c" x="31.5" y="30" width="13" height="13" rx="2"/></>,
    make: <><rect className="k" x="4" y="5" width="40" height="11" rx="2"/><rect className="c" x="4" y="19" width="19" height="24" rx="2"/><rect className="t" x="26" y="19" width="18" height="10" rx="2"/><path className="kl" d="M35 32v11M29.5 37.5h11" strokeWidth="3.4"/></>,
  },
  css: {
    box: <><rect className="t" x="4" y="4" width="40" height="40" rx="3"/><rect className="c" x="11" y="11" width="26" height="26" rx="2"/><rect className="k" x="18" y="18" width="12" height="12" rx="1"/></>,
    color: <><circle className="c" cx="17.5" cy="20" r="13.5"/><circle className="t" cx="30.5" cy="28" r="13.5"/><path className="k" d="M18.2 33.5a13.5 13.5 0 0 0 11.6-19 13.5 13.5 0 0 0-11.6 19z"/></>,
    type: <><text className="k" x="24" y="33" textAnchor="middle" fontSize="36" fontWeight="800">가</text><rect className="c" x="5" y="39.5" width="38" height="4.5" rx="1.5"/></>,
    layout: <><rect className="c" x="4" y="4" width="18" height="40" rx="2"/><rect className="k" x="25" y="4" width="19" height="13" rx="2"/><rect className="t" x="25" y="20" width="19" height="24" rx="2"/></>,
    motion: <><circle className="t" cx="8" cy="39" r="4"/><circle className="t" cx="14" cy="27" r="5"/><circle className="c" cx="23" cy="17.5" r="6.5"/><circle className="k" cx="36" cy="13" r="9"/></>,
    select: <><rect className="t" x="4" y="4" width="17" height="17" rx="2"/><rect className="c" x="24" y="4" width="17" height="17" rx="2"/><rect className="t" x="4" y="24" width="17" height="17" rx="2"/><rect className="t" x="24" y="24" width="17" height="17" rx="2"/><path className="k ring" d="M28 13v25l6.2-5.6 4.1 9.4 4.6-2-4.1-9.2 8.2-.5z" strokeWidth="2.4"/></>,
    value: <><path className="kl" d="M5 11h38M5 5.5v11M43 5.5v11" strokeWidth="2.8"/><rect className="c" x="3" y="22" width="42" height="20" rx="2.5"/><path className="wl" d="M10 22v9M17 22v6M24 22v9M31 22v6M38 22v9" strokeWidth="2.4"/></>,
    rule: <><path className="cl" d="M17 6c-7 0-6 4-6 9s-1 8-6 9c5 1 6 4 6 9s-1 9 6 9M31 6c7 0 6 4 6 9s1 8 6 9c-5 1-6 4-6 9s1 9-6 9" strokeWidth="4.4"/><rect className="k" x="19" y="17" width="10" height="4.6" rx="1"/><rect className="k" x="19" y="26.5" width="10" height="4.6" rx="1"/></>,
    make: <><circle className="c" cx="31.5" cy="17" r="9"/><path className="cl" d="M31.5 2.6v1M42.2 6.4l-.7.7M45.9 17h-1M20.8 6.4l.7.7" strokeWidth="3.2"/><path className="k ring" d="M13.5 43a9.5 9.5 0 0 1-1.2-18.9A11.5 11.5 0 0 1 34 26.2 8.5 8.5 0 0 1 34.5 43z" strokeWidth="2.6"/></>,
  },
  js: {
    syntax: <><path className="kl" d="M10 24h8c9 0 6-13 15-13M18 24c9 0 6 13 15 13" strokeWidth="3"/><circle className="k" cx="9" cy="24" r="6"/><rect className="c" x="31" y="4.5" width="13" height="13" rx="2"/><rect className="c" x="31" y="30.5" width="13" height="13" rx="2"/></>,
    func: <><path className="kl" d="M9 24h30" strokeWidth="3"/><circle className="c" cx="7.5" cy="24" r="5"/><rect className="k" x="15.5" y="8" width="17" height="32" rx="3"/><path className="w" d="m21 18 8 6-8 6z"/><rect className="c" x="36" y="19" width="10" height="10" rx="1.5"/></>,
    value: <><circle className="c" cx="13.5" cy="14" r="9.5"/><rect className="k" x="26" y="4.5" width="18" height="18" rx="2"/><path className="t" d="M24 25.5 36 45H12z"/></>,
    array: <><rect className="c" x="2" y="13" width="10" height="17" rx="1.5"/><rect className="k" x="13.5" y="13" width="10" height="17" rx="1.5"/><rect className="c" x="25" y="13" width="10" height="17" rx="1.5"/><rect className="c" x="36.5" y="13" width="10" height="17" rx="1.5"/><circle className="t" cx="7" cy="37" r="2.2"/><circle className="k" cx="18.5" cy="37" r="2.2"/><circle className="t" cx="30" cy="37" r="2.2"/><circle className="t" cx="41.5" cy="37" r="2.2"/></>,
    object: <><rect className="k" x="4" y="6" width="11" height="9" rx="1.5"/><rect className="c" x="18" y="6" width="26" height="9" rx="1.5"/><rect className="k" x="4" y="19.5" width="11" height="9" rx="1.5"/><rect className="c" x="18" y="19.5" width="17" height="9" rx="1.5"/><rect className="k" x="4" y="33" width="11" height="9" rx="1.5"/><rect className="c" x="18" y="33" width="22" height="9" rx="1.5"/></>,
    async: <><circle className="c" cx="24" cy="24" r="20"/><path className="k" d="M24 24V4a20 20 0 0 1 17.3 30z"/><path className="wl" d="M24 12v12l9 5.2" strokeWidth="3.6"/></>,
    dom: <><rect className="c" x="3" y="6" width="42" height="36" rx="3"/><path className="k" d="M6 6h36a3 3 0 0 1 3 3v6H3V9a3 3 0 0 1 3-3z"/><rect className="w" x="8" y="20" width="15" height="17" rx="1.5"/><rect className="w" x="27" y="21" width="13" height="3.6" rx="1.5"/><rect className="w" x="27" y="28" width="9" height="3.6" rx="1.5"/></>,
    web: <><circle className="c" cx="22" cy="26" r="18"/><path className="wl" d="M5.5 26h33M22 10c-9 8-9 24 0 32M22 10c9 8 9 24 0 32" strokeWidth="2.4"/><path className="k ring" d="M37 3a8 8 0 0 1 8 8c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 8-8z" strokeWidth="2"/><circle className="w" cx="37" cy="11" r="2.8"/></>,
    make: <>{[0, 45, 90, 135].map((a) => <rect key={a} className="c" x="19.5" y="3" width="9" height="42" rx="2.5" transform={`rotate(${a} 24 24)`}/>)}<circle className="c" cx="24" cy="24" r="15.5"/><circle className="k" cx="24" cy="24" r="10"/><path className="w" d="m20.8 18.2 9 5.8-9 5.8z"/></>,
  },
}

export function Picto({ l, id, size = 52 }: { l: Lang; id: string; size?: number }) {
  return <svg className="art" data-l={l} width={size} height={size} viewBox="0 0 48 48" aria-hidden>{ART[l][id]}</svg>
}

/** 로고: 첫 화면의 H 를 세 색으로. 왼쪽 기둥은 HTML, 들보는 CSS, 오른쪽 기둥은 JS 예요. 탭 아이콘(public/favicon.svg)도 같은 그림이에요 */
export const Logo = ({ size = 30 }: { size?: number }) => (
  <svg className="logo" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <rect className="logo-bg" width="64" height="64" rx="14" /><rect x="12" y="12" width="13" height="40" rx="3" fill="#ff6f3c" /><rect x="39" y="12" width="13" height="40" rx="3" fill="#ffcc33" /><rect x="22" y="24" width="20" height="16" rx="2.5" fill="#5b82ff" />
  </svg>
)

/** 큰 글자 H · C · J. 글자마다 그 언어가 하는 일을 그렸어요: H 는 기둥에 들보를 얹은 뼈대, C 는 보는 눈(see), J 는 튀는 공.
 *  그 언어의 색을 칠한 바탕 위에 얹어 써요 (대문의 기둥 · 목차의 띠) */
/** J 의 공은 새로 고칠 때마다 한 번만 튀어요. 다른 화면에 다녀오거나 마우스를 올렸다 떼도 다시 튀지 않아요 */
let hopped = false

export function Letter({ l }: { l: Lang }) {
  const eye = useRef<SVGGElement>(null)
  const hop = useRef(!hopped).current
  useEffect(() => { if (l === 'js') hopped = true }, [l])
  // 눈동자가 마우스(손가락)를 따라봐요
  useEffect(() => {
    const g = eye.current
    if (!g || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const look = (e: PointerEvent) => {
      const b = g.ownerSVGElement!.getBoundingClientRect()
      const x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2, far = Math.hypot(x, y) || 1, r = Math.min(10, far / 24)
      g.setAttribute('transform', `translate(${(x / far) * r} ${(y / far) * r})`)
    }
    window.addEventListener('pointermove', look, { passive: true })
    return () => window.removeEventListener('pointermove', look)
  }, [l])
  return (
    <svg className="letter" viewBox={`0 0 ${{ html: 104, css: 120, js: 84 }[l]} 120`} aria-hidden>
      {l === 'html' ? <><rect className="w" width="34" height="120" rx="5" /><rect className="w" x="70" width="34" height="120" rx="5" /><rect className="k beam" x="29" y="43" width="46" height="34" rx="4" /></>
        : l === 'css' ? <><path className="w" d="M104.6 20A60 60 0 1 0 104.6 100L81.5 79.2A29 29 0 1 1 81.5 40.8Z" /><g ref={eye}><circle className="k" cx="60" cy="60" r="17" /><circle className="w" cx="66" cy="54" r="5" /></g></>
        : <><path className="k" d="M55 0h24a5 5 0 0 1 5 5v73a42 42 0 0 1-84 0 5 5 0 0 1 5-5h24a5 5 0 0 1 5 5 8 8 0 0 0 16 0V5a5 5 0 0 1 5-5z" /><circle className={hop ? 'w ball' : 'w'} cx="17" cy="52" r="17" /></>}
    </svg>
  )
}

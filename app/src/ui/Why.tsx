// ‘왜 안 되지?’: 안 될 때와 고친 뒤를 나란히 놓고, 어느 줄을 고쳤는지 보여 줘요. 목록의 카드에는 그림(Pair)만 들어가요.
import { useMemo, useState, type ReactNode } from 'react'
import type { AnyEntry, JsPicData, Lang } from '../types'
import { diff, mended } from '../lib/diff'
import { tokens, type Tok } from '../lib/highlight'
import { siteFiles } from '../lib/run'
import { Inline, paint } from './Pre'
import { Shot } from './Stage'
import { say } from './bits'

const SIDE = ['안 될 때', '고친 뒤']
/** 왜 안 되지? 항목이 쓰는 칸 (세 언어의 칸이 조금씩 달라요: HTML 은 css 를, CSS 는 html 을 둘이 같이 써요) */
interface Broken { bad: string; code: string; html?: string; css?: string; views?: [string, string]; w?: number; still?: number; pic?: JsPicData }

/** 두 모습. HTML · CSS 는 그린 모습을 나란히, JS 는 고친 줄과 콘솔에 찍힌 것을 위아래로. 읽을 글은 이름과 설명에 다 있어서 낭독기에는 그림으로 둬요 */
export function Pair({ lang, e }: { lang: Lang; e: AnyEntry }) {
  const { bad, code, html = '', css = '', views, w, still, pic } = e as AnyEntry & Broken
  const site = (s: string) => siteFiles(s, import.meta.env.BASE_URL)
  if (lang === 'js') return (
    <div className="pair js" data-l="js" aria-hidden="true">
      {pic?.rows?.map(([line, out], i) => <figure key={i}><figcaption>{SIDE[i]}</figcaption><Inline lang="js" code={line} /><span className="cells"><i data-m={i ? 'new' : undefined}>{out}</i></span></figure>)}
    </div>
  )
  return (
    <div className="pair" data-l={lang} aria-hidden="true">
      {[bad, code].map((src, i) => (
        <figure key={i}>
          <Shot html={site(views?.[i] ?? (lang === 'html' ? src : html))} css={site(lang === 'html' ? css : views ? '' : src)} make w={w} still={still}><Inline lang={lang} code={src} /></Shot>
          <figcaption>{SIDE[i]}</figcaption>
        </figure>
      ))}
    </div>
  )
}

/** 줄마다 나눈 색칠 조각. 한 줄만 따로 칠하면 'width: 120px' 이 선언인지 알 수 없어서, 통째로 칠한 다음에 나눠요 */
const rows = (code: string, lang: Lang) => tokens(code, lang).reduce<Tok[][]>((out, t) => {
  t.text.split('\n').forEach((text, i) => { if (i) out.push([]); if (text) out.at(-1)!.push({ ...t, text }) })
  return out
}, [[]])

/** 항목 화면의 앞부분: 큰 그림과 고친 줄 */
export function Why({ lang, e }: { lang: Lang; e: AnyEntry }) {
  const { bad, code } = e as AnyEntry & Broken
  const lines = useMemo(() => { const was = rows(bad, lang), now = rows(code, lang); return diff(bad, code).map(([mark, , at]) => [mark, (mark === '+' ? now : was)[at] ?? []] as const) }, [bad, code, lang])
  return (
    <>
      <Pair lang={lang} e={e} />
      <section className="sec">
        <h3>고친 곳</h3>
        <pre className="pre fix" role="group" tabIndex={0} aria-label="고친 곳">
          {lines.map(([mark, toks], i) => {
            const As = mark === '-' ? 'del' : mark === '+' ? 'ins' : 'span'
            return <As key={i}><i aria-hidden="true">{mark === '-' ? '−' : mark}</i><code>{paint(toks)}</code></As>
          })}
        </pre>
      </section>
    </>
  )
}

/**
 * 안 되는 코드와 고친 코드 가운데 무엇을 돌려 볼지. 단추로 바꾸거나, 편집기에서 직접 고쳐요.
 * 안 되는 코드에는 벌레가 붙어 있어요: 고치면 달아나고, 벌레를 눌러도 고친 코드로 바뀌어요 (장난이라 낭독기에는 알리지 않아요. 같은 일을 하는 단추가 바로 옆에 있어요)
 */
export function useSwap({ bad, code = '' }: { bad?: string; code?: string }, name = '안 되는 코드'): { wrong: boolean; swap: ReactNode; onEdit?: (now: string, opened?: boolean) => void } {
  const [wrong, setWrong] = useState(!!bad), [caught, setCaught] = useState(false)
  if (!bad) return { wrong, swap: null }
  const set = (w: boolean) => { if (w === wrong) return; setWrong(w); setCaught(false) }
  return {
    wrong,
    swap: (
      <div className="swap">
        <div className="seg" role="group" aria-label="돌려 볼 코드">
          <button type="button" aria-pressed={wrong} onClick={() => set(true)}>{name}</button>
          <button type="button" aria-pressed={!wrong} onClick={() => set(false)}>고친 코드</button>
        </div>
        <i className="bug" data-gone={!wrong || caught || undefined} aria-hidden="true" onClick={() => { set(false); say('버그를 잡았어요. 고친 코드로 바꿨어요.') }} />
      </div>
    ),
    onEdit: (now, opened) => {
      const ok = mended(now, bad, code)
      if (!wrong || ok === caught) return
      setCaught(ok)
      if (ok && !opened) say('직접 고쳤네요. 버그가 달아났어요.')
    },
  }
}

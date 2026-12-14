// 항목의 작은 그림. 목차와 첫 화면의 카드가 같이 써요.
//  HTML 은 브라우저가 그린 모습, CSS 는 첫 값을 넣은 무대, 선택자는 그 글자, JS 는 처음 값 → 식 → 결과예요.
//  그림이 없는 것(if · for 같은 문장, @규칙)은 코드의 앞부분을 보여 줘요.
import type { ReactNode } from 'react'
import type { AnyEntry, CssEntry, HtmlEntry, JsEntry, Lang } from '../types'
import { entryHref } from '../data'
import { JsPic, picOf } from '../js/JsPic'
import { siteFiles } from '../lib/run'
import { Inline } from './Pre'
import { Shot, Stage } from './Stage'
import { Names, koSpace } from './bits'

/** 작은 그림으로 그릴 수 없는 것: 스크립트가 있어야 보이는 요소, 스크립트가 채울 빈 목록 · 빈 값 칸 */
const UNSEEN = /<(fencedframe|canvas)\b|<(ul|output)\b[^>]*><\/\2>/i
const head = (code: string) => code.split('\n').slice(0, 6).join('\n')

function pic(lang: Lang, entry: AnyEntry, big?: boolean): ReactNode {
  if (lang === 'html') {
    const e = entry as HtmlEntry
    const code = <Inline lang="html" code={head(e.code)} />
    return e.nosee || UNSEEN.test(e.code) ? code : <Shot html={siteFiles(e.view ?? e.code, import.meta.env.BASE_URL)} css={e.css}>{code}</Shot>
  }
  if (lang === 'css') {
    const e = entry as CssEntry
    if (big && e.demo) return <div className="trio" data-on={e.demo.on}>{e.demo.vals.slice(0, e.demo.on === 'text' ? 2 : 3).map(([v]) => <Stage key={v} entry={e} value={v} lazy still />)}</div>
    return e.demo ? <Stage entry={e} value={e.demo.vals[0][0]} lazy still /> : e.sel ? <code className="big">{koSpace(e.sel.pick)}</code> : <Inline lang="css" code={head(e.code ?? '')} />
  }
  const p = picOf(entry.id)
  return p ? <JsPic p={p} ret={(entry as JsEntry).ret} /> : <Inline lang="js" code={head((entry as JsEntry).code)} />
}

/** 그림만. big 은 첫 화면 · 소개의 큰 그림이에요: CSS 는 값 셋을 나란히 둬서 무엇이 달라지는지 보여 줘요 */
export const Thumb = ({ lang, e, big }: { lang: Lang; e: AnyEntry; big?: boolean }) => <div className="card-pic">{pic(lang, e, big)}</div>
export function Card({ lang, e, big, children }: { lang: Lang; e: AnyEntry; big?: boolean; children?: ReactNode }) {
  return <a className="card" data-l={lang} href={entryHref(lang, e.id)}><Thumb lang={lang} e={e} big={big} /><Names e={e} />{children}</a>
}

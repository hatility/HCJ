// 항목의 작은 그림. 목차와 첫 화면의 카드가 같이 써요.
//  HTML 은 브라우저가 그린 모습, CSS 는 첫 값을 넣은 무대, 선택자는 그 글자(골라내기는 고른 모습), JS 는 처음 값 → 식 → 결과예요.
//  만들기는 다 만든 모습이에요 (JS 는 돌린 뒤의 화면). 낭독기가 읽는 것(aria · role)은 읽는 말을 말풍선으로 붙여요.
//  왜 안 되지? 는 안 될 때와 고친 뒤를 나란히 놓아요 (ui/Why.tsx). 정규식 모음은 찾은 곳을 칠하고, 응답 번호는 주고받는 말을 적어요 (js/JsPic.tsx).
//  그림이 없는 것(if · for 같은 문장, @규칙)은 코드의 앞부분을 보여 줘요.
import { memo, type CSSProperties, type ReactNode } from 'react'
import type { AnyEntry, CssEntry, HtmlEntry, JsEntry, Lang } from '../types'
import { entryHref, hasBody } from '../data'
import { Hit, JsPic, Talk } from '../js/JsPic'
import { siteFiles } from '../lib/run'
import { Inline } from './Pre'
import { SEL_CSS, Shot, Stage, selRule } from './Stage'
import { Pair } from './Why'
import { Names, Say, koSpace } from './bits'

/** 작은 그림으로 그릴 수 없는 것: 스크립트가 있어야 보이는 요소, 스크립트가 채울 빈 목록 · 빈 값 칸 */
const UNSEEN = /<(fencedframe|canvas)\b|<(ul|output)\b[^>]*><\/\2>/i
const head = (code: string) => code.split('\n').slice(0, 6).join('\n')
/** 문서 정보(meta · link …)의 카드는 겉의 head 를 벗기고 그 안쪽 줄부터 보여 줘요. html · head 항목은 얼개가 주인공이라 그대로 둬요 */
function inHead(e: HtmlEntry): string {
  const inner = /^<(html|head)>/.test(e.name) ? null : e.code.match(/<head>\n([^]*?)\n *<\/head>/)?.[1]
  return inner ? inner.replace(new RegExp(`^ {${inner.search(/\S/)}}`, 'gm'), '') : e.code
}
/** 연습 파일(mountain.svg …)의 이름을 이 사이트의 주소로 */
const site = (code = '') => siteFiles(code, import.meta.env.BASE_URL)

function pic(lang: Lang, entry: AnyEntry, big?: boolean): ReactNode {
  // 본문(예시 코드 · 무대)이 아직 안 왔으면 그리지 않아요. 오면 화면이 다시 그려요 (data/index.ts 의 load)
  if (!hasBody(entry)) return null
  if (entry.kind === 'why') return <Pair lang={lang} e={entry} />
  if (lang === 'html') {
    const e = entry as HtmlEntry
    const code = <Inline lang="html" code={head(e.nosee ? inHead(e) : e.code)} />
    const shot = e.nosee || UNSEEN.test(e.view ?? e.code) ? code : <Shot html={site(e.view ?? e.code)} css={site(e.css)} make={e.kind === 'make'} w={e.w} still={e.still}>{code}</Shot>
    return e.say ? <div className="say-pic">{shot}<Say text={e.say} /></div> : shot
  }
  if (lang === 'css') {
    const e = entry as CssEntry
    if (e.code && (/^(make|vs|val)$/.test(e.kind) || e.cat === 'idea' || (e.kind === 'sel' && !e.sel))) return <Shot html={site(e.html)} css={site(e.code)} make w={e.w} still={e.still}><Inline lang="css" code={head(e.code)} /></Shot>
    if (big && e.demo) return <div className="trio" data-on={e.demo.on}>{e.demo.vals.slice(0, e.demo.on === 'text' ? 2 : 3).map(([v]) => <Stage key={v} entry={e} value={v} lazy still />)}</div>
    if (e.demo) return <Stage entry={e} value={e.demo.vals[0][0]} lazy still />
    // @규칙은 바탕 꾸밈을 건너뛰고 그 규칙부터 보여 줘요
    if (!e.sel) return <Inline lang="css" code={head((e.kind === 'at' && e.code?.match(/^@[^]*/m)?.[0]) || e.code || '')} />
    // 긴 선택자는 낱말 가운데가 아니라 쌍점 앞에서 줄을 바꾸고(form:has( · :user-invalid)), 가장 긴 조각이 한 줄에 들어가게 글자를 줄여요
    const parts = e.sel.pick.split(/(?<=[^:\s])(?=:)|(?<=\s)/)
    const text = <code className="big" style={{ '--n': Math.max(...parts.map((t) => t.trim().length)) } as CSSProperties}><span>{parts.map((t, i) => <i key={i}>{koSpace(t)}</i>)}</span></code>
    // 골라내기는 고른 요소를 칠한 모습으로. 만져야 칠해지는 것은 선택자를 적어요
    return e.cat === 'pick' && !/:(hover|active|focus|user-)/.test(e.sel.pick) ? <Shot html={site(e.sel.html)} css={`${SEL_CSS}\n${selRule(e.sel)}`}>{text}</Shot> : text
  }
  const e = entry as JsEntry, code = <Inline lang="js" code={head(e.code)} />
  if (e.hit) return <Hit hit={e.hit} />
  if (e.talk) return <Talk talk={e.talk} />
  return e.pic?.snap ? <Shot html={site(e.pic.snap)} css={site(e.css)} make w={e.w} still={e.still}>{code}</Shot> : e.pic ? <JsPic p={e.pic} ret={e.ret} /> : code
}

/** 그림만. big 은 첫 화면 · 소개의 큰 그림이에요: CSS 는 값 셋을 나란히 둬서 무엇이 달라지는지 보여 줘요 */
export const Thumb = ({ lang, e, big }: { lang: Lang; e: AnyEntry; big?: boolean }) => <div className="card-pic">{pic(lang, e, big)}</div>
interface CardProps { lang: Lang; e: AnyEntry; big?: boolean; children?: ReactNode }
/** 목록에는 카드가 천 개까지 있어서, 목록을 다시 그릴 때 본문이 새로 온(full) 카드만 다시 그려요 */
const Plain = memo(({ lang, e, big, children }: CardProps & { full: boolean }) =>
  <a className="card" data-l={lang} href={entryHref(lang, e.id)}><Thumb lang={lang} e={e} big={big} /><Names e={e} />{children}</a>)
export const Card = (p: CardProps) => <Plain {...p} full={hasBody(p.e)} />

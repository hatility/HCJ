// 세 언어의 사전이 같이 쓰는 것: 찾기 · 묶음 거름, 목차 화면, 항목 옆 목록, 항목 머리.
// 사전이니 항목은 늘 전부 보여 줘요 (입문 · 전문은 이름의 차례와 설명의 깊이만 바꿔요).
import { useCallback, useDeferredValue, useEffect, useMemo, useReducer, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react'
import { ArrowLeft, ExternalLink, Link2, Search } from 'lucide-react'
import type { AnyEntry, Lang } from '../types'
import { ALL, byId, dataVersion, entryHref, grouped, mdnIsEnglish, mdnUrl } from '../data'
import { FIRST } from '../data/home'
import { CATS, FAMILIES, LANG_NAME, LANG_ROLE } from '../data/plan'
import { search } from '../lib/search'
import { familyOf, go, keepList, useRoute } from '../lib/route'
import { setPrefs } from '../lib/store'
import { sentence } from '../lib/prose'
import { needOf, useReady } from '../lib/need'
import { Badge, Empty, Failed, LvBadge, MarkBtn, Names, Prose, copyText, seams, useLevel, useView } from './bits'
import { Card } from './Pic'
import { Letter, Picto } from './Picto'
import { titleEgg } from '../eggs'

export interface Dict<T extends AnyEntry> {
  q: string
  setQ: (q: string) => void
  /** 거른 묶음 (주소의 ?f=). 항목을 열어도 남아 있어요 */
  family: string
  setFamily: (id: string) => void
  list: T[]
  groups: { family: string; cat: string; items: T[] }[]
  searching: boolean
  /** 잘못 친 말이라서 대신 찾은 말 */
  near?: string
}

/** 언어마다 마지막으로 거른 묶음: 항목의 '목록으로' 가 보던 묶음으로 돌아가요 */
const last: Partial<Record<Lang, string>> = {}
/** 언어마다 찾던 말: 다른 언어에 다녀와도, 뒤로 돌아오면 그대로예요 */
const typed: Partial<Record<Lang, string>> = {}
const listHref = (lang: Lang, f = last[lang]) => `/${lang}${f ? `?f=${f}` : ''}`

export function useDict<T extends AnyEntry>(lang: Lang): Dict<T> {
  const all = ALL[lang] as T[]
  const r = useRoute()
  const asked = familyOf(lang, r.q.get('f'))?.id ?? ''
  const [q, type] = useState(r.y === undefined ? '' : typed[lang] ?? '')
  const setQ = useCallback((s: string) => { type(s); typed[lang] = s }, [lang])
  const [family, set] = useState(asked)
  // 목차 화면의 묶음은 주소를 따르고, 항목을 연 동안에는 옆 목록만 걸러요. 찾던 말은 돌아왔을 때(y)만 남겨요
  useEffect(() => { if (!r.arg) { set(asked); last[lang] = r.q.get('f') === 'all' ? 'all' : asked; if (r.y === undefined) setQ('') } }, [r, asked, lang, setQ])
  const setFamily = useCallback((f: string) => { set(f); last[lang] = f }, [lang])
  const dq = useDeferredValue(q).trim(), ver = dataVersion() // 찾는 동안 설명과 본문이 더 오면 다시 찾아요
  return useMemo(() => {
    const cats = family ? FAMILIES[lang].find((f) => f.id === family)?.cats : undefined
    // 찾을 때는 묶음으로 거르지 않고, 잘 맞는 순서로 보여 줘요
    const hits = dq ? search(dq, { lang }) : []
    const list = dq ? (hits.map((h) => h.entry) as T[]) : cats ? all.filter((e) => cats.includes(e.cat)) : all
    return { q, setQ, family, setFamily, list, searching: !!dq, near: hits[0]?.near, groups: dq ? [{ family: '', cat: '', items: list }] : grouped(lang, list) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all, lang, q, dq, family, setFamily, ver])
}

/** 찾은 목록의 제목. 이름이 꼭 맞지 않으면 비슷한 것이라고 알려요 */
const found = (d: { near?: string }) => (d.near ? '비슷한 것' : '찾은 것')

export function DictHead<T extends AnyEntry>({ d, lang, placeholder, extra }: { d: Dict<T>; lang: Lang; placeholder: string; extra?: ReactNode }) {
  const all = ALL[lang]
  // 묶음마다 몇 개인지는 항목이 바뀔 때만 세요
  const counts = useMemo(() => FAMILIES[lang].map((f) => [f, all.filter((e) => f.cats.includes(e.cat)).length] as const), [lang, all])
  return (
    <div className="index-head">
      <label className="search">
        <span className="sr">{LANG_NAME[lang]} 사전에서 찾기</span>
        <Search size={17} aria-hidden />
        <input className="input" type="search" value={d.q} placeholder={placeholder} onChange={(e) => d.setQ(e.target.value)} />
      </label>
      <div className="index-opts">
        {d.searching
          ? <span className="muted" aria-hidden>{found(d)}</span>
          : <select className="select" value={d.family} onChange={(e) => d.setFamily(e.target.value)} aria-label="묶음으로 거르기">
              <option value="">모든 묶음</option>
              {counts.map(([f, n]) => n ? <option key={f.id} value={f.id}>{f.ko} ({n})</option> : null)}
            </select>}
        <span className="muted" aria-live="polite"><span className="sr">{d.searching ? found(d) + ' ' : '항목 '}</span>{d.list.length.toLocaleString()}개</span>
        {extra}
      </div>
    </div>
  )
}

export function GroupHead({ lang, cat, n, title }: { lang: Lang; cat: string; n: number; title: string }) {
  return cat
    ? <div className="group-h"><h2 title={CATS[lang][cat]?.hint}>{CATS[lang][cat]?.ko ?? cat}</h2><small>{n}</small></div>
    : <div className="group-h"><h2>{title}</h2><small>{n}</small></div>
}

/** 줄로 된 목록 (항목 화면의 왼쪽) */
export function DictRows<T extends { id: string; name: string; ko: string }>({ d, lang, current, row = (e) => <span className="nm"><Names e={e} /></span>, href = (id) => entryHref(lang, id) }: { d: Pick<Dict<AnyEntry>, 'near'> & { list: T[]; groups: { cat: string; items: T[] }[] }; lang: Lang; current: string; row?: (e: T) => ReactNode; href?: (id: string) => string }) {
  // 고른 줄이 보이게 목록 칸만 굴려요 (scrollIntoView 는 페이지까지 굴려서 쓰지 않아요)
  useEffect(() => {
    const row = document.querySelector<HTMLElement>('.row[aria-current="true"]')
    const pane = row?.closest<HTMLElement>('.index')
    if (!row || !pane || pane.scrollHeight <= pane.clientHeight) return
    const r = row.getBoundingClientRect(), p = pane.getBoundingClientRect(), head = pane.querySelector('.index-head')?.getBoundingClientRect().height ?? 0
    if (r.top < p.top + head || r.bottom > p.bottom) pane.scrollTop += r.top - p.top - head - (p.height - head) / 3
  }, [current])
  // 줄이 수백 개라 Tab 은 한 줄에만 서고(그다음 Tab 은 본문), 줄 사이는 위아래 화살표로 옮겨 다녀요
  const [at, setAt] = useState('')
  useEffect(() => setAt(''), [current])
  const has = (id: string) => d.list.some((e) => e.id === id)
  const stop = has(at) ? at : has(current) ? current : d.list[0]?.id
  const onKey = (ev: KeyboardEvent<HTMLDivElement>) => {
    const rows = [...ev.currentTarget.querySelectorAll<HTMLElement>('.row')]
    const i = rows.indexOf(document.activeElement as HTMLElement)
    const to = rows[{ ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: rows.length - 1 }[ev.key] ?? -1]
    if (i < 0 || !to) return
    ev.preventDefault()
    to.focus()
  }
  return (
    <div className="rows" onKeyDown={onKey}>
      {d.groups.map((g) => (
        <section key={g.cat || 'found'}>
          <GroupHead lang={lang} cat={g.cat} n={g.items.length} title={found(d)} />
          {g.items.map((e) => <a key={e.id} className="row" href={href(e.id)} aria-current={e.id === current ? 'true' : undefined} tabIndex={e.id === stop ? 0 : -1} onFocus={() => setAt(e.id)}>{row(e)}</a>)}
        </section>
      ))}
      {!d.list.length && <Empty title="찾는 것이 없어요">다른 낱말로 찾아보세요. ‘가운데’, ‘둥글게’처럼 하고 싶은 일로 찾아도 돼요.</Empty>}
    </div>
  )
}

/** 줄의 빈 곳을 눌러도 열어요. 링크를 눌렀거나(⌘ · Shift 로 새 탭), 글을 끌어 고르는 중이면 그대로 둬요 */
export const openRow = (ev: MouseEvent, href: string) => { if (!(ev.target as Element).closest('a') && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey && !getSelection()?.toString()) go(href) }

/**
 * 언어의 목차: 큰 글자 띠 → 묶음 그림 아홉 → 항목을 그림 카드나 표로 (/html · /html?f=form).
 * 묶음을 고르기 전에는 처음 만나는 것(FIRST) 열 가지만 보여 줘요. ?f=all 이면 모두 늘어놓아요.
 */
export function Contents<T extends AnyEntry>({ d, lang, placeholder, cols, above }: {
  d: Dict<T>
  lang: Lang
  placeholder: string
  /** 표에 덧붙는 칸: [이름, 내용] */
  cols: [string, (e: T) => ReactNode][]
  /** 항목 위에 먼저 보여 줄 것 (묶음마다) */
  above?: ReactNode
}) {
  const view = useView()
  const r = useRoute(), all = r.q.get('f') === 'all'
  const f = d.searching ? undefined : familyOf(lang, d.family)
  const start = !d.searching && !f && !all
  const groups = start ? [{ cat: '', items: FIRST[lang].flatMap((id) => (byId(lang, id) as T | undefined) ?? []) }] : d.groups
  // 찾은 것에는 이 언어의 어느 항목이든 나와서 본문을 통째로 받아요. 그림은 다 올 때까지 기다리지 않고 0.5초마다 온 만큼 그려요
  const rest = useReady(d.searching ? [lang] : needOf(r)), coming = view === 'grid' && !rest.ready && !rest.failed, [, draw] = useReducer((n: number) => n + 1, 0)
  useEffect(() => { if (!coming) return; const t = setInterval(draw, 500); return () => clearInterval(t) }, [coming])
  return (
    <div className="contents" id="doc" tabIndex={-1} data-l={lang}>
      {rest.failed && <Failed part retry={rest.retry} />}
      <div className="band">
        <div className="band-in">
          <Letter l={lang} />
          <p><b>{LANG_NAME[lang]}</b>{LANG_ROLE[lang]} 정해요</p>
          <label className="search">
            <span className="sr">{LANG_NAME[lang]} 사전에서 찾기</span>
            <Search size={18} aria-hidden />
            <input className="input" type="search" value={d.q} placeholder={placeholder} onChange={(e) => d.setQ(e.target.value)} />
          </label>
        </div>
      </div>
      <nav className="fams" aria-label="묶음">
        {FAMILIES[lang].map((x) => <a key={x.id} className="tile" href={`/${lang}?f=${x.id}`} aria-current={f?.id === x.id ? 'true' : undefined} onClick={() => d.setQ('')}><Picto l={lang} id={x.id} size={44} /><b>{x.ko}</b></a>)}
      </nav>
      <div className="shelf">
        <div className="shelf-h">
          <h2>{d.searching ? found(d) : f ? f.ko : all ? '모든 항목' : '처음 만나는 것'}</h2>
          <small aria-live="polite">{start ? groups[0].items.length : d.list.length}개</small>
          <div className="seg" role="group" aria-label="보는 모양">
            <button type="button" aria-pressed={view === 'grid'} onClick={() => setPrefs({ view: 'grid' })}>그림</button>
            <button type="button" aria-pressed={view === 'list'} onClick={() => setPrefs({ view: 'list' })}>표</button>
          </div>
        </div>
        {!d.searching && above}
        {d.near && <p className="shelf-hint">비슷한 말로 찾았어요: {d.near}</p>}
        {/* 갈래가 셋이 넘는 묶음은 길어서, 갈래로 바로 내려가는 길을 둬요 */}
        {f && groups.length > 2 && <nav className="jumps" aria-label="이 묶음의 갈래">{groups.map((g) => <button key={g.cat} type="button" onClick={() => { const h = document.getElementById(`cat-${g.cat}`); h?.scrollIntoView({ block: 'start' }); h?.focus({ preventScroll: true }) }}>{CATS[lang][g.cat].ko}<small>{g.items.length}</small></button>)}</nav>}
        {groups.map((g) => (
          <section key={g.cat}>
            {g.cat && (groups.length > 1 && CATS[lang][g.cat].ko !== f?.ko ? <h3 id={`cat-${g.cat}`} tabIndex={-1}>{CATS[lang][g.cat].ko}<small>{CATS[lang][g.cat].hint}</small></h3> : <p className="shelf-hint" id={`cat-${g.cat}`} tabIndex={-1}>{CATS[lang][g.cat].hint}</p>)}
            {view === 'grid'
              ? <ul className="cards">{g.items.map((e) => <li key={e.id}><Card lang={lang} e={e} /></li>)}</ul>
              : <div className="tbl-wrap flat"><table className="tbl">
                  <thead><tr><th>이름</th><th>풀이</th>{cols.map(([n]) => <th key={n} className="more">{n}</th>)}</tr></thead>
                  <tbody>{g.items.map((e) => <tr key={e.id} className="trow" onClick={(ev) => openRow(ev, entryHref(lang, e.id))}><td><a className="see" href={entryHref(lang, e.id)}><Names e={e} /></a></td><td><Prose text={sentence(e.easy ?? '')} /></td>{cols.map(([n, cell]) => <td key={n} className="more">{cell(e)}</td>)}</tr>)}</tbody>
                </table></div>}
          </section>
        ))}
        {!d.list.length && <Empty title="찾는 것이 없어요">다른 낱말로 찾아보세요. ‘가운데’, ‘둥글게’처럼 하고 싶은 일로 찾아도 돼요.</Empty>}
        {start && <p className="shelf-all"><a className="btn line" href={`/${lang}?f=all`}>{LANG_NAME[lang]} {ALL[lang].length}개 모두 보기</a></p>}
      </div>
    </div>
  )
}

/** 항목 화면의 머리: 어디에 속하는지, 이름, 꼬리표, 책갈피 · 링크 · MDN */
export function DetailHead({ lang, e, badges }: { lang: Lang; e: AnyEntry; badges?: ReactNode }) {
  const mdn = mdnUrl(lang, e)
  const f = FAMILIES[lang].find((x) => x.cats.includes(e.cat)), act = titleEgg(`${lang}:${e.id}`)
  return (
    <header className="dh" data-l={lang}>
      <div className="dh-top">
        <a className="icon-btn dh-back" href={listHref(lang)} onClick={keepList} aria-label="목록으로"><ArrowLeft size={18} aria-hidden /></a>
        <p className="dh-path"><a href={`/${lang}`}>{LANG_NAME[lang]}</a>{f && <><span aria-hidden> / </span><a href={`/${lang}?f=${f.id}`}>{f.ko}</a></>}</p>
        <div className="dh-acts">
          <MarkBtn lang={lang} id={e.id} />
          <button type="button" className="icon-btn" aria-label="이 항목의 주소 복사" title="주소 복사" onClick={() => void copyText(location.href, '이 항목의 주소를 복사했어요.')}><Link2 size={18} aria-hidden /></button>
          {mdn && <a className="btn sm ghost" href={mdn} target="_blank" rel="noopener noreferrer" title={mdnIsEnglish(lang, e) ? '한국어 문서가 없어서 영어 MDN 문서로 가요' : 'MDN 문서에서 자세히 보기'}>MDN{mdnIsEnglish(lang, e) && <small className="muted">(영어)</small>} <ExternalLink size={14} aria-hidden /></a>}
        </div>
      </div>
      <h2 className="dh-title" id="dh" onClick={act} data-act={act && ''}><Names e={e} /></h2>
      <div className="dh-badges">
        <LvBadge lv={e.lv} />
        {badges}
        {e.since && <Badge tone="ok" title="주요 브라우저가 모두 지원하기 시작한 해">{e.since}년부터</Badge>}
        {e.old && <Badge tone="warn">이제는 쓰지 않아요</Badge>}
      </div>
    </header>
  )
}

/** 전문 설명: 전문에서는 펼쳐 두고, 입문에서는 '자세히' 로 접어 둬요 */
export function More({ pro }: { pro?: string }) {
  const level = useLevel()
  if (!pro) return null
  const body = <p className="pro"><Prose text={pro} /></p>
  return level === 'pro' ? body : <details className="sec more"><summary>자세히</summary>{body}</details>
}

/** 헷갈리는 짝의 견주는 표: 이름마다 한 칸, 줄마다 견줄 것 하나. 좁은 화면에서는 줄 이름이 칸들 위로 올라가요 (app.css 의 .vs) */
export function VsTable({ e }: { e: AnyEntry }) {
  if (!e.vs) return null
  return (
    <div className="tbl-wrap"><table className="tbl vs" style={{ '--n': e.vs.of.length } as CSSProperties}>
      <thead><tr><td />{e.vs.of.map((n) => <th key={n} scope="col"><code>{seams(n)}</code></th>)}</tr></thead>
      <tbody>{e.vs.rows.map(([what, ...cells]) => <tr key={what}><th scope="row">{what}</th>{cells.map((c, i) => <td key={i}><Prose text={c} /></td>)}</tr>)}</tbody>
    </table></div>
  )
}

/** 주의할 점 */
export function Tips({ tips }: { tips?: string[] }) {
  if (!tips?.length) return null
  return <section className="sec"><h3>주의할 점</h3><ul className="tips">{tips.map((t) => <li key={t}><Prose text={t} /></li>)}</ul></section>
}

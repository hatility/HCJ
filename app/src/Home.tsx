// 첫 화면 = 사전의 표지: 세 기둥(H · C · J)과 찾기 칸, 그 아래 오늘의 낱말 셋과 알고 있었나요 한 줄.
// 기둥을 누르면 그 언어의 목차(ui/dict.tsx 의 Contents)가 열려요
import { Search } from 'lucide-react'
import { byId, entryHref, resolve } from './data'
import { DAILY, FACTS, today } from './data/home'
import { LANGS, LANG_NAME, LANG_ROLE } from './data/plan'
import { rainbow, snow } from './eggs'
import { sentence } from './lib/prose'
import { Card } from './ui/Pic'
import { Letter } from './ui/Picto'
import { MOD, Prose, Rich } from './ui/bits'

export function Home() {
  const open = () => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }))
  const now = new Date(), [fact, ref] = FACTS[today(FACTS.length)], more = resolve(ref, 'html')!
  return (
    <div className="cover">
      <nav className="wall" aria-label="언어 고르기">
        {LANGS.map((l) => <a key={l} data-l={l} href={`/${l}`}><Letter l={l} /><span><b>{LANG_NAME[l]}</b>{LANG_ROLE[l]}</span></a>)}
      </nav>
      <button type="button" className="cover-find" onClick={open}><span>태그, 속성, 하고 싶은 일로 찾기</span><kbd>{MOD}K</kbd><i aria-hidden><Search size={22} strokeWidth={2.4} /></i></button>
      <h1><span onClick={snow}>눈</span>으로 배우는 HTML&nbsp;· CSS&nbsp;· JS 사전</h1>
      <nav className="cover-go" aria-label="바로 가기"><a href="/html/learn">처음 배우기</a><a href="/html/level">수준 알아보기</a><a href="/play">작업대</a></nav>
      <section className="daily">
        <h2>오늘의 낱말<small onClick={rainbow}>{now.getMonth() + 1}월 {now.getDate()}일</small></h2>
        <ul>{LANGS.map((l) => { const e = byId(l, DAILY[l][today(DAILY[l].length)])!; return <li key={l}><Card lang={l} e={e} big><p><Prose text={sentence(e.easy ?? '')} /></p></Card></li> })}</ul>
        <p className="dyk"><b>알고 있었나요</b><span><Rich text={fact} /> <a className="link" href={entryHref(more.lang, more.entry.id)}>{more.entry.ko}</a></span></p>
      </section>
    </div>
  )
}

// 언어 탭 하나: 이름 줄 + 아래 탭(사전 · 배우기 · 수준 알아보기 · 도구, CSS 에는 Sass 도)
import type { Lang } from './types'
import { LESSONS } from './data'
import { LANG_NAME } from './data/plan'
import type { Route } from './lib/route'
import { usePrefs } from './lib/store'
import { HtmlDict } from './html/HtmlDict'
import { CssDict } from './css/CssDict'
import { JsDict } from './js/JsDict'
import { Learn } from './Learn'
import { LEVEL_NAME, Level } from './Level'
import { Tools } from './Tools'
import { Sass } from './Sass'

/** 머리 아래 탭 줄: 사전 · 배우기 · 수준 알아보기 · 도구 */
export function SubNav({ lang, r }: { lang: Lang; r: Route }) {
  const done = usePrefs((p) => p.done)
  const quiz = usePrefs((p) => p.quiz[lang])
  const lessons = LESSONS[lang]
  const doneN = lessons.filter((l) => done.includes(l.id)).length
  const sub = subOf(r)
  const tabs: [typeof sub, string, string, string?][] = [
    ['dict', `/${lang}`, '사전'],
    ['learn', `/${lang}/learn`, '배우기', doneN ? `${doneN}/${lessons.length}` : undefined],
    ['level', `/${lang}/level`, '수준 알아보기', quiz ? LEVEL_NAME[quiz.lv] : undefined],
    ['tools', `/${lang}/tools`, '도구'],
    ...(lang === 'css' ? [['sass', '/css/sass', 'Sass'] as [typeof sub, string, string]] : []),
  ]
  return (
    <div className="sub-row">
      <h1 className="sr">{LANG_NAME[lang]} 사전</h1>
      <nav className="subtabs" aria-label={`${LANG_NAME[lang]} 안에서`}>
        {tabs.map(([id, href, name, n]) => <a key={id} href={href} aria-current={sub === id ? 'page' : undefined}>{name}{n && <small>{n}</small>}</a>)}
      </nav>
    </div>
  )
}
const subOf = (r: Route) => (r.sub === 'learn' || r.sub === 'level' || r.sub === 'tools' || r.sub === 'sass' ? r.sub : 'dict')

export function LangPage({ lang, r }: { lang: Lang; r: Route }) {
  const sub = subOf(r)
  return sub === 'dict' ? (lang === 'html' ? <HtmlDict id={r.sub === 'w' ? r.arg : ''} /> : lang === 'css' ? <CssDict id={r.sub === 'w' ? r.arg : ''} /> : <JsDict id={r.sub === 'w' ? r.arg : ''} />)
    // key 에 언어를 넣어서, 다른 언어 탭으로 옮기면 상태(풀던 문제 등)를 새로 시작해요
    : sub === 'learn' ? <Learn key={lang} lang={lang} n={r.arg} />
    : sub === 'level' ? <Level key={lang} lang={lang} />
    : sub === 'sass' ? <Sass r={r} />
    : <Tools key={lang} lang={lang} tool={r.arg} />
}

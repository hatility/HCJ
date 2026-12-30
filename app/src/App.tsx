// HCJ: HTML · CSS · JS 사전. 언어마다 탭을 나누고, 탭마다 그 언어에 맞는 사전 화면을 보여 줘요.
//  위 줄: 로고 · HTML · CSS · JS · 작업대 · 찾기 · 입문/전문 · 밝기 · 내 기록
//  언어 탭 안: 사전 · 배우기 · 수준 알아보기 · 도구
import { Component, useEffect, useRef, useState, type ReactNode } from 'react'
import { BookMarked, Moon, Search, Sun, SunMoon, Wrench } from 'lucide-react'
import type { Lang } from './types'
import { byId, hasBody, load, loadAll } from './data'
import { needOf, useReady } from './lib/need'
import { warmEditor } from './ui/CodeLazy'
import { LANG_NAME } from './data/plan'
import { flick, logoTaps } from './eggs'
import { isLang, lost, restore, tabTitle, useRoute, type Route } from './lib/route'
import { applyTheme, savePrefsFile, resetPrefs, setPrefs, usePrefs, type Theme } from './lib/store'
import { Failed, Loading, MOD, Snackbar, cx, useView } from './ui/bits'
import { tidy } from './lib/prose'
import { Palette } from './ui/Palette'
import { SiteFooter } from './ui/Footer'
import { Logo } from './ui/Picto'
// 화면은 나눠 받지 않고 처음에 모두 받아요: 사전 글에 견주면 아주 작고, 나눠 받으면 인터넷이 끊기거나 새 버전이 올라간 뒤 열어 둔 탭에서 화면이 안 열려요
import { Home } from './Home'
import { LangPage, SubNav } from './LangPage'
import { Play } from './Play'
import { Mine } from './Mine'
import { About } from './AboutPage'
import { Check } from './Check'

const THEME_NEXT: Record<Theme, Theme> = { auto: 'light', light: 'dark', dark: 'auto' }
const THEME_NAME: Record<Theme, string> = { auto: '기기 설정을 따라요', light: '밝게', dark: '어둡게' }

/** 주소가 바뀌면 오류 울타리도 새로 시작해요. 위 줄이나 찾기 창이 깨져도 사이트 전체가 흰 화면이 되지 않게 맨 바깥에도 둬요 */
export function App() {
  const r = useRoute()
  return <Boundary at={r.path}><Site r={r} /></Boundary>
}

function Site({ r }: { r: Route }) {
  const level = usePrefs((p) => p.level)
  const theme = usePrefs((p) => p.theme)
  const [find, setFind] = useState(false)
  const lang: Lang | null = isLang(r.page) ? r.page : null
  const item = lang && r.sub === 'w' ? byId(lang, r.arg) : undefined
  const data = useReady(needOf(r)), view = useView()
  // 목록 · 첫 화면은 이름부터 바로 그리고 그림은 오는 대로 채워요. 항목의 글과 점검만 본문을 기다려요
  const shown = item ? hasBody(item) : r.page !== 'check' || data.ready
  // 글이 더 와도 높이가 그대로인가: 그림 목록은 카드 크기가 정해져 있어요. 표와 첫 화면은 글이 다 와야 정해져요
  const settled = data.ready || (item ? shown : !!lang && view === 'grid')
  // 화면이 그려진 뒤 한가할 때 나머지 본문도 받아 둬요(찾는 말과 보고 있는 언어부터). 편집기도 같이요. 그래야 다른 항목으로 넘어갈 때 기다리지 않고, 찾기가 자세한 설명 속의 말까지 찾아요
  useEffect(() => {
    if (!data.ready) return
    const t = setTimeout(() => { warmEditor(); Promise.allSettled([load('words'), lang && load(lang)]).then(loadAll).catch(() => { /* 화면이 쓸 때 다시 받아요 */ }) }, 1500)
    return () => clearTimeout(t)
  }, [data.ready, lang])
  // 위 줄의 실제 높이를 --top 에 적어요. 위에 붙는 찾기 칸 · 목록 머리가 위 줄과 꼭 맞닿게 (어림값을 쓰면 틈으로 글이 비쳐요)
  const top = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = top.current
    if (!el) return
    // 키가 낮은 화면에서는 머리의 윗부분이 글과 함께 올라가요(top 이 음수). 그만큼 빼요
    const set = () => document.documentElement.style.setProperty('--top', `${Math.round(el.offsetHeight + (parseFloat(getComputedStyle(el).top) || 0))}px`)
    set()
    const ro = new ResizeObserver(set)
    ro.observe(el)
    window.addEventListener('resize', set)
    return () => { ro.disconnect(); window.removeEventListener('resize', set) }
  }, [])

  // 찾기 창: ⌘K · Ctrl+K, 글자를 적는 중이 아니면 / 로도 열려요
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement as HTMLElement | null
      const typing = !!el && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable)
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey)) { e.preventDefault(); setFind(true) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => { document.title = tabTitle(r) }, [r])
  // 다른 화면으로 옮기면 초점도 새 글로 옮겨요. 안 그러면 누른 것과 함께 초점이 사라지거나(휴대폰 목록 · 찾기 창), 목록에서 본문까지 Tab 을 수백 번 눌러야 해요
  // 목차로 돌아왔으면 아까 누른 카드로 옮겨요. 목차 맨 앞으로 보내면 Tab 한 번에 맨 위로 튀어요
  const was = useRef(r), held = useRef<Element | null>(null)
  useEffect(() => {
    // 본문을 받는 중이면 옮길 글이 아직 없어요. 다 온 뒤에 옮겨요. 그사이 사람이 다른 곳(찾기 창 · 찾는 칸 …)으로 갔으면 그대로 둬요
    if (!shown) { held.current = document.activeElement; return }
    const from = was.current, now = document.activeElement, left = held.current && now !== held.current && now !== document.body
    was.current = r
    held.current = null
    if (r === from || left) return
    const card = r.y !== undefined && /^(w|sass)$/.test(from.sub) && [...document.querySelectorAll<HTMLElement>('#doc a')].find((a) => a.getAttribute('href') === from.path)
    ;(card || document.querySelector<HTMLElement>('#doc > article') || document.getElementById('doc') || document.getElementById('main'))?.focus({ preventScroll: true })
  }, [r.page, r.sub, r.arg, shown]) // eslint-disable-line react-hooks/exhaustive-deps
  // 화면이 바뀌면 맨 위로. { } 로 감싸요: 요즘 크롬의 scrollTo 는 프로미스를 돌려줘서, 그대로 돌려주면 리액트가 뒷정리 함수로 알고 불러요
  const family = r.q.get('f')
  useEffect(() => { window.scrollTo(0, 0) }, [r.page, r.sub, r.arg, family])
  // 찾기 창을 연 채 뒤로 가면 창도 닫아요
  useEffect(() => setFind(false), [r.path])
  // 뒤로 · 앞으로 가기로 왔으면 보던 자리로 (위의 '맨 위로' 뒤에 돌아야 해서 여기 있어요)
  // 높이가 아직 정해지지 않았으면 정해진 뒤에 되돌려요. 그사이 사람이 굴렸으면 그대로 둬요
  useEffect(() => { if (settled && r.y !== undefined && !window.scrollY) restore(r.y) }, [r, settled])

  const tab = (to: Lang) => (
    <a key={to} className="lang" data-to={to} href={`/${to}`} aria-current={lang === to ? 'page' : undefined}>
      <i aria-hidden />{LANG_NAME[to]}
    </a>
  )
  const ThemeIcon = theme === 'dark' ? Moon : theme === 'light' ? Sun : SunMoon

  return (
    <div className="app" data-lang={lang ?? 'none'} data-level={level} data-page={r.page}>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); (document.getElementById('doc') ?? document.getElementById('main'))?.focus() }}>본문으로 건너뛰기</a>
      <header className="top" ref={top}>
        <div className="top-row">
          <a className="brand" href="/" aria-label="HCJ 처음으로" onClick={logoTaps}><Logo /><span>HCJ</span></a>
          <nav className="langs" aria-label="언어">
            {(['html', 'css', 'js'] as Lang[]).map(tab)}
            <a className="lang to-play" href="/play" aria-current={r.page === 'play' ? 'page' : undefined}><Wrench size={16} aria-hidden />작업대</a>
          </nav>
          <div className="top-right">
            <button type="button" className="find" onClick={() => setFind(true)} aria-label={`찾기 ${MOD}K`}><Search size={16} aria-hidden /><span>찾기</span><kbd>{MOD}K</kbd></button>
            <div className="seg" role="group" aria-label="보기">
              <button type="button" aria-pressed={level === 'easy'} onClick={() => setPrefs({ level: 'easy' })} title="쉬운 말 이름과 설명을 먼저 보여 줘요">입문</button>
              <button type="button" aria-pressed={level === 'pro'} onClick={() => setPrefs({ level: 'pro' })} title="코드 이름과 정확한 정보를 먼저 보여 줘요">전문</button>
            </div>
            <button type="button" className="icon-btn" onClick={() => { setPrefs({ theme: THEME_NEXT[theme] }); applyTheme(); flick() }} aria-label={`밝기: ${THEME_NAME[theme]}`} title={`밝기: ${THEME_NAME[theme]}`}><ThemeIcon size={18} aria-hidden /></button>
            <a className={cx('icon-btn', r.page === 'mine' && 'on')} href="/mine" aria-label="내 기록" title="내 기록" aria-current={r.page === 'mine' ? 'page' : undefined}><BookMarked size={18} aria-hidden /></a>
          </div>
        </div>
        {lang && <SubNav lang={lang} r={r} />}
      </header>
      <main id="main" className="page" tabIndex={-1}>
        {data.failed && shown && !lang && <Failed part retry={data.retry} />}
        <Boundary at={`${r.page}/${r.sub}/${r.arg}`}>
          {lost(r) ? <Lost r={r} onFind={() => setFind(true)} />
            : data.failed && !shown ? <Failed page={!lang} retry={data.retry} />
            : r.page === 'check' && !shown ? <Loading />
            : lang ? <LangPage lang={lang} r={r} />
            : r.page === 'play' ? <Play r={r} />
            : r.page === 'mine' ? <Mine />
            : r.page === 'about' ? <About />
            : r.page === 'check' ? <Check />
            : <Home />}
        </Boundary>
      </main>
      {/* 높이를 꽉 채우는 화면(항목 · 작업대 · 배우기 단계)에는 푸터를 붙이지 않아요 */}
      {(r.page === 'home' || r.page === 'mine' || r.page === 'about' || (lang && r.sub !== 'w' && !(r.sub === 'learn' && r.arg))) && <SiteFooter />}
      <Palette open={find} onClose={() => setFind(false)} />
      <Snackbar />
    </div>
  )
}

/** 없는 주소는 사전의 한 항목처럼 풀이해요: 올림말(상태 번호) · 읽는 법 · 뜻 · 예문 · 비슷한 말 */
const LOST = {
  404: { read: '사공사', means: '찾는 주소에 아무것도 없을 때 서버가 돌려주는 번호예요.', say: '주소를 한 글자 틀렸더니 404 가 나왔어요.', like: 'Not Found', unlike: '200 OK' },
  // 숨겨 둔 것: HTTP 418 은 1998년 만우절에 정말로 생긴 상태 번호예요
  418: { read: '사일팔', means: '‘저는 찻주전자예요’ 라는 뜻의 번호예요. 1998년 만우절에 생겼어요.', say: '찻주전자에게 커피를 부탁했더니 418 이 돌아왔어요.', like: 'I’m a teapot', unlike: '커피 머신' },
}
function Lost({ r, onFind }: { r: Route; onFind: () => void }) {
  const to = isLang(r.page) && !r.bad ? r.page : null
  const code = r.path === '/418' ? 418 : 404, word = LOST[code]
  const none = to && r.sub === 'learn' && r.arg ? `${LANG_NAME[to]} 배우기에는 그런 단계가 없어요.` : to && r.sub === 'w' && r.arg && !byId(to, r.arg) ? `${LANG_NAME[to]} 사전에 ‘${r.arg}’ 항목이 없어요.` : '이 주소에는 아무것도 없어요.'
  // 둘째 뜻은 지금 이 주소의 이야기예요(문장마다 한 줄). /404 는 숨겨 둔 것: 없는 주소를 일부러 찾아온 사람에게
  const here = code === 418 ? ['그래서 커피는 내려 드릴 수 없어요.'] : r.path === '/404' ? ['이 주소만은 정말로 있어요.', '404 를 일부러 찾아온 분의 자리예요.'] : [none, '주소가 잘못 적혔거나 이름이 바뀐 것일 수 있어요.']
  return (
    <div className="flow">
      <article className="lost">
        <h1 className="lost-word"><span>{[...String(code)].map((n, i) => <i key={i} data-l={(['html', 'css', 'js'] as const)[i]}>{n}</i>)}</span><small>[{word.read}]</small></h1>
        <p className="lost-pos">명사 · <a className="link" href={`/js/w/http-${code}`}>HTTP 상태 번호</a></p>
        <ol className="lost-senses"><li>{tidy(word.means)}</li><li>{here.map((line) => <span key={line}>{tidy(line)}</span>)}</li></ol>
        <dl className="lost-more">
          <div><dt>예문</dt><dd>“{tidy(word.say)}”</dd></div>
          <div><dt>비슷한 말</dt><dd>{word.like}</dd></div>
          <div><dt>반대말</dt><dd>{word.unlike}</dd></div>
        </dl>
        <div className="acts">
          <a className="btn" href={to && code === 404 ? `/${to}${r.sub === 'learn' ? '/learn' : ''}` : '/'}>{code === 404 && to ? (r.sub === 'learn' ? '단계 목록으로' : '목록으로') : '처음으로'}</a>
          <button type="button" className="btn line" onClick={onFind}>사전에서 찾기</button>
        </div>
      </article>
    </div>
  )
}

/** 화면 하나가 깨져도 위 줄 · 메뉴는 남겨요. 다른 화면으로 옮기면(at 이 바뀌면) 다시 그려 봐요 */
class Boundary extends Component<{ at: string; children: ReactNode }, { err: Error | null; at: string }> {
  state = { err: null as Error | null, at: this.props.at }
  static getDerivedStateFromError(err: Error) { return { err } }
  static getDerivedStateFromProps(p: { at: string }, s: { at: string }) { return p.at !== s.at ? { err: null, at: p.at } : null }
  render() {
    if (!this.state.err) return this.props.children
    return (
      <div className="flow">
        <div className="empty" role="alert">
          <b>이 화면을 그리다 문제가 생겼어요</b>
          <p>새로 고침하면 대부분 나아져요. 다른 화면은 그대로 쓸 수 있고, 내 기록도 그대로 있어요.</p>
          <p><code className="inline">{this.state.err.message.slice(0, 160)}</code></p>
          <div className="acts">
            <button type="button" className="btn" onClick={() => location.reload()}>새로 고침</button>
            <a className="btn line" href="/">처음으로</a>
            {/* 기록 탓일 때의 마지막 길. 지우기 전에 늘 파일로 내려받아서 잃는 것이 없어요 */}
            <button type="button" className="btn text danger" onClick={() => { if (confirm('새로 고침해도 계속 이럴 때만 쓰세요. 내 기록을 파일로 내려받은 다음, 이 브라우저에서 비우고 다시 열까요?')) { savePrefsFile(); resetPrefs(); setTimeout(() => location.reload(), 600) } }}>내 기록을 파일로 받고 비우기</button>
          </div>
        </div>
      </div>
    )
  }
}

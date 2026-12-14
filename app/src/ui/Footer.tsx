// 사이트 푸터 (그려봄 · My Pick · UI Drawer 와 같은 틀: 브랜드 + 하틸리티 칩 · 링크 두 열 · 저작권 줄)
import { AUTHOR, HATILITY_HOME, ORG_LINE, REPO, SITE_LINE } from '../about'
import { Logo } from './Picto'

export function SiteFooter() {
  const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
  const go: [string, string][] = [['/html', 'HTML 사전'], ['/css', 'CSS 사전'], ['/js', 'JS 사전'], ['/play', '작업대']]
  const more: [string, string][] = [['/html/learn', '처음 배우기'], ['/html/level', '수준 알아보기'], ['/mine', '내 기록'], ['/about', '이 사이트에 대해']]
  return (
    <footer className="foot">
      <div className="foot-in">
        <div className="foot-brand">
          <a className="foot-mark" href="/" aria-label="HCJ 처음으로"><Logo size={28} /><b>HCJ</b></a>
          <p>{SITE_LINE}</p>
          <a className="foot-hat" href={HATILITY_HOME} {...ext}><img src="/hatility.png" alt="" width={28} height={28} /><span><b>하틸리티가 만든 상자</b><small>{ORG_LINE}</small></span></a>
        </div>
        <nav aria-label="둘러보기"><h2>둘러보기</h2><ul>{go.map(([h, n]) => <li key={h}><a href={h}>{n}</a></li>)}</ul></nav>
        <nav aria-label="알아보기"><h2>알아보기</h2><ul>{more.map(([h, n]) => <li key={h}><a href={h}>{n}</a></li>)}</ul></nav>
      </div>
      <p className="foot-copy">
        <span>© 2026 hatility · 만든 사람 <a href={AUTHOR.url} {...ext}>{AUTHOR.name}</a> · HCJ v{__APP_VERSION__} (개발판) · MIT · <a href={REPO} {...ext}>소스 코드</a></span>
        <span className="foot-small"><a href="/about">AI와 함께 만들었어요</a><a href="/about">내 기록은 어디에</a></span>
      </p>
    </footer>
  )
}

// 이 사이트에 대해: 만든 까닭 → 같은 내용을 글로 · 그림으로 → 그림에서 이름 찾기 → 언어마다 보여 주는 방법 → 알아 둘 것
import type { ReactNode } from 'react'
import type { Lang } from './types'
import { ALL, LESSONS, QUIZ, resolve } from './data'
import { LANGS, LANG_NAME } from './data/plan'
import { devMode, snow } from './eggs'
import { SASS_ALL } from './data/sass'
import { AUTHOR, HATILITY_HOME, ORG, REPO } from './about'
import { Lines } from './ui/bits'
import { Letter } from './ui/Picto'
import { Plate } from './ui/Plate'
import { Thumb } from './ui/Pic'

const sum = (of: Record<Lang, unknown[]>) => LANGS.reduce((n, l) => n + of[l].length, 0).toLocaleString('ko-KR')
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

export function About() {
  return (
    <div className="about">
      <header className="band" data-l="css">
        <div className="band-in">
          <div>
            <h1>글보다 <span onClick={snow}>눈</span>으로<br />배우는 사람을 위해</h1>
            <p>HCJ 는 HTML&nbsp;·&nbsp;CSS&nbsp;·&nbsp;JS&nbsp;의 첫 글자예요.</p>
          </div>
          <Letter l="css" />
        </div>
      </header>

      <div className="about-in">
        <section className="story" aria-label="만든 까닭">
          <p>웹은 눈으로 보는 매체예요.<br />그런데 배울 때는 늘 글이 먼저였어요.</p>
          <p>HCJ 는 그 순서를 뒤집은 사전이에요.<br /><b>먼저 보고, 눌러 보고, 고쳐 봐요.</b> 설명은 눈으로 본 것을 정리하는 자리예요.</p>
          <p>좋은 설명은 읽기 전에 이미 보인다고 믿어요.<br />항목 {sum(ALL)}개를 그 생각 하나로 만들었어요.</p>
          <p className="sign">만든 사람 <a className="link" href={AUTHOR.url} {...ext}>{AUTHOR.name}</a></p>
        </section>

        <section>
          <h2>글로 읽을 때와 그림으로 볼 때</h2>
          <p>둘은 같은 내용이에요. 이 사전은 그림부터 보여&nbsp;줘요. <a className="link" href="/css/w/idea-box-model">상자 모델 보기</a></p>
          <div className="compare">
            <blockquote>margin 은 요소의 테두리 바깥에 두는 여백이고, padding 은 테두리 안쪽에서 내용을 감싸는 여백이다. 배경색은 padding 까지 칠해지고 margin 에는 칠해지지 않는다.</blockquote>
            <div className="bm" role="img" aria-label="바깥부터 margin, 테두리, padding, 내용이 차례로 겹친 상자 그림">
              <span>margin</span><div><span>padding</span><b>내용</b></div>
            </div>
          </div>
        </section>

        <section>
          <h2>이름을 몰라도 그림에서 찾아요</h2>
          <p>생김새는 아는데 이름을 모를 때 봐요. 이름을 누르면 그 항목이 열려요.</p>
          <Plate />
        </section>

        <section>
          <h2>언어마다 보여 주는 방법이 달라요</h2>
          <div className="ways">
            <Way at="html:fieldset" title="그려진 모습을 봐요">브라우저가 그린 모습 그대로예요. 어디에 넣고 안에 무엇을 넣는지도 알려 줘요.</Way>
            <Way at="css:border-radius" title="값마다 나란히 봐요">값을 누르면 상자가 바로 바뀌어요. 선택자는 고른 곳을 칠해서 보여 줘요.</Way>
            <Way at="js:array-filter" title="처음 값과 결과를 봐요">무엇이 남고 무엇이 새로 생겼는지 칸으로 보여 줘요. 코드를 고치면 바로 다시 돌아요.</Way>
          </div>
        </section>

        <section>
          <h2>알아 둘 것</h2>
          <dl className="defs">
            <Row k="담긴 것">항목 {sum(ALL)}개, 배우기 {sum(LESSONS)}단계, 문제 {sum(QUIZ)}개를 담았어요. CSS 안에는 <a className="link" href="/css/sass">Sass</a> {SASS_ALL.length}가지도 있어요. 지금은 <span onClick={devMode}>{__APP_VERSION__}</span> 개발판이에요.</Row>
            <Row k="입문과 전문">위쪽 단추로 바꿔요. 입문은 쉬운 말부터, 전문은 코드 이름과 문법부터 보여 줘요.</Row>
            <Row k="내 기록">가입이 없어요. 책갈피와 진도, 쓴 코드는 이 브라우저에만 남아요. <a className="link" href="/mine">내 기록</a>에서 파일로 받거나&nbsp;지워요.</Row>
            <Row k="내가 쓴 코드">사이트와 떨어진 창에서 돌아요. 그래서 내 기록을 읽지&nbsp;못해요.</Row>
            <Row k="설명의 바탕">MDN 과 표준 문서를 쉬운 말로 풀어 썼어요. 예시는 모두 <a className="link" href="/check">자동으로 돌려서</a> 확인해요.</Row>
            <Row k="AI">글과 코드의 많은 부분을 AI(Claude)와 함께 썼어요. 방향과 기준은 사람이 정해요.</Row>
            <Row k="만든 곳"><a className="link" href={HATILITY_HOME} {...ext}>{ORG.name}</a>. <a className="link" href={REPO} {...ext}>소스 코드</a>는 MIT 라이선스라 누구나 가져다 써도 돼요.</Row>
          </dl>
        </section>
        <p className="muted hint"><Lines text="몇 가지를 숨겨 뒀어요. 눈으로 배우는 사전에는 눈이 와요. 나머지는 찾기 창에 ‘비밀’ 이라고 적으면 나와요." /></p>
      </div>
    </div>
  )
}

function Row({ k, children }: { k: string; children: ReactNode }) {
  return <div><dt>{k}</dt><dd>{children}</dd></div>
}
/** 언어마다 보여 주는 방법: 그림은 그 항목의 진짜 카드 그림이에요 */
function Way({ at, title, children }: { at: string; title: string; children: ReactNode }) {
  const { lang, entry } = resolve(at, 'html')!
  return <article data-l={lang}><Thumb lang={lang} e={entry} big /><h3><a href={`/${lang}`}>{LANG_NAME[lang]}</a> {title}</h3><p>{children}</p></article>
}

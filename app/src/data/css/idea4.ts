// 개념 넷째 묶음: 속성 하나로는 끝나지 않는 생각들 (줄 길이 · 인쇄 · 도구 · 글꼴 · 대비 · 셈한 값 · 그리는 차례 · 깊이 …)
import type { CssEntry } from '../../types'

export default [
  {
    id: 'idea-line-length', name: '한 줄 글자 수', ko: '읽기 편한 줄 길이', cat: 'idea', lv: 2, kind: 'idea',
    easy: '한 줄이 너무 길면 줄 끝까지 갔다가 돌아온 눈이 다음 줄을 놓쳐요. 글 칸에 max-width 를 em 으로 줘서 한 줄에 들어갈 글자 수를 정해요.',
    pro: '웹 접근성 지침(WCAG) 1.4.8 은 한 줄을 여든 자까지, 한글이나 한자는 마흔 자까지로 두라고 해요. 가장 높은 등급인 AAA 의 기준이에요. 한글 글은 빈칸까지 세면 한 글자가 평균 0.7em 쯤이라 28em 이면 마흔 자, 20em 이면 서른 자 안팎이 들어가요. em 으로 적은 너비는 글자를 키우면 같이 넓어져서 한 줄의 글자 수가 그대로예요. px 로 적으면 글자를 키울수록 한 줄에 적게 들어가요.',
    tips: ['영문 글에 맞춘 65ch 를 한글에 그대로 쓰면 빈칸까지 예순 자 가까이 들어가요. 한글은 em 으로 재는 편이 쉬워요.', '제목과 문단에 따로 주면 글자 크기가 달라서 오른쪽 끝이 어긋나요. 둘을 감싼 요소에 한 번만 줘요.', '줄이 길수록 line-height 도 키워요. 줄 사이가 좁으면 다음 줄 첫 글자를 찾기가 더 어려워요.'],
    code: `.post p {
  max-width: 20em;
  margin: 4px 0 14px;
  background: #dbe1ff;
}
.post .long { max-width: 40em; }

.post {
  font-size: 12px;
  line-height: 1.8;
}

.post h3 {
  margin: 0;
  color: #3451c6;
}`,
    html: `<article class="post">
  <h3>40em 이면 길어요</h3>
  <p class="long">
    제주는 아침에 맑다가 오후부터 구름이 많아져요. 바람이 세게 부는
    날에는 배가 안 뜰 수 있으니, 떠나기 전에 날씨를 한 번 더 봐요.
    저녁에는 비가 와요.
  </p>
  <h3>20em 이면 알맞아요</h3>
  <p>
    제주는 아침에 맑다가 오후부터 구름이 많아져요. 바람이 세게 부는
    날에는 배가 안 뜰 수 있으니, 떠나기 전에 날씨를 한 번 더 봐요.
    저녁에는 비가 와요.
  </p>
</article>`,
    see: ['max-width', 'unit-em', 'unit-ch', 'line-height', 'idea-content-width', 'vs-width-max-width'],
    kw: '줄길이 글줄 너비 한줄에 몇글자 가독성 measure 본문 폭 읽기 편한 너비 글이 너무 넓게 퍼짐 line length 65ch',
  },
  {
    id: 'idea-scroll-snap', name: '스크롤 스냅', ko: '한 장씩 멈추는 넘기기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '카드나 사진을 옆으로 밀면 한 장씩 자리에 딱 맞춰 멈추는 넘기기예요. 스크롤 상자와 카드에 속성 넷을 나눠 주면 JS 없이 돼요.',
    pro: '넷이 맡은 일이 달라요. 상자의 scroll-snap-type 은 어느 쪽으로 얼마나 세게 맞출지, scroll-padding 은 멈출 자리를 가장자리에서 얼마나 뗄지 정해요. 카드의 scroll-snap-align 은 카드의 어느 쪽을 그 자리에 댈지, scroll-snap-stop: always 는 세게 밀어도 한 장씩만 갈지 정해요. 점과 앞뒤 단추까지 CSS 로 만드는 ::scroll-marker 와 ::scroll-button() 은 아직 크롬에만 있어요. 다른 브라우저에서도 되게 하려면 단추를 누를 때 JS 로 scrollBy() 를 불러요.',
    tips: ['카드 안에 누를 것이 없으면 키보드로 상자에 못 들어가는 브라우저가 있어요. 상자에 tabindex="0" 과 이름을 줘요.', '위아래로 읽는 긴 글에는 걸지 않아요. 읽던 줄에서 손을 떼면 화면이 저절로 움직여요.', '한 장을 100% 로 꽉 채우면 옆에 더 있다는 것을 몰라요. 다음 장이 조금 보이게 줄여요.'],
    code: `.trip {
  scroll-snap-type: x mandatory;
  scroll-padding-inline: 24px;
}
.trip article {
  scroll-snap-align: start;
  scroll-snap-stop: always;
  flex: 0 0 62%;
  box-sizing: border-box;
  padding: 20px;
  border-radius: 14px;
  background: #dbe1ff;
  font-size: 30px;
}
.trip article:nth-child(2) { background: #ffd65a; }

/* 주황 선이 카드가 와서 멈추는 자리예요 */
.trip {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding: 16px 24px;
  background: linear-gradient(#b3400a, #b3400a) 22px 0 / 2px 100% no-repeat;
}`,
    html: `<div class="trip" tabindex="0" role="group" aria-label="도시별 기온">
  <article>서울 18도</article>
  <article>부산 21도</article>
  <article>제주 22도</article>
  <article>강릉 16도</article>
</div>
<p>옆으로 밀어 보고, scroll-snap-type 을 지운 뒤 다시 밀어 보세요.</p>`,
    see: ['scroll-snap-type', 'scroll-snap-align', 'scroll-snap-stop', 'scroll-padding', 'make-scroll-row', 'scroll-marker-group'],
    kw: '캐러셀 슬라이드 스와이프 옆으로 넘기기 한장씩 넘기기 scroll snap 스냅 안먹힘 사진 넘기기 카드 슬라이더 가로 스크롤 딱 맞게',
    mdn: 'Web/CSS/Guides/Scroll_snap/Basic_concepts',
    since: 2022,
  },
  {
    id: 'idea-print', name: '인쇄용 꾸밈', ko: '종이에 어울리게 바꾸기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '화면에 맞춘 페이지를 그대로 찍으면 메뉴와 단추까지 종이에 나와요. @media print 안에 지울 것과 펼칠 것을 적어서 종이용 모습을 따로 만들어요.',
    pro: '종이에서는 누를 수도, 굴릴 수도 없어요. 그래서 네 가지를 봐요. 메뉴, 단추, 영상은 display: none 으로 지워요. 굴려서 보던 상자는 보이는 만큼만 찍히니 max-height 와 overflow 를 풀어요. position: fixed 로 붙인 것은 쪽마다 되풀이해 찍히니 static 으로 돌려요. 사진과 표에는 break-inside: avoid, 제목에는 break-after: avoid 를 줘서 쪽이 엉뚱한 데서 나뉘지 않게 해요. 제목 쪽은 아직 크롬과 엣지만 따라요.',
    tips: ['접어 둔 details 는 접힌 채로 찍혀요. 꼭 있어야 할 글이면 beforeprint 이벤트에서 open 을 켜요.', '옅은 회색 글은 흑백으로 찍으면 더 흐려져요. 종이에서는 본문을 검정에 가깝게 바꿔요.', '다 적었으면 긴 글로 두세 쪽을 찍어 봐요. 한 쪽짜리로는 제목만 남고 글이 넘어가는 일을 못 찾아요.'],
    code: `/* 본뜬 종이예요. 진짜로는 .paper 자리에 @media print 를 적어요 */
.paper {
  nav,
  button { display: none; }
  ol { max-height: none; }
}

.two {
  display: flex;
  align-items: start;
  gap: 16px;
}
article {
  flex: 1;
  padding: 12px;
  border: 2px solid #9aa5e8;
}
.web { background: #dbe1ff; }
nav {
  padding: 6px 10px;
  background: #3451c6;
  color: #fff;
}
ol {
  max-height: 44px;
  overflow: auto;
}`,
    html: `<div class="two">
  <article class="web">
    <nav>메뉴</nav>
    <h3>제주 준비물</h3>
    <ol>
      <li>우산</li>
      <li>충전기</li>
      <li>물병</li>
      <li>지도</li>
    </ol>
    <button>저장</button>
  </article>
  <article class="paper">
    <nav>메뉴</nav>
    <h3>제주 준비물</h3>
    <ol>
      <li>우산</li>
      <li>충전기</li>
      <li>물병</li>
      <li>지도</li>
    </ol>
    <button>저장</button>
  </article>
</div>
<p>왼쪽은 화면, 오른쪽은 종이예요. 두 HTML 은 똑같아요.</p>`,
    see: ['mq-print', 'at-page', 'break-inside', 'print-color-adjust', 'html:make-print-ticket', 'js:window-print'],
    kw: '프린트 인쇄 css 출력용 pdf 저장 인쇄하면 잘림 인쇄 깨짐 메뉴 빼고 인쇄 프린트 스타일시트 print stylesheet 종이',
    mdn: 'Web/CSS/Guides/Media_queries/Printing',
  },
  {
    id: 'idea-mobile-first', name: '모바일 퍼스트', ko: '좁은 화면부터 만들기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '휴대폰 화면을 먼저 끝까지 만들고, 넓은 화면에서 달라질 것만 덧붙이는 차례예요. 좁은 자리에 먼저 맞추면 꼭 있어야 할 것부터 고르게 돼요.',
    pro: '창을 360px 쯤으로 좁혀 놓고 @media 없이 끝까지 만들어요. 색, 글자, 간격은 여기서 거의 다 정해져요. 그다음 창을 천천히 넓히다가 줄이 길어지거나 휑해 보이는 폭에서 @media (min-width: …) 를 하나 열어요. 그 안에는 나란히 놓기, 칸 수, 곁에 둘 메뉴처럼 배치만 적어요. 조건 안에 색이나 글자 모양을 자꾸 다시 적게 되면 바탕을 넓은 화면에 맞춰 둔 거예요.',
    tips: ['넓은 화면에만 쓸 큰 배경 그림은 min-width 조건 안에 적어요. 그러면 휴대폰은 그 그림을 받지 않아요.', 'display: none 으로 감춘 것도 HTML 과 함께 받아요. 메뉴를 두 벌 만들기 전에 한 벌로 되는지 봐요.', '기기 모드에는 화면 자판이 안 나와요. 입력 칸이 있는 페이지는 진짜 휴대폰으로 한 번 열어 봐요.'],
    code: `.list {
  display: grid;
  gap: 8px;
}
/* 본뜬 화면이라 @container 예요. 진짜로는 @media 를 적어요 */
@container (min-width: 150px) {
  .list { grid-template-columns: repeat(3, 1fr); }
}

.screens {
  display: flex;
  align-items: start;
  gap: 16px;
}
section {
  container-type: inline-size;
  flex: 1 0 172px;
  padding: 10px;
  border: 4px solid #16205e;
  border-radius: 14px;
}
.phone { flex: 0 0 68px; }
li {
  padding: 8px;
  background: #ffd65a;
  list-style: none;
}
.list { padding: 0; }`,
    html: `<div class="screens">
  <section class="phone">
    <b>먼저</b>
    <ul class="list">
      <li>서울</li>
      <li>부산</li>
      <li>제주</li>
    </ul>
  </section>
  <section>
    <b>나중에</b>
    <ul class="list">
      <li>서울</li>
      <li>부산</li>
      <li>제주</li>
    </ul>
  </section>
</div>`,
    see: ['idea-responsive', 'mq-breakpoints', 'vs-min-max-media', 'idea-container-query', 'why-media-order', 'idea-hover-touch'],
    kw: '모바일 우선 모바일퍼스트 mobile first 휴대폰 먼저 반응형 순서 min-width 부터 피씨 먼저 데스크톱 퍼스트 화면 크기별 작업 차례',
    mdn: 'Glossary/Mobile_first',
  },
  {
    id: 'idea-utility-first', name: '유틸리티 퍼스트', ko: '짧은 이름 여럿 붙이기', cat: 'idea', lv: 2, kind: 'idea',
    easy: 'flex, p-4 처럼 하는 일이 하나뿐인 짧은 class 를 여럿 붙여서 꾸미는 방식이에요. Tailwind 가 이렇게 써요. CSS 파일을 오가지 않고 HTML 에서 바로 꾸며요.',
    pro: 'class 하나가 선언 하나나 두셋을 맡아요. 새 이름을 지을 일이 줄고, 한 곳을 고쳐도 다른 곳이 바뀌지 않아요. 대신 HTML 이 길어지고 :hover 나 화면 폭까지 hover:, md: 같은 머리말로 이름에 적어야 해요. 도구는 HTML 과 JS 파일을 글자로 훑어서, 쓰인 이름만 CSS 로 만들어 줘요. 같은 조합이 여러 곳에 나오면 class 를 복사하지 말고 부품(컴포넌트) 하나로 빼요.',
    tips: ['‘bg-’ 와 색 이름을 JS 로 이어 붙이면 도구가 못 찾아서 꾸밈이 안 나와요. 이름은 처음부터 통째로 적어 둬요.', 'p-2 와 p-4 를 함께 붙이면 뒤에 적은 이름이 아니라 CSS 파일에서 뒤에 있는 규칙이 이겨요.', '도구를 쓰더라도 어떤 이름이 어떤 CSS 인지는 알아야 해요. 개발자 도구에서 규칙을 하나씩 열어 봐요.'],
    code: `.flex { display: flex; }
.items-center { align-items: center; }
.gap-4 { gap: 1rem; }
.p-4 { padding: 1rem; }
.rounded-xl { border-radius: 0.75rem; }
.text-2xl { font-size: 1.5rem; }

/* 색 이름은 이 예시에서 지었어요 */
.bg-pale { background: #dbe1ff; }

pre {
  padding: 12px;
  background: #16205e;
  color: #fff;
  font-size: 15px;
}`,
    html: `<div class="flex items-center gap-4 p-4 rounded-xl bg-pale">
  <img src="weather.svg" alt="해와 구름" width="80" height="60">
  <b class="text-2xl">제주, 맑음</b>
</div>
<pre>class="flex items-center gap-4
p-4 rounded-xl bg-pale"</pre>
<p>HTML 의 p-4 나 flex 를 하나씩 지우면 맡은 일이 보여요.</p>`,
    see: ['idea-naming', 'sel-class', 'idea-spacing-scale', 'idea-css-modules', 'idea-unused-css'],
    kw: '테일윈드 tailwind 유틸리티 클래스 utility first 원자 css atomic css p-4 flex 클래스 여러개 부트스트랩 클래스 안먹힘',
  },
  {
    id: 'idea-css-modules', name: 'CSS 모듈', ko: '파일마다 이름 나누기', cat: 'idea', lv: 3, kind: 'idea',
    easy: 'CSS 파일마다 class 이름에 서로 다른 꼬리표를 붙여 주는 방법이에요. 두 파일에 똑같이 .title 이라고 적어도 서로 섞이지 않아요.',
    pro: '브라우저가 아니라 Vite 나 Next.js 같은 도구가 빌드할 때 하는 일이에요. Card.module.css 처럼 이름 지은 파일을 JS 에서 import 하면, 적은 이름과 바뀐 이름을 짝지은 객체가 와요. 요소에는 styles.title 로 꺼내서 붙여요. 바뀌는 것은 class, id, @keyframes 의 이름이에요. p 나 h2 같은 태그 선택자는 Vite 에서는 그대로 나가서 다른 파일의 화면까지 건드리고, Next.js 에서는 오류가 나요. 그래서 이 방식에서는 늘 class 로 골라요.',
    tips: ['지도나 달력처럼 남이 만든 부품의 class 는 이름이 바뀌면 안 맞아요. :global(.이름) 으로 감싸서 그대로 둬요.', 'card-title 처럼 하이픈이 든 이름은 styles.card-title 로 못 꺼내요. cardTitle 로 적는 편이 편해요.', "JS 에서 with { type: 'css' } 로 CSS 를 가져오는 브라우저 기능도 CSS 모듈이라고 불러요. 그쪽은 이름을 안 바꿔요."],
    code: `/* 도구가 파일마다 꼬리표를 붙여서 내보낸 CSS 예요 */
.Card_title__x7f { color: #3451c6; }
.Menu_title__k9d { color: #b3400a; }

.files {
  display: flex;
  gap: 12px;
}
section {
  padding: 10px;
  border: 2px solid #9aa5e8;
  border-radius: 10px;
  text-align: center;
}
h3 {
  margin: 0;
  font-size: 30px;
}
i { display: block; }
code { font-size: 12px; }`,
    html: `<div class="files">
  <section>
    <small>Card.module.css</small>
    <h3 class="Card_title__x7f">.title</h3>
    <i>↓</i>
    <code>Card_title__x7f</code>
  </section>
  <section>
    <small>Menu.module.css</small>
    <h3 class="Menu_title__k9d">.title</h3>
    <i>↓</i>
    <code>Menu_title__k9d</code>
  </section>
</div>`,
    see: ['idea-naming', 'at-scope', 'idea-css-in-js', 'idea-utility-first', 'idea-file-split', 'sel-class'],
    kw: '씨에스에스 모듈 css module .module.css 클래스 이름 겹침 클래스 충돌 다른 페이지 스타일 섞임 styles.title 리액트 css 범위',
  },
  {
    id: 'idea-css-in-js', name: 'CSS-in-JS', ko: 'JS 안에 적는 CSS', cat: 'idea', lv: 3, kind: 'idea',
    easy: 'CSS 를 따로 두지 않고 화면을 만드는 JS 부품 안에 함께 적는 방법이에요. 부품을 지우면 꾸밈도 같이 지워지고, 값에 따라 꾸밈을 바꾸기 쉬워요.',
    pro: '크게 두 갈래예요. 하나는 화면을 그릴 때 JS 가 규칙을 만들어 style 요소에 넣어요. 값을 마음대로 섞을 수 있지만 JS 를 더 받고, 그릴 때마다 할 일이 늘어요. 다른 하나는 빌드할 때 CSS 파일로 미리 뽑아 둬요. 그릴 때 하는 일은 없지만, 빌드할 때 모르는 값은 CSS 변수로 넘겨야 해요. 어느 쪽이든 브라우저가 받는 것은 이름이 저절로 지어진 보통 class 와 보통 CSS 예요.',
    tips: ['마우스 자리처럼 쉬지 않고 바뀌는 값을 넣으면 값마다 규칙이 새로 생겨요. 그런 값은 CSS 변수에 담아 넘겨요.', '서버에서 먼저 그리는 페이지는 규칙도 서버에서 모아 보내야 해요. 빠뜨리면 꾸밈 없는 글이 잠깐 보여요.', '개발자 도구에 k3FqZ 같은 이름만 보이면 어느 부품인지 몰라요. 이름을 남기는 개발용 설정을 켜요.'],
    code: `/* 위의 JS 가 이름을 지어서 넣어 준 규칙이에요 */
.chip {
  padding: 8px 22px;
  border-radius: 99px;
}
.k3FqZ { background: #ffd65a; }
.p8ZtW { background: #dbe1ff; }

pre {
  margin: 0 0 24px;
  padding: 12px 14px;
  border-radius: 10px;
  background: #16205e;
  color: #fff;
  font-size: 15px;
}
b { font-size: 24px; }`,
    html: `<pre>const Chip = styled.b\`
  padding: 8px 22px;
  background: \${(p) => p.$color};
\`;</pre>
<b class="chip k3FqZ">맑음</b>
<b class="chip p8ZtW">비</b>`,
    see: ['idea-css-modules', 'idea-component-variables', 'idea-utility-first', 'js:css-insert-rule', 'js:adopted-style-sheets'],
    kw: '씨에스에스 인 제이에스 css in js 스타일드 컴포넌트 styled-components emotion 이모션 리액트 스타일 방법 자바스크립트로 css',
  },
  {
    id: 'idea-sass', name: 'Sass', ko: 'CSS 를 만들어 주는 말', cat: 'idea', lv: 3, kind: 'idea',
    easy: 'CSS 에 되풀이, 묶음, 파일 나누기를 더한 말이에요. .scss 파일에 적으면 도구가 브라우저가 아는 보통 CSS 로 바꿔 줘요.',
    pro: 'Sass 덕에 쓰던 변수, 중첩, 색 섞기는 이제 CSS 에도 있어요. 지금도 CSS 에 없는 것은 @each 로 비슷한 규칙을 한꺼번에 찍기, @mixin 으로 선언 묶음 가져다 쓰기, 나눠 적은 파일을 하나로 합치기예요. 모두 파일을 만들 때 끝나는 일이라 브라우저에는 나온 CSS 만 남아요. 새로 시작한다면 CSS 로 먼저 적어 보고, 같은 규칙을 되풀이해서 적게 될 때 들여도 늦지 않아요.',
    tips: ['Sass 의 @import 는 없어질 예정이에요. @use 로 불러오고 colors.$blue 처럼 파일 이름을 앞에 붙여 꺼내요.', 'npm 에서는 sass 를 받아요. 옛 글에 나오는 node-sass 는 이제 고치지 않아요.', '나온 CSS 를 가끔 열어 봐요. 겹겹이 넣은 @each 가 규칙 수백 개를 찍어 내기도 해요.'],
    code: `/* 위의 Sass 가 찍어 낸 CSS 예요 */
.tag-sun { background: #ffd65a; }
.tag-cloud { background: #dbe1ff; }
.tag-rain { background: #9aa5e8; }

pre {
  margin: 0 0 20px;
  padding: 10px;
  border: 2px solid #b3400a;
  border-radius: 10px;
  font-size: 13px;
}
b {
  display: inline-block;
  padding: 6px 20px;
  font-size: 22px;
}`,
    html: `<pre>$tags: (sun: #ffd65a, cloud: #dbe1ff,
  rain: #9aa5e8);
@each $name, $c in $tags {
  .tag-#{$name} { background: $c; }
}</pre>
<b class="tag-sun">맑음</b>
<b class="tag-cloud">흐림</b>
<b class="tag-rain">비</b>`,
    see: ['vs-css-sass-variable', 'nesting', 'vs-nesting-plain', 'idea-custom-property', 'fn-color-mix', 'idea-file-split'],
    kw: '사스 싸스 scss 전처리기 preprocessor 믹스인 mixin 컴파일 less 레스 scss 안먹힘 @use @each',
  },
  {
    id: 'idea-content-width', name: '본문 틀', ko: '가운데 한 줄기로 모으기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '넓은 화면에서 내용이 양 끝까지 퍼지지 않게, 가장 넓은 너비를 정해 가운데에 두는 틀이에요. 좁은 화면에서는 양옆에 숨 쉴 자리만 남겨요.',
    pro: 'width: min(100% - 2rem, 60rem) 한 줄이 두 일을 해요. 넓으면 60rem 에서 멈추고, 좁으면 양쪽에 1rem 씩 남기고 꽉 채워요. min( ) 안에서는 calc( ) 없이 바로 빼도 돼요. 가운데로 보내는 일은 margin-inline: auto 가 해요. 머리말, 본문, 꼬리말의 안쪽에 같은 class 를 쓰면 왼쪽 끝이 한 줄로 맞아요. 색 띠처럼 끝까지 닿을 것은 바깥 요소에 칠하고, 틀은 그 안에 넣어요.',
    tips: ['max-width 와 padding 으로 적는 방법도 많이 써요. 그때는 box-sizing: border-box 가 없으면 여백만큼 더 넓어져요.', 'margin: 0 auto 로 적으면 위아래 여백까지 0 이 돼요. margin-inline 은 옆만 건드려요.', '표나 사진첩까지 같은 틀에 가두면 답답해요. 너비만 변수로 빼 두고 넓은 틀을 하나 더 만들어요.'],
    code: `.wrap {
  /* 진짜 페이지에서는 9rem 자리에 60rem 쯤을 적어요 */
  width: min(100% - 2rem, 9rem);
  margin-inline: auto;
  background: #ffd65a;
}

.two {
  display: flex;
  gap: 16px;
}
.view {
  width: 90px;
  border: 4px solid #16205e;
  border-radius: 12px;
}
.wide { width: 210px; }
header { background: #dbe1ff; }
main { min-height: 90px; }`,
    html: `<div class="two">
  <div class="view">
    <header>
      <div class="wrap">머리말</div>
    </header>
    <main class="wrap">본문</main>
  </div>
  <div class="view wide">
    <header>
      <div class="wrap">머리말</div>
    </header>
    <main class="wrap">본문</main>
  </div>
</div>`,
    see: ['max-width', 'fn-min', 'margin-inline', 'why-margin-auto', 'idea-line-length', 'idea-full-bleed'],
    kw: '컨테이너 container 가운데 정렬 페이지 너비 1200px 레이아웃 폭 최대 너비 양옆 여백 wrapper 래퍼 화면이 너무 넓게 퍼짐',
  },
  {
    id: 'idea-type-scale', name: '글자 크기 단계', ko: '같은 비율로 커지는 크기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '글자 크기를 그때그때 정하지 않고, 같은 비율로 커지는 몇 단계를 만들어 그 안에서만 골라 써요. 제목과 본문의 차이가 고르게 나서 가지런해 보여요.',
    pro: '바탕 크기에 비율을 한 번씩 더 곱해요. 16px 에 1.25 를 곱해 가면 20, 25, 31.25, 39.06px 이에요. 비율이 1.2 안팎이면 차분해서 표나 설정이 많은 화면에 맞고, 1.5 처럼 크면 제목이 확 커져서 소개 페이지에 맞아요. 바탕은 rem 으로 적어야 사용자가 키워 둔 글자 크기를 따라가요. 좁은 화면에서는 큰 단계가 부담스러우니 @media 안에서 --ratio 만 낮춰요. 단계들이 저절로 함께 줄어요.',
    tips: ['단계가 많으면 고르기가 다시 어려워져요. 본문보다 작은 것 하나, 큰 것 넷이면 넉넉해요.', 'h2 는 늘 셋째 단계처럼 태그에 묶지 않아요. 태그는 글의 차례로, 크기는 자리에 맞춰 따로 골라요.', '눈금이 소수로 나와도 그대로 둬요. 반올림해서 손으로 적으면 비율을 바꿀 때 전부 다시 적어야 해요.'],
    code: `:root {
  --ratio: 1.25;
  --text-0: 1rem;
  --text-1: calc(var(--text-0) * var(--ratio));
  --text-2: calc(var(--text-1) * var(--ratio));
  --text-3: calc(var(--text-2) * var(--ratio));
  --text-4: calc(var(--text-3) * var(--ratio));
}

.s0 { font-size: var(--text-0); }
.s1 { font-size: var(--text-1); }
.s2 { font-size: var(--text-2); }
.s3 { font-size: var(--text-3); }
.s4 { font-size: var(--text-4); }

.steps b { margin-right: 8px; }`,
    html: `<p class="steps">
  <b class="s0">여행</b>
  <b class="s1">여행</b>
  <b class="s2">여행</b>
  <b class="s3">여행</b>
  <b class="s4">여행</b>
</p>
<p>--ratio 를 1.5 로 바꾸면 사이가 크게 벌어져요.</p>`,
    see: ['font-size', 'unit-rem', 'idea-fluid-type', 'fn-pow', 'idea-spacing-scale', 'line-height'],
    kw: '타입 스케일 type scale 글씨 크기 정하기 제목 크기 몇px 모듈러 스케일 폰트 사이즈 체계 비율 제목 본문 크기 차이',
  },
  {
    id: 'idea-korean-type', name: '한글 타이포그래피', ko: '한글을 보기 좋게 다듬기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '브라우저의 기본 모습은 영문에 맞춰져 있어서 한글은 조금 답답해 보여요. 줄 높이를 넓히고 낱말이 쪼개지지 않게만 해도 훨씬 읽기 편해져요.',
    pro: '한글은 글자마다 네모 칸을 거의 채워서 줄이 더 빽빽해 보여요. 본문의 line-height 는 1.6에서 1.8, 큰 제목은 1.3 안팎이 알맞아요. word-break: keep-all 로 낱말을 지키고, 긴 주소가 넘칠 때를 위해 overflow-wrap: anywhere 를 짝으로 둬요. 글자가 클수록 사이가 벌어져 보이니 큰 제목만 letter-spacing 을 -0.02em 쯤 좁혀요. 한글 글꼴에는 기울임꼴이 거의 없어서 italic 은 글자를 억지로 눕혀요. 강조는 굵기나 색으로 해요.',
    tips: ['html 에 lang="ko" 를 적어요. 한국, 중국, 일본이 모양을 달리 쓰는 한자가 우리 글자꼴로 나와요.', '양쪽 맞춤(justify)은 낱말 사이가 들쭉날쭉 벌어져요. 한글 본문은 왼쪽 맞춤이 무난해요.', '받침이 많은 진짜 글로 확인해요. ‘가나다라’ 만 넣어 보면 줄이 얼마나 빽빽한지 몰라요.'],
    code: `.after {
  word-break: keep-all;
  overflow-wrap: anywhere;
  line-height: 1.7;
}
.after h3 { letter-spacing: -0.02em; }

.before {
  word-break: normal;
  line-height: normal;
}

.two {
  display: flex;
  align-items: start;
  gap: 16px;
}
section {
  width: 132px;
  padding: 10px;
  background: #dbe1ff;
  font-size: 17px;
}
h3 { margin: 0 0 6px; }
section p { margin: 0; }`,
    html: `<div class="two">
  <section class="before">
    <h3>겨울의 제주도 여행</h3>
    <p>한라산에는 눈이 내렸고, 바닷가는 맑았어요.</p>
  </section>
  <section class="after">
    <h3>겨울의 제주도 여행</h3>
    <p>한라산에는 눈이 내렸고, 바닷가는 맑았어요.</p>
  </section>
</div>`,
    see: ['break-keep-all', 'line-height', 'letter-spacing', 'overflow-wrap', 'text-wrap', 'why-korean-break'],
    kw: '한글 타이포 한글 줄바꿈 자간 행간 줄 사이 한글 폰트 예쁘게 글자 간격 lang ko 한국어 웹사이트 가독성 기울임',
  },
  {
    id: 'idea-web-font', name: '웹 글꼴', ko: '글꼴 파일 넣기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '보는 사람의 기기에 없는 글꼴을 파일로 같이 보내서 쓰는 방법이에요. 파일을 준비하고, @font-face 로 이름을 붙이고, 그 이름을 font-family 에 적어요.',
    pro: '먼저 글꼴의 사용 조건에서 웹에 올려도 되는지 봐요. 파일은 가장 작게 눌러 담은 woff2 하나면 돼요. 한글은 완성된 글자만 11,172자라 영문보다 파일이 훨씬 커요. 그래서 여러 조각으로 나누고, unicode-range 로 화면에 쓰인 글자의 조각만 받게 해요. font-display: swap 은 받는 동안 다른 글꼴로 먼저 보여 줘요. 첫 화면 제목에 쓰는 파일 하나쯤은 link 의 rel="preload" 로 일찍 받으면 바뀌는 순간이 짧아져요.',
    tips: ['자주 쓰는 2,350자만 담은 글꼴도 있어요. 그러면 똠, 펲, 햏 같은 글자만 다른 글꼴로 나와서 티가 나요.', '굵기마다 파일이 따로라 셋을 쓰면 세 번 받아요. 보통과 굵게 둘로 시작하거나 가변 글꼴 하나를 써요.', 'preload 에는 같은 서버의 글꼴이라도 crossorigin 을 붙여요. 빠지면 같은 파일을 두 번 받아요.'],
    code: `@font-face {
  font-family: "Trip";
  /* 진짜로는 url("trip.woff2") format("woff2") 를 적어요 */
  src: local("AppleMyungjo"), local("Batang");
  font-display: swap;
}

.done h3 { font-family: "Trip", serif; }
.wait h3 { font-family: sans-serif; }

.two {
  display: flex;
  align-items: center;
  gap: 10px;
}
section {
  padding: 14px 16px;
  border: 2px solid #9aa5e8;
  border-radius: 10px;
}
.done { background: #dbe1ff; }
h3 {
  margin: 4px 0 0;
  font-size: 27px;
  font-weight: 400;
}`,
    html: `<div class="two">
  <section class="wait">
    <small>글꼴을 받는 동안</small>
    <h3>제주 여행</h3>
  </section>
  →
  <section class="done">
    <small>다 받은 뒤</small>
    <h3>제주 여행</h3>
  </section>
</div>`,
    see: ['at-font-face', 'at-font-woff2', 'font-display', 'unicode-range', 'idea-font-fallback', 'html:link-preload'],
    kw: '웹폰트 폰트 넣기 폰트 파일 적용 글씨체 추가 구글 폰트 눈누 woff2 한글 폰트 용량 서브셋 폰트 깜빡임',
    mdn: 'Learn_web_development/Core/Text_styling/Web_fonts',
  },
  {
    id: 'idea-font-fallback', name: '글꼴 목록', ko: '없을 때 쓸 다음 글꼴', cat: 'idea', lv: 2, kind: 'idea',
    easy: 'font-family 에 글꼴을 여럿 적어 두면, 앞의 것이 없을 때 다음 것으로 넘어가요. 어느 기기에서 열어도 글이 엉뚱한 모습이 되지 않게 이 목록을 짜 둬요.',
    pro: '처음부터 깔린 한글 글꼴은 기기마다 달라요. 맥과 아이폰은 Apple SD Gothic Neo, 윈도우는 맑은 고딕(Malgun Gothic), 안드로이드는 본고딕(Noto Sans CJK)이에요. 그래서 웹 글꼴, 기기마다의 글꼴, sans-serif 차례로 적어요. 넘어가는 일은 글자마다 따로 일어나서, 영문 글꼴에 없는 한글만 다음 글꼴로 그려지기도 해요. 글꼴마다 글자 너비가 달라 줄바꿈은 조금씩 어긋나요. 똑같게 맞추기보다 어느 글꼴로도 안 무너지게 자리를 넉넉히 둬요.',
    tips: ['영문 글꼴은 한글 글꼴보다 앞에 적어요. 한글 글꼴에도 영문이 들어 있어서, 뒤에 적으면 쓰일 일이 없어요.', '정말 어떤 글꼴로 그려졌는지는 크롬 개발자 도구의 Computed 칸 맨 아래에 나와요.', '맑은 고딕에는 500 과 600 이 없어서 400 과 700 으로 나와요. 600 과 700 의 차이로 뜻을 나누지 않아요.'],
    code: `.sign {
  font-family: Georgia, "Apple SD Gothic Neo",
    "Malgun Gothic", "Noto Sans KR", sans-serif;
  font-size: 60px;
  line-height: 1.3;
}
.first { color: #3451c6; }
.next { color: #b3400a; }

.sign span {
  display: inline-block;
  margin-right: 12px;
  text-align: center;
}
small {
  display: block;
  font: 14px sans-serif;
}`,
    html: `<div class="sign">
  <span class="first">Jeju<small>Georgia 에 있어요</small></span>
  <span class="next">제주<small>없어서 다음 글꼴로</small></span>
</div>`,
    see: ['font-family', 'font-system-ui', 'font-metric-override', 'why-font-fallback', 'idea-web-font', 'font-synthesis'],
    kw: '대체 글꼴 폴백 폰트 fallback 폰트 목록 폰트 스택 font stack 맑은고딕 애플산돌고딕 윈도우 맥 폰트 다름 글씨체 다르게 보임',
  },
  {
    id: 'idea-z-index-scale', name: 'z-index 단계', ko: '겹치는 층에 이름 붙이기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '겹치는 것들의 앞뒤를 몇 층으로 정해 두고, 층마다 이름을 붙여 그 이름으로만 쓰는 방법이에요. 999 와 9999 로 겨루는 일이 없어져요.',
    pro: '머리말, 메뉴, 알림처럼 온 페이지에서 겹치는 것만 층으로 쳐요. 서너 층이면 넉넉하고, 나중에 끼워 넣을 수 있게 10씩 띄워요. 카드 귀퉁이의 배지처럼 부품 안에서만 겹치는 것은 이 표에 넣지 않아요. 부품 바깥 요소에 isolation: isolate 를 주면 안에서 쓴 1, 2 가 밖으로 새지 않아요. showModal() 로 연 dialog 와 popover 는 맨 위 층에 그려져서 어떤 z-index 보다 앞이에요. 그래서 창과 도움말도 이 표에서 빠져요.',
    tips: ['지도나 달력 같은 남의 부품은 z-index: 1000 을 쓰기도 해요. 감싼 요소에 isolation: isolate 를 주면 그 안에 갇혀요.', '열린 dialog 가 알림을 가리면 알림도 popover 로 띄워요. 맨 위 층에서는 나중에 연 것이 앞이에요.', '새 층이 필요하면 변수를 모아 둔 곳에 이름부터 더해요. 파일마다 수를 직접 적으면 표가 곧 어긋나요.'],
    code: `:root {
  --z-header: 10;
  --z-menu: 20;
  --z-toast: 30;
}

.header { z-index: var(--z-header); }
.menu { z-index: var(--z-menu); }
.toast { z-index: var(--z-toast); }

.layers { display: grid; }
.layers b {
  width: 170px;
  padding: 10px 12px 30px;
  border-radius: 10px;
}
.header { background: #dbe1ff; }
.menu {
  margin: -24px 0 0 50px;
  background: #ffd65a;
}
.toast {
  margin: -24px 0 0 100px;
  background: #16205e;
  color: #fff;
}`,
    html: `<div class="layers">
  <b class="header">머리말 10</b>
  <b class="menu">메뉴 20</b>
  <b class="toast">알림 30</b>
</div>
<p>--z-header 를 40 으로 바꾸면 머리말이 메뉴를 덮어요.</p>`,
    see: ['z-index', 'idea-stacking-context', 'isolation-isolate', 'why-z-index-parent', 'idea-color-tokens', 'html:attr-popover'],
    kw: '제트인덱스 9999 z-index 정리 겹침 순서 관리 레이어 층 팝업이 뒤로 모달 가려짐 메뉴 가려짐 토스트 위로',
  },
  {
    id: 'idea-contrast', name: '색 대비', ko: '글자와 바탕의 밝기 차이', cat: 'idea', lv: 2, kind: 'idea',
    easy: '글자색과 바탕색의 밝기가 비슷하면 햇빛 아래나 눈이 피곤할 때 안 읽혀요. 두 색의 차이를 비율로 재서 4.5 를 넘게 골라요.',
    pro: '대비 비율은 1에서 21까지예요. 흰 바탕에 흰 글자가 1, 검정 글자가 21이에요. 웹 접근성 지침(WCAG)의 AA 기준은 보통 글 4.5, 큰 글 3 이상이에요. 큰 글은 24px 부터이고, 굵으면 18.66px 부터예요. 입력 칸의 테두리나 아이콘처럼 알아봐야 쓸 수 있는 것도 옆의 색과 3 이상이어야 해요. AAA 는 보통 글 7, 큰 글 4.5 예요. 비율은 올려 치지 않아요. 흰 바탕의 #777 은 4.47 이라 모자라고, #767676 은 4.54 라 넘어요.',
    tips: ['개발자 도구에서 color 옆의 색 견본을 누르면 비율이 나와요. 고른 색이 모자라면 넘는 색까지 짚어 줘요.', '빼먹기 쉬운 것은 placeholder, 올렸을 때의 단추, 사진 위의 글이에요. 색이 바뀌는 모습마다 다시 재요.', '노랑이나 하늘색에 흰 글자는 거의 다 모자라요. 바탕을 밝게 두고 글자를 어둡게 하는 쪽이 쉬워요.'],
    code: `.low { color: #9aa5e8; }
.pass { color: #767676; }
.high { color: #16205e; }

.row {
  display: flex;
  gap: 10px;
}
.row p {
  width: 100px;
  margin: 0;
  padding: 10px 0;
  border: 2px solid currentColor;
  border-radius: 10px;
  text-align: center;
}
.row b {
  display: block;
  font-size: 34px;
  line-height: 1.3;
}`,
    html: `<div class="row">
  <p class="low"><b>2.3</b>모자라요</p>
  <p class="pass"><b>4.5</b>겨우 넘어요</p>
  <p class="high"><b>14.9</b>넉넉해요</p>
</div>
<p>흰 바탕에 놓고 잰 비율이에요.</p>`,
    see: ['html:idea-color-contrast', 'fn-contrast-color', 'mq-prefers-contrast', 'idea-color-tokens', 'color', 'html:idea-a11y'],
    kw: '명암비 명도 대비 contrast ratio 글씨 안보임 회색 글씨 흐림 접근성 4.5:1 WCAG 색 조합 글자색 고르기',
    mdn: 'Web/Accessibility/Guides/Understanding_WCAG/Perceivable/Color_contrast',
  },
  {
    id: 'idea-motion-safe', name: '움직임 배려', ko: '줄여 달라면 멈추기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '크게 움직이는 화면을 보면 어지럽거나 속이 울렁이는 사람이 있어요. 기기에서 움직임 줄이기를 켠 사람에게는 움직임만 빼고 내용은 똑같이 보여 줘요.',
    pro: '움직임은 @media (prefers-reduced-motion: no-preference) 안에만 적어요. 그러면 설정을 켠 사람에게는 처음부터 움직임이 없는 페이지예요. 먼저 뺄 것은 날아 들어오기, 크게 커졌다 작아지기, 시차 스크롤처럼 넓게 움직이는 것이에요. 색이 바뀌거나 서서히 나타나는 정도는 남겨도 돼요. 이 설정과 따로, 저절로 시작해서 5초 넘게 도는 움직임에는 누구나 멈출 수 있는 단추가 있어야 해요(WCAG 2.2.2).',
    tips: ['나타나는 움직임을 뺄 때 opacity: 0 인 첫 모습이 남지 않았는지 봐요. 글이 통째로 안 보이게 돼요.', '모든 요소의 animation 을 한꺼번에 none 으로 끄면 animationend 를 기다리던 JS 가 멈춰요. 하나씩 골라서 빼요.', '맥은 손쉬운 사용의 ‘동작 줄이기’, 윈도우는 접근성의 ‘애니메이션 효과’ 예요. 켜고 한 번 훑어봐요.'],
    code: `@media (prefers-reduced-motion: no-preference) {
  .fly { animation: fly 2.5s ease-in-out infinite alternate; }
}
@keyframes fly {
  to { translate: 76px -34px; }
}

.two {
  display: flex;
  gap: 14px;
}
section {
  width: 156px;
  background: #dbe1ff;
  text-align: center;
}
section img {
  display: block;
  width: 72px;
  height: auto;
  margin: 40px 0 0 4px;
}
b {
  display: block;
  padding: 4px;
  background: #16205e;
  color: #fff;
}`,
    html: `<div class="two">
  <section>
    <img class="fly" src="weather.svg" alt="해와 구름">
    <b>보통</b>
  </section>
  <section>
    <img src="weather.svg" alt="해와 구름">
    <b>움직임 줄이기</b>
  </section>
</div>`,
    see: ['mq-prefers-reduced-motion', 'animation', 'idea-perf-animation', 'idea-parallax', 'js:match-media', 'html:idea-a11y'],
    kw: '애니메이션 끄기 어지러움 멀미 전정 접근성 reduced motion 동작 줄이기 모션 감소 자동재생 멈춤 배너 움직임 끄기',
    mdn: 'Web/CSS/Guides/Media_queries/Using_for_accessibility',
    still: 0.7,
  },
  {
    id: 'idea-property-order', name: '속성 차례', ko: '하는 일끼리 모아 적기', cat: 'idea', lv: 3, kind: 'idea',
    easy: '한 규칙 안에서 속성을 적는 차례를 정해 두는 약속이에요. 화면은 똑같지만, 하는 일끼리 모아 적으면 찾는 줄이 늘 같은 자리에 있어요.',
    pro: '서로 다른 속성은 어떤 차례로 적어도 결과가 같아요. 차례가 화면을 바꾸는 것은 margin 과 margin-top 처럼 겹치는 짝뿐이라, 단축 속성을 먼저 적고 세부 속성을 뒤에 적어요. 많이 쓰는 방법은 둘이에요. 자리, 배치, 크기, 글자, 칠처럼 하는 일로 묶으면 상자가 어디에 어떻게 놓이는지 위에서부터 읽혀요. abc 차례는 고민할 것이 없고 도구로 맞추기 쉬워요. 무엇을 고르든 모두가 같게 쓰는 것이 더 중요해요.',
    tips: ['abc 차례로 바꿀 때는 column-gap 과 gap 같은 짝을 봐요. 단축 속성인 gap 이 뒤로 가서 앞의 값을 지워요.', '손으로 맞추면 오래 못 가요. Stylelint 의 차례 플러그인처럼 저절로 맞춰 주는 도구에 맡겨요.', '--main 같은 변수는 맨 위에 모아요. 아래 줄들이 쓰는 값이라 먼저 보여야 읽기 편해요.'],
    code: `li {
  /* 자리 · 배치 */
  position: relative;
  display: block;
  /* 크기 */
  width: 122px;
  margin: 0 0 4px;
  padding: 3px 12px;
  /* 글자 */
  color: #1b1d22;
  font: 600 15px/1.4 monospace;
}
.place { background: #ffd65a; }
.size { background: #dbe1ff; }
.paint { background: #bfe0c8; }

.two {
  display: flex;
  gap: 14px;
}
ul {
  margin: 0;
  padding: 0;
}`,
    html: `<div class="two">
  <ul>
    <li class="paint">color</li>
    <li class="place">top</li>
    <li class="size">width</li>
    <li class="paint">background</li>
    <li class="place">position</li>
    <li class="size">padding</li>
  </ul>
  <ul>
    <li class="place">position</li>
    <li class="place">top</li>
    <li class="size">width</li>
    <li class="size">padding</li>
    <li class="paint">color</li>
    <li class="paint">background</li>
  </ul>
</div>`,
    see: ['idea-rule', 'idea-shorthand', 'why-order', 'idea-file-split', 'js:idea-code-style'],
    kw: 'css 속성 순서 프로퍼티 순서 코드 정리 컨벤션 convention stylelint 알파벳 순서 가독성 코딩 규칙',
  },
  {
    id: 'idea-file-split', name: 'CSS 파일 나누기', ko: '나눠 적고 하나로 모으기', cat: 'idea', lv: 3, kind: 'idea',
    easy: 'CSS 가 길어지면 하는 일에 따라 파일을 나누고, 파일 하나에서 차례대로 불러와요. 고칠 곳을 바로 찾고, 여럿이 함께 고쳐도 덜 부딪혀요.',
    pro: '바탕(초기화와 변수), 뼈대(머리말과 본문 틀), 부품(단추와 카드), 페이지 차례로 나누는 것이 흔해요. 뒤로 갈수록 좁은 곳에만 쓰는 규칙이에요. @layer base, layout, parts, pages; 한 줄로 차례를 못 박아 두면 불러오는 차례가 꼬여도 이기는 쪽이 안 바뀌어요. @import 를 브라우저가 직접 따라가게 하면 받기가 한 단계씩 늦어져요. 올릴 때는 빌드 도구로 하나로 합치거나 link 로 나란히 불러요.',
    tips: ['처음부터 열 개로 나누지 않아요. 파일 하나로 시작해서, 길어지면 부품부터 떼어 내요.', 'card.css 처럼 class 이름과 파일 이름을 같게 해요. 화면에서 본 이름으로 파일을 바로 찾아요.', 'etc.css 나 common.css 에는 무엇이든 쌓여요. 이름을 못 짓겠으면 아직 나눌 때가 아니에요.'],
    code: `/* 진짜 main.css 는 차례대로 불러오기만 해요
  @import url("base.css") layer(base);
  @import url("card.css") layer(parts); */
@layer base, layout, parts;

@layer base {
  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }
}
@layer layout {
  .two {
    display: flex;
    align-items: center;
    gap: 14px;
  }
}
@layer parts {
  li { padding: 5px 16px; }
  .files li { margin: 6px 0; }
  .main { border: 4px solid #16205e; }
  .a { background: #dbe1ff; }
  .b { background: #ffd65a; }
  .c { background: #bfe0c8; }
  .d { background: #ffd0b8; }
}`,
    html: `<div class="two">
  <ul class="files">
    <li class="a">base.css</li>
    <li class="b">layout.css</li>
    <li class="c">card.css</li>
    <li class="d">trip.css</li>
  </ul>
  <b>→</b>
  <ul class="main">
    <li>main.css</li>
    <li class="a">base</li>
    <li class="b">layout</li>
    <li class="c">parts</li>
    <li class="d">pages</li>
  </ul>
</div>`,
    see: ['at-import', 'at-import-layer', 'idea-cascade-layers', 'vs-import-link', 'why-import-late', 'idea-css-modules'],
    kw: 'css 폴더 구조 css 정리 파일 분리 여러 css 파일 관리 main.css common.css 구조화 style.css 너무 김 유지보수',
  },
  {
    id: 'idea-debug-outline', name: '외곽선 디버깅', ko: '빨간 선으로 상자 보기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '모든 요소에 빨간 선을 둘러서 상자의 크기와 자리를 눈으로 보는 방법이에요. 왜 벌어졌는지, 무엇이 넘쳤는지 모를 때 가장 먼저 해 봐요.',
    pro: 'outline 은 자리를 차지하지 않아서 선을 그어도 배치가 그대로예요. border 로 하면 상자마다 2px 씩 커져서, 살펴보는 동안 화면이 달라져요. background: rgb(255 0 0 / 0.08) 도 함께 주면 겹칠수록 진해져서 몇 겹으로 싸였는지 보여요. 화면이 옆으로 굴러갈 때는 오른쪽으로 혼자 삐져나온 선을 찾아요. 선과 선 사이의 빈틈은 안쪽 여백이거나 margin, gap 이에요. 플렉스와 그리드의 칸은 개발자 도구가 더 자세히 그려 줘요.',
    tips: ['CSS 파일 말고 개발자 도구의 Styles 칸에 새 규칙으로 넣어 봐요. 새로 고치면 사라져서 지울 일이 없어요.', 'overflow: hidden 인 부모 안에서는 선이 잘려요. outline-offset: -1px 을 주면 상자 안쪽에 그려져요.', '찾는 요소에 선이 아예 없으면 display: none, visibility: hidden, opacity: 0 으로 감췄거나 HTML 에 없는 거예요. 그때는 HTML 에 있는지부터 봐요.'],
    code: `* { outline: 1px solid red; }

.card {
  display: flex;
  align-items: center;
  gap: 20px;
  width: 256px;
  padding: 16px;
}
.card h3 { margin: 0; }
.card p { margin: 6px 0 14px; }
.card button { padding: 6px 14px; }`,
    html: `<article class="card">
  <img src="weather.svg" alt="해와 구름" width="100" height="75">
  <div>
    <h3>제주 <span>맑음</span></h3>
    <p>낮에는 18도예요.</p>
    <button>일정 보기</button>
  </div>
</article>
<p>첫 줄을 지우면 평소 모습으로 돌아와요.</p>`,
    see: ['outline', 'vs-border-outline', 'idea-devtools', 'why-horizontal-scroll', 'sel-universal', 'idea-box-model'],
    kw: '디버깅 레이아웃 깨짐 찾기 빨간 테두리 outline red 여백 어디서 생김 넘치는 요소 찾기 가로 스크롤 원인 css 확인 방법',
  },
  {
    id: 'idea-progressive', name: '점진적 향상', ko: '되는 곳에만 더하기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '어느 브라우저에서나 되는 모습을 먼저 만들고, 새 기능은 아는 브라우저에만 덧붙이는 방법이에요. 옛 브라우저를 쓰는 사람도 내용은 똑같이 봐요.',
    pro: '모르는 속성이나 값은 그 선언만 버려져요. 그래서 하나로 끝나는 일은 옛 값을 먼저, 새 값을 바로 아래에 적으면 돼요. height: 100vh 다음 줄에 height: 100dvh 를 적는 식이에요. 여러 선언이 함께 바뀌어야 할 때만 @supports 로 묶어요. 예시는 모서리를 파내는 김에 크기도 키워야 해서 묶었어요. 바탕만으로도 읽기, 누르기, 보내기가 다 되면 새 기능은 언제 더하거나 빼도 괜찮아요.',
    tips: ['바탕을 확인하려면 @supports 의 값을 엉뚱한 글자로 바꿔 봐요. 새 기능을 모르는 사람의 화면이 나와요.', '브라우저 이름으로 나누지 않아요. 판이 바뀌면 틀려요. 기능이 되는지를 바로 물어요.', '모두에게 똑같아 보이게 하느라 애쓰지 않아요. 모서리가 조금 다른 것은 아무도 견줘 보지 않아요.'],
    code: `.ticket { border-radius: 10px; }

@supports (corner-shape: scoop) {
  .new {
    border-radius: 26px;
    corner-shape: scoop;
  }
}

.ticket {
  display: inline-block;
  margin-right: 8px;
  padding: 22px 26px;
  background: #ffd65a;
  text-align: center;
}
.ticket b {
  display: block;
  font-size: 24px;
}`,
    html: `<p class="ticket"><b>제주행</b>모르는 곳</p>
<p class="ticket new"><b>제주행</b>아는 곳</p>
<p>파인 모서리는 새 기능이에요. 모르면 둥근 표로 남아요.</p>`,
    see: ['at-supports', 'at-supports-not', 'idea-baseline', 'fn-var-fallback', 'corner-shape', 'js:css-supports'],
    kw: '프로그레시브 인핸스먼트 progressive enhancement 옛 브라우저 지원 구형 브라우저 크로스 브라우징 폴백 호환성 graceful',
    mdn: 'Glossary/Progressive_Enhancement',
  },
  {
    id: 'idea-baseline', name: 'Baseline', ko: '써도 되는 기능 고르기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '새로 본 CSS 를 지금 써도 되는지 알려 주는 표시예요. 크롬, 엣지, 사파리, 파이어폭스가 모두 되기 시작하면 ‘새로 됨’, 그 뒤로 2년 반이 지나면 ‘널리 됨’ 이에요.',
    pro: 'MDN 문서의 맨 위에 나와요. 새로 됨(Newly available)은 네 브라우저의 지금 판에서 다 된다는 뜻이라, 오래 안 올린 기기에서는 안 될 수 있어요. 널리 됨(Widely available)은 그날부터 30개월이 지났다는 뜻이에요. 한 곳이라도 안 되면 제한됨(Limited availability)이에요. 제한됨이라고 못 쓰지는 않아요. 없어도 글이 읽히는 꾸밈이면 지금 더해도 되고, 없을 때 망가지는 일이면 옛 방법을 바탕에 두고 @supports 로 덧붙여요.',
    tips: ['이 사전의 ‘2024년부터’ 는 크롬, 사파리, 파이어폭스가 모두 되기 시작한 해예요. 거기에 2년 반을 더해 보면 돼요.', '아이폰의 사파리는 운영체제와 함께 올라가요. 오래된 휴대폰으로 오는 손님이 많으면 널리 된 것만 써요.', '낭독기에서도 잘 읽히는지까지 확인한 표시는 아니에요. 그런 기능은 직접 켜서 들어 봐요.'],
    code: `@supports selector(:has(a)) {
  .has::after { content: "돼요"; }
}
@supports (anchor-name: --a) {
  .anchor::after { content: "돼요"; }
}
@supports (corner-shape: scoop) {
  .corner::after { content: "돼요"; }
}

li {
  display: grid;
  grid-template-columns: 130px 80px 60px;
  gap: 10px;
  padding: 8px 0;
}
li::after { content: "안 돼요"; }
ul { padding: 0; }
b {
  border-radius: 6px;
  text-align: center;
}
.has b { background: #bfe0c8; }
.anchor b { background: #ffd65a; }
.corner b { background: #dfe2ea; }`,
    html: `<ul>
  <li class="has"><code>:has()</code> <b>널리 됨</b></li>
  <li class="anchor"><code>anchor-name</code> <b>새로 됨</b></li>
  <li class="corner"><code>corner-shape</code> <b>제한됨</b></li>
</ul>
<p>오른쪽은 지금 이 브라우저예요. (2026년 12월에 적었어요)</p>`,
    see: ['idea-progressive', 'at-supports', 'at-supports-not', 'idea-vendor-prefix', 'js:css-supports'],
    kw: '베이스라인 브라우저 지원 확인 caniuse 써도 되나 호환성 최신 css 지원 여부 newly available widely available 언제부터',
    mdn: 'Glossary/Baseline/Compatibility',
  },
  {
    id: 'idea-computed-value', name: '계산값', ko: '적은 값과 셈한 값', cat: 'idea', lv: 3, kind: 'idea',
    easy: 'CSS 에 2em 이라고 적어도 브라우저는 32px 로 셈해서 들고 있어요. 자식이 물려받는 것도 적은 글이 아니라 이 셈한 값이에요.',
    pro: '값은 단계를 거쳐요. 여러 규칙 가운데 이긴 것이 지정값이고, em 처럼 견줘야 아는 것을 풀어낸 것이 계산값이에요. 물려받기는 이 단계에서 일어나요. 부모의 font-size 가 2em 이면 자식에게는 2em 이 아니라 32px 이 내려가요. 너비의 % 나 auto 는 배치를 해 봐야 알아서, 그다음 단계인 사용값에서 px 이 돼요. line-height: 1.5 처럼 단위 없는 수는 계산값도 1.5 라서, 자식은 제 글자 크기에 다시 곱해요.',
    tips: ['getComputedStyle 로 width 를 물으면 이름과 달리 사용값인 px 이 와요. display: none 이면 배치를 안 해서 auto 나 50% 같은 계산값이 그대로 와요.', '바꾼 값이 안 보이면 개발자 도구의 Computed 칸을 봐요. 마지막에 정해진 값과 그것을 정한 규칙이 나와요.', '변수에 담은 2em 은 셈하지 않고 글자 그대로 내려가요. 꺼내 쓴 요소의 글자 크기로 셈해요.'],
    code: `body { font-size: 16px; }
.parent { font-size: 2em; }
.child {
  /* 2em 이 아니라 셈이 끝난 32px 을 물려받아요 */
  font-size: inherit;
}

.flow {
  display: flex;
  align-items: end;
  gap: 10px;
}
.flow p {
  margin: 0;
  padding: 10px 14px;
  border-radius: 10px;
  background: #dbe1ff;
  text-align: center;
}
.flow .wrote { background: #ffd65a; }
small {
  display: block;
  font-size: 14px;
}`,
    html: `<div class="flow parent">
  <p class="wrote">2em<small>적은 값</small></p>
  <p>32px<small>셈한 값</small></p>
  <p class="child">32px<small>자식의 값</small></p>
</div>`,
    see: ['idea-inheritance', 'js:get-computed-style', 'vs-unitless-line-height', 'idea-initial-value', 'idea-devtools', 'unit-em'],
    kw: '계산된 값 computed value 사용값 지정값 getComputedStyle em 상속 px 로 바뀜 글자 크기 곱해짐 실제 값 확인',
    mdn: 'Web/CSS/Guides/Cascade/Property_value_processing',
  },
  {
    id: 'idea-initial-value', name: '초깃값', ko: '안 적으면 들어 있는 값', cat: 'idea', lv: 2, kind: 'idea',
    easy: 'CSS 속성은 아무도 안 적었을 때 쓸 값을 하나씩 갖고 있어요. 색처럼 물려받는 속성은 부모의 값을, 그 밖의 속성은 이 초깃값을 써요.',
    pro: '초깃값은 태그가 아니라 속성마다 하나예요. display 의 초깃값은 inline 이에요. div 가 줄을 다 차지하는 것은 브라우저가 미리 입혀 둔 기본 스타일에 div 는 block 이라고 적혀 있어서예요. 예시처럼 all: initial 로 모두 초깃값으로 돌리면 제목도 목록도 단추도 한 줄로 이어진 글이 돼요. 맨 위의 html 에는 부모가 없어서, 물려받는 속성도 거기서는 초깃값으로 시작해요.',
    tips: ['자주 쓰는 것은 외워 두면 편해요. position 은 static, 배경색은 transparent, opacity 는 1, 너비는 auto 예요.', '단축 속성에서 빠뜨린 자리도 초깃값이 돼요. border: solid 만 적으면 굵기 3px 에 글자색으로 그려져요.', '속성마다의 초깃값은 이 사전의 속성 항목에 적혀 있어요.'],
    code: `.bare * { all: initial; }

.two {
  display: flex;
  gap: 16px;
}
section {
  flex: 1 0 112px;
  padding: 12px;
  border: 2px solid #9aa5e8;
  border-radius: 10px;
}
section h3 { margin-top: 0; }`,
    html: `<div class="two">
  <section>
    <h3>기본 스타일</h3>
    <ul>
      <li>우산</li>
      <li>모자</li>
    </ul>
    <button>저장</button>
  </section>
  <section class="bare">
    <h3>초깃값만</h3>
    <ul>
      <li>우산</li>
      <li>모자</li>
    </ul>
    <button>저장</button>
  </section>
</div>`,
    see: ['val-initial', 'idea-style-origin', 'val-revert', 'idea-inheritance', 'vs-inherit-initial', 'all'],
    kw: '기본값 디폴트 default 초기값 initial 아무것도 안 적으면 css 기본 설정 display 기본값 div 왜 block',
    mdn: 'Web/CSS/Guides/Cascade/Property_value_processing#initial_value',
  },
  {
    id: 'idea-replaced-element', name: '대체 요소', ko: '속을 바깥에서 가져오는 것', cat: 'idea', lv: 3, kind: 'idea',
    easy: 'img, video, iframe 처럼 속에 든 것을 다른 파일에서 가져와 그리는 요소예요. CSS 는 칸의 크기와 자리만 정하고 속은 건드리지 못해요.',
    pro: '속에 든 것은 저마다 원래 크기와 비율이 있어서, 너비를 안 적으면 그 크기로 놓여요. iframe 처럼 원래 크기가 없는 것은 300 × 150px 로 놓여요. 인라인이어도 width 와 height 가 들어요. 칸의 비율이 속과 다르면 object-fit 으로 채우는 법을, object-position 으로 보일 자리를 정해요. 표준은 이런 요소에 ::before 와 ::after 가 안 생긴다고 정했고, 잘 불러온 img 에서는 어느 브라우저도 안 그려 줘요.',
    tips: ['iframe 안의 글꼴이나 색은 바깥 CSS 로 못 바꿔요. 안에 든 문서의 CSS 를 고쳐야 해요.', 'SVG 파일을 img 로 부르면 바깥의 글자색을 못 받아요. 색을 바꾸려면 svg 태그를 HTML 에 바로 넣어요.', '사진이 늦게 와도 자리가 안 흔들리게 img 에 width 와 height 속성을 적어요. 그 비율로 자리를 비워 둬요.'],
    code: `.same {
  width: 130px;
  height: 90px;
  border: 4px solid #3451c6;
}
.same::after { content: "덧붙인 글"; }

.two {
  display: flex;
  gap: 16px;
}
figure { margin: 0; }
p {
  box-sizing: border-box;
  margin: 0;
  padding: 8px;
}
img {
  box-sizing: border-box;
  display: block;
}
.same::after {
  display: block;
  background: #ffd65a;
}`,
    html: `<div class="two">
  <figure>
    <p class="same">p 의 글</p>
    <figcaption>p: 속에 더해져요</figcaption>
  </figure>
  <figure>
    <img class="same" src="mountain.svg" alt="한라산">
    <figcaption>img: 그대로예요</figcaption>
  </figure>
</div>`,
    see: ['object-fit', 'object-position', 'why-before-img', 'why-image-gap', 'aspect-ratio', 'html:img'],
    kw: '리플레이스드 replaced element 이미지 before 안됨 img after 안먹힘 iframe 스타일 변경 안됨 iframe 크기 300 150 비디오 크기',
    mdn: 'Web/CSS/Guides/Images/Replaced_element_properties',
  },
  {
    id: 'idea-intrinsic-size', name: '내재 크기', ko: '내용이 정하는 크기', cat: 'idea', lv: 3, kind: 'idea',
    easy: '너비를 안 적은 상자는 둘 가운데 하나로 정해져요. 문단처럼 바깥 칸을 꽉 채우거나, 단추처럼 안에 든 글만큼만 넓어요.',
    pro: '블록은 바깥에서부터 정해져서 부모의 너비를 채우고, 높이만 내용이 정해요. 단추, 그림, inline-block, position: absolute 는 안에서부터 정해져서 내용만큼만 넓어요. 플렉스 아이템은 내용 너비에서 시작해 늘거나 줄어요. 그런데 min-width 의 초깃값 auto 가 가장 긴 낱말보다는 못 줄게 막아요. 긴 주소가 든 칸이 안 줄어드는 까닭이 이거라 min-width: 0 으로 풀고, 주소는 overflow-wrap: anywhere 로 끊어요. width: fit-content 를 주면 블록도 안에서부터 정해져요.',
    tips: ['높이는 되도록 내용이 정하게 둬요. height 를 px 로 못 박은 칸은 글이 한 줄만 늘어도 넘쳐요.', '내용이 늦게 오면 그때까지 크기가 0 이에요. 사진 자리는 aspect-ratio 로 미리 비워 둬요.', 'content-visibility: auto 를 준 구역은 화면 밖에서 높이가 0 이 돼요. contain-intrinsic-size 로 어림 높이를 적어요.'],
    code: `.fill { width: auto; }
.hug { width: fit-content; }

.parent {
  width: 270px;
  padding: 12px;
  border: 3px dashed #9aa5e8;
}
.parent p {
  margin: 0 0 10px;
  padding: 8px 14px;
  border-radius: 8px;
  text-align: center;
}
.fill { background: #dbe1ff; }
.hug { background: #ffd65a; }`,
    html: `<div class="parent">
  <p class="fill">← 바깥 칸만큼 →</p>
  <p class="hug">내용만큼</p>
  <p class="hug">내용이 길면 긴 만큼</p>
</div>
<p>노란 칸의 글을 늘리면 칸도 같이 넓어져요.</p>`,
    see: ['vs-intrinsic', 'width-fit-content', 'min-width-0', 'val-min-content', 'contain-intrinsic-size', 'aspect-ratio'],
    kw: '인트린직 intrinsic extrinsic 내용만큼 너비 글자 길이만큼 버튼 너비 자동 width auto 뜻 왜 꽉 차지 칸 안 줄어듦 min-width 0',
    mdn: 'Glossary/Intrinsic_Size',
  },
  {
    id: 'idea-percentage', name: '퍼센트의 기준', ko: '50% 가 가리키는 것', cat: 'idea', lv: 2, kind: 'idea',
    easy: '똑같이 50% 라고 적어도 속성마다 절반을 재는 것이 달라요. 너비는 부모의 너비, 위 여백도 부모의 너비, translate 는 내 크기의 절반이에요.',
    pro: '엉뚱한 크기가 나오면 세 가지를 차례로 물어요. 첫째, 이 속성은 누구를 보나요. 부모인지, 나인지, 글자 크기인지예요. 둘째, 부모의 너비인가요, 높이인가요. padding 과 margin 은 위아래도 너비를 봐요. 셋째, 그 부모가 맞나요. position: absolute 면 바로 위 부모가 아니라 position 을 준 조상을 봐요. 부모의 높이가 내용으로 정해질 때 height: 50% 는 잴 것이 없어서 auto 로 돌아가요.',
    tips: ['calc(50% - 10px) 를 top 과 left 에 똑같이 적어도 하나는 높이, 하나는 너비의 절반에서 빼요.', '변수에 담은 50% 는 담은 곳에서 셈하지 않아요. var( ) 로 꺼낸 속성의 기준으로 셈해요.', '기준이 이름에 드러나는 단위도 있어요. 화면은 vw, 컨테이너는 cqi, 격자의 남은 자리는 fr 이에요.'],
    code: `.width { width: 50%; }
.pad { padding-top: 50%; }
.move { translate: 50%; }

.three {
  display: flex;
  gap: 12px;
}
.parent {
  width: 88px;
  height: 88px;
  margin-bottom: 8px;
  border: 3px solid #16205e;
}
.parent div { background: #ffd65a; }
.width { height: 100%; }
.move {
  width: 44px;
  height: 44px;
}
figure {
  margin: 0;
  text-align: center;
}`,
    html: `<div class="three">
  <figure>
    <div class="parent"><div class="width"></div></div>
    width<br>부모 너비
  </figure>
  <figure>
    <div class="parent"><div class="pad"></div></div>
    padding-top<br>부모 너비
  </figure>
  <figure>
    <div class="parent"><div class="move"></div></div>
    translate<br>내 너비
  </figure>
</div>`,
    see: ['unit-percent', 'idea-containing-block', 'why-height-percent', 'why-percent-padding', 'why-percent-line', 'vs-percent-vw'],
    kw: '퍼센트 기준 % 뜻 height 100% 안됨 padding 퍼센트 이상함 translate -50% 부모 기준 자기 기준 백분율 몇 퍼센트',
    mdn: 'Web/CSS/percentage',
  },
  {
    id: 'idea-style-origin', name: '스타일의 출처', ko: '브라우저, 사용자, 만든 사람', cat: 'idea', lv: 3, kind: 'idea',
    easy: '화면에는 셋이 적은 CSS 가 겹쳐 입혀져요. 브라우저의 기본 모습 위에 보는 사람의 설정이, 그 위에 내가 쓴 CSS 가 얹혀요.',
    pro: '같은 속성에서 부딪히면 만든 사람이 사용자를, 사용자가 브라우저를 이겨요. 선택자가 아무리 세도 이 차례가 먼저예요. 그래서 h3 하나만 골라도 브라우저의 기본 제목 모습을 덮을 수 있어요. !important 끼리는 차례가 뒤집혀서 브라우저의 것이 가장 세고 내 것이 가장 약해요. 큰 글자나 높은 대비가 꼭 있어야 하는 사람의 설정을 사이트가 못 꺾게 하려는 거예요. animation 의 값은 보통 규칙보다 세고, !important 보다는 약해요.',
    tips: ['개발자 도구에 user agent stylesheet 라고 적힌 규칙이 브라우저의 것이에요. 고칠 수는 없고 내 CSS 로 덮어요.', '확장 프로그램이 CSS 를 넣기도 해요. 내 화면에서만 모습이 다르면 확장을 끄고 다시 봐요.', '기본 모습을 싹 지우기 전에 쓸모를 봐요. 초점 고리와 목록의 점은 브라우저가 거저 준 것이에요.'],
    code: `/* 출처 셋을 @layer 로 본떴어요. 뒤에 적은 층이 이겨요 */
@layer browser, user, author;

@layer browser {
  h3 { font: bold 18px serif; }
}
@layer user {
  h3 { font-size: 34px; }
}
@layer author {
  h3 { color: #3451c6; }
}

h3 { margin: 0 0 8px; }
p {
  width: 220px;
  margin: 0 0 4px;
  padding: 4px 12px;
}
.author { background: #dbe1ff; }
.user { background: #ffd65a; }
.browser { background: #dfe2ea; }`,
    html: `<h3>제주 여행</h3>
<p class="author">만든 사람: 파란 글자</p>
<p class="user">사용자: 큰 글자</p>
<p class="browser">브라우저: 굵은 글자</p>`,
    see: ['idea-cascade', 'idea-important', 'val-revert', 'idea-reset', 'idea-initial-value', 'idea-cascade-layers'],
    kw: 'user agent stylesheet 브라우저 기본 스타일 어디서 온 css 사용자 스타일 시트 출처 origin 적지 않은 스타일 h1 왜 큼',
    mdn: 'Web/CSS/Guides/Cascade/Introduction',
  },
  {
    id: 'idea-render-steps', name: '렌더링 단계', ko: '배치, 칠, 합치기', cat: 'idea', lv: 3, kind: 'idea',
    easy: '브라우저는 상자의 자리를 재고, 색을 칠하고, 칠한 층을 겹쳐서 화면을 만들어요. 무엇을 바꾸느냐에 따라 어디서부터 다시 하는지가 달라져요.',
    pro: '너비, 여백, 글자 크기는 자리를 바꿔서 배치부터 셋을 모두 다시 해요. 색과 그림자는 칠부터, transform 과 opacity 는 대개 합치기만 해요. JS 도 여기에 걸려요. 꾸밈을 바꾼 바로 뒤에 offsetWidth 나 getBoundingClientRect() 로 크기를 물으면, 미뤄 둔 배치를 그 자리에서 해야 답할 수 있어요. 되풀이하면서 바꾸고 묻고를 번갈아 하면 크게 느려져요. 먼저 모두 묻고, 그다음 한꺼번에 바꿔요.',
    tips: ['한 번 눌러서 한 번 바뀌는 것은 무엇을 바꿔도 티가 안 나요. 1초에 60번씩 이어지는 움직임에서만 따져요.', '크롬 개발자 도구의 Performance 탭에서 보라색이 배치, 초록색이 칠이에요. 길게 이어진 막대부터 봐요.', '긴 페이지의 화면 밖 구역에 content-visibility: auto 를 주면 그 안의 배치와 칠을 뒤로 미뤄요.'],
    code: `/* 색이 든 칸이 다시 하는 일이에요 */
.width i { background: #ffd65a; }
.color i + i { background: #ffd65a; }
.transform i:last-child { background: #ffd65a; }

.row {
  display: grid;
  grid-template-columns: 88px repeat(3, 64px);
  gap: 6px;
  margin: 0 0 6px;
  line-height: 36px;
  text-align: center;
}
.row code { text-align: left; }
i {
  height: 36px;
  border-radius: 8px;
  background: #eceef3;
}`,
    html: `<p class="row"><span></span><b>배치</b><b>칠</b><b>합치기</b></p>
<p class="row width"><code>width</code><i></i><i></i><i></i></p>
<p class="row color"><code>color</code><i></i><i></i><i></i></p>
<p class="row transform">
  <code>transform</code><i></i><i></i><i></i>
</p>`,
    see: ['idea-perf-animation', 'will-change', 'content-visibility', 'contain', 'vs-translate-top', 'js:get-bounding-client-rect'],
    kw: '리플로우 reflow 리페인트 repaint 레이아웃 페인트 컴포지트 렌더링 과정 브라우저가 그리는 순서 버벅임 원인 강제 동기 레이아웃',
    mdn: 'Web/Performance/Guides/How_browsers_work',
  },
  {
    id: 'idea-critical-css', name: '크리티컬 CSS', ko: '첫 화면 CSS 먼저 보내기', cat: 'idea', lv: 3, kind: 'idea',
    easy: '브라우저는 CSS 파일을 다 받을 때까지 화면을 비워 둬요. 첫 화면에 쓰는 몇 줄만 HTML 에 넣어 보내면, 큰 파일을 기다리지 않고 먼저 보여요.',
    pro: 'head 의 link 로 부른 CSS 는 다 읽을 때까지 그리기를 막아요. 꾸밈 없는 글이 보였다가 번쩍 바뀌지 않게 하려는 거예요. 그래서 머리말과 큰 제목처럼 처음 보이는 것의 규칙만 head 의 style 에 넣고, 큰 파일은 뒤에서 받게 해요. 눌러 담은 HTML 이 14KB 안쪽이면 대개 서버의 첫 답에 다 실려 와요. CSS 가 이미 작고 빨리 온다면 안 해도 되는 일이에요. 먼저 느린 인터넷을 흉내 내서 흰 화면이 얼마나 가는지 재요.',
    tips: ['같은 규칙을 두 곳에 두면 곧 어긋나요. 큰 파일을 고칠 때 style 안의 것도 도구가 다시 뽑게 해요.', 'style 에 넣은 것은 따로 저장되지 않아 쪽마다 다시 받아요. 여러 쪽을 오가는 사이트일수록 작게 둬요.', '인쇄용 파일은 link 에 media="print" 를 적어요. 받기는 하지만 화면 그리기를 막지 않아요.'],
    code: `/* 이만큼만 head 의 style 에 넣어 HTML 과 같이 보내요 */
.first header {
  padding: 10px 12px;
  background: #16205e;
  color: #fff;
}
.first h3 { margin: 12px 12px 0; }
.first p { margin: 4px 12px; }

/* 두 휴대폰은 같은 순간의 모습이에요 */
.two {
  display: flex;
  gap: 24px;
}
.phone {
  width: 116px;
  height: 130px;
  border: 4px solid #16205e;
  border-radius: 14px;
  overflow: hidden;
}
figure { margin: 0; }
figcaption { text-align: center; }`,
    html: `<div class="two">
  <figure>
    <div class="phone"></div>
    <figcaption>파일을 기다려요</figcaption>
  </figure>
  <figure>
    <div class="phone first">
      <header>여행 날씨</header>
      <h3>제주</h3>
      <p>맑음, 18도</p>
    </div>
    <figcaption>먼저 보여요</figcaption>
  </figure>
</div>`,
    see: ['html:idea-critical-path', 'idea-ways', 'idea-unused-css', 'content-visibility', 'html:link-preload', 'html:style'],
    kw: '크리티컬 critical css 첫 화면 느림 흰 화면 오래 로딩 속도 렌더링 차단 render blocking 인라인 스타일 css 늦게 로드 FCP',
    mdn: 'Web/Performance/Guides/Critical_rendering_path',
  },
  {
    id: 'idea-unused-css', name: '안 쓰는 CSS', ko: '덜어 낼 규칙 찾기', cat: 'idea', lv: 3, kind: 'idea',
    easy: '페이지를 고치다 보면 아무 데도 안 걸리는 규칙이 쌓여요. 개발자 도구로 쓰인 줄과 안 쓰인 줄을 재서 덜어 내면 받을 것도, 볼 것도 줄어요.',
    pro: '크롬 개발자 도구에서 명령 메뉴를 열고(⌘ + Shift + P, 윈도우는 Ctrl + Shift + P) Coverage 를 찾아 켜요. 기록하면서 페이지를 끝까지 써 보면 파일마다 안 쓰인 양이 나와요. 빨간 줄이 모두 지울 줄은 아니에요. 아직 안 연 메뉴, 오류 글, 좁은 화면, 다른 쪽에서 쓰는 규칙도 빨갛게 나와요. 그래서 모든 모습을 한 번씩 열어 보고, 그래도 남은 이름을 코드 전체에서 찾아본 뒤에 지워요.',
    tips: ['is-open 처럼 JS 가 나중에 붙이는 class 는 HTML 만 훑는 도구가 못 봐요. 지우지 않을 이름으로 적어 줘요.', '한꺼번에 지우지 말고 조금씩 지우고 올려요. 무엇이 깨져도 어느 줄 때문인지 바로 알아요.', '부품 하나에 CSS 파일 하나를 두면 덜 쌓여요. 부품을 지울 때 꾸밈도 같이 지워져요.'],
    code: `.used { border-left: 8px solid #4f7a5a; }
.unused {
  border-left: 8px solid #d33;
  opacity: 0.7;
  text-decoration: line-through;
}

.sheet {
  width: 280px;
  margin: 0 0 14px;
  padding: 0;
  list-style: none;
}
.sheet li {
  margin-bottom: 4px;
  padding: 2px 12px;
  background: #f1f2f6;
  font-family: monospace;
}
.bar {
  width: 280px;
  height: 14px;
  background: linear-gradient(90deg, #4f7a5a 50%, #d33 50%);
}`,
    html: `<ul class="sheet">
  <li class="used">.card { … }</li>
  <li class="unused">.old-banner { … }</li>
  <li class="used">.card h3 { … }</li>
  <li class="unused">.popup-2023 { … }</li>
</ul>
<div class="bar"></div>
<p>반은 받기만 하고 안 써요.</p>`,
    see: ['idea-devtools', 'idea-utility-first', 'idea-file-split', 'idea-critical-css', 'idea-naming'],
    kw: '사용하지 않는 css 제거 unused css coverage 커버리지 purgecss css 용량 줄이기 죽은 코드 쓰레기 css 정리 파일 너무 큼',
  },
  {
    id: 'idea-component-variables', name: '부품의 손잡이', ko: '변수로 바꿀 자리 만들기', cat: 'idea', lv: 3, kind: 'idea',
    easy: '단추 같은 부품에서 바뀔 만한 값만 변수로 빼 두는 방법이에요. 쓰는 곳에서는 규칙을 새로 적지 않고 --btn-bg 같은 손잡이만 바꿔요.',
    pro: '부품 안에서는 background: var(--btn-bg, #3451c6) 처럼 쉼표 뒤에 기본값을 적어요. 바깥에서 준 것이 있으면 그 값이, 없으면 기본값이 나와요. .btn 에 --btn-bg: #3451c6 이라고 미리 적어 두면 안 돼요. 가까운 것이 이겨서 조상이 준 값이 안 들어와요. 이름은 부품 이름으로 시작해서 다른 부품과 안 겹치게 하고, 무엇을 바꿀 수 있는지 부품의 맨 위에 주석으로 적어 둬요.',
    tips: ['손잡이가 열 개쯤 되면 CSS 를 새로 적는 것과 같아요. 정말 바뀌는 것 셋에서 다섯만 내놔요.', '같은 기본값을 여러 줄에 적게 되면 --_bg: var(--btn-bg, #3451c6) 로 한 번 받아서 그 이름을 써요.', '변수는 자식에게 내려가요. 카드에 준 손잡이가 안에 든 다른 단추까지 바꾸지 않는지 봐요.'],
    code: `.btn {
  background: var(--btn-bg, #3451c6);
  color: var(--btn-ink, #fff);
  border-radius: var(--btn-round, 8px);
}
.sunny {
  --btn-bg: #ffd65a;
  --btn-ink: #1b1d22;
}
.round { --btn-round: 99px; }

.btn {
  padding: 12px 18px;
  border: 0;
  font: inherit;
  font-weight: 700;
}`,
    html: `<button class="btn">그대로</button>
<button class="btn sunny">색만</button>
<button class="btn round">모서리만</button>
<p>.btn 하나에 손잡이 셋이에요. .round 의 99px 을 0 으로 바꿔 봐요.</p>`,
    see: ['idea-custom-property', 'fn-var-fallback', 'at-property', 'at-container-style', 'idea-color-tokens', 'idea-css-in-js'],
    kw: '컴포넌트 변수 css 변수 부품 옵션 버튼 색만 바꾸기 props 커스터마이즈 재사용 테마 변수 api --btn 변형',
  },
  {
    id: 'idea-shadow-depth', name: '그림자 단계', ko: '그림자로 높이 나타내기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '그림자가 멀리 떨어지고 흐릴수록 바닥에서 높이 떠 보여요. 카드, 메뉴, 창처럼 높이가 다른 것에 쓸 그림자를 서너 단계로 정해 두고 골라 써요.',
    pro: '빛이 위에서 온다고 보고 모든 그림자를 아래로 내려요. 하나라도 위나 옆으로 지면 어색해요. 높아질수록 세로 거리와 흐림을 함께 키우고 색은 조금 옅게 해요. 진짜 그림자처럼 보이려면 바닥에 붙은 짧고 진한 것과 넓게 퍼지는 옅은 것을 쉼표로 이어 두 겹으로 줘요. 어두운 화면에서는 그림자가 바탕에 묻혀요. 그때는 높은 것일수록 바탕색을 조금씩 밝게 해서 높이를 알려요.',
    tips: ['새까만 그림자는 지저분해 보여요. 바탕과 같은 계열의 짙은 색을 옅게 써요. 여기서는 남색이에요.', '올렸을 때 한 단계 높이고, 누를 때 한 단계 낮추면 진짜로 눌리는 느낌이 나요.', '모두 떠 있으면 아무것도 떠 보이지 않아요. 대부분은 테두리로만 나누고 뜬 것은 한둘만 둬요.'],
    code: `:root {
  --tint: rgb(22 32 94 / 0.22);
  --shadow-1: 0 1px 2px var(--tint), 0 1px 3px var(--tint);
  --shadow-2: 0 2px 3px var(--tint), 0 6px 14px var(--tint);
  --shadow-3: 0 3px 4px var(--tint), 0 18px 32px var(--tint);
}

.low { box-shadow: var(--shadow-1); }
.mid { box-shadow: var(--shadow-2); }
.high { box-shadow: var(--shadow-3); }

.desk {
  display: flex;
  gap: 22px;
  padding: 14px 14px 40px;
  background: #f1f3fb;
}
.desk p {
  width: 76px;
  margin: 0;
  padding: 26px 0;
  border-radius: 12px;
  background: #fff;
  text-align: center;
}`,
    html: `<div class="desk">
  <p class="low">카드</p>
  <p class="mid">메뉴</p>
  <p class="high">창</p>
</div>`,
    see: ['box-shadow', 'shadow-layers', 'vs-box-drop-shadow', 'make-hover-lift', 'idea-dark-mode', 'idea-color-tokens'],
    kw: '엘리베이션 elevation 그림자 예쁘게 자연스러운 그림자 떠 있는 카드 그림자 단계 박스 섀도우 값 입체감 material 높이감',
  },
  {
    id: 'idea-nested-radius', name: '겹친 둥근 모서리', ko: '안쪽 모서리는 더 작게', cat: 'idea', lv: 2, kind: 'idea',
    easy: '둥근 상자 안에 둥근 상자를 넣을 때는 안쪽을 덜 둥글게 해야 나란해 보여요. 안쪽 반지름은 바깥 반지름에서 둘 사이의 여백을 뺀 값이에요.',
    pro: '두 모서리의 원이 같은 중심을 써야 사이의 띠가 어디서나 같은 폭이에요. 바깥이 36px 이고 여백이 14px 이면 안쪽은 22px 이에요. 둘에 똑같이 36px 을 주면 모서리에서만 띠가 두꺼워져요. 여백이 반지름보다 커서 뺀 값이 음수가 되면 calc() 가 0 으로 막아 각진 모서리가 돼요. 바깥 상자에 테두리가 있으면 그 굵기도 빼요. border-radius 는 테두리의 바깥 선을 재니까요.',
    tips: ['반지름과 여백을 변수에 담아 calc() 로 빼 둬요. 나중에 여백만 바꿔도 안쪽이 따라와요.', '여백이 바깥 반지름보다 넓으면 맞추지 않아도 돼요. 떨어져 있어서 작은 반지름 하나면 어울려요.', '바깥에 overflow: hidden 을 줘서 자르는 방법은 여백이 없는 사진에만 맞아요. 여백이 있으면 안쪽 모서리는 그대로예요.'],
    code: `.outer {
  --round: 36px;
  --gap: 14px;
  padding: var(--gap);
  border-radius: var(--round);
}
.inner { border-radius: calc(var(--round) - var(--gap)); }
.wrong .inner { border-radius: var(--round); }

.two {
  display: flex;
  gap: 20px;
}
.outer { background: #3451c6; }
.inner {
  width: 104px;
  height: 84px;
  background: #ffd65a;
  line-height: 84px;
  text-align: center;
}`,
    html: `<div class="two">
  <div class="outer wrong">
    <div class="inner">같은 값</div>
  </div>
  <div class="outer">
    <div class="inner">뺀 값</div>
  </div>
</div>
<p>--gap 을 6px 이나 24px 로 바꿔도 오른쪽은 나란해요.</p>`,
    see: ['border-radius', 'fn-calc', 'idea-component-variables', 'why-radius-image', 'vs-radius-px-percent', 'padding'],
    kw: '둥근 모서리 어색함 안쪽 라운드 카드 안 이미지 모서리 border-radius 계산 nested radius 이중 라운드 모서리 두께 다름',
  },
  {
    id: 'idea-hover-touch', name: '손가락과 hover', ko: '올리기가 없는 화면', cat: 'idea', lv: 2, kind: 'idea',
    easy: '손가락은 화면 위에 떠 있을 수 없어서 올리기(hover)가 없어요. 올려야만 보이는 메뉴와 단추는 휴대폰에서 못 찾으니, 처음부터 보이거나 눌러서 열리게 해요.',
    pro: '터치 화면을 누르면 브라우저가 마우스를 흉내 내느라 :hover 를 켜고, 다른 곳을 누를 때까지 안 꺼요. 누른 단추만 색이 바뀐 채 남는 것이 이 때문이에요. 그래서 올렸을 때의 꾸밈은 @media (hover: hover) 안에만 적고, 눌리는 느낌은 :active 로 줘요. 예시도 마우스가 있을 때만 단추를 감춰요. 누르는 자리도 넓혀요. WCAG 2.5.8(AA)은 24 × 24px 이상을 말하고, 손가락에는 44px 쯤이 편해요.',
    tips: ['화면 폭으로 손가락인지 짐작하지 않아요. 태블릿에 마우스를 붙이기도 하니 hover 조건으로 물어요.', '마우스를 올려 감춘 것을 보여 줄 때는 :focus-visible 에서도 보여 줘요. 키보드에도 올리기가 없어요.', '크롬의 기기 모드는 hover 를 꺼 줘요. 거기서 감춰 둔 메뉴와 단추를 하나씩 찾아봐요.'],
    code: `@media (hover: hover) {
  .photo button { opacity: 0; }
  .photo:hover button,
  .photo button:focus-visible { opacity: 1; }
}
/* 손가락 화면을 본떴어요 */
.touch button { opacity: 1; }

.two {
  display: flex;
  gap: 14px;
}
figure { margin: 0; }
.photo {
  position: relative;
  width: 142px;
  height: 89px;
}
.photo button {
  position: absolute;
  top: 6px;
  right: 6px;
  min-height: 40px;
}`,
    html: `<div class="two">
  <figure>
    <div class="photo">
      <img src="mountain.svg" alt="한라산" width="142">
      <button>지우기</button>
    </div>
    <figcaption>마우스: 올리면 나와요</figcaption>
  </figure>
  <figure>
    <div class="photo touch">
      <img src="mountain.svg" alt="한라산" width="142">
      <button>지우기</button>
    </div>
    <figcaption>손가락: 늘 보여요</figcaption>
  </figure>
</div>`,
    see: ['mq-hover', 'mq-any-hover', 'hover', 'active', 'focus-visible', 'touch-manipulation'],
    kw: '모바일 호버 안됨 터치 hover 남아있음 휴대폰에서 메뉴 안열림 마우스 오버 모바일 호버 고정 누른 뒤 색 안돌아옴 터치 영역',
  },
  {
    id: 'idea-form-style', name: '폼 꾸미기', ko: '입력 칸을 사이트답게', cat: 'idea', lv: 2, kind: 'idea',
    easy: '입력 칸과 단추는 브라우저가 따로 꾸며 둬서 사이트와 겉돌아요. 글꼴, 높이, 테두리, 초점 표시 네 가지만 맞춰도 한 벌처럼 보여요.',
    pro: '입력 칸과 단추는 부모의 글꼴을 안 물려받아서 font: inherit 부터 줘요. 그다음 padding 과 테두리 굵기를 똑같이 주면 나란히 놓아도 높이가 맞아요. 글자는 16px 보다 작게 하지 않아요. 아이폰은 그보다 작은 칸을 누르면 화면을 확대해요. 테두리는 바탕과 3 대 1 이상 차이가 나야 칸이 보여요. 초점은 :focus-visible 에 굵은 선으로, 틀린 칸은 :user-invalid 에 색과 글을 함께 써서 알려요.',
    tips: ['placeholder 를 이름표 대신 쓰지 않아요. 적기 시작하면 사라져서 무슨 칸이었는지 몰라요.', '체크 상자와 라디오 단추는 accent-color 한 줄이면 색이 맞아요. 새로 그리면 챙길 것이 훨씬 많아요.', '저절로 채워진 칸은 브라우저가 바탕을 칠해요. :autofill 에서도 글자가 잘 보이는지 봐요.'],
    code: `.nice :is(input, button) {
  padding: 8px 12px;
  border: 2px solid #5b6170;
  border-radius: 8px;
  font: inherit;
}
.nice :focus-visible {
  outline: 3px solid #ffb700;
  outline-offset: 2px;
}
.nice button {
  border-color: #3451c6;
  background: #3451c6;
  color: #fff;
}

.two {
  display: flex;
  gap: 24px;
}
form { width: 140px; }
form > * {
  box-sizing: border-box;
  display: block;
  width: 100%;
  margin-bottom: 8px;
}`,
    html: `<div class="two">
  <form>
    <label for="plain">그대로</label>
    <input id="plain" value="제주">
    <button type="button">날씨 보기</button>
  </form>
  <form class="nice">
    <label for="nice">맞춘 뒤</label>
    <input id="nice" value="제주">
    <button type="button">날씨 보기</button>
  </form>
</div>
<p>Tab 을 눌러 초점이 어떻게 보이는지 견줘 보세요.</p>`,
    see: ['make-input', 'accent-color', 'user-invalid', 'focus-visible', 'why-button-font', 'idea-custom-checkbox'],
    kw: '인풋 꾸미기 입력창 디자인 폼 스타일 버튼 폰트 다름 input 높이 안맞음 로그인 폼 예쁘게 아이폰 확대됨 select 꾸미기',
    mdn: 'Learn_web_development/Extensions/Forms/Styling_web_forms',
  },
  {
    id: 'idea-grid-12', name: '12칸 격자', ko: '열두 칸으로 나눠 놓기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '너비를 똑같은 열두 칸으로 나누고, 요소마다 몇 칸을 차지할지 정하는 틀이에요. 12는 2, 3, 4, 6으로 나누어떨어져서 반으로도 셋으로도 쪼개기 쉬워요.',
    pro: '칸은 repeat(12, minmax(0, 1fr)) 로 만들고, 요소는 grid-column: span 6 처럼 걸쳐요. 그냥 1fr 로 적으면 한 칸에만 넣은 긴 낱말이나 큰 사진이 그 칸을 혼자 넓혀서 줄이 어긋나요. 틈이 열한 개라 좁은 화면에서는 틈만으로도 자리가 꽤 차요. 휴대폰에서는 한두 칸짜리로 두고 넓을 때만 열두 칸을 써요. 크기가 같은 카드만 늘어놓는다면 이 틀은 필요 없어요. auto-fill 에 칸 수를 맡기는 쪽이 간단해요.',
    tips: ['나머지를 다 채우려면 끝 번호를 적어요. grid-column: 5 / -1 은 다섯째 선부터 맨 끝까지예요.', '걸친 상자 안의 것도 같은 열에 맞추려면 그 상자에 grid-template-columns: subgrid 를 줘요.', '시안을 옮길 때는 칸 수보다 틈의 너비를 먼저 맞춰요. 틈이 다르면 모든 칸이 조금씩 어긋나요.'],
    code: `.grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 6px;
}
.s8 { grid-column: span 8; }
.s6 { grid-column: span 6; }
.s4 { grid-column: span 4; }

.grid {
  min-width: 310px;
  line-height: 32px;
  text-align: center;
}
.grid > * { border-radius: 6px; }
i {
  height: 14px;
  background: #dfe2ea;
}
.s8 { background: #ffd65a; }
.s6 { background: #dbe1ff; }
.s4 { background: #bfe0c8; }`,
    html: `<div class="grid">
  <i></i><i></i><i></i><i></i><i></i><i></i>
  <i></i><i></i><i></i><i></i><i></i><i></i>
  <b class="s8">8</b>
  <b class="s4">4</b>
  <b class="s4">4</b>
  <b class="s4">4</b>
  <b class="s4">4</b>
  <b class="s6">6</b>
  <b class="s6">6</b>
</div>`,
    see: ['grid-template-columns', 'grid-span', 'fn-minmax', 'subgrid', 'idea-card-grid', 'why-grid-overflow'],
    kw: '그리드 시스템 12컬럼 12 column 부트스트랩 col-6 단 나누기 레이아웃 칸 나누기 반반 삼등분 bootstrap grid 컬럼',
    mdn: 'Web/CSS/Guides/Grid_layout/Common_grid_layouts',
  },
  {
    id: 'idea-safe-area', name: '안전 영역', ko: '노치와 홈 줄 피하기', cat: 'idea', lv: 3, kind: 'idea',
    easy: '요즘 휴대폰은 위에 카메라 자리가, 아래에 쓸어 올리는 줄이 있어요. 화면 끝까지 쓰는 페이지는 env( ) 로 그 크기를 받아 글과 단추를 안쪽으로 들여요.',
    pro: '보통은 브라우저가 알아서 안전한 곳에만 그려요. viewport 메타에 viewport-fit=cover 를 적어 끝까지 쓰겠다고 한 뒤부터 내가 챙겨요. 바탕색은 끝까지 깔고, padding-top: max(12px, env(safe-area-inset-top)) 처럼 안쪽 여백만 늘려요. 그러면 노치가 없는 기기에도 12px 이 남아요. 가로로 눕히면 노치가 옆으로 가니 left 와 right 도 봐요. 화면 아래에 붙박아 둔 단추 줄에서 가장 잘 빠뜨려요.',
    tips: ['컴퓨터에서는 값이 0 이라 빠뜨려도 모르고 지나가요. 진짜 휴대폰을 세워서도, 눕혀서도 봐요.', '붙박이 단추 줄이 높아진 만큼 본문 끝의 여백도 늘려요. 안 그러면 마지막 줄이 그 밑에 가려요.', '홈 화면에 더해 앱처럼 연 페이지는 주소창이 없어서 더 잘 가려져요. 그 모습도 열어 봐요.'],
    code: `.safe {
  /* 본떴어요. 진짜로는 env(safe-area-inset-top) 을 적어요 */
  padding-top: max(8px, var(--notch));
  padding-bottom: max(8px, var(--home));
}

.phone {
  --notch: 34px;
  --home: 26px;
  display: grid;
  align-content: space-between;
  box-sizing: border-box;
  width: 120px;
  height: 180px;
  border: 4px solid #1b1d22;
  border-radius: 26px;
  background: #dbe1ff;
  text-align: center;
}
.phone b { background: #ffd65a; }
.two {
  display: flex;
  gap: 32px;
}`,
    html: `<style>
  .phone { position: relative; }
  .phone::before, .phone::after {
    content: ""; position: absolute; left: 50%; translate: -50%;
    border-radius: 9px; background: #1b1d22;
  }
  .phone::before { top: 6px; width: 50px; height: 18px; }
  .phone::after { bottom: 7px; width: 64px; height: 5px; }
</style>
<div class="two">
  <div class="phone">
    <span>제주 날씨</span>
    <b>저장</b>
  </div>
  <div class="phone safe">
    <span>제주 날씨</span>
    <b>저장</b>
  </div>
</div>`,
    see: ['fn-env', 'fn-env-safe-area', 'fn-min', 'unit-dvh', 'position-fixed', 'html:meta-viewport'],
    kw: '노치 가림 아이폰 하단 바 버튼 가려짐 세이프 에어리어 safe area 홈 인디케이터 viewport-fit cover 다이내믹 아일랜드',
    mdn: 'Web/CSS/env',
  },
  {
    id: 'idea-anchor-tooltip', name: '앵커 말풍선', ko: '단추 옆에 붙는 말풍선', cat: 'idea', lv: 3, kind: 'idea',
    easy: '단추에 이름을 붙이고 말풍선이 그 이름을 찾아가 옆에 붙게 하는 방법이에요. 위에 자리가 없으면 아래로 뒤집히는 일까지 JS 없이 CSS 가 해요.',
    pro: '단추에 anchor-name, 말풍선에 position-anchor 와 position-area: top 을 줘요. position-try-fallbacks: flip-block 은 넘칠 때 반대쪽으로 뒤집어요. 여닫으려면 말풍선에 popover 를, 단추에 popovertarget 을 달아요. 맨 위 층에 그려져서 조상의 overflow 에 잘리지 않아요. 브라우저가 popover 에 inset: 0 과 margin: auto 를 입혀 두니 둘 다 새로 적어요. 크롬 129, 사파리 26, 파이어폭스 147(2026년 1월)부터라, 모르는 곳에서는 화면 가운데에 떠도 읽히게 해요.',
    tips: ['이름은 -- 로 시작해요. 목록처럼 되풀이되는 곳은 이름이 겹쳐서 엉뚱한 단추에 붙어요. anchor-scope 로 가둬요.', '말풍선을 단추의 왼쪽이나 오른쪽에 둘 때 너비를 정해 두지 않으면 가장자리에서 좁고 길어져요. max-width 와 width: max-content 를 같이 줘요.', 'popover 를 안 쓰고 단추에도 position: absolute 를 줬다면, 단추를 말풍선보다 HTML 에서 앞에 둬요. 뒤에 있으면 말풍선이 단추를 못 찾아요.'],
    code: `.tip {
  position: absolute;
  position-area: top;
  position-try-fallbacks: flip-block;
  margin: 8px;
}
.seoul { anchor-name: --seoul; }
.jeju { anchor-name: --jeju; }
.tip.a { position-anchor: --seoul; }
.tip.b { position-anchor: --jeju; }

.map {
  position: relative;
  display: flex;
  justify-content: space-between;
  width: 290px;
  height: 130px;
  background: #dbe1ff;
}
.seoul { align-self: end; }
.jeju { align-self: start; }
.tip {
  padding: 6px 12px;
  background: #16205e;
  color: #fff;
}`,
    html: `<style>
  .map button { height: 40px; margin: 8px 24px; padding: 0 20px; }
  .tip { border-radius: 8px; }
</style>
<div class="map">
  <button class="seoul">서울</button>
  <button class="jeju">제주</button>
  <span class="tip a">위에 떠요</span>
  <span class="tip b">자리가 없어 아래로</span>
</div>`,
    see: ['anchor-name', 'position-try-fallbacks', 'fn-anchor', 'idea-tooltip', 'make-tooltip', 'html:attr-popover'],
    kw: '앵커 포지셔닝 anchor positioning 툴팁 위치 자동 말풍선 화면 밖으로 나감 드롭다운 위치 popover 옆에 띄우기 popper',
    mdn: 'Web/CSS/Guides/Anchor_positioning/Using',
    since: 2026,
  },
  {
    id: 'idea-view-transition', name: '화면 전환', ko: '이어지듯 바뀌는 화면', cat: 'idea', lv: 3, kind: 'idea',
    easy: '목록의 작은 사진을 누르면 그 사진이 커지면서 다음 화면이 되는 것처럼, 바뀌기 전과 뒤를 이어 보여 주는 방법이에요. 같은 이름을 가진 것끼리 이어져요.',
    pro: '한 쪽 안에서는 화면을 바꾸는 함수를 document.startViewTransition() 에 넘겨요. 쪽을 옮길 때는 두 쪽의 CSS 에 @view-transition { navigation: auto; } 를 적으면 링크만 눌러도 돼요. 주소의 앞부분이 같은 사이트끼리만이에요. 이름은 한 화면에서 하나뿐이어야 해서, 목록이라면 누른 것에만 붙여요. 이름을 안 붙인 나머지는 통째로 서서히 바뀌어요. 쪽 사이의 전환은 파이어폭스가 162(2026년 12월)부터 해서, 이제 크롬과 사파리까지 다 돼요.',
    tips: ['옛 브라우저에는 startViewTransition 이 없어요. 예시처럼 있는지 먼저 보고, 없으면 바로 바꿔요.', '전환하는 동안은 찍어 둔 그림이라 눌리지 않아요. 기본인 0.25초에서 크게 늘리지 않아요.', '움직임 줄이기를 켠 사람에게는 ::view-transition-group(*) 의 animation 을 none 으로 해요.'],
    code: `.photo { view-transition-name: photo; }
::view-transition-group(photo) { animation-duration: 0.5s; }

.page {
  display: grid;
  grid-template-columns: 84px 196px;
  align-items: end;
  gap: 20px;
}
.photo {
  grid-area: 1 / 1;
  padding: 0;
  border: 0;
}
.photo.big { grid-area: 1 / 2; }
.photo img {
  display: block;
  width: 100%;
}
.goal {
  grid-area: 1 / 2;
  height: 122px;
  border: 3px dashed #3451c6;
  text-align: center;
}`,
    html: `<div class="page">
  <button class="photo" aria-label="한라산 사진 키우기">
    <img src="mountain.svg" alt="">
  </button>
  <div class="goal">
    <p>사진을 누르면<br>여기까지 커져요</p>
  </div>
</div>
<script>
  const photo = document.querySelector('.photo');
  photo.addEventListener('click', () => {
    const swap = () => photo.classList.toggle('big');
    if (document.startViewTransition) document.startViewTransition(swap);
    else swap();
  });
</script>`,
    see: ['view-transition-name', 'at-view-transition', 'js:view-transition', 'view-transition-pseudo', 'transition', 'idea-motion-safe'],
    kw: '뷰 트랜지션 view transition 페이지 전환 효과 사진 확대되며 이동 화면 넘어갈 때 애니메이션 앱처럼 전환 부드럽게 페이지 이동 morph',
    mdn: 'Web/API/View_Transition_API',
    since: 2025,
  },
  {
    id: 'idea-parallax', name: '패럴랙스', ko: '깊이 느낌 내기', cat: 'idea', lv: 3, kind: 'idea',
    easy: '화면을 굴릴 때 먼 것은 천천히, 가까운 것은 빨리 지나가게 해서 깊이가 느껴지게 하는 방법이에요. 기차 창밖의 먼 산이 천천히 지나가는 것과 같아요.',
    pro: '층을 나누고, 굴린 만큼 층마다 다른 거리를 옮겨요. animation-timeline: scroll( ) 을 쓰면 JS 없이 돼요. 먼 층은 굴리는 쪽으로 함께 많이 내려서 거의 제자리에 있는 것처럼 보이게 하고, 가까운 층은 그대로 둬요. 크롬 115, 사파리 26, 파이어폭스 159 부터라 @supports 로 감싸요. 모르는 곳에서는 멈춘 그림이 돼요. 어지러움을 일으키기 쉬운 움직임이라 꼭 no-preference 안에만 넣어요.',
    tips: ['글이 든 층은 움직이지 않아요. 읽던 줄이 따로 움직이면 눈이 놓쳐요.', '층을 옮기면 가장자리가 비어요. 움직이는 그림은 칸보다 크게 두고 넘친 것을 잘라요.', '많이 움직인다고 더 깊어 보이지 않아요. 층끼리 몇십 px 만 달라도 느껴져요.'],
    code: `@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .view i {
      animation: sink linear both;
      animation-timeline: scroll(nearest);
    }
  }
}
@keyframes sink {
  to { translate: 0 var(--move); }
}
.sun { --move: 110px; }
.far { --move: 60px; }
.near { --move: 0px; }

.view {
  position: relative;
  width: 300px;
  height: 170px;
  overflow: hidden auto;
  background: #bfd7ff;
}
.view i { position: absolute; }`,
    html: `<style>
  .long { height: 330px; }
  .sun { top: 16px; left: 208px; width: 46px; height: 46px; }
  .sun { border-radius: 50%; background: #ffd65a; }
  .far { inset: 44px 0 auto; height: 226px; background: #8fb09a; }
  .far { clip-path: polygon(0 40%, 30% 4%, 58% 40%, 82% 14%,
    100% 36%, 100% 100%, 0 100%); }
  .near { inset: 104px 0 auto; height: 226px; background: #375a41; }
  .near { clip-path: polygon(0 4%, 22% 22%, 60% 6%, 100% 26%,
    100% 100%, 0 100%); }
</style>
<div class="view" tabindex="0" role="group" aria-label="산 풍경">
  <div class="long">
    <i class="sun"></i>
    <i class="far"></i>
    <i class="near"></i>
  </div>
</div>
<p>그림을 아래로 굴려 보세요. 해가 가장 늦게 따라 올라가요.</p>`,
    see: ['make-parallax', 'animation-timeline', 'idea-scroll-driven', 'idea-motion-safe', 'perspective', 'bg-fixed'],
    kw: '패럴렉스 parallax 시차 스크롤 배경 천천히 움직임 스크롤 효과 원근감 입체 스크롤 배경 고정 층층이 움직임',
    mdn: 'Web/CSS/Guides/Scroll-driven_animations',
    since: 2026,
  },
  {
    id: 'idea-photo-ratio', name: '사진 비율 맞추기', ko: '제각각인 사진을 한 꼴로', cat: 'idea', lv: 2, kind: 'idea',
    easy: '가로로 긴 사진과 세로로 긴 사진이 섞이면 칸이 들쭉날쭉해져요. 칸의 비율을 하나로 정하고 넘치는 곳을 잘라서 같은 크기로 늘어놓아요.',
    pro: 'aspect-ratio: 4 / 3 이 너비에 맞춰 높이를 정하고, object-fit: cover 가 비율을 지키며 칸을 채워요. 비율만 정하고 object-fit 을 빼면 사진이 눌려요. img 에 height 속성을 적어 뒀다면 CSS 에 height: auto 를 줘야 비율이 들어요. 잘릴 때는 가운데가 남아요. 얼굴이 위쪽에 있는 사진은 object-position: 50% 20% 로 남길 자리를 올려요. 지도나 표처럼 잘리면 안 되는 것은 contain 으로 넣고 빈 자리에 바탕색을 깔아요.',
    tips: ['가장 길쭉한 사진과 가장 넓은 사진을 먼저 넣어 보고 비율을 정해요. 둘 다 알아볼 수 있으면 나머지는 괜찮아요.', '격자 안에서는 사진 너비를 100% 로 두고 칸에 맡겨요. 칸이 좁아져도 비율은 그대로라 줄이 맞아요.', '잘라 보여 줘도 받는 파일은 그대로 커요. 작은 칸에는 srcset 으로 작은 파일을 골라 보내요.'],
    code: `.same img {
  width: 76px;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: 50% 60%;
}

.row {
  display: flex;
  align-items: start;
  gap: 10px;
  margin: 2px 0 10px;
}
.row img { width: 76px; }
.row.same img { border-radius: 8px; }`,
    html: `<b>그대로</b>
<div class="row">
  <img src="mountain.svg" alt="산">
  <img src="night.svg" alt="밤하늘">
  <img src="weather.svg" alt="해와 구름">
</div>
<b>한 비율로</b>
<div class="row same">
  <img src="mountain.svg" alt="산">
  <img src="night.svg" alt="밤하늘">
  <img src="weather.svg" alt="해와 구름">
</div>`,
    see: ['aspect-ratio', 'object-fit', 'object-position', 'vs-cover-contain', 'make-gallery', 'why-image-stretch', 'make-profile-card'],
    kw: '이미지 크기 통일 사진 크기 맞추기 썸네일 정사각형 이미지 찌그러짐 사진 높이 다름 갤러리 정렬 크롭 crop 비율 고정 16:9',
    since: 2021,
  },
  {
    id: 'idea-visually-hidden', name: 'visually-hidden', ko: '낭독기만 읽는 글', cat: 'idea', lv: 3, kind: 'idea',
    easy: '눈에는 안 보이지만 화면 낭독기는 읽는 글을 넣는 방법이에요. 아이콘만 있는 단추에 이름을 주거나, 눈으로만 알 수 있는 것을 말로 풀어 줄 때 써요.',
    pro: '1px 상자로 줄이고 넘친 글을 잘라 내요. display: none 이나 hidden 은 낭독기도 못 읽게 돼서 안 돼요. white-space: nowrap 을 빼면 1px 칸에서 글자마다 줄이 바뀌고, 낱말을 붙여 읽는 낭독기가 있어요. position: absolute 를 주면 자리를 차지하지 않아요. 다만 기준이 될 조상이 없으면 굴리는 상자 밖으로 나가 페이지가 길어지기도 하니, 감싼 요소에 position: relative 를 줘요.',
    tips: ['‘본문으로 건너뛰기’ 링크에는 :not(:focus) 를 붙여 써요. Tab 을 누른 사람 눈에는 보여야 해요.', '눈으로 보는 사람에게도 쓸모 있는 글이면 감추지 말고 그냥 보이게 적어요. 감춘 글은 고칠 때 빠뜨려요.', 'aria-label 로도 이름을 줄 수 있지만, 진짜 글로 넣으면 번역기와 찾기가 알아봐요.'],
    code: `.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.two {
  display: flex;
  gap: 24px;
}
button {
  position: relative;
  width: 64px;
  height: 64px;
  font-size: 34px;
}
.say {
  padding: 14px 18px;
  border-radius: 18px;
  background: #16205e;
  color: #fff;
}`,
    html: `<div class="two">
  <div>
    <p>눈에는</p>
    <button>
      <span aria-hidden="true">×</span>
      <span class="visually-hidden">우산 지우기</span>
    </button>
  </div>
  <div>
    <p>낭독기는</p>
    <div class="say">“우산 지우기, 단추”</div>
  </div>
</div>`,
    see: ['idea-hide', 'clip-path', 'vs-hide', 'html:idea-a11y', 'html:attr-aria', 'idea-custom-checkbox'],
    kw: 'sr-only screen reader only 스크린리더 전용 텍스트 숨김 텍스트 화면에서만 숨기기 blind 클래스 ir 기법 건너뛰기 링크 아이콘 버튼 이름',
  },
  {
    id: 'idea-theme-switch', name: '테마 바꾸기', ko: '색 묶음 갈아입기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '색을 변수에 모아 두고, 표시 하나에 따라 변수 묶음을 통째로 갈아 끼우는 방법이에요. 부품의 규칙은 그대로 두고 화면 전체의 색만 바꿔요.',
    pro: '부품은 --page, --ink 같은 변수만 쓰고, 진짜 색은 테마마다 한곳에 적어요. html 에 data-theme="night" 를 붙이면 그 묶음의 변수가 들어와서 다 같이 바뀌어요. 예시처럼 한 칸에만 붙이면 그 안만 바뀌어요. 단추를 누르면 JS 는 이 속성만 바꾸고, 고른 이름을 localStorage 에 담아요. 다음에 올 때는 head 의 짧은 스크립트가 화면을 그리기 전에 속성을 붙여야 처음 색이 번쩍이지 않아요.',
    tips: ['입력 칸과 스크롤바는 내 변수를 몰라요. 테마마다 color-scheme: dark 나 light 도 같이 적어요.', '‘기기 설정 따르기’ 도 고를 수 있게 해요. 그때는 속성을 떼고 prefers-color-scheme 을 따르면 돼요.', '테마를 더할 때마다 글자와 바탕의 대비를 다시 재요. 낮에 넘던 색이 밤에는 모자랄 수 있어요.'],
    code: `[data-theme="day"] {
  --page: #eef1ff;
  --ink: #16205e;
  --point: #3451c6;
}
[data-theme="sunset"] {
  --page: #ffe3cc;
  --ink: #6b2400;
  --point: #a83a08;
}
[data-theme="night"] {
  --page: #16205e;
  --ink: #fff;
  --point: #ffd65a;
}

.card {
  background: var(--page);
  color: var(--ink);
}
.card b {
  background: var(--point);
  color: var(--page);
}`,
    html: `<style>
  .row { display: flex; gap: 10px; }
  .card { width: 72px; padding: 14px; border-radius: 12px; }
  .card h3 { margin: 0 0 16px; }
  .card b { display: block; padding: 6px; border-radius: 6px; }
  .card b { text-align: center; }
</style>
<div class="row">
  <div class="card" data-theme="day"><h3>낮</h3><b>맑음</b></div>
  <div class="card" data-theme="sunset"><h3>노을</h3><b>맑음</b></div>
  <div class="card" data-theme="night"><h3>밤</h3><b>맑음</b></div>
</div>
<p>HTML 의 data-theme 을 서로 바꿔 적어 보세요.</p>`,
    see: ['idea-dark-mode', 'idea-color-tokens', 'pick-theme-attr', 'color-scheme', 'js:make-theme-toggle', 'js:local-storage'],
    kw: '테마 전환 다크모드 토글 data-theme 색상 테마 여러개 스킨 바꾸기 라이트 다크 변경 버튼 테마 저장 theme switcher',
  },
  {
    id: 'idea-three-d', name: '3D 변형', ko: '납작한 상자를 세우기', cat: 'idea', lv: 3, kind: 'idea',
    easy: 'CSS 의 상자는 종이처럼 납작하지만, 돌리고 앞뒤로 옮겨서 입체처럼 세울 수 있어요. 부모에 perspective 를 줘서 가까운 쪽이 커 보이게 하는 것이 시작이에요.',
    pro: '축은 셋이에요. x 는 오른쪽, y 는 아래쪽, z 는 보는 사람 쪽이에요. rotateX 는 앞뒤로 눕히고 rotateY 는 문처럼 돌려요. 원근이 없으면 돌려도 옆으로 눌린 것처럼만 보여요. perspective 의 값은 눈까지의 거리라 작을수록 과장되고, 600에서 1000px 쯤이 무난해요. 세운 것 안에 또 세운 것이 있으면 바깥 것에 transform-style: preserve-3d 를 줘야 한 공간에 서요. 거기에 overflow: hidden 이나 opacity 를 같이 주면 도로 납작해져요.',
    tips: ['뒤로 돌아간 면에는 글이 거울처럼 비쳐요. backface-visibility: hidden 으로 뒷면을 감춰요.', '여러 장을 함께 세울 때는 원근을 부모에 한 번만 줘요. 저마다 perspective() 를 쓰면 보는 자리가 따로 놀아요.', '문이나 책장처럼 한쪽 변이 붙은 것은 transform-origin 을 그 변으로 옮겨요. 기본은 한가운데예요.'],
    code: `.space { perspective: 260px; }
.turn { transform: rotateY(48deg); }

.two {
  display: flex;
  gap: 12px;
}
figure {
  width: 140px;
  margin: 0;
  text-align: center;
}
.turn {
  display: block;
  width: 140px;
  height: 100px;
  margin: 20px 0;
  object-fit: cover;
}`,
    html: `<div class="two">
  <figure>
    <img class="turn" src="mountain.svg" alt="돌린 산 그림">
    <figcaption>돌리기만</figcaption>
  </figure>
  <figure class="space">
    <img class="turn" src="mountain.svg" alt="원근을 준 산 그림">
    <figcaption>원근까지</figcaption>
  </figure>
</div>
<p>260px 을 120px 이나 900px 로 바꾸면 눈의 거리가 달라져요.</p>`,
    see: ['perspective', 'transform-style', 'fn-rotate', 'perspective-origin', 'make-cube', 'make-flip-card'],
    kw: '3d 효과 입체 css 원근감 카드 뒤집기 큐브 만들기 rotateY 납작하게 보임 rotateX 입체 회전 z축 translateZ',
    mdn: 'Web/CSS/Guides/Transforms/Using',
  },
] satisfies CssEntry[]

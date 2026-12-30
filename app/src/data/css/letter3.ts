// 만들기 · 글자 꾸미기: 링크와 목록, 값과 코드처럼 쓸모가 정해진 글자들
import type { CssEntry } from '../../types'

export default [
  {
    id: 'make-underline-center', name: '가운데서 벌어지는 밑줄', ko: '양쪽으로 자라는 줄', cat: 'letter', lv: 2, kind: 'make',
    easy: '올리면 글자 밑 한가운데에서 줄이 나와 양쪽으로 벌어져요. 낱말이 짧은 위쪽 메뉴에 잘 어울려요.',
    pro: '줄은 ::after 로 끝에서 끝까지 그려 두고, scale: 0 1 로 가로만 접어 둬요. 접히는 기준인 transform-origin 의 초깃값이 한가운데라서 양쪽으로 똑같이 벌어져요. left 로 바꾸면 왼쪽에서 자라요. 배경으로 그린 밑줄과 달리 글자 상자 밖에도 놓을 수 있고, 끝도 둥글릴 수 있어요. 줄은 배경색이 아니라 테두리로 그렸어요. 그래서 고대비 테마에서도 남아요.',
    tips: ['글 속의 링크에는 쓰지 않아요. 링크가 두 줄로 나뉘면 줄은 하나만, 그것도 엉뚱한 자리에 그어져요.', 'scale: 0 이라고만 적으면 높이까지 접혀요. 줄이 벌어지는 것이 아니라 점 하나가 커지는 것처럼 보여요.'],
    html: `<nav class="menu">
  <a href="#">서울</a>
  <a href="#" class="mid">부산</a>
  <a href="#" aria-current="page">제주</a>
</nav>`,
    code: `.menu {
  display: flex;
  width: max-content;
  padding: 10px 14px;
  border-radius: 16px;
  background: #16205e;
}
.menu a {
  position: relative;
  padding: 8px 16px 20px;
  color: #fff;
  font-size: 32px;
  font-weight: 700;
  text-decoration: none;
}
.menu a::after {
  content: '';
  position: absolute;
  right: 16px;
  bottom: 12px;
  left: 16px;
  border: 3px solid #ffd65a;
  border-radius: 3px;
  scale: 0 1;
  transition: scale 0.25s;
}

/* 벌어지는 중의 모습을 견줘 보려고 두었어요 */
.menu .mid::after { scale: 0.45 1; }
.menu a:hover::after,
.menu a:focus-visible::after,
.menu [aria-current]::after { scale: 1; }
.menu a:focus-visible {
  border-radius: 10px;
  outline: 3px solid #ffd65a;
}

@media (prefers-reduced-motion: reduce) {
  .menu a::after { transition: none; }
}`,
    see: ['scale', 'transform-origin', 'before', 'pick-current-link', 'make-underline-grow', 'make-tabs'],
    kw: '밑줄 애니메이션 가운데 밑줄 호버 메뉴 효과 양쪽으로 펴지는 줄 네비게이션 underline from center',
  },
  {
    id: 'make-number-list', name: '동그라미 번호 목록', ko: '두 줄도 나란한 번호', cat: 'letter', lv: 2, kind: 'make', since: 2021,
    easy: '차례가 있는 목록의 번호를 색 동그라미에 담아요. 글이 두 줄이 되어도 번호 밑으로 들어가지 않아서 훑어 읽기 좋아요.',
    pro: '목록의 번호는 브라우저가 list-item 이라는 이름으로 이미 세고 있어요. counter(list-item) 으로 꺼내기만 하면 되고, counter-reset 이나 counter-increment 는 없어도 돼요. 원래 번호인 ::marker 에는 바탕색도 여백도 줄 수 없어요. 그래서 빈 글자로 지우고 ::before 에 다시 그려요. 번호를 왼쪽 padding 위에 position: absolute 로 얹어 두니, 글은 몇 줄이 되든 같은 자리에서 시작해요.',
    tips: ['ol 의 start 는 그대로 따라가요. li 의 value 나 ol 의 reversed 를 쓰면 크롬은 159 판까지도 엉뚱한 번호를 적어요.', 'li 에 display: flex 나 grid 를 주면 번호를 세지 않아요. 그때는 카운터를 따로 만들어요.'],
    html: `<ol class="steps">
  <li>배표를 사요.</li>
  <li>신분증을 꺼내 둬요. 없으면 배를 탈 수 없어요.</li>
  <li>떠나기 10분 전까지 타요.</li>
</ol>`,
    code: `.steps {
  width: 280px;
  margin: 0;
  padding: 0;
  list-style: '';
}
.steps li {
  position: relative;
  min-height: 42px;
  padding: 7px 0 0 58px;
  font-size: 20px;
  line-height: 28px;
}
.steps li + li { margin-top: 14px; }
.steps li::before {
  content: counter(list-item);
  position: absolute;
  top: 0;
  left: 0;
  width: 42px;
  border-radius: 50%;
  background: #b3400a;
  color: #fff;
  font-weight: 800;
  line-height: 42px;
  text-align: center;
}`,
    see: ['fn-counter', 'marker', 'marker-string', 'html:ol', 'html:attr-reversed-start', 'make-number-heading', 'make-check-list'],
    kw: '순서 목록 번호 동그라미 원 번호 숫자 배지 ol 꾸미기 번호 색 단계 목록 numbered list',
  },
  {
    id: 'make-strike-move', name: '그어지는 취소선', ko: '끝낸 일에 긋는 줄', cat: 'letter', lv: 2, kind: 'make',
    easy: '체크하면 펜으로 긋듯 글 위로 줄이 지나가요. 할 일을 하나씩 지우는 준비물 목록에 써요.',
    pro: '줄은 글의 배경이에요. 색 하나뿐인 그라디언트를 글자 가운데 높이에 놓고 너비를 0 에서 100% 로 늘려요. span 이 인라인이라 두 줄로 나뉜 글도 한 줄로 길게 편 것처럼 셈해요. 그래서 첫 줄을 다 그은 뒤에 둘째 줄로 넘어가요. label 에 display: flex 를 주면 span 이 블록이 되어 한가운데에 하나만 그어져요. 체크 상자를 position: absolute 로 뺀 까닭이에요.',
    tips: ['text-decoration: line-through 는 transition 이 들지 않아 한 번에 그어져요. 움직임이 필요 없으면 그쪽이 간단해요.', '끝낸 글도 읽을 수 있어야 해요. opacity 로 흐리기보다 바탕과 4.5:1 이 넘는 회색을 골라요.'],
    html: `<ul class="todo">
  <li>
    <label>
      <input type="checkbox" checked>
      <span>우산과 모자</span>
    </label>
  </li>
  <li>
    <label class="mid">
      <input type="checkbox">
      <span>제주 지도 내려받고 사진 자리 비우기</span>
    </label>
  </li>
  <li>
    <label>
      <input type="checkbox">
      <span>충전기 찾기</span>
    </label>
  </li>
</ul>`,
    code: `.todo {
  width: 270px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.todo label {
  position: relative;
  display: block;
  padding: 6px 0 6px 44px;
  font-size: 24px;
  font-weight: 600;
  line-height: 34px;
  cursor: pointer;
}
.todo input {
  position: absolute;
  top: 9px;
  left: 0;
  width: 28px;
  height: 28px;
  margin: 0;
  accent-color: #1f6d51;
}
.todo span {
  background: linear-gradient(#1f6d51 0 0) 0 55% / 0 4px no-repeat;
  transition: background-size 0.4s, color 0.4s;
}

/* 긋는 중의 모습을 견줘 보려고 두었어요 */
.todo .mid span { background-size: 72% 4px; }
.todo :checked + span {
  background-size: 100% 4px;
  color: #5d6370;
}
.todo input:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}

/* 고대비 테마에서는 배경이 사라져서 취소선을 되살려요 */
@media (forced-colors: active) {
  .todo :checked + span { text-decoration: line-through; }
}
@media (prefers-reduced-motion: reduce) {
  .todo span { transition: none; }
}`,
    see: ['background-size', 'checked', 'sel-next', 'text-decoration-line', 'make-underline-grow', 'js:make-todo'],
    kw: '취소선 애니메이션 할 일 완료 줄 긋기 가운데 줄 체크리스트 지우기 효과 투두 strikethrough animation',
  },
  {
    id: 'make-link-fill', name: '배경이 차오르는 링크', ko: '밑줄이 자라 덮는 글', cat: 'letter', lv: 2, kind: 'make',
    easy: '평소에는 밑줄이다가, 올리면 그 줄이 위로 자라서 글자 뒤를 다 채워요. 글 속의 링크에 써요.',
    pro: '밑줄과 바탕은 같은 배경 하나예요. 높이가 5px 이면 밑줄로, 100% 면 바탕으로 보여요. px 에서 % 로 가는 사이도 브라우저가 셈해서 부드럽게 이어져요. 위로 자라는 까닭은 놓은 자리가 0 100%, 곧 왼쪽 아래라서예요. 차오른 색은 글자 뒤에 깔려요. 글자색을 바꾸지 않아도 되게 연한 색을 골라요. 두 줄로 나뉜 링크는 줄마다 함께 차올라요.',
    tips: ['line-height 를 키워도 채워지는 높이는 그대로예요. 글자 위아래까지 넓게 칠하려면 padding 을 줘요. 줄 사이는 벌어지지 않아요.', '평소의 밑줄까지 없애지 않아요. 색만 다르면 어디가 링크인지 모르는 사람이 있어요.'],
    html: `<p class="story">
  아침에는 <a href="#">바닷길</a>을 걷고,
  점심에는 <a href="#" class="mid">중앙 시장</a>에서
  국수를 먹었어요.
</p>`,
    code: `.story {
  width: 270px;
  margin: 0;
  font-size: 28px;
  font-weight: 700;
  line-height: 1.75;
}
.story a {
  padding: 0 2px;
  background: linear-gradient(#8fe3c8 0 0) 0 100% / 100% 5px no-repeat;
  color: inherit;
  text-decoration: none;
  transition: background-size 0.25s;
}

/* 차오르는 중의 모습을 견줘 보려고 두었어요 */
.story .mid { background-size: 100% 62%; }
.story a:hover,
.story a:focus-visible { background-size: 100% 100%; }
.story a:focus-visible {
  outline: 3px solid #1f6d51;
  outline-offset: 2px;
}

/* 고대비 테마에서는 배경이 사라져서 밑줄을 되살려요 */
@media (forced-colors: active) {
  .story a { text-decoration: underline; }
}
@media (prefers-reduced-motion: reduce) {
  .story a { transition: none; }
}`,
    see: ['background-size', 'hover', 'transition', 'make-underline-grow', 'make-highlighter', 'make-btn-fill'],
    kw: '링크 호버 효과 배경 채우기 형광펜 링크 밑줄 두꺼워지기 하이퍼링크 꾸미기 link hover fill',
  },
  {
    id: 'make-price-text', name: '값 글자', ko: '큰 숫자에 작은 원', cat: 'letter', lv: 2, kind: 'make',
    easy: '금액의 숫자는 크게, 원이나 $ 는 작게 적어요. 숫자가 먼저 눈에 들어와서 얼마인지 바로 알아요.',
    pro: '작은 글자는 0.45em 으로 적어요. 금액의 font-size 하나만 바꾸면 원까지 같은 비율로 커져요. 크기가 달라도 글자는 같은 기준선에 놓이니, 원은 저절로 숫자의 발끝에 맞아요. $ 는 vertical-align 에 길이를 적어 숫자의 머리에 맞춰요. super 로 적으면 60px 숫자에서 3px 쯤 모자라게 올라가요. 큰 글자는 사이가 벌어져 보여서 letter-spacing 을 조금 좁혔어요.',
    tips: ['한글은 숫자 바로 뒤에서도 줄이 바뀌어요. white-space: nowrap 이 없으면 좁은 칸에서 ‘원’ 만 아랫줄로 떨어져요.', '값이 바뀌는 자리에는 tabular-nums 를 더해요. 숫자의 너비가 모두 같아져서 원이 좌우로 흔들리지 않아요.', '세 자리마다 찍는 쉼표를 CSS 가 넣어 주지는 못해요. HTML 에 적거나 JS 의 toLocaleString() 으로 만들어요.'],
    html: `<p class="price">
  <del>210,000원</del>
  189,000<small>원</small>
</p>
<p class="price usd"><small>$</small>129<small>.00</small></p>`,
    code: `.price {
  margin: 0;
  color: #b3400a;
  font-size: 60px;
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.2;
  white-space: nowrap;
}
.price small {
  font-size: 0.45em;
  letter-spacing: 0;
}
.price del {
  display: block;
  color: #5d6370;
  font-size: 20px;
  font-weight: 500;
  letter-spacing: 0;
}

/* 작은 글자를 숫자의 머리 높이까지 올려요 */
.usd { color: #1f6d51; }
.usd small { vertical-align: 0.86em; }`,
    see: ['vertical-align', 'unit-em', 'space-nowrap', 'nums-tabular', 'html:del', 'make-price-tag', 'js:to-locale-string'],
    kw: '가격 글자 금액 표시 원 작게 숫자 크게 할인 가격 달러 표시 단위 작게 price typography',
  },
  {
    id: 'make-code-block', name: '코드 상자', ko: '줄 번호가 붙은 코드', cat: 'letter', lv: 3, kind: 'make',
    easy: '코드를 어두운 상자에 담고 줄마다 번호를 붙여요. 설명하는 줄은 바탕을 밝혀서 어디를 말하는지 짚어 줘요.',
    pro: '줄마다 span 으로 감싸고 code 를 display: grid 로 둬요. 그리드는 빈칸과 줄바꿈뿐인 글자를 그리지 않아서, pre 안인데도 줄 사이에 빈 줄이 끼지 않아요. 번호는 counter 로 매겨요. 코드를 베껴도 번호는 따라오지 않아요. 긴 줄은 상자 안에서 옆으로 굴려요. 번호는 position: sticky 로 왼쪽에 남고, background: inherit 로 그 줄의 바탕을 물려받아 지나가는 글을 가려요.',
    tips: ['HTML 속의 < 와 & 는 &lt; 와 &amp; 로 적어요. 그대로 두면 태그로 읽혀서 코드가 사라져요.', 'tabindex="0" 이 있어야 어느 브라우저에서나 Tab 으로 들어와 화살표 키로 굴릴 수 있어요.', '낱말의 색은 class 가 정해요. 손으로 다는 대신 코드를 칠해 주는 라이브러리에 맡기는 것이 보통이에요.'],
    html: `<figure class="code">
  <figcaption>sky.css</figcaption>
  <pre tabindex="0"><code><span>.sky {</span>
<span>  <b>color</b>: <i>#ffd65a</i>;</span>
<span class="on">  <b>font-size</b>: <i>48px</i>;</span>
<span>  <b>background</b>: <i>linear-gradient(#0b1d51, #3b6fd4)</i>;</span>
<span>}</span></code></pre>
</figure>`,
    code: `.code {
  width: 320px;
  margin: 0;
  border-radius: 14px;
  background: #1b1f2e;
  color: #e6e9f2;
  overflow: hidden;
}
.code figcaption {
  padding: 8px 16px;
  background: #2c3247;
  font-size: 14px;
}
.code pre {
  margin: 0;
  padding: 12px 0;
  overflow: auto;
}
.code code {
  display: grid;
  width: max-content;
  min-width: 100%;
  font: 16px/1.8 ui-monospace, Menlo, Consolas, monospace;
  counter-reset: line;
}
.code span {
  padding-right: 16px;
  background: #1b1f2e;
  counter-increment: line;
}
.code span::before {
  content: counter(line);
  position: sticky;
  left: 0;
  display: inline-block;
  width: 28px;
  margin-right: 8px;
  padding-right: 10px;
  background: inherit;
  color: #9aa5c4;
  text-align: right;
}
.code .on { background: #3a4468; }
.code b { color: #8ecbff; }
.code i {
  color: #ffd65a;
  font-style: normal;
}
.code pre:focus-visible {
  outline: 3px solid #ffd65a;
  outline-offset: -3px;
}`,
    see: ['html:pre', 'html:code', 'position-sticky', 'fn-counter', 'tab-size', 'make-keycap', 'js:make-copy-button'],
    kw: '코드 블록 줄 번호 소스 코드 보여주기 하이라이트 신택스 어두운 코드 창 개발 블로그 code block line numbers',
  },
  {
    id: 'make-fade-more', name: '흐려지며 잘린 글', ko: '누르면 다 펴지는 글', cat: 'letter', lv: 3, kind: 'make', since: 2025,
    easy: '긴 글은 앞부분만 보여 주고 아래를 흐리게 지워요. 단추를 누르면 끝까지 펴지고, 다시 누르면 접혀요.',
    pro: 'details 를 닫으면 브라우저가 안의 글을 content-visibility: hidden 으로 감춰요. 그 글을 감싼 ::details-content 에 visible 과 높이를 주면 닫혀 있어도 앞부분은 보여요. 접힘과 펼쳐짐은 details 가 낭독기에 알려 줘요. 흐려지는 곳은 mask 로 지워요. 흰색을 덮는 방법과 달리 바탕이 사진이어도 뒤가 비쳐요. ::details-content 를 모르는 옛 브라우저에서는 여닫는 글로 보여요.',
    tips: ['overflow 를 clip 으로 바꾸지 않아요. hidden 은 가려진 링크에 초점이 가면 그 자리로 굴려 주지만 clip 은 가만히 있어요.', '짧은 글에 쓰면 잘린 것이 없는데도 끝이 흐려요. 긴 글에만 붙여요.'],
    html: `<details class="more">
  <summary>
    <span class="read">마저 읽기</span>
    <span class="fold">접기</span>
  </summary>
  <p>제주에 내리니 비가 그쳤어요. 우산을 접고 바닷가를 걸었어요.</p>
  <p>바람이 세서 모자를 두 번이나 주우러 뛰었어요.
    그래도 바다 색이 참 고왔어요.</p>
  <p>저녁에는 시장에서 국수를 먹고, 귤을 한 봉지 샀어요.</p>
</details>`,
    code: `.more {
  position: relative;
  width: 280px;
  padding-bottom: 60px;
  font-size: 19px;
}
.more p { margin: 0 0 10px; }

/* 단추는 글보다 앞에 적고 자리만 아래로 보내요 */
.more summary {
  position: absolute;
  bottom: 0;
  width: 100%;
  border-radius: 12px;
  background: #dbe1ff;
  color: #16205e;
  font-weight: 700;
  line-height: 46px;
  list-style: none;
  text-align: center;
  cursor: pointer;
}
.more summary:hover { background: #c3ccf7; }
.more summary:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
.more:not([open]) .fold,
.more[open] .read { display: none; }

/* 닫혀 있어도 다섯 줄 높이만큼은 보여 줘요 */
.more:not([open])::details-content {
  height: 5lh;
  mask: linear-gradient(#000 35%, transparent);
  overflow: hidden;
  content-visibility: visible;
}`,
    see: ['details-content', 'content-visibility', 'mask-image', 'unit-lh', 'line-clamp', 'html:details', 'make-accordion'],
    kw: '더보기 더 보기 접기 펼치기 글 자르기 아래 흐리게 그라데이션 긴 글 줄이기 페이드 read more fade',
  },
  {
    id: 'make-check-list', name: '체크 표시 목록', ko: '있는 것과 없는 것', cat: 'letter', lv: 2, kind: 'make', since: 2023,
    easy: '들어 있는 것에는 초록 체크, 없는 것에는 회색 가위표를 붙여요. 방이나 요금제에 무엇이 딸려 오는지 알려 줄 때 써요.',
    pro: 'content 의 빗금 뒤에는 화면 낭독기가 표시 대신 읽을 글을 적어요. ‘있음, 아침밥’, ‘없음, 주차장’ 처럼 들려요. 이 꼴을 모르는 브라우저는 그 줄을 통째로 버리니, 빗금 없는 줄을 먼저 적어요. 1lh 는 그 글의 한 줄 높이예요. 거기서 표시의 크기를 뺀 반만큼 위를 비우면 표시가 첫 줄의 한가운데에 와요. 글이 두 줄이 되거나 글자가 커져도 어긋나지 않아요.',
    tips: ['색만 다르게 하지 않아요. 초록과 회색을 가리기 어려운 사람도 ✓ 와 × 의 모양은 알아봐요.', '꼭 알아야 하는 것이면 ‘주차장 없음’ 처럼 HTML 에도 적어요. 베끼거나 번역하면 content 에 적은 글은 빠져요.'],
    html: `<ul class="has">
  <li>아침밥</li>
  <li>바다 전망</li>
  <li>우산 빌리기</li>
  <li class="no">주차장</li>
</ul>`,
    code: `.has {
  display: grid;
  grid-template-columns: max-content max-content;
  gap: 14px 26px;
  width: max-content;
  margin: 0;
  padding: 20px 24px;
  border-radius: 18px;
  background: #e6f4ec;
  list-style: '';
}
.has li {
  display: flex;
  gap: 10px;
  font-size: 20px;
  font-weight: 600;
}
.has li::before {
  content: '✓';
  content: '✓' / '있음';
  flex: none;
  width: 28px;
  height: 28px;
  margin-top: calc((1lh - 28px) / 2);
  border-radius: 50%;
  background: #1f7a4d;
  color: #fff;
  display: grid;
  place-content: center;
}
.has .no { color: #555b66; }
.has .no::before {
  content: '×';
  content: '×' / '없음';
  background: #d3d8e0;
  color: #3d434f;
}`,
    see: ['content', 'before', 'unit-lh', 'marker-string', 'make-number-list', 'make-check', 'html:make-packing-list'],
    kw: '체크리스트 꾸미기 체크 아이콘 목록 포함 미포함 장점 목록 요금제 기능 목록 점 바꾸기 check list',
  },
  {
    id: 'make-dot-leader', name: '점선으로 잇는 차림표', ko: '이름과 값 사이의 점', cat: 'letter', lv: 3, kind: 'make',
    easy: '음식 이름과 값 사이를 점선으로 이어요. 줄이 길어도 눈이 점을 따라가서 어느 값인지 헷갈리지 않아요. 차례에도 써요.',
    pro: '점선은 이름 뒤에 붙인 ::after 의 아래 테두리예요. position: absolute 인데 left 와 top 을 적지 않으면, 원래 놓였을 자리인 마지막 글자 바로 뒤에 놓여요. 너비는 넉넉하게 100% 로 두고, 넘친 점은 dt 의 overflow: hidden 이 잘라요. 이름이 두 줄이 되면 둘째 줄 끝에서 점이 시작해요. 값은 align-items: end 로 아랫줄에 맞춰요.',
    tips: ['점을 글자로 찍어 채우지 않아요. 낭독기가 점까지 읽고, 글꼴이나 너비가 바뀌면 값이 어긋나요.', '남은 칸을 flex: 1 로 채워 점선을 긋는 방법은 이름이 두 줄이 되는 순간 점선이 사라져요.'],
    html: `<section class="board">
  <h3>바다 식당</h3>
  <dl>
    <div><dt>전복죽</dt><dd>12,000</dd></div>
    <div><dt>성게 미역국</dt><dd>11,000</dd></div>
    <div><dt>갓 구운 옥돔과 솥에 지은 보리밥</dt><dd>15,000</dd></div>
    <div><dt>귤 주스</dt><dd>5,000</dd></div>
  </dl>
</section>`,
    code: `.board {
  width: 290px;
  padding: 16px 24px 20px;
  border: 8px solid #8a5a2b;
  border-radius: 8px;
  background: #23463a;
  color: #f8f2dc;
  font-size: 20px;
}
.board h3 {
  margin: 0 0 8px;
  text-align: center;
}
.board dl { margin: 0; }
.board dl > div {
  display: flex;
  align-items: end;
  gap: 8px;
}
.board dt {
  position: relative;
  flex: 1;
  overflow: hidden;
}
.board dt::after {
  content: '';
  position: absolute;
  width: 100%;
  height: 1.1em;
  margin-left: 8px;
  border-bottom: 3px dotted #b9c9b4;
}
.board dd {
  margin: 0;
  font-variant-numeric: tabular-nums;
  font-weight: 700;
}`,
    see: ['position-absolute', 'border-dotted', 'overflow-hidden', 'align-end', 'html:dl', 'html:make-menu-board', 'html:make-receipt'],
    kw: '메뉴판 점선 채우기 목차 점선 리더 가격 줄 맞추기 이름과 가격 차례 식당 dot leader',
  },
] satisfies CssEntry[]

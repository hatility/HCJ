// 만들기 · 자리 잡기: 붙어 따라오는 것, 엇갈리는 줄, 폼과 표, 자판과 자리표, 지면과 달력
import type { CssEntry } from '../../types'

export default [
  {
    id: 'make-centered-card', name: '화면 한가운데 카드', ko: '하나만 보이는 화면', cat: 'place', lv: 2, kind: 'make', w: 440,
    easy: '넓은 화면 한가운데에 카드 하나만 놓아요. 예약이 끝났다는 안내나 로그인처럼 한 가지만 하면 되는 화면에 써요.',
    pro: 'body 를 그리드로 만들고 place-items: center 로 가로세로 가운데에 놓아요. 높이는 min-height 로 줘요. 카드가 화면보다 길면 페이지가 따라 길어져서 굴려 볼 수 있어요. 카드의 너비 min(100%, 290px) 는 넓은 화면에서 290px 에 멈추고, 좁은 화면에서는 body 의 padding 16px 만 남기고 꽉 차요. box-sizing: border-box 가 빠지면 그 padding 만큼 페이지가 화면보다 길어져요.',
    tips: ['position: absolute 와 translate 로 가운데에 놓으면, 카드가 화면보다 길 때 위쪽이 잘리고 굴려도 안 보여요.', '휴대폰에서 100vh 는 주소창이 접혔을 때의 높이예요. 카드가 살짝 아래로 처지니 100dvh 로 적어요.'],
    html: `<main class="card">
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="22"/>
    <path d="m14 25 7 7 14-15"/>
  </svg>
  <h1>예약이 끝났어요</h1>
  <p>12월 24일부터 이틀, 제주</p>
  <a href="#">내 예약 보기</a>
</main>`,
    code: `body {
  display: grid;
  place-items: center;
  box-sizing: border-box;
  /* 실제 화면에서는 100dvh 로 적어요 */
  min-height: 280px;
  margin: 0;
  padding: 16px;
  background: #3451c6;
}
.card {
  box-sizing: border-box;
  width: min(100%, 290px);
  padding: 24px;
  border-radius: 20px;
  background: #fff;
  box-shadow: 0 12px 30px rgb(0 0 0 / 0.25);
  text-align: center;
}
.card svg {
  width: 54px;
  fill: #4f7a5a;
}
.card path {
  fill: none;
  stroke: #fff;
  stroke-width: 5;
}
.card h1 {
  margin: 6px 0 2px;
  font-size: 22px;
}
.card p { margin: 0 0 16px; }
.card a {
  display: block;
  padding: 11px;
  border-radius: 12px;
  background: #16205e;
  color: #fff;
  font-weight: 700;
  text-decoration: none;
}
.card a:hover { background: #2a3a99; }
.card a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}`,
    see: ['place-items', 'place-center', 'fn-min', 'unit-dvh', 'make-modal', 'html:make-login'],
    kw: '가운데 정렬 화면 중앙 카드 로그인 화면 완료 화면 세로 가운데 박스 중앙 배치 center card screen',
  },
  {
    id: 'make-two-column-text', name: '두 단으로 흐르는 글', ko: '책처럼 나뉜 글', cat: 'place', lv: 2, kind: 'make', w: 480,
    easy: '긴 글을 좌우 두 단으로 나눠요. 왼쪽 단이 차면 글이 저절로 오른쪽 단의 맨 위로 이어져요. 화면이 좁으면 한 단이 돼요.',
    pro: 'columns: 2 200px 은 단은 둘까지, 한 단은 적어도 200px 이라는 뜻이에요. 자리가 모자라면 브라우저가 한 단으로 합쳐서 @media 를 적지 않아도 돼요. 제목은 column-span: all 로 두 단에 걸쳐 놓아요. 높이를 정하지 않으면 두 단의 길이가 비슷하게 맞춰져요. 옮긴 말에는 break-inside: avoid 를 줘서 두 단에 반씩 갈라지지 않게 해요.',
    tips: ['한 화면보다 긴 글에는 쓰지 않아요. 왼쪽 단을 다 읽고 나서 다시 위로 한참 굴려 올라가야 해요.', '한 단이 스무 자보다 좁으면 줄이 자꾸 끊겨 읽기 힘들어요. 단의 수보다 단의 너비를 먼저 정해요.'],
    html: `<article>
  <h2>강릉에서 보낸 이틀</h2>
  <p>기차에서 내리자 바람에 소금 냄새가 섞여 있었어요.
    역 앞 골목을 지나 바다까지 천천히 걸었어요.</p>
  <p>모래밭에는 갈매기가 우리보다 먼저 와 있었어요.
    해가 지자 등대에 불이 켜졌어요.</p>
  <blockquote>파도 소리에 맞춰 걸으니 발걸음도 느려졌어요.</blockquote>
  <p>다음 날은 비가 왔어요. 창가에 앉아 젖은 바다를
    오래 바라봤어요. 비 오는 날의 바다는 조용했어요.</p>
</article>`,
    code: `article {
  columns: 2 200px;
  column-gap: 32px;
  column-rule: 1px solid #7b8494;
  max-width: 600px;
  line-height: 1.7;
  word-break: keep-all;
}
h2 {
  column-span: all;
  margin: 0 0 14px;
  padding-bottom: 8px;
  border-bottom: 3px solid #1b1d22;
  font-size: 26px;
  line-height: 1.3;
}
p {
  margin: 0;
  text-indent: 1em;
}
blockquote {
  break-inside: avoid;
  margin: 12px 0;
  padding: 10px 16px;
  border-radius: 12px;
  background: #dbe1ff;
  color: #16205e;
  font-weight: 700;
}`,
    see: ['columns', 'column-span', 'column-rule', 'break-inside', 'make-newspaper', 'make-masonry'],
    kw: '다단 2단 글 단 나누기 두 줄로 나누기 책 레이아웃 칼럼 글이 옆으로 이어지기 multi column text',
  },
  {
    id: 'make-sticky-aside', name: '따라오는 옆 칸', ko: '읽는 내내 보이는 단추', cat: 'place', lv: 3, kind: 'make', w: 480,
    easy: '긴 글을 굴려 내려도 옆 칸의 값과 단추가 눈앞에 머물러요. 읽다가 바로 고를 수 있어야 하는 숙소나 상품 화면에 써요. 휴대폰에서는 화면 맨 아래에 붙어요.',
    pro: 'top: 14px 과 함께 준 position: sticky 가 화면 위쪽에 닿는 순간부터 옆 칸을 붙잡아요. 글이 끝나면 옆 칸도 함께 올라가요. align-self: start 가 꼭 있어야 해요. 그리드 칸은 원래 옆의 글만큼 길어져서, 그대로 두면 움직일 자리가 없어요. 좁은 화면에서는 그리드를 풀고 bottom: 0 으로 아래에 붙여요. 그리드인 채로 한 열이 되면 제 줄 안에 갇혀 붙지 못해요.',
    tips: ['옆 칸이 화면보다 길면 아랫부분은 글이 끝날 때에야 보여요. 꼭 눌러야 할 단추는 위쪽에 둬요.', '아래에 붙는 띠는 글의 마지막 줄을 가리지 않아요. fixed 와 달리 제자리를 차지하고 있어서 여백을 따로 안 줘도 돼요.'],
    html: `<div class="view">
  <div class="page">
    <article>
      <h3>첫째 날, 협재</h3>
      <p>공항에서 버스를 타고 바다로 가요. 물이 얕아서 발만 담가도 좋아요.</p>
      <h3>둘째 날, 오름</h3>
      <p>아침 일찍 올라요. 바람이 세니 모자보다 끈 달린 겉옷이 나아요.</p>
      <h3>셋째 날, 시장</h3>
      <p>비가 와도 괜찮아요. 지붕 아래에서 귤과 엽서를 골라요.</p>
      <p>저녁 비행기로 돌아와요. 두 시간 전에는 공항에 가요.</p>
    </article>
    <aside>
      <h2>제주 사흘</h2>
      <p><b>240000원</b> 두 사람</p>
      <a href="#">예약하기</a>
    </aside>
  </div>
</div>`,
    code: `/* .view 는 굴린 모습부터 보여 주려고 둔 상자예요. 쓸 때는 빼요 */
.view {
  display: flex;
  flex-direction: column-reverse;
  overflow-y: auto;
  height: 285px;
}
.page {
  display: grid;
  grid-template-columns: 1fr 165px;
  gap: 24px;
}
aside {
  position: sticky;
  top: 14px;
  align-self: start;
  padding: 16px;
  border: 2px solid #3451c6;
  border-radius: 16px;
  background: #edf0fa;
}
aside :is(h2, p) { margin: 0 0 8px; }
aside h2 { font-size: 18px; }
aside b {
  display: block;
  font-size: 21px;
}
aside a {
  display: block;
  padding: 10px;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font-weight: 700;
  text-align: center;
  text-decoration: none;
}
aside a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
/* 좁으면 아래에 붙는 띠로 */
@media (max-width: 480px) {
  .page { display: block; }
  aside {
    top: auto;
    bottom: 0;
    display: flex;
    align-items: center;
    gap: 14px;
  }
  aside h2 { display: none; }
  aside p { margin: 0; }
  aside a { flex: 1; }
}`,
    see: ['position-sticky', 'align-self', 'why-sticky-dead', 'why-sticky-overflow', 'make-sidebar', 'vs-fixed-sticky'],
    kw: '스티키 사이드바 따라다니는 메뉴 스크롤 따라오기 예약 상자 고정 옆 칸 고정 안됨 sticky sidebar aside',
  },
  {
    id: 'make-sticky-headings', name: '붙었다 밀려나는 소제목', ko: '첫소리로 나눈 목록', cat: 'place', lv: 3, kind: 'make', w: 360,
    easy: '여행지를 첫소리로 나눈 긴 목록이에요. 지금 보는 묶음의 소제목이 위에 붙어 있다가, 다음 소제목이 오면 밀려나요.',
    pro: '소제목마다 position: sticky 와 top: 0 만 줬어요. 밀려나는 움직임은 따로 적은 것이 없어요. sticky 는 부모 밖으로 못 나가서, 묶음이 끝나면 그 section 의 바닥에 떠밀려 올라가요. 그래서 소제목과 그 목록을 section 하나로 감싸는 것이 핵심이에요. 모두 한 부모 안에 늘어놓으면 밀려나지 않고, 같은 자리에 차례로 포개져요.',
    tips: ['소제목의 배경을 비우면 뒤로 지나가는 글자가 비쳐서 겹쳐 보여요. 비치지 않는 색을 꼭 칠해요.', '그 줄로 바로 가는 링크를 만들면 도착한 줄이 소제목 뒤에 숨어요. scroll-margin-top 을 소제목 높이만큼 줘요.'],
    html: `<div class="list">
  <div>
    <section>
      <h3>ㄱ</h3>
      <a href="#">강릉</a>
      <a href="#">경주</a>
    </section>
    <section>
      <h3>ㅂ</h3>
      <a href="#">부산</a>
      <a href="#">부여</a>
    </section>
    <section>
      <h3>ㅅ</h3>
      <a href="#">서울</a>
      <a href="#">속초</a>
      <a href="#">수원</a>
    </section>
    <section>
      <h3>ㅈ</h3>
      <a href="#">전주</a>
      <a href="#">제주</a>
      <a href="#">제천</a>
      <a href="#">진주</a>
    </section>
  </div>
</div>`,
    code: `body { margin: 0; }
.list {
  /* 뒤집어 두면 굴린 모습부터 보여요. 쓸 때는 이 두 줄을 빼요 */
  display: flex;
  flex-direction: column-reverse;
  overflow-y: auto;
  max-width: 480px;
  height: 230px;
}
.list h3 {
  position: sticky;
  top: 0;
  margin: 0;
  padding: 4px 20px;
  border-top: 2px solid #ffd65a;
  background: #16205e;
  color: #ffd65a;
  font-size: 17px;
  line-height: 1.5;
}
.list a {
  display: block;
  padding: 8px 20px;
  border-bottom: 1px solid #c3c9d4;
  color: inherit;
  text-decoration: none;
}
.list a:hover { background: #edf0fa; }
.list a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: -3px;
}`,
    see: ['position-sticky', 'scroll-margin', 'idea-sticky-header', 'z-index', 'html:section', 'js:make-choseong'],
    kw: '연락처 목록 초성 목록 제목 고정 스크롤 소제목 고정 섹션 머리 고정 아이폰 연락처 sticky section header list',
  },
  {
    id: 'make-sticky-column', name: '첫 열이 붙어 있는 표', ko: '도시 이름은 제자리', cat: 'place', lv: 3, kind: 'make', w: 420,
    easy: '열이 많은 표를 옆으로 굴려도 첫 열은 왼쪽에 남아 있어요. 지금 보는 수가 어느 도시의 것인지 잊지 않게 해 줘요.',
    pro: '줄마다 맨 앞의 칸에 position: sticky 와 left: 0 을 줘요. 표를 감싼 상자가 overflow-x: auto 로 굴러가니, 그 상자의 왼쪽 끝에 붙어요. 지나가는 수가 뒤로 숨게 배경색을 꼭 칠해요. 테두리는 border-collapse: separate 로 둬요. collapse 로 합치면 선이 칸이 아니라 표의 것이 돼서, 칸만 붙고 선은 흘러가 버려요. 경계에는 box-shadow 로 그림자를 드리웠어요.',
    tips: ['맨 윗줄까지 붙이려면 왼쪽 위 칸이 둘 다에 걸려요. 그 칸에만 z-index 를 하나 더 줘서 맨 위에 올려요.', '굴리는 상자에 tabindex="0" 을 줘요. 사파리에서는 이게 없으면 자판만으로 표를 옆으로 굴릴 수 없어요.'],
    html: `<div class="scroll" role="region" aria-label="시각마다 기온" tabindex="0">
  <table>
    <tr>
      <th>도시</th>
      <th>6시</th><th>9시</th><th>12시</th><th>15시</th>
      <th>18시</th><th>21시</th><th>24시</th>
    </tr>
    <tr>
      <th>서울</th>
      <td>-5</td><td>-3</td><td>1</td><td>3</td><td>0</td><td>-2</td><td>-4</td>
    </tr>
    <tr>
      <th>부산</th>
      <td>2</td><td>4</td><td>8</td><td>9</td><td>7</td><td>5</td><td>3</td>
    </tr>
    <tr>
      <th>제주</th>
      <td>7</td><td>8</td><td>11</td><td>12</td><td>10</td><td>9</td><td>8</td>
    </tr>
    <tr>
      <th>강릉</th>
      <td>-1</td><td>1</td><td>5</td><td>6</td><td>3</td><td>1</td><td>0</td>
    </tr>
  </table>
</div>`,
    code: `.scroll {
  /* 뒤집어 두면 끝까지 굴린 모습부터 보여요. 쓸 때는 두 줄을 빼요 */
  display: flex;
  flex-direction: row-reverse;
  overflow-x: auto;
  border: 1px solid #7b8494;
  border-radius: 14px;
}
.scroll:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
table {
  flex: 1 0 auto;
  border-spacing: 0;
}
th, td {
  min-width: 46px;
  padding: 9px 12px;
  border-bottom: 1px solid #c3c9d4;
  text-align: center;
}
tr:last-child > * { border-bottom: 0; }
tr:first-child th { background: #dbe1ff; }
tr > th:first-child {
  position: sticky;
  left: 0;
  background: #16205e;
  box-shadow: 4px 0 6px rgb(22 32 94 / 0.3);
  color: #fff;
}
/* 좁으면 칸의 여백을 줄여 한 열이라도 더 보여요 */
@media (max-width: 480px) {
  th, td { padding: 9px 6px; }
}`,
    see: ['position-sticky', 'border-collapse', 'overflow-auto', 'make-table', 'make-table-scroll', 'html:table'],
    kw: '첫 열 고정 표 왼쪽 고정 틀 고정 엑셀 틀고정 가로 스크롤 표 행 제목 고정 sticky first column table',
  },
  {
    id: 'make-full-panels', name: '한 화면씩 넘기기', ko: '굴리면 딱 맞게 멈추기', cat: 'place', lv: 3, kind: 'make', w: 360,
    easy: '굴릴 때마다 한 장씩 화면에 딱 맞게 멈춰요. 커다란 사진과 짧은 글로 여행지를 한 곳씩 보여 줄 때 써요.',
    pro: '굴리는 상자에 scroll-snap-type: y mandatory 를, 장마다 scroll-snap-align: start 를 줘요. 장의 높이는 calc(100% - 26px) 예요. 다음 장의 윗부분이 조금 보여서 더 있다는 것을 알 수 있어요. scroll-snap-stop: always 는 세게 굴려도 한 장씩만 넘어가게 해요. 오른쪽 점은 #busan 같은 링크라서 자판으로도, JS 없이도 그 장으로 가요.',
    tips: ['장 안의 글이 화면보다 길면 읽는 도중에 자꾸 끌려가요. 글이 길어질 수 있으면 mandatory 를 proximity 로 바꿔요.', '지금 몇째 장인지 점에 칠하는 일은 JS 의 IntersectionObserver 가 해요.'],
    html: `<div class="frame">
  <div class="panels" tabindex="0" role="region" aria-label="여행지 세 곳">
    <section id="seoul" class="blue"><h2>서울</h2> 고궁에 첫눈이 와요.</section>
    <section id="busan" class="gold"><h2>부산</h2> 다리 위로 해가 져요.</section>
    <section id="jeju" class="green"><h2>제주</h2> 귤밭에 바람이 불어요.</section>
  </div>
  <nav aria-label="여행지 바로 가기">
    <a href="#seoul" aria-label="서울"></a>
    <a href="#busan" aria-label="부산"></a>
    <a href="#jeju" aria-label="제주"></a>
  </nav>
</div>`,
    code: `body { margin: 0; }
.frame { position: relative; }
.panels {
  overflow-y: auto;
  scroll-behavior: smooth;
  scroll-snap-type: y mandatory;
  /* 실제 화면에서는 100dvh 로 적어요 */
  height: 230px;
}
.panels section {
  box-sizing: border-box;
  height: calc(100% - 26px);
  padding: 70px 24px 0;
  scroll-snap-align: start;
  scroll-snap-stop: always;
}
.panels section:last-child { height: 100%; }
.panels h2 {
  margin: 0;
  font-size: 38px;
  line-height: 1.2;
}
.blue {
  background: #16205e;
  color: #fff;
}
.gold { background: #ffd65a; }
.green { background: #b9dcc4; }
nav {
  position: absolute;
  top: 50%;
  right: 4px;
  translate: 0 -50%;
}
nav a {
  display: grid;
  place-content: center;
  width: 40px;
  height: 40px;
}
nav a::before {
  width: 12px;
  height: 12px;
  border: 2px solid #1b1d22;
  border-radius: 50%;
  background: #fff;
  content: '';
}
nav a:hover::before { background: #ff9d3b; }
nav a:focus-visible, .panels:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: -3px;
}
@media (prefers-reduced-motion: reduce) {
  .panels { scroll-behavior: auto; }
}`,
    see: ['scroll-snap-type', 'scroll-snap-stop', 'scroll-snap-align', 'scroll-behavior', 'make-scroll-row', 'js:intersection-observer'],
    kw: '풀페이지 스크롤 한 화면씩 스크롤 섹션 넘기기 세로 스냅 원페이지 풀스크린 fullpage scroll snap sections',
  },
  {
    id: 'make-mosaic', name: '크기가 다른 사진 모자이크', ko: '틈을 메우는 사진첩', cat: 'place', lv: 3, kind: 'make', w: 420,
    easy: '큰 사진과 작은 사진을 섞어 빈틈없이 채워요. 마음에 든 사진 몇 장만 크게 보여 주고 싶을 때 써요.',
    pro: '줄의 높이를 grid-auto-rows 로 82px 에 맞추고, 큰 사진에는 span 2 로 두 칸씩 줘요. 그대로 두면 큰 사진이 못 들어간 자리가 비어요. grid-auto-flow: dense 가 뒤에 있는 작은 사진을 끌어와 그 구멍을 메워요. 열의 수는 auto-fill 이 화면에 맞춰 정해요. 사진은 object-fit: cover 로 칸을 꽉 채우고 넘치는 쪽만 잘려요.',
    tips: ['dense 는 눈에 보이는 차례만 바꿔요. 사진이 링크라면 Tab 으로 가는 차례가 뒤죽박죽이 되니 쓰지 않아요.', '맨 아랫줄까지 꽉 차려면 사진이 차지하는 칸의 수가 열의 수로 나누어떨어져야 해요. 예시는 12칸이라 3열, 4열, 6열에서 꽉 차요.'],
    html: `<div class="photos">
  <img class="big" src="mountain.svg" alt="해 뜨는 산">
  <img class="tall" src="night.svg" alt="달이 뜬 밤 산">
  <img class="warm" src="weather.svg" alt="따뜻한 오후 하늘">
  <img class="warm" src="night.svg" alt="누런 달밤">
  <img class="wide warm" src="mountain.svg" alt="노을 진 산">
  <img src="weather.svg" alt="구름 낀 하늘">
  <img class="dusk" src="mountain.svg" alt="해 질 무렵의 산">
</div>`,
    code: `body { margin: 0; }
.photos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
  grid-auto-rows: 82px;
  grid-auto-flow: dense;
  gap: 6px;
  max-width: 640px;
  padding: 6px;
}
.photos img {
  width: 100%;
  height: 100%;
  border-radius: 8px;
  object-fit: cover;
}
.big {
  grid-row: span 2;
  grid-column: span 2;
}
.tall { grid-row: span 2; }
.wide { grid-column: span 2; }
/* 사진 석 장으로 여러 장처럼 보이게 색만 바꿨어요 */
.photos .dusk { filter: hue-rotate(-28deg) brightness(0.8); }
.photos .warm { filter: sepia(0.7) saturate(1.7); }`,
    see: ['grid-auto-flow', 'grid-span', 'object-fit', 'make-gallery', 'make-masonry', 'make-bento'],
    kw: '사진 갤러리 크기 다르게 빈칸 채우기 이미지 격자 큰 사진 작은 사진 dense mosaic gallery grid span',
  },
  {
    id: 'make-zigzag-rows', name: '좌우가 번갈아 바뀌는 소개', ko: '사진과 글이 엇갈리기', cat: 'place', lv: 2, kind: 'make', w: 440,
    easy: '사진과 글을 나란히 두고 줄마다 좌우를 바꿔요. 여행 이야기나 서비스의 좋은 점을 몇 가지 이어서 소개할 때 써요. 휴대폰에서는 사진, 글 차례로 쌓여요.',
    pro: 'HTML 에는 모든 줄을 사진, 글 차례로 똑같이 적었어요. 화면이 넓을 때만 두 열로 나누고, 짝수 줄의 사진에 order: 1 을 줘서 글 뒤로 보내요. 그래서 좁은 화면에서는 모든 줄이 사진 먼저로 가지런해요. HTML 에서 좌우를 바꿔 적으면 좁은 화면에서 글 둘이 맞붙어서, 어느 사진의 글인지 헷갈려요.',
    tips: ['order 로 옮긴 것은 보이는 자리뿐이에요. 양쪽에 링크가 있으면 Tab 으로 가는 차례가 눈과 어긋나요.', '화면이 아주 넓으면 글줄이 끝없이 길어져요. 전체에 max-width 를 주고 margin: auto 로 가운데에 놓아요.'],
    html: `<div class="story">
  <section>
    <img src="mountain.svg" alt="해 뜨는 산">
    <div>
      <h3>아침에는 산</h3>
      <p>해가 뜨기 전에 올라 구름을 내려다봐요.</p>
    </div>
  </section>
  <section>
    <img src="weather.svg" alt="해와 구름">
    <div>
      <h3>낮에는 바다</h3>
      <p>구름이 걷히면 모래밭을 맨발로 걸어요.</p>
    </div>
  </section>
</div>`,
    code: `.story {
  max-width: 640px;
  margin: 0 auto;
}
.story section {
  overflow: hidden;
  margin-bottom: 14px;
  border-radius: 18px;
  background: #dbe1ff;
}
.story section:nth-child(even) { background: #ffe9ac; }
.story img {
  display: block;
  width: 100%;
  height: 120px;
  object-fit: cover;
}
.story section > div { padding: 14px 22px; }
.story h3 {
  margin: 0 0 4px;
  font-size: 22px;
}
.story p { margin: 0; }
/* 넓으면 두 열, 짝수 줄은 사진이 오른쪽 */
@media (min-width: 440px) {
  .story section {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }
  .story section:nth-child(even) img { order: 1; }
}`,
    see: ['order', 'nth-child', 'make-split', 'make-media-object', 'idea-mobile-first', 'why-order'],
    kw: '지그재그 배치 번갈아 이미지 텍스트 좌우 교차 서비스 소개 특징 소개 사진 글 교대로 zigzag alternating rows',
  },
  {
    id: 'make-form-rows', name: '이름표와 칸을 나란히', ko: '왼쪽 끝이 맞는 폼', cat: 'place', lv: 3, kind: 'make', w: 420, since: 2023,
    easy: '이름표는 왼쪽, 적는 칸은 오른쪽에 한 줄로 놓아요. 이름표의 길이가 저마다 달라도 칸의 왼쪽 끝이 모두 맞아요. 휴대폰에서는 이름표가 칸 위로 올라가요.',
    pro: '폼을 auto 1fr 두 열로 나누고, 줄마다 grid-template-columns: subgrid 로 그 열을 물려받아요. 가장 긴 이름표가 첫 열의 너비를 정하고 나머지 줄이 모두 따라가요. 줄을 div 로 감싸 둬서, 좁아지면 한 덩어리씩 위아래로 쌓여요. 이름표의 높이는 align-items: baseline 으로 맞춰요. 안내 글을 칸과 한 상자로 묶었다면, center 로는 이름표만 아래로 처져요.',
    tips: ['좁아지는 기준을 30em 처럼 em 으로 적어요. 브라우저의 글자를 키운 사람에게는 더 넓은 화면에서도 쌓여서 칸이 안 좁아져요.', '안내 글은 이름표 아래가 아니라 칸 아래에 둬요. 이름표 열이 길어지면 모든 칸이 함께 밀려요.'],
    html: `<form class="rows" action="#">
  <div>
    <label for="who">이름</label>
    <input id="who" autocomplete="name">
  </div>
  <div>
    <label for="mail">이메일 주소</label>
    <input type="email" id="mail" autocomplete="email" aria-describedby="why">
    <small id="why">예약이 되면 여기로 알려요.</small>
  </div>
  <div>
    <label for="day">가는 날</label>
    <input type="date" id="day" value="2026-12-24">
  </div>
  <button>예약하기</button>
</form>`,
    code: `.rows {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 12px 18px;
  max-width: 460px;
}
.rows div {
  display: grid;
  grid-template-columns: subgrid;
  grid-column: 1 / -1;
  align-items: baseline;
}
.rows label { font-weight: 700; }
.rows input {
  box-sizing: border-box;
  width: 100%;
  height: 42px;
  padding: 0 12px;
  border: 2px solid #7b8494;
  border-radius: 10px;
  background: #fff;
  color: inherit;
  font: inherit;
  font-size: 16px;
}
.rows small, .rows button { grid-column: 2; }
.rows small { margin-top: 4px; }
.rows button {
  min-height: 44px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
.rows :focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
/* 좁으면 이름표를 칸 위로 */
@media (max-width: 30em) {
  .rows { grid-template-columns: 1fr; }
  .rows small, .rows button { grid-column: 1; }
  .rows label { margin-bottom: 4px; }
}`,
    see: ['subgrid', 'align-items', 'unit-em', 'html:label', 'html:make-booking-form', 'make-input'],
    kw: '폼 정렬 라벨 인풋 나란히 입력 칸 줄 맞추기 라벨 너비 다름 두 열 폼 form layout label input align',
  },
  {
    id: 'make-table-scroll', name: '옆으로 굴리는 표', ko: '넘친 쪽이 흐려지는 표', cat: 'place', lv: 2, kind: 'make', w: 420,
    easy: '화면보다 넓은 표를 상자에 담아 그 안에서만 옆으로 굴려요. 오른쪽 끝이 흐려져서 볼 것이 더 있다는 것을 알 수 있어요.',
    pro: '표를 감싼 상자에 overflow-x: auto 를 줘요. 칸에는 white-space: nowrap 이 있어야 해요. 여느 상자에서는 이게 없으면 표가 넘치는 대신 글자를 꺾어 화면에 욱여넣어요. 흐린 끝은 표 뒤에 놓인 ::after 예요. position: sticky 와 right: 0 이라 늘 보이는 쪽 끝에 붙어 표를 덮고, 끝까지 굴리면 표 뒤의 제자리로 비켜나요. 배경에 그리는 스크롤 그림자는 칸에 색이 있으면 가려져서 이렇게 위에 덮었어요.',
    tips: ['표에 바로 display: block 을 주고 굴리기도 해요. 그러면 낭독기가 표로 못 알아볼 수 있으니 상자로 감싸요.', '상자에 이름과 tabindex="0" 을 줘요. 자판으로 굴릴 수 있고, 낭독기도 어떤 표인지 먼저 말해 줘요.', '흐린 끝의 색은 바탕색과 같아야 해요. 바탕이 짙으면 흰 띠가 붙은 것처럼 보여요.'],
    html: `<h3 id="fare">서울에서 가는 기차</h3>
<div class="scroll" role="region" aria-labelledby="fare" tabindex="0">
  <table>
    <tr>
      <th>가는 곳</th><th>떠나는 때</th><th>닿는 때</th>
      <th>걸리는 시간</th><th>어른</th><th>어린이</th>
    </tr>
    <tr>
      <th>강릉</th><td>9시 10분</td><td>11시 5분</td>
      <td>1시간 55분</td><td>27000원</td><td>13500원</td>
    </tr>
    <tr>
      <th>부산</th><td>10시</td><td>12시 40분</td>
      <td>2시간 40분</td><td>59000원</td><td>29500원</td>
    </tr>
    <tr>
      <th>전주</th><td>8시 30분</td><td>10시 20분</td>
      <td>1시간 50분</td><td>34000원</td><td>17000원</td>
    </tr>
  </table>
</div>`,
    code: `h3 { margin: 0 0 8px; }
.scroll {
  display: flex;
  overflow-x: auto;
  overscroll-behavior-x: contain;
}
.scroll:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
/* 늘 오른쪽 끝에 붙는 흐린 띠 */
.scroll::after {
  position: sticky;
  right: 0;
  flex: none;
  width: 56px;
  background: linear-gradient(to left, #fff, #fff0);
  content: '';
  pointer-events: none;
}
table {
  flex: 1 0 auto;
  border-collapse: collapse;
}
th, td {
  padding: 11px 16px;
  text-align: left;
  white-space: nowrap;
}
tr:first-child { background: #b9dcc4; }
tr:nth-child(odd):not(:first-child) { background: #eef6f0; }
/* 좁으면 화면 끝까지 넓혀 한 칸이라도 더 보여요 */
@media (max-width: 480px) {
  .scroll { margin: 0 -12px; }
  th, td { padding: 11px 12px; }
}`,
    see: ['overflow-auto', 'why-table-width', 'make-sticky-column', 'make-table-to-cards', 'idea-scroll-shadow', 'html:idea-table-a11y'],
    kw: '표 가로 스크롤 반응형 테이블 표가 화면 밖으로 넘침 모바일 표 잘림 테이블 스크롤 responsive table overflow',
  },
  {
    id: 'make-table-to-cards', name: '좁으면 카드가 되는 표', ko: '줄 하나가 카드 하나', cat: 'place', lv: 3, kind: 'make', w: 360, since: 2023,
    easy: '넓을 때는 표로, 좁을 때는 한 줄을 카드 한 장으로 바꿔 보여 줘요. 휴대폰에서 표를 옆으로 굴리지 않고 읽게 하고 싶을 때 써요.',
    pro: '상자의 너비가 460px 아래로 내려가면 줄은 카드 모양의 그리드가 되고, 칸은 이름과 값을 양 끝에 두는 줄이 돼요. 맨 윗줄이 사라지니 칸마다 무엇인지 알려 줘야 해요. 그 이름을 HTML 의 data-label 에 적어 두고 content: attr(data-label) 로 꺼내요. 화면 대신 상자의 너비를 묻는 @container 라서, 넓은 화면의 좁은 옆 칸에 넣어도 카드로 바뀌어요.',
    tips: ['display 를 바꾸면 낭독기가 표로 못 읽을 수 있어요. 표로도 읽혀야 하면 role="table", role="row", role="cell" 을 함께 적어요.', '수를 위아래로 견주는 표는 카드로 바꾸면 견주기가 어려워요. 그런 표는 옆으로 굴리게 두는 편이 나아요.', '예시의 상자는 오른쪽 아래 끝을 끌어 너비를 바꿔 볼 수 있어요. 쓸 때는 resize 와 overflow 를 빼요.'],
    html: `<div class="box">
  <table>
    <tr class="head">
      <th>가는 곳</th><th>떠나는 때</th><th>걸리는 시간</th><th>값</th>
    </tr>
    <tr>
      <th>강릉</th>
      <td data-label="떠나는 때">9시 10분</td>
      <td data-label="걸리는 시간">1시간 55분</td>
      <td data-label="값">27000원</td>
    </tr>
    <tr>
      <th>부산</th>
      <td data-label="떠나는 때">10시</td>
      <td data-label="걸리는 시간">2시간 40분</td>
      <td data-label="값">59000원</td>
    </tr>
    <tr>
      <th>전주</th>
      <td data-label="떠나는 때">8시 30분</td>
      <td data-label="걸리는 시간">1시간 50분</td>
      <td data-label="값">34000원</td>
    </tr>
  </table>
</div>`,
    code: `.box {
  container-type: inline-size;
  /* 끝을 끌어 좁혀 보려고 뒀어요 */
  overflow: auto;
  max-width: 100%;
  resize: horizontal;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 10px 14px;
  border-bottom: 1px solid #c3c9d4;
  text-align: left;
}
.head { background: #dbe1ff; }
@container (max-width: 460px) {
  .head { display: none; }
  tr {
    display: grid;
    overflow: hidden;
    margin-bottom: 12px;
    border: 1px solid #7b8494;
    border-radius: 14px;
  }
  tr th {
    padding: 7px 16px;
    background: #3451c6;
    color: #fff;
    font-size: 17px;
  }
  td {
    display: flex;
    justify-content: space-between;
    padding: 7px 16px;
  }
  td:last-child { border-bottom: 0; }
  td::before {
    color: #555b66;
    content: attr(data-label);
  }
}`,
    see: ['container-inline-size', 'at-container', 'fn-attr', 'resize', 'make-table-scroll', 'make-container-card'],
    kw: '반응형 표 모바일 테이블 카드 변환 표를 카드로 좁은 화면 표 세로로 바꾸기 responsive table to cards data-label',
  },
  {
    id: 'make-card-bottom', name: '단추가 바닥에 맞는 카드', ko: '글이 짧아도 나란히', cat: 'place', lv: 2, kind: 'make', w: 480,
    easy: '나란한 카드의 글 길이가 저마다 달라도 단추는 모두 바닥에 맞아요. 여행 상품이나 글 목록처럼 카드가 이어지는 화면에 써요.',
    pro: '그리드에 놓인 카드는 한 줄 안에서 높이가 저절로 같아져요. 남은 빈자리는 카드 안쪽에 생겨요. 카드를 세로 플렉스로 만들고 단추에 margin-top: auto 를 주면 단추가 그 빈자리를 모두 위로 밀어내고 바닥에 붙어요. 글과 단추가 바짝 붙는 가장 긴 카드를 위해, 글 아래에 margin-bottom 을 따로 뒀어요. 카드의 너비는 auto-fit 이 정해서, 좁아지면 아래로 쌓여요.',
    tips: ['단추 대신 글에 flex: 1 을 줘도 똑같이 보여요. 글 칸에 배경색이 있으면 그쪽은 색이 바닥까지 늘어나요.', '제목이 한 줄인 카드와 두 줄인 카드가 섞이면 글이 시작하는 높이는 어긋나요. 그것까지 맞추려면 subgrid 를 써요.'],
    html: `<div class="cards">
  <article>
    <h3>강릉</h3>
    <p>기차로 두 시간이면 바다예요.</p>
    <a href="#">일정 보기</a>
  </article>
  <article>
    <h3>전주</h3>
    <p>한옥 골목을 걷고, 비가 오면 지붕 있는 시장에서
      하루를 보내요. 우산은 숙소에서 빌려줘요.</p>
    <a href="#">일정 보기</a>
  </article>
  <article>
    <h3>부산</h3>
    <p>산을 넘는 버스를 타고 바닷가 마을 두 곳을 들러요.</p>
    <a href="#">일정 보기</a>
  </article>
</div>`,
    code: `.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(138px, 1fr));
  gap: 12px;
  max-width: 640px;
  word-break: keep-all;
}
.cards article {
  display: flex;
  flex-direction: column;
  padding: 14px;
  border: 1px solid #7b8494;
  border-radius: 16px;
  background: #fff;
}
.cards h3 {
  margin: 0;
  font-size: 20px;
}
.cards p { margin: 4px 0 16px; }
.cards a {
  /* 위의 빈자리를 모두 차지해 바닥으로 밀려나요 */
  margin-top: auto;
  padding: 9px;
  border-radius: 10px;
  background: #ffd65a;
  color: #1b1d22;
  font-weight: 700;
  text-align: center;
  text-decoration: none;
}
.cards a:hover { background: #ffc21a; }
.cards a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}`,
    see: ['margin-auto', 'flex-direction', 'idea-equal-height', 'subgrid', 'idea-card-grid', 'vs-text-align-margin-auto'],
    kw: '카드 버튼 하단 고정 버튼 아래 정렬 카드 높이 다름 버튼 위치 맞추기 바닥에 붙이기 card button bottom align',
  },
  {
    id: 'make-list-detail', name: '목록과 내용 두 칸', ko: '고르면 옆에 펼치기', cat: 'place', lv: 3, kind: 'make', w: 480, since: 2023,
    easy: '왼쪽 목록에서 하나를 고르면 오른쪽에 내용이 나와요. 휴대폰에서는 목록만 보이다가, 고르면 내용으로 바뀌어요.',
    pro: '목록은 #second 같은 링크이고, 주소가 가리키는 글만 :target 으로 보여 줘요. JS 가 없어도 되고, 뒤로 가기를 누르면 앞에 보던 글로 돌아와요. 아직 아무것도 고르지 않은 때는 :not(:has(article:target)) 으로 알아내서 첫 글을 보여 줘요. 좁은 화면에서는 같은 조건을 뒤집어 써요. 고르기 전에는 글을, 고른 뒤에는 목록을 감춰요.',
    tips: ['지금 고른 줄을 칠하려면 줄마다 규칙이 하나씩 있어야 해요. 글이 많으면 JS 로 aria-current="true" 를 옮겨요.', '좁은 화면에는 목록으로 돌아가는 링크를 꼭 둬요. 처음부터 그 주소로 들어온 사람은 뒤로 가기로 못 돌아가요.'],
    html: `<div class="mail">
  <nav id="list" aria-label="받은 편지">
    <a href="#first"><b>봄</b> 강릉 숙소 정했어?</a>
    <a href="#second"><b>여름</b> 우산은 내가 챙길게</a>
    <a href="#third"><b>가람</b> 기차표 보냈어요</a>
  </nav>
  <article id="first">
    <a class="back" href="#list">목록으로</a>
    <h3>강릉 숙소 정했어?</h3>
    <p>바다가 보이는 방이 두 개 남았대. 오늘 저녁까지 알려 줘.</p>
  </article>
  <article id="second">
    <a class="back" href="#list">목록으로</a>
    <h3>우산은 내가 챙길게</h3>
    <p>토요일 오후에 비가 온대. 세 개면 되겠지?</p>
  </article>
  <article id="third">
    <a class="back" href="#list">목록으로</a>
    <h3>기차표 보냈어요</h3>
    <p>아침 9시 10분 차예요. 역 앞에서 만나요.</p>
  </article>
</div>`,
    code: `.mail {
  display: grid;
  grid-template-columns: 180px 1fr;
  overflow: hidden;
  min-height: 260px;
  border: 1px solid #7b8494;
  border-radius: 16px;
  word-break: keep-all;
}
.mail nav { background: #e3e8f8; }
.mail a { color: #16205e; }
.mail nav a {
  display: block;
  padding: 12px 16px;
  border-bottom: 1px solid #c3c9d4;
  text-decoration: none;
}
.mail nav b { display: block; }
.mail a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: -3px;
}
.mail article {
  display: none;
  padding: 4px 22px;
}
.mail article:target { display: block; }
.back {
  display: none;
  padding: 10px 0;
}
/* 아직 안 골랐으면 첫 글 */
.mail:not(:has(article:target)) #first { display: block; }
.mail:not(:has(article:target)) [href='#first'],
.mail:has(#first:target) [href='#first'],
.mail:has(#second:target) [href='#second'],
.mail:has(#third:target) [href='#third'] {
  background: #fff;
  box-shadow: inset 5px 0 #3451c6;
}
/* 좁으면 목록과 글 가운데 하나만 */
@media (max-width: 480px) {
  .mail { grid-template-columns: 1fr; }
  .mail:has(article:target) nav { display: none; }
  .mail:not(:has(article:target)) #first { display: none; }
  .back { display: inline-block; }
}`,
    see: ['target', 'has', 'make-sidebar', 'make-app-shell', 'html:aria-current', 'js:history'],
    kw: '메일 화면 두 칸 마스터 디테일 목록 상세 왼쪽 목록 오른쪽 내용 받은 편지함 master detail split view',
  },
  {
    id: 'make-chat-layout', name: '채팅 화면', ko: '새 말이 늘 아래에', cat: 'place', lv: 3, kind: 'make', w: 360,
    easy: '위에는 상대 이름, 아래에는 적는 칸을 두고 가운데 대화만 굴러가요. 열자마자 맨 아래의 새 말부터 보여요.',
    pro: '세 줄 그리드에서 가운데 줄만 굴려요. 요령은 대화를 감싼 상자의 flex-direction: column-reverse 예요. 뒤집힌 상자는 바닥이 굴리기의 시작이라, JS 로 내리지 않아도 맨 아래부터 보여요. 새 말이 더해져도 바닥에 붙어 있어요. 말풍선을 바로 넣으면 차례까지 뒤집히니, 상자 하나로 묶어 통째로 넣었어요. 그래서 HTML 과 낭독기의 차례는 그대로예요.',
    tips: ['새 말이 오면 낭독기도 알 수 있게 대화를 묶은 상자에 role="log" 를 적어요.', '휴대폰에서 화면 자판이 올라오면 적는 칸이 가려지기도 해요. 100dvh 도 자판의 높이는 빼 주지 않으니, 실제 휴대폰에서 꼭 눌러 봐요.'],
    html: `<div class="chat">
  <h2>강릉 여행 모임</h2>
  <div class="scroll" role="log" aria-label="주고받은 말" tabindex="0">
    <div>
      <p>내일 몇 시에 만날까요?</p>
      <p class="me">9시 10분 기차니까 8시 50분에 봐요.</p>
      <p>역 앞 시계탑 아래 어때요?</p>
      <p class="me">좋아요. 우산도 챙길게요.</p>
      <p>비가 온대요?</p>
      <p class="me">오후에 조금요.</p>
    </div>
  </div>
  <form action="#">
    <input aria-label="보낼 말" placeholder="보낼 말 적기">
    <button>보내기</button>
  </form>
</div>`,
    code: `body { margin: 0; }
.chat {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  /* 실제 화면에서는 100dvh 로 적어요 */
  height: 230px;
  max-width: 560px;
  background: #cfe3d6;
}
.chat h2 {
  margin: 0;
  padding: 8px 16px;
  background: #24523a;
  color: #fff;
  font-size: 16px;
}
.scroll {
  display: flex;
  flex-direction: column-reverse;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 0 12px 10px;
}
.chat p {
  width: fit-content;
  max-width: 75%;
  margin: 8px 0 0;
  padding: 6px 13px;
  border-radius: 4px 16px 16px;
  background: #fff;
}
.chat .me {
  margin-left: auto;
  border-radius: 16px 4px 16px 16px;
  background: #ffd65a;
}
.chat form {
  display: flex;
  gap: 8px;
  padding: 7px 8px;
  background: #fff;
}
.chat input, .chat button {
  height: 40px;
  padding: 0 14px;
  border: 1px solid #7b8494;
  border-radius: 20px;
  font: inherit;
  font-size: 16px;
}
.chat input {
  flex: 1;
  min-width: 0;
}
.chat button {
  border-color: #24523a;
  background: #24523a;
  color: #fff;
}
.chat :focus-visible { outline: 3px solid #b3400a; }`,
    see: ['make-chat', 'make-app-shell', 'grid-template-rows', 'overscroll-behavior', 'html:role-log', 'overflow-anchor'],
    kw: '채팅방 레이아웃 메신저 화면 맨 아래로 스크롤 대화창 아래부터 보이기 입력창 하단 고정 chat ui messenger layout',
  },
  {
    id: 'make-timeline-row', name: '가로 시간 줄', ko: '칸 너비가 곧 시간', cat: 'place', lv: 3, kind: 'make', since: 2023, w: 440,
    easy: '하루 일정을 왼쪽에서 오른쪽으로 이어요. 오래 머무는 일일수록 칸이 넓어서, 어디에서 시간을 많이 쓰는지 바로 보여요.',
    pro: '열의 너비를 2fr 3fr 5fr 2fr 로 적었어요. 1fr 을 한 시간으로 친 거예요. 8시부터 두 시간, 10시부터 세 시간, 13시부터 다섯 시간, 18시부터 두 시간이라 너비와 시간이 꼭 맞아요. minmax(0, …) 으로 감싸지 않으면 글이 긴 칸이 버텨서 비율이 어긋나요. 좁은 화면에서는 같은 비율을 grid-template-rows 로 옮겨 위에서 아래로 흘러요.',
    tips: ['아주 짧은 일은 칸이 좁아 글이 안 들어가요. 15분짜리가 섞이면 글을 칸 밖에 두거나 목록으로 따로 적어요.', '너비만으로 시간을 알리지 말고 시각을 글로도 적어요. 차례가 있으니 ol 을 쓰고 time 으로 감싸요.'],
    html: `<h3>제주에서 보내는 하루</h3>
<ol class="day">
  <li><time>08:00</time> <b>숙소 나서기</b></li>
  <li><time>10:00</time> <b>오름 걷기</b> 물과 모자</li>
  <li><time>13:00</time> <b>바닷가에서 쉬기</b> 점심도 여기서</li>
  <li><time>18:00</time> <b>저녁 시장</b></li>
</ol>`,
    code: `h3 { margin: 0 0 10px; }
.day {
  display: grid;
  /* 1fr 이 한 시간이에요 */
  grid-template-columns:
    minmax(0, 2fr) minmax(0, 3fr) minmax(0, 5fr) minmax(0, 2fr);
  grid-template-rows: minmax(190px, auto);
  gap: 3px;
  margin: 0;
  padding: 0;
  list-style: none;
  word-break: keep-all;
}
.day li {
  --c: #3451c6;
  padding: 10px 8px 14px 10px;
  border-top: 14px solid var(--c);
  background: color-mix(in srgb, var(--c) 14%, #fff);
  font-size: 14px;
}
.day li:nth-child(2) { --c: #4f7a5a; }
.day li:nth-child(3) { --c: #e0a100; }
.day li:nth-child(4) { --c: #c0213f; }
.day time {
  display: block;
  font-size: 18px;
  font-weight: 800;
}
.day b { display: block; }
/* 좁으면 위에서 아래로. 길이의 비율은 그대로예요 */
@media (max-width: 480px) {
  .day {
    grid-template-rows: 2fr 3fr 5fr 2fr;
    grid-template-columns: 1fr;
    height: 420px;
  }
  .day li {
    padding: 2px 14px;
    border-top: 0;
    border-left: 14px solid var(--c);
  }
}`,
    see: ['unit-fr', 'fn-minmax', 'grid-template-columns', 'make-timeline', 'make-timeline-zigzag', 'html:make-itinerary'],
    kw: '가로 타임라인 하루 일정 시간표 막대 간트 차트 시간 비율 일정 바 horizontal timeline gantt schedule',
  },
  {
    id: 'make-timeline-zigzag', name: '좌우로 갈리는 시간 줄', ko: '가운데 줄과 엇갈린 카드', cat: 'place', lv: 3, kind: 'make', w: 480,
    easy: '가운데 세로줄을 두고 카드를 왼쪽과 오른쪽에 번갈아 달아요. 여행의 큰 사건이나 걸어온 길을 몇 가지만 보여 줄 때 써요. 휴대폰에서는 줄이 왼쪽으로 가고 카드가 한쪽에 서요.',
    pro: '카드의 너비를 calc(50% - 26px) 로 잡고, 짝수 번째만 margin-left: auto 로 오른쪽에 붙여요. 26px 은 가운데 줄까지의 틈이에요. 점은 카드의 가상 요소라, 같은 틈만큼 밖으로 내밀어 줄 위에 얹어요. 카드마다 위로 34px 씩 끌어올려 앞 카드의 옆자리에 끼워 넣었어요. 좁은 화면에서는 줄을 왼쪽 끝으로 옮기고, 카드를 모두 한쪽에 세워요.',
    tips: ['눈이 좌우로 오가야 해서 항목이 많으면 읽기 힘들어요. 대여섯 개를 넘으면 한쪽에 세운 시간 줄이 나아요.', '끌어올린 만큼 카드가 겹칠 수 있어요. 글이 짧은 카드가 이어지면 margin-top 의 마이너스 값을 줄여요.'],
    html: `<ol class="years">
  <li><b>2023년</b> 셋이서 처음 강릉에 갔어요.</li>
  <li><b>2024년</b> 부산에서 비를 쫄딱 맞았어요.</li>
  <li><b>2025년</b> 전주에서 넷이 됐어요.</li>
  <li><b>2026년</b> 제주를 한 바퀴 돌았어요.</li>
</ol>`,
    code: `.years {
  position: relative;
  max-width: 560px;
  margin: 0 auto;
  padding: 0;
  list-style: none;
  word-break: keep-all;
}
/* 가운데 줄 */
.years::before {
  position: absolute;
  inset: 0 calc(50% - 2px);
  background: #7b8494;
  content: '';
}
.years li {
  position: relative;
  box-sizing: border-box;
  width: calc(50% - 26px);
  padding: 10px 16px 12px;
  border-radius: 14px;
  background: #ffe9ac;
}
.years li + li { margin-top: -34px; }
.years li:nth-child(even) {
  margin-left: auto;
  background: #dbe1ff;
}
.years li::before {
  position: absolute;
  top: 18px;
  right: -34px;
  width: 10px;
  height: 10px;
  border: 3px solid #1b1d22;
  border-radius: 50%;
  background: #fff;
  content: '';
}
.years li:nth-child(even)::before {
  right: auto;
  left: -34px;
}
.years b {
  display: block;
  font-size: 19px;
}
/* 좁으면 줄은 왼쪽 끝, 카드는 한쪽에 */
@media (max-width: 480px) {
  .years::before {
    inset: 0 auto 0 6px;
    width: 4px;
  }
  .years li:nth-child(n) {
    width: auto;
    margin: 0 0 12px 34px;
  }
  .years li::before { left: -34px; }
}`,
    see: ['make-timeline', 'make-timeline-row', 'nth-child', 'position-absolute', 'margin-auto', 'make-zigzag-rows'],
    kw: '연혁 타임라인 지그재그 회사 연혁 좌우 번갈아 가운데 선 세로줄 카드 vertical timeline alternating history',
  },
  {
    id: 'make-org-chart', name: '조직도', ko: '위에서 아래로 뻗는 줄', cat: 'place', lv: 3, kind: 'make', w: 480,
    easy: '누가 누구와 이어지는지를 위에서 아래로 뻗는 줄로 그려요. 모임의 맡은 일이나 가족 관계, 메뉴의 짜임을 보여 줄 때 써요.',
    pro: '목록 안의 목록을 그대로 써서 관계는 HTML 에 있고, CSS 는 줄만 그려요. 칸마다 위로 20px 을 비워 두고 가상 요소 둘을 놓아요. ::before 는 형제를 잇는 가로줄, ::after 는 카드로 내려오는 세로줄이에요. 첫째와 막내는 가로줄을 절반만 그려서 줄이 밖으로 삐져나오지 않아요. 화면보다 넓어지면 .tree 안에서 옆으로 굴러요. 가운데로 모으는 일은 margin: auto 가 해요. justify-content: center 로 하면 크롬과 파이어폭스에서는 넘칠 때 왼쪽 끝이 잘려요.',
    tips: ['한 줄에 다섯이 넘으면 화면이 모자라요. 넓은 화면에서도 들여쓴 목록 모양이 읽기 쉬울 때가 많아요.', '줄은 background 대신 border 로 그려요. 인쇄하거나 고대비 테마로 봐도 줄이 남아요.'],
    html: `<ul class="tree">
  <li>
    <span><b>봄</b> 여행 대장</span>
    <ul>
      <li>
        <span><b>여름</b> 길 찾기</span>
        <ul>
          <li><span><b>하늘</b> 지도</span></li>
          <li><span><b>나래</b> 표 끊기</span></li>
        </ul>
      </li>
      <li><span><b>가람</b> 돈 관리</span></li>
      <li><span><b>바다</b> 사진</span></li>
    </ul>
  </li>
</ul>`,
    code: `.tree, .tree ul {
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
}
.tree { overflow-x: auto; }
.tree > li { margin: 0 auto; }
.tree ul {
  position: relative;
  justify-content: center;
  padding-top: 20px;
}
.tree li {
  position: relative;
  text-align: center;
}
.tree ul li { padding: 20px 6px 0; }
.tree span {
  display: inline-block;
  padding: 8px 15px;
  border-radius: 12px;
  background: #dbe1ff;
  white-space: nowrap;
}
.tree b { display: block; }
.tree > li > span {
  background: #16205e;
  color: #fff;
}
/* 위에서 내려오는 줄, 형제를 잇는 줄, 카드로 가는 줄 */
.tree ul::before, .tree ul li::before, .tree ul li::after {
  position: absolute;
  top: 0;
  left: 50%;
  height: 20px;
  border: 0 solid #555b66;
  border-left-width: 2px;
  content: '';
}
.tree ul li::before {
  right: 0;
  left: 0;
  height: 0;
  border-width: 2px 0 0;
}
.tree ul li:first-child::before { left: 50%; }
.tree ul li:last-child::before { right: 50%; }`,
    see: ['before', 'first-child', 'position-absolute', 'html:ul', 'js:make-tree-view', 'make-timeline-zigzag'],
    kw: '조직도 그리기 트리 구조 가계도 계층 선으로 연결 부모 자식 도표 org chart tree diagram hierarchy',
  },
  {
    id: 'make-keypad', name: '전화 숫자판', ko: '세 칸씩 놓인 단추들', cat: 'place', lv: 2, kind: 'make', w: 460,
    easy: '숫자 열 개와 별표, 우물 정을 세 칸씩 네 줄로 놓아요. 전화 걸기나 비밀번호 화면처럼 손가락으로 숫자를 누를 때 써요.',
    pro: '세 열짜리 그리드에 1 부터 차례대로 넣으면 저절로 제자리에 와요. 단추의 가로와 세로는 72px 과 52px 이라 엄지로도 옆 숫자를 안 눌러요. touch-action: manipulation 이 숨은 요령이에요. 같은 숫자를 빠르게 두 번 누르면 브라우저가 화면을 키우려고 하는데, 이 한 줄이 그것을 막아요. 숫자 아래의 영문은 aria-hidden 으로 숨겨서 낭독기가 “2” 라고만 읽어요.',
    tips: ['전화번호를 받는 칸이라면 숫자판을 그리지 말고 input type="tel" 을 써요. 휴대폰이 숫자 자판을 띄워 줘요.', '전화는 맨 윗줄이 1 2 3, 계산기는 7 8 9 예요. 바꿔 놓으면 손에 익은 자리와 달라서 자꾸 틀려요.', '별표와 우물 정은 낭독기마다 다르게 읽어요. aria-label 에 읽을 말을 적어요.'],
    html: `<div class="dial">
  <output aria-label="적은 번호">064 12</output>
  <button type="button">1</button>
  <button type="button">2<small aria-hidden="true">ABC</small></button>
  <button type="button">3<small aria-hidden="true">DEF</small></button>
  <button type="button">4<small aria-hidden="true">GHI</small></button>
  <button type="button">5<small aria-hidden="true">JKL</small></button>
  <button type="button">6<small aria-hidden="true">MNO</small></button>
  <button type="button">7<small aria-hidden="true">PQRS</small></button>
  <button type="button">8<small aria-hidden="true">TUV</small></button>
  <button type="button">9<small aria-hidden="true">WXYZ</small></button>
  <button type="button" aria-label="별표">*</button>
  <button type="button">0</button>
  <button type="button" aria-label="우물 정">#</button>
</div>`,
    code: `body {
  margin: 0;
  background: #16205e;
}
.dial {
  display: grid;
  grid-template-columns: repeat(3, 72px);
  justify-content: center;
  gap: 8px 18px;
  padding: 10px 0 14px;
}
.dial output {
  grid-column: 1 / -1;
  color: #fff;
  font-size: 26px;
  letter-spacing: 2px;
  text-align: center;
}
.dial button {
  display: grid;
  place-content: center;
  height: 52px;
  border: 0;
  border-radius: 26px;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
  font-size: 24px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  touch-action: manipulation;
}
.dial small {
  margin-top: 3px;
  font-size: 12px;
}
.dial button:hover { background: #fff; }
.dial button:active { background: #ffd65a; }
.dial button:focus-visible {
  outline: 3px solid #ffd65a;
  outline-offset: 3px;
}
/* 화면이 좁으면 단추가 화면 너비를 나눠 가져요 */
@media (max-width: 400px) {
  .dial {
    grid-template-columns: repeat(3, 1fr);
    padding: 10px 24px 14px;
  }
}`,
    see: ['touch-action', 'grid-template-columns', 'place-content', 'html:input-tel', 'make-keyboard', 'js:make-calculator'],
    kw: '전화 다이얼 숫자 키패드 비밀번호 숫자판 번호 누르기 핀 번호 화면 키오스크 dial pad keypad pin pad',
  },
  {
    id: 'make-keyboard', name: '컴퓨터 자판', ko: '너비가 다른 키 61개', cat: 'place', lv: 3, kind: 'make', w: 560,
    easy: '키의 너비까지 진짜와 같은 자판 그림이에요. 누를 키만 색을 칠해서 단축키를 알려 주는 안내에 써요.',
    pro: '한 줄을 60칸으로 나눈 그리드 하나예요. 글자 키는 4칸, Tab 은 6칸, Caps 는 7칸, Enter 는 9칸이에요. 진짜 자판의 1.5배, 1.75배, 2.25배와 같아요. 줄마다 더하면 꼭 60칸이라, 줄을 따로 나누지 않아도 저절로 다음 줄로 넘어가요. 키 사이의 틈은 gap 으로 주지 않아요. 열이 60개라 틈도 59번 생기거든요. 그래서 키마다 margin 을 2px 씩 줬어요.',
    tips: ['키를 더하거나 빼면 그 줄의 합을 60 으로 다시 맞춰요. 60 을 넘으면 그 뒤의 줄이 모두 밀리고, 키 하나만큼 모자라면 그 줄의 끝이 비어요.', '그림이라 role="img" 로 묶었어요. 묶지 않으면 낭독기가 키 61개를 하나씩 읽어요.', '화면에서 누르는 자판으로 쓰려면 kbd 를 button 으로 바꾸고 키를 더 크게 잡아요. 이 크기로는 손가락에 너무 작아요.'],
    html: `<h3>복사하기는 Ctrl 과 C</h3>
<div class="scroll">
<div class="board" role="img" aria-label="자판에서 왼쪽 Ctrl 과 C 를 칠한 그림">
  <kbd>~</kbd><kbd>1</kbd><kbd>2</kbd><kbd>3</kbd><kbd>4</kbd><kbd>5</kbd>
  <kbd>6</kbd><kbd>7</kbd><kbd>8</kbd><kbd>9</kbd><kbd>0</kbd><kbd>-</kbd>
  <kbd>=</kbd><kbd class="u8">Backspace</kbd>
  <kbd class="u6">Tab</kbd><kbd>Q</kbd><kbd>W</kbd><kbd>E</kbd><kbd>R</kbd>
  <kbd>T</kbd><kbd>Y</kbd><kbd>U</kbd><kbd>I</kbd><kbd>O</kbd><kbd>P</kbd>
  <kbd>[</kbd><kbd>]</kbd><kbd class="u6">₩</kbd>
  <kbd class="u7">Caps</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd><kbd>F</kbd>
  <kbd>G</kbd><kbd>H</kbd><kbd>J</kbd><kbd>K</kbd><kbd>L</kbd><kbd>;</kbd>
  <kbd>'</kbd><kbd class="u9">Enter</kbd>
  <kbd class="u9">Shift</kbd><kbd>Z</kbd><kbd>X</kbd><kbd class="hit">C</kbd>
  <kbd>V</kbd><kbd>B</kbd><kbd>N</kbd><kbd>M</kbd><kbd>,</kbd><kbd>.</kbd>
  <kbd>/</kbd><kbd class="u11">Shift</kbd>
  <kbd class="u5 hit">Ctrl</kbd><kbd class="u5">Fn</kbd>
  <kbd class="u5">Alt</kbd><kbd class="u25"></kbd><kbd class="u5">한영</kbd>
  <kbd class="u5">한자</kbd><kbd class="u5">메뉴</kbd><kbd class="u5">Ctrl</kbd>
</div>
</div>`,
    code: `h3 { margin: 0 0 8px; }
.scroll { overflow-x: auto; }
.board {
  display: grid;
  /* 글자 키 하나가 네 칸, 한 줄이 60칸 */
  grid-template-columns: repeat(60, 1fr);
  grid-auto-rows: 44px;
  /* 좁은 화면에서는 줄이지 않고 옆으로 굴려요 */
  min-width: 500px;
  max-width: 640px;
  padding: 8px 8px 10px;
  border-radius: 12px;
  background: #b9c0cd;
}
kbd {
  display: grid;
  grid-column: span 4;
  place-content: center;
  margin: 2px;
  border-radius: 6px;
  background: #fff;
  box-shadow: 0 2px #6a7282;
  color: #1b1d22;
  font: 600 12px system-ui, sans-serif;
}
.u5 { grid-column: span 5; }
.u6 { grid-column: span 6; }
.u7 { grid-column: span 7; }
.u8 { grid-column: span 8; }
.u9 { grid-column: span 9; }
.u11 { grid-column: span 11; }
.u25 { grid-column: span 25; }
.hit {
  background: #3451c6;
  box-shadow: 0 2px #16205e;
  color: #fff;
}`,
    see: ['grid-column', 'fn-repeat', 'make-keycap', 'make-keypad', 'html:kbd', 'js:make-shortcut'],
    kw: '키보드 그리기 단축키 안내 그림 자판 배열 키 너비 키보드 레이아웃 컨트롤 씨 복사 keyboard layout shortcut',
  },
  {
    id: 'make-theater-seats', name: '좌석 배치도', ko: '통로를 비운 자리표', cat: 'place', lv: 3, kind: 'make', w: 420,
    easy: '무대를 바라보는 자리를 줄마다 늘어놓고, 가운데에 통로를 비워요. 공연이나 버스 표를 살 때 자리를 고르는 화면이에요.',
    pro: '자리 하나하나가 진짜 체크 상자예요. 그래서 스페이스바로도 고르고, name 과 value 를 적으면 고른 자리가 폼으로 보내져요. 통로는 26px 짜리 빈 열이에요. 줄마다 네 번째 자리만 grid-column: 5 로 통로를 건너게 하면, 나머지는 차례대로 그 뒤를 따라가요. 자리에 적힌 글자는 aria-label 을 content: attr(aria-label) 로 꺼낸 것이에요. 보이는 이름과 낭독기가 읽는 이름이 늘 같아요.',
    tips: ['팔린 자리를 옅은 색으로만 알리면 못 알아보는 사람이 있어요. × 를 함께 그리고, disabled 로 눌리지 않게 해요.', '자리가 백 개를 넘으면 Tab 을 백 번 눌러야 끝까지 가요. 그때는 JS 로 화살표 키를 붙여서 옮겨 다니게 해요.'],
    html: `<fieldset class="hall">
  <legend>자리를 골라요</legend>
  <p>무대</p>
  <input type="checkbox" aria-label="A1"><input type="checkbox" aria-label="A2">
  <input type="checkbox" aria-label="A3"><input type="checkbox" aria-label="A4">
  <input type="checkbox" aria-label="A5"><input type="checkbox" aria-label="A6">
  <input type="checkbox" aria-label="B1"><input type="checkbox" aria-label="B2">
  <input type="checkbox" aria-label="B3" disabled>
  <input type="checkbox" aria-label="B4" disabled>
  <input type="checkbox" aria-label="B5"><input type="checkbox" aria-label="B6">
  <input type="checkbox" aria-label="C1" disabled>
  <input type="checkbox" aria-label="C2">
  <input type="checkbox" aria-label="C3" checked>
  <input type="checkbox" aria-label="C4" checked>
  <input type="checkbox" aria-label="C5"><input type="checkbox" aria-label="C6">
  <input type="checkbox" aria-label="D1"><input type="checkbox" aria-label="D2">
  <input type="checkbox" aria-label="D3"><input type="checkbox" aria-label="D4">
  <input type="checkbox" aria-label="D5" disabled>
  <input type="checkbox" aria-label="D6" disabled>
</fieldset>`,
    code: `.hall {
  display: grid;
  grid-template-columns: repeat(3, 42px) 26px repeat(3, 42px);
  justify-content: center;
  gap: 5px;
  margin: 0;
  padding: 0;
  border: 0;
}
.hall legend {
  margin: 0 auto;
  padding: 0;
  font-weight: 700;
}
/* 휘어 보이는 무대 */
.hall p {
  grid-column: 1 / -1;
  margin: 4px 0 6px;
  border-top: 8px solid #c0213f;
  border-radius: 50% / 24px 24px 0 0;
  text-align: center;
}
.hall input {
  appearance: none;
  display: grid;
  place-content: center;
  height: 42px;
  margin: 0;
  border: 2px solid #555b66;
  border-radius: 14px 14px 6px 6px;
  background: #fff;
  color: #1b1d22;
  font-size: 14px;
  cursor: pointer;
}
.hall input::before { content: attr(aria-label); }
/* 줄마다 네 번째 자리는 통로 건너로 */
.hall input:nth-of-type(6n + 4) { grid-column: 5; }
.hall input:hover { background: #dbe1ff; }
.hall input:checked {
  border-color: #3451c6;
  background: #3451c6;
  color: #fff;
  forced-color-adjust: none;
}
.hall input:disabled {
  background: #d9dde5;
  color: #555b66;
  cursor: not-allowed;
}
.hall input:disabled::before { content: '×'; }
.hall input:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}`,
    see: ['nth-of-type', 'grid-column', 'appearance-none', 'fn-attr', 'html:input-checkbox', 'js:make-seat-picker'],
    kw: '좌석표 자리 선택 영화관 좌석 공연 예매 버스 좌석 통로 띄우기 좌석 고르기 seat map theater booking',
  },
  {
    id: 'make-subway-line', name: '지하철 노선', ko: '굵은 줄 위의 역들', cat: 'place', lv: 3, kind: 'make', w: 480,
    easy: '굵은 색 줄 위에 역을 하나씩 찍어요. 갈아타는 역에는 다른 색 줄이 내려오고, 지금 있는 역은 노랗게 칠해요.',
    pro: '역마다 제 몫의 줄을 그려서 옆 역과 이어 붙여요. 줄은 li::before 이고 칸의 너비를 꽉 채워요. 첫 역은 왼쪽을, 끝 역은 오른쪽을 50% 비워서 줄이 역에서 시작하고 끝나요. 역의 동그라미는 ::after 예요. 갈아타는 역에 내려오는 줄은 자리가 없어서 li 의 배경으로 그렸어요. 역을 더하거나 빼도 flex: 1 이 간격을 고르게 나눠요. 좁은 화면에서는 같은 줄을 세로로 세워요.',
    tips: ['역이 열 개를 넘으면 이름이 겹쳐요. 넓은 화면에서도 세로로 세우거나, 이름을 비스듬히 돌려요.', '색만으로 호선을 나누지 않아요. 색을 가리기 어려운 사람을 위해 “2호선” 처럼 글로도 적어요.'],
    html: `<h3>여행 1호선</h3>
<ol class="line">
  <li>숙소 앞</li>
  <li>시장</li>
  <li class="change">바다 공원 <small>2호선</small></li>
  <li>박물관</li>
  <li aria-current="location">등대 <small>지금 여기</small></li>
  <li>터미널</li>
</ol>`,
    code: `.line {
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
}
.line li {
  position: relative;
  flex: 1;
  padding: 124px 3px 0;
  font-weight: 700;
  text-align: center;
}
.line small { display: block; }
/* 줄. 첫 역과 끝 역은 절반만 */
.line li::before {
  position: absolute;
  inset: 90px 0 auto;
  height: 12px;
  background: #3451c6;
  content: '';
}
.line li:first-child::before { left: 50%; }
.line li:last-child::before { right: 50%; }
/* 역 */
.line li::after {
  position: absolute;
  top: 84px;
  left: calc(50% - 12px);
  width: 14px;
  height: 14px;
  border: 5px solid #1b1d22;
  border-radius: 50%;
  background: #fff;
  content: '';
}
.line [aria-current]::after { background: #ffc21a; }
/* 위에서 내려오는 2호선 */
.change {
  background: linear-gradient(#4f9a6a 0 0) 50% 0 / 12px 96px no-repeat;
}
@media (max-width: 480px) {
  .line { display: block; }
  .line li {
    padding: 14px 0 14px 60px;
    text-align: left;
  }
  .line li::before {
    inset: 0 auto 0 24px;
    width: 12px;
    height: auto;
  }
  .line li:first-child::before { inset: 50% auto 0 24px; }
  .line li:last-child::before { inset: 0 auto 50% 24px; }
  .line li::after { inset: calc(50% - 12px) auto auto 18px; }
  .change {
    background: linear-gradient(#4f9a6a 0 0) 0 50% / 30px 12px no-repeat;
  }
}`,
    see: ['make-stepper', 'make-timeline-row', 'inset', 'before', 'html:aria-current', 'html:make-svg-route'],
    kw: '지하철 노선도 그리기 버스 정류장 노선 환승역 역 표시 가로 노선 진행 정류장 subway metro line map stops',
  },
  {
    id: 'make-newspaper', name: '신문 한 면', ko: '큰 제호와 세 단 기사', cat: 'place', lv: 3, kind: 'make', w: 560,
    easy: '큰 신문 이름과 날짜 줄, 머리기사를 놓고 그 아래 글을 세 단으로 흘려요. 여행 소식지나 학급 신문을 만들 때 써요. 화면이 좁으면 두 단, 한 단으로 줄어요.',
    pro: '제호 아래의 날짜 줄은 위아래에 border 를 그어 띠처럼 만들어요. 기사는 columns: 3 160px 라서 넓으면 세 단이고, 좁아지면 두 단, 한 단으로 줄어요. 사진은 첫 단에 들어가고 break-inside: avoid 로 설명과 떨어지지 않아요. text-align: justify 는 단의 양 끝을 가지런하게 맞춰요. 단이 좁으면 낱말 사이가 크게 벌어지는데, 한글은 글자마다 줄을 바꾸게 두면 덜 벌어져요. 그래서 word-break: normal 을 적었어요.',
    tips: ['종이처럼 보이게 하려고 글자를 작게 하지 않아요. 단이 좁아도 14px 은 넘게 잡고 줄 간격을 넉넉히 줘요.', '이어지는 단을 다 읽으려면 위로 다시 올라가야 해요. 기사 하나가 화면 높이보다 길면 단을 나누지 않아요.'],
    html: `<article class="paper">
  <h2>구름 신문</h2>
  <p class="date"><span>2026년 12월 24일 목요일</span> <span>눈, 낮 2도</span></p>
  <h3>오름에 첫눈, 하얀 아침</h3>
  <div class="story">
    <figure>
      <img src="mountain.svg" alt="해 뜨는 산">
      <figcaption>눈이 그친 뒤의 오름</figcaption>
    </figure>
    <p>제주 오름에 올겨울 첫눈이 내렸어요. 새벽부터 내린
      눈은 아침 해가 뜰 무렵 그쳤어요.</p>
    <p>길이 얼어서 버스는 한 시간 늦게 다녀요. 오름에 오를
      사람은 미끄럼을 막는 신을 챙겨야 해요.</p>
    <p>내일은 구름이 걷히고 바람도 잦아들어요. 바닷가 길은
      오후부터 걸을 수 있어요.</p>
  </div>
</article>`,
    code: `body { background: #f4eee0; }
.paper {
  max-width: 640px;
  font-family: serif;
}
.paper h2 {
  margin: 0;
  font-size: 46px;
  line-height: 1.2;
  text-align: center;
}
.date {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  margin: 4px 0 12px;
  padding: 4px 2px;
  border-top: 3px solid;
  border-bottom: 1px solid;
  font-size: 14px;
}
.paper h3 {
  margin: 0 0 12px;
  font-size: 27px;
  line-height: 1.3;
}
.story {
  columns: 3 160px;
  column-gap: 20px;
  column-rule: 1px solid #1b1d22;
  line-height: 1.65;
  text-align: justify;
  word-break: normal;
}
.story p {
  margin: 0;
  text-indent: 1em;
}
figure {
  break-inside: avoid;
  margin: 0 0 10px;
}
.story img {
  display: block;
  width: 100%;
  filter: grayscale(1) contrast(1.15);
}
figcaption {
  margin-top: 4px;
  font-size: 13px;
  text-align: center;
}`,
    see: ['columns', 'column-rule', 'break-inside', 'fn-grayscale', 'make-two-column-text', 'make-magazine'],
    kw: '신문 레이아웃 신문지 디자인 소식지 학급 신문 세 단 기사 다단 편집 흑백 사진 newspaper layout columns',
  },
  {
    id: 'make-cover-text', name: '사진 위의 글', ko: '아래가 어두워지는 사진', cat: 'place', lv: 2, kind: 'make', w: 420,
    easy: '사진 아래쪽을 어둡게 하고 그 위에 흰 글을 얹어요. 밝은 사진이든 어두운 사진이든 글이 또렷하게 읽혀요.',
    pro: '사진과 글을 그리드의 같은 칸에 겹치고 글만 align-self: end 로 바닥에 내려요. 어두운 그라디언트는 사진이 아니라 글 상자의 배경이에요. 그래서 글이 두 줄, 세 줄로 길어지면 어두운 곳도 그만큼 높아져요. 위쪽 padding 72px 은 색이 서서히 짙어지는 자리예요. 글이 시작하는 높이에서 벌써 검정이 절반을 넘게 덮여야 흰 글이 보여요.',
    tips: ['아주 밝은 사진을 넣고 글이 읽히는지 봐요. 어두운 사진으로만 확인하면 눈 덮인 산 사진에서 글이 사라져요.', '카드 전체가 링크 하나예요. 글이 이미 무엇인지 말하고 있으니 사진의 alt 는 비워서 두 번 읽지 않게 해요.'],
    html: `<div class="covers">
  <a href="#">
    <img src="mountain.svg" alt="">
    <span><b>강릉의 아침</b> 해 뜨는 산길을 두 시간 걸어요</span>
  </a>
  <a href="#">
    <img src="weather.svg" alt="">
    <span><b>제주의 오후</b> 구름이 걷히길 기다려요</span>
  </a>
</div>`,
    code: `.covers {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
  max-width: 600px;
  word-break: keep-all;
}
.covers a {
  display: grid;
  overflow: hidden;
  border-radius: 18px;
  color: #fff;
  text-decoration: none;
}
.covers a > * { grid-area: 1 / 1; }
.covers img {
  width: 100%;
  height: 240px;
  object-fit: cover;
}
.covers span {
  align-self: end;
  padding: 72px 18px 16px;
  background: linear-gradient(#0000, #000c 60%);
}
.covers b {
  display: block;
  font-size: 23px;
}
.covers a:hover b { text-decoration: underline; }
.covers a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 3px;
}`,
    see: ['grid-area', 'align-self', 'fn-linear-gradient', 'object-fit', 'idea-contrast', 'make-hero'],
    kw: '이미지 위에 글자 사진 위 텍스트 글자 안보임 그라데이션 덮기 썸네일 제목 오버레이 text over image overlay gradient',
  },
  {
    id: 'make-container-card', name: '칸 너비에 맞춰 바뀌는 카드', ko: '세 가지 모습의 카드', cat: 'place', lv: 3, kind: 'make', w: 560, since: 2023,
    easy: '같은 카드가 넓은 칸에서는 옆으로, 보통 칸에서는 위아래로, 좁은 칸에서는 글만 보여요. 카드를 어디에 넣어도 알아서 맞아요. 휴대폰에서는 가장 넓은 칸도 좁아서 옆으로 놓인 모습은 안 나와요.',
    pro: '가장 좁은 모습인 글만 있는 카드를 바탕으로 적고, @container card (min-width: …) 두 개로 넓을 때의 모습을 더했어요. 200px 을 넘으면 사진이 나오고, 400px 을 넘으면 사진이 옆으로 가요. 제목 크기의 7cqi 는 칸 너비의 7% 예요. clamp() 로 18px 과 30px 사이에 묶어서 칸이 넓을수록 조금씩 커져요. 컨테이너에 card 라는 이름을 붙여서, 카드를 다른 컨테이너 안에 넣어도 바로 이 칸만 봐요.',
    tips: ['바뀌는 너비는 글이 답답해지기 시작하는 곳으로 정해요. 휴대폰 너비 같은 수를 그대로 옮기면 어느 칸에도 안 맞아요.', '좁을 때 감추는 것은 없어도 되는 것이어야 해요. 값이나 단추를 감추면 그 칸에서는 할 일을 못 해요.', '감춘 사진도 브라우저는 미리 받아 와요. 사진이 크면 loading="lazy" 를 적어요.'],
    html: `<div class="slots">
  <div class="slot wide">
    <article class="card">
      <img src="mountain.svg" alt="">
      <div><h3>강릉</h3> 맑음, 낮 8도</div>
    </article>
  </div>
  <div class="slot">
    <article class="card">
      <img src="weather.svg" alt="">
      <div><h3>부산</h3> 구름, 낮 11도</div>
    </article>
  </div>
  <div class="slot">
    <article class="card">
      <img src="night.svg" alt="">
      <div><h3>전주</h3> 흐림, 낮 6도</div>
    </article>
  </div>
</div>`,
    code: `.slots {
  display: grid;
  grid-template-columns: 2fr 1fr;
  align-items: start;
  gap: 14px;
  max-width: 560px;
}
.wide { grid-column: 1 / -1; }
.slot { container: card / inline-size; }
/* 가장 좁을 때는 글만 */
.card {
  overflow: hidden;
  border-radius: 14px;
  background: #ffe9ac;
}
.card img { display: none; }
.card div { padding: 12px 16px 14px; }
.card h3 {
  margin: 0;
  font-size: clamp(18px, 7cqi, 30px);
  line-height: 1.4;
}
@container card (min-width: 200px) {
  .card { background: #dbe1ff; }
  .card img {
    display: block;
    width: 100%;
    height: 84px;
    object-fit: cover;
  }
}
@container card (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 45% 1fr;
    align-items: center;
    background: #cde5d3;
  }
  .card img { height: 126px; }
}`,
    see: ['container', 'at-container', 'at-container-named', 'unit-cq', 'idea-container-query', 'make-table-to-cards'],
    kw: '컨테이너 쿼리 카드 칸 크기에 따라 바뀌는 부품 반응형 카드 어디에나 넣는 카드 container query card responsive component',
  },
  {
    id: 'make-month-grid', name: '한 달 칸', ko: '며칠씩 이어지는 일정 띠', cat: 'place', lv: 3, kind: 'make', w: 480,
    easy: '한 달을 일곱 칸씩 나누고, 며칠 동안 이어지는 일은 긴 띠로 걸쳐 놓아요. 여행이나 모임 일정을 한눈에 볼 때 써요. 휴대폰에서는 띠 대신 달력 아래에 목록으로 나와요.',
    pro: '날짜와 띠를 짜임이 똑같은 그리드 둘로 나눠 한자리에 포갰어요. 한 그리드에 함께 넣으면 안 돼요. 자리를 정해 준 띠가 먼저 칸을 차지하고, 날짜는 그 칸을 비켜서 뒤로 밀려나요. 띠의 자리 4 / 5 / auto / span 3 은 넷째 주, 다섯째 칸부터 사흘이라는 뜻이에요. 12월 1일은 화요일이라 첫 날짜만 grid-column: 3 으로 시작해요. 좁은 화면에서는 띠를 달력 아래의 목록으로 내려요.',
    tips: ['주를 넘어가는 일은 띠 하나로 못 그려요. 토요일에서 끊고 다음 주 일요일부터 하나를 더 둬요.', '같은 날에 띠가 둘이면 겹쳐요. 둘째 띠에 margin-bottom 을 더 줘서 한 층 위로 올려요.'],
    html: `<h3>2026년 12월</h3>
<div class="month">
  <div class="week">
    <b>일</b><b>월</b><b>화</b><b>수</b><b>목</b><b>금</b><b>토</b>
  </div>
  <ol>
    <li>1</li><li>2</li><li>3</li><li>4</li><li>5</li>
    <li>6</li><li>7</li><li>8</li><li>9</li><li>10</li><li>11</li><li>12</li>
    <li>13</li><li>14</li><li>15</li><li>16</li><li>17</li><li>18</li>
    <li>19</li><li>20</li><li>21</li><li>22</li><li>23</li><li>24</li>
    <li>25</li><li>26</li><li>27</li><li>28</li><li>29</li><li>30</li>
    <li>31</li>
  </ol>
  <ul>
    <li class="busan">8일부터 부산 이틀</li>
    <li class="gangneung">18일부터 강릉 이틀</li>
    <li class="jeju">24일부터 제주 사흘</li>
  </ul>
</div>`,
    code: `h3 { margin: 0 0 6px; }
.month {
  display: grid;
  max-width: 640px;
}
.month > * {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  margin: 0;
  padding: 0;
  list-style: none;
}
.week { text-align: center; }
/* 날짜와 띠를 한자리에 포개요 */
.month ol, .month ul {
  grid-area: 2 / 1;
  grid-template-rows: repeat(5, 47px);
}
.month ol li {
  padding: 2px 6px;
  border-top: 1px solid #7b8494;
  font-size: 14px;
}
.month ol li:first-child { grid-column: 3; }
.month ul li {
  overflow: hidden;
  align-self: end;
  margin: 0 3px 3px;
  padding: 0 8px;
  border-radius: 7px;
  background: #ffd65a;
  font-size: 13px;
  line-height: 21px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.busan { grid-area: 2 / 3 / auto / span 2; }
.gangneung { grid-area: 3 / 6 / auto / span 2; }
.jeju { grid-area: 4 / 5 / auto / span 3; }
.month .jeju {
  background: #3451c6;
  color: #fff;
}
/* 좁으면 띠를 아래 목록으로 */
@media (max-width: 480px) {
  .month ul {
    display: block;
    grid-area: 3 / 1;
  }
  .month ul li { line-height: 34px; }
}`,
    see: ['grid-area', 'grid-column', 'fn-minmax', 'make-heatmap', 'make-calendar', 'js:make-calendar'],
    kw: '달력 일정 막대 월간 플래너 며칠 이어지는 일정 캘린더 이벤트 바 한 달 계획표 month calendar event bar planner',
  },
] satisfies CssEntry[]

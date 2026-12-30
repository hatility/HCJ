// 개념 셋째 묶음: 화면을 짜고 꾸밀 때 여러 속성을 엮는 방법들 (꼬리말 바닥 · 붙는 머리말 · 초점 고리 · 스위치 · 디자인 토큰 …)
import type { CssEntry } from '../../types'

export default [
  {
    id: 'idea-sticky-footer', name: '스티키 푸터', ko: '꼬리말 바닥에 두기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '글이 짧은 페이지에서도 꼬리말(footer)이 화면 중간에 뜨지 않고 맨 아래에 놓이게 하는 방법이에요. 본문 칸이 남는 높이를 모두 가져가게 해요.',
    pro: '페이지를 감싸는 요소(보통 body)에 display: grid, grid-template-rows: auto 1fr auto, min-height: 100dvh 를 줘요. 1fr 인 본문 칸이 남는 높이를 모두 가져가서 꼬리말이 바닥으로 밀려요. 글이 화면보다 길면 칸도 글만큼 늘어나서 꼬리말은 글 끝에 와요. 본문 앞뒤에 요소가 더 있다면 세로 플렉스에서 꼬리말에만 margin-top: auto 를 주는 쪽이 덜 깨져요.',
    tips: ['body 의 기본 margin 을 지우지 않으면 100dvh 에 여백이 더해져서, 글이 짧아도 스크롤이 생겨요.', '휴대폰에서 100vh 는 주소창이 접혔을 때의 높이라 꼬리말이 화면 밖으로 밀릴 수 있어요. 100dvh 를 써요.', 'position: fixed 로 붙인 꼬리말은 늘 화면에 떠서 글을 가려요. 바닥에 두는 것과는 다른 방법이에요.'],
    code: `.page {
  display: grid;
  grid-template-rows: auto 1fr auto;
  /* 실제 페이지에서는 body 에 min-height: 100dvh 를 줘요 */
  min-height: 240px;
  border: 1px solid #9aa5e8;
}

.page header,
.page footer {
  padding: 8px 12px;
  background: #dbe1ff;
}

.page main { padding: 4px 12px; }`,
    html: `<div class="page">
  <header>나의 여행 기록</header>
  <main>
    <p>제주는 맑음, 18도예요.</p>
    <details>
      <summary>일정 더 보기</summary>
      <p>첫째 날은 서울에서 부산까지 기차를 탔어요.</p>
      <p>둘째 날은 부산에서 배를 타고 제주로 갔어요.</p>
      <p>셋째 날은 비가 와서 실내를 돌아봤어요.</p>
    </details>
  </main>
  <footer>만든 사람: 가람</footer>
</div>
<p>일정을 펼쳐 글이 길어지면 꼬리말이 글 끝으로 밀려요.</p>`,
    see: ['grid-template-rows', 'unit-dvh', 'min-height', 'margin', 'idea-sticky-header', 'html:footer'],
    kw: '푸터하단고정 푸터바닥고정 footer 아래 붙이기 sticky footer 푸터 떠 있음 짧은 페이지 푸터 100vh 100dvh 전체 높이 페이지 뼈대 레이아웃 푸터가위로올라와요',
    mdn: 'Web/CSS/How_to/Layout_cookbook/Sticky_footers',
  },
  {
    id: 'idea-sticky-header', name: '스티키 헤더', ko: '스크롤해도 붙는 머리말', cat: 'idea', lv: 2, kind: 'idea',
    easy: '페이지를 아래로 내려도 머리말(header)이 화면 위에 붙어 따라오게 하는 방법이에요. position: sticky 와 top: 0 을 주면 위쪽 끝에 닿는 순간부터 붙어요.',
    pro: 'sticky 는 가장 가까운 스크롤 상자를 기준으로 붙고, 부모 상자 밖으로는 나가지 않아요. 그래서 머리말은 body 바로 아래에 두고, 사이에 overflow: hidden 이나 auto 인 조상을 두지 않아요. 배경을 칠하지 않으면 밑으로 지나가는 글이 비치고, 본문에 position 을 준 요소가 있으면 머리말 위로 지나가니 z-index 도 줘요. html 에 scroll-padding-top 을 머리말 높이만큼 주면 #링크로 옮겨 갔을 때 제목이 머리말에 가려지지 않아요.',
    tips: ['조상에 overflow-x: hidden 을 주면 sticky 가 풀려요. 넘친 것만 자르려면 overflow-x: clip 을 써요.', 'scroll-padding-top 은 Tab 으로 옮긴 초점이 머리말 밑에 숨지 않게 하는 데도 도움이 돼요.', '화면을 크게 확대하면 붙은 머리말이 글을 많이 가려요. 낮은 화면에서는 붙이지 않는 것도 방법이에요.'],
    code: `/* 이 상자가 화면 노릇을 해요. 실제로는 html 이 맡아요 */
.page {
  height: 220px;
  overflow-y: auto;
  scroll-padding-top: 52px;
  border: 1px solid #9aa5e8;
}

.page header {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  gap: 12px;
  padding: 12px;
  background: #16205e;
}

.page header a { color: #fff; }

.page section {
  min-height: 180px;
  padding: 0 12px;
}`,
    html: `<div class="page">
  <header>
    <a href="#seoul">서울</a>
    <a href="#busan">부산</a>
    <a href="#jeju">제주</a>
  </header>
  <section id="seoul">
    <h2>서울</h2>
    <p>맑음, 18도예요. 낮에는 걷기 좋아요.</p>
  </section>
  <section id="busan">
    <h2>부산</h2>
    <p>흐리고 바람이 조금 불어요.</p>
  </section>
  <section id="jeju">
    <h2>제주</h2>
    <p>비가 와요. 우산을 챙겨요.</p>
  </section>
</div>
<p>scroll-padding-top 을 지우고 부산을 누르면 제목이 머리말에 가려요.</p>`,
    see: ['position', 'top', 'scroll-padding', 'z-index', 'overflow', 'idea-sticky-footer'],
    kw: '헤더고정 상단고정 헤더 고정 상단 고정 고정 헤더 sticky header fixed header 따라다니는 메뉴 네비게이션 고정 스크롤해도 고정 메뉴바 앵커 링크 가려짐 제목 가려짐',
  },
  {
    id: 'idea-full-bleed', name: '풀 블리드', ko: '화면 끝까지 넓히기', cat: 'idea', lv: 3, kind: 'idea',
    easy: '글은 가운데 좁은 칸에 두고, 그림이나 색띠만 화면 양쪽 끝까지 펼치는 방법이에요. 페이지를 세 칸 그리드로 나누고 넓힐 요소만 세 칸에 걸쳐요.',
    pro: '글 칸을 max-width 와 margin-inline: auto 로 가운데 두면, 안의 요소는 저절로는 글 칸보다 넓어지지 않아요. 그래서 글 칸을 1fr, 글 너비, 1fr 의 세 칸 그리드로 만들고 보통 요소는 가운데 칸에, 넓힐 요소만 grid-column: 1 / -1 로 세 칸에 걸쳐요. 글 너비를 min(…, 100% - 2rem) 으로 적으면 좁은 화면에서도 양쪽 여백이 남아요. width: 100vw 로 빼내는 옛 방법은 100vw 에 스크롤바 자리까지 들어가서 가로 스크롤이 생길 수 있어요.',
    tips: ['글 칸이 그리드가 되면 문단끼리 위아래 margin 이 겹치지 않아서 사이가 벌어져요. margin 을 지우고 row-gap 으로 맞춰요.', '칸 사이 줄에 [full-start] 와 [full-end] 처럼 이름을 붙이면 grid-column: full 로 걸칠 수 있어요.', '넓힌 그림에는 width: 100% 와 object-fit: cover 를 함께 줘야 높이를 정해도 찌그러지지 않아요.'],
    code: `body { margin: 0; }

.post {
  display: grid;
  grid-template-columns: 1fr min(22rem, 100% - 2rem) 1fr;
  row-gap: 12px;
}

.post > * {
  grid-column: 2;
  margin: 0;
}

.post > .full {
  grid-column: 1 / -1;
  width: 100%;
  height: 110px;
  object-fit: cover;
}`,
    html: `<article class="post">
  <h1>제주 여행 기록</h1>
  <p>첫날은 맑아서 산이 또렷하게 보였어요.</p>
  <img class="full" src="mountain.svg" alt="해가 뜬 산">
  <p>둘째 날은 비가 와서 우산을 챙겼어요.</p>
</article>`,
    see: ['grid-template-columns', 'grid-column', 'fn-min', 'unit-vw', 'object-fit', 'max-width'],
    kw: '풀블리드 full bleed 화면 꽉 차게 전체 너비 배너 그림 넓게 본문 밖으로 이미지 100vw 가로 스크롤 생김 브레이크아웃 breakout 글 칸 좁게 블로그 레이아웃',
  },
  {
    id: 'idea-equal-height', name: '같은 높이 칸', ko: '나란한 칸 높이 맞추기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '글 길이가 다른 칸들을 나란히 놓고 높이를 똑같이 맞추는 방법이에요. 플렉스와 그리드에서는 저절로 같아지고, 카드 안의 줄까지 맞추려면 subgrid 를 써요.',
    pro: '플렉스와 그리드의 아이템은 align-items 의 초깃값이 normal 이라 줄 높이만큼 늘어나서, 한 줄에서 가장 높은 칸에 맞춰 같은 높이가 돼요. align-items 를 center 로 바꾸거나 칸에 height 를 주면 늘어나지 않아요. 제목, 본문, 단추가 시작하는 높이까지 맞추려면 카드를 grid-row: span 3 으로 세 줄에 걸치고, grid-template-rows: subgrid 로 그 세 줄을 카드 안에서 나눠 써요. 그러면 줄마다 가장 긴 카드에 맞춰 높이가 정해져요.',
    tips: ['align-items: center 를 주면 칸 높이가 다시 제각각이 돼요. 칸 안의 글만 가운데에 두려면 칸 안쪽에서 맞춰요.', '플렉스 줄에 바로 넣은 그림은 칸 높이만큼 늘어나 찌그러질 수 있어요. 그림에 align-self: start 를 줘요.', 'subgrid 를 쓴 카드는 바깥 그리드의 row-gap 도 물려받아요. 카드 안 간격은 카드의 gap 으로 다시 정해요.'],
    code: `.cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.card {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid;
  gap: 4px;
  padding: 10px;
  background: #dbe1ff;
}

.card > * { margin: 0; }`,
    html: `<div class="cards">
  <article class="card">
    <h3>제주</h3>
    <p>맑음</p>
    <button>일정 보기</button>
  </article>
  <article class="card">
    <h3>강릉 경포 바닷가와 안목 커피 거리</h3>
    <p>아침에 안개가 끼고 낮에는 맑아요.</p>
    <button>일정 보기</button>
  </article>
  <article class="card">
    <h3>전주</h3>
    <p>흐리고 오후에 비가 와요.</p>
    <button>일정 보기</button>
  </article>
</div>
<p>.card 의 subgrid 줄을 지우면 본문이 시작하는 높이가 어긋나요.</p>`,
    see: ['align-items', 'subgrid', 'idea-card-grid', 'grid-row', 'align-self', 'flex'],
    kw: '높이 맞추기 같은 높이 등높이 equal height columns 카드 높이 같게 칸 높이 통일 옆 칸과 높이 똑같이 제목 줄 맞추기 카드줄정렬 faux columns',
  },
  {
    id: 'idea-overlay', name: '오버레이', ko: '위에 겹쳐 덮는 층', cat: 'idea', lv: 2, kind: 'idea',
    easy: '그림 위에 글을 올리거나 요소 전체를 반투명한 색으로 덮을 때처럼, 위에 겹쳐 놓는 층이에요. 부모를 그리드로 만들고 자식을 모두 같은 칸에 두면 겹쳐져요.',
    pro: '방법은 두 가지예요. 부모에 position: relative, 덮개에 position: absolute 와 inset: 0 을 주면 부모를 꽉 덮지만, 덮개가 흐름에서 빠져서 글이 길어도 부모는 커지지 않아요. 부모를 display: grid 로 만들고 자식마다 grid-area: 1 / 1 을 주면 한 칸에 겹치면서 가장 큰 자식만큼 칸이 커져요. 겹친 요소는 HTML 에서 뒤에 오는 것이 위에 그려지고, 그리드 아이템은 position 없이도 z-index 로 차례를 바꿀 수 있어요.',
    tips: ['그림 위의 글은 그림 색에 따라 안 보일 수 있어요. 글 뒤에 어두운 그라디언트를 깔아 대비를 지켜요.', '꾸밈뿐인 덮개가 아래의 링크나 단추를 가리면 pointer-events: none 을 줘서 누르는 것을 아래로 보내요.', '카드 전체를 눌리게 하려면 카드에 position: relative, 제목 링크의 ::after 에 content 와 position: absolute, inset: 0 을 줘요.'],
    code: `.photo {
  display: grid;
  width: 280px;
  margin: 0;
}

.photo > * { grid-area: 1 / 1; }

.photo img {
  width: 100%;
  height: 160px;
  object-fit: cover;
}

.photo figcaption {
  align-self: end;
  padding: 36px 12px 10px;
  background: linear-gradient(transparent, rgb(0 0 0 / 0.75));
  color: #fff;
}`,
    html: `<figure class="photo">
  <img src="mountain.svg" alt="해가 뜬 산">
  <figcaption>제주 한라산, 맑음 18도</figcaption>
</figure>
<p>.photo > * 규칙을 지우면 글이 그림 아래로 내려가요.</p>`,
    see: ['inset', 'grid-area', 'z-index', 'pointer-events', 'backdrop', 'fn-linear-gradient'],
    kw: '오버레이 overlay 덮개 겹치기 이미지 위 글자 이미지 위 텍스트 그림 위 글 캡션 딤 dim 어둡게 덮기 반투명 층 카드 전체 클릭 stretched link 겹쳐 놓기',
  },
  {
    id: 'idea-gradient-text', name: '글자 그라디언트', ko: '글자에 그라디언트 칠하기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '글자 모양대로 그라디언트를 보여 주는 방법이에요. 그라디언트를 배경으로 깔고 background-clip: text 로 글자 모양만 남긴 뒤, 글자색을 투명하게 해서 배경이 비치게 해요.',
    pro: '글자에 그라디언트를 바로 칠하는 속성은 없어서, 배경을 글자 모양으로 잘라 보여 줘요. 배경은 요소의 상자 전체에 칠해지므로, 블록 제목이면 그라디언트가 줄 전체 너비로 퍼져서 짧은 글에는 앞쪽 색만 보여요. width: fit-content 를 주면 글자 너비에 맞춰요. 잘라 내지 못하는 브라우저에서 글자가 사라지지 않게, 투명한 글자색은 @supports 안에 넣고 바깥에는 보통 글자색을 적어 둬요.',
    tips: ['background 단축 속성은 background-clip 을 초깃값으로 되돌려요. background 를 먼저, background-clip 을 뒤에 적어요.', '크롬은 120 부터 접두어 없는 이름을 알아들어요. 그보다 옛 판까지 챙기려면 -webkit-background-clip: text 도 함께 적어요.', '그라디언트에서 바탕과 가장 비슷한 색도 명암 대비가 4.5 대 1(큰 글자는 3 대 1) 이상이 되게 골라요.'],
    code: `.title {
  width: fit-content;
  font-size: 40px;
  /* 글자 모양으로 자르지 못하면 이 색이 남아요 */
  color: #3451c6;
}

@supports (background-clip: text) or (-webkit-background-clip: text) {
  .title {
    background: linear-gradient(90deg, #3451c6, #b3400a);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
}

/* 고대비 테마의 파이어폭스에서 글이 사라지지 않게 해요 */
@media (forced-colors: active) {
  .title { color: CanvasText; }
}

.wide { width: auto; }`,
    html: `<h2 class="title">제주 여행</h2>
<h2 class="title wide">부산 여행</h2>
<p>아래 제목은 줄 전체에 색이 퍼져서 짧은 글에는 앞쪽 색만 보여요.</p>`,
    see: ['background-clip', 'fn-linear-gradient', 'at-supports', '-webkit-text-fill-color', 'color', 'idea-vendor-prefix', 'make-text-image'],
    kw: 'gradient text 글자 그라데이션 그라디언트 텍스트 무지개 글자 색이 번지는 글자 글자 배경 클립 투명글자 제목 꾸미기 텍스트 마스크',
  },
  {
    id: 'idea-focus-ring', name: '포커스 링', ko: '키보드 초점 고리 꾸미기', cat: 'idea', lv: 2, kind: 'idea',
    easy: 'Tab 키로 옮겨 다닐 때 지금 어느 단추나 칸에 있는지 둘레에 그려 주는 고리예요. :focus-visible 에 outline 을 주어 어디서나 잘 보이게 꾸며요.',
    pro: '키보드로 쓰는 사람에게 이 고리는 마우스 화살표와 같아요. 보기 싫다고 outline: none 으로 지우기만 하지 말고, 지운다면 그만큼 잘 보이는 표시를 다시 그려요. outline 은 자리를 차지하지 않아서 배치가 흔들리지 않고, 요즘 브라우저에서는 border-radius 를 따라 둥글게 그려져요. 밝은 곳과 어두운 곳이 섞인 사이트는 outline 안쪽 틈에 흰 box-shadow 를 깔아 두 겹으로 만들면 어디서나 보여요. 고대비 테마에서는 box-shadow 가 사라지니 고리의 본체는 outline 으로 그려요.',
    tips: ['고리 색은 둘레 바탕과 명암 대비가 3 대 1 이상이 되게 고르고, 두께도 2px 이상으로 줘요.', 'outline-offset 으로 틈을 조금 벌리면 고리가 단추 테두리와 섞이지 않아 또렷해요.', '입력 칸을 감싼 상자째 빛나게 하려면 상자에 :focus-within 을 줘요.'],
    code: `.bar {
  display: flex;
  gap: 16px;
  padding: 16px;
}

.light { background: #dbe1ff; }
.dark { background: #16205e; }

button {
  padding: 8px 14px;
  border: 0;
  border-radius: 8px;
  background: #3451c6;
  color: #fff;
}

:focus-visible {
  outline: 3px solid #16205e;
  outline-offset: 2px;
  /* 어두운 바탕에서는 이 흰 고리가 보여요 */
  box-shadow: 0 0 0 2px #fff;
}`,
    html: `<div class="bar light">
  <button>서울</button>
  <button>부산</button>
</div>
<div class="bar dark">
  <button>제주</button>
  <button>강릉</button>
</div>
<p>Tab 키로 옮겨 보세요. 바탕색이 달라도 고리가 보여요.</p>`,
    see: ['focus-visible', 'outline', 'outline-offset', 'box-shadow', 'mq-forced-colors', 'focus-within'],
    kw: '포커스 링 포커스 표시 포커스 스타일 focus ring focus indicator outline none 아웃라인 지우기 파란 테두리 없애기 키보드접근성 탭 이동 초점 테두리 두 겹 고리 이중 테두리',
  },
  {
    id: 'idea-skeleton', name: '스켈레톤', ko: '불러오는 동안 보이는 틀', cat: 'idea', lv: 2, kind: 'idea',
    easy: '내용이 도착하기 전에, 들어올 자리와 같은 크기의 회색 틀을 먼저 보여 주는 방법이에요. 빛이 지나가는 움직임을 더하면 불러오는 중이라는 것이 느껴져요.',
    pro: '빈 화면보다 덜 답답하고, 틀을 실제 내용과 같은 크기로 잡아 두면 내용이 들어올 때 아래 것들이 밀려나지 않아요. 빛은 ::after 에 그라디언트를 깔고 transform 으로 옆으로 옮겨 만들어요. 움직임 줄이기를 켠 사람에게는 움직이지 않게, 애니메이션은 prefers-reduced-motion: no-preference 일 때만 켜요. 틀에는 읽을 내용이 없으니 aria-hidden="true" 로 화면 낭독기에서 감추고, 불러오는 중이라는 말은 글로 따로 적어 둬요.',
    tips: ['틀의 높이와 그림 비율이 실제 내용과 다르면 내용이 들어올 때 화면이 덜컹거려요.', '그라디언트의 background-position 을 움직이는 방법은 장면마다 다시 칠해서, 틀이 많으면 버벅일 수 있어요.', '내용이 금방 오면 틀이 번쩍이기만 해요. 조금 기다려도 오지 않을 때만 보여 주는 것도 방법이에요.'],
    code: `.bone {
  position: relative;
  overflow: hidden;
  width: 240px;
  height: 14px;
  margin-bottom: 8px;
  border-radius: 6px;
  background: #e3e7f6;
}

.bone::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, #fff, transparent);
  transform: translateX(-100%);
}

@media (prefers-reduced-motion: no-preference) {
  .bone::after { animation: shine 1.5s infinite; }
}

@keyframes shine {
  to { transform: translateX(100%); }
}

.pic { height: 100px; }
.short { width: 140px; }`,
    html: `<div aria-hidden="true">
  <div class="bone pic"></div>
  <div class="bone"></div>
  <div class="bone short"></div>
</div>
<p role="status">제주 날씨를 불러오는 중이에요.</p>`,
    see: ['animation', 'at-keyframes', 'mq-prefers-reduced-motion', 'fn-linear-gradient', 'idea-perf-animation', 'html:attr-aria'],
    kw: '스켈레톤 UI skeleton 로딩 화면 로딩 중 로딩 애니메이션 자리 표시 플레이스홀더 placeholder shimmer 반짝이는 회색 박스 불러오는 중 레이아웃 이동 CLS 화면 덜컹거림',
  },
  {
    id: 'idea-scroll-shadow', name: '스크롤 그림자', ko: '더 볼 것을 알리는 그림자', cat: 'idea', lv: 3, kind: 'idea',
    easy: '상자 안에 더 굴려 볼 것이 있는 쪽 가장자리에만 그림자를 보여 주는 방법이에요. 끝까지 굴리면 그림자가 사라져서, 볼 것이 남았는지 한눈에 알 수 있어요.',
    pro: '배경을 네 겹 깔아요. 아래 두 겹은 상자의 위아래 끝에 그린 그림자이고, background-attachment 가 scroll 이라 제자리에 붙어 있어요. 위 두 겹은 바탕색과 같은 덮개이고, local 이라 내용과 함께 움직여요. 맨 위에 있을 때는 덮개가 위 그림자를 가리고, 굴리면 덮개가 따라 올라가며 그림자가 드러나요. 맨 끝에서는 아래 덮개가 아래 그림자를 가려요. 배경은 글 뒤에 그려지니, 안의 항목에 바탕색을 칠하면 그림자가 가려져요.',
    tips: ['덮개의 색은 상자 바탕색과 같아야 해요. 바탕이 그림이거나 반투명하면 이 방법이 맞지 않아요.', '안에 단추나 링크가 없는 스크롤 상자에는 tabindex="0" 을 줘서 키보드로도 굴릴 수 있게 해요.', '스크롤에 맞춰 움직이는 animation-timeline: scroll() 로도 만들 수 있고, 2026년부터 세 브라우저가 모두 알아들어요.'],
    code: `.list {
  height: 150px;
  margin: 0;
  overflow-y: auto;
  background:
    linear-gradient(#fff 40%, transparent) top,
    linear-gradient(transparent, #fff 60%) bottom,
    radial-gradient(farthest-side at 50% 0, #0005, transparent) top,
    radial-gradient(farthest-side at 50% 100%, #0005, transparent) bottom;
  background-color: #fff;
  background-repeat: no-repeat;
  background-size: 100% 40px, 100% 40px, 100% 14px, 100% 14px;
  background-attachment: local, local, scroll, scroll;
}`,
    html: `<ul class="list" tabindex="0" aria-label="도시별 날씨">
  <li>서울: 맑음, 18도</li>
  <li>부산: 흐림, 16도</li>
  <li>제주: 비, 14도</li>
  <li>강릉: 맑음, 12도</li>
  <li>전주: 흐림, 11도</li>
  <li>서울 밤: 맑음, 9도</li>
  <li>부산 밤: 비, 12도</li>
  <li>제주 밤: 비, 13도</li>
</ul>
<p>목록을 굴려 보세요. 더 볼 것이 있는 쪽에만 그림자가 생겨요.</p>`,
    see: ['background-attachment', 'overflow', 'background', 'fn-radial-gradient', 'animation-timeline', 'html:attr-tabindex'],
    kw: '스크롤 그림자 scroll shadow 스크롤 힌트 더 있음 표시 스크롤 할 수 있음 표시 가장자리 그림자 페이드 효과 넘침 표시 목록 끝 표시 위아래 그림자 스크롤 인디케이터',
  },
  {
    id: 'idea-tooltip', name: '툴팁', ko: '도움말 말풍선', cat: 'idea', lv: 3, kind: 'idea',
    easy: '단추에 마우스를 올리거나 Tab 으로 초점을 옮기면 짧은 도움말이 뜨는 말풍선이에요. 평소에는 visibility: hidden 으로 감춰 두고, :hover 와 :focus-visible 에서 보여 줘요.',
    pro: '툴팁은 단추나 링크처럼 초점이 가는 요소에 달고, role="tooltip" 인 글을 aria-describedby 로 이어 화면 낭독기도 읽게 해요. WCAG 1.4.13 은 이런 말풍선이 마우스를 그 위로 옮겨도 사라지지 않고, 저절로 없어지지 않고, 마우스나 초점을 옮기지 않아도 닫을 수 있어야 한다고 해요. 그래서 사이 틈을 메우고, 닫는 키로 흔히 쓰는 Esc 는 짧은 JS 로 받아요. 2026년부터는 position-area 와 position-try-fallbacks 로 화면 끝에서 자리를 뒤집는 일도 세 브라우저 모두 돼요.',
    tips: ['꼭 알아야 하는 내용은 툴팁에 숨기지 않아요. 손가락으로 쓰는 기기는 마우스를 올릴 수 없어서 보기 어려워요.', '툴팁 안에는 링크나 단추를 넣지 않아요. 누를 것이 필요하면 단추를 눌러 여는 popover 로 만들어요.', '조상에 overflow: hidden 이 있으면 말풍선이 잘려요. popover 로 맨 위 층에 올리면 잘리지 않아요.'],
    code: `.tip {
  position: relative;
  display: inline-block;
}

.tip [role="tooltip"] {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  width: 12rem;
  padding: 6px 10px;
  border-radius: 6px;
  background: #16205e;
  color: #fff;
  visibility: hidden;
}

/* 단추와 말풍선 사이 틈에서도 사라지지 않게 메워요 */
.tip [role="tooltip"]::before {
  content: '';
  position: absolute;
  inset: -8px 0 100%;
}

.tip:hover [role="tooltip"],
.tip :focus-visible + [role="tooltip"] {
  visibility: visible;
}`,
    html: `<p>
  <span class="tip">
    <button type="button" aria-describedby="uv">자외선 지수</button>
    <span role="tooltip" id="uv">
      햇볕이 얼마나 센지 알려 주는 수예요. 클수록 세요.
    </span>
  </span>
  7, 높음
</p>
<p>한낮에는 모자를 쓰고 그늘에서 쉬어요.</p>
<p>마우스를 올리거나 Tab 으로 옮겨 보세요. Esc 로 닫혀요.</p>
<script>
  const tip = document.querySelector('.tip');
  const bubble = tip.querySelector('[role="tooltip"]');
  // Esc 를 누르면 마우스를 치우지 않아도 닫혀요
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') bubble.hidden = true;
  });
  tip.addEventListener('mouseleave', () => { bubble.hidden = false; });
  tip.addEventListener('focusout', () => { bubble.hidden = false; });
</script>`,
    see: ['hover', 'focus-visible', 'anchor-name', 'position-try-fallbacks', 'html:attr-popover', 'html:attr-aria', 'html:role-tooltip'],
    kw: '툴팁 tooltip 말풍선 도움말 풍선 마우스 올리면 설명 호버 설명 title 속성 대신 aria-describedby 키보드 툴팁 Esc 로 닫기 앵커 포지셔닝 접근성 툴팁 사전 설명',
    mdn: 'Web/Accessibility/ARIA/Reference/Roles/tooltip_role',
  },
  {
    id: 'idea-toggle-switch', name: '토글 스위치', ko: '켜고 끄는 스위치', cat: 'idea', lv: 2, kind: 'idea',
    easy: '체크 상자를 밀어서 켜고 끄는 스위치 모양으로 바꿔요. 진짜 checkbox 를 그대로 쓰니 마우스, 키보드, 화면 낭독기로 모두 쓸 수 있어요.',
    pro: 'appearance: none 으로 기본 모양을 끄고, 둥근 틀은 input 에, 손잡이는 ::before 에 그려요. 켜지면 :checked 에서 손잡이를 오른쪽으로 옮겨요. role="switch" 를 더하면 화면 낭독기가 ‘체크됨’ 대신 ‘켜짐’과 ‘꺼짐’으로 알려 줘요. 진짜 checkbox 는 checked 상태가 저절로 전해지니 aria-checked 를 적지 않아요. div 나 button 으로 만들 때만 꼭 적어요. 누르는 순간 바로 적용되는 설정에 쓰고, 저장 단추를 따로 누르는 폼에는 보통 체크 상자가 맞아요.',
    tips: ['켜짐을 색으로만 나타내지 않아요. 손잡이 자리처럼 모양도 달라져야 색을 구분하기 어려운 사람도 알아봐요.', 'label 로 감싸면 글을 눌러도 켜지고, 화면 낭독기가 글을 이름으로 읽어요.', '손잡이를 배경색 대신 테두리로 그리면, 배경이 지워지는 고대비 테마에서도 손잡이가 보여요.'],
    code: `.switch {
  appearance: none;
  position: relative;
  width: 44px;
  height: 24px;
  border: 2px solid #5b6170;
  border-radius: 99px;
  vertical-align: middle;
}

.switch::before {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  border: 8px solid #5b6170;
  border-radius: 50%;
}

.switch:checked {
  border-color: #3451c6;
  background: #3451c6;
}

.switch:checked::before {
  border-color: #fff;
  transform: translateX(20px);
}`,
    html: `<p>
  <label>
    <input type="checkbox" role="switch" class="switch" checked>
    비 소식 알림
  </label>
</p>
<p>
  <label>
    <input type="checkbox" role="switch" class="switch">
    아침마다 날씨 알림
  </label>
</p>
<p>스위치를 누르거나, Tab 으로 옮긴 뒤 스페이스바를 눌러 보세요.</p>`,
    see: ['appearance', 'checked', 'focus-visible', 'idea-custom-checkbox', 'html:input-checkbox', 'html:label'],
    kw: '토글 스위치 toggle switch 온오프 스위치 on off 밀어서 켜기 설정 스위치 스위치 버튼 켜기 끄기 버튼 아이폰 스위치 role switch 체크박스 스위치 모양 스위치 만들기',
    mdn: 'Web/Accessibility/ARIA/Reference/Roles/switch_role',
  },
  {
    id: 'idea-custom-checkbox', name: '체크 상자 꾸미기', ko: '내 모양의 체크 상자', cat: 'idea', lv: 2, kind: 'idea',
    easy: '브라우저가 그려 주는 체크 상자 대신 내가 그린 모양을 쓰는 방법이에요. appearance: none 으로 기본 모양을 끄고, 상자와 체크 표시를 CSS 로 그려요.',
    pro: '색만 바꾸려면 accent-color 한 줄이면 되고, 모양까지 바꿀 때 이 방법을 써요. 진짜 input 을 꾸미는 것이라 누르기, 스페이스바, 폼 보내기, 화면 읽기가 모두 그대로 돼요. 상자는 input 에, 체크 표시는 :checked::before 에 그려요. 체크 표시를 테두리로 그리면 배경이 지워지는 고대비 테마에서도 보여요. 브라우저가 그려 주는 초점 고리는 지우지 말고, :disabled 와 :indeterminate 일 때의 모습도 챙겨요.',
    tips: ['진짜 input 을 display: none 으로 숨기고 옆에 상자를 그리면 키보드로 고를 수 없어요. input 자체를 꾸며요.', '라디오 단추도 같은 방법이에요. border-radius: 50% 를 주고, 체크 표시 대신 가운데 점을 그려요.', 'label 로 감싸면 글을 눌러도 켜져요. 누르는 곳이 넓어져서 휴대폰에서도 편해요.'],
    code: `.check {
  appearance: none;
  width: 20px;
  height: 20px;
  border: 2px solid #5b6170;
  border-radius: 5px;
  vertical-align: middle;
}

.check:checked {
  border-color: #3451c6;
  background: #3451c6;
}

.check:checked::before {
  content: '';
  display: block;
  width: 4px;
  height: 9px;
  margin: 1px auto 0;
  border: solid #fff;
  border-width: 0 2px 2px 0;
  rotate: 45deg;
}

.check:disabled { opacity: 0.5; }`,
    html: `<p>
  <label>
    <input type="checkbox" class="check" checked>
    우산
  </label>
</p>
<p>
  <label>
    <input type="checkbox" class="check">
    충전기
  </label>
</p>
<p>
  <label>
    <input type="checkbox" class="check" checked disabled>
    지도 (이미 챙겼어요)
  </label>
</p>`,
    see: ['appearance', 'accent-color', 'checked', 'focus-visible', 'idea-toggle-switch', 'html:input-checkbox'],
    kw: '체크박스 꾸미기 커스텀 체크박스 custom checkbox 체크박스 디자인 체크 표시 바꾸기 체크박스 모양 둥근 체크박스 체크박스 크기 키우기 라디오 버튼 꾸미기',
    mdn: 'Learn_web_development/Extensions/Forms/Advanced_form_styling',
  },
  {
    id: 'idea-has-patterns', name: ':has() 쓰임새', ko: '안을 보고 바깥 꾸미기', cat: 'idea', lv: 3, kind: 'idea',
    easy: ':has() 로 안에 든 것, 뒤에 오는 것, 다른 곳의 상태를 보고 요소를 꾸미는 방법들이에요. 그림이 든 카드만 모양을 바꾸거나, 상자를 켜서 목록을 거르는 일을 JS 없이 해요.',
    pro: '자주 쓰는 꼴은 넷이에요. .card:has(img) 는 안에 든 것을 보고, li:has(~ [aria-current]) 는 뒤에 오는 형제를 봐서 앞쪽 형제를 골라요. ul:has(> :nth-child(4)) 는 자식이 넷 이상인지 세고, .page:has(#rain:checked) .sunny 는 떨어진 곳의 상태로 다른 곳을 바꿔요. 괄호 안에 브라우저가 모르는 선택자가 하나라도 있으면 규칙 전체가 버려지니, 그럴 걱정이 있으면 :has(:is(…)) 처럼 감싸서 모르는 것만 빠지게 해요.',
    tips: ['.card:not(:has(img)) 는 그림이 없는 카드이고, .card:has(:not(img)) 는 그림 아닌 요소가 든 카드예요.', ':nth-child 는 display: none 으로 숨긴 요소도 세요. 그래서 걸러서 두 곳만 남아도 두 단 그대로예요.', '이렇게 걸러도 몇 곳이 남았는지 화면 낭독기가 저절로 읽어 주지는 않아요. 알려야 하면 role="status" 상자에 JS 로 적어요.'],
    code: `.card {
  margin-bottom: 8px;
  padding: 8px 12px;
  background: #dbe1ff;
}

.card p { margin: 0; }

/* 글만 든 카드는 그대로 두고, 그림이 든 카드만 옆으로 놓아요 */
.card:has(img) {
  display: flex;
  align-items: center;
  gap: 12px;
}

/* 지금 단계보다 앞에 있는 형제를 모두 골라요 */
li:has(~ [aria-current]) { text-decoration: line-through; }

/* 목록 밖에 있는 상자의 상태로 목록을 걸러요 */
.page:has(#rain:checked) .sunny { display: none; }

/* 넷 이상이면 두 단으로 나눠 자리를 아껴요 */
ul:has(> :nth-child(4)) { columns: 2; }`,
    html: `<div class="page">
  <div class="card">
    <img src="mountain.svg" alt="" width="64" height="40">
    <p>강릉: 그림이 있어서 나란히 놓여요.</p>
  </div>
  <div class="card">
    <p>전주: 그림이 없어서 글만 놓여요.</p>
  </div>
  <ol>
    <li>날짜 고르기</li>
    <li>숙소 고르기</li>
    <li aria-current="step">짐 싸기 (지금)</li>
    <li>떠나기</li>
  </ol>
  <label><input type="checkbox" id="rain"> 비 오는 곳만</label>
  <ul>
    <li class="sunny">서울 맑음</li>
    <li>부산 비</li>
    <li class="sunny">제주 맑음</li>
    <li>강릉 비</li>
  </ul>
</div>`,
    since: 2023,
    see: ['has', 'not', 'is', 'nth-child', 'sel-sibling', 'checked', 'pick-has-image'],
    kw: '해즈 패턴 부모 선택자 활용 앞 형제 이전 형제 선택 개수 세기 수량 쿼리 quantity query 필터 거르기 JS 없이 상태 parent selector previous sibling',
    mdn: 'Web/CSS/:has',
  },
  {
    id: 'idea-container-query', name: '컨테이너 쿼리', ko: '칸 너비에 맞추는 부품', cat: 'idea', lv: 3, kind: 'idea',
    easy: '화면이 아니라 놓인 칸의 너비를 보고 부품의 모양을 바꾸는 방법이에요. 같은 카드를 넓은 본문에 두면 옆으로, 좁은 곁 칸에 두면 위아래로 놓이게 해요.',
    pro: '카드를 감싼 자리에 container: trip / inline-size 를 주고, 넓을 때의 꾸밈을 @container trip (…) 안에 적어요. 조건으로 칸 자신은 꾸밀 수 없어서 칸과 카드를 두 겹으로 나눠요. 칸의 너비는 내용을 보고 정하지 않으니, 그냥 둔 플렉스 아이템이나 1fr 옆의 auto 칸처럼 내용에 맞추는 자리에서는 0 으로 줄어요. flex: 1 이나 1fr 로 너비를 줘요. 글자와 여백에는 칸 너비의 1% 인 cqi 를 쓸 수 있고, 조건에 적은 em 은 칸의 글자 크기로 셈해요.',
    tips: ['페이지 뼈대는 @media 로, 그 안에 놓이는 부품은 @container 로 나누면 부품을 어디로 옮겨도 그대로 쓸 수 있어요.', '좁은 칸의 모양을 기본으로 적고 넓을 때만 바꾸면, 이 기능을 모르는 옛 브라우저에서도 읽을 수 있어요.', '2026년부터는 @container style(--tone: warm) 처럼 변수의 값도 물을 수 있어요. 이때는 container-type 이 없어도 돼요.'],
    code: `.page {
  display: grid;
  grid-template-columns: 1fr 120px;
  gap: 12px;
}

/* 카드가 아니라 카드를 감싼 자리를 칸으로 삼아요 */
.slot { container: trip / inline-size; }

.card {
  display: grid;
  gap: 8px;
  padding: 10px;
  background: #dbe1ff;
}

.card img { width: 100%; }

.card h3 {
  margin: 0;
  font-size: clamp(1rem, 7cqi, 1.5rem);
}

@container trip (min-width: 160px) {
  .card { grid-template-columns: 40% 1fr; }
}`,
    html: `<div class="page">
  <main class="slot">
    <article class="card">
      <img src="mountain.svg" alt="">
      <div>
        <h3>강릉</h3>
        맑음, 18도
      </div>
    </article>
  </main>
  <aside class="slot">
    <article class="card">
      <img src="mountain.svg" alt="">
      <div>
        <h3>강릉</h3>
        맑음, 18도
      </div>
    </article>
  </aside>
</div>
<p>같은 카드인데 넓은 칸에서만 그림이 글 옆에 놓여요.</p>`,
    since: 2023,
    see: ['at-container', 'container', 'container-type', 'unit-cq', 'idea-responsive', 'idea-card-grid'],
    kw: 'container query 컴포넌트 반응형 부품 단위 반응형 카드 재사용 사이드바 부모 너비 cqi @container 미디어 쿼리 차이 스타일 쿼리',
    mdn: 'Web/CSS/Guides/Containment/Container_queries',
  },
  {
    id: 'idea-cascade-layers', name: '캐스케이드 레이어', ko: 'CSS 를 계층으로 나누기', cat: 'idea', lv: 3, kind: 'idea',
    easy: 'CSS 를 남이 만든 것, 내 부품, 마지막 덧칠 같은 계층으로 나누고, 어느 계층이 이길지 맨 앞 한 줄에 적어 두는 방법이에요. 선택자의 세기로 다투지 않아도 돼요.',
    pro: '맨 앞에 @layer vendor, parts, tweaks; 를 적으면 뒤에 적은 계층이 이기고, 차례는 이름이 처음 나온 대로 굳어서 파일이 붙는 차례가 바뀌어도 그대로예요. 이 한 줄은 @import 보다 앞에 적을 수 있어서, 바로 뒤에서 @import url(…) layer(vendor) 로 남의 CSS 를 계층에 담아요. 계층 안에 또 계층을 두면 parts.card 처럼 점으로 이어 부르고, 바깥 계층에 바로 적은 규칙이 안쪽 계층을 이겨요.',
    tips: ['계층에 넣지 않은 CSS 가 모든 계층을 이겨요. 옛 CSS 가 있는 사이트라면 새 것보다 옛 것부터 계층에 담아요.', '!important 는 차례가 거꾸로라 앞 계층이 이겨요. vendor 에 든 !important 는 뒤 계층에서 덮어쓸 수 없어요.', 'link 태그에는 계층을 정하는 속성이 없어요. 남의 CSS 파일은 @import 로 부르거나 빌드 도구로 계층에 담아요.'],
    code: `/* 차례를 먼저 못 박아서 아래 블록의 순서는 상관없어요 */
@layer vendor, parts, tweaks;

@layer tweaks {
  .wide { width: 100%; }
}

@layer parts {
  .btn {
    width: 140px;
    background: #3451c6;
  }
}

/* 남이 만든 CSS 라고 쳐요. 실제로는 @import 로 여기에 담아요 */
@layer vendor {
  #app .btn.btn {
    width: auto;
    padding: 10px 16px;
    border: 0;
    background: #5b6170;
    color: #fff;
  }
}`,
    html: `<div id="app">
  <p><button class="btn">일정 보기</button></p>
  <p><button class="btn wide">여행 떠나기</button></p>
</div>
<p>vendor 의 선택자가 더 세고 맨 뒤에 있어도 파랑이 이겨요.</p>
<p>@layer 줄에서 vendor 를 맨 끝으로 옮기면 회색이 이겨요.</p>`,
    since: 2022,
    see: ['at-layer', 'idea-cascade', 'idea-specificity', 'idea-important', 'at-import', 'val-revert-layer'],
    kw: 'cascade layers 캐스케이드레이어 계층 구조 CSS 정리 프레임워크 덮어쓰기 라이브러리 이기기 명시도 싸움 리셋 유틸리티 파일 나누기 아키텍처 import layer',
    mdn: 'Learn_web_development/Core/Styling_basics/Cascade_layers',
  },
  {
    id: 'idea-color-tokens', name: '색 토큰', ko: '쓰임으로 이름 붙인 색', cat: 'idea', lv: 3, kind: 'idea',
    easy: '색에 파랑 600 같은 색 이름과, 바탕 · 글자 · 강조 같은 쓰임 이름을 두 단으로 붙여 두는 방법이에요. 부품은 쓰임 이름만 쓰니 한 곳만 고치면 모두 바뀌어요.',
    pro: '첫째 단에는 실제 색을, 둘째 단에는 --bg: var(--blue-100) 처럼 그 색을 어디에 쓰는지를 적고, 부품에서는 둘째 단만 써요. 변수에 담은 light-dark() 는 쓰는 요소의 color-scheme 으로 밝은 쪽과 어두운 쪽이 갈려서, 화면 한쪽만 어둡게 하려면 거기에 color-scheme: dark 만 주면 돼요. 옅은 테두리 같은 색은 color-mix() 로 있는 색에서 만들면 색 이름이 끝없이 늘지 않아요. light-dark() 는 2024년, color-mix() 는 2023년부터 모든 주요 브라우저가 알아들어요.',
    tips: ['var() 로 이은 변수는 적어 둔 요소에서 값이 굳어요. 한 부분만 색을 바꾸려면 --blue-100 이 아니라 --bg 를 거기서 다시 적어요.', '@property 로 색이라고 등록한 변수에서는 light-dark() 가 적은 곳에서 먼저 정해져서 안쪽의 color-scheme 을 따르지 않아요.', '--bg 와 --text 처럼 함께 쓸 짝을 정해 명암 대비를 재 두면, 어느 부품에 써도 읽기 쉬워요.'],
    code: `:root {
  /* 첫째 단: 색 이름. 실제 색은 여기에만 적어요 */
  --blue-100: #dbe1ff;
  --blue-300: #9aa5e8;
  --blue-600: #3451c6;
  --blue-900: #16205e;

  /* 둘째 단: 쓰임 이름. 부품은 이것만 써요 */
  --bg: light-dark(var(--blue-100), var(--blue-900));
  --text: light-dark(var(--blue-900), var(--blue-100));
  --accent: light-dark(var(--blue-600), var(--blue-300));
}

.light { color-scheme: light; }
.dark { color-scheme: dark; }

.card {
  margin-bottom: 8px;
  padding: 12px;
  border: 2px solid color-mix(in srgb, var(--text) 30%, var(--bg));
  background: var(--bg);
  color: var(--text);
}

.card b { color: var(--accent); }`,
    html: `<div class="card light">
  <b>제주</b> 맑음, 18도
</div>
<div class="card dark">
  <b>제주</b> 맑음, 18도
</div>
<p>두 카드의 꾸밈은 같고 color-scheme 만 달라요.</p>
<p>--blue-600 을 #b3400a 로 바꾸면 밝은 쪽 강조색이 바뀌어요.</p>`,
    see: ['idea-custom-property', 'idea-dark-mode', 'fn-light-dark', 'fn-color-mix', 'color-scheme', 'idea-spacing-scale'],
    kw: '컬러 토큰 color token 디자인 토큰 design token 디자인 시스템 팔레트 시맨틱 컬러 semantic 테마 색 변수 이름 짓기 브랜드 색 바꾸기',
  },
  {
    id: 'idea-spacing-scale', name: '간격 단계', ko: '정한 간격만 골라 쓰기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '여백을 그때그때 정하지 않고, 미리 정해 둔 몇 단계에서만 골라 쓰는 방법이에요. 4, 8, 16, 32픽셀처럼 단계가 적으면 화면이 가지런해 보여요.',
    pro: '단계는 --space-1 같은 변수에 rem 으로 담아요. 사용자가 글자를 키우면 간격도 같이 커져요. 요소끼리의 사이는 부모가 정하게 해요. 나란한 것은 gap 으로 띄우고, 글이 이어지는 곳은 > * + * 로 둘째부터 위 여백을 줘요. 그러면 부품 자신은 바깥 여백이 없어서 어디에 두어도 맞아요. 관계가 가까우면 좁게, 멀면 넓게 띄우면 선을 긋지 않아도 묶음이 보여요.',
    tips: ['> * + * 는 첫째를 display: none 으로 숨겨도 둘째 위에 틈이 남아요. gap 은 숨긴 것의 틈을 만들지 않아요.', '--flow 는 안쪽 요소까지 물려받아요. .flow 안에 .flow 를 또 둔다면 .flow > * 에 --flow: initial 을 적어 끊어요.', '테두리 굵기나 1~2픽셀 자리 맞춤은 글자를 따라 커질 까닭이 없으니 단계에 넣지 않고 px 로 적어요.'],
    code: `:root {
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 1rem;
  --space-4: 2rem;
}

.flow > * { margin-block: 0; }

.flow > * + * {
  margin-block-start: var(--flow, var(--space-3));
}

/* 제목은 앞글과 떼고 뒷글에 붙여야 한 묶음으로 보여요 */
.flow > h3 { --flow: var(--space-4); }
.flow > h3 + * { --flow: var(--space-1); }

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.tags span {
  padding: var(--space-1) var(--space-2);
  background: #dbe1ff;
}`,
    html: `<article class="flow">
  <h3>제주 이틀</h3>
  <p>첫날은 서쪽 바닷가를 걸어요.</p>
  <p class="tags">
    <span>우산</span>
    <span>물병</span>
    <span>모자</span>
  </p>
  <h3>강릉 하루</h3>
  <p>아침 기차를 타고 바다로 가요.</p>
  <p>저녁에는 시장에 들러요.</p>
</article>`,
    see: ['gap', 'margin', 'unit-rem', 'idea-custom-property', 'idea-margin-collapse', 'sel-next'],
    kw: '스페이싱 스케일 spacing scale 여백 체계 간격 토큰 디자인 토큰 8픽셀 그리드 8pt 수직 리듬 올빼미 선택자 owl stack 스택 여백 통일 일정한 간격',
  },
] satisfies CssEntry[]

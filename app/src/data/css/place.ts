// 만들기 · 화면 짜기: 페이지의 큰 틀. 그림은 w(화면 너비)만큼의 작은 화면으로 보여 줘요
import type { CssEntry } from '../../types'

export default [
  {
    id: 'make-sidebar', name: '옆 메뉴와 본문', ko: '두 칸 화면', cat: 'place', lv: 2, kind: 'make', w: 480,
    easy: '왼쪽에는 메뉴, 오른쪽에는 글이 있는 화면이에요. 화면이 좁아지면 메뉴가 위로 올라가요.',
    pro: 'grid-template-columns 에 메뉴의 너비와 1fr 을 적어 두 칸으로 나눠요. 본문 칸을 minmax(0, 1fr) 로 적으면 긴 표나 코드가 있어도 칸이 밀려나지 않아요. 메뉴는 position: sticky 로 붙여 두면 긴 글을 읽는 동안에도 보여요. align-items: start 가 없으면 메뉴의 키가 본문만큼 늘어나서 붙지 않아요.',
    tips: ['Tab 키와 화면 낭독기는 HTML 에 적은 차례를 따라요. 좁은 화면에서 보일 차례대로 적어 둬요.', '나누는 자리(600px)는 기기가 아니라 글이 답답해지는 너비로 정해요.'],
    html: `<div class="page">
  <nav class="side">
    <a href="#">서울</a>
    <a href="#">부산</a>
    <a href="#">제주</a>
  </nav>
  <main>
    <h1>제주 여행</h1>
    <p>첫날은 바닷가를 걷고 귤밭에 들러요.</p>
    <p>둘째 날은 비가 와서 박물관에 가요.</p>
    <p>마지막 날은 아침 시장에 들렀다 돌아와요.</p>
  </main>
</div>`,
    code: `.page {
  display: grid;
  grid-template-columns: 120px minmax(0, 1fr);
  gap: 24px;
  align-items: start;
}
.side {
  position: sticky;
  top: 16px;
  display: grid;
  gap: 4px;
  padding: 12px;
  border-radius: 12px;
  background: #eef0ff;
}
.side a {
  padding: 10px 12px;
  border-radius: 8px;
  color: #16205e;
  font-weight: 600;
  text-decoration: none;
}
.side a:hover { background: #dbe1ff; }

@media (max-width: 600px) {
  .page { grid-template-columns: 1fr; }
  .side {
    position: static;
    grid-auto-flow: column;
  }
}`,
    see: ['grid-template-columns', 'position-sticky', 'fn-minmax', 'make-holy-grail', 'make-app-shell', 'at-media'],
    kw: '사이드바 레이아웃 2단 왼쪽 메뉴 옆메뉴 두 단 구성 블로그 문서 사이트 sidebar',
  },
  {
    id: 'make-holy-grail', name: '머리 · 양옆 · 꼬리', ko: '다섯 칸짜리 페이지', cat: 'place', lv: 2, kind: 'make', w: 520,
    easy: '위에 머리말, 아래에 꼬리말을 두고 그 사이에 메뉴와 본문과 곁글을 나란히 놓아요. 볼 것이 많은 사이트에서 자주 만나는 틀이에요. 휴대폰에서는 위아래로 쌓여요.',
    pro: 'grid-template-areas 에 화면을 글자로 그려요. 따옴표 하나가 한 줄이고, 같은 이름을 이어 적으면 칸이 합쳐져요. 가운데 줄만 1fr 이라서 글이 짧아도 꼬리말은 바닥에 있어요. 좁은 화면에서는 이 그림만 한 칸짜리로 다시 그려요. HTML 은 그대로예요. 그리드가 없던 때에는 만들기가 몹시 까다로워서 성배(holy grail)라는 별명이 붙었어요.',
    tips: ['줄마다 칸 수가 다르면 grid-template-areas 가 통째로 무시돼요. 비워 둘 칸에는 점(.)을 하나 적어요.', '개발자 도구에서 그리드 딱지를 켜면 칸을 나눈 선이 겹쳐 보여요. 크롬과 사파리는 레이아웃 탭에서 영역 이름도 켜야 이름까지 나와요.'],
    html: `<div class="page">
  <header>나의 여행 기록</header>
  <nav>
    <a href="#">서울</a>
    <a href="#">강릉</a>
    <a href="#">제주</a>
  </nav>
  <main>
    <h1>제주 여행</h1>
    <p>첫날은 바닷길을 걷고 귤밭에 들렀어요.</p>
  </main>
  <aside>내일은 비가 와요. 우산을 챙겨요.</aside>
  <footer>봄이 적었어요.</footer>
</div>`,
    code: `body { margin: 0; }
.page {
  display: grid;
  grid-template-areas:
    'head head head'
    'menu main side'
    'foot foot foot';
  grid-template-columns: 96px minmax(0, 1fr) 132px;
  grid-template-rows: auto 1fr auto;
  /* 실제 페이지에서는 100dvh 로 적어요 */
  min-height: 338px;
  word-break: keep-all;
}
.page > * { padding: 14px 18px; }
header {
  grid-area: head;
  background: #16205e;
  color: #fff;
  font-weight: 700;
}
nav {
  grid-area: menu;
  background: #dbe1ff;
}
main { grid-area: main; }
aside {
  grid-area: side;
  background: #fff1c2;
}
footer {
  grid-area: foot;
  background: #dcebdf;
}
nav a {
  display: block;
  padding: 8px 0;
  color: #16205e;
}
h1 {
  margin: 0;
  font-size: 24px;
}

@media (max-width: 480px) {
  .page {
    grid-template-areas: 'head' 'menu' 'main' 'side' 'foot';
    grid-template-columns: 1fr;
    grid-template-rows: auto;
  }
  nav a {
    display: inline-block;
    padding-right: 24px;
  }
}`,
    see: ['grid-template-areas', 'grid-area', 'unit-fr', 'make-sidebar', 'idea-sticky-footer', 'html:main'],
    kw: '성배 레이아웃 3단 레이아웃 홀리 그레일 헤더 푸터 사이드바 본문 머리말 꼬리말 holy grail layout',
  },
  {
    id: 'make-split', name: '반반 화면', ko: '왼쪽 그림, 오른쪽 글', cat: 'place', lv: 2, kind: 'make', w: 560,
    easy: '화면을 반으로 갈라 한쪽에는 사진을, 다른 쪽에는 글을 둬요. 하나를 힘주어 소개할 때 알맞고, 좁아지면 위아래로 쌓여요.',
    pro: 'grid-template-columns: 1fr 1fr 로 반씩 나누고, 사진은 제 칸을 100% 로 채워요. object-fit: cover 가 없으면 칸의 비율에 맞추느라 사진이 찌그러져요. height: 0 과 min-height: 100% 는 짝이에요. 세로로 긴 사진이 화면을 제 키만큼 늘리지 못하게 높이를 0 으로 내놓고, 정해진 줄의 높이만큼 다시 채워요. 글은 align-self: center 로 세로 가운데에 와요.',
    tips: ['여럿을 이어 놓을 때는 .split:nth-child(even) img 에 order: 1 을 줘요. 좌우가 번갈아 바뀌어 덜 지루해요.', '글 쪽이 휑해 보여도 글을 늘리지 않아요. 3fr 2fr 처럼 사진에 자리를 더 주면 돼요.'],
    html: `<section class="split">
  <img src="mountain.svg" alt="해가 뜬 산">
  <div class="text">
    <h2>산에서 맞는 아침</h2>
    <p>어두울 때 올라 첫 해를 봐요.</p>
    <a class="go" href="#">일정 보기</a>
  </div>
</section>`,
    code: `body { margin: 0; }
.split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 364px;
  background: #fff1c2;
}
.split img {
  width: 100%;
  height: 0;
  min-height: 100%;
  object-fit: cover;
}
.text {
  align-self: center;
  padding: 24px 32px;
}
.text h2 {
  margin: 0;
  font-size: 26px;
  line-height: 1.3;
}
.go {
  display: inline-block;
  padding: 10px 22px;
  border-radius: 22px;
  background: #16205e;
  color: #fff;
  text-decoration: none;
}
.go:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}

@media (max-width: 480px) {
  .split { grid-template-columns: 1fr; }
  .split img {
    height: 200px;
    min-height: 0;
  }
}`,
    see: ['unit-fr', 'fit-cover', 'align-self', 'min-height', 'make-overlap', 'order'],
    kw: '반반 레이아웃 화면 반으로 나누기 50 50 이미지와 텍스트 나란히 좌우 분할 split screen two column',
  },
  {
    id: 'make-app-shell', name: '앱 화면 틀', ko: '가운데만 굴리는 화면', cat: 'place', lv: 2, kind: 'make', w: 400,
    easy: '머리말과 아래 탭은 제자리에 있고 가운데 목록만 굴러가요. 휴대폰 앱처럼 쓰는 화면에 알맞은 틀이에요.',
    pro: '화면 높이의 그리드를 auto 1fr auto 세 줄로 나누고, 가운데 칸에만 overflow-y: auto 를 줘요. 머리말과 탭이 position: fixed 로 떠 있는 것이 아니라 제 줄을 차지해요. 그래서 글이 그 뒤에 가려지지 않고 본문에 여백을 따로 줄 일도 없어요. overscroll-behavior: contain 은 목록 끝에서 더 굴려도 바깥 페이지가 따라 움직이지 않게 해요.',
    tips: ['굴리는 상자가 칸보다 더 안쪽에 있으면 1fr 이 줄어들지 않아 화면이 길어져요. 그때는 minmax(0, 1fr) 로 적어요.', '이 틀에서는 휴대폰의 주소창이 접히지 않아요. 글을 읽는 페이지라면 문서 전체를 굴리는 편이 나아요.'],
    html: `<div class="app">
  <header>나의 여행 기록</header>
  <main>
    <a href="#">첫째 날, 서울</a>
    <a href="#">둘째 날, 강릉</a>
    <a href="#">셋째 날, 부산</a>
    <a href="#">넷째 날, 제주</a>
    <a href="#">다섯째 날, 전주</a>
  </main>
  <nav>
    <a href="#" aria-current="page">기록</a>
    <a href="#">지도</a>
    <a href="#">찾기</a>
  </nav>
</div>`,
    code: `body { margin: 0; }
.app {
  display: grid;
  grid-template-rows: auto 1fr auto;
  /* 실제 화면에서는 100dvh 로 적어요 */
  height: 260px;
}
header {
  padding: 10px 18px;
  background: #16205e;
  color: #fff;
  font-weight: 700;
}
main {
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 2px 16px 12px;
  background: #e8ecf7;
}
main a {
  display: block;
  margin-top: 10px;
  padding: 11px 16px;
  border-radius: 12px;
  background: #fff;
  color: #1b1d22;
  text-decoration: none;
}
nav {
  display: flex;
  background: #ffd65a;
}
nav a {
  flex: 1;
  padding: 10px 0;
  color: #16205e;
  text-align: center;
  text-decoration: none;
}
nav [aria-current] {
  box-shadow: inset 0 4px #16205e;
  font-weight: 700;
}
a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: -3px;
}`,
    see: ['grid-template-rows', 'overflow-auto', 'overscroll-behavior', 'unit-dvh', 'make-tab-bar', 'idea-sticky-header'],
    kw: '앱 레이아웃 머리말 고정 가운데만 스크롤 전체 화면 틀 본문만 굴리기 웹앱 뼈대 app shell layout',
  },
  {
    id: 'make-header', name: '로고와 메뉴', ko: '양 끝에 붙는 머리말', cat: 'place', lv: 2, kind: 'make', w: 480,
    easy: '로고는 왼쪽 끝에, 메뉴는 오른쪽 끝에 붙어요. 자리가 모자라면 메뉴가 로고 아래로 내려와 한 줄을 채워요.',
    pro: '로고의 margin-right: auto 가 남는 너비를 모두 가져가서 메뉴를 반대쪽 끝으로 밀어요. justify-content: space-between 으로도 돼요. 다만 가운데에 하나를 더 넣으면 그것이 어중간한 곳에 떠요. align-items: center 는 글자 크기가 다른 로고와 메뉴를 세로 가운데에 맞춰요. 좁아지면 flex-wrap: wrap 이 메뉴를 다음 줄로 내려 보내요.',
    tips: ['메뉴 사이는 margin 말고 a 의 padding 으로 벌려요. margin 으로 벌린 틈은 눌러도 아무 일이 없어요.', '메뉴가 여섯 개쯤 되면 두 줄로도 어수선해요. 좁은 화면에서는 단추 하나로 접어 둬요.'],
    html: `<header class="bar">
  <a class="logo" href="#">여행 기록</a>
  <nav>
    <a href="#">서울</a>
    <a href="#">제주</a>
    <a href="#">지도</a>
    <a class="write" href="#">글쓰기</a>
  </nav>
</header>
<main>
  <h1>오늘은 어디로 갈까요?</h1>
</main>`,
    code: `body { margin: 0; }
.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  padding: 10px 14px;
  background: #16205e;
}
.bar a {
  display: block;
  padding: 10px 12px;
  color: #fff;
  text-decoration: none;
}
.bar a:hover { text-decoration: underline; }
.bar .logo {
  margin-right: auto;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.2;
}
.bar nav { display: flex; }
.bar .write {
  margin-left: 6px;
  border-radius: 10px;
  background: #ffd65a;
  color: #16205e;
  font-weight: 700;
}
.bar a:focus-visible {
  outline: 3px solid #ffd65a;
  outline-offset: 2px;
}
main {
  padding: 84px 26px 118px;
  background: #dbe1ff;
}
h1 { margin: 0; }

@media (max-width: 480px) {
  .bar nav {
    flex: 1 0 100%;
    justify-content: space-between;
  }
}`,
    see: ['margin-auto', 'justify-space-between', 'flex-wrap', 'align-center', 'idea-sticky-header', 'html:make-nav', 'make-menu-icon'],
    kw: '상단바 헤더 만들기 네비게이션 바 로고 왼쪽 메뉴 오른쪽 양 끝 정렬 상단 메뉴 navbar header nav',
  },
  {
    id: 'make-gallery', name: '사진 바둑판', ko: '칸 수가 바뀌는 사진첩', cat: 'place', lv: 2, kind: 'make', w: 420,
    easy: '크기가 제각각인 사진을 같은 크기의 정사각형으로 잘라 줄을 맞춰요. 화면이 넓어지면 한 줄에 들어가는 사진이 늘어나요.',
    pro: '정하는 것은 칸의 가장 작은 너비 110px 뿐이에요. 몇 칸이 될지는 auto-fill 이 화면을 보고 정해요. 너비가 바뀌는 칸을 정사각형으로 지키는 일은 aspect-ratio: 1 이 맡아요. 가로로 길든 세로로 길든 object-fit: cover 가 가운데를 남기고 잘라요. 사진이 두 장뿐일 때도 크기는 그대로예요. auto-fit 이었다면 두 장이 남은 자리까지 늘어나요.',
    tips: ['얼굴이 위쪽에서 잘리면 object-position: 50% 20% 처럼 남길 자리를 위로 올려요.', 'loading="lazy" 로 늦게 받는 사진도 aspect-ratio 가 자리를 미리 잡아 줘요. 화면이 덜컹거리지 않아요.'],
    html: `<div class="photos">
  <a href="#"><img src="mountain.svg" alt="해가 뜬 산"></a>
  <a href="#"><img src="night.svg" alt="별이 뜬 밤"></a>
  <a href="#"><img src="weather.svg" alt="구름 낀 낮"></a>
  <a href="#"><img src="night.svg" alt="산 위의 달"></a>
  <a href="#"><img src="weather.svg" alt="갠 하늘"></a>
  <a href="#"><img src="mountain.svg" alt="푸른 산"></a>
</div>`,
    code: `.photos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
  gap: 8px;
  padding: 0 12px;
}
.photos a {
  overflow: hidden;
  border-radius: 12px;
  background: #dbe1ff;
}
.photos img {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  transition: scale 0.3s;
}
.photos a:hover img { scale: 1.1; }
.photos a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .photos img { transition: none; }
}`,
    see: ['grid-auto-fill', 'vs-auto-fit-fill', 'aspect-ratio', 'fit-cover', 'object-position', 'make-zoom-photo'],
    kw: '갤러리 사진 목록 정사각형 썸네일 격자 사진첩 바둑판 배열 반응형 이미지 그리드 photo gallery grid 사진갤러리 사진여러장나란히',
  },
  {
    id: 'make-masonry', name: '벽돌처럼 쌓기', ko: '키가 다른 카드 채우기', cat: 'place', lv: 3, kind: 'make', w: 420,
    easy: '키가 저마다 다른 카드를 빈틈없이 쌓아요. 사진과 짧은 글이 섞인 게시판에서 많이 봐요.',
    pro: 'columns: 120px 은 단 하나의 너비만 정해요. 몇 단이 될지는 화면이 정해서 넓어지면 단이 늘어요. 원래 글을 신문처럼 나누는 속성이라, 카드는 첫 단을 위에서 아래로 채운 다음 옆 단으로 넘어가요. 번호를 보면 2 가 1 의 옆이 아니라 아래에 있어요. break-inside: avoid 가 없으면 카드 하나가 두 단에 걸쳐 잘려요. 위아래 사이는 카드의 margin 으로 띄워요.',
    tips: ['새 글이 맨 윗줄에 나란히 보여야 하면 맞지 않아요. 둘째 글이 첫째 글의 아래로 가요.', '가로 차례를 지키며 쌓아 주는 display: grid-lanes 가 새로 나왔어요. 아직은 사파리에서만 돼요(26.4 부터).'],
    html: `<div class="wall">
  <article><img src="mountain.svg" alt="">1 산에 올랐어요</article>
  <article class="gold">2 귤이 달아요</article>
  <article class="blue">3 바람이 세서 모자를 꼭 잡고 걸었어요</article>
  <article class="green">4 우산을 두고 와서 비를 맞았어요</article>
  <article><img src="night.svg" alt="">5 별이 많아요</article>
  <article class="gold">6 지도를 샀어요</article>
</div>`,
    code: `.wall {
  columns: 120px;
  column-gap: 10px;
}
.wall article {
  break-inside: avoid;
  margin-bottom: 10px;
  padding: 10px 12px;
  border-radius: 12px;
  background: #e8ebf0;
  font-size: 14px;
  word-break: keep-all;
}
.wall img {
  display: block;
  width: 100%;
  margin-bottom: 8px;
  border-radius: 6px;
}
.wall .blue { background: #dbe1ff; }
.wall .gold { background: #ffe9a8; }
.wall .green { background: #d3e8d8; }`,
    see: ['columns', 'break-inside', 'column-width', 'vs-gap-margin', 'make-gallery', 'grid-dense'],
    kw: '메이슨리 벽돌 쌓기 높이가 다른 카드 빈틈없이 배치 사진 게시판 핀 모양 목록 masonry layout waterfall',
  },
  {
    id: 'make-bento', name: '크고 작은 칸', ko: '도시락처럼 나눈 화면', cat: 'place', lv: 2, kind: 'make', w: 480,
    easy: '도시락 통처럼 크고 작은 칸을 섞어 한 화면에 담아요. 가장 먼저 보여 주고 싶은 것이 큰 칸에 들어가요.',
    pro: '바탕이 되는 칸은 모두 같은 크기이고, 큰 것만 span 2 로 두 칸씩 차지해요. 사이의 간격까지 덮어서 옆의 작은 칸 둘과 끝이 딱 맞아요. 줄의 높이는 grid-auto-rows 로 똑같이 정했어요. 안 정하면 든 글의 양에 따라 줄마다 높이가 달라져요. 구멍이 나는지는 칸 수를 더해 보면 알아요. 여기서는 4, 2, 1, 1, 2, 1, 1 을 더해 열두 칸이라 네 칸짜리 줄 셋이 꽉 차요. 두 칸으로 줄여도 여섯 줄에 딱 맞아요.',
    tips: ['글이 길어지면 정해 둔 높이를 넘쳐요. grid-auto-rows: minmax(86px, auto) 로 적으면 그 줄만 늘어나요.', '큰 칸은 하나만 둬요. 둘이 되면 어디부터 봐야 할지 눈이 망설여요.'],
    html: `<div class="bento">
  <section class="big"><h2>제주</h2></section>
  <section class="wide navy"><b>24도</b> 맑음</section>
  <section class="gold"><b>10%</b> 비</section>
  <section class="blue"><b>약함</b> 바람</section>
  <section class="wide green"><b>19시 40분</b> 해 지는 때</section>
  <section class="blue"><b>3장</b> 지도</section>
  <section class="gold"><b>2일</b> 남은 날</section>
</div>`,
    code: `.bento {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 86px;
  gap: 10px;
}
.bento section {
  padding: 14px 16px;
  border-radius: 18px;
  font-size: 14px;
}
.bento b {
  display: block;
  font-size: 22px;
  line-height: 1.3;
}
.bento .big {
  grid-row: span 2;
  grid-column: span 2;
  background: url('mountain.svg') center / cover;
}
.bento h2 { margin: 0; }
.bento .wide { grid-column: span 2; }
.navy {
  background: #16205e;
  color: #fff;
}
.gold { background: #ffe08a; }
.blue { background: #dbe1ff; }
.green { background: #d3e8d8; }

@media (max-width: 480px) {
  .bento { grid-template-columns: 1fr 1fr; }
}`,
    see: ['grid-span', 'grid-template-rows', 'grid-dense', 'gap', 'make-dashboard', 'make-magazine'],
    kw: '벤토 그리드 도시락 레이아웃 크고 작은 카드 격자 타일 화면 위젯 배치 bento grid tiles',
  },
  {
    id: 'make-magazine', name: '잡지 첫 장', ko: '큰 글 옆 작은 글', cat: 'place', lv: 2, kind: 'make', w: 560,
    easy: '가장 중요한 글 하나를 큰 사진과 함께 왼쪽에 두고, 나머지 글은 오른쪽에 작게 쌓아요. 소식이 많은 첫 화면에 어울려요. 휴대폰에서는 위아래로 쌓여요.',
    pro: '큰 글에 grid-row: span 3 을 줘서 작은 글 셋과 키를 맞춰요. 큰 글 안은 세로 플렉스예요. 사진은 180px 에서 시작해, 제목을 놓고 남은 높이를 모두 채워요. min-height: 0 이 없으면 세로로 긴 사진이 제 비율을 지키려고 버텨서 화면이 훌쩍 길어져요. 링크는 제목에만 있지만 ::after 를 칸만큼 넓혀서 칸의 어디를 눌러도 글이 열려요.',
    tips: ['작은 글의 수가 날마다 바뀌면 그 글들을 상자 하나로 묶어요. 그러면 span 에 적은 수를 고칠 일이 없어요.', '큰 제목은 작은 제목의 한 배 반은 넘게 키워요. 조금만 크면 무엇이 먼저인지 알아보지 못해요.'],
    html: `<div class="news">
  <article class="top">
    <img src="mountain.svg" alt="해가 뜬 산">
    <h2><a href="#">제주의 봄을 걷는 사흘</a></h2>
  </article>
  <article class="blue">
    <h3><a href="#">비 오는 날의 강릉</a></h3>
    <p>우산 하나로 넉넉했어요.</p>
  </article>
  <article class="gold">
    <h3><a href="#">전주 골목 지도</a></h3>
    <p>세 시간이면 다 돌아요.</p>
  </article>
  <article class="green">
    <h3><a href="#">짐을 줄이는 법</a></h3>
    <p>충전기는 하나만 챙겨요.</p>
  </article>
</div>`,
    code: `.news {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  gap: 12px;
  min-height: 340px;
}
.news article {
  position: relative;
  padding: 16px 18px;
  border-radius: 14px;
}
.news h2,
.news h3,
.news p { margin: 0; }
.news a {
  color: #16205e;
  text-decoration: none;
}
.news a::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 14px;
}
.news a:focus-visible::after { outline: 3px solid #b3400a; }
.news article:hover a { text-decoration: underline; }
.news .top {
  display: flex;
  flex-direction: column;
  grid-row: span 3;
  gap: 12px;
  padding: 0;
}
.top h2 { font-size: 27px; }
.top img {
  flex: 1 0 180px;
  min-height: 0;
  border-radius: 14px;
  object-fit: cover;
}
.blue { background: #dbe1ff; }
.gold { background: #ffe9a8; }
.green { background: #d3e8d8; }

@media (max-width: 480px) {
  .news { grid-template-columns: 1fr; }
  .news .top { grid-row: auto; }
}`,
    see: ['grid-span', 'flex-1', 'min-height', 'fit-cover', 'make-bento', 'html:article'],
    kw: '매거진 레이아웃 뉴스 첫 화면 메인 기사 큰 기사 작은 기사 신문 블로그 대문 magazine news layout',
  },
  {
    id: 'make-hero', name: '가운데 큰 소개', ko: '그림 위의 큰 글', cat: 'place', lv: 2, kind: 'make', w: 480,
    easy: '사이트에 들어서자마자 보이는 큰 소개예요. 그림을 화면 가득 깔고 한가운데에 큰 글과 단추 하나를 올려요.',
    pro: '배경은 세 겹이에요. 먼저 적은 것이 위에 와서, 비치는 막이 그림을 덮고 맨 밑에 남색이 있어요. background-color 는 늘 맨 아래에 깔려요. 그래서 막은 같은 색 두 개를 적은 linear-gradient 로 만들었어요. 맨 밑의 남색은 그림을 못 받았을 때를 위한 것이에요. 없으면 흰 바탕에 흰 글이 돼요. 글을 가운데에 모으는 일은 place-content: center 한 줄이에요.',
    tips: ['글이 그림의 밝은 곳에 걸리면 막을 더 짙게 해요. 막을 덮은 가장 밝은 곳과 흰 글이 4.5:1 은 되어야 읽혀요.', '첫 화면을 꽉 채울 때는 min-height: 100svh 로 적어요. 100vh 로 적으면 휴대폰에서 아래쪽이 주소창만큼 화면 밖으로 밀려요.'],
    html: `<section class="hero">
  <h1>제주의 푸른 산길</h1>
  <p>천천히 걷기 좋은 길만 모았어요.</p>
  <a class="go" href="#">지도 보기</a>
</section>`,
    code: `body { margin: 0; }
.hero {
  display: grid;
  place-content: center;
  justify-items: center;
  min-height: 312px;
  padding: 0 20px;
  background:
    linear-gradient(rgb(22 32 94 / 0.7), rgb(22 32 94 / 0.7)),
    url('mountain.svg') center / cover,
    #16205e;
  color: #fff;
  text-align: center;
}
.hero h1 {
  margin: 0;
  font-size: clamp(30px, 9vw, 52px);
  line-height: 1.2;
  text-wrap: balance;
}
.hero p { margin: 10px 0 20px; }
.go {
  padding: 11px 26px;
  border-radius: 24px;
  background: #ffd65a;
  color: #16205e;
  font-weight: 700;
  text-decoration: none;
}
.go:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 3px;
}`,
    see: ['place-content', 'bg-cover', 'fn-linear-gradient', 'idea-overlay', 'fn-clamp', 'wrap-balance', 'unit-dvh'],
    kw: '히어로 영역 메인 배너 첫 화면 대문 큰 제목 배경 사진 위에 글씨 어두운 막 hero section banner',
  },
  {
    id: 'make-media-object', name: '그림 옆 글', ko: '작은 그림과 제목', cat: 'place', lv: 2, kind: 'make', w: 360,
    easy: '왼쪽에 작은 그림을, 오른쪽에 제목과 짧은 글을 둬요. 댓글, 알림, 찾은 결과처럼 같은 꼴이 줄줄이 이어질 때 써요.',
    pro: '플렉스는 자리가 모자라면 자식을 함께 줄여요. 그림에는 flex: none 을 줘서 크기를 지켜요. 안 그러면 사진 대신 첫 글자를 넣은 칸이 홀쭉하게 눌려요. 글 쪽에는 min-width: 0 을 줘요. 플렉스의 자식은 안에 든 글보다 좁아지지 않으려고 해서, 줄바꿈을 막은 긴 글이 상자를 뚫고 나가요. 0 으로 풀어 줘야 text-overflow 의 말줄임표가 나와요.',
    tips: ['글이 한 줄인 것과 네 줄인 것을 둘 다 넣어 봐요. 글이 길어질 수 있으면 align-items: flex-start 로 그림을 위에 맞춰요.', '이 줄들을 그리드로 감싸면 말줄임표가 다시 사라져요. 칸을 grid-template-columns: minmax(0, 1fr) 로 적어야 칸이 긴 글만큼 늘어나지 않아요.'],
    html: `<ul class="list">
  <li class="media">
    <img src="mountain.svg" alt="">
    <div>
      <b>제주 오름 걷기</b>
      <p>바람이 세서 모자를 꼭 잡고 걸었어요.</p>
    </div>
  </li>
  <li class="media">
    <img src="night.svg" alt="">
    <div>
      <b>강릉 밤바다</b>
      <p>구름이 걷히니 별이 쏟아질 듯해서 한참 올려다봤어요.</p>
    </div>
  </li>
  <li class="media">
    <span>나</span>
    <div>
      <b>나래의 짐 목록</b>
      <p>우산과 충전기와 물병은 늘 챙겨 다녀요.</p>
    </div>
  </li>
</ul>`,
    code: `.list {
  margin: 0;
  padding: 0;
  list-style: none;
}
.media {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 8px;
  padding: 8px;
  border-radius: 16px;
  background: #edf0fa;
}
.media > :first-child {
  flex: none;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  object-fit: cover;
}
.media > span {
  background: #4f7a5a;
  color: #fff;
  font-size: 20px;
  font-weight: 700;
  line-height: 48px;
  text-align: center;
}
.media div { min-width: 0; }
.media p {
  overflow: hidden;
  margin: 0;
  font-size: 14px;
  text-overflow: ellipsis;
  white-space: nowrap;
}`,
    see: ['flex-none', 'min-width', 'text-overflow', 'align-center', 'idea-truncate', 'make-avatar'],
    kw: '미디어 오브젝트 썸네일 목록 왼쪽 이미지 오른쪽 텍스트 댓글 모양 리스트 항목 말줄임 media object list item',
  },
  {
    id: 'make-scroll-row', name: '옆으로 넘기는 줄', ko: '다음 장이 살짝 보이게', cat: 'place', lv: 2, kind: 'make', w: 400,
    easy: '카드를 한 줄로 늘어놓고 손가락으로 밀어 넘겨요. 손을 떼면 가장 가까운 카드가 제자리에 딱 맞아요.',
    pro: '카드의 너비를 62% 로 잡아 다음 카드가 조금 보이게 해요. 화면에 꼭 맞게 채우면 옆에 더 있다는 것을 몰라요. 넓은 화면에서는 min() 이 260px 에서 멈춰 줘서 여러 장이 보여요. flex: none 이 없으면 카드가 홀쭉하게 줄어들어 한 화면에 다 들어가 버려요. 손을 뗐을 때 맞추는 일은 scroll-snap-type: x mandatory 가 해요. scroll-padding 을 줄의 padding 과 같게 둬야 첫 카드와 같은 자리에 멈춰요. 안 그러면 카드가 화면 끝에 바짝 붙어요.',
    tips: ['맞춤 자리가 없는 긴 글이 카드 사이에 끼면 mandatory 에서는 그 가운데에 멈출 수 없어요. 그때는 proximity 로 바꿔요.', '바퀴만 있는 마우스로는 옆으로 굴리기 어려워요. PC 에서는 앞뒤로 넘기는 단추를 더하거나 여러 줄로 펼쳐요.'],
    html: `<h2>비 오는 날 갈 곳</h2>
<ul class="row">
  <li><a class="blue" href="#"><b>강릉</b> 바다가 보이는 책방</a></li>
  <li><a class="gold" href="#"><b>전주</b> 지붕이 있는 시장</a></li>
  <li><a class="green" href="#"><b>서울</b> 고궁의 긴 처마 밑</a></li>
  <li><a class="pink" href="#"><b>부산</b> 기차역 위 전망대</a></li>
</ul>`,
    code: `body {
  margin: 0;
  background: #fff;
}
h2 {
  margin: 0;
  padding: 14px 20px 6px;
  font-size: 20px;
}
.row {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding: 0 20px;
  overscroll-behavior-x: contain;
  margin: 0;
  padding: 6px 20px 18px;
  list-style: none;
}
.row li {
  flex: none;
  width: min(62%, 260px);
  scroll-snap-align: start;
}
.row a {
  display: block;
  padding: 80px 18px 16px;
  border-radius: 18px;
  color: #16205e;
  text-decoration: none;
}
.row b {
  display: block;
  font-size: 24px;
}
.row a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
.blue { background: #c9d4ff; }
.gold { background: #ffe08a; }
.green { background: #cde5d3; }
.pink { background: #ffd9cc; }`,
    see: ['scroll-snap-type', 'scroll-snap-align', 'scroll-padding', 'flex-none', 'overscroll-behavior-axis', 'js:make-carousel'],
    kw: '가로 스크롤 카드 슬라이드 캐러셀 옆으로 밀기 스와이프 손가락으로 넘기기 스냅 horizontal scroll snap carousel',
  },
  {
    id: 'make-pricing', name: '요금제 세 칸', ko: '가운데가 도드라진 셋', cat: 'place', lv: 2, kind: 'make', w: 560,
    easy: '세 가지 요금을 나란히 놓아 견주게 해요. 가장 권하고 싶은 가운데 칸은 크고 짙게 해서 눈이 먼저 가게 해요. 휴대폰에서는 위아래로 쌓여요.',
    pro: '가운데 칸은 너비를 1.2fr 로 넓히고 위아래 padding 을 더 줬어요. align-items: center 로 세 칸의 가운데를 맞추니 위아래로 똑같이 튀어나와요. scale 로 키우면 자리는 그대로인 채 그림만 커져서 옆 칸을 덮어요. 세 칸의 짜임은 똑같아요. 값, 들어 있는 것, 단추의 차례가 같아야 견주기 쉬워요. 좁아지면 위아래로 쌓이고 너비가 모두 같아져요.',
    tips: ['짙은 칸에서는 초점 테두리도 밝은 색으로 바꿔요. 흰 바탕에 맞춘 갈색은 남색 위에서 잘 안 보여요.', '단추마다 “고르기” 만 적으면 낭독기로는 무엇을 고르는지 몰라요. 어느 요금제인지 aria-label 에 함께 적어요.'],
    html: `<div class="plans">
  <section>
    <h3>하루</h3>
    <p><b>3000원</b> 지도 한 장</p>
    <a href="#" aria-label="하루 고르기">고르기</a>
  </section>
  <section class="best">
    <h3>한 달</h3>
    <p><b>9000원</b> 지도 열 장과 날씨 알림</p>
    <a href="#" aria-label="한 달 고르기">고르기</a>
  </section>
  <section>
    <h3>한 해</h3>
    <p><b>90000원</b> 모든 지도</p>
    <a href="#" aria-label="한 해 고르기">고르기</a>
  </section>
</div>`,
    code: `.plans {
  display: grid;
  grid-template-columns: 1fr 1.2fr 1fr;
  align-items: center;
  gap: 12px;
}
.plans section {
  padding: 34px 16px;
  border-radius: 18px;
  background: #edf0fa;
  text-align: center;
  word-break: keep-all;
}
.plans h3 { margin: 0; }
.plans p {
  margin: 0 0 18px;
  font-size: 14px;
}
.plans b {
  display: block;
  font-size: 26px;
}
.plans a {
  display: block;
  padding: 9px;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  text-decoration: none;
}
.plans a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
.plans .best {
  padding: 62px 20px;
  background: #16205e;
  color: #fff;
}
.plans .best a {
  background: #ffd65a;
  color: #16205e;
  font-weight: 700;
}
.plans .best a:focus-visible { outline-color: #fff; }

@media (max-width: 480px) {
  .plans { grid-template-columns: 1fr; }
  .plans section,
  .plans .best { padding: 24px 20px; }
}`,
    see: ['unit-fr', 'align-items', 'scale', 'make-ribbon', 'html:make-price-table', 'html:make-compare-table'],
    kw: '요금제 가격표 플랜 비교 추천 요금 강조 가운데 크게 구독 상품 세 개 나란히 pricing table plans',
  },
  {
    id: 'make-dashboard', name: '숫자판', ko: '작은 수와 큰 그래프', cat: 'place', lv: 2, kind: 'make', w: 520,
    easy: '중요한 수를 작은 칸에 하나씩 담고, 그 아래에 큰 그래프를 둬요. 들어오자마자 지금 어떤지 한눈에 살펴보는 화면이에요.',
    pro: '네 칸을 바탕으로 작은 칸은 한 칸, 그래프는 세 칸을 차지해요. 칸 사이는 gap 하나로 고르게 띄우고, 칸마다 같은 흰 상자를 써서 무엇이 한 덩어리인지 보여요. 수에는 font-variant-numeric: tabular-nums 를 줘요. 값이 자주 바뀌어도 숫자의 너비가 같아서 글자가 떨리지 않아요. 좁은 화면에서는 두 칸으로 줄이고 그래프는 한 줄을 모두 써요.',
    tips: ['작은 칸을 auto-fit 으로 나누고 그래프에 1 / -1 을 주면 빈 칸이 접히지 않아 오른쪽이 비어요. 칸 수를 정해 두는 편이 나아요.', '오르고 내린 것을 초록과 빨강으로만 나누지 않아요. + 와 − 를 함께 적어야 누구나 알아봐요.'],
    html: `<div class="board">
  <section><h3>걸은 날</h3><b>12일</b></section>
  <section><h3>들른 곳</h3><b>34곳</b></section>
  <section><h3>사진</h3><b>580장</b></section>
  <section><h3>비 온 날</h3><b>3일</b></section>
  <section class="graph">
    <h3>달마다 걸은 거리</h3>
    <svg viewBox="0 0 240 84" role="img"
      aria-label="3월 20km, 4월 45km, 5월 60km, 6월 80km">
      <path d="M30 84V64M90 84V39M150 84V24M210 84V4"/>
    </svg>
  </section>
  <section class="next"><h3>다음은</h3><b>전주</b> 12일 뒤</section>
</div>`,
    code: `body { background: #e3e8f4; }
.board {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}
.board section {
  padding: 12px 14px;
  border-radius: 14px;
  background: #fff;
}
.board h3 {
  margin: 0;
  color: #555b66;
  font-size: 13px;
  font-weight: 400;
}
.board b {
  display: block;
  font-size: 27px;
  font-variant-numeric: tabular-nums;
  line-height: 1.3;
}
.board .graph { grid-column: span 3; }
.graph svg {
  display: block;
  width: 100%;
  height: 160px;
}
.graph path {
  stroke: #3451c6;
  stroke-width: 34;
}
.board .next { background: #ffd65a; }

@media (max-width: 480px) {
  .board { grid-template-columns: 1fr 1fr; }
  .board .graph,
  .board .next { grid-column: 1 / -1; }
}`,
    see: ['grid-span', 'font-variant-numeric', 'vs-auto-fit-fill', 'make-bento', 'html:svg-path', 'js:make-bar-chart'],
    kw: '대시보드 통계 화면 숫자 카드 지표 현황판 그래프 배치 관리자 화면 요약 dashboard stats layout',
  },
  {
    id: 'make-overlap', name: '겹치는 사진과 글', ko: '한 칸씩 포개 놓기', cat: 'place', lv: 3, kind: 'make', w: 480,
    easy: '사진의 한쪽 끝에 글 상자를 살짝 걸쳐 놓아요. 사진과 글이 한 덩어리로 묶여 보여서 잡지처럼 깔끔해요. 휴대폰에서는 위아래로 놓고 조금만 겹쳐요.',
    pro: '화면을 여섯 칸으로 나누고 둘을 같은 줄에 놓아요. 사진은 1번 선에서 5번 선까지, 글은 4번 선에서 7번 선까지라서 한 칸이 포개져요. 뒤에 적은 글이 위에 그려지니 z-index 는 없어도 돼요. position: absolute 로 띄운 것과 달리 둘 다 자리를 차지해요. 글이 길어지면 줄도 함께 커져서 아래에 오는 것과 부딪치지 않아요. 좁은 화면에서는 위아래로 놓고 음수 margin 으로 조금만 겹쳐요.',
    tips: ['글 상자에는 바탕색을 꼭 칠해요. 글만 걸쳐 두면 반은 사진 위, 반은 흰 바탕이라 어느 색으로도 잘 안 읽혀요.', '여럿을 이어 놓을 때는 하나 걸러 선 번호를 뒤집어요. 사진을 3 / 7 에, 글을 1 / 4 에 두면 좌우가 바뀌어요.'],
    html: `<section class="story">
  <img src="mountain.svg" alt="해가 뜬 산">
  <div class="text">
    <h2>새벽 산길</h2>
    <p>해가 뜨기 전에 물병과 모자를 챙겨 올랐어요.</p>
  </div>
</section>`,
    code: `.story {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  align-items: center;
}
.story img {
  grid-area: 1 / 1 / 2 / 5;
  width: 100%;
  height: 284px;
  border-radius: 18px;
  object-fit: cover;
}
.text {
  grid-area: 1 / 4 / 2 / 7;
  padding: 22px 24px;
  border-radius: 14px;
  background: #ffd65a;
  box-shadow: 0 8px 22px rgb(16 24 40 / 0.25);
  color: #16205e;
  word-break: keep-all;
}
.text h2 { margin: 0; }
.text p { margin: 6px 0 0; }

@media (max-width: 480px) {
  .story img {
    grid-area: 1 / 1 / 2 / 7;
    height: 200px;
  }
  .text {
    grid-area: 2 / 1 / 3 / 7;
    margin: -36px 16px 0;
  }
}`,
    see: ['grid-area', 'idea-overlay', 'grid-column-start', 'z-index', 'margin', 'make-split'],
    kw: '이미지 위에 글 상자 겹치기 오버랩 사진에 걸친 카드 그리드 겹침 포개기 비대칭 배치 overlap layout',
  },
  {
    id: 'make-chessboard', name: '체스판', ko: '이름으로 말 놓기', cat: 'place', lv: 3, kind: 'make', w: 400,
    easy: '가로세로 여덟 칸의 판을 깔고 말을 올려요. 칸마다 이름이 있어서 e1 이라고 적으면 그 자리에 말이 서요.',
    pro: '칸 예순네 개를 HTML 로 적지 않아요. 무늬는 배경이에요. repeating-conic-gradient 한 조각이 네 칸이고, 크기가 25% 라서 가로세로로 네 번씩 되풀이돼요. 말은 그리드로 놓아요. 세로줄의 선에는 a 부터 h, 가로줄의 선에는 r8 부터 r1 까지 이름을 붙였어요. 그래서 grid-area: r3 / f 는 체스에서 말하는 f3 칸이에요. 높이는 aspect-ratio: 1 이 너비를 따라 정해요.',
    tips: ['왼쪽 아래의 a1 은 늘 어두운 칸이에요. 거꾸로 나오면 그라디언트의 두 색을 서로 바꿔요.', '말 가운데 폰(♟)만 그림 이모지로 바뀌어 나오는 휴대폰이 있어요. 뒤에 &#xFE0E; 를 붙이면 글자로 남아요.'],
    html: `<div class="board" role="img"
  aria-label="흰 말 넷과 검은 말 넷이 놓인 체스판">
  <b class="e1">♚</b>
  <b class="a1">♜</b>
  <b class="f3">♞</b>
  <b class="d4">♛</b>
  <b class="black e8">♚</b>
  <b class="black d8">♛</b>
  <b class="black c6">♞</b>
  <b class="black h8">♜</b>
</div>`,
    code: `.board {
  display: grid;
  grid-template-columns:
    [a] 1fr [b] 1fr [c] 1fr [d] 1fr [e] 1fr [f] 1fr [g] 1fr [h] 1fr;
  grid-template-rows:
    [r8] 1fr [r7] 1fr [r6] 1fr [r5] 1fr
    [r4] 1fr [r3] 1fr [r2] 1fr [r1] 1fr;
  width: 224px;
  aspect-ratio: 1;
  margin: 0 auto;
  border: 6px solid #5c3d22;
  border-radius: 6px;
  background:
    repeating-conic-gradient(#a9774a 0 25%, #f3dfc0 0 50%)
    0 0 / 25% 25%;
}
.board b {
  color: #fff;
  font-size: 24px;
  line-height: 28px;
  text-align: center;
  text-shadow: 0 0 2px #000, 0 0 2px #000;
}
.board .black {
  color: #1b1d22;
  text-shadow: none;
}
.e1 { grid-area: r1 / e; }
.a1 { grid-area: r1 / a; }
.f3 { grid-area: r3 / f; }
.d4 { grid-area: r4 / d; }
.e8 { grid-area: r8 / e; }
.d8 { grid-area: r8 / d; }
.c6 { grid-area: r6 / c; }
.h8 { grid-area: r8 / h; }`,
    see: ['grid-area', 'grid-template-columns', 'fn-repeating-gradient', 'make-checkerboard', 'aspect-ratio', 'grid-column-start'],
    kw: '체스판 만들기 바둑판 무늬 장기판 게임 판 격자 말 놓기 이름 붙인 선 8x8 chess board named grid lines',
  },
] satisfies CssEntry[]

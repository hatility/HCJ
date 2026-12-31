// 만들기 · 한 쪽 (둘째 묶음): 안내서 · 일기 · 학급 · 가게 · 회사 · 도움말부터 상장 · 포스터 · 발표 화면까지. JS 없이 태그와 CSS 만으로 만들어요.
import type { HtmlEntry } from '../../types'

// 진짜로 찍히는 QR 이에요: https://trip.example/A1224-07 (둘레에 흰 띠 네 칸)
const QR = "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='-4%20-4.5%2033%2033'%3E%3Cpath%20fill='white'%20d='M-4-5h33v34H-4z'/%3E%3Cpath%20stroke='black'%20d='M0%200h7M9%200h3M13%200h1M18%200h7M0%201h1M6%201h1M11%201h2M16%201h1M18%201h1M24%201h1M0%202h1M2%202h3M6%202h1M9%202h3M15%202h2M18%202h1M20%202h3M24%202h1M0%203h1M2%203h3M6%203h1M8%203h1M10%203h4M15%203h2M18%203h1M20%203h3M24%203h1M0%204h1M2%204h3M6%204h1M8%204h1M10%204h1M12%204h2M16%204h1M18%204h1M20%204h3M24%204h1M0%205h1M6%205h1M9%205h2M12%205h1M14%205h1M16%205h1M18%205h1M24%205h1M0%206h7M8%206h1M10%206h1M12%206h1M14%206h1M16%206h1M18%206h7M9%207h1M11%207h1M0%208h2M5%208h3M9%208h7M20%208h2M0%209h4M5%209h1M7%209h2M10%209h1M12%209h1M14%209h2M17%209h1M19%209h5M0%2010h3M4%2010h1M6%2010h4M11%2010h2M14%2010h2M18%2010h1M21%2010h1M23%2010h2M1%2011h1M5%2011h1M7%2011h1M10%2011h3M14%2011h1M19%2011h1M21%2011h1M24%2011h1M1%2012h1M4%2012h3M8%2012h3M14%2012h1M18%2012h1M24%2012h1M0%2013h1M10%2013h1M12%2013h1M15%2013h2M19%2013h1M23%2013h1M0%2014h1M2%2014h1M4%2014h1M6%2014h1M8%2014h1M10%2014h2M15%2014h2M19%2014h3M23%2014h2M0%2015h1M2%2015h1M5%2015h1M7%2015h1M9%2015h1M11%2015h2M14%2015h1M17%2015h3M21%2015h2M24%2015h1M0%2016h1M3%2016h1M5%2016h2M8%2016h1M10%2016h2M14%2016h7M22%2016h1M8%2017h1M11%2017h1M13%2017h1M16%2017h1M20%2017h1M0%2018h7M8%2018h1M10%2018h2M16%2018h1M18%2018h1M20%2018h1M24%2018h1M0%2019h1M6%2019h1M8%2019h3M12%2019h5M20%2019h1M24%2019h1M0%2020h1M2%2020h3M6%2020h1M9%2020h2M12%2020h1M15%2020h6M22%2020h3M0%2021h1M2%2021h3M6%2021h1M9%2021h3M13%2021h1M17%2021h2M23%2021h2M0%2022h1M2%2022h3M6%2022h1M9%2022h1M11%2022h1M16%2022h2M21%2022h2M24%2022h1M0%2023h1M6%2023h1M8%2023h2M14%2023h1M16%2023h1M18%2023h3M24%2023h1M0%2024h7M8%2024h2M11%2024h8M21%2024h1M24%2024h1'/%3E%3C/svg%3E"

export default [
  {
    id: 'make-travel-guide', name: '여행 안내서', ko: '한 도시를 한 쪽에', cat: 'mpage', lv: 2, kind: 'make', w: 480,
    easy: '한 도시에 처음 가는 사람에게 필요한 것만 모은 페이지예요. 며칠이면 되는지, 언제가 좋은지를 먼저 적고 볼 곳과 가는 길을 이어요.',
    pro: '왼쪽의 큰 글자는 h1 을 writing-mode: vertical-rl 로 세운 것이에요. 글자마다 br 을 넣지 않아서 화면 낭독기는 ‘전주’ 를 한 낱말로 읽어요. body 가 두 칸짜리 grid 이고 header 는 grid-row: 1 / 4 로 세 줄을 다 차지해요. 그래서 글이 길어져도 색 띠가 끝까지 내려와요. 며칠, 좋은 때, 걸리는 시간은 이름과 값이 짝이라 dl 로 적었어요.',
    tips: ['다녀온 달을 꼭 적어요. 여는 시각과 찻삯은 해마다 바뀌어서, 날짜가 없는 안내서는 믿기 어려워요.', '차례를 눌렀을 때 제목이 화면 맨 위에 딱 붙으면 h2 에 scroll-margin-top 을 적어 틈을 줘요.'],
    code: `<header>
  <h1>전주</h1>
  <p>하룻밤 묵는 여행 안내서</p>
</header>
<nav aria-label="차례">
  <a href="#see">볼 곳</a>
  <a href="#eat">먹을 것</a>
  <a href="#move">가는 길</a>
</nav>
<main>
  <dl>
    <dt>며칠</dt>
    <dd>1박 2일</dd>
    <dt>좋은 때</dt>
    <dd>4월, 10월</dd>
    <dt>서울에서</dt>
    <dd>기차 2시간쯤</dd>
  </dl>
  <h2 id="see">볼 곳</h2>
  <ol>
    <li><b>한옥마을</b> 아침 8시 전이 가장 조용해요.</li>
    <li><b>오목대</b> 기와지붕이 한눈에 들어와요.</li>
    <li><b>전주천</b> 해 질 때 물가를 걸어요.</li>
  </ol>
  <h2 id="eat">먹을 것</h2>
  <p>비빔밥과 콩나물국밥. 국밥집은 이른 아침부터 열어요.</p>
  <h2 id="move">가는 길</h2>
  <p>전주역 앞에서 한옥마을까지 버스로 30분쯤 걸려요.</p>
</main>
<footer>
  <small>2026년 10월에 다녀와서 적었어요.</small>
</footer>`,
    css: `body {
  display: grid;
  grid-template: auto auto 1fr / 30% 1fr;
  min-height: 100vh;
  margin: 0;
  background: #fff6e6;
  color: #2b1a10;
  word-break: keep-all;
}
header {
  grid-row: 1 / 4;
  padding: 14px 0;
  background: #b5391c;
  color: #fff;
  writing-mode: vertical-rl;
}
h1, p, ol, dd { margin: 0; }
h1 { font: 900 min(112px, 23vw)/1 serif; }
header p { line-height: 1.4; }
nav {
  display: flex;
  flex-wrap: wrap;
  padding: 6px 12px 0;
}
nav a {
  padding: 0 8px;
  color: #a32e13;
  font-weight: 700;
  line-height: 44px;
}
main, footer { padding: 0 20px 16px; }
dl {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 2px 16px;
  margin: 6px 0 0;
  padding: 10px 0;
  border-block: 3px solid #b5391c;
  font-size: 20px;
}
dd { font-weight: 800; }
h2 {
  margin: 22px 0 6px;
  font-size: 26px;
}
ol {
  padding: 0;
  list-style: none;
}
li {
  padding: 8px 0;
  border-bottom: 1px solid #d9b99c;
}
li b { display: block; }`,
    see: ['make-travel-blog', 'make-itinerary', 'make-toc', 'idea-fragment-links', 'dl', 'css:writing-mode', 'css:scroll-margin', 'css:grid-row'],
    kw: '여행 안내서 도시 안내 가이드북 관광 안내 여행지 소개 전주 볼거리 먹거리 travel guide city guide',
  },
  {
    id: 'make-diary', name: '하루 일기', ko: '날짜와 날씨를 적는 글', cat: 'mpage', lv: 2, kind: 'make', w: 420,
    easy: '하루에 한 편씩 적는 일기예요. 제목 아래에 날짜와 날씨를 적고, 줄이 그어진 공책 위에 글이 한 줄씩 앉아요.',
    pro: '공책의 줄은 그림 파일이 아니라 repeating-linear-gradient 예요. 줄 사이가 36px 이고 line-height 도 36px 이라 글자와 줄이 끝까지 어긋나지 않아요. 제목의 위 여백도 36px 로 맞췄어요. 오른쪽 사진은 float 라서 글이 옆으로 비켜 흘러요. ‘10월 9일’ 에는 해가 없으니 time 의 datetime 에 2026-10-09 를 적었어요.',
    tips: ['줄 사이를 36px 대신 1lh 로 적으면 나중에 line-height 를 바꾸어도 종이의 줄이 따라와요.', 'meta robots 의 noindex 는 찾기에만 안 나오게 해요. 주소를 아는 사람은 볼 수 있으니 혼자 볼 일기는 올리지 않아요.'],
    code: `<main>
  <article>
    <header>
      <h1>뒷산에 오른 날</h1>
      <p>
        <time datetime="2026-10-09">10월 9일 금요일</time>
        날씨 <b>맑음</b>
      </p>
    </header>
    <figure>
      <img src="mountain.svg" alt="해가 뜬 산">
      <figcaption>여덟 시의 뒷산</figcaption>
    </figure>
    <p>쉬는 날이라 여름이와 뒷산에 올랐다.</p>
    <p>반쯤 갔을 때 산 너머로 해가 올라왔다. 둘 다 말없이 한참 보았다.</p>
    <p>내려올 때는 다리가 떨렸다. 그래도 다음 달에는 더 높은 산에 가기로 했다.</p>
  </article>
</main>
<nav aria-label="다른 날의 일기">
  <a href="2026-10-08.html" rel="prev">어제 일기</a>
  <a href="diary.html">달마다 모아 보기</a>
</nav>`,
    css: `body {
  margin: 0;
  background:
    linear-gradient(90deg, #0000 38px, #e5484d 38px 40px, #0000 40px),
    repeating-linear-gradient(#0000 0 29px, #b4cdea 29px 30px, #0000 30px 36px)
    #fffdf4;
  min-height: 100vh;
  color: #1d2b57;
  font: 17px/36px serif;
  word-break: keep-all;
}
main, nav { padding: 36px 20px 0 54px; }
h1, p { margin: 0; }
h1 {
  font-size: 30px;
  line-height: 36px;
}
b {
  padding: 1px 9px;
  border: 2px solid #d3262c;
  border-radius: 50%;
  color: #c41f25;
}
figure {
  float: right;
  width: 42%;
  margin: 8px 0 0 16px;
  padding: 8px 8px 0;
  background: #fff;
  box-shadow: 0 3px 10px #1d2b5740;
  text-align: center;
  rotate: 3deg;
}
figure::before {
  position: absolute;
  top: -12px;
  left: 32%;
  width: 36%;
  height: 24px;
  background: #ffd75ecc;
  content: "";
  rotate: -5deg;
}
img {
  display: block;
  width: 100%;
}
figcaption { font-size: 15px; }
nav a {
  display: inline-block;
  margin-right: 16px;
  color: inherit;
  line-height: 44px;
}`,
    see: ['article', 'time', 'attr-datetime', 'link-next-prev', 'meta-robots', 'css:fn-repeating-gradient', 'css:unit-lh', 'css:float'],
    kw: '일기 일기장 다이어리 공책 줄 노트 날씨 하루 기록 블로그 diary journal notebook lined paper',
  },
  {
    id: 'make-class-page', name: '우리 반 페이지', ko: '알림장과 시간표', cat: 'mpage', lv: 2, kind: 'make', w: 480,
    easy: '반 친구들과 집에서 함께 보는 칠판 같은 페이지예요. 오늘의 알림장과 시간표가 나란히 있고, 나눠 준 종이는 아래에서 내려받아요.',
    pro: '알림장은 순서가 없어서 ul, 시간표는 1교시부터 차례가 있어서 ol 이에요. ol 이 붙이는 번호가 그대로 교시가 돼요. 칸마다 section 에 aria-labelledby 로 h2 를 이어서, 화면 낭독기가 ‘알림장’ 이라는 구역으로 알려 줘요. 나무 틀은 body 의 border 예요. html 에 벽 색을 따로 칠해야 칠판 색이 틀 밖으로 번지지 않아요.',
    tips: ['누구나 볼 수 있는 쪽에는 친구 이름과 얼굴 사진을 올리지 않아요. 당번도 번호만 적어요.', 'body 에만 칠한 바탕색은 화면 전체로 퍼져요. html 에도 색을 칠하면 body 의 상자 안에만 남아요.'],
    code: `<header>
  <h1>2학년 3반</h1>
  <p>
    <time datetime="2026-12-24">12월 24일 목요일</time>
    당번 7번
  </p>
</header>
<main>
  <section aria-labelledby="note">
    <h2 id="note">알림장</h2>
    <ul>
      <li>내일은 쉬어요</li>
      <li>우산 챙겨 가기</li>
      <li>30일은 방학식</li>
    </ul>
  </section>
  <section aria-labelledby="today">
    <h2 id="today">오늘 시간표</h2>
    <ol>
      <li>국어</li>
      <li>체육</li>
      <li>과학</li>
      <li>음악</li>
    </ol>
  </section>
  <section aria-labelledby="paper">
    <h2 id="paper">나눠 준 종이</h2>
    <a href="winter.pdf" download>겨울 방학 안내 (PDF, 한 쪽)</a>
  </section>
</main>
<nav aria-label="지난 글">
  <a href="/note">지난 알림장 보기</a>
</nav>`,
    css: `html { background: #ebe1d0; }
body {
  margin: 0;
  border: 14px solid #a3703c;
  box-shadow: inset 0 0 0 4px #6b4524;
  background: #1f4f3d;
  color: #f3f7f1;
  word-break: keep-all;
}
header, nav { padding: 14px 22px; }
h1 {
  margin: 0;
  font-size: min(68px, 15vw);
  font-weight: 800;
  line-height: 1.1;
}
header p {
  margin: 4px 0 0;
  color: #ffe08a;
  font-size: 18px;
}
main {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 18px 24px;
  padding: 0 22px;
}
section:last-child { grid-column: 1 / -1; }
h2 {
  margin: 0;
  border-bottom: 3px dashed #ffffff80;
  font-size: 22px;
  line-height: 38px;
}
ul, ol {
  margin: 8px 0;
  padding-left: 24px;
  font-size: 20px;
  line-height: 32px;
}
li::marker { color: #ffb3c1; }
section a {
  display: block;
  margin-top: 12px;
  padding: 12px 16px;
  background: #fff;
  color: #14352a;
}
nav a {
  display: inline-block;
  color: #ffe08a;
  line-height: 44px;
}
:focus-visible {
  outline: 3px solid #ffe08a;
  outline-offset: 3px;
}`,
    see: ['ul', 'ol', 'section', 'aria-labelledby', 'attr-download', 'make-timetable', 'make-download-box', 'css:marker'],
    kw: '학급 홈페이지 우리 반 교실 칠판 알림장 시간표 가정통신문 학교 반 소개 class page chalkboard school',
  },
  {
    id: 'make-club-page', name: '동아리 소개', ko: '하는 일과 들어오는 법', cat: 'mpage', lv: 2, kind: 'make', w: 420,
    easy: '새로 들어올 사람을 찾는 동아리 페이지예요. 무엇을 하는지 한 문장으로 크게 적고, 언제까지 어떻게 신청하는지를 차례로 적어요.',
    pro: '동아리 이름보다 하는 일이 h1 이에요. 처음 온 사람은 이름만 보고는 무슨 동아리인지 몰라요. 그 아래 h2 셋은 새로 온 사람이 묻는 차례예요. 신청하는 길은 순서가 있어서 ol 로 적었어요. 신청 단추는 mailto 링크라 서버가 없어도 돼요. subject 를 함께 적으면 메일의 제목이 채워진 채 열리고, 빈칸은 %20 으로 적어요.',
    tips: ['마감이 지나면 동그라미의 글부터 바꿔요. 지난 날짜가 그대로면 문을 닫은 동아리로 보여요.', '메일 앱을 쓰지 않는 사람은 mailto 를 눌러도 아무 일이 없어요. 메일 주소를 글로도 적어요.'],
    code: `<header>
  <p>걷기 동아리 느린 발</p>
  <h1>토요일마다 걸어요</h1>
  <p class="due"><b>모집 중</b> 1월 7일까지</p>
</header>
<main>
  <h2>무엇을 해요?</h2>
  <ul>
    <li>토요일 아침에 두 시간씩 걸어요.</li>
    <li>봄에는 하룻밤 걷는 여행을 가요.</li>
    <li>걸은 길을 지도 한 장에 모아요.</li>
  </ul>
  <h2>누가 들어와요?</h2>
  <p>걷기를 좋아하면 돼요. 느려도 괜찮아요.</p>
  <h2>어떻게 들어와요?</h2>
  <ol>
    <li>이름과 학년을 메일로 보내요.</li>
    <li>1월 9일 토요일 9시에 강릉역 앞에서 만나요.</li>
  </ol>
  <a href="mailto:walk@club.example?subject=동아리%20신청">
    메일로 신청하기
  </a>
</main>
<footer>
  <p>받는 주소는 walk@club.example 이에요.</p>
</footer>`,
    css: `body {
  margin: 0;
  padding: 20px 24px;
  background: #c8f031;
  color: #111;
  font-size: 17px;
  word-break: keep-all;
}
header {
  position: relative;
  border-bottom: 6px solid;
}
header p {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
}
h1 {
  margin: 6px 0 24px;
  font: 900 min(80px, 18.5vw)/1.02 system-ui;
  letter-spacing: -0.06em;
}
header .due {
  position: absolute;
  right: -6px;
  bottom: -14px;
  display: grid;
  place-content: center;
  width: 116px;
  height: 116px;
  border-radius: 50%;
  background: #111;
  color: #c8f031;
  font-size: 15px;
  text-align: center;
  rotate: 12deg;
}
.due b { font-size: 24px; }
h2 {
  margin: 20px 0 4px;
  font-size: 24px;
}
ul, ol {
  margin: 0;
  padding-left: 22px;
}
main a {
  display: block;
  margin-top: 20px;
  background: #111;
  color: #fff;
  font: 800 20px/60px system-ui;
  text-align: center;
  text-decoration: none;
}
:focus-visible {
  outline: 4px solid #111;
  outline-offset: 4px;
}`,
    see: ['h1', 'ol', 'make-event-page', 'make-group-signup', 'make-share-links', 'idea-heading-structure', 'css:letter-spacing', 'css:rotate'],
    kw: '동아리 모집 동호회 클럽 소개 회원 모집 신청 걷기 모임 신입 부원 club recruit join',
  },
  {
    id: 'make-menu-page', name: '가게 차림표', ko: '이름과 값과 알레르기', cat: 'mpage', lv: 2, kind: 'make', w: 400,
    easy: '가게에서 파는 것과 값을 한 쪽에 모은 차림표예요. 이름과 값이 점선으로 이어지고, 조심할 재료는 바로 아래에 말로 적혀 있어요.',
    pro: '갈래마다 h2 를 두고 그 아래 ul 의 li 하나에 이름, 값, 재료를 함께 넣었어요. 한 칸에 있어야 화면 낭독기가 ‘대추차 6,000원 잣이 들어가요’ 처럼 이어 읽어요. 점선은 b 의 ::after 에 그은 border-bottom 이에요. 가운뎃점을 글자로 늘어놓으면 화면 폭에 따라 모자라거나 넘치고, 소리로 들을 때도 거슬려요.',
    tips: ['견과와 우유 같은 재료는 그림 기호로만 적지 않아요. 기호의 뜻을 잘못 읽으면 사람이 아파요.', '다 떨어진 것은 지우지 말고 s 로 긋고 ‘오늘은 없어요’ 라고 적어요. 지우면 안 파는 줄 알아요.', '사진으로 찍어 올린 차림표는 휴대폰에서 벌려 가며 보아야 하고 글자 찾기도 안 돼요.'],
    code: `<header>
  <h1>예시 찻집</h1>
  <p>11시부터 20시까지, 월요일은 쉬어요</p>
</header>
<main>
  <h2>따뜻한 차</h2>
  <ul>
    <li><b>귤차</b> <span>5,000원</span></li>
    <li><b>보리차</b> <span>4,000원</span></li>
    <li>
      <b>대추차</b> <span>6,000원</span>
      <small>잣이 들어가요</small>
    </li>
  </ul>
  <h2>곁들임</h2>
  <ul>
    <li>
      <b>찹쌀떡</b> <span>3,000원</span>
      <small>콩이 들어가요</small>
    </li>
    <li>
      <b>곶감 말이</b> <span>4,000원</span>
      <small>호두가 들어가요</small>
    </li>
  </ul>
</main>
<footer>
  <p>먹으면 안 되는 것이 있으면 주문할 때 알려 주세요.</p>
</footer>`,
    css: `body {
  margin: 0;
  padding: 26px 34px 34px;
  background: #24160f;
  box-shadow:
    inset 0 0 0 10px #24160f,
    inset 0 0 0 12px #d3ab62,
    inset 0 0 0 16px #24160f,
    inset 0 0 0 17px #d3ab62;
  color: #f8ecd4;
  font: 19px/1.5 serif;
  word-break: keep-all;
}
header { text-align: center; }
h1 {
  margin: 0;
  color: #e9c57f;
  font-size: 52px;
  line-height: 1.2;
  letter-spacing: 4px;
}
p {
  margin: 2px 0 0;
  font-size: 15px;
}
h2 {
  margin: 16px 0 4px;
  color: #e9c57f;
  font-size: 22px;
}
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  flex-wrap: wrap;
  gap: 0 8px;
  padding: 3px 0;
}
b {
  display: flex;
  flex: 1;
  gap: 8px;
}
b::after {
  flex: 1;
  margin-bottom: 9px;
  border-bottom: 2px dotted #b08a4a;
  content: "";
}
small {
  width: 100%;
  color: #e2c08a;
}
footer {
  margin-top: 18px;
  border-top: 1px solid #d3ab62;
}`,
    see: ['ul', 'idea-heading-structure', 's', 'small', 'make-menu-board', 'make-price-table', 'css:make-dot-leader', 'css:box-shadow'],
    kw: '메뉴판 차림표 메뉴 가격표 카페 찻집 식당 음식 알레르기 점선 menu page cafe restaurant price',
  },
  {
    id: 'make-about-page', name: '만드는 사람들', ko: '회사 소개 한 쪽', cat: 'mpage', lv: 2, kind: 'make', w: 560,
    easy: '어떤 사람들이 왜 이 일을 하는지 알리는 소개 페이지예요. 하고 싶은 일을 한 문장으로 크게 적고, 사람과 걸어온 길을 그 아래에 놓아요.',
    pro: 'h1 은 회사 이름이 아니라 하려는 일이에요. 이름은 그 위의 p 에 작게 두고, 문서의 title 에는 이름을 적어요. 걸어온 길은 해마다 차례가 있어서 ol 이고, ‘2019’ 처럼 네 자리 해는 time 안에 그대로 적어도 돼요. 찾아오는 곳과 메일은 이 쪽을 만든 곳의 연락처라 address 가 맞아요. 우산 셋은 ::before 의 배경이라 화면 낭독기에는 이름만 들려요.',
    tips: ['‘고친 우산 1,234개’ 같은 수에는 언제 센 것인지를 함께 적어요. 때가 없는 수는 해가 가도 고치지 않게 돼요.', '사람 사진과 이름은 허락을 받고 올려요. 그만둔 사람의 것은 바로 내려요.'],
    code: `<header>
  <p>예시 우산 작업실</p>
  <h1>비 오는 날을 기다리게 만들어요</h1>
</header>
<main>
  <h2>만드는 사람</h2>
  <ul>
    <li><b>가람</b> 우산살</li>
    <li><b>나래</b> 천과 색</li>
    <li><b>하늘</b> 고치기</li>
  </ul>
  <h2>걸어온 길</h2>
  <ol>
    <li><time>2019</time> 작은 방에서 셋이 시작했어요.</li>
    <li><time>2023</time> 부러진 우산을 고쳐 주기로 했어요.</li>
    <li><time>2026</time> 11월까지 우산 1,234개를 고쳤어요.</li>
  </ol>
  <h2>만나러 오기</h2>
  <address>
    강릉 솔밭길 12, 평일 10시부터 17시까지
    <a href="mailto:hi@umbrella.example">hi@umbrella.example</a>
  </address>
</main>
<footer>
  <small>회사 이름과 수는 모두 예로 적었어요.</small>
</footer>`,
    css: `body {
  margin: 0;
  padding: 18px 28px 28px;
  background: #fff;
  color: #14182b;
  font-size: 17px;
  word-break: keep-all;
}
header p {
  margin: 0;
  color: #b3261e;
  font-size: 20px;
  font-weight: 800;
}
h1 {
  margin: 0 0 14px;
  font: 900 min(54px, 11vw)/1.14 system-ui;
  letter-spacing: -0.05em;
}
h2 {
  margin: 0;
  font-size: 22px;
}
ul, ol {
  margin: 8px 0 28px;
  padding: 0;
  list-style: none;
}
ul {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 150px));
  gap: 16px;
  text-align: center;
}
ul li { color: #d6336c; }
ul li:nth-child(2) { color: #1c6fd1; }
ul li:nth-child(3) { color: #a35c00; }
ul li::before {
  display: block;
  height: 104px;
  background:
    linear-gradient(#14182b 0 0) 50% 100% / 5px 48px no-repeat,
    radial-gradient(50% 100% at 50% 100%, currentcolor 98%, #0000)
      0 0 / 100% 62px no-repeat;
  content: "";
}
b, address a { display: block; }
ol li {
  padding: 10px 0;
  border-top: 2px solid;
}
time { font-weight: 900; }
address { font-style: normal; }
address a {
  color: #1558ad;
  line-height: 44px;
}`,
    see: ['h1', 'title', 'address', 'time', 'make-team', 'make-stats', 'make-contact-page', 'css:fn-radial-gradient'],
    kw: '회사 소개 어바웃 만든 사람 팀 소개 연혁 브랜드 소개 우리는 about page about us company team history',
  },
  {
    id: 'make-contact-page', name: '연락처 페이지', ko: '전화, 메일, 여는 시각', cat: 'mpage', lv: 2, kind: 'make', w: 420,
    easy: '물어볼 것이 생긴 사람이 바로 연락하게 돕는 페이지예요. 전화번호가 가장 커서 휴대폰에서는 숫자를 누르면 바로 전화를 걸 수 있어요.',
    pro: 'tel 링크에는 나라 번호부터 적어요. 064 의 앞자리 0 을 빼고 +82 를 붙이면 다른 나라에서 눌러도 걸려요. 화면에는 늘 보던 대로 064-123-4567 로 적어요. address 는 이 쪽을 맡은 곳의 연락처라는 뜻이라 여기서 가장 잘 맞아요. address 안에는 제목을 넣을 수 없어서 h1 과 h2 는 밖에 두었어요.',
    tips: ['컴퓨터에서 tel 링크를 누르면 전화 앱을 고르라는 창만 뜨기도 해요. 번호를 그림으로 넣지 말고 고르고 복사할 수 있는 글로 둬요.', '전화가 덜 붐비는 때를 한 줄 적으면 기다리는 사람이 줄어요.'],
    code: `<header>
  <h1>무엇을 도와줄까요?</h1>
  <address>
    <a href="tel:+82641234567">064-123-4567</a><br>
    <a href="mailto:help@trip.example">help@trip.example</a>
  </address>
</header>
<main>
  <h2>전화받는 때</h2>
  <table>
    <tr><th scope="row">평일</th><td>9시부터 18시</td></tr>
    <tr><th scope="row">토요일</th><td>10시부터 13시</td></tr>
    <tr><th scope="row">일요일, 공휴일</th><td>쉬어요</td></tr>
  </table>
  <p>월요일 아침이 가장 붐벼요. 오후에 걸면 빨리 받아요.</p>
  <h2>직접 올 때</h2>
  <p>제주 바닷가로 12, 2층. 차는 건물 뒤에 세워요.</p>
</main>
<nav aria-labelledby="first">
  <h2 id="first">전화하기 전에 볼 것</h2>
  <ul>
    <li><a href="/help#change">표를 다른 날로 바꾸기</a></li>
    <li><a href="/help#refund">돈 돌려받기</a></li>
  </ul>
</nav>
<footer>
  <small>전화번호와 주소는 예로 적었어요.</small>
</footer>`,
    css: `body {
  margin: 0;
  background: #fff4ef;
  color: #35100a;
  font-size: 17px;
  word-break: keep-all;
}
header {
  padding: 28px 24px 22px;
  background: #ff7b61;
}
h1 {
  margin: 0;
  font-size: 26px;
}
address {
  font-style: normal;
  font-weight: 700;
}
address a {
  display: inline-block;
  color: inherit;
  font-size: 20px;
  line-height: 48px;
}
address a:first-child {
  font: 900 min(52px, 12vw)/1.6 system-ui;
  letter-spacing: -0.04em;
  white-space: nowrap;
  text-decoration-thickness: 5px;
  text-underline-offset: 8px;
}
main, nav, footer { padding: 0 24px 16px; }
h2 {
  margin: 20px 0 6px;
  font-size: 20px;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 9px 0;
  border-bottom: 1px solid #e3b3a6;
  text-align: left;
}
p { margin: 10px 0 0; }
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
li a {
  display: inline-block;
  color: #a5290f;
  line-height: 44px;
}
:focus-visible { outline: 3px solid #35100a; }`,
    see: ['address', 'a', 'input-tel', 'make-contact-card', 'make-contact-form', 'make-map-embed', 'make-faq-page', 'css:text-underline-offset'],
    kw: '연락처 문의 고객센터 전화번호 전화 걸기 이메일 오시는 길 영업시간 tel mailto contact page',
  },
  {
    id: 'make-faq-page', name: '도움말 페이지', ko: '갈래로 나눈 물음과 답', cat: 'mpage', lv: 2, kind: 'make', w: 480,
    easy: '자주 받는 물음을 갈래마다 나누어 모은 도움말 페이지예요. 위에서 갈래를 고르고, 궁금한 물음을 누르면 답이 펼쳐져요.',
    pro: '갈래마다 h2 가 있고 위의 nav 가 그 id 로 데려가요. 답의 p 에도 id 를 적었어요. 그래서 /help#refund 처럼 답 하나만 가리키는 링크를 만들 수 있어요. 요즘 브라우저는 접힌 details 안의 id 로 들어오면 그 칸을 저절로 펼쳐 줘요. details 에 적은 id 로는 자리만 옮기고 펼치지 않으니, id 는 안쪽의 답에 적어요.',
    tips: ['물음은 사람들이 실제로 보내온 말로 적어요. ‘환불 정책 안내’ 보다 ‘돈은 언제 돌려받아요?’ 를 먼저 찾아요.', '같은 물음이 자꾸 오면 답을 늘리기 전에 그 화면을 고쳐요. 도움말은 마지막에 찾는 곳이에요.'],
    code: `<header>
  <h1>궁금해요<span>?</span></h1>
  <nav aria-label="갈래">
    <a href="#ticket">표</a>
    <a href="#money">돈</a>
    <a href="#bag">짐</a>
  </nav>
</header>
<main>
  <h2 id="ticket">표</h2>
  <details>
    <summary>표를 잃어버렸어요</summary>
    <p id="lost">예매 번호 문자를 보여 주면 다시 뽑아 줘요.</p>
  </details>
  <details>
    <summary>날짜를 바꾸고 싶어요</summary>
    <p id="change">떠나기 하루 전까지 ‘내 표’ 에서 바꿔요.</p>
  </details>
  <h2 id="money">돈</h2>
  <details>
    <summary>돈은 언제 돌려받아요?</summary>
    <p id="refund">표를 물린 날부터 사흘 안에 들어와요.</p>
  </details>
  <h2 id="bag">짐</h2>
  <details>
    <summary>자전거도 실을 수 있어요?</summary>
    <p id="bike">접는 자전거는 가방에 넣으면 돼요.</p>
  </details>
</main>
<footer>
  <h2>여기에 없나요?</h2>
  <a href="tel:+82641234567">064-123-4567 로 전화하기</a>
</footer>`,
    css: `body {
  margin: 0;
  background: #f4effd;
  color: #21103f;
  font-size: 18px;
  word-break: keep-all;
}
header {
  position: relative;
  overflow: hidden;
  padding: 26px 24px 22px;
  background: #5a1fb8;
  color: #fff;
}
h1 {
  margin: 0 0 14px;
  font: 900 min(64px, 14vw)/1.15 system-ui;
}
h1 span {
  position: absolute;
  top: -20px;
  right: 20px;
  color: #ffd43b;
  font-size: 210px;
  line-height: 1;
  rotate: 12deg;
}
nav {
  display: flex;
  gap: 8px;
}
nav a {
  padding: 0 20px;
  border-radius: 24px;
  background: #fff;
  color: #4a159c;
  font: 800 18px/46px system-ui;
  text-decoration: none;
}
main, footer { padding: 0 24px 20px; }
h2 {
  margin: 18px 0 6px;
  font-size: 20px;
}
details {
  margin-bottom: 8px;
  padding: 0 16px;
  background: #fff;
}
summary { font: 700 18px/52px system-ui; }
p { margin: 0 0 14px; }
footer a {
  display: inline-block;
  color: #4a159c;
  line-height: 44px;
}
:focus-visible {
  outline: 4px solid #ff8c1a;
  outline-offset: 2px;
}`,
    see: ['details', 'summary', 'attr-details-name', 'make-faq', 'make-qna', 'idea-fragment-links', 'json-faq', 'make-contact-page'],
    kw: '도움말 자주 묻는 질문 FAQ 고객 지원 헬프 센터 물음 답 접기 펼치기 help center support page',
  },
  {
    id: 'make-terms-page', name: '이용 약관', ko: '조 번호와 고친 날', cat: 'mpage', lv: 2, kind: 'make', w: 460,
    easy: '서비스를 쓰는 사람과 만드는 사람의 약속을 적은 페이지예요. 언제부터 따르는지와 짧은 요약을 먼저 적고, 조마다 번호를 붙여요.',
    pro: '‘제2조’ 는 CSS 카운터로 붙이지 않고 h2 에 글로 적었어요. 카운터가 만든 글자는 복사할 때 빠지고, 쪽 안에서 찾기로도 안 나와요. 약관은 ‘제2조를 보세요’ 라고 가리키는 글이라 번호가 글 안에 있어야 해요. section 마다 id 를 적으면 /terms#a2 처럼 한 조만 보내 줄 수 있어요. 시작하는 날은 time 으로 적었어요.',
    tips: ['여기 적힌 글은 꼴을 보여 주는 예예요. 진짜로 쓸 약관은 법을 아는 사람에게 보인 뒤에 올려요.', '고친 뒤에도 옛 약관을 지우지 않아요. 다툼이 생기면 그때 따르던 약관을 보아야 해요.', '요약은 이해를 돕는 글이에요. 본문과 다르게 적으면 어느 쪽이 맞는지부터 다투게 돼요.'],
    code: `<header>
  <h1>예시 여행 수첩 이용 약관</h1>
  <p>
    <time datetime="2027-01-04">2027년 1월 4일</time>부터 이 약관을 따라요.
  </p>
</header>
<main>
  <aside aria-labelledby="short">
    <h2 id="short">짧게 말하면</h2>
    <ul>
      <li>올린 글과 사진은 올린 사람의 것이에요.</li>
      <li>그만두면 30일 안에 모두 지워요.</li>
    </ul>
  </aside>
  <section id="a1">
    <h2>제1조 무엇에 대한 약속인가</h2>
    <p>여행 수첩을 쓰는 사람과 만드는 사람이 지킬 것을 적어요.</p>
  </section>
  <section id="a2">
    <h2>제2조 글과 사진</h2>
    <ol>
      <li>올린 글과 사진은 올린 사람의 것이에요.</li>
      <li>남이 찍은 사진은 허락을 받고 올려요.</li>
    </ol>
  </section>
  <section id="a3">
    <h2>제3조 그만둘 때</h2>
    <p>설정에서 언제든 그만둘 수 있고, 30일 안에 모두 지워요.</p>
  </section>
</main>
<footer>
  <a href="/terms/2026-03">바꾸기 전 약관 (2026년 3월)</a>
</footer>`,
    css: `html { background: #cfd3da; }
body {
  max-width: 640px;
  margin: 16px auto;
  padding: 24px 28px;
  box-shadow: 0 2px 14px #0003;
  background: #fff;
  color: #1c1f26;
  font-size: 16px;
  line-height: 1.7;
  word-break: keep-all;
}
header {
  border-bottom: 5px solid #1c1f26;
}
h1 {
  margin: 0;
  font-size: 34px;
  line-height: 1.25;
}
header p { margin: 6px 0 12px; }
aside {
  margin: 18px 0;
  padding: 12px 18px;
  background: #fff1b8;
}
h2 {
  margin: 0;
  font-size: 19px;
}
ul, ol {
  margin: 4px 0 0;
  padding-left: 22px;
}
section {
  padding: 14px 0;
  border-top: 1px solid #b9bec8;
}
section:target { background: #e4efff; }
section p { margin: 4px 0 0; }
footer {
  padding-top: 8px;
  border-top: 1px solid #b9bec8;
}
footer a {
  display: inline-block;
  color: #1453a8;
  line-height: 44px;
}
:focus-visible {
  outline: 3px solid #1453a8;
  outline-offset: 2px;
}`,
    see: ['section', 'time', 'aside', 'ol', 'make-terms', 'idea-fragment-links', 'css:fn-counter', 'css:target'],
    kw: '이용약관 약관 개인정보 처리방침 조항 제1조 시행일 규정 동의 법 terms of service policy legal page',
  },
  {
    id: 'make-gallery-page', name: '사진첩 페이지', ko: '누르면 크게 뜨는 사진', cat: 'mpage', lv: 3, kind: 'make', w: 480, since: 2024,
    easy: '여행 사진을 한 화면에 모아 보는 사진첩이에요. 작은 사진을 누르면 화면 가운데에 크게 뜨고, 바깥을 누르거나 Esc 를 누르면 닫혀요.',
    pro: '단추의 popovertarget 에 적은 id 와 같은 figure 가 열려요. popover 는 모든 것 위에 뜨고, 바깥을 누르면 닫히는 일까지 브라우저가 해요. 닫혀 있는 동안에는 figure 가 화면에 없어요. 그래서 큰 사진에 loading="lazy" 를 적으면 처음 열 때에야 받아요. 단추의 이름은 그 안에 든 사진의 alt 가 돼요. alt 가 비면 이름 없는 단추가 되고 말아요.',
    tips: ['여기서는 같은 파일을 두 번 썼지만, 진짜로는 단추에 작은 사진을, figure 에 큰 사진을 넣어요.', '휴대폰 낭독기에는 Esc 키가 없어요. 그래서 popovertargetaction="hide" 를 적은 닫기 단추를 함께 뒀어요.'],
    code: `<header>
  <h1>가을 여행 사진</h1>
  <p>강릉에서 사흘, 세 장</p>
</header>
<main>
  <button popovertarget="a">
    <img src="mountain.svg" alt="해가 뜬 산">
  </button>
  <button popovertarget="b">
    <img src="night.svg" alt="달이 뜬 밤의 산">
  </button>
  <button popovertarget="c">
    <img src="weather.svg" alt="해와 구름">
  </button>
</main>
<figure popover id="a">
  <img src="mountain.svg" alt="해가 뜬 산" loading="lazy">
  <figcaption>첫째 날, 산장 앞에서
    <button popovertarget="a" popovertargetaction="hide">닫기</button>
  </figcaption>
</figure>
<figure popover id="b">
  <img src="night.svg" alt="달이 뜬 밤의 산" loading="lazy">
  <figcaption>둘째 날, 밤 열 시
    <button popovertarget="b" popovertargetaction="hide">닫기</button>
  </figcaption>
</figure>
<figure popover id="c">
  <img src="weather.svg" alt="해와 구름" loading="lazy">
  <figcaption>셋째 날, 돌아오는 길
    <button popovertarget="c" popovertargetaction="hide">닫기</button>
  </figcaption>
</figure>`,
    css: `body {
  margin: 0;
  background: #0d0d0f;
  color: #fff;
  word-break: keep-all;
}
header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  padding: 12px 16px;
}
h1, p { margin: 0; }
main {
  display: grid;
  grid-template: 25vw 25vw / 2fr 1fr;
  gap: 6px;
}
button { border: 0; }
main button {
  padding: 0;
  cursor: zoom-in;
}
main button:first-child { grid-row: span 2; }
main img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
[popover] {
  width: min(88vw, 560px);
  padding: 0;
  border: 0;
  background: #fff;
  color: #111;
  text-align: center;
}
::backdrop { background: #000c; }
[popover] img {
  display: block;
  width: 100%;
  max-height: 64vh;
  object-fit: cover;
}
figcaption { padding-top: 10px; }
[popover] button {
  display: block;
  width: 100%;
  margin-top: 10px;
  background: #26262b;
  color: #fff;
  font: 700 16px/48px system-ui;
}
:focus-visible {
  outline: 4px solid #ffd43b;
  outline-offset: -4px;
}`,
    see: ['attr-popover', 'attr-popovertarget', 'attr-popovertargetaction', 'idea-lazy-loading', 'attr-alt', 'make-gallery-list', 'css:object-fit', 'js:make-lightbox'],
    kw: '사진첩 갤러리 앨범 사진 확대 크게 보기 라이트박스 모자이크 여행 사진 photo gallery lightbox popover',
  },
  {
    id: 'make-search-page', name: '찾기 페이지', ko: '찾는 칸, 거르기, 결과', cat: 'mpage', lv: 2, kind: 'make', w: 480, since: 2023,
    easy: '찾는 말을 적고 조건으로 거르고 결과까지 보는 한 쪽이에요. 찾은 뒤에도 적었던 말이 칸에 남아 있어서 한 글자만 고쳐 다시 찾아요.',
    pro: 'form 에 method 를 적지 않으면 찾은 말이 주소에 남아요. /find?q=바다&rain=on 같은 주소라 결과를 그대로 보내거나 즐겨찾기에 넣을 수 있어요. 서버는 그 주소를 읽어 value 와 checked 를 다시 채워 줘요. search 는 찾는 자리라는 뜻의 태그라 화면 낭독기로 바로 건너뛸 수 있어요. h1 에 찾은 말과 수를 넣으면 결과가 나왔는지 제목만 들어도 알아요.',
    tips: ['title 에도 찾은 말을 넣어요. 탭을 여럿 열어 두어도 무엇을 찾던 것인지 보여요.', '거르는 칸을 누르자마자 쪽을 새로 부르면 하나씩 고르는 사람이 자꾸 끊겨요. 찾기 단추를 누를 때 한꺼번에 보내요.'],
    code: `<header>
  <search>
    <form action="/find">
      <label for="q">어디에 가고 싶어요?</label>
      <div>
        <input type="search" id="q" name="q" value="바다" required>
        <button>찾기</button>
      </div>
      <fieldset>
        <legend>이런 곳만</legend>
        <label>
          <input type="checkbox" name="rain" checked> 비 와도 돼요
        </label>
        <label>
          <input type="checkbox" name="walk"> 역에서 걸어요
        </label>
      </fieldset>
    </form>
  </search>
</header>
<main>
  <h1>‘바다’ 로 찾은 곳 셋</h1>
  <ol>
    <li>
      <h2><a href="/place/1">강릉 유리 바다 전망대</a></h2>
      <p>지붕이 있어서 비가 와도 파도를 봐요.</p>
    </li>
    <li>
      <h2><a href="/place/2">부산 바다 도서관</a></h2>
      <p>창가 자리에 앉으면 바다가 보여요.</p>
    </li>
    <li>
      <h2><a href="/place/3">제주 바다 아래 전시관</a></h2>
      <p>물고기를 옆에서 보며 걸어요.</p>
    </li>
  </ol>
</main>`,
    css: `body {
  margin: 0;
  background: #f1f7f7;
  color: #10282b;
  word-break: keep-all;
}
header {
  padding: 24px;
  background: #006d77;
  color: #fff;
}
[for="q"] { font: 800 28px system-ui; }
form div {
  display: flex;
  margin: 10px 0 14px;
}
[type="search"] {
  flex: 1;
  min-width: 0;
  padding: 0 18px;
  border: 0;
  border-radius: 30px 0 0 30px;
  background: #fff;
  color: #10282b;
  font: 22px/60px system-ui;
}
button {
  padding: 0 24px;
  border: 0;
  border-radius: 0 30px 30px 0;
  background: #ffb703;
  color: #10282b;
  font: 800 20px/60px system-ui;
}
fieldset {
  display: flex;
  flex-wrap: wrap;
  gap: 0 18px;
  padding: 0;
  border: 0;
}
fieldset label { line-height: 40px; }
main { padding: 14px 24px; }
h1 { font-size: 20px; }
ol { padding-left: 22px; }
h2 {
  margin: 0;
  font-size: 19px;
}
h2 a {
  display: inline-block;
  color: #00616a;
  line-height: 40px;
}
li p { margin: 0 0 12px; }
:focus-visible {
  outline: 4px solid #c2410c;
}`,
    see: ['search', 'input-search', 'attr-method', 'make-search-form', 'make-search-result', 'make-filter-form', 'idea-page-title', 'js:url-search-params'],
    kw: '검색 페이지 찾기 결과 거르기 필터 검색창 쿼리 주소 GET search results page filter query',
  },
  {
    id: 'make-login-page', name: '로그인 페이지', ko: '들어가는 일만 하는 쪽', cat: 'mpage', lv: 2, kind: 'make', w: 480,
    easy: '들어가는 일 하나만 하는 페이지예요. 메뉴와 광고를 걷어 내고 칸 둘과 단추, 막힌 사람을 위한 링크 둘만 남겼어요.',
    pro: '로그인해야 보이는 쪽을 누른 사람은 여기로 왔다가 그 쪽으로 돌아가야 해요. 그래서 가려던 주소를 hidden 칸에 담아 함께 보내요. 서버는 그 값이 우리 사이트 안의 주소인지 꼭 확인해요. 그냥 믿으면 누군가 그 값에 가짜 사이트를 적어 사람을 보낼 수 있어요. 밤 그림은 꾸밈이라 alt 를 비웠어요. 화면이 좁으면 auto-fit 이 한 줄로 바꿔서 그림이 위로 가요.',
    tips: ['틀려서 이 쪽을 다시 그릴 때 적었던 메일은 남기고 비밀번호만 비워요.', '첫 칸에 autofocus 를 적으면 화면 낭독기가 제목을 건너뛰고 칸부터 읽어요. 제목만으로 아는 쪽에서만 써요.'],
    code: `<header>
  <img src="night.svg" alt="">
  <a href="/">예시 여행 수첩</a>
</header>
<main>
  <h1>로그인</h1>
  <form action="/login" method="post">
    <input type="hidden" name="next" value="/trip/12">
    <label for="mail">메일</label>
    <input type="email" id="mail" name="mail"
      autocomplete="username" required>
    <label for="pw">비밀번호</label>
    <input type="password" id="pw" name="pw"
      autocomplete="current-password" required>
    <button>들어가기</button>
  </form>
  <ul>
    <li><a href="/forgot">비밀번호를 잊었어요</a></li>
    <li><a href="/join">처음 왔어요</a></li>
  </ul>
</main>`,
    css: `body {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  min-height: 100vh;
  margin: 0;
  color: #141b3c;
}
header {
  position: relative;
  min-height: 150px;
  background: #1f2a5c;
}
header img {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
a {
  display: inline-block;
  color: #2b3fd0;
  line-height: 40px;
}
header a {
  position: relative;
  padding: 0 20px;
  color: #fff;
  font: 800 20px/60px system-ui;
}
main {
  align-self: center;
  padding: 16px 24px;
}
h1 { margin: 0; }
label {
  display: block;
  margin-top: 8px;
  font-weight: 700;
}
input {
  box-sizing: border-box;
  width: 100%;
  padding: 0 12px;
  border: 2px solid #7a84a6;
  border-radius: 8px;
  font: 17px/42px system-ui;
}
button {
  width: 100%;
  margin-top: 14px;
  border: 0;
  border-radius: 8px;
  background: #2b3fd0;
  color: #fff;
  font: 800 18px/50px system-ui;
}
ul {
  padding: 0;
  list-style: none;
}`,
    see: ['make-login', 'make-signup', 'input-hidden', 'auto-username', 'auto-current-password', 'attr-autofocus', 'idea-password-ux', 'css:object-fit'],
    kw: '로그인 페이지 로그인 화면 회원 들어가기 비밀번호 찾기 돌아갈 주소 리다이렉트 login page sign in screen',
  },
  {
    id: 'make-thank-you', name: '고마워요 페이지', ko: '보낸 뒤에 보는 쪽', cat: 'mpage', lv: 2, kind: 'make', w: 440,
    easy: '글을 보내거나 신청을 마친 사람이 바로 보게 되는 페이지예요. 잘 갔는지와 이제 무슨 일이 생기는지를 알려 줘서 마음을 놓게 해요.',
    pro: '서버는 보낸 글을 받은 자리에서 이 쪽을 그려 주지 않아요. 303 으로 답해서 브라우저가 이 주소로 다시 오게 해요. 그러면 새로 고침을 눌러도 이 쪽만 다시 열리고 같은 글이 두 번 가지 않아요. 앞으로의 일은 차례가 있어서 ol 이고, 언제까지인지를 꼭 넣었어요. 체크 그림은 h1 과 같은 말이라 aria-hidden 으로 소리에서 뺐어요.',
    tips: ['접수 번호를 1, 2, 3 차례로 매겨 주소에 넣지 않아요. 숫자만 바꾸어 남의 것을 열어 볼 수 있어요.', '여기서 할 일이 끝난 사람이에요. 막다른 길이 되지 않게 이어서 갈 곳을 한두 군데 놓아요.'],
    code: `<main>
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="24" fill="#c2185b"/>
    <path d="m13 25 8 8 15-17"/>
  </svg>
  <h1>잘 받았어요, 고마워요</h1>
  <p>접수 번호 <b>A-1224</b></p>
  <h2>이제 이렇게 돼요</h2>
  <ol>
    <li>받았다는 메일이 곧 가요.</li>
    <li>사람이 읽고 내일 저녁까지 답해요.</li>
    <li>더 적을 것이 있으면 그 메일에 답장해요.</li>
  </ol>
</main>
<nav aria-label="이어서 갈 곳">
  <a href="/">처음으로</a>
  <a href="/story">여행 이야기 읽기</a>
</nav>`,
    css: `body {
  margin: 0;
  padding: 26px 24px;
  background:
    radial-gradient(circle at 9% 54px, #ffb703 11px, #0000 12px),
    radial-gradient(circle at 25% 122px, #3a7bff 8px, #0000 9px),
    radial-gradient(circle at 90% 118px, #2a9d5c 11px, #0000 12px),
    radial-gradient(circle at 74% 44px, #ff5d3b 8px, #0000 9px),
    linear-gradient(#2a9d5c 0 0) 24% 34px / 26px 9px,
    linear-gradient(#3a7bff 0 0) 88% 40px / 9px 26px,
    linear-gradient(#ff5d3b 0 0) 7% 118px / 9px 26px,
    linear-gradient(#ffb703 0 0) 76% 118px / 26px 9px
    #ffd9e8;
  background-repeat: no-repeat;
  color: #3b0a22;
  font-size: 17px;
  text-align: center;
  word-break: keep-all;
}
svg {
  width: 112px;
  height: 112px;
}
path {
  fill: none;
  stroke: #fff;
  stroke-width: 6;
}
h1 {
  margin: 8px 0 0;
  font-size: min(36px, 8.4vw);
  line-height: 1.3;
}
p { margin: 4px 0 20px; }
b {
  padding: 2px 10px;
  background: #fff;
}
h2 {
  margin: 0;
  font-size: 20px;
}
ol {
  width: fit-content;
  margin: 8px auto 20px;
  padding-left: 22px;
  text-align: left;
}
nav a {
  display: inline-block;
  margin: 4px;
  padding: 0 20px;
  border-radius: 25px;
  background: #3b0a22;
  color: #fff;
  font: 700 17px/50px system-ui;
}`,
    see: ['ol', 'svg', 'aria-hidden', 'make-contact-form', 'make-newsletter', 'make-checkout-page', 'vs-get-post', 'css:fn-radial-gradient'],
    kw: '감사 페이지 완료 화면 접수 완료 신청 완료 보냈어요 새로고침 두 번 전송 thank you page confirmation success',
  },
  {
    id: 'make-maintenance', name: '고치는 중 안내', ko: '언제 다시 여는지', cat: 'mpage', lv: 2, kind: 'make', w: 480,
    easy: '사이트를 잠깐 닫고 손보는 동안 거는 한 장이에요. 몇 시에 다시 여는지를 크게 적고, 그동안에도 되는 일을 함께 알려요.',
    pro: '서버는 이 쪽을 503 이라는 응답 번호로 보내요. 잠깐 쉬는 중이라는 뜻이라 검색 로봇이 이 글을 원래 내용 대신 담아 가지 않아요. Retry-After 머리글에는 언제 다시 오면 되는지를 적어요. 다른 것이 다 멈춘 동안 뜨는 쪽이라 이 파일 하나로 다 되어야 해요. 그래서 그림을 svg 로 안에 그렸고, 진짜로 쓸 때는 CSS 도 style 태그로 안에 넣어요.',
    tips: ['‘잠시’ 와 ‘곧’ 은 사람마다 달라요. 시각을 적고, 늦어지면 그 시각부터 고쳐요.', '503 이 며칠씩 이어지면 찾기 결과에서 빠질 수 있어요. 오래 걸리는 일이면 읽는 쪽만이라도 먼저 열어요.'],
    code: `<main>
  <svg viewBox="0 0 120 120" aria-hidden="true">
    <path d="M60 6 94 108H26z" fill="#ff6a13"/>
    <path d="M48 42h24l9 27H39z" fill="#fff"/>
    <path d="M6 106h108v11H6z" fill="#22364c"/>
  </svg>
  <h1>지금 고치고 있어요</h1>
  <p>
    <time datetime="2026-12-24T06:00+09:00">아침 6시</time>에
    다시 열어요
  </p>
  <dl>
    <dt>지금은 안 돼요</dt>
    <dd>표 사기, 날짜 바꾸기</dd>
    <dt>지금도 돼요</dt>
    <dd>이미 산 표로 타기</dd>
  </dl>
</main>
<footer>
  <p>급하면 <a href="tel:+82641234567">064-123-4567</a></p>
  <small>새벽 2시에 시작했어요. 늦어지면 이 글을 고쳐요.</small>
</footer>`,
    css: `body {
  margin: 0;
  padding: 24px;
  background: #cfe8ff;
  color: #10263c;
  font-size: 18px;
  word-break: keep-all;
}
svg {
  float: right;
  width: 36%;
  max-width: 200px;
}
h1 {
  margin: 0;
  font: 900 min(46px, 10vw)/1.2 system-ui;
}
main p {
  margin: 12px 0 0;
  font-size: 24px;
  font-weight: 700;
}
time {
  padding: 0 8px;
  background: #10263c;
  color: #fff;
}
dl {
  clear: both;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 6px 18px;
  margin: 0;
  padding: 16px 0;
}
dt { font-weight: 800; }
dd { margin: 0; }
footer {
  padding-top: 8px;
  border-top: 3px solid;
}
footer p { margin: 0; }
a {
  display: inline-block;
  color: inherit;
  font-weight: 800;
  line-height: 44px;
}`,
    see: ['time', 'dl', 'svg', 'make-coming-soon', 'make-404', 'meta-refresh', 'meta-robots', 'css:float'],
    kw: '점검 중 서버 점검 공사 중 유지보수 업데이트 503 다시 열기 임시 페이지 maintenance downtime page',
  },
  {
    id: 'make-checkout-page', name: '계산하는 쪽', ko: '주문 확인과 낼 돈', cat: 'mpage', lv: 3, kind: 'make', w: 520,
    easy: '물건을 담은 뒤 돈을 내기 바로 앞에서 보는 페이지예요. 어디로 가는지와 모두 얼마인지를 한 화면에서 확인하고 단추를 눌러요.',
    pro: '마지막 단추에는 ‘다음’ 대신 낼 돈을 적어요. 누르면 돈이 나간다는 것을 누르기 전에 알아야 해요. 화면의 값은 보여 주는 것일 뿐이라 서버가 처음부터 다시 셈해요. 폼으로 오는 값은 누구나 고쳐 보낼 수 있어요. 물건과 값은 표로 적고 합계는 tfoot 에 뒀어요. 내는 방법은 하나만 고르는 것이라 name 이 같은 radio 를 fieldset 으로 묶었어요.',
    tips: ['카드 번호 칸은 직접 만들지 않아요. 결제 회사의 창을 띄우면 번호가 우리 서버를 지나가지 않아요.', '단추를 두 번 누르는 사람이 꼭 있어요. 주문마다 번호를 붙여 두고 같은 번호가 또 오면 서버가 버려요.', '보내는 값을 마지막에 갑자기 더하지 않아요. 담을 때부터 보여 주면 여기서 돌아가는 사람이 줄어요.'],
    code: `<header>
  <h1>주문 확인</h1>
  <a href="/cart">담은 것 고치기</a>
</header>
<main>
  <form action="/pay" method="post">
    <div>
      <h2>받는 곳</h2>
      <p>봄<br>제주 바닷가로 12<br>064-123-4567</p>
      <fieldset>
        <legend>내는 방법</legend>
        <label>
          <input type="radio" name="how" value="card" checked> 카드
        </label>
        <label>
          <input type="radio" name="how" value="bank"> 계좌 이체
        </label>
      </fieldset>
    </div>
    <div>
      <h2>낼 돈</h2>
      <table>
        <tbody>
          <tr><th scope="row">우산 1개</th><td>18,000원</td></tr>
          <tr><th scope="row">지도 2장</th><td>6,000원</td></tr>
          <tr><th scope="row">보내는 값</th><td>3,000원</td></tr>
        </tbody>
        <tfoot>
          <tr><th scope="row">모두</th><td>27,000원</td></tr>
        </tfoot>
      </table>
      <button>27,000원 내기</button>
    </div>
  </form>
</main>`,
    css: `body {
  margin: 0;
  padding: 16px;
  background: #e6e9ee;
  color: #1a1e27;
  font-size: 17px;
  word-break: keep-all;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
h1, h2 { margin: 0; }
header a {
  color: #1a4fb0;
  line-height: 48px;
}
form {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(215px, 1fr));
  gap: 12px;
}
form div {
  padding: 16px;
  border-radius: 16px;
  background: #fff;
}
h2, legend { font: 800 18px/1.4 system-ui; }
p { margin: 4px 0 16px; }
fieldset {
  padding: 0;
  border: 0;
}
label {
  display: block;
  line-height: 40px;
}
table {
  width: 100%;
  border-collapse: collapse;
  line-height: 36px;
}
th {
  font-weight: 400;
  text-align: left;
}
td { text-align: right; }
tfoot { border-top: 2px solid; }
tfoot :is(th, td) { font: 800 22px/52px system-ui; }
button {
  width: 100%;
  border: 0;
  border-radius: 12px;
  background: #0b7a49;
  color: #fff;
  font: 800 20px/56px system-ui;
}`,
    see: ['make-order-form', 'make-payment-form', 'make-receipt', 'make-shop-page', 'tfoot', 'input-radio', 'fieldset', 'js:make-cart'],
    kw: '결제 페이지 주문서 주문 확인 장바구니 합계 배송비 계산 쇼핑몰 checkout order summary payment page',
  },
  {
    id: 'make-ticket-page', name: '공연 표', ko: '문 앞에서 보여 주는 표', cat: 'mpage', lv: 2, kind: 'make', w: 460,
    easy: '휴대폰에 띄워 문 앞에서 보여 주는 표예요. 찍을 QR 이 가장 크고, 점선 아래에 언제 어느 자리인지가 바로 보여요.',
    pro: 'QR 은 뜻이 있는 그림이라 alt 에 무엇에 쓰는지를 적어요. 안 찍힐 때 읽어 줄 번호는 글로도 적어 둬요. QR 둘레에는 점 네 개만큼의 흰 띠가 있어야 기계가 찾아내요. 그래서 색이 있는 바탕에 바로 놓지 않고 흰 표 위에 올렸어요. 양옆의 파인 자리는 mask 에 radial-gradient 두 장을 왼쪽과 오른쪽에 반씩 놓아 오려 낸 것이에요.',
    tips: ['지하 공연장 문 앞에서는 신호가 약할 때가 많아요. ‘미리 화면을 찍어 두세요’ 한 줄이 줄을 줄여요.', 'QR 색을 뒤집어 어두운 바탕에 흰 점으로 그리면 못 읽는 기계가 있어요. 어두운 모드에서도 그대로 둬요.'],
    code: `<main>
  <article>
    <h1>겨울밤 피리 소리</h1>
    <img src="qr.svg" alt="들어갈 때 찍는 QR 코드">
    <p>A1224-07</p>
    <dl>
      <dt>때</dt>
      <dd>
        <time datetime="2026-12-24T19:30+09:00">12월 24일 19:30</time>
      </dd>
      <dt>곳</dt>
      <dd>서울 숲길 12, 지하 1층</dd>
      <dt>자리</dt>
      <dd>나열 7번</dd>
    </dl>
  </article>
  <p>화면을 밝게 하고 문 앞에서 보여 주세요.</p>
</main>
<footer>
  <a href="/ticket/A1224-07/cancel">못 가게 됐어요</a>
</footer>`,
    view: `<main>
  <article>
    <h1>겨울밤 피리 소리</h1>
    <img src="${QR}" alt="들어갈 때 찍는 QR 코드">
    <p>A1224-07</p>
    <dl>
      <dt>때</dt>
      <dd>
        <time datetime="2026-12-24T19:30+09:00">12월 24일 19:30</time>
      </dd>
      <dt>곳</dt>
      <dd>서울 숲길 12, 지하 1층</dd>
      <dt>자리</dt>
      <dd>나열 7번</dd>
    </dl>
  </article>
  <p>화면을 밝게 하고 문 앞에서 보여 주세요.</p>
</main>
<footer>
  <a href="/ticket/A1224-07/cancel">못 가게 됐어요</a>
</footer>`,
    css: `body {
  box-sizing: border-box;
  min-height: 100vh;
  margin: 0;
  padding: 20px;
  background: linear-gradient(160deg, #8a0f7d, #c2410c);
  color: #fff;
  text-align: center;
  word-break: keep-all;
}
article {
  --cut: 268px;
  max-width: 330px;
  margin: auto;
  padding: 18px 24px 20px;
  border-radius: 20px;
  background: linear-gradient(90deg, #0000 50%, #b9a3b6 0)
    0 var(--cut) / 14px 3px repeat-x #fff;
  color: #2a0b26;
  mask:
    radial-gradient(circle at 0 var(--cut), #0000 14px, #000 15px)
      0 0 / 51% 100% no-repeat,
    radial-gradient(circle at 100% var(--cut), #0000 14px, #000 15px)
      100% 0 / 51% 100% no-repeat;
}
h1 {
  margin: 0;
  font-size: 26px;
  line-height: 36px;
}
img {
  display: block;
  width: 170px;
  height: 170px;
  margin: auto;
}
article p {
  margin: 0;
  font: 700 18px/26px ui-monospace, monospace;
}
dl {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 6px 16px;
  margin: 36px 0 0;
  font-size: 19px;
  text-align: left;
}
dt { color: #7a5a76; }
dd {
  margin: 0;
  font-weight: 800;
}
a {
  display: inline-block;
  color: #fff;
  line-height: 44px;
}
:focus-visible { outline: 3px solid #fff; }`,
    see: ['make-print-ticket', 'make-boarding-pass', 'make-coupon', 'attr-alt', 'article', 'attr-datetime', 'css:mask', 'css:make-coupon'],
    kw: '모바일 티켓 입장권 공연 표 콘서트 예매 큐알 QR 코드 좌석 전자 티켓 mobile ticket qr code',
  },
  {
    id: 'make-certificate', name: '상장', ko: '이름만 바꾸어 찍는 상장', cat: 'mpage', lv: 2, kind: 'make', w: 520, since: 2024,
    easy: '받는 사람의 이름과 까닭만 바꾸어 종이에 찍는 상장이에요. 눕힌 A4 한 장에 꼭 맞고, 금빛 두 줄 테두리와 붉은 도장이 있어요.',
    pro: '@page 의 size 에 긴 쪽부터 297mm 210mm 로 적어서 눕힌 A4 가 돼요. landscape 라는 말도 있지만 사파리는 아직 몰라요. 테두리는 double 이라 두께를 셋으로 나누어 선, 빈틈, 선으로 그려요. 배경색은 인쇄할 때 빠지지만 테두리와 글자색은 남아요. 그래서 도장도 배경이 아니라 테두리와 글자로 그렸어요. 화면과 종이의 크기가 달라 칸 사이는 space-evenly 로 고르게 벌려요.',
    tips: ['여러 사람 것을 한꺼번에 찍을 때는 main 안에 article 을 사람마다 하나씩 두고, main 의 꾸밈을 article 로 옮겨 break-after: page 를 적어요.', '인쇄 창에서 ‘PDF 로 저장’ 을 고르면 글꼴까지 담긴 파일이 돼요. 메일로 보낼 때는 이쪽이 나아요.'],
    code: `<main>
  <p>제 7 호</p>
  <h1>상장</h1>
  <p>걷기 모임 <strong>가람</strong></p>
  <p>
    위 사람은 비가 오는 날에도 빠지지 않고 한 해 동안
    쉰두 번을 함께 걸었기에 이 상장을 줌
  </p>
  <p><time datetime="2026-12-24">2026년 12월 24일</time></p>
  <footer>
    예시 걷기 모임 대표 여름 <b>걷기<br>모임</b>
  </footer>
</main>`,
    css: `@page {
  size: 297mm 210mm;
  margin: 8mm;
}
body {
  margin: 0;
  padding: 12px;
  background: #fffaf0;
  color: #2a1f10;
  font: 16px/1.6 serif;
  text-align: center;
  word-break: keep-all;
}
main {
  display: grid;
  align-content: space-evenly;
  box-sizing: border-box;
  min-height: 310px;
  padding: 14px 24px;
  border: 12px double #b3831f;
}
h1, p { margin: 0; }
p { text-wrap: balance; }
h1 {
  padding-left: 0.6em;
  font-size: 54px;
  line-height: 1.1;
  letter-spacing: 0.6em;
}
p:first-child { text-align: left; }
strong {
  font-size: 26px;
  letter-spacing: 0.3em;
}
footer {
  font-size: 19px;
  font-weight: 700;
}
b {
  display: inline-block;
  padding: 3px 5px;
  border: 3px solid #c3201b;
  color: #c3201b;
  font-size: 15px;
  line-height: 1.15;
  vertical-align: middle;
  rotate: -4deg;
}
@media print {
  body {
    padding: 0;
    font-size: 24px;
  }
  main { min-height: 98vh; }
  h1 { font-size: 100px; }
  strong { font-size: 44px; }
  footer { font-size: 30px; }
  b { font-size: 24px; }
}`,
    see: ['strong', 'time', 'make-poster', 'make-print-ticket', 'css:at-page-size', 'css:border-double', 'css:mq-print', 'js:window-print'],
    kw: '상장 표창장 수료증 인증서 감사장 임명장 인쇄 A4 가로 도장 테두리 certificate award diploma print',
  },
  {
    id: 'make-poster', name: '벽에 붙이는 포스터', ko: 'A4 한 장을 꽉 채우기', cat: 'mpage', lv: 3, kind: 'make', w: 560, since: 2024,
    easy: '종이에 찍어 벽에 붙이는 포스터예요. 화면에서는 작은 종이처럼 보이고, 인쇄하면 같은 짜임 그대로 A4 한 장을 꽉 채워요.',
    pro: '글자 크기를 cqw 로 적었어요. main 의 폭을 100 으로 본 길이라, 폭이 240px 인 화면에서도 210mm 인 종이에서도 짜임이 똑같아요. @page 의 margin 을 0 으로 하면 종이 끝까지 그림이 가요. 브라우저는 잉크를 아끼려고 배경을 빼고 찍어요. 이 포스터는 배경이 곧 그림이라 print-color-adjust: exact 를 꼭 적어야 해요. 크롬은 135 까지 -webkit- 을 붙인 이름만 알아들어요.',
    tips: ['집에 있는 프린터는 종이 끝 몇 밀리미터를 못 찍는 것이 많아요. 글은 가장자리에서 넉넉히 띄워요.', '벽에 붙인 것은 두세 걸음 떨어져서 봐요. 가장 작은 글자도 종이에서 5mm 는 넘게 해요.'],
    code: `<main>
  <p>비가 와도 걷는 섬</p>
  <h1>제주</h1>
  <footer>
    <time datetime="2027-01-09">1월 9일 토요일 아침 9시</time>
    <p>제주 바닷가로 12 앞에서 만나요</p>
  </footer>
</main>`,
    css: `@page {
  size: 210mm 297mm;
  margin: 0;
}
body {
  margin: 0;
  padding: 10px;
  background: #cbc4b8;
}
main {
  container-type: inline-size;
  position: relative;
  overflow: hidden;
  width: 240px;
  aspect-ratio: 210 / 297;
  margin: auto;
  box-shadow: 4px 6px 14px #0005;
  background:
    linear-gradient(#0000 82%, #0d3447 82%),
    radial-gradient(64% 24% at 14% 84%, #0f5f57 99%, #0000),
    radial-gradient(70% 18% at 88% 84%, #17877a 99%, #0000),
    radial-gradient(37% 26.2% at 58% 56%, #e63f22 99%, #0000)
    #ffd98f;
  color: #0d3447;
  text-align: center;
  word-break: keep-all;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
p { margin: 0; }
main > p {
  padding-top: 7cqw;
  font: 800 7.4cqw/1.2 system-ui;
}
h1 {
  margin: 0;
  font: 900 46cqw/1.1 system-ui;
  letter-spacing: -0.06em;
}
footer {
  position: absolute;
  inset: auto 0 6cqw;
  color: #fff;
  font: 5.6cqw/1.4 system-ui;
}
time { font: 800 7cqw/1.3 system-ui; }
@media print {
  body { padding: 0; }
  main {
    width: 100vw;
    height: 100vh;
    aspect-ratio: auto;
    box-shadow: none;
  }
}`,
    see: ['make-event-page', 'make-certificate', 'h1', 'css:at-page', 'css:print-color-adjust', 'css:unit-cq', 'css:fn-radial-gradient', 'js:window-print'],
    kw: '포스터 전단지 벽보 인쇄 A4 여백 없이 행사 알림 그림 배경 출력 poster print flyer full bleed',
  },
  {
    id: 'make-quiz-page', name: '퀴즈 한 장', ko: 'JS 없이 맞혀 보는 문제', cat: 'mpage', lv: 3, kind: 'make', w: 460, since: 2023,
    easy: '답을 누르면 맞았는지 바로 알려 주는 퀴즈예요. 라디오 단추와 CSS 의 :has() 만으로 되어서 JS 가 한 줄도 없어요.',
    pro: '맞는 답의 input 에만 id 를 적었어요. fieldset:has(#ok:checked) 는 그 칸이 골라진 문제 상자라는 뜻이에요. 그때만 풀이가 display: block 이 돼요. 아직 안 고른 때와 틀린 때를 가르려고 :has(:checked) 에 :not() 을 한 번 더 이었어요. 풀이를 role="status" 안에 둬서, 나타나는 글을 화면 낭독기가 읽어 줘요. 다시 풀기는 type="reset" 단추가 골랐던 것을 지워 줘요.',
    tips: ['답이 코드에 그대로 있어서 누구나 볼 수 있어요. 점수를 매기는 시험에는 쓰지 않고 답은 서버에서 맞춰 봐요.', '색만으로 답을 가르지 않아요. 네 색이 비슷하게 보이는 사람도 글을 보고 골라요.'],
    code: `<main>
  <h1>날씨 퀴즈</h1>
  <form>
    <fieldset>
      <legend>무지개는 어느 쪽에 떠요?</legend>
      <label>
        <input type="radio" name="q1"> 해가 있는 쪽
      </label>
      <label>
        <input type="radio" name="q1" id="ok"> 해의 반대쪽
      </label>
      <label>
        <input type="radio" name="q1"> 언제나 북쪽
      </label>
      <label>
        <input type="radio" name="q1"> 언제나 바다 쪽
      </label>
      <div role="status">
        <p class="yes">맞았어요. 해를 등지고 서야 무지개가 보여요.</p>
        <p class="no">아니에요. 그때 해가 어디 있었는지 떠올려 봐요.</p>
      </div>
    </fieldset>
    <button type="reset">다시 풀기</button>
  </form>
</main>`,
    css: `body {
  margin: 0;
  padding: 18px 22px;
  background: #161337;
  color: #fff;
  font-size: 18px;
  word-break: keep-all;
}
h1 {
  margin: 0;
  color: #ffd43b;
  font-size: 18px;
}
fieldset {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin: 0;
  padding: 0;
  border: 0;
}
legend {
  padding: 4px 0 14px;
  font-size: min(33px, 7.4vw);
  font-weight: 900;
}
label {
  display: grid;
  align-content: center;
  gap: 6px;
  min-height: 78px;
  padding: 6px 14px;
  border-radius: 14px;
  background: #cf2f3d;
  font-weight: 800;
}
label:nth-of-type(2) { background: #2160d3; }
label:nth-of-type(3) { background: #1b7d3c; }
label:nth-of-type(4) { background: #9a4fd0; }
label:has(:checked) { outline: 5px solid #fff; }
label:has(:focus-visible) { outline: 5px solid #ffd43b; }
input {
  width: 20px;
  height: 20px;
  margin: 0;
}
[role="status"] {
  grid-column: 1 / -1;
  min-height: 56px;
}
p { display: none; }
fieldset:has(#ok:checked) .yes { display: block; }
fieldset:has(:checked):not(:has(#ok:checked)) .no { display: block; }
button {
  padding: 0 24px;
  border: 0;
  border-radius: 10px;
  font: 700 17px/46px system-ui;
}`,
    see: ['input-radio', 'fieldset', 'role-status', 'make-poll', 'make-radio-cards', 'css:has', 'css:checked', 'js:make-quiz'],
    kw: '퀴즈 문제 풀기 객관식 정답 확인 라디오 JS 없이 has 선택자 학습지 quiz question answer css only',
  },
  {
    id: 'make-slide', name: '발표 화면', ko: '한 장씩 넘기는 슬라이드', cat: 'mpage', lv: 2, kind: 'make', w: 560,
    easy: '발표할 때 한 장씩 넘겨 보여 주는 슬라이드예요. 한 장이 화면을 꽉 채우고, 스페이스나 아래 방향키를 누르면 다음 장에 딱 멈춰요.',
    pro: 'section 하나가 한 장이고 높이는 100vh 예요. html 의 scroll-snap-type: y mandatory 가 넘기다 만 자리에서 멈추지 못하게 해요. 첫 장의 제목만 h1 이고 나머지는 h2 라서, 화면 낭독기로 들으면 발표의 차례가 돼요. 쪽 번호는 CSS 카운터가 붙여요. 장의 자리를 바꾸어도 번호를 고칠 일이 없고, 장을 더하면 CSS 의 / 3 만 고쳐요. 글자는 vw 로 적어 큰 화면에서 같이 커져요.',
    tips: ['break-after: page 와 @page 덕분에 인쇄 창에서 PDF 로 저장하면 한 장이 가로로 긴 한 쪽이 돼요. 나눠 주기에 좋아요.', '한 장이 화면보다 길어지면 mandatory 는 아래쪽 글을 보기 어렵게 해요. 한 장에 한 가지만 적어요.'],
    code: `<main>
  <section>
    <h1>비는 왜 올까요?</h1>
    <p>날씨 발표, 2학년 여름</p>
  </section>
  <section>
    <h2>구름은 아주 작은 물방울이에요</h2>
    <p>작고 가벼워서 하늘에 떠 있어요.</p>
  </section>
  <section>
    <h2>뭉치면 무거워져요</h2>
    <p>더 떠 있지 못하고 땅으로 떨어지면 비예요.</p>
  </section>
</main>`,
    css: `@page {
  size: 320mm 180mm;
  margin: 0;
}
html { scroll-snap-type: y mandatory; }
body {
  margin: 0;
  counter-reset: page;
  word-break: keep-all;
}
section {
  position: relative;
  display: grid;
  align-content: center;
  box-sizing: border-box;
  height: 100vh;
  padding: 0 8vw;
  background:
    repeating-linear-gradient(
      104deg, #0000 0 5vw, #0b3f7d 5vw calc(5vw + 3px)
    )
    #1766bd;
  color: #fff;
  counter-increment: page;
  scroll-snap-align: start;
  break-after: page;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
section:nth-child(2) {
  background: #fff;
  color: #123;
}
section:nth-child(3) {
  background: #ffcf33;
  color: #2a1e00;
}
section::after {
  position: absolute;
  right: 5vw;
  bottom: 4vh;
  content: counter(page) " / 3";
  font: 700 3.4vw system-ui;
}
h1, h2 {
  margin: 0;
  font: 900 11.6vw/1.15 system-ui;
  letter-spacing: -0.05em;
}
h2 { font-size: 9vw; }
p {
  margin: 2vw 0 0;
  font-size: 4.4vw;
}`,
    see: ['section', 'idea-heading-structure', 'css:idea-scroll-snap', 'css:scroll-snap-type', 'css:fn-counter', 'css:unit-dvh', 'css:break-before', 'js:make-fullscreen'],
    kw: '발표 자료 슬라이드 피피티 PPT 프레젠테이션 한 장씩 넘기기 스크롤 스냅 slide deck presentation',
  },
  {
    id: 'make-docs-page', name: '설명서 페이지', ko: '차례와 본문과 코드', cat: 'mpage', lv: 3, kind: 'make', w: 560,
    easy: '프로그램 쓰는 법을 적은 설명서의 한 쪽이에요. 왼쪽 차례에서 지금 보는 곳이 표시되고, 본문은 글과 코드가 번갈아 나와요.',
    pro: '차례에서 지금 쪽의 링크에는 aria-current="page" 를 적어요. 색은 그 속성을 골라 칠해서, 보이는 것과 들리는 것이 어긋나지 않아요. 차례는 바탕 폭이 160px 이고 본문은 320px 이라 둘이 들어갈 때만 나란히 놓여요. 좁은 화면에서는 flex-wrap 이 차례를 본문 위로 올려요. 코드 상자의 tabindex="0" 은 키보드로도 옆으로 밀어 볼 수 있게 해요.',
    tips: ['코드는 붙여 넣으면 바로 되는 것만 올려요. 새 판을 낼 때마다 설명서의 코드도 돌려 봐요.', '사람들은 찾기로 들어와 이 쪽부터 읽어요. ‘앞에서 말했듯이’ 대신 그 쪽으로 가는 링크를 적어요.'],
    code: `<header>
  <a href="/docs">날씨 묻기 설명서</a>
</header>
<nav aria-label="차례">
  <ul>
    <li><a href="/docs/start">시작하기</a></li>
    <li><a href="/docs/city" aria-current="page">도시로 묻기</a></li>
    <li><a href="/docs/week">한 주 날씨</a></li>
    <li><a href="/docs/error">안 될 때</a></li>
  </ul>
</nav>
<main>
  <h1>도시로 묻기</h1>
  <p>주소 뒤에 도시를 적으면 지금 날씨를 돌려줘요.</p>
  <pre tabindex="0"><code>fetch('/weather?city=제주')
  .then((res) => res.json())
  .then(console.log)</code></pre>
  <h2>적을 수 있는 것</h2>
  <dl>
    <dt><code>city</code></dt>
    <dd>도시 이름. 꼭 적어요.</dd>
    <dt><code>days</code></dt>
    <dd>1부터 7까지. 안 적으면 1이에요.</dd>
  </dl>
  <h2>돌아오는 것</h2>
  <pre tabindex="0"><code>{ "temp": 9, "rain": false }</code></pre>
</main>
<footer>
  <a href="/docs/week">다음: 한 주 날씨</a>
</footer>`,
    css: `body {
  display: flex;
  flex-wrap: wrap;
  margin: 0;
  background: #fff;
  color: #1a2130;
  font-size: 16px;
  word-break: keep-all;
}
header, footer {
  width: 100%;
  background: #1a2130;
}
footer { text-align: right; }
a {
  display: block;
  padding: 0 16px;
  color: inherit;
  font-weight: 600;
  line-height: 44px;
  text-decoration: none;
}
:is(header, footer) a { color: #fff; }
nav {
  flex: 1 1 160px;
  background: #eceff5;
}
ul {
  margin: 8px 0;
  padding: 0;
  list-style: none;
}
[aria-current] {
  border-left: 6px solid #0a7f6f;
  background: #fff;
  color: #07695c;
}
main {
  flex: 999 1 320px;
  min-width: 0;
  box-sizing: border-box;
  padding: 14px 22px 24px;
}
h1 { margin: 0; }
p { margin: 6px 0 10px; }
pre {
  overflow: auto;
  margin: 0;
  padding: 14px;
  border-radius: 8px;
  background: #10261f;
  color: #a9f0cf;
  font: 15px/1.6 ui-monospace, monospace;
}
h2 { margin: 20px 0 6px; }
dt { font-weight: 800; }
dd { margin: 0 0 8px; }
:focus-visible { outline: 3px solid #d9480f; }`,
    see: ['nav', 'aria-current', 'pre', 'code', 'make-side-menu', 'make-code-block', 'make-toc', 'css:flex-wrap'],
    kw: '문서 페이지 설명서 매뉴얼 개발 문서 API 문서 가이드 차례 사이드바 documentation docs page sidebar',
  },
  {
    id: 'make-guestbook', name: '방명록', ko: '한마디씩 붙이는 벽', cat: 'mpage', lv: 2, kind: 'make', w: 460,
    easy: '다녀간 사람이 짧은 글을 남기는 방명록이에요. 게시판에 붙인 쪽지처럼 색과 기울기가 조금씩 다르고, 맨 아래에서 새로 붙여요.',
    pro: '쪽지마다 글과 쓴 사람이 짝이라 li 하나에 p 와 footer 를 넣었어요. 이 footer 는 쪽 전체가 아니라 바로 위 글의 꼬리말이에요. 그래서 쪽지를 article 로 감쌌어요. 기울기는 nth-child 로 정하고, 앞의 핀은 ::before 예요. 서버는 받은 글의 꺾쇠를 그냥 글자로 바꿔 넣어야 해요. 그러지 않으면 남이 적은 script 가 모두의 화면에서 돌아요.',
    tips: ['누구나 쓰는 칸에는 광고가 먼저 와요. 받은 글은 모아 두고 사람이 본 뒤에 붙여요.', 'maxlength 는 브라우저에서만 막아요. 길이는 서버에서도 다시 재요.'],
    code: `<header>
  <h1>다녀간 이야기</h1>
</header>
<main>
  <ul>
    <li><article>
      <p>파도 소리에 푹 잤어요.</p>
      <footer>봄, 12월 20일</footer>
    </article></li>
    <li><article>
      <p>창가 자리가 제일 따뜻해요.</p>
      <footer>가람, 12월 21일</footer>
    </article></li>
    <li><article>
      <p>귤을 한 바구니 받았어요!</p>
      <footer>나래, 12월 22일</footer>
    </article></li>
    <li><article>
      <p>눈이 와서 하루 더 있었어요.</p>
      <footer>하늘, 12월 23일</footer>
    </article></li>
  </ul>
  <form action="/guestbook" method="post">
    <h2>나도 한마디</h2>
    <label for="who">이름</label>
    <input id="who" name="who" maxlength="10" required>
    <label for="say">한마디</label>
    <textarea id="say" name="say" maxlength="60" required></textarea>
    <button>붙이기</button>
  </form>
</main>`,
    css: `body {
  margin: 0;
  padding: 14px 18px 20px;
  background:
    radial-gradient(#8a5a2c 1px, #0000 2px) 0 0 / 11px 13px
    #c08a52;
  font-size: 17px;
  word-break: keep-all;
}
h1, h2, p { margin: 0; }
h1 {
  width: fit-content;
  padding: 0 14px;
  background: #fff;
  font-size: 26px;
}
ul {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px 18px;
  margin: 22px 0 28px;
  padding: 0;
  list-style: none;
}
li {
  padding: 22px 14px 10px;
  background: #ffe66d;
  box-shadow: 2px 5px 8px #0005;
  rotate: -3deg;
}
li:nth-child(even) { rotate: 2deg; }
li:nth-child(2) { background: #ffb3c7; }
li:nth-child(3) { background: #a8e6cf; }
li:nth-child(4) { background: #a9d6ff; }
li::before {
  position: absolute;
  top: -8px;
  left: calc(50% - 9px);
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: radial-gradient(at 30% 30%, #ff8787, #c92a2a);
  content: "";
}
li footer { font-size: 14px; }
form {
  padding: 14px 18px 18px;
  background: #fff;
}
input, textarea, button {
  display: block;
  box-sizing: border-box;
  width: 100%;
  min-height: 44px;
  font: 17px/1.5 system-ui;
}
button {
  background: #7a2e12;
  color: #fff;
}`,
    see: ['make-comments', 'make-comment-form', 'article', 'textarea', 'attr-maxlength', 'js:make-escape-html', 'css:nth-child', 'css:rotate'],
    kw: '방명록 게스트북 한마디 쪽지 포스트잇 메모지 벽 코르크판 남기기 방문 글 guestbook sticky notes',
  },
] satisfies HtmlEntry[]

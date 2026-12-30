// 만들기 · 한 쪽: 처음부터 끝까지 다 짠 페이지. 그림은 w(화면 너비)만큼의 작은 화면으로 보여 줘요
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'make-portfolio', name: '내 소개 페이지', ko: '한 쪽에 다 담은 소개', cat: 'mpage', lv: 2, kind: 'make', w: 420,
    easy: '하는 일과 그린 것, 연락할 곳을 한 쪽에 모두 담은 소개 페이지예요. 맨 위에 무엇을 하는 사람인지부터 크게 적어요.',
    pro: '쪽이 하나뿐이라 위의 차례는 #work 처럼 같은 쪽 안의 id 로 가요. h1 에는 이름 대신 하는 일을 적었어요. 처음 온 사람은 이름보다 그것을 먼저 알고 싶어 해요. 이름은 title 에 꼭 넣어요. 탭에 그 글이 나오고, 검색 결과도 대개 그 글을 써요. 그림은 figure 로 묶어서 제목을 figcaption 에 적고, alt 에는 무엇이 그려져 있는지만 적었어요.',
    tips: ['잘한 것 서너 개만 골라요. 많이 늘어놓으면 가장 약한 것으로 기억돼요.', '연락할 곳은 맨 아래에만 두지 말고 위의 차례에도 넣어요. 일을 맡기려는 사람은 아래까지 안 볼 때가 많아요.'],
    code: `<header>
  <p>하늘, 여행 그림 그리는 사람</p>
  <h1>비 오는 도시를 그려요</h1>
  <img src="night.svg" width="100" height="140" alt="별이 뜬 밤하늘 그림">
  <nav aria-label="차례">
    <a href="#work">그린 것</a>
    <a href="#me">나</a>
    <a href="#mail">연락</a>
  </nav>
</header>
<main>
  <section id="work">
    <h2>그린 것</h2>
    <figure>
      <img src="mountain.svg" width="160" height="100"
        alt="푸른 산 위로 해가 뜬 그림">
      <figcaption>제주의 아침, 2026</figcaption>
    </figure>
    <figure>
      <img src="weather.svg" width="120" height="90"
        alt="해 앞을 지나가는 구름 그림">
      <figcaption>부산의 낮, 2025</figcaption>
    </figure>
  </section>
  <section id="me">
    <h2>나</h2>
    <p>다섯 해 동안 도시 스무 곳을 걸으며 그렸어요.</p>
  </section>
  <section id="mail">
    <h2>연락</h2>
    <a href="mailto:haneul@example.com">haneul@example.com</a>
  </section>
</main>`,
    css: `body {
  max-width: 640px;
  margin: 0 auto;
  padding: 20px 24px;
  background: #f6eeda;
  color: #15130f;
  word-break: keep-all;
}
header {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0 16px;
}
header p {
  grid-column: 1 / -1;
  margin: 0 0 6px;
  font-weight: 700;
}
h1 {
  margin: 0;
  font-size: 60px;
  line-height: 1.1;
  letter-spacing: -3px;
}
header img {
  width: auto;
  height: 196px;
}
nav {
  grid-column: 1 / -1;
  display: flex;
  gap: 24px;
  margin-top: 16px;
  border-block: 4px solid;
}
a {
  color: inherit;
  font-weight: 700;
  line-height: 44px;
}
a:focus-visible { outline: 3px solid #b3400a; }
#work {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
h2 {
  grid-column: 1 / -1;
  margin: 28px 0 0;
  font-size: 28px;
}
figure { margin: 0; }
figure img {
  display: block;
  width: 100%;
  height: 130px;
  background: #fff;
  object-fit: cover;
}`,
    see: ['idea-fragment-links', 'figure', 'vs-alt-figcaption', 'title', 'main', 'make-resume', 'css:object-fit', 'css:make-hero'],
    kw: '포트폴리오 만들기 자기소개 작품집 한 페이지 사이트 원페이지 개인 홈페이지 portfolio 자기소개페이지',
  },
  {
    id: 'make-resume', name: '이력서', ko: '찍으면 종이 한 장', cat: 'mpage', lv: 2, kind: 'make', w: 480,
    easy: '해 온 일을 한 장에 정리한 이력서예요. 화면에서는 책상에 놓인 종이처럼 보이고, 프린터로 찍으면 종이만 남아요.',
    pro: '바탕을 칠하지 않고 진한 글과 굵은 줄로만 짰어요. 브라우저는 찍을 때 배경색을 빼는 것이 기본이라, 짙은 바탕에 흰 글을 얹으면 종이에서 안 보일 수 있어요. 회색 책상과 그림자는 @media print 에서 지워요. 한 일은 최근 것부터 늘어놓았으니 ol 로 적어요. ‘2023년 3월’ 처럼 달까지만 아는 때는 datetime="2023-03" 으로 적어도 맞아요.',
    tips: ['종이에서는 링크를 못 눌러요. ‘메일 보내기’ 대신 주소를 그대로 적어 둬요.', '찍기에서 ‘PDF 로 저장’ 을 골라 보내요. 화면 사진과 달리 글자를 찾고 복사할 수 있어요.', '링크로 보낸 이력서는 누구에게까지 가는지 알 수 없어요. 나이와 집 주소는 달라고 할 때만 적어요.'],
    code: `<main class="paper">
  <header>
    <h1>여름</h1>
    <p>걷는 여행 길잡이</p>
  </header>
  <section>
    <h2>연락</h2>
    <a href="mailto:yeoreum@example.com">yeoreum@example.com</a>
    <h2>하는 말</h2>
    <ul>
      <li>한국어</li>
      <li>영어</li>
    </ul>
  </section>
  <section>
    <h2>한 일</h2>
    <ol>
      <li>
        <h3>제주 걷기 모임</h3>
        <p><time datetime="2023-03">2023년 3월</time>부터 지금까지</p>
        <p>한 달에 두 번, 스무 명과 오름을 걸어요.</p>
      </li>
      <li>
        <h3>강릉 바다 안내소</h3>
        <p>
          <time datetime="2021-05">2021년 5월</time>부터
          <time datetime="2023-02">2023년 2월</time>까지
        </p>
        <p>하루 백 명에게 길과 날씨를 알려 줬어요.</p>
      </li>
    </ol>
  </section>
</main>`,
    css: `body {
  margin: 0;
  padding: 24px;
  background: #9aa3b2;
  word-break: keep-all;
}
.paper {
  display: flex;
  flex-wrap: wrap;
  gap: 0 24px;
  max-width: 600px;
  margin: auto;
  padding: 24px 28px 32px;
  background: #fff;
  box-shadow: 0 10px 24px #0005;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  width: 100%;
  border-bottom: 6px solid #1b1d22;
}
section { flex: 1 1 140px; }
section + section { flex: 3 1 200px; }
h1 {
  margin: 0;
  font-size: 48px;
  line-height: 1.3;
}
header p { font-size: 18px; }
h2 {
  margin: 18px 0 4px;
  color: #b3400a;
  font-size: 15px;
}
h3 {
  margin: 0;
  font-size: 18px;
}
p { margin: 0; }
h3 + p { color: #5b6070; }
ol,
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
ol li + li { margin-top: 14px; }
a {
  color: inherit;
  font-size: 13px;
}
@media print {
  body {
    padding: 0;
    background: none;
  }
  .paper { box-shadow: none; }
}`,
    see: ['make-portfolio', 'make-print-ticket', 'time', 'attr-datetime', 'ol', 'css:mq-print', 'css:print-color-adjust', 'css:flex-wrap'],
    kw: '이력서 양식 CV 자기소개서 경력 정리 인쇄용 한 장 PDF 저장 resume',
  },
  {
    id: 'make-invitation', name: '초대장', ko: '때와 곳을 알리는 한 장', cat: 'mpage', lv: 2, kind: 'make', w: 420,
    easy: '여행 사진을 같이 보는 모임의 초대장이에요. 언제, 어디서, 무엇을 하는지 적고 올지 답하는 단추를 달았어요.',
    pro: '한 장짜리 글이라 main 안에 모두 담고, 때와 곳은 이름과 값이 짝인 dl 로 적어요. 날짜는 time 의 datetime 에 기계가 읽는 꼴도 같이 적어 둬요. 답하기는 쪽을 옮기는 것이 아니라 편지를 보내는 일이라 mailto: 링크를 단추처럼 꾸몄어요.',
    tips: ['날짜에는 요일도 같이 적어요. 잘못 적었을 때 받는 사람이 바로 알아차려요.', 'mailto: 는 메일 앱이 없는 기기에서는 아무 일도 안 해요. 답할 다른 길도 함께 적어 둬요.'],
    code: `<main class="card">
  <p class="to">나래님께</p>
  <h1>여행 사진 보는 저녁</h1>
  <p>지난가을 제주에서 찍은 사진을 같이 봐요.</p>
  <dl>
    <dt>언제</dt>
    <dd>
      <time datetime="2026-12-24T18:00">12월 24일 목요일 저녁 6시</time>
    </dd>
    <dt>어디서</dt>
    <dd>서울 숲길 12, 2층</dd>
    <dt>준비물</dt>
    <dd>좋아하는 사진 한 장</dd>
  </dl>
  <a class="reply" href="mailto:bom@example.com">갈게요</a>
</main>`,
    css: `body {
  margin: 0;
  background: #dbe1ff;
}
.card {
  box-sizing: border-box;
  max-width: 380px;
  margin: 24px auto;
  padding: 36px 28px;
  border-radius: 20px;
  background: #fff;
  text-align: center;
}
.to {
  margin: 0;
  color: #b3400a;
  font-weight: 700;
}
h1 {
  margin: 8px 0 16px;
  font-size: 28px;
}
dl {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 8px 16px;
  margin: 24px 0;
  padding: 20px 0;
  border-block: 1px solid #d5d9e0;
  text-align: left;
}
dt { font-weight: 700; }
dd { margin: 0; }
.reply {
  display: block;
  padding: 14px;
  border-radius: 999px;
  background: #3451c6;
  color: #fff;
  font-weight: 700;
  text-decoration: none;
}`,
    see: ['make-event-page', 'main', 'dl', 'time', 'a', 'css:border-radius'],
    kw: '초대장 청첩장 모바일 초대장 생일 파티 카드 모임 안내 invitation',
  },
  {
    id: 'make-travel-blog', name: '여행 글', ko: '사진으로 여는 글 한 편', cat: 'mpage', lv: 2, kind: 'make', w: 420,
    easy: '사진 한 장으로 문을 여는 여행 글이에요. 제목, 쓴 사람과 날짜, 본문, 옮겨 온 말이 차례로 읽혀요.',
    pro: '제목은 그림 속 글자가 아니라 그림 위에 겹친 h1 이에요. 그래서 찾기에도 걸리고 화면이 좁으면 줄도 저절로 바뀌어요. header 를 격자로 만들고 그림과 글을 같은 칸에 넣으면 겹쳐요. 글 뒤에는 어두운 그라디언트를 깔아서 어떤 사진이 와도 읽혀요. 남에게 들은 말은 blockquote 로 옮기고, 누가 한 말인지는 그 밖의 figcaption 에 적어요. 자기 글에서 한 문장을 뽑아 키운 것이면 aside 에 넣어요.',
    tips: ['맨 위 사진에는 loading="lazy" 를 적지 않아요. 가장 먼저 보일 그림이 오히려 늦게 떠요.', '본문은 한 줄에 서른 자 남짓이면 눈이 다음 줄을 잘 찾아요. 폭을 em 으로 적으면 글자가 큰 인용만 넓어지니 rem 으로 맞춰요.'],
    code: `<article>
  <header>
    <img src="mountain.svg" width="160" height="100"
      alt="푸른 산 위로 해가 뜬 아침">
    <div>
      <h1>비가 그친 뒤의 오름</h1>
      <p>나래, <time datetime="2026-11-20">2026년 11월 20일</time></p>
    </div>
  </header>
  <p>새벽까지 오던 비가 그쳤어요. 젖은 풀 냄새를 따라 천천히
  올랐더니, 구름이 발아래로 지나갔어요.</p>
  <figure>
    <blockquote>
      <p>바람이 없는 날은 제주가 아니지.</p>
    </blockquote>
    <figcaption>내려오는 길에 만난 가람</figcaption>
  </figure>
  <h2>가져가면 좋은 것</h2>
  <p>얇은 비옷과 마른 양말이에요. 우산은 바람에 뒤집혀요.</p>
</article>`,
    css: `body {
  margin: 0;
  background: #fffdf8;
  font: 18px/1.8 serif;
  word-break: keep-all;
}
header { display: grid; }
header > * { grid-area: 1 / 1; }
header img {
  width: 100%;
  height: 264px;
  object-fit: cover;
}
header div {
  align-self: end;
  padding: 80px 24px 16px;
  background: linear-gradient(#0000, #04140acc 55%);
  color: #fff;
}
h1 {
  margin: 0;
  font-size: 40px;
  line-height: 1.2;
}
header p { margin: 4px 0 0; }
article > :not(header) {
  max-width: 38rem;
  margin: 20px auto;
  padding: 0 24px;
}
article > header + p::first-letter {
  float: left;
  margin-right: 8px;
  color: #b3400a;
  font-size: 64px;
  line-height: 1;
}
article > figure {
  padding: 8px 24px;
  border-left: 6px solid #f08c00;
  font-size: 22px;
}
blockquote,
blockquote p { margin: 0; }
figcaption { font-size: 15px; }
h2 { font-size: 24px; }`,
    see: ['article', 'blockquote', 'time', 'attr-loading', 'make-comments', 'css:grid-area', 'css:object-fit', 'css:make-drop-cap'],
    kw: '여행기 블로그 글 기사 잡지 본문 사진 위 제목 큰 첫 글자 blog post',
  },
  {
    id: 'make-weather-page', name: '날씨 페이지', ko: '지금, 시간마다, 이번 주', cat: 'mpage', lv: 3, kind: 'make', w: 360,
    easy: '지금 온도를 가장 크게 적고, 시간마다와 이번 주 날씨를 그 아래에 놓은 페이지예요. 급한 것부터 위에 있어서 열자마자 답이 보여요.',
    pro: '세 정보는 모양이 달라서 태그도 달라요. 지금은 글, 시간마다는 차례가 있는 ol, 이번 주는 요일과 온도가 만나는 table 이에요. 시간마다와 이번 주에는 h2 가 있어서 화면 낭독기로 제목만 건너뛰며 들을 수 있어요. 하늘과 해는 body 의 배경 두 겹이에요. 앞의 radial-gradient 가 해를, 뒤의 linear-gradient 가 하늘을 그려요. 배경이라 화면 낭독기에는 없는 것과 같아요.',
    tips: ['title 에 도시 이름을 넣어요. 탭을 셋 열어 두면 ‘날씨’ 만 셋이 돼요.', 'meta 의 theme-color 에 하늘 맨 위의 색을 적으면 안드로이드 크롬은 주소창까지 그 색으로 칠해요.'],
    code: `<main>
  <h1>서울</h1>
  <p class="now">3<small>도</small></p>
  <p>맑음, 저녁에 눈이 와요</p>
  <section>
    <h2>시간마다</h2>
    <ol>
      <li><time>15:00</time> 맑음 <b>3도</b></li>
      <li><time>16:00</time> 맑음 <b>2도</b></li>
      <li><time>17:00</time> 흐림 <b>1도</b></li>
      <li><time>18:00</time> 흐림 <b>1도</b></li>
      <li><time>19:00</time> 눈 <b>0도</b></li>
    </ol>
  </section>
  <section>
    <h2>이번 주</h2>
    <table>
      <tr>
        <th scope="col">요일</th>
        <th scope="col">하늘</th>
        <th scope="col">낮은 온도</th>
        <th scope="col">높은 온도</th>
      </tr>
      <tr><th scope="row">목</th><td>눈</td><td>영하 3도</td><td>1도</td></tr>
      <tr><th scope="row">금</th><td>흐림</td><td>영하 2도</td><td>4도</td></tr>
      <tr><th scope="row">토</th><td>맑음</td><td>0도</td><td>6도</td></tr>
    </table>
  </section>
</main>`,
    css: `body {
  margin: 0;
  background:
    radial-gradient(circle at 80% 70px, #ffd65a 46px, #0000 47px),
    linear-gradient(#08275f, #1d5fbd);
  color: #fff;
}
main {
  max-width: 420px;
  margin: auto;
  padding: 10px 20px 24px;
}
h1 {
  margin: 0;
  font-size: 22px;
}
main > p { margin: 0; }
.now {
  font-size: 84px;
  font-weight: 200;
  line-height: 1;
}
small { font-size: 32px; }
section {
  margin-top: 8px;
  padding: 6px 14px 10px;
  border-radius: 18px;
  background: #0003;
}
h2 {
  margin: 0;
  font-size: 14px;
}
ol {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  margin: 0;
  padding: 0;
  list-style: none;
  text-align: center;
}
li time {
  display: block;
  font-size: 12px;
}
li b {
  display: block;
  font-size: 17px;
}
table {
  width: 100%;
  border-collapse: collapse;
  text-align: right;
}
th:first-child { text-align: left; }
tr + tr { border-top: 1px solid #fff5; }
td,
th { padding: 8px 0; }`,
    see: ['make-weather-card', 'table', 'ol', 'title', 'idea-theme-color', 'css:background', 'css:fn-radial-gradient', 'js:make-weather'],
    kw: '날씨 앱 화면 시간별 날씨 주간 날씨 기온 예보 하늘 배경 weather app',
  },
  {
    id: 'make-event-page', name: '행사 안내', ko: '때와 곳을 알리는 포스터', cat: 'mpage', lv: 2, kind: 'make', w: 420,
    easy: '언제 어디서 무엇을 하는지 포스터처럼 크게 알리는 행사 페이지예요. 날짜가 가장 커서 첫 화면만 보고도 갈 수 있는지 정해요.',
    pro: '가장 큰 글자는 날짜이지만 h1 은 행사 이름이에요. 크기는 CSS 가 정하고 제목은 뜻으로 정해요. datetime 끝의 +09:00 은 우리나라 시각이라는 표시예요. 이것이 있으면 어느 나라에서 읽는 프로그램이든 같은 때로 알아요. 그날의 차례는 ol 에 시각과 같이 적고, 누구나 궁금해하지는 않는 것은 details 로 접어 뒀어요.',
    tips: ['address 는 글쓴이의 연락처를 적는 태그예요. 행사가 열리는 곳은 그냥 글로 적어요.', '행사가 끝나도 쪽을 지우지 않아요. 맨 위에 ‘끝났어요’ 라고 적어 두면 옛 링크로 온 사람이 헤매지 않아요.', '때와 곳을 검색 엔진에도 알리려면 Event 구조화 데이터를 같이 적어요. 구글의 행사 칸은 우리나라 검색에는 아직 안 떠요.'],
    code: `<main>
  <h1>눈 오는 밤의 지도 이야기</h1>
  <p class="day">
    <time datetime="2026-12-24T18:30+09:00">12.24</time>
  </p>
  <dl>
    <dt>때</dt>
    <dd>목요일 저녁 6시 30분</dd>
    <dt>곳</dt>
    <dd>서울 숲길 12, 2층</dd>
    <dt>값</dt>
    <dd>5,000원</dd>
  </dl>
  <a href="#join">자리 맡기</a>
  <h2>그날의 차례</h2>
  <ol>
    <li><time>18:30</time> 문 열기</li>
    <li><time>19:00</time> 가람의 겨울 산 이야기</li>
    <li><time>20:00</time> 지도 보며 묻고 답하기</li>
  </ol>
  <details>
    <summary>눈이 많이 오면 어떻게 해요?</summary>
    <p>아침 10시까지 여기에 알리고 돈은 모두 돌려줘요.</p>
  </details>
</main>`,
    css: `body {
  margin: 0;
  background:
    radial-gradient(circle at 100% 0, #ffd43b 190px, #0000 191px),
    #ff7a1a;
  color: #1c0d02;
  word-break: keep-all;
}
main {
  max-width: 560px;
  margin: auto;
  padding: 24px;
}
h1 {
  margin: 0;
  font-size: 30px;
  line-height: 1.2;
}
.day {
  margin: 0 0 8px -6px;
  font-size: min(138px, 36vw);
  font-weight: 900;
  line-height: 1;
  letter-spacing: -8px;
}
dl {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0 14px;
  margin: 0 0 16px;
  font-size: 18px;
}
dt { font-weight: 800; }
dd { margin: 0; }
a {
  display: block;
  border-radius: 12px;
  background: #1c0d02;
  color: #fff;
  font: 700 20px/56px system-ui;
  text-align: center;
  text-decoration: none;
}
:focus-visible {
  outline: 4px solid #1c0d02;
  outline-offset: 3px;
}
h2 { margin: 28px 0 8px; }
ol {
  margin: 0 0 20px;
  padding: 0;
  list-style: none;
}
ol li {
  padding: 10px 0;
  border-top: 2px solid;
}
li time { font-weight: 800; }
summary { line-height: 44px; }`,
    see: ['make-invitation', 'make-itinerary', 'time', 'attr-datetime', 'dl', 'details', 'idea-structured-data', 'address'],
    kw: '행사 페이지 이벤트 안내 포스터 공연 모임 강연 세미나 일정 event',
  },
  {
    id: 'make-landing', name: '앱 소개 첫 화면', ko: '한 문장, 단추, 세 자랑', cat: 'mpage', lv: 3, kind: 'make', w: 480,
    easy: '앱을 처음 소개하는 화면이에요. 무엇을 해 주는지 한 문장, 누를 단추 하나, 자랑 세 가지만 담아서 몇 초 안에 알게 해요.',
    pro: '가장 누르게 하고 싶은 것 하나만 채워 칠하고, 다른 하나는 글 링크로 낮췄어요. 둘이 똑같이 크면 고르느라 멈춰요. 모습은 단추여도 다른 곳으로 보내는 것이라 a 로 적어요. h1 에는 앱 이름이 아니라 해 주는 일을 적고, 이름은 위의 header 에 둬요. 세 자랑의 제목은 h2 라서, 제목만 훑어 들어도 무엇이 좋은지 알아요.',
    tips: ['단추에는 ‘자세히’ 보다 ‘앱 받기’ 처럼 누른 뒤에 생기는 일을 적어요.', '자랑은 기능 이름보다 덜어 주는 일을 적어요. ‘실시간 레이더’ 보다 ‘젖지 않고 집에 가요’ 가 남아요.'],
    code: `<header>
  <strong>우산 챙겨</strong>
  <a href="#help">도움말</a>
</header>
<main>
  <section class="hero">
    <div>
      <h1>비 오기 10분 전에 알려 줘요</h1>
      <p>하늘은 우리가 보고 있을게요.</p>
      <a class="get" href="#get">앱 받기</a>
      <a href="#how">어떻게 알아요?</a>
    </div>
    <figure>
      <img src="weather.svg" width="120" height="90"
        alt="해 앞으로 구름이 지나가는 앱 화면">
      <figcaption>곧 비가 와요</figcaption>
    </figure>
  </section>
  <ul>
    <li>
      <h2>조용해요</h2>
      <p>비 올 때만 울려요.</p>
    </li>
    <li>
      <h2>가벼워요</h2>
      <p>사진 한 장 크기예요.</p>
    </li>
    <li>
      <h2>광고가 없어요</h2>
      <p>앞으로도 없어요.</p>
    </li>
  </ul>
</main>`,
    css: `body {
  margin: 0;
  background: linear-gradient(135deg, #6d28d9, #1557d0) fixed;
  color: #fff;
  word-break: keep-all;
}
header {
  display: flex;
  justify-content: space-between;
  padding: 8px 24px;
  line-height: 40px;
}
a { color: #fff; }
a:focus-visible { outline: 3px solid #ffd65a; }
.hero {
  display: flex;
  justify-content: center;
  gap: 24px;
  padding: 4px 24px 20px;
}
h1 {
  margin: 0;
  font-size: clamp(32px, 9vw, 60px);
  line-height: 1.15;
  text-wrap: balance;
}
.get {
  display: inline-block;
  margin-right: 14px;
  padding: 0 24px;
  border-radius: 99px;
  background: #ffd65a;
  color: #24105c;
  font: 800 16px/48px system-ui;
  text-decoration: none;
}
figure {
  box-sizing: border-box;
  width: 136px;
  margin: 0;
  padding: 24px 0;
  border: 7px solid #10062e;
  border-radius: 26px;
  background: #cfe6ff;
  color: #10062e;
  font-weight: 700;
  text-align: center;
}
ul {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
  margin: 0;
  padding: 16px 24px;
  background: #10062e;
  list-style: none;
}
li { flex: 1 1 120px; }
h2 { font-size: 17px; }
h2, li p { margin: 0; }`,
    see: ['idea-buttons-vs-links', 'header', 'h1', 'make-card-list', 'make-coming-soon', 'css:make-hero', 'css:fn-clamp'],
    kw: '랜딩 페이지 앱 소개 히어로 첫 화면 서비스 소개 다운로드 유도 landing page',
  },
  {
    id: 'make-shop-page', name: '물건 한 개 페이지', ko: '보고, 고르고, 담기', cat: 'mpage', lv: 3, kind: 'make', w: 480, since: 2023,
    easy: '물건 하나를 보여 주고 담게 하는 페이지예요. 낮과 밤 가운데 고르면 사진이 따라 바뀌고, 몇 장 살지도 골라서 바로 담아요.',
    pro: '고를 것과 단추가 모두 form 하나에 들어 있어서 담기를 누르면 고른 그림과 장수가 함께 가요. 사진을 바꾸는 것도 JS 가 아니라 그 라디오예요. .shop:has([value="night"]:checked) 가 고른 것을 보고 낮 사진을 숨기고 밤 사진을 꺼내요. 보는 그림이 곧 사는 그림이라 잘못 고를 일이 없어요. 장수는 type="number" 의 min 과 max 가 지켜 줘요.',
    tips: ['브라우저에서 온 값은 누구나 바꿔 보낼 수 있어요. 낼 돈은 서버가 다시 셈해요.', '다 팔려도 단추를 없애지 않아요. ‘다 팔렸어요’ 라고 적어 두지 않으면 고장인 줄 알아요.', '보내는 값과 걸리는 날을 단추 가까이에 적어요. 담은 뒤에 알면 그냥 나가요.'],
    code: `<form class="shop" action="/bag" method="post">
  <div class="photo">
    <img class="day" src="mountain.svg" width="160" height="100"
      alt="푸른 산 위로 해가 뜬 엽서">
    <img class="night" src="night.svg" width="100" height="140"
      alt="별이 뜬 밤하늘 엽서">
  </div>
  <div>
    <h1>제주 그림엽서</h1>
    <p class="price">3,000원</p>
    <fieldset>
      <legend>그림</legend>
      <label><input type="radio" name="pic" value="day" checked> 낮</label>
      <label><input type="radio" name="pic" value="night"> 밤</label>
    </fieldset>
    <label>
      장수
      <input type="number" name="count" value="1" min="1" max="20">
    </label>
    <button>가방에 담기</button>
    <p>내일 보내요. 보내는 값은 3,000원이에요.</p>
  </div>
</form>`,
    css: `body {
  margin: 0;
  background: #e8dcc6;
  color: #2b2116;
}
.shop {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 24px;
  max-width: 640px;
  margin: auto;
  padding: 24px;
  font-size: 17px;
}
.photo {
  display: grid;
  place-items: center;
  min-height: 250px;
  border-radius: 20px;
  background: #c9b591;
}
.photo img {
  border: 9px solid #fff;
  box-shadow: 0 10px 18px #0004;
  rotate: -4deg;
}
.night { display: none; }
.shop:has([value='night']:checked) .day { display: none; }
.shop:has([value='night']:checked) .night { display: block; }
h1 {
  margin: 0;
  font-size: 28px;
}
.price {
  margin: 0;
  font-size: 22px;
}
fieldset {
  display: flex;
  gap: 20px;
  margin: 8px 0;
  padding: 0;
  border: 0;
}
label { line-height: 44px; }
[type='number'] {
  width: 64px;
  height: 40px;
  font: inherit;
}
button {
  width: 100%;
  margin-top: 8px;
  border: 0;
  border-radius: 10px;
  background: #2b2116;
  color: #fff;
  font: 700 18px/50px system-ui;
}`,
    see: ['input-radio', 'input-number', 'form', 'fieldset', 'make-quantity', 'css:has', 'css:make-price-tag', 'js:make-cart'],
    kw: '상품 페이지 쇼핑몰 상세 페이지 옵션 고르기 장바구니 담기 사진 바꾸기 product page',
  },
  {
    id: 'make-recipe', name: '만드는 법', ko: '재료와 차례, 제주 귤차', cat: 'mpage', lv: 2, kind: 'make', w: 420,
    easy: '제주 귤차 한 잔을 만드는 법이에요. 살 것을 보는 재료와 따라 하는 차례를 나눠서, 가게에서도 부엌에서도 볼 곳이 바로 보여요.',
    pro: '재료는 앞뒤가 없어서 ul, 만드는 일은 차례가 있어서 ol 이에요. time 은 때뿐 아니라 걸리는 시간도 적어요. datetime 의 PT10M 이 10분이라는 뜻이에요. 양을 감싼 b 는 눈에 띄게만 하고, 아기에게 주지 말라는 말은 정말 중요해서 strong 이에요. 귤 단면은 그림 파일이 아니에요. repeating-conic-gradient 로 서른여섯 도짜리 조각 하나를 그리면 저절로 열 번 되풀이돼요.',
    tips: ['조심할 것은 맨 끝에 몰아 적지 않아요. 꿀이 나오는 재료 바로 밑처럼 그것을 쓰기 앞에 둬요.', '손이 젖은 채로 봐요. 화면이 저절로 꺼지지 않게 하려면 JS 의 wakeLock 을 써요.'],
    code: `<header>
  <h1>제주 귤차</h1>
  <p>비 오는 날에 좋아요</p>
  <dl>
    <div>
      <dt>걸리는 시간</dt>
      <dd><time datetime="PT10M">10분</time></dd>
    </div>
    <div>
      <dt>나오는 양</dt>
      <dd>2잔</dd>
    </div>
  </dl>
</header>
<main>
  <h2>재료</h2>
  <ul>
    <li>귤 <b>3개</b></li>
    <li>꿀 <b>2숟가락</b></li>
    <li>물 <b>400밀리리터</b></li>
  </ul>
  <p>
    <strong>돌이 지나지 않은 아기에게는 꿀을 주지 않아요.</strong>
  </p>
  <h2>차례</h2>
  <ol>
    <li>귤을 깨끗이 씻어 껍질째 얇게 썰어요.</li>
    <li>컵에 귤과 꿀을 번갈아 담고 5분 둬요.</li>
    <li>뜨거운 물을 붓고 3분 기다려요.</li>
  </ol>
</main>`,
    css: `body {
  margin: 0;
  background: #1c5638;
  color: #fff4da;
  font-size: 17px;
  word-break: keep-all;
}
header {
  position: relative;
  overflow: hidden;
  padding: 20px 24px;
}
header::after {
  content: '';
  position: absolute;
  inset: 18px -44px auto auto;
  width: 244px;
  aspect-ratio: 1;
  border-radius: 50%;
  background:
    radial-gradient(#ffeecb 7%, #0000 8% 59%, #ffeecb 60% 64%, #f26b00 65%),
    repeating-conic-gradient(#ffeecb 0 3deg, #ff9a24 6deg 33deg, #ffeecb 36deg);
}
h1 {
  width: min-content;
  margin: 0;
  font-size: 66px;
  line-height: 1.05;
}
header p { margin: 6px 0; }
dl {
  display: flex;
  gap: 20px;
  margin: 0;
}
dt { font-size: 13px; }
dd {
  margin: 0;
  font: 800 22px/1.5 system-ui;
}
main {
  padding: 8px 24px 24px;
  background: #fff4da;
  color: #2a1c08;
}
h2 { margin: 12px 0 4px; }
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
ul li {
  display: flex;
  justify-content: space-between;
  border-bottom: 2px dotted #c98a3a;
  line-height: 40px;
}
strong { color: #a82a00; }
ol { padding-left: 24px; }
ol li { padding: 4px 0; }`,
    see: ['ul', 'ol', 'time', 'attr-datetime', 'vs-strong-b', 'make-steps', 'css:fn-conic-gradient', 'js:wake-lock'],
    kw: '레시피 요리법 조리법 차 만들기 재료 목록 조리 시간 귤차 recipe',
  },
  {
    id: 'make-notice-page', name: '공지 글', ko: '바뀌기 전과 후를 나란히', cat: 'mpage', lv: 2, kind: 'make', w: 420,
    easy: '배 시간이 바뀐다고 알리는 글이에요. 언제부터인지를 맨 앞에 적고, 바뀌기 전과 후를 나란히 놓아 무엇이 달라지는지 바로 보여요.',
    pro: 'del 은 지운 것, ins 는 새로 넣은 것이라는 뜻이에요. 이 둘을 알려 주는 정도는 화면 낭독기마다 달라요. 그래서 표의 머리에 ‘지금까지’ 와 ‘20일부터’ 를 적어, 그은 줄을 못 보아도 알게 했어요. 바뀌는 날과 이 글을 적은 날은 서로 다른 날이라 time 을 따로 적었어요. 적은 날이 없으면 몇 해 뒤에 찾아온 사람이 올해 이야기로 읽어요.',
    tips: ['제목에 무엇이 바뀌는지 바로 적어요. ‘이용 안내’ 만으로는 아무도 열어 보지 않아요.', '올린 뒤에 또 고쳤으면 고친 날도 적어요. 조용히 고치면 먼저 읽은 사람은 옛것을 믿고 있어요.', '이미 표를 산 사람처럼 가장 걱정할 사람의 물음부터 답해요.'],
    code: `<main>
  <p class="kind">바뀐 점</p>
  <h1>
    <time datetime="2026-12-20">12월 20일</time>부터 배 시간이 바뀌어요
  </h1>
  <table>
    <tr>
      <th scope="col">강릉에서</th>
      <th scope="col">지금까지</th>
      <th scope="col">20일부터</th>
    </tr>
    <tr>
      <th scope="row">첫 배</th>
      <td><del>09:00</del></td>
      <td><ins>08:30</ins></td>
    </tr>
    <tr>
      <th scope="row">마지막 배</th>
      <td><del>18:00</del></td>
      <td><ins>17:00</ins></td>
    </tr>
  </table>
  <h2>벌써 표를 샀어요</h2>
  <p>그 표로 같은 날의 다른 배를 타면 돼요. 못 타면 모두 돌려줘요.</p>
  <h2>왜 바뀌어요?</h2>
  <p>겨울에는 해가 일찍 져서, 어두워지기 전에 들어오려고 해요.</p>
  <p>
    <small>
      <time datetime="2026-12-16">2026년 12월 16일</time>에 적었어요.
      <a href="mailto:boat@example.com">물어보기</a>
    </small>
  </p>
</main>`,
    css: `body {
  margin: 0;
  background: #d9e3ea;
  color: #16242f;
  word-break: keep-all;
}
main {
  max-width: 600px;
  margin: auto;
  padding: 12px 24px 20px;
}
.kind {
  width: fit-content;
  margin: 0;
  padding: 2px 12px;
  background: #16242f;
  color: #fff;
  font-weight: 700;
}
h1 {
  margin: 6px 0 10px;
  font-size: 29px;
  line-height: 1.25;
  text-wrap: balance;
}
table {
  width: 100%;
  border-collapse: collapse;
  background: #fff;
  text-align: center;
}
tr { border: 2px solid #16242f; }
th { padding: 4px 8px; }
th[scope='row'] { text-align: left; }
td {
  padding: 2px;
  font-size: 26px;
  font-variant-numeric: tabular-nums;
}
del {
  color: #5f6b76;
  text-decoration: line-through 3px #c92a2a;
}
ins {
  color: #0b5c36;
  font-weight: 800;
  text-decoration: none;
}
h2 {
  margin: 22px 0 2px;
  font-size: 19px;
}
p { margin: 0; }
small {
  display: block;
  margin-top: 24px;
  line-height: 40px;
}`,
    see: ['del', 'ins', 'vs-del-s', 'table', 'time', 'small', 'make-alert', 'css:text-decoration'],
    kw: '공지 사항 안내문 업데이트 소식 변경 알림 바뀐 점 시간 변경 notice',
  },
  {
    id: 'make-404', name: '없는 쪽 안내', ko: '길을 잃은 사람을 돕기', cat: 'mpage', lv: 2, kind: 'make', w: 420,
    easy: '없는 주소로 들어온 사람이 보는 쪽이에요. 무슨 일인지 짧게 말하고, 바로 찾아볼 칸과 돌아갈 길을 내줘요.',
    pro: '보이는 글만 404 이면 모자라요. 서버가 응답의 상태도 404 로 보내야 해요. 200 으로 보내면 검색 사이트가 진짜 있는 쪽으로 알고 자꾸 다시 와요. 찾기 칸은 search 로 감싸서 화면 낭독기에도 찾기 구역으로 잡혀요. 달은 가운데 0 을 b 로 감싸 배경만 둥글게 칠한 것이에요. 글자는 투명할 뿐 그대로 있어서 화면 낭독기는 숫자 셋을 다 읽어요.',
    tips: ['처음 화면으로 저절로 보내지 않아요. 왜 거기로 왔는지 몰라서 고장인 줄 알아요.', '이 쪽의 CSS 와 그림은 /style.css 처럼 빗금으로 시작하는 주소로 불러요. /trip/2024/old 같은 깊은 주소에서 떠도 깨지지 않아요.'],
    code: `<main>
  <h1><span>4<b>0</b>4</span> 여기에는 길이 없어요</h1>
  <p>주소가 바뀌었거나 지운 쪽이에요.</p>
  <search>
    <form action="/find">
      <label for="word">무엇을 찾고 있었어요?</label>
      <input type="search" id="word" name="word">
      <button>찾기</button>
    </form>
  </search>
  <ul>
    <li><a href="/">처음으로</a></li>
    <li><a href="/city">도시 모두 보기</a></li>
    <li><a href="mailto:help@example.com">깨진 링크 알리기</a></li>
  </ul>
</main>`,
    css: `body {
  margin: 0;
  background:
    radial-gradient(circle, #8494d6 1.5px, #0000 2px) 0 53px / 97px 113px,
    radial-gradient(circle, #ffe27a 1px, #0000 2px) 0 -8px / 139px 91px,
    #0a1030;
  color: #fff;
  text-align: center;
}
main {
  max-width: 400px;
  margin: auto;
  padding: 4px 24px 28px;
}
h1 {
  margin: 0;
  font-size: 26px;
  line-height: 1.3;
}
h1 span {
  display: block;
  font-size: min(148px, 38vw);
  line-height: 1;
}
h1 b {
  display: inline-block;
  width: 0.76em;
  margin: 0 8px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #fff6c9, #ffc93c 70%);
  color: #0000;
  line-height: 0.76em;
}
p { margin: 4px 0 16px; }
form {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
label { width: 100%; }
input {
  flex: 1;
  height: 44px;
  border: 0;
  font-size: 17px;
}
button {
  padding: 0 20px;
  border: 0;
  background: #ffc93c;
  font-weight: 700;
}
ul {
  padding: 0;
  list-style: none;
}
a {
  color: #ffe27a;
  line-height: 44px;
}`,
    see: ['search', 'input-search', 'role-search', 'make-search-form', 'js:idea-http-status', 'js:msg-http-404', 'css:make-night-sky'],
    kw: '404 페이지 오류 페이지 페이지를 찾을 수 없음 not found 없는 주소 에러 화면',
  },
  {
    id: 'make-coming-soon', name: '곧 열려요', ko: '여는 날과 소식 받기', cat: 'mpage', lv: 2, kind: 'make', w: 420,
    easy: '아직 열지 않은 사이트가 먼저 거는 한 장이에요. 무엇이 언제 열리는지 알리고, 기다릴 사람의 메일 주소를 받아 둬요.',
    pro: '받는 칸은 하나뿐이에요. type="email" 이라 휴대폰은 @ 가 있는 자판을 띄우고, 주소 꼴이 아니면 보내기 전에 알려 줘요. autocomplete="email" 을 적으면 저장해 둔 주소를 권해서 치지 않고도 끝나요. method="post" 로 보내야 남의 메일 주소가 주소창과 방문 기록에 남지 않아요. 폼을 받는 일은 서버가 해요.',
    tips: ['‘곧’ 이라고만 적으면 언제 다시 올지 몰라요. 날을 못 정했으면 ‘봄에’ 처럼 철이라도 적어요.', '받은 주소를 무엇에 쓰고 언제 지우는지 칸 바로 곁에 적어요. 메일 주소는 개인정보예요.', '링크를 가장 많이 주고받는 때가 열기 바로 앞이에요. 이 한 장에도 title 과 og 그림을 제대로 넣어요.'],
    code: `<main>
  <p>걷는 사람을 위한 지도</p>
  <h1>봄에 열려요</h1>
  <p class="day">
    <time datetime="2027-03-20">2027년 3월 20일 토요일</time>
  </p>
  <form action="/letter" method="post">
    <label for="mail">여는 날 아침에 편지 한 통을 보낼게요</label>
    <input type="email" id="mail" name="mail" required
      autocomplete="email" placeholder="bom@example.com">
    <button>소식 받기</button>
  </form>
  <p><small>편지를 보낸 뒤에 주소를 모두 지워요.</small></p>
</main>`,
    css: `body {
  margin: 0;
  background: #ffe000;
  color: #141414;
  word-break: keep-all;
}
body::before {
  content: '';
  display: block;
  height: 20px;
  background: repeating-linear-gradient(-45deg, #141414 0 16px, #0000 0 32px);
}
main {
  max-width: 560px;
  margin: auto;
  padding: 14px 24px 28px;
}
main > p { margin: 0; }
h1 {
  margin: 4px 0 8px -4px;
  font-size: clamp(80px, 24vw, 132px);
  font-weight: 900;
  line-height: 0.98;
  letter-spacing: -0.06em;
}
.day {
  font-size: 20px;
  font-weight: 800;
}
form {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 20px 0 8px;
}
label { width: 100%; }
input,
button {
  height: 52px;
  box-sizing: border-box;
  border: 3px solid #141414;
  font: inherit;
}
input {
  flex: 1 1 180px;
  padding: 0 12px;
  background: #fff;
}
button {
  padding: 0 20px;
  background: #141414;
  color: #fff;
  font-weight: 800;
}
:focus-visible {
  outline: 4px solid #1f4bd8;
  outline-offset: 2px;
}`,
    see: ['make-newsletter', 'input-email', 'attr-autocomplete', 'attr-method', 'meta-og', 'make-landing', 'js:make-countdown', 'css:make-stripes'],
    kw: '오픈 예정 준비 중 페이지 커밍순 티저 사전 알림 신청 열기 전 coming soon',
  },
  {
    id: 'make-link-page', name: '링크 모음', ko: '한 줄이 단추 하나', cat: 'mpage', lv: 2, kind: 'make', w: 360,
    easy: '내 글과 사진, 연락처로 가는 길을 한 쪽에 모아 둔 페이지예요. 소개란에 링크를 하나만 걸 수 있을 때 이 쪽을 걸어요.',
    pro: '글자만이 아니라 한 줄 전체가 눌려요. a 에 display: block 과 line-height 를 줘서 손가락보다 큰 자리를 만들었어요. 링크가 여럿이라 ul 로 묶어요. 화면 낭독기가 몇 개인지 먼저 알려 줘요. rel="me" 는 그 주소도 나라는 뜻이에요. 서로 rel="me" 로 걸린 것을 보고 같은 사람인지 확인해 주는 서비스도 있어요. 다른 사람이나 물건으로 가는 링크에는 적지 않아요.',
    tips: ['맨 위 한 줄이 가장 많이 눌려요. 지금 보여 주고 싶은 것을 올리고 다섯 줄을 넘기지 않아요.', '‘여기’ 나 주소 그대로 대신, 누르면 무엇이 나오는지를 적어요.'],
    code: `<main>
  <header>
    <img src="night.svg" width="100" height="140" alt="">
    <div>
      <h1>봄</h1>
      <p>비 오는 날만 골라 걸어요</p>
    </div>
  </header>
  <ul role="list">
    <li><a href="https://blog.example.com" rel="me">여행 글 읽기</a></li>
    <li><a href="https://photo.example.com" rel="me">사진 보기</a></li>
    <li><a href="https://example.com/map">비 오는 날의 지도</a></li>
    <li><a href="mailto:bom@example.com">편지 쓰기</a></li>
  </ul>
</main>`,
    css: `body {
  margin: 0;
  background: #9fe8cf;
  color: #08322a;
}
main {
  max-width: 360px;
  margin: auto;
  padding: 18px 22px;
}
header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;
}
img {
  box-sizing: border-box;
  width: 76px;
  height: 76px;
  border: 4px solid #fff;
  border-radius: 50%;
  object-fit: cover;
}
h1 {
  margin: 0;
  font-size: 28px;
  line-height: 1.2;
}
p { margin: 0; }
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
li { margin-bottom: 12px; }
a {
  display: block;
  border: 3px solid #08322a;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 5px #08322a;
  color: inherit;
  font-size: 17px;
  font-weight: 800;
  line-height: 50px;
  text-align: center;
  text-decoration: none;
}
a:hover { background: #ffe27a; }
a:active {
  box-shadow: none;
  translate: 0 5px;
}
a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 3px;
}`,
    see: ['rel-me', 'idea-link-text', 'a', 'make-profile-card', 'make-portfolio', 'css:make-btn-3d', 'css:translate'],
    kw: '링크 모아 두기 프로필 링크 소개 링크 바이오 링크 한 페이지 link in bio',
  },
  {
    id: 'make-email-letter', name: '이메일 편지', ko: '표로 짠 편지', cat: 'mpage', lv: 3, kind: 'make', w: 420,
    easy: '메일로 보내는 편지의 HTML 이에요. 웹 페이지라면 쓰지 않을 표로 자리를 잡아서, 오래된 메일 앱에서도 모양이 무너지지 않아요.',
    pro: '윈도우의 옛 아웃룩은 브라우저가 아니라 워드로 메일을 그려요. flex 와 grid 는 모르고 표와 width, bgcolor 는 알아들어요. 그래서 메일만은 자리 잡기에 표를 써요. 표마다 role="presentation" 을 적어 화면 낭독기가 ‘표, 몇 줄’ 이라고 읽지 않게 해요. 단추도 색칠한 칸 안의 링크예요. 안쪽 여백도 CSS 대신 표의 cellpadding 으로 줬어요.',
    tips: ['style 태그를 통째로 지우는 메일 앱도 있어요. 실제로 보낼 때는 CSS 를 태그마다 style 속성으로 옮겨 적어요.', '그림을 막아 두고 읽는 사람이 많아요. 때와 곳은 그림에 넣지 말고 글로 적어요.', '광고가 담긴 편지에는 받지 않겠다고 누를 곳이 꼭 있어야 해요. 우리나라 법이 정한 일이에요.'],
    code: `<table role="presentation" width="100%" bgcolor="#ece6ef" cellpadding="18">
  <tr>
    <td align="center">
      <table role="presentation" width="100%" style="max-width: 380px"
        bgcolor="#ffffff" cellpadding="24" cellspacing="0">
        <tr>
          <td bgcolor="#a61e4d">
            <h1>나래님,<br>제주 표가 나왔어요</h1>
          </td>
        </tr>
        <tr>
          <td>
            <p>12월 24일 아침 8시 30분에 떠나요.</p>
            <table role="presentation" cellpadding="14" cellspacing="0">
              <tr>
                <td bgcolor="#a61e4d">
                  <a href="https://example.com/pass">탑승권 열기</a>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td bgcolor="#f8f5f9">
            <small>
              표를 산 분께만 보내는 편지예요.
              <a class="stop" href="https://example.com/stop">그만 받기</a>
            </small>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`,
    css: `body { margin: 0; }
table { max-width: 100%; }
h1 {
  margin: 0;
  color: #fff;
  font-size: 30px;
  line-height: 1.3;
}
p {
  margin: 0 0 16px;
  font-size: 17px;
}
a {
  color: #fff;
  font-weight: 700;
  text-decoration: none;
}
.stop {
  color: #a61e4d;
  text-decoration: underline;
}`,
    see: ['old-table-layout', 'old-bgcolor', 'old-conditional-comment', 'table', 'attr-style', 'idea-old-tags', 'make-newsletter', 'idea-email-html'],
    kw: '이메일 템플릿 뉴스레터 HTML 메일 아웃룩 지메일 표 레이아웃 인라인 스타일 email',
  },
  {
    id: 'make-print-ticket', name: '종이에 찍는 표', ko: '찍으면 표만 남아요', cat: 'mpage', lv: 3, kind: 'make', w: 420,
    easy: '집에서 찍어 들고 가는 기차표예요. 화면에서는 안내 글도 보이지만, 프린터로 찍으면 엽서만 한 종이에 표만 나와요.',
    pro: '찍을 때의 모습은 @media print 에 따로 적어요. 안내 글과 짙은 바탕을 없애고, 오려 낼 선은 검게 바꿔요. 종이 크기는 @page 의 size 가 정해요. 148mm 105mm 처럼 긴 쪽을 먼저 적으면 눕힌 엽서예요. 브라우저는 잉크를 아끼려고 배경색을 빼요. 꼭 있어야 하는 색 띠에만 print-color-adjust: exact 를 줘서 남겨 달라고 부탁해요.',
    tips: ['크롬 개발자 도구의 렌더링 탭에서 print 를 흉내 내면 종이를 쓰지 않고 이 모습을 봐요.', '검은 잉크만 있는 프린터가 많아요. 색이 빠져도 읽히는지 흑백으로 한 장 찍어 봐요.', '번호는 막대나 QR 곁에 글로도 적어요. 종이가 구겨지면 기계가 못 읽어요.'],
    code: `<p class="help">찍기를 누르면 표만 종이에 나와요. 점선을 따라 오려요.</p>
<main class="ticket">
  <h1>겨울 바다 기차</h1>
  <p class="way"><b>서울</b>에서 <b>강릉</b>까지</p>
  <dl>
    <div>
      <dt>날짜</dt>
      <dd><time datetime="2026-12-26">12월 26일 토</time></dd>
    </div>
    <div>
      <dt>떠나는 때</dt>
      <dd><time>07:40</time></dd>
    </div>
    <div>
      <dt>자리</dt>
      <dd>3호차 12A</dd>
    </div>
  </dl>
  <p class="number">표 번호 1226-0740-312</p>
</main>`,
    css: `@page {
  size: 148mm 105mm;
  margin: 10mm;
}
body {
  margin: 0;
  background: #37424f;
  color: #1b1d22;
  word-break: keep-all;
}
.help {
  margin: 0;
  padding: 14px 24px;
  color: #fff;
}
.ticket {
  max-width: 480px;
  margin: 0 24px 24px;
  padding-top: 14px;
  outline: 2px dashed #fff;
  outline-offset: 9px;
  background: linear-gradient(#0c8599 14px, #fff 0);
}
.ticket > * { margin: 0 20px; }
h1 {
  padding-top: 10px;
  font-size: 18px;
}
.way b { font-size: 46px; }
.way { line-height: 1.4; }
dl {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-block: 2px solid;
}
dt { font-size: 13px; }
dd {
  margin: 0;
  font-size: 18px;
  font-weight: 800;
}
.number {
  font: 15px/44px ui-monospace, monospace;
  text-align: right;
}
@media print {
  .help { display: none; }
  body { background: none; }
  .ticket {
    margin: 4mm;
    outline-color: #000;
    print-color-adjust: exact;
  }
}`,
    see: ['make-boarding-pass', 'make-resume', 'css:mq-print', 'css:at-page', 'css:at-page-size', 'css:print-color-adjust', 'css:break-inside', 'js:window-print'],
    kw: '인쇄용 페이지 프린트 화면 승차권 쿠폰 종이 크기 엽서 인쇄 스타일 print css',
  },
] satisfies HtmlEntry[]

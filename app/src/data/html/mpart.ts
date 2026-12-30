// 만들기 · 조각: 페이지에 끼워 넣는 조각들. 알맞은 태그로 짜고 CSS 로 다듬어요
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'make-nav', name: '위쪽 메뉴', ko: '사이트 이름과 갈 곳', cat: 'mpart', lv: 2, kind: 'make',
    easy: '모든 쪽의 맨 위에 똑같이 두는 메뉴예요. 사이트 이름과 갈 곳 네댓 개를 늘어놓고, 지금 보는 쪽에는 굵은 줄을 그어요.',
    pro: '지금 쪽의 링크에 aria-current="page" 를 달고, 노란 줄도 그 속성을 보고 그려요. 눈에 보이는 것과 화면 낭독기가 읽는 것이 어긋날 일이 없어요. 폭이 모자라면 flex-wrap 때문에 메뉴가 이름 아래로 내려가요. 갈 곳이 넷쯤이면 이렇게 두 줄로 다 보이는 편이 세 줄 단추 뒤에 숨기는 것보다 찾기 쉬워요. 사이트 이름은 첫 화면으로 가는 링크예요.',
    tips: ['메뉴의 글은 갈 곳의 제목과 같은 말로 적어요. 눌렀는데 다른 제목이 나오면 잘못 온 줄 알아요.', '굴려도 위에 붙어 있게 하려면 header 에 position: sticky 와 top: 0 을 더해요. #링크로 간 제목이 가리니 scroll-margin-top 도 같이 줘요.'],
    code: `<header class="site">
  <a class="home" href="#">봄의 여행 기록</a>
  <nav aria-label="주 메뉴">
    <ul>
      <li><a href="#" aria-current="page">여행지</a></li>
      <li><a href="#">날씨</a></li>
      <li><a href="#">준비물</a></li>
      <li><a href="#">기록</a></li>
    </ul>
  </nav>
</header>`,
    css: `.site {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0 24px;
  padding: 8px 20px;
  background: #16205e;
  color: #fff;
  font-size: 17px;
}
.site a {
  display: block;
  padding: 11px 8px;
  color: inherit;
  text-decoration: none;
}
.home {
  margin-left: -8px;
  font-size: 22px;
  font-weight: 800;
}
.site ul {
  display: flex;
  gap: 10px;
  margin: 0 -8px;
  padding: 0;
  list-style: none;
}
.site [aria-current] {
  box-shadow: inset 0 -4px #ffd65a;
  font-weight: 700;
}
.site a:hover { color: #ffd65a; }
.site a:focus-visible {
  outline: 3px solid #ffd65a;
  outline-offset: -1px;
}`,
    see: ['nav', 'header', 'aria-current', 'idea-skip-link', 'make-dropdown', 'make-footer', 'css:idea-sticky-header'],
    kw: '네비게이션 바 네비바 상단 메뉴 헤더 메뉴바 GNB 로고와 메뉴 navbar',
  },
  {
    id: 'make-breadcrumb', name: '지금 자리 길', ko: '어디에 있는지 보이기', cat: 'mpart', lv: 2, kind: 'make',
    easy: '처음 화면에서 지금 보는 쪽까지의 길을 차례로 늘어놓은 줄이에요. 앞쪽 이름을 누르면 그곳으로 돌아가요.',
    pro: '차례가 있는 길이라서 ol 을 쓰고, 길잡이라는 뜻으로 nav 로 감싸 aria-label 로 이름을 붙여요. 마지막 칸은 지금 보는 쪽이라 aria-current="page" 를 달아요. 사이의 빗금은 CSS 의 ::before 로 넣어요. content 에서 / 뒤에 빈 글을 적으면 화면 낭독기가 빗금을 읽지 않아요.',
    tips: ['뒤로 가기 대신이 아니라 자리를 알려 주는 것이에요. 들어온 차례가 아니라 사이트의 짜임대로 적어요.', '한두 단계뿐인 사이트에는 없어도 돼요.'],
    code: `<nav aria-label="지금 자리">
  <ol class="path">
    <li><a href="#">처음</a></li>
    <li><a href="#">여행지</a></li>
    <li><a href="#" aria-current="page">제주</a></li>
  </ol>
</nav>`,
    css: `.path {
  display: flex;
  flex-wrap: wrap;
  margin: 0;
  padding: 0;
  list-style: none;
}
.path li + li::before {
  content: '/' / '';
  margin: 0 10px;
  color: #8a90a0;
}
.path a { color: #3451c6; }
.path [aria-current] {
  color: inherit;
  font-weight: 700;
  text-decoration: none;
}`,
    see: ['nav', 'ol', 'aria-current', 'make-nav', 'make-pagination', 'css:before', 'json-breadcrumb'],
    kw: '브레드크럼 빵부스러기 breadcrumb 경로 위치 표시 현재 위치 네비게이션',
  },
  {
    id: 'make-pagination', name: '쪽 번호', ko: '긴 목록을 나눈 번호 줄', cat: 'mpart', lv: 2, kind: 'make',
    easy: '긴 목록을 여러 쪽으로 나눴을 때 그 아래에 두는 번호예요. 맨 앞과 맨 끝, 지금 쪽의 앞뒤만 보여 줘서 쪽이 아무리 많아도 한 줄이에요.',
    pro: '번호마다 ?page=5 같은 주소가 있으니 button 이 아니라 a 예요. 새 탭으로 열고, 즐겨찾기에 담고, 뒤로 가기로 돌아올 수 있어요. 화면 낭독기에 ‘5, 링크’ 라고만 들리면 무슨 수인지 몰라요. 그래서 aria-label 에 ‘5쪽’ 이라고 적어요. 보이는 글자 5 가 그 안에 들어 있어야 말로 누르는 사람도 쓸 수 있어요. 줄임표는 갈 곳이 없으니 링크로 만들지 않아요.',
    tips: ['첫 쪽에서는 이전 화살표의 href 만 빼요. 누를 수 없게 되고, 자리는 남아서 번호가 옆으로 밀리지 않아요.', '모두 한 쪽에 들어가면 번호 줄을 아예 그리지 않아요. 1 하나만 덩그러니 남으면 고장 난 것처럼 보여요.'],
    code: `<nav class="pager" aria-label="쪽 번호">
  <p>여행 기록 118개, 12쪽 가운데 5쪽</p>
  <ul>
    <li><a href="?page=4" rel="prev" aria-label="이전 쪽">‹</a></li>
    <li><a href="?page=1" aria-label="1쪽">1</a></li>
    <li>…</li>
    <li><a href="?page=4" aria-label="4쪽">4</a></li>
    <li><a href="?page=5" aria-label="5쪽" aria-current="page">5</a></li>
    <li><a href="?page=6" aria-label="6쪽">6</a></li>
    <li>…</li>
    <li><a href="?page=12" aria-label="12쪽">12</a></li>
    <li><a href="?page=6" rel="next" aria-label="다음 쪽">›</a></li>
  </ul>
</nav>`,
    css: `.pager {
  font-size: 18px;
  text-align: center;
}
.pager p {
  margin: 0 0 10px;
  color: #4a4f5e;
  font-size: 15px;
}
.pager ul {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  list-style: none;
}
.pager a {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  color: #0f6b5f;
  text-decoration: none;
}
.pager a:hover { background: #d8efe9; }
.pager [aria-current] {
  background: #0f6b5f;
  color: #fff;
  font-weight: 700;
}
.pager [rel] {
  font-size: 26px;
  line-height: 1;
}
.pager a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 1px;
}`,
    see: ['aria-current', 'aria-label', 'link-next-prev', 'idea-buttons-vs-links', 'make-breadcrumb', 'js:make-paginate', 'js:make-load-more'],
    kw: '페이지네이션 페이징 페이지 번호 다음 이전 버튼 게시판 목록 넘기기 pagination',
  },
  {
    id: 'make-dropdown', name: '내려오는 메뉴', ko: '누르면 펼쳐지는 갈 곳', cat: 'mpart', lv: 2, kind: 'make', since: 2024,
    easy: '이름을 누르면 그 아래로 갈 곳들이 내려오는 메뉴예요. details 로 만들어 JS 없이 여닫히고, 옆의 메뉴를 열면 먼저 연 것은 닫혀요.',
    pro: '두 details 에 같은 name 을 줘서 하나만 열려요. 내려온 목록은 position: absolute 라서 아래 글을 밀지 않고 덮어요. 닫힌 목록의 링크는 Tab 키가 지나쳐 가요. 이 방법은 바깥을 누르거나 Esc 를 눌러도 닫히지 않아요. 그것까지 있어야 하면 목록에 popover 를 달고 단추의 popovertarget 으로 열어요. 그때 목록의 자리는 CSS 의 앵커로 단추 밑에 붙여요.',
    tips: ['마우스를 올리면 열리게 하지 않아요. 휴대폰에는 올리는 일이 없고, 비스듬히 옮겨 가다 보면 닫혀 버려요.', '오른쪽 끝에 둔 메뉴는 목록이 화면 밖으로 나가요. 그 목록에만 left: auto 와 right: 0 을 줘요.'],
    code: `<nav class="bar" aria-label="주 메뉴">
  <details name="bar">
    <summary>여행지</summary>
    <ul>
      <li><a href="#">서울</a></li>
      <li><a href="#">부산</a></li>
      <li><a href="#">제주</a></li>
    </ul>
  </details>
  <details name="bar">
    <summary>준비</summary>
    <ul>
      <li><a href="#">날씨 보기</a></li>
      <li><a href="#">짐 싸기</a></li>
    </ul>
  </details>
  <a href="#">기록</a>
</nav>
<main>
  <h1>주말에는 남쪽이 맑아요</h1>
  <p>금요일 밤에 비가 그치고, 토요일 아침부터 부산과 제주의 하늘이 개요.</p>
</main>`,
    view: `<nav class="bar">
  <details open>
    <summary>여행지</summary>
    <ul>
      <li><a href="#">서울</a></li>
      <li><a href="#">부산</a></li>
      <li><a href="#">제주</a></li>
    </ul>
  </details>
  <details>
    <summary>준비</summary>
    <ul>
      <li><a href="#">날씨 보기</a></li>
      <li><a href="#">짐 싸기</a></li>
    </ul>
  </details>
  <a href="#">기록</a>
</nav>
<main>
  <h1>주말에는 남쪽이 맑아요</h1>
  <p>금요일 밤에 비가 그치고, 토요일 아침부터 부산과 제주의 하늘이 개요.</p>
</main>`,
    css: `.bar {
  display: flex;
  border-bottom: 3px solid #b3400a;
  font-size: 17px;
}
.bar details { position: relative; }
.bar summary,
.bar a {
  display: block;
  padding: 9px 16px;
  color: #1d2130;
  text-decoration: none;
  cursor: pointer;
}
.bar summary::after {
  content: '▾' / '';
  margin-left: 6px;
}
.bar [open] summary {
  background: #b3400a;
  color: #fff;
}
.bar ul {
  position: absolute;
  z-index: 1;
  top: 100%;
  left: 0;
  width: 150px;
  margin: 0;
  padding: 6px 0;
  background: #fff;
  box-shadow: 0 10px 24px rgb(60 20 0 / 0.3);
  list-style: none;
}
.bar a:hover { background: #fdeee6; }
.bar :is(a, summary):focus-visible {
  outline: 3px solid #1d2130;
  outline-offset: -3px;
}
main { width: 300px; }
h1 {
  margin: 20px 0 8px;
  font-size: 22px;
}`,
    see: ['details', 'attr-details-name', 'attr-popover', 'css:anchor-name', 'make-nav', 'css:make-dropdown', 'js:make-dropdown'],
    kw: '드롭다운 메뉴 펼침 메뉴 서브메뉴 하위 메뉴 2단 메뉴 풀다운 dropdown 드롭다운메뉴',
  },
  {
    id: 'make-accordion', name: '여닫는 질문', ko: '하나만 펼치는 목록', cat: 'mpart', lv: 2, kind: 'make', since: 2024,
    easy: '질문만 늘어놓고, 누르면 답이 펼쳐지는 목록이에요. 하나를 펼치면 먼저 펼친 답은 접혀서 페이지가 길어지지 않아요.',
    pro: 'details 셋에 같은 name 을 줘서 한 번에 하나만 펼쳐요. 맨 앞의 것에는 open 을 적어 열어 둬요. 나머지도 누르면 펼쳐진다는 본보기가 돼요. 접힌 답도 문서 안에 그대로 있어요. 그래서 브라우저의 ‘페이지에서 찾기’ 로 답 속의 낱말을 찾으면 그 답이 저절로 펼쳐져요. 파이어폭스까지 모두 그렇게 된 것은 2026년부터예요.',
    tips: ['꼭 읽어야 하는 글은 접어 두지 않아요. 펼쳐 보지 않고 지나가는 사람이 많아요.', '접힌 답은 종이에 찍히지 않아요. @media print 에서 ::details-content 에 content-visibility: visible 을 주면 모두 찍혀요.'],
    code: `<section class="faq">
  <h2>자주 묻는 질문</h2>
  <details name="faq" open>
    <summary>비가 와도 배가 뜨나요?</summary>
    <p>비에는 떠요. 바람이 센 날만 쉬어요.</p>
  </details>
  <details name="faq">
    <summary>짐은 몇 개까지 되나요?</summary>
    <p>한 사람에 큰 가방 하나, 작은 가방 하나예요.</p>
  </details>
  <details name="faq">
    <summary>날짜를 바꿀 수 있나요?</summary>
    <p>떠나기 하루 전까지 한 번은 그냥 바꿔 드려요.</p>
  </details>
</section>`,
    css: `.faq {
  width: 320px;
  font-size: 17px;
}
.faq h2 {
  margin: 0 0 12px;
  font-size: 22px;
}
.faq details {
  margin-top: 8px;
  border-radius: 14px;
  background: #efeafb;
}
.faq [open] {
  background: #fff;
  box-shadow: inset 0 0 0 2px #6b4fbb;
}
.faq summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 16px;
  border-radius: 14px;
  font-weight: 700;
  cursor: pointer;
}
.faq summary::after {
  content: '+' / '';
  color: #6b4fbb;
  font-size: 26px;
  line-height: 1;
}
.faq [open] summary::after { content: '−' / ''; }
.faq p {
  margin: 0;
  padding: 0 16px 14px;
}
.faq summary:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}`,
    see: ['details', 'summary', 'attr-details-name', 'css:details-content', 'css:make-accordion', 'js:make-accordion'],
    kw: '아코디언 FAQ 자주 묻는 질문 접기 펼치기 토글 더보기 질문과 답변 accordion',
  },
  {
    id: 'make-tabs', name: '탭', ko: '라디오로 바꾸는 칸', cat: 'mpart', lv: 3, kind: 'make', since: 2023,
    easy: '도시 이름을 누르면 그 도시의 날씨만 보이는 칸이에요. 라디오와 이름표로 만들어서 JS 없이 바뀌고, 화살표 키로도 넘어가요.',
    pro: '이름표 바로 뒤에 그 내용을 적고, order: 1 로 내용만 아랫줄로 내려요. 그러면 label:has(:checked) + div 규칙 하나로 끝나서, 도시를 더해도 CSS 는 그대로예요. 라디오는 없애지 않고 투명하게 덮어 둬요. 그래야 키보드로 고를 수 있어요. 초점 테두리는 이름표에 그려요. 화면 낭독기는 탭이 아니라 ‘셋 가운데 하나를 고르는 라디오’ 로 읽어요. 탭으로 읽혀야 하면 JS 로 만들어요.',
    tips: ['고른 칸은 주소에 남지 않아요. 부산 칸을 남에게 보내야 한다면 도시마다 쪽을 나누고 링크로 이어요.', '파이어폭스는 새로 고쳐도 마지막에 고른 라디오를 그대로 둬요. 늘 첫 칸부터 보이려면 autocomplete="off" 를 적어요.'],
    code: `<fieldset class="tabs">
  <legend>어디 날씨를 볼까요?</legend>

  <label><input type="radio" name="city" checked> 서울</label>
  <div>
    <b>3도</b>
    <p>맑아요. 목도리를 챙겨요.</p>
  </div>

  <label><input type="radio" name="city"> 부산</label>
  <div>
    <b>9도</b>
    <p>흐려요. 얇은 겉옷이면 돼요.</p>
  </div>

  <label><input type="radio" name="city"> 제주</label>
  <div>
    <b>12도</b>
    <p>비가 와요. 우산이 있어야 해요.</p>
  </div>
</fieldset>`,
    css: `.tabs {
  display: flex;
  flex-wrap: wrap;
  width: 310px;
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 18px;
}
.tabs legend {
  margin-bottom: 10px;
  font-weight: 700;
}
.tabs label {
  position: relative;
  flex: 1;
  padding: 10px 0;
  border-radius: 14px 14px 0 0;
  text-align: center;
}
.tabs input {
  position: absolute;
  inset: 0;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
.tabs label:has(:checked) {
  background: #cde8f5;
  font-weight: 700;
}
.tabs label:has(:focus-visible) {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
.tabs div {
  display: none;
  order: 1;
  width: 100%;
  padding: 16px 20px;
  border-radius: 0 0 14px 14px;
  background: #cde8f5;
}
.tabs label:has(:checked) + div { display: block; }
.tabs b {
  font-size: 44px;
  line-height: 1.1;
}
.tabs p { margin: 4px 0 0; }`,
    see: ['input-radio', 'fieldset', 'role-tablist', 'css:has', 'css:pick-checked-panel', 'js:make-tabs', 'make-accordion'],
    kw: '탭 메뉴 탭 전환 JS 없이 탭 CSS 탭 라디오 탭 내용 바꾸기 tab',
  },
  {
    id: 'make-modal', name: '떠 있는 창', ko: '취소해도 되는지 묻기', cat: 'mpart', lv: 2, kind: 'make', since: 2025,
    easy: '단추를 누르면 화면 가운데에 창이 떠서 다시 한번 물어요. 답할 때까지 뒤쪽은 어두워지고 눌리지 않아요.',
    pro: 'commandfor 와 command="show-modal" 이 JS 없이 창을 띄워요. 폼이 method="dialog" 라서 ‘그대로 둘래요’ 는 창만 닫아요. 진짜로 취소하는 단추에는 formmethod="post" 를 적었어요. 이 단추만 서버로 보내니, 물어보고 처리하는 일까지 HTML 로 끝나요. Esc 로 닫는 것과, 닫은 뒤 키보드의 초점을 있던 자리로 돌려놓는 것은 브라우저가 해 줘요.',
    tips: ['autofocus 는 눌러도 잃을 것이 없는 단추에 둬요. 창이 뜨자마자 Enter 를 눌러도 괜찮아요.', '단추에는 ‘예’ 대신 ‘취소할게요’ 처럼 할 일을 적어요. ‘취소할까요?’ 에 ‘취소’ 라고 답하면 어느 쪽인지 헷갈려요.', '바깥을 눌러 닫히게 하려면 closedby="any" 를 적어요. 사파리는 27.3(2026년 12월)부터 돼요.'],
    code: `<h1>제주행 배, 두 자리</h1>
<p>12월 24일 목요일 09:00 에 떠나요.</p>
<button type="button" commandfor="ask" command="show-modal">
  예약 취소하기
</button>

<dialog id="ask" aria-labelledby="ask-title">
  <form action="#" method="dialog">
    <h2 id="ask-title">정말 취소할까요?</h2>
    <p>자리가 바로 풀려서 되돌릴 수 없어요.</p>
    <button autofocus>그대로 둘래요</button>
    <button formmethod="post" name="cancel" value="yes">취소할게요</button>
  </form>
</dialog>`,
    view: `<dialog open>
  <form action="#">
    <h2>정말 취소할까요?</h2>
    <p>자리가 바로 풀려서 되돌릴 수 없어요.</p>
    <button>그대로 둘래요</button>
    <button formmethod="post">취소할게요</button>
  </form>
</dialog>`,
    css: `body { background: #fff; }
h1 { font-size: 22px; }
button {
  min-height: 46px;
  padding: 0 18px;
  border: 2px solid #8f1d35;
  border-radius: 12px;
  background: #fff;
  color: #8f1d35;
  font: inherit;
  font-weight: 700;
}
button:focus-visible {
  outline: 3px solid #1d2130;
  outline-offset: 2px;
}
dialog {
  box-sizing: border-box;
  width: 310px;
  padding: 24px;
  border: 0;
  border-radius: 20px;
  box-shadow: 0 12px 40px rgb(50 5 15 / 0.35);
  font-size: 17px;
}
dialog::backdrop { background: rgb(50 5 15 / 0.6); }
dialog h2 {
  margin: 0;
  font-size: 23px;
}
dialog p { margin: 8px 0 18px; }
dialog button {
  width: 100%;
  margin-top: 8px;
}
dialog [formmethod] {
  background: #8f1d35;
  color: #fff;
}`,
    see: ['dialog', 'attr-command', 'attr-formmethod', 'attr-closedby', 'css:backdrop', 'css:make-modal', 'js:make-modal'],
    kw: '모달 팝업창 다이얼로그 레이어 팝업 확인 창 삭제 확인 JS 없이 모달 dialog',
  },
  {
    id: 'make-alert', name: '알림 상자', ko: '알림 · 주의 · 완료', cat: 'mpart', lv: 2, kind: 'make',
    easy: '꼭 알려 줄 말을 눈에 띄게 담은 상자예요. 알림, 주의, 완료를 색과 그림으로 나누고, 어떤 알림인지 글로도 적어요.',
    pro: '페이지를 열 때부터 있는 알림은 strong 이 든 문단이면 충분해요. 무언가를 누른 뒤에 뜨는 알림은 다른 이야기예요. 상자에 role="status" 를 적어 둬야 화면 낭독기가 새로 들어온 글을 읽어 줘요. 하던 일을 멈추고 들어야 하는 오류에는 role="alert" 를 써요. 빈 상자를 먼저 페이지에 두고 글만 나중에 넣어요. 상자째로 끼워 넣으면 읽지 않는 낭독기가 있어요.',
    tips: ['색만 바꾸면 색을 가리기 어려운 사람에게는 다 같은 상자예요. 그림의 모양과 맨 앞 낱말도 함께 바꿔요.', '몇 초 뒤에 저절로 사라지게 하지 않아요. 읽는 빠르기는 사람마다 달라요. 꼭 치워야 하면 닫는 단추를 둬요.'],
    code: `<p class="note">
  <strong>알림</strong>
  20일부터 첫 배가 30분 일찍 떠나요.
</p>
<p class="note warn">
  <strong>주의</strong>
  오후에 바람이 세요. 비옷을 챙겨요.
</p>
<p class="note done">
  <strong>완료</strong>
  예약했어요. 배표를 메일로 보냈어요.
</p>`,
    css: `.note {
  position: relative;
  box-sizing: border-box;
  width: 330px;
  margin: 0 0 10px;
  padding: 12px 16px 12px 62px;
  border-radius: 14px;
  background: #e2ebff;
  color: #14276b;
  font-size: 16px;
}
.note strong { display: block; }
.note::before {
  content: 'i' / '';
  position: absolute;
  top: 50%;
  left: 16px;
  width: 32px;
  border-radius: 50%;
  background: #3451c6;
  color: #fff;
  font: 800 20px/32px system-ui;
  text-align: center;
  translate: 0 -50%;
}
.warn {
  background: #fff0c9;
  color: #4d3500;
}
.warn::before {
  content: '!' / '';
  border-radius: 4px;
  background: #ffc21a;
  color: #3a2800;
}
.done {
  background: #dcf1e2;
  color: #12401f;
}
.done::before {
  content: '✓' / '';
  border-radius: 10px;
  background: #2c7a43;
}`,
    see: ['strong', 'role-status', 'role-alert', 'aria-live', 'css:make-alert-box', 'js:make-toast'],
    kw: '알림창 경고 상자 안내문 배너 성공 메시지 주의사항 공지 박스 alert box',
  },
  {
    id: 'make-card', name: '여행지 카드', ko: '그림과 글과 링크 하나', cat: 'mpart', lv: 2, kind: 'make',
    easy: '여행지 하나를 그림과 제목, 짧은 글로 소개하는 상자예요. 링크는 하나뿐인데 카드의 어디를 눌러도 그곳으로 가요.',
    pro: '링크의 ::after 를 카드 크기만큼 펼쳐서, 그림을 눌러도 링크가 눌려요. 카드를 통째로 a 로 감싸면 화면 낭독기가 제목과 글을 모두 이어 붙인 긴 링크로 읽어요. HTML 에는 제목을 그림보다 먼저 적고, order: -1 로 그림을 위로 올려요. 제목에서 제목으로 건너뛰며 듣는 사람은 제목 앞에 둔 그림을 놓치기 쉬워서예요.',
    tips: ['펼친 ::after 가 글을 덮어서 마우스로 긁어 복사할 수 없어요. 복사할 일이 있는 글이면 링크만 눌리게 둬요.', '카드 안에 단추를 하나 더 두려면 position: relative 와 z-index: 1 을 줘요. 그래야 펼친 링크에 덮이지 않아요.'],
    code: `<article class="place">
  <h3>푸른 산 오르는 길</h3>
  <img src="mountain.svg" alt="해가 뜬 푸른 산" width="280" height="175">
  <p>두 시간 오르면 바다가 보여요.</p>
  <a href="#">산길 일정 보기</a>
</article>`,
    css: `.place {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 260px;
  overflow: hidden;
  border-radius: 20px;
  background: #fff;
  box-shadow: 0 6px 24px rgb(20 50 30 / 0.22);
}
.place img {
  order: -1;
  width: 100%;
  height: 130px;
  object-fit: cover;
}
.place h3 {
  margin: 14px 18px 0;
  font-size: 20px;
}
.place p {
  margin: 4px 18px 10px;
  color: #444a57;
}
.place a {
  margin: 0 18px 16px;
  color: #2c6a3d;
  font-weight: 700;
}
.place a::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 20px;
}
.place:hover a { text-decoration-thickness: 3px; }
.place a:focus-visible { outline: 0; }
.place a:focus-visible::after {
  outline: 4px solid #b3400a;
  outline-offset: -4px;
}`,
    see: ['article', 'idea-alt-text', 'idea-link-text', 'css:order', 'css:make-card', 'make-card-list'],
    kw: '카드 만들기 카드 UI 전체 클릭 카드 링크 상품 카드 썸네일 card',
  },
  {
    id: 'make-card-list', name: '카드 목록', ko: '나란히 놓인 카드들', cat: 'mpart', lv: 2, kind: 'make',
    easy: '같은 꼴의 카드를 여러 장 늘어놓은 목록이에요. 화면이 좁으면 한 줄에 두 장, 넓으면 네 장처럼 저절로 맞춰져요.',
    pro: 'ul 과 li 로 묶으면 화면 낭독기가 ‘목록, 세 항목’ 이라고 먼저 알려 줘서, 얼마나 긴지 알고 들어요. 카드 하나하나는 떼어 놓아도 뜻이 통하니 article 이에요. 점을 없앤 목록은 사파리가 목록이라고 알리지 않아서 role="list" 를 적었어요. grid 는 같은 줄의 카드를 가장 긴 것에 맞춰 늘여요. 글의 길이가 달라도 아랫변이 나란해요.',
    tips: ['한 번에 열두 장씩 보여 주면 좋아요. 2, 3, 4, 6 으로 다 나누어떨어져서 웬만한 너비에서 마지막 줄이 꽉 차요.', '하나도 없을 때 보일 글도 만들어 둬요. 빈 목록만 남으면 덜 불러온 것처럼 보여요.'],
    code: `<h2>이번 주말, 어디로 갈까요?</h2>
<p>따뜻하게 입고 가기 좋은 곳을 골랐어요. 누르면 일정이 나와요.</p>
<ul class="places" role="list">
  <li>
    <article>
      <img src="weather.svg" alt="" width="120" height="90">
      <h3><a href="#">서울</a></h3>
      <p>맑음, 3도</p>
    </article>
  </li>
  <li>
    <article>
      <img src="mountain.svg" alt="" width="120" height="90">
      <h3><a href="#">강릉</a></h3>
      <p>눈, 영하 2도</p>
    </article>
  </li>
  <li>
    <article>
      <img src="night.svg" alt="" width="120" height="90">
      <h3><a href="#">부산</a></h3>
      <p>흐림, 9도</p>
    </article>
  </li>
</ul>`,
    css: `h2 {
  margin: 0;
  font-size: 20px;
}
.places {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.places article {
  position: relative;
  height: 100%;
  overflow: hidden;
  border: 1px solid #d5d9e0;
  border-radius: 12px;
}
.places img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
.places h3 {
  margin: 8px 12px 0;
  font-size: 17px;
}
.places a {
  color: inherit;
  text-decoration: none;
}
.places a::after {
  content: '';
  position: absolute;
  inset: 0;
}
.places article:hover { border-color: #3451c6; }
.places article:has(:focus-visible) {
  outline: 3px solid #b3400a;
}
.places p {
  margin: 0 12px 10px;
  font-size: 14px;
}`,
    see: ['ul', 'article', 'role-list', 'make-card', 'css:idea-card-grid', 'css:grid-auto-fill', 'js:make-load-more'],
    kw: '카드 리스트 카드 격자 상품 목록 갤러리 목록 썸네일 여러 개 배치 그리드 카드',
  },
  {
    id: 'make-profile-card', name: '프로필 카드', ko: '사진과 이름과 링크', cat: 'mpart', lv: 2, kind: 'make',
    easy: '사진과 이름, 한 줄 소개, 다른 곳으로 가는 링크를 담은 작은 명함이에요. 글쓴이를 소개하거나 모임 사람들을 보여 줄 때 써요.',
    pro: '사진 바로 아래에 이름이 있으니 alt 는 비워요. 채우면 같은 이름을 두 번 읽어요. 이름 없이 사진만 두는 자리라면 alt 에 이름을 적어요. rel="me" 는 이 링크가 같은 사람의 다른 계정이라는 표시예요. 사진은 비율이 제각각이라 object-fit: cover 로 채워요. 안 주면 동그라미 안에서 얼굴이 눌려 보여요.',
    tips: ['사진을 올리지 않은 사람도 있어요. 그때 보여 줄 그림이나, 이름의 첫 글자를 넣은 동그라미를 준비해 둬요.', '이름이 아주 길거나 소개가 없는 사람도 넣어서 봐요. 본보기에서만 예쁜 카드가 많아요.'],
    code: `<article class="me">
  <img src="night.svg" alt="" width="84" height="84">
  <h2>하늘</h2>
  <p>밤 기차를 타고 눈 오는 곳만 골라 다녀요.</p>
  <ul>
    <li><a href="#" rel="me">사진</a></li>
    <li><a href="#" rel="me">여행 글</a></li>
    <li><a href="mailto:haneul@example.com">메일</a></li>
  </ul>
</article>`,
    css: `.me {
  width: 270px;
  padding: 0 20px 20px;
  border-radius: 24px;
  background: linear-gradient(#a12a6b 0 56px, #fbeaf3 0);
  font-size: 16px;
  text-align: center;
}
.me img {
  margin-top: 12px;
  border: 5px solid #fbeaf3;
  border-radius: 50%;
  object-fit: cover;
}
.me h2 {
  margin: 0;
  font-size: 24px;
}
.me p { margin: 2px 0 14px; }
.me ul {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.me a {
  display: block;
  padding: 8px 16px;
  border-radius: 99px;
  background: #a12a6b;
  color: #fff;
  font-weight: 700;
  text-decoration: none;
}
.me a:hover { background: #7d1c51; }
.me a:focus-visible {
  outline: 3px solid #1d2130;
  outline-offset: 2px;
}`,
    see: ['rel-me', 'idea-alt-text', 'idea-special-links', 'css:object-fit', 'css:make-avatar', 'make-link-page'],
    kw: '프로필 만들기 자기소개 카드 명함 작성자 소개 팀원 소개 프사 동그란 사진 profile',
  },
  {
    id: 'make-video-card', name: '영상 칸', ko: '자막과 대본이 있는 영상', cat: 'mpart', lv: 2, kind: 'make',
    easy: '영상 하나를 제목, 길이와 함께 묶은 칸이에요. 틀기 전에는 대표 그림이 보이고, 한국어 자막이 처음부터 켜져요.',
    pro: 'preload="none" 은 누르기 전까지 영상을 받지 않아요. 목록에 여럿 늘어놓아도 데이터를 쓰지 않는 대신, 틀기 전에는 길이가 안 보여요. 그래서 길이를 글로 적었어요. 영상 속 말은 아래에 글로도 둬요. 소리를 켤 수 없는 곳에서 읽고, 찾기로도 찾아요. width 와 height 를 적고 CSS 로 height: auto 를 주면 그림이 뜨기 전에도 아래 글이 밀리지 않아요.',
    tips: ['영상 위에 세모 단추 그림을 따로 얹지 않아요. 브라우저의 단추와 겹치고, 눌러도 안 틀어질 때가 많아요.', 'crossorigin 은 자막이 다른 출처에 있을 때만 적어요. 이 실행 창이 그런 곳이라 적었어요. 그냥 두면 자막만 안 떠요.'],
    code: `<figure class="clip">
  <video src="jeju.mp4" poster="mountain.svg" width="320" height="200"
    controls playsinline preload="none" crossorigin>
    <track kind="captions" src="jeju-ko.vtt" srclang="ko" label="한국어"
      default>
  </video>
  <figcaption>
    <strong>제주 바다 해돋이</strong>
    6초, 한국어 자막
    <details>
      <summary>영상 속 말을 글로 보기</summary>
      <p>제주 바다 위로 해가 떠요. 오늘은 맑고 18도예요.</p>
    </details>
  </figcaption>
</figure>`,
    css: `.clip {
  width: 290px;
  margin: 0;
  overflow: hidden;
  border-radius: 18px;
  background: #15171f;
  color: #fff;
  font-size: 15px;
}
.clip video {
  display: block;
  width: 100%;
  height: auto;
}
.clip figcaption {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  padding: 10px 16px 12px;
  color: #c3c8d4;
  font-size: 13px;
}
.clip strong {
  color: #fff;
  font-size: 18px;
}
.clip details {
  width: 100%;
  margin-top: 8px;
  color: #fff;
  font-size: 15px;
}
.clip summary {
  color: #ffd65a;
  cursor: pointer;
}
.clip summary:focus-visible {
  outline: 3px solid #ffd65a;
  outline-offset: 2px;
}
.clip p { margin: 10px 0 4px; }`,
    see: ['video', 'track', 'attr-poster', 'attr-preload', 'attr-kind', 'figcaption', 'css:cue'],
    kw: '동영상 넣기 비디오 플레이어 유튜브처럼 썸네일 자막 달기 영상 설명 video',
  },
  {
    id: 'make-steps', name: '하는 차례', ko: '번호가 큰 안내', cat: 'mpart', lv: 2, kind: 'make',
    easy: '차례대로 따라 하면 되는 일을 번호와 함께 적은 안내예요. 번호를 크게 키워서 지금 몇 번째를 하는 중인지 바로 찾아요.',
    pro: '번호를 글로 적지 않았어요. ol 안의 li 는 list-item 이라는 카운터를 저절로 하나씩 올려요. 그 수를 ::before 의 counter(list-item) 으로 꺼내 크게 그렸어요. 가운데에 한 단계를 끼워도 저절로 다시 매겨지고, start="4" 를 적으면 4 부터 매겨요. li 에 display: flex 를 주면 목록 항목이 아니게 되어 번호가 모두 0 이에요. 그래서 li 는 그대로 두고 번호만 absolute 로 띄웠어요.',
    tips: ['한 단계에는 할 일 하나만 적어요. ‘고르고, 적고, 누르세요’ 는 셋으로 나눠요.', '크롬은 li 의 value 와 ol 의 reversed 를 이 번호에 아직 넣지 않아요. 그런 목록은 ::marker 의 글자를 키워서 써요.'],
    code: `<h2>배표 사는 법</h2>
<ol class="steps" role="list">
  <li>
    <h3>날짜를 골라요</h3>
    <p>주말 표는 두 주 전 아침에 열려요.</p>
  </li>
  <li>
    <h3>자리를 눌러요</h3>
    <p>파란 자리가 아직 빈자리예요.</p>
  </li>
  <li>
    <h3>돈을 내요</h3>
    <p>10분이 지나면 자리가 도로 풀려요.</p>
  </li>
</ol>`,
    css: `h2 {
  margin: 0 0 8px;
  font-size: 22px;
}
.steps {
  margin: 0;
  padding: 0;
  list-style: none;
}
.steps li {
  position: relative;
  min-height: 66px;
  padding-left: 72px;
}
.steps li::before {
  content: counter(list-item);
  position: absolute;
  left: 0;
  width: 56px;
  color: #c2460d;
  font: italic 900 64px/58px Georgia, serif;
  text-align: center;
}
.steps li + li { border-top: 2px solid #f3d3c2; }
.steps h3 {
  margin: 0;
  padding-top: 8px;
  font-size: 18px;
}
.steps p {
  margin: 0;
  color: #4a4f5e;
}`,
    see: ['ol', 'li', 'attr-reversed-start', 'css:fn-counter', 'css:make-number-heading', 'css:make-stepper'],
    kw: '순서 안내 단계별 설명 이용 방법 사용법 번호 크게 큰 숫자 목록 스텝 step',
  },
  {
    id: 'make-itinerary', name: '여행 일정표', ko: '날마다 시각과 할 일', cat: 'mpart', lv: 2, kind: 'make',
    easy: '며칠 동안 언제 무엇을 하는지 적은 일정표예요. 하루씩 나누고 시각을 앞에 세워서, 다음에 할 일을 금방 찾아요.',
    pro: '하루가 한 묶음이라 section 과 h3 로 나누고, 그날 할 일은 앞뒤가 있으니 ol 로 적어요. 09:00 처럼 적은 time 은 글이 그대로 기계가 읽는 꼴이에요. 그래서 datetime 을 안 적어도 돼요. ‘12월 24일 목요일’ 은 읽지 못하니 datetime="2026-12-24" 를 같이 적어요. 두 날은 flex: 1 1 150px 이라 폭이 모자라면 위아래로 놓여요.',
    tips: ['‘3시’ 라고만 적으면 새벽인지 낮인지 몰라요. 15:00 이나 ‘오후 3시’ 로 적어요.', '나라를 옮기는 날은 어느 곳의 시각인지 같이 적어요. 비행기 표의 도착 시각은 내리는 곳의 시각이에요.', '옮겨 가는 데 걸리는 시간도 한 줄로 넣어요. 빼고 짠 일정은 점심 무렵부터 밀려요.'],
    code: `<article class="plan">
  <h2>제주 1박 2일</h2>
  <section>
    <h3>
      첫째 날 <time datetime="2026-12-24">12월 24일 목요일</time>
    </h3>
    <ol>
      <li><time>09:00</time> 김포에서 출발</li>
      <li><time>12:00</time> 시장에서 점심</li>
      <li><time>15:00</time> 바닷길 걷기</li>
    </ol>
  </section>
  <section>
    <h3>
      둘째 날 <time datetime="2026-12-25">12월 25일 금요일</time>
    </h3>
    <ol>
      <li><time>10:00</time> 귤 따기</li>
      <li><time>14:00</time> 오름 오르기</li>
      <li><time>18:30</time> 돌아오기</li>
    </ol>
  </section>
</article>`,
    css: `.plan {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  width: min(340px, 100%);
  font-size: 15px;
}
.plan h2 {
  width: 100%;
  margin: 0;
  font-size: 22px;
}
.plan section { flex: 1 1 150px; }
.plan h3 {
  margin: 0 0 12px;
  padding: 8px 14px;
  border-radius: 10px;
  background: #2f6b45;
  color: #fff;
  font-size: 17px;
}
.plan h3 time {
  display: block;
  font-size: 13px;
  font-weight: 400;
}
.plan ol {
  margin: 0 0 0 8px;
  padding: 0;
  list-style: none;
}
.plan li {
  position: relative;
  padding: 0 0 8px 20px;
  border-left: 3px solid #a9cdb5;
  line-height: 1.4;
}
.plan li::before {
  content: '';
  position: absolute;
  top: 3px;
  left: -8px;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: #2f6b45;
}
.plan li time {
  display: block;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}`,
    see: ['time', 'attr-datetime', 'ol', 'section', 'make-timetable', 'css:make-timeline', 'make-travel-guide', 'make-schedule-list'],
    kw: '여행 계획표 스케줄 일정 짜기 타임라인 시간 순서 코스 짜기 여행 코스 itinerary',
  },
  {
    id: 'make-timetable', name: '시간표', ko: '요일과 시각이 만나는 표', cat: 'mpart', lv: 3, kind: 'make',
    easy: '요일은 위에, 시각은 왼쪽에 적은 시간표예요. 두 시간 이어지는 일은 칸 둘을 하나로 합쳐서 얼마나 긴지 눈에 보여요.',
    pro: '위의 th 에는 scope="col" 을, 왼쪽의 th 에는 scope="row" 를 적어요. 그러면 화면 낭독기가 칸마다 요일과 시각을 함께 읽어요. 두 시간짜리 칸은 rowspan="2" 로 늘리고, 다음 줄에서는 그 요일의 td 를 빼요. 11시 줄에 td 가 하나뿐인 까닭이에요. 점심은 사흘이 다 같아서 colspan="3" 으로 옆으로 합쳤어요. 칸 사이는 border-spacing 으로 벌려 조각처럼 보이게 해요.',
    tips: ['table-layout: fixed 를 주면 세 요일의 너비가 똑같아요. 안 주면 글이 긴 요일만 넓어져요.', '시작하는 때가 10분씩 다르면 표로 짜지 않아요. 빈 줄만 늘어나요. 하루씩 나눈 목록이 나아요.'],
    code: `<table class="time">
  <caption>겨울 캠프 시간표</caption>
  <tr>
    <th scope="col">시각</th>
    <th scope="col">금요일</th>
    <th scope="col">토요일</th>
    <th scope="col">일요일</th>
  </tr>
  <tr>
    <th scope="row">10시</th>
    <td class="out" rowspan="2">눈길 걷기</td>
    <td class="in">지도 읽기</td>
    <td class="in" rowspan="2">사진 고르기</td>
  </tr>
  <tr>
    <th scope="row">11시</th>
    <td class="out">썰매 타기</td>
  </tr>
  <tr>
    <th scope="row">12시</th>
    <td class="eat" colspan="3">점심</td>
  </tr>
  <tr>
    <th scope="row">13시</th>
    <td class="in">구름 그리기</td>
    <td class="out">연 날리기</td>
    <td class="out">집으로</td>
  </tr>
</table>`,
    css: `.time {
  width: min(340px, 100%);
  border-spacing: 4px;
  table-layout: fixed;
  font-size: 15px;
  text-align: center;
}
.time caption {
  padding-bottom: 4px;
  font-size: 20px;
  font-weight: 700;
}
.time th {
  padding: 6px 0;
  font-size: 14px;
}
.time td {
  padding: 8px 2px;
  border-radius: 8px;
  font-weight: 600;
}
.out { background: #bfe5cb; }
.in { background: #ffdf8f; }
.eat { background: #e3e6ee; }`,
    see: ['attr-rowspan', 'attr-colspan', 'attr-scope', 'idea-table-a11y', 'css:border-spacing', 'css:table-layout', 'make-calendar'],
    kw: '학교 시간표 수업 시간표 만들기 주간 계획표 칸 합치기 요일별 일정 timetable',
  },
  {
    id: 'make-calendar', name: '달력', ko: '한 달을 담은 표', cat: 'mpart', lv: 2, kind: 'make',
    easy: '한 달을 일곱 칸씩 나눠 보여 주는 달력이에요. 오늘은 동그라미로, 여행하는 날은 노란 띠로 칠해서 며칠 남았는지 보여요.',
    pro: '요일과 주가 만나는 자료라서 div 여럿보다 table 이 맞아요. 칸을 옮겨 다니면 화면 낭독기가 ‘목, 24’ 처럼 요일도 읽어 줘요. 1일이 화요일이라 앞의 두 칸은 colspan="2" 인 빈 칸 하나로 메웠어요. 오늘 칸에는 aria-current="date" 를 달고, 동그라미도 그 속성을 보고 그려요. 날짜를 눌러 고르는 달력은 화살표 키까지 맡아야 해서 JS 로 만들어요.',
    tips: ['한 주를 일요일로 시작하는 나라도, 월요일로 시작하는 나라도 있어요. 요일 줄을 빼지 않아요.', '색으로만 알린 것은 글로도 적어요. 노란 띠가 무슨 날인지 제목 곁에 적은 까닭이에요.'],
    code: `<table class="month">
  <caption>2026년 12월 <small>24일부터 26일까지 제주 여행</small></caption>
  <tr>
    <th scope="col">일</th><th scope="col">월</th><th scope="col">화</th>
    <th scope="col">수</th><th scope="col">목</th><th scope="col">금</th>
    <th scope="col">토</th>
  </tr>
  <tr>
    <td colspan="2"></td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td>
  </tr>
  <tr>
    <td>6</td><td>7</td><td>8</td><td>9</td>
    <td>10</td><td>11</td><td>12</td>
  </tr>
  <tr>
    <td>13</td><td>14</td><td>15</td><td aria-current="date">16</td>
    <td>17</td><td>18</td><td>19</td>
  </tr>
  <tr>
    <td>20</td><td>21</td><td>22</td><td>23</td>
    <td class="trip">24</td><td class="trip off">25</td><td class="trip">26</td>
  </tr>
  <tr>
    <td>27</td><td>28</td><td>29</td><td>30</td><td>31</td>
  </tr>
</table>`,
    css: `.month {
  width: 310px;
  border-collapse: collapse;
  table-layout: fixed;
  font-size: 16px;
  text-align: center;
}
.month caption {
  padding: 0 8px 4px;
  font-size: 20px;
  font-weight: 800;
  text-align: left;
}
.month small {
  margin-left: 6px;
  font-size: 13px;
  font-weight: 400;
}
.month th {
  padding: 2px 0;
  font-size: 13px;
}
.month td {
  height: 34px;
  padding: 0;
}
.month :is(th, td):first-child:not([colspan]),
.off { color: #a81a30; }
.month [aria-current] {
  background: radial-gradient(circle, #16205e 15px, #0000 16px);
  color: #fff;
  font-weight: 700;
}
.trip {
  background: #ffd65a content-box;
  box-shadow: inset 0 3px #fff, inset 0 -3px #fff;
  font-weight: 700;
}`,
    see: ['table', 'aria-current', 'attr-colspan', 'input-date', 'make-timetable', 'js:make-calendar', 'make-svg-calendar'],
    kw: '캘린더 만들기 월간 달력 날짜 표 일정 달력 이번 달 오늘 표시 calendar',
  },
  {
    id: 'make-price-table', name: '요금제 견주기', ko: '나란히 선 값 카드 셋', cat: 'mpart', lv: 3, kind: 'make', since: 2023,
    easy: '값이 다른 세 가지를 나란히 세워 고르게 하는 카드예요. 이름, 값, 단추가 같은 높이에 놓여서 눈을 옆으로만 옮기면 돼요.',
    pro: '되는 것이 하나뿐인 카드도 단추가 옆 카드와 한 줄에 맞아요. 카드가 grid-template-rows: subgrid 로 바깥 격자의 네 줄을 함께 쓰기 때문이에요. ‘가장 많이 골라요’ 는 HTML 에서 h3 뒤에 있고 CSS 로만 위에 올렸어요. 제목 앞에 적으면 제목에서 제목으로 건너뛰며 듣는 사람이 그 말을 놓쳐요. 단추에는 무엇을 사는지까지 적어요. ‘사기’ 만 셋이면 링크만 모아 볼 때 구별이 안 돼요.',
    tips: ['세금이 들어간 값인지, 다음 달에 저절로 또 내는지도 값 곁에 적어요. 마지막 화면에서 처음 알면 사려다 그만둬요.', '되는 것이 대여섯 줄을 넘으면 카드보다 표가 나아요. 카드끼리는 같은 줄을 찾기 어려워요.'],
    code: `<ul class="plans" role="list">
  <li>
    <h3>하루권</h3>
    <p>2,000원</p>
    <ul>
      <li>도시 1곳</li>
    </ul>
    <a href="#day">하루권 사기</a>
  </li>
  <li class="best">
    <h3>한 달권</h3>
    <em>가장 많이 골라요</em>
    <p>9,000원</p>
    <ul>
      <li>도시 5곳</li>
      <li>비 알림</li>
    </ul>
    <a href="#month">한 달권 사기</a>
  </li>
  <li>
    <h3>한 해권</h3>
    <p>60,000원</p>
    <ul>
      <li>온 도시</li>
      <li>비 알림</li>
      <li>길 안내</li>
    </ul>
    <a href="#year">한 해권 사기</a>
  </li>
</ul>`,
    css: `.plans {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  gap: 6px 8px;
  width: 340px;
  max-width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
}
.plans > li {
  position: relative;
  display: grid;
  grid-row: span 4;
  grid-template-rows: subgrid;
  margin-top: 14px;
  padding: 16px 9px 9px;
  border: 2px solid #0d5c63;
  border-radius: 14px;
}
.plans > .best {
  background: #0d5c63;
  color: #fff;
}
.best em {
  position: absolute;
  inset: -14px 0 auto;
  border-radius: 14px;
  background: #ff9f7d;
  color: #3a1206;
  font: 700 12px/26px system-ui;
  text-align: center;
}
.plans :is(h3, p) { margin: 0; }
.plans p {
  font: 800 19px/1.6 system-ui;
  letter-spacing: -1px;
}
.plans ul {
  padding-left: 16px;
  font-size: 13px;
  list-style: '✓ ';
}
.plans a {
  border-radius: 8px;
  background: #0d5c63;
  color: #fff;
  font: 700 14px/40px system-ui;
  text-align: center;
  text-decoration: none;
}
.plans .best a {
  background: #fff;
  color: #0d5c63;
}
.plans a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
.plans .best a:focus-visible { outline-color: #ff9f7d; }`,
    see: ['make-compare-table', 'make-card-list', 'css:subgrid', 'css:make-pricing', 'css:make-price-tag', 'css:grid-auto-fit'],
    kw: '가격표 요금 안내 플랜 비교 이용권 프라이싱 pricing 추천 요금제 세 칸 카드',
  },
  {
    id: 'make-compare-table', name: '견주는 표', ko: '되는 것과 안 되는 것', cat: 'mpart', lv: 2, kind: 'make',
    easy: '세 가지를 놓고 무엇이 되고 무엇이 안 되는지 견주는 표예요. 권하는 것은 세로 한 줄을 칠해서 눈이 먼저 가게 해요.',
    pro: '세로 한 줄을 통째로 칠하려고 colgroup 안의 col 하나에 배경을 줬어요. col 에는 배경, 너비, 테두리, visibility 만 들어요. 글자색이나 가운데 맞춤은 칸에 줘야 해요. 칸마다 ‘돼요’, ‘안 돼요’ 를 글로 적고 동그라미는 CSS 로 곁들였어요. 채운 것과 빈 것은 모양부터 달라서 색을 구별하지 못해도 읽혀요. th 마다 scope 가 있어서 화면 낭독기는 ‘비옷, 센 바람 버티기, 돼요’ 처럼 이어 읽어요.',
    tips: ['휴대폰보다 넓은 표는 overflow-x: auto 인 상자로 감싸요. 왼쪽 th 를 position: sticky 로 붙이면 옆으로 밀어도 줄 이름이 남아요.', '셋 다 ‘돼요’ 인 줄은 빼요. 고르는 데 도움이 안 되고 다른 점만 묻혀요.'],
    code: `<table class="vs">
  <caption>비 오는 날 무엇을 챙길까요</caption>
  <colgroup><col><col><col><col class="pick"></colgroup>
  <thead>
    <tr>
      <td></td>
      <th scope="col">접는 우산</th>
      <th scope="col">긴 우산</th>
      <th scope="col">비옷</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">가방에 넣기</th>
      <td class="yes">돼요</td>
      <td class="no">안 돼요</td>
      <td class="yes">돼요</td>
    </tr>
    <tr>
      <th scope="row">센 바람 버티기</th>
      <td class="no">안 돼요</td>
      <td class="yes">돼요</td>
      <td class="yes">돼요</td>
    </tr>
    <tr>
      <th scope="row">두 손 쓰기</th>
      <td class="no">안 돼요</td>
      <td class="no">안 돼요</td>
      <td class="yes">돼요</td>
    </tr>
  </tbody>
</table>`,
    css: `.vs {
  width: 340px;
  max-width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  text-align: center;
}
.vs caption {
  padding-bottom: 8px;
  font-size: 20px;
  font-weight: 800;
}
.vs .pick { background: #dbe7ff; }
.vs thead th {
  padding: 6px 0;
  font-size: 15px;
}
.vs tbody tr { border-top: 2px solid #c3cbe0; }
.vs tbody th {
  font-weight: 600;
  text-align: left;
}
.vs tbody td { padding: 7px 0 5px; }
.yes::before,
.no::before {
  content: '';
  display: block;
  box-sizing: border-box;
  width: 20px;
  height: 20px;
  margin: 0 auto;
  border: 4px solid #7d8496;
  border-radius: 50%;
}
.yes::before {
  border-color: #1a56d6;
  background: #1a56d6;
}
.yes {
  color: #1a46a8;
  font-weight: 700;
}
.no { color: #5b6070; }`,
    see: ['table', 'colgroup', 'attr-scope', 'idea-table-a11y', 'make-price-table', 'css:position-sticky', 'css:make-table'],
    kw: '비교표 장단점 표 기능 비교 제품 비교 되는 것 안 되는 것 세로줄 색칠 comparison',
  },
  {
    id: 'make-receipt', name: '영수증', ko: '줄마다 값, 끝에 합계', cat: 'mpart', lv: 2, kind: 'make',
    easy: '산 것과 값을 줄마다 적고 맨 아래에 합계를 둔 영수증이에요. 숫자를 오른쪽에 맞춰서 자릿수를 한눈에 견줘요.',
    pro: '합계 줄은 tfoot 에 둬요. 물건은 tbody 에만 있으니 줄을 더하거나 차례를 바꿔도 합계와 섞이지 않아요. ‘합계’ 는 이름이라 th 이고, colspan="2" 로 두 칸을 합쳐 값이 값 아래에 와요. tabular-nums 는 숫자의 너비를 모두 같게 해요. 그래서 오른쪽에 붙인 값끼리 천 자리와 쉼표가 위아래로 맞아요. 종이 끝의 톱니는 mask 에 conic-gradient 를 되풀이해 오려 냈어요.',
    tips: ['합계는 브라우저가 더해 주지 않아요. 서버나 JS 가 셈한 값을 적어요.', '물건과 값 사이를 점이나 빈칸 글자로 채워 줄을 맞추지 않아요. 글꼴이 바뀌면 다 어긋나요.'],
    code: `<article class="slip">
  <h2>바다 가게</h2>
  <p><time datetime="2026-12-24T14:20">2026.12.24 14:20</time></p>
  <table>
    <thead>
      <tr>
        <th scope="col">물건</th>
        <th scope="col">수</th>
        <th scope="col">값</th>
      </tr>
    </thead>
    <tbody>
      <tr><th scope="row">접는 우산</th><td>1</td><td>8,000</td></tr>
      <tr><th scope="row">물병</th><td>2</td><td>12,000</td></tr>
      <tr><th scope="row">종이 지도</th><td>1</td><td>3,500</td></tr>
    </tbody>
    <tfoot>
      <tr><th scope="row" colspan="2">합계</th><td>23,500원</td></tr>
    </tfoot>
  </table>
  <p>14일 안에 바꿀 수 있어요.</p>
</article>`,
    css: `.slip {
  box-sizing: border-box;
  width: 250px;
  padding: 14px 20px 20px;
  background: #f3e8cc;
  mask:
    conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg)
    50% / 12px 100%;
  font-size: 15px;
}
.slip h2 {
  margin: 0;
  font-size: 20px;
  line-height: 1.4;
  text-align: center;
}
.slip p {
  margin: 0;
  font-size: 13px;
  text-align: center;
}
.slip table {
  width: 100%;
  margin: 4px 0 6px;
  border-collapse: collapse;
  font-variant-numeric: tabular-nums;
}
.slip :is(th, td) {
  padding: 2px 0;
  font-weight: 400;
  text-align: right;
}
.slip :is(th, td):first-child { text-align: left; }
.slip thead th { border-bottom: 1px dashed #6b5d3c; }
.slip tfoot :is(th, td) {
  border-top: 3px double #6b5d3c;
  font-size: 18px;
  font-weight: 800;
}`,
    see: ['table', 'tfoot', 'attr-colspan', 'attr-scope', 'css:font-variant-numeric', 'css:fn-conic-gradient', 'css:make-zigzag', 'js:make-won'],
    kw: '계산서 주문 내역 결제 내역 합계 표 금액 오른쪽 정렬 톱니 종이 receipt 명세서',
  },
  {
    id: 'make-boarding-pass', name: '탑승권', ko: '이름과 값을 짝지은 표', cat: 'mpart', lv: 3, kind: 'make',
    easy: '떠나는 곳, 타는 때, 자리 같은 짧은 정보를 한 장에 모은 탑승권이에요. 서두르며 보는 것이라 공항과 자리를 크게 적어요.',
    pro: '‘자리’ 와 ‘12A’ 처럼 이름과 값이 짝인 글은 dl 로 적어요. dl 안에는 dt, dd 말고 div 도 넣을 수 있어서, 짝 하나를 div 로 묶어 격자의 한 칸으로 썼어요. 공항 두 곳만 grid-column: span 2 로 넓게 놓았어요. 푸른 바탕과 양옆의 반달은 그림 없이 background 세 겹으로 그렸어요. 막대 무늬는 꾸밈이라 ::after 에 그려서 화면 낭독기가 읽지 않아요.',
    tips: ['CSS 로 그린 막대는 기계가 읽지 못해요. 진짜 표에는 서버가 만든 QR 그림을 img 로 넣고, 번호를 글로도 적어요.', 'QR 둘레의 흰 여백을 줄이지 않아요. 무늬 네 칸만큼은 비어 있어야 기계가 잘 읽어요.'],
    code: `<article class="pass">
  <h2>탑승권</h2>
  <dl>
    <div class="city">
      <dt>떠나는 곳</dt>
      <dd>GMP <small>김포</small></dd>
    </div>
    <div class="city">
      <dt>내리는 곳</dt>
      <dd>CJU <small>제주</small></dd>
    </div>
    <div>
      <dt>날짜</dt>
      <dd><time datetime="2026-12-24">12월 24일</time></dd>
    </div>
    <div>
      <dt>타는 때</dt>
      <dd><time>08:30</time></dd>
    </div>
    <div>
      <dt>타는 곳</dt>
      <dd>7번</dd>
    </div>
    <div>
      <dt>자리</dt>
      <dd>12A</dd>
    </div>
  </dl>
</article>`,
    css: `.pass {
  box-sizing: border-box;
  width: min(330px, 100%);
  padding: 0 20px 16px;
  border-radius: 16px;
  background:
    radial-gradient(circle at 0 112px, #fff 9px, #0000 10px),
    radial-gradient(circle at 100% 112px, #fff 9px, #0000 10px),
    linear-gradient(#1b4bc4 112px, #dfe8ff 0);
}
.pass h2 {
  margin: 0;
  color: #fff;
  font-size: 14px;
  line-height: 36px;
}
.pass dl {
  display: grid;
  grid-template-columns: 1.3fr 1fr 1fr 0.9fr;
  margin: 0;
}
.pass dt { font-size: 12px; }
.pass dd {
  margin: 0;
  font-size: 17px;
  font-weight: 800;
  white-space: nowrap;
}
.pass .city {
  grid-column: span 2;
  height: 86px;
  color: #fff;
}
.pass .city dd { font: 800 42px/1.1 system-ui; }
.pass small { font-size: 17px; }
.pass::after {
  content: '';
  display: block;
  height: 34px;
  margin-top: 10px;
  background: repeating-linear-gradient(
    90deg, #14225c 0 3px, #0000 0 5px, #14225c 0 6px, #0000 0 10px
  );
}`,
    see: ['dl', 'dt', 'vs-ul-ol-dl', 'time', 'make-print-ticket', 'css:fn-radial-gradient', 'css:make-ticket'],
    kw: '비행기 표 항공권 티켓 만들기 승차권 입장권 좌석 번호 이름과 값 boarding pass',
  },
  {
    id: 'make-weather-card', name: '날씨 카드', ko: '큰 온도와 그림 하나', cat: 'mpart', lv: 2, kind: 'make',
    easy: '한 도시의 지금 날씨를 담은 카드예요. 온도는 아주 크게 적고 하늘은 그림으로 보여 줘서, 스쳐 보아도 무엇을 입을지 알아요.',
    pro: '그림은 HTML 안에 바로 적은 svg 예요. 도형 둘이면 되고 크게 키워도 흐려지지 않아요. 곁에 ‘구름 조금’ 이라는 글이 있어서 svg 에는 aria-hidden="true" 를 달았어요. 글 없이 그림만 둘 때는 거꾸로 role="img" 와 aria-label 로 이름을 줘요. 바로 적은 svg 에는 페이지의 CSS 가 닿아서, 밤이면 해의 색만 바꾸는 일도 돼요. img 로 부른 svg 는 그렇게 못 해요.',
    tips: ['언제 잰 값인지 꼭 적어요. 아침에 잰 온도를 지금인 줄 알고 옷을 골라요.', '영하는 -3 보다 ‘영하 3도’ 가 안전해요. 짧은 줄 하나는 눈으로도 귀로도 놓치기 쉬워요.'],
    code: `<article class="sky">
  <h2>제주</h2>
  <p><time datetime="2026-12-16T14:00">오후 2시</time>, 구름 조금</p>
  <svg viewBox="0 0 64 48" aria-hidden="true">
    <circle cx="44" cy="16" r="14" fill="#ffab00"/>
    <path d="M18 45a10 10 0 0 1 1-20 14 14 0 0 1 27-3 11.5 11.5 0 0 1 3 23z"
      fill="#fff"/>
  </svg>
  <p class="now">14<small>도</small></p>
  <dl>
    <div><dt>가장 높음</dt><dd>16도</dd></div>
    <div><dt>가장 낮음</dt><dd>9도</dd></div>
    <div><dt>비 올 확률</dt><dd>10%</dd></div>
  </dl>
</article>`,
    css: `.sky {
  display: grid;
  grid-template-columns: 1fr 130px;
  box-sizing: border-box;
  width: min(320px, 100%);
  padding: 16px 20px;
  border-radius: 24px;
  background: linear-gradient(160deg, #94cdfb, #ffedb8);
  color: #0f2f57;
}
.sky :is(h2, p, dl, dd) { margin: 0; }
.sky h2 {
  font-size: 22px;
  line-height: 1.3;
}
.sky svg {
  grid-area: 1 / 2 / 4;
  align-self: center;
}
.sky .now {
  font-size: 68px;
  font-weight: 800;
  line-height: 1.15;
}
.sky small { font-size: 24px; }
.sky dl {
  grid-column: 1 / -1;
  display: flex;
  justify-content: space-between;
  padding-top: 8px;
  border-top: 2px solid #0f2f5740;
}
.sky dt { font-size: 13px; }
.sky dd {
  font-size: 18px;
  font-weight: 700;
  line-height: 1.3;
}`,
    see: ['svg', 'svg-viewbox', 'svg-inline-vs-file', 'svg-a11y', 'aria-hidden', 'role-img', 'make-weather-page', 'js:make-weather'],
    kw: '날씨 위젯 기온 온도 표시 해 구름 아이콘 인라인 svg 오늘 날씨 weather card',
  },
  {
    id: 'make-packing-list', name: '짐 싸기 목록', ko: '체크하면 줄이 그어져요', cat: 'mpart', lv: 2, kind: 'make', since: 2023,
    easy: '챙길 물건을 적어 두고 하나씩 체크하는 목록이에요. 챙긴 것에는 줄이 그어지고, 몇 개를 챙겼는지도 맨 아래에 나와요.',
    pro: '개수는 JS 없이 CSS 카운터가 헤아려요. 상자마다 all 을 하나 올리고, 체크된 상자는 done 도 올려요. 맨 뒤의 ::after 가 두 수를 글로 적어요. 카운터는 문서 차례대로 헤아리니까 적는 자리가 상자들보다 뒤에 있어야 해요. label 이 상자를 감싸서 글자를 눌러도 체크돼요. 목록 전체의 이름은 fieldset 의 legend 가 맡아서, 화면 낭독기가 상자에 들어올 때 함께 읽어 줘요.',
    tips: ['상자를 display: none 으로 숨기고 새로 그리면 개수가 0 이 되고 Tab 으로도 못 가요. 상자는 남겨 둬요.', '다음 날 다시 열면 체크가 사라져 있어요. 남겨 두려면 JS 로 localStorage 에 적어요.', '체크한 것을 목록 끝으로 옮기지 않아요. 잘못 눌렀을 때 되돌릴 것을 찾아 헤매요.'],
    code: `<fieldset class="pack">
  <legend>제주 짐 싸기</legend>
  <ul role="list">
    <li><label><input type="checkbox" checked> 우산</label></li>
    <li><label><input type="checkbox" checked> 충전기</label></li>
    <li><label><input type="checkbox"> 물병</label></li>
    <li><label><input type="checkbox" checked> 지도</label></li>
    <li><label><input type="checkbox"> 모자</label></li>
    <li><label><input type="checkbox"> 양말</label></li>
  </ul>
</fieldset>`,
    css: `.pack {
  counter-reset: all done;
  width: min(320px, 100%);
  box-sizing: border-box;
  margin: 0;
  padding: 0 18px 12px;
  border: 0;
  border-top: 14px solid #e8590c;
  border-radius: 8px;
  background: #fff0a6;
}
.pack legend {
  float: left;
  width: 100%;
  padding: 8px 0 4px;
  font-size: 20px;
  font-weight: 800;
}
.pack ul {
  clear: both;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.pack li { border-bottom: 1px solid #a98a12; }
.pack label {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 40px;
  font-size: 17px;
}
.pack input {
  counter-increment: all;
  width: 20px;
  height: 20px;
  margin: 0;
  accent-color: #b3400a;
}
.pack :checked { counter-increment: all done; }
.pack label:has(:checked) {
  color: #6b5a14;
  text-decoration: line-through 2px;
}
.pack::after {
  content: counter(all) '개 가운데 ' counter(done) '개를 챙겼어요';
  display: block;
  padding-top: 10px;
  font-weight: 700;
}`,
    see: ['input-checkbox', 'fieldset', 'legend', 'css:counter-increment', 'css:checked', 'css:has', 'js:local-storage', 'js:make-todo'],
    kw: '체크리스트 준비물 여행 가방 챙길 것 할 일 목록 체크 상자 개수 세기 줄 긋기 checklist',
  },
  {
    id: 'make-tag-list', name: '꼬리표 목록', ko: '글에 딸린 낱말 링크', cat: 'mpart', lv: 2, kind: 'make',
    easy: '글에 딸린 낱말을 링크로 모아 둔 목록이에요. 누르면 같은 낱말이 붙은 글을 모아 보여 주는 쪽으로 가요.',
    pro: 'rel="tag" 는 링크가 가리키는 낱말이 이 글의 꼬리표라는 뜻이에요. 보이는 모습은 그대로이고 기계만 읽어요. 앞의 # 은 CSS 로 붙이고, 빗금 뒤에 빈 글을 적어 화면 낭독기가 읽지 않게 했어요. HTML 에 적으면 낱말마다 그 기호를 먼저 들어요. content 를 두 번 적은 것은 빗금을 모르는 옛 브라우저를 위해서예요. 모르는 줄은 버리고 앞줄을 써요. 짐표의 구멍은 radial-gradient 로 그렸어요.',
    tips: ['사이트 전체에서 많이 쓰는 낱말을 모아 둔 곳에는 rel="tag" 를 적지 않아요. 지금 보는 글의 꼬리표라는 뜻이라서요.', '같은 뜻의 낱말은 하나로 정해 둬요. ‘바다’ 와 ‘해변’ 이 따로 있으면 글이 반씩 나뉘어요.'],
    code: `<h2 id="tag-name">이 글의 꼬리표</h2>
<ul class="tags" role="list" aria-labelledby="tag-name">
  <li><a href="#jeju" rel="tag">제주</a></li>
  <li><a href="#sea" rel="tag">겨울 바다</a></li>
  <li><a href="#oreum" rel="tag">오름</a></li>
  <li><a href="#walk" rel="tag">걷기 좋은 길</a></li>
  <li><a href="#clear" rel="tag">맑은 날</a></li>
  <li><a href="#ship" rel="tag">배</a></li>
  <li><a href="#alone" rel="tag">혼자 가기</a></li>
  <li><a href="#photo" rel="tag">사진</a></li>
</ul>`,
    css: `h2 {
  margin: 0 0 10px;
  font-size: 20px;
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.tags a {
  display: block;
  padding: 0 16px 0 30px;
  border-radius: 20px 8px 8px 20px;
  background:
    radial-gradient(circle at 16px, #fff 5px, #0000 5.5px),
    var(--color, #bfe3ff);
  color: #1b1d22;
  font-weight: 700;
  line-height: 42px;
  text-decoration: none;
}
.tags li:nth-child(3n + 1) { --color: #ffc2ae; }
.tags li:nth-child(3n + 2) { --color: #ffe27a; }
.tags a::before {
  content: '#';
  content: '#' / '';
}
.tags a:hover { text-decoration: underline; }
.tags a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}`,
    see: ['attr-rel', 'aria-labelledby', 'make-card-list', 'css:make-chip', 'css:content', 'css:flex-wrap'],
    kw: '해시태그 태그 목록 태그 클라우드 키워드 링크 짐표 칩 tag hashtag 모아 보기',
  },
  {
    id: 'make-comments', name: '댓글', ko: '답글을 품은 글', cat: 'mpart', lv: 3, kind: 'make',
    easy: '글 아래에 달린 댓글과 답글이에요. 이름과 쓴 때를 같이 적고, 답글은 안으로 들여서 누구에게 한 말인지 보여 줘요.',
    pro: '댓글 하나는 떼어 놓아도 쓴 사람과 때와 내용을 갖춘 글이라 article 이에요. 답글은 그 댓글의 article 안에 넣어요. 들여쓰기로만 보이던 사이가 구조로도 남아요. 시각에는 그 댓글로 바로 가는 링크를 걸어서, 댓글 하나의 주소를 복사해 보낼 수 있어요. ‘어제’ 는 내일이면 틀린 말이 되니 datetime 에 진짜 날짜와 시각을 적어요. 동그란 얼굴은 data-face 의 글자를 attr() 로 꺼내 그렸어요.',
    tips: ['남이 쓴 댓글을 innerHTML 로 끼우면 그 속의 코드까지 돌 수 있어요. textContent 로 글자만 넣어요.', '답글의 답글을 끝없이 들이면 휴대폰에서 글이 실처럼 가늘어져요. 두 단까지만 들여요.', '댓글 속 링크에는 rel="ugc" 를 붙여요. 사이트가 권하는 링크가 아니라고 검색 사이트에 알려요.'],
    code: `<section class="talk">
  <h2>댓글 3개</h2>
  <article id="c1" data-face="가">
    <h3>가람</h3>
    <a href="#c1">
      <time datetime="2026-12-15T21:10">어제 21:10</time>
    </a>
    <p>강릉은 눈이 왔어요. 장화를 챙기세요.</p>
    <article id="c2" data-face="나">
      <h4>나래</h4>
      <a href="#c2">
        <time datetime="2026-12-16T08:02">오늘 08:02</time>
      </a>
      <p>고마워요. 장화도 넣을게요.</p>
    </article>
  </article>
  <article id="c3" data-face="여">
    <h3>여름</h3>
    <a href="#c3">
      <time datetime="2026-12-16T09:30">오늘 09:30</time>
    </a>
    <p>부산은 아직 맑아요.</p>
  </article>
</section>`,
    css: `.talk {
  width: 320px;
  max-width: 100%;
}
.talk h2 {
  margin: 0;
  font-size: 20px;
}
.talk article {
  position: relative;
  margin-top: 8px;
  padding-left: 48px;
}
.talk article::before {
  content: attr(data-face);
  content: attr(data-face) / '';
  position: absolute;
  top: 4px;
  left: 0;
  width: 38px;
  border-radius: 50%;
  background: #0b7a75;
  color: #fff;
  font-weight: 700;
  line-height: 38px;
  text-align: center;
}
.talk article article::before { background: #c2460d; }
#c3::before { background: #6a3fc8; }
.talk :is(h3, h4) {
  display: inline;
  margin-right: 6px;
  font-size: 15px;
}
.talk a {
  color: #5b6070;
  font-size: 13px;
}
.talk p { margin: 0; }
.talk article:target > p { background: #fff0a6; }`,
    see: ['article', 'vs-article-section', 'time', 'rel-ugc-sponsored', 'css:fn-attr', 'css:make-avatar', 'js:make-time-ago', 'js:make-escape-html'],
    kw: '댓글 창 답글 대댓글 리플 코멘트 게시판 댓글 목록 comment reply',
  },
  {
    id: 'make-review', name: '후기', ko: '옮겨 온 말과 별점', cat: 'mpart', lv: 2, kind: 'make',
    easy: '다녀온 사람의 말과 별점을 함께 보여 주는 후기예요. 큰따옴표를 붙여서 사이트가 하는 말이 아니라 옮겨 온 말임을 알려요.',
    pro: '옮겨 온 말만 blockquote 안에 두고, 누가 언제 한 말인지는 밖의 figcaption 에 적어요. blockquote 안의 글은 모두 그 사람이 한 말로 읽히기 때문이에요. 별 다섯 개는 그냥 두면 화면 낭독기가 별 이름을 다섯 번 읽어요. 그래서 role="img" 로 그림 하나처럼 묶고 aria-label 에 점수를 말로 적었어요. 큰따옴표는 ::before 에 있어서 글을 복사해도 따라오지 않아요.',
    tips: ['빈 별은 색만 흐리게 하지 않고 ☆ 처럼 속이 빈 모양을 써요. 흑백으로 찍어도, 햇빛 아래에서도 구별돼요.', '길어서 줄일 때는 뺀 자리에 말줄임표를 적어요. 말을 고쳐 놓고 따옴표를 붙이면 안 돼요.', '몇 사람이 매긴 점수인지도 같이 적어요. 한 사람의 5점과 천 사람의 4.5점은 달라요.'],
    code: `<figure class="review">
  <p class="stars" role="img" aria-label="별 다섯 개 가운데 네 개">★★★★☆</p>
  <blockquote>
    <p>창을 여니 바로 바다예요. 파도 소리에 잠이 깼어요.
    방이 조금 추워서 별 하나를 뺐어요.</p>
  </blockquote>
  <figcaption>
    여름, <time datetime="2026-11-20">11월 20일</time>에 묵었어요
  </figcaption>
</figure>`,
    css: `.review {
  position: relative;
  box-sizing: border-box;
  width: 340px;
  max-width: 100%;
  margin: 0;
  padding: 20px 22px 18px 84px;
  border-radius: 6px 32px;
  background: #ffe9c7;
}
.review blockquote {
  margin: 6px 0 10px;
  font: 600 18px/1.6 serif;
}
.review blockquote p { margin: 0; }
.review blockquote::before {
  content: '“';
  position: absolute;
  top: 8px;
  left: 16px;
  color: #d9480f;
  font: 900 120px/1 Georgia, serif;
}
.stars {
  margin: 0;
  color: #b3400a;
  font-size: 24px;
  line-height: 1.2;
  letter-spacing: 2px;
}
.review figcaption {
  color: #5a4423;
  font-size: 14px;
}`,
    see: ['blockquote', 'vs-quote', 'figcaption', 'role-img', 'aria-label', 'char-star', 'css:make-quote-mark', 'css:make-rating'],
    kw: '리뷰 별점 평점 이용 후기 손님 말 추천사 인용 카드 testimonial review',
  },
  {
    id: 'make-toc', name: '글 차례', ko: '누르면 그 제목으로', cat: 'mpart', lv: 2, kind: 'make',
    easy: '긴 글 앞에 두는 차례예요. 제목을 누르면 그 자리로 바로 내려가고, 읽기 전에 무엇을 다루는 글인지도 미리 보여요.',
    pro: '속 차례는 li 안에 ol 을 한 번 더 넣어 만들어요. ‘1.2’ 는 counters(toc, ".") 가 바깥 번호와 속 번호를 점으로 이어 적은 것이라, 하나를 끼워도 저절로 다시 매겨져요. 링크는 제목의 id 를 가리켜요. 누르면 주소 끝에 #rain 이 붙고, 그 주소를 남에게 보내면 그 자리부터 열려요. 찾아간 제목은 :target 으로 칠해서 어디에 닿았는지 보여 줘요.',
    tips: ['id 를 part-3 처럼 번호로 짓지 않아요. 앞에 하나를 끼우면 남에게 보낸 링크가 엉뚱한 곳을 가리켜요.', '화면 위에 머리가 붙어 있으면 찾아간 제목이 그 밑에 숨어요. 제목에 scroll-margin-top 을 머리 높이만큼 줘요.'],
    code: `<nav class="toc" aria-labelledby="toc-name">
  <h2 id="toc-name">이 글의 차례</h2>
  <ol>
    <li>
      <a href="#bag">짐 싸기</a>
      <ol>
        <li><a href="#rain">비가 올 때</a></li>
        <li><a href="#snow">눈이 올 때</a></li>
      </ol>
    </li>
    <li><a href="#road">가는 길</a></li>
    <li><a href="#home">돌아와서</a></li>
  </ol>
</nav>
<h2 id="bag">짐 싸기</h2>
<p>가방은 하나만 들어요.</p>
<h3 id="rain">비가 올 때</h3>
<p>접는 우산과 마른 양말을 챙겨요.</p>
<h3 id="snow">눈이 올 때</h3>
<p>바닥이 거친 신을 신어요.</p>
<h2 id="road">가는 길</h2>
<p>두 시간 걸려요.</p>
<h2 id="home">돌아와서</h2>
<p>젖은 우산을 펴서 말려요.</p>`,
    view: `<nav class="toc">
  <h2>이 글의 차례</h2>
  <ol>
    <li>
      <a href="#bag">짐 싸기</a>
      <ol>
        <li><a href="#rain">비가 올 때</a></li>
        <li><a href="#snow">눈이 올 때</a></li>
      </ol>
    </li>
    <li><a href="#road">가는 길</a></li>
    <li><a href="#home">돌아와서</a></li>
  </ol>
</nav>`,
    css: `.toc {
  width: 280px;
  max-width: 100%;
  border-top: 8px solid #1b1d22;
  border-bottom: 2px solid #1b1d22;
}
.toc h2 {
  margin: 0;
  padding: 8px 0 4px;
  font-size: 20px;
}
.toc ol {
  counter-reset: toc;
  margin: 0;
  padding: 0;
  list-style: none;
}
.toc ol ol { padding-left: 24px; }
.toc li { counter-increment: toc; }
.toc li::before {
  content: counters(toc, '.');
  display: inline-block;
  min-width: 24px;
  margin-right: 4px;
  color: #b3400a;
  font-weight: 800;
}
.toc a {
  display: inline-block;
  color: inherit;
  font-size: 17px;
  line-height: 40px;
}
.toc ol ol a { font-size: 15px; }
.toc a:focus-visible { outline: 3px solid #b3400a; }
:target {
  scroll-margin-top: 16px;
  background: #ffe27a;
}`,
    see: ['idea-fragment-links', 'attr-href', 'ol', 'nav', 'css:fn-counter', 'css:target', 'css:scroll-margin', 'js:make-scroll-spy'],
    kw: '목차 만들기 바로가기 책갈피 앵커 링크 table of contents toc 번호 매기기 제목 링크',
  },
  {
    id: 'make-footnote', name: '각주', ko: '갔다가 되돌아오는 풀이', cat: 'mpart', lv: 3, kind: 'make',
    easy: '본문에 작은 번호를 달고 풀이는 글 아래에 모아 두는 각주예요. 번호를 누르면 풀이로 가고, 읽은 뒤에는 보던 자리로 돌아와요.',
    pro: '본문의 번호에는 id="ref-1", 풀이에는 id="note-1" 을 적고 서로를 가리키는 링크를 걸어요. role="doc-noteref" 는 각주로 가는 링크, doc-backlink 는 되돌아가는 링크라고 화면 낭독기에 알려요. 이 이름을 모르는 낭독기는 그냥 링크로 읽으니 잃을 것이 없어요. sup 은 글자를 위로 올리면서 그 줄만 벌려 놓아요. line-height: 0 을 주면 다른 줄과 사이가 같아져요.',
    tips: ['한두 낱말짜리 풀이는 괄호로 본문에 적어요. 오가는 것보다 빨라요.', '같은 풀이를 두 곳에서 부르면 되돌아갈 곳도 둘이에요. id 를 ref-1a, ref-1b 로 나누고 돌아가는 링크도 둘을 둬요.', '숫자 하나는 손가락보다 훨씬 작아요. 링크에 padding 을 줘서 누르는 자리를 넓혀요.'],
    code: `<article class="book">
  <p>
    아침에는 오름<sup><a href="#note-1" id="ref-1"
      role="doc-noteref">1</a></sup>에 올라 해를 보고, 낮에는
    올레<sup><a href="#note-2" id="ref-2"
      role="doc-noteref">2</a></sup>를 따라 마을을 걸었어요.
  </p>
  <section role="doc-endnotes" aria-label="각주">
    <ol>
      <li id="note-1">
        작은 화산을 이르는 제주 말이에요.
        <a href="#ref-1" role="doc-backlink">본문으로</a>
      </li>
      <li id="note-2">
        큰길에서 집까지 가는 좁은 길이에요.
        <a href="#ref-2" role="doc-backlink">본문으로</a>
      </li>
    </ol>
  </section>
</article>`,
    css: `.book {
  box-sizing: border-box;
  width: 340px;
  max-width: 100%;
  padding: 18px 22px 14px;
  border: 1px solid #d8ccb0;
  box-shadow: 5px 5px #e9dfc7;
  background: #fffaf0;
  font: 18px/1.7 serif;
}
.book p { margin: 0 0 14px; }
.book sup { line-height: 0; }
.book sup a {
  padding: 8px 3px;
  color: #b3400a;
  font: 800 15px system-ui;
}
.book ol {
  margin: 0;
  padding: 10px 0 0 18px;
  border-top: 2px solid #1b1d22;
  font: 14px/1.8 system-ui;
}
.book li a {
  color: #b3400a;
  white-space: nowrap;
}
.book :target { background: #ffe27a; }`,
    see: ['sup', 'idea-fragment-links', 'attr-href', 'make-toc', 'css:line-height', 'css:vertical-align', 'css:target'],
    kw: '주석 달기 미주 참고 문헌 출처 표시 작은 숫자 위첨자 되돌아가기 footnote endnote',
  },
  {
    id: 'make-footer', name: '사이트 꼬리', ko: '연락처와 링크 묶음', cat: 'mpart', lv: 2, kind: 'make',
    easy: '사이트의 모든 쪽 맨 아래에 똑같이 두는 부분이에요. 연락할 곳과 자주 찾는 링크를 모아서, 길을 잃은 사람이 여기서 다시 찾아요.',
    pro: 'body 바로 아래의 footer 는 화면 낭독기에서 사이트 정보 구역이 되어 한 번에 건너올 수 있어요. article 안의 footer 는 그 글의 꼬리일 뿐이라 구역이 되지 않아요. 연락할 곳은 address 에, 저작권처럼 덧붙이는 글은 small 에 적어요. 링크 묶음 둘은 nav 이고 이름은 저마다의 h2 에서 빌려 와요. #top 은 그런 id 가 없어도 맨 위로 가요. 표준이 정해 둔 이름이에요.',
    tips: ['우리나라에서는 개인정보 처리방침을 다른 링크와 구별되게 보여야 해요. 크기나 색, 굵기를 달리해서 눈에 띄게 적어요.', '저작권 연도는 해마다 고치다 빠뜨리기 쉬워요. 처음 낸 해만 적어도 돼요.'],
    code: `<footer class="foot">
  <address>
    <strong>여행 수첩</strong>
    서울 어느 길 12
    <a href="mailto:hello@example.com">hello@example.com</a>
  </address>
  <nav aria-labelledby="foot-trip">
    <h2 id="foot-trip">여행</h2>
    <ul>
      <li><a href="#city">도시</a></li>
      <li><a href="#sky">날씨</a></li>
      <li><a href="#bag">짐 싸기</a></li>
    </ul>
  </nav>
  <nav aria-labelledby="foot-help">
    <h2 id="foot-help">도움</h2>
    <ul>
      <li><a href="#faq">자주 묻는 것</a></li>
      <li><a href="#terms">이용 약관</a></li>
      <li><a href="#privacy"><b>개인정보 처리방침</b></a></li>
    </ul>
  </nav>
  <p>
    <small>© 2026 여행 수첩</small>
    <a href="#top">맨 위로</a>
  </p>
</footer>`,
    css: `.foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0 12px;
  box-sizing: border-box;
  width: 420px;
  max-width: 100%;
  padding: 18px 18px 8px;
  background: #14181f;
  color: #c9d0dc;
  font-size: 13px;
}
.foot address { font-style: normal; }
.foot strong {
  display: block;
  color: #fff;
  font-size: 20px;
}
.foot h2 {
  margin: 0;
  color: #7fd6c2;
  font-size: 14px;
}
.foot ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
.foot a {
  display: block;
  color: #fff;
  line-height: 40px;
  text-decoration: none;
}
.foot a:hover { text-decoration: underline; }
.foot a:focus-visible { outline: 3px solid #7fd6c2; }
.foot p {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin: 6px 0 0;
  border-top: 1px solid #3c4553;
}`,
    see: ['footer', 'address', 'small', 'nav', 'idea-landmarks', 'make-nav', 'css:idea-sticky-footer', 'js:make-back-to-top'],
    kw: '푸터 만들기 바닥글 하단 메뉴 저작권 표시 연락처 주소 맨 위로 사이트 정보 footer',
  },
] satisfies HtmlEntry[]

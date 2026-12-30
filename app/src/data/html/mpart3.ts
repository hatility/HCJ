// 만들기 · 조각 (셋째 묶음): 안내판과 표, 게시판, 찾은 결과처럼 정보를 늘어놓는 조각들
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'make-video-embed', name: '영상 자리', ko: '펼치면 그때 받는 영상', cat: 'mpart', lv: 2, kind: 'make',
    easy: '처음에는 사진과 재생 단추만 보이고, 누르면 그제야 영상이 나오는 자리예요. 영상을 안 볼 사람은 무거운 재생기를 받지 않아도 돼요.',
    pro: '접힌 details 안에 loading="lazy" 를 적은 iframe 을 넣었어요. 접혀 있는 동안에는 화면에 없는 것으로 쳐서 영상 사이트에 아무것도 달라고 하지 않아요. lazy 를 빼면 접혀 있어도 페이지가 열릴 때 바로 받아요. 펼치면 사진은 숨고 제목만 남아 접는 줄이 돼요. src 에는 영상 사이트의 퍼가기 주소를 적어요. 사진은 꾸밈이라 alt 를 비우고, 무슨 영상인지는 제목과 iframe 의 title 이 말해요.',
    tips: ['접어도 영상은 멈추지 않고 소리가 계속 나요. 보던 영상은 멈춘 뒤에 접어요.', '펼친 뒤에 재생 단추를 한 번 더 눌러야 해요. 한 번에 틀려면 자동 재생 주소와 allow="autoplay" 를 함께 적어요.', '길이를 누르기 전에 보이게 적어요. 볼지 말지를 그것으로 정하는 사람이 많아요.'],
    code: `<details class="film">
  <summary>
    <img src="night.svg" width="100" height="140" alt="">
    <strong>제주의 새벽 바다 <small>영상, 6초</small></strong>
  </summary>
  <iframe src="jeju.mp4" title="제주의 새벽 바다 영상"
    loading="lazy" allow="fullscreen"></iframe>
</details>`,
    css: `.film {
  width: 320px;
  max-width: 100%;
  overflow: hidden;
  border-radius: 16px;
  background: #0f1738;
  color: #fff;
}
.film summary {
  display: grid;
  align-items: center;
  cursor: pointer;
}
.film img,
.film summary::before,
.film summary::after { grid-area: 1 / 1; }
.film img {
  width: 100%;
  height: 160px;
  object-fit: cover;
  object-position: top;
}
.film summary::before {
  content: '';
  z-index: 1;
  width: 76px;
  height: 76px;
  margin-left: 40px;
  border-radius: 50%;
  background: #ffd65a;
}
.film summary::after {
  content: '';
  z-index: 1;
  width: 26px;
  height: 32px;
  margin-left: 69px;
  background: #0f1738;
  clip-path: polygon(0 0, 100% 50%, 0 100%);
}
.film strong {
  padding: 8px 16px 10px;
  font-size: 18px;
}
.film small { font-weight: 400; }
.film[open] img,
.film[open] summary::before,
.film[open] summary::after { display: none; }
.film iframe {
  display: block;
  width: 100%;
  height: 200px;
  border: 0;
}
.film summary:focus-visible {
  outline: 4px solid #ffd65a;
  outline-offset: -4px;
}`,
    see: ['details', 'iframe', 'attr-loading', 'idea-embed-video', 'why-youtube-embed', 'make-video-card', 'css:clip-path', 'js:find-video-id'],
    kw: '유튜브 가볍게 넣기 썸네일 누르면 재생 늦게 불러오기 지연 로딩 lazy iframe 동영상 embed 페이지 느림',
  },
  {
    id: 'make-weather-week', name: '닷새 날씨', ko: '온도를 막대로 견주기', cat: 'mpart', lv: 3, kind: 'make',
    easy: '날마다 가장 낮은 온도와 높은 온도를 막대로 그린 날씨예요. 막대가 오른쪽에 있으면 따뜻하고, 길면 아침과 낮의 차이가 커요.',
    pro: '막대는 svg 의 line 하나예요. viewBox="-4 -1 20 2" 라고 적어서 영하 4도부터 영상 16도까지를 자의 눈금으로 삼았어요. 그래서 x1 과 x2 에 온도를 그대로 적으면 돼요. 몇 픽셀인지 셈할 일도, 막대마다 CSS 를 적을 일도 없어요. 온도는 글로도 있으니 svg 는 aria-hidden="true" 로 숨겨요. 하루가 한 문장처럼 읽히면 되는 자료라 ol 로 적었어요.',
    tips: ['날마다 눈금을 다르게 잡지 않아요. 같은 자로 재야 어느 날이 더 추운지 막대만 보고 알아요.', '한파나 폭염이 와도 막대가 잘리지 않게 눈금의 양 끝을 넉넉히 잡아요.'],
    code: `<h2 class="week-name">제주 <small>날마다 낮은 온도와 높은 온도</small></h2>
<ol class="week">
  <li>
    <time datetime="2026-12-24">목</time> 비 <span>6도</span>
    <svg viewBox="-4 -1 20 2" aria-hidden="true"><line x1="6" x2="10"/></svg>
    <span>10도</span>
  </li>
  <li>
    <time datetime="2026-12-25">금</time> 흐림 <span>3도</span>
    <svg viewBox="-4 -1 20 2" aria-hidden="true"><line x1="3" x2="8"/></svg>
    <span>8도</span>
  </li>
  <li>
    <time datetime="2026-12-26">토</time> 눈 <span>영하 2도</span>
    <svg viewBox="-4 -1 20 2" aria-hidden="true"><line x1="-2" x2="3"/></svg>
    <span>3도</span>
  </li>
  <li>
    <time datetime="2026-12-27">일</time> 맑음 <span>0도</span>
    <svg viewBox="-4 -1 20 2" aria-hidden="true"><line x1="0" x2="9"/></svg>
    <span>9도</span>
  </li>
  <li>
    <time datetime="2026-12-28">월</time> 맑음 <span>5도</span>
    <svg viewBox="-4 -1 20 2" aria-hidden="true"><line x1="5" x2="14"/></svg>
    <span>14도</span>
  </li>
</ol>`,
    css: `.week-name {
  margin: 0 0 8px;
  font-size: 24px;
  line-height: 1.3;
}
.week-name small {
  font-size: 14px;
  font-weight: 400;
}
.week {
  width: 330px;
  max-width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 16px;
}
.week li {
  display: grid;
  grid-template-columns: 28px 40px 62px 1fr 40px;
  gap: 8px;
  align-items: center;
  padding: 7px 0;
  border-top: 1px solid #c5ccd8;
}
.week time { font-weight: 800; }
.week span { text-align: right; }
.week svg {
  width: 100%;
  border-radius: 9px;
  background: linear-gradient(90deg, #2f7bea, #9bd3c4 45%, #ff9a3d);
}
.week line {
  stroke: #1b1d22;
  stroke-width: 0.9;
  stroke-linecap: round;
}`,
    see: ['svg', 'svg-viewbox', 'svg-line', 'ol', 'time', 'make-weather-card', 'make-weather-page', 'js:make-weather'],
    kw: '주간 날씨 일주일 날씨 예보 최저 최고 기온 막대 그래프 온도 범위 weekly weather forecast',
  },
  {
    id: 'make-glossary', name: '낱말 풀이', ko: '이름과 뜻을 짝지은 목록', cat: 'mpart', lv: 2, kind: 'make',
    easy: '어려운 낱말과 그 뜻을 사전처럼 모아 둔 목록이에요. 본문의 낱말에 링크를 걸어 두면, 모르는 사람만 눌러서 뜻을 보고 와요.',
    pro: '같은 뜻의 이름이 둘이면 dt 를 두 번 적고 뜻은 dd 하나에 적어요. 찾아오는 사람이 어느 말로 알고 있든 만나요. 짝을 div 로 묶으면서 거기에 id 를 달았어요. 본문에서 #oreum 으로 찾아오면 :target 이 그 칸을 칠해 줘요. dl 안에서 짝을 묶을 수 있는 태그는 div 뿐이에요. 왼쪽의 첫소리는 data-first 의 글자를 CSS 가 꺼내 그린 것이고, content 끝에 / 와 빈 글을 적어서 화면 낭독기는 읽지 않아요.',
    tips: ['낱말을 풀면서 또 모르는 낱말을 쓰지 않아요. 풀이를 읽으려고 사전을 한 번 더 찾게 돼요.', '본문에서는 그 낱말이 처음 나온 곳에만 링크를 걸어요. 나올 때마다 걸면 글이 온통 밑줄이에요.'],
    code: `<section class="words" aria-labelledby="words-name">
  <h2 id="words-name">여행 낱말 풀이</h2>
  <dl>
    <div id="oreum" data-first="ㅇ">
      <dt><dfn>오름</dfn></dt>
      <dd>작은 화산을 이르는 제주 말이에요.</dd>
    </div>
    <div id="feel" data-first="ㅊ">
      <dt><dfn>체감 온도</dfn></dt>
      <dd>몸이 느끼는 추위와 더위예요.</dd>
    </div>
    <div id="transfer" data-first="ㅎ">
      <dt><dfn>환승</dfn></dt>
      <dt><dfn>갈아타기</dfn></dt>
      <dd>내려서 다른 것을 타요.</dd>
    </div>
  </dl>
</section>`,
    css: `.words {
  box-sizing: border-box;
  width: 340px;
  max-width: 100%;
  padding: 14px 20px 16px;
  border-left: 12px solid #7a3b1d;
  background: #fbf3df;
  color: #2b1a10;
}
.words h2 {
  margin: 0 0 6px;
  font: 800 22px/1.4 serif;
}
.words dl { margin: 0; }
.words div {
  display: flex;
  flex-wrap: wrap;
  gap: 0 16px;
  position: relative;
  padding: 8px 0 8px 50px;
  border-top: 1px solid #cdb891;
  scroll-margin-top: 16px;
}
.words div::before {
  content: attr(data-first);
  content: attr(data-first) / '';
  position: absolute;
  left: 0;
  color: #a34a1f;
  font: 900 36px/1.2 serif;
}
.words dd {
  width: 100%;
  margin: 0;
}
.words dfn {
  font-size: 18px;
  font-style: normal;
  font-weight: 800;
}
.words :target { background: #ffe27a; }`,
    see: ['dl', 'dfn', 'dt', 'idea-fragment-links', 'make-footnote', 'css:target', 'css:fn-attr'],
    kw: '용어집 용어 설명 단어장 사전 만들기 어려운 말 뜻 풀이 glossary 정의 목록',
  },
  {
    id: 'make-code-block', name: '글 속의 코드', ko: '파일 이름과 짚은 줄', cat: 'mpart', lv: 2, kind: 'make',
    easy: '글 속에 여러 줄 코드를 보여 주는 상자예요. 파일 이름과 줄 번호를 붙이고, 눈여겨볼 줄에는 형광펜을 칠했어요.',
    pro: '줄마다 span 으로 감싸고, 번호는 CSS 카운터가 ::before 에 그려요. 그린 번호는 글자가 아니라서 코드를 끌어 복사해도 따라오지 않아요. 줄을 바꾸는 것은 span 이 아니라 pre 안에 그대로 있는 줄바꿈이에요. span 을 display: block 으로 바꾸면 줄이 두 번 바뀌어 사이가 벌어져요. 달라진 줄은 mark 로 감싸고, 파일 이름은 figcaption 에 적어 코드와 한 묶음으로 만들어요.',
    tips: ['긴 줄은 접지 말고 옆으로 밀어 보게 해요. 접으면 새 줄인지 이어진 줄인지 헷갈려요.', 'tabindex="0" 이 있어야 사파리에서도 Tab 으로 들어가 화살표 키로 옆을 봐요.', '첫 줄은 code 태그에 바로 붙여 써요. 그 앞에서 줄을 바꾸면 빈 줄이 하나 생겨요.'],
    code: `<figure class="source">
  <figcaption>umbrella.css</figcaption>
  <pre tabindex="0"><code><span>.umbrella {</span>
<span>  width: 120px;</span>
<mark>  color: #3451c6;</mark>
<span>  rotate: 12deg;</span>
<span>}</span></code></pre>
</figure>`,
    css: `.source {
  width: 320px;
  max-width: 100%;
  margin: 0;
  border-radius: 14px;
  background: #16181f;
  color: #e6e9f2;
}
.source figcaption {
  width: fit-content;
  padding: 8px 18px;
  border-bottom: 3px solid #ff8f5a;
  font-size: 15px;
}
.source pre {
  counter-reset: line;
  margin: 0;
  padding: 14px 0 18px;
  overflow-x: auto;
  border-top: 1px solid #3a3f4d;
}
.source code { font: 16px/1.7 ui-monospace, Menlo, Consolas, monospace; }
.source :is(span, mark)::before {
  counter-increment: line;
  content: counter(line);
  content: counter(line) / '';
  display: inline-block;
  width: 26px;
  margin-right: 18px;
  color: #9aa3b8;
  text-align: right;
}
.source mark {
  padding: 3px 12px 3px 0;
  background: #ffd65a;
  color: #16181f;
}
.source mark::before { color: inherit; }
.source pre:focus-visible {
  outline: 3px solid #ffd65a;
  outline-offset: -3px;
}`,
    see: ['pre', 'code', 'mark', 'figcaption', 'vs-code-pre', 'css:counter-increment', 'css:tab-size', 'js:make-copy-button'],
    kw: '코드 블록 소스 코드 보여주기 줄 번호 라인 넘버 하이라이트 블로그 코드 넣기 pre code block',
  },
  {
    id: 'make-keyboard-table', name: '단축키 표', ko: '하는 일과 누르는 키', cat: 'mpart', lv: 2, kind: 'make',
    easy: '키보드로 할 수 있는 일을 모아 둔 표예요. 키를 자판의 키처럼 그려서, 무엇을 함께 누르는지 보고 바로 따라 해요.',
    pro: '함께 누르는 키는 바깥 kbd 안에 키마다 kbd 를 한 번 더 넣어 적어요. 테두리는 안쪽 kbd 에만 줘서 키 모양이 돼요. 사이의 더하기는 누르는 키가 아니라 글이에요. 그래서 안쪽 kbd 밖에 둬요. 윈도우와 맥은 누르는 키가 달라 열을 나눴어요. 둘이 같은 줄은 colspan="2" 로 합쳐요. 하는 일이 줄의 이름이니 왼쪽 칸은 th 이고 scope="row" 를 적어요.',
    tips: ['Ctrl + T, Ctrl + N, Ctrl + W 는 크롬이 먼저 가져가요. 페이지의 단축키로 정해도 듣지 않아요.', '글자 하나짜리 단축키는 끄거나 바꿀 길을 같이 둬요. 말로 글을 적는 사람에게는 말하는 족족 눌려요.', '단추에도 단축키가 있으면 그 단추에 aria-keyshortcuts 를 적어요. 표를 안 본 사람도 알게 돼요.'],
    code: `<table class="keys">
  <caption>지도에서 쓰는 단축키</caption>
  <tr>
    <th scope="col">하는 일</th>
    <th scope="col">윈도우</th>
    <th scope="col">맥</th>
  </tr>
  <tr>
    <th scope="row">곳 찾기</th>
    <td><kbd><kbd>Ctrl</kbd> + <kbd>K</kbd></kbd></td>
    <td><kbd><kbd>Cmd</kbd> + <kbd>K</kbd></kbd></td>
  </tr>
  <tr>
    <th scope="row">되돌리기</th>
    <td><kbd><kbd>Ctrl</kbd> + <kbd>Z</kbd></kbd></td>
    <td><kbd><kbd>Cmd</kbd> + <kbd>Z</kbd></kbd></td>
  </tr>
  <tr>
    <th scope="row">창 닫기</th>
    <td colspan="2"><kbd><kbd>Esc</kbd></kbd></td>
  </tr>
</table>`,
    css: `.keys {
  width: 340px;
  max-width: 100%;
  border-collapse: collapse;
  background: #d5dbe6;
  color: #1b1d22;
  font-size: 16px;
}
.keys caption {
  padding-bottom: 8px;
  font-size: 20px;
  font-weight: 800;
}
.keys :is(th, td) {
  padding: 10px 8px;
  text-align: center;
}
.keys tr > :first-child {
  padding-left: 16px;
  text-align: left;
}
.keys tr + tr { border-top: 2px solid #fff; }
.keys kbd { font: inherit; }
.keys kbd kbd {
  display: inline-block;
  min-width: 18px;
  padding: 3px 9px;
  border: 1px solid #7d879b;
  border-radius: 7px;
  background: #fff;
  box-shadow: 0 4px #7d879b;
  font-weight: 700;
}`,
    see: ['kbd', 'vs-kbd-samp-code', 'attr-scope', 'attr-colspan', 'aria-keyshortcuts', 'attr-accesskey', 'js:make-shortcut'],
    kw: '키보드 단축키 안내 핫키 조합키 컨트롤 커맨드 키캡 모양 shortcut keyboard',
  },
  {
    id: 'make-exchange-table', name: '환율 표', ko: '돈을 바꿀 때의 값', cat: 'mpart', lv: 2, kind: 'make',
    easy: '다른 나라 돈을 살 때 우리 돈이 얼마나 드는지 적은 표예요. 어제보다 올랐는지 내렸는지도 숫자와 말로 함께 보여 줘요.',
    pro: '1달러와 100엔처럼 몇 개의 값인지를 줄 이름에 적었어요. 은행은 엔을 100엔 단위로 적어서, 빼먹으면 백 배를 틀려요. 오르고 내린 것은 색 말고 ‘올라’, ‘내려’ 로도 적어요. 숫자는 오른쪽에 맞추고 tabular-nums 로 너비를 같게 했어요. 소수 자리 수까지 같으면 점이 위아래로 나란해요. 돈의 기호는 data-sign 에 두고 CSS 가 동그라미 안에 그려요.',
    tips: ['우리나라 화면은 오르면 빨강, 내리면 파랑이에요. 미국은 오르면 초록이라 색만 보면 거꾸로 읽어요.', '은행에서 살 때와 팔 때의 값은 달라요. 어느 쪽 값인지, 언제 값인지를 표에 적어요.', '환율은 늘 바뀌어요. 글에 손으로 적어 두지 말고 서버에서 받은 값과 그 시각을 함께 보여 줘요.'],
    code: `<table class="money">
  <caption>
    외국 돈 살 때
    <small>본보기로 지어낸 숫자예요. 오전 10시 값</small>
  </caption>
  <tr>
    <th scope="col">살 돈</th>
    <th scope="col">낼 돈</th>
    <th scope="col">어제보다</th>
  </tr>
  <tr>
    <th scope="row" data-sign="$">1달러</th>
    <td>1,234.5원</td>
    <td class="up">3.2 올라</td>
  </tr>
  <tr>
    <th scope="row" data-sign="¥">100엔</th>
    <td>987.6원</td>
    <td class="down">1.4 내려</td>
  </tr>
  <tr>
    <th scope="row" data-sign="€">1유로</th>
    <td>1,357.9원</td>
    <td class="up">0.8 올라</td>
  </tr>
</table>`,
    css: `.money {
  width: 340px;
  max-width: 100%;
  border-collapse: collapse;
  background: #eaf6ee;
  color: #10301f;
  font-size: 17px;
  font-variant-numeric: tabular-nums;
  text-align: right;
}
.money caption {
  padding: 10px 14px;
  background: #0b5d3b;
  color: #fff;
  font-size: 21px;
  font-weight: 800;
  text-align: left;
}
.money small {
  display: block;
  font-size: 14px;
  font-weight: 400;
}
.money :is(th, td) { padding: 6px 14px; }
.money tr > :first-child { text-align: left; }
.money tr + tr { border-top: 1px solid #a9cdb5; }
.money [data-sign]::before {
  content: attr(data-sign);
  content: attr(data-sign) / '';
  display: inline-block;
  width: 32px;
  margin-right: 8px;
  border-radius: 50%;
  background: #f5c22b;
  line-height: 32px;
  text-align: center;
}
.money .up { color: #b3261e; }
.money .down { color: #1d4ed8; }`,
    see: ['table', 'caption', 'attr-scope', 'attr-data', 'make-receipt', 'css:font-variant-numeric', 'js:intl-number-format', 'js:make-converter'],
    kw: '환율 달러 엔 유로 환전 원화 시세 표 오름 내림 색 화살표 exchange rate currency',
  },
  {
    id: 'make-flight-table', name: '출발 안내판', ko: '비행기 시각과 타는 문', cat: 'mpart', lv: 2, kind: 'make',
    easy: '공항 벽에 걸린 안내판처럼 떠나는 시각, 가는 곳, 타는 문을 한 줄씩 적은 표예요. 늦어진 비행기는 새 시각을 바로 곁에 적어요.',
    pro: '사람은 시각보다 가는 곳을 먼저 찾아요. 그래서 둘째 칸을 th 로 적고 scope="row" 를 줬어요. 줄의 이름이 꼭 맨 앞에 있을 까닭은 없어요. 칸을 옮겨 다니면 화면 낭독기가 ‘부산, 타는 문, 7’ 처럼 읽어요. 늦어진 시각은 del 과 ins 로 나란히 두고, 지금 칸에도 ‘늦어져요’ 라고 적어요. 판의 가운데 금은 색이 위아래로 나뉜 linear-gradient 예요.',
    tips: ['줄은 떠나는 시각의 차례로 둬요. 늦어졌다고 자리를 옮기면 보던 사람이 자기 줄을 잃어버려요.', '값이 바뀔 때마다 표 전체를 소리 내어 읽게 하지 않아요. 내가 탈 비행기의 알림 한 줄만 role="status" 에 둬요.', '외국으로 가는 비행기도 떠나는 시각은 떠나는 곳의 시각이에요.'],
    code: `<table class="board">
  <caption>떠나는 비행기</caption>
  <thead>
    <tr>
      <th scope="col">시각</th>
      <th scope="col">가는 곳</th>
      <th scope="col">타는 문</th>
      <th scope="col">지금</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><time>09:20</time></td>
      <th scope="row">제주</th>
      <td>3</td>
      <td>타는 중</td>
    </tr>
    <tr class="late">
      <td><del><time>09:45</time></del> <ins><time>10:30</time></ins></td>
      <th scope="row">부산</th>
      <td>7</td>
      <td>늦어져요</td>
    </tr>
    <tr>
      <td><time>10:05</time></td>
      <th scope="row">도쿄</th>
      <td>12</td>
      <td>준비 중</td>
    </tr>
  </tbody>
</table>`,
    css: `.board {
  width: 340px;
  max-width: 100%;
  padding: 0 8px 8px;
  border-spacing: 0 4px;
  background: #0b0c0f;
  color: #ffc53d;
  font-size: 18px;
  text-align: center;
}
.board caption {
  padding: 10px 14px 4px;
  background: #0b0c0f;
  color: #fff;
  font-size: 22px;
  font-weight: 800;
  text-align: left;
}
.board thead th {
  color: #b9bec9;
  font-size: 14px;
  font-weight: 400;
}
.board tbody :is(th, td) {
  height: 44px;
  background: linear-gradient(#2a2d35 50%, #1d2026 50%);
}
.board time { font-weight: 800; }
.board :is(del, ins) {
  display: block;
  line-height: 1.2;
}
.board del {
  color: #b9bec9;
  font-size: 14px;
}
.board ins { text-decoration: none; }
.board .late td:last-child { color: #ff9b85; }`,
    see: ['table', 'attr-scope', 'del', 'ins', 'time', 'role-status', 'make-boarding-pass', 'make-timetable'],
    kw: '공항 전광판 비행기 출발 도착 시간표 게이트 지연 항공편 안내판 departure board flight',
  },
  {
    id: 'make-checklist', name: '여행 준비 확인표', ko: '켠 것을 저장하는 목록', cat: 'mpart', lv: 2, kind: 'make',
    easy: '떠나기 전에 할 일을 때마다 나눠 적고, 끝낸 것을 켜서 저장하는 확인표예요. 서버에 남겨서 다음 날 다른 기기로 열어도 그대로예요.',
    pro: '상자마다 name="done" 을 똑같이 주고 value 로 무엇인지 나눠요. 저장하면 켜진 것만 done=ticket&done=room 처럼 가고, 꺼진 상자는 아예 보내지 않아요. 그래서 서버는 온 것을 켜고 나머지를 모두 끄면 돼요. 같은 이름이 여럿 오니 목록으로 꺼내요. 다시 보여 줄 때는 끝낸 것에 checked 를 적어 보내요. 때마다 fieldset 으로 묶어 legend 에 언제까지인지 적어요.',
    tips: ['저장한 뒤에는 같은 페이지로 다시 보내요(303). 안 그러면 새로 고칠 때 또 보낼지 물어요.', '파이어폭스는 새로 고쳐도 켜 둔 상자를 그대로 남겨요. 서버의 값과 달라지면 form 에 autocomplete="off" 를 적어요.'],
    code: `<form class="ready" method="post" action="/ready">
  <h2>제주 여행 준비</h2>
  <fieldset>
    <legend>일주일 전까지</legend>
    <label>
      <input type="checkbox" name="done" value="ticket" checked>
      표 사기
    </label>
    <label>
      <input type="checkbox" name="done" value="room" checked>
      방 잡기
    </label>
  </fieldset>
  <fieldset>
    <legend>하루 전까지</legend>
    <label>
      <input type="checkbox" name="done" value="weather">
      날씨 보기
    </label>
    <label>
      <input type="checkbox" name="done" value="bag">
      짐 싸기
    </label>
  </fieldset>
  <button>저장하기</button>
</form>`,
    css: `.ready {
  position: relative;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px 20px;
  width: 320px;
  max-width: 100%;
  padding: 26px 22px 16px;
  border: 12px solid #8a5a34;
  border-radius: 18px;
  background: #fffdf7;
}
.ready::before {
  content: '';
  position: absolute;
  top: -20px;
  left: calc(50% - 55px);
  width: 110px;
  height: 38px;
  border-radius: 12px 12px 6px 6px;
  background: #aeb6c2;
  box-shadow: 0 3px 5px #0004;
}
.ready h2 {
  grid-column: 1 / -1;
  margin: 0;
  font-size: 22px;
}
.ready fieldset {
  margin: 0;
  padding: 0;
  border: 0;
}
.ready legend {
  padding: 0;
  color: #8a4a12;
  font-weight: 700;
}
.ready label {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  font-size: 17px;
}
.ready input {
  width: 22px;
  height: 22px;
  accent-color: #0b6b43;
}
.ready button {
  grid-column: 1 / -1;
  min-height: 44px;
  border: 0;
  border-radius: 10px;
  background: #0b6b43;
  color: #fff;
  font: 700 17px system-ui;
}`,
    see: ['input-checkbox', 'fieldset', 'attr-checked', 'attr-method', 'make-packing-list', 'js:make-todo', 'js:http-303'],
    kw: '체크리스트 할 일 목록 준비물 확인 클립보드 체크박스 여러 개 저장 서버로 보내기 checklist todo',
  },
  {
    id: 'make-empty-state', name: '찾은 것이 없을 때', ko: '다시 찾게 돕는 안내', cat: 'mpart', lv: 2, kind: 'make',
    easy: '찾아도 나온 것이 없을 때 빈 화면 대신 보여 주는 안내예요. 무엇을 찾았는지 되짚어 주고, 다시 찾을 길을 바로 누르게 해요.',
    pro: '찾은 말을 제목에 그대로 넣어요. 잘못 적은 글자를 스스로 알아차리는 사람이 많아요. 그다음에는 말로 권하는 대신 조건 하나를 뺀 주소로 링크를 걸어요. 누르기만 하면 다시 찾아져요. JS 로 목록만 바꿔 끼우는 화면이면 이 상자에 role="status" 를 미리 둬야 화면 낭독기가 읽어요. 페이지가 새로 열리는 찾기라면 title 에도 ‘찾은 것 없음’ 을 적어요.',
    tips: ['‘결과 없음’ 네 글자로 끝내지 않아요. 고장인지, 잘못 찾은 것인지, 정말 없는 것인지 알 수 없어요.', '찾은 말은 꼭 글자로만 넣어요. 그대로 HTML 에 끼우면 남이 만든 링크로 코드가 돌아요.', '많이 찾았는데 없던 말은 모아 둬요. 다음에 무엇을 채울지 알려 주는 목록이에요.'],
    code: `<section class="none" aria-labelledby="none-name">
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M66 66 92 92" stroke="#4c2f91" stroke-width="13"/>
    <circle cx="42" cy="42" r="34" fill="#fff" stroke="#4c2f91"
      stroke-width="8"/>
    <text x="42" y="58" fill="#4c2f91">0</text>
  </svg>
  <h2 id="none-name">‘부산 눈썰매’ 를 못 찾았어요</h2>
  <ul>
    <li><a href="?q=눈썰매">‘부산’ 을 빼고 찾기</a></li>
    <li><a href="?q=부산">‘눈썰매’ 를 빼고 찾기</a></li>
  </ul>
</section>`,
    css: `.none {
  box-sizing: border-box;
  width: 330px;
  max-width: 100%;
  padding: 14px 24px 18px;
  border-radius: 24px;
  background: #e8defc;
  color: #2a1a52;
  text-align: center;
}
.none svg { width: 80px; }
.none text {
  font: 900 46px system-ui;
  text-anchor: middle;
}
.none h2 {
  margin: 0 0 10px;
  font-size: 21px;
  line-height: 1.4;
}
.none ul {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.none a {
  display: block;
  border-radius: 12px;
  background: #4c2f91;
  color: #fff;
  font-weight: 700;
  line-height: 44px;
  text-decoration: none;
}
.none a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}`,
    see: ['role-status', 'make-search-result', 'make-search-form', 'idea-page-title', 'css:make-empty-state', 'js:make-live-search'],
    kw: '검색 결과 없음 빈 화면 아무것도 없을 때 0건 엠프티 스테이트 no results empty state 안내 문구',
  },
  {
    id: 'make-error-summary', name: '오류 모아 보기', ko: '틀린 칸으로 가는 링크', cat: 'mpart', lv: 3, kind: 'make',
    easy: '폼을 보냈는데 틀린 칸이 있을 때, 맨 위에 무엇을 고칠지 모아 보여 주는 상자예요. 한 줄을 누르면 고칠 칸으로 바로 가요.',
    pro: '링크의 href 에 input 의 id 를 적으면 그 칸으로 내려갈 뿐 아니라 초점까지 옮겨 가서 바로 고쳐 적을 수 있어요. 사파리에서는 칸을 한 번 더 눌러야 하고, 파이어폭스는 날짜 칸이면 초점을 옮기지 않아요. 같은 글을 칸 위에도 한 번 더 적고 aria-describedby 로 이어요. 위에서는 몇 곳인지, 칸에서는 무엇이 틀렸는지 알려 주는 거예요. 새로 열린 페이지에 처음부터 있던 role="alert" 는 읽지 않는 낭독기가 있어요. 그래서 title 맨 앞에도 ‘오류 2개’ 라고 적어요.',
    tips: ['적어 보낸 값은 value 에 다시 채워 줘요. 한 칸 틀렸다고 다 지우면 그만두고 나가요.', '‘잘못된 값이에요’ 말고 어떻게 고치는지를 적어요. ‘@ 를 넣어 주세요’ 처럼요.', '비밀번호 칸만은 다시 채우지 않고 비워 둬요. 페이지의 코드에 그대로 남아요.'],
    code: `<form class="fix" method="post" action="/book" novalidate>
  <div role="alert">
    <h2>두 곳을 고쳐 주세요</h2>
    <ul>
      <li><a href="#mail">이메일에 @ 를 넣어 주세요</a></li>
      <li><a href="#day">떠나는 날을 골라 주세요</a></li>
    </ul>
  </div>
  <label for="mail">이메일</label>
  <p id="mail-bad">이메일에 @ 를 넣어 주세요</p>
  <input type="email" id="mail" name="mail" value="bom.example.com"
    autocomplete="email" aria-invalid="true" aria-describedby="mail-bad">
  <label for="day">떠나는 날</label>
  <p id="day-bad">떠나는 날을 골라 주세요</p>
  <input type="date" id="day" name="day"
    aria-invalid="true" aria-describedby="day-bad">
  <button>다시 보내기</button>
</form>`,
    css: `.fix {
  width: 320px;
  max-width: 100%;
  font-size: 16px;
}
.fix div {
  padding: 12px 18px 8px;
  border: 5px solid #c5221f;
  background: #fff1f0;
}
.fix h2 {
  margin: 0;
  color: #8f1512;
  font-size: 22px;
}
.fix ul {
  margin: 0;
  padding-left: 20px;
}
.fix a {
  display: inline-block;
  color: #8f1512;
  font-weight: 700;
  line-height: 40px;
}
.fix label {
  display: block;
  margin-top: 14px;
  font-weight: 700;
}
.fix p {
  margin: 0;
  color: #b3261e;
}
.fix input {
  box-sizing: border-box;
  width: 100%;
  height: 44px;
  padding: 0 12px;
  border: 1px solid #6b7280;
  border-radius: 6px;
  font: inherit;
}
.fix [aria-invalid] { border: 3px solid #c5221f; }
.fix button {
  min-height: 44px;
  margin-top: 16px;
  padding: 0 20px;
  border: 0;
  border-radius: 6px;
  background: #1b1d22;
  color: #fff;
  font: inherit;
}
.fix :focus-visible,
.fix input:focus-within {
  outline: 3px solid #1d4ed8;
  outline-offset: 2px;
}`,
    see: ['idea-form-errors', 'aria-invalid', 'aria-describedby', 'role-alert', 'idea-fragment-links', 'make-alert', 'js:make-validate'],
    kw: '폼 오류 요약 에러 메시지 모음 입력 오류 안내 유효성 검사 실패 틀린 칸 error summary validation',
  },
  {
    id: 'make-share-links', name: '글 보내기 링크', ko: '메일과 문자로 나누기', cat: 'mpart', lv: 2, kind: 'make',
    easy: '읽던 글을 다른 사람에게 보내는 링크예요. 누르면 메일이나 문자 앱이 열리고, 제목과 주소가 벌써 적혀 있어요.',
    pro: 'mailto: 와 sms: 를 받는 사람 없이 물음표부터 적으면, 누구에게 보낼지는 보내는 사람이 골라요. 문자의 body 앞에는 ?& 를 함께 적어요. 아이폰은 & 를, 안드로이드는 ? 를 보고 읽어서 둘 다 맞춰 주는 꼴이에요. 다른 사이트의 공유 주소에 내 주소를 넣을 때는 : 와 / 를 %3A 와 %2F 로 바꿔요. 맨 아래 칸은 앱이 없는 사람이 복사할 주소예요.',
    tips: ['공유 단추를 준다는 곳의 스크립트를 붙이지 않아요. 누르지 않은 사람의 방문까지 그 회사에 알려져요.', '단추는 두세 개면 넉넉해요. 휴대폰이라면 JS 의 navigator.share() 하나가 그 기기의 앱을 다 보여 줘요.'],
    code: `<section class="share" aria-labelledby="share-name">
  <h2 id="share-name">이 글 보내기</h2>
  <ul>
    <li>
      <a href="mailto:?subject=제주%20여행&amp;body=https://trip.example/jeju">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 5h20v14H2zM2 6l10 8 10-8"/>
        </svg>
        메일
      </a>
    </li>
    <li>
      <a href="sms:?&amp;body=https://trip.example/jeju">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 4h18v12H11l-5 5v-5H3z"/>
        </svg>
        문자
      </a>
    </li>
    <li>
      <a href="https://club.example/new?url=https%3A%2F%2Ftrip.example%2Fjeju">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 16V3M6 9l6-6 6 6M4 14v7h16v-7"/>
        </svg>
        모임에 올리기
      </a>
    </li>
  </ul>
  <label>
    주소
    <input readonly value="https://trip.example/jeju">
  </label>
</section>`,
    css: `.share {
  width: 320px;
  max-width: 100%;
}
.share h2 {
  margin: 0 0 10px;
  font-size: 22px;
}
.share ul {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 0 0 14px;
  padding: 0;
  list-style: none;
}
.share a {
  display: grid;
  justify-items: center;
  gap: 6px;
  padding: 14px 0 10px;
  border-radius: 18px;
  background: #c2410c;
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  text-decoration: none;
}
.share li:nth-child(2) a { background: #15703c; }
.share li:nth-child(3) a { background: #3451c6; }
.share svg {
  width: 40px;
  fill: none;
  stroke: #fff;
  stroke-width: 2;
  stroke-linejoin: round;
}
.share label {
  display: flex;
  align-items: center;
  gap: 10px;
}
.share input {
  flex: 1;
  min-width: 0;
  height: 44px;
  padding: 0 12px;
  border: 1px solid #6b7280;
  border-radius: 10px;
  font: 15px ui-monospace, monospace;
}
.share :focus-visible {
  outline: 3px solid #1b1d22;
  outline-offset: 2px;
}`,
    see: ['idea-special-links', 'attr-href', 'attr-readonly', 'meta-og', 'svg', 'js:web-share', 'js:make-copy-button', 'js:encode-uri-component'],
    kw: '공유 버튼 SNS 공유하기 메일로 보내기 문자로 보내기 링크 복사 share mailto sms 퍼뜨리기',
  },
  {
    id: 'make-language-switch', name: '언어 바꾸기', ko: '그 나라 말로 적은 링크', cat: 'mpart', lv: 2, kind: 'make',
    easy: '같은 글을 다른 나라 말로 보러 가는 링크 모음이에요. 이름을 그 나라 말로 적어서, 한국어를 못 읽는 사람도 자기 것을 알아봐요.',
    pro: '속성 둘이 하는 일이 달라요. lang 은 이 링크의 글이 어느 말인지 알려서 화면 낭독기가 그 말의 소리로 읽게 해요. hreflang 은 눌러서 갈 페이지가 어느 말인지예요. 지금 보는 말에는 aria-current="true" 를 달아요. 링크는 첫 화면이 아니라 같은 글의 다른 말로 가요. 아랍어는 오른쪽에서 왼쪽으로 쓰니 그 페이지의 html 에 dir="rtl" 도 적어요.',
    tips: ['국기로 나타내지 않아요. 스페인어를 쓰는 나라는 스무 곳이나 되고, 한 나라에서 여러 말을 쓰기도 해요.', '접속한 나라를 보고 저절로 바꿔 보내지 않아요. 여행 중인 사람은 읽지 못하는 말로 끌려가요.', '검색 사이트에는 head 의 link rel="alternate" 로도 알려요. 언어마다 서로를 모두 적어요.'],
    code: `<nav class="lang" aria-label="언어 바꾸기">
  <ul>
    <li>
      <a href="/ko/jeju" lang="ko" hreflang="ko" data-letter="가"
        aria-current="true">한국어</a>
    </li>
    <li>
      <a href="/en/jeju" lang="en" hreflang="en" data-letter="A">English</a>
    </li>
    <li>
      <a href="/ja/jeju" lang="ja" hreflang="ja" data-letter="あ">日本語</a>
    </li>
    <li>
      <a href="/ar/jeju" lang="ar" hreflang="ar" data-letter="ع">العربية</a>
    </li>
  </ul>
</nav>`,
    css: `.lang ul {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.lang a {
  display: grid;
  justify-items: center;
  width: 74px;
  padding: 10px 0 8px;
  border: 2px solid #0f6b5f;
  border-radius: 14px;
  color: #0b4f46;
  font-size: 15px;
  text-decoration: none;
}
.lang a::before {
  content: attr(data-letter);
  content: attr(data-letter) / '';
  height: 54px;
  font-size: 38px;
  font-weight: 800;
  line-height: 54px;
}
.lang a:hover { background: #d8efe9; }
.lang [aria-current] {
  background: #0f6b5f;
  color: #fff;
  font-weight: 700;
}
.lang a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}`,
    see: ['attr-lang', 'attr-hreflang', 'attr-dir', 'aria-current', 'link-alternate-lang', 'idea-language-tag', 'make-language-picker'],
    kw: '다국어 사이트 언어 선택 영어 버전 일본어 국기 언어 전환 번역 페이지 language switcher i18n',
  },
  {
    id: 'make-search-result', name: '찾은 결과', ko: '찾은 말을 칠한 글 목록', cat: 'mpart', lv: 2, kind: 'make',
    easy: '낱말로 찾은 글을 잘 맞는 것부터 늘어놓은 목록이에요. 제목 아래에 그 낱말이 나온 대목을 보여 주고, 형광펜으로 칠해 둬요.',
    pro: '글마다 제목을 h3 안의 링크로 적어요. 화면 낭독기로 제목만 건너뛰며 훑을 수 있어요. 잘 맞는 차례대로 놓은 것이라 ul 이 아니라 ol 이에요. 아래의 조각 글은 본문 맨 앞이 아니라 찾은 말의 앞뒤를 잘라 와요. 그래야 왜 이 글이 나왔는지 보여요. mark 는 지금 이 사람이 찾은 곳이라는 표시라서, 본문을 열면 없어도 돼요. 몇 개를 찾았는지는 맨 위 제목에 적어요.',
    tips: ['mark 로 감싸기 전에 글부터 안전한 글자로 바꿔요. 차례가 바뀌면 mark 태그까지 글자로 바뀌어 화면에 그대로 보여요.', '‘우산이’, ‘우산을’ 도 찾아야 해요. 띄어쓰기로 자른 말이 똑같은지만 보면 조사가 붙은 것을 다 놓쳐요.'],
    code: `<section class="found" aria-labelledby="found-name">
  <h2 id="found-name">‘우산’ 이 나오는 글 2개</h2>
  <ol role="list">
    <li>
      <h3><a href="/rain">비 오는 날 <mark>우산</mark> 고르기</a></h3>
      <p>바람이 세면 <mark>우산</mark>이 뒤집혀요. 살이 여덟 개면…</p>
      <small>준비물, <time datetime="2026-11-20">11월 20일</time></small>
    </li>
    <li>
      <h3><a href="/busan">부산 사흘 걷기</a></h3>
      <p>…종일 비였어요. 빌린 <mark>우산</mark>을 두고 내려서…</p>
      <small>여행기, <time datetime="2026-10-03">10월 3일</time></small>
    </li>
  </ol>
</section>`,
    css: `.found {
  width: 340px;
  max-width: 100%;
}
.found h2 {
  margin: 0;
  padding-bottom: 8px;
  border-bottom: 3px solid #1a3fb0;
  font-size: 19px;
}
.found ol {
  margin: 0;
  padding: 0;
  list-style: none;
}
.found li { padding: 6px 0 8px; }
.found li + li { border-top: 1px solid #c9cfdb; }
.found h3 {
  margin: 0;
  font-size: 19px;
}
.found a {
  display: block;
  color: #1a3fb0;
  line-height: 40px;
}
.found a:focus-visible { outline: 3px solid #b3400a; }
.found p {
  margin: -4px 0 2px;
  font-size: 15px;
}
.found small { color: #5b6070; }
.found mark {
  padding: 0 2px;
  background: #ffe066;
  color: inherit;
  font-weight: 700;
}`,
    see: ['mark', 'ol', 'vs-search-text', 'make-empty-state', 'make-search-form', 'make-pagination', 'js:make-live-search'],
    kw: '검색 결과 목록 검색어 강조 하이라이트 형광펜 스니펫 미리보기 글 search results',
  },
  {
    id: 'make-author-box', name: '글쓴이 소개', ko: '글 끝에 붙이는 한 칸', cat: 'mpart', lv: 2, kind: 'make',
    easy: '글을 다 읽은 자리에서 누가 썼는지 알려 주는 칸이에요. 짧은 소개와 함께, 같은 사람이 쓴 다른 글로 가는 길을 내줘요.',
    pro: 'article 안의 footer 는 사이트의 꼬리가 아니라 이 글의 꼬리예요. 누가 썼는지 적기에 알맞은 자리예요. rel="author" 는 눌러서 갈 곳이 글쓴이를 알려 주는 페이지라는 뜻이에요. 같은 사람의 다른 계정으로 가는 링크라면 rel="me" 를 적어요. 그림은 바로 옆에 이름이 있으니 aria-hidden="true" 로 숨겨요. 링크에는 ‘더 보기’ 대신 누구의 글이 몇 개인지 적어요.',
    tips: ['소개에는 이 글을 쓸 만한 까닭을 적어요. 자격증 세 줄보다 ‘섬 마흔 곳을 걸었어요’ 가 더 믿음이 가요.', '글마다 똑같은 소개라 검색 결과에 본문 대신 나오기도 해요. data-nosnippet 을 단 div 로 감싸면 구글이 빼요.'],
    code: `<article>
  <p>돌아오는 배에서 다음 섬을 정했어요.</p>
  <footer class="writer">
    <svg viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="40" cy="40" r="40" fill="#ffb26b"/>
      <path d="M14 78a26 24 0 0 1 52 0z" fill="#1f5c4d"/>
      <circle cx="40" cy="41" r="16" fill="#ffe3c7"/>
      <path d="M14 34h52l-11-5a15 17 0 0 0-30 0z" fill="#7a3b1d"/>
    </svg>
    <h2>가람</h2>
    <p>섬만 골라 걸어요. 지금까지 마흔 곳을 다녀왔어요.</p>
    <a href="/by/garam" rel="author">가람이 쓴 글 12개</a>
  </footer>
</article>`,
    css: `.writer {
  display: grid;
  grid-template-columns: 92px 1fr;
  gap: 0 18px;
  box-sizing: border-box;
  width: 340px;
  max-width: 100%;
  margin-top: 16px;
  padding: 18px 18px 10px;
  border-radius: 24px;
  background: #cfeae0;
  color: #12332b;
}
.writer svg {
  grid-row: 1 / span 3;
  width: 92px;
  border-radius: 50%;
}
.writer h2 {
  margin: 0;
  font-size: 22px;
  line-height: 1.3;
}
.writer p { margin: 0; }
.writer a {
  justify-self: start;
  color: #0b4f3f;
  font-weight: 700;
  line-height: 40px;
}
.writer a:focus-visible { outline: 3px solid #b3400a; }`,
    see: ['footer', 'article', 'address', 'rel-me', 'make-profile-card', 'make-related-posts', 'idea-link-text'],
    kw: '작성자 소개 저자 정보 글쓴이 프로필 블로그 하단 필자 author bio byline',
  },
  {
    id: 'make-map-embed', name: '오시는 길', ko: '그림 약도와 길 찾기 링크', cat: 'mpart', lv: 2, kind: 'make',
    easy: '찾아올 사람에게 길을 알려 주는 칸이에요. 바깥 지도를 부르는 대신 간단한 그림을 그리고, 지도 앱으로 가는 링크를 달았어요.',
    pro: '지도 사이트의 iframe 은 한 곳을 보여 주려고 파일을 수십 개 받아요. 길 두 개와 바다만 그린 svg 는 페이지와 함께 바로 떠요. role="img" 를 적으면 그림 하나로 쳐서 안의 글자를 따로 읽지 않아요. 그래서 aria-label 에 어디와 어디가 만나는 곳인지 문장으로 적어요. address 는 이 페이지의 주인에게 찾아올 주소라 알맞아요. 링크는 휴대폰에 그 지도 앱이 있으면 대개 앱으로 열려요.',
    tips: ['길 이름보다 눈에 보이는 것을 그려요. 사람은 시장, 다리, 버스 정류장을 보고 걸어요.', '주소를 그림 속에만 적지 않아요. 글자로 있어야 복사해서 택시 앱에 붙여 넣어요.', '그림의 위쪽이 북쪽이 아니면 어느 쪽이 북쪽인지 적어요.'],
    code: `<section class="way" aria-labelledby="way-name">
  <h2 id="way-name">안내소 오는 길</h2>
  <svg viewBox="0 0 340 116" role="img"
    aria-label="안내소는 바닷가 길과 시장 길이 만나는 모퉁이에 있어요">
    <rect width="340" height="116" fill="#d6e6bf"/>
    <path d="M0 96q170-28 340 4v16H0z" fill="#6bbbe8"/>
    <path d="M0 76q170-28 340 4M128 66V0" stroke="#fff"
      stroke-width="18" fill="none"/>
    <rect x="156" y="10" width="78" height="32" rx="4" fill="#b98a5a"/>
    <path d="M128 62c-8-14-18-20-18-32a18 18 0 0 1 36 0c0 12-10 18-18 32z"
      fill="#d0021b"/>
    <circle cx="128" cy="30" r="7" fill="#fff"/>
    <text x="195" y="31">시장</text>
  </svg>
  <address>제주 바닷가로 12, 1층</address>
  <p>시장 앞 정류장에서 걸어서 3분이에요.</p>
  <a href="https://map.example/?q=제주+바닷가로+12">지도 앱에서 보기</a>
</section>`,
    css: `.way {
  width: 340px;
  max-width: 100%;
}
.way h2 {
  margin: 0 0 8px;
  font-size: 21px;
  line-height: 1.3;
}
.way svg {
  display: block;
  border-radius: 14px;
}
.way text {
  fill: #fff;
  font: 700 17px system-ui;
  text-anchor: middle;
}
.way address {
  margin-top: 8px;
  font-size: 17px;
  font-style: normal;
  font-weight: 700;
}
.way p { margin: 0; }
.way a {
  display: inline-block;
  color: #a80015;
  font-weight: 700;
  line-height: 40px;
}
.way a:focus-visible { outline: 3px solid #1b1d22; }`,
    see: ['idea-embed-map', 'address', 'svg', 'role-img', 'aria-label', 'svg-a11y', 'make-route-steps', 'js:geolocation'],
    kw: '찾아오는 길 약도 지도 넣기 위치 안내 매장 위치 길찾기 링크 구글맵 없이 map directions',
  },
  {
    id: 'make-related-posts', name: '이어서 읽을 글', ko: '하나는 크게 둘은 작게', cat: 'mpart', lv: 2, kind: 'make',
    easy: '글을 다 읽은 사람에게 비슷한 글을 권하는 칸이에요. 가장 권하고 싶은 것 하나를 크게, 나머지 둘을 작게 놓았어요.',
    pro: '본문에서 떼어 내도 되는 곁가지라 aside 로 감싸고, 제목을 aria-labelledby 로 이어 이름을 붙여요. 그림과 제목은 링크 하나에 함께 담아요. 따로 걸면 Tab 을 두 번 눌러야 하고, 낭독기도 같은 말을 두 번 읽어요. 그림은 곁들임이라 alt 를 비워요. 첫째 li 가 grid-row: span 2 로 두 줄을 차지해서 크고 작은 짜임이 돼요. HTML 의 차례는 권하고 싶은 차례 그대로예요.',
    tips: ['‘관련 글’ 대신 무엇이 비슷한지를 제목으로 적어요. ‘비 오는 날 이야기 더’ 라면 누를 까닭이 생겨요.', '셋이면 넉넉해요. 열 개를 늘어놓으면 고르다 말고 창을 닫아요.', '맨 아래에 있는 그림이니 img 에 loading="lazy" 를 적어도 좋아요.'],
    code: `<aside class="more" aria-labelledby="more-name">
  <h2 id="more-name">비 오는 날 이야기 더</h2>
  <ul role="list">
    <li>
      <a href="/oreum">
        <img src="mountain.svg" width="160" height="100" alt="">
        비가 그친 뒤의 오름
      </a>
    </li>
    <li>
      <a href="/train">
        <img src="night.svg" width="100" height="140" alt="">
        밤 기차의 빗소리
      </a>
    </li>
    <li>
      <a href="/cloud">
        <img src="weather.svg" width="120" height="90" alt="">
        구름으로 날씨 맞히기
      </a>
    </li>
  </ul>
</aside>`,
    css: `.more {
  box-sizing: border-box;
  width: 340px;
  max-width: 100%;
  padding: 12px 16px 16px;
  background: #fff0b8;
}
.more h2 {
  margin: 0 0 8px;
  font-size: 21px;
  line-height: 1.3;
}
.more ul {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.more li:first-child { grid-row: span 2; }
.more a {
  color: #1b1d22;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
}
.more li:first-child a { font-size: 18px; }
.more img {
  display: block;
  width: 100%;
  height: 54px;
  margin-bottom: 4px;
  border-radius: 10px;
  object-fit: cover;
  object-position: 50% 20%;
}
.more li:first-child img { height: 132px; }
.more a:hover { text-decoration: underline; }
.more a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}`,
    see: ['aside', 'aria-labelledby', 'attr-loading', 'make-card-list', 'make-prev-next', 'css:object-fit', 'css:grid-row'],
    kw: '관련 글 추천 글 비슷한 글 더 읽기 블로그 하단 다음에 볼 글 related posts',
  },
  {
    id: 'make-bus-timetable', name: '버스 시간표', ko: '몇 시 몇 분에 떠나는지', cat: 'mpart', lv: 2, kind: 'make',
    easy: '정류장에 붙은 것처럼 시마다 떠나는 분을 적은 표예요. 평일과 주말을 나란히 두고, 놓치면 안 되는 막차에는 표시를 했어요.',
    pro: '줄은 시, 열은 요일이라 두 방향의 이름을 모두 th 로 적어요. 칸에는 ‘10’ 처럼 분만 적혀 있어서 그것만으로는 시각이 아니에요. 그래서 time 의 datetime 에 06:10 이라고 온전한 시각을 적어요. 나중에 JS 로 다음 버스를 찾아 칠할 때도 이 값을 읽으면 돼요. 한 칸에 여러 개를 적으니 숫자의 너비를 tabular-nums 로 맞춰서 위아래가 나란하게 해요.',
    tips: ['막차를 색으로만 칠하지 않고 ‘막차’ 라고 적어요. 놓치면 가장 곤란한 사람이 보는 줄이에요.', '언제부터 쓰는 표인지 날짜를 적어요. 방학과 명절에 바뀐 옛 표를 믿고 기다리는 사람이 있어요.', '10분마다 오는 버스라면 표 대신 첫차, 막차, 사이 시간의 세 줄이 읽기 쉬워요.'],
    code: `<table class="bus">
  <caption><b>201</b> 터미널에서 바닷가로</caption>
  <thead>
    <tr>
      <th scope="col">시</th>
      <th scope="col">평일</th>
      <th scope="col">주말</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">6시</th>
      <td><time datetime="06:10">10</time> <time datetime="06:45">45</time></td>
      <td><time datetime="06:30">30</time></td>
    </tr>
    <tr>
      <th scope="row">7시</th>
      <td><time datetime="07:05">05</time> <time datetime="07:35">35</time></td>
      <td><time datetime="07:20">20</time></td>
    </tr>
    <tr>
      <th scope="row">21시</th>
      <td>
        <time datetime="21:15">15</time>
        <time datetime="21:50">50</time> <strong>막차</strong>
      </td>
      <td><time datetime="21:10">10</time> <strong>막차</strong></td>
    </tr>
  </tbody>
</table>`,
    css: `.bus {
  width: 340px;
  max-width: 100%;
  border: 6px solid #0b57a4;
  border-collapse: collapse;
  background: #fff;
  color: #14212e;
  font-size: 19px;
  font-variant-numeric: tabular-nums;
}
.bus caption {
  padding: 10px 12px;
  border-radius: 14px 14px 0 0;
  background: #0b57a4;
  color: #fff;
  font-size: 18px;
  font-weight: 700;
  text-align: left;
}
.bus b {
  margin-right: 8px;
  padding: 2px 12px;
  border-radius: 8px;
  background: #fff;
  color: #0b57a4;
  font-size: 26px;
  font-weight: 900;
}
.bus :is(th, td) {
  padding: 5px 12px;
  text-align: left;
}
.bus thead th { font-size: 15px; }
.bus tbody tr { border-top: 1px solid #9db4cb; }
.bus tbody th { background: #e3eefa; }
.bus time { margin-right: 10px; }
.bus strong {
  padding: 2px 8px;
  border-radius: 6px;
  background: #c5221f;
  color: #fff;
  font-size: 14px;
}`,
    see: ['table', 'attr-scope', 'time', 'attr-datetime', 'make-timetable', 'make-route-steps', 'css:font-variant-numeric'],
    kw: '버스 정류장 배차 시간표 막차 첫차 평일 주말 대중교통 출발 시각 bus schedule timetable',
  },
  {
    id: 'make-budget-table', name: '여행 경비 표', ko: '잡은 돈과 쓴 돈', cat: 'mpart', lv: 3, kind: 'make',
    easy: '쓰려고 잡아 둔 돈과 정말로 쓴 돈을 나란히 적은 표예요. 막대가 있어서 어디에 많이 썼는지 보이고, 넘친 곳은 색이 바뀌어요.',
    pro: '막대는 meter 예요. 천 원을 1 로 쳐서, max 는 세 줄 모두 120 으로 같게 적었어요. 그래야 막대끼리 길이를 견줘요. high 에는 줄마다 잡아 둔 돈을 적어요. optimum="0" 도 함께 적으면, 쓴 돈이 그보다 많을 때 브라우저가 알아서 노란색으로 바꿔 그려요. 색을 정하는 CSS 도 JS 도 없어요. 바로 옆에 숫자가 있으니 막대는 aria-hidden="true" 로 숨겨요. 합계는 tfoot 에 두고, 얼마를 넘겼는지는 말로도 적어요.',
    tips: ['max 를 잡은 돈으로 하면 안 돼요. 넘게 써도 막대가 가득 찬 데서 멈추고, 색도 바뀌지 않아요.', 'meter 의 색은 브라우저마다 조금씩 달라요. 넘쳤다는 말은 꼭 글로도 적어요.', '합계는 브라우저가 더해 주지 않아요. 줄을 고치면 합계도 서버나 JS 가 다시 셈해요.'],
    code: `<table class="budget">
  <caption>제주 여행 경비 (원)</caption>
  <thead>
    <tr>
      <th scope="col">어디에</th>
      <th scope="col">쓴 돈</th>
      <th scope="col">잡은 돈</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">교통
        <meter max="120" high="90" optimum="0"
          value="80" aria-hidden="true"></meter>
      </th>
      <td>80,000</td><td>90,000</td>
    </tr>
    <tr>
      <th scope="row">숙소
        <meter max="120" high="120" optimum="0"
          value="110" aria-hidden="true"></meter>
      </th>
      <td>110,000</td><td>120,000</td>
    </tr>
    <tr>
      <th scope="row">먹을 것
        <meter max="120" high="60" optimum="0"
          value="85" aria-hidden="true"></meter>
      </th>
      <td>85,000</td><td>60,000</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <th scope="row">모두 (5,000 넘음)</th>
      <td>275,000</td><td>270,000</td>
    </tr>
  </tfoot>
</table>`,
    css: `.budget {
  width: 340px;
  max-width: 100%;
  border-collapse: collapse;
  font-size: 17px;
  font-variant-numeric: tabular-nums;
  text-align: right;
}
.budget caption {
  padding-bottom: 6px;
  color: #8c1d5b;
  font-size: 21px;
  font-weight: 800;
  text-align: left;
}
.budget :is(th, td) { padding: 5px 10px; }
.budget tr > :first-child { text-align: left; }
.budget thead { background: #8c1d5b; }
.budget thead th {
  color: #fff;
  font-size: 15px;
}
.budget tbody tr { border-bottom: 1px solid #dcb9cc; }
.budget meter {
  display: block;
  width: 130px;
  height: 14px;
}
.budget tfoot {
  background: #fbe4ef;
  font-weight: 800;
}`,
    see: ['meter', 'vs-progress-meter', 'tfoot', 'attr-min-max', 'make-receipt', 'css:font-variant-numeric', 'js:make-budget'],
    kw: '예산표 가계부 지출 표 여행 비용 계산 초과 막대 그래프 경비 정산 budget table',
  },
  {
    id: 'make-qna', name: '묻고 답하기', ko: '물음 하나와 고른 답', cat: 'mpart', lv: 2, kind: 'make',
    easy: '한 사람이 묻고 여러 사람이 답한 글이에요. 물은 사람이 고른 답을 맨 위에 올려서, 급한 사람은 그것만 읽고 가요.',
    pro: '묻는 글이 바깥 article 이고, 답 하나하나도 그 안의 article 이에요. 답마다 쓴 사람과 날짜가 있어 따로 떼어 놓아도 뜻이 통해요. 고른 답은 초록 테두리와 함께 ‘고른 답’ 이라고 글로도 적어요. 큰 Q 와 A 는 CSS 로 그린 꾸밈이고, content 끝에 / 와 빈 글을 적어서 낭독기가 읽지 않아요. 검색 사이트에 알리는 구조화 데이터도 달라요. 여럿이 답하는 이런 글은 QAPage 이고, 사이트가 묻고 답까지 적은 것은 FAQPage 예요.',
    tips: ['답한 날을 꼭 보여 줘요. 몇 해 전에 고른 답은 지금은 틀린 말일 수 있어요.', '아직 답이 없으면 빈칸으로 두지 않아요. ‘첫 답을 기다려요’ 와 답 쓰기 링크를 둬요.', '제목에는 물음을 그대로 적어요. ‘질문 있어요’ 라는 제목은 아무도 다시 찾지 못해요.'],
    code: `<article class="ask">
  <h2>겨울 제주에도 눈이 쌓여요?</h2>
  <p class="by">나래, <time datetime="2026-12-20">12월 20일</time></p>
  <h3>답 2개</h3>
  <article class="best">
    <strong>고른 답</strong>
    <p>바닷가는 금방 녹아요. 산길에는 쌓이니 아이젠을 챙겨요.</p>
    <p class="by">하늘, <time datetime="2026-12-20">12월 20일</time></p>
  </article>
  <article>
    <p>차를 빌리면 눈길 바퀴인지 물어봐요.</p>
    <p class="by">여름, <time datetime="2026-12-21">12월 21일</time></p>
  </article>
</article>`,
    css: `.ask {
  width: 340px;
  max-width: 100%;
  word-break: keep-all;
}
.ask p { margin: 0; }
.ask .by {
  color: #5b6070;
  font-size: 14px;
}
.ask h2,
.ask article {
  position: relative;
  margin: 0;
  padding-left: 52px;
}
.ask h2 {
  font-size: 21px;
  line-height: 40px;
}
.ask h2 + .by { padding-left: 52px; }
.ask h2::before,
.ask article::before {
  content: 'Q';
  content: 'Q' / '';
  position: absolute;
  left: 0;
  width: 40px;
  border-radius: 12px;
  background: #3451c6;
  color: #fff;
  font: 800 24px/40px system-ui;
  text-align: center;
}
.ask h3 {
  margin: 10px 0 6px;
  font-size: 15px;
}
.ask article {
  min-height: 44px;
  padding-block: 10px;
}
.ask article::before {
  content: 'A';
  content: 'A' / '';
  background: #5b6070;
}
.ask .best {
  padding: 10px 14px 10px 64px;
  border: 3px solid #15703c;
  border-radius: 16px;
}
.ask .best::before {
  left: 12px;
  background: #15703c;
}
.ask strong { color: #15703c; }`,
    see: ['article', 'make-comments', 'make-faq', 'make-accordion', 'idea-structured-data', 'time', 'css:before'],
    kw: '질문 답변 게시판 지식 문답 채택 답변 큐앤에이 QnA 질의응답 question answer',
  },
  {
    id: 'make-board-list', name: '게시판 목록', ko: '번호, 제목, 쓴 사람, 날짜', cat: 'mpart', lv: 2, kind: 'make',
    easy: '글이 새것부터 한 줄씩 놓인 게시판이에요. 알릴 글은 번호 대신 ‘공지’ 라고 적어 맨 위에 붙여 두고, 댓글 수도 제목 곁에 보여요.',
    pro: '번호, 제목, 쓴 사람, 날짜가 줄과 열로 만나니 table 이에요. 링크는 제목에만 걸고, 칸을 가득 채워 누를 자리를 넓혔어요. 줄 전체를 누르게 하려고 tr 에 onclick 을 달면 새 탭으로 열 수 없고 키보드로도 못 가요. table-layout: fixed 로 너비를 정해 둬야 긴 제목이 말줄임표로 잘려요. 오늘 쓴 글은 시각만 보여 주되 datetime 에는 날짜까지 적어요.',
    tips: ['지운 글의 번호를 당겨서 다시 매기지 않아요. 남이 걸어 둔 링크가 모두 엉뚱한 글로 가요.', '말줄임표로 자른 제목은 휴대폰에서 끝까지 볼 길이 없어요. 좁은 화면에서는 두 줄로 풀어 줘요.', '공지는 셋까지만 붙여요. 더 많으면 새 글이 화면 아래로 밀려나요.'],
    code: `<table class="posts">
  <caption>여행 게시판</caption>
  <thead>
    <tr>
      <th scope="col">번호</th>
      <th scope="col">제목</th>
      <th scope="col">쓴 사람</th>
      <th scope="col">날짜</th>
    </tr>
  </thead>
  <tbody>
    <tr class="pin">
      <td>공지</td>
      <td><a href="/board/7">글을 쓰기 전에 읽어요</a></td>
      <td>운영자</td>
      <td><time datetime="2026-12-01">12.01</time></td>
    </tr>
    <tr>
      <td>128</td>
      <td><a href="/board/128">강릉 눈길 조심 <b>댓글 3</b></a></td>
      <td>가람</td>
      <td><time datetime="2026-12-24T09:12">09:12</time></td>
    </tr>
    <tr>
      <td>127</td>
      <td><a href="/board/127">전주에서 하루만 있다면 어디를 갈까요</a></td>
      <td>나래</td>
      <td><time datetime="2026-12-23">12.23</time></td>
    </tr>
  </tbody>
</table>`,
    css: `.posts {
  table-layout: fixed;
  width: 340px;
  max-width: 100%;
  border-top: 3px solid #1b1d22;
  border-bottom: 1px solid #1b1d22;
  border-collapse: collapse;
  font-size: 14px;
  text-align: center;
}
.posts caption {
  padding-bottom: 8px;
  font-size: 22px;
  font-weight: 800;
  text-align: left;
}
.posts th { padding: 6px 0; }
.posts th:first-child { width: 42px; }
.posts th:nth-child(3) { width: 52px; }
.posts th:last-child { width: 46px; }
.posts td {
  padding: 0;
  border-top: 1px solid #c9cfdb;
  color: #4a4f5e;
}
.posts td:nth-child(2) { text-align: left; }
.posts a {
  display: block;
  padding: 0 6px;
  overflow: hidden;
  color: #1b1d22;
  font-size: 15px;
  line-height: 44px;
  text-decoration: none;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.posts a:hover { text-decoration: underline; }
.posts a:focus-visible {
  outline: 3px solid #3451c6;
  outline-offset: -3px;
}
.posts b {
  color: #b3400a;
  font-size: 13px;
}
.posts .pin { background: #fff1d6; }
.posts .pin td:first-child {
  color: #b3261e;
  font-weight: 800;
}`,
    see: ['table', 'attr-scope', 'make-pagination', 'make-post-detail', 'time', 'css:text-overflow', 'css:table-layout', 'css:make-notice-list'],
    kw: '게시판 만들기 글 목록 공지사항 조회수 댓글 수 커뮤니티 목록 표 board list bbs',
  },
  {
    id: 'make-post-detail', name: '게시판 글 한 편', ko: '제목, 본문, 고치기, 지우기', cat: 'mpart', lv: 2, kind: 'make',
    easy: '게시판 목록에서 제목을 누르면 나오는 글이에요. 위에는 누가 언제 썼는지, 아래에는 목록으로 돌아가고 고치고 지우는 단추가 있어요.',
    pro: '목록과 고치기는 다른 페이지로 가는 일이라 a 이고, 지우기는 서버의 글을 없애는 일이라 폼의 button 이에요. 지우기를 링크로 만들면 안 돼요. 브라우저나 검색 로봇이 링크를 미리 열어 보다가 글이 정말로 지워져요. method="post" 로 보내는 폼은 브라우저나 검색 로봇이 미리 열어 보지 않아요. 글 하나가 그대로 뜻이 통하니 article 이고, 제목과 쓴 때는 그 안의 header 에 둬요.',
    tips: ['내 글이 아니면 단추를 감추는 데서 그치지 않아요. 주소를 직접 적어 보내도 서버가 막아야 해요.', '지우기는 고치기와 떨어뜨려 놓고, 누른 뒤에 한 번 더 물어요.', '본문의 줄바꿈은 CSS 의 white-space: pre-line 으로 살려요. 남이 쓴 글을 HTML 로 넣지 않아도 돼요.'],
    code: `<article class="post">
  <header>
    <h2>강릉 눈길 조심하세요</h2>
    <p>
      가람, <time datetime="2026-12-24T09:12+09:00">12월 24일 09:12</time>
    </p>
  </header>
  <p>새벽에 눈이 10cm 쌓였어요. 바닷가 길은 다 녹았는데,
  고개를 넘는 길은 아직 얼어 있어요.</p>
  <footer>
    <a href="/board">목록</a>
    <a href="/board/128/edit">고치기</a>
    <form method="post" action="/board/128/delete">
      <button>지우기</button>
    </form>
  </footer>
</article>`,
    css: `.post {
  width: 330px;
  max-width: 100%;
  overflow: hidden;
  border: 2px solid #0e5a66;
  border-radius: 16px;
  word-break: keep-all;
}
.post header {
  padding: 12px 18px;
  background: #0e5a66;
  color: #fff;
}
.post h2 {
  margin: 0;
  font-size: 22px;
  line-height: 1.4;
}
.post p { margin: 0; }
.post header + p {
  padding: 16px 18px;
  font-size: 17px;
}
.post footer {
  display: flex;
  gap: 8px;
  padding: 0 18px 16px;
}
.post form { margin-left: auto; }
.post :is(a, button) {
  box-sizing: border-box;
  height: 42px;
  padding: 0 16px;
  border: 1px solid #0e5a66;
  border-radius: 10px;
  background: #fff;
  color: #0e5a66;
  font: 700 15px/40px system-ui;
  text-decoration: none;
}
.post button {
  border-color: #b3261e;
  color: #b3261e;
}
.post :focus-visible {
  outline: 3px solid #1b1d22;
  outline-offset: 2px;
}`,
    see: ['idea-buttons-vs-links', 'attr-method', 'article', 'make-board-list', 'make-comments', 'make-modal', 'js:make-confirm', 'css:white-space'],
    kw: '게시글 상세 글 보기 화면 수정 삭제 버튼 목록으로 게시판 본문 post detail view',
  },
  {
    id: 'make-prev-next', name: '앞 글과 다음 글', ko: '양쪽으로 넘기는 두 칸', cat: 'mpart', lv: 2, kind: 'make',
    easy: '차례가 있는 글의 맨 아래에서 앞뒤로 넘어가는 두 칸이에요. 화살표만 두지 않고 그 글의 제목까지 적어서, 무엇이 나올지 알고 눌러요.',
    pro: '블로그에서 ‘이전 글’ 은 먼저 쓴 글일 수도, 목록에서 위에 있는 글일 수도 있어요. 사람마다 다르게 알아서 제목을 꼭 함께 적어요. rel="prev" 와 rel="next" 는 브라우저와 검색 사이트에 같은 묶음의 앞뒤라고 알려요. 다음 칸은 grid-column: 2 로 자리를 못 박았어요. 앞 글이 없는 첫 편에서도 다음 칸이 왼쪽으로 옮겨 오지 않아요. 화살표는 CSS 로 그리고 content 끝에 / 와 빈 글을 적어서 낭독기가 읽지 않아요.',
    tips: ['휴대폰에서 옆으로 밀어 넘기게만 만들지 않아요. 아이폰은 화면 끝을 밀면 뒤로 가기가 돼요.', '시간 차례의 글이라면 ‘더 옛 글’, ‘더 새 글’ 이라고 적으면 헷갈릴 일이 없어요.'],
    code: `<nav class="turn" aria-label="앞뒤 글">
  <a href="/trip/1" rel="prev">
    <span>앞 글</span>
    첫째 날, 비 오는 부두
  </a>
  <a href="/trip/3" rel="next">
    <span>다음 글</span>
    셋째 날, 눈 덮인 오름
  </a>
</nav>`,
    css: `.turn {
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 340px;
  max-width: 100%;
  overflow: hidden;
  border-radius: 20px;
  word-break: keep-all;
}
.turn a {
  padding: 10px 18px 18px;
  background: #ffc94d;
  color: #231a05;
  font-size: 18px;
  font-weight: 800;
  line-height: 1.4;
  text-decoration: none;
}
.turn a::before {
  content: '←';
  content: '←' / '';
  display: block;
  font-size: 52px;
  line-height: 1.2;
}
.turn span {
  display: block;
  font-size: 14px;
  font-weight: 400;
}
.turn [rel='next'] {
  grid-column: 2;
  background: #1c2a5e;
  color: #fff;
  text-align: right;
}
.turn [rel='next']::before {
  content: '→';
  content: '→' / '';
}
.turn a:hover { text-decoration: underline; }
.turn a:focus-visible {
  outline: 4px solid #c2410c;
  outline-offset: -4px;
}`,
    see: ['nav', 'link-next-prev', 'aria-label', 'make-pagination', 'make-related-posts', 'css:grid-column', 'css:content'],
    kw: '이전 글 다음 글 버튼 앞뒤 글 이동 연재 시리즈 넘기기 페이지 화살표 prev next',
  },
  {
    id: 'make-download-box', name: '내려받기 상자', ko: '파일 모양과 크기까지', cat: 'mpart', lv: 2, kind: 'make',
    easy: '파일 하나를 받아 가게 하는 상자예요. 무슨 파일인지, 얼마나 큰지, 언제 고친 것인지를 누르기 전에 알려 줘요.',
    pro: 'download 의 값은 저장될 이름이에요. 서버의 파일 이름이 알아볼 수 없는 글자여도 받는 사람에게는 ‘제주-걷기-지도’ 로 남아요. 링크 글에도 무엇을 받는지와 파일의 갈래, 크기를 적어요. 링크만 모아 듣는 사람도 누르기 전에 알 수 있어요. 받지 않고 보기만 할 사람을 위해 download 가 없는 링크를 하나 더 뒀어요. 왼쪽의 종이는 clip-path 로 귀퉁이를 접어 그린 꾸밈이에요.',
    tips: ['전용 프로그램이 있어야 열리는 파일이면 PDF 도 함께 둬요. 휴대폰에서는 못 여는 사람이 많아요.', '파일을 바꾸면 고친 날도 바꿔 적어요. 옛 지도를 가진 사람이 새것이 나왔는지 그것으로 알아요.', '크기를 손으로 적으면 파일을 바꿀 때 틀리기 쉬워요. 서버가 재서 적게 해요.'],
    code: `<section class="get" aria-labelledby="get-name">
  <h2 id="get-name">제주 걷기 지도</h2>
  <p><time datetime="2026-12-20">12월 20일</time>에 고쳤어요</p>
  <a href="mountain.svg" download="제주-걷기-지도.svg">
    지도 내려받기 (SVG, 0.3KB)
  </a>
  <a href="mountain.svg">먼저 보기</a>
</section>`,
    css: `.get {
  display: grid;
  grid-template-columns: 84px 1fr;
  gap: 0 20px;
  box-sizing: border-box;
  width: 340px;
  max-width: 100%;
  padding: 20px;
  border: 2px dashed #6b7280;
  border-radius: 20px;
  background: #f1f4f8;
}
.get::before {
  content: 'SVG';
  content: 'SVG' / '';
  display: grid;
  grid-row: 1 / span 4;
  place-content: end center;
  height: 112px;
  padding-bottom: 14px;
  box-sizing: border-box;
  background:
    linear-gradient(45deg, #7a2410 50%, #0000 0) 100% 0 / 39% 29% no-repeat,
    #d9480f;
  clip-path: polygon(0 0, 61% 0, 100% 29%, 100% 100%, 0 100%);
  color: #fff;
  font-size: 24px;
  font-weight: 900;
}
.get h2 {
  margin: 0;
  font-size: 21px;
  line-height: 1.3;
}
.get p {
  margin: 0 0 8px;
  color: #4a4f5e;
}
.get a {
  color: #1b1d22;
  font-weight: 700;
  line-height: 44px;
  text-align: center;
}
.get [download] {
  border-radius: 12px;
  background: #1b1d22;
  color: #fff;
  font-size: 15px;
  text-decoration: none;
}
.get a:focus-visible {
  outline: 3px solid #d9480f;
  outline-offset: 2px;
}`,
    see: ['attr-download', 'idea-link-text', 'make-file-list', 'time', 'css:clip-path', 'css:make-btn-download', 'js:http-206'],
    kw: '파일 다운로드 버튼 자료 받기 첨부 파일 용량 표시 PDF 받기 이름 바꿔 저장 download file',
  },
  {
    id: 'make-route-steps', name: '갈아타는 길', ko: '걷고, 타고, 갈아타기', cat: 'mpart', lv: 2, kind: 'make',
    easy: '어디까지 걷고 무엇을 타고 어디서 내리는지 차례로 적은 길 안내예요. 모두 얼마나 걸리는지를 맨 위에 가장 크게 적어요.',
    pro: '차례가 바뀌면 못 가는 길이라 ol 이에요. 걸리는 시간도 time 으로 적을 수 있어요. datetime 의 PT1H50M 은 1시간 50분이라는 뜻이에요. 왼쪽의 굵은 길은 li 마다 ::before 로 그렸어요. 걷는 곳은 점선, 버스는 파랑, 배는 청록이라 갈아타는 자리가 한눈에 보여요. 무엇을 타는지는 글에도 적어 뒀으니 색을 못 보아도 돼요.',
    tips: ['기다리는 시간과 갈아타러 걷는 시간도 넣어요. 빼고 적으면 한 번도 제시간에 닿지 못해요.', '계단만 있는 길인지 적어요. 휠체어와 유아차, 큰 가방을 든 사람은 다른 길로 가야 해요.', '타는 곳의 이름은 표지판에 적힌 그대로 적어요. 낯선 곳에서는 글자를 견주며 찾아요.'],
    code: `<section class="route" aria-labelledby="route-name">
  <h2 id="route-name">
    공항에서 섬까지
    <time datetime="PT1H50M">1시간 50분</time>
  </h2>
  <ol role="list">
    <li>
      <strong>걷기 5분</strong>
      2번 문으로 나가요
    </li>
    <li class="bus">
      <strong>버스 201번, 1시간 10분</strong>
      부두 앞에서 내려요
    </li>
    <li class="boat">
      <strong>배, 35분</strong>
      기다리는 15분까지 넣었어요
    </li>
  </ol>
</section>`,
    css: `.route {
  width: 320px;
  max-width: 100%;
}
.route h2 {
  margin: 0 0 8px;
  font-size: 17px;
  line-height: 1.3;
}
.route time {
  display: block;
  font-size: 34px;
  line-height: 1.2;
}
.route ol {
  margin: 0;
  padding: 0;
  list-style: none;
}
.route li {
  position: relative;
  min-height: 46px;
  padding: 0 0 4px 42px;
  color: #4a4f5e;
}
.route li::before {
  content: '';
  position: absolute;
  inset: 4px auto -4px 8px;
  width: 16px;
  background: radial-gradient(circle, #6b7280 5px, #0000 6px) 0 0 / 16px 16px;
}
.route .bus { min-height: 68px; }
.route .bus::before {
  border-radius: 8px;
  background: #1d5fd1;
}
.route .boat::before {
  border-radius: 8px;
  background: #0c8c7c;
}
.route strong {
  display: block;
  color: #1b1d22;
  font-size: 18px;
}`,
    see: ['ol', 'time', 'attr-datetime', 'make-itinerary', 'make-steps', 'make-map-embed', 'css:make-timeline', 'css:make-subway-line'],
    kw: '환승 안내 대중교통 길찾기 경로 버스 지하철 갈아타기 소요 시간 가는 방법 route transfer',
  },
] satisfies HtmlEntry[]

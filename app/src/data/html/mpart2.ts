// 만들기 · 부품(더하기): 사진 목록 · 자주 묻는 질문 · 큰 메뉴 · 파일 목록 · 쿠폰 · 점수판처럼 쪽마다 하나씩 들어가는 조각
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'make-gallery-list', name: '사진 목록', ko: '사진마다 한 줄 설명', cat: 'mpart', lv: 2, kind: 'make',
    easy: '사진 여러 장을 한 줄 설명과 함께 늘어놓은 목록이에요. 첫 장을 크게 두면 무엇을 찍은 사진들인지 먼저 보여요.',
    pro: '사진과 설명을 figure 하나로 묶어서 어느 글이 어느 사진의 것인지 HTML 에 남겨요. alt 에는 눈에 보이는 것을, figcaption 에는 사진만 봐서는 모르는 때와 곳을 적었어요. loading="lazy" 는 둘째 장부터 붙여요. 첫 장은 들어오자마자 보이는 것이라 미루면 오히려 늦게 떠요. 필름의 구멍은 border-block 에 준 흰 점선이에요.',
    tips: ['누르면 크게 보이게 하려면 큰 그림 파일로 가는 링크로 감싸요. JS 가 멈춰도 사진은 열려요.', '같은 크기로 자를 때는 object-fit: cover 를 써요. 얼굴이 잘리면 object-position 으로 보일 곳을 옮겨요.'],
    code: `<h3 id="roll">제주에서 찍은 사진</h3>
<ul class="film" role="list" aria-labelledby="roll">
  <li>
    <figure>
      <img src="mountain.svg" width="160" height="100"
        alt="초록 산 위에 해가 떠 있어요">
      <figcaption>첫날, 오름에 오르기 전</figcaption>
    </figure>
  </li>
  <li>
    <figure>
      <img src="night.svg" width="100" height="140" loading="lazy"
        alt="남색 밤하늘에 달과 별이 있어요">
      <figcaption>그날 밤 숙소 앞</figcaption>
    </figure>
  </li>
  <li>
    <figure>
      <img src="weather.svg" width="120" height="90" loading="lazy"
        alt="해가 구름에 반쯤 가렸어요">
      <figcaption>떠나던 아침</figcaption>
    </figure>
  </li>
</ul>`,
    css: `#roll {
  margin: 0 0 14px;
  font: 800 20px system-ui;
}
.film {
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 12px 10px;
  box-sizing: border-box;
  width: min(330px, 100%);
  margin: 6px 0;
  padding: 12px 10px;
  border-block: 10px dashed #f6f1e3;
  background: #17191d;
  box-shadow: 0 6px #17191d, 0 -6px #17191d;
  list-style: none;
}
.film li:first-child { grid-row: span 2; }
.film figure {
  display: flex;
  flex-direction: column;
  height: 100%;
  margin: 0;
}
.film img {
  flex: 1 0 76px;
  width: 100%;
  min-height: 0;
  object-fit: cover;
}
.film figcaption {
  padding-top: 5px;
  color: #ffc46b;
  font: 600 13px/1.4 system-ui;
}`,
    see: ['figure', 'vs-alt-figcaption', 'idea-lazy-loading', 'role-list', 'make-gallery-page', 'css:make-gallery', 'css:object-fit'],
    kw: '갤러리 앨범 사진첩 사진 설명 캡션 여행 사진 필름 gallery 이미지 목록 포토',
  },
  {
    id: 'make-faq', name: '자주 묻는 질문', ko: '접지 않고 다 보이기', cat: 'mpart', lv: 2, kind: 'make',
    easy: '사람들이 자꾸 묻는 것과 그 답을 접지 않고 다 펼쳐 둔 목록이에요. 질문이 열 개 안쪽이면 이렇게 두는 쪽이 읽기 쉬워요.',
    pro: '질문을 h3 로 적으면 낭독기에서 제목만 넘기며 질문을 훑어요. dl 의 dt 로 적으면 그 안에 제목 태그를 못 넣어서 그렇게 할 수 없어요. 질문마다 id 가 있으니 주소 끝에 #rain 을 붙이면 그 질문으로 바로 가고, :target 이 그 질문만 노랗게 칠해요. 누가 물어 오면 답을 다시 쓰지 않고 그 주소를 보내요. Q 와 A 는 CSS 로 그려서 복사할 때 안 따라와요.',
    tips: ['질문은 사람이 정말로 묻는 말로 적어요. ‘환불 규정’ 보다 ‘돈을 돌려받을 수 있나요?’ 가 눈에 잘 걸려요.', '답은 ‘돼요’ 나 ‘안 돼요’ 부터 적어요. 까닭은 그다음이에요.', '답이 길고 질문이 많아지면 접는 쪽이 나아요. 그때도 많이 묻는 셋쯤은 펼쳐 둬요.'],
    code: `<section class="faq" aria-labelledby="faq">
  <h2 id="faq">자주 묻는 질문</h2>
  <h3 id="rain">비가 와도 떠나나요?</h3>
  <p>네, 떠나요. 비옷은 저희가 챙겨요.
    바람이 세면 전날 저녁에 알려 드려요.</p>
  <h3 id="late">늦으면 기다려 주나요?</h3>
  <p>10분까지 기다려요. 그 뒤에는 다음 모임으로 옮겨 드려요.</p>
  <h3 id="refund">돈을 돌려받을 수 있나요?</h3>
  <p>네, 사흘 전까지는 모두 돌려 드려요.</p>
</section>`,
    css: `.faq {
  box-sizing: border-box;
  width: min(330px, 100%);
  padding: 16px 18px;
  border-radius: 4px 28px;
  background: #dff5e8;
  color: #11301f;
}
.faq h2 {
  margin: 0 0 12px;
  font: 800 22px system-ui;
}
.faq :is(h3, p) {
  display: grid;
  grid-template-columns: 32px 1fr;
  gap: 10px;
  margin: 0;
  font: 16px/1.5 system-ui;
}
.faq h3 {
  align-items: center;
  border-radius: 99px;
  font-weight: 800;
}
.faq p { padding: 4px 0 14px; }
.faq h3::before {
  content: 'Q';
  content: 'Q' / '';
  border-radius: 50%;
  background: #0b6b45;
  color: #fff;
  line-height: 32px;
  text-align: center;
}
.faq p::before {
  content: 'A';
  content: 'A' / '';
  color: #0b6b45;
  font-weight: 800;
  text-align: center;
}
.faq :target { background: #ffe45e; }`,
    see: ['make-accordion', 'idea-heading-structure', 'idea-fragment-links', 'dl', 'why-anchor-jump', 'css:target'],
    kw: 'FAQ 에프에이큐 질문과 답 질문 답변 Q&A 큐앤에이 도움말 궁금한 점 묻고 답하기 고객센터',
  },
  {
    id: 'make-quote-block', name: '따온 글', ko: '어디서 온 말인지까지', cat: 'mpart', lv: 2, kind: 'make',
    easy: '책이나 글의 한 대목을 옮겨 싣고, 누가 쓴 어느 책의 몇 쪽인지 아래에 적는 칸이에요. 마음에 든 곳에는 형광펜을 그어요.',
    pro: '따온 글 안의 mark 는 책에 처음부터 있던 표시가 아니라, 옮긴 사람이 그었다는 뜻이에요. 글쓴이가 힘주어 쓴 곳이면 em 이나 strong 을 써요. 그래서 누가 그었는지도 아래에 적어 뒀어요. cite 에는 사람 이름이 아니라 책 이름을 넣어요. 중간을 건너뛰고 옮겼으면 그 자리에 […] 를 남겨요. 없으면 붙어 있던 글로 읽혀요.',
    tips: ['길게 옮길수록 허락이 있어야 해요. 내 글이 주가 되고 따온 글은 거드는 만큼만 실어요.', '옮긴 글은 맞춤법이 틀려도 고치지 않아요. 고쳤으면 고쳤다고 적어요.'],
    code: `<figure class="passage">
  <blockquote>
    <p>지도는 비를 그리지 않아요. <mark>그래서 비 오는 날에는
    지도에 없는 길이 보여요.</mark> […] 젖은 돌담을 따라
    골목 끝까지 걸었어요.</p>
  </blockquote>
  <figcaption>
    나래, <cite>비를 그린 지도</cite>, 27쪽
    <small>형광펜은 옮긴 사람이 그었어요.</small>
  </figcaption>
</figure>`,
    css: `.passage {
  position: relative;
  box-sizing: border-box;
  width: min(320px, 100%);
  margin: 0;
  padding: 26px 44px 18px 26px;
  border-left: 1px solid #d9cba6;
  background: linear-gradient(90deg, #e9dfc4, #fdf9ee 28px);
  box-shadow: 4px 3px 0 #efe6cd, 8px 6px 0 #ddd0ab;
  color: #33291a;
}
.passage::before {
  content: '';
  position: absolute;
  top: 0;
  right: 14px;
  width: 20px;
  height: 74px;
  background: #c02a37;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 84%, 0 100%);
}
.passage blockquote { margin: 0; }
.passage p {
  margin: 0 0 18px;
  font: 18px/1.85 serif;
}
.passage mark {
  background: linear-gradient(#0000 40%, #ffe04d 40% 88%, #0000 88%);
  color: inherit;
}
.passage figcaption {
  font-size: 15px;
  text-align: right;
}
.passage cite {
  font-style: normal;
  font-weight: 700;
}
.passage small {
  display: block;
  color: #6b5a3a;
  font-size: 13px;
}`,
    see: ['blockquote', 'cite', 'mark', 'vs-quote', 'make-review', 'css:make-quote-mark', 'css:make-bookmark'],
    kw: '인용문 인용구 발췌 책 구절 글귀 명언 출처 표시 밑줄 긋기 책갈피 quote',
  },
  {
    id: 'make-stats', name: '숫자로 보기', ko: '큰 수 셋과 그 뜻', cat: 'mpart', lv: 2, kind: 'make',
    easy: '자랑하고 싶은 수 서넛을 아주 크게 적은 칸이에요. 글을 안 읽고 내려가는 사람도 수는 보고 가요.',
    pro: '이름과 값의 짝이라 dl 로 적어요. dt 와 dd 를 짝마다 div 로 감싸도 되고, dl 바로 안에서 div 는 이렇게 묶을 때만 써요. HTML 에는 이름을 먼저 적고 CSS 의 row-reverse 로 수를 앞세웠어요. 그래서 눈에는 수가 먼저 들어오지만, 낭독기는 무슨 수인지부터 읽어요. ‘3만 6천’ 처럼 줄여 쓴 수에는 data 의 value 로 정확한 수를 함께 적어 둬요. 화면에는 안 보이고 프로그램이 읽어 가요.',
    tips: ['0부터 차르르 올라가게 꾸밀 때도 HTML 에는 끝 수를 적어 둬요. JS 가 늦으면 0 만 보고 지나가요.', '언제까지 센 수인지 함께 적어요. 날짜가 없는 수는 낡았는지 알 길이 없어요.', '수는 서넛이면 넉넉해요. 여덟 개가 되면 하나도 기억에 안 남아요.'],
    code: `<section class="stats" aria-labelledby="stats">
  <h3 id="stats">여행 기록이 이만큼 모였어요</h3>
  <dl>
    <div>
      <dt>쓰는 사람</dt>
      <dd><data value="36420">3만 6천</data>명</dd>
    </div>
    <div>
      <dt>다녀온 도시</dt>
      <dd>128곳</dd>
    </div>
    <div>
      <dt>비가 안 온 날</dt>
      <dd>61%</dd>
    </div>
  </dl>
  <p><time datetime="2026-11">2026년 11월</time>까지 센 수예요.</p>
</section>`,
    css: `.stats {
  box-sizing: border-box;
  width: min(330px, 100%);
  padding: 18px 20px 14px;
  background: #c2330a;
  color: #fff;
}
.stats h3 {
  margin: 0;
  font: 700 17px system-ui;
}
.stats dl { margin: 8px 0 12px; }
.stats dl > div {
  display: flex;
  flex-direction: row-reverse;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  border-bottom: 1px solid #ffffff70;
}
.stats dt { font-size: 15px; }
.stats dd {
  margin: 0;
  font: 800 43px/1.4 system-ui;
  letter-spacing: -2px;
}
.stats p {
  margin: 0;
  font-size: 14px;
}`,
    see: ['dl', 'data', 'time', 'vs-dl-table', 'css:flex-direction', 'css:make-number-up'],
    kw: '통계 숫자 강조 실적 지표 카운터 누적 회원 수 큰 숫자 성과 stats KPI',
  },
  {
    id: 'make-team', name: '함께하는 사람들', ko: '얼굴과 맡은 일', cat: 'mpart', lv: 2, kind: 'make',
    easy: '모임을 꾸리는 사람들의 얼굴과 이름, 맡은 일을 늘어놓은 목록이에요. 누구에게 무엇을 물어야 하는지 바로 알게 해요.',
    pro: '얼굴 그림은 symbol 로 한 번만 적고 use 로 네 번 불러요. symbol 은 적은 자리에는 안 그려지고 부른 곳에만 나와요. use 안쪽은 .team path 같은 선택자로 고를 수 없지만 color 는 물려받아요. 그래서 fill 을 currentColor 로 적고 li 의 color 만 바꿔서 사람마다 옷 색을 달리했어요. 바로 아래에 이름이 있으니 그림은 aria-hidden 으로 낭독기에서 빼요.',
    tips: ['‘매니저’ 같은 직함보다 ‘숙소 예약’ 처럼 하는 일을 적어요. 누구에게 물어볼지 고르는 데는 그쪽이 쓸모 있어요.', '얼굴 사진을 실을 때는 본인에게 먼저 물어요. 그만둔 사람은 그날 내려요.'],
    code: `<svg class="hide" aria-hidden="true">
  <symbol id="face" viewBox="0 0 80 84">
    <path fill="currentColor" d="M4 84c0-24 14-34 36-34s36 10 36 34z"/>
    <circle cx="40" cy="36" r="19" fill="#fff"/>
    <path fill="currentColor" d="M20 32a20 21 0 0 1 40 0q-20-8-40 0z"/>
    <path fill="none" stroke="#1f2430" stroke-width="2.5"
      stroke-linecap="round" d="M33 37v3m14-3v3m-13 6q6 5 12 0"/>
  </symbol>
</svg>
<h3 id="team">길을 여는 네 사람</h3>
<ul class="team" role="list" aria-labelledby="team">
  <li>
    <svg aria-hidden="true"><use href="#face"/></svg>
    <h4>봄</h4>
    <p>길 찾기</p>
  </li>
  <li>
    <svg aria-hidden="true"><use href="#face"/></svg>
    <h4>가람</h4>
    <p>숙소 예약</p>
  </li>
  <li>
    <svg aria-hidden="true"><use href="#face"/></svg>
    <h4>나래</h4>
    <p>사진 찍기</p>
  </li>
  <li>
    <svg aria-hidden="true"><use href="#face"/></svg>
    <h4>하늘</h4>
    <p>돈 관리</p>
  </li>
</ul>`,
    css: `.hide {
  position: absolute;
  width: 0;
  height: 0;
}
#team {
  margin: 0 0 12px;
  font: 800 20px system-ui;
}
.team {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(62px, 1fr));
  gap: 8px;
  width: min(330px, 100%);
  margin: 0;
  padding: 0;
  list-style: none;
}
.team li {
  overflow: hidden;
  padding-top: 20px;
  border-radius: 99px 99px 10px 10px;
  background: #ffe0cc;
  color: #c2410c;
  text-align: center;
}
.team li:nth-child(2) {
  background: #d3e4ff;
  color: #1d56b8;
}
.team li:nth-child(3) {
  background: #d6f1de;
  color: #14713f;
}
.team li:nth-child(4) {
  background: #e9ddff;
  color: #6a35b5;
}
.team svg {
  display: block;
  width: 100%;
  aspect-ratio: 80 / 84;
}
.team :is(h4, p) {
  margin: 0;
  background: #1f2430;
  color: #fff;
  font: 14px/1.4 system-ui;
}
.team h4 {
  padding-top: 8px;
  font-weight: 800;
}
.team p { padding-bottom: 9px; }`,
    see: ['svg-symbol', 'svg-use', 'svg-currentcolor', 'role-list', 'make-profile-card', 'css:make-avatar'],
    kw: '팀 소개 구성원 멤버 직원 담당자 만든 사람들 조직도 얼굴 프로필 목록 team',
  },
  {
    id: 'make-logo-list', name: '함께하는 곳', ko: '한 색으로 맞춘 로고', cat: 'mpart', lv: 2, kind: 'make',
    easy: '함께 일하는 곳의 로고를 늘어놓은 칸이에요. 색이 제각각인 로고를 회색 하나로 맞추고, 가리킨 것만 제 색으로 보여 줘요.',
    pro: '여기 로고는 SVG 라 stroke 를 currentcolor 로 두고 글자색만 바꿔요. 받은 로고가 그림 파일이면 filter: grayscale(1) 로 맞춰요. 제 색은 li 마다 --c 에 적어 두고, 마우스를 올리거나 초점이 오면 꺼내 써요. 이름을 글로 적었으니 그림은 aria-hidden 으로 숨겨요. 로고 그림만 둘 때는 alt 에 곳 이름을 적고 ‘로고’ 라는 말은 빼요.',
    tips: ['로고에는 쓰는 규칙이 따로 있어요. 색을 바꿔도 되는지, 둘레를 얼마나 비워야 하는지 먼저 물어봐요.', '키를 똑같이 맞추면 옆으로 긴 로고가 훨씬 커 보여요. max-height 와 max-width 를 함께 정해요.'],
    code: `<section class="partners" aria-labelledby="partners">
  <h3 id="partners">함께하는 곳</h3>
  <ul role="list">
    <li>
      <a href="#">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 12 12 4l10 8M5 10v10h14V10"/>
        </svg>
        파란 지붕
      </a>
    </li>
    <li>
      <a href="#">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 9h11a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3"/>
        </svg>
        바람길
      </a>
    </li>
    <li>
      <a href="#">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 15h20l-3 5H5zM12 15V3l7 9h-7"/>
        </svg>
        새벽배
      </a>
    </li>
    <li>
      <a href="#">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 18a5 5 0 1 1 1-9.8A6 6 0 0 1 19 11a3.5 3.5 0 0 1 0 7z"/>
        </svg>
        구름사진관
      </a>
    </li>
  </ul>
</section>`,
    css: `.partners { width: min(330px, 100%); }
.partners h3 {
  margin: 0 0 10px;
  font: 700 15px system-ui;
  text-align: center;
}
.partners ul {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1px;
  margin: 0;
  padding: 1px 0;
  background: #cfd4dc;
  list-style: none;
}
.partners li {
  --c: #1d5fbf;
  background: #fff;
}
.partners li:nth-child(2) { --c: #b8430b; }
.partners li:nth-child(3) { --c: #0c6f66; }
.partners li:nth-child(4) { --c: #7a3fb0; }
.partners a {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 76px;
  color: #5c6370;
  font: 900 18px system-ui;
  letter-spacing: -1px;
  text-decoration: none;
}
.partners li:nth-child(even) a { font-family: serif; }
.partners a:is(:hover, :focus-visible) { color: var(--c); }
.partners svg {
  width: 30px;
  fill: none;
  stroke: currentcolor;
  stroke-width: 2.4;
  stroke-linejoin: round;
}`,
    see: ['svg-currentcolor', 'idea-alt-text', 'aria-hidden', 'role-list', 'css:filter', 'css:val-currentcolor'],
    kw: '협력사 후원사 제휴 파트너 고객사 로고 모음 흑백 로고 회색 로고 스폰서 partners',
  },
  {
    id: 'make-audio-player', name: '녹음 듣기', ko: '소리와 받아 적은 글', cat: 'mpart', lv: 2, kind: 'make',
    easy: '녹음한 소리를 듣고, 받아 적은 글을 펼쳐 읽고, 파일로도 받는 칸이에요. 소리를 켤 수 없는 곳에서는 글로 읽어요.',
    pro: 'controls 만 적으면 재생 단추와 막대, 소리 크기까지 브라우저가 그려 주고 키보드로도 다 돼요. 대신 생김새는 브라우저마다 다르고, CSS 로는 너비와 높이쯤만 바꿔요. preload="metadata" 는 길이 같은 앞머리 정보만 먼저 받아요. 받아 적은 글에는 말뿐 아니라 빗소리 같은 소리도 괄호로 적어요. download 의 값은 저장될 이름이에요. 같은 출처의 파일일 때만 그 이름을 써요.',
    tips: ['저절로 틀지 않아요. 막는 브라우저가 많고, 낭독기의 말소리도 덮어 버려요.', '긴 녹음은 wav 대신 mp3 나 m4a 로 올려요. 같은 길이라도 크기가 열 배쯤 작아요.'],
    code: `<section class="tape">
  <h3 id="tape">제주에서 녹음한 빗소리</h3>
  <audio controls preload="metadata" src="beep.wav"
    aria-labelledby="tape"></audio>
  <details>
    <summary>받아 적은 글</summary>
    <p>(빗방울이 우산에 떨어져요)<br>
    나래: 들려요? 여기는 아직 비가 와요.</p>
  </details>
  <a href="beep.wav" download="제주-빗소리.wav">내려받기 (wav, 2KB)</a>
</section>`,
    css: `.tape {
  box-sizing: border-box;
  width: min(320px, 100%);
  padding: 14px 16px;
  border-radius: 16px;
  background: #35322f;
  color: #fff;
  font-size: 15px;
}
.tape h3 {
  margin: 0 0 14px;
  padding: 10px 16px 14px;
  border-top: 12px solid #e8590c;
  border-radius: 8px;
  background: #fff2dc;
  color: #2b2119;
  font: 700 17px system-ui;
}
.tape h3::after {
  content: '';
  display: block;
  height: 56px;
  margin-top: 10px;
  border-radius: 99px;
  background:
    radial-gradient(circle at 24% 50%, #fff 8px, #0000 9px),
    radial-gradient(circle at 76% 50%, #fff 8px, #0000 9px),
    radial-gradient(circle at 24% 50%, #6b3f22 24px, #0000 25px),
    radial-gradient(circle at 76% 50%, #6b3f22 19px, #0000 20px),
    #1d1a18;
}
.tape audio {
  display: block;
  width: 100%;
  height: 44px;
}
.tape summary { line-height: 44px; }
.tape p {
  margin: 0 0 8px;
  padding-left: 14px;
  border-left: 3px solid #ff9a5c;
}
.tape a {
  display: inline-block;
  color: #ffb98a;
  line-height: 44px;
}`,
    see: ['audio', 'attr-download', 'idea-captions', 'details', 'make-video-card', 'css:make-audio-player', 'js:audio-play'],
    kw: '오디오 재생 음성 듣기 팟캐스트 라디오 녹음 파일 카세트 소리 넣기 mp3 대본 player',
  },
  {
    id: 'make-lyrics', name: '노랫말', ko: '절과 후렴, 지금 부를 줄', cat: 'mpart', lv: 2, kind: 'make',
    easy: '노래의 가사를 절과 후렴으로 나눠 적은 칸이에요. 지금 부를 줄만 하얗게 밝혀서 따라 부르기 쉬워요.',
    pro: '노랫말은 줄이 바뀌는 자리도 글의 한 부분이라 br 로 나눠요. 절과 절 사이는 br 을 두 번 쓰지 않고 p 를 새로 열어요. 줄마다 span 으로 감싼 것은 나중에 JS 가 한 줄씩 가리키려고 그런 거예요. 노래가 흐르면 audio 의 currentTime 을 보고 aria-current 를 다음 줄로 옮겨요. 낭독기는 그 줄에 닿았을 때 지금 항목이라고 알려 주고, 옮겨 갈 때마다 끼어들어 읽지는 않아요.',
    tips: ['남의 노랫말은 짧아도 저작권이 있어요. 사이트에 실으려면 허락을 받아요.', '따라 내려가게 만들 때는 사람이 직접 굴리면 잠깐 멈춰요. 읽던 자리를 뺏기면 답답해요.'],
    code: `<section class="lyrics" aria-labelledby="song">
  <h3 id="song">우산은 하나</h3>
  <p>
    <span>비가 그친 줄 알고</span><br>
    <span>먼저 나선 골목길</span>
  </p>
  <p>
    <b>후렴</b><br>
    <span aria-current="true">우산은 하나, 어깨는 둘</span><br>
    <span>천천히 가도 괜찮아</span>
  </p>
  <p>
    <span>버스가 지나가도</span><br>
    <span>우리는 그냥 걸었지</span>
  </p>
</section>`,
    css: `.lyrics {
  box-sizing: border-box;
  width: min(330px, 100%);
  padding: 20px 22px;
  border-radius: 20px;
  background: linear-gradient(160deg, #2b1263, #8a1f63);
  color: #d9c8ee;
}
.lyrics h3 {
  margin: 0 0 12px;
  color: #ffd479;
  font: 700 15px system-ui;
}
.lyrics p {
  margin: 0 0 14px;
  font: 700 19px/1.65 system-ui;
}
.lyrics p:last-child { margin: 0; }
.lyrics b {
  padding: 3px 10px;
  border-radius: 99px;
  background: #ffffff2e;
  color: #fff;
  font-size: 13px;
}
.lyrics [aria-current] {
  color: #fff;
  font-size: 25px;
  letter-spacing: -1px;
}`,
    see: ['br', 'aria-current', 'audio', 'idea-captions', 'make-audio-player', 'js:text-track'],
    kw: '가사 노래 가사 싱크 가사 후렴 절 노래방 자막 시 줄바꿈 lyrics 음악 가사창',
  },
  {
    id: 'make-notice-bar', name: '한 줄 공지', ko: '닫으면 기억하는 띠', cat: 'mpart', lv: 2, kind: 'make', w: 380,
    easy: '모든 쪽 맨 위에 거는 급한 소식 한 줄이에요. 닫기를 누르면 서버가 기억해서, 다음 쪽부터는 나오지 않아요.',
    pro: '닫기를 폼으로 만들어서 JS 없이도 돼요. 누르면 read=1224 가 서버로 가요. 서버는 그 번호를 쿠키에 적고, 보던 쪽을 띠 없이 다시 보내요. 값이 공지의 번호라서 새 공지가 나오면 닫았던 사람에게도 다시 보여요. 처음부터 있는 띠라 role="alert" 은 안 달았어요. 그 역할은 나중에 끼어든 글을 읽어 주는 것이라, 처음부터 있던 글에는 조용할 때가 많아요.',
    tips: ['대피하라는 소식처럼 놓치면 큰일인 공지에는 닫기를 달지 않아요.', '내릴 때를 정해 놓고 서버가 알아서 내리게 해요. 지난 공지가 걸려 있으면 다른 글도 못 믿게 돼요.'],
    code: `<aside class="notice" aria-label="공지">
  <p><b>오늘 제주 가는 배가 모두 쉬어요.</b>
    <a href="#">표 바꾸는 법</a></p>
  <form action="#" method="post">
    <button name="read" value="1224" aria-label="공지 닫기">✕</button>
  </form>
</aside>
<main class="page">
  <h1>어디로 떠날까요?</h1>
  <p>서울, 부산, 제주, 강릉, 전주의 날씨를 모았어요.</p>
</main>`,
    css: `.notice {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 8px 8px 16px;
  border-bottom: 10px solid;
  border-image: repeating-linear-gradient(
    -45deg, #1d1d1f 0 12px, #ffd43b 12px 24px) 10;
  background: #ffd43b;
  color: #1d1d1f;
  font: 16px/1.4 system-ui;
}
.notice p {
  flex: 1;
  margin: 0;
}
.notice a {
  display: inline-block;
  color: inherit;
  line-height: 40px;
}
.notice button {
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: #1d1d1f;
  color: #fff;
  font: 700 17px system-ui;
}
.page { padding: 20px 16px; }
.page h1 {
  margin: 0 0 8px;
  font: 800 26px system-ui;
}
.page p { margin: 0; }`,
    see: ['aside', 'attr-formaction', 'role-alert', 'idea-live-region', 'css:make-banner', 'js:idea-cookie-session'],
    kw: '공지 띠 상단 배너 알림 바 긴급 공지 다시 보지 않기 하루 동안 보지 않기 닫기 notice bar',
  },
  {
    id: 'make-cookie-banner', name: '쿠키 동의 띠', ko: '거절도 똑같이 쉽게', cat: 'mpart', lv: 2, kind: 'make', w: 380,
    easy: '방문 기록을 세는 쿠키를 받아도 되는지 묻는 띠예요. 받기와 안 받기를 같은 크기로 나란히 둬서 어느 쪽이든 한 번에 골라요.',
    pro: 'HTML 에서는 맨 앞에 적고 CSS 로 화면 아래에 붙였어요. 그래서 Tab 을 누르면 이 물음부터 만나요. 맨 뒤에 적으면 키보드로 쓰는 사람은 글을 다 지나서야 닿아요. 두 단추 모두 폼을 보내고, 누른 것의 값만 가요. 뒤를 어둡게 덮는 창으로 만들지 않아서, 고르지 않아도 글은 읽을 수 있어요.',
    tips: ['고르기 전에는 세는 스크립트를 불러오지 않아요. 띠만 띄우고 먼저 심으면 물어본 뜻이 없어요.', '로그인이나 장바구니처럼 없으면 안 되는 쿠키는 묻지 않아도 돼요. 무엇에 쓰는지만 적어 둬요.', '떠 있는 띠 밑에 초점이 숨어요. html 에 scroll-padding-bottom 을, body 에 padding-bottom 을 띠 높이만큼 줘요.'],
    code: `<form class="cookies" action="#" method="post"
  aria-labelledby="ask">
  <h2 id="ask">쿠키를 받아도 될까요?</h2>
  <p>어떤 글이 많이 읽히는지 세는 데 써요.
    안 받아도 글은 다 보여요. <a href="#">자세히 보기</a></p>
  <button name="cookie" value="need">안 받을래요</button>
  <button name="cookie" value="all">받을게요</button>
</form>
<main class="page">
  <h1>강릉의 겨울 바다</h1>
  <img src="mountain.svg" alt="산 위로 해가 떠요">
  <p>새벽 여섯 시, 모래밭에는 갈매기뿐이에요.</p>
</main>`,
    css: `.cookies {
  position: fixed;
  inset: auto 8px 8px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  padding: 16px;
  border-radius: 18px;
  background: #10241c;
  color: #fff;
  font: 15px/1.5 system-ui;
}
.cookies :is(h2, p) {
  grid-column: 1 / -1;
  margin: 0;
}
.cookies h2 { font-size: 19px; }
.cookies a {
  color: #9df0c4;
  line-height: 30px;
}
.cookies button {
  height: 48px;
  border: 0;
  border-radius: 10px;
  background: #9df0c4;
  color: #10241c;
  font: 700 16px system-ui;
}
.page { padding: 14px 16px; }
.page h1 {
  margin: 0 0 8px;
  font: 800 25px system-ui;
}
.page img {
  display: block;
  width: 100%;
  height: 130px;
  object-fit: cover;
}`,
    see: ['aside', 'input-submit', 'vs-get-post', 'js:cookie', 'js:header-set-cookie', 'css:position-fixed', 'css:scroll-padding'],
    kw: '쿠키 배너 동의 창 개인정보 동의 수락 거부 모두 거부 GDPR 추적 거절 cookie consent',
  },
  {
    id: 'make-skip-nav', name: '건너뛰는 링크 줄', ko: 'Tab 을 누르면 나오는 길', cat: 'mpart', lv: 2, kind: 'make', w: 380,
    easy: '키보드로 쓰는 사람을 위한 지름길 몇 개를 맨 위에 숨겨 둔 줄이에요. Tab 을 누르면 내려오고, 고르면 그 자리로 바로 가요.',
    pro: '하나에만 초점이 가도 줄 전체가 보이게 :focus-within 을 봐요. 몇 개가 있는지 한눈에 보여서 끝까지 넘겨 볼지 정해요. 찾기 칸의 id 로 가는 링크는 자리만 옮기지 않고 그 칸에 초점까지 줘요. 크롬과 파이어폭스에서는 도착하자마자 글을 칠 수 있고, 사파리에서는 칸을 한 번 더 눌러야 해요. 숨길 때는 clip-path 로 잘라 내요. display: none 으로 숨기면 Tab 이 닿지 않아서 영영 안 나와요.',
    tips: ['셋을 넘기지 않아요. 건너뛰려고 만든 줄을 또 건너뛰어야 하면 안 돼요.', '머리가 화면에 붙어 있으면 도착한 제목이 그 밑에 가려요. main 에 scroll-margin-top 을 머리 높이만큼 줘요.'],
    code: `<nav class="skip" aria-label="건너뛰기">
  <a href="#post">본문으로</a>
  <a href="#find">찾기 칸으로</a>
  <a href="#foot">맨 아래로</a>
</nav>
<header class="top">
  <b>나의 여행 기록</b>
  <a href="#">여행지</a>
  <a href="#">날씨</a>
  <a href="#">준비물</a>
  <input type="search" id="find" name="q" aria-label="글 찾기">
</header>
<main id="post">
  <h1>전주에서 이틀</h1>
  <p>골목마다 기와지붕이 이어져요.</p>
</main>
<footer id="foot">문의: bom@example.com</footer>`,
    view: `<nav class="skip" aria-label="건너뛰기" style="clip-path:none">
  <a href="#post" style="background:#fff;color:#111">본문으로</a>
  <a href="#find">찾기 칸으로</a>
  <a href="#foot">맨 아래로</a>
</nav>
<header class="top">
  <b>나의 여행 기록</b>
  <a href="#">여행지</a>
  <a href="#">날씨</a>
  <a href="#">준비물</a>
  <input type="search" id="find" name="q" aria-label="글 찾기">
</header>
<main id="post">
  <h1>전주에서 이틀</h1>
  <p>골목마다 기와지붕이 이어져요.</p>
</main>
<footer id="foot">문의: bom@example.com</footer>`,
    css: `.skip {
  position: absolute;
  inset: 0 0 auto;
  z-index: 1;
  display: flex;
  gap: 6px;
  padding: 10px;
  background: #111;
}
.skip:not(:focus-within) { clip-path: inset(0 0 100%); }
.skip a {
  flex: 1;
  border-radius: 8px;
  color: #fff;
  font: 700 16px/44px system-ui;
  text-align: center;
}
.skip a:focus {
  background: #fff;
  color: #111;
}
.top {
  display: flex;
  flex-wrap: wrap;
  gap: 0 18px;
  padding: 14px 16px;
  background: #e6ecff;
  line-height: 40px;
}
.top b { width: 100%; }
.top input {
  flex: 1;
  min-width: 0;
  height: 40px;
  box-sizing: border-box;
  font-size: 16px;
}
#post, #foot { padding: 12px 16px; }
#post h1 {
  margin: 0;
  font: 800 25px system-ui;
}`,
    see: ['idea-skip-link', 'idea-fragment-links', 'idea-landmarks', 'nav', 'css:focus-within', 'css:clip-path', 'css:scroll-margin'],
    kw: '본문 바로가기 스킵 내비게이션 메뉴 건너뛰기 키보드 접근성 스킵 링크 바로가기 skip nav',
  },
  {
    id: 'make-mega-menu', name: '큰 펼침 메뉴', ko: '묶음으로 나눈 넓은 판', cat: 'mpart', lv: 3, kind: 'make', since: 2024, w: 560,
    easy: '갈 곳이 많은 사이트에서 이름을 누르면 머리 아래로 넓은 판이 펼쳐지는 메뉴예요. 갈 곳을 묶음마다 세로로 모아서 한눈에 훑어요.',
    pro: 'popover 와 popovertarget 이라 여닫는 데 JS 가 없어요. 판은 맨 위 층에 떠서 머리의 overflow 나 z-index 에 걸리지 않아요. 대신 머리에 position 을 적어도 기준이 되지 않아서, 머리 높이 56px 만큼 내린 inset 으로 화면에 바로 놓았어요. 머리가 sticky 라 굴려도 둘이 떨어지지 않아요. 판이 HTML 에서 멀리 있어도 단추 다음의 Tab 은 판 안으로 들어가요. 바깥을 누르거나 Esc 를 누르면 닫혀요.',
    tips: ['갈 곳이 열 개가 안 되면 큰 판까지는 필요 없어요. 내려오는 목록 하나로 넉넉해요.', '판 안의 링크가 같은 쪽의 #자리로 가면 판이 열린 채 남아요. 그때는 JS 로 hidePopover() 를 불러요.'],
    code: `<header class="bar">
  <b>여행 지도</b>
  <button popovertarget="places">여행지</button>
  <a href="#">날씨</a>
  <a href="#">준비물</a>
</header>
<nav class="mega" id="places" popover aria-label="여행지">
  <section>
    <h2>바다</h2>
    <a href="#">부산</a>
    <a href="#">강릉</a>
    <a href="#">제주</a>
  </section>
  <section>
    <h2>골목</h2>
    <a href="#">서울</a>
    <a href="#">전주</a>
  </section>
  <section>
    <h2>이번 주</h2>
    <img src="mountain.svg" alt="">
    <a href="#">눈 덮인 오름 걷기</a>
  </section>
</nav>`,
    view: `<header class="bar">
  <b>여행 지도</b>
  <button style="background:#fff;color:#0f3d3e">여행지</button>
  <a href="#">날씨</a>
  <a href="#">준비물</a>
</header>
<nav class="mega" aria-label="여행지" style="position:fixed;display:grid">
  <section>
    <h2>바다</h2>
    <a href="#">부산</a>
    <a href="#">강릉</a>
    <a href="#">제주</a>
  </section>
  <section>
    <h2>골목</h2>
    <a href="#">서울</a>
    <a href="#">전주</a>
  </section>
  <section>
    <h2>이번 주</h2>
    <img src="mountain.svg" alt="">
    <a href="#">눈 덮인 오름 걷기</a>
  </section>
</nav>`,
    css: `body { margin: 0; }
.bar {
  position: sticky;
  top: 0;
  display: flex;
  height: 56px;
  padding: 0 8px 0 20px;
  background: #0f3d3e;
  color: #fff;
  line-height: 56px;
}
.bar b {
  flex: 1;
  font-size: 20px;
}
.bar :is(a, button) {
  padding: 0 14px;
  border: 0;
  background: none;
  color: inherit;
  font: 700 16px/56px system-ui;
  text-decoration: none;
}
.bar button::after {
  content: ' ▾';
  content: ' ▾' / '';
}
.mega {
  inset: 56px 0 auto;
  box-sizing: border-box;
  width: auto;
  max-height: calc(100vh - 56px);
  margin: 0;
  padding: 18px 20px;
  border: 0;
  background: #fff;
  box-shadow: 0 14px 24px #0f3d3e40;
}
.mega, .mega:popover-open {
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px 24px;
}
.mega:popover-open { display: grid; }
.mega h2 {
  margin: 0 0 4px;
  border-bottom: 3px solid #ffb703;
  font: 800 15px/34px system-ui;
}
.mega a {
  display: block;
  color: #0f3d3e;
  font: 600 17px/42px system-ui;
  text-decoration: none;
}
.mega a:hover { background: #fff3cf; }
.mega img {
  width: 100%;
  height: 84px;
  object-fit: cover;
}`,
    see: ['attr-popovertarget', 'attr-popover', 'make-dropdown', 'make-nav', 'vs-nav-menu', 'css:popover-open', 'js:popover-api'],
    kw: '메가 메뉴 전체 메뉴 대메뉴 펼침 메뉴 넓은 메뉴 쇼핑몰 메뉴 카테고리 mega menu 팝오버 메뉴',
  },
  {
    id: 'make-side-menu', name: '묶음 옆 메뉴', ko: '접히는 묶음과 지금 쪽', cat: 'mpart', lv: 2, kind: 'make',
    easy: '쪽이 많은 안내서의 왼쪽에 세우는 메뉴예요. 쪽을 묶음으로 나눠 접어 두고, 지금 읽는 쪽이 든 묶음만 펼쳐 보여 줘요.',
    pro: '묶음마다 details 하나예요. 지금 쪽이 든 묶음에만 open 을 적고 그 링크에 aria-current="page" 를 달아요. 서버가 쪽을 만들 때 둘을 같이 적어 보내면, JS 없이도 늘 맞는 자리가 펼쳐져 있어요. name 은 일부러 안 줬어요. 줬다면 다른 묶음을 여는 순간 보던 묶음이 닫혀서, 쪽을 견주며 오가기 어려워요.',
    tips: ['summary 안에는 링크를 넣지 않아요. 누를 때 펼쳐지는지 옮겨 가는지 알 수 없어요. 묶음의 첫 쪽은 목록 맨 위에 둬요.', '휴대폰에서는 본문 위에 길게 깔려요. 메뉴 전체를 details 하나로 더 감싸서 접어 둬요.'],
    code: `<nav class="guide" aria-label="여행 안내서">
  <details>
    <summary>떠나기 전</summary>
    <ul>
      <li><a href="#">날씨 보기</a></li>
      <li><a href="#">짐 싸기</a></li>
    </ul>
  </details>
  <details open>
    <summary>제주</summary>
    <ul>
      <li><a href="#">공항에서 시내로</a></li>
      <li><a href="#" aria-current="page">오름 걷기</a></li>
      <li><a href="#">비 오는 날 갈 곳</a></li>
    </ul>
  </details>
  <details>
    <summary>돌아온 뒤</summary>
    <ul>
      <li><a href="#">사진 고르기</a></li>
      <li><a href="#">글로 남기기</a></li>
    </ul>
  </details>
</nav>`,
    css: `.guide {
  box-sizing: border-box;
  width: 230px;
  padding: 6px 0;
  border-right: 1px solid #d7cfbd;
  background: #faf6ec;
}
.guide summary {
  display: flex;
  justify-content: space-between;
  padding: 0 18px;
  color: #3a2f1c;
  font: 800 16px/46px system-ui;
  cursor: pointer;
}
.guide summary::-webkit-details-marker { display: none; }
.guide summary::after {
  content: '+';
  content: '+' / '';
  color: #8a5a12;
  font-size: 20px;
}
.guide [open] summary::after {
  content: '−';
  content: '−' / '';
}
.guide ul {
  margin: 0 0 8px 24px;
  padding: 0;
  border-left: 2px solid #e2d8c0;
  list-style: none;
}
.guide a {
  display: block;
  margin-left: -2px;
  padding-left: 16px;
  border-left: 4px solid #0000;
  color: #4d4330;
  font: 16px/40px system-ui;
  text-decoration: none;
}
.guide a:hover { text-decoration: underline; }
.guide [aria-current] {
  border-color: #b45309;
  background: #ffe9bd;
  color: #7a3606;
  font-weight: 800;
}`,
    see: ['details', 'summary', 'aria-current', 'attr-details-name', 'make-accordion', 'css:make-side-menu', 'css:pick-current-link'],
    kw: '사이드바 사이드 메뉴 왼쪽 메뉴 문서 메뉴 트리 메뉴 접는 메뉴 목차 메뉴 sidebar 내비게이션',
  },
  {
    id: 'make-file-list', name: '파일 목록', ko: '이름과 크기와 고친 날', cat: 'mpart', lv: 2, kind: 'make',
    easy: '내려받을 파일을 이름, 크기, 고친 날과 함께 늘어놓은 표예요. 받기 전에 무슨 파일이고 얼마나 큰지 알 수 있어요.',
    pro: '크기끼리, 날짜끼리 견주는 것이라 목록보다 표가 맞아요. download 에 값을 적으면 서버의 영어 이름 대신 그 이름으로 저장돼요. 종류 딱지는 손으로 달지 않고, a[href$=".mp4"] 처럼 주소의 끝을 보는 선택자가 붙여요. 정해 두지 않은 종류에는 ‘파일’ 이 붙어요. 새것부터 늘어놓은 표라서 ‘고친 날’ 칸에 aria-sort="descending" 을 적었고, 화살표도 그 속성을 보고 그려요.',
    tips: ['크기는 한 단위로 맞춰 적어요. 900KB 와 1.2MB 가 섞이면 숫자만 보고 작은 쪽을 크다고 여겨요.', '‘최종’, ‘진짜 최종’ 같은 이름 대신 날짜나 판 번호를 적어요. 받은 사람의 폴더에서도 구별돼요.'],
    code: `<table class="files">
  <caption>제주 여행 자료</caption>
  <thead>
    <tr>
      <th scope="col">이름</th>
      <th scope="col">크기</th>
      <th scope="col" aria-sort="descending">고친 날</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><a href="jeju.mp4" download="제주-바다.mp4">제주 바다</a></td>
      <td>27.8KB</td>
      <td><time datetime="2026-12-21">12.21</time></td>
    </tr>
    <tr>
      <td><a href="jeju-ko.vtt" download="제주-자막.vtt">한국어 자막</a></td>
      <td>0.2KB</td>
      <td><time datetime="2026-12-20">12.20</time></td>
    </tr>
    <tr>
      <td><a href="mountain.svg" download="오름.svg">오름 그림</a></td>
      <td>0.3KB</td>
      <td><time datetime="2026-12-18">12.18</time></td>
    </tr>
    <tr>
      <td><a href="night.svg" download="밤하늘.svg">밤하늘 그림</a></td>
      <td>0.3KB</td>
      <td><time datetime="2026-12-11">12.11</time></td>
    </tr>
  </tbody>
</table>`,
    css: `.files {
  overflow: hidden;
  width: min(330px, 100%);
  border: 1px solid #b9c0cc;
  border-collapse: separate;
  border-spacing: 0;
  border-radius: 10px;
  font-size: 15px;
}
.files caption {
  padding-bottom: 8px;
  font-size: 18px;
  font-weight: 800;
  text-align: left;
}
.files :is(th, td) {
  padding: 0 10px;
  line-height: 44px;
  text-align: right;
  white-space: nowrap;
}
.files :is(th, td):first-child {
  width: 100%;
  text-align: left;
}
.files thead th {
  background: #e4e8ef;
  font-size: 14px;
  line-height: 34px;
}
.files [aria-sort='descending']::after { content: ' ↓'; }
.files tbody tr:nth-child(even) { background: #f3f5f9; }
.files a {
  display: block;
  color: #1c2434;
  font-weight: 700;
}
.files a::before {
  content: '파일';
  display: inline-block;
  width: 38px;
  margin-right: 8px;
  border-radius: 4px;
  background: #5b6472;
  color: #fff;
  font: 700 12px/22px system-ui;
  text-align: center;
}
.files [href$='.mp4']::before {
  content: 'MP4';
  background: #b3261e;
}
.files [href$='.svg']::before {
  content: 'SVG';
  background: #1b7340;
}`,
    see: ['attr-download', 'aria-sort', 'table', 'make-download-box', 'css:pick-file-link', 'js:make-file-size', 'js:make-sort-table'],
    kw: '자료실 첨부 파일 다운로드 목록 내려받기 파일 크기 용량 확장자 탐색기 자료 파일 표 file list',
  },
  {
    id: 'make-changelog', name: '바뀐 점', ko: '판마다 더하고 고친 것', cat: 'mpart', lv: 2, kind: 'make',
    easy: '앱이나 사이트를 고칠 때마다 무엇이 달라졌는지 적어 두는 목록이에요. 새 판을 맨 위에 쌓고, 줄마다 더함, 고침, 뺌을 달아요.',
    pro: '판의 번호는 왼쪽 칸이 바뀔수록 큰 변화예요. 고치기만 했으면 끝 칸을, 새것을 더했으면 가운데 칸을, 쓰던 것이 안 되게 바뀌었으면 맨 앞 칸을 올려요. 소수가 아니라서 1.9 다음은 1.10 이에요. 더하고 뺀 줄이라고 ins 와 del 로 적지는 않아요. 그 둘은 이 글을 고친 자국에 써요. 여기서는 앱이 바뀐 일을 말로 적었을 뿐이에요.',
    tips: ['‘여러 오류를 고침’ 으로 뭉뚱그리지 않아요. 그 일을 겪던 사람이 제 이야기인지 알아보게 적어요.', '뺀 것에는 까닭과 대신 쓸 것을 함께 적어요.'],
    code: `<section class="log" aria-labelledby="log">
  <h2 id="log">바뀐 점</h2>
  <h3>2.0.0
    <time datetime="2026-12-20">12월 20일</time></h3>
  <ul role="list">
    <li><b class="fix">고침</b> 제주가 두 번 나오지 않아요.</li>
    <li><b class="cut">뺌</b> 흔들어서 새로 고치기. 단추를 눌러요.</li>
  </ul>
  <h3>1.10.0
    <time datetime="2026-11-28">11월 28일</time></h3>
  <ul role="list">
    <li><b class="add">더함</b> 비 오기 한 시간 전에 알려 줘요.</li>
    <li><b class="fix">고침</b> 영하의 기온에 빼기가 보여요.</li>
  </ul>
</section>`,
    css: `.log {
  box-sizing: border-box;
  width: min(330px, 100%);
  padding: 16px 18px;
  border: 2px solid #1d2333;
  border-radius: 14px;
  background: #fff;
}
.log h2 {
  margin: 0 0 10px;
  font: 800 16px system-ui;
}
.log h3 {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin: 0;
  border-bottom: 2px solid #1d2333;
  font: 800 30px/1.3 ui-monospace, monospace;
}
.log time { font: 15px system-ui; }
.log ul {
  margin: 10px 0 18px;
  padding: 0;
  list-style: none;
}
.log ul:last-child { margin-bottom: 0; }
.log li {
  display: grid;
  grid-template-columns: 46px 1fr;
  gap: 10px;
  margin-top: 8px;
  font: 15px/24px system-ui;
}
.log b {
  align-self: start;
  border-radius: 6px;
  color: #fff;
  font-size: 13px;
  text-align: center;
}
.add { background: #1b7340; }
.fix { background: #2456c4; }
.cut { background: #b3261e; }`,
    see: ['time', 'ins', 'del', 'role-list', 'make-notice-page', 'css:make-badge'],
    kw: '변경 내역 업데이트 내역 릴리스 노트 패치 노트 버전 기록 새 소식 판 번호 changelog release notes',
  },
  {
    id: 'make-schedule-list', name: '다가오는 일정', ko: '날짜가 앞에 선 목록', cat: 'mpart', lv: 2, kind: 'make',
    easy: '앞으로 열릴 모임을 날짜부터 크게 적은 목록이에요. 공연 포스터처럼 날짜, 곳, 남은 자리가 줄마다 한눈에 들어와요.',
    pro: '때가 곧 차례라서 ul 이 아니라 ol 이에요. 화면에는 12.31 처럼 짧게 적고 연도는 time 의 datetime 에 넣었어요. 신청은 일정 이름에 건 링크로 해요. 줄마다 ‘신청’ 이라는 링크를 두면, 링크만 모아 듣는 사람은 무엇을 신청하는지 몰라요. 다 찬 모임은 빼지 않고 링크만 떼요. a 에는 disabled 가 없어서, 못 누르게 하려면 href 를 지우고 까닭을 글로 적어요.',
    tips: ['지난 일정은 서버가 날짜를 보고 빼요. 손으로 지우면 꼭 하나쯤 남아서 사이트가 멈춘 것처럼 보여요.', '바뀐 일정은 그 줄에 ‘시각 바뀜’ 이라고 적어요. 먼저 본 사람은 다시 읽지 않아요.'],
    code: `<section class="tour" aria-labelledby="tour">
  <h3 id="tour">겨울 걷기 모임</h3>
  <ol role="list">
    <li>
      <time datetime="2026-12-31">12.31</time>
      <a href="#">부산 해넘이</a>
      <span>7자리</span>
    </li>
    <li class="full">
      <time datetime="2027-01-09">1.9</time>
      <b>제주 오름</b>
      <span>다 찼어요</span>
    </li>
    <li>
      <time datetime="2027-01-16">1.16</time>
      <a href="#">강릉 밤바다</a>
      <span>2자리</span>
    </li>
    <li>
      <time datetime="2027-01-23">1.23</time>
      <a href="#">전주 골목길</a>
      <span>12자리</span>
    </li>
  </ol>
</section>`,
    css: `.tour {
  box-sizing: border-box;
  width: min(330px, 100%);
  padding: 18px 18px 8px;
  background: #0b0b0f;
  color: #fff;
}
.tour h3 {
  margin: 0 0 10px;
  color: #e6ff3a;
  font: 900 30px/1.1 system-ui;
  letter-spacing: -1px;
}
.tour ol {
  margin: 0;
  padding: 0;
  list-style: none;
}
.tour li {
  display: grid;
  grid-template-columns: 64px 1fr auto;
  align-items: center;
  gap: 8px;
  border-top: 1px solid #55555f;
  line-height: 48px;
}
.tour time {
  color: #e6ff3a;
  font: 900 25px/1 system-ui;
  letter-spacing: -1px;
}
.tour :is(a, b) {
  color: inherit;
  font-size: 17px;
  font-weight: 700;
}
.tour span { font-size: 14px; }
.tour .full :is(time, b, span) { color: #9c9ca8; }
.tour .full b { text-decoration: line-through; }`,
    see: ['time', 'ol', 'make-itinerary', 'make-calendar', 'make-event-page', 'css:make-date-badge'],
    kw: '일정 목록 행사 목록 이벤트 공연 일정 모임 일정 스케줄 마감 매진 신청 upcoming events',
  },
  {
    id: 'make-menu-board', name: '나무패 차림표', ko: '세로로 거는 이름과 값', cat: 'mpart', lv: 2, kind: 'make',
    easy: '음식마다 나무패를 하나씩 걸어 둔 차림표예요. 이름은 세로로, 값은 그 밑에 적고, 다 팔린 것은 패를 어둡게 해요.',
    pro: 'menu 태그는 이름과 달리 음식 차림표가 아니에요. 단추를 늘어놓은 목록에 써요. 음식과 값은 짝이라 dl 로 적어요. 세로 글은 writing-mode: vertical-rl 이에요. 한글은 선 채로 내려가지만 숫자와 영어는 옆으로 누워요. 그래서 값은 가로로 밑에 뒀어요. 다 팔린 것도 지우지 않고 s 로 값에 금을 긋고 ‘다 팔림’ 이라고 적어요. 금만 그으면 낭독기로는 모르고 지나가요.',
    tips: ['무엇이 들었는지도 가까이에 적어요. 새우나 땅콩을 못 먹는 사람은 이름만 보고는 몰라요.', '차림표를 사진 한 장으로 올리지 않아요. 찾기에 안 걸리고, 번역도 안 되고, 휴대폰에서는 작아서 못 읽어요.'],
    code: `<section class="board" aria-labelledby="board">
  <h3 id="board">파도 식당</h3>
  <dl>
    <div>
      <dt>고등어구이</dt>
      <dd>12,000원</dd>
    </div>
    <div>
      <dt>해물라면</dt>
      <dd>8,000원</dd>
    </div>
    <div class="out">
      <dt>성게비빔밥</dt>
      <dd><s>15,000원</s> 다 팔림</dd>
    </div>
    <div>
      <dt>감귤차</dt>
      <dd>5,000원</dd>
    </div>
  </dl>
</section>`,
    css: `.board {
  box-sizing: border-box;
  width: min(310px, 100%);
  border-top: 12px solid #4a2c14;
  color: #2c1a0a;
  text-align: center;
}
.board h3 {
  width: max-content;
  margin: 0 auto 12px;
  padding: 0 18px 2px;
  border-radius: 0 0 10px 10px;
  background: #4a2c14;
  color: #ffe3b3;
  font: 700 17px/32px serif;
}
.board dl {
  display: flex;
  justify-content: space-around;
  margin: 0;
}
.board dt {
  box-sizing: border-box;
  height: 168px;
  margin: 0 auto;
  padding: 26px 13px 0;
  border: 1px solid #a5713a;
  border-radius: 3px;
  background:
    radial-gradient(circle at 50% 13px, #4a2c14 4px, #0000 5px),
    linear-gradient(90deg, #d69f5e, #efc88f 35%, #dba765 70%, #e9bd80);
  box-shadow: 2px 4px 5px #0004;
  font: 700 24px/1.1 serif;
  writing-mode: vertical-rl;
}
.board dd {
  width: 66px;
  margin: 10px 0 0;
  font: 700 14px/1.4 system-ui;
}
.board .out dt {
  background: #6d5a49;
  color: #f3e6d6;
}
.board s { font-weight: 400; }`,
    see: ['dl', 's', 'menu', 'vs-del-s', 'make-menu-page', 'css:make-dot-leader', 'css:vertical-rl'],
    kw: '메뉴판 식당 카페 메뉴 음식 가격표 품절 세로쓰기 세로 글씨 한식집 menu board 차림표',
  },
  {
    id: 'make-contact-card', name: '연락처 카드', ko: '전화와 메일과 찾는 길', cat: 'mpart', lv: 2, kind: 'make',
    easy: '전화, 메일, 주소를 항공 우편 봉투처럼 한 장에 모은 칸이에요. 휴대폰에서 누르면 번호를 안 쳐도 전화를 걸 수 있고, 메일 쓰는 창이 열려요.',
    pro: '연락처는 address 로 감싸요. 그 안에는 제목 태그를 넣을 수 없어서 이름은 밖의 h3 에 적었어요. tel: 의 번호는 나라 번호 +82 를 붙이고 맨 앞의 0 을 떼요. 그래야 다른 나라에서 눌러도 걸려요. 보이는 글은 익숙한 010 으로 적어요. 기울어진 글씨는 브라우저가 address 에 주는 것이라 font-style: normal 로 폈어요.',
    tips: ['컴퓨터에는 전화 앱이 없는 때가 많아요. ‘전화하기’ 만 적지 말고 번호를 글로 보여 줘요.', '메일 주소를 그대로 실으면 광고 메일이 와요. 싫으면 문의 폼을 두고 주소는 빼요.', '받는 시간을 같이 적어요. 밤에 걸었다가 안 받으면 문을 닫은 곳인 줄 알아요.'],
    code: `<section class="mail" aria-labelledby="mail">
  <h3 id="mail">바람길 여행 모임</h3>
  <address>
    <a href="tel:+82-10-1234-5678">전화 010-1234-5678</a>
    <a href="mailto:bom@example.com">메일 bom@example.com</a>
    <a href="#">제주시 바람길 12, 2층 (지도)</a>
  </address>
  <p>평일 10시부터 18시까지 받아요.</p>
  <img src="mountain.svg" alt="">
</section>`,
    css: `.mail {
  position: relative;
  box-sizing: border-box;
  width: min(330px, 100%);
  padding: 14px 18px 12px;
  border: 10px solid;
  border-image: repeating-linear-gradient(-45deg,
    #cf2e3a 0 14px, #fff 14px 28px, #2856b8 28px 42px, #fff 42px 56px) 10;
  background: #fdfaf2;
}
.mail h3 {
  margin: 0 84px 30px 0;
  font: 800 20px/1.35 system-ui;
}
.mail address { font-style: normal; }
.mail a {
  display: block;
  border-bottom: 1px solid #b7ab8f;
  color: #1c2a4a;
  font: 600 16px/44px system-ui;
  text-decoration: none;
}
.mail a:hover { background: #efe6cf; }
.mail p {
  margin: 12px 0 0;
  font-size: 14px;
}
.mail img {
  position: absolute;
  top: 8px;
  right: 10px;
  width: 58px;
  height: 66px;
  padding: 4px;
  border: 2px dashed #b7ab8f;
  background: #fff;
  object-fit: cover;
  rotate: 4deg;
}`,
    see: ['address', 'make-contact-form', 'make-map-embed', 'make-contact-page', 'css:pick-mailto', 'css:border-image'],
    kw: '문의처 연락하기 전화 걸기 링크 메일 보내기 tel mailto 오시는 길 찾아오는 길 명함 contact',
  },
  {
    id: 'make-coupon', name: '할인 쿠폰', ko: '조건과 끝나는 날까지', cat: 'mpart', lv: 2, kind: 'make',
    easy: '신문에서 오려 쓰던 쿠폰처럼 만든 할인 칸이에요. 얼마를 깎아 주는지 크게, 어디에서 언제까지 쓰는지 그 아래에 적어요.',
    pro: '조건은 이름과 값의 짝이라 dl 로 적어요. 받기는 폼의 단추라서 누르면 coupon=first-3000 이 가요. 누가 이미 받았는지는 서버가 봐요. 받은 사람에게는 단추를 숨기지 않고 ‘받았어요’ 로 바꿔 보내요. 끝나는 때의 datetime 에는 시각과 +09:00 까지 적었어요. 날짜만 있으면 다른 나라에서 볼 때 언제 끝나는지 하루까지 어긋나요.',
    tips: ['‘31일 밤 12시까지’ 라고 적지 않아요. 30일 밤인지 31일 밤인지 사람마다 달라요. 23시 59분으로 적어요.', '못 쓰는 때가 있으면 작은 글씨로 숨기지 않아요. 값을 치를 때 알게 되면 할인보다 속은 기억이 남아요.'],
    code: `<form class="clip" action="#" method="post" aria-labelledby="clip">
  <h3 id="clip">첫 여행 <strong>3,000원</strong> 할인</h3>
  <dl>
    <div>
      <dt>쓰는 곳</dt>
      <dd>제주와 강릉의 숙소</dd>
    </div>
    <div>
      <dt>얼마부터</dt>
      <dd>하룻밤 30,000원부터</dd>
    </div>
    <div>
      <dt>언제까지</dt>
      <dd><time datetime="2027-01-31T23:59+09:00">1월 31일
        23시 59분</time></dd>
    </div>
  </dl>
  <button name="coupon" value="first-3000">쿠폰 받기</button>
</form>`,
    css: `.clip {
  position: relative;
  box-sizing: border-box;
  width: min(320px, 100%);
  margin-top: 12px;
  padding: 18px 18px 16px;
  border: 3px dashed #1f1a17;
  background: #f4efe4;
  color: #1f1a17;
}
.clip::before {
  content: '✂\\FE0E';
  content: '✂\\FE0E' / '';
  position: absolute;
  top: -20px;
  left: 22px;
  font: 30px/36px system-ui;
}
.clip h3 {
  margin: 0;
  font: 800 19px/1.3 serif;
  text-align: center;
}
.clip strong {
  display: block;
  color: #b3141f;
  font: 900 58px/1.15 system-ui;
  letter-spacing: -3px;
}
.clip dl {
  margin: 10px 0 14px;
  border-block: 1px solid #1f1a17;
  padding: 6px 0;
  font-size: 15px;
}
.clip dl > div {
  display: grid;
  grid-template-columns: 74px 1fr;
}
.clip dt { font-weight: 800; }
.clip dd { margin: 0; }
.clip button {
  width: 100%;
  border: 0;
  background: #b3141f;
  color: #fff;
  font: 800 17px/48px system-ui;
}`,
    see: ['dl', 'time', 'attr-datetime', 'make-coupon-form', 'vs-time-data', 'css:make-coupon'],
    kw: '할인권 쿠폰 받기 이벤트 혜택 유효 기간 사용 조건 최소 금액 오려 쓰는 쿠폰 coupon discount',
  },
  {
    id: 'make-id-card', name: '모임 이름표', ko: '목에 거는 이름과 할 일', cat: 'mpart', lv: 2, kind: 'make',
    easy: '처음 만나는 사람들이 목에 거는 이름표예요. 이름을 가장 크게 적고, 맡은 일과 할 수 있는 말을 그 아래에 적어요.',
    pro: '모임 이름이 HTML 에서 먼저 나오지만 제목은 사람 이름이에요. 그래서 모임 이름은 p, 사람 이름은 h3 로 적었어요. 여러 장을 늘어놓았을 때 제목만 넘기면 사람을 하나씩 찾아요. 할 수 있는 말은 그 말로 적고 lang 을 달아요. English 를 읽을 사람은 한국어를 모르는 사람이고, 낭독기도 영어 소리로 읽어요. 목걸이 끈과 구멍은 ::before 로 그려서 HTML 에는 없어요.',
    tips: ['이름은 두세 걸음 떨어져서도 읽히게 키워요. 회사나 모임 이름이 더 크면 이름표가 아니라 광고판이에요.', '전화번호나 사는 곳은 앞면에 적지 않아요. 지나가는 사람도 다 봐요.'],
    code: `<article class="pass">
  <p>제주 걷기 모임</p>
  <h3>나래</h3>
  <p class="job">길잡이</p>
  <dl>
    <dt>할 수 있는 말</dt>
    <dd>한국어, <span lang="en">English</span></dd>
    <dt>못 먹는 것</dt>
    <dd>새우</dd>
  </dl>
</article>`,
    css: `.pass {
  position: relative;
  box-sizing: border-box;
  width: 226px;
  margin: 62px auto 6px;
  padding: 40px 18px 16px;
  border-radius: 16px;
  background: linear-gradient(#c8f03c 128px, #fff 128px);
  box-shadow: 0 6px 18px #0004;
  text-align: center;
}
.pass::before {
  content: '';
  position: absolute;
  inset: -62px calc(50% - 30px) auto;
  height: 92px;
  background:
    radial-gradient(#fff 7px, #5b6472 8px 10px, #0000 11px)
      50% 100% / 22px 22px no-repeat,
    linear-gradient(#16361f 0 0) 50% 0 / 26px 76px no-repeat;
}
.pass p {
  margin: 0;
  font: 700 15px/1.4 system-ui;
}
.pass h3 {
  margin: 0 0 22px;
  font: 900 54px/1.2 system-ui;
}
.pass .job {
  width: max-content;
  margin: 0 auto 12px;
  padding: 3px 16px;
  border-radius: 99px;
  background: #16361f;
  color: #c8f03c;
}
.pass dl {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 2px 12px;
  margin: 0;
  font-size: 14px;
  text-align: left;
}
.pass dt { color: #565d68; }
.pass dd {
  margin: 0;
  font-weight: 700;
}`,
    see: ['attr-lang', 'dl', 'article', 'make-profile-card', 'make-print-ticket', 'css:make-badge'],
    kw: '명찰 네임텍 사원증 출입증 학생증 목걸이 이름표 행사 명찰 소개 카드 name tag badge',
  },
  {
    id: 'make-score-board', name: '점수판', ko: '쿼터마다 적은 점수', cat: 'mpart', lv: 2, kind: 'make',
    easy: '두 편의 점수를 쿼터마다 적고 끝에 더한 값을 둔 전광판이에요. 누가 이겼는지는 색과 글로 함께 알려요.',
    pro: '가로로는 한 편의 흐름을, 세로로는 같은 쿼터의 두 점수를 견주니 표예요. 편 이름은 th scope="row", 쿼터는 th scope="col" 이에요. 그래서 낭독기로 칸을 옮기면 ‘제주, 3쿼터, 15’ 처럼 들려요. 숫자는 tabular-nums 로 너비를 맞춰서 점수가 바뀌어도 줄이 흔들리지 않아요. 경기 중이면 표 전체를 알림으로 만들지 않아요. 표 밖의 role="status" 한 줄에 바뀐 점수만 적어요.',
    tips: ['아직 안 한 쿼터는 0 이 아니라 빈칸이나 줄표로 둬요. 0 은 한 점도 못 넣었다는 뜻이에요.', '이긴 편을 색으로만 칠하지 않아요. ‘이김’ 을 글로 적어 두면 흑백으로 찍어도 알아요.'],
    code: `<table class="score">
  <caption>겨울 농구 대회 결승, 끝</caption>
  <thead>
    <tr>
      <th scope="col">편</th>
      <th scope="col">1쿼터</th>
      <th scope="col">2쿼터</th>
      <th scope="col">3쿼터</th>
      <th scope="col">4쿼터</th>
      <th scope="col">모두</th>
    </tr>
  </thead>
  <tbody>
    <tr class="win">
      <th scope="row">제주 <small>이김</small></th>
      <td>18</td>
      <td>21</td>
      <td>15</td>
      <td>24</td>
      <td>78</td>
    </tr>
    <tr>
      <th scope="row">강릉</th>
      <td>20</td>
      <td>14</td>
      <td>19</td>
      <td>20</td>
      <td>73</td>
    </tr>
  </tbody>
</table>`,
    css: `.score {
  width: min(330px, 100%);
  table-layout: fixed;
  border: 8px solid #3a3d44;
  border-radius: 10px;
  border-collapse: separate;
  border-spacing: 0;
  background: #0d0c0a;
  color: #fff;
}
.score caption {
  padding-bottom: 8px;
  color: #1b1d22;
  font: 800 17px system-ui;
}
.score thead th {
  color: #b9bcc4;
  font: 600 12px/30px system-ui;
}
.score tbody th {
  padding-left: 10px;
  font: 800 18px/1.2 system-ui;
  text-align: left;
}
.score tr > :is(:first-child, :last-child) { width: 20%; }
.score small {
  display: block;
  color: #7dff9b;
  font-size: 13px;
}
.score td {
  height: 62px;
  padding: 0;
  color: #ffb02e;
  font: 700 20px ui-monospace, monospace;
  font-variant-numeric: tabular-nums;
  text-align: center;
  text-shadow: 0 0 10px #ff8a00;
}
.score td:last-child {
  background: #1f1c17;
  font-size: 29px;
}
.score .win td:last-child {
  color: #7dff9b;
  text-shadow: 0 0 12px #14c24a;
}`,
    see: ['table', 'attr-scope', 'idea-table-a11y', 'role-status', 'make-timetable', 'css:nums-tabular'],
    kw: '스코어보드 전광판 경기 결과 득점 농구 축구 야구 점수표 승패 scoreboard 쿼터',
  },
  {
    id: 'make-ranking', name: '순위 시상대', ko: '공동 순위가 있는 목록', cat: 'mpart', lv: 2, kind: 'make',
    easy: '일등부터 삼등까지를 시상대에 세우고 나머지는 그 아래에 늘어놓은 순위예요. 표가 같으면 둘 다 2등이 되고 다음은 4등이에요.',
    pro: '공동 2등이 있어서 번호를 저절로 매기게 두지 않고, li 의 value 에 등수를 하나하나 적었어요. CSS 가 없어도 1, 2, 2, 4, 5 로 나와요. 화면의 ‘2등’ 은 attr(value) 가 그 수를 가져다 그린 것이라, 등수를 고칠 때는 HTML 한 곳만 바꿔요. 시상대는 그리드로 자리만 옮겼어요. HTML 은 1등부터라서 낭독기도 1등부터 읽어요.',
    tips: ['공동 2등 다음을 3등으로 할지 4등으로 할지 먼저 정하고, 어떻게 셌는지 한 줄 적어 둬요.', '시상대에는 셋까지만 세워요. 4등부터는 같은 너비의 줄이 읽기 쉬워요.'],
    code: `<h3 id="vote">다시 가고 싶은 곳</h3>
<ol class="podium" role="list" aria-labelledby="vote">
  <li value="1"><b>제주</b> 120표</li>
  <li value="2"><b>부산</b> 85표</li>
  <li value="2"><b>강릉</b> 85표</li>
  <li value="4"><b>전주</b> 60표</li>
  <li value="5"><b>서울</b> 42표</li>
</ol>`,
    css: `#vote {
  width: min(310px, 100%);
  margin: 0 0 8px;
  font: 800 20px system-ui;
  text-align: center;
}
.podium {
  display: grid;
  grid-template-columns: 1fr 1.15fr 1fr;
  align-items: end;
  width: min(310px, 100%);
  margin: 0;
  padding: 0;
  font-size: 15px;
  list-style: none;
  text-align: center;
}
.podium li { background: #dbe3f4; }
.podium li::before {
  content: attr(value) '등';
  display: block;
  font: 900 24px/1.4 system-ui;
}
.podium b {
  display: block;
  font-size: 18px;
}
.podium li:nth-child(-n + 3) {
  box-sizing: border-box;
  height: 112px;
  padding-top: 8px;
  border-top: 8px solid #9fb0d3;
}
.podium li:nth-child(1) {
  grid-area: 1 / 2;
  height: 158px;
  border-color: #e0a100;
  background: #ffd84d;
  font-size: 17px;
}
.podium li:nth-child(2) { grid-area: 1 / 1; }
.podium li:nth-child(3) { grid-area: 1 / 3; }
.podium li:nth-child(n + 4) {
  display: flex;
  grid-column: 1 / -1;
  align-items: center;
  gap: 14px;
  padding: 0 18px;
  border-top: 2px solid #fff;
  line-height: 40px;
}
.podium li:nth-child(n + 4)::before { font-size: 17px; }
.podium li:nth-child(n + 4) b { flex: 1; }`,
    see: ['ol', 'li', 'attr-value', 'attr-reversed-start', 'css:make-rank-list', 'js:make-ranking', 'css:fn-attr'],
    kw: '랭킹 등수 메달 공동 2등 동점 투표 결과 인기 순위 리더보드 leaderboard podium 시상식',
  },
] satisfies HtmlEntry[]

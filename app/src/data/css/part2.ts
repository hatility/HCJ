// 만들기 · 부품 더하기: 길 찾는 메뉴, 떠오르는 창, 카드와 표, 달력과 할 일 판
import type { CssEntry } from '../../types'

export default [
  {
    id: 'make-side-menu', name: '옆 메뉴', ko: '접으면 그림만 남는 메뉴', cat: 'part', lv: 3, kind: 'make', since: 2023,
    easy: '앱이나 관리 화면의 왼쪽에 세우는 메뉴예요. 지금 보는 곳은 색으로 채우고, 접으면 그림만 남아서 본문이 넓어져요.',
    pro: '접는 것은 맨 아래의 체크 상자예요. 켜지면 :has(:checked) 가 알아채고 너비만 줄여요. 줄마다 overflow: hidden 이라 글은 잘려서 안 보일 뿐 HTML 에는 그대로 있어요. 그래서 접어도 낭독기는 이름을 읽어요. 지금 보는 곳은 aria-current="page" 로 찾아 칠하고, 그림은 currentcolor 로 그려서 글자색을 따라가요. 알림의 수는 종 그림 위에 얹어서 접어도 남아요.',
    tips: ['그림만 있으면 처음 온 사람은 뜻을 몰라요. 처음에는 펴 두고, 접는 것은 쓰는 사람이 고르게 해요.', '접어 둔 것은 다음 화면까지 이어지지 않아요. JS 로 저장했다가 checked 를 붙여 줘요.'],
    html: `<nav class="side" aria-label="여행 앱">
  <a href="#">
    <svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v9H4z"/></svg>
    처음
  </a>
  <a href="#" aria-current="page">
    <svg viewBox="0 0 24 24">
      <path d="M9 5 3 7v13l6-2 6 2 6-2V5l-6 2zv13m6-11v13"/>
    </svg>
    지도
  </a>
  <a href="#">
    <svg viewBox="0 0 24 24">
      <path d="M6 17v-6a6 6 0 0 1 12 0v6l2 1H4zm4 4h4"/>
    </svg>
    알림 <b>3</b>
  </a>
  <label><input type="checkbox">접기</label>
</nav>`,
    code: `.side {
  display: grid;
  gap: 4px;
  width: 190px;
  padding: 12px;
  border-radius: 20px;
  background: #1c2233;
  transition: width 0.25s;
}
.side:has(:checked) { width: 48px; }
.side > * {
  position: relative;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 0 12px;
  border-radius: 12px;
  color: #ccd3e6;
  font-size: 19px;
  font-weight: 600;
  line-height: 46px;
  text-decoration: none;
  white-space: nowrap;
  overflow: hidden;
  cursor: pointer;
}
.side > :hover { background: #2d3650; }
.side [aria-current] {
  background: #ffd65a;
  color: #1c2233;
}
.side :is(svg, input) {
  flex: none;
  width: 24px;
  height: 24px;
  margin: 0;
}
.side svg {
  fill: none;
  stroke: currentcolor;
  stroke-width: 2.2;
  stroke-linejoin: round;
}
.side b {
  position: absolute;
  top: 5px;
  left: 26px;
  padding: 0 6px;
  border-radius: 9px;
  background: #c62a2f;
  color: #fff;
  font-size: 12px;
  line-height: 18px;
}
.side a:focus-visible,
.side label:has(:focus-visible) {
  outline: 3px solid #fff;
  outline-offset: -3px;
}`,
    see: ['has', 'pick-current-link', 'make-sidebar', 'make-app-shell', 'idea-visually-hidden', 'html:aria-current', 'html:make-side-menu'],
    kw: '사이드바 메뉴 세로 메뉴 왼쪽 메뉴 접히는 메뉴 관리자 화면 아이콘 메뉴 어드민 네비게이션 side navigation collapse',
  },
  {
    id: 'make-breadcrumb', name: '지금 자리 길', ko: '좁으면 한 칸만 남는 길', cat: 'part', lv: 3, kind: 'make', since: 2023,
    easy: '지금 보는 화면이 어디에 딸려 있는지 꺾쇠로 이어 보여 줘요. 칸이 좁으면 바로 위 단계만 남아서 뒤로 가는 길이 돼요.',
    pro: '꺾쇠는 글자가 아니라 네모의 두 변을 45도 돌린 것이에요. 글자로 적으면 낭독기가 부호의 이름까지 읽기도 해요. 좁은지는 화면이 아니라 이 길이 놓인 칸으로 재요. container-type: inline-size 를 준 nav 가 280px 보다 좁아지면 @container 안의 규칙이 들어요. 뒤에서 둘째, 곧 바로 위 단계만 남기고 꺾쇠를 왼쪽으로 돌려요.',
    tips: ['좁다고 글자를 줄여 다 넣지 않아요. 손가락으로 누르려면 한 단계의 높이가 40px 은 되어야 해요.', '첫 화면에는 넣지 않아요. 위로 갈 곳이 없어서 자리만 차지해요.'],
    html: `<nav class="path" aria-label="지금 자리">
  <ol>
    <li><a href="#">처음</a></li>
    <li><a href="#">여행지</a></li>
    <li><a href="#">제주</a></li>
    <li><a href="#" aria-current="page">바닷길</a></li>
  </ol>
</nav>

<nav class="path narrow" aria-label="좁은 칸의 지금 자리">
  <ol>
    <li><a href="#">처음</a></li>
    <li><a href="#">여행지</a></li>
    <li><a href="#">제주</a></li>
    <li><a href="#" aria-current="page">바닷길</a></li>
  </ol>
</nav>`,
    code: `.path {
  container-type: inline-size;
  width: 330px;
  margin-bottom: 18px;
  border-radius: 14px;
  background: #e8edfa;
}
.path ol {
  display: flex;
  margin: 0;
  padding: 0 8px;
  list-style: none;
}
.path li {
  display: flex;
  align-items: center;
  white-space: nowrap;
}
.path li + li::before {
  content: '';
  width: 8px;
  height: 8px;
  margin: 0 5px 0 -1px;
  border: solid #66708a;
  border-width: 3px 3px 0 0;
  rotate: 45deg;
}
.path a {
  padding: 0 8px;
  color: #2a46b0;
  font-size: 20px;
  font-weight: 600;
  line-height: 52px;
  text-decoration: none;
}
.path a:hover { text-decoration: underline; }
.path a:focus-visible {
  border-radius: 14px;
  outline: 3px solid #b3400a;
  outline-offset: -4px;
}
.path [aria-current] {
  color: #1b1d22;
  font-weight: 800;
}

/* 좁은 칸의 모습을 견줘 보려고 두었어요 */
.narrow { width: 100px; }

@container (width < 280px) {
  .path li:not(:nth-last-child(2)) { display: none; }
  .path li:nth-last-child(2)::before {
    margin: 0 0 0 12px;
    rotate: -135deg;
  }
}`,
    see: ['at-container', 'container-type', 'nth-last-child', 'rotate', 'make-chevron', 'html:make-breadcrumb', 'html:aria-current'],
    kw: '브레드크럼 경로 표시 현재 위치 카테고리 경로 꺾쇠 구분 홈 상위 페이지 뒤로 가기 링크 breadcrumb',
  },
  {
    id: 'make-pagination', name: '쪽 번호', ko: '눌러도 자리가 그대로인 번호', cat: 'part', lv: 2, kind: 'make',
    easy: '긴 목록을 나눈 쪽의 번호를 늘어놓아요. 칸의 크기가 모두 같아서 다음을 거듭 눌러도 단추가 옆으로 달아나지 않아요.',
    pro: '너비를 글에 맡기면 9쪽에서 10쪽으로 갈 때 칸이 넓어지고, 그 뒤의 단추가 모두 밀려요. grid-auto-columns: 44px 은 칸이 몇 개든 너비를 똑같이 잡아 줘요. 점 셋도 한 칸이에요. 어느 쪽에서나 칸의 수가 같도록 번호를 고르는 일은 서버나 JS 가 해요. 지금 쪽은 aria-current="page" 로 찾아 칠해요. 갈 곳이 없는 화살표는 href 를 빼서 눌리지 않게 하고, :not([href]) 로 흐리게 남겨요.',
    tips: ['끝 쪽이라고 화살표를 지우지 않아요. 지우면 남은 단추가 당겨져서 손가락 밑의 단추가 바뀌어요.', '쪽이 다섯쯤이면 점 셋 없이 다 보여요. 줄인 번호는 어디까지 있는지 한 번 더 생각하게 해요.'],
    html: `<nav class="pages" aria-label="쪽 번호">
  <a href="#" aria-label="앞 쪽">‹</a>
  <a href="#">1</a>
  <span>…</span>
  <a href="#">10</a>
  <a href="#">11</a>
  <a href="#" aria-current="page">12</a>
  <a aria-label="다음 쪽이 없어요" role="link" aria-disabled="true">›</a>
</nav>`,
    code: `.pages {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 44px;
  width: max-content;
  padding: 6px;
  border: 1px solid #b7cfc8;
  border-radius: 16px;
  font-size: 20px;
  font-weight: 700;
  line-height: 44px;
  text-align: center;
  font-variant-numeric: tabular-nums;
}
.pages a {
  border-radius: 12px;
  color: #1d5a4d;
  text-decoration: none;
}
.pages a:not([href]) { color: #747b87; }
.pages [href]:hover { background: #dcefe9; }
.pages [aria-current],
.pages [aria-current]:hover {
  background: #1d6b5c;
  color: #fff;
}
.pages a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}`,
    see: ['grid-auto-flow', 'grid-auto-columns', 'nums-tabular', 'pick-current-link', 'html:make-pagination', 'html:aria-disabled', 'js:make-paginate'],
    kw: '페이지 번호 페이징 게시판 번호 다음 페이지 이전 페이지 목록 넘기기 숫자 버튼 pagination',
  },
  {
    id: 'make-tabs', name: '탭', ko: '고른 쪽으로 흘러가는 밑줄', cat: 'part', lv: 3, kind: 'make', since: 2023,
    easy: '이름을 누르면 아래 글이 바뀌고, 밑줄이 고른 쪽으로 흘러가요. 이름마다 길이가 달라도 밑줄이 꼭 맞아요.',
    pro: '밑줄은 탭마다 하나씩 있고, 고른 것만 scale 로 펴져요. 흘러가는 것처럼 보이는 까닭은 transform-origin 이에요. 고른 탭보다 앞에 있는 줄은 오른쪽 끝, 뒤에 있는 줄은 왼쪽 끝을 붙잡고 접혀요. 그래서 접히는 줄은 새 탭 쪽으로 빨려 들어가요. 펴지는 줄은 다 펴질 때까지 붙잡는 쪽을 그대로 둬야 해서 transition 에 0.25초를 기다리라고 적었어요. 아래 글은 라디오의 value 를 :has() 로 보고 하나만 보여요.',
    tips: ['속은 라디오라서 낭독기가 탭이라고 부르지는 않아요. 탭으로 들리게 하려면 role="tablist" 와 JS 가 있어야 해요.', '서로 견줘야 하는 내용은 탭으로 나누지 않아요. 왔다 갔다 하는 사이에 앞에서 본 것을 잊어요.'],
    html: `<div class="tabs">
  <div class="bar" role="radiogroup" aria-label="제주 알아보기">
    <label><input type="radio" name="tab" value="sky">날씨</label>
    <label><input type="radio" name="tab" value="eat" checked>먹을거리</label>
    <label><input type="radio" name="tab" value="way">가는 길</label>
  </div>
  <p class="sky">맑고 19도예요. 바닷가는 바람이 세요.</p>
  <p class="eat">고기국수와 옥돔구이를 먹어 봐요.</p>
  <p class="way">서울에서 비행기로 한 시간 남짓 걸려요.</p>
</div>`,
    code: `.tabs { width: 310px; }
.bar {
  position: relative;
  display: flex;
  border-bottom: 2px solid #d5c9d1;
}
.bar label {
  position: relative;
  padding: 10px 16px;
  color: #595260;
  font-size: 21px;
  font-weight: 700;
}
.bar label:has(:checked) { color: #97215f; }
.bar label::after {
  content: '';
  position: absolute;
  inset: auto 0 -4px;
  border: 3px solid #b0246f;
  border-radius: 3px;
  scale: 0 1;
  transform-origin: right;
  transition: scale 0.25s;
}
.bar :has(:checked) ~ label::after { transform-origin: left; }
.bar :has(:checked)::after {
  scale: 1;
  transition: scale 0.25s, transform-origin 0s 0.25s;
}
.bar input {
  appearance: none;
  position: absolute;
  inset: 0;
  margin: 0;
  cursor: pointer;
}
.bar input:focus-visible {
  outline: 3px solid #16205e;
  outline-offset: -3px;
}
.tabs p {
  display: none;
  margin: 16px;
  font-size: 19px;
}
.tabs:has([value='sky']:checked) .sky,
.tabs:has([value='eat']:checked) .eat,
.tabs:has([value='way']:checked) .way { display: block; }

@media (prefers-reduced-motion: reduce) {
  .bar label::after { transition: none !important; }
}`,
    see: ['transform-origin', 'transition-delay', 'sel-sibling', 'make-segmented', 'html:make-tabs', 'html:role-tablist', 'js:make-tabs'],
    kw: '탭 메뉴 탭 UI 밑줄 이동 미끄러지는 밑줄 탭 전환 라디오 탭 탭 애니메이션 tabs sliding underline',
  },
  {
    id: 'make-tooltip', name: '올리면 뜨는 도움말', ko: '꼬리 달린 작은 말풍선', cat: 'part', lv: 2, kind: 'make',
    easy: '그림뿐인 단추에 마우스를 올리면 이름이 말풍선으로 떠요. 지도나 편집 화면처럼 도구가 줄지어 있는 곳에 써요.',
    pro: '말풍선의 글은 단추 안에 있어요. opacity: 0 은 눈에만 안 보이게 해서, 낭독기에는 이 글이 곧 단추의 이름이 돼요. aria-label 을 따로 적을 일이 없어요. 마우스를 올리면 0.4초 뒤에 떠요. 지나가기만 해도 말풍선이 줄줄이 뜨는 것을 막아 줘요. 키보드로 왔을 때는 바로 떠요. 꼬리는 네 변 가운데 위쪽 테두리만 색을 남긴 것이에요. 너비가 0 이면 테두리 하나하나가 세모가 돼요.',
    tips: ['휴대폰에는 올리는 일이 없어요. 꼭 알아야 하는 말이면 그림 밑에 글로 적어 둬요.', '화면 끝에 있는 단추에서는 말풍선이 잘려요. 끝에서 비켜서게 하려면 anchor-name 으로 자리를 잡아요.', '말풍선이 다른 글을 가릴 만큼 크면 Esc 로도 닫혀야 해요. 그 일에는 JS 가 있어야 해요.'],
    html: `<div class="view">
  <img src="mountain.svg" alt="해가 뜬 산의 지도 그림">
  <div class="bar">
    <button class="tool">
      <svg viewBox="0 0 24 24"><path d="M5 12h14m-7-7v14"/></svg>
      <span class="tip">크게 보기</span>
    </button>
    <button class="tool on">
      <svg viewBox="0 0 24 24">
        <path d="M12 21l-6-8a7.5 7.5 0 1 1 12 0zm0-12v1"/>
      </svg>
      <span class="tip">내 자리로</span>
    </button>
    <button class="tool">
      <svg viewBox="0 0 24 24"><path d="M4 5h16v14H4zm0 11 5-5 7 7"/></svg>
      <span class="tip">사진 겹치기</span>
    </button>
  </div>
</div>`,
    code: `.view { width: 212px; }
.view img {
  display: block;
  width: 100%;
  border-radius: 16px 16px 0 0;
}
.bar {
  display: flex;
  gap: 14px;
  padding: 8px;
  border-radius: 0 0 16px 16px;
  background: #24323a;
}
.tool {
  position: relative;
  padding: 10px 14px;
  border: 0;
  border-radius: 10px;
  background: none;
  font: inherit;
}
:is(.tool:hover, .on) { background: #41545f; }
.tool:focus-visible { outline: 3px solid #ffe08a; }
.tool svg {
  display: block;
  width: 28px;
  fill: none;
  stroke: #fff;
  stroke-width: 2.4;
  stroke-linejoin: round;
}
.tip {
  position: absolute;
  bottom: calc(100% + 18px);
  left: 50%;
  padding: 6px 14px;
  border-radius: 10px;
  background: #ffe08a;
  color: #2b2100;
  font-size: 18px;
  font-weight: 700;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  translate: -50%;
  transition: opacity 0.15s;
}
.tip::after {
  content: '';
  position: absolute;
  top: 100%;
  left: calc(50% - 9px);
  border: 9px solid transparent;
  border-top-color: #ffe08a;
}
.tool:hover .tip { transition-delay: 0.4s; }
/* .on 은 뜬 모습을 견줘 보려고 두었어요 */
.on .tip,
.tool:hover .tip,
.tool:focus-visible .tip { opacity: 1; }`,
    see: ['transition-delay', 'focus-visible', 'make-speech-bubble', 'make-triangle', 'idea-tooltip', 'idea-anchor-tooltip', 'js:make-tooltip'],
    kw: '툴팁 마우스 올리면 설명 아이콘 설명 말풍선 꼬리 호버 도움말 버튼 이름 표시 tooltip arrow',
  },
  {
    id: 'make-bottom-sheet', name: '아래에서 올라오는 창', ko: '엄지가 닿는 아래쪽 창', cat: 'part', lv: 3, kind: 'make', since: 2025, w: 360,
    easy: '휴대폰에서 고를 것들을 화면 아래에서 밀어 올려요. 엄지가 바로 닿는 곳이라 한 손으로도 고르기 쉬워요.',
    pro: 'dialog 를 화면 아래에 붙인 것이에요. inset: auto 0 0 은 위쪽을 풀고 나머지 세 변을 화면 끝에 맞춰요. 올라오는 움직임은 @starting-style 의 translate 에서 시작해요. 막 열린 요소에는 앞선 모습이 없어서 이것을 적지 않으면 움직이지 않아요. closedby="any" 는 바깥을 눌러도 닫히게 해요. 사파리는 27.3 부터 알아들어서 닫기 단추도 함께 뒀어요. 아래 여백에는 아이폰의 홈 막대가 가리는 높이를 더했어요.',
    tips: ['위쪽에 그리는 짧은 손잡이 줄은 끌어 내릴 수 있다는 뜻이에요. 끌기를 JS 로 만들기 전에는 그리지 않아요.', '넓은 화면에서는 가운데 뜨는 창이 나아요. max-width 를 두지 않으면 단추 넷이 화면 끝까지 흩어져요.'],
    html: `<button commandfor="send" command="show-modal">보내기</button>

<!-- open 은 모습을 보려고 적었어요. 쓸 때는 빼요 -->
<dialog class="sheet" id="send" closedby="any" aria-labelledby="where" open>
  <h3 id="where">어디로 보낼까요?</h3>
  <form method="dialog">
    <button>
      <svg viewBox="0 0 24 24"><path d="M4 5h16v11H10l-5 4v-4H4z"/></svg>
      문자
    </button>
    <button>
      <svg viewBox="0 0 24 24"><path d="M3 6h18v12H3zl9 7 9-7"/></svg>
      메일
    </button>
    <button>
      <svg viewBox="0 0 24 24"><path d="M4 5h16v14H4zm0 11 5-5 7 7"/></svg>
      사진첩
    </button>
    <button>
      <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>
      닫기
    </button>
  </form>
</dialog>`,
    code: `.sheet {
  position: fixed;
  inset: auto 0 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: 20px 16px calc(20px + env(safe-area-inset-bottom));
  border: 0;
  border-radius: 24px 24px 0 0;
  transition: translate 0.3s;
}
@starting-style {
  .sheet[open] { translate: 0 100%; }
}
.sheet::backdrop { background: rgb(16 24 40 / 0.6); }

/* 모습을 보려고 open 만 적은 창에는 ::backdrop 이 없어서 그림자로 대신해요 */
.sheet:not(:modal) { box-shadow: 0 0 0 100vmax rgb(16 24 40 / 0.6); }
.sheet h3 {
  margin: 0 0 16px;
  font-size: 21px;
  text-align: center;
}
.sheet form {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}
.sheet form button {
  padding: 4px;
  border: 0;
  border-radius: 14px;
  background: none;
  color: inherit;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.sheet svg {
  display: block;
  width: 28px;
  margin: 0 auto 8px;
  padding: 14px;
  border-radius: 50%;
  background: #dfe8ff;
  fill: none;
  stroke: #2a46b0;
  stroke-width: 2.2;
  stroke-linejoin: round;
}
.sheet button:hover svg { background: #c3d3ff; }
.sheet button:focus-visible { outline: 3px solid #b3400a; }

@media (prefers-reduced-motion: reduce) {
  .sheet { transition: none; }
}`,
    see: ['inset', 'at-starting-style', 'fn-env-safe-area', 'make-modal', 'make-dialog-fade', 'html:attr-closedby', 'html:attr-command'],
    kw: '바텀 시트 하단 팝업 아래에서 올라오는 메뉴 공유 창 모바일 모달 액션 시트 bottom sheet',
  },
  {
    id: 'make-drawer', name: '옆에서 나오는 서랍', ko: '화면 끝에 붙는 메뉴 창', cat: 'part', lv: 3, kind: 'make', since: 2025, w: 360,
    easy: '메뉴 단추를 누르면 화면 왼쪽 끝에서 메뉴가 밀려 나와요. 자리가 좁은 휴대폰에서 메뉴를 넣어 둘 때 써요.',
    pro: '브라우저는 dialog 의 높이를 내용에 맞추고 화면보다 조금 작게 묶어 둬요. height: auto 와 max-height: none 으로 둘을 풀어야 inset 에 적은 위와 아래 끝까지 닿아요. show-modal 로 연 창은 뒤의 화면을 못 쓰게 막아 줘요. Tab 도 뒤로 빠져나가지 않고 Esc 로도 닫혀요. 너비를 화면의 70% 로 둔 것은 뒤에 어두운 자리를 남기려는 것이에요. 거기를 눌러 닫는 사람이 많아요.',
    tips: ['overscroll-behavior: contain 이 없으면 긴 메뉴를 끝까지 굴린 뒤에 뒤의 페이지가 따라 굴러가요.', '넓은 화면에서는 메뉴를 숨기지 말고 펴 둬요. 숨긴 메뉴는 있는 줄도 모르고 지나가요.'],
    html: `<button commandfor="menu" command="show-modal">메뉴</button>

<!-- open 은 모습을 보려고 적었어요. 쓸 때는 빼요 -->
<dialog class="drawer" id="menu" closedby="any" aria-label="메뉴" open>
  <form method="dialog">
    <button aria-label="닫기">
      <svg viewBox="0 0 24 24"><path d="m5 5 14 14m0-14L5 19"/></svg>
    </button>
  </form>
  <nav>
    <a href="#" aria-current="page">이번 여행</a>
    <a href="#">지난 여행</a>
    <a href="#">찜한 숙소</a>
  </nav>
</dialog>`,
    code: `.drawer {
  position: fixed;
  inset: 0 auto 0 0;
  box-sizing: border-box;
  width: min(70vw, 300px);
  height: auto;
  max-height: none;
  margin: 0;
  padding: 12px;
  border: 0;
  border-radius: 0 22px 22px 0;
  background: #143f38;
  color: #fff;
  overscroll-behavior: contain;
  transition: translate 0.3s;
}
@starting-style {
  .drawer[open] { translate: -100%; }
}
.drawer::backdrop { background: rgb(8 24 20 / 0.55); }

/* 모습을 보려고 open 만 적은 창에는 ::backdrop 이 없어서 그림자로 대신해요 */
.drawer:not(:modal) { box-shadow: 0 0 0 100vmax rgb(8 24 20 / 0.55); }
.drawer form { text-align: right; }
.drawer button {
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: none;
  cursor: pointer;
}
.drawer svg {
  width: 24px;
  stroke: #fff;
  stroke-width: 2.5;
}
.drawer a {
  display: block;
  padding: 0 16px;
  border-radius: 12px;
  color: inherit;
  font-size: 20px;
  font-weight: 700;
  line-height: 48px;
  text-decoration: none;
}
.drawer :is(a, button):hover { background: #24594f; }
.drawer a[aria-current] {
  background: #ffe08a;
  color: #143f38;
}
.drawer :focus-visible {
  outline: 3px solid #fff;
  outline-offset: -3px;
}

@media (prefers-reduced-motion: reduce) {
  .drawer { transition: none; }
}`,
    see: ['inset', 'modal', 'overscroll-contain', 'make-bottom-sheet', 'make-menu-icon', 'make-sidebar', 'html:attr-command'],
    kw: '드로어 메뉴 햄버거 메뉴 사이드 메뉴 열기 모바일 메뉴 옆에서 나오는 메뉴 슬라이드 메뉴 오프캔버스 off canvas drawer',
  },
  {
    id: 'make-notice-list', name: '알림 목록', ko: '안 읽은 줄에만 점', cat: 'part', lv: 2, kind: 'make',
    easy: '소식을 한 줄씩 쌓고, 아직 안 읽은 줄에는 빨간 점을 찍고 바탕을 칠해요. 종 그림을 누르면 열리는 칸에 써요.',
    pro: '링크는 글에만 걸었지만, a::after 를 줄 전체에 투명하게 펴 두어서 어디를 눌러도 열려요. li 에 position: relative 가 있어야 옆 줄까지 덮지 않아요. 점은 ● 글자예요. content 의 빗금 뒤에 ‘안 읽음’ 을 적으면 낭독기가 점 대신 그 말을 읽어요. 점이 놓일 자리는 읽은 줄에도 padding 으로 비워 둬요. 그래야 읽고 나서도 글의 첫머리가 움직이지 않아요.',
    tips: ['읽은 줄을 너무 흐리게 하지 않아요. 지난 알림을 다시 찾아 읽는 일이 꽤 많아요.', '‘3분 전’ 은 시간이 지나면 틀린 말이 돼요. 정확한 때는 datetime 에 적고, 보이는 글은 JS 로 고쳐요.'],
    html: `<section class="news">
  <h3>알림</h3>
  <ul>
    <li class="new">
      <a href="#">배가 20분 늦어져요</a>
      <time datetime="2027-02-03T09:40">3분 전</time>
    </li>
    <li class="new">
      <a href="#">나래 님이 글을 남겼어요</a>
      <time datetime="2027-02-03T08:43">한 시간 전</time>
    </li>
    <li>
      <a href="#">내일 부산에 비가 와요</a>
      <time datetime="2027-02-02T18:00">어제</time>
    </li>
  </ul>
</section>`,
    code: `.news {
  width: 310px;
  border: 1px solid #c3ccdb;
  border-radius: 18px;
  overflow: hidden;
}
.news h3 {
  margin: 0;
  padding: 8px 18px;
  font-size: 20px;
}
.news ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
.news li {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 10px 16px 10px 40px;
  border-top: 1px solid #d9dfe9;
}
.news a {
  color: #3f4756;
  font-size: 18px;
  text-decoration: none;
}
.news a::after {
  content: '';
  position: absolute;
  inset: 0;
}
.news time {
  color: #5a6272;
  font-size: 15px;
}
.news .new { background: #e9f0ff; }
.new a {
  color: #16205e;
  font-weight: 700;
}
.new::before {
  content: '●';
  content: '●' / '안 읽음';
  position: absolute;
  left: 16px;
  color: #cf2f1c;
}
.news li:hover { background: #d9e4fb; }
.news a:focus-visible { outline: none; }
.news a:focus-visible::after {
  outline: 3px solid #b3400a;
  outline-offset: -3px;
}`,
    see: ['content', 'position-relative', 'make-badge', 'make-toast', 'html:make-svg-bell', 'html:time', 'js:make-time-ago'],
    kw: '알림창 알림 리스트 읽지 않은 알림 빨간 점 새 소식 안읽음 표시 줄 전체 링크 notification list',
  },
  {
    id: 'make-comment', name: '댓글', ko: '답글을 잇는 꺾은 선', cat: 'part', lv: 3, kind: 'make', since: 2023,
    easy: '댓글과 그 답글을 가지처럼 선으로 이어요. 누구의 말에 답한 것인지 눈으로 바로 따라갈 수 있어요.',
    pro: '선은 세 토막이에요. 첫 토막은 댓글의 얼굴 밑에서 내려오고, 답글이 있을 때만 :has(> ul) 로 그려요. 둘째 토막은 답글마다 하나씩, 왼쪽과 아래 테두리만 남긴 상자예요. 모서리를 둥글려서 휘어 들어가는 것처럼 보여요. 셋째 토막은 다음 답글까지 내려가는 줄이고, 마지막 답글에는 그리지 않아요. 답글이 길어져도 선이 그 높이를 따라 늘어나요.',
    tips: ['답글에 또 답글을 달 때마다 한 칸씩 들이지 않아요. 휴대폰에서는 세 번만 들여도 글이 세로로 길쭉해져요.', '얼굴 자리의 글자는 그림 대신이에요. 이름이 바로 옆에 있어서 낭독기는 읽지 않게 했어요.'],
    html: `<ul class="talk">
  <li>
    <p data-face="가"><b>가람</b> 바닷길은 얼마나 걸려요?</p>
    <ul>
      <li><p data-face="나"><b>나래</b> 쉬엄쉬엄 두 시간이요.</p></li>
      <li><p data-face="여"><b>여름</b> 모자를 꼭 챙겨요.</p></li>
    </ul>
  </li>
</ul>`,
    code: `.talk,
.talk ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
.talk ul { margin-left: 56px; }
.talk li li {
  position: relative;
  padding-top: 12px;
}
.talk p {
  position: relative;
  width: fit-content;
  margin: 0 0 0 56px;
  padding: 6px 16px 8px;
  border-radius: 4px 16px 16px;
  background: #e9edf5;
  font-size: 17px;
}
.talk b {
  display: block;
  font-size: 15px;
}
.talk p::before {
  content: attr(data-face);
  content: attr(data-face) / '';
  position: absolute;
  top: 0;
  left: -56px;
  width: 44px;
  border-radius: 50%;
  background: #7a4a1e;
  color: #fff;
  font-size: 19px;
  font-weight: 700;
  line-height: 44px;
  text-align: center;
}
.talk ul p::before { background: #1f6d51; }

/* 내려오는 선, 휘어 들어가는 선, 다음 답글로 가는 선 */
.talk li:has(> ul) > p::after,
.talk li li::before,
.talk li li:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: -36px;
  border-left: 3px solid #a9b3c6;
}
.talk li:has(> ul) > p::after { top: 50px; }
.talk li li::before {
  bottom: auto;
  width: 28px;
  height: 32px;
  border-bottom: 3px solid #a9b3c6;
  border-bottom-left-radius: 16px;
}`,
    see: ['has', 'border-radius-corners', 'before', 'content-attr', 'make-chat', 'html:make-comments', 'js:make-comments'],
    kw: '댓글 디자인 대댓글 답글 들여쓰기 댓글 선 연결선 스레드 댓글창 꾸미기 thread comment line',
  },
  {
    id: 'make-profile-card', name: '사람 소개 카드', ko: '띠 사진에 걸친 얼굴', cat: 'part', lv: 2, kind: 'make', since: 2023,
    easy: '위에 넓은 사진을 깔고 둥근 얼굴을 반쯤 걸쳐요. 글쓴이나 함께하는 사람을 한 장으로 소개할 때 써요.',
    pro: '얼굴을 위로 끌어 올린 것은 음수 margin 이에요. 얼굴 높이의 반쯤을 빼면 사진의 아래 끝에 걸쳐져요. position 으로 옮기면 원래 자리가 빈칸으로 남지만, margin 은 아래의 이름까지 함께 끌어 올려요. 얼굴 둘레의 흰 테두리는 카드의 바탕색과 같아서 사진을 도려낸 것처럼 보여요. 이웃 단추는 체크 상자라서 JS 없이도 켜진 모습으로 바뀌어요.',
    tips: ['띠 사진은 꾸밈이라 alt 를 비워요. 얼굴에는 누구인지 적어요. 그래야 낭독기가 필요한 것만 읽어요.', '얼굴에 position: relative 가 없으면 크롬과 파이어폭스에서 흰 테두리가 사진 뒤로 숨어요. 테두리는 그림의 속보다 먼저 칠해지기 때문이에요.'],
    html: `<article class="who">
  <img src="mountain.svg" alt="">
  <svg viewBox="0 0 80 80" role="img" aria-label="가람의 얼굴 그림">
    <path d="M0 0h80v80H0z" fill="#ffe2bd"/>
    <path d="M14 80a26 24 0 0 1 52 0z" fill="#c8452f"/>
    <path d="M24 34a16 18 0 0 0 32 0V22H24z" fill="#f5c19a"/>
    <path d="M20 36a20 20 0 0 1 40 0q-8-2-12-9-8 9-28 9z" fill="#3a2a22"/>
  </svg>
  <h3>가람</h3>
  <p>섬을 걷고 지도를 그려요</p>
  <label><input type="checkbox">이웃</label>
</article>`,
    code: `.who {
  width: 260px;
  padding-bottom: 18px;
  border: 1px solid #cfd5df;
  border-radius: 22px;
  background: #fff;
  text-align: center;
  overflow: hidden;
}
.who img {
  display: block;
  width: 100%;
  height: 86px;
  object-fit: cover;
}
.who svg {
  position: relative;
  display: block;
  width: 84px;
  margin: -50px auto 0;
  border: 5px solid #fff;
  border-radius: 50%;
}
.who h3 {
  margin: 4px 0 0;
  font-size: 22px;
}
.who p {
  margin: 0 0 12px;
  color: #555b66;
  font-size: 16px;
}
.who label {
  position: relative;
  display: inline-block;
  padding: 0 26px;
  border: 2px solid #2a46b0;
  border-radius: 99px;
  color: #2a46b0;
  font-size: 17px;
  font-weight: 700;
  line-height: 38px;
}
.who label::before { content: '+ '; }
.who label:has(:checked) {
  background: #2a46b0;
  color: #fff;
}
.who label:has(:checked)::before { content: '✓ '; }
.who input {
  appearance: none;
  position: absolute;
  inset: 0;
  margin: 0;
  border-radius: inherit;
  cursor: pointer;
}
.who input:focus-visible { outline: 3px solid #b3400a; }`,
    see: ['object-fit', 'margin', 'idea-photo-ratio', 'make-avatar', 'make-card', 'make-btn-toggle', 'html:make-profile-card'],
    kw: '프로필 카드 커버 사진 프로필 사진 겹치기 동그란 사진 팔로우 버튼 작성자 소개 팀원 소개 profile card',
  },
  {
    id: 'make-weather-card', name: '날씨 카드', ko: '기온 막대가 든 카드', cat: 'part', lv: 3, kind: 'make',
    easy: '지금 기온은 크게, 다가올 날은 낮은 기온부터 높은 기온까지 막대로 그려요. 어느 날이 더 따뜻한지 숫자를 읽지 않아도 보여요.',
    pro: '날마다 style 에 --lo 와 --hi 만 적으면 막대는 CSS 가 셈해서 그려요. 눈금이 5도부터 25도까지 스무 칸이라 1도가 5% 예요. 막대는 모두 끝에서 끝까지 똑같이 칠해 두고, clip-path 로 낮은 기온의 왼쪽과 높은 기온의 오른쪽을 잘라 내요. 그래서 같은 기온은 어느 줄에서나 같은 색이에요. 막대의 너비를 줄여 그리면 줄마다 색이 처음부터 다시 시작해요.',
    tips: ['겨울과 여름의 눈금은 달라야 해요. 보여 줄 날들의 가장 낮은 기온과 높은 기온에서 눈금을 정해요.', '막대만 두지 말고 숫자도 함께 적어요. 색과 길이로는 12도인지 13도인지 알 수 없어요.'],
    html: `<section class="sky">
  <h3>제주</h3>
  <p><b>19°</b>구름이 조금 있어요</p>
  <ul>
    <li style="--lo: 12; --hi: 19">
      오늘 <span>12°</span> <i></i> <span>19°</span>
    </li>
    <li style="--lo: 8; --hi: 14">
      내일 <span>8°</span> <i></i> <span>14°</span>
    </li>
    <li style="--lo: 13; --hi: 24">
      모레 <span>13°</span> <i></i> <span>24°</span>
    </li>
  </ul>
</section>`,
    code: `.sky {
  width: 260px;
  padding: 16px 22px 14px;
  border-radius: 24px;
  background:
    radial-gradient(circle at 82% 60px, #ffd65a 26px, #0000 27px),
    radial-gradient(circle at 82% 60px, #ffd65a44 40px, #0000 41px),
    linear-gradient(#143f75, #3370b0);
  color: #fff;
  font-size: 17px;
  font-weight: 600;
}
.sky h3,
.sky p {
  margin: 0;
  font-size: 18px;
}
.sky b {
  display: block;
  font-size: 56px;
  line-height: 1.1;
}
.sky ul {
  margin: 12px 0 0;
  padding: 8px 0 0;
  border-top: 1px solid #ffffff55;
  list-style: none;
}
.sky li {
  display: grid;
  grid-template-columns: 2.4em 2em 1fr 2em;
  align-items: center;
  gap: 8px;
  line-height: 32px;
}
.sky span { text-align: right; }

/* 옅은 눈금 위에 색 막대를 겹쳐요 */
.sky li::after,
.sky i {
  content: '';
  grid-area: 1 / 3;
  height: 8px;
  border-radius: 4px;
  background: #ffffff33;
}
.sky i {
  --left: calc((var(--lo) - 5) * 5%);
  --right: calc((25 - var(--hi)) * 5%);
  background: linear-gradient(90deg, #7fd8ff, #ffe27a, #ff9a5c);
  clip-path: inset(0 var(--right) 0 var(--left) round 4px);
}`,
    see: ['clip-path', 'fn-inset', 'fn-calc', 'grid-area', 'idea-custom-property', 'html:make-weather-card', 'js:make-weather'],
    kw: '날씨 위젯 기온 막대 최저 최고 기온 주간 예보 날씨 앱 화면 온도 그래프 weather widget',
  },
  {
    id: 'make-product-card', name: '물건 카드', ko: '이름 길이가 달라도 나란한 값', cat: 'part', lv: 3, kind: 'make', since: 2023,
    easy: '사진, 이름, 값, 담기 단추를 한 장에 담아요. 이름이 두 줄인 물건이 섞여도 값과 단추가 옆 카드와 나란해요.',
    pro: '카드 안의 줄을 바깥 그리드에 맡겼어요. li 가 네 줄을 차지하고(grid-row: span 4), subgrid 로 그 네 줄의 높이를 물려받아요. 이름 줄의 높이는 나란히 놓인 카드 가운데 가장 긴 이름에 맞춰져요. 그래서 짧은 이름 밑에도 같은 만큼 자리가 남아요. flex 로 단추를 바닥에 붙이는 방법은 카드마다 따로 셈해서, 이름 줄의 높이까지 맞추지는 못해요. 링크를 카드 전체로 펴되, 단추는 그 위에 올려 따로 눌리게 했어요.',
    tips: ['빨간 할인율만 크게 두지 않아요. 실제로 낼 값이 가장 먼저 눈에 들어와야 해요.', '바깥 그리드의 줄 간격은 카드 안의 줄 사이에도 들어와요. 카드를 여러 줄로 띄울 때는 row-gap 대신 li 에 margin 을 줘요.'],
    html: `<ul class="shop">
  <li>
    <svg viewBox="0 0 100 90">
      <path d="M50 12a38 38 0 0 1 38 38H12a38 38 0 0 1 38-38z" fill="#d9483b"/>
      <path d="M48 50h5v22q0 5 5 5t5-5h5q0 10-10 10t-10-10z" fill="#5b3a29"/>
    </svg>
    <h3><a href="#">접는 우산</a></h3>
    <p><b>30%</b> 12,600원</p>
    <button>담기</button>
  </li>
  <li>
    <svg viewBox="0 0 100 90">
      <path d="M40 8h20v12H40z" fill="#39424e"/>
      <path d="M37 22h26q9 6 9 16v44H28V38q0-10 9-16z" fill="#2f86ad"/>
      <path d="M28 46h44v20H28z" fill="#d5edf7"/>
    </svg>
    <h3><a href="#">물이 새지 않는 여행 물병</a></h3>
    <p>18,000원</p>
    <button>담기</button>
  </li>
</ul>`,
    code: `.shop {
  display: grid;
  grid-template-columns: repeat(2, 142px);
  column-gap: 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.shop li {
  position: relative;
  display: grid;
  grid-row: span 4;
  grid-template-rows: subgrid;
}
.shop svg {
  width: 100%;
  height: 96px;
  border-radius: 16px;
  background: #f1e9dc;
}
.shop li:hover svg { background: #e6d9c4; }
.shop h3 {
  margin: 8px 0 0;
  font-size: 17px;
  line-height: 1.35;
}
.shop a {
  color: inherit;
  text-decoration: none;
}
.shop a::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 16px;
}
.shop p {
  margin: 2px 0 8px;
  font-size: 18px;
  font-weight: 800;
}
.shop b { color: #c2331f; }
.shop button {
  position: relative;
  min-height: 40px;
  border: 0;
  border-radius: 12px;
  background: #1b1d22;
  color: #fff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.shop button:hover { background: #41454f; }
.shop a:focus-visible { outline: none; }
.shop a:focus-visible::after,
.shop button:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 3px;
}`,
    see: ['subgrid', 'vs-subgrid-nested', 'idea-equal-height', 'make-card', 'make-price-tag', 'make-price-text', 'html:make-shop-page', 'html:json-product'],
    kw: '상품 카드 쇼핑몰 카드 가격 줄 맞추기 카드 높이 맞추기 장바구니 버튼 서브그리드 product card subgrid',
  },
  {
    id: 'make-boarding-pass', name: '탑승권', ko: '올리면 뜯어지는 꼬리표', cat: 'part', lv: 3, kind: 'make', since: 2023,
    easy: '비행기 표처럼 큰 쪽과 작은 꼬리표를 점선으로 이어요. 올리면 꼬리표가 살짝 뜯겨 나가요. 예매를 마친 화면에 잘 어울려요.',
    pro: '표는 두 조각이에요. 맞닿은 모서리를 mask 로 반지름 10px 만큼씩 파서, 붙여 놓으면 반달 모양의 홈이 돼요. 모서리가 위아래에 하나씩이라 mask 를 두 장 써서 위쪽 반과 아래쪽 반을 따로 맡겨요. 파이는 쪽은 --cut 에 right 나 left 로 적어 두 조각이 같은 규칙을 나눠 써요. 꼬리표는 왼쪽 아래 귀퉁이를 붙잡고(transform-origin) 돌아서 정말 뜯기는 것처럼 보여요.',
    tips: ['여기 막대 무늬는 꾸밈이라 찍히지 않아요. 진짜 표라면 찍을 수 있는 코드를 그림으로 넣어요.', '그림자를 주려면 두 조각을 감싼 것에 filter: drop-shadow() 를 써요. box-shadow 는 mask 에 함께 잘려요.'],
    html: `<a class="pass" href="#">
  <div class="main">
    <p>
      <b>서울</b>
      <svg viewBox="0 0 24 24" role="img" aria-label="에서">
        <path d="M22 12q0-2-4-2h-4L8 2H6l2 8H5L3 8H1l1 4
          -1 4h2l2-2h3l-2 8h2l6-8h4q4 0 4-2z"/>
      </svg>
      <b>제주</b>
    </p>
    <dl>
      <div><dt>떠나는 때</dt><dd>09:40</dd></div>
      <div><dt>타는 곳</dt><dd>7번</dd></div>
    </dl>
  </div>
  <dl class="stub">
    <div><dt>자리</dt><dd>12A</dd></div>
  </dl>
</a>`,
    code: `.pass {
  display: flex;
  width: max-content;
  color: #fff;
  text-decoration: none;
}
.main,
.stub {
  padding: 16px 20px;
  background: #b3400a;
  mask:
    radial-gradient(circle 10px at var(--cut) top, #0000 97%, #000) top,
    radial-gradient(circle 10px at var(--cut) bottom, #0000 97%, #000) bottom;
  mask-size: 100% 51%;
  mask-repeat: no-repeat;
}
.main {
  --cut: right;
  border-right: 3px dashed #ffd9c2;
  border-radius: 18px 0 0 18px;
}
.stub {
  --cut: left;
  border-radius: 0 18px 18px 0;
  transform-origin: 0 100%;
}
.stub::after {
  content: '';
  display: block;
  height: 44px;
  margin-top: 12px;
  background: repeating-linear-gradient(90deg, #fff 0 3px, #0000 3px 5px,
    #fff 5px 6px, #0000 6px 10px);
}
.pass:hover .stub,
.pass:focus-visible .stub { rotate: 7deg; }
.pass p {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 12px;
  font-size: 30px;
}
.pass svg { width: 34px; }
.pass path { fill: #ffd9c2; }
.pass :is(dl, dd) { margin: 0; }
.main dl {
  display: flex;
  gap: 24px;
}
.pass dt { font-size: 14px; }
.pass dd {
  font-size: 20px;
  font-weight: 800;
}

@media (prefers-reduced-motion: no-preference) {
  .stub { transition: rotate 0.3s; }
}`,
    see: ['mask-gradient', 'fn-radial-gradient', 'transform-origin', 'make-ticket', 'make-coupon', 'html:make-boarding-pass', 'html:make-ticket-page'],
    kw: '비행기 표 보딩패스 항공권 티켓 디자인 점선 뜯는 선 반원 홈 예매 완료 boarding pass',
  },
  {
    id: 'make-receipt', name: '영수증', ko: '기계에서 나오는 종이', cat: 'part', lv: 3, kind: 'make', since: 2023, still: 1,
    easy: '까만 틈에서 종이가 드르륵 내려오며 영수증이 나와요. 값을 치른 다음 화면에서 무엇을 샀는지 보여 줄 때 써요.',
    pro: '종이는 제 높이만큼 위에서 시작해 제자리로 내려와요. 그대로 두면 틈 위로도 종이가 보이니, 올라간 만큼 clip-path 로 윗부분을 잘라 둬요. 두 값이 같은 빠르기로 0 이 되기 때문에 잘린 선이 늘 틈에 머물러요. steps(9) 는 움직임을 아홉 번으로 끊어서 기계가 한 줄씩 찍어 내는 느낌을 줘요. 톱니 모양의 끝은 conic-gradient 로 만든 세모를 mask 에 되풀이한 것이에요.',
    tips: ['값을 확인하는 화면이라 기다리게 하면 안 돼요. 1.5초 안에 다 나오게 하고, 되풀이하지 않아요.', '종이로도 뽑을 수 있어야 하면 @media print 에서 mask 와 animation 을 꺼요.'],
    html: `<div class="printer">
  <section class="paper">
    <h3>바다 식당</h3>
    <dl>
      <div><dt>고기국수 2</dt><dd>18,000</dd></div>
      <div><dt>귤 주스 1</dt><dd>5,000</dd></div>
      <div class="sum"><dt>더한 값</dt><dd>23,000원</dd></div>
    </dl>
  </section>
</div>`,
    code: `.printer {
  width: 236px;
  padding: 16px 22px 20px;
  border-radius: 22px;
  background: #a9c4bb;
}
.printer::before {
  content: '';
  display: block;
  height: 16px;
  margin: 0 -8px -8px;
  border-radius: 8px;
  background: #22312c;
}
.paper {
  position: relative;
  padding: 14px 18px 26px;
  background: #fffdf4;
  color: #26241d;
  font-size: 17px;
  mask:
    conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg)
    50% / 16px 100%;
  animation: print 1.4s steps(9);
}
@keyframes print {
  from {
    clip-path: inset(100% 0 0);
    translate: 0 -100%;
  }
  to { clip-path: inset(0); }
}
.paper h3 {
  margin: 0 0 8px;
  font-size: 19px;
  text-align: center;
}
.paper dl { margin: 0; }
.paper div {
  display: flex;
  justify-content: space-between;
}
.paper dd {
  margin: 0;
  font-variant-numeric: tabular-nums;
}
.paper .sum {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 2px dashed #8d8772;
  font-size: 20px;
  font-weight: 800;
}

@media (prefers-reduced-motion: reduce) {
  .paper { animation: none; }
}`,
    see: ['clip-path', 'fn-conic-gradient', 'mask-gradient', 'fn-steps', 'make-zigzag', 'make-dot-leader', 'html:make-receipt'],
    kw: '영수증 애니메이션 결제 완료 화면 프린터 종이 나오기 톱니 모양 끝 주문 내역 receipt print animation',
  },
  {
    id: 'make-calendar', name: '달력', ko: '이어진 날을 잇는 띠', cat: 'part', lv: 3, kind: 'make', since: 2023,
    easy: '여행하는 날처럼 이어진 날짜를 한 줄의 띠로 묶어 보여 줘요. 하루뿐인 날은 저절로 동그라미가 돼요.',
    pro: '고른 날에는 class="on" 만 붙여요. 어디가 처음이고 끝인지는 CSS 가 찾아요. 앞의 칸이 .on 이 아니면(:not(.on + .on)) 처음이고, 뒤의 칸이 .on 이 아니면(:not(:has(+ .on))) 끝이에요. 처음에는 왼쪽 두 귀퉁이, 끝에는 오른쪽 두 귀퉁이만 둥글려요. 하루뿐이면 둘 다 걸려서 동그라미가 돼요. border-spacing 의 가로를 0 으로 둬야 칸 사이가 벌어지지 않고 띠가 이어져요.',
    tips: ['색으로 칠한 날은 낭독기가 몰라요. caption 에 ‘10일부터 12일까지 제주’ 처럼 글로도 적어 줘요.', '띠는 주가 바뀌면 끊겨요. 다음 줄의 첫 칸에서도 왼쪽이 둥글어지는 것은 자연스러워서 그대로 뒀어요.'],
    html: `<table class="trip">
  <caption>2027년 2월</caption>
  <tr>
    <th>월</th><th>화</th><th>수</th><th>목</th>
    <th>금</th><th>토</th><th>일</th>
  </tr>
  <tr>
    <td>1</td><td>2</td><td>3</td><td aria-current="date">4</td>
    <td>5</td><td>6</td><td>7</td>
  </tr>
  <tr>
    <td>8</td><td>9</td><td class="on">10</td><td class="on">11</td>
    <td class="on">12</td><td>13</td><td>14</td>
  </tr>
  <tr>
    <td>15</td><td>16</td><td>17</td><td>18</td>
    <td>19</td><td class="on">20</td><td>21</td>
  </tr>
  <tr>
    <td>22</td><td>23</td><td>24</td><td>25</td>
    <td>26</td><td>27</td><td>28</td>
  </tr>
</table>`,
    code: `.trip {
  padding: 8px 14px 10px;
  border-spacing: 0 5px;
  border-radius: 20px;
  background: #17212b;
  color: #e7edf3;
  font-size: 18px;
  font-weight: 600;
  text-align: center;
}
.trip caption {
  margin-bottom: 8px;
  color: #17212b;
  font-size: 20px;
  font-weight: 800;
}
.trip th {
  color: #a4b4c4;
  font-size: 15px;
}
.trip td {
  width: 42px;
  height: 38px;
  padding: 0;
}
.trip .on {
  background: #35c79f;
  color: #06251d;
  font-weight: 800;
}

/* 칸 사이에 비치는 실금을 덮어요 */
.on + .on { box-shadow: -1px 0 #35c79f; }

/* 띠의 처음과 끝 */
.on:not(.on + .on) {
  border-start-start-radius: 19px;
  border-end-start-radius: 19px;
}
.on:not(:has(+ .on)) {
  border-start-end-radius: 19px;
  border-end-end-radius: 19px;
}

/* 오늘 */
.trip [aria-current] {
  border-radius: 19px;
  box-shadow: inset 0 0 0 2px #ffd65a;
  color: #ffd65a;
}`,
    see: ['sel-next', 'has', 'not', 'border-spacing', 'html:make-calendar', 'js:make-calendar'],
    kw: '캘린더 날짜 범위 기간 표시 여행 날짜 예약 달력 날짜 띠 연속 날짜 date range calendar',
  },
  {
    id: 'make-kanban', name: '할 일 판', ko: '넘치면 붉어지는 칸', cat: 'part', lv: 3, kind: 'make', since: 2023,
    easy: '‘할 일’, ‘하는 중’, ‘끝’ 으로 칸을 나누고 일을 카드로 붙여요. ‘하는 중’ 에 셋 이상 쌓이면 칸이 붉어져서 벌여 놓은 일이 많다고 알려요.',
    pro: '몇 개나 쌓였는지는 세지 않고 :has(li:nth-child(3)) 으로 물어봐요. 셋째 카드가 있으면 셋 이상이라는 뜻이에요. 카드를 옮기면 규칙이 바로 다시 맞춰지니, 색을 바꾸는 JS 를 따로 짤 일이 없어요. 빈 칸에 적히는 글도 :not(:has(li)) 로 카드가 하나도 없을 때만 나와요. :empty 는 안에 줄바꿈만 있어도 듣지 않아서 쓰지 않았어요.',
    tips: ['카드를 끌어 옮기는 것은 JS 의 일이에요. 끌지 못하는 사람을 위해 옮길 칸을 고르는 단추도 함께 둬요.', '휴대폰에서는 세 칸이 너무 좁아요. 한 칸씩 옆으로 넘기게 하거나 위아래로 쌓아요.'],
    html: `<div class="board">
  <section>
    <h3>할 일</h3>
    <ul>
      <li>숙소 잡기</li>
      <li>지도 뽑기</li>
      <li>모자 찾기</li>
    </ul>
  </section>
  <section class="now">
    <h3>하는 중</h3>
    <ul>
      <li>배표 사기</li>
      <li>짐 싸기</li>
      <li>날씨 보기</li>
    </ul>
  </section>
  <section>
    <h3>끝</h3>
    <ul></ul>
  </section>
</div>`,
    code: `.board {
  display: grid;
  grid-template-columns: repeat(3, 108px);
  align-items: start;
  gap: 8px;
}
.board section {
  padding: 8px;
  border-radius: 14px;
  background: #e1e6f0;
}
.board h3 {
  margin: 0 4px 6px;
  font-size: 17px;
}
.board ul {
  display: grid;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.board li {
  padding: 7px 8px;
  border-left: 5px solid #3f63c9;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 1px 3px rgb(16 24 40 / 0.25);
  font-size: 15px;
  font-weight: 600;
}

/* 하는 중에 셋째 카드가 있으면 너무 많은 것이에요 */
.now:has(li:nth-child(3)) { background: #ffd2c7; }
.now:has(li:nth-child(3)) li { border-color: #c2331f; }
.now:has(li:nth-child(3))::after {
  content: '너무 많아요';
  display: block;
  margin-top: 6px;
  color: #8f1f10;
  font-weight: 800;
  text-align: center;
}
.board ul:not(:has(li))::before {
  content: '아직 없어요';
  border: 2px dashed #8b95ab;
  border-radius: 8px;
  color: #4a5366;
  line-height: 60px;
  text-align: center;
}`,
    see: ['has', 'pick-quantity-more', 'pick-empty-list', 'empty', 'idea-has-patterns', 'js:make-kanban', 'js:make-drag-sort'],
    kw: '칸반 보드 작업 보드 할 일 카드 진행 상태 열 나누기 일정 관리 빈 칸 안내 kanban board',
  },
] satisfies CssEntry[]

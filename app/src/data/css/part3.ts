// 만들기 · 부품: 입력 칸, 숫자를 보여 주는 것, 비었거나 불러올 때, 틀과 표
import type { CssEntry } from '../../types'

export default [
  {
    id: 'make-upload-box', name: '파일 놓는 자리', ko: '점선으로 두른 파일 칸', cat: 'part', lv: 2, kind: 'make',
    easy: '점선으로 두른 상자에 파일을 끌어다 놓아요. 상자 어디를 눌러도 파일 고르는 창이 떠요. 서류나 사진을 받는 화면에 써요.',
    pro: '점선 상자가 곧 input 이에요. 안쪽 여백을 크게 줘서 상자 전체를 누르는 자리이자 놓는 자리로 만들었어요. 기본 단추는 ::file-selector-button 으로 감췄고, 고른 파일 이름은 브라우저가 아래 띠에 적어 줘요. 아이콘과 글은 그리드의 같은 칸에 겹쳐 올리고 pointer-events: none 을 줬어요. 그래서 글 위를 눌러도 뒤의 입력 칸이 받아요.',
    tips: [':hover 로는 파일을 끌고 왔는지 알 수 없어요. 그때 색을 바꾸려면 JS 의 dragenter 와 dragleave 에서 class 를 붙이고 떼요.', 'pointer-events: none 을 빼면 글 위에 떨어진 파일이 칸에 담기지 않아요. 브라우저가 그 파일을 그냥 열어 버려요.', 'accept 는 고르는 창을 거를 뿐이에요. 끌어다 놓은 파일은 다른 종류일 수 있으니 서버에서도 확인해요.'],
    html: `<div class="drop">
  <input type="file" id="files" accept=".pdf" multiple aria-describedby="hint">
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <path d="M24 34V10M13 20 24 9l11 11M7 32v8h34v-8"/>
  </svg>
  <label for="files">예약한 표 올리기</label>
  <p id="hint">끌어다 놓거나 눌러서 골라요. PDF 만 돼요.</p>
</div>`,
    code: `.drop {
  display: grid;
  grid-template-rows: 4.5rem 2rem 2.5rem 3rem;
  justify-items: center;
  max-width: 320px;
  color: #16205e;
}
.drop > * {
  grid-column: 1;
  margin: 0;
  pointer-events: none;
}
.drop input {
  grid-row: 1 / -1;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 9.7rem 1rem 0;
  border: 2px dashed #3451c6;
  border-radius: 16px;
  background:
    linear-gradient(#dbe1ff 0 0) bottom / 100% 2.75rem no-repeat
    #f4f6ff;
  color: inherit;
  font: inherit;
  cursor: pointer;
  pointer-events: auto;
}
.drop input::file-selector-button { display: none; }
.drop svg {
  grid-row: 1;
  align-self: end;
  width: 46px;
  fill: none;
  stroke: #3451c6;
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.drop label {
  grid-row: 2;
  font-size: 1.2rem;
  font-weight: 700;
}
.drop p {
  grid-row: 3;
  padding: 0 1rem;
  font-size: 0.9rem;
  text-align: center;
}
.drop input:hover { background-color: #e6ebff; }
.drop input:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}`,
    see: ['file-selector-button', 'pointer-events-none', 'html:input-file', 'html:make-photo-upload', 'js:make-file-drop', 'js:event-drop-files'],
    kw: '파일 업로드 드래그 앤 드롭 드롭존 첨부 파일선택 버튼 숨기기 끌어다 놓기 dropzone file upload',
  },
  {
    id: 'make-tag-input', name: '낱말을 넣는 칸', ko: '칩 뒤에 이어 적는 칸', cat: 'part', lv: 3, kind: 'make',
    easy: '적은 낱말이 칩으로 쌓이고, 그 뒤에 이어서 또 적는 칸이에요. 꼬리표나 받는 사람처럼 여러 개를 넣을 때 써요.',
    pro: '테두리는 바깥 상자에 그리고 적는 칸의 테두리는 지웠어요. 칩과 칸이 한 덩어리로 보이니, 초점도 :focus-within 으로 상자 전체에 보여 줘요. 칸에는 flex: 1 1 110px 을 줬어요. 칩 뒤에 110px 이 남으면 그 줄을 끝까지 채우고, 모자라면 다음 줄로 내려가 한 줄을 다 써요. 칩을 묶은 ul 은 display: contents 라 상자가 없어요. 그래서 칩과 칸이 한 줄에 이어져요.',
    tips: ['Enter 로 칩을 더하고 × 로 빼는 일은 JS 가 해요. 한글은 조합하는 동안에도 Enter 가 들어오니 isComposing 이 참이면 넘겨요.', '칩이 많아지면 상자가 끝없이 길어져요. max-height 와 overflow-y: auto 를 줘서 네 줄쯤에서 멈춰요.', 'ul 에 이름을 붙여 둬요. 적는 칸에만 이름이 있으면 낭독기로는 벌써 무엇을 넣었는지 찾기 어려워요.'],
    html: `<div class="field">
  <label for="item">가져갈 것</label>
  <div class="box">
    <ul role="list" aria-label="넣은 것">
      <li>우산 <button type="button" aria-label="우산 빼기">×</button></li>
      <li>충전기 <button type="button" aria-label="충전기 빼기">×</button></li>
      <li>물병 <button type="button" aria-label="물병 빼기">×</button></li>
    </ul>
    <input id="item" placeholder="하나 더 적기">
  </div>
</div>`,
    code: `.field { max-width: 320px; }
.field label {
  display: block;
  margin-bottom: 6px;
  font-weight: 700;
}
.box {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 6px;
  border: 2px solid #7b8494;
  border-radius: 14px;
  background: #fff;
}
.box:focus-within {
  border-color: #3451c6;
  box-shadow: 0 0 0 3px #b9c5ff;
}
.box ul {
  display: contents;
  list-style: none;
}
.box li {
  display: flex;
  align-items: center;
  padding-left: 12px;
  border-radius: 9px;
  background: #ffe08a;
}
.box button {
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 9px;
  background: none;
  color: inherit;
  font-size: 20px;
  cursor: pointer;
}
.box button:hover { background: #ffc93c; }
.box button:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: -3px;
}
.box input {
  flex: 1 1 110px;
  box-sizing: border-box;
  min-width: 0;
  height: 40px;
  padding: 0 8px;
  border: 0;
  outline: 0;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 16px;
}
.box input::placeholder { color: #555b66; }`,
    see: ['focus-within', 'display-contents', 'flex-1', 'flex-wrap', 'make-chip', 'js:make-tag-input'],
    kw: '태그 입력 칩 입력 해시태그 적기 여러 개 넣기 받는 사람 칸 토큰 tag input chips field',
  },
  {
    id: 'make-range', name: '미는 막대', ko: '찬 만큼 칠해지는 막대', cat: 'part', lv: 3, kind: 'make',
    easy: '밝기나 소리 크기를 손으로 밀어 맞추는 두툼한 막대예요. 손잡이가 지나온 쪽만 파랗게 차서 얼마쯤인지 바로 보여요.',
    pro: '크롬과 사파리에는 지나온 쪽만 고르는 선택자가 없어요. 그래서 손잡이 왼쪽에 아주 큰 그림자를 드리우고, 입력 칸의 overflow: hidden 이 막대 모양으로 잘라요. 그림자를 왼쪽으로 400px 밀고 386px 퍼뜨려서, 둘의 차이인 14px 만큼 안쪽, 곧 손잡이 한가운데에서 칠이 끝나요. 파이어폭스는 지나온 쪽을 ::-moz-range-progress 로 바로 칠해요.',
    tips: ['그림자가 닿는 길이는 780px 쯤이에요. 막대를 더 길게 쓰면 왼쪽 끝이 비니, 두 수를 같은 만큼 키워요.', '막대만 봐서는 몇인지 몰라요. 값이 중요하면 output 을 곁에 두고 JS 로 함께 바꿔요.', 'overflow: hidden 은 손잡이를 떠 보이게 하는 그림자까지 잘라요. 손잡이는 테두리로 눈에 띄게 해요.'],
    html: `<div class="sliders">
  <label for="light">화면 밝기</label>
  <input type="range" id="light" value="70">
  <label for="rain">빗소리 크기</label>
  <input type="range" id="rain" value="35">
</div>`,
    code: `.sliders {
  display: grid;
  gap: 6px;
  width: 280px;
  font-weight: 700;
}
input {
  appearance: none;
  overflow: hidden;
  box-sizing: border-box;
  width: 100%;
  height: 46px;
  margin: 0 0 12px;
  border: 2px solid #3451c6;
  border-radius: 14px;
  background: #dbe1ff;
  cursor: pointer;
}
input:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
input::-webkit-slider-thumb {
  appearance: none;
  box-sizing: border-box;
  width: 28px;
  height: 42px;
  border: 2px solid #3451c6;
  border-radius: 12px;
  background: #fff;
  /* 14px(손잡이 너비의 절반)만큼 안쪽에서 끝나는 그림자 */
  box-shadow: -400px 0 0 386px #3451c6;
}
/* 파이어폭스 */
input::-moz-range-thumb {
  box-sizing: border-box;
  width: 28px;
  height: 42px;
  border: 2px solid #3451c6;
  border-radius: 12px;
  background: #fff;
}
input::-moz-range-progress {
  height: 42px;
  border-radius: 12px 0 0 12px;
  background: #3451c6;
}`,
    see: ['slider-thumb', 'moz-range-parts', 'appearance-none', 'box-shadow', 'html:input-range', 'js:make-range-value'],
    kw: '슬라이더 레인지 볼륨 조절 밝기 조절 드래그 막대 채워지는 슬라이더 색 안바뀜 range slider fill',
  },
  {
    id: 'make-checkbox', name: '체크 상자', ko: '모두 · 일부 · 아직', cat: 'part', lv: 3, kind: 'make',
    easy: '하나씩 체크하고, 맨 위 상자로 한꺼번에 켜고 끄는 모양이에요. 한꺼번에 바꾸는 일은 JS 로 이어 줘요. 몇 개만 골랐을 때는 맨 위에 체크 대신 줄을 그어 알려요.',
    pro: 'input 의 기본 모양을 지우고 ::before 하나로 표시를 그려요. 체크와 줄은 같은 네모를 clip-path 로 다르게 오린 것이에요. 표시는 처음부터 있고 scale: 0 으로 숨어 있다가, 켜지면 1 로 커져요. 고대비 테마에서는 배경색이 지워져 이 표시가 안 보여요. 그래서 그때만 appearance: auto 로 브라우저가 그려 주는 상자를 돌려줘요.',
    tips: [':indeterminate 는 HTML 속성으로 못 켜요. JS 로 box.indeterminate = true 를 적어야 하고, 사람이 누르면 저절로 풀려요.', '줄은 모양일 뿐이에요. 폼을 보낼 때는 checked 만 보니, 줄만 그어진 상자는 안 고른 것과 같아요.', '상자는 26px 이지만 label 한 줄이 통째로 눌려요. 상자만 키우는 것보다 줄을 44px 로 잡는 편이 누르기 쉬워요.'],
    html: `<fieldset class="pack">
  <legend>제주에 가져갈 것</legend>
  <label class="all"><input type="checkbox" class="some"> 모두 챙겼어요</label>
  <label><input type="checkbox" checked> 우산</label>
  <label><input type="checkbox" checked> 충전기</label>
  <label><input type="checkbox"> 물병</label>
</fieldset>`,
    code: `.pack {
  width: 250px;
  margin: 0;
  padding: 0;
  border: 0;
}
.pack legend {
  padding-bottom: 6px;
  font-weight: 700;
}
.pack label {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  padding-left: 32px;
  cursor: pointer;
}
.pack .all {
  padding-left: 0;
  border-bottom: 2px solid #c3c9d4;
}
input {
  appearance: none;
  display: grid;
  place-content: center;
  flex: none;
  width: 26px;
  height: 26px;
  margin: 0;
  border: 2px solid #555b66;
  border-radius: 8px;
  background: #fff;
}
input::before {
  width: 14px;
  height: 14px;
  background: #fff;
  clip-path: polygon(14% 44%, 0 62%, 42% 100%, 100% 18%, 82% 4%, 40% 66%);
  content: '';
  scale: 0;
  transition: scale 0.15s;
}
/* .some 은 JS 없이 ‘일부’ 의 모습을 보려고 붙였어요 */
input:is(:checked, :indeterminate, .some) {
  border-color: #3451c6;
  background: #3451c6;
}
input:is(:checked, :indeterminate, .some)::before { scale: 1; }
input:is(:indeterminate, .some:not(:checked))::before {
  clip-path: inset(38% 0);
}
input:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
@media (forced-colors: active) {
  input { appearance: auto; }
}`,
    see: ['indeterminate', 'idea-custom-checkbox', 'appearance-none', 'clip-path', 'mq-forced-colors', 'js:make-select-all'],
    kw: '체크박스 전체 선택 모두 선택 일부 선택 빼기 표시 체크 애니메이션 indeterminate checkbox select all',
  },
  {
    id: 'make-otp', name: '인증 번호 여섯 칸', ko: '적은 만큼 칠해지는 칸', cat: 'part', lv: 3, kind: 'make', since: 2026,
    easy: '칸은 하나인데 밑줄 여섯 개로 보여요. 적은 만큼 파랗게 칠해지고, 다음에 적을 자리는 주황 밑줄로 알려 줘요.',
    pro: 'field-sizing: content 를 주면 입력 칸의 너비가 적은 글을 따라 늘어요. 숫자 하나가 44px 을 차지하게 letter-spacing 을 맞췄으니, 세 자를 적으면 132px 만큼만 칠해져요. 바로 뒤에 붙은 ::after 가 다음 자리를 가리켜요. 여섯 자를 다 적으면 상자 밖으로 밀려나 잘려요. 이때 hidden 이면 커서를 따라 상자 속이 밀려서 clip 을 썼어요. 상자가 label 안에 있어서 빈 밑줄을 눌러도 적을 수 있어요.',
    tips: ['칸을 정말로 여섯 개 두면 붙여넣기, 지우기, 문자로 온 번호 채우기를 모두 JS 로 이어 줘야 해요. 하나로 두면 그대로 돼요.', 'field-sizing 은 파이어폭스가 152(2026년 6월)부터 알아요. 모르는 브라우저에서는 여섯 자리가 다 칠해져 보일 뿐, 적는 데는 문제없어요.'],
    html: `<label class="otp">
  문자로 받은 여섯 자리
  <span class="slots">
    <input inputmode="numeric" autocomplete="one-time-code"
      pattern="[0-9]{6}" maxlength="6" value="061" required>
  </span>
</label>`,
    code: `.otp { font-weight: 700; }
.slots {
  --bar: 36px;
  --step: 44px;
  display: flex;
  overflow: clip;
  width: calc(6 * var(--step));
  height: 56px;
  margin-top: 8px;
  padding: 4px 0 4px 8px;
  border-radius: 10px;
  background: linear-gradient(90deg, #7b8494 var(--bar), #0000 0)
    0 100% / var(--step) 5px repeat-x content-box;
}
.slots input {
  --pad: calc((var(--bar) - 1ch) / 2);
  flex: none;
  box-sizing: border-box;
  field-sizing: content;
  min-width: var(--pad);
  margin-right: calc(-1 * var(--pad));
  padding: 0 0 0 var(--pad);
  border: 0;
  outline: 0;
  background: repeating-linear-gradient(
    90deg, #3451c6 0 var(--bar), #0000 0 var(--step)
  ) 0 / calc(100% - var(--pad) - 4px) no-repeat;
  caret-color: #1b1d22;
  color: #fff;
  font: 700 28px ui-monospace, monospace;
  letter-spacing: calc(var(--step) - 1ch);
}
/* 다음에 적을 자리 */
.slots::after {
  flex: none;
  width: var(--bar);
  border-bottom: 5px solid #b3400a;
  content: '';
}
.slots:focus-within {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}`,
    see: ['field-sizing', 'letter-spacing', 'overflow-clip', 'focus-within', 'html:make-otp', 'js:make-otp-input'],
    kw: '인증번호 입력 6자리 오티피 핀 번호 밑줄 칸 한 글자씩 칸 나누기 otp pin code input',
  },
  {
    id: 'make-date-badge', name: '날짜 딱지', ko: '달과 날을 쌓은 네모', cat: 'part', lv: 2, kind: 'make',
    easy: '달은 위 띠에, 날은 크게 적은 네모 딱지예요. 일정 목록의 왼쪽에 두면 날짜만 훑으며 찾을 수 있어요.',
    pro: '위 띠와 큰 숫자와 요일을 그리드 하나에 세로로 쌓아요. 너비를 60px 로 못 박고 flex: none 을 줘서, 날짜가 한 자리든 두 자리든 오른쪽 글이 같은 자리에서 시작해요. overflow: hidden 은 위 띠를 둥근 모서리에 맞춰 잘라요. 줄 간격이 1 이라 글자 위아래에 빈틈이 없고, 사이는 gap 과 padding 으로만 띄워요. 날짜는 datetime 에 2026-12-24 꼴로 한 번 더 적어요.',
    tips: ['해를 넘기는 목록에서는 1월이 올해인지 내년인지 헷갈려요. 해가 바뀌는 자리에 연도를 적거나 띠 색을 바꿔요.', '요일을 손으로 적으면 틀리기 쉬워요. 날짜 하나만 두고 JS 의 Intl.DateTimeFormat 으로 뽑아요.'],
    html: `<ul class="plan" role="list">
  <li>
    <time class="day" datetime="2026-12-24">
      <b>12월</b> <strong>24</strong> 목요일
    </time>
    <p><b>강릉 밤바다</b> 저녁 7시에 역 앞</p>
  </li>
  <li>
    <time class="day" datetime="2026-12-31">
      <b>12월</b> <strong>31</strong> 목요일
    </time>
    <p><b>부산 해넘이</b> 낮 4시에 다리 아래</p>
  </li>
  <li class="next">
    <time class="day" datetime="2027-01-03">
      <b>1월</b> <strong>3</strong> 일요일
    </time>
    <p><b>제주 오름</b> 아침 8시에 숙소 앞</p>
  </li>
</ul>`,
    code: `.plan {
  display: grid;
  gap: 9px;
  margin: 0;
  padding: 2px;
  list-style: none;
}
.plan li {
  display: flex;
  align-items: center;
  gap: 16px;
}
.plan p { margin: 0; }
.plan p b {
  display: block;
  font-size: 17px;
}
.day {
  display: grid;
  flex: none;
  gap: 4px;
  overflow: hidden;
  width: 60px;
  padding-bottom: 5px;
  border: 1px solid #c3c9d4;
  border-radius: 12px;
  background: #fff;
  color: #555b66;
  font-size: 12px;
  line-height: 1;
  text-align: center;
}
.day b {
  padding: 4px 0;
  background: #c0213f;
  color: #fff;
  font-size: 13px;
}
.day strong {
  color: #1b1d22;
  font-size: 27px;
}
/* 해가 바뀐 뒤 */
.next .day b { background: #3451c6; }`,
    see: ['overflow-hidden', 'flex-none', 'line-height', 'html:time', 'html:attr-datetime', 'js:intl-date-time-format'],
    kw: '날짜 배지 일정 목록 디데이 달력 아이콘 행사 날짜 이벤트 리스트 calendar date badge event list',
  },
  {
    id: 'make-stat-card', name: '숫자 카드', ko: '오르내림까지 보이는 수', cat: 'part', lv: 3, kind: 'make', since: 2023,
    easy: '중요한 수 하나를 크게 적은 카드예요. 지난번보다 늘었는지 줄었는지와 그동안의 흐름을 작은 선으로 곁들여요.',
    pro: 'SVG 의 좌표에 값을 그대로 썼어요. viewBox 의 높이가 90 이니 82km 는 바닥에서 82, 위에서 8 이에요. preserveAspectRatio="none" 이 그림을 카드 너비에 맞춰 늘이고, vector-effect: non-scaling-stroke 가 선의 굵기는 그대로 지켜 줘요. 양 끝의 점 넷은 그림 밖에 둬서 옆과 바닥의 선이 안 보여요. 세모는 꾸밈이고, 뜻은 ‘늘었어요’ 라는 글이 전해요.',
    tips: ['늘어난 것이 늘 좋은 일은 아니에요. 쓴 돈이 늘었는데 초록이면 헷갈려요. 색은 수의 뜻에 맞춰 따로 정해요.', '작은 선은 흐름만 보여 줘요. 눈금이 없으니 중요한 값은 글로 적고, 그림은 aria-hidden 으로 숨겨요.'],
    html: `<div class="stats">
  <section>
    <h3>걸은 거리</h3>
    <p class="num">82<small>km</small></p>
    <p class="up">지난달보다 12km 늘었어요</p>
    <svg viewBox="0 0 100 90" preserveAspectRatio="none" aria-hidden="true">
      <polyline points="-9,99 -9,50 0,50 20,35 40,42
        60,28 80,20 100,8 109,8 109,99"/>
    </svg>
  </section>
  <section class="rain">
    <h3>비 온 날</h3>
    <p class="num">3<small>일</small></p>
    <p class="down">지난달보다 4일 줄었어요</p>
    <svg viewBox="0 0 100 11" preserveAspectRatio="none" aria-hidden="true">
      <polyline points="-9,15 -9,6 0,6 20,3 40,1
        60,5 80,4 100,8 109,8 109,15"/>
    </svg>
  </section>
</div>`,
    code: `.stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  max-width: 320px;
  word-break: keep-all;
}
.stats section {
  --ink: #b3400a;
  overflow: hidden;
  border: 1px solid #c3c9d4;
  border-radius: 16px;
  background: #fff;
}
.stats .rain { --ink: #3451c6; }
.stats :is(h3, p) {
  margin: 0;
  padding: 0 14px;
  font-size: 14px;
}
.stats h3 { padding-top: 12px; }
.stats .num {
  font-size: 40px;
  font-weight: 800;
  line-height: 1.2;
}
.stats small {
  margin-left: 3px;
  font-size: 16px;
}
.up::before, .down::before {
  display: inline-block;
  width: 11px;
  height: 9px;
  margin-right: 5px;
  background: var(--ink);
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
  content: '';
}
.down::before { rotate: 180deg; }
.stats svg {
  display: block;
  width: 100%;
  height: 48px;
  margin-top: 8px;
}
.stats polyline {
  fill: color-mix(in srgb, var(--ink) 18%, #fff);
  stroke: var(--ink);
  stroke-width: 3px;
  vector-effect: non-scaling-stroke;
}`,
    see: ['vector-effect', 'nums-tabular', 'make-dashboard', 'fn-color-mix', 'html:svg-polyline', 'html:svg-preserveaspectratio'],
    kw: '통계 카드 지표 카드 증감 표시 스파크라인 작은 그래프 전월 대비 stat card kpi sparkline',
  },
  {
    id: 'make-bar-chart', name: '막대그래프', ko: '영하까지 그리는 막대', cat: 'part', lv: 3, kind: 'make', since: 2023,
    easy: '값이 0 보다 크면 위로, 작으면 아래로 자라는 막대예요. 기온이나 남은 돈처럼 0 아래의 수가 섞인 것을 견줄 때 써요.',
    pro: '막대의 바닥은 0도 줄이에요. bottom 에는 min(var(--t), 0) 을 더해서 영하일 때만 바닥이 내려가요. 높이는 max(var(--t), -1 * var(--t)) 라서 영하에도 음수가 되지 않아요. 1도를 몇 px 로 그릴지는 --one 하나가 정하니, 막대와 글자가 함께 움직여요. 색도 값에서 나와요. clamp(0, var(--t), 1) 이 1도 위면 1, 0도 아래면 0 이 되어 빨강이나 파랑 한쪽만 남겨요.',
    tips: ['막대는 꼭 0 에서 시작해요. 눈금을 5도부터 그리면 9도가 6도의 네 배로 보여요.', '값이 서버에서 오면 HTML 에 style="--t: 9" 처럼 수만 적어요. 셈은 모두 CSS 파일에 남아요.', '크롬 138(2025년)부터는 abs(var(--t)) 로 짧게 쓸 수 있어요.'],
    html: `<figure>
  <figcaption>오늘 아침 기온</figcaption>
  <ul class="chart" role="list">
    <li class="seoul">서울 <b>-3도</b></li>
    <li class="busan">부산 <b>6도</b></li>
    <li class="jeju">제주 <b>9도</b></li>
    <li class="gangneung">강릉 <b>1도</b></li>
    <li class="jeonju">전주 <b>-1도</b></li>
  </ul>
</figure>`,
    code: `figure { margin: 0; }
figcaption {
  margin-bottom: 4px;
  font-weight: 700;
}
.chart {
  --one: 11px;
  --zero: 62px;
  position: relative;
  display: flex;
  width: 270px;
  margin: 0;
  padding: 0 0 0 36px;
  background: linear-gradient(#555b66 0 0)
    0 calc(100% - var(--zero)) / 100% 2px no-repeat;
  list-style: none;
}
.chart::before {
  position: absolute;
  bottom: calc(var(--zero) + 2px);
  left: 0;
  font-size: 13px;
  content: '0도';
}
.chart li {
  position: relative;
  display: grid;
  flex: 1;
  place-content: end center;
  height: 190px;
}
.chart li::before, .chart b {
  position: absolute;
  right: 18%;
  left: 18%;
}
.chart li::before {
  bottom: calc(var(--zero) + min(var(--t), 0) * var(--one));
  height: calc(max(var(--t), -1 * var(--t)) * var(--one));
  border-radius: 4px;
  background: color-mix(in srgb,
    #d9304f calc(clamp(0, var(--t), 1) * 100%), #3451c6);
  content: '';
}
.chart b {
  bottom: calc(var(--zero) + max(var(--t), 0) * var(--one) + 2px);
  text-align: center;
  white-space: nowrap;
}
.seoul { --t: -3; }
.busan { --t: 6; }
.jeju { --t: 9; }
.gangneung { --t: 1; }
.jeonju { --t: -1; }`,
    see: ['fn-calc', 'fn-min', 'fn-abs-sign', 'fn-color-mix', 'fn-attr-type', 'js:make-bar-chart'],
    kw: '바 차트 음수 막대 마이너스 그래프 기온 그래프 CSS 만으로 그래프 세로 막대 bar chart negative values',
  },
  {
    id: 'make-heatmap', name: '날마다 칠하는 기록 칸', ko: '많이 걸은 날은 진하게', cat: 'part', lv: 3, kind: 'make', since: 2023,
    easy: '하루를 네모 하나로 그리고, 많이 한 날일수록 진하게 칠해요. 걷기나 공부처럼 날마다 쌓는 일을 돌아볼 때 써요.',
    pro: 'grid-auto-flow: column 이 칸을 위에서 아래로 채우고, 일곱 칸이 차면 오른쪽에 새 줄을 만들어요. HTML 에는 날짜 차례대로만 적으면 돼요. 9월 1일은 화요일이라 첫 칸에만 grid-row: 3 을 줬고, 나머지는 그 뒤를 따라가요. 진하기는 0 에서 4 까지의 --n 하나예요. color-mix() 가 한 단계에 25% 씩 초록을 섞어요.',
    tips: ['칸 백 개를 하나씩 읽어 주면 듣기 힘들어요. 통째로 role="img" 로 묶고 aria-label 에 며칠인지 간추려 적어요.', '진하기를 값에 곧바로 맞추면 유난히 많이 한 하루 때문에 나머지가 다 옅어져요. 값을 네 구간으로 나눠요.', '고대비 테마는 배경색을 지워요. forced-color-adjust: none 이 없으면 칸이 모두 같은 색이 돼요.'],
    html: `<h3>올가을 걸은 날</h3>
<div class="months" aria-hidden="true">
  <b>9월</b><b>10월</b><b>11월</b><b>12월</b>
</div>
<div class="days" role="img" aria-label="9월 1일부터 12월 24일까지 67일을 걸었어요">
  <i></i><i></i><i></i><i></i><i></i>
  <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  <i></i><i></i><i></i><i></i><i></i>
</div>
<p>
  적게 <i></i> <i class="n1"></i> <i class="n2"></i>
  <i class="n3"></i> <i class="n4"></i> 많이
</p>`,
    code: `h3 { margin: 0 0 6px; }
.months, .days {
  display: grid;
  gap: 3px;
}
.months {
  grid-template-columns: repeat(17, 14px);
  margin-bottom: 3px;
  font-size: 12px;
  white-space: nowrap;
}
.months b:nth-child(2) { grid-column: 5; }
.months b:nth-child(3) { grid-column: 10; }
.months b:nth-child(4) { grid-column: 14; }
.days {
  grid-template-rows: repeat(7, 14px);
  grid-auto-columns: 14px;
  grid-auto-flow: column;
}
/* 1일이 화요일이라 셋째 줄부터 */
.days i:first-child { grid-row: 3; }
i {
  display: inline-block;
  width: 14px;
  height: 14px;
  border-radius: 3px;
  background: color-mix(in srgb,
    #14663c calc(var(--n, 0) * 25%), #e1e6ee);
  forced-color-adjust: none;
}
/* nth-child 는 보기로 칠한 것이에요. 쓸 때는 칸마다 class 를 적어요 */
.n1, .days i:nth-child(3n + 1) { --n: 1; }
.n2, .days i:nth-child(5n + 2) { --n: 2; }
.n3, .days i:nth-child(7n + 4) { --n: 3; }
.n4, .days i:nth-child(11n + 5) { --n: 4; }
p {
  margin: 10px 0 0;
  font-size: 13px;
}
p i { vertical-align: -2px; }`,
    see: ['grid-auto-flow', 'grid-auto-columns', 'fn-color-mix', 'html:role-img', 'make-month-grid'],
    kw: '잔디 심기 기여도 그래프 활동 기록 습관 기록 히트맵 한 해 달력 출석 heatmap contribution graph',
  },
  {
    id: 'make-rank-list', name: '순위 목록', ko: '셋째까지 메달', cat: 'part', lv: 2, kind: 'make',
    easy: '순위마다 배경을 표 수만큼 채운 목록이에요. 일등부터 삼등까지는 금, 은, 동 메달로 눈에 띄게 해요.',
    pro: '막대를 따로 그리지 않고, 줄의 배경 그림 너비를 표 수에 맞췄어요. 줄마다 --n 에 표 수만 적으면 calc(var(--n) / var(--max) * 100%) 가 길이를 셈해요. 등수는 카운터가 매겨요. HTML 에서 줄을 옮기면 번호와 메달이 저절로 따라가요. li 를 display: flex 로 바꾸면 원래의 목록 번호가 사라져서 카운터를 따로 뒀어요.',
    tips: ['이 카운터는 줄마다 하나씩만 늘어요. 표가 같아서 공동 2등이 나올 수 있으면 등수를 HTML 에 글로 적어요.', '가장 긴 막대는 일등일 뿐 모두의 표가 아니에요. 막대만 두면 100% 로 잘못 읽으니 표 수를 꼭 함께 적어요.'],
    html: `<h3>다시 가고 싶은 곳</h3>
<ol class="rank" role="list">
  <li class="jeju"><b>제주</b> 120표</li>
  <li class="gangneung"><b>강릉</b> 90표</li>
  <li class="busan"><b>부산</b> 60표</li>
  <li class="jeonju"><b>전주</b> 30표</li>
</ol>`,
    code: `h3 { margin: 0 0 8px; }
.rank {
  --max: 120;
  display: grid;
  gap: 6px;
  width: 300px;
  margin: 0;
  padding: 0;
  counter-reset: rank;
  list-style: none;
}
.rank li {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 46px;
  padding: 0 14px 0 8px;
  border-radius: 12px;
  background:
    linear-gradient(#c9e4d2 0 0) 0 /
    calc(var(--n) / var(--max) * 100%) 100% no-repeat #eef1f6;
  counter-increment: rank;
}
.rank b {
  flex: 1;
  font-size: 17px;
}
.rank li::before {
  --medal: #0000;
  display: grid;
  flex: none;
  place-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--medal);
  font-weight: 800;
  content: counter(rank);
}
.rank li:nth-child(-n + 3)::before { box-shadow: inset 0 0 0 3px #0003; }
.rank li:nth-child(1)::before { --medal: #ffcf3f; }
.rank li:nth-child(2)::before { --medal: #d5dae3; }
.rank li:nth-child(3)::before { --medal: #e8a676; }
.jeju { --n: 120; }
.gangneung { --n: 90; }
.busan { --n: 60; }
.jeonju { --n: 30; }`,
    see: ['counter-increment', 'fn-counter', 'nth-child', 'background-size', 'make-number-list', 'js:make-ranking'],
    kw: '랭킹 등수 리더보드 금은동 메달 인기 순위 투표 결과 막대 목록 ranking leaderboard top list',
  },
  {
    id: 'make-empty-state', name: '아무것도 없을 때', ko: '비면 저절로 나오는 안내', cat: 'part', lv: 2, kind: 'make', since: 2023,
    easy: '목록이 비었을 때 빈 화면 대신 까닭과 다음에 할 일을 알려 줘요. 한 줄이라도 생기면 안내는 저절로 사라져요.',
    pro: '목록 바로 뒤에 안내를 두고 .trips:has(li) + .empty 로 골라요. li 가 하나라도 있으면 display: none 이 걸리니 JS 로 켜고 끌 일이 없어요. :empty 는 여기에 안 맞아요. 태그 사이에 줄바꿈만 있어도 비지 않았다고 봐요. 그림은 뜻 없는 꾸밈이라 aria-hidden 으로 숨기고, 까닭은 제목과 글로 적어요.',
    tips: ['단추는 하나만 둬요. 처음 온 사람에게는 갈 길 여럿보다 지금 할 일 하나가 나아요.', '아직 안 넣은 것과 찾아도 없는 것은 달라요. 찾은 결과가 없을 때는 다른 낱말로 찾아보라고 적어요.', '불러오는 동안에도 목록은 비어 있어요. 이 안내가 잠깐 번쩍이지 않게, 다 받아 온 뒤에 넣어요.'],
    html: `<ul class="trips"></ul>
<section class="empty">
  <svg viewBox="0 0 150 74" aria-hidden="true">
    <path class="way" d="M42 46C58 4 96 4 118 50"/>
    <path class="bag" d="M6 34h40v34H6zM18 34v-8h16v8M16 34v34M36 34v34"/>
    <path class="pin" d="M118 70c-9-11-13-17-13-23
      a13 13 0 0 1 26 0c0 6-4 12-13 23z"/>
  </svg>
  <h3>아직 담은 여행이 없어요</h3>
  <p>마음에 드는 곳을 담으면 여기에 모여요.</p>
  <a href="#">갈 곳 둘러보기</a>
</section>`,
    code: `.trips { margin: 0; }
.trips:has(li) + .empty { display: none; }
.empty {
  display: grid;
  justify-items: center;
  max-width: 320px;
  padding: 18px 16px 22px;
  border-radius: 18px;
  background: #fff1c2;
  text-align: center;
}
.empty svg {
  width: 170px;
  fill: none;
  stroke: #1b1d22;
  stroke-width: 3;
  stroke-linejoin: round;
}
.empty .way {
  stroke-dasharray: 5 6;
  stroke-linecap: round;
}
.empty .bag { fill: #ffc93c; }
.empty .pin { fill: #d9304f; }
.empty h3 {
  margin: 10px 0 2px;
  font-size: 19px;
}
.empty p { margin: 0 0 14px; }
.empty a {
  padding: 10px 22px;
  border-radius: 12px;
  background: #1b1d22;
  color: #fff;
  font-weight: 700;
  text-decoration: none;
}
.empty a:hover { background: #3451c6; }
.empty a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}`,
    see: ['has', 'empty', 'pick-empty-list', 'display-none', 'make-skeleton-card', 'html:make-empty-state'],
    kw: '빈 화면 빈 목록 데이터 없음 결과 없음 안내 문구 빈 상태 표시 empty state placeholder no data',
  },
  {
    id: 'make-skeleton-card', name: '불러오는 카드', ko: '다 온 카드와 같은 크기', cat: 'part', lv: 3, kind: 'make', since: 2023,
    easy: '내용이 오기 전에 카드의 뼈대부터 보여 줘요. 다 온 카드와 크기가 꼭 같아서, 내용이 들어와도 화면이 밀리지 않아요.',
    pro: '뼈대에도 진짜와 같은 card class 를 붙여서 여백, 사진 비율, 글자 크기를 그대로 물려받아요. 글 자리는 비워 두고 height: 2lh 로 두 줄 높이를 잡아요. lh 는 그 요소의 줄 높이예요. 배경 그림도 1lh 마다 되풀이해서, 글줄이 올 자리마다 회색 막대가 하나씩 놓여요. 글자 크기나 줄 간격을 바꿔도 막대가 따라가요.',
    tips: ['뼈대마다 “불러오는 중” 을 넣으면 낭독기가 그 말을 여러 번 해요. 뼈대는 모두 숨기고 role="status" 한 곳에서만 알려요.', '제목이 한 줄일지 두 줄일지 모르면 진짜 카드의 제목도 한 줄로 잘라요. 그래야 높이가 어긋나지 않아요.'],
    html: `<p role="status">여행지를 불러오고 있어요…</p>
<div class="cards">
  <article class="card">
    <img src="mountain.svg" alt="">
    <h3>강릉</h3>
    <p>산과 바다를 하루에 다 보고 와요.</p>
  </article>
  <article class="card wait" aria-hidden="true">
    <div class="photo"></div>
    <h3></h3>
    <p></p>
  </article>
</div>`,
    code: `.cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  max-width: 330px;
  margin-top: 10px;
}
.card {
  overflow: hidden;
  padding-bottom: 14px;
  border: 1px solid #c3c9d4;
  border-radius: 14px;
  background: #fff;
}
.card :is(img, .photo) {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
}
.card h3, .card p {
  margin: 8px 12px 0;
  line-height: 1.5;
}
.card h3 { font-size: 18px; }
.card p { font-size: 14px; }
p { margin: 0; }
.wait .photo { background: #d5dbe6; }
.wait h3, .wait p {
  /* 한 줄 높이마다 막대 하나 */
  background: linear-gradient(#0000 20%, #d5dbe6 0 80%, #0000 0)
    0 0 / 100% 1lh;
}
.wait h3 {
  width: 45%;
  height: 1lh;
}
.wait p { height: 2lh; }
.wait > * { animation: wait 0.9s ease-in-out infinite alternate; }
@keyframes wait {
  to { opacity: 0.45; }
}
@media (prefers-reduced-motion: reduce) {
  .wait > * { animation: none; }
}`,
    see: ['idea-skeleton', 'unit-lh', 'aspect-ratio', 'html:role-status', 'make-empty-state', 'make-bar-loading'],
    kw: '스켈레톤 로딩 카드 뼈대 화면 회색 상자 불러오는 중 자리 표시 화면 밀림 덜컹 skeleton loading placeholder',
  },
  {
    id: 'make-banner', name: '위쪽 알림 띠', ko: '화면 맨 위 한 줄 소식', cat: 'part', lv: 2, kind: 'make', w: 360,
    easy: '페이지 맨 위에 가로로 꽉 차는 띠를 두고 급한 소식 한 줄을 적어요. 다 읽은 사람은 닫을 수 있어요.',
    pro: '띠를 44px 1fr 44px 세 칸으로 나눠요. 왼쪽 빈칸은 닫기 단추와 너비가 같아요. 그래야 글이 화면의 한가운데에 와요. 글과 단추만 나란히 두면 단추 너비의 절반인 22px 만큼 왼쪽으로 밀려 보여요. 띠는 화면에 띄우지 않고 제자리를 차지하게 했어요. 그래서 머리말을 가리지 않고, 닫으면 아래 내용이 그 자리로 올라와요. 화면이 좁으면 왼쪽 빈칸을 글에 내줘요.',
    tips: ['닫는 일은 JS 가 해요. 닫은 것을 localStorage 에 적어 두지 않으면 페이지를 옮길 때마다 또 나와요.', '늦게 끼어드는 띠는 읽던 글을 아래로 밀어내요. 처음부터 HTML 에 넣어 두고, 닫은 사람에게만 숨겨요.'],
    html: `<aside class="banner" aria-label="새 소식">
  <p>내일 제주에 비가 와요. <a href="#">챙길 것 보기</a></p>
  <button type="button" aria-label="소식 닫기">×</button>
</aside>
<header>나의 여행 기록</header>
<main>
  <h2>이번 주말에는 어디로 갈까요?</h2>
  <p>서울, 부산, 제주, 강릉, 전주의 날씨를 모았어요.</p>
</main>`,
    code: `body { margin: 0; }
.banner {
  display: grid;
  grid-template-columns: 44px 1fr 44px;
  align-items: center;
  background: #ffd65a;
  color: #1b1d22;
  text-align: center;
  word-break: keep-all;
}
.banner p {
  grid-column: 2;
  margin: 0;
}
.banner a {
  display: inline-block;
  padding: 10px 4px;
  color: #16205e;
  font-weight: 700;
}
.banner button {
  height: 44px;
  border: 0;
  background: none;
  color: inherit;
  font-size: 24px;
  cursor: pointer;
}
.banner button:hover { background: #ffc21a; }
.banner :focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: -3px;
}
header {
  padding: 14px 20px;
  background: #16205e;
  color: #fff;
  font-weight: 700;
}
main { padding: 4px 20px 20px; }
/* 좁으면 왼쪽 빈칸을 글에 내줘요 */
@media (max-width: 480px) {
  .banner {
    grid-template-columns: 1fr 44px;
    text-align: left;
  }
  .banner p {
    grid-column: 1;
    padding-left: 20px;
  }
}`,
    see: ['make-header', 'make-alert-box', 'grid-template-columns', 'idea-sticky-header', 'js:local-storage', 'html:make-notice-bar'],
    kw: '배너 상단 공지 띠 알림 바 이벤트 띠 닫기 버튼 맨 위 고정 announcement bar top banner',
  },
  {
    id: 'make-phone-frame', name: '휴대폰 틀', ko: '앱 화면을 담는 액자', cat: 'part', lv: 2, kind: 'make',
    easy: '검은 테를 두른 휴대폰 모양 안에 앱 화면을 넣어 보여 줘요. 앱을 소개하는 첫 화면이나 도움말에 써요.',
    pro: '상자 둘을 겹쳤어요. 바깥 상자의 padding 이 검은 테가 되고, 안쪽 상자가 화면이에요. 안쪽의 둥글기는 바깥 1.7em 에서 테 0.4em 을 뺀 1.3em 이에요. 둘을 똑같이 주면 모서리에서만 테가 두꺼워 보여요. 길이를 모두 em 으로 적어서 .phone 의 font-size 하나만 바꾸면 테도 글자도 같은 비율로 커져요. 화면의 세로 길이는 aspect-ratio 가 정하고, 넘친 것은 overflow: hidden 이 잘라요. 그래서 내용이 길어도 틀은 그대로예요.',
    tips: ['화면을 사진으로 채울 때는 object-fit: cover 와 object-position: top 을 함께 줘요. 비율이 조금 달라도 위쪽이 안 잘려요.', '틀은 눈으로만 보이는 꾸밈이에요. 안에 사진 한 장만 넣었다면 alt 에 어떤 화면인지 적어요.'],
    html: `<div class="phone">
  <div class="display">
    <p>제주</p>
    <img src="weather.svg" alt="해와 구름">
    <strong>18도</strong>
    <ul role="list">
      <li>12시 <b>19도</b></li>
      <li>15시 <b>18도</b></li>
      <li>18시 <b>15도</b></li>
    </ul>
  </div>
</div>`,
    code: `* { box-sizing: border-box; }
body { background: #dbe1ff; }
.phone {
  position: relative;
  width: 8.6em;
  margin: 0 auto;
  padding: 0.4em;
  border-radius: 1.7em;
  background: #1b1d22;
  box-shadow: 0 0.6em 1.2em rgb(22 32 94 / 0.4);
  /* 이 한 줄로 틀 전체가 커지고 작아져요 */
  font-size: 14px;
}
/* 옆에 달린 단추 */
.phone::after {
  position: absolute;
  top: 4.5em;
  right: -0.2em;
  width: 0.2em;
  height: 2.4em;
  background: #1b1d22;
  content: '';
}
.display {
  overflow: hidden;
  aspect-ratio: 9 / 19;
  padding: 0.5em 0.8em;
  border-radius: 1.3em;
  background: linear-gradient(#3451c6, #16205e);
  color: #fff;
  text-align: center;
}
/* 앞 카메라 */
.display::before {
  display: block;
  width: 2.6em;
  height: 0.7em;
  margin: 0 auto 0.4em;
  border-radius: 1em;
  background: #1b1d22;
  content: '';
}
.display img { width: 4.6em; }
.display strong {
  display: block;
  font-size: 1.9em;
}
.display :is(p, ul) {
  margin: 0;
  padding: 0;
  list-style: none;
}
.display li {
  display: flex;
  justify-content: space-between;
  padding: 0.25em 0;
  border-top: 1px solid #fff6;
  font-size: 0.86em;
}`,
    see: ['border-radius', 'unit-em', 'aspect-ratio', 'object-position', 'make-browser-frame', 'html:make-landing'],
    kw: '핸드폰 목업 스마트폰 틀 앱 소개 화면 폰 프레임 기기 모양 노치 phone mockup device frame',
  },
  {
    id: 'make-browser-frame', name: '브라우저 창 틀', ko: '점 셋과 주소 칸', cat: 'part', lv: 2, kind: 'make',
    easy: '화면 사진 위에 점 셋과 주소 칸이 있는 띠를 얹어요. 웹사이트를 찍은 사진이라는 것이 한눈에 보여요.',
    pro: '점 셋은 가상 요소 하나예요. 동그라미 하나를 그리고 box-shadow 로 오른쪽에 둘을 더 찍었어요. 흐림도 퍼짐도 적지 않은 그림자는 제 모양 그대로 나와요. 그림자는 자리를 차지하지 않아서, 주소 칸과의 사이는 margin-right 로 따로 비워요. overflow: hidden 은 띠와 사진을 창 모서리에 맞춰 자르지만, 창이 드리운 그림자는 바깥이라 안 잘려요.',
    tips: ['진짜 창처럼 보여서 눌러 보는 사람이 있어요. figcaption 에 화면을 찍은 사진이라고 적어 줘요.', '주소 칸을 진짜 input 으로 만들지 않아요. 적을 수 있는 칸처럼 초점이 가서 헷갈려요.', '화면 사진은 보일 크기의 두 배로 찍어 둬요. 딱 맞는 크기로 찍으면 요즘 화면에서 글자가 흐려요.'],
    html: `<figure>
  <div class="window">
    <div class="bar" aria-hidden="true"><span>trip.example</span></div>
    <img src="mountain.svg" alt="산 위로 해가 뜬 여행 사이트의 첫 화면">
  </div>
  <figcaption>나의 여행 기록, 컴퓨터로 본 모습</figcaption>
</figure>`,
    code: `body { background: #cfe3d6; }
figure {
  max-width: 320px;
  margin: 0;
}
.window {
  overflow: hidden;
  border: 1px solid #555b66;
  border-radius: 12px;
  box-shadow: 0 10px 22px rgb(27 29 34 / 0.3);
}
.bar {
  display: flex;
  align-items: center;
  height: 38px;
  padding: 0 14px;
  background: #e6e9f0;
}
.bar::before {
  flex: none;
  width: 12px;
  height: 12px;
  /* 그림자로 찍은 점 둘의 자리 */
  margin-right: 56px;
  border-radius: 50%;
  background: #d9304f;
  box-shadow: 20px 0 #ffc21a, 40px 0 #4f9a6a;
  content: '';
}
.bar span {
  flex: 1;
  padding: 2px 12px;
  border-radius: 8px;
  background: #fff;
  color: #555b66;
  font-size: 13px;
}
.window img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}
figcaption {
  margin-top: 12px;
  font-size: 14px;
  text-align: center;
}`,
    see: ['box-shadow', 'overflow-hidden', 'object-fit', 'make-phone-frame', 'html:figcaption', 'html:vs-alt-figcaption'],
    kw: '웹 화면 목업 창 모양 점 세 개 주소창 스크린샷 꾸미기 사이트 소개 이미지 browser mockup window frame',
  },
  {
    id: 'make-audio-player', name: '음악 재생 줄', ko: '표지와 단추와 막대', cat: 'part', lv: 3, kind: 'make',
    easy: '표지 그림, 제목, 듣는 자리를 옮기는 막대, 재생 단추를 한데 모은 어두운 카드예요. 음악이나 녹음을 들려줄 때 써요.',
    pro: '막대의 max 에 곡의 길이인 210초를 적었어요. 그러면 value 가 곧 듣고 있는 초예요. 84초는 전체의 40% 라서 손잡이도 그 자리에 와요. 막대의 색은 accent-color 하나로 바꾸고, color-scheme: dark 로 남은 쪽을 어두운 화면에 맞춰요. 막대의 높이를 40px 로 잡으면 보이는 줄은 얇아도 누르는 자리가 넓어요. 시간에는 tabular-nums 를 줘서 숫자가 바뀔 때 막대가 흔들리지 않아요.',
    tips: ['재생과 멈춤은 한 단추예요. 그림을 바꿀 때 aria-label 도 함께 바꿔요. 안 그러면 낭독기는 늘 “멈추기” 로 읽어요.', 'aria-valuetext 가 없으면 낭독기가 자리를 84 라고만 읽어요. JS 로 자리를 옮길 때마다 “1분 24초” 로 고쳐 적어요.'],
    html: `<section class="player" aria-label="음악 재생">
  <img src="night.svg" alt="">
  <div><b>밤바다 산책</b> 여행 가는 길</div>
  <div class="seek">
    <span>1:24</span>
    <input type="range" max="210" value="84"
      aria-label="듣는 자리" aria-valuetext="1분 24초">
    <span>3:30</span>
  </div>
  <div class="keys">
    <button type="button" aria-label="앞 곡">
      <svg viewBox="0 0 24 24"><path d="M5 5h3v14H5zM20 5v14L9 12z"/></svg>
    </button>
    <button type="button" class="play" aria-label="멈추기">
      <svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>
    </button>
    <button type="button" aria-label="다음 곡">
      <svg viewBox="0 0 24 24"><path d="M16 5h3v14h-3zM4 5l11 7L4 19z"/></svg>
    </button>
  </div>
</section>`,
    code: `.player {
  display: grid;
  grid-template-columns: 72px 1fr;
  align-items: center;
  gap: 4px 16px;
  width: 280px;
  padding: 16px;
  border-radius: 20px;
  background: #1d1f33;
  color: #fff;
  color-scheme: dark;
}
.player img {
  width: 72px;
  height: 72px;
  border-radius: 12px;
  object-fit: cover;
}
.player b {
  display: block;
  font-size: 19px;
}
.seek, .keys {
  display: flex;
  grid-column: 1 / -1;
  align-items: center;
  justify-content: center;
  gap: 12px;
}
.seek {
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}
.seek input {
  flex: 1;
  height: 40px;
  accent-color: #ffd65a;
}
.keys button {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 0;
  border-radius: 50%;
  background: #34375a;
  color: #fff;
}
.keys .play {
  background: #ffd65a;
  color: #1d1f33;
}
.keys svg {
  width: 24px;
  fill: currentColor;
}
.player :focus-visible {
  outline: 3px solid #fff;
  outline-offset: 3px;
}`,
    see: ['accent-color', 'nums-tabular', 'color-scheme', 'html:audio', 'html:aria-valuetext', 'js:audio-play'],
    kw: '뮤직 플레이어 음악 재생기 플레이바 재생 버튼 오디오 꾸미기 노래 재생 바 audio player music ui',
  },
  {
    id: 'make-coupon', name: '쿠폰', ko: '톱니 끝과 뜯는 선', cat: 'part', lv: 3, kind: 'make', since: 2023,
    easy: '양 끝이 올록볼록하고 가운데에 뜯는 점선이 있는 할인 쿠폰이에요. 번호는 한 번만 눌러도 통째로 골라져요.',
    pro: '올록볼록한 끝은 mask 로 오려 낸 자리예요. 반지름 7px 의 투명한 동그라미를 왼쪽 끝과 오른쪽 끝에 세로로 되풀이해요. 되풀이는 no-repeat round 예요. 세로로는 딱 떨어지게 간격을 맞춰 주니, 글이 길어져 쿠폰이 커져도 끝의 동그라미가 반만 남지 않아요. 번호는 user-select: all 이라 눌러 고른 뒤 바로 복사할 수 있어요.',
    tips: ['mask 는 그림자와 바깥 테두리까지 오려 내요. 그림자를 주고 싶으면 감싼 요소에 filter: drop-shadow() 를 적어요.', '-webkit-user-select 도 함께 적어요. 사파리는 27.3(2026년 12월)부터 앞에 붙는 말 없이 알아들어요.'],
    html: `<section class="coupon" aria-label="숙소 할인 쿠폰">
  <p class="off"><b>20%</b> 할인</p>
  <div class="how">
    <h3>제주 숙소 이틀부터</h3>
    <p>12월 31일까지 써요.</p>
    <code>JEJU20</code>
  </div>
</section>`,
    code: `.coupon {
  display: grid;
  grid-template-columns: auto 1fr;
  max-width: 320px;
  background: #ffe3dc;
  color: #1b1d22;
  mask:
    radial-gradient(circle at 0, #0000 7px, #000 7.5px)
      0 0 / 51% 20px no-repeat round,
    radial-gradient(circle at 100%, #0000 7px, #000 7.5px)
      100% 0 / 51% 20px no-repeat round;
}
.coupon :is(h3, p) { margin: 0; }
.off {
  display: grid;
  place-content: center;
  padding: 0 18px 0 24px;
  border-right: 3px dashed #ffe3dc;
  background: #c0213f;
  color: #fff;
  font-weight: 700;
  text-align: center;
}
.off b {
  font-size: 38px;
  line-height: 1.1;
}
.how { padding: 18px 22px 20px 18px; }
.how p {
  margin: 2px 0 12px;
  font-size: 14px;
}
.how code {
  padding: 7px 14px;
  border: 2px dashed #c0213f;
  border-radius: 8px;
  background: #fff;
  font: 700 18px monospace;
  letter-spacing: 2px;
  cursor: copy;
  -webkit-user-select: all;
  user-select: all;
}`,
    see: ['mask', 'fn-radial-gradient', 'bg-space-round', 'user-select', 'make-ticket', 'js:make-copy-button'],
    kw: '할인권 쿠폰 디자인 톱니 모양 테두리 물결 끝 쿠폰 번호 복사 절취선 coupon voucher scalloped edge',
  },
] satisfies CssEntry[]

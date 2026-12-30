// 가상 요소와 상태 셋째 묶음: 스크롤 막대와 폼 요소의 안쪽 조각, 고르는 칸의 목록 상자, 넘기는 점과 단추, 다단의 단, 찾은 글, 쓸 수 있는 폼 요소, 제목
import type { CssEntry } from '../../types'

export default [
  // ─── 스크롤 막대와 폼 요소의 안쪽 ───
  {
    id: 'webkit-scrollbar', name: '::-webkit-scrollbar', ko: '스크롤 막대 꾸미기', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '크롬과 사파리에서 스크롤 막대의 너비와 색, 둥근 정도를 정해요. 색만 바꾸는 scrollbar-color 로는 모자랄 때 써요.',
    pro: '표준이 아니어서 파이어폭스는 몰라요. 표준은 scrollbar-color 와 scrollbar-width 예요. 조각마다 이름이 달라요. ::-webkit-scrollbar 는 막대 전체, -track 은 손잡이가 지나는 길, -thumb 은 손으로 잡는 손잡이예요. 막대 전체의 규칙이 있어야 나머지 조각도 보여요. 세로 막대는 width, 가로 막대는 height 로 굵기를 정해요. 아이폰 사파리에서는 display: none 으로 숨기는 것만 돼요. 파이어폭스 153 과 154 는 막대 전체의 이름만은 안다고 답해서, 예시는 손잡이 이름으로 물어봐요.',
    tips: ['scrollbar-color 를 함께 적은 상자에서는 크롬과 사파리도 이 규칙을 무시해요. 그래서 예시는 @supports not 안에 따로 적었어요.', '트랙패드를 쓰는 맥은 평소에 막대를 숨기는데, 이 규칙을 적은 상자에서는 늘 보이고 자리도 차지해요.', '손잡이에 길과 같은 색의 테두리를 두르면 가장자리에서 띄운 것처럼 보여요.'],
    code: `.list {
  width: 220px;
  height: 120px;
  overflow-y: scroll;
  background: #eef0ff;
}

/* 크롬 · 사파리 */
.list::-webkit-scrollbar {
  width: 18px;
}
.list::-webkit-scrollbar-track {
  background: #dbe1ff;
}
.list::-webkit-scrollbar-thumb {
  border: 4px solid #dbe1ff;
  border-radius: 9px;
  background: #b3400a;
}

/* 파이어폭스 */
@supports not selector(::-webkit-scrollbar-thumb) {
  .list {
    scrollbar-color: #b3400a #dbe1ff;
  }
}`,
    html: `<div class="list">
  <p>첫째 날은 서울</p>
  <p>둘째 날은 전주</p>
  <p>셋째 날은 부산</p>
  <p>넷째 날은 제주</p>
  <p>다섯째 날은 강릉</p>
</div>`,
    mdn: 'Web/CSS/::-webkit-scrollbar',
    see: ['scrollbar-color', 'scrollbar-width', 'scrollbar-gutter', 'overflow-auto', 'at-supports-selector', 'idea-vendor-prefix', 'calendar-picker-indicator'],
    kw: '스크롤바 디자인 스크롤바 색 얇은 스크롤바 커스텀 scrollbar thumb track 파이어폭스 안 됨',
  },
  {
    id: 'slider-thumb', name: '::-webkit-slider-thumb', ko: '밀기 막대의 손잡이', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: 'type="range" 입력 칸에서 손으로 미는 손잡이를 꾸며요. 손가락으로 잡기 좋게 키우거나 사이트 색에 맞출 때 써요.',
    pro: '손잡이의 이름이 브라우저마다 달라요. 크롬과 사파리는 ::-webkit-slider-thumb, 파이어폭스는 ::-moz-range-thumb 이에요. 선언이 똑같아도 규칙을 따로 적어요. 쉼표로 묶으면 크롬과 사파리가 -moz- 이름을 몰라서 규칙을 통째로 버려요. 크롬과 사파리에서는 input 과 손잡이에 모두 appearance: none 을 적어야 꾸밈이 보여요.',
    tips: ['색만 바꾸고 싶으면 accent-color 한 줄이 세 브라우저에 모두 통해요.', '키보드로 쓰는 사람을 위해 input:focus-visible::-webkit-slider-thumb 에 outline 을 남겨요.', '파이어폭스의 손잡이는 테두리가 너비 바깥에 붙어요. 그래서 예시의 width 가 32px 과 20px 로 달라도 보이는 크기는 같아요.'],
    code: `input {
  width: 220px;
  height: 10px;
  border-radius: 5px;
  background: #dbe1ff;
  appearance: none;
}

/* 크롬 · 사파리 */
input::-webkit-slider-thumb {
  width: 32px;
  height: 32px;
  border: 6px solid #3451c6;
  border-radius: 50%;
  background: #ffd65a;
  appearance: none;
}

/* 파이어폭스 */
input::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border: 6px solid #3451c6;
  border-radius: 50%;
  background: #ffd65a;
}`,
    html: `<label>
  바라는 기온<br>
  <input type="range" min="-10" max="40" value="22">
</label>`,
    mdn: 'Web/CSS/::-webkit-slider-thumb',
    see: ['html:input-range', 'html:make-range-form', 'accent-color', 'appearance', 'progress-value', 'idea-vendor-prefix'],
    kw: '슬라이더 핸들 볼륨 조절 레인지 바 커스텀 range thumb 동그라미 크기 moz-range-thumb',
  },
  {
    id: 'progress-value', name: '::-webkit-progress-value', ko: '진행 막대의 찬 부분', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: 'progress 의 찬 부분과 빈 부분에 저마다 색을 칠해요. 내려받는 중을 알리는 막대를 사이트 색으로 바꿀 때 써요.',
    pro: '크롬과 사파리에서는 ::-webkit-progress-bar 가 막대 전체, 그 안의 ::-webkit-progress-value 가 찬 부분이에요. 파이어폭스는 progress 자체가 막대 전체이고 ::-moz-progress-bar 가 찬 부분이에요. progress-bar 라는 말이 서로 다른 곳을 가리켜서 헷갈리기 쉬워요. progress 에 appearance: none 을 적어야 운영체제의 모양이 사라지고 꾸밈이 보여요.',
    tips: ['두 브라우저의 규칙을 쉼표로 묶지 않아요. 크롬과 사파리가 모르는 이름 때문에 규칙을 통째로 버려요.', 'value 를 적지 않은 progress 는 얼마나 걸릴지 모르는 상태예요. progress:indeterminate 로 따로 꾸며요.'],
    code: `progress {
  width: 220px;
  height: 22px;
  border: 0;
  border-radius: 11px;
  background: #dbe1ff;
  overflow: hidden;
  appearance: none;
}

/* 크롬 · 사파리: 막대 전체와 찬 부분 */
progress::-webkit-progress-bar {
  background: #dbe1ff;
}
progress::-webkit-progress-value {
  background: #4f7a5a;
}

/* 파이어폭스: 찬 부분 */
progress::-moz-progress-bar {
  background: #4f7a5a;
}`,
    html: `<label>
  제주 지도 내려받는 중<br>
  <progress max="100" value="65">65%</progress>
</label>`,
    mdn: 'Web/CSS/::-webkit-progress-value',
    see: ['html:progress', 'meter-value', 'accent-color', 'indeterminate', 'appearance', 'html:vs-progress-meter'],
    kw: '프로그레스 바 색 로딩 바 커스텀 진행률 색 바꾸기 progress-bar moz-progress-bar 게이지',
  },
  {
    id: 'meter-value', name: '::-webkit-meter-optimum-value', ko: '잰 값 막대의 찬 부분', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: 'meter 의 찬 부분을 꾸며요. 배터리처럼 값이 넉넉할 때, 모자랄 때, 거의 없을 때의 색을 저마다 정할 수 있어요.',
    pro: '크롬과 사파리에서는 상태마다 이름이 달라요. 알맞으면 -optimum-value, 조금 벗어나면 -suboptimum-value, 많이 벗어나면 -even-less-good-value 예요. 어느 상태인지는 HTML 의 low, high, optimum 이 정해요. 파이어폭스는 찬 부분의 이름이 ::-moz-meter-bar 하나뿐이고, 앞에 meter:-moz-meter-optimum 처럼 상태를 붙여 나눠요.',
    tips: ['빈 부분은 크롬과 사파리에서 ::-webkit-meter-bar, 파이어폭스에서 meter 자체예요.', '색만으로 상태를 알리지 않아요. 옆에 수나 낱말을 함께 적어요.'],
    code: `meter,
meter::-webkit-meter-bar {
  background: #dbe1ff;
  font-size: 24px;
  appearance: none;
}

/* 크롬 · 사파리 */
meter::-webkit-meter-optimum-value {
  background: #4f7a5a;
}
meter::-webkit-meter-suboptimum-value {
  background: #ffd65a;
}
meter::-webkit-meter-even-less-good-value {
  background: #b3400a;
}

/* 파이어폭스 */
meter:-moz-meter-optimum::-moz-meter-bar {
  background: #4f7a5a;
}
meter:-moz-meter-sub-optimum::-moz-meter-bar {
  background: #ffd65a;
}
meter:-moz-meter-sub-sub-optimum::-moz-meter-bar {
  background: #b3400a;
}`,
    html: `<p>
  <meter max="100" low="20" high="60" optimum="90" value="85"></meter>
  카메라 85%
</p>
<p>
  <meter max="100" low="20" high="60" optimum="90" value="45"></meter>
  휴대폰 45%
</p>
<p>
  <meter max="100" low="20" high="60" optimum="90" value="12"></meter>
  이어폰 12%
</p>`,
    mdn: 'Web/CSS/::-webkit-meter-optimum-value',
    see: ['html:meter', 'progress-value', 'html:vs-progress-meter', 'appearance', 'accent-color'],
    kw: '배터리 색 게이지 색 미터 커스텀 점수 막대 용량 표시 moz-meter-bar suboptimum',
  },
  {
    id: 'details-marker', name: '::-webkit-details-marker', ko: '옛 사파리의 세모', cat: 'pseudo', lv: 3, kind: 'sel', old: true,
    easy: 'details 의 제목(summary) 앞에 붙는 세모를 고르던 옛 이름이에요. 요즘은 summary 에 list-style: none 을 적어 세모를 없애요.',
    pro: '지금은 세모를 목록의 점처럼 다뤄요. 그래서 모양은 list-style 로, 색은 ::marker 로 바꿔요. 크롬은 89(2021년 3월)부터 이렇게 바뀌었고, 사파리 27 에서도 이 이름은 통하지 않아요. 옛 사파리까지 챙기는 사이트만 예시처럼 이 규칙을 남겨 둬요.',
    tips: ['summary 에 display: flex 나 block 을 주어도 세모가 사라져요. 목록 상자가 아니게 되어서예요.', '세모를 없앴으면 펼치는 표시를 직접 넣어요. 아무 표시가 없으면 누를 수 있는지 몰라요.'],
    code: `/* 요즘 브라우저: 세모 없애기 */
summary {
  list-style: none;
  padding: 8px 12px;
  background: #dbe1ff;
  cursor: pointer;
}

/* 옛 사파리 */
summary::-webkit-details-marker {
  display: none;
}

/* 내가 만든 표시 */
summary::after {
  float: right;
  content: '+';
  color: #b3400a;
  font-weight: 700;
}
details[open] summary::after {
  content: '−';
}`,
    html: `<details>
  <summary>서울 날씨</summary>
  <p>맑고 바람이 조금 불어요.</p>
</details>
<details open>
  <summary>제주 날씨</summary>
  <p>오후부터 비가 와요.</p>
</details>`,
    mdn: 'Web/HTML/Element/summary',
    see: ['marker', 'html:summary', 'html:details', 'list-style', 'details-content', 'open'],
    kw: '아코디언 화살표 없애기 세모 제거 summary 화살표 삼각형 지우기 사파리 details 아이콘',
  },
  {
    id: 'search-cancel-button', name: '::-webkit-search-cancel-button', ko: '검색어 지우기 단추', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: 'type="search" 입력 칸에 글을 적으면 오른쪽에 나오는 지우기 단추를 꾸며요. 사이트에 어울리는 모양으로 바꾸거나 없앨 때 써요.',
    pro: '크롬과 사파리에서만 통하는 이름이에요. 모양을 바꾸려면 appearance: none 을 적고 크기와 배경을 새로 정해요. 크롬은 칸에 초점이 있거나 마우스를 올렸을 때만 단추를 보여 주는데, opacity: 1 을 적으면 글이 있는 동안 늘 보여요. 단추로 지워도 input 이벤트가 일어나서, 글을 보고 움직이는 자바스크립트는 고치지 않아도 돼요.',
    tips: ['단추를 없애려면 이 규칙에 display: none 만 적어요.', '모든 브라우저에 같은 단추가 있어야 하면 이것을 없애고 button 을 직접 놓아요.'],
    code: `input {
  width: 200px;
  padding: 8px 12px;
  border: 2px solid #3451c6;
  border-radius: 999px;
  font: inherit;
  appearance: none;
}
input::-webkit-search-cancel-button {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background:
    linear-gradient(45deg, transparent 45%, #fff 45% 55%, transparent 55%),
    linear-gradient(-45deg, transparent 45%, #fff 45% 55%, transparent 55%),
    #b3400a;
  opacity: 1;
  appearance: none;
}`,
    html: `<input type="search" value="제주 날씨" aria-label="날씨 찾기">`,
    mdn: 'Web/CSS/::-webkit-search-cancel-button',
    see: ['html:input-search', 'appearance', 'placeholder', 'spin-button', 'html:make-search-form', 'make-search-box'],
    kw: '검색창 엑스 버튼 X 단추 없애기 지우기 버튼 clear button search input 초기화',
  },
  {
    id: 'spin-button', name: '::-webkit-inner-spin-button', ko: '숫자 칸의 화살표', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: 'type="number" 입력 칸의 오른쪽에 있는 위아래 화살표를 골라요. 화살표를 없애거나, 마우스를 올리지 않아도 늘 보이게 할 때 써요.',
    pro: '크롬과 사파리에서만 통하는 이름이에요. 크롬은 칸에 초점이 있거나 마우스를 올렸을 때만 화살표를 보여 주는데, opacity: 1 이면 늘 보여요. appearance: none 이면 사라져요. 파이어폭스에는 화살표를 고르는 이름이 없어서 input 자체에 appearance: textfield 를 적어 없애요. 화살표를 없애도 키보드의 위아래 키로 수를 올리고 내리는 것은 그대로예요.',
    tips: ['우편 번호나 전화번호는 세는 수가 아니에요. 화살표를 없애는 대신 type="text" 에 inputmode="numeric" 을 적어요.', '화살표는 손가락으로 누르기에 작아요. 휴대폰에서는 큰 빼기 · 더하기 단추를 따로 놓는 쪽이 나아요.'],
    code: `input {
  width: 80px;
  padding: 6px 10px;
  font: inherit;
}

/* 늘 보이기 */
.show::-webkit-inner-spin-button {
  opacity: 1;
}

/* 없애기: 크롬 · 사파리, 그리고 파이어폭스 */
.hide::-webkit-inner-spin-button {
  appearance: none;
}
.hide {
  appearance: textfield;
}`,
    html: `<p>
  <input class="show" type="number" value="3" aria-label="어른">
  늘 보여요
</p>
<p>
  <input class="hide" type="number" value="2" aria-label="아이">
  없앴어요
</p>`,
    mdn: 'Web/CSS/::-webkit-inner-spin-button',
    see: ['html:input-number', 'appearance', 'html:make-quantity', 'html:attr-inputmode', 'search-cancel-button', 'html:vs-number-tel'],
    kw: '숫자 입력 화살표 제거 스핀 버튼 없애기 number input 위아래 버튼 outer-spin-button 증가 감소',
  },
  {
    id: 'calendar-picker-indicator', name: '::-webkit-calendar-picker-indicator', ko: '날짜 칸의 달력 그림', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: 'type="date" 입력 칸 오른쪽의 작은 달력 그림을 골라요. 그림을 눈에 띄게 하거나, 칸 어디를 눌러도 달력이 열리게 할 때 써요.',
    pro: '크롬과 엣지에서만 통하는 이름이에요. 이 그림이 곧 달력을 여는 단추예요. 그래서 position: absolute 와 inset: 0 으로 칸 전체에 펼치고 opacity: 0 으로 숨기면 어디를 눌러도 달력이 열려요. 대신 연, 월, 일을 따로 눌러 고치지는 못해요. 그림은 배경 그림으로 그려져 있어서 color 로는 색이 안 바뀌어요. filter 를 쓰거나 background 를 새로 정해요.',
    tips: ['다른 브라우저까지 챙기려면 자바스크립트의 showPicker() 로 달력을 열어요.', '어두운 화면에서 그림이 안 보이면 color-scheme: dark 를 적어요. 브라우저가 그림까지 밝게 바꿔요.', 'time, month 입력 칸의 그림과 datalist 를 단 입력 칸의 화살표도 이 이름으로 골라요.'],
    code: `input {
  position: relative;
  width: 160px;
  padding: 8px 10px;
  border: 2px solid #3451c6;
  border-radius: 10px;
  font: inherit;
}

/* 그림을 눈에 띄게 */
.mark::-webkit-calendar-picker-indicator {
  padding: 5px;
  border-radius: 50%;
  background-color: #ffd65a;
}

/* 칸 전체를 여는 단추로 */
.wide::-webkit-calendar-picker-indicator {
  position: absolute;
  inset: 0;
  width: auto;
  height: auto;
  opacity: 0;
}`,
    html: `<p>
  <input class="mark" type="date" value="2026-10-12" aria-label="가는 날">
  그림 꾸미기
</p>
<p>
  <input class="wide" type="date" value="2026-10-14" aria-label="오는 날">
  어디든 눌러요
</p>
<p>크롬과 엣지에서만 달라져요.</p>`,
    mdn: 'Web/HTML/Element/input/date',
    see: ['html:input-date', 'html:input-datetime-local', 'html:datalist', 'color-scheme', 'fn-invert', 'spin-button'],
    kw: '달력 아이콘 바꾸기 date input 아이콘 색 전체 클릭 달력 열기 날짜 선택 아이콘 안 보임',
  },
  // ─── 고르는 칸 ───
  {
    id: 'picker-select', name: '::picker(select)', ko: '펼쳐지는 목록 상자', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '고르는 칸(select)을 눌렀을 때 펼쳐지는 목록 상자를 꾸며요. 둥근 모서리와 그림자, 줄 사이까지 사이트에 맞출 수 있어요.',
    pro: '크롬 135(2025년 4월)와 사파리 27(2026년 9월)부터 되고 파이어폭스는 아직 몰라요. 먼저 select 와 ::picker(select) 에 모두 appearance: base-select 를 적어요. 그래야 운영체제가 그리던 목록이 보통 상자로 바뀌어 CSS 가 통해요. 목록은 페이지의 맨 위층에 떠서 부모의 overflow 에 잘리지 않아요. 칸 아래에 자리가 모자라면 위쪽으로 열려요.',
    tips: ['둘 가운데 한쪽에만 base-select 를 적으면 목록이 예전 모양 그대로 열려요.', '모르는 브라우저에서는 평소의 목록이 열려요. 고르는 일에는 문제가 없어요.', '목록이 열려 있는 동안의 칸은 select:open 으로 꾸며요.'],
    code: `select,
select::picker(select) {
  appearance: base-select;
}
select {
  width: 200px;
  padding: 10px 14px;
  border: 2px solid #3451c6;
  border-radius: 12px;
  background: #fff;
  font: inherit;
}

/* 펼쳐지는 목록 상자 */
select::picker(select) {
  margin-top: 8px;
  padding: 6px;
  border: 2px solid #3451c6;
  border-radius: 16px;
  box-shadow: 0 8px 20px rgb(22 32 94 / 0.3);
}
option {
  padding: 8px 12px;
  border-radius: 10px;
}
option:hover {
  background: #dbe1ff;
}`,
    html: `<label for="city">어디로 갈까요?</label>
<select id="city">
  <option>서울</option>
  <option>부산</option>
  <option selected>제주</option>
  <option>강릉</option>
</select>
<p>눌러서 목록을 펼쳐 보세요.</p>`,
    mdn: 'Web/CSS/::picker',
    see: ['picker-icon', 'appearance', 'html:select', 'html:option', 'open', 'idea-vendor-prefix', 'base-select'],
    kw: 'select 디자인 드롭다운 꾸미기 셀렉트 박스 커스텀 base-select 옵션 목록 스타일 콤보박스',
  },
  {
    id: 'picker-icon', name: '::picker-icon · ::checkmark', ko: '화살표와 고름 표시', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '고르는 칸(select) 오른쪽의 화살표와, 목록에서 고른 줄 앞에 붙는 표시를 꾸며요. 사이트에서 쓰는 기호로 바꿀 때 써요.',
    pro: '크롬 135(2025년 4월)와 사파리 27(2026년 9월)부터 되고 파이어폭스는 아직 몰라요. 둘 다 appearance: base-select 를 적어야 생겨요. ::picker-icon 은 select 에, ::checkmark 는 option 에 붙여 적고, content 로 글자나 그림을 바꿔요. 예시의 아래쪽 칸처럼 펼쳐 둔 목록(size)에 표시가 나오는 것은 아직 크롬뿐이에요. 사파리는 눌러서 펼친 목록에서만 보여요.',
    tips: ['목록이 열렸을 때 화살표를 뒤집으려면 select:open::picker-icon 에 rotate: 180deg 를 줘요.', '고르지 않은 줄에도 표시의 자리는 있어요. 표시를 없애려면 ::checkmark 에 display: none 을 적어요.', '표시를 없앴으면 option:checked 의 바탕이나 굵기로 고른 줄을 알려요.'],
    code: `select,
select::picker(select) {
  appearance: base-select;
}
select {
  width: 180px;
  padding: 6px 12px;
  border: 2px solid #3451c6;
  border-radius: 10px;
  background: #fff;
  font: inherit;
}

/* 칸의 화살표 */
select::picker-icon {
  content: '▼';
  color: #b3400a;
}

/* 고른 줄의 표시 */
option::checkmark {
  content: '●';
  color: #b3400a;
}`,
    html: `<p>
  <select aria-label="도시">
    <option>서울</option>
    <option selected>제주</option>
  </select>
</p>
<p>
  <select size="3" aria-label="준비물">
    <option>우산</option>
    <option selected>지도</option>
    <option>모자</option>
  </select>
</p>`,
    mdn: 'Web/CSS/::picker-icon',
    see: ['picker-select', 'html:select', 'html:option', 'marker', 'content', 'open'],
    kw: 'select 화살표 바꾸기 드롭다운 화살표 체크 표시 선택 표시 없애기 셀렉트 아이콘',
  },

  // ─── 넘기는 카드와 다단 ───
  {
    id: 'scroll-marker', name: '::scroll-marker · :target-current', ko: '넘기는 점과 지금 점', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '넘기는 카드마다 하나씩 생기는 점을 꾸미고, 지금 보이는 카드의 점만 다르게 칠해요. 점 대신 이름을 넣으면 탭처럼 쓸 수 있어요.',
    pro: '크롬 135(2025년 4월)부터이고 사파리와 파이어폭스는 아직 몰라요. ::scroll-marker 는 스크롤 상자가 아니라 그 안의 카드에 적고, content 를 적어야 생겨요. 생긴 점은 scroll-marker-group 이 만든 자리에 모여요. 누르면 그 카드로 굴러가고, 굴리면 지금 카드의 점이 저절로 :target-current 가 돼요. attr() 로 카드의 속성을 넣으면 예시처럼 이름표가 돼요. 낭독기에는 링크로 들려요. 탭이라고 알리려면 상자에 before tabs 라고 적어요(크롬 154부터).',
    tips: ['점만 찍을 때도 content: "" 를 적어요. 안 적으면 아무것도 생기지 않아요.', '처음에는 링크처럼 파란 글자에 밑줄이 그어져 있어요. color 와 text-decoration 으로 바꿔요.', '::scroll-marker-group 에는 height 를 꼭 적어요. 안의 점에 맞춰 늘어나지 않아서 카드와 겹쳐요.'],
    code: `.trip {
  display: flex;
  width: 250px;
  overflow-x: auto;
  scroll-marker-group: before;
}
.trip::scroll-marker-group {
  height: 42px;
}
.day {
  flex: 0 0 100%;
  background: #dbe1ff;
  text-align: center;
}

/* 날마다 생기는 이름표, 그리고 지금 보이는 날 */
.day::scroll-marker {
  content: attr(data-day);
  display: inline-block;
  padding: 8px 14px;
  color: #16205e;
  text-decoration: none;
}
.day::scroll-marker:target-current {
  background: #3451c6;
  color: #fff;
}`,
    html: `<div class="trip">
  <div class="day" data-day="첫날">
    <h3>서울</h3>
    <p>맑아요. 모자를 챙겨요.</p>
  </div>
  <div class="day" data-day="둘째 날">
    <h3>전주</h3>
    <p>흐려요. 겉옷을 챙겨요.</p>
  </div>
  <div class="day" data-day="셋째 날">
    <h3>제주</h3>
    <p>비가 와요. 우산을 챙겨요.</p>
  </div>
</div>`,
    mdn: 'Web/CSS/::scroll-marker',
    see: ['scroll-marker-group', 'scroll-button', 'scroll-snap-type', 'column-pseudo', 'fn-attr', 'js:make-carousel', 'target-before'],
    kw: '캐러셀 점 탭 인디케이터 지금 위치 표시 슬라이드 점 활성 target-current dots',
  },
  {
    id: 'scroll-button', name: '::scroll-button(right)', ko: '넘기기 단추', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '스크롤 상자에 앞뒤로 넘기는 단추를 만들어요. 누르면 한 화면쯤 굴러가고, 더 갈 곳이 없는 쪽은 저절로 못 누르게 돼요.',
    pro: '크롬 135(2025년 4월)부터이고 사파리와 파이어폭스는 아직 몰라요. 괄호에는 left, right, up, down 같은 방향을 적고, * 를 적으면 모든 단추를 골라요. content 를 적은 방향만 단추가 생겨요. 빗금(/) 뒤의 글은 화면에는 안 보이고 화면 낭독기가 읽어요. 단추는 스크롤 상자의 안이 아니라 바로 뒤에 놓여요. 카드 양옆으로 옮기려면 앵커 배치(position-anchor)를 써요.',
    tips: ['바탕색을 새로 정했으면 :hover 와 :focus-visible 일 때의 모습도 함께 정해요.', '한 번에 상자 너비의 85% 넘게 굴러가요. 카드에 딱 맞춰 멈추려면 scroll-snap-type 을 함께 써요.', '부드럽게 굴러가게 하려면 스크롤 상자에 scroll-behavior: smooth 를 적어요.'],
    code: `.trip {
  display: flex;
  gap: 10px;
  width: 250px;
  overflow-x: auto;
}
.trip p {
  flex: 0 0 90px;
  padding: 20px 12px;
  background: #dbe1ff;
}

/* 앞뒤로 넘기는 단추 */
.trip::scroll-button(left) {
  content: '←' / '앞으로';
}
.trip::scroll-button(right) {
  content: '→' / '다음으로';
}
.trip::scroll-button(*) {
  padding: 4px 18px;
  border: 0;
  background: #ffd65a;
  font-size: 18px;
}
.trip::scroll-button(*):disabled {
  opacity: 0.4;
}`,
    html: `<div class="trip">
  <p>서울<br>맑음</p>
  <p>전주<br>흐림</p>
  <p>부산<br>맑음</p>
  <p>제주<br>비</p>
  <p>강릉<br>흐림</p>
</div>`,
    mdn: 'Web/CSS/::scroll-button',
    see: ['scroll-marker', 'scroll-marker-group', 'scroll-snap-type', 'scroll-behavior', 'disabled', 'js:make-carousel'],
    kw: '캐러셀 화살표 다음 버튼 이전 버튼 슬라이드 넘기기 좌우 버튼 자바스크립트 없이 슬라이더',
  },
  {
    id: 'column-pseudo', name: '::column', ko: '다단의 단 하나하나', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '여러 단으로 나뉜 글에서 단 하나하나를 골라요. 책장을 넘기듯 단마다 딱 멈추게 하거나, 단마다 넘기는 점을 달 때 써요.',
    pro: '크롬 135(2025년 4월)부터이고 사파리와 파이어폭스는 아직 몰라요. 쓸 수 있는 속성은 scroll-snap-align, scroll-snap-stop, scroll-margin 셋뿐이라 단마다 배경색을 다르게 칠하지는 못해요. 뒤에 ::scroll-marker 를 이어 적으면 단마다 점이 하나씩 생겨요. 글이 길어져 단이 늘면 점도 저절로 늘어서, 쪽수를 미리 세지 않아도 돼요.',
    tips: ['상자에 height 를 정해야 넘친 글이 오른쪽에 새 단으로 생겨요.', '모르는 브라우저에서는 점이 없고 옆으로 굴려 읽어요. 내용은 빠지지 않아요.'],
    code: `.diary {
  columns: 1;
  width: 230px;
  height: 80px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-marker-group: after;
}

/* 단마다 멈추기 */
.diary::column {
  scroll-snap-align: center;
}

/* 단마다 점 하나 */
.diary::column::scroll-marker {
  display: inline-block;
  width: 12px;
  height: 12px;
  margin: 8px 4px;
  border: 2px solid #3451c6;
  border-radius: 50%;
  content: '';
}
.diary::column::scroll-marker:target-current {
  background: #3451c6;
}`,
    html: `<div class="diary">
  첫날은 서울에서 전주로 갔어요. 하늘이 맑아서 오래 걸었어요.
  둘째 날에는 부산의 바닷가를 걸었어요. 바람이 세서 모자가 날아갈 뻔했어요.
  셋째 날에는 제주에 비가 왔어요. 우산을 쓰고 오름에 올랐어요.
  마지막 날에는 강릉에서 해가 뜨는 것을 봤어요.
</div>`,
    mdn: 'Web/CSS/::column',
    see: ['columns', 'column-fill', 'scroll-marker', 'scroll-marker-group', 'scroll-snap-align', 'column-span'],
    kw: '책장 넘기기 페이지 넘김 전자책 다단 점 컬럼 하나 선택 쪽마다 단 배경색',
  },

  // ─── 글 ───
  {
    id: 'search-text', name: '::search-text', ko: '찾은 글의 색', cat: 'pseudo', lv: 3, kind: 'sel', mdn: '',
    easy: '브라우저의 찾기(Ctrl+F)로 찾은 글이 어떻게 보일지 정해요. 사이트의 바탕색 때문에 찾은 자리가 눈에 잘 안 띌 때 써요.',
    pro: '크롬 144(2026년 1월)부터이고 사파리와 파이어폭스는 아직 몰라요. 여러 곳을 찾았을 때 지금 보고 있는 하나는 ::search-text:current 로 따로 골라요. ::selection 처럼 글자색, 배경색, 밑줄, 글자 그림자만 바꿀 수 있어요. 글자 크기나 여백은 줄이 밀리는 일이라 안 통해요. 배경색과 글자색은 늘 함께 정해요. 한쪽만 적으면 브라우저가 칠하던 나머지 색이 빠져요.',
    tips: ['Ctrl+F(맥은 ⌘F)로 비를 찾아보세요. 크롬에서는 예시 안의 글에 이 색이 칠해져요.', '지금 보는 자리와 나머지의 색이 뚜렷이 달라야 다음 자리로 넘어갈 때 길을 잃지 않아요.'],
    code: `/* 찾은 글 모두 */
::search-text {
  background-color: #ffd65a;
  color: #16205e;
}

/* 지금 보고 있는 하나 */
::search-text:current {
  background-color: #b3400a;
  color: #fff;
}

/* 찾은 모습을 흉내 낸 줄 */
mark {
  background-color: #ffd65a;
  color: #16205e;
}
.now {
  background-color: #b3400a;
  color: #fff;
}`,
    html: `<p>내일은 비가 와요. 비옷을 챙겨요.</p>
<p>위에서 비를 찾으면 이렇게 보여요.</p>
<p>
  내일은 <mark class="now">비</mark>가 와요.
  <mark>비</mark>옷을 챙겨요.
</p>`,
    see: ['selection', 'target-text', 'highlight', 'html:mark', 'color-scheme'],
    kw: '페이지에서 찾기 색 컨트롤 F 검색 결과 형광 찾은 단어 하이라이트 find in page ctrl+f',
  },

  // ─── 상태와 갈래 ───
  {
    id: 'enabled', name: ':enabled', ko: '쓸 수 있는 폼 요소', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '지금 누르거나 적을 수 있는 단추와 입력 칸을 골라요. 마우스를 올렸을 때의 효과를, 쓸 수 있는 단추에만 줄 때 써요.',
    pro: 'disabled 를 적을 수 있는 요소 가운데 못 쓰는 상태가 아닌 것에만 맞아요. button, input, select, textarea, option, optgroup, fieldset 이에요. 링크와 div 는 누를 수 있어도 맞지 않아요. 그래서 :not(:disabled) 와 뜻이 달라요. 그쪽은 폼과 상관없는 모든 요소에까지 맞아요. 부모 fieldset 이 disabled 면 안의 칸도 함께 빠져요.',
    tips: ['button:enabled:hover 로 적으면 못 쓰는 단추는 마우스를 올려도 반응하지 않아요.', '읽기만 되는 칸(readonly)도 :enabled 예요. 적을 수 있는 칸만 고르려면 :read-write 를 써요.', 'aria-disabled="true" 만 적은 단추도 :enabled 예요. 진짜로 막힌 것이 아니라서요.'],
    sel: {
      html: `<p>
  <button type="button">예약하기</button>
  <button type="button" disabled>매진</button>
</p>
<p><label>이름 <input value="적을 수 있는 칸"></label></p>
<p><label>번호 <input value="읽기만 되는 칸" readonly></label></p>
<p><label>좌석 <input value="못 쓰는 칸" disabled></label></p>
<p><a href="#">지도 보기</a></p>`,
      pick: ':enabled',
    },
    mdn: 'Web/CSS/:enabled',
    see: ['disabled', 'not', 'read-only', 'hover', 'html:attr-disabled', 'html:aria-disabled'],
    kw: '활성화된 버튼 비활성 제외 hover 막기 쓸 수 있는 입력 칸 not disabled 차이 활성 상태',
  },
  {
    id: 'heading', name: ':heading', ko: '제목 모두 고르기', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: 'h1 부터 h6 까지 제목을 한꺼번에 골라요. 여섯 태그를 쉼표로 늘어놓지 않아도 돼요. 괄호에 수를 적으면 그 단계만 골라요.',
    pro: '사파리 27(2026년 9월)과 파이어폭스 162(2026년 12월)부터이고 크롬은 159 까지 몰라요. 그래서 예시처럼 태그를 늘어놓은 규칙을 먼저 적어요. 두 규칙을 쉼표로 묶으면 모르는 브라우저가 통째로 버려요. 힘(명시도)은 클래스 하나와 같아요. 그래서 h2 { } 보다 세고, 따로 꾸미던 제목의 색까지 덮을 수 있어요. :where(:heading) 으로 감싸면 힘이 0 이 돼요.',
    tips: ['예시의 제목이 주황이면 :heading 을 아는 브라우저, 파랑이면 아직 모르는 브라우저예요.', 'role="heading" 만 적은 div 에는 맞지 않아요. 제목은 h1 부터 h6 까지의 태그로 적어요.'],
    code: `/* 모르는 브라우저도 되는 옛 방법 */
h1, h2, h3, h4, h5, h6 {
  color: #3451c6;
}

/* 제목 모두 */
:heading {
  color: #b3400a;
}

/* 3단계만 */
:heading(3) {
  padding-left: 8px;
  border-left: 5px solid #ffd65a;
}`,
    html: `<h2>제주 여행</h2>
<p>사흘 동안 바람을 따라 걸어요.</p>
<h3>준비물</h3>
<p>우산과 지도를 챙겨요.</p>`,
    mdn: 'Web/CSS/:heading',
    see: ['pick-group', 'is', 'where', 'html:h1', 'idea-specificity', 'html:idea-heading-structure'],
    kw: 'h1 h2 h3 한꺼번에 제목 전체 선택 헤딩 선택자 모든 제목 스타일 heading level',
  },
] satisfies CssEntry[]

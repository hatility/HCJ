// 요소 다루기 더: 끊기지 않게 옮기기, 글의 한 부분, aria 를 값처럼, 정말 보이는지, 고르는 창 열기,
// 숫자와 단위로 읽는 CSS, 길로 찾기(XPath), JS 로 SVG 만들기
import type { JsEntry } from '../../types'

export default [
  {
    id: 'move-before', name: 'moveBefore()', ko: '끊기지 않게 옮기기', cat: 'dom', lv: 3, kind: 'method', tok: ['moveBefore', 'connectedMoveCallback'],
    easy: '문서에 있는 요소를 다른 자리로 옮겨요. append 로 옮기면 움직임이 처음부터 다시 시작하고 입력 칸의 초점이 풀리는데, 이것으로 옮기면 그대로 이어져요.',
    pro: 'append 와 insertBefore 는 떼었다가 다시 붙이는 것이고, moveBefore 는 붙인 채로 자리만 바꿔요. 그래서 CSS 움직임, 초점, iframe 안의 페이지, 열린 팝오버와 모달이 그대로 남아요. 기준으로 준 자식의 바로 앞에 놓고, 맨 끝이면 null 을 꼭 적어요. 이미 문서에 있는 것을 그 문서 안에서 옮길 때만 돼요. 새로 만든 요소를 넘기면 HierarchyRequestError, 기준이 그 부모의 자식이 아니면 NotFoundError 예요.',
    tips: [
      "크롬 133, 파이어폭스 144 부터 되고 사파리는 아직(2026년 12월) 안 돼요. 'moveBefore' in Element.prototype 으로 살피고 없으면 insertBefore 를 써요.",
      'iframe 에 든 유튜브 영상은 append 로 옮기면 처음부터 다시 불러와요. video 태그는 append 로 옮겨도 이어서 틀어져요.',
      '직접 만든 태그에 connectedMoveCallback 이 있으면 옮길 때 그것만 불려요. 없으면 disconnectedCallback 과 connectedCallback 이 차례로 불려요.',
    ],
    sig: 'parent.moveBefore(node, child)', params: [['node', '옮길 요소나 글자 노드. 이미 문서에 있어야 해요'], ['child', '이 자식의 바로 앞에 놓아요. 맨 끝이면 null']], ret: '없음. 움직임과 초점이 그대로 이어져요',
    html: `<p>막대가 차는 동안 두 단추를 번갈아 눌러 보세요.</p>
<div class="row">
  <div class="album" id="seoul">서울 앨범
    <div id="bar">올리는 중</div>
  </div>
  <div class="album" id="busan">부산 앨범</div>
</div>
<button id="move">moveBefore 로 옮기기</button>
<button id="append">append 로 옮기기</button>`,
    css: `.row {
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
}
.album {
  flex: 1;
  min-height: 60px;
  padding: 10px;
  border: 2px solid #b3bce8;
  border-radius: 10px;
}
#bar {
  margin-top: 8px;
  padding: 4px 0;
  border-radius: 6px;
  background-color: #ffd65a;
  color: #1d2230;
  white-space: nowrap;
  animation: fill 8s linear infinite;
}
@keyframes fill {
  from { width: 0; }
  to { width: 100%; }
}`,
    code: `const seoul = document.querySelector('#seoul');
const busan = document.querySelector('#busan');
const bar = document.querySelector('#bar');
const played = () => Math.round(bar.getAnimations()[0].currentTime);

function go(how) {
  const next = bar.parentElement === seoul ? busan : seoul;
  const before = played();
  if (how === 'move') {
    next.moveBefore(bar, null);
  } else {
    next.append(bar);
  }
  console.log(\`\${how}: \${before}ms 에서 \${played()}ms 로\`);
}

const move = document.querySelector('#move');
move.addEventListener('click', () => go('move'));
document.querySelector('#append').addEventListener('click', () => {
  go('append');
});

if (!('moveBefore' in Element.prototype)) {
  move.disabled = true;
  console.log('이 브라우저는 아직 moveBefore 를 지원하지 않아요.');
}`,
    see: ['insert-before', 'append', 'before-after', 'element-animate', 'custom-elements', 'html:iframe'],
    kw: '요소 이동 옮기기 상태 유지 애니메이션 끊김 리셋 초점 잃음 포커스 풀림 iframe 새로고침 유튜브 영상 처음부터 무브비포 드래그 정렬',
    mdn: 'Web/API/Element/moveBefore',
  },
  {
    id: 'range-object', name: 'Range', ko: '글의 한 부분', cat: 'dom', lv: 3, kind: 'class', tok: ['Range', 'setStart', 'setEnd', 'surroundContents', 'deleteContents', 'cloneContents'],
    easy: '글의 어디부터 어디까지인지 시작과 끝을 담아 두는 객체예요. 태그로 감싸지 않은 글 한 토막도 자리를 재거나, 감싸거나, 지울 수 있어요.',
    pro: 'setStart 와 setEnd 에 노드와 자리를 넘겨요. 자리는 글자 노드면 몇째 글자, 요소면 몇째 자식이에요. getBoundingClientRect() 로 그 글이 놓인 곳을 재고, surroundContents() 로 새 요소에 담고, deleteContents() 로 지우고, cloneContents() 로 베껴요. 만든다고 화면에서 골라지지는 않아요. 마우스로 끌어 고른 부분은 getSelection().getRangeAt(0) 이 Range 로 줘요. 앞쪽 글이 바뀌면 시작과 끝도 따라 옮겨져요.',
    tips: [
      'setStart(p, 3) 은 글자 셋이 아니라 자식 셋을 건너뛴 자리예요. 글자로 세려면 p.firstChild 를 넘겨요.',
      '태그의 한쪽 끝만 걸친 부분은 surroundContents() 로 감쌀 수 없어서 InvalidStateError 가 나요.',
      '색만 칠할 거면 태그로 감싸지 않아도 돼요. new Highlight(range) 에 담아 CSS 로 칠해요.',
    ],
    sig: 'new Range()', ret: 'Range 객체. 처음에는 시작과 끝이 같은 자리예요',
    html: `<p id="note">제주는 내일 비가 와요. 우산을 챙겨요.</p>
<div id="line"></div>
<button>내일</button>
<button>비가 와요</button>
<button>우산</button>`,
    css: `#note {
  margin: 12px 0 24px;
  font-size: 18px;
}
#line {
  position: absolute;
  height: 5px;
  border-radius: 3px;
  background-color: #ff8a3d;
  transition: left 0.3s, width 0.3s;
}`,
    code: `const text = document.querySelector('#note').firstChild;
const line = document.querySelector('#line');
const range = new Range();

function underline(word) {
  const start = text.data.indexOf(word);
  range.setStart(text, start);
  range.setEnd(text, start + word.length);

  const box = range.getBoundingClientRect();
  line.style.left = \`\${box.left + scrollX}px\`;
  line.style.top = \`\${box.bottom + scrollY}px\`;
  line.style.width = \`\${box.width}px\`;
  console.log(range.toString(), range.startOffset, range.endOffset);
}

for (const button of document.querySelectorAll('button')) {
  button.addEventListener('click', () => underline(button.textContent));
}
underline('비가 와요');`,
    see: ['get-selection', 'highlight-api', 'tree-walker', 'create-text-node', 'get-bounding-client-rect'],
    kw: '레인지 범위 글자 위치 좌표 텍스트 일부 감싸기 형광펜 밑줄 글자 자리 재기 setStart setEnd createRange 부분 선택 에디터',
    mdn: 'Web/API/Range',
  },
  {
    id: 'aria-reflection', name: 'el.ariaExpanded', ko: 'aria 속성을 값처럼', cat: 'dom', lv: 3, kind: 'prop', tok: ['ariaExpanded', 'ariaPressed', 'ariaLabel', 'ariaHidden', 'ariaCurrent', 'ariaLabelledByElements'],
    easy: "setAttribute('aria-expanded', 'true') 대신 button.ariaExpanded = 'true' 로 적어요. aria-* 속성마다 짝이 되는 JS 속성이 있어서 읽고 바꾸기가 짧아져요.",
    pro: "HTML 속성과 이어져 있어서 한쪽을 바꾸면 다른 쪽도 바뀌어요. 이름은 aria 뒤의 낱말마다 첫 글자를 크게 적어서, aria-label 은 ariaLabel, aria-haspopup 은 ariaHasPopup 이에요. 값은 참 · 거짓이 아니라 'true' 같은 문자열이고, 속성이 없으면 null 이에요. null 을 넣으면 속성이 지워져요. role 도 el.role 로 다뤄요. 다른 요소를 가리키는 aria-labelledby 는 id 대신 요소 배열을 넣는 ariaLabelledByElements 로 써요. 이쪽은 2025년부터 세 브라우저에서 다 돼요.",
    tips: [
      "if (button.ariaExpanded) 는 'false' 여도 참이에요. button.ariaExpanded === 'true' 로 견줘요.",
      '대소문자가 틀려도 오류가 나지 않아요. ariaHaspopup 으로 적으면 보통 속성만 하나 생기고 HTML 은 그대로예요.',
      'CSS 를 [aria-expanded="true"] 에 걸면, 값 하나로 화면의 모양과 낭독기가 읽는 상태가 함께 바뀌어요.',
    ],
    ret: "'true', 'false' 같은 문자열. 속성이 없으면 null",
    html: `<button aria-expanded="false" id="toggle" aria-controls="cities">
  오늘 날씨
</button>
<ul id="cities" hidden>
  <li>서울 맑음</li>
  <li>제주 비</li>
</ul>
<p><code id="tag"></code></p>`,
    css: `#toggle::before {
  content: '›';
  display: inline-block;
  margin-right: 8px;
  font-weight: 700;
  transition: rotate 0.2s;
}
#toggle[aria-expanded="true"]::before {
  rotate: 90deg;
}`,
    code: `const toggle = document.querySelector('#toggle');
const cities = document.querySelector('#cities');
const tag = document.querySelector('#tag');
console.log(toggle.ariaExpanded, toggle.ariaLabel);

function show() {
  const value = toggle.getAttribute('aria-expanded');
  tag.textContent = \`aria-expanded="\${value}"\`;
}

toggle.addEventListener('click', () => {
  const open = toggle.ariaExpanded === 'true';
  toggle.ariaExpanded = String(!open);
  cities.hidden = open;
  show();
  console.log(toggle.ariaExpanded);
});
show();`,
    see: ['get-attribute', 'element-hidden', 'class-list', 'html:aria-expanded', 'html:aria-labelledby', 'css:sel-attr-value'],
    kw: '아리아 접근성 웹접근성 스크린리더 낭독기 펼침 상태 토글 버튼 ariaPressed ariaLabel ariaChecked role 속성 반영',
    since: 2023,
    mdn: 'Web/API/Element/ariaExpanded',
  },
  {
    id: 'check-visibility', name: 'el.checkVisibility()', ko: '정말 보이는지 확인', cat: 'dom', lv: 3, kind: 'method', tok: ['checkVisibility'],
    easy: '요소가 화면에 그려지고 있는지 참 · 거짓으로 알려 줘요. hidden 이 붙었는지, 부모가 접혀 있는지를 하나씩 따져 보지 않아도 돼요.',
    pro: '그냥 부르면 그릴 상자가 있는지만 봐요. 자기나 부모가 display: none 이거나, 닫힌 details 안에 있거나, 문서에 붙어 있지 않으면 false 예요. 투명하거나 visibility: hidden 이면 자리를 차지하니 true 예요. 이런 것도 안 보이는 것으로 치려면 opacityProperty 와 visibilityProperty 를 true 로 넘겨요. 부모가 투명한 것까지 잡아내요. 스크롤해야 보이는 요소나 다른 것에 덮인 요소는 true 예요.',
    tips: [
      '지금 화면 안에 들어와 있는지는 IntersectionObserver 로, 다른 것에 덮였는지는 elementFromPoint 로 알아봐요.',
      'offsetParent 가 null 인지 보는 옛 방법은, position: fixed 인 요소를 보이는데도 숨은 것으로 쳐요.',
      'display: contents 인 요소는 안의 글이 보여도 false 예요. 스스로는 상자를 만들지 않아서 그래요.',
    ],
    sig: 'el.checkVisibility(options)', params: [['options', '더 살필 것을 true 로 적은 객체. { opacityProperty, visibilityProperty, contentVisibilityAuto }']], ret: '보이면 true, 아니면 false',
    html: `<div class="row">
  <p class="card">서울</p>
  <p hidden id="busan" class="card">부산</p>
  <p class="card" style="opacity: 0">제주</p>
</div>
<details>
  <summary>더 보기</summary>
  <p class="card">전주</p>
</details>
<pre id="out"></pre>`,
    css: `.row {
  display: flex;
  gap: 8px;
}
.card {
  margin: 0;
  padding: 8px 14px;
  border-radius: 8px;
  background-color: #dbe1ff;
}
.card[hidden] {
  display: none;
}
details {
  margin: 10px 0;
}`,
    code: `const busan = document.querySelector('#busan');
console.log(busan.checkVisibility());

const strict = { opacityProperty: true, visibilityProperty: true };
const out = document.querySelector('#out');

function show() {
  out.textContent = '그냥 / 투명한 것까지 살피기';
  for (const card of document.querySelectorAll('.card')) {
    const basic = card.checkVisibility();
    const full = card.checkVisibility(strict);
    out.textContent += \`\\n\${card.textContent}: \${basic} / \${full}\`;
  }
}

document.querySelector('details').addEventListener('toggle', show);
show();`,
    see: ['element-hidden', 'intersection-observer', 'element-from-point', 'html:details', 'css:visibility', 'css:content-visibility'],
    kw: '보이는지 확인 안 보임 숨김 여부 is visible isVisible offsetParent 제이쿼리 :visible 투명 가려짐 display none 검사',
    since: 2024,
    mdn: 'Web/API/Element/checkVisibility',
  },
  {
    id: 'show-picker', name: 'input.showPicker()', ko: '고르는 창 열기', cat: 'dom', lv: 3, kind: 'method', tok: ['showPicker'],
    easy: '날짜 칸의 달력이나 색 칸의 색판을 JS 로 열어요. 칸 옆에 직접 만든 단추를 두고, 그것을 눌렀을 때 고르는 창이 뜨게 할 때 써요.',
    pro: '사용자가 방금 화면이나 키를 누른 뒤에만 열려요. 저절로 부르면 NotAllowedError 예요. disabled 나 readonly 인 칸이면 InvalidStateError, 다른 사이트에 끼운 iframe 안이면 SecurityError 예요. 색과 파일 칸은 iframe 안에서도 열려요. 크롬과 파이어폭스는 select 에도 이 메서드가 있어요. 고른 값은 돌려주지 않으니 input 이벤트에서 el.value 로 읽어요.',
    tips: [
      '이 실행 창은 다른 사이트에 끼운 iframe 과 같아서 달력은 막혀요. 내 페이지에 그대로 옮기면 열려요.',
      '사파리의 달력은 17.4 부터 열리고, 아이폰 사파리는 날짜와 색의 창을 못 열어요. 칸을 숨기지 말고 단추 옆에 함께 보여 줘요.',
      '컴퓨터의 크롬은 날짜 칸 안의 작은 달력 그림을 눌러야 창이 떠요. 칸의 click 에 이것을 걸면 어디를 눌러도 떠요.',
    ],
    sig: 'input.showPicker()', ret: '없음. 그 칸의 고르는 창이 떠요',
    html: `<div id="umbrella"></div>
<p>
  <input id="color" type="color" value="#3451c6" aria-label="우산 색">
  <button id="paint">우산 색 고르기</button>
</p>
<p>
  <input id="day" type="date" aria-label="떠나는 날">
  <button id="calendar">달력 열기</button>
</p>
<p id="out">단추를 눌러 보세요.</p>`,
    css: `#umbrella {
  width: 120px;
  height: 60px;
  border-radius: 60px 60px 0 0;
  background-color: #3451c6;
}`,
    code: `const color = document.querySelector('#color');
const day = document.querySelector('#day');
const out = document.querySelector('#out');

function pick(input) {
  try {
    input.showPicker();
    out.textContent = '고르는 창을 열었어요.';
  } catch (error) {
    input.focus();
    out.textContent = \`여기서는 못 열어요: \${error.name}\`;
    console.log(error.message);
  }
}

document.querySelector('#paint').addEventListener('click', () => pick(color));
document.querySelector('#calendar').addEventListener('click', () => pick(day));

color.addEventListener('input', () => {
  document.querySelector('#umbrella').style.backgroundColor = color.value;
  console.log(color.value);
});`,
    see: ['focus', 'html:input-date', 'html:input-color', 'event-click', 'input-value', 'try-catch'],
    kw: '달력 열기 날짜 선택 팝업 데이트피커 datepicker 컬러피커 색상 선택창 버튼으로 열기 input date 클릭 아이콘 쇼피커',
    since: 2022,
    mdn: 'Web/API/HTMLInputElement/showPicker',
  },
  {
    id: 'computed-style-map', name: 'el.computedStyleMap() · el.attributeStyleMap', ko: '숫자와 단위로 읽기', cat: 'dom', lv: 3, kind: 'method', tok: ['computedStyleMap', 'attributeStyleMap', 'CSSUnitValue'],
    easy: "CSS 값을 '50%' 같은 글자가 아니라 숫자 50 과 단위로 나눠 받아요. 글자를 잘라 숫자로 바꾸지 않고 바로 셈해서 다시 넣을 수 있어요.",
    pro: "computedStyleMap() 은 지금 먹힌 값을 담은 읽기 전용 표예요. get(이름) 이 value 와 unit 을 가진 객체를 줘요. getComputedStyle 은 width: 50% 를 픽셀로 바꿔 주지만 여기서는 50 과 percent 그대로예요. auto 처럼 낱말인 값은 value 에 'auto' 만 있어요. attributeStyleMap 은 el.style 을 같은 꼴로 다뤄서 set(이름, 값) 으로 써요. 넣을 값은 CSS.px(10) 이나 CSS.percent(50) 으로 만들어요. 이 묶음의 이름은 CSS Typed OM 이에요.",
    tips: [
      '크롬 66, 사파리 16.4 부터 되고 파이어폭스는 161(2026년 11월)부터 돼요. computedStyleMap 이 있는지 먼저 살펴요.',
      '화면에서 실제로 차지한 너비는 getBoundingClientRect() 로 재요. 여기서는 % 와 auto 는 그대로 오고, em 과 rem 은 px 로 바뀌어 와요.',
      "이름은 fontSize 가 아니라 'font-size' 처럼 CSS 에 적는 대로예요. 모르는 이름이나 안 맞는 단위를 넣으면 TypeError 예요.",
    ],
    sig: 'el.computedStyleMap() · el.attributeStyleMap.set(name, value)', params: [['name', "CSS 에 적는 속성 이름. 'width', 'font-size'"], ['value', "CSS.px(10) 같은 값이나 '10px' 같은 글자"]], ret: '속성마다 { value, unit } 이 든 읽기 전용 표',
    html: `<div class="track">
  <div id="bar">30%</div>
</div>
<button id="more">비 올 확률 10 늘리기</button>`,
    css: `.track {
  margin-bottom: 10px;
  border-radius: 8px;
  background-color: #dbe1ff;
}
#bar {
  width: 30%;
  padding: 8px 0;
  border-radius: 8px;
  background-color: #3451c6;
  color: white;
  text-align: center;
  transition: width 0.3s;
}`,
    code: `const bar = document.querySelector('#bar');
const more = document.querySelector('#more');

if ('computedStyleMap' in bar) {
  const styles = bar.computedStyleMap();
  const width = styles.get('width');
  console.log(width.value, width.unit);
  console.log(getComputedStyle(bar).width);

  let chance = width.value;
  more.addEventListener('click', () => {
    chance = Math.min(chance + 10, 100);
    bar.attributeStyleMap.set('width', CSS.percent(chance));
    bar.textContent = \`\${chance}%\`;
    console.log(bar.getAttribute('style'));
  });
} else {
  more.disabled = true;
  console.log('이 브라우저는 아직 computedStyleMap 을 지원하지 않아요.');
}`,
    see: ['get-computed-style', 'style', 'parse-float', 'get-bounding-client-rect', 'css:fn-calc', 'css-typed-om'],
    kw: '타입드 OM Typed OM 스타일 숫자로 px 떼기 단위 분리 CSS.px CSS.percent CSSUnitValue StylePropertyMap 너비 퍼센트 읽기',
    since: 2026,
    mdn: 'Web/API/Element/computedStyleMap',
  },
  {
    id: 'x-path', name: 'document.evaluate()', ko: '길로 요소 찾기', cat: 'dom', lv: 3, kind: 'method', tok: ['evaluate', 'XPathResult', 'snapshotItem', 'snapshotLength'],
    easy: "요소까지 가는 길을 글로 적어 찾아요. CSS 선택자로는 '비'라고 적힌 칸처럼 글 내용으로 찾는 일을 못 하는데, 이것으로는 돼요.",
    pro: "XPath 라는 문법을 써요. //td 는 어디에 있든 td, /.. 는 부모, [. = '비'] 는 글이 '비'와 같은 것, [2] 는 둘째예요. 0 이 아니라 1 부터 세요. 넷째 인수로 받을 꼴을 정해요. ORDERED_NODE_SNAPSHOT_TYPE 은 찾은 것을 모두 담아 snapshotItem(i) 로 꺼내고, FIRST_ORDERED_NODE_TYPE 은 첫 요소만 singleNodeValue 로 줘요. count(//tr) 처럼 셈한 답은 NUMBER_TYPE 으로 받아 numberValue 로 읽어요. 셋째 인수는 XML 에서 쓰는 것이라 HTML 에서는 null 이에요.",
    tips: [
      "둘째 인수로 시작할 곳을 줘도 '//li' 는 문서 전체에서 찾아요. 그 안에서만 찾으려면 './/li' 처럼 점을 붙여요.",
      "svg 안의 태그는 '//circle' 로 안 찾아져요. '//*[local-name()=\"circle\"]' 로 적어요.",
      "개발자 도구의 콘솔에서는 $x('//td') 로 짧게 시험해 봐요. class 나 id 로 찾을 때는 querySelector 가 더 쉬워요.",
    ],
    sig: 'document.evaluate(xpath, node, resolver, type, result)', params: [['xpath', "찾아갈 길을 적은 글. '//td'"], ['node', '시작할 곳. 보통 document'], ['resolver', 'XML 의 이름 공간을 풀 함수. HTML 이면 null'], ['type', 'XPathResult 에 있는 받을 꼴. 안 주면 알아서 정해요'], ['result', '다시 쓸 결과 객체. 안 줘도 돼요']], ret: 'XPathResult 객체',
    html: `<table>
  <tr><td>서울</td><td>맑음</td></tr>
  <tr><td>부산</td><td>비</td></tr>
  <tr><td>강릉</td><td>흐림</td></tr>
  <tr><td>제주</td><td>비</td></tr>
</table>
<button>맑음</button>
<button>비</button>`,
    css: `table {
  margin-bottom: 10px;
  border-collapse: collapse;
}
td {
  padding: 6px 18px;
  border: 1px solid #b3bce8;
}
.found {
  background-color: #ffd65a;
  color: #1d2230;
}`,
    code: `const type = XPathResult.ORDERED_NODE_SNAPSHOT_TYPE;

function find(path) {
  const found = document.evaluate(path, document, null, type);
  const list = [];
  for (let i = 0; i < found.snapshotLength; i += 1) {
    list.push(found.snapshotItem(i));
  }
  return list;
}

function mark(weather) {
  for (const row of find('//tr')) {
    row.classList.remove('found');
  }
  // 글이 같은 칸을 찾고, 한 칸 위로 올라가 그 줄을 골라요
  const rows = find(\`//td[. = '\${weather}']/..\`);
  for (const row of rows) {
    row.classList.add('found');
  }
  console.log(weather, rows.map((row) => row.cells[0].textContent));
}

for (const button of document.querySelectorAll('button')) {
  button.addEventListener('click', () => mark(button.textContent));
}
mark('비');`,
    see: ['query-selector', 'closest', 'tree-walker', 'text-content', 'css:has'],
    kw: '엑스패스 XPath 글자로 찾기 텍스트로 요소 찾기 contains text() 크롤링 셀레니움 스크래핑 부모 찾기 $x',
    mdn: 'Web/API/Document/evaluate',
  },
  {
    id: 'svg-element', name: 'createElementNS()', ko: 'JS 로 SVG 만들기', cat: 'dom', lv: 3, kind: 'method', tok: ['createElementNS'],
    easy: 'SVG 의 선과 원과 글자를 JS 로 만들어요. createElement 로 만든 circle 은 화면에 그려지지 않아서, SVG 의 이름표가 되는 주소를 함께 넘겨요.',
    pro: "태그는 이름이 같아도 HTML 의 것과 SVG 의 것이 달라요. 어느 쪽인지 적은 이름표를 이름 공간이라 하고, SVG 의 것은 'http://www.w3.org/2000/svg' 예요. 접속하는 주소가 아니라 이름일 뿐이에요. createElement('circle') 은 HTML 이 모르는 요소가 되어 오류도 없이 안 보여요. cx 와 r 같은 값은 setAttribute 로 넣어요. className 은 대입이 안 먹으니 classList 를 써요. svg.innerHTML 에 글로 적어 넣으면 이름 공간이 저절로 붙어요.",
    tips: [
      '만들었는데 안 보이면 el.namespaceURI 를 찍어 봐요. 끝이 1999/xhtml 이면 createElement 로 만든 거예요.',
      '모양이 몇 개로 정해져 있으면 HTML 에 svg 를 적어 두고 속성만 바꾸는 쪽이 쉬워요. 개수가 자료마다 다를 때 만들어 붙여요.',
      "이름의 대소문자를 지켜요. 'linearGradient' 를 'lineargradient' 로 적으면 아무것도 칠해지지 않아요.",
    ],
    sig: 'document.createElementNS(namespace, name)', params: [['namespace', "이름 공간. SVG 는 'http://www.w3.org/2000/svg'"], ['name', "태그 이름. 'circle', 'path', 'text'"]], ret: '만든 요소. 아직 문서에 붙지 않았어요',
    html: `<svg id="chart" viewBox="0 0 300 130" role="img"
  aria-label="서울 12도, 강릉 15도, 부산 18도, 제주 21도"></svg>`,
    css: `#chart {
  width: 100%;
  max-width: 420px;
  font-size: 13px;
}
text {
  fill: currentColor;
  text-anchor: middle;
}`,
    code: `const temps = { 서울: 12, 강릉: 15, 부산: 18, 제주: 21 };
const SVG = 'http://www.w3.org/2000/svg';
const chart = document.querySelector('#chart');

function add(name, attrs, text = '') {
  const el = document.createElementNS(SVG, name);
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, value);
  }
  el.textContent = text;
  chart.append(el);
}

Object.entries(temps).forEach(([city, temp], i) => {
  const x = 40 + i * 73;
  const y = 130 - temp * 4.5;
  add('line', { x1: x, y1: y, x2: x, y2: 108, stroke: 'silver' });
  add('circle', { cx: x, cy: y, r: temp / 1.5, fill: 'coral' });
  add('text', { x, y: 125 }, \`\${city} \${temp}도\`);
});

const wrong = document.createElement('circle');
console.log(wrong.namespaceURI);
console.log(chart.lastChild.namespaceURI);`,
    see: ['create-element', 'html:svg-xmlns', 'html:svg-circle', 'get-attribute', 'inner-html', 'canvas-2d', 'html:svg-script'],
    kw: '네임스페이스 이름 공간 xmlns svg 동적 생성 안 보여요 그래프 차트 그리기 createElement svg 안 됨 SVG 요소 추가',
    mdn: 'Web/API/Document/createElementNS',
  },
] satisfies JsEntry[]

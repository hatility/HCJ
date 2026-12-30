// 요소 다루기 더: 고를 항목과 표의 줄 넣기, class 켜고 끄기, 넘친 글과 줄마다의 자리, 칸의 값을 수와 날짜로,
// 문서의 상태, 노드끼리 견주기, SVG 의 길이와 크기, 이제는 쓰지 않는 execCommand
import type { JsEntry } from '../../types'

export default [
  {
    id: 'select-add-option', name: 'new Option() · select.add()', ko: '고를 항목 더하기', cat: 'dom', lv: 2, kind: 'method', tok: ['Option'],
    easy: "select 에 고를 항목을 JS 로 더해요. new Option('강릉', 'gangneung') 이 항목을 만들고 select.add() 가 넣어요.",
    pro: 'new Option(글자, 값, 처음부터 고를지, 지금 고를지) 은 option 요소를 하나 만들어요. 값을 안 적으면 글자가 값이 돼요. add(항목, 자리) 의 자리에는 번호나 option 을 줘요. 그 앞에 놓이고, 안 적거나 없는 번호면 오류 없이 맨 끝에 놓여요. 앞에 끼워 넣어도 지금 고른 것은 그대로예요. 뺄 때는 select.remove(번호), 모두 비울 때는 select.length = 0 이에요.',
    tips: [
      '새 항목을 넣자마자 고르려면 넷째 칸에 true 를 주거나, 넣은 뒤 select.value 에 그 값을 적어요.',
      '묶음(optgroup) 안에 넣을 때는 그 optgroup 에 append() 해요. 묶음 안의 항목을 자리로 주면 크롬과 사파리는 오류를 내요.',
      '받아 온 이름을 innerHTML 로 이어 붙이면 태그가 섞여 들어올 수 있어요. new Option() 은 글자로만 넣어요.',
    ],
    sig: 'select.add(item, before)', params: [['item', '넣을 option 이나 optgroup'], ['before', '이것의 앞에 놓아요. 번호나 option. 안 적으면 맨 끝']], ret: '없음',
    html: `<label>
  가고 싶은 곳
  <select id="city">
    <option>서울</option>
    <option>부산</option>
  </select>
</label>
<p>
  <input id="fresh" aria-label="새 도시" value="강릉">
  <button id="add">더하기</button>
</p>`,
    css: `select, input, button {
  min-height: 40px;
}`,
    code: `const city = document.querySelector('#city');
const fresh = document.querySelector('#fresh');

// 0 은 맨 앞이에요. 앞에 넣어도 고른 것은 서울 그대로예요
city.add(new Option('제주'), 0);
console.log(city.value, city.selectedIndex);

document.querySelector('#add').addEventListener('click', () => {
  const text = fresh.value.trim();
  if (!text) return;

  city.add(new Option(\`\${text} (새로 넣음)\`, text));
  city.value = text;
  fresh.value = '';
  console.log([...city.options].map((option) => option.text));
});`,
    see: ['select-options', 'create-element', 'replace-children', 'make-linked-select', 'html:select', 'html:optgroup'],
    kw: '셀렉트 옵션 추가 동적 드롭다운 항목 넣기 option 추가 목록 채우기 new Option 셀렉트박스 옵션 삭제 비우기',
    mdn: 'Web/API/HTMLSelectElement/add',
  },
  {
    id: 'class-list-toggle', name: 'classList.toggle(이름, 조건)', ko: '조건대로 켜고 끄기', cat: 'dom', lv: 2, kind: 'method',
    easy: '조건이 참이면 class 를 붙이고 거짓이면 떼요. if 로 add 와 remove 를 나눠 적던 네 줄이 한 줄이 돼요.',
    pro: '둘째 칸을 주면 뒤집지 않아요. 참인데 이미 붙어 있거나 거짓인데 이미 없으면 그대로라서, 몇 번을 불러도 결과가 같아요. 조건은 참 · 거짓으로 바꿔 봐요. 그래서 0, 빈 문자열, null 은 떼기예요. 그런데 undefined 는 둘째 칸을 안 준 것으로 쳐서, 부를 때마다 뒤집혀요. 부른 뒤에 그 class 가 있는지를 참 · 거짓으로 돌려줘요.',
    tips: [
      "toggle('hot', day.hot) 에서 hot 이 빠진 자료가 오면 부를 때마다 켜졌다 꺼졌다 해요. Boolean(day.hot) 으로 바꿔 넣어요.",
      '화면의 상태는 변수 하나에 두고 toggle(이름, 상태) 를 불러요. 누른 수를 세는 뒤집기보다 어긋날 일이 적어요.',
      "hidden 이나 disabled 같은 속성에는 el.toggleAttribute('disabled', 조건) 이 같은 일을 해요.",
    ],
    sig: 'el.classList.toggle(name, force)', params: [['name', 'class 이름 하나'], ['force', '참이면 붙이고 거짓이면 떼요. 안 적으면 뒤집어요']], ret: '부른 뒤에 그 class 가 있으면 true, 없으면 false',
    html: `<div>
  <p>31도</p>
</div>
<label for="temp">기온</label>
<input id="temp" type="range" min="0" max="40" value="31">`,
    css: `p {
  padding: 20px;
  border-radius: 12px;
  background-color: #dbe1ff;
  color: #1d2230;
}
p.hot { background-color: #ffd65a; }`,
    code: `const day = document.querySelector('p');
const temp = document.querySelector('#temp');

day.classList.toggle('hot', temp.valueAsNumber >= 30);

temp.addEventListener('input', () => {
  const now = temp.valueAsNumber;
  const hot = day.classList.toggle('hot', now >= 30);
  day.textContent = \`\${now}도\`;
  console.log(now, hot);
});`,
    see: ['class-list', 'class-list-replace', 'vs-style-class', 'truthy-falsy', 'make-theme-toggle', 'css:sel-class'],
    kw: 'class 조건부 추가 삭제 토글 둘째 인자 force 참이면 추가 if 없이 클래스 켜기 끄기 활성화 active toggleAttribute 버튼누르면색바뀌게 클릭하면숨기기',
    mdn: 'Web/API/DOMTokenList/toggle',
  },
  {
    id: 'class-list-replace', name: 'classList.replace()', ko: 'class 갈아 끼우기', cat: 'dom', lv: 2, kind: 'method', tok: [],
    easy: '붙어 있는 class 하나를 다른 이름으로 바꿔요. 맑음, 비, 눈처럼 여럿 가운데 하나만 붙어 있어야 할 때 떼고 붙이기를 한 번에 해요.',
    pro: '바꿨으면 true 를, 옛 이름이 없어서 아무것도 하지 않았으면 false 를 돌려줘요. 옛 이름이 없다고 새 이름을 붙여 주지는 않아요. 새 이름은 옛 이름이 있던 자리에 들어가고, 이미 붙어 있던 이름이면 둘이 되지 않고 하나만 남아요. 빈 글을 주면 SyntaxError, 띄어쓰기가 든 이름을 주면 InvalidCharacterError 예요.',
    tips: [
      '지금 무엇이 붙어 있는지 모르면 쓸 수 없어요. 상태를 변수에 담아 두고, 바꿀 때 그 값을 옛 이름으로 넘겨요.',
      '이름이 어긋나도 오류가 안 나서 눈치채기 어려워요. 안 바뀌면 돌려준 값이 false 인지부터 봐요.',
      '여럿 가운데 하나인 상태는 data-sky="rainy" 처럼 속성 하나로 두면 더 쉬워요. 옛 값을 몰라도 새 값만 적으면 돼요.',
    ],
    sig: 'el.classList.replace(old, next)', params: [['old', '뺄 이름'], ['next', '그 자리에 넣을 이름']], ret: '바꿨으면 true, 옛 이름이 없으면 false',
    html: `<div>
  <p class="sunny">제주 비</p>
</div>
<button>날씨 바꾸기</button>`,
    css: `p {
  padding: 16px 20px;
  border-radius: 12px;
  color: #1d2230;
}
.sunny { background-color: #ffd65a; }
.rainy { background-color: #b3bce8; }
.snowy { background-color: #e8edf5; }
button { min-height: 40px; }`,
    code: `const card = document.querySelector('p');
const words = { sunny: '맑음', rainy: '비', snowy: '눈' };
const skies = Object.keys(words);

card.classList.replace('sunny', 'rainy');
// sunny 는 이제 없어서 아무 일도 안 일어나요
console.log(card.classList.replace('sunny', 'snowy'));

let sky = 'rainy';
document.querySelector('button').addEventListener('click', () => {
  const next = skies[(skies.indexOf(sky) + 1) % skies.length];
  console.log(card.classList.replace(sky, next), card.className);
  card.textContent = \`제주 \${words[next]}\`;
  sky = next;
});`,
    see: ['class-list', 'class-list-toggle', 'dataset', 'get-attribute', 'vs-style-class', 'css:sel-attr'],
    kw: 'class 교체 바꾸기 변경 클래스 이름 바꾸기 remove add 한번에 상태 클래스 테마 바꾸기 className 치환',
    mdn: 'Web/API/DOMTokenList/replace',
  },
  {
    id: 'get-computed-pseudo', name: "getComputedStyle(el, '::before').content", ko: '가상 요소의 값 읽기', cat: 'dom', lv: 3, kind: 'func', tok: ['getComputedStyle'],
    easy: '::before 나 ::after 처럼 HTML 에는 없는 가상 요소에 적용된 CSS 값을 읽어요. 둘째 칸에 가상 요소의 이름을 글로 적어요.',
    pro: "가상 요소는 querySelector 로 찾을 수 없어서 주인 요소와 이름을 함께 넘겨요. content 는 따옴표까지 든 글로 와요. CSS 에 content: '비' 라고 적었으면 '\"비\"' 예요. 가상 요소를 안 만들었으면 content 는 'none' 인데, 색이나 글자 크기는 그때도 주인 요소에서 물려받은 값이 나와요. attr() 은 바뀐 글로 오고 counter() 는 적은 그대로 와서, 화면에 보이는 번호는 알 수 없어요.",
    tips: [
      "콜론을 빼고 'before' 로 적으면 사파리와 파이어폭스는 주인 요소의 값을 줘요. 오류가 없어서 틀린 줄 모르기 쉬워요.",
      '가상 요소를 JS 로 바로 고칠 수는 없어요. CSS 에 content: var(--sky) 를 적어 두고 그 변수를 setProperty 로 바꿔요.',
      "'::after', '::marker', '::placeholder' 도 돼요. 없는 이름을 주면 값이 모두 빈 문자열이에요.",
    ],
    sig: 'getComputedStyle(el, pseudo)', params: [['el', '가상 요소의 주인'], ['pseudo', "'::before' 처럼 콜론 둘을 붙인 이름"]], ret: '읽기만 되는 스타일. 가상 요소의 값이 들어 있어요',
    html: `<p>제주 여행</p>
<button>날씨 바꾸기</button>
<output></output>`,
    css: `p { font-size: 22px; }
p::before {
  content: '비 ';
  color: #3451c6;
}
p.sunny::before {
  content: '맑음 ';
  color: #b3400a;
}
button { min-height: 40px; }`,
    code: `const trip = document.querySelector('p');
const say = document.querySelector('output');

say.textContent = getComputedStyle(trip, '::before').content;

document.querySelector('button').addEventListener('click', () => {
  trip.classList.toggle('sunny');
  const before = getComputedStyle(trip, '::before');
  say.textContent = before.content;
  console.log(before.content, before.color);
});`,
    see: ['get-computed-style', 'style-set-property', 'css:before', 'css:content', 'css:marker'],
    kw: 'before after 자바스크립트로 읽기 가상요소 content 값 가져오기 의사 요소 pseudo element js 선택 안됨 before 바꾸기',
    mdn: 'Web/API/Window/getComputedStyle',
  },
  {
    id: 'replace-children', name: 'el.replaceChildren()', ko: '안의 것 모두 바꾸기', cat: 'dom', lv: 2, kind: 'method', since: 2020,
    easy: '요소 안에 있던 것을 모두 빼고 새것을 넣어요. 새로 받은 목록을 다시 그릴 때 한 줄이면 되고, 빈칸으로 부르면 깨끗이 비워요.',
    pro: '요소와 글자를 몇 개든 넘겨요. 글자는 글자 그대로 들어가서, 사용자가 적은 <b> 가 태그로 살아나지 않아요. 이미 안에 있던 자식을 넘기면 같은 요소가 남아서 걸어 둔 리스너도 그대로예요. 그래도 뺐다가 다시 넣는 것이라 초점과 CSS 움직임은 끊겨요. select 에 부르면 새 목록의 첫 항목이 골라져요. 자기를 감싼 요소를 넘기면 HierarchyRequestError 예요.',
    tips: [
      '배열을 그냥 넘기면 [object HTMLLIElement] 라는 글자가 들어가요. replaceChildren(...items) 로 펼쳐서 넘겨요.',
      '한 줄만 바뀌었는데 목록을 모두 다시 그리면, 적던 칸의 초점이 풀려요. 바뀐 요소만 고쳐요.',
      "비울 때 innerHTML = '' 대신 써요. 다시 채울 때도 append() 를 따로 부르지 않아도 돼요.",
    ],
    sig: 'el.replaceChildren(...nodes)', params: [['nodes', '새로 넣을 요소나 글자. 안 주면 비우기만 해요']], ret: '없음',
    html: `<ul id="bag">
  <li>우산</li>
  <li>모자</li>
</ul>
<button data-trip="바다">바다로 가요</button>
<button data-trip="산">산으로 가요</button>`,
    css: 'button { min-height: 40px; }',
    code: `const bag = document.querySelector('#bag');
const packs = { 바다: ['수건', '물병', '모자'], 산: ['지도', '충전기'] };

function items(words) {
  return words.map((word) => {
    const item = document.createElement('li');
    item.textContent = word;
    return item;
  });
}

bag.replaceChildren(...items(packs.산));

for (const button of document.querySelectorAll('button')) {
  button.addEventListener('click', () => {
    bag.replaceChildren(...items(packs[button.dataset.trip]));
    console.log(button.dataset.trip, bag.children.length);
  });
}`,
    see: ['append', 'replace-with', 'inner-html', 'move-before', 'document-fragment', 'op-spread'],
    kw: '자식 모두 지우기 목록 비우기 다시 그리기 초기화 innerHTML 비우기 자식 요소 전체 교체 한번에 바꾸기 리스트 새로 그리기 렌더링',
    mdn: 'Web/API/Element/replaceChildren',
  },
  {
    id: 'svg-total-length', name: 'getTotalLength() · getPointAtLength()', ko: '선의 길이와 자리', cat: 'dom', lv: 3, kind: 'method',
    easy: 'SVG 의 선이 처음부터 끝까지 얼마나 긴지 재고, 시작점에서 그만큼 갔을 때의 자리도 알려 줘요. 길을 따라 버스를 옮기거나 선이 그려지는 움직임을 만들 때 써요.',
    pro: 'path 뿐 아니라 line, circle, rect, polyline 에도 있어요. 단위는 화면의 픽셀이 아니라 그 SVG 의 좌표예요. 그림을 두 배로 키우거나 transform 을 줘도 값이 같아요. getPointAtLength(거리) 는 x 와 y 를 주고, 0 보다 작거나 전체보다 큰 거리는 양 끝으로 맞춰요. pathLength 속성을 적어도 진짜 길이를 줘요. 곡선은 어림한 값이라 브라우저마다 소수점 아래가 달라요.',
    tips: [
      '선이 그려지는 움직임만 만들 거면 재지 않아도 돼요. pathLength="1" 을 적고 CSS 의 stroke-dasharray: 1 로 해요.',
      '요소를 길 따라 옮기기만 할 때도 CSS 의 offset-path 로 충분해요. 자리의 숫자가 필요할 때 이것을 써요.',
      '마우스와 가까운 점을 찾을 때는 길이를 잘게 나눠 점마다 거리를 견줘요.',
    ],
    sig: 'path.getTotalLength()', ret: 'SVG 단위로 잰 길이',
    html: `<svg viewBox="0 0 160 100" width="280" role="img"
  aria-label="서울에서 부산까지 가는 길">
  <path d="M20 20 H120 V80" />
  <circle id="bus" r="8" />
</svg>
<p>
  <label for="gone">간 거리</label>
  <input id="gone" type="range" min="0" value="70">
</p>`,
    css: `path {
  fill: none;
  stroke: #b3bce8;
  stroke-width: 8;
}
#bus { fill: #b3400a; }`,
    code: `const road = document.querySelector('path');
const bus = document.querySelector('#bus');
const gone = document.querySelector('#gone');

const total = road.getTotalLength();
gone.max = total;

function move() {
  const spot = road.getPointAtLength(gone.valueAsNumber);
  bus.setAttribute('cx', spot.x);
  bus.setAttribute('cy', spot.y);
  console.log(\`\${gone.value} / \${total}\`, spot.x, spot.y);
}

gone.addEventListener('input', move);
move();`,
    see: ['svg-element', 'svg-bbox', 'html:svg-path', 'html:svg-pathlength', 'css:stroke-dasharray', 'css:offset-path'],
    kw: 'svg 선 길이 path 길이 재기 stroke-dashoffset 그려지는 애니메이션 라인 드로잉 경로 따라 이동 좌표 구하기 길찾기 선',
    mdn: 'Web/API/SVGGeometryElement/getTotalLength',
  },
  {
    id: 'svg-bbox', name: 'el.getBBox()', ko: '그림을 감싸는 네모', cat: 'dom', lv: 3, kind: 'method',
    easy: 'SVG 의 도형이나 글자를 꼭 맞게 감싸는 네모의 자리와 크기를 알려 줘요. 글자 뒤에 바탕을 깔거나, 그림을 빈 곳 없이 맞출 때 써요.',
    pro: '돌려준 것에는 x, y, width, height 가 있어요. 그 요소를 그린 SVG 좌표로 재서, 그림을 얼마나 크게 보여 주는지나 transform 으로 돌린 것은 들어가지 않아요. 선의 두께와 그림자도 빼고 도형만 재요. g 에 부르면 안에 든 것을 모두 감싼 네모예요. 화면에서 보이는 자리와 크기는 getBoundingClientRect() 로 재요.',
    tips: [
      '글자의 네모는 글꼴에 따라 달라요. 웹 글꼴을 쓰면 document.fonts.ready 를 기다린 다음에 재요.',
      'display: none 으로 숨긴 그림은 크기가 0 으로 나오는 브라우저가 있어요. 보이게 한 뒤에 재요.',
      '선이 굵으면 네모 밖으로 반쯤 삐져나와요. 바탕을 깔 때는 선 두께의 절반보다 넉넉히 띄워요.',
    ],
    sig: 'el.getBBox()', ret: '{ x: 91.5, y: 32, width: 97, height: 31 } 같은 네모',
    html: `<svg viewBox="0 0 280 90" width="280" role="img" aria-label="여행 이름표">
  <rect id="back" rx="10" />
  <text id="word" x="140" y="56">제주 여행</text>
</svg>
<p>
  <label for="input">이름표의 글</label>
  <input id="input" value="제주 여행">
</p>`,
    css: `#word {
  font-size: 26px;
  font-weight: 700;
  text-anchor: middle;
  fill: #1d2230;
}
#back { fill: #ffd65a; }`,
    code: `const word = document.querySelector('#word');
const back = document.querySelector('#back');
const input = document.querySelector('#input');
const gap = 12;

function fit() {
  const box = word.getBBox();
  back.setAttribute('x', box.x - gap);
  back.setAttribute('y', box.y - gap / 2);
  back.setAttribute('width', box.width + gap * 2);
  back.setAttribute('height', box.height + gap);
  console.log(Math.round(box.width), Math.round(box.height));
}

input.addEventListener('input', () => {
  word.textContent = input.value;
  fit();
});
fit();`,
    see: ['svg-element', 'svg-total-length', 'get-bounding-client-rect', 'html:svg-text', 'html:svg-viewbox', 'html:svg-g'],
    kw: 'svg 크기 재기 바운딩 박스 bounding box 글자 너비 svg 텍스트 배경 viewBox 맞추기 여백 없애기 요소 크기 도형 위치',
    mdn: 'Web/API/SVGGraphicsElement/getBBox',
  },
  {
    id: 'scroll-by', name: 'scrollBy()', ko: '지금 자리에서 더 가기', cat: 'dom', lv: 2, kind: 'method',
    easy: '지금 스크롤 자리에서 적은 만큼 더 굴려요. 사진 줄의 ‘다음’ 단추처럼, 지금 어디에 있든 한 칸씩 넘길 때 써요.',
    pro: 'scrollTo 는 가야 할 자리를, scrollBy 는 얼마만큼 더 갈지를 받아요. 음수면 거꾸로 가고, 끝을 넘는 값은 끝에서 멈춰요. scrollBy(x, y) 처럼 수 둘로 주거나 { left, top, behavior } 로 줘요. 창 전체는 window.scrollBy(), 상자 하나는 그 요소에 불러요. 크롬은 150(2026년 6월)부터 스크롤이 끝나면 풀리는 프로미스를 돌려줘요. 사파리와 파이어폭스는 아직 아무것도 돌려주지 않아요.',
    tips: [
      'scrollBy(100) 처럼 수를 하나만 주면 오류예요. 아래로 가려면 scrollBy(0, 100) 이나 { top: 100 } 으로 적어요.',
      '부드럽게 가는 중에 단추를 또 누르면 가던 자리에서 다시 세서 두 칸을 다 못 가요. 몇째 칸인지 세어 두고 scrollTo 로 옮겨요.',
      "크롬과 사파리의 behavior: 'smooth' 는 움직임을 줄여 달라고 해 둔 사람에게도 움직여요. prefers-reduced-motion 을 보고 'auto' 로 바꿔 줘요.",
    ],
    sig: 'el.scrollBy(x, y)', params: [['x', '오른쪽으로 더 갈 거리. 음수면 왼쪽'], ['y', '아래로 더 갈 거리. 음수면 위']], ret: '없음. 지금 자리에서 오른쪽으로 170 을 더 가요',
    html: `<div id="strip" tabindex="0" role="region" aria-label="여행 사진">
  <div>서울</div>
  <div>부산</div>
  <div>제주</div>
  <div>강릉</div>
  <div>전주</div>
</div>
<p>
  <button id="back">이전</button>
  <button id="next">다음</button>
</p>`,
    css: `#strip {
  display: flex;
  gap: 10px;
  overflow-x: auto;
}
#strip div {
  flex: none;
  width: 160px;
  border-radius: 12px;
  background-color: #dbe1ff;
  color: #1d2230;
  line-height: 90px;
  text-align: center;
}
button { min-height: 40px; }`,
    code: `const strip = document.querySelector('#strip');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const behavior = calm ? 'auto' : 'smooth';

document.querySelector('#next').addEventListener('click', () => {
  strip.scrollBy({ left: 170, behavior });
});
document.querySelector('#back').addEventListener('click', () => {
  strip.scrollBy({ left: -170, behavior });
});

strip.addEventListener('scrollend', () => {
  console.log(Math.round(strip.scrollLeft));
});`,
    see: ['scroll-to', 'scroll-top', 'scroll-into-view', 'event-scrollend', 'make-carousel', 'css:scroll-behavior'],
    kw: '스크롤 이동 한 칸씩 가로 스크롤 버튼 다음 이전 넘기기 캐러셀 화살표 상대 이동 scrollby 부드럽게 카드 넘기기',
    mdn: 'Web/API/Element/scrollBy',
  },
  {
    id: 'scroll-size', name: 'scrollWidth · scrollHeight', ko: '넘친 글 알아내기', cat: 'dom', lv: 2, kind: 'prop',
    easy: '가려진 내용까지 모두 펼쳤을 때의 크기예요. 보이는 크기(clientHeight)보다 크면 글이 넘친 거라서, 그때만 ‘더 보기’ 단추를 보여 줄 수 있어요.',
    pro: '정수로 반올림해서, 꼭 맞는 상자인데도 1 픽셀 크게 나올 때가 있어요. 그래서 넘쳤는지는 scrollHeight > clientHeight + 1 로 물어요. 말줄임표(…)로 한 줄에 자른 글은 너비(scrollWidth)로, 여러 줄로 자른 글은 높이로 봐요. overflow 가 visible 이라 글이 상자 밖으로 삐져나와도 넘친 만큼 크게 나와요. 왼쪽이나 위로 나간 것은 세지 않아요.',
    tips: [
      '창 너비가 바뀌거나 글꼴이 늦게 오면 줄 수가 달라져요. 너비는 ResizeObserver 로 살피고, 글꼴은 document.fonts.ready 를 기다려서 다시 재요.',
      '숨긴(display: none) 상자는 0 이 나와요. 펼친 다음에 재요.',
      '글이 여럿이면 먼저 모두 재고, 단추는 그 뒤에 한꺼번에 붙여요. 번갈아 하면 그때마다 자리를 다시 셈해서 느려져요.',
    ],
    ret: '가려진 곳까지 잰 픽셀 정수',
    html: `<p>제주는 오후부터 비가 와요. 우산을 챙겨요.</p>
<button id="more" hidden>더 보기</button>
<button id="less">글 줄이기</button>`,
    css: `p {
  width: 180px;
  height: 24px;
  overflow: hidden;
  border: 1px solid #b3bce8;
  line-height: 24px;
}
button { min-height: 40px; }`,
    code: `const memo = document.querySelector('p');
const more = document.querySelector('#more');
console.log(memo.clientHeight, memo.scrollHeight);

function check() {
  const over = memo.scrollHeight > memo.clientHeight + 1;
  more.hidden = !over;
  console.log('넘쳤나요?', over);
}

more.addEventListener('click', () => {
  memo.style.height = \`\${memo.scrollHeight}px\`;
  check();
});
document.querySelector('#less').addEventListener('click', () => {
  memo.textContent = '제주는 비가 와요.';
  memo.style.height = '';
  check();
});
check();`,
    see: ['element-size', 'vs-offset-client-scroll', 'scroll-top', 'resize-observer', 'css:line-clamp', 'css:text-overflow'],
    kw: '넘침 감지 글 잘렸는지 확인 말줄임 됐는지 더보기 버튼 조건 overflow 여부 스크롤 생겼는지 텍스트 넘침 확인 접기 펼치기',
    mdn: 'Web/API/Element/scrollHeight',
  },
  {
    id: 'dialog-return-value', name: 'dialog.close() · returnValue', ko: '닫을 때 남긴 답', cat: 'dom', lv: 2, kind: 'method', since: 2022, tok: ['returnValue'],
    easy: "dialog 를 닫으면서 답을 하나 남겨요. close('제주') 로 닫으면 그 글이 returnValue 에 남아서, 무엇을 골랐는지 닫힌 뒤에 알 수 있어요.",
    pro: 'returnValue 는 늘 문자열이고 처음에는 비어 있어요. method="dialog" 인 폼 안의 단추로 닫으면 그 단추의 value 가 들어가요. 값을 안 주고 닫으면 전에 남긴 답이 그대로 있어요. Esc 로 닫을 때는 갈려요. 크롬은 비우고, 사파리와 파이어폭스는 옛 답을 남겨요. 이미 닫힌 dialog 에 close(값) 을 불러도 답은 안 바뀌어요. 답은 닫힌 뒤에 오는 close 이벤트에서 읽어요.',
    tips: [
      "열기 바로 전에 returnValue = '' 로 비워 둬요. 그냥 닫은 것과 지난번에 고른 답이 섞이지 않아요.",
      'value 를 안 적은 단추로 닫으면 파이어폭스는 답을 비우고 크롬과 사파리는 옛 답을 남겨요. 단추마다 value 를 적어요.',
      "글로만 남아서 5 를 넣어도 '5' 예요. 답이 여러 개면 폼의 값을 FormData 로 읽어요.",
    ],
    sig: 'dialog.close(answer)', params: [['answer', '남길 답. 안 주면 옛 답이 그대로예요']], ret: "없음. dialog.returnValue 가 '제주' 가 돼요",
    html: `<p id="say">아직 안 골랐어요.</p>
<button id="ask">어디로 갈까요?</button>
<dialog id="pick" aria-label="갈 곳 고르기">
  <form method="dialog">
    <p>가고 싶은 곳을 골라요.</p>
    <button value="서울">서울</button>
    <button value="부산">부산</button>
    <button type="button" id="lucky">아무 데나</button>
  </form>
</dialog>`,
    css: 'button { min-height: 40px; }',
    code: `const pick = document.querySelector('#pick');
const say = document.querySelector('#say');

document.querySelector('#ask').addEventListener('click', () => {
  pick.returnValue = '';
  pick.showModal();
});
document.querySelector('#lucky').addEventListener('click', () => {
  pick.close('제주');
});

pick.addEventListener('close', () => {
  const city = pick.returnValue;
  say.textContent = city ? \`고른 곳: \${city}\` : '안 고르고 닫았어요.';
  console.log('returnValue:', city);
});`,
    see: ['dialog-show-modal', 'event-dialog-close', 'html:dialog', 'html:attr-method', 'make-confirm', 'form-data'],
    kw: '모달 결과 받기 확인 취소 구분 다이얼로그 값 돌려받기 어떤 버튼 눌렀는지 method dialog 닫기 반환값 confirm 대신',
    mdn: 'Web/API/HTMLDialogElement/returnValue',
  },
  {
    id: 'get-client-rects', name: 'el.getClientRects()', ko: '줄마다 잰 네모', cat: 'dom', lv: 3, kind: 'method',
    easy: '여러 줄에 걸친 글은 줄마다 네모를 하나씩 줘요. getBoundingClientRect 는 줄 전체를 감싼 큰 네모 하나만 줘서, 줄마다 밑줄을 긋거나 줄 수를 셀 때는 이것을 써요.',
    pro: 'span 이나 a 같은 인라인 요소가 줄을 바꾸면 네모가 늘어요. 크롬은 안에 태그가 있으면 한 줄도 여러 네모로 나눠요. p 나 div 같은 블록 요소는 몇 줄이어도 하나예요. 돌려주는 것은 DOMRectList 라서, map 같은 배열 메서드를 쓰려면 [...목록] 으로 펼쳐요. 화면 기준 좌표라 스크롤하면 값이 달라지고, display: none 이면 빈 목록이에요.',
    tips: [
      '태그로 감싸지 않은 글의 줄은 Range 로 그 글을 담고 range.getClientRects() 로 재요. 안쪽 태그마다 네모가 따로 나올 수 있어요.',
      '줄이 꺾인 링크에 말풍선을 띄울 때 큰 네모의 가운데를 쓰면 글이 없는 곳을 가리켜요. 첫 네모나 마우스가 있는 네모에 맞춰요.',
      '창 너비가 바뀌면 줄이 다시 꺾여요. 그은 선도 그때 다시 그려요.',
    ],
    sig: 'el.getClientRects()', ret: '줄마다 하나씩 든 DOMRect 목록',
    html: `<p>내일은 <b>제주에 비가 오니 우산을 챙겨요</b>. 좋은 여행이에요.</p>`,
    css: `p {
  position: relative;
  width: 110px;
  font-size: 16px;
  line-height: 2;
}
b { font-weight: normal; }
.line {
  position: absolute;
  height: 5px;
  border-radius: 3px;
  background-color: #ff8a3d;
}`,
    code: `const memo = document.querySelector('p');
const note = document.querySelector('b');
const rects = [...note.getClientRects()];
console.log('줄 수:', rects.length);
console.log('큰 네모:', note.getBoundingClientRect().width);

const base = memo.getBoundingClientRect();
for (const rect of rects) {
  const line = document.createElement('span');
  line.className = 'line';
  line.style.left = \`\${rect.left - base.left}px\`;
  line.style.top = \`\${rect.bottom - base.top}px\`;
  line.style.width = \`\${rect.width}px\`;
  memo.append(line);
  console.log(Math.round(rect.width));
}`,
    see: ['get-bounding-client-rect', 'range-object', 'op-spread', 'resize-observer', 'css:box-decoration-break', 'css:display-inline'],
    kw: '줄 수 세기 몇 줄인지 텍스트 줄 개수 여러 줄 링크 위치 인라인 요소 좌표 밑줄 형광펜 줄마다 말풍선 위치 DOMRectList',
    mdn: 'Web/API/Element/getClientRects',
  },
  {
    id: 'style-set-property', name: 'style.setProperty()', ko: 'CSS 변수 값 넣기', cat: 'dom', lv: 2, kind: 'method', tok: ['removeProperty'],
    easy: "요소에 CSS 변수의 값을 넣어요. --sky 같은 이름은 el.style 에 점으로 적을 수 없어서 el.style.setProperty('--sky', '#3451c6') 처럼 적어요.",
    pro: "CSS 에 적는 이름 그대로 줄표로 이어 적어요. backgroundColor 는 조용히 무시되고 background-color 여야 들어가요. 변수는 대소문자를 가려서 --sky 와 --Sky 가 서로 달라요. !important 는 셋째 칸에 'important' 로 줘요. 값에 함께 적으면 통째로 무시돼요. 넣은 변수는 그 요소의 자식까지 물려받아요. 그래서 페이지 전체의 색은 document.documentElement 에 넣어요.",
    tips: [
      "길이에는 단위를 붙여요. setProperty('width', 100) 은 아무 일도 안 해요. 변수만은 수를 그대로 넣어도 돼요.",
      '빼려면 removeProperty(이름) 이나 빈 문자열을 넣어요. 그러면 CSS 에 적어 둔 값으로 돌아가요.',
      '마우스나 스크롤 자리를 변수에 담아 두면, 무엇을 얼마나 움직일지는 CSS 가 정해요. JS 는 수만 바꿔요.',
    ],
    sig: 'el.style.setProperty(name, value, priority)', params: [['name', "'--hue' 나 'background-color'"], ['value', 'CSS 값을 글로'], ['priority', "'important' 를 붙일 때만 적어요"]], ret: '없음',
    html: `<div>
  <p>하늘</p>
</div>
<label for="hue">색</label>
<input id="hue" type="range" min="0" max="360" value="210">`,
    css: `p {
  padding: 28px;
  border-radius: 12px;
  background-color: hsl(var(--hue, 0) 90% 88%);
  color: #1d2230;
  text-align: center;
}`,
    code: `const sky = document.querySelector('p');
const hue = document.querySelector('#hue');

sky.style.setProperty('--hue', hue.value);
console.log(sky.getAttribute('style'));

hue.addEventListener('input', () => {
  sky.style.setProperty('--hue', hue.value);
  console.log(getComputedStyle(sky).backgroundColor);
});`,
    see: ['style', 'get-computed-style', 'css-register-property', 'css:idea-custom-property', 'css:fn-var', 'make-theme-toggle', 'get-computed-pseudo'],
    kw: 'css 변수 자바스크립트로 바꾸기 사용자 정의 속성 커스텀 프로퍼티 var 변경 important 붙이기 테마 색 변경 setProperty 안됨',
    mdn: 'Web/API/CSSStyleDeclaration/setProperty',
  },
  {
    id: 'input-files', name: 'input.files', ko: '고른 파일들', cat: 'dom', lv: 2, kind: 'prop', tok: [],
    easy: '파일 칸에서 고른 파일들이 들어 있어요. 보내기 전에 이름과 크기를 보여 주거나, 고른 사진을 미리 보여 줄 때 읽어요.',
    pro: '값은 FileList 이고 하나마다 File 이 들어 있어요. File 에서는 name, size(바이트), type, lastModified 를 읽어요. 아무것도 안 골랐으면 length 가 0 이고, 파일 칸이 아닌 칸에서는 null 이에요. input.value 로는 진짜 경로를 알 수 없어요. 운영체제와 상관없이 C:\\fakepath\\이름 이 와요. 끌어다 놓은 파일은 input.files = event.dataTransfer.files 로 넣을 수 있고, 이때 change 는 안 일어나요.',
    tips: [
      "크롬과 사파리에서는 같은 파일을 다시 고르면 change 가 안 와요. 다 읽은 뒤 input.value = '' 로 비워 두면 다시 와요.",
      '하나씩 뺄 수는 없어요. 새 DataTransfer 에 남길 파일만 items.add() 로 담아서 그 files 를 넣어요.',
      'type 은 이름의 확장자로 정하고, 모르는 확장자면 비어 있어요. 진짜로 그림인지는 서버에서 다시 확인해요.',
    ],
    ret: '고른 파일 목록. 하나마다 name, size, type 이 있어요',
    html: `<label for="photo">여행 사진</label>
<input id="photo" type="file" accept="image/*" multiple>
<ul id="list">
  <li>아직 고른 사진이 없어요.</li>
</ul>`,
    css: `#photo {
  display: block;
  min-height: 40px;
}
#list img {
  width: 48px;
  height: 48px;
  object-fit: cover;
  vertical-align: middle;
}`,
    code: `const photo = document.querySelector('#photo');
const list = document.querySelector('#list');

photo.addEventListener('change', () => {
  const rows = [...photo.files].map((file) => {
    const row = document.createElement('li');
    const small = new Image();
    small.src = URL.createObjectURL(file);
    small.alt = '';
    small.onload = () => URL.revokeObjectURL(small.src);
    row.append(small, \` \${file.name}, \${file.size}바이트\`);
    return row;
  });
  list.replaceChildren(...rows);
  console.log(photo.files.length, photo.value);
});`,
    see: ['blob-file', 'file-reader', 'event-drop-files', 'image-constructor', 'make-file-drop', 'html:input-file'],
    kw: '파일 선택 읽기 업로드 전에 미리보기 이미지 미리보기 파일 이름 파일 크기 확인 fakepath 경로 FileList 여러 개 파일 input type file',
    mdn: 'Web/API/HTMLInputElement/files',
  },
  {
    id: 'input-step-up', name: 'stepUp() · stepDown()', ko: '한 칸 올리고 내리기', cat: 'dom', lv: 2, kind: 'method',
    easy: '숫자나 날짜 칸의 값을 step 만큼 올리거나 내려요. 더하기와 빼기 단추를 만들 때, 글자를 숫자로 바꿔 더하는 일을 대신해 줘요.',
    pro: 'number, range 와 date, month, time 처럼 날짜나 시각을 적는 칸에 있어요. 다른 칸이나 step="any" 인 칸에 부르면 InvalidStateError 예요. 넣는 수는 몇 칸인지예요. step 이 10 인 칸에 stepUp(3) 을 부르면 30 이 올라요. min 과 max 를 넘지 않고, 간격에 안 맞는 값에서는 맞는 다음 값으로 가요. 빈칸은 0 에서 시작한 것으로 쳐요.',
    tips: [
      '부르기만 해서는 input 도 change 도 안 일어나요. 합계처럼 따라 바뀔 것은 부른 다음 줄에서 직접 고쳐요.',
      'date 칸에 stepUp(7) 을 부르면 일주일 뒤예요. 달과 해가 넘어가는 것도 맞춰 줘요.',
      '폼 안의 더하기 단추에는 type="button" 을 적어요. 안 적으면 누를 때마다 폼이 보내져요.',
    ],
    sig: 'input.stepUp(count)', params: [['count', '몇 칸 올릴지. 안 적으면 1']], ret: '없음. 2 이던 값이 3 이 돼요',
    html: `<p id="stay">
  <button type="button" id="less" aria-label="하루 줄이기">−</button>
  <input id="nights" type="number" value="2" min="1" max="7"
    aria-label="며칠 묵을까요">
  <button type="button" id="more" aria-label="하루 늘리기">+</button>
</p>
<p id="say"></p>`,
    css: `#stay {
  display: flex;
  gap: 8px;
}
#nights {
  width: 64px;
  font: inherit;
  text-align: center;
}
button {
  width: 40px;
  height: 40px;
  font-size: 20px;
}`,
    code: `const nights = document.querySelector('#nights');
const say = document.querySelector('#say');

function show() {
  const n = Number(nights.value);
  say.textContent = \`\${n}박 \${n + 1}일\`;
  console.log(nights.value);
}

document.querySelector('#more').addEventListener('click', () => {
  nights.stepUp();
  show();
});
document.querySelector('#less').addEventListener('click', () => {
  nights.stepDown();
  show();
});
nights.addEventListener('input', show);
show();`,
    see: ['value-as-number', 'input-value', 'constraint-validation', 'html:input-number', 'html:attr-step', 'make-counter'],
    kw: '수량 증가 감소 플러스 마이너스 버튼 숫자 올리기 내리기 수량 조절 number 화살표 날짜 하루 더하기 인원 수 선택',
    mdn: 'Web/API/HTMLInputElement/stepUp',
  },
  {
    id: 'input-labels', name: 'input.labels · label.control', ko: '칸과 이름표의 짝', cat: 'dom', lv: 3, kind: 'prop', tok: ['labels'],
    easy: '칸에서 그 이름표를, 이름표에서 그 칸을 찾아요. 오류 글에 ‘도시 칸이 비었어요’ 처럼 이름표의 글을 그대로 쓸 때 좋아요.',
    pro: 'input, select, textarea, button, output, meter, progress 에 있어요. labels 는 살아 있는 NodeList 이고, for 로 이은 것과 안에 감싼 것을 문서 차례로 담아요. type="hidden" 인 칸만은 null 이에요. 거꾸로 label.control 은 그 이름표를 눌렀을 때 초점이 갈 칸이에요. 이어진 것이 없으면 null 이라서, 이름표가 제대로 이어졌는지 살필 때 좋아요. htmlFor 는 for 에 적은 글일 뿐이라 감싼 이름표에서는 비어 있어요.',
    tips: [
      'aria-label 로만 이름을 준 칸은 labels 가 비어 있어요. labels[0]?.textContent 로 읽고, 없을 때 쓸 말도 정해 둬요.',
      '이름표 글에 ‘(필수)’ 같은 말이 있으면 함께 따라와요. 꺼내 쓸 글만 span 으로 감싸 두면 골라 읽기 쉬워요.',
      '이름표 없는 칸을 한꺼번에 찾으려면 폼의 elements 를 돌면서 labels?.length 가 0 인 것을 골라요.',
    ],
    ret: 'label 이 든 NodeList. 없으면 비어 있어요',
    html: `<form id="trip" novalidate>
  <p>
    <label for="city">도시</label>
    <input id="city" required>
  </p>
  <p>
    <label>떠나는 날 <input type="date" required></label>
  </p>
  <button>확인</button>
</form>
<p id="say">빈칸으로 두고 확인을 눌러 보세요.</p>`,
    css: 'input, button { min-height: 40px; }',
    code: `const trip = document.querySelector('#trip');
const city = document.querySelector('#city');
const say = document.querySelector('#say');
console.log(city.labels[0], city.labels[0].control === city);

trip.addEventListener('submit', (event) => {
  event.preventDefault();
  const empty = [...trip.elements].find((el) => !el.checkValidity());
  if (!empty) {
    say.textContent = '모두 적었어요.';
    return;
  }

  const name = empty.labels[0].textContent.trim();
  say.textContent = \`‘\${name}’ 칸이 비었어요.\`;
  empty.focus();
  console.log(name);
});`,
    see: ['form-elements', 'constraint-validation', 'closest', 'html:label', 'html:attr-for', 'html:why-label-dead'],
    kw: '라벨 찾기 이름표 글 가져오기 인풋의 라벨 label for 연결 확인 htmlFor 입력칸 이름 접근성 오류 메시지 라벨 텍스트',
    mdn: 'Web/API/HTMLInputElement/labels',
  },
  {
    id: 'form-reset', name: 'form.reset()', ko: '폼 되돌리기', cat: 'dom', lv: 2, kind: 'method', tok: [],
    easy: '폼의 모든 칸을 처음 값으로 한꺼번에 되돌려요. 비우는 것이 아니라 HTML 에 적어 둔 값으로 돌아가요.',
    pro: '처음 값은 HTML 의 value, checked, selected 속성이에요. JS 로는 defaultValue 와 defaultChecked 로 바꿔 둘 수 있어요. output 은 value 로 적은 글만 되돌아가고, textContent 로 적으면 그 글이 새 처음 값이 돼요. type="hidden" 칸에 넣은 값도 그대로 남아요. 부르면 reset 이벤트가 먼저 오고, 거기서 막으면 되돌리지 않아요. 칸마다의 input 과 change 는 일어나지 않아요.',
    tips: [
      '되돌린 뒤 합계처럼 따라 바뀔 글은 직접 다시 써요. reset 이벤트는 되돌리기 바로 전에 와서, 거기서 읽으면 옛 값이에요.',
      'name="reset" 인 칸이 있으면 form.reset 이 그 칸을 가리켜서 부를 수 없어요. 칸 이름을 다르게 지어요.',
      '저장한 뒤의 값을 새 처음 값으로 삼으려면 글 칸은 input.defaultValue = input.value 를, 체크 상자는 defaultChecked = checked 를 해 둬요.',
    ],
    sig: 'form.reset()', ret: '없음. 모든 칸이 처음 값으로 돌아가요',
    html: `<form id="trip">
  <p>
    <label for="city">도시</label>
    <input id="city" value="서울">
  </p>
  <p>
    <label><input id="rain" type="checkbox" checked> 우산</label>
  </p>
  <button type="button" id="back">처음으로</button>
</form>
<p id="say"></p>`,
    css: 'input, button { min-height: 40px; }',
    code: `const trip = document.querySelector('#trip');
const city = document.querySelector('#city');
const rain = document.querySelector('#rain');
const say = document.querySelector('#say');

function show() {
  say.textContent = \`\${city.value}, 우산 \${rain.checked ? '챙김' : '없음'}\`;
  console.log(city.value, rain.checked);
}

// 처음 값과 다르게 바꿔 둬요
city.value = '제주';
rain.checked = false;
show();

trip.addEventListener('input', show);
document.querySelector('#back').addEventListener('click', () => {
  trip.reset();
  show();
});`,
    see: ['event-reset', 'form-elements', 'input-value', 'form-data', 'form-request-submit', 'html:attr-value'],
    kw: '폼 초기화 입력칸 비우기 리셋 버튼 처음 값 defaultValue 기본값으로 되돌리기 전송 후 비우기 form reset is not a function',
    mdn: 'Web/API/HTMLFormElement/reset',
  },
  {
    id: 'document-ready-state', name: 'document.readyState', ko: '문서 읽기 상태', cat: 'dom', lv: 2, kind: 'prop',
    easy: '페이지를 어디까지 읽었는지 글로 알려 줘요. 읽는 중이면 loading, HTML 을 다 읽었으면 interactive, 그림까지 다 왔으면 complete 예요.',
    pro: '값이 바뀔 때마다 document 에 readystatechange 가 일어나요. interactive 가 되면 defer 스크립트가 돌고, 그다음에 DOMContentLoaded 가 와요. complete 가 된 바로 뒤에는 load 가 와요. body 끝에 둔 스크립트가 처음 읽으면 아직 loading 이고, defer 나 type="module" 이면 interactive 예요. 상태는 앞으로만 가요.',
    tips: [
      "늦게 불러온 스크립트에서는 DOMContentLoaded 가 이미 지나갔을 수 있어요. readyState 가 'loading' 일 때만 기다리고, 아니면 바로 시작해요.",
      'defer 나 type="module" 로 넣은 스크립트는 HTML 을 다 읽은 뒤에 돌아서 이것을 안 봐도 돼요.',
      '그림 하나나 영상 하나가 준비됐는지는 img.complete 와 video.readyState 로 따로 봐요.',
    ],
    ret: "'loading', 'interactive', 'complete' 가운데 하나",
    html: `<p>이 페이지가 지나온 상태예요.</p>
<ol id="log"></ol>
<img src="mountain.svg" alt="산" width="160" height="100">`,
    code: `const log = document.querySelector('#log');

function write(when) {
  const row = document.createElement('li');
  row.textContent = \`\${when}: \${document.readyState}\`;
  log.append(row);
  console.log(when, document.readyState);
}

function start() {
  write('화면 준비 시작');
}

write('스크립트가 처음 돌 때');
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
window.addEventListener('load', () => write('그림까지 온 뒤'));`,
    see: ['event-dom-content-loaded', 'event-load', 'html:script', 'html:attr-defer', 'module-script'],
    kw: '페이지 로딩 상태 확인 로드 완료 확인 dom 준비됐는지 loading interactive complete readystatechange document ready 이미 지나간 DOMContentLoaded',
    mdn: 'Web/API/Document/readyState',
  },
  {
    id: 'document-referrer', name: 'document.referrer', ko: '앞 페이지 주소', cat: 'dom', lv: 2, kind: 'prop',
    easy: '이 페이지로 오게 한 링크가 있던 페이지의 주소예요. 주소창에 바로 치거나 즐겨찾기로 왔으면 빈 글이에요.',
    pro: '다른 사이트에서 왔으면 보통 https://example.com/ 처럼 사이트 이름까지만 와요. 같은 사이트 안에서 옮겨 다닐 때는 전체 주소가 와요. 링크에 rel="noreferrer" 가 있거나 https 에서 http 로 넘어오면 비어 있어요. iframe 안에서는 그것을 담은 페이지의 주소예요. pushState 로 주소만 바꾼 것은 여기에 들어가지 않아요. 읽기만 되고 고칠 수 없어요.',
    tips: [
      '비어 있는 일이 흔해요. ‘어디서 왔는지 모름’ 도 정상으로 다루고, 중요한 확인에는 쓰지 않아요.',
      "사이트가 같은지는 includes() 말고 new URL(document.referrer).origin 으로 견줘요. 빈 글로 new URL() 을 부르면 오류라서 먼저 확인해요.",
      'r 이 둘 이어지는 referrer 예요. HTTP 헤더의 Referer 는 옛날에 잘못 적은 철자가 그대로 굳은 거예요.',
    ],
    ret: "'https://example.com/' 같은 주소. 모르면 빈 글",
    html: `<p>앞 페이지: <b id="from"></b></p>
<p id="say"></p>`,
    code: `const from = document.querySelector('#from');
const say = document.querySelector('#say');

function welcome(address) {
  if (!address) return '주소창이나 즐겨찾기로 왔나 봐요.';

  const page = new URL(address);
  if (page.origin === location.origin) return '우리 사이트 안에서 왔어요.';
  return \`\${page.host} 에서 왔어요.\`;
}

function show() {
  from.textContent = document.referrer || '모름';
  say.textContent = welcome(document.referrer);
}

show();
// 다른 곳에서 왔을 때와 모를 때도 넣어 봐요
console.log(welcome('https://example.com/'));
console.log(welcome(''));`,
    see: ['location', 'history', 'url', 'html:attr-rel', 'html:attr-referrerpolicy'],
    kw: '이전 페이지 주소 어디서 들어왔는지 유입 경로 리퍼러 referer 유입 분석 referrer 빈 문자열 비어있음',
    mdn: 'Web/API/Document/referrer',
  },
  {
    id: 'document-has-focus', name: 'document.hasFocus()', ko: '창의 초점 확인', cat: 'dom', lv: 2, kind: 'method',
    easy: '사람이 지금 이 페이지를 쓰고 있는지 물어요. 다른 창을 누르거나 주소창으로 가면 거짓이에요.',
    pro: '페이지 안에 초점이 있어야 참이에요. 옆에 창을 나란히 띄우면 이 페이지가 훤히 보여도, 다른 창을 쓰는 동안은 거짓이에요. 보이는지는 document.visibilityState 로 따로 물어요. iframe 안의 칸에 초점이 있으면 바깥 페이지도 참이에요. 바뀌는 때는 window 의 focus 와 blur 로 알아요. 그런데 iframe 으로 초점이 갈 때도 바깥 창에는 blur 가 와요.',
    tips: [
      '콘솔에 바로 치면 초점이 개발자 도구에 가 있어서 false 가 나와요. setInterval 로 찍으면서 페이지를 눌러 봐요.',
      '영상을 멈추거나 새로 받기를 쉴 때는 이것 말고 visibilitychange 를 써요. 옆에 띄워 두고 보는 사람도 있어요.',
      '새 소식을 알릴 때 이 값을 보면, 이미 이 페이지를 쓰고 있는 사람에게는 알림을 안 띄울 수 있어요.',
    ],
    sig: 'document.hasFocus()', ret: '이 페이지에 초점이 있으면 true',
    html: `<p id="say">확인하고 있어요.</p>
<p>이 글을 누른 다음, 화면 밖을 눌러 보세요.</p>`,
    css: `#say {
  padding: 16px;
  border-radius: 12px;
  background-color: #e8edf5;
  color: #1d2230;
}
#say.here { background-color: #ffd65a; }`,
    code: `const say = document.querySelector('#say');

function check() {
  const here = document.hasFocus();
  say.classList.toggle('here', here);
  say.textContent = here ? '여기를 쓰고 있어요.' : '다른 곳에 가 있어요.';
  console.log(here);
}

window.addEventListener('focus', check);
window.addEventListener('blur', check);
check();`,
    see: ['event-visibility', 'event-focus', 'active-element', 'notification', 'html:iframe', 'msg-clipboard-focus'],
    kw: '창 활성화 확인 사용자가 보고 있는지 포커스 여부 탭 활성 상태 다른 창 보는 중 window focus blur 자리 비움 감지',
    mdn: 'Web/API/Document/hasFocus',
  },
  {
    id: 'is-equal-node', name: 'isEqualNode() · isSameNode()', ko: '똑같이 생겼는지 보기', cat: 'dom', lv: 3, kind: 'method',
    easy: '두 요소의 태그, 속성, 안의 글까지 모두 같은지 물어요. === 는 같은 요소인지를 묻고, 이것은 똑같이 생겼는지를 물어요.',
    pro: '자식까지 하나하나 견줘요. 속성을 적은 차례는 달라도 되지만 class 는 글 그대로 견줘서, "a b" 와 "b a" 는 다르다고 해요. 태그 사이의 띄어쓰기와 줄바꿈도 글이라서 다르면 거짓이에요. 걸어 둔 리스너와 사용자가 적은 값, 체크한 것은 보지 않아요. isSameNode() 는 === 와 똑같은 일을 해요. null 을 넘기면 둘 다 거짓이에요.',
    tips: [
      '새로 받은 HTML 이 지금 것과 같으면 바꾸지 않을 때 써요. 고른 글과 초점이 그대로 남아요.',
      '한 줄로 적은 HTML 과 들여쓴 HTML 은 다르다고 나와요. 같은 함수로 만든 것끼리 견줘요.',
      '큰 표나 목록을 통째로 견주면 느려요. 자료에 판 번호나 고친 때가 있으면 그것을 먼저 견줘요.',
    ],
    sig: 'node.isEqualNode(other)', params: [['other', '견줄 노드. null 이면 false']], ret: '똑같이 생겼으면 true',
    html: `<div id="now"><p>제주 18도</p></div>
<button data-temp="18">18도 받기</button>
<button data-temp="21">21도 받기</button>
<p id="say">단추를 눌러 새 날씨를 받아 보세요.</p>`,
    css: 'button { min-height: 40px; }',
    code: `const now = document.querySelector('#now');
const say = document.querySelector('#say');

const old = now.firstElementChild;
const copy = old.cloneNode(true);
console.log(copy === old);
console.log(copy.isEqualNode(old));

for (const button of document.querySelectorAll('button')) {
  button.addEventListener('click', () => {
    const fresh = document.createElement('p');
    fresh.textContent = \`제주 \${button.dataset.temp}도\`;

    const same = fresh.isEqualNode(now.firstElementChild);
    if (!same) now.replaceChildren(fresh);
    say.textContent = same ? '같아서 그대로 뒀어요.' : '달라서 바꿨어요.';
    console.log(same);
  });
}`,
    see: ['clone-node', 'compare-position', 'replace-children', 'op-strict-equal', 'mutation-observer'],
    kw: '요소 비교 같은 요소인지 확인 노드 비교 두 dom 비교 바뀐 것만 고치기 diff 똑같은지 isSameNode 요소 동일 비교',
    mdn: 'Web/API/Node/isEqualNode',
  },
  {
    id: 'compare-position', name: 'compareDocumentPosition()', ko: '문서에서 앞뒤 알기', cat: 'dom', lv: 3, kind: 'method', tok: ['compareDocumentPosition', 'DOCUMENT_POSITION_FOLLOWING'],
    easy: '두 요소 가운데 무엇이 HTML 에서 먼저 나오는지 알려 줘요. 누른 차례로 담긴 것을 화면의 차례로 다시 세울 때 써요.',
    pro: '넘긴 것이 부른 것보다 뒤면 4, 앞이면 2 예요. 안에 들어 있으면 16 이 더해져 20 이고, 거꾸로 감싸고 있으면 10 이에요. 같은 요소면 0 이에요. 이렇게 여러 뜻이 더해진 수라서 === 4 로 견주지 않고 & 로 그 칸만 봐요. 이름은 Node.DOCUMENT_POSITION_FOLLOWING 처럼 있어요. 문서에 안 붙은 것과 견주면 1 이 든 수가 와요.',
    tips: [
      '안에 들어 있는지만 물을 때는 contains() 가 짧고 읽기 쉬워요.',
      'CSS 의 order 나 position 으로 옮긴 것은 몰라요. HTML 에 적힌 차례만 봐요.',
      'querySelectorAll 의 결과는 이미 문서 차례예요. 직접 모은 배열을 다시 세울 때만 필요해요.',
    ],
    sig: 'a.compareDocumentPosition(b)', params: [['b', '자리를 알고 싶은 노드']], ret: 'b 가 a 의 뒤면 4, 앞이면 2 가 든 수',
    html: `<p>가고 싶은 곳을 거꾸로 눌러 보세요.</p>
<p id="cities">
  <button>서울</button>
  <button>전주</button>
  <button>부산</button>
</p>
<p>고른 차례: <b id="picked"></b></p>
<p>길의 차례: <b id="sorted"></b></p>`,
    css: 'button { min-height: 40px; }',
    code: `const [seoul, , busan] = document.querySelectorAll('button');
console.log(seoul.compareDocumentPosition(busan));
console.log(busan.compareDocumentPosition(seoul));

function byPage(a, b) {
  const place = a.compareDocumentPosition(b);
  return place & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}

function names(list) {
  return list.map((el) => el.textContent).join(', ');
}

const picks = [];
document.querySelector('#cities').addEventListener('click', (event) => {
  const city = event.target.closest('button');
  if (!city || picks.includes(city)) return;

  picks.push(city);
  document.querySelector('#picked').textContent = names(picks);
  const sorted = picks.toSorted(byPage);
  document.querySelector('#sorted').textContent = names(sorted);
});`,
    see: ['contains', 'is-equal-node', 'array-to-sorted', 'query-selector-all', 'op-bit-and', 'css:order'],
    kw: '요소 순서 비교 dom 순서 정렬 어느 요소가 먼저 문서 순서대로 정렬 앞뒤 관계 포함 관계 요소 위치 비교 비트마스크',
    mdn: 'Web/API/Node/compareDocumentPosition',
  },
  {
    id: 'root-node', name: 'getRootNode() · isConnected', ko: '화면에 붙어 있는지 알기', cat: 'dom', lv: 3, kind: 'prop', tok: ['getRootNode', 'isConnected'],
    easy: '요소가 지금 페이지에 붙어 있는지는 isConnected 로, 맨 위에 무엇이 있는지는 getRootNode() 로 알아요. 만들기만 했거나 지운 요소는 붙어 있지 않아요.',
    pro: '페이지에 붙은 요소의 getRootNode() 는 document 예요. 안 붙은 요소면 함께 매달린 것 가운데 맨 위의 것이고, 혼자면 자기 자신이에요. 웹 컴포넌트 안에서는 그 ShadowRoot 가 와요. { composed: true } 를 주면 그림자를 넘어 document 까지 올라가요. isConnected 는 그림자 안에서도 참인데, document.contains() 는 그때 거짓이에요.',
    tips: [
      '목록을 다시 그리면 변수에 담아 둔 옛 요소는 떨어져 나가요. 고쳐도 화면이 안 바뀌면 isConnected 부터 봐요.',
      '웹 컴포넌트 안에 든 요소에서 id 로 찾을 때는 document 대신 el.getRootNode() 에 querySelector 를 불러요.',
      '기다렸다가 화면을 고치는 코드라면, 고치기 전에 요소가 아직 붙어 있는지 한 번 봐요.',
    ],
    ret: '페이지에 붙어 있으면 true',
    html: `<ul id="bag"></ul>
<button id="draw">목록 다시 그리기</button>
<button id="check">챙겼어요</button>
<p id="say">다시 그린 뒤에 ‘챙겼어요’ 를 눌러 보세요.</p>`,
    css: 'button { min-height: 40px; }',
    code: `const bag = document.querySelector('#bag');
const say = document.querySelector('#say');

const map = document.createElement('li');
map.textContent = '지도';
console.log(map.isConnected);

bag.append(map);
console.log(map.isConnected);

document.querySelector('#draw').addEventListener('click', () => {
  bag.innerHTML = '<li>지도 (새로 그림)</li>';
});
document.querySelector('#check').addEventListener('click', () => {
  map.textContent = '지도 ✓';
  say.textContent = map.isConnected
    ? '화면의 지도에 표시했어요.'
    : '옛 지도에 적었어요. 화면에는 없는 요소예요.';
  console.log(map.isConnected, map.getRootNode() === document);
});`,
    see: ['contains', 'parent-element', 'create-element', 'shadow-dom', 'mutation-observer', 'remove'],
    kw: '요소가 화면에 있는지 확인 dom 에 존재하는지 삭제된 요소 떨어진 요소 detached 붙어 있는지 shadow root 찾기 최상위 노드',
    mdn: 'Web/API/Node/isConnected',
  },
  {
    id: 'import-node', name: 'importNode() · adoptNode()', ko: '다른 문서에서 가져오기', cat: 'dom', lv: 3, kind: 'method', tok: ['importNode', 'adoptNode'],
    easy: '다른 문서에 있는 요소를 이 문서로 가져와요. importNode 는 베껴 오고, adoptNode 는 원래 자리에서 떼어 와요.',
    pro: '다른 문서란 DOMParser 로 읽은 글, iframe 안, template 의 content 예요. importNode 의 둘째 칸에 true 를 줘야 자식까지 베껴요. 안 주면 껍데기만 와요. append() 로 바로 붙여도 저절로 옮겨지니, 요즘은 꼭 부르지 않아도 돼요. 다른 점은 웹 컴포넌트예요. importNode 로 베끼면 그 자리에서 class 가 살아나고, content.cloneNode(true) 는 페이지에 붙일 때 살아나요.',
    tips: [
      '베낀 웹 컴포넌트에 값을 바로 넣어야 하면 importNode 를 써요. cloneNode 로 베낀 것은 아직 보통 요소라 setter 가 안 불려요.',
      'importNode 로 베낀 것에는 리스너가 따라오지 않아요. 가져온 다음에 다시 걸거나, 부모 하나에 걸어 둬요.',
      '남의 HTML 을 가져오면 onerror 같은 속성도 함께 와요. 필요한 글만 꺼내서 textContent 로 넣어요.',
    ],
    sig: 'document.importNode(node, deep)', params: [['node', '다른 문서의 노드'], ['deep', 'true 면 자식까지 베껴요. 안 적으면 껍데기만']], ret: '이 문서의 것이 된 새 노드',
    html: `<template id="row">
  <city-name></city-name>
</template>
<p>cloneNode: <span id="cloned"></span></p>
<p>importNode: <span id="imported"></span></p>`,
    code: `customElements.define('city-name', class extends HTMLElement {
  constructor() {
    super();
    this.name = '모름';
  }

  connectedCallback() {
    this.textContent = this.name;
  }
});

function fill(piece, spot) {
  const city = piece.querySelector('city-name');
  city.name = '제주';
  document.querySelector(spot).append(piece);
  console.log(spot, city.name);
}

const { content } = document.querySelector('#row');
fill(content.cloneNode(true), '#cloned');
fill(document.importNode(content, true), '#imported');`,
    see: ['clone-node', 'template-clone', 'dom-parser', 'custom-elements', 'document-fragment', 'append'],
    kw: '다른 문서 요소 복사 iframe 요소 가져오기 template 복제 웹컴포넌트 복제 노드 옮기기 adoptNode cloneNode 차이 importNode',
    mdn: 'Web/API/Document/importNode',
  },
  {
    id: 'image-constructor', name: 'new Image()', ko: '그림 요소 만들기', cat: 'dom', lv: 2, kind: 'class', tok: ['Image'],
    easy: 'img 요소를 JS 로 만들어요. src 를 적는 순간부터 받기 시작해서, 보여 주기 전에 미리 받아 두거나 캔버스에 그릴 그림을 준비할 때 써요.',
    pro: "new Image(너비, 높이) 는 document.createElement('img') 로 만들고 width 와 height 를 적은 것과 같아요. 다 왔는지는 load 이벤트나 decode() 로 기다려요. decode() 는 화면에 그릴 준비까지 끝나면 풀리는 프로미스이고, 못 받으면 EncodingError 로 거부돼요. complete 는 src 가 없을 때도 참이라서, 그림이 왔는지는 naturalWidth 가 0 보다 큰지로 봐요.",
    tips: [
      '처음부터 보일 그림은 HTML 에 적어요. JS 로 만들면 스크립트가 돈 다음에야 받기 시작해요.',
      "페이지에 안 붙인 그림에 loading = 'lazy' 를 주면 받지 않아요. 미리 받을 그림에는 적지 않아요.",
      "캔버스에 그릴 다른 사이트의 그림이면 src 보다 먼저 crossOrigin = 'anonymous' 를 적어요.",
    ],
    sig: 'new Image(width, height)', params: [['width', 'width 속성에 적을 수. 안 적어도 돼요'], ['height', 'height 속성에 적을 수']], ret: '새 img 요소. 아직 페이지에 안 붙어 있어요',
    html: `<div id="frame">
  <button>산 그림 보기</button>
</div>
<p id="say">누르면 다 받은 다음에 보여 줘요.</p>`,
    css: `#frame {
  display: grid;
  place-items: center;
  width: 200px;
  height: 140px;
  border: 2px dashed #b3bce8;
  border-radius: 12px;
}
button { min-height: 40px; }`,
    code: `const frame = document.querySelector('#frame');
const say = document.querySelector('#say');

const photo = new Image(160);
photo.alt = '산 풍경';

document.querySelector('button').addEventListener('click', async () => {
  photo.src = 'mountain.svg';
  say.textContent = '받고 있어요.';
  try {
    await photo.decode();
    frame.replaceChildren(photo);
    say.textContent = '다 받아서 보여 줬어요.';
    console.log(photo.naturalWidth, photo.naturalHeight);
  } catch (error) {
    say.textContent = '그림을 못 받았어요.';
    console.log(error.name);
  }
});`,
    see: ['create-element', 'event-load', 'event-error', 'canvas-draw-image', 'html:img', 'html:attr-loading'],
    kw: '이미지 미리 불러오기 프리로드 이미지 객체 만들기 onload 이미지 로딩 확인 자바스크립트로 이미지 추가 원본 크기 decode',
    mdn: 'Web/API/HTMLImageElement/Image',
  },
  {
    id: 'table-insert-row', name: 'insertRow() · insertCell()', ko: '표에 줄 넣기', cat: 'dom', lv: 2, kind: 'method', tok: ['deleteRow'],
    easy: '표에 새 줄을 넣고, 그 줄에 칸을 넣어요. tr 과 td 를 따로 만들어 붙이지 않아도 되고, 넣은 줄이나 칸을 바로 돌려받아요.',
    pro: '자리를 안 적거나 -1 을 주면 맨 끝, 0 이면 맨 앞이에요. 없는 자리를 주면 IndexSizeError 예요. table 에 부르면 마지막 줄이 있는 곳에 들어가요. 그래서 tfoot 이 있으면 합계 줄 옆에 붙어요. 줄은 tbody 에 부르는 것이 안전해요. insertCell() 은 늘 td 라서, 줄 이름인 th 는 createElement 로 만들어 붙여요. 지울 때는 deleteRow(번호) 나 row.remove() 예요.',
    tips: [
      '몇째 줄인지는 row.sectionRowIndex 가 그 묶음 안에서, row.rowIndex 가 표 전체에서 센 번호예요.',
      '받아 온 글은 cell.textContent 로 넣어요. innerHTML 로 줄을 이어 붙이면 태그가 섞여 들어올 수 있어요.',
      '몇백 줄을 넣을 때는 tr 을 만들어 두었다가 replaceChildren(...rows) 로 한 번에 넣어요.',
    ],
    sig: 'tbody.insertRow(index)', params: [['index', '넣을 자리. 0 이면 맨 앞, 안 적으면 맨 끝']], ret: '새로 넣은 tr. row.insertCell() 은 새 td 를 줘요',
    html: `<table>
  <thead><tr><th>도시</th><th>기온</th></tr></thead>
  <tbody><tr><td>서울</td><td>7도</td></tr></tbody>
</table>
<p>
  <button id="add">부산 넣기</button>
  <button id="cut">끝줄 빼기</button>
</p>`,
    css: `table { border-collapse: collapse; }
th, td {
  padding: 8px 20px;
  border: 1px solid #b3bce8;
}
button { min-height: 40px; }`,
    code: `const rows = document.querySelector('tbody');

const jeju = rows.insertRow(0);
jeju.insertCell().textContent = '제주';
jeju.insertCell().textContent = '14도';

document.querySelector('#add').addEventListener('click', () => {
  const row = rows.insertRow();
  row.insertCell().textContent = '부산';
  row.insertCell().textContent = '11도';
  console.log(row.sectionRowIndex, row.rowIndex);
});
document.querySelector('#cut').addEventListener('click', () => {
  if (rows.rows.length === 0) return;
  rows.deleteRow(-1);
  console.log(rows.rows.length);
});`,
    see: ['create-element', 'replace-children', 'make-sort-table', 'html:table', 'html:tbody', 'html:tfoot'],
    kw: '테이블 행 추가 표 줄 추가 삭제 tr td 만들기 행 삭제 deleteRow 동적 테이블 표에 데이터 넣기 셀 추가',
    mdn: 'Web/API/HTMLTableElement/insertRow',
  },
  {
    id: 'details-open', name: 'details.open', ko: '접힌 상자 여닫기', cat: 'dom', lv: 2, kind: 'prop', tok: [],
    easy: 'details 상자가 펼쳐져 있는지 참 · 거짓으로 읽고, 값을 넣어 펼치거나 접어요. ‘모두 펼치기’ 단추를 만들 때 좋아요.',
    pro: "HTML 의 open 속성과 짝이에요. 참을 넣으면 속성이 붙고 거짓이면 떨어져요. 바뀌면 toggle 이벤트가 오는데, 잇달아 여러 번 바꿔도 한 번만 와요. 같은 name 을 가진 details 끼리는 하나를 펼치면 나머지가 접혀요. 그런 묶음에는 ‘모두 펼치기’ 가 통하지 않아요. 접힌 글도 문서에는 있어서 textContent 로 읽혀요.",
    tips: [
      "details.open = 'false' 는 펼쳐져요. 비어 있지 않은 글은 참이에요. 따옴표 없이 false 를 넣어요.",
      '인쇄할 때는 접힌 글이 안 나와요. beforeprint 이벤트에서 모두 펼쳐 두면 함께 나와요.',
      '사람이 누르기 전에 코드로 여닫으면 읽던 자리가 밀려요. 단추를 눌렀을 때만 바꿔요.',
    ],
    ret: '펼쳐져 있으면 true',
    html: `<ul>
  <li><details><summary>제주</summary>14도, 비</details></li>
  <li><details><summary>강릉</summary>9도, 맑음</details></li>
  <li><details><summary>전주</summary>8도, 흐림</details></li>
</ul>
<button>모두 펼치기</button>`,
    css: `ul {
  padding: 0;
  list-style: none;
}
summary {
  padding: 10px 0;
  cursor: pointer;
}
button { min-height: 40px; }`,
    code: `const boxes = [...document.querySelectorAll('details')];
const button = document.querySelector('button');

const first = boxes[0];
first.open = true;

button.addEventListener('click', () => {
  const allOpen = boxes.every((box) => box.open);
  for (const box of boxes) box.open = !allOpen;
});

for (const box of boxes) {
  box.addEventListener('toggle', () => {
    const count = boxes.filter((one) => one.open).length;
    button.textContent = count === boxes.length ? '모두 접기' : '모두 펼치기';
    console.log(box.textContent, box.open);
  });
}`,
    see: ['event-toggle', 'html:details', 'html:summary', 'dialog-show-modal', 'array-every', 'make-accordion'],
    kw: '아코디언 모두 펼치기 모두 접기 상세 열기 닫기 details 열림 확인 토글 자주 묻는 질문 자바스크립트로 열기 faq',
    mdn: 'Web/API/HTMLDetailsElement/open',
  },
  {
    id: 'value-as-number', name: 'valueAsNumber · valueAsDate', ko: '칸의 값을 수와 날짜로', cat: 'dom', lv: 2, kind: 'prop',
    easy: '입력 칸의 값을 글자가 아니라 숫자나 날짜로 바로 읽어요. value 로 읽으면 5 도 글자라서, 더하면 이어 붙는 일을 막아 줘요.',
    pro: "number 와 range 칸에서는 그 수, date 칸에서는 1970년부터 센 밀리초예요. 빈칸이거나 text 칸이면 NaN 이에요. valueAsDate 는 date 와 time 칸에서 Date 를 주고, 비었으면 null 이에요. 이 날짜는 세계 표준시 0시라서 한국 시각으로는 아침 9시예요. 둘 다 값을 넣을 수도 있는데, 안 맞는 칸에 넣으면 InvalidStateError 예요.",
    tips: [
      '빈칸은 Number(input.value) 로 읽으면 0 이고 valueAsNumber 는 NaN 이에요. 안 적은 것과 0 을 가릴 수 있어요.',
      '날짜 둘을 빼면 밀리초예요. 86400000 으로 나누면 며칠 사이인지 나와요.',
      'valueAsDate 에 new Date(2026, 11, 24) 를 넣으면 한국에서는 23일로 적혀요. 날짜는 value 에 글로 넣는 것이 안전해요.',
    ],
    ret: '칸에 적힌 수. 비어 있으면 NaN',
    html: `<p>
  <label for="nights">묵는 밤</label>
  <input value="3" type="number" id="nights" min="1">
</p>
<p>
  <label for="day">떠나는 날</label>
  <input id="day" type="date" value="2026-12-24">
</p>
<p id="say"></p>`,
    css: 'input { min-height: 40px; }',
    code: `const nights = document.querySelector('#nights');
const day = document.querySelector('#day');
const say = document.querySelector('#say');

console.log(nights.value + 1);
console.log(nights.valueAsNumber + 1);

function show() {
  const start = day.valueAsNumber;
  const back = new Date(start + nights.valueAsNumber * 86400000);
  if (Number.isNaN(back.getTime())) {
    say.textContent = '밤 수와 날짜를 적어 주세요.';
    return;
  }
  say.textContent = \`\${back.toISOString().slice(0, 10)} 에 돌아와요.\`;
}

nights.addEventListener('input', show);
day.addEventListener('input', show);
show();`,
    see: ['input-value', 'input-step-up', 'number-convert', 'number-is-nan', 'date-diff', 'html:input-date'],
    kw: '입력값 숫자로 변환 문자열 숫자 더하기 이어붙음 input 숫자로 읽기 날짜 차이 계산 며칠 남았는지 NaN 빈칸 확인 date 값',
    mdn: 'Web/API/HTMLInputElement/valueAsNumber',
  },
  {
    id: 'radio-node-list', name: 'form.elements.이름.value', ko: '고른 라디오의 값', cat: 'dom', lv: 2, kind: 'prop', tok: ['RadioNodeList'],
    easy: '이름이 같은 라디오 가운데 지금 고른 것의 값을 한 번에 읽어요. :checked 로 찾거나 하나씩 돌며 볼 필요가 없어요.',
    pro: "이름이 같은 칸이 둘 이상이면 form.elements.이름 은 RadioNodeList 를 줘요. 거기의 value 가 고른 라디오의 값이고, 아무것도 안 골랐으면 빈 글이에요. 값을 넣으면 그 값을 가진 라디오가 골라져요. 맞는 라디오가 없으면 그대로예요. 체크 상자는 여럿을 고를 수 있어서 value 가 늘 비어 있어요. 그때는 new FormData(form).getAll('이름') 으로 읽어요.",
    tips: [
      '값을 넣어 고르면 change 이벤트가 안 와요. 따라 바뀔 화면은 직접 고쳐요.',
      '라디오가 하나만 남으면 목록이 아니라 그 칸 자체가 와요. 그러면 안 골라도 value 가 나오니, 개수가 바뀌는 폼에서는 FormData 로 읽어요.',
      '라디오에 value 를 안 적으면 모두 on 이에요. 칸마다 value 를 적어요.',
    ],
    ret: "고른 라디오의 value. 안 골랐으면 ''",
    html: `<form id="trip">
  <fieldset>
    <legend>무엇을 타고 갈까요?</legend>
    <label><input type="radio" name="ride" value="기차" checked> 기차</label>
    <label><input type="radio" name="ride" value="버스"> 버스</label>
    <label><input type="radio" name="ride" value="배"> 배</label>
  </fieldset>
  <button type="button">배로 바꾸기</button>
</form>
<p id="say"></p>`,
    css: `label { padding: 10px; }
button {
  min-height: 40px;
  margin-top: 12px;
}`,
    code: `const trip = document.querySelector('#trip');
const say = document.querySelector('#say');

const { ride } = trip.elements;
console.log(ride.value, ride.length);

function show() {
  say.textContent = \`\${ride.value} 타고 가요.\`;
  console.log(ride.value);
}

trip.addEventListener('change', show);
document.querySelector('button').addEventListener('click', () => {
  ride.value = '배';
  show();
});
show();`,
    see: ['form-elements', 'form-data', 'element-checked', 'html:input-radio', 'html:fieldset', 'css:checked'],
    kw: '라디오 버튼 값 가져오기 선택된 라디오 값 체크된 값 읽기 radio checked value 라디오 선택하기 name 같은 것 여러 개',
    mdn: 'Web/API/RadioNodeList/value',
  },
  {
    id: 'exec-command', name: 'document.execCommand()', ko: '옛 편집 명령', cat: 'dom', lv: 3, kind: 'method', old: true,
    easy: '복사하거나 굵게 하거나 글을 넣는 일을 명령 이름으로 시키던 옛 방법이에요. 지금은 쓰지 말라고 하지만, 오래된 코드에서 자주 만나요.',
    pro: "표준으로 다듬어지지 않아서 같은 명령도 브라우저마다 결과가 달라요. 줄을 나누라고 하면 크롬과 사파리는 뒷줄만, 파이어폭스는 두 줄 모두 div 로 감싸요. 됐으면 true, 모르는 명령이면 false 를 줘요. 복사는 navigator.clipboard 로 옮겨요. 아직 대신할 것이 없는 일도 있어요. 'insertText' 로 넣은 글은 되돌리기(Ctrl+Z)로 지워지는데, value 나 setRangeText() 로 넣은 글은 안 지워져요.",
    tips: [
      "복사는 navigator.clipboard.writeText() 로 해요. https 가 아니면 이것이 없어서, 옛 코드가 execCommand('copy') 를 남겨 두기도 해요.",
      '글을 꾸미는 편집기는 직접 만들지 말고 이미 다듬어진 라이브러리를 써요.',
      '넣을 칸에 초점이 있어야 돼요. 단추를 누르면 초점이 옮겨 가니 textarea.focus() 를 먼저 불러요.',
    ],
    sig: 'document.execCommand(name, false, value)', params: [['name', "'insertText', 'copy', 'bold' 같은 명령"], ['value', '명령에 넘길 글. 셋째 칸이에요']], ret: '됐으면 true, 안 되거나 모르는 명령이면 false',
    html: `<label for="memo">여행 메모</label>
<textarea id="memo" rows="3">챙길 것: </textarea>
<p>
  <button id="old">execCommand 로 넣기</button>
  <button id="now">setRangeText 로 넣기</button>
</p>
<p>넣은 다음 Ctrl+Z(맥은 ⌘Z)를 눌러 보세요.</p>`,
    css: `textarea {
  display: block;
  width: 100%;
  box-sizing: border-box;
  font: inherit;
}
button { min-height: 40px; }`,
    code: `const memo = document.querySelector('#memo');
// 글이 들어갈 자리를 맨 끝으로 옮겨 둬요
memo.setSelectionRange(memo.value.length, memo.value.length);

document.querySelector('#old').addEventListener('click', () => {
  memo.focus();
  const done = document.execCommand('insertText', false, '우산,');
  console.log('execCommand', done);
});

document.querySelector('#now').addEventListener('click', () => {
  const { selectionStart, selectionEnd } = memo;
  memo.setRangeText('물병,', selectionStart, selectionEnd, 'end');
  memo.focus();
  console.log('setRangeText', memo.value.length);
});`,
    see: ['clipboard', 'event-clipboard', 'event-beforeinput', 'get-selection', 'html:attr-contenteditable', 'input-selection'],
    kw: '복사 옛날 방법 execCommand copy deprecated 사용 중단 굵게 만들기 에디터 만들기 insertText 되돌리기 실행 취소 대체 방법 클립보드 복사 안됨',
    mdn: 'Web/API/Document/execCommand',
  },
] satisfies JsEntry[]

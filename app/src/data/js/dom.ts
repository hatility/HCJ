// 화면 다루기: HTML 요소를 찾고, 바꾸고, 만들어요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'dom-tree', name: 'DOM 트리', ko: '문서의 나무 구조', cat: 'dom', lv: 1, kind: 'idea',
    easy: '브라우저는 HTML 을 읽어서 요소들이 부모와 자식으로 이어진 나무 모양으로 만들어요. 이것을 DOM 이라고 하고, JS 는 이 나무에서 요소를 찾고 바꿔요.',
    pro: 'DOM(Document Object Model)은 문서를 노드(node)의 나무로 나타낸 것이에요. 맨 위에 document 가 있고, 요소 노드 말고도 글자 노드와 주석 노드가 있어요. 태그 사이의 줄바꿈과 띄어쓰기도 글자 노드가 돼서 childNodes 는 요소만 담는 children 보다 길어요. JS 로 바꾼 것은 DOM 에만 적용되고 HTML 파일은 그대로예요.',
    tips: ['페이지 소스 보기는 처음 받은 HTML 이고, 개발자 도구의 Elements 탭이 지금의 DOM 이에요.', 'script 가 요소보다 위에 있으면 그 요소는 아직 나무에 없어요. script 를 body 끝에 둬요. src 로 불러오는 script 는 defer 를 붙여도 돼요.', 'table 에 tbody 를 안 적어도 DOM 에는 tbody 가 생겨요. 적은 HTML 과 DOM 이 다를 수 있어요.'],
    html: `<ul id="cities">
  <li>서울</li>
  <li>부산</li>
</ul>`,
    code: `const cities = document.querySelector('#cities');

console.log(cities.parentElement);
console.log(cities.children);
console.log(cities.childNodes);

cities.firstElementChild.textContent = '서울 (출발)';
console.log(cities.firstElementChild.textContent);`,
    see: ['document', 'query-selector', 'parent-element', 'node-list', 'html:idea-nesting', 'html:idea-tag'],
    kw: '돔 노드 나무 트리 구조 부모 자식 문서 객체 모델',
    mdn: 'Web/API/Document_Object_Model',
  },
  {
    id: 'document', name: 'document', ko: '문서 전체의 입구', cat: 'dom', lv: 2, kind: 'api',
    easy: '지금 열린 페이지 전체를 가리키는 객체예요. 요소를 찾거나 새로 만들 때 document 에서 시작해요.',
    pro: 'DOM 나무의 맨 위 뿌리인 Document 객체예요. documentElement 는 html 요소이고, head 와 body 는 그 두 요소를 바로 가리켜요. title 로 탭에 보이는 제목을 읽고 바꿀 수 있고, readyState 는 문서를 읽는 단계를 loading, interactive, complete 로 알려 줘요. 브라우저에서는 window.document 와 같은 것이에요.',
    tips: ['head 안의 script 에서는 body 가 아직 없어서 document.body 가 null 이에요.', '다 그려진 페이지에서 document.write 를 부르면 문서가 통째로 지워져요. 쓰지 않아요.', 'HTML 을 다 읽은 뒤에 일하려면 DOMContentLoaded 이벤트를 기다려요.'],
    html: '<p id="out"></p>',
    code: `console.log(document.title);
document.title = '나의 여행 기록';
console.log(document.title);

console.log(document.documentElement);
console.log(document.head, document.body);
console.log(document.documentElement.lang);

const out = document.getElementById('out');
out.textContent = '이 문서의 제목: ' + document.title;`,
    see: ['dom-tree', 'query-selector', 'get-element-by-id', 'create-element', 'window', 'event-load'],
    kw: '문서 도큐먼트 페이지 루트 제목 title head body readyState',
    mdn: 'Web/API/Document',
  },
  {
    id: 'query-selector', name: 'document.querySelector()', ko: '요소 하나 찾기', cat: 'dom', lv: 1, kind: 'method',
    easy: 'CSS 선택자로 화면에서 요소를 찾아요. 맞는 것이 여럿이면 맨 처음 것 하나만 돌려줘요.',
    pro: '문서 순서로 처음 맞는 요소를 돌려주고 없으면 null 이에요. document 뿐 아니라 요소에서도 불러서 그 안에서만 찾을 수 있어요. 선택자 문법이 틀리면 SyntaxError 가 나요.',
    tips: ['못 찾으면 null 이라서 바로 .textContent 를 쓰면 오류가 나요.', 'id 로 찾을 때는 #, class 로 찾을 때는 점을 꼭 붙여요.', 'script 가 요소보다 위에 있으면 아직 요소가 없어서 못 찾아요.'],
    sig: 'document.querySelector(selector)', params: [['selector', "CSS 선택자 문자열. '#id', '.class', 'ul > li'"]], ret: '처음 찾은 요소 또는 null',
    html: `<h1 id="title">나의 여행 기록</h1>
<p class="note">첫 번째 알림</p>
<p class="note">두 번째 알림</p>`,
    code: `const title = document.querySelector('#title');
console.log(title.textContent);

const note = document.querySelector('.note');
console.log(note.textContent);

console.log(document.querySelector('.none'));`,
    see: ['query-selector-all', 'get-element-by-id', 'closest', 'text-content', 'css:sel-class', 'css:sel-id', 'vs-query-selector-get-element'],
    kw: '요소가져오기 요소찾기 요소선택 찾기 선택 요소 가져오기 쿼리셀렉터 태그선택 html요소가져오기',
    mdn: 'Web/API/Document/querySelector',
  },
  {
    id: 'query-selector-all', name: 'querySelectorAll()', ko: '맞는 요소 모두 찾기', cat: 'dom', lv: 2, kind: 'method',
    easy: 'CSS 선택자에 맞는 요소를 모두 찾아 목록으로 돌려줘요. forEach 나 for...of 로 하나씩 꺼내 써요.',
    pro: '문서 순서대로 요소를 담은 정적 NodeList 를 돌려줘요. 찾은 그때의 모습이라서 나중에 요소를 더하거나 지워도 목록은 그대로예요. 하나도 없으면 null 이 아니라 길이 0 인 NodeList 예요. getElementsByClassName 과 getElementsByTagName 은 문서를 따라 바뀌는 살아 있는 HTMLCollection 을 돌려줘요.',
    tips: ['목록에 바로 textContent 를 넣으면 아무 일도 안 일어나요. 요소를 하나씩 꺼내서 바꿔요.', 'map 이나 filter 를 쓰려면 [...list] 나 Array.from(list) 로 배열로 바꿔요.', '찾은 뒤에 더한 요소는 목록에 없어요. 필요하면 다시 찾아요.'],
    sig: 'document.querySelectorAll(selector)', params: [['selector', "CSS 선택자 문자열. 'li', '.note', '#cities li'"]], ret: '찾은 요소를 담은 NodeList (없으면 길이 0)',
    html: `<ul id="cities">
  <li>서울</li>
  <li class="visited">부산</li>
  <li>제주</li>
</ul>`,
    code: `const items = document.querySelectorAll('#cities li');
console.log(items);
console.log(items.length, items[1].textContent);

items.forEach((item, i) => {
  item.textContent = (i + 1) + '. ' + item.textContent;
});

const names = [...items].map((item) => item.textContent);
console.log(names);

console.log(document.querySelectorAll('.none').length);`,
    see: ['query-selector', 'node-list', 'get-element-by-id', 'array-for-each', 'array-from', 'css:sel-descendant', 'x-path'],
    kw: '여러 개 모두 전부 찾기 목록 쿼리셀렉터올 getElementsByClassName',
    mdn: 'Web/API/Document/querySelectorAll',
  },
  {
    id: 'get-element-by-id', name: 'getElementById()', ko: 'id 로 요소 찾기', cat: 'dom', lv: 2, kind: 'method',
    easy: 'id 이름으로 요소 하나를 찾아요. 이름 앞에 # 을 붙이지 않고 id 그대로 적어요.',
    pro: '요소에는 없고 document 에서 부르는 메서드예요. 맞는 id 가 없으면 null, 같은 id 가 여럿이면 문서 순서로 처음 것을 돌려줘요. 선택자로 풀지 않으니, querySelector 로는 오류가 나는 숫자로 시작하는 id 도 그대로 찾아요.',
    tips: ["getElementById('#title') 처럼 # 을 붙이면 못 찾고 null 이 나와요.", 'Element 에 s 가 없어요. getElementsById 는 없는 메서드예요.', 'id 는 문서에서 한 번만 써요. 겹치면 처음 것만 찾아요.'],
    sig: 'document.getElementById(id)', params: [['id', "찾을 id. # 없이 'title' 처럼 적어요"]], ret: '찾은 요소 또는 null',
    html: `<h1 id="title">오늘의 날씨</h1>
<p id="temp">서울 18도, 맑음</p>`,
    code: `const title = document.getElementById('title');
console.log(title);
console.log(title.textContent);

console.log(document.getElementById('#title'));

const temp = document.getElementById('temp');
temp.textContent = '서울 21도, 흐림';
console.log(temp.textContent);`,
    see: ['query-selector', 'query-selector-all', 'text-content', 'html:attr-id', 'css:sel-id'],
    kw: '아이디 찾기 요소 가져오기 겟엘리먼트바이아이디',
    mdn: 'Web/API/Document/getElementById',
  },
  {
    id: 'text-content', name: 'textContent', ko: '요소 안의 글자', cat: 'dom', lv: 1, kind: 'prop', tok: ['textContent'],
    easy: '요소 안의 글자를 읽거나 바꿔요. 넣은 값에 태그가 섞여 있어도 태그가 되지 않고 글자 그대로 보여요.',
    pro: '요소와 모든 자손의 글자 노드를 이어 붙인 문자열이에요. 값을 넣으면 안의 자식이 모두 지워지고 글자 노드 하나로 바뀌어요. innerText 는 CSS 를 따져 화면에 보이는 글자만 주고 줄바꿈을 살려요. textContent 는 숨긴 요소와 script, style 의 글자까지 주고, 레이아웃을 계산하지 않아서 더 빨라요.',
    tips: ['사용자가 적은 글을 화면에 넣을 때는 innerHTML 말고 textContent 를 써요. 태그가 글자로만 보여서 안전해요.', 'textContent 를 바꾸면 안에 있던 요소도 모두 지워져요.', '앞뒤에 줄바꿈과 띄어쓰기가 섞여 나올 수 있어요. 견줄 때는 trim() 을 붙여요.'],
    html: '<p id="msg">오늘 날씨: <b>맑음</b><span hidden> (밤에 비)</span></p>',
    code: `const msg = document.querySelector('#msg');
console.log(msg.textContent);
console.log(msg.innerText);

msg.textContent = '<b>비</b>로 바뀌었어요';
console.log(msg.textContent);
console.log(msg.children.length);`,
    see: ['inner-html', 'input-value', 'query-selector', 'create-element', 'string-trim'],
    kw: '글자바꾸기 글자 텍스트 내용 바꾸기 문구 innerText 텍스트콘텐트 글자넣기 버튼누르면글자바뀌게',
    mdn: 'Web/API/Node/textContent',
  },
  {
    id: 'inner-html', name: 'innerHTML', ko: '요소 안의 HTML', cat: 'dom', lv: 2, kind: 'prop', tok: ['innerHTML'],
    easy: '요소 안의 HTML 을 문자열로 읽거나 통째로 바꿔요. 넣은 문자열의 태그는 진짜 요소가 돼요.',
    pro: '값을 넣으면 문자열을 HTML 로 해석해서 안의 자식을 모두 갈아 끼워요. 그래서 원래 요소에 걸어 둔 리스너와 입력 칸에 적던 값이 사라져요. 이렇게 넣은 script 태그는 돌지 않지만, img 의 onerror 같은 속성에 적은 코드는 돌아요. outerHTML 은 요소 자신까지 담아요.',
    tips: ['사용자가 적은 글을 innerHTML 에 넣으면 그 안의 스크립트가 끼어들 수 있어요(XSS). 사용자 글은 textContent 로 넣어요.', 'innerHTML += 는 안의 요소를 모두 새로 만들어요. 걸어 둔 리스너와 적던 값이 사라져요.', '하나씩 더할 때는 append 나 insertAdjacentHTML 을 쓰면 원래 요소가 그대로 남아요.'],
    html: `<ul id="cities"><li>서울</li></ul>
<p id="note"></p>`,
    code: `const cities = document.querySelector('#cities');
console.log(cities.innerHTML);

cities.innerHTML = '<li>부산</li><li><b>제주</b></li>';
console.log(cities.children.length);
console.log(cities.outerHTML);

const note = document.querySelector('#note');
note.textContent = '<b>제주</b>';
console.log(note.innerHTML);`,
    see: ['text-content', 'outer-html', 'insert-adjacent-html', 'sanitizer', 'template-clone', 'create-element', 'dom-parser', 'idea-xss'],
    kw: 'HTML 넣기 바꾸기 outerHTML 이너에이치티엠엘 XSS 보안 이너html',
    mdn: 'Web/API/Element/innerHTML',
  },
  {
    id: 'input-value', name: 'value (입력 칸)', ko: '입력 칸에 적힌 값', cat: 'dom', lv: 1, kind: 'prop', tok: ['value'],
    easy: '입력 칸에 지금 적혀 있는 글자를 읽거나 바꿔요. 숫자 칸이어도 늘 문자열로 줘요.',
    pro: 'input, textarea, select 가 가진 속성이에요. HTML 에 적은 value="…" 는 처음 값이라 getAttribute 로 읽고, el.value 는 사용자가 고친 지금 값이에요. type="number" 칸도 문자열을 주니 계산하려면 Number() 나 valueAsNumber 를 써요. 체크 상자가 켜졌는지는 value 가 아니라 checked 로 봐요.',
    tips: ["'2' + 1 은 '21' 이 돼요. 숫자로 계산하려면 Number(input.value) 로 바꿔요.", 'JS 로 value 를 바꿔도 input 이벤트는 일어나지 않아요. 사용자가 적을 때만 일어나요.', '빈 칸은 null 이 아니라 빈 문자열이에요. if (!input.value) 로 비었는지 봐요.'],
    html: `<label>여행 일수 <input id="days" type="number" value="2"></label>
<button id="btn">정하기</button>
<p id="out"></p>`,
    code: `const days = document.querySelector('#days');
const out = document.querySelector('#out');

console.log(days.value, typeof days.value);
console.log(days.value + 1, Number(days.value) + 1);

days.value = 5;
console.log(days.value, days.getAttribute('value'));

document.querySelector('#btn').addEventListener('click', () => {
  out.textContent = '제주에서 ' + days.value + '일 머물러요';
  console.log('여행 일수:', days.value);
});`,
    see: ['text-content', 'event-input', 'number-convert', 'get-attribute', 'form-data', 'html:input'],
    kw: '입력값 입력값가져오기 인풋값 값 읽기 입력 받기 폼 밸류 input textarea select checked 값비우기',
    mdn: 'Web/API/HTMLInputElement/value',
  },
  {
    id: 'get-attribute', name: 'getAttribute() · setAttribute()', ko: 'HTML 속성 읽고 쓰기', cat: 'dom', lv: 2, kind: 'method', tok: ['getAttribute', 'setAttribute', 'removeAttribute', 'hasAttribute', 'hasAttributes', 'getAttributeNames'],
    easy: 'HTML 태그에 적힌 속성 값을 읽거나 바꿔요. href, title, data-* 처럼 어떤 속성이든 이름으로 다룰 수 있어요.',
    pro: "getAttribute 는 HTML 에 적힌 글자 그대로를 주고, 속성이 없으면 null 이에요. 같은 이름의 JS 속성(property)은 다를 수 있어요. 입력 칸의 getAttribute('value') 는 처음 값이고 el.value 는 지금 값이에요. a 의 getAttribute('href') 는 적힌 그대로, a.href 는 완전한 주소예요. setAttribute 는 값을 문자열로 바꿔 넣어요.",
    tips: ["setAttribute('disabled', false) 를 해도 꺼지지 않아요. 속성이 있기만 하면 켜지니 removeAttribute 로 지워요.", 'id 처럼 자주 쓰는 속성은 el.id 로 바로 읽어도 돼요. href 와 value 는 el.href 가 완전한 주소, el.value 가 지금 값이라 다를 수 있어요.', 'data-* 속성은 dataset 으로 다루면 더 편해요.'],
    sig: 'el.getAttribute(name)', params: [['name', "속성 이름. 'href', 'title', 'data-id'"], ['value', 'setAttribute(name, value) 로 넣을 값. 문자열로 바뀌어요']], ret: 'getAttribute 는 적힌 문자열 또는 null, setAttribute 는 없음',
    html: `<a id="link" href="#seoul">서울 날씨</a>
<label>기온 <input id="temp" value="18"></label>
<button id="btn">저장</button>
<p id="seoul">서울은 18도예요.</p>
<p id="busan">부산은 21도예요.</p>`,
    code: `const link = document.querySelector('#link');
console.log(link.getAttribute('href'));
console.log(link.getAttribute('title'));

link.setAttribute('href', '#busan');
link.setAttribute('title', '부산 날씨로 가요');
console.log(link.getAttribute('href'), link.hasAttribute('title'));

const temp = document.querySelector('#temp');
temp.value = '21';
console.log(temp.getAttribute('value'), temp.value);

const btn = document.querySelector('#btn');
btn.setAttribute('disabled', '');
console.log(btn.hasAttribute('disabled'), btn.disabled);`,
    see: ['dataset', 'input-value', 'class-list', 'element-hidden', 'html:idea-attr', 'html:attr-data', 'remove-attribute'],
    kw: '속성 attribute 어트리뷰트 읽기 쓰기 지우기 removeAttribute hasAttribute',
    mdn: 'Web/API/Element/getAttribute',
  },
  {
    id: 'dataset', name: 'dataset', ko: 'data-* 속성 모음', cat: 'dom', lv: 2, kind: 'prop',
    easy: '요소에 붙인 data-* 속성을 객체처럼 읽고 써요. data-temp 는 dataset.temp 로 읽어요.',
    pro: "data- 뒤의 이름은 하이픈이 빠지고 그다음 글자가 대문자로 바뀌어요(낙타 표기). data-user-id 는 dataset.userId 가 되고, 거꾸로 dataset.userId 에 넣으면 data-user-id 속성이 생겨요. 값은 늘 문자열이에요. delete el.dataset.userId 로 속성을 지우고, 'userId' in el.dataset 으로 있는지 봐요.",
    tips: ['값은 문자열이라 숫자로 쓰려면 Number(el.dataset.temp) 로 바꿔요.', 'HTML 에서는 data-city-name 처럼 하이픈으로, JS 에서는 dataset.cityName 처럼 붙여 써요.', 'CSS 에서도 [data-state="open"] 처럼 골라 꾸밀 수 있어요.'],
    html: '<button id="city" data-temp="18" data-city-name="제주">제주 날씨</button>',
    css: `#city[data-sky]::after {
  content: ' (' attr(data-sky) ')';
  color: #b3400a;
}`,
    code: `const city = document.querySelector('#city');
console.log(city.dataset);
console.log(city.dataset.cityName);

const temp = Number(city.dataset.temp);
console.log(city.dataset.temp + 1, temp + 1);

city.dataset.sky = '맑음';
console.log(city.getAttribute('data-sky'));
console.log('sky' in city.dataset);`,
    see: ['get-attribute', 'closest', 'event-delegation', 'html:attr-data', 'css:sel-attr-value', 'css:fn-attr', 'make-camel-kebab'],
    kw: '데이터 속성 데이터셋 사용자 정의 속성 낙타 표기 camelCase',
    mdn: 'Web/API/HTMLElement/dataset',
  },
  {
    id: 'class-list', name: 'classList', ko: 'class 넣고 빼기', cat: 'dom', lv: 1, kind: 'prop', tok: ['classList', 'add', 'toggle', 'contains', 'className'],
    easy: '요소의 class 를 넣고, 빼고, 켰다 껐다 해요. 꾸밈은 CSS 에 적어 두고 JS 는 class 만 바꾸는 방식이 깔끔해요.',
    pro: 'DOMTokenList 를 돌려줘요. add 와 remove 는 이름을 여럿 받고, 이미 있거나 없는 이름은 조용히 넘어가요. toggle(이름) 은 없으면 넣고 있으면 빼며, 끝난 뒤 그 class 가 있으면 true 를 돌려줘요. toggle(이름, 조건) 처럼 둘째 인수를 주면 참일 때 넣기만, 거짓일 때 빼기만 해요. contains 로 있는지 보고 replace(옛것, 새것) 으로 바꿔요.',
    tips: ["add('on off') 처럼 한 문자열에 띄어쓰면 오류가 나요. add('on', 'off') 로 나눠 넣어요.", "className = 'on' 은 다른 class 를 모두 지워요. 하나만 바꿀 때는 classList 를 써요.", 'toggle 의 둘째 인수로 조건을 주면 if 문 없이 한 줄로 켜고 꺼요.'],
    sig: 'el.classList.toggle(name, force)', params: [['name', 'class 이름. add 와 remove 는 여러 개를 받아요'], ['force', 'true 면 넣기만, false 면 빼기만 해요. 안 줘도 돼요']], ret: 'toggle 과 contains 는 참 · 거짓, add 와 remove 는 없음',
    html: `<p id="item" class="card">우산</p>
<button id="btn">챙김 표시</button>`,
    css: `.card {
  padding: 8px 12px;
  border: 1px solid #ccd;
  border-radius: 8px;
}
.must { background: #ffd65a; }
.packed {
  color: #555;
  text-decoration: line-through;
}`,
    code: `const item = document.querySelector('#item');
console.log(item.classList);

item.classList.add('must');
console.log(item.classList.contains('must'));

const willRain = true;
item.classList.toggle('packed', willRain);
console.log(item.className);

document.querySelector('#btn').addEventListener('click', () => {
  const on = item.classList.toggle('packed');
  console.log('챙김:', on);
});`,
    see: ['style', 'get-attribute', 'element-hidden', 'event-click', 'css:sel-class', 'html:attr-class', 'msg-class-token'],
    kw: '클래스바꾸기 클래스추가 클래스삭제 클래스 추가 제거 토글 켜기 끄기 className 클래스리스트 remove replace',
    mdn: 'Web/API/Element/classList',
  },
  {
    id: 'style', name: 'el.style', ko: '인라인 스타일 바꾸기', cat: 'dom', lv: 2, kind: 'prop', tok: ['style', 'setProperty', 'removeProperty', 'cssText'],
    easy: '요소 하나의 CSS 를 JS 에서 바로 바꿔요. 이름은 background-color 대신 backgroundColor 처럼 붙여 써요.',
    pro: 'style 속성(인라인 스타일)을 다루는 CSSStyleDeclaration 이에요. 읽을 때도 인라인에 적힌 값만 주고, CSS 파일이나 style 태그로 준 값은 빈 문자열이에요. 실제로 적용된 값은 getComputedStyle 로 읽어요. 값은 단위까지 문자열로 넣고, 빈 문자열을 넣으면 그 선언이 지워져요. --main 같은 사용자 정의 속성은 setProperty 로 넣어요.',
    tips: ["el.style.width = 100 처럼 단위를 빼면 무시돼요. '100px' 처럼 문자열로 넣어요.", 'CSS 파일에 준 값은 el.style 로 읽히지 않아요. getComputedStyle 로 읽어요.', '여러 꾸밈을 한꺼번에 바꿀 때는 class 를 만들어 classList 로 붙이는 편이 관리하기 쉬워요.'],
    html: '<p id="city" style="color: #3451c6">서울</p>',
    css: '#city { font-size: 20px; }',
    code: `const city = document.querySelector('#city');
console.log(city.style.color);
console.log(city.style.fontSize === '');

city.style.backgroundColor = '#ffd65a';
city.style.padding = '8px 12px';
city.style.borderRadius = '8px';
console.log(city.style.backgroundColor);

city.style.color = '';
console.log(city.getAttribute('style'));`,
    see: ['class-list', 'get-computed-style', 'element-animate', 'html:attr-style', 'css:idea-specificity', 'html:style'],
    kw: '스타일 바꾸기 인라인 CSS 색 바꾸기 cssText setProperty backgroundColor 카멜 표기',
    mdn: 'Web/API/HTMLElement/style',
  },
  {
    id: 'get-computed-style', name: 'getComputedStyle()', ko: '실제로 적용된 스타일', cat: 'dom', lv: 3, kind: 'func', tok: ['getComputedStyle', 'getPropertyValue'],
    easy: '요소에 실제로 적용된 CSS 값을 읽어요. CSS 파일에서 준 값도, 부모에게서 물려받은 값도 다 읽을 수 있어요.',
    pro: "모든 규칙과 상속을 계산한 뒤의 값(resolved value)을 읽기 전용 CSSStyleDeclaration 으로 돌려줘요. 길이는 대부분 px 로, #3451c6 같은 색은 rgb() 로 바뀌어 나와요. 돌려받은 객체는 살아 있어서 나중에 스타일이 바뀌면 값도 따라 바뀌어요. 둘째 인수로 '::before' 를 주면 가상 요소의 값을 읽어요.",
    tips: ['읽기만 할 수 있어요. 값을 바꿀 때는 el.style 이나 classList 를 써요.', "--main 같은 CSS 변수는 getPropertyValue('--main') 으로 읽어요.", '스타일을 바꾸고 바로 읽기를 되풀이하면 브라우저가 매번 다시 계산해서 느려져요.'],
    sig: 'getComputedStyle(el, pseudo)', params: [['el', '값을 읽을 요소'], ['pseudo', "가상 요소를 읽을 때 '::before' 같은 이름. 안 줘도 돼요"]], ret: '계산된 값이 든 CSSStyleDeclaration (읽기 전용)',
    html: '<p id="city" class="card">부산</p>',
    css: `:root { --main: #3451c6; }
.card {
  color: var(--main);
  font-size: 1.25rem;
  padding: 0.5em;
}`,
    code: `const city = document.querySelector('#city');
const cs = getComputedStyle(city);

console.log(city.style.color === '');
console.log(cs.color);
console.log(cs.fontSize, cs.paddingTop);
console.log(cs.getPropertyValue('--main'));

city.style.fontSize = '2rem';
console.log(cs.fontSize, cs.paddingTop);`,
    see: ['style', 'class-list', 'get-bounding-client-rect', 'css:idea-cascade', 'css:idea-inheritance', 'css:fn-var', 'computed-style-map', 'check-visibility'],
    kw: '계산된 스타일 실제 값 computed 적용된 CSS 읽기 CSS 변수 읽기 스타일가져오기',
    mdn: 'Web/API/Window/getComputedStyle',
  },
  {
    id: 'create-element', name: 'createElement()', ko: '새 요소 만들기', cat: 'dom', lv: 2, kind: 'method',
    easy: '새 요소를 만들어요. 만든 요소는 아직 화면에 없고, append 같은 메서드로 문서에 넣어야 보여요.',
    pro: '태그 이름을 받아 빈 요소를 만들어요. HTML 문서에서는 대문자로 적어도 소문자 태그로 만들어져요. 만든 요소는 어디에도 붙지 않아서 parentElement 가 null 이고, 문서에 넣기 전에는 querySelector 로 찾을 수 없어요. 모르는 태그 이름을 주면 오류 없이 HTMLUnknownElement 가 돼요.',
    tips: ["createElement('<li>') 처럼 꺾쇠를 넣으면 오류가 나요. 'li' 만 적어요.", '만들기만 하고 append 하지 않으면 화면에 나오지 않아요.', '글자는 textContent 로 채우면 사용자 글에 태그가 섞여도 안전해요.'],
    sig: 'document.createElement(tagName)', params: [['tagName', "만들 태그 이름. 'li', 'button'"]], ret: '새 요소',
    html: `<ul id="cities">
  <li>서울</li>
</ul>`,
    css: `.new {
  color: #b3400a;
  font-weight: bold;
}`,
    code: `const cities = document.querySelector('#cities');

const li = document.createElement('li');
console.log(li, li.parentElement);

li.textContent = '부산';
li.classList.add('new');
cities.append(li);
console.log(li.parentElement);

for (const name of ['제주', '강릉']) {
  const item = document.createElement('li');
  item.textContent = name;
  cities.append(item);
}
console.log(cities.children.length);`,
    see: ['append', 'text-content', 'class-list', 'document-fragment', 'template-clone', 'insert-adjacent-html', 'svg-element'],
    kw: '태그추가 요소만들기 요소 만들기 생성 추가 새로 만들기 동적 크리에이트엘리먼트',
    mdn: 'Web/API/Document/createElement',
  },
  {
    id: 'append', name: 'append() · prepend()', ko: '안쪽 앞뒤에 넣기', cat: 'dom', lv: 2, kind: 'method', tok: ['append', 'prepend', 'appendChild'],
    easy: '요소 안의 맨 끝에 다른 요소나 글자를 넣어요. prepend 는 맨 앞에 넣어요.',
    pro: '요소와 문자열을 여러 개 한꺼번에 받고, 문자열은 글자 노드가 돼요. 돌려주는 값은 없어요. 옛 메서드 appendChild 는 노드 하나만 받고 넣은 노드를 돌려줘요. 이미 문서에 있는 요소를 넣으면 복사되지 않고 옮겨 가요. 요소 하나는 한 번에 한 곳에만 있을 수 있기 때문이에요.',
    tips: ['같은 요소를 두 곳에 넣으면 마지막 곳으로 옮겨 가요. 두 곳에 두려면 cloneNode 로 복사해요.', "append('<b>우산</b>') 은 태그가 아니라 글자로 들어가요.", 'appendChild 에 문자열을 넣으면 오류가 나요. 문자열도 넣으려면 append 를 써요.'],
    sig: 'parent.append(...nodes)', params: [['...nodes', '넣을 요소나 문자열. 쉼표로 여러 개를 줘도 돼요']], ret: '없음 (undefined)',
    html: `<ul id="pack">
  <li>우산</li>
  <li id="charger">충전기</li>
</ul>
<p>가방에 넣은 것</p>
<ol id="bag"></ol>`,
    code: `const pack = document.querySelector('#pack');

const first = document.createElement('li');
first.textContent = '지도';
pack.prepend(first);

const last = document.createElement('li');
last.append('물병', ' (새로 더함)');
pack.append(last);
console.log(pack.children);

const bag = document.querySelector('#bag');
bag.append(document.querySelector('#charger'));
console.log(pack.children.length, bag.children.length);`,
    see: ['create-element', 'before-after', 'remove', 'clone-node', 'insert-adjacent-html', 'document-fragment'],
    kw: '요소추가 태그추가 추가 넣기 붙이기 자식 추가 끝에 추가 앞에 추가 어펜드 프리펜드',
    mdn: 'Web/API/Element/append',
  },
  {
    id: 'remove', name: 'remove()', ko: '요소 지우기', cat: 'dom', lv: 2, kind: 'method', tok: ['remove', 'removeChild'],
    easy: '요소를 문서에서 떼어 내요. 화면에서 사라지지만 변수에 담아 두었다면 다시 넣을 수 있어요.',
    pro: '요소를 부모에서 떼어 내고 돌려주는 값은 없어요. 부모가 없는 요소에 불러도 오류 없이 아무 일도 안 해요. 옛 방식인 parent.removeChild(el) 은 지운 요소를 돌려줘요. 자식만 모두 비우려면 el.replaceChildren() 을 불러요.',
    tips: ['떼어 낸 요소에 걸어 둔 리스너는 다시 넣으면 그대로 살아 있어요.', "찾은 요소를 모두 지울 때는 querySelectorAll('.packed').forEach((el) => el.remove()) 처럼 써요.", '잠깐 숨길 거라면 지우지 말고 hidden 을 써요.'],
    sig: 'el.remove()', ret: '없음 (undefined)',
    html: `<ul id="pack">
  <li>우산</li>
  <li class="packed">충전기 (챙김)</li>
  <li class="packed">물병 (챙김)</li>
</ul>
<button id="undo">되돌리기</button>`,
    code: `const pack = document.querySelector('#pack');
const packed = document.querySelectorAll('.packed');

packed.forEach((li) => li.remove());
console.log(pack.children.length);
console.log(packed[0].parentElement);

document.querySelector('#undo').addEventListener('click', () => {
  pack.append(...packed);
  console.log('되돌렸어요', pack.children.length);
});`,
    see: ['append', 'element-hidden', 'query-selector-all', 'before-after', 'node-list'],
    kw: '삭제 지우기 제거 없애기 removeChild replaceChildren 리무브',
    mdn: 'Web/API/Element/remove',
  },
  {
    id: 'before-after', name: 'before() · after()', ko: '바로 앞뒤에 넣기', cat: 'dom', lv: 3, kind: 'method', tok: ['before', 'after'],
    easy: '요소의 바로 앞이나 바로 뒤에 다른 요소를 넣어요. 안쪽이 아니라 바깥 옆자리에 들어가요.',
    pro: 'append 가 자식으로 넣는 것과 달리 같은 부모 아래 형제로 넣어요. 요소와 문자열을 여러 개 받고 문자열은 글자 노드가 돼요. replaceWith 는 그 자리의 요소를 다른 것으로 바꿔 끼워요. 부모가 없는 요소에 부르면 아무 일도 하지 않아요.',
    tips: ['append 는 안쪽 끝, after 는 바깥 바로 뒤예요. 목록에 줄을 더할 때 헷갈리기 쉬워요.', '옛 코드의 parent.insertBefore(새것, 기준) 은 before 로 더 짧게 쓸 수 있어요.', '바꿔 넣을 때는 remove 와 before 를 따로 하지 말고 replaceWith 를 써요.'],
    sig: 'el.before(...nodes)', params: [['...nodes', '넣을 요소나 문자열. 여러 개를 줘도 돼요']], ret: '없음 (undefined)',
    html: `<ol id="route">
  <li>서울</li>
  <li id="jeju">제주</li>
</ol>`,
    code: `const route = document.querySelector('#route');
const jeju = document.querySelector('#jeju');
function item(text) {
  const li = document.createElement('li');
  li.textContent = text;
  return li;
}
const names = () => [...route.children].map((li) => li.textContent);

jeju.before(item('부산'));
console.log(names());

jeju.after(item('강릉'), item('전주'));
console.log(names());

jeju.replaceWith(item('제주 (비로 취소)'));
console.log(names());`,
    see: ['append', 'replace-with', 'remove', 'insert-adjacent-html', 'create-element', 'parent-element'],
    kw: '앞에 넣기 뒤에 넣기 옆에 형제 insertBefore replaceWith 바꾸기 교체',
    mdn: 'Web/API/Element/before',
  },
  {
    id: 'clone-node', name: 'cloneNode()', ko: '요소 복사하기', cat: 'dom', lv: 3, kind: 'method',
    easy: '요소를 똑같이 하나 더 만들어요. true 를 넣으면 안에 든 자식까지 모두 복사해요.',
    pro: 'cloneNode(true) 는 자손까지 깊게, 인수 없이 부르면 요소 자신과 속성만 얕게 복사해요. addEventListener 로 건 리스너는 복사되지 않지만 onclick 같은 HTML 속성은 따라가요. 복사본은 문서에 붙지 않은 상태라서 append 로 넣어야 보여요. id 도 그대로 복사되니 겹치지 않게 바꿔요.',
    tips: ['true 를 빼먹으면 껍데기만 복사돼서 안의 글자가 없어요.', 'id 가 있는 요소를 복사하면 같은 id 가 둘이 돼요. 복사본의 id 를 바꾸거나 지워요.', 'addEventListener 로 건 리스너는 따라오지 않아요. 복사본에 다시 걸거나 부모에서 이벤트 위임을 써요.'],
    sig: 'el.cloneNode(deep)', params: [['deep', 'true 면 자손까지 모두 복사해요. 안 주면 false']], ret: '복사한 새 노드',
    html: `<div id="card" class="card"><b>서울</b> <span>18도</span></div>
<div id="list"></div>`,
    css: `.card {
  display: inline-block;
  margin: 4px;
  padding: 8px 12px;
  border: 1px solid #ccd;
  border-radius: 8px;
}`,
    code: `const card = document.querySelector('#card');
const list = document.querySelector('#list');

const shell = card.cloneNode();
console.log(shell.outerHTML);

const copy = card.cloneNode(true);
copy.id = 'card-2';
copy.querySelector('b').textContent = '부산';
copy.querySelector('span').textContent = '21도';
list.append(copy);

console.log(copy.outerHTML);
console.log(document.querySelectorAll('.card').length);`,
    see: ['template-clone', 'append', 'create-element', 'document-fragment', 'structured-clone', 'make-memory-cards', 'import-node'],
    kw: '복사 복제 클론 똑같이 만들기 깊은 복사 얕은 복사',
    mdn: 'Web/API/Node/cloneNode',
  },
  {
    id: 'insert-adjacent-html', name: 'insertAdjacentHTML()', ko: 'HTML 을 자리 골라 넣기', cat: 'dom', lv: 3, kind: 'method',
    easy: 'HTML 문자열을 요소의 앞, 뒤, 안쪽 처음이나 끝에 넣어요. innerHTML 과 달리 원래 있던 내용은 그대로 둬요.',
    pro: "자리는 네 가지예요. 'beforebegin' 은 요소 바로 앞, 'afterbegin' 은 안쪽 맨 앞, 'beforeend' 는 안쪽 맨 끝, 'afterend' 는 요소 바로 뒤예요. 이미 있는 자식을 다시 만들지 않아서 innerHTML += 와 달리 리스너와 적던 값이 지켜져요. 글자만 넣는 insertAdjacentText 와 요소를 넣는 insertAdjacentElement 도 있어요.",
    tips: ['사용자가 적은 글을 넣으면 innerHTML 처럼 스크립트가 끼어들 수 있어요(XSS). 글자는 insertAdjacentText 로 넣어요.', "자리 이름을 틀리게 적으면 오류가 나요. 'beforeend' 를 가장 많이 써요.", "'beforebegin' 과 'afterend' 는 부모가 있는 요소에서만 돼요."],
    sig: 'el.insertAdjacentHTML(position, html)', params: [['position', "'beforebegin', 'afterbegin', 'beforeend', 'afterend' 가운데 하나"], ['html', '넣을 HTML 문자열']], ret: '없음 (undefined)',
    html: `<ul id="pack">
  <li>우산</li>
</ul>`,
    code: `const pack = document.querySelector('#pack');
const first = pack.firstElementChild;

pack.insertAdjacentHTML('beforeend', '<li>충전기</li>');
pack.insertAdjacentHTML('afterbegin', '<li>지도</li>');
pack.insertAdjacentHTML('beforebegin', '<h3>제주 여행 준비물</h3>');
pack.insertAdjacentHTML('afterend', '<p>내일은 비가 와요.</p>');

console.log(pack.children.length);
console.log(first === pack.children[1]);
console.log(document.body.firstElementChild);`,
    see: ['inner-html', 'append', 'before-after', 'template-clone', 'text-content', 'insert-adjacent-element', 'document-write'],
    kw: 'HTML 넣기 자리 지정 끼워 넣기 beforeend afterbegin insertAdjacentText 인서트',
    mdn: 'Web/API/Element/insertAdjacentHTML',
  },
  {
    id: 'template-clone', name: 'template 복사', ko: '틀을 복사해 찍어 내기', cat: 'dom', lv: 3, kind: 'idea', tok: ['content', 'importNode'],
    easy: 'template 태그 안에 적어 둔 HTML 틀을 복사해서 여러 번 찍어 내요. template 안의 내용은 화면에 보이지 않아요.',
    pro: 'template 의 content 는 DocumentFragment 예요. 그 안의 요소는 아직 문서에 속하지 않아서 그려지지 않고, 그 안의 script 도 돌지 않아요. content.cloneNode(true) 로 깊게 복사한 뒤 글자를 채워 append 해요. 넣고 나면 복사본은 비고 안의 자식만 옮겨 가니, 바꿀 것은 넣기 전에 바꿔요.',
    tips: ['template.content 를 복사하지 않고 바로 넣으면 한 번 넣은 뒤 틀이 비어 버려요.', '글자는 textContent 로 채우면 사용자 글이 섞여도 안전해요.', 'document.importNode(tpl.content, true) 로 복사하는 방법도 있어요.'],
    html: `<template id="row">
  <li><b class="city"></b> <span class="temp"></span>도</li>
</template>
<ul id="list"></ul>`,
    code: `const tpl = document.querySelector('#row');
const list = document.querySelector('#list');
const weather = [{ city: '서울', temp: 18 }, { city: '부산', temp: 21 }];

console.log(tpl.content);

for (const item of weather) {
  const row = tpl.content.cloneNode(true);
  row.querySelector('.city').textContent = item.city;
  row.querySelector('.temp').textContent = item.temp;
  list.append(row);
}
console.log(list.children.length);
console.log(tpl.content.children.length);`,
    see: ['clone-node', 'document-fragment', 'append', 'create-element', 'html:template'],
    kw: '템플릿 틀 찍어 내기 반복 목록 그리기 content importNode',
    mdn: 'Web/API/HTMLTemplateElement/content',
  },
  {
    id: 'closest', name: 'closest()', ko: '가장 가까운 조상 찾기', cat: 'dom', lv: 2, kind: 'method',
    easy: '요소에서 시작해 부모 쪽으로 올라가며 선택자에 맞는 가장 가까운 요소를 찾아요. 누른 단추가 든 카드를 찾을 때 자주 써요.',
    pro: "자기 자신부터 견주고, 맞지 않으면 부모, 그 부모로 올라가며 문서 맨 위까지 봐요. 끝까지 없으면 null 이에요. 이벤트 위임에서 event.target 이 단추 안의 아이콘일 때 closest('button') 으로 실제 단추를 찾는 식으로 많이 써요.",
    tips: ['자기 자신도 견줘요. 부모부터 찾으려면 el.parentElement.closest() 를 써요.', '찾지 못하면 null 이라서 속성을 읽기 전에 꼭 확인해요.', '아래쪽 자손을 찾을 때는 querySelector 를 써요. closest 는 위로만 가요.'],
    sig: 'el.closest(selector)', params: [['selector', "CSS 선택자 문자열. '.card', 'li'"]], ret: '찾은 요소(자기 자신 포함) 또는 null',
    html: `<div class="card" data-city="제주">
  <b>제주</b> 18도
  <button class="save"><span id="icon">+</span> 저장</button>
</div>
<p id="out"></p>`,
    code: `const icon = document.querySelector('#icon');
console.log(icon.closest('button'));
console.log(icon.closest('.card'));
console.log(icon.closest('span'));
console.log(icon.closest('table'));

document.addEventListener('click', (event) => {
  const btn = event.target.closest('.save');
  if (!btn) return;
  const card = btn.closest('.card');
  const out = document.querySelector('#out');
  out.textContent = \`저장했어요: \${card.dataset.city}\`;
  console.log(event.target, card);
});`,
    see: ['matches', 'parent-element', 'event-delegation', 'event-target', 'query-selector', 'dataset'],
    kw: '조상 찾기 부모 찾기 위로 가까운 요소 이벤트 위임 클로지스트',
    mdn: 'Web/API/Element/closest',
  },
  {
    id: 'matches', name: 'matches()', ko: '선택자에 맞는지 보기', cat: 'dom', lv: 3, kind: 'method',
    easy: '요소가 CSS 선택자에 맞는지 참 · 거짓으로 알려 줘요. 새로 찾는 것이 아니라 이미 가진 요소를 견줘요.',
    pro: '선택자 문법은 querySelector 와 같아서 :checked 같은 상태나 [type="checkbox"] 같은 속성 조건도 견줄 수 있어요. 선택자가 틀리면 SyntaxError 가 나요. 이벤트 위임에서 event.target 이 어떤 요소인지 가릴 때 쓰고, 위로 올라가며 찾아야 하면 closest 를 써요.',
    tips: ["matches('.packed') 처럼 점과 # 을 꼭 붙여요. 'packed' 만 적으면 packed 라는 태그를 찾아요.", 'class 하나만 볼 때는 classList.contains 가 더 짧아요.', '옛 코드의 webkitMatchesSelector 와 msMatchesSelector 는 matches 의 옛 이름이에요.'],
    sig: 'el.matches(selector)', params: [['selector', "견줄 CSS 선택자. '.packed', 'input:checked'"]], ret: '맞으면 true, 아니면 false',
    html: `<ul id="pack">
  <li class="packed">우산</li>
  <li>충전기</li>
</ul>
<label><input id="alarm" type="checkbox" checked> 비 소식 알림</label>`,
    code: `const items = document.querySelectorAll('#pack li');
items.forEach((li) => {
  const packed = li.matches('.packed');
  console.log(li.textContent, packed);
  if (packed) li.textContent += ' (챙김)';
});

const alarm = document.querySelector('#alarm');
console.log(alarm.matches(':checked'));
console.log(alarm.matches('input[type="checkbox"]'));
console.log(items[1].matches('li:last-child'));`,
    see: ['closest', 'query-selector', 'class-list', 'event-delegation', 'css:sel-attr-value'],
    kw: '선택자 확인 맞는지 검사 일치 매치 webkitMatchesSelector',
    mdn: 'Web/API/Element/matches',
  },
  {
    id: 'parent-element', name: 'parentElement · children', ko: '부모와 자식 요소', cat: 'dom', lv: 2, kind: 'prop', tok: ['parentElement', 'children', 'nextElementSibling', 'previousElementSibling', 'parentNode', 'childNodes', 'firstElementChild', 'lastElementChild', 'firstChild', 'lastChild', 'childElementCount', 'hasChildNodes'],
    easy: '요소의 부모, 자식, 바로 옆 형제 요소로 옮겨 다녀요. 새로 찾지 않고 나무를 따라 한 칸씩 움직여요.',
    pro: 'parentElement 는 부모 요소, children 은 자식 요소만 담은 살아 있는 HTMLCollection 이에요. nextElementSibling 과 previousElementSibling 은 바로 옆 형제 요소이고, 없으면 null 이에요. 이름에 Element 가 없는 childNodes 와 nextSibling 은 글자 노드와 주석까지 세요. parentNode 는 요소가 아닌 document 도 돌려줘요.',
    tips: ['nextSibling 은 줄바꿈 글자 노드를 줄 때가 많아요. 요소가 필요하면 nextElementSibling 을 써요.', 'children 은 배열이 아니라서 forEach 가 없어요. [...el.children] 로 바꿔 써요.', 'html 요소의 parentElement 는 null 이에요. 그 위의 document 는 요소가 아니기 때문이에요.'],
    html: `<ol id="route">
  <li>서울</li>
  <li id="now">부산</li>
  <li>제주</li>
</ol>`,
    css: '.on { background: #ffd65a; }',
    code: `const now = document.querySelector('#now');
console.log(now.parentElement);
console.log(now.parentElement.children);

console.log(now.previousElementSibling.textContent);
console.log(now.nextElementSibling.textContent);
console.log(now.nextSibling);

now.nextElementSibling.classList.add('on');
now.parentElement.firstElementChild.classList.add('on');`,
    see: ['closest', 'dom-tree', 'node-list', 'query-selector-all', 'before-after', 'sibling'],
    kw: '부모 자식 형제 다음 요소 이전 요소 parentNode childNodes firstElementChild nextSibling',
    mdn: 'Web/API/Node/parentElement',
  },
  {
    id: 'node-list', name: 'NodeList', ko: '찾은 요소 목록', cat: 'dom', lv: 3, kind: 'idea', tok: ['NodeList'],
    easy: 'querySelectorAll 이 돌려주는 요소 목록이에요. 배열처럼 길이와 번호가 있지만 배열은 아니에요.',
    pro: 'length, 번호로 꺼내기, forEach, for...of 는 되지만 map, filter, reduce 는 없어서 Array.from 이나 [...list] 로 바꿔 써요. querySelectorAll 의 NodeList 는 찾은 그때의 모습이라 문서가 바뀌어도 그대로예요. childNodes 의 NodeList 와 children, getElementsByClassName 이 주는 HTMLCollection 은 살아 있어서 문서를 따라 바뀌어요.',
    tips: ['살아 있는 목록을 번호로 돌면서 요소를 지우면 번호가 당겨져서 몇 개를 건너뛰어요.', 'NodeList 에 바로 textContent 를 넣어도 아무 일도 없어요. 요소를 하나씩 꺼내 바꿔요.', 'Array.from(list, (el) => el.textContent) 처럼 바꾸면서 한 번에 뽑을 수 있어요.'],
    html: `<ul id="cities">
  <li>서울</li>
  <li>부산</li>
</ul>`,
    code: `const cities = document.querySelector('#cities');
const snapshot = cities.querySelectorAll('li');
const live = cities.getElementsByTagName('li');
console.log(snapshot, live);

const li = document.createElement('li');
li.textContent = '제주';
cities.append(li);
console.log(snapshot.length, live.length);

console.log(Array.isArray(snapshot), typeof snapshot.map);
const names = Array.from(snapshot, (item) => item.textContent);
console.log(names);`,
    see: ['query-selector-all', 'parent-element', 'array-from', 'op-spread', 'array-for-each', 'iterator', 'array-like'],
    kw: '노드리스트 HTMLCollection 유사 배열 살아 있는 정적 목록 배열로 바꾸기',
    mdn: 'Web/API/NodeList',
  },
  {
    id: 'get-bounding-client-rect', name: 'getBoundingClientRect()', ko: '요소의 위치와 크기', cat: 'dom', lv: 3, kind: 'method',
    easy: '요소가 화면의 어디에 얼마만 한 크기로 있는지 알려 줘요. 보이는 화면의 왼쪽 위를 0 으로 잰 픽셀 값이에요.',
    pro: '돌려주는 DOMRect 에는 x, y, width, height 와 top, right, bottom, left 가 있어요. 값은 보이는 화면(뷰포트) 기준이라 스크롤하면 달라지고, 문서 맨 위 기준이 필요하면 window.scrollY 를 더해요. 크기는 padding 과 border 까지 담고 transform 으로 바뀐 모양도 반영해요. 소수점이 나올 수 있어요.',
    tips: ['display: none 인 요소는 모두 0 이 나와요.', 'offsetWidth 는 정수로 반올림하고 transform 을 무시해요. 정확한 크기는 이 메서드로 재요.', '스크롤하거나 창 크기가 바뀌면 다시 불러서 새로 재요.'],
    sig: 'el.getBoundingClientRect()', ret: '위치와 크기가 든 DOMRect',
    html: `<div id="box">
  <p id="note">오늘의 날씨</p>
</div>`,
    css: `#box {
  height: 120px;
  overflow: auto;
  border: 1px solid #ccd;
}
#note {
  margin: 40px 0 200px;
  padding: 8px;
  background: #ffd65a;
}`,
    code: `const box = document.querySelector('#box');
const note = document.querySelector('#note');

const before = note.getBoundingClientRect();
console.log(before);
const w = Math.round(before.width);
const h = Math.round(before.height);
note.textContent = \`오늘의 날씨 \${w} x \${h}\`;

box.scrollTop = 30;
const after = note.getBoundingClientRect();
console.log(before.top, after.top);
console.log(Math.round(before.top - after.top));`,
    see: ['scroll-into-view', 'scroll-to', 'get-computed-style', 'intersection-observer', 'event-scroll', 'event-resize', 'offset-props'],
    kw: '위치 크기 좌표 너비 높이 rect 바운딩 offsetTop offsetWidth 화면 위치 getClientRects',
    mdn: 'Web/API/Element/getBoundingClientRect',
  },
  {
    id: 'scroll-into-view', name: 'scrollIntoView()', ko: '요소가 보이게 스크롤', cat: 'dom', lv: 2, kind: 'method',
    easy: '요소가 화면에 보이도록 스크롤을 옮겨 줘요. 긴 목록에서 고른 줄로 데려갈 때 써요.',
    pro: "인수 없이 부르면 요소의 위쪽을 보이는 곳 맨 위에 맞춰요. { behavior: 'smooth', block: 'center' } 처럼 설정을 주면 부드럽게 움직이고 세로 자리를 고를 수 있어요. block 과 inline 에는 'start', 'center', 'end', 'nearest' 를 줘요. 요소를 품은 스크롤 상자와 창이 모두 함께 움직여요.",
    tips: ["block: 'nearest' 는 이미 다 보이면 움직이지 않아서 화면이 덜 튀어요.", '위에 고정된 머리글에 가려지면 CSS 의 scroll-margin-top 으로 여유를 줘요.', "부드럽게 옮기려면 behavior: 'smooth' 를 주거나 CSS 의 scroll-behavior 를 써요."],
    sig: 'el.scrollIntoView(options)', params: [['options', "{ behavior: 'smooth', block: 'center' } 같은 설정. 안 줘도 돼요"]], ret: '크롬은 스크롤이 끝나면 이행하는 프로미스(150부터), 사파리와 파이어폭스는 없음 (undefined)',
    html: `<button id="go">전주 찾기</button>
<ul id="cities">
  <li>서울</li>
  <li>부산</li>
  <li>제주</li>
  <li>강릉</li>
  <li id="jeonju">전주</li>
</ul>`,
    css: `#cities {
  height: 80px;
  overflow: auto;
  border: 1px solid #ccd;
}
#cities li { padding: 6px 0; }
.on { background: #ffd65a; }`,
    code: `const cities = document.querySelector('#cities');
const jeonju = document.querySelector('#jeonju');
console.log(cities.scrollTop);

document.querySelector('#go').addEventListener('click', () => {
  jeonju.scrollIntoView({ block: 'nearest' });
  jeonju.classList.add('on');
  console.log(cities.scrollTop);
});`,
    see: ['scroll-to', 'get-bounding-client-rect', 'focus', 'css:scroll-behavior', 'css:scroll-margin'],
    kw: '스크롤 이동 보이게 하기 화면으로 데려가기 앵커 smooth 스크롤인투뷰',
    mdn: 'Web/API/Element/scrollIntoView',
  },
  {
    id: 'scroll-to', name: 'scrollTo()', ko: '스크롤 자리 옮기기', cat: 'dom', lv: 2, kind: 'method', tok: ['scrollTo', 'scrollBy'],
    easy: '스크롤을 정한 자리로 옮겨요. scrollBy 는 지금 자리에서 그만큼 더 옮겨요.',
    pro: "window 와 스크롤되는 요소 모두에 있어요. scrollTo(x, y) 처럼 좌표를 주거나 { top, left, behavior: 'smooth' } 객체를 줘요. 지금 자리는 창이면 window.scrollY, 요소면 el.scrollTop 으로 읽어요. 끝을 넘는 값을 주면 끝에서 멈춰요.",
    tips: ["맨 위로 가는 단추는 window.scrollTo({ top: 0, behavior: 'smooth' }) 로 만들어요.", 'CSS 의 scroll-behavior: smooth 를 주면 behavior 를 안 적어도 부드럽게 움직여요.', '넘치는 내용이 없어서 스크롤이 생기지 않으면 아무 일도 없어요.'],
    sig: 'target.scrollTo(options)', params: [['options', '{ top, left, behavior } 객체. scrollTo(x, y) 처럼 좌표 둘을 줘도 돼요']], ret: '크롬은 스크롤이 끝나면 이행하는 프로미스(150부터), 사파리와 파이어폭스는 없음 (undefined)',
    html: `<div id="box">
  <p>서울</p>
  <p>부산</p>
  <p>제주</p>
  <p>강릉</p>
  <p>전주</p>
</div>
<button id="up">맨 위로</button>
<button id="down">아래로</button>`,
    css: `#box {
  height: 80px;
  overflow: auto;
  padding: 0 12px;
  border: 1px solid #ccd;
}`,
    code: `const box = document.querySelector('#box');
console.log(box.scrollTop);

box.scrollTo(0, 60);
console.log(box.scrollTop);

box.scrollBy(0, 20);
console.log(box.scrollTop);

document.querySelector('#up').addEventListener('click', () => {
  box.scrollTo({ top: 0, behavior: 'smooth' });
});
document.querySelector('#down').addEventListener('click', () => {
  box.scrollBy({ top: 40, behavior: 'smooth' });
});`,
    see: ['scroll-into-view', 'get-bounding-client-rect', 'event-scroll', 'window', 'css:scroll-behavior', 'event-scrollend', 'make-back-to-top'],
    kw: '스크롤이동 맨 위로 scrollBy scrollTop scrollY 스크롤위치 스크롤투',
    mdn: 'Web/API/Window/scrollTo',
  },
  {
    id: 'focus', name: 'focus() · blur()', ko: '입력 칸에 커서 두기', cat: 'dom', lv: 2, kind: 'method', tok: ['focus', 'blur'],
    easy: 'focus 는 입력 칸이나 단추를 골라서 키보드로 바로 쓸 수 있게 해요. 이렇게 고른 상태를 초점(포커스)이라고 하고, blur 는 초점을 풀어요.',
    pro: '초점을 받는 것은 입력 칸, 단추, href 가 있는 a 같은 요소와 tabindex 를 준 요소예요. 지금 초점을 가진 요소는 document.activeElement 로 알 수 있어요. focus({ preventScroll: true }) 는 그 요소로 화면을 스크롤하지 않아요. 숨겼거나 disabled 인 요소는 초점을 받지 못해요.',
    tips: ['페이지를 열자마자 초점을 옮기면 화면 낭독기를 쓰는 사람이 길을 잃을 수 있어요.', 'div 처럼 초점을 못 받는 요소는 tabindex="-1" 을 붙이면 focus() 로 옮길 수 있어요.', '초점을 받은 요소는 CSS 의 :focus-visible 로 테두리를 꾸며요.'],
    sig: 'el.focus(options)', params: [['options', '{ preventScroll: true } 처럼 주는 설정. 안 줘도 돼요']], ret: '없음 (undefined)',
    html: `<input id="place" placeholder="가고 싶은 도시를 적고 Enter">
<button id="go">도시 칸으로</button>`,
    code: `const input = document.querySelector('#place');
console.log(document.activeElement);

document.querySelector('#go').addEventListener('click', () => {
  input.focus();
  console.log(document.activeElement);
});

input.addEventListener('keydown', (event) => {
  // 한글을 조합하는 중에 누른 Enter 는 넘겨요
  if (event.key !== 'Enter' || event.isComposing) return;
  console.log('적은 도시:', input.value);
  input.blur();
  console.log(document.activeElement);
});`,
    see: ['input-value', 'event-focus', 'event-keydown', 'css:focus-visible', 'html:attr-tabindex', 'html:attr-autofocus', 'active-element', 'css:focus'],
    kw: '포커스 커서 두기 선택 activeElement 블러 초점 키보드',
    mdn: 'Web/API/HTMLElement/focus',
  },
  {
    id: 'element-hidden', name: 'hidden (속성)', ko: '요소 숨기기', cat: 'dom', lv: 2, kind: 'prop', tok: ['hidden'],
    easy: 'el.hidden 에 true 를 넣으면 요소가 화면에서 사라지고, false 를 넣으면 다시 보여요.',
    pro: 'HTML 의 hidden 속성과 이어져 있어서 true 를 넣으면 hidden 속성이 붙고 false 면 빠져요. 브라우저 기본 CSS 가 [hidden] 에 display: none 을 줘서 자리도 차지하지 않아요. 그래서 CSS 로 display 를 따로 준 요소는 hidden 을 붙여도 보일 수 있어요. 지우는 것이 아니라서 다시 보여 줘도 안의 상태가 그대로예요.',
    tips: ['.card { display: flex } 처럼 display 를 준 요소는 hidden 이 먹지 않아요. CSS 에 [hidden] { display: none !important; } 를 더해요.', 'el.hidden = !el.hidden 한 줄로 보였다 숨겼다 해요.', '숨긴 요소는 화면 낭독기도 읽지 않아요.'],
    html: `<button id="btn">자세히 보기</button>
<p id="info" hidden>내일은 비가 와요. 우산을 챙겨요.</p>`,
    code: `const info = document.querySelector('#info');
const btn = document.querySelector('#btn');
console.log(info.hidden, getComputedStyle(info).display);

btn.addEventListener('click', () => {
  info.hidden = !info.hidden;
  btn.textContent = info.hidden ? '자세히 보기' : '접기';
  console.log('숨김:', info.hidden);
});`,
    see: ['class-list', 'style', 'remove', 'dialog-show-modal', 'html:attr-hidden', 'css:display'],
    kw: '숨기기 보이기 감추기 display none 토글 히든',
    mdn: 'Web/API/HTMLElement/hidden',
  },
  {
    id: 'element-animate', name: 'el.animate()', ko: 'JS 로 움직임 주기', cat: 'dom', lv: 3, since: 2020, kind: 'method', tok: ['animate'],
    easy: 'CSS 의 @keyframes 처럼 움직임을 JS 에서 바로 만들어요. 어떻게 바뀔지와 얼마 동안 할지를 넣어요.',
    pro: "첫 인수는 바뀔 모습을 차례로 적은 배열(키프레임)이고, 둘째는 { duration, iterations, easing, fill } 같은 설정이에요. 돌려받은 Animation 객체로 pause, play, reverse, cancel 을 부르고, finished 프로미스로 끝난 때를 알아요. 끝나면 원래 스타일로 돌아가니, 마지막 모습을 남기려면 fill: 'forwards' 를 주거나 끝난 뒤 스타일을 직접 넣어요.",
    tips: ["duration 은 밀리초 숫자예요. CSS 처럼 '1s' 를 적으면 오류가 나요.", '움직임을 줄여 달라고 설정한 사용자를 위해 prefers-reduced-motion 을 확인해요.', 'transform 과 opacity 를 움직이면 가장 부드러워요.'],
    sig: 'el.animate(keyframes, options)', params: [['keyframes', '[{ opacity: 0 }, { opacity: 1 }] 처럼 바뀔 모습을 차례로 적은 배열'], ['options', '{ duration: 400, iterations: 2 } 같은 설정. 숫자만 주면 duration 이에요']], ret: 'Animation 객체',
    html: `<button id="btn">좋아요</button>
<span id="badge">0</span>`,
    css: `#badge {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 99px;
  background: #ffd65a;
}`,
    code: `const btn = document.querySelector('#btn');
const badge = document.querySelector('#badge');
const pop = [
  { transform: 'scale(1)' },
  { transform: 'scale(1.5)' },
  { transform: 'scale(1)' },
];

const fade = badge.animate([{ opacity: 0 }, { opacity: 1 }], 800);
console.log(fade.playState);

btn.addEventListener('click', async () => {
  badge.textContent = Number(badge.textContent) + 1;
  const anim = badge.animate(pop, { duration: 400, easing: 'ease-out' });
  await anim.finished;
  console.log('좋아요:', badge.textContent, anim.playState);
});`,
    see: ['style', 'request-animation-frame', 'css:at-keyframes', 'css:animation', 'css:transition', 'css:mq-prefers-reduced-motion', 'animation-control', 'animation-finished'],
    kw: '애니메이션 움직임 Web Animations API 키프레임 효과 애니메이트',
    mdn: 'Web/API/Element/animate',
  },
  {
    id: 'dialog-show-modal', name: 'dialog.showModal()', ko: '대화 상자 띄우기', cat: 'dom', lv: 2, kind: 'method', manual: true, tok: ['showModal', 'close'],
    easy: 'dialog 요소를 화면 가운데에 띄우고 뒤쪽은 누를 수 없게 막아요. 닫을 때는 close 를 불러요.',
    pro: 'showModal 로 연 dialog 는 맨 위 층(top layer)에 올라가고, 나머지 문서는 누르거나 초점을 둘 수 없게 돼요. ::backdrop 으로 뒤 배경을 꾸미고, Esc 키를 누르면 닫혀요. show() 는 뒤를 막지 않고 그냥 보여 줘요. close(값) 으로 닫으면 그 값이 returnValue 에 남고 close 이벤트가 일어나요.',
    tips: ['form method="dialog" 안의 단추를 누르면 JS 없이 닫히고, 그 단추의 value 가 returnValue 에 남아요.', 'Esc 로 닫으면 브라우저에 따라 전에 남은 returnValue 가 그대로일 수 있어요. 열기 전에 빈 문자열로 비워 둬요.', 'open 속성을 직접 붙이면 뒤가 막히지 않는 그냥 창이 돼요. 모달은 showModal 로 열어요.'],
    sig: 'dialog.showModal()', ret: '없음 (undefined)',
    html: `<button id="open">여행 기록 지우기</button>
<dialog id="box" aria-label="여행 기록 지우기">
  <p>제주 여행 기록을 지울까요?</p>
  <form method="dialog">
    <button value="no">취소</button>
    <button value="yes">지우기</button>
  </form>
</dialog>
<p id="out"></p>`,
    css: `dialog {
  border: none;
  border-radius: 12px;
}
dialog::backdrop { background: rgb(0 0 0 / 0.4); }`,
    code: `const box = document.querySelector('#box');
const out = document.querySelector('#out');

document.querySelector('#open').addEventListener('click', () => {
  box.returnValue = '';
  box.showModal();
  console.log('열림:', box.open);
});

box.addEventListener('close', () => {
  out.textContent = box.returnValue === 'yes' ? '지웠어요' : '지우지 않았어요';
  console.log('닫힘:', box.returnValue || '값 없음');
});`,
    see: ['alert', 'element-hidden', 'focus', 'html:dialog', 'html:attr-inert', 'css:backdrop', 'event-dialog-close', 'msg-dialog-open'],
    kw: '모달 팝업 대화 상자 다이얼로그 창 띄우기 닫기 returnValue',
    since: 2022,
    mdn: 'Web/API/HTMLDialogElement/showModal',
  },
  {
    id: 'document-fragment', name: 'DocumentFragment', ko: '문서 조각', cat: 'dom', lv: 3, kind: 'class', tok: ['createDocumentFragment', 'DocumentFragment'],
    easy: '화면에 보이지 않는 임시 상자예요. 요소를 여기에 모아 두었다가 한 번에 문서에 넣어요.',
    pro: '부모 없이 혼자 있는 가벼운 노드 나무예요. 조각을 append 하면 조각 자신이 아니라 안의 자식들만 옮겨 가고 조각은 비어요. 문서 밖에 있어서 조각을 고치는 동안에는 화면에 아무 영향이 없어요. new DocumentFragment() 로도 만들 수 있고, template 의 content 도 DocumentFragment 예요.',
    tips: ['한 번 넣은 조각은 비어요. 같은 내용을 또 넣으려면 넣기 전에 cloneNode(true) 로 복사해 둬요.', '요소 몇 개는 append(...items) 처럼 한 번에 넣어도 돼요.', '조각 안의 요소도 querySelector 로 찾을 수 있어요.'],
    sig: 'document.createDocumentFragment()', ret: '빈 DocumentFragment',
    html: '<ul id="cities"></ul>',
    code: `const cities = document.querySelector('#cities');
const frag = document.createDocumentFragment();

for (const name of ['서울', '부산', '제주', '강릉', '전주']) {
  const li = document.createElement('li');
  li.textContent = name;
  frag.append(li);
}
console.log(frag, frag.childNodes.length);
console.log(cities.children.length);

cities.append(frag);
console.log(cities.children.length, frag.childNodes.length);`,
    see: ['create-element', 'append', 'template-clone', 'clone-node', 'node-list'],
    kw: '문서 조각 프래그먼트 한꺼번에 추가 묶어서 넣기 createDocumentFragment',
    mdn: 'Web/API/DocumentFragment',
  },
] satisfies JsEntry[]

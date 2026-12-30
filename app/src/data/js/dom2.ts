// 화면 다루기 (더 보기): 폼 값, 노드 넣고 바꾸기, 크기와 스크롤, 팝오버, 그림자 DOM 과 나만의 태그
import type { JsEntry } from '../../types'

export default [
  {
    id: 'document-title', name: 'document.title', ko: '탭 제목 읽고 바꾸기', cat: 'dom', lv: 2, kind: 'prop',
    easy: '브라우저 탭에 보이는 페이지 제목을 읽거나 바꿔요. HTML 의 title 태그에 적은 글자와 이어져 있어요.',
    pro: '문서의 첫 title 요소에 든 글자를 돌려주는데, 앞뒤 공백은 지우고 이어진 공백은 한 칸으로 줄여요. 값을 넣으면 그 title 요소의 글자가 바뀌고, title 요소가 없으면 head 안에 새로 만들어 넣어요. head 도 없으면 아무 일도 하지 않아요. title 요소가 없는 문서에서 읽으면 빈 문자열이에요.',
    tips: ['탭에는 맨 바깥 페이지의 제목만 보여요. iframe 안에서 바꾼 제목은 탭에 나오지 않아요.', "'(3) 나의 여행 기록' 처럼 앞에 숫자를 붙이면 다른 탭을 보던 사람도 새 소식을 알아채요.", '한 페이지 안에서 화면만 바꾸는 앱도 화면마다 제목을 바꿔요. 지금 어느 화면인지 알려 주는 표지가 돼요.'],
    html: `<button id="btn">새 날씨 알림</button>
<p id="out"></p>`,
    code: `const titleEl = document.querySelector('title');
console.log(document.title);

document.title = '나의 여행 기록';
console.log(titleEl.textContent);

titleEl.textContent = '  제주   여행  ';
console.log(document.title, document.title.length);

let unread = 0;
const out = document.querySelector('#out');
document.querySelector('#btn').addEventListener('click', () => {
  unread += 1;
  document.title = \`(\${unread}) 나의 여행 기록\`;
  out.textContent = \`탭 제목: \${document.title}\`;
  console.log(document.title);
});`,
    see: ['document', 'event-visibility', 'history', 'text-content', 'html:title'],
    kw: '제목 탭 제목 탭 이름 타이틀 페이지 제목 바꾸기 알림 숫자 title 태그',
    mdn: 'Web/API/Document/title',
  },
  {
    id: 'get-elements-by-class-name', name: 'getElementsByClassName()', ko: 'class 로 모두 찾기', cat: 'dom', lv: 2, kind: 'method', tok: ['getElementsByClassName', 'getElementsByTagName'],
    easy: 'class 이름으로 요소를 모두 찾아 목록으로 돌려줘요. 이름 앞에 점을 붙이지 않고 그대로 적어요.',
    pro: "문서 순서대로 요소를 담은 살아 있는 HTMLCollection 을 돌려줘요. 나중에 그 class 를 가진 요소가 생기거나 class 가 빠지면 목록도 바로 따라 바뀌어요. 'todo done' 처럼 띄어 적으면 두 class 를 모두 가진 요소만 찾아요. 요소에서 부르면 그 요소의 자손에서만 찾아요. 같은 무리의 getElementsByTagName 은 태그 이름으로 찾아요.",
    tips: ['목록을 번호로 돌면서 그 class 를 빼면 목록이 바로 줄어서 몇 개를 건너뛰어요. [...list] 로 복사한 뒤 돌려요.', 'HTMLCollection 에는 forEach 가 없어요. for...of 로 돌거나 Array.from 으로 바꿔 써요.', "getElementsByClassName('.todo') 처럼 점을 붙이면 하나도 찾지 못해요."],
    sig: 'el.getElementsByClassName(names)', params: [['names', "점 없이 적은 class 이름. 'todo done' 처럼 띄어 적으면 모두 가진 요소만 찾아요"]], ret: '찾은 요소를 담은 살아 있는 HTMLCollection',
    html: `<ul id="pack">
  <li class="todo">우산</li>
  <li class="todo">충전기</li>
  <li class="todo">물병</li>
  <li>지도</li>
</ul>`,
    css: `.done {
  color: #666;
  text-decoration: line-through;
}`,
    code: `const todo = document.getElementsByClassName('todo');
const snapshot = document.querySelectorAll('.todo');
console.log(todo, snapshot.length);

// 바꿀 때마다 목록이 줄어서 번호가 하나씩 밀려요
for (let i = 0; i < todo.length; i++) {
  todo[i].classList.replace('todo', 'done');
}
console.log(todo.length, todo[0].textContent);

for (const li of [...todo]) {
  li.classList.replace('todo', 'done');
}
console.log(todo.length, snapshot.length);
console.log(document.getElementsByClassName('.todo').length);`,
    see: ['query-selector-all', 'node-list', 'get-element-by-id', 'class-list', 'css:sel-class', 'html:attr-class'],
    kw: '클래스 이름으로 찾기 여러 개 찾기 HTMLCollection 살아 있는 목록 getElementsByTagName 겟엘리먼츠바이클래스네임',
    mdn: 'Web/API/Document/getElementsByClassName',
  },
  {
    id: 'inner-text', name: 'innerText', ko: '화면에 보이는 글자', cat: 'dom', lv: 2, kind: 'prop',
    easy: '요소 안의 글자를 화면에 보이는 모습대로 읽어요. 숨긴 글자는 빠지고, 줄이 바뀐 곳은 줄바꿈으로 나와요.',
    pro: 'CSS 를 따져서 사람이 보는 글자를 만들어 줘요. display: none 이나 visibility: hidden 인 글자는 빠지고, text-transform 으로 바뀐 대문자가 그대로 나오고, br 과 문단 사이는 줄바꿈 글자가 돼요. 요소 자신이 그려지지 않은 상태(display: none, 문서 밖)면 CSS 를 따지지 않아서 숨긴 글자까지 나와요. 값을 넣으면 줄바꿈은 br 요소로, 나머지는 글자 그대로 들어가요.',
    tips: ['여러 요소를 되풀이해 읽을 때는 textContent 를 써요. innerText 는 읽을 때마다 화면 배치를 계산해서 느려요.', "값을 넣을 때 '\\n' 은 br 이 돼요. textContent 에 넣은 '\\n' 은 CSS 를 주지 않으면 띄어쓰기 한 칸으로 보여요.", '넣은 값에 태그가 있어도 글자 그대로 들어가요. 사용자가 적은 글을 넣어도 안전해요.'],
    html: `<p id="msg">날씨: <b>sunny</b><br>기온 18도<span hidden> (밤에 비)</span></p>
<p id="out"></p>`,
    css: 'b { text-transform: uppercase; }',
    code: `const msg = document.querySelector('#msg');
console.log(msg.innerText);
console.log(msg.textContent);

msg.hidden = true;
console.log(msg.innerText);
msg.hidden = false;

const out = document.querySelector('#out');
out.innerText = '서울: 맑음\\n부산: <b>흐림</b>';
console.log(out.innerHTML);`,
    see: ['text-content', 'inner-html', 'outer-html', 'element-hidden', 'get-selection', 'css:text-transform'],
    kw: '보이는 글자 텍스트 이너텍스트 줄바꿈 br 숨긴 글자 화면 글자',
    mdn: 'Web/API/HTMLElement/innerText',
  },
  {
    id: 'outer-html', name: 'outerHTML', ko: '요소까지 담은 HTML', cat: 'dom', lv: 3, kind: 'prop',
    easy: '요소 자신의 태그까지 담은 HTML 을 문자열로 읽어요. 값을 넣으면 요소가 통째로 그 HTML 로 바뀌어요.',
    pro: '읽으면 요소의 여는 태그와 닫는 태그, 그 안의 자손까지 HTML 문자열로 만들어 줘요. 값을 넣으면 문자열을 HTML 로 해석해 만든 노드로 그 요소를 통째로 바꿔 끼워요. 이때 변수는 떼어 낸 옛 요소를 그대로 가리켜요. 부모가 없는 요소에 넣으면 아무 일도 없고, html 요소처럼 부모가 문서이면 NoModificationAllowedError 가 나요.',
    tips: ['outerHTML 에 값을 넣은 뒤에는 새 요소를 querySelector 로 다시 찾아야 해요.', '만들어 둔 요소로 바꿀 때는 replaceWith 를 써요. 문자열을 다시 해석하지 않아서 그 요소에 건 리스너가 남아요.', '오류를 찾을 때 console.log(el.outerHTML) 로 찍으면 지금 붙은 속성과 class 가 한눈에 보여요.'],
    html: `<ul id="days">
  <li id="mon" class="sunny" data-temp="18">월: 맑음</li>
  <li id="tue">화: 흐림</li>
</ul>`,
    css: '.rain { color: #3451c6; }',
    code: `const mon = document.querySelector('#mon');
console.log(mon.innerHTML);
console.log(mon.outerHTML);

const tue = document.querySelector('#tue');
tue.outerHTML = '<li id="tue" class="rain"><b>화: 비</b></li>';
console.log(tue.isConnected, tue.textContent);

const fresh = document.querySelector('#tue');
console.log(fresh.outerHTML);
console.log(document.querySelector('#days').children.length);`,
    see: ['inner-html', 'replace-with', 'text-content', 'insert-adjacent-html', 'clone-node'],
    kw: '바깥 HTML 아우터에이치티엠엘 요소 통째로 바꾸기 HTML 문자열 직렬화 태그까지',
    mdn: 'Web/API/Element/outerHTML',
  },
  {
    id: 'element-checked', name: 'checked (체크 상자)', ko: '체크 상태 읽고 쓰기', cat: 'dom', lv: 2, kind: 'prop', tok: ['checked', 'defaultChecked', 'indeterminate'],
    easy: '체크 상자나 라디오 단추가 골라졌는지 참 · 거짓으로 알려 줘요. true 나 false 를 넣으면 켜고 꺼요.',
    pro: 'el.checked 는 지금 상태이고, HTML 에 적은 checked 속성은 처음 상태라서 JS 로는 defaultChecked 와 이어져요. 사용자가 누르거나 JS 로 checked 를 바꾼 뒤에는 속성을 고쳐도 화면이 따라오지 않아요. JS 로 바꿀 때는 input 과 change 이벤트가 일어나지 않아요. 같은 name 의 라디오는 하나를 켜면 나머지가 꺼지고, indeterminate 는 반쯤 고른 모양만 보여 줄 뿐 checked 값은 그대로예요.',
    tips: ["켜졌는지는 value 가 아니라 checked 로 봐요. value 는 켜도 꺼도 같고, 안 적으면 'on' 이에요.", "setAttribute('checked', '') 는 처음 상태(defaultChecked)를 바꿔요. 한 번 눌린 뒤에는 화면이 따라오지 않으니 el.checked 로 바꿔요.", '라디오 묶음에서 고른 것은 input[name="sky"]:checked 선택자로 찾아요.'],
    html: `<label><input id="umbrella" type="checkbox" checked> 우산</label>
<label><input id="hat" type="checkbox"> 모자</label>
<p>
  <label><input type="radio" name="sky" value="맑음" checked> 맑음</label>
  <label><input type="radio" name="sky" value="비"> 비</label>
</p>
<p id="out"></p>`,
    code: `const umbrella = document.querySelector('#umbrella');
const hat = document.querySelector('#hat');
console.log(umbrella.checked, hat.checked, hat.value);

hat.checked = true;
console.log(hat.checked, hat.defaultChecked);

const rain = document.querySelector('input[value="비"]');
rain.checked = true;
const picked = document.querySelector('input[name="sky"]:checked');
console.log(picked.value);

const out = document.querySelector('#out');
document.addEventListener('change', () => {
  const sky = document.querySelector('input[name="sky"]:checked').value;
  const pack = umbrella.checked ? '챙김' : '안 챙김';
  out.textContent = \`날씨: \${sky}, 우산: \${pack}\`;
  console.log(sky, umbrella.checked);
});`,
    see: ['input-value', 'event-input', 'form-elements', 'html:input-checkbox', 'html:input-radio', 'css:checked'],
    kw: '체크박스 라디오 체크 여부 골랐는지 켜기 끄기 defaultChecked indeterminate 체크드',
    mdn: 'Web/API/HTMLInputElement/checked',
  },
  {
    id: 'select-options', name: 'select.options · selectedIndex', ko: 'select 값과 항목', cat: 'dom', lv: 2, kind: 'prop', tok: ['options', 'selectedIndex', 'selectedOptions'],
    easy: 'select 에서 지금 고른 값과 번호를 읽고 바꿔요. options 로 항목 목록을 보거나 새 항목을 넣을 수도 있어요.',
    pro: 'value 는 골라진 첫 option 의 value 이고, value 속성이 없는 option 은 글자를 값으로 써요. selectedIndex 는 그 option 의 번호예요. 목록에 없는 값을 value 에 넣으면 아무것도 고르지 않은 상태가 되어 value 는 빈 문자열, selectedIndex 는 -1 이에요. options 는 살아 있는 HTMLOptionsCollection 이라 add 로 넣고 remove(번호) 로 빼요. multiple 이면 selectedOptions 로 고른 것을 모두 읽어요.',
    tips: ['JS 로 value 나 selectedIndex 를 바꿔도 change 이벤트는 일어나지 않아요.', '고른 항목의 보이는 글자는 value 가 아니라 options[selectedIndex].text 로 읽어요.', "new Option('강릉', 'gangneung') 처럼 만들면 글자와 값을 한 번에 정한 option 이 생겨요."],
    html: `<label for="city">도시</label>
<select id="city">
  <option value="seoul">서울</option>
  <option value="busan" selected>부산</option>
  <option>제주</option>
</select>
<p id="out"></p>`,
    code: `const city = document.querySelector('#city');
console.log(city.value, city.selectedIndex);
console.log(city.options.length, city.options[2].value);

city.options.add(new Option('강릉', 'gangneung'));
city.value = 'gangneung';
console.log(city.selectedIndex, city.selectedOptions[0].text);

city.value = 'jeonju';
console.log(city.selectedIndex, city.value === '');

city.selectedIndex = 1;
const out = document.querySelector('#out');
city.addEventListener('change', () => {
  const picked = city.options[city.selectedIndex];
  out.textContent = \`\${picked.text} (\${city.value})\`;
  console.log(city.value, city.selectedIndex);
});`,
    see: ['input-value', 'event-input', 'form-elements', 'create-element', 'html:select', 'html:option'],
    kw: '셀렉트 드롭다운 고르기 목록 옵션 고른 값 선택된 항목 selectedOptions new Option 콤보 상자 선택한값',
    mdn: 'Web/API/HTMLSelectElement',
  },
  {
    id: 'form-elements', name: 'form.elements', ko: '폼 안의 칸 모음', cat: 'dom', lv: 3, kind: 'prop', tok: ['elements', 'namedItem'],
    easy: '폼 안의 입력 칸, 단추, select 를 모두 담은 목록이에요. name 으로 칸을 바로 꺼낼 수 있어요.',
    pro: '살아 있는 HTMLFormControlsCollection 이에요. input, select, textarea, button, fieldset, output 을 문서 순서로 담고, form 속성으로 폼 바깥에서 이어진 칸도 들어가요. 다만 type="image" 인 input 은 빠져요. elements.city 처럼 name 이나 id 로 꺼내고, 같은 name 이 여럿이면 RadioNodeList 가 와요. 그 value 는 골라진 라디오의 value 이고, 값을 넣으면 그 value 를 가진 라디오가 골라져요.',
    tips: ['form.city 처럼 폼에서 바로 꺼낼 수도 있어요. 다만 name 이 submit 인 칸이 있으면 form.submit() 이 가려져 오류가 나요.', 'name 이 없어도 id 가 있으면 elements 로 꺼낼 수 있어요. 다만 FormData 에는 name 이 있는 칸만 모여요.', '[...form.elements] 로 배열로 바꾸면 모든 칸을 한 번에 막거나 비울 수 있어요.'],
    html: `<form id="trip">
  <label>도시 <input name="city" value="제주"></label>
  <label>며칠 <input name="days" type="number" value="3"></label>
  <label><input type="radio" name="sky" value="맑음" checked> 맑음</label>
  <label><input type="radio" name="sky" value="비"> 비</label>
  <button>저장</button>
</form>
<p id="out"></p>`,
    code: `const form = document.querySelector('#trip');
const fields = form.elements;
console.log(fields.length);
console.log(fields.city.value, fields.days.valueAsNumber);
console.log(fields.sky, fields.sky.value);

fields.sky.value = '비';
console.log(fields.namedItem('sky').value);

const out = document.querySelector('#out');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const { city, days, sky } = fields;
  out.textContent = \`\${city.value}에서 \${days.value}일, \${sky.value}\`;
  console.log([...fields].map((el) => el.type));
});`,
    see: ['form-data', 'event-submit', 'input-value', 'element-checked', 'select-options', 'html:form', 'event-reset', 'input-labels'],
    kw: '폼 요소 입력 칸 모음 이름으로 찾기 RadioNodeList namedItem HTMLFormControlsCollection 폼 컨트롤',
    mdn: 'Web/API/HTMLFormElement/elements',
  },
  {
    id: 'remove-attribute', name: 'removeAttribute() · toggleAttribute()', ko: '속성 지우고 켜고 끄기', cat: 'dom', lv: 2, kind: 'method', tok: ['removeAttribute', 'toggleAttribute', 'hasAttribute'],
    easy: 'HTML 속성을 지우거나, 있는지 보거나, 넣었다 뺐다 해요. disabled 처럼 있기만 하면 켜지는 속성을 끌 때 꼭 필요해요.',
    pro: 'removeAttribute 는 속성을 통째로 지우고, 없는 속성이어도 오류 없이 넘어가요. hasAttribute 는 값과 상관없이 속성이 있는지만 봐요. toggleAttribute(이름) 은 없으면 빈 값으로 넣고 있으면 지우며, 끝난 뒤 속성이 있으면 true 를 돌려줘요. 둘째 인수에 true 를 주면 넣기만, false 를 주면 지우기만 해요. HTML 요소에서는 속성 이름의 대소문자를 가리지 않아요.',
    tips: ['disabled="false" 도 켜진 상태예요. 불리언 속성은 값이 아니라 있는지 없는지로 정해져요.', "removeAttribute('class') 는 class 를 모두 지워요. 하나만 빼려면 classList.remove 를 써요.", 'disabled, hidden, required 는 el.disabled = false 로 꺼도 속성이 지워져요. checked 와 selected 는 지금 상태만 바뀌고 속성은 남아요.'],
    sig: 'el.removeAttribute(name)', params: [['name', "지울 속성 이름. 'disabled', 'open', 'title'"], ['force', 'toggleAttribute(name, force) 의 둘째 값. true 면 넣기만, false 면 지우기만 해요']], ret: 'removeAttribute 는 없음, toggleAttribute 와 hasAttribute 는 참 · 거짓',
    html: `<button id="save" disabled="false">저장</button>
<details id="info" open>
  <summary>제주 날씨</summary>
  <p>내일은 비가 와요.</p>
</details>`,
    code: `const save = document.querySelector('#save');
const attr = save.getAttribute('disabled');
console.log(\`disabled="\${attr}" 이면 막힘: \${save.disabled}\`);

save.removeAttribute('disabled');
console.log(save.hasAttribute('disabled'), save.disabled);
console.log(save.removeAttribute('title'));

const info = document.querySelector('#info');
console.log(info.toggleAttribute('open'), info.open);
console.log(info.toggleAttribute('open'), info.open);
console.log(info.toggleAttribute('open', true), info.open);`,
    see: ['get-attribute', 'class-list', 'element-hidden', 'dataset', 'html:idea-attr', 'html:attr-disabled'],
    kw: '속성 지우기 속성 삭제 속성 있는지 토글 불리언 속성 끄기 hasAttribute 리무브어트리뷰트',
    mdn: 'Web/API/Element/removeAttribute',
  },
  {
    id: 'create-text-node', name: 'createTextNode()', ko: '글자 노드 만들기', cat: 'dom', lv: 3, kind: 'method',
    easy: '글자만 든 노드를 만들어요. 넣은 글자에 태그가 있어도 태그가 되지 않고 글자 그대로 들어가요.',
    pro: "Text 노드를 만들어 돌려줘요. 넣은 문자열은 HTML 로 해석되지 않아요. 노드의 data 를 바꾸면 그 글자만 바뀌고 옆의 요소는 건드리지 않아서, 자주 바뀌는 숫자만 고칠 때 좋아요. append 에 문자열을 넣어도 안에서 Text 노드가 만들어지고, new Text('글자') 로도 만들 수 있어요. 붙어 있는 Text 노드 여럿은 부모에서 normalize() 를 부르면 하나로 합쳐져요.",
    tips: ['글자 노드에는 class 나 style 을 줄 수 없어요. 꾸미려면 span 같은 요소로 감싸요.', 'textContent 를 바꾸면 안의 요소까지 지워지지만, Text 노드의 data 만 바꾸면 옆 요소는 그대로예요.', '글자 노드는 children 에는 없고 childNodes 에만 보여요.'],
    sig: 'document.createTextNode(data)', params: [['data', '노드에 담을 글자. 태그를 적어도 글자 그대로 들어가요']], ret: '새 Text 노드',
    html: `<p id="temp"><b>서울</b> 기온: </p>
<button id="up">1도 올리기</button>`,
    code: `const temp = document.querySelector('#temp');
const degree = document.createTextNode('18');
temp.append(degree, '도');
console.log(degree, degree.nodeType);
console.log(temp.childNodes.length, temp.children.length);

const note = document.createTextNode(' <i>맑음</i>');
temp.append(note);
console.log(temp.textContent);

document.querySelector('#up').addEventListener('click', () => {
  degree.data = Number(degree.data) + 1;
  console.log(degree.data, temp.firstElementChild.textContent);
});`,
    see: ['text-content', 'append', 'create-element', 'dom-tree', 'node-list'],
    kw: '텍스트 노드 글자 노드 new Text data nodeValue normalize 크리에이트텍스트노드',
    mdn: 'Web/API/Document/createTextNode',
  },
  {
    id: 'insert-before', name: 'insertBefore()', ko: '기준 앞에 끼워 넣기', cat: 'dom', lv: 3, kind: 'method',
    easy: '부모 요소 안에서 정한 자식의 바로 앞에 새 노드를 끼워 넣어요. 기준을 null 로 주면 맨 끝에 넣어요.',
    pro: 'parent.insertBefore(새것, 기준) 처럼 부모에서 불러요. 기준은 그 부모의 자식이어야 하고, 아니면 NotFoundError 가 나요. 넣은 노드를 돌려주고, 이미 문서에 있던 노드면 복사하지 않고 옮겨요. 문자열은 받지 않아서 글자는 Text 노드로 만들어 넣어요. 요즘은 기준.before(새것) 으로 더 짧게 써요.',
    tips: ['둘째 인수를 빼면 오류가 나요. 맨 끝에 넣을 때도 null 을 꼭 적어요.', '맨 앞에 넣을 때는 insertBefore(새것, parent.firstChild) 로 써요. 자식이 없어도 firstChild 가 null 이라 그대로 돼요.', '기준 바로 뒤에 넣으려면 insertBefore(새것, 기준.nextSibling) 으로 써요. insertAfter 라는 메서드는 없어요.'],
    sig: 'parent.insertBefore(newNode, referenceNode)', params: [['newNode', '넣을 노드. 이미 문서에 있으면 옮겨 가요'], ['referenceNode', '이 자식의 바로 앞에 넣어요. null 이면 맨 끝에 넣어요']], ret: '넣은 노드',
    html: `<ol id="route">
  <li>서울</li>
  <li id="jeju">제주</li>
</ol>`,
    code: `const route = document.querySelector('#route');
const jeju = document.querySelector('#jeju');
const names = () => [...route.children].map((li) => li.textContent);
const item = (text) => {
  const li = document.createElement('li');
  li.textContent = text;
  return li;
};

const busan = route.insertBefore(item('부산'), jeju);
console.log(names(), busan.textContent);

route.insertBefore(item('전주'), null);
route.insertBefore(item('강릉'), jeju.nextSibling);
console.log(names());

route.insertBefore(route.lastElementChild, route.firstElementChild);
console.log(names());`,
    see: ['before-after', 'append', 'replace-with', 'create-text-node', 'parent-element', 'move-before'],
    kw: '사이에 넣기 앞에 넣기 끼워 넣기 insertAfter appendChild 노드 삽입 인서트비포',
    mdn: 'Web/API/Node/insertBefore',
  },
  {
    id: 'replace-with', name: 'replaceWith()', ko: '다른 것으로 바꿔 끼우기', cat: 'dom', lv: 3, kind: 'method', tok: ['replaceWith', 'replaceChild', 'replaceChildren'],
    easy: '요소를 그 자리에서 다른 요소나 글자로 바꿔 끼워요. 원래 요소는 문서에서 빠지지만 변수에 담아 두면 다시 쓸 수 있어요.',
    pro: '바꿔 넣을 요소와 문자열을 여러 개 받고, 문자열은 Text 노드가 돼요. 떼어 낸 원래 요소는 변수에 남아 있어서 나중에 다시 넣을 수 있고, 걸어 둔 리스너도 그대로예요. 부모가 없는 요소에 부르면 아무 일도 없어요. 옛 방식 parent.replaceChild(새것, 옛것) 은 떼어 낸 옛것을 돌려줘요. 안의 자식을 모두 갈아 끼울 때는 el.replaceChildren(...새것) 을 써요.',
    tips: ['바꿔 넣을 요소가 이미 문서에 있으면 복사되지 않고 그 자리에서 옮겨 와요.', 'outerHTML 에 문자열을 넣는 것과 달리 만들어 둔 요소를 그대로 넣어서, 그 요소에 건 리스너가 살아 있어요.', "replaceChildren() 을 인수 없이 부르면 자식을 모두 비워요. innerHTML = '' 보다 뜻이 분명해요."],
    sig: 'el.replaceWith(...nodes)', params: [['...nodes', '바꿔 넣을 요소나 문자열. 여러 개를 줘도 돼요']], ret: '없음 (undefined)',
    html: `<p id="today">제주는 <b id="sky">맑음</b>, <span id="temp">18</span>도예요.</p>
<button id="swap">날씨 바꾸기</button>`,
    css: '.rain { color: #3451c6; }',
    code: `const today = document.querySelector('#today');
const sky = document.querySelector('#sky');
const rain = document.createElement('b');
rain.className = 'rain';
rain.textContent = '비';

document.querySelector('#temp').replaceWith('21');
console.log(today.innerHTML);

sky.replaceWith(rain);
console.log(sky.isConnected, sky.textContent);
console.log(today.textContent);

document.querySelector('#swap').addEventListener('click', () => {
  const [now, next] = rain.isConnected ? [rain, sky] : [sky, rain];
  now.replaceWith(next);
  console.log(today.textContent);
});`,
    see: ['before-after', 'remove', 'outer-html', 'insert-before', 'clone-node', 'make-table-edit'],
    kw: '바꾸기 교체 갈아 끼우기 replaceChild replaceChildren 요소 교체 리플레이스위드',
    mdn: 'Web/API/Element/replaceWith',
  },
  {
    id: 'sibling', name: 'nextElementSibling · previousElementSibling', ko: '바로 옆 형제 요소', cat: 'dom', lv: 2, kind: 'prop', tok: ['nextElementSibling', 'previousElementSibling', 'nextSibling', 'previousSibling'],
    easy: '요소의 바로 다음과 바로 앞에 있는 형제 요소를 알려 줘요. 목록에서 다음 줄이나 앞 줄로 옮겨 갈 때 써요.',
    pro: 'nextElementSibling 과 previousElementSibling 은 같은 부모 아래 바로 옆의 요소이고, 끝에 닿으면 null 이에요. 읽기 전용이라 값을 넣어 자리를 바꿀 수는 없어요. 이름에 Element 가 없는 nextSibling 과 previousSibling 은 글자 노드와 주석까지 세서, 태그 사이의 줄바꿈 글자 노드가 먼저 나올 때가 많아요. 형제를 모두 돌려면 null 이 나올 때까지 while 로 따라가요.',
    tips: ['끝에서 처음으로 돌아가려면 el.nextElementSibling ?? el.parentElement.firstElementChild 처럼 써요.', '나를 뺀 형제를 모두 구할 때는 [...el.parentElement.children].filter((x) => x !== el) 로 써요.', '자리를 바꾸려면 형제 속성에 값을 넣지 말고 before 나 after 로 요소를 옮겨요.'],
    html: `<ol id="route">
  <li>서울</li>
  <li class="on">부산</li>
  <li>제주</li>
</ol>
<button id="prev">이전</button>
<button id="next">다음</button>`,
    css: '.on { background: #ffd65a; }',
    code: `const route = document.querySelector('#route');
let now = route.querySelector('.on');
console.log(now.previousElementSibling.textContent);
console.log(now.nextElementSibling.textContent);
console.log(now.nextSibling, route.lastElementChild.nextElementSibling);

const move = (to) => {
  now.classList.remove('on');
  to.classList.add('on');
  now = to;
  console.log('지금:', now.textContent);
};
document.querySelector('#next').addEventListener('click', () => {
  move(now.nextElementSibling ?? route.firstElementChild);
});
document.querySelector('#prev').addEventListener('click', () => {
  move(now.previousElementSibling ?? route.lastElementChild);
});`,
    see: ['parent-element', 'closest', 'before-after', 'node-list', 'event-keydown', 'css:sel-sibling'],
    kw: '형제 다음 요소 이전 요소 옆 요소 nextSibling previousSibling 다음 칸 이전 칸 넥스트엘리먼트시블링',
    mdn: 'Web/API/Element/nextElementSibling',
  },
  {
    id: 'contains', name: 'node.contains()', ko: '안에 들었는지 보기', cat: 'dom', lv: 3, kind: 'method',
    easy: '한 노드가 다른 노드의 안쪽에 들어 있는지 참 · 거짓으로 알려 줘요. 메뉴 바깥을 눌렀는지 알아볼 때 자주 써요.',
    pro: '넣은 노드가 자기 자신이거나 그 자손이면 true 이고, null 을 넣으면 false 예요. 그림자 DOM 안쪽의 노드는 주인 요소의 자손으로 치지 않아요. document.contains(el) 로 요소가 아직 문서에 붙어 있는지 알 수 있지만, 그림자 DOM 안의 요소까지 따지려면 el.isConnected 를 써요. 두 노드의 앞뒤 차례까지 알려면 compareDocumentPosition 을 써요.',
    tips: ['자기 자신도 true 예요. 그래서 menu.contains(event.target) 하나로 메뉴 자신과 안쪽을 함께 걸러요.', 'classList.contains 와 이름만 같고 다른 메서드예요. 이것은 노드를, classList 는 class 이름을 받아요.', '메뉴가 open 그림자 DOM 안에 있으면 바깥에서 본 target 이 주인 요소로 바뀌어요. 그때는 event.composedPath().includes(menu) 로 봐요.'],
    sig: 'node.contains(other)', params: [['other', '안에 있는지 볼 노드. null 이면 false']], ret: '자기 자신이거나 자손이면 true, 아니면 false',
    html: `<div id="menu">
  <button id="open">도시 고르기</button>
  <ul id="list" hidden>
    <li>서울</li>
    <li>부산</li>
  </ul>
</div>
<p>메뉴 바깥을 누르면 목록이 닫혀요</p>`,
    code: `const menu = document.querySelector('#menu');
const list = document.querySelector('#list');
const seoul = list.firstElementChild;
console.log(menu.contains(seoul), menu.contains(menu));
console.log(list.contains(menu), menu.contains(null));

const jeju = document.createElement('li');
jeju.textContent = '제주';
console.log(document.contains(jeju));
list.append(jeju);
console.log(document.contains(jeju), menu.contains(jeju));

document.querySelector('#open').addEventListener('click', () => {
  list.hidden = !list.hidden;
});
document.addEventListener('click', (event) => {
  const inside = menu.contains(event.target);
  console.log('메뉴 안을 눌렀나요?', inside);
  if (!inside) list.hidden = true;
});`,
    see: ['closest', 'event-target', 'event-delegation', 'class-list', 'element-hidden', 'shadow-dom', 'event-composed-path', 'root-node'],
    kw: '포함 안에 있는지 자손인지 바깥 클릭 바깥 누르면 닫기 isConnected compareDocumentPosition 컨테인스',
    mdn: 'Web/API/Node/contains',
  },
  {
    id: 'element-size', name: 'offsetWidth · clientWidth · scrollWidth', ko: '요소 크기 세 가지', cat: 'dom', lv: 3, kind: 'prop', tok: ['offsetWidth', 'offsetHeight', 'clientWidth', 'clientHeight', 'scrollWidth', 'scrollHeight'],
    easy: '요소의 크기를 픽셀 숫자로 알려 줘요. 테두리까지 잴지, 안쪽만 잴지, 넘쳐서 가려진 내용까지 잴지에 따라 세 가지가 있어요.',
    pro: 'offsetWidth 는 테두리와 스크롤 막대까지 담은 바깥 크기예요. clientWidth 는 테두리와 스크롤 막대를 뺀 안쪽 크기(내용과 padding)이고, scrollWidth 는 넘쳐서 가려진 내용까지 합친 크기예요. 셋 다 정수로 반올림되고 transform 으로 바뀐 크기는 따지지 않아요. display: none 인 요소는 모두 0 이고, 인라인 요소의 clientWidth 도 0 이에요. 높이는 Height 로 끝나는 같은 짝이 있어요.',
    tips: ['margin 은 셋 어디에도 들어가지 않아요. 바깥 여백까지 필요하면 getComputedStyle 로 따로 읽어 더해요.', '내용이 넘치는지는 el.scrollHeight > el.clientHeight 로 알아요. 더 보기 단추를 보일지 정할 때 써요.', 'document.documentElement.clientWidth 는 스크롤 막대를 뺀 화면 너비예요. window.innerWidth 는 막대까지 넣어요.'],
    html: `<div id="note">
  <p>서울: 맑음, 18도</p>
  <p>부산: 흐림, 21도</p>
  <p>제주: 비, 23도</p>
  <p>강릉: 눈, -3도</p>
</div>
<button id="more" hidden>더 보기</button>`,
    css: `#note {
  width: 200px;
  height: 60px;
  padding: 0 10px;
  border: 5px solid #3451c6;
  overflow: hidden;
}
#note p {
  margin: 0;
  line-height: 30px;
}`,
    code: `const note = document.querySelector('#note');
console.log(note.offsetWidth, note.clientWidth, note.scrollWidth);
console.log(note.offsetHeight, note.clientHeight, note.scrollHeight);

const more = document.querySelector('#more');
more.hidden = note.scrollHeight <= note.clientHeight;
more.addEventListener('click', () => {
  note.style.height = \`\${note.scrollHeight}px\`;
  more.hidden = true;
  console.log(note.offsetHeight, note.clientHeight, note.scrollHeight);
});

note.hidden = true;
console.log(note.offsetWidth, note.clientWidth);
note.hidden = false;`,
    see: ['get-bounding-client-rect', 'scroll-top', 'get-computed-style', 'resize-observer', 'css:box-sizing', 'css:idea-box-model', 'offset-props'],
    kw: '크기 재기 너비 높이 요소 크기 offsetHeight clientHeight scrollHeight 넘치는지 오프셋 클라이언트 스크롤 높이',
    mdn: 'Web/API/CSS_Object_Model/Determining_the_dimensions_of_elements',
  },
  {
    id: 'element-from-point', name: 'elementFromPoint()', ko: '좌표에 있는 요소', cat: 'dom', lv: 3, kind: 'method', tok: ['elementFromPoint', 'elementsFromPoint'],
    easy: '화면의 x, y 좌표에 놓인 요소를 찾아요. 여러 요소가 겹쳐 있으면 맨 위에 보이는 것 하나를 돌려줘요.',
    pro: '좌표는 보이는 화면(뷰포트)의 왼쪽 위를 0 으로 잰 값이라 event.clientX 와 clientY 를 그대로 넣으면 돼요. 좌표가 화면 밖이면 null 이고, pointer-events: none 인 요소는 건너뛰어요. 글자 노드가 아니라 그 글자를 담은 요소가 나와요. 겹친 요소를 위에서부터 모두 받으려면 elementsFromPoint 를 써요. 그림자 DOM 안쪽을 가리키면 그 주인 요소를 돌려줘요.',
    tips: ['터치 이벤트의 target 은 처음 닿은 요소로 남아요. 손가락이 지금 가리키는 요소는 elementFromPoint 로 찾아요.', '끌고 있는 요소 밑에 무엇이 있는지 볼 때는 끄는 요소에 pointer-events: none 을 줘서 건너뛰게 해요.', 'pageX 처럼 문서 맨 위를 기준으로 잰 좌표를 넣으면 스크롤한 만큼 어긋나요.'],
    sig: 'document.elementFromPoint(x, y)', params: [['x', '화면 왼쪽에서 잰 가로 좌표(px)'], ['y', '화면 위에서 잰 세로 좌표(px)']], ret: '그 자리의 맨 위 요소 또는 null',
    html: `<div id="map">
  <span id="pin">제주</span>
</div>
<p id="out">지도를 눌러 보세요</p>`,
    css: `#map {
  position: relative;
  width: 240px;
  height: 90px;
  background: #dbe1ff;
}
#pin {
  position: absolute;
  left: 90px;
  top: 30px;
  padding: 4px 8px;
  background: #ffd65a;
}`,
    code: `const pin = document.querySelector('#pin');
const rect = pin.getBoundingClientRect();
const x = rect.left + rect.width / 2;
const y = rect.top + rect.height / 2;

console.log(document.elementFromPoint(x, y));
console.log(document.elementsFromPoint(x, y));
console.log(document.elementFromPoint(-10, -10));

pin.style.pointerEvents = 'none';
console.log(document.elementFromPoint(x, y));
pin.style.pointerEvents = '';

const out = document.querySelector('#out');
document.addEventListener('click', (event) => {
  const { clientX, clientY } = event;
  out.textContent = \`누른 곳: \${clientX}, \${clientY}\`;
  console.log(document.elementsFromPoint(clientX, clientY));
});`,
    see: ['get-bounding-client-rect', 'event-pointer', 'event-touch', 'event-target', 'css:pointer-events'],
    kw: '좌표로 요소 찾기 마우스 아래 요소 손가락 아래 겹친 요소 elementsFromPoint 히트 테스트 끌어다 놓기',
    mdn: 'Web/API/Document/elementFromPoint',
  },
  {
    id: 'scroll-top', name: 'scrollTop · scrollLeft', ko: '스크롤된 거리', cat: 'dom', lv: 2, kind: 'prop', tok: ['scrollTop', 'scrollLeft'],
    easy: '스크롤되는 상자가 위에서부터 얼마나 내려왔는지 픽셀로 알려 줘요. 값을 넣으면 그 자리로 스크롤돼요.',
    pro: '맨 위면 0 이고, 아래로 굴릴수록 커져요. 넣은 값은 0 부터 scrollHeight - clientHeight 사이로 맞춰져서, 끝보다 큰 값을 넣으면 맨 끝에서 멈춰요. 넘치는 내용이 없는 요소는 늘 0 이에요. 페이지 전체의 스크롤은 window.scrollY 나 document.documentElement.scrollTop 으로 읽고, document.body.scrollTop 은 대개 0 이에요. CSS 에 scroll-behavior: smooth 가 있으면 값을 넣어도 부드럽게 움직여요.',
    tips: ['새 글이 오면 맨 아래로 내리려고 box.scrollTop = box.scrollHeight 처럼 넉넉한 값을 넣어요. 끝에서 멈춰요.', '끝에 닿았는지 견줄 때는 화면 배율 때문에 소수점이 생길 수 있어서 1 쯤 여유를 둬요.', '오른쪽에서 왼쪽으로 쓰는 문서(dir="rtl")에서는 scrollLeft 가 0 에서 음수로 내려가요.'],
    html: `<div id="log">
  <p>09시 서울 맑음</p>
  <p>12시 서울 흐림</p>
  <p>15시 서울 비</p>
</div>
<button id="add">새 소식</button>
<p id="out">scrollTop: 0</p>`,
    css: `#log {
  height: 70px;
  overflow: auto;
  padding: 0 8px;
  border: 1px solid #ccd;
}
#log p {
  margin: 0;
  line-height: 28px;
}`,
    code: `const log = document.querySelector('#log');
const out = document.querySelector('#out');
console.log(log.scrollTop, log.scrollHeight - log.clientHeight);

log.scrollTop = 10;
console.log(log.scrollTop);
log.scrollTop = 9999;
console.log(log.scrollTop);

log.addEventListener('scroll', () => {
  out.textContent = \`scrollTop: \${Math.round(log.scrollTop)}\`;
});
let hour = 18;
document.querySelector('#add').addEventListener('click', () => {
  const p = document.createElement('p');
  p.textContent = \`\${hour}시 서울 눈\`;
  hour += 1;
  log.append(p);
  log.scrollTop = log.scrollHeight;
  console.log('맨 아래:', log.scrollTop);
});`,
    see: ['scroll-to', 'element-size', 'event-scroll', 'scroll-into-view', 'css:overflow', 'css:scroll-behavior'],
    kw: '스크롤 위치 스크롤 값 얼마나 내려왔는지 맨 아래로 채팅 scrollY scrollingElement 스크롤탑 스크롤 거리',
    mdn: 'Web/API/Element/scrollTop',
  },
  {
    id: 'popover-api', name: 'showPopover() · hidePopover()', ko: '팝오버 띄우고 닫기', cat: 'dom', lv: 3, kind: 'method', tok: ['showPopover', 'hidePopover', 'togglePopover', 'popover'],
    easy: 'popover 속성을 단 요소를 JS 로 띄우고 닫아요. 알림이나 작은 메뉴처럼 페이지 위에 잠깐 떠 있는 상자를 만들 때 써요.',
    pro: 'popover 속성이 있는 요소에서만 부를 수 있고, 없으면 NotSupportedError 가 나요. 열린 팝오버는 맨 위 층(top layer)에 올라가 z-index 와 상관없이 가장 위에 보이지만, showModal 로 연 dialog 와 달리 뒤쪽 페이지는 그대로 누를 수 있어요. popover 나 popover="auto" 는 바깥을 누르거나 Esc 를 누르면 닫히고, 열릴 때 다른 auto 팝오버를 닫아요. "manual" 은 직접 닫을 때까지 남아요. togglePopover(force) 로 번갈아 열고 닫고, 열고 닫힐 때마다 toggle 이벤트가 일어나요.',
    tips: ['바깥 단추에서 togglePopover 를 부르면 누르는 순간 바깥 누르기로 먼저 닫혔다가 다시 열려요. 그런 단추는 popovertarget 으로 이어요.', "지금 열려 있는지는 el.matches(':popover-open') 으로 봐요.", 'manual 팝오버는 Esc 나 바깥 누르기로 닫히지 않아요. 닫는 단추나 타이머를 꼭 함께 둬요.'],
    sig: 'el.showPopover()', ret: '없음 (undefined)',
    html: `<button id="open">오늘의 날씨</button>
<div id="info" popover>
  <p>제주: 비, 23도</p>
  <button id="close">닫기</button>
</div>
<div id="toast" popover="manual">내일은 비가 와요. 우산을 챙겨요.</div>`,
    css: `body { min-height: 150px; }
#info p { margin: 0 0 8px; }
#toast {
  inset: auto 12px 12px auto;
  margin: 0;
  padding: 8px 12px;
  border: none;
  border-radius: 8px;
  background: #ffd65a;
}`,
    code: `const info = document.querySelector('#info');
const toast = document.querySelector('#toast');

info.addEventListener('toggle', (event) => {
  console.log('info:', event.newState);
});
document.querySelector('#open').addEventListener('click', () => {
  info.showPopover();
});
document.querySelector('#close').addEventListener('click', () => {
  info.hidePopover();
});

toast.showPopover();
console.log(toast.matches(':popover-open'), info.matches(':popover-open'));
setTimeout(() => {
  toast.hidePopover();
  console.log('알림을 닫았어요');
}, 3000);`,
    see: ['dialog-show-modal', 'event-toggle', 'element-hidden', 'html:attr-popover', 'html:attr-popovertarget', 'css:popover-open', 'event-beforetoggle'],
    kw: '팝오버 말풍선 툴팁 드롭다운 메뉴 토스트 알림 띄우기 top layer popovertarget togglePopover 바깥 누르면 닫기',
    since: 2025,
    mdn: 'Web/API/Popover_API',
  },
  {
    id: 'get-selection', name: 'getSelection()', ko: '사용자가 고른 글자', cat: 'dom', lv: 3, kind: 'method', tok: ['getSelection', 'selectAllChildren', 'removeAllRanges', 'addRange', 'createRange', 'anchorNode', 'focusNode', 'rangeCount'],
    easy: '사용자가 마우스나 키보드로 고른 글자가 무엇인지 알아내요. JS 로 글자를 골라 두거나 고른 것을 풀 수도 있어요.',
    pro: 'Selection 객체를 돌려주고, sel.toString() 이나 String(sel) 이 고른 글자예요. 고른 곳은 Range 로 다루며 rangeCount 와 getRangeAt(0) 으로 꺼내요. 아무것도 안 고르고 커서만 있으면 isCollapsed 가 true 예요. 고른 곳이 바뀔 때마다 document 에서 selectionchange 이벤트가 일어나요. JS 로 고를 때는 selectAllChildren(요소) 나 addRange(범위) 를 쓰고, removeAllRanges() 로 풀어요.',
    tips: ['input 과 textarea 안에서 고른 글자는 브라우저마다 다르게 잡혀요. 그 칸의 selectionStart 와 selectionEnd 로 읽어요.', 'getSelection() 이 주는 객체는 살아 있어서 고른 곳이 바뀌면 값도 바뀌어요. 글자가 필요하면 그때 toString() 으로 꺼내 둬요.', '고른 글자의 색은 CSS 의 ::selection 으로 꾸미고, 고르지 못하게 하려면 user-select: none 을 줘요.'],
    sig: 'window.getSelection()', ret: 'Selection 객체',
    html: `<p id="note">제주는 내일 <b id="rain">비가 오고</b>, 모레는 맑아요.</p>
<p>위 글에서 다른 곳을 마우스로 골라 보세요.</p>
<p id="out">고른 글자: 없음</p>`,
    code: `const note = document.querySelector('#note');
const out = document.querySelector('#out');
const sel = window.getSelection();

sel.selectAllChildren(document.querySelector('#rain'));
console.log(sel.toString(), sel.type);
console.log(sel.rangeCount, sel.isCollapsed, sel.anchorNode);

const range = document.createRange();
range.setStart(note.lastChild, 2);
range.setEnd(note.lastChild, 4);
sel.removeAllRanges();
sel.addRange(range);
console.log(String(sel));

function show() {
  out.textContent = \`고른 글자: \${sel.toString() || '없음'}\`;
}

// selectionchange 는 조금 뒤에 오니, 코드로 고른 것은 바로 한 번 보여 줘요
show();
document.addEventListener('selectionchange', show);`,
    see: ['event-clipboard', 'clipboard', 'inner-text', 'focus', 'css:user-select', 'css:selection', 'event-selectionchange', 'range-object'],
    kw: '선택 영역 고른 글자 드래그한 글자 블록 지정 Selection Range selectionchange 셀렉션 범위',
    mdn: 'Web/API/Window/getSelection',
  },
  {
    id: 'shadow-dom', name: 'attachShadow()', ko: '그림자 DOM 붙이기', cat: 'dom', lv: 3, kind: 'method', tok: ['attachShadow', 'shadowRoot'],
    easy: '요소 안에 바깥과 떨어진 작은 DOM 을 붙여요. 이것을 그림자 DOM 이라고 하고, 그 안의 CSS 는 바깥에 새지 않고 바깥 선택자도 안쪽 요소를 고르지 못해요.',
    pro: "mode 는 꼭 적어요. 'open' 이면 바깥에서 el.shadowRoot 로 안을 열어 볼 수 있고, 'closed' 면 shadowRoot 가 null 이에요. 붙일 수 있는 요소는 div, span, p, section 같은 몇 가지와 직접 만든 태그뿐이고, 한 요소에 두 번 붙이면 NotSupportedError 가 나요. 그림자 DOM 을 붙이면 원래 자식은 slot 으로 자리를 주어야 보여요. color 처럼 물려받는 속성과 CSS 변수는 안으로 들어가요.",
    tips: ['document.querySelector 는 그림자 DOM 안을 찾지 못해요. el.shadowRoot.querySelector 로 찾아요.', '안에서 난 이벤트를 바깥에서 받으면 target 이 주인 요소로 바뀌어 보여요. open 이면 event.composedPath() 로 안쪽까지 봐요.', '바깥에서 안을 꾸미려면 CSS 변수를 쓰거나, 안쪽 요소에 part 속성을 달고 ::part() 로 골라요.'],
    sig: 'el.attachShadow(options)', params: [['options', "{ mode: 'open' } 처럼 주는 설정. mode 는 'open' 이나 'closed'"]], ret: '새 ShadowRoot',
    html: `<div id="card">비 소식</div>
<p>바깥 문단</p>`,
    css: `p {
  color: #b3400a;
  font-weight: bold;
}
#card { color: #3451c6; }`,
    code: `const card = document.querySelector('#card');
const root = card.attachShadow({ mode: 'open' });
root.innerHTML = '<p>제주: <slot></slot></p>';

const style = document.createElement('style');
style.textContent = 'p { border: 1px solid; padding: 4px 8px; }';
root.prepend(style);

const inner = root.querySelector('p');
const outside = document.querySelectorAll('p').length;
console.log(card.shadowRoot === root, root);
console.log(outside, root.querySelectorAll('p').length);
const cs = getComputedStyle(inner);
console.log(cs.color, cs.fontWeight);

const secret = document.createElement('div');
secret.attachShadow({ mode: 'closed' });
console.log(secret.shadowRoot);`,
    see: ['custom-elements', 'template-clone', 'html:slot', 'html:template', 'css:host', 'css:part', 'event-composed-path', 'event-slotchange'],
    kw: '그림자 돔 섀도 돔 쉐도우 돔 shadowRoot 캡슐화 스타일 격리 웹 컴포넌트 slot open closed',
    mdn: 'Web/API/Element/attachShadow',
  },
  {
    id: 'custom-elements', name: 'customElements.define()', ko: '나만의 태그 만들기', cat: 'dom', lv: 3, kind: 'method', tok: ['customElements', 'define', 'connectedCallback', 'disconnectedCallback', 'attributeChangedCallback', 'observedAttributes'],
    easy: 'class 로 하는 일을 적어 두고 이름을 붙여서 <weather-card> 같은 새 태그를 만들어요. HTML 에 그 태그를 쓰면 적어 둔 대로 그려져요.',
    pro: '이름에는 하이픈이 꼭 있어야 하고 소문자로 시작해요. 아니면 SyntaxError, 이미 쓴 이름이면 NotSupportedError 가 나요. class 는 HTMLElement 를 이어받고, 문서에 붙을 때 connectedCallback, 떨어질 때 disconnectedCallback 이 불려요. static observedAttributes 에 적은 속성이 바뀌면 attributeChangedCallback(이름, 옛 값, 새 값) 이 불려요. define 하기 전에 이미 있던 태그도 define 하는 순간 업그레이드돼요.',
    tips: ['constructor 에서는 속성이나 자식을 만지지 말고 connectedCallback 에서 그려요.', '정의되기 전의 태그는 CSS 의 :not(:defined) 로 숨겨 두면 빈 상자가 깜빡이지 않아요.', '같은 이름을 두 번 define 하면 오류가 나요. 여러 곳에서 부를 때는 customElements.get(이름) 으로 먼저 확인해요.'],
    sig: 'customElements.define(name, constructor)', params: [['name', "하이픈이 든 소문자 이름. 'weather-card'"], ['constructor', 'HTMLElement 를 이어받은 class']], ret: '없음 (undefined)',
    html: `<weather-card city="서울" temp="18"></weather-card>
<weather-card city="제주" temp="23"></weather-card>
<button id="hot">서울 1도 올리기</button>`,
    css: `weather-card {
  display: block;
  margin: 4px 0;
  padding: 6px 10px;
  border-radius: 8px;
  background: #dbe1ff;
}
weather-card:not(:defined) { visibility: hidden; }`,
    code: `class WeatherCard extends HTMLElement {
  static observedAttributes = ['temp'];
  connectedCallback() { this.render(); }
  attributeChangedCallback(name, oldValue, newValue) {
    console.log('바뀐 속성:', name, oldValue, newValue);
    this.render();
  }
  render() {
    const city = this.getAttribute('city');
    this.textContent = \`\${city} \${this.getAttribute('temp')}도\`;
  }
}

const seoul = document.querySelector('weather-card');
console.log(seoul instanceof WeatherCard);
customElements.define('weather-card', WeatherCard);
console.log(seoul instanceof WeatherCard, seoul.textContent);

document.querySelector('#hot').addEventListener('click', () => {
  const temp = Number(seoul.getAttribute('temp'));
  seoul.setAttribute('temp', temp + 1);
});`,
    see: ['shadow-dom', 'class', 'extends', 'template-clone', 'html:idea-web-components', 'css:defined', 'html:attr-is'],
    kw: '커스텀 엘리먼트 사용자 정의 요소 웹 컴포넌트 나만의 태그 컴포넌트 만들기 connectedCallback attributeChangedCallback whenDefined',
    mdn: 'Web/API/CustomElementRegistry/define',
  },
] satisfies JsEntry[]

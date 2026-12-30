// 화면 다루기 (셋째): 노드 종류, 자리 골라 넣기, 문서 읽기와 훑기, CSS 를 JS 로 다루기, 폼과 입력 칸, 초점과 문서 모음
import type { JsEntry } from '../../types'

export default [
  {
    id: 'node-type', name: 'nodeType · nodeName · tagName', ko: '노드 종류와 이름', cat: 'dom', lv: 2, kind: 'prop', tok: ['nodeType', 'nodeName', 'tagName', 'localName'],
    easy: 'DOM 의 마디 하나하나를 노드라고 해요. nodeType 은 요소인지 글자인지를 숫자로, tagName 은 요소의 태그 이름을 대문자로 알려 줘요.',
    pro: "nodeType 은 요소 1, 글자 3, 주석 8, 문서 9, 문서 조각 11 이에요. 숫자 대신 Node.ELEMENT_NODE, Node.TEXT_NODE 같은 이름으로 견줘도 돼요. nodeName 은 요소면 태그 이름, 글자면 '#text', 주석이면 '#comment' 예요. tagName 은 요소에만 있고, HTML 문서 속 HTML 요소는 대문자('B')로 줘요. SVG 요소와 XML 문서는 적은 그대로('svg', 'foreignObject') 줘요. HTML 요소의 이름을 소문자('b')로 받으려면 localName 을 써요.",
    tips: ["HTML 문서에서 el.tagName === 'button' 은 늘 false 예요. 'BUTTON' 과 견주거나 el.matches('button') 을 써요.", 'childNodes 에는 줄바꿈으로 생긴 글자 노드도 섞여 있어요. 요소만 필요하면 children 을 써요.', '글자 노드에는 tagName 이 없어서 undefined 예요. 어떤 노드인지 모를 때는 nodeType 부터 봐요.'],
    html: `<p id="msg">오늘은 <b>맑음</b><!-- 메모 --></p>
<svg width="24" height="24" viewBox="0 0 10 10">
  <circle cx="5" cy="5" r="5" fill="#ffd65a" />
</svg>`,
    code: `const msg = document.querySelector('#msg');
for (const node of msg.childNodes) {
  console.log(node.nodeType, node.nodeName, node.tagName);
}
console.log(document.nodeType, document.nodeName);
console.log(Node.ELEMENT_NODE, Node.TEXT_NODE, Node.COMMENT_NODE);

const bold = msg.querySelector('b');
console.log(bold.tagName === 'b', bold.tagName === 'B', bold.localName);
console.log(document.querySelector('svg').tagName);

const elements = [...msg.childNodes].filter((n) => n.nodeType === 1);
console.log(elements);`,
    see: ['dom-tree', 'node-list', 'create-text-node', 'matches', 'tree-walker', 'html:idea-dom'],
    kw: '노드 타입 노드 이름 태그이름대문자 요소인지 글자 노드 주석 노드 ELEMENT_NODE TEXT_NODE localName 노드타입',
    mdn: 'Web/API/Node/nodeType',
  },
  {
    id: 'insert-adjacent-element', name: 'insertAdjacentElement() · insertAdjacentText()', ko: '요소를 자리 골라 넣기', cat: 'dom', lv: 3, kind: 'method', tok: ['insertAdjacentElement', 'insertAdjacentText'],
    easy: '만들어 둔 요소나 글자를 기준 요소의 바로 앞, 안쪽 맨 앞, 안쪽 맨 끝, 바로 뒤 가운데 한 곳에 넣어요. 글자는 HTML 로 읽지 않아서 그대로 보여요.',
    pro: "자리는 insertAdjacentHTML 과 같은 네 가지예요('beforebegin', 'afterbegin', 'beforeend', 'afterend'). insertAdjacentElement 는 넣은 요소를 돌려주고, 이미 문서에 있는 요소를 주면 복사하지 않고 그 자리로 옮겨요. 부모가 없는 요소의 앞뒤('beforebegin', 'afterend')에 넣으면 아무 일 없이 null 이에요. insertAdjacentText 는 글자 노드를 만들어 넣고 돌려주는 값이 없어요. 자리 이름이 틀리면 SyntaxError 예요.",
    tips: ['insertAdjacentElement 에 HTML 문자열을 주면 TypeError 예요. 문자열은 insertAdjacentHTML 로 넣어요.', '사용자가 적은 글은 insertAdjacentText 로 넣어요. 태그가 섞여 있어도 글자로만 보여서 안전해요.', '같은 일을 before, prepend, append, after 로도 해요. 자리를 값으로 골라야 할 때 이 메서드가 편해요.'],
    sig: 'el.insertAdjacentElement(position, element)', params: [['position', "'beforebegin', 'afterbegin', 'beforeend', 'afterend' 가운데 하나"], ['element', '넣을 요소. insertAdjacentText(position, text) 는 글자를 줘요']], ret: '넣은 요소, 넣지 못하면 null (insertAdjacentText 는 없음)',
    html: `<h3 id="title">준비물</h3>
<ul id="pack">
  <li>우산</li>
</ul>
<p id="note">메모: 내일은 비가 와요.</p>`,
    code: `const pack = document.querySelector('#pack');
const item = document.createElement('li');
item.textContent = '충전기';
const added = pack.insertAdjacentElement('beforeend', item);
console.log(added === item, pack.children.length);

const note = document.querySelector('#note');
pack.insertAdjacentElement('beforebegin', note);
console.log(pack.previousElementSibling);
console.log(document.querySelectorAll('#note').length);

const title = document.querySelector('#title');
title.insertAdjacentText('beforeend', ' <b>2개</b>');
console.log(title.textContent, title.children.length);

const lone = document.createElement('p');
console.log(lone.insertAdjacentElement('afterend', item));`,
    see: ['insert-adjacent-html', 'append', 'before-after', 'insert-before', 'create-element', 'text-content'],
    kw: '요소 넣기 자리 지정 끼워 넣기 옮기기 beforeend afterbegin beforebegin afterend 글자 넣기 인서트어드제이선트',
    mdn: 'Web/API/Element/insertAdjacentElement',
  },
  {
    id: 'dom-parser', name: 'DOMParser', ko: 'HTML 글을 문서로 읽기', cat: 'dom', lv: 3, kind: 'class', tok: ['DOMParser', 'parseFromString', 'XMLSerializer', 'serializeToString'],
    easy: 'HTML 이나 XML 로 된 글을 화면과 떨어진 새 문서로 바꿔 줘요. 화면에 넣지 않은 채로 그 안에서 필요한 글자나 값만 꺼내 써요.',
    pro: "new DOMParser().parseFromString(글, 'text/html') 은 새 Document 를 돌려줘요. 이 문서는 화면과 이어지지 않아서 script 가 돌지 않고, 그림을 받지 않아 onerror 같은 속성의 코드도 돌지 않아요. 'application/xml' 로 읽다가 문법이 틀리면 오류를 던지지 않고 parsererror 요소가 든 문서를 줘요. 노드를 다시 글로 바꿀 때는 XMLSerializer 의 serializeToString 을 쓰는데, HTML 요소에는 xmlns 속성이 붙어 나와요.",
    tips: ['읽은 노드를 화면에 그대로 옮기면 그때 img 의 onerror 같은 코드가 돌아요. 글자만 꺼내 textContent 로 넣어요.', 'HTML 요소를 글로 되돌릴 때는 outerHTML 을 써요. XMLSerializer 처럼 xmlns 가 붙지 않아요.', 'HTML 을 걸러서 넣는 el.setHTML() 은 크롬과 파이어폭스에만 있어요. 사파리는 아직 지원하지 않아요.'],
    sig: 'new DOMParser().parseFromString(string, type)', params: [['string', '읽을 HTML 이나 XML 글'], ['type', "'text/html', 'application/xml', 'image/svg+xml' 같은 글의 종류"]], ret: '새 Document',
    html: '<p id="out"></p>',
    code: `const html = \`<h2>제주</h2>
<p>내일은 <b>비</b>가 와요.</p>
<img src="nope.png" onerror="console.log('img 코드가 돌았어요')">\`;
const parser = new DOMParser();
const doc = parser.parseFromString(html, 'text/html');
console.log(doc, doc.body.children.length);
console.log(doc.querySelector('h2').textContent);

const out = document.querySelector('#out');
out.textContent = doc.querySelector('p').textContent;
console.log(out.innerHTML);

const xmlText = '<city name="부산"><temp>21</temp></city>';
const xml = parser.parseFromString(xmlText, 'application/xml');
console.log(xml.documentElement.getAttribute('name'));
console.log(xml.querySelector('temp').textContent);
console.log(new XMLSerializer().serializeToString(xml));`,
    see: ['inner-html', 'text-content', 'outer-html', 'template-clone', 'fetch', 'json-parse', 'sanitizer'],
    kw: '돔파서 HTML 파싱 문자열을 HTML 로 XML 읽기 parseFromString XMLSerializer 직렬화 안전하게 읽기 XSS 새니타이즈 sanitize setHTML',
    mdn: 'Web/API/DOMParser',
  },
  {
    id: 'tree-walker', name: 'createTreeWalker()', ko: '노드를 차례로 훑기', cat: 'dom', lv: 3, kind: 'method', tok: ['createTreeWalker', 'TreeWalker', 'NodeFilter', 'nextNode', 'currentNode', 'createNodeIterator'],
    easy: '요소 안의 노드를 문서 차례대로 하나씩 꺼내 줘요. querySelectorAll 로는 찾을 수 없는 글자 노드와 주석도 골라 돌 수 있어요.',
    pro: 'document.createTreeWalker(뿌리, 보여 줄 종류, 거름 함수) 로 만들어요. 종류는 NodeFilter.SHOW_ELEMENT, SHOW_TEXT, SHOW_COMMENT 를 | 로 묶어 주고, 안 주면 모두예요. nextNode() 는 다음 노드로 옮겨 가서 그 노드를 돌려주고, 끝이면 null 이에요. 거름 함수가 FILTER_REJECT 를 돌려주면 그 노드와 자손을 모두 건너뛰고, FILTER_SKIP 은 그 노드만 건너뛰고 자손은 봐요. 지금 자리는 currentNode 예요.',
    tips: ['숨긴 요소의 글자도 나와요. 빼려면 SHOW_ELEMENT 를 함께 보여 주고, 숨긴 요소에서 FILTER_REJECT 를 돌려줘요.', '돌면서 노드를 지우거나 옮기면 다음 자리를 잃을 수 있어요. 먼저 배열에 모은 뒤 바꿔요.', 'createNodeIterator 도 비슷하지만, 거기서는 FILTER_REJECT 가 SKIP 처럼 자손을 봐요. 숨긴 덩어리를 통째로 빼려면 TreeWalker 를 써요.'],
    sig: 'document.createTreeWalker(root, whatToShow, filter)', params: [['root', '훑기 시작할 노드. 이 노드의 자손만 돌아요'], ['whatToShow', 'NodeFilter.SHOW_TEXT 처럼 보여 줄 노드 종류. 안 주면 모두'], ['filter', '노드마다 불려서 FILTER_ACCEPT, FILTER_SKIP, FILTER_REJECT 를 돌려주는 함수. 안 줘도 돼요']], ret: 'TreeWalker 객체',
    html: `<div id="note">
  <h3>제주 날씨<!-- 오후에 다시 볼 것 --></h3>
  <p>내일은 <b>비</b>가 와요.</p>
  <p hidden>지난 기록: 맑음</p>
</div>`,
    code: `const note = document.querySelector('#note');
const all = document.createTreeWalker(note, NodeFilter.SHOW_TEXT);
let count = 0;
while (all.nextNode()) count += 1;
console.log('글자 노드:', count, '요소:', note.querySelectorAll('*').length);

const keep = (node) => {
  if (node.hidden) return NodeFilter.FILTER_REJECT;
  if (node.nodeType === Node.ELEMENT_NODE) return NodeFilter.FILTER_SKIP;
  return node.data.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
};
const show = NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT;
const walker = document.createTreeWalker(note, show, keep);
const texts = [];
while (walker.nextNode()) texts.push(walker.currentNode.data);
console.log(texts);

const memo = document.createTreeWalker(note, NodeFilter.SHOW_COMMENT);
console.log(memo.nextNode().data);`,
    see: ['node-type', 'dom-tree', 'query-selector-all', 'node-list', 'highlight-api', 'mutation-observer'],
    kw: '트리워커 노드 훑기 순회 글자 노드 찾기 주석 찾기 텍스트 노드 모두 NodeFilter SHOW_TEXT FILTER_REJECT FILTER_SKIP nextNode NodeIterator',
    mdn: 'Web/API/Document/createTreeWalker',
  },
  {
    id: 'adopted-style-sheets', name: 'adoptedStyleSheets', ko: '스타일시트 만들어 붙이기', cat: 'dom', lv: 3, kind: 'prop', tok: ['adoptedStyleSheets', 'CSSStyleSheet', 'replaceSync'],
    easy: 'JS 로 CSS 시트를 만들어 문서나 그림자 DOM 에 붙여요. 시트 하나를 여러 곳에 함께 붙일 수 있고, 시트를 고치면 붙은 곳이 모두 바뀌어요.',
    pro: 'new CSSStyleSheet() 로 빈 시트를 만들고 replaceSync(글) 로 규칙을 채워요. replace(글) 는 같은 일을 하고 프로미스를 돌려줘요. 둘 다 @import 규칙은 버려요. document 나 shadowRoot 의 adoptedStyleSheets 에 배열로 넣으면 적용되고, 문서의 style 과 link 보다 뒤에 온 것으로 쳐서 명시도가 같으면 이겨요. 붙인 시트는 document.styleSheets 에 나오지 않아요. style 요소의 시트처럼 직접 만들지 않은 시트를 붙이면 NotAllowedError 예요.',
    tips: ['그림자 DOM 에는 바깥 CSS 가 들어오지 않아요. 공통 꾸밈은 시트 하나를 만들어 shadowRoot.adoptedStyleSheets 에 붙여요.', '= [sheet] 처럼 새 배열을 넣으면 앞서 붙인 시트가 빠져요. [...document.adoptedStyleSheets, sheet] 로 더해요.', '컴포넌트마다 style 태그를 넣는 대신 시트 하나를 함께 붙이면, CSS 를 한 번만 읽어서 가벼워요.'],
    html: `<p class="card">문서의 카드: 서울 맑음</p>
<div id="host"></div>
<button id="rain">비 오는 날</button>`,
    code: `const sheet = new CSSStyleSheet();
sheet.replaceSync(\`.card {
  padding: 8px 12px;
  border-radius: 8px;
  background-color: #dbe1ff;
}\`);
document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];

const host = document.querySelector('#host');
const root = host.attachShadow({ mode: 'open' });
root.innerHTML = '<p class="card">그림자 안의 카드: 제주 비</p>';
root.adoptedStyleSheets = [sheet];

const inner = root.querySelector('.card');
console.log(getComputedStyle(inner).backgroundColor);
console.log(sheet.cssRules.length, sheet.cssRules[0].selectorText);
console.log(document.styleSheets.length, document.adoptedStyleSheets.length);

document.querySelector('#rain').addEventListener('click', () => {
  sheet.cssRules[0].style.backgroundColor = '#ffd65a';
  console.log(getComputedStyle(inner).backgroundColor);
});`,
    see: ['shadow-dom', 'custom-elements', 'style-sheets', 'style', 'css:host', 'html:idea-web-components'],
    kw: '컨스트럭터블 스타일시트 constructable stylesheet CSSStyleSheet replaceSync replace 그림자 돔 스타일 공유 웹 컴포넌트 CSS 넣기',
    since: 2023,
    mdn: 'Web/API/Document/adoptedStyleSheets',
  },
  {
    id: 'css-supports', name: 'CSS.supports() · CSS.escape()', ko: 'CSS 지원 여부 묻기', cat: 'dom', lv: 3, kind: 'method', tok: ['supports'],
    easy: '브라우저가 어떤 CSS 속성과 값을 알아듣는지 JS 에서 참 · 거짓으로 물어요. CSS 의 @supports 와 같은 일을 해요.',
    pro: "CSS.supports('display', 'grid') 처럼 속성과 값을 따로 주거나, '(display: grid) and (gap: 1rem)' 처럼 @supports 의 조건을 글 하나로 줘요. selector(:has(a)) 로 선택자도 물어요. 문법을 읽을 수 있는지만 볼 뿐, 제대로 그려 주는지는 알 수 없어요. 속성과 값을 따로 줄 때 값 끝에 ; 나 !important 를 붙이면 false 예요. 함께 쓰는 CSS.escape(글) 은 id 나 class 이름의 특수 글자를 바꿔서 선택자에 넣을 수 있게 해요.",
    tips: ["querySelector('#1일차') 처럼 숫자로 시작하는 id 는 SyntaxError 예요. '#' + CSS.escape(id) 로 감싸요.", "속성 이름은 CSS 에 적는 그대로 써요. 'backgroundColor' 처럼 JS 식 이름을 주면 false 예요.", '꾸밈만 바꿀 때는 CSS 의 @supports 로 충분해요. JS 가 다른 일을 해야 할 때 CSS.supports 를 써요.'],
    sig: 'CSS.supports(property, value)', params: [['property', "물어볼 CSS 속성 이름. 'display'. 조건 글 하나만 줄 때는 '(display: grid)'"], ['value', "물어볼 값. 'grid'. 조건 글만 줄 때는 빼요"]], ret: '참 · 거짓',
    html: `<p id="1일차">첫날: 서울 맑음</p>
<p id="out"></p>`,
    code: `console.log('grid:', CSS.supports('display', 'grid'));
console.log('flexbox:', CSS.supports('display', 'flexbox'));
console.log('조건 글:', CSS.supports('(display: grid) and (gap: 1rem)'));
console.log(':has():', CSS.supports('selector(:has(> img))'));
console.log('값 끝에 ;', CSS.supports('color', 'red;'));

const out = document.querySelector('#out');
const balance = CSS.supports('text-wrap', 'balance');
out.textContent = balance ? '제목 줄 맞추기를 써요' : '보통 줄바꿈을 써요';

const id = '1일차';
try {
  document.querySelector(\`#\${id}\`);
} catch (error) {
  console.log(error.name);
}
console.log(CSS.escape(id));
console.log(document.querySelector(\`#\${CSS.escape(id)}\`).textContent);`,
    see: ['css:at-supports', 'css-register-property', 'match-media', 'query-selector', 'get-computed-style', 'css:has'],
    kw: '기능 감지 지원 여부 브라우저 지원 확인 피처 디텍션 feature detection escape 이스케이프 숫자로 시작하는 id 특수 문자 선택자',
    mdn: 'Web/API/CSS/supports_static',
  },
  {
    id: 'css-register-property', name: 'CSS.registerProperty()', ko: 'CSS 변수에 타입 주기', cat: 'dom', lv: 3, kind: 'method', tok: ['registerProperty'],
    easy: 'CSS 변수(--이름)가 색인지 길이인지 타입을 정해서 등록해요. 등록한 변수는 값이 바뀔 때 부드럽게 이어지고, 틀린 값이 오면 초깃값을 써요. inherits 를 true 로 주었다면 부모의 값을 물려받아요.',
    pro: "{ name, syntax, inherits, initialValue } 를 넣어요. name 은 -- 로 시작하고, syntax 는 '<color>', '<length>', '<number>' 같은 타입이에요. inherits 는 꼭 적어야 하고 빠지면 TypeError 예요. syntax 가 '*' 가 아니면 initialValue 도 꼭 적어야 하고, 1em 처럼 다른 값에 기대는 값을 주면 SyntaxError 예요. 같은 이름을 다시 등록하면 InvalidModificationError 예요. 등록한 변수를 getComputedStyle 로 읽으면 rgb(…) 처럼 계산된 값이 나와요.",
    tips: ['그라디언트는 transition 으로 바뀌지 않지만, 안에 쓴 색을 등록한 변수로 바꾸면 부드럽게 이어져요.', 'CSS 파일만으로 등록할 때는 @property 를 써요. 스크립트를 기다리지 않고 처음부터 적용돼요.', '등록은 문서마다 한 번이에요. 여러 번 불릴 수 있는 코드라면 try...catch 로 감싸요.'],
    sig: 'CSS.registerProperty(definition)', params: [['definition', "{ name: '--sky', syntax: '<color>', inherits: false, initialValue: '#7ab8ff' } 꼴의 설정"]], ret: '없음 (undefined)',
    html: `<div id="sky">오늘의 하늘</div>
<button id="btn">비 오게 하기</button>`,
    css: `#sky {
  height: 70px;
  padding: 8px;
  border-radius: 8px;
  background: linear-gradient(var(--sky), #fff);
  transition: --sky 1s;
}
#sky.rain { --sky: #556677; }`,
    code: `CSS.registerProperty({
  name: '--sky',
  syntax: '<color>',
  inherits: false,
  initialValue: '#7ab8ff',
});

const sky = document.querySelector('#sky');
const style = getComputedStyle(sky);
console.log('처음:', style.getPropertyValue('--sky'));

sky.style.setProperty('--sky', '맑음');
console.log('틀린 값:', style.getPropertyValue('--sky'));
sky.style.removeProperty('--sky');

document.querySelector('#btn').addEventListener('click', () => {
  sky.classList.toggle('rain');
  setTimeout(() => console.log(style.getPropertyValue('--sky')), 500);
});`,
    see: ['css:at-property', 'css:idea-custom-property', 'css:fn-var', 'css:transition', 'css-supports', 'get-computed-style'],
    kw: '사용자 정의 속성 등록 CSS 변수 타입 커스텀 프로퍼티 변수 애니메이션 그라데이션 애니메이션 @property syntax initialValue inherits 후디니 Houdini',
    since: 2024,
    mdn: 'Web/API/CSS/registerProperty_static',
  },
  {
    id: 'style-sheets', name: 'document.styleSheets', ko: '문서의 CSS 시트 목록', cat: 'dom', lv: 3, kind: 'prop', tok: ['styleSheets', 'cssRules', 'insertRule', 'deleteRule', 'selectorText'],
    easy: '페이지에 걸린 CSS 시트를 목록으로 줘요. 시트 안의 규칙을 하나씩 읽고, JS 로 규칙을 더하거나 지울 수 있어요.',
    pro: 'style 요소와 link 로 건 시트가 문서 차례대로 든 살아 있는 StyleSheetList 예요. 시트의 cssRules 에는 규칙이 CSSStyleRule 같은 객체로 들어 있어서, selectorText 와 style 로 선택자와 선언을 읽고 고쳐요. insertRule(규칙, 자리) 는 넣은 자리를 돌려주고, 자리를 안 주면 맨 앞(0)에 넣어요. deleteRule(자리) 로 지우고, 시트의 disabled 를 true 로 하면 통째로 꺼져요. 다른 출처의 시트는 CORS 허락이 없으면 cssRules 를 읽을 때 SecurityError 예요.',
    tips: ['insertRule 은 규칙을 하나만 받아요. 두 규칙을 한 번에 넣으면 SyntaxError 예요.', '자리를 안 주면 맨 앞에 들어가서 뒤 규칙에 질 수 있어요. 끝에 넣으려면 sheet.cssRules.length 를 줘요.', '요소 하나만 바꿀 때는 el.style 이나 classList 가 쉬워요. 시트 규칙은 같은 선택자의 요소를 모두 바꿀 때 써요.'],
    html: `<h2>오늘의 날씨</h2>
<p class="city">서울: 맑음</p>
<p class="city">제주: 비</p>
<button id="undo">원래 색으로</button>`,
    css: `h2 { color: #3451c6; }
.city { margin: 4px 0; }`,
    code: `const sheet = document.styleSheets[0];
console.log(document.styleSheets.length, sheet.ownerNode);
for (const rule of sheet.cssRules) {
  console.log(rule.selectorText, rule.style.color || '(색 없음)');
}

const rule = '.city { color: #b3400a; }';
const at = sheet.insertRule(rule, sheet.cssRules.length);
console.log(at, sheet.cssRules[at].cssText);

sheet.cssRules[0].style.color = '#4f7a5a';
console.log(getComputedStyle(document.querySelector('h2')).color);

const undo = document.querySelector('#undo');
undo.addEventListener('click', () => {
  sheet.deleteRule(at);
  console.log(sheet.cssRules.length);
}, { once: true });`,
    see: ['adopted-style-sheets', 'style', 'get-computed-style', 'class-list', 'html:style', 'html:link', 'css-insert-rule'],
    kw: '스타일시트 시트 목록 CSSOM cssRules insertRule deleteRule CSSStyleRule selectorText 규칙 더하기 규칙 지우기 CSS 규칙 읽기 StyleSheetList',
    mdn: 'Web/API/Document/styleSheets',
  },
  {
    id: 'highlight-api', name: 'CSS.highlights · new Highlight()', ko: '글자에 형광펜 칠하기', cat: 'dom', lv: 3, kind: 'api', tok: ['highlights', 'Highlight'],
    easy: '글자의 범위(Range)에 이름을 붙여 등록하면, CSS 의 ::highlight(이름) 으로 그 부분만 칠해져요. 요소를 새로 만들지 않아서 문서는 그대로예요.',
    pro: "범위를 담은 new Highlight(range, …) 를 CSS.highlights.set('이름', highlight) 로 등록하면 ::highlight(이름) 규칙이 그 범위에 그려져요. span 으로 감싸는 것과 달리 DOM 을 바꾸지 않아서 빠르고, 걸어 둔 이벤트나 구조를 건드리지 않아요. ::highlight 에는 color, background-color, text-decoration, text-shadow 같은 몇 가지 속성만 들어요. 겹치면 priority 가 큰 하이라이트가 위에 그려져요. 파이어폭스는 140 부터 되지만, 146 전에는 text-decoration, 149 전에는 text-shadow 가 듣지 않아요.",
    tips: ['사용자가 고른 글자는 ::selection, 주소의 #:~:text= 로 찾아온 글자는 ::target-text 로 꾸며요. 직접 정한 범위만 ::highlight 예요.', '사파리는 user-select: none 인 글자에는 하이라이트를 그리지 않아요.', '글이 바뀌어 다시 찾을 때는 같은 이름으로 새 Highlight 를 set 하거나, clear() 로 비우고 다시 채워요.'],
    html: `<label>찾을 말 <input id="word" value="비"></label>
<p id="note">서울은 맑음, 제주는 비, 강릉은 비 온 뒤 눈이 와요.</p>`,
    css: `::highlight(found) {
  background-color: #ffd65a;
  color: #1b1d22;
}`,
    code: `const note = document.querySelector('#note');
const input = document.querySelector('#word');

function mark(word) {
  const text = note.firstChild;
  const ranges = [];
  let at = word ? text.data.indexOf(word) : -1;
  while (at !== -1) {
    const range = new Range();
    range.setStart(text, at);
    range.setEnd(text, at + word.length);
    ranges.push(range);
    at = text.data.indexOf(word, at + word.length);
  }
  CSS.highlights.set('found', new Highlight(...ranges));
  return ranges.length;
}

console.log(mark(input.value), CSS.highlights.has('found'));
console.log(note.innerHTML);
input.addEventListener('input', () => {
  console.log(\`'\${input.value}' \${mark(input.value)}곳\`);
});`,
    see: ['get-selection', 'tree-walker', 'text-content', 'css:highlight', 'css:selection', 'css:target-text'],
    kw: '하이라이트 형광펜 강조 표시 검색 결과 칠하기 찾은 글자 칠하기 Range 범위 ::highlight Custom Highlight API 커스텀 하이라이트 mark 대신',
    since: 2025,
    mdn: 'Web/API/CSS_Custom_Highlight_API',
  },
  {
    id: 'input-selection', name: 'setSelectionRange() · setRangeText()', ko: '입력 칸의 글자 고르기', cat: 'dom', lv: 3, kind: 'method', tok: ['setSelectionRange', 'setRangeText', 'selectionStart', 'selectionEnd', 'selectionDirection', 'select'],
    easy: '입력 칸이나 textarea 에서 몇 번째 글자부터 몇 번째까지 고를지 정하거나, 고른 부분만 다른 글로 바꿔요. 커서가 어디 있는지도 이 숫자로 알아요.',
    pro: "selectionStart 와 selectionEnd 는 고른 범위의 처음과 끝 위치이고, 고른 것이 없으면 둘 다 커서 자리예요. setSelectionRange(처음, 끝) 로 고르고 select() 는 모두 골라요. setRangeText(글, 처음, 끝, 모드) 는 그 범위를 글로 바꾸고, 모드('select', 'start', 'end', 'preserve')로 바꾼 뒤 고를 곳을 정해요. 처음과 끝을 빼면 지금 고른 곳을 바꿔요. text, search, url, tel, password 칸과 textarea 에서만 되고, email 과 number 칸은 selectionStart 가 null 이에요.",
    tips: ['고르기만 하고 초점은 옮기지 않아요. 사용자에게 보이려면 focus() 를 함께 불러요.', 'value 에 값을 넣으면 커서가 맨 끝으로 가요. 커서 자리를 지키며 글을 넣으려면 setRangeText 를 써요.', 'email 칸에서 setSelectionRange 를 부르면 InvalidStateError 예요. 그런 칸은 select() 로 모두 고르는 것만 돼요.'],
    sig: 'el.setSelectionRange(start, end, direction)', params: [['start', '고를 첫 글자의 위치 (0 부터)'], ['end', '고를 끝 위치. 이 자리의 글자는 빠져요'], ['direction', "'forward', 'backward', 'none'. 안 줘도 돼요"]], ret: '없음 (undefined)',
    html: `<label for="memo">메모</label>
<textarea id="memo" rows="2" cols="30">서울 맑음, 제주 비</textarea>
<button id="tag">고른 곳을 [ ] 로 감싸기</button>
<p id="out"></p>`,
    code: `const memo = document.querySelector('#memo');
const out = document.querySelector('#out');

memo.setSelectionRange(0, 2);
console.log(memo.selectionStart, memo.selectionEnd);
console.log(memo.value.slice(memo.selectionStart, memo.selectionEnd));

memo.setRangeText('부산', 0, 2, 'select');
console.log(memo.value, memo.selectionStart, memo.selectionEnd);

document.querySelector('#tag').addEventListener('click', () => {
  const start = memo.selectionStart;
  const end = memo.selectionEnd;
  const picked = memo.value.slice(start, end);
  memo.setRangeText(\`[\${picked}]\`, start, end, 'end');
  memo.focus();
  out.textContent = \`커서 자리: \${memo.selectionStart}\`;
});`,
    see: ['input-value', 'focus', 'get-selection', 'event-selectionchange', 'html:textarea', 'html:input'],
    kw: '커서 위치 캐럿 선택 범위 고르기 블록 지정 selectionStart selectionEnd select 전체 선택 글자끼워넣기 setRangeText 입력 칸 커서 옮기기',
    mdn: 'Web/API/HTMLInputElement/setSelectionRange',
  },
  {
    id: 'form-request-submit', name: 'form.requestSubmit()', ko: 'JS 로 폼 보내기', cat: 'dom', lv: 2, kind: 'method', tok: ['requestSubmit', 'submitter'],
    easy: 'JS 에서 폼을 보내요. 사용자가 보내기 단추를 누른 것처럼 입력 칸을 검사하고 submit 이벤트도 일으켜요.',
    pro: '검사에 걸리면 말풍선을 띄우고 멈춰서 submit 이 일어나지 않아요. 통과하면 submit 이벤트가 일어나서 preventDefault() 로 막을 수 있어요. 보내기 단추를 넘기면 그 단추를 누른 것이 돼요. 처리 함수에서는 event.submitter 로 그 단추를 받고, 단추의 formnovalidate 나 formaction 도 따라가요. 넘기지 않으면 submitter 는 null 이에요. 한편 form.submit() 은 검사도 submit 이벤트도 거치지 않고 바로 보내요.',
    tips: ['new FormData(form) 에는 누른 단추의 name 과 value 가 빠져요. new FormData(form, event.submitter) 로 함께 모아요.', '그 폼의 보내기 단추만 넘겨요. type="button" 이나 입력 칸을 주면 TypeError, 다른 폼의 단추를 주면 NotFoundError 예요.', '임시 저장처럼 빈 칸이 있어도 보낼 단추에는 formnovalidate 를 붙여요. 그 단추로 보낼 때만 검사를 건너뛰어요.'],
    sig: 'form.requestSubmit(submitter)', params: [['submitter', '누른 것으로 칠 보내기 단추. 안 줘도 돼요']], ret: '없음 (undefined)',
    html: `<form id="trip">
  <label>도시 <input name="city" required></label>
  <button name="act" value="save">저장</button>
  <button name="act" value="draft" formnovalidate>임시 저장</button>
</form>
<button id="empty">빈 칸으로 보내 보기</button>`,
    code: `const form = document.querySelector('#trip');
const [save, draft] = form.querySelectorAll('button');
let sent = 0;

form.addEventListener('submit', (event) => {
  event.preventDefault();
  sent += 1;
  const data = new FormData(form, event.submitter);
  console.log(event.submitter, Object.fromEntries(data));
});

form.requestSubmit(draft);
form.elements.city.value = '강릉';
form.requestSubmit(save);
form.requestSubmit();

document.querySelector('#empty').addEventListener('click', () => {
  form.elements.city.value = '';
  form.requestSubmit();
  console.log('보낸 횟수:', sent);
});`,
    see: ['event-submit', 'form-data', 'constraint-validation', 'form-elements', 'prevent-default', 'html:attr-formaction', 'event-formdata'],
    kw: '폼 보내기 JS 로 제출 요청 제출 submit 과 차이 submitter 누른 단추 어느 단추 검사하고 보내기 formnovalidate 리퀘스트서브밋',
    since: 2022,
    mdn: 'Web/API/HTMLFormElement/requestSubmit',
  },
  {
    id: 'constraint-validation', name: 'validity · checkValidity()', ko: '입력 칸 검사 결과 읽기', cat: 'dom', lv: 2, kind: 'api', tok: ['validity', 'checkValidity', 'reportValidity', 'validationMessage', 'willValidate'],
    easy: 'required, max, type="email" 같은 조건을 입력 칸이 지켰는지 JS 로 물어요. 무엇이 틀렸는지도 하나씩 참 · 거짓으로 알 수 있어요.',
    pro: "el.validity 에는 조건마다 참 · 거짓이 있어요. required 인데 비었으면 valueMissing, 이메일이나 주소의 꼴이 틀리면 typeMismatch, pattern 에 안 맞으면 patternMismatch 가 true 예요. max 를 넘으면 rangeOverflow, min 보다 작으면 rangeUnderflow, step 에 안 맞으면 stepMismatch, minlength 보다 짧으면 tooShort 예요. 모두 false 면 valid 가 true 예요. checkValidity() 는 참 · 거짓만 돌려주고, reportValidity() 는 말풍선도 띄워요. 폼에 부르면 안의 칸을 모두 봐요. disabled 나 readonly 인 칸처럼 검사하지 않는 칸은 willValidate 가 false 예요.",
    tips: ['minlength 와 maxlength 는 사용자가 직접 고친 글에만 걸려요. JS 로 value 에 짧은 글을 넣으면 tooShort 는 false 예요.', 'validationMessage 의 문구는 브라우저와 언어마다 달라요. 화면에 쓸 문구는 validity 를 보고 직접 정해요.', 'novalidate 를 붙인 폼에서도 validity 와 checkValidity() 는 그대로 돌아요. 말풍선 대신 내 화면에 알려 줄 때 써요.'],
    html: `<form id="trip" novalidate>
  <label>도시 <input name="city" required></label>
  <label>기온 <input name="temp" type="number" max="45" value="50"></label>
  <label>메일 <input name="mail" type="email" value="haneul"></label>
  <button id="check" type="button">말풍선 보기</button>
</form>
<p id="out"></p>`,
    code: `const form = document.querySelector('#trip');
const { city, temp, mail } = form.elements;
console.log(city.validity.valueMissing, temp.validity.rangeOverflow);
console.log(mail.validity.typeMismatch, mail.checkValidity());

const wrong = [...form.elements].filter((el) => !el.validity.valid);
console.log(wrong.map((el) => el.name));
console.log('폼 전체:', form.checkValidity());

city.value = '전주';
temp.value = '18';
console.log(city.validity.valid, temp.validity.valid);

const out = document.querySelector('#out');
document.querySelector('#check').addEventListener('click', () => {
  const bad = mail.validity.typeMismatch;
  out.textContent = bad ? '메일 주소를 확인해 주세요' : '';
  console.log(form.reportValidity());
});`,
    see: ['event-invalid', 'form-request-submit', 'element-internals', 'html:idea-form-validation', 'html:attr-required', 'css:user-invalid', 'make-validate'],
    kw: '유효성 검사 폼 검증 입력 검사 제약 조건 validity ValidityState valueMissing typeMismatch rangeOverflow tooShort badInput willValidate 틀린 칸 찾기 오류 문구',
    mdn: 'Web/API/ValidityState',
  },
  {
    id: 'element-internals', name: 'attachInternals()', ko: '폼 칸이 되는 나만의 태그', cat: 'dom', lv: 3, kind: 'method', tok: ['attachInternals', 'formAssociated', 'setFormValue', 'setValidity', 'ElementInternals', 'formResetCallback'],
    easy: '나만의 태그를 input 처럼 폼의 한 칸으로 만들어요. 그 태그가 정한 값이 폼과 함께 보내지고, 검사와 초기화에도 함께해요.',
    pro: "class 에 static formAssociated = true 를 적고 this.attachInternals() 로 ElementInternals 를 받아요. setFormValue(값) 로 보낼 값을 정하면 태그의 name 속성 이름으로 FormData 에 들어가요. setValidity({ valueMissing: true }, 문구) 로 검사에 걸리게 하고, setValidity({}) 로 풀어요. 폼이 초기화되면 formResetCallback, 칸이 막히거나 풀리면 formDisabledCallback 이 불려요. attachInternals 는 한 요소에 한 번만 부를 수 있고, 두 번째부터는 NotSupportedError 예요.",
    tips: ['안쪽 단추와 칸은 그림자 DOM 에 넣어요. 그냥 자식으로 넣으면 그 단추까지 바깥 폼의 칸으로 잡혀요.', 'setValidity 로 틀렸다고 알릴 때는 문구도 꼭 넣어요. 문구를 빼면 TypeError 예요.', 'internals.states.add(이름) 으로 상태를 더하면 CSS 의 :state(이름) 으로 꾸밀 수 있어요.'],
    sig: 'this.attachInternals()', ret: 'ElementInternals 객체',
    html: `<form id="trip">
  <p>여행 며칠? <day-count name="days"></day-count></p>
  <button>저장</button>
  <button type="reset">처음으로</button>
</form>`,
    code: `class DayCount extends HTMLElement {
  static formAssociated = true;
  #internals = this.attachInternals();
  #root = this.attachShadow({ mode: 'open' });
  #days = 1;
  connectedCallback() {
    this.#root.innerHTML = '<b></b> <button type="button">+1</button>';
    const plus = this.#root.querySelector('button');
    plus.addEventListener('click', () => this.#set(this.#days + 1));
    this.#set(this.#days);
  }
  formResetCallback() {
    this.#set(1);
  }
  #set(days) {
    this.#days = days;
    this.#root.querySelector('b').textContent = \`\${days}일\`;
    this.#internals.setFormValue(String(days));
  }
}
customElements.define('day-count', DayCount);

const form = document.querySelector('#trip');
console.log([...form.elements].map((el) => el.localName));
form.addEventListener('submit', (event) => {
  event.preventDefault();
  console.log(Object.fromEntries(new FormData(form)));
});`,
    see: ['custom-elements', 'shadow-dom', 'form-data', 'constraint-validation', 'css:state', 'html:idea-web-components'],
    kw: '폼 칸 커스텀 엘리먼트 폼 연결 엘리먼트 인터널스 ElementInternals formAssociated setFormValue setValidity 웹 컴포넌트 폼 값 나만의 입력 칸 form-associated',
    since: 2023,
    mdn: 'Web/API/HTMLElement/attachInternals',
  },
  {
    id: 'offset-props', name: 'offsetTop · offsetLeft · offsetParent', ko: '기준 요소에서 잰 자리', cat: 'dom', lv: 3, kind: 'prop', tok: ['offsetTop', 'offsetLeft', 'offsetParent'],
    easy: '요소가 기준 요소(offsetParent)의 안쪽 왼쪽 위에서 얼마나 떨어졌는지 픽셀 정수로 알려 줘요. 화면이 아니라 기준 요소에서 재서 스크롤해도 값이 같아요.',
    pro: 'offsetParent 는 position 이 static 이 아닌 가장 가까운 조상이에요. 표 안이라면 td, th, table 도 기준이 되고, 그런 조상이 없으면 body 예요. transform 을 준 조상도 기준이 돼요. offsetLeft 와 offsetTop 은 기준 요소의 테두리 안쪽에서 내 테두리 바깥까지의 거리예요. 정수로 반올림하고, transform 으로 옮긴 거리는 따지지 않아요. display: none 이면 offsetParent 는 null 이고 값은 0 이에요. position: fixed 로 화면에 고정한 요소도 offsetParent 가 null 이에요.',
    tips: ['문서 맨 위에서 잰 자리가 필요하면 el.getBoundingClientRect().top + window.scrollY 로 재요. offsetTop 은 기준 요소에 따라 달라져요.', '끌어 옮기기에서 자리가 엉뚱하게 나오면 부모를 봐요. 부모에 position: relative 를 줘야 부모 안에서 잰 값이 나와요.', 'svg 와 그 안의 도형에는 offsetTop 이 없어서 undefined 예요. getBoundingClientRect() 로 재요.'],
    html: `<p id="title">지도 위 표시</p>
<div id="map">
  <p id="note">제주 지도</p>
  <span id="pin"></span>
  <p id="memo" hidden>숨긴 메모</p>
</div>`,
    css: `#map {
  position: relative;
  width: 200px;
  height: 100px;
  border: 5px solid #3451c6;
  background: #dbe1ff;
}
#pin {
  position: absolute;
  left: 30px;
  top: 40px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #b3400a;
  transform: translateX(20px);
}`,
    code: `const map = document.querySelector('#map');
const pin = document.querySelector('#pin');
console.log(pin.offsetParent, pin.offsetLeft, pin.offsetTop);

const note = document.querySelector('#note');
const title = document.querySelector('#title');
console.log(note.offsetParent === map, title.offsetParent);

const pinBox = pin.getBoundingClientRect();
const mapBox = map.getBoundingClientRect();
console.log(pinBox.left - mapBox.left, pinBox.top - mapBox.top);

const memo = document.querySelector('#memo');
console.log(memo.offsetParent, memo.offsetTop);`,
    see: ['get-bounding-client-rect', 'element-size', 'scroll-top', 'css:position', 'css:idea-containing-block', 'scroll-into-view'],
    kw: '요소 위치 자리 부모 기준 위치 오프셋 옵셋 offsetTop offsetLeft offsetParent 끌기 드래그 자리 떨어진 거리 상대 위치',
    mdn: 'Web/API/HTMLElement/offsetTop',
  },
  {
    id: 'active-element', name: 'document.activeElement', ko: '지금 초점 가진 요소', cat: 'dom', lv: 2, kind: 'prop', tok: ['activeElement', 'hasFocus'],
    easy: '지금 키보드 입력을 받는 요소를 알려 줘요. 입력 칸에 커서가 있으면 그 칸이 나오고, 아무것도 고르지 않았으면 body 가 나와요.',
    pro: '초점이 iframe 안에 있으면 그 iframe 요소를, 그림자 DOM 안에 있으면 그 호스트 요소를 돌려줘요. 안쪽 요소는 el.shadowRoot.activeElement 로 알아요. 초점을 옮기는 동안 도는 focusout 처리 함수 안에서는 아직 다음 요소가 아니라 body 예요. document.hasFocus() 는 이 문서가 지금 키보드 입력을 받는지 참 · 거짓으로 알려 줘요. 다른 창이나 탭을 보고 있으면 false 예요.',
    tips: ['focusout 에서 다음에 초점을 받을 요소를 알려면 activeElement 대신 event.relatedTarget 을 봐요.', '직접 만든 메뉴를 열기 전에 activeElement 를 담아 두었다가, 닫을 때 그 요소에 focus() 를 돌려줘요. 키보드로 쓰는 사람이 길을 잃지 않아요.', '맥의 사파리에서는 단추를 눌러도 단추가 초점을 받지 않아요. 어느 단추를 눌렀는지는 event.currentTarget 으로 알아요.'],
    html: `<label>도시 <input id="city" value="서울"></label>
<button id="go">날씨 보기</button>
<p id="out"></p>`,
    code: `const out = document.querySelector('#out');
console.log('처음:', document.activeElement);

document.addEventListener('focusin', (event) => {
  const same = document.activeElement === event.target;
  out.textContent = \`초점: \${event.target.id}, 같은 요소: \${same}\`;
});

document.addEventListener('focusout', (event) => {
  console.log('떠날 때:', document.activeElement, event.relatedTarget);
});

document.querySelector('#go').addEventListener('click', () => {
  console.log('누른 뒤:', document.activeElement, document.hasFocus());
});`,
    see: ['focus', 'event-focus', 'event-focusin', 'dialog-show-modal', 'css:focus-visible', 'html:idea-focus-order'],
    kw: '포커스 확인 지금 포커스 어느 칸 초점 액티브엘리먼트 hasFocus 키보드 포커스 커서 있는 칸 현재 요소 relatedTarget',
    mdn: 'Web/API/Document/activeElement',
  },
  {
    id: 'design-mode', name: 'document.designMode', ko: '문서 전체 편집 모드', cat: 'dom', lv: 3, kind: 'prop', tok: ['designMode', 'isContentEditable'],
    easy: "문서 전체를 글 편집기처럼 고칠 수 있게 켜요. 'on' 을 넣으면 페이지의 글을 눌러 바로 고칠 수 있고, 'off' 를 넣으면 꺼져요.",
    pro: '요소 하나만 고치게 하는 contenteditable 속성과 같은 편집 기능을 문서 전체에 켜요. 켜져 있어도 스크립트와 단추는 그대로 움직여요. 사용자가 고친 글은 DOM 에 바로 들어가서 innerHTML 로 읽을 수 있어요. el.isContentEditable 은 그 요소를 지금 고칠 수 있는지 알려 줘서, 켜져 있는 동안에는 보통 문단도 true 예요. 빈 iframe 의 문서에 켜서 글 편집기를 만들기도 하지만, 지금은 고칠 곳에만 contenteditable 을 붙이는 편이 많아요.',
    tips: ["개발자 도구의 콘솔에 document.designMode = 'on' 을 적으면 어느 페이지든 글을 고쳐 볼 수 있어요. 내 화면에서만 바뀌고 새로 열면 돌아와요.", '고친 글을 저장해 다시 화면에 넣을 때는 script 나 onclick 같은 코드가 섞이지 않게 걸러요. 글자만 필요하면 textContent 로 넣어요.', '글 한 곳만 고치게 하려면 그 요소에 contenteditable 을 붙여요. 제목이나 단추까지 고쳐지는 일이 없어요.'],
    html: `<h2>강릉 여행</h2>
<p id="note">첫날은 바다, 둘째 날은 비가 와서 박물관.</p>
<p id="memo" contenteditable>메모: 우산 챙기기</p>
<button id="edit">편집 켜기</button>`,
    code: `const note = document.querySelector('#note');
const memo = document.querySelector('#memo');
const edit = document.querySelector('#edit');
console.log(document.designMode);
console.log(note.isContentEditable, memo.isContentEditable);

edit.addEventListener('click', () => {
  const on = document.designMode === 'off';
  document.designMode = on ? 'on' : 'off';
  edit.textContent = on ? '편집 끄기' : '편집 켜기';
  console.log(document.designMode, note.isContentEditable);
});`,
    see: ['inner-html', 'text-content', 'get-selection', 'event-beforeinput', 'event-input', 'html:attr-contenteditable'],
    kw: '편집 모드 글 고치기 페이지 편집 디자인모드 contenteditable isContentEditable 글 편집기 위지윅 wysiwyg 콘솔에서 글 고치기 전체 편집',
    mdn: 'Web/API/Document/designMode',
  },
  {
    id: 'document-collections', name: 'document.forms · images · links', ko: '폼, 그림, 링크 모음', cat: 'dom', lv: 3, kind: 'prop', tok: ['forms', 'images', 'links', 'scripts'],
    easy: '페이지에 있는 모든 폼, 그림, 링크를 목록으로 바로 꺼내요. 요소를 더하거나 빼면 목록도 저절로 따라 바뀌어요.',
    pro: "document.forms, images, links, scripts 는 요소를 문서 차례대로 담은 살아 있는 HTMLCollection 이에요. links 에는 href 가 있는 a 와 area 만 들어가요. [0] 처럼 차례로 꺼내거나, document.forms.trip 처럼 id 나 name 으로 꺼내요. forEach 는 없어서 for...of 로 돌거나 [...목록] 으로 배열로 바꿔요. querySelectorAll('img') 로도 같은 요소를 찾지만, 그쪽은 부른 순간의 목록이 그대로 남는 NodeList 예요.",
    tips: ["href 가 없는 a 는 links 에 들어가지 않아요. a 를 모두 찾으려면 querySelectorAll('a') 를 써요.", '목록을 돌면서 요소를 지우면 차례가 당겨져서 몇 개를 건너뛰어요. [...document.images] 로 배열로 바꾼 뒤 지워요.', 'document.anchors 는 name 속성이 있는 a 만 담는 옛 목록이에요. 새 코드에서는 쓰지 않아요.'],
    html: `<form id="trip"><label>도시 <input name="city" value="부산"></label></form>
<img src="weather.svg" alt="날씨" width="40">
<p><a href="#plan">일정</a> <a>주소 없는 링크</a></p>
<p id="plan">부산 일정: 바다 보기</p>`,
    code: `console.log(document.forms.length);
console.log(document.forms.trip.elements.city.value);
console.log(document.links.length, document.links[0].textContent);

const images = document.images;
console.log(images.length, images[0].alt);
const img = document.createElement('img');
img.src = 'mountain.svg';
img.alt = '산';
img.width = 40;
document.body.append(img);
console.log(images.length, typeof images.forEach);

for (const link of document.links) {
  link.textContent += ' (링크)';
}
console.log([...images].map((image) => image.alt));`,
    see: ['query-selector-all', 'get-elements-by-class-name', 'node-list', 'form-elements', 'html:form', 'html:img'],
    kw: '문서 모음 폼 목록 그림 목록 이미지 목록 링크 목록 HTMLCollection 살아 있는 목록 document.images document.links document.scripts 이름으로 꺼내기',
    mdn: 'Web/API/Document/forms',
  },
  {
    id: 'current-script', name: 'document.currentScript', ko: '지금 도는 script 태그', cat: 'dom', lv: 3, kind: 'prop', tok: ['currentScript'],
    easy: '지금 처음 돌고 있는 script 태그를 돌려줘요. 그 태그에 적은 data- 속성을 스스로 읽어서 설정으로 쓸 때 편해요.',
    pro: 'script 가 처음 도는 동안에만 그 script 요소이고, 다 돌고 나면 null 이에요. 그래서 setTimeout 이나 이벤트 처리 함수 안에서는 null 이에요. async 나 defer 로 건 script 도 도는 동안에는 자기 요소가 나와요. type="module" 인 script 와 그림자 DOM 안에 넣은 script 에서는 늘 null 이에요. 모듈은 import.meta.url 로 자기 주소를 알아요.',
    tips: ['같은 파일을 여러 번 걸 때 태그마다 data-city 를 다르게 적고, 파일 안에서는 document.currentScript.dataset.city 로 읽어요.', '나중에 부를 함수에서도 자기 태그가 필요하면, 파일 맨 위에서 const me = document.currentScript 로 담아 둬요.', 'document.scripts 의 마지막 것을 자기로 여기는 옛 방법은 async 나 defer 에서 틀려요. currentScript 를 써요.'],
    html: `<ul>
  <li>우산</li>
  <li>물병</li>
</ul>
<!-- count.js 는 자기 태그의 data-who 를 읽고 li 를 세요 -->
<script src="count.js" data-who="첫째"></script>
<ul>
  <li>모자</li>
</ul>
<script src="count.js" data-who="둘째"></script>`,
    code: `const me = document.currentScript;
console.log(me.tagName, me.isConnected);

function isMine() {
  return document.currentScript === me;
}
console.log('처음 도는 중:', isMine());

setTimeout(() => {
  console.log('나중에:', document.currentScript, me.tagName);
}, 0);`,
    see: ['module-script', 'import-meta', 'dataset', 'html:script', 'html:attr-defer', 'document-collections'],
    kw: '현재 스크립트 자기 태그 스크립트 태그 찾기 스크립트 설정 data- 속성 커런트스크립트 위젯 넣기 끼워 넣는 코드',
    mdn: 'Web/API/Document/currentScript',
  },
  {
    id: 'document-write', name: 'document.write()', ko: '문서에 바로 써넣기', cat: 'dom', lv: 3, kind: 'method', old: true, tok: ['write', 'writeln'],
    easy: '글로 적은 HTML 을 문서에 바로 써넣는 옛 방법이에요. 페이지를 다 읽은 뒤에 부르면 화면에 있던 것이 모두 지워져요.',
    pro: '문서를 읽는 중에 부르면 지금 도는 script 바로 뒤에 글을 끼워 넣고 이어서 읽어요. 다 읽은 뒤에 부르면 먼저 document.open() 이 불려서 문서가 비워지고, 걸어 둔 이벤트 처리 함수도 모두 사라져요. async, defer, type="module" 로 건 script 에서 부르면 무시돼요. 쓴 글에 script 파일이 있으면 그 파일을 받을 때까지 문서 읽기가 멈춰요. writeln 은 같은 일을 하고 끝에 줄바꿈을 하나 붙여요.',
    tips: ['단추를 누른 뒤처럼 나중에 글을 더할 때는 append 나 insertAdjacentHTML 을 써요. write 는 페이지를 통째로 지워요.', '사용자가 적은 글을 write 에 넣으면 태그가 그대로 살아나서 위험해요. 글은 textContent 로 넣어요.', '오래된 끼워 넣기 코드가 write 를 쓰면 async 를 붙였을 때 아무것도 나오지 않아요. write 를 안 쓰는 코드로 바꿔요.'],
    sig: 'document.write(markup)', params: [['markup', '써넣을 HTML 글. 여러 개를 주면 이어 붙여요']], ret: '없음 (undefined)',
    html: `<p>원래 있던 글: 서울 비</p>
<button id="safe">append 로 더하기</button>
<button id="later">다 읽은 뒤 write 하기</button>`,
    code: `// 문서를 읽는 중이라서 이 script 바로 뒤에 끼워 넣어져요
document.write('<p id="w">write 로 넣은 글: 제주 맑음</p>');
console.log(document.readyState, document.querySelector('#w'));

document.querySelector('#safe').addEventListener('click', () => {
  const p = document.createElement('p');
  p.textContent = 'append 로 넣은 글: 부산 흐림';
  document.body.append(p);
});

document.querySelector('#later').addEventListener('click', () => {
  document.write('<p>새로 쓴 글만 남았어요</p>');
  document.close();
  console.log(document.body.innerHTML);
});`,
    see: ['append', 'insert-adjacent-html', 'create-element', 'text-content', 'event-dom-content-loaded', 'html:attr-defer'],
    kw: '문서에 쓰기 도큐먼트 라이트 writeln document.open document.close 화면이 사라짐 하얀 화면 페이지가 지워짐 옛 방법 광고 코드',
    mdn: 'Web/API/Document/write',
  },
] satisfies JsEntry[]

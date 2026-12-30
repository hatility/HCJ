// 왜 안 되지? (this · 화면 · 이벤트 · 날짜 · 저장 · 기다리는 일): bad 는 안 되는 코드, code 는 고친 코드예요. 둘이 찍는 것이 달라야 해요.
import type { JsEntry } from '../../types'

export default [
  {
    id: 'why-arrow-method', name: '메서드에서 제 값이 안 나와요', ko: '자기 this 가 없는 화살표', cat: 'why', lv: 2, kind: 'why',
    easy: '객체에 분명히 적은 값이 undefined 로 나오면, 메서드를 화살표 함수로 적은 탓이에요. where() { } 꼴로 고치면 this 가 그 객체를 가리켜요.',
    pro: '화살표 함수는 부를 때 this 를 새로 받지 않고, 적힌 자리의 this 를 그대로 써요. 객체의 { } 는 this 를 만드는 자리가 아니에요. 그래서 여기서는 스크립트 맨 바깥의 this 인 window 를 봐요. 거기에 city 가 없으니 undefined 예요. 모듈에서는 맨 바깥 this 가 undefined 라서 같은 코드가 오류로 멈춰요.',
    tips: ['this.name 이 빈 문자열로 나와도 같은 까닭이에요. window 에는 name 이라는 속성이 원래 있어요.', '메서드 안에서 쓰는 콜백은 거꾸로 화살표가 맞아요. 바깥 메서드의 this 를 그대로 이어 써요.', '클래스 필드에 적은 화살표 함수는 괜찮아요. 그 자리의 this 는 새로 만든 객체예요.'],
    bad: `const trip = {
  city: '제주',
  where: () => this.city,
};

console.log(trip.where());`,
    code: `const trip = {
  city: '제주',
  where() { return this.city; },
};

console.log(trip.where());`,
    see: ['this', 'arrow-function', 'method', 'why-this-lost', 'class-fields'],
    kw: '화살표함수this 화살표함수 메서드this this안됨 this undefined 객체값안나옴 값을못읽음 this가window',
  },
  {
    id: 'why-var-loop', name: '타이머마다 번호가 똑같아요', ko: 'var 하나를 같이 봄', cat: 'why', lv: 2, kind: 'why',
    easy: '하루씩 세려던 타이머가 모두 4일째라고 하면, var 로 만든 i 하나를 다 같이 보고 있는 거예요. let 으로 바꾸면 한 바퀴마다 제 i 를 가져요.',
    pro: '타이머는 반복이 다 끝난 뒤에 불리는데, 그때 i 는 벌써 4 예요. var 는 { } 가 아니라 함수에 묶여서 변수가 하나뿐이에요. for 의 괄호 안에 let 을 적으면 바퀴마다 새 변수를 만들어 앞 바퀴의 값을 옮겨 담아요. setTimeout(show, 0, i) 처럼 값을 함께 넘기는 길도 있어요. 그러면 타이머를 걸던 때의 값이 들어가요.',
    tips: ['3 이 아니라 4 인 까닭은, i 가 4 가 되어야 반복이 멈추기 때문이에요.', '반복문에서 단추마다 리스너를 걸 때도 같아요. 어느 단추를 눌러도 똑같은 번호가 나와요.', 'let i 를 for 앞줄에 따로 적으면 변수가 다시 하나가 돼요. 꼭 괄호 안에 적어요.'],
    bad: `const days = [];

for (var i = 1; i <= 3; i++) {
  setTimeout(() => days.push(\`\${i}일째\`), 0);
}

setTimeout(() => console.log(days), 0);`,
    code: `const days = [];

for (let i = 1; i <= 3; i++) {
  setTimeout(() => days.push(\`\${i}일째\`), 0);
}

setTimeout(() => console.log(days), 0);`,
    see: ['var', 'let', 'closure', 'for', 'set-timeout'],
    kw: '반복문setTimeout for문setTimeout 마지막값만나옴 반복문타이머같은값 같은숫자만나옴 번호가같음 var반복문 클로저 i값',
  },
  {
    id: 'why-this-lost', name: '넘긴 메서드에서 값이 비어요', ko: '부를 때 점 앞이 없음', cat: 'why', lv: 2, kind: 'why',
    easy: '바로 부르면 잘 되는 메서드가 setTimeout() 에 넘기면 undefined 를 찍어요. 함수만 떼어 넘겨서 주인을 잃은 것이니, () => trip.go() 로 감싸요.',
    pro: 'this 는 함수를 적은 곳이 아니라, 부르는 순간에 점 앞을 보고 정해요. trip.go 를 넘기면 함수만 건너가고, trip 에서 꺼냈다는 것은 남지 않아요. setTimeout() 은 그 함수를 this 가 window 인 채로 불러요. 감싸 두면 때가 됐을 때 trip.go() 를 점까지 찍어 부르니 잃을 것이 없어요. trip.go.bind(trip) 을 넘겨도 돼요.',
    tips: ['단추의 리스너로 넘기면 this 는 그 단추가 돼요. 값이 비는 모양은 똑같아요.', 'const { go } = trip 으로 꺼낸 다음 go() 로 불러도 잃어요. 모듈과 클래스에서는 TypeError 로 멈춰요.', 'forEach() 나 map() 에 넘길 때는 둘째 값으로 trip 을 더 적으면 그것이 this 가 돼요.'],
    bad: `const trip = {
  city: '제주',
  go() { console.log(\`\${this.city} 출발\`); },
};

setTimeout(trip.go, 0);`,
    code: `const trip = {
  city: '제주',
  go() { console.log(\`\${this.city} 출발\`); },
};

setTimeout(() => trip.go(), 0);`,
    see: ['this', 'bind', 'set-timeout', 'why-arrow-method', 'msg-read-undefined'],
    kw: 'this사라짐 콜백this thisundefined this가undefined this안됨 this잃어버림 메서드넘기기 this가바뀜 bind self',
  },
  {
    id: 'why-call-now', name: '누르기도 전에 실행돼요', ko: '함수 뒤에 붙인 괄호', cat: 'why', lv: 2, kind: 'why',
    easy: '단추를 누르지도 않았는데 일이 끝나 있는 것은, 리스너 자리에 pack() 처럼 괄호까지 적어서예요. 괄호를 떼고 pack 만 적어요.',
    pro: '괄호는 지금 부르라는 뜻이에요. 그래서 리스너를 걸기도 전에 pack() 이 돌고, 그 결과가 리스너 자리에 들어가요. 여기서는 돌려주는 값이 없어 undefined 가 들어가요. addEventListener() 는 그것을 오류 없이 넘기고, 정작 누르면 조용해요. 넣을 값이 있으면 () => pack(3) 처럼 함수로 감싸요.',
    tips: ['열자마자 한 번 돌고 그 뒤로는 눌러도 조용하다면 이 괄호부터 봐요.', '태그에 적는 onclick="pack()" 은 거꾸로 괄호가 있어야 해요. onclick="pack" 은 아무 일도 안 해요.', 'debounce(pack, 300) 처럼 새 함수를 돌려주는 것은 괄호가 있어도 맞아요.'],
    html: `<button type="button">짐 싸기</button>
<p id="out">0번 쌌어요</p>`,
    bad: `const button = document.querySelector('button');
const out = document.querySelector('#out');
let count = 0;

function pack() {
  count += 1;
  out.textContent = \`\${count}번 쌌어요\`;
}

button.addEventListener('click', pack());
console.log('누르기 전:', out.textContent);`,
    code: `const button = document.querySelector('button');
const out = document.querySelector('#out');
let count = 0;

function pack() {
  count += 1;
  out.textContent = \`\${count}번 쌌어요\`;
}

button.addEventListener('click', pack);
console.log('누르기 전:', out.textContent);`,
    see: ['add-event-listener', 'function', 'vs-onclick-listener', 'set-timeout', 'why-late-element'],
    kw: '바로실행됨 클릭안했는데실행 버튼안눌렀는데실행 클릭전에실행 저절로실행 함수괄호 콜백괄호 onclick 눌러도조용함',
  },
  {
    id: 'why-late-element', name: '새로 넣은 단추가 조용해요', ko: '있던 단추에만 걸림', cat: 'why', lv: 2, kind: 'why',
    easy: '처음부터 있던 단추는 되는데 나중에 넣은 단추는 눌러도 조용해요. 리스너는 걸던 때 있던 요소에만 붙으니, 늘 그 자리에 있는 부모에 걸어요.',
    pro: 'addEventListener() 는 그때 찾은 요소 하나에 붙어요. 같은 선택자에 맞는 단추가 뒤에 생겨도 따라가서 걸어 주지 않아요. 누른 일은 부모로 올라가니, 부모에 걸어 두면 언제 넣은 단추든 받아요. 이렇게 맡기는 것을 이벤트 위임이라고 해요. 단추를 만들 때 그 자리에서 바로 걸어도 돼요.',
    tips: ["부모에 걸면 단추 사이의 빈 곳을 눌러도 불려요. event.target.closest('button') 이 있을 때만 일하게 해요.", 'cloneNode(true) 로 베낀 단추에도 addEventListener() 로 건 것은 따라오지 않아요.', '목록을 innerHTML 로 다시 그렸다면, 보기에는 같아도 모두 새 단추예요.'],
    html: `<div id="list">
  <button type="button">우산</button>
</div>`,
    bad: `const list = document.querySelector('#list');
const button = list.querySelector('button');
const pack = (event) => console.log(\`\${event.target.textContent} 챙김\`);

button.addEventListener('click', pack);

const late = document.createElement('button');
late.type = 'button';
late.textContent = '지도';
list.append(late);

button.click();
late.click();`,
    code: `const list = document.querySelector('#list');
const button = list.querySelector('button');
const pack = (event) => console.log(\`\${event.target.textContent} 챙김\`);

list.addEventListener('click', pack);

const late = document.createElement('button');
late.type = 'button';
late.textContent = '지도';
list.append(late);

button.click();
late.click();`,
    see: ['event-delegation', 'event-bubbling', 'closest', 'create-element', 'why-innerhtml-plus', 'why-target-inner'],
    kw: '클릭안됨 동적요소이벤트 새로만든버튼 나중에추가한버튼 새버튼클릭안됨 추가한버튼클릭안됨 이벤트안걸림 이벤트위임 동적생성 버튼이안눌려요 클릭해도아무일도안일어나요 눌러도아무일도안일어나요 버튼눌러도반응이없어요',
  },
  {
    id: 'why-late-answer', name: '적은 말과 다른 결과가 떠요', ko: '늦게 온 옛 답', cat: 'why', lv: 3, kind: 'why',
    easy: '부산을 찾았는데 먼저 친 ‘부’ 의 결과가 떠 있으면, 앞 요청의 답이 더 늦게 와서 덮은 거예요. 답이 오면 지금 적힌 말과 같은지 보고 그려요.',
    pro: '요청이 보낸 차례대로 돌아온다는 약속은 없어요. 한 글자로 찾으면 맞는 것이 많아서 답이 더 늦기도 해요. await 아래는 답이 온 다음에 도니, 거기서 입력 칸을 다시 읽어 견주면 옛 답을 버릴 수 있어요. 새로 찾을 때 앞 요청을 AbortController 로 취소하는 길도 있어요.',
    tips: ['디바운스는 요청을 줄여 줄 뿐이에요. 두 번 보냈다면 차례가 바뀔 틈은 여전히 있어요.', '내 컴퓨터에서는 답이 빨라서 잘 안 보여요. 개발자 도구에서 네트워크를 느리게 해 놓고 빨리 적어 봐요.', '탭을 빨리 옮겨 다닐 때도 같은 일이 생겨요. 답이 온 뒤에 지금 고른 탭이 맞는지 봐요.'],
    html: `<input id="word" aria-label="도시">
<p id="out"></p>`,
    bad: `const word = document.querySelector('#word');
const out = document.querySelector('#out');
const show = (text) => { out.textContent = \`\${text} 검색 결과\`; };
// 서버가 답하는 데 걸리는 시간을 흉내 내요
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

async function search(text, ms) {
  word.value = text;
  await wait(ms);
  show(text);
}

search('부', 100);
search('부산', 20);
setTimeout(() => console.log(out.textContent), 150);`,
    code: `const word = document.querySelector('#word');
const out = document.querySelector('#out');
const show = (text) => { out.textContent = \`\${text} 검색 결과\`; };
// 서버가 답하는 데 걸리는 시간을 흉내 내요
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

async function search(text, ms) {
  word.value = text;
  await wait(ms);
  if (text === word.value) show(text);
}

search('부', 100);
search('부산', 20);
setTimeout(() => console.log(out.textContent), 150);`,
    see: ['abort-controller', 'debounce', 'fetch', 'await', 'event-input', 'async-in-loops'],
    kw: '검색결과이상 검색결과뒤바뀌어요 옛결과 요청순서 응답순서 fetch순서 경쟁상태 레이스컨디션 자동완성',
  },
  {
    id: 'why-innerhtml-plus', name: '글을 덧붙이니 단추가 먹통이에요', ko: '안쪽을 통째로 새로 만듦', cat: 'why', lv: 2, kind: 'why',
    easy: '잘 되던 단추가 글을 덧붙인 뒤로 조용해요. innerHTML += 는 안쪽을 모두 새로 만드니, 있는 것은 두고 뒤에만 넣는 append() 를 써요.',
    pro: "+= 는 안의 내용을 글로 뽑아 뒤에 붙이고, 그 글로 안쪽을 통째로 다시 만들라는 뜻이에요. 옛 단추는 버려지고 똑같이 생긴 새 단추가 들어와요. 리스너는 HTML 글에 적히지 않으니 따라오지 못해요. 태그를 덧붙일 때는 insertAdjacentHTML('beforeend', 글) 을 써요. 있던 것이 그대로 남아요.",
    tips: ['미리 찾아 둔 변수는 버려진 옛 단추를 가리켜요. 그 글자를 바꿔도 화면은 그대로고 오류도 없어요.', '적던 글과 체크, 굴려 둔 자리, 재생하던 영상도 함께 처음으로 돌아가요.', '반복문에서 += 로 한 줄씩 붙이면 바퀴마다 전부 다시 만들어요. 글을 다 모아서 한 번에 넣어요.'],
    html: `<p id="sky">
  서울 <button type="button">새로 받기</button>
</p>`,
    bad: `const sky = document.querySelector('#sky');

sky.querySelector('button').addEventListener('click', (event) => {
  event.target.textContent = '받는 중';
});

sky.innerHTML += ' 맑음';

const button = sky.querySelector('button');
button.click();
console.log('누른 뒤:', button.textContent);`,
    code: `const sky = document.querySelector('#sky');

sky.querySelector('button').addEventListener('click', (event) => {
  event.target.textContent = '받는 중';
});

sky.append(' 맑음');

const button = sky.querySelector('button');
button.click();
console.log('누른 뒤:', button.textContent);`,
    see: ['inner-html', 'append', 'insert-adjacent-html', 'why-late-element', 'vs-inner-html-text-content'],
    kw: 'innerHTML더하기 이벤트사라짐 innerHTML이벤트사라짐 리스너사라짐 버튼안눌림 입력값날아감 클릭안됨 innerHTML추가 먹통',
  },
  {
    id: 'why-input-plus', name: '입력한 수를 더하니 이어져요', ko: '입력 칸 값은 문자열', cat: 'why', lv: 2, kind: 'why',
    easy: '2 와 1 을 적고 더했는데 21 이 나오면, 입력 칸이 숫자가 아니라 글자를 준 거예요. Number() 로 바꾼 다음 더하면 3 이 돼요.',
    pro: "type=\"number\" 는 적는 방식과 검사만 바꿔요. value 는 어느 칸이든 문자열이고, + 는 한쪽이라도 문자열이면 이어 붙여요. 숫자 칸에서는 valueAsNumber 가 처음부터 숫자를 줘요. 칸이 비었을 때가 서로 달라서, Number('') 는 0 이고 valueAsNumber 는 NaN 이에요.",
    tips: ['빼기와 곱하기는 글자를 숫자로 바꿔서 셈해요. 다른 셈은 맞는데 더하기만 이상하면 이 까닭이에요.', '고르는 칸(select)과 미는 칸(type="range")의 값도 글자예요.', "0 에서 시작해 += 로 하나씩 쌓아도 '021' 같은 글자가 돼요."],
    html: `<label>어른 <input id="adult" type="number" value="2"></label>
<label>아이 <input id="child" type="number" value="1"></label>`,
    bad: `const adult = document.querySelector('#adult').value;
const child = document.querySelector('#child').value;

const total = adult + child;
console.log(\`모두 \${total}명\`);`,
    code: `const adult = document.querySelector('#adult').value;
const child = document.querySelector('#child').value;

const total = Number(adult) + Number(child);
console.log(\`모두 \${total}명\`);`,
    see: ['input-value', 'value-as-number', 'number-convert', 'op-string-concat', 'why-plus-string', 'why-number-empty'],
    kw: '입력값더하기 input값더하기 숫자가이어짐 1더하기1이11 덧셈안됨 합계이상 문자열로더해짐 input숫자 계산기',
  },
  {
    id: 'why-checkbox-value', name: '체크를 껐는데도 on 이에요', ko: '켜짐이 아닌 보낼 값', cat: 'why', lv: 2, kind: 'why',
    easy: '체크를 꺼도 켜도 on 이 나오는 것은, 켜졌는지가 아니라 서버로 보낼 값을 읽어서예요. value 대신 checked 를 읽으면 true 와 false 로 알려 줘요.',
    pro: "체크 상자의 value 는 켜져 있을 때 폼이 함께 보내는 글이에요. 눌러도 바뀌지 않고, 따로 적지 않으면 늘 'on' 이에요. 그래서 if (rain.value) 는 언제나 참이에요. 상자에 name 을 적어 뒀다면 new FormData(form).has('rain') 으로 물어도 돼요. 꺼진 상자는 폼 자료에 아예 들어가지 않아요.",
    tips: ["getAttribute('checked') 로 읽어도 틀려요. HTML 에 적어 둔 처음 상태라서 눌러도 안 바뀌어요.", '라디오도 하나하나의 value 는 고정이에요. 고른 값은 form.elements.sky.value 처럼 묶음에서 한 번에 읽어요.'],
    html: `<label><input id="rain" type="checkbox" checked> 비 오면 알림</label>`,
    bad: `const rain = document.querySelector('#rain');

rain.addEventListener('change', () => {
  const on = rain.value;
  console.log('알림:', on);
});

rain.click();`,
    code: `const rain = document.querySelector('#rain');

rain.addEventListener('change', () => {
  const on = rain.checked;
  console.log('알림:', on);
});

rain.click();`,
    see: ['element-checked', 'html:input-checkbox', 'html:why-checkbox-on', 'event-input', 'truthy-falsy'],
    kw: '체크박스값항상on 체크박스 체크안했는데on 체크박스값안바뀜 체크여부 checkbox값 체크확인 라디오값',
  },
  {
    id: 'why-keydown-late', name: '글자 수가 한 박자 늦어요', ko: '값이 바뀌기 전에 셈', cat: 'why', lv: 2, kind: 'why',
    easy: '네 글자를 쳤는데 3자라고 나와요. keydown 은 글자가 칸에 들어가기 전에 오니, 값이 바뀐 다음에 오는 input 에 걸어요.',
    pro: 'keydown 은 키가 눌린 순간의 일이에요. 이때 preventDefault() 로 글자를 막을 수도 있어야 해서, 칸의 값은 리스너가 다 돈 다음에 바뀌어요. keyup 으로 옮기면 맞는 것처럼 보이지만, 키를 누르고 있거나 마우스로 붙여 넣으면 다시 어긋나요. input 은 사람이 어떻게 바꾸든 값이 바뀔 때마다 와요.',
    tips: ['한글은 앞 글자에 합쳐지는 키가 많아서 맞게 나올 때도 있어요. 숫자를 쳐 보면 바로 드러나요.', '칸에 처음부터 글이 있으면 열 때도 한 번 세어 줘요. 이미 적힌 글에는 이벤트가 오지 않아요.', '맞게 세는데도 하나 많다면 이모지를 봐요. length 는 이모지 하나를 2 로 세기도 해요.'],
    html: `<input id="code" aria-label="예약 번호">
<p id="out">0자</p>`,
    bad: `const code = document.querySelector('#code');
const out = document.querySelector('#out');
const count = () => { out.textContent = \`\${code.value.length}자\`; };

code.addEventListener('keydown', count);

// 사람이 칠 때의 차례: 키가 눌리고, 글자가 들어가고, 바뀌었다고 알려요
for (const key of 'K7A2') {
  code.dispatchEvent(new KeyboardEvent('keydown', { key }));
  code.value += key;
  code.dispatchEvent(new InputEvent('input'));
}

console.log(code.value, out.textContent);`,
    code: `const code = document.querySelector('#code');
const out = document.querySelector('#out');
const count = () => { out.textContent = \`\${code.value.length}자\`; };

code.addEventListener('input', count);

// 사람이 칠 때의 차례: 키가 눌리고, 글자가 들어가고, 바뀌었다고 알려요
for (const key of 'K7A2') {
  code.dispatchEvent(new KeyboardEvent('keydown', { key }));
  code.value += key;
  code.dispatchEvent(new InputEvent('input'));
}

console.log(code.value, out.textContent);`,
    see: ['event-input', 'event-keydown', 'vs-keydown-input', 'input-value', 'why-emoji-length'],
    kw: '글자수세기 글자수안맞음 한글자늦음 글자수늦게 입력값늦음 마지막글자빠짐 keyup keypress 실시간입력',
  },
  {
    id: 'why-interval-double', name: '누를수록 점점 빨라져요', ko: '겹쳐 걸린 타이머', cat: 'why', lv: 2, kind: 'why',
    easy: '시작을 누를 때마다 숫자가 더 빨리 올라가면, 먼저 건 타이머가 도는 채로 하나 더 걸린 거예요. 새로 걸기 전에 clearInterval() 로 앞의 것을 멈춰요.',
    pro: 'setInterval() 은 부를 때마다 따로 도는 타이머를 하나씩 만들어요. timer 에 새 번호를 담아도 먼저 돌던 것은 멈추지 않고, 그 번호만 잃어버려요. 그래서 두 번 누르면 2 씩, 세 번 누르면 3 씩 올라가요. 처음 누를 때는 timer 가 undefined 예요. clearInterval() 은 없는 번호를 받으면 그냥 지나가니 따로 살피지 않아도 돼요.',
    tips: ['멈춤을 눌러도 계속 올라간다면 같은 까닭이에요. 남은 번호는 마지막 것 하나라서 앞의 것은 멈출 길이 없어요.', '도는 동안 시작 단추를 disabled 로 두면 처음부터 겹치지 않아요.', '화면을 그리는 함수 안에서 타이머를 걸어도 그릴 때마다 겹쳐요. 밖에서 한 번만 걸어요.'],
    html: `<button type="button">시작</button>
<p id="out">0</p>`,
    bad: `const start = document.querySelector('button');
const out = document.querySelector('#out');
let count = 0;
let timer;

function tick() {
  count += 1;
  out.textContent = count;
}

start.addEventListener('click', () => {
  timer = setInterval(tick, 100);
});

start.click();
start.click();
setTimeout(() => console.log(\`0.1초마다 \${count}씩\`), 150);`,
    code: `const start = document.querySelector('button');
const out = document.querySelector('#out');
let count = 0;
let timer;

function tick() {
  count += 1;
  out.textContent = count;
}

start.addEventListener('click', () => {
  clearInterval(timer);
  timer = setInterval(tick, 100);
});

start.click();
start.click();
setTimeout(() => console.log(\`0.1초마다 \${count}씩\`), 150);`,
    see: ['set-interval', 'clear-timeout', 'make-stopwatch', 'make-countdown', 'why-click-twice'],
    kw: 'setInterval중복 타이머빨라짐 setInterval점점빨라짐 타이머안멈춰요 타이머여러개 시작버튼두번 clearInterval안됨 초시계 카운트',
  },
  {
    id: 'why-click-twice', name: '한 번 눌렀는데 두 번 돌아요', ko: '리스너가 두 개', cat: 'why', lv: 2, kind: 'why',
    easy: '한 번 눌렀는데 우산이 두 개 담기는 것은, 같은 단추에 리스너가 둘 걸려서예요. 이름 붙인 함수를 그대로 넘기면 여러 번 걸어도 하나로 쳐요.',
    pro: '화면을 다시 그리는 함수 안에서 리스너를 걸면 그릴 때마다 하나씩 더 붙어요. addEventListener() 는 같은 함수가 벌써 걸려 있으면 넘어가요. 하지만 () => add() 는 이 줄을 지날 때마다 새로 만들어지는 함수라서 같은 것으로 치지 않아요. 그리는 함수 밖에서 딱 한 번 거는 것이 가장 깔끔해요.',
    tips: ['label 에 건 click 은 하나만 걸어도 두 번 불려요. 안의 체크 상자까지 눌러 주기 때문이니, 상자의 change 에 걸어요.', '태그의 onclick 과 JS 의 리스너를 함께 적어 두면 둘 다 돌아요.', '개발자 도구에서 요소를 고르면 걸린 리스너가 모두 보여요. 어디서 걸었는지 줄 번호로 따라가요.'],
    html: `<button type="button"></button>
<p id="out">우산 0개</p>`,
    bad: `const button = document.querySelector('button');
const out = document.querySelector('#out');
let count = 0;

function add() {
  count += 1;
  out.textContent = \`우산 \${count}개\`;
}

function draw(text) {
  button.textContent = text;
  button.addEventListener('click', () => add());
}

draw('불러오는 중');
draw('우산 담기');

button.click();
console.log(out.textContent);`,
    code: `const button = document.querySelector('button');
const out = document.querySelector('#out');
let count = 0;

function add() {
  count += 1;
  out.textContent = \`우산 \${count}개\`;
}

function draw(text) {
  button.textContent = text;
  button.addEventListener('click', add);
}

draw('불러오는 중');
draw('우산 담기');

button.click();
console.log(out.textContent);`,
    see: ['add-event-listener', 'why-remove-listener', 'why-event-bubble', 'event-delegation', 'html:label'],
    kw: '이벤트중복 클릭두번실행 이벤트두번실행됨 두번실행 두번호출 중복등록 리스너중복 여러번실행 버튼두번 두번실행돼요 클릭이두번돼요 함수가두번불려요',
  },
  {
    id: 'why-remove-listener', name: '떼어 냈는데 계속 불려요', ko: '생김새만 같은 함수', cat: 'why', lv: 2, kind: 'why',
    easy: '리스너를 떼었는데 눌러도 여전히 일해요. 걸 때와 똑같은 함수를 넘겨야 떼어지니, 함수에 이름을 붙이고 두 곳에 그 이름을 적어요.',
    pro: '() => count++ 를 두 번 적으면 글자는 같아도 서로 다른 함수 둘이에요. removeEventListener() 는 생김새가 아니라 같은 함수인지를 보고, 맞는 것이 없으면 말없이 지나가요. 이름을 붙이기 번거로우면 걸 때 { signal } 을 함께 주고, 뗄 때 그 컨트롤러의 abort() 를 불러요. 어떤 함수였는지 몰라도 떼어져요.',
    tips: ['trip.add.bind(trip) 처럼 묶은 함수도 적을 때마다 새것이에요. 한 번 만들어 변수에 담아 둬요.', '같은 함수인데도 안 떼어지면 셋째 값을 봐요. { capture: true } 로 걸었으면 뗄 때도 적어야 해요.', 'button.onclick = null 은 onclick 에 넣은 것만 떼요. addEventListener() 로 건 것은 남아요.'],
    html: `<button type="button">우산 담기</button>`,
    bad: `const button = document.querySelector('button');
let count = 0;

button.addEventListener('click', () => count++);
button.removeEventListener('click', () => count++);

button.click();
console.log(\`뗀 뒤에 \${count}번 불림\`);`,
    code: `const button = document.querySelector('button');
let count = 0;

const add = () => count++;
button.addEventListener('click', add);
button.removeEventListener('click', add);

button.click();
console.log(\`뗀 뒤에 \${count}번 불림\`);`,
    see: ['remove-event-listener', 'listener-options', 'abort-controller', 'why-click-twice', 'why-object-compare', 'bind'],
    kw: 'removeEventListener안됨 이벤트제거안됨 리스너안떼짐 이벤트해제 이벤트삭제 익명함수 계속실행됨',
  },
  {
    id: 'why-style-empty', name: 'CSS 로 준 색이 안 읽혀요', ko: '태그에 적힌 것만 읽음', cat: 'why', lv: 2, kind: 'why',
    easy: '화면에는 파란 글씨인데 style.color 가 비어 있으면, 태그에 직접 적힌 것만 읽은 거예요. CSS 까지 다 따진 값은 getComputedStyle() 로 읽어요.',
    pro: 'el.style 은 그 태그의 style 속성을 다루는 창구예요. CSS 파일과 style 태그에 적은 규칙은 거기에 없어요. getComputedStyle() 은 규칙과 상속을 모두 셈한 끝값을 줘요. 그래서 #3451c6 으로 적은 색도 rgb(52, 81, 198) 로 나와요. 적어 둔 글자와 견주면 같은 색인데 다르다고 해요.',
    tips: ["숨김 단추가 첫 번째 클릭에만 안 들으면 이 까닭이에요. CSS 로 숨긴 요소의 style.display 는 'none' 이 아니라 빈 문자열이에요.", 'JS 로 한 번 넣은 값은 그다음부터 읽혀요. 그래서 될 때도 있고 안 될 때도 있는 것처럼 보여요.', '색이나 크기를 읽어서 따지기보다 class 를 붙여 두고 classList.contains() 로 물어보는 편이 덜 틀려요.'],
    html: `<p id="sky">오늘 맑음</p>`,
    css: `#sky { color: #3451c6; }`,
    bad: `const sky = document.querySelector('#sky');

const color = sky.style.color;
console.log({ color });`,
    code: `const sky = document.querySelector('#sky');

const color = getComputedStyle(sky).color;
console.log({ color });`,
    see: ['style', 'get-computed-style', 'class-list', 'element-hidden', 'css:idea-computed-value'],
    kw: 'style빈값 스타일안읽힘 style.display빈문자열 css값가져오기 값안나옴 두번눌러야됨 style.width안나옴 색가져오기',
  },
  {
    id: 'why-classname-overwrite', name: '꾸밈 하나를 더하니 다 풀려요', ko: '클래스를 통째로 바꿈', cat: 'why', lv: 2, kind: 'why',
    easy: '강조 하나를 더하려 했는데 상자 모양까지 사라졌어요. className 에 넣으면 있던 이름이 모두 지워지니, 하나만 더할 때는 classList.add() 를 써요.',
    pro: "className 은 class 속성에 적힌 글 전체예요. = 로 넣으면 이름이 몇 개였든 새 글로 바뀌어요. card.className += ' on' 은 지우지는 않지만, 빈칸을 빠뜨리면 'cardon' 이라는 없는 이름이 돼요. 부를 때마다 같은 이름이 또 붙기도 해요. setAttribute('class', 'on') 도 통째로 바꾸는 일이에요.",
    tips: ['꾸밈만 잃는 것이 아니에요. 그 이름으로 요소를 찾던 다른 코드도 더는 못 찾아요.', "card.style.cssText = '…' 도 앞서 넣은 인라인 스타일을 모두 지우고 새로 적어요.", 'SVG 요소의 className 은 글자가 아니라서 이렇게 못 바꿔요. classList 는 SVG 에서도 똑같이 들어요.'],
    html: `<div class="card">제주 여행</div>`,
    css: `.card {
  padding: 16px;
  border: 2px solid #3451c6;
  border-radius: 12px;
}
.on { background: #ffd65a; }`,
    bad: `const card = document.querySelector('.card');

card.className = 'on';
console.log(card.className);`,
    code: `const card = document.querySelector('.card');

card.classList.add('on');
console.log(card.className);`,
    see: ['class-list', 'vs-class-list-name', 'class-list-toggle', 'html:attr-class', 'why-style-empty'],
    kw: 'className덮어쓰기 클래스사라짐 기존클래스없어짐 class추가 스타일사라짐 스타일깨짐 클래스추가 addClass',
  },
  {
    id: 'why-event-bubble', name: '단추만 눌렀는데 카드도 열려요', ko: '바깥까지 올라간 이벤트', cat: 'why', lv: 2, kind: 'why',
    easy: '카드 안의 찜 단추만 눌렀는데 카드까지 열리면, 누른 일이 바깥 카드로 올라간 거예요. 카드의 리스너에서 단추를 누른 것이면 바로 그만둬요.',
    pro: "click 은 누른 요소에서 부모로 차례차례 올라가며, 지나는 길에 걸린 리스너를 모두 불러요. 단추 쪽에서 event.stopPropagation() 을 불러도 막혀요. 다만 그러면 문서에 걸어 둔 ‘바깥을 누르면 닫기’ 가 이 단추를 누를 때만 안 들어요. closest('button') 은 단추 속 아이콘을 눌렀을 때도 그 단추를 찾아 줘요.",
    tips: ['event.target === card 로 따지면 카드 속 사진이나 제목을 눌렀을 때 안 열려요. target 은 가장 안쪽 요소예요.', '줄을 누르면 체크를 뒤집게 해 두면, 상자를 직접 눌렀을 때 두 번 뒤집혀 제자리예요. 까닭이 같아요.', '카드를 통째로 링크로 감쌌다면 stopPropagation() 을 불러도 옮겨 가요. 단추를 링크 밖에 둬요.'],
    html: `<div class="card">
  제주 여행
  <button type="button">찜</button>
</div>`,
    bad: `const card = document.querySelector('.card');
const button = card.querySelector('button');
const done = [];

button.addEventListener('click', () => done.push('찜'));
card.addEventListener('click', (event) => {
  done.push('열기');
});

button.click();
console.log(done);`,
    code: `const card = document.querySelector('.card');
const button = card.querySelector('button');
const done = [];

button.addEventListener('click', () => done.push('찜'));
card.addEventListener('click', (event) => {
  if (event.target.closest('button')) return;
  done.push('열기');
});

button.click();
console.log(done);`,
    see: ['event-bubbling', 'vs-prevent-stop', 'closest', 'event-target', 'why-target-inner', 'why-click-twice'],
    kw: '부모클릭까지됨 부모도클릭돼요 이벤트버블링 부모이벤트막기 클릭전파 stopPropagation 겹친클릭 카드안버튼 같이눌림',
  },
  {
    id: 'why-target-inner', name: '아이콘을 누르면 값이 없어요', ko: '눌린 것이 안쪽 요소', cat: 'why', lv: 2, kind: 'why',
    easy: '아이콘을 누를 때만 undefined 가 나오는 것은, event.target 이 단추가 아니라 아이콘이어서예요. closest() 로 감싼 단추를 찾아 읽어요.',
    pro: 'target 은 눌린 자리에 있는 가장 안쪽 요소예요. 단추에 b 나 svg 를 넣으면 같은 단추라도 어디를 누르느냐에 따라 달라져요. data-city 는 단추에 적혀 있으니 안쪽 요소의 dataset.city 는 undefined 예요. 단추에 바로 리스너를 걸었다면 event.currentTarget 이 늘 그 단추라서 closest() 도 필요 없어요.',
    tips: ['CSS 로 button > * { pointer-events: none; } 을 주면 안쪽 요소가 눌리지 않아서 target 이 늘 단추예요.', '자판으로 시험하면 안 드러나요. Enter 로 누르면 target 이 단추라서, 아이콘을 마우스로 눌러 봐야 해요.'],
    html: `<div id="list">
  <button type="button" data-city="제주"><b>+</b> 제주</button>
  <button type="button" data-city="부산"><b>+</b> 부산</button>
</div>`,
    bad: `const list = document.querySelector('#list');

list.addEventListener('click', (event) => {
  const button = event.target;
  console.log('고른 곳:', button.dataset.city);
});

list.querySelector('b').click();`,
    code: `const list = document.querySelector('#list');

list.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  console.log('고른 곳:', button.dataset.city);
});

list.querySelector('b').click();`,
    see: ['closest', 'vs-target-current-target', 'event-delegation', 'dataset', 'css:pointer-events', 'why-event-bubble'],
    kw: '아이콘클릭 아이콘누르면안됨 dataset undefined data-id안나옴 svg클릭 버튼안쪽 currentTarget target이다름',
  },
  {
    id: 'why-html-injected', name: '적은 글의 태그가 살아나요', ko: 'HTML 로 읽힌 글', cat: 'why', lv: 2, kind: 'why',
    easy: '누가 적은 <b> 가 글자로 안 보이고 굵은 글씨가 돼요. innerHTML 은 넣은 글을 HTML 로 읽으니, 사람이 적은 글은 textContent 로 넣어요.',
    pro: 'innerHTML 은 넣은 글을 HTML 로 해석해요. 굵은 글씨로 끝나면 다행이지만, <img src="x" onerror="…"> 를 적으면 그 속의 코드가 보는 사람의 화면에서 돌아요. 이 사고를 XSS 라고 해요. textContent 는 < 도 그냥 글자로 넣어서 해석할 것이 없어요. 꾸밀 태그가 필요하면 요소를 만들고, 그 안의 글만 textContent 로 채워요.',
    tips: ['나쁜 마음이 없어도 글이 잘려요. a<b 처럼 < 뒤에 영문자가 붙으면 그 뒤가 통째로 사라져요.', '템플릿 리터럴로 목록을 만드는 줄이 가장 많이 새요. `<li>${name}</li>` 의 name 을 누가 적었는지 봐요.', '꾸민 글을 꼭 받아야 하면 허락한 태그만 남기는 도구를 거쳐요. 직접 쓴 정규식은 빠져나갈 틈이 많아요.'],
    html: `<p id="memo"></p>`,
    bad: `const memo = document.querySelector('#memo');
const typed = '제주는 <b>비</b> 조심';

memo.innerHTML = typed;
console.log(memo.textContent);`,
    code: `const memo = document.querySelector('#memo');
const typed = '제주는 <b>비</b> 조심';

memo.textContent = typed;
console.log(memo.textContent);`,
    see: ['idea-xss', 'text-content', 'vs-inner-html-text-content', 'make-escape-html', 'why-text-tag', 'create-element'],
    kw: '입력한태그실행됨 입력한태그적용 사용자입력 innerHTML위험 xss 태그먹힘 댓글태그 글자사라짐 꺾쇠',
  },
  {
    id: 'why-text-tag', name: '<br> 이 글자 그대로 나와요', ko: '글자로만 넣는 속성', cat: 'why', lv: 2, kind: 'why',
    easy: '줄을 바꾸려고 넣은 <br> 이 화면에 그대로 보이면, 태그를 읽지 않는 textContent 에 넣은 거예요. 내가 적은 HTML 이라면 innerHTML 로 넣어요.',
    pro: "textContent 는 받은 글을 글자 덩어리 하나(텍스트 노드)로 넣어서 < 와 > 도 보이는 글자가 돼요. 남이 적은 글을 안전하게 넣으라고 그렇게 만든 속성이에요. 그러니 남의 글이 섞이면 innerHTML 로 바꾸지 말고 innerText 에 '맑음\\n18도' 를 넣어요. 줄바꿈 글자만 <br> 이 되고 나머지는 글자로 남아요.",
    tips: ['textContent 에 \\n 을 넣으면 빈칸 하나로 보여요. CSS 의 white-space: pre-line 을 주면 줄이 바뀌어요.', "append('<b>비</b>') 도 글자로 들어가요. 굵게 하려면 createElement('b') 로 만든 요소를 넣어요.", '&nbsp; 와 &copy; 도 글자 그대로 나와요. 따옴표 안에 그 글자를 바로 적어요.'],
    html: `<p id="sky"></p>`,
    bad: `const sky = document.querySelector('#sky');

sky.textContent = '맑음<br>18도';
console.log(sky.innerText.split('\\n'));`,
    code: `const sky = document.querySelector('#sky');

sky.innerHTML = '맑음<br>18도';
console.log(sky.innerText.split('\\n'));`,
    see: ['inner-html', 'inner-text', 'text-content', 'html:br', 'css:white-space', 'why-html-injected'],
    kw: 'br안먹힘 줄바꿈안됨 태그가글자로 태그안먹힘 태그그대로보임 textContent태그 자바스크립트줄바꿈 &nbsp;',
  },
  {
    id: 'why-hidden-size', name: '감춘 상자의 너비가 0 이에요', ko: '보이기 전에 잼', cat: 'why', lv: 2, kind: 'why',
    easy: '메뉴를 열면서 너비를 쟀는데 0 이 나오는 것은, 아직 감춰져 있을 때 재서예요. 먼저 보이게 하고 그다음에 재요.',
    pro: 'hidden 이나 display: none 인 요소는 상자를 아예 만들지 않아요. 그래서 offsetWidth 도 getBoundingClientRect() 도 0 이에요. 보이게 한 뒤 크기를 읽으면 브라우저가 그 자리에서 배치를 셈해 줘요. 화면은 스크립트가 다 돈 다음에 그려지니, 잰 값으로 자리를 옮겨도 깜빡이지 않아요.',
    tips: ['다시 누르면 맞게 나와서 더 헷갈려요. 그때는 메뉴가 벌써 보이고 있기 때문이에요.', '감춘 채로 재야 하면 visibility: hidden 을 써요. 안 보여도 자리는 차지해서 크기가 그대로 나와요.', '부모가 감춰져 있어도 0 이에요. 닫힌 탭 안에 그린 차트가 찌그러지는 것도 이 까닭이에요.'],
    html: `<button type="button">메뉴 열기</button>
<div id="menu" hidden>지도 보기</div>`,
    css: `#menu {
  width: 160px;
  background: #dbe1ff;
}`,
    bad: `const button = document.querySelector('button');
const menu = document.querySelector('#menu');

button.addEventListener('click', () => {
  const width = menu.offsetWidth;
  menu.hidden = false;
  console.log(\`너비 \${width}px\`);
});

setTimeout(() => button.click(), 100);`,
    code: `const button = document.querySelector('button');
const menu = document.querySelector('#menu');

button.addEventListener('click', () => {
  menu.hidden = false; // 먼저 보이게 하고
  const width = menu.offsetWidth; // 그다음에 재요
  console.log(\`너비 \${width}px\`);
});

setTimeout(() => button.click(), 100);`,
    see: ['element-size', 'get-bounding-client-rect', 'element-hidden', 'css:display-none', 'css:visibility-hidden', 'resize-observer'],
    kw: 'offsetWidth0 너비가0 높이가0 0으로나와요 display none크기 숨긴요소크기 offsetHeight 차트찌그러짐',
  },
  {
    id: 'why-nodelist-text', name: '모두 바꿨는데 그대로예요', ko: '목록에 넣은 글', cat: 'why', lv: 2, kind: 'why',
    easy: '여러 줄의 글을 한꺼번에 바꿨는데 화면이 그대로예요. 목록에 글을 넣어도 속의 줄에는 닿지 않으니, 하나씩 꺼내 바꿔요.',
    pro: 'querySelectorAll() 이 주는 것은 요소가 아니라 NodeList 예요. 거기에는 textContent 가 없어요. 그런데 JS 는 없는 이름에 값을 넣으면 그 이름을 새로 만들어 줘요. 그래서 오류도 없이 목록에 아무도 안 보는 속성만 하나 생겨요. cities.forEach() 로 하나씩 꺼내도 똑같이 돼요.',
    tips: ['hidden 이나 onclick 을 넣어도 똑같이 조용해요. classList 와 style 은 없는 것에서 또 꺼내느라 오류로 알려 줘요.', '맞는 것이 하나뿐이어도 목록으로 와요. 하나만 바꿀 때는 querySelector() 로 찾아요.', 'getElementsByClassName() 처럼 이름에 s 가 붙은 메서드도 목록을 줘요.'],
    html: `<ul>
  <li>서울</li>
  <li>부산</li>
</ul>`,
    bad: `const cities = document.querySelectorAll('li');

cities.textContent = '맑음';
console.log(cities[0].textContent, cities[1].textContent);`,
    code: `const cities = document.querySelectorAll('li');

for (const li of cities) li.textContent = '맑음';
console.log(cities[0].textContent, cities[1].textContent);`,
    see: ['query-selector-all', 'node-list', 'array-for-each', 'vs-node-list-array', 'msg-not-function'],
    kw: 'querySelectorAll안됨 여러요소변경 글자안바뀜 목록전체변경 한꺼번에바꾸기 getElementsByClassName안됨 전부바꾸기',
  },
  {
    id: 'why-dataset-number', name: '눌렀더니 3 이 31 이 돼요', ko: 'data 값은 글자', cat: 'why', lv: 2, kind: 'why',
    easy: '누를 때마다 1 씩 올리려 했는데 3 이 31 이 돼요. data-count 에서 꺼낸 값은 글자라서 이어 붙으니, Number() 로 바꾼 다음 더해요.',
    pro: "HTML 의 속성은 모두 글자라서 dataset 도 문자열만 줘요. 숫자 4 를 넣어 둬도 다시 꺼내면 '4' 예요. 값이 여기저기서 글자로 바뀌니, 세는 수는 let count 같은 변수에 두는 편이 덜 헷갈려요. data-count 에는 처음 값만 적어 두고 한 번만 숫자로 바꿔 읽어요.",
    tips: ['button.dataset.count++ 은 뜻밖에 잘 돼요. ++ 는 먼저 숫자로 바꾸고 더해요. += 1 은 이어 붙여요.', "참 · 거짓도 글자로 와요. data-open=\"false\" 를 if 로 물으면 참이라서 === 'true' 로 견줘요."],
    html: `<button type="button" data-count="3">찜 3</button>`,
    bad: `const button = document.querySelector('button');

button.addEventListener('click', () => {
  const next = button.dataset.count + 1;
  button.dataset.count = next;
  button.textContent = \`찜 \${next}\`;
});

button.click();
console.log(button.textContent);`,
    code: `const button = document.querySelector('button');

button.addEventListener('click', () => {
  const next = Number(button.dataset.count) + 1;
  button.dataset.count = next;
  button.textContent = \`찜 \${next}\`;
});

button.click();
console.log(button.textContent);`,
    see: ['dataset', 'html:attr-data', 'number-convert', 'why-input-plus', 'why-plus-string', 'why-string-compare'],
    kw: 'dataset숫자더하기 data속성숫자 숫자안더해짐 1이붙음 좋아요수이상 카운트이상 문자열숫자 data-count',
  },
  {
    id: 'why-scroll-bottom', name: '맨 아래까지 안 내려가요', ko: '넣기 전에 내림', cat: 'why', lv: 2, kind: 'why',
    easy: '새 글을 넣었는데 마지막 줄만 가려져 있으면, 글이 들어오기 전에 맨 아래로 내린 거예요. 글을 먼저 넣고 그다음에 내려요.',
    pro: 'scrollHeight 는 읽는 그 순간의 키예요. 글을 넣기 전에 읽으면 새 줄이 빠져 있어서 꼭 한 줄 모자란 곳에 멈춰요. 넣은 다음에 읽으면 늘어난 키를 그 자리에서 셈해 줘요. 넣은 줄에 li.scrollIntoView() 를 불러도 되는데, 이때는 목록을 품은 페이지까지 함께 움직일 수 있어요.',
    tips: ['그림이 든 글은 그림을 받은 뒤에 또 길어져요. 그림에 width 와 height 를 적어 두면 자리가 먼저 잡혀요.', '위로 올려 지난 글을 읽는 사람은 끌어내리지 않아요. 맨 아래에 있었는지는 글을 넣기 전에 봐 둬요.'],
    html: `<ul>
  <li>서울 맑음</li>
  <li>부산 흐림</li>
  <li>제주 비</li>
</ul>
<button type="button">새 소식</button>`,
    css: `ul {
  height: 48px;
  margin: 0 0 8px;
  padding: 0 8px;
  overflow: auto;
  background: #dbe1ff;
  line-height: 24px;
  list-style: none;
}`,
    bad: `const ul = document.querySelector('ul');
const button = document.querySelector('button');

button.addEventListener('click', () => {
  const li = document.createElement('li');
  li.textContent = '강릉 눈';
  ul.scrollTop = ul.scrollHeight;
  ul.append(li);
});

setTimeout(() => {
  button.click();
  const left = ul.scrollHeight - ul.clientHeight - ul.scrollTop;
  console.log(\`\${Math.round(left)}px 가려짐\`);
}, 100);`,
    code: `const ul = document.querySelector('ul');
const button = document.querySelector('button');

button.addEventListener('click', () => {
  const li = document.createElement('li');
  li.textContent = '강릉 눈';
  ul.append(li); // 글을 먼저 넣고
  ul.scrollTop = ul.scrollHeight; // 늘어난 만큼 내려요
});

setTimeout(() => {
  button.click();
  const left = ul.scrollHeight - ul.clientHeight - ul.scrollTop;
  console.log(\`\${Math.round(left)}px 가려짐\`);
}, 100);`,
    see: ['scroll-top', 'scroll-size', 'scroll-into-view', 'append', 'css:overflow-anchor'],
    kw: '채팅맨아래 스크롤맨아래 자동스크롤 스크롤끝까지안내려가요 마지막줄가려짐 scrollHeight 새글스크롤 채팅창',
  },
  {
    id: 'why-transition-skip', name: '스르륵 없이 툭 나타나요', ko: '출발할 모습이 없음', cat: 'why', lv: 3, kind: 'why',
    easy: '새 알림을 붙이자마자 class 를 더했는데 툭 나타나는 것은, 브라우저가 처음 모습을 셈한 적이 없어서예요. 크기를 한 번 읽어 셈하게 한 뒤에 class 를 더해요.',
    pro: '브라우저는 스크립트가 도는 동안 바뀐 것을 모아 두었다가 한 번에 셈해요. 붙이기와 class 더하기가 이어지면 .on 까지 붙은 끝 모습만 보게 되니, 이어 줄 앞 모습이 없어요. offsetWidth 처럼 크기를 묻는 속성을 읽으면 그 자리에서 셈이 일어나요. CSS 의 @starting-style 에 출발 모습을 적어 두면 JS 없이도 돼요.',
    tips: ['requestAnimationFrame() 한 번 뒤에 더하면 될 때도 있고 안 될 때도 있어요. 첫 모습을 그리기 전에 불릴 수 있어서, 하려면 두 번 겹쳐 걸어요.', 'display: none 을 풀면서 움직이려 해도 툭 나타나요. 감춰진 동안에는 출발할 모습이 없어요.', '@keyframes 로 만든 움직임은 출발 모습을 스스로 적어 두니 붙이자마자 움직여요.'],
    html: `<button type="button">알림 띄우기</button>
<div id="box"></div>`,
    css: `.note {
  opacity: 0;
  transition: opacity 0.4s;
}
.on { opacity: 1; }`,
    bad: `const button = document.querySelector('button');
const box = document.querySelector('#box');

button.addEventListener('click', () => {
  const note = document.createElement('p');
  note.className = 'note';
  note.textContent = '내일은 비가 와요.';
  box.append(note);
  note.classList.add('on');
  console.log(\`움직임 \${note.getAnimations().length}개\`);
});

setTimeout(() => button.click(), 100);`,
    code: `const button = document.querySelector('button');
const box = document.querySelector('#box');

button.addEventListener('click', () => {
  const note = document.createElement('p');
  note.className = 'note';
  note.textContent = '내일은 비가 와요.';
  box.append(note);
  note.offsetWidth; // 처음 모습을 셈하게 한 뒤에
  note.classList.add('on'); // 바꿔요
  console.log(\`움직임 \${note.getAnimations().length}개\`);
});

setTimeout(() => button.click(), 100);`,
    see: ['css:transition', 'css:at-starting-style', 'idea-reflow', 'request-animation-frame', 'get-animations', 'css:why-transition-none'],
    kw: 'transition안먹힘 애니메이션안됨 클래스추가애니메이션 붙이자마자 페이드인안됨 부드럽게안나타남 툭나타남 리플로',
  },
  {
    id: 'why-focus-hidden', name: '창을 열었는데 커서가 없어요', ko: '보이기 전에 준 초점', cat: 'why', lv: 2, kind: 'why',
    easy: '찾는 칸을 열자마자 적으려는데 커서가 없으면, 칸이 보이기 전에 focus() 를 부른 거예요. 먼저 보이게 하고 그다음에 초점을 줘요.',
    pro: '초점은 화면에 놓인 요소만 받을 수 있어요. 감춰진 요소에 focus() 를 부르면 오류 없이 지나가고, 나중에 보이게 돼도 그 부탁을 기억해 두지 않아요. 모달 창이라면 dialog 요소가 이 차례를 대신 챙겨 줘요. 적을 칸에 autofocus 를 적어 두고 showModal() 로 열면 거기에 커서가 놓여요.',
    tips: ['visibility 에 transition 을 준 창은 class 를 더한 바로 다음 줄에서도 아직 감춰져 있어요. 움직임이 끝난 뒤에 불러요.', '막아 둔(disabled) 칸도 초점을 못 받아요. 자료를 받는 동안 막아 뒀다면 풀고 나서 불러요.'],
    html: `<button type="button">찾기</button>
<p id="panel" hidden>
  <input id="city" aria-label="도시">
</p>`,
    bad: `const button = document.querySelector('button');
const panel = document.querySelector('#panel');
const city = document.querySelector('#city');

function focusCity() {
  console.log('칸이 보이나:', city.checkVisibility());
  city.focus({ preventScroll: true });
}

button.addEventListener('click', () => {
  focusCity();
  panel.hidden = false;
});

setTimeout(() => button.click(), 100);`,
    code: `const button = document.querySelector('button');
const panel = document.querySelector('#panel');
const city = document.querySelector('#city');

function focusCity() {
  console.log('칸이 보이나:', city.checkVisibility());
  city.focus({ preventScroll: true });
}

button.addEventListener('click', () => {
  panel.hidden = false; // 먼저 보이게 하고
  focusCity(); // 그다음에 초점을 줘요
});

setTimeout(() => button.click(), 100);`,
    see: ['focus', 'active-element', 'element-hidden', 'dialog-show-modal', 'html:attr-autofocus', 'why-hidden-size'],
    kw: 'focus안됨 포커스안가요 커서안보임 자동포커스 입력칸포커스 모달포커스 열자마자입력 초점',
  },
  {
    id: 'why-month-off', name: '12월을 적었는데 1월이에요', ko: '0 부터 세는 달', cat: 'why', lv: 2, kind: 'why',
    easy: '2026년 12월 24일을 적었는데 2027년 1월이 나와요. 달은 0 부터 세서 12월이 11 이니, 적고 싶은 달에서 1 을 빼서 넣어요.',
    pro: 'new Date(연, 월, 일) 의 월은 0 이 1월이고 11 이 12월이에요. 12 는 없는 달이라 오류가 날 것 같지만, 넘친 만큼 다음 해로 넘어가서 조용히 1월이 돼요. 다른 달은 해가 그대로고 한 달만 밀려서 더 늦게 알아채요. 꺼낼 때의 getMonth() 도 0 부터라서 보여 줄 때는 1 을 더해요.',
    tips: ['달 자리에 12 - 1 이라고 적어 두면 읽는 사람이 12월인 것을 바로 알아요.', '글자로 적는 \'2026-12-24\' 와 새로 나온 Temporal 은 1월을 1 로 세요.', '일은 1 부터, 달과 요일은 0 부터 세요.'],
    bad: `const day = new Date(2026, 12, 24);

console.log(day.toLocaleDateString('ko-KR'));`,
    code: `const day = new Date(2026, 11, 24);

console.log(day.toLocaleDateString('ko-KR'));`,
    see: ['date-new', 'date-get', 'date-set', 'temporal-plain-date', 'why-month-end'],
    kw: '한달차이 월이하나밀려요 달이밀림 12월이1월 한달뒤로나옴 월0부터 month0 getMonth더하기1 한달전으로나와요 월이하나작게나와요',
  },
  {
    id: 'why-month-end', name: '1월 다음에 3월이 나와요', ko: '2월에 없는 31일', cat: 'why', lv: 2, kind: 'why',
    easy: '1월 31일에 한 달을 더했는데 3월이 나오면, 2월에 31일이 없어서 남는 날이 넘어간 거예요. 달만 넘길 때는 날짜를 1일로 함께 맞춰요.',
    pro: 'setMonth() 는 달 칸만 바꾸고 31일은 그대로 둬요. 2026년 2월 31일은 없으니 2월 28일에서 사흘을 더 간 3월 3일이 돼요. 달력을 넘기는 것이면 둘째 값으로 1 을 함께 넣어요. ‘한 달 뒤의 같은 날’ 이 필요하면 넘어갔는지 보고 setDate(0) 으로 앞 달의 마지막 날에 맞춰요. Temporal 의 add({ months: 1 }) 은 처음부터 2월 28일을 줘요.',
    tips: ['29일부터 31일 사이에만 틀려서, 평소에는 멀쩡하다가 달 끝에만 이상해져요.', '오늘이 31일일 때 setMonth(1) 다음에 setDate(10) 을 부르면 3월 10일이 돼요. 두 값을 setMonth(1, 10) 으로 함께 넣어요.', '윤년 2월 29일에 한 해를 더해도 3월 1일이 돼요.'],
    bad: `const day = new Date(2026, 0, 31);
const next = day.getMonth() + 1;

day.setMonth(next);
console.log(\`다음 달: \${day.getMonth() + 1}월\`);`,
    code: `const day = new Date(2026, 0, 31);
const next = day.getMonth() + 1;

day.setMonth(next, 1);
console.log(\`다음 달: \${day.getMonth() + 1}월\`);`,
    see: ['date-set', 'date-add', 'date-new', 'temporal-plain-date', 'why-month-off'],
    kw: '2월건너뜀 다음달건너뜀 한달더하기 한달뒤날짜 한달뒤계산 달력다음달 월말날짜 2월31일 setMonth이상',
  },
  {
    id: 'why-date-yesterday', name: '오늘인데 어제 날짜가 나와요', ko: '세계 표준시로 적음', cat: 'why', lv: 2, kind: 'why',
    easy: '아침에 저장한 오늘 날짜가 어제로 적히는 것은, 한국보다 9시간 늦은 세계 표준시로 적어서예요. 한국 시각으로 꺼내는 toLocaleDateString() 을 써요.',
    pro: 'Date 는 순간 하나만 담고, 날짜는 어느 시간대로 보느냐에 따라 달라져요. toISOString() 은 늘 UTC 로 적으니 한국에서는 자정부터 오전 9시 전까지 하루 전이 나와요. timeZone 을 \'Asia/Seoul\' 로 주면 어디서 열어도 한국 날짜예요. \'sv-SE\' 는 스웨덴 말이라는 뜻인데, 날짜를 2026-12-24 꼴로 적어 줘요.',
    tips: ['거꾸로 new Date(\'2026-12-24\') 는 세계 표준시 0시라서 한국에서는 오전 9시예요. 미국에서 열면 23일로 보여요.', '날짜 칸에 valueAsDate = new Date() 로 오늘을 넣어도 같은 까닭으로 어제가 될 수 있어요.', '오전 9시가 지나면 멀쩡해 보여요. 아침 7시 같은 시각을 넣고 시험해 봐요.'],
    bad: `const day = new Date('2026-12-24T07:00+09:00');
const korea = { timeZone: 'Asia/Seoul' };
console.log(day.toLocaleString('ko-KR', korea));

const text = day.toISOString().slice(0, 10);
console.log(text);`,
    code: `const day = new Date('2026-12-24T07:00+09:00');
const korea = { timeZone: 'Asia/Seoul' };
console.log(day.toLocaleString('ko-KR', korea));

const text = day.toLocaleDateString('sv-SE', korea);
console.log(text);`,
    see: ['date-to-iso-string', 'date-to-locale', 'date-timezone', 'date-parse', 'html:input-date', 'why-json-date'],
    kw: '날짜하루밀려요 하루밀림 하루전날짜 어제로저장 날짜하루차이 toISOString하루전 시간대 UTC 9시간차이',
  },
  {
    id: 'why-date-mutate', name: '며칠 더하니 출발일도 바뀌어요', ko: '날짜 하나를 같이 씀', cat: 'why', lv: 2, kind: 'why',
    easy: '돌아오는 날을 셈했더니 출발일까지 바뀌었다면, 날짜 하나를 두 이름으로 같이 쓴 거예요. new Date(start) 로 베낀 다음 더해요.',
    pro: 'Date 는 객체라서 = 로 넣으면 같은 것을 둘이 가리켜요. setDate() 는 새 날짜를 돌려주지 않고 그 객체를 바로 바꿔요. 함수가 받은 날짜를 안에서 바꿔도 부른 쪽의 날짜가 함께 바뀌어요. Temporal 의 날짜는 바뀌지 않는 값이라서 start.add({ days: 2 }) 가 늘 새 날짜를 줘요.',
    tips: ['end = start.setDate(26) 도 안 돼요. setDate() 가 돌려주는 것은 날짜가 아니라 밀리초 숫자예요.', '{ ...start } 로는 베껴지지 않고 빈 객체가 나와요. new Date(start) 나 structuredClone(start) 로 베껴요.', '달력을 그리며 하루씩 더한 날짜를 배열에 담으면 모두 마지막 날이 돼요. 담을 때마다 새로 만들어요.'],
    bad: `const start = new Date(2026, 11, 24);
const end = start;

end.setDate(end.getDate() + 2);
console.log(\`\${start.getDate()}일에 가서 \${end.getDate()}일에 와요\`);`,
    code: `const start = new Date(2026, 11, 24);
const end = new Date(start);

end.setDate(end.getDate() + 2);
console.log(\`\${start.getDate()}일에 가서 \${end.getDate()}일에 와요\`);`,
    see: ['object-reference', 'date-add', 'date-set', 'structured-clone', 'temporal-plain-date', 'why-copy-reference'],
    kw: '날짜복사 원본날짜바뀜 출발일바뀜 날짜같이바뀜 setDate원본 Date참조 며칠뒤계산 날짜더하기',
  },
  {
    id: 'why-getday-date', name: '24일인데 4일로 나와요', ko: '일이 아니라 요일', cat: 'why', lv: 2, kind: 'why',
    easy: '24일을 꺼냈는데 4 가 나오면, 날짜가 아니라 요일 번호를 받은 거예요. getDay() 를 getDate() 로 바꿔요.',
    pro: 'getDay() 의 Day 는 요일이에요. 일요일 0 부터 토요일 6 까지라서, 목요일인 2026년 12월 24일은 4 예요. 그달의 며칠인지는 getDate() 가 1 부터 31 까지로 알려 줘요. 둘 다 작은 숫자라 오류로는 드러나지 않고, 6 을 넘는 날이 한 번도 안 나오는 것으로 눈치챌 수 있어요.',
    tips: ['이름이 비슷한 getTime() 도 시각이 아니라 1970년부터 흐른 밀리초예요. 몇 시인지는 getHours() 로 물어요.', '요일을 한글로 보이려면 toLocaleDateString(\'ko-KR\', { weekday: \'long\' }) 을 써요. 목요일이 바로 나와요.'],
    bad: `const trip = new Date(2026, 11, 24);
const day = trip.getDay();

console.log(\`\${day}일 출발\`);`,
    code: `const trip = new Date(2026, 11, 24);
const day = trip.getDate();

console.log(\`\${day}일 출발\`);`,
    see: ['date-get', 'date-day-of-week', 'date-new', 'date-to-locale', 'why-month-off'],
    kw: 'getDay getDate헷갈림 날짜대신요일 요일번호 며칠인지 일자꺼내기 날짜가한자리 일이이상함',
  },
  {
    id: 'why-json-lost', name: '객체에 넣은 값이 사라져요', ko: 'JSON 에 못 적는 값', cat: 'why', lv: 2, kind: 'why',
    easy: 'JSON 으로 바꾼 객체에서 hotel 이 통째로 사라지는 것은, 그 값이 undefined 라서예요. 비었다는 것을 남기려면 null 을 넣어요.',
    pro: 'JSON 이 아는 값은 문자열, 숫자, 참 · 거짓, null, 배열, 객체뿐이에요. 객체 안의 undefined, 함수, 심볼은 이름까지 빠지고, 배열 안에 있으면 자리를 지키려고 null 이 돼요. Map 과 Set 은 {} 로, NaN 과 Infinity 는 null 로 적혀요. Map 은 Object.fromEntries(map) 로, Set 은 [...set] 로 바꾼 다음 넘겨요.',
    tips: ['사라질 뿐 오류는 없어요. 다만 BigInt 가 섞이면 TypeError 로 멈춰요.', '서버에서는 이름이 없는 것과 null 이 다른 뜻일 수 있어요. 지울 값인지 안 고친 값인지 먼저 맞춰요.', '복사하려고 JSON 을 거쳐도 똑같이 사라져요. structuredClone() 은 undefined, Map, Date 를 지켜 줘요.'],
    bad: `const place = { name: '제주' };
const trip = {
  city: place.name,
  hotel: place.hotel,
};

console.log(JSON.stringify(trip));`,
    code: `const place = { name: '제주' };
const trip = {
  city: place.name,
  hotel: place.hotel ?? null,
};

console.log(JSON.stringify(trip));`,
    see: ['json-stringify', 'to-json', 'structured-clone', 'vs-null-undefined', 'null', 'why-json-date'],
    kw: 'JSON값사라짐 undefined사라짐 함수사라짐 키가없어짐 stringify빠짐 서버로안감 null로보내기 Map빈객체',
  },
  {
    id: 'why-json-date', name: '꺼낸 날짜가 이상한 글자예요', ko: 'JSON 에는 날짜가 없음', cat: 'why', lv: 2, kind: 'why',
    easy: '저장했다 꺼낸 날짜가 2026-12-23T15:00:00.000Z 처럼 나와요. JSON 에는 날짜가 없어 글자로 바뀌어 돌아오니, new Date() 에 넣어 다시 날짜로 만들어요.',
    pro: 'JSON.stringify() 는 Date 를 만나면 toISOString() 이 주는 글자로 적어요. JSON.parse() 는 그것이 날짜였는지 알 길이 없어 문자열로 돌려줘요. 끝의 Z 는 세계 표준시라는 뜻이라, 한국의 24일 0시가 23일 15시로 적혀요. 같은 순간이니 new Date() 에 넣으면 24일로 돌아와요.',
    tips: ['문자열에도 toLocaleString() 이 있어서 오류가 안 나요. getTime() 을 부르면 is not a function 으로 드러나요.', '서버에서 받은 날짜도, localStorage 에 넣어 둔 날짜도 이렇게 글자로 와요.', '날짜만 필요하면 처음부터 \'2026-12-24\' 라는 글자로 저장하고 그대로 보여 줘요. 시간대를 따라 하루가 밀릴 일이 없어요.'],
    bad: `const saved = JSON.stringify({ day: new Date(2026, 11, 24) });
const trip = JSON.parse(saved);

const day = trip.day;
console.log(day.toLocaleString('ko-KR'));`,
    code: `const saved = JSON.stringify({ day: new Date(2026, 11, 24) });
const trip = JSON.parse(saved);

const day = new Date(trip.day);
console.log(day.toLocaleString('ko-KR'));`,
    see: ['json-stringify', 'json-parse', 'date-to-iso-string', 'to-json', 'why-json-lost', 'why-date-yesterday'],
    kw: 'JSON날짜 JSON날짜문자열 JSON.parse날짜 날짜글자로나옴 Z붙은날짜 localStorage날짜 서버날짜 날짜되살리기',
  },
  {
    id: 'why-storage-object', name: '저장한 객체가 깨져 있어요', ko: '글자만 담는 저장소', cat: 'why', lv: 2, kind: 'why',
    easy: '저장해 둔 여행을 꺼내니 [object Object] 만 나와요. localStorage 는 글자만 담으니, 넣을 때 JSON.stringify() 로 바꾸고 꺼낼 때 JSON.parse() 로 되돌려요.',
    pro: '글자가 아닌 것을 넣으면 String() 으로 바꿔서 담아요. 객체는 모두 똑같은 [object Object] 가 되니, 속에 있던 것은 넣는 순간 사라져요. 꺼낸 글자에서 되살릴 길은 없어요. 배열은 쉼표로 이어진 글이 돼서 얼핏 멀쩡해 보여요. 숫자 3 도 글자로 나오니 셈하기 전에 Number() 로 바꿔요. sessionStorage 도 똑같고, 객체를 그대로 담는 것은 IndexedDB 예요.',
    tips: ['고친 뒤에도 전에 잘못 넣은 글자가 남아 있으면 JSON.parse() 가 SyntaxError 로 멈춰요. removeItem(\'trip\') 으로 한 번 지워요.', '꺼낸 객체는 베낀 것이에요. 고쳤으면 setItem() 으로 다시 넣어야 남아요.', 'localStorage.trip = trip 처럼 점으로 넣어도 똑같이 글자가 돼요.'],
    html: ``,
    bad: `const trip = { city: '제주', days: 3 };

localStorage.setItem('trip', trip);
console.log(localStorage.getItem('trip'));`,
    code: `const trip = { city: '제주', days: 3 };

localStorage.setItem('trip', JSON.stringify(trip));
console.log(localStorage.getItem('trip'));`,
    see: ['local-storage', 'json-stringify', 'json-parse', 'vs-storage', 'why-object-object', 'why-storage-false'],
    kw: '로컬스토리지객체 localStorage객체 localStorage배열 저장하면objectObject 객체저장안됨 배열저장 꺼내면글자 JSON저장',
  },
  {
    id: 'why-storage-false', name: '껐는데 다시 켜져 있어요', ko: '글자 \'false\' 는 참', cat: 'why', lv: 2, kind: 'why',
    easy: "어두운 화면을 껐는데 다시 열면 또 어두워요. 꺼낸 것은 다섯 글자짜리 'false' 라서 if 가 참으로 치니, 'true' 와 같은지 물어요.",
    pro: 'localStorage 는 무엇이든 글자로 바꿔 담아서 false 는 \'false\', 0 은 \'0\', null 은 \'null\' 이 돼요. if 는 빈 문자열이 아닌 글자를 모두 참으로 쳐요. 저장한 적이 없을 때는 진짜 null 이 나와요. 그래서 === \'true\' 로 물으면 처음 온 사람은 꺼진 것으로 봐요. 처음에 켜 둘 것이면 거꾸로 !== \'false\' 로 물어요.',
    tips: ['Boolean(\'false\') 도 !!\'false\' 도 true 예요. 무슨 글자인지가 아니라 글자가 있는지만 봐요.', 'JSON.parse(\'false\') 는 진짜 false 를 줘요. 설정이 여럿이면 객체 하나로 묶어 JSON 으로 넣고 꺼내요.', '입력 칸에 적은 0 도 글자 \'0\' 이라 if 를 그냥 지나가요.'],
    html: ``,
    bad: `localStorage.setItem('dark', false);
const saved = localStorage.getItem('dark');

if (saved) {
  console.log('어두운 화면');
} else {
  console.log('밝은 화면');
}`,
    code: `localStorage.setItem('dark', false);
const saved = localStorage.getItem('dark');

if (saved === 'true') {
  console.log('어두운 화면');
} else {
  console.log('밝은 화면');
}`,
    see: ['local-storage', 'truthy-falsy', 'json-parse', 'boolean', 'why-storage-object', 'why-dataset-number'],
    kw: '로컬스토리지불리언 localStorage참거짓 저장한false false가참 다크모드안꺼짐 껐는데켜짐 설정저장 설정안꺼짐',
  },
  {
    id: 'why-fetch-404', name: '없는 주소인데 성공이에요', ko: '404 도 온 답', cat: 'why', lv: 2, kind: 'why',
    easy: '없는 주소를 불렀는데 ‘다 받았어요’ 가 나오는 것은, fetch() 가 404 라는 답도 잘 받은 답으로 쳐서예요. 답이 왔는지가 아니라 res.ok 가 참인지 물어요.',
    pro: 'fetch() 가 실패로 끝나 catch 로 가는 것은 답을 아예 못 받았을 때예요. 인터넷이 끊겼거나, CORS 로 막혔거나, 스스로 취소했을 때예요. 서버가 404 나 500 이라고 답하면 Response 를 그대로 건네요. res.ok 는 상태 번호가 200 에서 299 사이일 때만 true 예요. if (!res.ok) throw new Error(res.status) 를 적어 두면 이런 답도 catch 에서 함께 다뤄요.',
    tips: ['이것을 빠뜨리면 엉뚱하게 res.json() 에서 SyntaxError 가 나기도 해요. 404 안내 쪽의 HTML 을 JSON 으로 읽으려 한 거예요.', '없는 주소에도 첫 화면을 200 으로 주는 서버가 있어요. 그때는 res.ok 도 참이니, 온 것이 JSON 인지 봐요.', 'axios 는 거꾸로 404 를 실패로 쳐요. 다른 데서 옮긴 코드라면 이 차이를 봐요.'],
    bad: `// 없는 주소에서 온 답이라고 쳐요
const request = async () => new Response('', { status: 404 });

async function load() {
  const res = await request();
  if (res) {
    console.log('다 받았어요');
  } else {
    console.log('없는 주소예요');
  }
}

load();`,
    code: `// 없는 주소에서 온 답이라고 쳐요
const request = async () => new Response('', { status: 404 });

async function load() {
  const res = await request();
  if (res.ok) {
    console.log('다 받았어요');
  } else {
    console.log('없는 주소예요');
  }
}

load();`,
    see: ['fetch', 'fetch-error', 'http-404', 'response-json', 'try-catch', 'msg-json-token'],
    kw: 'fetch404 404인데성공 catch안됨 catch로안감 없는주소성공 에러안잡힘 500안잡힘 응답확인',
  },
  {
    id: 'why-async-filter', name: '골랐는데 하나도 안 빠져요', ko: '늘 참인 프로미스', cat: 'why', lv: 3, kind: 'why',
    easy: '비 오는 곳만 남기려 했는데 셋이 다 남아요. async 함수가 주는 프로미스를 filter() 는 늘 참으로 치니, 답을 먼저 다 받은 다음 골라요.',
    pro: 'filter() 는 함수가 돌려준 것이 참 같은지만 보고, 끝나기를 기다리지 않아요. 프로미스는 객체라서 나중에 false 가 될 것도 그 순간에는 참이에요. 그래서 map() 과 Promise.all() 로 답부터 배열로 받아요. 답은 넣은 차례대로 오니, 같은 자리에 있는 답을 보고 고르면 돼요. 하나씩 차례로 물어도 되면 for...of 안에 if (await isRainy(city)) 를 적어서 맞는 것만 담아요.',
    tips: ['find() 는 늘 첫 번째 것을 주고, some() 과 every() 는 늘 true 예요. 까닭은 같아요.', 'sort() 에 async 함수를 넘기면 차례가 그대로예요. 견줄 값을 먼저 받아 둔 다음 정렬해요.'],
    bad: `// 서버에 날씨를 묻는 함수라고 쳐요
const isRainy = async (city) => city === '부산';

async function show(cities) {
  const rainy = cities.filter(isRainy);
  console.log(rainy);
}

show(['제주', '부산', '속초']);`,
    code: `// 서버에 날씨를 묻는 함수라고 쳐요
const isRainy = async (city) => city === '부산';

async function show(cities) {
  const answers = await Promise.all(cities.map(isRainy));
  const rainy = cities.filter((city, i) => answers[i]);
  console.log(rainy);
}

show(['제주', '부산', '속초']);`,
    see: ['array-filter', 'promise-all', 'truthy-falsy', 'async-in-loops', 'why-async-map', 'why-foreach-await'],
    kw: '비동기filter 비동기필터 filter async filter await 안걸러짐 전부남음 필터안됨 조건무시 find첫번째만',
  },
  {
    id: 'why-async-map', name: '모은 값이 전부 Promise 예요', ko: '프로미스만 모은 배열', cat: 'why', lv: 2, kind: 'why',
    easy: '기온을 물어 모은 배열에 숫자는 없고 Promise 만 들어 있으면, 답을 기다리지 않고 담은 거예요. await Promise.all( ) 로 감싸서 다 올 때까지 기다려요.',
    pro: 'async 함수는 부르자마자 프로미스를 주고, map() 은 받은 것을 그대로 모아요. await cities.map(ask) 처럼 앞에 await 만 붙여도 그대로예요. await 가 기다리는 것은 프로미스인데, 여기 온 것은 배열이라 그냥 지나가요. Promise.all() 은 그 배열을 받아, 속의 것이 모두 끝나야 끝나는 프로미스 하나로 묶어 줘요. 답은 빨리 온 차례가 아니라 넣은 차례대로 담겨요.',
    tips: ['이 배열로 합을 내면 숫자 대신 0[object Promise][object Promise] 같은 글이 나와요.', '서버에 보냈더니 [{},{}] 만 갔다면 이것부터 봐요. 프로미스는 JSON 에서 빈 객체가 돼요.'],
    bad: `// 서버에 기온을 묻는 함수라고 쳐요
const ask = async (city) => (city === '제주' ? 12 : 3);

async function show(cities) {
  const temps = cities.map(ask);
  console.log(temps);
}

show(['제주', '서울']);`,
    code: `// 서버에 기온을 묻는 함수라고 쳐요
const ask = async (city) => (city === '제주' ? 12 : 3);

async function show(cities) {
  const temps = await Promise.all(cities.map(ask));
  console.log(temps);
}

show(['제주', '서울']);`,
    see: ['promise-all', 'array-map', 'async-in-loops', 'async-function', 'why-await-missing', 'why-promise-all-fail'],
    kw: 'map async map await Promise배열 배열이Promise 비동기map map안기다림 결과가Promise 빈객체배열',
  },
  {
    id: 'why-async-return', name: '받아 온 값이 undefined 예요', ko: '답이 오기 전에 읽음', cat: 'why', lv: 2, kind: 'why',
    easy: '답을 temp 에 담았는데 바로 아래 줄에서 undefined 가 나오면, 답이 오기 전에 읽은 거예요. await 로 기다렸다 담으면 아래 줄에서 바로 쓸 수 있어요.',
    pro: 'then() 은 할 일을 맡겨 두기만 하고 바로 다음 줄로 넘어가요. 그래서 console.log() 가 먼저 돌고, temp 에 값이 담기는 것은 그다음이에요. 답이 아무리 빨리 와도 차례는 똑같아요. 함수 안에서 이렇게 담아 return 해도 부른 쪽은 undefined 를 받아요. 그 함수에 async 를 붙이고 부르는 쪽도 await 로 받아요. await 를 못 쓰는 곳이면 그 값을 쓰는 일을 then() 안으로 옮겨요.',
    tips: ['나중에 콘솔에 temp 를 쳐 보면 값이 들어 있어서 더 헷갈려요. 그 사이에 답이 온 거예요.', '이벤트와 타이머도 같아요. 누른 뒤에 정해지는 값을 바깥에서 바로 읽으면 아직 비어 있어요.'],
    bad: `// 서버에 기온을 묻는 함수라고 쳐요
const ask = async () => 12;
let temp;

async function show() {
  ask().then((answer) => {
    temp = answer;
  });
  console.log(temp);
}

show();`,
    code: `// 서버에 기온을 묻는 함수라고 쳐요
const ask = async () => 12;
let temp;

async function show() {
  temp = await ask();
  console.log(temp);
}

show();`,
    see: ['promise-then', 'await', 'async-function', 'event-loop', 'why-await-missing', 'why-timeout-order'],
    kw: 'fetch결과undefined undefined나옴 then밖에서 밖에서못씀 비동기return return안됨 값이안담김 전역변수안바뀜',
  },
  {
    id: 'why-timeout-order', name: '0초인데 맨 나중에 돌아요', ko: '줄을 서는 타이머', cat: 'why', lv: 2, kind: 'why',
    easy: '바로 하라고 0 을 적었는데 아래 줄이 먼저 돌아요. 타이머에 맡긴 일은 지금 코드가 다 끝나야 차례가 오니, 먼저 할 일이면 타이머 없이 바로 불러요.',
    pro: 'setTimeout() 은 함수를 줄에 세워 두기만 하고 곧장 다음 줄로 가요. 이벤트 루프는 돌던 코드가 다 끝난 다음에야 줄에서 하나를 꺼내요. 그래서 0 은 ‘지금’ 이 아니라 ‘빨라야 다음 차례’ 라는 뜻이에요. 아래에 3초 걸리는 셈이 있으면 0초 타이머도 3초 뒤에 돌아요. 이미 끝난 프로미스의 then() 도 이보다 먼저 돌아요.',
    tips: ['앞일이 끝나기를 100 이나 300 으로 어림잡아 기다리는 것도 같은 함정이에요. 느린 기기에서는 또 어긋나니 await 로 기다려요.', '시간을 안 적으면 0 으로 쳐요. 적는 것을 잊어도 바로가 아니라 다음 차례예요.'],
    bad: `const log = [];
const pack = () => log.push('짐 싸기');

setTimeout(pack, 0);
log.push('출발');

// 다 끝난 다음 찍어요
setTimeout(() => console.log(log), 50);`,
    code: `const log = [];
const pack = () => log.push('짐 싸기');

pack();
log.push('출발');

// 다 끝난 다음 찍어요
setTimeout(() => console.log(log), 50);`,
    see: ['set-timeout', 'event-loop', 'vs-micro-macro', 'microtask', 'why-async-return', 'why-foreach-await'],
    kw: 'setTimeout0 0초타이머 실행순서이상해요 실행순서 비동기순서 순서뒤바뀜 나중에실행됨 타이머늦음 아래줄먼저',
  },
  {
    id: 'why-promise-all-fail', name: '하나 때문에 다 못 받아요', ko: '하나라도 실패하면 끝', cat: 'why', lv: 3, kind: 'why',
    easy: '세 곳 가운데 한 곳만 끊겼는데 셋 다 못 받는 것은, Promise.all() 이 하나만 실패해도 통째로 실패해서예요. 받은 것이라도 쓰려면 Promise.allSettled() 로 기다려요.',
    pro: 'Promise.all() 은 첫 실패를 만나는 순간 끝나고, 먼저 온 답까지 함께 버려요. allSettled() 는 모두 끝날 때까지 기다린 다음 하나마다 어떻게 됐는지 적어 줘요. 성공하면 value 에 답이, 실패하면 reason 에 까닭이 들어 있어요. 스스로는 실패하지 않으니 catch 로 가지 않아요. 대신 쓸 값이 정해져 있으면 all() 에 넣기 전에 하나마다 .catch(() => \'못 받음\') 을 붙여도 돼요.',
    tips: ['셋이 다 있어야 그릴 수 있는 화면이면 all() 이 맞아요. 남은 것을 기다리지 않고 바로 실패를 알려요.', 'allSettled() 의 결과를 그대로 화면에 넣으면 답 대신 { status, value } 가 나와요. value 를 꺼내 써요.', '어느 곳이 실패했는지는 자리로 알아요. 결과는 넣은 차례 그대로예요.'],
    bad: `// 세 곳에 물었는데 한 곳만 끊겼다고 쳐요
const jobs = [
  Promise.resolve('맑음'),
  Promise.reject(new Error('연결 끊김')),
  Promise.resolve('비'),
];

async function show() {
  const all = await Promise.all(jobs);
  console.log(all);
}

show().catch((error) => console.log('실패:', error.message));`,
    code: `// 세 곳에 물었는데 한 곳만 끊겼다고 쳐요
const jobs = [
  Promise.resolve('맑음'),
  Promise.reject(new Error('연결 끊김')),
  Promise.resolve('비'),
];

async function show() {
  const all = await Promise.allSettled(jobs);
  console.log(all.map((one) => one.value ?? '못 받음'));
}

show().catch((error) => console.log('실패:', error.message));`,
    see: ['promise-all', 'promise-all-settled', 'vs-promise-combinators', 'promise-then', 'why-async-map', 'async-error'],
    kw: 'Promise.all실패 하나만실패 전부실패 일부만받기 나머지못받음 부분실패 한개오류 allSettled',
  },
] satisfies JsEntry[]

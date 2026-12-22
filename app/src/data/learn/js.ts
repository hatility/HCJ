// 배우기: JS 를 처음 배우는 사람을 위한 열다섯 단계 (콘솔에 찍기부터 class 켜고 끄기까지)
import type { Lesson } from '../../types'

export default [
  {
    id: 'js-01',
    title: '콘솔에 찍기',
    goal: 'console.log 로 글자와 계산 결과를 콘솔에 찍을 수 있어요.',
    body: [
      'JS 가 하는 일은 대부분 눈에 보이지 않아요. 그래서 값을 **콘솔**에 찍어 보며 확인해요. 콘솔은 실행 화면 아래에 있는 칸이에요.',
      "`console.log(값)` 이라고 쓰면 괄호 안의 값이 콘솔에 한 줄로 나와요. 글자는 `'안녕'` 처럼 따옴표로 감싸요. 따옴표로 감싼 글자를 **문자열**이라고 해요.",
      "따옴표 없이 `10 + 5` 라고 쓰면 계산한 값 15 가 찍혀요. 따옴표로 감싼 `'10 + 5'` 는 계산하지 않고 글자 그대로 나와요.",
      "쉼표로 값을 여럿 넣으면 띄어 써서 한 줄에 찍혀요. `console.log('합:', 15)` 는 합: 15 로 나와요. 줄 끝의 세미콜론(;)은 문장이 끝났다는 표시예요.",
    ],
    start: { js: "console.log('나의 여행 기록');" },
    edit: ['js'],
    steps: [
      { text: '따옴표 없이 10 + 5 를 콘솔에 찍어 보세요.', check: "logs.includes('15')", hint: 'console.log(10 + 5); 처럼 써요.' },
      { text: "이번에는 따옴표로 감싼 '10 + 5' 를 찍어서 견줘 보세요.", check: 'logs.some((l) => /^10 *[+] *5$/.test(l))', hint: "console.log('10 + 5'); 처럼 써요." },
      { text: "쉼표로 '합:' 과 10 + 5 를 한 줄에 함께 찍어 보세요.", check: "logs.some((l) => l.length > 3 && l.endsWith(' 15'))", hint: "console.log('합:', 10 + 5); 처럼 써요." },
    ],
    answer: {
      js: `console.log('나의 여행 기록');
console.log(10 + 5);
console.log('10 + 5');
console.log('합:', 10 + 5);`,
    },
    see: ['js:console-log', 'js:string-literal', 'js:op-arithmetic'],
  },
  {
    id: 'js-02',
    title: '값에 이름 붙이기',
    goal: 'let 과 const 로 값에 이름을 붙이고, 필요하면 바꿀 수 있어요.',
    body: [
      '값에 이름을 붙여 두면 그 이름으로 값을 다시 꺼내 쓸 수 있어요. 이렇게 이름 붙인 것을 **변수**라고 해요. 편집기의 코드는 한 사람의 여행 경비 cost 에 사람 수 people 을 곱해요.',
      '`let people = 2;` 는 people 이라는 이름에 2 를 넣어요. 여기서 `=` 는 같다는 뜻이 아니라 오른쪽 값을 왼쪽 이름에 넣으라는 뜻이에요.',
      'let 으로 만든 변수는 `people = 4;` 처럼 다른 값을 다시 넣을 수 있어요. 이때 let 은 다시 쓰지 않아요. 바꿀 일이 없는 값은 `const` 로 만들어요. const 로 만든 변수에 다른 값을 넣으면 오류가 나요.',
      '코드는 위에서 아래로 한 줄씩 돌아요. 그래서 값을 바꾼 줄보다 **아래에서** 찍어야 바뀐 값이 보여요.',
    ],
    start: {
      js: `const cost = 30000;
let people = 2;

console.log(cost * people);`,
    },
    edit: ['js'],
    steps: [
      { text: 'console.log 아래에서 people 에 다른 수를 다시 넣어 보세요.', check: '/^ *people *([-+*/]?=[^=]|[+][+]|--)/m.test(src.js)', hint: 'people = 4; 처럼 써요. let 은 다시 쓰지 않아요.' },
      { text: '그 아래에서 cost * people 을 한 번 더 찍어 바뀐 값을 보세요.', check: "new Set(logs.filter((l) => l !== '' && !isNaN(l))).size >= 2", hint: 'console.log(cost * people); 를 한 번 더 써요.' },
      { text: 'const 로 가고 싶은 도시 이름을 담고 콘솔에 찍어 보세요.', check: '(src.js.match(/const /g) || []).length >= 2 && logs.some((l) => isNaN(l))', hint: "const city = '제주'; 처럼 써요." },
    ],
    answer: {
      js: `const cost = 30000;
let people = 2;

console.log(cost * people);

people = 4;
console.log(cost * people);

const city = '제주';
console.log(city);`,
    },
    see: ['js:let', 'js:const', 'js:op-assign', 'js:naming'],
  },
  {
    id: 'js-03',
    title: '글자 잇기',
    goal: '+ 와 템플릿 리터럴로 글자와 값을 이어 붙일 수 있어요.',
    body: [
      "문자열끼리 `+` 로 더하면 하나로 이어 붙어요. `'제주' + '도'` 는 제주도가 돼요. 사이를 띄우려면 따옴표 안에 빈칸을 넣어요.",
      "문자열과 숫자를 `+` 로 더하면 숫자가 글자로 바뀌어 이어 붙어요. 그래서 `'1' + 2` 는 3 이 아니라 12 가 돼요.",
      '이을 값이 많으면 **템플릿 리터럴**이 편해요. 따옴표 대신 백틱(키보드 숫자 1 왼쪽 키)으로 감싸고, 값이 들어갈 자리에 `${temp}` 처럼 써요.',
    ],
    start: {
      js: `const city = '서울';
const temp = 3;

console.log('여행지: ' + city);`,
    },
    edit: ['js'],
    steps: [
      { text: '+ 로 city 와 temp 를 이어서 ‘서울 3도’ 처럼 찍어 보세요.', check: '/temp *[+]|[+] *temp/.test(src.js) && logs.some((l) => /[0-9] *도/.test(l))', hint: "console.log(city + ' ' + temp + '도'); 처럼 써요." },
      { text: '같은 줄을 템플릿 리터럴로 한 번 더 찍어 보세요.', check: "src.js.includes('${') && !logs.some((l) => l.includes('${')) && logs.some((l) => /[0-9] *도/.test(l))", hint: '백틱으로 감싸고 ${city} ${temp}도 처럼 써요. ₩ 가 찍히면 영문 입력으로 바꿔요.' },
      { text: "'1' + 2 를 찍어서 무엇이 나오는지 보세요.", check: "logs.includes('12')", hint: "console.log('1' + 2); 처럼 써요." },
    ],
    answer: {
      js: `const city = '서울';
const temp = 3;

console.log('여행지: ' + city);
console.log(city + ' ' + temp + '도');
console.log(\`\${city} \${temp}도\`);
console.log('1' + 2);`,
    },
    see: ['js:op-string-concat', 'js:template-literal', 'js:type-conversion'],
  },
  {
    id: 'js-04',
    title: '조건에 따라',
    goal: 'if 와 else 로 조건에 따라 다른 일을 하게 할 수 있어요.',
    body: [
      '`if (조건) { … }` 는 조건이 참일 때만 중괄호 안을 돌려요. 거짓이면 건너뛰어요.',
      '`else { … }` 를 붙이면 조건이 거짓일 때 할 일을 적을 수 있어요. if 쪽과 else 쪽 가운데 **하나만** 돌아요.',
      '조건에는 견주는 기호를 써요. `>` 는 크다, `<` 는 작다, `>=` 는 크거나 같다, `===` 는 같다, `!==` 는 다르다예요. 같은지 볼 때 `=` 하나만 쓰면 값을 넣는 뜻이 되니 조심해요.',
      '갈래가 더 있으면 `else if (조건) { … }` 로 이어요. 위에서부터 처음 참인 곳 하나만 돌아요.',
    ],
    start: {
      js: `const temp = 30;

if (temp < 10) {
  console.log('추워요');
}`,
    },
    edit: ['js'],
    steps: [
      { text: 'else 를 붙여서, 춥지 않으면 ‘더워요’ 를 찍어 보세요.', check: '/else/.test(src.js) && logs.length === 1', hint: '닫는 } 뒤에 else { … } 를 붙이고 그 안에 console.log 를 써요.' },
      { text: 'if 와 else 사이에 else if (temp < 25) 를 넣고, 그 안에서 ‘걷기 좋아요’ 를 찍게 해 보세요.', check: '/else +if *[(]/.test(src.js) && logs.length === 1', hint: '} else if (temp < 25) { … } else { … } 꼴이에요.' },
      { text: 'temp 를 18 로 바꿔서 가운데의 ‘걷기 좋아요’ 가 찍히는지 보세요.', check: '/temp *= *(1[0-9]|2[0-4])(?![0-9])/.test(src.js) && logs.length === 1', hint: '첫 줄의 30 을 18 로 고쳐요.' },
    ],
    answer: {
      js: `const temp = 18;

if (temp < 10) {
  console.log('추워요');
} else if (temp < 25) {
  console.log('걷기 좋아요');
} else {
  console.log('더워요');
}`,
    },
    see: ['js:if', 'js:op-compare', 'js:op-equality', 'js:switch'],
  },
  {
    id: 'js-05',
    title: '여러 번 하기',
    goal: 'for 로 같은 일을 정한 만큼 되풀이할 수 있어요.',
    body: [
      '같은 일을 여러 번 할 때는 **반복문**을 써요. 가장 많이 쓰는 것이 `for` 예요.',
      '`for (let i = 1; i <= 3; i++) { … }` 의 괄호 안은 세 칸이에요. i 를 1 로 시작하고, i 가 3 이하인 동안 돌고, 한 번 돌 때마다 i 를 1 씩 늘려요. 그래서 중괄호 안이 세 번 돌아요.',
      '`i++` 는 `i = i + 1` 을 줄여 쓴 거예요. 조건이 늘 참이면 반복이 끝나지 않으니 조심해요.',
      '차례로 더하려면 반복 밖에 `let sum = 0;` 을 두고, 안에서 `sum = sum + i;` 를 해요. 다 더한 값은 반복이 끝난 뒤에 찍어요.',
    ],
    start: {
      js: `let sum = 0;

for (let i = 1; i <= 3; i++) {
  console.log(i);
}`,
    },
    edit: ['js'],
    steps: [
      { text: '조건을 고쳐서 1 부터 5 까지 찍히게 해 보세요.', check: "['1', '2', '3', '4', '5'].every((n) => logs.includes(n))", hint: 'i <= 3 의 3 을 바꿔요.' },
      { text: '반복 안에 sum = sum + i; 를 넣어서 i 를 차례로 더해 보세요.', check: '/sum *([+]=|= *sum *[+]|= *i *[+] *sum)/.test(src.js)', hint: 'console.log(i); 아래 줄에 써요.' },
      { text: '반복이 끝난 뒤, 중괄호 밖에서 sum 을 찍어 보세요.', check: "logs.some((l) => l === '15' || l.endsWith(' 15'))", hint: '1 부터 5 까지 더하면 15 예요.' },
    ],
    answer: {
      js: `let sum = 0;

for (let i = 1; i <= 5; i++) {
  console.log(i);
  sum = sum + i;
}

console.log('합:', sum);`,
    },
    see: ['js:for', 'js:op-increment', 'js:op-assign', 'js:while'],
  },
  {
    id: 'js-06',
    title: '함수 만들기',
    goal: 'function 으로 할 일을 묶고, return 으로 값을 돌려받을 수 있어요.',
    body: [
      '여러 번 쓸 코드는 **함수**로 묶어 이름을 붙여요. `function greet() { … }` 로 만들고 `greet()` 로 불러요. 부를 때마다 중괄호 안이 돌아요.',
      "괄호 안에 이름을 적으면 부를 때 넣은 값을 받아요. `greet('봄')` 으로 부르면 함수 안의 name 에 봄이 들어가요. 값이 둘이면 쉼표로 나눠요.",
      '`return 값;` 은 함수를 끝내고 그 값을 부른 곳에 돌려줘요. 돌려받은 값은 `console.log(total(30000, 4))` 처럼 바로 쓰거나 변수에 담아요.',
      'return 이 없는 함수가 돌려주는 값은 `undefined` 예요. 돌려준 값이 없다는 뜻이에요.',
    ],
    start: {
      js: `function greet(name) {
  console.log(name + '님, 여행 잘 다녀오세요');
}

greet('봄');`,
    },
    edit: ['js'],
    steps: [
      { text: 'greet 를 다른 이름으로 한 번 더 불러 보세요.', check: '(src.js.match(/greet *[(]/g) || []).length >= 3 && logs.length >= 2', hint: "greet('가람'); 처럼 써요." },
      { text: '한 사람 경비와 사람 수를 받아 곱한 값을 돌려주는 함수 total(cost, people) 을 만들어 보세요.', check: '/function +[^ (]+ *[(][^,)]+,[^)]+[)]/.test(src.js) && /return/.test(src.js)', hint: 'function total(cost, people) { return cost * people; } 꼴이에요.' },
      { text: 'console.log(total(30000, 4)) 로 돌려받은 값을 찍어 보세요.', check: "logs.includes('120000')", hint: 'return 이 있어야 120000 이 찍혀요.' },
    ],
    answer: {
      js: `function greet(name) {
  console.log(name + '님, 여행 잘 다녀오세요');
}

greet('봄');
greet('가람');

function total(cost, people) {
  return cost * people;
}

console.log(total(30000, 4));`,
    },
    see: ['js:function', 'js:parameters', 'js:return', 'js:default-parameters'],
  },
  {
    id: 'js-07',
    title: '배열',
    goal: '배열을 만들고, 값을 더하고, 하나씩 꺼내 쓸 수 있어요.',
    body: [
      "값 여러 개를 줄 세워 담을 때는 **배열**을 써요. `['우산', '충전기']` 처럼 대괄호 안에 쉼표로 나눠 적어요.",
      "`packList.push('물병')` 은 배열 끝에 값을 하나 더해요. `packList.length` 는 지금 몇 개가 들었는지 알려 줘요. `packList[0]` 처럼 자리 번호로 하나를 꺼낼 수도 있어요. 번호는 0 부터 세요.",
      '`for (const item of packList) { … }` 는 배열의 값을 앞에서부터 하나씩 꺼내요. 꺼낸 값을 item 에 담아 중괄호 안을 돌려요.',
      'const 로 만든 배열도 push 로 안을 바꿀 수 있어요. 안 되는 것은 그 이름에 다른 배열을 다시 넣는 일이에요.',
    ],
    start: {
      js: `const packList = ['우산', '충전기'];
console.log(packList);`,
    },
    edit: ['js'],
    steps: [
      { text: 'push 로 준비물을 하나 더 넣고, 배열을 다시 찍어 보세요.', check: "/[.]push *[(]/.test(src.js) && logs.some((l) => l.startsWith('[') && l.split(',').length >= 3)", hint: "packList.push('물병'); 다음 줄에 console.log(packList); 를 써요." },
      { text: 'packList.length 로 준비물이 몇 개인지 찍어 보세요.', check: '/[.]length/.test(src.js) && logs.some((l) => /(^| )[0-9]+$/.test(l))', hint: 'console.log(packList.length); 처럼 써요.' },
      { text: 'for...of 로 준비물을 한 줄에 하나씩 찍어 보세요.', check: "/for *[(] *(const|let) +[^ ]+ +of /.test(src.js) && logs.filter((l) => !l.startsWith('[') && isNaN(l)).length >= 2", hint: 'for (const item of packList) { console.log(item); } 꼴이에요.' },
    ],
    answer: {
      js: `const packList = ['우산', '충전기'];
console.log(packList);

packList.push('물병');
console.log(packList);
console.log(packList.length);

for (const item of packList) {
  console.log(item);
}`,
    },
    see: ['js:array-literal', 'js:array-push', 'js:array-length', 'js:array-index', 'js:for-of'],
  },
  {
    id: 'js-08',
    title: '배열 바꾸기',
    goal: 'map 과 filter 로 배열을 바꾸거나 골라 새 배열을 만들 수 있어요.',
    body: [
      '`map` 은 배열의 값을 하나씩 함수에 넣고, 돌려받은 값을 모아 **새 배열**을 만들어요. 값의 개수는 그대로예요.',
      '`filter` 는 함수가 참을 돌려준 값만 남겨 새 배열을 만들어요. 조건에 맞는 것만 고를 때 써요.',
      "`(temp) => temp + '도'` 처럼 짧게 쓴 함수를 **화살표 함수**라고 해요. 화살표 오른쪽의 값을 바로 돌려줘요. 이렇게 넘겨 두면 나중에 불리는 함수를 콜백이라고 해요.",
      'map 과 filter 는 원래 배열을 바꾸지 않아요. 만든 새 배열은 `const` 로 이름을 붙여 담아 써요.',
    ],
    start: {
      js: `const temps = [3, 9, 12, -2, 5];

const labels = temps.map((temp) => temp + '도');
console.log(labels);`,
    },
    edit: ['js'],
    steps: [
      { text: 'map 으로 기온마다 2 를 더한 새 배열을 만들어 찍어 보세요.', check: "logs.some((l) => l.includes('[5, 11, 14, 0, 7]'))", hint: 'const warmer = temps.map((temp) => temp + 2); 처럼 써요.' },
      { text: 'filter 로 temps 에서 5 도 이상인 값만 골라 찍어 보세요.', check: "/[.]filter *[(]/.test(src.js) && logs.some((l) => l.includes('[9, 12, 5]') || l.includes('[5, 11, 14, 7]'))", hint: 'temps.filter((temp) => temp >= 5) 를 변수에 담아 찍어요.' },
      { text: '마지막에 temps 를 찍어서 원래 배열이 그대로인지 보세요.', check: "logs.some((l) => l.includes('[3, 9, 12, -2, 5]'))", hint: 'console.log(temps); 를 맨 아래에 써요.' },
    ],
    answer: {
      js: `const temps = [3, 9, 12, -2, 5];

const labels = temps.map((temp) => temp + '도');
console.log(labels);

const warmer = temps.map((temp) => temp + 2);
console.log(warmer);

const mild = temps.filter((temp) => temp >= 5);
console.log(mild);

console.log(temps);`,
    },
    see: ['js:array-map', 'js:array-filter', 'js:arrow-function', 'js:callback'],
  },
  {
    id: 'js-09',
    title: '화면의 글자 바꾸기',
    goal: 'querySelector 로 요소를 찾고 textContent 로 글자를 바꿀 수 있어요.',
    body: [
      "JS 로 화면을 바꾸려면 먼저 바꿀 요소를 찾아요. `document.querySelector('#title')` 은 CSS 선택자로 요소 하나를 찾아 줘요. id 앞에는 `#`, class 앞에는 `.` 을 붙여요.",
      "찾은 요소는 변수에 담아 두고 써요. `title.textContent` 는 그 요소 안의 글자예요. 읽을 수도 있고, `title.textContent = '새 제목';` 처럼 바꿀 수도 있어요.",
      '이 단계의 HTML 은 보기만 하는 칸이에요. HTML 에 적힌 id 와 class 를 보고 JS 에서 찾아요.',
    ],
    start: {
      html: `<h1 id="title">나의 여행 기록</h1>
<p class="weather">오늘의 날씨: 맑음</p>
<p id="temp">기온: 0도</p>`,
      js: `const title = document.querySelector('#title');
console.log(title.textContent);`,
    },
    edit: ['js'],
    steps: [
      { text: 'title.textContent 에 새 글자를 넣어 제목을 바꿔 보세요.', check: "text('#title') !== '' && text('#title') !== '나의 여행 기록'", hint: "title.textContent = '제주 여행'; 처럼 써요." },
      { text: '.weather 문단을 찾아서 오늘의 날씨를 다른 날씨로 바꿔 보세요.', check: "text('.weather') !== '' && text('.weather') !== '오늘의 날씨: 맑음'", hint: "const weather = document.querySelector('.weather'); 로 찾아요." },
      { text: '#temp 문단을 찾아서 ‘기온: 12도’ 처럼 기온을 넣어 보세요.', check: "/[1-9]/.test(text('#temp'))", hint: "const temp = 12; 를 만들고 '기온: ' + temp + '도' 처럼 이어 붙여요." },
    ],
    answer: {
      js: `const title = document.querySelector('#title');
console.log(title.textContent);
title.textContent = '제주 여행';

const weather = document.querySelector('.weather');
weather.textContent = '오늘의 날씨: 비';

const temp = 12;
const tempText = document.querySelector('#temp');
tempText.textContent = '기온: ' + temp + '도';`,
    },
    see: ['js:query-selector', 'js:text-content', 'js:dom-tree', 'css:sel-id', 'css:sel-class'],
  },
  {
    id: 'js-10',
    title: '누르면 바뀌게',
    goal: '단추를 누를 때마다 화면이 바뀌게 할 수 있어요.',
    body: [
      "누르기, 적기 같은 일을 **이벤트**라고 해요. `add.addEventListener('click', 함수)` 는 add 단추가 눌릴 때마다 함수를 불러요. 이렇게 걸어 둔 함수를 리스너라고 해요.",
      "`'click'` 은 누르기 이벤트의 이름이에요. 함수는 `() => { … }` 처럼 그 자리에서 바로 써도 되고, 중괄호 안에 눌렀을 때 할 일을 적어요.",
      '누른 횟수를 세는 변수는 함수 **밖에** 만들어요. 안에서 만들면 누를 때마다 처음 값으로 돌아가요. 실행 화면의 단추를 직접 눌러 보며 확인해요.',
    ],
    start: {
      html: `<button id="add">준비물 담기</button>
<button id="reset">비우기</button>
<p id="out">0</p>`,
      js: `const add = document.querySelector('#add');
const out = document.querySelector('#out');
let count = 0;

add.addEventListener('click', () => {
  console.log('담기를 눌렀어요');
});`,
    },
    edit: ['js'],
    steps: [
      { text: '담기를 누를 때마다 count 를 1 늘리고, out 에 보여 주세요.', check: "(click('#add'), await wait(50), /[1-9]/.test(text('#out')))", hint: 'count = count + 1; 다음 줄에 out.textContent = count; 를 써요.' },
      { text: '#reset 단추를 찾아 click 리스너를 걸고, count 를 0 으로 되돌려 보여 주세요.', check: "(click('#reset'), await wait(50), !/[1-9]/.test(text('#out'))) && (click('#add'), await wait(50), /(^|[^0-9])1([^0-9]|$)/.test(text('#out')))", hint: "const reset = document.querySelector('#reset'); 로 찾아요." },
      { text: 'out 에 숫자만 말고 ‘준비물 3개’ 처럼 글자를 붙여 보여 주세요.', check: "(click('#add'), await wait(50), /[가-힣]/.test(text('#out')) && /[0-9]/.test(text('#out')))", hint: "out.textContent = '준비물 ' + count + '개'; 처럼 써요." },
    ],
    answer: {
      js: `const add = document.querySelector('#add');
const reset = document.querySelector('#reset');
const out = document.querySelector('#out');
let count = 0;

add.addEventListener('click', () => {
  console.log('담기를 눌렀어요');
  count = count + 1;
  out.textContent = '준비물 ' + count + '개';
});

reset.addEventListener('click', () => {
  count = 0;
  out.textContent = '준비물 ' + count + '개';
});`,
    },
    see: ['js:add-event-listener', 'js:event-click', 'js:event-object', 'html:button'],
  },
  {
    id: 'js-11',
    title: '객체',
    goal: '객체에 이름과 값을 짝지어 담고, 꺼내고 바꿀 수 있어요.',
    body: [
      "한 가지에 딸린 값 여러 개는 **객체**로 묶어요. `{ city: '제주', temp: 18 }` 처럼 중괄호 안에 이름과 값을 콜론으로 짝지어 적어요. 짝끼리는 쉼표로 나누고, 이 이름을 **속성**이라고 해요.",
      '값은 `trip.city` 처럼 점 뒤에 속성 이름을 써서 꺼내요. 없는 이름을 꺼내면 오류가 아니라 `undefined` 가 나와요.',
      '`trip.temp = 21;` 처럼 값을 넣으면 그 속성이 바뀌어요. 아직 없는 이름에 값을 넣으면 새 속성이 생겨요.',
      '배열은 값을 차례대로 줄 세울 때, 객체는 값마다 이름이 필요할 때 써요. const 로 만든 객체도 배열처럼 안의 값은 바꿀 수 있어요.',
    ],
    start: {
      js: `const trip = { city: '제주', temp: 18 };
console.log(trip.city);`,
    },
    edit: ['js'],
    steps: [
      { text: 'trip.city 와 trip.temp 를 이어서 ‘제주 18도’ 처럼 찍어 보세요.', check: '/[.]temp/.test(src.js) && logs.some((l) => /[0-9] *도/.test(l))', hint: "console.log(trip.city + ' ' + trip.temp + '도'); 처럼 써요." },
      { text: 'trip.temp 에 다른 기온을 넣고, trip 을 통째로 찍어 보세요.', check: "/trip[.]temp *=[^=]/.test(src.js) && logs.some((l) => l.startsWith('{') && /temp['\"]?: *-?[0-9]/.test(l) && !/temp['\"]?: *18[,}]/.test(l))", hint: 'trip.temp = 21; 다음 줄에 console.log(trip); 를 써요.' },
      { text: 'trip.weather 에 날씨를 넣어 새 속성을 만들고, trip 을 다시 찍어 보세요.', check: "/[.]weather *=[^=]/.test(src.js) && logs.some((l) => l.startsWith('{') && l.includes('weather'))", hint: "trip.weather = '맑음'; 다음 줄에 console.log(trip); 를 써요." },
    ],
    answer: {
      js: `const trip = { city: '제주', temp: 18 };
console.log(trip.city);
console.log(trip.city + ' ' + trip.temp + '도');

trip.temp = 21;
console.log(trip);

trip.weather = '맑음';
console.log(trip);`,
    },
    see: ['js:object-literal', 'js:property-access', 'js:object-reference', 'js:undefined'],
  },
  {
    id: 'js-12',
    title: '모두 더하기',
    goal: 'reduce 로 배열의 값을 모두 더하고, filter 와 이어 쓸 수 있어요.',
    body: [
      'map 과 filter 는 새 배열을 만들어요. `reduce` 는 배열의 값을 차례로 모아 **값 하나**로 만들어요. 모두 더한 합계를 구할 때 많이 써요.',
      '`costs.reduce((sum, cost) => sum + cost, 0)` 의 함수는 값을 둘 받아요. sum 은 지금까지 모은 값이고 cost 는 이번 차례의 값이에요. 함수가 돌려준 값이 다음 차례의 sum 이 돼요.',
      '맨 끝의 `0` 은 sum 의 처음 값이에요. 0 에서 시작해 하나씩 더해 가고, 끝까지 돌면 마지막 sum 을 돌려줘요. 합계를 `costs.length` 로 나누면 평균이에요. 나누기 기호는 `/` 예요.',
      '메서드는 이어 쓸 수 있어요. `costs.filter(…).reduce(…)` 는 먼저 고르고, 고른 값만 더해요. 객체가 든 배열은 `sum + trip.cost` 처럼 더할 속성을 꺼내서 더해요.',
    ],
    start: {
      js: `const costs = [30000, 12000, 9000];
const trips = [
  { city: '부산', cost: 50000 },
  { city: '제주', cost: 120000 },
];

const total = costs.reduce((sum, cost) => sum + cost, 0);
console.log('합계:', total);`,
    },
    edit: ['js'],
    steps: [
      { text: 'total 을 costs.length 로 나눠 평균 경비를 찍어 보세요.', check: "/[.]length/.test(src.js) && logs.some((l) => l === '17000' || l.endsWith(' 17000'))", hint: "console.log('평균:', total / costs.length); 처럼 써요." },
      { text: 'filter 로 10000 원이 넘는 값만 고른 뒤, 이어서 reduce 로 더해 찍어 보세요.', check: "/[.]filter *[(]/.test(src.js) && logs.some((l) => l === '42000' || l.endsWith(' 42000'))", hint: 'costs.filter((cost) => cost > 10000) 뒤에 .reduce(…) 를 이어 써요.' },
      { text: 'trips 에 든 객체의 cost 를 reduce 로 모두 더해 찍어 보세요.', check: "logs.some((l) => l === '170000' || l.endsWith(' 170000'))", hint: 'trips.reduce((sum, trip) => sum + trip.cost, 0) 처럼 써요.' },
    ],
    answer: {
      js: `const costs = [30000, 12000, 9000];
const trips = [
  { city: '부산', cost: 50000 },
  { city: '제주', cost: 120000 },
];

const total = costs.reduce((sum, cost) => sum + cost, 0);
console.log('합계:', total);
console.log('평균:', total / costs.length);

const big = costs
  .filter((cost) => cost > 10000)
  .reduce((sum, cost) => sum + cost, 0);
console.log(big);

const tripTotal = trips.reduce((sum, trip) => sum + trip.cost, 0);
console.log(tripTotal);`,
    },
    see: ['js:array-reduce', 'js:array-filter', 'js:array-length', 'js:property-access'],
  },
  {
    id: 'js-13',
    title: '적은 값 읽기',
    goal: '입력 칸에 적은 값을 읽어 화면에 보여 줄 수 있어요.',
    body: [
      "입력 칸에 적힌 글자는 `city.value` 로 읽어요. textContent 가 아니라 **value** 예요. 적은 것이 없으면 빈 문자열 `''` 이에요.",
      "글자를 적을 때마다 `input` 이벤트가 일어나요. `city.addEventListener('input', 함수)` 로 걸어 두면 한 글자 적을 때마다 함수가 불려요.",
      '값을 읽는 줄은 리스너 함수 **안에** 써요. 밖에서 읽으면 처음에 비어 있던 값만 읽어요.',
      "value 는 숫자를 적어도 늘 **문자열**이에요. 그래서 `'2' + 1` 은 3 이 아니라 21 이 돼요. 계산하려면 `Number(friends.value)` 로 먼저 숫자로 바꿔요.",
    ],
    start: {
      html: `<label for="city">가고 싶은 도시</label>
<input id="city">
<p id="out">도시를 적어 보세요.</p>

<label for="friends">함께 갈 사람 수</label>
<input id="friends" type="number">
<p id="people">모두 1명</p>`,
      js: `const city = document.querySelector('#city');
const out = document.querySelector('#out');

city.addEventListener('input', () => {
  console.log(city.value);
});`,
    },
    edit: ['js'],
    steps: [
      { text: '도시를 적을 때마다 out 에 ‘제주 여행’ 처럼 적은 값을 보여 주세요.', check: "(type('#city', '강릉'), await wait(50), text('#out').includes('강릉'))", hint: "리스너 안에 out.textContent = city.value + ' 여행'; 을 써요." },
      { text: '#friends 칸과 #people 문단을 찾고, 수를 적을 때마다 people 의 글자가 바뀌게 해 보세요.', check: "(type('#friends', '5'), await wait(50), text('#people') !== '모두 1명' && /[0-9]/.test(text('#people')))", hint: "friends.addEventListener('input', () => { … }); 안에서 people.textContent 를 바꿔요." },
      { text: '적은 수를 Number 로 바꾼 뒤 나까지 1 을 더해 ‘모두 3명’ 처럼 보여 주세요.', check: "(type('#friends', '2'), await wait(50), /(^|[^0-9])3([^0-9]|$)/.test(text('#people')))", hint: 'const count = Number(friends.value) + 1; 처럼 써요. Number 가 없으면 21 이 돼요.' },
    ],
    answer: {
      js: `const city = document.querySelector('#city');
const out = document.querySelector('#out');

city.addEventListener('input', () => {
  console.log(city.value);
  out.textContent = city.value + ' 여행';
});

const friends = document.querySelector('#friends');
const people = document.querySelector('#people');

friends.addEventListener('input', () => {
  const count = Number(friends.value) + 1;
  people.textContent = '모두 ' + count + '명';
});`,
    },
    see: ['js:input-value', 'js:event-input', 'js:number-convert', 'html:input', 'html:label'],
  },
  {
    id: 'js-14',
    title: '새 요소 만들어 붙이기',
    goal: 'createElement 와 append 로 화면에 새 요소를 더할 수 있어요.',
    body: [
      "지금까지는 HTML 에 있던 요소를 바꿨어요. JS 로 **새 요소**를 만들 수도 있어요. `document.createElement('li')` 는 빈 li 요소를 하나 만들어요.",
      '만들기만 한 요소는 아직 화면에 없어요. `item.textContent` 로 글자를 넣고, `list.append(item)` 으로 list 안의 맨 끝에 붙여야 보여요.',
      '여러 개를 붙일 때는 배열과 `for...of` 를 함께 써요. 한 번 돌 때마다 새 요소를 하나 만들어 붙여요.',
      '단추의 리스너 안에서 요소를 만들면 누를 때마다 하나씩 늘어요. 리스너 밖에서 한 번만 만들면 같은 요소를 다시 붙이는 것이라 늘지 않아요.',
    ],
    start: {
      html: `<h1>준비물</h1>
<ul id="list">
  <li>우산</li>
</ul>
<button id="add">물병 담기</button>`,
      js: `const list = document.querySelector('#list');
const more = ['지도', '모자'];

const item = document.createElement('li');
item.textContent = '충전기';`,
    },
    edit: ['js'],
    steps: [
      { text: 'list.append(item) 으로 만들어 둔 li 를 목록에 붙여 보세요.', check: "$$('#list li').length >= 2", hint: '맨 아래에 list.append(item); 을 써요.' },
      { text: 'for...of 로 more 의 값마다 li 를 새로 만들어 목록에 붙여 보세요.', check: "['지도', '모자'].every((t) => $$('#list li').some((li) => text(li) === t))", hint: '반복 안에서 createElement, textContent, append 를 차례로 써요.' },
      { text: '#add 단추를 누를 때마다 ‘물병’ li 를 새로 만들어 붙여 보세요.', check: "((n) => (click('#add'), click('#add'), $$('#list li').length >= n + 2))($$('#list li').length)", hint: 'createElement 를 리스너 함수 안에 써야 누를 때마다 늘어요.' },
    ],
    answer: {
      js: `const list = document.querySelector('#list');
const more = ['지도', '모자'];

const item = document.createElement('li');
item.textContent = '충전기';
list.append(item);

for (const name of more) {
  const li = document.createElement('li');
  li.textContent = name;
  list.append(li);
}

const add = document.querySelector('#add');

add.addEventListener('click', () => {
  const li = document.createElement('li');
  li.textContent = '물병';
  list.append(li);
});`,
    },
    see: ['js:create-element', 'js:append', 'js:text-content', 'js:for-of', 'html:li'],
  },
  {
    id: 'js-15',
    title: 'class 켜고 끄기',
    goal: 'classList 로 class 를 붙이고 떼어 모양을 바꿀 수 있어요.',
    body: [
      '모양은 CSS 가 정하고, JS 는 **class 를 붙였다 뗐다** 하며 모양을 바꿔요. 이 단계의 CSS 에는 card 에 night 가 붙으면 어두워지는 규칙이 미리 적혀 있어요.',
      "`card.classList.add('night')` 는 class 를 붙이고, `card.classList.remove('night')` 는 떼요. 선택자가 아니라 이름이라서 앞에 점을 찍지 않아요.",
      "`card.classList.toggle('night')` 는 없으면 붙이고 있으면 떼요. 단추 하나로 켜고 끌 때 써요.",
      "`card.classList.contains('night')` 는 지금 붙어 있는지를 참, 거짓으로 알려 줘요. if 의 조건에 넣으면 붙어 있을 때와 아닐 때 다른 일을 할 수 있어요.",
    ],
    start: {
      html: `<div id="card">
  <h1>제주 여행</h1>
  <p>오늘의 날씨: 맑음</p>
</div>
<button id="btn">밤으로</button>`,
      css: `#card {
  padding: 16px;
  border-radius: 12px;
  background: #dbe1ff;
}

#card.night {
  color: #ffffff;
  background: #1f2a5c;
}`,
      js: `const card = document.querySelector('#card');
const btn = document.querySelector('#btn');

btn.addEventListener('click', () => {
  console.log('눌렀어요');
});`,
    },
    edit: ['js'],
    steps: [
      { text: '단추를 누르면 card 에 night class 가 붙게 해 보세요.', check: "(click('#btn'), $('#card').classList.contains('night'))", hint: "리스너 안에 card.classList.add('night'); 를 써요." },
      { text: 'add 를 toggle 로 바꿔서, 누를 때마다 붙었다 떼어졌다 하게 해 보세요.', check: "[0, 1].every(() => { const was = $('#card').classList.contains('night'); click('#btn'); return was !== $('#card').classList.contains('night'); })", hint: "card.classList.toggle('night'); 로 고쳐요." },
      { text: 'night 가 붙어 있으면 단추의 글자를 ‘낮으로’, 아니면 ‘밤으로’ 로 바꿔 보세요.', check: "((was) => (click('#btn'), was !== text('#btn') && text('#btn').includes($('#card').classList.contains('night') ? '낮' : '밤')))(text('#btn'))", hint: "toggle 아래에 if (card.classList.contains('night')) { … } else { … } 를 써요." },
    ],
    answer: {
      js: `const card = document.querySelector('#card');
const btn = document.querySelector('#btn');

btn.addEventListener('click', () => {
  console.log('눌렀어요');
  card.classList.toggle('night');

  if (card.classList.contains('night')) {
    btn.textContent = '낮으로';
  } else {
    btn.textContent = '밤으로';
  }
});`,
    },
    see: ['js:class-list', 'js:event-click', 'js:if', 'css:sel-class', 'html:attr-class'],
  },
] satisfies Lesson[]

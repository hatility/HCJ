// 수준 알아보기: JS 문제. 단계마다 열두 개(묶음마다 하나씩 + 네 개 더), 첫 보기가 정답이에요.
import type { Quiz } from '../../types'

export default [
  // ─── 1 입문 ───
  {
    id: 'js-1-01', lv: 1, topic: 'syntax', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `let text = '';
for (let i = 0; i < 3; i++) {
  text = text + i;
}
console.log(text);`,
    pick: ['012', '123', '0123', '3'],
    why: 'i 는 0 에서 시작해 3 보다 작은 동안 돌아서 0, 1, 2 를 지나요. text 가 문자열이라 더하지 않고 이어 붙여요.',
    see: ['for', 'op-string-concat', 'op-increment'],
  },
  {
    id: 'js-1-02', lv: 1, topic: 'func',
    q: '이 함수를 불러서 콘솔에 인사가 찍히게 하려면 어떻게 써야 할까요?',
    code: `function greet() {
  console.log('여행 잘 다녀오세요');
}`,
    pick: ['greet();', 'greet;', 'function greet();', 'console.log(greet);'],
    why: '함수는 이름 뒤에 괄호를 붙여야 불려요. 괄호 없이 이름만 쓰면 함수를 가리키기만 하고 돌리지는 않아요.',
    see: ['function', 'parameters', 'return'],
  },
  {
    id: 'js-1-03', lv: 1, topic: 'value', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `const title = '오늘의 날씨';
console.log(title.length);`,
    pick: ['6', '5', '2', '1'],
    why: 'length 는 문자열에 든 글자 수예요. 한글도 한 글자를 1 로 세고, 띄어쓰기도 한 글자예요.',
    see: ['string-length', 'string-index', 'array-length'],
  },
  {
    id: 'js-1-04', lv: 1, topic: 'array', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `const cities = ['서울', '부산', '제주'];
if (cities.length > 2) {
  console.log(cities[2]);
} else {
  console.log(cities[0]);
}`,
    pick: ['제주', '부산', '서울', 'undefined'],
    why: 'cities.length 는 3 이라서 if 쪽이 돌아요. 자리 번호는 0 부터 세니 cities[2] 는 셋째 값이에요.',
    see: ['array-index', 'array-length', 'if'],
  },
  {
    id: 'js-1-05', lv: 1, topic: 'object',
    q: '이 객체에서 기온 3 을 꺼내는 코드는 무엇일까요?',
    code: `const today = { city: '서울', temp: 3 };`,
    pick: ['today.temp', 'today[temp]', 'today(temp)', 'temp.today'],
    why: "객체의 값은 점 뒤에 이름을 써서 꺼내요. 대괄호로 꺼낼 때는 today['temp'] 처럼 이름을 따옴표로 감싸요.",
    see: ['property-access', 'object-literal'],
  },
  {
    id: 'js-1-06', lv: 1, topic: 'async',
    q: 'show 는 언제 불릴까요?',
    code: `function show() {
  console.log('기차가 출발해요');
}
setTimeout(show, 2000);`,
    pick: ['2초 뒤에 한 번', '2초마다 계속', '2000초 뒤에 한 번', '바로 한 번, 2초 뒤에 또 한 번'],
    why: '둘째 값은 밀리초 단위라서 2000 은 2초예요. setTimeout 은 한 번만 부르고, 되풀이하려면 setInterval 을 써요.',
    see: ['set-timeout', 'set-interval', 'clear-timeout'],
  },
  {
    id: 'js-1-07', lv: 1, topic: 'dom',
    q: '이 요소를 JS 로 찾는 코드로 맞는 것은 무엇일까요?',
    code: '<p id="out">0</p>',
    codeLang: 'html',
    pick: ["document.querySelector('#out')", "document.querySelector('out')", "document.querySelector('.out')", "document.getElementById('#out')"],
    why: 'querySelector 는 CSS 선택자를 받아서 id 앞에 # 을 붙여요. getElementById 는 # 없이 id 만 적어요.',
    see: ['query-selector', 'get-element-by-id', 'css:sel-id'],
  },
  {
    id: 'js-1-08', lv: 1, topic: 'web',
    q: '브라우저에 글과 확인 단추가 있는 작은 알림 창을 띄우는 코드는 무엇일까요?',
    pick: ["alert('안녕')", "console.log('안녕')", "print('안녕')", "popup('안녕')"],
    why: 'alert 는 알림 창을 띄우고, 창을 닫을 때까지 코드가 기다려요. console.log 는 화면이 아니라 콘솔에 찍어요.',
    see: ['alert', 'console-log', 'window'],
  },
  {
    id: 'js-1-09', lv: 1, topic: 'syntax', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `let temp = 18;
temp = temp + 3;
console.log(temp);`,
    pick: ['21', '18', '183', '3'],
    why: '= 는 오른쪽을 먼저 계산해서 왼쪽 이름에 넣어요. 18 에 3 을 더한 21 이 temp 에 다시 들어가요.',
    see: ['let', 'op-assign', 'op-arithmetic'],
  },
  {
    id: 'js-1-10', lv: 1, topic: 'array', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `const packList = ['우산', '지도'];
packList.push('모자');
console.log(packList.length);`,
    pick: ['3', '2', '모자', '4'],
    why: 'push 는 배열 끝에 값을 하나 더해요. 둘이던 배열이 셋이 되어서 length 는 3 이에요.',
    see: ['array-push', 'array-length', 'array-literal'],
  },
  {
    id: 'js-1-11', lv: 1, topic: 'dom',
    q: '찾아 둔 문단 out 의 글자를 화면에서 ‘맑음’ 으로 바꾸는 코드는 무엇일까요?',
    code: `const out = document.querySelector('#out');`,
    pick: ["out.textContent = '맑음';", "out.value = '맑음';", "out = '맑음';", "out.text('맑음');"],
    why: 'textContent 는 요소 안의 글자예요. 값을 넣으면 화면의 글자가 바뀌어요. value 는 입력 칸에 적힌 값을 읽고 쓸 때 써요.',
    see: ['text-content', 'query-selector', 'input-value'],
  },
  {
    id: 'js-1-12', lv: 1, topic: 'func', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `function toWon(cost) {
  return cost + '원';
}
const label = toWon(5000);
console.log(label);`,
    pick: ['5000원', '5000', 'cost원', 'undefined'],
    why: '부를 때 넣은 5000 이 cost 에 들어가요. return 이 돌려준 값이 label 에 담겨서 5000원이 찍혀요.',
    see: ['return', 'function', 'parameters'],
  },

  // ─── 2 기초 ───
  {
    id: 'js-2-01', lv: 2, topic: 'syntax', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `const a = 5;
console.log(a == '5', a === '5');`,
    pick: ['true false', 'true true', 'false false', 'false true'],
    why: "== 는 형을 맞춘 뒤 견줘서 '5' 를 숫자 5 로 보고 참이에요. === 는 형까지 같아야 해서 숫자와 문자열은 거짓이에요.",
    see: ['op-equality', 'op-compare', 'type-conversion'],
  },
  {
    id: 'js-2-02', lv: 2, topic: 'func', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `function label(city, weather = '맑음') {
  return \`\${city} \${weather}\`;
}
console.log(label('부산'));`,
    pick: ['부산 맑음', '부산 undefined', '${city} ${weather}', '오류가 나요'],
    why: "weather 를 넣지 않아서 기본값 '맑음' 이 들어가요. 템플릿 리터럴의 ${ } 자리에는 그 값이 들어가요.",
    see: ['default-parameters', 'template-literal', 'return'],
  },
  {
    id: 'js-2-03', lv: 2, topic: 'value',
    q: "평균 기온 avg 를 소수 둘째 자리까지 나타낸 문자열 '5.47' 로 만드는 코드는 무엇일까요?",
    code: 'const avg = 5.4666;',
    pick: ['avg.toFixed(2)', 'Math.round(avg, 2)', 'avg.toPrecision(2)', 'parseFloat(avg, 2)'],
    why: 'toFixed(2) 는 소수 둘째 자리까지 반올림한 문자열을 돌려줘요. Math.round 는 정수 5 를, toPrecision(2) 는 유효 숫자 두 개인 5.5 를 돌려줘요.',
    see: ['to-fixed', 'math-round', 'number-convert'],
  },
  {
    id: 'js-2-04', lv: 2, topic: 'array',
    q: '제주의 날씨 객체 하나를 꺼내려고 해요. 맞는 코드는 무엇일까요?',
    code: `const cities = [
  { city: '서울', weather: '맑음' },
  { city: '제주', weather: '비' },
];`,
    pick: ["cities.find((c) => c.city === '제주')", "cities.filter((c) => c.city === '제주')", "cities.indexOf('제주')", "cities.includes('제주')"],
    why: 'find 는 조건에 맞는 첫 값 하나를 돌려줘요. filter 는 맞는 것을 모은 배열을 돌려줘서 객체가 아니라 배열이 나와요.',
    see: ['array-find', 'array-filter', 'array-index-of', 'array-includes'],
  },
  {
    id: 'js-2-05', lv: 2, topic: 'object', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `const today = { city: '서울', temp: 3 };
console.log(Object.keys(today));`,
    pick: ["['city', 'temp']", "['서울', 3]", "[['city', '서울'], ['temp', 3]]", '2'],
    why: 'Object.keys 는 객체의 키(이름)만 모아 배열로 돌려줘요. 값만 모으려면 Object.values, 짝으로 모으려면 Object.entries 를 써요.',
    see: ['object-keys', 'object-values', 'object-entries'],
  },
  {
    id: 'js-2-06', lv: 2, topic: 'async',
    q: '1초마다 도는 tick 을 멈추고 싶어요. 무엇을 써야 할까요?',
    code: `function tick() {
  console.log('똑딱');
}
const id = setInterval(tick, 1000);`,
    pick: ['clearInterval(id)', 'clearInterval(tick)', 'tick = null', 'setInterval(tick, 0)'],
    why: 'setInterval 이 돌려준 번호를 clearInterval 에 넣어야 멈춰요. 함수를 넣거나 함수 이름을 비워도 이미 걸어 둔 반복은 멈추지 않아요.',
    see: ['set-interval', 'clear-timeout', 'set-timeout'],
  },
  {
    id: 'js-2-07', lv: 2, topic: 'dom',
    q: '단추를 누를 때마다 on 클래스를 붙였다 뗐다 하려고 해요. 빈칸에 맞는 것은 무엇일까요?',
    code: `const btn = document.querySelector('#btn');
btn.addEventListener('click', () => {
  ____;
});`,
    pick: ["btn.classList.toggle('on')", "btn.classList.add('on')", "btn.className = 'on'", 'btn.style.on = true'],
    why: 'classList.toggle 은 클래스가 없으면 붙이고 있으면 떼요. add 는 붙이기만 하고, className 에 넣으면 다른 클래스까지 덮어써요.',
    see: ['class-list', 'event-click', 'add-event-listener'],
  },
  {
    id: 'js-2-08', lv: 2, topic: 'web',
    q: 'v 에 든 값은 무엇일까요?',
    code: `localStorage.setItem('temp', 3);
const v = localStorage.getItem('temp');`,
    pick: ["문자열 '3'", '숫자 3', 'undefined', 'null'],
    why: 'localStorage 는 값을 모두 문자열로 바꿔 담아요. 숫자로 쓰려면 Number(v) 로 바꾸고, 객체는 JSON.stringify 로 바꿔 담아요.',
    see: ['local-storage', 'json-stringify', 'number-convert'],
  },
  {
    id: 'js-2-09', lv: 2, topic: 'object', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `const trip = { city: '제주' };
trip.days = 3;
console.log(trip.days, trip.cost);`,
    pick: ['3 undefined', '3 null', 'undefined undefined', '3 0'],
    why: '없는 이름에 값을 넣으면 새 속성이 생겨요. 없는 속성을 읽으면 오류가 아니라 undefined 가 나와요.',
    see: ['property-access', 'object-literal', 'undefined'],
  },
  {
    id: 'js-2-10', lv: 2, topic: 'syntax', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `const temp = 12;
const label = temp >= 20 ? '따뜻해요' : '쌀쌀해요';
console.log(label);`,
    pick: ['쌀쌀해요', '따뜻해요', 'false', 'undefined'],
    why: '조건 ? 참일 때 값 : 거짓일 때 값 꼴이에요. 12 는 20 이상이 아니라서 콜론 뒤의 값이 label 에 들어가요.',
    see: ['op-ternary', 'if', 'op-compare'],
  },
  {
    id: 'js-2-11', lv: 2, topic: 'value',
    q: "title 에 '여행' 이 들어 있는지를 참, 거짓으로 알려 주는 코드는 무엇일까요?",
    code: `const title = '제주 여행 기록';`,
    pick: ["title.includes('여행')", "title.indexOf('여행')", "title.contains('여행')", "title.has('여행')"],
    why: 'includes 는 들어 있으면 true, 없으면 false 를 돌려줘요. indexOf 는 참, 거짓이 아니라 찾은 자리 번호를 돌려주고, 없으면 -1 이에요.',
    see: ['string-includes', 'string-index-of', 'array-includes'],
  },
  {
    id: 'js-2-12', lv: 2, topic: 'dom',
    q: '새로 만든 li 를 목록의 맨 끝에 보이게 하려고 해요. 빈칸에 맞는 것은 무엇일까요?',
    code: `const list = document.querySelector('ul');
const li = document.createElement('li');
li.textContent = '모자';
____;`,
    pick: ['list.append(li)', 'li.append(list)', 'list.push(li)', 'list.textContent = li'],
    why: 'append 는 점 앞의 요소 안 맨 끝에 붙여요. 만들기만 한 요소는 문서에 붙이기 전까지 보이지 않아요. push 는 배열의 메서드예요.',
    see: ['append', 'create-element', 'array-push'],
  },

  // ─── 3 중급 ───
  {
    id: 'js-3-01', lv: 3, topic: 'syntax',
    q: 'today 의 city 를 place 라는 변수로 꺼내는 코드는 무엇일까요?',
    code: `const today = { city: '서울', temp: 3 };`,
    pick: ['const { city: place } = today;', 'const { place: city } = today;', 'const { place } = today.city;', 'const [place] = today;'],
    why: '{ 키: 새 이름 } 꼴로 써요. 콜론 왼쪽이 객체에 있는 키, 오른쪽이 새로 만들 변수예요.',
    see: ['destructuring-object', 'destructuring-array', 'property-access'],
  },
  {
    id: 'js-3-02', lv: 3, topic: 'func', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `function makeCounter() {
  let count = 0;
  return () => {
    count = count + 1;
    return count;
  };
}
const a = makeCounter();
const b = makeCounter();
a();
a();
console.log(a(), b());`,
    pick: ['3 1', '3 4', '1 1', '2 1'],
    why: '안쪽 함수는 만들어질 때의 count 를 기억해요. makeCounter 를 부를 때마다 새 count 가 생겨서 a 와 b 는 따로 세요.',
    see: ['closure', 'scope', 'arrow-function'],
  },
  {
    id: 'js-3-03', lv: 3, topic: 'value',
    q: "모든 '-' 를 '/' 로 바꿔 '2026/12/10' 을 만들려고 해요. 맞는 코드는 무엇일까요?",
    code: `const day = '2026-12-10';`,
    pick: ["day.replaceAll('-', '/')", "day.replace('-', '/')", "day.replace(/-/, '/')", "day.split('-').join()"],
    why: 'replace 에 문자열이나 g 플래그가 없는 정규식을 주면 처음 하나만 바꿔요. join() 은 넣는 값이 없으면 쉼표로 이어요.',
    see: ['string-replace-all', 'string-replace', 'regex-flags', 'array-join'],
  },
  {
    id: 'js-3-04', lv: 3, topic: 'array',
    q: '가장 높은 기온을 구하는 코드는 무엇일까요?',
    code: 'const temps = [3, 9, 12, -2, 5];',
    pick: ['Math.max(...temps)', 'Math.max(temps)', 'temps.max()', 'Math.max([...temps])'],
    why: '펼치기(...)는 배열을 낱낱의 값으로 풀어 넣어요. Math.max 에 값이 여럿 든 배열을 통째로 주면 숫자로 바꾸지 못해 NaN 이 나와요.',
    see: ['op-spread', 'math-max', 'op-rest'],
  },
  {
    id: 'js-3-05', lv: 3, topic: 'object', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `const seoul = {
  city: '서울',
  hello() {
    return this.city + '에 왔어요';
  },
};
const busan = { city: '부산', hello: seoul.hello };
console.log(busan.hello());`,
    pick: ['부산에 왔어요', '서울에 왔어요', 'undefined에 왔어요', '오류가 나요'],
    why: 'this 는 함수를 만든 곳이 아니라 부르는 모습으로 정해져요. busan.hello() 로 불렀으니 this 는 점 앞의 busan 이에요.',
    see: ['this', 'method', 'bind', 'call-apply'],
  },
  {
    id: 'js-3-06', lv: 3, topic: 'async',
    q: 'fetch 로 받은 JSON 을 객체로 쓰려고 해요. 빈칸에 맞는 것은 무엇일까요?',
    code: `async function load() {
  const res = await fetch('data:application/json,{"city":"제주","temp":12}');
  const data = ____;
  console.log(data.city);
}
load();`,
    pick: ['await res.json()', 'res.json()', 'JSON.parse(res)', 'res.body'],
    why: 'res.json() 은 본문을 다 읽은 뒤에 풀리는 프로미스를 돌려줘요. 그래서 await 로 기다려야 객체를 받아요.',
    see: ['response-json', 'fetch', 'await', 'async-function'],
  },
  {
    id: 'js-3-07', lv: 3, topic: 'dom',
    q: 'ul 하나에만 리스너를 걸고, 눌린 li 를 알아내려고 해요. li 안에는 span 도 있어요. 빈칸에 맞는 것은 무엇일까요?',
    code: `const list = document.querySelector('ul');
list.addEventListener('click', (e) => {
  const item = ____;
  if (item) console.log(item.textContent);
});`,
    pick: ["e.target.closest('li')", 'e.currentTarget', 'this', "list.querySelector('li')"],
    why: "e.target 은 실제로 눌린 요소라서 span 일 수 있어요. closest('li') 는 거기서 위로 올라가며 가장 가까운 li 를 찾아요.",
    see: ['event-delegation', 'event-target', 'closest', 'event-bubbling'],
  },
  {
    id: 'js-3-08', lv: 3, topic: 'web',
    q: '<script type="module"> 로 넣은 코드에 대해 맞는 것은 무엇일까요?',
    pick: ['맨 바깥에 만든 변수도 window 의 속성이 되지 않아요', 'HTML 을 읽다가 만난 자리에서 바로 돌아요', '엄격 모드가 아니라서 선언 없이 값을 넣어도 돼요', '같은 파일을 두 곳에서 import 하면 두 번 돌아요'],
    why: '모듈은 파일마다 스코프가 따로라서 맨 바깥 변수도 그 안에만 있어요. 또 늘 엄격 모드이고, 문서를 다 읽은 뒤에 한 번만 돌아요.',
    see: ['module-script', 'import', 'export', 'strict-mode'],
  },
  {
    id: 'js-3-09', lv: 3, topic: 'array', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `const temps = [10, 9, 1, 25];
temps.sort();
console.log(temps);`,
    pick: ['[1, 10, 25, 9]', '[1, 9, 10, 25]', '[25, 10, 9, 1]', '[10, 9, 1, 25]'],
    why: "견주는 함수를 넣지 않으면 값을 문자열로 바꿔 견줘서 '10' 과 '25' 가 '9' 보다 앞에 와요. 숫자 차례로 놓으려면 sort((a, b) => a - b) 를 써요.",
    see: ['array-sort', 'array-to-sorted', 'type-conversion'],
  },
  {
    id: 'js-3-10', lv: 3, topic: 'syntax', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `const trip = { city: '제주', temp: 0 };
console.log(trip.temp || '모름', trip.temp ?? '모름');`,
    pick: ['모름 0', '0 0', '모름 모름', '0 모름'],
    why: '|| 는 왼쪽이 0 이나 빈 문자열 같은 거짓 같은 값이면 오른쪽으로 넘어가요. ?? 는 왼쪽이 null 이나 undefined 일 때만 넘어가서 0 을 그대로 써요.',
    see: ['op-nullish', 'op-logical', 'truthy-falsy'],
  },
  {
    id: 'js-3-11', lv: 3, topic: 'async',
    q: 'getWeather 는 프로미스를 돌려줘요. 두 결과를 배열 하나로 한 번에 받으려고 해요. 빈칸에 맞는 것은 무엇일까요?',
    code: `async function load() {
  const seoul = getWeather('서울');
  const jeju = getWeather('제주');
  const both = ____;
  console.log(both);
}`,
    pick: ['await Promise.all([seoul, jeju])', 'await [seoul, jeju]', 'await Promise.race([seoul, jeju])', 'await (seoul + jeju)'],
    why: 'Promise.all 은 모두 끝나면 결과를 넣은 차례대로 배열에 담아 줘요. 배열에 await 를 붙이면 안의 프로미스는 기다리지 않고, race 는 먼저 끝난 하나만 줘요.',
    see: ['promise-all', 'promise-race', 'await', 'destructuring-array'],
  },
  {
    id: 'js-3-12', lv: 3, topic: 'dom',
    q: '폼을 보내도 브라우저가 페이지를 옮기지 않게 하고, 여기서 직접 처리하려고 해요. 빈칸에 맞는 것은 무엇일까요?',
    code: `const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
  ____;
  console.log('여기서 직접 처리해요');
});`,
    pick: ['e.preventDefault()', 'e.stopPropagation()', 'return false', 'e.target.reset()'],
    why: 'preventDefault 는 브라우저가 원래 하던 일(폼 보내기)을 막아요. stopPropagation 은 이벤트가 위로 퍼지는 것만 막고, addEventListener 의 리스너에서는 return false 가 통하지 않아요.',
    see: ['prevent-default', 'event-submit', 'stop-propagation'],
  },

  // ─── 4 고급 ───
  {
    id: 'js-4-01', lv: 4, topic: 'syntax',
    q: '이 코드를 돌리면 어떻게 될까요?',
    code: `console.log(a);
console.log(b);
var a = 1;
let b = 2;`,
    pick: ['undefined 를 찍은 뒤 ReferenceError 가 나요', '1 과 2 를 찍어요', 'undefined 를 두 번 찍어요', '첫 줄에서 바로 ReferenceError 가 나요'],
    why: 'var 는 선언이 끌어올려지며 undefined 로 시작해요. let 도 끌어올려지지만 선언한 줄 전까지는 TDZ 라서 읽으면 ReferenceError 가 나요.',
    see: ['hoisting', 'var', 'let', 'scope'],
  },
  {
    id: 'js-4-02', lv: 4, topic: 'func',
    q: 'Object.keys(a) 는 빈 배열인데 a.start() 는 돌아가요. start 는 어디에 있을까요?',
    code: `class Trip {
  start() {
    return '출발해요';
  }
}
const a = new Trip();`,
    pick: ['Trip.prototype 에 있어요', 'a 를 만들 때 a 안에 복사돼요', 'Trip 함수 자체의 속성으로 있어요', '전역 객체 window 에 있어요'],
    why: '클래스의 메서드는 Trip.prototype 에 한 벌만 있어요. a 에 없는 속성은 프로토타입 사슬을 따라 올라가며 찾아요.',
    see: ['prototype', 'class', 'new', 'object-has-own'],
  },
  {
    id: 'js-4-03', lv: 4, topic: 'value',
    q: "x 가 진짜 NaN 일 때만 참이고, 'abc' 같은 문자열에는 거짓이어야 해요. 맞는 것은 무엇일까요?",
    pick: ['Number.isNaN(x)', 'isNaN(x)', 'x === NaN', "typeof x === 'NaN'"],
    why: "전역 isNaN 은 값을 먼저 숫자로 바꿔서 'abc' 에도 참을 줘요. NaN 은 자기 자신과도 같지 않아서 === 로는 찾을 수 없어요.",
    see: ['number-is-nan', 'number-convert', 'type-conversion'],
  },
  {
    id: 'js-4-04', lv: 4, topic: 'array', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `console.log(['10', '10', '10'].map(parseInt));`,
    pick: ['[10, NaN, 2]', '[10, 10, 10]', '[NaN, NaN, NaN]', '[10, NaN, NaN]'],
    why: 'map 은 값과 함께 인덱스도 넘겨서 parseInt 의 둘째 인수(진법)로 들어가요. 0 은 10진법으로 보고, 1 은 없는 진법이라 NaN, 2 는 2진법이라 2 예요.',
    see: ['array-map', 'parse-int', 'callback'],
  },
  {
    id: 'js-4-05', lv: 4, topic: 'object', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `const a = { city: '제주', packList: ['우산'] };
const b = { ...a };
b.city = '부산';
b.packList.push('모자');
console.log(a.city, a.packList);`,
    pick: ["제주 ['우산', '모자']", "제주 ['우산']", "부산 ['우산', '모자']", "부산 ['우산']"],
    why: '펼치기는 맨 위 한 겹만 복사해요. city 는 따로 바뀌지만 packList 는 같은 배열을 가리켜서 b 에서 넣은 값이 a 에도 보여요.',
    see: ['op-spread', 'object-reference', 'structured-clone', 'array-copy'],
  },
  {
    id: 'js-4-06', lv: 4, topic: 'async', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `let order = '';
setTimeout(() => { order += 'A'; }, 0);
Promise.resolve().then(() => { order += 'B'; });
(async () => {
  order += 'C';
  await null;
  order += 'D';
})();
order += 'E';
setTimeout(() => console.log(order), 0);`,
    pick: ['CEBDA', 'CEABD', 'ECBDA', 'CEDBA'],
    why: 'async 함수도 첫 await 전까지는 바로 돌아서 동기 코드 C 와 E 가 먼저예요. 그다음 마이크로태스크 B 와 D 가 넣은 차례대로 돌고, 타이머 A 는 그 뒤예요.',
    see: ['event-loop', 'microtask', 'promise-then', 'await'],
  },
  {
    id: 'js-4-07', lv: 4, topic: 'dom',
    q: '처음 문서의 ul 안에 li.item 이 두 개 있어요. 이 코드를 돌린 뒤 a.length 와 b.length 는 얼마일까요?',
    code: `const a = document.getElementsByClassName('item');
const b = document.querySelectorAll('.item');
const li = document.createElement('li');
li.className = 'item';
document.querySelector('ul').append(li);`,
    pick: ['a 는 3, b 는 2', 'a 는 2, b 는 3', '둘 다 3', '둘 다 2'],
    why: 'getElementsByClassName 은 문서가 바뀌면 따라 바뀌는 살아 있는 목록이에요. querySelectorAll 은 부른 때의 모습을 담아 둔 목록이라 그대로예요.',
    see: ['node-list', 'query-selector-all', 'create-element', 'append'],
  },
  {
    id: 'js-4-08', lv: 4, topic: 'web',
    q: "탭 하나에서 localStorage.setItem('theme', 'dark') 로 값을 바꿨어요. storage 이벤트는 어디에서 일어날까요?",
    pick: ['같은 출처를 연 다른 탭이나 창에서만', '값을 바꾼 그 탭에서만', '값을 바꾼 탭과 다른 탭 모두에서', '어디에서도 일어나지 않아요'],
    why: 'storage 이벤트는 다른 탭과 값을 맞추라고 있는 것이라, 값을 바꾼 문서에서는 일어나지 않아요. 같은 탭 안에 알리려면 이벤트를 직접 만들어 보내요.',
    see: ['local-storage', 'session-storage', 'custom-event'],
  },
  {
    id: 'js-4-09', lv: 4, topic: 'func', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `const fns = [];
for (var i = 0; i < 3; i++) {
  fns.push(() => i);
}
console.log(fns.map((fn) => fn()));`,
    pick: ['[3, 3, 3]', '[0, 1, 2]', '[2, 2, 2]', '[undefined, undefined, undefined]'],
    why: 'var 로 만든 i 는 반복 전체에 하나뿐이라 세 함수가 같은 i 를 봐요. 반복이 끝난 뒤의 i 는 3 이에요. let 은 돌 때마다 새 i 를 만들어서 0, 1, 2 가 돼요.',
    see: ['closure', 'var', 'let', 'scope'],
  },
  {
    id: 'js-4-10', lv: 4, topic: 'value', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `console.log(0.1 + 0.2 === 0.3, 0.1 + 0.2);`,
    pick: ['false 0.30000000000000004', 'true 0.3', 'false 0.3', 'true 0.30000000000000004'],
    why: '숫자는 2진 부동소수점이라 0.1 과 0.2 를 딱 맞게 담지 못해요. 그 작은 차이가 더할 때 드러나요. 견줄 때는 차이가 아주 작은지를 보거나 정수로 바꿔 계산해요.',
    see: ['floating-point', 'number-epsilon', 'to-fixed'],
  },
  {
    id: 'js-4-11', lv: 4, topic: 'object', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `const visits = {};
visits[1] = '서울';
visits['1'] = '부산';
console.log(Object.keys(visits).length, visits[1]);`,
    pick: ['1 부산', '2 서울', '2 부산', '1 서울'],
    why: "객체의 키는 문자열이나 심볼이라서 숫자 1 은 '1' 로 바뀌어요. 두 줄이 같은 속성에 값을 넣은 셈이에요. 숫자와 문자열 키를 따로 두려면 Map 을 써요.",
    see: ['map-vs-object', 'property-access', 'map'],
  },
  {
    id: 'js-4-12', lv: 4, topic: 'async', run: true,
    q: '콘솔에 무엇이 찍힐까요?',
    code: `const order = [];
async function visit(city) {
  await null;
  order.push(city);
}
['서울', '부산'].forEach(async (city) => {
  await visit(city);
});
order.push('끝');
console.log(order.join(' '));`,
    pick: ['끝', '서울 부산 끝', '끝 서울 부산', '서울 끝 부산'],
    why: 'forEach 는 콜백이 돌려준 프로미스를 기다리지 않아요. 도시가 담기기 전에 다음 줄로 넘어가서 끝만 들어 있어요. 차례로 기다리려면 for...of 안에서 await 를 써요.',
    see: ['async-in-loops', 'array-for-each', 'await', 'for-of'],
  },
] satisfies Quiz[]

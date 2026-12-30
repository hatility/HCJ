// 흐름, 함수, 클래스, 모듈
import type { JsEntry } from '../../types'

export default [
  // ─── 흐름 ───
  {
    id: 'if', name: 'if · else', ko: '조건에 따라 가르기', cat: 'flow', lv: 1, kind: 'syntax',
    easy: '조건이 맞으면 if 안의 코드를, 맞지 않으면 else 안의 코드를 실행해요. else if 로 조건을 여러 개 이어 붙일 수 있어요.',
    pro: '괄호 안의 식은 불리언으로 바뀌어 판단돼요. 0, 빈 문자열, null, undefined, NaN 같은 값은 거짓으로 봐요. else if 는 따로 있는 문법이 아니라 else 뒤에 if 문을 하나 더 둔 것이에요. 그래서 위에서부터 처음 맞는 한 곳만 실행돼요.',
    tips: ['견줄 때는 === 를 써요. if (a = 1) 처럼 = 하나만 쓰면 값을 넣어 버리고 늘 참이 돼요.', '한 줄짜리라도 { } 로 감싸 두면 나중에 줄을 더할 때 실수가 없어요.', 'else if 가 길어지면 먼저 걸러서 일찍 return 하는 꼴이 읽기 쉬워요.'],
    code: `function advise(temp) {
  if (temp >= 25) {
    console.log(temp, '반팔이 좋아요');
  } else if (temp >= 10) {
    console.log(temp, '얇은 겉옷을 챙겨요');
  } else {
    console.log(temp, '두꺼운 외투를 입어요');
  }
}

advise(28);
advise(18);
advise(-3);`,
    see: ['switch', 'op-ternary', 'truthy-falsy', 'op-compare', 'op-logical', 'op-equality', 'idea-early-return'],
    kw: '조건 조건문 만약 분기 아니면 이프 엘스 조건 걸기',
    mdn: 'Web/JavaScript/Reference/Statements/if...else',
    tok: ['if', 'else'],
  },
  {
    id: 'switch', name: 'switch', ko: '값에 따라 여러 갈래로', cat: 'flow', lv: 2, kind: 'syntax',
    easy: '값 하나를 여러 경우(case)와 견줘서, 같은 경우의 코드를 실행해요. 맞는 것이 없으면 default 로 가요.',
    pro: "case 와는 === 로 엄격하게 견줘서 '1' 과 1 을 다르게 봐요. 맞는 case 에서 시작해 break 를 만날 때까지 아래 case 로 계속 내려가요(fall-through). 여러 case 가 같은 코드를 나눠 쓸 때 이 성질을 일부러 써요. switch 전체가 블록 하나라서 case 마다 let 을 쓰려면 { } 로 감싸요.",
    tips: ['break 를 빠뜨리면 아래 case 의 코드까지 이어서 실행돼요.', 'case 에는 값을 적어요. 범위로 가를 때는 if 가 맞아요.', '함수 안에서는 case 에서 바로 return 하면 break 를 따로 쓰지 않아도 돼요.'],
    code: `function pack(weather) {
  switch (weather) {
    case '비':
    case '눈':
      console.log(weather, '우산을 챙겨요');
      break;
    case '맑음':
      console.log(weather, '모자를 챙겨요');
      break;
    default:
      console.log(weather, '물병만 챙겨요');
  }
}

pack('비');
pack('맑음');
pack('흐림');`,
    see: ['if', 'break', 'op-equality', 'op-ternary', 'object-literal'],
    kw: '스위치 케이스 분기 경우의 수 폴스루 여러 조건',
    mdn: 'Web/JavaScript/Reference/Statements/switch',
    tok: ['switch', 'case', 'default'],
  },
  {
    id: 'for', name: 'for', ko: '정한 만큼 되풀이', cat: 'flow', lv: 1, kind: 'syntax',
    easy: '같은 일을 여러 번 되풀이해요. 시작 값, 계속할 조건, 한 번 돌 때마다 바꿀 것을 괄호 안에 차례로 적어요.',
    pro: 'for (초기식; 조건식; 증감식) 꼴이에요. 조건식이 참인 동안 몸통을 실행하고, 한 번 돌 때마다 끝에 증감식을 실행해요. 초기식에서 let 으로 만든 변수는 돌 때마다 새로 생겨서, 콜백이 그 회차의 값을 기억해요. 세 칸 모두 비울 수 있지만 조건을 비우면 break 를 만날 때까지 끝나지 않아요.',
    tips: ['배열을 처음부터 끝까지 돌 때는 for...of 가 짧고 실수가 적어요.', 'i <= arr.length 처럼 = 를 붙이면 한 번 더 돌아서 없는 칸(undefined)을 읽어요.', '증감식을 빠뜨리거나 거꾸로 적으면 끝나지 않는 반복이 돼요.'],
    code: `for (let i = 1; i <= 3; i++) {
  console.log(i + '일째 여행');
}

const cities = ['서울', '부산', '제주'];
for (let i = 0; i < cities.length; i++) {
  console.log(i, cities[i]);
}

for (let i = 10; i > 0; i -= 4) {
  console.log(i);
}`,
    see: ['for-of', 'while', 'break', 'continue', 'array-for-each', 'op-increment'],
    kw: '반복 반복문 반복 루프 loop 되풀이 횟수 포문 반복하기 구구단',
    mdn: 'Web/JavaScript/Reference/Statements/for',
    tok: ['for'],
  },
  {
    id: 'for-of', name: 'for...of', ko: '하나씩 꺼내 되풀이', cat: 'flow', lv: 1, kind: 'syntax',
    easy: '배열이나 문자열에 든 값을 앞에서부터 하나씩 꺼내 되풀이해요. 몇 번째인지 셀 필요가 없어요.',
    pro: '반복 가능한 객체(이터러블)의 값을 차례로 꺼내요. 배열, 문자열, Map, Set, NodeList, arguments 가 해당하고, 보통 객체에 쓰면 TypeError 가 나요. 문자열은 코드 포인트 단위로 돌아서 UTF-16 두 칸을 차지하는 이모지도 한 글자로 꺼내요. forEach 와 달리 break, continue 를 쓸 수 있고, async 함수 안에서는 await 로 하나씩 기다릴 수 있어요.',
    tips: ['객체는 Object.entries(obj) 로 바꿔서 돌려요.', '몇 번째인지도 알고 싶으면 for (const [i, v] of arr.entries()) 로 써요.', '값은 of, 키는 in 이에요. for...in 과 헷갈리지 않게 해요.'],
    code: `const cities = ['서울', '부산', '제주'];

for (const city of cities) {
  console.log(city);
}

for (const letter of '강릉') {
  console.log(letter);
}

for (const [i, city] of cities.entries()) {
  console.log(i + 1, city);
}`,
    see: ['for-in', 'for', 'array-for-each', 'array-entries', 'iterator', 'object-entries'],
    kw: '포오브 배열 돌기 순회 이터러블 iterable 하나씩',
    mdn: 'Web/JavaScript/Reference/Statements/for...of',
    tok: ['of'],
  },
  {
    id: 'for-in', name: 'for...in', ko: '객체의 키를 하나씩', cat: 'flow', lv: 2, kind: 'syntax',
    easy: '객체에 든 속성의 이름(키)을 하나씩 꺼내 되풀이해요. 값은 obj[key] 로 읽어요.',
    pro: '열거할 수 있는 문자열 키를 돌고, 프로토타입에서 상속한 속성까지 꺼내요. 배열에 쓰면 인덱스가 숫자가 아닌 문자열로 나오고, 배열에 따로 더한 속성까지 섞여 나와요. 그래서 배열은 for...of 를, 객체는 Object.keys 나 Object.entries 를 많이 써요.',
    tips: ["배열에는 쓰지 않아요. 키가 '0', '1' 같은 문자열이라 더하면 글자가 이어 붙어요.", '상속한 속성을 거르려면 Object.hasOwn(obj, key) 로 확인해요.'],
    code: `const weather = { city: '제주', sky: '맑음', temp: 18 };

for (const key in weather) {
  console.log(key, weather[key]);
}

const cities = ['서울', '부산'];
for (const i in cities) {
  console.log(i + 1, typeof i);
}`,
    see: ['for-of', 'object-keys', 'object-entries', 'object-has-own', 'prototype', 'op-in', 'property-enumerable', 'property-order'],
    kw: '포인 키 속성 이름 돌기 순회 객체 반복 열거',
    mdn: 'Web/JavaScript/Reference/Statements/for...in',
    tok: ['in'],
  },
  {
    id: 'while', name: 'while', ko: '조건이 참인 동안 되풀이', cat: 'flow', lv: 1, kind: 'syntax',
    easy: '조건이 맞는 동안 같은 일을 계속 되풀이해요. 몇 번 돌지 미리 모를 때 써요.',
    pro: '몸통을 실행하기 전에 조건식을 먼저 확인해서, 처음부터 거짓이면 한 번도 돌지 않아요. 몸통 안에서 조건에 쓰인 값이 바뀌지 않으면 끝나지 않는 반복이 되고 탭이 멈춰요. 끝낼 때를 조건 하나로 적기 어려우면 break 로 빠져나와요.',
    tips: ['조건에 쓰는 변수를 몸통 안에서 꼭 바꿔요.', '적어도 한 번은 돌아야 하면 do...while 을 써요.', '횟수가 정해져 있으면 for 가 읽기 쉬워요.'],
    code: `let budget = 100000;
let days = 0;

while (budget >= 30000) {
  budget -= 30000;
  days++;
  console.log(days + '일째, 남은 경비 ' + budget + '원');
}

console.log(days + '일 동안 여행할 수 있어요');`,
    see: ['do-while', 'for', 'break', 'continue', 'make-collatz'],
    kw: '와일 반복문 루프 조건 반복 될 때까지',
    mdn: 'Web/JavaScript/Reference/Statements/while',
    tok: ['while'],
  },
  {
    id: 'do-while', name: 'do...while', ko: '먼저 하고 확인하는 반복', cat: 'flow', lv: 2, kind: 'syntax',
    easy: '먼저 한 번 실행한 뒤에 조건을 확인하고, 조건이 맞으면 다시 되풀이해요. 그래서 적어도 한 번은 꼭 실행돼요.',
    pro: '몸통을 실행한 다음에 조건식을 확인해요. 그래서 조건이 처음부터 거짓이어도 몸통은 한 번 실행돼요. 몸통 안에서 continue 를 만나면 남은 줄을 건너뛰고 조건 확인으로 가요. 먼저 해 봐야 끝낼지 알 수 있는 일에 맞아요.',
    tips: ['조건이 처음부터 거짓이어도 한 번은 돌아요. 이것이 while 과 다른 점이에요.', 'continue 앞에서 조건에 쓰는 값을 바꿔 두지 않으면 끝나지 않을 수 있어요.'],
    code: `let count = 0;
do {
  count++;
  console.log(count + '번째 날씨 확인');
} while (count < 3);

let left = 0;
while (left > 0) {
  console.log('while:', left);
  left--;
}
do {
  console.log('do...while:', left);
  left--;
} while (left > 0);`,
    see: ['while', 'for', 'break', 'continue'],
    kw: '두 와일 적어도 한 번 반복 루프 먼저 실행',
    mdn: 'Web/JavaScript/Reference/Statements/do...while',
    tok: ['do'],
  },
  {
    id: 'break', name: 'break', ko: '반복 멈추고 빠져나가기', cat: 'flow', lv: 2, kind: 'syntax',
    easy: '반복문이나 switch 를 그 자리에서 끝내고 빠져나가요. 찾던 것을 찾아서 더 돌 필요가 없을 때 써요.',
    pro: '가장 가까운 반복문(for, while, do...while, for...of, for...in)이나 switch 를 끝내요. 반복문 앞에 이름표(label)를 붙이고 break 이름표 로 쓰면 바깥 반복까지 한 번에 빠져나가요. forEach 의 콜백 안은 반복문이 아니라서 break 를 쓰면 SyntaxError 가 나요.',
    tips: ['forEach 는 중간에 멈출 수 없어요. 멈춰야 하면 for...of 나 some, find 를 써요.', '겹친 반복에서 break 는 안쪽 반복 하나만 끝내요.', 'switch 안의 break 는 switch 만 끝내고, 바깥 반복은 계속 돌아요.'],
    code: `const cities = ['서울', '부산', '제주', '강릉'];

for (const city of cities) {
  if (city === '제주') {
    console.log('제주를 찾았어요');
    break;
  }
  console.log(city, '확인');
}

outer: for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    if (j === 2) break outer;
    console.log(i, j);
  }
}`,
    see: ['continue', 'for', 'switch', 'for-of', 'array-some', 'array-find'],
    kw: '브레이크 멈추기 중단 빠져나오기 탈출 레이블 반복 끝내기',
    mdn: 'Web/JavaScript/Reference/Statements/break',
  },
  {
    id: 'continue', name: 'continue', ko: '이번 차례 건너뛰기', cat: 'flow', lv: 2, kind: 'syntax',
    easy: '반복 중에 이번 차례의 남은 코드를 건너뛰고 다음 차례로 넘어가요. 반복을 끝내지는 않아요.',
    pro: 'for 에서는 증감식으로, while 과 do...while 에서는 조건 확인으로 바로 넘어가요. 이름표(label)를 붙이면 바깥 반복의 다음 차례로 넘어갈 수 있어요. 반복문 안에서만 쓸 수 있어서, 둘레에 반복문 없이 switch 안에 쓰면 SyntaxError 가 나요.',
    tips: ['while 에서는 continue 앞에서 조건에 쓰는 값을 바꿔요. 아니면 같은 차례를 끝없이 되풀이해요.', 'forEach 의 콜백 안에서는 continue 대신 return 을 쓰면 그 차례만 끝나요.', 'continue 가 많아지면 filter 로 먼저 거르는 편이 읽기 쉬워요.'],
    code: `const cities = ['서울', '부산', '제주', '강릉'];
const rainy = ['부산', '강릉'];

for (const city of cities) {
  if (rainy.includes(city)) continue;
  console.log(city, '일정에 넣어요');
}

for (let i = 1; i <= 6; i++) {
  if (i % 2 === 0) continue;
  console.log(i);
}`,
    see: ['break', 'for', 'while', 'array-filter', 'array-for-each', 'msg-continue-outside'],
    kw: '컨티뉴 건너뛰기 넘기기 스킵 skip 다음 회차',
    mdn: 'Web/JavaScript/Reference/Statements/continue',
  },
  {
    id: 'try-catch', name: 'try · catch · finally', ko: '오류 잡아 다루기', cat: 'flow', lv: 2, kind: 'syntax',
    easy: 'try 안에서 오류가 나도 멈추지 않고 catch 로 넘어가 다룰 수 있어요. finally 안의 코드는 오류가 나든 안 나든 마지막에 꼭 실행돼요.',
    pro: 'try 에서 던져진 값이 catch 의 변수로 들어와요. finally 는 try 나 catch 에서 return 으로 빠져나가도 실행되고, finally 에서 return 하면 앞의 return 값을 덮어써요. 같은 흐름에서 난 오류만 잡아서, setTimeout 콜백 안의 오류나 await 하지 않은 프로미스의 거부는 잡지 못해요. 쓰지 않으면 catch (err) 의 (err) 는 빼도 돼요.',
    tips: ['오류를 잡고 아무것도 하지 않으면 문제를 숨겨요. 적어도 console.error 로 남겨요.', 'JSON.parse 처럼 실패할 수 있는 곳만 좁게 감싸요.', 'async 함수에서는 await 를 try 안에 두어야 거부된 프로미스가 잡혀요.'],
    code: `function readWeather(text) {
  try {
    const data = JSON.parse(text);
    console.log('날씨:', data.sky);
    return '성공';
  } catch (err) {
    console.log('잘못된 자료예요:', err.name);
    return '실패';
  } finally {
    console.log('읽기 끝');
  }
}

console.log(readWeather('{"sky":"맑음"}'));
console.log(readWeather('맑음 18도'));`,
    see: ['throw', 'error-object', 'error-types', 'custom-error', 'json-parse', 'async-function', 'msg-try-without-catch', 'idea-error-handling'],
    kw: '예외 처리 에러 잡기 오류 처리 exception 트라이 캐치 파이널리',
    mdn: 'Web/JavaScript/Reference/Statements/try...catch',
    tok: ['try', 'catch', 'finally'],
  },
  {
    id: 'throw', name: 'throw', ko: '오류 일으키기', cat: 'flow', lv: 2, kind: 'syntax',
    easy: '일부러 오류를 일으켜서 하던 일을 멈춰요. 잘못된 값이 들어왔을 때 알리려고 써요.',
    pro: '던진 값은 가장 가까운 catch 로 가요. 받아 줄 catch 가 없으면 잡히지 않은 오류로 콘솔에 나오고 그 스크립트가 멈춰요. 어떤 값이든 던질 수 있지만, Error 객체를 던져야 message 와 어디서 났는지 알려 주는 stack 이 남아요. throw 와 던질 값 사이에서 줄을 바꾸면 SyntaxError 가 나요.',
    tips: ["throw '오류' 처럼 문자열을 던지지 말고 new Error('오류') 를 던져요.", '오류 종류를 나누려면 TypeError, RangeError 를 쓰거나 Error 를 이어받아 만들어요.', 'async 함수 안에서 던지면 그 함수가 돌려준 프로미스가 거부돼요.'],
    code: `function planTrip(days) {
  if (!Number.isInteger(days) || days < 1) {
    throw new RangeError('여행 날수는 1 이상의 정수여야 해요');
  }
  return days + '일 여행을 짰어요';
}

console.log(planTrip(3));

try {
  planTrip(0);
} catch (err) {
  console.log(err.name);
  console.log(err.message);
}`,
    see: ['try-catch', 'error-object', 'error-types', 'custom-error', 'error-cause'],
    kw: '예외 던지기 에러 발생 오류 내기 스로우 raise',
    mdn: 'Web/JavaScript/Reference/Statements/throw',
  },
  // ─── 함수 ───
  {
    id: 'function', name: 'function', ko: '이름 붙인 할 일 묶음', cat: 'func', lv: 1, kind: 'syntax',
    easy: '여러 줄의 할 일을 하나로 묶고 이름을 붙여요. 이것을 함수라고 해요. 이름 뒤에 괄호를 붙여 부르면 몇 번이든 다시 쓸 수 있어요.',
    pro: '함수 선언문은 호이스팅되어서 선언한 줄보다 위에서 불러도 돼요. 부를 때마다 새 스코프가 생기고, 자기 this 와 arguments 를 가져요. return 을 만나지 않고 끝나면 undefined 를 돌려줘요. 엄격 모드에서 블록 안에 선언한 함수는 그 블록 안에서만 보여요.',
    tips: ['부를 때는 괄호를 붙여요. 괄호 없이 이름만 쓰면 함수 자체를 가리켜요.', '함수 하나가 한 가지 일만 하게 짜면 고치기 쉬워요.', '이름은 하는 일이 보이게 동사로 지어요: getWeather, showTrip.'],
    code: `console.log(greet('봄'));

function greet(name) {
  return name + '님, 즐거운 여행 되세요';
}

console.log(greet('여름'));
console.log(greet);
console.log(typeof greet);`,
    see: ['function-expression', 'arrow-function', 'return', 'parameters', 'hoisting', 'scope'],
    kw: '함수 펑션 함수 선언 함수 만들기 정의 기능 묶기',
    mdn: 'Web/JavaScript/Reference/Statements/function',
    tok: ['function'],
  },
  {
    id: 'function-expression', name: '함수 표현식', ko: '변수에 담은 함수', cat: 'func', lv: 2, kind: 'syntax',
    easy: '함수를 값처럼 만들어 변수에 담아요. 담은 변수의 이름으로 불러요.',
    pro: '함수를 식 자리에 써서 값으로 만들어요. 선언문과 달리 그 줄에 닿아야 함수가 생겨서, const 로 담았다면 위에서 부를 때 ReferenceError, var 라면 TypeError 가 나요. 이름을 붙인 함수 표현식은 그 이름을 함수 안에서만 쓸 수 있어서 재귀와 오류 추적에 도움이 돼요.',
    tips: ['선언문처럼 위에서 부를 수 없어요. 쓰기 전에 만들어 둬요.', '끝에 세미콜론을 꼭 붙여요. 다음 줄이 괄호로 시작하면 함수를 불러 버릴 수 있어요.', '콜백으로 넘길 때는 더 짧은 화살표 함수를 많이 써요.'],
    code: `try {
  hello();
} catch (err) {
  console.log('아직 없어요:', err.name);
}

const hello = function () {
  console.log('안녕하세요');
};

hello();
console.log(hello.name);`,
    see: ['function', 'arrow-function', 'hoisting', 'iife', 'callback'],
    kw: '익명 함수 함수 리터럴 변수에 함수 넣기 function expression',
    mdn: 'Web/JavaScript/Reference/Operators/function',
  },
  {
    id: 'arrow-function', name: '화살표 함수', ko: '짧게 쓰는 함수', cat: 'func', lv: 1, kind: 'syntax',
    easy: 'function 대신 => 를 써서 함수를 짧게 만들어요. 몸통이 식 하나면 return 을 적지 않아도 그 값을 돌려줘요.',
    pro: '몸통이 식 하나면 그 값을 바로 돌려주고, { } 로 감싸면 return 을 직접 적어야 해요. 자기 this 와 arguments 가 없어서 감싼 곳의 것을 그대로 써요. 그래서 콜백 안에서 바깥 this 를 쓰기 좋지만, 객체의 메서드나 생성자로는 맞지 않고 new 로 부르면 TypeError 가 나요.',
    tips: ["객체를 바로 돌려줄 때는 () => ({ name: '봄' }) 처럼 괄호로 감싸요.", '{ } 를 쓰면 return 을 꼭 적어요. 빼먹으면 undefined 가 나와요.', '객체의 메서드를 화살표 함수로 만들면 this 가 그 객체를 가리키지 않아요.'],
    code: `const double = (n) => n * 2;
console.log(double(4));

const greet = (name) => {
  const text = name + '님, 반가워요';
  return text;
};
console.log(greet('하늘'));

const makeTrip = (city) => ({ city, days: 2 });
console.log(makeTrip('강릉'));

console.log([18, 21, 25].map((temp) => temp + '도'));`,
    see: ['function', 'function-expression', 'this', 'return', 'callback', 'array-map'],
    kw: '=> 애로우 함수 람다 lambda arrow 짧은함수 익명함수',
    mdn: 'Web/JavaScript/Reference/Functions/Arrow_functions',
    tok: ['=>'],
  },
  {
    id: 'return', name: 'return', ko: '값 돌려주고 끝내기', cat: 'func', lv: 1, kind: 'syntax',
    easy: '함수를 끝내고, 값을 부른 곳으로 돌려줘요. 돌려받은 값은 변수에 담거나 바로 쓸 수 있어요.',
    pro: 'return 을 만나면 남은 코드는 실행하지 않고 함수가 끝나요. 값 없이 쓰거나 return 없이 끝나면 undefined 를 돌려줘요. return 바로 뒤에서 줄을 바꾸면 그 자리에 세미콜론이 자동으로 들어가 undefined 를 돌려줘요.',
    tips: ['값은 하나만 돌려줄 수 있어요. 여럿이면 배열이나 객체에 담아요.', 'return 뒤에서 줄을 바꾸지 않아요. 길면 return 뒤에 괄호를 열고 줄을 바꿔요.', 'console.log 는 화면에 보여 줄 뿐이고 값을 돌려주지는 않아요.'],
    code: `function cost(perDay, days) {
  return perDay * days;
}
const total = cost(40000, 3);
console.log(total);

function check(temp) {
  if (temp < 0) return '영하예요';
  return temp + '도예요';
}
console.log(check(-3));
console.log(check(18));

function nothing() {}
console.log(nothing());`,
    see: ['function', 'arrow-function', 'undefined', 'semicolon', 'destructuring-array', 'vs-return-log', 'msg-return-outside'],
    kw: '리턴 반환 반환값 결과 내보내기 함수끝내기',
    mdn: 'Web/JavaScript/Reference/Statements/return',
    tok: ['return'],
  },
  {
    id: 'parameters', name: '매개변수 · 인수', ko: '함수에 넣는 값', cat: 'func', lv: 1, kind: 'idea',
    easy: '함수를 부를 때 괄호 안에 값을 넣어 건넬 수 있어요. 함수는 그 값을 받아 쓸 이름을 미리 정해 둬요.',
    pro: '함수를 만들 때 적는 이름이 매개변수, 부를 때 넣는 실제 값이 인수예요. 인수가 모자라면 남은 매개변수는 undefined 이고, 남는 인수는 버려지지만 나머지 매개변수(...args)로 받을 수 있어요. 객체를 넘기면 같은 객체를 가리켜서, 함수 안에서 속성을 바꾸면 바깥에서도 바뀌어요.',
    tips: ['넣는 값은 이름이 아니라 차례로 짝지어져요.', '넣는 값이 많아지면 객체 하나로 받고 구조 분해로 꺼내면 읽기 쉬워요.', 'arguments 는 화살표 함수에 없어요. 새 코드에서는 ...args 를 써요.'],
    code: `function book(city, nights) {
  console.log(city, nights);
}

book('부산', 2);
book('제주');
book('강릉', 1, '바다 쪽');

function addItem(trip) {
  trip.packList.push('우산');
}
const trip = { city: '전주', packList: ['충전기'] };
addItem(trip);
console.log(trip);`,
    see: ['default-parameters', 'op-rest', 'function', 'destructuring-object', 'object-reference', 'msg-rest-last', 'msg-duplicate-param'],
    kw: '파라미터 인자 argument parameter 넘기기 전달 arguments',
    mdn: 'Glossary/Parameter',
  },
  {
    id: 'default-parameters', name: '기본값 매개변수', ko: '안 넣으면 쓰는 값', cat: 'func', lv: 2, kind: 'syntax',
    easy: '함수를 부를 때 값을 넣지 않으면 대신 쓸 값을 미리 정해 둬요.',
    pro: '인수가 undefined 일 때만 기본값을 써요. null, 0, 빈 문자열은 넣은 값으로 보고 그대로 써요. 기본값 식은 함수를 부를 때마다 새로 계산되어서, [] 를 기본값으로 두면 부를 때마다 새 배열이 생겨요. 앞에 있는 매개변수를 뒤의 기본값에 쓸 수 있어요.',
    tips: ['null 을 넘기면 기본값이 쓰이지 않아요. null 도 막으려면 ?? 를 써요.', '기본값이 있는 매개변수는 뒤쪽에 두어야 부르기 편해요.', 'fn.length 는 기본값이 있는 매개변수 앞까지만 세요.'],
    code: `function book(city, nights = 1) {
  console.log(city, nights);
}

book('서울', 3);
book('부산');
book('제주', undefined);
book('강릉', null);
book('전주', 0);

function pack(item, list = []) {
  list.push(item);
  return list;
}
console.log(pack('우산'));
console.log(pack('지도'));`,
    see: ['parameters', 'op-nullish', 'undefined', 'destructuring-object', 'function'],
    kw: '디폴트 파라미터 기본 인수 생략 옵션 optional',
    mdn: 'Web/JavaScript/Reference/Functions/Default_parameters',
  },
  {
    id: 'callback', name: '콜백', ko: '나중에 불리는 함수', cat: 'func', lv: 2, kind: 'idea',
    easy: '다른 함수에 넘겨서, 그 함수가 알맞은 때에 대신 불러 주는 함수예요. 이렇게 나중에 불리는 함수를 콜백이라고 해요.',
    pro: 'map 이나 sort 처럼 그 자리에서 바로 부르는 동기 콜백과, setTimeout 이나 addEventListener 처럼 나중에 부르는 비동기 콜백이 있어요. 비동기 일을 콜백 안에 콜백으로 이어 가면 들여쓰기가 깊어지는 콜백 지옥이 생겨요. 그래서 지금은 프로미스와 async, await 로 차례를 적어요.',
    tips: ['setTimeout(show(), 1000) 처럼 괄호를 붙이면 넘기기 전에 바로 불려요. 함수 이름만 넘겨요.', '콜백이 어떤 값을 몇 개 받는지는 부르는 쪽이 정해요.', '객체의 메서드를 콜백으로 넘기면 this 를 잃어요. 화살표 함수로 감싸거나 bind 를 써요.'],
    code: `function getWeather(city, done) {
  console.log(city, '날씨를 알아보는 중');
  setTimeout(() => done(city, '맑음'), 1000);
}

getWeather('제주', (city, sky) => {
  console.log(city, sky);
});

const temps = [18, 21];
temps.forEach((temp, i) => {
  console.log(i, temp);
});
console.log('forEach 는 콜백을 바로 다 불러요');`,
    see: ['higher-order', 'arrow-function', 'set-timeout', 'add-event-listener', 'promise', 'array-for-each'],
    kw: 'callback 함수 넘기기 함수 인수 콜백지옥 핸들러',
    mdn: 'Glossary/Callback_function',
  },
  {
    id: 'closure', name: '클로저', ko: '바깥 변수를 기억하는 함수', cat: 'func', lv: 3, kind: 'idea',
    easy: '함수는 자기가 만들어진 곳의 변수를 기억해요. 바깥 함수가 끝난 뒤에도 그 변수를 계속 읽고 바꿀 수 있어요.',
    pro: '함수와 그 함수가 선언된 렉시컬 환경의 묶음이에요. 값이 아니라 변수 자체를 붙잡고 있어서 나중에 바뀐 값을 봐요. 바깥에서 건드릴 수 없는 상태를 만들거나, 이벤트 리스너와 타이머 콜백이 값을 들고 있게 할 때 쓰여요.',
    tips: ['var 로 돈 반복문 안의 콜백은 모두 마지막 값을 봐요. let 을 쓰면 돌 때마다 새 변수가 생겨요.', '큰 자료를 붙잡은 클로저가 살아 있으면 그 자료도 메모리에서 지워지지 않아요.'],
    code: `function makeCounter() {
  let count = 0;
  return () => {
    count = count + 1;
    return count;
  };
}

const a = makeCounter();
console.log(a());
console.log(a());

const b = makeCounter();
console.log(b());`,
    see: ['scope', 'function', 'arrow-function', 'callback', 'iife', 'idea-module-pattern', 'idea-scope-chain'],
    kw: '클로저 렉시컬 스코프 기억 은닉 private',
    mdn: 'Web/JavaScript/Guide/Closures',
  },
  {
    id: 'recursion', name: '재귀', ko: '자기를 부르는 함수', cat: 'func', lv: 3, kind: 'idea',
    easy: '함수가 자기 자신을 다시 불러서, 큰 일을 같은 꼴의 작은 일로 나눠 풀어요. 언제 멈출지 정하는 조건이 꼭 있어야 해요.',
    pro: '부를 때마다 호출 스택에 한 칸씩 쌓이고, 멈춤 조건(기저 사례)에 닿으면 거꾸로 돌아오며 값을 돌려줘요. 멈춤 조건이 없거나 너무 깊으면 스택이 넘쳐 오류가 나요. 크롬과 사파리는 RangeError, 파이어폭스는 InternalError 예요. 폴더나 댓글처럼 안에 같은 꼴이 겹쳐 든 자료를 다룰 때 잘 맞아요.',
    tips: ['멈춤 조건을 먼저 적고, 부를 때마다 그 조건에 가까워지는지 확인해요.', '수천 번 넘게 깊어질 수 있는 일은 반복문으로 바꾸는 편이 안전해요.', '같은 값을 여러 번 계산하는 재귀는 결과를 저장해 두면 훨씬 빨라져요.'],
    code: `function countDown(n) {
  console.log(n);
  if (n > 0) countDown(n - 1);
}
countDown(3);

function total(list) {
  let sum = 0;
  for (const item of list) {
    sum += Array.isArray(item) ? total(item) : item;
  }
  return sum;
}
console.log(total([1, [2, 3], [4, [5]]]));`,
    see: ['make-fractal-tree', 'closure', 'array-flat', 'for-of', 'error-types', 'idea-call-stack', 'make-hanoi', 'make-permutation'],
    kw: '재귀 함수 recursion 자기 호출 호출 스택 스택 오버플로 트리',
    mdn: 'Glossary/Recursion',
  },
  {
    id: 'this', name: 'this', ko: '부른 객체 가리키기', cat: 'func', lv: 2, kind: 'syntax',
    easy: '메서드 안의 this 는 그 메서드를 부른 객체를 가리켜요. 그래서 같은 코드로 자기 객체의 값을 읽을 수 있어요.',
    pro: 'this 는 함수를 만든 곳이 아니라 부르는 방식이 정해요. obj.method() 로 부르면 점 앞의 객체, new 로 부르면 새 객체, call, apply, bind 로는 넘긴 값이에요. 그냥 fn() 으로 부르면 엄격 모드에서는 undefined, 아니면 전역 객체예요. 화살표 함수는 자기 this 가 없어서 감싼 곳의 this 를 그대로 써요.',
    tips: ['메서드를 변수에 담거나 콜백으로 넘기면 점 앞의 객체가 사라져서 this 를 잃어요.', '콜백 안에서 바깥 this 를 쓰려면 화살표 함수를 써요.', 'function 으로 만든 이벤트 리스너 안의 this 는 리스너를 건 요소예요.'],
    code: `const trip = {
  title: '나의 여행 기록',
  cities: ['서울', '부산'],
  show() {
    console.log(this.title);
  },
  list() {
    this.cities.forEach((city) => console.log(this.title, city));
  },
};

trip.show();
trip.list();

const other = { title: '제주 여행', show: trip.show };
other.show();`,
    see: ['bind', 'call-apply', 'arrow-function', 'method', 'class', 'new'],
    kw: '디스 자기 자신 바인딩 컨텍스트 문맥',
    mdn: 'Web/JavaScript/Reference/Operators/this',
    tok: ['this'],
  },
  {
    id: 'bind', name: 'fn.bind()', ko: 'this 를 묶은 새 함수', cat: 'func', lv: 3, kind: 'method',
    easy: '함수 안의 this 를 원하는 객체로 고정한 새 함수를 만들어요. 메서드를 다른 곳에 넘겨도 원래 객체를 잃지 않아요.',
    pro: '원래 함수는 그대로 두고, this 와 앞쪽 인수를 묶은 새 함수(바운드 함수)를 돌려줘요. 묶인 this 는 나중에 call, apply, bind 로도 바뀌지 않지만, new 로 부르면 무시돼요. 화살표 함수는 자기 this 가 없어서 bind 로 this 를 바꿀 수 없어요.',
    tips: ['bind 는 함수를 부르지 않아요. 만든 새 함수를 따로 불러야 해요.', 'bind 는 부를 때마다 새 함수를 만들어요. removeEventListener 로 떼려면 만든 함수를 변수에 담아 둬요.', '요즘은 화살표 함수로 감싸서 this 를 지키는 일이 많아요.'],
    sig: 'fn.bind(thisArg, ...args)', params: [['thisArg', '새 함수 안에서 this 가 될 값'], ['...args', '앞에서부터 미리 채워 둘 인수. 안 줘도 돼요']], ret: 'this 와 인수를 묶은 새 함수',
    code: `const trip = {
  title: '제주 여행',
  invite(name) {
    console.log(name + '님, ' + this.title + '에 함께 가요');
  },
};

const invite = trip.invite.bind(trip);
['봄', '여름'].forEach(invite);

const other = trip.invite.bind({ title: '강릉 여행' });
other('가람');

console.log(invite === trip.invite);
console.log(invite.name);`,
    see: ['this', 'call-apply', 'arrow-function', 'remove-event-listener', 'closure', 'msg-illegal-invocation'],
    kw: '바인드 this고정 묶기 부분 적용 partial 컨텍스트',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Function/bind',
    tok: ['bind'],
  },
  {
    id: 'call-apply', name: 'fn.call() · fn.apply()', ko: 'this 를 정해 부르기', cat: 'func', lv: 3, kind: 'method',
    easy: '함수를 부르면서 그 안의 this 가 될 객체를 직접 정해요. call 은 넣는 값을 하나씩, apply 는 배열 하나로 넘겨요.',
    pro: 'bind 와 달리 그 자리에서 바로 함수를 부르고, 함수가 돌려준 값을 줘요. apply 의 둘째 인수는 배열이나 length 가 있는 유사 배열이면 돼요. 엄격 모드가 아닌 함수에 null 이나 undefined 를 this 로 넘기면 전역 객체로 바뀌어요. 지금은 fn(...arr) 처럼 펼침 문법으로 apply 를 대신하는 일이 많아요.',
    tips: ['call 은 쉼표(comma), apply 는 배열(array)로 외우면 쉬워요.', 'Math.max(...temps) 처럼 펼침 문법을 쓰면 apply 가 필요 없어요.', 'this 가 필요 없는 함수면 첫 인수에 null 을 넘겨요.'],
    sig: 'fn.call(thisArg, a, b) · fn.apply(thisArg, [a, b])', params: [['thisArg', '함수 안에서 this 가 될 값'], ['a, b', 'call 은 넣는 값을 쉼표로 하나씩 적어요'], ['[a, b]', 'apply 는 넣는 값을 배열 하나로 넘겨요']], ret: '함수가 돌려준 값',
    code: `function plan(city, nights) {
  console.log(this.name + ': ' + city + ' ' + nights + '박');
}
const spring = { name: '봄' };
const summer = { name: '여름' };

plan.call(spring, '부산', 2);
plan.apply(summer, ['제주', 3]);

const temps = [18, 25, -3];
console.log(Math.max.apply(null, temps));
console.log(Math.max(...temps));`,
    see: ['bind', 'this', 'op-spread', 'math-max', 'arrow-function'],
    kw: '콜 어플라이 this 지정 호출 함수 부르기 유사 배열',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Function/call',
    tok: ['call', 'apply'],
  },
  {
    id: 'iife', name: '즉시 실행 함수', ko: '만들자마자 바로 실행', cat: 'func', lv: 3, kind: 'idea',
    easy: '함수를 만들자마자 그 자리에서 바로 한 번 실행해요. 안에서 만든 변수는 바깥에서 보이지 않아요.',
    pro: '함수 표현식을 괄호로 감싸고 바로 () 를 붙여 부르는 꼴로, 줄여서 IIFE 라고 해요. let, const 와 모듈이 없던 때에 전역 변수가 섞이지 않게 스코프를 만드는 데 널리 썼어요. 지금은 모듈이 아닌 스크립트에서 await 를 쓰려고 (async () => { … })() 꼴로 쓰기도 해요.',
    tips: ['앞 줄이 세미콜론 없이 끝나면 괄호가 앞 줄의 값을 불러 버려요. 그래서 줄 앞에 ; 을 붙이기도 해요.', '요즘은 모듈과 { } 블록 안의 let, const 로도 스코프를 나눌 수 있어서 덜 써요.'],
    code: `(function () {
  const secret = '깜짝 여행지';
  console.log('바로 실행돼요:', secret);
})();

console.log(typeof secret);

const counter = (() => {
  let count = 0;
  return () => {
    count += 1;
    return count;
  };
})();

console.log(counter());
console.log(counter());`,
    see: ['closure', 'function-expression', 'arrow-function', 'scope', 'async-function'],
    kw: '즉시 호출 함수 표현식 바로 부르기 감싸기 익명 함수 실행',
    mdn: 'Glossary/IIFE',
  },
  {
    id: 'higher-order', name: '고차 함수', ko: '함수를 다루는 함수', cat: 'func', lv: 2, kind: 'idea',
    easy: '함수를 넣는 값으로 받거나, 함수를 만들어 돌려주는 함수예요. map, filter 처럼 자주 쓰는 메서드가 이런 함수예요.',
    pro: 'JS 의 함수는 값처럼 변수에 담고, 넘기고, 돌려줄 수 있는 일급 객체예요. 그래서 할 일은 함수로 받고, 되풀이나 거르기 같은 틀만 맡는 함수를 만들 수 있어요. 함수를 돌려주는 쪽은 클로저로 설정값을 기억하게 해서 비슷한 함수를 찍어 내요.',
    tips: ['map, filter, reduce 를 이어 쓰면 반복문 없이 자료를 다듬을 수 있어요.', '겹겹이 쌓으면 읽기 어려워요. 중간 함수에 이름을 붙여 나눠요.', '넘긴 함수가 어떤 값을 받는지는 부르는 쪽이 정해요. map 은 값, 인덱스, 배열을 넘겨요.'],
    code: `function repeat(times, action) {
  for (let i = 1; i <= times; i++) action(i);
}
repeat(2, (n) => console.log(n + '일째 일정'));

function discount(rate) {
  return (cost) => cost * (1 - rate);
}
const half = discount(0.5);
console.log(half(120000));
console.log([30000, 50000].map(discount(0.1)));`,
    see: ['callback', 'closure', 'array-map', 'array-filter', 'array-reduce', 'arrow-function', 'idea-decorator'],
    kw: '고차함수 higher-order 일급 함수 함수형 프로그래밍 함수 돌려주기',
  },
  {
    id: 'generator', name: 'function*', ko: '멈췄다 이어 가는 함수', cat: 'func', lv: 3, kind: 'syntax',
    easy: 'yield 를 만날 때마다 값을 하나 내주고 멈췄다가, 다음 값을 달라고 하면 멈춘 곳부터 이어서 실행해요.',
    pro: '부르면 본문을 바로 실행하지 않고 제너레이터 객체(이터레이터)를 돌려줘요. next() 를 부를 때마다 다음 yield 까지 실행하고 { value, done } 을 줘요. for...of 와 펼침(...)으로 돌 수 있고, 값을 필요할 때 하나씩 만들어서 끝이 없는 값의 줄도 다룰 수 있어요. return 한 값은 for...of 에 나오지 않아요.',
    tips: ['한 번 끝까지 돈 제너레이터 객체는 다시 돌지 않아요. 함수를 새로 불러 만들어요.', '끝없이 내주는 제너레이터는 for...of 안에서 break 로 멈춰요.', 'async function* 으로 만들면 for await...of 로 돌 수 있어요.'],
    code: `function* forecast() {
  yield '맑음';
  yield '흐림';
  return '끝';
}

const it = forecast();
console.log(it.next());
console.log(it.next());
console.log(it.next());
console.log(it.next());

console.log([...forecast()]);
for (const sky of forecast()) console.log(sky);`,
    see: ['iterator', 'for-of', 'async-iteration', 'op-spread', 'closure', 'yield-star', 'async-generator', 'generator-object'],
    kw: '제너레이터 generator 일드 이터레이터 지연 평가 lazy next',
    mdn: 'Web/JavaScript/Reference/Statements/function*',
    tok: ['yield'],
  },
  // ─── 클래스 ───
  {
    id: 'class', name: 'class', ko: '객체를 찍어 내는 틀', cat: 'class', lv: 2, kind: 'syntax',
    easy: '같은 꼴의 객체를 여러 개 만들 때 쓰는 틀이에요. new 로 이 틀에서 객체를 하나씩 찍어 내요.',
    pro: '클래스도 속은 함수이고, 메서드는 Class.prototype 에 한 번만 들어가 모든 객체가 나눠 써요. 결국 프로토타입 상속을 읽기 쉽게 적는 문법이에요. 함수 선언과 달리 선언한 줄보다 앞에서 쓰면 ReferenceError 가 나고, 본문은 늘 엄격 모드로 돌아요. new 없이 부르면 TypeError 예요.',
    tips: ['클래스 이름은 대문자로 시작해요: Trip, WeatherReport.', '메서드 사이에는 쉼표를 찍지 않아요. 객체 리터럴과 달라요.', '메서드 안에서 다른 속성을 쓸 때는 this. 을 꼭 붙여요.'],
    code: `class Trip {
  constructor(city, days) {
    this.city = city;
    this.days = days;
  }
  label() {
    return this.city + ' ' + this.days + '일';
  }
}

const busan = new Trip('부산', 2);
const jeju = new Trip('제주', 3);
console.log(busan.label());
console.log(jeju.label());
console.log(busan);
console.log(typeof Trip);`,
    see: ['new', 'constructor', 'extends', 'prototype', 'this', 'class-expression', 'mixin', 'new-target'],
    kw: '클래스 설계도 객체 지향 OOP 인스턴스 객체 틀 클래스만들기',
    mdn: 'Web/JavaScript/Reference/Classes',
    tok: ['class'],
  },
  {
    id: 'new', name: 'new', ko: '틀로 새 객체 만들기', cat: 'class', lv: 2, kind: 'syntax',
    easy: '클래스나 생성자 함수로 새 객체를 하나 만들어요. 부를 때마다 서로 다른 새 객체가 생겨요.',
    pro: 'new F() 는 빈 객체를 만들어 그 프로토타입을 F.prototype 으로 잇고, this 를 그 객체로 두고 F 를 실행해요. F 가 객체를 return 하지 않으면 만든 객체를 돌려줘요. 화살표 함수와 메서드 문법으로 만든 함수는 생성자가 아니라서 new 로 부르면 TypeError 가 나요.',
    tips: ['생성자 함수를 new 없이 부르면 this 가 새 객체가 아니어서 엉뚱한 곳에 값이 들어가거나 오류가 나요.', 'Date, Map, Set 처럼 기본으로 있는 것도 new 로 만들어요.', '어느 틀에서 나온 객체인지는 instanceof 로 확인해요.'],
    code: `function Weather(city) {
  this.city = city;
}

const a = new Weather('서울');
const b = new Weather('서울');
console.log(a);
console.log(a === b);
console.log(Object.getPrototypeOf(a) === Weather.prototype);
console.log(a instanceof Weather);

const day = new Date(2026, 0, 1);
console.log(day.getFullYear());`,
    see: ['class', 'constructor', 'prototype', 'op-instanceof', 'this', 'date-new'],
    kw: '뉴 생성 인스턴스 객체 생성 생성자 호출',
    mdn: 'Web/JavaScript/Reference/Operators/new',
    tok: ['new'],
  },
  {
    id: 'constructor', name: 'constructor', ko: '처음 값 정하는 메서드', cat: 'class', lv: 2, kind: 'syntax',
    easy: 'new 로 객체를 만들 때 맨 먼저 한 번 실행되는 메서드예요. 넘겨받은 값으로 객체의 처음 값을 정해요.',
    pro: '클래스마다 하나만 둘 수 있고, 둘이면 SyntaxError 예요. 적지 않으면 빈 constructor 가 있는 것처럼 동작하고, 상속한 클래스에서는 받은 인수를 그대로 부모에게 넘겨요. 객체를 return 하면 만든 객체 대신 그 객체가 나와요. async 나 제너레이터로 만들 수 없어요.',
    tips: ['fetch 처럼 기다려야 하는 일은 constructor 에서 하지 말고 따로 메서드로 빼요.', '처음 값만 정할 거라면 클래스 필드(count = 0;)로 적어도 돼요.', '넘겨받을 값이 많으면 객체 하나로 받아 구조 분해하면 차례를 헷갈리지 않아요.'],
    code: `class Trip {
  constructor(city, days = 1) {
    this.city = city;
    this.days = days;
    console.log(city, '여행을 만들었어요');
  }
}

const first = new Trip('강릉', 2);
const second = new Trip('전주');
console.log(first);
console.log(second);

class Empty {}
console.log(new Empty());`,
    see: ['class', 'new', 'super', 'extends', 'this', 'default-parameters'],
    kw: '생성자 컨스트럭터 초기화 인스턴스 만들 때 처음 실행',
    mdn: 'Web/JavaScript/Reference/Classes/constructor',
    tok: ['constructor'],
  },
  {
    id: 'extends', name: 'extends', ko: '다른 틀 물려받기', cat: 'class', lv: 2, kind: 'syntax',
    easy: '다른 클래스의 속성과 메서드를 물려받아 새 클래스를 만들어요. 물려받은 것에 필요한 것만 더하거나 바꿔요.',
    pro: 'class B extends A 는 B.prototype 의 프로토타입을 A.prototype 으로 이어서, B 의 객체가 A 의 메서드를 찾아 쓰게 해요. static 메서드도 물려받아요. 자식 클래스의 constructor 에서는 this 를 쓰기 전에 super() 를 먼저 불러야 하고, 아니면 ReferenceError 가 나요. Error, Array 같은 기본 객체도 이어받을 수 있어요.',
    tips: ['자식에서 같은 이름의 메서드를 만들면 부모 것을 덮어써요. 부모 것도 쓰려면 super.메서드() 를 불러요.', 'extends 뒤에는 클래스 하나만 적을 수 있어요.', '물려받는 단계가 깊어지면 고치기 어려워요. 한두 단계로 두는 편이 좋아요.'],
    code: `class Weather {
  constructor(city) {
    this.city = city;
  }
  report() {
    return this.city + ' 날씨 알림';
  }
}

class RainyWeather extends Weather {
  constructor(city, item) {
    super(city);
    this.item = item;
  }
}

const rainy = new RainyWeather('부산', '우산');
console.log(rainy.report());
console.log(rainy);
console.log(rainy instanceof Weather);`,
    see: ['class', 'super', 'constructor', 'prototype', 'op-instanceof', 'custom-error', 'idea-composition', 'mixin'],
    kw: '상속 익스텐즈 자식 클래스 부모 클래스 하위 클래스 subclass',
    mdn: 'Web/JavaScript/Reference/Classes/extends',
    tok: ['extends'],
  },
  {
    id: 'super', name: 'super', ko: '부모 클래스 부르기', cat: 'class', lv: 2, kind: 'syntax',
    easy: '물려받은 부모 클래스의 constructor 나 메서드를 불러요. 부모가 하던 일은 그대로 두고 거기에 더하고 싶을 때 써요.',
    pro: 'super(...) 는 부모의 constructor 를 부르고, 자식 constructor 에서 this 를 쓰기 전에 꼭 한 번 불러야 해요. super.method() 는 부모 프로토타입의 메서드를 지금의 this 로 불러요. super 는 메서드를 정의한 자리로 정해져서, 메서드를 다른 객체로 옮겨도 바뀌지 않아요.',
    tips: ['this 를 super() 보다 먼저 쓰면 ReferenceError 가 나요.', '부모 메서드를 덮어쓸 때 super.메서드() 를 부르면 부모의 일을 다시 적지 않아도 돼요.', 'super 는 클래스 본문과 객체 리터럴의 메서드 안에서만 쓸 수 있어요.'],
    code: `class Weather {
  constructor(city) {
    this.city = city;
  }
  report() {
    return this.city + ' 날씨';
  }
}

class Rain extends Weather {
  constructor() {
    super('부산');
  }
  report() {
    return super.report() + ': 우산을 챙겨요';
  }
}

console.log(new Weather('서울').report());
console.log(new Rain().report());`,
    see: ['extends', 'class', 'constructor', 'prototype', 'this', 'msg-super-outside', 'msg-extends-value'],
    kw: '슈퍼 부모 호출 상위 클래스 부모 생성자 오버라이드 override',
    mdn: 'Web/JavaScript/Reference/Operators/super',
    tok: ['super'],
  },
  {
    id: 'static', name: 'static', ko: '클래스 자체에 붙은 것', cat: 'class', lv: 2, kind: 'syntax',
    easy: '객체가 아니라 클래스 자체에 붙는 속성과 메서드를 만들어요. Array.isArray() 나 Date.now() 가 이렇게 클래스에 붙은 메서드예요.',
    pro: 'static 메서드와 필드는 Class.method() 처럼 클래스 이름으로 쓰고, new 로 만든 객체에서는 보이지 않아요. static 메서드 안의 this 는 클래스 자신이에요. 객체를 만드는 다른 방법(팩토리)이나 도우미 함수, 모든 객체가 같이 쓰는 값을 둘 때 써요. 자식 클래스도 물려받아요.',
    tips: ['trip.count 처럼 객체에서 읽으면 undefined 예요. Trip.count 로 읽어요.', 'static 메서드 안의 this 는 클래스라서 객체의 속성은 읽을 수 없어요.', 'static { } 블록에 클래스가 만들어질 때 한 번 실행할 코드를 둘 수 있어요.'],
    code: `class Trip {
  static count = 0;
  constructor(city) {
    this.city = city;
    Trip.count += 1;
  }
  static from(text) {
    return new Trip(text.trim());
  }
}

const a = new Trip('서울');
const b = Trip.from('  부산 ');
console.log(b.city);
console.log(Trip.count);
console.log(a.count);`,
    see: ['class', 'constructor', 'private-fields', 'this', 'array-is-array'],
    kw: '스태틱 정적 메서드 클래스 메서드 정적 필드 팩토리',
    mdn: 'Web/JavaScript/Reference/Classes/static',
    tok: ['static'],
  },
  {
    id: 'private-fields', name: '#비공개 필드', ko: '바깥에서 못 건드리는 값', cat: 'class', lv: 3, kind: 'syntax',
    easy: '이름 앞에 # 을 붙인 속성은 클래스 안에서만 읽고 바꿀 수 있어요. 바깥에서 함부로 값을 바꾸지 못하게 지켜요.',
    pro: '#이름 필드와 #이름() 메서드는 그 클래스 본문 안의 코드만 쓸 수 있어요. 바깥에서 obj.#이름 을 적으면 코드 전체가 실행되지 않는 SyntaxError 예요. Object.keys, JSON.stringify, for...in 에도 나오지 않고, 자식 클래스의 코드에서도 쓸 수 없어요. 클래스 안에서 #이름 in obj 로 그 필드가 있는 객체인지 확인할 수 있어요.',
    tips: ["obj['#spent'] 는 이름이 '#spent' 인 보통 속성이라 비공개 필드와 상관없어요.", '밑줄로 시작하는 _spent 는 약속일 뿐이고 바깥에서 얼마든지 바꿀 수 있어요.', '비공개 필드는 클래스 본문에 먼저 선언해야 써요. 선언하지 않은 #이름 은 SyntaxError 예요.'],
    code: `class TripBudget {
  #spent = 0;

  spend(won) {
    this.#spent += won;
    return this.#spent;
  }
}

const budget = new TripBudget();
budget.spend(30000);
console.log(budget.spend(12000));
console.log(budget);
console.log(budget.spent);
console.log(Object.keys(budget));`,
    see: ['class', 'class-getter', 'closure', 'static', 'object-keys', 'private-methods', 'idea-encapsulation'],
    kw: '프라이빗 private 비공개 숨기기 은닉 캡슐화 해시 샵',
    since: 2021,
    mdn: 'Web/JavaScript/Reference/Classes/Private_elements#private_fields',
  },
  {
    id: 'class-getter', name: 'get · set (클래스)', ko: '읽고 쓸 때 도는 메서드', cat: 'class', lv: 3, kind: 'syntax',
    easy: '속성처럼 읽고 쓰지만 실제로는 메서드가 실행돼요. 읽을 때 값을 계산하거나, 넣을 때 맞는 값인지 확인할 수 있어요.',
    pro: 'get 이름() 은 obj.이름 을 읽을 때, set 이름(값) 은 obj.이름 = 값 을 할 때 불려요. 프로토타입에 놓이는 접근자 속성이라 Object.keys 나 JSON.stringify 에 나오지 않아요. set 이 없는 속성에 값을 넣으면 엄격 모드에서는 TypeError, 아니면 조용히 무시돼요.',
    tips: ['set temp(v) { this.temp = v } 처럼 같은 이름에 넣으면 자기를 끝없이 불러요. #temp 같은 다른 이름에 담아요.', '읽을 때마다 무거운 계산을 하면 느려져요. get 에는 가벼운 계산만 둬요.', '객체 리터럴에서도 같은 get, set 문법을 쓸 수 있어요.'],
    code: `class Weather {
  #temp = 0;
  get temp() { return this.#temp; }
  set temp(value) {
    if (typeof value !== 'number') console.log('기온은 숫자로 적어요');
    else this.#temp = value;
  }
  get label() { return this.#temp + '도'; }
}

const today = new Weather();
today.temp = 18;
today.temp = '따뜻함';
console.log(today.temp);
console.log(today.label);

today.label = '20도';
console.log(today.label);`,
    see: ['getter-setter', 'private-fields', 'class', 'object-define-property', 'static'],
    kw: '게터 세터 getter setter 접근자 계산된 속성 값 검사',
    mdn: 'Web/JavaScript/Reference/Functions/get',
    tok: ['get', 'set'],
  },
  {
    id: 'prototype', name: '프로토타입', ko: '속성을 물려주는 객체', cat: 'class', lv: 3, kind: 'idea',
    easy: '객체는 저마다 다른 객체 하나를 뒤에 이어 두고, 자기에게 없는 속성은 그 객체에서 찾아요. 이 뒤의 객체를 프로토타입이라고 해요.',
    pro: '속성을 읽을 때 자기에게 없으면 [[Prototype]] 을 따라 null 이 나올 때까지 거슬러 찾아요. 이것을 프로토타입 체인이라고 해요. class 의 메서드도 Class.prototype 에 들어가서 모든 객체가 하나를 나눠 써요. 읽을 때는 체인을 따라가지만, 값을 넣으면 보통 그 객체 자신에 새 속성이 생겨요.',
    tips: ['프로토타입은 Object.getPrototypeOf(obj) 로 봐요. __proto__ 는 옛 방식이에요.', 'Array.prototype 같은 기본 프로토타입에 메서드를 더하지 않아요. 다른 코드와 부딪혀요.', 'Object.create(proto) 로 프로토타입을 정해서 객체를 만들 수 있어요.'],
    code: `class Trip {
  constructor(city) {
    this.city = city;
  }
  start() {
    return this.city + ' 여행 시작';
  }
}
const a = new Trip('서울');
const b = new Trip('부산');

console.log(Object.getPrototypeOf(a) === Trip.prototype);
console.log(a.start === b.start);
console.log(Object.hasOwn(a, 'city'), Object.hasOwn(a, 'start'));
console.log(Object.getPrototypeOf(Trip.prototype) === Object.prototype);`,
    see: ['class', 'extends', 'new', 'object-has-own', 'op-in', 'op-instanceof', 'is-prototype-of', 'object-set-prototype-of'],
    kw: '프로토타입 체인 prototype chain 상속 원형 위임',
    mdn: 'Web/JavaScript/Guide/Inheritance_and_the_prototype_chain',
    tok: ['prototype'],
  },
  // ─── 모듈 (파일이 여러 개 있어야 해서 import() 말고는 여기서 돌리지 않아요) ───
  {
    id: 'import', name: 'import', ko: '다른 파일에서 가져오기', cat: 'module', lv: 2, kind: 'syntax', norun: true,
    easy: '다른 JS 파일이 내보낸 변수나 함수를 가져와 써요. 모듈로 실행되는 파일에서만 쓸 수 있어요.',
    pro: '중괄호 안에 내보낸 이름을 그대로 적고, as 로 다른 이름을 붙일 수 있어요. import 는 파일 맨 바깥에만 쓸 수 있고, 다른 코드보다 먼저 처리돼요. 가져온 이름은 읽기만 되는 살아 있는 연결이라서 값을 넣으면 TypeError 가 나고, 내보낸 쪽에서 값이 바뀌면 같이 바뀌어요. 같은 모듈은 여러 곳에서 가져와도 한 번만 실행돼요.',
    tips: ["브라우저에서는 './math.js' 처럼 ./ 와 .js 까지 적어요.", "'chart' 처럼 ./ 없이 이름만 적으면 번들러나 import map 이 있어야 불러와요.", 'HTML 파일을 더블클릭해 file:// 로 열면 모듈을 불러오지 못할 때가 많아요. 로컬 서버로 열어요.'],
    code: `// math.js
export const UNIT = '원';
export function total(perDay, days) {
  return perDay * days;
}

// main.js
import { total as tripCost, UNIT } from './math.js';
import * as math from './math.js';

console.log(tripCost(40000, 3) + UNIT);
console.log(math.total(25000, 2) + math.UNIT);`,
    see: ['export', 'export-default', 'import-dynamic', 'module-script', 'msg-bare-specifier', 'module-namespace', 'module-cycles', 'msg-no-export'],
    kw: '임포트 모듈 불러오기 ES 모듈 ESM require 파일나누기 가져오기',
    mdn: 'Web/JavaScript/Reference/Statements/import',
    tok: ['import'],
  },
  {
    id: 'export', name: 'export', ko: '다른 파일에 내보내기', cat: 'module', lv: 2, kind: 'syntax', norun: true,
    easy: '이 파일의 변수나 함수를 다른 파일에서 가져다 쓸 수 있게 내보내요. 내보내지 않은 것은 이 파일 안에서만 쓰여요.',
    pro: "선언 앞에 export 를 붙이거나, 아래에서 export { a, b as c } 로 모아서 내보내요. 이렇게 이름을 붙여 내보내는 것(named export)은 한 파일에 몇 개든 둘 수 있어요. export { x } from './other.js' 로 다른 모듈의 것을 다시 내보내 한곳에 모을 수도 있어요.",
    tips: ['내보낸 이름과 가져오는 이름의 글자가 정확히 같아야 해요.', '모듈의 맨 바깥 변수는 전역이 아니에요. 내보내지 않으면 다른 파일에서 보이지 않아요.', 'export 는 if 나 함수 안에 쓸 수 없고 파일 맨 바깥에만 써요.'],
    code: `// math.js
const UNIT = '원';
export function total(perDay, days) {
  return perDay * days + UNIT;
}
function split(won, people) {
  return won / people + UNIT;
}
export { split as share };

// main.js
import { total, share } from './math.js';
console.log(total(40000, 3));
console.log(share(120000, 4));`,
    see: ['import', 'export-default', 'module-script', 'scope'],
    kw: '익스포트 내보내기 모듈 공개 이름 붙여 내보내기',
    mdn: 'Web/JavaScript/Reference/Statements/export',
    tok: ['export'],
  },
  {
    id: 'export-default', name: 'export default', ko: '대표 하나 내보내기', cat: 'module', lv: 2, kind: 'syntax', norun: true,
    easy: '파일에서 대표가 되는 것 하나를 내보내요. 가져오는 쪽은 중괄호 없이 마음에 드는 이름으로 받아요.',
    pro: '모듈마다 하나만 쓸 수 있고, 함수나 클래스, 값 하나를 이름 없이도 내보낼 수 있어요. 가져올 때는 import 이름 from 꼴로 받고, import Trip, { TITLE } from 처럼 이름 붙인 export 와 섞어 받을 수 있어요. export default 바로 뒤에는 let, const, var 선언을 쓸 수 없어요.',
    tips: ['export default const a = 1 은 문법 오류예요. 먼저 만들고 export default a 로 내보내요.', '받는 이름을 마음대로 지을 수 있어서 파일마다 이름이 달라지기 쉬워요. 그래서 이름 붙인 export 만 쓰는 팀도 있어요.', 'import() 로 불러오면 기본으로 내보낸 것은 default 속성에 들어 있어요.'],
    code: `// trip.js
export default class Trip {
  constructor(city) {
    this.city = city;
  }
}
export const TITLE = '나의 여행 기록';

// main.js
import Trip, { TITLE } from './trip.js';
import MyTrip from './trip.js';

console.log(TITLE, new Trip('제주').city);
console.log(Trip === MyTrip);`,
    see: ['export', 'import', 'import-dynamic', 'class'],
    kw: '기본 내보내기 디폴트 익스포트 default export 대표',
    mdn: 'Web/JavaScript/Reference/Statements/export#using_the_default_export',
    tok: ['export'],
  },
  {
    id: 'import-dynamic', name: 'import()', ko: '필요할 때 불러오기', cat: 'module', lv: 3, kind: 'syntax', async: true, module: true, html: '',
    easy: '코드가 돌다가 필요한 때에 다른 모듈을 불러와요. 다 불러오면 그 모듈이 내보낸 것을 담은 객체를 줘요.',
    pro: '모듈 이름공간 객체로 이행하는 프로미스를 돌려주는 문법이에요. 함수가 아니라서 변수에 담을 수 없어요. import 문과 달리 if 나 함수 안 어디서든 쓸 수 있고, 모듈이 아닌 스크립트에서도 돼요. 주소를 실행 중에 만들 수 있어서, 자주 쓰지 않는 기능을 나중에 불러 첫 화면을 가볍게 할 때 써요. 기본으로 내보낸 것은 default 속성에 들어 있어요.',
    tips: ['불러오다 실패하면 프로미스가 거부돼요. try, catch 로 감싸요.', '같은 주소는 여러 번 불러도 한 번만 실행되고 같은 객체를 줘요.', 'const { default: Trip } = await import(주소) 처럼 꺼내서 이름을 붙여요.'],
    sig: 'import(specifier)', params: [['specifier', "불러올 모듈의 주소. './chart.js' 처럼 적어요"]], ret: '모듈이 내보낸 것을 담은 객체를 주는 프로미스',
    code: `// 연습용으로, 파일 대신 코드를 바로 담은 data: 주소를 써요
const code = 'export const temp = 18; export default "맑음";';
const url = \`data:text/javascript,\${code}\`;

console.log('불러오는 중');
const weather = await import(url);
console.log(weather.default, weather.temp);

const again = await import(url);
console.log(again === weather);`,
    see: ['import', 'export-default', 'await', 'top-level-await', 'promise', 'import-json', 'idea-code-splitting'],
    kw: '동적 임포트 다이내믹 지연 로딩 코드 분할 lazy loading',
    mdn: 'Web/JavaScript/Reference/Operators/import',
  },
  {
    id: 'module-script', name: '<script type="module">', ko: '모듈로 스크립트 싣기', cat: 'module', lv: 2, kind: 'syntax', norun: true,
    easy: 'script 태그에 type="module" 을 붙이면 그 JS 를 모듈로 실행해요. 그래야 import 와 export 를 쓸 수 있어요.',
    pro: '모듈은 늘 엄격 모드로 돌고, 맨 바깥 변수도 파일마다 따로라서 전역을 어지럽히지 않아요. defer 를 붙인 것처럼 HTML 을 다 읽은 뒤에 실행되고, 같은 주소의 모듈은 한 번만 실행돼요. 다른 출처의 모듈은 CORS 허락이 있어야 하고, 맨 바깥에서 await 를 쓸 수 있어요.',
    tips: ['onclick 같은 HTML 속성에서는 모듈 안의 함수가 보이지 않아요. addEventListener 로 걸어요.', 'HTML 파일을 file:// 로 열면 모듈을 불러오지 못할 때가 많아요. 로컬 서버로 열어요.', 'defer 는 따로 적지 않아도 돼요. async 를 붙이면 받는 대로 바로 실행해요.'],
    code: `// index.html
// <script type="module" src="./main.js"></script>

// main.js
import { total } from './math.js';

const city = '제주';
console.log(city, total(40000, 3));

const res = await fetch('./weather.json');
console.log(await res.json());`,
    see: ['import', 'export', 'strict-mode', 'top-level-await', 'html:script', 'html:attr-defer'],
    kw: 'ES 모듈 ESM 자바스크립트 모듈 불러오기 script 태그',
    mdn: 'Web/JavaScript/Guide/Modules/Modules_on_the_web#applying_modules_to_your_html',
  },
] satisfies JsEntry[]

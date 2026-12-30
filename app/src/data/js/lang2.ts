// 언어 더 깊이: 기초 문법과 함수 기법, 클래스, 모듈, 객체, 약하게 쥐는 모음
import type { JsEntry } from '../../types'

export default [
  // ─── 기초 문법 ───
  {
    id: 'tagged-template', name: 'tag`템플릿 ${}`', ko: '함수로 엮는 템플릿', cat: 'basic', lv: 3, kind: 'syntax',
    easy: '템플릿 리터럴 앞에 함수 이름을 붙이면, 그 함수가 글자 조각과 끼운 값을 따로 받아 결과를 직접 만들어요. 값을 꾸미거나 걸러서 넣을 때 써요.',
    pro: "tag`a${x}b` 는 tag(['a', 'b'], x) 처럼 불려요. 첫 인수는 글자 조각의 배열이고, 조각은 늘 끼운 값보다 하나 많아요. 이 배열의 raw 속성에는 역슬래시를 풀지 않은 원래 글자가 들어 있어요. 태그 함수는 문자열이 아닌 값도 돌려줄 수 있어요. 같은 자리의 템플릿은 부를 때마다 같은 얼린 배열을 받고, \\u 처럼 틀린 이스케이프는 오류 대신 그 조각이 undefined 가 돼요.",
    tips: ['tag`…` 처럼 함수 이름에 백틱을 바로 붙여요. tag(`…`) 로 쓰면 다 만든 문자열 하나만 넘어가요.', '값으로 시작하거나 끝나는 템플릿은 맨 앞이나 맨 끝 조각이 빈 문자열이에요.', '역슬래시를 그대로 둔 글자가 필요하면 strings.raw 를 읽거나 String.raw 를 써요.'],
    code: `function show(strings, ...values) {
  console.log(strings, values);
}
const city = '제주';
const temp = 18;
show\`\${city} 기온은 \${temp}도예요\`;

function mark(strings, ...values) {
  let out = strings[0];
  values.forEach((value, i) => {
    out += \`[\${value}]\${strings[i + 1]}\`;
  });
  return out;
}
console.log(mark\`\${city} 기온은 \${temp}도예요\`);
console.log(mark\`오늘의 날씨\`);`,
    tok: [],
    see: ['template-literal', 'string-raw', 'op-rest', 'function', 'string-escape', 'array-for-each'],
    kw: '태그드 템플릿 tagged template 태그 함수 템플릿 태그 strings raw 문자열 조각 백틱 앞에 함수',
    mdn: 'Web/JavaScript/Reference/Template_literals#tagged_templates',
  },
  {
    id: 'numeric-separator', name: '1_000_000', ko: '긴 숫자 끊어 쓰기', cat: 'basic', lv: 2, kind: 'syntax',
    easy: '120_000 처럼 숫자 사이에 밑줄(_)을 넣어 자릿수를 끊어 적을 수 있어요. 읽기 쉽게 하는 표시일 뿐이라 값은 120000 과 똑같아요.',
    pro: "코드에 적는 숫자에서 숫자와 숫자 사이에만 _ 를 하나씩 둘 수 있어요. 맨 끝, 소수점과 e 의 바로 옆, 0x 같은 앞붙이 바로 뒤, 두 개 잇기, 맨 앞 0 바로 뒤(0_1)는 SyntaxError 예요. 맨 앞에 붙인 _1 은 숫자가 아니라 변수 이름으로 읽혀요. 16진수, 2진수, 8진수와 BigInt(1_000n)에도 쓸 수 있어요. 문자열을 숫자로 바꿀 때는 밑줄을 숫자로 보지 않아서 Number('1_000') 은 NaN, parseInt('1_000') 은 1 이에요.",
    tips: ['밑줄은 코드를 읽는 사람을 위한 표시라서, 찍거나 문자열로 바꾸면 남지 않아요.', "사용자가 적은 '1_000' 같은 글자는 Number() 로 바꾸면 NaN 이에요. 밑줄은 코드 안에서만 돼요.", '화면에 1,200,000 처럼 쉼표를 넣어 보여 주려면 toLocaleString() 을 써요.'],
    code: `const budget = 1_200_000;
const perDay = 120_000;
console.log(budget, perDay);
console.log(budget === 1200000);
console.log(\`\${budget / perDay}일 동안 쓸 수 있어요\`);

console.log(0.000_001, 0xFF_FF, 0b1010_0001, 1_000n);
console.log(Number('1_000'), parseInt('1_000'));
console.log(\`\${budget.toLocaleString('ko-KR')}원\`);`,
    tok: [],
    see: ['number-type', 'bigint', 'to-locale-string', 'number-convert', 'parse-int', 'to-string-radix', 'number-literals'],
    kw: '숫자 구분자 numeric separator 언더스코어 언더바 밑줄 자릿수 천 단위 큰 숫자 읽기 쉽게',
    mdn: 'Web/JavaScript/Reference/Lexical_grammar#numeric_separators',
  },
  {
    id: 'global-this', name: 'globalThis', ko: '전역 객체 가리키기', cat: 'basic', lv: 3, kind: 'prop',
    easy: '어디서 돌든 그곳의 전역 객체를 가리키는 이름이에요. 브라우저에서는 window 와 같고, 웹 워커나 Node 에서도 같은 이름으로 써요.',
    pro: '전역 객체의 이름은 곳마다 달라서 브라우저 창은 window, 웹 워커는 self, Node 는 global 이었어요. globalThis 는 어디서나 같은 이름으로 그 객체를 줘요. 스크립트 맨 바깥의 var 와 함수 선언은 전역 객체의 속성이 되지만, let, const, class 는 전역에 있어도 속성이 되지 않아요. 모듈의 맨 바깥 변수는 아예 전역이 아니에요.',
    tips: ['브라우저에서만 도는 코드는 window 로 써도 돼요. 워커나 Node 에서도 돌 코드라면 globalThis 를 써요.', '전역 객체에 값을 붙이면 다른 스크립트와 이름이 부딪히기 쉬워요. 꼭 필요할 때만 붙여요.', '엄격 모드에서 그냥 부른 함수의 this 는 undefined 예요. 전역 객체가 필요하면 globalThis 를 써요.'],
    code: `console.log(globalThis === window);

var city = '서울';
let temp = 18;
console.log(globalThis.city, globalThis.temp);

globalThis.unit = '도';
console.log(unit);

console.log(typeof globalThis.setTimeout, typeof globalThis.document);`,
    html: '',
    see: ['window', 'var', 'scope', 'this', 'module-script', 'web-worker'],
    kw: '글로벌 전역 객체 global window self 전역 변수 어디서나 같은 이름',
    mdn: 'Web/JavaScript/Reference/Global_Objects/globalThis',
  },
  // ─── 흐름 ───
  {
    id: 'label', name: 'label:', ko: '문장에 붙이는 이름표', cat: 'flow', lv: 3, kind: 'syntax',
    easy: '반복문 앞에 outer: 처럼 이름표를 붙이면, break outer 나 continue outer 로 겹친 반복의 바깥쪽을 한 번에 멈추거나 넘길 수 있어요.',
    pro: '이름표는 문장 앞에 이름: 꼴로 붙여요. break 이름표 는 그 문장을 끝내서, 반복문이 아닌 { } 블록에도 쓸 수 있어요. continue 이름표 는 이름표가 반복문에 붙어 있을 때만 돼요. 이름표는 그 문장 안에서만 보여서, 콜백 함수 안처럼 함수 경계를 넘어 쓰면 SyntaxError 예요. 변수와 같은 이름을 써도 서로 부딪히지 않아요.',
    tips: ['forEach 의 콜백 안에서는 바깥 이름표로 빠져나갈 수 없어요. for...of 로 바꿔 써요.', '이름표를 자주 쓰게 되면 안쪽 반복을 함수로 빼서 return 하는 편이 읽기 쉬워요.', '블록에 붙인 이름표에 continue 를 쓰면 SyntaxError 예요. 블록은 break 로만 빠져나가요.'],
    code: `const week = {
  서울: ['맑음', '흐림'],
  부산: ['비', '맑음'],
  제주: ['맑음', '맑음'],
};

outer: for (const city in week) {
  for (const sky of week[city]) {
    if (sky === '비') {
      console.log(city, '비 소식이 있어 건너뛰어요');
      continue outer;
    }
  }
  console.log(city, '여행하기 좋아요');
}

check: {
  if (!('강릉' in week)) break check;
  console.log('강릉 날씨도 있어요');
}
console.log('끝');`,
    tok: [],
    see: ['break', 'continue', 'for', 'for-of', 'while', 'return', 'msg-undefined-label'],
    kw: '레이블 라벨 이름표 label break label continue label 바깥 반복 탈출 중첩 반복 겹친 반복 빠져나오기',
    mdn: 'Web/JavaScript/Reference/Statements/label',
  },
  // ─── 함수 ───
  {
    id: 'arguments', name: 'arguments', ko: '넘겨받은 값 모음', cat: 'func', lv: 3, kind: 'syntax', old: true,
    easy: 'function 으로 만든 함수 안에서 arguments 를 쓰면, 부를 때 넘긴 값이 모두 차례대로 들어 있어요. 지금은 ...args 로 받는 나머지 매개변수를 더 많이 써요.',
    pro: '인덱스와 length 가 있지만 진짜 배열이 아닌 유사 배열 객체라서 map 같은 배열 메서드가 없어요. Array.from(arguments) 나 [...arguments] 로 바꿔 써요. length 는 매개변수 개수가 아니라 실제로 넘긴 값의 개수예요. 화살표 함수에는 자기 arguments 가 없어서 감싼 함수의 것을 봐요. 엄격 모드가 아니고 매개변수가 단순하면 arguments[0] 과 첫 매개변수가 이어져서, 한쪽을 바꾸면 다른 쪽도 바뀌어요.',
    tips: ['새 코드에서는 function (...args) 로 받아요. 처음부터 진짜 배열이라 map, filter 를 바로 써요.', '화살표 함수 안의 arguments 는 바깥 함수의 것이에요. 맨 바깥에서 쓰면 ReferenceError 가 나요.', 'arguments.callee 는 엄격 모드에서 TypeError 예요. 자기를 다시 부를 때는 함수 이름을 써요.'],
    code: `function packList() {
  console.log(arguments.length, arguments[0]);
  console.log(Array.isArray(arguments));
  return Array.from(arguments).join(', ');
}
console.log(packList('우산', '충전기', '물병'));

function sum(...costs) {
  return costs.reduce((total, cost) => total + cost, 0);
}
console.log(sum(30000, 12000), sum());

function outer() {
  const inner = () => arguments[0];
  return inner('부산');
}
console.log(outer('서울'));`,
    see: ['op-rest', 'parameters', 'arrow-function', 'array-from', 'function', 'strict-mode', 'array-like'],
    kw: '아규먼트 인자 객체 인수 목록 가변 인자 유사 배열 arguments.length callee 넘긴 값 전부',
    mdn: 'Web/JavaScript/Reference/Functions/arguments',
  },
  {
    id: 'pure-function', name: '순수 함수', ko: '결과만 돌려주는 함수', cat: 'func', lv: 2, kind: 'idea',
    easy: '넣는 값이 같으면 늘 같은 값을 돌려주고, 바깥의 변수나 화면은 건드리지 않는 함수예요. 결과를 미리 알 수 있어서 고치고 시험하기 쉬워요.',
    pro: '두 가지를 지켜요. 결과가 넣는 값에만 달려 있고, 부작용이 없어요. 부작용은 바깥 변수나 넘겨받은 객체를 바꾸기, 화면 고치기, 콘솔 찍기, 요청 보내기 같은 일이에요. Math.random() 이나 Date.now() 에 기대는 함수도 같은 값에 다른 결과를 내서 순수하지 않아요. 순수 함수는 부른 자리를 결과값으로 바꿔도 프로그램이 같아서, 결과를 저장해 다시 쓰거나 따로 시험하기 좋아요.',
    tips: ['넘겨받은 배열이나 객체를 고치지 말고, [...list] 나 { ...obj } 로 새것을 만들어 돌려줘요.', '모든 함수를 순수하게 만들 수는 없어요. 화면 바꾸기와 저장은 한곳에 모으고, 계산은 순수 함수로 빼요.', '같은 값을 넣었는데 결과가 달라지면 바깥 변수나 원본을 바꾸는 곳이 있는지 찾아봐요.'],
    code: `const packed = ['우산'];

function addItemBad(item) {
  packed.push(item);
  return packed.length;
}
console.log(addItemBad('지도'), addItemBad('지도'));
console.log(packed);

function addItem(list, item) {
  return [...list, item];
}
const base = ['우산'];
console.log(addItem(base, '지도'), addItem(base, '지도'));
console.log(base);

const toFahrenheit = (celsius) => celsius * 9 / 5 + 32;
console.log(toFahrenheit(18), toFahrenheit(18));`,
    see: ['function', 'return', 'object-reference', 'memoize', 'array-to-sorted', 'op-spread', 'idea-side-effect', 'idea-immutability'],
    kw: '순수함수 pure function 부작용 side effect 사이드 이펙트 불변 immutable 함수형 프로그래밍 참조 투명성',
  },
  {
    id: 'memoize', name: '메모이제이션', ko: '계산 결과 기억하기', cat: 'func', lv: 3, kind: 'idea',
    easy: '한 번 계산한 결과를 넣은 값과 짝지어 저장해 두고, 같은 값이 다시 오면 계산하지 않고 저장한 결과를 돌려줘요. 같은 일을 되풀이하지 않아 빨라져요.',
    pro: '함수를 감싸서, 넣은 값을 키로 결과를 Map 에 담아 두는 기법이에요. 결과가 넣는 값에만 달린 순수 함수에 써야 맞아요. 키는 Map 처럼 같은 값인지로 견줘서, 객체는 내용이 같아도 다른 객체면 새로 계산해요. 저장한 결과는 지우지 않으면 계속 쌓여 메모리를 차지해요. 비동기 함수라면 결과 대신 프로미스를 저장해 두면 같은 요청이 겹쳐도 한 번만 보내요.',
    tips: ['시간이나 바깥 값에 따라 결과가 바뀌는 함수에 쓰면 낡은 값을 돌려줘요.', '돌려받은 배열이나 객체를 고치면 저장해 둔 값도 바뀌어요. 고칠 때는 사본을 만들어요.', '저장소가 끝없이 커지지 않게 개수를 정해 오래된 것부터 지우거나, 객체 키는 WeakMap 에 담아요.'],
    code: `function memoize(fn) {
  const cache = new Map();
  return (key) => {
    if (!cache.has(key)) cache.set(key, fn(key));
    return cache.get(key);
  };
}

const cities = ['서울', '부산', '제주', '강릉', '전주'];
const search = memoize((text) => {
  console.log('새로 찾기:', text);
  return cities.filter((city) => city.includes(text));
});

console.log(search('주'));
console.log(search('부'));
console.log(search('주'));`,
    tok: ['memoize'],
    see: ['pure-function', 'closure', 'map', 'higher-order', 'recursion', 'weak-map', 'once', 'make-fibonacci'],
    kw: '메모이제이션 메모이즈 memoization memoize 캐시 cache 캐싱 결과 저장 다시 계산 안 하기 성능',
    mdn: 'Glossary/Memoization',
  },
  {
    id: 'debounce', name: '디바운스', ko: '멈추면 한 번만 실행', cat: 'func', lv: 2, kind: 'idea',
    easy: '일이 잇달아 일어나는 동안은 기다리다가, 잠시 잠잠해지면 마지막 한 번만 실행해요. 검색 칸에 글자를 다 적고 손을 멈췄을 때만 검색할 때 써요.',
    pro: '부를 때마다 앞서 걸어 둔 타이머를 clearTimeout 으로 지우고 새로 걸어요. 그래서 정한 시간 동안 다시 불리지 않아야 마지막에 받은 값으로 한 번 실행돼요. 끝에 실행하는 꼴이 기본이고, 처음 한 번은 바로 실행하고 이어지는 것을 무시하는 꼴(leading)도 있어요. 쉬지 않고 계속 불리면 한 번도 실행되지 않으니, 이어지는 동안에도 가끔 실행해야 하면 throttle 을 써요.',
    tips: ['이벤트마다 debounce(fn) 을 새로 부르면 타이머가 따로 생겨서 소용없어요. 한 번 만든 함수를 리스너로 걸어요.', '한글은 글자를 조합하는 동안에도 input 이 일어나요. 디바운스로 모으면 검색을 훨씬 덜 보내요.', '기다리는 시간이 길면 굼떠 보여요. 검색 칸이면 300ms 안팎을 많이 써요.'],
    html: `<label for="search">도시 찾기</label>
<input id="search" placeholder="빠르게 적어 보세요">`,
    code: `function debounce(fn, wait) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}

const cities = ['서울', '부산', '제주', '강릉', '전주'];
const input = document.querySelector('#search');
let typed = 0;

const search = debounce((text) => {
  const found = cities.filter((city) => city.includes(text));
  console.log(\`입력 \${typed}번 만에 검색:\`, found);
  typed = 0;
}, 300);

input.addEventListener('input', () => {
  typed += 1;
  search(input.value);
});`,
    tok: ['debounce'],
    see: ['throttle', 'set-timeout', 'clear-timeout', 'event-input', 'event-composition', 'closure'],
    kw: '디바운스 debounce 디바운싱 입력 지연 검색 자동완성 연속 입력 마지막 한 번 타이머 요청 줄이기',
    mdn: 'Glossary/Debounce',
  },
  {
    id: 'throttle', name: '스로틀', ko: '정한 간격마다 한 번', cat: 'func', lv: 2, kind: 'idea',
    easy: '일이 아무리 자주 일어나도 정한 시간에 한 번까지만 실행해요. 스크롤처럼 1초에 수십 번 일어나는 이벤트에서 할 일을 줄일 때 써요.',
    pro: '마지막으로 실행한 때를 기억해 두고, 정한 간격이 지나기 전에 온 부르기는 건너뛰어요. debounce 는 잠잠해질 때까지 미루지만, throttle 은 이어지는 동안에도 간격마다 실행해요. 간단한 꼴은 마지막 부르기를 놓칠 수 있어서, 끝 값까지 꼭 반영하려면 남은 시간 뒤에 한 번 더 실행하게 만들어요(trailing). 화면 그리기에 맞추려면 requestAnimationFrame 으로 한 장면에 한 번씩 모으기도 해요.',
    tips: ['throttle(fn) 도 한 번만 만들어 리스너로 걸어요. 이벤트마다 새로 만들면 지난 실행 시각을 잊어요.', '요소가 화면에 들어왔는지만 알면 되는 일은 IntersectionObserver 가 더 가볍고 정확해요.', '간격이 길면 화면이 늦게 따라와요. 눈으로 보는 일은 간격을 짧게 잡아요.'],
    html: `<div id="box">
  <p>서울: 맑음, 18도</p>
  <p>부산: 흐림, 21도</p>
  <p>제주: 비, 23도</p>
  <p>강릉: 눈, -3도</p>
  <p>전주: 맑음, 15도</p>
</div>
<p>상자 안을 스크롤해 보세요</p>`,
    css: `#box {
  height: 90px;
  overflow: auto;
  padding: 0 12px;
  border: 2px solid #3451c6;
  border-radius: 8px;
}
#box p {
  margin: 0;
  line-height: 40px;
}`,
    code: `function throttle(fn, wait) {
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last < wait) return;
    last = now;
    fn(...args);
  };
}

const box = document.querySelector('#box');
let events = 0;

const report = throttle(() => {
  const top = Math.round(box.scrollTop);
  console.log(\`scroll \${events}번째에 처리, 위치 \${top}px\`);
}, 300);

box.addEventListener('scroll', () => {
  events += 1;
  report();
});`,
    tok: ['throttle'],
    see: ['debounce', 'event-scroll', 'request-animation-frame', 'intersection-observer', 'date-now', 'closure'],
    kw: '스로틀 throttle 스로틀링 쓰로틀 간격 제한 스크롤 성능 이벤트 줄이기 resize mousemove',
    mdn: 'Glossary/Throttle',
  },
  // ─── 클래스 ───
  {
    id: 'class-fields', name: '클래스 필드', ko: '클래스에 적는 처음 값', cat: 'class', lv: 2, kind: 'syntax',
    easy: '클래스 본문에 이름 = 값; 꼴로 적으면, new 로 만든 객체마다 그 속성이 처음 값을 가지고 생겨요. constructor 에서 this.이름 = 값 을 적지 않아도 돼요.',
    pro: '필드는 객체마다 따로 생기는 자기 속성이라 메서드처럼 프로토타입에 놓이지 않아요. 부모가 없는 클래스는 constructor 본문보다 먼저, 자식 클래스는 super() 가 돌아온 바로 뒤에 위에서부터 차례로 값을 계산해 넣어요. 값 자리의 this 는 만들어지는 객체라서 앞에 적은 필드를 쓸 수 있어요. 대입이 아니라 정의로 넣어서 부모의 세터를 부르지 않아요. 화살표 함수를 담으면 this 가 그 객체로 묶여요.',
    tips: ['필드 값은 객체를 만들 때마다 새로 계산해요. items = [] 는 객체마다 다른 배열이 생겨요.', '필드끼리는 쉼표가 아니라 세미콜론이나 줄바꿈으로 나눠요. 쉼표를 쓰면 SyntaxError 예요.', '부모의 constructor 가 도는 동안에는 자식의 필드가 아직 없어요. 그때 읽으면 undefined 예요.'],
    code: `class Trip {
  city = '서울';
  days = 1;
  items = [];
  label = \`\${this.city} \${this.days}일\`;
  show = () => console.log(this.label);
}

const a = new Trip();
const b = new Trip();
a.items.push('우산');
console.log(a.items, b.items);
console.log(a);

const later = a.show;
later();
console.log(Object.hasOwn(a, 'city'), 'city' in Trip.prototype);`,
    see: ['class', 'constructor', 'private-fields', 'static', 'static-block', 'arrow-function'],
    kw: '클래스 필드 class fields 퍼블릭 필드 public field 인스턴스 속성 처음 값 화살표 함수 필드 this 묶기',
    mdn: 'Web/JavaScript/Reference/Classes/Public_class_fields',
    since: 2022,
  },
  {
    id: 'static-block', name: 'static { }', ko: '클래스 준비 블록', cat: 'class', lv: 3, kind: 'syntax', since: 2023,
    easy: '클래스 본문 안에 static { } 을 쓰면, 클래스가 만들어질 때 그 안의 코드가 딱 한 번 실행돼요. 여러 줄로 준비해야 하는 static 값을 만들 때 써요.',
    pro: '클래스 정의를 읽을 때 static 필드와 함께 적힌 차례대로 실행돼요. 안의 this 는 클래스 자신이고, 클래스 안이라서 #비공개 이름에도 손이 닿아요. 한 클래스에 여러 개 둘 수 있고, 안에서 만든 var 와 let 은 블록 밖으로 새지 않아요. return, await, arguments 는 쓸 수 없어요. 준비하다 실패할 수 있는 일을 try...catch 로 감싸기 좋아요.',
    tips: ['객체를 만들 때가 아니라 클래스를 읽을 때 한 번만 돌아요. 객체마다 할 일은 constructor 에 둬요.', '블록에서 쓰는 static 필드는 블록보다 위에 적어요. 위에서부터 차례로 준비돼요.', '한 줄로 되는 값이면 static 필드로 충분해요. 블록은 여러 줄 계산이나 try...catch 가 필요할 때 써요.'],
    code: `class Weather {
  static cities = ['서울', '부산', '제주'];
  static table;

  static {
    console.log('클래스를 만드는 중이에요');
    this.table = new Map(this.cities.map((city, i) => [city, 18 + i]));
  }

  static of(city) {
    return Weather.table.get(city) ?? '알 수 없음';
  }
}

console.log('클래스를 다 만들었어요');
console.log(Weather.of('부산'), Weather.of('강릉'));
console.log(Weather.table);`,
    tok: ['static'],
    see: ['static', 'class', 'class-fields', 'private-fields', 'try-catch'],
    kw: '정적 초기화 블록 static initialization block 스태틱 블록 클래스 초기화 한 번만 실행 준비 코드',
    mdn: 'Web/JavaScript/Reference/Classes/Static_initialization_blocks',
  },
  {
    id: 'object-create', name: 'Object.create()', ko: '프로토타입 정해 만들기', cat: 'class', lv: 3, kind: 'method',
    easy: '넣은 객체를 프로토타입으로 이어 둔 새 빈 객체를 만들어요. 새 객체에 없는 속성은 그 객체에서 찾아 써요.',
    pro: 'Object.create(proto) 는 [[Prototype]] 이 proto 인 새 객체를 돌려줘요. proto 는 객체나 null 이어야 하고, 아니면 TypeError 예요. null 을 넣으면 toString 같은 물려받는 속성이 하나도 없어서 아무 키나 써도 되는 사전 객체가 돼요. 둘째 인수로 Object.defineProperties 와 같은 꼴의 속성 설명자를 줄 수 있어요. new 와 달리 생성자 함수를 부르지 않고 프로토타입만 이어요.',
    tips: ['둘째 인수로 만든 속성은 writable, enumerable 을 적지 않으면 false 예요. 보통 속성은 만든 뒤에 넣어요.', 'Object.create(null) 객체에는 hasOwnProperty 가 없어요. 키가 있는지는 Object.hasOwn() 으로 물어요.', "프로토타입이 null 인 객체를 '' + obj 처럼 문자열로 바꾸면 TypeError 가 나요."],
    sig: 'Object.create(proto, descriptors)', params: [['proto', '새 객체의 프로토타입이 될 객체나 null'], ['descriptors', '처음부터 정할 속성들의 설명자. 안 줘도 돼요']], ret: '새 객체', mut: false,
    code: `const weatherBase = {
  unit: '도',
  show() {
    return \`\${this.city} \${this.temp}\${this.unit}\`;
  },
};

const seoul = Object.create(weatherBase);
seoul.city = '서울';
seoul.temp = 18;
console.log(seoul.show());
console.log(seoul, seoul.unit);
console.log(Object.getPrototypeOf(seoul) === weatherBase);

const dict = Object.create(null);
dict.toString = '키로 써도 괜찮아요';
console.log(dict.toString, Object.getPrototypeOf(dict));`,
    see: ['prototype', 'get-prototype-of', 'object-define-property', 'object-has-own', 'new', 'class', 'is-prototype-of'],
    kw: '오브젝트 크리에이트 프로토타입 상속 프로토타입 지정 빈 객체 null 프로토타입 사전 객체 dictionary',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/create',
  },
  {
    id: 'get-prototype-of', name: 'Object.getPrototypeOf()', ko: '프로토타입 알아보기', cat: 'class', lv: 3, kind: 'method',
    easy: '객체가 이어 둔 프로토타입, 곧 자기에게 없는 속성을 대신 찾아보는 객체를 돌려줘요. 어떤 틀에서 나온 객체인지 살펴볼 때 써요.',
    pro: "객체의 [[Prototype]] 을 돌려주고, 체인의 끝이면 null 이에요. 옛 __proto__ 대신 쓰는 표준 방법이에요. 원시값을 넣으면 감싼 객체로 바꿔 봐서 Object.getPrototypeOf('서울') 은 String.prototype 이고, null 과 undefined 는 TypeError 예요. 프로토타입을 바꾸는 Object.setPrototypeOf 도 있지만 엔진의 최적화를 깨서 느려질 수 있어요. 처음 만들 때 Object.create 나 extends 로 정하는 편이 나아요.",
    tips: ['obj.prototype 은 함수에만 있는 속성이에요. 보통 객체의 프로토타입은 Object.getPrototypeOf(obj) 로 봐요.', 'instanceof 는 체인 전체를 훑고, getPrototypeOf 는 바로 위 하나만 돌려줘요.', '체인을 끝까지 보려면 null 이 나올 때까지 되풀이해서 불러요.'],
    sig: 'Object.getPrototypeOf(obj)', params: [['obj', '프로토타입을 알아볼 값']], ret: '프로토타입 객체 또는 null', mut: false,
    code: `class Trip {}
class DayTrip extends Trip {}
const plan = new DayTrip();

console.log(Object.getPrototypeOf(plan) === DayTrip.prototype);
console.log(Object.getPrototypeOf(DayTrip.prototype) === Trip.prototype);

let proto = Object.getPrototypeOf(plan);
while (proto) {
  console.log(proto.constructor.name);
  proto = Object.getPrototypeOf(proto);
}

console.log(Object.getPrototypeOf('서울') === String.prototype);
console.log(Object.getPrototypeOf(Object.create(null)));`,
    tok: ['getPrototypeOf', 'setPrototypeOf'],
    see: ['prototype', 'object-create', 'op-instanceof', 'extends', 'class', 'object-has-own', 'is-prototype-of'],
    kw: '프로토타입 가져오기 __proto__ 프로토 setPrototypeOf 프로토타입 체인 확인 상속 확인 부모 찾기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/getPrototypeOf',
  },
  {
    id: 'is-prototype-of', name: 'proto.isPrototypeOf()', ko: '물려주는 객체인지 확인', cat: 'class', lv: 3, kind: 'method',
    easy: '이 객체가 다른 객체에게 속성을 물려주는 쪽인지 물어요. 맞으면 true 를 돌려줘요. Object.create 로 객체끼리 바로 이었을 때 써요.',
    pro: '넣은 객체의 프로토타입을 null 이 나올 때까지 거슬러 올라가며, 부른 객체와 같은 것이 있는지 봐요. 바로 위가 아니어도 true 이고, 자기 자신을 넣으면 false 예요. 객체가 아닌 값을 넣으면 늘 false 예요. instanceof 는 오른쪽 함수의 prototype 속성을 찾고, 이 메서드는 부른 객체 자체를 찾아요. 클래스끼리도 이어져 있어서, DayTrip 이 Trip 을 extends 하면 Trip.isPrototypeOf(DayTrip) 은 true 예요.',
    tips: ['거꾸로 적기 쉬워요. 물려주는 쪽에서 부르고, 물려받는 쪽을 괄호에 넣어요.', '클래스로 만든 객체를 물을 때는 instanceof 가 더 읽기 쉬워요.', 'Object.create(null) 로 만든 객체에는 이 메서드가 없어요. Object.prototype.isPrototypeOf.call(a, b) 로 불러요.'],
    sig: 'proto.isPrototypeOf(obj)', params: [['obj', '물려받는 쪽인지 알아볼 객체']], ret: 'true 나 false', mut: false,
    code: `const weather = { unit: '도' };
const today = Object.create(weather);
const tonight = Object.create(today);

console.log(weather.isPrototypeOf(today));
console.log(weather.isPrototypeOf(tonight));
console.log(today.isPrototypeOf(weather), today.isPrototypeOf(today));

class Trip {}
class DayTrip extends Trip {}
const plan = new DayTrip();

console.log(Trip.prototype.isPrototypeOf(plan), plan instanceof Trip);
console.log(Trip.isPrototypeOf(DayTrip), Trip.isPrototypeOf(plan));`,
    see: ['prototype', 'get-prototype-of', 'object-create', 'op-instanceof', 'extends', 'has-own-property'],
    kw: '이즈프로토타입오브 isPrototypeOf 프로토타입 체인 확인 상속 관계 확인 부모인지 조상인지 물려주는지',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/isPrototypeOf',
  },
  // ─── 모듈 (import-meta · import-json · import-map 은 data: 주소로 실제로 돌려요) ───
  {
    id: 'import-meta', name: 'import.meta', ko: '모듈 자신의 정보', cat: 'module', lv: 3, kind: 'syntax', module: true, html: '',
    easy: '모듈 안에서 import.meta 를 쓰면, 지금 이 모듈 파일에 대한 정보를 담은 객체가 나와요. import.meta.url 은 이 파일의 전체 주소예요.',
    pro: "모듈에서만 쓸 수 있고, 일반 스크립트에서 쓰면 SyntaxError 예요. 브라우저는 url 과 resolve() 를 넣어 줘요. url 이 이 모듈의 주소라서, new URL('./data.json', import.meta.url) 로 페이지가 아니라 이 파일을 기준으로 옆 파일의 주소를 만들어요. import.meta.resolve(이름) 은 import 가 쓸 주소를 import map 까지 따져 문자열로 돌려줘요. 빌드 도구가 env 같은 속성을 더 붙이기도 해요.",
    tips: ["fetch('data.json') 은 페이지 주소를 기준으로 찾아요. 모듈 파일 옆의 파일은 import.meta.url 을 기준으로 주소를 만들어요.", '일반 <script> 에서 쓰면 SyntaxError 예요. type="module" 로 실은 파일에서만 돼요.', 'import.meta.env 같은 속성은 빌드 도구가 채워 주는 것이라, 도구 없이 브라우저에서 열면 없어요.'],
    code: `// 이 실행 창은 코드를 blob: 주소로 실어서, 그 주소가 나와요
console.log(import.meta.url);
console.log(Object.keys(import.meta));

const url = 'data:text/javascript,export default import.meta.url;';
const other = await import(url);
console.log(other.default === url);

try {
  new Function('return import.meta');
} catch (e) {
  console.log(e.name);
}`,
    see: ['import', 'import-dynamic', 'module-script', 'import-map', 'url', 'fetch'],
    kw: '임포트 메타 import.meta.url import.meta.resolve 모듈 주소 지금 파일 경로 dirname __dirname 모듈 정보',
    mdn: 'Web/JavaScript/Reference/Operators/import.meta',
  },
  {
    id: 'import-json', name: "with { type: 'json' }", ko: 'JSON 파일 가져오기', cat: 'module', lv: 3, kind: 'syntax', since: 2025, module: true, html: '',
    easy: "import 문 끝에 with { type: 'json' } 을 붙이면 JSON 파일을 모듈처럼 가져와요. 읽어 온 내용이 바로 객체나 배열로 들어와요.",
    pro: "with 뒤의 { } 를 가져오기 속성(import attributes)이라고 해요. type 을 json 이라고 밝혀야 JS 로 실행하지 않고 JSON 으로 읽어요. 서버는 application/json 같은 JSON 형식으로 보내야 해요. 내용은 기본 내보내기 하나로만 나와서 import data from 꼴로 받아요. 같은 주소는 한 번만 불러와 가져온 곳 모두가 같은 객체를 나눠 써요. 동적으로는 import(주소, { with: { type: 'json' } }) 로 불러요. 옛 assert { type: 'json' } 꼴은 이제는 쓰지 않아요.",
    tips: ["with { type: 'json' } 을 빼먹으면 JSON 을 JS 로 읽으려다 실패해요.", 'import { city } from 꼴로는 꺼낼 수 없어요. 통째로 받은 뒤 구조 분해해요.', '가져온 객체를 고치면 같은 파일을 가져온 모든 곳에서 바뀐 값이 보여요.'],
    code: `// 연습용으로, 파일 대신 JSON 을 바로 담은 data: 주소를 써요
import temps from 'data:application/json,[18,21,23]' with { type: 'json' };

console.log(temps, Array.isArray(temps));
console.log(\`가장 높은 기온: \${Math.max(...temps)}도\`);

const url = 'data:application/json,{"city":"제주","sky":"맑음"}';
const weather = await import(url, { with: { type: 'json' } });
console.log(weather.default.city, weather.default.sky);
console.log(Object.keys(weather));`,
    tok: ['with'],
    see: ['import', 'import-dynamic', 'json-parse', 'fetch', 'response-json', 'module-script'],
    kw: 'JSON 모듈 가져오기 속성 import attributes import assertions assert type json JSON 파일 불러오기 설정 파일',
    mdn: 'Web/JavaScript/Reference/Statements/import/with',
  },
  {
    id: 'export-from', name: 'export … from', ko: '받아서 바로 내보내기', cat: 'module', lv: 3, kind: 'syntax', norun: true,
    easy: '다른 모듈의 것을 이 파일에서 쓰지 않고 그대로 다시 내보내요. 여러 파일의 것을 한 파일에 모아 한 번에 가져오게 할 때 써요.',
    pro: "export { a, b as c } from './x.js' 는 골라서, export * from './x.js' 는 기본 내보내기를 뺀 이름을 모두 다시 내보내요. export * as ns from 은 이름공간 객체 하나로 묶고, export { default as Trip } from 으로 기본 내보내기도 옮겨요. 다시 내보낸 이름은 이 파일 안에서 변수로 생기지 않아요. export * 두 곳에 같은 이름이 있으면 그 이름은 빠지고, 가져오려 하면 SyntaxError 가 나요.",
    tips: ['export * 는 기본 내보내기를 옮기지 않아요. export { default } from 으로 따로 적어요.', '다시 내보낸 것을 이 파일에서도 쓰려면 import 로 따로 가져와야 해요.', '번들러 없이 쓰면 모아 둔 파일을 가져올 때 다시 내보낸 모듈을 모두 불러와요. 꼭 필요한 것만 모아요.'],
    code: `// weather.js
export const sky = '맑음';
export default function temp(city) {
  return city === '제주' ? 18 : 12;
}

// trip.js
export const cities = ['서울', '부산'];

// index.js
export { default as temp, sky } from './weather.js';
export * from './trip.js';
export * as weather from './weather.js';

// main.js
import { temp, sky, cities, weather } from './index.js';
console.log(temp('제주'), sky, cities, weather.sky);`,
    tok: ['export'],
    see: ['export', 'import', 'export-default', 'module-script', 'import-dynamic'],
    kw: '다시 내보내기 재수출 re-export 리익스포트 배럴 파일 barrel index.js 모아 내보내기 export star export * as',
    mdn: 'Web/JavaScript/Reference/Statements/export#re-exporting_aggregating',
  },
  {
    id: 'import-map', name: '<script type="importmap">', ko: '모듈 이름에 주소 잇기', cat: 'module', lv: 3, kind: 'syntax', since: 2023, module: true,
    easy: "HTML 에 import map 을 적어 두면, import 'weather' 처럼 짧은 이름만 적어도 브라우저가 정해 둔 주소에서 모듈을 불러와요.",
    pro: '<script type="importmap"> 안에 JSON 으로 imports 를 적어요. 키는 import 에 적을 이름이고 값은 그 이름이 가리킬 주소예요. utils/ 처럼 / 로 끝나는 키는 그 뒤에 붙는 경로까지 이어 줘요. scopes 를 쓰면 특정 경로의 모듈에서만 다른 주소를 쓰게 할 수 있어요. 주소는 문서 주소를 기준으로 풀어요. 번들러 없이 ./ 가 없는 맨 이름(bare specifier)으로 가져오고 싶을 때 써요.',
    tips: ['import map 은 모듈을 싣는 script 보다 위에 둬요. 늦게 나오면 적용되지 않을 수 있어요.', 'JSON 이라서 키와 값을 큰따옴표로 감싸고, 마지막 쉼표를 붙이지 않아요.', '/ 로 끝나는 키는 값도 / 로 끝나야 해요. 아니면 그 이름으로 시작하는 import 는 불러오지 못해요.'],
    html: `<script type="importmap">
  {
    "imports": {
      "weather": "data:text/javascript,export default '맑음';",
      "utils/": "./js/utils/"
    }
  }
</script>`,
    code: `// 연습용으로, weather 는 파일 대신 코드를 담은 data: 주소에 이어 뒀어요
import sky from 'weather';

console.log('오늘의 날씨:', sky);
console.log(import.meta.resolve('utils/date.js'));

try {
  await import('chart');
} catch (e) {
  console.log(e.name);
}`,
    see: ['module-script', 'import', 'import-meta', 'import-dynamic', 'html:script', 'html:attr-type'],
    kw: '임포트 맵 importmap import maps 모듈 이름 맨 이름 bare specifier 경로 별칭 alias 번들러 없이 모듈 주소',
    mdn: 'Web/HTML/Reference/Elements/script/type/importmap',
  },

  // ─── 객체 ───
  {
    id: 'object-seal', name: 'Object.seal() · Object.preventExtensions()', ko: '속성 더하기 막기', cat: 'object', lv: 3, kind: 'method',
    easy: '객체에 새 속성을 더하지 못하게 막아요. seal 은 지우기까지 막지만, 있던 속성의 값은 그대로 바꿀 수 있어요.',
    pro: 'Object.preventExtensions 는 새 속성 더하기만 막고, 있던 속성은 바꾸고 지울 수 있어요. Object.seal 은 여기에 더해 모든 속성을 설정 금지(configurable: false)로 바꿔서 지우기를 막아요. 열거 여부를 바꾸거나 값 속성을 접근자로 바꾸는 것도 막히지만, writable 을 false 로 바꾸는 것은 돼요. 값까지 막으려면 Object.freeze 를 써요. 셋 다 넣은 객체를 그대로 돌려주고 되돌릴 수 없어요. 막힌 일을 하면 엄격 모드에서는 TypeError 가 나고, 아니면 조용히 무시돼요. Object.isExtensible, Object.isSealed 로 확인해요.',
    tips: ['seal 한 배열에 push 하면 엄격 모드가 아니어도 TypeError 가 나요. 배열 메서드는 막힌 것을 오류로 알려요.', '한 겹만 막아요. 안에 든 객체와 배열에는 여전히 속성을 더할 수 있어요.', '틀이 정해진 설정 객체를 seal 해 두면, 이름을 잘못 적어 새 속성이 생기는 실수를 막아요.'],
    sig: 'Object.seal(obj) · Object.preventExtensions(obj)', params: [['obj', '막을 객체']], ret: '넣은 객체 그대로', mut: true,
    code: `const trip = Object.seal({ city: '서울', days: 2 });
trip.days = 3;
trip.hotel = '바다 호텔';
delete trip.city;
console.log(trip);
console.log(Object.isSealed(trip), Object.isFrozen(trip));

const memo = Object.preventExtensions({ text: '우산 챙기기' });
memo.done = true;
delete memo.text;
console.log(memo, Object.isExtensible(memo));

try {
  Object.seal(['우산']).push('지도');
} catch (e) {
  console.log(e.name);
}`,
    tok: ['seal', 'preventExtensions', 'isSealed', 'isExtensible'],
    see: ['object-freeze', 'object-define-property', 'strict-mode', 'op-delete', 'proxy', 'const', 'object-is-frozen', 'object-is-extensible'],
    kw: '오브젝트 실 seal 봉인 preventExtensions 확장 막기 속성 추가 금지 isSealed isExtensible 얼리기 freeze 차이 불변',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/seal',
  },
  {
    id: 'object-is', name: 'Object.is()', ko: '같은 값인지 정확히 묻기', cat: 'object', lv: 3, kind: 'method',
    easy: '두 값이 정말 같은 값인지 true, false 로 알려 줘요. === 와 거의 같지만, NaN 은 NaN 과 같다고 하고 0 과 -0 은 다르다고 해요.',
    pro: 'SameValue 알고리즘으로 견줘요. === 와 다른 곳은 둘뿐이에요. NaN 끼리는 true, +0 과 -0 은 false 예요. == 처럼 형을 바꾸지 않고, 객체는 같은 객체를 가리킬 때만 true 예요. React 가 상태가 바뀌었는지 볼 때도 이 방식으로 견줘요. 배열의 includes 와 Map, Set 의 키는 NaN 은 같게, 0 과 -0 도 같게 보는 SameValueZero 를 써요. indexOf 는 === 라서 NaN 을 찾지 못해요.',
    tips: ['값이 NaN 인지만 볼 때는 Number.isNaN(x) 가 뜻이 더 잘 보여요.', "-0 은 글자로 바꾸면 '0' 이 돼서 눈으로 가릴 수 없어요. 부호가 중요하면 Object.is(x, -0) 으로 확인해요.", '객체끼리는 같은 객체인지만 봐요. 속이 같은지는 속성을 하나씩 견줘요.'],
    sig: 'Object.is(a, b)', params: [['a', '견줄 첫째 값'], ['b', '견줄 둘째 값']], ret: 'true 나 false', mut: false,
    code: `console.log(Object.is('서울', '서울'), Object.is(18, '18'));
console.log(NaN === NaN, Object.is(NaN, NaN));
console.log(0 === -0, Object.is(0, -0));

// 영하 0.4도를 반올림하면 -0 이 돼요
const temp = Math.round(-0.4);
console.log(temp, Object.is(temp, -0));

const seoul = { city: '서울' };
console.log(Object.is(seoul, seoul), Object.is(seoul, { city: '서울' }));
console.log([NaN].includes(NaN), [NaN].indexOf(NaN));`,
    see: ['op-equality', 'number-is-nan', 'array-includes', 'math-round', 'object-reference', 'set', 'make-deep-equal'],
    kw: '오브젝트 이즈 Object.is 같은 값 SameValue 엔에이엔 NaN 비교 마이너스 영 -0 음의 영 엄격 비교 차이 같음',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/is',
  },
  {
    id: 'object-copy', name: '얕은 복사 · 깊은 복사', ko: '객체 사본 만들기', cat: 'object', lv: 2, kind: 'idea',
    easy: '객체를 따로 고치려면 사본을 만들어요. 얕은 복사는 바깥 한 겹만 새로 만들고, 깊은 복사는 안에 든 객체와 배열까지 모두 새로 만들어요.',
    pro: '{ ...obj } 와 Object.assign({}, obj) 는 얕은 복사예요. 속성 값을 그대로 옮겨서, 값이 객체이면 원본과 같은 객체를 함께 가리켜요. structuredClone(obj) 는 깊은 복사라 안쪽까지 새것이고 Date, Map, Set 도 같은 종류로 살려요. JSON.parse(JSON.stringify(obj)) 도 깊게 복사하지만 Date 는 글자가 되고 undefined 와 함수 속성은 빠져요. 바꿀 곳만 새로 만들고 나머지는 같이 쓰는 꼴(구조 공유)이 가장 가벼워서, 화면 상태를 바꿀 때 많이 써요.',
    tips: ['얕은 사본의 안쪽 배열에 push 하면 원본도 바뀌어요. 바꿀 안쪽 값도 펼쳐서 새로 만들어요.', '깊은 복사는 큰 객체에서 느려요. 바꿀 곳만 새로 만드는 쪽이 대개 충분해요.', '펼치기와 Object.assign 은 프로토타입을 옮기지 않아요. 클래스로 만든 객체를 복사하면 클래스 메서드를 쓸 수 없는 평범한 객체가 돼요.'],
    code: `const trip = {
  city: '제주',
  items: ['우산'],
  start: new Date(2026, 6, 1),
};

const shallow = { ...trip };
const deep = structuredClone(trip);

shallow.city = '부산';
shallow.items.push('선글라스');
console.log(trip.city, trip.items);
console.log(shallow.items === trip.items);
console.log(deep.items, deep.start === trip.start);

const json = JSON.parse(JSON.stringify(trip));
console.log(typeof json.start);

const next = { ...trip, items: [...trip.items, '지도'] };
console.log(next.items, trip.items.length);`,
    see: ['object-reference', 'op-spread', 'object-assign', 'structured-clone', 'json-stringify', 'array-copy', 'object-get-own-property-descriptor'],
    kw: '얕은 복사 깊은 복사 shallow copy deep copy 사본 복제 클론 clone 객체 복사 펼치기 구조 공유 불변 immutable 원본 바뀜',
    mdn: 'Glossary/Shallow_copy',
  },
  {
    id: 'symbol-iterator', name: 'Symbol.iterator', ko: '돌 수 있게 만드는 키', cat: 'object', lv: 3, kind: 'prop',
    easy: '객체에 [Symbol.iterator] 메서드를 달면 for...of 와 ... 로 그 객체를 돌 수 있어요. 내가 만든 객체도 배열처럼 하나씩 꺼내 쓰게 돼요.',
    pro: 'Symbol.iterator 는 잘 알려진 심볼이에요. for...of, 펼치기, 배열 구조 분해, Array.from 은 값에서 이 키의 메서드를 불러 이터레이터를 받아요. 메서드는 next() 가 있는 객체를 돌려줘야 하는데, 제너레이터 메서드 *[Symbol.iterator]() 로 쓰면 가장 짧아요. 부를 때마다 새 이터레이터를 돌려주면 몇 번이든 다시 돌 수 있어요. 배열, 문자열, Map, Set, NodeList 에는 처음부터 있어요. 반복 가능한지는 이 메서드가 함수인지로 알아봐요.',
    tips: ['메서드 이름은 대괄호로 감싸 [Symbol.iterator] 로 적어요. 제너레이터로 쓸 때는 앞에 * 를 붙여요.', '이터레이터 하나를 만들어 두고 늘 그것을 돌려주면 한 번 돈 뒤에는 다시 돌지 않아요. 부를 때마다 새로 만들어요.', '값을 기다렸다 하나씩 꺼내야 하면 Symbol.asyncIterator 를 달고 for await...of 로 돌아요.'],
    code: `class Forecast {
  constructor(days) {
    this.days = days;
  }

  *[Symbol.iterator]() {
    for (const [i, sky] of this.days.entries()) {
      yield \`\${i + 1}일째 \${sky}\`;
    }
  }
}

const week = new Forecast(['맑음', '흐림', '비']);
for (const day of week) {
  console.log(day);
}
console.log([...week].length);

function isIterable(value) {
  return typeof value?.[Symbol.iterator] === 'function';
}
console.log(isIterable(week), isIterable('제주'));
console.log(isIterable({ city: '제주' }), isIterable(null));`,
    see: ['iterator', 'generator', 'symbol', 'for-of', 'op-spread', 'iterator-helpers', 'well-known-symbols'],
    kw: '심볼 이터레이터 Symbol.iterator 이터러블 iterable 반복 가능 for of 직접 만들기 반복 프로토콜 제너레이터 메서드 펼치기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Symbol/iterator',
  },
  {
    id: 'proxy', name: 'Proxy', ko: '객체 앞의 대리인', cat: 'object', lv: 3, kind: 'class',
    easy: '객체 앞에 대리인을 세워서, 값을 읽거나 넣을 때 끼어들어요. 넣는 값을 검사하거나, 없는 속성을 읽을 때 기본값을 줄 수 있어요.',
    pro: 'new Proxy(target, handler) 로 만들어요. handler 에 get, set, has, deleteProperty 같은 트랩(가로채는 함수)을 적으면 그 동작 대신 불려요. 적지 않은 동작은 target 에 그대로 넘어가요. set 트랩은 성공하면 true 를 돌려줘야 하고, false 를 돌려주면 엄격 모드에서 TypeError 가 나요. 트랩 안에서는 Reflect 의 같은 이름 함수로 기본 동작을 이어 가요. Proxy.revocable 로 나중에 끊을 수 있는 프록시도 만들어요. Vue 3 이 상태가 바뀐 것을 알아채는 데 써요.',
    tips: ['트랩 안에서 프록시 자신을 읽거나 고치면 트랩이 다시 불려 끝없이 돌아요. target 이나 Reflect 를 써요.', 'Map, Date 나 #비공개 필드가 있는 객체를 감싸면 메서드가 TypeError 를 낼 수 있어요.', '프록시와 원래 객체는 다른 객체예요. 원래 객체를 바로 고치면 트랩이 불리지 않아요.'],
    sig: 'new Proxy(target, handler)', params: [['target', '감쌀 원래 객체'], ['handler', '가로챌 동작을 트랩으로 적은 객체']], ret: '새 프록시 객체',
    code: `const weather = { city: '서울', temp: 18 };

const safe = new Proxy(weather, {
  get(target, key) {
    return key in target ? target[key] : '알 수 없음';
  },
  set(target, key, value) {
    if (key === 'temp' && typeof value !== 'number') {
      console.log(\`기온은 숫자로 적어요: \${value}\`);
      return false;
    }
    target[key] = value;
    return true;
  },
});

console.log(safe.city, safe.wind);
safe.temp = '따뜻함';
safe.temp = 21;
console.log(weather.temp, safe === weather);`,
    see: ['reflect', 'getter-setter', 'object-define-property', 'object-freeze', 'private-fields', 'map'],
    kw: '프록시 Proxy 대리인 트랩 trap handler get set 가로채기 값 검사 유효성 기본값 반응형 reactive Vue 메타 프로그래밍 revocable',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Proxy',
  },
  {
    id: 'reflect', name: 'Reflect', ko: '객체 기본 동작 모음', cat: 'object', lv: 3, kind: 'func',
    easy: '속성 읽기, 넣기, 지우기 같은 객체의 기본 동작을 함수로 모아 둔 도구예요. Proxy 트랩 안에서 원래 동작을 그대로 이어 갈 때 많이 써요.',
    pro: 'new 없이 Reflect.get(obj, key) 처럼 바로 불러요. 함수 이름과 인수가 Proxy 트랩과 똑같아서, 트랩에서 받은 인수를 그대로 넘기면 기본 동작이 돼요. Reflect.set, Reflect.defineProperty, Reflect.deleteProperty 는 실패하면 오류 대신 false 를 돌려줘요. Reflect.ownKeys 는 열거되지 않는 키와 심볼 키까지 모두 줘요. Reflect.get 에 셋째 인수 receiver 를 주면 게터 안의 this 가 그 값이 돼요. Reflect.apply, Reflect.construct 로 함수 부르기와 new 도 할 수 있어요.',
    tips: ['객체가 아닌 값을 넣으면 TypeError 가 나요. Object.keys(1) 처럼 너그럽게 바꿔 주지 않아요.', 'Object.defineProperty 는 실패하면 오류를 던지지만, Reflect.defineProperty 는 false 를 돌려줘서 if 로 가르기 좋아요.', 'get 트랩에서는 target[key] 보다 Reflect.get(target, key, receiver) 가 나아요. 게터의 this 가 프록시로 맞춰져요.'],
    sig: 'Reflect.get(target, key) · Reflect.set(target, key, value)', params: [['target', '다룰 객체'], ['key', '속성 이름'], ['value', '넣을 값']], ret: 'get 은 읽은 값, set · has · deleteProperty 는 true 나 false',
    code: `const trip = { city: '서울' };
Object.defineProperty(trip, 'id', { value: 7 });

console.log(Reflect.get(trip, 'city'), Reflect.has(trip, 'id'));
console.log(Object.keys(trip), Reflect.ownKeys(trip));

const fixed = Object.freeze({ city: '전주' });
console.log(Reflect.set(fixed, 'city', '부산'), fixed.city);
console.log(Reflect.deleteProperty(trip, 'city'), Reflect.ownKeys(trip));

const logged = new Proxy(trip, {
  get(target, key, receiver) {
    console.log('읽는 키:', key);
    return Reflect.get(target, key, receiver);
  },
});
console.log(logged.id);`,
    see: ['proxy', 'object-define-property', 'op-in', 'op-delete', 'object-keys', 'symbol', 'object-get-own-property-names', 'reflect-construct'],
    kw: '리플렉트 Reflect 기본 동작 ownKeys 모든 키 Reflect.get Reflect.set Reflect.has deleteProperty defineProperty 프록시 트랩 receiver 메타 프로그래밍',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Reflect',
  },

  // ─── 모음 (WeakSet · WeakRef · Map.groupBy · 이터레이터 도우미) ───
  {
    id: 'weak-set', name: 'WeakSet', ko: '객체에 표시해 두기', cat: 'coll', lv: 3, kind: 'class',
    easy: "객체를 담아 두고 '이 객체는 이미 처리했어요' 같은 표시로 써요. 그 객체를 다른 곳에서 더 쓰지 않으면 표시도 저절로 사라져요.",
    pro: 'new WeakSet() 으로 만들고 add, has, delete 만 써요. 담는 값은 객체만 되고(최근 표준은 등록하지 않은 심볼도), 같은 객체는 한 번만 들어가요. 담긴 객체를 약하게 쥐어서, WeakSet 에 들어 있다는 것만으로는 그 객체가 메모리에 남지 않아요. 그래서 크기도 없고 돌 수도 없어요. 객체에 속성을 붙이지 않고 표시하니 남의 객체나 얼린 객체에도 쓸 수 있어요. 클래스가 자기가 만든 객체인지 확인할 때도 써요.',
    tips: ['Set 에 넣은 표시는 Set 이 남아 있는 한 그 객체도 붙잡아 둬요. 표시만 할 때는 WeakSet 이 메모리를 덜 써요.', '내용이 같아도 다른 객체이면 다른 것으로 봐요. 표시는 객체 하나하나에 붙어요.', '객체에 seen: true 같은 속성을 붙이면 이름이 겹치거나 얼린 객체에서 막혀요. WeakSet 은 객체를 건드리지 않아요.'],
    sig: 'new WeakSet(values)', params: [['values', '처음 담을 객체들. 배열처럼 반복 가능한 값이고 안 줘도 돼요']], ret: '새 WeakSet',
    code: `const notified = new WeakSet();

function notifyRain(trip) {
  const first = !notified.has(trip);
  notified.add(trip);
  console.log(trip.city, first ? '비 소식을 알려요' : '이미 알렸어요');
}

const jeju = { city: '제주' };
const busan = { city: '부산' };
notifyRain(jeju);
notifyRain(busan);
notifyRain(jeju);
notifyRain({ city: '제주' });

console.log(notified.has(jeju), notified);
console.log(Object.keys(jeju));`,
    see: ['weak-map', 'set', 'weak-ref', 'object-reference', 'object-freeze', 'msg-weak-map-key'],
    kw: '위크셋 WeakSet 약한 집합 표시 이미 처리 방문 표시 메모리 누수 가비지 컬렉션 객체 표시 브랜드 확인 중복 처리 막기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/WeakSet',
  },
  {
    id: 'weak-ref', name: 'WeakRef · FinalizationRegistry', ko: '사라져도 되는 참조', cat: 'coll', lv: 3, kind: 'class', since: 2021,
    easy: '객체를 붙잡지 않고 가리키기만 해요. 다른 곳에서 그 객체를 더 쓰지 않으면 메모리에서 치워질 수 있고, 그 뒤에는 undefined 를 줘요.',
    pro: 'new WeakRef(obj) 로 만들고 deref() 로 꺼내요. 객체가 남아 있으면 그 객체를, 치워졌으면 undefined 를 돌려줘요. FinalizationRegistry 는 register(obj, 값) 으로 등록한 객체가 치워진 뒤에 콜백을 그 값과 함께 불러요. 언제 치울지는 엔진이 정해서 한참 늦을 수 있고, 콜백이 끝내 안 불릴 수도 있어요. 지금 도는 코드가 끝날 때까지는 deref() 로 한 번 얻은 객체가 치워지지 않아요. 큰 캐시처럼 메모리를 아끼는 드문 곳에만 써요.',
    tips: ['deref() 는 부를 때마다 undefined 일 수 있다고 보고, ?. 나 if 로 먼저 확인해요.', '저장이나 연결 끊기처럼 꼭 해야 할 일을 정리 콜백에 맡기지 않아요. 불리지 않을 수 있어요.', '보통은 WeakMap 이나 WeakSet 으로 충분해요. WeakRef 는 다시 만들 수 있는 큰 값을 담는 캐시에 써요.'],
    sig: 'new WeakRef(obj) · new FinalizationRegistry(callback)', params: [['obj', '약하게 가리킬 객체'], ['callback', '등록한 객체가 치워진 뒤 불릴 함수']], ret: '새 WeakRef · 새 FinalizationRegistry',
    code: `let photo = { city: '제주', size: '20MB' };
const ref = new WeakRef(photo);
console.log(ref.deref()?.city);

// 치우는 때는 브라우저가 정해서, 이 줄은 한참 뒤에 나오거나 안 나올 수 있어요
const registry = new FinalizationRegistry((city) => {
  console.log(\`\${city} 사진이 메모리에서 치워졌어요\`);
});
registry.register(photo, '제주');

photo = null;
// 지금 도는 코드가 끝날 때까지는 deref() 가 객체를 그대로 줘요
console.log(ref.deref() ? '아직 남아 있어요' : '치워졌어요');`,
    tok: ['WeakRef', 'FinalizationRegistry', 'deref'],
    see: ['weak-map', 'weak-set', 'object-reference', 'map', 'closure', 'idea-garbage-collection', 'idea-memory-leak', 'finalization-registry'],
    kw: '위크레프 WeakRef 약한 참조 deref FinalizationRegistry 파이널라이제이션 정리 콜백 가비지 컬렉션 메모리 캐시 치우기 register',
    mdn: 'Web/JavaScript/Reference/Global_Objects/WeakRef',
  },
  {
    id: 'map-group-by', name: 'Map.groupBy()', ko: '기준대로 Map 에 묶기', cat: 'coll', lv: 3, kind: 'method', since: 2024,
    easy: '값을 함수가 돌려준 기준대로 나눠서 Map 에 담아요. Object.groupBy 와 같지만, 숫자나 객체를 바꾸지 않고 그대로 키로 써요.',
    pro: "Map.groupBy(items, fn) 은 반복 가능한 값을 돌며 fn(값, 인덱스)가 돌려준 값을 키로 무리를 나눠요. 키를 글자로 바꾸지 않아서 숫자 20 과 글자 '20' 은 다른 키예요. 객체 키는 같은 객체여야 같은 무리가 되고, 키는 SameValueZero 로 견줘서 NaN 끼리는 같은 키예요. 무리는 처음 나온 차례대로 들어가요. 결과가 Map 이라 get 으로 꺼내고, size 와 for...of 를 바로 써요. 원본은 그대로예요.",
    tips: ["기온 구간처럼 숫자로 묶은 뒤 get(20) 으로 꺼낼 때 편해요. Object.groupBy 였다면 키가 글자 '20' 이 돼요.", 'Map 은 JSON.stringify 하면 {} 가 돼요. 보내거나 저장하려면 Object.fromEntries(map) 으로 바꿔요.', '객체 키로 꺼낼 때는 묶을 때 쓴 바로 그 객체를 넣어야 해요. 내용이 같은 새 객체로는 못 찾아요.'],
    sig: 'Map.groupBy(items, fn)', params: [['items', '나눌 배열이나 반복 가능한 값'], ['fn', '값마다 불려 무리의 키를 돌려주는 함수 (값, 인덱스)']], ret: '키마다 배열이 든 새 Map', mut: false,
    code: `// 기온을 10도 단위로 묶어요 (18 은 10, -3 은 -10)
const temps = [18, -3, 21, 5, 25, 0];
const byTens = Map.groupBy(temps, (temp) => Math.floor(temp / 10) * 10);
console.log(byTens);
console.log(byTens.get(20), byTens.get('20'));

const sunny = { sky: '맑음' };
const rainy = { sky: '비' };
const days = [
  { city: '서울', weather: sunny },
  { city: '부산', weather: rainy },
  { city: '제주', weather: sunny },
];
const bySky = Map.groupBy(days, (day) => day.weather);
console.log(bySky.get(sunny).map((day) => day.city));
console.log(bySky.get({ sky: '맑음' }));`,
    see: ['object-group-by', 'map', 'array-reduce', 'array-filter', 'object-from-entries', 'make-key-by'],
    kw: '맵 그룹바이 Map.groupBy groupBy 묶기 그룹 나누기 분류 무리 구간 숫자 키 객체 키 그룹화 집계',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Map/groupBy',
  },
  {
    id: 'iterator-helpers', name: 'iter.map() · take() · toArray()', ko: '꺼내면서 바로 다듬기', cat: 'coll', lv: 3, kind: 'method', since: 2025,
    easy: '이터레이터에도 배열처럼 map, filter 를 바로 써요. 값을 필요할 때 하나씩만 계산해서, 끝없이 이어지는 값에서도 앞쪽 몇 개만 꺼낼 수 있어요.',
    pro: 'ES2025 의 이터레이터 도우미예요. map, filter, take, drop, flatMap 은 새 이터레이터를 돌려주고, reduce, toArray, forEach, some, every, find 는 그 자리에서 값을 꺼내 결과를 줘요. 앞의 것들은 게을러서 값을 꺼낼 때에야 콜백을 불러요. 제너레이터, Map 의 keys(), 배열의 values() 같은 내장 이터레이터는 모두 Iterator.prototype 을 물려받아 바로 써요. 배열 자체는 이터레이터가 아니라서 values() 로 꺼내 써요. next() 만 있는 객체는 Iterator.from() 으로 감싸면 도우미를 써요.',
    tips: ['끝없는 이터레이터에 take 없이 toArray() 를 부르면 끝나지 않아요. take 로 개수를 먼저 정해요.', '도우미는 원래 이터레이터에서 값을 꺼내 써서, 쓰고 나면 원래 이터레이터도 그만큼 줄어 있어요.', '한 번 다 꺼낸 이터레이터는 다시 돌지 않아요. 다시 쓰려면 keys() 나 values() 를 다시 불러요.'],
    sig: 'iter.map(fn) · iter.filter(fn) · iter.take(n) · iter.toArray()', params: [['fn', '값마다 불릴 함수 (값, 차례)'], ['n', '꺼낼 개수']], ret: 'map · filter · take 는 새 이터레이터, toArray 는 배열', mut: true,
    code: `function* days() {
  let day = 1;
  while (true) {
    yield day;
    day += 1;
  }
}

const plan = days()
  .filter((day) => day % 2 === 1)
  .map((day) => \`\${day}일째 여행\`)
  .take(3)
  .toArray();
console.log(plan);

const temps = new Map([['서울', 18], ['부산', 21], ['제주', 23]]);
const warm = temps.keys().filter((city) => temps.get(city) > 20);
console.log(warm.toArray());
console.log(warm.toArray());

const skies = ['맑음', '비', '눈', '흐림'];
console.log(typeof skies.take);
console.log(skies.values().drop(1).take(2).toArray());`,
    tok: ['Iterator'],
    see: ['iterator-map', 'iterator-take', 'iterator-from', 'iterator-to-array', 'iterator-zip', 'iterator', 'generator', 'symbol-iterator'],
    kw: '이터레이터 도우미 iterator helpers take drop toArray 게으른 계산 lazy 지연 평가 끝없는 제너레이터 Iterator.from flatMap 이터레이터 map filter',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Iterator#반복자_도우미_메서드',
  },
] satisfies JsEntry[]

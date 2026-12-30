// 헷갈리는 짝 둘째 묶음: 꺼내기 · 되풀이 · 문자열 · 객체 · 화면 · 도구까지. 카드에는 맨 바깥 console.log 의 식과 결과가 두세 줄 나와요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'vs-index-finders', name: 'indexOf() / findIndex()', ko: '값으로, 조건으로 찾기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '둘 다 배열에서 몇 번째인지 알려 줘요. 찾을 값을 그대로 알면 indexOf 에 값을 넣어요. ‘25도 넘는 첫날’ 처럼 조건만 알거나 객체를 찾을 때는 findIndex 에 함수를 넣어요.',
    pro: 'indexOf 는 넣은 것을 === 로 견주고, findIndex 는 함수를 불러 처음 참이 나온 자리를 줘요. 그래서 indexOf 에 함수를 넣으면 그 함수가 배열에 들었는지 찾다가 -1 을 줘요. 객체도 생김새가 아니라 같은 물건인지 봐서, 새로 적은 { id: 9 } 는 못 찾아요. 빈칸이 있는 배열에서는 indexOf 는 빈칸을 건너뛰고, findIndex 는 undefined 로 보고 함수를 불러요.',
    tips: ['번호 말고 값이 필요하면 find 로 바로 꺼내요. 번호를 받아 다시 꺼내는 한 줄이 줄어요.', '둘 다 처음 하나만 알려 줘요. 맞는 자리를 모두 모으려면 for 로 돌며 담아요.'],
    code: `const week = [18, 28, 31];
const hot = (t) => t > 25;

console.log(week.indexOf(31));
console.log(week.findIndex(hot));

const trips = [
  { id: 7, city: '부산' },
  { id: 9, city: '제주' },
];
console.log(trips.indexOf({ id: 9, city: '제주' }));
console.log(trips.findIndex((trip) => trip.id === 9));`,
    vs: {
      of: ['indexOf()', 'findIndex()'],
      rows: [
        ['넣는 것', '찾을 값', '조건을 적은 함수'],
        ['객체가 든 배열', '같은 물건일 때만 찾아요', '속성을 보고 찾아요'],
        ['NaN', '못 찾아요', '찾을 수 있어요'],
        ['둘째로 넣는 값', '찾기 시작할 자리', '함수 안에서 쓸 this'],
        ['뒤에서부터', 'lastIndexOf()', 'findLastIndex()'],
        ['문자열에서', '돼요', '없는 메서드예요'],
        ['못 찾으면', '-1', '-1'],
      ],
    },
    see: ['array-index-of', 'array-find-index', 'array-find-last-index', 'vs-index-of-includes', 'vs-find-filter', 'make-remove-item'],
    kw: '인덱스오브 파인드인덱스 차이 몇 번째 위치 찾기 객체 배열에서 찾기 indexOf 안됨 -1 만 나옴 자리 번호',
  },
  {
    id: 'vs-array-object', name: '[ ] / { }', ko: '차례로, 이름으로 담기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '같은 것을 차례로 늘어놓을 때는 배열 [ ], 하나에 딸린 여러 정보에 이름을 붙일 때는 객체 { } 를 써요. 여행할 도시들은 배열이고, 여행 하나의 도시와 날수는 객체예요.',
    pro: "배열도 속은 번호를 이름으로 쓰는 객체라서 typeof 는 둘 다 'object' 예요. 배열인지는 Array.isArray() 로 가려요. 객체의 이름은 문자열이나 심볼뿐이라 { 1: '비' } 의 1 도 '1' 로 바뀌고, 숫자 꼴 이름은 넣은 차례와 상관없이 작은 수부터 나와요. 차례가 중요하면 배열에 담아요. 실제 자료는 둘을 겹쳐서 ‘객체를 담은 배열’ 로 두는 일이 가장 많아요.",
    tips: ["배열에 list.memo = '…' 처럼 이름을 붙이면 오류는 안 나지만 length 와 for…of, JSON 에서 빠져요.", '번호(id)로 하나를 자주 꺼내면 배열을 매번 훑는 것보다 Map 에 담아 두는 쪽이 빨라요.'],
    code: `const cities = ['제주', '부산'];
const trip = { city: '제주', days: 3 };

console.log(cities[0]);
console.log(trip.days);

// 목록은 배열로, 그 안의 하나하나는 객체로
const trips = [
  { city: '제주', days: 3 },
  { city: '부산', days: 2 },
];
for (const { city, days } of trips) {
  console.log(city, \`\${days}일\`);
}
console.log([typeof cities, typeof trip, Array.isArray(cities)]);`,
    vs: {
      of: ['[ ]', '{ }'],
      rows: [
        ['꺼내는 법', '번호로 꺼내요', '이름으로 꺼내요'],
        ['차례', '차례에 뜻이 있어요', '차례에 기대지 않아요'],
        ['몇 개인지', 'length', 'Object.keys() 로 세요'],
        ['하나 더 넣기', 'push()', '새 이름에 = 로 넣어요'],
        ['하나씩 돌기', 'for…of, map()', 'Object.entries() 로 풀어서'],
        ['typeof', "'object'", "'object'"],
        ['알맞은 곳', '도시 목록, 날마다의 기온', '여행 하나, 사람 하나의 정보'],
      ],
    },
    see: ['array-literal', 'object-literal', 'array-is-array', 'object-entries', 'map-vs-object', 'vs-array-set'],
    kw: '배열 객체 차이 대괄호 중괄호 리스트 딕셔너리 언제 배열 언제 객체 목록 자료 담기 오브젝트 어레이',
  },
  {
    id: 'vs-for-while', name: 'for / while', ko: '횟수를 아나, 모르나', cat: 'vs', lv: 2, kind: 'vs',
    easy: '몇 번 돌지 알면 for, 언제 끝날지 모르면 while 이에요. for 는 시작과 조건과 세기를 한 줄에 모아 적고, while 은 조건만 적어요.',
    pro: 'for 의 세 칸을 풀어 적으면 while 이 돼요. 시작은 while 앞에, 세기는 몸통 맨 끝에 두면 같은 일을 해요. 갈리는 곳은 continue 예요. for 는 세기를 하고 다음 바퀴로 가는데, while 은 몸통 끝에 적은 세기까지 건너뛰어요. for 의 괄호에서 let 으로 만든 변수는 반복이 끝나면 사라지고, while 은 변수를 밖에 만들어서 끝난 뒤에도 읽을 수 있어요.',
    tips: ['while 에서 continue 를 쓸 때는 세는 줄을 그보다 위에 둬요. 아래에 두면 끝나지 않아서 탭이 멈춰요.', '다음 쪽이 없을 때까지 받아 오는 일은 while 이 어울려요. 만일에 대비해 최대 횟수도 조건에 함께 적어요.'],
    code: `// 며칠인지 알아요
function useFor(days) {
  const plan = [];
  for (let day = 1; day <= days; day++) {
    plan.push(day);
  }
  return plan;
}

// 몇 밤이나 잘 수 있는지는 돌아 봐야 알아요
function useWhile(money) {
  let nights = 0;
  while (money >= 30000) {
    money -= 30000;
    nights += 1;
  }
  return nights;
}

console.log(useFor(4));
console.log(useWhile(100000));`,
    vs: {
      of: ['for', 'while'],
      rows: [
        ['어울리는 일', '횟수를 아는 일', '끝날 때를 모르는 일'],
        ['세는 변수', '괄호 안에 만들어요', '밖에 따로 만들어요'],
        ['끝난 뒤 그 변수', '사라져요', '남아 있어요'],
        ['continue 하면', '세고 다음으로 가요', '아래의 세는 줄도 건너뛰어요'],
        ['끝없이 도는 실수', '적은 편이에요', '세는 줄을 빠뜨리기 쉬워요'],
        ['알맞은 곳', '사흘 일정, 열 번 되풀이', '경비가 떨어질 때까지'],
      ],
    },
    see: ['for', 'while', 'for-of', 'continue', 'vs-while-do-while', 'vs-for-foreach'],
    kw: '포문 와일문 차이 반복문 언제 뭘 쓰나 횟수 모를 때 무한 루프 무한반복 끝날 때까지 조건 반복',
  },
  {
    id: 'vs-function-ways', name: '함수 선언 / 함수 표현식', ko: '먼저 불러도 되나', cat: 'vs', lv: 2, kind: 'vs',
    easy: '만든 줄보다 위에서도 부를 수 있느냐가 달라요. 여기저기서 부를 함수는 위에서도 되는 함수 선언으로, 변수에 골라 담거나 다른 함수에 넘길 것은 함수 표현식으로 적어요.',
    pro: 'function 이 문장 맨 앞에 오면 선언이고, 등호 뒤나 괄호 안처럼 값이 올 자리에 오면 표현식이에요. 선언은 몸통까지 미리 준비돼요. 표현식은 그 줄이 돌 때 만들어지고, 담은 변수의 규칙을 따라요. const 면 ReferenceError, var 면 undefined 를 부른 셈이라 TypeError 가 나요. if 의 { } 안에 적은 선언은 엄격 모드냐에 따라 밖에서 보이기도, 안 보이기도 해요. 조건에 따라 다른 함수를 쓰려면 표현식으로 담아요.',
    tips: ['큰 흐름을 위에, 자잘한 함수를 아래에 두고 싶으면 선언으로 적어요. 파일을 열자마자 하는 일이 보여요.', '(function () { … })() 처럼 괄호로 감싸면 표현식이 돼요. 그래서 만든 자리에서 바로 부를 수 있어요.'],
    code: `// 만드는 줄보다 위에서 불러 봐요
console.log(declared(18));
console.log(early(() => expressed(18)));

function declared(temp) {
  return \`\${temp}도\`;
}

const expressed = function (temp) {
  return \`\${temp}도\`;
};

function early(fn) {
  try {
    return fn();
  } catch (e) {
    return e.name;
  }
}

console.log(\`만든 뒤에는 \${expressed(18)}\`);`,
    vs: {
      of: ['함수 선언', '함수 표현식'],
      rows: [
        ['위에서 먼저 부르면', '돼요', '오류가 나요'],
        ['적는 자리', '문장 맨 앞에 function', '등호 뒤, 괄호 안'],
        ['이름', '꼭 있어야 해요', '없어도 돼요'],
        ['다른 것으로 바꾸기', '막지 않아요', 'const 에 담으면 막혀요'],
        ['조건 따라 고르기', '피해요', '돼요'],
        ['끝의 세미콜론', '안 붙여요', '붙여요'],
        ['알맞은 곳', '여기저기서 부르는 일', '넘기거나 골라 담는 일'],
      ],
    },
    see: ['function', 'function-expression', 'hoisting', 'iife', 'vs-function-arrow', 'msg-before-init'],
    kw: '함수 선언식 표현식 차이 function 두 가지 변수에 함수 담기 호이스팅 위에서 부르기 익명 함수 before initialization',
  },
  {
    id: 'vs-timeout-interval', name: 'setTimeout / setInterval 타이머', ko: '한 번만, 되풀이해서', cat: 'vs', lv: 2, kind: 'vs',
    easy: '알림을 3초 뒤에 지우는 것처럼 한 번이면 setTimeout, 시계처럼 되풀이하면 setInterval 이에요. setInterval 은 clearInterval 로 멈출 때까지 계속 불려요.',
    pro: '되풀이는 setTimeout 으로도 돼요. 일이 끝난 자리에서 자기를 다시 걸면 끝난 때부터 새로 시간을 재요. 서버에 묻는 일처럼 얼마나 걸릴지 모르면 이쪽이 안전해요. setInterval 은 콜백이 시작한 비동기 일을 기다리지 않고 다음 때가 되면 또 불러요. 둘 다 정한 시간에 꼭 맞춰 불리지는 않아서 하던 일이 길면 늦어져요. 간격이 바뀌는 되풀이도 setTimeout 이 쉬워요.',
    tips: ['setInterval 은 건 순간에는 안 불려요. 시계라면 그리는 함수를 먼저 한 번 부르고 걸어요.', '남은 시간은 불린 횟수로 빼지 말고 끝나는 시각에서 지금을 빼요. 가려진 탭에서는 덜 불려요.'],
    code: `setTimeout(() => console.log('setTimeout 한 번'), 300);

let count = 0;
const id = setInterval(() => {
  count += 1;
  console.log('setInterval', count);
  // 이 줄이 없으면 창을 닫을 때까지 불려요
  if (count === 4) clearInterval(id);
}, 300);`,
    vs: {
      of: ['setTimeout', 'setInterval'],
      rows: [
        ['불리는 횟수', '한 번', '멈출 때까지 계속'],
        ['안 멈추면', '한 번 하고 끝나요', '창을 닫을 때까지 돌아요'],
        ['멈추는 법', 'clearTimeout()', 'clearInterval()'],
        ['처음 불리는 때', '정한 시간 뒤', '정한 시간 뒤'],
        ['비동기 일을 하면', '끝나고 다시 걸 수 있어요', '안 끝나도 또 불려요'],
        ['알맞은 곳', '알림 지우기, 입력이 멈추길 기다리기', '시계, 남은 시간 보여 주기'],
      ],
    },
    see: ['set-timeout', 'set-interval', 'clear-timeout', 'why-interval-double', 'polling', 'vs-timeout-raf'],
    kw: '셋타임아웃 셋인터벌 차이 타이머 한 번 반복 주기 몇 초마다 몇 초 뒤 멈추기 clearInterval 겹침',
  },
  {
    id: 'vs-node-browser', name: 'Node.js / 브라우저', ko: '같은 JS, 다른 두 곳', cat: 'vs', lv: 2, kind: 'vs', html: '',
    easy: 'JS 를 돌리는 곳이 달라요. 화면을 바꾸고 누르기에 답하는 일은 브라우저에서 해요. 파일을 읽고, 서버를 열고, 빌드를 돌리는 일은 Node.js 에서 해요.',
    pro: '배열, 날짜, 프로미스 같은 문법과 내장 객체는 표준이라 두 곳이 같아요. fetch, URL, 타이머, console 도 이제 둘 다 있어요. 다른 것은 그 곳에서만 쓰는 도구예요. 브라우저에는 document 와 window 가 있고, Node.js 에는 파일을 다루는 fs 와 실행 정보를 담은 process 가 있어요. 이름이 같아도 조금씩 달라요. setTimeout 은 브라우저에서 숫자를, Node.js 에서 객체를 돌려줘요.',
    tips: ['document is not defined 는 서버에서 미리 그리는 단계에 화면 코드가 섞였을 때 나와요. 화면이 생긴 뒤에 부르게 옮겨요.', '브라우저로 보내는 코드는 누구나 열어 볼 수 있어요. 비밀 키는 Node.js 쪽에만 둬요.', '브라우저는 보는 사람마다 판이 달라요. 새 기능은 있는지 먼저 살피고 써요.'],
    code: `console.log(typeof document);
console.log(typeof process);

// 이제는 두 곳에 다 있어요
console.log([typeof fetch, typeof URL]);

// 두 곳에서 함께 쓰는 코드는 있는지부터 살펴요
if (typeof document === 'undefined') {
  console.log('Node.js', process.version);
} else {
  console.log('브라우저, 화면 너비', window.innerWidth);
}`,
    vs: {
      of: ['Node.js', '브라우저'],
      rows: [
        ['하는 일', '서버, 파일, 빌드', '화면, 누르기, 소리'],
        ['document', '없어요', '있어요'],
        ['process, fs', '있어요', '없어요'],
        ['내 컴퓨터의 파일', '바로 읽고 써요', '사용자가 고른 것만 열어요'],
        ['전역 객체', 'global, globalThis', 'window, globalThis'],
        ['모듈', 'import, require()', 'import'],
        ['판', '내가 골라요', '보는 사람마다 달라요'],
      ],
    },
    see: ['idea-node-js', 'global-this', 'window', 'document', 'idea-client-server', 'idea-ssr', 'idea-npm'],
    kw: '노드 노드JS 차이 자바스크립트 어디서 실행 서버 프론트 백엔드 document is not defined window 없음 require 런타임',
  },
  {
    id: 'vs-dot-bracket', name: 'obj.key / obj[key]', ko: '적힌 이름, 담긴 이름', cat: 'vs', lv: 2, kind: 'vs',
    easy: '객체에서 값을 꺼낼 때는 이름을 아는지부터 봐요. 알면 점 뒤에 그대로 적어요. 이름이 변수에 담겨 있거나 하이픈, 빈칸이 끼어 있으면 대괄호를 써요.',
    pro: "점 뒤에는 이름 꼴만 올 수 있어요. day.min-temp 라고 적으면 day.min 에서 temp 를 빼라는 식이 돼요. 대괄호는 안을 먼저 셈하고 문자열로 바꿔서 찾아요. 그래서 day[1] 과 day['1'] 은 같은 칸이고, day['temp' + 1] 처럼 이름을 지어서 꺼낼 수도 있어요. 넣기와 delete 도 똑같이 골라 쓰고, ?. 를 붙일 때는 day?.[key] 로 적어요.",
    tips: ['점으로 적을 수 있으면 점이 나아요. 편집기가 이름을 채워 주고 틀린 철자를 짚어 줘요.', '사용자가 적은 글을 대괄호에 넣으면 constructor 같은 물려받은 이름도 걸려요. Object.hasOwn() 으로 먼저 봐요.'],
    code: `const day = { sky: '맑음', 'min-temp': 3 };
const key = 'sky';

console.log(day.key);
console.log(day[key]);
console.log(day['min-temp']);

// 이름이 돌 때마다 바뀌면 대괄호예요
for (const name of ['sky', 'min-temp']) {
  console.log(name, day[name]);
}`,
    vs: {
      of: ['obj.key', 'obj[key]'],
      rows: [
        ['찾는 이름', '적은 글자 그대로', '안의 식을 셈한 값'],
        ['변수에 담긴 이름', '못 써요', '돼요'],
        ['하이픈, 빈칸', '못 써요', '따옴표로 감싸서 돼요'],
        ['숫자 이름', '못 써요', '돼요'],
        ['있을 때만 꺼내기', 'obj?.key', 'obj?.[key]'],
        ['알맞은 곳', '이름을 아는 거의 모든 때', '반복문, 고른 값으로 꺼낼 때'],
      ],
    },
    see: ['property-access', 'why-dot-variable', 'why-key-variable', 'op-optional-chaining', 'object-has-own', 'vs-switch-object'],
    kw: '점 표기법 대괄호 표기법 차이 변수로 속성 꺼내기 동적 키 하이픈 키 객체 접근 괄호 접근 undefined 나옴',
  },
  {
    id: 'vs-undefined-undeclared', name: 'undefined / 만든 적 없는 이름', ko: '값이 없나, 이름이 없나', cat: 'vs', lv: 2, kind: 'vs',
    easy: 'undefined 는 이름은 있는데 값이 빈 것이라, 값을 넣거나 기본값을 주면 돼요. 이름이 아예 없으면 ReferenceError 로 멈추니 철자와 만든 자리를 고쳐요.',
    pro: 'undefined 는 값이에요. 변수에 담기고 ?? 로 채울 수 있어요. 만든 적 없는 이름은 값을 얻기도 전에 찾기부터 실패해요. 그래서 ?? 나 ?. 를 붙여도 그 앞에서 멈추고, 그 이름을 읽고도 안 멈추는 것은 typeof 하나뿐이에요. 없는 속성은 이쪽이 아니에요. day.tmep 은 이름이 아니라 속성을 찾는 일이라 오류 없이 undefined 가 나와요. 그래서 속성의 오타가 더 늦게 드러나요.',
    tips: ["새 기능이 있는지는 typeof Temporal === 'undefined' 로 봐요. if (Temporal) 은 없는 브라우저에서 오류로 멈춰요.", '오류 글이 before initialization 으로 끝나면 이름은 있어요. 만드는 줄보다 먼저 읽은 거예요.'],
    code: `let temp;
const read = (fn) => {
  try {
    return fn();
  } catch (e) {
    return e.name;
  }
};

console.log(read(() => temp));
console.log(read(() => tmep));

// 기본값을 붙여도 없는 이름은 못 살려요
console.log(read(() => temp ?? 20), read(() => tmep ?? 20));
console.log([typeof temp, typeof tmep]);`,
    vs: {
      of: ['undefined', '만든 적 없는 이름'],
      rows: [
        ['이름', '만들어 뒀어요', '어디에도 없어요'],
        ['읽으면', 'undefined', 'ReferenceError 로 멈춰요'],
        ['?? 로 채우기', '돼요', '그래도 멈춰요'],
        ['typeof', "'undefined'", "'undefined'"],
        ['흔한 까닭', '아직 안 넣음, 없는 속성', '오타, 불러오지 않은 파일'],
        ['고칠 곳', '값을 넣는 줄', '이름을 적은 줄'],
      ],
    },
    see: ['undefined', 'msg-not-defined', 'tdz', 'typeof', 'vs-null-undefined', 'msg-read-undefined'],
    kw: '언디파인드 is not defined 차이 not defined undefined 다른 점 선언 안 한 변수 오타 이름 없음 변수 없음 ReferenceError',
  },
  {
    id: 'vs-empty-null', name: "'' / null", ko: '빈 글자, 값 없음', cat: 'vs', lv: 2, kind: 'vs',
    easy: "'' 은 글자가 0개인 글이고, null 은 값이 없다는 표시예요. 적는 칸을 비워 둔 것이면 '' 로 두고, 아직 안 골랐거나 못 찾은 것이면 null 을 넣어요.",
    pro: "입력 칸의 value 는 비워 둬도 '' 이지 null 이 아니에요. 그래서 value ?? '손님' 은 빈칸을 못 채워요. '' 은 문자열이라 length 나 trim() 을 불러도 되고, 다른 글에 이어 붙여도 티가 안 나요. null 은 메서드를 부르면 TypeError 가 나고, 글에 이어 붙이면 ‘null’ 이라는 글자가 돼요. 서버와 JSON 에서도 둘은 다른 값이에요. ‘비웠다’ 와 ‘안 정했다’ 를 가려야 할 때 나눠 써요.",
    tips: ['한 속성에 빈 글자와 null 을 섞어 넣으면 쓸 때마다 둘 다 살펴야 해요. 처음에 하나로 정해요.', '빈칸만 두드린 것도 비운 것으로 보려면 value.trim() 의 결과를 봐요.'],
    code: `console.log('' ?? '없음');
console.log(null ?? '없음');
console.log(\`메모: \${''}, 사진: \${null}\`);

// 적었는지, 묻지 않은 것인지 가려요
const form = { name: '봄', memo: '', photo: null };
for (const [key, value] of Object.entries(form)) {
  if (value === null) console.log(key, '아직 안 고름');
  else console.log(key, \`\${value.length}글자\`);
}`,
    vs: {
      of: ["''", 'null'],
      rows: [
        ['뜻', '글자가 없는 글', '값이 없다는 표시'],
        ['typeof', "'string'", "'object'"],
        ['?? 로 채우기', '빈 글자 그대로예요', '기본값이 돼요'],
        ['메서드 부르기', '돼요', 'TypeError 가 나요'],
        ['글에 이어 붙이면', '티가 안 나요', "'null' 이라고 적혀요"],
        ['if 에 넣으면', '거짓', '거짓'],
        ['알맞은 곳', '입력 칸, 글의 처음 값', '안 고른 사진, 못 찾은 결과'],
      ],
    },
    see: ['null', 'string-length', 'op-nullish', 'vs-null-undefined', 'vs-nullish-or', 'input-value', 'string-trim'],
    kw: '빈 문자열 널 차이 빈칸 비어 있는지 확인 빈 값 공백 empty string null 글자가 나옴 입력 안 함 비었는지',
  },
  {
    id: 'vs-and-optional', name: 'a && a.b / a?.b', ko: '0 과 빈 글자에 멈추나', cat: 'vs', lv: 2, kind: 'vs',
    easy: '둘 다 앞이 비었을 때 나는 오류를 막아 줘요. 없을지도 모르는 객체에서 꺼낼 때는 ?. 를 쓰고, 조건이 참일 때만 뒤의 일을 하려면 && 를 써요.',
    pro: "&& 는 왼쪽이 거짓 같은 값이면 멈추고 그 값을 내놓아요. memo 가 '' 이면 결과는 0 이 아니라 '' 이고, null 이면 null 이에요. ?. 는 null 과 undefined 에서만 멈추고 늘 undefined 를 줘요. 왼쪽을 셈하는 횟수도 달라요. find() && find().name 은 find 를 두 번 부르는데 find()?.name 은 한 번이에요. 여러 겹일 때 && 는 앞을 자꾸 다시 적어야 해서 이름이 길어질수록 차이가 커요.",
    tips: ['React 에서 count && 뒤에 태그를 적으면 count 가 0 일 때 화면에 0 이 찍혀요. count > 0 && 로 적어요.', '옛 코드의 && 를 ?. 로 바꿀 때는 앞의 값이 0 이나 빈 글자, false 가 될 수 있는지 먼저 봐요.'],
    code: `const memo = '';

console.log(memo && memo.length);
console.log(memo?.length);

const trip = { city: '제주', hotel: null };
console.log([trip.hotel && trip.hotel.name, trip.hotel?.name]);

// 조건을 볼 때는 && 가 맞아요
const isRain = true;
isRain && console.log('우산을 챙겨요');`,
    vs: {
      of: ['a && a.b', 'a?.b'],
      rows: [
        ['멈추는 때', '앞이 거짓 같은 값이면', '앞이 null 이나 undefined 면'],
        ['멈추면 나오는 값', '앞의 값 그대로', 'undefined'],
        ['빈 글자의 length', "''", '0'],
        ['앞을 셈하는 횟수', '두 번', '한 번'],
        ['여러 겹이면', '앞을 자꾸 다시 적어요', '?. 만 이어 붙여요'],
        ['알맞은 곳', '조건이 참일 때만 할 일', '없을지 모르는 객체에서 꺼내기'],
      ],
    },
    see: ['op-optional-chaining', 'op-logical', 'truthy-falsy', 'idea-null-safety', 'vs-nullish-or', 'msg-read-undefined'],
    kw: '앤드 물음표 점 옵셔널 체이닝 차이 단락 평가 있을 때만 화면에 0 나옴 조건부 렌더링 널 체크 오류 막기',
  },
  {
    id: 'vs-ternary-if', name: '조건 ? A : B / if', ko: '값 고르기, 할 일 고르기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '둘 중 하나로 가르는 것은 같아요. 글이나 변수에 들어갈 값 하나를 고르면 ? : 로 짧게 적고, 여러 줄의 일을 시키거나 갈래가 셋을 넘으면 if 로 적어요.',
    pro: '? : 는 값을 내놓는 식이라 const 에 바로 담고 템플릿 리터럴 안에도 넣어요. if 는 값을 내놓지 않아서, 고른 것을 담으려면 let 을 먼저 만들고 갈래마다 채워야 해요. 대신 안에 몇 줄이든 적고, else 를 빼서 ‘맞을 때만’ 하게 할 수 있어요. ? : 는 : 쪽을 뺄 수 없어요. 둘 다 고른 쪽만 실행해서 빠르기는 따지지 않아도 돼요.',
    tips: ["+ 로 이어 붙일 때는 ? : 를 괄호로 감싸요. '오늘은 ' + cold ? … 로 적으면 앞의 글까지 조건으로 봐서 늘 참이에요.", '갈래마다 같은 변수만 채우는 if 가 보이면 ? : 로 바꿀 자리예요. 그러면 let 이 const 가 돼요.'],
    code: `const temp = 3;

function useIf() {
  const bag = ['지도'];
  if (temp < 10) {
    bag.push('모자');
    bag.push('충전기');
  }
  return bag;
}

console.log(temp < 10 ? '모자' : '물병');
console.log(useIf());

// 갈래가 넷이면 if 로 위에서부터 걸러요
function wear(t) {
  if (t < 5) return '두꺼운 겉옷';
  if (t < 17) return '얇은 겉옷';
  if (t < 25) return '긴팔';
  return '반팔';
}
console.log([3, 12, 20, 29].map(wear));`,
    vs: {
      of: ['? :', 'if'],
      rows: [
        ['고르는 것', '값 하나', '할 일'],
        ['const 에 바로 담기', '돼요', '못 해요'],
        ['안에 적는 것', '식 하나씩', '몇 줄이든'],
        ['아닐 때', '꼭 적어요', '안 적어도 돼요'],
        ['갈래가 셋을 넘으면', '읽기 어려워요', 'else if 로 이어요'],
        ['알맞은 곳', '글자, 색, 숫자', '저장하고 알리는 일'],
      ],
    },
    see: ['op-ternary', 'if', 'idea-early-return', 'vs-statement-expression', 'vs-switch-object', 'vs-and-optional'],
    kw: '삼항 연산자 이프문 차이 물음표 콜론 한 줄 if 조건문 짧게 쓰기 else 없이 조건에 따라 값 넣기',
  },
  {
    id: 'vs-switch-object', name: 'switch / 객체로 고르기', ko: '갈래로 가기, 표에서 꺼내기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '값 하나에 답 하나가 짝지어지면 객체에 표처럼 적고 꺼내는 쪽이 짧아요. 경우마다 다른 일을 여러 줄 하거나 몇 경우를 한데 묶을 때는 switch 를 써요.',
    pro: "견주는 법이 달라요. switch 는 === 로 봐서 3 과 '3' 을 가리고, 객체는 이름을 문자열로 바꿔 찾아서 둘을 같은 칸으로 봐요. 객체에 적은 표는 자료라서 Object.entries() 로 돌며 고르기 단추를 만들거나, 서버에서 받은 것으로 갈아 끼울 수 있어요. switch 는 코드라 그렇게 못 하지만, 갈래 안에서 기다리고 되풀이하고 바로 return 하는 일까지 그대로 적어요.",
    tips: ['갈래마다 return 한 줄뿐인 switch 는 객체로 바꾸면 줄이 반으로 줄어요.', '표에 함수를 담을 때는 괄호 없이 이름만 적어요. 비: open() 으로 적으면 표를 만드는 순간 불려요.'],
    code: `function useSwitch(sky) {
  switch (sky) {
    case '비':
    case '눈':
      return '우산';
    default:
      return '모자';
  }
}

const bag = { 비: '우산', 눈: '우산' };

console.log(useSwitch('흐림'));
console.log(bag['흐림']);
console.log(bag['흐림'] ?? '모자');

// 표는 목록으로도 쓸 수 있어요
for (const [sky, item] of Object.entries(bag)) {
  console.log(\`\${sky} 오는 날은 \${item}\`);
}`,
    vs: {
      of: ['switch', '객체'],
      rows: [
        ['적는 것', '경우마다 할 일', '이름과 값의 짝'],
        ['없는 경우', 'default 로 가요', 'undefined 라 ?? 로 채워요'],
        ['몇 경우를 한데', 'case 를 이어 적어요', '같은 값을 또 적어요'],
        ["3 과 '3'", '다르게 봐요', '같은 칸이에요'],
        ['목록으로 쓰기', '못 해요', 'Object.entries() 로 돼요'],
        ['흔한 실수', 'break 를 빠뜨려요', '없는 이름을 안 막아요'],
        ['알맞은 곳', '경우마다 하는 일이 다를 때', '색, 이름, 준비물 고르기'],
      ],
    },
    see: ['switch', 'idea-lookup-table', 'why-switch-fall', 'object-entries', 'vs-dot-bracket', 'vs-ternary-if'],
    kw: '스위치문 객체 매핑 차이 if 여러 개 줄이기 case 많을 때 룩업 테이블 딕셔너리 분기 default break 조건 정리',
  },
  {
    id: 'vs-while-do-while', name: 'while / do…while', ko: '먼저 묻나, 먼저 하나', cat: 'vs', lv: 2, kind: 'vs',
    easy: '조건을 묻는 때가 달라요. 한 번도 안 할 수 있는 일은 while 로 먼저 묻고, 첫 쪽을 받아 봐야 다음 쪽이 있는지 아는 일처럼 꼭 한 번은 할 일은 do…while 로 적어요.',
    pro: 'do 의 { } 안에서 let 이나 const 로 만든 변수는 while ( ) 의 조건에서 못 봐요. 그 { } 가 이미 끝난 다음이라서예요. 조건에 쓸 변수는 두 꼴 모두 밖에 만들어요. do…while 은 괄호로 문장이 끝나니 세미콜론을 붙여요. 물어보는 자리를 가운데에 두고 싶으면 while (true) 로 돌면서 if 와 break 로 나와요. 받아 온 다음, 쓰기 전에 끝내야 하는 일이 그래요.',
    tips: ['while 바로 앞에 몸통과 똑같은 줄을 한 번 더 적었다면 do…while 로 합칠 자리예요.', 'do…while 은 드물게 써서 읽는 사람이 낯설어해요. 조건이 맨 아래에 있으니 몸통은 짧게 둬요.'],
    code: `function useWhile(left) {
  let steps = 0;
  while (left > 0) {
    left -= 10;
    steps += 1;
  }
  return steps;
}

function useDoWhile(left) {
  let steps = 0;
  do {
    left -= 10;
    steps += 1;
  } while (left > 0);
  return steps;
}

console.log(useWhile(0));
console.log(useDoWhile(0));

// 처음부터 참이면 도는 횟수가 같아요
console.log([useWhile(30), useDoWhile(30)]);`,
    vs: {
      of: ['while', 'do…while'],
      rows: [
        ['조건을 묻는 때', '돌기 전', '한 번 돈 뒤'],
        ['처음부터 거짓이면', '한 번도 안 돌아요', '한 번은 돌아요'],
        ['조건이 적힌 곳', '맨 위', '맨 아래'],
        ['조건에 쓰는 변수', '밖에서 만들어요', '밖에서 만들어요'],
        ['끝의 세미콜론', '안 붙여요', '붙여요'],
        ['알맞은 곳', '0번일 수도 있는 일', '꼭 한 번은 하는 일'],
      ],
    },
    see: ['while', 'do-while', 'break', 'block', 'vs-for-while', 'vs-break-continue'],
    kw: '와일 두와일 차이 do while 한 번은 실행 먼저 실행 후 검사 조건 나중에 반복문 적어도 한 번 변수 안 보임',
  },
  {
    id: 'vs-break-continue', name: 'break / continue / return', ko: '어디까지 끝내나', cat: 'vs', lv: 2, kind: 'vs',
    easy: '끝내는 폭이 달라요. 이번 것만 건너뛰려면 continue, 찾았으니 그만 돌려면 break, 답이 나와서 함수까지 마치려면 return 을 써요.',
    pro: '셋 다 가장 가까운 것에 걸려요. for 안의 switch 에서 break 를 적으면 switch 만 끝나고 반복은 계속돼요. 거기서 continue 를 적으면 switch 를 지나 반복의 다음 차례로 가요. 겹친 반복을 한 번에 나가려면 바깥 반복에 이름표를 붙이거나, 반복을 함수로 빼서 return 해요. try 안에서 셋 가운데 무엇을 만나도 finally 는 돌고 나서 나가요.',
    tips: ['forEach 의 콜백에서는 return 이 continue 노릇을 해요. break 와 continue 를 적으면 SyntaxError 예요.', '함수 밖에서 return 을 적으면 Illegal return statement 가 나요. 반복만 끝낼 거면 break 예요.'],
    code: `function walk(how) {
  const seen = [];
  for (const day of [1, 2, 3]) {
    if (day === 2 && how === 'break') break;
    if (day === 2 && how === 'continue') continue;
    if (day === 2 && how === 'return') return seen;
    seen.push(day);
  }
  // 반복이 끝나면 여기로 와요
  seen.push('끝');
  return seen;
}

console.log(walk('break'));
console.log(walk('continue'));
console.log(walk('return'));`,
    vs: {
      of: ['break', 'continue', 'return'],
      rows: [
        ['끝내는 것', '반복 전체', '이번 차례만', '함수 전체'],
        ['다음에 가는 곳', '반복 바로 아래', '반복의 다음 차례', '부른 곳'],
        ['값 돌려주기', '못 해요', '못 해요', '돼요'],
        ['겹친 반복에서', '안쪽만 끝나요', '안쪽의 다음 차례', '한 번에 다 나가요'],
        ['forEach 안에서', '못 써요', '못 써요', '이번 차례만 끝나요'],
        ['알맞은 곳', '찾았으니 그만할 때', '안 맞는 것을 넘길 때', '답이 나왔을 때'],
      ],
    },
    see: ['break', 'continue', 'return', 'label', 'vs-for-foreach', 'msg-break-outside', 'msg-return-outside'],
    kw: '브레이크 컨티뉴 리턴 차이 반복문 멈추기 건너뛰기 중간에 나가기 이중 반복문 탈출 다음으로 넘어가기 forEach break',
  },
  {
    id: 'vs-plus-template', name: "'글' + 값 / `글 ${값}`", ko: '이어 붙이기, 끼워 넣기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '글과 값을 이어서 한 문장을 만들어요. 값이 하나라도 끼면 백틱으로 감싸고 ${ } 자리에 넣는 쪽이 읽기 쉬워요. + 는 글 두 조각을 그냥 이을 때만 써요.',
    pro: '+ 는 왼쪽부터 셈하다가 글을 만나면 그 뒤를 모두 이어 붙여요. 더하기를 먼저 하려면 괄호가 있어야 해요. ${ } 는 저마다 안을 다 셈한 뒤에 글로 바꿔서 차례를 따질 일이 없어요. 글로 바꾸는 법도 조금 달라요. Temporal 의 날짜를 + 로 이으면 셈하려는 줄 알고 TypeError 가 나는데, ${ } 에 넣으면 2026-12-24 처럼 글로 바뀌어요.',
    tips: ['여러 나라 말로 옮길 글은 조각내지 않아요. 말마다 차례가 달라서, {city} 같은 자리를 둔 온전한 문장을 바꿔 끼워요.', '주소를 만들 때는 둘 다 encodeURIComponent() 를 거쳐요. 값에 & 나 빈칸이 있으면 주소가 깨져요.'],
    code: `const bus = 3;
const walk = 4;
const template = \`합 \${bus + walk}\`;

console.log('합 ' + bus + walk);
console.log(template);

// 값이 여럿이면 따옴표와 + 가 글을 가려요
const city = '제주';
console.log(city + '까지 버스 ' + bus + '번, 걸어서 ' + walk + '분');
console.log(\`\${city}까지 버스 \${bus}번, 걸어서 \${walk}분\`);`,
    vs: {
      of: ['+', '템플릿 리터럴'],
      rows: [
        ['만드는 법', '조각을 차례로 이어요', '자리를 두고 끼워 넣어요'],
        ['안에서 더하기', '괄호로 감싸야 해요', '그대로 적어요'],
        ['줄바꿈', '\\n 을 적어요', '그대로 줄을 바꿔요'],
        ['글 안의 따옴표', '감싼 것과 겹치면 안 돼요', '그대로 적어요'],
        ['심볼을 넣으면', 'TypeError 가 나요', 'TypeError 가 나요'],
        ['알맞은 곳', '글 두 조각 잇기', '값이 끼는 거의 모든 글'],
      ],
    },
    see: ['op-string-concat', 'template-literal', 'why-plus-string', 'array-join', 'vs-quotes', 'encode-uri-component'],
    kw: '문자열 더하기 백틱 템플릿 리터럴 차이 변수 넣기 글자 합치기 문자열 안에 변수 숫자가 붙어서 나옴 달러 중괄호',
  },
  {
    id: 'vs-quotes', name: "'…' / \"…\" / `…`", ko: '따옴표 세 가지', cat: 'vs', lv: 2, kind: 'vs',
    easy: '작은따옴표와 큰따옴표는 뜻이 똑같으니 하나로 정해서 써요. 글 안에 값을 끼우거나 줄을 바꿔야 할 때만 백틱으로 감싸요.',
    pro: "백틱을 못 쓰는 자리가 있어요. import 뒤의 주소, 대괄호 없는 객체의 이름, 맨 위의 'use strict' 는 따옴표여야 해요. JSON 은 큰따옴표만 알아들어요. 작은따옴표나 백틱으로 적으면 코드로는 맞아 보여도 읽을 때 SyntaxError 가 나요. 만들어진 뒤에는 셋이 똑같은 문자열이에요. === 로 견줘도 같고, 빠르기도 따질 만큼 다르지 않아요.",
    tips: ['맥에서 한글 자판이면 백틱 자리에 ₩ 이 찍혀요. 영문 자판으로 바꾸고 숫자 1 왼쪽의 키를 눌러요.', '화면에 ${temp} 라는 글자가 그대로 나오면 작은따옴표나 큰따옴표로 감싼 거예요. 백틱으로 바꿔요.', '여럿이 쓰면 사람마다 따옴표가 달라져요. Prettier 같은 도구를 켜 두면 저장할 때 하나로 맞춰 줘요.'],
    code: `const temp = 18;
const single = '\${temp}도';
const double = "\${temp}도";
const backtick = \`\${temp}도\`;

console.log(single);
console.log(double);
console.log(backtick);

// 감싼 것과 다른 따옴표는 안에 그대로 적어요
console.log("Today's weather");
console.log('class="rain"');
console.log(\`첫째 날 맑음
둘째 날 비\`);`,
    vs: {
      of: ["'…'", '"…"', '`…`'],
      rows: [
        ['값 끼워 넣기', '못 해요', '못 해요', '${ } 로 넣어요'],
        ['줄 바꾸기', '\\n 을 적어요', '\\n 을 적어요', '그대로 바꿔요'],
        ['JSON 에서', '못 써요', '이것만 써요', '못 써요'],
        ['import 의 주소', '돼요', '돼요', '못 써요'],
        ['알맞은 곳', '보통 글', '보통 글, JSON', '값이나 줄바꿈이 든 글'],
      ],
    },
    see: ['string-literal', 'template-literal', 'string-escape', 'json-parse', 'vs-plus-template', 'msg-unterminated-template'],
    kw: '작은따옴표 큰따옴표 백틱 차이 홑따옴표 쌍따옴표 역따옴표 변수가 글자로 나옴 달러 그대로 출력 백틱 입력 방법 억음부호',
  },
  {
    id: 'vs-string-to-string', name: 'String(x) / x.toString()', ko: '빈 값도 바꾸나', cat: 'vs', lv: 2, kind: 'vs',
    easy: '값을 글자로 바꾸는 두 가지예요. null 이나 undefined 가 올 수도 있으면 오류가 안 나는 String(x) 를, 숫자를 2진수나 16진수로 적으려면 x.toString(2) 를 써요.',
    pro: "String 은 어떤 값이든 받는 함수라 빈 값도 'null', 'undefined' 로 적어 줘요. toString 은 x 에 딸린 메서드라서, 딸린 것이 없는 null 에서는 부르는 것부터 실패해요. 숫자, 배열, 날짜는 둘이 똑같이 나와요. String 이 속에서 toString 을 불러 주기 때문이에요. 진법은 toString 만 받아요. String(5, 2) 는 2 를 못 본 척하고 '5' 를 줘요.",
    tips: ["화면에 null 이나 undefined 라는 글자가 보이면 String() 이나 템플릿 리터럴이 바꿔 놓은 거예요. 앞에서 ?? '' 로 걸러요.", '배열을 통째로 글자로 바꿀 때는 ids.map(String) 처럼 이름만 넘겨요. toString 은 이렇게 못 넘겨요.'],
    code: `const memo = null;
const attempt = (fn) => {
  try {
    return fn();
  } catch (e) {
    return e.name;
  }
};

console.log(String(memo));
console.log(attempt(() => memo.toString()));

// 진법은 toString 만 받아요
console.log([(5).toString(2), (255).toString(16)]);
console.log([18, 21].map(String));`,
    vs: {
      of: ['String(x)', 'x.toString()'],
      rows: [
        ['값이 null 이면', "'null' 이라고 적어요", 'TypeError 가 나요'],
        ['진법 고르기', '못 해요', '2 부터 36 까지 돼요'],
        ['숫자 5 를 바로', 'String(5)', '(5).toString()'],
        ['배열, 날짜', '결과가 같아요', '결과가 같아요'],
        ['map 에 넘기기', '이름만 적어요', '함수로 감싸요'],
        ['알맞은 곳', '무엇이 올지 모르는 값', '진법을 바꿀 숫자'],
      ],
    },
    see: ['string-convert', 'to-string-radix', 'type-conversion', 'template-literal', 'vs-parse-int-number', 'msg-read-null'],
    kw: '스트링 투스트링 차이 숫자를 문자로 문자열 변환 toString null 오류 undefined 글자가 나옴 형변환 2진수 16진수',
  },
  {
    id: 'vs-to-fixed-round', name: 'toFixed() / Math.round()', ko: '보여 줄 글, 셈할 숫자', cat: 'vs', lv: 2, kind: 'vs',
    easy: '반올림한 다음 무엇을 할지로 골라요. 화면에 18.0 처럼 자리를 맞춰 보여 주려면 글자를 주는 toFixed 를, 셈에 다시 쓰려면 숫자를 주는 Math.round 를 써요.',
    pro: "toFixed 는 정한 자리만큼 채운 글자를 줘요. Math.round 는 정수만 만들어서, 소수 첫째 자리까지 남기려면 10 을 곱해 반올림하고 다시 10 으로 나눠요. 숫자에는 끝의 0 이 없어서 18.0 은 18 로 보여요. 딱 절반인 음수도 갈려요. -2.5 를 toFixed 는 '-3', Math.round 는 -2 로 만들어요. 1.005 처럼 속에 조금 작게 담긴 수는 둘 다 1.01 이 안 돼요.",
    tips: ['합계는 끝까지 셈한 다음 보여 줄 때 한 번만 반올림해요. 줄마다 반올림해서 더하면 끝자리가 어긋나요.', '쉼표까지 찍을 거면 toFixed 대신 toLocaleString 을 써요. 소수 자리도 함께 정할 수 있어요.'],
    code: `const temp = 18.46;

console.log(temp.toFixed(1));
console.log(Math.round(temp));

// 소수 첫째 자리까지 남긴 숫자
console.log([Math.round(temp * 10) / 10, Number(temp.toFixed(1))]);

const flat = 18;
console.log([flat.toFixed(1), Math.round(flat * 10) / 10]);
console.log([(-2.5).toFixed(0), Math.round(-2.5)]);`,
    vs: {
      of: ['toFixed()', 'Math.round()'],
      rows: [
        ['돌려주는 것', '글자', '숫자'],
        ['남기는 자리', '0 부터 100 까지 골라요', '정수로만'],
        ['모자라는 자리', '0 으로 채워요', '채우지 않아요'],
        ['-2.5', "'-3'", '-2'],
        ['이어서 셈하기', '숫자로 바꿔야 해요', '바로 돼요'],
        ['알맞은 곳', '화면의 기온, 거리', '평균과 점수를 정수로'],
      ],
    },
    see: ['to-fixed', 'math-round', 'why-tofixed-string', 'make-round-to', 'to-locale-string', 'vs-rounding'],
    kw: '투픽스드 반올림 차이 소수점 자르기 소수 둘째 자리 문자열로 나옴 끝에 0 붙이기 자릿수 맞추기 라운드',
  },
  {
    id: 'vs-test-match-exec', name: 're.test() / str.match() / re.exec()', ko: '있나, 모두, 하나 자세히', cat: 'vs', lv: 3, kind: 'vs',
    easy: '셋 다 정규식으로 글을 살펴요. 들어 있는지만 물으면 test, 찾은 글자를 모두 모으려면 g 를 붙인 match, 하나를 자리와 묶음까지 뜯어보려면 exec 를 써요.',
    pro: 'match 는 g 가 있느냐에 따라 다른 것을 줘요. g 가 있으면 찾은 글자만 모은 배열이고, 없으면 exec 와 똑같이 처음 하나의 자리와 묶음을 담아 줘요. test 와 exec 는 정규식에 딸린 메서드라 g 를 붙이면 찾은 자리를 정규식이 기억해요. 그래서 다시 부르면 그다음부터 찾아요. 묶음까지 모두 꺼내려면 exec 를 되풀이하는 대신 matchAll 이 짧아요.',
    tips: ['부르는 쪽이 거꾸로예요. test 와 exec 는 정규식이 앞, match 는 글이 앞이에요. 뒤바꾸면 not a function 이 나요.', '셋 다 일부만 맞아도 찾은 것으로 봐요. 전화번호처럼 글 전체를 확인할 때는 ^ 와 $ 로 앞뒤를 막아요.'],
    code: `const day = '비 3시, 눈 7시';

console.log(/\\d/.test(day));
console.log(day.match(/\\d/g));
console.log(/\\d/.exec(day)[0]);

// exec 에는 찾은 자리와 묶음이 함께 담겨요
const found = /(비|눈) (\\d)시/.exec(day);
console.log([found.index, found[1], found[2]]);

// 못 찾았을 때
const none = '맑음';
console.log([/\\d/.test(none), none.match(/\\d/g), /\\d/.exec(none)]);`,
    vs: {
      of: ['test()', 'match()', 'exec()'],
      rows: [
        ['돌려주는 것', '참, 거짓', '찾은 글자의 배열', '하나의 자세한 결과'],
        ['못 찾으면', 'false', 'null', 'null'],
        ['묶음 ( )', '못 꺼내요', 'g 가 없을 때만', '꺼낼 수 있어요'],
        ['g 를 붙이면', '자리를 기억해요', '모두 모아 줘요', '부를 때마다 다음 것'],
        ['앞에 적는 것', '정규식', '글', '정규식'],
        ['알맞은 곳', '맞는지 확인', '찾은 것 모으기', '하나를 뜯어보기'],
      ],
    },
    see: ['regex-test', 'string-match', 'regex-exec', 'regex-global', 'why-regex-global', 'vs-match-all'],
    kw: '정규식 메서드 차이 테스트 매치 이그젝 글자 들어 있는지 정규표현식 찾기 not a function match null 오류 뭘 써야',
  },
  {
    id: 'vs-match-all', name: 'match(/…/g) / matchAll()', ko: '글자만, 묶음까지', cat: 'vs', lv: 3, kind: 'vs',
    easy: '정규식에 맞는 것을 모두 찾아요. 찾은 글자만 있으면 되면 match 가 짧아요. 날씨와 시각처럼 묶음 ( ) 을 나눠 쓰거나 찾은 자리가 필요하면 matchAll 을 써요.',
    pro: 'g 를 붙인 match 는 묶음을 버리고 찾은 글자만 배열로 줘요. matchAll 은 찾은 것마다 글자, 묶음, 자리(index)를 담은 결과를 하나씩 내놓아요. 배열이 아니라 이터레이터라서 for…of 로 돌거나 [...글.matchAll(re)] 로 펼쳐서 써요. Array.from 의 둘째 자리에 함수를 넣으면 펼치면서 바로 바꿀 수 있어요. 이름 붙인 묶음 (?<sky>…) 은 결과의 groups 에 들어 있어요.',
    tips: ['정규식에 묶음이 있는데 결과에 안 보이면 match 에 g 가 붙어 있어요. matchAll 로 바꿔요.', "겹친 것은 둘 다 한 번만 찾아요. '비비비' 에서 '비비' 는 하나예요."],
    code: `const day = '비 3시, 눈 7시';
const re = /(비|눈) (\\d)시/g;

console.log(day.match(re));
console.log([...day.matchAll(re)][0]);

// 묶음이 따로 나와서 바로 나눠 담아요
for (const [, sky, hour] of day.matchAll(re)) {
  console.log(\`\${hour}시에는 \${sky}\`);
}

// 못 찾으면 하나는 null, 하나는 빈 목록이에요
console.log(['맑음'.match(re), [...'맑음'.matchAll(re)]]);`,
    vs: {
      of: ['match(/…/g)', 'matchAll()'],
      rows: [
        ['묶음 ( )', '버려져요', '찾은 것마다 들어 있어요'],
        ['찾은 자리', '알 수 없어요', 'index 로 알아요'],
        ['돌려주는 것', '글자의 배열', '하나씩 꺼내는 이터레이터'],
        ['못 찾으면', 'null', '빈 이터레이터'],
        ['g 를 빼면', '처음 하나만 자세히 줘요', 'TypeError 가 나요'],
        ['알맞은 곳', '해시태그 모으기, 개수 세기', '날짜, 시각을 나눠 읽기'],
      ],
    },
    see: ['string-match', 'string-match-all', 'regex-groups', 'regex-named-group', 'msg-match-all-global', 'vs-test-match-exec'],
    kw: '매치 매치올 차이 정규식 모두 찾기 그룹 캡처 여러 개 꺼내기 괄호 묶음 안 나옴 이터레이터 전부 찾기',
  },
  {
    id: 'vs-replace-all', name: 'replace() / replaceAll()', ko: '처음 하나만, 모두', cat: 'vs', lv: 2, kind: 'vs',
    easy: '찾은 글자를 바꾼 새 글을 줘요. 정해진 글자를 모두 바꾸려면 replaceAll, 맨 앞 하나만 바꾸거나 정규식으로 찾아 바꾸려면 replace 를 써요.',
    pro: "글자로 찾을 때만 둘이 갈려요. 정규식을 주면 몇 개를 바꿀지는 g 가 정해요. replace 도 g 가 있으면 모두 바꾸고, replaceAll 은 g 가 없으면 TypeError 로 알려 줘요. replaceAll('.', ',') 은 점을 글자 그대로 봐서, 정규식으로 적을 때처럼 역슬래시를 빠뜨릴 일이 없어요. 바꿀 자리에는 둘 다 함수를 넣을 수 있고, 찾을 때마다 불러서 돌려준 글로 바꿔요.",
    tips: ["사용자가 적은 글로 바꿀 때는 () => text 처럼 함수로 넘겨요. 글로 넘기면 안에 든 $& 를 ‘찾은 글자’ 로 읽어요.", "바꾼 자리는 다시 안 봐요. '---' 에서 '--' 를 '-' 로 모두 바꿔도 '--' 가 남아요."],
    code: `const date = '2026-12-24';

console.log(date.replace('-', '.'));
console.log(date.replaceAll('-', '.'));

// 정규식이면 g 가 모두 바꾸라는 뜻이에요
console.log(date.replace(/\\d/g, '0'));
try {
  date.replaceAll(/\\d/, '0');
} catch (e) {
  console.log(\`g 가 없으면 \${e.name}\`);
}`,
    vs: {
      of: ['replace()', 'replaceAll()'],
      rows: [
        ['글자로 찾으면', '처음 하나만 바꿔요', '모두 바꿔요'],
        ['정규식에 g 가 있으면', '모두 바꿔요', '모두 바꿔요'],
        ['정규식에 g 가 없으면', '처음 하나만 바꿔요', 'TypeError 가 나요'],
        ['원본', '그대로예요', '그대로예요'],
        ['알맞은 곳', '맨 앞 하나, 정규식으로 바꾸기', '하이픈, 쉼표를 모두 바꾸기'],
      ],
    },
    see: ['string-replace', 'string-replace-all', 'why-replace-first', 'regex-global', 'regex-replace-fn', 'vs-match-all'],
    kw: '리플레이스 리플레이스올 차이 전부 바꾸기 모두 치환 하나만 바뀜 문자열 치환 하이픈 제거 쉼표 제거 글자 지우기',
  },
  {
    id: 'vs-split-spread', name: "str.split('') / [...str]", ko: '이모지가 깨지나', cat: 'vs', lv: 2, kind: 'vs',
    easy: '글을 한 글자씩 나눠 배열로 만들어요. 이모지가 들어올 수 있으면 반으로 안 갈리는 [...str] 로 펼쳐요. 쉼표나 빈칸에서 자르는 일은 split 만 할 수 있어요.',
    pro: "split('') 은 글자를 담은 칸(UTF-16)마다 자르고, 펼치기는 글자마다 매긴 번호(코드 포인트)대로 꺼내요. 한글과 영어는 한 칸에 한 글자라 둘이 똑같아요. 두 칸을 쓰는 이모지에서 split('') 만 반쪽 둘을 내놓아요. 펼치기도 다 되는 것은 아니에요. 국기나 가족처럼 여럿을 이어 만든 이모지는 다시 나뉘어요. 보이는 글자대로 나누려면 Intl.Segmenter 를 써요.",
    tips: ['글을 뒤집거나 자른 뒤에 깨진 네모나 물음표가 보이면, 코드에서 split(\'\') 이나 slice 를 찾아봐요.', '맥에서 온 파일 이름은 한글이 낱자로 풀려 있을 수 있어요. 펼치기 전에 normalize() 로 모아요.'],
    code: `const sky = '밤🌙';

console.log(sky.split(''));
console.log([...sky]);

// 뒤집어도 이모지가 온전해요
console.log([...sky].reverse().join(''));

// 정한 글자에서 자르는 일은 split 이 해요
console.log('서울,부산,제주'.split(','));`,
    vs: {
      of: ["split('')", '[...str]'],
      rows: [
        ['나누는 단위', '글자를 담은 칸', '글자 하나'],
        ['이모지', '반쪽 둘로 깨져요', '거의 그대로 남아요'],
        ['한글, 영어', '한 글자씩', '한 글자씩'],
        ['국기 이모지', '깨져요', '둘로 나뉘어요'],
        ['자를 글자 정하기', '돼요', '못 해요'],
        ['알맞은 곳', '쉼표, 빈칸에서 자르기', '한 글자씩 나누고 세기'],
      ],
    },
    see: ['string-split', 'string-iterate', 'intl-segmenter', 'why-emoji-length', 'string-normalize', 'op-spread'],
    kw: '문자열 배열로 한 글자씩 나누기 차이 이모지 깨짐 글자 깨짐 네모로 나옴 문자열 뒤집기 글자 수 세기 스플릿 펼치기',
  },
  {
    id: 'vs-length-size', name: 'length / size', ko: '개수를 묻는 두 이름', cat: 'vs', lv: 2, kind: 'vs',
    easy: '둘 다 몇 개인지 알려 줘요. 차례로 늘어놓은 배열과 글자는 length, 겹치지 않게 모은 Map 과 Set 은 size 를 읽어요. 바꿔 적으면 오류 없이 undefined 가 나와요.',
    pro: 'length 는 가장 큰 자리 번호에 1 을 더한 값이고, size 는 든 것을 센 값이에요. 그래서 빈 배열에 list[9] 하나만 넣어도 length 는 10 이 돼요. 배열의 length 는 줄여서 뒤를 잘라 낼 수 있지만, size 는 읽기만 되고 비우려면 clear() 를 불러요. 파일과 Blob 의 size 는 개수가 아니라 바이트 수예요. 객체에는 둘 다 없어서 Object.keys() 로 이름을 모은 뒤 세요.',
    tips: ['배열을 Set 으로 바꾼 뒤 if (list.length) 를 그대로 두면 늘 비었다고 나와요. length 를 모두 찾아 size 로 고쳐요.', 'querySelectorAll 의 결과, 고른 파일들(files), arguments 는 배열이 아니어도 length 로 세요.'],
    code: `const cities = ['서울', '부산', '제주'];
const temps = new Map([['서울', 3], ['제주', 12]]);

console.log(cities.length);
console.log(temps.size);
console.log(temps.length);

// 배열은 length 를 줄여서 자를 수 있어요
cities.length = 1;
console.log(cities);
temps.clear();
console.log(\`비운 뒤 \${temps.size}\`);`,
    vs: {
      of: ['length', 'size'],
      rows: [
        ['쓰는 곳', '배열, 문자열, NodeList', 'Map, Set'],
        ['뜻', '마지막 자리 번호 + 1', '든 것의 수'],
        ['값을 넣어 줄이기', '배열은 돼요', '못 해요'],
        ['비우는 법', 'length = 0', 'clear()'],
        ['파일에서', '몇 개 골랐는지', '몇 바이트인지'],
        ['잘못 적으면', 'undefined', 'undefined'],
      ],
    },
    see: ['array-length', 'string-length', 'map', 'set', 'object-keys', 'vs-array-set'],
    kw: '길이 크기 개수 차이 렝스 사이즈 몇 개인지 Map 개수 Set 개수 undefined 나옴 객체 개수 비었는지 확인',
  },
  {
    id: 'vs-keys-values', name: 'keys() / values() / entries()', ko: '이름만, 값만, 둘 다', cat: 'vs', lv: 2, kind: 'vs',
    easy: '객체에 든 것을 목록으로 꺼내요. 이름만 늘어놓거나 셀 때는 keys, 값만 더하거나 견줄 때는 values, 이름과 값을 함께 보여 줄 때는 entries 를 써요.',
    pro: 'Object.keys(temps) 처럼 객체에 쓰면 그때의 모습을 배열로 베껴 줘요. 그래서 map 과 filter 를 바로 이어 써요. 배열과 Map, Set 에는 메서드로 붙어 있어서 temps.keys() 로 불러요. 이쪽은 배열이 아니라 하나씩 꺼내는 이터레이터라, 배열 메서드를 쓰려면 [...temps.keys()] 로 펼쳐요. 셋의 차례는 늘 같아서 keys 의 첫째와 values 의 첫째가 한 짝이에요.',
    tips: ['보통 객체에 temps.keys() 라고 적으면 not a function 이 나요. 객체는 Object.keys(temps) 예요.', '값만 고쳐서 다시 객체로 만들 때는 entries 로 풀고 map 으로 고친 다음 Object.fromEntries 로 묶어요.'],
    code: `const temps = { 서울: 3, 제주: 12 };

console.log(Object.keys(temps));
console.log(Object.values(temps));
console.log(Object.entries(temps));

for (const [city, temp] of Object.entries(temps)) {
  console.log(\`\${city} \${temp}도\`);
}

// 배열에서는 이름 자리에 번호가 나와요
const cities = ['서울', '제주'];
console.log([[...cities.keys()], [...cities.entries()]]);`,
    vs: {
      of: ['keys', 'values', 'entries'],
      rows: [
        ['나오는 것', '이름', '값', '[이름, 값] 짝'],
        ['배열에 쓰면', '자리 번호', '값', '[번호, 값] 짝'],
        ['많이 하는 일', '세기, 이름 늘어놓기', '더하기, 가장 큰 값', '표로 적기, 고치기'],
        ['다시 객체로', '값을 잃어요', '이름을 잃어요', '되돌릴 수 있어요'],
        ['알맞은 곳', '이름만 필요할 때', '값만 필요할 때', '둘 다 필요할 때'],
      ],
    },
    see: ['object-keys', 'object-values', 'object-entries', 'object-from-entries', 'map-iterate', 'vs-for-of-in'],
    kw: '키즈 밸류즈 엔트리즈 차이 객체 반복 객체 돌기 키 목록 값 목록 키와 값 같이 not a function 객체를 배열로',
  },
  {
    id: 'vs-in-has-own', name: 'in / Object.hasOwn()', ko: '물려받은 것도 세나', cat: 'vs', lv: 3, kind: 'vs',
    easy: '객체에 그 이름이 있는지 물어요. 내가 넣은 것만 보려면 Object.hasOwn 을, 브라우저에 그 기능이 있는지처럼 물려받은 것까지 보려면 in 을 써요.',
    pro: "빈 객체에도 toString 과 constructor 가 있다고 나오는 것은 프로토타입에서 물려받아서예요. 그래서 낱말을 세는 객체에 in 을 쓰면 사용자가 ‘constructor’ 를 적었을 때 틀려요. 거꾸로 navigator.share 같은 브라우저 기능은 프로토타입에 붙어 있어서, hasOwn 으로 물으면 있어도 거짓이 나와요. 이때는 'share' in navigator 로 물어요. 둘 다 이름만 봐서 값이 undefined 여도 참이에요.",
    tips: ['bag.memo !== undefined 로 물으면, 이름은 있는데 값이 빈 것을 없다고 해요.', '글에 낱말이 있는지는 in 으로 못 물어요. TypeError 가 나니 includes() 를 써요.'],
    code: `const bag = { umbrella: 1, memo: undefined };

console.log('toString' in bag);
console.log(Object.hasOwn(bag, 'toString'));

// 값이 비어도 이름이 있으면 둘 다 참이에요
console.log(['memo' in bag, Object.hasOwn(bag, 'memo')]);

// 클래스의 메서드는 물려받은 거예요
class Place {
  open() {}
}
const park = new Place();
console.log(['open' in park, Object.hasOwn(park, 'open')]);`,
    vs: {
      of: ['in', 'Object.hasOwn()'],
      rows: [
        ['물려받은 이름', '있다고 해요', '없다고 해요'],
        ['값이 undefined', '있다고 해요', '있다고 해요'],
        ['#이름 묻기', '클래스 안에서 돼요', '못 해요'],
        ['null 에 물으면', 'TypeError 가 나요', 'TypeError 가 나요'],
        ['알맞은 곳', '브라우저 기능이 있는지', '내가 넣은 이름이 있는지'],
      ],
    },
    see: ['op-in', 'object-has-own', 'has-own-property', 'op-private-in', 'prototype', 'msg-in-operator'],
    kw: '인 연산자 hasOwnProperty 차이 속성 있는지 확인 키 존재 여부 객체에 키 있는지 물려받은 속성 프로토타입 toString',
  },
  {
    id: 'vs-assign-spread', name: 'Object.assign() / { ...a }', ko: '원본에 넣기, 새로 만들기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '두 객체를 합쳐요. 원본을 두고 합친 새 객체가 필요하면 { ...a, ...b } 로 펼치고, 이미 쓰고 있는 그 객체를 채워야 할 때만 Object.assign(a, b) 를 써요.',
    pro: 'Object.assign 은 첫째 객체에 = 로 하나씩 넣는 것과 같아요. 그래서 그 객체를 보고 있던 다른 곳에서도 바뀌고, 세터가 있으면 불려요. 이것이 꼭 맞는 곳이 el.style 이에요. 새 객체로 갈아 끼울 수 없으니, Object.assign(el.style, …) 로 여러 값을 한 번에 넣어요. 펼치기는 늘 새 객체를 만들고 세터를 안 불러요. 안에 든 객체를 함께 쓰는 것은 둘이 같아요.',
    tips: ['Object.assign({}, a, b) 처럼 첫 자리가 빈 객체면 펼치기와 결과가 같아요. 펼치기가 없던 때의 코드에서 자주 보여요.', 'React 의 상태는 펼쳐서 새 객체로 만들어요. 같은 객체를 돌려주면 바뀐 줄 모르고 다시 안 그려요.'],
    code: `const a = { city: '제주' };
const b = { days: 3 };

console.log(Object.assign(a, b) === a);
console.log({ ...a, ...b } === a);

// 앞의 a 에는 days 가 들어가 있어요
console.log(Object.keys(a));

// 세터가 있으면 assign 만 불러요
const day = {
  set temp(value) {
    console.log(\`세터가 받은 값 \${value}\`);
  },
};
Object.assign(day, { temp: 18 });
console.log({ ...day, temp: 21 });`,
    vs: {
      of: ['Object.assign()', '{ ...a }'],
      rows: [
        ['바뀌는 것', '첫째로 넣은 객체', '없어요, 새로 만들어요'],
        ['같은 이름이 있으면', '뒤의 것이 이겨요', '뒤의 것이 이겨요'],
        ['세터가 있으면', '불러요', '안 불러요'],
        ['안쪽 객체', '함께 써요', '함께 써요'],
        ['알맞은 곳', 'el.style 처럼 그 객체를 채우기', '원본을 두고 합치기'],
      ],
    },
    see: ['object-assign', 'op-spread', 'object-copy', 'why-spread-order', 'why-shallow-copy', 'vs-shallow-deep'],
    kw: '객체 합치기 병합 차이 어사인 스프레드 전개 연산자 원본이 바뀜 머지 merge 객체 복사 스타일 여러 개 한 번에',
  },
  {
    id: 'vs-freeze-seal', name: 'Object.freeze() / Object.seal()', ko: '값까지 막나', cat: 'vs', lv: 3, kind: 'vs',
    easy: '객체를 함부로 못 바꾸게 막아요. 설정처럼 값까지 그대로여야 하면 freeze, 칸은 정해 두고 값은 바꿔 가며 쓸 거면 seal 을 써요.',
    pro: '둘 다 더하기와 지우기를 막고, freeze 는 값을 바꾸는 일까지 막아요. 막힌 일을 했을 때 알려 주는 것은 엄격 모드예요. 모듈과 클래스 안에서는 TypeError 가 나지만, 보통 스크립트에서는 조용히 넘어가서 왜 안 바뀌는지 찾기 어려워요. 막는 것은 맨 바깥 한 겹이에요. 얼린 객체 안의 배열에는 여전히 push 가 돼요. 얼린 것은 Object.isSealed 로 물어도 참이에요.',
    tips: ['한번 막으면 풀 수 없어요. 고쳐 쓰려면 { ...settings } 로 새 객체를 만들어요.', 'TypeScript 의 readonly 는 적을 때만 막아요. 돌아가는 동안에도 막으려면 freeze 예요.'],
    code: `const frozen = Object.freeze({ temp: 18 });
const sealed = Object.seal({ temp: 18 });

// 보통 스크립트에서는 막혀도 조용히 넘어가요
frozen.temp = 21;
sealed.temp = 21;

console.log(frozen.temp);
console.log(sealed.temp);

// 더하기와 지우기는 둘 다 막혀요
sealed.sky = '비';
delete sealed.temp;
console.log([Object.keys(frozen), Object.keys(sealed)]);

const trip = Object.freeze({ bag: ['지도'] });
trip.bag.push('우산');
console.log(\`얼려도 안쪽은 바뀌어요: \${trip.bag}\`);`,
    vs: {
      of: ['freeze()', 'seal()'],
      rows: [
        ['값 바꾸기', '막아요', '돼요'],
        ['새로 더하기', '막아요', '막아요'],
        ['지우기', '막아요', '막아요'],
        ['안에 든 객체', '안 막아요', '안 막아요'],
        ['알맞은 곳', '바뀌면 안 되는 설정', '칸이 정해진 입력 값'],
      ],
    },
    see: ['object-freeze', 'object-seal', 'object-is-frozen', 'strict-mode', 'idea-immutability', 'msg-read-only'],
    kw: '프리즈 실 차이 객체 잠그기 못 바꾸게 읽기 전용 상수 객체 불변 값이 안 바뀜 수정 금지 얼리기 봉인',
  },
  {
    id: 'vs-json-clone', name: 'JSON 으로 복사 / structuredClone()', ko: '날짜가 남아 있나', cat: 'vs', lv: 2, kind: 'vs',
    easy: '안쪽까지 통째로 베끼는 두 가지예요. 사본을 만들 때는 날짜와 빈 값까지 살리는 structuredClone 을 써요. JSON 은 저장하거나 서버로 보내려고 글자로 바꿀 때 써요.',
    pro: 'JSON 은 글자로 적었다가 다시 읽는 길이라, 글자로 못 적는 것은 바뀌거나 빠져요. structuredClone 은 값을 종류째 베껴서 날짜, Map, Set 이 그대로 남아요. 함수를 만나면 거꾸로예요. JSON 은 말없이 빼고 structuredClone 은 DataCloneError 로 멈춰요. 클래스로 만든 객체는 둘 다 메서드 없는 보통 객체가 돼요. 그런 것은 클래스에 복사하는 메서드를 만들어 둬요.',
    tips: ['옛 코드의 JSON.parse(JSON.stringify(x)) 를 바꾸기 전에 x 에 함수가 있는지 봐요. 조용하던 곳에서 오류가 날 수 있어요.', 'Vue 의 상태처럼 Proxy 로 감싼 객체는 structuredClone 이 못 베껴요. 보통 객체로 풀어서 넣어요.'],
    code: `const trip = {
  start: new Date(2026, 11, 24),
  memo: undefined,
  places: new Set(['바다']),
};
const json = JSON.parse(JSON.stringify(trip));
const clone = structuredClone(trip);

console.log(typeof json.start);
console.log(typeof clone.start);

console.log([Object.keys(json), Object.keys(clone)]);
console.log([json.places, clone.places]);

try {
  structuredClone({ show() {} });
} catch (e) {
  console.log(\`함수가 있으면 \${e.name}\`);
}`,
    vs: {
      of: ['JSON', 'structuredClone()'],
      rows: [
        ['날짜', '글자가 돼요', '날짜 그대로예요'],
        ['undefined', '이름째 빠져요', '그대로예요'],
        ['Map, Set', '빈 객체가 돼요', '그대로예요'],
        ['함수가 있으면', '말없이 빠져요', '오류로 멈춰요'],
        ['자기를 가리키면', '오류로 멈춰요', '그대로 베껴요'],
        ['알맞은 곳', '저장하기, 서버로 보내기', '사본 만들기'],
      ],
    },
    see: ['structured-clone', 'json-stringify', 'why-json-date', 'why-json-lost', 'msg-not-cloneable', 'vs-shallow-deep'],
    kw: '깊은 복사 방법 차이 딥 카피 JSON.parse JSON.stringify 복사 날짜가 문자열로 스트럭처드 클론 객체 복제 deep copy',
  },
  {
    id: 'vs-flat-flat-map', name: 'flat() / flatMap()', ko: '펴기만, 바꾸며 펴기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '배열 속의 배열을 한 겹으로 펴요. 벌써 겹쳐 있는 것을 펴기만 하면 flat, 글을 나누거나 걸러 내면서 배열이 생기는 일이면 flatMap 한 번으로 해요.',
    pro: '글을 나누는 split 이나 거르는 filter 는 값 하나를 배열로 바꿔요. map 에 그런 함수를 넣으면 배열이 겹치니 뒤에 flat() 을 붙이게 되는데, 그 둘을 합친 것이 flatMap 이에요. 함수가 배열을 안 돌려주면 map 과 똑같아요. 펴는 깊이는 늘 한 겹이라 두 겹이 남을 수 있어요. 더 깊이 겹친 것은 flat(2) 나 flat(Infinity) 로 끝까지 펴요.',
    tips: ['map 의 결과가 [[…], […]] 로 겹쳐 나오면 map 을 flatMap 으로 바꿔요. 다른 곳은 안 고쳐도 돼요.', '거르기만 할 거면 filter 가 읽기 쉬워요. flatMap 은 하나가 여럿으로 늘거나 빠질 때 써요.'],
    code: `const walk = [[2, 5], [7]];
const far = (day) => day.filter((km) => km > 4);

console.log(walk.flat());
console.log(walk.flatMap(far));

// 글을 나누면 배열이 겹쳐요
const trips = ['서울 부산', '제주'];
const cut = (trip) => trip.split(' ');
console.log(trips.map(cut));
console.log(trips.flatMap(cut));

// 두 겹이 넘으면 깊이를 적어요
console.log([[1, [2, [3]]].flat(), [1, [2, [3]]].flat(Infinity)]);`,
    vs: {
      of: ['flat()', 'flatMap()'],
      rows: [
        ['하는 일', '펴기만 해요', '바꾼 다음 펴요'],
        ['넣는 것', '몇 겹 펼지', '바꾸는 함수'],
        ['펴는 깊이', '정할 수 있어요', '늘 한 겹이에요'],
        ['값 빼기, 늘리기', '못 해요', '[] 나 [a, b] 를 돌려줘요'],
        ['원본', '그대로예요', '그대로예요'],
        ['알맞은 곳', '벌써 겹쳐 있는 배열', '글 나누기, 안의 목록 모으기'],
      ],
    },
    see: ['array-flat', 'array-flat-map', 'array-map', 'array-filter', 'string-split', 'vs-map-foreach'],
    kw: '플랫 플랫맵 차이 이중 배열 풀기 중첩 배열 평탄화 배열 합치기 배열 안에 배열 한 겹으로 2차원 배열 펼치기',
  },
  {
    id: 'vs-reduce-loop', name: 'reduce() / for…of', ko: '한 식으로, 돌면서 모으기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '배열을 훑어 값 하나로 모아요. 합계처럼 한 줄로 끝나는 셈은 reduce 로, 도중에 멈추거나 조건이 여럿이거나 기다릴 일이 있으면 for…of 로 적어요.',
    pro: 'reduce 는 값을 내놓는 식이라 const 에 바로 담고 다른 식에 끼워 넣어요. 대신 멈출 수 없어서, 답이 나온 뒤에도 끝까지 돌아요. for…of 는 break 와 continue 가 되고, 안에서 await 로 하나씩 기다리고, 합계와 개수를 함께 모을 수도 있어요. 빠르기는 거의 같으니 한눈에 읽히는 쪽을 골라요. 콜백이 두 줄을 넘기 시작하면 for…of 로 풀 때예요.',
    tips: ['reduce 안에서 모은 객체를 매번 펼쳐 새로 만들면 값이 많을 때 아주 느려져요. 만들어 둔 객체 하나에 넣어요.', '어느 쪽으로 적든 sumCosts 처럼 이름 붙인 함수로 빼면, 읽는 사람은 안을 안 봐도 돼요.'],
    code: `const km = [2, 3, 4];
const add = (sum, n) => sum + n;

// 정한 거리를 넘기 전까지만 걸어요
function useLoop(limit) {
  let sum = 0;
  for (const n of km) {
    if (sum + n > limit) break;
    sum += n;
  }
  return sum;
}

console.log(km.reduce(add, 0));
console.log(useLoop(6));

// 값 둘을 함께 모을 때도 for…of 가 읽기 쉬워요
let total = 0;
let longest = 0;
for (const n of km) {
  total += n;
  longest = Math.max(longest, n);
}
console.log(\`모두 \${total}km, 가장 긴 날 \${longest}km\`);`,
    vs: {
      of: ['reduce()', 'for…of'],
      rows: [
        ['중간에 멈추기', '못 해요', 'break 로 돼요'],
        ['결과 담기', 'const 에 바로', 'let 을 먼저 만들어요'],
        ['여러 값 모으기', '객체로 묶어야 해요', '변수를 더 만들면 돼요'],
        ['하나씩 기다리기', '어려워요', 'await 로 돼요'],
        ['빈 배열이면', '처음 값을 안 주면 오류', '처음 값이 남아요'],
        ['알맞은 곳', '합계처럼 한 줄인 셈', '조건이 여럿인 모으기'],
      ],
    },
    see: ['array-reduce', 'for-of', 'make-sum', 'make-group', 'vs-for-foreach', 'msg-reduce-empty'],
    kw: '리듀스 포오브 차이 합계 구하기 누적 배열 더하기 reduce 언제 reduce 어려움 반복문으로 바꾸기 중간에 멈추기 성능',
  },
  {
    id: 'vs-class-object', name: 'class / 객체 하나', ko: '여럿 찍기, 하나만 두기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '같은 꼴이 몇 개나 필요한지로 골라요. 하나만 있으면 되는 설정이나 도구 모음은 { } 로 바로 적고, 여러 개 만들 거면 class 로 틀을 만들어 new 로 찍어요.',
    pro: '{ } 로 적으면 그 자리에서 하나가 생기고 끝이에요. class 는 틀만 만들고, new 로 부를 때마다 따로 노는 객체가 나와요. 메서드는 틀에 하나만 두고 나눠 써서 천 개를 찍어도 함수는 하나예요. 여럿이 필요한데 this 와 new 가 부담스러우면 객체를 만들어 돌려주는 함수로도 돼요. 처음 값을 검사하거나, 감출 값(#)이 있거나, 다른 틀에서 물려받을 때는 class 가 어울려요.',
    tips: ['new 를 딱 한 번만 부르는 class 는 객체 하나로 줄여도 돼요. 모듈에서 내보내면 어디서나 같은 것을 써요.', '서버에서 받은 JSON 은 보통 객체로 와요. 값만 읽을 거라면 class 로 감싸지 않아도 돼요.'],
    code: `class Bag {
  items = [];

  add(item) {
    this.items.push(item);
  }
}
const mine = new Bag();
const yours = new Bag();
mine.add('지도');

const settings = {
  unit: '도',
  label(temp) {
    return temp + this.unit;
  },
};

console.log(mine.items);
console.log(yours.items);
console.log(settings.label(18));`,
    vs: {
      of: ['class', '{ }'],
      rows: [
        ['몇 개 만드나', 'new 할 때마다 하나씩', '적은 그 하나'],
        ['처음 값', '찍을 때 넣어요', '적은 그대로예요'],
        ['메서드', '하나를 나눠 써요', '그 객체에 붙어 있어요'],
        ['감추는 값(#)', '돼요', '못 해요'],
        ['종류 묻기', 'instanceof 로 돼요', '못 해요'],
        ['알맞은 곳', '사람마다 가방, 게임의 말', '설정, 도구 모음'],
      ],
    },
    see: ['class', 'object-literal', 'new', 'idea-factory', 'idea-singleton', 'vs-static-instance'],
    kw: '클래스 객체 리터럴 차이 언제 클래스 쓰나 인스턴스 여러 개 만들기 싱글턴 하나만 new 필요한가 객체 지향 틀',
  },
  {
    id: 'vs-class-list-name', name: 'classList / className', ko: '하나씩, 통째로', cat: 'vs', lv: 2, kind: 'vs',
    easy: '요소의 class 를 바꿔요. 이름 하나를 더하고 빼거나 켰다 껐다 할 때는 classList 를 써요. className 은 적힌 것을 모두 지우고 새로 정할 때만 써요.',
    pro: 'className 은 class 속성에 적힌 글 전체이고, classList 는 그 글을 이름 하나하나로 다루는 도구예요. add 는 이미 있는 이름이면 넘어가고, toggle 은 둘째 자리의 참 · 거짓으로 켤지 끌지 정해 줘요. className 으로 하나를 더하려면 빈칸까지 챙겨 이어 붙여야 해요. SVG 요소의 className 은 글이 아니라 객체라서 글을 넣어도 안 바뀌고, classList 는 거기서도 똑같이 돼요.',
    tips: ["class 를 모두 뗄 때는 removeAttribute('class') 가 깔끔해요. className = '' 은 빈 class 속성을 남겨요.", 'React 의 className 은 이름만 같아요. 거기서는 붙일 이름을 모두 적은 글을 넘겨요.'],
    html: `<p id="a" class="card">classList 로 더하기</p>
<p id="b" class="card">className 에 넣기</p>`,
    css: `.card {
  padding: 12px;
  border: 2px solid #3451c6;
  border-radius: 8px;
}
.on {
  color: #b3400a;
  font-weight: bold;
}`,
    code: `const byList = document.querySelector('#a');
const byName = document.querySelector('#b');

byList.classList.add('on');
byName.className = 'on';

console.log(byList.className);
console.log(byName.className);`,
    vs: {
      of: ['classList', 'className'],
      rows: [
        ['다루는 단위', '이름 하나', '적힌 글 전체'],
        ['있던 이름', '그대로 둬요', '모두 지워져요'],
        ['하나 더하기', 'add()', '빈칸을 넣어 이어 붙여요'],
        ['켰다 끄기', 'toggle()', '직접 만들어야 해요'],
        ['SVG 요소', '돼요', '글을 못 넣어요'],
        ['알맞은 곳', '켜고 끄는 상태', '통째로 갈아 끼우기'],
      ],
    },
    see: ['class-list', 'class-list-toggle', 'why-classname-overwrite', 'msg-class-token', 'vs-style-class', 'html:attr-class'],
    kw: '클래스리스트 클래스네임 차이 클래스 추가 클래스 제거 클래스가 사라짐 스타일 풀림 add remove toggle SVG 클래스 안됨',
  },
  {
    id: 'vs-getter-method', name: 'get / 메서드', ko: '괄호 없이, 괄호로', cat: 'vs', lv: 2, kind: 'vs',
    easy: '몇 박인지처럼 그 객체의 성질을 읽기만 하면 get 으로 만들어요. 넣을 값이 있거나, 무언가를 바꾸거나, 기다려야 하는 일이면 메서드로 만들어요.',
    pro: 'get 은 속성처럼 읽지만 읽을 때마다 함수가 돌아요. 읽는 쪽에는 그것이 안 보여서, 느리거나 무언가를 바꾸는 일을 숨겨 두면 놀라게 돼요. 괄호는 ‘일을 시킨다’ 는 표시라 그런 일은 메서드가 맞아요. 처음에 보통 속성이던 것을 나중에 셈하는 값으로 바꿀 때는 get 이 좋아요. trip.nights 를 읽던 코드를 하나도 안 고쳐도 되니까요.',
    tips: ['if (trip.isLong) 이 늘 참이면 괄호부터 봐요. 메서드에서 괄호를 빼면 오류 없이 함수가 나오고, 함수는 참으로 쳐요.', 'get 에 괄호를 붙이면 not a function 이 나요. 나온 숫자를 또 부른 셈이에요.'],
    code: `const trip = {
  days: 3,
  get nights() {
    return this.days - 1;
  },
  cost(perNight) {
    return this.nights * perNight;
  },
};

console.log(trip.nights);
console.log(trip.cost(50000));
console.log(typeof trip.cost);

// 읽을 때마다 새로 셈해서 늘 맞아요
trip.days = 5;
console.log(\`이제 \${trip.nights}박\`);`,
    vs: {
      of: ['get', '메서드'],
      rows: [
        ['부르는 꼴', 'trip.nights', 'trip.cost(50000)'],
        ['넣을 값', '못 받아요', '받을 수 있어요'],
        ['괄호를 틀리면', '오류로 알려 줘요', '조용히 함수가 나와요'],
        ['기다리는 일', '안 어울려요', 'async 로 돼요'],
        ['알맞은 곳', '몇 박인지, 이름과 성 합치기', '값 받아 셈하기, 저장하기'],
      ],
    },
    see: ['getter-setter', 'class-getter', 'method', 'property-access', 'msg-not-function', 'vs-static-instance'],
    kw: '게터 메서드 차이 get 언제 쓰나 괄호 없이 호출 getter 속성처럼 계산된 속성 not a function 함수가 찍힘 괄호 빼먹음',
  },
  {
    id: 'vs-static-instance', name: 'static / 인스턴스', ko: '클래스 것, 객체 것', cat: 'vs', lv: 3, kind: 'vs',
    easy: '클래스에 적은 것이 어디에 붙느냐가 달라요. 객체마다 다른 값과 그 값을 쓰는 일은 그냥 적어요. 객체가 없어도 되는 도우미나 모두가 함께 세는 수는 static 으로 적어요.',
    pro: 'static 은 클래스에 하나만 있고 Trip.count 처럼 클래스 이름으로 읽어요. 그냥 적은 것은 new 로 만든 객체에서 읽어요. 안에서 쓰는 this 도 앞의 것은 클래스, 뒤의 것은 그 객체예요. 벌써 많이 써 본 구분이에요. Array.isArray, Object.keys, Date.now 가 static 이에요. 문서에 Array.prototype.map 처럼 prototype 이 끼어 있으면 배열 하나하나에서 부르는 메서드라는 뜻이에요.',
    tips: ['static 메서드에서 this.city 는 undefined 예요. 다룰 객체는 Trip.compare(a, b) 처럼 넣는 값으로 받아요.', '객체를 만드는 다른 길은 static 으로 두면 읽기 쉬워요. Trip.fromText(text) 처럼 이름으로 뜻이 보여요.'],
    code: `class Trip {
  static count = 0;

  constructor(city) {
    this.city = city;
    Trip.count += 1;
  }
}
const jeju = new Trip('제주');
const busan = new Trip('부산');

console.log(Trip.count);
console.log(jeju.city);
console.log(jeju.count);

// 늘 쓰던 것도 이렇게 갈려요
console.log(\`Array.isArray: \${typeof Array.isArray}\`);
console.log(\`Array.map: \${typeof Array.map}\`);`,
    vs: {
      of: ['static', '인스턴스'],
      rows: [
        ['읽는 곳', '클래스 이름에서', '만든 객체에서'],
        ['몇 개 있나', '클래스에 하나', '값은 객체마다 하나'],
        ['안의 this', '클래스', '그 객체'],
        ['new 없이', '쓸 수 있어요', '못 써요'],
        ['늘 보던 것', 'Array.isArray()', 'arr.map()'],
        ['알맞은 곳', '세는 수, 만들어 주는 도우미', '객체마다 다른 값과 일'],
      ],
    },
    see: ['static', 'class', 'prototype', 'class-fields', 'static-block', 'vs-class-object'],
    kw: '스태틱 정적 메서드 인스턴스 메서드 차이 클래스 변수 prototype 뜻 Array.prototype this undefined 공통 값 static 언제',
  },
  {
    id: 'vs-private-underscore', name: '#이름 / _이름', ko: '막는 것, 약속만 한 것', cat: 'vs', lv: 3, kind: 'vs',
    easy: '밖에서 건드리지 말라는 표시예요. # 은 JS 가 정말로 막고, 밑줄은 서로 지키자는 약속일 뿐이에요. 새로 쓰는 클래스라면 # 을, class 가 아닌 객체에서는 밑줄을 써요.',
    pro: '# 은 이름의 일부라 #money 와 money 는 다른 칸이에요. 클래스 밖에서 bag.#money 라고 적으면 돌기도 전에 SyntaxError 가 나고, 대괄호로도 못 꺼내요. _memo 는 보통 속성이라 누구나 읽고 바꾸며 Object.keys 와 JSON 에도 나와요. 막는 힘이 센 만큼 불편한 점도 있어요. 자식 클래스도 부모의 # 은 못 쓰고, structuredClone 으로 베끼면 # 값은 사라져요.',
    tips: ['Vue 처럼 객체를 Proxy 로 감싸는 곳에서는 # 을 읽는 메서드가 TypeError 를 낼 수 있어요.', 'TypeScript 의 private 은 밑줄 쪽에 가까워요. 적을 때만 막고, 돌아가는 JS 에서는 보통 속성이에요.', '크롬 콘솔에서는 살펴보기 쉽게 bag.#money 를 열어 줘요. 페이지의 코드에서는 여전히 막혀요.'],
    code: `class Bag {
  #money = 50000;
  _memo = '비밀';

  pay(cost) {
    this.#money -= cost;
    return this.#money;
  }
}
const bag = new Bag();

console.log(bag['#money']);
console.log(bag._memo);
console.log(Object.keys(bag));

// 클래스가 열어 둔 메서드로만 바꿀 수 있어요
console.log(\`남은 돈 \${bag.pay(12000)}원\`);`,
    vs: {
      of: ['#이름', '_이름'],
      rows: [
        ['밖에서 읽으면', 'SyntaxError 가 나요', '그냥 읽혀요'],
        ['막는 것', 'JS 가 막아요', '사람끼리의 약속이에요'],
        ['Object.keys', '안 나와요', '나와요'],
        ['자식 클래스에서', '못 써요', '쓸 수 있어요'],
        ['쓸 수 있는 곳', 'class 안에서만', '어느 객체에나'],
        ['알맞은 곳', '새로 쓰는 클래스', '보통 객체, 옛 코드'],
      ],
    },
    see: ['private-fields', 'private-methods', 'idea-encapsulation', 'op-private-in', 'closure', 'msg-private-field'],
    kw: '샵 해시 언더바 밑줄 차이 비공개 private 프라이빗 숨기기 외부에서 접근 막기 캡슐화 변수 앞에 샵 변수 앞에 밑줄',
  },
  {
    id: 'vs-debounce-throttle', name: '디바운스 / 스로틀', ko: '다 끝나고, 사이사이', cat: 'vs', lv: 2, kind: 'vs',
    easy: '잇달아 일어나는 일을 덜 하게 해요. 검색어처럼 다 적은 다음 한 번이면 디바운스, 스크롤 위치처럼 이어지는 동안에도 가끔 따라가야 하면 스로틀을 써요.',
    pro: '디바운스는 부를 때마다 타이머를 새로 걸어서, 조용해진 뒤에야 한 번 돌아요. 쉬지 않고 이어지면 끝날 때까지 한 번도 안 돌아요. 스로틀은 먼저 한 번 하고 정한 시간을 쉬어요. 바로 반응하고 이어지는 동안에도 따라가지만, 쉬는 사이에 온 마지막 값은 놓칠 수 있어요. 끝 위치까지 맞아야 하면 쉬는 시간이 끝날 때 한 번 더 하거나 scrollend 이벤트를 함께 써요.',
    tips: ['단추를 두 번 누르는 것은 둘 다 말고, 누르자마자 disabled 로 막았다가 일이 끝나면 풀어요.', '화면을 그리는 일이면 시간을 정하는 대신 requestAnimationFrame 으로 한 장면에 한 번만 해요.'],
    code: `function debounce(fn, ms) {
  let timer;
  return () => {
    clearTimeout(timer);
    timer = setTimeout(fn, ms);
  };
}
function throttle(fn, ms) {
  let rest;
  return () => {
    if (rest) return;
    fn();
    rest = setTimeout(() => (rest = null), ms);
  };
}
const ran = { debounce: 0, throttle: 0 };
const onType = debounce(() => (ran.debounce += 1), 100);
const onScroll = throttle(() => (ran.throttle += 1), 100);

onType();
onScroll();
console.log(ran.debounce);
console.log(ran.throttle);

// 0.4초 동안 스무 번 더 부르고 잠잠해진 뒤에 세요
for (let i = 1; i <= 20; i++) setTimeout(onType, i * 20);
for (let i = 1; i <= 20; i++) setTimeout(onScroll, i * 20);
setTimeout(() => console.log(ran), 700);`,
    vs: {
      of: ['디바운스', '스로틀'],
      rows: [
        ['도는 때', '잠잠해진 뒤 한 번', '이어지는 동안 띄엄띄엄'],
        ['처음 부르면', '기다려요', '바로 해요'],
        ['쉬지 않고 부르면', '한 번도 안 돌아요', '간격마다 돌아요'],
        ['마지막 값', '잠잠해지면 반영돼요', '놓칠 수 있어요'],
        ['알맞은 곳', '검색 칸, 자동 저장', '스크롤 위치, 마우스 좌표'],
      ],
    },
    see: ['debounce', 'throttle', 'clear-timeout', 'event-scrollend', 'make-live-search', 'request-animation-frame'],
    kw: '디바운싱 쓰로틀링 차이 이벤트 너무 많이 실행 검색 자동완성 요청 줄이기 스크롤 버벅임 입력 멈추면 실행 연속 호출',
  },
  {
    id: 'vs-date-temporal', name: 'Date / Temporal', ko: '옛 날짜, 새 날짜', cat: 'vs', lv: 3, kind: 'vs', html: '',
    easy: '날짜를 다루는 옛 도구와 새 도구예요. Temporal 은 월을 1 부터 세고 원본이 안 바뀌어서 실수가 적어요. 나온 지 얼마 안 된 기능이라, 옛 브라우저도 봐야 하는 곳에는 Date 를 써요.',
    pro: 'Date 는 한 순간의 밀리초 하나로 모든 것을 담아요. 그래서 날짜만 적어도 시각과 시간대가 따라붙고, 표준시로 바뀌며 하루가 밀리기도 해요. Temporal 은 날짜만, 시각만, 시간대까지 든 것을 다른 종류로 나눠서 그럴 일이 없어요. 며칠 뒤는 add, 며칠 사이는 until 로 바로 셈해요. 크롬 144, 파이어폭스 139, 사파리 27.3(2026년 12월)부터 돼요.',
    tips: ['Date 를 달라는 라이브러리와도 같이 써요. date.toTemporalInstant() 로 넘어가고, 밀리초(epochMilliseconds)로 돌아와요.', '같은 날인지는 둘 다 === 로 모르니 toDateString() 과 equals() 로 견줘요. Temporal 은 < 를 쓰면 오류가 나서 compare() 를 써요.'],
    code: `const oldDay = new Date(2026, 11, 24);
const newDay = globalThis.Temporal?.PlainDate.from('2026-12-24');

console.log(oldDay.getMonth());
console.log(newDay?.month);

// 사흘 뒤: 하나는 그 자리에서 바뀌고, 하나는 새 날짜를 줘요
oldDay.setDate(oldDay.getDate() + 3);
console.log(\`Date 원본: \${oldDay.toLocaleDateString('ko-KR')}\`);

if (newDay) {
  const back = newDay.add({ days: 3 });
  console.log(\`Temporal 원본: \${newDay}, 새 날짜: \${back}\`);
} else {
  console.log('이 브라우저는 아직 Temporal 을 지원하지 않아요');
}`,
    vs: {
      of: ['Date', 'Temporal'],
      rows: [
        ['월 세기', '0 부터라 12월이 11', '1 부터라 12월이 12'],
        ['며칠 더하면', '원본이 바뀌어요', '새 날짜를 줘요'],
        ['날짜만 담기', '시각이 꼭 붙어요', 'PlainDate 로 돼요'],
        ['며칠 사이', '밀리초를 나눠 셈해요', 'until() 로 바로 나와요'],
        ['시간대', '내 기기 것과 표준시만', '골라서 담아요'],
        ['되는 곳', '모든 브라우저', '크롬 144, 사파리 27.3 부터'],
      ],
    },
    see: ['date-new', 'temporal', 'temporal-plain-date', 'date-to-temporal', 'why-month-off', 'why-date-mutate'],
    kw: '데이트 템포럴 차이 날짜 라이브러리 대신 월이 하나 작게 나옴 날짜 계산 새 날짜 API 시간대 하루 밀림 불변 날짜',
  },
  {
    id: 'vs-date-performance', name: 'Date.now() / performance.now()', ko: '몇 시인지, 걸린 시간', cat: 'vs', lv: 3, kind: 'vs',
    easy: '몇 시인지와 얼마나 걸렸는지는 다른 물음이에요. 언제인지 적어 두거나 날짜로 바꿀 거면 Date.now 를, 코드가 얼마나 걸리는지 잴 때는 시계를 고쳐도 안 흔들리는 performance.now 를 써요.',
    pro: 'Date.now 는 1970년부터 흐른 시간이고 사용자의 시계를 따라가요. 재는 사이에 시계가 맞춰지면 걸린 시간이 음수로도 나와요. performance.now 는 페이지를 연 때부터 세고 뒤로 가지 않아요. 보안 때문에 크롬은 0.1밀리초, 사파리와 파이어폭스는 1밀리초쯤으로 뭉뚱그려서, 아주 짧은 일은 여러 번 되풀이해 재요. 페이지를 새로 열면 다시 0 부터 세서, 저장해 두거나 다른 기기와 견줄 시각으로는 못 써요.',
    tips: ['requestAnimationFrame 이 넘겨주는 시각은 performance.now 와 견줘요. Date.now 와 빼면 엉뚱한 수가 나와요.', '남은 시간을 셀 때는 Date.now 예요. performance.now 는 컴퓨터가 잠든 동안 멈추는 브라우저가 있어요.'],
    code: `const today = new Date().toDateString();
const isToday = (ms) => new Date(ms).toDateString() === today;

console.log(isToday(Date.now()));
console.log(isToday(performance.now()));

// 페이지를 연 때부터 센 수를 날짜로 바꾸면 1970년이에요
console.log(\`\${new Date(performance.now()).getFullYear()}년\`);

const start = performance.now();
let sum = 0;
for (let i = 0; i < 1_000_000; i++) sum += Math.sqrt(i);
const ms = performance.now() - start;
console.log(\`백만 번 셈하는 데 \${ms.toFixed(1)}밀리초\`);`,
    vs: {
      of: ['Date.now()', 'performance.now()'],
      rows: [
        ['세기 시작한 때', '1970년 1월 1일', '페이지를 연 때'],
        ['알 수 있는 것', '지금이 언제인지', '얼마나 지났는지'],
        ['시계를 고치면', '값이 튀어요', '안 흔들려요'],
        ['소수점 아래', '없어요', '크롬은 있어요'],
        ['날짜로 바꾸기', '돼요', '1970년이 나와요'],
        ['알맞은 곳', '저장할 시각, 남은 시간', '빠르기 재기, 움직임'],
      ],
    },
    see: ['date-now', 'performance-now', 'console-time', 'performance-mark', 'request-animation-frame', 'make-stopwatch'],
    kw: '데이트나우 퍼포먼스나우 차이 시간 측정 실행 시간 재기 코드 속도 타임스탬프 밀리초 얼마나 걸리는지 음수 시간',
  },
  {
    id: 'vs-local-cookie', name: 'localStorage / 쿠키', ko: '서버도 알아야 하나', cat: 'vs', lv: 2, kind: 'vs', html: '',
    easy: '브라우저에 값을 남기는 두 자리예요. 서버가 화면을 만들기 전에 알아야 하는 로그인과 언어는 쿠키에, 이 브라우저만 알면 되는 최근 본 도시는 localStorage 에 둬요.',
    pro: '쿠키는 요청에 실려 가서, 서버가 첫 화면부터 맞춰 보낼 수 있어요. 어둡게 보기를 localStorage 에만 두면 JS 가 늦게 돌 때 밝은 화면이 번쩍여요. 로그인 표시는 HttpOnly 쿠키가 나아요. localStorage 는 페이지에 끼어든 나쁜 스크립트가 바로 읽어 가요. 대신 쿠키는 남의 사이트에서 보낸 요청에도 실릴 수 있어서 SameSite 로 막아요. 하위 도메인끼리 나누는 것도 domain 을 적은 쿠키만 돼요.',
    tips: ['쿠키에 큰 값을 넣으면 그림 하나를 받을 때마다 같이 올라가요. 이름표만 두고 내용은 서버나 localStorage 에 둬요.', "document.cookie 는 = 로 넣어도 다른 쿠키를 안 지워요. 지울 때는 같은 이름과 path 로 max-age=0 을 넣어요."],
    code: `localStorage.setItem('city', '제주');
document.cookie = 'lang=ko; max-age=3600';

console.log(localStorage.getItem('city'));
console.log(document.cookie);

// 쿠키는 한 줄로 와서 이름을 직접 골라내요
document.cookie = 'theme=dark; max-age=3600';
const all = document.cookie.split('; ').map((c) => c.split('='));
console.log(new Map(all).get('theme'));

// 지우는 법도 달라요
localStorage.removeItem('city');
document.cookie = 'lang=; max-age=0';
document.cookie = 'theme=; max-age=0';`,
    vs: {
      of: ['localStorage', '쿠키'],
      rows: [
        ['서버가 아나', '몰라요, 직접 보내요', '요청마다 저절로 가요'],
        ['사라지는 때', '대개 지울 때까지 남아요', 'max-age 로 정해요'],
        ['읽는 법', '이름으로 하나씩', '한 줄로 와서 나눠요'],
        ['JS 에게 감추기', '못 해요', 'HttpOnly 로 돼요'],
        ['하위 도메인과', '못 나눠요', 'domain 을 적으면 나눠요'],
        ['알맞은 곳', '최근 본 도시, 적다 만 글', '로그인, 언어, 첫 화면 테마'],
      ],
    },
    see: ['local-storage', 'cookie', 'idea-cookie-session', 'idea-xss', 'idea-csrf', 'header-set-cookie', 'vs-storage'],
    kw: '로컬스토리지 쿠키 차이 토큰 어디에 저장 로그인 유지 JWT 저장 위치 보안 자동 전송 만료 화면 깜빡임 다크 모드 저장',
  },
  {
    id: 'vs-fetch-xhr', name: 'fetch() / XMLHttpRequest', ko: '새 방법, 옛 방법', cat: 'vs', lv: 3, kind: 'vs', html: '',
    easy: '서버와 주고받는 새 방법과 옛 방법이에요. 새 코드에는 짧은 fetch 를 써요. 큰 파일을 올리면서 몇 퍼센트인지 보여 줄 때만 XMLHttpRequest 를 꺼내요.',
    pro: 'fetch 는 프로미스를 줘서 await 로 이어 적고, 서비스 워커 안에서도 돼요. XMLHttpRequest 는 열고, 이벤트를 걸고, 보내는 차례로 적어요. 아직 남은 장점은 올리기예요. request.upload 의 progress 이벤트가 얼마나 올렸는지 알려 주는데 fetch 에는 그런 이벤트가 없어요. 받는 쪽 진행률은 fetch 도 response.body 를 조금씩 읽으며 셀 수 있어요.',
    tips: ['옛 코드를 바꿀 때는 status 를 보던 줄을 response.ok 로 꼭 옮겨요. 둘 다 404 를 오류로 치지 않아요.', '기다리는 시간을 정하는 법도 달라요. fetch 는 signal 에 AbortSignal.timeout(5000) 을, 옛 방법은 timeout 에 밀리초를 넣어요.'],
    code: `const url = 'data:application/json,{"city":"제주","temp":18}';
const request = new XMLHttpRequest();
request.open('GET', url);
request.responseType = 'json';

request.addEventListener('load', () => {
  console.log('XHR', request.response.city, request.response.temp);
});

// 하나는 기다릴 것을 주고, 하나는 이벤트로 알려 줘요
console.log(fetch(url) instanceof Promise);
console.log(request.send());

async function useFetch() {
  const response = await fetch(url);
  const day = await response.json();
  console.log('fetch', day.city, day.temp);
}
useFetch();`,
    vs: {
      of: ['fetch()', 'XMLHttpRequest'],
      rows: [
        ['결과를 받는 법', '프로미스', 'load 이벤트'],
        ['올리는 진행률', '못 봐요', '볼 수 있어요'],
        ['JSON 읽기', 'response.json()', "responseType 을 'json' 으로"],
        ['멈추기', 'AbortController', 'abort()'],
        ['서비스 워커에서', '돼요', '없어요'],
        ['404 가 오면', '오류로 안 쳐요', '오류로 안 쳐요'],
        ['알맞은 곳', '거의 모든 요청', '올리기 진행률 보여 주기'],
      ],
    },
    see: ['fetch', 'xml-http-request', 'response-object', 'abort-signal-timeout', 'fetch-stream-read', 'why-fetch-404'],
    kw: '페치 엑스에이치알 XHR ajax 에이잭스 차이 서버 통신 업로드 진행률 파일 올리기 퍼센트 비동기 요청 옛날 코드 바꾸기',
  },
  {
    id: 'vs-websocket-sse', name: 'WebSocket / EventSource / 폴링', ko: '누가 먼저 말하나', cat: 'vs', lv: 3, kind: 'vs', norun: true,
    easy: '새 소식을 바로 받는 세 가지예요. 채팅처럼 양쪽이 자주 말하면 WebSocket, 서버가 알려 주기만 하면 EventSource 예요. 몇 분에 한 번이면 다시 묻는 폴링으로 충분해요.',
    pro: '폴링은 여느 요청과 같아서 서버를 안 고쳐도 돼요. 대신 바뀐 것이 없어도 묻고, 바뀐 뒤에도 다음 물음까지 늦어요. EventSource 는 요청 하나를 열어 두고 서버가 글을 흘려보내는 꼴이라 보통 웹 서버로도 돼요. WebSocket 은 HTTP 로 시작해 다른 약속으로 갈아타서, 서버와 중간 장비가 알아들어야 하고 다시 붙는 것도 직접 만들어요. 되는 것 가운데 가장 단순한 것부터 골라요.',
    tips: ['받기는 EventSource 로 하고, 가끔 보낼 말은 fetch 로 따로 보내도 돼요. 작은 채팅은 이것으로도 충분해요.', '폴링 간격은 사람이 언제까지 알아야 하는지로 정해요. 날씨는 10분이면 되고, 가려진 탭에서는 쉬어요.'],
    code: `// 셋 다 이어 줄 서버가 있어야 돌아가요
const socket = new WebSocket('wss://example.com/chat');
const source = new EventSource('/api/weather-live');
const timer = setInterval(ask, 60_000);

// 양쪽에서 아무 때나 말해요
socket.addEventListener('open', () => socket.send('제주는 비가 와요'));
socket.addEventListener('message', (event) => show(event.data));

// 서버만 말하고, 끊기면 저절로 다시 붙어요
source.addEventListener('message', (event) => show(event.data));

// 내가 물을 때만 답해요
async function ask() {
  const response = await fetch('/api/weather');
  show(await response.text());
}

function show(text) {
  console.log(text);
}`,
    vs: {
      of: ['WebSocket', 'EventSource', '폴링'],
      rows: [
        ['말하는 쪽', '양쪽 모두', '서버만', '내가 물을 때만'],
        ['늦는 정도', '거의 없어요', '거의 없어요', '간격만큼 늦어요'],
        ['끊기면', '직접 다시 붙여요', '저절로 다시 붙어요', '다음에 또 물어요'],
        ['받는 것', '글, 이진 자료', '글', '무엇이든'],
        ['서버 준비', '따로 있어야 해요', '조금만 고쳐요', '그대로 써요'],
        ['알맞은 곳', '채팅, 함께 그리기', '알림, 진행 상황', '날씨, 가끔 바뀌는 수'],
      ],
    },
    see: ['websocket', 'event-source', 'polling', 'http-101', 'idea-http', 'broadcast-channel'],
    kw: '웹소켓 SSE 폴링 차이 실시간 알림 채팅 만들기 서버 푸시 새 글 바로 보이기 롱 폴링 양방향 단방향 뭘 써야',
  },
  {
    id: 'vs-style-class', name: 'el.style / class', ko: '셈한 값, 정해 둔 모습', cat: 'vs', lv: 2, kind: 'vs',
    easy: 'JS 로 모습을 바꾸는 두 길이에요. 진행률이나 마우스 자리처럼 그때그때 셈한 값은 el.style 에 넣고, 고른 카드처럼 미리 정해 둔 모습은 class 를 붙여요.',
    pro: 'el.style 에 넣은 값은 태그에 바로 적혀서 CSS 파일의 규칙을 이겨요. 그래서 나중에 CSS 를 고쳐도 그 요소만 안 따라오고, :hover 나 @media 로 바꾸기도 어려워요. 모습은 CSS 에 두고 JS 는 이름만 붙였다 떼면, 색을 바꿀 때 CSS 한 곳만 고치면 돼요. 셈한 값도 --fill 같은 CSS 변수로 넘길 수 있어요. 그러면 그 값을 어디에 쓸지는 여전히 CSS 가 정해요.',
    tips: ["el.style 에 넣은 것을 되돌리려면 el.style.width = '' 로 비워요. 그러면 CSS 에 적어 둔 값이 다시 먹어요.", 'style 에 넣는 줄이 셋을 넘으면 class 로 옮길 때예요. 무엇이 바뀌는지 이름 하나로 읽혀요.'],
    html: `<div class="bar"><i id="fill"></i></div>
<p id="city" class="city">제주 준비</p>`,
    css: `.bar {
  border-radius: 8px;
  background: #dfe4f5;
}
#fill {
  display: block;
  height: 16px;
  border-radius: 8px;
  background: #3451c6;
}
.city {
  padding: 8px 12px;
  border: 2px solid #c9cfdf;
}
.city.done {
  border-color: #1f7a4d;
  color: #1f7a4d;
}`,
    code: `const fill = document.querySelector('#fill');
const city = document.querySelector('#city');

// 준비물 다섯 가지 가운데 셋을 챙겼어요
fill.style.width = \`\${(3 / 5) * 100}%\`;
city.classList.add('done');

console.log(fill.style.width);
console.log(city.className);

// 같은 속성을 둘이 정하면 style 이 이겨요
city.style.color = 'rgb(160, 60, 0)';
console.log(\`글자색은 \${getComputedStyle(city).color}\`);`,
    vs: {
      of: ['el.style', 'class'],
      rows: [
        ['적히는 곳', '태그의 style 속성', 'CSS 파일'],
        ['어울리는 값', '셈해서 나온 값', '미리 정해 둔 모습'],
        ['둘이 부딪치면', '이겨요', '!important 없이는 져요'],
        [':hover, @media', '못 써요', '쓸 수 있어요'],
        ['되돌리기', '빈 글자를 넣어요', '이름을 떼요'],
        ['알맞은 곳', '진행률, 마우스 따라가기', '고른 카드, 열린 메뉴'],
      ],
    },
    see: ['style', 'class-list', 'why-style-empty', 'get-computed-style', 'vs-class-list-name', 'html:attr-style'],
    kw: '스타일 클래스 차이 인라인 스타일 JS 로 CSS 바꾸기 색 바꾸기 el.style 언제 우선순위 진행률 막대 스타일 되돌리기 초기화',
  },
  {
    id: 'vs-create-inner-html', name: 'createElement() / innerHTML', ko: '하나씩 만들기, 글로 넣기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '화면에 새 요소를 넣어요. 사용자가 적은 글이 들어가거나 리스너를 걸 거면 createElement 로 만들어요. 내가 적어 둔 태그 덩어리를 한꺼번에 그릴 때만 innerHTML 이 편해요.',
    pro: 'createElement 는 만든 요소를 변수로 쥐고 있어요. 그래서 글은 textContent 로 넣고, 리스너까지 건 다음 append 로 붙여요. 글 속의 태그는 글자로만 남으니 안전해요. innerHTML 은 적은 글을 HTML 로 읽어요. 짧은 대신 사용자 글이 섞이면 그 안의 태그까지 진짜가 되고, 안에 있던 것은 모두 버려져요. 모양이 복잡한 덩어리를 여러 번 쓸 거면 template 요소에 적어 두고 복사하는 길도 있어요.',
    tips: ['여러 겹을 createElement 로 만들면 길어져요. 요소를 만들어 돌려주는 함수로 빼 두면 두 번째부터는 한 줄이에요.', 'innerHTML 로 그릴 때 사용자 글이 들어갈 곳은 비워 둬요. 그린 다음 querySelector 로 찾아 textContent 로 채우면 안전해요.'],
    html: `<ul id="made"><li>충전기</li></ul>
<ul id="html"><li>충전기</li></ul>`,
    code: `const made = document.querySelector('#made');
const html = document.querySelector('#html');
const kept = made.firstElementChild;
const lost = html.firstElementChild;

// 누가 태그를 섞어 적었어요
const text = '<b>우산</b>';

const item = document.createElement('li');
item.textContent = text;
made.append(item);

html.innerHTML += \`<li>\${text}</li>\`;

// 처음에 있던 줄이 아직 화면에 있나 봐요
console.log(kept.isConnected);
console.log(lost.isConnected);

console.log(\`글자로 남음: \${made.lastElementChild.textContent}\`);
console.log(\`태그로 읽힘: \${html.lastElementChild.textContent}\`);`,
    vs: {
      of: ['createElement()', 'innerHTML'],
      rows: [
        ['사용자가 적은 글', '글자로만 들어가요', '태그로 읽혀서 위험해요'],
        ['있던 내용', '그대로 두고 더해요', '버리고 새로 만들어요'],
        ['리스너 걸기', '만든 변수에 바로', '넣은 뒤 다시 찾아요'],
        ['코드 길이', '요소마다 여러 줄', 'HTML 그대로라 짧아요'],
        ['알맞은 곳', '사용자 글, 한 줄 더하기', '내가 적은 태그 덩어리'],
      ],
    },
    see: ['create-element', 'inner-html', 'why-innerhtml-plus', 'insert-adjacent-html', 'why-html-injected', 'vs-inner-html-text-content'],
    kw: '요소 만들기 태그 추가 방법 차이 크리에이트엘리먼트 이너에이치티엠엘 동적으로 추가 목록에 추가 XSS 안전하게 넣기 돔 추가',
  },
  {
    id: 'vs-remove-hide', name: 'remove() / hidden', ko: '떼어 내기, 가려 두기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '요소를 안 보이게 해요. 지운 여행처럼 다시 쓸 일이 없으면 remove 로 떼어 내고, 열고 닫는 메뉴처럼 또 보여 줄 것은 hidden 으로 가려요.',
    pro: 'hidden 은 문서에 그대로 두고 그리지만 않아요. 그래서 적던 글과 체크가 남고, querySelector 로도 찾아지고, 폼을 보내면 가려 둔 칸의 값까지 함께 가요. remove 는 문서에서 떼어 내니 세어 봐도 빠지고 폼에도 안 실려요. 변수에 담아 뒀다면 append 로 되돌릴 수 있지만 있던 자리는 직접 찾아 줘야 해요. 다시 보여 줄지 잘 모르겠으면 가려 두는 쪽이 쉬워요.',
    tips: ['칸을 가릴 때는 disabled 도 함께 켜요. required 인 빈칸을 가리기만 하면, 화면에 까닭도 안 나온 채 폼이 안 보내져요.', '천천히 사라지게 하려면 움직임이 끝난 다음에 불러요. 둘 다 부르는 그 자리에서 바로 안 보여요.'],
    html: `<p>remove() 로 떼어 낸 폼</p>
<form id="cut">
  <input name="city" value="제주" aria-label="도시">
  <input name="memo" value="바람 많음" aria-label="메모">
</form>
<p>hidden 으로 가려 둔 폼</p>
<form id="hid">
  <input name="city" value="제주" aria-label="도시">
  <input name="memo" value="바람 많음" aria-label="메모">
</form>`,
    code: `const cut = document.querySelector('#cut');
const hid = document.querySelector('#hid');

cut.lastElementChild.remove();
hid.lastElementChild.hidden = true;

console.log(cut.children.length);
console.log(hid.children.length);

// 폼을 보내면 가려 둔 칸도 함께 가요
const names = (form) => [...new FormData(form).keys()].join(', ');
console.log(\`떼어 낸 폼: \${names(cut)}\`);
console.log(\`가려 둔 폼: \${names(hid)}\`);`,
    vs: {
      of: ['remove()', 'hidden'],
      rows: [
        ['문서에서', '빠져요', '그대로 있어요'],
        ['폼을 보내면', '안 실려요', '함께 실려 가요'],
        ['적던 글과 체크', '변수에 담아 둬야 남아요', '남아 있어요'],
        ['되돌리기', '자리를 찾아 다시 넣어요', 'false 로 바꿔요'],
        ['querySelector', '못 찾아요', '찾을 수 있어요'],
        ['알맞은 곳', '지운 여행, 다 본 알림', '열고 닫는 메뉴, 탭'],
      ],
    },
    see: ['remove', 'element-hidden', 'append', 'form-data', 'why-hidden-size', 'css:vs-hide'],
    kw: '삭제 숨기기 차이 요소 지우기 안 보이게 하기 display none 대신 제거 감추기 다시 보이기 폼 숨긴 값 전송 토글',
  },
  {
    id: 'vs-closest-parent', name: 'closest() / parentElement', ko: '조건까지, 한 칸만', cat: 'vs', lv: 2, kind: 'vs',
    easy: '요소의 바깥쪽을 찾아요. 누른 단추가 든 카드처럼 꼭 맞는 것을 찾을 때는 closest 를 써요. 무엇이든 바로 위의 상자 하나면 될 때만 parentElement 를 써요.',
    pro: 'parentElement 는 거기 무엇이 있든 딱 한 칸 위예요. 꾸미려고 단추를 div 로 한 번 더 감싸면, 카드를 가리키던 코드가 이제 그 div 를 가리켜요. parentElement.parentElement 처럼 이어 적은 코드가 잘 깨지는 까닭이에요. closest 는 선택자에 맞을 때까지 올라가서 사이에 무엇이 끼어도 같은 카드를 찾아요. 자기 자신부터 견주니, 단추에서 closest(\'button\') 을 부르면 그 단추가 나와요.',
    tips: ["찾은 카드에서 다시 내려가면 옆 칸도 찾아요. btn.closest('.card').querySelector('.temp') 처럼 이어 적어요.", 'closest 에는 li 같은 태그보다 .card 나 [data-city] 를 적어요. 나중에 태그를 바꿔도 코드가 그대로 돌아요.'],
    html: `<ul>
  <li id="jeju">
    제주 18도
    <span id="tools"><button>담기</button></span>
  </li>
</ul>`,
    code: `const el = document.querySelector('button');

console.log(el.closest('li').id);
console.log(el.parentElement.id);

// 단추를 한 번 더 감싸면 한 칸 위가 달라져요
const box = document.createElement('b');
box.id = 'box';
el.replaceWith(box);
box.append(el);

console.log(\`closest: \${el.closest('li').id}\`);
console.log(\`parentElement: \${el.parentElement.id}\`);`,
    vs: {
      of: ['closest()', 'parentElement'],
      rows: [
        ['어디까지 가나', '맞는 것이 나올 때까지', '딱 한 칸'],
        ['찾는 조건', '선택자로 적어요', '없어요'],
        ['자기 자신', '먼저 견줘요', '안 봐요'],
        ['태그가 더 끼면', '그대로 찾아요', '다른 것이 나와요'],
        ['없으면', 'null', 'null'],
        ['알맞은 곳', '누른 단추가 든 카드', '바로 위 상자 하나'],
      ],
    },
    see: ['closest', 'parent-element', 'event-delegation', 'matches', 'why-target-inner', 'vs-target-current-target'],
    kw: '클로제스트 페런트엘리먼트 부모 요소 찾기 차이 조상 찾기 상위 요소 감싼 요소 parentNode 부모의 부모 이벤트 위임 카드 찾기',
  },
  {
    id: 'vs-onclick-listener', name: 'onclick / addEventListener()', ko: '하나만, 여러 개', cat: 'vs', lv: 2, kind: 'vs',
    easy: '눌렀을 때 할 일을 걸어요. 새 코드에는 여러 개를 걸 수 있는 addEventListener 를 써요. onclick 은 하나만 남으니 혼자 잠깐 시험해 볼 때나 써요.',
    pro: 'onclick 은 함수를 담는 칸 하나예요. 새로 넣으면 먼저 넣은 것이 말없이 사라져서, 다른 파일에서 건 것까지 지울 수 있어요. addEventListener 는 다른 함수를 걸 때마다 목록에 더하고, once 나 passive 같은 옵션도 받아요. 하던 일을 막는 법도 달라요. onclick 에서는 false 를 돌려주면 링크가 안 옮겨 가요. addEventListener 에서는 아무 일도 안 일어나니 event.preventDefault() 를 불러요.',
    tips: ['태그에 적은 onclick="save()" 도 같은 칸이에요. JS 에서 onclick 에 함수를 넣으면 태그에 적은 것은 안 돌아요.', 'on 으로 시작하는 칸이 없는 이벤트도 있어요. DOMContentLoaded 가 그래요. addEventListener 는 어느 이벤트에나 써요.'],
    html: `<button id="a">onclick 둘</button>
<button id="b">addEventListener 둘</button>`,
    code: `const a = document.querySelector('#a');
const b = document.querySelector('#b');
const ran = { onclick: 0, listener: 0 };
const hit = (name) => () => console.log(name, (ran[name] += 1));

// 똑같이 둘씩 걸고 한 번씩 눌러요
a.onclick = hit('onclick');
a.onclick = hit('onclick');
b.addEventListener('click', hit('listener'));
b.addEventListener('click', hit('listener'));
a.click();
b.click();

console.log(ran.onclick);
console.log(ran.listener);`,
    vs: {
      of: ['onclick', 'addEventListener()'],
      rows: [
        ['걸 수 있는 수', '하나', '여러 개'],
        ['또 걸면', '앞의 것이 사라져요', '뒤에 더해져요'],
        ['떼는 법', 'null 을 넣어요', 'removeEventListener()'],
        ['once 같은 옵션', '못 줘요', '줄 수 있어요'],
        ['false 를 주면', '기본 동작을 막아요', '아무 일도 없어요'],
        ['알맞은 곳', '혼자 잠깐 시험하기', '거의 모든 곳'],
      ],
    },
    see: ['add-event-listener', 'remove-event-listener', 'event-click', 'prevent-default', 'why-click-twice', 'why-remove-listener'],
    kw: '온클릭 애드이벤트리스너 차이 클릭 이벤트 거는 법 이벤트 두 개 하나만 실행됨 덮어쓰기 return false onclick 속성 이벤트 핸들러',
  },
  {
    id: 'vs-input-change', name: 'input / change', ko: '끄는 내내, 놓은 뒤에', cat: 'vs', lv: 2, kind: 'vs',
    easy: '슬라이더처럼 끌어서 고르는 칸에서 차이가 커요. 끄는 대로 화면에 미리 보여 줄 때는 input, 손을 놓은 뒤 한 번만 저장할 때는 change 를 써요.',
    pro: '슬라이더를 한 번 끄는 동안 input 은 지나가는 값마다 와서 수십 번이 되기도 해요. 여기에 저장을 걸면 서버에도 그만큼 요청이 가요. change 는 놓은 자리의 값으로 한 번만 와요. 그래서 둘을 함께 걸고, 숫자는 input 에서 바꾸고 저장은 change 에서 하는 것이 흔한 방법이에요. 체크 상자와 select 는 고르는 순간에 값이 정해져서 둘이 잇달아 한 번씩 와요. 이런 칸에는 하나만 걸면 돼요.',
    tips: ['React 의 onChange 는 이름과 달리 input 처럼 움직여요. 글자 하나마다 불리니 저장은 onBlur 나 단추에 걸어요.', '둘 다 부모로 올라가요. 칸마다 걸지 말고 form 에 하나만 걸어도 어느 칸이 바뀌었는지 event.target 으로 알아요.'],
    html: `<label>원하는 기온
  <input id="temp" type="range" min="0" max="30" value="18">
</label>
<output id="now">18도</output>`,
    code: `const temp = document.querySelector('#temp');
const now = document.querySelector('#now');
const count = { input: 0, change: 0 };

temp.addEventListener('input', () => {
  count.input += 1;
  now.textContent = \`\${temp.value}도\`;
});
temp.addEventListener('change', () => {
  count.change += 1;
  console.log(\`\${temp.value}도로 저장해요\`, count);
});

// 손으로 끄는 것을 흉내 내요. 직접 끌어 봐도 돼요
for (const value of [19, 21, 24]) {
  temp.value = value;
  temp.dispatchEvent(new Event('input'));
}
temp.dispatchEvent(new Event('change'));

console.log(count.input);
console.log(count.change);`,
    vs: {
      of: ['input', 'change'],
      rows: [
        ['오는 때', '값이 바뀔 때마다', '값을 다 정했을 때'],
        ['슬라이더', '끄는 내내 와요', '놓으면 한 번 와요'],
        ['체크 상자, select', '고르면 한 번 와요', '고르면 한 번 와요'],
        ['글 칸', '글자마다 와요', '벗어나거나 Enter 를 치면'],
        ['알맞은 곳', '미리보기, 남은 글자 수', '저장하기, 서버에 묻기'],
      ],
    },
    see: ['event-input', 'vs-keydown-input', 'html:input-range', 'debounce', 'vs-debounce-throttle', 'event-delegation'],
    kw: '인풋 체인지 이벤트 차이 슬라이더 값 바뀔 때 저장 여러 번 됨 range 드래그 요청 너무 많이 onchange oninput 리액트 셀렉트 체크박스',
  },
  {
    id: 'vs-scroll-observer', name: 'IntersectionObserver / scroll 이벤트', ko: '들어올 때만, 굴리는 내내', cat: 'vs', lv: 3, kind: 'vs',
    easy: '스크롤에 맞춰 무언가를 할 때 골라요. 요소가 화면에 들어왔는지만 알면 되면 IntersectionObserver, 읽은 만큼 차는 막대처럼 굴린 거리가 필요하면 scroll 이벤트예요.',
    pro: 'scroll 은 굴리는 동안 장면마다 불려요. 그때마다 getBoundingClientRect() 로 자리를 재면 요소가 많을수록 버벅여요. IntersectionObserver 는 재는 일을 브라우저에 맡기고, 처음 걸 때와 들어오거나 나가는 순간에만 불려요. 대신 몇 픽셀이나 굴렸는지는 안 알려 줘요. 굴린 만큼 움직이는 꾸밈뿐이면 JS 없이 CSS 의 animation-timeline 으로도 돼요. 파이어폭스는 159(2026년 10월)부터 되니, 없어도 괜찮은 꾸밈에만 써요.',
    tips: ['그림을 조금 미리 불러오려면 rootMargin 에 200px 을 적어요. 화면에 닿기 200픽셀 앞에서 알려 줘요.', 'scroll 리스너에 passive 를 붙여도 빨라지지 않아요. scroll 은 원래 막을 수 없는 이벤트예요. 스크롤을 막을 수 있는 wheel 이나 touchmove 에서 뜻이 있어요.'],
    html: `<div id="box">
  <p>아래로 굴려 봐요</p>
  <p id="last">마지막 도시, 제주</p>
</div>`,
    css: `#box {
  height: 140px;
  overflow: auto;
  border: 2px solid #c9cfdf;
}
p {
  margin: 0;
  padding: 12px;
}
#last {
  margin-top: 400px;
  background: #fff1cc;
}`,
    code: `const box = document.querySelector('#box');
const last = document.querySelector('#last');
const count = { scroll: 0, seen: 0 };

box.addEventListener('scroll', () => (count.scroll += 1));
new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) count.seen += 1;
}, { root: box }).observe(last);

// 끝까지 부드럽게 굴린 다음 몇 번 불렸는지 봐요
box.scrollTo({ top: 999, behavior: 'smooth' });
setTimeout(() => console.log(count), 1500);`,
    vs: {
      of: ['IntersectionObserver', 'scroll 이벤트'],
      rows: [
        ['불리는 때', '처음 걸 때, 들어오고 나갈 때', '굴리는 동안 계속'],
        ['알려 주는 것', '얼마나 보이는지', '굴렸다는 것만'],
        ['자리 재기', '브라우저가 해 줘요', '직접 재야 해요'],
        ['굴린 거리', '못 알아요', 'scrollTop 으로 읽어요'],
        ['알맞은 곳', '늦게 불러오기, 나타나는 글', '읽은 만큼 차는 막대'],
      ],
    },
    see: ['intersection-observer', 'event-scroll', 'event-scrollend', 'make-scroll-progress', 'css:animation-timeline', 'vs-debounce-throttle'],
    kw: '스크롤 이벤트 옵저버 차이 스크롤 버벅임 무한 스크롤 보일 때 실행 화면에 들어오면 지연 로딩 스크롤 애니메이션 성능',
  },
  {
    id: 'vs-css-js-animation', name: 'el.animate() / CSS 애니메이션', ko: '움직임을 어디에 적나', cat: 'vs', lv: 3, kind: 'vs',
    easy: '늘 똑같은 움직임은 CSS 에 적고 class 만 붙여요. 가는 거리를 그때 셈해야 하거나 중간에 멈추고 되감아야 하면 el.animate 를 써요.',
    pro: '빠르기는 거의 같아요. transform 과 opacity 를 움직이면 둘 다 매끄러워요. 다른 것은 다루는 법이에요. el.animate 가 돌려준 객체로는 멈추고, 되감고, finished 를 기다릴 수 있어요. CSS 쪽은 animationend 이벤트로 끝을 알아요. 움직임을 줄여 달라고 설정한 사람을 챙기는 일은 CSS 가 쉬워요. @media 한 곳에 적으면 되는데, el.animate 는 matchMedia() 로 직접 물어보고 불러야 해요.',
    tips: ['CSS 로 적은 움직임도 el.getAnimations() 로 꺼내면 pause() 와 currentTime 으로 멈추고 되감을 수 있어요.', '손을 올리면 커지는 정도는 CSS transition 한 줄이면 돼요. JS 를 부를 일이 아니에요.'],
    html: `<p><span id="css" class="ball">CSS</span></p>
<p><span id="js" class="ball">JS</span></p>`,
    css: `.ball {
  display: inline-block;
  padding: 8px 12px;
  border-radius: 8px;
  background: #dfe4f5;
}
.go {
  animation: slide 1s 2 alternate;
}
@keyframes slide {
  to {
    translate: 120px;
  }
}`,
    code: `const css = document.querySelector('#css');
const js = document.querySelector('#js');

css.classList.add('go');
const far = js.parentElement.clientWidth - js.offsetWidth;
const move = js.animate({ translate: \`\${far}px\` }, {
  duration: 1000,
  iterations: 2,
  direction: 'alternate',
});

css.addEventListener('animationend', () => console.log('CSS 끝'));
move.finished.then(() => console.log(\`JS 끝, \${far}px 다녀왔어요\`));`,
    vs: {
      of: ['el.animate()', 'CSS 애니메이션'],
      rows: [
        ['적어 두는 곳', 'JS 안', 'CSS 의 @keyframes'],
        ['그때 셈한 값', '바로 넣어요', 'CSS 변수로 넘겨요'],
        ['멈추고 되감기', 'pause(), reverse()', '멈추기만 쉬워요'],
        ['끝난 것 알기', 'finished 를 기다려요', 'animationend 이벤트'],
        ['움직임 줄이기', 'matchMedia() 로 물어봐요', '@media 에 적어요'],
        ['알맞은 곳', '거리가 그때 정해지는 것', '나타나기, 도는 표시'],
      ],
    },
    see: ['element-animate', 'event-animationend', 'match-media', 'vs-timeout-raf', 'css:animation', 'css:vs-transition-animation'],
    kw: '애니메이션 JS CSS 차이 자바스크립트로 움직이기 웹 애니메이션 API 뭐가 빠른가 키프레임 멈추기 되감기 끝나면 실행 성능',
  },
  {
    id: 'vs-confirm-dialog', name: 'confirm() / <dialog>', ko: '멈추고 묻기, 띄워 묻기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '정말 지울지 되물어요. 실제 서비스에는 마음대로 꾸미고 뒤의 화면도 안 멈추는 dialog 를 써요. confirm 은 한 줄이면 되니 혼자 쓰는 도구나 잠깐 시험할 때 써요.',
    pro: 'confirm 은 답을 고를 때까지 페이지의 JS 를 통째로 세우고 참이나 거짓을 바로 돌려줘요. 그래서 if 안에 넣으면 끝이에요. dialog 는 띄워만 두고 다음 줄로 넘어가요. 답은 창이 닫힐 때 close 이벤트에서 returnValue 로 읽으니, 지우는 일도 그 안으로 옮겨요. 단추의 글도 달라요. confirm 은 늘 확인과 취소인데, dialog 는 ‘지우기’ 처럼 할 일을 그대로 적어서 잘못 누를 일이 줄어요.',
    tips: ['지우는 단추 말고 그만두는 단추에 autofocus 를 줘요. 창이 뜨자마자 Enter 를 쳐도 안 지워져요.', 'if (dialog.showModal()) 로 바꾸면 안 돼요. 답을 안 기다리고 undefined 를 줘서 늘 거짓이에요.'],
    html: `<button id="a">confirm 으로 묻기</button>
<button id="b">dialog 로 묻기</button>
<dialog aria-label="여행 지우기">
  <form method="dialog">
    <p>제주 여행을 지울까요?</p>
    <button value="no" autofocus>그만두기</button>
    <button value="yes">지우기</button>
  </form>
</dialog>`,
    code: `const dialog = document.querySelector('dialog');

// 답할 때까지 페이지가 멈춰요
const ask = () => confirm('제주 여행을 지울까요?');
// 띄워 두고 바로 다음 줄로 가요
const show = () => dialog.showModal();

document.querySelector('#a').addEventListener('click', () => {
  console.log('confirm', ask());
});
document.querySelector('#b').addEventListener('click', () => {
  dialog.returnValue = '';
  show();
  console.log('답이 없어도 이 줄이 돌아요');
});
dialog.addEventListener('close', () => {
  console.log('dialog', dialog.returnValue === 'yes');
});`,
    vs: {
      of: ['confirm()', '<dialog>'],
      rows: [
        ['답을 받는 법', '그 줄에서 기다려요', 'close 이벤트로 받아요'],
        ['답의 꼴', 'true, false', 'returnValue 에 담긴 글'],
        ['꾸미기', '못 해요', 'CSS 로 마음대로'],
        ['단추의 글', '확인, 취소뿐이에요', '지우기처럼 적어요'],
        ['적을 것', '한 줄', 'HTML 과 이벤트까지'],
        ['알맞은 곳', '혼자 쓰는 도구, 시험', '실제 서비스'],
      ],
    },
    see: ['alert', 'dialog-show-modal', 'html:dialog', 'make-modal', 'html:vs-details-dialog', 'prevent-default'],
    kw: '컨펌 다이얼로그 차이 확인 창 꾸미기 삭제 확인 정말 삭제하시겠습니까 확인 취소 버튼 바꾸기 모달 alert 대신 팝업 디자인',
  },
  {
    id: 'vs-href-push-state', name: 'pushState() / href 바꾸기', ko: '주소만 바꾸기, 새로 열기', cat: 'vs', lv: 3, kind: 'vs',
    easy: '다른 페이지로 옮겨 갈 때는 location.href 에 새 주소를 넣어요. 고른 도시나 탭을 주소에 남기되 화면은 그대로 둘 때는 pushState 를 써요.',
    pro: 'href 에 다른 페이지를 넣으면 브라우저가 그 페이지를 새로 받아요. 변수와 적던 글은 모두 사라지고 화면도 처음부터 그려요. pushState 는 주소 칸의 글과 방문 기록만 바꿔요. 서버에 아무것도 안 묻고 화면도 안 바뀌니, 무엇을 그릴지는 이어지는 코드가 정해요. 뒤로 가기도 챙겨야 해요. 기록만 옮겨 가고 화면은 그대로라서, popstate 이벤트에서 그 주소에 맞게 다시 그려요.',
    tips: ['물음표 뒤만 바꾸면 새로 고쳐도 같은 페이지가 열려요. /jeju 처럼 경로까지 바꾸면 서버도 그 주소를 알아야 해요.', '글자를 칠 때마다 pushState 를 부르면 뒤로 가기를 수십 번 눌러야 해요. 그럴 때는 기록을 안 늘리는 replaceState 를 써요.'],
    html: `<button data-city="제주">제주</button>
<button data-city="부산">부산</button>
<p id="out"></p>`,
    code: `// 새로 열기: 이 창이 통째로 바뀌어서 여기서는 안 불러요
const goTo = (url) => (location.href = url);
// 주소만 바꾸기
const change = (url) => history.pushState(null, '', url);

const out = document.querySelector('#out');
function draw() {
  const city = new URLSearchParams(location.search).get('city');
  out.textContent = \`고른 도시: \${city ?? '아직 없어요'}\`;
}

for (const btn of document.querySelectorAll('button')) {
  btn.addEventListener('click', () => {
    change(\`\${location.pathname}?city=\${btn.dataset.city}\`);
    draw();
    console.log(\`기록 \${history.length}개\`);
  });
}
// 뒤로 가기로 돌아왔을 때도 주소를 보고 그려요
window.addEventListener('popstate', draw);
draw();`,
    vs: {
      of: ['pushState()', 'href 바꾸기'],
      rows: [
        ['페이지', '그대로 있어요', '새로 받아요'],
        ['변수와 적던 글', '남아 있어요', '사라져요'],
        ['화면 그리기', '내가 그려요', '브라우저가 그려요'],
        ['다른 사이트 주소', '못 넣어요', '옮겨 가요'],
        ['뒤로 가기', 'popstate 로 챙겨요', '앞 페이지가 열려요'],
        ['알맞은 곳', '고른 탭, 검색 조건 남기기', '다른 페이지로 가기'],
      ],
    },
    see: ['history', 'location', 'event-popstate', 'url-search-params', 'navigation-api', 'idea-spa'],
    kw: '푸시스테이트 로케이션 차이 페이지 이동 주소만 바꾸기 새로고침 없이 URL 변경 뒤로 가기 안됨 라우팅 쿼리 바꾸기 화면 이동',
  },
  {
    id: 'vs-sync-async', name: '동기 / 비동기', ko: '기다리나, 넘어가나', cat: 'vs', lv: 2, kind: 'vs',
    easy: '일을 시키고 끝날 때까지 서 있으면 동기, 맡겨 두고 다음 줄로 넘어가면 비동기예요. 바로 끝나는 셈은 동기로 적고, 서버에 묻거나 기다리는 일은 비동기로 맡겨요.',
    pro: 'JS 는 한 번에 한 가지만 해요. 동기로 3초를 기다리면 그동안 단추도 입력 칸도 멈춰요. 그래서 오래 걸리는 일은 브라우저에 맡기고, 끝나면 할 일만 적어 둬요. 어느 쪽인지는 돌려주는 값을 보면 대개 알아요. 프로미스가 나오면 비동기예요. 콜백을 받는다고 모두 비동기는 아니에요. map 은 그 자리에서 다 부르고, setTimeout 은 나중에 불러요. await 는 그 함수만 세우고 바깥은 계속 돌게 둬요.',
    tips: ['async 를 붙여도 무거운 셈은 화면을 멈춰요. 다른 곳에서 돌게 되는 것이 아니에요. 그런 일은 Web Worker 로 옮겨요.', '비동기 하나가 끼면 그것을 기다리는 함수도 모두 async 가 돼요. 받는 일은 바깥에서 하고, 셈하는 함수는 동기로 남겨 둬요.'],
    code: `function useSync() {
  const order = [1];
  order.push(2);
  order.push(3);
  return order;
}

// 2번을 맡겨 두고 바로 3번을 해요
function useAsync() {
  const order = [1];
  setTimeout(() => order.push(2), 100);
  order.push(3);
  return order;
}

console.log(useSync());
console.log(useAsync());

const order = useAsync();
setTimeout(() => console.log(\`조금 뒤: \${order}\`), 200);`,
    vs: {
      of: ['동기', '비동기'],
      rows: [
        ['다음 줄은', '끝난 뒤에 돌아요', '맡기고 바로 돌아요'],
        ['돌려주는 값', '결과 그대로', '대개 프로미스'],
        ['오래 걸리면', '화면이 멈춰요', '화면은 계속 움직여요'],
        ['오류 잡기', 'try 로 잡혀요', 'await 나 catch 가 있어야 해요'],
        ['늘 보던 것', 'map, JSON.parse', 'fetch, setTimeout'],
        ['알맞은 곳', '바로 끝나는 셈', '서버에 묻기, 기다리기'],
      ],
    },
    see: ['event-loop', 'promise', 'await', 'why-async-return', 'callback', 'web-worker'],
    kw: '동기 비동기 차이 sync async 싱크 어싱크 순서대로 실행 안됨 순서가 뒤바뀜 기다리기 블로킹 논블로킹 비동기 처리란',
  },
  {
    id: 'vs-library-framework', name: '라이브러리 / 프레임워크', ko: '누가 누구를 부르나', cat: 'vs', lv: 2, kind: 'vs',
    easy: '남이 만든 코드를 쓰는 두 꼴이에요. 날짜 셈이나 그래프처럼 한 가지만 도움받으려면 라이브러리를 불러 써요. 화면이 많은 사이트를 여럿이 만들 때는 틀을 정해 주는 프레임워크가 편해요.',
    pro: '가르는 기준은 부르는 쪽이에요. 라이브러리는 내 코드가 필요할 때 불러요. 프레임워크는 언제 무엇을 할지 틀이 쥐고 있고, 나는 정해진 자리에 함수를 적어 둬요. 그래서 라이브러리는 그 부분만 다른 것으로 갈아 끼울 수 있어요. 프레임워크는 폴더와 이름 짓기까지 따라가서 바꾸려면 거의 다시 써요. 대신 정할 것이 줄고, 처음 온 사람도 어디에 무엇이 있는지 금세 찾아요.',
    tips: ['칼로 자르듯 나뉘지는 않아요. 화면만 맡던 라이브러리도 주소와 서버까지 맡는 틀을 얹으면 프레임워크처럼 써요.', '라이브러리를 여기저기서 바로 부르지 말고 내 함수 하나로 감싸 둬요. 나중에 바꿀 때 그 함수만 고치면 돼요.'],
    code: `// 라이브러리: 필요할 때 내가 불러요
const kit = {
  short: (day) => \`\${day.getMonth() + 1}/\${day.getDate()}\`,
};
const day = new Date(2026, 11, 24);
console.log(kit.short(day));

// 프레임워크: 적어 둔 함수를 틀이 때맞춰 불러요
function start(page) {
  const data = page.load();
  return \`<p>\${page.title(data)}</p>\`;
}
const myPage = {
  load: () => ({ city: '제주' }),
  title: (data) => data.city,
};
console.log(start(myPage));`,
    vs: {
      of: ['라이브러리', '프레임워크'],
      rows: [
        ['부르는 쪽', '내 코드가 불러요', '틀이 내 코드를 불러요'],
        ['맡는 넓이', '한 가지 일', '사이트의 짜임 전체'],
        ['파일 두는 곳', '내 마음대로', '정해 준 자리에'],
        ['다른 것으로 바꾸기', '그 부분만 고쳐요', '거의 다시 써요'],
        ['배울 것', '함수 몇 개', '틀의 약속 전부'],
        ['알맞은 곳', '날짜 셈, 그래프, 지도', '화면이 많은 사이트'],
      ],
    },
    see: ['idea-framework', 'idea-npm', 'idea-component', 'idea-spa', 'callback', 'vs-js-ts'],
    kw: '라이브러리 프레임워크 차이 리액트는 라이브러리 뷰 제어의 역전 IoC 뭐가 다른가 프레임워크란 라이브러리란 패키지 도구 고르기',
  },
  {
    id: 'vs-js-ts', name: 'JavaScript / TypeScript', ko: '종류를 적어 두나', cat: 'vs', lv: 2, kind: 'vs',
    easy: '같은 말에 값의 종류를 적느냐 마느냐예요. 작은 페이지나 배우는 중이면 JavaScript 로 바로 써요. 파일이 여럿이고 오래 고칠 것이면 틀린 이름을 미리 잡아 주는 TypeScript 로 시작해요.',
    pro: 'TypeScript 는 JS 의 문법을 모두 품고 종류 적는 법을 더했어요. 가장 큰 차이는 틀린 것을 아는 때예요. JS 는 그 줄이 돌 때 이상한 답을 내거나 멈춰요. 사용자가 그 단추를 누르기 전까지 모를 수도 있어요. TypeScript 는 적는 동안 편집기가 알려 줘요. 대신 브라우저가 그대로는 못 읽어서 종류를 지우는 단계가 하나 더 있어요. 한 프로젝트에 섞어 쓸 수 있으니 옛 코드는 파일 하나씩 옮겨요.',
    tips: ['JS 로 둔 채 종류만 적는 길도 있어요. 함수 위에 JSDoc 주석으로 @param {number} temp 처럼 적으면 편집기가 읽어요.', 'TypeScript 를 배워도 JS 를 건너뛰지는 못해요. 브라우저에서 도는 것은 늘 JS 라서 콘솔의 오류도 JS 의 것이에요.'],
    code: `// TypeScript 라면 이렇게 종류를 적어요
// const add = (temp: number, up: number) => temp + up;
const add = (temp, up) => temp + up;
const trip = { city: '제주' };

console.log(add(18, 2));

// JS 는 아래 두 줄도 그냥 돌려요.
// TypeScript 는 돌리기 전에 '18' 과 ctiy 에 빨간 줄을 그어요
console.log(add('18', 2));
console.log(trip.ctiy);`,
    vs: {
      of: ['JavaScript', 'TypeScript'],
      rows: [
        ['틀린 것을 아는 때', '돌려 본 다음', '적는 동안'],
        ['종류 적기', '안 적어요', '적어요, 짐작도 해 줘요'],
        ['브라우저에서', '그대로 돌아요', 'JS 로 바꿔야 돌아요'],
        ['이름 자동 완성', '아는 만큼만 나와요', '있는 속성이 다 나와요'],
        ['파일 이름', '.js', '.ts'],
        ['알맞은 곳', '작은 페이지, 배우는 중', '여럿이 오래 고칠 코드'],
      ],
    },
    see: ['idea-typescript', 'types', 'typeof', 'idea-transpile', 'why-plus-string', 'vs-js-java'],
    kw: '자바스크립트 타입스크립트 차이 js ts 뭐부터 배울까 타입 지정 .ts 파일 타입 오류 타입스크립트 꼭 써야 하나 정적 타입',
  },
  {
    id: 'vs-js-java', name: 'JavaScript / Java', ko: '이름만 닮은 두 언어', cat: 'vs', lv: 2, kind: 'vs',
    easy: '이름이 비슷할 뿐 서로 다른 언어예요. 웹 페이지를 움직이고 싶으면 JavaScript 를 배워요. 회사에서 쓰는 큰 서버 프로그램을 만들고 싶으면 Java 를 배워요.',
    pro: 'Java 는 변수의 종류를 정해 두고, 돌리기 전에 통째로 번역(컴파일)해요. 종류가 안 맞으면 그때 멈춰요. JavaScript 는 종류를 안 적고, 브라우저가 받아서 바로 돌려요. 셈도 달라요. Java 에서 정수끼리 나눈 7 / 2 는 3 이에요. JS 는 정수와 소수를 따로 안 나눠서 3.5 예요. class 와 this 처럼 낱말이 같아도 움직임은 달라요. 하지만 if 나 for 같은 뼈대는 거의 같아서 하나를 알면 다른 하나는 금세 읽혀요.',
    tips: ['Java 코드를 보고 옮길 때 String 이나 int 는 빼고 const 나 let 으로 시작해요.', "Java 에서 작은따옴표는 글자 하나만 감싸요. JS 는 '제주' 처럼 문자열을 감싸도 돼요."],
    code: `console.log(7 / 2);
// Java 처럼 3 을 얻으려면 소수를 떼요
console.log(Math.trunc(7 / 2));

// Java 라면 String 으로 정한 변수에 숫자를 못 넣어요
let memo = '맑음';
memo = 18;
console.log(\`이제 memo 는 \${typeof memo}\`);`,
    vs: {
      of: ['JavaScript', 'Java'],
      rows: [
        ['주로 만드는 것', '웹 페이지, Node 서버', '안드로이드 앱, 큰 서버'],
        ['변수의 종류', '아무 때나 바뀌어요', '정하면 그대로예요'],
        ['돌리기 전에', '바로 돌려요', '먼저 번역해요'],
        ['7 / 2', '3.5', '3'],
        ['작은따옴표', '문자열을 감싸요', '글자 하나만 감싸요'],
        ['한 번에 하는 일', '하나씩 차례로', '여럿이 나눠 돌려요'],
      ],
    },
    see: ['idea-js-history', 'idea-ecmascript', 'class', 'math-trunc', 'event-loop', 'vs-js-ts'],
    kw: '자바 자바스크립트 차이 같은 언어 이름이 비슷 자바랑 다른 점 java javascript 뭐부터 배울까 컴파일 웹 개발 안드로이드 입문 언어',
  },
] satisfies JsEntry[]

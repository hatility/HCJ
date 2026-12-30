// JS 항목: 짜는 법 (코드가 도는 자리와 이름표, 나누기, 감추기, 갈아 끼우기 같은 생각)
import type { JsEntry } from '../../types'

export default [
  {
    id: 'idea-call-stack', name: '호출 스택', ko: '함수가 쌓이는 차례', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '지금 돌고 있는 함수를 차례로 쌓아 둔 자리예요. 부르면 맨 위에 올라가고, 끝나면 맨 위부터 빠져요. 가방에 마지막에 넣은 것을 먼저 꺼내는 것과 같아요.',
    pro: '나중에 들어온 것이 먼저 나가는 구조(LIFO)예요. 한 칸에는 그 함수의 변수와 돌아갈 자리가 담겨요. 페이지의 JS 는 스택 하나로 돌아서 한 번에 한 가지 일만 해요. 깊이에는 한도가 있어요. 재귀가 끝나지 않으면 크롬과 사파리는 RangeError, 파이어폭스는 InternalError 를 내요. setTimeout 의 콜백이나 사용자가 눌러서 불린 리스너는 스택이 모두 빈 다음에 바닥부터 새로 쌓여요.',
    tips: ['setTimeout 의 콜백에서 난 오류는 바깥의 try...catch 가 못 잡아요. 콜백이 불릴 때 바깥 함수는 이미 빠지고 없어요.', '크롬 개발자 도구의 Sources 에서 줄 번호를 눌러 멈춰 봐요. Call Stack 칸에 지금 쌓인 함수가 위에서부터 보여요.', '오래 걸리는 함수가 스택에 남아 있으면 클릭도 화면 그리기도 그동안 기다려요.'],
    code: `function planTrip() {
  console.group('planTrip 올라감');
  checkSky();
  console.groupEnd();
  console.log('planTrip 빠짐');
}

function checkSky() {
  console.group('checkSky 올라감');
  openMap();
  console.groupEnd();
  console.log('checkSky 빠짐');
}

function openMap() {
  console.log('openMap 올라감');
  console.log('openMap 빠짐');
}

planTrip();
console.log('맨 바깥만 남음');`,
    see: ['recursion', 'console-trace', 'error-stack', 'event-loop', 'idea-execution-context', 'msg-call-stack'],
    kw: '콜스택 call stack 스택 오버플로 stack overflow 스택 넘침 함수 부르는 차례 재귀 한도 LIFO',
    mdn: 'Glossary/Call_stack',
  },
  {
    id: 'idea-execution-context', name: '실행 컨텍스트', ko: '부를 때마다 생기는 자리', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '코드가 돌 때 쓰는 작업 자리예요. 함수를 부를 때마다 새 자리가 생기고, 변수와 this 가 그 안에 따로 담겨요. 그래서 같은 함수를 여러 번 불러도 값이 섞이지 않아요.',
    pro: '어디까지 실행했는지, 이름과 값을 적은 표(렉시컬 환경), this 가 담기고 호출 스택에 한 칸씩 쌓여요. 맨 바깥 코드와 모듈도 저마다 하나를 가져요. 들어설 때 그 안의 선언을 먼저 훑어 이름을 올려 두기 때문에, 선언보다 앞에서 var 를 읽으면 undefined 가 나오고 let 과 const 를 읽으면 ReferenceError 가 나요. 제너레이터와 async 함수는 멈출 때 자리를 스택에서 내려 두었다가 이어 할 때 다시 올려요.',
    tips: ['스코프와 헷갈리기 쉬워요. 스코프는 코드를 적은 자리로 정해지고, 실행 컨텍스트는 함수를 부를 때 생겨요.', 'if 나 for 의 { } 는 이름을 담을 표만 새로 만들어요. 실행 컨텍스트는 그대로라서 this 도 바뀌지 않아요.', '멈춘 자리에서 개발자 도구의 Scope 칸을 보면 그 자리의 변수와 this 가 그대로 보여요.'],
    code: `function visit(day) {
  const memo = \`\${day}일째 메모\`;
  console.log('들어감:', memo);
  if (day < 3) visit(day + 1);
  console.log('나옴:', memo);
}

visit(1);

function where() {
  console.log('지금 자리의 this:', this.city);
}

where.call({ city: '강릉' });
where.call({ city: '전주' });`,
    see: ['idea-call-stack', 'idea-scope-chain', 'scope', 'hoisting', 'tdz', 'this'],
    kw: '실행 문맥 execution context 렉시컬 환경 함수 부를 때 변수 따로 스택 프레임 this',
    mdn: 'Web/JavaScript/Reference/Execution_model',
  },
  {
    id: 'idea-scope-chain', name: '스코프 체인', ko: '이름을 찾아가는 길', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '변수 이름을 만나면 지금 블록에서 먼저 찾고, 없으면 한 겹씩 바깥으로 나가며 찾아요. 처음 찾은 것을 쓰고, 맨 바깥에도 없으면 오류가 나요.',
    pro: '스코프마다 바깥 스코프를 가리키는 고리가 있어서 사슬처럼 이어져요. 고리는 함수를 부른 곳이 아니라 적은 곳을 따라가요(렉시컬 스코프). 안쪽에 같은 이름이 있으면 바깥 것은 가려져요(섀도잉). 맨 바깥에도 없는 이름을 읽으면 ReferenceError 예요. 엄격 모드가 아닐 때 그런 이름에 값을 넣으면 오류 없이 전역 변수가 생겨 버려요. 객체의 속성을 찾아 올라가는 프로토타입 체인과는 다른 길이에요.',
    tips: ['안쪽에서 const city = city 처럼 적으면 바깥 값을 읽지 못하고 ReferenceError 가 나요. 새 이름을 쓰거나 매개변수로 받아요.', '콜백이 어디서 불리든 보이는 변수는 적은 자리의 것이에요. 부르는 쪽의 값이 필요하면 인수로 넘겨요.', '선언하지 않은 name 이나 status 는 오류 없이 읽혀요. 맨 바깥에서는 window 의 속성까지 찾아보기 때문이에요.'],
    code: `const city = '서울';
function trip() {
  const day = 2;
  function memo() {
    const sky = '맑음';
    console.log(sky, day, city);
  }
  memo();
}
trip();

function show() {
  console.log('show 가 찾은 도시:', city);
}

function travel() {
  const city = '부산';
  show();
  console.log('travel 이 찾은 도시:', city);
}
travel();`,
    see: ['scope', 'closure', 'tdz', 'prototype', 'msg-not-defined', 'idea-execution-context'],
    kw: 'scope chain 유효 범위 렉시컬 스코프 변수 찾는 순서 바깥 변수 가려짐 shadowing 같은 이름',
    mdn: 'Web/JavaScript/Guide/Closures',
  },
  {
    id: 'idea-garbage-collection', name: '가비지 컬렉션', ko: '안 쓰는 값 치우기', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '더는 쓸 길이 없는 값을 JS 가 알아서 메모리에서 치우는 일이에요. 변수에서 출발해 닿을 수 없는 값이 치울 거리예요. 언제 치울지는 브라우저가 정해요.',
    pro: '요즘 엔진은 전역 변수와 지금 도는 함수의 변수 같은 뿌리에서 참조를 따라가며 닿는 값에 표시하고, 표시가 없는 값을 치워요(mark and sweep). 둘이 서로를 가리켜도 뿌리에서 닿지 않으면 함께 치워져요. 코드로 치우라고 시킬 수는 없어요. FinalizationRegistry 로 치워진 뒤 알림을 받을 수 있지만, 꼭 온다는 보장이 없으니 중요한 일을 맡기지 않아요.',
    tips: ['변수에 null 을 넣으면 값이 지워지는 것이 아니라 그 값으로 가는 길 하나가 끊겨요. 다른 길이 남아 있으면 값도 남아요.', '큰 자료는 쓰는 함수 안의 변수에 둬요. 함수가 끝나면 길이 끊겨서 따로 할 일이 없어요.', '오래 사는 배열이나 Map 은 다 쓴 항목을 지워야 그 값이 치울 거리가 돼요.'],
    code: `const links = {
  뿌리: ['여행'],
  여행: ['사진'],
  사진: [],
  '옛 지도': ['옛 메모'],
  '옛 메모': ['옛 지도'],
};

// 엔진이 하는 일을 흉내 내요. 뿌리에서 닿는 것에만 표시해요
const reached = new Set();

function mark(name) {
  if (reached.has(name)) return;
  reached.add(name);
  for (const next of links[name]) mark(next);
}

mark('뿌리');

for (const name of Object.keys(links)) {
  console.log(reached.has(name) ? '남김' : '치움', '·', name);
}`,
    see: ['idea-memory-leak', 'weak-map', 'weak-ref', 'object-reference', 'closure'],
    kw: 'GC garbage collection 가비지 컬렉터 쓰레기 수집 메모리 해제 비우기 참조 mark and sweep',
    mdn: 'Web/JavaScript/Guide/Memory_management',
  },
  {
    id: 'idea-memory-leak', name: '메모리 누수', ko: '안 치워지고 쌓이는 값', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '다 쓴 값을 어디선가 계속 붙잡고 있어서 메모리가 줄지 않는 일이에요. 떼지 않은 리스너, 멈추지 않은 타이머, 쌓기만 하는 저장소가 흔한 까닭이에요.',
    pro: '가비지 컬렉션이 고장 난 것이 아니라 코드가 놓아주지 않은 것이에요. 리스너와 타이머가 살아 있으면 그 콜백이 쓰는 바깥 변수도 함께 남아요. 문서에서 뗀 요소도 변수나 배열이 쥐고 있으면 남아요. 새로 고치면 모두 사라지니, 한 페이지에서 화면만 갈아 끼우며 오래 쓰는 앱에서 주로 드러나요. 떼는 코드는 붙이는 코드 바로 옆에 적어 두면 잘 빠뜨리지 않아요.',
    tips: ['리스너 여럿에 같은 signal 을 주면 abort() 한 번으로 한꺼번에 떼어져요.', '요소마다 딸린 자료는 Map 대신 WeakMap 에 담아요. 요소가 치워질 때 자료도 함께 치울 거리가 돼요.', '크롬 개발자 도구의 Memory 에서 힙 스냅샷을 두 번 찍어 견주면 무엇이 늘었는지 보여요.'],
    code: `const sky = new EventTarget();

function openPage(name) {
  const page = new AbortController();
  const hear = () => console.log('  아직 듣는 화면:', name);
  sky.addEventListener('rain', hear, { signal: page.signal });
  return () => page.abort();
}

const closeFirst = openPage('어제 본 화면');
const closeSecond = openPage('아까 본 화면');
openPage('지금 보는 화면');

console.log('떼지 않으면');
sky.dispatchEvent(new Event('rain'));

closeFirst();
closeSecond();
console.log('닫을 때 떼면');
sky.dispatchEvent(new Event('rain'));`,
    see: ['idea-garbage-collection', 'closure', 'remove-event-listener', 'abort-controller', 'clear-timeout', 'weak-map'],
    kw: 'memory leak 메모리 샘 메모리 늘어남 페이지 느려짐 리스너 떼기 타이머 멈추기 힙 스냅샷',
    mdn: 'Web/JavaScript/Guide/Memory_management',
  },
  {
    id: 'idea-side-effect', name: '부수 효과', ko: '바깥을 건드리는 일', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '함수가 값을 돌려주는 것 말고 바깥을 바꾸는 일이에요. 화면에 그리기, 저장하기, 받은 배열 고치기가 그래요. 꼭 필요하지만 셈하는 함수와는 나눠 두는 편이 좋아요.',
    pro: '부작용(side effect)이라고도 해요. 프로그램은 이것 없이는 아무것도 보여 줄 수 없으니, 없애기보다 한곳에 모으는 것이 목표예요. 셈은 순수 함수가 하고 그 결과를 그리거나 저장하는 일만 얇은 함수에 두면, 셈하는 쪽을 화면 없이 시험할 수 있어요. 가장 찾기 어려운 것은 받은 값을 말없이 고치는 함수예요. 부른 쪽은 값이 왜 바뀌었는지 알 길이 없어요.',
    tips: ['sort · reverse · splice · push 는 원본을 바꿔요. 받은 배열에 쓰기 전에 toSorted 나 펼치기로 새 배열을 만들어요.', '바깥을 바꾸는 함수는 saveTrip · drawList 처럼 하는 일을 이름에 적어요. 부르는 쪽이 알고 부르게 돼요.', '파일 맨 바깥에서 일을 벌이면 import 만 해도 그 일이 일어나요. 함수로 감싸 두고 부를 때 하게 해요.'],
    code: `const temps = [21, 18, 25];

function hottestBad(list) {
  list.sort((a, b) => b - a);
  return list[0];
}

const hot = hottestBad(temps);
console.log('가장 높은 기온:', hot);
console.log('부른 쪽 배열까지 바뀜:', temps);

const week = [21, 18, 25];

function hottest(list) {
  return Math.max(...list);
}

const peak = hottest(week);
console.log('가장 높은 기온:', peak);
console.log('그대로 있음:', week);`,
    see: ['pure-function', 'idea-immutability', 'array-to-sorted', 'vs-sort-to-sorted', 'idea-dependency-injection'],
    kw: '사이드 이펙트 side effect 부작용 순수 함수 바깥 변수 바꾸기 원본이 바뀜 함수가 값을 바꿈',
  },
  {
    id: 'idea-immutability', name: '불변성', ko: '고치지 않고 새로 만들기', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '있던 값을 고치는 대신, 바뀐 곳만 다른 새 값을 만드는 방식이에요. 앞의 값이 그대로 남아서 무엇이 바뀌었는지 견주기 쉽고 되돌리기도 쉬워요.',
    pro: '숫자와 문자열 같은 원시 값은 본래 바꿀 수 없고, 객체와 배열은 바꿀 수 있어요. 그래서 펼치기 · map · filter · with · toSorted 로 새것을 만들어요. 새것은 다른 객체라 === 하나로 바뀐 것을 알아채요. 화면을 그려 주는 라이브러리가 상태를 이렇게 다루라고 하는 까닭이에요. 펼치기는 한 겹만 새로 만들고 안쪽은 원본과 함께 써요. 안쪽을 바꾸려면 거기까지 가는 길의 객체를 모두 새로 만들어요.',
    tips: ['const 는 이름에 다른 값을 넣지 못하게 할 뿐이에요. 객체의 안쪽이 바뀌는 것은 막지 않아요.', '큰 배열을 반복문 안에서 자꾸 펼쳐 베끼면 느려요. 함수 안에서 갓 만든 배열은 아직 아무도 안 쓰니 push 로 채워도 괜찮아요.', '여러 겹 안쪽을 자주 바꿔야 하면 자료를 얕게 펴요. id 로 찾는 객체에 담으면 한두 겹만 새로 만들면 돼요.'],
    code: `const trip = { city: '서울', days: 2 };
const items = ['우산', '지도'];

console.log({ ...trip, city: '부산' });
console.log([...items, '모자']);
console.log(items.with(0, '물병'));
console.log(items.filter((item) => item !== '지도'));
console.log('원본 그대로:', trip, items);

// 안쪽을 바꿀 때는 거기까지 가는 길의 객체만 새로 만들어요
const plan = { trip, items };
const next = { ...plan, trip: { ...plan.trip, days: 3 } };
console.log(next);
console.log('trip 은 새것:', next.trip !== plan.trip);
console.log('items 는 함께 씀:', next.items === plan.items);`,
    see: ['object-copy', 'op-spread', 'array-with', 'object-freeze', 'idea-side-effect', 'make-undo'],
    kw: 'immutable immutability 불변 원본 안 바꾸기 새 배열 새 객체 상태 바꾸기 복사해서 바꾸기',
    mdn: 'Glossary/Immutable',
  },
  {
    id: 'idea-declarative', name: '선언형 · 명령형', ko: '무엇과 어떻게의 차이', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '선언형은 무엇을 얻을지를 적고, 명령형은 어떻게 할지를 한 걸음씩 적어요. filter 로 고르면 선언형, 반복문으로 하나씩 꺼내 담으면 명령형이에요.',
    pro: '둘은 딱 갈리지 않고 정도가 달라요. filter 도 안에서는 하나씩 꺼내 봐요. HTML 과 CSS 는 결과만 적으면 방법은 브라우저가 정하는 선언형이에요. 선언형은 뜻이 먼저 보이고, 중간에 바뀌는 변수가 없어서 실수할 곳이 적어요. 하나씩 기다리며 하거나 중간에 그만두는 일, 앞의 결과에 따라 다음이 달라지는 일은 for...of 가 더 또렷해요.',
    tips: ['선언형이라고 늘 읽기 쉽지는 않아요. reduce 로 억지로 한 줄을 만들었다면 반복문이 나아요.', 'forEach 안에서 바깥 배열에 push 하면 모양만 선언형이에요. 그 자리에는 map 이나 filter 가 맞아요.', '움직임도 타이머로 자리를 옮기기보다 CSS 의 transition 에 무엇이 바뀌는지만 적는 편이 짧고 부드러워요.'],
    code: `const temps = [12, 25, 18, 28];
const warm = temps.filter((t) => t >= 20);

const picked = [];
for (const t of temps) {
  if (t >= 20) picked.push(t);
}

console.log('무엇을:', warm);
console.log('어떻게:', picked);

// 돈이 모자라면 그만두는 일은 반복문이 더 또렷해요
const costs = [50000, 40000, 45000, 10000];
let left = 120000;
for (const cost of costs) {
  if (cost > left) break;
  left -= cost;
}
console.log('남은 돈:', left);`,
    see: ['array-filter', 'array-map', 'for-of', 'vs-for-foreach', 'idea-framework'],
    kw: 'declarative imperative 선언적 명령적 프로그래밍 방식 무엇을 어떻게 함수형',
  },
  {
    id: 'idea-early-return', name: '먼저 돌려보내기', ko: '안 되는 경우부터 끝내기', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '함수 앞쪽에서 안 되는 경우를 먼저 골라 return 으로 끝내는 방식이에요. 남은 코드는 되는 경우만 생각하면 돼서 if 가 겹겹이 쌓이지 않아요.',
    pro: '얼리 리턴(early return)이나 가드 절(guard clause)이라고도 해요. 본래 할 일이 들여쓰기 없이 맨 아래에 남고, else 도 대개 사라져요. 반복문에서는 return 대신 continue 로 같은 일을 해요. 확인하는 차례가 중요해요. 값이 있는지부터 보고 나서 그 값의 속성을 봐야 TypeError 가 나지 않아요. 닫거나 멈출 것이 있는 함수라면 try...finally 로 감싸요. 어느 return 으로 나가도 finally 는 실행돼요.',
    tips: ['조건을 뒤집을 때 && 는 || 로 바뀌어요. a && b 의 반대는 !a || !b 예요.', '값을 돌려주는 함수면 먼저 나가는 return 에도 값을 적어요. 빈 return 은 undefined 를 돌려줘요.', '두 길이 똑같이 중요한 일을 하면 if...else 로 나란히 두는 편이 나아요.'],
    code: `function book(trip) {
  if (!trip) return '갈 곳이 없어요';
  if (trip.full) return '만석이에요';
  return \`\${trip.city} 예약했어요\`;
}

function bookNested(trip) {
  if (trip) {
    if (!trip.full) {
      return \`\${trip.city} 예약했어요\`;
    } else {
      return '만석이에요';
    }
  } else {
    return '갈 곳이 없어요';
  }
}

const trips = [{ city: '제주' }, { city: '부산', full: true }, null];
for (const trip of trips) {
  console.log(book(trip), '·', bookNested(trip));
}`,
    see: ['if', 'return', 'continue', 'try-catch', 'idea-single-task', 'idea-lookup-table'],
    kw: '얼리 리턴 early return 가드 절 guard clause 조기 반환 겹친 if 줄이기 else 없애기 들여쓰기 줄이기',
  },
  {
    id: 'idea-lookup-table', name: '객체로 고르기', ko: 'if 대신 쓰는 표', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '이럴 때는 이 값, 저럴 때는 저 값을 객체에 표처럼 적어 두고 이름으로 꺼내는 방식이에요. if 를 줄줄이 적는 것보다 짧고, 한 줄만 더하면 새 경우가 생겨요.',
    pro: '룩업 테이블(lookup table)이라고도 해요. 이름 하나에 값 하나가 짝지어질 때 맞아요. 표에 없는 이름은 undefined 라서 ?? 로 기본값을 줘요. 값 자리에 함수를 넣으면 하는 일도 고를 수 있어요. 객체에는 toString 처럼 물려받은 이름도 있어요. 사용자가 적은 글로 찾는다면 Object.hasOwn 으로 먼저 확인하거나 Map 을 써요. 기온이 25도를 넘는지 같은 범위나 조건이 섞인 고르기는 표로 만들기 어려워요. 그때는 if 가 맞아요.',
    tips: ['표는 함수 밖에 둬요. 안에 두면 부를 때마다 객체를 새로 만들어요.', '값이 함수인 표에서 없는 이름을 부르면 TypeError 가 나요. jobs[name]?.() 처럼 ?. 를 붙이면 그냥 넘어가요.', '경우가 둘뿐이면 삼항 연산자나 if 하나가 더 읽기 쉬워요.'],
    code: `const PACK = { 맑음: '물병', 비: '우산', 눈: '모자' };

console.log(PACK['비']);

function pack(sky) {
  return PACK[sky] ?? '지도';
}

function packIf(sky) {
  if (sky === '맑음') return '물병';
  if (sky === '비') return '우산';
  if (sky === '눈') return '모자';
  return '지도';
}

for (const sky of ['눈', '안개']) {
  console.log(sky, '·', pack(sky), '·', packIf(sky));
}

console.log('적지 않은 이름도 나와요:', typeof PACK['toString']);`,
    see: ['switch', 'if', 'property-access', 'op-nullish', 'map-vs-object', 'object-has-own', 'make-rock-paper-scissors'],
    kw: 'lookup table 룩업 테이블 if 줄이기 switch 대신 매핑 객체 값 고르기 표로 고르기 조건 많을 때',
  },
  {
    id: 'idea-options-object', name: '설정을 객체로 받기', ko: '이름표 달린 인수', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '넣을 값이 많은 함수에 객체 하나로 묶어 넘기는 방식이에요. 값마다 이름이 붙어서 부르는 쪽만 봐도 뜻을 알 수 있고, 차례를 외우지 않아도 되고, 필요한 것만 적으면 돼요.',
    pro: '받는 쪽은 매개변수 자리에서 구조 분해로 꺼내며 기본값을 적어요. 끝의 = {} 는 객체 없이 불렀을 때 나는 TypeError 를 막아요. 기본값은 undefined 일 때만 쓰여서 null 은 그대로 들어와요. 꼭 있어야 하는 값은 앞에 따로 받고, 골라 쓰는 것만 객체에 담는 모양이 흔해요. fetch(url, { method }) 나 addEventListener 의 셋째 칸도 이 꼴이에요. 값이 한두 개고 차례가 뻔하면 그냥 따로 받는 편이 짧아요.',
    tips: ['이름을 잘못 적어도 오류가 나지 않고 기본값이 쓰여요. 넣은 대로 되지 않으면 부르는 쪽의 철자부터 봐요.', 'book(city, true) 의 true 는 무엇인지 알 수 없어요. 참 · 거짓을 받는 칸은 이름이 붙는 객체로 받는 편이 좋아요.', '받은 객체를 함수 안에서 고치지 않아요. 부른 쪽이 같은 설정을 다른 곳에도 쓰고 있을 수 있어요.'],
    code: `function book(city, { days = 1, people = 1, parking = false } = {}) {
  const car = parking ? ' · 주차' : '';
  return \`\${city} \${days}박 \${people}명\${car}\`;
}

console.log(book('제주', { people: 4 }));
console.log(book('부산', { parking: true, days: 2 }));
console.log(book('서울'));

function bookOld(city, days, people, parking) {
  const car = parking ? ' · 주차' : '';
  return \`\${city} \${days}박 \${people}명\${car}\`;
}

// 부르는 쪽만 봐서는 1 과 4 와 false 가 무엇인지 알 수 없어요
console.log(bookOld('제주', 1, 4, false));`,
    see: ['destructuring-object', 'parameters', 'default-parameters', 'vs-parameter-argument', 'idea-builder'],
    kw: 'options object 옵션 객체 인수 많을 때 매개변수 줄이기 이름 있는 인수 named parameters 설정값',
    mdn: 'Web/JavaScript/Reference/Operators/Destructuring',
  },
  {
    id: 'idea-single-task', name: '함수 하나에 일 하나', ko: '작게 나눈 함수', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '함수 하나가 한 가지 일만 하게 나누는 방식이에요. 이름만 읽어도 무엇을 하는지 알 수 있고, 고칠 곳을 찾기 쉽고, 다른 데서 다시 쓰기도 좋아요.',
    pro: "단일 책임 원칙(single responsibility)을 함수에 맞춘 생각이에요. 하는 일을 말로 해 볼 때 ‘그리고’가 들어가면 나눌 수 있어요. 읽기 · 셈하기 · 보여 주기는 바뀌는 까닭이 서로 달라서 따로 두면 좋아요. 셈만 하는 함수는 화면 없이도 시험할 수 있어요. 줄 수는 기준이 아니에요. 한 가지 일이면 서른 줄이어도 괜찮아요. 한 번만 쓰고 이름 짓기도 어려운 조각까지 나누면, 여기저기 옮겨 다니며 읽어야 해서 오히려 어려워져요.",
    tips: ['긴 함수를 주석으로 나눠 놓았다면 그 주석이 새 함수의 이름이 돼요.', '나눈 함수끼리는 인수와 돌려주는 값으로 이어요. 바깥 변수로 주고받으면 나눈 보람이 없어요.', '참 · 거짓 매개변수로 하는 일이 갈리는 함수는 둘로 나눠요. save(true) 보다 saveDraft() 가 또렷해요.'],
    code: `const read = (text) => text.split(' ').map(Number);
const average = (temps) => temps.reduce((a, b) => a + b, 0) / temps.length;
const show = (temp) => console.log(\`평균 \${temp.toFixed(1)}도\`);

show(average(read('21 24 28')));

// 나누기 전에는 읽기, 셈하기, 보여 주기가 한데 섞여 있었어요
function doAll(text) {
  const temps = text.split(' ').map(Number);
  let sum = 0;
  for (const temp of temps) sum += temp;
  console.log(\`평균 \${(sum / temps.length).toFixed(1)}도\`);
}

doAll('21 24 28');

// 나눠 두면 셈만 따로 꺼내 쓸 수 있어요
const nights = average([3, 5, 10]);
console.log('밤 기온만 평균:', nights);`,
    see: ['function', 'pure-function', 'compose', 'idea-side-effect', 'idea-dry', 'idea-unit-test'],
    kw: 'single responsibility 단일 책임 원칙 SRP 함수 나누기 쪼개기 리팩터링 긴 함수 정리',
  },
  {
    id: 'idea-dry', name: '되풀이 줄이기', ko: '같은 코드 묶기', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '같은 코드를 여러 곳에 베껴 두지 않고 함수나 배열 하나로 묶는 방식이에요. 고칠 곳이 한 곳이 되니, 한 군데만 고치고 나머지를 빠뜨리는 일이 없어져요.',
    pro: "되풀이하지 말라는 영어 문장의 앞 글자를 따서 DRY 라고 해요. 줄일 것은 닮은 글자가 아니라 두 곳에 적힌 같은 규칙이에요. 지금 우연히 닮았을 뿐 서로 다른 까닭으로 바뀔 코드는 묶지 않아요. 두 번까지는 그냥 두고 세 번째에 묶으면 대개 알맞아요. 묶을 때는 다른 점을 매개변수로 빼고, 값만 다르면 배열이나 객체에 담아 반복문으로 돌려요.",
    tips: ['묶은 함수에 참 · 거짓 매개변수가 자꾸 늘면 잘못 묶은 거예요. 다시 풀어서 따로 두는 편이 나아요.', '숫자도 되풀이예요. 120000 이 여러 곳에 있으면 BUDGET 같은 이름으로 한 번만 적어요.', 'CSS 에서는 사용자 지정 속성이 같은 일을 해요. 색을 --main 에 한 번 적고 곳곳에서 var(--main) 으로 써요.'],
    code: `const train = '기차 ' + (59800).toLocaleString('ko-KR') + '원';
const hotel = '숙소 ' + (120000).toLocaleString('ko-KR') + '원';
const bus = '버스 ' + (15000).toLocaleString('ko-KR') + '원';
console.log(train, '/', hotel, '/', bus);

const price = (name, won) => \`\${name} \${won.toLocaleString('ko-KR')}원\`;

// 적는 모양이 바뀌어도 이제 위의 한 줄만 고치면 돼요
const costs = { 기차: 59800, 숙소: 120000, 버스: 15000 };
for (const [name, won] of Object.entries(costs)) {
  console.log(price(name, won));
}`,
    see: ['function', 'parameters', 'for-of', 'idea-single-task', 'idea-options-object', 'idea-lookup-table'],
    kw: 'DRY 중복 제거 코드 중복 복사 붙여넣기 줄이기 공통 함수 반복되는 코드 리팩터링',
  },
  {
    id: 'idea-partial-application', name: '부분 적용', ko: '인수 먼저 넣어 두기', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '값을 여러 개 받는 함수에 앞의 몇 개를 미리 넣어 두고, 나머지만 받는 새 함수를 만드는 방식이에요. 늘 같은 값을 넣는 자리를 한 번만 적으면 돼요.',
    pro: '화살표 함수로 감싸거나 fn.bind(null, value) 로 만들어요. 인수를 꼭 하나씩 나눠 받는 커링과 달리, 몇 개든 한 번에 넣고 나머지도 한 번에 받아요. bind 는 앞에서부터만 채워서, 뒤쪽 값을 고정하려면 화살표 함수를 써요. 둘은 값을 읽는 때도 달라요. bind 는 만들 때의 값을 담고, 화살표 함수는 부를 때마다 바깥 변수를 다시 읽어요.',
    tips: ['잘 바뀌지 않는 값을 매개변수의 앞에 두면 나중에 부분 적용하기 쉬워요.', 'this 를 쓰는 메서드는 bind(null, …) 로 만들면 this 를 잃어요. 첫 칸에 그 객체를 넣어요.', '한 곳에서만 부르면 인수를 다 적는 편이 읽기 쉬워요. 같은 앞부분이 여러 번 나올 때 만들어요.'],
    code: `const ticket = (from, to, day) => \`\${from}-\${to} \${day}\`;

function partial(fn, ...first) {
  return (...rest) => fn(...first, ...rest);
}

const fromSeoul = partial(ticket, '서울');
console.log(fromSeoul('부산', '토요일'));
console.log(fromSeoul('강릉', '일요일'));

// 앞의 둘을 넣어 두는 것은 bind 로도 돼요
const toJeju = ticket.bind(null, '서울', '제주');
console.log(toJeju('금요일'));

// 뒤쪽 값을 고정할 때는 화살표 함수로 감싸요
const onSunday = (from, to) => ticket(from, to, '일요일');
console.log(onSunday('부산', '전주'));`,
    see: ['currying', 'bind', 'closure', 'op-rest', 'op-spread', 'higher-order', 'idea-lazy-evaluation'],
    kw: 'partial application 인수 미리 넣기 값 고정한 함수 bind 커링 차이 새 함수 만들기 부분 함수',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Function/bind',
  },
  {
    id: 'idea-lazy-evaluation', name: '필요할 때 셈하기', ko: '꺼낼 때 하는 셈', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '값을 미리 다 만들지 않고 꺼내 쓰는 순간에 하나씩 만드는 방식이에요. 앞의 몇 개만 필요하면 나머지는 아예 셈하지 않아요.',
    pro: '지연 평가(lazy evaluation)라고도 해요. 배열의 map 과 filter 는 부르자마자 끝까지 돌지만, 제너레이터와 이터레이터 도우미는 다음 값을 달라고 할 때만 한 걸음 가요. 그래서 끝이 없는 목록도 다룰 수 있어요. && · || · ?? 와 삼항 연산자가 필요 없는 쪽을 셈하지 않는 것도 같은 생각이에요. 하나만 찾으면 되는 일은 find 로 충분해요. 작은 배열이면 미뤄서 아끼는 것이 거의 없으니 배열 메서드가 읽기 쉬워요.',
    tips: ['셈은 꺼낼 때 일어나요. 만들어 둔 뒤에 바깥 값이 바뀌면 바뀐 값으로 셈해요.', '이터레이터는 한 번만 훑을 수 있어요. 여러 번 볼 값이면 펼쳐서 배열에 담아 둬요.', '그림에 적는 loading="lazy" 도 같은 생각이에요. 화면 가까이 왔을 때 내려받아요.'],
    code: `function* rainy(cities) {
  for (const city of cities) {
    if (isRainy(city)) yield city;
  }
}

let asked = 0;
function isRainy(city) {
  asked += 1;
  return ['부산', '제주', '전주'].includes(city);
}

const cities = ['서울', '부산', '제주', '강릉', '전주'];

// 둘만 꺼내면 둘을 찾은 자리에서 멈춰요
const [a, b] = rainy(cities);
console.log(a, b, '· 물어본 횟수', asked);

asked = 0;
const [c, d] = cities.filter(isRainy);
console.log(c, d, '· 물어본 횟수', asked);`,
    see: ['generator', 'iterator-helpers', 'iterator-take', 'array-find', 'op-logical', 'once'],
    kw: 'lazy evaluation 지연 평가 게으른 계산 미루기 필요한 만큼만 제너레이터 무한 목록 성능',
    mdn: 'Web/JavaScript/Guide/Iterators_and_generators',
  },
  {
    id: 'idea-factory', name: '팩토리 함수', ko: '객체를 만드는 함수', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '부르면 객체 하나를 만들어 돌려주는 함수예요. 빠진 값을 채우고 모양을 맞추는 일을 한 곳에 모아 두면, 어디서 만들어도 같은 모양의 객체가 나와요.',
    pro: 'new 와 this 없이 객체를 그냥 돌려주면 돼요. 받은 값에 따라 다른 모양을 돌려줄 수도 있고, 감출 값은 함수 안의 변수에 두면 클로저가 지켜 줘요. 대신 메서드를 안에 적으면 객체마다 함수를 새로 만들어요. 아주 많이 만든다면 메서드를 프로토타입에 하나만 두는 class 가 메모리를 덜 써요. 같은 함수로 만들었는지 instanceof 로 가려낼 수도 없어요.',
    tips: ['이름을 make 나 create 로 시작하면 알아보기 쉬워요. document.createElement 도 요소를 만들어 주는 팩토리예요.', '화살표 함수에서 객체를 바로 돌려줄 때는 소괄호로 감싸요. 없으면 { 를 함수의 몸통으로 봐요.', '값 둘을 담기만 하면 { city, days } 를 바로 적어요. 채우거나 확인할 것이 있을 때 함수로 만들어요.'],
    code: `function makeTrip(city, days = 1) {
  return { city, days, title: \`\${city} \${days}일\` };
}

console.log(makeTrip('서울'));
console.log(makeTrip('부산', 3));

// 손으로 적으면 이름이 조금씩 어긋나요
const byHand = [
  { city: '서울', days: 1 },
  { city: '부산', day: 3 },
];
for (const trip of byHand) console.log(trip.city, trip.days);`,
    see: ['object-literal', 'new', 'class', 'closure', 'default-parameters', 'idea-builder'],
    kw: 'factory 팩토리 패턴 객체 만드는 함수 create make new 없이 생성 함수 모양 맞추기',
  },
  {
    id: 'idea-module-pattern', name: '모듈 패턴', ko: '클로저로 감춘 묶음', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '함수 안에 변수를 감춰 두고, 밖에서 쓸 함수만 골라 객체로 내주는 방식이에요. 감춘 변수는 내준 함수로만 다룰 수 있어서 엉뚱한 곳에서 바뀌지 않아요.',
    pro: '즉시 실행 함수가 돌려준 객체를 변수에 담는 꼴이에요. 내준 함수들이 같은 클로저를 나눠 써서 감춘 값 하나를 함께 다뤄요. 모듈 문법이 없던 때에 전역을 어지럽히지 않으려고 널리 썼어요. 지금은 파일 하나가 모듈이라 export 하지 않은 변수는 저절로 감춰져요. 새로 짤 때는 파일을 나누는 것이 먼저고, 이 꼴은 오래된 코드를 읽거나 script 하나로 끝내야 할 때 만나요.',
    tips: ['감춘 값을 { count } 로 그대로 담아 내주면 그때의 값이 베껴질 뿐이에요. 바뀌는 값은 함수나 get 으로 내줘요.', '같은 것이 여러 개 필요하면 바로 부르지 말고 함수로 남겨 둬요. 그러면 팩토리 함수가 돼요.'],
    code: `const bag = (() => {
  const items = [];
  return {
    add(name) { items.push(name); },
    show() { console.log(items.length, items.join(' · ')); },
  };
})();

bag.add('우산');
bag.add('충전기');
bag.show();

console.log('밖에서 본 items:', bag.items);`,
    see: ['iife', 'closure', 'module-script', 'export', 'idea-encapsulation', 'idea-factory'],
    kw: 'module pattern IIFE 변수 숨기기 감추기 private 전역 변수 안 쓰기 네임스페이스 옛날 코드',
    mdn: 'Web/JavaScript/Guide/Closures',
  },
  {
    id: 'idea-singleton', name: '싱글턴', ko: '하나만 만드는 객체', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '프로그램 전체에서 딱 하나만 만들어 모두 같이 쓰는 객체예요. 설정처럼 둘이면 서로 어긋나는 것에 써요. JS 에서는 파일에서 객체 하나를 export 하면 돼요.',
    pro: '모듈은 처음 불러올 때 한 번만 실행돼요. 여러 파일이 import 해도 같은 객체를 받으니 모듈 맨 바깥의 const 하나가 곧 싱글턴이에요. 만든 개수를 세어 막는 클래스는 JS 에서 거의 필요 없어요. 탭과 iframe 과 워커는 저마다 따로 하나씩 가져요. 어디서나 고칠 수 있는 값이라 누가 바꿨는지 찾기 어렵고, 시험할 때 앞 시험의 값이 남는 것이 흠이에요. 둘이어도 괜찮은 것이라면 굳이 하나로 묶지 않아요.',
    tips: ["모듈은 주소로 구별해요. './trip.js' 와 './trip.js?v=2' 를 섞어 부르면 파일이 두 번 실행돼서 객체도 둘이 돼요.", '함수 안에서 바로 꺼내 쓰기보다 매개변수로 받아요. 시험할 때 다른 것을 넣을 수 있어요.'],
    code: `class Config {
  static #only = null;
  unit = '섭씨';

  static get() {
    Config.#only ??= new Config();
    return Config.#only;
  }
}

console.log(Config.get() === Config.get());

// JS 에서는 파일 맨 바깥에 둔 객체 하나로 충분해요
const settings = { unit: '섭씨' };

function weatherPage() {
  settings.unit = '화씨';
}

weatherPage();
console.log('다른 화면에서 봐도:', settings);`,
    see: ['module-script', 'export', 'static', 'once', 'idea-module-pattern', 'idea-dependency-injection'],
    kw: 'singleton 싱글톤 하나만 만들기 인스턴스 하나 전역 객체 같이 쓰는 설정 객체 공유',
  },
  {
    id: 'idea-observer', name: '옵저버', ko: '바뀌면 알려 주기', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '값을 가진 쪽이 소식을 받을 함수들을 모아 두었다가, 값이 바뀌면 모두 불러 주는 방식이에요. 값 하나가 바뀔 때 화면 여러 곳을 함께 고치는 데 써요.',
    pro: '지켜보는 쪽이 함수를 맡기면, 값을 가진 쪽은 누가 듣는지 모른 채 차례로 불러요. 브라우저의 addEventListener 가 바로 이 꼴이라서 이벤트로 되는 일이면 EventTarget 을 먼저 써요. 직접 만들 때는 함수를 Set 에 담아 같은 함수가 두 번 들어가지 않게 하고, 맡길 때 떼는 함수를 돌려줘요. EventTarget 은 한 리스너가 오류를 내도 나머지를 부르지만, 반복문으로 직접 부르면 거기서 멈춰요.',
    tips: ['화면을 닫을 때 떼는 함수를 꼭 불러요. 떼지 않으면 없어진 화면의 함수가 계속 불리고 메모리에도 남아요.', '알림을 받은 함수가 그 값을 다시 바꾸면 알림이 끝없이 돌 수 있어요. 값이 그대로면 알리지 않게 해요.', '듣는 곳이 하나뿐이면 그 함수를 바로 부르는 편이 나아요.'],
    code: `const watchers = new Set();

function watch(fn) {
  watchers.add(fn);
  return () => watchers.delete(fn);
}

function changeSky(sky) {
  for (const fn of watchers) fn(sky);
}

const stopTitle = watch((sky) => console.log('머리말:', sky));
watch((sky) => console.log('준비물:', sky === '비' ? '우산' : '모자'));

changeSky('비');
stopTitle();
changeSky('맑음');`,
    see: ['idea-pub-sub', 'add-event-listener', 'custom-event', 'set', 'mutation-observer', 'idea-memory-leak', 'idea-command'],
    kw: 'observer pattern 감시자 구독 subscribe 알림 값이 바뀌면 실행 상태 변화 리스너',
  },
  {
    id: 'idea-pub-sub', name: '발행과 구독', ko: '서로 모르고 나누는 소식', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '소식을 내는 쪽과 듣는 쪽이 서로를 모른 채, 가운데 게시판을 두고 소식을 주고받는 방식이에요. 화면의 한 부분이 다른 부분을 직접 부르지 않게 할 때 써요.',
    pro: '영어로는 줄여서 Pub/Sub 이라고 해요. 옵저버는 듣는 쪽이 값을 가진 쪽을 찾아가 붙지만, 여기서는 둘 다 게시판과 소식 이름만 알아요. 브라우저에는 new EventTarget() 이 있어서 게시판을 따로 만들지 않아도 돼요. CustomEvent 의 detail 에 자료를 담아 dispatchEvent 로 내면, 듣는 함수들이 그 자리에서 차례로 불려요. 다른 탭에 보내려면 BroadcastChannel 을 써요.',
    tips: ['소식 이름을 잘못 적으면 오류 없이 아무 일도 안 일어나요. 이름은 상수로 한 곳에 모아 둬요.', '늦게 들어온 쪽은 지나간 소식을 못 받아요. 지금 값이 필요하면 값을 담아 두는 곳을 따로 둬요.', '누가 듣는지 코드만 봐서는 찾기 어려워요. 바로 불러도 되는 가까운 사이에는 쓰지 않아요.'],
    code: `const board = new EventTarget();

board.addEventListener('trip:add', (event) => {
  console.log('지도에 핀 꽂기:', event.detail.city);
});

board.addEventListener('trip:add', (event) => {
  console.log('경비에 더하기:', event.detail.cost);
});

// 아래 함수는 지도와 경비가 있는 줄도 몰라요
function addTrip(city, cost) {
  const news = new CustomEvent('trip:add', { detail: { city, cost } });
  board.dispatchEvent(news);
}

addTrip('강릉', 52000);`,
    see: ['idea-observer', 'custom-event', 'dispatch-event', 'broadcast-channel', 'idea-memory-leak', 'make-event-bus'],
    kw: 'pub sub publish subscribe 이벤트 버스 event bus 이벤트 에미터 게시판 메시지 컴포넌트끼리 통신',
    mdn: 'Web/API/EventTarget/EventTarget',
  },
  {
    id: 'idea-strategy', name: '전략 패턴', ko: '방법만 갈아 끼우기', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '하는 일은 같은데 방법이 여럿일 때, 방법마다 함수를 따로 만들어 골라 넣는 방식이에요. 부르는 코드는 그대로 두고 방법만 갈아 끼울 수 있어요.',
    pro: '다른 언어에서는 방법마다 클래스를 만들기도 하지만, JS 는 함수를 값처럼 넘길 수 있어서 함수면 충분해요. 이미 늘 쓰고 있어요. sort 에 넣는 비교 함수와 filter 에 넣는 조건 함수가 전략이에요. 같은 값을 받고 같은 꼴의 값을 돌려줘야 서로 갈아 끼울 수 있어요. 방법이 둘뿐이고 늘어날 일이 없으면 if 하나가 더 읽기 쉬워요.',
    tips: ['사용자가 고르는 방법이면 함수들을 객체에 담아요. select 의 value 로 바로 꺼낼 수 있어요.', '방법 함수는 필요한 값을 모두 인수로 받게 해요. 바깥 변수를 읽으면 다른 곳에서 갈아 끼울 수 없어요.'],
    code: `const byCost = (a, b) => a.cost - b.cost;
const byTime = (a, b) => a.hours - b.hours;

function best(rides, compare) {
  return rides.toSorted(compare)[0].name;
}

const rides = [
  { name: '기차', cost: 59800, hours: 3 },
  { name: '버스', cost: 34000, hours: 5 },
  { name: '비행기', cost: 71000, hours: 1 },
];

const ways = { 싸게: byCost, 빨리: byTime };
for (const [name, compare] of Object.entries(ways)) {
  console.log(name, '가려면', best(rides, compare));
}`,
    see: ['higher-order', 'callback', 'array-to-sorted', 'idea-lookup-table', 'idea-polymorphism', 'idea-command'],
    kw: 'strategy pattern 알고리즘 바꾸기 방법 고르기 함수 넘기기 비교 함수 정렬 기준 바꾸기',
  },
  {
    id: 'idea-state-machine', name: '상태 기계', ko: '정해진 다음 상태', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '지금 상태와 일어난 일을 보고 다음 상태를 정하는 표를 만들어 두는 방식이에요. 신호등처럼 정해진 길로만 바뀌어서, 있을 수 없는 상태가 생기지 않아요.',
    pro: '유한 상태 기계(finite state machine)를 줄여 FSM 이라고도 해요. 상태는 한 번에 하나고, 일어난 일이 다음 상태를 정해요. 불러오는 중과 오류를 isLoading · isError 두 불리언으로 두면 둘 다 참인 엉뚱한 때가 생겨요. 상태 이름 하나로 두면 그럴 수 없어요. 표에 없는 일은 무시하거나 오류로 알려요. 그래서 불러오는 중에 단추를 또 눌러도 요청이 두 번 가지 않아요. 켜짐과 꺼짐 둘뿐이면 불리언 하나로 충분해요.',
    tips: ['상태 이름을 요소의 data-state 속성에도 적어 둬요. CSS 가 그 값을 보고 모양을 바꿀 수 있어요.', '표를 그림으로 그려 봐요. 나가는 길이 없는 상태가 있으면 화면이 거기서 멈춰요.', '몇 번째 다시 하는지 같은 숫자는 상태 이름에 넣지 말고 따로 둬요. 넣으면 상태가 끝없이 늘어나요.'],
    code: `const NEXT = {
  대기: { 검색: '로딩' },
  로딩: { 성공: '결과', 실패: '오류' },
  결과: { 검색: '로딩' },
  오류: { 다시: '로딩' },
};

let state = '대기';

function send(event) {
  const next = NEXT[state][event];
  console.log(\`\${event}: \${state} > \${next ?? '그대로'}\`);
  state = next ?? state;
}

// 로딩 중에 또 누른 검색은 표에 없어서 무시돼요
for (const event of ['검색', '검색', '실패', '다시', '성공']) send(event);`,
    see: ['idea-lookup-table', 'switch', 'dataset', 'op-nullish', 'idea-observer', 'promise-states', 'make-reaction'],
    kw: 'state machine 상태 머신 FSM 유한 상태 로딩 성공 실패 화면 단계 전이 두 번 누르기 막기',
    mdn: 'Glossary/State_machine',
  },
  {
    id: 'idea-command', name: '명령 패턴', ko: '되돌릴 수 있는 일', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '할 일을 하기와 되돌리기 한 짝으로 묶어 값처럼 모아 두는 방식이에요. 한 일을 차례로 쌓아 두면 되돌리기와 다시 하기를 만들 수 있어요.',
    pro: '일을 바로 하지 않고 { do, undo } 객체로 만들어 실행하는 함수에 건네요. 되돌린 일은 undone 으로 옮겨 두었다가 다시 해요. 되돌린 다음에 새 일을 하면 undone 은 비워야 해요. 이미 다른 길로 갔기 때문이에요. 자료가 작으면 바뀔 때마다 통째로 쌓아 두는 쪽이 훨씬 쉬워요. 일마다 되돌리는 코드를 적지 않아도 돼요. 이 방식은 자료가 크거나 한 일을 기록하고 보내야 할 때 맞아요.',
    tips: ['지우는 일은 지우기 전의 값과 자리를 함께 기억해야 되돌릴 수 있어요.', '쌓는 개수에 끝을 정해요. 오래 쓰면 지난 일이 메모리에 계속 남아요.', '글칸에 친 글을 되돌리는 것은 브라우저가 이미 해 줘요. 직접 만든 화면에만 필요해요.'],
    code: `const bag = ['지도'];
const add = (item) => ({
  do: () => bag.push(item),
  undo: () => bag.pop(),
});

const done = [];
const undone = [];

function run(command) {
  command.do();
  done.push(command);
  console.log('하기:', bag.join(' · '));
}

function undo() {
  const command = done.pop();
  command.undo();
  undone.push(command);
  console.log('되돌리기:', bag.join(' · '));
}

run(add('우산'));
run(add('물병'));
undo();

// 다시 하기. 되돌린 뒤에 새 일을 했다면 undone 을 먼저 비워요
run(undone.pop());`,
    see: ['make-undo', 'idea-immutability', 'array-push', 'closure', 'make-stack'],
    kw: 'command pattern 커맨드 패턴 되돌리기 undo redo 실행 취소 다시 실행 한 일 쌓기 기록',
  },
  {
    id: 'idea-decorator', name: '꾸며 주는 함수', ko: '감싸서 더한 기능', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '함수를 고치지 않고, 그 함수를 감싼 새 함수를 만들어 앞뒤에 할 일을 더하는 방식이에요. 기록 남기기나 시간 재기처럼 여러 함수에 똑같이 붙일 일에 써요.',
    pro: '데코레이터라고도 해요. 받은 인수를 그대로 넘기고 나온 값도 그대로 돌려줘야, 부르는 쪽이 감싼 줄 모르고 써요. this 를 쓰는 메서드를 감쌀 때는 화살표 함수 대신 function 으로 적고 fn.apply(this, args) 로 불러요. once · memoize · debounce 도 모두 이 꼴이에요. 클래스의 메서드 위에 @log 처럼 적는 문법은 아직 브라우저가 알아듣지 못해요. TypeScript 같은 도구가 바꿔 준 코드만 돌아가요.',
    tips: ['여러 겹으로 감싸면 바깥 것이 먼저 시작하고 나중에 끝나요. withLog(withTime(fn)) 은 기록이 시간 재기를 감싸요.', '감싼 함수의 name 과 length 는 본래 함수와 달라요. 오류의 stack 에도 한 겹이 더 보여요.', '한 함수에만 필요한 일이면 그 함수 안에 바로 적는 편이 찾기 쉬워요.'],
    code: `function withLog(fn) {
  return (...args) => {
    console.log('부름:', ...args);
    const result = fn(...args);
    console.log('나옴:', result);
    return result;
  };
}

const cost = (days, won) => days * won;
const hello = (city) => \`\${city} 도착\`;

const costLog = withLog(cost);
const helloLog = withLog(hello);

const total = costLog(3, 40000);
helloLog('강릉');
console.log('돌려받은 값도 그대로:', total);`,
    see: ['higher-order', 'once', 'memoize', 'debounce', 'op-rest', 'call-apply', 'idea-adapter'],
    kw: 'decorator 데코레이터 함수 감싸기 wrapper 래퍼 기능 덧붙이기 로그 붙이기 골뱅이 문법 미들웨어',
    mdn: 'Glossary/Wrapper',
  },
  {
    id: 'idea-adapter', name: '어댑터', ko: '모양을 맞춰 주는 함수', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '모양이 다른 자료나 함수를 우리 코드가 쓰는 모양으로 바꿔 주는 함수예요. 다른 나라 콘센트에 끼우는 플러그처럼, 사이에 하나만 끼우면 양쪽을 고치지 않아도 돼요.',
    pro: '서버가 준 이름이나 단위가 우리 것과 다를 때 받자마자 한 번 바꿔요. 그 뒤의 코드는 모두 우리 모양만 봐요. 서버가 바뀌어도 고칠 곳은 어댑터 한 곳이에요. 함수도 맞출 수 있어요. 콜백을 받는 옛 함수를 프로미스로 감싸는 것도 어댑터예요. 양쪽이 모두 내 코드라면 사이에 끼우지 말고 한쪽을 고쳐 모양을 맞춰요.',
    tips: ['빠진 값의 기본값도 여기서 채워요. 화면 곳곳에 ?? 를 적지 않아도 돼요.', '받은 모양이 맞는지도 이곳에서 확인해요. 서버가 이름을 바꾸면 화면보다 여기서 먼저 알아채요.', '서버로 보낼 때는 거꾸로 바꾸는 함수를 바로 옆에 둬요. 떨어져 있으면 한쪽만 고치기 쉬워요.'],
    code: `const toWeather = (raw) => ({
  city: raw.city_name,
  temp: Math.round((raw.temp_f - 32) / 1.8),
});

const fromServer = { city_name: '부산', temp_f: 77 };
console.log(toWeather(fromServer));

// 화면은 우리 모양 하나만 알면 돼요
function show({ city, temp }) {
  console.log(\`\${city} \${temp}도\`);
}

// 모양이 다른 자료가 또 와도 어댑터만 하나 더해요
const rowToWeather = ([city, temp]) => ({ city, temp: Number(temp) });

show(toWeather(fromServer));
show(rowToWeather(['제주', '21']));`,
    see: ['destructuring-object', 'object-literal', 'fetch', 'promise', 'op-nullish', 'idea-type-check'],
    kw: 'adapter 어댑터 패턴 자료 모양 바꾸기 이름 바꾸기 변환 함수 서버 응답 맞추기 snake_case camelCase',
  },
  {
    id: 'idea-builder', name: '빌더', ko: '단계로 나눈 만들기', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '넣을 것을 한 단계씩 이어 부르며 정하고, 마지막에 build 로 완성하는 방식이에요. 같은 것을 여러 번 더하거나 조건에 따라 단계가 갈릴 때 써요.',
    pro: '단계마다 자기를 돌려줘서 점으로 이어 불러요. build 에서 빠진 것을 한꺼번에 확인하니 덜 만든 객체가 밖으로 나가지 않아요. 다른 언어에서는 생성자에 넣을 값이 너무 많을 때 널리 써요. JS 는 { city, days } 처럼 이름 붙은 값을 바로 넘길 수 있어서, 값만 많은 경우라면 설정 객체로 충분해요. 검색 조건이나 주소처럼 조각을 하나씩 이어 붙여 만드는 것에 잘 맞아요.',
    tips: ['build 는 안의 값을 베껴서 돌려줘요. 그대로 주면 빌더를 더 부를 때 이미 내준 객체까지 바뀌어요.', '빠진 값의 오류는 단계마다 내지 말고 build 에서 내요. 그래야 어떤 차례로 불러도 돼요.'],
    code: `const trip = plan()
  .to('강릉')
  .stop('바다')
  .stop('시장')
  .build();
console.log(trip);

function plan() {
  const draft = { city: '', stops: [] };
  return {
    to(city) {
      draft.city = city;
      return this;
    },
    stop(name) {
      draft.stops.push(name);
      return this;
    },
    build() {
      if (!draft.city) throw new Error('갈 곳을 정해 주세요');
      return structuredClone(draft);
    },
  };
}`,
    see: ['idea-chaining', 'idea-options-object', 'idea-factory', 'this', 'structured-clone'],
    kw: 'builder pattern 빌더 패턴 단계별로 만들기 build 이어 부르기 객체 조립 검색 조건 만들기',
  },
  {
    id: 'idea-chaining', name: '메서드 이어 부르기', ko: '점으로 잇는 메서드', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '메서드가 돌려준 값에 바로 점을 찍어 다음 메서드를 부르는 방식이에요. 중간 변수 없이 위에서 아래로 읽혀요. 내가 만든 메서드도 this 를 돌려주면 이어 부를 수 있어요.',
    pro: '메서드 체이닝(method chaining)이라고 해요. 이어지는 까닭은 돌려준 값에 다음 메서드가 있어서예요. 배열의 filter 와 map 은 새 배열을, 문자열의 trim 은 새 문자열을 돌려줘요. Map 의 set 과 Set 의 add 는 자기 자신을 돌려줘요. push 는 길이를, forEach 와 classList.add 는 undefined 를 돌려줘서 거기서 끊겨요. sort 는 이어지지만 원본을 바꿔요. 이어진다고 모두 새 배열은 아니에요.',
    tips: ['return this 를 빠뜨리면 다음 점에서 undefined 의 속성을 읽으려 했다는 TypeError 가 나요.', '없을 수도 있는 자리는 ?. 로 이어요. 없으면 뒤의 부르기를 모두 건너뛰고 undefined 가 돼요.', '길게 이어지면 뜻이 바뀌는 자리에서 끊어 변수에 이름을 붙여요. 중간 값을 찍어 보기도 쉬워요.'],
    code: `const bag = {
  items: [],
  add(name) {
    this.items.push(name);
    return this;
  },
};

console.log(bag.add('우산').add('지도').items);

// push 는 길이를 돌려줘서 더 이을 수 없어요
console.log(bag.items.push('모자'));

const text = ' 부산, 서울 ,제주 ';
const cities = text
  .split(',')
  .map((city) => city.trim())
  .toSorted()
  .join(' · ');
console.log(cities);`,
    see: ['this', 'return', 'array-map', 'array-filter', 'op-optional-chaining', 'idea-builder'],
    kw: 'method chaining 메서드 체이닝 점으로 연결 이어 쓰기 return this 체인 연속 호출 한 줄로',
  },
  {
    id: 'idea-dependency-injection', name: '의존성 주입', ko: '쓸 것을 밖에서 받기', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '함수가 쓸 도구를 안에서 직접 찾지 않고 밖에서 받는 방식이에요. 진짜 대신 가짜를 넣을 수 있어서, 맑은 날에도 비 오는 날의 답을 시험해 볼 수 있어요.',
    pro: '의존성 주입(dependency injection)을 줄여 DI 라고 해요. 의존성은 함수가 기대는 도구예요. 지금 시각, 난수, fetch, 저장소처럼 부를 때마다 달라지거나 바깥을 건드리는 것을 밖에서 받아요. JS 에서는 매개변수로 받으면 그것이 곧 주입이에요. 기본값에 진짜를 적어 두면 평소에는 아무것도 넘기지 않아도 돼요. 무엇을 어디에 넣을지 대신 정해 주는 도구는 아주 큰 프로그램에서나 필요해요. 늘 같은 답을 주는 셈까지 밖에서 받을 까닭은 없어요.',
    tips: ['가짜도 진짜와 같은 꼴이어야 해요. 진짜가 프로미스를 돌려주면 가짜도 async 함수로 만들어요.', '받을 도구가 서넛을 넘으면 객체 하나로 묶어 받아요. 그래도 많으면 함수가 하는 일이 너무 많은 거예요.'],
    code: `const askSky = () => (Math.random() < 0.5 ? '비' : '맑음');

function pack(getSky = askSky) {
  return getSky() === '비' ? '우산' : '모자';
}

console.log(pack(() => '비'));
console.log(pack(() => '맑음'));
console.log('아무것도 안 넘기면 진짜로:', pack());

// 안에서 바로 부르면 비 오는 날을 골라서 시험할 수 없어요
function packFixed() {
  return askSky() === '비' ? '우산' : '모자';
}

console.log('부를 때마다 달라요:', packFixed(), packFixed(), packFixed());`,
    see: ['default-parameters', 'callback', 'pure-function', 'idea-side-effect', 'idea-unit-test', 'idea-singleton'],
    kw: 'dependency injection DI 가짜 넣기 mock 목 시험하기 쉬운 코드 매개변수로 받기 난수 시각 고정',
  },
  {
    id: 'idea-composition', name: '상속보다 조합', ko: '골라 담아 만들기', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '부모를 물려받아 늘리는 대신, 작은 부품을 골라 담아 만드는 방식이에요. 여행 가방을 싸듯이 쓸 기능만 넣으면 돼요.',
    pro: "상속은 ‘무엇의 한 종류’일 때, 조합은 ‘무엇을 가지고 있다’일 때 맞아요. 상속은 부모의 것을 모두 물려받아서 필요 없는 것도 따라오고, 부모를 고치면 자식이 함께 흔들려요. 조합은 부품을 속성으로 담고 일을 맡겨요. 부품만 따로 시험하고 갈아 끼울 수 있어요. 상속이 맞는 자리도 있어요. 새 오류 종류를 만드는 extends Error 와 새 요소를 만드는 extends HTMLElement 가 그래요.",
    tips: ['부품을 밖에서 바로 만지게 하고 싶지 않으면, 부품에 그대로 넘기는 한 줄짜리 메서드를 둬요.', '부품을 안에서 만들지 않고 생성자로 받으면 시험할 때 가짜 부품을 넣을 수 있어요.', '함수를 이어 붙이는 함수 합성과 이름이 비슷해요. 여기서는 객체가 다른 객체를 가지는 것을 말해요.'],
    code: `class Trip {
  budget = new Budget();
  bag = new Bag();
}
class Walk {
  bag = new Bag();
}

// 물려받으면 산책에 필요 없는 돈까지 딸려 와요
class WalkBad extends Trip {}

class Budget {
  left = 120000;
}
class Bag {
  items = [];
  add(name) {
    this.items.push(name);
    console.log('가방:', this.items);
  }
}

for (const Kind of [Trip, WalkBad, Walk]) {
  console.log(Kind.name, '·', Object.keys(new Kind()).join(' + '));
}

const walk = new Walk();
walk.bag.add('물병');`,
    see: ['extends', 'class', 'mixin', 'compose', 'idea-dependency-injection', 'idea-polymorphism'],
    kw: 'composition over inheritance 합성 상속 대신 부품 has-a is-a 객체 합치기 클래스 나누기',
  },
  {
    id: 'idea-encapsulation', name: '캡슐화', ko: '감추고 길만 열기', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '안쪽 값은 감추고 정해 둔 메서드로만 다루게 하는 방식이에요. 역의 발권기처럼 단추만 누를 수 있고 속은 못 만져서, 값이 엉뚱하게 바뀌지 않아요.',
    pro: 'JS 에서는 클래스의 # 필드, 클로저 속 변수, export 하지 않은 모듈 변수로 감춰요. 모든 바꾸기가 메서드를 지나니 그곳에서 값을 확인할 수 있고, 속을 어떻게 담았는지 나중에 바꿔도 쓰는 쪽은 그대로예요. 안쪽 배열이나 객체를 그대로 돌려주면 밖에서 고칠 수 있어서 감춘 것이 새요. 베낀 것을 주거나 필요한 답만 주는 메서드를 만들어요. _stops 처럼 밑줄을 붙이는 것은 약속일 뿐 막지는 못해요.',
    tips: ['값마다 get 과 set 을 다 열어 두면 감춘 것이 아니에요. 값을 넣게 하지 말고 더하기 · 빼기처럼 하는 일을 열어요.', '실수를 막는 것이지 비밀을 지키는 것이 아니에요. 개발자 도구에서는 # 필드도 들여다보여요.', '자료만 담아 옮기는 객체는 감출 것이 없어요. { city, temp } 그대로 둬요.'],
    code: `class Route {
  #stops = ['서울'];
  add(city) {
    if (this.#stops.includes(city)) return;
    this.#stops.push(city);
  }
  get copy() {
    return [...this.#stops];
  }
  get leak() {
    return this.#stops;
  }
  show(when) {
    console.log(when, this.#stops.join(' > '));
  }
}

const route = new Route();
route.add('부산');
route.add('부산');
route.show('두 번 넣어도:');

route.copy.push('제주');
route.show('베낀 것을 고쳐도:');

route.leak.push('제주');
route.show('속을 그대로 주면:');`,
    see: ['private-fields', 'private-methods', 'class-getter', 'closure', 'object-copy', 'idea-module-pattern'],
    kw: 'encapsulation 은닉 정보 숨기기 private 값 감추기 getter setter 객체 지향 사본 돌려주기',
    mdn: 'Glossary/Encapsulation',
  },
  {
    id: 'idea-polymorphism', name: '다형성', ko: '같은 이름 다른 일', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '서로 다른 객체가 같은 이름의 메서드를 저마다 다르게 가진 것이에요. 기차든 버스든 종류를 묻지 않고 fare() 를 부르면 저마다의 요금이 나와요.',
    pro: '폴리모피즘이라고도 해요. 여러 모양이라는 뜻이에요. 종류를 if 나 switch 로 가르는 코드가 여기저기 퍼져 있으면, 종류마다 객체를 만들고 같은 이름의 메서드를 둬요. 새 종류가 생겨도 부르는 코드는 그대로예요. JS 는 클래스가 같은지 따지지 않고 그 이름의 메서드가 있는지만 봐요. 이것을 덕 타이핑이라고 하고, 그래서 상속하지 않아도 돼요. 늘 쓰는 toString 도 그래요. 배열과 날짜와 숫자가 저마다 다른 글을 내줘요.',
    tips: ['이름이 같으면 받는 값과 돌려주는 값의 꼴도 맞춰요. 하나만 글을 돌려주면 부르는 쪽이 다시 종류를 물어야 해요.', '그 메서드가 없는 객체가 섞이면 부르는 순간 is not a function 오류가 나요.', '종류를 가르는 곳이 한 군데뿐이면 if 나 표가 더 읽기 쉬워요.'],
    code: `const train = { name: '기차', fare: (km) => km * 110 };
const bus = { name: '버스', fare: (km) => km * 70 };
const taxi = { name: '택시', fare: (km) => 4800 + km * 1000 };

for (const ride of [train, bus, taxi]) {
  console.log(ride.name, ride.fare(10));
}

// 종류를 묻는 함수는 탈것이 하나 늘 때마다 고쳐야 해요
function fareByName(name, km) {
  if (name === '기차') return km * 110;
  if (name === '버스') return km * 70;
  return 4800 + km * 1000;
}

for (const name of ['기차', '버스', '택시']) {
  console.log(name, fareByName(name, 10));
}`,
    see: ['method', 'class', 'extends', 'switch', 'idea-strategy', 'msg-not-function'],
    kw: 'polymorphism 폴리모피즘 덕 타이핑 duck typing 메서드 오버라이딩 종류마다 다르게 객체 지향',
    mdn: 'Glossary/Polymorphism',
  },
  {
    id: 'idea-type-check', name: '값의 종류 확인하기', ko: '받은 값 살피기', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '받은 값이 생각한 종류가 맞는지 함수 맨 앞에서 확인하는 일이에요. 글칸과 서버에서 온 값은 숫자처럼 보여도 문자열일 수 있어서, 셈하기 전에 봐요.',
    pro: '종류마다 확인하는 법이 달라요. 문자열 · 숫자 · 불리언 · 함수는 typeof, 배열은 Array.isArray, 셈할 수 있는 숫자인지는 Number.isFinite, 클래스로 만든 것은 instanceof 로 봐요. typeof null 은 object 라서 null 은 따로 봐요. 함수 위에 JSDoc 주석으로 @param {number} 를 적으면 편집기가 부르는 자리에서 알려 줘요. 주석이라 돌아갈 때는 아무것도 막지 않아요. 확인은 사용자와 서버처럼 바깥에서 값이 들어오는 곳에서만 해도 충분해요.',
    tips: ['Number() 로 바꾼 다음에는 NaN 인지 꼭 봐요. 빈 글자는 0 이 되니 빈 칸인지도 먼저 봐요.', '잘못된 값은 조용히 넘기지 말고 TypeError 를 던져요. 받은 값을 글에 적어 두면 찾기 쉬워요.', 'TypeScript 를 아는 편집기라면 첫 줄에 // 로 시작하는 @ts-check 주석을 적어 봐요. 잘못 넣은 값에 밑줄을 그어 줘요.'],
    code: `function kindOf(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
}

console.log([2, '2', null, ['2']].map(kindOf));

/** @param {number} nights 묵는 밤의 수 */
function plan(nights) {
  if (!Number.isFinite(nights)) {
    throw new TypeError(\`숫자가 올 곳에 \${kindOf(nights)} 이 왔어요\`);
  }
  return \`\${nights}박 \${nights + 1}일\`;
}

for (const nights of [2, '2']) {
  try {
    console.log(plan(nights));
  } catch (error) {
    console.log(error.message);
  }
}

// 확인하지 않으면 문자열 뒤에 1 이 글자로 붙어요
const loose = (nights) => \`\${nights}박 \${nights + 1}일\`;
console.log(loose('2'));`,
    see: ['typeof', 'array-is-array', 'number-is-finite', 'op-instanceof', 'comment', 'idea-typescript'],
    kw: 'type check 타입 확인 검사 자료형 JSDoc 문서 주석 값 검증 방어 코드 validation 숫자인지 확인',
  },
] satisfies JsEntry[]

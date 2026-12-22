// 오류 · 콘솔: 무엇이 잘못됐는지 알아내요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'console-log', name: 'console.log()', ko: '콘솔에 값 찍기', cat: 'error', lv: 1, kind: 'method',
    easy: '값을 콘솔에 찍어서 보여 줘요. 코드가 어떻게 돌아가는지 들여다볼 때 가장 먼저 꺼내는 도구예요.',
    pro: '값을 쉼표로 여러 개 넘기면 띄어쓰기 하나로 이어 찍어요. 객체와 배열은 펼쳐 볼 수 있게 보여 줘요. 브라우저 개발자 도구에서는 찍은 뒤에 객체가 바뀌면, 나중에 펼칠 때 바뀐 값이 보일 수 있어요. 첫 인수에 %s, %d, %o 같은 자리 표시를 쓰면 뒤의 값이 그 자리에 들어가요.',
    tips: ['변수 이름과 같이 보려면 console.log({ temp }) 처럼 중괄호로 감싸요.', '그 순간의 객체 모습을 남기려면 JSON.stringify(obj) 로 바꿔 찍어요.', '다 고친 뒤에는 지워요. 서비스에 남은 로그는 누구나 개발자 도구로 볼 수 있어요.'],
    sig: 'console.log(...values)', params: [['...values', '찍을 값. 쉼표로 여러 개를 줘도 돼요']], ret: '없음 (undefined)',
    code: `const city = '제주';
const temp = 18;

console.log('안녕하세요');
console.log(city, temp);
console.log(\`\${city} 날씨: \${temp}도\`);
console.log({ city, temp });
console.log([1, 2, 3], true, null, undefined);`,
    see: ['console-error', 'console-table', 'console-group', 'debugger', 'template-literal', 'property-shorthand', 'console-clear', 'vs-return-log'],
    kw: '콘솔 출력 찍기 로그 디버깅 확인 print 프린트 콘솔로그',
    mdn: 'Web/API/console/log_static',
  },
  {
    id: 'console-error', name: 'console.error()', ko: '오류 찍기', cat: 'error', lv: 2, kind: 'method',
    easy: 'console.log 처럼 값을 찍지만 빨간 오류로 눈에 띄게 보여 줘요. 노란 경고는 console.warn() 이에요.',
    pro: '개발자 도구에서 error 는 오류 수준, warn 은 경고 수준으로 찍혀서 수준별로 걸러 볼 수 있어요. 크롬에서는 어디서 불렸는지(호출 스택)도 펼쳐 볼 수 있어요. 찍기만 할 뿐 코드를 멈추지 않으니 멈춰야 하면 throw 를 써요. Node 에서는 표준 오류(stderr)로 나가요.',
    tips: ['console.error 를 불러도 다음 줄은 그대로 돌아가요.', 'catch 에서 잡은 오류를 console.error 로 찍으면 다른 로그 사이에서 눈에 잘 띄어요.', '개발자 도구의 수준 거르기에서 오류나 경고만 골라 볼 수 있어요.'],
    sig: 'console.error(...values)', params: [['...values', '찍을 값. warn 도 같은 꼴로 받아요']], ret: '없음 (undefined)',
    code: `function reserve(budget) {
  if (budget < 50000) throw new Error('경비가 모자라요');
  return '예약했어요';
}

console.log(reserve(120000));
console.warn('경비가 70000원 남았어요');

try {
  reserve(30000);
} catch (err) {
  console.error('예약하지 못했어요:', err.message);
}
console.log('그래도 다음 줄은 돌아가요');`,
    see: ['console-warn', 'console-log', 'try-catch', 'throw', 'error-object', 'console-group'],
    kw: '에러 출력 경고 빨간 노란 info debug stderr 콘솔에러',
    mdn: 'Web/API/console/error_static',
  },
  {
    id: 'console-table', name: 'console.table()', ko: '표로 찍기', cat: 'error', lv: 2, kind: 'method',
    easy: '배열이나 객체를 표로 찍어서 한눈에 견줘 보게 해요. 객체가 든 배열을 볼 때 특히 편해요.',
    pro: "배열이면 인덱스가, 객체면 키가 맨 왼쪽 칸이 되고, 안쪽 객체의 키가 열 이름이 돼요. 둘째 인수로 ['city'] 처럼 열 이름 배열을 주면 그 열만 보여 줘요. 안쪽 값이 객체가 아니면 값 칸 하나로 보여 주고, 표로 그릴 수 없는 값이면 console.log 처럼 찍어요.",
    tips: ['열이 너무 많으면 둘째 인수로 보고 싶은 열만 골라요.', '서버에서 받은 목록이 어떤 꼴인지 볼 때 console.log 보다 훨씬 읽기 쉬워요.'],
    sig: 'console.table(data, columns)', params: [['data', '표로 보여 줄 배열이나 객체'], ['columns', "보여 줄 열 이름 배열. ['city'] 처럼 적어요. 안 줘도 돼요"]], ret: '없음 (undefined)',
    code: `const weather = [
  { city: '서울', temp: 18, sky: '맑음' },
  { city: '부산', temp: 21, sky: '흐림' },
  { city: '제주', temp: 23, sky: '비' },
];

console.table(weather);
console.table(weather, ['city', 'temp']);
console.table({ 서울: 18, 부산: 21 });`,
    see: ['console-log', 'console-group', 'console-time', 'array-literal', 'object-literal', 'console-dir'],
    kw: '표 테이블 표로 보기 배열 보기 콘솔테이블',
    mdn: 'Web/API/console/table_static',
  },
  {
    id: 'console-time', name: 'console.time()', ko: '걸린 시간 재기', cat: 'error', lv: 3, kind: 'method', tok: ['time', 'timeEnd', 'timeLog'],
    easy: 'console.time 과 console.timeEnd 사이의 코드가 얼마나 걸렸는지 밀리초로 재서 찍어 줘요.',
    pro: "같은 이름표로 time 을 부르고 timeEnd 를 부르면 그 사이의 시간을 이름표와 함께 찍어요. timeLog 는 재기를 멈추지 않고 중간 시간만 찍어요. 이름표를 안 주면 'default' 로 재요. 잰 시간을 값으로 받아 계산하려면 performance.now() 두 번의 차이를 써요.",
    tips: ['time 과 timeEnd 의 이름표 글자가 같아야 해요. 하나라도 다르면 재지 못해요.', '한 번 잰 값은 들쭉날쭉해요. 여러 번 돌려서 견줘요.', '재는 동안 찍은 console.log 의 시간도 함께 들어가요.'],
    sig: 'console.time(label)', params: [['label', "이름표. timeEnd 에도 같은 이름표를 줘요. 안 주면 'default'"]], ret: '없음 (undefined)',
    code: `console.time('합계');

let total = 0;
for (let i = 1; i <= 100000; i++) {
  total += i;
}

console.timeLog('합계');
console.log(total);
console.timeEnd('합계');`,
    see: ['console-log', 'console-table', 'performance-now', 'for', 'performance-mark'],
    kw: '시간 재기 측정 성능 타이머 걸린 시간 벤치마크 timeEnd timeLog 콘솔타임',
    mdn: 'Web/API/console/time_static',
  },
  {
    id: 'console-group', name: 'console.group()', ko: '찍은 줄 묶기', cat: 'error', lv: 3, kind: 'method', tok: ['group', 'groupEnd', 'groupCollapsed'],
    easy: 'console.group 과 console.groupEnd 사이에 찍은 줄을 들여 써서 한 묶음으로 보여 줘요.',
    pro: '묶음 안에 다시 묶음을 만들 수 있고, 깊어질수록 더 들여 써요. 개발자 도구에서는 이름표를 눌러 묶음을 접고 펼 수 있어요. groupCollapsed 는 처음부터 접힌 채로 보여 줘요. groupEnd 를 빼먹으면 그 뒤에 찍는 줄이 모두 묶음 안에 들어가요.',
    tips: ['group 과 groupEnd 의 짝을 꼭 맞춰요.', '반복문에서 한 번 돌 때마다 묶으면 어느 차례의 값인지 알아보기 쉬워요.', 'Node 에서는 접히지 않고 들여쓰기만 돼요.'],
    sig: 'console.group(label)', params: [['label', '묶음 이름표. 안 줘도 돼요']], ret: '없음 (undefined)',
    code: `const trips = [
  { name: '봄', items: ['우산', '충전기'] },
  { name: '여름', items: ['모자'] },
];

for (const trip of trips) {
  console.group(trip.name + '의 준비물');
  for (const item of trip.items) {
    console.log(item);
  }
  console.groupEnd();
}
console.log('준비물을 모두 봤어요');`,
    see: ['console-log', 'console-table', 'console-time', 'for-of'],
    kw: '묶기 그룹 들여쓰기 접기 groupEnd groupCollapsed 콘솔그룹',
    mdn: 'Web/API/console/group_static',
  },
  {
    id: 'error-object', name: 'Error', ko: '오류 객체', cat: 'error', lv: 2, kind: 'class',
    easy: "무엇이 잘못됐는지 담는 객체예요. new Error('메시지') 로 만들고 throw 로 던져요.",
    pro: "name, message, stack 을 가져요. name 은 오류의 종류, message 는 만들 때 준 글, stack 은 오류가 만들어진 자리까지 함수가 불린 흐름이에요. stack 은 표준이 아니라서 꼴이 브라우저마다 달라요. String(err) 은 'Error: 메시지' 꼴이고, new 없이 Error('…') 로 불러도 똑같이 만들어져요.",
    tips: ['문자열을 그대로 throw 하지 말고 Error 로 감싸 던져요. 그래야 stack 이 남아요.', 'catch 로 받은 값이 꼭 Error 라는 보장은 없어요. instanceof Error 로 확인해요.', 'message 만 찍으면 종류를 놓쳐요. name 도 함께 봐요.'],
    sig: 'new Error(message, options)', params: [['message', '무엇이 잘못됐는지 적은 글'], ['options', '{ cause } 처럼 원인을 담는 설정. 안 줘도 돼요']], ret: '새 오류 객체',
    code: `const err = new Error('도시를 찾지 못했어요');
console.log(err.name);
console.log(err.message);
console.log(String(err));

function reserve(budget) {
  if (budget < 50000) throw new Error('경비가 모자라요');
  return '예약했어요';
}

try {
  reserve(30000);
} catch (e) {
  console.log(e instanceof Error, e.message);
}`,
    see: ['throw', 'try-catch', 'error-types', 'custom-error', 'error-cause', 'console-error', 'error-is-error'],
    kw: '에러 예외 exception message stack 메시지 스택 오류 만들기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Error',
  },
  {
    id: 'error-types', name: '오류의 종류', ko: '자주 보는 오류 이름', cat: 'error', lv: 2, kind: 'idea', tok: ['TypeError', 'ReferenceError', 'SyntaxError', 'RangeError'],
    easy: '오류는 이름으로 종류를 알려 줘요. 없는 변수를 쓰면 ReferenceError, 값이 맞지 않는 일을 하면 TypeError 처럼요.',
    pro: "TypeError 는 undefined 나 null 의 속성을 읽거나 함수가 아닌 것을 부를 때, ReferenceError 는 선언하지 않은 변수를 쓸 때 나요. SyntaxError 는 문법이 틀려 코드가 아예 돌지 못할 때와 JSON.parse 에 틀린 글을 줄 때 나요. RangeError 는 '맑음'.repeat(-1) 처럼 값이 허용 범위를 벗어날 때 나요. 모두 Error 를 물려받아요.",
    tips: ['TypeError 가 나면 점 앞의 값이 undefined 나 null 인지 먼저 찍어 봐요.', 'SyntaxError 가 난 스크립트는 한 줄도 돌지 않아요. 알려 준 줄 근처의 괄호와 따옴표를 봐요.', 'catch 에서 err instanceof TypeError 처럼 종류를 보고 다르게 처리할 수 있어요.'],
    code: `const tries = [
  () => undefined.name,
  () => notDeclared + 1,
  () => JSON.parse('{제주}'),
  () => '맑음'.repeat(-1),
];

for (const run of tries) {
  try {
    run();
  } catch (err) {
    console.log(err.name, err instanceof Error);
  }
}`,
    see: ['error-object', 'try-catch', 'custom-error', 'json-parse', 'op-optional-chaining', 'op-instanceof'],
    kw: '타입에러 레퍼런스에러 문법 오류 범위 오류 에러 종류 is not defined undefined',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Error#오류_유형',
  },
  {
    id: 'custom-error', name: '내 오류 만들기', ko: '오류 클래스 직접 만들기', cat: 'error', lv: 3, kind: 'idea',
    easy: 'class 로 Error 를 넓혀서 내 프로그램에 맞는 오류 종류를 만들어요. catch 에서 종류를 보고 다르게 처리할 수 있어요.',
    pro: 'class 이름 extends Error 로 만들고, constructor 에서 super(message) 를 부른 뒤 this.name 을 클래스 이름으로 바꿔요. name 을 안 바꾸면 Error 로 찍혀요. 처리에 필요한 값은 this.city 처럼 속성으로 더해 두고, catch 에서는 instanceof 로 종류를 가려요.',
    tips: ["this.name 을 바꾸지 않으면 'Error: …' 로 찍혀서 종류를 알아보기 어려워요.", '여기서 처리할 수 없는 오류는 catch 에서 다시 throw 해서 위로 넘겨요.', '코드를 ES5 로 낮춰 바꾸면(트랜스파일) instanceof 가 어긋날 수 있어요.'],
    code: `class WeatherError extends Error {
  constructor(city) {
    super(city + ' 날씨를 받지 못했어요');
    this.name = 'WeatherError';
    this.city = city;
  }
}

try {
  throw new WeatherError('제주');
} catch (err) {
  console.log(String(err));
  console.log(err instanceof WeatherError, err instanceof Error);
  if (err instanceof WeatherError) {
    console.log(\`\${err.city} 날씨는 잠시 뒤에 다시 받아요\`);
  }
}`,
    see: ['error-object', 'class', 'extends', 'super', 'op-instanceof', 'error-cause', 'msg-instanceof'],
    kw: '사용자 정의 오류 커스텀 에러 custom error extends Error 에러 클래스 상속',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Error#사용자_정의_에러_타입',
  },
  {
    id: 'error-cause', name: 'error.cause', ko: '오류의 원인 붙이기', cat: 'error', lv: 3, kind: 'prop',
    easy: '오류를 새로 던질 때 원래 오류를 cause 에 담아 둬요. 무엇 때문에 일이 틀어졌는지 끝까지 따라갈 수 있어요.',
    pro: "new Error('메시지', { cause: err }) 처럼 둘째 인수로 줘요. 잡은 오류를 알기 쉬운 말로 감싸 다시 던져도 처음 오류가 사라지지 않아요. cause 에는 어떤 값이든 넣을 수 있고, 주지 않으면 cause 속성 자체가 없어요.",
    tips: ['감싸서 다시 던질 때 원래 오류를 cause 로 남기면 로그에서 진짜 원인을 찾기 쉬워요.', 'err.cause 를 거슬러 올라가며 찍으면 오류가 이어진 사슬을 모두 볼 수 있어요.'],
    code: `function readWeather(text) {
  try {
    return JSON.parse(text);
  } catch (err) {
    throw new Error('날씨를 읽지 못했어요', { cause: err });
  }
}

try {
  readWeather('{제주}');
} catch (err) {
  console.log(err.message);
  console.log(err.cause.name, err.cause instanceof SyntaxError);
}

console.log('cause' in new Error('원인 없음'));`,
    see: ['error-object', 'custom-error', 'try-catch', 'throw', 'json-parse'],
    kw: '원인 오류 감싸기 다시 던지기 rethrow 에러 체인 연쇄',
    since: 2021,
    mdn: 'Web/JavaScript/Reference/Global_Objects/Error/cause',
  },
  {
    id: 'debugger', name: 'debugger', ko: '여기서 멈추기', cat: 'error', lv: 2, kind: 'syntax',
    easy: '개발자 도구가 열려 있으면 이 줄에서 코드를 멈춰요. 멈춘 동안 변수 값을 하나씩 들여다볼 수 있어요.',
    pro: '중단점(breakpoint)을 코드에 직접 적는 문장이에요. 개발자 도구가 닫혀 있으면 아무 일도 하지 않고 지나가요. 멈추면 그 자리의 변수와 호출 스택을 보고, 한 줄씩 넘기며 흐름을 따라갈 수 있어요. 서비스에 올리기 전에는 꼭 지워요.',
    tips: ['개발자 도구를 먼저 열고 나서 코드를 다시 돌려야 멈춰요.', '조건을 걸려면 if (total > 100000) debugger; 처럼 써요.', '반복문 안에 두면 돌 때마다 멈춰요. 개발자 도구의 조건부 중단점이 더 편할 수 있어요.'],
    code: `const costs = [35000, 42000, 28000];
let total = 0;

for (const cost of costs) {
  total += cost;
  // 개발자 도구가 열려 있으면 여기서 멈춰요
  debugger;
  console.log('지금까지', total);
}

console.log('경비 합계', total);`,
    see: ['console-log', 'try-catch', 'error-object', 'for-of', 'idea-devtools'],
    kw: '디버거 디버깅 중단점 브레이크포인트 breakpoint 멈추기 개발자 도구',
    mdn: 'Web/JavaScript/Reference/Statements/debugger',
  },
] satisfies JsEntry[]

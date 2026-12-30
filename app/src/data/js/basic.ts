// 기초 문법과 연산자
import type { JsEntry } from '../../types'

export default [
  {
    id: 'comment', name: '// · /* */', ko: '코드에 남기는 메모', cat: 'basic', lv: 1, kind: 'syntax',
    easy: '코드 사이에 사람이 읽을 메모를 남겨요. 주석은 실행되지 않아서, 줄 앞에 // 를 붙이면 그 줄을 잠깐 끌 수도 있어요.',
    pro: '// 는 그 줄 끝까지, /* 부터 */ 까지는 여러 줄에 걸쳐 주석이에요. 블록 주석은 겹쳐 쓸 수 없어서 안쪽의 */ 에서 끝나 버려요. 문자열 안의 // 는 주석이 아니에요. /** */ 꼴로 쓰는 JSDoc 은 편집기가 함수 설명과 자료형 힌트로 보여 줘요.',
    tips: ['무엇을 하는지보다 왜 그렇게 했는지를 적어요.', '대부분의 편집기에서 Ctrl + / (맥은 Cmd + /) 로 고른 줄을 주석으로 바꾸고 되돌려요.', '주석으로 꺼 둔 코드를 오래 두지 말고, 쓰지 않으면 지워요.'],
    code: `// 하루 여행 경비예요 (원)
const daily = 60000;
let days = 2;

// days = 5;
console.log(daily * days);

/*
  여러 줄 주석이에요.
  console.log('이 줄은 돌지 않아요');
*/
console.log('// 따옴표 안은 주석이 아니에요');`,
    see: ['idea-good-comment', 'semicolon', 'strict-mode', 'naming', 'html:comment', 'css:idea-comment'],
    kw: '주석 코멘트 끄기 비활성화 JSDoc 슬래시 한 줄 여러 줄',
    mdn: 'Web/JavaScript/Reference/Lexical_grammar#comments',
  },
  {
    id: 'semicolon', name: ';', ko: '문장 끝 표시', cat: 'basic', lv: 1, kind: 'syntax',
    easy: '세미콜론(;)은 한 문장이 끝났다는 표시예요. 빠뜨려도 줄바꿈을 보고 채워 줄 때가 많지만, 늘 붙이는 습관이 안전해요.',
    pro: '다음 줄을 앞 줄에 이어 읽으면 문법이 틀릴 때만 엔진이 줄 끝에 세미콜론을 채워요. 이를 세미콜론 자동 삽입(ASI)이라고 해요. 그래서 다음 줄이 ( 나 [ 나 ` 로 시작하면 앞 줄에 이어 붙여 읽어요. 반대로 return 바로 뒤에서 줄을 바꾸면 그 자리에 세미콜론이 들어가 undefined 를 돌려줘요.',
    tips: ['줄이 ( 나 [ 로 시작하면 앞 줄 끝에 세미콜론이 있는지 꼭 봐요.', 'return 과 돌려줄 값은 같은 줄에서 시작해요.', 'if (조건); { } 처럼 괄호 뒤에 붙이면 빈 문장이 생겨서 { } 안이 늘 돌아요.'],
    code: `const city = '서울'
console.log(city)

function getTemp() {
  return
    18;
}
console.log(getTemp());

try {
  // 아래 두 줄은 '제주'[1, 2].forEach(…) 한 줄로 읽혀요
  const next = '제주'
  [1, 2].forEach((n) => console.log(n))
} catch (e) {
  console.log(e.name);
}`,
    see: ['comment', 'return', 'iife', 'array-literal', 'template-literal'],
    kw: '세미콜론 쌍반점 ASI 자동 삽입 줄바꿈 문장 끝',
    mdn: 'Web/JavaScript/Reference/Lexical_grammar#automatic_semicolon_insertion',
  },
  {
    id: 'let', name: 'let', ko: '바뀌는 값에 이름 붙이기', cat: 'basic', lv: 1, kind: 'syntax',
    easy: '값에 이름을 붙여 두고 나중에 다른 값으로 바꿀 수 있어요. 이렇게 이름 붙인 것을 변수라고 해요.',
    pro: '블록({ }) 안에서만 살아 있는 블록 스코프 변수예요. 같은 스코프에서 같은 이름을 다시 선언할 수 없고, 선언한 줄보다 앞에서 쓰면 ReferenceError 가 나요. 이 구간을 일시적 사각지대(TDZ)라고 해요.',
    tips: ['바꿀 일이 없는 값은 const 로 만들어요.', '처음 값을 안 주면 undefined 가 들어 있어요.', 'var 와 달리 { } 밖에서는 보이지 않아요.'],
    sig: 'let 이름 = 값',
    code: `let score = 10;
console.log(score);

score = score + 5;
console.log(score);

let name;
console.log(name);`,
    see: ['const', 'var', 'scope', 'hoisting', 'op-assign', 'msg-already-declared'],
    kw: '변수 선언 만들기 variable 렛',
    mdn: 'Web/JavaScript/Reference/Statements/let',
  },
  {
    id: 'const', name: 'const', ko: '한 번만 넣는 변수', cat: 'basic', lv: 1, kind: 'syntax',
    easy: '값에 이름을 붙이는데, 한 번 넣은 뒤에는 다른 값으로 바꿔 넣을 수 없어요. 바뀔 일이 없는 값은 const 로 만들어요.',
    pro: 'let 처럼 블록 스코프이고 TDZ 가 있어요. 선언할 때 꼭 값을 넣어야 하고, 다시 대입하면 TypeError 가 나요. 막는 것은 변수에 다른 값을 넣는 일뿐이라서 객체나 배열의 안쪽은 바꿀 수 있어요. 안쪽까지 막으려면 Object.freeze 를 써요.',
    tips: ['대부분의 변수는 const 로 만들고, 바꿔야 할 때만 let 을 써요.', 'for (const x of list) 는 돌 때마다 새로 만들어져서 괜찮아요. for (const i = 0; i < 3; i++) 는 i++ 에서 오류가 나요.', 'Object.freeze 는 한 겹만 얼려서, 안에 든 객체는 여전히 바뀌어요.'],
    sig: 'const 이름 = 값',
    code: `const city = '서울';
console.log(city);

const items = ['우산'];
items.push('충전기');
console.log(items);

try {
  items = ['물병'];
} catch (e) {
  console.log(e.name);
}
console.log(items);`,
    see: ['let', 'var', 'scope', 'object-freeze', 'object-reference', 'array-push'],
    kw: '상수 변수 선언 재할당 constant 콘스트 값고정 컨스트',
    mdn: 'Web/JavaScript/Reference/Statements/const',
  },
  {
    id: 'var', name: 'var', ko: '옛 방식의 변수', cat: 'basic', lv: 2, kind: 'syntax', old: true,
    easy: '변수를 만드는 옛 방식이에요. 지금은 let 과 const 를 써요. 오래된 코드에서 자주 보이니 다르게 움직이는 점을 알아 두면 좋아요.',
    pro: '블록이 아니라 함수 단위로 살아 있어서 if 나 for 의 { } 밖에서도 보여요. 선언이 스코프 맨 위로 끌어올려져서 선언 전에 읽으면 오류 대신 undefined 가 나와요. 같은 이름을 다시 선언해도 오류가 없고, 스크립트 맨 바깥에서 만들면 전역 객체(window)의 속성이 돼요.',
    tips: ['for (var i …) 안에서 만든 콜백은 모두 반복이 끝난 뒤의 i 를 봐요. let 을 쓰면 돌 때마다 따로 생겨요.', "맨 바깥에서 var name = 1 이라고 쓰면 window.name 에 들어가서 문자열 '1' 이 돼요.", '옛 코드를 let 으로 바꿀 때는 { } 밖에서 그 변수를 쓰던 곳이 없는지 먼저 봐요.'],
    sig: 'var 이름 = 값',
    code: `console.log(city);
var city = '서울';
console.log(city);

if (true) {
  var weather = '맑음';
  let temp = 18;
}
console.log(weather);
console.log(typeof weather, typeof temp);

var city = '부산';
console.log(globalThis.city);`,
    see: ['let', 'const', 'scope', 'hoisting', 'closure', 'strict-mode'],
    kw: '변수 선언 함수 스코프 전역 변수 옛날 방식 재선언',
    mdn: 'Web/JavaScript/Reference/Statements/var',
  },
  {
    id: 'types', name: '자료형', ko: '값의 종류', cat: 'basic', lv: 1, kind: 'idea',
    easy: '값에는 종류가 있어요. 글자는 문자열, 수는 숫자, 맞고 틀림은 참과 거짓으로 나타내요. 종류에 따라 할 수 있는 일이 달라요.',
    pro: '원시값 일곱 가지(string, number, bigint, boolean, undefined, null, symbol)와 객체가 있어요. 원시값은 바꿀 수 없고, 다른 변수에 넣으면 값이 복사돼요. 배열, 함수, 날짜는 모두 객체예요. 객체는 변수에 참조가 담겨서, 다른 변수에 넣어도 같은 것을 가리켜요. 자료형은 변수가 아니라 값에 붙어 있어요.',
    tips: ['typeof 로 종류를 알 수 있지만, null 과 배열은 둘 다 object 라고 나와요.', "입력 칸에서 받은 값은 숫자처럼 보여도 문자열이에요. '5' 와 5 는 달라요.", '배열인지는 Array.isArray() 로 알아봐요.'],
    code: `const city = '제주';
const temp = 18;
const isSunny = true;
const items = ['우산', '모자'];
const trip = { city: '강릉', days: 2 };

console.log(typeof city, typeof temp, typeof isSunny);
console.log(typeof items, Array.isArray(items));
console.log(typeof trip, trip);

console.log('3' + 1);
console.log(3 + 1);`,
    see: ['typeof', 'type-conversion', 'null', 'undefined', 'number-type', 'object-reference'],
    kw: '타입 데이터 타입 원시값 원시 타입 primitive 참조 형',
    mdn: 'Web/JavaScript/Data_structures',
  },
  {
    id: 'typeof', name: 'typeof', ko: '값의 종류 알아보기', cat: 'basic', lv: 2, kind: 'syntax',
    easy: "값 앞에 붙이면 그 값의 종류를 'string', 'number' 같은 문자열로 알려 줘요.",
    pro: "string, number, bigint, boolean, undefined, symbol, object, function 가운데 하나를 돌려줘요. 함수는 객체이지만 function 이 나오고, 배열과 null 은 object 가 나와요. typeof null 이 object 인 것은 첫 구현의 실수인데, 고치면 옛 웹 페이지가 깨져서 그대로 남았어요. 선언하지 않은 변수에 써도 오류 없이 'undefined' 를 돌려줘요.",
    tips: ["결과는 문자열이에요. typeof x === 'undefined' 처럼 따옴표로 감싸서 견줘요.", 'null 인지는 value === null, 배열인지는 Array.isArray() 로 알아봐요.', '아래쪽에서 let 이나 const 로 선언한 변수에 먼저 쓰면 ReferenceError 가 나요.'],
    sig: 'typeof 값', ret: "'string' 같은 종류 이름 문자열",
    code: `console.log(typeof '서울', typeof 18, typeof false);
console.log(typeof undefined, typeof 10n, typeof Symbol());
console.log(typeof null, typeof [1, 2], typeof { a: 1 });
console.log(typeof function () {}, typeof class {});
console.log(typeof notDeclaredYet);
console.log(typeof 18 === 'number');`,
    tok: ['typeof'],
    see: ['types', 'null', 'undefined', 'array-is-array', 'op-instanceof', 'op-equality'],
    kw: '타입 확인 자료형 검사 종류 알아내기 타입오브',
    mdn: 'Web/JavaScript/Reference/Operators/typeof',
  },
  {
    id: 'null', name: 'null', ko: '일부러 비운 값', cat: 'basic', lv: 2, kind: 'syntax',
    easy: '여기에 값이 없다는 것을 일부러 적어 둘 때 쓰는 값이에요. 아직 고르지 않았거나 찾지 못했다는 뜻으로 써요.',
    pro: '값이 없음을 뜻하는 원시값이에요. 선언만 한 변수나 없는 속성에 저절로 생기는 undefined 와 달리, null 은 누군가 넣어야 생겨요. querySelector 나 match 처럼 찾지 못하면 null 을 돌려주는 메서드가 많아요. null == undefined 는 true, null === undefined 는 false 예요. 계산할 때 null 은 0, undefined 는 NaN 으로 바뀌어요.',
    tips: ['null 인지 볼 때는 value === null 로 견줘요. typeof 로는 object 가 나와요.', '기본값이 있는 매개변수에 null 을 넘기면 기본값이 쓰이지 않아요. undefined 일 때만 기본값으로 바뀌어요.', 'JSON 으로 바꾸면 값이 null 인 속성은 남고, undefined 인 속성은 빠져요.'],
    code: `let nextCity = null;
console.log(nextCity, typeof nextCity);

nextCity = '전주';
console.log(nextCity);

console.log(null === undefined, null == undefined);
console.log(null + 1, undefined + 1);
console.log(JSON.stringify({ a: null, b: undefined }));`,
    tok: ['null'],
    see: ['undefined', 'typeof', 'op-nullish', 'op-optional-chaining', 'default-parameters', 'json-stringify'],
    kw: '널 빈 값 값 없음 비어 있음 nil',
    mdn: 'Web/JavaScript/Reference/Operators/null',
  },
  {
    id: 'undefined', name: 'undefined', ko: '아직 정해지지 않은 값', cat: 'basic', lv: 2, kind: 'syntax',
    easy: '값을 아직 넣지 않았을 때 저절로 들어 있는 값이에요. 없는 속성을 읽거나, 돌려주는 값이 없는 함수를 불러도 undefined 가 나와요.',
    pro: '값을 넣지 않은 변수, 없는 속성과 배열 칸, 넘기지 않은 매개변수가 모두 undefined 예요. return 이 없는 함수의 결과도 undefined 예요. 일부러 비웠다는 뜻의 null 과 달리 엔진이 스스로 채우는 빈 값이에요. 속성이 아예 없는 것과 값이 undefined 인 것은 다르니, 속성이 있는지는 in 으로 따로 봐요.',
    tips: ['null 과 undefined 를 한 번에 거르려면 value == null 이나 ?? 를 써요.', '일부러 비울 때는 undefined 대신 null 을 넣으면 뜻이 또렷해요.', '함수가 undefined 를 돌려주면 return 을 빠뜨리지 않았는지 봐요.'],
    code: `let city;
const trip = { city: '부산' };
const items = ['우산', '지도'];
function pack() {}

console.log(city);
console.log(trip.days, items[5]);
console.log(pack());

console.log('days' in trip);
trip.days = undefined;
console.log(trip.days, 'days' in trip);
console.log(undefined == null, undefined === null);`,
    tok: ['undefined'],
    see: ['null', 'let', 'typeof', 'op-nullish', 'op-in', 'return', 'op-void'],
    kw: '언디파인드 정의되지 않음 값 없음 빈 값 void',
    mdn: 'Web/JavaScript/Reference/Global_Objects/undefined',
  },
  {
    id: 'boolean', name: 'true · false', ko: '참과 거짓', cat: 'basic', lv: 2, kind: 'syntax',
    easy: '맞다는 true, 틀리다는 false 로 나타내요. 견주기를 하면 이 둘 가운데 하나가 나오고, if 는 이 값을 보고 갈 길을 정해요.',
    pro: '불리언은 true 와 false 두 값만 있는 원시값이에요. 견주기 연산자와 !, 그리고 includes 처럼 묻는 메서드가 불리언을 돌려줘요. Boolean(값) 이나 !!값 으로 어떤 값이든 불리언으로 바꿀 수 있어요. new Boolean(false) 는 객체라서 조건에서 참으로 쳐요.',
    tips: ["'false' 처럼 따옴표로 감싸면 글자가 있는 문자열이 되어 조건에서 참으로 쳐요.", '불리언 변수는 if (isOpen === true) 대신 if (isOpen) 으로 써요.', '참이나 거짓을 담는 변수는 isOpen, hasItem 처럼 물음꼴로 지으면 읽기 쉬워요.'],
    code: `const isSunny = true;
console.log(isSunny, !isSunny);

const temp = 28;
console.log(temp > 25);
console.log(temp === 30);

const items = ['우산', '모자'];
console.log(items.includes('우산'));

console.log(Boolean('false'), Boolean(''));
console.log(typeof true);`,
    tok: ['true', 'false', 'Boolean'],
    see: ['truthy-falsy', 'op-compare', 'op-logical', 'if', 'op-ternary', 'types'],
    kw: '불리언 불린 논리값 bool 맞다 틀리다 참 거짓',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Boolean',
  },
  {
    id: 'string-literal', name: "'문자열'", ko: '따옴표로 쓰는 글자', cat: 'basic', lv: 1, kind: 'syntax',
    easy: '글자는 작은따옴표나 큰따옴표로 감싸서 적어요. 이렇게 감싼 글자 덩어리를 문자열이라고 해요. 앞뒤 따옴표는 같은 종류여야 해요.',
    pro: "'…' 와 \"…\" 는 뜻이 같아요. 감싼 따옴표와 같은 따옴표를 안에 쓰려면 \\' 처럼 역슬래시를 붙이고, 줄바꿈은 \\n, 역슬래시는 \\\\ 로 적어요. 문자열은 바꿀 수 없는 원시값이라 str[0] = 'x' 로 글자를 바꿀 수 없어요. 글자를 바꾸는 메서드는 모두 새 문자열을 돌려줘요.",
    tips: ['따옴표 문자열 안에서는 줄을 바꿀 수 없어요. \\n 을 쓰거나 백틱(`)으로 감싸요.', "'3' + 1 은 '31' 이에요. 숫자로 계산하려면 Number() 로 바꿔요.", '한 프로젝트 안에서는 작은따옴표와 큰따옴표 가운데 하나로 맞춰 써요.'],
    code: `const city = '서울';
const title = "나의 여행 기록";
console.log(city, title);

console.log("내일 날씨는 '비' 예요");
console.log('내일 날씨는 \\'비\\' 예요');
console.log('첫 줄\\n둘째 줄');

console.log(city.length, city[0]);
console.log('3' + 1);`,
    see: ['template-literal', 'string-length', 'string-index', 'string-escape', 'op-string-concat', 'types'],
    kw: '스트링 string 따옴표 큰따옴표 작은따옴표 텍스트 이스케이프 역슬래시 " \'',
    mdn: 'Web/JavaScript/Reference/Lexical_grammar#string_literals',
  },
  {
    id: 'template-literal', name: '`템플릿 ${}`', ko: '값을 끼워 넣는 글자', cat: 'basic', lv: 1, kind: 'syntax',
    easy: '백틱(`)으로 감싼 문자열이에요. 템플릿 리터럴이라고 해요. 안에 ${ } 를 쓰면 변수나 계산 결과를 그 자리에 끼워 넣을 수 있고, 줄도 그대로 바꿀 수 있어요.',
    pro: '${ } 안에는 어떤 식이든 쓸 수 있고, 결과는 문자열로 바뀌어 들어가요. 적은 줄바꿈과 들여쓰기도 그대로 남아요. 함수 이름을 앞에 붙인 태그드 템플릿(tag`…`)은 글자 조각과 값을 따로 받아 직접 엮어요. 백틱이나 ${ 를 글자로 쓰려면 앞에 역슬래시를 붙여요.',
    tips: ['여러 줄로 쓰면 들여쓴 빈칸까지 문자열에 들어가요.', '객체를 넣으면 [object Object] 가 나와요. JSON.stringify() 로 바꿔서 넣어요.', '사용자가 적은 글을 끼워 innerHTML 에 넣으면 위험해요. 글자만 넣을 때는 textContent 를 써요.'],
    sig: '`글자 ${식} 글자`',
    code: `const city = '제주';
const daily = 60000;
const days = 2;

console.log(\`\${city} 여행 \${days}일\`);
console.log(\`경비: \${daily * days}원\`);

const memo = \`나의 여행 기록
  \${city} \${days}일\`;
console.log(memo);

console.log(\`준비물: \${['우산', '모자']}\`);
console.log(\`일행: \${{ name: '봄' }}\`);`,
    see: ['string-literal', 'op-string-concat', 'string-escape', 'json-stringify', 'inner-html', 'text-content'],
    kw: '템플릿 리터럴 백틱 백쿼트 문자열 보간 끼워 넣기 여러 줄 interpolation 태그드 템플릿',
    mdn: 'Web/JavaScript/Reference/Template_literals',
  },
  {
    id: 'type-conversion', name: '형 바꾸기', ko: '값의 종류 바꾸기', cat: 'basic', lv: 2, kind: 'idea',
    easy: "값의 종류를 다른 종류로 바꾸는 일이에요. Number('3') 처럼 직접 바꿀 수도 있고, '3' * 2 처럼 계산하다가 저절로 바뀌기도 해요.",
    pro: "Number(), String(), Boolean() 으로 직접 바꾸는 것을 명시적 변환이라고 해요. 연산자가 알아서 바꾸는 것은 암묵적 변환(강제 변환)이에요. + 는 한쪽이 문자열이면 이어 붙이고, - * / 는 늘 숫자로 바꿔 계산해요. Number('') 와 Number(null) 은 0, Number('12px') 와 Number(undefined) 는 NaN 이에요.",
    tips: ['입력 칸의 값은 늘 문자열이에요. 계산하기 전에 Number() 로 바꿔요.', "parseInt('12px') 는 앞의 12 를 읽지만, Number('12px') 는 NaN 이에요.", '바꾼 결과가 NaN 인지는 Number.isNaN() 으로 알아봐요.'],
    code: `const temp = '18';
console.log(temp + 1);
console.log(Number(temp) + 1);

console.log([Number('3200'), String(3200), Boolean(1)]);
console.log([Number(''), Number('12px'), parseInt('12px')]);
console.log([Number(null), Number(undefined), Number(true)]);

console.log(['3' + 2, '3' - 2, '3' * '2']);
console.log([1 + 2 + '3', '1' + 2 + 3]);`,
    see: ['types', 'truthy-falsy', 'op-equality', 'number-convert', 'parse-int', 'string-convert', 'to-primitive'],
    kw: '형변환 타입 변환 캐스팅 강제 변환 coercion 숫자로 바꾸기 문자열로 바꾸기',
  },
  {
    id: 'truthy-falsy', name: '참 같은 값 · 거짓 같은 값', ko: '참 거짓으로 치는 값', cat: 'basic', lv: 2, kind: 'idea',
    easy: 'if 같은 조건에는 true, false 가 아닌 값도 넣을 수 있어요. 0, 빈 문자열, null, undefined, NaN 은 거짓으로 치고, 나머지는 모두 참으로 쳐요.',
    pro: "불리언으로 바꿨을 때 false 가 되는 값은 false, 0, -0, 0n, '', null, undefined, NaN 이에요. 이 값들을 falsy, 나머지를 truthy 라고 해요. 빈 배열 [], 빈 객체 {}, 문자열 '0' 과 'false' 도 모두 참으로 쳐요. if, while, 삼항 연산자, &&, ||, ! 가 모두 이 규칙으로 값을 봐요.",
    tips: ['배열이 비었는지는 if (list) 가 아니라 if (list.length) 로 봐요.', '0 이 들어올 수 있는 값에 || 로 기본값을 주면 0 이 사라져요. ?? 를 써요.', "'0' 과 'false' 는 글자가 있는 문자열이라 참으로 쳐요."],
    code: `const falsy = [false, 0, '', null, undefined, NaN];
console.log(falsy.map(Boolean));

const truthy = ['0', 'false', ' ', [], {}, -1];
console.log(truthy.map(Boolean));

const items = [];
if (items) console.log('빈 배열도 참이에요');
if (!items.length) console.log('비었는지는 length 로 봐요');

console.log(!!'봄', !!0);`,
    see: ['boolean', 'type-conversion', 'if', 'op-logical', 'op-nullish', 'op-ternary'],
    kw: 'truthy falsy 트루시 폴시 참같은값 거짓같은값 조건식 불리언 변환',
    mdn: 'Glossary/Truthy',
  },
  {
    id: 'scope', name: '스코프', ko: '변수가 보이는 범위', cat: 'basic', lv: 2, kind: 'idea',
    easy: '변수는 만든 자리의 { } 안에서만 쓸 수 있어요. 이 범위를 스코프라고 해요. 안쪽에서는 바깥 변수가 보이지만, 바깥에서는 안쪽 변수가 보이지 않아요.',
    pro: '전역, 모듈, 함수, 블록 스코프가 있어요. let, const, class 는 블록 단위, var 는 함수 단위로 살아 있어요. 이름을 찾을 때는 안쪽 스코프부터 바깥으로 차례로 찾고, 끝까지 없으면 ReferenceError 가 나요. 스코프는 코드를 적은 자리로 정해지는 렉시컬 스코프라서, 함수를 어디서 부르는지와는 상관없어요.',
    tips: ['안쪽에서 바깥과 같은 이름으로 변수를 만들면 바깥 변수가 가려져요.', '엄격 모드가 아니면 선언 없이 넣은 값이 전역 변수가 돼요. 늘 let 이나 const 를 붙여요.', '전역 변수는 다른 스크립트와 이름이 부딪힐 수 있어요. 함수나 모듈 안에 가둬요.'],
    code: `const city = '서울';

function trip() {
  const weather = '맑음';
  console.log(city, weather);
}
trip();

{
  const city = '부산';
  console.log(city);
}
console.log(city);

try { console.log(weather); } catch (e) { console.log(e.name); }`,
    see: ['let', 'const', 'var', 'closure', 'hoisting', 'function'],
    kw: '범위 유효 범위 블록 스코프 전역 지역 변수 렉시컬 스코프 체인 섀도잉',
    mdn: 'Glossary/Scope',
  },
  {
    id: 'hoisting', name: '호이스팅', ko: '선언 끌어올리기', cat: 'basic', lv: 3, kind: 'idea',
    easy: '함수 선언은 코드 맨 아래에 적어도 위에서 부를 수 있어요. 코드를 돌리기 전에 선언을 먼저 챙겨 두기 때문인데, 이를 호이스팅이라고 해요.',
    pro: '엔진은 스코프에 들어갈 때 그 안의 선언부터 등록해요. 함수 선언은 몸통까지 준비돼서 선언보다 앞에서 불러도 돼요. var 는 undefined 로 먼저 채워져요. let, const, class 도 등록은 되지만 선언 줄에 닿기 전에 읽으면 ReferenceError 가 나요. 이 구간을 일시적 사각지대(TDZ)라고 해요.',
    tips: ['const f = () => {} 처럼 변수에 담은 함수는 그 줄보다 앞에서 부를 수 없어요.', 'var 에 담은 함수를 먼저 부르면 undefined 를 부르는 셈이라 TypeError 가 나요.', 'class 도 TDZ 가 있어서 선언보다 앞에서 new 로 만들 수 없어요.'],
    code: `console.log(forecast('제주'));

function forecast(city) {
  return city + ' 맑음';
}

console.log(temp);
var temp = 18;

try {
  console.log(budget);
} catch (e) {
  console.log(e.name);
}
const budget = 120000;`,
    see: ['var', 'let', 'const', 'scope', 'function', 'function-expression', 'tdz'],
    kw: '끌어올림 TDZ 일시적 사각지대 선언 전 사용 hoist 호이스트',
    mdn: 'Glossary/Hoisting',
  },
  {
    id: 'strict-mode', name: "'use strict'", ko: '엄격 모드 켜기', cat: 'basic', lv: 3, kind: 'syntax',
    easy: "파일이나 함수 맨 위에 'use strict' 를 적으면, 그냥 넘어가던 실수를 오류로 알려 줘요. 변수 이름을 잘못 적은 실수를 일찍 찾을 수 있어요.",
    pro: '스크립트나 함수 몸통의 첫 문장으로 둬야 켜져요. 선언하지 않은 변수에 대입하면 ReferenceError, 읽기 전용 속성에 쓰면 TypeError 가 나요. 그냥 부른 함수 안의 this 는 undefined 이고, with 문과 겹치는 매개변수 이름도 막혀요. 모듈(type="module")과 class 몸통은 적지 않아도 늘 엄격 모드예요.',
    tips: ["'use strict' 위에 다른 문장이 있으면 그냥 문자열로 보고 넘어가요. 주석은 위에 있어도 돼요.", '기본값, 나머지, 구조 분해 매개변수를 쓴 함수 안에는 적을 수 없어요(SyntaxError).', '옛 코드에 켜면 숨어 있던 실수가 오류로 드러날 수 있어요. 돌려 보며 하나씩 고쳐요.'],
    sig: "'use strict';",
    code: `'use strict';

let temp = 0;
// temp 를 tmep 으로 잘못 적었어요
try { tmep = 18; } catch (e) { console.log(e.name); }
console.log(temp);

const trip = Object.freeze({ city: '강릉' });
try { trip.city = '전주'; } catch (e) { console.log(e.name); }
console.log(trip.city);

function who() { return this; }
console.log(who());`,
    see: ['var', 'scope', 'object-freeze', 'this', 'module-script', 'class'],
    kw: '엄격 모드 스트릭트 strict mode 유즈 스트릭트 실수 방지',
    mdn: 'Web/JavaScript/Reference/Strict_mode',
  },
  {
    id: 'naming', name: '이름 짓기', ko: '이름 규칙과 관례', cat: 'basic', lv: 2, kind: 'idea',
    easy: '변수와 함수 이름은 글자, 숫자, _, $ 로 짓고 숫자로 시작할 수 없어요. 대문자와 소문자는 다른 이름이에요. 무엇이 담겼는지 알 수 있게 지어요.',
    pro: '이름(식별자)은 글자, $, _ 로 시작하고 그 뒤에 숫자도 올 수 있어요. 유니코드 글자라 한글도 되지만 영어로 짓는 것이 관례예요. if, class, return 같은 예약어는 쓸 수 없어요. 변수와 함수는 camelCase, 클래스는 PascalCase, 바뀌지 않는 설정값은 UPPER_SNAKE_CASE 로 많이 지어요.',
    tips: ['참이나 거짓을 담은 변수는 is, has 로 시작하면 잘 보여요.', '함수 이름은 getWeather, addItem 처럼 하는 일을 나타내는 동사로 시작해요.', 'a, tmp, data2 같은 이름은 나중에 읽을 때 무엇인지 알기 어려워요.'],
    code: `const cityName = '전주';
const MAX_DAYS = 10;
const isRaining = false;

function getCost(days) {
  return days * 60000;
}
console.log(cityName, MAX_DAYS, isRaining);
console.log(getCost(2));

const temp = 18;
const Temp = -3;
const $total = 5, _secret = 7;
console.log(temp, Temp, $total, _secret);`,
    see: ['let', 'const', 'function', 'class', 'boolean', 'comment', 'reserved-words'],
    kw: '네이밍 변수명 함수명 카멜케이스 camelCase 파스칼 PascalCase 상수대문자 예약어 식별자',
    mdn: 'Glossary/Identifier',
  },
  {
    id: 'op-arithmetic', name: '+ - * / % **', ko: '숫자 계산하기', cat: 'op', lv: 1, kind: 'syntax',
    easy: '+ 는 더하기, - 는 빼기, * 는 곱하기, / 는 나누기예요. % 는 나누고 남은 값, ** 는 거듭제곱이에요.',
    pro: '** 가 가장 먼저이고, 그다음 * / %, 마지막이 + - 예요. 숫자는 64비트 부동소수점이라 0.1 + 0.2 는 0.30000000000000004 예요. 0 이 아닌 수를 0 으로 나누면 Infinity(음수면 -Infinity), 0 / 0 이나 숫자로 바꿀 수 없는 값의 계산은 NaN 이에요. % 는 나머지라서 결과의 부호가 나누어지는 수를 따라요.',
    tips: ['소수 계산에는 작은 오차가 생겨요. 돈은 원처럼 가장 작은 단위의 정수로 계산해요.', '짝수인지는 n % 2 === 0 으로 알아봐요.', '-2 ** 2 는 문법 오류예요. (-2) ** 2 처럼 괄호로 감싸요.'],
    code: `const budget = 120000;
console.log(budget + 30000, budget - 20000);
console.log(budget * 2, budget / 4);

console.log(7 % 3, 2 ** 10);
console.log(1 + 2 * 3, (1 + 2) * 3);

console.log(0.1 + 0.2);
console.log(10 / 0, 0 / 0);
console.log(-7 % 3);`,
    tok: ['+', '-', '*', '/', '%', '**'],
    see: ['op-assign', 'op-increment', 'op-precedence', 'number-type', 'math-round', 'op-string-concat', 'op-unary', 'make-fizzbuzz'],
    kw: '더하기 빼기 곱하기 나누기 나머지 거듭제곱 제곱 사칙연산 산술 연산자 모듈로 * /',
    mdn: 'Web/JavaScript/Guide/Expressions_and_operators#arithmetic_operators',
  },
  {
    id: 'op-string-concat', name: '+ (문자열 잇기)', ko: '글자 이어 붙이기', cat: 'op', lv: 1, kind: 'syntax',
    easy: '+ 의 한쪽이 문자열이면 더하지 않고 글자를 이어 붙여요. 숫자도 글자로 바뀌어 붙어요.',
    pro: "+ 는 두 값을 원시값으로 바꾼 뒤 어느 쪽이든 문자열이면 이어 붙이고, 아니면 숫자로 더해요. 왼쪽부터 차례로 계산해서 1 + 2 + '3' 은 '33', '1' + 2 + 3 은 '123' 이에요. += 로 붙여도 원래 문자열이 바뀌지 않고 새 문자열이 변수에 들어가요. 값이 여럿이면 템플릿 리터럴이 읽기 쉬워요.",
    tips: ["입력 칸에서 받은 '2' 에 1 을 더하면 '21' 이 돼요. Number() 로 먼저 바꿔요.", "'경비: ' + (bus + snack) 처럼 먼저 계산할 부분은 괄호로 감싸요.", '배열에 든 글자를 이을 때는 join() 이 편해요.'],
    code: `const city = '부산';
console.log(city + ' 도착');

const temp = 18;
console.log('기온: ' + temp + '도');

const bus = 1500, snack = 2000;
console.log('경비: ' + bus + snack);
console.log('경비: ' + (bus + snack));

console.log(1 + 2 + '3', '1' + 2 + 3);

let msg = '오늘의';
msg += ' 날씨';
console.log(msg);`,
    tok: ['+'],
    see: ['op-arithmetic', 'template-literal', 'type-conversion', 'string-literal', 'array-join', 'to-primitive', 'string-concat'],
    kw: '문자열연결 합치기 이어 붙이기 concat 붙이기 문자열 더하기',
    mdn: 'Web/JavaScript/Reference/Operators/Addition',
  },
  {
    id: 'op-assign', name: '= += -=', ko: '변수에 값 넣기', cat: 'op', lv: 1, kind: 'syntax',
    easy: '= 는 오른쪽 값을 왼쪽 변수에 넣어요. 수학의 ‘같다’가 아니에요. += 는 지금 값에 더해서 다시 넣는 줄임 꼴이에요.',
    pro: 'a += b 는 a = a + b 와 같고, -=, *=, /=, %=, **= 도 같은 꼴이에요. 대입식은 넣은 값을 결과로 돌려주고 오른쪽부터 묶여서, a = b = 0 은 둘 다 0 이 돼요. const 로 만든 변수에 다시 넣으면 TypeError 가 나요. 견줄 때는 = 가 아니라 === 를 써요.',
    tips: ['if (a = 1) 은 견주기가 아니라 넣기라서 늘 참이 돼요. === 를 써요.', "+= 는 문자열에도 써요. msg += '!' 는 끝에 글자를 붙여요.", 'a = b = 0 처럼 한 줄에 여러 번 넣으면 읽기 어려워요. 줄을 나눠요.'],
    code: `let budget = 120000;
console.log(budget);

budget += 30000;
console.log(budget);

budget -= 45000;
console.log(budget);

budget *= 2;
console.log(budget);

let msg = '짐 싸기';
msg += ' 완료';
console.log(msg);`,
    tok: ['=', '+=', '-=', '*=', '/=', '%=', '**='],
    see: ['let', 'const', 'op-arithmetic', 'op-increment', 'op-logical-assign', 'op-equality', 'msg-invalid-left', 'op-plus-assign'],
    kw: '대입 할당 넣기 복합 대입 등호 assignment 값 바꾸기',
    mdn: 'Web/JavaScript/Reference/Operators/Assignment',
  },
  {
    id: 'op-increment', name: '++ --', ko: '하나씩 늘리고 줄이기', cat: 'op', lv: 2, kind: 'syntax',
    easy: '++ 는 변수의 값을 1 늘리고, -- 는 1 줄여요. count = count + 1 을 짧게 쓴 것이에요.',
    pro: '변수 앞에 붙이면(++i) 먼저 바꾸고 바뀐 값을, 뒤에 붙이면(i++) 바꾸기 전 값을 식의 결과로 돌려줘요. 따로 한 줄에 쓸 때는 둘 다 같아요. 변수나 속성에만 쓸 수 있고, const 변수에 쓰면 TypeError 가 나요.',
    tips: ['다른 식 안에 섞어 쓰면 헷갈려요. 늘리기는 따로 한 줄로 써요.', 'for (let i = 0; i < 3; i++) 에서는 i++ 와 ++i 가 같은 결과예요.', "문자열 '1' 에 ++ 를 하면 숫자 2 가 되지만, += 1 은 '11' 이 돼요."],
    code: `let days = 0;
days++;
days++;
console.log(days);

days--;
console.log(days);

let a = 5;
console.log(a++);
console.log(a);

let b = 5;
console.log(++b);
console.log(b);`,
    tok: ['++', '--'],
    see: ['op-assign', 'op-arithmetic', 'for', 'while', 'const', 'vs-prefix-postfix'],
    kw: '증가 감소 증감 연산자 1 더하기 카운트 플러스플러스 increment decrement',
    mdn: 'Web/JavaScript/Reference/Operators/Increment',
  },
  {
    id: 'op-compare', name: '< > <= >=', ko: '크기 견주기', cat: 'op', lv: 1, kind: 'syntax',
    easy: '두 값의 크기를 견줘서 맞으면 true, 아니면 false 를 돌려줘요. <= 는 ‘작거나 같다’, >= 는 ‘크거나 같다’ 예요.',
    pro: "둘 다 문자열이면 글자의 UTF-16 코드 순서로 앞 글자부터 견줘서 '10' < '9' 가 true 예요. 객체는 먼저 원시값으로 바꾸고, 둘 다 문자열이 아니면 숫자로 바꿔 견줘요. 그래서 [10] < [9] 도 true 예요. NaN 과 견주면 늘 false 예요. null >= 0 은 true 인데 null == 0 은 false 일 만큼, 크기 견주기와 == 는 규칙이 달라요.",
    tips: ['입력 칸의 숫자는 문자열이라 크기가 엉뚱하게 견줘질 수 있어요. Number() 로 바꾼 뒤 견줘요.', '3 > 2 > 1 은 (3 > 2) > 1 로 계산되어 false 예요. a > b && b > c 로 써요.', '한글도 가나다순으로 견줄 수 있지만, 줄 세울 때는 localeCompare() 가 더 정확해요.'],
    code: `const temp = 18;
console.log(temp > 15, temp < 15);
console.log(temp >= 18, temp <= 17);

console.log('10' < '9');
console.log(10 < 9);
console.log('10' < 9);

console.log('강릉' < '서울');
console.log(3 > 2 > 1);
console.log(NaN < 1, NaN >= 1);`,
    tok: ['<', '>', '<=', '>='],
    see: ['op-equality', 'boolean', 'if', 'type-conversion', 'string-locale-compare', 'op-logical'],
    kw: '비교 크다 작다 이상 이하 초과 미만 부등호 비교 연산자',
    mdn: 'Web/JavaScript/Reference/Operators/Less_than',
  },
  {
    id: 'op-equality', name: '=== !==', ko: '같은지 견주기', cat: 'op', lv: 1, kind: 'syntax',
    easy: "=== 는 두 값이 같으면 true, !== 는 다르면 true 를 돌려줘요. 종류까지 같아야 같다고 봐서 5 와 '5' 는 달라요.",
    pro: "=== 는 형을 바꾸지 않고 견줘요. == 는 종류가 다르면 형을 바꾼 뒤 견줘서 앞뒤가 맞지 않을 때가 있어요. '' == 0 과 '0' == 0 은 true 인데 '' == '0' 은 false 예요. 그래서 늘 === 를 써요. 객체와 배열은 내용이 아니라 같은 것을 가리키는지를 보고, NaN === NaN 은 false 예요.",
    tips: ['== 는 null 과 undefined 를 한꺼번에 거를 때(value == null) 말고는 쓰지 않아요.', '내용이 같은 두 배열도 === 로는 false 예요. 안의 값을 하나씩 견줘요.', 'NaN 인지는 Number.isNaN() 으로 알아봐요.'],
    code: `console.log(5 === 5, 5 === '5');
console.log(5 !== '5');

console.log(5 == '5');
console.log('' == 0, '0' == 0, '' == '0');
console.log(null == undefined, null === undefined);

const a = ['서울'];
const b = ['서울'];
console.log(a === b, a === a);

console.log(NaN === NaN, Number.isNaN(NaN));`,
    tok: ['===', '!==', '==', '!='],
    see: ['op-compare', 'type-conversion', 'null', 'object-reference', 'number-is-nan', 'if'],
    kw: '같다 다르다 비교 동등 일치 엄격 비교 이퀄 등호 세 개 equal ==',
    mdn: 'Web/JavaScript/Reference/Operators/Strict_equality',
  },
  {
    id: 'op-logical', name: '&& || !', ko: '조건 묶기와 뒤집기', cat: 'op', lv: 1, kind: 'syntax',
    easy: '&& 는 ‘그리고’, || 는 ‘또는’, ! 는 ‘아니다’예요. 두 조건이 모두 맞아야 하면 &&, 하나만 맞아도 되면 || 를 써요.',
    pro: '&& 는 왼쪽이 거짓 같은 값이면 그 값을, 아니면 오른쪽 값을 돌려줘요. || 는 왼쪽이 참 같은 값이면 그 값을, 아니면 오른쪽 값을 돌려줘요. 그래서 결과가 늘 true 나 false 인 것은 아니에요. 결과가 정해지면 오른쪽은 계산하지 않아요(단락 평가). ! 는 늘 불리언을 돌려주고, && 가 || 보다 먼저 묶여요.',
    tips: ['count || 10 은 count 가 0 이어도 10 이 돼요. 0 을 살리려면 ?? 를 써요.', 'user && user.name 처럼 앞이 있을 때만 뒤를 읽을 수 있어요. 요즘은 user?.name 이 더 짧아요.', '&& 와 || 를 섞을 때는 괄호로 묶어서 뜻을 분명히 해요.'],
    code: `const temp = 15;
const hasUmbrella = true;
console.log(temp >= 10 && hasUmbrella);
console.log(temp < 0 || temp > 30);
console.log(!hasUmbrella);

console.log('우산' && '모자');
console.log(0 && '모자');
console.log('' || '이름 없음');
console.log('봄' || '이름 없음');

const count = 0;
console.log(count || 10);`,
    tok: ['&&', '||', '!'],
    see: ['op-nullish', 'truthy-falsy', 'boolean', 'if', 'op-logical-assign', 'op-optional-chaining'],
    kw: '그리고 또는 아니다 and or not 논리 연산자 단락 평가 여러 조건',
    mdn: 'Web/JavaScript/Guide/Expressions_and_operators#logical_operators',
  },
  {
    id: 'op-nullish', name: '??', ko: '비었을 때 기본값', cat: 'op', lv: 2, kind: 'syntax', since: 2020,
    easy: '왼쪽 값이 null 이나 undefined 일 때만 오른쪽 값을 써요. 값이 없을 때 넣을 기본값을 정할 때 써요.',
    pro: "a ?? b 는 a 가 null 이나 undefined 면 b, 아니면 a 를 돌려줘요. || 와 달리 0, '', false, NaN 은 그대로 둬요. 왼쪽 값이 있으면 오른쪽은 계산하지 않아요. && 나 || 와 괄호 없이 섞어 쓰면 SyntaxError 가 나요.",
    tips: ['기온, 개수, 켜고 끄기처럼 0 이나 false 에도 뜻이 있는 값에는 || 대신 ?? 를 써요.', 'a || b ?? c 는 오류예요. (a || b) ?? c 처럼 괄호로 묶어요.', '빈 문자열까지 기본값으로 바꾸고 싶으면 ?? 가 아니라 || 를 써요.'],
    sig: 'a ?? b',
    code: `const saved = { temp: 0, city: '', memo: null };

console.log(saved.temp ?? 20, saved.temp || 20);
console.log([saved.city ?? '서울', saved.city || '서울']);
console.log(saved.memo ?? '메모 없음');
console.log(saved.unit ?? '도');`,
    tok: ['??'],
    see: ['op-logical', 'op-optional-chaining', 'op-logical-assign', 'null', 'undefined', 'truthy-falsy'],
    kw: '널 병합 nullish coalescing 기본값 물음표 두 개 빈 값 대체',
    mdn: 'Web/JavaScript/Reference/Operators/Nullish_coalescing',
  },
  {
    id: 'op-optional-chaining', name: '?.', ko: '있을 때만 꺼내기', cat: 'op', lv: 2, kind: 'syntax', since: 2020,
    easy: '앞의 값이 null 이나 undefined 이면 오류를 내지 않고 undefined 를 돌려줘요. 있을지 없을지 모르는 속성을 꺼낼 때 써요.',
    pro: 'a?.b 는 a 가 null 이나 undefined 이면 그 자리에서 멈추고 undefined 를 돌려줘요. 멈추면 뒤에 이어진 .c 나 (…) 도 계산하지 않아요. 계산하는 키는 a?.[key], 메서드는 a.fn?.() 로 써요. 값을 넣는 왼쪽(a?.b = 1)에는 쓸 수 없어요.',
    tips: ['꼭 있어야 하는 값에까지 ?. 를 붙이면 잘못된 곳을 늦게 알아채요.', "?? 와 이어 쓰면 기본값까지 한 번에 정해요. trip.hotel?.name ?? '미정' 처럼요.", '선언하지 않은 변수에는 쓸 수 없어요. 이름 자체가 없으면 ReferenceError 가 나요.'],
    sig: 'obj?.prop',
    code: `const trip = { city: '제주', hotel: null };

console.log(trip.city);
console.log(trip.hotel?.name);
console.log(trip.hotel?.name.length);
console.log(trip.weather?.today ?? '알 수 없음');

console.log(trip.city?.length);
console.log(trip.cancel?.());

try {
  console.log(trip.hotel.name);
} catch (e) {
  console.log(e.name);
}`,
    tok: ['?.'],
    see: ['op-nullish', 'property-access', 'null', 'undefined', 'op-logical', 'op-optional-call'],
    kw: '옵셔널 체이닝 물음표 점 안전하게 꺼내기 오류없이 optional chaining',
    mdn: 'Web/JavaScript/Reference/Operators/Optional_chaining',
  },
  {
    id: 'op-ternary', name: '조건 ? 참 : 거짓', ko: '조건에 따라 값 고르기', cat: 'op', lv: 2, kind: 'syntax',
    easy: '조건이 맞으면 ? 뒤의 값을, 틀리면 : 뒤의 값을 골라요. 짧은 if 문을 값 하나로 쓰는 꼴이에요.',
    pro: '피연산자가 셋이라 삼항 연산자라고 불러요. 조건은 참 같은 값인지로 보고, 고른 쪽만 계산해요. 식이라서 변수에 넣거나 템플릿 리터럴 안에 바로 쓸 수 있어요. 오른쪽부터 묶이므로 a ? b : c ? d : e 는 a ? b : (c ? d : e) 예요.',
    tips: ['셋 이상으로 겹쳐 쓰면 읽기 어려워요. 그때는 if 나 switch 를 써요.', '값을 고를 때만 쓰고, 할 일을 고를 때는 if 를 써요.', 'isOk ? true : false 는 isOk 가 불리언이면 그냥 isOk 로 줄여요.'],
    sig: '조건 ? 참일 때 값 : 거짓일 때 값',
    code: `function label(temp) {
  return temp >= 25 ? '더워요' : '선선해요';
}
console.log(label(28));
console.log(label(18));

const isMember = true;
const price = isMember ? 2700 : 3000;
console.log(\`입장료 \${price}원\`);

const rain = 70;
const advice = rain >= 60 ? '우산' : rain >= 30 ? '접이식 우산' : '없음';
console.log(advice);`,
    tok: ['?', ':'],
    see: ['if', 'truthy-falsy', 'op-logical', 'template-literal', 'switch'],
    kw: '삼항 연산자 조건 연산자 물음표 콜론 ?: 한 줄 if ternary',
    mdn: 'Web/JavaScript/Reference/Operators/Conditional_operator',
  },
  {
    id: 'op-spread', name: '...펼치기', ko: '배열과 객체 펼치기', cat: 'op', lv: 2, kind: 'syntax',
    easy: '... 를 배열이나 객체 앞에 붙이면 안의 값을 하나씩 꺼내 펼쳐 놓아요. 합치거나 복사하거나, 함수에 여러 값을 넘길 때 써요.',
    pro: '배열 [...a] 와 함수 부르기 f(...a) 에서는 반복 가능한 값을 낱낱이 펼쳐요. 객체 {...o} 에서는 자기 속성 가운데 열거 가능한 것을 복사해요. 펼쳐서 만든 사본은 얕은 복사라서, 안에 든 객체는 원본과 같은 것을 가리켜요. 객체를 펼칠 때 같은 키가 있으면 뒤에 적은 값이 이겨요.',
    tips: ['안쪽까지 따로 복사하려면 structuredClone() 을 써요.', "문자열도 펼쳐져요. [...'서울'] 은 글자 하나씩 든 배열이에요.", 'Math.max(...arr) 는 배열이 아주 크면 넣는 값이 너무 많아 오류가 날 수 있어요.'],
    code: `const items = ['우산', '충전기'];
const more = [...items, '물병'];
console.log(more);
console.log(items);

const temps = [18, 21, 15];
console.log(Math.max(...temps));

const trip = { city: '강릉', days: 2 };
const longer = { ...trip, days: 3 };
console.log(longer, trip.days);

const plan = { cities: ['서울'] };
const copy = { ...plan };
// 얕은 복사라서 cities 배열은 plan 과 같은 것이에요
copy.cities.push('부산');
console.log(plan.cities);`,
    tok: ['...'],
    see: ['op-rest', 'array-copy', 'structured-clone', 'object-assign', 'array-concat', 'destructuring-array', 'msg-spread-iterable'],
    kw: '스프레드 전개 연산자 점 세 개 복사 합치기 spread 얕은 복사',
    mdn: 'Web/JavaScript/Reference/Operators/Spread_syntax',
  },
  {
    id: 'op-rest', name: '...나머지', ko: '나머지 모아 받기', cat: 'op', lv: 2, kind: 'syntax',
    easy: '... 를 받는 쪽에 쓰면 남은 값들을 배열 하나로 모아 줘요. 넣는 값의 개수가 정해지지 않은 함수를 만들 때 써요.',
    pro: '함수 매개변수의 맨 끝에 ...args 로 쓰면 남은 인수가 진짜 배열로 모여요. 구조 분해에서도 [first, ...rest] 와 { a, ...others } 처럼 나머지를 모아요. 나머지는 맨 끝에 하나만 둘 수 있고 뒤에 쉼표를 붙일 수 없어요. 옛 코드의 arguments 와 달리 배열 메서드를 바로 쓸 수 있어요.',
    tips: ['... 가 값을 주는 자리에 있으면 펼치기, 받는 자리에 있으면 나머지예요.', '넘긴 값이 없으면 나머지는 undefined 가 아니라 빈 배열이에요.', '함수의 length 에는 나머지 매개변수가 세어지지 않아요.'],
    code: `function pack(owner, ...items) {
  console.log(owner, items, items.length);
}
pack('봄', '우산', '충전기');
pack('여름', '모자');
pack('가람');

const [first, ...others] = ['서울', '부산', '제주'];
console.log(first, others);

const { city, ...info } = { city: '강릉', temp: 18, weather: '맑음' };
console.log(city, info);`,
    tok: ['...'],
    see: ['op-spread', 'parameters', 'default-parameters', 'destructuring-array', 'destructuring-object', 'function'],
    kw: '나머지 매개변수 rest parameters 가변 인자 arguments 점 세 개 모으기',
    mdn: 'Web/JavaScript/Reference/Functions/rest_parameters',
  },
  {
    id: 'destructuring-array', name: '[a, b] = 배열', ko: '배열 풀어 담기', cat: 'op', lv: 2, kind: 'syntax',
    easy: '배열의 값을 차례대로 꺼내 여러 변수에 한 번에 담아요. 첫째 칸은 첫 번째 변수에, 둘째 칸은 두 번째 변수에 들어가요.',
    pro: '자리(인덱스) 차례로 짝을 지어요. 건너뛸 자리는 쉼표만 두고, 값이 없거나 undefined 인 자리에는 = 로 준 기본값이 들어가요. ...rest 로 나머지를 모을 수 있어요. 배열뿐 아니라 문자열, Map, Set 같은 반복 가능한 값은 모두 풀 수 있어요. [a, b] = [b, a] 로 두 변수의 값을 맞바꿀 수도 있어요.',
    tips: ['기본값은 undefined 일 때만 쓰여요. null 이 들어 있으면 null 이 그대로 담겨요.', '앞 줄에 세미콜론이 없으면 [a, b] = [b, a] 가 앞 줄에 이어 붙어, 오류가 나거나 엉뚱한 값이 들어가요.', 'Object.entries() 처럼 [키, 값] 짝을 돌려주는 것을 받을 때 편해요.'],
    code: `const cities = ['서울', '부산', '제주'];

const [first, second] = cities;
console.log(first, second);

const [, , third, fourth = '강릉'] = cities;
console.log(third, fourth);

let left = '봄';
let right = '여름';
[left, right] = [right, left];
console.log(left, right);

const [x = 1, y = 2] = [null];
console.log(x, y);`,
    see: ['destructuring-object', 'op-rest', 'array-index', 'object-entries', 'default-parameters', 'semicolon'],
    kw: '구조 분해 할당 디스트럭처링 비구조화 destructuring 배열 풀기 맞바꾸기 swap',
    mdn: 'Web/JavaScript/Reference/Operators/Destructuring#array_destructuring',
  },
  {
    id: 'destructuring-object', name: '{ a, b } = 객체', ko: '객체 풀어 담기', cat: 'op', lv: 2, kind: 'syntax',
    easy: '객체에서 원하는 속성을 꺼내 같은 이름의 변수에 한 번에 담아요. 차례가 아니라 이름으로 짝을 지어요.',
    pro: '{ temp: degree } 처럼 콜론 뒤에 다른 변수 이름을 줄 수 있어요. = 로는 값이 undefined 일 때의 기본값을 줘요. 둘을 함께 쓰면 { temp: degree = 0 } 이에요. 안쪽 객체도 겹쳐서 풀 수 있고, 함수의 매개변수 자리에서 바로 풀어 쓸 수 있어요. null 이나 undefined 를 풀려고 하면 TypeError 가 나요.',
    tips: ['이미 있는 변수에 담을 때는 ({ a, b } = obj); 처럼 괄호로 감싸요. 안 그러면 { 를 블록으로 읽어요.', '매개변수에서 풀 때 = {} 를 붙이면 아무것도 넘기지 않아도 오류가 나지 않아요.', '깊이 겹쳐 풀면 중간이 비었을 때 오류가 나요. 필요한 만큼만 풀어요.'],
    code: `const today = { city: '부산', temp: 18, tags: ['맑음', '바람'] };

const { city, temp } = today;
console.log(city, temp);

const { temp: degree, rain = 0 } = today;
console.log(degree, rain);

const { tags: [firstTag] } = today;
console.log(firstTag);

function show({ city, temp = 0 }) {
  console.log(\`\${city}: \${temp}도\`);
}
show(today);
show({ city: '전주' });`,
    see: ['destructuring-array', 'object-literal', 'property-shorthand', 'op-rest', 'default-parameters', 'parameters', 'make-pick', 'msg-destructure-target'],
    kw: '구조 분해 할당 디스트럭처링 비구조화 destructuring 객체 풀기 속성 꺼내기 이름 바꾸기 별칭',
    mdn: 'Web/JavaScript/Reference/Operators/Destructuring#object_destructuring',
  },
  {
    id: 'op-in', name: 'in', ko: '속성이 있는지 묻기', cat: 'op', lv: 3, kind: 'syntax',
    easy: "'이름' in 객체 꼴로 써서, 객체에 그 이름의 속성이 있으면 true 를 돌려줘요. 값이 undefined 여도 속성이 있으면 true 예요.",
    pro: '자기 속성뿐 아니라 프로토타입에서 물려받은 속성도 있다고 봐요. 자기 속성만 보려면 Object.hasOwn() 을 써요. 배열에 쓰면 값이 아니라 인덱스가 있는지를 봐요. 오른쪽이 객체가 아니면 TypeError 가 나요. 클래스 안에서는 #이름 in obj 로 비공개 필드가 있는지도 알아볼 수 있어요.',
    tips: ["'우산' in items 는 값을 찾지 않아요. 배열에 값이 있는지는 includes() 로 봐요.", "'toString' in {} 도 true 예요. 물려받은 속성까지 보기 때문이에요.", 'for...in 의 in 과는 하는 일이 달라요.'],
    sig: "'키' in 객체", ret: 'true 나 false',
    code: `const trip = { city: '제주', days: 2, memo: undefined };

console.log('days' in trip);
console.log('hotel' in trip);
console.log('memo' in trip, trip.memo);

console.log('toString' in trip);
console.log(Object.hasOwn(trip, 'toString'));

const items = ['우산', '지도'];
console.log(0 in items, 5 in items);
console.log('우산' in items, items.includes('우산'));`,
    tok: ['in'],
    see: ['object-has-own', 'op-delete', 'for-in', 'array-includes', 'prototype', 'undefined', 'msg-in-operator'],
    kw: '속성 확인 키 확인 존재 여부 hasOwnProperty 있는지',
    mdn: 'Web/JavaScript/Reference/Operators/in',
  },
  {
    id: 'op-instanceof', name: 'instanceof', ko: '만든 틀 알아보기', cat: 'op', lv: 3, kind: 'syntax',
    easy: '값이 어떤 클래스(틀)로 만들어졌는지 물어요. 맞으면 true, 아니면 false 를 돌려줘요.',
    pro: 'obj instanceof C 는 C.prototype 이 obj 의 프로토타입 줄 어딘가에 있는지를 봐요. 그래서 부모 클래스로 물어도 true 예요. 원시값은 늘 false 예요. 다른 창(iframe)에서 만든 배열은 Array 가 달라서 false 가 나올 수 있어요. 오른쪽이 함수도, [Symbol.hasInstance]() 를 가진 객체도 아니면 TypeError 가 나요.',
    tips: ['배열인지는 instanceof Array 보다 Array.isArray() 가 더 믿을 만해요.', 'catch 에서 e instanceof TypeError 처럼 오류의 종류를 가를 때 많이 써요.', "'서울' instanceof String 은 false 예요. 원시값의 종류는 typeof 로 봐요."],
    sig: '값 instanceof 클래스', ret: 'true 나 false',
    code: `class Trip {}
class DayTrip extends Trip {}

const plan = new DayTrip();
console.log(plan instanceof DayTrip);
console.log(plan instanceof Trip);
console.log(plan instanceof Array);

console.log([] instanceof Array, [] instanceof Object);
console.log('서울' instanceof String);

try { null.name; } catch (e) { console.log(e instanceof TypeError); }`,
    tok: ['instanceof'],
    see: ['class', 'extends', 'prototype', 'typeof', 'array-is-array', 'error-types', 'well-known-symbols', 'is-prototype-of'],
    kw: '인스턴스 확인 클래스 확인 타입 검사 프로토타입 체인 인스턴스오브',
    mdn: 'Web/JavaScript/Reference/Operators/instanceof',
  },
  {
    id: 'op-delete', name: 'delete', ko: '속성 지우기', cat: 'op', lv: 3, kind: 'syntax',
    easy: '객체에서 속성을 통째로 지워요. 지운 뒤에 그 속성을 읽으면 undefined 가 나와요.',
    pro: '지우는 데 성공하거나 원래 없던 속성이면 true 를 돌려줘요. 바꿀 수 없게 설정된 속성은 지워지지 않고 false 를 돌려주며, 엄격 모드에서는 TypeError 가 나요. 변수는 지울 수 없어요. 배열 칸을 지우면 길이는 그대로이고 빈 칸이 남아요.',
    tips: ['배열에서 값을 빼려면 delete 대신 splice() 나 filter() 를 써요.', '원본은 두고 속성만 뺀 사본이 필요하면 const { memo, ...rest } = obj 처럼 나머지로 받아요.', '값만 비우려면 undefined 를 넣고, 속성째 없애려면 delete 를 써요.'],
    sig: 'delete 객체.속성', ret: '지웠거나 없던 속성이면 true, 못 지우면 false',
    code: `const trip = { city: '전주', days: 2, memo: '임시 메모' };

console.log(delete trip.memo);
console.log(trip);
console.log(trip.memo, 'memo' in trip);

console.log(delete trip.none);

const items = ['우산', '충전기', '물병'];
delete items[1];
console.log(items, items.length);

const fixed = Object.freeze({ id: 1 });
console.log(delete fixed.id, fixed.id);`,
    tok: ['delete'],
    see: ['op-in', 'object-freeze', 'array-splice', 'op-rest', 'undefined', 'msg-strict-delete'],
    kw: '삭제 지우기 속성 제거 키 삭제 딜리트 객체에서빼기',
    mdn: 'Web/JavaScript/Reference/Operators/delete',
  },
  {
    id: 'op-logical-assign', name: '&&= ||= ??=', ko: '조건에 따라 넣기', cat: 'op', lv: 3, kind: 'syntax', since: 2020,
    easy: '??= 는 비어 있을 때만, ||= 는 거짓 같은 값일 때만, &&= 는 참 같은 값일 때만 새 값을 넣어요. 빠진 기본값을 채울 때 짧게 쓸 수 있어요.',
    pro: 'a ??= b 는 a ?? (a = b) 와 같아요. 조건이 맞지 않으면 대입 자체를 하지 않고 오른쪽도 계산하지 않아요. 그래서 a = a ?? b 와 달리 읽기 전용 속성이나 setter 를 건드리지 않아요. ||= 는 0 과 빈 문자열까지 바꿔 버리니, 빠진 값 채우기에는 ??= 가 맞아요.',
    tips: ["설정 객체에 빠진 값만 채울 때 options.city ??= '서울' 처럼 써요.", '&&= 는 값이 있을 때만 다듬을 때 써요. name &&= name.trim() 처럼요.', '||= 로 기본값을 채우면 0 이나 false 로 일부러 둔 값까지 덮어써요.'],
    sig: 'a ??= b',
    code: `const options = { unit: '', days: 0, city: null };

options.city ??= '서울';
options.days ??= 1;
console.log(options.city, options.days);

options.unit ||= '도';
options.days ||= 1;
console.log(options.unit, options.days);

let memo = '  우산 챙기기  ';
let note = null;
memo &&= memo.trim();
note &&= note.trim();
console.log([memo, note]);`,
    tok: ['&&=', '||=', '??='],
    see: ['op-nullish', 'op-logical', 'op-assign', 'truthy-falsy', 'default-parameters'],
    kw: '논리 할당 논리 대입 널 병합 할당 기본값 채우기 logical assignment',
    mdn: 'Web/JavaScript/Reference/Operators/Nullish_coalescing_assignment',
  },
  {
    id: 'op-bitwise', name: '비트 연산자', ko: '비트 단위 계산', cat: 'op', lv: 3, kind: 'syntax',
    easy: '숫자를 0 과 1 의 비트로 보고 자리마다 계산해요. 여러 켜고 끄기를 숫자 하나에 담을 때처럼 특별한 곳에서 써요.',
    pro: '& (그리고), | (또는), ^ (배타적 또는), ~ (뒤집기), << 와 >> (밀기), >>> (부호 없이 밀기)가 있어요. 계산 전에 숫자를 32비트 정수로 바꾸므로 소수점 아래는 버려지고 큰 수는 잘려요. BigInt 끼리도 쓸 수 있지만 >>> 는 쓸 수 없어요.',
    tips: ['조건에는 & 와 | 가 아니라 && 와 || 를 써요. & 는 단락 평가를 하지 않고 숫자를 돌려줘요.', 'x | 0 으로 소수점을 버리는 요령은 2 ** 31 (약 21억) 이상인 수에서 틀려요. Math.trunc() 를 써요.', '^ 는 거듭제곱이 아니에요. 거듭제곱은 ** 예요.'],
    code: `const READ = 1;
const WRITE = 2;
const DELETE = 4;

let perm = READ | WRITE;
console.log(perm, perm.toString(2));
console.log((perm & WRITE) !== 0, (perm & DELETE) !== 0);

perm = perm ^ WRITE;
console.log(perm, perm.toString(2));

console.log(5 & 3, 5 | 3, 5 ^ 3, ~5);
console.log(1 << 3, -16 >> 2, -1 >>> 0);
console.log(3.7 | 0, 2 ** 31 | 0);
console.log(2 ^ 3, 2 ** 3);`,
    tok: ['&', '|', '^', '~', '<<', '>>', '>>>'],
    see: ['op-arithmetic', 'op-logical', 'math-trunc', 'bigint', 'number-type', 'math-clz32-imul', 'op-shift'],
    kw: '비트 연산 비트마스크 플래그 시프트 AND OR XOR NOT 이진수 2진수',
    mdn: 'Web/JavaScript/Guide/Expressions_and_operators#bitwise_operators',
  },
  {
    id: 'op-precedence', name: '연산자 우선순위', ko: '먼저 계산하는 차례', cat: 'op', lv: 2, kind: 'idea',
    easy: '식에 연산자가 여럿이면 정해진 차례대로 계산해요. 곱하기가 더하기보다 먼저인 것처럼요. 괄호로 감싸면 그 부분을 가장 먼저 계산해요.',
    pro: '우선순위가 높은 연산자가 먼저 묶이고, 같으면 결합 방향을 따라요. 대부분 왼쪽부터 묶지만 **, 대입, 삼항 연산자는 오른쪽부터 묶어요. 대략 괄호, 속성 접근과 호출, 단항(! typeof), **, * / %, + - 차례예요. 그다음 크기 견주기, 같음 견주기, &&, || 와 ??, 삼항과 대입이 와요. ?? 는 && 나 || 와 괄호 없이 섞을 수 없어요.',
    tips: ['헷갈리면 외우지 말고 괄호로 감싸요. 읽는 사람도 편해요.', "!'hotel' in trip 은 (!'hotel') in trip 으로 묶여요. !('hotel' in trip) 처럼 감싸요.", 'a || b && c 는 && 가 먼저라서 a || (b && c) 예요.'],
    code: `console.log(2 + 3 * 4);
console.log((2 + 3) * 4);

console.log(2 ** 3 ** 2);
console.log((2 ** 3) ** 2);

console.log(10 - 4 - 3);
console.log(10 - (4 - 3));

console.log(true || false && false);
console.log((true || false) && false);

const trip = { city: '제주' };
console.log(!'hotel' in trip);
console.log(!('hotel' in trip));`,
    see: ['op-arithmetic', 'op-logical', 'op-nullish', 'op-ternary', 'op-assign', 'op-in'],
    kw: '우선순위 계산 순서 괄호 결합 방향 결합성 연산 순서 precedence',
    mdn: 'Web/JavaScript/Reference/Operators/Operator_precedence',
  },
] satisfies JsEntry[]

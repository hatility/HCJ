// 언어 더 깊이 (셋째 묶음): 기초 문법, 연산자, 함수 기법, 클래스, 모듈
import type { JsEntry } from '../../types'

export default [
  // ─── 기초 문법 ───
  {
    id: 'block', name: '{ }', ko: '중괄호로 문장 묶기', cat: 'basic', lv: 2, kind: 'syntax',
    easy: '중괄호 { } 로 여러 문장을 하나로 묶어요. if 나 for 뒤의 { } 가 바로 블록이에요. 블록 안에서 let 이나 const 로 만든 변수는 블록 밖에서 보이지 않아요.',
    pro: '블록 문은 { } 안의 문장을 차례로 실행해서, 문장 하나만 올 자리에 여러 문장을 넣게 해 줘요. 블록마다 let, const, class 의 스코프가 새로 생기지만, var 는 블록을 무시하고 함수 단위로 살아요. 엄격 모드에서는 블록 안의 함수 선언도 블록 밖에서 보이지 않아요. 문장 맨 앞의 { 는 늘 블록으로 읽혀서 객체 리터럴이 되지 않아요.',
    tips: ['if 뒤의 문장이 하나뿐이어도 { } 로 감싸 두면, 나중에 줄을 더할 때 조건 밖으로 새지 않아요.', '블록 밖에서도 쓸 값은 블록 앞에서 let 으로 만들고, 블록 안에서는 값만 넣어요.', 'switch 는 모든 case 가 블록 하나를 같이 써요. case 안에서 let 을 쓰면 { } 로 감싸 따로 나눠요.'],
    code: `const city = '서울';

{
  const city = '부산';
  const temp = 21;
  console.log(city, temp);
}
console.log(city, typeof temp);

if (city === '서울') {
  const sky = '맑음';
  console.log(sky);
}
console.log(typeof sky);

{
  var memo = 'var 는 블록 밖으로 나와요';
}
console.log(memo);`,
    tok: [],
    see: ['scope', 'let', 'var', 'if', 'expression-statement', 'label'],
    kw: '블록문 블록 문 중괄호 코드 블록 블록 스코프 block statement 문장 묶기 범위나누기',
    mdn: 'Web/JavaScript/Reference/Statements/block',
  },
  {
    id: 'expression-statement', name: '식 · 문장', ko: '값이 되는 식과 문장', cat: 'basic', lv: 2, kind: 'idea',
    easy: '식은 2 + 3 처럼 계산하면 값이 되는 코드이고, 문장은 if 나 for 처럼 할 일을 적는 코드예요. 값이 들어갈 자리에는 식만 쓸 수 있어요.',
    pro: '식(표현식)은 값이 되는 코드로, 변수 이름, 계산, 함수 부르기, 대입이 모두 식이에요. 문장은 선언, if, for, return 처럼 할 일을 나타내고 값이 되지 않아요. 식 뒤에 세미콜론을 붙여 문장 자리에 쓴 것을 식 문장이라고 해요. 식 문장은 {, function, class, let [ 로 시작할 수 없어서, 이렇게 시작하는 줄은 블록이나 선언으로 읽혀요.',
    tips: ['템플릿 리터럴의 ${ } 와 함수의 인수 자리에는 if 를 쓸 수 없어요. 조건에 따라 값을 고를 때는 삼항 연산자를 써요.', "() => { city: '제주' } 의 { } 는 블록이라 undefined 를 돌려줘요. 객체를 돌려주려면 ({ city: '제주' }) 로 감싸요.", 'function 으로 시작하는 줄은 선언이라 바로 () 를 붙여 부를 수 없어요. 괄호로 감싸 식으로 만들어요.'],
    code: `const temp = 18;
console.log(temp + 2, temp > 15, Math.max(temp, 20));

const clothes = temp > 15 ? '반팔' : '긴팔';
console.log(\`제주 \${temp}도, \${clothes}\`);

let memo = '';
if (temp > 15) {
  memo = '모자를 챙겨요';
}
console.log(memo);

const a = () => { city: '제주' };
const b = () => ({ city: '제주' });
console.log(a(), b());`,
    tok: [],
    see: ['block', 'op-ternary', 'semicolon', 'iife', 'arrow-function', 'op-comma'],
    kw: '식 문 표현식 expression statement 구문 식과 문의 차이 값이 되는 코드 식 문장 삼항 연산자 대신',
    mdn: 'Web/JavaScript/Reference/Statements/Expression_statement',
  },
  {
    id: 'reserved-words', name: '예약어', ko: '이름으로 못 쓰는 낱말', cat: 'basic', lv: 2, kind: 'idea',
    easy: 'if, class, return 처럼 JS 가 문법에 쓰려고 맡아 둔 낱말이 있어요. 이런 예약어는 변수나 함수의 이름으로 쓸 수 없어요.',
    pro: 'break, class, const, function, new, return, this, typeof 같은 문법 낱말과 true, false, null 이 예약어예요. enum 은 아직 쓰이지 않지만 미리 막혀 있어요. 엄격 모드와 모듈, 클래스 안에서는 let, static, yield, implements, interface, package, private, protected, public 도 이름이 될 수 없어요. 모듈과 async 함수 안에서는 await 도 막혀요. 속성 이름에는 예약어도 돼서 obj.class 처럼 써요.',
    tips: ['of, async, get, set, from 은 정해진 자리에서만 문법이 되는 낱말이라 이름으로 써도 돼요. 그래도 헷갈리니 피해요.', '요소의 class 를 다루는 속성 이름이 className 인 것처럼, 예약어에 걸리면 낱말을 붙여 새 이름을 지어요.', '엄격 모드에서는 eval 과 arguments 도 변수 이름으로 쓸 수 없어요.'],
    code: `// 이름을 넣은 코드를 엄격 모드로 읽어 봐서, 문법 오류가 나면 못 쓰는 이름이에요
function canName(word) {
  try {
    new Function(\`'use strict'; let \${word};\`);
    return true;
  } catch {
    return false;
  }
}
console.log(canName('city'), canName('class'), canName('enum'));
console.log(canName('public'), canName('let'), canName('of'));

const seat = { class: '이코노미', new: true, default: '창가' };
console.log(seat.class, seat.new, seat.default);`,
    tok: ['enum', 'implements', 'interface', 'package', 'private', 'protected', 'public'],
    see: ['naming', 'strict-mode', 'let', 'class', 'eval', 'arguments'],
    kw: '예약어 키워드 keyword reserved word 못 쓰는 이름 금지어 변수 이름 금지 식별자 이름 규칙 className',
    mdn: 'Web/JavaScript/Reference/Lexical_grammar#reserved_words',
  },
  {
    id: 'number-literals', name: '0x · 0o · 0b · 1e3', ko: '숫자를 적는 여러 꼴', cat: 'basic', lv: 2, kind: 'syntax',
    easy: '숫자는 120000 처럼 그냥 적는 것 말고도, 1.2e5 처럼 지수로, 0xff 처럼 16진수로, 0b1010 처럼 2진수로 적을 수 있어요. 어떻게 적어도 같은 숫자예요.',
    pro: '10진수는 소수점과 지수를 붙여 1.5, 2e3, 5e-3 처럼 적어요. e3 은 10 의 3제곱을 곱한다는 뜻이에요. 0x 는 16진수, 0o 는 8진수, 0b 는 2진수이고 대소문자를 가리지 않아요. 어떻게 적든 같은 number 값이라서 0xff === 255 예요. 끝에 n 을 붙이면 BigInt 이고, 소수점이나 지수와는 함께 쓸 수 없어요. 앞에 0 만 붙인 017 은 옛 8진수라 엄격 모드에서 SyntaxError 예요. -5 의 - 는 숫자의 일부가 아니라 단항 연산자예요.',
    tips: ['255.toString() 은 점을 소수점으로 읽어서 SyntaxError 예요. (255).toString() 처럼 괄호로 감싸요.', "Number('0x1f') 는 31 이지만 parseInt('1e3') 은 e 앞에서 멈춰 1 이에요. 글자를 읽는 함수마다 아는 꼴이 달라요.", '1e21 이상이거나 0.000001 보다 작은 수는 찍으면 1e+21, 1e-7 처럼 지수 꼴로 나와요.'],
    code: `const budget = 1.2e5;
console.log(budget, 3e-3, 1e21);

console.log(0xff, 0b1010, 0o17);
console.log(0xff === 255, 0b1010 === 10);
console.log(0b1111_0000, 0xff_ff);

console.log((255).toString(16), (10).toString(2));
console.log(Number('0x1f'), Number('1e3'), parseInt('1e3'));
console.log(-0x10, 0x1fn, 2n ** 64n);`,
    tok: [],
    see: ['numeric-separator', 'number-type', 'to-string-radix', 'bigint', 'number-convert', 'op-unary'],
    kw: '숫자 리터럴 진법 16진수 2진수 8진수 지수 표기 과학적 표기법 0x 0b 0o e 표기 hex binary octal exponent 헥사',
    mdn: 'Web/JavaScript/Reference/Lexical_grammar#numeric_literals',
  },
  {
    id: 'tdz', name: '일시적 사각지대', ko: '선언 전에 못 쓰는 구간', cat: 'basic', lv: 3, kind: 'idea',
    easy: 'let 이나 const 로 만든 변수는 선언한 줄이 실행되기 전에는 읽을 수 없어요. 그 사이를 일시적 사각지대(TDZ)라고 하고, 이때 읽으면 오류가 나요.',
    pro: '스코프에 들어서면 let, const, class 의 이름은 바로 생기지만, 선언 줄이 실행될 때까지 초기화되지 않은 채로 있어요. 이 사이에 읽거나 쓰면 ReferenceError 예요. 코드의 위치가 아니라 실행하는 때로 따져서, 아래에서 선언한 변수를 쓰는 함수도 선언 뒤에 부르면 괜찮아요. 선언하지 않은 이름과 달리 typeof 도 오류를 내요. 기본값 매개변수에도 TDZ 가 있어서, 기본값에서는 앞쪽 매개변수만 쓸 수 있어요.',
    tips: ['안쪽 블록에서 const temp = temp + 1 처럼 바깥과 같은 이름을 쓰면, 오른쪽 temp 도 안쪽 것이라 오류가 나요.', "크롬은 Cannot access 'temp' before initialization 이라고 알려 줘요. 이 글이 보이면 선언 줄보다 먼저 쓴 곳을 찾아요.", '모듈이 서로를 가져오면, 아직 실행되지 않은 모듈에서 가져온 let, const 도 TDZ 에 걸려요.'],
    code: `function show() {
  console.log(\`\${city} 여행\`);
}
try { show(); } catch (e) { console.log(e.name); }
const city = '강릉';
show();

try {
  console.log(typeof sky);
} catch (e) {
  console.log('typeof 도', e.name);
}
let sky = '맑음';
console.log(typeof notDeclared, sky);

const temp = 18;
try {
  const temp = temp + 1;
  console.log(temp);
} catch (e) {
  console.log('안쪽 temp:', e.name);
}`,
    tok: [],
    see: ['hoisting', 'let', 'const', 'scope', 'default-parameters', 'module-cycles'],
    kw: 'TDZ temporal dead zone 일시적 사각지대 템포럴 데드 존 초기화 전 접근 Cannot access before initialization 선언 전 사용 ReferenceError',
    mdn: 'Web/JavaScript/Reference/Statements/let#temporal_dead_zone_tdz',
  },
  {
    id: 'eval', name: 'eval() · new Function()', ko: '글자를 코드로 실행', cat: 'basic', lv: 3, kind: 'func',
    easy: "eval() 은 '1 + 2' 같은 글자를 코드로 읽어 실행해요. 편해 보이지만 위험하고 느려서 거의 쓰지 않아요. 자료는 JSON.parse() 로 읽고, 속성은 obj[key] 로 꺼내요.",
    pro: 'eval(글) 은 글을 지금 자리의 스코프에서 실행하고, 마지막 식의 값을 돌려줘요. (0, eval)(글) 처럼 간접으로 부르면 전역 스코프에서 돌아요. new Function(매개변수, 몸통) 은 글로 함수를 만드는데, 늘 전역 스코프에 만들어져서 둘레의 지역 변수를 보지 못해요. 둘 다 사용자가 넣은 글이 섞이면 남의 코드가 돌 수 있어요. 직접 부른 eval 은 둘레 코드의 최적화도 막아요. CSP 의 script-src 에 unsafe-eval 이 없으면 둘 다 막혀요.',
    tips: ['사용자가 적은 글을 eval 에 넣으면 그 사람이 쓴 코드가 그대로 돌아요. 자료는 JSON.parse() 로 읽어요.', "setTimeout('show()', 1000) 처럼 글을 넘기는 꼴도 eval 과 같아요. 함수를 넘겨요.", '새 문법을 브라우저가 아는지 알아볼 때처럼, 글로만 할 수 있는 일에만 new Function 을 써요.'],
    sig: 'eval(code)', params: [['code', '실행할 코드가 든 문자열']], ret: '코드의 마지막 식의 값',
    code: `const temp = 18;
console.log(eval('temp + 2'));
console.log(eval('1 + 2; temp * 2'));

function trip() {
  const city = '제주';
  console.log(eval('city'));
  const read = new Function('return typeof city;');
  console.log(read());
}
trip();

const add = new Function('a', 'b', 'return a + b;');
console.log(add(30000, 12000));

const today = JSON.parse('{"city":"부산","temp":21}');
const key = 'temp';
console.log(today.city, today[key]);`,
    tok: ['eval', 'Function'],
    see: ['json-parse', 'property-access', 'set-timeout', 'scope', 'strict-mode', 'op-comma', 'make-calculator'],
    kw: '이벨 이밸 eval new Function 문자열 실행 코드 실행 동적 코드 unsafe-eval CSP 보안 XSS 코드 주입 간접 eval Function 생성자',
    mdn: 'Web/JavaScript/Reference/Global_Objects/eval',
  },
  {
    id: 'using', name: 'using · await using', ko: '블록 끝에서 저절로 정리', cat: 'basic', lv: 3, since: 2026, kind: 'syntax',
    easy: 'using 으로 만든 값은 블록이 끝날 때 저절로 정리돼요. 파일이나 연결처럼 다 쓰면 꼭 닫아야 하는 것을 잊지 않게 해 줘요.',
    pro: 'using 이름 = 값; 은 const 처럼 블록 스코프 상수를 만들고, 블록을 나갈 때 값의 [Symbol.dispose]() 를 불러요. return, break, 오류로 나가도 불리고, 여럿이면 만든 반대 차례로 정리해요. 값이 null 이나 undefined 면 건너뛰고, dispose 메서드가 없으면 그 줄에서 TypeError 예요. async 함수와 모듈에서는 await using 으로 [Symbol.asyncDispose]() 를 기다려요. 스크립트 맨 바깥에는 쓸 수 없어요. 크롬 134, 파이어폭스 141 부터 되고, 사파리는 27.3(2026년 12월)부터 돼요.',
    tips: ['사파리는 27.2 까지 using 을 몰라서, 이 문법이 든 스크립트는 통째로 돌지 않아요. 사파리도 받으려면 try...finally 로 닫아요.', '정리하다 오류가 나면 먼저 난 오류와 함께 SuppressedError 로 묶여 던져져요.', '여러 값을 모아 두었다가 한꺼번에 정리하려면 DisposableStack 을 써요.'],
    code: `function openLog(name) {
  console.log(\`\${name} 열기\`);
  return { [Symbol.dispose]: () => console.log(\`\${name} 닫기\`) };
}

// using 은 문법이라, 모르는 브라우저는 코드를 읽자마자 멈춰요.
// 그래서 글로 담아 두고 브라우저가 읽을 수 있을 때만 돌려요
const demo = \`
  using trip = openLog('여행 기록');
  using sky = openLog('날씨 기록');
  console.log('둘 다 쓰는 중');
\`;
let run;
try {
  run = new Function(demo);
} catch {
  console.log('이 브라우저는 아직 using 을 지원하지 않아요.');
}
run?.();`,
    tok: ['using'],
    see: ['disposable-stack', 'try-catch', 'block', 'const', 'well-known-symbols', 'async-function', 'suppressed-error'],
    kw: '유징 using await using 자원 정리 리소스 해제 자동 닫기 Symbol.dispose Symbol.asyncDispose 명시적 자원 관리 explicit resource management dispose finally 대신',
    mdn: 'Web/JavaScript/Reference/Statements/using',
  },
  // ─── 연산자 ───
  {
    id: 'op-unary', name: '+x · -x · !x · ~x', ko: '값 하나에 붙는 연산자', cat: 'op', lv: 2, kind: 'syntax',
    easy: "값 하나 앞에 붙이는 연산자예요. + 는 숫자로 바꾸고, - 는 부호를 바꾸고, ! 는 참과 거짓을 뒤집어요. +'3' 은 숫자 3 이 돼요.",
    pro: '+x 는 x 를 숫자로 바꿔서 Number(x) 와 같지만, BigInt 에 쓰면 TypeError 예요. -x 는 숫자로 바꾼 뒤 부호를 바꾸고, BigInt 에도 돼요. !x 는 불리언으로 바꿔 뒤집어요. ~x 는 32비트 정수로 바꿔 비트를 뒤집어서, 정수 n 이면 -(n + 1) 이 돼요. typeof, void, delete, await 도 단항 연산자예요. 단항 연산자는 이항 연산자보다 먼저 묶이지만, -2 ** 2 처럼 ** 의 왼쪽에는 괄호 없이 쓸 수 없어요.',
    tips: ["입력 칸의 '18' 에 2 를 더하면 '182' 가 돼요. +input.value 나 Number() 로 먼저 바꿔요.", "+'' 와 +' ' 는 0 이에요. 빈칸을 0 으로 칠지는 따로 확인해요.", '!!값 은 Boolean(값) 과 같아요. 둘째 ! 가 첫째 ! 가 뒤집은 것을 되돌려요.'],
    code: `const input = '18';
console.log(input + 2, +input + 2);
console.log(+'3.5', +'', +' 12 ', +'12px');
console.log(+true, +null, +undefined, +[]);

const temp = -3;
console.log(-temp, -'5', -(-temp));

console.log(!0, !'우산', !!'우산', !!'');
console.log(~5, ~-1, ~0);

try {
  console.log(+10n);
} catch (e) {
  console.log(e.name, -10n, Number(10n));
}`,
    tok: ['+', '-'],
    see: ['type-conversion', 'number-convert', 'op-arithmetic', 'op-logical', 'op-bitwise', 'bigint'],
    kw: '단항 연산자 unary operator 숫자로 바꾸기 단항 플러스 단항 마이너스 부호 바꾸기 논리 부정 비트 부정 느낌표 두 개 !! 형변환 문자열을 숫자로',
    mdn: 'Web/JavaScript/Reference/Operators#unary_operators',
  },
  {
    id: 'op-comma', name: ', (쉼표 연산자)', ko: '여러 식을 차례로 계산', cat: 'op', lv: 3, kind: 'syntax',
    easy: '쉼표로 이은 식을 왼쪽부터 차례로 계산하고, 마지막 식의 값을 결과로 내요. for 의 괄호 안에서 변수 두 개를 함께 바꿀 때 많이 써요.',
    pro: 'a, b 는 a 를 계산해 결과를 버리고 b 의 값을 돌려줘요. 모든 연산자 가운데 가장 나중에 묶여서, x = 1, 2 는 x 에 1 을 넣어요. let a, b 선언이나 f(a, b) 의 인수, [a, b] 배열의 쉼표는 나누는 표시일 뿐 이 연산자가 아니에요. (0, obj.method)() 처럼 쓰면 메서드를 this 없이 부르게 돼서, 번들러가 만든 코드에서 자주 보여요.',
    tips: ['for 의 셋째 칸에서 i++, j-- 처럼 두 값을 함께 바꿀 때 말고는 잘 쓰지 않아요. 문장을 나눠 쓰는 편이 읽기 쉬워요.', 'const x = 1, 2; 는 SyntaxError 예요. 선언에서는 쉼표 뒤를 다음 변수 이름으로 읽어요.', '(n) => (console.log(n), n * 2) 처럼 찍고 돌려주는 꼴은 잠깐 값을 살펴볼 때만 써요.'],
    code: `const cities = ['서울', '부산', '제주', '강릉', '전주'];
for (let i = 0, j = cities.length - 1; i < j; i++, j--) {
  console.log(cities[i], cities[j]);
}

console.log(1, 2);
console.log((1, 2));

const temp = (console.log('기온을 재요'), 18);
console.log(temp);

const trip = {
  isTrip() { return this === trip; },
};
console.log(trip.isTrip(), (0, trip.isTrip)());`,
    tok: [],
    see: ['for', 'op-precedence', 'expression-statement', 'arrow-function', 'this', 'eval'],
    kw: '콤마 연산자 쉼표 연산자 comma operator 시퀀스 sequence 여러 식 for 두 변수 마지막 값 (0, fn)()',
    mdn: 'Web/JavaScript/Reference/Operators/Comma_operator',
  },
  {
    id: 'op-void', name: 'void', ko: '식의 값 버리기', cat: 'op', lv: 3, kind: 'syntax',
    easy: 'void 는 뒤의 식을 계산만 하고 결과는 버려서, 늘 undefined 를 내요. void 0 은 undefined 를 짧게 쓴 꼴로, 옛 코드와 압축된 코드에서 자주 보여요.',
    pro: 'void 식 은 식을 계산한 뒤 undefined 를 돌려줘요. 옛 JS 에서는 전역 undefined 를 다른 값으로 바꿀 수 있어서, 늘 같은 값을 얻으려고 void 0 을 썼어요. 지금도 압축 도구가 짧아서 써요. 화살표 함수가 값을 돌려주지 않게 할 때나, 기다리지 않을 프로미스를 일부러 버린다고 표시할 때도 써요. 단항 연산자라 void 2 + 3 은 (void 2) + 3 으로 묶여 NaN 이에요.',
    tips: ['href="javascript:void(0)" 으로 링크를 막는 꼴은 이제는 쓰지 않아요. 누르는 일은 button 으로 만들어요.', 'void 뒤의 식은 그래도 실행돼요. 함수를 부르면 그 일은 그대로 일어나요.', 'undefined 가 필요하면 그냥 undefined 라고 써요. 지금은 전역 undefined 를 바꿀 수 없어요.'],
    code: `console.log(void 0, void '맑음');
console.log(void 0 === undefined);
console.log(void 2 + 3, void (2 + 3));

const items = [];
const push = (item) => items.push(item);
const add = (item) => void items.push(item);
console.log(push('우산'), add('지도'), items);

void function () {
  console.log('바로 실행돼요');
}();`,
    tok: ['void'],
    see: ['undefined', 'op-unary', 'arrow-function', 'iife', 'async-function', 'html:a'],
    kw: '보이드 void 0 void(0) javascript:void(0) undefined 만들기 값 버리기 결과 무시 돌려주지 않기',
    mdn: 'Web/JavaScript/Reference/Operators/void',
  },
  // ─── 함수 ───
  {
    id: 'yield-star', name: 'yield*', ko: '다른 반복에 맡기기', cat: 'func', lv: 3, kind: 'syntax',
    easy: 'yield* 는 다른 제너레이터나 배열처럼 하나씩 꺼낼 수 있는 값을 받아, 그 안의 값을 하나씩 대신 내줘요. 제너레이터 안에서 다른 제너레이터를 그대로 이어 쓸 때 써요.',
    pro: 'yield* 식 은 식의 이터레이터를 끝까지 돌며 나오는 값을 하나씩 바깥으로 yield 해요. 바깥에서 부른 next(값), throw(), return() 도 안쪽 이터레이터에 넘겨요. 안쪽이 끝나며 return 한 값은 yield* 식의 값이 돼요. 배열, 문자열, Set 처럼 반복 가능한 값이면 무엇이든 되고, 나무 꼴 자료를 재귀로 펼칠 때 잘 맞아요. yield 배열 은 배열을 통째로 하나 내준다는 점이 달라요.',
    tips: ['* 를 빼고 yield 제너레이터() 라고 쓰면, 안쪽 제너레이터 객체가 값 하나로 나와요.', '안쪽이 return 한 값은 for...of 나 펼치기에 나오지 않아요. const r = yield* inner() 처럼 받아야 해요.', '아주 깊은 나무를 재귀로 펼치면 단계마다 제너레이터가 쌓여 느려져요. 그때는 반복문과 배열로 바꿔요.'],
    code: `function* korea() {
  yield '서울';
  yield '부산';
  return '끝';
}

function* trip() {
  const result = yield* korea();
  console.log('korea 가 돌려준 값:', result);
  yield* ['제주', '강릉'];
  yield ['전주'];
}
console.log([...trip()]);

function* flat(list) {
  for (const item of list) {
    if (Array.isArray(item)) yield* flat(item);
    else yield item;
  }
}
console.log([...flat(['우산', ['지도', ['모자']]])]);`,
    tok: ['yield'],
    see: ['generator', 'iterator', 'recursion', 'async-generator', 'for-of', 'array-flat', 'generator-object', 'msg-generator-running'],
    kw: '일드 스타 yield star yield 위임 제너레이터 위임 delegation 이어 내주기 재귀 제너레이터 트리 순회 펼치기',
    mdn: 'Web/JavaScript/Reference/Operators/yield*',
  },
  {
    id: 'async-generator', name: 'async function*', ko: '기다리며 하나씩 내주는 함수', cat: 'func', lv: 3, kind: 'syntax',
    easy: 'async function* 으로 만든 함수는 await 로 기다리면서 값을 하나씩 내줘요. 받는 쪽은 for await...of 로 값이 올 때마다 하나씩 꺼내요.',
    pro: '부르면 비동기 제너레이터 객체를 돌려주고, 그 next() 는 { value, done } 으로 이행하는 프로미스를 줘요. 안에서 await 와 yield 를 함께 쓸 수 있고, yield 에 프로미스를 넣으면 기다린 값을 내줘요. Symbol.asyncIterator 가 있어서 for await...of 와 Array.fromAsync() 로 돌 수 있어요. 도는 쪽이 break 하면 return() 이 불려 finally 가 돌아요. 쪽마다 나눠 받는 목록처럼 차례로 오는 자료를 다룰 때 써요.',
    tips: ['보통 for...of 로는 돌 수 없어서 TypeError 가 나요. for await...of 나 Array.fromAsync() 를 써요.', 'break 로 일찍 멈춰도 finally 는 돌아요. 연결 닫기 같은 정리는 finally 에 둬요.', '화살표 함수로는 만들 수 없어요. 클래스와 객체에서는 async *items() { } 꼴로 메서드를 만들어요.'],
    code: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function* forecast() {
  try {
    for (const sky of ['맑음', '흐림', '비']) {
      await wait(500);
      yield sky;
    }
  } finally {
    console.log('예보를 닫았어요');
  }
}

async function main() {
  const first = forecast().next();
  console.log(first instanceof Promise);
  console.log(await first);

  for await (const sky of forecast()) {
    console.log(sky);
    if (sky === '흐림') break;
  }
}
main();`,
    tok: ['async'],
    see: ['async-iteration', 'generator', 'yield-star', 'await', 'array-from-async', 'readable-stream'],
    kw: '비동기 제너레이터 async generator 에이싱크 제너레이터 async function* asyncIterator for await 페이지 나눠 받기 스트림 차례로 받기',
    mdn: 'Web/JavaScript/Reference/Statements/async_function*',
  },
  {
    id: 'currying', name: '커링', ko: '값을 하나씩 받는 함수', cat: 'func', lv: 3, kind: 'idea',
    easy: '여러 값을 한꺼번에 받는 함수를, 값을 하나씩 받는 함수들로 바꾸는 기법이에요. cost(60000)(2) 처럼 부르고, 앞 값만 넣은 함수에 이름을 붙여 다시 쓸 수 있어요.',
    pro: '커링은 f(a, b, c) 를 f(a)(b)(c) 로 부를 수 있게 바꿔요. 앞에서 받은 값은 클로저가 기억해서, 일부만 넣은 함수가 설정을 마친 새 함수 노릇을 해요. 실무에서는 한 번에 몇 개씩 넣어도 되게 만들고, 모인 값의 수가 fn.length 에 닿으면 원래 함수를 불러요. 일부 값만 고정하고 나머지를 한꺼번에 받는 것은 부분 적용이라고 하고, fn.bind(null, a) 도 부분 적용이에요.',
    tips: ['기본값이나 ...나머지 매개변수가 있으면 fn.length 가 줄어서, length 로 세는 curry 가 너무 일찍 불러요.', "arr.map(label('제주')) 처럼 넘기면 map 이 인덱스와 배열까지 넣어서 엉뚱한 값이 될 수 있어요.", '모든 함수를 커링하면 읽기 어려워요. 앞 값을 정해 두고 여러 번 쓸 함수에만 써요.'],
    code: `const cost = (perDay) => (days) => perDay * days;
const hotel = cost(60000);
console.log(hotel(2), hotel(3));
console.log(cost(30000)(2));

function curry(fn) {
  return function next(...args) {
    if (args.length >= fn.length) return fn(...args);
    return (...more) => next(...args, ...more);
  };
}

const label = curry((city, sky, temp) => \`\${city} \${sky}, \${temp}도\`);
const jeju = label('제주');
console.log(jeju('맑음')(18));
console.log(jeju('비', 21));
console.log(label('강릉', '눈', -3));`,
    tok: ['curry'],
    see: ['closure', 'higher-order', 'compose', 'bind', 'function-name-length', 'arrow-function', 'idea-partial-application'],
    kw: '커링 currying 커리 curry 부분 적용 partial application 함수 쪼개기 인수 하나씩 함수형 프로그래밍 설정 미리 넣기',
  },
  {
    id: 'compose', name: '함수 합성', ko: '함수를 이어 붙이기', cat: 'func', lv: 3, kind: 'idea',
    easy: '작은 함수 여러 개를 이어 붙여 큰 함수 하나를 만들어요. 앞 함수가 돌려준 값이 다음 함수의 넣는 값이 되어, 차례대로 흘러가며 계산해요.',
    pro: 'compose(f, g)(x) 는 f(g(x)) 처럼 오른쪽 함수부터, pipe(f, g)(x) 는 g(f(x)) 처럼 왼쪽 함수부터 불러요. JS 에는 둘 다 따로 없어서 reduceRight 나 reduce 로 한 줄에 만들어 써요. 함수마다 값 하나를 받아 값 하나를 돌려줘야 잘 이어져서, 값이 더 필요한 함수는 커링으로 앞 값을 미리 채워요. 중간에 프로미스를 돌려주는 함수가 끼면 다음 함수가 프로미스를 받으니, 비동기용은 따로 만들어요.',
    tips: ['pipe 는 적은 차례와 계산하는 차례가 같아서 compose 보다 읽기 쉽다는 사람이 많아요.', '이어 붙일 함수는 값 하나를 받아 값 하나를 돌려주게 만들어요. 순수 함수면 차례를 바꿔 보기도 쉬워요.', '|> 같은 파이프 연산자는 아직 제안 단계라서 브라우저에서 쓸 수 없어요.'],
    code: `const trim = (text) => text.trim();
const toNumber = (text) => Number(text);
const toF = (celsius) => celsius * 9 / 5 + 32;
const round = (n) => Math.round(n);

const pipe = (...fns) => (x) => fns.reduce((v, fn) => fn(v), x);
const compose = (...fns) => (x) => fns.reduceRight((v, fn) => fn(v), x);

const readF = pipe(trim, toNumber, toF, round);
console.log(readF(' 18 '), readF('-3'));

const readF2 = compose(round, toF, toNumber, trim);
console.log(readF2(' 18 '));
console.log(round(toF(toNumber(trim(' 18 ')))));`,
    tok: ['compose', 'pipe'],
    see: ['higher-order', 'currying', 'array-reduce', 'pure-function', 'arrow-function', 'op-rest'],
    kw: '함수 합성 compose pipe 파이프 컴포즈 함수 잇기 파이프라인 pipeline reduce reduceRight 함수형 프로그래밍 함수 조합',
  },
  {
    id: 'function-name-length', name: 'fn.name · fn.length', ko: '함수의 이름과 받는 값 수', cat: 'func', lv: 3, kind: 'prop',
    easy: 'fn.name 은 함수의 이름을, fn.length 는 함수가 받기로 한 값의 개수를 알려 줘요. 기록에 함수 이름을 남기거나, 받는 값의 수를 알아볼 때 써요.',
    pro: 'name 은 선언한 이름이에요. 이름 없는 함수를 변수에 담거나 객체 리터럴의 속성으로 적으면 그 이름을 물려받지만, obj.f = () => {} 처럼 나중에 속성에 넣으면 빈 문자열이에요. bind 로 만든 함수는 bound 이름, new Function 으로 만든 함수는 anonymous, getter 는 get 이름 이에요. length 는 기본값이 붙은 첫 매개변수 앞까지만 세고, ...나머지 매개변수는 세지 않아요. 실제로 넘긴 값의 수는 arguments.length 나 나머지 배열로 봐요. 둘 다 읽기 전용이라 값을 넣으면 무시되고, 엄격 모드에서는 TypeError 가 나요.',
    tips: ['코드를 압축하는 도구는 함수 이름을 a, b 처럼 바꿔요. name 으로 갈래를 나누는 코드는 배포하면 깨질 수 있어요.', "name 을 꼭 바꿔야 하면 Object.defineProperty(fn, 'name', { value: '새 이름' }) 로 바꿔요.", 'bind 로 앞 값을 채운 함수는 채운 수만큼 length 가 줄어요.'],
    code: `function forecast(city, days) {
  return \`\${city} \${days}일 예보\`;
}
const toF = (celsius) => celsius * 9 / 5 + 32;
const trip = { plan() {} };

console.log(forecast.name, toF.name, trip.plan.name);
console.log(forecast.bind(null).name, (() => {}).name === '');
console.log(new Function('return 1').name);

console.log(forecast.length, toF.length);
console.log(((city, days = 1, memo) => {}).length);
console.log(((...items) => {}).length);

forecast.name = '예보';
console.log(forecast.name);`,
    tok: [],
    see: ['function', 'function-expression', 'parameters', 'default-parameters', 'arguments', 'currying'],
    kw: '함수 이름 함수 길이 매개변수 개수 인자 개수 Function.name Function.length 이름 추론 bound anonymous 함수 이름 얻기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Function/name',
  },
  {
    id: 'once', name: 'once', ko: '처음 한 번만 실행', cat: 'func', lv: 2, kind: 'idea',
    easy: '함수를 감싸서 처음 한 번만 실제로 실행되게 해요. 그 뒤로는 몇 번을 불러도 다시 실행하지 않고 처음 결과를 그대로 돌려줘요. 준비 작업이나 두 번 누르기를 막을 때 써요.',
    pro: '클로저에 실행했는지와 결과를 담아 두고, 두 번째부터는 넘긴 값과 상관없이 처음 결과를 돌려줘요. memoize 가 넣은 값마다 결과를 기억한다면, once 는 넣은 값을 보지 않고 딱 한 번만 기억해요. 이벤트 리스너라면 addEventListener 의 { once: true } 가 같은 일을 하고, 리스너를 저절로 떼어 줘요. 비동기 함수를 감싸면 프로미스를 기억해서, 준비 요청이 여러 번 불려도 한 번만 가요.',
    tips: ["단추의 click 에만 쓸 거라면 addEventListener('click', fn, { once: true }) 가 더 짧아요.", '처음 부를 때 오류가 나면 이 꼴은 다시 실행하지 않아요. 다시 해 보게 하려면 catch 에서 done 을 false 로 되돌려요.', 'once(fn) 을 부를 때마다 새로 만들면 소용없어요. 한 번 만든 함수를 두고 불러요.'],
    code: `function once(fn) {
  let done = false;
  let result;
  return (...args) => {
    if (!done) {
      done = true;
      result = fn(...args);
    }
    return result;
  };
}

const setup = once((city) => {
  console.log(\`\${city} 날씨를 처음 불러와요\`);
  return { city, temp: 18 };
});

console.log(setup('제주'));
console.log(setup('부산'));
console.log(setup('제주') === setup('강릉'));`,
    tok: ['once'],
    see: ['memoize', 'closure', 'debounce', 'throttle', 'listener-options', 'higher-order'],
    kw: '한 번만 실행 once 원스 한번만 호출 중복실행막기 초기화 한 번 두 번 클릭 방지 준비 함수 lodash once',
  },
  // ─── 클래스 ───
  {
    id: 'private-methods', name: '#비공개 메서드', ko: '안에서만 부르는 메서드', cat: 'class', lv: 3, kind: 'syntax', since: 2021,
    easy: '이름 앞에 # 을 붙인 메서드는 클래스 안에서만 부를 수 있어요. 바깥에 보여 줄 필요 없는 도우미 일을 숨겨 둘 때 써요.',
    pro: '#이름() 메서드와 get #이름() 접근자는 클래스 본문 안의 코드만 부를 수 있고, Object.keys 나 프로토타입에도 보이지 않아요. 그 클래스로 만든 객체가 아닌 것에서 부르면 TypeError 이고, this.#이름 = 값 으로 바꿀 수도 없어요. static #이름() 은 클래스에 붙는데, 자식 클래스가 this 로 부르면 TypeError 라서 클래스 이름으로 불러요. 클래스 안에서 #이름 in obj 를 쓰면 오류 없이 그 클래스로 만든 객체인지 알 수 있어요.',
    tips: ['Trip.isTrip(obj) 처럼 #이름 in obj 로 먼저 확인하면, 다른 객체가 들어와도 오류 없이 가를 수 있어요. obj 가 객체가 아니면 TypeError 예요.', '자식 클래스는 부모의 # 메서드를 부를 수도, 덮어쓸 수도 없어요. 자식에게 열어 둘 일은 보통 메서드로 둬요.', '_has() 처럼 밑줄로 시작하는 메서드는 약속일 뿐이라 바깥에서도 불려요. 정말 숨기려면 # 을 써요.'],
    code: `class Trip {
  #items = [];

  add(item) {
    if (this.#has(item)) console.log(\`\${item}: 이미 챙겼어요\`);
    else this.#items.push(item);
  }
  #has(item) { return this.#items.includes(item); }
  get #count() { return this.#items.length; }
  summary() { return \`준비물 \${this.#count}개\`; }
  static isTrip(obj) { return #items in obj; }
}

const trip = new Trip();
trip.add('우산');
trip.add('우산');
trip.add('지도');
console.log(trip.summary());
console.log(Trip.isTrip(trip), Trip.isTrip({ items: [] }));
console.log(trip.has, Object.keys(trip));`,
    tok: [],
    see: ['private-fields', 'class', 'static', 'class-getter', 'op-in', 'closure'],
    kw: '프라이빗 메서드 private method 비공개 메서드 #메서드 숨긴 메서드 private getter 브랜드체크 brand check #x in obj 캡슐화 은닉',
    mdn: 'Web/JavaScript/Reference/Classes/Private_elements#private_methods',
  },
  {
    id: 'class-expression', name: '클래스 표현식', ko: '변수에 담는 클래스', cat: 'class', lv: 3, kind: 'syntax',
    easy: '클래스를 값처럼 만들어서 변수에 담거나 함수에서 돌려줄 수 있어요. const Trip = class { } 처럼 써요.',
    pro: 'class 를 식 자리에 쓰면 클래스 표현식이에요. 이름을 생략할 수 있고, 붙인 이름은 클래스 안에서만 보여서 자기를 가리킬 때 써요. 이름이 없으면 담은 변수의 이름을 name 으로 물려받아요. 선언처럼 본문은 엄격 모드이고, 담은 변수가 만들어지기 전에는 쓸 수 없어요. 함수가 부를 때마다 새 클래스를 돌려주게 하면, 설정이 다른 클래스를 찍어 내거나 믹스인을 만들 수 있어요.',
    tips: ['줄 맨 앞에 class 를 쓰면 선언으로 읽혀서 이름이 꼭 있어야 해요. 식으로 쓰려면 변수에 담거나 괄호로 감싸요.', '함수가 부를 때마다 만든 클래스는 모두 다른 클래스라서, instanceof 로 견주면 서로 아니라고 나와요.', "new class { city = '서울'; }() 처럼 쓰면 이름 없는 클래스로 객체를 하나만 바로 만들어요."],
    code: `const Trip = class {
  constructor(city) {
    this.city = city;
  }
};
console.log(new Trip('제주').city, Trip.name);

const Weather = class Forecast {
  static make() { return new Forecast(); }
};
console.log(Weather.name, Weather.make() instanceof Weather);
console.log(typeof Forecast);

function withUnit(unit) {
  return class {
    constructor(value) {
      this.text = \`\${value}\${unit}\`;
    }
  };
}
const Temp = withUnit('도');
const Cost = withUnit('원');
console.log(new Temp(18).text, new Cost(120000).text);`,
    tok: [],
    see: ['class', 'function-expression', 'mixin', 'new', 'static', 'higher-order'],
    kw: '클래스 표현식 class expression 클래스 식 익명 클래스 이름 없는 클래스 클래스 팩토리 클래스를 돌려주는 함수 변수에 클래스',
    mdn: 'Web/JavaScript/Reference/Operators/class',
  },
  {
    id: 'mixin', name: '믹스인', ko: '여러 기능 섞어 넣기', cat: 'class', lv: 3, kind: 'idea',
    easy: '여러 클래스가 같이 쓸 기능을 따로 만들어 두고, 필요한 클래스에 섞어 넣는 방법이에요. 클래스는 부모를 하나만 둘 수 있어서, 기능을 여러 갈래로 나눠 붙일 때 써요.',
    pro: '흔한 꼴은 부모 클래스를 받아서, 그 클래스를 물려받은 새 클래스를 돌려주는 함수예요. extends A(B(Base)) 처럼 겹쳐 쓰면 프로토타입 체인에 차례로 끼어서 super 와 instanceof Base 가 그대로 돼요. Object.assign(Class.prototype, 객체) 로 메서드만 복사하는 꼴도 있지만, getter 는 그때의 값으로 복사되고, 복사한 메서드 안의 super 는 부모 클래스를 가리키지 않아요. 같은 이름의 메서드는 나중에 섞은 것이 이겨요.',
    tips: ["note instanceof canPrint 는 화살표 함수라 TypeError 가 나요. 기능이 있는지는 'print' in note 로 봐요.", '믹스인 안에 constructor 를 쓰면 받은 인수를 super(...args) 로 꼭 넘겨요.', '섞는 기능이 많아지면 메서드가 어디서 왔는지 찾기 어려워요. 두세 개까지만 섞거나, 객체를 속성으로 담아 써요.'],
    code: `const canPrint = (Base) => class extends Base {
  print() { console.log(\`[\${this.title}]\`); }
};
const canCount = (Base) => class extends Base {
  count = 0;
  add(item) {
    this.count += 1;
    console.log(\`\${item} 챙김, 모두 \${this.count}개\`);
  }
};

class Note {
  title = '제주 여행';
}
class TripNote extends canPrint(canCount(Note)) {}

const note = new TripNote();
note.print();
note.add('우산');
note.add('지도');
console.log(note instanceof Note, Object.keys(note));`,
    tok: [],
    see: ['extends', 'class-expression', 'super', 'object-assign', 'prototype', 'class', 'idea-composition'],
    kw: '믹스인 mixin 믹스 인 다중 상속 기능 섞기 여러 부모 클래스 합성 trait 트레이트 Object.assign prototype 상속 대신',
    mdn: 'Web/JavaScript/Reference/Classes/extends#mix-ins',
  },
  {
    id: 'new-target', name: 'new.target', ko: 'new 로 불렸는지 알기', cat: 'class', lv: 3, kind: 'syntax',
    easy: 'new.target 은 함수가 new 로 불렸는지 알려 줘요. new 로 부르면 그 함수나 클래스가 들어 있고, 그냥 부르면 undefined 예요.',
    pro: 'new.target 은 함수와 클래스 본문 안에서만 쓸 수 있고, new 로 불린 함수나 클래스를 가리켜요. 그냥 부르면 undefined 라서, 옛 생성자 함수가 new 를 빼먹은 부르기를 알아채고 바로잡을 때 써요. 클래스의 constructor 에서는 super() 로 이어 불려도, 처음 new 로 부른 자식 클래스가 들어 있어요. 그래서 new.target === 부모 일 때 오류를 던지면, 바로 만들 수 없는 추상 클래스를 흉내 낼 수 있어요. 화살표 함수는 감싼 함수의 것을 봐요.',
    tips: ['클래스는 new 없이 부르면 그 자리에서 TypeError 라서, constructor 안의 new.target 이 undefined 일 일은 없어요.', 'JS 에는 abstract 문법이 없어요. 자식이 꼭 만들어야 할 메서드는 부모 쪽에서 오류를 던지게 해 둬요.', '함수 밖 맨 바깥에서 new.target 을 쓰면 SyntaxError 예요.'],
    code: `function Trip(city) {
  if (!new.target) return new Trip(city);
  this.city = city;
}
console.log(new Trip('부산').city, Trip('제주').city);

class Report {
  constructor() {
    if (new.target === Report) {
      throw new TypeError('Report 는 물려받아서 써요');
    }
    console.log(\`\${new.target.name} 를 만들어요\`);
  }
}
class WeatherReport extends Report {}

console.log(new WeatherReport() instanceof Report);
try {
  new Report();
} catch (e) {
  console.log(e.name, e.message);
}

function show() { return new.target; }
console.log(show());`,
    tok: [],
    see: ['new', 'class', 'constructor', 'extends', 'op-instanceof', 'reflect'],
    kw: '뉴 타겟 new.target new 로 불렀는지 추상 클래스 abstract class 생성자 확인 new 빼먹음 생성자 함수 보호',
    mdn: 'Web/JavaScript/Reference/Operators/new.target',
  },
  // ─── 모듈 (module-namespace 는 data: 주소로 실제로 돌려요) ───
  {
    id: 'module-namespace', name: 'import * as', ko: '모듈을 객체 하나로 받기', cat: 'module', lv: 3, kind: 'syntax', module: true, html: '',
    easy: 'import * as 이름 from 꼴로 쓰면, 그 모듈이 내보낸 것을 모두 객체 하나에 담아 받아요. weather.temp 처럼 점을 찍어 꺼내 써요.',
    pro: '이렇게 받은 객체를 모듈 이름공간 객체(module namespace object)라고 해요. 이름 붙여 내보낸 것은 같은 이름의 속성으로, 기본으로 내보낸 것은 default 속성으로 들어 있고, 키는 글자 차례로 정렬돼요. 속성은 내보낸 변수와 이어져 있어서 모듈 안에서 값이 바뀌면 같이 바뀌지만, 구조 분해로 꺼낸 값은 그때의 값을 복사한 것이라 그대로예요. 속성을 바꾸거나 더할 수 없어서 대입하면 TypeError 이고, 프로토타입도 없어요. import() 가 주는 것도 같은 객체예요.',
    tips: ['weather.temp = 0 처럼 속성에 넣으면 TypeError 예요. 값은 그 모듈이 내보낸 함수로 바꿔요.', '구조 분해한 값은 따라 바뀌지 않아요. 바뀌는 값은 weather.temp 처럼 쓸 때마다 꺼내 읽어요.', '번들러는 weather.temp 처럼 점으로 꺼낸 것만 남길 수 있지만, weather[key] 처럼 이름을 글자로 만들어 꺼내면 모두 남겨요.'],
    code: `// 연습용으로, 파일 대신 data: 주소에 모듈을 담아 import() 로 받아요.
// import * as weather from 으로 받는 것과 같은 객체가 나와요
const code = \`
  export let temp = 18;
  export const warmUp = () => { temp += 3; };
  export default '제주';
\`;
const url = \`data:text/javascript,\${encodeURIComponent(code)}\`;
const weather = await import(url);

console.log(weather.default, weather.temp);
weather.warmUp();
console.log(weather.temp);

const { temp } = weather;
weather.warmUp();
console.log(temp, weather.temp);
console.log(Object.keys(weather));

try {
  weather.temp = 0;
} catch (e) {
  console.log(e.name);
}`,
    tok: [],
    see: ['import', 'export', 'export-default', 'import-dynamic', 'export-from', 'module-cycles'],
    kw: '이름공간 네임스페이스 namespace 모듈 객체 module namespace object import star 별표 임포트 모두 가져오기 한꺼번에 가져오기',
    mdn: 'Web/JavaScript/Reference/Statements/import#namespace_import',
  },
  {
    id: 'module-cycles', name: '모듈 순환 참조', ko: '서로 가져올 때 실행 차례', cat: 'module', lv: 3, kind: 'idea', norun: true,
    easy: '두 모듈이 서로를 가져오면 고리가 생겨요. 이때는 한쪽이 다른 쪽보다 먼저 실행되어서, 아직 만들어지지 않은 값을 읽다가 오류가 날 수 있어요.',
    pro: '브라우저는 import 를 따라 깊이 먼저 내려가서, 더 갈 곳이 없거나 지금 거쳐 가는 중인 모듈을 만나면 거기서부터 거꾸로 올라오며 모듈마다 한 번씩 실행해요. 그래서 main 이 trip 을, trip 이 weather 를, weather 가 다시 trip 을 가져오면, 실행이 덜 끝난 trip 을 두고 weather 가 먼저 실행돼요. 이때 trip 의 let, const, class 는 아직 일시적 사각지대라 읽으면 ReferenceError 예요. function 선언은 미리 만들어져 있어 부를 수는 있지만, 안에서 아직 없는 값을 읽으면 똑같이 오류가 나요. 함수 안처럼 나중에 읽는 곳은 괜찮아요.',
    tips: ['둘이 함께 쓰는 값은 세 번째 모듈로 옮기면 고리가 끊겨요.', '가져온 값을 맨 바깥에서 바로 쓰지 말고 함수 안에서 쓰면, 부를 때쯤엔 값이 준비돼 있어요.', 'class B extends A 처럼 맨 바깥에서 바로 쓰는 코드가 고리 안에 있으면 ReferenceError 가 나기 쉬워요. import 차례를 바꾸기보다 고리를 끊어요.'],
    code: `// main.js
import { city } from './trip.js';
console.log('main 실행', city);

// trip.js
import { sky } from './weather.js';
console.log('trip 실행', sky);
export const city = '제주';
export function label() {
  return \`\${city} 여행\`;
}

// weather.js
import { city, label } from './trip.js';
console.log('weather 실행', typeof label);
try {
  console.log(city);
} catch (e) {
  console.log(e.name);
}
export const sky = '맑음';`,
    tok: [],
    see: ['import', 'export', 'tdz', 'hoisting', 'module-namespace', 'import-dynamic'],
    kw: '순환 참조 순환 의존 circular dependency circular import cyclic import 서로 가져오기 모듈 고리 실행 순서 Cannot access before initialization 초기화 전 접근',
    mdn: 'Web/JavaScript/Guide/Modules/Module_graph#cyclic_imports',
  },
] satisfies JsEntry[]

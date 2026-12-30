// 연산자 하나씩 깊게: 헷갈리는 값을 넣은 결과와, 먼저 묶이는 차례 때문에 틀리는 곳
import type { JsEntry } from '../../types'

export default [
  // ─── 있을 때만, 계산하기 ───
  {
    id: 'op-optional-call', name: 'fn?.() · list?.[0]', ko: '있을 때만 부르고 꺼내기', cat: 'op', lv: 2, kind: 'syntax', since: 2020, tok: ['?.'],
    easy: '함수나 배열이 있을 때만 부르거나 꺼내고, 없으면 오류 대신 undefined 를 줘요. 넘겨받을 수도 안 받을 수도 있는 콜백을 onDone?.() 처럼 부를 때 써요.',
    pro: '?. 뒤에 바로 괄호나 대괄호를 이어 적어요. fn?.() 는 fn 이 null 이나 undefined 일 때만 멈춰요. 값이 있는데 함수가 아니면 그대로 TypeError 가 나요. 멈추면 괄호 안의 식도 계산하지 않아요. obj.fn?.() 는 fn 이 없는 것만 막으니, obj 까지 없을 수 있으면 obj?.fn?.() 로 적어요. 점을 빼고 물음표만 적으면 삼항 연산자로 읽혀서 SyntaxError 예요. new 로 만들 때는 쓸 수 없어요.',
    tips: [
      '속성 이름을 잘못 적어도 조용히 지나가요. 꼭 있어야 하는 함수에 붙이면 왜 아무 일도 안 일어나는지 찾기 어려워요.',
      '브라우저마다 있기도 없기도 한 기능에 좋아요. navigator.vibrate?.(100) 은 진동이 없는 곳에서 그냥 넘어가요.',
      'list?.[0] 은 목록이 없을 때를 막는 거예요. 빈 배열이면 ?. 없이도 undefined 예요.',
    ],
    code: `const trip = { city: '제주', spots: ['바다', '오름'] };
console.log([trip.spots?.[0], trip.foods?.[0]]);

function pack(item, onDone) {
  onDone?.(item);
}
pack('우산', (item) => console.log(item, '챙겼어요'));
pack('지도');

let count = 0;
trip.show?.(count++);
console.log(count);

try {
  trip.city?.();
} catch (e) {
  console.log(e.name);
}`,
    see: ['op-optional-chaining', 'op-nullish', 'callback', 'vs-and-optional', 'msg-not-function', 'property-access'],
    kw: '옵셔널호출 콜백있으면 함수있으면실행 있을때만실행 optional call 안전하게부르기',
    mdn: 'Web/JavaScript/Reference/Operators/Optional_chaining',
  },
  {
    id: 'op-remainder', name: 'x % y', ko: '나누고 남은 수', cat: 'op', lv: 2, kind: 'syntax', tok: ['%', '%='],
    easy: '앞의 수를 뒤의 수로 나누고 남은 수예요. 짝수인지 보거나, 몇 번마다 한 번씩 할 일을 정하거나, 끝까지 가면 처음으로 돌아가게 할 때 써요.',
    pro: '결과의 부호는 앞의 수를 따라서 -7 % 3 은 2 가 아니라 -1 이에요. 파이썬은 2 를 주니 옮길 때 조심해요. 소수에도 쓸 수 있지만 0.3 % 0.1 이 0 이 아니라 0.09999999999999998 이 되는 것처럼 오차가 생겨요. 0 으로 나누면 오류 대신 NaN 이에요. 문자열은 숫자로 바꿔 계산하고, null 은 0, undefined 는 NaN 으로 쳐요. 곱하기와 같은 차례라 더하기보다 먼저 묶여요.',
    tips: [
      '음수가 올 수 있으면 홀수인지를 n % 2 === 1 로 보지 않아요. -3 % 2 는 -1 이라 틀려요. n % 2 !== 0 으로 봐요.',
      '한 칸 앞으로 되돌릴 때는 (i - 1 + n) % n 으로 적어요. n 을 안 더하면 0 에서 -1 이 돼요.',
      'CSS 의 % 는 비율이지만 여기서는 나머지예요. 30퍼센트는 price * 0.3 으로 계산해요.',
    ],
    code: `const days = [6, 7, 8, 9];
console.log(days.map((n) => n % 3));

console.log(-7 % 3, 7 % -3, 5.5 % 2, 5 % 0);
console.log('10' % 3, null % 3, undefined % 3);
console.log(10 + 7 % 3, (10 + 7) % 3);
console.log(-3 % 2 === 1, -3 % 2 !== 0);

const cities = ['서울', '부산', '제주'];
const before = (i) => (i - 1 + 3) % 3;
console.log(cities[before(0)], cities[before(2)]);`,
    see: ['op-arithmetic', 'make-fizzbuzz', 'math-trunc', 'op-precedence', 'css:fn-mod', 'css:unit-percent', 'make-ring-buffer', 'msg-bigint-zero'],
    kw: '나머지 모듈로 mod modulo 짝수 홀수 퍼센트기호 배수 번갈아 %=',
    mdn: 'Web/JavaScript/Reference/Operators/Remainder',
  },
  {
    id: 'op-power', name: 'x ** y', ko: '여러 번 곱하기', cat: 'op', lv: 2, kind: 'syntax', tok: ['**', '**='],
    easy: '앞의 수를 뒤의 수만큼 거듭 곱해요. 10 ** 3 은 10 을 세 번 곱한 1000 이에요. 넓이를 구하는 제곱이나 자릿수를 다룰 때 짧게 적을 수 있어요.',
    pro: '곱하기보다 먼저 묶이고, 이어 적으면 오른쪽부터 계산해요. 그래서 2 ** 3 ** 2 는 8 의 제곱이 아니라 2 ** 9 인 512 예요. 뒤가 0.5 면 제곱근, 음수면 분수가 돼서 10 ** -2 는 0.01 이에요. 무엇이든 0 제곱은 1 이라 NaN ** 0 도 1 이에요. -2 ** 2 는 어느 쪽이 먼저인지 헷갈려서 JS 가 SyntaxError 로 막아요. BigInt 끼리도 되지만 뒤가 음수면 RangeError 예요.',
    tips: [
      '^ 로 적으면 거듭제곱이 아니라 비트 계산이라 10 ^ 2 가 8 이 돼요. 오류가 없어서 늦게 알아채요.',
      '음수를 제곱할 때는 (-2) ** 2 처럼 괄호로 감싸요. 변수에 담긴 음수는 n ** 2 로 괜찮아요.',
      '2 ** 53 보다 큰 정수는 끝자리가 틀릴 수 있어요. 정확해야 하면 2n ** 64n 처럼 BigInt 로 계산해요.',
    ],
    code: `const digits = [0, 1, 2, 3];
console.log(digits.map((n) => 10 ** n));

console.log(2 * 3 ** 2, (2 * 3) ** 2);
console.log(2 ** 3 ** 2, (2 ** 3) ** 2);
console.log(9 ** 0.5, 10 ** -2, (-9) ** 0.5);
console.log('3' ** 2, null ** 2, NaN ** 0);
console.log(10 ** 2, 10 ^ 2);

let side = 5;
side **= 2;
console.log(side, 2n ** 64n);`,
    see: ['math-pow', 'op-arithmetic', 'op-precedence', 'op-bit-xor', 'bigint', 'css:fn-pow'],
    kw: '제곱 세제곱 거듭제곱 지수 n제곱 별두개 제곱근 power **=',
    mdn: 'Web/JavaScript/Reference/Operators/Exponentiation',
  },
  // ─── 참과 거짓, 견주기 ───
  {
    id: 'op-not', name: '!x · !!x', ko: '참과 거짓 뒤집기', cat: 'op', lv: 2, kind: 'syntax', tok: ['!'],
    easy: '참이면 거짓으로, 거짓이면 참으로 뒤집어요. 두 번 붙인 !! 는 뒤집은 것을 또 뒤집어서, 어떤 값이든 참이나 거짓 하나로 바꿔 줘요.',
    pro: "참 같은 값인지 보고 그 반대를 돌려줘서, 결과는 늘 true 나 false 예요. 0, 빈 글자, null, undefined, NaN 에 붙이면 true 이고, 글자 '0' 과 빈 배열에 붙이면 false 예요. 견주는 연산자보다 먼저 묶여서 !a === b 는 (!a) === b 로 읽혀요. !x in obj 도 ! 가 먼저라 뜻대로 안 돼요. 전체를 뒤집으려면 !(x in obj) 처럼 감싸요. !(a && b) 는 !a || !b 와 같아요.",
    tips: [
      '배열이 비었는지 !list 로 보면 늘 거짓이에요. !list.length 나 list.length === 0 으로 봐요.',
      '‘아니다’ 가 겹치면 읽기 어려워요. !isNotReady 대신 이름을 isReady 로 지어요.',
      '앞에 !! 를 붙이는 대신 Boolean(x) 로 적어도 똑같아요. filter(Boolean) 처럼 함수로 넘길 때는 이쪽이 편해요.',
    ],
    code: `const values = [0, '', null, '0', []];
console.log(values.map((v) => !v));
console.log(values.map((v) => !!v));

const trip = { city: '제주' };
console.log(!trip.hotel, !trip.city);

const temp = 5;
console.log(!temp === 0, !(temp === 0));

const list = [];
console.log(!list, !list.length);`,
    see: ['op-logical', 'truthy-falsy', 'boolean', 'op-unary', 'op-precedence', 'why-empty-array-true'],
    kw: '느낌표 부정 아니다 not 반대로 !! 느낌표두개 불리언으로',
    mdn: 'Web/JavaScript/Reference/Operators/Logical_NOT',
  },
  {
    id: 'op-not-equal', name: 'x !== y', ko: '서로 다른지 보기', cat: 'op', lv: 2, kind: 'syntax', tok: ['!==', '!='],
    easy: "두 값이 다르면 true, 같으면 false 예요. 종류까지 견줘서 18 과 '18' 도 다르다고 봐요. 목록에서 하나만 빼거나 빈 입력을 거를 때 많이 써요.",
    pro: '!(a === b) 와 똑같아요. 등호가 하나 적은 != 는 종류를 바꿔서 견주니, 0 과 빈 글자를 같다고 보는 것처럼 엉뚱한 답이 나와요. value != null 만은 null 과 undefined 를 한 번에 거르려고 일부러 쓰기도 해요. NaN !== NaN 은 true 라서, 자기와 다른 값은 NaN 뿐이에요. 배열과 객체는 내용이 같아도 따로 만들었으면 다르다고 나와요.',
    tips: [
      '서울도 부산도 아닌 곳은 && 로 이어요. || 로 이으면 어떤 도시든 둘 가운데 하나와는 다르니 늘 참이에요.',
      '!a === b 와 a !== b 는 달라요. 앞의 것은 a 를 참과 거짓으로 뒤집은 뒤 견줘요.',
      "빈 입력을 거르려면 text.trim() !== '' 로 봐요. 빈칸만 친 글은 빈 글자와 달라서 그냥 통과해요.",
    ],
    code: `const cities = ['서울', '부산', '제주'];
console.log(cities.filter((c) => c !== '부산'));

console.log(18 !== 18, 18 !== '18', 18 != '18');
console.log(0 !== '', 0 != '');
console.log(null !== undefined, null != undefined);
console.log(NaN !== NaN, [1] !== [1]);

const city = '서울';
console.log(city !== '서울' || city !== '부산');
console.log(city !== '서울' && city !== '부산');`,
    see: ['op-equality', 'op-strict-equal', 'vs-equality', 'op-not', 'op-and', 'number-is-nan'],
    kw: '같지않다 다르다 다르면 아니면 not equal != 느낌표등호',
    mdn: 'Web/JavaScript/Reference/Operators/Strict_inequality',
  },
  {
    id: 'op-and', name: 'x && y', ko: '둘 다 참일 때', cat: 'op', lv: 2, kind: 'syntax', tok: ['&&'],
    easy: '왼쪽이 참일 때만 오른쪽까지 봐요. 조건 둘이 모두 맞아야 할 때 쓰고, 앞의 값이 있을 때만 뒤의 일을 하게 할 때도 써요.',
    pro: '왼쪽이 거짓 같은 값이면 그 값을 그대로 돌려주고 오른쪽은 계산하지 않아요. 아니면 오른쪽 값을 돌려줘요. 그래서 결과가 늘 true 나 false 인 것은 아니에요. NaN && 18 은 false 가 아니라 NaN 이에요. 여러 개를 이으면 처음 나온 거짓 같은 값이나 맨 마지막 값이 나와요. || 보다 먼저 묶여서 a || b && c 는 a || (b && c) 예요. 하나만 적은 & 는 비트 계산이라 오른쪽도 늘 계산해요.',
    tips: [
      "화면에 넣을 글을 count && '남음' 으로 적으면 count 가 0 일 때 0 이 찍혀요. count > 0 인지로 바꿔 물어요.",
      'low < temp < high 는 뜻대로 안 돼요. 앞에서 나온 true 나 false 를 1 이나 0 으로 바꿔 high 와 견줘요. 둘로 나눠 && 로 이어요.',
      '앞이 있는지 보고 꺼내는 user && user.name 은 user?.name 이 더 짧아요.',
    ],
    code: `const rains = [70, 0, null];
console.log(rains.map((r) => r && '우산'));

console.log('맑음' && 18, NaN && 18, true && false);

const temp = 25;
console.log(10 < temp < 20);
console.log(temp > 10 && temp < 20);

let calls = 0;
const call = () => ++calls;
console.log(false && call(), true && call(), calls);`,
    see: ['op-logical', 'op-or', 'truthy-falsy', 'vs-and-optional', 'op-optional-chaining', 'if'],
    kw: '그리고 둘다 모두만족 앤드 and 조건두개 단락평가 앰퍼샌드두개',
    mdn: 'Web/JavaScript/Reference/Operators/Logical_AND',
  },
  {
    id: 'op-or', name: 'x || y', ko: '하나라도 참일 때', cat: 'op', lv: 2, kind: 'syntax', tok: ['||'],
    easy: '왼쪽이 참이면 왼쪽을, 아니면 오른쪽을 써요. 조건 가운데 하나만 맞아도 될 때 쓰고, 비어 있는 이름 대신 ‘손님’ 을 넣는 것처럼 대신 쓸 값을 정할 때도 써요.',
    pro: '왼쪽이 참 같은 값이면 그 값을 그대로 돌려주고 오른쪽은 계산하지 않아요. 여러 개를 이으면 처음 나온 참 같은 값이 나오고, 하나도 없으면 맨 마지막 값이 나와요. 0, 빈 글자, false, NaN 도 비었다고 보고 넘기니, 0 이 뜻 있는 값이면 ?? 를 써요. && 보다 나중에 묶이고, ?? 와는 괄호 없이 섞을 수 없어요. 하나만 적은 | 는 비트 계산이라 글자 둘을 이으면 0 이 돼요.',
    tips: [
      "‘서울이거나 부산’ 을 city === '서울' || '부산' 으로 적으면 어떤 도시든 참이에요. 양쪽에 city === 를 다 적어요.",
      '견줄 것이 셋을 넘으면 cities.includes(city) 처럼 배열에 넣고 물어보는 편이 짧아요.',
      '함수에서 days || 3 으로 기본값을 주면 0 을 넘겨도 3 이 돼요. 매개변수에 days = 3 으로 적어요.',
    ],
    code: `const names = ['봄', '', null];
console.log(names.map((n) => n || '손님'));

console.log(0 || 20, 0 ?? 20);
console.log([null || 0 || '']);

const city = '제주';
console.log(city === '서울' || '부산');
console.log(city === '서울' || city === '부산');
console.log(['서울', '부산'].includes(city));

console.log('비' || '눈', '비' | '눈');`,
    see: ['op-logical', 'op-and', 'op-nullish', 'vs-nullish-or', 'why-or-zero', 'msg-nullish-mix'],
    kw: '또는 둘중하나 하나라도 오어 or 기본값 대신쓸값 세로줄두개',
    mdn: 'Web/JavaScript/Reference/Operators/Logical_OR',
  },
  {
    id: 'op-strict-equal', name: 'x === y', ko: '종류까지 같은지 보기', cat: 'op', lv: 2, kind: 'syntax', tok: ['==='],
    easy: "값과 종류가 모두 같을 때만 true 예요. 숫자 18 과 글자 '18' 은 다르다고 봐요. 값을 견줄 때는 == 말고 늘 이것을 써요.",
    pro: '종류가 다르면 더 보지 않고 false 예요. 0 === -0 은 true 이고, NaN 은 자기와도 같지 않아요. 객체, 배열, 함수는 내용이 아니라 같은 것 하나를 가리키는지 봐요. 왼쪽부터 묶여서 3 === 3 === 3 은 true === 3 이 되어 false 예요. switch 의 case 와 indexOf() 도 이 규칙이라 NaN 을 못 찾고, includes() 는 찾아요.',
    tips: [
      '입력 칸의 value 와 localStorage 에서 꺼낸 값은 문자열이에요. 숫자와 견주면 늘 false 이니 Number() 로 바꿔요.',
      '세 값이 같은지는 a === b && b === c 로 나눠 적어요.',
      '눈에는 같은 글인데 false 면 앞뒤 빈칸이나 풀어 쓴 한글을 의심해요. trim() 과 normalize() 로 맞춰요.',
    ],
    code: `const temps = [18, '18', null];
console.log(temps.map((t) => t === 18));

console.log(0 === -0, NaN === NaN, null === undefined);
console.log('' === 0, '' == 0);
console.log(3 === 3 === 3);

const a = { city: '제주' };
const b = a;
console.log(a === b, a === { city: '제주' });

console.log([NaN].includes(NaN), [NaN].indexOf(NaN));`,
    see: ['op-equality', 'vs-equality', 'op-not-equal', 'object-reference', 'object-is', 'why-nan-compare'],
    kw: '등호세개 이퀄세개 엄격비교 일치연산자 strict equal 같은지',
    mdn: 'Web/JavaScript/Reference/Operators/Strict_equality',
  },
  {
    id: 'op-plus-assign', name: 'x += y · x -= y', ko: '더하거나 빼서 넣기', cat: 'op', lv: 2, kind: 'syntax', tok: ['+=', '-='],
    easy: '지금 값에 더하거나 빼서, 그 결과를 같은 변수에 다시 넣어요. 경비를 하나씩 더해 합계를 내거나 남은 돈을 줄여 갈 때 써요.',
    pro: "total += 500 은 total = total + 500 과 같고, 식의 값은 새로 넣은 값이에요. += 는 한쪽이 문자열이면 이어 붙이고, -= 는 숫자로 바꿔 계산해요. 그래서 글자 '5' 에 1 을 더하면 '51', 빼면 4 예요. 오른쪽을 모두 계산한 뒤에 합쳐서 n *= 2 + 3 은 n * (2 + 3) 이에요. 배열에 += 를 쓰면 문자열이 돼 버려요. const 변수에는 쓸 수 없어요.",
    tips: [
      '합계 변수는 let total = 0 처럼 0 을 넣고 시작해요. 비워 두면 첫 더하기부터 NaN 이에요.',
      '입력 칸의 값은 Number() 로 바꿔서 더해요. 안 바꾸면 500 과 1500 이 5001500 처럼 글자로 이어져요.',
      '두 기호를 거꾸로 적으면 오류 없이 값이 통째로 바뀌어요. 뒤로 간 + 가 숫자의 부호로 읽혀서, 더하지 않고 새로 넣어요.',
    ],
    code: `let budget = 100000;
console.log(budget -= 35000);
console.log(budget += 5000);

let total = 0;
for (const cost of [1500, 8000, 500]) {
  total += cost;
}
console.log(total);

let a = '5';
let b = '5';
a += 1;
b -= 1;
console.log([a, b]);

let n = 10;
n *= 2 + 3;
console.log(n);

let sum;
sum += 1;
console.log(sum);`,
    see: ['op-assign', 'op-increment', 'op-string-concat', 'why-plus-string', 'op-logical-assign', 'array-reduce'],
    kw: '누적 합계 합계구하기 복합대입 더하기등호 빼기등호',
    mdn: 'Web/JavaScript/Reference/Operators/Addition_assignment',
  },
  // ─── 비트로 계산하기 ───
  {
    id: 'op-bit-and', name: 'x & y', ko: '둘 다 1인 자리', cat: 'op', lv: 3, kind: 'syntax', tok: ['&', '&='],
    easy: '두 수를 0 과 1 로 풀어 놓고, 둘 다 1 인 자리만 1 로 남겨요. 켜고 끄는 표시 여러 개를 수 하나에 담았을 때, 그 가운데 하나가 켜져 있는지 볼 때 써요.',
    pro: '두 수를 32비트 정수로 바꿔서 자리마다 견줘요. 볼 자리만 1 인 수를 마스크라고 하고, 결과가 0 이 아니면 그 자리가 켜진 거예요. 1 과 견주면 맨 끝자리만 남아서, 홀수면 1 이고 짝수면 0 이에요. === 보다 나중에 묶이니 (flags & 4) === 4 처럼 꼭 감싸요. && 와 달리 오른쪽도 늘 계산하고 숫자를 돌려줘요. 소수점 아래는 버려지고, 숫자와 BigInt 는 섞을 수 없어요.',
    tips: [
      '&& 에서 하나를 빠뜨려 & 가 돼도 오류가 없어요. 2 && 1 은 참인데, 하나만 적으면 0 이라 거짓이에요.',
      '앞에 0b 를 붙이면 2진수로 적을 수 있고, toString(2) 로 찍으면 자리가 보여요.',
      '표시가 몇 개 안 되면 { wifi: true } 같은 객체가 읽기 쉬워요. 비트는 많은 표시를 작게 담을 때 써요.',
    ],
    code: `console.log((0b1101 & 0b1011).toString(2));
console.log([1, 2, 3, 4].map((n) => n & 1));

const WIFI = 1;
const PARKING = 2;
const POOL = 4;

const hotel = WIFI | POOL;
console.log((hotel & POOL) !== 0, (hotel & PARKING) !== 0);
console.log(hotel & POOL === POOL, (hotel & POOL) === POOL);

console.log(2 && 1, 2 & 1);
console.log(5.9 & 7, '6' & 3, NaN & 1);`,
    see: ['op-bitwise', 'op-bit-or', 'op-bit-not', 'op-and', 'op-precedence', 'to-string-radix'],
    kw: '비트앤드 비트마스크 마스크 플래그확인 홀수짝수 & 권한확인 &=',
    mdn: 'Web/JavaScript/Reference/Operators/Bitwise_AND',
  },
  {
    id: 'op-bit-or', name: 'x | y', ko: '하나라도 1인 자리', cat: 'op', lv: 3, kind: 'syntax', tok: ['|', '|='],
    easy: '두 수를 0 과 1 로 풀어 놓고, 둘 가운데 하나라도 1 인 자리를 1 로 만들어요. 켜고 끄는 표시 여러 개를 수 하나에 모아 담을 때 써요.',
    pro: '고른 자리만 켜고 나머지는 그대로 둬요. 이미 켜져 있으면 값이 안 변해서, 더하기와 달리 두 번 해도 괜찮아요. 32비트 정수로 바꿔 계산해서 x | 0 이 소수점 아래를 버리는 요령으로 쓰여요. 하지만 2 ** 31 부터는 엉뚱한 수가 되고 NaN 은 조용히 0 이 돼요. & 와 ^ 보다 나중에, && 보다 먼저 묶여요. createTreeWalker() 처럼 옵션을 | 로 이어 받는 기능도 있어요.',
    tips: [
      '소수점을 버리려면 x | 0 대신 Math.trunc(x) 를 써요. 큰 수에서도 맞고 뜻이 바로 읽혀요.',
      '기본값을 주는 || 를 | 로 적어도 오류가 없어요. 넣으려던 글자 대신 0 이 들어가요.',
      '켠 표시를 끄려면 예시처럼 ~ 로 뒤집은 수와 & 를 해요. 빼기로 끄면 이미 꺼져 있을 때 값이 망가져요.',
    ],
    code: `console.log((0b1000 | 0b0011).toString(2));

const WIFI = 1;
const POOL = 4;

let hotel = 0;
hotel |= WIFI;
hotel |= POOL;
hotel |= POOL;
console.log(hotel, hotel.toString(2));

hotel &= ~WIFI;
console.log(hotel);

console.log(3.7 | 0, -3.7 | 0, NaN | 0);
console.log(3_000_000_000 | 0, Math.trunc(3_000_000_000.5));
console.log(['' | '손님', '' || '손님']);`,
    see: ['op-bitwise', 'op-bit-and', 'op-bit-not', 'op-or', 'math-trunc', 'tree-walker'],
    kw: '비트오어 플래그켜기 옵션합치기 소수점버리기 | 세로줄하나 |=',
    mdn: 'Web/JavaScript/Reference/Operators/Bitwise_OR',
  },
  {
    id: 'op-bit-xor', name: 'x ^ y', ko: '서로 다른 자리', cat: 'op', lv: 3, kind: 'syntax', tok: ['^', '^='],
    easy: '두 수를 0 과 1 로 풀어 놓고, 서로 다른 자리만 1 로 만들어요. 같은 수로 두 번 하면 처음으로 돌아와서, 표시 하나를 켰다 껐다 할 때 써요.',
    pro: '고른 자리만 뒤집고 나머지는 그대로 둬요. 같은 값끼리는 0 이 되고 0 과 하면 그대로라서, 배열의 수를 모두 이으면 짝이 없는 하나만 남아요. 32비트 정수로 바꿔 계산하고, & 보다 나중에, | 보다 먼저 묶여요. 참과 거짓에 쓰면 1 과 0 으로 바꿔서 true ^ true 는 0 이에요. 둘 가운데 하나만 참인지 볼 때는 a !== b 가 더 읽기 쉬워요.',
    tips: [
      '거듭제곱이 아니에요. 2 ^ 3 은 1 이고, 거듭제곱은 2 ** 3 이에요.',
      '변수 없이 두 값을 바꾸는 옛 요령으로도 알려졌지만, [a, b] = [b, a] 가 쉽고 글자에도 돼요.',
      '같은 수로 한 번 더 하면 그대로 풀려요. 비밀번호를 숨기는 데 쓰면 안 돼요.',
    ],
    code: `console.log((0b1100 ^ 0b0110).toString(2));

const LIGHT = 4;
let room = 1;
room ^= LIGHT;
console.log(room);
room ^= LIGHT;
console.log(room);

console.log([7, 3, 7].reduce((a, b) => a ^ b));
console.log(2 ^ 3, 2 ** 3);
console.log(5 ^ 5, 5 ^ 0, true ^ true, true !== true);`,
    see: ['op-bitwise', 'op-power', 'op-bit-not', 'op-bit-and', 'op-not-equal', 'destructuring-array'],
    kw: '배타적논리합 엑스오어 xor 캐럿 토글 켰다껐다 제곱아님 ^ ^=',
    mdn: 'Web/JavaScript/Reference/Operators/Bitwise_XOR',
  },
  {
    id: 'op-bit-not', name: '~x', ko: '0과 1 뒤집기', cat: 'op', lv: 3, kind: 'syntax', tok: ['~'],
    easy: '수를 0 과 1 로 풀어서 모든 자리를 뒤집어요. 결과는 -(x + 1) 과 같아서 ~5 는 -6 이에요. 혼자보다는 & 와 함께 표시 하나만 끌 때 많이 써요.',
    pro: "32비트 정수로 바꾼 뒤 뒤집어요. 맨 앞자리가 부호라서 부호까지 바뀌어요. 소수점 아래는 버려져서 ~~3.7 은 3 인데, 2 ** 31 부터는 틀려요. -1 을 뒤집으면 0 이라서, 옛 코드의 if (~text.indexOf('비')) 는 찾았는지 묻는 말이에요. 지금은 includes() 를 써요. NaN, null, undefined 와 숫자로 못 바꾸는 글자는 0 으로 쳐서 -1 이 돼요.",
    tips: [
      '물결표 둘로 소수점을 버리는 것은 낯선 요령이에요. Math.trunc(x) 로 적으면 큰 수에서도 맞아요.',
      '표시를 뒤집은 수와 & 를 하면 그 자리만 끄고 나머지는 그대로 둬요. 이미 꺼져 있어도 괜찮아요.',
      '! 와 달라요. !5 는 false 이고 ~5 는 -6 이에요. 참과 거짓을 뒤집을 때는 ! 를 써요.',
    ],
    code: `const nums = [5, 0, -1, 3.7];
console.log(nums.map((n) => ~n));
console.log(nums.map((n) => ~~n));

const WIFI = 1;
const hotel = 5;
console.log(hotel & ~WIFI);

const memo = '오늘은 비';
console.log(~memo.indexOf('비'), ~memo.indexOf('눈'));
console.log(memo.includes('비'), memo.includes('눈'));

console.log(~NaN, ~null, ~'비', ~~(2 ** 31));
console.log((~5 >>> 0).toString(2));`,
    see: ['op-bitwise', 'op-unary', 'op-bit-and', 'op-not', 'string-includes', 'math-trunc'],
    kw: '틸드 물결표 비트부정 ~ ~~ 물결두개 소수점버리기 2의보수',
    mdn: 'Web/JavaScript/Reference/Operators/Bitwise_NOT',
  },
  {
    id: 'op-shift', name: 'x << n · x >> n · x >>> n', ko: '비트 자리 옮기기', cat: 'op', lv: 3, kind: 'syntax', tok: ['<<', '>>', '>>>', '<<=', '>>=', '>>>='],
    easy: '수를 0 과 1 로 풀어서 왼쪽이나 오른쪽으로 몇 칸 옮겨요. 왼쪽으로 한 칸은 두 배, 오른쪽으로 한 칸은 절반이 돼요. 색 하나를 빨강, 초록, 파랑으로 나눌 때 써요.',
    pro: '<< 는 오른쪽에 0 을 채워요. >> 는 부호를 지켜서 -8 >> 1 이 -4 이고, >>> 는 왼쪽에 0 을 채워 결과가 늘 0 이상이에요. 절반이 딱 떨어지지 않으면 >> 는 작은 쪽으로 내려서 -5 >> 1 이 -3 이에요. 옮길 칸은 32 로 나눈 나머지만 써서 1 << 32 는 0 이 아니라 1 이에요. 더하기보다 나중에 묶여서 1 << 2 + 1 은 8 이에요. BigInt 에는 >>> 를 쓸 수 없어요.',
    tips: [
      '1 << 31 은 음수가 돼요. 큰 수를 구할 때는 << 말고 ** 를 써요.',
      '두 배나 절반만 필요하면 n * 2 와 Math.floor(n / 2) 로 적어요. 읽기 쉽고 큰 수에서도 맞아요.',
      '표시를 1, 2, 4, 8 로 적는 대신 1 << 0, 1 << 1, 1 << 2 로 적으면 몇째 자리인지 보여요.',
    ],
    code: `console.log((0b0011 << 2).toString(2));
console.log(5 << 1, 5 >> 1, -5 >> 1, -5 >>> 1);
console.log(-1 >>> 0, 1 << 31, 1 << 32);
console.log(1 << 2 + 1, (1 << 2) + 1);

const color = 0x3451c6;
const red = color >> 16;
const green = (color >> 8) & 255;
const blue = color & 255;
console.log(red, green, blue);`,
    see: ['op-bitwise', 'op-bit-and', 'op-power', 'to-string-radix', 'bigint', 'css:val-hex'],
    kw: '시프트 쉬프트 비트이동 << >> >>> 색나누기 rgb분리 부호없이 <<= >>= >>>=',
    mdn: 'Web/JavaScript/Reference/Operators/Left_shift',
  },
  // ─── 묶기와 확인하기 ───
  {
    id: 'op-group', name: '( )', ko: '먼저 계산할 부분 묶기', cat: 'op', lv: 2, kind: 'syntax', tok: [],
    easy: '괄호로 감싼 부분을 가장 먼저 계산해요. 기온 둘의 평균은 (18 + 22) / 2 로 적어야 맞아요. 꼭 필요하지 않아도, 섞인 식을 읽기 쉽게 하려고 감싸기도 해요.',
    pro: '묶는 차례만 바꾸고 값은 그대로 내줘요. 함수를 부르는 괄호나 if 뒤의 괄호와는 하는 일이 달라요. 줄이나 화살표 바로 뒤의 { 는 블록으로 읽히는데, 괄호로 감싸면 객체로 읽혀요. 그래서 객체를 돌려주는 화살표 함수는 () => ({ city }) 로 적어요. 만들어 둔 변수에 구조 분해로 넣을 때도 ({ city } = trip) 처럼 감싸요. 안이 빈 괄호는 값이 없어서 SyntaxError 예요.',
    tips: [
      '글자에 계산한 값을 이을 때는 계산을 괄호로 감싸요. 안 감싸면 숫자가 더해지지 않고 따로 붙어요.',
      '여는 괄호로 시작하는 줄은 앞줄 끝에 쌍반점을 꼭 찍어요. 안 찍으면 앞줄의 값을 함수로 부르는 식이 돼요.',
      '괄호가 세 겹을 넘으면 중간 값에 이름을 붙여 변수로 빼요.',
    ],
    code: `console.log([18 + 22 / 2, (18 + 22) / 2]);
console.log('합계 ' + 1000 + 500);
console.log('합계 ' + (1000 + 500));

const block = () => { city: '제주' };
const object = () => ({ city: '제주' });
console.log(block(), object());

let city;
({ city } = { city: '부산' });
console.log(city);

console.log(typeof 18 + '도', typeof (18 + '도'));`,
    see: ['op-precedence', 'op-string-concat', 'why-arrow-object', 'semicolon', 'destructuring-object', 'iife'],
    kw: '괄호 소괄호 묶기 먼저계산 계산순서 괄호치기 평균',
    mdn: 'Web/JavaScript/Reference/Operators/Grouping',
  },
  {
    id: 'op-private-in', name: '#이름 in obj', ko: '비공개 필드가 있는지 보기', cat: 'op', lv: 3, kind: 'syntax', since: 2021, tok: [],
    easy: '객체에 그 비공개 필드가 있는지 true 나 false 로 알려 줘요. 클래스 안에서만 쓸 수 있고, 넘겨받은 것이 정말 이 클래스로 만든 객체인지 확인할 때 써요.',
    pro: '비공개 필드는 클래스가 만든 객체에만 생기고 밖에서 붙일 수 없어서 instanceof 보다 속이기 어려워요. Object.create() 로 흉내 낸 객체는 instanceof 를 통과해도 여기서는 false 예요. 없는 필드를 바로 읽으면 TypeError 라서 읽기 전에 물어봐요. 자식 클래스로 만든 객체에도 필드가 있어서 true 이고, Proxy 로 감싼 것은 false 예요. 이름은 따옴표 없이 적고, 그 클래스에 선언한 것이어야 해요.',
    tips: [
      'null 이나 글자가 넘어오면 TypeError 예요. 무엇이 올지 모르면 객체인지 먼저 봐요.',
      '따옴표를 붙이면 이름이 # 으로 시작하는 보통 속성을 찾아서, 진짜 객체에도 false 가 나와요.',
      '앞에 바로 ! 를 붙이면 SyntaxError 예요. !(#code in obj) 처럼 전체를 감싸요.',
    ],
    code: `class Ticket {
  #code = 'A-18';

  static isReal(obj) {
    return #code in obj;
  }
}

const mine = new Ticket();
const fake = Object.create(Ticket.prototype);
console.log([mine, fake].map(Ticket.isReal));
console.log(fake instanceof Ticket);

const copy = { code: 'A-18', '#code': 'A-18' };
console.log(Ticket.isReal(copy));

try {
  Ticket.isReal(null);
} catch (e) {
  console.log(e.name);
}`,
    see: ['private-fields', 'op-in', 'op-instanceof', 'private-methods', 'msg-private-field', 'vs-private-underscore'],
    kw: '브랜드체크 brand check 진짜객체인지 비공개필드확인 샵 해시 instanceof대신',
    mdn: 'Web/JavaScript/Reference/Operators/in',
  },
] satisfies JsEntry[]

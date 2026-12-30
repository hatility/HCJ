// 숫자 · 이진 자료 (셋째 파일): 지수와 쌍곡선 함수, 32비트 셈, 정확한 합, 숫자의 끝, 이진 자료 버퍼, 배열의 빈 칸을 다뤄요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'math-exp', name: 'Math.exp() · expm1()', ko: 'e 의 거듭제곱', cat: 'number', lv: 3, kind: 'method', tok: ['exp', 'expm1'],
    easy: '2.718… 인 수 e 를 x 번 거듭제곱해요. 뜨거운 물이 식거나 돈이 계속 불어나는 것처럼, 지금 양에 비례해 변하는 모양을 계산할 때 써요.',
    pro: 'e 의 x 제곱을 돌려주고, Math.log() 와 서로 거꾸로 하는 셈이에요. x 가 0 이면 1, -Infinity 면 0, NaN 이면 NaN 이에요. 약 709.78 을 넘으면 숫자에 담을 수 없어 Infinity 가 되고, 약 -745.1 보다 작으면 0 이 돼요. 0 에 아주 가까운 x 로 e^x - 1 을 구하면 1 을 빼는 순간 자릿수를 잃어요. 그때는 Math.expm1(x) 로 한 번에 구해야 정확해요. 밑이 e 가 아니면 밑 ** x 를 써요.',
    tips: [
      'Math.E ** x 대신 Math.exp(x) 를 써요. Math.E 는 이미 반올림된 값이라 거듭제곱하면 오차도 함께 커져요.',
      '이자가 쉬지 않고 붙는다고 치면 원금 * Math.exp(이율 * 해) 예요. 해마다 한 번 붙으면 원금 * (1 + 이율) ** 해 예요.',
      'x 가 710 이상이면 Infinity 가 나와요. 값이 커질 수 있으면 계산하기 전에 x 를 먼저 확인해요.',
    ],
    sig: 'Math.exp(x) · Math.expm1(x)', params: [['x', '지수. 음수도 돼요']], ret: 'exp 는 e 의 x 제곱, expm1 은 거기서 1 을 뺀 값',
    code: `console.log(Math.exp(0), Math.exp(-1));
console.log(Math.exp(1), Math.E);
console.log(Math.exp(710), Math.exp(-Infinity));

// 물병 속 물이 바깥 기온 쪽으로 식어요 (k 는 식는 빠르기)
const outside = 18;
const start = 80;
const k = 0.1;
for (const min of [0, 10, 30]) {
  const temp = outside + (start - outside) * Math.exp(-k * min);
  console.log(\`\${min}분 뒤: \${temp.toFixed(1)}도\`);
}

const tiny = 1e-10;
console.log(Math.exp(tiny) - 1);
console.log(Math.expm1(tiny));`,
    see: ['math-log', 'math-pow', 'math-constants', 'math-hyperbolic', 'infinity'],
    kw: '지수 함수 지수함수 자연상수 오일러 수 e 제곱 exponential 지수 증가 지수 감소 복리 이자 식는 속도 반감기 익스포넌셜 로그 반대',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/exp',
  },
  {
    id: 'math-hyperbolic', name: 'Math.sinh() · cosh() · tanh()', ko: '쌍곡선 함수', cat: 'number', lv: 3, kind: 'method', tok: ['sinh', 'cosh', 'tanh', 'asinh', 'acosh', 'atanh'],
    easy: '삼각 함수와 이름이 닮은 함수 셋이에요. tanh 는 아무리 큰 수도 -1 과 1 사이로 부드럽게 눌러 담고, cosh 는 양 끝을 묶어 늘어뜨린 줄의 모양을 그려요.',
    pro: 'sinh(x) 는 (e^x - e^-x) / 2, cosh(x) 는 (e^x + e^-x) / 2, tanh(x) 는 sinh(x) / cosh(x) 예요. 넣는 값이 각도가 아니라서 라디안으로 바꾸지 않아요. cosh(-x) 는 cosh(x) 와 같고 늘 1 이상이에요. sinh(-x) 와 tanh(-x) 는 부호만 바뀌어요. 거꾸로 하는 셈은 asinh(), acosh(), atanh() 예요. acosh 는 1 보다 작은 값에서, atanh 는 -1 과 1 을 벗어난 값에서 NaN 이고, atanh(1) 은 Infinity 예요.',
    tips: [
      'tanh 는 x 가 20 쯤이면 1 로 반올림돼요. 큰 값끼리 견줄 때는 10 으로 나누는 것처럼 먼저 크기를 줄여요.',
      '0 에 가까운 값에서는 tanh(x) 가 x 와 거의 같아요. 작은 차이는 그대로 두고 큰 차이만 눌러 줘요.',
      'sinh 와 cosh 는 x 가 711 이면 벌써 Infinity 예요. 큰 값은 넣기 전에 줄여요.',
    ],
    sig: 'Math.sinh(x) · Math.cosh(x) · Math.tanh(x)', params: [['x', '보통 숫자. 각도가 아니에요']], ret: 'sinh 는 모든 수, cosh 는 1 이상, tanh 는 -1 부터 1 까지의 수',
    code: `console.log(Math.sinh(1), Math.cosh(1));
console.log(Math.tanh(1), Math.tanh(20), Math.tanh(-Infinity));

// 기온 차이를 -1 과 1 사이로 눌러 담아요
const squash = (diff) => Math.tanh(diff / 10).toFixed(2);
console.log(squash(1), squash(3), squash(10), squash(-25));

// 두 기둥 사이에 늘어진 줄의 높이 (가장 낮은 가운데가 0)
const a = 10;
const height = (x) => (a * Math.cosh(x / a) - a).toFixed(2);
console.log(height(-10), height(-5), height(0), height(5), height(10));

console.log(Math.asinh(1), Math.acosh(1), Math.atanh(0.5));
console.log(Math.acosh(0.5), Math.atanh(1));`,
    see: ['math-trig', 'math-exp', 'math-log', 'math-constants', 'infinity'],
    kw: '쌍곡선 하이퍼볼릭 hyperbolic 쌍곡 사인 쌍곡 코사인 쌍곡 탄젠트 역쌍곡선 활성화 함수 activation 부드럽게 제한 현수선 catenary 늘어진 줄 정규화 눌러 담기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/sinh',
  },
  {
    id: 'math-constants', name: 'Math.E · LN2 · SQRT2', ko: '수학 상수', cat: 'number', lv: 3, kind: 'prop', tok: ['E', 'LN2', 'LN10', 'LOG2E', 'LOG10E', 'SQRT2', 'SQRT1_2'],
    easy: '자주 쓰는 수학 상수를 담아 둔 속성이에요. 자연로그의 밑인 e(약 2.718)는 Math.E, 루트 2(약 1.414)는 Math.SQRT2 로 꺼내 써요.',
    pro: '원주율 Math.PI 말고 일곱 개가 더 있어요. E 는 e, LN2 와 LN10 은 2 와 10 의 자연로그예요. LOG2E 와 LOG10E 는 e 의 로그로, 밑이 각각 2 와 10 이에요. SQRT2 는 루트 2, SQRT1_2 는 루트 1/2 예요. 모두 그 수에 가장 가까운 64비트 부동소수점 값이에요. 읽기 전용이라 값을 넣어도 바뀌지 않고, 엄격 모드에서는 TypeError 가 나요. Math 는 생성자가 아니라서 new Math() 도 TypeError 예요.',
    tips: [
      'Math.log(x) / Math.LN10 은 작은 오차가 생겨요. 밑이 10 이나 2 면 Math.log10() 과 Math.log2() 를 써요.',
      'A4 종이는 긴 변이 짧은 변의 Math.SQRT2 배예요. 그래서 반으로 접어도 모양의 비율이 그대로예요.',
      '3.14 나 2.718 처럼 줄여 적은 값으로 계산하면 금방 어긋나요. 반올림은 결과를 보여 줄 때만 해요.',
    ],
    code: `console.log(Math.E, Math.LN2, Math.LN10);
console.log(Math.LOG2E, Math.LOG10E);
console.log(Math.SQRT2, Math.SQRT1_2);

console.log(Math.log(1000) / Math.LN10, Math.log10(1000));

const width = 210;
const height = width * Math.SQRT2;
console.log(\`A4: \${width} x \${Math.round(height)}mm\`);
console.log((height / width).toFixed(4), (width / (height / 2)).toFixed(4));

console.log(Object.getOwnPropertyDescriptor(Math, 'E'));`,
    see: ['math-pi', 'math-exp', 'math-log', 'math-sqrt', 'floating-point', 'to-fixed'],
    kw: 'Math 상수 자연상수 오일러 수 e 루트2 루트 2 LN2 LN10 LOG2E LOG10E SQRT2 SQRT1_2 로그 상수 A4 비율 종이 크기 수학 값 모음',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math#static_properties',
  },
  {
    id: 'math-fround', name: 'Math.fround()', ko: '32비트 소수로 맞추기', cat: 'number', lv: 3, kind: 'method', tok: ['fround'],
    easy: '숫자를 절반 크기(32비트)로 담았을 때의 값으로 바꿔 줘요. 자릿수가 줄어서 0.1 은 0.10000000149011612 가 돼요. 3D 그림처럼 32비트 소수를 쓰는 곳과 값을 견줄 때 써요.',
    pro: '가장 가까운 단정밀도(binary32) 값으로 반올림한 뒤, 다시 보통 숫자로 돌려줘요. 딱 가운데면 끝자리가 짝수인 쪽으로 가요. 유효 숫자가 2진수 24자리라서 10진수로는 일곱 자리쯤만 맞고, 정수는 2^24(16777216)까지만 빠짐없이 담아요. 약 3.4e38 을 넘으면 Infinity 가 돼요. Float32Array 에 넣었다 꺼낸 값과 늘 같아요. 반정밀도(16비트)로 맞추려면 Math.f16round() 를 써요.',
    tips: [
      'Float32Array 에서 꺼낸 값을 18.3 과 === 로 견주면 false 예요. Math.fround(18.3) 과 견줘요.',
      '계산이 더 정확해지는 것이 아니라 덜 정확해져요. 32비트 값과 맞춰야 할 때만 써요.',
      'Math.fround(x) === x 로 그 값이 32비트에 그대로 담기는지 알아봐요.',
    ],
    sig: 'Math.fround(x)', params: [['x', '맞출 숫자']], ret: '32비트로 반올림한 값 (보통 숫자)',
    code: `console.log(Math.fround(5.5), Math.fround(5.05));
console.log(Math.fround(0.1));
console.log(Math.fround(16777217), Math.fround(2 ** 128));

const temps = new Float32Array([18.3]);
console.log(temps[0], temps[0] === 18.3);
console.log(temps[0] === Math.fround(18.3));

const fits = (x) => Math.fround(x) === x;
console.log(fits(0.5), fits(0.1), fits(16777216));

const sum = Math.fround(Math.fround(0.1) + Math.fround(0.2));
console.log(sum, sum === Math.fround(0.3));`,
    see: ['float16-array', 'typed-array', 'floating-point', 'number-epsilon', 'data-view', 'math-round'],
    kw: 'float 단정밀도 single precision 32비트 소수 플로트 Float32Array 정밀도 WebGL 그래픽 반올림 프라운드 float32',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/fround',
  },
  {
    id: 'math-clz32-imul', name: 'Math.clz32() · imul()', ko: '32비트 정수 셈', cat: 'number', lv: 3, kind: 'method', tok: ['clz32', 'imul'],
    easy: 'clz32 는 숫자를 32자리 2진수로 적었을 때 앞에 붙는 0 의 개수를 세요. imul 은 32비트 정수끼리 곱하고 넘친 윗자리는 버려요. 글자를 숫자 하나로 뭉치는 해시를 만들 때 자주 써요.',
    pro: '둘 다 넣은 값을 먼저 32비트 정수로 바꿔요. clz32 는 부호 없는 정수로 봐서 0 이면 32 이고, -1 같은 음의 정수는 맨 앞 비트가 1 이라 0 이에요. 32 - Math.clz32(n) 은 n 의 2진수 자릿수예요. imul 은 C 의 int 곱셈처럼 아래 32비트만 남기고, 부호 있는 정수로 돌려줘요. 보통 곱셈은 2^53 을 넘으면 아랫자리가 틀릴 수 있어서, (a * b) | 0 은 imul 과 다른 값이 나올 수 있어요.',
    tips: [
      'imul 의 결과는 부호가 있어요. 해시를 0 이상의 수로 쓰려면 마지막에 >>> 0 을 붙여요.',
      'n 이상인 가장 작은 2의 거듭제곱은 1 << (32 - Math.clz32(n - 1)) 이에요. n 이 2^30 보다 크면 틀려요.',
      '소수를 넣으면 소수 부분을 먼저 떼요. Math.imul(2.5, 2.5) 는 6.25 가 아니라 4 예요.',
    ],
    sig: 'Math.clz32(x) · Math.imul(a, b)', params: [['x', '앞쪽 0 을 셀 수. 부호 없는 32비트 정수로 봐요'], ['a, b', '곱할 두 수. 32비트 정수로 바꿔 곱해요']], ret: 'clz32 는 0 부터 32, imul 은 부호 있는 32비트 정수',
    code: `console.log(Math.clz32(1), Math.clz32(1000), Math.clz32(0));
console.log(Math.clz32(-1), Math.clz32(0.5));

const bitLength = (n) => 32 - Math.clz32(n);
console.log(bitLength(255), bitLength(256));

console.log(Math.imul(3, 4), Math.imul(0xffffffff, 5));
const big = 0x7fffffff;
console.log(Math.imul(big, big), (big * big) | 0);

// FNV-1a 해시: 곱셈이 넘쳐도 아래 32비트를 정확히 지켜야 해요
function hash(text) {
  let h = 2166136261;
  for (const byte of new TextEncoder().encode(text)) {
    h = Math.imul(h ^ byte, 16777619);
  }
  return h >>> 0;
}
console.log(hash('서울'), hash('부산'));`,
    see: ['op-bitwise', 'bigint-as-int-n', 'number-max-safe', 'to-string-radix', 'crypto-subtle'],
    kw: '앞자리 0 개수 count leading zeros 비트 수 2진수 자릿수 32비트 곱셈 정수 곱셈 int32 오버플로 해시 FNV 난수 시드 비트 연산 씨엘지',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/clz32',
  },
  {
    id: 'math-sum-precise', name: 'Math.sumPrecise()', ko: '정확하게 모두 더하기', cat: 'number', lv: 3, kind: 'method', since: 2026, tok: ['sumPrecise'],
    easy: '배열의 숫자를 모두 더하되 마지막에 딱 한 번만 반올림해요. + 로 하나씩 더할 때마다 쌓이는 작은 오차가 없어서, 0.1 을 열 번 더하면 정확히 1 이에요.',
    pro: '수를 모두 끝까지 정확하게 더한 뒤, 가장 가까운 숫자로 한 번만 반올림해요. 그래서 넣는 차례를 바꿔도 결과가 같아요. 중간 합이 너무 커져도 Infinity 가 되지 않아서 [1e308, 1e308, -1e308] 은 1e308 이에요. 다만 0.1 자체가 이미 조금 어긋난 값이라 [0.1, 0.2] 는 여전히 0.30000000000000004 예요. 숫자가 아닌 값이 섞이면 TypeError 이고, 빈 배열은 -0 이에요. 크롬 147, 사파리 26.2, 파이어폭스 137 부터 돼요.',
    tips: [
      '배열이나 Set 을 통째로 넣어요. Math.max 처럼 수를 하나씩 늘어놓으면 TypeError 가 나요.',
      '돈은 원처럼 가장 작은 단위의 정수로 더해요. 그러면 + 로 더해도 오차가 없어요.',
      '2026년 봄부터 세 브라우저가 모두 지원해요. 그 전 브라우저도 받는다면 있는지 먼저 살펴요.',
    ],
    sig: 'Math.sumPrecise(numbers)', params: [['numbers', '숫자가 든 배열이나 Set 같은 이터러블']], ret: '한 번만 반올림한 합',
    html: '',
    code: `const plus = (a, b) => a + b;
const rain = Array(10).fill(0.1);
const mixed = [1e20, 0.1, -1e20];
console.log('reduce:', rain.reduce(plus, 0), mixed.reduce(plus, 0));

if (typeof Math.sumPrecise === 'function') {
  console.log('sumPrecise:', Math.sumPrecise(rain), Math.sumPrecise(mixed));
  console.log(Math.sumPrecise([0.1, 0.2]), Math.sumPrecise([]));
  console.log(Math.sumPrecise([1e308, 1e308, -1e308]));
  try {
    Math.sumPrecise([18, '3']);
  } catch (e) {
    console.log(e.name);
  }
} else {
  console.log('이 브라우저는 아직 Math.sumPrecise 를 지원하지 않아요.');
}`,
    see: ['array-reduce', 'floating-point', 'number-epsilon', 'number-max-value', 'op-arithmetic'],
    kw: '합계 총합 합 구하기 sum 정확한 합 오차 누적 덧셈 카한 Kahan 평균 부동소수점 합계 섬프리사이스',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/sumPrecise',
  },
  {
    id: 'number-max-value', name: 'Number.MAX_VALUE · MIN_VALUE', ko: '담을 수 있는 수의 끝', cat: 'number', lv: 3, kind: 'prop', tok: ['MAX_VALUE', 'MIN_VALUE'],
    easy: 'MAX_VALUE 는 숫자로 담을 수 있는 가장 큰 수(약 1.8e308)이고, 더 커지면 Infinity 가 돼요. MIN_VALUE 는 가장 작은 음수가 아니라 0 보다 큰 가장 작은 수예요.',
    pro: 'MAX_VALUE 는 (2 - 2^-52) * 2^1023 이에요. 이보다 뚜렷이 큰 결과는 Infinity 가 돼요. MIN_VALUE 는 2^-1074(5e-324)이고, 그 절반 이하는 0 으로 사라져요. 가장 작은 음수는 -Number.MAX_VALUE 예요. 이만큼 큰 수는 이웃한 수와의 사이도 넓어서 MAX_VALUE + 1 은 MAX_VALUE 그대로예요. 정수를 하나씩 빠짐없이 셀 수 있는 끝은 훨씬 작은 MAX_SAFE_INTEGER 예요. 둘 다 읽기 전용이에요.',
    tips: [
      '가장 큰 값을 찾을 때 시작값으로 MIN_VALUE 를 쓰지 말아요. 값이 모두 음수면 틀려요. -Infinity 에서 시작해요.',
      '아주 작은 수끼리 곱한 값이 0 이 됐다면 MIN_VALUE 보다 작아져 사라진 거예요. 단위를 바꿔 계산해요.',
      '번호나 개수가 너무 큰지는 MAX_SAFE_INTEGER 와 견줘요. MAX_VALUE 보다 작아도 끝자리가 틀릴 수 있어요.',
    ],
    code: `console.log(Number.MAX_VALUE, Number.MIN_VALUE);
console.log(Number.MAX_VALUE * 2, -Number.MAX_VALUE * 2);
console.log(Number.MAX_VALUE + 1 === Number.MAX_VALUE);
console.log(Number.MIN_VALUE > 0, Number.MIN_VALUE / 2);

const temps = [-3, -7, -1];
let wrong = Number.MIN_VALUE;
let right = -Infinity;
for (const t of temps) {
  wrong = Math.max(wrong, t);
  right = Math.max(right, t);
}
console.log('가장 높은 기온:', wrong, right);

console.log(Number.MAX_SAFE_INTEGER < Number.MAX_VALUE);`,
    see: ['infinity', 'number-max-safe', 'number-epsilon', 'math-max', 'floating-point', 'bigint'],
    kw: '가장 큰 수 최댓값 최솟값 제일 큰 숫자 제일 작은 숫자 오버플로 언더플로 넘침 5e-324 1.79e308 -Infinity 시작값 무한대',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Number/MAX_VALUE',
  },
  {
    id: 'to-exponential', name: 'num.toExponential()', ko: '지수 꼴로 쓰기', cat: 'number', lv: 3, kind: 'method', tok: ['toExponential'],
    easy: "숫자를 '3.25e+5' 처럼 적은 문자열로 바꿔요. 3.25 에 10 을 다섯 번 곱했다는 뜻이라 325000 이에요. 아주 크거나 아주 작은 수를 짧게 적을 때 써요.",
    pro: "인수는 소수점 아래 자릿수(0~100)이고, 벗어나면 RangeError 예요. 안 주면 그 수를 알아볼 수 있는 가장 짧은 자릿수로 적어요. 딱 가운데면 0 에서 먼 쪽으로 올려서 (2.5).toExponential(0) 은 '3e+0' 이에요. 하지만 1.45 는 속으로 1.4499…로 담겨 있어서 (1.45).toExponential(1) 은 '1.4e+0' 이에요. NaN 과 Infinity 는 인수와 상관없이 'NaN', 'Infinity' 로 적어요. toFixed 와 toPrecision 은 때에 따라 지수 꼴이 되지만 이 메서드는 늘 지수 꼴이에요.",
    tips: [
      "돌려주는 값은 문자열이에요. Number('3.25e+5') 로 다시 숫자로 읽을 수 있어요.",
      '325.toExponential() 은 점을 소수점으로 읽어서 문법 오류예요. (325).toExponential() 처럼 괄호로 감싸요.',
      "사람에게 보여 줄 때는 지수 꼴보다 '33만' 이 읽기 쉬워요. Intl.NumberFormat 에 notation: 'compact' 를 줘요.",
    ],
    sig: 'num.toExponential(digits)', params: [['digits', '소수점 아래 자릿수(0~100). 안 주면 필요한 만큼만 적어요']], ret: '지수 꼴로 적은 문자열',
    code: `const meters = 325000;
console.log(meters.toExponential());
console.log(meters.toExponential(2), meters.toExponential(0));

const drop = 0.00052;
console.log(drop.toExponential(), drop.toExponential(3));
console.log((0).toExponential(2), (-1500).toExponential(1));

console.log((2.5).toExponential(0), (1.45).toExponential(1));
console.log(Number('3.25e+5'), typeof meters.toExponential());

try {
  meters.toExponential(101);
} catch (e) {
  console.log(e.name);
}`,
    see: ['to-precision', 'to-fixed', 'number-literals', 'intl-number-format', 'number-max-value', 'number-convert'],
    kw: '과학적 표기법 지수 표기 지수 표현 e+ e- 거듭제곱 표기 scientific notation 큰 수 짧게 아주 작은 수 표시 투익스포넌셜',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Number/toExponential',
  },
  {
    id: 'bigint-as-int-n', name: 'BigInt.asIntN() · asUintN()', ko: '정해진 비트로 자르기', cat: 'number', lv: 3, kind: 'method', since: 2020, tok: ['asIntN', 'asUintN'],
    easy: '크기에 끝이 없는 BigInt 를 8비트나 64비트처럼 정해진 크기로 잘라요. 크기를 넘으면 처음으로 돌아가서 8비트에서 128 은 -128 이 돼요. 자바의 long 처럼 크기가 정해진 정수와 똑같이 계산할 때 써요.',
    pro: 'asIntN(bits, x) 는 아래쪽 bits 비트만 남기고 2의 보수로 읽어서 음수도 나와요. asUintN(bits, x) 는 0 이상의 수로 읽어서, x 를 2^bits 로 나눈 나머지(늘 0 이상)와 같아요. 둘 다 새 BigInt 를 돌려줘요. bits 는 0 부터 2^53 - 1 까지이고 벗어나면 RangeError, x 에 보통 숫자를 넣으면 TypeError 예요. BigInt64Array 는 넣는 값을 asIntN(64, x) 로, BigUint64Array 는 asUintN(64, x) 로 잘라 담아요.',
    tips: [
      '64비트 정수를 흉내 낼 때는 더하거나 곱할 때마다 잘라요. 나누기와 >> 는 자르지 않은 값에서 하면 결과가 달라질 수 있어요.',
      '번호나 금액처럼 그저 큰 정수에는 필요 없어요. 해시나 다른 언어와 맞춰야 하는 계산에 써요.',
      '비트 수가 먼저, 값이 나중이에요. 두 자리를 바꿔 넣으면 TypeError 가 나요.',
    ],
    sig: 'BigInt.asIntN(bits, bigint) · BigInt.asUintN(bits, bigint)', params: [['bits', '남길 비트 수'], ['bigint', '자를 BigInt. 보통 숫자는 넣을 수 없어요']], ret: '그 비트 수에 맞춘 BigInt',
    code: `console.log(BigInt.asIntN(8, 127n), BigInt.asIntN(8, 128n));
console.log(BigInt.asUintN(8, 256n), BigInt.asUintN(8, -1n));
console.log(BigInt.asIntN(64, 2n ** 63n));

// 64비트 FNV-1a 해시: 곱할 때마다 64비트로 잘라요
function hash64(text) {
  let h = 0xcbf29ce484222325n;
  for (const byte of new TextEncoder().encode(text)) {
    h = BigInt.asUintN(64, (h ^ BigInt(byte)) * 0x100000001b3n);
  }
  return h.toString(16);
}
console.log(hash64('제주'));

try {
  BigInt.asIntN(8, 255);
} catch (e) {
  console.log(e.name);
}`,
    see: ['bigint', 'math-clz32-imul', 'typed-array', 'data-view', 'op-bitwise', 'text-encoder'],
    kw: '64비트 정수 int64 uint64 long 오버플로 넘침 랩어라운드 wrap 2의 보수 비트 자르기 해시 C 자바 부호 없는 정수 아스인트엔',
    mdn: 'Web/JavaScript/Reference/Global_Objects/BigInt/asIntN',
  },
  {
    id: 'array-buffer', name: 'ArrayBuffer', ko: '바이트를 담는 통', cat: 'array', lv: 3, kind: 'class', tok: ['ArrayBuffer'],
    easy: '바이트(0 부터 255 까지의 수 한 칸)를 정해진 개수만큼 담는 통이에요. 통 자체는 읽거나 쓸 수 없고, Uint8Array 나 DataView 를 씌워야 안이 보여요. 내려받은 파일이나 그림의 속을 바이트로 볼 때 써요.',
    pro: 'new ArrayBuffer(n) 은 0 으로 채운 n 바이트를 만들어요. 같은 버퍼에 뷰를 여럿 씌우면 한쪽에서 바꾼 값이 다른 쪽에도 보여요. 형식화 배열은 여러 바이트짜리 수를 컴퓨터의 차례(대개 리틀 엔디언)로 읽어요. slice() 는 바이트를 복사한 새 버퍼를 줘요. maxByteLength 를 주면 resize() 로 크기를 바꿀 수 있고, transfer() 는 내용을 새 버퍼로 옮기고 원래 버퍼를 비워요. 이 둘은 2024년부터 세 브라우저가 모두 지원해요.',
    tips: [
      '길이를 안 주고 만든 뷰는 resize() 에 맞춰 같이 늘고 줄어요. 길이를 준 뷰는 늘지 않고, 버퍼가 그보다 줄면 길이가 0 이 돼요.',
      'postMessage(buffer, [buffer]) 로 보내면 복사하지 않고 넘겨요. 보낸 쪽의 버퍼는 비게 돼요.',
      'transfer() 로 비운 버퍼에 뷰를 새로 씌우면 TypeError 가 나요. 옮긴 뒤에는 새 버퍼만 써요.',
    ],
    sig: 'new ArrayBuffer(byteLength, options)', params: [['byteLength', '바이트 수'], ['options', "{ maxByteLength } 를 주면 그 크기까지 resize() 로 늘릴 수 있어요. 안 줘도 돼요"]], ret: '0 으로 채운 ArrayBuffer',
    code: `const buffer = new ArrayBuffer(4);
console.log(buffer, buffer.byteLength, buffer[0]);

const bytes = new Uint8Array(buffer);
const pairs = new Uint16Array(buffer);
bytes[0] = 1;
bytes[1] = 2;
console.log(bytes, pairs);

const copy = new Uint8Array(buffer.slice(0, 2));
copy[0] = 99;
console.log(copy, bytes[0]);

const box = new ArrayBuffer(2, { maxByteLength: 8 });
const view = new Uint8Array(box);
box.resize(6);
console.log(box.resizable, view.length);

const moved = buffer.transfer();
console.log(buffer.detached, buffer.byteLength, moved.byteLength);`,
    see: ['typed-array', 'data-view', 'shared-array-buffer', 'blob-read', 'response-object', 'web-worker'],
    kw: '어레이버퍼 버퍼 이진 자료 바이너리 바이트 덩어리 메모리 뷰 binary buffer 파일 읽기 arrayBuffer resize resizable transfer detached 엔디언 통째로 옮기기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/ArrayBuffer',
  },
  {
    id: 'data-view', name: 'DataView', ko: '바이트를 골라 읽고 쓰기', cat: 'array', lv: 3, kind: 'class', tok: ['DataView', 'getInt8', 'getUint8', 'getInt16', 'getUint16', 'getInt32', 'getUint32', 'getFloat32', 'getFloat64', 'getBigInt64', 'getBigUint64', 'setInt8', 'setUint8', 'setInt16', 'setUint16', 'setInt32', 'setUint32', 'setFloat32', 'setFloat64', 'setBigInt64', 'setBigUint64'],
    easy: 'ArrayBuffer 안의 바이트를 원하는 자리에서 원하는 크기의 숫자로 읽고 써요. 한 묶음에 2바이트 수와 4바이트 수가 섞여 있어도 차례대로 꺼낼 수 있어요.',
    pro: 'getInt16(offset, littleEndian) 처럼 크기마다 메서드가 있고, 자리는 바이트로 세요. 둘째 인수를 안 주면 큰 자리가 앞에 오는 빅 엔디언으로 읽고, true 면 리틀 엔디언으로 읽어요. 컴퓨터의 차례를 따르는 형식화 배열과 달리 파일 형식이 정한 차례를 그대로 고를 수 있고, 자리가 2나 4의 배수가 아니어도 돼요. 범위를 벗어나면 RangeError 예요. 16비트 소수를 다루는 getFloat16() 은 2025년부터 세 브라우저가 모두 지원해요.',
    tips: [
      '파일 형식마다 바이트 차례가 달라요. PNG 는 빅 엔디언, WAV 와 BMP 는 리틀 엔디언이라 둘째 인수를 맞춰요.',
      'littleEndian 을 빼먹으면 값이 엉뚱해져요. 리틀 엔디언 2바이트로 적은 1 을 그냥 읽으면 256 이에요.',
      '한 종류의 숫자만 줄줄이 있으면 Uint16Array 같은 형식화 배열로 읽는 편이 짧아요.',
    ],
    sig: 'new DataView(buffer, byteOffset, byteLength) · view.getInt16(offset, littleEndian) · view.setInt16(offset, value, littleEndian)', params: [['buffer', '볼 ArrayBuffer. byteOffset 과 byteLength 로 볼 범위를 좁혀요'], ['offset', '뷰의 처음부터 센 바이트 자리'], ['littleEndian', 'true 면 리틀 엔디언. 안 주면 빅 엔디언이에요']], ret: 'new 는 DataView, get 은 읽은 숫자',
    code: `// 날씨 기계가 보낸 바이트: 기온(10배, 2바이트), 습도(1바이트)
const packet = new Uint8Array([0xff, 0xdd, 0x41]);
const view = new DataView(packet.buffer);
console.log(view.getInt16(0) / 10, view.getUint8(2));
console.log(view.getInt16(0, true) / 10);

const out = new DataView(new ArrayBuffer(8));
out.setUint16(0, 0x1234);
out.setUint16(2, 0x1234, true);
out.setFloat32(4, 18.5, true);
console.log(new Uint8Array(out.buffer));
console.log(out.getFloat32(4, true), out.byteLength);

try {
  view.getUint16(2);
} catch (e) {
  console.log(e.name);
}`,
    see: ['array-buffer', 'typed-array', 'float16-array', 'bigint-as-int-n', 'blob-read', 'to-string-radix'],
    kw: '데이터뷰 바이너리 이진 파일 읽기 엔디언 endian 빅 엔디언 리틀 엔디언 바이트 순서 헤더 파싱 파일 형식 PNG WAV 패킷 바이트 자리',
    mdn: 'Web/JavaScript/Reference/Global_Objects/DataView',
  },
  {
    id: 'uint8-base64', name: 'Uint8Array.fromBase64() · toBase64()', ko: '바이트와 Base64 바꾸기', cat: 'array', lv: 3, kind: 'method', mut: false, since: 2025, tok: ['fromBase64', 'toBase64', 'fromHex', 'toHex', 'setFromBase64', 'setFromHex'],
    easy: '바이트를 담은 Uint8Array 를 Base64 나 16진수 글자로 적고, 다시 바이트로 되돌려요. 그림이나 암호 열쇠처럼 글자가 아닌 자료를 글자로 보낼 때 써요.',
    pro: "fromBase64() 와 fromHex() 는 문자열을 읽어 새 Uint8Array 를 만들고, toBase64() 와 toHex() 는 바이트를 문자열로 적어요. fromBase64 는 빈칸과 빠진 = 는 봐주지만, 쓸 수 없는 글자가 있으면 SyntaxError 예요. 주소에 쓸 때는 양쪽에 { alphabet: 'base64url' } 을 줘서 + 와 / 대신 - 와 _ 를 써요. toBase64 에 { omitPadding: true } 를 주면 끝의 = 를 빼요. 다른 형식화 배열에는 없어요. 크롬 140, 사파리 18.2, 파이어폭스 133 부터 돼요.",
    tips: [
      "btoa('제주') 는 오류가 나요. TextEncoder 로 바꾼 바이트에 toBase64() 를 부르면 한글도 돼요.",
      'Base64 는 암호가 아니라 글자로 옮겨 적는 방법이라 누구나 되돌려요. 크기는 3분의 1쯤 커져요.',
      '작은 자료라면 btoa(String.fromCodePoint(...bytes)) 로도 같은 글자가 나와요. 옛 브라우저까지 맞출 때 써요.',
    ],
    sig: 'Uint8Array.fromBase64(str, options) · bytes.toBase64(options) · Uint8Array.fromHex(str) · bytes.toHex()', params: [['str', '읽을 Base64 나 16진수 문자열'], ['options', "{ alphabet: 'base64url' } 은 양쪽에, { omitPadding: true } 는 toBase64 에만 줘요. 안 줘도 돼요"]], ret: 'from 쪽은 새 Uint8Array, to 쪽은 문자열',
    html: '',
    code: `const bytes = new TextEncoder().encode('제주 맑음');

if (typeof bytes.toBase64 === 'function') {
  const text = bytes.toBase64();
  console.log(text);
  console.log(bytes.toHex());
  const back = Uint8Array.fromBase64(text);
  console.log(new TextDecoder().decode(back));

  const key = new Uint8Array([251, 255, 0]);
  console.log(key.toBase64(), key.toBase64({ alphabet: 'base64url' }));
  try {
    Uint8Array.fromHex('abc');
  } catch (e) {
    console.log(e.name);
  }
} else {
  console.log('이 브라우저는 아직 toBase64 를 지원하지 않아요.');
}`,
    see: ['typed-array', 'atob-btoa', 'text-encoder', 'array-buffer', 'crypto-subtle', 'get-random-values', 'uint8-to-hex'],
    kw: 'base64 16진수 hex 헥스 인코딩 디코딩 바이트를 글자로 글자를 바이트로 btoa atob base64url 해시 지문 data 주소 바이너리 문자열 변환 프롬베이스64',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Uint8Array/fromBase64',
  },
  {
    id: 'float16-array', name: 'Float16Array · Math.f16round()', ko: '2바이트 소수 배열', cat: 'array', lv: 3, kind: 'class', since: 2025, tok: ['Float16Array', 'f16round', 'getFloat16', 'setFloat16'],
    easy: '소수를 한 칸에 2바이트만 써서 담는 배열이에요. Float32Array 의 절반 크기라 자리를 아끼지만 그만큼 덜 정확해서, 18.3 은 18.296875 로 담겨요. 그래픽이나 인공지능 계산에 써요.',
    pro: '반정밀도(binary16)로 담아요. 유효 숫자가 2진수 11자리라서 10진수로 세 자리쯤만 맞고, 정수는 2048 까지만 빠짐없이 담아요. 가장 큰 값은 65504 이고, 65520 이상을 넣으면 Infinity 가 돼요. 계산은 보통 숫자로 하고 칸에 넣을 때마다 반올림해요. Math.f16round(x) 는 배열 없이 이 반올림만 해 줘요. DataView 에도 getFloat16() 과 setFloat16() 이 함께 생겼어요. 크롬 135, 사파리 18.2, 파이어폭스 129 부터 돼요.',
    tips: [
      '꺼낸 값을 18.3 과 === 로 견주면 false 예요. Math.f16round(18.3) 과 견줘요.',
      '65504 를 넘는 값이 섞일 수 있으면 먼저 크기를 줄이거나 Float32Array 를 써요.',
      '메모리를 아끼거나 GPU 로 보낼 자료를 줄일 때 써요. 정확해야 하는 계산에는 맞지 않아요.',
    ],
    sig: 'new Float16Array(length) · new Float16Array(배열) · Math.f16round(x)', params: [['length', '칸 수. 모든 칸이 0 으로 시작해요'], ['배열', '담을 숫자들'], ['x', '16비트 소수로 반올림할 숫자']], ret: 'Float16Array. f16round 는 반올림한 보통 숫자',
    code: `if (typeof Float16Array === 'function') {
  const temps = new Float16Array([18.3, -3.25, 0.1]);
  console.log(temps);
  console.log(temps[0] === 18.3, temps[0] === Math.f16round(18.3));

  console.log(Math.f16round(2049), Math.f16round(65504), Math.f16round(65520));

  const f32 = new Float32Array(1000);
  const f16 = new Float16Array(1000);
  console.log(f32.byteLength, f16.byteLength);
} else {
  console.log('이 브라우저는 아직 Float16Array 를 지원하지 않아요.');
}`,
    see: ['typed-array', 'math-fround', 'data-view', 'array-buffer', 'floating-point'],
    kw: '반정밀도 half precision binary16 float16 f16 16비트 소수 하프 플로트 WebGPU 셰이더 인공지능 모델 가중치 메모리 아끼기 플로트16',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Float16Array',
  },
  {
    id: 'shared-array-buffer', name: 'SharedArrayBuffer', ko: '워커와 함께 쓰는 메모리', cat: 'array', lv: 3, kind: 'class', since: 2021, tok: ['SharedArrayBuffer'],
    easy: '화면과 워커가 복사하지 않고 같은 메모리를 함께 보는 통이에요. 한쪽에서 쓴 값을 다른 쪽에서도 볼 수 있어요. 보안 때문에 서버가 특별한 응답 헤더를 보낸 페이지에서만 쓸 수 있어요.',
    pro: 'ArrayBuffer 와 쓰는 법이 같지만, postMessage() 로 보내도 복사되거나 옮겨지지 않고 같은 메모리를 함께 봐요. 2018년에 스펙터 같은 공격으로 다른 페이지의 자료를 훔칠 수 있다는 것이 드러나서 막혔고, 지금은 교차 출처 격리된 페이지에서만 이 이름이 보여요. https 로 문서를 보내면서 Cross-Origin-Opener-Policy: same-origin 과 Cross-Origin-Embedder-Policy: require-corp 헤더를 붙이면 격리되고, crossOriginIsolated 가 true 가 돼요.',
    tips: [
      '격리를 켜면 다른 출처의 그림이나 iframe 이 막힐 수 있어요. 그쪽에서 CORP 같은 헤더로 허락해 줘야 보여요.',
      '여러 칸을 바꾸는 사이에 다른 쪽이 읽으면 반만 바뀐 자료를 볼 수 있어요. 다 썼다는 신호는 Atomics 로 주고받아요.',
      '값 몇 개만 주고받을 거라면 postMessage 로 보내는 편이 쉽고 안전해요.',
    ],
    sig: 'new SharedArrayBuffer(byteLength, options)', params: [['byteLength', '바이트 수. 모두 0 으로 시작해요'], ['options', '{ maxByteLength } 를 주면 grow() 로 늘릴 수 있어요. 줄일 수는 없어요']], ret: '0 으로 채운 SharedArrayBuffer',
    html: '',
    code: `console.log('교차 출처 격리:', self.crossOriginIsolated);
console.log('SharedArrayBuffer:', typeof SharedArrayBuffer);

if (typeof SharedArrayBuffer === 'undefined') {
  console.log('이 페이지에서는 SharedArrayBuffer 를 쓸 수 없어요.');
  console.log('서버가 COOP 와 COEP 헤더를 보낸 페이지에서만 쓸 수 있어요.');
} else {
  const shared = new SharedArrayBuffer(4);
  const temps = new Int32Array(shared);
  const source = \`
    onmessage = (e) => {
      Atomics.store(new Int32Array(e.data), 0, 18);
      postMessage('워커가 다 썼어요');
    };
  \`;
  const blob = new Blob([source], { type: 'text/javascript' });
  const worker = new Worker(URL.createObjectURL(blob));
  worker.onmessage = (e) => console.log(e.data, Atomics.load(temps, 0));
  worker.postMessage(shared);
}`,
    see: ['atomics', 'array-buffer', 'web-worker', 'post-message', 'typed-array', 'structured-clone'],
    kw: '공유 메모리 shared memory 멀티 스레드 함께 쓰기 워커 COOP COEP 교차 출처 격리 crossOriginIsolated 스펙터 Spectre 보안 정책 grow 셰어드 어레이 버퍼',
    mdn: 'Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer',
  },
  {
    id: 'atomics', name: 'Atomics', ko: '쪼개지지 않는 계산', cat: 'array', lv: 3, kind: 'method', mut: true, since: 2021, tok: ['Atomics', 'compareExchange', 'waitAsync'],
    easy: '여러 워커가 같은 메모리를 함께 쓸 때, 읽고 더하고 쓰는 일이 중간에 끊기지 않고 한 번에 끝나게 해 줘요. 그래서 둘이 동시에 세어도 하나도 빠지지 않아요.',
    pro: 'add, sub, and, or, xor, exchange 는 계산하고 나서 바꾸기 전의 값을 돌려줘요. compareExchange(ta, i, 바라는 값, 새 값) 는 지금 값이 바라는 값과 같을 때만 바꿔요. 정수 형식화 배열에만 쓸 수 있어서 Float64Array 나 Uint8ClampedArray 를 넣으면 TypeError 예요. wait 은 notify 가 깨울 때까지 스레드를 멈춰서 워커에서만 쓸 수 있고, 화면 쪽에서는 value 에 프로미스를 담아 주는 waitAsync 를 써요(파이어폭스는 145 부터). wait 과 waitAsync 는 SharedArrayBuffer 위의 Int32Array 와 BigInt64Array 에서만 돼요.',
    tips: [
      '공유 메모리에 counts[0]++ 를 쓰면 두 워커가 같은 값을 읽고 더해서 하나가 사라져요. Atomics.add 를 써요.',
      '여러 칸을 다 쓴 뒤 신호 칸에 Atomics.store 로 알려요. 읽는 쪽이 Atomics.load 로 그 신호를 보고 나면 앞서 쓴 칸도 다 볼 수 있어요.',
      'SharedArrayBuffer 를 쓰지 않는 페이지에는 필요 없어요. 보통은 postMessage 로 결과를 주고받으면 돼요.',
    ],
    sig: 'Atomics.add(ta, index, value) · Atomics.load(ta, index) · Atomics.compareExchange(ta, index, expected, replacement)', params: [['ta', 'Int32Array 같은 정수 형식화 배열. 보통 SharedArrayBuffer 위에 만들어요'], ['index', '칸 번호'], ['value', '더하거나 넣을 값'], ['expected, replacement', '지금 값이 expected 일 때만 replacement 로 바꿔요']], ret: 'add, sub, compareExchange 는 바꾸기 전의 값, load 는 지금 값',
    html: '',
    code: `const canShare = typeof SharedArrayBuffer === 'function';
console.log('공유 메모리:', canShare ? '쓸 수 있어요' : '쓸 수 없어요');

const Memory = canShare ? SharedArrayBuffer : ArrayBuffer;
const counts = new Int32Array(new Memory(8));
console.log(Atomics.add(counts, 0, 5), counts[0]);
console.log(Atomics.sub(counts, 0, 2), Atomics.load(counts, 0));
console.log(Atomics.compareExchange(counts, 0, 3, 18), counts[0]);
console.log(Atomics.compareExchange(counts, 0, 3, 25), counts[0]);

try {
  Atomics.add(new Float64Array(1), 0, 1);
} catch (e) {
  console.log('Float64Array:', e.name);
}
try {
  Atomics.wait(counts, 0, 18, 10);
} catch (e) {
  console.log('공유가 아니거나 화면 쪽의 wait:', e.name);
}`,
    see: ['shared-array-buffer', 'web-worker', 'typed-array', 'post-message', 'array-buffer', 'op-increment', 'atomics-wait'],
    kw: '원자 연산 원자적 atomic 공유 메모리 스레드 동시성 경쟁 상태 race condition 잠금 lock 동기화 wait notify 신호 세마포어 아토믹스',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Atomics',
  },
  {
    id: 'array-like', name: '유사 배열', ko: '배열을 닮은 객체', cat: 'array', lv: 2, kind: 'idea',
    easy: '번호와 length 가 있어서 배열처럼 생겼지만, map 이나 filter 같은 배열 메서드가 없는 객체예요. Array.from() 으로 진짜 배열로 바꿔서 써요.',
    pro: '0, 1, 2 처럼 번호로 된 속성과 length 를 가진 객체예요. 함수의 arguments, querySelectorAll() 이 주는 NodeList, HTMLCollection 이 대표예요. for...of 로 돌 수 있는지는 다른 문제예요. 그래서 { length: 2 } 같은 객체를 Array.from() 에 넣으면 배열이 되지만, [...obj] 는 TypeError 예요. 배열 메서드는 length 와 번호만 보게 만들어져서 Array.prototype.map.call(obj, fn) 처럼 빌려 쓸 수 있어요. Array.isArray() 는 false 예요.',
    tips: [
      'NodeList 에는 forEach 는 있지만 map 과 filter 는 없어요. Array.from() 으로 바꾼 뒤에 써요.',
      '이터러블이 아닌 객체는 Array.from() 이 length 만큼만 읽어요. length 를 빠뜨리면 빈 배열이 나와요.',
      'for...in 으로 돌면 length 같은 다른 속성까지 나올 수 있어요. 번호로 돌거나 배열로 바꿔 돌아요.',
    ],
    code: `const trip = { 0: '서울', 1: '부산', 2: '제주', length: 3 };
console.log(trip.length, trip[1], Array.isArray(trip));
console.log(typeof trip.map, typeof Array.from(trip).map);

console.log(Array.from(trip));
console.log(Array.prototype.join.call(trip, ', '));
console.log(Array.prototype.map.call('맑음', (ch) => ch + '!'));

try {
  console.log([...trip]);
} catch (e) {
  console.log(e.name);
}

function countItems() {
  return Array.from(arguments).length;
}
console.log(countItems('우산', '지도', '모자'));`,
    see: ['array-from', 'arguments', 'node-list', 'array-is-array', 'array-holes', 'iterator'],
    kw: '유사배열 어레이 라이크 array-like 배열 비슷한 객체 NodeList HTMLCollection arguments length 있는 객체 map 이 없어요 배열로 바꾸기 빌려 쓰기 call 이터러블',
    mdn: 'Web/JavaScript/Guide/Indexed_collections#working_with_array-like_objects',
  },
  {
    id: 'array-holes', name: '배열의 빈 칸', ko: '값을 넣은 적 없는 자리', cat: 'array', lv: 3, kind: 'idea',
    easy: '배열에서 번호는 있는데 값을 넣은 적이 없는 자리예요. 읽으면 undefined 가 나오지만, undefined 를 넣은 자리와는 달라서 map 과 forEach 는 이 자리를 건너뛰어요.',
    pro: 'new Array(3), [1, , 3], length 를 늘리기, delete arr[1] 로 생겨요. 그 자리가 비었는지는 1 in arr 로 알아봐요. forEach, map, filter, some, reduce, flat, indexOf 는 빈 칸을 건너뛰고, map 은 결과에도 빈 칸을 남겨요. slice, concat, reverse 는 빈 칸을 그대로 옮기고, sort 는 맨 뒤로 보내요. for...of, 펼침 문법, find, includes, at 은 undefined 로 읽고, toSorted, toReversed, with 는 undefined 로 채운 사본을 줘요. join 은 빈 글자로, JSON.stringify 는 null 로 적어요.',
    tips: [
      'new Array(3).map(fn) 은 fn 을 한 번도 부르지 않아요. 칸을 만들 때는 Array.from({ length: 3 }, fn) 을 써요.',
      'arr[i] === undefined 로는 빈 칸인지 알 수 없어요. undefined 를 넣은 자리도 똑같이 나와요.',
      '값 하나를 빼려면 delete arr[i] 가 아니라 arr.splice(i, 1) 을 써요. delete 는 빈 칸만 남겨요.',
    ],
    code: `const days = ['맑음', , '비'];
console.log(days, days.length, days[1]);
console.log(1 in days, 1 in ['맑음', undefined, '비']);

days.forEach((d, i) => console.log('forEach', i, d));
console.log(days.map((d) => d + '!'));
console.log(days.filter(() => true), Object.keys(days));
console.log(days.includes(undefined), days.indexOf(undefined));

console.log([...days], days.toSorted());
console.log([3, , 1, undefined].sort());
console.log(days.join('-'), JSON.stringify(days));

delete days[0];
console.log(days, days.length);
console.log(new Array(2), Array.from({ length: 2 }));`,
    see: ['array-literal', 'array-length', 'array-from', 'array-fill', 'op-in', 'op-delete'],
    kw: '희소 배열 sparse array 구멍 hole 빈칸 빈 자리 비어 있는 자리 empty undefined 차이 map 이 안 돌아요 new Array 건너뛰기 삭제',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array#array_methods_and_empty_slots',
  },
] satisfies JsEntry[]

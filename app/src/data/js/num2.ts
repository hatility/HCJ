// 숫자 · Math · 날짜 (둘째 파일): 자릿수와 진법, 소수 오차, 수학 함수, 요일과 시간대를 다뤄요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'to-precision', name: 'num.toPrecision()', ko: '유효 숫자 맞추기', cat: 'number', lv: 3, kind: 'method',
    easy: "숫자를 앞에서부터 정한 자릿수만 남기고 반올림한 문자열을 돌려줘요. 18.456 을 세 자리로 맞추면 '18.5' 예요.",
    pro: "인수는 1 부터 100 까지의 유효 숫자 개수예요. toFixed() 가 소수점 아래 자리를 세는 것과 달리, 0 이 아닌 첫 숫자부터 세요. 모자라는 자리는 0 으로 채워서 (18).toPrecision(4) 는 '18.00' 이에요. 맨 앞 숫자가 10 의 몇 제곱 자리인지를 e 라고 하면, e 가 자릿수 이상이거나 -6 보다 작을 때 '1.2e+5' 같은 지수 표기가 나와요. 인수를 안 주면 toString() 과 같고, 범위를 벗어나면 RangeError 예요.",
    tips: [
      '돌려주는 값은 문자열이에요. 다시 계산하려면 Number() 로 바꿔요.',
      "(18.456).toPrecision(1) 은 '2e+1' 이에요. 자릿수를 너무 줄이면 지수 꼴이 되니 화면에 쓰기 전에 확인해요.",
      '사람에게 보여 줄 글자는 Intl.NumberFormat 의 maximumSignificantDigits 로 만들면 지수 꼴 없이 나와요.',
    ],
    sig: 'num.toPrecision(precision)', params: [['precision', '남길 유효 숫자 개수(1~100). 안 주면 toString() 과 같아요']], ret: '자릿수를 맞춘 문자열',
    code: `const temp = 18.456;
console.log(temp.toPrecision(3));
console.log(temp.toPrecision(2), temp.toPrecision(1));
console.log((18).toPrecision(4));

const rain = 0.00456;
console.log(rain.toPrecision(2), rain.toFixed(2));

const budget = 123456;
console.log(budget.toPrecision(2));
console.log(Number(budget.toPrecision(2)));
console.log(typeof temp.toPrecision(3));`,
    see: ['to-fixed', 'to-string-radix', 'intl-number-format', 'math-round', 'number-convert', 'to-exponential'],
    kw: '유효 숫자 유효숫자 자릿수 반올림 지수 표기 과학적 표기법 e+ significant digits 투프리시전',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Number/toPrecision',
  },
  {
    id: 'to-string-radix', name: 'num.toString(2)', ko: '다른 진법으로 쓰기', cat: 'number', lv: 2, kind: 'method',
    easy: '숫자를 2진수나 16진수 같은 다른 진법의 문자열로 바꿔요. (255).toString(16) 은 ff, (5).toString(2) 는 101 이에요.',
    pro: "radix 는 2 부터 36 까지이고, 안 주면 10 이에요. 10 이 넘는 진법은 a 부터 z 까지의 소문자로 자리를 적어요. 음수는 앞에 - 만 붙여서 (-5).toString(2) 는 '-101' 이고, 2의 보수 꼴이 아니에요. 소수도 바꾸지만 0.1 처럼 그 진법으로 끝나지 않는 수는 자릿수가 길게 나와요. 거꾸로 읽을 때는 parseInt(글자, 진법) 을 써요. radix 가 범위를 벗어나면 RangeError 예요.",
    tips: [
      '255.toString(16) 은 점을 소수점으로 읽어서 문법 오류예요. (255).toString(16) 처럼 괄호로 감싸요.',
      "자릿수를 맞추려면 padStart 로 앞을 채워요. (5).toString(2).padStart(8, '0') 은 00000101 이에요.",
      '음수의 비트 모양을 보려면 (x >>> 0).toString(2) 처럼 부호 없는 32비트로 바꾼 뒤 바꿔요.',
    ],
    sig: 'num.toString(radix)', params: [['radix', '진법(2~36). 안 주면 10']], ret: '그 진법으로 적은 문자열',
    code: `console.log((255).toString(16), (255).toString(2));
console.log((5).toString(2).padStart(8, '0'));
console.log((35).toString(36), (-5).toString(2));

const hex = (n) => n.toString(16).padStart(2, '0');
console.log('#' + hex(52) + hex(81) + hex(198));
console.log(parseInt('ff', 16), parseInt('101', 2));

console.log((0.5).toString(2));
console.log((0.1).toString(2));
console.log((-5 >>> 0).toString(2));`,
    see: ['parse-int', 'string-pad-start', 'op-bitwise', 'string-convert', 'to-precision', 'css:val-hex', 'make-binary-number'],
    kw: '진법 진수 2진수 이진수 16진수 십육진수 8진수 hex binary radix 색 코드 비트 문자열로 바꾸기 투스트링',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Number/toString',
  },
  {
    id: 'number-is-finite', name: 'Number.isFinite()', ko: '유한한 수인지 알아보기', cat: 'number', lv: 2, kind: 'method',
    easy: '값이 Infinity 나 NaN 이 아닌 보통의 숫자인지 참과 거짓으로 알려 줘요. 계산 결과를 쓰기 전에 탈이 없는지 볼 때 좋아요.',
    pro: "값을 숫자로 바꾸지 않고 그대로 봐요. number 자료형이면서 NaN, Infinity, -Infinity 가 아닐 때만 true 예요. 전역 isFinite() 는 먼저 숫자로 바꾼 뒤 물어서 isFinite('18') 도, isFinite(null) 도 true 예요. 입력값이 쓸 만한 숫자인지 볼 때는 Number() 로 바꾼 다음 Number.isFinite() 로 물어요. NaN 과 무한대를 한 번에 걸러 내지만, 빈 글자는 0 이 되어 통과하니 비었는지는 먼저 봐요.",
    tips: [
      "'18' 같은 문자열은 false 예요. Number() 로 바꾼 뒤에 물어요.",
      '0 으로 나눈 결과는 Infinity 나 NaN 이라서 false 예요. 평균이나 비율을 보여 주기 전에 걸러요.',
      '전역 isFinite() 는 null 과 빈 문자열을 0 으로 바꿔서 true 라고 해요. Number.isFinite() 를 써요.',
    ],
    sig: 'Number.isFinite(value)', params: [['value', '알아볼 값']], ret: '유한한 숫자면 true, 아니면 false',
    code: `console.log(Number.isFinite(18), Number.isFinite(-3.5));
console.log(Number.isFinite(Infinity), Number.isFinite(NaN));
console.log(Number.isFinite(10 / 0), Number.isFinite(0 / 0));

console.log(Number.isFinite('18'), isFinite('18'));
console.log(Number.isFinite(null), isFinite(null));

for (const text of ['18', '맑음', '1e400']) {
  console.log(text, Number.isFinite(Number(text)));
}`,
    see: ['infinity', 'number-is-nan', 'number-is-integer', 'number-convert', 'number-type'],
    kw: '유한 무한대 Infinity 확인 숫자 검사 유효한 숫자 판별 isFinite 전역 NaN 거르기 숫자인지',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Number/isFinite',
  },
  {
    id: 'number-epsilon', name: 'Number.EPSILON', ko: '1 과 다음 수의 차이', cat: 'number', lv: 3, kind: 'prop',
    easy: '1 과, 숫자로 담을 수 있는 1 바로 다음 수의 차이예요. 약 0.0000000000000002 로 아주 작아서 소수 오차를 견줄 때 기준으로 써요.',
    pro: '값은 2의 -52승, 약 2.22e-16 이에요. 1 과 2 사이에서는 두 숫자가 이보다 가깝게 붙을 수 없다는 뜻이에요. 숫자가 커지면 간격도 같은 비율로 커져서 1000 근처의 간격은 약 1.1e-13 이에요. 그래서 Math.abs(a - b) < Number.EPSILON 은 1 안팎의 값에서만 맞아요. 큰 값은 EPSILON 에 값의 크기를 곱해 기준을 늘리거나, 쓰임에 맞는 허용 오차를 따로 정해요.',
    tips: [
      '1000 처럼 큰 값을 EPSILON 그대로 견주면 거의 늘 다르다고 나와요. 값의 크기를 곱해 기준을 늘려요.',
      '돈이나 점수처럼 정확해야 하는 값은 오차를 견주기보다 정수로 바꿔 계산해요.',
      'Number.MIN_VALUE(약 5e-324)는 0 보다 큰 가장 작은 수예요. EPSILON 과 뜻이 달라요.',
    ],
    code: `console.log(Number.EPSILON);
console.log(Number.EPSILON === 2 ** -52);
console.log(1 + Number.EPSILON > 1, 1 + Number.EPSILON / 2 > 1);

const sum = 0.1 + 0.2;
console.log(sum === 0.3, Math.abs(sum - 0.3) < Number.EPSILON);

const big = 1000.1 + 1000.2;
console.log(big, Math.abs(big - 2000.3) < Number.EPSILON);

function near(a, b) {
  const scale = Math.max(Math.abs(a), Math.abs(b));
  return Math.abs(a - b) <= Number.EPSILON * scale;
}
console.log(near(sum, 0.3), near(big, 2000.3));`,
    see: ['floating-point', 'number-type', 'math-abs', 'number-max-safe', 'infinity'],
    kw: '엡실론 입실론 오차 허용 오차 소수 비교 거의 같은지 부동소수점 비교 machine epsilon',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Number/EPSILON',
  },
  {
    id: 'floating-point', name: '부동소수점 오차', ko: '소수 계산의 작은 오차', cat: 'number', lv: 2, kind: 'idea',
    easy: '컴퓨터는 숫자를 2진수로 담아서 0.1 같은 소수를 정확히 담지 못해요. 그래서 0.1 + 0.2 가 0.30000000000000004 처럼 아주 조금 어긋나요.',
    pro: '숫자는 IEEE 754 배정밀도라서 2진수 53자리만큼만 담아요. 0.1 과 0.2 는 2진수로 끝나지 않아 가장 가까운 값으로 반올림되고, 더하면 그 차이가 드러나요. 같은 방식을 쓰는 다른 언어에서도 똑같이 일어나요. 다루는 법은 셋이에요. 보여 줄 때만 toFixed() 로 반올림하고, 견줄 때는 차이가 허용 오차보다 작은지 보고, 돈처럼 정확해야 하면 가장 작은 단위의 정수로 계산해요.',
    tips: [
      '소수를 === 로 견주지 말아요. Math.abs(a - b) < 1e-9 처럼 허용 오차를 정해 견줘요.',
      '반올림은 보여 줄 때 한 번만 해요. 계산 중간마다 반올림하면 오차가 오히려 쌓여요.',
      '0.5 나 0.75 처럼 2진수로 끝나는 소수는 오차 없이 담겨요. 문제는 0.1 같은 수예요.',
    ],
    code: `console.log(0.1 + 0.2, 0.1 + 0.2 === 0.3);
console.log(0.3 - 0.1, 1.1 * 3);
console.log((0.1).toFixed(20));

let rain = 0;
for (let i = 0; i < 10; i++) {
  rain += 0.1;
}
console.log(rain, rain === 1);
console.log(rain.toFixed(1), Math.abs(rain - 1) < 1e-9);

const mm = [0.1, 0.2];
const tenths = mm.map((x) => Math.round(x * 10));
console.log(tenths, (tenths[0] + tenths[1]) / 10);`,
    see: ['number-type', 'number-epsilon', 'to-fixed', 'math-round', 'intl-number-format', 'bigint', 'math-sum-precise', 'math-fround'],
    kw: '부동소수점 소수점 오차 0.1+0.2 0.30000000000000004 반올림 오차 IEEE 754 float 정밀도 돈 계산 금액 계산',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Number#number_encoding',
  },
  {
    id: 'math-ceil', name: 'Math.ceil()', ko: '올림하기', cat: 'number', lv: 2, kind: 'method',
    easy: '소수 부분이 조금이라도 있으면 위의 정수로 올려요. 3.1 도 4 가 되고, 3 은 그대로 3 이에요. 모자라지 않게 셀 때 써요.',
    pro: 'x 보다 크거나 같은 정수 가운데 가장 작은 것을 돌려줘요. 음수에서는 0 쪽으로 가서 -3.7 은 -3 이고, -0.5 는 -0 이 돼요. Math.ceil(x) 는 -Math.floor(-x) 와 같아요. 1만 원 단위로 올리려면 단위로 나눠 올린 뒤 다시 곱해요. 곱셈이나 나눗셈의 작은 오차 때문에 한 칸 더 올라갈 수 있으니, 금액은 원 단위 정수로 계산해요.',
    tips: [
      'Math.ceil(1.1 * 100) 은 111 이에요. 1.1 * 100 이 110.00000000000001 이라서예요.',
      '쪽수는 Math.ceil(전체 개수 / 한 쪽 개수) 로 구해요. 남는 몇 개도 한 쪽을 차지해요.',
      '-0.5 를 올리면 -0 이 나와요. 글자로 바꾸면 0 이지만 Object.is(-0, 0) 은 false 예요.',
    ],
    sig: 'Math.ceil(x)', params: [['x', '올릴 숫자']], ret: 'x 보다 크거나 같은 가장 작은 정수',
    code: `console.log(Math.ceil(3.1), Math.ceil(3), Math.ceil(-3.7));

const photos = 23;
const perPage = 10;
console.log('사진 쪽수:', Math.ceil(photos / perPage));

const cost = 123400;
console.log('만 원 단위로:', Math.ceil(cost / 10000) * 10000);

console.log(1.1 * 100, Math.ceil(1.1 * 100));
console.log(Math.ceil(-0.5), Object.is(Math.ceil(-0.5), -0));`,
    see: ['math-floor', 'math-round', 'math-trunc', 'floating-point', 'op-arithmetic'],
    kw: '올림 천장 실링 위로 올리기 페이지 수 쪽수 몇 장 단위 올림 ceiling 만 원 단위',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/ceil',
  },
  {
    id: 'math-min', name: 'Math.min()', ko: '가장 작은 값 고르기', cat: 'number', lv: 2, kind: 'method',
    easy: '넣은 숫자 가운데 가장 작은 값을 돌려줘요. 배열은 ... 으로 펼쳐 넣어요. 가장 낮은 기온이나 가장 싼 값을 찾을 때 써요.',
    pro: '인수를 숫자로 바꾼 뒤 견줘요. 그래서 null 은 0 이 되고, undefined 나 숫자가 아닌 글자가 하나라도 있으면 NaN 이에요. 인수가 없으면 Infinity 예요. -0 을 0 보다 작게 쳐서 Math.min(0, -0) 은 -0 이에요. Date 를 넣으면 밀리초로 바꿔 견주니, 가장 이른 날짜는 new Date(Math.min(...dates)) 로 다시 만들어요.',
    tips: [
      '값에 null 이 섞이면 0 으로 쳐요. 나머지가 모두 양수면 가장 작은 값이 0 이 돼 버리니 먼저 걸러 내요.',
      '이름과 달리 위쪽 끝을 막는 것은 min 이에요. Math.min(x, 100) 은 x 가 100 을 넘지 않게 해요.',
      '객체 배열은 map 으로 숫자만 뽑아 펼쳐요. 어느 객체였는지도 알려면 reduce 로 찾아요.',
    ],
    sig: 'Math.min(...values)', params: [['...values', '견줄 숫자들. 몇 개든 넣어요']], ret: '가장 작은 숫자. 인수가 없으면 Infinity',
    code: `const lows = [-3, 2, -1, 5];
console.log(Math.min(...lows));

const trips = [
  { city: '부산', cost: 180000 },
  { city: '전주', cost: 95000 },
  { city: '강릉', cost: 120000 },
];
console.log(Math.min(...trips.map((t) => t.cost)));
const cheap = trips.reduce((a, b) => (b.cost < a.cost ? b : a));
console.log(cheap.city);

console.log(Math.min(5, null), Math.min(5, undefined), Math.min());
console.log(Math.min(130, 100));

const days = [new Date('2026-12-24'), new Date('2026-12-20')];
console.log(new Date(Math.min(...days)).toISOString());`,
    see: ['math-max', 'op-spread', 'array-reduce', 'math-ceil', 'infinity', 'date-diff'],
    kw: '최솟값 최소 가장 작은 수 제일 작은 값 최저 기온 가장 싼 상한 위쪽 제한 clamp 민',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/min',
  },
  {
    id: 'math-sqrt', name: 'Math.sqrt()', ko: '제곱근 구하기', cat: 'number', lv: 2, kind: 'method', tok: ['sqrt', 'cbrt'],
    easy: '제곱해서 그 수가 되는 양수, 곧 제곱근을 돌려줘요. Math.sqrt(9) 는 3 이에요. 두 곳 사이의 거리를 잴 때 자주 써요.',
    pro: '0 이상의 수는 0 이상의 제곱근을 돌려주고, 음수는 NaN 이에요. 숫자가 아닌 값은 먼저 숫자로 바꿔요. x ** 0.5 로도 구할 수 있지만 Math.sqrt() 쪽이 뜻이 분명해요. 세제곱근은 Math.cbrt() 로 구하고, 이것은 음수에도 답을 줘요. 두 점 사이의 거리는 Math.sqrt(dx * dx + dy * dy) 로 구하거나, 같은 일을 하는 Math.hypot(dx, dy) 를 써요.',
    tips: [
      '음수를 넣으면 NaN 이에요. 넣기 전에 값이 0 이상인지 확인해요.',
      'Math.sqrt(2) * Math.sqrt(2) 는 2 가 아니라 2.0000000000000004 예요. 제곱근에도 소수 오차가 있어요.',
      '정수 n 이 제곱수인지는 Number.isInteger(Math.sqrt(n)) 로 알아봐요. 아주 큰 수에서는 틀릴 수 있어요.',
    ],
    sig: 'Math.sqrt(x)', params: [['x', '제곱근을 구할 수. 0 이상이어야 해요']], ret: '제곱근 (음수면 NaN)',
    code: `console.log(Math.sqrt(9), Math.sqrt(2));
console.log(Math.sqrt(0), Math.sqrt(-4));
console.log(Math.sqrt(2) * Math.sqrt(2));
console.log(Number.isInteger(Math.sqrt(49)), Number.isInteger(Math.sqrt(50)));

const dx = 30;
const dy = 40;
console.log('거리:', Math.sqrt(dx * dx + dy * dy), 'km');

const area = 2500;
console.log('한 변:', Math.sqrt(area), 'm');
console.log(Math.cbrt(27), Math.cbrt(-8));`,
    see: ['math-pow', 'math-hypot', 'math-abs', 'floating-point', 'number-is-integer', 'math-cbrt'],
    kw: '제곱근 루트 root 스퀘어루트 √ 거리 피타고라스 cbrt 세제곱근 제곱수',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/sqrt',
  },
  {
    id: 'math-sign', name: 'Math.sign()', ko: '부호 알아보기', cat: 'number', lv: 3, kind: 'method',
    easy: '수가 양수면 1, 음수면 -1, 0 이면 0 을 돌려줘요. 기온이 올랐는지 내렸는지처럼 크기는 빼고 방향만 알고 싶을 때 써요.',
    pro: "양수는 1, 음수는 -1, 0 은 0, -0 은 -0, NaN 은 NaN 이에요. 숫자가 아닌 값은 먼저 숫자로 바꿔서 Math.sign('-3') 은 -1 이에요. 크기와 부호를 나눠 다룰 때 써요. 부호를 떼고 계산한 뒤 Math.sign(x) 를 곱하면 부호가 돌아와요. 이렇게 하면 Math.round(-2.5) 가 -2 인 것과 달리, 음수도 0 에서 먼 쪽으로 반올림할 수 있어요.",
    tips: [
      'Math.sign(-0) 은 -0 이에요. === 0 으로 물으면 0 과 -0 모두 true 예요.',
      '돌려주는 값은 참이나 거짓이 아니라 숫자예요. if 에 그대로 넣으면 0 과 NaN 이 거짓으로 읽혀요.',
      '양수인지만 볼 때는 x > 0 이 더 쉬워요. sign 은 부호를 다른 값에 곱해 쓸 때 알맞아요.',
    ],
    sig: 'Math.sign(x)', params: [['x', '부호를 알아볼 숫자']], ret: '1, -1, 0, -0, NaN 가운데 하나',
    code: `console.log(Math.sign(18), Math.sign(-3), Math.sign(0));
console.log(Math.sign(-0), Math.sign('-5'), Math.sign('맑음'));

const change = { 1: '올랐어요', '-1': '내렸어요', 0: '그대로예요' };
for (const diff of [3, -2, 0]) {
  console.log(diff, change[Math.sign(diff)]);
}

const roundAway = (x) => Math.sign(x) * Math.round(Math.abs(x));
console.log(Math.round(-2.5), roundAway(-2.5));`,
    see: ['math-abs', 'math-round', 'number-type', 'object-is', 'op-ternary'],
    kw: '부호 양수 음수 판별 플러스 마이너스 방향 증감 올랐는지 내렸는지 사인 signum',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/sign',
  },
  {
    id: 'math-hypot', name: 'Math.hypot()', ko: '빗변의 길이', cat: 'number', lv: 3, kind: 'method',
    easy: '넣은 수를 하나씩 제곱해 더한 뒤 제곱근을 구해요. 가로 3, 세로 4 면 5 처럼, 두 점 사이의 곧은 거리를 잴 때 써요.',
    pro: 'Math.hypot(a, b) 는 a² + b² 의 제곱근이고, 수를 몇 개든 넣을 수 있어서 3차원 거리도 구해요. 직접 제곱하면 아주 큰 수는 Infinity 로, 아주 작은 수는 0 으로 넘칠 수 있어요. hypot 은 그런 넘침을 피해서 계산해요. 인수에 Infinity 가 있으면 Infinity, 그렇지 않고 NaN 이 있으면 NaN 이에요. 인수가 없으면 0 이에요.',
    tips: [
      '위도와 경도는 평면 좌표가 아니라서 hypot 으로 재면 실제 거리와 달라요. 지구 위의 거리는 따로 계산해요.',
      '거리를 견주기만 할 때는 제곱한 합끼리 견줘도 돼요. 제곱근을 구하지 않아도 크기 차례는 같아요.',
      'Math.hypot(-3) 처럼 하나만 넣으면 절댓값이 나와요.',
    ],
    sig: 'Math.hypot(...values)', params: [['...values', '제곱해서 더할 숫자들. 몇 개든 넣어요']], ret: '제곱한 합의 제곱근',
    code: `console.log(Math.hypot(3, 4));
console.log(Math.hypot(1, 2, 2));
console.log(Math.hypot(-3), Math.hypot());

const seoul = { x: 0, y: 0 };
const gangneung = { x: 160, y: 30 };
const dx = gangneung.x - seoul.x;
const dy = gangneung.y - seoul.y;
console.log('지도 위 거리:', Math.hypot(dx, dy).toFixed(1));

const big = 1e200;
console.log(Math.hypot(big, big));
console.log(Math.sqrt(big * big + big * big));`,
    see: ['math-sqrt', 'math-pow', 'math-trig', 'math-abs', 'canvas-2d'],
    kw: '피타고라스 빗변 거리 두 점 사이 거리 대각선 벡터 길이 크기 hypotenuse 하이팟 유클리드',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/hypot',
  },
  {
    id: 'math-log', name: 'Math.log() · log2() · log10()', ko: '로그 구하기', cat: 'number', lv: 3, kind: 'method', tok: ['log2', 'log10', 'log1p'],
    easy: '어떤 수가 밑을 몇 번 곱한 값인지, 곧 로그를 구해요. Math.log10(1000) 은 3, Math.log2(8) 도 3 이에요. 몇 번 곱하거나 나눠야 하는지 셀 때 써요.',
    pro: 'Math.log() 는 밑이 e(약 2.718)인 자연로그이고, log2() 와 log10() 은 밑이 2 와 10 이에요. 다른 밑은 Math.log(x) / Math.log(밑) 으로 구해요. 1 은 0, 0 은 -Infinity, 음수는 NaN 이에요. 거꾸로 하는 셈은 Math.exp(x), 2 ** x, 10 ** x 예요. 0 에 아주 가까운 x 로 log(1 + x) 를 구할 때는 Math.log1p(x) 가 더 정확해요.',
    tips: [
      'Math.log() 는 log10 이 아니라 자연로그예요. Math.log(100) 은 2 가 아니라 4.605… 예요.',
      '밑으로 나눠 구한 로그에는 오차가 생겨요. Math.log(1000) / Math.log(10) 은 2.9999999999999996 이에요.',
      '정수의 자릿수는 String(n).length 가 단순하고 정확해요. 로그는 크기의 단계를 볼 때 써요.',
    ],
    sig: 'Math.log(x) · Math.log2(x) · Math.log10(x)', params: [['x', '로그를 구할 양수']], ret: '로그 값 (0 이면 -Infinity, 음수면 NaN)',
    code: `console.log(Math.log10(1000), Math.log2(8), Math.log(Math.E));
console.log(Math.log(100));
console.log(Math.log(1), Math.log(0), Math.log(-1));

const logBase = (x, base) => Math.log(x) / Math.log(base);
console.log(logBase(1000, 10), logBase(81, 3));

const width = 4000;
const times = Math.ceil(Math.log2(width / 500));
console.log('500 이하로 반씩 줄인 횟수:', times);

const budget = 1250000;
console.log(Math.floor(Math.log10(budget)) + 1, String(budget).length);`,
    see: ['math-pow', 'math-sqrt', 'math-pi', 'floating-point', 'number-type', 'math-exp', 'math-log1p'],
    kw: '로그 자연로그 상용로그 ln log2 log10 밑 지수 e 오일러 수 exp log1p 몇 번 곱해야',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/log',
  },
  {
    id: 'math-trig', name: 'Math.sin() · cos() · atan2()', ko: '삼각 함수', cat: 'number', lv: 3, kind: 'method', tok: ['sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'atan2'],
    easy: '각도로 사인, 코사인 값을 구하거나, 좌표에서 각도를 구해요. 각도는 도가 아니라 라디안으로 넣어요. 원을 따라 놓거나 방향을 잴 때 써요.',
    pro: 'sin(), cos(), tan() 은 라디안을 받아요. 도는 도 * Math.PI / 180 으로 바꾸고, 되돌릴 때는 라디안 * 180 / Math.PI 를 해요. asin(), acos(), atan() 은 거꾸로 값에서 각도를 구해요. Math.atan2(y, x) 는 원점에서 점 (x, y) 를 향한 각도를 -π 부터 π 까지로 돌려줘요. x 가 0 이거나 음수여도 어느 쪽인지 가려 주니, 방향을 잴 때는 atan(y / x) 대신 atan2 를 써요.',
    tips: [
      'atan2 는 y 를 먼저 받아요. atan2(x, y) 로 바꿔 넣으면 엉뚱한 각도가 나와요.',
      'Math.cos(Math.PI / 2) 는 0 이 아니라 6.123233995736766e-17 이에요. 결과는 반올림해서 써요.',
      '화면 좌표는 y 가 아래로 갈수록 커져요. 수학 그림과 위아래가 뒤집히니 y 의 부호를 바꿔 생각해요.',
    ],
    sig: 'Math.sin(rad) · Math.cos(rad) · Math.atan2(y, x)', params: [['rad', '각도(라디안). 도 * Math.PI / 180'], ['y, x', 'atan2 에 주는 점의 좌표. y 가 먼저']], ret: 'sin 과 cos 은 -1 부터 1, atan2 는 -π 부터 π 까지의 라디안',
    code: `const toRad = (deg) => deg * Math.PI / 180;
const toDeg = (rad) => rad * 180 / Math.PI;

console.log(Math.sin(toRad(30)).toFixed(2), Math.cos(toRad(60)).toFixed(2));
console.log(Math.cos(Math.PI / 2));

const r = 100;
for (const deg of [0, 90, 180]) {
  const x = Math.round(r * Math.cos(toRad(deg)));
  const y = Math.round(r * Math.sin(toRad(deg)));
  console.log(\`\${deg}도: x \${x}, y \${y}\`);
}

console.log(toDeg(Math.atan2(1, 1)), toDeg(Math.atan2(-1, -1)));
console.log(toDeg(Math.atan(-1 / -1)));`,
    see: ['math-pi', 'math-hypot', 'math-sqrt', 'canvas-2d', 'css:fn-trig', 'math-hyperbolic', 'make-firework', 'math-inverse-trig'],
    kw: '삼각함수 사인 코사인 탄젠트 아크탄젠트 라디안 각도 회전 원 방향 radian 도 바꾸기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/sin',
  },
  {
    id: 'date-day-of-week', name: 'date.getDay()', ko: '요일 알아보기', cat: 'date', lv: 2, kind: 'method',
    easy: '날짜가 무슨 요일인지 0 부터 6 까지의 숫자로 알려 줘요. 0 이 일요일, 6 이 토요일이라서 요일 이름 배열에서 꺼내 써요.',
    pro: "getDay() 는 사용자의 시간대로, getUTCDay() 는 UTC 로 요일을 세요. 한 주를 일요일부터 세니, 월요일을 0 으로 세려면 (getDay() + 6) % 7 로 바꿔요. 요일 이름은 toLocaleDateString('ko-KR', { weekday: 'long' }) 으로도 얻어요. '2026-12-20' 처럼 날짜만 적은 문자열은 UTC 0시로 읽히니, 그 요일은 getUTCDay() 로 물어야 어디서나 같아요. 요일을 바꾸는 setDay() 는 없어서 setDate() 로 날을 옮겨요.",
    tips: [
      '주말인지는 day === 0 || day === 6 으로 물어요. 토요일과 일요일이 양 끝에 있어요.',
      "new Date('2026-12-20').getDay() 는 UTC 보다 늦은 서쪽 나라에서 전날의 요일이 나와요.",
      '요일 이름을 여러 언어로 보여 줘야 하면 배열 대신 Intl 의 weekday 를 써요.',
    ],
    sig: 'date.getDay()', ret: '요일 숫자. 0 일요일부터 6 토요일까지',
    code: `const trip = new Date(2026, 11, 20);
const day = trip.getDay();
const names = ['일', '월', '화', '수', '목', '금', '토'];
console.log(day, names[day] + '요일');
console.log(trip.toLocaleDateString('ko-KR', { weekday: 'long' }));

console.log(day === 0 || day === 6 ? '주말' : '평일');
console.log('월요일부터 센 차례:', (day + 6) % 7);
console.log(new Date('2026-12-20').getUTCDay());

const monday = new Date(trip);
// 오늘이 월요일이면 0 이 나오니 다음 주 월요일(7일 뒤)로 해요
monday.setDate(trip.getDate() + ((8 - day) % 7 || 7));
console.log(\`다음 월요일: \${monday.getMonth() + 1}월 \${monday.getDate()}일\`);`,
    see: ['date-get', 'date-add', 'date-to-locale', 'intl-date-time-format', 'date-utc'],
    kw: '요일 무슨 요일 주말 평일 월요일 일요일 getUTCDay weekday 요일 구하기 다음 주',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Date/getDay',
  },
  {
    id: 'date-add', name: '날짜 더하고 빼기', ko: '며칠 뒤와 며칠 전', cat: 'date', lv: 2, kind: 'idea',
    easy: '며칠 뒤나 몇 달 뒤의 날짜는 날짜를 복사한 뒤 일이나 월 칸에 더해서 구해요. 달이나 해가 넘어가도 Date 가 알아서 맞춰 줘요.',
    pro: '날짜 칸으로 더하는 법과 밀리초로 더하는 법이 있어요. setDate(getDate() + n) 은 달력의 날을 옮겨서, 일광 절약 시간이 바뀌는 날에도 같은 시각을 지켜요. getTime() + n * 86400000 은 정확히 24시간씩 더해서, 그런 날에는 시각이 한 시간 어긋날 수 있어요. 시간과 분은 밀리초로 더해도 돼요. 1월 31일에 한 달을 더하면 2월 31일이 없어 3월로 넘어가니, 그달의 마지막 날로 맞춰 줘요.',
    tips: [
      '빼기는 음수를 더하면 돼요. setDate(getDate() - 7) 은 일주일 전이에요.',
      '날 단위는 setDate 로 더해요. 86400000 밀리초를 더하면 일광 절약 시간이 있는 곳에서 시각이 어긋나요.',
      '함수 안에서는 new Date(date) 로 복사한 뒤 바꿔요. 받은 날짜를 그대로 바꾸면 부른 쪽의 값도 바뀌어요.',
    ],
    code: `function addDays(date, days) {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}
function addMonths(date, months) {
  const copy = new Date(date);
  const month = date.getMonth() + months;
  const last = new Date(date.getFullYear(), month + 1, 0).getDate();
  copy.setMonth(month, Math.min(date.getDate(), last));
  return copy;
}
const show = (d) => \`\${d.getFullYear()}.\${d.getMonth() + 1}.\${d.getDate()}\`;

const trip = new Date(2026, 11, 30);
console.log(show(addDays(trip, 3)), show(addDays(trip, -7)), show(trip));
console.log(show(addMonths(new Date(2026, 0, 31), 1)));

const start = new Date(2026, 11, 20, 9, 30);
const end = new Date(start.getTime() + 90 * 60 * 1000);
console.log(\`\${end.getHours()}시 \${end.getMinutes()}분\`);`,
    see: ['date-set', 'date-diff', 'date-day-of-week', 'date-utc', 'date-new', 'temporal-plain-date', 'make-age'],
    kw: '날짜 더하기 날짜 빼기 며칠 뒤 며칠 전 일주일 뒤 한 달 뒤 다음 달 말일 날짜 계산 add days',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Date/setDate',
  },
  {
    id: 'date-parse', name: 'Date.parse()', ko: '날짜 글자 읽기', cat: 'date', lv: 3, kind: 'method', tok: [],
    easy: "'2026-12-20T09:30:00+09:00' 같은 날짜 문자열을 읽어서, 1970년부터 흐른 밀리초 숫자로 돌려줘요. 읽지 못하면 NaN 이에요.",
    pro: "new Date(문자열) 과 같은 규칙으로 읽고, Date 대신 밀리초 숫자를 돌려줘요. 표준으로 꼭 읽어야 하는 것은 ISO 꼴(YYYY-MM-DDTHH:mm:ss.sssZ)과 toString(), toUTCString() 이 만든 글자뿐이에요. ISO 꼴에 날짜만 있으면 UTC 로, 시각이 있고 Z 나 +09:00 이 없으면 지역 시각으로 읽어요. '2026/12/20' 이나 '12월 20일' 같은 다른 꼴은 브라우저마다 다르게 읽거나 NaN 이 될 수 있어요.",
    tips: [
      '서버와 날짜를 주고받을 때는 ISO 꼴로 맞춰요. 어느 브라우저에서나 같게 읽어요.',
      "'2026-12-20' 은 UTC 0시, '2026-12-20T00:00' 은 지역 0시예요. 시각이 붙는지에 따라 달라져요.",
      "사람이 적은 '2026.12.20' 같은 글자는 직접 나눠 숫자로 만든 뒤 Date.UTC() 나 new Date() 에 넣어요.",
    ],
    sig: 'Date.parse(string)', params: [['string', '날짜를 적은 문자열. ISO 꼴이 가장 안전해요']], ret: '1970-01-01 00:00 UTC 부터 흐른 밀리초 (못 읽으면 NaN)',
    code: `const seoul = Date.parse('2026-12-20T09:30:00+09:00');
const utc = Date.parse('2026-12-20T00:30:00Z');
console.log(seoul, seoul === utc);

const dateOnly = Date.parse('2026-12-20');
console.log(new Date(dateOnly).toISOString());

console.log(Date.parse('맑음'), Number.isNaN(Date.parse('내일')));

const text = '2026.12.20';
const [y, m, d] = text.split('.').map(Number);
console.log(new Date(Date.UTC(y, m - 1, d)).toISOString());`,
    see: ['date-new', 'date-to-iso-string', 'date-utc', 'date-timezone', 'json-parse'],
    kw: '날짜 파싱 날짜 문자열 변환 문자열을 날짜로 ISO 8601 읽기 해석 Invalid Date 타임스탬프',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Date/parse',
  },
  {
    id: 'date-utc', name: 'Date.UTC()', ko: 'UTC 로 날짜 만들기', cat: 'date', lv: 3, kind: 'method',
    easy: '연, 월, 일, 시각을 UTC(세계 표준시)로 읽어서 밀리초 숫자로 돌려줘요. 사는 곳의 시간대와 상관없이 늘 같은 값이 나와요.',
    pro: 'new Date(연, 월, 일) 과 넣는 꼴이 같지만, 지역 시간대가 아니라 UTC 로 읽고 Date 대신 밀리초 숫자를 돌려줘요. 월은 0 부터 세고, 넘치는 값은 다음 칸으로 넘어가요. 연도가 0 부터 99 사이면 1900 을 더해 읽어요. new Date(Date.UTC(…)) 로 만들고 getUTCDate() 같은 UTC 메서드로 꺼내면, 어느 시간대에서 돌려도 같은 결과가 나와요. 날짜만 다루는 계산에 알맞아요.',
    tips: [
      'Date.UTC 로 만든 날짜를 getDate() 같은 지역 메서드로 꺼내면 시간대만큼 어긋나요. getUTCDate() 로 짝을 맞춰요.',
      'UTC 에는 일광 절약 시간이 없어서, 날 수를 셀 때 하루가 23시간이 되는 일이 없어요.',
      '연도에 26 처럼 두 자리를 넣으면 1926년이 돼요. 연도는 네 자리로 적어요.',
    ],
    sig: 'Date.UTC(year, monthIndex, day, hours, minutes, seconds, ms)', params: [['year', '연도. 0~99 면 1900 을 더해요'], ['monthIndex', '월. 0 이 1월이고, 안 주면 0'], ['day, hours, minutes, seconds, ms', '일과 시각. 안 주면 일은 1, 나머지는 0']], ret: '1970-01-01 00:00 UTC 부터 흐른 밀리초 (숫자)',
    code: `const ms = Date.UTC(2026, 11, 20);
console.log(ms);
console.log(new Date(ms).toISOString());

const trip = new Date(Date.UTC(2026, 11, 20, 0, 30));
console.log(trip.getUTCMonth() + 1, trip.getUTCDate(), trip.getUTCHours());

const DAY = 24 * 60 * 60 * 1000;
const nights = (Date.UTC(2026, 11, 23) - Date.UTC(2026, 11, 20)) / DAY;
console.log(\`\${nights}박 \${nights + 1}일\`);

console.log(new Date(Date.UTC(2026, 11, 32)).toISOString());
console.log(new Date(Date.UTC(26, 0, 1)).getUTCFullYear());`,
    see: ['date-new', 'date-parse', 'date-timezone', 'date-diff', 'date-to-iso-string', 'date-get-utc'],
    kw: 'UTC 세계 표준시 협정 세계시 그리니치 시간대 무관 타임스탬프 getUTCDate getUTCDay 날짜 계산',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Date/UTC',
  },
  {
    id: 'date-timezone', name: 'date.getTimezoneOffset()', ko: 'UTC 와의 시차', cat: 'date', lv: 3, kind: 'method',
    easy: '이 컴퓨터의 시각이 UTC(세계 표준시)와 몇 분 차이 나는지 돌려줘요. 한국은 UTC 보다 9시간 빨라서 -540 이에요.',
    pro: '값은 UTC 에서 지역 시각을 뺀 분이라서, UTC 보다 앞선 동쪽 나라는 음수예요. Date 는 시간대 없이 밀리초 하나만 담고, 지역 메서드가 꺼낼 때 사용자 컴퓨터의 시간대를 따라요. 일광 절약 시간을 쓰는 곳은 날짜마다 값이 달라서, 알고 싶은 날짜의 객체에 물어요. 다른 도시의 시각은 toLocaleString() 에 timeZone 을 줘서 보고, 사용자의 시간대 이름은 Intl.DateTimeFormat().resolvedOptions().timeZone 으로 알아요.',
    tips: [
      '부호가 거꾸로예요. 한국(UTC+9)은 540 이 아니라 -540 이에요.',
      '시차가 30분이나 45분 단위인 곳도 있어요. 시간으로 나눠 정수로 자르지 말고 분으로 다뤄요.',
      '서버에는 toISOString() 처럼 UTC 로 보내고, 보여 줄 때만 사용자의 시간대로 바꿔요.',
    ],
    sig: 'date.getTimezoneOffset()', ret: 'UTC 에서 지역 시각을 뺀 분 (한국은 -540)',
    code: `const start = new Date('2026-12-20T09:30:00+09:00');
const options = { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' };
const timeIn = (timeZone) =>
  start.toLocaleTimeString('ko-KR', { ...options, timeZone });
console.log('서울', timeIn('Asia/Seoul'));
console.log('런던', timeIn('Europe/London'));

const local = new Date(2026, 11, 20, 9, 30);
const diff = (local.getTime() - Date.UTC(2026, 11, 20, 9, 30)) / 60000;
console.log(diff === local.getTimezoneOffset());

function toLabel(offset) {
  const sign = offset > 0 ? '-' : '+';
  const hh = String(Math.floor(Math.abs(offset) / 60)).padStart(2, '0');
  const mm = String(Math.abs(offset) % 60).padStart(2, '0');
  return \`UTC\${sign}\${hh}:\${mm}\`;
}
console.log(toLabel(-540), toLabel(-330), toLabel(300));`,
    see: ['date-utc', 'date-to-iso-string', 'intl-date-time-format', 'date-to-locale', 'date-parse', 'temporal-zoned-date-time'],
    kw: '시간대 타임존 시차 UTC 오프셋 한국 시간 KST GMT 세계 시각 Asia/Seoul timeZone 일광 절약 시간 서머타임',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Date/getTimezoneOffset',
  },
] satisfies JsEntry[]

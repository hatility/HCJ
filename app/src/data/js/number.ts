// 숫자 · Math · 날짜: 숫자를 계산하고 다듬고, 날짜와 시간을 다뤄요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'number-type', name: '숫자', ko: '숫자 자료형', cat: 'number', lv: 1, kind: 'idea',
    easy: '자바스크립트는 정수와 소수를 나누지 않고 모두 하나의 숫자(Number)로 다뤄요. 18 도, -3 도, 0.5 도 같은 종류예요.',
    pro: '숫자는 IEEE 754 배정밀도(64비트) 부동소수점이에요. 2진수로 담기 때문에 0.1 같은 소수는 정확히 담지 못해요. 그래서 0.1 + 0.2 는 0.30000000000000004 예요. 정수는 -(2^53 - 1) 부터 2^53 - 1 까지만 정확해요. 특별한 값으로 Infinity, -Infinity, NaN 이 있고 -0 도 따로 있어요. 18 과 18.0 은 같은 값이에요.',
    tips: ['소수끼리 === 로 견주면 어긋나요. 차이가 아주 작은지로 견주거나, 정수로 바꿔 견줘요.', '돈은 원처럼 가장 작은 단위의 정수로 계산해요. 소수 계산은 오차가 쌓여요.', '큰 수는 120_000 처럼 밑줄로 끊어 써도 돼요. 값은 120000 과 같아요.'],
    code: `const temp = 18;
const rain = 0.5;
console.log(typeof temp, typeof rain);
console.log(18 === 18.0, Number.isInteger(rain));

console.log(0.1 + 0.2);
console.log(0.1 + 0.2 === 0.3);
console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON);

const budget = 120_000;
console.log(budget, 1e3, 0xff);`,
    see: ['types', 'op-arithmetic', 'to-fixed', 'infinity', 'number-max-safe', 'bigint'],
    kw: '넘버 정수 소수 실수 부동소수점 float integer double 숫자형 소수 오차 EPSILON 숫자 구분 기호',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Number',
  },
  {
    id: 'number-convert', name: 'Number()', ko: '숫자로 바꾸기', cat: 'number', lv: 2, kind: 'func',
    easy: "문자열이나 다른 값을 숫자로 바꿔요. 입력 칸에서 받은 '18' 은 글자라서, Number() 로 바꿔야 계산할 수 있어요.",
    pro: "값 전체를 숫자로 읽어요. 앞뒤 공백은 무시하지만, 숫자가 아닌 글자가 하나라도 섞이면 NaN 이에요. 빈 문자열과 null 은 0, undefined 는 NaN, true 는 1 이에요. '0x10' 같은 16진수와 '1e3' 같은 지수 표기도 읽어요. 단항 + 연산자도 똑같이 바꾸지만, BigInt 에 쓰면 TypeError 가 나요. new Number() 는 숫자가 아니라 객체를 만드니 new 없이 불러요.",
    tips: ["Number('') 는 0 이에요. 빈 입력 칸이 0 으로 계산되지 않게 먼저 비었는지 봐요.", "쉼표가 든 '120,000' 은 NaN 이에요. replaceAll(',', '') 로 쉼표를 지운 뒤 바꿔요.", "'18도' 처럼 뒤에 글자가 붙은 값에서 숫자만 꺼내려면 parseInt() 나 parseFloat() 를 써요."],
    sig: 'Number(value)', params: [['value', '숫자로 바꿀 값']], ret: '바꾼 숫자 (바꿀 수 없으면 NaN)',
    code: `const input = '18';
console.log(input + 2);
console.log(Number(input) + 2);

console.log(Number(' 120000 '), Number('1e3'), Number('0x10'));
console.log(Number('18도'), Number('120,000'));
console.log(Number(''), Number(null), Number(undefined));
console.log(Number(true), Number(false));

const price = '120,000';
console.log(Number(price.replaceAll(',', '')));
console.log(+'18', typeof +'18');`,
    see: ['type-conversion', 'parse-int', 'parse-float', 'number-is-nan', 'input-value', 'html:input-number'],
    kw: '숫자로바꾸기 문자열을숫자로 문자를숫자로 형변환 숫자로 변환 문자열을 숫자로 캐스팅 단항 플러스 넘버 숫자 변환 글자를숫자로 글자를숫자로바꾸기 문자를숫자로바꾸기 문자열숫자변환',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Number/Number',
  },
  {
    id: 'parse-int', name: 'parseInt()', ko: '앞에서부터 정수 읽기', cat: 'number', lv: 2, kind: 'func',
    easy: "문자열을 앞에서부터 읽다가 숫자가 아닌 글자를 만나면 멈추고, 거기까지를 정수로 돌려줘요. '18도' 에서 18 을 꺼낼 수 있어요.",
    pro: "먼저 값을 문자열로 바꾸고 앞쪽 공백을 건너뛴 뒤, 읽을 수 있는 데까지만 정수로 읽어요. 첫 글자부터 못 읽으면 NaN 이라서 빈 문자열도 NaN 이에요(Number('') 는 0). 둘째 인수 radix 는 2 부터 36 까지의 진법이에요. 안 주면 10진수로 읽되, '0x' 로 시작하면 16진수로 읽어요. 소수점 아래는 반올림하지 않고 버려요.",
    tips: ['진법을 분명히 하려고 parseInt(값, 10) 처럼 둘째 인수를 적어 두면 좋아요.', 'parseInt(0.0000005) 는 5 예요. 숫자가 먼저 5e-7 이라는 글자로 바뀌어서예요. 숫자의 소수를 뗄 때는 Math.trunc() 를 써요.', "'120,000원' 은 쉼표 앞의 120 만 읽어요. 쉼표를 먼저 지워요."],
    sig: 'parseInt(string, radix)', params: [['string', '읽을 값. 문자열이 아니면 먼저 문자열로 바꿔요'], ['radix', "진법(2~36). 안 주면 10진수, '0x' 로 시작하면 16진수"]], ret: '읽은 정수 (못 읽으면 NaN)',
    code: `console.log(parseInt('18도'));
console.log(parseInt('  -3.9'));
console.log(parseInt('120,000원'));

console.log(parseInt(''), Number(''));
console.log(parseInt('기온 18'));

console.log(parseInt('ff', 16), parseInt('1010', 2));
console.log(parseInt('0x1f'), parseInt('0x1f', 10));
console.log(parseInt(0.0000005));`,
    see: ['number-convert', 'parse-float', 'math-trunc', 'number-is-nan', 'type-conversion'],
    kw: '정수 변환 숫자 추출 숫자만 꺼내기 진법 진수 16진수 2진수 radix 파스인트 int',
    mdn: 'Web/JavaScript/Reference/Global_Objects/parseInt',
  },
  {
    id: 'parse-float', name: 'parseFloat()', ko: '앞에서부터 소수 읽기', cat: 'number', lv: 2, kind: 'func',
    easy: "문자열을 앞에서부터 읽어 소수점까지 담긴 숫자를 꺼내요. '18.5도' 에서 18.5 를 꺼낼 수 있어요.",
    pro: "parseInt 처럼 앞쪽 공백을 건너뛰고, 읽을 수 있는 데까지만 읽어요. 소수점과 1e3 같은 지수 표기, Infinity 도 읽어요. 진법 인수가 없어서 늘 10진수로 읽으니 '0x10' 은 0 이에요. 첫 글자부터 못 읽으면 NaN 이에요. CSS 에서 읽은 '16px' 처럼 단위가 붙은 값에서 숫자를 꺼낼 때 자주 써요.",
    tips: ["소수점이 둘이면 두 번째 점 앞에서 멈춰서 '1.2.3' 은 1.2 예요.", "글자 전체가 숫자인지 확인하려면 Number() 를 써요. Number('18.5도') 는 NaN 이에요.", "'1,234.5' 는 쉼표 앞의 1 만 읽어요. 쉼표를 먼저 지워요."],
    sig: 'parseFloat(string)', params: [['string', '읽을 값. 문자열이 아니면 먼저 문자열로 바꿔요']], ret: '읽은 숫자 (못 읽으면 NaN)',
    code: `console.log(parseFloat('18.5도'));
console.log(parseInt('18.5도'));
console.log(Number('18.5도'));

console.log(parseFloat('  -3.5'), parseFloat('.5'));
console.log(parseFloat('1.2.3'), parseFloat('1e3'));
console.log(parseFloat('0x10'), parseFloat('비 2.5mm'));

const rain = '2.5mm';
console.log(parseFloat(rain) * 2);`,
    see: ['parse-int', 'number-convert', 'to-fixed', 'number-is-nan', 'get-computed-style'],
    kw: '소수 변환 실수 float 숫자 추출 단위 떼기 px 떼기 파스플로트',
    mdn: 'Web/JavaScript/Reference/Global_Objects/parseFloat',
  },
  {
    id: 'to-fixed', name: 'num.toFixed()', ko: '소수 자리 맞추기', cat: 'number', lv: 2, kind: 'method',
    easy: '소수점 아래를 정한 자리까지만 남기고 반올림한 문자열을 돌려줘요. 기온 18.456 을 18.5 처럼 보여 줄 때 써요.',
    pro: "인수는 0 부터 100 까지의 소수 자리 수이고, 안 주면 0 이에요. 모자라는 자리는 0 으로 채워서 (2).toFixed(2) 는 '2.00' 이에요. 2진수로 담긴 실제 값을 반올림하므로 (1.005).toFixed(2) 는 '1.00' 이에요. 딱 절반이면 0 에서 먼 쪽으로 올려서 (-2.5).toFixed(0) 은 '-3' 이에요. 절댓값이 1e21 이상이면 지수 표기 문자열이 나와요.",
    tips: ['돌려주는 값은 문자열이에요. 다시 계산하려면 Number() 로 바꿔요.', '18.toFixed(1) 은 점을 소수점으로 읽어서 문법 오류예요. (18).toFixed(1) 처럼 괄호로 감싸요.', '천 단위 쉼표까지 넣으려면 toLocaleString() 을 써요.'],
    sig: 'num.toFixed(digits)', params: [['digits', '소수점 아래 자리 수(0~100). 안 주면 0']], ret: '자리를 맞춘 문자열',
    code: `const temp = 18.456;
console.log(temp.toFixed(1));
console.log(temp.toFixed(0));
console.log((2).toFixed(2));

const text = temp.toFixed(1);
console.log(typeof text, text + 1);
console.log(Number(text) + 1);

console.log((1.005).toFixed(2));
console.log((-2.5).toFixed(0), Math.round(-2.5));`,
    see: ['math-round', 'to-locale-string', 'intl-number-format', 'number-type', 'number-convert', 'to-exponential'],
    kw: '소수점 자리수 반올림 고정소수점 둘째 자리 자릿수 맞추기 투픽스드 decimal',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Number/toFixed',
  },
  {
    id: 'to-locale-string', name: 'num.toLocaleString()', ko: '천 단위 쉼표 넣기', cat: 'number', lv: 2, kind: 'method',
    easy: "숫자를 그 나라에서 읽기 편한 꼴의 문자열로 바꿔요. 여행 경비 1250000 을 '1,250,000' 처럼 쉼표를 넣어 보여 줄 때 써요.",
    pro: "locales 와 options 는 Intl.NumberFormat 과 같은 것을 받아요. locales 를 안 주면 브라우저의 언어 설정을 따라서 보는 사람마다 다르게 보일 수 있어요. 소수는 따로 정하지 않으면 셋째 자리까지만 남기고 반올림해요. style: 'currency' 와 currency: 'KRW' 를 주면 원화 기호가 붙어요. 같은 꼴로 많이 바꿀 때는 Intl.NumberFormat 을 한 번 만들어 쓰는 편이 빨라요.",
    tips: ["locales 를 비워 두면 보는 사람의 설정을 따라요. 'ko-KR' 을 적어 두면 어디서나 같아요.", '돌려주는 값은 문자열이에요. 계산을 모두 끝낸 뒤 마지막에 바꿔요.', "Number('1,250,000') 은 NaN 이에요. 쉼표 넣은 글자는 다시 숫자로 쓰지 않아요."],
    sig: 'num.toLocaleString(locales, options)', params: [['locales', "'ko-KR' 같은 언어 태그. 안 주면 브라우저 설정"], ['options', '{ style, currency, maximumFractionDigits } 같은 설정. 안 줘도 돼요']], ret: '그 나라 꼴로 바꾼 문자열',
    code: `const budget = 1250000;
console.log(budget.toLocaleString('ko-KR'));
const won = { style: 'currency', currency: 'KRW' };
console.log(budget.toLocaleString('ko-KR', won));

const rainfall = 1234.5678;
console.log(rainfall.toLocaleString('ko-KR'));
console.log(rainfall.toLocaleString('de-DE'));
console.log(rainfall.toLocaleString('ko-KR', { maximumFractionDigits: 1 }));

console.log((0.25).toLocaleString('ko-KR', { style: 'percent' }));`,
    see: ['intl-number-format', 'to-fixed', 'date-to-locale', 'number-convert', 'string-pad-start'],
    kw: '천 단위 쉼표 콤마 세 자리 금액 표시 통화 원화 숫자 포맷 로케일 퍼센트',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Number/toLocaleString',
  },
  {
    id: 'number-is-integer', name: 'Number.isInteger()', ko: '정수인지 알아보기', cat: 'number', lv: 2, kind: 'method',
    easy: '값이 소수점 아래가 없는 숫자, 곧 정수인지 참과 거짓으로 알려 줘요. 숫자처럼 보이는 문자열은 false 예요.',
    pro: "값을 숫자로 바꾸지 않고 그대로 봐요. number 자료형이면서 유한하고 소수 부분이 없을 때만 true 예요. '18' 같은 문자열과 NaN, Infinity 는 false 예요. 5.0 은 5 와 같은 값이라 true 예요. 2^53 보다 큰 유한한 수는 소수 부분을 담을 자리가 없어서 늘 true 예요. 정확한 정수인지는 Number.isSafeInteger() 로 봐요.",
    tips: ['입력 칸의 값은 문자열이라 늘 false 예요. Number() 로 바꾼 뒤에 물어요.', '전역 isInteger() 는 없어요. 꼭 Number.isInteger() 로 써요.', '4.0000000000000001 은 4 로 담겨서 true 예요. 아주 작은 소수 부분은 사라져요.'],
    sig: 'Number.isInteger(value)', params: [['value', '알아볼 값']], ret: '정수면 true, 아니면 false',
    code: `console.log(Number.isInteger(18), Number.isInteger(-3));
console.log(Number.isInteger(18.5), Number.isInteger(5.0));
console.log(Number.isInteger('18'), Number.isInteger(Number('18')));
console.log(Number.isInteger(NaN), Number.isInteger(Infinity));

const budget = 120000;
console.log(Number.isInteger(budget / 3));
console.log(Number.isInteger(budget / 7));`,
    see: ['number-type', 'number-max-safe', 'number-is-nan', 'math-trunc', 'number-convert', 'number-is-finite'],
    kw: '정수 판별 정수인지 확인 소수인지 나누어떨어지는지 인티저 isSafeInteger',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Number/isInteger',
  },
  {
    id: 'number-is-nan', name: 'Number.isNaN()', ko: 'NaN 인지 알아보기', cat: 'number', lv: 2, kind: 'method',
    easy: '값이 NaN 인지 알려 줘요. NaN 은 계산하거나 숫자로 바꾸지 못했다는 뜻의 값인데, === 로는 알아볼 수 없어요.',
    pro: "NaN 은 자기 자신과도 같지 않아서 NaN === NaN 이 false 예요. Number.isNaN() 은 값을 바꾸지 않고, 그 값이 정말 NaN 일 때만 true 를 돌려줘요. 전역 isNaN() 은 먼저 숫자로 바꾼 뒤 물어요. 그래서 isNaN('맑음') 은 true, isNaN('') 은 false 예요. Object.is(x, NaN) 도 Number.isNaN(x) 와 같은 결과예요.",
    tips: ['x === NaN 은 늘 false 예요. 꼭 Number.isNaN(x) 로 물어요.', '입력이 숫자로 바뀌는지 볼 때는 Number.isNaN(Number(input)) 처럼 먼저 바꿔서 물어요.', '배열에서 NaN 을 찾을 때 indexOf 는 -1 이지만 includes 는 true 예요.'],
    sig: 'Number.isNaN(value)', params: [['value', '알아볼 값']], ret: 'NaN 이면 true, 아니면 false',
    code: `const temp = Number('맑음');
console.log(temp);
console.log(temp === NaN);
console.log(Number.isNaN(temp));

console.log(Number.isNaN('맑음'), isNaN('맑음'));
console.log(Number.isNaN(undefined), isNaN(undefined));

const input = '18도';
if (Number.isNaN(Number(input))) {
  console.log('숫자만 적어 주세요');
}`,
    see: ['infinity', 'number-convert', 'parse-int', 'op-equality', 'array-includes', 'type-conversion'],
    kw: 'NaN체크 NaN확인 숫자 아님 NaN 확인 판별 Not a Number 낫어넘버 isNaN 전역 숫자 검사 숫자인지',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Number/isNaN',
  },
  {
    id: 'infinity', name: 'Infinity · NaN', ko: '끝없는 수와 숫자 아님', cat: 'number', lv: 2, kind: 'syntax', tok: ['Infinity', 'NaN'],
    easy: 'Infinity 는 어떤 수보다도 큰 값이고, NaN 은 계산할 수 없었다는 뜻의 값이에요. 둘 다 숫자 자료형이에요.',
    pro: "0 이 아닌 수를 0 으로 나누면 Infinity 나 -Infinity 가 돼요. 가장 큰 수(Number.MAX_VALUE, 약 1.8e308)를 넘어도 그래요. 0 / 0, Infinity - Infinity, Number('맑음') 처럼 답이 없는 계산은 NaN(Not a Number)이에요. NaN 이 섞인 계산은 거의 늘 NaN 이에요(드물게 NaN ** 0 은 1 이에요). NaN 은 자기 자신을 포함해 어떤 값과도 같지 않고, 크기를 견줘도 늘 false 예요. 유한한 수인지는 Number.isFinite() 로 알아봐요.",
    tips: ['NaN 은 자기 자신과도 같지 않아요. 알아볼 때는 Number.isNaN() 을 써요.', '평균을 낼 때 개수가 0 이면 0 / 0 이 되어 NaN 이 나와요. 먼저 개수를 확인해요.', 'JSON.stringify() 는 Infinity 와 NaN 을 null 로 바꿔요.'],
    code: `console.log(10 / 0, -10 / 0);
console.log(Number.MAX_VALUE * 2);
console.log(Infinity > 1e308);

console.log(0 / 0, Number('맑음'), Infinity - Infinity);
console.log(NaN + 1, NaN === NaN);
console.log(typeof NaN, typeof Infinity);

const temps = [];
const sum = temps.reduce((a, b) => a + b, 0);
console.log(sum / temps.length);

console.log(Number.isFinite(18), Number.isFinite(Infinity));
console.log(JSON.stringify({ temp: NaN, max: Infinity }));`,
    see: ['number-is-nan', 'number-type', 'number-max-safe', 'math-max', 'op-arithmetic', 'json-stringify', 'number-max-value'],
    kw: '무한대 무한 숫자 아님 Not a Number 0으로 나누기 isFinite 유한 인피니티 난 -Infinity',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Infinity',
  },
  {
    id: 'number-max-safe', name: 'Number.MAX_SAFE_INTEGER', ko: '안전한 정수의 끝', cat: 'number', lv: 3, kind: 'idea', tok: ['MAX_SAFE_INTEGER', 'MIN_SAFE_INTEGER', 'isSafeInteger'],
    easy: '숫자가 정확하게 담을 수 있는 가장 큰 정수예요. 9007199254740991(약 9천조)이고, 이보다 크면 1 을 더해도 값이 안 바뀌는 일이 생겨요.',
    pro: '숫자는 유효 숫자를 2진수 53자리로 담아서, 2^53 - 1 까지의 정수만 빠짐없이 정확해요. 그보다 크면 이웃한 정수를 구별하지 못해 2^53 + 1 이 2^53 으로 바뀌어요. 아래쪽 끝은 Number.MIN_SAFE_INTEGER(-(2^53 - 1))예요. 범위 안인지는 Number.isSafeInteger() 로 보고, 더 큰 정수는 BigInt 로 다뤄요. Number.MAX_VALUE(약 1.8e308)는 담을 수 있는 가장 큰 수라서 뜻이 달라요.',
    tips: ['데이터베이스의 긴 id 처럼 큰 정수는 문자열로 주고받아요. 숫자로 바꾸면 끝자리가 바뀔 수 있어요.', 'JSON.parse() 도 큰 정수를 숫자로 읽으면서 끝자리가 어긋나요.', 'MAX_VALUE 와 헷갈리지 말아요. 그 값은 정확하지 않아도 담을 수 있는 가장 큰 수예요.'],
    code: `const max = Number.MAX_SAFE_INTEGER;
console.log(max);
console.log(max === 2 ** 53 - 1);

console.log(max + 1, max + 2);
console.log(max + 1 === max + 2);

console.log(Number.isSafeInteger(max), Number.isSafeInteger(max + 1));
console.log(Number.MIN_SAFE_INTEGER);

const data = JSON.parse('{"id": 9007199254740993}');
console.log(data.id);
console.log(BigInt(max) + 2n);`,
    see: ['bigint', 'number-type', 'number-is-integer', 'infinity', 'json-parse', 'number-max-value', 'json-raw-json', 'number-is-safe-integer'],
    kw: '최대 정수 큰 수 정밀도 안전한 정수 2의 53승 오차 큰 id 끝자리',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER',
  },
  {
    id: 'bigint', name: 'BigInt', ko: '아주 큰 정수', cat: 'number', lv: 3, kind: 'syntax', since: 2020, tok: ['BigInt'],
    easy: '정수 끝에 n 을 붙이면 크기에 끝이 없는 정수인 BigInt 가 돼요. 안전한 정수의 끝을 넘는 큰 수도 정확하게 계산해요.',
    pro: "10n 처럼 쓰거나 BigInt(값) 으로 만들어요. typeof 는 'bigint' 이고 소수 부분이 없어서, 나눗셈은 0 쪽으로 버려 7n / 2n 은 3n 이에요. number 와 섞어 계산하면 TypeError 라서 BigInt() 나 Number() 로 한쪽에 맞춰요. 크기 견주기와 == 는 섞어도 되지만 10n === 10 은 false 예요. Math 메서드와 JSON.stringify() 는 BigInt 를 받지 않아요.",
    tips: ['new BigInt() 는 오류예요. new 없이 BigInt(값) 으로 만들어요.', 'BigInt(1.5) 처럼 소수를 넣으면 RangeError 가 나요.', 'JSON.stringify() 가 BigInt 를 만나면 TypeError 가 나요. 문자열로 바꿔 보내요.'],
    sig: 'BigInt(value)', params: [['value', '정수, 또는 정수 모양의 문자열']], ret: 'BigInt 값',
    code: `const big = 9007199254740993n;
console.log(big, typeof big);
console.log(big + 1n);

console.log(2n ** 64n);
console.log(7n / 2n);

console.log(BigInt('123456789012345678901234567890'));
console.log(Number(10n) + 1, 10n > 5, 10n === 10);

try {
  console.log(10n + 1);
} catch (e) {
  console.log(e.name);
}`,
    see: ['number-max-safe', 'number-type', 'msg-bigint-json', 'typeof', 'op-arithmetic', 'json-stringify', 'bigint-as-int-n', 'json-raw-json'],
    kw: '큰 수 큰 정수 빅인트 n 접미사 임의 정밀도 64비트 정수 정수 리터럴',
    mdn: 'Web/JavaScript/Reference/Global_Objects/BigInt',
  },
  {
    id: 'math-round', name: 'Math.round()', ko: '반올림하기', cat: 'number', lv: 2, kind: 'method',
    easy: '소수점 아래 첫째 자리에서 반올림한 정수를 돌려줘요. 18.5 는 19, 18.4 는 18 이 돼요.',
    pro: '소수 부분이 딱 0.5 이면 늘 위쪽(양의 무한대 쪽)으로 올려요. 그래서 2.5 는 3 이지만 -2.5 는 -3 이 아니라 -2 예요. 소수 첫째 자리까지 남기려면 Math.round(x * 10) / 10 처럼 곱했다 나눠요. 다만 1.005 처럼 2진수로 정확히 담기지 않는 값은 어긋날 수 있어요. 숫자가 아닌 값은 먼저 숫자로 바꿔 계산해요.',
    tips: ['-2.5 는 -2 가 돼요. 음수를 0 에서 먼 쪽으로 반올림하려면 부호를 떼고 반올림한 뒤 다시 붙여요.', 'Math.round(1.005 * 100) / 100 은 1 이에요. 1.005 가 실제로는 1.00499… 로 담겨서예요.', '자리를 맞춘 글자가 필요하면 toFixed() 가 더 간단해요.'],
    sig: 'Math.round(x)', params: [['x', '반올림할 숫자']], ret: '가장 가까운 정수',
    code: `const temp = 18.46;
console.log(Math.round(temp));
console.log(Math.round(temp * 10) / 10);

console.log(Math.round(2.5), Math.round(2.4));
console.log(Math.round(-2.5), Math.round(-2.6));

console.log(Math.round(1.005 * 100) / 100);
console.log(Math.round('18.5'));`,
    see: ['math-floor', 'math-trunc', 'to-fixed', 'intl-number-format', 'number-type', 'make-slot-machine'],
    kw: '반올림 사사오입 정수로 소수점 반올림 라운드 가까운 정수',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/round',
  },
  {
    id: 'math-floor', name: 'Math.floor()', ko: '내림하기', cat: 'number', lv: 2, kind: 'method', tok: ['floor'],
    easy: 'Math.floor() 는 가까운 작은 정수로 내려요. 3.7 은 3 이에요. 거꾸로 큰 정수로 올리는 것은 Math.ceil() 이에요.',
    pro: 'floor 는 그 수보다 작거나 같은 정수 가운데 가장 큰 것을, ceil 은 크거나 같은 정수 가운데 가장 작은 것을 돌려줘요. 그래서 음수에서는 floor(-3.2) 가 -4, ceil(-3.2) 가 -3 이에요. 소수 부분만 떼려면 Math.trunc() 를 써요. 정수를 넣으면 그대로 돌려줘요.',
    tips: ['음수에서 floor 는 더 작은 쪽으로 가서 -3.2 가 -4 가 돼요. 소수만 떼려면 Math.trunc() 예요.', '몇 대, 몇 쪽이 필요한지처럼 남는 것까지 세어야 할 때는 ceil 로 올려요.', 'Math.floor(1.15 * 100) / 100 은 1.14 예요. 곱한 값이 114.99999999999999 라서예요.'],
    sig: 'Math.floor(x) · Math.ceil(x)', params: [['x', '내리거나 올릴 숫자']], ret: '내리거나 올린 정수',
    code: `const people = 7;
const seats = 4;
console.log('필요한 차:', Math.ceil(people / seats));

const budget = 100000;
console.log('한 사람 몫:', Math.floor(budget / 3));

console.log(Math.floor(3.7), Math.ceil(3.2));
console.log(Math.floor(-3.2), Math.ceil(-3.7));
console.log(Math.floor(5), Math.ceil(5));`,
    see: ['math-ceil', 'math-round', 'math-trunc', 'math-random', 'op-arithmetic', 'number-type'],
    kw: '내림 올림 버림 바닥 천장 플로어 실링 정수 만들기 페이지 수 몇 대',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/floor',
  },
  {
    id: 'math-trunc', name: 'Math.trunc()', ko: '소수 부분 떼기', cat: 'number', lv: 2, kind: 'method',
    easy: '소수점 아래를 그냥 떼어 내고 정수 부분만 남겨요. 3.7 은 3, -3.7 은 -3 이 돼요.',
    pro: '반올림하지 않고 0 쪽으로 잘라요. 양수에서는 Math.floor() 와 같지만, 음수에서는 floor(-3.7) 이 -4 인 것과 달리 -3 이에요. % 연산자의 나머지와 짝이 맞는 몫은 Math.trunc(a / b) 예요. 32비트 정수로 바꾸는 x | 0 요령과 달리 큰 수에서도 맞아요.',
    tips: ['음수 소수를 정수로 바꿀 때 floor 를 쓰면 한 칸 더 내려가요. 소수만 떼려면 trunc 를 써요.', 'parseInt() 로 소수를 떼면 아주 작거나 아주 큰 수에서 틀려요. parseInt(0.0000005) 는 5 예요.', 'x | 0 도 소수를 떼지만, 21억(2 ** 31)을 넘는 수에서 엉뚱한 값이 나와요.'],
    sig: 'Math.trunc(x)', params: [['x', '소수 부분을 뗄 숫자']], ret: '정수 부분',
    code: `console.log(Math.trunc(3.7), Math.trunc(-3.7));
console.log(Math.floor(-3.7));

const minutes = 135;
console.log(\`\${Math.trunc(minutes / 60)}시간 \${minutes % 60}분\`);

console.log(Math.trunc(-7 / 3), -7 % 3);

console.log(parseInt(0.0000005), Math.trunc(0.0000005));
console.log(3000000000.5 | 0, Math.trunc(3000000000.5));`,
    see: ['math-floor', 'math-round', 'parse-int', 'op-arithmetic', 'op-bitwise'],
    kw: '버림 소수점 버리기 정수 부분 자르기 절사 트렁크 몫 소수 떼기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/trunc',
  },
  {
    id: 'math-abs', name: 'Math.abs()', ko: '절댓값', cat: 'number', lv: 2, kind: 'method',
    easy: '수에서 부호를 떼어 0 에서 얼마나 떨어졌는지를 돌려줘요. -3 도 3 도 3 이 돼요. 두 값의 차이를 구할 때 자주 써요.',
    pro: "음수는 부호를 바꾸고, 0 과 양수는 그대로 돌려줘요. 숫자가 아닌 값은 먼저 숫자로 바꿔서 '-5' 는 5, null 은 0 이 되고, 숫자로 못 바꾸는 값은 NaN 이에요. 어느 쪽이 큰지 모를 때 Math.abs(a - b) 로 두 값의 거리를 구해요. 소수가 거의 같은지는 Math.abs(a - b) < 0.000001 처럼 차이가 아주 작은지로 견줘요.",
    tips: ['숫자로 바꿀 수 없는 값은 NaN 이 돼요. 입력값은 먼저 Number() 로 바꿔 확인해요.', 'BigInt 를 넣으면 TypeError 가 나요. 음수 BigInt 는 -x 로 부호를 바꿔요.'],
    sig: 'Math.abs(x)', params: [['x', '부호를 뗄 숫자']], ret: '0 이상의 숫자 (바꿀 수 없으면 NaN)',
    code: `const high = 4;
const low = -3;
console.log(high - low, low - high);
console.log(Math.abs(low - high));

console.log(Math.abs(-18), Math.abs(18), Math.abs(0));
console.log(Math.abs('-5'), Math.abs('맑음'));

const seoul = -3;
const jeju = 8;
console.log(\`기온 차이: \${Math.abs(seoul - jeju)}도\`);`,
    see: ['math-max', 'math-round', 'math-trunc', 'number-type', 'op-arithmetic'],
    kw: '절대값 절댓값 부호 없애기 차이 거리 일교차 앱스 absolute 양수로',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/abs',
  },
  {
    id: 'math-max', name: 'Math.max()', ko: '가장 큰 값 고르기', cat: 'number', lv: 2, kind: 'method', tok: ['max'],
    easy: '넣은 숫자 가운데 가장 큰 값을 돌려줘요. 배열은 ... 으로 펼쳐서 넣어요. 가장 작은 값은 Math.min() 이에요.',
    pro: '인수를 몇 개든 받고, 하나라도 숫자로 바꿀 수 없으면 NaN 이에요. 값이 둘 이상 든 배열을 그대로 넣으면 NaN 이니 Math.max(...arr) 로 펼쳐요. 인수가 없으면 max 는 -Infinity, min 은 Infinity 를 돌려줘서 빈 배열을 펼치면 이 값이 나와요. 아주 긴 배열을 펼치면 인수가 너무 많아 오류가 날 수 있으니 reduce 로 구해요.',
    tips: ['배열은 꼭 ... 으로 펼쳐요. Math.max(temps) 는 NaN 이에요.', '빈 배열을 펼치면 -Infinity 가 나와요. 먼저 길이를 확인해요.', '값을 범위 안에 가두려면 Math.min(Math.max(x, 최소), 최대) 로 써요.'],
    sig: 'Math.max(...values) · Math.min(...values)', params: [['...values', '견줄 숫자들. 몇 개든 넣을 수 있어요']], ret: '가장 큰(작은) 숫자. 인수가 없으면 max 는 -Infinity, min 은 Infinity',
    code: `const temps = [18, 21, 15, 24, 19];

console.log(Math.max(...temps), Math.min(...temps));
console.log(Math.max(temps));

console.log(Math.max(3, 7, 2), Math.min(3, 7, 2));
console.log(Math.max(), Math.min());

const humidity = 130;
console.log(Math.min(Math.max(humidity, 0), 100));`,
    see: ['math-min', 'op-spread', 'array-reduce', 'array-sort', 'math-abs', 'infinity'],
    kw: '최댓값 최솟값 최대 최소 제일 큰 수 제일 작은 수 범위 제한 clamp 맥스 민',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/max',
  },
  {
    id: 'math-random', name: 'Math.random()', ko: '무작위 수 만들기', cat: 'number', lv: 2, kind: 'method',
    easy: '0 이상 1 미만의 무작위 소수를 돌려줘요. 부를 때마다 값이 달라서, 이 예시도 돌릴 때마다 다른 결과가 나와요.',
    pro: 'min 부터 max 까지의 정수는 Math.floor(Math.random() * (max - min + 1)) + min 으로 만들어요. 1 은 나오지 않으니 Math.floor 로 내리면 min 부터 max 까지가 고르게 나와요. Math.round 로 만들면 양 끝 값이 나올 확률이 절반으로 줄어요. 씨앗(seed)을 정할 수 없고 다음 값을 짐작할 수 있어서 보안에는 맞지 않아요. 암호나 토큰에는 crypto.getRandomValues() 나 crypto.randomUUID() 를 써요.',
    tips: ['정수가 필요하면 Math.floor 로 내려요. Math.round 를 쓰면 양 끝 값이 덜 나와요.', '비밀번호, 토큰, 추첨 번호처럼 짐작되면 안 되는 값에는 crypto.getRandomValues() 를 써요.', 'arr.sort(() => Math.random() - 0.5) 로 섞으면 고르게 섞이지 않아요.'],
    sig: 'Math.random()', ret: '0 이상 1 미만의 소수',
    code: `console.log(Math.random());
console.log(Math.random());

const dice = Math.floor(Math.random() * 6) + 1;
console.log('주사위:', dice);

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log('내일 기온:', randomInt(-3, 18));

const cities = ['서울', '부산', '제주', '강릉', '전주'];
console.log('여행지:', cities[Math.floor(Math.random() * cities.length)]);`,
    see: ['math-floor', 'crypto-random-uuid', 'array-index', 'array-sort', 'math-round', 'make-shuffle', 'make-random-int', 'make-dice'],
    kw: '랜덤숫자 랜덤 난수 무작위 임의 주사위 뽑기 추첨 섞기 셔플 정수 배열섞기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/random',
  },
  {
    id: 'math-pow', name: 'Math.pow() · **', ko: '거듭제곱', cat: 'number', lv: 2, kind: 'method', tok: ['pow'],
    easy: '같은 수를 여러 번 곱한 값을 구해요. Math.pow(2, 3) 과 2 ** 3 은 모두 2 * 2 * 2 인 8 이에요.',
    pro: '** 연산자도 Math.pow() 와 같은 계산을 하고, 지금은 ** 를 더 많이 써요. 지수가 0.5 면 제곱근, 음수면 역수가 돼요. 음수 밑에 정수가 아닌 지수를 주면 NaN 이에요. ** 는 오른쪽부터 묶여서 2 ** 3 ** 2 는 2 ** 9 예요. -2 ** 2 처럼 단항 연산자 바로 뒤에 쓰면 문법 오류라서 (-2) ** 2 로 감싸요. ** 는 BigInt 끼리도 되지만 Math.pow() 는 안 돼요.',
    tips: ['^ 는 거듭제곱이 아니에요. 2 ^ 3 은 비트 연산이라 1 이에요.', '음수의 세제곱근은 Math.pow(-8, 1 / 3) 이 아니라 Math.cbrt(-8) 로 구해요.', '제곱근은 Math.sqrt() 로 써도 돼요. 읽는 사람이 뜻을 바로 알아요.'],
    sig: 'Math.pow(base, exponent) · base ** exponent', params: [['base', '밑. 곱할 수'], ['exponent', '지수. 몇 번 곱할지']], ret: '거듭제곱한 값',
    code: `console.log(Math.pow(2, 3), 2 ** 3);
console.log(10 ** 4, 10 ** -1);

console.log(9 ** 0.5, Math.sqrt(9));
console.log(Math.pow(-8, 1 / 3), Math.cbrt(-8));

console.log(2 ** 3 ** 2, (2 ** 3) ** 2);
console.log((-2) ** 2, 2 ^ 3);`,
    see: ['op-arithmetic', 'op-precedence', 'op-bitwise', 'math-pi', 'bigint'],
    kw: '제곱 세제곱 지수 제곱근 루트 sqrt cbrt 승 거듭 파워 power 별 두 개',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/pow',
  },
  {
    id: 'math-pi', name: 'Math.PI', ko: '원주율', cat: 'number', lv: 2, kind: 'prop', tok: ['PI'],
    easy: '원주율 π 의 값 3.141592653589793 이 담긴 속성이에요. 원의 둘레와 넓이를 구하거나 각도를 바꿀 때 써요.',
    pro: '64비트 부동소수점으로 담을 수 있는 π 에 가장 가까운 값이에요. 읽기 전용이라 값을 바꿀 수 없어요. Math.sin(), Math.cos() 같은 삼각 함수는 각도를 라디안으로 받아요. 도는 deg * Math.PI / 180 으로 바꿔 넣어요. 다른 상수로 Math.E, Math.SQRT2, Math.LN2 같은 것이 있어요.',
    tips: ['Math.sin(90) 은 90 라디안이에요. 도는 Math.PI / 180 을 곱해 바꿔요.', 'Math.sin(Math.PI) 는 0 이 아니라 0 에 아주 가까운 수예요. π 를 끝까지 담을 수 없어서예요.', 'Math.PI = 3 처럼 넣어도 바뀌지 않아요. 엄격 모드에서는 TypeError 가 나요.'],
    code: `console.log(Math.PI);

const radius = 3;
console.log(2 * Math.PI * radius);
console.log((Math.PI * radius ** 2).toFixed(1));

const deg = 90;
const rad = deg * Math.PI / 180;
console.log(rad, Math.sin(rad));
console.log(Math.sin(Math.PI));

Math.PI = 3;
console.log(Math.PI);`,
    see: ['math-pow', 'to-fixed', 'math-round', 'number-type', 'canvas-2d', 'math-constants'],
    kw: '파이 원주율 π 원 둘레 넓이 라디안 각도 삼각함수 sin cos 상수 Math.E',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/PI',
  },
  {
    id: 'intl-number-format', name: 'Intl.NumberFormat', ko: '숫자 꼴 정하기', cat: 'number', lv: 3, kind: 'class', tok: ['NumberFormat'],
    easy: "숫자를 '₩120,000', '80%', '1.2만' 처럼 나라와 쓰임에 맞는 글자로 바꿔 주는 도구예요. 한 번 만들어 두고 여러 숫자에 써요.",
    pro: "new Intl.NumberFormat(locales, options) 로 만들고 format() 으로 바꿔요. style 은 decimal, currency, percent, unit 가운데 하나예요. currency 를 고르면 'KRW' 같은 통화 코드도 꼭 줘요. 원화는 소수 자리가 없는 통화라서 반올림해 보여 줘요. maximumFractionDigits 로 소수 자리 수를, notation: 'compact' 로 '1.2만' 같은 짧은 꼴을 정해요. formatToParts() 는 결과를 조각별로 나눠 줘요.",
    tips: ["style: 'currency' 에 currency 를 빼면 TypeError 가 나요.", '통화를 바꿔도 환율은 계산해 주지 않아요. 기호와 소수 자리 수만 그 통화에 맞게 바뀌어요.', '같은 꼴로 여러 번 바꿀 때는 한 번 만든 것을 다시 써요. 만들 때 품이 많이 들어요.'],
    sig: 'new Intl.NumberFormat(locales, options)', params: [['locales', "'ko-KR' 같은 언어 태그. 안 주면 브라우저 설정"], ['options', '{ style, currency, unit, notation, maximumFractionDigits } 같은 설정']], ret: 'format() 메서드를 가진 객체',
    code: `const won = new Intl.NumberFormat('ko-KR', {
  style: 'currency',
  currency: 'KRW',
});
console.log(won.format(120000));
console.log(won.format(35500.6));

const percent = new Intl.NumberFormat('ko-KR', { style: 'percent' });
console.log('비 올 확률', percent.format(0.8));

const short = new Intl.NumberFormat('ko-KR', { notation: 'compact' });
console.log(short.format(12000), short.format(3500000));

const temp = new Intl.NumberFormat('ko-KR', { style: 'unit', unit: 'celsius' });
console.log(temp.format(-3));

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});
console.log(usd.format(85.5));`,
    see: ['to-locale-string', 'to-fixed', 'intl-date-time-format', 'intl-relative-time-format', 'math-round', 'intl-supported-values'],
    kw: '숫자 포맷 통화 원화 금액 표시 퍼센트 천 단위 쉼표 만 단위 compact 단위 인틀 국제화 i18n',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat',
  },
  {
    id: 'date-new', name: 'new Date()', ko: '날짜 만들기', cat: 'date', lv: 2, kind: 'class', tok: ['Date'],
    easy: '날짜와 시각을 담는 Date 객체를 만들어요. 아무것도 안 넣으면 지금 이 순간이고, 연, 월, 일을 넣으면 그날 0시가 돼요.',
    pro: "안에는 1970-01-01 00:00 UTC 부터 흐른 밀리초 하나만 담겨요. new Date(밀리초) 로도 만들 수 있어요. new Date(연, 월, 일) 은 사용자의 시간대로 읽고, 월은 0 부터 세서 11 이 12월이에요. 넘치는 값은 다음으로 넘어가서 (2026, 11, 32) 는 2027년 1월 1일이에요. 문자열은 '2026-12-20' 처럼 날짜만 있으면 UTC 로, 시각까지 있으면 지역 시각으로 읽어요. 시각 끝에 Z 나 +09:00 이 붙으면 그 시간대로 읽어요. 읽지 못하면 Invalid Date 가 돼요.",
    tips: ['월은 0 부터 세요. 12월을 만들려면 11 을 넣어요.', "new Date('2026-12-20') 은 UTC 0시라서 한국에서는 오전 9시예요. '2026/12/20' 은 표준은 아니지만 브라우저들이 지역 시각 0시로 읽어요.", 'new 없이 Date() 로 부르면 객체가 아니라 지금 시각을 적은 문자열이 나와요.'],
    sig: 'new Date() · new Date(year, monthIndex, day) · new Date(string)', params: [['year, monthIndex, day', '연, 월, 일. 월은 0 이 1월이고, 뒤에 시, 분, 초를 더 넣어도 돼요'], ['string', "'2026-12-20T09:30' 같은 날짜 문자열"]], ret: '새 Date 객체',
    code: `console.log(new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' }));

const trip = new Date(2026, 11, 20);
console.log(trip);
console.log(trip.getFullYear(), trip.getMonth() + 1, trip.getDate());

const next = new Date(2026, 11, 32);
console.log(next.getFullYear(), next.getMonth() + 1, next.getDate());

const a = new Date('2026-12-20');
const b = new Date('2026/12/20');
console.log(a.getHours(), b.getHours());

console.log(String(new Date('내일')));`,
    see: ['date-now', 'date-get', 'date-set', 'date-to-iso-string', 'date-to-locale', 'date-diff', 'temporal'],
    kw: '날짜구하기 날짜 시간 데이트 오늘 현재 시각 지금 날짜 객체 생성 날짜 문자열 Invalid Date',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Date/Date',
  },
  {
    id: 'date-now', name: 'Date.now()', ko: '지금 시각의 밀리초', cat: 'date', lv: 2, kind: 'method',
    easy: '지금 이 순간을 1970년 1월 1일 0시(UTC)부터 흐른 밀리초 숫자로 돌려줘요. 돌릴 때마다 값이 커져요.',
    pro: 'new Date().getTime() 과 같은 값이지만 Date 객체를 만들지 않아요. 이 숫자를 타임스탬프라고 하고, 시간대와 상관없이 세계 어디서나 같은 값이에요. 두 번 잰 값을 빼면 걸린 밀리초가 나와요. 사용자 컴퓨터의 시계를 따르므로 시계를 바꾸면 값도 바뀌어요. 브라우저가 개인정보를 지키려고 정밀도를 낮추기도 해요. 짧은 시간을 정확히 재려면 performance.now() 를 써요.',
    tips: ['초 단위 타임스탬프가 필요하면 Math.floor(Date.now() / 1000) 으로 바꿔요.', '저장해 둔 숫자는 new Date(숫자) 로 다시 날짜로 바꿔요.', '서버와 시각을 맞춰야 하는 일에는 사용자의 시계를 믿지 않아요.'],
    sig: 'Date.now()', ret: '1970-01-01 00:00 UTC 부터 흐른 밀리초 (숫자)',
    code: `const start = Date.now();
console.log(start);
console.log(Math.floor(start / 1000));

let sum = 0;
for (let i = 0; i < 1000000; i++) sum += i;
console.log('걸린 시간:', Date.now() - start, 'ms');

const saved = { city: '제주', at: Date.now() };
console.log(Date.now() - saved.at < 60 * 1000);

console.log(new Date(0).toISOString());`,
    see: ['date-new', 'date-diff', 'performance-now', 'date-get', 'console-time', 'temporal-now'],
    kw: '타임스탬프 현재 시각 밀리초 유닉스 시간 epoch 에포크 지금 시간 숫자 getTime',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Date/now',
  },
  {
    id: 'date-get', name: 'date.getFullYear() …', ko: '연월일과 시각 꺼내기', cat: 'date', lv: 2, kind: 'method', tok: ['getFullYear', 'getMonth', 'getDate', 'getDay', 'getHours', 'getMinutes', 'getSeconds', 'getTime', 'getMilliseconds'],
    easy: '날짜에서 연도, 월, 일, 요일, 시각을 숫자로 하나씩 꺼내요. getMonth() 는 0 부터 세서 12월이 11 이니 1 을 더해 써요.',
    pro: 'getMonth() 는 0~11, getDate() 는 1~31 이고, getDay() 는 요일을 0(일요일)부터 6(토요일)으로 돌려줘요. getHours(), getMinutes(), getSeconds() 로 시각도 꺼내요. 모두 사용자의 시간대로 계산하고, 이름에 UTC 가 붙은 getUTCHours() 같은 메서드는 UTC 로 계산해요. getTime() 은 시간대와 상관없는 밀리초 숫자를 돌려줘요. Invalid Date 에서는 모두 NaN 이에요.',
    tips: ['월은 getMonth() + 1 로 써요. 0 이 1월이에요.', 'getDay() 는 요일이에요. 일은 getDate() 예요. 이름이 헷갈리기 쉬워요.', 'getYear() 는 이제는 쓰지 않아요. 2026 이 아니라 126 을 돌려줘요.'],
    sig: 'date.getFullYear() · getMonth() · getDate() · getDay() · getHours()', ret: '그 칸의 숫자',
    code: `const trip = new Date(2026, 11, 20, 9, 30);

console.log(trip.getFullYear());
console.log(trip.getMonth(), trip.getMonth() + 1);
console.log(trip.getDate(), trip.getDay());
console.log(trip.getHours(), trip.getMinutes());

const days = ['일', '월', '화', '수', '목', '금', '토'];
const month = trip.getMonth() + 1;
console.log(\`\${month}월 \${trip.getDate()}일 \${days[trip.getDay()]}요일\`);

const mm = String(trip.getMonth() + 1).padStart(2, '0');
const dd = String(trip.getDate()).padStart(2, '0');
console.log(\`\${trip.getFullYear()}-\${mm}-\${dd}\`);`,
    see: ['date-new', 'date-set', 'date-to-locale', 'intl-date-time-format', 'string-pad-start', 'date-get-utc', 'make-age', 'date-get-year'],
    kw: '연도 월 일 요일 시 분 초 꺼내기 날짜 정보 getUTCHours getMilliseconds 몇 월 무슨 요일',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Date/getFullYear',
  },
  {
    id: 'date-set', name: 'date.setDate() …', ko: '날짜 바꾸기', cat: 'date', lv: 2, kind: 'method', mut: true, tok: ['setDate', 'setMonth', 'setFullYear', 'setHours', 'setMinutes', 'setSeconds', 'setMilliseconds', 'setTime'],
    easy: '날짜의 일, 월, 연도, 시각을 다른 값으로 바꿔요. setDate(getDate() + 3) 처럼 쓰면 사흘 뒤가 되고, 달이 넘어가도 알아서 맞춰 줘요.',
    pro: 'setFullYear(), setMonth(), setDate(), setHours(), setMinutes() 가 있어요. 모두 원본 Date 를 바꾸고, 바뀐 뒤의 밀리초 숫자를 돌려줘요. 범위를 넘는 값은 다음 칸으로 넘어가요. 12월 30일에 setDate(33) 을 하면 1월 2일이 되고, setDate(0) 은 앞 달의 마지막 날이에요. 1월 31일에 setMonth(1) 을 하면 2월 31일이 없어서 3월로 넘어가요.',
    tips: ['원본이 바뀌어요. 그대로 두려면 new Date(date) 로 복사한 뒤 바꿔요.', '1월 31일에서 setMonth 로 한 달 뒤를 구하면 3월 3일이 돼요. 그달의 말일을 넘지 않는지 따로 확인해요.', 'const 로 만든 날짜도 set 메서드로 바꿀 수 있어요. const 가 막는 것은 다시 대입하는 일뿐이에요.'],
    sig: 'date.setDate(day) · setMonth(monthIndex) · setFullYear(year)', params: [['day', '일. 넘치거나 0 이하면 앞뒤 달로 넘어가요'], ['monthIndex', '월. 0 이 1월'], ['year', '연도']], ret: '바뀐 뒤의 밀리초 숫자',
    code: `const day = new Date(2026, 11, 30);
day.setDate(day.getDate() + 3);
console.log(day.getFullYear(), day.getMonth() + 1, day.getDate());

const start = new Date(2026, 11, 20);
const end = new Date(start);
end.setDate(end.getDate() + 2);
console.log(start.getDate(), end.getDate());

const lastDay = new Date(2026, 2, 1);
lastDay.setDate(0);
console.log('2월의 마지막 날:', lastDay.getDate());

const jan = new Date(2026, 0, 31);
jan.setMonth(1);
console.log(jan.getMonth() + 1, jan.getDate());`,
    see: ['date-get', 'date-new', 'date-diff', 'const', 'object-reference', 'date-set-utc'],
    kw: '날짜 더하기 날짜 빼기 며칠 뒤 며칠 전 다음 달 말일 마지막 날 날짜 변경 setTime',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Date/setDate',
  },
  {
    id: 'date-to-iso-string', name: 'date.toISOString()', ko: '표준 날짜 문자열', cat: 'date', lv: 2, kind: 'method',
    easy: "날짜를 '2026-12-20T00:30:00.000Z' 같은 국제 표준 꼴의 문자열로 바꿔요. 서버에 보내거나 저장할 때 써요.",
    pro: '늘 UTC 기준의 YYYY-MM-DDTHH:mm:ss.sssZ 꼴을 돌려줘요. 끝의 Z 가 UTC 라는 표시라서, 한국 시간(UTC+9)보다 9시간 이른 시각이 적혀요. 그래서 한국에서 오전 9시 전의 시각은 날짜도 하루 앞으로 적혀요. JSON.stringify() 도 Date 를 이 꼴로 바꿔요. 이 글자를 new Date() 에 다시 넣으면 같은 순간으로 돌아와요. Invalid Date 에 쓰면 RangeError 가 나요.',
    tips: ['toISOString().slice(0, 10) 으로 오늘 날짜를 만들면 한국에서는 오전 9시 전까지 어제가 나와요.', '사람에게 보여 줄 때는 toLocaleDateString() 이나 Intl.DateTimeFormat 을 써요.', '서버와 주고받을 때 이 꼴을 쓰면 시간대 때문에 헷갈리지 않아요.'],
    sig: 'date.toISOString()', ret: "'2026-12-20T00:30:00.000Z' 꼴의 문자열 (UTC)",
    code: `// +09:00 은 한국 시간이라는 표시예요
const start = new Date('2026-12-20T09:30:00+09:00');
console.log(start.toISOString());

const early = new Date('2026-12-20T08:00:00+09:00');
console.log(early.toISOString());
console.log(early.toISOString().slice(0, 10));

console.log(JSON.stringify({ city: '제주', start }));

const back = new Date(start.toISOString());
console.log(back.getTime() === start.getTime());`,
    see: ['date-new', 'date-to-locale', 'intl-date-time-format', 'json-stringify', 'date-now', 'date-to-string'],
    kw: 'ISO 8601 날짜 문자열 UTC 협정 세계시 시간대 Z 서버 저장 JSON 날짜 9시간 차이',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Date/toISOString',
  },
  {
    id: 'date-to-locale', name: 'date.toLocaleDateString()', ko: '읽기 좋은 날짜 글자', cat: 'date', lv: 2, kind: 'method', tok: ['toLocaleDateString', 'toLocaleTimeString', 'toLocaleString'],
    easy: "날짜를 '2026. 12. 20.' 이나 '2026년 12월 20일 일요일' 처럼 사람이 읽기 좋은 글자로 바꿔요. 시각은 toLocaleTimeString() 으로 바꿔요.",
    pro: "toLocaleDateString() 은 날짜만, toLocaleTimeString() 은 시각만, toLocaleString() 은 둘 다 바꿔요. locales 로 언어를, options 로 year, month, day, weekday, hour, minute 같은 칸과 꼴을 정해요. timeZone 을 안 주면 보는 사람의 시간대로 바꿔요. 어디서나 한국 시각으로 보이려면 timeZone: 'Asia/Seoul' 을 줘요. 같은 꼴로 여러 번 바꿀 때는 Intl.DateTimeFormat 이 빨라요.",
    tips: ["locales 와 timeZone 을 비워 두면 보는 사람마다 다르게 보여요. 'ko-KR' 과 'Asia/Seoul' 을 적어 둬요.", '글자의 꼴은 브라우저마다 조금 다를 수 있어요. 글자를 잘라 쓰지 말고 get 메서드나 formatToParts() 를 써요.', "24시간제로 보이려면 hourCycle: 'h23' 을 줘요."],
    sig: 'date.toLocaleDateString(locales, options)', params: [['locales', "'ko-KR' 같은 언어 태그. 안 주면 브라우저 설정"], ['options', "{ timeZone, year, month, day, weekday } 같은 설정. 'long', 'short', 'numeric' 같은 값으로 꼴을 정해요"]], ret: '읽기 좋게 바꾼 문자열',
    code: `const start = new Date('2026-12-20T09:30:00+09:00');
const seoul = { timeZone: 'Asia/Seoul' };

console.log(start.toLocaleDateString('ko-KR', seoul));
console.log(start.toLocaleTimeString('ko-KR', seoul));
console.log(start.toLocaleString('ko-KR', seoul));

const long = {
  ...seoul,
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  weekday: 'long',
};
console.log(start.toLocaleDateString('ko-KR', long));

const short = { ...seoul, month: 'long', day: 'numeric', weekday: 'short' };
console.log(start.toLocaleDateString('ko-KR', short));

const time = { ...seoul, hour: 'numeric', minute: '2-digit', hourCycle: 'h23' };
console.log(start.toLocaleTimeString('ko-KR', time));
console.log(start.toLocaleDateString('en-US', seoul));`,
    see: ['intl-date-time-format', 'date-to-iso-string', 'date-get', 'to-locale-string', 'intl-relative-time-format'],
    kw: '날짜 포맷 날짜 표시 한국어 날짜 요일 오전 오후 날짜 형식 로케일 시간 표시 24시간제',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Date/toLocaleDateString',
  },
  {
    id: 'date-diff', name: '날짜 사이 계산', ko: '날짜 차이 구하기', cat: 'date', lv: 2, kind: 'idea',
    easy: '두 날짜를 빼면 그 사이의 밀리초가 나와요. 하루의 밀리초(1000 * 60 * 60 * 24)로 나누면 며칠 차이인지 알 수 있어요.',
    pro: 'Date 끼리 빼면 valueOf() 로 밀리초 숫자가 되어 계산돼요. getTime() 으로 바꿔 빼면 뜻이 더 분명해요. 일광 절약 시간이 있는 곳에서는 하루가 23시간이나 25시간일 수 있어요. 그래서 Math.round 로 맞추거나 Date.UTC() 로 계산해요. Date 끼리 === 로 견주면 같은 순간이어도 서로 다른 객체라 false 이고, < 와 > 는 밀리초로 견줘서 잘 돼요.',
    tips: ['날짜가 같은지는 a.getTime() === b.getTime() 으로 견줘요.', 'Date 끼리 + 로 더하면 숫자가 아니라 글자가 이어 붙어요.', '시각이 섞인 날짜로 날 수를 세면 소수가 나와요. 0시로 맞춘 날짜끼리 빼요.'],
    code: `const today = new Date(2026, 11, 10);
const trip = new Date(2026, 11, 20);
const DAY = 1000 * 60 * 60 * 24;

const diff = trip - today;
console.log(diff);
console.log(\`제주 여행 D-\${Math.round(diff / DAY)}\`);

const back = new Date(2026, 11, 23);
const nights = (back - trip) / DAY;
console.log(\`\${nights}박 \${nights + 1}일\`);

console.log(trip < back, trip.getTime() === new Date(2026, 11, 20).getTime());
console.log(trip === new Date(2026, 11, 20));`,
    see: ['date-new', 'date-get', 'date-set', 'date-now', 'intl-relative-time-format', 'math-round', 'temporal-duration', 'make-dday'],
    kw: '날짜 차이 디데이 D-day 며칠 남았는지 날짜 빼기 기간 계산 몇 박 며칠 경과 일수 getTime',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Date#calculating_elapsed_time',
  },
  {
    id: 'intl-date-time-format', name: 'Intl.DateTimeFormat', ko: '날짜 꼴 정하기', cat: 'date', lv: 3, kind: 'class', tok: ['DateTimeFormat'],
    easy: '날짜와 시각을 나라와 쓰임에 맞는 글자로 바꿔 주는 도구예요. 꼴을 한 번 정해 두고 여러 날짜에 같은 꼴로 써요.',
    pro: 'new Intl.DateTimeFormat(locales, options) 로 만들고 format(date) 로 바꿔요. dateStyle 과 timeStyle 에 full, long, medium, short 를 주면 정해진 꼴이 나와요. year, month, weekday 같은 칸을 하나씩 정할 수도 있지만, 두 방식을 섞을 수는 없어요. timeZone 으로 어느 시간대로 보일지 정해요. formatRange() 는 기간을, formatToParts() 는 조각으로 나눈 결과를 줘요.',
    tips: ["timeZone 을 안 주면 보는 사람의 시간대를 따라요. 한국 시각으로 고정하려면 'Asia/Seoul' 을 줘요.", 'dateStyle 과 year, month 같은 칸을 함께 주면 TypeError 가 나요.', '날짜를 여러 개 바꿀 때는 하나를 만들어 다시 써요. toLocaleDateString() 을 여러 번 부르는 것보다 빨라요.'],
    sig: 'new Intl.DateTimeFormat(locales, options)', params: [['locales', "'ko-KR' 같은 언어 태그. 안 주면 브라우저 설정"], ['options', '{ dateStyle, timeStyle, timeZone, year, month, day, weekday } 같은 설정']], ret: 'format() 메서드를 가진 객체',
    code: `const start = new Date('2026-12-20T09:30:00+09:00');
const end = new Date('2026-12-23T18:00:00+09:00');
const timeZone = 'Asia/Seoul';

const full = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'full', timeZone });
console.log(full.format(start));

const both = new Intl.DateTimeFormat('ko-KR', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone,
});
console.log(both.format(start));

const days = new Intl.DateTimeFormat('ko-KR', {
  month: 'long',
  day: 'numeric',
  timeZone,
});
console.log(days.formatRange(start, end));

const paris = new Intl.DateTimeFormat('ko-KR', {
  timeStyle: 'short',
  timeZone: 'Europe/Paris',
});
console.log('파리 시각', paris.format(start));`,
    see: ['date-to-locale', 'intl-relative-time-format', 'intl-number-format', 'date-to-iso-string', 'date-new', 'intl-locale', 'intl-date-calendar'],
    kw: '날짜 포맷 날짜 형식 시간대 타임존 국제화 i18n 요일 기간 표시 dateStyle timeStyle 인틀',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat',
  },
  {
    id: 'intl-relative-time-format', name: 'Intl.RelativeTimeFormat', ko: '얼마 전 얼마 후 표시', cat: 'date', lv: 3, kind: 'class', since: 2020, tok: ['RelativeTimeFormat'],
    easy: "'3일 전', '내일', '2시간 전' 처럼 지금부터 얼마나 떨어졌는지를 그 나라 말로 바꿔 줘요.",
    pro: "new Intl.RelativeTimeFormat(locales, options) 로 만들고 format(값, 단위) 로 바꿔요. 단위는 year, quarter, month, week, day, hour, minute, second 이고 끝에 s 를 붙여도 돼요. 값이 음수면 지난 일, 양수면 올 일이에요. numeric: 'auto' 를 주면 '1일 전' 대신 '어제', '모레' 같은 말을 써요. 날짜의 차이는 직접 계산해서 넣어야 해요.",
    tips: ['며칠 차이인지는 대신 계산해 주지 않아요. 날짜를 빼서 단위에 맞는 수를 직접 넣어요.', "numeric: 'auto' 가 없으면 format(0, 'day') 가 '오늘' 이 아니라 '0일 후' 예요.", "단위를 'decade' 처럼 없는 것으로 주면 RangeError 가 나요."],
    sig: 'new Intl.RelativeTimeFormat(locales, options)', params: [['locales', "'ko' 같은 언어 태그. 안 주면 브라우저 설정"], ['options', "{ numeric: 'auto' } 같은 설정. style 로 길이를 정해요"]], ret: 'format(값, 단위) 메서드를 가진 객체',
    code: `const rtf = new Intl.RelativeTimeFormat('ko', { numeric: 'auto' });

console.log(rtf.format(-1, 'day'), rtf.format(1, 'day'), rtf.format(2, 'day'));
console.log(rtf.format(-3, 'day'), rtf.format(3, 'day'));
console.log(rtf.format(-2, 'hour'), rtf.format(1, 'week'));

const plain = new Intl.RelativeTimeFormat('ko');
console.log(plain.format(-1, 'day'), plain.format(0, 'day'));

const DAY = 1000 * 60 * 60 * 24;
const today = new Date(2026, 11, 10);
const trip = new Date(2026, 11, 20);
console.log('제주 여행:', rtf.format(Math.round((trip - today) / DAY), 'day'));`,
    see: ['date-diff', 'intl-date-time-format', 'intl-number-format', 'date-now', 'math-round', 'intl-duration-format', 'make-time-ago'],
    kw: '상대 시간 몇 분 전 며칠 전 어제 내일 모레 방금 몇 시간 후 시간 표시 인틀',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat',
  },
] satisfies JsEntry[]

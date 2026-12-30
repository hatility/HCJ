// 수 넷째 묶음: 세제곱근 · 거꾸로 삼각 함수 · 작은 수의 로그, 정확한 정수, 숫자를 돈 · 단위 · 퍼센트로 적는 Intl 설정
import type { JsEntry } from '../../types'

export default [
  // ─── 셈 ───
  {
    id: 'math-cbrt', name: 'Math.cbrt()', ko: '세제곱근 구하기', cat: 'number', lv: 3, kind: 'method',
    easy: '세 번 곱해서 그 수가 되는 값, 곧 세제곱근을 돌려줘요. 부피를 알 때 정육면체의 한 변을 구할 수 있어요. 음수도 넣을 수 있어요.',
    pro: '음수의 세제곱근은 음수라서, Math.sqrt() 와 달리 음수에도 답이 있어요. x ** (1 / 3) 로 대신하면 두 가지가 어긋나요. 1 / 3 이 딱 떨어지게 담기지 않아 64 ** (1 / 3) 은 3.9999999999999996 이고, 음수는 NaN 이 돼요. 0, -0, NaN, Infinity 는 넣은 그대로 나와요. 숫자가 아닌 값은 숫자로 바꿔서 셈해요.',
    tips: ['부피를 두 배로 키우려면 변에 2 가 아니라 Math.cbrt(2), 약 1.26 을 곱해요. 변이 두 배면 부피는 여덟 배예요.', '어떤 정수의 세제곱인지 보려면 Math.round(Math.cbrt(n)) ** 3 === n 으로 되짚어 봐요.', '네제곱근은 Math.sqrt(Math.sqrt(x)) 로 구해요. 그 위는 x ** (1 / n) 을 쓰고 반올림해요.'],
    sig: 'Math.cbrt(x)', params: [['x', '세제곱근을 구할 수']], ret: '세제곱근',
    code: `console.log(Math.cbrt(64), 64 ** (1 / 3));
console.log(Math.cbrt(-8), (-8) ** (1 / 3));

// 부피가 27000㎤ 인 정육면체 가방의 한 변
const side = Math.cbrt(27000);
console.log(\`\${side}cm, 부피가 두 배면 \${(side * Math.cbrt(2)).toFixed(1)}cm\`);

const isCube = (n) => Math.round(Math.cbrt(n)) ** 3 === n;
console.log(isCube(125), isCube(126));`,
    see: ['math-sqrt', 'math-pow', 'math-hypot', 'floating-point', 'math-sign'],
    kw: '세제곱근 삼제곱근 큐브루트 cube root 3제곱근 세 번 곱한 부피 한 변 n제곱근 루트',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/cbrt',
  },
  {
    id: 'math-inverse-trig', name: 'Math.asin() · acos() · atan()', ko: '값에서 각도 구하기', cat: 'number', lv: 3, kind: 'method',
    easy: '사인, 코사인, 탄젠트 값을 알 때 그 각도를 거꾸로 구해요. 비탈길이 몇 도인지, 두 방향이 얼마나 벌어졌는지 잴 때 써요.',
    pro: '결과는 라디안이에요. 180 / Math.PI 를 곱해야 도가 돼요. asin() 은 -90도부터 90도, acos() 은 0도부터 180도, atan() 은 -90도부터 90도 사이로만 답해요. asin() 과 acos() 은 -1 부터 1 까지만 받고, 벗어나면 NaN 이에요. atan() 은 아무 수나 받지만 y / x 로 나눈 값만 봐서, 정반대 방향도 같은 각도로 나와요. 방향까지 가리려면 Math.atan2(y, x) 를 써요.',
    tips: ['소수 오차로 1 을 살짝 넘은 값이 들어가면 NaN 이 돼요. Math.min(1, Math.max(-1, x)) 로 먼저 가둬요.', '끝자리는 브라우저마다 달라요. asin(0.5) 을 도로 바꾸면 크롬은 30.000000000000004, 사파리는 29.999999999999996 이에요.', '경사 10% 는 10도가 아니에요. 100m 를 가는 동안 10m 오른다는 뜻이라 약 5.7도예요.'],
    sig: 'Math.asin(x) · Math.acos(x) · Math.atan(x)', params: [['x', '사인 · 코사인 · 탄젠트 값. asin 과 acos 은 -1 부터 1 까지']], ret: '라디안 각도. 범위 밖이면 NaN',
    code: `const toDeg = (rad) => Math.round((rad * 180) / Math.PI);
const asinDeg = (x) => toDeg(Math.asin(x));
const acosDeg = (x) => toDeg(Math.acos(x));
console.log([0, 0.5, 1].map(asinDeg));
console.log([0, 0.5, 1].map(acosDeg));

const slope = (percent) => (Math.atan(percent / 100) * 180) / Math.PI;
console.log(\`경사 10% 는 \${slope(10).toFixed(1)}도\`);

const both = (x, y) => [Math.atan(y / x), Math.atan2(y, x)].map(toDeg);
console.log(both(1, 1), both(-1, -1));

console.log([1, 1.0000000000000002].map(acosDeg));`,
    see: ['math-trig', 'math-pi', 'math-hypot', 'math-hyperbolic', 'math-min', 'css:fn-trig'],
    kw: '아크사인 아크코사인 아크탄젠트 역삼각함수 역삼각 함수 arcsin arccos arctan 각도 구하기 경사도 기울기 라디안을 도로 비탈',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/asin',
  },
  {
    id: 'math-log1p', name: 'Math.log1p()', ko: '1 을 더한 값의 로그', cat: 'number', lv: 3, kind: 'method',
    easy: '넣은 수에 1 을 더한 값의 자연로그를 구해요. 0 에 아주 가까운 수를 넣어도 자릿수를 잃지 않아서, 작은 이율이나 변화율을 셈할 때 써요.',
    pro: 'Math.log(1 + x) 와 뜻은 같아요. 하지만 x 가 아주 작으면 1 을 더하는 순간 x 의 뒤쪽 자릿수가 잘려 나가요. 1 + 1e-16 은 그냥 1 이라서 log 는 0 이 되지만, log1p(1e-16) 은 1e-16 을 제대로 돌려줘요. x 가 -1 이면 -Infinity, 그보다 작으면 NaN 이에요. 거꾸로 하는 셈은 Math.expm1(x) 예요.',
    tips: ['이름은 log 와 1 plus 를 이은 말이에요. 가운데 글자는 소문자 엘이 아니라 숫자 1 이에요.', '1 을 미리 더해서 넣지 않아요. 5% 이율이면 1.05 가 아니라 0.05 를 넣어요.', 'x 가 0.1 보다 크면 Math.log(1 + x) 와 차이가 거의 없어요. 그때는 읽기 쉬운 쪽을 써요.'],
    sig: 'Math.log1p(x)', params: [['x', '1 을 더하기 전의 수. -1 보다 큰 수']], ret: '1 + x 의 자연로그',
    code: `console.log(Math.log1p(Math.E - 1), Math.log1p(0));
console.log(Math.log1p(-1), Math.log1p(-2));

const tiny = 1e-16;
console.log(1 + tiny === 1);
console.log(Math.log(1 + tiny), Math.log1p(tiny));

// 하루에 0.01% 씩 불어나면 며칠 만에 두 배가 될까요
const rate = 0.0001;
console.log(\`\${Math.ceil(Math.LN2 / Math.log1p(rate))}일\`);

const back = Math.expm1(Math.log1p(1e-10));
console.log(back, Math.exp(Math.log(1 + 1e-10)) - 1);`,
    see: ['math-log', 'math-exp', 'math-constants', 'floating-point', 'number-epsilon'],
    kw: '로그원피 로그 1 더하기 ln(1+x) 자연로그 작은 수 정밀도 자릿수 손실 복리 이율 수익률 로그 expm1 반대',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Math/log1p',
  },
  {
    id: 'number-is-safe-integer', name: 'Number.isSafeInteger()', ko: '정확한 정수인지 확인', cat: 'number', lv: 3, kind: 'method',
    easy: '숫자가 정확하게 담긴 정수이면 true 예요. 약 9천조를 넘으면 끝자리가 바뀔 수 있어서 false 로 알려 줘요.',
    pro: '정수이면서 -(2^53 - 1) 부터 2^53 - 1 사이일 때만 true 예요. 2^53 은 딱 맞게 담기는데도 false 예요. 2^53 + 1 을 적어도 2^53 으로 담겨서, 원래 어느 수였는지 알 수 없기 때문이에요. Number.isInteger() 처럼 값을 숫자로 바꾸지 않고 봐요. 문자열, BigInt, NaN, Infinity, 소수는 모두 false 예요.',
    tips: ['두 수가 모두 안전해도 곱한 결과는 범위를 넘을 수 있어요. 결과도 물어봐요.', 'JSON.parse() 를 거친 뒤에 물으면 늦어요. 끝자리는 벌써 바뀌었어요. 긴 id 는 서버에서 글자로 받아요.', '이미 어긋난 숫자를 BigInt(n) 으로 바꿔도 되돌아오지 않아요. 글자에서 바로 BigInt(text) 로 읽어요.'],
    sig: 'Number.isSafeInteger(value)', params: [['value', '살펴볼 값']], ret: 'true 나 false',
    code: `console.log(Number.isSafeInteger(2 ** 53));
console.log(Number.isSafeInteger(2 ** 53 - 1));
console.log(2 ** 53 === 2 ** 53 + 1);
console.log(Number.isSafeInteger('18'), Number.isSafeInteger(18.5));

// 안전하면 숫자로, 아니면 BigInt 로 읽어요
const toId = (text) => {
  const n = Number(text);
  return Number.isSafeInteger(n) ? n : BigInt(text);
};
console.log(toId('1204'), toId('9007199254740993'));
console.log(Number('9007199254740993'));`,
    see: ['number-max-safe', 'number-is-integer', 'bigint', 'json-parse', 'number-convert'],
    kw: '안전한 정수 이즈세이프인티저 큰 정수 끝자리 바뀜 긴 id 숫자 깨짐 2의 53승 9007199254740991 정밀도 확인',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Number/isSafeInteger',
  },
  // ─── 숫자를 글로 적는 설정 (Intl.NumberFormat · toLocaleString) ───
  {
    id: 'intl-number-currency', name: "style: 'currency'", ko: '돈으로 적기', cat: 'number', lv: 2, kind: 'prop',
    easy: "숫자를 '₩1,200', 'US$85.50' 처럼 통화 기호와 쉼표를 붙여 적어요. 통화마다 다른 소수 자리도 알아서 맞춰요.",
    pro: "style 과 함께 currency 에 'KRW' 같은 세 글자 통화 코드를 줘요. 빼면 TypeError 예요. 원과 엔은 소수 없이 반올림하고, 달러와 유로는 두 자리까지 적어요. currencyDisplay 로 적는 법을 골라요. 'narrowSymbol' 은 US$ 대신 $, 'code' 는 KRW, 'name' 은 대한민국 원이에요. currencySign: 'accounting' 을 주면 음수를 괄호로 묶어요.",
    tips: ['환율은 셈하지 않아요. 120000 을 USD 로 적으면 12만 원어치 달러가 아니라 12만 달러가 돼요.', "'1,200원' 처럼 뒤에 붙이는 꼴은 고를 수 없어요. toLocaleString('ko-KR') 뒤에 '원' 을 이어 붙여요.", '기호와 숫자 사이가 줄이 안 바뀌는 빈칸(U+00A0)일 때가 있어요. 보통 빈칸과 견주면 다르다고 나와요.'],
    sig: "new Intl.NumberFormat(locales, { style: 'currency', currency })", params: [['currency', "통화 코드: 'KRW' · 'USD'. 꼭 줘요"], ['currencyDisplay', "'symbol'(기본값) · 'narrowSymbol' · 'code' · 'name'"], ['currencySign', "'standard'(기본값) · 'accounting'"]],
    code: `const money = (value, currency, more) =>
  value.toLocaleString('ko-KR', { style: 'currency', currency, ...more });

const codes = ['KRW', 'USD', 'EUR'];
console.log(codes.map((c) => money(1200.5, c)));

console.log(money(85.5, 'USD', { currencyDisplay: 'narrowSymbol' }));
console.log(money(120000, 'KRW', { currencyDisplay: 'name' }));
console.log(money(-3000, 'KRW'));
console.log(money(-3000, 'KRW', { currencySign: 'accounting' }));

console.log(\`\${(120000).toLocaleString('ko-KR')}원\`);`,
    tok: ['currency', 'currencyDisplay', 'currencySign'],
    see: ['intl-number-format', 'to-locale-string', 'make-won', 'intl-number-parts', 'msg-currency-code', 'intl-number-compact'],
    kw: '원화 표시 달러 표시 통화 기호 금액 표시 가격 표시 원 붙이기 currency 커런시 KRW USD 소수점 두 자리 돈 단위',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat',
  },
  {
    id: 'intl-number-compact', name: "notation: 'compact'", ko: '만 · 억으로 줄여 적기', cat: 'number', lv: 2, kind: 'prop', since: 2021,
    easy: "큰 수를 '1.2만', '3억' 처럼 짧게 적어요. 조회수나 사람 수처럼 어림으로 보여 줘도 되는 곳에 써요.",
    pro: "한국어는 천, 만, 억, 조로 끊고 영어는 K, M, B 로 끊어요. 소수 자리를 따로 정하지 않으면, 앞자리가 하나일 때만 소수 한 자리까지 적어요. 그래서 12000 은 1.2만, 123456 은 12만이에요. maximumFractionDigits 에 1 을 주면 12.3만이 돼요. compactDisplay 를 'long' 으로 주면 영어는 12 thousand 처럼 풀어 적고, 한국어는 그대로예요.",
    tips: ["반올림해서 단위가 올라가기도 해요. 9999 는 1만이 돼요. roundingMode: 'floor' 를 주면 9.9천이에요.", '어림이라 정확한 수는 사라져요. 자세히 보는 화면에는 원래 수를 그대로 적어요.', "style: 'currency' 와 함께 쓰면 '₩12만' 처럼 돈도 짧게 적어요."],
    sig: "new Intl.NumberFormat(locales, { notation: 'compact' })", params: [['compactDisplay', "'short'(기본값) · 'long'"], ['maximumFractionDigits', '소수점 아래 자리 수의 끝']],
    code: `const short = new Intl.NumberFormat('ko-KR', { notation: 'compact' });
const views = [999, 1200, 12000, 300000000];
console.log(views.map((n) => short.format(n)));

const en = new Intl.NumberFormat('en-US', { notation: 'compact' });
console.log(views.map((n) => en.format(n)));

const fine = new Intl.NumberFormat('ko-KR', {
  notation: 'compact',
  maximumFractionDigits: 1,
});
console.log(short.format(123456), fine.format(123456));
console.log(short.format(9999), fine.format(9999));`,
    tok: ['notation', 'compactDisplay'],
    see: ['intl-number-format', 'make-hangul-number', 'intl-number-currency', 'to-fixed', 'vs-rounding'],
    kw: '조회수 표시 만 단위 억 단위 큰 수 줄이기 숫자 축약 1.2만 1K 1M 천 단위 K 표시 컴팩트 notation 좋아요 수',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat',
  },
  {
    id: 'intl-number-unit', name: "style: 'unit'", ko: '단위 붙이기', cat: 'number', lv: 3, kind: 'prop', since: 2021,
    easy: "숫자에 °C, km, L 같은 단위를 그 나라 말에 맞게 붙여요. '18킬로미터' 처럼 말로 풀어 적을 수도 있어요.",
    pro: "unit 에 'celsius', 'kilometer', 'liter' 처럼 정해진 영어 이름을 줘요. 'km' 같은 줄임말은 RangeError 예요. 'kilometer-per-hour' 처럼 -per- 로 둘을 이으면 '18km/h' 가 돼요. unitDisplay 는 'short'(18km, 기본값), 'long'(18킬로미터), 'narrow' 가운데 골라요. 띄어쓰기도 말마다 달라서, 한국어는 숫자에 붙이고 영어는 18 km 처럼 띄어요.",
    tips: ['단위를 바꿔 셈해 주지는 않아요. 화씨로 보여 주려면 먼저 계산한 뒤 fahrenheit 로 적어요.', "쓸 수 있는 이름은 Intl.supportedValuesOf('unit') 로 봐요.", "'1시간 30분' 처럼 단위 둘을 나란히 적는 일은 Intl.DurationFormat 이 해요."],
    sig: "new Intl.NumberFormat(locales, { style: 'unit', unit })", params: [['unit', "단위 이름: 'celsius' · 'kilometer-per-hour'. 꼭 줘요"], ['unitDisplay', "'short'(기본값) · 'long' · 'narrow'"]],
    code: `const withUnit = (value, unit, unitDisplay = 'short') =>
  value.toLocaleString('ko-KR', { style: 'unit', unit, unitDisplay });

const units = ['celsius', 'kilometer', 'liter', 'hour'];
console.log(units.map((u) => withUnit(18, u)));
console.log(units.map((u) => withUnit(18, u, 'long')));

console.log(withUnit(60, 'kilometer-per-hour'));
console.log(withUnit(60, 'kilometer-per-hour', 'long'));
console.log((18).toLocaleString('en-US', { style: 'unit', unit: 'kilometer' }));

try {
  withUnit(18, 'km');
} catch (e) {
  console.log(e.name);
}`,
    tok: ['unit', 'unitDisplay'],
    see: ['intl-number-format', 'intl-supported-values', 'intl-duration-format', 'intl-number-sign', 'to-locale-string'],
    kw: '섭씨 표시 온도 표시 도 붙이기 킬로미터 표시 거리 표시 용량 표시 메가바이트 시속 단위 표기 celsius kilometer unit',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat',
  },
  {
    id: 'intl-number-percent', name: "style: 'percent'", ko: '퍼센트로 적기', cat: 'number', lv: 2, kind: 'prop',
    easy: "0.73 같은 비율을 '73%' 로 적어요. 100 을 곱하고 반올림하고 % 를 붙이는 일을 한 번에 해 줘요.",
    pro: '넣은 값에 100 을 곱해서 적어요. 소수 자리를 따로 정하지 않으면 정수로 반올림해서 0.735 는 74% 예요. maximumFractionDigits 에 1 을 주면 73.5% 가 돼요. % 의 자리도 말마다 달라요. 독일어와 프랑스어는 숫자와 % 사이를 띄우고, 터키어는 %80 처럼 앞에 적어요. 1.5 는 150% 예요.',
    tips: ["이미 퍼센트인 73 을 넣으면 7,300% 가 돼요. 그때는 style: 'unit' 에 unit: 'percent' 를 줘요.", 'Math.round(0.285 * 100) 은 28 이지만 여기서는 29% 예요. 곱할 때 생기는 소수 오차에 걸리지 않아요.', '0 / 0 은 NaN%, 3 / 0 은 ∞% 로 나와요. 전체가 0 인지 먼저 봐요.'],
    sig: "new Intl.NumberFormat(locales, { style: 'percent' })", params: [['maximumFractionDigits', '소수점 아래 자리 수의 끝. 기본값 0'], ['minimumFractionDigits', '꼭 적을 소수 자리 수']],
    code: `const percent = new Intl.NumberFormat('ko-KR', { style: 'percent' });
console.log(percent.format(0.73), percent.format(0.735));

const fine = new Intl.NumberFormat('ko-KR', {
  style: 'percent',
  maximumFractionDigits: 1,
});
console.log(fine.format(0.735), fine.format(0.8));

const packed = 3;
const items = 4;
console.log(\`짐 싸기 \${percent.format(packed / items)} 끝\`);

console.log(percent.format(73));
console.log((73).toLocaleString('ko-KR', { style: 'unit', unit: 'percent' }));`,
    see: ['intl-number-format', 'make-percent', 'to-fixed', 'intl-number-unit', 'math-round', 'html:progress'],
    kw: '퍼센트 표시 백분율 비율 표시 확률 표시 할인율 진행률 퍼센트기호 소수를 퍼센트로 percent 퍼센티지',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat',
  },
  {
    id: 'intl-number-sign', name: 'signDisplay', ko: '더하기 빼기 부호 붙이기', cat: 'number', lv: 3, kind: 'prop', since: 2021,
    easy: '숫자 앞에 + 나 - 를 언제 붙일지 정해요. 어제보다 3도 올랐다는 것을 +3 으로 적고 싶을 때 써요.',
    pro: "기본값 'auto' 는 음수에만 - 를 붙여요. 'always' 는 늘 붙이고, 'exceptZero' 는 0 만 빼고 붙이고, 'never' 는 붙이지 않아요. 반올림한 뒤의 값을 보고 정하는 점이 편해요. -0.2 를 정수로 적으면 'auto' 는 -0 이지만 'exceptZero' 와 'negative' 는 0 이에요. 'negative' 는 2023년부터 세 브라우저에서 모두 돼요. 단위, 퍼센트, 통화와 함께 쓸 수 있어요.",
    tips: ["'+' + n 으로 붙이면 음수가 '+-2' 가 돼요. 부호는 이 설정에 맡겨요.", '오르고 내린 것을 색으로만 알리면 못 알아보는 사람이 있어요. 부호를 함께 적어요.', '스웨덴어처럼 하이픈 대신 긴 빼기표(−)를 쓰는 말도 있어요. 적은 글을 Number() 로 되돌려 읽지 않아요.'],
    sig: 'new Intl.NumberFormat(locales, { signDisplay })', params: [['signDisplay', "'auto'(기본값) · 'always' · 'exceptZero' · 'negative' · 'never'"]],
    code: `const signed = new Intl.NumberFormat('ko-KR', { signDisplay: 'exceptZero' });
const diffs = [3, -2, 0];
console.log(diffs.map((d) => signed.format(d)));
console.log(\`어제보다 \${signed.format(21 - 18)}도\`);

for (const signDisplay of ['auto', 'always', 'exceptZero', 'negative']) {
  const nf = new Intl.NumberFormat('ko-KR', {
    signDisplay,
    maximumFractionDigits: 0,
  });
  console.log(signDisplay, nf.format(3), nf.format(0), nf.format(-0.2));
}`,
    see: ['intl-number-format', 'math-sign', 'intl-number-unit', 'intl-number-percent', 'number-type'],
    kw: '플러스 표시 + 붙이기 양수 부호 등락 표시 오른 만큼 증감 표시 차이 표시 마이너스 영 -0 없애기 사인디스플레이',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat',
  },
  {
    id: 'intl-number-parts', name: 'nf.formatRange() · formatToParts()', ko: '숫자 범위와 조각', cat: 'number', lv: 3, kind: 'method', since: 2023,
    easy: "formatRange() 는 두 수를 '₩30,000 ~ ₩50,000' 처럼 범위로 이어요. formatToParts() 는 숫자를 기호, 쉼표, 자릿수 조각으로 나눠 줘서 기호만 따로 꾸밀 수 있어요.",
    pro: 'formatRange() 는 3~12°C 처럼 함께 쓰는 단위를 한 번만 적기도 해요. 반올림해서 두 수가 같아지면 ~₩30,000 처럼 어림이라는 표시를 앞에 붙여요. formatToParts() 의 조각은 { type, value } 객체이고, value 를 차례로 이으면 format() 의 결과와 같아요. type 은 currency, integer, group(쉼표), decimal, fraction, unit, minusSign 같은 이름이에요. 범위를 조각으로 받으려면 formatRangeToParts() 를 써요.',
    tips: ['formatRange() 는 앞의 수가 더 커도 그대로 이어요. 작은 수를 먼저 넣는 것은 스스로 챙겨요.', '쉼표가 있으면 integer 조각이 여럿이에요. 하나만 꺼내면 1,200 에서 1 만 나와요.', 'formatToParts() 는 2019년부터, formatRange() 는 2023년부터 세 브라우저에서 모두 돼요.'],
    sig: 'nf.formatRange(start, end) · nf.formatToParts(number)', params: [['start · end', '범위의 두 끝'], ['number', '조각낼 수']], ret: '범위를 적은 문자열 · 조각의 배열',
    code: `const won = new Intl.NumberFormat('ko-KR', {
  style: 'currency',
  currency: 'KRW',
});
console.log(won.formatRange(30000, 50000));
console.log(won.formatRange(30000, 30000));

const temp = new Intl.NumberFormat('ko-KR', { style: 'unit', unit: 'celsius' });
console.log(temp.formatRange(3, 12));

const parts = won.formatToParts(1200);
console.log(parts);
const digits = parts.filter((p) => p.type !== 'currency');
console.log(digits.map((p) => p.value).join(''), '원');`,
    tok: ['formatRange', 'formatToParts', 'formatRangeToParts'],
    see: ['intl-number-format', 'intl-number-currency', 'intl-date-parts', 'intl-date-range', 'intl-number-unit'],
    kw: '통화 기호만 작게 원 기호 분리 숫자 나누기 조각 가격 범위 물결표 ~ 최저 최고 기온 포맷투파츠 포맷레인지',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/formatRange',
  },
] satisfies JsEntry[]

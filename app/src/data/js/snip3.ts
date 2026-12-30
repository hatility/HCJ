// 만들기 · 짧은 코드 3: 수 · 날짜 · 기다리는 일을 다루는 함수들. 복사해서 바로 써요. 화면 없이 콘솔로 결과를 봐요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'make-mask-email', name: '이메일 가리기', ko: '앞 글자만 보이게', cat: 'snip', lv: 2, kind: 'make',
    easy: "'haneul26@example.com' 을 'ha***@example.com' 으로 바꿔요. 어느 주소로 메일을 보냈는지, 본인만 알아보면 되는 곳에 써요.",
    pro: '별표는 글자 수와 상관없이 늘 세 개예요. 수를 맞추면 아이디가 몇 글자인지까지 알려 주게 돼요. 한 글자짜리 아이디는 그 글자가 다 보이지만, 별표가 늘 세 개라 그것이 전부인 줄은 몰라요. 따옴표로 감싼 아이디에는 @ 가 또 들 수 있어서, 뒤에서부터 찾는 lastIndexOf() 로 마지막 @ 를 찾아요. @ 가 없거나 맨 앞에 있으면 이메일이 아닌 값이라 통째로 가려요.',
    tips: ['회사 이름이 든 주소는 @ 뒤만 봐도 누구인지 짐작돼요. 그런 곳에서는 @ 뒤도 첫 글자만 남겨요.', '비밀번호 찾기에서는 가린 주소도 보여 주지 않는 편이 안전해요. 그 아이디로 가입한 사람이 있는지 드러나요.', '가린 글로 같은 사람인지 견주지 말아요. 서로 다른 주소가 똑같이 보일 수 있어요.'],
    code: `function maskEmail(email = '') {
  const at = email.lastIndexOf('@');
  if (at < 1) return '***';
  const shown = email.slice(0, at > 3 ? 2 : 1);
  return \`\${shown}***\${email.slice(at)}\`;
}

console.log(maskEmail('haneul26@example.com'));

const members = ['a@example.com', 'bom@example.com', 'garam@example.com'];
for (const email of members) {
  console.log(maskEmail(email));
}
console.log(maskEmail('bom'), maskEmail(''));`,
    see: ['make-mask', 'string-last-index-of', 'string-slice', 'find-email', 'html:input-email', 'make-truncate-middle'],
    kw: '마스킹 masking 이메일 메일 주소 별표 아이디 일부 숨기기 개인정보 비공개',
  },
  {
    id: 'make-random-color', name: '무작위 색', ko: '흰 글자가 읽히는 색만', cat: 'snip', lv: 2, kind: 'make', since: 2023,
    easy: '꼬리표나 달력 칸에 칠할 색을 무작위로 골라요. 밝기를 정해 두고 뽑아서, 어떤 색이 나와도 위에 얹은 흰 글자가 읽혀요.',
    pro: "oklch() 는 밝기, 진하기, 색의 방향 차례로 적는 색이에요. 밝기를 사람 눈에 맞춰 두어서, 방향만 바꾸면 어느 색이나 비슷하게 밝아요. 그래서 흰 글자와의 대비가 늘 4.9 를 넘어요. hsl() 로 같은 일을 하면 대비가 1.9 에서 10 까지 벌어져요. 노랑은 밝고 파랑은 어두워서예요. '#' 뒤에 무작위 수를 붙이면 검정이나 흰색에 가까운 색도 나와요. colorOf() 는 글자로 방향을 셈해서, 같은 이름이면 늘 같은 색이에요.",
    tips: ['여러 개를 뽑으면 비슷한 색이 잇달아 나올 수 있어요. 차례 번호에 137.5 를 곱한 각도를 쓰면 골고루 퍼져요.', '새로 그릴 때마다 뽑으면 색이 자꾸 바뀌어요. 뽑은 색을 저장하거나 colorOf() 처럼 이름으로 정해요.', '색만으로 뜻을 나누지 말아요. 글자나 모양을 같이 두면 색을 잘 못 가리는 사람도 알아봐요.'],
    html: `<ul class="tags" id="random"></ul>
<ul class="tags" id="cities"></ul>`,
    css: `.tags {
  display: flex;
  gap: 6px;
  margin: 0 0 10px;
  padding: 0;
  list-style: none;
}
.tags li {
  padding: 8px 12px;
  border-radius: 99px;
  color: #fff;
  font-weight: 600;
}`,
    code: `// 밝기와 진하기는 두고, 색의 방향(0~359도)만 뽑아요
function randomColor() {
  const hue = Math.floor(Math.random() * 360);
  return \`oklch(0.52 0.12 \${hue})\`;
}

// 이름이 같으면 늘 같은 색이 나와요
function colorOf(name) {
  let hue = 0;
  for (const letter of name) {
    hue = (hue * 53 + letter.codePointAt(0)) % 360;
  }
  return \`oklch(0.52 0.12 \${hue})\`;
}

function addTag(list, text, color) {
  const tag = document.createElement('li');
  tag.textContent = text;
  tag.style.background = color;
  document.querySelector(list).append(tag);
}

const skies = ['맑음', '흐림', '비', '눈'];
const cities = ['서울', '부산', '제주', '강릉'];
skies.forEach((sky) => addTag('#random', sky, randomColor()));
cities.forEach((city) => addTag('#cities', city, colorOf(city)));

console.log(randomColor(), randomColor());
console.log(colorOf('제주'), colorOf('제주'));`,
    see: ['css:fn-oklch', 'css:vs-hsl-oklch', 'math-random', 'make-readable-color', 'make-random-pick', 'css:idea-contrast'],
    kw: '랜덤 컬러 random color 색깔 뽑기 태그 색 프로필 배경색 아바타 색 글자마다 다른 색',
  },
  {
    id: 'make-date-list', name: '날짜 목록', ko: '첫날부터 끝날까지', cat: 'snip', lv: 2, kind: 'make',
    easy: '첫날과 끝날을 주면 그 사이의 날짜를 하루씩 모두 적어 줘요. 여행 일정표에 날마다 한 칸씩 만들기 좋아요.',
    pro: "'2026-12-30' 처럼 날짜만 적은 글은 UTC 0시로 읽혀요. UTC 에는 서머타임이 없어서, 24시간씩 더하면 늘 다음 날 0시예요. 꺼낼 때도 UTC 로 적는 toISOString() 을 써서 하루가 밀리지 않아요. 달과 해가 바뀌는 곳, 윤년의 2월 29일도 저절로 맞아요. 끝날이 첫날보다 앞이거나 날짜로 읽히지 않는 글이면 빈 배열이 나와요. Temporal.PlainDate 를 쓰면 add({ days: 1 }) 을 되풀이해 같은 목록을 만들 수 있어요.",
    tips: ["요일을 붙일 때도 timeZone: 'UTC' 를 줘요. 빼먹으면 미국처럼 UTC 보다 늦은 곳에서 하루 앞 날짜가 나와요.", '끝날도 들어가요. 숙박처럼 떠나는 날을 빼야 하면 <= 를 < 로 바꿔요.', "'2026-02-31' 같은 없는 날은 크롬이 3월 3일로 읽어요. 사파리는 날짜로 보지 않아요. 받은 글이면 먼저 확인해요."],
    code: `const DAY = 24 * 60 * 60 * 1000;

function dateList(from, to) {
  const days = [];
  const last = Date.parse(to);
  for (let time = Date.parse(from); time <= last; time += DAY) {
    days.push(new Date(time).toISOString().slice(0, 10));
  }
  return days;
}

console.log(dateList('2026-12-30', '2027-01-02'));

const label = new Intl.DateTimeFormat('ko-KR', {
  month: 'long',
  day: 'numeric',
  weekday: 'short',
  timeZone: 'UTC',
});
for (const day of dateList('2028-02-28', '2028-03-01')) {
  console.log(label.format(new Date(day)));
}

console.log(dateList('2026-01-01', '2026-12-31').length);
console.log(dateList('2026-12-25', '2026-12-24'));`,
    see: ['date-parse', 'date-to-iso-string', 'intl-date-time-format', 'make-nights', 'make-range', 'make-calendar', 'temporal-add'],
    kw: '날짜 배열 기간 사이 날짜 모두 구하기 날짜 범위 일정표 하루씩 반복 between dates',
  },
  {
    id: 'make-map-range', name: '눈금 바꾸기', ko: '0~100 을 0~360 으로', cat: 'snip', lv: 2, kind: 'make',
    easy: '한 눈금의 값을 다른 눈금의 같은 자리로 옮겨요. 습도 60% 는 막대 길이가 되고, 기온은 파랑에서 빨강 사이의 색이 돼요.',
    pro: '값이 첫 눈금의 어디쯤인지 0 과 1 사이의 수로 구한 뒤, 둘째 눈금에서 그만큼 나아가요. 눈금은 거꾸로 적어도 돼요. [240, 0] 처럼 적으면 값이 커질수록 결과는 작아져요. 눈금을 벗어난 값은 끝에서 멈추게 했어요. 그대로 뻗어 나가게 하려면 Math.min() 과 Math.max() 를 빼요. 첫 눈금의 두 끝이 같으면 0 으로 나누게 돼서 먼저 걸러요.',
    tips: ['원의 지름에 그대로 옮기면 두 배인 값이 네 배로 커 보여요. 넓이가 값을 따르게 Math.sqrt() 를 거쳐요.', '마우스 자리도 같은 셈이에요. 0 에서 요소 너비까지의 눈금을 0 에서 100 까지로 옮기면 돼요.'],
    code: `function mapRange(n, [a, b], [c, d]) {
  if (a === b) return c;
  const rate = (n - a) / (b - a);
  return c + (d - c) * Math.min(Math.max(rate, 0), 1);
}

console.log(mapRange(25, [0, 100], [0, 360]));

// 추우면 파랑(240도), 더우면 빨강(0도)
for (const temp of [-10, 18, 40, 45]) {
  const hue = Math.round(mapRange(temp, [-10, 40], [240, 0]));
  console.log(\`\${temp}도: hsl(\${hue} 80% 50%)\`);
}

// 습도를 열 칸짜리 막대로
for (const humidity of [20, 60, 95]) {
  const filled = Math.round(mapRange(humidity, [0, 100], [0, 10]));
  console.log('■'.repeat(filled) + '□'.repeat(10 - filled), humidity);
}`,
    see: ['make-lerp', 'make-clamp', 'css:fn-hsl', 'destructuring-array', 'make-bar-chart', 'html:input-range'],
    kw: '범위 변환 스케일 scale 비례식 정규화 normalize map range 비율 맞추기 단위 눈금',
  },
  {
    id: 'make-korean-number', name: '큰 수 짧게 읽기', ko: '1억 2,345만 꼴로', cat: 'snip', lv: 2, kind: 'make',
    easy: "123456789 를 '1억 2,345만' 으로 줄여요. 조회 수나 방문객 수처럼 자릿수가 많은 수도 한눈에 읽혀요.",
    pro: "가장 큰 단위와 그 바로 아래 단위까지만 적고 나머지는 버려요. 100005000 처럼 만 자리가 비면 '1억' 만 남아요. '1억 5,000' 으로 적으면 1억 5천만으로 잘못 읽기 쉬워요. Intl 의 notation: 'compact' 는 같은 수를 '1.2억' 으로 더 짧게 적어요. 좁은 칸에는 그쪽이, 크기를 견주는 표에는 이쪽이 알맞아요. 우리말 단위는 만 배씩 커져서, 세 자리마다 찍는 쉼표와 끊는 곳이 달라요.",
    tips: ['버린 나머지가 있다는 것을 알리려면 앞에 ‘약’ 을 붙여요.', '받을 돈처럼 끝자리까지 맞아야 하는 수에는 쓰지 말아요. 그때는 돈 단위 붙이기의 readWon() 을 써요.', '9007조를 넘으면 숫자 하나에 끝자리까지 담기지 않아요. 그런 수는 BigInt 로 셈해요.'],
    code: `const UNITS = ['', '만', '억', '조'];
const comma = (n) => n.toLocaleString('ko-KR');

function koreanNumber(n) {
  const whole = Math.trunc(n);
  const all = Math.abs(whole);
  let at = 0;
  while (at < UNITS.length - 1 && all >= 10000 ** (at + 1)) at += 1;

  const unit = 10000 ** at;
  const big = comma(Math.floor(all / unit)) + UNITS[at];
  const next = Math.floor((all % unit) / (unit / 10000));
  const text = next ? \`\${big} \${comma(next)}\${UNITS[at - 1]}\` : big;
  return whole < 0 ? \`-\${text}\` : text;
}

console.log(koreanNumber(123456789));

for (const views of [0, 9999, 10000, 12345, 100005000, 5e12]) {
  console.log(comma(views), koreanNumber(views));
}

const short = new Intl.NumberFormat('ko-KR', { notation: 'compact' });
console.log(short.format(123456789));`,
    see: ['make-won', 'intl-number-compact', 'make-hangul-number', 'to-locale-string', 'number-max-safe', 'math-trunc'],
    kw: '만 단위 억 단위 조 단위 조회수 표시 숫자 줄이기 큰 숫자 한글 단위 만억조 축약',
  },
  {
    id: 'make-korean-order', name: '첫째 · 둘째', ko: '우리말로 차례 세기', cat: 'snip', lv: 2, kind: 'make',
    easy: "1, 2, 3 을 '첫째', '둘째', '셋째' 로 바꿔요. 여행 일정에 '첫째 날' 을 적거나 차례를 말로 읽어 줄 수 있어요.",
    pro: '우리말 수는 십 단위 말과 한 자리 말을 이어 붙이면 돼요. 규칙에서 벗어나는 것만 따로 챙겨요. 1 은 ‘첫’ 이지만 11 은 ‘열한’ 이고, 20 은 ‘스무’ 지만 21 은 ‘스물한’ 이에요. 2 는 ‘둘째’ 인데 12 부터는 ‘열두째’, ‘스물두째’ 로 적어요. ‘열둘째’ 는 열두 개째라는 다른 뜻이에요. ‘번째’ 앞에서는 셋이 ‘세’, 넷이 ‘네’ 로 바뀌어요. 100 부터는 ‘100번째’ 처럼 숫자로 적어요.',
    tips: ['시각도 같은 말로 세요. counting(3) 뒤에 ‘시’ 를 붙이면 ‘세 시’ 가 돼요.', '좁은 칸이나 번호가 많은 목록에서는 ‘12번째’ 처럼 숫자가 더 빨리 읽혀요.', "영어의 1st, 2nd 는 Intl.PluralRules 의 type: 'ordinal' 로 골라요. 우리말 차례를 만들어 주는 것은 Intl 에 없어요."],
    code: `const TENS = [
  '', '열', '스물', '서른', '마흔',
  '쉰', '예순', '일흔', '여든', '아흔',
];
const ONES = [
  '', '한', '두', '세', '네',
  '다섯', '여섯', '일곱', '여덟', '아홉',
];

function counting(n) {
  if (n === 20) return '스무';
  return TENS[Math.floor(n / 10)] + ONES[n % 10];
}

function order(n) {
  if (n < 1 || n > 99) return \`\${n}번째\`;
  if (n <= 2) return n === 1 ? '첫째' : '둘째';
  const word = counting(n).replace(/세$/, '셋').replace(/네$/, '넷');
  return \`\${word}째\`;
}

function nth(n) {
  if (n < 1 || n > 99) return \`\${n}번째\`;
  return n === 1 ? '첫 번째' : \`\${counting(n)} 번째\`;
}

console.log([1, 2, 12, 20].map(order));

const places = ['성산', '우도', '협재'];
places.forEach((place, i) => {
  console.log(\`\${order(i + 1)} 날: \${place}\`);
});
console.log([1, 3, 20, 21, 100].map(nth).join(', '));`,
    see: ['make-hangul-number', 'intl-plural-rules', 'make-josa', 'array-for-each', 'html:ol', 'make-ampm'],
    kw: '서수 첫번째 두번째 세번째 몇째 순서 한글로 하나 둘 셋 고유어 수사 첫째날 둘째날',
  },
  {
    id: 'make-hangul-number', name: '숫자를 말로 읽기', ko: '만 이천삼백 처럼', cat: 'snip', lv: 2, kind: 'make',
    easy: "12345 를 '만 이천삼백사십오' 로 바꿔요. 금액을 한글로 함께 적거나, 숫자를 소리 내어 읽는 법을 알려 줄 때 써요.",
    pro: '네 자리씩 끊어 읽고, 끊은 자리마다 만, 억, 조를 붙여요. 맞춤법도 만 단위로 띄어써요. 십, 백, 천 앞의 1 은 읽지 않아서 1100 은 ‘일천일백’ 이 아니라 ‘천백’ 이에요. 만은 맨 앞에 올 때만 1 을 빼요. 1만은 ‘만’ 이고 1억은 ‘일억’ 이에요. 전화번호나 인증 번호는 한 글자씩 읽고, 0 을 ‘영’ 대신 ‘공’ 이라고 해요. 숫자로 정확히 담을 수 없는 수와 소수는 읽지 않고 그대로 돌려줘요.',
    tips: ['계약서의 금액은 ‘일만이천원’ 처럼 1 도 적고 모두 붙여 써요. 나중에 고치지 못하게 하려는 관례예요.', '18.5 는 점 앞만 이 함수로 읽고, 점 뒤는 한 글자씩 읽어 ‘십팔 점 오’ 로 이어요.', '‘3개’, ‘3시’ 는 ‘세 개’, ‘세 시’ 로 읽어요. 이 함수를 쓰면 ‘삼 개’ 가 돼요.'],
    code: `const DIGITS = '영일이삼사오육칠팔구';
const PLACES = ['', '십', '백', '천'];
const UNITS = ['', '만', '억', '조'];

// 네 자리까지 읽어요: 2026 은 이천이십육
function readFour(n) {
  const digits = [...String(n)];
  const words = digits.map((digit, i) => {
    const place = PLACES[digits.length - 1 - i];
    if (digit === '0') return '';
    return digit === '1' && place ? place : DIGITS[digit] + place;
  });
  return words.join('');
}

function readNumber(n) {
  if (!Number.isSafeInteger(n)) return String(n);
  if (n < 0) return \`마이너스 \${readNumber(-n)}\`;
  if (n === 0) return '영';
  const parts = [];
  for (let rest = n, at = 0; rest > 0; at += 1) {
    const four = rest % 10000;
    if (four) parts.unshift(readFour(four) + UNITS[at]);
    rest = Math.floor(rest / 10000);
  }
  return parts.join(' ').replace(/^일만/, '만');
}

console.log(readNumber(12345));
for (const n of [0, 10, 1100, 10000, 110000, 100000000, -3]) {
  console.log(n, readNumber(n));
}

// 번호는 한 글자씩 읽고, 0 은 공이에요
function readDigits(text) {
  const names = '공일이삼사오육칠팔구';
  return [...text].map((letter) => names[letter] ?? letter).join('');
}
console.log(readDigits('010-1234'));`,
    see: ['make-won', 'make-korean-number', 'make-korean-order', 'string-iterate', 'recursion', 'speech-synthesis'],
    kw: '숫자 한글로 변환 한글 금액 일이삼사 읽는 법 한자어 수사 일금 원정 수표 금액 표기',
  },
  {
    id: 'make-bytes', name: '글의 바이트 수', ko: '한글 3, 영문 1', cat: 'snip', lv: 2, kind: 'make', since: 2021,
    easy: '글이 몇 바이트인지 세어요. 한글은 한 글자가 3바이트, 영문과 숫자는 1바이트예요. ‘1500바이트까지’ 같은 제한을 지킬 때 써요.',
    pro: 'length 는 글자가 차지한 칸의 수라 바이트와 달라요. TextEncoder 로 UTF-8 바이트를 만들어 그 길이를 재요. encodeInto() 는 정해 둔 배열에 들어가는 만큼만 적고, 글을 어디까지 읽었는지 read 로 알려 줘요. 한글 한 글자를 반으로 쪼개지 않아서 자를 때 알맞아요. 학교생활기록부도 한글 3, 영문과 숫자와 줄바꿈 1바이트로 세요. 문자 메시지는 한글을 2바이트로 세고, 90바이트까지가 짧은 문자예요.',
    tips: ['이모지는 하나가 3바이트부터예요. 네 식구 그림처럼 여럿을 이어 만든 것은 25바이트나 돼요.', '여러 줄 입력 칸의 줄바꿈은 여기서 1바이트지만, 폼으로 보내면 \\r\\n 두 글자가 돼요. 서버가 센 수가 더 커요.', 'maxlength 는 바이트가 아니라 length 로 막아요. 바이트 제한은 적을 때마다 직접 세어 알려 줘요.'],
    code: `const encoder = new TextEncoder();
const bytesOf = (text = '') => encoder.encode(text).length;

// 정한 바이트까지만 남겨요. 한글이 반으로 쪼개지지 않아요
function cutBytes(text, max) {
  const { read } = encoder.encodeInto(text, new Uint8Array(max));
  return text.slice(0, read);
}

console.log(bytesOf('제주 trip'));

const memo = '제주 여행';
console.log(memo.length, bytesOf(memo));
console.log(cutBytes(memo, 11), bytesOf(cutBytes(memo, 11)));

// 문자 메시지처럼 한글을 2바이트로 세는 곳
function smsBytes(text) {
  const size = (letter) => (letter.codePointAt(0) > 127 ? 2 : 1);
  return [...text].reduce((sum, letter) => sum + size(letter), 0);
}
console.log(smsBytes('제주 18도'), smsBytes('가'.repeat(45)));`,
    see: ['text-encoder', 'string-length', 'make-file-size', 'make-shorten', 'html:attr-maxlength', 'make-char-counter'],
    kw: '바이트 계산 byte 글자수 세기 생기부 바이트 나이스 문자 90바이트 SMS LMS 용량 제한',
  },
  {
    id: 'make-parse-query', name: '주소의 ? 읽고 만들기', ko: '객체로 풀고 붙이기', cat: 'snip', lv: 2, kind: 'make',
    easy: "주소의 ? 뒤를 { city: '제주', day: '2' } 같은 객체로 풀고, 객체를 다시 주소로 붙여요. 찾기 조건을 주소에 남겨 둘 때 써요.",
    pro: '풀고 붙이는 일은 URLSearchParams 가 해요. 이 함수들은 그것만으로 모자란 두 곳을 채워요. Object.fromEntries(params) 로 풀면 같은 이름이 여럿일 때 마지막 것만 남아요. 그래서 getAll() 로 모아 배열에 담아요. 붙일 때는 빈 값을 걸러요. 거르지 않으면 undefined 가 글자 그대로 주소에 붙어요. 0 과 false 는 뜻이 있는 값이라 남겨요. 한글과 & 는 %EC 같은 꼴로 저절로 바뀌어요.',
    tips: ['풀어서 나온 값은 늘 글자예요. 쪽 번호는 Number() 로 바꿔서 써요.', "같은 이름이 하나면 글자, 둘이면 배열이 나와요. 늘 배열로 받으려면 params.getAll('tag') 를 바로 써요.", '주소를 통째로 넣으면 앞부분이 첫 이름에 섞여요. location.search 나 new URL(주소).search 를 넣어요.'],
    code: `function parseQuery(search = '') {
  const params = new URLSearchParams(search);
  const names = [...new Set(params.keys())];
  const pairs = names.map((name) => {
    const values = params.getAll(name);
    return [name, values.length > 1 ? values : values[0]];
  });
  return Object.fromEntries(pairs);
}

function toQuery(query = {}) {
  const params = new URLSearchParams();
  for (const [name, value] of Object.entries(query)) {
    for (const one of [value].flat()) {
      if ((one ?? '') !== '') params.append(name, one);
    }
  }
  const text = params.toString();
  return text && \`?\${text}\`;
}

console.log(parseQuery('?city=제주&day=2'));
console.log(parseQuery('?tag=비&tag=바람'), parseQuery(''));

const filter = { city: '제주', page: 0, memo: '', tag: ['비', '눈'] };
console.log(toQuery(filter));
console.log(parseQuery(toQuery(filter)));`,
    see: ['url-search-params', 'url', 'find-query', 'object-from-entries', 'history', 'make-filter'],
    kw: '쿼리스트링 query string 쿼리 파라미터 객체로 변환 주소 물음표 뒤 값 검색 조건 주소에 저장 qs',
  },
  {
    id: 'make-parse-csv', name: 'CSV 를 배열로', ko: '따옴표 속 줄바꿈까지', cat: 'snip', lv: 2, kind: 'make',
    easy: '표 프로그램에서 내보낸 CSV 를 줄마다 칸이 든 배열로 바꿔요. 따옴표로 감싼 칸 안의 쉼표와 줄바꿈은 나누지 않고 글로 남겨요.',
    pro: "split(',') 로는 칸 안의 쉼표까지 나뉘어요. 그래서 한 글자씩 읽으며 지금이 따옴표 안인지 기억해요. 따옴표 안에서 따옴표가 두 번 이어지면 글자 하나이고, 하나만 나오면 감싼 곳이 끝나요. 줄 끝은 윈도우의 \\r\\n 과 맥의 \\n 을 모두 받아요. 칸 가운데에 나온 따옴표는 글자로 남겨요. 첫 줄이 제목이면 그 이름을 써서 줄마다 객체로 만들어요.",
    tips: ["표 프로그램에서 저장한 파일은 UTF-8 이 아닐 때가 많아요. 한글이 깨지면 new TextDecoder('euc-kr') 로 읽어요.", "값은 모두 글자예요. '010' 의 맨 앞 0 이 남아서 좋지만, 더하기 전에는 Number() 로 바꿔요.", "빈 줄은 빈 글 하나가 든 줄로 나와요. 필요 없으면 rows.filter((row) => row.join('')) 으로 걸러요."],
    code: `function parseCsv(text = '') {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;

  function endCell() {
    row.push(cell);
    cell = '';
  }
  function endRow() {
    endCell();
    rows.push(row);
    row = [];
  }

  for (let i = 0; i < text.length; i++) {
    const letter = text[i];
    if (quoted && letter === '"' && text[i + 1] === '"') {
      cell += letter;
      i += 1;
    } else if (letter === '"' && (quoted || cell === '')) {
      quoted = !quoted;
    } else if (quoted) {
      cell += letter;
    } else if (letter === ',') {
      endCell();
    } else if (letter === '\\n') {
      endRow();
    } else if (letter !== '\\r') {
      cell += letter;
    }
  }
  if (cell || row.length) endRow();
  return rows;
}

console.log(parseCsv('도시,메모\\n제주,"비, 바람"'));

const file = '도시,기온,메모\\r\\n부산,21,"1일 바다\\n2일 시장"\\r\\n';
const [names, ...rows] = parseCsv(file);
const trips = rows.map((row) =>
  Object.fromEntries(names.map((name, i) => [name, row[i]]))
);
console.log(trips);`,
    see: ['make-csv', 'find-csv', 'string-split', 'object-from-entries', 'text-encoder', 'blob-read'],
    kw: 'csv 파싱 parse csv 읽기 엑셀 파일 읽기 쉼표로 나눈 파일 표 데이터 불러오기 업로드',
  },
  {
    id: 'make-csv', name: '배열을 CSV 로', ko: '표로 내보낼 글', cat: 'snip', lv: 2, kind: 'make', since: 2020,
    easy: '줄과 칸으로 된 배열을 쉼표로 이은 CSV 글로 바꿔요. 칸 안에 쉼표나 따옴표가 있으면 알아서 감싸서, 표 프로그램에서 열어도 칸이 밀리지 않아요.',
    pro: '쉼표, 따옴표, 줄바꿈이 든 칸만 따옴표로 감싸고, 칸 안의 따옴표는 두 번 겹쳐 적어요. CSV 의 약속(RFC 4180)이 그래요. 줄은 \\r\\n 으로 나눠요. null 과 undefined 는 빈 칸이 되고 0 은 그대로 남아요. 파일로 줄 때는 맨 앞에 \\uFEFF 를 붙여요. 눈에 보이지 않는 글자지만, 이것이 없으면 UTF-8 인 줄 모르고 한글을 깨뜨리는 표 프로그램이 있어요.',
    tips: ['남이 적은 글이 = 로 시작하면 표 프로그램이 식으로 알고 셈해요. =, +, -, @ 로 시작하는 글 앞에는 작은따옴표를 붙여요.', '표 프로그램은 01012345678 을 수로 보고 맨 앞 0 을 지워요. 전화번호는 010-1234-5678 처럼 줄표를 넣어 적어요.', 'Object.values() 로 칸을 만들면 객체마다 차례가 달라 칸이 섞일 수 있어요. 칸 이름을 배열로 정해 두고 꺼내요.'],
    code: `function toCsv(rows = []) {
  const cell = (value) => {
    const text = String(value ?? '');
    if (!/[",\\r\\n]/.test(text)) return text;
    return \`"\${text.replaceAll('"', '""')}"\`;
  };
  return rows.map((row) => row.map(cell).join(',')).join('\\r\\n');
}

console.log(toCsv([['제주', '비, 바람']]));

const trips = [
  { city: '제주', temp: 18, memo: '"강풍" 주의' },
  { city: '강릉', temp: 0, memo: null },
];
const keys = ['city', 'temp', 'memo'];
const body = trips.map((trip) => keys.map((key) => trip[key]));
const csv = toCsv([['도시', '기온', '메모'], ...body]);
console.log(csv);

// 한글이 깨지지 않게, 파일 맨 앞에 \\uFEFF 를 붙여요
const file = new Blob(['\\uFEFF', csv], { type: 'text/csv' });
console.log(file.type, file.size);`,
    see: ['make-parse-csv', 'make-table-csv', 'download-file', 'string-replace-all', 'blob-file', 'find-csv'],
    kw: 'csv 만들기 엑셀 내보내기 excel export 엑셀 한글 깨짐 BOM 다운로드 표 저장 쉼표로 나눈 파일',
  },
  {
    id: 'make-round-to', name: '소수 둘째 자리까지', ko: '1.005 를 1.01 로', cat: 'snip', lv: 2, kind: 'make',
    easy: '소수점 아래를 정한 자리까지만 남기고 반올림해요. 흔히 쓰는 방법이 놓치는 1.005 도 1.01 로 맞게 올려요.',
    pro: '1.005 는 속으로 1.00499… 로 담겨서, 그냥 반올림하면 1 이 돼요. 100 을 곱한 값을 toPrecision(15) 로 다듬으면 사람이 적은 수에 맞는 100.5 로 돌아와요. Number.EPSILON 을 더하는 방법도 많이 쓰지만, 4 보다 큰 수에서는 더해도 그대로예요. 그래서 10.075 가 10.07 이 돼요. 음수는 부호를 떼고 셈해서 -1.005 도 -1.01 이 돼요. digits 에 -3 을 넣으면 천 단위로 맞춰요.',
    tips: ['숫자를 돌려줘서 2.50 은 2.5 로 보여요. 자리를 채워 적으려면 roundTo(n).toFixed(2) 로 이어요.', '버리거나 올리려면 Math.round 를 Math.floor 나 Math.ceil 로 바꿔요. 부호를 떼고 셈해서 음수도 0 쪽으로 버려요.', '돈은 원처럼 가장 작은 단위의 정수로 셈하면 이런 오차를 만날 일이 없어요.'],
    code: `function roundTo(n, digits = 2) {
  const unit = 10 ** digits;
  const moved = Number((Math.abs(n) * unit).toPrecision(15));
  const rounded = (Math.sign(n) * Math.round(moved)) / unit;
  // -0.001 을 반올림한 -0 을 0 으로 바꿔요
  return rounded + 0;
}

console.log(roundTo(1.005));
console.log((1.005).toFixed(2), Math.round(1.005 * 100) / 100);

console.log(roundTo(10.075), roundTo(-1.005), roundTo(36.65, 1));
console.log(roundTo(12345, -3), roundTo(-0.001));`,
    see: ['to-fixed', 'vs-to-fixed-round', 'floating-point', 'math-round', 'number-epsilon', 'to-precision'],
    kw: '반올림 소수점 두 자리 둘째자리 소수점 자르기 자릿수 반올림 안됨 1.005 round 2 decimal',
  },
  {
    id: 'make-lerp', name: '사이 값 구하기', ko: '두 값 사이 몇 %', cat: 'snip', lv: 2, kind: 'make',
    easy: '시작 값과 끝 값 사이의 한 점을 구해요. 0 이면 시작, 1 이면 끝, 0.5 면 딱 가운데예요. 움직임, 색 섞기, 빈 시간의 기온 어림에 써요.',
    pro: '우리말로는 선형 보간이고, 영어 이름을 줄여 lerp 라고 불러요. rate 가 0 보다 작거나 1 보다 크면 두 값의 바깥으로 뻗어 나가요. 지금 값과 목표 사이의 절반씩 되풀이해 다가가면 처음에는 빠르고 갈수록 느려지는 움직임이 돼요. 소수 오차 때문에 rate 가 1 일 때 끝 값과 아주 조금 다를 수 있어요. lerp(0.3, 0.9, 1) 은 0.9000000000000001 이에요. 끝에 닿았는지는 rate 로 봐요.',
    tips: ['프레임마다 같은 비율로 다가가면 120Hz 화면에서 두 배 빨라요. 비율을 지난 시간(sec)으로 셈해요. 1 에서 Math.exp(-speed * sec) 를 빼면 돼요.', '각도는 그대로 섞으면 먼 길로 돌아요. 350도에서 10도로 갈 때는 10 에 360 을 더해 섞고, 끝에 360 으로 나눈 나머지를 써요.', 'CSS 만으로 되는 움직임이면 transition 이, 색 섞기면 color-mix() 가 이 일을 해 줘요.'],
    code: `const lerp = (from, to, rate) => from + (to - from) * rate;

console.log(lerp(8, 20, 0.5));

// 오전 6시 8도, 오후 2시 20도. 그 사이 오전 11시는 몇 도쯤일까요
console.log(lerp(8, 20, (11 - 6) / (14 - 6)));

// 목표까지 남은 거리의 절반씩 다가가요
let x = 0;
const steps = [];
for (let i = 0; i < 5; i++) {
  x = lerp(x, 100, 0.5);
  steps.push(x);
}
console.log(steps);

const blue = [52, 81, 198];
const yellow = [255, 214, 90];
const mix = blue.map((n, i) => Math.round(lerp(n, yellow[i], 0.5)));
console.log(\`rgb(\${mix.join(', ')})\`);`,
    see: ['make-map-range', 'make-clamp', 'request-animation-frame', 'css:transition', 'css:fn-color-mix', 'floating-point'],
    kw: 'lerp 러프 선형 보간 보간법 중간값 두 수 사이 비율 부드럽게 따라가기 interpolation',
  },
  {
    id: 'make-discount', name: '할인가 셈하기', ko: '10원 아래는 버리고', cat: 'snip', lv: 2, kind: 'make',
    easy: '정가와 할인율로 낼 돈을 셈해요. 59,000원의 30% 할인은 41,300원이에요. 10원보다 작은 끝자리는 버려요.',
    pro: '100 에서 할인율을 뺀 정수를 먼저 곱하고 마지막에 100 으로 나눠요. 가격과 할인율이 정수면 나누기 전까지 오차가 없어요. 20000 * (1 - 0.9) 는 1999.9999999999995 예요. 그래서 끝자리를 버리면 10원이 모자라요. 할인을 두 번 받으면 할인율을 더하지 않아요. 30% 뒤에 10% 를 더 받으면 40% 가 아니라 37% 할인이에요. 끝자리를 버릴지 반올림할지는 가게마다 달라요.',
    tips: ['할인율은 버림으로 적어요. 33.9% 를 34% 로 올려 적으면 실제보다 많이 깎아 준 것처럼 보여요.', '화면에서 셈한 값은 보여 주기만 해요. 진짜로 받을 돈은 서버에서 다시 셈해야 안전해요.', '여러 개를 살 때 하나씩 버리고 더하는 것과 다 더한 뒤 버리는 것은 몇십 원 달라요. 한쪽으로 정해 둬요.'],
    code: `function discount(price, percent, unit = 10) {
  const paid = (price * (100 - percent)) / 100;
  return Math.floor(paid / unit) * unit;
}

console.log(discount(59000, 30));
console.log(discount(19900, 15), discount(19900, 15, 1));

// 소수를 곱하면 10원이 사라져요
const wrong = Math.floor((20000 * (1 - 0.9)) / 10) * 10;
console.log(discount(20000, 90), wrong);

// 30% 할인 뒤에 쿠폰 10% 는 40% 할인과 달라요
console.log(discount(discount(50000, 30), 10), discount(50000, 40));

// 정가와 파는 값으로 할인율을 거꾸로 구해요
function rateOf(before, now) {
  return Math.floor(((before - now) * 100) / before);
}
console.log(\`\${rateOf(59000, 39000)}% 할인\`);`,
    see: ['make-percent', 'make-split-bill', 'make-won', 'floating-point', 'math-floor', 'make-cart'],
    kw: '할인 계산 할인율 세일 가격 퍼센트 할인 원 단위 절사 10원 단위 버림 중복 할인 쿠폰',
  },
  {
    id: 'make-split-bill', name: '나눠 내기', ko: '남는 1원까지 맞게', cat: 'snip', lv: 2, kind: 'make',
    easy: '여행 경비를 사람 수대로 나눠요. 딱 나누어지지 않으면 남는 돈을 앞사람부터 1원씩 더 내서, 모두 더하면 처음 금액과 꼭 같아요.',
    pro: '100000원을 셋이 나누면 33333.33… 원이에요. 반올림한 33333원을 셋이 내면 1원이 모자라요. 그래서 몫을 내린 뒤, 나머지만큼의 사람이 1원씩 더 내요. 나머지는 늘 사람 수보다 작아서 한 사람이 2원을 더 내는 일은 없어요. 100원 단위로 걷을 때는 다른 사람 몫을 백 원 아래에서 버리고, 돈을 낸 사람이 나머지를 맡아요. 여기서는 87650원을 넷이 나누면 셋이 21900원씩, 낸 사람이 21950원이에요.',
    tips: ['늘 앞사람이 더 내지 않게, 이름의 차례를 여행마다 섞거나 돌려요.', '달러처럼 소수가 있는 돈은 센트로 바꿔 정수로 나눈 뒤 되돌려요. 0.1 을 더하고 빼면 오차가 남아요.', '사람 수가 0 이면 빈 배열이 나와요. 입력 칸에서 받은 값이면 1 이상의 정수인지 먼저 봐요.'],
    code: `function splitBill(total, people) {
  const each = Math.floor(total / people);
  const left = total % people;
  return Array.from(
    { length: people },
    (_, i) => each + (i < left ? 1 : 0)
  );
}

console.log(splitBill(100000, 3));

const shares = splitBill(87650, 4);
console.log(shares, shares.reduce((sum, n) => sum + n, 0));

// 100원 단위로 걷고, 돈을 낸 사람이 끝자리를 맡아요
function splitRound(total, people, unit = 100) {
  const each = Math.floor(total / people / unit) * unit;
  return { each, payer: total - each * (people - 1) };
}
console.log(splitRound(87650, 4));`,
    see: ['array-from', 'op-arithmetic', 'make-sum', 'make-discount', 'make-budget', 'make-shuffle'],
    kw: 'n분의 1 더치페이 정산 나누기 나머지 1원 총무 경비 나누기 엔빵 split bill',
  },
  {
    id: 'make-exchange', name: '환율 셈하기', ko: '여러 나라 돈으로', cat: 'snip', lv: 2, kind: 'make', since: 2022,
    easy: '50달러가 몇 원인지, 3000엔이 몇 달러인지 셈해요. 돈마다 1단위가 몇 원인지만 적어 두면 어느 돈끼리든 바꿀 수 있어요.',
    pro: "환율표에는 ‘1달러는 1400원’ 처럼 원으로 얼마인지만 적어요. 엔을 달러로 바꿀 때는 원을 거쳐요. 그래서 돈이 열 가지여도 짝마다 적지 않고 열 줄이면 돼요. 중간에 반올림하면 오차가 쌓이니, 반올림은 화면에 적을 때 한 번만 해요. Intl 의 style: 'currency' 는 돈마다 소수 자리가 다른 것을 알아요. 달러는 센트까지, 원과 엔은 정수로 적어요. 금액을 바꿔 주지는 않아서 셈은 직접 해요.",
    tips: ['엔은 ‘100엔에 940원’ 처럼 알리는 곳이 많아요. 표에는 100 으로 나눈 9.4 를 적어요.', '은행은 돈을 살 때와 팔 때의 값이 다르고 수수료도 받아요. 셈한 금액 옆에 ‘어림한 값’ 이라고 적어 둬요.', '환율은 날마다 바뀌어요. 서버에서 받아 쓰고, 언제 받은 값인지도 함께 보여 줘요.'],
    code: `// 1단위가 몇 원인지. 예로 든 값이라 실제 환율과 달라요
const RATES = { KRW: 1, USD: 1400, JPY: 9.4, EUR: 1600 };

function exchange(amount, from, to) {
  for (const code of [from, to]) {
    if (!Object.hasOwn(RATES, code)) {
      throw new RangeError(\`환율표에 없는 돈이에요: \${code}\`);
    }
  }
  return (amount * RATES[from]) / RATES[to];
}

console.log(exchange(50, 'USD', 'KRW'));

function money(amount, currency) {
  return amount.toLocaleString('ko-KR', { style: 'currency', currency });
}

const wallet = [
  [100000, 'KRW', 'JPY'],
  [3000, 'JPY', 'USD'],
  [12.5, 'USD', 'KRW'],
];
for (const [amount, from, to] of wallet) {
  const changed = exchange(amount, from, to);
  console.log(\`\${money(amount, from)} = \${money(changed, to)}\`);
}

try {
  exchange(10, 'usd', 'KRW');
} catch (err) {
  console.log(err.message);
}`,
    see: ['intl-number-currency', 'intl-number-format', 'make-round-to', 'make-cache-minutes', 'make-converter', 'fetch'],
    kw: '환전 계산 환율 계산기 달러 원화 변환 엔화 유로 외화 exchange rate currency 여행 경비',
  },
  {
    id: 'make-celsius', name: '섭씨 · 화씨', ko: '온도 단위 바꾸기', cat: 'snip', lv: 2, kind: 'make', since: 2021,
    easy: '섭씨 18도를 화씨 64.4도로, 화씨를 다시 섭씨로 바꿔요. 화씨로 알려 주는 미국 날씨도 섭씨로 읽을 수 있어요.',
    pro: "물이 어는 온도는 화씨로 32도, 끓는 온도는 212도예요. 섭씨로 100칸인 사이가 화씨로는 180칸이에요. 그래서 9 를 곱해 5 로 나누고 32 를 더해요. 되돌릴 때는 거꾸로 32 부터 빼요. 소수 오차가 끼어서 64.4 를 되돌리면 18.000000000000004 가 나와요. 보여 줄 때 한 자리로 반올림해요. Intl 의 style: 'unit' 은 숫자 뒤에 °F 를 붙여 줄 뿐, 온도를 바꿔 주지는 않아요. 영하 40도는 두 눈금이 만나는 곳이라 섭씨로도 화씨로도 -40 이에요.",
    tips: ['기온의 차이를 바꿀 때는 32 를 더하지 않아요. 섭씨로 10도 올랐으면 화씨로는 18도 오른 거예요.', '머리로 어림할 때는 두 배 하고 30 을 더해요. 섭씨 20도면 70도쯤인데, 제대로 셈한 68도와 가까워요.', '숫자만 적지 말고 단위를 붙여요. 30도는 섭씨면 한여름이고 화씨면 얼음이 어는 날씨예요.'],
    code: `const toF = (c) => (c * 9) / 5 + 32;
const toC = (f) => ((f - 32) * 5) / 9;

console.log(toF(18));

// 되돌리면 소수 끝이 어긋나서, 보여 줄 때 반올림해요
console.log(toC(64.4), toC(64.4).toFixed(1));

function withUnit(n, unit) {
  return n.toLocaleString('ko-KR', {
    style: 'unit',
    unit,
    maximumFractionDigits: 1,
  });
}

for (const c of [-40, 0, 18, 36.5]) {
  console.log(withUnit(c, 'celsius'), withUnit(toF(c), 'fahrenheit'));
}

// 차이를 바꿀 때는 32 를 더하지 않아요
const rise = 10;
console.log(\`섭씨 \${rise}도 오르면 화씨 \${(rise * 9) / 5}도 올라요\`);`,
    see: ['intl-number-unit', 'make-converter', 'find-temperature', 'html:char-deg', 'make-wind-chill', 'floating-point'],
    kw: '섭씨 화씨 변환 celsius fahrenheit 온도 계산 °C °F 화씨를 섭씨로 미국 날씨 기온 단위',
  },
  {
    id: 'make-distance', name: '두 곳 사이 거리', ko: '위도와 경도로 재기', cat: 'snip', lv: 2, kind: 'make',
    easy: '위도와 경도로 두 곳이 몇 킬로미터 떨어져 있는지 구해요. 서울과 부산은 325km 예요. 그 값으로 지금 있는 곳에서 가까운 차례로 늘어놓아요.',
    pro: '위도 1도는 어디서나 111km 쯤이에요. 경도 1도는 서울에서 88km 이고 극으로 갈수록 좁아져요. 그래서 두 차이를 그대로 거리로 쓸 수 없어요. 이 식은 하버사인이라고 하고, 둥근 땅 위의 가장 짧은 길을 줘요. 삼각 함수는 라디안을 받으니 각도를 먼저 바꿔요. 지구 반대편 가까이에서는 드물게 소수 오차로 h 가 1 을 넘어 NaN 이 나와요. 그래서 Math.min() 으로 막아 둬요. 지구를 완전한 공으로 보는 식이라 실제와 0.5% 까지 달라요.',
    tips: ['길을 따라간 거리가 아니라 곧게 잰 거리예요. 서울에서 부산까지 찻길은 400km 쯤이라, ‘차로 몇 분’ 을 셈하는 데 쓰면 안 맞아요.', '휴대폰이 알려 주는 위치는 수십 미터씩 어긋나기도 해요. 가까운 거리를 잴 때는 coords.accuracy 도 함께 봐요.', '지도 자료 가운데 GeoJSON 은 경도를 먼저 적어요. 차례가 바뀌지 않게 { lat, lng } 처럼 이름을 붙여 받아요.'],
    code: `const EARTH = 6371; // 지구 반지름(km)
const rad = (degree) => (degree * Math.PI) / 180;

function distance(a, b) {
  const up = Math.sin(rad(b.lat - a.lat) / 2) ** 2;
  const side = Math.sin(rad(b.lng - a.lng) / 2) ** 2;
  const narrow = Math.cos(rad(a.lat)) * Math.cos(rad(b.lat));
  const h = Math.min(up + narrow * side, 1);
  return 2 * EARTH * Math.asin(Math.sqrt(h));
}

const seoul = { lat: 37.5665, lng: 126.978 };
const busan = { name: '부산', lat: 35.1796, lng: 129.0756 };
const jeju = { name: '제주', lat: 33.4996, lng: 126.5312 };
const gangneung = { name: '강릉', lat: 37.7519, lng: 128.8761 };

console.log(Math.round(distance(seoul, busan)));

// 가까우면 m, 멀면 km 로 적어요
function readable(km) {
  const m = Math.round(km * 1000);
  if (m < 1000) return \`\${m}m\`;
  return km < 10 ? \`\${km.toFixed(1)}km\` : \`\${Math.round(km)}km\`;
}

// 서울에서 가까운 곳부터 늘어놓아요
const near = [busan, jeju, gangneung].map((city) => ({
  name: city.name,
  km: distance(seoul, city),
}));
near.sort((a, b) => a.km - b.km);
for (const { name, km } of near) {
  console.log(name, readable(km));
}

const gate = { lat: seoul.lat + 0.001, lng: seoul.lng };
console.log(readable(distance(seoul, gate)));`,
    see: ['geolocation', 'find-coordinate', 'math-trig', 'make-sort-by', 'math-hypot', 'op-precedence'],
    kw: '거리 계산 위도 경도 거리 haversine 하버사인 좌표 사이 km 내 주변 가까운 순 직선거리 GPS',
  },
  {
    id: 'make-wind-chill', name: '체감 온도', ko: '바람과 습도까지', cat: 'snip', lv: 2, kind: 'make',
    easy: '같은 영하 5도라도 바람이 불면 더 춥게 느껴져요. 겨울에는 기온과 바람으로, 여름에는 기온과 습도로 몸이 느끼는 온도를 구해요.',
    pro: '우리나라 기상청이 알려 주는 식이에요. 겨울 식은 기온이 10도 이하이고 바람이 초속 1.3m 이상일 때만 써요. 여기서는 그 밖이면 기온을 그대로 돌려줘요. 바람은 시속으로 넣는 식이라, 날씨 자료의 초속에 3.6 을 곱해요. 빼먹으면 영하 5도에 초속 5m 인 날이 영하 11.2도가 아니라 영하 7.3도로 나와요. 여름 식은 5월부터 9월까지 써요. 습도가 55% 쯤이면 기온과 같고, 습도가 10% 오를 때마다 1도쯤 높아져요.',
    tips: ['체감 온도는 사람이 느끼는 정도를 수로 적은 거예요. 물이 어는지, 길이 얼었는지는 진짜 기온으로 봐요.', '나라마다 식이 달라요. 미국의 여름 값은 열지수라는 다른 식이라, 다른 나라 앱과 숫자가 안 맞을 수 있어요.', '소수가 많은 식은 한 자리만 잘못 적어도 티가 안 나요. 기상청이 보여 주는 값 두셋과 맞춰 보고 써요.'],
    code: `const oneDigit = (n) => Math.round(n * 10) / 10;

// 겨울: 기온(도)과 바람(초속 몇 m)
function windChill(temp, wind) {
  if (temp > 10 || wind < 1.3) return temp;
  const v = (wind * 3.6) ** 0.16;
  const feel = 13.12 + 0.6215 * temp - 11.37 * v + 0.3965 * v * temp;
  return oneDigit(feel);
}

console.log(windChill(-5, 5));
for (const wind of [0, 3, 8]) {
  console.log(\`영하 10도, 초속 \${wind}m: \${windChill(-10, wind)}도\`);
}

// 여름: 기온(도)과 습도(%). wet 은 젖은 천으로 감싼 온도계의 온도
function summerFeel(temp, humidity) {
  const wet =
    temp * Math.atan(0.151977 * Math.sqrt(humidity + 8.313659)) +
    Math.atan(temp + humidity) -
    Math.atan(humidity - 1.67633) +
    0.00391838 * humidity ** 1.5 * Math.atan(0.023101 * humidity) -
    4.686035;
  const feel =
    -0.2442 +
    0.55399 * wet +
    0.45535 * temp -
    0.0022 * wet ** 2 +
    0.00278 * wet * temp +
    3;
  return oneDigit(feel);
}

for (const humidity of [40, 60, 80]) {
  console.log(\`33도, 습도 \${humidity}%: \${summerFeel(33, humidity)}도\`);
}`,
    see: ['op-arithmetic', 'math-pow', 'make-celsius', 'make-round-to', 'make-weather', 'find-temperature'],
    kw: '체감온도 계산 wind chill 풍속 추위 바람 습도 더위 여름 체감 불쾌 feels like 기상청 식',
  },
  {
    id: 'make-weekend', name: '주말인지', ko: '평일만 세기까지', cat: 'snip', lv: 2, kind: 'make',
    easy: '날짜가 토요일이나 일요일인지 알려 줘요. 이것으로 주말만 골라내고, 두 날짜 사이의 평일도 세요.',
    pro: "일요일은 0, 토요일은 6 이에요. '2026-12-26' 처럼 날짜만 적은 글은 UTC 0시로 읽혀요. 그래서 요일도 getUTCDay() 로 물어야 어느 나라에서나 같아요. 평일은 하루씩 넘기며 주말과 쉬는 날을 빼고 세요. 십 년 치를 세도 몇천 번이라 금방 끝나요. 성탄절 같은 공휴일은 브라우저가 몰라요. 설날, 추석, 대체 공휴일은 해마다 날짜가 달라서 식으로 구하기 어려워요. 한 해 치 목록을 따로 두고 해마다 바꿔요.",
    tips: ['오늘이 주말인지 볼 때는 new Date().getDay() 를 그대로 써요. 오늘은 사용자가 있는 곳의 날짜로 봐야 해요.', '금요일과 토요일에 쉬는 나라도 있어요. 다른 나라 사람도 쓰는 곳이면 쉬는 요일을 바꿀 수 있게 해요.', '첫날과 끝날도 세요. ‘오늘부터 평일 사흘 뒤’ 처럼 오늘을 빼고 셀 때는 다음 날부터 넣어요.'],
    code: `const DAY = 24 * 60 * 60 * 1000;

function isWeekend(day) {
  const weekday = new Date(day).getUTCDay();
  return weekday === 0 || weekday === 6;
}

const days = ['2026-12-24', '2026-12-25', '2026-12-26', '2026-12-27'];
console.log(days.filter(isWeekend));

// 첫날부터 끝날까지 평일이 며칠인지. holidays 는 쉬는 날 목록
function workdays(from, to, holidays = []) {
  let count = 0;
  const last = Date.parse(to);
  for (let time = Date.parse(from); time <= last; time += DAY) {
    const day = new Date(time).toISOString().slice(0, 10);
    if (!isWeekend(day) && !holidays.includes(day)) count += 1;
  }
  return count;
}

const holidays = ['2026-12-25', '2027-01-01'];
console.log(workdays('2026-12-21', '2026-12-31'));
console.log(workdays('2026-12-21', '2026-12-31', holidays));
console.log(workdays('2026-12-26', '2026-12-27'));`,
    see: ['date-day-of-week', 'make-date-list', 'make-week-start', 'array-includes', 'date-utc', 'make-nights'],
    kw: '토요일 일요일 확인 주말 여부 평일 계산 영업일 공휴일 제외 weekend business days 근무일',
  },
  {
    id: 'make-leap-year', name: '윤년인지', ko: '2월이 29일인 해', cat: 'snip', lv: 2, kind: 'make',
    easy: '한 해가 366일인지 알려 줘요. 4 로 나누어지면 윤년인데, 2100년처럼 100 으로 나누어지는 해는 대개 빠져요.',
    pro: '계절이 한 바퀴 도는 데는 365일보다 5시간 49분쯤 더 걸려요. 네 해마다 하루를 넣으면 조금 넘쳐요. 그래서 100 으로 나누어지는 해는 빼고, 그러면 모자라니 400 으로 나누어지는 해는 도로 넣어요. 1900년과 2100년은 평년이고 2000년은 윤년이에요. 규칙을 적지 않고 2월 29일을 만들어 보는 길도 있어요. 그날이 없는 해에는 3월 1일로 넘어가요. Temporal 의 날짜에는 inLeapYear 가 들어 있어요.',
    tips: ['2월 29일이 생일인 사람은 평년에 그날이 없어요. 2월 28일에 알릴지 3월 1일에 알릴지 먼저 정해요.', '한 해를 365일로 못 박으면 윤년의 12월 31일이 빠져요. 그날이 366번째 날이에요.', '음력의 윤달과는 달라요. 윤달은 하루가 아니라 한 달을 통째로 더 넣어요.'],
    code: `function isLeapYear(year) {
  if (year % 400 === 0) return true;
  if (year % 100 === 0) return false;
  return year % 4 === 0;
}

const years = [2026, 2028, 2100, 2000];
console.log(years.map(isLeapYear));

for (const year of years) {
  console.log(\`\${year}년은 \${isLeapYear(year) ? 366 : 365}일\`);
}

// 다음 2월 29일은 언제 올까요
function nextLeapYear(year) {
  let next = year + 1;
  while (!isLeapYear(next)) next += 1;
  return next;
}
console.log(nextLeapYear(2026), nextLeapYear(2097));

// 2월 29일을 만들어 보고, 2월에 남아 있는지 봐요
function hasFeb29(year) {
  return new Date(year, 1, 29).getMonth() === 1;
}
console.log(years.map(hasFeb29));`,
    see: ['make-days-in-month', 'op-logical', 'op-arithmetic', 'make-age', 'temporal-plain-date', 'make-add-months'],
    kw: '윤년 계산 leap year 2월 29일 평년 366일 4년마다 하루 윤일 백 년 사백 년 규칙',
  },
  {
    id: 'make-week-start', name: '그 주의 월요일', ko: '한 주의 첫날 찾기', cat: 'snip', lv: 2, kind: 'make',
    easy: '그 날짜가 든 주의 월요일이 며칠인지 찾아요. 일정을 주마다 묶거나 이번 주 일곱 칸을 그리려면 이 날짜부터 알아야 해요.',
    pro: '요일 번호에서 첫 요일의 번호를 빼면 며칠을 거슬러 가야 하는지 나와요. 월요일(1)을 첫날로 하면 일요일(0)은 -1 이에요. 여기에 7 을 더하고 나머지를 구하면 6 이 돼서, 일요일은 엿새 전 월요일의 주에 들어가요. 우리나라 달력은 일요일부터 적는 것이 많아서, 둘째 값으로 0 을 넣으면 일요일을 찾게 했어요. 해가 바뀌는 주도 그대로 맞아요. 2027년 1월 1일이 든 주는 2026년 12월 28일에 시작해요.',
    tips: ['같은 주인지는 첫날끼리 견줘요. 며칠 떨어졌는지로 보면 토요일과 이틀 뒤 월요일이 같은 주가 돼요.', '‘몇째 주’ 는 첫 주를 정하는 법이 여럿이에요. 국제 표준(ISO 8601)은 그 해의 첫 목요일이 든 주를 첫 주로 봐요.', '빈 글이나 날짜로 읽히지 않는 글을 넣으면 toISOString() 에서 RangeError 가 나요. 입력 칸의 값이면 비었는지 먼저 봐요.'],
    code: `const DAY = 24 * 60 * 60 * 1000;

// first 는 한 주의 첫 요일. 1 이면 월요일, 0 이면 일요일
function weekStart(day, first = 1) {
  const date = new Date(day);
  const back = (date.getUTCDay() - first + 7) % 7;
  const start = new Date(date.getTime() - back * DAY);
  return start.toISOString().slice(0, 10);
}

console.log(weekStart('2026-12-24'));

// 12월 27일은 일요일이에요
console.log(weekStart('2026-12-27'), weekStart('2026-12-27', 0));

const plans = [
  ['2026-12-26', '강릉 바다'],
  ['2026-12-28', '전주 시장'],
  ['2027-01-01', '집에서 쉬기'],
];
for (const [day, memo] of plans) {
  console.log(\`\${weekStart(day)} 주: \${memo}\`);
}

const sameWeek = (a, b) => weekStart(a) === weekStart(b);
console.log(sameWeek('2026-12-28', '2027-01-01'));`,
    see: ['date-day-of-week', 'make-date-list', 'make-calendar', 'op-arithmetic', 'make-group', 'make-weekend'],
    kw: '이번 주 월요일 구하기 주 시작일 주간 일정 week start monday 일요일 시작 주별 묶기 몇째 주',
  },
  {
    id: 'make-add-months', name: '몇 달 뒤', ko: '말일을 넘지 않게', cat: 'snip', lv: 2, kind: 'make',
    easy: '1월 31일의 한 달 뒤를 2월 28일로 구해요. 그 달에 없는 날이면 다음 달로 넘어가지 않고 마지막 날에 멈춰요.',
    pro: 'setMonth() 로 달만 바꾸면 2월 31일이 3월 3일로 넘어가요. 그래서 옮겨 갈 달의 마지막 날을 먼저 구하고, 원래 날과 견줘 작은 쪽을 써요. 달 번호가 12 를 넘거나 0 보다 작아져도 Date.UTC() 가 해까지 맞춰 줘요. Temporal 의 add({ months: 1 }) 도 같은 답을 내요. 한 번 28일로 줄어든 날짜는 원래 31일이었다는 것을 몰라요. 다달이 되풀이하는 일은 앞 결과에 더하지 말고, 늘 첫날에서 한 달, 두 달, 석 달을 더해요.',
    tips: ['한 달을 30일로 치면 날짜가 어긋나요. 12월 24일의 30일 뒤는 1월 23일이에요.', '갔다가 되돌아오면 처음과 다를 수 있어요. 1월 31일에서 한 달 뒤로 갔다가 한 달 앞으로 오면 1월 28일이에요.', '몇 해 뒤는 12 를 곱해 넣어요. 2028년 2월 29일의 12달 뒤는 2029년 2월 28일이에요.'],
    code: `function addMonths(day, count) {
  const [year, month, date] = day.split('-').map(Number);
  // 다음 달의 0일은 이 달의 마지막 날이에요
  const last = new Date(Date.UTC(year, month + count, 0)).getUTCDate();
  const moved = Date.UTC(year, month - 1 + count, Math.min(date, last));
  return new Date(moved).toISOString().slice(0, 10);
}

console.log(addMonths('2026-01-31', 1));
console.log(addMonths('2028-01-31', 1), addMonths('2026-12-24', 1));

// 다달이 되풀이할 때는 늘 첫날에서 세요
const first = '2026-01-31';
console.log([1, 2, 3].map((count) => addMonths(first, count)));

// 앞 결과에 한 달씩 더하면 28일로 굳어요
let day = first;
for (let i = 0; i < 3; i++) {
  day = addMonths(day, 1);
  console.log(day);
}`,
    see: ['date-add', 'temporal-add', 'make-days-in-month', 'why-month-end', 'date-set', 'make-leap-year'],
    kw: '한 달 뒤 날짜 다음 달 같은 날 월 더하기 개월 후 말일 결제일 정기 구독 add months 만기일',
  },
  {
    id: 'make-nights', name: '몇 박 며칠', ko: '2박 3일로 적기', cat: 'snip', lv: 2, kind: 'make',
    easy: "떠나는 날과 돌아오는 날로 '2박 3일' 을 만들어요. 두 날이 같으면 '당일치기' 라고 적어요.",
    pro: '박은 잠자는 밤의 수라 두 날짜의 차이이고, 일은 떠나는 날도 세니 하나 더 많아요. 시각은 적지 않고 날짜만 넣어요. 밤 11시에 떠나 이튿날 아침에 와도 1박 2일이에요. 돌아오는 날이 더 앞이거나 한쪽이 비면 빈 글이 나와요. NaN 은 크기를 견주면 늘 false 예요. 그래서 nights >= 0 이 아닌지만 물어도 둘 다 걸러져요. 밤 버스에서 자고 오는 ‘무박 2일’ 은 날짜만으로 알 수 없으니, 숙소가 있는지를 따로 받아요.',
    tips: ['방값은 박의 수로, 끼니처럼 날마다 드는 돈은 일의 수로 곱해요.', '비행기에서 하룻밤을 보내는 여행은 잡을 방이 하루 적어요. 숙소 날짜는 도착하는 곳의 날짜로 따로 받아요.', '떠나는 날을 고르면 돌아오는 날 칸의 min 에도 그 날짜를 넣어요. 달력에서 더 앞의 날을 못 골라요.'],
    code: `const DAY = 24 * 60 * 60 * 1000;

function stay(from, to) {
  const nights = (Date.parse(to) - Date.parse(from)) / DAY;
  if (!(nights >= 0)) return '';
  return nights ? \`\${nights}박 \${nights + 1}일\` : '당일치기';
}

console.log(stay('2026-12-30', '2027-01-01'));

const trips = [
  ['강릉', '2026-12-24', '2026-12-24'],
  ['제주', '2028-02-28', '2028-03-01'],
  ['부산', '2026-12-31', '2026-12-30'],
  ['전주', '2026-12-27', ''],
];
for (const [city, from, to] of trips) {
  console.log(city, stay(from, to) || '날짜를 다시 골라 주세요');
}`,
    see: ['date-diff', 'make-dday', 'make-date-list', 'html:make-date-range', 'temporal-until', 'html:attr-min-max'],
    kw: '박수 계산 숙박 일수 1박 2일 여행 기간 며칠 묵는지 nights 당일치기 무박 체크인 체크아웃',
  },
  {
    id: 'make-same-day', name: '오늘 · 어제 · 내일', ko: '가까운 날은 말로', cat: 'snip', lv: 2, kind: 'make', since: 2020,
    easy: "날짜를 '어제', '오늘', '내일' 로 바꿔 보여 줘요. 이틀까지는 '그저께' 와 '모레' 로, 더 먼 날은 '12월 27일' 처럼 적어요.",
    pro: "몇 시간이 지났는지가 아니라 달력의 날이 바뀌었는지를 봐요. 0시 10분에 보면 20분 전인 밤 11시 50분도 '어제' 예요. 그래서 시각을 떼고 해, 달, 날만 Date.UTC() 에 넣어 차이를 세요. 서머타임이 있는 곳에서 하루가 23시간인 날에도 맞아요. 말은 Intl.RelativeTimeFormat 이 골라 줘요. numeric: 'auto' 를 주면 '1일 전' 대신 '어제' 가 나와요. 'ko' 를 'en' 으로 바꾸면 'yesterday' 가 돼요.",
    tips: ["새 글처럼 얼마나 지났는지가 궁금한 곳에는 '3분 전' 이, 일정처럼 날이 중요한 곳에는 '내일' 이 알맞아요.", "'어제' 만 적으면 며칠인지 알 수 없어요. time 태그의 datetime 에 진짜 날짜를 넣고, 자세히 보는 화면에는 날짜로도 적어요.", "서버가 준 '2026-12-24T15:00:00Z' 는 한국에서 25일 0시예요. new Date() 로 읽어 넣으면 보는 사람의 날짜로 맞춰져요."],
    code: `const DAY = 24 * 60 * 60 * 1000;
const words = new Intl.RelativeTimeFormat('ko', { numeric: 'auto' });

// 시각은 떼고 달력의 날만 남겨요
function dayOf(date) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
}

function dayWord(date, now = new Date()) {
  const diff = (dayOf(date) - dayOf(now)) / DAY;
  if (Math.abs(diff) <= 2) return words.format(diff, 'day');
  return date.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' });
}

// 지금을 12월 24일 0시 10분이라고 쳐요. 20분 전은 어제예요
const now = new Date(2026, 11, 24, 0, 10);
const late = new Date(2026, 11, 23, 23, 50);
console.log(dayWord(late, now));

for (const date of [22, 24, 25, 26, 27]) {
  console.log(date, dayWord(new Date(2026, 11, date), now));
}`,
    see: ['intl-relative-auto', 'make-time-ago', 'date-diff', 'date-get', 'make-date-format', 'html:time'],
    kw: '어제 오늘 내일 모레 그저께 표시 상대 날짜 며칠 전 today yesterday tomorrow 같은 날인지',
  },
  {
    id: 'make-ampm', name: '오전 · 오후로', ko: '24시간을 12시간으로', cat: 'snip', lv: 2, kind: 'make',
    easy: "'14:05' 를 '오후 2시 5분' 으로 바꿔요. 시각 입력 칸이나 서버가 주는 값을 사람이 말하는 대로 보여 줘요.",
    pro: "시는 12 로 나눈 나머지예요. 나머지가 0 이면 12 로 적어요. 그래서 밤 12시는 '오전 12시', 한낮은 '오후 12시' 가 돼요. 거꾸로 돌릴 때도 '오후 12시' 를 24시로 만들지 않게, 12 로 나눈 나머지에 12 를 더해요. 하루의 끝을 뜻하는 '24:00' 은 '오전 12시' 로 나오고, 시각 꼴이 아닌 글은 빈 글이 돼요. 값이 Date 면 toLocaleTimeString() 으로도 돼요. timeStyle: 'short' 를 주면 '오후 2:05' 로 적어 줘요.",
    tips: ["두 시각의 앞뒤는 바꾸기 전의 글로 견줘요. '오후 10시' 는 '오후 2시' 보다 글자 차례가 앞이에요.", '12시는 잘못 읽는 사람이 많아요. ‘정오’ 와 ‘자정’ 으로 바꿔 적으면 낮과 밤은 헷갈리지 않아요.', '마감을 ‘24일 밤 12시’ 로 적으면 24일이 시작할 때인지 끝날 때인지 몰라요. ‘24일 23시 59분까지’ 가 분명해요.'],
    code: `function ampm(time = '') {
  const found = time.match(/^(\\d{1,2}):(\\d{2})/);
  if (!found) return '';
  const [hour, minute] = [found[1] % 24, Number(found[2])];
  const text = \`\${hour < 12 ? '오전' : '오후'} \${hour % 12 || 12}시\`;
  return minute ? \`\${text} \${minute}분\` : text;
}

console.log(ampm('14:05'));

for (const time of ['00:00', '00:30', '09:00', '12:00', '24:00']) {
  console.log(time, ampm(time));
}

// 거꾸로: '오후 2시 5분' 이나 '오후 2:05' 를 14:05 로
function to24(text = '') {
  const found = text.match(/(오전|오후)\\s*(\\d+)(?:시\\s*|:)(\\d+)?/);
  if (!found) return '';
  const [, half, hour, minute = 0] = found;
  const all = (hour % 12) + (half === '오후' ? 12 : 0);
  return [all, minute].map((n) => String(n).padStart(2, '0')).join(':');
}

const times = ['오후 2시 5분', '오후 2:05', '오전 12시', '오후 12시'];
console.log(times.map(to24).join(', '));`,
    see: ['find-time', 'date-to-locale-time', 'html:input-time', 'make-overlap', 'string-match', 'op-arithmetic'],
    kw: '12시간제 24시간제 변환 시간 표시 오전 오후 AM PM 정오 자정 시각 바꾸기 time format',
  },
  {
    id: 'make-overlap', name: '시간이 겹치는지', ko: '두 일정 견주기', cat: 'snip', lv: 2, kind: 'make',
    easy: '두 일정의 시간이 겹치는지 알려 줘요. 앞 일정이 12시에 끝나고 뒤 일정이 12시에 시작하면 겹치지 않은 것으로 봐요.',
    pro: "겹치지 않는 꼴은 둘뿐이에요. 첫째가 끝난 뒤에 둘째가 시작하거나, 둘째가 끝난 뒤에 첫째가 시작해요. 이것을 뒤집으면 ‘둘 다 상대가 끝나기 전에 시작한다’ 는 식이 돼요. 하나가 다른 하나를 통째로 품은 때도 이 식 하나로 잡혀요. '09:30' 처럼 두 자리로 맞춘 시각은 글자 차례가 시간 차례와 같아서 그대로 견줘요. 자정을 넘기는 일정은 날짜까지 적어요. Date 끼리도 같은 식으로 견줄 수 있어요.",
    tips: ["'9:30' 처럼 0 을 빼고 적으면 '10:00' 보다 뒤로 나와요. padStart(5, '0') 으로 자리를 맞춘 뒤 견줘요.", '숙소는 나가는 날에 다른 사람이 들어와도 되니 이 식이 맞아요. 끝날까지 쓰는 휴가라면 < 를 <= 로 바꿔요.', '예약은 서버에서 한 번 더 봐요. 두 사람이 같은 때에 누르면 두 화면 모두 빈자리로 보여요.'],
    code: `function overlaps([startA, endA], [startB, endB]) {
  return startA < endB && startB < endA;
}

console.log(overlaps(['10:00', '12:00'], ['11:30', '13:00']));
console.log(overlaps(['10:00', '12:00'], ['12:00', '13:00']));

const plans = [
  { name: '수목원', time: ['10:00', '12:00'] },
  { name: '점심', time: ['12:00', '13:00'] },
  { name: '배 타기', time: ['13:30', '15:00'] },
];

// 새로 넣을 일정과 부딪히는 것만 골라요
const added = ['12:30', '14:00'];
const hit = plans.filter((plan) => overlaps(plan.time, added));
console.log(hit.map((plan) => plan.name).join(', '));

// 날짜까지 적으면 자정을 넘겨도 맞아요
const train = ['2026-12-24T23:00', '2026-12-25T01:00'];
const sunrise = ['2026-12-25T00:30', '2026-12-25T07:40'];
const late = overlaps(train, sunrise);
console.log(late);`,
    see: ['op-compare', 'why-string-compare', 'make-ampm', 'find-time', 'array-filter', 'string-pad-start'],
    kw: '시간 겹침 일정 충돌 예약 중복 확인 기간 겹치는지 overlap schedule conflict 회의실 예약',
  },
  {
    id: 'make-retry', name: '될 때까지 몇 번 더', ko: '실패하면 쉬었다 다시', cat: 'snip', lv: 3, kind: 'make', async: true,
    easy: '실패한 일을 조금 쉬었다가 다시 해요. 세 번까지 해 보고, 그래도 안 되면 마지막 오류를 알려 줘요.',
    pro: '쉬는 시간은 0.5초, 1초, 2초처럼 두 배씩 늘어요. 잠깐 바쁜 서버라면 그 사이에 한숨 돌려요. try 안에서는 return await 로 적어야 해요. await 를 빼면 실패가 catch 를 지나쳐 바깥으로 나가요. 몇 번째인지를 task 에 넘기니 ‘다시 해 볼게요 (2/3)’ 처럼 알릴 수 있어요. 끝까지 안 되면 오류를 삼키지 않고 그대로 던져요. 그래야 부르는 쪽이 까닭을 알고 다음 일을 정해요.',
    tips: ['fetch() 는 503 을 받아도 실패로 치지 않아요. task 안에서 response.ok 를 보고 오류를 던져야 다시 해요.', '결제나 예약에는 그대로 쓰지 않아요. 서버는 해냈는데 답만 못 받은 때도 있어서, 같은 일이 두 번 될 수 있어요.', '오타가 낸 TypeError 도 똑같이 되풀이돼요. 다시 해도 소용없는 오류면 catch 에서 바로 던져요.'],
    sig: 'retry(task, tries, wait)', params: [['task', '할 일이 담긴 함수. 몇 번째인지(1부터)를 받아요'], ['tries', '모두 몇 번 해 볼지. 안 적으면 3'], ['wait', '처음에 쉬는 시간(밀리초). 안 적으면 500']], ret: '성공한 값으로 이행하는 프로미스. 다 실패하면 마지막 오류로 거부돼요',
    code: `const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function retry(task, tries = 3, wait = 500) {
  for (let i = 1; ; i++) {
    try {
      return await task(i);
    } catch (err) {
      if (i >= tries) throw err;
      await sleep(wait * 2 ** (i - 1));
    }
  }
}

// 두 번 실패하고 세 번째에 되는 일이라고 쳐요
async function askWeather(count) {
  console.log(\`\${count}번째로 물어봐요\`);
  if (count < 3) throw new Error('날씨 서버가 바빠요');
  return '제주 맑음';
}

async function start() {
  const weather = await retry(askWeather, 3, 200);
  console.log(weather);

  // 두 번만 해 보면 끝내 안 돼요
  try {
    await retry(askWeather, 2, 200);
  } catch (err) {
    console.log(\`그만할게요: \${err.message}\`);
  }
}
start();`,
    see: ['fetch-retry', 'idea-backoff', 'sleep', 'try-catch', 'make-timeout', 'make-cache-minutes'],
    kw: '재시도 retry 다시 시도 자동 재시도 실패하면 다시 지수 백오프 backoff 세 번까지',
  },
  {
    id: 'make-timeout', name: '시간이 지나면 그만두기', ko: '기다리는 데 끝 두기', cat: 'snip', lv: 3, kind: 'make', async: true,
    easy: '일이 정한 시간 안에 안 끝나면 기다리기를 그만두고 오류로 알려 줘요. ‘불러오는 중’ 이 끝없이 도는 화면을 막아요.',
    pro: 'Promise.race() 로 일과 시계를 겨루게 해요. 시계가 먼저 끝나면 TimeoutError 로 거부돼요. 어느 쪽이 이기든 finally() 에서 시계를 꺼요. 그만 기다릴 뿐, 하던 일이 멈추지는 않아요. 뒤에서 끝까지 돌고 결과만 버려져요. 그래서 fetch() 에는 요청까지 끊어 주는 AbortSignal.timeout() 이 먼저예요. 사진을 푸는 img.decode() 처럼 signal 을 받지 않는 일에 이 함수를 써요. 일이 다른 까닭으로 실패하면 그 오류가 그대로 나와요.',
    tips: ['일을 넘길 때 await 를 붙이지 않아요. withTimeout(await load(), 300) 은 다 끝난 뒤에야 시계를 켜요.', '오래 도는 for 문은 못 막아요. 그동안에는 시계도 울리지 못해요. 그런 일은 워커로 옮겨요.', '시간이 넘었어도 서버에는 저장됐을 수 있어요. 다시 보내기 전에 저장됐는지부터 확인해요.'],
    sig: 'withTimeout(work, ms)', params: [['work', '기다릴 프로미스'], ['ms', '언제까지 기다릴지(밀리초)']], ret: '일의 결과로 이행하는 프로미스. 시간이 넘으면 TimeoutError 로 거부돼요',
    code: `function withTimeout(work, ms) {
  let timer;
  const clock = new Promise((_, reject) => {
    timer = setTimeout(() => {
      reject(new DOMException(\`\${ms}ms 를 넘겼어요\`, 'TimeoutError'));
    }, ms);
  });
  return Promise.race([work, clock]).finally(() => clearTimeout(timer));
}

// ms 뒤에 답이 오는 일이라고 쳐요
function answer(text, ms) {
  return new Promise((resolve) => setTimeout(resolve, ms, text));
}

async function show(work) {
  try {
    console.log(await withTimeout(work, 300));
  } catch (err) {
    const late = err.name === 'TimeoutError';
    console.log(late ? '너무 늦어서 그만 기다려요' : err.message);
  }
}

show(answer('제주 맑음', 100));
show(answer('강릉 눈', 900));
show(Promise.reject(new Error('연결이 끊겼어요')));`,
    see: ['promise-race', 'abort-signal-timeout', 'make-retry', 'clear-timeout', 'promise-finally', 'msg-timeout'],
    kw: '타임아웃 timeout 시간 제한 시간 초과 너무 오래 걸림 무한 로딩 응답 없음 promise race',
  },
  {
    id: 'make-cache-minutes', name: '몇 분 동안 기억하기', ko: '같은 것을 또 묻지 않게', cat: 'snip', lv: 3, kind: 'make',
    easy: '한 번 받은 답을 5분 동안 기억해 두고, 그 사이에 또 물으면 그대로 줘요. 날씨나 환율처럼 자주 묻지만 천천히 바뀌는 것에 써요.',
    pro: '답과 함께 언제까지 쓸지를 적어 두고, 그 시각이 지나면 다시 물어요. 담는 것은 답이 아니라 프로미스예요. 그래서 첫 답이 오기 전에 또 물어도 같은 프로미스를 받고, 요청은 하나만 나가요. 실패한 것은 바로 지워요. 안 지우면 5분 내내 실패만 돌려줘요. 시계도 밖에서 받게 했어요. 가짜 시계를 넣으면 5분을 기다리지 않고도 잘 되는지 볼 수 있어요. 화면을 새로 고치면 모두 잊어요.',
    tips: ['서버가 Cache-Control: max-age=300 을 보내면 브라우저가 이 일을 대신 해요. 서버를 고칠 수 있으면 그쪽이 먼저예요.', '시간이 지난 답도 다시 물을 때까지 Map 에 남아요. 찾는 말처럼 key 가 끝없이 늘면 오래된 것부터 지워요.', '사람마다 답이 다르면 key 에 사용자 번호도 넣어요. 같은 탭에서 다른 사람이 로그인하면 앞사람의 답이 나와요.'],
    sig: 'cacheFor(minutes, load, clock)', params: [['minutes', '기억할 시간(분)'], ['load', 'key 를 받아 답을 구해 오는 함수'], ['clock', '지금 시각(밀리초)을 주는 함수. 안 적으면 Date.now']], ret: 'key 를 넣으면 답을 주는 새 함수',
    code: `function cacheFor(minutes, load, clock = Date.now) {
  const saved = new Map();
  return (key) => {
    const old = saved.get(key);
    if (old && clock() < old.until) return old.value;

    const value = load(key);
    saved.set(key, { value, until: clock() + minutes * 60 * 1000 });
    // 실패한 답은 기억하지 않아요
    Promise.resolve(value).catch(() => saved.delete(key));
    return value;
  };
}

async function askServer(city) {
  console.log(\`서버에 물어봐요: \${city}\`);
  return \`\${city} 맑음\`;
}

// 몇 분이 지났는지 손으로 바꾸는 가짜 시계
let minute = 0;
const clock = () => minute * 60 * 1000;
const weather = cacheFor(5, askServer, clock);

async function start() {
  for (const passed of [0, 1, 4, 6]) {
    minute = passed;
    console.log(\`\${passed}분\`, await weather('제주'));
  }

  // 답이 오기 전에 또 물어도 요청은 하나예요
  console.log(await Promise.all([weather('부산'), weather('부산')]));
}
start();`,
    see: ['memoize', 'make-lru-cache', 'idea-http-cache', 'header-cache-control', 'map', 'make-exchange'],
    kw: '캐시 cache 캐싱 유효 시간 TTL 만료 요청 줄이기 같은 요청 두 번 결과 저장해 두기',
  },
  {
    id: 'make-run-queue', name: '차례대로 하나씩 하기', ko: '앞일이 끝나야 다음 일', cat: 'snip', lv: 3, kind: 'make', async: true,
    easy: '맡긴 일을 차례대로 하나씩 해요. 저장 단추를 빠르게 세 번 눌러도, 첫째 저장이 끝난 뒤에 둘째가 시작해요.',
    pro: '줄 끝에 선 일의 프로미스를 last 에 적어 두고, 새 일을 그 뒤에 then() 으로 이어요. 따로 배열을 두지 않아도 줄이 돼요. 이렇게 하면 늦게 도착한 옛 저장이 새 글을 덮지 않아요. 하나가 실패해도 줄은 이어져요. last 에는 실패를 삼킨 프로미스를 담아서예요. 실패했는지는 enqueue() 가 돌려준 쪽에서 알아요. 여러 탭의 차례까지 맞추려면 navigator.locks 를, 셋씩 함께 하려면 ‘동시 요청 수 제한’ 을 봐요.',
    tips: ['enqueue(save()) 처럼 괄호를 붙여 넘기지 않아요. 그러면 줄에 서기도 전에 시작해 버려요.', '돌려받은 프로미스에 catch() 를 달아요. 안 달면 실패해도 콘솔에 아무 글이 없어요.', '줄에 선 일 안에서 같은 줄에 넣은 일을 await 하면 영영 안 끝나요. 서로 상대가 끝나기를 기다려요.'],
    sig: 'enqueue(task)', params: [['task', '차례가 오면 부를 함수. 프로미스를 돌려주면 끝날 때까지 기다려요']], ret: '그 일의 결과를 따라가는 프로미스',
    code: `function createQueue() {
  let last = Promise.resolve();
  return (task) => {
    const result = last.then(() => task());
    // 하나가 실패해도 다음 일이 이어지게, 실패는 삼켜 둬요
    last = result.catch(() => {});
    return result;
  };
}

// ms 가 걸리는 저장이라고 쳐요
async function save(memo, ms) {
  console.log(\`저장 시작: \${memo}\`);
  await new Promise((resolve) => setTimeout(resolve, ms));
  if (memo.length > 10) throw new Error(\`너무 길어요: \${memo}\`);
  console.log(\`저장 끝: \${memo}\`);
}

const enqueue = createQueue();
const warn = (err) => console.log(err.message);

// 첫째가 가장 오래 걸려도 차례를 지켜요
const saveFirst = () => save('제주', 300);
enqueue(saveFirst).catch(warn);
enqueue(() => save('제주에서 배 타고 우도까지', 100)).catch(warn);
enqueue(() => save('제주와 우도', 50)).catch(warn);`,
    see: ['promise-chain', 'concurrency-limit', 'web-locks', 'make-queue', 'idea-race-condition', 'make-retry'],
    kw: '작업 큐 queue 순서대로 실행 비동기 순차 실행 하나씩 처리 저장 겹침 연속 클릭 순서 보장',
  },
  {
    id: 'make-event-bus', name: '소식 주고받기', ko: '듣고, 알리고, 그만 듣기', cat: 'snip', lv: 3, kind: 'make',
    easy: '한쪽이 ‘도시가 바뀌었어요’ 하고 알리면, 듣고 있던 함수가 모두 불려요. 서로를 모르는 지도 칸과 날씨 칸을 이을 때 써요.',
    pro: '소식 이름마다 듣는 함수를 Set 에 모아 둬요. emit() 은 그 함수를 차례로 부르고, 모두 끝나야 돌아와요. on() 은 ‘그만 듣기’ 함수를 돌려줘요. 그래서 이름 없는 화살표 함수도 끌 수 있어요. 도는 동안 듣는 쪽이 늘거나 줄어도 꼬이지 않게, 사본을 만들어 돌아요. 브라우저의 EventTarget 으로도 되지만 값을 detail 에서 꺼내야 해요. 대신 그쪽은 듣는 함수 하나가 오류를 내도 나머지가 불려요. 여기서는 그 자리에서 멈춰요.',
    tips: ['화면에서 지운 칸은 소식도 그만 듣게 해요. 안 끄면 없어진 칸이 계속 일하고 메모리에도 남아요.', '한 번만 들으려면 듣는 함수의 첫 줄에서 stop() 을 불러요.', '듣는 함수 안에서 또 emit() 하면 어디서 시작됐는지 찾기 어려워요. 소식은 한 단계로 끝나게 해요.'],
    sig: 'bus.emit(name, data)', params: [['name', '소식 이름. 들을 때와 똑같이 적어요'], ['data', '듣는 함수에 건넬 값']], ret: '없음 (undefined). 듣는 함수를 모두 부른 뒤에 돌아와요',
    code: `function createBus() {
  const rooms = new Map();
  return {
    // 듣기 시작해요. 그만 듣는 함수를 돌려줘요
    on(name, listen) {
      if (!rooms.has(name)) rooms.set(name, new Set());
      rooms.get(name).add(listen);
      return () => rooms.get(name).delete(listen);
    },
    // 듣고 있는 모두에게 알려요
    emit(name, data) {
      const room = rooms.get(name) || [];
      for (const listen of [...room]) {
        listen(data);
      }
    },
  };
}

const bus = createBus();
const stop = bus.on('city', (city) => console.log(\`지도: \${city}\`));
bus.on('city', (city) => console.log(\`날씨: \${city}\`));

bus.emit('city', '제주');

// 지도는 이제 그만 들어요
stop();
bus.emit('city', '부산');

// 듣는 쪽이 없는 소식은 조용히 지나가요
bus.emit('theme', '어둡게');`,
    see: ['idea-pub-sub', 'event-target', 'custom-event', 'set', 'map', 'idea-observer'],
    kw: '이벤트 버스 event bus emitter 이벤트 에미터 on emit 구독 해제 컴포넌트끼리 알리기 옵저버',
  },
  {
    id: 'make-wait-for', name: '될 때까지 기다리기', ko: '나타나면 이어서 하기', cat: 'snip', lv: 3, kind: 'make', async: true,
    easy: '값이 생기거나 요소가 나타날 때까지 잠깐씩 다시 살펴봐요. 언제 될지 알려 주지 않는 것을 기다릴 때 써요.',
    pro: "0.05초마다 check 를 불러서, 참으로 치는 값이 나오면 그 값을 돌려줘요. waitFor(() => document.querySelector('.map')) 은 찾은 요소를 바로 줘요. 끝 시각을 두지 않으면 안 생기는 것을 영영 기다려요. 이 방법은 다른 길이 없을 때만 골라요. 이벤트가 있으면 이벤트를, 프로미스를 주면 await 를 써요. 요소가 생기는 때는 MutationObserver 가 알려 줘요. 그쪽이 늦지 않고, 바뀐 것이 없으면 불리지도 않아요. 밖에서 불러온 지도가 준비됐는지 볼 때나 시험 코드에 알맞아요.",
    tips: ['0, 빈 글, false 는 아직 없는 것으로 봐요. 0 도 답이면 () => n !== undefined 처럼 물어요.', '가려진 탭에서는 타이머가 1초에 한 번쯤으로 느려져요. 그만큼 늦게 알아채요.', 'check 는 자주 불려요. 서버에 묻는 일이나 오래 걸리는 셈은 넣지 않아요.'],
    sig: 'waitFor(check, limit, every)', params: [['check', '되면 참으로 치는 값을 주는 함수'], ['limit', '언제까지 기다릴지(밀리초). 안 적으면 5000'], ['every', '얼마마다 볼지(밀리초). 안 적으면 50']], ret: 'check 가 준 값으로 이행하는 프로미스. 시간이 넘으면 거부돼요',
    code: `const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitFor(check, limit = 5000, every = 50) {
  const end = performance.now() + limit;
  while (true) {
    const found = check();
    if (found) return found;
    if (performance.now() >= end) throw new Error('끝내 안 나왔어요');
    await sleep(every);
  }
}

// 0.3초 뒤에 준비되는 지도라고 쳐요
let map;
setTimeout(() => {
  map = { city: '제주' };
}, 300);

const findMap = () => map;

async function start() {
  console.log('지도를 기다려요');
  const ready = await waitFor(findMap);
  console.log(\`\${ready.city} 지도가 나왔어요\`);

  // 없는 것은 0.2초만 기다려요
  try {
    await waitFor(() => map.road, 200);
  } catch (err) {
    console.log(err.message);
  }
}
start();`,
    see: ['sleep', 'polling', 'mutation-observer', 'make-timeout', 'performance-now', 'make-retry'],
    kw: '요소 나타날 때까지 기다리기 wait until waitFor 로딩 기다리기 조건 만족할 때까지 반복 확인 스크립트 로드 확인',
  },
  {
    id: 'make-hex-rgb', name: '색 코드 바꾸기', ko: '#ff8800 을 세 수로', cat: 'snip', lv: 2, kind: 'make',
    easy: "'#ff8800' 을 [255, 136, 0] 으로, 세 수를 다시 색 코드로 바꿔요. 두 색을 섞거나 조금 어둡게 할 때 수로 바꿔 셈해요.",
    pro: "두 글자가 한 색이고 빨강, 초록, 파랑 차례예요. parseInt() 의 둘째 값 16 은 ‘16진수로 읽어요’ 라는 뜻이라, 'ff' 는 255 가 돼요. '#f80' 은 글자마다 두 번 적은 '#ff8800' 과 같은 색이어서 늘려서 읽어요. 여덟 글자의 끝 두 글자는 투명한 정도라 빼요. 거꾸로 갈 때는 padStart(2, '0') 이 있어야 해요. 8 은 16진수로도 한 글자라, 안 채우면 [8, 81, 198] 이 '#851c6' 이 돼요. 색 코드가 아닌 글이면 null 이 나와요.",
    tips: ['투명하게만 할 때는 바꾸지 않아도 돼요. CSS 의 rgb(from #ff8800 r g b / 50%) 가 그 자리에서 셈해요.', "섞어서 소수가 나오면 Math.round() 를 먼저 거쳐요. 12.5 는 'c.8' 이 돼서 색이 깨져요.", "getComputedStyle() 은 여섯 자리 색 코드를 'rgb(52, 81, 198)' 꼴로 알려 줘요. match(/\\d+/g).map(Number) 로 꺼내 rgbToHex() 에 넣어요."],
    code: `const HEX = /^#?(?:[\\da-f]{3,4}|[\\da-f]{6}|[\\da-f]{8})$/i;

function hexToRgb(hex) {
  if (!HEX.test(hex)) return null;
  const code = hex.replace('#', '');
  // 짧은 꼴은 한 글자씩 두 번 적어 늘려요
  const long = code.length < 6 ? code.replace(/./g, '$&$&') : code;
  return [0, 2, 4].map((at) => parseInt(long.slice(at, at + 2), 16));
}

function rgbToHex(rgb) {
  const twoLetters = (n) => n.toString(16).padStart(2, '0');
  return \`#\${rgb.map(twoLetters).join('')}\`;
}

console.log(hexToRgb('#ff8800'));
console.log(hexToRgb('#f80'), hexToRgb('#ff880080'), hexToRgb('주황'));
console.log(rgbToHex([8, 81, 198]));

// 바다색을 20% 어둡게
const sea = hexToRgb('#3451c6');
const darker = sea.map((n) => Math.round(n * 0.8));
console.log(darker, rgbToHex(darker));`,
    see: ['parse-int', 'to-string-radix', 'string-pad-start', 'find-hex-color', 'make-readable-color', 'css:vs-hex-rgb'],
    kw: 'hex rgb 변환 16진수 색상 코드 컬러 코드 바꾸기 rgb to hex 색 숫자로 헥스 샵',
  },
  {
    id: 'make-readable-color', name: '잘 보이는 글자색', ko: '바탕을 보고 고르기', cat: 'snip', lv: 3, kind: 'make',
    easy: '바탕색을 보고 그 위의 글자를 검정으로 할지 흰색으로 할지 골라요. 사용자가 고른 색으로 꼬리표를 칠해도 글자가 묻히지 않아요.',
    pro: '대비는 두 색의 밝기가 얼마나 다른지를 1 부터 21 까지로 나타낸 수예요. 접근성 지침(WCAG)의 식을 썼어요. 같은 세기라도 초록은 밝고 파랑은 어두워 보여서, 0.2126, 0.7152, 0.0722 를 곱해 더해요. 그 앞의 식은 화면용으로 휘어 둔 수를 진짜 빛의 양으로 펴요. 작은 글자는 대비가 4.5 는 되어야 해요. 검정과 흰색 가운데 나은 쪽은 어떤 바탕에서도 이 수를 넘어요. 2026년 4월부터는 CSS 의 contrast-color() 도 검정이나 흰색을 골라 줘요.',
    tips: ['중간 밝기의 빨강이나 초록에서는 흰색이 나아 보이는데 검정이 나오기도 해요. 큰 글자라면 흰색의 대비가 3 을 넘는지만 봐도 돼요.', '사진 위의 글자에는 못 써요. 자리마다 밝기가 다르니, 글자 뒤에 반투명한 어두운 판을 깔아요.', '반쯤 투명한 바탕은 뒤의 색과 섞인 색으로 셈해야 맞아요.'],
    html: `<ul class="tags"></ul>`,
    css: `.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.tags li {
  padding: 8px 12px;
  border-radius: 99px;
  font-weight: 600;
}`,
    code: `// 눈에 얼마나 밝은지. 검정이 0, 흰색이 1
function brightness(hex) {
  const [r, g, b] = [1, 3, 5].map((at) => {
    const n = parseInt(hex.slice(at, at + 2), 16) / 255;
    return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// 대비. 같은 색이면 1, 검정과 흰색이면 21
function contrast(one, other) {
  const [a, b] = [brightness(one), brightness(other)];
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function textColor(back) {
  const white = contrast(back, '#ffffff');
  return white > contrast(back, '#000000') ? '#ffffff' : '#000000';
}

const skies = [
  ['맑음', '#ffd65a'],
  ['비', '#3451c6'],
  ['눈', '#dceeff'],
  ['노을', '#d94f3d'],
  ['숲길', '#1f7a4d'],
];
for (const [text, back] of skies) {
  const tag = document.createElement('li');
  const color = textColor(back);
  tag.textContent = text;
  tag.style.background = back;
  tag.style.color = color;
  document.querySelector('.tags').append(tag);
  console.log(text, color, contrast(back, color).toFixed(1));
}`,
    see: ['css:fn-contrast-color', 'html:idea-color-contrast', 'make-hex-rgb', 'make-random-color', 'css:idea-contrast', 'math-pow'],
    kw: '글자색 자동 대비 계산 contrast ratio WCAG 명도 대비 흰 글씨 검은 글씨 배경색 따라 글자색 가독성',
  },
  {
    id: 'make-storage', name: '저장하고 꺼내기', ko: '막혀도 멈추지 않게', cat: 'snip', lv: 2, kind: 'make',
    easy: '객체와 배열을 브라우저에 저장하고 그대로 꺼내요. 저장한 것이 없거나 저장이 막힌 브라우저에서도 화면이 멈추지 않아요.',
    pro: 'localStorage 는 글만 담아서, JSON 으로 바꿔 넣고 꺼낼 때 풀어요. 오류가 날 만한 곳은 셋이에요. 사용자가 사이트 데이터를 막아 두면 localStorage 를 부르기만 해도 SecurityError 가 나요. 자리가 꽉 차면 넣을 때, 담긴 글이 망가졌으면 풀 때 나요. 셋 모두 try 로 감싸요. 못 꺼내면 둘째 값으로 받은 기본값을 줘요. 넣을 때는 됐는지를 true 와 false 로 돌려줘요. 안 됐으면 사용자에게 알릴 수 있어요.',
    tips: ["저장해 둔 것은 옛날 꼴일 수 있어요. { ...defaults, ...store.get('trip', {}) } 로 합치면 새로 생긴 칸도 채워져요.", 'Date 는 꺼내면 글이 되고, Map 과 Set 은 빈 객체가 돼요. 글이나 배열로 바꿔 넣어요.', "한 주소 아래에 사이트가 여럿이면 저장소를 함께 써요. 'trip:memo' 처럼 앞말을 붙이면 이름이 안 겹쳐요."],
    sig: 'store.get(key, fallback)', params: [['key', '저장할 때 쓴 이름'], ['fallback', '못 꺼내면 대신 쓸 값. 안 적으면 null']], ret: '저장해 둔 값. 없거나 막혔으면 fallback',
    html: '',
    code: `const store = {
  get(key, fallback = null) {
    try {
      const text = localStorage.getItem(key);
      return text === null ? fallback : JSON.parse(text);
    } catch {
      return fallback;
    }
  },
  // 저장했으면 true, 막혔거나 꽉 찼으면 false
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },
};

if (!store.set('trip', { city: '제주', nights: 2 })) {
  console.log('저장하지 못했어요. 새로 고치면 사라져요');
}
console.log(store.get('trip'));
console.log(store.get('없는 이름', []));

// 담긴 글이 망가져도 멈추지 않고 기본값이 나와요
localStorage.setItem('trip', '{ city: 제주');
console.log(store.get('trip', { city: '', nights: 0 }));`,
    see: ['local-storage', 'json-parse', 'msg-quota', 'why-storage-object', 'event-storage', 'storage-manager'],
    kw: '로컬스토리지 저장 객체 저장 불러오기 setItem getItem JSON 안전하게 저장 사생활 보호 모드 오류 설정 기억',
  },
] satisfies JsEntry[]

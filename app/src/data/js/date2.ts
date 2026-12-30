// 날짜 · Intl · 정규식 더하기: UTC 로 꺼내기, Temporal, 기간 글자, 정규식 플래그
import type { JsEntry } from '../../types'

export default [
  // ─── 문자열 (Intl) ───
  {
    id: 'intl-locale', name: 'Intl.Locale', ko: '언어 태그 다루기', cat: 'string', lv: 3, kind: 'class', since: 2020, tok: ['Locale'],
    easy: "'ko-KR' 같은 언어 태그를 언어와 지역으로 나눠 읽어요. 24시간제 같은 설정을 붙여 새 태그를 만들 수도 있어요.",
    pro: "new Intl.Locale(tag, options) 는 태그를 표준 꼴로 고쳐 담고, options 로 준 값이 태그보다 먼저예요. language, script, region 으로 조각을 읽어요. maximize() 는 빠진 문자와 지역을 채워 'ko-Kore-KR' 로, minimize() 는 군더더기를 빼서 'ko' 로 만들어요. hourCycle, calendar 같은 속성은 태그에 적힌 값만 돌려줘서, 안 적었으면 undefined 예요. 그 지역에서 흔히 쓰는 값은 getHourCycles() 로 물어요. 만든 객체는 다른 Intl 도구에 locales 로 넘겨요.",
    tips: [
      "'ko_KR' 처럼 밑줄로 적으면 RangeError 가 나요. 태그는 하이픈으로 이어요.",
      "new Intl.Locale('ko-KR').hourCycle 은 'h12' 가 아니라 undefined 예요. 기본값을 알려 주지는 않아요.",
      'getWeekInfo() 의 firstDay 는 1 이 월요일, 7 이 일요일이에요. 이런 get 메서드는 파이어폭스 153(2026년)부터 돼요.',
    ],
    sig: 'new Intl.Locale(tag, options)', params: [['tag', "'ko-KR' 같은 언어 태그. 다른 Intl.Locale 객체를 넣어도 돼요"], ['options', '{ region, script, hourCycle, calendar } 같은 설정. 안 줘도 돼요']], ret: '언어 태그를 담은 객체',
    code: `const ko = new Intl.Locale('ko-KR');
console.log(ko.language, ko.region, ko.hourCycle);
console.log(String(ko.maximize()), String(ko.minimize()));

const day24 = new Intl.Locale(ko, { hourCycle: 'h23' });
console.log(String(day24), day24.hourCycle);

const start = new Date('2026-12-20T18:30:00+09:00');
const options = { timeZone: 'Asia/Seoul', timeStyle: 'short' };
console.log(start.toLocaleTimeString(ko, options));
console.log(start.toLocaleTimeString(day24, options));

const uk = new Intl.Locale('en-GB');
console.log(ko.getWeekInfo().firstDay, uk.getWeekInfo().firstDay);

try {
  new Intl.Locale('ko_KR');
} catch (e) {
  console.log(e.name);
}`,
    see: ['intl-date-time-format', 'intl-number-format', 'intl-supported-values', 'navigator-language', 'intl-display-names'],
    kw: '로케일 로캘 언어 태그 언어 코드 지역 코드 BCP 47 ko-KR en-US 24시간제 한 주의 첫 요일 다국어 국제화 i18n 인틀',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/Locale',
  },
  {
    id: 'intl-supported-values', name: 'Intl.supportedValuesOf()', ko: '쓸 수 있는 값 목록', cat: 'string', lv: 3, kind: 'method', since: 2022, tok: ['supportedValuesOf'],
    easy: '이 브라우저가 아는 시간대, 통화, 단위 이름을 배열로 돌려줘요. 시간대나 통화를 고르는 칸을 채울 때 써요.',
    pro: "key 는 'calendar', 'collation', 'currency', 'numberingSystem', 'timeZone', 'unit' 가운데 하나이고, 결과는 글자 차례로 정렬한 새 배열이에요. 브라우저마다 담긴 자료가 달라서 길이와 이름이 조금씩 달라요. 같은 시간대가 어떤 브라우저에서는 'Asia/Calcutta', 다른 브라우저에서는 'Asia/Kolkata' 로 나오기도 해요. 'unit' 에는 'kilometer' 같은 홑단위만 들어 있고, 'kilometer-per-hour' 처럼 이은 단위는 목록에 없어도 쓸 수 있어요.",
    tips: [
      "key 는 대소문자까지 맞아야 해요. 'timezone' 처럼 적으면 RangeError 가 나요.",
      "목록에 없다고 꼭 못 쓰는 것은 아니에요. 목록이 'Asia/Calcutta' 를 주는 브라우저도 'Asia/Kolkata' 를 timeZone 으로 받아요.",
      "사용자에게 보여 줄 이름은 Intl.DisplayNames 로 바꿔요. 'KRW' 는 '대한민국 원' 이 돼요.",
    ],
    sig: 'Intl.supportedValuesOf(key)', params: [['key', "'calendar', 'currency', 'timeZone', 'unit' 같은 값의 종류"]], ret: '정렬한 새 배열',
    code: `const zones = Intl.supportedValuesOf('timeZone');
console.log(zones.includes('Asia/Seoul'), zones.includes('Asia/Jeju'));

const currencies = Intl.supportedValuesOf('currency');
const names = new Intl.DisplayNames('ko', { type: 'currency' });
console.log(currencies.includes('KRW'), names.of('KRW'));

const units = Intl.supportedValuesOf('unit');
console.log(units.includes('kilometer'), units.includes('kilometer-per-hour'));
const speed = new Intl.NumberFormat('ko', {
  style: 'unit',
  unit: 'kilometer-per-hour',
});
console.log(speed.format(18));

try {
  Intl.supportedValuesOf('timezone');
} catch (e) {
  console.log(e.name);
}`,
    see: ['intl-display-names', 'intl-number-format', 'intl-date-time-format', 'intl-locale', 'array-includes'],
    kw: '시간대 목록 통화 목록 단위 목록 달력 목록 지원하는 시간대 타임존 선택 콤보 상자 채우기 인틀 국제화',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/supportedValuesOf',
  },
  // ─── 날짜 ───
  {
    id: 'date-get-utc', name: 'date.getUTCDate() …', ko: 'UTC 로 연월일 꺼내기', cat: 'date', lv: 3, kind: 'method',
    tok: ['getUTCFullYear', 'getUTCMonth', 'getUTCDate', 'getUTCDay', 'getUTCHours', 'getUTCMinutes', 'getUTCSeconds', 'getUTCMilliseconds'],
    easy: '날짜에서 연, 월, 일, 시각을 세계 표준시(UTC)로 꺼내요. 사는 곳의 시간대와 상관없이 어디서나 같은 값이 나와요.',
    pro: "getFullYear(), getDate() 처럼 칸을 하나씩 꺼내지만, 사용자의 시간대가 아니라 UTC 로 계산해요. 그래서 같은 순간이라도 날짜가 달라질 수 있어요. 한국 시각 12월 20일 오전 8시는 UTC 로 19일 23시예요. getUTCMonth() 는 0 이 1월이고, getUTCDay() 는 0 이 일요일이에요. '2026-12-20' 처럼 날짜만 적은 글자는 UTC 0시로 읽혀서, getUTCDate() 로 꺼내면 어디서나 20 이에요. Invalid Date 에서는 NaN 이에요.",
    tips: [
      "new Date('2026-12-20').getDate() 는 미국처럼 UTC 보다 늦은 곳에서 19 예요. 글자로 만든 날짜는 getUTCDate(), new Date(2026, 11, 20) 은 getDate() 로 꺼내요.",
      'getTime() 은 시간대와 상관없는 밀리초라서 getUTCTime() 같은 메서드는 없어요.',
      '사용자에게 보여 줄 시각은 지역 메서드나 Intl.DateTimeFormat 으로 꺼내요. UTC 는 저장과 계산에 알맞아요.',
    ],
    sig: 'date.getUTCFullYear() · getUTCMonth() · getUTCDate() · getUTCDay() · getUTCHours()', ret: 'UTC 로 센 그 칸의 숫자 (Invalid Date 면 NaN)',
    code: `// +09:00 은 한국 시간이라는 표시예요
const start = new Date('2026-12-20T08:00:00+09:00');
console.log(start.getUTCMonth() + 1, start.getUTCDate(), start.getUTCHours());

const seoul = {
  timeZone: 'Asia/Seoul',
  dateStyle: 'medium',
  timeStyle: 'short',
};
console.log(start.toLocaleString('ko-KR', seoul));

const trip = new Date('2026-12-20');
const names = ['일', '월', '화', '수', '목', '금', '토'];
console.log(trip.getUTCDate(), names[trip.getUTCDay()] + '요일');

const pad = (n) => String(n).padStart(2, '0');
const y = trip.getUTCFullYear();
const m = pad(trip.getUTCMonth() + 1);
const d = pad(trip.getUTCDate());
console.log(\`\${y}-\${m}-\${d}\`);

console.log(new Date('내일').getUTCDate());`,
    see: ['date-get', 'date-set-utc', 'date-utc', 'date-timezone', 'date-to-iso-string'],
    kw: 'UTC 세계 표준시 협정 세계시 UTC 연도 UTC 월 UTC 일 UTC 요일 UTC 시간 getUTC 시간대 상관없이 하루 차이 날짜 밀림',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Date/getUTCDate',
  },
  {
    id: 'date-set-utc', name: 'date.setUTCDate() …', ko: 'UTC 로 날짜 바꾸기', cat: 'date', lv: 3, kind: 'method', mut: true,
    tok: ['setUTCFullYear', 'setUTCMonth', 'setUTCDate', 'setUTCHours', 'setUTCMinutes', 'setUTCSeconds', 'setUTCMilliseconds'],
    easy: '날짜의 연, 월, 일, 시각을 세계 표준시(UTC) 기준으로 바꿔요. 넘치는 값은 다음 칸으로 넘어가고, 어느 나라에서 돌려도 결과가 같아요.',
    pro: 'setDate() 처럼 원본을 바꾸고 바뀐 뒤의 밀리초를 돌려주지만, 사용자의 시간대가 아니라 UTC 로 계산해요. setUTCHours(0, 0, 0, 0) 처럼 뒤쪽 칸까지 한 번에 줄 수 있어요. UTC 에는 일광 절약 시간이 없어서 setUTCDate() 로 하루를 옮기면 늘 정확히 24시간이 움직여요. Invalid Date 에 쓰면 NaN 이 나와요. setUTCFullYear() 만은 1970년 1월 1일 0시로 여기고 그 연도로 되살려요.',
    tips: [
      '날짜만 다루는 계산은 Date.UTC() 로 만들고 setUTCDate() 로 더해요. 일광 절약 시간이 바뀌는 날에도 날짜가 밀리지 않아요.',
      '원본이 바뀌어요. 그대로 두려면 new Date(date) 로 복사한 뒤 바꿔요.',
      'setUTCMonth(다음 달, 0) 은 이번 달의 마지막 날이에요. 0일이 앞 달의 말일로 넘어가기 때문이에요.',
    ],
    sig: 'date.setUTCDate(day) · setUTCMonth(monthIndex, day) · setUTCHours(hours, minutes, seconds, ms)', params: [['day', '일. 넘치거나 0 이하면 앞뒤 달로 넘어가요'], ['monthIndex', '월. 0 이 1월'], ['hours, minutes, seconds, ms', '시각. 뒤쪽 칸은 안 줘도 돼요']], ret: '바뀐 뒤의 밀리초 숫자',
    code: `const trip = new Date(Date.UTC(2026, 11, 30));
const ms = trip.setUTCDate(trip.getUTCDate() + 3);
console.log(trip.toISOString(), ms === trip.getTime());

const start = new Date('2026-12-20T09:30:00+09:00');
start.setUTCHours(0, 0, 0, 0);
console.log(start.toISOString());

const last = new Date(start);
last.setUTCMonth(last.getUTCMonth() + 1, 0);
console.log('12월의 마지막 날:', last.getUTCDate());
console.log('원래 날짜:', start.getUTCDate());

const broken = new Date('내일');
console.log(broken.setUTCDate(20), broken.setUTCFullYear(2026));
console.log(broken.toISOString());`,
    see: ['date-set', 'date-get-utc', 'date-utc', 'date-add', 'date-to-iso-string'],
    kw: 'UTC 날짜 변경 UTC 로 날짜 더하기 자정으로 맞추기 0시로 만들기 말일 마지막 날 setUTC 세계 표준시 일광 절약 시간',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Date/setUTCDate',
  },
  {
    id: 'date-to-string', name: 'date.toString()', ko: '영어 꼴 날짜 글자', cat: 'date', lv: 2, kind: 'method', tok: ['toString', 'toDateString', 'toTimeString', 'toUTCString'],
    easy: "날짜를 'Sun Dec 20 2026 09:30:00 GMT+0900' 같은 영어 글자로 바꿔요. 템플릿 리터럴에 날짜를 그대로 넣어도 이 꼴이 돼요.",
    pro: "toString() 은 보는 곳의 시간대로 적고, 끝의 괄호 속 시간대 이름은 브라우저와 언어에 따라 달라요. toDateString() 은 날짜만, toTimeString() 은 시각만 적어요. toUTCString() 은 'Sun, 20 Dec 2026 00:30:00 GMT' 처럼 늘 UTC 로 적어서 쿠키의 expires 와 HTTP 헤더에 써요. Date 는 + 로 더하면 숫자가 아니라 이 글자로 바뀌고, - 로 빼면 밀리초 숫자가 돼요. Invalid Date 는 오류 없이 'Invalid Date' 라는 글자가 돼요.",
    tips: [
      '사용자에게 보여 줄 때는 toLocaleDateString() 이나 Intl.DateTimeFormat 을 써요. toString() 은 괄호 속 시간대 이름만 빼면 늘 영어예요.',
      'Node 의 console.log 는 날짜를 toISOString() 꼴(UTC)로 찍어요. 브라우저 콘솔과 시각이 달라 보여도 같은 순간이에요.',
      'toGMTString() 은 toUTCString() 의 옛 이름이라 이제는 쓰지 않아요.',
    ],
    sig: 'date.toString() · toDateString() · toTimeString() · toUTCString()', ret: '날짜를 적은 영어 글자',
    code: `const trip = new Date(2026, 11, 20, 9, 30);
console.log(trip.toDateString());
// GMT 뒤의 시차와 괄호 속 이름은 보는 곳의 시간대를 따라요
console.log(trip.toString());
console.log(trip.toTimeString());

const start = new Date(Date.UTC(2026, 11, 20, 0, 30));
console.log(start.toUTCString());

console.log(\`\${trip}\` === trip.toString());
console.log(typeof (trip + 1), typeof (trip - 1));
console.log(String(new Date('내일')));`,
    see: ['date-to-iso-string', 'date-to-locale', 'date-parse', 'to-primitive', 'cookie'],
    kw: '날짜 영어로 날짜 문자열 변환 GMT 시간대 이름 쿠키만료날짜 HTTP 날짜 toGMTString 날짜 더하기 글자 투스트링',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Date/toString',
  },
  {
    id: 'temporal', name: 'Temporal', ko: '새 날짜 시간 도구', cat: 'date', lv: 3, since: 2026, kind: 'idea', html: '', tok: ['Temporal'],
    easy: '날짜, 시각, 시간대, 기간을 저마다 알맞은 값으로 담는 새 도구 모음이에요. 월을 1 부터 세고, 계산해도 원본이 바뀌지 않아서 Date 보다 덜 헷갈려요.',
    pro: "다루는 것에 맞는 종류를 골라요. 날짜만이면 PlainDate, 시각만이면 PlainTime, 둘 다면 PlainDateTime 이에요. 어느 시간대의 언제인지까지 알면 ZonedDateTime, 시간대와 상관없는 한 순간은 Instant, 걸린 시간은 Duration 이에요. 모든 값은 바뀌지 않고, 계산하면 새 값을 돌려줘요. 글자는 '2026-12-20' 같은 ISO 꼴만 읽어서 '2026/12/20' 은 RangeError 예요.",
    tips: [
      '크롬 144, 파이어폭스 139 부터 되고, 사파리는 27.3(2026년 12월)부터 돼요. 쓰기 전에 typeof Temporal 로 살펴요.',
      '날짜만 다룰 때는 PlainDate 를 써요. 시간대가 없어서 UTC 로 바뀌다가 하루가 밀리는 일이 없어요.',
      'a < b 로 견주면 TypeError 가 나요. 앞뒤는 종류마다 있는 compare() 로, 같은지는 equals() 로 견줘요. Duration 에는 equals() 가 없어요.',
    ],
    code: `if (typeof Temporal === 'undefined') {
  console.log('이 브라우저는 아직 Temporal 을 지원하지 않아요.');
} else {
  const day = Temporal.PlainDate.from('2026-12-20');
  const time = Temporal.PlainTime.from('09:30');
  console.log(String(day), String(time), day.month);

  const start = day.toZonedDateTime({
    timeZone: 'Asia/Seoul',
    plainTime: time,
  });
  console.log(String(start));
  console.log(String(start.withTimeZone('Europe/Paris')));

  const back = day.add({ days: 3 });
  console.log(String(back), String(day));
  console.log(String(day.until(back)));
  console.log(Temporal.PlainDate.compare(day, back));
}`,
    see: ['temporal-plain-date', 'temporal-zoned-date-time', 'temporal-instant', 'temporal-duration', 'temporal-now', 'date-new'],
    kw: '템포럴 템퍼럴 새 날짜 API Date 대신 날짜 라이브러리 시간대 타임존 바뀌지 않는 날짜 불변 날짜 계산 월 1부터',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Temporal',
  },
  {
    id: 'temporal-now', name: 'Temporal.Now', ko: '지금 날짜와 시각', cat: 'date', lv: 3, since: 2026, kind: 'method', html: '', tok: ['Now', 'plainDateISO', 'plainTimeISO', 'plainDateTimeISO', 'zonedDateTimeISO', 'timeZoneId'],
    easy: '지금을 Temporal 값으로 돌려줘요. 오늘 날짜만, 지금 시각만, 시간대까지 붙은 시각 가운데 골라 받아요. 돌릴 때마다 값이 달라져요.',
    pro: 'instant() 는 지금 이 순간, plainDateISO() 는 오늘 날짜, plainTimeISO() 는 지금 시각, plainDateTimeISO() 는 날짜와 시각, zonedDateTimeISO() 는 시간대까지 붙은 값을 줘요. instant() 를 뺀 넷에는 시간대 이름을 넣을 수 있어요. 안 넣으면 사용자의 시간대를 쓰고, 그 이름은 timeZoneId() 로 알아요. 시각은 컴퓨터의 시계를 따르고, 1초보다 작은 자리가 얼마나 자세한지는 브라우저마다 달라요.',
    tips: [
      '크롬 144, 파이어폭스 139 부터 되고, 사파리는 27.3(2026년 12월)부터 돼요.',
      "오늘이 며칠인지는 시간대마다 달라요. 서울의 오늘이 필요하면 plainDateISO('Asia/Seoul') 처럼 시간대를 넣어요.",
      '걸린 시간을 재려면 performance.now() 를 써요. 컴퓨터의 시계는 도중에 맞춰져서 뒤로 갈 수도 있어요.',
    ],
    sig: 'Temporal.Now.instant() · Temporal.Now.plainDateISO(timeZone) · Temporal.Now.zonedDateTimeISO(timeZone)', params: [['timeZone', "'Asia/Seoul' 같은 시간대 이름. 안 주면 사용자의 시간대"]], ret: '부른 메서드에 맞는 Temporal 값',
    code: `// 지금을 읽는 예시라서 돌릴 때마다 값이 달라요
if (typeof Temporal === 'undefined') {
  console.log('이 브라우저는 아직 Temporal 을 지원하지 않아요.');
} else {
  console.log('내 시간대:', Temporal.Now.timeZoneId());

  const seoul = 'Asia/Seoul';
  const time = Temporal.Now.plainTimeISO(seoul);
  console.log('서울의 오늘:', String(Temporal.Now.plainDateISO(seoul)));
  console.log('서울의 지금:', time.toString({ smallestUnit: 'minute' }));

  const paris = Temporal.Now.zonedDateTimeISO('Europe/Paris');
  console.log('파리의 오늘:', String(paris.toPlainDate()), paris.offset);

  const at = Temporal.Now.instant();
  console.log(Date.now() - at.epochMilliseconds < 1000);
}`,
    see: ['temporal', 'temporal-plain-date', 'temporal-zoned-date-time', 'temporal-instant', 'date-now', 'performance-now'],
    kw: '현재 시각 지금 시간 오늘 날짜 오늘이 며칠 현재 시간대 사용자 시간대 타임존 이름 실시간 시계',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Temporal/Now',
  },
  {
    id: 'temporal-plain-date', name: 'Temporal.PlainDate', ko: '시각 없는 날짜', cat: 'date', lv: 3, since: 2026, kind: 'class', html: '', tok: ['PlainDate'],
    easy: '시각과 시간대 없이 연, 월, 일만 담은 날짜예요. 생일이나 여행 날짜처럼 하루 단위로 다룰 때 써요.',
    pro: "from('2026-12-20') 이나 from({ year, month, day }) 로 만들어요. 월은 1 부터 세요. add(), subtract(), with() 는 새 날짜를 돌려주고 원본은 그대로예요. 계산한 날이 없으면 그달의 마지막 날로 맞춰서, 1월 31일의 한 달 뒤는 2월 28일이에요. { overflow: 'reject' } 를 주면 맞추는 대신 RangeError 가 나요. until() 과 since() 는 두 날짜 사이의 Duration 을 주고, 기본은 날 수로 세요.",
    tips: [
      '크롬 144, 파이어폭스 139 부터 되고, 사파리는 27.3(2026년 12월)부터 돼요.',
      'dayOfWeek 은 월요일이 1, 일요일이 7 이에요. 일요일이 0 인 date.getDay() 와 달라요.',
      "글자로 없는 날을 주면 늘 RangeError 예요. '2026-02-31' 은 2월 28일로 맞춰지지 않아요.",
    ],
    sig: 'Temporal.PlainDate.from(item, options)', params: [['item', "'2026-12-20' 같은 ISO 글자나 { year, month, day } 객체"], ['options', "{ overflow: 'constrain' | 'reject' }. 기본은 없는 날을 맞춰 주는 'constrain'"]], ret: '새 PlainDate',
    code: `if (typeof Temporal === 'undefined') {
  console.log('이 브라우저는 아직 Temporal 을 지원하지 않아요.');
} else {
  const trip = Temporal.PlainDate.from('2026-12-20');
  console.log(trip.year, trip.month, trip.day, trip.dayOfWeek);

  const back = trip.add({ days: 3 });
  const nights = trip.until(back).days;
  console.log(String(back), String(trip), \`\${nights}박 \${nights + 1}일\`);

  const jan = Temporal.PlainDate.from({ year: 2026, month: 1, day: 31 });
  console.log(String(jan.add({ months: 1 })));
  try {
    jan.add({ months: 1 }, { overflow: 'reject' });
  } catch (e) {
    console.log(e.name);
  }

  console.log(Temporal.PlainDate.compare(trip, back), trip.equals(back));
  console.log(trip.toLocaleString('ko-KR', { dateStyle: 'full' }));
}`,
    see: ['temporal', 'temporal-duration', 'temporal-plain-date-time', 'temporal-plain-year-month', 'date-add', 'date-diff'],
    kw: '날짜만 생일 디데이 날짜 더하기 날짜 빼기 며칠 차이 몇 박 며칠 요일 윤년 말일 overflow 불변 플레인데이트',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate',
  },
  {
    id: 'temporal-plain-time', name: 'Temporal.PlainTime', ko: '날짜 없는 시각', cat: 'date', lv: 3, since: 2026, kind: 'class', html: '', tok: ['PlainTime'],
    easy: '날짜와 시간대 없이 시, 분, 초만 담은 시각이에요. 문 여는 시각이나 알람처럼 날마다 같은 시각을 다룰 때 써요.',
    pro: "from('09:30') 이나 from({ hour: 9, minute: 30 }) 으로 만들고, 1초보다 작은 자리는 나노초까지 담아요. 날짜가 없어서 더하고 빼면 자정을 지나 돌아가요. 23:30 에 한 시간을 더하면 00:30 이고, 하루가 지났다는 표시는 남지 않아요. until() 도 하루를 넘기지 않아서 18:00 에서 09:30 까지는 -8시간 30분이에요. round() 로 15분 단위처럼 맞출 수 있어요.",
    tips: [
      '크롬 144, 파이어폭스 139 부터 되고, 사파리는 27.3(2026년 12월)부터 돼요.',
      "'25:00' 글자는 RangeError 지만, from({ hour: 25 }) 는 23시로 맞춰져요. 막으려면 { overflow: 'reject' } 를 줘요.",
      "글자로 바꾸면 '09:30:00' 처럼 초까지 나와요. 초를 빼려면 toString({ smallestUnit: 'minute' }) 을 써요.",
    ],
    sig: 'Temporal.PlainTime.from(item, options)', params: [['item', "'09:30' 같은 글자나 { hour, minute, second } 객체"], ['options', "{ overflow: 'constrain' | 'reject' }. 기본은 넘친 값을 맞춰 주는 'constrain'"]], ret: '새 PlainTime',
    code: `if (typeof Temporal === 'undefined') {
  console.log('이 브라우저는 아직 Temporal 을 지원하지 않아요.');
} else {
  const open = Temporal.PlainTime.from('09:30');
  const close = Temporal.PlainTime.from('18:00');
  console.log(String(open), open.hour, open.minute);

  const hours = open.until(close);
  console.log(String(hours), hours.total('minutes') + '분');

  const last = Temporal.PlainTime.from('23:30').add({ hours: 1 });
  console.log(String(last));

  const bus = Temporal.PlainTime.from('09:47');
  const quarter = { smallestUnit: 'minute', roundingIncrement: 15 };
  console.log(bus.round(quarter).toString({ smallestUnit: 'minute' }));

  console.log(open.toLocaleString('ko-KR', { timeStyle: 'short' }));
  console.log(Temporal.PlainTime.compare(open, close), open.equals('09:30:00'));
}`,
    see: ['temporal', 'temporal-plain-date-time', 'temporal-duration', 'temporal-plain-date', 'date-get'],
    kw: '시각만 시간만 영업 시간 문 여는 시각 알람 시간 더하기 시간 빼기 몇 시간 차이 반올림 15분 단위 플레인타임',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime',
  },
  {
    id: 'temporal-plain-date-time', name: 'Temporal.PlainDateTime', ko: '시간대 모르는 날짜 시각', cat: 'date', lv: 3, since: 2026, kind: 'class', html: '', tok: ['PlainDateTime'],
    easy: "날짜와 시각을 함께 담지만 시간대는 모르는 값이에요. 달력에 적은 '12월 20일 9시 30분' 처럼 적힌 그대로의 시각이에요.",
    pro: "어느 시간대의 9시 30분인지 모르니, 실제로 언제인지는 정해지지 않은 값이에요. toZonedDateTime('Asia/Seoul') 로 시간대를 붙이면 그때 한 순간이 정해지고, 다른 시간대를 붙이면 다른 순간이 돼요. add() 는 시각이 자정을 넘으면 날짜도 바꿔요. until() 은 기본으로 날, 시간, 분 차례로 나눠 세고, { largestUnit: 'hours' } 를 주면 시간으로 모아요. toPlainDate() 와 toPlainTime() 으로 한쪽만 꺼내요.",
    tips: [
      '크롬 144, 파이어폭스 139 부터 되고, 사파리는 27.3(2026년 12월)부터 돼요.',
      "'2026-12-20T09:30+09:00' 을 넣으면 시차 +09:00 은 버려져요. 시차까지 지키려면 ZonedDateTime 이나 Instant 로 읽어요.",
      '약속이나 비행기처럼 정말 일어나는 때를 저장할 때는 시간대까지 담는 ZonedDateTime 을 써요.',
    ],
    sig: 'Temporal.PlainDateTime.from(item, options)', params: [['item', "'2026-12-20T09:30' 같은 글자나 { year, month, day, hour, minute } 객체"], ['options', "{ overflow: 'constrain' | 'reject' }. 기본은 넘친 값을 맞춰 주는 'constrain'"]], ret: '새 PlainDateTime',
    code: `if (typeof Temporal === 'undefined') {
  console.log('이 브라우저는 아직 Temporal 을 지원하지 않아요.');
} else {
  const start = Temporal.PlainDateTime.from('2026-12-20T09:30');
  console.log(String(start), start.day, start.hour);
  console.log(String(start.add({ hours: 15 })));
  console.log(String(start.toPlainDate()), String(start.toPlainTime()));

  const end = Temporal.PlainDateTime.from('2026-12-23T18:00');
  console.log(String(start.until(end)));
  console.log(String(start.until(end, { largestUnit: 'hours' })));

  const seoul = start.toZonedDateTime('Asia/Seoul');
  const paris = start.toZonedDateTime('Europe/Paris');
  console.log(String(seoul));
  console.log(String(paris));
  console.log(seoul.epochMilliseconds === paris.epochMilliseconds);
}`,
    see: ['temporal-zoned-date-time', 'temporal-plain-date', 'temporal-plain-time', 'temporal-instant', 'temporal'],
    kw: '날짜와 시각 일정 예약 벽시계 시각 시간대 없는 날짜 달력 적힌 시각 기간 계산 플레인데이트타임',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime',
  },
  {
    id: 'temporal-zoned-date-time', name: 'Temporal.ZonedDateTime', ko: '시간대 붙은 날짜 시각', cat: 'date', lv: 3, since: 2026, kind: 'class', html: '', tok: ['ZonedDateTime', 'withTimeZone', 'timeZoneId', 'hoursInDay'],
    easy: '날짜와 시각에 시간대까지 붙인 값이라서 정말 언제인지가 정해져요. 비행기처럼 떠나는 곳과 닿는 곳의 시각이 다른 일을 다룰 때 써요.',
    pro: "from('2026-12-20T09:30[Asia/Seoul]') 처럼 대괄호에 시간대 이름을 꼭 적어요. withTimeZone() 은 같은 순간을 다른 시간대의 시각으로 보여 줘요. add({ days: 1 }) 은 시계에 보이는 시각을 지키고, add({ hours: 24 }) 는 흐른 시간을 지켜요. 그래서 일광 절약 시간이 바뀌는 날에는 결과가 달라요. equals() 는 시간대까지 같아야 true 이고 compare() 는 순간만 견줘요. 시간대가 다른 두 값 사이의 until() 은 시간 단위까지만 돼요.",
    tips: [
      '크롬 144, 파이어폭스 139 부터 되고, 사파리는 27.3(2026년 12월)부터 돼요.',
      '일광 절약 시간으로 없어진 시각은 뒤로 밀려요. 뉴욕의 2026년 3월 8일 2시 30분은 3시 30분이 돼요.',
      'toLocaleString() 은 품고 있는 시간대로 보여 줘요. timeZone 설정을 따로 주면 TypeError 가 나요.',
    ],
    sig: 'Temporal.ZonedDateTime.from(item, options)', params: [['item', "'2026-12-20T09:30[Asia/Seoul]' 같은 글자나 { timeZone, year, month, day, hour } 객체"], ['options', '{ disambiguation, offset, overflow }. 없거나 두 번 있는 시각을 어떻게 할지 정해요']], ret: '새 ZonedDateTime',
    code: `if (typeof Temporal === 'undefined') {
  console.log('이 브라우저는 아직 Temporal 을 지원하지 않아요.');
} else {
  const leave = Temporal.ZonedDateTime.from('2026-12-20T13:00[Asia/Seoul]');
  console.log(String(leave), leave.offset);

  const arrive = leave.add({ hours: 14 }).withTimeZone('Europe/Paris');
  const short = { dateStyle: 'medium', timeStyle: 'short' };
  console.log('파리 도착:', arrive.toLocaleString('ko-KR', short));
  console.log(String(leave.until(arrive)));

  const same = leave.withTimeZone('Europe/Paris');
  console.log(String(same), leave.equals(same));
  console.log(Temporal.ZonedDateTime.compare(leave, same));

  // 2026년 3월 8일 새벽, 뉴욕은 시계를 한 시간 앞당겨요
  const noon = Temporal.ZonedDateTime.from(
    '2026-03-07T12:00[America/New_York]',
  );
  console.log(String(noon.add({ days: 1 })));
  console.log(String(noon.add({ hours: 24 })));
}`,
    see: ['temporal-instant', 'temporal-plain-date-time', 'temporal-duration', 'temporal', 'date-timezone', 'intl-date-time-format'],
    kw: '시간대 타임존 비행 시간 도착 시각 현지 시각 세계 시각 시차 일광 절약 시간 서머타임 DST Asia/Seoul 오프셋 존드데이트타임',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime',
  },
  {
    id: 'temporal-instant', name: 'Temporal.Instant', ko: '시간대 없는 한 순간', cat: 'date', lv: 3, since: 2026, kind: 'class', html: '', tok: ['Instant', 'toTemporalInstant', 'fromEpochMilliseconds', 'epochNanoseconds'],
    easy: '1970년부터 흐른 시간으로만 적은 한 순간이에요. 시간대가 없어서 세계 어디서나 같은 값이고, 기록을 남기거나 서버와 주고받기 좋아요.',
    pro: "Date 와 같은 한 순간을 나노초까지 담아요. 글자로 만들 때는 '2026-12-20T09:30+09:00' 이나 Z 처럼 시차가 꼭 있어야 해요. 시간대가 없어서 year 나 hour 같은 칸이 없고, toZonedDateTimeISO('Asia/Seoul') 로 시간대를 붙이면 꺼낼 수 있어요. add() 에는 시간보다 큰 단위를 줄 수 없고, until() 은 기본으로 초로 세요. Date 에서는 date.toTemporalInstant() 로 바꾸고, 거꾸로는 new Date(instant.epochMilliseconds) 로 바꿔요.",
    tips: [
      '크롬 144, 파이어폭스 139 부터 되고, 사파리는 27.3(2026년 12월)부터 돼요. toTemporalInstant() 도 같아요.',
      "시차가 없는 '2026-12-20T09:30' 은 RangeError 예요. 어느 나라 시각인지 알 수 없기 때문이에요.",
      "보여 줄 때는 toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' }) 처럼 시간대를 정해 줘요.",
    ],
    sig: 'Temporal.Instant.from(item) · Temporal.Instant.fromEpochMilliseconds(ms)', params: [['item', "'2026-12-20T09:30+09:00' 처럼 시차가 있는 글자"], ['ms', '1970-01-01 00:00 UTC 부터 흐른 밀리초']], ret: '새 Instant',
    code: `if (typeof Temporal === 'undefined') {
  console.log('이 브라우저는 아직 Temporal 을 지원하지 않아요.');
} else {
  const start = Temporal.Instant.from('2026-12-20T09:30+09:00');
  console.log(String(start), start.epochMilliseconds);

  const seoul = start.toZonedDateTimeISO('Asia/Seoul');
  const paris = start.toZonedDateTimeISO('Europe/Paris');
  console.log(seoul.hour, paris.hour);

  const end = start.add({ hours: 2, minutes: 45 });
  console.log(String(start.until(end)));
  console.log(String(start.until(end, { largestUnit: 'hours' })));
  try {
    start.add({ days: 1 });
  } catch (e) {
    console.log(e.name);
  }

  const date = new Date('2026-12-20T00:30:00Z');
  console.log(date.toTemporalInstant().equals(start));
  console.log(new Date(start.epochMilliseconds).toISOString());
}`,
    see: ['temporal-zoned-date-time', 'temporal-now', 'temporal-duration', 'temporal', 'date-to-iso-string', 'date-now'],
    kw: '타임스탬프 순간 절대 시각 유닉스 시간 epoch 에포크 나노초 서버 시각 Date 변환 Date 를 Temporal 로 인스턴트',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Temporal/Instant',
  },
  {
    id: 'temporal-duration', name: 'Temporal.Duration', ko: '걸린 시간의 길이', cat: 'date', lv: 3, since: 2026, kind: 'class', html: '', tok: ['Duration'],
    easy: "'2시간 30분' 이나 '사흘' 처럼 시간의 길이를 담아요. 두 날짜의 차이를 구하면 이 값이 나오고, 날짜에 더하거나 단위를 바꿔 셀 수 있어요.",
    pro: "from({ hours: 2, minutes: 30 }) 이나 from('PT2H30M') 으로 만들고, 글자로 바꾸면 이 ISO 8601 꼴이 나와요. 넣은 칸을 그대로 둬서 150분은 PT150M 이에요. 시간과 분으로 나누려면 round({ largestUnit: 'hours' }), 한 단위로 모으려면 total('minutes') 를 써요. 주, 달, 해는 달력에 따라 달라지는 단위로 쳐서, 이런 칸이 있으면 round(), total(), compare() 에 기준 날짜 relativeTo 를 줘야 해요.",
    tips: [
      '크롬 144, 파이어폭스 139 부터 되고, 사파리는 27.3(2026년 12월)부터 돼요.',
      '칸마다 부호가 다르면 RangeError 예요. 모두 양수이거나 모두 음수로 줘요.',
      "화면에는 toLocaleString('ko') 로 '2시간 30분' 처럼 보여요. Intl.DurationFormat 과 같은 꼴이에요.",
    ],
    sig: 'Temporal.Duration.from(item) · new Temporal.Duration(years, months, weeks, days, …)', params: [['item', "{ hours: 2, minutes: 30 } 같은 객체나 'PT2H30M' 같은 ISO 8601 글자"]], ret: '새 Duration',
    code: `if (typeof Temporal === 'undefined') {
  console.log('이 브라우저는 아직 Temporal 을 지원하지 않아요.');
} else {
  const train = Temporal.Duration.from({ minutes: 150 });
  console.log(String(train), train.hours, train.total('hours'));

  const tidy = train.round({ largestUnit: 'hours' });
  console.log(String(tidy), tidy.hours, tidy.minutes);
  console.log(tidy.toLocaleString('ko'));

  const walk = Temporal.Duration.from('PT45M');
  console.log(String(tidy.add(walk)), String(walk.negated()));
  console.log(Temporal.Duration.compare(walk, tidy));

  const month = Temporal.Duration.from({ months: 1 });
  console.log(month.total({ unit: 'days', relativeTo: '2026-02-01' }));
  try {
    month.total('days');
  } catch (e) {
    console.log(e.name);
  }
}`,
    see: ['intl-duration-format', 'temporal-plain-date', 'temporal-instant', 'temporal', 'date-diff', 'intl-relative-time-format'],
    kw: '기간 걸린 시간 소요 시간 시간 길이 시간 더하기 분을 시간으로 ISO 8601 기간 PT1H30M relativeTo 듀레이션 경과 시간',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Temporal/Duration',
  },
  {
    id: 'temporal-plain-year-month', name: 'Temporal.PlainYearMonth', ko: '날짜 없는 연월', cat: 'date', lv: 3, since: 2026, kind: 'class', html: '', tok: ['PlainYearMonth'],
    easy: "날짜 없이 연과 월만 담은 값이에요. 카드 유효 기간이나 달마다 모은 여행 기록처럼 '몇 년 몇 월' 이 필요할 때 써요.",
    pro: "from('2026-12') 나 from({ year: 2026, month: 12 }) 로 만들어요. add() 로는 달과 해만 더해요. 날이나 주를 더하면 RangeError 인데, 2026년 1월에 정해진 규칙이라 그 전에 나온 브라우저에서는 오류가 나지 않아요. until() 은 기본으로 해와 달로 나눠 세요. daysInMonth 로 그달의 날 수를 알고, toPlainDate({ day: 1 }) 로 날짜를 만들어요. 이 값은 ISO 달력으로 만들어져서, 다른 달력을 쓰는 toLocaleString('ko-KR') 로 바로 찍으면 RangeError 가 나요.",
    tips: [
      '크롬 144, 파이어폭스 139 부터 되고, 사파리는 27.3(2026년 12월)부터 돼요.',
      '화면에 보일 때는 toPlainDate({ day: 1 }) 로 날짜로 바꾼 뒤 연과 월만 골라 찍어요.',
      '카드가 지났는지는 compare(카드, 이번 달) < 0 으로 봐요. 카드는 적힌 달의 말일까지 쓸 수 있어요.',
    ],
    sig: 'Temporal.PlainYearMonth.from(item, options)', params: [['item', "'2026-12' 같은 글자나 { year, month } 객체. 날짜 글자를 넣으면 연과 월만 남겨요"], ['options', "{ overflow: 'constrain' | 'reject' }. 기본은 넘친 달을 맞춰 주는 'constrain'"]], ret: '새 PlainYearMonth',
    code: `if (typeof Temporal === 'undefined') {
  console.log('이 브라우저는 아직 Temporal 을 지원하지 않아요.');
} else {
  const month = Temporal.PlainYearMonth.from('2026-12');
  console.log(String(month), month.daysInMonth);
  console.log(String(month.add({ months: 3 })));
  console.log(String(month.until('2028-03')));

  const style = { year: 'numeric', month: 'long' };
  console.log(month.toPlainDate({ day: 1 }).toLocaleString('ko-KR', style));
  try {
    month.toLocaleString('ko-KR', style);
  } catch (e) {
    console.log(e.name);
  }

  const last = month.toPlainDate({ day: month.daysInMonth });
  console.log(String(last), last.dayOfWeek);

  const card = Temporal.PlainYearMonth.from('2026-10');
  const expired = Temporal.PlainYearMonth.compare(card, month) < 0;
  console.log(expired ? '유효 기간이 지났어요' : '쓸 수 있어요');
}`,
    see: ['temporal-plain-date', 'temporal', 'temporal-duration', 'date-add', 'html:input-month'],
    kw: '연월 몇 년 몇 월 달마다 월별 이번 달 다음 달 말일 카드 유효 기간 만료 달력 그달의 날 수 플레인이어먼스',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth',
  },
  {
    id: 'intl-duration-format', name: 'Intl.DurationFormat', ko: '기간을 글자로 바꾸기', cat: 'date', lv: 3, kind: 'class', since: 2025, tok: ['DurationFormat'],
    easy: "{ hours: 1, minutes: 30 } 같은 기간을 '1시간 30분' 처럼 그 나라 말로 바꿔요. 걸린 시간이나 영상 길이를 보여 줄 때 써요.",
    pro: "new Intl.DurationFormat(locales, { style }) 로 만들고 format(기간) 으로 바꿔요. 기간은 years 부터 nanoseconds 까지의 칸을 가진 객체나 Temporal.Duration 이에요. style 은 'long', 'short'(기본값), 'narrow', 시계 꼴 1:30:00 으로 찍는 'digital' 이에요. 단위를 바꿔 주지 않아서 90분은 그대로 '90분' 이에요. 한국어는 앞의 세 꼴이 거의 같아요. 글자의 띄어쓰기는 브라우저에 따라 조금 다를 수 있어요.",
    tips: [
      "칸이 모두 0 이면 'digital' 을 뺀 세 꼴은 빈 문자열을 줘요. '0분' 을 보이려면 { minutesDisplay: 'always' } 를 줘요.",
      "90분을 '1시간 30분' 으로 보이려면 먼저 시간과 분으로 나눠 넣어요. Temporal.Duration 의 round() 가 편해요.",
      '칸마다 부호가 다르면 RangeError 예요. 모두 음수로 주면 맨 앞에만 - 가 붙어요.',
    ],
    sig: 'new Intl.DurationFormat(locales, options)', params: [['locales', "'ko' 같은 언어 태그. 안 주면 브라우저 설정"], ['options', "{ style: 'long' | 'short' | 'narrow' | 'digital' } 와 hours, minutesDisplay 같은 칸별 설정"]], ret: 'format(기간) 메서드를 가진 객체',
    code: `const trip = { hours: 1, minutes: 30 };
for (const style of ['long', 'short', 'narrow', 'digital']) {
  const ko = new Intl.DurationFormat('ko', { style });
  const en = new Intl.DurationFormat('en', { style });
  console.log(style, ko.format(trip), en.format(trip));
}

const long = new Intl.DurationFormat('ko', { style: 'long' });
console.log(long.format({ days: 2, hours: 5, minutes: 30 }));
console.log(long.format({ minutes: 90 }));
console.log(long.format({ hours: -1, minutes: -30 }));

const clock = new Intl.DurationFormat('ko', { style: 'digital' });
console.log(clock.format({ minutes: 4, seconds: 5 }));

const always = new Intl.DurationFormat('ko', { minutesDisplay: 'always' });
console.log([long.format({ minutes: 0 })], always.format({ minutes: 0 }));`,
    see: ['temporal-duration', 'intl-relative-time-format', 'intl-number-format', 'intl-list-format', 'date-diff'],
    kw: '기간 포맷 걸린 시간 표시 영상 길이 재생 시간 시간 분 초 시계 꼴 digital 몇 시간 몇 분 인틀 국제화',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/DurationFormat',
  },
  // ─── 정규식 ───
  {
    id: 'regex-dot-all', name: 's 플래그 · dotAll', ko: '점이 줄바꿈에도 맞게', cat: 'regex', lv: 3, kind: 'syntax', since: 2020, tok: ['dotAll'],
    easy: '정규식의 . 은 보통 줄바꿈에는 맞지 않아요. 끝에 s 를 붙이면 줄바꿈까지 아무 글자에나 맞아서, 여러 줄에 걸친 글을 한 번에 찾아요.',
    pro: 's 가 없으면 . 은 \\n, \\r, \\u2028, \\u2029 를 뺀 글자 하나에 맞아요. s 를 붙이면 이 넷에도 맞고 re.dotAll 이 true 가 돼요. m 플래그와는 하는 일이 달라요. m 은 ^ 와 $ 가 줄마다 맞게 하고, s 는 점이 맞는 글자를 넓혀요. s 가 없던 때의 코드는 [^] 나 [\\s\\S] 로 아무 글자 하나를 적었고, 지금도 똑같이 돼요. 패턴의 일부에서만 켜려면 (?s: ) 로 묶어요.',
    tips: [
      '여러 줄에 걸쳐 찾으려고 m 을 붙이는 일이 많아요. 점이 줄바꿈을 넘게 하는 것은 m 이 아니라 s 예요.',
      's 를 붙인 .* 는 글 끝까지 한 번에 가져가요. 필요한 데까지만 찾으려면 .*? 로 적어요.',
      '줄마다 하나씩 찾을 때는 s 를 붙이지 않아요. 점이 줄 끝에서 멈춰야 줄이 나뉘어요.',
    ],
    code: `const memo = '제목: 제주 여행\\n날씨: 맑음\\n메모: 우산';

console.log(/여행.날씨/.test(memo), /여행.날씨/s.test(memo));
console.log(memo.match(/날씨.*/));
console.log(memo.match(/날씨.*/s));
console.log(memo.match(/^날씨.*$/m));

const first = /제목.*?맑음/s;
console.log(first.dotAll, first.flags, memo.match(first));
console.log(memo.match(/제목[^]*?맑음/));`,
    see: ['regex-flags', 'regex-classes', 'regex-anchors', 'regex-quantifiers', 'regex-modifiers'],
    kw: 's 플래그 single line dotall 점 줄바꿈 개행 포함 여러 줄에 걸쳐 찾기 멀티라인 아무 글자 [\\s\\S] 닷올',
    mdn: 'Web/JavaScript/Reference/Global_Objects/RegExp/dotAll',
  },
  {
    id: 'regex-sticky', name: 'y 플래그 · sticky', ko: '그 자리에서만 찾기', cat: 'regex', lv: 3, kind: 'syntax', tok: ['sticky'],
    easy: '정규식 끝에 y 를 붙이면 뒤쪽을 훑지 않고, 지금 자리(lastIndex)에서 바로 시작하는 글자만 맞아요. 글을 앞에서부터 조각내 읽을 때 써요.',
    pro: 'exec() 와 test() 는 lastIndex 자리에서 딱 시작하는 것만 봐요. 찾으면 그 끝으로 옮기고, 못 찾으면 0 으로 되돌려요. g 는 맞지 않는 글자를 건너뛰지만 y 는 건너뛰지 않아서, 모르는 글자가 나오면 거기서 멈춰요. replace() 는 y 만 있으면 맨 앞의 하나만, gy 면 맨 앞부터 이어진 것을 모두 바꿔요. lastIndex 를 옮겨 둔 채 y 만으로 replace() 하면 브라우저마다 결과가 달라서 피해요. ^ 는 y 가 있어도 글의 맨 앞만 뜻해서, lastIndex 가 0 이 아니면 맞지 않아요. split() 은 y 를 무시해요.',
    tips: [
      '같은 정규식으로 test() 를 되풀이하면 lastIndex 가 움직여 결과가 달라져요. 새 글을 볼 때는 lastIndex 를 0 으로 되돌려요.',
      '/\\d*/y 처럼 빈 글자에도 맞는 정규식을 while 로 돌리면 lastIndex 가 그대로라 끝나지 않아요.',
      '글 끝까지 다 읽었는지 확인해요. 중간에 멈췄으면 읽지 못한 글자가 남아 있어요.',
    ],
    code: `const word = /[가-힣]+/y;
console.log(word.sticky, word.test('제주 맑음'), word.lastIndex);
console.log(word.test('제주 맑음'), word.lastIndex);

// 낱말과 숫자를 앞에서부터 하나씩 읽어요
const token = /\\s*([가-힣]+|\\d+)/y;
function read(text) {
  const list = [];
  let m;
  while ((m = token.exec(text)) !== null) list.push(m[1]);
  return list;
}
console.log(read('제주 18도 맑음'));
console.log(read('제주 18℃ 맑음'));
console.log('제주 18℃ 맑음'.match(/[가-힣]+|\\d+/g));

console.log('비비눈비'.replace(/비/gy, '맑'));`,
    see: ['regex-last-index', 'regex-flags', 'regex-exec', 'regex-groups', 'string-replace', 'regex-source-flags'],
    kw: 'y 플래그 스티키 토크나이저 토큰 나누기 분석기 파서 렉서 글 앞에서부터 읽기 이어서 찾기 lastIndex고정',
    mdn: 'Web/JavaScript/Reference/Global_Objects/RegExp/sticky',
  },
  {
    id: 'regex-has-indices', name: 'd 플래그 · hasIndices', ko: '찾은 자리 번호 받기', cat: 'regex', lv: 3, kind: 'syntax', since: 2021, tok: ['hasIndices', 'indices'],
    easy: '정규식 끝에 d 를 붙이면 찾은 글자와 묶음마다 시작과 끝 자리 번호까지 알려 줘요. 찾은 부분만 칠하거나 밑줄을 그을 때 써요.',
    pro: 'exec(), matchAll() 과 g 없는 match() 의 결과에 indices 배열이 붙어요. indices[0] 은 찾은 전체, indices[1] 부터는 묶음마다의 [시작, 끝] 이고, 끝은 바로 다음 자리라 slice(시작, 끝) 에 그대로 넣어요. 이름 붙인 묶음은 indices.groups.이름 으로 받아요. 맞지 않은 묶음은 undefined 예요. d 가 없어도 찾은 전체의 시작은 index 로 알 수 있지만, 묶음의 자리는 알 수 없어요.',
    tips: [
      '자리를 따로 세느라 느려질 수 있어요. 자리가 정말 필요한 정규식에만 붙여요.',
      'matchAll() 과 함께 쓰려면 g 도 있어야 해서 dg 로 붙여요.',
      '자리는 UTF-16 칸으로 세요. 앞에 이모지가 있으면 눈에 보이는 글자 수와 달라요.',
    ],
    code: `const memo = '오늘 서울 -3도, 부산 8도';
const re = /(?<city>[가-힣]+) (?<temp>-?\\d+)도/dg;

for (const m of memo.matchAll(re)) {
  const [start, end] = m.indices.groups.temp;
  console.log(m.groups.city, start, end, memo.slice(start, end));
}

const one = /(눈)?(\\d+)도/d.exec('기온 18도');
console.log(one.indices, one.index);
console.log(/(\\d+)도/.exec('기온 18도').indices);`,
    see: ['regex-exec', 'regex-groups', 'string-match-all', 'regex-flags', 'string-slice', 'highlight-api'],
    kw: 'd 플래그 indices 시작 위치 끝 위치 찾은 위치 하이라이트 강조 칠하기 검색어 표시 자리 번호 매치 범위',
    mdn: 'Web/JavaScript/Reference/Global_Objects/RegExp/hasIndices',
  },
  {
    id: 'regex-v-flag', name: 'v 플래그 · unicodeSets', ko: '글자 묶음끼리 계산하기', cat: 'regex', lv: 3, kind: 'syntax', since: 2023, tok: ['unicodeSets'],
    easy: '정규식 끝에 v 를 붙이면 [ ] 안에서 글자 묶음끼리 빼거나 겹칠 수 있어요. 영어를 뺀 모든 글자처럼 적기 까다로운 조건을 짧게 적어요.',
    pro: 'u 플래그가 하는 일에 더해, [A--B] 는 A 에서 B 를 빼고 [A&&B] 는 둘 다에 드는 글자만 골라요. 대괄호 안에 대괄호를 또 넣을 수 있고, \\q{서울|부산} 으로 여러 글자짜리 글도 묶음에 넣어요. \\p{RGI_Emoji} 처럼 코드 포인트 여럿으로 된 이모지도 하나로 맞아요. 대신 [ ] 안에서 ( ) { } / - | 나 !! 처럼 겹친 기호를 글자 그대로 쓰려면 \\ 를 붙여야 하고, 안 붙이면 SyntaxError 예요.',
    tips: [
      'u 에서 되던 [-.] 나 [(] 는 v 에서 SyntaxError 예요. [\\-.], [\\(] 처럼 \\ 를 붙여요.',
      'u 와 v 를 함께 붙이면 SyntaxError 예요. v 하나면 u 가 하는 일도 하고, 이때 unicode 속성은 false 예요.',
      '2023년부터 주요 브라우저가 모두 지원해요. 옛 브라우저는 이 정규식이 든 스크립트를 통째로 돌리지 못해요.',
    ],
    code: `const notEnglish = /^[\\p{L}--[A-Za-z]]+$/v;
console.log(notEnglish.test('제주'), notEnglish.test('Jeju'));

const memo = '기온 18도, 별점 ⑤';
console.log(memo.match(/[\\p{N}&&\\p{ASCII}]/gv));
console.log(memo.match(/[\\p{N}--\\p{ASCII}]/gv));

const sky = '☀️🌧️☔❄️';
console.log(sky.match(/[\\p{RGI_Emoji}--\\q{🌧️|☔}]/gv));

try {
  new RegExp('[(]', 'v');
} catch (e) {
  console.log(e.name, /[\\(]/v.test('('));
}
console.log(notEnglish.unicodeSets, notEnglish.unicode);`,
    see: ['regex-unicode', 'regex-classes', 'regex-flags', 'regex-modifiers', 'regex-constructor', 'find-emoji'],
    kw: 'v 플래그 유니코드 집합 빼기 교집합 차집합 글자 종류 계산 영어 빼고 한글만 이모지 정규식 character class set',
    mdn: 'Web/JavaScript/Reference/Global_Objects/RegExp/unicodeSets',
  },
  {
    id: 'regex-modifiers', name: '(?i: ) · (?-i: )', ko: '일부만 플래그 바꾸기', cat: 'regex', lv: 3, kind: 'syntax', since: 2025, tok: [],
    easy: '정규식의 한 부분에서만 대소문자 무시 같은 방식을 켜거나 꺼요. (?i:seoul) 은 이 낱말만 대소문자를 가리지 않아요.',
    pro: '(?켤 것:패턴) 은 그 안에서 켜고, (?-끌 것:패턴) 은 끄고, (?켤 것-끌 것:패턴) 은 둘을 함께 해요. 쓸 수 있는 플래그는 i, m, s 셋뿐이에요. 잡지 않는 묶음이라 번호가 붙지 않아요. 같은 글자를 겹쳐 적거나 켜고 끄기에 함께 적으면 SyntaxError 예요. 다른 언어처럼 맨 앞에 (?i) 만 적어 전체를 바꾸는 꼴은 JS 에 없어요. 바뀐 플래그는 re.flags 에 나오지 않아요.',
    tips: [
      '크롬 125, 파이어폭스 132, 사파리 26(2025년)부터 돼요. 옛 브라우저는 이 정규식이 든 스크립트를 통째로 돌리지 못해요.',
      '(?i) 로 시작하는 다른 언어의 정규식을 옮길 때는 끝에 i 플래그를 붙이거나 (?i: ) 로 감싸요.',
      '정규식 전체에 i 를 붙였는데 한 부분만 대문자여야 하면 (?-i: ) 로 그 부분을 감싸요.',
    ],
    code: `// 앞의 공항 부호만 대소문자를 가리지 않아요
const route = /^(?i:icn|gmp|cju)-[A-Z]{3}$/;
console.log(route.test('ICN-NRT'), route.test('icn-NRT'));
console.log(route.test('icn-nrt'), route.flags === '');

// 뒤의 탑승구 번호만 대소문자를 가려요
const gate = /^gate (?-i:[A-Z]\\d+)$/i;
console.log(gate.test('GATE B12'), gate.test('gate b12'));

console.log(/제주.맑음/.test('제주\\n맑음'));
console.log(/제주(?s:.)맑음/.test('제주\\n맑음'));

try {
  new RegExp('(?i)seoul');
} catch (e) {
  console.log(e.name);
}`,
    see: ['regex-flags', 'regex-groups', 'regex-dot-all', 'regex-anchors', 'regex-v-flag'],
    kw: '인라인 플래그 부분 플래그 수정자 modifier 일부만 대소문자 무시 (?i) 묶음 안 플래그 켜기 끄기 ims',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Modifier',
  },
  {
    id: 'regex-source-flags', name: 're.source · re.flags', ko: '패턴과 플래그 꺼내기', cat: 'regex', lv: 3, kind: 'prop', tok: ['source', 'flags'],
    easy: '빗금 사이의 패턴은 source 로, 빗금 뒤의 플래그 글자는 flags 로 꺼내요. 플래그만 바꿔 복사하거나 두 정규식을 이어 붙일 때 써요.',
    pro: '읽기만 되는 속성이에요. new RegExp(re.source, re.flags) 로 같은 정규식을 하나 더 만들 수 있게, source 의 / 는 \\/ 로, 줄바꿈은 \\n 으로 적혀 나오고 빈 정규식은 (?:) 로 나와요. flags 는 적은 차례와 상관없이 늘 d g i m s u v y 차례예요. 플래그가 있는지 하나씩 볼 때는 global, ignoreCase, sticky 같은 속성이 편해요. String(re) 는 /패턴/플래그 꼴의 글자를 돌려줘요.',
    tips: [
      '패턴을 이어 붙일 때 안에 | 이 있으면 (?: ) 로 감싸요. 안 감싸면 | 이 뒤의 글까지 갈라요.',
      "이미 g 가 있는데 flags + 'g' 로 붙이면 SyntaxError 예요. re.global 로 먼저 살펴요.",
      '사용자가 적은 낱말을 패턴에 이을 때는 RegExp.escape() 로 특수 문자를 막아요.',
    ],
    code: `const city = /(?:서울|부산)/;
const temp = /-?\\d+도/gi;
console.log(temp.source, temp.flags, temp.global);

const line = new RegExp(\`\${city.source} \${temp.source}\`, 'g');
console.log(String(line));
console.log('부산 21도, 제주 23도, 서울 -3도'.match(line));

const sticky = new RegExp(temp.source, temp.flags.replace('g', 'y'));
console.log(sticky.flags, sticky.source === temp.source);

console.log(new RegExp('').source, new RegExp('a/b').source);
console.log(new RegExp('\\n').source, /비/ymgd.flags);`,
    see: ['regex-constructor', 'regex-flags', 'regex-literal', 'regex-escape', 'regex-sticky'],
    kw: 'source flags 정규식 복사 정규식 합치기 정규식 이어 붙이기 플래그 추가 플래그 바꾸기 정규식을 문자열로 소스 플래그스',
    mdn: 'Web/JavaScript/Reference/Global_Objects/RegExp/source',
  },
] satisfies JsEntry[]

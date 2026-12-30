// 날짜 넷째 묶음: 날짜와 시각을 글로 적는 메서드, 밀리초, 옛 getYear, Temporal 로 넘기기, 날짜를 적는 Intl 설정
import type { JsEntry } from '../../types'

export default [
  // ─── Date 의 메서드 ───
  {
    id: 'date-to-date-string', name: 'date.toDateString() · toTimeString()', ko: '날짜만, 시각만 영어로', cat: 'date', lv: 3, kind: 'method',
    easy: "toDateString() 은 'Thu Dec 24 2026' 처럼 날짜만, toTimeString() 은 시각만 영어로 적어요. 두 시각이 같은 날인지 견줄 때 편해요.",
    pro: "꼴이 표준에 정해져 있어서 어느 브라우저에서나 같아요. 요일과 달은 영어 세 글자, 일은 두 자리예요. toTimeString() 은 '18:05:00 GMT+0900 (한국 표준시)' 처럼 늘 24시간제로 적고, 괄호 속 시간대 이름만 브라우저의 언어를 따라요. 둘 다 사용자의 시간대로 적어요. 잘못된 날짜는 오류 없이 'Invalid Date' 라는 글이 돼요.",
    tips: ["toTimeString().slice(0, 5) 로 '18:05' 같은 24시간제 시각을 얻어요. 앞부분의 꼴이 정해져 있어서 잘라도 돼요.", "잘못된 날짜끼리 견주면 둘 다 'Invalid Date' 라서 같은 날로 나와요. 날짜가 맞는지 먼저 봐요.", '어느 쪽이 먼저인지는 이 글로 견줄 수 없어요. 앞뒤를 따질 때는 두 날짜를 < 로 바로 견줘요.'],
    sig: 'date.toDateString() · date.toTimeString()', ret: '영어로 적은 문자열',
    code: `const start = new Date(2026, 11, 24, 18, 5);
console.log(start.toDateString());
console.log(start.toTimeString().slice(0, 5));

// 시각이 달라도 같은 날이면 글이 같아요
const isSameDay = (a, b) => a.toDateString() === b.toDateString();
console.log(isSameDay(start, new Date(2026, 11, 24, 23, 30)));
console.log(isSameDay(start, new Date(2026, 11, 25, 0, 10)));

console.log(new Date(2026, 0, 5).toDateString());
console.log(new Date(NaN).toDateString());`,
    see: ['date-to-string', 'date-to-locale', 'date-to-locale-time', 'date-to-utc-string', 'date-get', 'make-date-format'],
    kw: '같은 날인지 비교 날짜만 비교 시간 빼고 비교 오늘인지 확인 HH:mm 24시간 시각 투데이트스트링 영어 날짜 시간 제외',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Date/toDateString',
  },
  {
    id: 'date-to-locale-time', name: 'date.toLocaleTimeString()', ko: '읽기 좋은 시각 글자', cat: 'date', lv: 2, kind: 'method',
    easy: "날짜에서 시각만 '오후 6:05:00' 처럼 그 나라 사람이 읽는 꼴로 바꿔요. 초를 빼거나 24시간제로 적을 수도 있어요.",
    pro: "locales 로 언어를, options 로 꼴을 정해요. timeStyle: 'short' 는 초를 빼고, hour 와 minute 를 따로 주면 그 칸만 적어요. 한국어와 미국 영어는 오전과 오후를 나눠 적고, 일본어와 영국 영어는 24시간제예요. hour 와 dayPeriod: 'long' 을 함께 주면 '저녁 6시' 처럼 적어요. timeZone 을 안 주면 보는 사람의 시간대를 따라요.",
    tips: ["hour12: false 만 주면 '18시 5분 0초' 꼴이 돼요. '18:05' 로 적으려면 timeStyle: 'short' 를 함께 줘요.", "자정은 '오전 12시', 낮은 '오후 12시' 예요. 헷갈리면 안 되는 시각은 24시간제로 적어요.", 'dateStyle 은 여기에 줄 수 없어요. TypeError 가 나요. 날짜까지 적으려면 toLocaleString() 을 써요.'],
    sig: 'date.toLocaleTimeString(locales, options)', params: [['locales', "언어 태그: 'ko-KR'. 안 주면 브라우저의 언어"], ['options', 'timeStyle, hour, minute, hour12, timeZone 같은 설정']], ret: '시각을 적은 문자열',
    code: `const start = new Date(2026, 11, 24, 18, 5);
console.log(start.toLocaleTimeString('ko-KR'));
console.log(start.toLocaleTimeString('ko-KR', { timeStyle: 'short' }));

const day24 = { timeStyle: 'short', hour12: false };
console.log(start.toLocaleTimeString('ko-KR', day24));

const soft = { hour: 'numeric', dayPeriod: 'long' };
console.log(start.toLocaleTimeString('ko-KR', soft));

for (const lang of ['en-US', 'ja-JP']) {
  console.log(lang, start.toLocaleTimeString(lang, { timeStyle: 'short' }));
}`,
    see: ['date-to-locale', 'intl-date-style', 'intl-date-zone-name', 'date-to-date-string', 'make-clock', 'intl-date-time-format'],
    kw: '시간 표시 오전 오후 AM PM 24시간제 초 빼기 시 분만 시각 포맷 hour12 저녁 시계 투로케일타임스트링',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Date/toLocaleTimeString',
  },
  {
    id: 'date-to-utc-string', name: 'date.toUTCString()', ko: 'HTTP 헤더의 날짜 꼴', cat: 'date', lv: 3, kind: 'method',
    easy: "날짜를 'Thu, 24 Dec 2026 00:00:00 GMT' 같은 영어 글로 적어요. 세계 표준시(UTC) 기준이고, 쿠키의 만료 날짜와 HTTP 헤더가 이 꼴을 써요.",
    pro: '꼴이 표준에 정해져 있어서 어느 브라우저에서나 글자까지 같아요. 요일 뒤에 쉼표가 오고, 일이 달보다 앞에 와요. 끝의 GMT 는 UTC 와 같은 뜻으로 읽으면 돼요. 한국 시각보다 9시간 이르게 적혀서, 오전 9시 전이면 날짜도 하루 앞이에요. 밀리초는 적지 않아요. 옛 이름 toGMTString() 도 같은 함수이지만 이제는 쓰지 않아요.',
    tips: ['쿠키는 expires 대신 max-age 에 초를 적으면 날짜를 글로 바꿀 일이 없어요.', '저장하거나 서버로 보낼 때는 toISOString() 이 나아요. 글자 차례가 곧 시간 차례이고 밀리초도 남아요.', 'new Date() 에 도로 넣으면 초까지 같은 시각이 돼요. 응답의 Last-Modified 헤더도 이렇게 읽어요.'],
    sig: 'date.toUTCString()', ret: 'UTC 로 적은 영어 문자열',
    code: `const start = new Date('2026-12-24T09:00:00+09:00');
console.log(start.toUTCString());

const dawn = new Date('2026-12-24T03:00:00+09:00');
console.log(dawn.toUTCString());

// 하루 뒤에 지워지는 쿠키에 적을 글
const end = new Date(start.getTime() + 24 * 60 * 60 * 1000);
console.log(\`city=jeju; expires=\${end.toUTCString()}\`);

const header = 'Thu, 24 Dec 2026 00:00:00 GMT';
console.log(new Date(header).getTime() === start.getTime());
console.log(start.toGMTString === start.toUTCString);`,
    see: ['date-to-iso-string', 'date-to-string', 'cookie', 'header-last-modified', 'date-get-utc', 'date-parse'],
    kw: 'toGMTString GMT 날짜 쿠키 만료일 expires HTTP 날짜 RFC 1123 세계 표준시 문자열 투유티씨스트링 last-modified',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Date/toUTCString',
  },
  {
    id: 'date-set-time', name: 'date.getTime() · setTime()', ko: '밀리초로 읽고 바꾸기', cat: 'date', lv: 2, kind: 'method',
    easy: 'getTime() 은 1970년부터 그 날짜까지 흐른 밀리초를 숫자로 돌려줘요. setTime() 은 거꾸로 그런 숫자를 넣어 날짜를 통째로 바꿔요.',
    pro: 'getTime() 의 값은 시간대와 상관없이 어디서나 같아서, 같은 순간인지 견주거나 차이를 셀 때 써요. Date 는 객체라 === 로는 같은 순간도 다르다고 나와요. < 와 > 는 알아서 이 숫자로 바꿔 견줘요. setTime() 은 원본을 바꾸고, 넣은 밀리초를 돌려줘요. 1970년에서 앞뒤로 1억 일까지 담을 수 있고, 넘으면 잘못된 날짜가 되어 getTime() 이 NaN 이에요.',
    tips: ['초 단위로 받은 수는 1000 을 곱해서 넣어요. 그냥 넣으면 1970년 1월이 나와요.', '24시간을 더해도 다음 날 같은 시각이 아닐 수 있어요. 일광 절약 시간 때문이에요. 날짜로는 setDate() 로 더해요.', '날짜가 제대로 만들어졌는지는 Number.isNaN(date.getTime()) 으로 알아봐요.'],
    sig: 'date.getTime() · date.setTime(ms)', params: [['ms', '1970년 1월 1일 0시(UTC)부터 흐른 밀리초']], ret: '밀리초 숫자. 잘못된 날짜면 NaN',
    code: `const start = new Date('2026-12-24T09:00:00+09:00');
console.log(start.getTime());

const same = new Date('2026-12-24T00:00:00Z');
console.log(start === same, start.getTime() === same.getTime());

const HOUR = 60 * 60 * 1000;
const end = new Date(start);
end.setTime(end.getTime() + 36 * HOUR);
console.log(end.toISOString());
console.log((end.getTime() - start.getTime()) / HOUR, '시간');

console.log(new Date('내일').getTime());`,
    tok: ['getTime', 'setTime'],
    see: ['date-now', 'date-diff', 'date-set', 'date-new', 'temporal-instant', 'msg-invalid-date'],
    kw: '타임스탬프로 변환 날짜 비교 같은 시각인지 밀리초 유닉스 시간 에포크 겟타임 셋타임 valueOf 날짜 복사 숫자를 날짜로',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Date/getTime',
  },
  {
    id: 'date-get-year', name: 'date.getYear()', ko: '연도에서 1900 을 뺀 수', cat: 'date', lv: 3, kind: 'method', old: true,
    easy: '연도에서 1900 을 뺀 수를 돌려주는 옛 메서드예요. 2026년이면 126 이 나와요. 이제는 쓰지 않아요. 연도는 getFullYear() 로 꺼내요.',
    pro: "연도를 두 자리로 적던 1990년대의 흔적이에요. 1999년은 99 이지만 2000년은 100 이라서, 앞에 '19' 를 붙이던 옛 페이지가 2000년을 19100년으로 적었어요. 표준에는 부록 B 에만 남아 있어요. 짝인 setYear() 는 0 부터 99 까지의 수를 1900년대로 읽어요. setYear(26) 은 2026년이 아니라 1926년이 되니 setFullYear() 를 써요.",
    tips: ['화면에 126년이 보이면 getYear() 를 쓴 곳이에요. getFullYear() 로 바꾸고, 1900 을 더하던 곳도 함께 지워요.', '두 자리 연도가 필요하면 String(date.getFullYear()).slice(-2) 로 잘라요.', 'new Date(26, 0, 1) 도 같은 까닭으로 1926년이에요. 연도는 네 자리로 넣어요.'],
    sig: 'date.getYear()', ret: '연도에서 1900 을 뺀 수',
    code: `const trip = new Date(2026, 11, 24);
console.log(trip.getYear());
console.log(trip.getFullYear());

const newYears = [1999, 2000, 2026].map((y) => new Date(y, 0, 1));
console.log(newYears.map((d) => d.getYear()));
console.log(\`19\${newYears[1].getYear()}년\`);

const day = new Date(2026, 11, 24);
day.setYear(26);
console.log(day.getFullYear(), new Date(26, 0, 1).getFullYear());`,
    tok: ['getYear', 'setYear'],
    see: ['date-get', 'date-set', 'date-new', 'date-to-date-string', 'string-substr'],
    kw: '겟이어 연도 126 이상한 연도 연도가 이상해요 Y2K 밀레니엄 버그 두 자리 연도 deprecated 취소선 setYear 1900 더하기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Date/getYear',
  },
  {
    id: 'date-to-temporal', name: 'date.toTemporalInstant()', ko: 'Temporal 로 넘기기', cat: 'date', lv: 3, kind: 'method', since: 2026,
    easy: '옛 Date 를 새 날짜 도구인 Temporal 로 넘겨 줘요. 오래된 코드나 라이브러리가 준 Date 를 Temporal 로 셈하고 싶을 때 써요.',
    pro: "같은 순간을 담은 Temporal.Instant 를 돌려줘요. Instant 에는 시간대가 없어서, 연월일을 꺼내려면 toZonedDateTimeISO('Asia/Seoul') 로 시간대를 붙여요. 날짜만 필요하면 이어서 toPlainDate() 를 불러요. 잘못된 날짜에 부르면 RangeError 가 나요. 거꾸로는 new Date(instant.epochMilliseconds) 로 바꾸고, 밀리초보다 작은 자리는 그때 사라져요.",
    tips: ['크롬 144, 파이어폭스 139, 사파리 27.3(2026년 12월)부터 돼요. 그 전 판에는 메서드가 없어서 부르면 TypeError 예요.', '시간대를 붙이지 않은 채 글자에서 날짜를 자르면 UTC 날짜예요. 한국의 오전 9시 전이 어제로 나와요.', '새로 쓰는 코드라면 Date 를 거치지 말고 Temporal.Now 나 Temporal.PlainDate 로 시작해요.'],
    sig: 'date.toTemporalInstant()', ret: '새 Temporal.Instant',
    code: `const start = new Date('2026-12-24T08:00:00+09:00');
const ok = 'toTemporalInstant' in start;
const instant = ok ? start.toTemporalInstant() : null;
console.log(ok ? String(instant) : '이 브라우저는 아직 지원하지 않아요.');

if (ok) {
  const seoul = instant.toZonedDateTimeISO('Asia/Seoul');
  console.log(String(seoul.toPlainDate()), seoul.hour);

  const end = seoul.add({ months: 2, days: 3 });
  console.log(String(end.toPlainDate()));

  const back = new Date(end.epochMilliseconds);
  console.log(back instanceof Date, back.toISOString());
}`,
    html: '',
    see: ['temporal-instant', 'temporal-zoned-date-time', 'temporal', 'vs-date-temporal', 'date-set-time', 'temporal-now'],
    kw: 'Date 변환 템포럴로 바꾸기 옛 날짜 새 날짜 마이그레이션 라이브러리 날짜 투템포럴인스턴트 Temporal 변환',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Date/toTemporalInstant',
  },
  // ─── 날짜를 글로 적는 설정 (Intl) ───
  {
    id: 'intl-date-style', name: 'dateStyle · timeStyle', ko: '날짜 글의 길이 고르기', cat: 'date', lv: 2, kind: 'prop', since: 2021,
    easy: '날짜와 시각을 얼마나 길게 적을지 full, long, medium, short 가운데 골라요. 칸을 하나씩 정하지 않아도 그 나라에서 흔히 쓰는 꼴이 나와요.',
    pro: "dateStyle 만 주면 날짜만, timeStyle 만 주면 시각만, 둘 다 주면 이어서 적어요. toLocaleString() 과 Intl.DateTimeFormat 에 줘요. 날짜의 full 은 요일까지, 시각의 full 은 시간대 이름까지 적어요. year, weekday, hour 처럼 칸을 하나씩 정하는 설정과는 섞을 수 없어서 TypeError 가 나요. timeZone, calendar, hour12 는 함께 줄 수 있어요.",
    tips: ["short 날짜는 브라우저마다 달라요. 크롬과 파이어폭스는 '26. 12. 24.', 사파리는 '2026. 12. 24.' 예요.", '요일을 짧게 넣고 싶으면 이 설정으로는 안 돼요. year, month, day, weekday 를 하나씩 적어요.', "full 시각은 '오후 6시 5분 0초 한국 표준시' 처럼 길어요. 화면에는 대개 short 가 알맞아요."],
    sig: 'new Intl.DateTimeFormat(locales, { dateStyle, timeStyle })', params: [['dateStyle', "'full' · 'long' · 'medium' · 'short'"], ['timeStyle', "'full' · 'long' · 'medium' · 'short'"]],
    code: `const start = new Date(2026, 11, 24, 18, 5);
const show = (options) => start.toLocaleString('ko-KR', options);

const styles = ['full', 'long', 'medium', 'short'];
console.log(styles.map((s) => show({ dateStyle: s })));
console.log(styles.map((s) => show({ timeStyle: s })));

console.log(show({ dateStyle: 'long', timeStyle: 'short' }));

try {
  show({ dateStyle: 'long', weekday: 'long' });
} catch (e) {
  console.log(e.name);
}`,
    see: ['intl-date-time-format', 'date-to-locale', 'date-to-locale-time', 'intl-date-parts', 'intl-date-range', 'make-date-format'],
    kw: '날짜 형식 고르기 짧은 날짜 긴 날짜 요일까지 날짜 스타일 full long medium short 데이트스타일 타임스타일 초 빼기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat',
  },
  {
    id: 'intl-date-parts', name: 'dtf.formatToParts()', ko: '날짜를 조각으로 나누기', cat: 'date', lv: 3, kind: 'method',
    easy: '날짜를 연, 월, 일, 요일 조각으로 나눠 배열로 줘요. 요일만 색을 바꾸거나, 조각을 골라 나만의 꼴로 다시 이을 때 써요.',
    pro: '조각은 { type, value } 객체이고, 그 언어에서 적는 차례대로 와요. type 은 year, month, day, weekday, hour, minute 같은 이름이고, 오전과 오후는 dayPeriod 예요. 사이에 낀 점과 빈칸은 literal 이에요. value 를 모두 이으면 format() 의 결과와 같아요. timeZone 을 주면 그곳의 연월일이 나와서, getFullYear() 로는 꺼낼 수 없는 다른 도시의 날짜도 숫자 글자로 얻어요.',
    tips: ["month 는 고른 꼴에 따라 '12' 로도 '12월' 로도 나와요. 숫자만 받으려면 month: '2-digit' 를 줘요.", '다 만든 글을 split 으로 자르지 않아요. 점과 빈칸의 자리는 언어와 브라우저에 따라 달라져요.', '음력처럼 다른 달력을 고르면 year 대신 relatedYear 나 yearName 이 와요.'],
    sig: 'dtf.formatToParts(date)', params: [['date', '나눌 날짜. 안 주면 지금']], ret: '{ type, value } 조각의 배열',
    code: `const dtf = new Intl.DateTimeFormat('ko-KR', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  weekday: 'short',
  timeZone: 'Asia/Seoul',
});
const partsOf = (date) => {
  const parts = dtf.formatToParts(date).filter((p) => p.type !== 'literal');
  return Object.fromEntries(parts.map((p) => [p.type, p.value]));
};

const trip = new Date('2026-12-24T10:00:00+09:00');
console.log(partsOf(trip));
const { year, month, day, weekday } = partsOf(trip);
console.log(\`\${year}-\${month}-\${day} \${weekday}요일\`);

for (const { type, value } of dtf.formatToParts(trip)) {
  console.log(type, [value]);
}`,
    see: ['intl-date-time-format', 'intl-number-parts', 'date-get', 'make-date-format', 'object-from-entries', 'intl-date-zone-name'],
    kw: '날짜 분리 요일만 색 yyyy-mm-dd 만들기 원하는 형식 날짜 커스텀 포맷 조각 포맷투파츠 특정 시간대 연월일 꺼내기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts',
  },
  {
    id: 'intl-date-range', name: 'dtf.formatRange()', ko: '기간을 한 줄로 적기', cat: 'date', lv: 3, kind: 'method', since: 2021,
    easy: "두 날짜를 '12월 24일~26일' 처럼 기간으로 이어 줘요. 같은 달은 한 번만 적고, 해가 바뀌면 연도까지 알아서 붙여요.",
    pro: "month 가 'long' 인 꼴은 시작과 끝을 견줘서 달라지는 칸만 두 번 적어요. 날짜까지만 적는 꼴에서 같은 날을 주면 하루만 나와요. month 와 day 만 골랐어도 해가 다르면 양쪽에 연도를 붙여요. 시작이 끝보다 늦어도 오류 없이 그대로 이으니, 차례는 스스로 챙겨요. 하나를 빼면 TypeError, 잘못된 날짜를 넣으면 RangeError 가 나요.",
    tips: ['물결표 앞뒤를 띄우는지는 꼴과 브라우저에 따라 달라요. 글자를 그대로 견주는 시험은 깨지기 쉬워요.', '몇 박인지는 알려 주지 않아요. 두 날짜를 빼서 따로 구해요.', "시작 쪽과 끝 쪽을 따로 꾸미려면 formatRangeToParts() 를 써요. 조각마다 source 에 'startRange', 'endRange', 'shared' 가운데 하나가 적혀요."],
    sig: 'dtf.formatRange(startDate, endDate)', params: [['startDate', '시작하는 날짜'], ['endDate', '끝나는 날짜']], ret: '기간을 적은 문자열',
    code: `const days = new Intl.DateTimeFormat('ko-KR', {
  month: 'long',
  day: 'numeric',
  timeZone: 'Asia/Seoul',
});
const range = (from, to) => days.formatRange(new Date(from), new Date(to));
console.log(range('2026-12-24', '2026-12-26'));
console.log(range('2026-12-30', '2027-01-02'));
console.log(range('2026-12-24', '2026-12-24'));

const time = new Intl.DateTimeFormat('ko-KR', {
  timeStyle: 'short',
  timeZone: 'Asia/Seoul',
});
const hours = (from, to) => time.formatRange(new Date(from), new Date(to));
console.log(hours('2026-12-24T09:00+09:00', '2026-12-24T18:30+09:00'));
console.log(hours('2026-12-24T14:00+09:00', '2026-12-24T18:30+09:00'));`,
    see: ['intl-date-time-format', 'intl-date-style', 'intl-number-parts', 'date-diff', 'make-date-list'],
    kw: '기간 표시 날짜 범위 여행 기간 물결표 ~ 부터 까지 시작일 종료일 영업 시간 표시 포맷레인지 며칠부터 며칠까지',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatRange',
  },
  {
    id: 'intl-date-calendar', name: "calendar: 'dangi'", ko: '음력으로 적기', cat: 'date', lv: 3, kind: 'prop', since: 2021,
    easy: "calendar 를 'dangi' 로 주면 양력 날짜를 음력으로 적어 줘요. 그날이 음력으로 며칠인지, 윤달인지 알아볼 때 써요.",
    pro: "dangi 는 한국 음력이에요. 윤달은 '윤6월' 처럼 적고, 해는 dateStyle 이 'long' 이면 '병오년' 처럼 이름으로 적어요. 이름과 달리 단기 4359년 같은 숫자는 나오지 않아서, 서기에 2333 을 더해 구해요. 거꾸로 음력을 양력으로 바꾸는 일은 Temporal.PlainDate.from() 에 calendar 를 줘서 해요. 태국 불기는 buddhist, 일본 연호는 japanese 로 적어요.",
    tips: ["중국 음력인 'chinese' 와는 시차 때문에 하루 다를 때가 있어요. 우리 날짜에는 dangi 를 써요.", "'lunar' 처럼 모르는 이름을 주면 오류 없이 양력으로 적어요. resolvedOptions().calendar 로 확인해요.", 'Temporal 에서 윤달은 M06L 처럼 끝에 L 이 붙어요. 보통 여섯째 달은 M06 이에요.'],
    sig: "new Intl.DateTimeFormat(locales, { calendar: 'dangi' })", params: [['calendar', "'gregory' · 'dangi' · 'chinese' · 'buddhist' · 'japanese' · 'iso8601'"]],
    code: `const lunar = { calendar: 'dangi', month: 'long', day: 'numeric' };
const day = new Date(2027, 1, 7);
console.log(day.toLocaleDateString('ko-KR', lunar));

const full = { calendar: 'dangi', dateStyle: 'long' };
console.log(day.toLocaleDateString('ko-KR', full));
console.log(new Date(2025, 7, 5).toLocaleDateString('ko-KR', full));

// 거꾸로: 음력 8월 15일은 양력으로 며칠일까요
if (typeof Temporal === 'undefined') {
  console.log('이 브라우저는 아직 Temporal 을 지원하지 않아요.');
} else {
  const lunarDay = { calendar: 'dangi', year: 2026, monthCode: 'M08', day: 15 };
  const chuseok = Temporal.PlainDate.from(lunarDay);
  console.log(chuseok.withCalendar('iso8601').toString());
}`,
    tok: ['calendar'],
    see: ['intl-date-time-format', 'temporal-plain-date', 'intl-supported-values', 'intl-date-parts', 'intl-date-style'],
    kw: '음력 변환 양력을 음력으로 음력을 양력으로 설날 날짜 추석 날짜 음력 생일 윤달 단기 단군기원 불기 간지 병오년 lunar 달력',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat',
  },
  {
    id: 'intl-date-zone-name', name: 'timeZone · timeZoneName', ko: '다른 도시의 시각', cat: 'date', lv: 2, kind: 'prop',
    easy: "timeZone 에 'Europe/Paris' 처럼 적으면 그 도시의 시각으로 보여 줘요. timeZoneName 을 함께 주면 'GMT+1' 같은 표시도 붙여요.",
    pro: "timeZone 은 'Asia/Seoul' 처럼 대륙과 도시로 된 이름이나 'UTC' 를 받아요. 2024년부터는 '+05:30' 처럼 시차로 적어도 돼요. 일광 절약 시간은 그 날짜를 보고 알아서 맞춰서, 파리는 겨울에 GMT+1, 여름에 GMT+2 예요. timeZoneName 은 'short'(GMT+9), 'long'(한국 표준시), 'longOffset'(GMT+09:00) 가운데 골라요.",
    tips: ["'KST' 나 'EST' 같은 줄임말에 기대지 않아요. 'KST' 는 RangeError 예요. 도시 이름으로 적어요.", '날짜도 함께 적어요. 서울이 24일 오전 10시일 때 뉴욕은 아직 23일 저녁이에요.', "'long' 이름은 브라우저마다 달라요. 뉴욕을 크롬은 '북미 동부 표준시', 사파리는 '미 동부 표준시' 라고 적어요."],
    sig: 'date.toLocaleString(locales, { timeZone, timeZoneName })', params: [['timeZone', "'Asia/Seoul' · 'UTC' · '+05:30'. 안 주면 보는 사람의 시간대"], ['timeZoneName', "'short' · 'long' · 'shortOffset' · 'longOffset' · 'shortGeneric' · 'longGeneric'"]],
    code: `const now = new Date('2026-12-24T10:00:00+09:00');
const timeIn = (timeZone, more) =>
  now.toLocaleString('ko-KR', { timeZone, hour: 'numeric', ...more });

const cities = ['Asia/Seoul', 'Europe/Paris', 'America/New_York'];
console.log(cities.map((zone) => timeIn(zone)));

const withDay = { month: 'long', day: 'numeric' };
console.log(cities.map((zone) => timeIn(zone, withDay)));

console.log(timeIn('Europe/Paris', { timeZoneName: 'short' }));
console.log(timeIn('Asia/Seoul', { timeZoneName: 'long' }));

try {
  timeIn('KST');
} catch (e) {
  console.log(e.name);
}`,
    see: ['intl-date-time-format', 'make-world-clock', 'date-timezone', 'msg-time-zone', 'temporal-zoned-date-time', 'intl-supported-values'],
    kw: '시간대 바꾸기 세계 시각 해외 시간 현지 시각 파리 시간 뉴욕 시간 타임존 시차 한국 시간으로 KST 서머타임 GMT+9 표시',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat',
  },
  {
    id: 'intl-relative-auto', name: "numeric: 'auto'", ko: '어제 · 내일로 적기', cat: 'date', lv: 2, kind: 'prop', since: 2020,
    easy: "'1일 전' 대신 '어제', '2일 후' 대신 '모레' 처럼 사람이 쓰는 낱말로 적어 줘요. Intl.RelativeTimeFormat 에 주는 설정이에요.",
    pro: "기본값 'always' 는 늘 숫자로 적어요. 'auto' 는 그 말에 알맞은 낱말이 있으면 낱말로, 없으면 숫자로 적어요. 한국어는 날짜에 그저께부터 모레까지 있고, 주와 달과 해에는 지난주, 다음 달, 작년처럼 앞뒤로 하나씩 있어요. 영어에는 이틀 전을 뜻하는 낱말이 없어 2 days ago 로 나와요. 1.5 같은 소수도 숫자로 적어요.",
    tips: ["0초는 '지금' 이지만 0분은 '현재 분', 0시간은 '현재 시간' 이에요. 어색하면 0 일 때만 '방금' 으로 바꿔요.", '며칠 차이인지는 시각을 뗀 날짜끼리 빼서 구해요. 어젯밤 11시는 몇 시간 전이어도 어제예요.', '낱말이 올지 숫자가 올지 몰라서 뒤에 조사를 붙이기 어려워요. 조사 없이 이어지게 글을 짜요.'],
    sig: "new Intl.RelativeTimeFormat(locales, { numeric: 'auto' })", params: [['numeric', "'always'(기본값) · 'auto'"]],
    code: `const rtf = new Intl.RelativeTimeFormat('ko', { numeric: 'auto' });
const days = [-2, -1, 0, 1, 2, 3];
console.log(days.map((n) => rtf.format(n, 'day')));

const always = new Intl.RelativeTimeFormat('ko');
console.log(days.map((n) => always.format(n, 'day')));

for (const unit of ['week', 'month', 'year']) {
  console.log([-1, 0, 1].map((n) => rtf.format(n, unit)));
}

const en = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
console.log(days.map((n) => en.format(n, 'day')));`,
    tok: ['numeric'],
    see: ['intl-relative-time-format', 'make-time-ago', 'date-diff', 'intl-date-time-format', 'intl-duration-format', 'make-same-day'],
    kw: '어제 오늘 내일 모레 그저께 지난주 다음 주 작년 내년 며칠 전 상대 날짜 1일 전 말고 어제 방금 전 뉴머릭 오토',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat/RelativeTimeFormat',
  },
] satisfies JsEntry[]

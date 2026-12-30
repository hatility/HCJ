import type { JsEntry } from '../../types'

export default [
  {
    id: 'find-phone', name: '휴대폰 번호', ko: '010 으로 시작하는 수', cat: 'find', lv: 2, kind: 'make',
    easy: '글 속에 섞인 휴대폰 번호를 찾아요. 하이픈을 넣어 적었든 붙여 적었든 다 찾고, 가운데를 가릴 때도 써요.',
    pro: '01 다음 숫자는 옛 번호까지 받으려고 0, 1, 6, 7, 8, 9 를 모두 넣었어요. 010 만 받을 거면 010 이라고 적어요. 가운데 자리는 옛 번호가 세 자리라서 {3,4} 예요. 앞뒤에 다른 숫자가 붙은 긴 수까지 막으려면 앞에 (?<!\\d), 뒤에 (?!\\d) 를 붙여요.',
    tips: [
      '칸 하나가 통째로 번호인지 볼 때는 앞에 ^, 뒤에 $ 를 붙이고 g 를 빼요.',
      '번호의 꼴만 봐요. 진짜로 쓰는 번호인지는 문자를 보내 봐야 알아요.',
    ],
    params: [['01[016-9]', '010 과 옛 번호 011, 016 ~ 019'], ['-?', '하이픈은 있어도 되고 없어도 돼요'], ['\\d{3,4}', '숫자 세 자리나 네 자리'], ['\\d{4}', '숫자 네 자리']],
    hit: ['/01[016-9]-?\\d{3,4}-?\\d{4}/g', '숙소 010-1234-5678, 안내소 064-123-4567, 가람 01098765432'],
    code: `const phone = /01[016-9]-?\\d{3,4}-?\\d{4}/g;
const memo = '숙소 010-1234-5678, 가람 01098765432';

console.log(memo.match(phone));

const hidden = memo.replace(phone, (n) => {
  return \`\${n.slice(0, 3)}-****-\${n.slice(-4)}\`;
});
console.log(hidden);`,
    see: ['find-tel', 'find-digits-only', 'make-phone-format', 'make-phone-input', 'regex-quantifiers', 'html:pattern-phone'],
    kw: '핸드폰 전화번호 정규식 정규표현식 010 하이픈 가리기 마스킹 유효성검사',
  },
  {
    id: 'find-tel', name: '지역 전화번호', ko: '02, 064 로 시작하는 수', cat: 'find', lv: 2, kind: 'make',
    easy: '가게나 안내소처럼 지역 번호로 시작하는 전화번호를 찾아요. 휴대폰 번호는 빼고, 인터넷 전화 070 은 넣었어요.',
    pro: '지역 번호는 서울만 02 로 두 자리이고, 나머지는 031 에서 064 까지 세 자리예요. 끝자리를 [1-3] 처럼 정해 적어서 034, 065 같은 없는 번호는 걸러요. \\b 는 앞뒤에 다른 숫자나 영어가 붙지 않은 자리예요. 이것이 없으면 01021234567 의 뒤쪽을 서울 번호로 잘못 잡아요. 인터넷 전화를 빼려면 묶음 끝의 |70 을 지워요.',
    tips: [
      '02)123-4567 처럼 괄호나 빈칸으로 끊은 번호는 놓쳐요. -? 두 곳을 [-) ] 로 바꾸고 뒤에 * 를 붙이면 찾아요.',
      '15, 16, 18 로 시작하는 여덟 자리 대표 번호와 080, 050 번호는 찾지 않아요.',
    ],
    params: [['\\b0', '번호를 여는 0. 바로 앞에 다른 숫자가 없어야 해요'], ['(?:2|3[1-3]|4[1-4]|5[1-5]|6[1-4]|70)', '서울 2, 수도권과 강원 31~33, 충청 41~44, 경상 51~55, 전라와 제주 61~64, 인터넷 전화 70'], ['-?', '하이픈은 있어도 되고 없어도 돼요'], ['\\d{3,4}', '숫자 세 자리나 네 자리'], ['\\d{4}\\b', '숫자 네 자리. 뒤에 숫자가 더 붙으면 안 돼요']],
    hit: ['/\\b0(?:2|3[1-3]|4[1-4]|5[1-5]|6[1-4]|70)-?\\d{3,4}-?\\d{4}\\b/g', '서울 02-123-4567\n제주 0641234567\n가람 010-1234-5678'],
    code: `const tel = /\\b0(?:2|3[1-3]|4[1-4]|5[1-5]|6[1-4]|70)-?\\d{3,4}-?\\d{4}\\b/g;
const memo = '안내소 02-123-4567, 숙소 064-123-4567, 가람 010-1234-5678';

console.log(memo.match(tel));

const AREA = { '02': '서울', '051': '부산', '064': '제주' };
const marked = memo.replace(tel, (number) => {
  const [code] = number.split('-');
  return \`\${number}(\${AREA[code] ?? '다른 곳'})\`;
});
console.log(marked);`,
    see: ['find-phone', 'find-digits-only', 'make-phone-format', 'regex-word-boundary', 'regex-or', 'html:input-tel'],
    kw: '집전화 유선전화 가게번호 지역번호 국번 070 인터넷전화 전화번호 정규식 유효성검사',
  },
  {
    id: 'find-email', name: '이메일 주소', ko: '@ 가 든 메일 주소', cat: 'find', lv: 2, kind: 'make',
    easy: '글 속에 섞인 메일 주소를 찾아요. 뒤에 마침표나 우리말이 바로 붙어 있어도 주소만 떼어 내요.',
    pro: '표준에서 @ 앞은 64자까지라 {1,64} 로 적었어요. 끝을 정해 두면 @ 가 없는 긴 글에서도 느려지지 않아요. 맨 끝은 영어 두 글자 이상이어야 해서 a@b 나 문장 끝의 마침표는 빠져요. 칸 하나를 검사할 때는 <input type="email"> 이 먼저예요. 정규식은 긴 글에서 주소를 모을 때 써요.',
    tips: [
      '이름에 작은따옴표나 느낌표가 들면 그 뒤부터만 잡혀요. 드물지만 표준에 맞는 주소예요.',
      '주소의 꼴만 봐요. 진짜로 받는 주소인지는 확인 메일을 보내 봐야 알아요.',
    ],
    params: [['[\\w.+-]{1,64}', '@ 앞의 이름. 영어, 숫자, 밑줄, 점, 더하기, 하이픈이 64자까지'], ['@', '골뱅이 하나'], ['(?:[\\w-]+\\.)+', '‘이름과 점’ 이 하나 이상. mail.example.com 에서는 두 번 되풀이돼요'], ['[a-z]{2,}', '맨 끝의 com, kr 처럼 영어 두 글자 이상'], ['gi', 'g 는 모두 찾기, i 는 대문자와 소문자를 같게 보기']],
    hit: ['/[\\w.+-]{1,64}@(?:[\\w-]+\\.)+[a-z]{2,}/gi', '숙소 bom@example.com으로\n버스 bus+1@mail.example.com\n@가람, a@b'],
    code: `const email = /[\\w.+-]{1,64}@(?:[\\w-]+\\.)+[a-z]{2,}/gi;
const mail = \`숙소: Bom@Example.com으로 답장해 주세요.
버스: jeju.trip@mail.example.com, 숙소: bom@example.com\`;

console.log(mail.match(email));

const people = new Set(mail.toLowerCase().match(email));
console.log([...people].join('; '));`,
    see: ['html:input-email', 'make-mask-email', 'find-url', 'find-mention', 'make-unique', 'regex-ignore-case'],
    kw: '메일 이메일정규식 email 골뱅이 메일주소찾기 이메일추출 뽑기 유효성검사 정규표현식',
  },
  {
    id: 'find-url', name: '웹 주소', ko: 'http 로 시작하는 주소', cat: 'find', lv: 2, kind: 'make',
    easy: '글 속의 웹 주소를 찾아요. 뒤에 붙은 마침표, 닫는 괄호, 우리말 조사는 빼고 주소만 떼어 내요.',
    pro: '마지막 글자를 따로 적은 것이 핵심이에요. 주소 안에는 점과 쉼표가 들 수 있지만 맨 끝에는 잘 오지 않아요. 그래서 끝 글자에서만 문장 부호를 빼면 문장의 마침표가 딸려 오지 않아요. 칸 하나에 적은 것이 주소로 읽히는지는 URL.canParse() 가 정확하지만, 앞이 http 인지는 따로 봐요.',
    tips: [
      '주소에 한글이 그대로 들어 있으면 그 앞에서 끊겨요. 가-힣 을 두 곳에서 지우면 잡히지만, 붙여 쓴 조사도 딸려 와요.',
      'https:// 없이 적은 www.example.com 은 놓치고, ) 로 끝나는 주소는 그 괄호를 잃어요.',
      '찾은 것을 링크로 바꿀 때 innerHTML 에 이어 붙이지 않아요. a 요소를 만들어 href 에 넣어요.',
    ],
    params: [['https?', 'http 나 https'], [':\\/\\/', ':// 예요. 정규식 안의 빗금은 앞에 역슬래시를 붙여요'], ['[^\\s"\'<>가-힣]*', '빈칸, 따옴표, 꺾쇠, 한글이 나오기 전까지'], ['[^\\s"\'<>가-힣.,:!?;)]', '마지막 글자. 문장 부호와 닫는 괄호도 안 돼요']],
    hit: ['/https?:\\/\\/[^\\s"\'<>가-힣]*[^\\s"\'<>가-힣.,:!?;)]/g', 'https://example.com/map를 봐요.\n숙소 (http://example.org),\nexample.net'],
    code: `const url = /https?:\\/\\/[^\\s"'<>가-힣]*[^\\s"'<>가-힣.,:!?;)]/g;
const note = \`지도는 https://example.com/map?q=jeju를 봐요.
숙소는 (http://example.org/room/12)예요.\`;

console.log(note.match(url));

const short = note.replace(url, (link) => {
  return \`[\${new URL(link).hostname}]\`;
});
console.log(short);`,
    see: ['find-domain', 'find-query', 'url-can-parse', 'url', 'html:a', 'find-markdown-link'],
    kw: '링크 url 주소 https 사이트주소 링크찾기 자동링크 정규식 유효성검사 추출 url찾기',
  },
  {
    id: 'find-domain', name: '사이트 이름', ko: '주소에서 도메인만', cat: 'find', lv: 2, kind: 'make', since: 2023,
    easy: '웹 주소에서 https:// 와 뒤의 경로를 떼고 사이트 이름만 뽑아요. 기록에 쌓인 주소를 사이트마다 셀 때 써요.',
    pro: '(?<=…) 는 뒤 보기예요. 앞에 https:// 가 있는지 보기만 하고 결과에는 넣지 않아요. 이름에 쓰는 글자는 영어, 숫자, 점, 하이픈이라서 빗금, 쌍점, 물음표를 만나면 저절로 멈춰요. 주소 하나만 볼 때는 new URL(주소).hostname 이 정확해요. 정규식은 글에 여럿이 섞여 있을 때 써요.',
    tips: [
      "속이는 주소에 약해요. 'https://example.com@evil.example' 은 evil.example 로 가는데 example.com 으로 잡혀요. 믿을 곳인지는 URL 로 봐요.",
      '뒤 보기는 사파리 16.4(2023년)부터 돼요. 옛 브라우저까지 챙기려면 /https?:\\/\\/([\\w.-]+)/ 로 찾고 첫째 묶음을 꺼내요.',
    ],
    params: [['(?<=https?:\\/\\/)', '바로 앞에 http:// 나 https:// 가 있는 자리. 결과에는 안 들어가요'], ['[\\w.-]', '이름에 쓰는 영어, 숫자, 밑줄, 점, 하이픈'], ['+', '그런 글자가 이어지는 만큼']],
    hit: ['/(?<=https?:\\/\\/)[\\w.-]+/g', 'https://map.example.com/sea\nhttp://example.org:8080/\nexample.net'],
    code: `const domain = /(?<=https?:\\/\\/)[\\w.-]+/g;
const log = \`https://map.example.com/jeju
https://example.org/room?day=2
https://map.example.com/busan\`;

const count = {};
for (const site of log.match(domain)) {
  count[site] = (count[site] ?? 0) + 1;
}
console.log(count);

const link = 'https://example.com@evil.example/login';
console.log(link.match(domain)[0], new URL(link).hostname);`,
    see: ['url', 'find-url', 'find-query', 'regex-lookbehind', 'make-count-by', 'html:idea-url-parts'],
    kw: '도메인 domain 호스트 host hostname 사이트주소 주소자르기 url 정규식 추출',
  },
  {
    id: 'find-query', name: '주소의 ? 뒤 값', ko: '이름=값 짝', cat: 'find', lv: 2, kind: 'make',
    easy: '주소의 ? 뒤에 & 로 이어 적은 이름과 값을 하나씩 뽑아요. 묶음이 둘이라 이름과 값을 따로 꺼낼 수 있어요.',
    pro: '주소 하나를 읽을 때는 URLSearchParams 가 먼저예요. %EC 처럼 바뀐 글자를 풀어 주고, 같은 이름이 여럿이어도 다뤄요. 정규식은 기록이나 글에 섞인 주소에서 뽑을 때 써요. 이때 값은 바뀐 글자 그대로라서 decodeURIComponent() 로 풀어요.',
    tips: [
      '+ 로 적힌 빈칸은 decodeURIComponent() 가 그대로 둬요. URLSearchParams 는 빈칸으로 풀어 줘요.',
      "'?open' 처럼 = 가 없는 이름은 놓쳐요.",
    ],
    params: [['[?&]', '짝을 여는 ? 나 & 하나'], ['([^?=&#\\s]+)', '첫째 묶음, 이름. = 가 나오기 전까지'], ['=', '이름과 값 사이'], ['([^&#\\s]*)', '둘째 묶음, 값. &, #, 빈칸이 나오기 전까지이고 비어 있어도 돼요']],
    hit: ['/[?&]([^?=&#\\s]+)=([^&#\\s]*)/g', '/trip?city=jeju&day=2#map\n/trip#city=busan'],
    code: `const pair = /[?&]([^?=&#\\s]+)=([^&#\\s]*)/g;
const link = 'https://example.com/trip?city=%EC%A0%9C%EC%A3%BC&day=2#map';

for (const [, name, value] of link.matchAll(pair)) {
  console.log(name, value, decodeURIComponent(value));
}

const query = new URL(link).searchParams;
console.log(query.get('city'), query.get('day'));`,
    see: ['url-search-params', 'url', 'make-parse-query', 'string-match-all', 'regex-groups', 'find-url'],
    kw: '쿼리스트링 querystring 파라미터 파라미터추출 물음표뒤 주소값 get값 url파싱 정규식',
  },
  {
    id: 'find-date', name: '숫자로 적은 날짜', ko: '2026-12-24 꼴', cat: 'find', lv: 2, kind: 'make',
    easy: '하이픈으로 끊은 날짜를 찾아요. 해, 달, 날이 따로 묶여 있어서 꼴을 바꾸기 좋아요. 13월이나 32일은 걸러요.',
    pro: '달은 01 에서 12, 날은 01 에서 31 까지만 맞아요. 끝에 \\b 대신 (?!\\d) 를 써서 2026-12-24T09:30 처럼 글자가 붙은 것도 찾아요. 빗금이나 점으로 끊은 날짜까지 받으려면 하이픈 두 곳을 [-/.] 로 바꿔요. 묶음에 이름을 붙이면 (?<year>\\d{4}) 처럼 적고 groups.year 로 꺼내요.',
    tips: [
      '2026-02-30 도 통과해요. 진짜 있는 날인지는 Date 로 만든 뒤 달과 날이 그대로인지 봐요.',
      '2026-1-5 처럼 한 자리로 적은 날짜는 놓쳐요. 달과 날의 맨 앞 0 뒤에 ? 를 붙이면 찾아요.',
    ],
    params: [['\\b(\\d{4})', '첫째 묶음, 해 네 자리. 앞에 숫자가 더 없어야 해요'], ['-', '하이픈'], ['(0[1-9]|1[0-2])', '둘째 묶음, 달. 01~09 나 10~12'], ['(0[1-9]|[12]\\d|3[01])', '셋째 묶음, 날. 01~09, 10~29, 30~31'], ['(?!\\d)', '뒤에 숫자가 더 오면 안 돼요']],
    hit: ['/\\b(\\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])(?!\\d)/g', '출발 2026-12-24\n도착 2027-01-03\n2026-13-99, 2026.12.25'],
    code: `const date = /\\b(\\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])(?!\\d)/g;
const plan = '출발 2026-12-24, 도착 2027-01-03, 예약 번호 2026-13-99';

console.log(plan.match(date));

const korean = plan.replace(date, (all, year, month, day) => {
  return \`\${year}년 \${Number(month)}월 \${Number(day)}일\`;
});
console.log(korean);`,
    see: ['find-date-korean', 'find-time', 'date-parse', 'make-date-format', 'regex-groups', 'html:input-date'],
    kw: '날짜정규식 yyyy-mm-dd 날짜찾기 년월일 연월일 생년월일 date 날짜형식 날짜추출 유효성검사',
  },
  {
    id: 'find-date-korean', name: '한글로 적은 날짜', ko: '2026년 12월 24일 꼴', cat: 'find', lv: 2, kind: 'make',
    easy: '2026년 12월 24일처럼 우리말로 적은 날짜를 찾아요. 해를 빼고 12월 24일이라고만 적은 것도 찾아요.',
    pro: '해를 적는 앞부분은 (?: ) 로 묶고 ? 를 붙여서 있어도 되고 없어도 돼요. 해가 없으면 첫째 묶음은 undefined 예요. 그래서 바꾸는 함수의 매개변수에 처음 값을 적어 두면 그 해로 채워져요. \\s* 덕분에 12월24일처럼 붙여 쓴 것도 맞아요.',
    tips: [
      '26년 12월 24일처럼 해를 두 자리로 적으면 12월 24일만 잡혀요.',
      '13월 45일도 통과해요. 숫자가 맞는지는 꺼낸 다음에 따로 봐요.',
    ],
    params: [['(?:(\\d{4})년\\s*)?', '해 네 자리와 ‘년’. 통째로 없어도 돼요'], ['(\\d{1,2})월', '달 한두 자리와 ‘월’'], ['\\s*', '빈칸은 없어도 되고 여럿이어도 돼요'], ['(\\d{1,2})일', '날 한두 자리와 ‘일’']],
    hit: ['/(?:(\\d{4})년\\s*)?(\\d{1,2})월\\s*(\\d{1,2})일/g', '출발은 2026년 12월 24일, 도착은 1월 3일이에요. 3개월 만이고 12월은 추워요.'],
    code: `const date = /(?:(\\d{4})년\\s*)?(\\d{1,2})월\\s*(\\d{1,2})일/g;
const plan = '출발은 2026년 12월 24일, 도착은 1월 3일이에요.';

console.log(plan.match(date));

const iso = plan.replace(date, (all, year = '2027', month, day) => {
  return \`\${year}-\${month.padStart(2, '0')}-\${day.padStart(2, '0')}\`;
});
console.log(iso);`,
    see: ['find-date', 'string-pad-start', 'regex-replace-fn', 'regex-non-capturing', 'default-parameters', 'make-date-format'],
    kw: '한국어날짜 한글날짜 년월일 연월일 몇월며칠 날짜찾기 날짜변환 정규식',
  },
  {
    id: 'find-time', name: '시각', ko: '09:30 이나 18:05 꼴', cat: 'find', lv: 2, kind: 'make',
    easy: '09:30 처럼 쌍점으로 적은 시각을 찾아요. 24시간 꼴이고, 9:05 처럼 앞의 0 을 뺀 것도 찾아요.',
    pro: "시는 0 에서 23, 분은 00 에서 59 까지만 맞아서 25:70 이나 3:1 같은 것은 걸러요. 두 자리로 맞춘 시각은 글자끼리 견줘도 차례가 맞아요. 그래서 padStart(5, '0') 로 채우면 Date 없이도 어느 쪽이 먼저인지 알 수 있어요.",
    tips: [
      '2026-12-24T09:30 처럼 영어에 붙은 시각은 \\b 때문에 놓쳐요. 맨 앞의 \\b 를 (?<!\\d) 로 바꾸면 찾아요.',
      '‘오후 3시 30분’ 과 24:00 은 찾지 못해요. 12:30:45 에서는 초를 빼고 12:30 만 잡아요.',
    ],
    params: [['\\b', '앞뒤에 다른 숫자나 영어가 붙지 않은 자리'], ['(?:[01]?\\d|2[0-3])', '시. 0~19 나 20~23'], [':', '쌍점'], ['[0-5]\\d', '분. 00~59']],
    hit: ['/\\b(?:[01]?\\d|2[0-3]):[0-5]\\d\\b/g', '첫차 6:10, 점심 12:30, 막차 22:40 (축구는 3:1, 잘못 적은 25:70)'],
    code: `const time = /\\b(?:[01]?\\d|2[0-3]):[0-5]\\d\\b/g;
const bus = '제주 버스: 6:10, 9:05, 12:30, 18:05, 22:40';
const times = bus.match(time).map((t) => t.padStart(5, '0'));

console.log(times);

const now = '10:00';
console.log('다음 차:', times.find((t) => t > now));
console.log('막차:', times.at(-1));`,
    see: ['find-date', 'html:input-time', 'string-pad-start', 'make-ampm', 'make-overlap', 'regex-word-boundary', 'find-flight'],
    kw: '시간정규식 시분 hh:mm 24시간 시계 시간찾기 시간형식 시간추출 유효성검사',
  },
  {
    id: 'find-zip', name: '우편번호', ko: '숫자 다섯 자리', cat: 'find', lv: 2, kind: 'make',
    easy: '주소에 섞인 다섯 자리 우편번호를 찾아요. 앞 두 자리가 01 에서 63 까지인 것만 골라서, 아무 다섯 자리나 잡지는 않아요.',
    pro: '우편번호는 2015년 8월부터 다섯 자리예요. 앞 두 자리는 시와 도를 나눈 번호라서 서울은 01 부터이고 제주는 63 이에요. \\b 가 있어서 631000 처럼 더 긴 수의 앞부분은 잡지 않아요. 입력 칸 하나를 볼 때는 /^\\d{5}$/ 로 넉넉해요.',
    tips: [
      '12000원이나 예약 번호 20261 처럼 다섯 자리인 다른 수도 잡혀요. 주소가 적힌 글에서만 써요.',
      '숫자로 바꾸지 말고 글자로 담아요. Number() 를 거치면 03100 이 3100 이 돼요.',
    ],
    params: [['\\b', '앞뒤에 다른 숫자나 영어가 붙지 않은 자리'], ['(?:0[1-9]|[1-5]\\d|6[0-3])', '앞 두 자리. 01~09, 10~59, 60~63'], ['\\d{3}', '나머지 세 자리'], ['g', '글 전체에서 모두']],
    hit: ['/\\b(?:0[1-9]|[1-5]\\d|6[0-3])\\d{3}\\b/g', '제주 63100, 서울 (03100), 옛 번호 690-100, 방 번호 99000'],
    code: `const zip = /\\b(?:0[1-9]|[1-5]\\d|6[0-3])\\d{3}\\b/g;
const addresses = [
  '제주시 맑음로 12 (63100)',
  '서울 흐림로 3, 03100',
  '부산 눈비로 7',
];

for (const address of addresses) {
  console.log(address.match(zip)?.[0] ?? '우편번호 없음');
}

console.log(Number('03100'), String(3100).padStart(5, '0'));`,
    see: ['html:pattern-zip', 'html:auto-postal-code', 'find-digits-only', 'regex-or', 'string-match', 'string-pad-start', 'find-car-number'],
    kw: '우편번호정규식 zipcode postcode 새우편번호 다섯자리 5자리 주소 유효성검사',
  },
  {
    id: 'find-money', name: '금액', ko: '숫자 뒤에 원이 붙은 말', cat: 'find', lv: 2, kind: 'make',
    easy: '12,000원처럼 숫자 뒤에 ‘원’ 이 붙은 말을 찾아요. 쉼표를 찍었든 안 찍었든 잡고, 시각이나 개수는 건너뛰어요.',
    pro: '세 자리마다 쉼표를 찍은 수와 그냥 숫자를 | 로 나눠 적었어요. 그래서 쉼표를 잘못 찍은 1,2000원은 뒤의 2000원만 잡혀요. 셈을 하려면 쉼표와 ‘원’ 을 지우고 Number() 로 바꿔요. 쉼표가 남아 있으면 NaN 이 돼요.',
    tips: [
      '‘빛의 3원색’ 처럼 원으로 시작하는 다른 낱말도 잡혀요.',
      '3만 원, 5천 원처럼 우리말 단위가 끼면 놓쳐요. 단위까지 잡게 고치더라도 셈할 때 만과 천을 곱해 줘야 해요.',
    ],
    params: [['\\b', '숫자가 시작하는 자리'], ['(?:\\d{1,3}(?:,\\d{3})+|\\d+)', '세 자리마다 쉼표를 찍은 수, 아니면 쉼표 없는 숫자'], ['\\s?원', '‘원’. 앞에 빈칸이 하나 있어도 돼요'], ['g', '글 전체에서 모두']],
    hit: ['/\\b(?:\\d{1,3}(?:,\\d{3})+|\\d+)\\s?원/g', '버스 1,500원, 숙소 120000 원, 3시 출발, 입장료 100달러'],
    code: `const price = /\\b(?:\\d{1,3}(?:,\\d{3})+|\\d+)\\s?원/g;
const memo = '버스 1,500원, 숙소 120000원, 3시에 입장료 4,500원';

const found = memo.match(price) ?? [];
console.log(found);

const numbers = found.map((text) => Number(text.replace(/\\D/g, '')));
const total = numbers.reduce((sum, n) => sum + n, 0);
console.log(numbers, \`\${total.toLocaleString('ko-KR')}원\`);`,
    see: ['find-comma', 'find-digits-only', 'make-won', 'array-reduce', 'to-locale-string', 'why-parseint-comma'],
    kw: '가격 돈 원화 가격추출 금액합계 가계부 경비 콤마 정규식',
  },
  {
    id: 'find-number', name: '글 속의 숫자', ko: '소수와 빼기까지', cat: 'find', lv: 2, kind: 'make', since: 2023,
    easy: '글에 섞인 숫자를 모두 찾아요. 소수점과 앞에 붙은 빼기까지 한 덩어리로 잡고, 10-20 의 하이픈은 빼기로 보지 않아요.',
    pro: '빼기 앞에 숫자가 있으면 (?<!\\d) 가 막아요. 그래서 10-20 은 10 과 20 으로, 2026-12-24 는 2026, 12, 24 로 나뉘어요. 소수점 뒤에 숫자가 없으면 점은 빼고 잡아서 문장 끝의 ‘18.’ 도 18 이 돼요. 찾은 것은 문자열이니 Number 로 바꿔서 셈해요.',
    tips: [
      "1,250 은 1 과 250 으로 나뉘어요. 쉼표가 든 글이면 replaceAll(',', '') 로 먼저 지워요.",
      'A-12 같은 번호는 -12 로 나와요. 빼기가 없는 글이면 -? 를 지워요.',
      '뒤 보기 (?<! ) 는 사파리 16.4(2023년)부터 돼요.',
    ],
    params: [['(?<!\\d)', '바로 앞에 숫자가 없는 자리'], ['-?', '빼기 기호는 있어도 되고 없어도 돼요'], ['\\d+', '숫자 하나 이상'], ['(?:\\.\\d+)?', '소수점과 그 뒤의 숫자. 통째로 없어도 돼요']],
    hit: ['/(?<!\\d)-?\\d+(?:\\.\\d+)?/g', '서울 -3.5도, 제주 8도\n10-20분 늦음, 비 없음'],
    code: `const number = /(?<!\\d)-?\\d+(?:\\.\\d+)?/g;
const report = '서울 -3.5도, 강릉 2도, 제주 8.2도';

const temps = report.match(number).map(Number);
console.log(temps, '가장 낮은 기온:', Math.min(...temps));

console.log('비는 10-20분 뒤에'.match(number));
console.log('버스 1,250원'.match(number));`,
    see: ['find-digits-only', 'find-temperature', 'number-convert', 'parse-float', 'regex-lookbehind', 'math-min'],
    kw: '숫자추출 숫자뽑기 숫자찾기 음수 마이너스 소수 실수 정수 정규식',
  },
  {
    id: 'find-comma', name: '천 단위 쉼표', ko: '세 자리마다 찍기', cat: 'find', lv: 2, kind: 'make',
    easy: '긴 숫자에 세 자리마다 쉼표를 찍어요. 칠해진 숫자의 바로 뒤가 쉼표가 들어갈 자리예요.',
    pro: "뒤에 남은 숫자가 세 개, 여섯 개처럼 셋씩 떨어지는 숫자를 찾아요. (?= ) 는 뒤를 보기만 해서 숫자는 하나만 잡혀요. 바꿀 글의 $& 는 찾은 글자예요. 그래서 '$&,' 는 그 숫자 뒤에 쉼표를 붙이라는 뜻이에요. 숫자만 있으면 흔히 쓰는 /\\B(?=(\\d{3})+(?!\\d))/g 도 같은 일을 해요.",
    tips: [
      "숫자 하나를 보여 줄 때는 toLocaleString('ko-KR') 이 먼저예요. 정규식은 글 속의 금액을 한꺼번에 바꿀 때 써요.",
      '2026년은 2,026년으로, 0.12345 는 0.12,345 로 바뀌어요. 금액만 바꾸려면 (?!\\d) 를 지우고 그 자리에 ‘원’ 을 적어요.',
    ],
    params: [['\\d', '숫자 하나. 이 뒤에 쉼표가 들어가요'], ['(?=…)', '뒤가 이런 꼴인지 보기만 하고 잡지는 않아요'], ['(?:\\d{3})+', '숫자 세 개씩 한 번 이상'], ['(?!\\d)', '그다음에는 숫자가 더 없어야 해요']],
    hit: ['/\\d(?=(?:\\d{3})+(?!\\d))/g', '숙소 1250000원, 버스 1500원, 간식 800원'],
    code: `const comma = /\\d(?=(?:\\d{3})+(?!\\d))/g;
const bill = '숙소 1250000원, 버스 1500원, 간식 800원';

console.log(bill.replace(comma, '$&,'));

const price = 1250000;
console.log(price.toLocaleString('ko-KR'));

console.log('2026년 숙소 1250000원'.replace(comma, '$&,'));`,
    see: ['to-locale-string', 'find-money', 'make-won', 'regex-lookahead', 'regex-dollar', 'make-money-input'],
    kw: '콤마 콤마찍기 천단위 천단위콤마 세자리 숫자쉼표 금액표시 comma 정규식',
  },
  {
    id: 'find-digits-only', name: '숫자만 남기기', ko: '숫자 아닌 글자 지우기', cat: 'find', lv: 2, kind: 'make',
    easy: '숫자가 아닌 글자를 찾아 지워서 숫자만 남겨요. 사람마다 다르게 적은 전화번호를 같은 꼴로 맞출 때 써요.',
    pro: '\\D 는 \\d 의 반대라서 0~9 가 아닌 모든 글자예요. + 를 붙이면 이어진 글자를 한 번에 잡아요. 지우고 남은 것은 문자열이에요. 전화번호와 우편번호는 맨 앞의 0 이 사라지지 않게 문자열 그대로 담아요.',
    tips: [
      '빼기와 소수점도 지워서 -3.5도는 35 가 돼요. 기온이나 무게라면 /[^\\d.-]/g 를 써요.',
      "폭이 넓은 전각 숫자 １２３ 도 지워져요. normalize('NFKC') 를 먼저 거치면 보통 숫자가 돼요.",
    ],
    params: [['\\D', '0~9 가 아닌 글자 하나'], ['+', '그런 글자가 이어지는 만큼 한 번에'], ['g', '글 전체에서 모두']],
    hit: ['/\\D+/g', '010-1234-5678, 약 1,250원'],
    code: `const notDigit = /\\D+/g;
const digits = (text) => text.replace(notDigit, '');

console.log(digits('010-1234-5678'));
console.log(digits('010-1234-5678') === digits('010 1234 5678'));
console.log(Number(digits('1,250원')) + 500);

console.log(digits('-3.5도'), '-3.5도'.replace(/[^\\d.-]/g, ''));`,
    see: ['find-number', 'string-replace', 'regex-digit', 'make-phone-format', 'find-card-number', 'why-parseint-comma'],
    kw: '숫자만 숫자추출 하이픈제거 문자제거 특수문자제거 콤마제거 replace 정규식',
  },
  {
    id: 'find-temperature', name: '기온', ko: '23.5도, -3°C 꼴', cat: 'find', lv: 2, kind: 'make', since: 2023,
    easy: '글에서 기온만 찾아요. 23.5도, -3°C, 영하 5도처럼 적는 법이 달라도 다 잡고, 습도 60% 는 건너뛰어요.',
    pro: '첫째 묶음은 영하 표시이고 둘째 묶음은 숫자예요. 첫째가 있으면 -1 을 곱해서, 적는 법이 달라도 같은 숫자로 맞춰요. °C 는 두 글자이고 ℃ 는 한 글자라서 따로 적었어요. 맨 앞의 (?<!\\d) 는 10-20도의 하이픈을 빼기로 보지 않게 해요.',
    tips: [
      '‘북위 33도’ 나 ‘90도 돌리기’ 같은 각도도 잡혀요. 날씨 글에서만 써요.',
      '뒤 보기 (?<! ) 는 사파리 16.4(2023년)부터 돼요.',
    ],
    params: [['(?<!\\d)', '바로 앞에 숫자가 없는 자리'], ['(영하\\s?|-)?', '첫째 묶음, ‘영하’ 나 빼기 기호. 없어도 돼요'], ['(\\d+(?:\\.\\d+)?)', '둘째 묶음, 숫자. 소수도 돼요'], ['\\s?(?:도|°C|℃)', '단위. 앞에 빈칸이 하나 있어도 돼요']],
    hit: ['/(?<!\\d)(영하\\s?|-)?(\\d+(?:\\.\\d+)?)\\s?(?:도|°C|℃)/g', '제주도 23.5도, 서울 -3°C, 강릉 영하 5도, 습도 60%'],
    code: `const temp = /(?<!\\d)(영하\\s?|-)?(\\d+(?:\\.\\d+)?)\\s?(?:도|°C|℃)/g;
const news = '서울 -3°C, 강릉 영하 5도, 제주 8.5 ℃, 습도 60%';

for (const [text, below, number] of news.matchAll(temp)) {
  const value = Number(number) * (below ? -1 : 1);
  console.log(text, value);
}`,
    see: ['find-number', 'make-celsius', 'html:char-deg', 'string-match-all', 'regex-lookbehind', 'make-weather'],
    kw: '온도 섭씨 도 날씨 영하 온도찾기 온도추출 celsius 정규식',
  },
  {
    id: 'find-korean', name: '한글 낱말', ko: '가부터 힣까지', cat: 'find', lv: 2, kind: 'make',
    easy: '영어와 숫자가 섞인 글에서 한글로 된 낱말만 찾아요. 한글이 들었는지 보거나 한글만 뽑을 때 써요.',
    pro: '가부터 힣까지는 유니코드에 차례로 놓인 완성된 글자 11,172개예요. ㅋ, ㅠ 같은 낱자는 여기에 들지 않아요. 낱자까지 잡으려면 /\\p{Script=Hangul}+/gu 를 써요. 띄어쓴 말을 한 덩어리로 이어 잡으려면 힣 뒤에 빈칸을 하나 더해요.',
    tips: [
      '‘제주에서’ 처럼 조사가 붙은 채로 나와요. 조사만 떼는 일은 정규식으로 어려워요.',
      '맥에서 온 파일 이름은 자음과 모음이 풀린 채라 안 잡힐 때가 많아요. normalize() 를 먼저 거쳐요.',
    ],
    params: [['[가-힣]', '가에서 힣 사이의 글자 하나'], ['+', '이어지는 만큼 한 낱말로'], ['g', '글 전체에서 모두']],
    hit: ['/[가-힣]+/g', '제주 Jeju 18도 ㅋㅋ 바다 좋아요!'],
    code: `const korean = /[가-힣]+/g;
const sign = '제주 Jeju 공항 Airport, 3번 출구 ㅎㅎ';

console.log(sign.match(korean));
console.log(sign.match(korean).join(' '));

const fileName = '제주.jpg'.normalize('NFD');
console.log(fileName.match(korean), fileName.normalize().match(korean));`,
    see: ['find-korean-only', 'find-jamo', 'find-english', 'regex-unicode', 'string-normalize', 'html:pattern-korean'],
    kw: '한글정규식 한글만 한글추출 한글찾기 한국어 hangul korean 가-힣 한글포함 정규표현식',
  },
  {
    id: 'find-korean-only', name: '한글만 있는지', ko: '이름 칸 검사', cat: 'find', lv: 2, kind: 'make',
    easy: '글이 처음부터 끝까지 한글인지 봐요. 이름 칸에 영어나 숫자, 빈칸이 섞였는지 가려낼 때 써요.',
    pro: '^ 와 $ 로 처음과 끝을 정해 두면 한 글자만 달라도 맞지 않아요. 여기서는 여러 줄에서 한글뿐인 줄을 고르려고 g 와 m 을 붙였어요. 칸 하나를 볼 때는 둘 다 빼고 test() 를 써요. 글자 수까지 정하려면 + 자리에 {2,5} 처럼 적어요.',
    tips: [
      '뒤에 빈칸 하나만 딸려 와도 안 맞아요. trim() 으로 다듬고 나서 봐요.',
      '적는 도중에는 ㅎ 같은 낱자가 들어 있어서 잠깐 틀렸다고 나와요. 칸을 떠날 때 검사해요.',
      '영어 이름이나 빈칸이 든 이름은 걸러져요. 진짜 이름을 받는 칸이라면 막지 않는 편이 나아요.',
    ],
    params: [['^', '줄의 처음. m 이 없으면 글의 처음이에요'], ['[가-힣]+', '한글이 한 글자 이상'], ['$', '줄의 끝. m 이 없으면 글의 끝이에요'], ['gm', 'g 는 모두 찾기, m 은 줄마다 처음과 끝을 보기']],
    hit: ['/^[가-힣]+$/gm', '하늘\n여름2\nGaram\n나래'],
    code: `const koreanLine = /^[가-힣]+$/gm;
const names = \`하늘
여름2
Garam
나래\`;

console.log(names.match(koreanLine));

const isKorean = (text) => /^[가-힣]+$/.test(text.trim());
console.log(isKorean('가람 '), isKorean('가람2'), isKorean('하느ㄹ'));`,
    see: ['find-korean', 'html:pattern-korean', 'regex-start-end', 'regex-multiline', 'regex-test', 'why-regex-global'],
    kw: '한글만 한글검사 이름검사 이름유효성 한글입력 한글체크 test 정규식 유효성검사',
  },
  {
    id: 'find-jamo', name: '낱자만 친 글자', ko: 'ㅋㅋ, ㅠㅠ 찾기', cat: 'find', lv: 2, kind: 'make',
    easy: 'ㅋㅋ, ㅠㅠ 처럼 자음이나 모음만 따로 친 글자를 찾아요. 후기를 다듬거나 이름 칸에 잘못 든 낱자를 알려 줄 때 써요.',
    pro: 'ㄱ-ㅎ 은 자음 30개, ㅏ-ㅣ 는 모음 21개예요. ㄳ, ㅄ 같은 겹자음도 들어 있어요. ‘제주’ 처럼 완성된 글자는 유니코드에서 다른 자리에 있어서 걸리지 않아요. ㅎ 바로 다음이 ㅏ 라서 [ㄱ-ㅣ] 로 줄여 적어도 같아요.',
    tips: [
      'ㅇㅇ, ㄱㄱ 처럼 뜻이 있는 말도 같이 사라져요. 지우기보다 두 글자로 줄이는 편이 글맛이 남아요.',
      '지운 자리에는 앞뒤 빈칸이 둘 남아요. 이어서 겹친 빈칸도 하나로 줄여요.',
    ],
    params: [['[ㄱ-ㅎㅏ-ㅣ]', '따로 친 자음이나 모음 하나'], ['+', '이어 친 만큼 한 덩어리로'], ['g', '글 전체에서 모두']],
    hit: ['/[ㄱ-ㅎㅏ-ㅣ]+/g', '비 온다 ㅠㅠ 그래도 제주 좋아 ㅋㅋㅋ 크크 ㄱㄱ'],
    code: `const jamo = /[ㄱ-ㅎㅏ-ㅣ]+/g;
const review = '바람이 세요 ㅠㅠ 그래도 바다가 예뻐요 ㅋㅋㅋㅋㅋ';

console.log(review.match(jamo));
console.log(review.replace(jamo, '').replace(/ {2,}/g, ' ').trim());
console.log(review.replace(/([ㄱ-ㅎㅏ-ㅣ])\\1+/g, '$1$1'));

const hasJamo = (name) => /[ㄱ-ㅎㅏ-ㅣ]/.test(name);
console.log(hasJamo('하느ㄹ'), hasJamo('하늘'));`,
    see: ['find-korean', 'find-extra-spaces', 'find-repeat', 'regex-backreference', 'make-choseong'],
    kw: 'ㅋㅋ ㅎㅎ ㅠㅠ ㅋㅋ줄이기 자음 모음 초성 낱글자 자모 채팅 정규식',
  },
  {
    id: 'find-english', name: '영어 낱말', ko: 'a 부터 z 까지', cat: 'find', lv: 2, kind: 'make',
    easy: '우리말이 섞인 글에서 영어 낱말만 찾아요. check-in 처럼 하이픈이나 작은따옴표로 이어진 말도 한 낱말로 봐요.',
    pro: 'i 를 붙여서 대문자와 소문자를 함께 찾아요. i 없이 적으려면 [A-Za-z] 로 써요. [A-z] 로 줄이면 안 돼요. Z 와 a 사이에 있는 대괄호, 역슬래시, 밑줄 같은 기호 여섯 개가 딸려 와요. 글 편집기는 작은따옴표를 ’ 로 바꿔 놓을 때가 많아서 둘 다 적었어요.',
    tips: [
      '강세 기호가 붙은 é 같은 글자 앞에서 끊겨요. é 까지 잡으려면 /\\p{Script=Latin}+/gu 를 써요.',
      'MP3 는 MP 만 잡혀요. 숫자까지 한 낱말로 보려면 [a-z] 를 [a-z\\d] 로 바꿔요.',
    ],
    params: [['[a-z]+', '영어 글자가 하나 이상'], ["(?:['’-][a-z]+)*", '작은따옴표나 하이픈 뒤에 이어지는 글자. 없어도 돼요'], ['gi', 'g 는 모두 찾기, i 는 대문자와 소문자를 같게 보기']],
    hit: ["/[a-z]+(?:['’-][a-z]+)*/gi", "제주공항 Jeju Airport, 체크인 check-in, don't 는 한 낱말, 18°, MP3"],
    code: `const english = /[a-z]+(?:['’-][a-z]+)*/gi;
const sign = "제주공항 Jeju Airport, 체크인 check-in, don't run";

console.log(sign.match(english));

const review = 'The sea was calm. The wind was warm.';
const words = review.toLowerCase().match(english);
console.log(words.length, new Set(words).size);

console.log('[Jeju_2026]'.match(english), '[Jeju_2026]'.match(/[A-z]+/g));`,
    see: ['find-korean', 'find-camel', 'make-count-words', 'regex-ignore-case', 'html:pattern-english', 'html:attr-lang'],
    kw: '영문 알파벳 영어만 영어추출 영어찾기 영단어 english a-z 정규식',
  },
  {
    id: 'find-emoji', name: '이모지', ko: '그림 글자 찾기', cat: 'find', lv: 2, kind: 'make', since: 2023,
    easy: '글에 섞인 이모지를 찾아요. 가족이나 국기처럼 여러 글자를 이어 만든 이모지도 하나로 봐요. 이모지를 지우거나 셀 때 써요.',
    pro: 'RGI_Emoji 는 유니코드가 널리 쓰라고 권하는 이모지 목록이에요. 사람 셋을 이은 가족, 두 글자로 된 국기, 피부색을 더한 손도 통째로 하나예요. 여러 글자로 된 이 목록은 v 플래그에서만 돼요. u 를 붙이면 SyntaxError 예요. 막 생긴 이모지는 브라우저가 새 목록을 받아들인 뒤에 잡혀요.',
    tips: [
      '\\p{Emoji} 는 피해요. 0~9 와 #, * 까지 이모지로 보는 넓은 목록이라 전화번호도 지워져요.',
      '똑같이 해로 보여도 뒤에 U+FE0F 가 없는 ☀ 는 보통 글자로 보고 건너뛰어요.',
      'v 플래그는 2023년부터예요(사파리는 17부터). 그보다 옛 브라우저는 이 정규식이 든 스크립트를 통째로 돌리지 못해요.',
    ],
    params: [['\\p{RGI_Emoji}', '이모지 하나. 여러 글자를 이어 만든 것도 하나예요'], ['g', '글 전체에서 모두'], ['v', '여러 글자로 된 이모지까지 알아보게 해요']],
    hit: ['/\\p{RGI_Emoji}/gv', '제주 ☀️ 18도, 부산 🌧️, 가족 👨‍👩‍👧 여행 🇰🇷 #1 ★'],
    code: `const emoji = /\\p{RGI_Emoji}/gv;
const review = '제주 ☀️ 바다 🌊 가족 여행 👨‍👩‍👧 #1';

const found = review.match(emoji) ?? [];
console.log(found, found.length);
console.log(review.replace(emoji, '').replace(/ {2,}/g, ' '));

console.log('👨‍👩‍👧'.length, '👨‍👩‍👧'.match(emoji).length);
console.log('#1'.match(/\\p{Emoji}/gu));`,
    see: ['regex-v-flag', 'regex-unicode', 'html:char-emoji', 'why-emoji-length', 'intl-segmenter', 'make-emoji-picker'],
    kw: '이모티콘 emoji 그림문자 이모지제거 이모지지우기 이모티콘지우기 이모지개수 이모지막기 유니코드 정규식',
  },
  {
    id: 'find-hashtag', name: '해시태그', ko: '#제주여행 꼴', cat: 'find', lv: 2, kind: 'make', since: 2020,
    easy: '글에서 # 로 시작하는 꼬리표를 찾아요. 한글, 영어, 숫자, 밑줄이 이어지는 데까지 잡고 빈칸이나 느낌표를 만나면 멈춰요.',
    pro: '\\p{L} 은 여러 언어의 글자이고 \\p{N} 은 모든 숫자예요. 그래서 일본어나 é 가 든 꼬리표도 찾아요. 한글과 영어만 받을 거라면 [\\w가-힣] 로 짧게 적고 u 를 빼도 돼요. 첫째 묶음에는 # 를 뺀 이름만 담겨요.',
    tips: [
      '주소 끝의 #map 이나 색 코드 #ff8800 도 잡혀요. 맨 앞에 (?<!\\S) 를 붙이면 빈칸 뒤에 온 것만 찾아요.',
      '(?<!\\S) 를 붙이면 #제주#여행 처럼 붙여 쓴 둘째 꼬리표는 놓쳐요. 어느 쪽이 흔한지 보고 골라요.',
    ],
    params: [['#', '꼬리표를 여는 기호'], ['([\\p{L}\\p{N}_]+)', '첫째 묶음, 이름. 글자, 숫자, 밑줄이 하나 이상'], ['gu', 'g 는 모두 찾기, u 는 \\p{L} 을 쓰려고 붙여요']],
    hit: ['/#([\\p{L}\\p{N}_]+)/gu', '오늘의 바다 #제주여행 #Jeju2026 #비_오는_날! # 제목 C#'],
    code: `const tag = /#([\\p{L}\\p{N}_]+)/gu;
const post = '바람이 좋아요 #제주여행 #Jeju2026 #바다_산책! #제주여행';

const names = [...post.matchAll(tag)].map((m) => m[1]);
console.log([...new Set(names)]);
console.log(post.replace(tag, '[$1]'));

console.log('https://example.com/trip#map'.match(tag));`,
    see: ['find-mention', 'make-tag-input', 'string-match-all', 'regex-unicode', 'make-unique', 'find-hex-color'],
    kw: '태그 해쉬태그 hashtag 샵 우물정 꼬리표 태그추출 태그뽑기 정규식',
  },
  {
    id: 'find-mention', name: '@ 로 부른 이름', ko: '댓글의 멘션', cat: 'find', lv: 2, kind: 'make', since: 2023,
    easy: '댓글에서 ‘@가람’ 처럼 부른 이름을 찾아요. 메일 주소의 @ 는 앞에 글자가 붙어 있어서 건너뛰어요.',
    pro: '(?<!\\w) 는 바로 앞에 영어, 숫자, 밑줄이 없어야 한다는 뜻이에요. 그래서 bom@example.com 의 뒤쪽은 이름으로 보지 않아요. 첫째 묶음에는 @ 를 뺀 이름이 담겨요. 회원 목록에 있는 이름인지 견준 다음에 알림을 보내요.',
    tips: [
      '‘@가람이’ 처럼 조사를 붙이면 ‘가람이’ 를 이름으로 봐요. 목록에서 골라 넣게 하면 이런 일이 없어요.',
      '이름은 바뀔 수 있어요. 글에는 회원 번호를 담아 두고 보여 줄 때 이름으로 바꿔요.',
      '뒤 보기 (?<! ) 는 사파리 16.4(2023년)부터 돼요.',
    ],
    params: [['(?<!\\w)', '바로 앞에 영어, 숫자, 밑줄이 없는 자리'], ['@', '골뱅이 하나'], ['([\\w가-힣]+)', '첫째 묶음, 이름. 영어, 숫자, 밑줄, 한글이 하나 이상']],
    hit: ['/(?<!\\w)@([\\w가-힣]+)/g', '@가람 @bom_1 내일 봐요. 메일은 bom@example.com'],
    code: `const mention = /(?<!\\w)@([\\w가-힣]+)/g;
const members = ['가람', '나래', 'bom_1'];
const comment = '@가람 @bom_1 @하늘 내일 봐요. 메일은 bom@example.com';

const called = [...comment.matchAll(mention)].map((m) => m[1]);
console.log(called);
console.log(called.filter((name) => members.includes(name)));

console.log('@가람이 왔어요'.match(mention));`,
    see: ['find-hashtag', 'find-email', 'regex-lookbehind', 'string-match-all', 'array-includes', 'make-comments'],
    kw: '멘션 언급 태그 골뱅이 mention 사람부르기 댓글알림 아이디찾기 정규식',
  },
  {
    id: 'find-tag', name: 'HTML 태그', ko: '태그만 떼어 내기', cat: 'find', lv: 2, kind: 'make',
    easy: '글에 섞인 여는 태그와 닫는 태그를 찾아요. 태그를 지우고 글만 남겨서 짧은 미리보기를 만들 때 써요.',
    pro: '정규식은 HTML 을 끝까지 바르게 읽지 못해요. 태그 안에 태그가 들고, 따옴표 안에 > 가 들 수도 있기 때문이에요. 정확하게 떼려면 DOMParser 로 읽어서 textContent 를 꺼내요. 정규식은 내가 쓴 짧은 글을 다듬거나 편집기에서 한꺼번에 지울 때 써요.',
    tips: [
      '나쁜 코드를 막는 데는 쓰지 않아요. > 를 일부러 빼먹은 태그는 그대로 남아서, 뒤에 오는 > 와 만나 살아나요.',
      'alt="1 > 0" 처럼 따옴표 안에 > 가 있으면 거기서 끊겨서 찌꺼기가 남아요.',
      '문단과 br 이 그냥 사라져서 앞뒤 글이 붙어요. 줄바꿈으로 먼저 바꾸고 나머지를 지워요.',
    ],
    params: [['<\\/?', '여는 꺾쇠. 닫는 태그면 빗금까지'], ['[a-z]', '태그 이름의 첫 글자. 그래서 3 < 5 는 안 잡혀요'], ['[^<>]*', '다음 꺾쇠가 나오기 전까지. 이름의 나머지와 속성이에요'], ['>', '닫는 꺾쇠'], ['gi', 'g 는 모두 찾기, i 는 대문자 태그도 찾기']],
    hit: ['/<\\/?[a-z][^<>]*>/gi', '<p>내일 <b class="sky">맑음</b></p> 3 < 5 > 2'],
    code: `const tag = /<\\/?[a-z][^<>]*>/gi;
const post = '<p>내일은 <b class="sky">맑음</b></p><p>3 < 5 는 그대로</p>';

console.log(post.replace(tag, ''));
console.log(post.replaceAll('</p>', '\\n').replace(tag, '').trim());
console.log('<img alt="1 > 0">바다'.replace(tag, ''));

const page = new DOMParser().parseFromString(post, 'text/html');
for (const p of page.querySelectorAll('p')) {
  console.log(p.textContent);
}`,
    html: '',
    see: ['dom-parser', 'make-strip-html', 'make-escape-html', 'text-content', 'idea-xss', 'sanitizer'],
    kw: '태그제거 html제거 태그지우기 html태그지우기 striptags 텍스트만 본문추출 정규식',
  },
  {
    id: 'find-extra-spaces', name: '겹친 빈칸', ko: '빈칸 여럿을 하나로', cat: 'find', lv: 2, kind: 'make',
    easy: '두 번 이상 이어진 빈칸을 찾아서 하나로 줄여요. 붙여 넣은 글이나 급하게 친 글을 다듬을 때 써요.',
    pro: 'HTML 은 이어진 빈칸을 하나로 줄여서 보여 줘요. 그래서 화면만 보면 모르고, 값끼리 견주거나 글자 수를 셀 때 드러나요. 글의 처음과 끝에 남은 빈칸 하나는 trim() 으로 지워요. 저장하기 전에 둘을 이어서 부르면 깔끔해요.',
    tips: [
      '/\\s{2,}/g 로 적으면 줄바꿈까지 빈칸 하나로 바뀔 수 있어요. 줄을 살리려면 여기처럼 빈칸만 적어요.',
      '웹에서 붙여 넣은 글에는 보통 빈칸과 똑같이 생긴 U+00A0 이나 탭이 섞여 있어요. 그것까지 줄이려면 /[^\\S\\n]+/g 를 써요.',
    ],
    params: [['[ ]', '빈칸 하나. 눈에 잘 띄게 대괄호로 감쌌어요'], ['{2,}', '두 번 이상. 쉼표 뒤를 비우면 위로는 끝이 없어요'], ['g', '글 전체에서 모두']],
    hit: ['/[ ]{2,}/g', '내일은   비가  와요.\n우산    챙겨요. 모자도 챙겨요.'],
    code: `const spaces = /[ ]{2,}/g;
const typed = \`내일은   비가  와요.
우산    챙겨요.\`;

const clean = typed.replace(spaces, ' ');
console.log(clean);
console.log(typed.length, clean.length);

const pasted = '내일은\\u00a0\\u00a0비가 와요.';
console.log(pasted.match(spaces), pasted.replace(/[^\\S\\n]+/g, ' '));`,
    see: ['string-trim', 'find-blank-lines', 'regex-space', 'regex-count', 'html:char-spaces', 'css:white-space'],
    kw: '공백 공백제거 띄어쓰기 스페이스 중복공백 여러칸 공백하나로 빈칸지우기 nbsp 정규식',
  },
  {
    id: 'find-blank-lines', name: '빈 줄', ko: '아무것도 없는 줄', cat: 'find', lv: 2, kind: 'make',
    easy: '줄과 줄 사이의 빈 줄을 찾아요. 빈칸만 들어서 비어 보이는 줄도 잡아요. 빈 줄을 지우거나 문단을 나눌 때 써요.',
    pro: "\\s 는 줄바꿈도 세기 때문에 빈 줄이 여럿 이어져도 한 번에 잡혀요. '\\n' 으로 바꾸면 빈 줄이 모두 사라지고, '\\n\\n' 으로 바꾸면 하나만 남아요. split() 에 넣으면 빈 줄에서 끊은 문단 배열이 돼요. 다음 줄의 들여쓰기는 건드리지 않아요.",
    tips: [
      '글의 맨 앞과 맨 뒤에 있는 빈 줄은 하나씩 남아요. trim() 을 먼저 하면 돼요.',
      '흔히 보이는 /^\\s*\\n/gm 은 윈도에서 만든 글의 줄바꿈 \\r\\n 을 깨뜨려서 \\r 만 남겨요.',
    ],
    params: [['\\n', '앞 줄을 끝내는 줄바꿈'], ['\\s*\\n', '빈칸만 지나서 다시 줄바꿈. 이어진 빈 줄까지 한 번에 잡아요'], ['g', '글 전체에서 모두']],
    hit: ['/\\n\\s*\\n/g', '첫째 날 공항\n      \n둘째 날 바다\n셋째 날 산'],
    code: `const blank = /\\n\\s*\\n/g;
const plan = '첫째 날: 공항\\n\\n\\n둘째 날: 바다\\n   \\n셋째 날: 산';

console.log(plan.replace(blank, '\\n'));

const days = plan.split(blank);
console.log(days);
console.log(days.length, plan.split('\\n').length);`,
    see: ['find-extra-spaces', 'string-split', 'regex-space', 'string-trim', 'find-line-start', 'html:br'],
    kw: '빈줄제거 공백줄 줄바꿈 엔터 여러줄 빈행 문단나누기 개행 정규식',
  },
  {
    id: 'find-line-start', name: '줄마다 앞에 붙이기', ko: '줄의 첫 글자', cat: 'find', lv: 2, kind: 'make',
    easy: '여러 줄로 된 글에서 줄마다 맨 앞에 글자를 붙여요. 준비물 앞에 하이픈이나 번호를 한꺼번에 달 때 써요.',
    pro: "m 을 붙이면 ^ 가 글의 처음뿐 아니라 줄마다 맞아요. 마침표는 줄바꿈이 아닌 글자 하나라서 빈 줄은 저절로 빠져요. 바꿀 글의 $& 는 찾은 첫 글자예요. 그래서 '- $&' 는 그 글자 앞에 하이픈과 빈칸을 붙이라는 뜻이에요. 번호를 매길 때는 바꿀 글 자리에 함수를 넘겨서 하나씩 세요.",
    tips: [
      'm 을 빼먹으면 첫 줄에만 붙어요.',
      '마침표 없이 /^/gm 으로 적으면 빈 줄에도 붙어요.',
      '들여쓴 줄은 빈칸 앞에 붙어서 들여쓰기가 하이픈 뒤로 밀려요.',
    ],
    params: [['^', '줄의 처음'], ['.', '줄바꿈이 아닌 글자 하나. 빈 줄에는 없어서 건너뛰어요'], ['gm', 'g 는 모두 찾기, m 은 줄마다 처음을 보기']],
    hit: ['/^./gm', '우산\n충전기\n\n지도'],
    code: `const lineStart = /^./gm;
const things = \`우산
충전기

지도\`;

console.log(things.replace(lineStart, '- $&'));

let count = 0;
const numbered = things.replace(lineStart, (first) => {
  count += 1;
  return \`\${count}. \${first}\`;
});
console.log(numbered);`,
    see: ['regex-multiline', 'regex-start-end', 'regex-dollar', 'regex-replace-fn', 'find-blank-lines', 'html:ol'],
    kw: '줄머리 앞에추가 접두사 글머리표 번호매기기 줄마다 들여쓰기 여러줄편집 prefix 정규식',
  },
  {
    id: 'find-quotes', name: '따옴표 안의 말', ko: '" " 로 감싼 글', cat: 'find', lv: 2, kind: 'make',
    easy: '큰따옴표로 감싼 말을 찾아요. 자판으로 친 곧은 따옴표와 글 편집기가 바꿔 놓은 둥근 따옴표를 모두 알아봐요.',
    pro: '여는 따옴표, 따옴표가 아닌 글자, 닫는 따옴표를 차례로 적었어요. 곧은 것은 첫째 묶음, 둥근 것은 둘째 묶음에 담겨요. 안 맞은 쪽은 undefined 이고, 바꿀 글에서는 빈 글자가 돼요. 그래서 $1$2 로 이어 적으면 어느 쪽이든 들어가요.',
    tips: [
      '따옴표를 빼고 잡으려고 /(?<=")[^"]+(?=")/g 로 적으면 따옴표 바깥의 말까지 나와요. 묶음을 꺼내는 편이 맞아요.',
      '작은따옴표는 영어 줄임말에도 쓰여서 넣지 않았어요. 넣으면 엉뚱한 데서 짝이 맞아요.',
    ],
    params: [['"([^"\\n]+)"', '곧은 따옴표와 그 사이의 첫째 묶음. 줄이 바뀌면 안 돼요'], ['|', '아니면'], ['“([^“”\\n]+)”', '둥근 따옴표와 그 사이의 둘째 묶음'], ['g', '글 전체에서 모두']],
    hit: ['/"([^"\\n]+)"|“([^“”\\n]+)”/g', '표지판은 "오른쪽"이에요.\n나래는 “바다는 왼쪽” 이래요.\n5" 화면'],
    code: `const quoted = /"([^"\\n]+)"|“([^“”\\n]+)”/g;
const note = '표지판에는 "오른쪽", 나래는 “바다는 왼쪽” 이라고 했어요.';

for (const [, straight, curly] of note.matchAll(quoted)) {
  console.log(straight ?? curly);
}

console.log(note.replace(quoted, '‘$1$2’'));

console.log('"비" 또는 "눈"'.match(/(?<=")[^"]+(?=")/g));`,
    see: ['find-parens', 'find-between', 'regex-or', 'op-nullish', 'html:char-curly-quote', 'html:q'],
    kw: '큰따옴표 쌍따옴표 인용 인용문 대사 따옴표추출 quote 둥근따옴표 정규식',
  },
  {
    id: 'find-parens', name: '괄호 안의 말', ko: '( ) 로 감싼 글', cat: 'find', lv: 2, kind: 'make',
    easy: '소괄호로 감싼 말을 찾아요. 덧붙인 설명만 모으거나, 괄호까지 지워서 이름만 남길 때 써요.',
    pro: '괄호는 정규식에서 묶음을 뜻하는 기호예요. 그래서 글자 괄호는 앞에 역슬래시를 붙이고, 안쪽의 그냥 괄호는 꺼낼 묶음으로 써요. [^()] 로 괄호가 아닌 글자만 받기 때문에 첫 괄호부터 마지막 괄호까지 한 번에 삼키지 않아요.',
    tips: [
      '괄호 안에 괄호가 있으면 가장 안쪽 것만 잡혀요. 몇 겹이든 짝을 맞추는 일은 정규식 하나로 못 해요.',
      '폭이 넓은 （ ） 는 다른 글자라서 놓쳐요. 같이 찾으려면 \\( 를 [(（] 로, \\) 를 [)）] 로, [^()] 를 [^()（）] 로 바꿔요.',
    ],
    params: [['\\(', '글자 그대로 여는 괄호'], ['([^()]+)', '첫째 묶음, 괄호가 아닌 글자 하나 이상'], ['\\)', '글자 그대로 닫는 괄호'], ['g', '글 전체에서 모두']],
    hit: ['/\\(([^()]+)\\)/g', '제주(Jeju)에서 우도(섬)까지 배로 15분 (예약 필수'],
    code: `const parens = /\\(([^()]+)\\)/g;
const trip = '제주(Jeju)에서 우도(섬)까지 배로 15분';

console.log(trip.replace(parens, ''));
console.log([...trip.matchAll(parens)].map((m) => m[1]));

console.log('숙소 (제주(Jeju) 바닷가)'.match(parens));`,
    see: ['find-quotes', 'find-between', 'regex-escape-char', 'regex-groups', 'make-bracket-match', 'find-markdown-link'],
    kw: '소괄호 괄호제거 괄호안 괄호추출 괄호지우기 부연설명 brackets parentheses 정규식',
  },
  {
    id: 'find-between', name: '두 말 사이의 글', ko: '앞말과 뒷말 사이', cat: 'find', lv: 2, kind: 'make', since: 2023,
    easy: '앞말과 뒷말을 정해 두고 그 사이에 있는 글만 꺼내요. 늘 같은 꼴로 적힌 안내문이나 기록에서 값을 뽑을 때 써요.',
    pro: '(?<= ) 는 앞에, (?= ) 는 뒤에 그 말이 있는지 보기만 해요. 그래서 결과에는 사이의 글만 남아요. .*? 는 되도록 짧게 잡으라는 뜻이에요. 물음표를 빼면 되도록 길게 잡아서, 첫 출발부터 마지막 도착까지 통째로 나와요.',
    tips: [
      '사이에 줄바꿈이 있으면 못 찾아요. s 플래그를 붙이면 줄을 넘어서도 잡아요.',
      '앞말과 뒷말을 변수로 받을 때는 RegExp.escape() 로 특별한 글자를 막아요. 그다음 new RegExp() 로 만들어요.',
      '뒤 보기 (?<= ) 는 사파리 16.4(2023년)부터 돼요. 옛 브라우저까지 챙기려면 ( ) 로 묶어서 첫째 묶음을 꺼내요.',
    ],
    params: [['(?<=출발: )', '바로 앞에 ‘출발: ’ 이 있는 자리'], ['.*?', '아무 글자나, 되도록 짧게'], ['(?=, 도착)', '바로 뒤에 ‘, 도착’ 이 오는 자리'], ['g', '글 전체에서 모두']],
    hit: ['/(?<=출발: ).*?(?=, 도착)/g', '출발: 서울, 도착: 제주 / 출발: 부산, 도착: 강릉'],
    code: `const from = /(?<=출발: ).*?(?=, 도착)/g;
const plan = '출발: 서울, 도착: 제주 / 출발: 부산, 도착: 강릉';

console.log(plan.match(from));
console.log(plan.match(/(?<=출발: ).*(?=, 도착)/g));

console.log(plan.replace(from, (city) => \`\${city}역\`));`,
    see: ['regex-lazy', 'regex-lookahead', 'regex-lookbehind', 'find-quotes', 'find-parens', 'regex-escape'],
    kw: '사이글자 사이문자열 단어사이 특정문자사이 중간추출 between 앞뒤 뽑기 정규식',
  },
  {
    id: 'find-repeat', name: '되풀이한 낱말', ko: '두 번 적은 말', cat: 'find', lv: 3, kind: 'make', since: 2023,
    easy: '같은 낱말을 잇달아 두 번 이상 적은 곳을 찾아요. 글을 고치다 남은 ‘내일은 내일은’ 같은 실수를 잡을 때 써요.',
    pro: '묶음으로 잡은 낱말을 \\1 로 다시 가리켜서, 바로 뒤에 똑같은 말이 오는지 봐요. \\b 는 한글을 낱말로 보지 않아서, 앞뒤에 글자가 더 없는지를 따로 적었어요. 이것이 없으면 ‘제주 제주도’ 도 되풀이로 잡혀요. i 가 있어서 대문자로 시작한 영어 낱말도 같은 말로 봐요.',
    tips: [
      '‘아주 아주’ 처럼 힘주어 쓴 말도 잡혀요. 한꺼번에 지우지 말고 자리를 보여 주고 고르게 해요.',
      '‘비, 비’ 처럼 쉼표가 끼면 놓쳐요. \\s+ 를 [\\s,] 로 바꾸고 + 를 붙이면 찾아요.',
      '뒤 보기 (?<! ) 는 사파리 16.4(2023년)부터 돼요.',
    ],
    params: [['(?<![\\w가-힣])', '낱말이 시작하는 자리. 앞에 글자가 없어야 해요'], ['([\\w가-힣]+)', '첫째 묶음, 낱말 하나'], ['(?:\\s+\\1)+', '빈칸 뒤에 첫째 묶음과 똑같은 말이 한 번 이상'], ['(?![\\w가-힣])', '낱말이 끝나는 자리. 뒤에 글자가 없어야 해요'], ['gi', 'g 는 모두 찾기, i 는 대문자와 소문자를 같게 보기']],
    hit: ['/(?<![\\w가-힣])([\\w가-힣]+)(?:\\s+\\1)+(?![\\w가-힣])/gi', '내일은 내일은 비가 와요.\n우산은 꼭 꼭 챙겨요.\n제주 제주도'],
    code: `const repeated = /(?<![\\w가-힣])([\\w가-힣]+)(?:\\s+\\1)+(?![\\w가-힣])/gi;
const diary = '내일은 내일은 비가 와요. The the 우산, 제주 제주도';

for (const found of diary.matchAll(repeated)) {
  console.log(\`\${found.index}번째 자리:\`, found[0]);
}

console.log(diary.replace(repeated, '$1'));`,
    see: ['regex-backreference', 'regex-lookbehind', 'regex-word-boundary', 'find-extra-spaces', 'make-find-duplicates', 'string-match-all'],
    kw: '중복단어 반복단어 반복된단어 겹친말 두번쓴말 오타 교정 맞춤법 중복찾기 정규식',
  },
  {
    id: 'find-not-contain', name: '그 말이 없는 줄', ko: '비가 안 든 줄만', cat: 'find', lv: 3, kind: 'make',
    easy: '어떤 말이 들어 있지 않은 줄만 골라요. 편집기의 찾기 창처럼 정규식 하나만 적을 수 있는 곳에서 특히 쓸모 있어요.',
    pro: '줄의 처음에서 (?!…) 로 뒤를 먼저 봐요. 그 줄 어디에든 ‘비’ 가 있으면 줄째 버려요. [^비] 같은 꼴은 한 글자만 가려내서, ‘소나기’ 처럼 긴 낱말에는 이 일을 대신하지 못해요. 두 낱말을 함께 빼려면 /^(?!.*(?:비|눈)).+$/gm 으로 적어요.',
    tips: [
      '코드에서는 split() 으로 줄을 나누고 filter() 로 거르는 편이 읽기 쉬워요.',
      '‘준비물’ 이나 ‘비행기’ 처럼 그 글자가 든 다른 낱말이 있어도 줄이 빠져요.',
    ],
    params: [['^', '줄의 처음'], ['(?!.*비)', '이 줄 어디에도 ‘비’ 가 없어야 해요'], ['.+', '줄의 글자 모두. 빈 줄은 빠져요'], ['$', '줄의 끝'], ['gm', 'g 는 모두 찾기, m 은 줄마다 처음과 끝을 보기']],
    hit: ['/^(?!.*비).+$/gm', '서울 맑음\n부산 비\n제주 흐림\n강릉 비'],
    code: `const noRain = /^(?!.*비).+$/gm;
const week = \`서울 맑음
부산 비
제주 흐림
강릉 비\`;

console.log(week.match(noRain));
console.log(week.split('\\n').filter((line) => !line.includes('비')));

console.log('준비물 챙기기'.match(noRain));`,
    see: ['regex-lookahead', 'regex-not-set', 'regex-multiline', 'array-filter', 'string-includes', 'string-split'],
    kw: '제외 빼고 포함안된 포함하지않는 안들어간 not 특정단어제외 줄걸러내기 로그 정규식',
  },
  {
    id: 'find-file-ext', name: '파일 확장자', ko: '이름 끝의 .jpg', cat: 'find', lv: 2, kind: 'make', since: 2023,
    easy: '파일 이름 맨 끝의 .jpg 나 .pdf 같은 확장자를 찾아요. 이름에 점이 여럿 있어도 마지막 것만 잡아요.',
    pro: '$ 로 끝을 정해 두어서 가운데에 있는 점은 지나쳐요. 맨 앞의 조건은 점 앞에 글자가 있어야 한다는 뜻이에요. 그래서 .env 처럼 점으로 시작하는 숨은 파일은 확장자가 없는 것으로 봐요. 사진만 고를 때는 /\\.(?:jpe?g|png|webp)$/i 로 적고 test() 로 봐요.',
    tips: [
      '확장자는 누구나 바꿀 수 있어요. 받은 파일이 진짜 그림인지는 서버에서 내용을 열어 확인해요.',
      'trip.tar.gz 에서는 .gz 만 잡혀요. 웹 주소는 뒤에 ?w=100 이 붙을 수 있으니 URL 의 pathname 부터 꺼내요.',
      '뒤 보기 (?<= ) 는 사파리 16.4(2023년)부터 돼요.',
    ],
    params: [['(?<=[^\\s/])', '바로 앞에 글자가 있는 자리. 빈칸과 빗금은 안 돼요'], ['\\.', '글자 그대로 점'], ['[a-z\\d]+', '영어나 숫자가 하나 이상'], ['$', '줄의 끝'], ['gim', 'g 는 모두 찾기, i 는 .PDF 도 찾기, m 은 줄마다 끝을 보기']],
    hit: ['/(?<=[^\\s/])\\.[a-z\\d]+$/gim', 'jeju.jpg\n여행.기록.PDF\nREADME\n.env'],
    code: `const ext = /(?<=[^\\s/])\\.[a-z\\d]+$/gim;
const files = ['jeju.jpg', '여행.기록.PDF', 'README', '.env'];

for (const name of files) {
  console.log(name, name.match(ext)?.[0].toLowerCase() ?? '없음');
}

const isPhoto = (name) => /\\.(?:jpe?g|png|webp)$/i.test(name);
console.log(files.filter(isPhoto));

console.log('jeju.jpg'.replace(ext, '.webp'));`,
    see: ['find-file-name', 'html:input-file', 'file-info', 'input-files', 'make-file-drop', 'css:pick-file-link'],
    kw: '확장자 extension jpg png pdf 확장자검사 확장자추출 파일형식 이미지파일 업로드 정규식',
  },
  {
    id: 'find-file-name', name: '경로의 파일 이름', ko: '마지막 / 뒤의 글', cat: 'find', lv: 2, kind: 'make', since: 2023,
    easy: '폴더까지 적힌 경로에서 맨 끝의 파일 이름만 꺼내요. 빗금을 쓰는 맥과 리눅스, 역슬래시를 쓰는 윈도 경로를 모두 알아봐요.',
    pro: '빗금도 역슬래시도 아닌 글자가 줄 끝까지 이어진 곳이 파일 이름이에요. 맨 앞의 조건은 이름이 시작하는 자리를 정해 줘요. 이것이 없어도 결과는 같지만, 아주 긴 줄에서는 글자마다 다시 맞춰 보느라 몇 초씩 멈출 수 있어요. 경로가 하나뿐이면 split() 으로 나눠 at(-1) 로 끝을 꺼내는 편이 읽기 쉬워요.',
    tips: [
      'photos/ 처럼 빗금으로 끝나는 폴더에서는 아무것도 못 찾아요. split() 으로 하면 빈 글자가 나와요.',
      '웹 주소에는 뒤에 ?w=100 같은 것이 붙을 수 있어요. new URL(주소).pathname 을 먼저 꺼내요.',
      '뒤 보기 (?<= ) 는 사파리 16.4(2023년)부터 돼요.',
    ],
    params: [['(?<=^|[/\\\\])', '줄의 처음이거나, 바로 앞이 빗금이나 역슬래시인 자리'], ['[^/\\\\\\n]+', '빗금, 역슬래시, 줄바꿈이 아닌 글자 하나 이상'], ['$', '줄의 끝'], ['gm', 'g 는 모두 찾기, m 은 줄마다 처음과 끝을 보기']],
    hit: ['/(?<=^|[/\\\\])[^/\\\\\\n]+$/gm', 'photos/2026/sea.jpg\nC:\\trip\\plan.pdf\nmemo.txt\nphotos/'],
    code: `const fileName = /(?<=^|[/\\\\])[^/\\\\\\n]+$/gm;
const list = String.raw\`photos/2026/sea.jpg
C:\\trip\\plan.pdf
memo.txt\`;

console.log(list.match(fileName));

const path = 'photos/2026/sea.jpg';
console.log(path.split(/[/\\\\]/).at(-1));
console.log('photos/'.match(fileName), 'photos/'.split('/'));`,
    see: ['find-file-ext', 'array-at', 'string-split', 'string-raw', 'regex-split', 'html:idea-url-path'],
    kw: '파일명 경로 path basename 파일명추출 파일이름추출 폴더제거 filename 정규식',
  },
  {
    id: 'find-hex-color', name: '색 코드', ko: '#ff8800 꼴', cat: 'find', lv: 2, kind: 'make',
    easy: 'CSS 나 글에 적힌 #ff8800 같은 색 코드를 찾아요. 세 자리로 줄여 적은 것과 투명도까지 적은 여덟 자리도 찾아요.',
    pro: '색 코드는 세 자리, 네 자리, 여섯 자리, 여덟 자리만 있어요. 네 자리와 여덟 자리의 끝은 투명도예요. \\b 가 있어서 다섯 자리처럼 없는 길이는 앞만 떼어 잡지 않고 건너뛰어요. 세 자리는 한 글자씩 겹쳐 적은 여섯 자리와 같아서, #f80 과 #ff8800 은 같은 색이에요.',
    tips: [
      '#cafe 처럼 색으로도 읽히는 낱말은 가려내지 못해요. 해시태그나 #id 가 섞인 글이면 조심해요.',
      "값 하나가 쓸 수 있는 색인지는 CSS.supports('color', '#f80') 이 정확해요. 색 이름과 rgb() 도 알아봐요.",
    ],
    params: [['#', '색 코드를 여는 기호'], ['(?:[\\da-f]{3,4}|[\\da-f]{6}|[\\da-f]{8})', '0~9 나 a 에서 f 사이의 글자가 세 자리, 네 자리, 여섯 자리, 여덟 자리'], ['\\b', '여기서 끝나야 해요. 글자가 더 이어지면 안 돼요'], ['gi', 'g 는 모두 찾기, i 는 #FFF 처럼 대문자도 찾기']],
    hit: ['/#(?:[\\da-f]{3,4}|[\\da-f]{6}|[\\da-f]{8})\\b/gi', 'color: #ff8800; border: 1px solid #FFF; #12 #ggg'],
    code: `const hex = /#(?:[\\da-f]{3,4}|[\\da-f]{6}|[\\da-f]{8})\\b/gi;
const css = 'color: #FF8800; border-color: #f80; background: #3451c6';

const found = css.match(hex);
console.log(found);

const toLong = (color) => {
  const code = color.slice(1).toLowerCase();
  return code.length < 6 ? \`#\${code.replace(/./g, '$&$&')}\` : \`#\${code}\`;
};
console.log([...new Set(found.map(toLong))]);`,
    see: ['css:val-hex', 'make-hex-rgb', 'css:fn-rgb', 'css-supports', 'find-hashtag', 'html:input-color'],
    kw: '색상코드 헥스 헥사 hex 색깔 컬러코드 16진수 색추출 팔레트 정규식',
  },
  {
    id: 'find-ip', name: 'IP 주소', ko: '192.0.2.1 꼴', cat: 'find', lv: 2, kind: 'make',
    easy: '서버 기록에 남은 192.0.2.10 같은 주소를 찾아요. 네 칸이 모두 0 에서 255 사이인 것만 잡아요.',
    pro: '한 칸을 세 갈래로 적었어요. 250~255, 200~249, 그리고 0~199 예요. 앞의 세 칸은 점까지 묶어서 {3} 으로 되풀이하고, 마지막 칸은 점 없이 한 번 더 적어요. 숫자 개수만 보고 \\d{1,3} 으로 적으면 999.999.999.999 도 통과해요.',
    tips: [
      "1.2.3.4.5 같은 판 번호에서는 앞의 네 칸이 잡혀요. '2001:db8::1' 같은 IPv6 주소는 못 찾아요.",
      'IP 주소도 개인정보로 다뤄야 할 때가 많아요. 기록을 남에게 보여 줄 때는 끝 칸을 가려요.',
    ],
    params: [['\\b', '앞뒤에 다른 숫자나 영어가 붙지 않은 자리'], ['(?:(?:…)\\.){3}', '한 칸과 점이 세 번'], ['25[0-5]|2[0-4]\\d|1?\\d?\\d', '한 칸에 올 수 있는 수. 250~255, 200~249, 0~199'], ['(?:…)\\b', '점이 없는 마지막 칸'], ['g', '글 전체에서 모두']],
    hit: ['/\\b(?:(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\b/g', '접속 192.0.2.10, 서버 203.0.113.7, 틀린 것 256.1.1.1, 판 1.2.3'],
    code: `const ip =
  /\\b(?:(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\b/g;
const log = \`09:30 192.0.2.10 지도
09:31 203.0.113.7 날씨
09:32 192.0.2.10 숙소\`;

console.log(new Set(log.match(ip)));
console.log(log.replace(ip, (address) => address.replace(/\\d+$/, '***')));

console.log('256.1.1.1, 판 1.2.3'.match(ip));`,
    see: ['regex-or', 'regex-count', 'find-domain', 'make-mask', 'regex-word-boundary', 'make-count-by'],
    kw: '아이피 ipv4 아이피주소 로그분석 접속기록 서버로그 네트워크주소 정규식 유효성검사',
  },
  {
    id: 'find-camel', name: 'cityName 나누기', ko: '대문자에서 끊기', cat: 'find', lv: 3, kind: 'make',
    easy: 'cityName 처럼 붙여 쓴 이름을 낱말로 나눠요. 이름을 다른 꼴로 바꾸거나 화면에 풀어서 보여 줄 때 써요.',
    pro: "세 갈래로 잡아요. 첫 글자가 대문자여도 되는 낱말, 대문자만 이어진 줄임말, 숫자예요. 줄임말 뒤의 (?![a-z]) 덕분에 XMLFile 이 'XML' 과 'File' 로 갈라져요. 줄임말이 없는 이름만 다룬다면 split(/(?=[A-Z])/) 으로 짧게 끝나요.",
    tips: [
      '한글과 é 같은 글자는 빠져요. 영어로 지은 변수 이름에만 써요.',
      "대문자만 보고 끊어서 eTicket 은 'e' 와 'Ticket' 이 돼요. 이런 낱말은 목록을 두고 따로 다뤄요.",
    ],
    params: [['[A-Z]?[a-z]+', '낱말 하나. 첫 글자는 대문자여도 돼요'], ['|', '아니면'], ['[A-Z]+(?![a-z])', 'XML 같은 줄임말. 뒤에 소문자가 오면 한 글자 물러나요'], ['\\d+', '숫자'], ['g', '글 전체에서 모두']],
    hit: ['/[A-Z]?[a-z]+|[A-Z]+(?![a-z])|\\d+/g', 'cityName, tripPlan2026, XMLFile, 제주'],
    code: `const part = /[A-Z]?[a-z]+|[A-Z]+(?![a-z])|\\d+/g;
const words = (name) => name.match(part).map((w) => w.toLowerCase());

console.log(words('cityName'), words('tripPlan2026'));
console.log(words('XMLFile').join('-'));
console.log(words('trip-plan_id').join(' '));

console.log('XMLFile'.split(/(?=[A-Z])/));`,
    see: ['make-camel-kebab', 'naming', 'regex-lookahead', 'regex-split', 'make-capitalize', 'find-english'],
    kw: '카멜케이스 camelcase 케밥케이스 스네이크케이스 대문자분리 단어분리 변수이름 정규식',
  },
  {
    id: 'find-csv', name: '쉼표로 나눈 칸', ko: '따옴표 안은 그대로', cat: 'find', lv: 3, kind: 'make', since: 2023,
    easy: '표 프로그램에서 내보낸 CSV 한 줄을 칸으로 나눠요. 따옴표로 감싼 칸 안의 쉼표에서는 나누지 않아요.',
    pro: '칸은 줄의 처음이나 쉼표 바로 뒤에서 시작해요. 따옴표로 시작하면 닫는 따옴표까지, 아니면 다음 쉼표 앞까지가 한 칸이에요. CSV 는 칸 안의 따옴표를 두 번 겹쳐 적어요. 그래서 겹친 따옴표는 글자로 받고, 꺼낸 다음에 하나로 되돌려요.',
    tips: [
      '칸 안에 줄바꿈이 들 수도 있어요. 파일을 통째로 다룰 때 줄부터 나누면 그런 칸이 깨져요.',
      '쉼표와 따옴표 사이에 빈칸이 있으면 따옴표 칸으로 보지 않아서, 안쪽 쉼표에서도 나뉘어요.',
      '뒤 보기 (?<= ) 는 사파리 16.4(2023년)부터 돼요.',
    ],
    params: [['(?<=^|,)', '줄의 처음이나 쉼표 바로 뒤'], ['(?:…|…)', '아래 두 꼴 가운데 하나'], ['"(?:[^"]|"")*"', '따옴표로 감싼 칸. 안에 쉼표와 겹친 따옴표가 들 수 있어요'], ['[^,]*', '그냥 칸. 다음 쉼표 앞까지이고 비어 있어도 돼요'], ['g', '한 줄에서 모두']],
    hit: ['/(?<=^|,)(?:"(?:[^"]|"")*"|[^,]*)/g', '제주,8,"비, 눈","바람 ""강"""'],
    code: `const cell = /(?<=^|,)(?:"(?:[^"]|"")*"|[^,]*)/g;
const row = '제주,"흐리고, 비",18,,"바람 ""강"""';

const bare = (text) => {
  if (!text.startsWith('"')) return text;
  return text.slice(1, -1).replaceAll('""', '"');
};
console.log(row.match(cell).map(bare));

console.log(row.split(',').length, row.match(cell).length);`,
    see: ['make-parse-csv', 'make-csv', 'make-table-csv', 'string-split', 'regex-lookbehind', 'regex-or'],
    kw: 'csv 엑셀 표 콤마분리 쉼표분리 split 큰따옴표 파싱 칸나누기 정규식',
  },
  {
    id: 'find-markdown-link', name: '마크다운 링크', ko: '[글](주소) 꼴', cat: 'find', lv: 2, kind: 'make', since: 2023,
    easy: '마크다운 글에서 대괄호와 소괄호로 적은 링크를 찾아요. 보이는 글과 주소를 따로 꺼낼 수 있고, 그림은 건너뛰어요.',
    pro: '대괄호와 소괄호는 정규식에서 뜻이 있는 기호라서 앞에 역슬래시를 붙여요. 첫째 묶음이 보이는 글이고 둘째 묶음이 주소예요. 그림은 앞에 느낌표가 붙어서 (?<!!) 로 뺐어요. 마크다운을 통째로 화면에 그릴 때는 정규식을 이어 붙이지 말고 잘 알려진 변환 도구를 써요.',
    tips: [
      '주소 뒤에 제목을 적은 링크와 주소에 괄호가 든 링크는 놓쳐요.',
      "받은 글을 진짜 링크로 만들 때는 https:// 로 시작하는 주소만 받아요. 'javascript:' 로 시작하면 누를 때 코드가 돌아요.",
      '뒤 보기 (?<! ) 는 사파리 16.4(2023년)부터 돼요.',
    ],
    params: [['(?<!!)', '바로 앞에 느낌표가 없는 자리. 그래서 그림은 빠져요'], ['\\[([^[\\]]+)\\]', '대괄호와 그 사이의 첫째 묶음, 보이는 글'], ['\\(([^()\\s]+)\\)', '소괄호와 그 사이의 둘째 묶음, 주소'], ['g', '글 전체에서 모두']],
    hit: ['/(?<!!)\\[([^[\\]]+)\\]\\(([^()\\s]+)\\)/g', '지도 [제주 지도](map.html)\n그림 ![바다](sea.jpg)'],
    code: `const link = /(?<!!)\\[([^[\\]]+)\\]\\(([^()\\s]+)\\)/g;
const post = '[제주 지도](https://example.com/map) 와 ![바다](sea.jpg)';

for (const [, text, address] of post.matchAll(link)) {
  console.log(text, address);
}

console.log(post.replace(link, '$1'));

console.log('[지도](map.html "제주 지도")'.match(link));`,
    see: ['find-url', 'find-parens', 'html:a', 'regex-escape-char', 'regex-dollar', 'idea-xss'],
    kw: '마크다운 markdown md 링크추출 링크제거 대괄호 리드미 readme 정규식',
  },
  {
    id: 'find-video-id', name: '영상 번호', ko: '영상 주소에서 번호만', cat: 'find', lv: 2, kind: 'make', since: 2023,
    easy: '영상 주소에서 영상을 가리키는 번호만 꺼내요. 물음표 뒤에 적힌 꼴과 빗금 뒤에 적힌 꼴을 모두 알아봐요.',
    pro: '영상 사이트의 주소는 번호 바로 앞에 늘 같은 글이 와요. 그 글을 (?<= ) 안에 | 로 늘어놓으면 번호만 남아요. 사이트마다 꼴이 다르니 쓰는 곳의 주소를 보고 안쪽을 고쳐요. 주소가 하나면 new URL(주소) 로 읽어서 searchParams 나 pathname 을 봐요.',
    tips: [
      '주소의 꼴만 봐요. 정말 있는 영상인지, 다른 사이트에서 틀어도 되는 영상인지는 불러 봐야 알아요.',
      '받은 주소를 iframe 에 그대로 넣지 않아요. 번호만 꺼내서 내가 정해 둔 주소 뒤에 붙여요.',
      '뒤 보기 (?<= ) 는 사파리 16.4(2023년)부터 돼요.',
    ],
    params: [['(?<=…)', '바로 앞에 아래 둘 가운데 하나가 있는 자리'], ['[?&]v=', '?v= 나 &v= 가 적힌 곳'], ['|', '아니면'], ['\\/(?:embed|video)\\/', '/embed/ 나 /video/'], ['[\\w-]+', '번호. 영어, 숫자, 밑줄, 하이픈'], ['g', '글 전체에서 모두']],
    hit: ['/(?<=[?&]v=|\\/(?:embed|video)\\/)[\\w-]+/g', 'example.com?v=sea-01&t=30\nexample.com/embed/sea-02\nexample.com/about'],
    code: `const videoId = /(?<=[?&]v=|\\/(?:embed|video)\\/)[\\w-]+/g;
const links = [
  'https://example.com/watch?v=sea-01&t=30',
  'https://example.com/embed/sea-01',
  'https://example.com/about',
];

for (const link of links) {
  console.log(link.match(videoId)?.[0] ?? '영상 주소가 아니에요');
}

const [id] = links[0].match(videoId);
console.log(\`https://example.com/embed/\${id}\`);`,
    see: ['html:iframe', 'html:make-video-embed', 'html:idea-embed-video', 'find-query', 'url-search-params', 'regex-lookbehind'],
    kw: '동영상 영상아이디 비디오 video id 영상주소 임베드 embed 썸네일 정규식',
  },
  {
    id: 'find-password', name: '비밀번호 규칙', ko: '영어, 숫자, 기호 섞기', cat: 'find', lv: 2, kind: 'make',
    easy: '여덟 자 이상이고 영어, 숫자, 기호가 모두 든 비밀번호인지 봐요. 가입 칸에서 규칙에 맞는지 알려 줄 때 써요.',
    pro: '(?= ) 하나가 조건 하나예요. 셋 다 처음 자리에 서서 뒤를 보기만 하니, 영어와 숫자가 어떤 차례로 와도 돼요. 조건을 바꾸려면 그 묶음만 더하거나 지워요. 요즘은 종류를 섞기보다 길게 적도록 하는 쪽을 권해요. 미국 표준 기관의 지침(NIST SP 800-63B)도 섞으라는 규칙을 두지 말라고 해요.',
    tips: [
      '정규식 하나로 보면 무엇이 모자란지 알 수 없어요. 조건마다 따로 보고 모자란 것을 알려 줘요.',
      '화면에서 하는 검사는 도움말이에요. 서버에서도 똑같이 봐야 해요.',
      '밑줄은 \\w 에 들어서 기호로 치지 않고, 한글은 기호로 쳐요.',
    ],
    params: [['^', '줄의 처음'], ['(?=.*[a-z])', '어딘가에 영어가 하나 이상'], ['(?=.*\\d)', '어딘가에 숫자가 하나 이상'], ['(?=.*[^\\w\\s])', '어딘가에 기호가 하나 이상'], ['.{8,}$', '줄의 끝까지 모두 여덟 자 이상'], ['gim', 'g 는 모두 찾기, i 는 대문자도 영어로 보기, m 은 줄마다 보기']],
    hit: ['/^(?=.*[a-z])(?=.*\\d)(?=.*[^\\w\\s]).{8,}$/gim', 'jejutrip\njeju2026\njeju2026!\nRain 18, Seoul'],
    code: `const strong = /^(?=.*[a-z])(?=.*\\d)(?=.*[^\\w\\s]).{8,}$/gim;
const tries = \`jejutrip
jeju2026!
Rain 18, Seoul\`;

console.log(tries.match(strong));

const RULES = [
  [/.{8}/, '여덟 자 이상'],
  [/[a-z]/i, '영어'],
  [/\\d/, '숫자'],
  [/[^\\w\\s]/, '기호'],
];
const missing = (password) => {
  const left = RULES.filter(([rule]) => !rule.test(password));
  return left.map(([, name]) => name);
};
console.log(missing('jejutrip'), missing('jeju2026!'));`,
    see: ['html:pattern-password', 'html:input-password', 'make-password-strength', 'regex-lookahead', 'html:idea-password-ux', 'idea-password-hash'],
    kw: '패스워드 password 비번 비밀번호정규식 8자이상 특수문자포함 영문숫자조합 유효성검사',
  },
  {
    id: 'find-username', name: '아이디 규칙', ko: '영어 소문자와 숫자', cat: 'find', lv: 2, kind: 'make',
    easy: '소문자로 시작하고 소문자, 숫자, 밑줄로 된 4~16자 아이디인지 봐요. 가입 칸에서 쓸 수 있는 꼴인지 알려 줄 때 써요.',
    pro: '첫 글자를 따로 적어서 숫자나 밑줄로 시작하는 아이디를 걸러요. 첫 글자 하나에 {3,15} 를 더하니 모두 4~16자예요. 여기서는 여러 줄을 한꺼번에 보려고 g 와 m 을 붙였어요. 칸 하나를 볼 때는 둘 다 빼고 test() 를 써요. g 를 남기면 같은 아이디인데도 참과 거짓이 번갈아 나와요.',
    tips: [
      '벌써 누가 쓰는 아이디인지는 정규식이 몰라요. 서버에 물어봐요.',
      'admin, help 처럼 운영하는 사람으로 보이는 아이디는 목록을 두고 따로 막아요.',
    ],
    params: [['^', '줄의 처음'], ['[a-z]', '첫 글자는 영어 소문자'], ['[a-z\\d_]{3,15}', '이어서 소문자, 숫자, 밑줄이 세 자에서 열다섯 자'], ['$', '줄의 끝'], ['gm', 'g 는 모두 찾기, m 은 줄마다 처음과 끝을 보기']],
    hit: ['/^[a-z][a-z\\d_]{3,15}$/gm', 'bom_trip\n2026jeju\n가람\njeju2026'],
    code: `const idLine = /^[a-z][a-z\\d_]{3,15}$/gm;
const wanted = 'bom_trip\\n2026jeju\\n가람\\njeju2026';

console.log(wanted.match(idLine));

const TAKEN = ['jeju2026', 'admin'];
const check = (id) => {
  if (!/^[a-z][a-z\\d_]{3,15}$/.test(id)) return '쓸 수 없는 꼴이에요.';
  if (TAKEN.includes(id)) return '벌써 쓰는 아이디예요.';
  return '쓸 수 있어요.';
};
for (const id of ['bom_trip', '2026jeju', 'jeju2026']) {
  console.log(id, check(id));
}`,
    see: ['html:pattern-username', 'find-password', 'make-validate', 'why-regex-global', 'regex-start-end', 'html:auto-username'],
    kw: '유저네임 username id 아이디정규식 아이디중복 회원가입 영문숫자 글자수제한 유효성검사',
  },
  {
    id: 'find-id-number', name: '주민등록번호', ko: '뒷자리 가리기', cat: 'find', lv: 2, kind: 'make',
    easy: '글에 섞인 주민등록번호를 찾아 뒤의 여섯 자리를 가려요. 문의 글이나 기록에 실수로 남은 번호를 저장하기 전에 지울 때 써요.',
    pro: '앞의 여섯 자리는 태어난 날이고, 뒤의 첫 숫자 1~8 은 태어난 때와 성별, 외국인인지를 나타내요. 그래서 첫 숫자까지만 남기고 나머지는 별표로 바꿔요. 2020년 10월부터 새로 받는 번호는 뒤의 여섯 자리에 아무 뜻이 없어요. 옛날의 검사 셈으로는 진짜인지 가릴 수 없으니 꼴만 봐요.',
    tips: [
      '주민등록번호는 법이 정한 경우에만 받을 수 있어요. 본인이 동의해도 안 돼요(개인정보 보호법 제24조의2).',
      '화면에서만 가리면 보낸 값에는 그대로 남아요. 저장하기 전에 서버에서 가려요.',
      '붙여 쓴 열세 자리 수는 대개 걸려요. 상품 바코드가 섞인 글이면 하이픈이 있는 것만 찾게 좁혀요.',
    ],
    params: [['\\b', '바로 앞에 다른 숫자나 영어가 없는 자리'], ['(\\d{6}[- ]?[1-8])', '첫째 묶음, 남길 부분. 태어난 날 여섯 자리와 뒤의 첫 숫자'], ['\\d{6}\\b', '가릴 여섯 자리. 뒤에 숫자가 더 붙으면 안 돼요'], ['g', '글 전체에서 모두']],
    hit: ['/\\b(\\d{6}[- ]?[1-8])\\d{6}\\b/g', '이름 하늘, 번호 990230-1234567, 전화 010-1234-5678'],
    code: `const idNumber = /\\b(\\d{6}[- ]?[1-8])\\d{6}\\b/g;
// 2월 30일이라 세상에 없는 번호예요
const message = '환불해 주세요. 하늘, 990230-1234567, 010-1234-5678';

console.log(message.replace(idNumber, '$1******'));

const hasIdNumber = (text) => text.search(idNumber) >= 0;
if (hasIdNumber(message)) {
  console.log('주민등록번호를 지우고 올려 주세요.');
}
console.log(hasIdNumber('전화는 010-1234-5678 이에요.'));`,
    see: ['make-mask', 'find-phone', 'find-card-number', 'regex-dollar', 'string-replace', 'idea-devtools'],
    kw: '주민번호 주민등록 개인정보 마스킹 가리기 뒷자리 별표 외국인등록번호 정규식',
  },
  {
    id: 'find-car-number', name: '자동차 번호', ko: '12가 3456 꼴', cat: 'find', lv: 2, kind: 'make',
    easy: '12가 3456 이나 123호4567 같은 자동차 번호를 찾아요. 방문하는 차를 적은 글에서 번호만 모을 때 써요.',
    pro: '승용차 번호는 2019년 9월부터 앞이 세 자리로 늘었고, 전에 받은 두 자리 번호도 그대로 써요. 가운데 한글은 차의 쓰임이에요. 하, 허, 호는 빌려 타는 차이고, 바, 사, 아, 자는 택시와 버스 같은 영업용 차, 배는 택배 차예요. 나머지는 대개 개인과 회사의 차예요. 둘째 묶음을 꺼내 보면 쓰임을 가를 수 있어요.',
    tips: [
      '‘12월 2026년’ 처럼 숫자 사이에 한글 한 글자가 낀 말도 잡혀요. 번호판에 쓰는 글자만 늘어놓으면 줄어들어요.',
      '앞에 지역이 붙는 ‘서울 70바 1234’ 는 지역을 뺀 뒤쪽만 잡히고, 외교용 번호는 놓쳐요.',
    ],
    params: [['\\b(\\d{2,3})', '첫째 묶음, 앞의 두세 자리'], ['([가-힣])', '둘째 묶음, 쓰임을 나타내는 한글 한 글자'], ['\\s?', '빈칸은 있어도 되고 없어도 돼요'], ['(\\d{4})\\b', '셋째 묶음, 뒤의 네 자리'], ['g', '글 전체에서 모두']],
    hit: ['/\\b(\\d{2,3})([가-힣])\\s?(\\d{4})\\b/g', '우리 차 12가 3456, 빌린 차 123호4567, 3층 1024호, 버스 702번'],
    code: `const carNumber = /\\b(\\d{2,3})([가-힣])\\s?(\\d{4})\\b/g;
const parking = '12가 3456, 123호4567, 70바 1234, 3층 1024호';

for (const [, front, use, back] of parking.matchAll(carNumber)) {
  const kind = '하허호'.includes(use) ? '빌린 차' : '그 밖의 차';
  console.log(\`\${front}\${use} \${back}\`, kind);
}

const isCar = (text) => {
  return /^\\d{2,3}[가-힣]\\d{4}$/.test(text.replaceAll(' ', ''));
};
console.log(isCar('123가 4567'), isCar('가1234'));`,
    see: ['find-zip', 'find-phone', 'find-korean', 'regex-groups', 'regex-count', 'string-includes'],
    kw: '차량번호 차번호 번호판 주차 렌터카 차량번호정규식 car plate 유효성검사',
  },
  {
    id: 'find-card-number', name: '카드 번호', ko: '네 자리씩 띄우기', cat: 'find', lv: 2, kind: 'make',
    easy: '카드 번호를 네 자리씩 끊어서 사이에 빈칸을 넣어요. 칠해진 네 자리의 바로 뒤가 빈칸이 들어갈 자리예요.',
    pro: "숫자 네 개를 잡되 뒤에 숫자가 더 있을 때만 잡아요. (?=\\d) 가 없으면 맨 끝에도 빈칸이 붙어요. 바꿀 글 '$& ' 는 찾은 네 자리 뒤에 빈칸을 붙이라는 뜻이에요. 입력 칸에서는 숫자가 아닌 것을 먼저 지우고 나서 끊어요. 그래야 벌써 넣은 빈칸과 겹치지 않아요.",
    tips: [
      '카드 번호를 직접 받아서 저장하지 않아요. 결제 회사가 주는 입력 칸에 맡기면 번호가 우리 서버를 지나지 않아요.',
      '4, 6, 5 자리로 끊는 열다섯 자리 카드도 있어요. 이런 카드는 네 자리씩 끊으면 찍힌 꼴과 달라요.',
    ],
    params: [['\\d{4}', '숫자 네 자리'], ['(?=\\d)', '뒤에 숫자가 더 있는지 보기만 해요. 그래서 맨 끝은 빠져요'], ['g', '글 전체에서 모두']],
    hit: ['/\\d{4}(?=\\d)/g', '카드 4242424242424242, 방 번호 1204'],
    code: `const four = /\\d{4}(?=\\d)/g;
const spaced = (text) => {
  const digits = text.replace(/\\D/g, '').slice(0, 16);
  return digits.replace(four, '$& ');
};

// 결제 회사가 시험용으로 알려 둔 번호예요
console.log(spaced('4242424242424242'));
console.log(spaced('4242-4242-42'));
console.log(spaced('378282246310005'));

console.log(\`[\${'42424242'.replace(/\\d{4}/g, '$& ')}]\`);`,
    see: ['find-digits-only', 'find-comma', 'regex-lookahead', 'make-mask', 'make-chunk', 'html:auto-cc'],
    kw: '신용카드 체크카드 카드번호하이픈 네자리씩끊기 4자리마다 띄어쓰기 끊어쓰기 계좌번호 정규식',
  },
  {
    id: 'find-flight', name: '항공편 번호', ko: '두 글자와 숫자', cat: 'find', lv: 2, kind: 'make',
    easy: '여행 일정에서 ZZ1234 같은 항공편 번호를 찾아요. 앞의 두 글자는 항공사이고, 뒤의 숫자는 그 회사가 붙인 편 번호예요.',
    pro: '항공사를 나타내는 두 글자는 영어 둘일 때가 많고, 영어와 숫자가 하나씩 섞인 것도 있어요. 둘 다 숫자인 것은 없어서 세 갈래로 나눠 적었어요. 편 번호는 한 자리에서 네 자리까지예요. 꺼낸 다음 빈칸을 없애고 한 꼴로 맞춰 두면 찾거나 견주기 쉬워요.',
    tips: [
      '‘PM 10시’ 나 ‘A4 2장’ 도 잡혀요. 숫자를 {3,4} 로 좁히면 줄어들지만, 한두 자리 편 번호를 놓쳐요.',
      '두 항공사가 비행기 하나를 함께 팔면 번호가 둘이에요. 번호가 달라도 같은 비행기일 수 있어요.',
    ],
    params: [['\\b', '바로 앞에 다른 숫자나 영어가 없는 자리'], ['([A-Z]{2}|[A-Z]\\d|\\d[A-Z])', '첫째 묶음, 항공사. 영어 둘이거나 영어와 숫자 하나씩'], ['\\s?', '빈칸은 있어도 되고 없어도 돼요'], ['(\\d{1,4})\\b', '둘째 묶음, 편 번호. 한 자리에서 네 자리'], ['g', '글 전체에서 모두']],
    hit: ['/\\b([A-Z]{2}|[A-Z]\\d|\\d[A-Z])\\s?(\\d{1,4})\\b/g', '갈 때 ZZ1234, 올 때 ZZ 215, 좌석 12A, 게이트 7'],
    code: `const flight = /\\b([A-Z]{2}|[A-Z]\\d|\\d[A-Z])\\s?(\\d{1,4})\\b/g;
const ticket = '갈 때 zz1234, 올 때 ZZ 215, 좌석 12A';

const found = ticket.toUpperCase().matchAll(flight);
console.log([...found].map(([, airline, number]) => airline + number));

console.log(ticket.replace(flight, '$1$2'));

console.log('PM 10시에 A4 2장'.match(flight));`,
    see: ['find-time', 'find-date', 'regex-or', 'regex-groups', 'string-match-all', 'find-coordinate'],
    kw: '비행기 편명 항공권 공항 비행편 항공사코드 flight number 정규식',
  },
  {
    id: 'find-coordinate', name: '위도와 경도', ko: '소수 둘로 적은 위치', cat: 'find', lv: 2, kind: 'make', since: 2023,
    easy: '33.4996, 126.5312 처럼 소수 둘로 적은 위치를 찾아요. 지도에서 복사해 온 글에서 위도와 경도를 꺼낼 때 써요.',
    pro: '앞이 위도, 뒤가 경도예요. 위도는 -90 에서 90, 경도는 -180 에서 180 까지인데 정규식은 자릿수만 봐요. 그래서 99.9, 200.1 도 통과하니 꺼낸 다음 범위를 확인해요. 맨 앞의 (?<![\\d.]) 는 133.5 의 33.5 처럼 더 긴 수의 중간에서 시작하지 않게 해요. 이 뒤 보기는 사파리 16.4(2023년)부터 돼요.',
    tips: [
      '‘4.5, 3.8’ 처럼 나란히 적은 별점도 잡혀요. 자릿수가 긴 것만 찾으려면 소수점 뒤의 + 를 {3,} 으로 바꿔요.',
      '경도를 먼저 적는 곳도 있어요(GeoJSON). 지도에 엉뚱한 바다가 나오면 차례부터 봐요.',
      '소수 넷째 자리가 10m 쯤이에요. 집처럼 감추고 싶은 곳은 둘째 자리까지만 남겨요.',
    ],
    params: [['(?<![\\d.])', '더 긴 수의 중간이 아닌 자리'], ['(-?\\d{1,2}\\.\\d+)', '첫째 묶음, 위도. 소수점이 꼭 있어야 해요'], [',\\s*', '쉼표. 뒤에 빈칸이 있어도 돼요'], ['(-?\\d{1,3}\\.\\d+)', '둘째 묶음, 경도'], ['g', '글 전체에서 모두']],
    hit: ['/(?<![\\d.])(-?\\d{1,2}\\.\\d+),\\s*(-?\\d{1,3}\\.\\d+)/g', '시청 33.4996, 126.5312 / 공항 33.5070,126.4929 / 별점 4.5'],
    code: `const place = /(?<![\\d.])(-?\\d{1,2}\\.\\d+),\\s*(-?\\d{1,3}\\.\\d+)/g;
const note = '시청 33.4996, 126.5312 / 공항 33.5070,126.4929';

for (const [, lat, lng] of note.matchAll(place)) {
  console.log({ lat: Number(lat), lng: Number(lng) });
}

const isPlace = (lat, lng) => Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
for (const [text, lat, lng] of '33.5, 126.5 / 99.9, 200.1'.matchAll(place)) {
  console.log(text, isPlace(lat, lng));
}`,
    see: ['geolocation', 'make-distance', 'find-number', 'string-match-all', 'regex-groups', 'html:iframe'],
    kw: '좌표 gps 위치 지도 위경도 lat lng latitude longitude 좌표추출 정규식',
  },
] satisfies JsEntry[]

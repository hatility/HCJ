// JS 항목: 웹과 서버 둘째 (서버와 자료, 끊김과 한도, 보안, 만들고 시험하고 올리는 일)
import type { JsEntry } from '../../types'

export default [
  {
    id: 'idea-api-paging', name: 'API 페이징', ko: '조금씩 이어 받기', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '자료가 만 개일 때 한꺼번에 주지 않고 스무 개씩 나눠 주는 방법이에요. 2쪽을 달라고 하거나, 마지막으로 받은 것 다음부터 달라고 해요.',
    pro: '쪽 번호로 나누면 원하는 쪽으로 바로 갈 수 있어요. 대신 그사이 앞에 새 글이 끼면 본 글이 다음 쪽에 또 나와요. 마지막으로 받은 것을 자리표(커서)로 삼으면 겹치거나 빠지지 않고, 뒤쪽을 달라고 해도 느려지지 않아요. 하지만 37쪽으로 바로 뛰지는 못해요. 게시판처럼 쪽을 고르는 화면에는 번호, 끝없이 내리는 화면에는 자리표가 어울려요. 응답에는 자료와 함께 다음 자리표를 담아 줘요.',
    tips: ['끝인지는 다음 자리표가 비었는지로 알아봐요. 온 개수가 적다고 끝이라고 믿으면 틀릴 수 있어요.', '한 번에 주는 개수에는 한도가 있어요. 만 개를 달라고 적어도 백 개만 오는 API 가 많아요.', '전부 모아야 한다면 한 쪽을 받고 나서 다음 쪽을 불러요. 한꺼번에 부르면 요청 한도에 걸려요.'],
    code: `const cities = ['서울', '부산', '제주', '강릉', '전주'];

// 마지막으로 받은 것 다음부터 두 개를 줘요
function page(list, last) {
  const start = list.indexOf(last) + 1;
  return list.slice(start, start + 2);
}

console.log(page(cities, '부산'));

function server(after) {
  const items = page(cities, after);
  const more = items.at(-1) !== cities.at(-1);
  return { items, next: more ? items.at(-1) : null };
}

let after = null;
do {
  const { items, next } = server(after);
  console.log('받음', items, '다음 자리표', next);
  after = next;
} while (after);`,
    see: ['idea-rest-api', 'make-load-more', 'make-paginate', 'intersection-observer', 'url-search-params', 'idea-rate-limit'],
    kw: '페이지네이션 pagination 페이징 커서 cursor offset limit 무한 스크롤 다음 페이지 더 불러오기 글이 중복으로 나옴',
  },
  {
    id: 'idea-client-server', name: '클라이언트와 서버', ko: '부탁하는 쪽과 답하는 쪽', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '웹은 부탁하는 쪽과 답하는 쪽으로 나뉘어요. 브라우저가 부탁하는 클라이언트고, 자료를 갖고 답하는 컴퓨터가 서버예요. 클라이언트가 먼저 물어야 서버가 답해요.',
    pro: '브라우저에서 도는 코드는 쓰는 사람이 모두 볼 수 있고 고칠 수도 있어요. 그래서 값이나 권한을 정하는 일은 서버에서 해요. 입력 검사는 양쪽에서 해요. 브라우저의 검사는 빨리 알려 주려는 것이고, 서버의 검사는 속지 않으려는 것이에요. 서버도 결국 프로그램이라, 만드는 동안에는 내 컴퓨터에서 브라우저와 함께 돌려 봐요. 서버가 먼저 말을 걸어야 한다면 WebSocket 이나 푸시를 써요.',
    tips: ['브라우저가 보낸 가격은 믿지 않아요. 서버가 갖고 있는 가격표로 다시 셈해요.', 'HTML 파일을 두 번 눌러 열면 서버 없이 파일을 바로 읽은 거예요. 그래서 모듈이나 fetch 가 막힐 수 있어요.', '안 될 때는 네트워크 탭부터 봐요. 요청이 안 나갔으면 브라우저 쪽, 답이 이상하면 서버 쪽을 봐요.'],
    code: `const request = { city: '제주', people: 2, price: 0 };
const prices = { 제주: 59800, 부산: 48000 };

// 받은 price 는 보지 않고 서버의 가격표로 셈해요
function server({ city, people }) {
  const known = Object.hasOwn(prices, city);
  if (!known || !(people > 0)) return { status: 400 };
  return { status: 200, total: prices[city] * people };
}

console.log(server(request));
console.log(server({ city: '제주', people: -3 }));
console.log(server({ city: '부산', people: 3, price: 10 }));`,
    see: ['idea-http', 'idea-backend', 'idea-localhost', 'idea-rest-api', 'websocket', 'fetch'],
    kw: 'client server 클라이언트 서버 차이 서버가 뭐야 브라우저 서버 요청 응답 서버에서 검사 가격 조작 막기',
    mdn: 'Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview',
  },
  {
    id: 'idea-backend', name: '프런트엔드와 백엔드', ko: '앞쪽 일과 뒤쪽 일', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '눈에 보이는 쪽이 프런트엔드, 그 뒤에서 자료를 맡는 쪽이 백엔드예요. 프런트엔드는 브라우저에서 돌고 백엔드는 서버에서 돌아요. 둘은 요청과 응답으로 이야기해요.',
    pro: '프런트엔드는 HTML, CSS, JS 로 화면을 그리고 누른 일을 받아요. 백엔드는 로그인을 확인하고, 규칙대로 셈하고, 데이터베이스에 저장해요. 백엔드는 JS 말고도 Python, Java, PHP, Go 로 많이 짜요. 둘 사이의 약속이 API 예요. 어느 주소로 무엇을 보내면 무엇이 오는지 먼저 정해 두면, 따로 만들어도 맞물려요. 둘 다 하는 것을 풀스택이라고 불러요.',
    tips: ['백엔드가 아직 없으면 가짜 자료를 배열로 두고 화면부터 만들어요. 나중에 그 자리만 fetch 로 바꿔요.', '나만 쓰는 할 일 목록은 localStorage 로 넉넉해요. 여러 사람이 같은 것을 봐야 할 때 백엔드가 필요해요.', '비밀번호 확인이나 가격 셈을 프런트엔드에 두면 누구나 고칠 수 있어요. 그런 일은 뒤쪽에 둬요.'],
    code: `const jobs = ['지도 그리기', '비밀번호 확인', '단추 누르기', '예약 저장'];

// 비밀을 다루거나 모두의 자료를 바꾸는 일은 뒤쪽이 맡아요
const side = (job) => (/비밀번호|저장/.test(job) ? '뒤쪽' : '앞쪽');
console.log(jobs.map(side));

const seats = { 제주: 3, 부산: 0 };

// 뒤쪽은 자료를 주고, 앞쪽은 받은 자료를 보일 글로 바꿔요
const back = (city) => ({ city, left: seats[city] });
const front = ({ city, left }) =>
  left > 0 ? \`\${city} \${left}자리 남음\` : \`\${city} 매진\`;

console.log(front(back('제주')));
console.log(front(back('부산')));`,
    see: ['idea-client-server', 'idea-database', 'idea-node-js', 'idea-rest-api', 'idea-framework', 'html:idea-hosting'],
    kw: 'frontend backend 프론트엔드 백엔드 차이 풀스택 full stack 서버 개발 화면 개발 무엇부터 배우나 API 약속',
    mdn: 'Learn_web_development/Extensions/Server-side/First_steps/Introduction',
  },
  {
    id: 'idea-database', name: '데이터베이스', ko: '꺼내 쓰기 좋은 저장소', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '많은 자료를 잃지 않게 담아 두고, 필요한 것만 빨리 꺼내는 프로그램이에요. 엑셀의 표처럼 줄과 칸으로 담는 것이 가장 흔해요. 여러 사람이 함께 고쳐도 엉키지 않게 도와줘요.',
    pro: '표로 담는 것을 관계형이라고 하고 SQL 이라는 말로 물어요. PostgreSQL, MySQL, SQLite 가 그래요. JSON 같은 문서 꼴로 담는 것도 있어요. 줄마다 겹치지 않는 번호(기본 키)를 붙이고, 다른 표에서는 그 번호로 가리켜요. 자주 찾는 칸에 색인을 만들어 두면 처음부터 훑지 않아도 돼요. 자리 하나를 줄이고 예약 한 줄을 더하는 일처럼 둘 다 되거나 둘 다 안 되어야 하는 일은 트랜잭션으로 묶어요.',
    tips: ['브라우저에서 데이터베이스로 바로 잇지 않아요. 접속 비밀번호가 드러나니 서버를 사이에 둬요.', '처음이라면 SQLite 로 시작해 봐요. 파일 하나가 데이터베이스라서 따로 켜 둘 프로그램이 없어요.', '백업은 받아 두는 것으로 끝나지 않아요. 한 번은 되살려 봐야 쓸 수 있는 백업인지 알아요.'],
    code: `const trips = [
  { id: 1, city: '제주' },
  { id: 2, city: '부산' },
  { id: 3, city: '제주' },
];

// SQL 로는 SELECT * FROM trips WHERE city = '제주'
const inJeju = (trip) => trip.city === '제주';
console.log(trips.filter(inJeju));

// 색인: 도시마다 미리 모아 두면 처음부터 훑지 않아요
const byCity = Map.groupBy(trips, (trip) => trip.city);
console.log(byCity.get('부산'));`,
    see: ['idea-sql-injection', 'indexed-db', 'map-group-by', 'idea-backend', 'idea-json', 'idea-race-condition'],
    kw: 'database DB 디비 SQL 에스큐엘 MySQL PostgreSQL SQLite 자료 저장 서버에 저장 테이블 기본 키 인덱스 트랜잭션',
    mdn: 'Glossary/Database',
  },
  {
    id: 'idea-node-js', name: 'Node.js', ko: '브라우저 밖의 JS', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: 'JS 를 브라우저 없이 컴퓨터에서 바로 돌리는 프로그램이에요. 터미널에 node trip.js 라고 치면 그 파일이 돌아요. 서버를 만들거나 파일을 한꺼번에 고치는 일에 써요.',
    pro: '크롬에 든 V8 엔진에 파일과 네트워크를 다루는 모듈을 붙였어요. 파일은 node:fs, 경로는 node:path 에서 불러와요. fetch 와 URL 은 브라우저에서 쓰던 대로 쓰지만, 화면이 없으니 document 와 window 는 없어요. npm, 번들러, 린터 같은 웹 개발 도구도 거의 Node.js 위에서 돌아요. 비슷한 일을 하는 것으로 Deno 와 Bun 이 있어요.',
    tips: ['처음 받을 때는 LTS 라고 적힌 것을 골라요. 오래 고쳐 주기로 한 판이에요.', 'document is not defined 가 나오면 브라우저에서 돌 코드를 Node.js 로 돌린 거예요.', '터미널에 node -v 를 치면 깔린 판이 나와요. 판이 낮으면 새 문법에서 오류가 나요.'],
    code: `const argv = ['node', 'trip.js', '제주', '3'];

// 터미널에 친 말에서 앞의 둘은 프로그램과 파일 이름이에요
function run([, , city, days]) {
  return \`\${city} \${Number(days) - 1}박 \${days}일\`;
}

console.log(run(argv));

// 같은 코드가 지금 어디에서 도는지 봐요
const place = typeof process === 'undefined' ? '브라우저' : 'Node.js';
console.log('도는 곳', place);`,
    see: ['vs-node-browser', 'idea-js-engine', 'idea-npm', 'idea-package-json', 'idea-secret-key', 'idea-backend'],
    kw: '노드 노드제이에스 nodejs 설치 LTS 터미널에서 JS 실행 서버 만들기 document is not defined 런타임 Deno Bun process',
    mdn: 'Glossary/Node.js',
  },
  {
    id: 'idea-serverless', name: '서버리스', ko: '부를 때만 도는 함수', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '서버를 늘 켜 두지 않고, 요청이 올 때만 함수를 깨워 돌리는 방식이에요. 서버가 없는 것이 아니라 켜고 늘리는 일을 남이 맡아 줘요. 나는 함수만 올려요.',
    pro: '요청이 몰리면 같은 함수를 여러 벌 띄우고, 없으면 모두 내려요. 한참 쉬다 처음 부르면 띄우는 데 시간이 걸려요. 이것을 콜드 스타트라고 해요. 함수는 언제든 내려가니 변수나 파일에 적어 둔 것이 남아 있다고 믿지 않아요. 남길 것은 데이터베이스에 담아요. 한 번에 도는 시간에도 한도가 있어서, 영상을 바꾸는 긴 일이나 계속 이어 두는 연결에는 잘 맞지 않아요.',
    tips: ['브라우저에 둘 수 없는 API 키를 감추는 데 좋아요. 함수가 대신 부르고 답만 돌려줘요.', '쓴 만큼 돈을 내는 곳이 많아요. 잘못 짠 반복이 끝없이 부르지 않게 한도와 알림부터 걸어 둬요.', '함수마다 데이터베이스에 따로 이으면 연결 수가 금세 넘쳐요. 연결을 모아 나눠 쓰는 것을 사이에 둬요.'],
    code: `const visits = [0, 20, 0, 130];

// 한 벌이 50명을 맡는다면 때마다 몇 벌이 떠 있을지 셈해요
const copies = (people) => \`\${Math.ceil(people / 50)}벌\`;
console.log(visits.map(copies));

// 올리는 것은 요청을 받아 응답을 돌려주는 함수 하나예요
function handler(request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get('city') ?? '서울';
  return Response.json({ city, temp: 18 });
}

const request = new Request('https://trip.example/api?city=제주');
handler(request).json().then((body) => console.log(body));`,
    see: ['idea-backend', 'idea-cdn', 'idea-secret-key', 'idea-deploy', 'idea-rate-limit', 'html:idea-hosting'],
    kw: 'serverless 서버 없이 클라우드 함수 cloud function 엣지 함수 edge function 람다 콜드 스타트 cold start 서버 관리 안 하기',
  },
  {
    id: 'idea-ip-port', name: 'IP 주소와 포트', ko: '컴퓨터 번지와 문 번호', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: 'IP 주소는 인터넷에서 컴퓨터를 찾는 번호예요. 포트는 그 컴퓨터 안에서 어느 프로그램으로 갈지 정하는 번호예요. 192.168.0.5:3000 에서 콜론 앞이 주소, 뒤가 포트예요.',
    pro: 'IPv4 주소는 0 부터 255 까지의 수 네 개라서 모두 43억 개쯤이에요. 모자라서 훨씬 긴 IPv6 를 함께 써요. 192.168. 이나 10. 으로 시작하는 주소는 집이나 회사 안에서만 통해서 밖에서는 찾아올 수 없어요. 포트는 65535 까지 있어요. http 는 80, https 는 443 이 기본이라 주소에 적지 않아도 돼요. 포트가 다르면 출처도 다른 것으로 쳐서 CORS 에 걸려요.',
    tips: ['같은 와이파이의 휴대폰에서 보려면 localhost 대신 192.168. 로 시작하는 주소를 쳐요. 서버도 밖에서 들어올 수 있게 켜요.', '포트가 이미 쓰이고 있다(EADDRINUSE)고 나오면 앞에 켜 둔 서버가 살아 있을 때가 많아요. 끄거나 다른 번호로 켜요.', 'IP 주소만으로 누구인지는 알 수 없어요. 여러 사람이 한 주소를 함께 쓰기도 하고, 주소가 바뀌기도 해요.'],
    code: `const address = '192.168.0.5:3000';

function read(text) {
  const [ip, port] = text.split(':');
  return { ip, port: Number(port) };
}

console.log(read(address));

// 집이나 회사 안에서만 통하는 주소인지 봐요
const isPrivate = (ip) =>
  /^(10|192\\.168|172\\.(1[6-9]|2\\d|3[01]))\\./.test(ip);
console.log(isPrivate('192.168.0.5'), isPrivate('203.0.113.7'));

const count = (256 ** 4).toLocaleString('ko-KR');
console.log(\`IPv4 주소는 모두 \${count}개\`);`,
    see: ['idea-localhost', 'idea-dns', 'idea-same-origin', 'idea-https', 'html:idea-url-parts', 'html:idea-domain', 'header-forwarded-for'],
    kw: '아이피 IP address 포트 port 포트 번호 3000 8080 EADDRINUSE 이미 사용 중 내 아이피 휴대폰에서 localhost 보기 192.168',
    mdn: 'Glossary/IP_Address',
  },
  {
    id: 'idea-rate-limit', name: '요청 한도', ko: '정해진 횟수만 받기', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '한 사람이 정해진 시간에 보낼 수 있는 요청의 수를 막아 두는 것이에요. 넘으면 서버가 429 를 돌려줘요. 서버가 버티게 하고, 비밀번호를 마구 대 보는 것도 막아요.',
    pro: '가장 쉬운 방법은 1분마다 횟수를 0 으로 되돌리는 거예요. 다만 1분이 바뀌는 앞뒤로 몰아 보내면 잠깐 사이에 두 배가 들어와요. 그래서 토큰 버킷을 많이 써요. 주머니에 표를 조금씩 채우고 요청마다 한 장씩 꺼내다가, 표가 없으면 돌려보내요. 누가 보냈는지는 로그인한 사용자나 API 키로 알아보고, 없으면 IP 로 봐요. 응답의 Retry-After 헤더에 몇 초 뒤에 오라고 적어 주면 부르는 쪽이 맞춰 기다려요.',
    tips: ['429 를 받고 바로 다시 부르면 더 오래 막히기도 해요. Retry-After 만큼 쉬고, 없으면 쉬는 시간을 늘려 가며 불러요.', '검색 칸은 글자마다 부르지 말고, 디바운스로 손이 멈췄을 때 한 번만 불러요.', '로그인과 인증 번호 확인에는 꼭 걸어요. 여섯 자리 번호는 백만 가지뿐이라 끝없이 대 보면 맞아요.'],
    code: `const bag = { size: 3, tickets: 3, time: 0 };

// 1초에 한 장씩 차고, 요청마다 한 장씩 꺼내요
function ask(now) {
  const filled = bag.tickets + (now - bag.time);
  bag.tickets = Math.min(bag.size, filled);
  bag.time = now;
  if (bag.tickets < 1) return 429;
  bag.tickets -= 1;
  return 200;
}

// 0초에 네 번, 1초와 5초에 한 번씩 보내요
const times = [0, 0, 0, 0, 1, 5];
console.log(times.map(ask));
console.log('남은 표', bag.tickets);`,
    see: ['http-429', 'header-retry-after', 'idea-backoff', 'debounce', 'idea-two-factor', 'idea-api-key'],
    kw: 'rate limit 레이트 리밋 호출 제한 API 제한 429 Too Many Requests 토큰 버킷 token bucket 하루 몇 번 요청 너무 많음 쿼터',
    mdn: 'Glossary/Rate_limit',
  },
  {
    id: 'idea-backoff', name: '지수 백오프', ko: '점점 늦게 다시 부르기', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '실패하면 1초, 2초, 4초처럼 쉬는 시간을 두 배씩 늘리며 다시 해 보는 방법이에요. 쉬지 않고 두드리면 겨우 일어나려는 서버를 다시 쓰러뜨려요.',
    pro: '두 배씩 늘리되 30초쯤에서 더 늘지 않게 끝을 정하고, 한번 성공하면 처음 시간으로 되돌려요. 서버가 꺼지면 모두가 같은 때 끊기고 같은 때 다시 이으려고 해요. 쉬는 시간에 무작위를 섞어 흩어 놓으면 몰리지 않아요. 이것을 지터라고 해요. 끊긴 WebSocket 을 다시 잇거나, 못 보낸 것을 다시 보내거나, 다 됐는지 되풀이해 물을 때 써요. 400 이나 404 처럼 다시 해도 똑같을 오류에는 쓰지 않아요.',
    tips: ['사람이 다시 하기 단추를 누르면 기다리지 않고 바로 해요. 쉬는 시간은 저절로 다시 할 때만 둬요.', '몇 초 뒤에 다시 하는지 보여 줘요. 인터넷이 돌아왔다는 online 이벤트가 오면 남은 시간은 건너뛰어요.', '몇 번까지 할지도 정해요. 끝까지 안 되면 알리고 멈춰요.'],
    code: `const tries = [0, 1, 2, 3, 4, 5];
const wait = (count) => \`\${Math.min(30, 2 ** count)}초\`;
console.log(tries.map(wait));

// 천 명이 함께 끊겼을 때, 가장 붐빈 1초에 몇 명이 오는지 봐요
function crowd(delay) {
  const seconds = Array.from({ length: 1000 }, () => Math.floor(delay()));
  const groups = Map.groupBy(seconds, (second) => second);
  return Math.max(...[...groups.values()].map((people) => people.length));
}

console.log('모두 8초 뒤에', crowd(() => 8));
console.log('8초 안에서 무작위로', crowd(() => Math.random() * 8));`,
    see: ['fetch-retry', 'idea-rate-limit', 'header-retry-after', 'websocket', 'event-online', 'idea-idempotent'],
    kw: 'exponential backoff 백오프 지터 jitter 재시도 간격 다시 연결 reconnect 웹소켓 끊김 재접속 폴링 간격 늘리기 서버 과부하',
  },
  {
    id: 'idea-offline-first', name: '오프라인 우선', ko: '끊겨도 되는 사이트', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '인터넷이 끊겨도 보고 적을 수 있게 만드는 방법이에요. 먼저 내 기기에 담아 둔 것으로 보여 주고, 적은 것도 기기에 담아요. 이어지면 그때 서버에 보내요.',
    pro: '페이지와 그림은 서비스 워커가 캐시에 담아 두고, 적은 글은 IndexedDB 에 담아요. 보낼 것은 따로 쌓아 두었다가 이어지면 차례로 보내요. 같은 것이 두 번 가도 괜찮게 id 를 기기에서 미리 붙여요. 가장 어려운 곳은 두 기기에서 같은 것을 고쳤을 때예요. 나중 것이 이기게 할지, 둘 다 남겨 고르게 할지 먼저 정해요. 지하철이나 비행기, 산속에서 여는 사이트라면 해 볼 만해요.',
    tips: ['아직 못 보낸 것이 몇 개인지 늘 보여 줘요. 서버에 저장된 줄 알고 기기를 바꾸는 일을 막아요.', '브라우저는 자리가 모자라면 담아 둔 것을 지울 수 있어요. navigator.storage.persist() 로 남겨 달라고 부탁해요.', 'navigator.onLine 이 true 여도 서버까지 이어졌다는 뜻은 아니에요. 보내 보고 실패하면 그대로 남겨 둬요.'],
    code: `const signal = ['이어짐', '끊김', '끊김', '이어짐'];
const waiting = [];
const sent = [];

// 언제나 기기에 먼저 담고, 이어져 있을 때만 모아서 보내요
function write(line, i) {
  waiting.push(\`메모 \${i + 1}\`);
  if (line === '끊김') return '담아 둠';
  const count = waiting.length;
  sent.push(...waiting.splice(0));
  return \`\${count}개 보냄\`;
}

console.log(signal.map(write));
console.log('서버에 간 것', sent);`,
    see: ['service-worker', 'indexed-db', 'cache-api', 'idea-pwa', 'event-online', 'idea-idempotent'],
    kw: 'offline first 오프라인 퍼스트 인터넷 없이 끊겨도 되게 비행기 모드 동기화 sync 로컬 우선 local first 나중에 보내기',
    mdn: 'Web/Progressive_web_apps/Guides/Offline_and_background_operation',
  },
  {
    id: 'idea-graphql', name: 'GraphQL', ko: '필요한 칸만 달라고 하기', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '받고 싶은 칸의 이름을 적어 보내면 그 칸만 돌려주는 API 방식이에요. 도시 이름과 기온만 필요하면 둘만 적어요. 여러 가지 자료도 요청 하나로 함께 받아요.',
    pro: 'REST 는 주소마다 주는 자료가 정해져 있어서 남거나 모자랄 때가 있어요. GraphQL 은 주소가 하나고, 무엇을 받을지 요청에 적어요. 서버는 줄 수 있는 칸과 그 타입을 스키마로 적어 둬요. 읽는 것은 query, 바꾸는 것은 mutation 이라고 해요. 대신 서버가 할 일이 늘어요. 끝없이 파고드는 요청을 막아야 하고, 주소가 하나라 HTTP 캐시를 쓰기도 까다로워요. 화면이 몇 개뿐인 사이트라면 REST 로 넉넉해요.',
    tips: ['오류가 나도 HTTP 상태는 200 일 때가 많아요. response.ok 만 보지 말고 응답에 errors 가 있는지 봐요.', '부르는 것은 그냥 fetch 예요. 적은 글을 query 에 담아 POST 로 보내면 답은 data 에 담겨 와요.', '화면에 쓰지 않는 칸은 적지 않아요. 모두 달라고 하면 이 방식을 쓰는 뜻이 없어요.'],
    code: `const jeju = { city: '제주', temp: 18, sky: '비', wind: 7 };

// 적어 보낸 이름의 칸만 골라 줘요
function answer(data, query) {
  const names = query.match(/\\w+/g);
  return Object.fromEntries(names.map((name) => [name, data[name]]));
}

console.log(answer(jeju, '{ city temp }'));

// 서버에 보낼 때는 적은 글을 JSON 에 담아요
const body = JSON.stringify({ query: '{ city temp }' });
console.log('POST', body);`,
    see: ['idea-rest-api', 'idea-json', 'idea-http-methods', 'fetch', 'idea-api-paging', 'idea-typescript'],
    kw: '그래프큐엘 graph query language 쿼리 뮤테이션 mutation 스키마 schema REST 차이 필요한 데이터만 오버페칭 아폴로',
  },
  {
    id: 'idea-sql-injection', name: 'SQL 인젝션', ko: '입력이 명령이 되는 사고', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '사용자가 적은 글을 SQL 문장에 그대로 이어 붙이면, 그 글이 명령으로 바뀌어 남의 자료까지 꺼내거나 지우는 사고예요. 문장과 값을 따로 보내면 막을 수 있어요.',
    pro: '이름 칸에 따옴표가 든 글을 적으면 값이 거기서 끝나고, 그 뒤가 명령으로 읽혀요. 막는 방법은 값이 들어갈 자리를 ? 나 $1 로 비워 둔 문장과 값을 따로 넘기는 거예요. 이것을 준비된 문장이라고 해요. 따옴표를 손으로 바꿔 넣는 방법은 빠뜨리기 쉬워서 권하지 않아요. 표 이름과 정렬할 칸은 이렇게 넘길 수 없으니 허락한 이름 가운데서만 골라요. 데이터베이스 계정에는 꼭 필요한 권한만 줘요.',
    tips: ['입력 칸만 조심하면 되는 것이 아니에요. 주소의 물음표 뒤, 쿠키, 헤더도 사용자가 고칠 수 있어요.', 'ORM 을 써도 raw 처럼 SQL 을 바로 적는 곳에서는 똑같이 뚫려요. 그 자리도 값을 따로 넘겨요.', '브라우저의 입력 검사로는 못 막아요. 서버로 바로 보내면 그만이니 서버에서 막아요.'],
    code: `const typed = "' OR '1'='1";

// 글을 이어 붙이면 따옴표 뒤가 명령이 되어 모두가 걸려요
const where = (name) => \`name = '\${name}'\`;
console.log(where(typed));

// 문장과 값을 따로 넘기면 무엇을 적어도 끝까지 값이에요
const query = (name) => ({ sql: 'name = ?', values: [name] });
console.log(query(typed));

// 정렬할 칸은 허락한 이름 가운데서만 골라요
const columns = new Map([['이름', 'name'], ['날짜', 'date']]);
const order = (pick) => \`ORDER BY \${columns.get(pick) ?? 'date'}\`;
console.log(order('이름'));
console.log(order('name DESC, password'));`,
    see: ['idea-database', 'idea-xss', 'idea-backend', 'idea-client-server', 'template-literal', 'idea-password-hash'],
    kw: '에스큐엘 인젝션 injection 주입 공격 해킹 준비된 문장 prepared statement 파라미터 바인딩 따옴표 입력 보안 OR 1=1',
    mdn: 'Glossary/SQL_Injection',
  },
  {
    id: 'idea-password-hash', name: '비밀번호 해시', ko: '되돌릴 수 없게 저장하기', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '비밀번호를 그대로 저장하지 않고, 되돌릴 수 없는 글자로 바꿔 저장하는 방법이에요. 로그인할 때는 적은 것을 똑같이 바꿔 보고 저장된 것과 같은지만 견줘요.',
    pro: '자료가 새더라도 비밀번호를 바로 알 수 없게 하려는 거예요. SHA-256 한 번으로는 모자라요. 너무 빨라서 흔한 비밀번호를 마구 대 볼 수 있어요. 그래서 일부러 느리게 만든 Argon2id, scrypt, bcrypt, PBKDF2 를 써요. 새로 만든다면 Argon2id 부터 봐요. 사람마다 다른 무작위 글자(소금)를 섞어서, 비밀번호가 같은 두 사람도 저장된 글은 달라요. 방법과 세기, 소금은 저장된 글 안에 함께 적혀 있어요.',
    tips: ['잊은 비밀번호를 그대로 메일로 보내 주는 곳은 되돌릴 수 있게 저장한 거예요. 거기서 쓴 비밀번호는 다른 곳에 쓰지 않아요.', 'bcrypt 는 72바이트까지만 봐요. 한글은 한 글자가 3바이트라서 24자를 넘으면 그 뒤는 확인에 쓰이지 않아요.', '직접 짜지 말고 널리 쓰는 꾸러미를 써요. 내 서버에서 한 번에 1초를 넘지 않는 세기로 골라요.'],
    code: `const saved =
  '$argon2id$v=19$m=19456,t=2,p=1$fzqcHlstSPYKkcN75NKPFQ' +
  '$QGMVCMqgf4lb2aAxuqFBoMKLDJHSEnBJ25usEXhPVQQ';

function read(text) {
  const [, name, , power, salt, hash] = text.split('$');
  return { 방법: name, 세기: power, 소금: salt, 해시: hash };
}

console.log(read(saved));

// 비밀번호가 같아도 소금이 다르니 해시가 달라요. 소금도 함께 저장해요
async function seal(password) {
  const { subtle } = crypto;
  const bytes = new TextEncoder().encode(password);
  const use = ['deriveBits'];
  const key = await subtle.importKey('raw', bytes, 'PBKDF2', false, use);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const rule = { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 600000 };
  const bits = await subtle.deriveBits(rule, key, 256);
  return btoa(String.fromCharCode(...new Uint8Array(bits)));
}

// crypto.subtle 은 https 나 localhost 에서만 있어요
if (crypto.subtle) {
  Promise.all([seal('umbrella-7'), seal('umbrella-7')])
    .then((two) => console.log('같은 비밀번호인데', two));
}`,
    see: ['idea-hash-encrypt', 'idea-two-factor', 'crypto-subtle', 'get-random-values', 'html:idea-password-ux', 'idea-cookie-session'],
    kw: '비밀번호 저장 password hashing 비번 암호화 bcrypt 비크립트 argon2 salt 솔트 소금 해시 회원가입 비밀번호 DB 저장',
    mdn: 'Web/Security/Authentication/Passwords',
  },
  {
    id: 'idea-two-factor', name: '2단계 인증', ko: '두 번 확인하는 로그인', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '비밀번호를 맞힌 뒤에 한 가지를 더 확인하는 로그인이에요. 휴대폰 앱에 뜬 여섯 자리 숫자를 적는 것이 흔해요. 비밀번호가 새도 휴대폰이 없으면 못 들어와요.',
    pro: '아는 것(비밀번호), 가진 것(휴대폰), 몸의 것(지문) 가운데 서로 다른 둘을 물어요. 앱의 여섯 자리는 서버와 나눠 가진 비밀과 지금 시각으로 셈한 수예요. 그래서 30초마다 바뀌고 인터넷이 없어도 나와요. 이것을 TOTP 라고 해요. 문자로 받는 번호는 전화번호를 빼앗기면 함께 뚫려서 앱보다 약해요. 둘 다 가짜 사이트에 적어 버리면 소용없어요. 패스키는 사이트 주소까지 맞아야 열려서 가짜 사이트에는 통하지 않아요.',
    tips: ['휴대폰을 잃어버릴 때를 위해 예비 코드를 처음에 보여 주고, 따로 적어 두라고 알려요.', '시계가 조금 어긋날 수 있어서 앞뒤 30초의 번호까지는 받아 줘요. 대신 틀린 횟수를 세어 몇 번 뒤에는 막아요.', '내가 로그인하지 않았는데 번호가 오면 비밀번호가 샜을 수 있어요. 번호를 남에게 알려 주지 말고 비밀번호부터 바꿔요.'],
    code: `const tries = [
  { password: false, code: true },
  { password: true, code: false },
  { password: true, code: true },
];
const enter = (now) => (now.password && now.code ? '열려요' : '막아요');
console.log(tries.map(enter));

// 앱과 서버가 나눠 가진 비밀과 시각으로 여섯 자리를 셈해요
async function totp(secret, seconds) {
  const { subtle } = crypto;
  const time = new DataView(new ArrayBuffer(8));
  time.setUint32(4, Math.floor(seconds / 30));
  const bytes = new TextEncoder().encode(secret);
  const rule = { name: 'HMAC', hash: 'SHA-1' };
  const key = await subtle.importKey('raw', bytes, rule, false, ['sign']);
  const mac = new DataView(await subtle.sign('HMAC', key, time));
  const start = mac.getUint8(19) & 15;
  const number = mac.getUint32(start) & 0x7fffffff;
  return String(number % 1000000).padStart(6, '0');
}

const secret = '12345678901234567890';
if (crypto.subtle) {
  Promise.all([totp(secret, 59), totp(secret, 60)])
    .then((codes) => console.log('59초와 60초의 번호', codes));
}`,
    see: ['passkey', 'idea-password-hash', 'html:make-otp', 'html:auto-one-time-code', 'idea-rate-limit', 'idea-oauth'],
    kw: '2FA 투팩터 two factor MFA OTP 오티피 인증 앱 여섯 자리 번호 TOTP 문자 인증 예비 코드 이중 인증 로그인 보안',
    mdn: 'Web/Security/Authentication/OTP',
  },
  {
    id: 'idea-secret-key', name: '환경 변수', ko: '비밀을 코드 밖에 두기', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '비밀번호나 API 키처럼 감춰야 하는 값을 코드에 적지 않고, 프로그램을 켤 때 밖에서 넣어 주는 값이에요. 코드를 남에게 보여 줘도 비밀은 따라가지 않아요.',
    pro: '.env 라는 파일에 이름=값 꼴로 적고, Node.js 에서는 process.env 로 읽어요. node --env-file=.env 로 켜면 꾸러미를 따로 깔지 않아도 돼요. .env 는 Git 에 올리지 않고, 이름만 적은 .env.example 을 대신 올려서 무엇을 채워야 하는지 알려요. 내 컴퓨터와 진짜 서버가 서로 다른 데이터베이스를 보게 할 때도 써요. 브라우저로 내려가는 코드에는 비밀을 담을 수 없어요. 빌드할 때 그 자리에 값이 그대로 적혀요.',
    tips: ["읽은 값은 모두 문자열이에요. 'false' 도 참으로 치니 === 'true' 처럼 견줘서 써요.", '꼭 있어야 하는 값이 빠졌으면 켤 때 바로 멈추게 해요. 나중에 누가 예약하다가 알게 되는 것보다 나아요.', '로그에 process.env 를 통째로 찍지 않아요. 로그를 보는 사람 모두에게 비밀이 새요.'],
    code: `const file = \`PORT=3000
DEBUG=false
DB_PASSWORD=umbrella-7\`;

function read(text) {
  const pairs = [...text.matchAll(/^(\\w+)=(.*)$/gm)];
  return Object.fromEntries(pairs.map(([, name, value]) => [name, value]));
}

console.log(read(file));

const env = read(file);
console.log('그냥 보면', env.DEBUG ? '켜짐' : '꺼짐');
console.log('견줘 보면', env.DEBUG === 'true' ? '켜짐' : '꺼짐');

// 켤 때 빠진 것이 없는지 먼저 봐요
const needed = ['PORT', 'DB_PASSWORD', 'MAP_KEY'];
console.log('빠진 것', needed.filter((name) => !env[name]));`,
    see: ['idea-api-key', 'idea-node-js', 'idea-git', 'idea-deploy', 'idea-serverless', 'idea-ci-cd'],
    kw: 'env 닷엔브 .env environment variable process.env 시크릿 secret 비밀 키 숨기기 API 키 숨기기 dotenv 설정 값 undefined 로 나옴',
  },
  {
    id: 'idea-hash-encrypt', name: '해시와 암호화', ko: '되돌릴 수 있는지의 차이', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '암호화는 열쇠가 있으면 원래 글로 되돌릴 수 있어요. 해시는 아무도 되돌릴 수 없어요. 다시 읽어야 하면 암호화, 같은지만 보면 되면 해시를 써요.',
    pro: '해시는 얼마나 긴 것을 넣어도 정해진 길이로 바꾸고, 같은 것을 넣으면 늘 같은 값이 나와요. 한 글자만 달라도 전혀 다른 값이 나와서 파일이 바뀌었는지 볼 때 써요. 암호화에는 열쇠 하나로 잠그고 여는 것(AES)과, 잠그는 열쇠와 여는 열쇠가 다른 것(RSA)이 있어요. 비밀번호는 암호화하지 않고 일부러 느린 해시로 저장해요. 열쇠가 새면 모두 열리기 때문이에요. Base64 는 둘 다 아니에요. 열쇠 없이 누구나 되돌려요.',
    tips: ['암호화 방법을 직접 만들지 않아요. 브라우저의 crypto.subtle 이나 널리 쓰는 꾸러미를 써요.', '잠근 자료 옆에 열쇠를 함께 두면 잠근 뜻이 없어요. 열쇠는 다른 곳에 둬요.', 'MD5 와 SHA-1 은 서로 다른 파일에서 같은 값이 나오게 만들 수 있어요. 새로 쓴다면 SHA-256 을 골라요.'],
    code: `const needs = { 비밀번호: '견주기', 편지: '다시 읽기', 받은파일: '견주기' };

function choose(list) {
  const pick = (why) => (why === '다시 읽기' ? '암호화' : '해시');
  const pairs = Object.entries(list).map(([name, why]) => [name, pick(why)]);
  return Object.fromEntries(pairs);
}

console.log(choose(needs));

async function tryBoth(text) {
  const { subtle } = crypto;
  const bytes = new TextEncoder().encode(text);
  const hash = await subtle.digest('SHA-256', bytes);
  console.log(\`해시 \${hash.byteLength}바이트, 되돌리는 함수는 없음\`);

  const rule = { name: 'AES-GCM', length: 256 };
  const key = await subtle.generateKey(rule, false, ['encrypt', 'decrypt']);
  // 같은 열쇠를 다시 쓸 때도 iv 는 매번 새로 만들어요
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const locked = await subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes);
  const opened = await subtle.decrypt({ name: 'AES-GCM', iv }, key, locked);
  console.log('열쇠로 연 글', new TextDecoder().decode(opened));
}

// crypto.subtle 은 https 나 localhost 에서만 있어요
if (crypto.subtle) tryBoth('제주에서 만나요');`,
    see: ['idea-password-hash', 'crypto-subtle', 'idea-base64', 'idea-https', 'idea-jwt', 'html:attr-integrity'],
    kw: 'hash encryption 암호화 복호화 해싱 차이 SHA-256 AES RSA 대칭키 공개키 단방향 양방향 암호 풀기 체크섬',
    mdn: 'Glossary/Hash_function',
  },
  {
    id: 'idea-base64', name: 'Base64', ko: '글자로 옮겨 적은 파일', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '그림이나 파일을 영문자와 숫자로 옮겨 적는 방법이에요. 글자만 보낼 수 있는 자리에 파일을 넣을 때 써요. 암호가 아니라서 누구나 되돌려 읽을 수 있어요.',
    pro: '세 바이트는 24비트예요. 이것을 여섯 비트씩 넷으로 나누고 조각마다 글자 하나를 붙여요. 여섯 비트로 나타낼 수 있는 수가 64개라서 이름이 Base64 예요. 셋이 넷이 되니 크기는 3분의 1쯤 늘어요. 모자란 끝은 = 로 채워요. 주소에 넣을 때는 + 와 / 대신 - 와 _ 를 쓰는 꼴도 있어요. HTML 이나 CSS 에 그림을 바로 적는 data: 주소에서 많이 봐요. 따로 요청하지 않는 대신 따로 캐시에 남지도 않아서 작은 아이콘에만 어울려요.',
    tips: ['비밀을 감추는 데 쓰지 않아요. btoa 로 바꾼 글은 atob 한 번이면 그대로 읽혀요.', '파일을 서버에 올릴 때는 Base64 로 바꾸지 말고 FormData 에 담아 보내요. 그쪽이 더 작아요.', '글이 data:image/png;base64, 로 시작하면 쉼표 뒤부터가 그림이에요. 주소창에 통째로 붙여 넣으면 그림이 보여요.'],
    code: `const text = 'Hi!';

// 여덟 비트 셋을 이어 놓고 여섯 비트 넷으로 다시 나눠요
function split(word) {
  const bytes = [...word].map((letter) => letter.charCodeAt());
  const bits = bytes.map((n) => n.toString(2).padStart(8, '0')).join('');
  const six = bits.match(/.{6}/g);
  return six.map((part, i) => \`\${part} \${btoa(word)[i]}\`);
}

console.log(split(text));
console.log(btoa(text), atob('SGkh'));

// 셋이 넷이 되니 3분의 1만큼 커져요
const size = (bytes) => Math.ceil(bytes / 3) * 4;
console.log(\`30000바이트 그림은 \${size(30000)}글자\`);`,
    see: ['atob-btoa', 'text-encoder', 'html:svg-data-uri', 'canvas-to-data-url', 'idea-hash-encrypt', 'form-data'],
    kw: '베이스64 base 64 인코딩 디코딩 data url data uri 이미지 글자로 바꾸기 eyJ 로 시작하는 글 == 로 끝나는 글 그림 넣기',
    mdn: 'Glossary/Base64',
  },
  {
    id: 'idea-csp', name: 'CSP', ko: '허락한 코드만 돌리기', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '이 페이지에서 돌려도 되는 스크립트를 미리 정해 두는 규칙이에요. 허락하지 않은 것은 브라우저가 돌리지 않아요. 남이 글 속에 몰래 끼워 넣은 스크립트도 그래서 멈춰요.',
    pro: 'XSS 를 막는 첫째 방법은 받은 글을 글자로만 넣는 것이고, CSP 는 그것이 뚫렸을 때를 위한 둘째 벽이에요. 출처를 적어 허락하거나, 응답마다 새로 만든 무작위 글자(nonce)를 붙인 스크립트만 허락해요. unsafe-inline 을 적으면 끼워 넣은 스크립트까지 돌아서 벽이 사라져요. 이미 있는 사이트에 한꺼번에 켜면 멀쩡한 것도 막혀요. 처음에는 Report-Only 로 붙여 막지 않고 알림만 받고, 고칠 곳을 고친 뒤에 진짜로 켜요.',
    tips: ['콘솔에 Content Security Policy 라는 말이 든 빨간 글이 나오면 이 규칙이 막은 거예요. 막힌 주소와 규칙 이름이 함께 나와요.', 'onclick 처럼 태그에 적은 코드도 막혀요. 스크립트에서 addEventListener 로 붙여요.', 'nonce 를 파일에 적어 두고 계속 같은 것을 쓰면 남도 알게 돼요. 페이지를 줄 때마다 새로 만들어요.'],
    code: `const tags = [
  { text: '지도', nonce: 'k3x9' },
  { text: '몰래 넣은 것' },
];

// 이번 응답에 붙인 글자와 같은 것만 돌려요
const policy = "script-src 'nonce-k3x9'";
const check = (tag) =>
  policy.includes(\`'nonce-\${tag.nonce}'\`) ? '돌려요' : '막아요';

console.log(tags.map(check));

// 진짜로는 맞힐 수 없게 길고, 페이지를 줄 때마다 달라요
const makeNonce = () =>
  btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))));
console.log(makeNonce());
console.log(makeNonce());`,
    see: ['header-csp', 'html:meta-csp', 'html:attr-nonce', 'csp-violation', 'idea-xss', 'msg-csp-eval'],
    kw: '씨에스피 content security policy 콘텐츠 보안 정책 스크립트가 막힘 refused to load nonce 논스 unsafe-inline 인라인 스크립트 차단 report only',
    mdn: 'Web/HTTP/Guides/CSP',
  },
  {
    id: 'idea-linter', name: '린터', ko: '실수를 미리 짚는 도구', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '코드를 돌려 보지 않고 읽기만 해서 실수할 만한 곳을 짚어 주는 도구예요. 안 쓰는 변수, 절대 안 도는 줄, == 같은 것을 찾아 밑줄을 그어 줘요.',
    pro: 'JS 에서는 ESLint 를 많이 써요. 규칙마다 이름이 있어서 켜고 끌 수 있고, 저절로 고쳐 주는 규칙도 있어요. 편집기에 붙이면 치는 동안 바로 보이고, 커밋하기 전이나 코드를 올릴 때 한 번 더 돌리면 놓치지 않아요. 린터는 문법은 맞지만 수상한 줄을 찾아요. 값이 틀린 버그는 못 찾으니 그것은 테스트에 맡겨요. 넣는 값의 종류가 맞는지는 타입스크립트가 봐요.',
    tips: ['왜 짚었는지 모르겠으면 no-unused-vars 같은 규칙 이름을 그대로 찾아봐요. 까닭과 고친 예가 나와요.', '오래된 프로젝트에 처음 붙이면 수백 줄이 쏟아져요. 규칙을 조금만 켜고, 새로 고치는 파일부터 맞춰요.', '한 줄만 봐 달라고 할 때는 eslint-disable-next-line 주석에 까닭을 함께 적어요.'],
    code: `const code = [
  "if (temp == '18') pack();",
  'const memo = 1;',
  'pack(temp);',
];

const isLoose = (line) => / == /.test(line);

function isUnused(line) {
  const name = line.match(/^const (\\w+)/)?.[1];
  if (!name) return false;
  return !code.some((other) => other !== line && other.includes(name));
}

// 돌려 보지 않고 글만 읽어서 짚어요
function lint(line) {
  if (isLoose(line)) return '=== 로 견줘요';
  if (isUnused(line)) return '안 쓰는 변수예요';
  return '괜찮아요';
}

console.log(code.map(lint));`,
    see: ['idea-code-style', 'vs-equality', 'idea-unit-test', 'idea-typescript', 'idea-ci-cd', 'strict-mode'],
    kw: 'linter lint 린트 ESLint 이에스린트 이슬린트 코드 검사 빨간 밑줄 노란 밑줄 안 쓰는 변수 no-unused-vars 정적 분석 규칙 끄기',
  },
  {
    id: 'idea-source-map', name: '소스맵', ko: '줄인 코드의 원래 줄', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '빌드하면 여러 파일이 한 줄로 합쳐져서 오류의 줄 번호가 쓸모없어져요. 소스맵은 합친 코드의 자리마다 원래 파일과 줄을 적어 둔 파일이에요. 개발자 도구가 이것을 읽어 원래 코드로 보여 줘요.',
    pro: '합친 파일 끝에 //# sourceMappingURL=app.js.map 이라고 적혀 있어요. 개발자 도구를 열었을 때만 받아서 보통 방문자는 느려지지 않아요. .map 파일은 JSON 이고, sources 에 원래 파일 이름, sourcesContent 에 원래 코드, mappings 에 자리의 짝이 담겨요. 그대로 올리면 누구나 원래 코드를 볼 수 있어요. 감추고 싶으면 서버에는 올리지 않고 오류를 모으는 곳에만 보내요. CSS 도 같은 방법으로 원래 파일을 찾아 줘요.',
    tips: ['소스맵이 있는데도 줄이 어긋나면 옛 .map 파일이 남아 있을 때가 많아요. 지우고 다시 빌드해요.', '원래 코드에 바로 중단점을 걸 수 있어요. 도는 것은 합친 코드지만 보이는 것은 내가 쓴 줄이에요.', '소스맵을 뺀다고 비밀이 감춰지지는 않아요. 코드에 적은 키는 합친 파일에도 그대로 있어요.'],
    code: `const spots = ['app.js:1:5', 'app.js:1:23'];

// 합친 파일의 몇 번째 글자부터 어느 파일의 몇 줄인지 적은 표
const table = [
  { from: 0, to: 'sky.js 3줄' },
  { from: 20, to: 'show.js 12줄' },
];

function original(spot) {
  const column = Number(spot.split(':')[2]);
  return table.findLast(({ from }) => from <= column).to;
}

console.log(spots.map(original));

// 진짜 .map 파일은 이런 JSON 이에요
const map = '{"version":3,"sources":["sky.js","show.js"],"mappings":"AAAA"}';
console.log(JSON.parse(map).sources);`,
    see: ['idea-bundler', 'idea-minify', 'idea-transpile', 'idea-read-error', 'idea-devtools', 'error-stack'],
    kw: 'source map sourcemap 소스 맵 .map 파일 sourceMappingURL 줄 번호가 이상함 압축된 코드 디버깅 원본 코드 보기 app.js:1',
    mdn: 'Glossary/Source_map',
  },
  {
    id: 'idea-tree-shaking', name: '트리 셰이킹', ko: '안 쓰는 코드 털기', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '빌드할 때 한 번도 쓰지 않은 함수를 결과 파일에서 빼는 일이에요. 나무를 흔들어 마른 잎을 떨어뜨린다는 뜻이에요. 꾸러미에서 함수 하나만 가져오면 그것만 남아요.',
    pro: 'import 와 export 는 돌려 보지 않고 읽기만 해도 무엇을 쓰는지 알 수 있어서 가능해요. 돌려 봐야 정해지는 require 로는 잘 안 돼요. 불러오기만 해도 무언가를 바꾸는 파일은 번들러가 함부로 빼지 못해요. 그런 파일이 없다고 package.json 에 sideEffects: false 로 알려 주면 더 잘 빠져요. 함수를 객체 하나나 class 하나에 몰아 담으면 안 쓰는 것도 함께 남아요. 함수마다 따로 내보내는 쪽이 잘 털려요.',
    tips: ['줄었는지는 짐작하지 말고 빌드 결과의 크기를 봐요. 안에 무엇이 들었는지 그려 주는 도구도 있어요.', '개발 서버에서는 털지 않을 때가 많아요. 크기는 진짜로 빌드한 파일로 재요.', '꾸러미를 고를 때 import 로 가져올 수 있게 나온 것인지 봐요. require 용만 주면 통째로 들어올 때가 많아요.'],
    code: `const made = ['show', 'toText', 'drawMap', 'zoom'];

// 어느 함수가 안에서 무엇을 부르는지
const calls = { start: ['show'], show: ['toText'], drawMap: ['zoom'] };

// 시작하는 곳에서 부르는 것을 따라가며 닿는 것만 모아요
function reach(name) {
  const next = calls[name] ?? [];
  return [name, ...next.flatMap((inner) => reach(inner))];
}

const used = reach('start');
const isUsed = (name) => used.includes(name);

console.log(made.filter(isUsed));
console.log('털어 냄', made.filter((name) => !isUsed(name)));`,
    see: ['idea-bundler', 'import', 'export', 'idea-code-splitting', 'idea-minify', 'idea-package-json'],
    kw: 'tree shaking 트리 쉐이킹 트리쉐이킹 번들 크기 줄이기 안 쓰는 코드 제거 dead code sideEffects 용량 줄이기 파일이 너무 큼',
    mdn: 'Glossary/Tree_shaking',
  },
  {
    id: 'idea-e2e-test', name: 'E2E 테스트', ko: '사람처럼 눌러 보는 시험', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '진짜 브라우저를 띄워 사람처럼 누르고 적어 보면서 처음부터 끝까지 되는지 보는 시험이에요. 예약 화면을 열고, 도시를 적고, 단추를 누르고, 완료 글이 뜨는지 봐요.',
    pro: '함수 하나를 보는 단위 테스트와 달리 화면, 서버, 데이터베이스가 함께 맞물리는지 봐요. 대신 느리고, 화면이 뜨는 때가 그때그때 달라서 멀쩡한데도 실패할 때가 있어요. 그래서 로그인이나 결제처럼 안 되면 큰일인 길 몇 개에만 둬요. Playwright 와 Cypress 를 많이 써요. 요소는 class 이름보다 보이는 글과 역할로 찾아요. 그러면 디자인을 바꿔도 시험이 안 깨지고, 글로 찾지 못하는 단추는 화면 낭독기로도 찾기 어렵다는 것까지 알게 돼요.',
    tips: ['3초 기다리라고 적지 말고, 완료 글이 보일 때까지 기다리라고 적어요. 느린 컴퓨터에서도 맞아요.', '시험끼리 자료를 나눠 쓰지 않아요. 앞 시험이 지운 글을 뒤 시험이 찾다가 실패해요.', '실패하면 그때 찍힌 화면부터 봐요. 안내 창이 단추를 가린 것 같은 까닭이 바로 보여요.'],
    code: `const steps = ['적기 제주', '누르기 예약', '보기 제주 예약했어요'];
const page = { typed: '', text: '' };

const actions = {
  적기: (word) => (page.typed = word),
  누르기: () => (page.text = \`\${page.typed} 예약했어요\`),
  보기: (word) => page.text === word,
};

function play(step) {
  const [name, ...words] = step.split(' ');
  return \`\${name} \${actions[name](words.join(' ')) ? '✓' : '✗'}\`;
}

console.log(steps.map(play));
console.log(play('보기 부산 예약했어요'));

// 진짜 도구(Playwright)에서는 같은 일을 이렇게 적어요
// await page.getByLabel('도시').fill('제주');
// await page.getByRole('button', { name: '예약' }).click();
// await expect(page.getByText('제주 예약했어요')).toBeVisible();`,
    see: ['idea-unit-test', 'idea-ci-cd', 'idea-debugging', 'html:vs-role-tag', 'html:label', 'idea-deploy'],
    kw: 'end to end 엔드투엔드 통합 테스트 브라우저 자동화 playwright 플레이라이트 cypress 사이프러스 셀레늄 자동 클릭 화면 테스트',
    mdn: 'Learn_web_development/Extensions/Testing/Automated_testing',
  },
  {
    id: 'idea-ci-cd', name: 'CI/CD', ko: '저절로 검사하고 올리기', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '코드를 올릴 때마다 컴퓨터가 알아서 검사하고, 모두 통과하면 사이트에 올려 주는 흐름이에요. 사람이 빠뜨릴 일이 없고, 하나라도 실패하면 거기서 멈춰요.',
    pro: 'CI 는 코드가 올라올 때마다 받아서 설치하고, 린터와 테스트와 빌드를 돌리는 일이에요. CD 는 통과한 것을 서버까지 올리는 일이에요. 빈 컴퓨터에서 처음부터 하기 때문에 내 컴퓨터에서만 되는 코드를 걸러 줘요. GitHub Actions 처럼 저장소에 붙은 것을 많이 쓰고, 할 일은 .github/workflows 폴더의 YAML 파일에 적어요. 꾸러미는 npm install 대신 npm ci 로 깔아요. 잠금 파일에 적힌 판 그대로 들어와요.',
    tips: ['빨간 표시가 떴는데 그냥 합치는 버릇이 들면 없는 것과 같아요. 실패를 고치거나 그 검사를 빼요.', '서버 비밀번호는 YAML 파일에 적지 않고 저장소 설정의 비밀 칸에 넣어요.', '빨리 끝나는 검사를 앞에 둬요. 린터에서 걸릴 것을 10분짜리 시험 뒤에 알면 아까워요.'],
    code: `const steps = { 받기: true, 검사: true, 테스트: false, 올리기: true };

// 앞이 하나라도 실패하면 뒤는 시작하지 않아요
function run(jobs) {
  const result = {};
  let stopped = false;
  for (const [name, ok] of Object.entries(jobs)) {
    if (stopped) {
      result[name] = '안 해요';
      continue;
    }
    result[name] = ok ? '통과' : '실패';
    stopped = !ok;
  }
  return result;
}

console.log(run(steps));
console.log(run({ ...steps, 테스트: true }));`,
    see: ['idea-git', 'idea-unit-test', 'idea-e2e-test', 'idea-deploy', 'idea-linter', 'idea-npm'],
    kw: 'CI CD 씨아이 씨디 지속적 통합 배포 자동화 자동 배포 github actions 깃허브 액션 파이프라인 pipeline 워크플로 빌드 실패',
    mdn: 'Learn_web_development/Extensions/Client-side_tools/Introducing_complete_toolchain',
  },
  {
    id: 'idea-deploy', name: '배포', ko: '만든 것을 올리는 차례', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '내 컴퓨터에서 만든 것을 모두가 볼 수 있는 서버에 올리는 일이에요. 빌드하고, 파일을 올리고, 열어 보고, 잘못되면 앞의 것으로 되돌려요.',
    pro: '빌드하면 app-3f9a.js 처럼 이름에 지문이 붙은 파일이 나와요. 이 파일들을 먼저 올리고, 그 이름이 적힌 HTML 은 맨 나중에 올려요. 거꾸로 하면 새 HTML 이 아직 없는 파일을 찾아 잠깐 깨져요. 옛 파일은 바로 지우지 않아요. 페이지를 열어 둔 사람은 아직 그것을 쓰고 있어요. 데이터베이스는 칸을 더하는 것부터 하고, 지우는 일은 새 코드가 자리 잡은 뒤에 해요. 앞의 판을 남겨 두면 문제가 생겼을 때 바로 되돌려요.',
    tips: ['올린 뒤에는 시크릿 창으로 열어 봐요. 내 브라우저에는 옛 파일이 남아 있어서 잘못된 것을 못 볼 수 있어요.', '자리를 비우기 바로 전에는 올리지 않아요. 문제가 없는지 지켜볼 시간이 있을 때 올려요.', '올린 뒤에만 파일을 못 찾으면 이름의 대소문자를 봐요. 서버는 대개 리눅스라서 Map.js 와 map.js 를 다른 파일로 봐요.'],
    code: `const files = ['index.html', 'app-3f9a.js', 'style-81c2.css'];

// 지문이 붙은 파일이 먼저, 그 이름을 적은 HTML 은 맨 뒤예요
const isHtml = (name) => name.endsWith('.html');
const order = (list) => list.toSorted((a, b) => isHtml(a) - isHtml(b));
console.log(order(files));

// 앞의 판을 남겨 뒀으니 되돌리는 것은 하나 앞을 고르는 일이에요
const releases = ['1.0.0', '1.1.0', '1.2.0'];
console.log('지금', releases.at(-1));
console.log('되돌리면', releases.at(-2));`,
    see: ['html:idea-hosting', 'idea-ci-cd', 'idea-bundler', 'idea-http-cache', 'idea-cdn', 'idea-feature-flag'],
    kw: 'deploy deployment 디플로이 사이트 올리기 서버에 올리기 릴리스 롤백 rollback 되돌리기 올렸는데 안 바뀜 배포 순서 무중단',
    mdn: 'Learn_web_development/Extensions/Client-side_tools/Deployment',
  },
  {
    id: 'idea-open-source', name: '오픈 소스', ko: '열어 둔 코드와 라이선스', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '누구나 코드를 보고, 고치고, 다시 나눌 수 있게 열어 둔 프로그램이에요. 마음대로 해도 된다는 뜻은 아니에요. 라이선스라는 글에 지킬 것이 적혀 있어요.',
    pro: 'MIT 와 BSD 는 저작권과 라이선스 글을 함께 두면 거의 어디에나 쓸 수 있어요. Apache 2.0 에는 특허 이야기가 더 있어요. GPL 코드를 넣은 프로그램을 남에게 나눠 주면 그 프로그램의 코드도 같은 조건으로 열어야 해요. AGPL 은 고쳐서 서버로 서비스만 해도 그래요. 글꼴은 OFL, 글과 그림은 CC 라이선스를 많이 써요. 라이선스가 적혀 있지 않은 코드는 볼 수 있어도 써도 된다는 허락은 아니에요. 만든 사람의 저작권이 그대로 살아 있어요.',
    tips: ['꾸러미를 쓰기 전에 LICENSE 파일을 봐요. 마지막으로 고친 때와, 물어본 글에 답이 달리는지도 함께 봐요.', '내 코드를 열 때는 LICENSE 파일부터 넣어요. 없으면 남이 쓰고 싶어도 못 써요.', '고장을 알릴 때는 쓰는 판, 한 일, 나온 결과를 적어요. 만든 사람이 따라 해 볼 수 있어야 고쳐요.'],
    code: `const licenses = ['MIT', 'GPL', '없음'];

const rules = {
  MIT: '라이선스 글을 함께 두기',
  GPL: '나눠 줄 때 내 코드도 열기',
  없음: '쓰기 전에 물어보기',
};
const duty = (name) => rules[name];
console.log(licenses.map(duty));

// 쓴 것을 모아 사이트 아래쪽에 적어 둬요
const used = [
  { name: '지도 꾸러미', license: 'MIT' },
  { name: '하늘 글꼴', license: 'OFL' },
];
const lines = used.map(({ name, license }) => \`\${name} (\${license})\`);
console.log(lines.join(', '));`,
    see: ['idea-npm', 'idea-git', 'idea-package-json', 'idea-semver', 'html:link-license'],
    kw: 'open source 오픈소스 라이선스 라이센스 license MIT GPL AGPL Apache 저작권 표시 상업적 사용 코드 가져다 써도 되나 깃허브 코드',
    mdn: 'MDN/Community/Open_source_etiquette',
  },
  {
    id: 'idea-feature-flag', name: '기능 깃발', ko: '몇 사람에게만 먼저 켜기', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '새 기능을 코드에는 넣어 두고, 켜고 끄는 값으로 보일지 정하는 방법이에요. 열 명 중 한 명에게만 먼저 켜 보고, 문제가 있으면 다시 올릴 것 없이 값만 꺼요.',
    pro: '사람마다 id 를 0 부터 99 까지의 수로 바꿔 두고, 그 수가 켤 비율보다 작으면 켜요. 무작위로 고르면 새로 고칠 때마다 화면이 바뀌니, 같은 사람은 늘 같은 수가 나오게 해요. 기능 이름을 함께 섞으면 먼저 받는 사람이 기능마다 달라져요. 비율을 20 에서 50 으로 올려도 먼저 켜진 사람은 그대로 켜져 있어요. 권한을 막는 데에는 쓰지 않아요. 브라우저로 온 깃발은 누구나 바꿀 수 있으니 막는 일은 서버가 해요.',
    tips: ['모두에게 켠 깃발은 곧바로 지워요. 남겨 두면 아무도 안 쓰는 옛 길이 코드에 쌓여요.', '깃발 값을 못 받아 왔을 때는 꺼진 것으로 봐요. 새 기능보다 잘되던 화면이 먼저예요.', '끈 화면도 함께 시험해요. 문제가 생겨 껐는데 그쪽이 망가져 있으면 돌아갈 곳이 없어요.'],
    code: `const people = ['봄', '여름', '가람', '나래', '하늘'];

// 기능과 이름이 같으면 언제나 같은 0~99 가 나와요
function bucket(name) {
  let number = 0;
  for (const letter of \`새 지도/\${name}\`) {
    number = (number * 31 + letter.codePointAt()) % 100;
  }
  return number;
}

const isOn = (percent) => (name) => bucket(name) < percent;
console.log(people.filter(isOn(20)));

// 비율을 올려도 먼저 켜진 사람은 그대로 있어요
console.log(people.filter(isOn(50)));
console.log(people.map((name) => \`\${name} \${bucket(name)}\`));`,
    see: ['idea-ab-test', 'idea-deploy', 'idea-ci-cd', 'idea-secret-key', 'idea-lookup-table'],
    kw: 'feature flag 피처 플래그 기능 플래그 feature toggle 토글 카나리 canary 조금씩 배포 점진적 배포 베타 기능 켜고 끄기 일부 사용자만',
  },
  {
    id: 'idea-ab-test', name: 'A/B 테스트', ko: '둘을 견줘 고르기', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '방문자를 무작위로 둘로 나눠 서로 다른 화면을 보여 주고, 어느 쪽이 나은지 수로 보는 방법이에요. 단추에 예약하기와 떠나기 가운데 무엇을 적을지 정할 때 써요.',
    pro: '한 번에 하나만 바꾸고, 같은 사람에게는 늘 같은 쪽을 보여 줘요. 사람이 적으면 차이가 나도 우연일 수 있어요. 100명씩 보여 줘서 10명과 12명이 눌렀다면 아직 아무것도 모르는 거예요. 5,000명씩 보여 줘서 500명과 600명이라면 우연으로 보기 어려워요. 그래서 몇 명까지 볼지 먼저 정해 두고, 앞선다고 중간에 멈추지 않아요. 단추를 누른 수만 보지 말고 예약을 끝까지 마친 수도 함께 봐요.',
    tips: ['가격이나 안전처럼 누군가 손해를 볼 수 있는 것은 몰래 시험하지 않아요.', '화면이 뜬 뒤에 JS 로 바꾸면 깜박여요. 어느 쪽인지 서버에서 정해 보내요.', '찾아오는 사람이 적으면 이 방법은 잘 안 맞아요. 몇 사람에게 직접 써 보게 하고 지켜보는 쪽이 더 많이 알려 줘요.'],
    code: `const tests = [
  { seen: 100, A: 10, B: 12 },
  { seen: 5000, A: 500, B: 600 },
];

// 우연만으로도 벌어지는 폭이 있어서, 그 두 배는 넘어야 믿어요
function judge({ seen, A, B }) {
  const rate = (A + B) / (seen * 2);
  const luck = Math.sqrt((rate * (1 - rate) * 2) / seen);
  const gap = Math.abs(A - B) / seen;
  if (gap < luck * 2) return '아직 몰라요';
  return B > A ? 'B 가 나아요' : 'A 가 나아요';
}

console.log(tests.map(judge));

// 많이 봐도 차이가 작으면 모르는 거예요
console.log(judge({ seen: 5000, A: 500, B: 505 }));`,
    see: ['idea-feature-flag', 'math-random', 'send-beacon', 'idea-web-vitals', 'idea-deploy'],
    kw: 'AB test 에이비 테스트 비교 실험 전환율 어느 버튼이 나은지 통계 유의미 표본 수 우연 분할 테스트 split test 클릭률',
  },
] satisfies JsEntry[]

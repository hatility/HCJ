// 웹 상식: 코드 바깥에서 자주 만나는 말이에요. 서버와 주고받기, 지키기, 화면 그리기, 만드는 도구를 다뤄요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'idea-http', name: 'HTTP', ko: '묻고 답하는 약속', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '브라우저와 서버가 글을 주고받을 때 지키는 약속이에요. 브라우저가 ‘이 주소의 것을 주세요’ 하고 물으면(요청), 서버가 번호와 내용을 담아 답해요(응답).',
    pro: '요청은 방법, 경로, 헤더, 본문으로 이루어지고 응답은 상태 번호, 헤더, 본문으로 이루어져요. 요청 하나하나가 따로라서 서버는 앞의 요청을 기억하지 않아요. 로그인처럼 이어져야 하는 일은 쿠키나 토큰을 요청마다 실어서 알려요. 뜻은 어느 판이나 같고(RFC 9110) 나르는 방법만 달라요. HTTP/2 는 연결 하나에 여러 요청을 섞어 보내고, HTTP/3 는 TCP 대신 UDP 위의 QUIC 으로 보내요.',
    tips: [
      '개발자 도구의 네트워크 탭을 켜고 새로 고치면, 페이지 하나를 여는 데 요청이 몇 번 오갔는지 다 보여요.',
      '서버가 먼저 말을 걸 수는 없어요. 새 소식을 바로 받아야 하면 EventSource 나 WebSocket 을 써요.',
      '주소 끝의 #weather 같은 부분은 서버로 가지 않아요. 브라우저만 보고 그 자리로 굴러가요.',
    ],
    code: `// 서버가 가진 것이에요. 주소마다 줄 내용이 정해져 있어요
const pages = { '/jeju': '제주는 맑음, 12도' };

// 요청의 첫 줄을 읽고 답을 골라요 (헤더는 줄였어요)
function server(request) {
  const [method, path] = request.split(' ');
  if (method === 'GET' && pages[path]) {
    return \`HTTP/1.1 200 OK\\n\\n\${pages[path]}\`;
  }
  return 'HTTP/1.1 404 Not Found';
}

const request = 'GET /jeju HTTP/1.1';
console.log(server(request));
console.log(server('GET /rain HTTP/1.1'));`,
    see: ['idea-http-methods', 'idea-http-status', 'fetch', 'headers', 'idea-https', 'idea-cookie-session', 'idea-webhook'],
    kw: '에이치티티피 뜻 요청 응답 request response 프로토콜 통신 규약 서버와 통신 헤더 무상태 stateless HTTP/2 HTTP/3',
    mdn: 'Web/HTTP/Guides/Overview',
  },
  {
    id: 'idea-http-methods', name: 'GET · POST · PUT · DELETE', ko: '하려는 일을 알리는 말', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '요청으로 무엇을 하려는지 알리는 말이에요. GET 은 가져오기, POST 는 새로 보내기, PUT 은 통째로 바꾸기, DELETE 는 지우기예요.',
    pro: 'GET 과 HEAD 는 서버의 자료를 바꾸지 않기로 한 안전한 방법이에요. PUT 과 DELETE 는 같은 요청을 두 번 보내도 결과가 한 번 보낸 것과 같아요(멱등). POST 는 그렇지 않아서 두 번 가면 글이 두 개 생길 수 있어요. 그래서 답을 못 받았을 때 GET, PUT, DELETE 는 다시 보내도 되지만 POST 는 먼저 확인해요. 일부만 고치는 PATCH 는 멱등이라는 보장이 없어요. 모두 이름일 뿐이라 서버가 그 뜻대로 만들어야 맞아요.',
    tips: [
      'form 태그는 GET 과 POST 만 보내요. PUT, PATCH, DELETE 는 fetch 로 보내요.',
      '지우는 일을 GET 주소로 만들지 않아요. 검색 로봇이나 링크를 미리 받는 기능이 들렀다가 지워 버릴 수 있어요.',
      'GET 주소에는 비밀번호나 토큰을 넣지 않아요. 주소는 방문 기록과 서버 기록에 그대로 남아요.',
    ],
    code: `const means = { GET: '가져오기', POST: '만들기', PUT: '바꾸기', DELETE: '지우기' };
const methods = ['GET', 'POST', 'PUT', 'DELETE'];
const meanOf = (method) => means[method];
console.log(methods.map(meanOf));

const trips = new Map([[1, '제주']]);
const put = (id, city) => trips.set(id, city);
const post = (city) => trips.set(trips.size + 1, city);

// 같은 요청이 실수로 두 번 가면 여기서 갈려요
put(1, '부산');
put(1, '부산');
console.log('PUT 두 번:', trips);
post('강릉');
post('강릉');
console.log('POST 두 번:', trips);`,
    see: ['fetch-options', 'idea-rest-api', 'idea-http-status', 'fetch-retry', 'idea-csrf', 'html:form'],
    kw: 'HTTP 메서드 겟 포스트 풋 딜리트 패치 PATCH HEAD 차이 멱등 idempotent CRUD 요청 방식 조회 등록 수정 삭제',
    mdn: 'Web/HTTP/Reference/Methods',
  },
  {
    id: 'idea-http-status', name: '상태 번호', ko: '요청의 결과 번호', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '서버가 답할 때 맨 앞에 붙이는 세 자리 번호예요. 200 은 ‘잘됐어요’, 404 는 ‘그런 주소가 없어요’, 500 은 ‘서버에서 문제가 났어요’ 라는 뜻이에요.',
    pro: '첫 자리가 갈래예요. 2 는 성공, 3 은 다른 곳으로 가기, 4 는 요청한 쪽의 잘못, 5 는 서버 쪽의 잘못이에요. 자주 보는 것은 201(새로 만들었어요), 204(보낼 본문이 없어요), 301(아주 옮겼어요), 302(잠깐 옮겼어요), 304(담아 둔 것을 쓰세요), 400(요청을 읽을 수 없어요), 401(누구인지 밝히세요), 403(허락되지 않아요), 429(너무 자주 물었어요), 503(서버가 잠깐 쉬어요)이에요.',
    tips: [
      '401 은 로그인하면 될 수도 있다는 뜻이고, 403 은 로그인해도 안 된다는 뜻이에요.',
      '301 이나 302 로 옮기면 POST 가 GET 으로 바뀌어요. 방법까지 그대로 옮기려면 308 이나 307 을 써요.',
      '없는 주소에 안내 글만 띄우고 200 을 주면 검색 로봇은 진짜 페이지로 알아요. 번호도 404 로 보내요.',
    ],
    code: `const codes = [200, 301, 404, 500];
const kinds = {
  2: '성공',
  3: '다른 곳으로',
  4: '요청 쪽 잘못',
  5: '서버 쪽 잘못',
};
const kindOf = (code) => kinds[Math.floor(code / 100)];
console.log(codes.map(kindOf));

// fetch 로 받은 응답의 ok 는 200번대일 때만 참이에요
for (const status of codes) {
  const response = new Response(null, { status });
  console.log(status, response.ok);
}`,
    see: ['response-object', 'fetch-error', 'msg-http-404', 'idea-http', 'idea-http-cache', 'idea-rest-api'],
    kw: 'HTTP 상태 코드 status code 200 201 204 301 302 304 400 401 403 404 429 500 502 503 리다이렉트 낫파운드 서버 오류 뜻',
    mdn: 'Web/HTTP/Reference/Status',
  },
  {
    id: 'idea-rest-api', name: 'REST API', ko: '주소는 이름, 방법은 동사', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: "서버의 자료를 주소로 부르고, 할 일은 GET 이나 POST 같은 방법으로 알리는 약속이에요. 여행 목록은 '/trips', 2번 여행은 '/trips/2' 처럼 적어요.",
    pro: "REST 는 표준 규격이 아니라 설계 방식이라서 사이트마다 조금씩 달라요. 주소에는 자료의 이름을 적고, 거르기와 차례는 물음표 뒤에 적는 것이 관례예요('/trips?city=jeju'). 요청마다 필요한 것을 모두 담아서, 서버가 앞의 요청을 기억하지 않아도 돼요. 새로 만들었으면 201 과 함께 Location 헤더에 새 주소를 적어 보내요. 지웠으면 본문 없이 204 를 보내곤 해요. 목록이 길면 한 번에 몇 개씩 나눠 줘요.",
    tips: [
      "'/getTrips' 나 '/deleteTrip' 처럼 주소에 할 일을 적지 않아요. 할 일은 방법이 말해 줘요.",
      '처음 쓰는 API 는 문서에서 주소, 방법, 넣는 값, 답의 보기부터 찾아요. 키가 필요한지도 봐요.',
      "답의 꼴을 크게 바꿔야 하면 '/v2/trips' 처럼 주소를 새로 내요. 옛 답을 기다리는 앱이 망가지지 않아요.",
    ],
    code: `const trips = [
  { id: 1, city: '제주' },
  { id: 2, city: '부산' },
];

// 방법과 주소만 보고 할 일을 골라요
function api(method, path, body) {
  const id = Number(path.split('/')[2]);
  if (method === 'GET') {
    return id ? trips.find((trip) => trip.id === id) : trips;
  }
  if (method === 'POST') {
    trips.push({ id: trips.length + 1, ...body });
    return trips.at(-1);
  }
}

console.log(api('GET', '/trips'));
console.log(api('GET', '/trips/2'));
console.log(api('POST', '/trips', { city: '강릉' }));`,
    see: ['idea-http-methods', 'idea-http-status', 'fetch', 'fetch-options', 'idea-json', 'idea-api-key', 'idea-webhook', 'idea-graphql'],
    kw: '레스트 api 뜻 RESTful 엔드포인트 endpoint 리소스 주소 설계 백엔드 서버 만들기 자료 주고받기 CRUD',
    mdn: 'Glossary/REST',
  },
  {
    id: 'idea-json', name: 'JSON', ko: '자료를 주고받는 글', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '자료를 글로 적어 주고받는 꼴이에요. JS 의 객체와 닮았지만 이름도 글자도 꼭 큰따옴표로 감싸요. 어떤 언어로 만든 서버와도 이 글로 자료를 주고받아요.',
    pro: '적을 수 있는 값은 객체, 배열, 문자열, 숫자, 참과 거짓, null 여섯 가지뿐이에요. undefined, 함수, NaN, 주석은 적을 수 없고 마지막 쉼표도 안 돼요. 맨 바깥이 객체가 아니어도 돼서 18 이나 "맑음" 하나만 적어도 맞는 JSON 이에요. 글자는 UTF-8 로 적고(RFC 8259), 서버는 Content-Type: application/json 으로 JSON 이라고 알려요. 한 객체에 같은 이름을 두 번 적으면 JSON.parse 는 뒤의 것을 남겨요.',
    tips: [
      '날짜라는 값이 따로 없어요. "2026-12-24T10:00:00+09:00" 처럼 시간대까지 적은 글자로 보내면 하루가 어긋나지 않아요.',
      '설정 파일에 주석이 있다면 JSON 이 아니라 JSONC 나 JSON5 예요. JSON.parse 로 읽으면 오류가 나요.',
      '어디가 틀렸는지 안 보이면 마지막 쉼표, 작은따옴표, 따옴표 없는 이름부터 찾아봐요.',
    ],
    code: `const texts = ['{"temp":18}', '{temp:18}', '[18, 21,]', '"맑음"'];

function isJson(text) {
  try {
    JSON.parse(text);
    return true;
  } catch {
    return false;
  }
}
console.log(texts.map(isJson));

// 적을 수 없는 값은 이름째 빠지거나 null 이 돼요
const trip = { city: '제주', memo: undefined, temp: NaN, packed: true };
console.log(JSON.stringify(trip));`,
    see: ['json-parse', 'json-stringify', 'response-json', 'msg-json-token', 'msg-json-end', 'object-literal'],
    kw: '제이슨 뜻 문법 규칙 큰따옴표 자료 형식 데이터 파일 json 파일 만들기 application/json 객체와 차이 유효성 검사',
    mdn: 'Learn_web_development/Core/Scripting/JSON',
  },
  {
    id: 'idea-webhook', name: '웹훅', ko: '저쪽이 먼저 알려 주기', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '다른 서비스에 일이 생기면, 그쪽 서버가 내가 알려 둔 주소로 요청을 보내 주는 방식이에요. 예약이 들어왔는지 자꾸 묻지 않아도 바로 알 수 있어요.',
    pro: '일이 생길 때마다 보통 JSON 을 담은 POST 요청이 와요. 받는 쪽은 늘 켜져 있는 서버여야 해서 브라우저의 페이지로는 못 받아요. 그 주소로는 누구나 보낼 수 있으니 함께 온 서명을 확인해요. 나와 그 서비스만 아는 열쇠로 본문의 HMAC 을 만들어 견주는 방법을 많이 써요. 받으면 바로 200번대로 답하고 오래 걸리는 일은 뒤로 미뤄요. 답이 늦거나 오류면 같은 소식을 다시 보내는 곳이 많아요.',
    tips: [
      '같은 소식이 두 번 오기도 해요. 소식에 붙은 id 를 적어 두고 이미 한 일은 건너뛰어요.',
      '서명은 받은 본문 그대로 확인해요. JSON 으로 풀었다가 다시 적으면 빈칸 하나가 달라져도 서명이 안 맞아요.',
      '내 컴퓨터의 localhost 로는 바깥 서비스가 보낼 수 없어요. 시험할 때는 바깥 주소와 이어 주는 터널 도구를 써요.',
    ],
    code: `const done = new Set();

// 저쪽 서버가 보낸 소식을 받는 곳이에요
function receive(body) {
  const news = JSON.parse(body);
  if (done.has(news.id)) return '이미 적어 둔 소식이에요';
  done.add(news.id);
  return \`\${news.city} 예약을 적었어요\`;
}

const body = '{"id":"n-7","type":"booking","city":"제주"}';
console.log(receive(body));

// 답이 늦으면 저쪽이 같은 소식을 또 보내요
console.log(receive(body));`,
    see: ['polling', 'event-source', 'push-api', 'idea-http-methods', 'idea-json', 'crypto-subtle'],
    kw: 'webhook 웹 훅 콜백 주소 callback url 알림 받기 결제 완료 알림 자동 알림 서버끼리 연동 봇 이벤트 받기 HMAC 서명',
  },
  {
    id: 'idea-api-key', name: 'API 키', ko: '코드에 안 적는 열쇠', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '서비스가 어느 앱이 쓰는지 알아보려고 나눠 주는 긴 글자예요. 쓴 만큼 내 앞으로 세고 돈도 내니 남이 알면 안 돼요. 웹 페이지의 JS 에 적으면 누구나 볼 수 있어요.',
    pro: '브라우저로 보낸 코드와 요청은 개발자 도구로 다 보여요. 압축해도 숨겨지지 않아요. 그래서 키는 서버의 환경 변수에 두고, 페이지는 내 서버에 묻고, 내 서버가 키를 붙여 바깥 서비스에 물어요. 지도처럼 브라우저에 드러내도 되게 만든 공개용 키도 있어요. 그런 키는 쓸 수 있는 사이트 주소와 하루 횟수를 서비스 설정에서 꼭 묶어 둬요. 키는 어느 앱인지만 알려 주고, 쓰는 사람이 누구인지는 알려 주지 않아요.',
    tips: [
      '키가 새면 코드를 고치기 전에 서비스에서 그 키부터 없애고 새로 받아요.',
      '키를 담은 .env 파일은 .gitignore 에 적어요. 한번 커밋한 키는 파일을 지워도 기록에 남아요.',
      'VITE_ 처럼 정해진 앞말이 붙은 환경 변수는 번들러가 브라우저 코드에 그대로 넣어요. 비밀을 담지 않아요.',
    ],
    code: `// 브라우저가 받은 코드예요. 압축해도 키는 글자 그대로 남아요
const bundle = "fetch('/now?key=trip-1234')";
console.log(bundle.match(/trip-\\d+/)[0]);

// 페이지는 키 없이 내 서버에만 물어요
const fromPage = new Request('https://trip.example.com/api/weather');
console.log(fromPage.url, fromPage.headers.has('Authorization'));

// 내 서버가 환경 변수에서 꺼낸 키를 붙여 바깥 서비스에 물어요
const env = { WEATHER_KEY: 'trip-1234' };
const fromServer = new Request('https://weather.example.com/v1/now', {
  headers: { Authorization: \`Bearer \${env.WEATHER_KEY}\` },
});
console.log(fromServer.url, fromServer.headers.has('Authorization'));`,
    see: ['idea-secret-key', 'idea-jwt', 'idea-oauth', 'fetch-options', 'idea-git', 'idea-minify', 'idea-devtools'],
    kw: 'api key 에이피아이 키 발급 숨기기 노출 유출 환경 변수 env 프록시 비밀 키 시크릿 secret 인증키 서비스키',
  },
  {
    id: 'idea-cookie-session', name: '쿠키와 세션', ko: '로그인을 기억하는 법', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '서버는 요청마다 누가 보냈는지 잊어버려요. 그래서 로그인할 때 번호표를 쿠키로 주고, 다음 요청에 실려 온 번호표로 누구인지 찾아요. 번호표마다 이어진 기억이 세션이에요.',
    pro: '로그인에 성공하면 서버가 짐작할 수 없는 긴 무작위 글자(세션 id)를 만들어 Set-Cookie 헤더로 보내요. 사람의 정보는 서버에 두고 쿠키에는 id 만 담아요. 쿠키에는 JS 가 못 읽게 HttpOnly, HTTPS 로만 가게 Secure, 다른 사이트에서 온 요청에 덜 실리게 SameSite 를 붙여요. 이름을 __Host-sid 처럼 지으면, Secure 나 Path=/ 가 빠지거나 Domain 이 붙은 쿠키를 브라우저가 받지 않아요. 로그인할 때마다 id 를 새로 만들고, 로그아웃하면 서버의 세션도 지워요.',
    tips: [
      'SameSite 를 안 적으면 크롬은 Lax 로 보지만 사파리와 파이어폭스는 그러지 않아요. 늘 직접 적어요.',
      'Max-Age 나 Expires 가 없으면 브라우저를 닫을 때 지워져요. 지난 탭을 되살리는 설정이면 남아 있기도 해요.',
      'HttpOnly 쿠키는 document.cookie 에 안 나와요. 잘 들어갔는지는 개발자 도구의 저장소 화면에서 봐요.',
    ],
    code: `// 서버가 들고 있는 세션이에요. 번호표(id)마다 누구인지 적어 뒀어요
const sessions = new Map([['a7f3', '가람'], ['k2m9', '나래']]);

function whoIs(cookie) {
  const id = cookie.match(/sid=(\\w+)/)?.[1];
  return sessions.get(id) ?? '손님';
}

// 로그인하면 이런 헤더로 쿠키를 줘요
// Set-Cookie: sid=k2m9; HttpOnly; Secure; SameSite=Lax; Path=/
// 그다음부터 브라우저가 요청마다 이 쿠키를 실어 보내요
const cookie = 'theme=dark; sid=k2m9';
console.log(whoIs(cookie));

// 로그아웃하면 서버의 세션을 지워요. 쿠키가 남아 있어도 소용없어요
sessions.delete('k2m9');
console.log(whoIs(cookie));`,
    see: ['cookie', 'idea-jwt', 'idea-csrf', 'cookie-store', 'fetch-options', 'idea-http'],
    kw: 'cookie session 로그인 유지 로그인 상태 세션 아이디 HttpOnly SameSite Secure 로그인 풀림 자동 로그아웃 인증 차이',
    mdn: 'Web/HTTP/Guides/Cookies',
  },
  {
    id: 'idea-jwt', name: 'JWT', ko: '서명된 이름표', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '누구인지, 언제까지 쓸 수 있는지를 적고 서버가 서명해 둔 글이에요. 서버는 따로 적어 둔 목록 없이 서명만 맞춰 보고 믿을지 정해요. 흔히 토큰이라고 불러요.',
    pro: '머리, 내용, 서명을 점으로 이은 글이에요(JSON Web Token, RFC 7519). 앞의 두 토막은 JSON 을 Base64url 로 옮겨 적은 것이라 누구나 풀어 읽어요. 숨긴 것이 아니라 고치면 들통나게 한 것이에요. 서명은 서버의 열쇠로 만들어서 내용이 한 글자만 바뀌어도 안 맞아요. exp 는 끝나는 때를 1970년부터 센 초로 적어요. 서버에 목록이 없으니 한번 준 토큰은 끝나기 전에 거둬들이기 어려워요. 그래서 수명을 짧게 두고 자주 새로 받게 해요.',
    tips: [
      '내용에 비밀번호나 전화번호를 넣지 않아요. 토큰을 본 사람은 누구나 풀어 볼 수 있어요.',
      '브라우저에서 푼 내용은 화면에 보여 줄 때만 써요. 믿어도 되는지는 서명을 확인한 서버가 정해요.',
      '서버는 쓸 서명 방식을 스스로 정해 두고 확인해요. 토큰의 alg 에 적힌 대로 따르면 속을 수 있어요.',
    ],
    code: `// 머리.내용.서명 세 토막이에요
const token = [
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',
  'eyJzdWIiOiJnYXJhbSIsImV4cCI6MTc5ODA3NDAwMH0',
  '2tRVk8lZilEvOMyvgeqcp4VZEaoRURWuijcjUkJtWVM',
].join('.');

// 열쇠 없이도 풀려요. 서명이 맞는지는 서버만 확인할 수 있어요
function readToken(token, part = 1) {
  const text = token.split('.')[part];
  return JSON.parse(atob(text.replaceAll('-', '+').replaceAll('_', '/')));
}
console.log(readToken(token));
console.log(readToken(token, 0));

const { exp } = readToken(token);
console.log(new Date(exp * 1000).toISOString());`,
    see: ['idea-cookie-session', 'idea-oauth', 'uint8-base64', 'atob-btoa', 'crypto-subtle', 'idea-xss'],
    kw: 'json web token 제이더블유티 조트 토큰 로그인 토큰 액세스 토큰 리프레시 토큰 bearer 디코딩 풀기 만료 exp 인증 서명',
    mdn: 'Web/Security/Authentication/Session_management',
  },
  {
    id: 'idea-oauth', name: 'OAuth', ko: '다른 계정으로 들어오기', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '비밀번호를 알려 주지 않고, 다른 사이트에 있는 내 정보를 쓰게 허락해 주는 약속이에요. ‘다른 계정으로 로그인’ 단추가 이 방식으로 움직여요.',
    pro: '지금 쓰는 2.0 판(RFC 6749)은 무엇을 해도 되는지 허락하는 약속이에요. 누구인지까지 알려 주는 것은 그 위에 얹은 OIDC 예요. 사용자를 상대 사이트로 보내면, 허락한 뒤 짧게 쓰는 코드가 돌아올 주소에 붙어 와요. 그 코드를 토큰으로 바꿔서 써요. 보낼 때 넣은 무작위 state 가 그대로 돌아왔는지 견주고, PKCE 로 코드를 가로채도 못 쓰게 해요. 토큰을 주소에 바로 실어 주던 옛 방식(implicit)은 이제 쓰지 않아요.',
    tips: [
      '돌아올 주소(redirect_uri)는 서비스에 적어 둔 것과 글자까지 같아야 해요. 끝의 / 하나만 달라도 막혀요.',
      'scope 에는 꼭 필요한 것만 적어요. 달라는 것이 많으면 허락 화면에서 사람들이 돌아서요.',
      '같은 사람인지는 이메일이 아니라 sub 값으로 알아봐요. 이메일은 바뀌거나 다른 사람이 쓰게 될 수 있어요.',
    ],
    code: `// 1. 이 주소로 보내면, 상대 사이트가 허락할지 물어봐요
const ask = new URLSearchParams({
  response_type: 'code',
  client_id: 'trip-note',
  redirect_uri: 'https://trip.example.com/back',
  scope: 'openid email',
  state: 'x7k2', // 진짜로는 crypto.randomUUID() 로 만들어요
});
console.log(\`https://login.example.com/authorize?\${ask}\`);

// 2. 허락하면 돌아올 주소에 코드가 붙어 와요
const back = '/back?code=ab12&state=x7k2';
const readAnswer = (path) =>
  Object.fromEntries(new URL(path, ask.get('redirect_uri')).searchParams);
console.log(readAnswer(back));

// 3. 보낼 때의 state 와 같을 때만 믿고, 코드를 토큰으로 바꿔요
const { state } = readAnswer(back);
console.log('믿어도 될까요?', state === ask.get('state') ? '네' : '아니요');`,
    see: ['idea-jwt', 'idea-cookie-session', 'idea-api-key', 'idea-csrf', 'credentials', 'url-search-params'],
    kw: '오어스 소셜 로그인 간편 로그인 sns 로그인 계정 연동 OIDC OpenID 인가 코드 authorization code redirect_uri 리다이렉트 PKCE 동의 화면',
    mdn: 'Web/Security/Authentication/Federated_identity',
  },
  {
    id: 'idea-same-origin', name: '같은 출처', ko: '주소의 앞부분이 같은 곳', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '주소의 프로토콜, 도메인, 포트가 모두 같으면 같은 출처예요. 브라우저는 출처가 다르면 서로의 내용을 못 읽게 막아서, 다른 사이트가 내 메일이나 통장을 엿보지 못해요.',
    pro: '이 벽을 동일 출처 정책이라고 해요. 막는 것은 주로 읽기예요. 다른 출처의 그림과 스크립트를 넣거나, 폼을 보내거나, 링크로 가는 일은 돼요. fetch 의 응답, 다른 창의 DOM, localStorage 와 IndexedDB 가 출처를 따져요. 쿠키는 기준이 달라서 포트를 가리지 않고, Domain 을 적으면 하위 도메인과도 나눠 써요. SameSite 쿠키가 보는 ‘같은 사이트’ 는 더 넉넉해요. https://m.example.com 과 https://example.com 은 출처는 달라도 같은 사이트예요.',
    tips: [
      'www 가 붙은 주소와 안 붙은 주소는 다른 출처예요. 한쪽에서 저장한 localStorage 가 다른 쪽에서는 안 보여요.',
      '파일을 두 번 눌러 열면 주소가 file 로 시작해요. 이때는 파일마다 다른 출처로 쳐서 fetch 와 모듈이 막히니 로컬 서버로 열어요.',
      '다른 출처의 창과 말을 주고받으려면 postMessage 를 쓰고, 받을 때는 event.origin 부터 확인해요.',
    ],
    code: `const page = 'https://example.com/trip';
console.log(new URL(page).origin);

const links = [
  'https://example.com/map',
  'http://example.com/trip',
  'https://m.example.com/trip',
  'https://example.com:8080/trip',
];
const isSame = (link) => new URL(link).origin === new URL(page).origin;
console.log(links.map(isSame));

// 443 은 https 의 본래 포트라서 적어도 같은 출처예요
console.log(isSame('https://example.com:443/trip'));`,
    see: ['fetch-cors', 'url', 'post-message', 'idea-csrf', 'idea-localhost', 'local-storage'],
    kw: 'same origin 동일 출처 정책 SOP 오리진 origin 도메인 프로토콜 포트 다른 사이트 막힘 cross origin 교차 출처 same site 차이',
    mdn: 'Web/Security/Defenses/Same-origin_policy',
  },
  {
    id: 'idea-https', name: 'HTTPS', ko: '잠가서 보내는 편지', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: 'HTTP 로 주고받는 글을 잠가서 보내는 방식이에요. 카페 와이파이처럼 남과 함께 쓰는 길에서도 엿보거나 바꿔치기할 수 없고, 찾아간 서버가 진짜인지도 확인해 줘요.',
    pro: 'TLS 라는 약속이 세 가지를 맡아요. 내용을 숨기고, 중간에 바뀌지 않았는지 보고, 인증서로 그 도메인의 서버가 맞는지 확인해요. 포트는 443 이에요. 경로와 물음표 뒤, 헤더, 본문은 모두 잠기지만 어느 도메인에 가는지는 보통 드러나요. 자물쇠는 통신이 안전하다는 뜻이지 그 사이트가 착하다는 뜻은 아니에요. 서비스 워커, 위치, 카메라, 클립보드 같은 기능은 HTTPS 에서만 돼요. localhost 는 예외로 쳐 줘요.',
    tips: [
      'https 페이지에 http 로 적은 스크립트와 fetch 는 막혀요(혼합 콘텐츠). 그림과 파일 주소까지 모두 https 로 적어요.',
      '인증서에는 기한이 있어요. 새로 받는 것의 최대 기한은 2026년 3월 200일, 2027년 3월 100일, 2029년 3월 47일로 줄어요. 저절로 새로 받게 해 둬요.',
      'Strict-Transport-Security 헤더를 보내 두면, 브라우저가 다음부터 http 로 적은 주소도 https 로 바꿔서 가요.',
    ],
    code: `// 잠그는 원리만 흉내 냈어요. 진짜는 TLS 가 하니 직접 만든 암호는 쓰지 않아요
const key = [23, 90, 4, 177, 151, 62, 8, 200]; // 둘만 아는 열쇠
const mix = (bytes) => bytes.map((byte, i) => byte ^ key[i % key.length]);

const lock = (text) => mix(new TextEncoder().encode(text));
const unlock = (bytes) => new TextDecoder().decode(mix(bytes));

// 길 중간에서 엿보면 이런 숫자만 보여요
const letter = 'jeju 12';
console.log(lock(letter));

// 같은 열쇠를 가진 서버는 도로 읽어요
console.log(unlock(lock(letter)));`,
    see: ['idea-http', 'idea-localhost', 'service-worker', 'crypto-subtle', 'geolocation', 'idea-cookie-session', 'msg-mixed-content'],
    kw: 'http https 차이 자물쇠 SSL TLS 인증서 암호화 보안 연결 안전하지 않음 주의 요함 혼합 콘텐츠 mixed content 443 HSTS',
    mdn: 'Glossary/HTTPS',
  },
  {
    id: 'idea-dns', name: 'DNS', ko: '이름을 숫자 주소로', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: 'example.com 같은 이름을 컴퓨터가 찾아가는 숫자 주소(IP)로 바꿔 주는 전화번호부예요. 주소창에 주소를 치면 브라우저가 맨 먼저 여기에 물어요.',
    pro: '브라우저와 운영체제가 기억해 둔 답을 먼저 보고, 없으면 통신사나 공개 DNS 서버에 물어요. 답에는 얼마 동안 기억해도 되는지(TTL, 초)가 붙어요. 그래서 서버를 옮겨도 옛 답을 기억하는 사람은 그 시간만큼 옛 서버로 가요. 자주 쓰는 기록은 A(IPv4 주소), AAAA(IPv6 주소), CNAME(다른 이름으로 잇기), MX(메일 서버), TXT(도메인 주인 확인에 쓰는 글)예요. 한글 도메인은 xn--9i5bo9z 같은 영문으로 바꿔서 물어요.',
    tips: [
      '서버를 옮기기 하루 전에 TTL 을 300 으로 낮춰 두면, 바꾸는 날 새 주소가 금방 퍼져요.',
      '남들은 되는데 나만 안 열리면 옛 답이 남은 것일 수 있어요. 터미널의 nslookup 으로 지금 답을 봐요.',
      '이름을 찾는 데도 시간이 걸려요. 곧 쓸 다른 서버가 있으면 link rel="preconnect" 로 미리 이어 둬요.',
    ],
    code: `// 203.0.113 으로 시작하는 것은 설명에만 쓰는 연습용 주소예요
const phoneBook = {
  'example.com': '203.0.113.7',
  'api.example.com': '203.0.113.20',
};
console.log(phoneBook['example.com']);

function findIp(address) {
  const { hostname } = new URL(address);
  return phoneBook[hostname] ?? '그런 이름이 없어요';
}
console.log(findIp('https://api.example.com/weather'));
console.log(findIp('https://exampel.com'));

// 한글 도메인은 이렇게 바꿔서 물어요
console.log(new URL('https://여행.example').hostname);`,
    see: ['url', 'idea-http', 'idea-cdn', 'idea-localhost', 'html:link-dns-prefetch', 'html:link-preconnect'],
    kw: '디엔에스 도메인 연결 네임서버 도메인 주소 IP 아이피 A 레코드 CNAME TTL 전파 시간 사이트에 연결할 수 없음 ERR_NAME_NOT_RESOLVED 한글 도메인 퓨니코드',
    mdn: 'Glossary/DNS',
  },
  {
    id: 'idea-cdn', name: 'CDN', ko: '가까운 곳에서 받기', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '그림이나 JS 같은 파일을 세계 여러 곳의 서버에 나눠 두고, 보는 사람에게 가까운 곳에서 주는 서비스예요. 먼 나라의 서버까지 다녀오지 않아서 빨리 떠요.',
    pro: '가까운 서버는 처음 달라는 사람이 있을 때 원래 서버에서 한 번 받아 와서, Cache-Control 에 적힌 시간만큼 들고 있다가 다음 사람에게 줘요. 멀리 있으면 서버가 아무리 빨라도 늦어요. 빛도 광케이블로 서울과 뉴욕을 다녀오는 데 0.1초가 넘고, 연결을 맺고 잠그느라 몇 번을 오가요. s-maxage 로 CDN 에만 다른 시간을 줄 수 있어요. 파일을 고쳤으면 이름을 바꾸거나 CDN 에 지우라고 알려야 새것이 나가요.',
    tips: [
      '장바구니나 내 정보처럼 사람마다 다른 답이 CDN 에 담기면 남에게 보여요. 그런 응답에는 Cache-Control: private 을 적어요.',
      '남의 CDN 에서 받는 스크립트에는 integrity 와 crossorigin 을 함께 적어요. 파일이 몰래 바뀌면 브라우저가 쓰지 않아요.',
      '유명한 CDN 주소를 쓰면 이미 받아 둔 파일을 나눠 쓴다는 말은 옛말이에요. 이제는 사이트마다 캐시를 따로 둬요.',
    ],
    code: `// 서울에서 서버까지의 거리(km)예요
const servers = { 부산: 325, 도쿄: 1149, 뉴욕: 11053 };

// 빛은 광케이블에서 1밀리초에 200km 쯤 가요. 갔다가 돌아와야 해요
const ms = (km) => Math.round((km * 2) / 200);
console.log(Object.values(servers).map(ms));

// CDN 은 가장 가까운 서버를 골라 이어 줘요
const [nearest] = Object.entries(servers).sort((a, b) => a[1] - b[1]);
console.log(nearest);`,
    see: ['idea-http-cache', 'idea-dns', 'html:attr-integrity', 'html:link-preconnect', 'idea-ssr', 'idea-web-vitals'],
    kw: '씨디엔 콘텐츠 전송 네트워크 엣지 서버 정적 파일 빠르게 사이트 느림 해외 접속 느림 purge 퍼지 이미지 서버 라이브러리 주소',
    mdn: 'Glossary/CDN',
  },
  {
    id: 'idea-http-cache', name: '캐시', ko: '받은 것을 다시 쓰기', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '한 번 받은 파일을 컴퓨터에 두었다가 다시 쓰는 일이에요. 다시 받지 않으니 빠르지만, 서버의 파일을 고쳐도 옛것이 보일 수 있어요. 얼마나 둘지는 서버가 정해서 알려 줘요.',
    pro: 'Cache-Control 헤더에 적어요. max-age=3600 은 한 시간 동안 묻지 않고 그대로 쓰라는 뜻이에요. no-cache 는 이름과 달리, 담아 두되 쓸 때마다 서버에 물어보라는 뜻이에요. 아예 담지 말라는 것은 no-store 예요. 물어볼 때는 담아 둔 파일의 지문(ETag)을 If-None-Match 로 보내고, 그대로면 서버가 본문 없이 304 로 답해요. 이름에 내용의 지문을 넣은 파일(app.3f2a.js)은 max-age 를 1년으로 길게, 그 파일을 부르는 HTML 은 no-cache 로 둬요.',
    tips: [
      '고친 CSS 가 안 보이면 캐시부터 의심해요. 개발자 도구의 네트워크 탭에서 캐시를 끄고 새로 고쳐 봐요.',
      'Cache-Control 을 안 적어도 브라우저가 짐작으로 얼마간 담아 두기도 해요. 둘지 말지 늘 적어요.',
      "'app.js?v=2' 처럼 주소 뒤를 바꾸면 다른 파일로 쳐서 새로 받아요. 빌드 도구가 있으면 이름에 지문을 넣게 하는 편이 확실해요.",
    ],
    code: `// 서버가 파일과 함께 보낸 규칙이에요
const headers = new Headers({
  'Cache-Control': 'max-age=3600',
  ETag: '"3f2a"',
});
const maxAge = Number(headers.get('Cache-Control').split('=')[1]);

// 받은 지 몇 초가 지났는지 보고 정해요
const use = (age) => (age < maxAge ? '그대로 쓰기' : '서버에 묻기');
const ages = [60, 1800, 4000];
console.log(ages.map(use));

// 물을 때는 지문을 보내요. 파일이 그대로면 본문 없이 304 만 와요
const server = (etag) => (etag === '"3f2a"' ? 304 : 200);
console.log(server(headers.get('ETag')));
console.log(server('"0b7c"'));`,
    see: ['headers', 'idea-http-status', 'cache-api', 'idea-cdn', 'service-worker', 'fetch-options'],
    kw: 'cache 캐쉬 Cache-Control max-age no-cache no-store ETag 304 캐시 지우기 비우기 강력 새로고침 수정했는데 안바뀜 옛날 화면 반영 안됨 캐시때문에안바뀌어요',
    mdn: 'Web/HTTP/Guides/Caching',
  },
  {
    id: 'idea-xss', name: 'XSS', ko: '남의 글이 코드로 도는 사고', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '다른 사람이 적은 글이 내 페이지에서 코드로 돌아가는 사고예요. 댓글에 적힌 태그를 그대로 화면에 넣으면, 그 속의 코드가 보는 사람의 정보를 빼 갈 수 있어요.',
    pro: '사이트 간 스크립팅이라고 해요. 저장해 둔 글에서도, 주소에 적힌 값을 그대로 보여 주다가도, JS 가 화면을 바꾸다가도 나요. 막는 첫째는 글을 글자로만 넣는 것이에요. 화면에는 textContent 로 넣고, 서버에서 HTML 을 만들 때는 <, &, 따옴표를 바꿔 적어요. 남이 적은 HTML 을 꼭 보여 줘야 하면 허락한 태그만 남기는 소독기를 거쳐요. 그래도 샐 때를 대비해 CSP 로 내 스크립트만 돌게 하고, 로그인 쿠키에는 HttpOnly 를 붙여요.',
    tips: [
      '코드에서 innerHTML, insertAdjacentHTML, document.write 부터 찾아요. 남의 글이 그리로 들어가는지 하나씩 봐요.',
      '링크도 길이 돼요. 남이 적은 주소는 new URL() 로 풀어서, 프로토콜이 http 나 https 일 때만 href 에 넣어요.',
      '받을 때 거르기보다 보여 줄 때 바꿔 적어요. 같은 글도 HTML, 주소, JS 어디에 넣느냐에 따라 바꿀 글자가 달라요.',
    ],
    html: `<p id="bad"></p>
<p id="good"></p>`,
    css: `p {
  padding: 8px 12px;
  border-radius: 8px;
  background: #dbe1ff;
}
p b {
  background: #ffd65a;
}`,
    code: `const memo = '제주는 <b>맑음</b>'; // 남이 적은 글
const bad = document.querySelector('#bad');
const good = document.querySelector('#good');

bad.innerHTML = memo; // 태그가 진짜 태그가 돼요
good.textContent = memo; // 적힌 글자 그대로 보여요

console.log('innerHTML 로 생긴 태그:', bad.children.length);
console.log('textContent 로 생긴 태그:', good.children.length);`,
    see: ['idea-csp', 'vs-inner-html-text-content', 'inner-html', 'sanitizer', 'make-escape-html', 'html:meta-csp', 'idea-csrf'],
    kw: '크로스 사이트 스크립팅 cross site scripting 스크립트 삽입 보안 취약점 공격 막기 방지 이스케이프 escape 댓글 태그 소독 sanitize CSP',
    mdn: 'Web/Security/Attacks/XSS',
  },
  {
    id: 'idea-csrf', name: 'CSRF', ko: '나인 척 보내는 요청', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '내가 로그인해 둔 사이트에, 다른 사이트가 나 몰래 요청을 보내는 공격이에요. 브라우저가 내 쿠키를 함께 실어 보내면 서버는 내가 한 일로 알아요.',
    pro: '사이트 간 요청 위조라고 해요. 공격한 쪽은 답을 읽지 못하지만, 글쓰기나 송금처럼 보내기만 해도 되는 일은 이뤄져요. 막는 법은 겹쳐 써요. 로그인 쿠키에 SameSite 를 Lax 나 Strict 로 적고, 폼마다 서버가 준 무작위 글자(토큰)를 넣어 견주고, 요청의 Origin 이나 Sec-Fetch-Site 헤더를 봐요. Lax 여도 링크로 여는 GET 에는 쿠키가 실려요. 그래서 자료를 바꾸는 일은 GET 으로 만들지 않아요.',
    tips: [
      'CORS 는 이 공격을 막지 않아요. 답을 못 읽게 할 뿐, 폼으로 보낸 요청은 서버에 닿아요.',
      '쿠키 대신 Authorization 헤더에 토큰을 실으면, 브라우저가 저절로 붙이지 않아서 이 공격에 안 걸려요.',
      'XSS 가 나면 토큰도 읽혀서 이 방어가 모두 뚫려요. XSS 부터 막아요.',
    ],
    code: `// 브라우저가 Sec-Fetch-Site 헤더에 어디서 보냈는지 적어요. JS 로 못 바꿔요
const from = ['same-origin', 'same-site', 'cross-site'];

// 글쓰기나 지우기는 내 페이지에서 온 것만 받아요
const check = (site) => (site === 'same-origin' ? '받아요' : '막아요');
console.log(from.map(check));

// 폼에 숨겨 둔 무작위 글자도 견줘요. 다른 사이트는 이 글자를 몰라요
const session = { user: '가람', token: 'q8w2' };
const tokenOf = (form) => new URLSearchParams(form).get('token');
const isMine = (form) => tokenOf(form) === session.token;
console.log(isMine('city=jeju&token=q8w2'));
console.log(isMine('city=jeju'));`,
    see: ['idea-cookie-session', 'idea-same-origin', 'fetch-cors', 'idea-xss', 'idea-http-methods', 'html:input-hidden'],
    kw: '씨서프 사이트 간 요청 위조 cross site request forgery 토큰 SameSite 보안 공격 막기 방지 폼 위조 csrf token 403 Forbidden',
    mdn: 'Web/Security/Attacks/CSRF',
  },
  {
    id: 'idea-browser-render', name: '화면이 그려지는 차례', ko: 'HTML 에서 그림까지', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '브라우저는 HTML 을 읽어 요소의 나무(DOM)를 만들고, CSS 를 입히고, 자리와 크기를 재고, 칠해서 화면에 올려요. 이 차례를 알면 무엇이 화면을 늦추는지 보여요.',
    pro: 'HTML 로 DOM 을, CSS 로 CSSOM 을 만들고, 둘을 합쳐 화면에 보일 것만 모은 렌더 트리를 만들어요. 그다음 레이아웃(자리와 크기), 페인트(칠하기), 합성(겹치기) 차례예요. head 의 CSS 는 다 올 때까지 그리기를 막아요. defer 나 async 가 없는 script 는 HTML 읽기를 멈추게 하고, 앞에 아직 안 온 CSS 가 있으면 그것도 기다려요. 60Hz 화면이면 16.7밀리초마다 한 장이라, 그 안에 JS 와 이 차례를 마쳐야 끊기지 않아요.',
    tips: [
      'script 는 head 에 defer 를 붙여 적어요. HTML 읽기를 막지 않고, 적은 차례대로 돌아요.',
      '첫 화면의 큰 그림에는 loading="lazy" 를 붙이지 않아요. 자리를 잰 뒤에야 받기 시작해서 늦게 떠요.',
      'display: none 인 요소는 렌더 트리에 없어서 자리를 안 재요. visibility: hidden 은 안 보여도 자리를 차지해요.',
    ],
    html: '<h1>제주 여행</h1>',
    css: `h1 {
  width: 200px;
  height: 48px;
  font-size: 24px;
  line-height: 48px;
  color: #3451c6;
}`,
    code: `const title = document.querySelector('h1');
const size = title.getBoundingClientRect();

console.log('1 나무 만들기:', title.parentElement, title);
console.log('2 CSS 입히기:', getComputedStyle(title).color);
console.log('3 자리 재기:', size.width, size.height);

// 이 함수가 끝나면 브라우저가 화면을 칠해요
requestAnimationFrame(() => console.log('4 칠하기: 이제 보여요'));`,
    see: ['idea-reflow', 'dom-tree', 'request-animation-frame', 'event-loop', 'html:attr-defer', 'css:idea-perf-animation'],
    kw: '렌더링 과정 브라우저 동작 원리 주소창에 치면 크리티컬 렌더링 패스 critical rendering path DOM CSSOM 렌더 트리 레이아웃 페인트 합성 첫 화면 느림',
    mdn: 'Web/Performance/Guides/Critical_rendering_path',
  },
  {
    id: 'idea-reflow', name: '리플로 · 리페인트', ko: '다시 놓기, 다시 칠하기', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '화면이 바뀌면 브라우저가 요소의 자리를 다시 재거나(리플로) 색만 다시 칠해요(리페인트). 자리를 다시 재는 쪽이 훨씬 무거워서, 자주 일어나면 화면이 버벅여요.',
    pro: '너비, 글자 크기, 요소 더하고 빼기는 자리부터 다시 재요. 색과 그림자는 칠하기부터, transform 과 opacity 는 보통 겹치기만 다시 해요. 브라우저는 바뀐 것을 모았다가 화면을 그릴 때 한 번에 계산해요. 그런데 값을 바꾼 바로 뒤에 offsetWidth 나 getBoundingClientRect() 로 크기를 읽으면, 맞는 값을 주려고 그 자리에서 계산해요. 반복문에서 쓰기와 읽기를 번갈아 하면 돌 때마다 이 일이 생겨요. 먼저 다 읽고 나서 다 써요.',
    tips: [
      '성능 탭으로 녹화했을 때 레이아웃 막대가 빗살처럼 이어지면, 읽기와 쓰기가 섞인 반복문을 찾아요.',
      '여러 요소를 넣을 때는 배열에 모았다가 append(...items) 로 한 번에 넣어요.',
      '자주 바뀌는 상자에 CSS 의 contain: content 를 주면 다시 재는 일이 덜 번져요. 높이까지 정하고 contain: strict 를 줘야 그 상자 안에서 끝나요.',
    ],
    html: '<div id="list"></div>',
    css: `#list i {
  display: inline-block;
  width: 4px;
  height: 12px;
  margin: 1px;
  background: #3451c6;
}`,
    code: `// 번갈아 하면 읽을 때마다 자리를 다시 재요
function mixed(bars) {
  for (const bar of bars) {
    const width = bar.offsetWidth; // 읽기
    bar.style.width = width + 1 + 'px'; // 쓰기
  }
}

// 먼저 다 읽고 나서 다 쓰면, 한 번만 다시 재요
function grouped(bars) {
  const widths = bars.map((bar) => bar.offsetWidth);
  bars.forEach((bar, i) => (bar.style.width = widths[i] + 1 + 'px'));
}

const list = document.querySelector('#list');
list.innerHTML = '<i></i>'.repeat(600);
for (const work of [mixed, grouped]) {
  const start = performance.now();
  work([...list.children]);
  list.getBoundingClientRect();
  console.log(work.name, (performance.now() - start).toFixed(1) + 'ms');
}`,
    see: ['idea-dom-batch', 'idea-browser-render', 'element-size', 'get-bounding-client-rect', 'request-animation-frame', 'document-fragment', 'css:contain'],
    kw: 'reflow repaint 레이아웃 스래싱 layout thrashing 강제 레이아웃 버벅임 렉 걸림 화면 느림 성능 최적화 다시 그리기 offsetHeight',
    mdn: 'Glossary/Reflow',
  },
  {
    id: 'idea-web-vitals', name: '웹 바이탈', ko: '빠르기를 재는 세 숫자', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '페이지가 쓰기 좋은지 재는 세 숫자예요. 가장 큰 내용이 언제 보이는지(LCP), 누르면 얼마나 빨리 바뀌는지(INP), 화면이 얼마나 밀리는지(CLS)를 봐요.',
    pro: '좋음은 LCP 2.5초 이하, INP 200밀리초 이하, CLS 0.1 이하예요. 4초, 500밀리초, 0.25 를 넘으면 나쁨이고 그 사이는 고칠 곳이 있다는 뜻이에요. 실제 방문을 모아서 75번째 백분위수로 정해요. 방문 넷 가운데 셋이 그 값이거나 더 좋다는 뜻이에요. INP 는 2024년 3월에 첫 입력만 보던 FID 를 대신했어요. CLS 는 크롬 계열에서만 잴 수 있고, LCP 와 INP 는 파이어폭스와 사파리도 2025년까지 모두 넣었어요.',
    tips: [
      '내 컴퓨터에서는 빠르게 나오기 쉬워요. 실제 방문자의 값을 모아 봐야 휴대폰과 느린 통신의 사정이 보여요.',
      '그림에 width 와 height 를 적고 늦게 오는 알림의 자리를 미리 비워 두면, CLS 가 크게 줄어요.',
      'INP 가 나쁘면 누른 뒤에 도는 긴 JS 를 나눠요. 화면부터 바꾸고 나머지는 뒤로 미뤄요.',
    ],
    code: `// [이하면 좋음, 넘으면 나쁨] LCP 와 INP 는 밀리초예요
const limits = { LCP: [2500, 4000], INP: [200, 500], CLS: [0.1, 0.25] };

function grade([name, value]) {
  const [good, poor] = limits[name];
  if (value <= good) return '좋음';
  return value > poor ? '나쁨' : '고쳐요';
}

const page = { LCP: 2100, INP: 340, CLS: 0.31 };
console.log(Object.entries(page).map(grade));

// 방문마다 값이 달라요. 작은 것부터 세워서 75% 자리의 값을 써요
const visits = [1800, 5200, 2300, 2100].sort((a, b) => a - b);
const p75 = visits[Math.ceil(visits.length * 0.75) - 1];
console.log(p75, grade(['LCP', p75]));`,
    see: ['performance-observer', 'idea-browser-render', 'idea-reflow', 'html:attr-loading', 'scheduler', 'idea-code-splitting'],
    kw: '코어 웹 바이탈 core web vitals LCP INP CLS FID 페이지 속도 사이트 느림 점수 성능 측정 라이트하우스 lighthouse 검색 순위',
    mdn: 'Web/Performance',
  },
  {
    id: 'idea-code-splitting', name: '나눠 받기', ko: '쓸 때 받는 코드', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '사이트의 JS 를 한 덩어리로 다 받지 않고, 쓸 때가 된 조각만 그때 받는 방법이에요. 지도 단추를 누른 사람만 지도 코드를 받으니 첫 화면이 빨리 떠요.',
    pro: '함수처럼 부르는 import() 가 조각을 받아 와요. 번들러는 이 자리를 보고 그 파일을 따로 떼어 묶어요(청크). 페이지마다 나누거나, 눌러야 열리는 큰 것(지도, 글 편집기, 차트)을 떼는 것이 보통이에요. 너무 잘게 나누면 요청이 늘어 오히려 느려요. 새 판을 올리면서 옛 조각을 지우면, 그 전에 페이지를 열어 둔 사람은 import() 가 실패해요. 옛 조각을 얼마간 남겨 두고, 실패하면 새로 고치라고 알려요.',
    tips: [
      '받는 동안 아무 일도 없으면 고장으로 보여요. 단추를 잠그고 ‘여는 중이에요’ 라고 보여 줘요.',
      '첫 화면에 꼭 쓰는 것은 나누지 않아요. 페이지가 뜬 뒤에 또 받으러 가서 오히려 늦어요.',
      '무엇이 큰지부터 봐요. 번들러의 분석 기능으로 크기를 재고, 큰 꾸러미부터 떼어 내요.',
    ],
    html: `<button id="open">지도 열기</button>
<p id="map">지도 코드를 아직 안 받았어요</p>`,
    code: `const button = document.querySelector('#open');
const box = document.querySelector('#map');

// 지도 코드는 누른 사람만 이때 받아요
button.addEventListener('click', async () => {
  const { showMap } = await import(mapFile);
  showMap(box, '제주');
});

// 단추에 손이 가면 미리 받아 둬요. 두 번 불러도 한 번만 받아요
button.addEventListener('pointerenter', () => import(mapFile));

// 연습이라 코드를 담은 주소를 써요. 보통은 './map.js' 처럼 적어요
const mapFile = \`data:text/javascript,
  console.log('지도 코드를 받았어요');
  export function showMap(box, city) {
    box.textContent = city + ' 지도를 그렸어요';
  }\`;`,
    see: ['import-dynamic', 'idea-bundler', 'html:link-modulepreload', 'intersection-observer', 'idea-web-vitals', 'idea-spa'],
    kw: '코드 스플리팅 code splitting 코드 분할 동적 임포트 지연 로딩 lazy loading 레이지 청크 chunk 번들 크기 줄이기 첫 화면 느림 조각',
    mdn: 'Glossary/Code_splitting',
  },
  {
    id: 'idea-npm', name: 'npm', ko: '남이 만든 코드 받기', cat: 'net', lv: 2, kind: 'idea', tok: [], norun: true,
    easy: '남이 만들어 올린 코드를 모아 둔 곳이고, 그것을 받아 주는 명령의 이름이기도 해요. 날짜 계산처럼 흔한 기능을 꾸러미(패키지)로 받아서 import 로 불러 써요.',
    pro: 'Node 를 깔면 함께 깔려요. npm install 로 받으면 꾸러미는 node_modules 폴더에 들어가고, package.json 에 이름이, package-lock.json 에 실제로 받은 버전이 적혀요. 이 두 파일은 Git 에 넣고 node_modules 는 넣지 않아요. 다른 컴퓨터에서는 npm install 만 치면 똑같이 받아요. 올릴 사이트를 만들 때는 잠금 파일 그대로만 받는 npm ci 를 써요. 개발할 때만 쓰는 도구는 -D 를 붙여 받고, 한 번 쓰고 말 도구는 깔지 않고 npx 로 돌려요.',
    tips: [
      '글자 하나만 다른 가짜 꾸러미가 있어요. 이름을 외워서 치지 말고 공식 문서의 명령을 복사해요.',
      '깔릴 때 제 스크립트를 돌리는 나쁜 꾸러미가 있었어요. npm 12 부터는 막혀 있고, 믿는 것만 npm approve-scripts 로 허락해요.',
      '한두 줄로 되는 일은 직접 써요. 꾸러미가 늘수록 올려 줄 것과 조심할 것도 늘어요.',
    ],
    code: `// 터미널에서 꾸러미를 받아요
// npm install date-fns

// 그다음부터는 이름으로 불러 써요
import { addDays, format } from 'date-fns';

const start = new Date(2026, 11, 24);
console.log(format(addDays(start, 3), 'M월 d일'));

// 더 새것이 나왔는지, 알려진 구멍이 있는지 살펴봐요
// npm outdated
// npm audit`,
    see: ['idea-package-json', 'idea-semver', 'idea-bundler', 'import', 'import-map', 'msg-bare-specifier', 'idea-open-source'],
    kw: '엔피엠 패키지 설치 npm install 라이브러리 깔기 node_modules 노드 Node 모듈 npx npm ci 꾸러미 package manager 의존성',
    mdn: 'Learn_web_development/Extensions/Client-side_tools/Package_management',
  },
  {
    id: 'idea-package-json', name: 'package.json', ko: '프로젝트의 이름표', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '프로젝트 폴더 맨 위에 두는 이름표예요. 이름과 버전, 쓰는 꾸러미의 목록, 자주 치는 명령의 별명을 적어요. 이 파일이 있으면 다른 컴퓨터에서도 똑같이 차려요.',
    pro: 'dependencies 는 사이트가 돌 때 쓰는 꾸러미, devDependencies 는 만들 때만 쓰는 도구예요. scripts 에 적은 별명은 npm run dev 처럼 돌리고, test 와 start 는 run 을 빼도 돼요. "type": "module" 을 적으면 Node 가 .js 파일을 import 를 쓰는 모듈로 읽어요. "private": true 는 실수로 npm 에 올리는 일을 막아요. 버전 앞의 ^ 는 앞자리가 같은 새것까지 받아도 된다는 뜻이고, 실제로 받은 버전은 package-lock.json 에 따로 적혀요.',
    tips: [
      'JSON 이라서 주석과 마지막 쉼표를 못 적어요. 하나라도 있으면 npm 이 파일을 못 읽어요.',
      '꾸러미 목록은 손으로 고치지 말고 npm install 과 npm uninstall 로 더하고 빼요. 잠금 파일까지 함께 맞춰 줘요.',
      '새로 시작할 때 npm init -y 를 치면 기본 꼴이 생겨요. npm run 만 치면 적어 둔 별명이 모두 보여요.',
    ],
    code: `// package.json 은 이렇게 적힌 글이에요
const file = \`{
  "name": "trip-note",
  "version": "1.4.2",
  "private": true,
  "type": "module",
  "scripts": { "dev": "node --watch app.js", "test": "node --test" },
  "dependencies": { "date-fns": "^4.1.0" },
  "devDependencies": { "prettier": "^3.6.0" }
}\`;

// npm run dev 를 치면 여기서 별명을 찾아 그 명령을 돌려요
const scripts = JSON.parse(file).scripts;
console.log(scripts['dev']);

// npm install 은 두 목록에 적힌 꾸러미를 모두 받아요
const { dependencies, devDependencies } = JSON.parse(file);
console.log({ ...dependencies, ...devDependencies });`,
    see: ['idea-npm', 'idea-semver', 'idea-json', 'module-script', 'idea-bundler', 'idea-unit-test'],
    kw: '패키지 제이슨 scripts npm run dependencies devDependencies type module 의존성 목록 프로젝트 설정 파일 npm init 스크립트 별명',
    mdn: 'Learn_web_development/Extensions/Client-side_tools/Package_management',
  },
  {
    id: 'idea-semver', name: '버전 번호', ko: '세 자리에 담긴 뜻', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '1.4.2 처럼 점으로 나눈 세 숫자로, 무엇이 얼마나 바뀌었는지 알리는 약속이에요. 앞자리가 오르면 쓰던 코드가 깨질 수 있고, 가운데는 새 기능, 끝은 고장을 고친 것이에요.',
    pro: '유의적 버전(SemVer)이라고 하고, 차례로 major, minor, patch 라고 불러요. 윗자리가 오르면 아랫자리는 0 으로 돌아가서, 1.4.2 에 기능을 더하면 1.5.0 이에요. package.json 의 "^1.4.2" 는 2.0.0 전까지, "~1.4.2" 는 1.5.0 전까지 새것을 받아요. 앞자리가 0 이면 아직 굳지 않은 판이라 "^0.4.2" 는 0.5.0 전까지만 받아요. 뒤에 -beta.1 이 붙은 것은 그 번호의 정식 판보다 앞선 시험판이에요.',
    tips: [
      '글자로 세우면 1.10.0 이 1.4.2 앞에 와요. 숫자로 견주고, -beta 까지 섞여 있으면 semver 꾸러미에 맡겨요.',
      '약속일 뿐이라 끝자리만 올라도 깨지는 일이 있어요. 잠금 파일(package-lock.json)로 받은 버전을 묶어 둬요.',
      '앞자리가 오른 새 판은 바로 올리지 않아요. 바뀐 것을 적은 글(CHANGELOG)부터 읽어요.',
    ],
    code: `const now = '1.4.2';
const read = (version) => {
  const [major, minor, patch] = version.split('.').map(Number);
  return { major, minor, patch };
};
console.log(read(now));

// 글자로 세우면 1.10 이 1.4 앞에 와요. 숫자로 견줘야 맞아요
const list = ['1.4.2', '1.10.0', '2.0.0'];
const byNumber = (a, b) => a.localeCompare(b, 'en', { numeric: true });
console.log('글자로:', list.toSorted());
console.log('숫자로:', list.toSorted(byNumber));

// ^1.4.2 는 앞자리가 같고 1.4.2 보다 새로운 것을 모두 받아요
const fits = (v) => read(v).major === 1 && byNumber(v, now) >= 0;
console.log('^1.4.2 로 받을 것:', list.filter(fits));`,
    see: ['idea-npm', 'idea-package-json', 'string-locale-compare', 'array-to-sorted', 'intl-collator', 'idea-git'],
    kw: '시맨틱 버저닝 semver semantic versioning 유의적 버전 메이저 마이너 패치 major minor patch 캐럿 틸드 ^ ~ 버전 비교 정렬',
  },
  {
    id: 'idea-bundler', name: '번들러', ko: '나눠 쓴 파일 묶기', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '여러 파일로 나눠 쓴 코드를 브라우저가 받기 좋게 한두 파일로 묶어 주는 도구예요. 쓰는 사람은 나눠서 편하게 쓰고, 보는 사람은 적은 파일을 빨리 받아요.',
    pro: "시작 파일에서 import 를 따라가며 쓰인 파일을 모두 찾아 묶어요. 묶으면서 하는 일이 더 있어요. 'date-fns' 처럼 이름만 적은 꾸러미를 진짜 파일로 이어 주고, 안 쓰는 export 를 빼고(트리 셰이킹), 코드를 압축하고, 파일 이름에 내용의 지문을 붙여요. import() 를 쓴 자리는 따로 떼어 둬요. 개발할 때는 고친 모듈만 갈아 끼워서, 새로 고치지 않아도 바뀐 것이 보여요(HMR). 요즘은 이 모두를 품은 빌드 도구를 써요.",
    tips: [
      '파일 몇 개뿐인 페이지에는 없어도 돼요. 요즘 브라우저는 script type="module" 로 나눠 쓴 파일을 바로 읽어요.',
      '묶은 파일에서 난 오류는 줄 번호만 봐서는 알 수 없어요. 소스맵을 만들어 두면 원래 파일의 줄이 보여요.',
      "import './style.css' 처럼 CSS 나 그림을 부르는 줄은 번들러의 기능이에요. 브라우저에 그대로 주면 오류가 나요.",
    ],
    code: `// 아주 작은 흉내예요. 진짜는 문법을 읽고, 겹치는 이름도 바꿔 줘요
const files = {
  'main.js': "import { sky } from './sky.js'; console.log(sky);",
  'sky.js': "export const sky = '맑음';",
};

// import 줄을 만나면 그 파일의 내용으로 바꿔 넣어요
const importLine = new RegExp("import .+ from './(.+?)';", 'g');
function bundle(files, name) {
  const putIn = (line, next) => bundle(files, next);
  return files[name].replace(importLine, putIn).replaceAll('export ', '');
}
console.log(bundle(files, 'main.js'));`,
    see: ['module-script', 'idea-npm', 'idea-minify', 'idea-code-splitting', 'idea-transpile', 'import', 'idea-tree-shaking'],
    kw: 'bundler 번들링 묶기 빌드 build 트리 셰이킹 tree shaking 소스맵 source map HMR 파일 합치기 하나로 배포 dist 웹팩 바이트',
    mdn: 'Learn_web_development/Extensions/Client-side_tools/Overview',
  },
  {
    id: 'idea-transpile', name: '트랜스파일', ko: '옛 문법으로 옮겨 적기', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '새 문법으로 쓴 코드를 옛 브라우저도 읽는 문법으로 옮겨 적는 일이에요. 요즘 말을 옛말로 바꾸는 셈이라, 적는 법만 달라지고 하는 일은 같아요.',
    pro: '브라우저는 모르는 문법이 한 군데라도 있으면 그 파일을 통째로 돌리지 않아요. 그래서 올리기 전에 미리 옮겨요. 어디까지 옮길지는 도구의 목표(target)로 정해요. es2020 이면 ?. 와 ?? 는 그대로 두고, 그 뒤에 나온 문법만 옮겨요. 새로 생긴 메서드나 전역 함수는 옮겨지지 않아서 폴리필로 채워요. TypeScript 의 종류를 지우고 JSX 를 함수 부르기로 바꾸는 일도 같은 도구가 해요.',
    tips: [
      '목표를 너무 낮게 잡으면 코드가 길어지고 느려져요. 방문자가 쓰는 브라우저를 보고 정해요.',
      '옮긴 파일은 고치지 않아요. 다음에 만들 때 덮여 사라지니 원래 코드를 고쳐요.',
      '옛 브라우저에서 SyntaxError 가 나면 문법이 안 옮겨진 것이고, is not a function 이면 기능이 없는 것이에요.',
    ],
    code: `// 흉내예요. 진짜 도구는 글자가 아니라 문법을 읽어서 바꿔요
const code = 'temp ?? 0';
const toOld = (text) =>
  text.replace(/(\\w+) \\?\\? (\\w+)/, '$1 != null ? $1 : $2');
console.log(toOld(code));

// 적는 법은 달라도 나오는 값은 같아요
for (const temp of [18, null]) {
  console.log(temp ?? 0, temp != null ? temp : 0);
}`,
    see: ['idea-polyfill', 'op-nullish', 'idea-bundler', 'idea-typescript', 'idea-jsx', 'msg-unexpected-token'],
    kw: 'transpile 트랜스파일러 컴파일 compile 바벨 babel 옛날 브라우저 구형 호환 target es5 es6 문법 변환 바꾸기',
  },
  {
    id: 'idea-polyfill', name: '폴리필', ko: '없는 기능 채우기', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '옛 브라우저에 없는 기능을 JS 로 똑같이 만들어 채워 넣는 코드예요. 벽의 구멍을 메우는 반죽의 이름에서 온 말이에요. 기능이 이미 있으면 아무 일도 안 해요.',
    pro: '먼저 기능이 있는지 보고, 없을 때만 표준과 똑같이 움직이는 것을 넣어요. 프로토타입에 넣을 때 defineProperty 를 쓰면 for...in 에 끼어들지 않아요. 메서드와 전역 함수는 채울 수 있지만, ?. 나 async 같은 문법은 못 채워서 트랜스파일로 옮겨요. Proxy 처럼 엔진이 도와야 하는 기능도 똑같이는 못 만들어요. 보통은 직접 쓰지 않고 core-js 같은 꾸러미에서, 목표로 한 브라우저에 없는 것만 골라 넣게 해요.',
    tips: [
      '표준에 없는 이름을 배열이나 문자열의 프로토타입에 더하지 않아요. 나중에 같은 이름이 표준이 되면 부딪쳐요.',
      '폴리필을 남의 주소에서 바로 불러오지 않아요. 2024년에 주인이 바뀐 주소가 나쁜 코드를 내보낸 일이 있었어요.',
      '해마다 한 번은 줄여요. 이제 모든 브라우저에 있는 기능이라면 폴리필은 짐일 뿐이에요.',
    ],
    code: `// 이미 있으면 건너뛰고, 없는 브라우저에만 채워요
if (!Array.prototype.at) {
  Object.defineProperty(Array.prototype, 'at', {
    configurable: true,
    writable: true,
    value(index) {
      const i = Math.trunc(index) || 0; // 1.5 는 1 로, 빈 값은 0 으로
      return this[i < 0 ? this.length + i : i];
    },
  });
}

// 그다음부터는 어느 브라우저에서나 똑같이 써요
const cities = ['서울', '부산', '제주'];
const last = cities.at(-1);
console.log(last);`,
    see: ['idea-transpile', 'array-at', 'object-define-property', 'prototype', 'msg-not-function', 'css:at-supports'],
    kw: 'polyfill 폴리필 core-js 코어제이에스 옛날 브라우저 구형 지원 안 하는 기능 없는 메서드 호환성 shim 심 is not a function',
    mdn: 'Glossary/Polyfill',
  },
  {
    id: 'idea-minify', name: '압축', ko: '빈칸과 긴 이름 줄이기', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '코드에서 빈칸과 줄바꿈과 주석을 빼고, 긴 이름을 짧게 바꿔 파일을 줄이는 일이에요. 하는 일은 그대로인데 받을 양이 줄어서 페이지가 빨리 떠요.',
    pro: '서버가 보낼 때 하는 gzip 이나 Brotli 압축과는 다른 일이에요. 그쪽은 브라우저가 풀어서 원래 글로 되돌리고, 이쪽은 코드 자체가 짧아져요. 둘은 함께 써요. 전역 이름과 객체의 속성 이름은 밖에서 쓸 수 있어 그대로 두고, 함수나 모듈 안에서만 쓰는 이름을 줄여요. 그래서 함수의 name 이나 toString() 에 기대는 코드는 줄인 뒤에 달라질 수 있어요. CSS 와 HTML 도 줄여요. 줄인 파일에는 app.min.js 처럼 이름을 붙이기도 해요.',
    tips: [
      '읽기 어려워질 뿐 숨겨지지 않아요. 코드에 적은 비밀번호나 API 키는 줄인 파일에도 그대로 있어요.',
      '손으로 줄이지 않아요. 코드는 읽기 좋게 쓰고, 빌드할 때 도구가 줄이게 해요.',
      '줄인 코드를 들여다봐야 하면 개발자 도구의 { } 단추를 눌러요. 한 줄로 붙은 코드를 펴서 보여 줘요.',
    ],
    code: `// 흉내예요. 문자열 속의 // 까지 지워 버려서, 진짜로는 도구를 써요
const code = 'let sum = a + b; // 합계';
const squeeze = (text) =>
  text.replace(/\\/\\/.*/, '').replace(/\\s*([=+;])\\s*/g, '$1');
console.log(squeeze(code));
console.log(code.length, squeeze(code).length);

// 도구는 함수 안에서만 쓰는 이름도 한 글자로 줄여요. 하는 일은 같아요
const before = (dailyCost, days) => dailyCost * days;
const after = (a, b) => a * b;
console.log(before(40000, 3), after(40000, 3));`,
    see: ['idea-bundler', 'idea-transpile', 'idea-code-splitting', 'idea-http-cache', 'idea-api-key', 'idea-web-vitals'],
    kw: 'minify 미니파이 난독화 uglify 어글리파이 코드 줄이기 파일 크기 용량 min.js gzip brotli 브로틀리 공백 제거 최적화',
    mdn: 'Glossary/Minification',
  },
  {
    id: 'idea-typescript', name: 'TypeScript', ko: '종류를 적어 두는 JS', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: 'JS 에 값의 종류를 적는 법을 더한 말이에요. ‘이 칸은 숫자’ 라고 적어 두면, 돌려 보기 전에 편집기가 잘못 넣은 값과 틀린 이름에 빨간 줄을 그어 줘요.',
    pro: "브라우저가 읽는 JS 로 바꿀 때 적어 둔 종류는 모두 지워져요. 그래서 돌 때는 아무것도 지켜 주지 않아요. 서버나 폼에서 온 값은 여전히 JS 로 확인해야 해요. 객체의 꼴에는 interface 나 type 으로 이름을 붙이고, 정해진 글자만 받으려면 'sunny' | 'rain' 처럼 적어요. 다 적지 않아도 처음 값을 보고 알아서 종류를 짐작해요. 바꾸는 일은 tsc 나 빌드 도구가 하고, Node 는 22.18 부터 종류만 지우고 바로 돌려요.",
    tips: [
      '막힌다고 any 를 적으면 검사가 꺼져요. 모르는 값은 unknown 으로 받고, typeof 로 확인한 다음 써요.',
      'JS 파일 맨 위의 주석에 @ts-check 를 적으면, TypeScript 로 바꾸지 않아도 편집기가 종류를 봐 줘요.',
      '6.0 부터는 꼼꼼히 보는 strict 가 기본이에요. 옛 프로젝트를 올릴 때 오류가 쏟아지면 파일 하나씩 고쳐요.',
    ],
    code: `// TypeScript 코드예요. 콜론 뒤에 적은 것이 종류예요
const ts = 'const temp: number = 18;';

// 종류만 지우면 그대로 JS 예요. 진짜로는 tsc 나 빌드 도구가 해요
const toJs = (code) => code.replace(/: (number|string)/g, '');
console.log(toJs(ts));
console.log(toJs('function label(city: string, temp: number) {}'));

// JS 에도 주석으로 종류를 적으면 편집기가 똑같이 알려 줘요
/** @param {number} temp */
const isHot = (temp) => temp >= 28;
console.log(isHot(31));`,
    see: ['idea-type-check', 'typeof', 'type-conversion', 'idea-transpile', 'idea-npm', 'idea-jsx'],
    kw: '타입스크립트 타입 스크립트 ts tsc 타입 지정 type interface 인터페이스 any unknown 정적 타입 자료형 JSDoc ts-check 빨간 줄',
    mdn: 'Glossary/TypeScript',
  },
  {
    id: 'idea-jsx', name: 'JSX', ko: 'JS 안에 적는 태그', cat: 'net', lv: 2, kind: 'idea', tok: [], norun: true,
    easy: 'JS 안에 태그를 그대로 적는 문법이에요. 목록을 도는 코드와 화면에 나올 태그를 한곳에서 읽을 수 있어요. 중괄호 안에는 JS 로 만든 값을 넣어요.',
    pro: '브라우저는 이 문법을 몰라서, 빌드 도구가 태그마다 함수 부르기로 바꿔 줘요. HTML 이 아니라 JS 라서 다른 점이 있어요. React 에서는 class 를 className, for 를 htmlFor 라고 적어요. img 처럼 닫는 태그가 없는 것도 끝에 / 를 넣어 닫고, 맨 바깥은 하나여야 해서 여럿이면 <>…</> 로 감싸요. 중괄호에는 값이 되는 식만 들어가니 if 대신 삼항 연산자나 && 를 써요. 중괄호로 넣은 글은 태그로 읽지 않고 글자로 보여 줘서 XSS 를 막는 데도 도움이 돼요.',
    tips: [
      '목록에는 key 를 줘요. 몇 번째인지보다 자료의 id 를 써야, 지우거나 섞을 때 칸이 뒤바뀌지 않아요.',
      'count && 로 시작하는 줄은 count 가 0 이면 화면에 0 이 찍혀요. count > 0 && 로 적어요.',
      'React 만의 것은 아니에요. 다른 틀도 쓰고, 바뀐 뒤에 부르는 함수만 달라요.',
    ],
    code: `function CityList({ cities }) {
  return (
    <ul className="cities">
      {cities.map((city) => (
        <li key={city.id}>{city.name} {city.temp}도</li>
      ))}
    </ul>
  );
}

// 도구가 태그를 함수 부르기로 바꿔요. li 한 줄은 이렇게 돼요
// jsxs('li', { children: [city.name, ' ', city.temp, '도'] }, city.id)`,
    see: ['idea-framework', 'array-map', 'idea-transpile', 'template-literal', 'idea-declarative', 'idea-xss'],
    kw: '제이에스엑스 리액트 React 컴포넌트 className htmlFor key 중괄호 태그 문법 프래그먼트 fragment jsx tsx 반복 목록 그리기',
    mdn: 'Learn_web_development/Core/Frameworks_libraries/React_getting_started',
  },
  {
    id: 'idea-framework', name: '프레임워크', ko: '화면과 자료를 잇는 틀', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '사이트를 만드는 큰 틀을 미리 짜 둔 코드예요. 자료와 화면의 모양을 적어 두면, 자료가 바뀔 때마다 화면을 맞춰 고치는 일은 틀이 맡아서 해 줘요.',
    pro: '라이브러리는 내 코드가 부르고, 프레임워크는 정해진 자리에 적어 둔 내 코드를 틀이 불러요. 화면을 다루는 틀은 자료가 바뀐 것을 알아채고, 바뀐 곳의 DOM 만 고치고, 화면을 조각(컴포넌트)으로 나눠 다시 쓰게 해요. 새 화면을 객체로 먼저 만들어 옛것과 견주는 틀(가상 DOM)도 있고, 값마다 쓰인 자리를 기억했다가 그곳만 고치는 틀(시그널)도 있어요. 많이 쓰는 이름은 React, Vue, Svelte, Angular 예요. React 는 스스로를 라이브러리라고 불러요.',
    tips: [
      '글과 그림이 거의 다인 페이지에는 없어도 돼요. 바뀌는 곳이 많아 손으로 맞추기 벅찰 때 들여요.',
      'DOM 과 이벤트부터 익혀요. 틀이 무엇을 대신 해 주는지 알아야 막혔을 때 풀 수 있어요.',
      '틀이 그린 요소를 querySelector 로 찾아 직접 고치지 않아요. 틀이 다시 그릴 때 지워져요.',
    ],
    html: `<p id="app"></p>
<button id="up">1도 올리기</button>`,
    code: `// 쓰는 사람은 자료와, 자료를 화면으로 바꾸는 함수만 적어요
const view = (data) => \`\${data.city}는 지금 \${data.temp}도예요\`;
const state = connect({ city: '제주', temp: 18 });

// 자료만 바꾸면 화면은 저절로 따라와요
const button = document.querySelector('#up');
button.addEventListener('click', () => (state.temp += 1));

// 틀이 하는 일을 작게 흉내 냈어요. 값이 바뀌면 다시 그려요
function connect(data) {
  const app = document.querySelector('#app');
  app.textContent = view(data);
  return new Proxy(data, {
    set(target, key, value) {
      target[key] = value;
      app.textContent = view(target);
      return true;
    },
  });
}`,
    see: ['idea-declarative', 'idea-jsx', 'proxy', 'idea-spa', 'idea-ssr', 'html:idea-web-components'],
    kw: 'framework 라이브러리 차이 리액트 뷰 스벨트 앵귤러 React Vue Svelte Angular 컴포넌트 상태 state 가상 돔 virtual DOM 시그널 반응형',
    mdn: 'Learn_web_development/Core/Frameworks_libraries/Introduction',
  },
  {
    id: 'idea-spa', name: 'SPA', ko: '새로 고치지 않는 사이트', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '처음에 페이지 하나만 받고, 그다음부터는 JS 가 내용만 갈아 끼우는 사이트예요. 링크를 눌러도 화면이 하얗게 깜박이지 않고 앱처럼 이어져요.',
    pro: '싱글 페이지 앱의 줄임말이에요. 링크를 누르면 새 페이지를 받는 대신, pushState() 로 주소를 바꾸고 필요한 자료만 받아 그려요. 그 대신 브라우저가 해 주던 일을 직접 챙겨요. 뒤로 가기(popstate), 문서 제목, 스크롤 자리, 화면 낭독기에 새 화면을 알리는 일이에요. 서버는 어느 주소로 들어와도 같은 HTML 을 주게 맞춰요. 안 그러면 새로 고칠 때 404 가 떠요. 처음에 받을 JS 가 커지기 쉬워서 나눠 받기와 서버에서 그리기를 함께 써요.',
    tips: [
      '링크는 a 태그로 만들고 href 에 진짜 주소를 적어요. 그래야 새 탭으로 열리고 검색 로봇도 따라가요.',
      '화면을 바꿀 때 앞 화면이 켠 타이머와 window 에 건 이벤트를 걷어요. 안 걷으면 쓸수록 느려져요.',
      '글을 읽는 사이트는 페이지를 나눠 두는 편이 단순해요. CSS 의 @view-transition 이면 그래도 부드럽게 이어져요.',
    ],
    html: `<nav>
  <a href="?page=home">처음</a>
  <a href="?page=jeju">제주</a>
</nav>
<p id="page"></p>`,
    code: `const pages = { home: '어디로 갈까요?', jeju: '제주는 맑고 18도예요' };

// 새 페이지를 받는 대신, 주소만 바꾸고 내용을 갈아 끼워요
document.querySelector('nav').addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link) return;
  event.preventDefault();
  history.pushState(null, '', location.pathname + link.search);
  show();
});

// 뒤로 가기를 누르면 바뀐 주소를 보고 다시 그려요
window.addEventListener('popstate', show);

function show() {
  const name = new URLSearchParams(location.search).get('page') ?? 'home';
  document.querySelector('#page').textContent = pages[name];
  console.log('지금 화면:', name);
}
show();`,
    see: ['history', 'event-popstate', 'idea-code-splitting', 'idea-ssr', 'idea-framework', 'css:at-view-transition'],
    kw: '싱글 페이지 애플리케이션 single page application 라우터 router 라우팅 새로고침 없이 주소 바꾸기 새로고침하면 404 화면 전환 pushState MPA',
    mdn: 'Glossary/SPA',
  },
  {
    id: 'idea-ssr', name: '서버에서 그리기', ko: '내용을 채워서 보내기', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '브라우저가 JS 로 화면을 만들게 하지 않고, 서버가 내용을 다 채운 HTML 을 만들어 보내는 방법이에요. 받자마자 읽을 수 있고, 검색 로봇도 내용을 바로 봐요.',
    pro: 'SSR(서버 사이드 렌더링)이라고 해요. 거의 빈 HTML 과 JS 를 보내 브라우저에서 그리는 것은 CSR, 올리기 전에 HTML 로 미리 만들어 두는 것은 SSG 예요. 같은 코드로 양쪽에서 그리는 틀은, 받은 HTML 에 이벤트를 이어 붙이는 일(하이드레이션)을 한 번 더 해요. 그 전까지는 보이기만 하고 눌러도 대답이 없어요. 서버가 그린 것과 브라우저가 처음 그린 것이 다르면 경고가 나거나 다시 그려요. 서버에는 window 나 document 가 없어요.',
    tips: [
      '그릴 때 new Date() 나 Math.random() 을 부르면 서버와 브라우저의 값이 달라져요. 그런 값은 뜬 다음에 채워요.',
      '누가 봐도 같은 글이나 소개 페이지라면 SSG 가 나아요. 미리 만들어 둔 파일이라 빠르고 서버가 할 일도 없어요.',
      '남이 적은 글을 HTML 에 이어 붙일 때는 < 와 & 를 바꿔 적어요. 그대로 넣으면 XSS 가 나요.',
    ],
    code: `// 서버가 하는 일이에요. 자료를 채운 HTML 을 만들어 보내요
const trip = { city: '제주', days: 3 };
const render = ({ city, days }) => \`<h1>\${city}</h1><p>\${days}일</p>\`;
console.log(render(trip));

// 브라우저에서만 그리는 사이트는 처음에 빈 상자가 와요
// app.js 를 다 받아서 돌릴 때까지 화면이 비어 있어요
const empty = '<div id="app"></div><script src="app.js"></script>';
console.log(empty);`,
    see: ['idea-spa', 'idea-framework', 'idea-browser-render', 'idea-web-vitals', 'idea-xss', 'html:idea-seo'],
    kw: 'SSR CSR SSG 서버 사이드 렌더링 server side rendering 하이드레이션 hydration 정적 사이트 검색 노출 첫 화면 빈 화면 흰 화면 window is not defined',
    mdn: 'Glossary/SSR',
  },
  {
    id: 'idea-pwa', name: 'PWA', ko: '깔아 쓰는 웹', cat: 'net', lv: 3, kind: 'idea', tok: [],
    easy: '앱처럼 깔아서 쓰는 웹사이트예요. 홈 화면에 그림이 생기고, 주소창 없이 제 창으로 열리고, 인터넷이 끊겨도 열리게 만들 수 있어요. 앱 가게를 거치지 않아요.',
    pro: '프로그레시브 웹 앱의 줄임말이에요. HTTPS 로 여는 사이트에 이름과 그림을 적은 매니페스트를 이으면 깔 수 있어요. 오프라인과 푸시 알림은 서비스 워커가 맡아요. 크롬과 엣지는 주소창에 설치 단추를 띄우고, 아이폰과 아이패드는 공유 메뉴의 홈 화면에 추가로 깔아요. 아이폰의 웹 푸시는 그렇게 깐 앱에서만 되고 iOS 16.4 부터예요. 맥의 사파리는 17 부터 Dock 에 더할 수 있어요. 깔아도 속은 웹이라서, 고친 것은 가게의 심사 없이 바로 나가요.',
    tips: [
      '서비스 워커가 옛 파일을 계속 내주면 고친 것이 안 보여요. 캐시 이름에 판 번호를 넣고 옛 캐시는 지워요.',
      '매니페스트만 있어도 깔 수는 있어요. 그래도 인터넷이 끊겼을 때 보여 줄 안내 페이지 하나는 담아 둬요.',
      '들어오자마자 깔라고 하지 않아요. 몇 번 찾아온 사람에게 작은 단추로 권해요.',
    ],
    html: '',
    code: `// 이 페이지가 깔아 쓰는 웹이 될 수 있는지 살펴봐요
const checks = {
  'HTTPS 나 localhost 인가요': isSecureContext,
  '서비스 워커를 쓸 수 있나요': 'serviceWorker' in navigator,
  '깔아서 연 창인가요': matchMedia('(display-mode: standalone)').matches,
};
console.table(checks);

// HTML 에는 매니페스트를 이어요
// <link rel="manifest" href="/app.webmanifest">

// JS 에서는 서비스 워커를 붙여요. 오프라인과 푸시를 맡아요
// navigator.serviceWorker.register('/sw.js');`,
    see: ['html:idea-manifest', 'service-worker', 'install-prompt', 'push-api', 'cache-api', 'css:mq-display-mode'],
    kw: '프로그레시브 웹 앱 progressive web app 홈 화면에 추가 바로가기 설치 오프라인 앱처럼 만들기 매니페스트 standalone 아이폰 안드로이드 앱 아이콘',
    mdn: 'Web/Progressive_web_apps',
  },
  {
    id: 'idea-localhost', name: 'localhost', ko: '내 컴퓨터라는 주소', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '지금 쓰는 컴퓨터 자신을 가리키는 주소예요. 사이트를 만들 때 내 컴퓨터에 서버를 켜고 이 주소로 열어 봐요. 인터넷에 올린 것이 아니라서 남에게 주소를 보내도 안 열려요.',
    pro: '숫자로는 127.0.0.1(IPv4)과 ::1(IPv6)이고, 밖으로 나가지 않고 컴퓨터 안에서 돌아와요. 뒤에 붙는 :3000 은 포트예요. 한 컴퓨터에 켠 여러 서버를 가르는 번호이고, 안 적으면 http 는 80, https 는 443 이에요. 브라우저는 localhost 를 HTTPS 가 아니어도 안전한 곳으로 쳐서 서비스 워커나 위치도 써 볼 수 있어요. 같은 와이파이의 휴대폰으로 보려면 192.168.0.5 같은 내 컴퓨터의 주소를 치는데, 이 주소는 안전한 곳으로 쳐 주지 않아요.',
    tips: [
      '휴대폰에서 안 열리면 서버가 내 컴퓨터의 요청만 받는 중일 수 있어요. 서버를 켤 때 --host 같은 설정을 줘요.',
      'EADDRINUSE 는 그 포트를 이미 다른 서버가 쓴다는 뜻이에요. 켜 둔 것을 끄거나 다른 번호로 켜요.',
      '쿠키는 포트를 안 가려요. 다른 프로젝트의 로그인 쿠키와 섞여 이상하면 시크릿 창으로 열어 봐요.',
    ],
    code: `// 앞의 둘은 늘 자기 자신이에요. 셋째는 공유기가 나눠 준 주소예요
const hosts = ['localhost', '127.0.0.1', '192.168.0.5'];
const isMe = (host) => ['localhost', '127.0.0.1', '[::1]'].includes(host);
console.log(hosts.map(isMe));

// 포트가 다르면 다른 서버이고, 출처도 달라요
const site = new URL('http://localhost:3000/trip');
const api = new URL('http://localhost:8080/trip');
console.log(site.port, api.port);
console.log('같은 출처인가요?', site.origin === api.origin ? '네' : '아니요');`,
    see: ['idea-same-origin', 'idea-https', 'url', 'idea-dns', 'fetch-cors', 'location', 'msg-connection-refused'],
    kw: '로컬호스트 로컬 서버 127.0.0.1 포트 port 개발 서버 내 컴퓨터 연결을 거부했습니다 ERR_CONNECTION_REFUSED 휴대폰에서 보기 192.168 EADDRINUSE',
  },
  {
    id: 'idea-devtools', name: '개발자 도구로 보기', ko: '멈춰 놓고 값 보기', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '브라우저에 들어 있는 점검 도구로, 코드를 멈춰 놓고 그때의 값을 들여다보는 방법이에요. console.log 를 여기저기 적지 않아도 어디서 값이 틀어졌는지 보여요.',
    pro: 'F12 로 열어요. 맥에서는 Cmd+Option+I 예요. 소스 탭(파이어폭스는 디버거)에서 줄 번호를 누르면 중단점이 생기고, 코드가 거기까지 오면 멈춰요. 멈춘 채로 변수에 손을 올리면 값이 보이고, 한 줄씩 가거나 함수 안으로 들어가 봐요. 줄 번호를 오른쪽 단추로 누르면 조건이 맞을 때만 멈추거나, 코드를 안 고치고 값만 찍는 로그 지점을 만들어요. 네트워크 탭은 주고받은 요청을, 애플리케이션 탭(파이어폭스는 저장소)은 쿠키와 저장한 값을 보여 줘요.',
    tips: [
      '예외에서 멈추기를 켜면 오류가 난 바로 그 줄에서 멈춰요. 그때의 변수들을 그대로 볼 수 있어요.',
      '콘솔에 찍은 객체는 펼칠 때의 값이 보여요. 찍은 순간의 값을 남기려면 structuredClone() 으로 베껴서 찍어요.',
      '남의 라이브러리 안으로 자꾸 들어가면 그 파일을 무시 목록에 넣어요. 내 코드에서만 멈춰요.',
    ],
    code: `// 더한 값이 이상해요. 개발자 도구를 열고 다시 실행해 봐요
const costs = [30000, '45000', 12000];
let total = 0;

for (const cost of costs) {
  debugger; // 여기서 멈추면 cost 와 total 을 봐요
  total += cost;
}
console.log(total);

// 멈춰 보면 둘째 cost 가 글자예요. 숫자로 바꿔서 더해요
const fixed = costs.reduce((sum, cost) => sum + Number(cost), 0);
console.log(fixed);`,
    see: ['idea-breakpoint', 'debugger', 'console-log', 'console-trace', 'error-stack', 'idea-call-stack', 'css:idea-devtools'],
    kw: '디버깅 debugging 디버거 중단점 브레이크포인트 breakpoint F12 검사 크롬 개발자도구 devtools 버그 찾기 값 확인 한 줄씩 실행',
    mdn: 'Learn_web_development/Core/Scripting/Debugging_JavaScript',
  },
  {
    id: 'idea-unit-test', name: '단위 테스트', ko: '저절로 확인하는 코드', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '함수 하나에 값을 넣어 보고, 나와야 할 값이 나오는지 저절로 확인하는 코드예요. 한 번 적어 두면 코드를 고칠 때마다 몇 초 만에 모두 다시 봐 줘요.',
    pro: '준비하고, 부르고, 견주는 세 걸음이에요. 흔한 값만 넣지 말고 빈 배열, 0, 음수, 아주 긴 글처럼 끝에 있는 값을 꼭 넣어요. 시각이나 무작위, 서버처럼 부를 때마다 달라지는 것은 인자로 받거나 가짜로 바꿔 끼워야 늘 같은 결과가 나와요. Node 에는 node:test 와 node:assert 가 들어 있어서, 따로 깔지 않고 node --test 로 돌려요. 여러 부품을 이어서 보는 것은 통합 테스트, 진짜 브라우저를 띄워 눌러 보는 것은 E2E 테스트예요.',
    tips: [
      '고장을 고칠 때는 그 고장을 보여 주는 테스트부터 적어요. 같은 고장이 돌아오면 바로 알려 줘요.',
      '속을 어떻게 짰는지가 아니라 나온 결과를 견줘요. 그래야 코드를 새로 짜도 테스트는 그대로 둘 수 있어요.',
      '새로 적은 테스트는 일부러 한 번 틀리게 해 봐요. 늘 통과하는 테스트는 아무것도 지켜 주지 않아요.',
    ],
    code: `const toF = (c) => c * 1.8 + 32; // 섭씨를 화씨로

// [넣을 값, 나와야 할 값] 을 적어 두고 하나씩 견줘요
const cases = [[0, 32], [100, 212], [37, 98.6]];
const check = ([input, want]) => (toF(input) === want ? '맞아요' : '틀려요');
console.log(cases.map(check));

// 왜 틀렸는지 보면, 소수라서 끝자리가 아주 조금 달라요
console.log(toF(37));

// 이럴 때는 아주 작은 차이를 봐주며 견줘요
const near = ([input, want]) => Math.abs(toF(input) - want) < 0.001;
console.log(cases.every(near));`,
    see: ['idea-e2e-test', 'console-assert', 'number-epsilon', 'idea-side-effect', 'idea-dependency-injection', 'idea-devtools', 'idea-package-json'],
    kw: '유닛 테스트 unit test 단위 시험 테스트 코드 자동 확인 assert expect TDD node:test 제스트 jest vitest 통합 테스트 E2E 회귀',
  },
  {
    id: 'idea-git', name: 'Git', ko: '바뀐 것 적어 두기', cat: 'net', lv: 2, kind: 'idea', tok: [],
    easy: '파일이 언제 어떻게 바뀌었는지 적어 두는 프로그램이에요. 고치다 망쳐도 적어 둔 때로 되돌릴 수 있고, 여럿이 따로 고친 것을 하나로 합칠 수 있어요.',
    pro: '한 번 적어 둔 묶음이 커밋이에요. git add 로 넣을 파일을 고르고 git commit 으로 남겨요. 커밋에는 그때의 파일 모두와 앞 커밋의 번호가 담겨서 한 줄로 이어져요. 브랜치는 커밋 하나를 가리키는 이름표라서 만들고 옮기는 일이 가벼워요. 기록 전체가 내 컴퓨터에 있어서 인터넷 없이도 커밋하고, GitHub 같은 저장소에는 git push 로 올리고 git pull 로 받아요. 같은 줄을 둘이 다르게 고쳤으면 합칠 때 충돌이 나고, 어느 쪽을 남길지 사람이 골라요.',
    tips: [
      '커밋 글에는 무엇을 왜 바꿨는지 적어요. ‘수정’ 이라고만 적으면 한 달 뒤에는 나도 몰라요.',
      '비밀번호와 API 키, node_modules 는 .gitignore 에 적어 빼요. 올려 버린 비밀은 기록에 남으니 새로 발급받아요.',
      '이미 올린 커밋을 되돌릴 때는 git revert 를 써요. 올린 기록을 고쳐 쓰면 함께 쓰는 사람의 것과 어긋나요.',
    ],
    code: `// Git 이 하는 일을 흉내 냈어요. 줄 끝에 진짜 명령을 적었어요
const commits = [];
const commit = (message, page) => commits.push({ message, page });

commit('첫 페이지', '<h1>여행</h1>'); // git commit -m "첫 페이지"
commit('제주 넣기', '<h1>제주</h1>'); // git commit -m "제주 넣기"

// 무엇을 바꿔 왔는지 차례로 보여요
console.log(commits.map((c) => c.message)); // git log

// 커밋마다 그때의 파일이 통째로 남아 있어서, 언제든 꺼내 와요
console.log(commits[0].page); // git restore --source=HEAD~1 index.html`,
    see: ['idea-npm', 'idea-semver', 'idea-api-key', 'idea-package-json', 'idea-unit-test', 'idea-immutability'],
    kw: '깃 깃허브 GitHub 버전 관리 커밋 commit 브랜치 branch 머지 merge 충돌 conflict push pull 되돌리기 gitignore 히스토리 협업',
    mdn: 'Learn_web_development/Core/Version_control',
  },
] satisfies JsEntry[]

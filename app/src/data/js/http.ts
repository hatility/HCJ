import type { JsEntry } from '../../types'

export default [
  {
    id: 'http-101', name: '101 Switching Protocols', ko: '말하는 방식 바꾸기', cat: 'http', lv: 3, kind: 'idea',
    easy: '이제부터 다른 방식으로 말하자는 부탁을 서버가 받아들였다는 답이에요. 실시간 채팅에 쓰는 WebSocket 을 열 때 나와요. 오류가 아니에요.',
    pro: '브라우저가 Upgrade 헤더에 바꾸고 싶은 방식을 적어 보내요. 서버는 그 가운데 고른 것을 답의 Upgrade 에 꼭 적어요. 이 답이 끝난 바로 뒤부터는 HTTP 가 아닌 새 방식으로 말해요. 1xx 는 마지막 답이 아닌 중간 답이라 본문이 없고, new Response() 로도 만들 수 없어요. HTTP/2 에는 101 이 없어서 WebSocket 을 다른 길(CONNECT)로 열어요. 서버가 먼저 바꾸라고 할 때는 426 이에요.',
    tips: [
      '크롬 개발자 도구의 네트워크 탭에서 이 줄을 누르고 ‘메시지’ 를 열면, 오간 말이 하나씩 보여요.',
      '앞에 프록시를 둔 서버라면 Upgrade 를 넘겨 주게 적어야 해요. 저절로는 넘어가지 않아서 101 대신 다른 번호가 와요.',
    ],
    talk: [['브라우저', 'GET /chat'], ['브라우저', 'Upgrade: websocket'], ['서버', '101 Switching Protocols'], ['브라우저', '(이제 WebSocket 으로 말해요)']],
    code: `// 서버가 요청을 보고 답을 고르는 모습이에요.
function answer(headers) {
  const wants = headers.get('upgrade')?.toLowerCase();
  if (wants === 'websocket') return '101 Switching Protocols';
  return '426 Upgrade Required';
}

const chat = new Headers({
  Connection: 'Upgrade',
  Upgrade: 'websocket',
});
console.log(answer(chat));
console.log(answer(new Headers()));

try {
  new Response(null, { status: 101 });
} catch (err) {
  console.log(err.name, '101 은 코드로 만들 수 없어요');
}`,
    see: ['websocket', 'msg-websocket-connecting', 'vs-websocket-sse', 'event-source', 'idea-http', 'http-103'],
    kw: '웹소켓연결 101번 스위칭프로토콜 upgrade 업그레이드 실시간 채팅연결 웹소켓안됨',
    mdn: 'Web/HTTP/Reference/Status/101',
  },
  {
    id: 'http-103', name: '103 Early Hints', ko: '미리 받을 것 귀띔', cat: 'http', lv: 3, kind: 'idea', since: 2023,
    easy: '페이지는 아직 만드는 중인데, 곧 쓸 CSS 나 글꼴을 서버가 먼저 귀띔해 주는 답이에요. 브라우저는 기다리는 동안 그것부터 받아요.',
    pro: '마지막 답(200 같은 것)보다 앞서 오는 중간 답이에요. Link 헤더에 preload 나 preconnect 를 적고, 진짜 답은 뒤에 따로 보내요. 브라우저는 첫 103 만 읽어요. 사파리는 17 부터 읽지만 미리 연결하기(preconnect)만 해요. 파일까지 미리 받는 것은 크롬 103, 파이어폭스 123 부터예요. 크롬과 사파리는 HTTP/2 이상으로 온 것만 읽어요.',
    tips: [
      '서버가 페이지를 만드는 데 오래 걸릴 때 이득이 커요. 금방 답하는 곳이면 link 태그의 preload 로도 넉넉해요.',
      'Node.js 서버에서는 response.writeEarlyHints() 로 보내요. 꼭 쓸 것만 적어야 헛되이 받지 않아요.',
    ],
    talk: [['브라우저', 'GET /trips'], ['서버', '103 Early Hints'], ['서버', 'Link: </style.css>; rel=preload; as=style'], ['브라우저', '(CSS 부터 미리 받아요)']],
    code: `const files = [
  { url: '/style.css', as: 'style' },
  { url: '/title.woff2', as: 'font' },
];

const link = files
  .map(({ url, as }) => {
    // 글꼴은 crossorigin 이 없으면 두 번 받아요.
    const cross = as === 'font' ? '; crossorigin' : '';
    return \`<\${url}>; rel=preload; as=\${as}\${cross}\`;
  })
  .join(', ');

console.log('103 Early Hints');
console.log(\`Link: \${link}\`);`,
    see: ['html:link-preload', 'html:link-preconnect', 'html:vs-preload-prefetch', 'http-200', 'idea-web-vitals', 'http-101'],
    kw: '얼리힌트 103번 earlyhints 미리받기 사전로드 link헤더 로딩빠르게 preload서버',
    mdn: 'Web/HTTP/Reference/Status/103',
  },
  {
    id: 'http-200', name: '200 OK', ko: '부탁대로 잘됨', cat: 'http', lv: 2, kind: 'idea',
    easy: '부탁한 일이 잘 끝났다는 답이에요. 페이지나 그림이 멀쩡히 보일 때마다 뒤에서는 이 번호가 오가요.',
    pro: '함께 오는 것은 메서드마다 달라요. GET 이면 달라고 한 것, POST 면 일한 결과, PUT 과 DELETE 면 어떻게 됐는지예요. 보낼 것이 없으면 204, 새로 만들었으면 201 이 더 정확해요. res.ok 는 200 에서 299 까지 모두 참이라 200 만 뜻하지 않아요.',
    tips: [
      '200 인데 화면이 이상하면 번호 말고 본문을 봐요. 오류 글을 200 에 담아 보내는 서버도 있어요.',
      '만드는 쪽에서는 실패를 200 으로 보내지 않아요. 캐시도 검색 엔진도 잘된 페이지로 알고 담아 가요.',
    ],
    talk: [['브라우저', 'GET /weather/jeju'], ['서버', '200 OK'], ['서버', '{"city":"제주","temp":18}']],
    code: `const replies = [
  Response.json({ city: '제주', temp: 18 }),
  Response.json({ error: '없는 도시예요' }),
];

for (const res of replies) {
  res.json().then((data) => {
    // 번호는 둘 다 200 이라 본문까지 봐야 알 수 있어요.
    const good = res.ok && !data.error;
    console.log(res.status, good ? \`\${data.temp}도\` : data.error);
  });
}`,
    see: ['http-204', 'http-201', 'http-404', 'response-object', 'why-fetch-404', 'idea-http-status'],
    kw: '200번 성공 정상 성공코드 정상응답 오케이 200인데안됨 상태코드200',
    mdn: 'Web/HTTP/Reference/Status/200',
  },
  {
    id: 'http-201', name: '201 Created', ko: '새로 만들었음', cat: 'http', lv: 2, kind: 'idea',
    easy: '부탁대로 새것을 하나 만들었다는 답이에요. 글을 올리거나 회원으로 가입하는 것처럼 새 자료가 생길 때 와요.',
    pro: '새로 생긴 것의 주소는 Location 헤더에 담겨요. 없으면 요청한 그 주소에 생겼다는 뜻이에요. 답이 나갈 때는 이미 만들어져 있어야 하고, 나중에 만들 참이면 202 예요. PUT 은 없던 것을 만들었을 때만 201 이에요. 있던 것을 고쳤으면 200 이나 204 로 답해요.',
    tips: [
      'Location 이 있어도 브라우저가 옮겨 가지는 않아요. 그건 3xx 일 때뿐이에요. 열고 싶으면 코드에서 읽어 직접 열어요.',
      '답의 본문에도 새로 생긴 것을 담아 보내요. 받은 쪽이 id 를 알려고 다시 묻지 않아도 돼요.',
    ],
    talk: [['브라우저', 'POST /trips'], ['서버', '201 Created'], ['서버', 'Location: /trips/7'], ['브라우저', '(새로 생긴 7번을 열어요)']],
    code: `const trips = [{ id: 1, city: '서울' }];

function addTrip(city) {
  const trip = { id: trips.length + 1, city };
  trips.push(trip);
  return Response.json(trip, {
    status: 201,
    headers: { Location: \`/trips/\${trip.id}\` },
  });
}

const res = addTrip('강릉');
console.log(res.status, res.headers.get('location'));

const next = new URL(res.headers.get('location'), 'https://example.com');
console.log('열 주소:', next.href);`,
    see: ['header-location', 'http-200', 'http-202', 'http-303', 'idea-rest-api', 'idea-http-methods'],
    kw: '201번 생성됨 크리에이티드 등록성공 가입성공 글쓰기성공 post성공 새로만듦',
    mdn: 'Web/HTTP/Reference/Status/201',
  },
  {
    id: 'http-202', name: '202 Accepted', ko: '받아만 두었음', cat: 'http', lv: 3, kind: 'idea',
    easy: '부탁은 잘 받았지만 일은 아직 끝나지 않았다는 답이에요. 사진 수백 장을 앨범으로 묶는 것처럼 오래 걸리는 일에 써요.',
    pro: '꼭 해 주겠다는 약속도 아니에요. 나중에 막힐 수도 있어요. HTTP 에는 일이 끝났다고 번호를 다시 보내 줄 길이 없어요. 그래서 지금 어디까지 됐는지와 진행을 볼 주소를 본문에 담는 것이 좋아요. 이미 끝났으면 200, 새것이 벌써 생겼으면 201 로 답해요.',
    tips: [
      '화면에는 ‘다 됐어요’ 대신 ‘받았어요. 만들고 있어요’ 라고 적어요. 아직 실패할 수도 있어요.',
      '진행을 물을 때는 갈수록 길게 쉬어요. 모두가 1초마다 물으면 일하던 서버가 더 느려져요.',
    ],
    talk: [['브라우저', 'POST /albums'], ['서버', '202 Accepted'], ['브라우저', 'GET /jobs/31'], ['서버', '200 OK (다 만들었어요)']],
    code: `// 세 번째로 물으면 끝나 있는 가짜 서버예요.
let asked = 0;
const ask = async () => ({ done: ++asked === 3, url: '/albums/9' });

async function waitFor(job, delay = 500) {
  const state = await ask(job);
  if (state.done) return state.url;

  console.log(\`아직이에요. \${delay}ms 뒤에 다시 물어요\`);
  await new Promise((next) => setTimeout(next, delay));
  return waitFor(job, delay * 2);
}

waitFor('/jobs/31').then((url) => console.log('다 됐어요:', url));`,
    see: ['http-201', 'http-504', 'header-retry-after', 'fetch-retry', 'event-source', 'idea-webhook'],
    kw: '202번 접수됨 처리중 대기중 비동기작업 오래걸리는일 작업진행 폴링 수락',
    mdn: 'Web/HTTP/Reference/Status/202',
  },
  {
    id: 'http-204', name: '204 No Content', ko: '보낼 내용이 없음', cat: 'http', lv: 2, kind: 'idea',
    easy: '잘됐지만 돌려줄 내용은 없다는 답이에요. 지우기나 ‘좋아요’ 누르기처럼 번호만으로 넉넉한 일에 써요.',
    pro: '본문을 담을 수 없는 번호예요. 링크를 눌렀는데 204 가 오면 브라우저는 보던 화면과 주소를 그대로 둬요. 저장하는 PUT 의 답으로 흔하고, 이때 함께 온 ETag 는 방금 저장한 새 판의 것이에요. 205 는 입력 칸까지 비우라는 번호인데, 지금 브라우저들은 비우지 않고 204 처럼 그냥 둬요.',
    tips: [
      'fetch 로 받았으면 res.json() 을 부르지 않아요. 읽을 글이 없어서 SyntaxError 가 나요.',
      '무엇을 지웠는지 알려 줘야 한다면 204 말고 200 에 담아 보내요.',
    ],
    talk: [['브라우저', 'DELETE /trips/7'], ['서버', '204 No Content'], ['브라우저', '(화면은 그대로, 번호만 봐요)']],
    code: `async function readBody(res) {
  // 204 에는 본문이 없어서 json() 을 부르면 오류가 나요.
  if (res.status === 204) return null;
  return res.json();
}

const removed = new Response(null, { status: 204 });
const trip = Response.json({ id: 7, city: '전주' });

for (const res of [removed, trip]) {
  readBody(res).then((data) => console.log(res.status, res.ok, data));
}

try {
  new Response('지웠어요', { status: 204 });
} catch (err) {
  console.log(err.name, '204 에는 글을 담을 수 없어요');
}`,
    see: ['http-200', 'response-json', 'msg-json-end', 'http-304', 'idea-http-methods', 'idea-rest-api'],
    kw: '204번 빈응답 빈본문 nocontent 삭제성공 노콘텐츠 내용없음 본문없음',
    mdn: 'Web/HTTP/Reference/Status/204',
  },
  {
    id: 'http-206', name: '206 Partial Content', ko: '달라고 한 조각', cat: 'http', lv: 3, kind: 'idea',
    easy: '파일을 통째로 주지 않고, 달라고 한 조각만 보냈다는 답이에요. 영상을 중간부터 보거나 끊긴 내려받기를 이어 할 때 와요.',
    pro: 'Range 헤더로 부탁했을 때만 와요. 어디부터 어디까지인지와 전체 크기는 Content-Range 에 있어요. Content-Length 는 조각의 크기예요. 서버는 Range 를 못 본 척하고 200 으로 다 줘도 돼요. 없는 자리를 달라고 하면 416 이에요. 조각끼리는 같은 ETag 일 때만 이어 붙일 수 있어요. 그사이 파일이 바뀌면 앞뒤가 안 맞아요.',
    tips: [
      '이어 받는 코드는 206 이 맞는지 꼭 봐요. 200 이 왔는데 뒤에 그대로 붙이면 파일이 망가져요.',
      '내 서버에 올린 영상이 아이폰에서만 안 나오면 조각으로 답하는지 봐요. 아이폰은 그런 서버를 요구해요.',
    ],
    talk: [['브라우저', 'Range: bytes=0-999'], ['서버', '206 Partial Content'], ['서버', 'Content-Range: bytes 0-999/52000']],
    code: `function read(res) {
  // 200 이면 처음부터 다시 온 것이라 이어 붙이면 안 돼요.
  if (res.status !== 206) return '처음부터 새로 담아요';

  const range = res.headers.get('content-range');
  const [, from, to, total] = range
    .match(/(\\d+)-(\\d+)\\/(\\d+)/)
    .map(Number);
  const percent = Math.round(((to + 1) / total) * 100);
  return \`\${from}번부터 이어 붙여요. 여기까지 \${percent}%\`;
}

const part = new Response('…', {
  status: 206,
  headers: { 'Content-Range': 'bytes 26000-38999/52000' },
});
console.log(read(part));
console.log(read(new Response('…')));`,
    see: ['header-range', 'header-etag', 'http-200', 'html:video', 'fetch-stream-read', 'blob-slice'],
    kw: '206번 이어받기 partialcontent 부분콘텐츠 영상건너뛰기 아이폰영상안나옴 동영상재생안됨 조각 부분전송',
    mdn: 'Web/HTTP/Reference/Status/206',
  },
  {
    id: 'http-301', name: '301 Moved Permanently', ko: '아주 옮긴 주소', cat: 'http', lv: 2, kind: 'idea',
    easy: '이 페이지는 아주 이사했으니 앞으로는 새 주소로 오라는 답이에요. 브라우저가 알아서 옮겨 줘서 대개 모르고 지나가요.',
    pro: '새 주소는 Location 헤더에 담겨 와요. 크롬은 이것을 기억했다가 다음부터 묻지도 않고 새 주소로 가요. 검색 엔진도 새 주소로 바꿔 적어요. POST 로 보내던 것은 GET 으로 바뀌어 넘어가요. 보내던 방법까지 지키려면 308, 잠깐만 옮긴 것이면 302 를 써요.',
    tips: [
      '잘못 보낸 301 은 서버를 고쳐도 브라우저에 남을 수 있어요. 시험할 때는 302 로 하고, 다 되면 301 로 바꿔요.',
      '옛 주소를 모두 첫 화면으로 보내지 않아요. 같은 내용이 있는 새 주소로 하나씩 이어 줘요.',
    ],
    talk: [['브라우저', 'GET /old'], ['서버', '301 Moved Permanently'], ['서버', 'Location: /new'], ['브라우저', 'GET /new']],
    code: `// 옛 주소와 새 주소를 짝지어 둔 표예요.
const moved = new Map([
  ['/jeju', '/trips/jeju'],
  ['/busan', '/trips/busan'],
]);

function visit(path) {
  const next = moved.get(path);
  if (!next) return new Response('여행 기록');
  return Response.redirect(\`https://example.com\${next}\`, 301);
}

const res = visit('/jeju');
console.log(res.status, res.headers.get('location'));
console.log(visit('/trips/jeju').status);`,
    see: ['http-308', 'http-302', 'header-location', 'http-404', 'idea-http-cache', 'html:meta-refresh'],
    kw: '301번 리다이렉트 리디렉션 영구이동 주소이전 주소바꿈 도메인변경 자동이동',
    mdn: 'Web/HTTP/Reference/Status/301',
  },
  {
    id: 'http-302', name: '302 Found', ko: '잠깐 옮긴 주소', cat: 'http', lv: 2, kind: 'idea',
    easy: '이번에는 다른 주소로 가 보라는 답이에요. 로그인하지 않은 사람을 로그인 페이지로 보낼 때 흔해요. 원래 주소는 그대로 살아 있어요.',
    pro: '이름은 Found(찾았음)지만 뜻은 ‘잠깐 저쪽에 있다’ 예요. 따로 적지 않으면 캐시가 기억하지 않아서, 다음에도 원래 주소로 물어요. POST 는 GET 으로 바뀌는데 PUT 과 DELETE 는 그대로 넘어가서 헷갈려요. 그래서 방법을 지키는 307 과 늘 GET 으로 바꾸는 303 이 따로 있어요. fetch 는 알아서 따라가고, 옮겨 갔는지는 res.redirected 로 알려 줘요.',
    tips: [
      '‘리디렉션한 횟수가 너무 많다’ 는 화면은 두 주소가 서로에게 보내는 것이에요. 그 사이트의 쿠키를 지우면 풀리기도 해요.',
      'fetch 로 JSON 을 불렀는데 HTML 이 왔으면 로그인 페이지로 옮겨 간 것일 수 있어요. API 는 302 대신 401 로 답하게 해요.',
    ],
    talk: [['브라우저', 'GET /my'], ['서버', '302 Found'], ['서버', 'Location: /login'], ['브라우저', '(로그인하고 /my 로 돌아와요)']],
    code: `function openPage(path, user) {
  if (user) return new Response(\`\${user}의 여행 기록\`);

  // 로그인한 뒤에 돌아올 자리를 함께 적어 보내요.
  const login = new URL('/login', 'https://example.com');
  login.searchParams.set('next', path);
  return Response.redirect(login, 302);
}

const guest = openPage('/my?tab=map', null);
console.log(guest.status, guest.headers.get('location'));

const member = openPage('/my?tab=map', '봄');
console.log(member.status);`,
    see: ['http-301', 'http-303', 'http-307', 'http-401', 'header-location', 'msg-json-token'],
    kw: '302번 리다이렉트 리디렉션한횟수가너무많습니다 리디렉션횟수너무많음 무한리다이렉트 로그인페이지로이동 임시이동 toomanyredirects',
    mdn: 'Web/HTTP/Reference/Status/302',
  },
  {
    id: 'http-303', name: '303 See Other', ko: '결과를 볼 주소', cat: 'http', lv: 3, kind: 'idea',
    easy: '부탁한 일은 했으니 결과는 이 주소에서 보라는 답이에요. 글을 올린 뒤에 그 글 페이지로 넘어갈 때 써요.',
    pro: '앞에서 무엇으로 보냈든 브라우저는 GET 으로 바꿔서 새 주소를 열어요. 그래서 새로 고침을 눌러도 글이 또 올라가지 않아요. 보내고, 옮기고, 읽는 이 차례를 PRG(Post/Redirect/Get)라고 해요. 302 도 POST 는 GET 으로 바꾸지만 PUT 과 DELETE 는 그대로 보내요. 원래 주소가 이사한 것은 아니라서, 다음에 보낼 때는 다시 원래 주소로 보내요.',
    tips: [
      '새로 고침에 ‘양식 다시 제출 확인’ 이라는 창이 뜨면 서버가 POST 에 바로 페이지로 답한 것이에요.',
      'fetch 로 지운 뒤에 목록으로 옮길 때 302 를 쓰면 목록 주소에 DELETE 가 가요. 꼭 303 으로 보내요.',
    ],
    talk: [['브라우저', 'POST /posts'], ['서버', '303 See Other'], ['서버', 'Location: /posts/12'], ['브라우저', 'GET /posts/12']],
    code: `const posts = [];

function save(form) {
  posts.push(form.get('title'));
  const next = \`https://example.com/posts/\${posts.length}\`;
  return Response.redirect(next, 303);
}

const form = new FormData();
form.set('title', '부산에서 하루');

const res = save(form);
console.log(res.status, res.headers.get('location'));

// 옮겨 간 뒤의 새로 고침은 GET 이라 save 가 또 불리지 않아요.
console.log('글 수:', posts.length);`,
    see: ['http-302', 'http-307', 'http-201', 'html:vs-get-post', 'idea-idempotent', 'form-data'],
    kw: '303번 양식다시제출 리다이렉트 글쓴뒤이동 중복등록 새로고침중복 두번올라감 prg',
    mdn: 'Web/HTTP/Reference/Status/303',
  },
  {
    id: 'http-304', name: '304 Not Modified', ko: '바뀐 것이 없음', cat: 'http', lv: 2, kind: 'idea',
    easy: '전에 받아 둔 것이 아직 그대로이니 그걸 쓰라는 답이에요. 내용을 다시 보내지 않아서 빨라요. 오류가 아니에요.',
    pro: '브라우저가 If-None-Match 나 If-Modified-Since 를 들고 가서 물었을 때만 와요. 본문은 없어요. 대신 ETag 와 Cache-Control 처럼 200 때 보냈을 헤더를 실어요. 그래서 받아 둔 것의 기한이 새로 늘어나요. 3xx 지만 다른 주소로 옮기라는 뜻은 아니에요. 브라우저가 알아서 물은 것이면 fetch 코드에는 304 가 아니라 받아 둔 200 이 보여요.',
    tips: [
      '고쳐 올렸는데도 304 가 오면 서버에 새 파일이 제대로 올라갔는지부터 봐요. 서버가 보기에는 안 바뀐 것이에요.',
      'If-None-Match 를 코드로 직접 넣으면 304 가 그대로 와요. res.ok 는 거짓이고 본문도 비어 있어요.',
    ],
    talk: [['브라우저', 'If-None-Match: "v7"'], ['서버', '304 Not Modified'], ['브라우저', '(전에 받아 둔 것을 꺼내 써요)']],
    code: `const saved = { etag: '"v7"', text: '제주 18도' };

// 지문이 같으면 본문 없이 번호만 보내는 가짜 서버예요.
function server(request) {
  const etag = '"v7"';
  if (request.headers.get('if-none-match') === etag) {
    return new Response(null, { status: 304, headers: { ETag: etag } });
  }
  return new Response('제주 18도', { headers: { ETag: etag } });
}

const request = new Request('https://example.com/jeju', {
  headers: { 'If-None-Match': saved.etag },
});
const res = server(request);

console.log(res.status, 'ok:', res.ok);
console.log(res.status === 304 ? saved.text : '새로 읽어요');`,
    see: ['header-etag', 'header-last-modified', 'header-cache-control', 'idea-http-cache', 'http-200', 'fetch-options'],
    kw: '304번 캐시 새로고침해도그대로 수정안됨 안바뀜 낫모디파이드 재검증 저장된파일',
    mdn: 'Web/HTTP/Reference/Status/304',
  },
  {
    id: 'http-307', name: '307 Temporary Redirect', ko: '그대로 잠깐 옮김', cat: 'http', lv: 3, kind: 'idea',
    easy: '잠깐 다른 주소로 가되, 보내던 그대로 다시 보내라는 답이에요. 글이나 사진을 보내던 중이었으면 그것까지 새 주소로 가요.',
    pro: '302 와 다른 점은 하나예요. 메서드와 본문을 바꾸면 안 된다고 못 박았어요. 브라우저들이 302 에서 POST 를 GET 으로 바꿔 와서 따로 만든 번호예요. 따로 적지 않으면 캐시는 기억하지 않아요. 크롬 개발자 도구에 307 Internal Redirect 라고 나오면 서버가 보낸 것이 아니에요. 대개 HSTS 때문에 브라우저가 스스로 https 로 바꿔 간 표시예요.',
    tips: [
      '로그인한 뒤에 옮길 때는 307 말고 303 을 써요. 307 이면 방금 적은 비밀번호까지 다음 주소로 가요.',
      '점검하는 동안 다른 서버로 넘기는 것처럼 곧 되돌릴 일에 알맞아요. 아주 옮긴 것이면 308 이에요.',
    ],
    talk: [['브라우저', 'POST /photos'], ['서버', '307 Temporary Redirect'], ['서버', 'Location: /photos-2'], ['브라우저', 'POST /photos-2 (사진도)']],
    code: `// 옮겨 갈 때 브라우저가 어떤 메서드로 다시 보내는지 셈해요.
function nextMethod(status, method) {
  if (status === 303) return 'GET';

  const old = status === 301 || status === 302;
  return old && method === 'POST' ? 'GET' : method;
}

for (const status of [301, 302, 303, 307, 308]) {
  console.log(status, {
    POST: nextMethod(status, 'POST'),
    PUT: nextMethod(status, 'PUT'),
  });
}`,
    see: ['http-308', 'http-302', 'http-303', 'header-hsts', 'header-location', 'idea-http-methods'],
    kw: '307번 307internalredirect 리다이렉트 임시리디렉션 post유지 본문유지 메서드유지',
    mdn: 'Web/HTTP/Reference/Status/307',
  },
  {
    id: 'http-308', name: '308 Permanent Redirect', ko: '그대로 아주 옮김', cat: 'http', lv: 3, kind: 'idea',
    easy: '아주 이사했으니 앞으로는 새 주소로, 보내던 방법 그대로 보내라는 답이에요. 301 과 같은데 POST 가 GET 으로 바뀌지 않아요.',
    pro: '301 의 ‘아주’ 와 307 의 ‘그대로’ 를 합친 번호예요. 메서드와 본문을 바꾸지 않고, 301 처럼 브라우저가 기억해 두기도 해요. 다른 3xx 보다 훨씬 늦은 2014년에 나왔지만 지금 쓰는 브라우저는 모두 알아요. 아주 오래된 프로그램은 뜻을 몰라서 옮겨 가지 않을 수도 있어요.',
    tips: [
      'API 주소를 옮길 때는 301 대신 이것을 써요. 301 이면 POST 가 글이 빠진 GET 으로 바뀌어 새 주소로 가요.',
      '주소 끝의 / 를 떼거나 http 를 https 로 모을 때도 알맞아요. 되돌리기 어려우니 시험은 307 로 해요.',
    ],
    talk: [['브라우저', 'PUT /v1/trips/7'], ['서버', '308 Permanent Redirect'], ['서버', 'Location: /v2/trips/7'], ['브라우저', 'PUT /v2/trips/7 (앞으로도)']],
    code: `// 여러 꼴로 오는 주소를 하나로 모으는 서버 코드예요.
function tidy(address) {
  const url = new URL(address);
  url.protocol = 'https:';
  if (url.pathname !== '/') url.pathname = url.pathname.replace(/\\/+$/, '');

  if (url.href === address) return new Response('여행 기록');
  return Response.redirect(url, 308);
}

const list = ['http://example.com/trips/', 'https://example.com/trips'];
for (const address of list) {
  const res = tidy(address);
  console.log(res.status, res.headers.get('location') ?? '그대로 열어요');
}`,
    see: ['http-301', 'http-307', 'http-302', 'header-location', 'idea-https', 'idea-rest-api'],
    kw: '308번 리다이렉트 영구리디렉션 post유지 https로이동 주소통일 끝슬래시 api주소변경',
    mdn: 'Web/HTTP/Reference/Status/308',
  },
  {
    id: 'http-400', name: '400 Bad Request', ko: '못 알아들을 요청', cat: 'http', lv: 2, kind: 'idea',
    easy: '보낸 말의 꼴이 틀려서 서버가 알아듣지 못했다는 답이에요. 꼭 적을 값이 빠졌거나 JSON 의 괄호가 안 맞을 때 와요. 보낸 쪽을 고쳐야 해요.',
    pro: '보낸 쪽 잘못이라 처리하지 않겠다는 넓은 번호예요. 4xx 가운데 더 맞는 것이 없을 때도 써요. 모르는 4xx 를 받으면 400 처럼 다루라고 표준에 적혀 있어요. 꼴은 맞는데 값이 말이 안 되면 422, 형식을 안 받는 것이면 415 로 나눌 수 있어요. 나누지 않고 모두 400 으로 답하는 API 도 많아요.',
    tips: [
      '사이트를 보다가 떴으면 그 사이트의 쿠키를 지워 봐요. 쿠키가 너무 커지거나 깨져서 나는 때가 많아요.',
      '만드는 쪽에서는 어느 칸이 왜 틀렸는지 본문에 적어요. 번호만 오면 고칠 곳을 찾을 수 없어요.',
    ],
    talk: [['브라우저', 'POST /trips'], ['브라우저', '{"city":"제주"'], ['서버', '400 Bad Request'], ['서버', '(닫는 괄호가 없어요)']],
    code: `function addTrip(text) {
  try {
    return Response.json(JSON.parse(text), { status: 201 });
  } catch {
    const error = 'JSON 의 꼴이 틀렸어요';
    return Response.json({ error }, { status: 400 });
  }
}

for (const text of ['{"city":"제주"}', '{"city":"제주"']) {
  const res = addTrip(text);
  res.json().then((body) => console.log(res.status, body));
}`,
    see: ['http-422', 'http-415', 'http-404', 'msg-json-token', 'idea-json', 'idea-http-status'],
    kw: '400번 잘못된요청 에러 배드리퀘스트 badrequest 쿠키너무큼 파싱오류',
    mdn: 'Web/HTTP/Reference/Status/400',
  },
  {
    id: 'http-401', name: '401 Unauthorized', ko: '누구인지 모름', cat: 'http', lv: 2, kind: 'idea',
    easy: '로그인부터 하라는 답이에요. 아직 로그인하지 않았거나, 로그인한 지 오래되어 풀렸을 때 와요.',
    pro: '이름은 ‘권한 없음’ 이지만 뜻은 누구인지 확인되지 않았다는 것이에요. 서버는 WWW-Authenticate 헤더로 어떻게 밝혀야 하는지 꼭 알려 줘야 해요. 값이 Basic 이면 브라우저가 아이디와 비밀번호를 묻는 창을 띄워요. 토큰을 보냈는데도 401 이면 그 토큰이 틀렸거나 기한이 지난 것이에요. 누구인지는 알지만 들여보낼 수 없을 때는 403 이에요.',
    tips: [
      '잘 되다가 갑자기 뜨면 로그아웃했다가 다시 들어가 봐요. 시간이 지나 로그인이 풀린 때가 많아요.',
      '만드는 쪽에서는 토큰을 한 번만 새로 받아 다시 보내요. 또 401 이면 로그인 화면으로 보내야 끝없이 돌지 않아요.',
    ],
    talk: [['브라우저', 'GET /my'], ['서버', '401 Unauthorized'], ['서버', 'WWW-Authenticate: Bearer'], ['브라우저', '(로그인 화면을 열어요)']],
    code: `let token = 'old';

// 새 토큰일 때만 받아 주는 가짜 서버예요.
const server = () =>
  new Response('봄의 여행 기록', { status: token === 'new' ? 200 : 401 });

async function load(retry = true) {
  const res = server();
  if (res.status !== 401) return res.text();
  if (!retry) throw new Error('다시 로그인해 주세요');

  console.log('401 이라 토큰을 새로 받아요');
  token = 'new';
  // 두 번째에도 401 이면 되풀이하지 않고 그만둬요.
  return load(false);
}

load().then((text) => console.log(text));`,
    see: ['http-403', 'header-authorization', 'idea-jwt', 'idea-cookie-session', 'http-302', 'idea-oauth'],
    kw: '401번 로그인풀림 인증실패 에러 인증필요 토큰만료 언어쏘라이즈드 로그인하라고함',
    mdn: 'Web/HTTP/Reference/Status/401',
  },
  {
    id: 'http-403', name: '403 Forbidden', ko: '들어갈 수 없음', cat: 'http', lv: 2, kind: 'idea',
    easy: '부탁은 알아들었지만 들어줄 수 없다는 답이에요. 로그인은 했는데 권한이 없거나, 막아 둔 곳을 열었을 때 와요.',
    pro: '401 은 누구인지 밝히면 풀리지만, 403 은 같은 사람으로 다시 와도 그대로예요. 그래서 표준은 같은 토큰으로 되풀이해 보내지 말라고 해요. 사람과 상관없이 막기도 해요. 나라나 IP 로 막은 곳, 목록을 안 보여 주는 폴더가 그래요. 그런 것이 있다는 사실까지 숨기고 싶으면 404 로 답해도 돼요.',
    tips: [
      '다른 계정으로 들어와 있지 않은지부터 봐요. 맞으면 그 사이트 운영자에게 권한을 달라고 해요.',
      '내 서버에서 뜨면 폴더에 index.html 이 있는지, 서버가 그 파일을 읽을 권한이 있는지 봐요.',
    ],
    talk: [['브라우저', 'GET /admin (봄으로 로그인함)'], ['서버', '403 Forbidden'], ['서버', '(봄은 운영자가 아니에요)']],
    code: `const roles = { 봄: '손님', 여름: '운영자' };

function openAdmin(user) {
  // 누구인지 모르면 401, 알지만 안 되는 사람이면 403 이에요.
  if (!user) return 401;
  return roles[user] === '운영자' ? 200 : 403;
}

for (const user of [null, '봄', '여름']) {
  console.log(user ?? '로그인 안 함', openAdmin(user));
}`,
    see: ['http-401', 'http-404', 'idea-csrf', 'idea-cookie-session', 'msg-cors', 'idea-http-status'],
    kw: '403번 접근거부 권한없음 에러 forbidden 포비든 접근금지 막힘 들어갈수없음 사이트차단',
    mdn: 'Web/HTTP/Reference/Status/403',
  },
  {
    id: 'http-404', name: '404 Not Found', ko: '찾는 것이 없음', cat: 'http', lv: 2, kind: 'idea',
    easy: '서버까지는 잘 갔는데 그 주소에 아무것도 없다는 답이에요. 주소를 잘못 적었거나, 지웠거나 옮긴 페이지일 때 와요.',
    pro: '4xx 는 부탁한 쪽(브라우저)이 고칠 일이라는 뜻이고, 404 는 그 가운데 대상을 못 찾았을 때예요. 잠깐 없는지 아주 없앤 것인지는 말해 주지 않아요. 아주 없앴으면 410 을 써요. 볼 권한이 없다는 사실까지 숨기고 싶을 때 403 대신 404 로 답하기도 해요. fetch 는 404 를 받아도 실패로 치지 않아서 res.ok 를 꼭 봐야 해요.',
    tips: [
      '그림이 안 나오면 개발자 도구의 네트워크 칸에서 빨간 줄이 404 인지부터 봐요. 거의 다 파일 이름이나 폴더가 틀린 것이에요.',
      '컴퓨터에서는 되는데 올리면 404 라면 대문자와 소문자를 살펴봐요. 서버는 Map.png 와 map.png 를 다른 파일로 봐요.',
    ],
    talk: [['브라우저', 'GET /trips/jeju.html'], ['서버', '404 Not Found']],
    code: `const res = new Response('그런 페이지가 없어요', {
  status: 404,
  statusText: 'Not Found',
});

console.log(res.status, res.statusText);
console.log('ok:', res.ok);

if (!res.ok) {
  console.log(\`가져오지 못했어요 (\${res.status})\`);
}`,
    see: ['http-410', 'http-403', 'http-200', 'why-fetch-404', 'fetch-error', 'html:make-404'],
    kw: '없는페이지 페이지를찾을수없음 낫파운드 에러 오류 안나옴 못찾음 사이트오류',
    mdn: 'Web/HTTP/Reference/Status/404',
  },
  {
    id: 'http-405', name: '405 Method Not Allowed', ko: '그 방법은 안 됨', cat: 'http', lv: 3, kind: 'idea',
    easy: '주소는 맞는데 그 방법으로는 받지 않는다는 답이에요. 읽기만 되는 주소에 글을 보내거나 지우려고 할 때 와요.',
    pro: '여기서 방법은 GET, POST 같은 메서드예요. 서버가 아는 메서드지만 이 주소에서는 안 받는다는 뜻이에요. 받는 것은 Allow 헤더에 꼭 적어 줘요. 서버가 아예 모르는 메서드면 501 이에요. 메서드는 대문자와 소문자를 가려요. fetch 는 get, post, put, delete 를 대문자로 고쳐 보내요. patch 는 적은 그대로 보내니 꼭 PATCH 라고 적어요.',
    tips: [
      '폼을 보냈는데 뜨면 action 에 적은 주소를 봐요. 글을 받지 않는 HTML 파일에 POST 를 보낸 때가 많아요.',
      '다른 출처로 보낸 요청이 CORS 오류로 끝나면 OPTIONS 에 405 가 나갔는지 봐요. 미리 물어보기에서 막힌 것이에요.',
    ],
    talk: [['브라우저', 'DELETE /weather'], ['서버', '405 Method Not Allowed'], ['서버', 'Allow: GET, HEAD']],
    code: `const routes = {
  '/weather': { GET: () => '맑음' },
  '/trips': { GET: () => '여행 목록', POST: () => '저장했어요' },
};

function handle(method, path) {
  const route = routes[path];
  if (!route) return new Response('', { status: 404 });
  if (route[method]) return new Response(route[method]());

  // 무엇이 되는지 함께 알려 줘야 받은 쪽이 고칠 수 있어요.
  const allow = Object.keys(route).join(', ');
  return new Response('', { status: 405, headers: { Allow: allow } });
}

const res = handle('DELETE', '/trips');
console.log(res.status, 'Allow:', res.headers.get('allow'));
console.log(handle('POST', '/trips').status);`,
    see: ['idea-http-methods', 'http-404', 'header-preflight', 'html:attr-method', 'html:attr-action', 'idea-rest-api'],
    kw: '405번 메서드허용안됨 에러 메소드오류 methodnotallowed post안됨 폼전송오류 patch안됨',
    mdn: 'Web/HTTP/Reference/Status/405',
  },
  {
    id: 'http-408', name: '408 Request Timeout', ko: '요청이 너무 늦음', cat: 'http', lv: 3, kind: 'idea',
    easy: '보내던 말이 제때 다 오지 않아서 서버가 기다리기를 그만뒀다는 답이에요. 인터넷이 느리거나 큰 파일을 올리다 멈췄을 때 와요.',
    pro: '늦은 쪽은 서버가 아니라 보내는 쪽이에요. 서버가 답을 늦게 만든 것이면 504 예요. 표준은 같은 요청을 다시 보내도 된다고 말해요. 서버는 대개 그 연결을 닫으니 새로 이어서 보내요. 아무것도 보내지 않고 열어만 둔 연결에 408 을 보내고 닫는 서버도 있어요.',
    tips: [
      '인터넷을 확인하고 한 번 더 보내 봐요. 큰 파일이면 신호가 좋은 와이파이에서 올려요.',
      'fetch 에 시간을 정해 끊은 것(AbortSignal.timeout)은 408 이 아니에요. 번호 없이 TimeoutError 가 나고, 사파리는 AbortError 가 나요.',
    ],
    talk: [['브라우저', 'POST /photos'], ['브라우저', '(올리다가 연결이 멈췄어요)'], ['서버', '408 Request Timeout']],
    code: `// 셋 다 ‘시간 초과’ 지만 기다리다 그만둔 쪽이 달라요.
function whoStopped(result) {
  if (result.name === 'TimeoutError') return '브라우저가 그만뒀어요';
  if (result.status === 408) return '서버가 요청을 기다리다 그만뒀어요';
  if (result.status === 504) return '앞 서버가 뒤 서버를 기다리다 그만뒀어요';
  return '시간 때문이 아니에요';
}

const results = [
  new DOMException('', 'TimeoutError'),
  new Response('', { status: 408 }),
  new Response('', { status: 504 }),
];
for (const result of results) console.log(whoStopped(result));`,
    see: ['http-504', 'abort-signal-timeout', 'make-timeout', 'msg-timeout', 'http-413', 'fetch-retry'],
    kw: '408번 요청시간초과 에러 타임아웃 시간초과 올리다멈춤 업로드실패 느린인터넷 requesttimeout',
    mdn: 'Web/HTTP/Reference/Status/408',
  },
  {
    id: 'http-409', name: '409 Conflict', ko: '지금 상태와 부딪힘', cat: 'http', lv: 3, kind: 'idea',
    easy: '부탁이 서버의 지금 상태와 부딪힌다는 답이에요. 내가 고치는 사이에 남이 먼저 고쳤거나, 이미 있는 이름으로 또 만들려 할 때 와요.',
    pro: '보낸 말이 틀린 것은 아니라서, 지금 상태를 다시 받아 맞추면 될 수 있어요. 그래서 본문에는 무엇과 부딪혔는지를 담는 것이 좋아요. 판을 견주며 저장하는 PUT 에서 흔해요. If-Match 헤더에 내가 본 판을 적어 보냈는데 그것이 안 맞으면 409 대신 412 로 답해요. 값 자체가 말이 안 되는 것은 422 예요.',
    tips: [
      '적던 글을 먼저 복사해 두고 새로 고쳐요. 남이 고친 내용을 본 다음 다시 적어요.',
      '덮어쓸지 합칠지는 사람이 고르게 만들어요. 말없이 덮어쓰면 남이 고친 것이 사라져요.',
    ],
    talk: [['브라우저', 'PUT /trips/7 (3판을 고침)'], ['서버', '409 Conflict'], ['서버', '(그사이 4판이 됐어요)']],
    code: `const trip = { version: 4, city: '제주' };

function save(change) {
  // 내가 본 판과 지금 판이 다르면 덮어쓰지 않아요.
  if (change.version !== trip.version) {
    return Response.json({ now: trip }, { status: 409 });
  }
  Object.assign(trip, change, { version: trip.version + 1 });
  return Response.json(trip);
}

const late = save({ version: 3, city: '강릉' });
late.json().then((body) => console.log(late.status, body));

const good = save({ version: 4, city: '강릉' });
good.json().then((body) => console.log(good.status, body));`,
    see: ['http-422', 'header-etag', 'http-400', 'idea-idempotent', 'idea-rest-api', 'http-201'],
    kw: '409번 충돌 에러 이미존재 아이디중복 중복가입 동시수정 덮어쓰기방지 컨플릭트 버전충돌',
    mdn: 'Web/HTTP/Reference/Status/409',
  },
  {
    id: 'http-410', name: '410 Gone', ko: '아주 없앤 것', cat: 'http', lv: 3, kind: 'idea',
    easy: '전에는 있었지만 일부러 없앴고 다시 생기지 않는다는 답이에요. 끝난 행사 페이지나 지운 글에 써요.',
    pro: '404 는 왜 없는지 말하지 않지만, 410 은 아주 없앴다고 알려 줘요. 링크를 걸어 둔 곳에 그 링크를 지워 달라는 뜻도 있어요. 정말 없앤 것인지 확실하지 않으면 404 를 써요. 없앤 것을 모두 410 으로 남길 필요는 없고, 얼마 동안 알릴지도 서버 주인이 정해요. 브라우저가 기억해 두는 번호라서, 지운 주소를 되살려도 와 봤던 사람에게는 한동안 410 이 보여요.',
    tips: [
      '즐겨찾기나 내 글에 이 주소가 있으면 지워요. 기다려도 다시 열리지 않아요.',
      '옮긴 것이면 410 이 아니라 301 이에요. 없앤 페이지에도 비슷한 글로 가는 길을 본문에 적어 두면 좋아요.',
    ],
    talk: [['브라우저', 'GET /event/2024'], ['서버', '410 Gone'], ['서버', '(끝난 행사라 없앴어요)']],
    code: `const pages = new Set(['/trips', '/weather']);
const removed = new Set(['/event/2024']);

function statusOf(path) {
  if (pages.has(path)) return 200;
  // 없앤 주소를 따로 적어 둬야 404 와 가려서 답할 수 있어요.
  return removed.has(path) ? 410 : 404;
}

for (const path of ['/trips', '/event/2024', '/tirps']) {
  console.log(statusOf(path), path);
}`,
    see: ['http-404', 'http-301', 'idea-http-status', 'html:make-404', 'idea-rest-api'],
    kw: '410번 삭제된페이지 에러 지워진글 없앤페이지 영구삭제 사라진페이지 삭제된게시글',
    mdn: 'Web/HTTP/Reference/Status/410',
  },
  {
    id: 'http-413', name: '413 Content Too Large', ko: '너무 큰 내용', cat: 'http', lv: 2, kind: 'idea',
    easy: '보낸 것이 서버가 받기로 한 크기보다 크다는 답이에요. 휴대폰으로 찍은 사진이나 영상을 그대로 올릴 때 자주 봐요.',
    pro: '아직 옛 이름인 Payload Too Large 로 보이는 곳도 많아요. 얼마까지 받는지는 표준에 없고 서버마다 정해요. 앞에 둔 프록시와 뒤의 서버가 저마다 크기를 재니, 한쪽만 늘리면 그대로 막혀요. 서버는 다 받기 전에 연결을 끊어도 돼요. 그래서 브라우저에 따라 번호 대신 네트워크 오류로 보이기도 해요.',
    tips: [
      '사진을 줄이거나 몇 장씩 나눠 올려요. 영상은 해상도만 낮춰도 크게 작아져요.',
      '올리는 화면을 만들 때는 보내기 전에 file.size 를 재서 알려 줘요. 서버에서도 꼭 다시 재요.',
    ],
    talk: [['브라우저', 'POST /photos (12MB)'], ['서버', '413 Content Too Large'], ['브라우저', '(사진을 줄여서 다시 보내요)']],
    code: `const MB = 1024 * 1024;
const LIMIT = 5 * MB;

const files = [
  new File([new Uint8Array(2 * MB)], '지도.png'),
  new File([new Uint8Array(12 * MB)], '바다.jpg'),
];

for (const { name, size } of files) {
  // 다 올린 뒤에 413 을 받느니 보내기 전에 걸러요.
  const fits = size <= LIMIT;
  console.log(name, \`\${size / MB}MB\`, fits ? '보내요' : '줄여야 해요');
}`,
    see: ['file-info', 'html:make-photo-upload', 'html:why-file-upload', 'http-408', 'http-415', 'blob-slice'],
    kw: '413번 파일너무큼 용량초과 에러 너무커요 사진업로드안됨 payloadtoolarge requestentitytoolarge 업로드용량제한',
    mdn: 'Web/HTTP/Reference/Status/413',
  },
  {
    id: 'http-415', name: '415 Unsupported Media Type', ko: '안 받는 형식', cat: 'http', lv: 3, kind: 'idea',
    easy: '보낸 자료의 형식을 이 서버가 받지 않는다는 답이에요. JSON 을 보내면서 Content-Type 을 빠뜨렸을 때 가장 많이 와요.',
    pro: '대개 Content-Type 이나 Content-Encoding 에 적힌 형식이 문제예요. fetch 에 글을 그냥 넘기면 text/plain 으로 나가서, JSON 만 받는 서버가 거절해요. 서버는 답의 Accept 헤더로 받는 형식을 알려 줄 수 있어요. 406 은 거꾸로 브라우저가 바란 형식으로 답을 만들 수 없다는 뜻이에요. 형식은 맞는데 글이 깨졌으면 400 이에요.',
    tips: [
      "JSON 을 보낼 때는 headers 에 'Content-Type': 'application/json' 을 꼭 적어요.",
      'FormData 로 파일을 보낼 때는 거꾸로 Content-Type 을 적지 않아요. 브라우저가 구분 글자까지 넣어 줘요.',
    ],
    talk: [['브라우저', 'Content-Type: text/plain'], ['서버', '415 Unsupported Media Type'], ['서버', 'Accept: application/json']],
    code: `const address = 'https://example.com/trips';
const body = JSON.stringify({ city: '부산' });

const plain = new Request(address, { method: 'POST', body });
const json = new Request(address, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body,
});

for (const request of [plain, json]) {
  const type = request.headers.get('content-type');
  console.log(type, type === 'application/json' ? 201 : 415);
}`,
    see: ['header-content-type', 'header-accept', 'http-400', 'form-data', 'request-object', 'html:attr-enctype'],
    kw: '415번 지원하지않는형식 에러 미디어타입 unsupportedmediatype json전송오류 contenttype빠짐 형식오류',
    mdn: 'Web/HTTP/Reference/Status/415',
  },
  {
    id: 'http-418', name: "418 I'm a teapot", ko: '나는 찻주전자', cat: 'http', lv: 3, kind: 'idea',
    easy: '찻주전자에게 커피를 끓여 달라고 하면 오는 답이에요. 1998년 만우절에 나온 장난 번호이고, 진짜로 쓰는 곳은 거의 없어요.',
    pro: '커피포트를 인터넷으로 다루자는 장난 문서(RFC 2324)에서 나왔어요. 장난으로 넣어 둔 곳이 너무 많아서 다른 뜻을 붙일 수 없게 됐어요. 그래서 정식 표준은 ‘쓰지 않음’ 으로 비워 두었어요. 뜻을 모르는 프로그램은 400 처럼 다뤄요. 2014년에 나온 뒷이야기 문서는, 커피가 잠깐 떨어진 것뿐이면 503 으로 답해도 된다고 해요.',
    tips: [
      '사이트에서 이 번호를 봤으면 장난이거나, 로봇처럼 보이는 요청을 막은 것이에요. 잠시 뒤에 평소처럼 열어 봐요.',
      '내 서비스에서 진짜 뜻을 담아 쓰지 않아요. 받는 쪽은 무엇을 고쳐야 할지 알 수 없어요.',
    ],
    talk: [['브라우저', 'BREW /teapot'], ['서버', "418 I'm a teapot"], ['서버', '(커피는 안 돼요. 차는 돼요)']],
    code: `function brew(drink) {
  if (drink !== '커피') return new Response(\`\${drink} 한 잔\`);
  return new Response('저는 찻주전자예요', { status: 418 });
}

for (const drink of ['녹차', '커피']) {
  const res = brew(drink);
  res.text().then((text) => console.log(res.status, res.ok, text));
}`,
    see: ['http-503', 'http-400', 'http-404', 'idea-http-status', 'idea-http-methods'],
    kw: '418번 주전자 찻주전자 에러 티팟 만우절 장난번호 이스터에그 커피 아임어티팟',
    mdn: 'Web/HTTP/Reference/Status/418',
  },
  {
    id: 'http-422', name: '422 Unprocessable Content', ko: '따를 수 없는 내용', cat: 'http', lv: 3, kind: 'idea',
    easy: '글자는 제대로 읽었는데 적힌 대로는 할 수 없다는 답이에요. 여행 날수를 -3 으로 적거나 지난 날짜로 예약할 때 와요.',
    pro: '형식도 알고 문법도 맞아서 415 나 400 은 아닌데, 적힌 대로 처리할 수 없을 때 써요. 같은 것을 다시 보내면 또 실패해요. 원래 파일을 다루는 WebDAV 의 번호였다가 HTTP 표준에 들어왔어요. 그때 이름이 Unprocessable Entity 에서 바뀌었어요. 값 자체가 안 맞으면 422, 서버의 지금 상태와 부딪히면 409 로 나눠요.',
    tips: [
      '날짜와 숫자 칸부터 다시 봐요. 빈칸은 없는데 값이 말이 안 될 때 이 번호가 와요.',
      '답에는 틀린 칸을 모두 모아 한 번에 적어 줘요. 하나씩 알려 주면 여러 번 다시 보내야 해요.',
    ],
    talk: [['브라우저', 'POST /trips {"days":-3}'], ['서버', '422 Unprocessable Content'], ['서버', '(날수는 1 이상이어야 해요)']],
    code: `function check({ city, days }) {
  const errors = {};
  if (!city) errors.city = '도시를 적어 주세요';
  if (days < 1) errors.days = '1 보다 작을 수 없어요';

  if (Object.keys(errors).length) {
    return Response.json({ errors }, { status: 422 });
  }
  return Response.json({ city, days }, { status: 201 });
}

for (const trip of [{ city: '', days: -3 }, { city: '제주', days: 3 }]) {
  const res = check(trip);
  res.json().then((body) => console.log(res.status, body));
}`,
    see: ['http-400', 'http-409', 'http-415', 'make-validate', 'constraint-validation', 'html:idea-form-validation'],
    kw: '422번 유효성검사실패 에러 검증오류 unprocessableentity 값이틀림 입력값오류 언프로세서블',
    mdn: 'Web/HTTP/Reference/Status/422',
  },
  {
    id: 'http-429', name: '429 Too Many Requests', ko: '너무 자주 물음', cat: 'http', lv: 2, kind: 'idea', module: true,
    easy: '짧은 시간에 너무 많이 물어서 잠깐 쉬었다 오라는 답이에요. 새로 고침을 계속 누르거나 프로그램이 쉬지 않고 물을 때 와요.',
    pro: 'HTTP 기본 표준이 아니라 RFC 6585 에서 더해진 번호예요. 누구를 기준으로 세는지(계정, IP)와 얼마까지인지는 서버 마음이에요. 얼마나 쉬면 되는지 Retry-After 로 알려 줄 수 있어요. 이 답은 캐시에 담으면 안 돼요. 서버 전체가 바쁜 것은 503 이고, 429 는 나만 너무 잦다는 뜻이에요.',
    tips: [
      '새로 고침을 멈추고 몇 분 기다려요. 학교나 카페처럼 IP 를 함께 쓰면 남 때문에 걸리기도 해요.',
      '글자를 칠 때마다 묻는 찾기 칸에서 자주 나와요. 디바운스로 묻는 횟수부터 줄여요.',
    ],
    talk: [['브라우저', 'GET /weather (61번째)'], ['서버', '429 Too Many Requests'], ['서버', 'Retry-After: 30']],
    code: `// 서버가 쉬라고 한 때까지는 아예 보내지 않아요.
let restUntil = 0;

async function ask(send, now) {
  if (now < restUntil) return \`\${restUntil - now}초 더 쉬어요\`;

  const res = await send();
  if (res.status !== 429) return res.text();
  restUntil = now + Number(res.headers.get('retry-after'));
  return '너무 자주 물었어요';
}

const headers = { 'Retry-After': 30 };
const busy = () => new Response('', { status: 429, headers });
const fine = () => new Response('맑음');

console.log(await ask(busy, 0));
console.log(await ask(fine, 12));
console.log(await ask(fine, 31));`,
    see: ['header-retry-after', 'idea-rate-limit', 'idea-backoff', 'fetch-retry', 'debounce', 'http-503'],
    kw: '429번 너무많은요청 요청너무많음 에러 너무많아요 toomanyrequests 횟수제한 호출제한 잠시후다시 api제한',
    mdn: 'Web/HTTP/Reference/Status/429',
  },
  {
    id: 'http-500', name: '500 Internal Server Error', ko: '서버 안의 오류', cat: 'http', lv: 2, kind: 'idea',
    easy: '서버가 일하다가 뜻밖의 일로 멈췄다는 답이에요. 보는 사람 잘못이 아니라 서버의 코드나 자료에 문제가 생긴 것이에요.',
    pro: '5xx 가운데 더 맞는 번호가 없을 때 쓰는 가장 넓은 번호예요. 대개 아무도 붙잡지 않은 예외 때문이에요. 처음 보는 5xx 를 받으면 500 처럼 다루면 돼요. 일을 맡은 서버가 직접 낸 것이라, 앞 서버와 뒤 서버 사이가 문제인 502 나 504 와 달라요.',
    tips: [
      '조금 뒤에 다시 열어 봐요. 글을 쓰던 중이었으면 복사해 두고, 올라갔는지 확인한 뒤에 다시 눌러요.',
      '까닭은 서버의 기록(로그)에 남아 있어요. 자세한 오류 글을 화면에 내보내면 파일 자리나 비밀 값이 드러날 수 있어요.',
    ],
    talk: [['브라우저', 'GET /trips/7'], ['서버', '(코드가 오류를 내고 멈췄어요)'], ['서버', '500 Internal Server Error']],
    code: `// 안에서 무엇이 터져도 답은 나가야 해요.
function handle(work) {
  try {
    return Response.json(work());
  } catch (error) {
    // 까닭은 서버 기록에만 남기고, 밖에는 짧게 알려요.
    console.log('[서버 기록]', error.message);
    const message = '잠시 뒤에 다시 해 주세요';
    return Response.json({ message }, { status: 500 });
  }
}

const trips = { 7: { city: '전주' } };
console.log(handle(() => trips[7].city).status);

const broken = handle(() => trips[8].city);
broken.json().then((body) => console.log(broken.status, body));`,
    see: ['http-502', 'http-503', 'try-catch', 'idea-client-server', 'idea-http-status', 'fetch-retry'],
    kw: '500번 서버오류 에러 인터널서버에러 사이트안열림 서버터짐 내부오류 서버고장',
    mdn: 'Web/HTTP/Reference/Status/500',
  },
  {
    id: 'http-502', name: '502 Bad Gateway', ko: '뒤 서버의 이상한 답', cat: 'http', lv: 2, kind: 'idea',
    easy: '앞에서 손님을 맞는 서버가 뒤에서 일하는 서버에게 물었는데 제대로 된 답을 못 받았다는 뜻이에요. 보는 사람 잘못이 아니에요.',
    pro: '사이트는 흔히 앞 서버(프록시, CDN)와 뒤 서버로 나뉘어 있어요. 표준에서는 뒤에서 잘못된 답이 왔다는 뜻이에요. 하지만 뒤 서버가 꺼져 연결이 안 될 때도 흔히 502 가 나와요. 기다려도 답이 없으면 504 예요. 뒤 서버가 스스로 낸 500 은 502 로 바뀌지 않고 대개 그대로 넘어와요.',
    tips: [
      '몇 분 뒤에 새로 고쳐요. 사이트를 새로 올리는 중이면 금방 풀려요.',
      '내 사이트라면 뒤 서버가 켜져 있는지, 앞 서버에 적은 포트가 맞는지부터 봐요.',
    ],
    talk: [['브라우저', 'GET /weather'], ['서버', '(뒤 서버의 답이 깨졌어요)'], ['서버', '502 Bad Gateway']],
    code: `async function read(res) {
  const type = res.headers.get('content-type') ?? '';
  // 앞 서버가 만든 오류 페이지는 JSON 이 아니라 HTML 이에요.
  if (!type.includes('json')) {
    throw new Error(\`서버가 잠깐 이상해요 (\${res.status})\`);
  }
  return res.json();
}

const page = new Response('<h1>502 Bad Gateway</h1>', {
  status: 502,
  headers: { 'Content-Type': 'text/html' },
});

read(page).catch((error) => console.log(error.message));
read(Response.json({ temp: 18 })).then((data) => console.log(data));`,
    see: ['http-504', 'http-503', 'http-500', 'msg-json-token', 'idea-client-server', 'idea-ip-port'],
    kw: '502번 배드게이트웨이 에러 서버오류 접속안됨 사이트안열림 게이트웨이오류 nginx오류',
    mdn: 'Web/HTTP/Reference/Status/502',
  },
  {
    id: 'http-503', name: '503 Service Unavailable', ko: '잠깐 쉬는 서버', cat: 'http', lv: 2, kind: 'idea',
    easy: '서버가 잠깐 손님을 받을 수 없다는 답이에요. 사람이 너무 몰렸거나 점검하는 중이에요. 조금 뒤에 다시 오면 돼요.',
    pro: '‘잠깐’ 이라는 뜻이 들어 있는 번호예요. 언제 다시 오면 되는지 Retry-After 로 알려 줄 수 있어요. 바쁜 서버가 꼭 이 번호를 내야 하는 것은 아니고, 연결을 아예 안 받기도 해요. 뒤에 일할 서버가 하나도 없을 때 앞 서버가 내기도 해요. 한 사람만 너무 잦은 것은 429 예요.',
    tips: [
      '표를 사는 날처럼 사람이 몰렸으면 새로 고침을 마구 누르지 않아요. 서버가 더 늦게 살아나요.',
      '점검 안내 페이지는 200 이 아니라 503 으로 보내요. 200 이면 검색 엔진이 안내 글을 진짜 내용으로 담아 가요.',
    ],
    talk: [['브라우저', 'GET /'], ['서버', '503 Service Unavailable'], ['서버', '(10시까지 점검해요)']],
    code: `const reopen = Date.parse('2026-12-24T10:00:00+09:00');

function front(now) {
  const left = Math.ceil((reopen - now) / 1000);
  if (left <= 0) return new Response('어서 오세요');

  // 안내 글이 캐시에 남으면 점검이 끝나도 계속 보여요.
  return new Response('10시까지 점검해요', {
    status: 503,
    headers: { 'Retry-After': left, 'Cache-Control': 'no-store' },
  });
}

for (const time of ['09:30', '10:05']) {
  const res = front(Date.parse(\`2026-12-24T\${time}:00+09:00\`));
  console.log(time, res.status, res.headers.get('retry-after'));
}`,
    see: ['header-retry-after', 'http-429', 'http-502', 'idea-backoff', 'fetch-retry', 'service-worker', 'http-418'],
    kw: '503번 점검중 서버과부하 에러 사이트점검 접속폭주 서비스이용불가 일시적오류 서버다운',
    mdn: 'Web/HTTP/Reference/Status/503',
  },
  {
    id: 'http-504', name: '504 Gateway Timeout', ko: '뒤 서버의 늦은 답', cat: 'http', lv: 2, kind: 'idea',
    easy: '앞 서버가 뒤에서 일하는 서버의 답을 기다리다 그만뒀다는 뜻이에요. 서버가 오래 걸리는 일을 하고 있을 때 와요.',
    pro: '앞 서버(프록시, CDN)에는 얼마까지 기다릴지가 정해져 있고, 그 시간을 넘기면 504 를 내요. 뒤 서버는 꺼진 것이 아니라 아직 일하는 중일 수 있어요. 그래서 화면은 실패인데 일은 끝나 있기도 해요. 답이 왔는데 이상하면 502, 브라우저가 늦게 보낸 것이면 408 이에요.',
    tips: [
      '결제나 글쓰기에서 떴으면 바로 다시 누르지 말고 됐는지부터 봐요. 뒤에서는 끝났을 수도 있어요.',
      '기다리는 시간을 늘리기 전에 느린 까닭을 찾아요. 본디 오래 걸리는 일이면 202 로 먼저 답해요.',
    ],
    talk: [['브라우저', 'GET /report'], ['서버', '(뒤 서버를 60초 기다렸어요)'], ['서버', '504 Gateway Timeout']],
    code: `const wait = (ms, value) =>
  new Promise((resolve) => setTimeout(resolve, ms, value));

// 뒤 서버와 시계를 나란히 달리게 하고 먼저 온 쪽으로 답해요.
function front(back, limit) {
  const late = new Response('', { status: 504 });
  return Promise.race([back(), wait(limit, late)]);
}

const weather = () => wait(10, new Response('맑음'));
const report = () => wait(300, new Response('한 해 여행 모음'));

front(weather, 100).then((res) => console.log('날씨', res.status));
front(report, 100).then((res) => console.log('모음', res.status));`,
    see: ['http-502', 'http-408', 'http-202', 'promise-race', 'make-timeout', 'idea-client-server'],
    kw: '504번 게이트웨이타임아웃 시간초과 에러 서버느림 응답없음 사이트안열림 로딩오래걸림',
    mdn: 'Web/HTTP/Reference/Status/504',
  },
] satisfies JsEntry[]

// 비동기 (셋째 파일): Promise.try, fetch 의 Request · Response · Headers, CORS, 스트림, 다시 시도 · 폴링 같은 요청 다루기
import type { JsEntry } from '../../types'

export default [
  {
    id: 'promise-try', name: 'Promise.try()', ko: '프로미스로 감싸 부르기', cat: 'async', lv: 3, kind: 'method', async: true, since: 2025,
    easy: '함수를 불러서 그 결과를 늘 프로미스로 돌려줘요. 함수가 그 자리에서 오류를 던져도 거부된 프로미스가 되니, catch 하나로 모두 받을 수 있어요.',
    pro: 'Promise.try(fn, ...args) 는 fn 을 그 자리에서 바로 불러요. 돌려준 값은 이행으로, 던진 오류는 거부로 바꾸고, 프로미스를 돌려주면 그 결과를 따라가요. new Promise((resolve) => resolve(fn())) 를 짧게 쓴 것과 같아요. Promise.resolve(fn()) 은 fn 이 바로 던진 오류를 감싸지 못해요. Promise.resolve().then(fn) 은 fn 을 다음 차례로 미뤄요. 둘째 인수부터는 fn 에 그대로 넘겨요.',
    tips: [
      '부른 결과가 아니라 함수를 넘겨요. Promise.try(load()) 는 load 를 먼저 불러서 오류를 감싸지 못해요.',
      '동기 함수인지 async 함수인지 모르는 콜백도 같은 꼴로 받을 수 있어요.',
      '오래된 브라우저에는 없어요. 그때는 new Promise((resolve) => resolve(fn())) 로 같은 일을 해요.',
    ],
    sig: 'Promise.try(fn, ...args)', params: [['fn', '부를 함수. 동기 함수도 async 함수도 돼요'], ['...args', 'fn 에 넘길 값. 안 줘도 돼요']], ret: 'fn 이 돌려준 값으로 이행하거나, 던진 오류로 거부되는 프로미스',
    code: `const temps = { 서울: 18, 제주: 21 };
function getTemp(city) {
  console.log(\`\${city} 기온을 찾아요\`);
  if (!(city in temps)) throw new Error(\`\${city} 기온이 없어요\`);
  return temps[city];
}

Promise.try(getTemp, '서울')
  .then((temp) => console.log('then:', temp));
Promise.try(getTemp, '강릉')
  .catch((err) => console.log('catch:', err.message));

try {
  Promise.resolve(getTemp('강릉'));
} catch (err) {
  console.log('resolve 는 못 감싸요:', err.message);
}
console.log('동기 코드 끝');`,
    see: ['promise-resolve', 'promise', 'async-error', 'promise-then', 'async-function', 'try-catch'],
    kw: '프로미스 트라이 동기 함수 감싸기 오류를 거부로 promisify 콜백 감싸기 동기 비동기 섞기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Promise/try',
  },
  {
    id: 'headers', name: 'Headers', ko: '요청과 응답의 헤더', cat: 'async', lv: 3, kind: 'class', tok: ['Headers', 'getSetCookie'],
    easy: '요청이나 응답에 붙는 헤더를 담는 객체예요. 헤더는 본문 앞에 붙는 이름과 값의 짝으로, 자료의 형식이나 길이 같은 정보를 알려 줘요.',
    pro: "get(), set(), append(), has(), delete() 로 다뤄요. for...of 로 돌면 [이름, 값] 짝이 나와요. 이름은 대소문자를 가리지 않고, 돌 때는 소문자로 바뀌어 이름 차례로 나와요. append() 로 같은 이름에 값을 더하면 get() 은 쉼표와 빈칸(', ')으로 이은 글자를 줘요. 값은 ISO-8859-1 글자만 받아서 한글을 넣으면 TypeError 예요. 다른 출처의 응답은 Content-Type 같은 몇 가지만 읽혀요. 나머지는 서버가 Access-Control-Expose-Headers 로 열어 줘야 해요.",
    tips: [
      "이름은 대소문자를 가리지 않아요. get('content-type') 도 Content-Type 의 값을 줘요.",
      '헤더 값에 한글을 넣으려면 encodeURIComponent 로 바꿔 넣고, 받는 쪽에서 풀어요.',
      'Cookie 나 Host 처럼 브라우저가 정하는 헤더는 적어도 보내지지 않아요.',
    ],
    sig: 'new Headers(init)', params: [['init', "{ 'Content-Type': 'application/json' } 같은 객체나 [이름, 값] 짝의 배열. 안 줘도 돼요"]], ret: 'Headers 객체',
    code: `const headers = new Headers({ 'Content-Type': 'application/json' });
headers.append('Accept-Language', 'ko');
headers.append('Accept-Language', 'en');

console.log(headers.get('content-type'));
console.log(headers.get('Accept-Language'));
console.log(headers.has('Authorization'), headers.get('Authorization'));

for (const [name, value] of headers) {
  console.log(name, '=', value);
}

async function main() {
  const response = await fetch('data:application/json,{"sky":"맑음"}');
  console.log(response.headers instanceof Headers);
  console.log('받은 형식:', response.headers.get('Content-Type'));
}
main();`,
    see: ['fetch-options', 'fetch', 'request-object', 'response-object', 'fetch-cors', 'encode-uri-component', 'msg-header-name'],
    kw: '헤더 머리글 HTTP 헤더 Content-Type 콘텐츠 타입 Accept Authorization 인증 토큰 append 대소문자 Expose-Headers',
    mdn: 'Web/API/Headers',
  },
  {
    id: 'request-object', name: 'Request', ko: '보낼 요청 객체', cat: 'async', lv: 3, kind: 'class', tok: ['Request', 'bodyUsed'],
    easy: 'fetch 로 보낼 요청을 미리 객체로 만들어 둬요. 주소, 방식, 헤더, 본문을 한데 담아 두었다가 fetch 에 그대로 넘겨요.',
    pro: 'new Request(url, options) 는 fetch 와 같은 칸을 받아요. 담은 값은 url, method, headers, mode 같은 속성으로 다시 읽어요. fetch(request, options) 처럼 둘째 칸을 주면 그 칸만 바꾼 요청을 보내요. 본문이 있는 요청은 한 번 보내면 bodyUsed 가 true 가 돼요. 그 뒤에 다시 보내거나 clone() 하면 TypeError 예요. 같은 요청을 또 보낼 일이 있으면 보내기 전에 clone() 해 둬요.',
    tips: [
      "method 는 get, post 같은 몇 가지만 대문자로 고쳐 줘요. 'patch' 는 그대로 가니 늘 대문자로 적어요.",
      'GET 이나 HEAD 요청에 body 를 주면 만들 때부터 TypeError 가 나요.',
      '서비스 워커가 받는 요청도, 캐시에 넣고 꺼낼 때 쓰는 열쇠도 Request 예요.',
    ],
    sig: 'new Request(url, options)', params: [['url', '요청할 주소'], ['options', '{ method, headers, body, signal } 같은 설정. fetch 의 둘째 칸과 같아요']], ret: 'Request 객체',
    code: `const request = new Request('data:application/json,{"saved":true}', {
  method: 'post',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ city: '제주', days: 3 }),
});
console.log(request.method, request.mode, request.bodyUsed);

async function main() {
  const copy = request.clone();
  console.log('사본의 본문:', await copy.json());

  const response = await fetch(request);
  console.log(await response.json(), request.bodyUsed);
  try {
    await fetch(request);
  } catch (err) {
    console.log('다시 보내면:', err.name);
  }
}
main();`,
    see: ['fetch', 'fetch-options', 'headers', 'response-object', 'cache-api', 'service-worker'],
    kw: '리퀘스트 요청 객체 요청 만들기 clone 복제 bodyUsed method mode credentials 요청 다시 보내기',
    mdn: 'Web/API/Request',
  },
  {
    id: 'response-object', name: 'Response', ko: '받은 응답 객체', cat: 'async', lv: 2, kind: 'class', tok: ['Response', 'statusText'],
    easy: 'fetch 가 돌려주는 응답이에요. ok 와 status 로 잘 받았는지 보고, text() 나 json() 같은 메서드로 본문을 읽어요.',
    pro: "status 는 200, 404 같은 상태 번호이고, ok 는 status 가 200~299 일 때 true 예요. statusText 는 'OK' 같은 짧은 글인데 HTTP/2 이상으로 받으면 빈 문자열이에요. 본문은 text(), json(), blob(), arrayBuffer() 가운데 하나로 한 번만 읽어요. 두 번 읽으려면 읽기 전에 clone() 해요. new Response(본문, { status, headers }) 로 직접 만들 수도 있어요. Response.json(값) 은 JSON 응답을 바로 만들어요.",
    tips: [
      '404 나 500 이어도 fetch 는 거부되지 않아요. ok 를 보고 직접 나눠요.',
      '화면에 보여 줄 말은 statusText 말고 status 로 정해요. HTTP/2 에서는 statusText 가 비어 있어요.',
      'Response.json() 은 2023년에야 주요 브라우저에 모두 들어왔어요.',
    ],
    sig: 'new Response(body, options)', params: [['body', '본문. 문자열, Blob, ArrayBuffer, FormData, 스트림. 안 줘도 돼요'], ['options', '{ status, statusText, headers } 설정. 안 줘도 돼요']], ret: 'Response 객체',
    code: `async function main() {
  const response = await fetch('data:text/plain,제주 맑음');
  console.log(response.ok, response.status, response.statusText);

  const copy = response.clone();
  console.log(await response.text());
  const blob = await copy.blob();
  console.log(blob.size + '바이트', blob.type);

  const missing = new Response('없는 도시예요', {
    status: 404,
    statusText: 'Not Found',
  });
  console.log(missing.ok, missing.status, missing.statusText);

  const made = Response.json({ city: '부산', temp: 21 });
  console.log(made.headers.get('Content-Type'), await made.json());
}
main();`,
    see: ['fetch', 'response-json', 'fetch-error', 'headers', 'request-object', 'fetch-stream-read', 'msg-body-used'],
    kw: '리스폰스 응답 상태 코드 status ok statusText 본문 읽기 text blob arrayBuffer bytes clone Response.json 가짜 응답 200 404',
    mdn: 'Web/API/Response',
  },
  {
    id: 'fetch-cors', name: 'CORS', ko: '다른 출처 요청 허락', cat: 'async', lv: 2, kind: 'idea', manual: true, tok: ['credentials'],
    easy: '다른 사이트의 자료를 fetch 로 읽으려면 그 서버가 허락해 줘야 해요. 이 허락 규칙을 CORS 라고 하고, 허락이 없으면 브라우저가 응답을 읽지 못하게 막아요.',
    pro: "출처(origin)는 프로토콜, 도메인, 포트를 묶은 것이라 하나만 달라도 다른 출처예요. 서버가 응답에 Access-Control-Allow-Origin 을 붙여 허락하지 않으면 fetch 는 TypeError 로 거부돼요. PUT 이나 JSON 을 보내는 요청은 먼저 OPTIONS 로 묻는 사전 요청(preflight)이 가요. 서버는 Access-Control-Allow-Methods 와 Allow-Headers 로 답해야 해요. credentials: 'include' 로 쿠키를 보낼 때는 * 로 허락할 수 없어요. 서버가 정확한 출처와 Allow-Credentials: true 를 함께 줘야 해요.",
    tips: [
      "mode: 'no-cors' 는 막힘을 푸는 방법이 아니에요. 오류는 사라져도 응답이 비어 있어 읽을 수 없어요.",
      'JS 는 막힌 까닭을 알 수 없고 TypeError 만 받아요. 까닭은 개발자 도구의 콘솔에 찍혀요.',
      '브라우저만 지키는 규칙이라 고칠 곳은 서버예요. 서버를 못 고치면 내 서버가 대신 받아 오게(프록시) 해요.',
    ],
    html: '',
    code: `// 이 실행 창은 출처가 없는(null) 갇힌 창이라 연습 파일도 다른 출처예요.
// 연습 파일 서버는 Access-Control-Allow-Origin: * 로 모두에게 허락해요.
async function load(label, options) {
  try {
    const response = await fetch('cities.json', options);
    console.log(label, response.type, response.status);
  } catch (err) {
    console.log(label, '막혔어요', err.name);
  }
}

async function main() {
  await load('기본:');
  await load('no-cors:', { mode: 'no-cors' });
  await load('same-origin:', { mode: 'same-origin' });
  await load('쿠키 포함:', { credentials: 'include' });
}
main();`,
    see: ['msg-cors', 'msg-failed-fetch', 'fetch', 'fetch-options', 'fetch-error', 'headers', 'url', 'html:attr-crossorigin'],
    kw: '코스 cors 크로스 오리진 교차 출처 출처 origin 동일 출처 정책 same-origin preflight 사전 요청 OPTIONS Access-Control-Allow-Origin 막힘 차단 Failed to fetch 프록시 no-cors',
    mdn: 'Web/HTTP/Guides/CORS',
  },
  {
    id: 'fetch-stream-read', name: 'response.body', ko: '받으면서 조금씩 읽기', cat: 'async', lv: 3, kind: 'prop', tok: ['getReader'],
    easy: '응답을 끝까지 다 받을 때까지 기다리지 않고, 도착한 조각부터 차례로 읽어요. 큰 파일을 받을 때 얼마나 받았는지 보여 줄 수 있어요.',
    pro: 'response.body 는 바이트 조각(Uint8Array)이 차례로 나오는 ReadableStream 이에요. getReader() 로 리더를 얻어 read() 를 되풀이하면 { value, done } 이 와요. done 이 true 면 끝이에요. 조각의 크기와 수는 네트워크와 브라우저가 정해서, 작은 파일은 한 조각으로 오기도 해요. 전체 크기는 Content-Length 헤더로 알지만 없을 수도 있어요. 이렇게 읽은 본문은 json() 으로 다시 읽을 수 없어서 조각을 모아 직접 풀어요.',
    tips: [
      'Content-Length 가 없으면 전체 크기를 몰라요. 그때는 받은 바이트 수만 보여 줘요.',
      '서버가 압축해 보내면 Content-Length 는 압축된 크기예요. 받은 바이트가 더 커져 100% 를 넘기도 해요.',
      '글자로 읽을 거라면 pipeThrough(new TextDecoderStream()) 을 끼워요. 잘린 한글이 깨지지 않아요.',
    ],
    html: `<progress id="bar" value="0"></progress>
<p id="out">받는 중이에요</p>`,
    code: `const bar = document.querySelector('#bar');
const out = document.querySelector('#out');

async function download(url) {
  const response = await fetch(url);
  const total = Number(response.headers.get('Content-Length'));
  const reader = response.body.getReader();
  const chunks = [];
  let received = 0;

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    chunks.push(value);
    received += value.length;
    if (total) bar.value = received / total;
    out.textContent = \`\${received} / \${total || '?'}바이트\`;
    console.log('조각:', value.length + '바이트');
  }
  bar.value = 1;
  return new Blob(chunks).text();
}

download('cities.json').then((text) => {
  console.log('도시 수:', JSON.parse(text).length);
});`,
    see: ['fetch', 'readable-stream', 'text-decoder-stream', 'response-object', 'html:progress', 'blob-file'],
    kw: '진행률 진행 상황 다운로드 진행 퍼센트 내려받기 진행률 표시 스트림 읽기 청크 조각 Content-Length 프로그레스 바',
    mdn: 'Web/API/Streams_API/Using_readable_streams',
  },
  {
    id: 'send-beacon', name: 'navigator.sendBeacon()', ko: '떠날 때 보내기', cat: 'async', lv: 3, kind: 'method', norun: true, tok: ['sendBeacon', 'keepalive'],
    easy: '페이지를 닫거나 떠나는 순간에도 작은 자료를 서버로 보내요. 브라우저가 맡아서 보내 주니 페이지가 닫혀도 요청이 끊기지 않아요.',
    pro: 'sendBeacon(url, data) 은 data 를 POST 로 보내요. 보낼 줄에 올리면 true, 못 올리면 false 를 돌려주고, 응답은 받을 수 없어요. data 는 문자열, Blob, FormData, URLSearchParams, ArrayBuffer 를 받아요. 방식이나 헤더를 정하거나 응답이 필요하면 fetch 에 keepalive: true 를 줘요. 둘 다 페이지가 닫힌 뒤에도 요청을 이어 가지만, 보내는 중인 본문을 모두 합쳐 64KB 까지예요. 이 크기를 넘길 때 sendBeacon 이 false 를 주는 것은 크롬과 사파리이고, 파이어폭스는 true 를 줘요.',
    tips: [
      '떠날 때 보내는 일은 unload 말고 visibilitychange 에서 hidden 일 때 해요. 휴대폰에서도 가장 잘 불려요.',
      'true 는 보낼 줄에 올렸다는 뜻이지, 서버가 받았다는 뜻은 아니에요.',
      'fetch 의 keepalive 는 파이어폭스에는 2024년에야 들어왔어요.',
    ],
    sig: 'navigator.sendBeacon(url, data)', params: [['url', '자료를 받을 서버 주소'], ['data', '보낼 자료. 문자열, Blob, FormData, URLSearchParams. 안 줘도 돼요']], ret: '보낼 줄에 올렸으면 true, 아니면 false',
    code: `// 자료를 받을 서버 주소(/api/visit)가 있어야 돌아가요
const openedAt = Date.now();

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'hidden') return;
  const data = JSON.stringify({
    page: location.pathname,
    seconds: Math.round((Date.now() - openedAt) / 1000),
  });
  const queued = navigator.sendBeacon('/api/visit', data);
  console.log('보낼 줄에 올렸나요?', queued);
});

// 방식이나 헤더를 정하려면 fetch 에 keepalive 를 줘요
function saveDraft(text) {
  return fetch('/api/draft', {
    method: 'PUT',
    headers: { 'Content-Type': 'text/plain' },
    body: text,
    keepalive: true,
  });
}`,
    see: ['event-visibility', 'event-beforeunload', 'fetch-options', 'navigator', 'json-stringify', 'html:attr-ping'],
    kw: '비콘 로그 보내기 분석 통계 페이지 떠날 때 닫을 때 전송 keepalive 킵얼라이브 unload pagehide 방문 기록',
    mdn: 'Web/API/Navigator/sendBeacon',
  },
  {
    id: 'event-source', name: 'EventSource', ko: '서버가 보내는 알림 받기', cat: 'async', lv: 3, kind: 'class', norun: true,
    easy: '서버와 연결을 하나 열어 두고, 서버가 보내 주는 메시지를 차례로 받아요. 받기만 하면 되는 실시간 알림이나 진행 상황에 알맞아요.',
    pro: "서버가 Content-Type: text/event-stream 으로 'data: 내용' 줄과 빈 줄을 보내면 메시지 하나가 와요. 이름 없는 것은 message 이벤트로, 'event: 이름' 을 붙인 것은 그 이름의 이벤트로 와요. 내용은 event.data 에 문자열로 있어요. 끊기면 브라우저가 저절로 다시 붙으며 마지막으로 받은 id 를 Last-Event-ID 헤더로 알려요. 그만 받으려면 close() 를 불러요. 서버 쪽으로는 보낼 수 없어서 그때는 fetch 를 써요.",
    tips: [
      'HTTP/1.1 에서는 한 사이트에 동시에 여는 연결이 여섯 개쯤이라, 탭을 여럿 열면 다른 요청이 막힐 수 있어요.',
      '요청 헤더를 정할 수 없어요. 다른 출처에 쿠키를 보내려면 { withCredentials: true } 를 줘요.',
      '서버가 200 이 아닌 상태로 답하면 다시 붙지 않아요. 그만 보내라고 할 때 서버는 204 를 써요.',
    ],
    sig: 'new EventSource(url, options)', params: [['url', '이벤트를 보내 주는 서버 주소'], ['options', '{ withCredentials: true } 처럼 다른 출처에 쿠키를 보낼지. 안 줘도 돼요']], ret: 'EventSource 객체',
    code: `// 이벤트를 보내 주는 서버 주소(/api/weather-live)가 있어야 돌아가요
// 서버가 보내는 글: data: {"city":"제주","temp":12} 줄 다음에 빈 줄
const source = new EventSource('/api/weather-live');

source.addEventListener('open', () => {
  console.log('연결됐어요', source.readyState);
});

source.addEventListener('message', (event) => {
  const data = JSON.parse(event.data);
  console.log(data.city, data.temp + '도');
});

// 서버가 event: alert 줄을 붙여 보낸 것은 이 이름으로 와요
source.addEventListener('alert', (event) => {
  console.log('특보:', event.data);
  source.close();
});

source.addEventListener('error', () => {
  console.log('연결 문제. 0 이면 다시 붙는 중:', source.readyState);
});`,
    see: ['websocket', 'fetch', 'polling', 'json-parse', 'add-event-listener', 'event-message'],
    kw: '서버 센트 이벤트 Server-Sent Events SSE 이벤트소스 실시간 알림 푸시 스트리밍 text/event-stream 서버 푸시 단방향 Last-Event-ID',
    mdn: 'Web/API/Server-sent_events/Using_server-sent_events',
  },
  {
    id: 'abort-signal-any', name: 'AbortSignal.any() · reason', ko: '취소 신호 묶기와 까닭', cat: 'async', lv: 3, kind: 'method', since: 2024, tok: ['any', 'reason', 'throwIfAborted'],
    easy: '취소 신호(signal) 여럿을 하나로 묶어, 그중 하나만 취소돼도 함께 취소되는 신호를 만들어요. 왜 취소됐는지는 signal.reason 에 남아요.',
    pro: 'AbortSignal.any([a, b]) 가 만든 신호는 넣은 신호 가운데 처음 취소된 것의 reason 을 받아요. 그 뒤의 취소는 무시해요. 넣을 때 이미 취소된 것이 있으면 처음부터 취소된 채로 나와요. abort(까닭) 에 넘긴 값이 reason 이 되고, 안 넘기면 이름이 AbortError 인 DOMException 이에요. 취소된 fetch 는 이 reason 으로 거부돼요. 직접 만든 async 함수는 단계마다 signal.throwIfAborted() 를 불러, 취소됐으면 reason 을 던지고 멈춰요.',
    tips: [
      "abort('그만') 처럼 문자열을 넘기면 catch 에서 err.name 이 없어요. Error 나 DOMException 을 넘겨요.",
      '긴 일을 시작하기 전과 await 가 끝난 뒤에 throwIfAborted() 를 두면, 이미 취소된 일을 더 하지 않아요.',
      'any() 는 2024년에야 주요 브라우저에 모두 들어왔어요. reason 과 throwIfAborted() 는 2022년부터예요.',
    ],
    sig: 'AbortSignal.any(signals)', params: [['signals', '함께 묶을 AbortSignal 들의 배열']], ret: '넣은 신호 가운데 하나라도 취소되면 함께 취소되는 새 AbortSignal',
    code: `const plain = new AbortController();
plain.abort();
console.log('까닭 없이 abort():', plain.signal.reason.name);

async function packBag(items, signal) {
  for (const item of items) {
    signal.throwIfAborted();
    console.log(item, '챙겼어요');
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  return '짐 싸기 끝';
}

const user = new AbortController();
const page = new AbortController();
const signal = AbortSignal.any([user.signal, page.signal]);

packBag(['우산', '충전기', '물병', '지도'], signal)
  .then((text) => console.log(text))
  .catch((err) => console.log('멈췄어요:', err.message));

setTimeout(() => user.abort(new Error('사용자가 취소했어요')), 150);
setTimeout(() => page.abort(new Error('페이지를 떠났어요')), 300);
setTimeout(() => console.log('남은 까닭:', signal.reason.message), 400);`,
    see: ['abort-controller', 'abort-signal-timeout', 'fetch-error', 'async-error', 'promise-race'],
    kw: '취소 신호 합치기 여러 신호 signal 묶기 AbortSignal 취소 까닭 이유 reason throwIfAborted 취소 확인 AbortError 어보트시그널',
    mdn: 'Web/API/AbortSignal/any_static',
  },
  {
    id: 'readable-stream', name: 'ReadableStream', ko: '조금씩 읽는 스트림', cat: 'async', lv: 3, kind: 'class', tok: ['ReadableStream', 'getReader', 'enqueue', 'tee'],
    easy: '자료를 한꺼번에 주지 않고 조각으로 나눠 차례로 내보내는 통로예요. 이런 통로를 스트림이라고 하고, 받는 쪽은 조각이 올 때마다 하나씩 읽어요.',
    pro: 'new ReadableStream({ start, pull, cancel }) 로 만들어요. start 는 만들 때 한 번 불려요. pull 은 쌓아 둔 조각이 모자랄 때마다 불려서, 읽는 쪽이 가져가는 만큼만 만들어요. 안에서 controller.enqueue(조각) 로 내보내고 close() 로 끝내요. 읽을 때는 getReader() 로 리더를 얻어 read() 를 되풀이하고, 리더가 있는 동안 스트림은 잠겨요(locked). for await...of 로 도는 것은 사파리가 27(2026년)부터라, 그전 판까지 생각하면 getReader() 가 안전해요.',
    tips: [
      '한 번 읽은 조각은 다시 읽을 수 없어요. 두 곳에서 읽으려면 tee() 로 둘로 나눠요.',
      '다 읽지 않고 그만둘 때는 reader.cancel() 을 불러요. 그래야 만드는 쪽의 cancel 이 불려 멈춰요.',
      '바이트(Uint8Array) 조각이 나오는 스트림은 new Response(스트림).text() 로 한 번에 모아 읽을 수 있어요.',
    ],
    sig: 'new ReadableStream(source)', params: [['source', '{ start, pull, cancel } 처럼 조각을 만드는 함수를 담은 객체']], ret: 'ReadableStream 객체',
    html: '',
    code: `const skies = ['서울 맑음', '부산 흐림', '제주 비'];

const stream = new ReadableStream({
  async pull(controller) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const sky = skies.shift();
    if (sky) controller.enqueue(sky);
    else controller.close();
  },
});

async function show() {
  const reader = stream.getReader();
  console.log('잠겼나요?', stream.locked);
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    console.log('받았어요:', value);
  }
  console.log('다 읽었어요');
}
show();`,
    see: ['fetch-stream-read', 'writable-stream', 'transform-stream', 'text-decoder-stream', 'async-iteration', 'compression-stream'],
    kw: '스트림 읽기 스트림 리더블 청크 조각 enqueue controller 배압 backpressure 흘려보내기 tee 리더',
    mdn: 'Web/API/ReadableStream',
  },
  {
    id: 'writable-stream', name: 'WritableStream', ko: '조금씩 써 넣는 스트림', cat: 'async', lv: 3, kind: 'class', since: 2022, tok: ['WritableStream', 'getWriter'],
    easy: '조각을 하나씩 받아 어딘가에 써 넣는 통로예요. 받은 조각으로 무엇을 할지는 만들 때 넘기는 write 함수가 정해요.',
    pro: 'new WritableStream({ start, write, close, abort }) 로 만들어요. write(조각) 이 프로미스를 돌려주면 그것이 끝나야 다음 조각을 넘겨서, 조각이 넣은 차례대로 하나씩 처리돼요. 쓰는 쪽은 getWriter() 로 라이터를 얻어 write() 와 close() 를 불러요. 받는 쪽이 밀리면 writer.ready 가 풀릴 때까지 기다려요. 읽는 스트림의 pipeTo(쓰는 스트림) 으로 이으면 읽고 쓰기를 알아서 해 줘요.',
    tips: [
      'write() 를 기다리지 않고 잇달아 불러도 조각은 넣은 차례대로 써져요.',
      '다 쓴 뒤 close() 를 불러야 받는 쪽의 close 가 불려요. 잊으면 끝난 줄 몰라요.',
      '라이터가 있는 동안 스트림은 잠겨요. 다른 곳에서 쓰려면 releaseLock() 으로 풀어요.',
    ],
    sig: 'new WritableStream(sink)', params: [['sink', '{ write, close, abort } 처럼 받은 조각을 다룰 함수를 담은 객체']], ret: 'WritableStream 객체',
    html: '<ul id="list"></ul>',
    code: `const list = document.querySelector('#list');

const toList = new WritableStream({
  async write(text) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const li = document.createElement('li');
    li.textContent = text;
    list.append(li);
    console.log('썼어요:', text);
  },
  close() {
    console.log('다 썼어요:', list.children.length + '줄');
  },
});

const writer = toList.getWriter();
writer.write('서울 맑음');
writer.write('부산 흐림');
writer.write('제주 비');
writer.close().then(() => console.log('close() 가 끝났어요'));
console.log('write() 를 세 번 불렀어요');`,
    see: ['readable-stream', 'transform-stream', 'fetch-stream-read', 'promise-then', 'append'],
    kw: '스트림 쓰기 쓰기 스트림 라이터 writer sink 싱크 청크 조각 pipeTo 저장 내보내기 desiredSize',
    mdn: 'Web/API/WritableStream',
  },
  {
    id: 'transform-stream', name: 'TransformStream · pipeThrough()', ko: '흐르며 바꾸는 스트림', cat: 'async', lv: 3, kind: 'class', since: 2022, tok: ['TransformStream', 'pipeThrough', 'pipeTo'],
    easy: '흘러 들어온 조각을 바꿔서 내보내는 통로예요. 읽는 스트림에 pipeThrough 로 끼우면 조각이 지나가면서 바뀌어요.',
    pro: '쓰는 쪽(writable)과 읽는 쪽(readable)이 한 쌍인 스트림이에요. new TransformStream({ transform(조각, controller) { … } }) 로 만들어요. 바꾼 조각은 controller.enqueue() 로 내보내요. 조각을 걸러 버리거나 여럿으로 나눠 내보내도 되고, 끝에 남은 것은 flush(controller) 에서 내보내요. readable.pipeThrough(변환) 은 변환의 readable 을 돌려줘서 줄줄이 이을 수 있어요. pipeTo(쓰는 스트림) 은 끝까지 흘려보내면 이행하는 프로미스를 돌려줘요.',
    tips: [
      'pipeThrough 를 이어 붙이면 여러 단계를 차례로 거쳐요. 압축을 풀고 글자로 바꾸는 식이에요.',
      'pipeTo(쓰는 스트림, { signal }) 처럼 signal 을 주면 흐르는 중에 끊을 수 있어요.',
      '파이프로 이은 스트림은 잠겨서, 따로 getReader() 를 부르면 TypeError 가 나요.',
    ],
    sig: 'readable.pipeThrough(transform) · readable.pipeTo(writable)', params: [['transform', '{ writable, readable } 한 쌍. TransformStream 이 이 꼴이에요'], ['writable', '끝에서 조각을 받을 WritableStream']], ret: 'pipeThrough 는 바뀐 조각이 나오는 ReadableStream, pipeTo 는 다 흘려보내면 이행하는 프로미스',
    html: '',
    code: `const temps = new ReadableStream({
  start(controller) {
    for (const temp of [18, -3, 21]) controller.enqueue(temp);
    controller.close();
  },
});

const toText = new TransformStream({
  transform(temp, controller) {
    const word = temp < 0 ? '영하' : '영상';
    controller.enqueue(\`\${word} \${Math.abs(temp)}도\`);
  },
  flush(controller) {
    controller.enqueue('예보 끝');
  },
});

const print = new WritableStream({
  write(text) { console.log(text); },
});

temps.pipeThrough(toText)
  .pipeTo(print)
  .then(() => console.log('pipeTo 가 끝났어요'));`,
    see: ['readable-stream', 'writable-stream', 'text-decoder-stream', 'compression-stream', 'fetch-stream-read'],
    kw: '변환 스트림 트랜스폼 파이프 파이프라인 pipe 흘려보내기 조각 바꾸기 청크 변환 flush',
    mdn: 'Web/API/TransformStream',
  },
  {
    id: 'text-decoder-stream', name: 'TextDecoderStream · TextEncoderStream', ko: '흐르며 글자와 바이트 바꾸기', cat: 'async', lv: 3, kind: 'class', since: 2022,
    easy: '바이트 조각으로 흘러오는 자료를 글자로 바꿔 주는 변환 스트림이에요. 반대로 TextEncoderStream 은 글자 조각을 UTF-8 바이트로 바꿔요.',
    pro: "response.body.pipeThrough(new TextDecoderStream()) 처럼 끼우면 Uint8Array 조각이 문자열 조각으로 나와요. 한글처럼 여러 바이트로 된 글자가 두 조각에 걸쳐 잘려 와도, 다음 조각을 기다렸다 이어 붙여서 깨지지 않아요. 글자가 덜 찬 조각에서는 빈 글자를 내보내지 않고 넘어가요. new TextDecoderStream('euc-kr') 처럼 다른 인코딩도 읽고 기본은 utf-8 이에요. TextEncoderStream 은 UTF-8 로만 바꿔요.",
    tips: [
      '조각마다 TextDecoder 의 decode() 를 따로 부르면 잘린 한글이 깨져요. 이 스트림이 그 일을 맡아 줘요.',
      "글자 조각은 줄 단위가 아니에요. 줄마다 다루려면 '\\n' 으로 나누고 남은 끝은 다음 조각에 붙여요.",
      '응답 전체를 한 번에 글자로 받을 거라면 response.text() 가 더 간단해요.',
    ],
    sig: 'new TextDecoderStream(label, options)', params: [['label', "읽을 인코딩 이름. 안 주면 'utf-8'"], ['options', '{ fatal, ignoreBOM } 설정. 안 줘도 돼요']], ret: '바이트 조각을 넣으면 문자열 조각이 나오는 변환 스트림',
    html: '',
    code: `const bytes = new TextEncoder().encode('제주 비');
// '제' 의 3바이트가 두 조각에 걸치게 잘라요
const parts = [bytes.slice(0, 2), bytes.slice(2, 5), bytes.slice(5)];
console.log(parts.map((part) => new TextDecoder().decode(part)));

const source = new ReadableStream({
  start(controller) {
    for (const part of parts) controller.enqueue(part);
    controller.close();
  },
});

async function show() {
  const reader = source.pipeThrough(new TextDecoderStream()).getReader();
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    console.log('글자 조각:', value);
  }
}
show();`,
    see: ['text-encoder', 'transform-stream', 'fetch-stream-read', 'readable-stream', 'string-split'],
    kw: '디코딩 인코딩 스트림 UTF-8 utf8 한글 깨짐 바이트 글자 변환 텍스트 스트림 Uint8Array 청크',
    mdn: 'Web/API/TextDecoderStream',
  },
  {
    id: 'fetch-retry', name: 'fetch 다시 시도', ko: '실패하면 다시 요청', cat: 'async', lv: 3, kind: 'idea',
    easy: '요청이 실패하면 조금 기다렸다가 다시 보내요. 기다리는 시간을 0.5초, 1초, 2초처럼 늘려 가면 서버가 숨 돌릴 틈이 생겨요.',
    pro: '네트워크 오류나 429, 503 처럼 조금 뒤에 나아질 수 있는 실패만 다시 하고, 400 이나 404 는 바로 포기해요. 기다리는 시간을 두 배씩 늘리는 것을 지수 백오프라고 해요. 무작위 시간(지터)을 조금 더하면 여러 사용자가 한꺼번에 다시 보내는 일을 막아요. 횟수에는 끝을 두고, 서버가 Retry-After 헤더를 보내면 그 시간을 따라요. 사용자가 취소한 AbortError 는 다시 하지 않아요.',
    tips: [
      'POST 를 다시 보내면 주문 같은 일이 두 번 처리될 수 있어요. 두 번 보내도 괜찮은 요청에만 써요.',
      '다시 시도하는 동안 화면에 알려 줘요. 말없이 오래 기다리게 하지 않아요.',
      '끝까지 실패하면 오류를 던져서 부른 쪽이 알게 해요. 조용히 빈 값을 돌려주지 않아요.',
    ],
    code: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function retry(send, tries = 3) {
  for (let i = 1; ; i++) {
    let why;
    try {
      const response = await send();
      if (response.status !== 429 && response.status < 500) return response;
      why = response.status;
    } catch (err) {
      if (err.name === 'AbortError') throw err;
      why = err.name;
    }
    if (i === tries) throw new Error(\`\${i}번 모두 실패: \${why}\`);
    const delay = 500 * 2 ** (i - 1);
    console.log(\`\${i}번째 실패(\${why}), \${delay}ms 쉬고 다시 보내요\`);
    await wait(delay + Math.random() * 100);
  }
}

// 처음 두 번은 503 으로 답하는 서버를 흉내 내요. 실제로는 () => fetch(주소)
const statuses = [503, 503, 200];
const send = async () => new Response('제주 비', { status: statuses.shift() });

retry(send).then(async (response) => console.log(await response.text()));`,
    see: ['fetch-error', 'sleep', 'abort-controller', 'concurrency-limit', 'polling', 'try-catch'],
    kw: '재시도 retry 리트라이 다시 시도 백오프 exponential backoff 지수 백오프 지터 jitter 429 503 Retry-After 네트워크 오류 자동 재요청',
  },
  {
    id: 'concurrency-limit', name: '동시 요청 수 제한', ko: '몇 개씩만 함께 보내기', cat: 'async', lv: 3, kind: 'idea',
    easy: '보낼 요청이 아주 많을 때 한꺼번에 다 보내지 않고, 정한 수만큼만 동시에 보내요. 하나가 끝나면 다음 것을 보내서 서버도 브라우저도 버거워하지 않아요.',
    pro: 'Promise.all 에 요청 수백 개를 넣으면 모두 그 자리에서 시작돼요. 브라우저는 HTTP/1.1 에서 한 서버에 연결을 여섯 개쯤만 열어서 나머지는 줄을 서요. 서버는 한꺼번에 몰린 요청을 429 로 막기도 해요. 일꾼 함수를 정한 수만큼 띄우고, 일꾼마다 함께 쓰는 목록에서 일을 하나씩 꺼내 끝나면 또 꺼내게 해요. 그러면 동시에 도는 일이 그 수를 넘지 않아요. 결과는 인덱스로 넣은 차례에 담아요.',
    tips: [
      '프로미스를 미리 만들어 두면 이미 시작된 것이에요. 할 일은 함수로 담아 두고 차례가 오면 불러요.',
      '하나가 실패해도 나머지를 계속하려면 일꾼 안에서 try 로 잡아 결과에 적어요.',
      '알맞은 수는 서버마다 달라요. 서버가 정한 한도가 있으면 그것을 따라요.',
    ],
    code: `const ms = { 서울: 300, 부산: 100, 제주: 250, 강릉: 150, 전주: 50 };
let running = 0;

async function getWeather(city) {
  running += 1;
  console.log(\`\${city} 시작, 동시에 \${running}개\`);
  await new Promise((resolve) => setTimeout(resolve, ms[city]));
  running -= 1;
  console.log(\`\${city} 끝\`);
  return \`\${city} 맑음\`;
}

async function mapLimit(items, max, task) {
  const results = [];
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next;
      next += 1;
      results[i] = await task(items[i]);
    }
  }
  await Promise.all(Array.from({ length: max }, () => worker()));
  return results;
}

mapLimit(Object.keys(ms), 2, getWeather).then((list) => console.log(list));`,
    see: ['promise-all', 'async-in-loops', 'fetch-retry', 'promise-all-settled', 'throttle'],
    kw: '동시성 제한 concurrency limit 병렬 제한 동시 요청 수 큐 대기열 풀 pool 한 번에 몇 개 요청이 많을 때 429 Too Many Requests',
  },
  {
    id: 'polling', name: '폴링', ko: '주기적으로 다시 묻기', cat: 'async', lv: 3, kind: 'idea',
    easy: '정한 간격마다 서버에 다시 물어서 바뀐 것이 있는지 확인해요. 원하는 결과가 나오거나 정한 횟수를 넘기면 멈춰요.',
    pro: 'setInterval 로 요청하면 응답이 간격보다 늦을 때 요청이 겹쳐 쌓여요. 그래서 한 번 묻고 답을 받은 뒤에 다음 차례를 기다리는 꼴로 써요. 멈추는 조건과 최대 횟수나 시간을 꼭 두고, 밖에서 멈출 수 있게 AbortSignal 을 받으면 좋아요. 실패하면 간격을 늘리고, 탭이 가려진 동안은 쉬어요. 1초보다 자주 물어야 하면 서버가 먼저 알려 주는 EventSource 나 WebSocket 이 더 알맞아요.',
    tips: [
      '멈출 조건이 없으면 페이지를 닫을 때까지 요청이 계속 가요.',
      'document.hidden 이 true 인 동안 건너뛰면 서버와 배터리를 아껴요.',
      '그 화면을 떠나거나 지울 때 폴링도 함께 멈춰요.',
    ],
    code: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// 세 번째로 물을 때 예약이 끝나는 서버를 흉내 내요
let asked = 0;
async function checkBooking() {
  asked += 1;
  const state = asked < 3 ? '확인 중' : '예약 완료';
  const response = await fetch(\`data:application/json,{"state":"\${state}"}\`);
  return response.json();
}

async function poll(every, max) {
  for (let i = 1; i <= max; i++) {
    const { state } = await checkBooking();
    console.log(\`\${i}번째 확인: \${state}\`);
    if (state === '예약 완료') return state;
    await wait(every);
  }
  throw new Error(\`\${max}번 물어도 끝나지 않았어요\`);
}

poll(1000, 5)
  .then((state) => console.log('멈춰요:', state))
  .catch((err) => console.log(err.message));`,
    see: ['set-interval', 'set-timeout', 'event-source', 'websocket', 'abort-controller', 'event-visibility'],
    kw: '폴링 polling 주기적 요청 상태 확인 반복 요청 롱 폴링 long polling 갱신 몇 초마다 다시 확인',
  },
  {
    id: 'async-in-loops', name: '반복문 속 await', ko: '반복 안에서 기다리기', cat: 'async', lv: 2, kind: 'idea', tok: [],
    easy: 'for...of 안에서 await 하면 하나씩 차례로 기다려요. forEach 에 async 함수를 넣으면 기다려 주지 않고, 한꺼번에 기다리려면 Promise.all 을 써요.',
    pro: 'for...of, for, while 안의 await 는 앞의 일이 끝나야 다음 일을 시작해서, 걸린 시간이 모두 더해져요. forEach 는 콜백이 돌려준 프로미스를 버리고 바로 다음 줄로 가요. 그래서 끝나기를 기다릴 수도, 안에서 난 거부를 바깥 try 로 잡을 수도 없어요. 서로 기다릴 필요가 없으면 map 으로 프로미스 배열을 만들고 Promise.all 로 한꺼번에 기다려요. 결과는 끝난 차례가 아니라 넣은 차례로 와요.',
    tips: [
      'filter 에 async 함수를 넘기면 프로미스는 늘 참으로 쳐져서 하나도 걸러지지 않아요.',
      'map(async …) 만 쓰면 프로미스 배열이 나와요. 꼭 Promise.all 로 감싸 기다려요.',
      '수백 개를 한꺼번에 보내면 서버가 버거워해요. 그때는 몇 개씩만 함께 보내요.',
    ],
    code: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const trips = [['서울', 300], ['부산', 100], ['제주', 200]];
async function getSky(city, ms) {
  await wait(ms);
  console.log(\`\${city} 도착\`);
  return \`\${city} 맑음\`;
}

async function main() {
  console.log('for...of: 하나씩 차례로');
  for (const [city, ms] of trips) await getSky(city, ms);

  console.log('forEach: 기다리지 않아요');
  trips.forEach(async ([city, ms]) => {
    await getSky(city, ms);
  });
  console.log('forEach 다음 줄');
  // forEach 로 시작한 일이 다 끝나도록 따로 기다려 둬요
  await wait(400);

  console.log('Promise.all: 한꺼번에');
  const skies = await Promise.all(trips.map(([city, ms]) => getSky(city, ms)));
  console.log(skies);
}
main();`,
    see: ['await', 'for-of', 'array-for-each', 'promise-all', 'array-map', 'concurrency-limit'],
    kw: '반복문 await 루프 비동기 반복 forEach async 기다리지 않음 순차 병렬 차례대로 한꺼번에 for await 비동기 루프 map async',
  },
] satisfies JsEntry[]

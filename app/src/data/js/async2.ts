// 비동기 · 오류 · 콘솔 (둘째 파일): 프로미스 만들기, 기다린 일의 오류, 시간 제한, 콘솔 도구를 다뤄요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'promise-resolve', name: 'Promise.resolve() · reject()', ko: '바로 끝난 프로미스', cat: 'async', lv: 2, kind: 'method', async: true, tok: [],
    easy: '이미 끝난 프로미스를 바로 만들어요. Promise.resolve(값) 은 그 값으로 이행된 프로미스를, Promise.reject(까닭) 은 거부된 프로미스를 돌려줘요.',
    pro: 'Promise.resolve() 에 프로미스를 넣으면 새로 감싸지 않고 그 프로미스를 그대로 돌려줘요. then 메서드를 가진 객체(thenable)를 넣으면 그 then 을 불러 결과를 따라가요. Promise.reject() 는 넣은 값을 풀지 않고 그대로 거부 까닭으로 삼아요. 이미 끝난 프로미스라도 then 콜백은 지금 코드가 다 끝난 뒤에 불려요. 값이 바로 있을 때와 나중에 올 때를 같은 꼴로 다루고 싶을 때 써요.',
    tips: [
      '거부된 프로미스에 catch 를 달지 않으면 처리하지 않은 거부로 콘솔에 오류가 떠요.',
      'async 함수 안에서는 따로 부르지 않아도 돼요. return 은 resolve 와, throw 는 reject 와 같은 일을 해요.',
      'new Promise 안에서 받는 resolve 와는 다른 함수예요. 그쪽은 만들고 있는 그 프로미스를 끝내요.',
    ],
    sig: 'Promise.resolve(value) · Promise.reject(reason)', params: [['value', '이행 값. 프로미스나 thenable 이면 그 결과를 따라가요'], ['reason', '거부 까닭. 보통 Error 객체를 넣어요']], ret: '이행되었거나 거부된 프로미스',
    code: `const sunny = Promise.resolve('맑음');
sunny.then((sky) => console.log('then:', sky));
console.log('동기 코드가 먼저 돌아요');
console.log(Promise.resolve(sunny) === sunny);

Promise.reject(new Error('예보를 못 받았어요'))
  .catch((err) => console.log('catch:', err.message));

const cache = { 제주: 18 };
function getTemp(city) {
  if (city in cache) return Promise.resolve(cache[city]);
  return new Promise((resolve) => setTimeout(() => resolve(21), 1000));
}
getTemp('부산').then((temp) => console.log('부산', temp));
getTemp('제주').then((temp) => console.log('제주', temp));`,
    see: ['promise', 'promise-then', 'promise-with-resolvers', 'async-function', 'microtask', 'promise-try'],
    kw: '프로미스 만들기 이행된 프로미스 거부된 프로미스 resolve reject thenable 감싸기 즉시 프로미스',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Promise/resolve',
  },
  {
    id: 'promise-with-resolvers', name: 'Promise.withResolvers()', ko: '바깥에서 끝내는 프로미스', cat: 'async', lv: 3, kind: 'method', since: 2024,
    easy: '프로미스와 그것을 끝내는 resolve, reject 를 한 번에 만들어 줘요. 프로미스를 만든 곳 바깥에서 나중에 끝낼 때 편해요.',
    pro: '{ promise, resolve, reject } 객체를 돌려줘요. new Promise 의 실행 함수 안에서 resolve 를 바깥 변수로 꺼내 두던 코드를 줄여 줘요. 이벤트나 단추 누르기처럼 끝나는 때가 바깥에서 정해지는 일을 프로미스로 바꿀 때 알맞아요. resolve 와 reject 는 처음 한 번만 먹고, 그 뒤에 부른 것은 무시돼요. 두 함수는 따로 꺼내 넘겨도 되는 보통 함수예요.',
    tips: [
      '오래된 브라우저에는 없어요. 그때는 new Promise 안에서 resolve 를 바깥 변수에 담아 같은 일을 해요.',
      '끝내는 쪽을 잊으면 await 가 영영 기다려요. 시간 제한이나 취소도 함께 생각해요.',
    ],
    sig: 'Promise.withResolvers()', ret: '{ promise, resolve, reject } 객체',
    code: `function once(target, type) {
  const { promise, resolve } = Promise.withResolvers();
  target.addEventListener(type, resolve, { once: true });
  return promise;
}

const radio = new EventTarget();
once(radio, 'forecast').then((event) => {
  console.log('예보가 왔어요:', event.type);
});
console.log('예보를 기다려요');
setTimeout(() => radio.dispatchEvent(new Event('forecast')), 1000);

const { promise, resolve, reject } = Promise.withResolvers();
promise.catch((err) => console.log('거부:', err.message));
reject(new Error('예보가 끊겼어요'));
resolve('맑음');`,
    see: ['promise', 'promise-resolve', 'await', 'custom-event', 'abort-signal-timeout'],
    kw: '프로미스 바깥에서 resolve deferred 디퍼드 나중에 끝내기 이벤트를 프로미스로 withResolvers',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Promise/withResolvers',
  },
  {
    id: 'promise-any', name: 'Promise.any()', ko: '먼저 성공한 것 받기', cat: 'async', lv: 3, kind: 'method', async: true, since: 2020,
    easy: '프로미스 여럿 가운데 가장 먼저 성공한 것의 결과를 받아요. 실패한 것은 건너뛰고, 모두 실패해야만 실패로 끝나요.',
    pro: '거부는 모아 두기만 하고, 처음 이행한 값으로 바로 이행해요. 모두 거부되면 AggregateError 로 거부되는데, 그 errors 배열에는 끝난 차례가 아니라 넣은 차례대로 까닭이 담겨요. 빈 배열을 주면 바로 거부돼요. 이긴 뒤에도 나머지 일은 멈추지 않으니, 끊으려면 AbortController 로 취소해요. 같은 자료를 여러 곳에 물어 가장 빨리 성공한 답을 쓸 때 알맞아요.',
    tips: [
      'AggregateError 의 message 는 브라우저마다 달라요. 까닭은 err.errors 에서 하나씩 꺼내 봐요.',
      '하나가 일찍 실패해도 계속 기다려요. 먼저 끝난 것이 실패면 바로 실패하는 race 와 다른 점이에요.',
      '진 요청까지 끊으려면 모두에게 같은 signal 을 주고, 이긴 뒤에 abort() 를 불러요.',
    ],
    sig: 'Promise.any(promises)', params: [['promises', '프로미스를 담은 배열 (이터러블이면 돼요)']], ret: '가장 먼저 이행한 값을 주는 프로미스. 모두 거부되면 AggregateError',
    code: `function ask(server, ms, ok) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (ok) resolve(\`\${server} 서버: 제주 맑음\`);
      else reject(new Error(\`\${server} 서버 응답 없음\`));
    }, ms);
  });
}

const all = [ask('A', 300, true), ask('B', 100, false), ask('C', 200, true)];
Promise.any(all).then((text) => console.log('먼저 성공:', text));

Promise.any([ask('A', 300, false), ask('B', 100, false)]).catch((err) => {
  console.log(err.name, err.errors.length);
  console.log(err.errors.map((e) => e.message));
});

Promise.any([]).catch((err) => console.log('빈 배열:', err.name));`,
    see: ['promise-race', 'promise-all', 'promise-all-settled', 'aggregate-error', 'abort-controller'],
    kw: '가장 빠른 성공 먼저 성공한 것 하나만 성공 첫 성공 AggregateError 여러 서버 대체 서버 프로미스애니',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Promise/any',
  },
  {
    id: 'async-error', name: 'async 오류 처리', ko: '기다린 일의 오류 잡기', cat: 'async', lv: 2, kind: 'idea',
    easy: 'await 로 기다린 일이 실패하면 그 줄에서 오류가 던져져요. 그래서 보통 코드처럼 try 와 catch 로 감싸 잡을 수 있어요.',
    pro: '거부된 프로미스를 await 하면 거부 까닭이 그 자리에서 던져져요. try 안에서 await 한 것만 잡히고, await 하지 않은 프로미스의 거부는 그냥 지나가요. try 안에서 프로미스를 돌려줄 때도 return await 로 써야 catch 가 잡아요. async 함수 밖으로 나간 오류는 그 함수가 돌려준 프로미스의 거부가 되니, 부른 쪽에서 await 나 .catch() 로 받아요. 끝까지 아무도 받지 않으면 unhandledrejection 이 일어나요.',
    tips: [
      '불러오는 중 표시를 끄는 일은 finally 에 두어요. 성공해도 실패해도 꺼져요.',
      'try 안에서는 return await 로 돌려줘요. await 가 없으면 거부가 catch 를 지나쳐요.',
      '실패해도 대신할 값이 있으면 await p.catch(() => 대신할 값) 처럼 그 줄에서 바로 받아요.',
    ],
    code: `async function getSky(city) {
  await new Promise((resolve) => setTimeout(resolve, 500));
  if (city === '강릉') throw new Error(\`\${city} 날씨를 못 받았어요\`);
  return \`\${city} 맑음\`;
}

async function show(city) {
  try {
    console.log(await getSky(city));
  } catch (err) {
    console.log('잡았어요:', err.message);
  } finally {
    console.log(city, '확인 끝');
  }
}

async function main() {
  await show('제주');
  await show('강릉');
  console.log(await getSky('강릉').catch(() => '날씨 정보 없음'));
}
main();`,
    see: ['try-catch', 'await', 'async-function', 'promise-then', 'fetch-error', 'global-error'],
    kw: '비동기 오류 처리 async await 에러 처리 try catch 거부 잡기 rejection return await finally',
    mdn: 'Web/JavaScript/Reference/Operators/await#거부된_프로미스_처리하기',
  },
  {
    id: 'sleep', name: 'sleep()', ko: '잠깐 기다리는 함수', cat: 'async', lv: 2, kind: 'idea',
    easy: 'JS 에는 잠깐 멈추는 sleep 이 따로 없어요. setTimeout 을 프로미스로 감싼 함수를 만들어 두면 await sleep(1000) 으로 1초를 기다릴 수 있어요.',
    pro: 'const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms)); 한 줄이면 돼요. 쉬는 것은 await 한 그 async 함수뿐이고, 페이지의 다른 코드와 화면은 그대로 돌아가요. 반복문 안에서 await sleep() 을 쓰면 간격을 두고 차례로 일할 수 있어요. 시간은 최소한의 기다림이라 더 늦어질 수 있어요. 도중에 그만두게 하려면 AbortSignal 을 받아 clearTimeout 하고 거부하게 만들어요.',
    tips: [
      'await 를 빼면 기다리지 않고 바로 다음 줄로 가요.',
      '시간이 지날 때까지 while 로 도는 방식은 페이지 전체를 멈춰요. 꼭 프로미스로 기다려요.',
      'setTimeout 으로 만든 것이라, 탭이 뒤에 가려져 있으면 더 늦게 깨어날 수 있어요.',
    ],
    code: `const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function countdown() {
  for (const n of [3, 2, 1]) {
    console.log(n);
    await sleep(1000);
  }
  console.log('출발!');
}

countdown();
console.log('기다리는 동안에도 이 줄은 바로 돌아요');`,
    see: ['set-timeout', 'await', 'async-function', 'promise', 'abort-signal-timeout', 'make-wait-for'],
    kw: '슬립 wait delay 딜레이 잠깐 멈추기 기다리기 대기 지연 몇 초 뒤 쉬기 pause',
    mdn: 'Web/JavaScript/Guide/Using_promises#오래된_콜백_api를_사용하여_promise만들기',
  },
  {
    id: 'queue-microtask', name: 'queueMicrotask()', ko: '마이크로태스크 넣기', cat: 'async', lv: 3, kind: 'func',
    easy: '함수를 마이크로태스크 줄에 넣어요. 지금 돌고 있는 코드가 끝나자마자, 타이머보다 먼저 불려요.',
    pro: 'Promise.resolve().then(fn) 과 같은 때에 fn 을 부르지만 프로미스를 만들지 않아요. 안에서 난 오류는 프로미스 거부가 아니라 잡히지 않은 오류로 나와서 window 의 error 이벤트로 가요. 한 차례 안에서 여러 번 바뀐 것을 모아 한 번에 처리할 때 써요. 함수가 아닌 값을 넘기면 TypeError 예요. 마이크로태스크 줄이 다 비어야 화면을 그리니 무거운 일은 넣지 않아요.',
    tips: [
      '여러 번 불려도 한 번만 처리하려면, 넣었는지 표시해 두고 처음 한 번만 넣어요.',
      '화면이 그려진 뒤에 할 일에는 맞지 않아요. 그때는 requestAnimationFrame 안에서 setTimeout 을 걸어요.',
      '넘긴 함수는 값을 받지 않아요. 필요한 값은 화살표 함수로 감싸서 넘겨요.',
    ],
    sig: 'queueMicrotask(callback)', params: [['callback', '마이크로태스크로 부를 함수. 값을 받지 않아요']], ret: '없음 (undefined)',
    code: `const changes = [];
let queued = false;

function record(city) {
  changes.push(city);
  if (queued) return;
  queued = true;
  queueMicrotask(() => {
    console.log('한 번에 저장:', changes.join(', '));
    changes.length = 0;
    queued = false;
  });
}

setTimeout(() => console.log('타이머'), 0);
record('서울');
record('부산');
record('제주');
console.log('동기 코드 끝');`,
    see: ['microtask', 'event-loop', 'promise-then', 'set-timeout', 'global-error', 'vs-micro-macro'],
    kw: '마이크로태스크 큐 작업 예약 모아서 처리 한 번에 처리 배치 batch 다음 차례 큐마이크로태스크',
    mdn: 'Web/API/Window/queueMicrotask',
  },
  {
    id: 'fetch-error', name: 'fetch 오류 다루기', ko: '요청 실패 알아채기', cat: 'async', lv: 2, kind: 'idea', tok: ['ok'],
    easy: 'fetch 는 서버가 404 나 500 같은 오류 응답을 보내도 실패로 치지 않아요. response.ok 를 보고 직접 오류를 던져야 catch 로 잡을 수 있어요.',
    pro: '응답이 오기만 하면 상태가 404 여도 이행하니, response.ok(상태가 200~299)나 status 를 보고 나눠요. fetch 가 거부되는 것은 네트워크가 끊기거나, CORS 로 막히거나, 주소가 잘못돼 요청을 못 했을 때이고 이때는 TypeError 예요. 본문이 JSON 이 아니면 json() 이 SyntaxError 로 거부돼요. 취소하면 AbortError, AbortSignal.timeout() 의 시간이 지나면 TimeoutError 예요. 사파리는 이때도 AbortError 라서, 시간 때문인지는 signal.reason.name 으로 봐요.',
    tips: [
      '오류 응답의 본문에도 까닭이 적혀 있곤 해요. 던지기 전에 text() 로 읽어 두면 원인을 찾기 쉬워요.',
      '응답이 너무 늦을 때를 위해 signal: AbortSignal.timeout(5000) 처럼 시간 제한도 함께 걸어요.',
      '잡은 뒤에는 사용자에게 알리고 다시 해 볼 길을 남겨요. 빈 화면으로 두지 않아요.',
    ],
    code: `async function show(request) {
  try {
    const response = await request;
    if (!response.ok) throw new Error(\`서버 오류 \${response.status}\`);
    const data = await response.json();
    console.log('성공:', data.city, data.sky);
  } catch (err) {
    const why = err.name === 'SyntaxError' ? 'JSON 이 아니에요' : err.message;
    console.log('실패:', why);
  }
}

async function main() {
  await show(fetch('data:application/json,{"city":"제주","sky":"맑음"}'));
  // 서버가 404 를 보냈다고 치고 응답을 직접 만들어요
  await show(new Response('없는 도시예요', { status: 404 }));
  await show(fetch('data:text/html,<h1>점검 중</h1>'));
}
main();`,
    see: ['fetch', 'response-json', 'async-error', 'abort-signal-timeout', 'try-catch', 'error-types', 'msg-failed-fetch', 'msg-cors'],
    kw: 'fetch 에러 처리 response.ok status 상태 코드 404 500 네트워크 오류 Failed to fetch 요청 실패 HTTP 오류',
    mdn: 'Web/API/Response/ok',
  },
  {
    id: 'abort-signal-timeout', name: 'AbortSignal.timeout()', ko: '시간 제한 걸기', cat: 'async', lv: 3, kind: 'method', since: 2024, tok: ['AbortSignal', 'timeout'],
    easy: '정한 시간이 지나면 저절로 취소되는 신호(signal)를 만들어요. fetch 에 넘기면 응답이 너무 늦을 때 요청을 끊어요.',
    pro: 'AbortSignal.timeout(ms) 은 ms 가 지나면 TimeoutError 를 까닭으로 취소되는 signal 을 돌려줘요. 사용자가 abort() 로 취소하면 까닭이 AbortError 라서 signal.reason.name 으로 둘을 갈라요. 사파리의 fetch 는 어느 쪽이든 AbortError 를 던져서 err.name 만으로는 못 갈라요. AbortSignal.any([a, b]) 는 넣은 signal 가운데 하나라도 취소되면 함께 취소되는 signal 을 만들어요. 취소 단추와 시간 제한을 한 요청에 같이 걸 때 써요. 한 번 취소된 signal 은 되돌릴 수 없어서 요청마다 새로 만들어요.',
    tips: [
      '시간 제한만 걸 때는 AbortController 를 만들 필요가 없어요. signal: AbortSignal.timeout(5000) 이면 돼요.',
      '취소된 까닭은 signal.reason 에 남아요. reason.name 이 TimeoutError 인지 보고 알맞은 말을 보여 줘요.',
      'any() 도 2024년에야 주요 브라우저에 모두 들어왔어요.',
    ],
    sig: 'AbortSignal.timeout(ms) · AbortSignal.any(signals)', params: [['ms', '취소될 때까지 기다릴 밀리초'], ['signals', '함께 묶을 AbortSignal 들의 배열']], ret: '새 AbortSignal',
    code: `const url = 'data:application/json,{"city":"제주","sky":"맑음"}';

async function main() {
  const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
  console.log((await res.json()).sky);

  const quick = AbortSignal.timeout(10);
  // 10ms 가 지나 취소될 때까지 기다린 뒤 요청해 봐요
  await new Promise((resolve) => quick.addEventListener('abort', resolve));
  try {
    await fetch(url, { signal: quick });
  } catch (err) {
    console.log('fetch:', err.name, quick.reason.name);
  }

  const user = new AbortController();
  const both = AbortSignal.any([user.signal, AbortSignal.timeout(5000)]);
  user.abort();
  console.log('any:', both.aborted, both.reason.name);
}
main();`,
    see: ['abort-controller', 'fetch', 'fetch-error', 'promise-race', 'sleep', 'abort-signal-any'],
    kw: '타임아웃 timeout 시간 초과 시간 제한 요청 취소 TimeoutError AbortError signal 어보트시그널',
    mdn: 'Web/API/AbortSignal/timeout_static',
  },
  {
    id: 'console-warn', name: 'console.warn()', ko: '경고 찍기', cat: 'error', lv: 2, kind: 'method',
    easy: '노란 경고로 값을 찍어요. 오류는 아니지만 눈여겨봐야 할 일, 이를테면 값이 없어 기본값으로 대신했을 때 알려요.',
    pro: '콘솔의 수준은 debug, info, log, warn, error 가 있어요. warn 은 경고 수준이라 노란 줄로 찍히고, 개발자 도구에서 수준별로 걸러 볼 수 있어요. 크롬은 debug 를 기본으로 숨겨요. 찍기만 하고 코드를 멈추지 않아요. 반복문에서 같은 경고가 수백 번 찍히지 않게 한 번만 알리는 장치를 두면 좋아요. Node 에서는 error 처럼 표준 오류(stderr)로 나가요.',
    tips: [
      '경고는 개발자에게 하는 말이에요. 사용자에게 알릴 일은 화면에 보여 줘요.',
      '같은 경고가 수백 번 찍히면 진짜 문제를 놓쳐요. Set 에 기록해 두고 한 번만 알려요.',
      '곧 없어질 함수나 옛 설정을 쓰는 곳을 알릴 때도 warn 을 써요.',
    ],
    sig: 'console.warn(...values)', params: [['...values', '찍을 값. 쉼표로 여러 개를 줘도 돼요']], ret: '없음 (undefined)',
    code: `const warned = new Set();
function warnOnce(key, message) {
  if (warned.has(key)) return;
  warned.add(key);
  console.warn(message);
}

const temps = { 서울: 18, 부산: 21 };
function getTemp(city) {
  if (city in temps) return temps[city];
  warnOnce(city, \`\${city} 기온이 없어서 0 으로 대신해요\`);
  return 0;
}

for (const city of ['서울', '강릉', '강릉', '부산']) {
  console.log(city, getTemp(city));
}
console.info('info 와 debug 도 있어요');`,
    see: ['console-error', 'console-log', 'console-assert', 'console-trace', 'set'],
    kw: '경고 warning 노란색 콘솔 경고 로그 수준 log level info debug 한 번만 경고 deprecated',
    mdn: 'Web/API/console/warn_static',
  },
  {
    id: 'console-count', name: 'console.count()', ko: '불린 횟수 세기', cat: 'error', lv: 3, kind: 'method', tok: ['countReset'],
    easy: "같은 이름표로 몇 번 불렸는지 세어서 '이름표: 횟수' 꼴로 찍어요. 함수나 이벤트가 몇 번 불렸는지 알아볼 때 써요.",
    pro: "이름표를 안 주면 'default' 로 세요. 이름표마다 따로 세어서 '서울' 과 '부산' 의 수는 섞이지 않아요. 이름표는 문자열로 바뀌어서 count(1) 과 count('1') 은 같은 것을 세요. console.countReset(이름표) 는 그 이름표의 수를 0 으로 되돌려요. 센 수를 값으로 돌려받을 수는 없으니, 계산에 쓸 횟수는 변수로 세요.",
    tips: [
      '이벤트가 생각보다 많이 일어나는지 볼 때 리스너 안에 하나 넣어 보면 바로 보여요.',
      '이름표에 바뀌는 값을 넣으면 값마다 따로 세어요. 무엇이 몇 번 나왔는지 셀 때도 써요.',
      "다시 0 부터 세려면 console.countReset('이름표') 를 불러요.",
    ],
    sig: 'console.count(label)', params: [['label', "세는 이름표. 안 주면 'default'"]], ret: '없음 (undefined)',
    code: `function search(city) {
  console.count('검색');
  return \`\${city} 날씨\`;
}

search('서울');
search('부산');
search('제주');

const skies = ['맑음', '비', '맑음', '흐림', '맑음'];
for (const sky of skies) {
  console.count(sky);
}
console.count();`,
    see: ['console-log', 'console-time', 'console-group', 'console-assert', 'add-event-listener'],
    kw: '횟수 세기 카운트 몇 번 불렸는지 호출 횟수 countReset 카운터 디버깅 콘솔카운트',
    mdn: 'Web/API/console/count_static',
  },
  {
    id: 'console-assert', name: 'console.assert()', ko: '조건이 틀리면 찍기', cat: 'error', lv: 3, kind: 'method',
    easy: '첫째 값이 거짓일 때만 뒤의 값을 오류 줄로 찍어요. 참이면 조용히 지나가요. 꼭 맞아야 하는 조건을 확인할 때 써요.',
    pro: "조건이 거짓이면 'Assertion failed:' 뒤에 나머지 인수를 붙여 오류 수준으로 찍어요. 조건이 참이면 아무것도 찍지 않아요. 브라우저에서는 실패해도 오류를 던지지 않아서 다음 줄이 그대로 돌아요. 꼭 멈춰야 하는 조건이면 if 와 throw 를 써요. 메시지 인수는 조건과 상관없이 늘 먼저 계산되니, 무거운 계산은 넣지 않아요.",
    tips: [
      '아무것도 찍히지 않았다면 조건이 모두 맞았다는 뜻이에요.',
      '실패해도 코드가 멈추지 않아요. 멈춰야 하면 throw 를 써요.',
      "console.assert(temp > -50, '기온이 이상해요:', temp) 처럼 틀린 값도 같이 찍으면 원인을 찾기 쉬워요.",
    ],
    sig: 'console.assert(condition, ...data)', params: [['condition', '맞아야 하는 조건. 거짓일 때만 찍어요'], ['...data', '거짓일 때 찍을 메시지와 값']], ret: '없음 (undefined)',
    code: `const temps = [18, 21, -80, 23];
for (const temp of temps) {
  console.assert(temp > -50 && temp < 60, '기온이 이상해요:', temp);
}

const budget = 120000;
const costs = [35000, 42000, 28000];
const total = costs.reduce((sum, cost) => sum + cost, 0);
console.assert(total <= budget, '경비를 넘었어요');
console.log('합계', total);

console.assert(total < 100000, '10만 원을 넘었어요:', total);
console.log('assert 가 실패해도 다음 줄은 돌아요');`,
    see: ['console-error', 'console-warn', 'throw', 'if', 'console-count'],
    kw: '단언 어서트 assertion 조건 확인 검사 Assertion failed 가정 확인 디버깅',
    mdn: 'Web/API/console/assert_static',
  },
  {
    id: 'console-trace', name: 'console.trace()', ko: '불려 온 길 찍기', cat: 'error', lv: 3, kind: 'method',
    easy: '지금 이 줄까지 어떤 함수들을 거쳐 왔는지, 곧 호출 스택을 콘솔에 찍어요. 함수가 어디서 불렸는지 찾을 때 써요.',
    pro: '넘긴 값을 log 처럼 찍고, 그 아래에 지금의 호출 스택을 함수 이름과 파일, 줄 번호로 보여 줘요. 가장 안쪽 함수가 맨 위에 와요. 오류가 아니라서 코드는 그대로 이어서 돌아요. 같은 함수가 여러 곳에서 불릴 때 어느 길로 왔는지 가려 줘요. 스택을 값으로 받아 쓰려면 new Error().stack 을 읽어요.',
    tips: [
      '여기 실행 창은 넘긴 값만 보여 줘요. 스택은 개발자 도구의 콘솔에서 봐요.',
      '값이 어디서 바뀌는지 모를 때 setter 나 함수 맨 앞에 넣으면 누가 불렀는지 보여요.',
      '반복문 안에 두면 줄이 너무 많이 쌓여요. 조건을 걸어 필요한 때만 찍어요.',
    ],
    sig: 'console.trace(...data)', params: [['...data', '스택 위에 함께 찍을 값. 안 줘도 돼요']], ret: '없음 (undefined)',
    code: `function saveTrip(city) {
  console.trace('저장:', city);
  return \`\${city} 저장됨\`;
}

function planTrip(city) {
  return saveTrip(city);
}

function quickSave() {
  return saveTrip('제주');
}

console.log(planTrip('부산'));
console.log(quickSave());`,
    see: ['error-stack', 'console-log', 'console-error', 'debugger', 'function'],
    kw: '스택 추적 호출 스택 콜스택 call stack 트레이스 어디서 불렸는지 호출 경로 stack trace',
    mdn: 'Web/API/console/trace_static',
  },
  {
    id: 'console-dir', name: 'console.dir()', ko: '객체 속성 펼쳐 보기', cat: 'error', lv: 3, kind: 'method',
    easy: '값을 객체로 보고 속성 목록을 펼칠 수 있게 찍어요. HTML 요소도 태그 모양이 아니라 속성이 든 객체로 보여 줘서, 쓸 수 있는 속성을 찾을 때 좋아요.',
    pro: '개발자 도구에서 console.log(요소) 는 HTML 트리 꼴로, console.dir(요소) 는 id, className, style 같은 속성 목록으로 보여 줘요. 함수를 dir 로 찍으면 name, length 같은 속성도 볼 수 있어요. 일반 객체는 log 와 거의 같게 보여요. Node 에서는 둘째 인수로 { depth: null } 처럼 펼칠 깊이를 정할 수 있어요.',
    tips: [
      '여기 실행 창은 log 와 같은 꼴로 보여 줘요. 차이는 개발자 도구의 콘솔에서 견줘 봐요.',
      'Node 에서 깊은 객체가 [Object] 로 줄어 찍히면 console.dir(obj, { depth: null }) 로 끝까지 펼쳐요.',
      '요소에 어떤 속성이 있는지 모를 때 console.dir(el) 로 펼쳐 보면 이름을 찾기 쉬워요.',
    ],
    sig: 'console.dir(object, options)', params: [['object', '속성을 펼쳐 볼 값'], ['options', 'Node 같은 터미널에서만 써요. { depth: null } 처럼 깊이를 정해요']], ret: '없음 (undefined)',
    html: '<p id="today" class="weather">오늘은 맑아요</p>',
    code: `const today = document.querySelector('#today');

console.log(today);
console.dir(today);
console.log(today.id, today.className, today.tagName);

const trip = { city: '제주', days: 3, items: ['우산', '모자'] };
console.dir(trip);`,
    see: ['console-log', 'console-table', 'dom-tree', 'query-selector', 'object-keys'],
    kw: '객체 펼치기 속성 보기 속성 목록 요소 속성 depth 깊이 dirxml 콘솔 디버깅',
    mdn: 'Web/API/console/dir_static',
  },
  {
    id: 'error-stack', name: 'error.stack', ko: '오류가 난 길', cat: 'error', lv: 3, kind: 'prop',
    easy: '오류가 만들어진 자리까지 어떤 함수들을 거쳐 왔는지 적힌 문자열이에요. 어느 파일의 몇째 줄에서 났는지 찾을 때 봐요.',
    pro: "표준이 아니라서 꼴이 브라우저마다 달라요. 크롬은 첫 줄에 'Error: 메시지' 를 적고, 아래로 'at 함수 (주소:줄:칸)' 을 적어요. 파이어폭스와 사파리는 '함수@주소:줄:칸' 꼴이고 메시지 줄이 없어요. 스택은 throw 할 때가 아니라 Error 를 만들 때 정해져요. 크롬은 기본으로 열 줄까지만 남기고, Error.stackTraceLimit 로 바꿀 수 있어요. 글자를 잘라 쓰는 코드는 브라우저마다 어긋나니 사람이 읽는 데만 써요.",
    tips: [
      "throw '오류' 처럼 문자열을 던지면 stack 이 없어요. 꼭 Error 를 만들어 던져요.",
      '줄여서(minify) 배포한 코드는 줄 번호가 엉뚱해요. 소스 맵이 있어야 원래 자리를 찾아요.',
      '오류를 서버에 모을 때 message 와 함께 stack 도 보내면 원인을 찾기 쉬워요.',
    ],
    code: `function checkSky(city) {
  if (!city) throw new Error('도시가 비었어요');
}
function planTrip(city) {
  checkSky(city);
}
const made = new Error('미리 만든 오류');
function throwMade() {
  throw made;
}

try {
  planTrip('');
} catch (err) {
  console.log(err.stack.includes('checkSky'), err.stack.includes('planTrip'));
}
try {
  throwMade();
} catch (err) {
  console.log(err.stack.includes('throwMade'));
}`,
    see: ['error-object', 'console-trace', 'throw', 'try-catch', 'global-error', 'debugger', 'error-capture-stack-trace'],
    kw: '스택 트레이스 stack trace 호출 스택 콜스택 오류 위치 몇 번째 줄 소스맵 source map stackTraceLimit',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Error/stack',
  },
  {
    id: 'aggregate-error', name: 'AggregateError', ko: '여러 오류 묶음', cat: 'error', lv: 3, kind: 'class', since: 2020,
    easy: '여러 개의 오류를 하나로 묶어 던지는 오류 객체예요. errors 속성에 묶인 오류들이 배열로 들어 있어요.',
    pro: 'new AggregateError(오류들, 메시지) 로 만들고, 첫째 인수는 배열 같은 이터러블이에요. name 은 AggregateError 이고 Error 를 물려받아요. Promise.any() 에 넣은 프로미스가 모두 거부되면 이 오류로 거부돼요. 직접 쓸 때는 폼의 여러 칸을 한 번에 검사하고 틀린 것을 모두 알릴 때처럼, 하나씩 던지면 첫 오류만 알게 되는 곳에 써요. 셋째 인수로 { cause } 도 줄 수 있어요.',
    tips: [
      'errors 가 첫째, message 가 둘째 인수예요. new Error(message) 와 차례가 달라서 헷갈리기 쉬워요.',
      'catch 에서 err instanceof AggregateError 로 가린 뒤 err.errors 를 돌며 하나씩 알려요.',
      '콘솔에 err 만 찍으면 안의 오류가 안 보일 수 있어요. err.errors 를 따로 찍어 봐요.',
    ],
    sig: 'new AggregateError(errors, message, options)', params: [['errors', '묶을 오류들 (배열 같은 이터러블)'], ['message', '묶음 전체를 설명하는 글. 안 줘도 돼요'], ['options', '{ cause } 처럼 원인을 담는 설정. 안 줘도 돼요']], ret: '새 AggregateError 객체',
    code: `function checkTrip(trip) {
  const problems = [];
  if (!trip.city) problems.push(new Error('도시를 고르세요'));
  if (trip.days < 1) problems.push(new RangeError('날수는 1 이상이에요'));
  if (problems.length) {
    throw new AggregateError(problems, '여행 정보가 틀렸어요');
  }
  return '좋아요';
}

try {
  checkTrip({ city: '', days: 0 });
} catch (err) {
  console.log(String(err));
  console.log(err instanceof AggregateError, err instanceof Error);
  for (const e of err.errors) {
    console.log('-', e.name, e.message);
  }
}
console.log(checkTrip({ city: '제주', days: 3 }));`,
    see: ['promise-any', 'error-object', 'error-types', 'custom-error', 'error-cause'],
    kw: '여러 오류 오류 묶음 에러 모음 errors 배열 다중 오류 유효성 검사 폼 검사 애그리거트',
    mdn: 'Web/JavaScript/Reference/Global_Objects/AggregateError',
  },
  {
    id: 'global-error', name: 'error · unhandledrejection', ko: '놓친 오류 받기', cat: 'error', lv: 3, kind: 'event', tok: ['onerror', 'onunhandledrejection'],
    easy: '아무도 잡지 않은 오류는 window 의 error 이벤트로, catch 가 없는 프로미스 거부는 unhandledrejection 이벤트로 와요. 놓친 오류를 한곳에서 모아 볼 때 써요.',
    pro: "error 이벤트는 ErrorEvent 라서 message, filename, lineno, colno 와 던진 값인 error 를 가져요. unhandledrejection 은 PromiseRejectionEvent 로 reason 과 promise 를 가져요. 두 이벤트 모두 preventDefault() 를 부르면 콘솔에 기본으로 찍히는 오류를 막아요. 다른 출처의 스크립트에서 난 오류는 crossorigin 설정이 없으면 'Script error.' 로만 보여요. 뒤늦게 catch 를 달면 rejectionhandled 가 일어나요.",
    tips: [
      '여기서 오류를 고칠 수는 없어요. 서버로 보내 기록하거나 다시 해 보라고 알리는 데 써요.',
      '그림이나 스크립트 파일을 못 불러온 오류는 window 로 올라오지 않아요. 셋째 인수에 true 를 줘야 받아요.',
      'window.onerror 는 이벤트 객체 대신 (message, source, lineno, colno, error) 를 따로 받아요.',
    ],
    html: `<button id="crash">오류 내기</button>
<button id="reject">거부 내기</button>
<p id="out">단추를 눌러 보세요</p>`,
    code: `const out = document.querySelector('#out');

window.addEventListener('error', (event) => {
  out.textContent = \`error: \${event.error.message}\`;
  console.log('error 이벤트가 받았어요');
});

window.addEventListener('unhandledrejection', (event) => {
  out.textContent = \`unhandledrejection: \${event.reason.message}\`;
  console.log('unhandledrejection 이벤트가 받았어요');
});

document.querySelector('#crash').addEventListener('click', () => {
  throw new Error('지도를 불러오지 못했어요');
});
document.querySelector('#reject').addEventListener('click', () => {
  Promise.reject(new Error('날씨를 받지 못했어요'));
});`,
    see: ['event-error', 'try-catch', 'promise-then', 'error-stack', 'async-error', 'msg-script-error', 'report-error', 'msg-uncaught-promise'],
    kw: '전역 오류 처리 global error handler window.onerror 잡히지 않은 오류 Uncaught 오류 기록 로깅 Script error rejectionhandled',
    mdn: 'Web/API/Window/unhandledrejection_event',
  },
] satisfies JsEntry[]

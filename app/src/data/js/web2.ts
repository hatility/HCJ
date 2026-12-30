// 브라우저 기능 둘째 묶음: 큰 저장소, 창, 기기, 암호, 파일, 소리, 창 사이 메시지
import type { JsEntry } from '../../types'

export default [
  {
    id: 'indexed-db', name: 'indexedDB', ko: '브라우저 안 데이터베이스', cat: 'web', lv: 3, kind: 'api', norun: true, tok: ['indexedDB'],
    easy: '브라우저 안에 작은 데이터베이스를 만들어요. localStorage 보다 훨씬 많이 담고, 객체나 파일도 문자열로 바꾸지 않고 그대로 넣어요.',
    pro: 'indexedDB.open(이름, 버전) 이 돌려주는 요청의 success 이벤트에서 데이터베이스를 받아요. 저장소(object store)와 인덱스는 버전이 오를 때 일어나는 upgradeneeded 에서만 만들어요. 읽고 쓰기는 transaction 안에서 하고, 값은 구조화 복제로 담겨서 Date, Blob, Map 도 들어가요. 모든 일이 비동기라 결과는 이벤트로 와요. 출처마다 따로 있고, 저장 공간이 모자라면 브라우저가 지울 수 있어요.',
    tips: ['요청과 이벤트로 짜는 방식이 번거로워서, 프로미스로 감싼 작은 도우미 함수를 만들어 쓰는 일이 많아요.', '저장소를 더하거나 바꾸려면 open 에 더 큰 버전 숫자를 줘요. 그래야 upgradeneeded 가 일어나요.', '트랜잭션 안에서 fetch 처럼 다른 일을 기다리면 그사이 끝나요. 그 뒤의 요청은 TransactionInactiveError 가 나요.'],
    sig: 'indexedDB.open(name, version)', params: [['name', '데이터베이스 이름'], ['version', '1 이상의 정수. 올리면 upgradeneeded 가 일어나요. 안 줘도 돼요']], ret: 'IDBOpenDBRequest. success 이벤트에서 request.result 로 데이터베이스를 받아요',
    code: `// 이 실행 창은 출처가 없어서 indexedDB 가 막혀요. 직접 만든 페이지에서 돌려요
const request = indexedDB.open('trip', 1);

request.addEventListener('upgradeneeded', () => {
  request.result.createObjectStore('days', { keyPath: 'day' });
});

request.addEventListener('success', () => {
  const tx = request.result.transaction('days', 'readwrite');
  const days = tx.objectStore('days');
  days.put({ day: 1, city: '제주', weather: '비', pack: ['우산', '모자'] });
  days.put({ day: 2, city: '부산', weather: '맑음', pack: ['물병'] });
  const first = days.get(1);
  first.addEventListener('success', () => console.log(first.result));
  tx.addEventListener('complete', () => console.log('저장을 마쳤어요'));
});

request.addEventListener('error', () => {
  console.log('열지 못했어요:', request.error.name);
});`,
    see: ['local-storage', 'cache-api', 'structured-clone', 'blob-file', 'promise', 'storage-manager', 'opfs'],
    kw: '인덱스드DB 인덱스DB IDB 데이터베이스 DB 오프라인 저장 큰 자료 저장 objectStore 트랜잭션 클라이언트 저장소',
    mdn: 'Web/API/IndexedDB_API',
  },
  {
    id: 'cache-api', name: 'caches', ko: '응답을 담아 두는 캐시', cat: 'web', lv: 3, kind: 'api', norun: true, module: true, async: true, tok: ['caches'],
    easy: '요청 주소와 받은 응답을 짝지어 브라우저에 담아 둬요. 인터넷이 끊겨도 담아 둔 응답을 꺼내 쓸 수 있어요.',
    pro: 'caches 는 출처마다 있는 CacheStorage 예요. open(이름) 으로 Cache 를 열거나 만들고, put(요청, 응답) 으로 짝을 담아요. add(주소) 는 직접 받아 와서 담아요. match(요청) 은 맞는 응답을, 없으면 undefined 를 주는 프로미스예요. HTTP 캐시와 달리 만료 시간을 따지지 않으니, 버전을 이름에 넣고 옛 캐시는 caches.delete 로 직접 지워요. https 나 localhost 에서만 있어요.',
    tips: ['put 에 넣은 Response 의 본문은 다시 읽을 수 없어요. 화면에도 쓸 거면 response.clone() 을 넣어요.', 'add 와 addAll 은 응답이 200번대가 아니면 실패해요. addAll 은 하나라도 실패하면 아무것도 담지 않아요.', 'match 에 { ignoreSearch: true } 를 주면 물음표 뒤가 달라도 같은 주소로 쳐요.'],
    sig: 'caches.open(cacheName)', params: [['cacheName', "'weather-v1' 처럼 캐시를 가르는 이름"]], ret: 'Cache 를 주는 프로미스',
    code: `// 이 실행 창은 출처가 없어서 caches 가 막혀요. 직접 만든 페이지에서 돌려요
const cache = await caches.open('weather-v1');

const body = JSON.stringify({ city: '제주', weather: '비', temp: 12 });
await cache.put('/weather/jeju', new Response(body));

const hit = await cache.match('/weather/jeju');
console.log(await hit.json());
console.log(await cache.match('/weather/busan'));

const requests = await cache.keys();
console.log(requests.map((request) => new URL(request.url).pathname));

await caches.delete('weather-v1');
console.log(await caches.has('weather-v1'));`,
    see: ['service-worker', 'fetch', 'indexed-db', 'local-storage', 'response-json'],
    kw: '캐시 스토리지 CacheStorage 오프라인 응답 저장 PWA 캐시 지우기 cache.put cache.match',
    mdn: 'Web/API/CacheStorage',
  },
  {
    id: 'window-open', name: 'window.open()', ko: '새 창이나 탭 열기', cat: 'web', lv: 2, kind: 'func', manual: true,
    easy: '새 탭이나 작은 창을 열어 주소를 보여 줘요. 연 창을 가리키는 값을 돌려받아서 나중에 닫을 수도 있어요.',
    pro: "open(url, target, features) 는 연 창을 가리키는 WindowProxy 를 돌려줘요. target 이 '_blank' 거나 처음 보는 이름이면 새로 열고, 같은 이름의 창이 있으면 그 창에 열어요. features 에 'width=320,height=200' 처럼 크기를 주면 컴퓨터에서는 탭 대신 작은 창으로 열려요. 팝업 차단에 막히거나 features 에 noopener 를 주면 null 이 와요. 대부분의 브라우저는 사용자가 누른 때처럼 직접 한 동작 안에서만 열어 줘요.",
    tips: ['페이지를 열자마자 부르면 팝업 차단에 막혀요. click 리스너 안에서 불러요.', "남의 사이트를 열 때는 features 에 'noopener' 를 넣어요. 연 페이지가 window.opener 로 내 페이지를 건드리지 못해요.", '다른 페이지로 보내기만 할 거면 window.open 대신 a 태그를 써요. target 을 빼 두면 새 탭으로 열지 사용자가 고를 수 있어요.'],
    sig: 'window.open(url, target, features)', params: [['url', "열 주소. '' 이면 빈 페이지(about:blank)를 열어요"], ['target', "'_blank' 나 창 이름. 같은 이름의 창이 있으면 그 창에 열어요"], ['features', "'width=320,height=200' 이나 'noopener' 처럼 쉼표로 이은 설정"]], ret: '연 창(WindowProxy). 막히거나 noopener 면 null',
    html: `<button id="open">날씨 창 열기</button>
<button id="close">닫기</button>`,
    code: `let win = null;

document.querySelector('#open').addEventListener('click', () => {
  // 이 미리보기 창은 팝업을 못 열게 막혀 있어요
  // 크롬과 사파리는 null 을 주고, 파이어폭스는 오류를 내요
  try {
    win = window.open('', 'weather', 'width=320,height=200');
  } catch (error) {
    console.log('열지 못했어요:', error.name);
  }
  console.log('돌려받은 값:', win);
  if (!win) return;
  win.document.title = '오늘의 날씨';
  win.document.body.textContent = '제주 맑음, 18도';
});

document.querySelector('#close').addEventListener('click', () => {
  if (!win) return console.log('닫을 창이 없어요');
  win.close();
  console.log('닫혔나요?', win.closed);
});`,
    see: ['location', 'post-message', 'window', 'html:attr-target', 'html:attr-rel', 'html:a'],
    kw: '팝업 새 창 새 탭 열기 popup 창 닫기 close noopener opener 팝업 차단 윈도우 오픈',
    mdn: 'Web/API/Window/open',
  },
  {
    id: 'window-print', name: 'window.print()', ko: '인쇄 창 띄우기', cat: 'web', lv: 2, kind: 'func', manual: true, tok: ['print'],
    easy: '브라우저의 인쇄 창을 열어 지금 페이지를 종이나 PDF 로 뽑게 해요. 인쇄할 때의 모양은 CSS 로 따로 정해요.',
    pro: 'print() 는 인쇄 창을 띄우기만 하고, 뽑을지는 사용자가 정해요. 인쇄할 모양을 만들기 전에 window 에서 beforeprint 가, 다 만들고 난 뒤에 afterprint 가 일어나요. 인쇄 창이 떠 있는 동안 다음 줄을 기다릴지는 브라우저마다 달라요. 인쇄할 때의 모양은 CSS 의 @media print 와 @page 로 정해요. sandbox 에 allow-modals 가 없는 iframe 에서는 불러도 아무 일이 없어요.',
    tips: ['인쇄할 때 숨길 메뉴와 단추는 JS 로 지우지 말고 @media print 안에서 display: none 으로 숨겨요.', 'Ctrl + P 로 인쇄해도 beforeprint 와 afterprint 가 일어나요. 인쇄 준비는 이 이벤트에서 해요.', '배경색과 배경 그림은 대개 빼고 인쇄돼요. 꼭 필요하면 CSS 의 print-color-adjust: exact 를 줘요.'],
    sig: 'window.print()', ret: '없음 (undefined)',
    html: `<h1>나의 여행 기록</h1>
<p>제주, 맑음 18도. 우산은 두고 가요.</p>
<button id="print" class="no-print">인쇄하기</button>
<p id="note" class="no-print"></p>`,
    css: `@media print {
  .no-print { display: none; }
  h1 { border-bottom: 2px solid #000; }
}`,
    code: `const note = document.querySelector('#note');

window.addEventListener('beforeprint', () => {
  console.log('beforeprint: 인쇄할 모양을 준비해요');
});
window.addEventListener('afterprint', () => {
  note.textContent = '인쇄할 모양을 다 만들었어요.';
  console.log('afterprint');
});

document.querySelector('#print').addEventListener('click', () => {
  window.print();
});`,
    see: ['match-media', 'alert', 'css:mq-print', 'css:at-page', 'css:print-color-adjust', 'css:break-before', 'print-events'],
    kw: '프린트 인쇄 PDF저장 출력 인쇄 미리보기 beforeprint afterprint 인쇄 단추',
    mdn: 'Web/API/Window/print',
  },
  {
    id: 'window-size', name: 'innerWidth · innerHeight', ko: '창 크기와 스크롤 위치', cat: 'web', lv: 2, kind: 'prop', tok: ['innerWidth', 'innerHeight', 'outerWidth', 'outerHeight', 'scrollX', 'scrollY', 'pageYOffset', 'devicePixelRatio', 'visualViewport'],
    easy: '브라우저 창에서 보이는 너비와 높이, 아래로 내려온 거리, 화면 픽셀이 얼마나 촘촘한지를 숫자로 알려 줘요.',
    pro: 'innerWidth 와 innerHeight 는 스크롤 막대까지 넣은 뷰포트 크기(CSS 픽셀)예요. 막대를 뺀 너비는 document.documentElement.clientWidth 로 읽어요. scrollX 와 scrollY 는 문서가 스크롤된 거리로, 소수가 나올 수 있어요. devicePixelRatio 는 CSS 픽셀 하나에 화면 픽셀이 몇 개 들어가는지예요. 고해상도 화면이면 2쯤이고, 확대하면 바뀌기도 해요. 손가락으로 확대한 부분이나 화면 키보드를 뺀 크기는 visualViewport 로 알아요.',
    tips: ['canvas 를 선명하게 그리려면 width 와 height 속성에 devicePixelRatio 를 곱한 값을 줘요.', '휴대폰에서는 주소창이 숨거나 나올 때 innerHeight 가 바뀌어요. CSS 에서는 dvh 단위가 이것을 따라가요.', 'scrollY 에 값을 넣어도 스크롤되지 않아요. 옮기려면 scrollTo() 를 불러요.'],
    html: `<p id="out"></p>
<p>아래로 내려 보세요.</p>
<div id="road"></div>`,
    css: `#out {
  position: sticky;
  top: 0;
  margin: 0;
  padding: 8px;
  background: #dbe1ff;
}
#road {
  height: 800px;
  background: linear-gradient(#fff, #ffd65a);
}`,
    code: `const out = document.querySelector('#out');

function show() {
  const bar = innerWidth - document.documentElement.clientWidth;
  out.textContent = [
    \`창: \${innerWidth} x \${innerHeight}\`,
    \`스크롤 막대: \${bar}px\`,
    \`내려온 거리: \${Math.round(scrollY)}px\`,
    \`픽셀 비율: \${devicePixelRatio}\`,
  ].join(', ');
}
show();
console.log(innerWidth, innerHeight, scrollY, devicePixelRatio);

addEventListener('resize', show);
addEventListener('scroll', show);`,
    see: ['window', 'event-resize', 'event-scroll', 'scroll-to', 'element-size', 'css:unit-dvh', 'virtual-keyboard', 'visual-viewport'],
    kw: '창 크기 화면 크기 뷰포트 크기 스크롤 위치 pageYOffset outerWidth clientWidth 레티나 픽셀 비율 해상도 scrollX 화면크기구하기 화면너비구하기',
    mdn: 'Web/API/Window/innerWidth',
  },
  {
    id: 'web-share', name: 'navigator.share()', ko: '기기의 공유 창 열기', cat: 'web', lv: 3, kind: 'method', manual: true, async: true, tok: ['share', 'canShare'],
    easy: '휴대폰에서 공유 단추를 누르면 뜨는 바로 그 창을 열어요. 사용자가 고른 앱으로 글과 주소를 보내요.',
    pro: 'share({ title, text, url, files }) 는 운영체제의 공유 창을 띄우고, 사용자가 보낼 곳을 고르면 이행하는 프로미스를 돌려줘요. 사용자가 창을 닫으면 AbortError 로 거부돼요. 사용자가 누른 때처럼 직접 한 동작 안에서만 되고, https 나 localhost 에서만 있어요. 파일을 보낼 때는 canShare({ files }) 로 먼저 확인해요. 컴퓨터용 파이어폭스처럼 없는 브라우저도 있고, iframe 에서는 바깥 페이지가 allow="web-share" 를 줘야 해요.',
    tips: ['사용자가 공유 창을 닫기만 해도 AbortError 로 거부돼요. 이때는 오류 안내 없이 넘어가요.', 'navigator.share 가 없으면 navigator.clipboard.writeText 로 주소를 복사하는 길로 바꿔요.', '보낼 수 있는 파일 종류는 브라우저가 정해요. canShare 가 false 면 보내지 않아요.'],
    sig: 'navigator.share(data)', params: [['data', '{ title, text, url, files } 가운데 하나 이상을 담은 객체']], ret: '공유를 마치면 이행하는 프로미스',
    html: `<p id="text">내일 제주는 비, 18도예요. 우산을 챙겨요.</p>
<button id="share">공유하기</button>`,
    code: `const text = document.querySelector('#text').textContent;

document.querySelector('#share').addEventListener('click', async () => {
  if (!navigator.share) {
    console.log('공유 기능이 없는 브라우저예요. 복사 단추로 바꿔요.');
    return;
  }
  try {
    await navigator.share({ title: '오늘의 날씨', text });
    console.log('공유했어요');
  } catch (e) {
    // 창을 닫으면 AbortError, 이 미리보기 창처럼 권한이 없으면 NotAllowedError
    console.log('공유하지 않았어요:', e.name);
  }
});`,
    see: ['clipboard', 'navigator', 'event-click', 'try-catch', 'blob-file', 'make-share', 'contact-picker'],
    kw: '공유 공유하기 쉐어 공유 시트 공유 창 모바일 공유 Web Share API canShare 보내기',
    mdn: 'Web/API/Navigator/share',
  },
  {
    id: 'notification', name: 'Notification', ko: '바탕화면 알림 띄우기', cat: 'web', lv: 3, kind: 'class', manual: true, tok: ['Notification', 'requestPermission'],
    easy: '운영체제의 알림 칸에 짧은 알림을 띄워요. 먼저 사용자에게 알림을 보내도 되는지 허락을 받아야 해요.',
    pro: "Notification.permission 은 default(아직 묻지 않음), granted, denied 가운데 하나예요. requestPermission() 은 허락 창을 띄우고 결과를 주는 프로미스예요. 허락을 받은 뒤 new Notification(제목, { body, icon, tag }) 로 띄우고, 같은 tag 의 알림은 새것이 옛것을 바꿔요. https 나 localhost 에서만 되고, denied 가 되면 사용자가 브라우저 설정에서 바꿀 때까지 다시 묻지 못해요. 안드로이드 크롬에서는 생성자 대신 서비스 워커의 showNotification 을 써요.",
    tips: ['페이지를 열자마자 허락을 묻지 말고, 알림이 왜 필요한지 보여 준 뒤 단추를 누르면 물어요.', '탭을 닫으면 페이지는 알림을 보낼 수 없어요. 닫혀 있어도 오는 알림은 서비스 워커와 Push API 로 만들어요.', '아이폰에서는 홈 화면에 더한 웹 앱에서만 알림을 쓸 수 있어요.'],
    sig: 'new Notification(title, options)', params: [['title', '알림의 제목'], ['options', '{ body, icon, tag } 같은 설정. 안 줘도 돼요']], ret: 'Notification 객체. requestPermission() 은 허락 결과 문자열을 주는 프로미스',
    html: `<button id="ask">비 소식 알림 받기</button>
<p id="out"></p>`,
    code: `const out = document.querySelector('#out');
const supported = 'Notification' in window;
console.log('지금 허락:', supported ? Notification.permission : '알림 기능 없음');

document.querySelector('#ask').addEventListener('click', async () => {
  if (!supported) return;
  const permission = await Notification.requestPermission();
  console.log('허락 결과:', permission);
  if (permission !== 'granted') {
    // 이 미리보기 창은 다른 출처의 iframe 이라 알림이 늘 막혀요
    out.textContent = '알림을 보낼 수 없어요.';
    return;
  }
  const body = '제주에 오후부터 비가 와요. 우산을 챙겨요.';
  const note = new Notification('오늘의 날씨', { body, tag: 'weather' });
  note.addEventListener('click', () => window.focus());
});`,
    see: ['service-worker', 'navigator', 'event-visibility', 'async-function', 'geolocation', 'permissions-api'],
    kw: '알림 푸시 알림 노티피케이션 바탕화면 알림 알림 권한 허락 알림 창 토스트 알림보내기',
    mdn: 'Web/API/Notification',
  },
  {
    id: 'wake-lock', name: 'navigator.wakeLock', ko: '화면 꺼짐 막기', cat: 'web', lv: 3, kind: 'api', async: true, tok: ['wakeLock'],
    easy: '지도나 탑승권처럼 오래 켜 두고 봐야 하는 화면이 저절로 어두워지거나 꺼지지 않게 막아요.',
    pro: "request('screen') 은 WakeLockSentinel 을 주는 프로미스를 돌려줘요. 페이지가 보일 때만 요청할 수 있어요. 탭을 옮기거나 창을 내리면 브라우저가 잠금을 저절로 풀고, 그때 sentinel 에서 release 이벤트가 일어나요. 계속 켜 두려면 다시 보일 때 visibilitychange 에서 또 요청해요. 다 쓰면 release() 로 풀어요. https 나 localhost 에서만 있고, iframe 에서는 바깥 페이지가 allow=\"screen-wake-lock\" 을 줘야 해요.",
    tips: ['탭을 옮겼다 돌아오면 잠금이 풀려 있어요. visibilitychange 에서 visible 이면 다시 요청해요.', '화면을 켜 두면 배터리를 많이 써요. 꼭 필요한 동안만 켜 두고 끄는 단추도 둬요.', "'wakeLock' in navigator 로 있는지 먼저 확인해요. http 페이지에는 없어요."],
    sig: 'navigator.wakeLock.request(type)', params: [['type', "잠글 것의 종류. 지금은 'screen' 만 있어요"]], ret: 'WakeLockSentinel 을 주는 프로미스',
    html: `<button id="keep">화면 켜 두기</button>
<button id="free">풀기</button>
<p id="out">지도를 보는 동안 화면이 꺼지지 않게 해요.</p>`,
    code: `const out = document.querySelector('#out');
let lock = null;

document.querySelector('#keep').addEventListener('click', async () => {
  if (!('wakeLock' in navigator)) return console.log('없는 기능이에요');
  try {
    lock = await navigator.wakeLock.request('screen');
    out.textContent = '화면이 꺼지지 않아요.';
    lock.addEventListener('release', () => {
      out.textContent = '잠금이 풀렸어요.';
      console.log('release, 풀림:', lock.released);
    });
  } catch (e) {
    // 이 미리보기 창은 다른 출처의 iframe 이라 권한 정책에 막혀요
    console.log('켜 두지 못했어요:', e.name);
  }
});

document.querySelector('#free').addEventListener('click', () => {
  lock?.release();
});`,
    see: ['event-visibility', 'navigator', 'async-function', 'fullscreen', 'geolocation'],
    kw: '화면 꺼짐 방지 화면 켜 두기 절전 막기 화면 잠금 방지 Wake Lock WakeLockSentinel 웨이크 락',
    since: 2025,
    mdn: 'Web/API/Screen_Wake_Lock_API',
  },
  {
    id: 'get-random-values', name: 'crypto.getRandomValues()', ko: '안전한 난수로 채우기', cat: 'web', lv: 3, kind: 'method', mut: true,
    easy: '배열을 예측할 수 없는 난수로 가득 채워요. 토큰이나 임시 비밀번호처럼 남이 맞히면 안 되는 값을 만들 때 써요.',
    pro: 'Uint8Array, Uint32Array 같은 정수 형식화 배열을 받아 원본을 바꿔 채우고, 그 배열을 그대로 돌려줘요. 암호학적으로 안전한 난수 생성기를 써서, Math.random() 과 달리 앞의 값으로 다음 값을 짐작할 수 없어요. 한 번에 65536 바이트까지만 채우고, 넘으면 QuotaExceededError 가 나요. Float64Array 같은 소수 배열은 받지 않아요. randomUUID 와 달리 https 가 아닌 페이지에도 있어요.',
    tips: ['범위를 줄일 때 % 만 쓰면 작은 숫자가 조금 더 자주 나와요. 범위를 넘는 값은 버리고 다시 뽑아요.', 'id 하나만 필요하면 crypto.randomUUID() 가 더 간단해요.', '게임이나 섞기처럼 보안과 상관없는 일이면 Math.random() 으로도 충분해요.'],
    sig: 'crypto.getRandomValues(typedArray)', params: [['typedArray', 'Uint8Array 같은 정수 형식화 배열. 이 배열이 난수로 채워져요']], ret: '넣은 그 배열 (난수로 채워진 채로)',
    code: `const bytes = new Uint8Array(4);
const same = crypto.getRandomValues(bytes);
console.log(bytes, same === bytes);

const token = [...crypto.getRandomValues(new Uint8Array(6))]
  .map((b) => b.toString(16).padStart(2, '0'))
  .join('');
console.log('토큰:', token, token.length);

// 252 는 6 의 배수라서, 252 이상을 버려야 1~6 이 같은 확률로 나와요
function rollDice() {
  const one = new Uint8Array(1);
  do {
    crypto.getRandomValues(one);
  } while (one[0] >= 252);
  return (one[0] % 6) + 1;
}
console.log(rollDice(), rollDice(), rollDice());`,
    see: ['crypto-random-uuid', 'math-random', 'typed-array', 'crypto-subtle', 'to-string-radix'],
    kw: '난수 랜덤 안전한 난수 암호 난수 CSPRNG 토큰 만들기 인증 코드 무작위 바이트 주사위',
    mdn: 'Web/API/Crypto/getRandomValues',
  },
  {
    id: 'crypto-subtle', name: 'crypto.subtle.digest()', ko: '해시 값 만들기', cat: 'web', lv: 3, kind: 'method', async: true, tok: ['subtle', 'digest'],
    easy: '글이나 파일을 넣으면 정해진 길이의 지문 같은 값(해시)을 만들어요. 내용이 한 글자만 달라도 전혀 다른 값이 나와요.',
    pro: "digest(알고리즘, 데이터) 는 해시 바이트(ArrayBuffer)를 주는 프로미스를 돌려줘요. 알고리즘은 'SHA-256', 'SHA-384', 'SHA-512', 'SHA-1' 이고 MD5 는 없어요. 데이터는 문자열이 아니라 바이트라서 TextEncoder 로 바꿔 넣어요. 같은 입력은 늘 같은 값이 나오고 거꾸로 되돌릴 수 없어서, 내용이 바뀌지 않았는지 견줄 때 써요. crypto.subtle 은 https 나 localhost 에서만 있고, 암호화와 서명 같은 기능도 들어 있어요.",
    tips: ['비밀번호를 SHA-256 한 번으로 저장하면 쉽게 뚫려요. 비밀번호는 서버에서 bcrypt 나 Argon2 같은 전용 방법으로 다뤄요.', 'SHA-1 은 같은 값을 내는 다른 입력을 만드는 방법이 알려져서 보안에는 쓰지 않아요.', '결과는 바이트 묶음이라 화면에 보이려면 16진수 문자열로 바꿔요.'],
    sig: 'crypto.subtle.digest(algorithm, data)', params: [['algorithm', "'SHA-256' 같은 해시 방법 이름"], ['data', '해시할 바이트. ArrayBuffer 나 Uint8Array']], ret: '해시 바이트(ArrayBuffer)를 주는 프로미스',
    code: `async function sha256(text) {
  const bytes = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(hash)]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function main() {
  const a = await sha256('제주 맑음 18도');
  const b = await sha256('제주 맑음 18도');
  const c = await sha256('제주 맑음 19도');
  console.log(a);
  console.log(a.length, a === b);
  console.log(c);
}

if (crypto.subtle) main();
else console.log('이 창에서는 쓸 수 없어요. https 나 localhost 에서 열어요.');`,
    see: ['text-encoder', 'get-random-values', 'crypto-random-uuid', 'atob-btoa', 'blob-file', 'async-function'],
    kw: '해시 해싱 SHA-256 SHA256 체크섬 지문 무결성 SubtleCrypto 웹 크립토 Web Crypto 암호',
    mdn: 'Web/API/SubtleCrypto/digest',
  },
  {
    id: 'text-encoder', name: 'TextEncoder · TextDecoder', ko: '글자와 바이트 바꾸기', cat: 'web', lv: 3, kind: 'class', tok: ['TextEncoder', 'TextDecoder', 'encode', 'decode', 'encodeInto'],
    easy: 'TextEncoder 는 글자를 컴퓨터가 저장하는 바이트(UTF-8)로 바꾸고, TextDecoder 는 바이트를 다시 글자로 읽어요.',
    pro: "encode(문자열) 은 UTF-8 바이트를 담은 Uint8Array 를 돌려주고, 인코더는 UTF-8 만 써요. new TextDecoder(라벨) 은 'utf-8' 말고도 'euc-kr', 'utf-16le' 같은 다른 인코딩도 읽어요. 잘못된 바이트는 대체 문자(U+FFFD)로 바뀌고, { fatal: true } 를 주면 TypeError 를 던져요. 조각으로 나눠 받는 바이트는 decode(조각, { stream: true }) 로 읽어야 글자가 중간에 깨지지 않아요. encodeInto() 는 이미 있는 배열에 바로 써요.",
    tips: ['한글 한 글자는 UTF-8 로 3바이트라서 글자 수와 바이트 수가 달라요. 용량 제한은 바이트로 재요.', "옛 시스템에서 받은 글이 깨지면 new TextDecoder('euc-kr') 로 읽어 봐요.", 'fetch 로 받은 글은 response.text() 가 알아서 UTF-8 로 읽어요. 직접 decode 하는 것은 바이트를 다룰 때예요.'],
    sig: 'new TextEncoder().encode(text)', params: [['text', '바이트로 바꿀 문자열']], ret: 'UTF-8 바이트를 담은 Uint8Array. TextDecoder 의 decode 는 문자열을 돌려줘요',
    code: `const bytes = new TextEncoder().encode('제주 18도');
console.log(bytes);
console.log('글자 수', '제주 18도'.length, '바이트 수', bytes.length);

const decoder = new TextDecoder();
console.log(decoder.decode(bytes));
console.log(decoder.decode(bytes.slice(0, 4)));

// 조각으로 받을 때는 stream 을 켜야 둘로 나뉜 글자가 깨지지 않아요
const stream = new TextDecoder();
let text = stream.decode(bytes.slice(0, 4), { stream: true });
text += stream.decode(bytes.slice(4));
console.log(text);

const old = new TextDecoder('euc-kr');
console.log(old.decode(new Uint8Array([0xc1, 0xa6, 0xc1, 0xd6])));`,
    see: ['atob-btoa', 'string-length', 'typed-array', 'blob-file', 'compression-stream', 'crypto-subtle', 'text-decoder-stream', 'uint8-base64'],
    kw: '인코딩 디코딩 UTF-8 utf8 바이트 변환 글자 깨짐 한글 깨짐 EUC-KR Uint8Array 문자인코딩',
    mdn: 'Web/API/TextEncoder',
  },
  {
    id: 'compression-stream', name: 'CompressionStream', ko: '자료를 압축하고 풀기', cat: 'web', lv: 3, kind: 'class', tok: ['CompressionStream', 'DecompressionStream'],
    easy: '글이나 파일을 gzip 같은 방식으로 압축해서 크기를 줄여요. DecompressionStream 으로 원래대로 풀어요.',
    pro: "new CompressionStream('gzip') 은 바이트를 넣으면 압축된 바이트가 나오는 변환 스트림이에요. 형식으로 'gzip', 'deflate', 'deflate-raw' 를 줄 수 있고, 같은 형식의 DecompressionStream 으로 풀어요. 보통 blob.stream().pipeThrough(…) 로 잇고, new Response(스트림) 에서 arrayBuffer() 나 text() 로 모아요. 조각씩 흘려보내서 큰 파일도 한꺼번에 메모리에 올리지 않아요. 여러 파일을 묶는 zip 은 만들지 않아요.",
    tips: ['아주 짧은 글은 압축하면 머리 정보 때문에 오히려 커져요. 되풀이가 많은 긴 자료에서 효과가 커요.', '압축한 바이트를 글자로 보거나 JSON 에 넣으면 깨져요. Base64 로 바꿔 넣어요.', 'fetch 응답은 서버가 gzip 으로 보내도 브라우저가 알아서 풀어요. 직접 풀 일은 .gz 파일을 다룰 때예요.'],
    sig: 'new CompressionStream(format)', params: [['format', "'gzip', 'deflate', 'deflate-raw' 가운데 하나. 'brotli' 는 크롬에 아직 없어요"]], ret: 'readable 과 writable 이 있는 변환 스트림',
    html: '',
    code: `function gzip(text) {
  const packer = new CompressionStream('gzip');
  const stream = new Blob([text]).stream().pipeThrough(packer);
  return new Response(stream).arrayBuffer();
}
function gunzip(buffer) {
  const unpacker = new DecompressionStream('gzip');
  const stream = new Blob([buffer]).stream().pipeThrough(unpacker);
  return new Response(stream).text();
}

const text = '서울 맑음, 부산 흐림, 제주 비. '.repeat(40);
gzip(text).then(async (packed) => {
  console.log('압축 전:', new Blob([text]).size + '바이트');
  console.log('압축 뒤:', packed.byteLength + '바이트');
  console.log('풀어서 같나요?', (await gunzip(packed)) === text);
});`,
    see: ['blob-file', 'text-encoder', 'fetch', 'atob-btoa', 'async-iteration', 'transform-stream'],
    kw: '압축 압축 풀기 gzip 지집 deflate 해제 DecompressionStream 스트림 용량 줄이기 pipeThrough',
    since: 2023,
    mdn: 'Web/API/CompressionStream',
  },
  {
    id: 'file-reader', name: 'FileReader', ko: '파일 내용 읽기', cat: 'web', lv: 2, kind: 'class', tok: ['FileReader', 'readAsText', 'readAsDataURL', 'readAsArrayBuffer'],
    easy: '사용자가 고른 파일의 내용을 읽어요. 글 파일을 화면에 보여 주거나, 그림을 올리기 전에 미리 보여 줄 때 써요.',
    pro: 'readAsText(파일), readAsDataURL(파일), readAsArrayBuffer(파일) 가운데 하나를 부르면 비동기로 읽고, 다 읽으면 load 이벤트가 일어나요. 결과는 reader.result 에 문자열이나 ArrayBuffer 로 들어 있어요. 읽는 도중에 또 읽기를 부르면 InvalidStateError 가 나요. 요즘은 blob.text() 와 blob.arrayBuffer() 처럼 프로미스로 읽는 쪽이 더 간단해요. 그림 미리보기에는 Base64 로 길어지는 data: 주소보다 URL.createObjectURL 이 가벼워요.',
    tips: ['result 는 load 이벤트가 일어난 뒤에 읽어요. 읽기를 부른 바로 다음 줄에서는 아직 null 이에요.', "readAsText 의 둘째 인수로 인코딩을 줄 수 있어요. 옛 한글 파일이 깨지면 'euc-kr' 을 줘요.", 'input 의 accept="image/*" 는 고르는 창을 거르기만 해요. 읽기 전에 file.type 을 다시 확인해요.'],
    sig: 'reader.readAsText(blob, encoding)', params: [['blob', '읽을 File 이나 Blob'], ['encoding', "글자 인코딩. 안 주면 'utf-8'"]], ret: '없음 (undefined). 결과는 load 이벤트 뒤에 reader.result 로 읽어요',
    html: `<p><label>사진 <input type="file" id="pick" accept="image/*"></label></p>
<img id="preview" alt="고른 그림" width="160">`,
    css: '#preview:not([src]) { display: none; }',
    code: `// 파일을 고르기 전에도 결과가 보이게 Blob 하나를 먼저 읽어요
const memo = new FileReader();
memo.addEventListener('load', () => console.log('다 읽음:', memo.result));
memo.readAsText(new Blob(['제주 여행 준비물: 우산, 물병, 지도']));
console.log('읽는 중:', memo.result);

const preview = document.querySelector('#preview');
document.querySelector('#pick').addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.addEventListener('load', () => {
    preview.src = reader.result;
    console.log(file.name, reader.result.slice(0, 30) + '…');
  });
  reader.readAsDataURL(file);
});`,
    see: ['blob-file', 'download-file', 'text-encoder', 'event-load', 'html:input-file', 'html:attr-accept', 'blob-read', 'show-open-file-picker'],
    kw: '파일 읽기 파일리더 이미지 미리보기 사진 미리 보기 파일 업로드 readAsDataURL readAsText data URL Base64',
    mdn: 'Web/API/FileReader',
  },
  {
    id: 'download-file', name: '파일 내려받기', ko: '만든 내용을 파일로 받기', cat: 'web', lv: 2, kind: 'idea', tok: ['download', 'createObjectURL', 'revokeObjectURL'],
    easy: '페이지에서 만든 글이나 표를 파일로 내려받게 해요. Blob 으로 파일 내용을 만들고, download 속성을 단 링크를 눌러 저장해요.',
    pro: 'new Blob([내용], { type }) 으로 파일 내용을 만들고 URL.createObjectURL(blob) 으로 blob: 주소를 얻어요. a 요소의 href 에 그 주소를, download 에 파일 이름을 넣고 click() 을 부르면 내려받기가 시작돼요. download 는 같은 출처와 blob:, data: 주소에서만 지켜지고, 다른 출처의 주소면 무시되고 그 페이지로 옮겨 가요. 다 쓴 주소는 URL.revokeObjectURL 로 풀어야 메모리가 돌아와요.',
    tips: ['표 계산 프로그램에서 열 CSV 는 맨 앞에 BOM(\\uFEFF)을 붙여야 한글이 깨지지 않아요.', 'revokeObjectURL 은 click() 바로 다음보다 setTimeout 으로 조금 미뤄서 불러요. 내려받기가 시작될 틈을 줘요.', '서버에 있는 같은 출처의 파일은 JS 없이 a 태그에 download 속성만 붙이면 돼요.'],
    html: '<button id="save">날씨 표 내려받기</button>',
    code: `const rows = [['도시', '날씨', '기온'], ['서울', '맑음', 3], ['제주', '비', 12]];

document.querySelector('#save').addEventListener('click', () => {
  const csv = rows.map((row) => row.join(',')).join('\\n');
  // 맨 앞의 BOM 이 있어야 표 계산 프로그램이 한글을 UTF-8 로 읽어요
  const blob = new Blob(['\\uFEFF' + csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = '여행-날씨.csv';
  document.body.append(link);
  link.click();
  link.remove();
  // 내려받기가 시작될 틈을 두고 주소를 풀어요
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  console.log(link.download, blob.size + '바이트');
});`,
    see: ['blob-file', 'file-reader', 'text-encoder', 'create-element', 'html:attr-download', 'html:a', 'canvas-to-blob'],
    kw: '다운로드 파일 저장 내려받기 CSV 저장 텍스트 파일 만들기 파일로 저장 createObjectURL revokeObjectURL 저장 단추',
    mdn: 'Web/HTML/Reference/Elements/a#download',
  },
  {
    id: 'audio-play', name: 'audio.play()', ko: '소리 재생하기', cat: 'web', lv: 2, kind: 'method', async: true, tok: ['Audio', 'play', 'pause'],
    easy: "new Audio('파일') 로 소리를 불러와 play() 로 틀어요. 재생기를 화면에 보이지 않고 효과음이나 알림 소리만 낼 때 써요.",
    pro: 'new Audio(주소) 는 화면에 붙지 않은 audio 요소(HTMLAudioElement)를 만들어요. play() 는 재생이 시작되면 이행하는 프로미스를 돌려주고, 브라우저의 자동 재생 정책에 막히면 NotAllowedError 로 거부돼요. 소리가 나는 재생은 대개 사용자가 페이지를 누른 뒤에야 허락돼요. pause() 로 멈추고, currentTime 을 0 으로 돌리면 처음부터 다시 틀어요. 끝까지 틀면 ended 이벤트가 일어나요.',
    tips: ['페이지를 열자마자 play() 하면 막히는 일이 많아요. 단추를 누를 때 틀고, 거부되면 catch 로 받아요.', '같은 소리를 빠르게 겹쳐 틀려면 cloneNode() 로 복사해서 틀어요. 하나로는 소리가 겹쳐 나지 않아요.', '소리를 섞거나 높낮이를 만들려면 AudioContext 를 써요.'],
    sig: 'audio.play()', ret: '재생이 시작되면 이행하는 프로미스',
    html: `<button id="play">삑 소리 내기</button>
<p id="out"></p>`,
    code: `// beep.wav 는 이 실행 창의 연습 파일 폴더에 있는 짧은 소리예요
const beep = new Audio('beep.wav');
const out = document.querySelector('#out');
beep.volume = 0.5;
console.log('멈춰 있나요?', beep.paused);

document.querySelector('#play').addEventListener('click', async () => {
  beep.currentTime = 0;
  try {
    await beep.play();
    out.textContent = '재생 중이에요.';
  } catch (e) {
    console.log('재생하지 못했어요:', e.name);
  }
});

beep.addEventListener('ended', () => {
  out.textContent = '다 들었어요.';
  console.log('길이:', beep.duration.toFixed(2) + '초');
});`,
    see: ['web-audio', 'speech-synthesis', 'msg-not-allowed-play', 'html:audio', 'html:attr-autoplay', 'media-element', 'media-session', 'event-media'],
    kw: '오디오 소리 재생 효과음 음악 틀기 사운드 Audio 객체 자동 재생 autoplay pause 볼륨 volume',
    mdn: 'Web/API/HTMLMediaElement/play',
  },
  {
    id: 'web-audio', name: 'AudioContext', ko: '소리를 만들고 다듬기', cat: 'web', lv: 3, kind: 'class', tok: ['AudioContext', 'OscillatorNode', 'GainNode', 'createOscillator', 'createGain'], since: 2021,
    easy: '코드로 소리를 직접 만들고 크기와 높낮이를 다듬어 들려줘요. 게임 효과음, 악기, 소리 시각화에 써요.',
    pro: 'AudioContext 안에서 소리를 내는 노드(OscillatorNode, 소리 파일 등)를 GainNode 같은 가공 노드에 이어 destination(스피커)까지 연결해요. connect() 는 이은 노드를 돌려줘서 a.connect(b).connect(c) 처럼 이어요. 시간은 ctx.currentTime(초)을 기준으로 정해서 아주 정확해요. 사용자가 누르기 전에 만든 컨텍스트는 suspended 상태라서, 클릭 안에서 resume() 을 불러야 소리가 나요. 오실레이터는 start() 를 한 번만 부를 수 있어요. 다시 소리를 내려면 새로 만들어요.',
    tips: ['컨텍스트는 하나 만들어 두고 계속 써요. 누를 때마다 새로 만들면 자원을 많이 써요.', 'exponentialRampToValueAtTime 은 0 까지 줄일 수 없어요. 0.001 같은 아주 작은 값까지 줄여요.', '소리 파일을 틀기만 할 거면 new Audio() 가 더 간단해요.'],
    sig: 'new AudioContext()', ret: 'AudioContext 객체',
    html: '<button id="play">띵동댕 울리기</button>',
    code: `// 도, 미, 솔의 주파수(Hz)예요
const notes = [523.25, 659.25, 783.99];
let ctx = null;

function ring(freq, start) {
  const osc = new OscillatorNode(ctx, { frequency: freq });
  const gain = new GainNode(ctx, { gain: 0.3 });
  osc.connect(gain).connect(ctx.destination);
  gain.gain.setValueAtTime(0.3, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + 0.4);
  osc.start(start);
  osc.stop(start + 0.4);
}

document.querySelector('#play').addEventListener('click', async () => {
  ctx ??= new AudioContext();
  await ctx.resume();
  notes.forEach((freq, i) => ring(freq, ctx.currentTime + i * 0.3));
  console.log(ctx.state, ctx.sampleRate + 'Hz');
});`,
    see: ['audio-play', 'speech-synthesis', 'canvas-2d', 'request-animation-frame', 'html:audio', 'make-piano'],
    kw: '웹 오디오 Web Audio API 소리 합성 오실레이터 주파수 음 만들기 신시사이저 GainNode 볼륨 비프음',
    mdn: 'Web/API/AudioContext',
  },
  {
    id: 'speech-synthesis', name: 'speechSynthesis', ko: '글을 소리 내어 읽기', cat: 'web', lv: 3, kind: 'api', tok: ['speechSynthesis', 'SpeechSynthesisUtterance', 'speak', 'getVoices'],
    easy: '글을 컴퓨터 목소리로 소리 내어 읽어 줘요. 화면을 보기 어려울 때나 안내 방송처럼 들려줄 때 써요.',
    pro: '읽을 글을 new SpeechSynthesisUtterance(글) 로 만들고 speechSynthesis.speak() 로 줄을 세워요. lang, rate(빠르기 0.1~10), pitch(높낮이 0~2), volume(소리 크기 0~1), voice 를 정할 수 있어요. getVoices() 는 처음에 빈 배열일 수 있어서 voiceschanged 이벤트 뒤에 다시 읽어요. 쓸 수 있는 목소리는 운영체제와 브라우저마다 달라요. cancel() 은 줄에 선 것까지 모두 멈춰요. 크롬은 사용자가 페이지를 한 번도 누르지 않았으면 speak 를 막아요.',
    tips: ['lang 을 주지 않으면 문서의 lang 을 따라요. 맞는 목소리가 없으면 다른 언어 목소리가 읽어 어색해요.', '읽어 주기는 단추를 눌렀을 때 시작해요. 열자마자 읽으면 막히거나 사용자를 놀라게 해요.', '목소리가 하나도 없는 기기도 있어요. 읽어 주기는 덤으로 두고 글도 함께 보여 줘요.'],
    sig: 'speechSynthesis.speak(utterance)', params: [['utterance', '읽을 글과 목소리 설정을 담은 SpeechSynthesisUtterance']], ret: '없음 (undefined). 시작과 끝은 utterance 의 start, end 이벤트로 알아요',
    html: `<p>
  <label for="text">읽을 글</label>
  <textarea id="text" rows="2">내일 제주는 비가 와요. 우산을 챙겨요.</textarea>
</p>
<button id="say">읽어 주기</button>
<button id="stop">멈추기</button>`,
    code: `const text = document.querySelector('#text');
const koVoices = () => speechSynthesis.getVoices()
  .filter((voice) => voice.lang.startsWith('ko'));

// 목소리 목록은 처음에 비어 있다가 나중에 채워지기도 해요
console.log('한국어 목소리:', koVoices().length);
speechSynthesis.addEventListener('voiceschanged', () => {
  console.log('다시 센 한국어 목소리:', koVoices().length);
});

document.querySelector('#say').addEventListener('click', () => {
  speechSynthesis.cancel();
  const talk = new SpeechSynthesisUtterance(text.value);
  talk.lang = 'ko-KR';
  talk.rate = 1.1;
  talk.addEventListener('end', () => console.log('다 읽었어요'));
  speechSynthesis.speak(talk);
});
document.querySelector('#stop').addEventListener('click', () => {
  speechSynthesis.cancel();
});`,
    see: ['audio-play', 'web-audio', 'navigator', 'event-click', 'html:attr-lang', 'speech-recognition', 'make-read-aloud'],
    kw: 'TTS 음성 합성 읽어 주기 텍스트 음성 변환 목소리 낭독 말하기 SpeechSynthesisUtterance 음성 출력 스피치',
    mdn: 'Web/API/SpeechSynthesis',
  },
  {
    id: 'get-user-media', name: 'getUserMedia()', ko: '카메라와 마이크 켜기', cat: 'web', lv: 3, kind: 'method', manual: true, async: true, tok: ['getUserMedia', 'mediaDevices', 'srcObject'],
    easy: '사용자의 허락을 받아 카메라와 마이크를 켜요. 그 영상과 소리를 페이지에 보여 주거나 녹화할 때 써요.',
    pro: 'navigator.mediaDevices.getUserMedia({ video, audio }) 는 MediaStream 을 주는 프로미스를 돌려줘요. 영상은 video 요소의 srcObject 에 넣어 보여 줘요. 사용자가 거절하면 NotAllowedError, 맞는 장치가 없으면 NotFoundError 로 거부돼요. https 나 localhost 에서만 있고, iframe 에서는 바깥 페이지가 allow="camera; microphone" 을 줘야 해요. 다 쓰면 stream.getTracks() 의 track 마다 stop() 을 불러야 카메라가 꺼져요.',
    tips: ['track.stop() 을 부르지 않으면 페이지를 떠날 때까지 카메라가 켜져 있어요.', "{ video: { facingMode: 'environment' } } 를 주면 휴대폰의 뒤쪽 카메라를 써요.", '거절당했을 때 할 일도 정해 둬요. 한 번 거절하면 설정에서 바꿀 때까지 다시 묻지 않는 브라우저도 있어요.'],
    sig: 'navigator.mediaDevices.getUserMedia(constraints)', params: [['constraints', '{ video: true, audio: true } 처럼 켤 장치와 조건']], ret: 'MediaStream 을 주는 프로미스',
    html: `<video id="cam" width="240" autoplay playsinline muted></video>
<p>
  <button id="start">카메라 켜기</button>
  <button id="stop">끄기</button>
</p>`,
    css: `#cam {
  background: #1b1d22;
  border-radius: 8px;
}`,
    code: `const cam = document.querySelector('#cam');
let stream = null;

document.querySelector('#start').addEventListener('click', async () => {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: true });
    cam.srcObject = stream;
    console.log('켜졌어요:', stream.getVideoTracks()[0].label);
  } catch (e) {
    // 이 미리보기 창은 카메라를 허락받지 않은 iframe 이라 막혀요
    console.log('카메라를 켜지 못했어요:', e.name);
  }
});

document.querySelector('#stop').addEventListener('click', () => {
  stream?.getTracks().forEach((track) => track.stop());
  cam.srcObject = null;
});`,
    see: ['navigator', 'canvas-2d', 'geolocation', 'html:video', 'html:attr-playsinline', 'media-recorder', 'get-display-media', 'webrtc'],
    kw: '카메라 마이크 웹캠 캠 영상 촬영 MediaStream 미디어 스트림 화상 통화 녹화 mediaDevices 사진 찍기',
    mdn: 'Web/API/MediaDevices/getUserMedia',
  },
  {
    id: 'view-transition', name: 'startViewTransition()', ko: '바뀌는 화면 부드럽게 잇기', cat: 'web', lv: 3, kind: 'method', tok: ['startViewTransition'], since: 2025,
    easy: '화면을 바꾸는 함수를 넘기면, 바뀌기 전과 뒤의 모습을 브라우저가 부드럽게 이어 줘요. 움직임은 CSS 로 다듬어요.',
    pro: 'document.startViewTransition(update) 는 지금 화면을 찍어 두고 update 를 불러 DOM 을 바꾼 뒤, 옛 모습에서 새 모습으로 서서히 바꿔요. 기본은 화면 전체가 겹쳐지며 바뀌고, CSS 의 view-transition-name 을 준 요소는 따로 자리와 크기를 옮겨 가요. 돌려받는 ViewTransition 의 ready 와 finished 프로미스로 때를 알 수 있어요. 지원하지 않는 브라우저에서는 update 만 바로 부르게 짜요. 다른 페이지로 옮겨 갈 때의 전환은 CSS 의 @view-transition 으로 켜요.',
    tips: ['view-transition-name 은 한 화면에서 겹치면 안 돼요. 겹치면 움직임 없이 바로 바뀌어요.', '움직임을 줄이길 바라는 사용자를 위해 prefers-reduced-motion 일 때는 애니메이션을 꺼요.', '움직임의 길이와 모양은 ::view-transition-group() 같은 가상 요소에 CSS 로 줘요.'],
    sig: 'document.startViewTransition(update)', params: [['update', 'DOM 을 바꾸는 함수. 프로미스를 돌려줘도 돼요']], ret: 'ready, finished 프로미스가 있는 ViewTransition 객체',
    html: `<button id="next">다음 날</button>
<p id="card">오늘 제주: 맑음 18도</p>`,
    css: `#card {
  view-transition-name: card;
  width: 140px;
  padding: 16px;
  border-radius: 8px;
  background: #ffd65a;
}
#card.rain {
  width: 220px;
  margin-left: 40px;
  background: #3451c6;
  color: #fff;
}
::view-transition-group(card) { animation-duration: 0.6s; }`,
    code: `const card = document.querySelector('#card');
const days = [['오늘', '맑음', 18], ['내일', '비', 12]];
let index = 0;

function show() {
  index = (index + 1) % days.length;
  const [day, weather, temp] = days[index];
  card.textContent = \`\${day} 제주: \${weather} \${temp}도\`;
  card.classList.toggle('rain', weather === '비');
}

document.querySelector('#next').addEventListener('click', async () => {
  if (!document.startViewTransition) return show();
  const transition = document.startViewTransition(show);
  await transition.finished;
  console.log('다 바뀌었어요:', card.textContent);
});`,
    see: ['css:view-transition-name', 'css:view-transition-class', 'css:at-view-transition', 'element-animate', 'class-list', 'css:mq-prefers-reduced-motion', 'css:view-transition-pseudo', 'page-reveal'],
    kw: '뷰 트랜지션 화면 전환 페이지 전환 애니메이션 부드럽게 바꾸기 View Transitions API 모핑 전환 효과',
    mdn: 'Web/API/Document/startViewTransition',
  },
  {
    id: 'service-worker', name: 'Service Worker', ko: '요청을 가로채는 워커', cat: 'web', lv: 3, kind: 'api', norun: true, async: true, tok: ['serviceWorker', 'register', 'respondWith', 'waitUntil'],
    easy: '페이지와 따로 돌면서 페이지가 보내는 요청을 가로채는 스크립트예요. 인터넷이 끊겨도 담아 둔 화면을 보여 주거나 푸시 알림을 받을 때 써요.',
    pro: "register('/sw.js') 로 등록하면 그 파일이 install 과 activate 를 거쳐 범위(scope) 안의 페이지를 맡아요. 맡은 페이지가 요청을 보낼 때마다 워커에서 fetch 이벤트가 일어나고, event.respondWith() 로 캐시나 새로 만든 응답을 대신 줄 수 있어요. DOM 은 만질 수 없고, 할 일이 없으면 브라우저가 멈췄다가 다시 깨워요. https 나 localhost 에서만 되고, 워커 파일은 같은 출처여야 해요. 새 버전은 skipWaiting() 을 부르지 않으면 옛 버전이 맡은 탭이 모두 닫힌 뒤에 바뀌어요.",
    tips: ['워커 파일을 사이트 맨 위(/sw.js)에 두어야 사이트 전체를 맡아요. /js/sw.js 에 두면 /js/ 아래만 맡아요.', '처음 등록한 페이지는 새로 고침해야 워커가 맡아요. 바로 맡게 하려면 워커에서 clients.claim() 을 불러요.', '개발자 도구에서 등록된 워커를 보고 지울 수 있어요. 옛 캐시 때문에 헷갈리면 먼저 지워 봐요.'],
    sig: 'navigator.serviceWorker.register(scriptURL, options)', params: [['scriptURL', '워커 파일의 주소. 같은 출처여야 해요'], ['options', "{ scope: '/' } 처럼 맡을 범위. 안 줘도 돼요"]], ret: 'ServiceWorkerRegistration 을 주는 프로미스',
    code: `// 워커 파일(sw.js)과 진짜 출처가 있어야 해서 이 창에서는 돌릴 수 없어요
// 페이지 쪽: 워커를 등록해요
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
    .then((reg) => console.log('등록했어요:', reg.scope))
    .catch((e) => console.log('등록하지 못했어요:', e.name));
}

// sw.js 쪽: 설치할 때 첫 화면에 쓸 파일을 캐시에 담아요
self.addEventListener('install', (event) => {
  const files = ['/', '/style.css', '/weather.json'];
  const ready = caches.open('trip-v1').then((cache) => cache.addAll(files));
  event.waitUntil(ready);
});

// 요청이 오면 캐시에 있는 것을 먼저 주고, 없으면 받아 와요
self.addEventListener('fetch', (event) => {
  const hit = caches.match(event.request);
  event.respondWith(hit.then((cached) => cached ?? fetch(event.request)));
});`,
    see: ['cache-api', 'web-worker', 'notification', 'fetch', 'post-message', 'push-api'],
    kw: '서비스 워커 서비스워커 오프라인 PWA 캐시 푸시 백그라운드 sw.js 등록 프로그레시브 웹 앱 설치',
    mdn: 'Web/API/Service_Worker_API',
  },
  {
    id: 'post-message', name: 'postMessage()', ko: '다른 창에 메시지 보내기', cat: 'web', lv: 3, kind: 'method', tok: ['postMessage'],
    easy: 'iframe 이나 window.open 으로 연 창처럼 다른 창에 값을 보내요. 받는 쪽은 message 이벤트로 받아요.',
    pro: "보내는 쪽이 받는 창의 postMessage(값, targetOrigin) 를 불러요. 값은 구조화 복제로 복사돼서 객체와 배열도 그대로 가요. targetOrigin 에 받을 창의 출처를 적으면 그 출처일 때만 전해지고, '*' 는 출처를 가리지 않아요. 받는 쪽은 event.data 로 값을, event.origin 과 event.source 로 보낸 곳을 알아요. 출처가 달라 서로의 DOM 을 만질 수 없는 창끼리도 이것으로는 이야기할 수 있어요.",
    tips: ['받는 쪽에서는 event.origin 이 믿을 만한 출처인지 꼭 확인해요. 아무 사이트나 메시지를 보낼 수 있어요.', "비밀이 담긴 값을 보낼 때는 targetOrigin 에 '*' 대신 정확한 출처를 적어요.", "sandbox 로 갇힌 iframe 이나 file: 페이지처럼 출처가 없는 창에서 오면 event.origin 이 'null' 이에요."],
    sig: 'targetWindow.postMessage(message, targetOrigin)', params: [['message', '보낼 값. 구조화 복제로 복사돼요'], ['targetOrigin', "받을 창의 출처. '*' 면 출처를 가리지 않아요"]], ret: '없음 (undefined)',
    html: '<iframe id="child" title="날씨 창" height="60"></iframe>',
    code: `const child = document.querySelector('#child');
// iframe 안에 넣을 페이지: 받은 날씨를 보여 주고 답을 보내요
child.srcdoc = \`<p id="w">기다리는 중</p>
<script>
  addEventListener('message', (event) => {
    const { city, weather } = event.data;
    document.querySelector('#w').textContent = city + ' ' + weather;
    event.source.postMessage('받았어요: ' + city, '*');
  });
<\\/script>\`;

window.addEventListener('message', (event) => {
  if (event.source !== child.contentWindow) return;
  console.log(event.data, '보낸 곳의 출처:', event.origin);
});

child.addEventListener('load', () => {
  child.contentWindow.postMessage({ city: '제주', weather: '비' }, '*');
});`,
    see: ['event-message', 'broadcast-channel', 'web-worker', 'window-open', 'structured-clone', 'html:iframe', 'message-channel'],
    kw: '포스트메시지 창 사이 통신 iframe 통신 메시지 보내기 크로스 도메인 targetOrigin 부모 창 자식 창 message',
    mdn: 'Web/API/Window/postMessage',
  },
  {
    id: 'broadcast-channel', name: 'BroadcastChannel', ko: '같은 사이트 탭끼리 알리기', cat: 'web', lv: 3, kind: 'class',
    easy: '같은 사이트를 연 여러 탭과 창에 한꺼번에 메시지를 보내요. 한 탭에서 로그아웃하면 다른 탭에도 알릴 때 써요.',
    pro: 'new BroadcastChannel(이름) 으로 채널에 들어가요. postMessage(값) 은 같은 출처에서 같은 이름의 채널을 연 다른 모든 객체에 전하고, 보낸 객체 자신은 받지 않아요. 값은 구조화 복제로 복사되고, 받는 쪽은 message 이벤트의 event.data 로 받아요. 탭, iframe, 워커 사이에 모두 되지만 출처가 다르면 닿지 않아요. 다 쓰면 close() 로 채널에서 나와요.',
    tips: ['보낸 그 객체는 자기 메시지를 받지 않아요. 같은 탭 안에서 시험하려면 채널 객체를 둘 만들어요.', 'localStorage 를 바꿔 storage 이벤트로 알리던 옛 방법보다 간단하고, 값을 문자열로 바꾸지 않아도 돼요.', '다른 탭이 지금 열려 있는지는 알 수 없어요. 답이 필요하면 답할 메시지를 따로 정해요.'],
    sig: 'new BroadcastChannel(name)', params: [['name', '들어갈 채널 이름. 같은 이름끼리 메시지가 오가요']], ret: 'BroadcastChannel 객체',
    html: `<button id="send">날씨 바뀜 알리기</button>
<p id="out">다른 탭의 소식을 기다려요.</p>`,
    code: `// 탭을 둘 여는 대신, 같은 이름의 채널을 둘 열어 주고받아 봐요
const sender = new BroadcastChannel('weather');
const receiver = new BroadcastChannel('weather');
const out = document.querySelector('#out');

receiver.addEventListener('message', (event) => {
  const { city, weather } = event.data;
  out.textContent = \`\${city}: \${weather}\`;
  console.log('받음', event.data);
});

document.querySelector('#send').addEventListener('click', () => {
  sender.postMessage({ city: '제주', weather: '비' });
});
sender.postMessage({ city: '서울', weather: '맑음' });`,
    see: ['post-message', 'event-storage', 'local-storage', 'web-worker', 'structured-clone', 'web-locks'],
    kw: '브로드캐스트 채널 탭 사이 통신 탭 동기화 여러 탭 다른 탭에 알리기 로그아웃 동기화 메시지 채널',
    since: 2022,
    mdn: 'Web/API/BroadcastChannel',
  },
  {
    id: 'intl-display-names', name: 'Intl.DisplayNames', ko: '나라와 언어 이름 읽기', cat: 'web', lv: 3, kind: 'class', tok: ['DisplayNames'],
    easy: "'KR', 'ja' 같은 나라, 언어, 통화의 코드를 '대한민국', '일본어' 처럼 사람이 읽는 이름으로 바꿔 줘요.",
    pro: "new Intl.DisplayNames(로캘, { type }) 의 of(코드) 가 그 언어로 된 이름을 돌려줘요. type 은 'region'(나라), 'language'(언어), 'currency'(통화), 'script'(문자), 'calendar', 'dateTimeField' 가운데 하나이고 꼭 줘야 해요. 모르는 코드는 기본으로 코드를 그대로 돌려주고, fallback: 'none' 이면 undefined 를 줘요. 꼴이 틀린 코드는 RangeError 를 던져요. 이름은 브라우저에 든 자료(CLDR)에서 와서 브라우저마다 조금 다를 수 있어요.",
    tips: ['나라 고르기 목록은 이름을 직접 적지 말고 코드 목록과 이것으로 만들어요. 로캘만 바꾸면 이름도 바뀌어요.', "'en-US' 처럼 지역이 붙은 언어 코드는 '영어(미국)' 처럼 지역까지 읽어 줘요.", '로캘에 navigator.language 를 넣으면 사용자가 고른 언어로 이름을 보여 줘요.'],
    sig: 'new Intl.DisplayNames(locales, options)', params: [['locales', "이름을 쓸 언어. 'ko' 나 ['ko', 'en']"], ['options', "{ type: 'region' } 처럼 코드의 종류. type 은 꼭 줘요"]], ret: 'of(code) 로 이름을 읽는 DisplayNames 객체',
    code: `const regions = new Intl.DisplayNames('ko', { type: 'region' });
console.log(regions.of('KR'), regions.of('JP'), regions.of('FR'));

const languages = new Intl.DisplayNames('ko', { type: 'language' });
console.log(languages.of('en'), languages.of('ja'), languages.of('en-US'));

const money = new Intl.DisplayNames('ko', { type: 'currency' });
console.log(money.of('KRW'), money.of('JPY'), money.of('EUR'));

const english = new Intl.DisplayNames('en', { type: 'region' });
console.log(english.of('KR'));

const strict = new Intl.DisplayNames('ko', {
  type: 'region',
  fallback: 'none',
});
console.log(regions.of('XX'), strict.of('XX'));`,
    see: ['intl-number-format', 'intl-date-time-format', 'intl-list-format', 'intl-collator', 'navigator', 'intl-supported-values'],
    kw: '나라 이름 국가 이름 언어 이름 통화 이름 국가 코드 ISO 지역 이름 국제화 i18n 다국어 번역',
    since: 2021,
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames',
  },
] satisfies JsEntry[]

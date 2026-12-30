// 브라우저 기능: 저장, 주소, 화면 감시처럼 브라우저가 주는 기능
import type { JsEntry } from '../../types'

export default [
  {
    id: 'window', name: 'window', ko: '브라우저 창 전체', cat: 'web', lv: 2, kind: 'api',
    easy: '브라우저 창 하나를 가리키는 객체예요. document, alert, setTimeout 같은 것이 모두 window 에 들어 있어서 window. 을 빼고 써도 돼요.',
    pro: '브라우저에서는 window 가 전역 객체(globalThis)예요. 모듈이 아닌 스크립트의 맨 바깥에서 var 나 함수 선언으로 만든 이름은 window 의 속성이 돼요. let, const, class 로 만든 이름은 되지 않아요. innerWidth 와 innerHeight 는 스크롤 막대까지 넣은 보이는 화면(뷰포트)의 크기예요. scrollY 는 세로로 스크롤한 거리예요. 브라우저 밖(Node 등)에는 window 가 없으니 어디서나 되는 globalThis 를 써요.',
    tips: ['맨 바깥에서 var name = [...] 처럼 쓰면 원래 있던 window.name 과 겹쳐서 문자열로 바뀌어요.', 'id 를 붙인 요소는 window 의 속성으로도 잡히지만, 기대지 말고 querySelector 로 찾아요.', '창 크기는 resize 이벤트가 일어날 때 다시 읽어요.'],
    html: '<p id="size"></p>',
    code: `const size = document.querySelector('#size');
console.log(window.document === document);
console.log(window.setTimeout === setTimeout);

var trip = '제주';
let city = '부산';
console.log(window.trip, window.city);

function show() {
  size.textContent = '창 크기: ' + innerWidth + ' x ' + innerHeight;
}
show();
window.addEventListener('resize', show);`,
    see: ['document', 'location', 'navigator', 'event-resize', 'scope', 'var', 'global-this'],
    kw: '윈도우 전역 객체 globalThis 창 크기 innerWidth innerHeight scrollY',
    mdn: 'Web/API/Window',
  },
  {
    id: 'location', name: 'location', ko: '지금 페이지의 주소', cat: 'web', lv: 2, kind: 'api', tok: ['location', 'reload'],
    easy: '지금 열린 페이지의 주소를 알려 줘요. 주소를 조각조각 읽을 수 있고, 새 주소를 넣으면 그 페이지로 옮겨 가요.',
    pro: 'href 는 주소 전체이고 protocol, host, pathname, search, hash 로 조각을 읽어요. href 에 새 주소를 넣거나 assign() 을 부르면 옮겨 가면서 방문 기록이 남아요. replace() 는 기록을 남기지 않아서 뒤로 가기로 돌아오지 못해요. hash 만 바꾸면 페이지를 다시 불러오지 않고 hashchange 이벤트가 일어나요. reload() 는 지금 페이지를 다시 불러요.',
    tips: ['물음표 뒤의 값은 search 를 직접 자르지 말고 URLSearchParams 로 읽어요.', '로그인을 마치고 돌려보낼 때처럼 뒤로 가기로 돌아오면 안 되는 이동은 replace() 를 써요.', "사용자가 준 주소를 href 에 그대로 넣지 않아요. 'javascript:' 로 시작하면 코드가 돌아가요."],
    html: '',
    code: `console.log('주소 전체:', location.href);
console.log('방식:', location.protocol);
console.log('호스트:', location.host);
console.log('경로:', location.pathname);
console.log('물음표 뒤:', location.search || '없음');
console.log('# 뒤:', location.hash || '없음');

// 아래 줄은 다른 페이지로 옮겨 가요. 이 창에서는 돌리지 않으려고 막아 두었어요
// location.assign('/trips/jeju');`,
    see: ['url', 'url-search-params', 'history', 'window', 'html:a', 'html:attr-href'],
    kw: '새로고침 페이지이동 주소 URL 이동 페이지 이동 리다이렉트 href 쿼리 해시 로케이션 reload replace assign pathname 버튼누르면페이지이동 새로고침버튼',
    mdn: 'Web/API/Window/location',
  },
  {
    id: 'history', name: 'history', ko: '방문 기록 다루기', cat: 'web', lv: 3, kind: 'api', tok: ['history', 'pushState', 'replaceState', 'back', 'forward'],
    easy: '뒤로 가기와 앞으로 가기에 쓰는 방문 기록을 다뤄요. 페이지를 새로 불러오지 않고 주소만 바꿀 수도 있어요.',
    pro: "back(), forward(), go(n) 은 방문 기록을 따라 옮겨 가요. pushState(state, '', url) 은 페이지를 다시 불러오지 않고 기록을 하나 더하면서 주소를 바꿔요. replaceState 는 기록을 더하지 않고 지금 기록을 바꿔요. 주소는 같은 출처 안에서만 바꿀 수 있어요. 뒤로 가기나 앞으로 가기를 하면 popstate 이벤트가 일어나고 event.state 에 넣어 둔 값이 와요. pushState 를 부를 때는 popstate 가 일어나지 않아요.",
    tips: ['pushState 로 바꾼 주소에서 새로 고침하면 서버가 그 주소에도 페이지를 줘야 해요. 아니면 404 가 나요.', 'state 에는 structuredClone 으로 복제되는 값만 넣어요. 함수나 요소를 넣으면 DataCloneError 가 나요.', '페이지를 처음 열 때는 popstate 가 일어나지 않아요. 첫 화면은 location 을 읽어 직접 그려요.'],
    sig: 'history.pushState(state, unused, url)', params: [['state', '이 기록에 붙여 둘 값. popstate 에서 돌려받아요'], ['unused', "쓰이지 않는 자리라서 '' 를 넣어요"], ['url', '바꿀 주소. 같은 출처여야 해요. 안 줘도 돼요']], ret: '없음 (undefined)',
    html: `<button id="next">다음 날</button>
<button id="back">뒤로</button>
<p id="out"></p>`,
    code: `const out = document.querySelector('#out');
function show(day) {
  const name = day ? \`\${day}일째\` : '처음';
  const path = location.pathname + location.search;
  out.textContent = \`\${name} 화면이에요. 주소: \${path}\`;
}
document.querySelector('#next').addEventListener('click', () => {
  const day = (history.state?.day ?? 0) + 1;
  try {
    history.pushState({ day }, '', location.pathname + '?day=' + day);
    show(day);
    console.log('pushState', history.state);
  } catch (e) {
    console.log('이 창에서는 막혀 있어요:', e.name);
  }
});
// 이 예시가 쌓은 기록이 없으면 멈춰서 사이트 밖으로 나가지 않아요
document.querySelector('#back').addEventListener('click', () => {
  if (history.state) history.back();
});
window.addEventListener('popstate', (event) => {
  show(event.state?.day);
  console.log('popstate', event.state);
});
show();`,
    see: ['location', 'url', 'url-search-params', 'structured-clone', 'event-load', 'navigation-api', 'idea-spa', 'msg-history-origin'],
    kw: '히스토리 방문 기록 뒤로 가기 앞으로 가기 replaceState popstate 라우터 SPA 주소 바꾸기 뒤로가기 back forward go',
    mdn: 'Web/API/History_API',
  },
  {
    id: 'navigator', name: 'navigator', ko: '브라우저와 기기 정보', cat: 'web', lv: 2, kind: 'api', tok: ['navigator', 'userAgent', 'hardwareConcurrency', 'deviceMemory', 'maxTouchPoints', 'cookieEnabled'],
    easy: '지금 쓰는 브라우저와 기기에 대해 알려 줘요. 사용자가 고른 언어, 인터넷에 붙어 있는지 같은 것을 읽을 수 있어요.',
    pro: 'language 는 사용자가 가장 먼저 고른 언어 태그(ko-KR 등)이고, languages 는 고른 차례대로 담은 배열이에요. onLine 이 false 면 네트워크가 끊긴 것이지만, true 라고 인터넷이 꼭 되는 것은 아니에요. clipboard, geolocation, serviceWorker 같은 기능도 navigator 아래에 있어요. 휴대폰을 떨게 하는 vibrate() 는 안드로이드의 크롬 계열에서만 돼요. userAgent 문자열은 브라우저가 줄이거나 꾸며 내기도 해서 기능을 가리는 데 믿을 수 없어요.',
    tips: ["기능이 있는지는 userAgent 로 짐작하지 말고 'geolocation' in navigator 처럼 직접 확인해요.", '연결이 바뀌면 window 에서 online 과 offline 이벤트가 일어나요.', 'language 로 첫 화면의 언어를 고르더라도 사용자가 바꿀 수 있게 해 둬요.'],
    html: '<ul id="info"></ul>',
    code: `const info = document.querySelector('#info');
const rows = [
  ['언어', navigator.language],
  ['고른 언어들', navigator.languages.join(', ')],
  ['인터넷 연결', navigator.onLine ? '붙어 있음' : '끊김'],
  ['클립보드 기능', 'clipboard' in navigator ? '있음' : '없음'],
  ['위치 기능', 'geolocation' in navigator ? '있음' : '없음'],
];
for (const [name, value] of rows) {
  const li = document.createElement('li');
  li.textContent = name + ': ' + value;
  info.append(li);
}
console.log(navigator.language, navigator.onLine);
window.addEventListener('offline', () => console.log('연결이 끊겼어요'));
window.addEventListener('online', () => console.log('다시 연결됐어요'));`,
    see: ['window', 'clipboard', 'geolocation', 'match-media', 'intl-date-time-format', 'navigator-language', 'event-online', 'user-agent'],
    kw: '내비게이터 브라우저 정보 언어 userAgent 유저 에이전트 온라인 오프라인 기기 휴대폰 진동 vibrate connection platform',
    mdn: 'Web/API/Navigator',
  },
  {
    id: 'local-storage', name: 'localStorage', ko: '브라우저에 남겨 두기', cat: 'web', lv: 2, kind: 'api', tok: ['localStorage', 'getItem', 'setItem', 'removeItem'],
    easy: '브라우저에 글자를 저장해 둬요. 창을 닫았다 열어도 남아 있어요.',
    pro: '출처(주소의 앞부분)마다 따로 있는 저장소로, 문자열만 담을 수 있고 5MB 쯤까지 들어가요. 읽고 쓰는 동안 다른 코드가 멈추는 동기 방식이에요. 객체는 JSON.stringify 로 바꿔 넣고 JSON.parse 로 꺼내요.',
    tips: ['숫자를 넣어도 꺼내면 문자열이에요.', '비밀번호나 토큰처럼 지켜야 하는 것은 넣지 않아요. 페이지의 모든 스크립트가 읽을 수 있어요.', '사생활 보호 모드이거나 저장 공간이 꽉 차면 오류가 날 수 있어요.'],
    sig: 'localStorage.setItem(key, value)', params: [['key', '꺼낼 때 쓸 이름'], ['value', '저장할 문자열']], ret: 'getItem 은 저장한 문자열, 없으면 null',
    html: '',
    code: `const count = Number(localStorage.getItem('visits') ?? 0) + 1;
localStorage.setItem('visits', count);
console.log(count + '번째 실행이에요');

localStorage.setItem('user', JSON.stringify({ name: '봄' }));
const user = JSON.parse(localStorage.getItem('user'));
console.log(user.name);`,
    see: ['session-storage', 'json-stringify', 'json-parse', 'cookie', 'msg-quota'],
    kw: '저장 로컬스토리지 기억 유지 웹 스토리지 데이터저장 새로고침하면사라져요 새로고침하면초기화돼요 새로고침해도남아있게',
    mdn: 'Web/API/Window/localStorage',
  },
  {
    id: 'session-storage', name: 'sessionStorage', ko: '탭 동안만 남겨 두기', cat: 'web', lv: 2, kind: 'api',
    easy: 'localStorage 처럼 브라우저에 글자를 저장하지만, 탭을 닫으면 지워져요. 새로 고침을 해도 남아 있어요.',
    pro: '탭(최상위 창) 하나와 출처마다 따로 있는 저장소예요. 같은 사이트라도 탭이 다르면 서로 보지 못하고, 탭을 복제하면 그때의 값이 복사돼요. 새로 고침하거나 같은 탭에서 다른 페이지에 갔다 와도 남아 있어요. 쓰는 법은 localStorage 와 같아서 setItem, getItem, removeItem, clear 를 쓰고 문자열만 담겨요.',
    tips: ['여러 단계로 나뉜 폼처럼 이 탭에서만 잠깐 기억할 값에 알맞아요.', '창을 닫았다 열어도 남겨야 하면 localStorage 를 써요.', '숫자를 넣어도 꺼내면 문자열이에요. Number() 로 바꿔서 계산해요.'],
    sig: 'sessionStorage.setItem(key, value)', params: [['key', '꺼낼 때 쓸 이름'], ['value', '저장할 문자열']], ret: 'getItem 은 저장한 문자열, 없으면 null',
    html: '',
    code: `const runs = Number(sessionStorage.getItem('runs') ?? 0) + 1;
sessionStorage.setItem('runs', runs);
console.log('이 탭에서 ' + runs + '번째 실행이에요');

sessionStorage.setItem('draft', JSON.stringify({ city: '제주', days: 3 }));
const draft = JSON.parse(sessionStorage.getItem('draft'));
console.log(draft.city, draft.days);

sessionStorage.removeItem('draft');
console.log(sessionStorage.getItem('draft'));
console.log(sessionStorage.length);`,
    see: ['local-storage', 'cookie', 'json-stringify', 'json-parse'],
    kw: '세션 스토리지 임시 저장 탭 저장 웹 스토리지',
    mdn: 'Web/API/Window/sessionStorage',
  },
  {
    id: 'cookie', name: 'document.cookie', ko: '쿠키 읽고 쓰기', cat: 'web', lv: 2, kind: 'api', tok: ['cookie'],
    easy: '쿠키는 브라우저가 사이트마다 저장해 두는 작은 글이에요. 그 사이트에 요청을 보낼 때마다 함께 실려 가서 로그인 같은 상태를 기억해요.',
    pro: "document.cookie 에 '이름=값' 을 넣으면 그 쿠키 하나만 더하거나 바꿔요. 읽으면 'a=1; b=2' 처럼 이 페이지에 보이는 쿠키가 한 줄로 와요. max-age(초)나 expires 가 없으면 브라우저를 닫을 때 지워지고, max-age=0 을 주면 바로 지워져요. 같은 사이트로 가는 요청마다 실려 가니 작게 써요(하나에 4KB 쯤). 서버가 HttpOnly 를 붙인 쿠키는 JS 로 읽을 수 없어요.",
    tips: ['값에 한글, 띄어쓰기, 세미콜론이 있으면 encodeURIComponent 로 바꿔 넣어요.', 'path=/ 를 주지 않으면 지금 페이지가 있는 경로 아래에서만 보여요.', '로그인 정보는 서버가 HttpOnly, Secure, SameSite 를 붙여 주는 쿠키로 다뤄요.'],
    html: '',
    code: `document.cookie = 'city=jeju; max-age=3600; path=/';
document.cookie = 'memo=' + encodeURIComponent('우산 챙기기');
console.log(document.cookie);

const cookies = Object.fromEntries(
  document.cookie.split('; ').map((pair) => pair.split('='))
);
console.log(cookies.city);
console.log(decodeURIComponent(cookies.memo));

document.cookie = 'memo=; max-age=0';
console.log(document.cookie);`,
    see: ['local-storage', 'session-storage', 'encode-uri-component', 'fetch-options', 'document', 'idea-cookie-session', 'cookie-store', 'storage-access'],
    kw: '쿠키 저장 세션 로그인 HttpOnly 만료 max-age expires SameSite',
    mdn: 'Web/API/Document/cookie',
  },
  {
    id: 'url', name: 'URL', ko: '주소 나눠 읽기', cat: 'web', lv: 2, kind: 'class',
    easy: '주소 글자를 조각으로 나눠 읽고 바꿀 수 있게 해 줘요. 글자를 직접 자르는 것보다 안전하고 정확해요.',
    pro: '주소를 표준 규칙대로 풀어서 protocol, hostname, pathname, search, hash 같은 속성으로 나눠요. 속성을 바꾸면 href 가 알맞게 다시 만들어지고, 한글처럼 주소에 그대로 못 쓰는 글자는 퍼센트 인코딩돼요. 둘째 인수로 기준 주소를 주면 상대 주소도 풀어요. 풀 수 없는 주소면 TypeError 를 던지니 try...catch 로 감싸거나 URL.canParse() 로 먼저 확인해요.',
    tips: ["new URL('/trips') 처럼 상대 주소만 주면 오류가 나요. 기준 주소를 둘째 인수로 함께 줘요.", '물음표 뒤의 값은 url.searchParams 로 읽고 바꿔요.', "사용자가 준 주소는 protocol 이 'https:' 인지 확인한 뒤에 링크로 써요."],
    sig: 'new URL(url, base)', params: [['url', '풀어 볼 주소'], ['base', '상대 주소를 풀 때 기준이 되는 주소. 안 줘도 돼요']], ret: '조각을 읽고 바꿀 수 있는 URL 객체',
    code: `const url = new URL('https://example.com/trips/jeju?day=2#weather');
console.log(url.protocol, url.hostname);
console.log(url.pathname);
console.log(url.search, url.hash);
console.log(url.searchParams.get('day'));

url.pathname = '/trips/부산';
url.hash = '';
console.log(url.href);

const photo = new URL('photos/sea.png', 'https://example.com/trips/');
console.log(photo.href);

console.log(URL.canParse('/trips'));
console.log(URL.canParse('/trips', 'https://example.com'));`,
    see: ['url-search-params', 'location', 'encode-uri-component', 'fetch', 'html:attr-href', 'url-can-parse', 'url-pattern'],
    kw: '주소 파싱 쿼리 경로 도메인 호스트 상대 주소 절대 주소 URL 객체 hostname pathname origin',
    mdn: 'Web/API/URL',
  },
  {
    id: 'url-search-params', name: 'URLSearchParams', ko: '물음표 뒤의 값 다루기', cat: 'web', lv: 2, kind: 'class', tok: ['URLSearchParams', 'searchParams'],
    easy: '주소의 물음표 뒤에 붙는 이름=값 묶음을 읽고 고쳐요. 한글이나 띄어쓰기도 알아서 주소에 맞게 바꿔 줘요.',
    pro: "'?a=1&b=2' 같은 문자열, 객체, [이름, 값] 배열로 만들어요. get 은 첫 값을, getAll 은 같은 이름의 값을 모두 배열로 줘요. set 은 바꾸고, append 는 같은 이름으로 하나 더 붙여요. toString() 은 물음표 없이 인코딩된 문자열을 주는데, 띄어쓰기는 %20 이 아니라 + 가 돼요. URL 객체의 searchParams 를 고치면 그 URL 의 search 도 함께 바뀌어요.",
    tips: ['값은 늘 문자열이에요. 숫자로 쓰려면 Number() 로 바꿔요.', '없는 이름을 get 하면 null 이에요. 있는지만 보려면 has 를 써요.', 'fetch 의 body 에 넣으면 폼을 보낸 것처럼 application/x-www-form-urlencoded 로 가요.'],
    sig: 'new URLSearchParams(init)', params: [['init', "'?city=jeju' 같은 문자열, 객체, [이름, 값] 배열. 안 줘도 돼요"]], ret: 'URLSearchParams 객체',
    code: `const params = new URLSearchParams('?city=제주&day=2');
console.log(params.get('city'));
console.log(params.get('day'), typeof params.get('day'));
console.log(params.has('date'), params.get('date'));

params.set('day', 3);
params.append('pack', '우산');
params.append('pack', '물병');
console.log(params.getAll('pack'));
console.log(params.toString());

const query = new URLSearchParams({ city: '강릉', note: '눈 와요' });
console.log('?' + query);`,
    see: ['url', 'location', 'form-data', 'encode-uri-component', 'fetch-options'],
    kw: '쿼리 스트링 쿼리 파라미터 검색 조건 주소 값 searchParams query string',
    mdn: 'Web/API/URLSearchParams',
  },
  {
    id: 'form-data', name: 'FormData', ko: '폼 값 모으기', cat: 'web', lv: 2, kind: 'class',
    easy: '폼 안의 입력 칸 값을 이름표와 함께 한꺼번에 모아요. 모은 것을 fetch 로 그대로 보낼 수도 있어요.',
    pro: 'new FormData(form) 은 name 이 있는 칸의 값만 모아요. 체크하지 않은 체크 상자와 disabled 인 칸은 빠지고, 파일 칸의 값은 File 객체로 들어가요. get 은 첫 값, getAll 은 같은 이름의 값을 모두 배열로 줘요. fetch 의 body 에 넣으면 multipart/form-data 로 보내져요. 경계(boundary)가 든 Content-Type 은 브라우저가 알아서 붙여요.',
    tips: ['name 속성이 없는 칸은 모이지 않아요. id 만 붙이면 빠져요.', 'fetch 로 보낼 때 Content-Type 을 직접 적지 않아요. 경계 값이 빠져서 서버가 읽지 못해요.', 'Object.fromEntries(data) 로 객체를 만들면 같은 이름의 값은 마지막 것만 남아요.'],
    sig: 'new FormData(form)', params: [['form', '값을 모을 form 요소. 안 주면 빈 FormData 가 돼요']], ret: 'FormData 객체',
    html: `<form id="trip">
  <label>도시 <input name="city" value="제주"></label>
  <label>며칠 <input name="days" type="number" value="3"></label>
  <p>
    <label><input type="checkbox" name="pack" value="우산" checked> 우산</label>
    <label><input type="checkbox" name="pack" value="모자"> 모자</label>
    <label><input type="checkbox" name="pack" value="물병" checked> 물병</label>
  </p>
  <button>보내기</button>
</form>`,
    code: `const form = document.querySelector('#trip');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  console.log(data.get('city'), data.get('days'));
  console.log(data.getAll('pack'));
  console.log(Object.fromEntries(data));
});
// 열자마자 결과가 보이게 한 번 보내 봐요
form.requestSubmit();`,
    see: ['event-submit', 'prevent-default', 'fetch-options', 'url-search-params', 'html:form', 'html:attr-name', 'event-formdata', 'radio-node-list'],
    kw: '폼 데이터 폼 값 모으기 전송 multipart 파일 올리기 submit 폼데이터',
    mdn: 'Web/API/FormData',
  },
  {
    id: 'alert', name: 'alert() · confirm() · prompt()', ko: '알림 창 띄우기', cat: 'web', lv: 1, kind: 'func', manual: true,
    easy: '브라우저가 만들어 주는 작은 창이에요. alert 는 알리고, confirm 은 예와 아니오를 묻고, prompt 는 글자를 받아요.',
    pro: '창이 떠 있는 동안 페이지의 JS 가 멈추는 동기 방식이에요. 꾸밀 수 없고, 사용자가 창을 더 띄우지 못하게 막으면 조용히 무시돼요. 실제 서비스에서는 dialog 요소나 직접 만든 창을 써요.',
    tips: ['prompt 는 늘 문자열을 줘요. 숫자로 쓰려면 Number() 로 바꿔요.', '취소를 누르면 confirm 은 false, prompt 는 null 을 줘요.', '연습과 확인용으로만 쓰고 서비스에는 dialog 를 써요.'],
    sig: 'alert(message)', params: [['message', '창에 보일 글자']], ret: 'alert 는 없음, confirm 은 true 나 false, prompt 는 적은 글자 또는 null',
    html: '',
    code: `alert('안녕하세요!');

const ok = confirm('여행 일정을 저장할까요?');
console.log(ok);

const name = prompt('이름이 뭐예요?', '봄');
console.log(name);`,
    see: ['html:dialog', 'dialog-show-modal', 'console-log'],
    kw: '경고창 팝업 확인 입력 받기 메시지 팝업창 알림',
    mdn: 'Web/API/Window/alert',
  },
  {
    id: 'intersection-observer', name: 'IntersectionObserver', ko: '보이는지 지켜보기', cat: 'web', lv: 3, kind: 'class', tok: ['IntersectionObserver', 'isIntersecting', 'rootMargin', 'intersectionRatio'],
    easy: '요소가 화면에 들어오거나 나갈 때 알려 줘요. 스크롤하다 닿은 그림을 그때 불러오거나, 글을 서서히 보여 줄 때 써요.',
    pro: 'observe(el) 로 지켜볼 요소를 더해요. 보이는 정도가 threshold 를 넘나들 때마다 콜백이 IntersectionObserverEntry 배열을 받아요. isIntersecting 은 threshold 의 가장 작은 값만큼 겹쳤는지를 알려 줘요. 안 주면 조금만 겹쳐도 true 예요. intersectionRatio 는 얼마나 보이는지(0~1)예요. root 를 안 주면 브라우저 화면(뷰포트)을 기준으로 보고, rootMargin 으로 그 테두리를 넓히거나 좁혀요. 스크롤 이벤트에서 위치를 계속 재는 것보다 가벼워요.',
    tips: ['처음 observe 할 때도 콜백이 불려요. 안 보이는 요소는 isIntersecting 이 false 로 와요.', '그림을 늦게 불러오기만 할 거면 img 에 loading="lazy" 를 주는 것으로 충분해요.', '한 번만 알면 되는 요소는 unobserve 로 그만 지켜봐요.'],
    sig: 'new IntersectionObserver(callback, options)', params: [['callback(entries, observer)', '보이는 정도가 바뀌면 불리는 함수'], ['options', '{ root, rootMargin, threshold } 설정. 안 줘도 돼요']], ret: '지켜보는 객체. observe(el) 로 시작해요',
    html: `<div id="box">
  <p class="card">서울 맑음</p>
  <p class="card">부산 흐림</p>
  <p class="card">제주 비</p>
  <p class="card">강릉 눈</p>
  <p class="card">전주 맑음</p>
</div>`,
    css: `#box {
  height: 120px;
  overflow: auto;
  padding: 0 8px;
  border: 1px solid #ccd;
}
.card {
  margin: 8px 0;
  padding: 12px;
  border-radius: 8px;
  background: #eef0f6;
  transition: background 0.3s;
}
.card.seen { background: #ffd65a; }`,
    code: `const box = document.querySelector('#box');

const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    entry.target.classList.toggle('seen', entry.isIntersecting);
    console.log(entry.target.textContent, entry.isIntersecting);
  }
}, { root: box });

for (const card of document.querySelectorAll('.card')) {
  observer.observe(card);
}`,
    see: ['get-bounding-client-rect', 'event-scroll', 'mutation-observer', 'resize-observer', 'class-list', 'html:attr-loading', 'make-back-to-top', 'msg-type-node'],
    kw: '인터섹션 옵저버 스크롤 감지 화면 진입 지연 로딩 lazy load 무한 스크롤 보이면 observe unobserve disconnect 스크롤내리면나타나기 스크롤하면나타나기',
    mdn: 'Web/API/IntersectionObserver',
  },
  {
    id: 'mutation-observer', name: 'MutationObserver', ko: '요소 변화 지켜보기', cat: 'web', lv: 3, kind: 'class',
    easy: '요소에 자식이 더해지거나 빠질 때, 속성이나 글자가 바뀔 때 알려 줘요. 다른 코드가 화면을 바꾸는 것을 따라가야 할 때 써요.',
    pro: 'observe(target, options) 로 지켜보기 시작해요. options 에는 childList, attributes, characterData 가운데 하나 이상을 true 로 줘요. subtree: true 면 자손까지 지켜봐요. 콜백은 바뀔 때마다 바로 불리지 않아요. 하던 코드가 끝난 뒤 마이크로태스크에서, 그동안 모인 MutationRecord 배열을 한 번에 받아요. attributeOldValue 를 주면 바뀌기 전 값도 담겨요. disconnect() 로 그만 지켜봐요.',
    tips: ['콜백 안에서 지켜보는 요소를 또 바꾸면 끝없이 불릴 수 있어요. 조건을 걸어 막아요.', '내 코드가 바꾸는 것이라면 바꾸는 그 자리에서 처리하는 편이 쉬워요.', '여러 번 바꿔도 콜백은 한 번에 모아서 불려요. records 를 모두 돌아봐요.'],
    sig: 'new MutationObserver(callback)', params: [['callback(records, observer)', '바뀐 기록을 모아서 받는 함수']], ret: 'MutationObserver 객체',
    html: `<button id="add">준비물 더하기</button>
<ul id="list">
  <li>우산</li>
</ul>`,
    code: `const list = document.querySelector('#list');
const items = ['우산', '충전기', '물병', '지도', '모자'];

const observer = new MutationObserver((records) => {
  console.log('기록 ' + records.length + '개를 한 번에 받았어요');
  for (const record of records) {
    console.log('더해진 줄:', record.addedNodes[0].textContent);
  }
});
observer.observe(list, { childList: true });

function add() {
  const li = document.createElement('li');
  li.textContent = items[list.children.length % items.length];
  list.append(li);
}
document.querySelector('#add').addEventListener('click', add);
add();
add();`,
    see: ['append', 'create-element', 'intersection-observer', 'resize-observer', 'microtask'],
    kw: '뮤테이션 옵저버 DOM 변화 감지 바뀜 감지 자식 추가 속성 변경 observe disconnect takeRecords',
    mdn: 'Web/API/MutationObserver',
  },
  {
    id: 'resize-observer', name: 'ResizeObserver', ko: '요소 크기 지켜보기', cat: 'web', lv: 3, since: 2020, kind: 'class',
    easy: '요소의 크기가 바뀔 때마다 알려 줘요. 창 크기가 아니라 요소 하나하나의 크기를 지켜볼 수 있어요.',
    pro: 'observe(el) 로 지켜보면 처음 한 번과 크기가 바뀔 때마다 콜백이 ResizeObserverEntry 배열을 받아요. contentRect 는 padding 과 border 를 뺀 내용 상자의 크기예요. borderBoxSize 와 contentBoxSize 는 inlineSize 와 blockSize 를 담은 배열이에요. 레이아웃을 마친 뒤 그리기 전에 불려서, 그 안에서 고친 스타일이 같은 화면에 반영돼요. window 의 resize 와 달리 창은 그대로인데 요소만 바뀌어도 알려 줘요.',
    tips: ['콜백 안에서 지켜보는 요소의 크기를 또 바꾸면 ResizeObserver loop 오류가 날 수 있어요.', '크기에 따라 모양만 바꿀 거라면 CSS 의 @container 가 더 간단해요.', '다 쓴 요소는 unobserve 나 disconnect 로 그만 지켜봐요.'],
    sig: 'new ResizeObserver(callback)', params: [['callback(entries, observer)', '크기가 바뀌면 불리는 함수']], ret: 'ResizeObserver 객체',
    html: `<div id="box">오른쪽 아래 모서리를 끌어 보세요</div>
<p id="out">내용 크기:</p>`,
    css: `#box {
  width: 200px;
  height: 60px;
  padding: 8px;
  overflow: auto;
  resize: both;
  border: 2px solid #3451c6;
  border-radius: 8px;
}`,
    code: `const box = document.querySelector('#box');
const out = document.querySelector('#out');

const observer = new ResizeObserver((entries) => {
  for (const entry of entries) {
    const width = Math.round(entry.contentRect.width);
    const height = Math.round(entry.contentRect.height);
    out.textContent = '내용 크기: ' + width + ' x ' + height;
    console.log(width, height);
  }
});
observer.observe(box);

// 창 크기는 그대로 두고 상자만 넓혀 봐요
setTimeout(() => {
  box.style.width = '240px';
}, 1000);`,
    see: ['event-resize', 'get-bounding-client-rect', 'intersection-observer', 'mutation-observer', 'css:resize', 'css:at-container', 'msg-resize-loop'],
    kw: '리사이즈 옵저버 크기 변화 감지 요소 크기 너비 높이 반응형 observe unobserve disconnect',
    mdn: 'Web/API/ResizeObserver',
  },
  {
    id: 'match-media', name: 'matchMedia()', ko: '미디어 쿼리 확인', cat: 'web', lv: 2, kind: 'func',
    easy: 'CSS 의 미디어 쿼리가 지금 맞는지 JS 에서 알아봐요. 화면이 좁은지, 어두운 테마를 쓰는지에 따라 다르게 일할 때 써요.',
    pro: '돌려받는 MediaQueryList 의 matches 가 지금 맞는지 알려 주고, media 에는 쿼리 문자열이 들어 있어요. 나중에 맞고 안 맞음이 바뀌면 change 이벤트가 일어나요. resize 이벤트로 창 크기를 계속 재는 것보다, 조건이 바뀔 때만 불려서 가벼워요. CSS 의 @media 와 문법이 같아서 (prefers-color-scheme: dark), (hover: hover) 같은 조건도 쓸 수 있어요.',
    tips: ["괄호를 빼먹지 않아요. 'max-width: 600px' 가 아니라 '(max-width: 600px)' 예요.", "옛 코드의 addListener 는 이제는 쓰지 않아요. addEventListener('change', …) 를 써요.", '모양만 바꿀 거라면 CSS 의 @media 로 충분해요. 동작이 달라져야 할 때 JS 를 써요.'],
    sig: 'matchMedia(query)', params: [['query', "'(max-width: 600px)' 처럼 CSS 의 @media 뒤에 쓰는 조건"]], ret: 'matches 와 change 이벤트가 있는 MediaQueryList',
    html: `<p id="width"></p>
<p id="theme"></p>`,
    code: `const wide = matchMedia('(min-width: 400px)');
const dark = matchMedia('(prefers-color-scheme: dark)');
console.log(wide.media, wide.matches);
console.log(dark.matches);

function show() {
  const width = document.querySelector('#width');
  const theme = document.querySelector('#theme');
  width.textContent = wide.matches ? '넓은 화면이에요' : '좁은 화면이에요';
  theme.textContent = dark.matches ? '어두운 테마를 써요' : '밝은 테마를 써요';
}
show();
wide.addEventListener('change', (event) => {
  console.log('넓은 화면:', event.matches);
  show();
});
dark.addEventListener('change', show);`,
    see: ['css:at-media', 'css:mq-width', 'css:mq-prefers-color-scheme', 'event-resize', 'window'],
    kw: '미디어 쿼리 반응형 다크 모드 어두운 테마 화면 크기 감지 prefers-color-scheme',
    mdn: 'Web/API/Window/matchMedia',
  },
  {
    id: 'clipboard', name: 'navigator.clipboard', ko: '복사하고 붙여넣기', cat: 'web', lv: 2, kind: 'api', manual: true, async: true, tok: ['clipboard', 'writeText', 'readText'],
    easy: '글자를 클립보드에 복사하거나 클립보드의 글자를 읽어 와요. 복사 단추를 만들 때 써요.',
    pro: 'writeText(text) 와 readText() 는 프로미스를 돌려줘요. https 나 localhost 같은 보안 맥락에서만 있어요. 브라우저에 따라 사용자가 단추를 누른 때처럼 직접 한 동작 안에서만 돼요. 읽기는 사생활과 이어져서 브라우저가 허락을 묻거나 붙여넣기 메뉴를 띄워요. 크롬에서는 iframe 안이면 바깥 페이지가 allow="clipboard-write" 처럼 권한을 열어 줘야 해요.',
    tips: ['페이지를 열자마자 복사하면 브라우저에 따라 막혀요. click 리스너 안에서 불러요.', 'await 로 기다리고 try...catch 로 실패를 받아요. 안 되면 글자를 보여 주고 직접 복사하게 해요.', "옛 코드의 document.execCommand('copy') 는 이제는 쓰지 않아요."],
    sig: 'navigator.clipboard.writeText(text)', params: [['text', '복사할 글자']], ret: '복사를 마치면 이행하는 프로미스. readText 는 읽은 글자를 주는 프로미스',
    html: `<p id="text">내일 제주는 비, 18도예요. 우산을 챙겨요.</p>
<button id="copy">복사하기</button>
<p><textarea placeholder="여기에 붙여 넣어 보세요"></textarea></p>`,
    code: `const text = document.querySelector('#text').textContent;

document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(text);
    console.log('복사했어요:', text);
  } catch (e) {
    console.log('이 창에서는 막혀 있어요:', e.name);
  }
});`,
    see: ['navigator', 'event-clipboard', 'async-function', 'try-catch', 'event-click', 'clipboard-item', 'web-share', 'make-copy-button'],
    kw: '클립보드 복사 붙여넣기 copy paste 복사 단추 writeText readText',
    mdn: 'Web/API/Clipboard_API',
  },
  {
    id: 'geolocation', name: 'navigator.geolocation', ko: '지금 위치 알아내기', cat: 'web', lv: 3, kind: 'api', manual: true, tok: ['geolocation', 'getCurrentPosition', 'watchPosition', 'clearWatch'],
    easy: '사용자의 허락을 받아 지금 있는 곳의 위도와 경도를 알아내요. 가까운 곳의 날씨나 지도를 보여 줄 때 써요.',
    pro: 'getCurrentPosition(success, error, options) 은 위치를 한 번 알아내요. watchPosition 은 움직일 때마다 알려 주고, clearWatch 로 멈춰요. 성공하면 position.coords 에 latitude, longitude, accuracy(미터)가 담겨요. 사용자가 거절하거나, 위치를 못 찾거나, 시간이 넘으면 error 콜백이 code 1, 2, 3 을 받아요. https 나 localhost 같은 보안 맥락에서만 돼요. iframe 안에서는 바깥 페이지가 allow="geolocation" 을 줘야 해요.',
    tips: ['페이지를 열자마자 묻지 말고, 사용자가 위치 단추를 눌렀을 때 물어요.', '거절당해도 쓸 수 있게 도시를 직접 고르는 길을 함께 둬요.', '{ enableHighAccuracy: true } 는 더 정확하지만 느리고 배터리를 더 써요.'],
    sig: 'navigator.geolocation.getCurrentPosition(success, error, options)', params: [['success(position)', '위치를 알아내면 불리는 함수'], ['error(err)', '거절하거나 실패하면 불리는 함수. 안 줘도 돼요'], ['options', '{ enableHighAccuracy, timeout, maximumAge } 설정. 안 줘도 돼요']], ret: '없음 (undefined). 결과는 콜백으로 와요',
    html: `<button id="where">내 위치 찾기</button>
<p id="out"></p>`,
    code: `const out = document.querySelector('#out');

document.querySelector('#where').addEventListener('click', () => {
  out.textContent = '찾는 중이에요';
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude, accuracy } = position.coords;
      const where = \`\${latitude.toFixed(3)}, \${longitude.toFixed(3)}\`;
      out.textContent = \`\${where} (오차 \${Math.round(accuracy)}m)\`;
      console.log(latitude, longitude);
    },
    (err) => {
      out.textContent = '위치를 알 수 없어요';
      console.log('이 창에서는 막혀 있어요:', err.code, err.message);
    },
    { timeout: 10000 },
  );
});`,
    see: ['navigator', 'callback', 'clipboard', 'promise', 'permissions-api'],
    kw: '위치 GPS 위도 경도 현재 위치 지오로케이션 내 위치 좌표 지도 위치정보 위치가져오기 현재위치',
    mdn: 'Web/API/Geolocation_API',
  },
  {
    id: 'crypto-random-uuid', name: 'crypto.randomUUID()', ko: '겹치지 않는 id 만들기', cat: 'web', lv: 2, kind: 'method', tok: ['randomUUID'],
    easy: '겹칠 일이 거의 없는 긴 id 를 만들어 줘요. 목록에 새 항목을 더할 때 붙일 이름표로 써요.',
    pro: "'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx' 꼴로 된 36자의 UUID 버전 4 문자열을 돌려줘요. 암호학적으로 안전한 난수로 만들어서 겹칠 확률은 무시해도 될 만큼 작아요. https 나 localhost 같은 보안 맥락에서만 있어요. 숫자 난수가 필요하면 crypto.getRandomValues(배열) 를 쓰는데, 이것은 보안 맥락이 아니어도 돼요.",
    tips: ['Math.random() 은 예측할 수 있어서 토큰이나 비밀번호에 쓰지 않아요.', 'http 로 연 페이지에는 randomUUID 가 없어요. 있는지 먼저 확인해요.', '차례대로 세는 짧은 번호가 필요하면 숫자를 하나씩 올려 써요.'],
    sig: 'crypto.randomUUID()', ret: '36자의 UUID 문자열',
    code: `if (crypto.randomUUID) {
  const id = crypto.randomUUID();
  console.log(id);
  console.log(id.length, id[14]);

  const trips = [
    { id: crypto.randomUUID(), city: '제주' },
    { id: crypto.randomUUID(), city: '부산' },
  ];
  console.log(trips[0].id === trips[1].id);
} else {
  console.log('이 창에서는 쓸 수 없어요. https 나 localhost 에서 열어요.');
}

const dice = crypto.getRandomValues(new Uint8Array(3));
console.log(dice);`,
    see: ['get-random-values', 'math-random', 'map', 'local-storage', 'array-find', 'make-random-id'],
    kw: 'UUID 고유 아이디 id 만들기 랜덤 난수 식별자 유니크 키 getRandomValues',
    since: 2022,
    mdn: 'Web/API/Crypto/randomUUID',
  },
  {
    id: 'encode-uri-component', name: 'encodeURIComponent()', ko: '주소용 글자로 바꾸기', cat: 'web', lv: 2, kind: 'func', tok: ['encodeURIComponent', 'decodeURIComponent'],
    easy: '한글, 띄어쓰기, & 같은 글자를 주소에 넣어도 되는 %XX 꼴로 바꿔요. decodeURIComponent 는 거꾸로 원래 글자로 되돌려요.',
    pro: "글자를 UTF-8 바이트로 바꾼 뒤 영문자, 숫자, - _ . ! ~ * ' ( ) 를 뺀 나머지를 %XX 로 바꿔요. / ? & = # 도 바뀌어서 주소의 한 조각(값 하나)에 넣기 알맞아요. encodeURI 는 주소 전체에 쓰는 것이라 / ? & = # 를 그대로 둬요. decodeURIComponent 는 % 뒤가 올바르지 않으면 URIError 를 던져요.",
    tips: ['물음표 뒤를 만들 때는 URLSearchParams 를 쓰면 알아서 바꿔 줘요.', '이미 바꾼 글자를 또 바꾸면 % 가 %25 가 되어 두 번 바뀌어요.', '폼이 보낸 값의 + 는 decodeURIComponent 로 띄어쓰기가 되지 않아요.'],
    sig: 'encodeURIComponent(text)', params: [['text', '주소의 한 조각에 넣을 글자']], ret: '바꾼 문자열',
    code: `const city = '제주 & 우도';
const encoded = encodeURIComponent(city);
console.log(encoded);
console.log(decodeURIComponent(encoded));

const path = '/trips/제주?day=1&rain=yes';
console.log(encodeURI(path));
console.log(encodeURIComponent(path));

try {
  decodeURIComponent('100%');
} catch (e) {
  console.log(e.name);
}`,
    see: ['url-search-params', 'url', 'cookie', 'atob-btoa', 'fetch'],
    kw: '인코딩 디코딩 URL 인코딩 퍼센트 인코딩 encodeURI decodeURI 주소 한글 깨짐 escape',
    mdn: 'Web/JavaScript/Reference/Global_Objects/encodeURIComponent',
  },
  {
    id: 'atob-btoa', name: 'atob() · btoa()', ko: 'Base64 로 바꾸고 풀기', cat: 'web', lv: 3, kind: 'func', tok: ['atob', 'btoa'],
    easy: 'btoa 는 글자를 영문자, 숫자, +, /, = 만으로 된 Base64 꼴로 바꾸고, atob 는 그것을 원래 글자로 되돌려요.',
    pro: 'btoa 는 문자열의 글자 하나를 한 바이트로 보고 Base64 로 바꿔요. 그래서 코드 값이 255 를 넘는 한글 같은 글자를 넣으면 InvalidCharacterError 가 나요. 한글은 TextEncoder 로 UTF-8 바이트를 만든 뒤 바꾸고, 되돌릴 때는 TextDecoder 로 읽어요. Base64 는 꼴만 바꾼 것이라 누구나 되돌릴 수 있고, 결과는 원래보다 3분의 1쯤 길어져요.',
    tips: ['Base64 는 암호가 아니에요. 비밀번호를 감추는 데 쓰지 않아요.', '주소에 넣을 때는 + / = 가 걸리니 encodeURIComponent 로 한 번 더 바꿔요.', 'atob 에 Base64 가 아닌 글자를 넣어도 InvalidCharacterError 가 나요.'],
    sig: 'btoa(text)', params: [['text', '글자마다 코드 값이 0~255 인 문자열']], ret: 'btoa 는 Base64 문자열, atob 는 되돌린 문자열',
    code: `const encoded = btoa('Jeju 18');
console.log(encoded);
console.log(atob(encoded));

try {
  btoa('제주');
} catch (e) {
  console.log(e.name);
}

const bytes = new TextEncoder().encode('제주 맑음');
const base64 = btoa(String.fromCharCode(...bytes));
console.log(base64);

const back = Uint8Array.from(atob(base64), (ch) => ch.charCodeAt(0));
console.log(new TextDecoder().decode(back));`,
    see: ['idea-base64', 'encode-uri-component', 'blob-file', 'string-code-point', 'url', 'uint8-base64'],
    kw: 'base64 베이스64 인코딩 디코딩 TextEncoder TextDecoder 바이트 data URL',
    mdn: 'Web/API/Window/btoa',
  },
  {
    id: 'blob-file', name: 'Blob · File', ko: '파일 같은 덩어리', cat: 'web', lv: 3, kind: 'class', tok: ['Blob', 'File'],
    easy: 'Blob 은 글자나 바이트를 파일처럼 담은 덩어리예요. File 은 여기에 이름과 날짜가 붙은 것이고, 사용자가 고른 파일이 File 로 와요.',
    pro: 'new Blob(parts, { type }) 은 문자열, ArrayBuffer, 다른 Blob 을 이어 붙여 만들어요. size 는 바이트 수, type 은 MIME 형식이에요. 안의 내용은 text(), arrayBuffer() 처럼 프로미스로 읽고 slice() 로 잘라요. File 은 Blob 을 이어받아 name 과 lastModified 를 더한 것이에요. URL.createObjectURL(blob) 로 만든 blob: 주소는 링크나 img 에 쓸 수 있어요. 다 쓰면 URL.revokeObjectURL 로 풀어야 메모리가 돌아와요.',
    tips: ['blob: 주소는 페이지를 닫을 때까지 메모리를 잡고 있어요. 다 쓰면 revokeObjectURL 로 풀어요.', 'size 는 글자 수가 아니라 바이트 수예요. 한글 한 글자는 UTF-8 로 3바이트예요.', 'input type="file" 로 고른 파일은 input.files 에 File 로 들어 있어요.'],
    sig: 'new Blob(parts, options)', params: [['parts', '이어 붙일 문자열, ArrayBuffer, Blob 의 배열'], ['options', "{ type: 'text/plain' } 처럼 MIME 형식. 안 줘도 돼요"]], ret: 'Blob 객체',
    html: `<a id="save" download="trip.txt">여행 기록 내려받기</a>
<p><label>읽을 파일 <input type="file" id="pick"></label></p>
<p id="out"></p>`,
    code: `const lines = ['나의 여행 기록\\n', '제주 비 12도'];
const blob = new Blob(lines, { type: 'text/plain' });
console.log(blob.size, blob.type);
blob.text().then((text) => console.log(text));

const memo = new File(['우산 챙기기'], 'memo.txt', { type: 'text/plain' });
console.log(memo.name, memo.size, memo instanceof Blob);

const save = document.querySelector('#save');
save.href = URL.createObjectURL(blob);

document.querySelector('#pick').addEventListener('change', async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  console.log(file.name, file.size + '바이트', file.type);
  document.querySelector('#out').textContent = (await file.text()).slice(0, 60);
});`,
    see: ['fetch', 'form-data', 'atob-btoa', 'web-worker', 'html:input-file', 'html:attr-download', 'blob-read', 'make-file-size'],
    kw: '블롭 파일 바이너리 내려받기 다운로드 createObjectURL 파일 만들기 파일 읽기 FileReader',
    mdn: 'Web/API/Blob',
  },
  {
    id: 'canvas-2d', name: 'canvas 2D', ko: '캔버스에 그리기', cat: 'web', lv: 3, kind: 'api', tok: ['getContext'],
    easy: 'canvas 요소에 JS 로 네모, 선, 글자를 그려요. 그래프나 간단한 놀이 화면을 만들 때 써요.',
    pro: "canvas.getContext('2d') 로 받은 CanvasRenderingContext2D 에 그려요. fillStyle 로 색을 정하고 fillRect, beginPath, arc, fill, fillText 같은 메서드로 그려요. 좌표는 왼쪽 위가 0, 0 이고 y 는 아래로 커져요. 그린 것은 요소가 아니라 픽셀이라서 나중에 따로 고치거나 무엇을 눌렀는지 알 수 없어요. width 와 height 속성이 그림판의 픽셀 수이고, CSS 크기가 이와 다르면 늘어나서 흐려져요.",
    tips: ['화면 낭독기는 그림 속 글자를 읽지 못해요. 같은 내용을 글이나 aria-label 로 함께 둬요.', 'CSS 로만 크기를 키우면 흐려져요. width 와 height 속성으로 픽셀 수를 맞춰요.', '움직이는 그림은 requestAnimationFrame 안에서 clearRect 로 지우고 다시 그려요.'],
    html: `<canvas id="chart" width="300" height="160" role="img">
  도시별 기온 막대그래프
</canvas>`,
    code: `const canvas = document.querySelector('#chart');
const ctx = canvas.getContext('2d');
const temps = [
  ['서울', 3], ['부산', 9], ['제주', 12], ['강릉', -2], ['전주', 5],
];

ctx.font = '13px sans-serif';
ctx.fillRect(10, 100, 280, 1);
temps.forEach(([city, temp], i) => {
  const x = 20 + i * 56;
  ctx.fillStyle = temp < 0 ? '#3451c6' : '#b3400a';
  ctx.fillRect(x, temp < 0 ? 100 : 100 - temp * 6, 32, Math.abs(temp) * 6);
  ctx.fillStyle = '#1b1d22';
  ctx.fillText(city, x + 2, 124);
  ctx.fillText(temp + '도', x + 2, 142);
});
const label = temps.map(([city, temp]) => \`\${city} \${temp}도\`).join(', ');
canvas.setAttribute('aria-label', label);
console.log(canvas.getAttribute('aria-label'));
console.log(ctx.getImageData(30, 90, 1, 1).data);`,
    see: ['html:canvas', 'canvas-rect', 'canvas-path', 'canvas-arc', 'canvas-text', 'canvas-draw-image', 'canvas-loop', 'html:vs-svg-canvas'],
    kw: '캔버스 그리기 그래픽 2D 차트 그래프 게임 픽셀 도형 getContext save restore',
    mdn: 'Web/API/CanvasRenderingContext2D',
  },
  {
    id: 'performance-now', name: 'performance.now()', ko: '정밀하게 시간 재기', cat: 'web', lv: 3, kind: 'method', tok: ['performance'],
    easy: '페이지가 열린 뒤로 몇 밀리초가 지났는지 알려 줘요. 코드가 얼마나 걸리는지 잴 때 써요.',
    pro: '기준점(timeOrigin, 창이면 페이지를 열기 시작한 때)부터 지난 시간을 밀리초로 돌려줘요. Date.now() 와 달리 컴퓨터 시계를 고쳐도 뒤로 가지 않고 늘 커지기만 해서(단조 증가) 걸린 시간을 재기에 알맞아요. 보안을 위해 브라우저가 정밀도를 일부러 낮춰요. 크롬은 0.1밀리초, 사파리와 파이어폭스는 1밀리초쯤씩 커져서 아주 짧은 시간은 0 이 나올 수 있어요. 지금 날짜와 시각이 필요하면 Date 를 써요.',
    tips: ['한 번만 재면 들쭉날쭉해요. 여러 번 돌려서 가운데 값을 봐요.', '걸린 시간만 콘솔에 보려면 console.time 과 console.timeEnd 가 편해요.', 'Date.now() 끼리 뺀 값은 그사이 컴퓨터 시계가 맞춰지면 틀어질 수 있어요.'],
    sig: 'performance.now()', ret: '기준점부터 지난 밀리초',
    code: `const start = performance.now();

let total = 0;
for (let i = 0; i < 1000000; i++) {
  total += i;
}

const end = performance.now();
console.log(total);
console.log('걸린 시간:', (end - start).toFixed(2) + 'ms');
console.log(end >= start);

console.log(performance.now(), Date.now());`,
    see: ['date-now', 'console-time', 'request-animation-frame', 'set-timeout', 'performance-mark', 'temporal-now', 'make-reaction'],
    kw: '시간 측정 성능 벤치마크 걸린 시간 타이머 밀리초 퍼포먼스 정밀 시간',
    mdn: 'Web/API/Performance/now',
  },
  {
    id: 'fullscreen', name: 'requestFullscreen()', ko: '전체 화면으로 보기', cat: 'web', lv: 3, kind: 'method', manual: true, async: true, tok: ['requestFullscreen', 'exitFullscreen'],
    easy: '요소 하나를 화면 가득 채워 보여 줘요. 사진, 영상, 지도를 크게 볼 때 쓰고, Esc 를 누르면 돌아와요.',
    pro: 'el.requestFullscreen() 은 프로미스를 돌려주고, 사용자가 단추를 누른 것처럼 직접 한 동작 안에서만 돼요. 지금 전체 화면인 요소는 document.fullscreenElement 로 알고, document.exitFullscreen() 으로 나와요. 들어가고 나올 때 fullscreenchange 이벤트가 일어나서 document 에서 받을 수 있어요. iframe 안에서는 바깥 페이지가 allow="fullscreen" 이나 allowfullscreen 속성을 줘야 해요. 사파리는 allowfullscreen 만 알아들어요. 전체 화면일 때의 모양은 CSS 의 :fullscreen 으로 꾸며요.',
    tips: ['페이지를 열자마자 부르면 막혀요. click 리스너 안에서 불러요.', 'Esc 로 나와도 fullscreenchange 가 일어나요. 단추 글자는 이 이벤트에서 바꿔요.', '아이폰 사파리에는 이 기능이 없어요. 있는지 먼저 확인하고 불러요.'],
    sig: 'el.requestFullscreen(options)', params: [['options', "{ navigationUI: 'hide' } 같은 설정. 안 줘도 돼요"]], ret: '전체 화면이 되면 이행하는 프로미스',
    html: `<div id="photo">
  <p>제주 바다, 맑음 18도</p>
  <button id="toggle">전체 화면</button>
</div>`,
    css: `#photo {
  padding: 16px;
  border-radius: 8px;
  background: #dbe1ff;
}
#photo:fullscreen {
  display: grid;
  place-content: center;
  background: #3451c6;
  color: #fff;
}`,
    code: `const photo = document.querySelector('#photo');
const toggle = document.querySelector('#toggle');

toggle.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await photo.requestFullscreen();
  } catch (e) {
    console.log('이 창에서는 막혀 있어요:', e.name);
  }
});

document.addEventListener('fullscreenchange', () => {
  const on = document.fullscreenElement === photo;
  toggle.textContent = on ? '돌아가기' : '전체 화면';
  console.log('전체 화면:', on);
});`,
    see: ['css:fullscreen', 'css:backdrop', 'event-click', 'html:video', 'dialog-show-modal', 'wake-lock'],
    kw: '전체 화면 풀스크린 크게 보기 fullscreenElement exitFullscreen fullscreenchange 전체화면',
    mdn: 'Web/API/Fullscreen_API',
  },
  {
    id: 'web-worker', name: 'Web Worker', ko: '뒤에서 따로 돌리기', cat: 'web', lv: 3, kind: 'class', tok: ['Worker', 'postMessage'],
    easy: '오래 걸리는 계산을 화면과 따로 돌려요. 그동안 화면이 멈추지 않아서 단추를 누르거나 스크롤할 수 있어요.',
    pro: "new Worker(주소) 로 만든 워커는 따로 도는 스레드라서 화면(DOM)과 window 를 만질 수 없어요. 둘은 postMessage 로 값을 보내고 message 이벤트의 event.data 로 받는데, 값은 구조화 복제로 복사돼요. 워커 안에서는 self 가 전역이고 fetch, setTimeout 같은 것은 쓸 수 있어요. 다 쓰면 terminate() 로 끝내요. type: 'module' 을 주면 워커에서 import 를 쓸 수 있어요.",
    tips: ['워커 안에는 document 가 없어요. 결과를 보내 주고 화면은 바깥에서 바꿔요.', '작은 일을 워커로 보내면 주고받는 비용이 더 커요. 오래 걸리는 일에만 써요.', '워커 파일은 같은 출처에서 받아야 해요. 파일 없이 만들려면 Blob 으로 주소를 만들어요.'],
    sig: 'new Worker(url, options)', params: [['url', '워커가 돌릴 스크립트의 주소'], ['options', "{ type: 'module' } 같은 설정. 안 줘도 돼요"]], ret: 'Worker 객체',
    html: `<button id="start">무거운 계산 시작</button>
<p id="out"></p>`,
    code: `// 워커가 돌릴 코드를 파일 대신 글자로 적어 Blob 주소로 만들어요
const source = \`
  self.postMessage('워커 안의 document: ' + typeof document);
  self.onmessage = (event) => {
    let total = 0;
    for (let i = 0; i < event.data; i++) total += i % 7;
    self.postMessage('계산 결과: ' + total);
  };
\`;
const blob = new Blob([source], { type: 'text/javascript' });
const worker = new Worker(URL.createObjectURL(blob));
const out = document.querySelector('#out');

worker.addEventListener('message', (event) => {
  out.textContent = event.data;
  console.log(event.data);
});
document.querySelector('#start').addEventListener('click', () => {
  out.textContent = '워커가 계산하는 중이에요. 그동안 이 글을 골라 보세요.';
  worker.postMessage(100000000);
});`,
    see: ['blob-file', 'event-loop', 'structured-clone', 'shared-worker', 'websocket', 'message-channel', 'shared-array-buffer', 'array-buffer'],
    kw: '웹 워커 스레드 백그라운드 병렬 무거운 계산 멀티 스레드 postMessage onmessage',
    mdn: 'Web/API/Web_Workers_API',
  },
  {
    id: 'websocket', name: 'WebSocket', ko: '서버와 실시간 주고받기', cat: 'web', lv: 3, kind: 'class', norun: true,
    easy: '서버와 연결을 한 번 열어 두고, 양쪽에서 언제든 메시지를 주고받아요. 채팅이나 실시간 알림처럼 바로바로 오가야 할 때 써요.',
    pro: "new WebSocket('wss://…') 로 연결하고 open, message, error, close 이벤트로 흐름을 받아요. send() 는 문자열, Blob, ArrayBuffer 를 보내고, 받은 값은 event.data 에 있어요. readyState 는 0 연결 중, 1 열림, 2 닫는 중, 3 닫힘이에요. open 전에 send 하면 InvalidStateError 가 나요. 끊겨도 저절로 다시 붙지 않아서 close 이벤트에서 다시 연결해요. https 페이지에서는 wss:// 를 써야 해요.",
    tips: ['open 이벤트가 온 뒤에 send 해요. 그 전에 보내면 오류가 나요.', '끊기면 저절로 다시 붙지 않아요. 기다리는 시간을 조금씩 늘리며 다시 연결해요.', '서버가 보내기만 하면 되는 알림이라면 더 단순한 EventSource 도 있어요.'],
    sig: 'new WebSocket(url, protocols)', params: [['url', 'ws:// 나 wss:// 로 시작하는 서버 주소'], ['protocols', '서버와 맞출 하위 프로토콜 이름. 안 줘도 돼요']], ret: 'WebSocket 객체',
    code: `// 연결할 웹소켓 서버가 있어야 돌아가요
const socket = new WebSocket('wss://example.com/weather');

socket.addEventListener('open', () => {
  console.log('연결됐어요', socket.readyState);
  socket.send(JSON.stringify({ type: 'subscribe', city: '제주' }));
});

socket.addEventListener('message', (event) => {
  const data = JSON.parse(event.data);
  console.log(data.city, data.weather, data.temp);
});

socket.addEventListener('close', (event) => {
  console.log('연결이 끊겼어요', event.code);
});`,
    see: ['fetch', 'web-worker', 'json-stringify', 'json-parse', 'event-object', 'event-source', 'webrtc', 'web-transport'],
    kw: '웹소켓 실시간 채팅 소켓 양방향 통신 ws wss 푸시 소켓연결',
    mdn: 'Web/API/WebSocket',
  },
] satisfies JsEntry[]

// 브라우저 기능 넷째 묶음: 쿠키와 잠금, 패스키와 결제, 휴대폰의 센서와 떨림, 앱으로 깔기, 그래픽 카드, 작은 창, 가까운 기기
// 브라우저마다 되고 안 되는 것이 많아서, 지원은 2026-12-16 의 MDN 호환 자료(BCD)로 적었어요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'cookie-store', name: 'cookieStore', ko: '쿠키 하나씩 다루기', cat: 'web', lv: 3, kind: 'api', norun: true, module: true, async: true, tok: ['cookieStore', 'CookieStore'],
    easy: '쿠키를 이름으로 하나씩 넣고, 꺼내고, 지워요. 한 줄로 이어진 글을 잘라 읽어야 하던 document.cookie 보다 쉽고, 쿠키가 바뀌면 알림도 받아요.',
    pro: 'get(이름) 은 { name, value } 꼴의 객체를, 없으면 null 을 주는 프로미스예요. set 에는 이름과 값만 주거나 { name, value, expires } 객체를 줘요. 모두 비동기라 쿠키를 다루는 동안 화면이 멈추지 않고, document 가 없는 서비스 워커에서도 써요. change 이벤트는 다른 탭이나 서버가 바꾼 것까지 알려 줘요. path 를 안 적으면 / 이고, HttpOnly 쿠키는 여기서도 보이지 않아요. https 나 localhost 에서만 있어요.',
    tips: ['sameSite 를 안 적으면 strict 예요. 남의 사이트에서 링크를 눌러 들어온 첫 요청에는 실리지 않으니, 그때도 필요하면 lax 로 적어요.', '값에 한글은 그대로 넣어도 되지만, 세미콜론이 들어가면 TypeError 가 나요.', '남은 시간을 초로 적는 maxAge 는 2026년에 나온 판부터 알아들어요. 그 앞의 브라우저까지 챙기려면 expires 에 밀리초 시각을 넣어요.'],
    sig: 'cookieStore.get(name) · cookieStore.set(name, value)', params: [['name', '쿠키의 이름. set 에는 { name, value, expires } 객체를 하나 줘도 돼요'], ['value', '저장할 문자열']], ret: '{ name, value } 를 주는 프로미스. 없으면 null',
    code: `// 이 실행 창은 출처가 없어서 cookieStore 가 막혀요. 직접 만든 페이지에서 돌려요
cookieStore.addEventListener('change', (event) => {
  console.log('넣거나 바뀐 것:', event.changed.map((cookie) => cookie.name));
  console.log('지워진 것:', event.deleted.map((cookie) => cookie.name));
});

await cookieStore.set('city', '제주');
await cookieStore.set({
  name: 'memo',
  value: '우산 챙기기',
  expires: Date.now() + 60 * 60 * 1000,
});

const city = await cookieStore.get('city');
console.log(city.name, city.value);
console.log(await cookieStore.get('hotel'));

const all = await cookieStore.getAll();
console.log(all.map((cookie) => cookie.name));

await cookieStore.delete('memo');`,
    see: ['cookie', 'local-storage', 'service-worker', 'idea-cookie-session', 'await', 'event-storage'],
    kw: '쿠키 스토어 Cookie Store API 쿠키 읽기 쿠키 지우기 쿠키 만료 쿠키 바뀜 감지 document.cookie 대신 비동기 쿠키 getAll',
    since: 2025,
    mdn: 'Web/API/CookieStore',
  },
  {
    id: 'web-locks', name: 'navigator.locks', ko: '탭끼리 차례 지키기', cat: 'web', lv: 3, kind: 'api', norun: true, module: true, async: true, tok: ['locks', 'LockManager', 'ifAvailable'],
    easy: '같은 사이트를 여러 탭에 열어도 한 번에 한 탭만 일하게 해요. 한 탭이 저장을 마칠 때까지 다른 탭은 줄을 서서 기다려요.',
    pro: "request(이름, 콜백) 은 그 이름의 잠금을 얻으면 콜백을 부르고, 콜백이 돌려준 프로미스가 끝나면 저절로 풀어요. 같은 출처의 탭과 워커가 함께 지키고, 탭을 닫으면 그 탭의 잠금도 풀려요. { mode: 'shared' } 로 얻은 잠금은 여럿이 함께 쥐어서 읽기만 하는 일에 알맞아요. { ifAvailable: true } 는 기다리지 않고, 남이 쥐고 있으면 콜백에 null 을 줘요. https 나 localhost 에서만 있어요.",
    tips: ['콜백을 async 로 적고 할 일을 모두 await 해요. 기다리지 않은 일은 잠금이 풀린 뒤에 돌아요.', '잠금 안에서 같은 이름을 또 얻으려고 await 하면, 스스로를 기다리느라 영영 끝나지 않아요.', '{ signal: AbortSignal.timeout(3000) } 을 주면 3초까지만 기다리고 TimeoutError 로 거부돼요.'],
    sig: 'navigator.locks.request(name, options, callback)', params: [['name', '잠금의 이름. 같은 이름끼리 차례를 지켜요'], ['options', '{ mode, ifAvailable, signal } 같은 설정. 안 줘도 돼요'], ['callback(lock)', '잠금을 얻으면 불리는 함수. 이 함수가 끝나면 잠금이 풀려요']], ret: '콜백이 돌려준 값을 주는 프로미스',
    code: `// 이 실행 창은 출처가 없어서 locks 가 막혀요. 직접 만든 페이지에서 돌려요
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function save(tab) {
  console.log(tab, '줄을 서요');
  await navigator.locks.request('trip', async () => {
    console.log(tab, '저장 시작');
    await wait(500);
    console.log(tab, '저장 끝');
  });
}
// 탭 둘이 한꺼번에 저장하는 것처럼 같이 불러요. 그래도 하나씩 해요
await Promise.all([save('탭 1'), save('탭 2')]);

// 날씨를 받아 오는 일은 탭 하나만 하면 돼요. 누가 하고 있으면 그냥 넘어가요
const options = { ifAvailable: true };
await navigator.locks.request('weather', options, async (lock) => {
  if (!lock) return console.log('다른 탭이 받아 오고 있어요');
  console.log('이 탭이 받아 와요');
  await wait(1000);
});`,
    see: ['broadcast-channel', 'shared-worker', 'indexed-db', 'web-worker', 'abort-signal-timeout', 'event-storage'],
    kw: '웹 락 Web Locks API 잠금 락 lock 뮤텍스 mutex 탭 동기화 동시에 저장 막기 한 탭만 중복 실행 막기 경쟁 상태 race condition',
    since: 2022,
    mdn: 'Web/API/Web_Locks_API',
  },
  {
    id: 'credentials', name: 'navigator.credentials', ko: '패스키로 들어가기', cat: 'web', lv: 3, kind: 'api', norun: true, async: true, tok: ['PublicKeyCredential', 'parseRequestOptionsFromJSON', 'parseCreationOptionsFromJSON'],
    easy: '비밀번호를 적는 대신 지문이나 얼굴, 화면 잠금으로 로그인하게 해요. 이렇게 쓰는 열쇠를 패스키라고 해요.',
    pro: 'create({ publicKey }) 는 열쇠 한 쌍을 만들어서 개인 열쇠는 기기나 비밀번호 관리자에 두고 공개 열쇠를 돌려줘요. get({ publicKey }) 은 서버가 보낸 무작위 값(challenge)에 개인 열쇠로 서명한 답을 줘요. 서버는 맡아 둔 공개 열쇠로 그 서명을 확인해요. 열쇠는 만든 사이트의 도메인에 묶여 있어서 가짜 사이트에서는 쓰이지 않아요. 사용자가 창을 닫거나 시간이 지나면 NotAllowedError 로 거부돼요. https 나 localhost 에서만 되고, 출처가 다른 iframe 에서는 바깥 페이지의 허락이 있어야 해요.',
    tips: ['서명은 꼭 서버에서 확인해요. 브라우저가 준 답이 있다는 것만 보고 들여보내면 누구나 속일 수 있어요.', '아이디 칸에 autocomplete="username webauthn" 을 적고 mediation: \'conditional\' 로 부르면 자동 완성 목록에 패스키가 떠요.', '설정을 바이트로 바꿔 주는 parseRequestOptionsFromJSON() 은 2025년부터 크롬, 사파리, 파이어폭스에 다 있어요.'],
    sig: 'navigator.credentials.get({ publicKey })', params: [['publicKey', '서버가 준 설정. 무작위 값(challenge)과 사이트의 도메인(rpId) 같은 것이 들어 있어요']], ret: '서명이 든 PublicKeyCredential 을 주는 프로미스',
    code: `// 서명을 확인해 줄 서버가 있어야 해서 이 창에서는 돌릴 수 없어요
async function signIn() {
  // 서버가 한 번만 쓰는 무작위 값(challenge)이 든 설정을 보내 줘요
  const response = await fetch('/passkey/options');
  const options = await response.json();
  const publicKey = PublicKeyCredential.parseRequestOptionsFromJSON(options);

  // 지문이나 얼굴을 묻는 창이 떠요
  const credential = await navigator.credentials.get({ publicKey });

  // 서명이 든 답을 보내면 서버가 공개 열쇠로 확인해요
  return fetch('/passkey/verify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credential),
  });
}

document.querySelector('#passkey').addEventListener('click', async () => {
  try {
    const result = await signIn();
    console.log(result.ok ? '로그인했어요' : '서버가 받아 주지 않았어요');
  } catch (e) {
    console.log('로그인하지 못했어요:', e.name);
  }
});`,
    see: ['html:auto-username', 'html:make-login', 'fetch-options', 'idea-cookie-session', 'idea-oauth', 'crypto-subtle'],
    kw: '패스키 passkey 웹어슨 WebAuthn 지문 로그인 얼굴 인식 생체 인증 비밀번호 없는 로그인 FIDO 보안 키 공개 열쇠 크리덴셜',
    mdn: 'Web/API/Web_Authentication_API',
  },
  {
    id: 'payment-request', name: 'PaymentRequest', ko: '브라우저 결제 창', cat: 'web', lv: 3, kind: 'class', manual: true, async: true, tok: ['PaymentRequest', 'canMakePayment', 'supportedMethods'],
    easy: '브라우저가 가진 결제 창을 띄워요. 사용자는 카드 번호를 새로 적지 않고, 기기에 있는 결제 수단을 골라 결제해요.',
    pro: "new PaymentRequest(수단, 금액) 을 만들고 누른 동작 안에서 show() 를 부르면 창이 떠요. 사용자가 마치면 PaymentResponse 를 주는 프로미스예요. 서버에서 결제를 끝낸 뒤 response.complete('success') 를 불러야 창이 닫혀요. 이 창은 결제 정보를 받아 줄 뿐이고, 돈이 오가는 일은 결제 회사와 서버가 해요. canMakePayment() 로 쓸 수 있는 수단이 있는지 먼저 물어요. 파이어폭스는 아직 지원하지 않아요. https 나 localhost 에서만 되고, 출처가 다른 iframe 에서는 바깥 페이지가 allow=\"payment\" 를 줘야 해요.",
    tips: ["금액은 '120000' 처럼 쉼표 없는 문자열로 적어요. '120,000' 은 TypeError 가 나요.", 'supportedMethods 에 적는 주소는 결제 회사가 정해 줘요. 대개 그 회사가 주는 스크립트가 이 창까지 대신 띄워요.', '없는 브라우저와 수단이 없는 사람이 있으니, 여느 결제 화면도 함께 만들어 둬요.'],
    sig: 'new PaymentRequest(methods, details)', params: [['methods', '[{ supportedMethods: 주소 }] 처럼 받을 결제 수단들'], ['details', '{ total: { label, amount: { currency, value } } } 꼴의 금액. 낱낱의 값은 displayItems 에 적어요']], ret: 'PaymentRequest 객체. show() 는 PaymentResponse 를 주는 프로미스',
    html: `<p>제주 여행 경비 <b>120,000원</b></p>
<button id="pay">결제하기</button>
<p id="out"></p>`,
    code: `const out = document.querySelector('#out');

async function pay() {
  // 실제로는 결제 회사가 정해 준 주소를 적어요
  const methods = [{ supportedMethods: 'https://example.com/pay' }];
  const amount = { currency: 'KRW', value: '120000' };
  const details = { total: { label: '제주 여행', amount } };
  const request = new PaymentRequest(methods, details);
  if (!(await request.canMakePayment())) return '쓸 수 있는 결제 수단이 없어요.';

  const response = await request.show();
  // 여기서 서버에 결제를 부탁하고, 끝나면 창을 닫아요
  await response.complete('success');
  return '결제를 마쳤어요.';
}

document.querySelector('#pay').addEventListener('click', async () => {
  if (!('PaymentRequest' in window)) {
    out.textContent = '이 브라우저는 아직 결제 창을 지원하지 않아요.';
    return;
  }
  try {
    out.textContent = await pay();
  } catch (e) {
    // 이 미리보기 창은 결제를 허락받지 않은 iframe 이라 SecurityError 가 나요
    out.textContent = \`이 창에서는 결제할 수 없어요 (\${e.name})\`;
  }
});`,
    see: ['credentials', 'html:make-payment-form', 'fetch-options', 'html:attr-allow', 'intl-number-format', 'event-click'],
    kw: '결제 창 페이먼트 리퀘스트 Payment Request API 간편 결제 카드 결제 결제 단추 쇼핑몰 결제 연동 체크아웃',
    mdn: 'Web/API/PaymentRequest',
  },
  {
    id: 'eye-dropper', name: 'EyeDropper', ko: '화면에서 색 집기', cat: 'web', lv: 2, kind: 'class', manual: true, async: true, tok: ['EyeDropper', 'sRGBHex'],
    easy: '마우스가 돋보기로 바뀌고, 누른 곳의 색을 알려 줘요. 그림판의 스포이트처럼 화면에 보이는 아무 색이나 집을 수 있어요.',
    pro: "new EyeDropper().open() 은 사용자가 한 점을 누르면 { sRGBHex: '#3fa9f5' } 꼴의 객체를 주는 프로미스예요. 누른 동작 안에서 불러야 하고, Esc 를 누르면 AbortError 로 거부돼요. open({ signal }) 에 중단 신호를 주면 코드로도 그만둘 수 있어요. 브라우저 창 밖의 색도 집을 수 있지만, 사용자가 누르기 전에는 아무 값도 페이지에 오지 않아요. 컴퓨터의 크롬 계열만 지원하고, https 나 localhost 에서만 있어요.",
    tips: ['집은 값은 화면에 보이는 점의 색이에요. 반투명한 것이 겹친 곳에서는 CSS 에 적은 색과 달라요.', '없는 브라우저에서는 <input type="color"> 를 대신 보여 줘요. 그 색 고르는 창에도 스포이트가 든 경우가 많아요.', '켜지자마자 누른 것은 받지 않아요. 사용자가 돋보기를 알아볼 틈을 주려고 브라우저가 잠깐 뜸을 들여요.'],
    sig: 'eyeDropper.open(options)', params: [['options', '{ signal } 중단 신호. 안 줘도 돼요']], ret: '{ sRGBHex } 를 주는 프로미스',
    html: `<div id="sky"><b>맑음</b><b>노을</b><b>비</b></div>
<button id="pick">색 집기</button>
<p><i id="chip"></i><span id="out">위의 하늘에서 색을 집어 봐요</span></p>`,
    css: `#sky {
  display: flex;
  margin-bottom: 12px;
}

#sky b {
  flex: 1;
  padding: 28px 0;
  color: white;
  text-align: center;
  background: #2276c4;
}

#sky b:nth-child(2) {
  background: #c24a24;
}

#sky b:nth-child(3) {
  background: #5f7186;
}

#chip {
  display: inline-block;
  width: 20px;
  height: 20px;
  margin-right: 8px;
  vertical-align: middle;
  border: 1px solid gray;
}`,
    code: `const out = document.querySelector('#out');
const chip = document.querySelector('#chip');

document.querySelector('#pick').addEventListener('click', async () => {
  if (!('EyeDropper' in window)) {
    out.textContent = '이 브라우저는 아직 색 집기를 지원하지 않아요.';
    return;
  }
  try {
    const { sRGBHex } = await new EyeDropper().open();
    chip.style.background = sRGBHex;
    out.textContent = sRGBHex;
  } catch (e) {
    // Esc 로 그만둬도 여기로 와요
    out.textContent = \`집지 않았어요 (\${e.name})\`;
  }
});`,
    see: ['html:input-color', 'css:color', 'css:fn-color-mix', 'abort-controller', 'clipboard', 'canvas-image-data'],
    kw: '스포이드 스포이트 아이드로퍼 색 뽑기 색 추출 컬러 피커 color picker 화면 색 코드 hex 헥스 돋보기',
    mdn: 'Web/API/EyeDropper',
  },
  {
    id: 'show-open-file-picker', name: 'showOpenFilePicker()', ko: '파일 열고 그대로 저장', cat: 'web', lv: 3, kind: 'func', manual: true, async: true, tok: ['showOpenFilePicker', 'showSaveFilePicker', 'createWritable'],
    easy: '컴퓨터에 있는 파일을 골라 열고, 고친 내용을 바로 그 파일에 저장해요. 고칠 때마다 새로 내려받지 않아서 메모장 같은 프로그램처럼 쓸 수 있어요.',
    pro: '고른 파일의 손잡이(FileSystemFileHandle)가 든 배열을 주는 프로미스예요. 읽을 때는 handle.getFile() 로 File 을 받고, 쓸 때는 handle.createWritable() 로 길을 열어 write() 한 뒤 close() 해요. 닫기 전까지 원래 파일은 그대로예요. 처음 고칠 때는 그래도 되는지 브라우저가 사용자에게 물어요. 누른 동작 안에서 불러야 하고, 고르지 않고 창을 닫으면 AbortError 로 거부돼요. 크롬 계열만 지원하고, 출처가 다른 iframe 안에서는 열리지 않아요.',
    tips: ["새 파일로 저장할 때는 showSaveFilePicker({ suggestedName: 'trip.txt' }) 를 써요.", '손잡이를 IndexedDB 에 담아 두면 다음에 왔을 때 같은 파일을 다시 열 수 있어요. 그때는 handle.requestPermission() 으로 새로 물어요.', '없는 브라우저에서는 <input type="file"> 로 열고, 고친 것은 내려받기로 저장하게 해요.'],
    sig: 'showOpenFilePicker(options)', params: [['options', '{ multiple, types } 같은 설정. types 로 보여 줄 파일의 종류를 정해요. 안 줘도 돼요']], ret: '파일 손잡이가 든 배열을 주는 프로미스',
    html: `<label for="memo">파일 내용</label>
<textarea id="memo" rows="4">파일을 열면 글이 여기에 와요</textarea>
<button id="open">파일 열기</button>
<button id="save" disabled>그대로 저장</button>
<p id="out"></p>`,
    css: `#memo {
  display: block;
  width: 100%;
  margin-bottom: 8px;
}`,
    code: `const [open, save] = document.querySelectorAll('button');
const memo = document.querySelector('#memo');
const out = document.querySelector('#out');
let handle;

async function openFile() {
  if (!window.showOpenFilePicker) return '이 브라우저에는 아직 없어요.';
  // 여러 개를 고를 수도 있어서 늘 배열로 와요
  [handle] = await showOpenFilePicker();
  const file = await handle.getFile();
  memo.value = await file.text();
  save.disabled = false;
  return \`\${file.name} 파일을 열었어요.\`;
}

async function saveFile() {
  const writable = await handle.createWritable();
  await writable.write(memo.value);
  // 닫아야 원래 파일에 적혀요
  await writable.close();
  return '저장했어요.';
}

const tell = (text) => (out.textContent = text);
// 이 미리보기 창은 갇힌 iframe 이라 SecurityError 가 나요
const fail = (e) => tell(\`하지 못했어요 (\${e.name})\`);
open.addEventListener('click', () => openFile().then(tell, fail));
save.addEventListener('click', () => saveFile().then(tell, fail));`,
    see: ['html:input-file', 'file-reader', 'download-file', 'blob-read', 'indexed-db'],
    kw: '파일 열기 파일 저장 덮어쓰기 로컬 파일 File System Access API 파일 시스템 접근 파일 피커 메모장 만들기 편집기 저장 showSaveFilePicker',
    mdn: 'Web/API/Window/showOpenFilePicker',
  },
  {
    id: 'speech-recognition', name: 'SpeechRecognition', ko: '말을 글로 바꾸기', cat: 'web', lv: 3, kind: 'class', manual: true, tok: ['SpeechRecognition', 'webkitSpeechRecognition', 'interimResults'],
    easy: '마이크에 대고 한 말을 글로 바꿔 줘요. 가고 싶은 도시를 말로 찾게 하거나, 메모를 말로 적게 할 때 써요.',
    pro: "객체를 만들어 start() 를 부르면 마이크를 써도 되는지 묻고 듣기 시작해요. 알아들은 글은 result 이벤트의 event.results[0][0].transcript 에 있어요. lang 에 'ko-KR' 처럼 들을 말을 적고, interimResults 를 켜면 말하는 도중의 글도 와요. 한마디가 끝나면 저절로 멈추고 end 이벤트가 와요. 크롬은 139 부터 앞말 없이 쓰고, 사파리는 아직 webkitSpeechRecognition 이에요. 파이어폭스는 2026년 11월에 나온 160 부터 컴퓨터에서만 돼요.",
    tips: ['소리를 서버로 보내서 알아듣는 브라우저가 있어요. 그런 브라우저에서는 인터넷이 끊기면 network 오류가 나요.', '못 알아들은 까닭은 error 이벤트의 event.error 에 있어요. 마이크를 막으면 not-allowed, 말이 없으면 no-speech 예요.', 'processLocally 를 켜면 소리를 기기 밖으로 보내지 않아요. 컴퓨터의 크롬 139 와 파이어폭스 160 부터 있고, 그 말의 자료를 먼저 받아야 해요.'],
    sig: 'new SpeechRecognition()', ret: 'SpeechRecognition 객체. start() 를 부르면 들어요',
    html: `<button id="talk">말하기</button>
<p id="out">단추를 누르고 가고 싶은 곳을 말해 봐요</p>`,
    css: `#out {
  padding: 16px;
  font-size: 18px;
  background: #e6f2fd;
  color: #17324d;
  border-radius: 16px 16px 16px 4px;
}`,
    code: `const out = document.querySelector('#out');
// 사파리에는 앞말이 붙은 이름만 있어서, 같은 이름으로 쓰게 맞춰요
window.SpeechRecognition ??= window.webkitSpeechRecognition;

document.querySelector('#talk').addEventListener('click', () => {
  if (!window.SpeechRecognition) {
    out.textContent = '이 브라우저는 아직 말을 글로 바꾸지 못해요.';
    return;
  }
  const recognition = new SpeechRecognition();
  recognition.lang = 'ko-KR';
  recognition.interimResults = true;

  recognition.addEventListener('result', (event) => {
    out.textContent = event.results[0][0].transcript;
  });
  recognition.addEventListener('error', (event) => {
    // 이 미리보기 창은 마이크를 허락받지 않아서 not-allowed 가 와요
    out.textContent = \`듣지 못했어요 (\${event.error})\`;
  });
  recognition.start();
  out.textContent = '듣고 있어요';
});`,
    see: ['speech-synthesis', 'get-user-media', 'web-audio', 'permissions-api', 'html:attr-lang', 'translator'],
    kw: '음성 인식 말로 쓰기 받아쓰기 받아 적기 목소리 마이크 STT speech to text 보이스 음성 검색 Web Speech API',
    mdn: 'Web/API/SpeechRecognition',
  },
  {
    id: 'device-orientation', name: 'deviceorientation', ko: '휴대폰 기울기', cat: 'web', lv: 2, kind: 'event', tok: ['deviceorientation', 'DeviceOrientationEvent', 'beta', 'gamma'],
    easy: '휴대폰이 앞뒤와 좌우로 얼마나 기울었는지 알려 주는 이벤트예요. 수평계를 만들거나, 기울여서 움직이는 놀이를 만들 때 써요.',
    pro: "기울기가 바뀔 때마다 window 에 와요. beta 는 앞뒤로 -180~180, gamma 는 좌우로 -90~90, alpha 는 바닥에 놓고 돌린 각도로 0~360 이고 모두 도 단위예요. alpha 의 0 이 북쪽이라는 보장은 없어요. 나침반은 deviceorientationabsolute 이벤트나 아이폰의 webkitCompassHeading 으로 만들어요. 방향 센서가 없는 컴퓨터에는 이벤트가 안 오거나, 세 값이 null 인 이벤트가 와요. 아이폰에서는 누른 동작 안에서 DeviceOrientationEvent.requestPermission() 을 불러 'granted' 를 받아야 와요. https 나 localhost 에서만 되고, 출처가 다른 iframe 에서는 바깥 페이지가 센서를 허락해야 해요.",
    tips: ['requestPermission 이 없는 브라우저도 있어요. DeviceOrientationEvent.requestPermission?.() 처럼 물음표를 붙여 불러요.', '가만히 둬도 값이 조금씩 떨려요. 앞의 값 0.8 에 새 값 0.2 를 섞으면 부드럽게 움직여요.', '각도는 기기를 세로로 든 때가 기준이에요. 화면을 가로로 돌리면 앞뒤와 좌우가 바뀌니 screen.orientation.angle 로 맞춰요.'],
    html: `<div id="level"><i id="dot"></i></div>
<label>앞뒤
  <input type="range" id="front" min="-45" max="45" value="14">
</label>
<label>좌우
  <input type="range" id="side" min="-45" max="45" value="-22">
</label>
<p id="out"></p>`,
    css: `#level {
  display: grid;
  place-items: center;
  width: 150px;
  height: 150px;
  margin-bottom: 12px;
  background: radial-gradient(circle, transparent 17px, #2f7d5b 18px 19px,
      #bfe3cf 20px);
  border-radius: 50%;
}

#dot {
  width: 26px;
  height: 26px;
  background: #2f7d5b;
  border-radius: 50%;
}`,
    code: `const dot = document.querySelector('#dot');
const out = document.querySelector('#out');
const limit = (degree) => Math.max(-45, Math.min(45, degree));

window.addEventListener('deviceorientation', (event) => {
  const { beta, gamma } = event;
  // 방향 센서가 없으면 값이 null 이에요
  if (beta === null) return;
  dot.style.translate = \`\${limit(gamma)}px \${limit(beta)}px\`;
  out.textContent = \`앞뒤 \${Math.round(beta)}도, 좌우 \${Math.round(gamma)}도\`;
});

// 센서가 없는 컴퓨터에서도 보이게, 막대로 같은 이벤트를 흉내 내요
const front = document.querySelector('#front');
const side = document.querySelector('#side');

function tilt() {
  const event = new Event('deviceorientation');
  event.beta = front.valueAsNumber;
  event.gamma = side.valueAsNumber;
  window.dispatchEvent(event);
}
front.addEventListener('input', tilt);
side.addEventListener('input', tilt);
tilt();`,
    see: ['device-motion', 'screen-orientation', 'geolocation', 'css:mq-orientation', 'request-animation-frame', 'permissions-api'],
    kw: '기울기 자이로 자이로스코프 gyroscope 나침반 수평계 방향 센서 휴대폰 기울이기 디바이스 오리엔테이션 alpha beta gamma',
    since: 2023,
    mdn: 'Web/API/Window/deviceorientation_event',
  },
  {
    id: 'device-motion', name: 'devicemotion', ko: '휴대폰 흔들기', cat: 'web', lv: 3, kind: 'event', tok: ['devicemotion', 'DeviceMotionEvent', 'acceleration', 'accelerationIncludingGravity'],
    easy: '휴대폰이 얼마나 세게 움직이는지 계속 알려 주는 이벤트예요. 흔들어서 되돌리거나 뽑기를 하고, 걸음을 셀 때 써요.',
    pro: "event.acceleration 은 중력을 뺀 가속도이고 x, y, z 를 m/s² 로 알려 줘요. accelerationIncludingGravity 에는 중력이 들어 있어요. 가속도는 빠르기가 아니라 빠르기가 바뀌는 정도라서, 같은 빠르기로 움직이면 0 에 가까워요. rotationRate 는 도는 빠르기(1초에 몇 도), interval 은 센서를 읽는 간격(밀리초)이에요. 센서가 없으면 이벤트가 안 오거나 값이 null 이에요. 아이폰에서는 누른 동작 안에서 DeviceMotionEvent.requestPermission() 을 불러 허락을 받아야 와요.",
    tips: ['흔들기로만 되는 기능은 만들지 않아요. 기기를 흔들기 어려운 사람이 있으니 같은 일을 하는 단추를 함께 둬요.', '가만히 둔 기기도 accelerationIncludingGravity 는 9.8 쯤이에요. 흔들림을 볼 때는 acceleration 을 써요.', 'x, y, z 의 부호는 브라우저마다 다를 수 있어요. 방향보다 Math.hypot(x, y, z) 로 구한 세기를 봐요.'],
    html: `<div id="phone"><b id="city">제주</b><small>흔들면 다른 도시</small></div>
<button id="shake">흔든 셈 치기</button>
<p id="out"></p>`,
    css: `#phone {
  display: grid;
  gap: 6px;
  place-content: center;
  width: 110px;
  height: 180px;
  margin-bottom: 12px;
  text-align: center;
  color: white;
  background: #2b4c7e;
  border: 6px solid #1c2733;
  border-radius: 20px;
}

#city {
  font-size: 28px;
}`,
    code: `const cities = ['제주', '강릉', '부산', '전주', '서울'];
const city = document.querySelector('#city');
const out = document.querySelector('#out');
let turn = 0;
let last = -1000;

window.addEventListener('devicemotion', (event) => {
  // 센서가 없는 기기는 acceleration 이 null 일 수 있어요
  if (!event.acceleration) return;
  const { x, y, z } = event.acceleration;
  const force = Math.hypot(x, y, z);
  // 한 번 흔들어도 이벤트가 여러 번 와서, 1초 동안은 다시 세지 않아요
  if (force < 15 || event.timeStamp - last < 1000) return;

  last = event.timeStamp;
  turn = turn + 1;
  city.textContent = cities[turn % cities.length];
  out.textContent = \`세기 \${Math.round(force)} 로 흔들었어요\`;
});

// 센서가 없는 컴퓨터에서도 보이게 같은 이벤트를 흉내 내요
document.querySelector('#shake').addEventListener('click', () => {
  const event = new Event('devicemotion');
  event.acceleration = { x: 18, y: 4, z: 2 };
  window.dispatchEvent(event);
});`,
    see: ['device-orientation', 'vibrate', 'math-hypot', 'throttle', 'permissions-api', 'make-random-pick'],
    kw: '흔들기 쉐이크 shake 가속도 센서 가속도계 accelerometer 걸음 수 만보기 흔들어서 되돌리기 디바이스 모션 움직임 감지',
    since: 2023,
    mdn: 'Web/API/Window/devicemotion_event',
  },
  {
    id: 'vibrate', name: 'navigator.vibrate()', ko: '휴대폰 떨게 하기', cat: 'web', lv: 2, kind: 'method', tok: ['vibrate'],
    easy: '휴대폰을 잠깐 떨게 해요. 단추를 누른 느낌을 주거나, 타이머가 끝난 것을 소리 없이 알릴 때 써요.',
    pro: '숫자 하나는 그만큼 떨라는 뜻이고, 배열은 떠는 시간과 쉬는 시간을 번갈아 적은 것이에요. 떨고 있을 때 또 부르면 앞의 것을 멈추고 새로 떨어요. 사용자가 페이지를 한 번이라도 누른 뒤에만 되고, 그 전에는 false 를 돌려줘요. 떨림 장치가 없는 컴퓨터의 크롬은 true 를 주지만 아무 일도 없어요. 안드로이드의 크롬 계열만 떨어요. 사파리와 아이폰에는 없고, 파이어폭스는 이 기능을 뺐어요.',
    tips: ['무음이나 방해 금지일 때는 떨지 않는 휴대폰이 있어요. 꼭 알려야 하는 것은 화면에도 보여 줘요.', '누른 느낌은 50 밀리초 안쪽이면 넉넉해요. 길게 떨면 알림이 온 줄 알아요.', '되풀이해서 떨게 했다면 navigator.vibrate(0) 으로 멈춰요. 다른 탭으로 가면 저절로 멈춰요.'],
    sig: 'navigator.vibrate(pattern)', params: [['pattern', '떨 시간(밀리초). [떨기, 쉬기, 떨기] 배열도 되고, 0 이나 [] 는 멈춤이에요']], ret: '받아들이면 true, 못 하면 false',
    html: `<button id="twice">두 번</button>
<button id="long">길게 한 번</button>
<button id="stop">멈추기</button>
<div id="bars"></div>
<p id="out"></p>`,
    css: `#bars {
  display: flex;
  height: 40px;
  margin: 12px 0;
  background: #e8edf2;
}

#bars i:nth-child(odd) {
  background: repeating-linear-gradient(90deg, #7a4cc2 0 3px,
      #b79be6 3px 6px);
}`,
    code: `const bars = document.querySelector('#bars');
const out = document.querySelector('#out');

function show(pattern, ok) {
  // 첫째와 셋째 칸은 떠는 시간이고, 그 사이는 쉬는 시간이에요
  bars.replaceChildren(...pattern.map((ms) => {
    const bar = document.createElement('i');
    bar.style.width = \`\${ms / 4}px\`;
    return bar;
  }));
  out.textContent = ok ? '떨어 달라고 했어요' : '이 기기는 떨지 못해요';
}

document.querySelector('#twice').addEventListener('click', () => {
  show([200, 100, 200], navigator.vibrate?.([200, 100, 200]));
});
document.querySelector('#long').addEventListener('click', () => {
  show([800], navigator.vibrate?.(800));
});
document.querySelector('#stop').addEventListener('click', () => {
  show([], navigator.vibrate?.(0));
});`,
    see: ['navigator', 'notification', 'device-motion', 'audio-play', 'event-click', 'badging'],
    kw: '진동 바이브레이션 vibration 떨림 휴대폰 진동 햅틱 haptic 누른 느낌 알림 진동 진동 패턴',
    mdn: 'Web/API/Navigator/vibrate',
  },
  {
    id: 'badging', name: 'navigator.setAppBadge()', ko: '앱 아이콘에 숫자', cat: 'web', lv: 3, kind: 'method', async: true, tok: ['setAppBadge', 'clearAppBadge'],
    easy: '앱처럼 깐 사이트의 아이콘에 읽지 않은 수를 붙여요. 사이트를 열지 않아도 새 소식이 몇 개인지 보여요.',
    pro: 'setAppBadge(수) 는 수를 붙이고, 수 없이 부르면 점만 붙여요. 0 을 주거나 clearAppBadge() 를 부르면 지워져요. 깐 웹 앱에서만 보이고, 여느 탭에서는 크롬이 오류 없이 넘어가요. 서비스 워커에서도 부를 수 있어서 푸시를 받았을 때 수를 고쳐요. 윈도우와 맥의 크롬과 엣지, 맥의 사파리 17, 아이폰의 iOS 16.4 부터 돼요. 안드로이드의 크롬과 파이어폭스는 지원하지 않아요.',
    tips: ['아이폰에서는 홈 화면에 넣은 앱이 알림 허락까지 받아야 숫자가 보여요. Notification.requestPermission() 을 먼저 불러요.', '큰 수는 기기가 99+ 처럼 줄여서 보여 줄 수 있어요.', '앱을 열어 다 읽었는데 숫자가 남아 있으면 고장처럼 보여요. 읽는 화면을 열 때 꼭 지워요.'],
    sig: 'navigator.setAppBadge(count)', params: [['count', '붙일 수. 안 주면 점만 붙고, 0 이면 지워져요']], ret: '다 붙이면 이행하는 프로미스',
    html: `<div id="app">여행<b id="badge"></b></div>
<button id="read">하나 읽기</button>
<button id="add">새 소식 오기</button>
<p id="out"></p>`,
    css: `#app {
  position: relative;
  display: grid;
  place-items: center;
  width: 80px;
  height: 80px;
  margin: 12px 12px 16px 0;
  font-weight: 700;
  color: white;
  background: #1d7f8c;
  border-radius: 20px;
}

#badge {
  position: absolute;
  top: -8px;
  right: -8px;
  min-width: 28px;
  line-height: 28px;
  text-align: center;
  background: #d63a3a;
  border-radius: 14px;
}`,
    code: `const badge = document.querySelector('#badge');
const out = document.querySelector('#out');
let unread = 3;

async function show() {
  // 위의 아이콘은 어디서나 보이게 흉내 낸 그림이에요
  badge.textContent = unread;
  badge.hidden = unread === 0;
  if (!navigator.setAppBadge) {
    out.textContent = '이 브라우저는 아이콘에 숫자를 못 붙여요.';
    return;
  }
  await navigator.setAppBadge(unread);
  out.textContent = \`setAppBadge(\${unread}) 를 불렀어요\`;
}

document.querySelector('#read').addEventListener('click', () => {
  unread = Math.max(0, unread - 1);
  show();
});
document.querySelector('#add').addEventListener('click', () => {
  unread = unread + 1;
  show();
});
show();`,
    see: ['install-prompt', 'push-api', 'notification', 'service-worker', 'html:idea-manifest', 'css:make-badge'],
    kw: '배지 뱃지 badge 앱 배지 안 읽은 수 읽지 않은 알림 개수 빨간 숫자 아이콘 숫자 PWA 웹 앱 Badging API clearAppBadge',
    mdn: 'Web/API/Navigator/setAppBadge',
  },
  {
    id: 'network-information', name: 'navigator.connection', ko: '인터넷 빠르기', cat: 'web', lv: 2, kind: 'api', tok: ['connection', 'effectiveType', 'downlink', 'saveData'],
    easy: '지금 인터넷이 얼마나 빠른지 어림해서 알려 줘요. 느릴 때 작은 사진을 보여 주거나, 영상을 저절로 틀지 않을 때 써요.',
    pro: 'effectiveType 은 실제로 잰 빠르기를 slow-2g, 2g, 3g, 4g 넷 가운데 하나로 알려 줘요. 와이파이나 5G 도 빠르면 4g 예요. downlink 는 1초에 받는 양(Mbps), rtt 는 갔다 오는 데 걸리는 시간(밀리초)이에요. 둘은 둥글려서 와요. 표준은 25 단위지만 크롬은 50kbps 와 50 밀리초 단위예요. saveData 는 사용자가 데이터 아끼기를 켰는지예요. 연결이 바뀌면 change 이벤트가 와요. 크롬 계열만 지원하고, 사파리와 파이어폭스에서는 navigator.connection 이 undefined 예요.',
    tips: ['가장 믿을 만한 것은 saveData 예요. 사용자가 스스로 켠 것이라, 참이면 자동 재생과 미리 받기를 꺼요.', '어림한 값이라 틀릴 때가 있어요. 사진을 조금 작게 보여 주는 데까지만 쓰고, 기능을 막지는 않아요.', '끊겼는지는 여기가 아니라 navigator.onLine 과 offline 이벤트로 봐요.'],
    html: `<div id="bars"><i></i><i></i><i></i><i></i></div>
<p id="out"></p>`,
    css: `#bars {
  display: flex;
  gap: 6px;
  align-items: end;
}

#bars i {
  width: 18px;
  height: 18px;
  background: #cfd6dd;
}

#bars i:nth-child(2) {
  height: 34px;
}

#bars i:nth-child(3) {
  height: 50px;
}

#bars i:nth-child(4) {
  height: 66px;
}

#bars .on {
  background: #2a8a57;
}`,
    code: `const bars = document.querySelectorAll('#bars i');
const out = document.querySelector('#out');
const types = ['slow-2g', '2g', '3g', '4g'];

function show() {
  const type = navigator.connection.effectiveType;
  const level = types.indexOf(type);
  bars.forEach((bar, i) => bar.classList.toggle('on', i <= level));
  out.textContent = \`\${type} 만큼 빨라요\`;

  const { downlink, rtt, saveData } = navigator.connection;
  console.log('1초에 받는 양:', downlink, 'Mbps');
  console.log('갔다 오는 시간:', rtt, '밀리초');
  console.log('데이터 아끼기:', saveData);
}

if (navigator.connection) {
  navigator.connection.onchange = show;
  show();
} else {
  out.textContent = '이 브라우저는 인터넷 빠르기를 알려 주지 않아요.';
}`,
    see: ['event-online', 'navigator', 'html:attr-loading', 'html:picture', 'battery'],
    kw: '네트워크 상태 인터넷 속도 와이파이 4g 5g 느린 인터넷 데이터 절약 Network Information API 연결 종류 rtt downlink effectiveType',
    mdn: 'Web/API/Navigator/connection',
  },
  {
    id: 'battery', name: 'navigator.getBattery()', ko: '배터리 남은 양', cat: 'web', lv: 2, kind: 'method', async: true, tok: ['getBattery', 'BatteryManager', 'levelchange'],
    easy: '배터리가 얼마나 남았고 충전하고 있는지 알려 줘요. 얼마 안 남았을 때 움직임을 줄이거나, 쓰던 글을 미리 저장할 때 써요.',
    pro: 'BatteryManager 객체를 주는 프로미스예요. level 은 0~1 사이의 수이고, charging 은 충전하고 있는지예요. chargingTime 은 다 찰 때까지, dischargingTime 은 다 닳을 때까지 남은 초이고, 알 수 없으면 Infinity 예요. 값이 바뀌면 levelchange 와 chargingchange 이벤트가 와요. 크롬 계열만 지원하고 https 나 localhost 에서만 돼요. 남은 양으로 사람을 가려낼 수 있다는 걱정 때문에 파이어폭스는 이 기능을 뺐고, 사파리에는 없어요.',
    tips: ['배터리가 없는 컴퓨터는 level 이 1 이고 charging 이 true 예요. 다 찬 노트북과 가려낼 수 없어요.', '받은 객체는 살아 있어요. 다시 부르지 않아도 level 을 읽으면 그때의 값이 나와요.', '없는 브라우저가 많으니 배터리로만 되는 기능은 만들지 않아요. 알면 조금 더 아껴 주는 데 써요.'],
    sig: 'navigator.getBattery()', ret: 'BatteryManager 객체를 주는 프로미스',
    html: `<div id="battery"><i id="fill"></i></div>
<p id="out"></p>`,
    css: `#battery {
  width: 160px;
  height: 64px;
  padding: 6px;
  border: 4px solid #56616c;
  border-radius: 14px;
}

#fill {
  display: block;
  width: 0;
  height: 100%;
  background: #2a8a57;
  border-radius: 6px;
}`,
    code: `const fill = document.querySelector('#fill');
const out = document.querySelector('#out');

async function watch() {
  const battery = await navigator.getBattery();

  function show() {
    const percent = Math.round(battery.level * 100);
    const state = battery.charging ? '충전하고 있어요' : '쓰고 있어요';
    fill.style.width = \`\${percent}%\`;
    out.textContent = \`\${percent}%, \${state}\`;
  }
  battery.addEventListener('levelchange', show);
  battery.addEventListener('chargingchange', show);
  show();
}

if (navigator.getBattery) {
  watch();
} else {
  out.textContent = '이 브라우저는 배터리를 알려 주지 않아요.';
}`,
    see: ['network-information', 'wake-lock', 'navigator', 'css:make-battery', 'html:meter', 'await'],
    kw: '배터리 밧데리 battery 충전 상태 잔량 남은 배터리 퍼센트 Battery Status API 절전 모드 BatteryManager',
    mdn: 'Web/API/Navigator/getBattery',
  },
  {
    id: 'push-api', name: 'PushManager', ko: '닫아 둬도 오는 알림', cat: 'web', lv: 3, kind: 'class', norun: true, async: true, tok: ['PushManager', 'pushManager', 'userVisibleOnly', 'PushSubscription'],
    easy: '사이트를 닫아 둔 동안에도 서버가 보낸 소식을 받아서 알림으로 보여 줘요. 비 예보나 답글처럼 제때 알려야 하는 것에 써요.',
    pro: 'subscribe() 는 브라우저 회사의 푸시 서버 주소와 내용을 잠글 열쇠가 든 구독을 만들어 줘요. 우리 서버가 그 주소로 글을 보내면, 브라우저가 서비스 워커를 깨워서 push 이벤트를 줘요. userVisibleOnly: true 는 받을 때마다 알림을 보여 주겠다는 약속이고, 크롬은 이것이 없으면 거부해요. applicationServerKey 에는 우리 서버가 보낸 것임을 확인할 공개 열쇠(VAPID)를 줘요. 아이폰은 iOS 16.4 부터, 홈 화면에 넣은 웹 앱에서만 돼요.',
    tips: ['구독에 든 주소는 그 사람에게 소식을 보낼 수 있는 열쇠나 마찬가지예요. 서버에만 두고 화면이나 기록에 남기지 않아요.', '들어오자마자 허락을 물으면 막기 쉽고, 한 번 막으면 코드로는 다시 물을 수 없어요. 무엇을 알려 줄지 보여 준 뒤에 물어요.', '보냈을 때 서버가 404 나 410 을 답하면 끊긴 구독이에요. 맡아 둔 목록에서 지워요.'],
    sig: 'registration.pushManager.subscribe(options)', params: [['options', '{ userVisibleOnly: true, applicationServerKey } 설정']], ret: 'PushSubscription 을 주는 프로미스',
    code: `// 서비스 워커와 서버가 있어야 해서 이 창에서는 돌릴 수 없어요
async function turnOn() {
  // 허락은 누른 동작 안에서 가장 먼저 물어요
  const permission = await Notification.requestPermission();
  if (permission !== 'granted') return console.log('허락하지 않았어요');

  await navigator.serviceWorker.register('/sw.js');
  const { pushManager } = await navigator.serviceWorker.ready;
  const response = await fetch('/push/public-key');
  const subscription = await pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: await response.text(),
  });
  // 서버가 이 구독을 맡아 뒀다가, 알릴 것이 생기면 여기로 보내요
  await fetch('/push/subscriptions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(subscription),
  });
}
document.querySelector('#alarm').addEventListener('click', turnOn);

// sw.js 쪽: 페이지가 닫혀 있어도 이 이벤트가 와요
self.addEventListener('push', (event) => {
  const { title, body } = event.data.json();
  event.waitUntil(self.registration.showNotification(title, { body }));
});`,
    see: ['service-worker', 'notification', 'badging', 'install-prompt', 'event-source', 'permissions-api'],
    kw: '푸시 알림 웹 푸시 push 알림 보내기 구독 백그라운드 알림 VAPID 서버 알림 sw.js 휴대폰 알림',
    since: 2022,
    mdn: 'Web/API/PushManager',
  },
  {
    id: 'install-prompt', name: 'beforeinstallprompt', ko: '앱으로 깔기 단추', cat: 'web', lv: 3, kind: 'event', norun: true, async: true, tok: ['beforeinstallprompt', 'appinstalled', 'BeforeInstallPromptEvent'],
    easy: '브라우저가 이 사이트를 앱처럼 깔 수 있다고 알려 주는 이벤트예요. 이것을 담아 뒀다가, 페이지의 단추를 눌렀을 때 까는 창을 띄워요.',
    pro: "이름, 아이콘, 시작 주소, display 를 적은 매니페스트가 있고 https 로 열린 사이트에 와요. 언제 올지는 정해져 있지 않고, 이미 깔았으면 오지 않아요. preventDefault() 는 브라우저가 스스로 띄우는 안내를 막아요. 담아 둔 이벤트의 prompt() 는 누른 동작 안에서 한 번만 부를 수 있고, outcome 이 'accepted' 나 'dismissed' 인 객체를 주는 프로미스예요. 크롬과 엣지, 삼성 인터넷 같은 크롬 계열에만 있어요.",
    tips: ['사파리와 파이어폭스에는 오지 않으니 단추를 처음에는 숨겨 두고, 이벤트가 왔을 때만 보여 줘요.', '아이폰에서는 공유 메뉴의 ‘홈 화면에 추가’ 로 깔아요. 단추 대신 그 길을 글로 알려 줘요.', '크롬과 엣지 158 부터는 navigator.install() 로 이 이벤트를 기다리지 않고 바로 물을 수 있어요.'],
    code: `// 매니페스트가 있는 https 사이트에만 와서, 이 창에서는 돌릴 수 없어요
// 단추는 <button id="install" hidden>앱으로 깔기</button> 처럼 숨겨 둬요
const button = document.querySelector('#install');
let saved;

window.addEventListener('beforeinstallprompt', (event) => {
  // 브라우저가 띄우는 안내를 막고, 단추를 누를 때 쓰게 담아 둬요
  event.preventDefault();
  saved = event;
  button.hidden = false;
});

button.addEventListener('click', async () => {
  const { outcome } = await saved.prompt();
  console.log(outcome === 'accepted' ? '깔기로 했어요' : '깔지 않았어요');
  // 한 이벤트로는 한 번만 물을 수 있어요
  button.hidden = true;
});

window.addEventListener('appinstalled', () => {
  console.log('앱으로 깔렸어요');
});`,
    see: ['html:idea-manifest', 'service-worker', 'badging', 'push-api', 'prevent-default', 'match-media', 'launch-queue'],
    kw: '앱 설치 설치 단추 홈 화면에 추가 바로 가기 만들기 PWA 프로그레시브 웹 앱 웹앱 설치하기 install a2hs add to home screen',
    mdn: 'Web/API/Window/beforeinstallprompt_event',
  },
  {
    id: 'shared-worker', name: 'SharedWorker', ko: '탭들이 함께 쓰는 워커', cat: 'web', lv: 3, kind: 'class', norun: true, tok: ['SharedWorker', 'onconnect'],
    easy: '같은 사이트의 여러 탭이 워커 하나를 함께 써요. 탭마다 따로 하던 서버 연결이나 계산을 한 번만 하고 나눠 가질 때 써요.',
    pro: '같은 주소로 만들면 이미 돌고 있는 워커에 붙어요. 탭마다 통로가 따로 생겨서 페이지는 worker.port 로, 워커는 connect 이벤트의 event.ports[0] 으로 글을 주고받아요. 쓰는 탭이 하나라도 있으면 살아 있고, 모두 닫으면 끝나요. 출처가 같은 페이지끼리만 함께 쓰고, 화면(DOM)은 만질 수 없어요. 컴퓨터에서는 크롬, 사파리 16, 파이어폭스에 다 있지만, 안드로이드의 크롬은 2026년 5월의 148 부터예요.',
    tips: ['addEventListener 로 들으면 port.start() 를 꼭 불러요. port.onmessage 에 함수를 넣으면 저절로 시작돼요.', '워커 안의 console.log 는 페이지의 콘솔에 안 나와요. 크롬은 chrome://inspect 의 Shared workers 에서 봐요.', '탭이 닫힌 것은 워커가 알 수 없어요. 페이지가 pagehide 이벤트에서 나간다고 알려 줘요.'],
    sig: 'new SharedWorker(url, options)', params: [['url', '워커 파일의 주소. 페이지와 출처가 같아야 해요'], ['options', "이름(name)이나 { type: 'module' }. 안 줘도 돼요"]], ret: 'SharedWorker 객체. port 로 글을 주고받아요',
    code: `// 워커가 따로 된 파일이어야 해서 이 창에서는 돌릴 수 없어요
const worker = new SharedWorker('trip-worker.js');

worker.port.addEventListener('message', (event) => {
  console.log('지금까지 연 탭:', event.data);
});
worker.port.start();

// 페이지를 떠날 때 알려 줘야 워커가 이 탭을 지워요
window.addEventListener('pagehide', () => {
  worker.port.postMessage('나가요');
});

// trip-worker.js 쪽: 탭이 붙을 때마다 connect 이벤트가 와요
const ports = new Set();
const tell = () => ports.forEach((port) => port.postMessage(ports.size));

self.addEventListener('connect', (event) => {
  const port = event.ports[0];
  port.addEventListener('message', () => {
    ports.delete(port);
    tell();
  });
  port.start();
  ports.add(port);
  tell();
});`,
    see: ['web-worker', 'broadcast-channel', 'message-channel', 'web-locks', 'service-worker', 'post-message'],
    kw: '셰어드 워커 공유 워커 여러 탭 함께 쓰기 탭 사이 통신 워커 하나 웹소켓 하나로 백그라운드 스레드 port',
    since: 2022,
    mdn: 'Web/API/SharedWorker',
  },
  {
    id: 'scheduler', name: 'scheduler.postTask() · scheduler.yield()', ko: '급한 일 먼저 하기', cat: 'web', lv: 3, kind: 'method', async: true, tok: ['scheduler', 'postTask', 'TaskController'],
    easy: '할 일마다 얼마나 급한지 적어 줄을 세워요. 긴 일을 하다가 잠깐 비켜 주면, 그사이에 누른 단추가 바로 반응해요.',
    pro: "postTask() 는 일을 줄에 세우고, 급한 것부터 하나씩 꺼내 해요. priority 는 바로 반응해야 하는 'user-blocking', 보통인 'user-visible', 나중에 해도 되는 'background' 셋이고, 안 적으면 'user-visible' 이에요. yield() 는 하던 일을 거기서 끊어 화면과 클릭에 자리를 내준 뒤, 이어질 부분을 줄 앞쪽에 세워요. 그래서 setTimeout(…, 0) 으로 끊는 것보다 빨리 돌아와요. 크롬 129 와 파이어폭스 142 부터 둘 다 되고, 사파리에는 아직 없어요.",
    tips: ['0.05초(50 밀리초)를 넘는 일은 누른 것을 늦게 만들어요. 목록을 돌 때 몇 개마다 await scheduler.yield() 를 넣어 끊어요.', '사파리까지 챙기려면 await (globalThis.scheduler?.yield?.() ?? new Promise((r) => setTimeout(r))) 로 적어요.', '{ signal } 로 중단 신호를 주면 아직 안 한 일을 줄에서 뺄 수 있어요.'],
    sig: 'scheduler.postTask(callback, options)', params: [['callback', '할 일'], ['options', '{ priority, delay, signal } 설정. 안 줘도 돼요']], ret: '콜백이 돌려준 값을 주는 프로미스',
    html: `<ol id="list"></ol>`,
    css: `#list li {
  width: 240px;
  padding: 6px 12px;
  margin-bottom: 6px;
  color: #17324d;
  background: #dbe9f8;
}

#list .user-blocking {
  background: #ffd9a8;
}`,
    code: `const list = document.querySelector('#list');

function add(text, name = '') {
  const li = document.createElement('li');
  li.textContent = text;
  li.className = name;
  list.append(li);
}

function ask(text, priority) {
  scheduler.postTask(() => add(text, priority), { priority });
}

async function longWork() {
  for (const city of ['서울', '부산', '제주']) {
    add(\`\${city} 날씨 정리\`);
    // 여기서 비켜 줘서 급한 일이 사이에 끼어들어요
    await scheduler.yield();
  }
}

if (globalThis.scheduler?.yield) {
  ask('기록 보내기', 'background');
  longWork();
  ask('누른 단추에 답하기', 'user-blocking');
} else {
  add('이 브라우저에는 아직 scheduler 가 없어요');
}`,
    see: ['request-idle-callback', 'set-timeout', 'queue-microtask', 'web-worker', 'request-animation-frame', 'event-loop'],
    kw: '스케줄러 작업 우선순위 긴 작업 나누기 화면 멈춤 버벅임 메인 스레드 양보 postTask yield INP 반응 속도 우선순위 큐',
    mdn: 'Web/API/Scheduler',
  },
  {
    id: 'xml-http-request', name: 'XMLHttpRequest', ko: '옛 방식의 서버 통신', cat: 'web', lv: 3, kind: 'class', old: true, tok: ['XMLHttpRequest', 'responseType', 'onreadystatechange'],
    easy: 'fetch() 가 나오기 전에 서버와 자료를 주고받던 방법이에요. 새 코드에는 fetch() 를 쓰고, 옛 코드를 읽을 때 알아보면 돼요.',
    pro: "open() 으로 방법과 주소를 정하고 send() 로 보내면, 답이 왔을 때 load 이벤트가 와요. 프로미스가 아니라 이벤트로 알려 줘서 요청이 이어지면 콜백이 겹겹이 쌓여요. responseType 을 'json' 으로 두면 response 에 바꾼 값이 들어 있고, 안 두면 글 그대로예요. 404 나 500 이 와도 load 는 오니 status 를 봐야 하고, error 이벤트는 연결이 안 됐을 때만 와요. 이름에 XML 이 있지만 어떤 자료든 받아요.",
    tips: ['파일을 올리는 진행률은 지금도 이것으로 봐요. fetch() 에는 올린 양을 알려 주는 이벤트가 없어서 request.upload 의 progress 를 써요.', 'open() 의 셋째 값이 false 인 코드를 보면 바꿔요. 답이 올 때까지 페이지 전체가 멈춰요.', 'onreadystatechange 안에서 readyState === 4 를 보는 옛 코드는 load 이벤트 하나로 바꿀 수 있어요.'],
    sig: 'new XMLHttpRequest()', ret: 'XMLHttpRequest 객체. open() 뒤에 send() 로 보내요',
    html: `<ul id="list"></ul>`,
    css: `#list li {
  margin: 4px 0;
}`,
    code: `const list = document.querySelector('#list');
const request = new XMLHttpRequest();
request.open('GET', 'cities.json');
request.responseType = 'json';

request.addEventListener('load', () => {
  // 404 여도 load 는 와서 상태를 따로 봐요
  if (request.status !== 200) return;
  for (const { city, weather, temp } of request.response) {
    const li = document.createElement('li');
    li.textContent = \`\${city} \${weather} \${temp}도\`;
    list.append(li);
  }
});
request.addEventListener('error', () => {
  list.textContent = '연결하지 못했어요';
});
request.send();`,
    see: ['fetch', 'fetch-options', 'fetch-error', 'abort-controller', 'form-data', 'callback'],
    kw: 'XHR 엑스에이치알 ajax 에이잭스 아작스 비동기 통신 옛날 방식 업로드 진행률 readyState onreadystatechange 서버 요청',
    mdn: 'Web/API/XMLHttpRequest',
  },
  {
    id: 'webgl', name: 'WebGL', ko: '그래픽 카드로 그리기', cat: 'web', lv: 3, kind: 'api', tok: ['webgl2', 'webgl', 'WebGL2RenderingContext', 'createShader', 'drawArrays'],
    easy: '<canvas> 에 그릴 때 그래픽 카드의 힘을 써요. 입체 지도나 게임처럼 많은 점을 한꺼번에 그려야 할 때 2d 그리기보다 훨씬 빨라요.',
    pro: "canvas.getContext('webgl2') 로 얻은 객체로 일을 맡겨요. 그리는 법은 자바스크립트가 아니라 GLSL 이라는 말로 적은 셰이더 둘이에요. 정점 셰이더는 세모의 꼭짓점이 놓일 자리를, 조각 셰이더는 칸마다의 색을 정해요. 둘을 이어 program 을 만들고 drawArrays() 로 그려요. 화면의 자리는 가운데가 0 이고 왼쪽 아래가 -1, 오른쪽 위가 1 이에요. WebGL 2 는 2021년의 사파리 15 부터 세 브라우저에 다 있어요.",
    tips: ['셰이더를 잘못 적어도 오류가 나지 않고 빈 화면만 나와요. gl.getShaderInfoLog(shader) 로 까닭을 물어봐요.', '세모 하나에도 이만큼을 적어야 해요. 입체를 만들 때는 이것을 감싼 라이브러리를 쓰는 편이 빨라요.', '기기가 바쁘면 그래픽 카드의 기억이 통째로 날아가기도 해요. webglcontextlost 이벤트를 듣고 다시 그릴 준비를 해요.'],
    sig: "canvas.getContext('webgl2')", ret: 'WebGL2RenderingContext 객체. 쓸 수 없으면 null',
    html: `<canvas width="320" height="180"></canvas>
<p><label>해의 높이
  <input type="range" id="height" max="1" step="0.01" value="0.5">
</label></p>

<script id="corner" type="x-shader/x-vertex">#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID % 2, gl_VertexID / 2);
  gl_Position = vec4(p * 4.0 - 1.0, 0.0, 1.0);
}
</script>
<script id="sky" type="x-shader/x-fragment">#version 300 es
precision highp float;
uniform float height;
out vec4 color;

void main() {
  vec2 p = gl_FragCoord.xy / 180.0;
  vec3 low = mix(vec3(1.0, 0.6, 0.35), vec3(0.8, 0.93, 1.0), height);
  vec3 high = mix(vec3(0.25, 0.25, 0.5), vec3(0.2, 0.55, 0.95), height);
  float sun = smoothstep(0.2, 0.19, distance(p, vec2(0.9, height)));
  color = vec4(mix(mix(low, high, p.y), vec3(1.0, 0.9, 0.5), sun), 1.0);
}
</script>`,
    css: `canvas {
  width: 320px;
  max-width: 100%;
  border-radius: 12px;
}`,
    code: `const canvas = document.querySelector('canvas');
const gl = canvas.getContext('webgl2');
const program = gl.createProgram();

function add(type, id) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, document.querySelector(id).textContent);
  gl.compileShader(shader);
  gl.attachShader(program, shader);
}
// 꼭짓점 셋으로 캔버스를 다 덮고, 칸마다 하늘과 해의 색을 정해요
add(gl.VERTEX_SHADER, '#corner');
add(gl.FRAGMENT_SHADER, '#sky');
gl.linkProgram(program);
gl.useProgram(program);

const range = document.querySelector('#height');
const height = gl.getUniformLocation(program, 'height');

function draw() {
  // 자바스크립트의 값은 uniform 으로 셰이더에 넘겨요
  gl.uniform1f(height, range.valueAsNumber);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
range.addEventListener('input', draw);
draw();`,
    see: ['canvas-2d', 'webgpu', 'canvas-loop', 'offscreen-canvas', 'typed-array', 'html:vs-svg-canvas'],
    kw: '웹지엘 웹글 WebGL2 3D 입체 그래픽 셰이더 shader GLSL GPU 그래픽 카드 게임 만들기 삼차원 쓰리디 정점 조각',
    since: 2021,
    mdn: 'Web/API/WebGL_API',
  },
  {
    id: 'webgpu', name: 'navigator.gpu', ko: '새 그래픽 카드 쓰기', cat: 'web', lv: 3, kind: 'api', async: true, tok: ['WebGPU', 'requestAdapter', 'requestDevice', 'GPUDevice'],
    easy: '그래픽 카드를 쓰는 새 방법이에요. WebGL 보다 요즘 기기에 잘 맞아서 더 빠르고, 그림이 아닌 큰 계산도 맡길 수 있어요.',
    pro: 'navigator.gpu.requestAdapter() 로 그래픽 카드를 고르고 requestDevice() 로 일을 맡길 장치를 받아요. 쓸 수 없는 기기면 adapter 가 null 이에요. 셰이더는 WGSL 이라는 말로 적어 파이프라인으로 묶어요. 할 일은 바로 하지 않고 인코더에 차례로 적어 두었다가 queue.submit() 으로 한 번에 보내요. https 나 localhost 에서만 있어요. 크롬 113 과 사파리 26 부터 되고, 파이어폭스는 윈도우가 141, 애플 칩을 쓰는 맥이 147 부터예요. 파이어폭스의 리눅스와 안드로이드 판은 아직이에요.',
    tips: ['아직 안 되는 기기가 많아서 navigator.gpu 와 adapter 를 둘 다 살펴요. 안 되면 WebGL 로 그려요.', '큰 배열을 계산할 때는 캔버스 없이 계산 파이프라인(createComputePipeline)만 써요. 화면에 그리지 않아도 돼요.', '잘못 적으면 예외 대신 콘솔에 경고가 떠요. device 의 uncapturederror 이벤트로도 받을 수 있어요.'],
    sig: 'navigator.gpu.requestAdapter(options)', params: [['options', "{ powerPreference: 'low-power' } 같은 설정. 안 줘도 돼요"]], ret: 'GPUAdapter 를 주는 프로미스. 없으면 null',
    html: `<canvas width="320" height="180"></canvas>
<p id="out"></p>

<script id="wgsl" type="text/wgsl">
@vertex
fn corner(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  var points = array(vec2f(-0.8, -1), vec2f(0, 0.7), vec2f(0.8, -1));
  return vec4f(points[i], 0, 1);
}

@fragment
fn paint(@builtin(position) p: vec4f) -> @location(0) vec4f {
  // 위에서 70칸까지는 눈이 쌓인 흰색이에요
  return select(vec4f(0.2, 0.5, 0.4, 1), vec4f(1), p.y < 70);
}
</script>`,
    css: `canvas {
  width: 320px;
  max-width: 100%;
  border-radius: 12px;
}`,
    code: `async function draw() {
  const adapter = await navigator.gpu?.requestAdapter();
  if (!adapter) return '이 기기에서는 아직 WebGPU 를 쓸 수 없어요';
  const device = await adapter.requestDevice();

  const context = document.querySelector('canvas').getContext('webgpu');
  const format = navigator.gpu.getPreferredCanvasFormat();
  context.configure({ device, format });
  const code = document.querySelector('#wgsl').textContent;
  const module = device.createShaderModule({ code });
  const pipeline = device.createRenderPipeline({
    layout: 'auto',
    vertex: { module },
    fragment: { module, targets: [{ format }] },
  });

  const encoder = device.createCommandEncoder();
  const view = context.getCurrentTexture().createView();
  const clearValue = [0.7, 0.87, 1, 1];
  const sky = { view, clearValue, loadOp: 'clear', storeOp: 'store' };
  const pass = encoder.beginRenderPass({ colorAttachments: [sky] });
  pass.setPipeline(pipeline);
  pass.draw(3);
  pass.end();
  // 여기까지는 적어 둔 것이고, 이 줄에서 그래픽 카드로 보내요
  device.queue.submit([encoder.finish()]);
}
draw().then((reason) => document.querySelector('#out').append(reason ?? ''));`,
    see: ['webgl', 'canvas-2d', 'offscreen-canvas', 'typed-array', 'webassembly', 'web-worker'],
    kw: '웹지피유 WebGPU GPU 그래픽 카드 WGSL 셰이더 3D 컴퓨트 계산 인공지능 빠른 그래픽 requestAdapter',
    mdn: 'Web/API/WebGPU_API',
  },
  {
    id: 'webassembly', name: 'WebAssembly', ko: '다른 언어로 만든 코드', cat: 'web', lv: 3, kind: 'api', async: true, module: true, tok: ['WebAssembly', 'instantiateStreaming', 'wasm'],
    easy: 'C 나 러스트 같은 언어로 짠 프로그램을 브라우저에서 돌려요. 사진 편집이나 영상 바꾸기처럼 계산이 아주 많은 일에 써요.',
    pro: '짠 코드를 미리 .wasm 파일로 바꿔 두면, 브라우저는 그것을 받아 거의 그대로 돌려요. instantiate() 는 { module, instance } 를 주는 프로미스이고, 내보낸 함수는 instance.exports 에 있어요. 함수로 주고받는 것은 거의 수라서, 글이나 배열은 함께 쓰는 메모리(WebAssembly.Memory)에 적어 놓고 그 자리를 알려 줘요. DOM 은 직접 만지지 못하고 자바스크립트 함수를 불러서 바꿔요.',
    tips: ["파일로 받을 때는 WebAssembly.instantiateStreaming(fetch('add.wasm')) 을 써요. 받으면서 바꿔서 더 빨라요.", '서버가 .wasm 을 application/wasm 으로 보내야 instantiateStreaming() 이 돼요. 아니면 TypeError 가 나요.', '짧은 계산은 오갈 때 드는 시간 때문에 자바스크립트보다 느릴 수 있어요. 한 번에 많이 맡길 때 이득이에요.'],
    sig: 'WebAssembly.instantiate(bytes, imports)', params: [['bytes', '.wasm 파일의 바이트'], ['imports', '안에서 부를 자바스크립트 함수와 메모리. 안 줘도 돼요']], ret: '{ module, instance } 를 주는 프로미스',
    code: `// 여느 때는 .wasm 파일로 받아요. 여기서는 보이게 바이트를 그대로 적었어요
const bytes = new Uint8Array([
  // 첫머리: 웹어셈블리 파일이라는 표시와 판 번호
  0, 97, 115, 109, 1, 0, 0, 0,
  // 함수의 꼴: 정수 둘을 받아 정수 하나를 돌려줘요
  1, 7, 1, 96, 2, 127, 127, 1, 127,
  // 함수가 하나 있고, 위의 첫째 꼴이에요
  3, 2, 1, 0,
  // 그 함수를 add 라는 이름으로 내보내요
  7, 7, 1, 3, 97, 100, 100, 0, 0,
  // 함수의 몸: 첫째 값과 둘째 값을 꺼내 더해요
  10, 9, 1, 7, 0, 32, 0, 32, 1, 106, 11,
]);

const { instance } = await WebAssembly.instantiate(bytes);
const { add } = instance.exports;
console.log(add(18, 3));

// 정수로 정해 둔 함수라서 소수는 버려져요
console.log(add(1.9, 1.9));`,
    see: ['array-buffer', 'typed-array', 'web-worker', 'shared-array-buffer', 'fetch', 'webgpu'],
    kw: '웹어셈블리 와즘 wasm 러스트 rust C C++ 컴파일 빠른 계산 네이티브 이미지 처리 바이너리',
    mdn: 'WebAssembly/Guides/Using_the_JavaScript_API',
  },
  {
    id: 'webrtc', name: 'RTCPeerConnection', ko: '브라우저끼리 바로 잇기', cat: 'web', lv: 3, kind: 'class', module: true, async: true, tok: ['RTCPeerConnection', 'createDataChannel', 'setLocalDescription', 'setRemoteDescription'],
    easy: '서버를 거치지 않고 두 사람의 브라우저를 바로 이어요. 영상 통화나 화면 함께 보기, 파일 바로 보내기에 써요.',
    pro: '한쪽이 연결하자는 글(offer)을, 다른 쪽이 답(answer)을 만들어 서로 바꿔 가지면 이어져요. setLocalDescription() 은 인수 없이 부르면 때에 맞는 글을 스스로 만들고, 서로에게 갈 수 있는 길(ICE 후보)을 찾기 시작해요. 그 글을 건네주는 일은 정해져 있지 않아서 웹소켓 같은 것으로 직접 해야 해요. 영상과 소리는 addTrack(), 글과 파일은 createDataChannel() 로 보내요. 오가는 것은 모두 암호로 잠겨요.',
    tips: ['집 공유기 뒤의 기기끼리는 제 바깥 주소를 몰라요. iceServers 에 주소를 알려 주는 STUN 서버를 적어요.', '회사나 학교 망처럼 바로 잇지 못하는 곳도 있어요. 대신 전해 주는 TURN 서버를 따로 두어야 해요.', '여럿이 통화하면 사람마다 하나씩 이어야 해서 금방 느려져요. 대여섯 명이 넘으면 가운데서 나눠 주는 서버를 둬요.'],
    sig: 'new RTCPeerConnection(configuration)', params: [['configuration', '{ iceServers } 같은 설정. 안 주면 같은 망 안에서만 이어져요']], ret: 'RTCPeerConnection 객체. 글을 바꿔 가지면 이어져요',
    html: `<p>봄이 보낸 글</p>
<b>내일 비 온대. 우산 챙겨!</b>
<p>여름이 받은 글</p>
<b>기다리고 있어요</b>`,
    css: `b {
  display: block;
  width: fit-content;
  padding: 10px 16px;
  color: #17324d;
  background: #d9ecff;
  border-radius: 16px 16px 4px 16px;
}

b:last-child {
  background: #e9e4f7;
  border-radius: 16px 16px 16px 4px;
}`,
    code: `// 한 페이지 안에서 봄과 여름 두 사람인 셈 쳐요
const spring = new RTCPeerConnection();
const summer = new RTCPeerConnection();
const [sent, got] = document.querySelectorAll('b');

const channel = spring.createDataChannel('chat');
channel.addEventListener('open', () => channel.send(sent.textContent));
summer.addEventListener('datachannel', (event) => {
  event.channel.addEventListener('message', ({ data }) => {
    got.textContent = data;
  });
});
spring.addEventListener('connectionstatechange', () => {
  if (spring.connectionState === 'failed') got.textContent = '잇지 못했어요';
});

function describe(peer) {
  return new Promise((resolve) => {
    peer.addEventListener('icecandidate', (event) => {
      // null 이 오면 길을 다 찾은 거예요. 찾은 길도 글에 들어 있어요
      if (!event.candidate) resolve(peer.localDescription);
    });
    peer.setLocalDescription();
  });
}
// 진짜로는 이 글을 서버가 상대에게 건네줘요
await summer.setRemoteDescription(await describe(spring));
await spring.setRemoteDescription(await describe(summer));`,
    see: ['websocket', 'get-user-media', 'get-display-media', 'broadcast-channel', 'message-channel', 'media-recorder'],
    kw: '웹알티씨 WebRTC 화상 통화 영상 통화 화면 공유 P2P 피투피 실시간 통신 시그널링 STUN TURN ICE 데이터 채널',
    mdn: 'Web/API/RTCPeerConnection',
  },
  {
    id: 'picture-in-picture', name: 'requestPictureInPicture()', ko: '영상을 작은 창으로', cat: 'web', lv: 2, kind: 'method', manual: true, async: true, tok: ['requestPictureInPicture', 'exitPictureInPicture', 'pictureInPictureElement'],
    easy: '영상을 늘 맨 위에 떠 있는 작은 창으로 빼내요. 다른 탭이나 다른 프로그램을 쓰면서도 계속 볼 수 있어요.',
    pro: '<video> 요소에 부르면 작은 창이 뜨고, 그 요소에 enterpictureinpicture 이벤트가 와요. 지금 떠 있는 영상은 document.pictureInPictureElement 이고, document.exitPictureInPicture() 로 닫아요. 누른 동작 안에서 부르지 않으면 NotAllowedError, 영상의 정보를 아직 못 받았으면 InvalidStateError 로 거부돼요. 작은 창은 한 번에 하나만 떠요. 크롬과 사파리는 오래전부터 되고, 파이어폭스는 2026년 7월의 153 부터 컴퓨터에서 돼요.',
    tips: ['이 창에는 브라우저가 만든 단추만 나와요. 직접 만든 자막이나 단추까지 띄우려면 documentPictureInPicture 를 써요.', '떠 있는 동안 원래 자리가 비어 보여요. CSS 의 video:picture-in-picture 로 그 자리를 꾸며요.', '빼내면 안 되는 영상에는 disablepictureinpicture 속성을 적어요. 파이어폭스에서는 단추만 숨어요.'],
    sig: 'video.requestPictureInPicture()', ret: 'PictureInPictureWindow 를 주는 프로미스',
    html: `<video src="jeju.mp4" width="320" autoplay loop muted playsinline></video>
<p><button>작은 창으로</button></p>
<p id="out"></p>`,
    code: `const video = document.querySelector('video');
const button = document.querySelector('button');
const out = document.querySelector('#out');

button.addEventListener('click', async () => {
  try {
    if (document.pictureInPictureElement) {
      await document.exitPictureInPicture();
    } else {
      await video.requestPictureInPicture();
    }
  } catch (e) {
    out.textContent = \`띄우지 못했어요 (\${e.name})\`;
  }
});

// 작은 창의 닫기 단추로 닫을 수도 있어서, 글은 이벤트에서 바꿔요
video.addEventListener('enterpictureinpicture', () => {
  button.textContent = '제자리로';
});
video.addEventListener('leavepictureinpicture', () => {
  button.textContent = '작은 창으로';
});`,
    see: ['document-pip', 'css:picture-in-picture', 'html:video', 'media-element', 'media-session', 'get-display-media'],
    kw: 'PiP 피아이피 피입 화면 속 화면 작은 화면 떠 있는 영상 띄우기 미니 플레이어 팝업 플레이어 동영상 따로 보기',
    since: 2026,
    mdn: 'Web/API/HTMLVideoElement/requestPictureInPicture',
  },
  {
    id: 'document-pip', name: 'documentPictureInPicture', ko: '페이지 일부를 작은 창으로', cat: 'web', lv: 3, kind: 'api', manual: true, async: true, tok: ['documentPictureInPicture', 'requestWindow'],
    easy: '시계나 할 일 목록처럼 페이지의 한 부분을 늘 맨 위에 떠 있는 작은 창으로 빼내요. 영상이 아니어도 되고, 그 안의 단추도 눌러져요.',
    pro: 'requestWindow() 는 비어 있는 작은 창을 띄우고 그 창의 window 를 주는 프로미스예요. 페이지의 요소를 small.document.body 에 옮겨 담으면 돼요. 스크립트는 그대로 원래 페이지에서 돌아서, 요소에 붙인 이벤트도 살아 있어요. 스타일은 따라가지 않으니 <style> 이나 <link> 를 베껴 넣어요. 누른 동작 안에서만 되고, iframe 안에서는 NotAllowedError 가 나요. 크롬 116 과 파이어폭스 151 부터 컴퓨터에서 되고, 사파리와 휴대폰에는 아직 없어요.',
    tips: ['작은 창을 닫으면 그 안의 요소도 함께 사라져요. pagehide 이벤트에서 원래 자리로 되돌려요.', 'width 와 height 는 둘 다 주거나 둘 다 빼요. 하나만 주면 RangeError 가 나요.', '영상 하나만 띄울 때는 video.requestPictureInPicture() 가 더 간단하고 사파리에서도 돼요.'],
    sig: 'documentPictureInPicture.requestWindow(options)', params: [['options', '{ width, height } 작은 창의 크기. 안 줘도 돼요']], ret: '작은 창의 window 를 주는 프로미스',
    html: `<div id="memo">
  <b>제주 준비물</b>
  <label><input type="checkbox"> 우산</label>
  <label><input type="checkbox"> 충전기</label>
</div>
<button id="float">작은 창으로</button>
<p id="out"></p>`,
    css: `#memo {
  display: grid;
  gap: 8px;
  width: 180px;
  padding: 16px;
  margin-bottom: 12px;
  color: #4a3b00;
  background: #ffe98a;
}`,
    code: `const memo = document.querySelector('#memo');
const out = document.querySelector('#out');

async function float() {
  const size = { width: 240, height: 180 };
  const small = await documentPictureInPicture.requestWindow(size);
  // 빈 창이라서 모양도 따로 옮겨 줘야 해요
  for (const style of document.querySelectorAll('style')) {
    small.document.head.append(style.cloneNode(true));
  }
  small.document.body.append(memo);
  // 닫으면 메모를 원래 자리로 돌려놓아요
  small.addEventListener('pagehide', () => document.body.prepend(memo));
}

document.querySelector('#float').addEventListener('click', async () => {
  if (!('documentPictureInPicture' in window)) {
    out.textContent = '이 브라우저에는 아직 이 기능이 없어요';
    return;
  }
  try {
    await float();
  } catch (e) {
    // 이 미리보기 창은 iframe 이라 NotAllowedError 가 나요
    out.textContent = \`띄우지 못했어요 (\${e.name})\`;
  }
});`,
    see: ['picture-in-picture', 'css:picture-in-picture', 'html:dialog', 'set-interval', 'get-display-media', 'event-click'],
    kw: 'PiP 도큐먼트 피아이피 항상 위에 떠 있는 창 미니 창 메모 띄우기 타이머 띄우기 팝업 창 위젯 Document Picture-in-Picture',
    mdn: 'Web/API/Document_Picture-in-Picture_API',
  },
  {
    id: 'barcode-detector', name: 'BarcodeDetector', ko: 'QR 코드 읽기', cat: 'web', lv: 3, kind: 'class', async: true, tok: ['BarcodeDetector', 'rawValue'],
    easy: '사진이나 카메라 화면에서 QR 코드와 바코드를 찾아 글로 읽어 줘요. 표를 확인하거나 물건을 찾을 때 써요.',
    pro: "detect() 에 그림, 영상, 캔버스, Blob 을 주면 찾은 것의 배열을 주는 프로미스예요. 하나하나에 읽은 글(rawValue), 종류(format), 자리(boundingBox)가 들어 있고, 못 찾으면 빈 배열이에요. 찾을 종류는 만들 때 formats 에 'qr_code' 나 'ean_13' 처럼 적어요. 운영체제가 가진 기능을 빌려 써서 기기마다 읽는 종류가 달라요. 크롬 계열에만 있고, 그것도 안드로이드와 맥, 크롬OS 에서만 돼요.",
    tips: ['이 기기가 무엇을 읽는지는 BarcodeDetector.getSupportedFormats() 메서드가 프로미스로 알려 줘요.', '카메라로 읽을 때는 <video> 요소를 그대로 넘겨요. 앞의 답을 받은 뒤에 다음 것을 넘겨야 밀리지 않아요.', '읽은 글은 모르는 사람이 만든 것일 수 있어요. 주소가 나와도 바로 열지 말고, 보여 준 뒤에 물어봐요.'],
    sig: 'detector.detect(image)', params: [['image', '<img>, <video>, <canvas>, Blob, ImageData 같은 그림']], ret: '찾은 바코드의 배열을 주는 프로미스',
    html: `<div id="ticket">
  <img alt="제주 가는 비행기 표의 QR 코드" src="data:image/png;base64,
iVBORw0KGgoAAAANSUhEUgAAANgAAADYAQAAAAChWxBAAAAA2ElEQVR42u1XQQ7DMAiD/f/PHtig
ZYdeJ81KWiVCnCwDNoHn84rnc3M396tc6sRx12uEnd1WD7+NnLgVX/XijAxrN617s8ozLfFNww28
jWzwzcBM9d+OTxt8Y1cI8IiM9I8/tWFHjJP+YaQhyRrCrT5rrKBRoWDNhDGbL00f0BR2tQJh5l+Q
C5JBmulf8SXnGYQmL+q3PwgWUjrhtz+wE9ujwc2fSRBIG01MWunf9/ZA9qz8y2d9EC6KhOH+MH2X
rRZW/O3GIH8dbvNlNwZd1EIz/3Jz/5p7A6eGjJQ7mPYAAAAAAElFTkSuQmCC">
  <i id="box" hidden></i>
</div>
<p id="out"></p>`,
    css: `#ticket {
  position: relative;
  width: 216px;
}

#box {
  position: absolute;
  outline: 5px solid crimson;
}`,
    code: `const ticket = document.querySelector('img');
const box = document.querySelector('#box');

async function read() {
  if (!window.BarcodeDetector) return '이 브라우저는 아직 QR 을 못 읽어요';
  // 그림을 다 읽은 뒤에 넘겨야 해요
  await ticket.decode();
  const detector = new BarcodeDetector({ formats: ['qr_code'] });
  const [code] = await detector.detect(ticket);
  if (!code) return 'QR 을 찾지 못했어요';

  const { x, y, width, height } = code.boundingBox;
  box.style.inset = \`\${y}px auto auto \${x}px\`;
  box.style.width = \`\${width}px\`;
  box.style.height = \`\${height}px\`;
  box.hidden = false;
  return \`읽은 글: \${code.rawValue}\`;
}

read().then((text) => {
  document.querySelector('#out').textContent = text;
});`,
    see: ['get-user-media', 'image-decode', 'html:video', 'canvas-draw-image', 'html:input-file', 'blob-file'],
    kw: 'QR 코드 큐알 큐알코드 바코드 스캐너 스캔 읽기 인식 카메라로 찍기 표 확인 ean qr_code Shape Detection',
    mdn: 'Web/API/BarcodeDetector',
  },
  {
    id: 'web-bluetooth', name: 'navigator.bluetooth', ko: '블루투스 기기 잇기', cat: 'web', lv: 3, kind: 'api', manual: true, async: true, tok: ['bluetooth', 'gatt', 'getPrimaryService', 'getCharacteristic'],
    easy: '가까이 있는 블루투스 기기를 골라 웹 페이지와 이어요. 온도계나 심박 띠, 전구 같은 작은 기기의 값을 읽고 바꿀 때 써요.',
    pro: 'requestDevice() 를 누른 동작 안에서 부르면 브라우저가 기기 목록을 띄우고, 사용자가 고른 것 하나만 페이지에 줘요. 값은 서비스 안의 특성(characteristic)에 나뉘어 있어서 잇기, 서비스, 특성, 읽기의 차례로 찾아가요. filters 나 optionalServices 에 적지 않은 서비스는 이은 뒤에도 못 읽어요. 읽은 값은 DataView 라서 getUint8(0) 처럼 바이트로 꺼내요. https 나 localhost 에서만 되고, 크롬 계열에만 있어요. 사파리와 파이어폭스는 지원하지 않아요.',
    tips: ['전력을 적게 쓰는 방식(BLE)의 기기만 돼요. 소리를 내는 스피커와 이어폰은 다른 방식이라 여기서 다룰 수 없어요.', '값이 바뀔 때마다 받으려면 startNotifications() 를 부르고 characteristicvaluechanged 이벤트를 들어요.', '멀어지면 연결이 끊겨요. device 의 gattserverdisconnected 이벤트에서 다시 device.gatt.connect() 해요.'],
    sig: 'navigator.bluetooth.requestDevice(options)', params: [['options', '{ filters, optionalServices } 목록에 보여 줄 기기와 읽을 서비스']], ret: '고른 BluetoothDevice 를 주는 프로미스',
    html: `<button id="find">기기 고르기</button>
<p id="out">배터리 양을 알려 주는 기기를 찾아요</p>`,
    code: `const out = document.querySelector('#out');

async function readBattery() {
  const filters = [{ services: ['battery_service'] }];
  const device = await navigator.bluetooth.requestDevice({ filters });
  out.textContent = \`\${device.name} 에 잇고 있어요\`;

  const server = await device.gatt.connect();
  const service = await server.getPrimaryService('battery_service');
  const level = await service.getCharacteristic('battery_level');
  const value = await level.readValue();
  // 값은 바이트로 와요. 첫 바이트가 0~100 사이의 수예요
  return \`\${device.name} 배터리 \${value.getUint8(0)}%\`;
}

document.querySelector('#find').addEventListener('click', async () => {
  if (!navigator.bluetooth) {
    out.textContent = '이 브라우저는 블루투스 기기를 다루지 못해요';
    return;
  }
  try {
    out.textContent = await readBattery();
  } catch (e) {
    // 이 미리보기 창은 블루투스를 허락받지 않아서 SecurityError 가 나요
    out.textContent = \`잇지 못했어요 (\${e.name})\`;
  }
});`,
    see: ['web-usb', 'data-view', 'geolocation', 'permissions-api', 'await', 'event-click', 'web-nfc'],
    kw: '블루투스 bluetooth BLE 무선 기기 연결 페어링 센서 심박수 온도계 전구 사물 인터넷 IoT GATT Web Bluetooth',
    mdn: 'Web/API/Web_Bluetooth_API',
  },
  {
    id: 'web-usb', name: 'navigator.usb · navigator.serial', ko: 'USB 기기와 주고받기', cat: 'web', lv: 3, kind: 'api', manual: true, async: true, tok: ['usb', 'serial', 'requestPort', 'baudRate'],
    easy: '컴퓨터에 꽂은 기기를 골라 웹 페이지에서 바로 값을 주고받아요. 센서를 단 작은 보드나 영수증 프린터를 프로그램을 깔지 않고 쓸 수 있어요.',
    pro: 'navigator.usb 는 USB 기기와 바이트를 바로 주고받고, navigator.serial 은 글이 줄줄이 흘러오는 시리얼 포트를 스트림으로 읽고 써요. 둘 다 누른 동작 안에서 requestDevice() 나 requestPort() 를 불러야 하고, 사용자가 고른 기기만 받아요. 운영체제가 맡고 있는 키보드, 마우스, 저장 장치는 navigator.usb 로 열 수 없어요. 크롬 계열은 둘 다 되고, 파이어폭스는 151 부터 컴퓨터에서 serial 만 돼요. 사파리에는 둘 다 없어요.',
    tips: ['baudRate 가 기기와 다르면 깨진 글자가 오거나 FramingError 가 나요. 기기의 코드나 설명서에 적힌 빠르기를 그대로 써요.', '한 번 허락받은 기기는 다음부터 navigator.serial.getPorts() 로 묻지 않고 찾아요.', '다 쓰면 reader.releaseLock() 을 부르고 port.close() 해요. 붙잡고 있으면 다른 프로그램이 그 기기를 못 써요.'],
    sig: 'navigator.usb.requestDevice(options) · navigator.serial.requestPort(options)', params: [['options', '{ filters } 목록에 보여 줄 기기. 만든 회사의 번호(vendorId)로 골라요']], ret: '고른 기기를 주는 프로미스',
    html: `<button id="usb">USB 기기</button>
<button id="serial">시리얼 포트</button>
<p id="out">센서를 단 보드를 꽂고 골라 봐요</p>`,
    code: `const out = document.querySelector('#out');

async function usb() {
  const device = await navigator.usb.requestDevice({ filters: [] });
  return \`\${device.productName} 을 골랐어요\`;
}

async function serial() {
  const port = await navigator.serial.requestPort();
  await port.open({ baudRate: 9600 });
  // 바이트로 오는 것을 글로 바꿔 읽어요
  const texts = port.readable.pipeThrough(new TextDecoderStream());
  const { value } = await texts.getReader().read();
  return \`보드가 보낸 글: \${value}\`;
}

for (const [name, job] of Object.entries({ usb, serial })) {
  document.querySelector(\`#\${name}\`).addEventListener('click', async () => {
    const missing = \`이 브라우저에는 navigator.\${name} 이 없어요\`;
    try {
      out.textContent = name in navigator ? await job() : missing;
    } catch (e) {
      // 이 미리보기 창은 기기를 허락받지 않아서 SecurityError 가 나요
      out.textContent = \`고르지 못했어요 (\${e.name})\`;
    }
  });
}`,
    see: ['web-bluetooth', 'readable-stream', 'text-decoder-stream', 'data-view', 'permissions-api', 'await'],
    kw: 'USB 유에스비 시리얼 포트 아두이노 마이크로비트 보드 센서 연결 프린터 하드웨어 WebUSB Web Serial COM 포트 baud',
    mdn: 'Web/API/WebUSB_API',
  },
  {
    id: 'sanitizer', name: 'el.setHTML()', ko: '위험한 것 빼고 넣기', cat: 'web', lv: 3, kind: 'method', tok: ['setHTML', 'Sanitizer', 'parseHTML'],
    easy: '남이 쓴 HTML 을 화면에 넣을 때, 몰래 도는 스크립트 같은 위험한 것을 브라우저가 빼고 넣어 줘요. 댓글이나 게시글을 보여 줄 때 innerHTML 대신 써요.',
    pro: 'HTML 글을 걸러 낸 뒤 요소의 내용으로 바꿔 넣어요. 따로 정하지 않으면 글과 제목, 목록, 링크쯤만 남고 그림, 단추, 입력 칸, class, style, data-* 속성, 주석까지 빠져요. 둘째 자리에 { sanitizer: { elements, attributes } } 를 주면 남길 것을 고를 수 있어요. 그래도 <script> 와 onclick 같은 속성, javascript: 로 시작하는 주소는 늘 빠져요. 2026년에 나온 크롬 146 과 파이어폭스 148 부터 되고, 사파리에는 아직 없어요.',
    tips: ['없는 브라우저라고 innerHTML 로 바꿔 넣으면 구멍이 그대로 열려요. 그때는 textContent 로 글만 보여 줘요.', '이름이 비슷한 setHTMLUnsafe() 는 그냥 쓰면 아무것도 걸러 주지 않아요.', '서버에서도 따로 걸러요. 여기서 막는 것은 이 화면뿐이고, 저장된 글은 메일이나 앱에서도 쓰여요.'],
    sig: 'el.setHTML(html, options)', params: [['html', '넣을 HTML 글'], ['options', '{ sanitizer } 남길 요소와 속성. 안 주면 기본 목록대로 걸러요']], ret: '없음 (undefined). 걸러진 것만 요소에 들어가요',
    html: `<textarea id="memo" rows="5" aria-label="여행 후기"><b>제주</b> 좋았어요
<img src="x" onerror="alert('몰래 돌았어요')">
<a href="javascript:alert('속았지')">사진 더 보기</a></textarea>
<div id="view"></div>
<pre id="source"></pre>`,
    css: `#memo {
  box-sizing: border-box;
  width: 100%;
}

#view {
  padding: 14px;
  margin: 12px 0;
  border: 2px solid #2a8a57;
  border-radius: 10px;
}`,
    code: `const memo = document.querySelector('#memo');
const view = document.querySelector('#view');
const source = document.querySelector('#source');

function show() {
  if (!view.setHTML) {
    // 걸러 줄 수 없으면 HTML 로 넣지 않고 글로만 보여 줘요
    view.textContent = memo.value;
    source.textContent = '이 브라우저에는 아직 setHTML() 이 없어요';
    return;
  }
  view.setHTML(memo.value);
  // 무엇이 빠졌는지 보여 줘요
  source.textContent = view.innerHTML;
}
memo.addEventListener('input', show);
show();`,
    see: ['inner-html', 'idea-xss', 'dom-parser', 'make-escape-html', 'inner-text', 'insert-adjacent-html'],
    kw: 'XSS 막기 HTML 소독 새니타이저 세니타이저 정화 안전하게 넣기 스크립트 제거 innerHTML 대신 게시판 댓글 보안 태그 걸러내기',
    mdn: 'Web/API/Element/setHTML',
  },
  {
    id: 'translator', name: 'Translator · LanguageDetector', ko: '브라우저가 하는 번역', cat: 'web', lv: 3, kind: 'class', manual: true, async: true, tok: ['Translator', 'LanguageDetector', 'detectedLanguage'],
    easy: '글이 어느 나라 말인지 알아내고 다른 말로 옮겨 줘요. 번역 서버를 따로 부르지 않고 브라우저가 기기 안에서 해요.',
    pro: 'detect() 는 { detectedLanguage, confidence } 를 그럴듯한 차례로 담은 배열을, translate() 는 옮긴 글을 주는 프로미스예요. 둘 다 create() 로 먼저 만들어야 하고, 처음에는 그 말의 자료를 내려받느라 오래 걸려요. 자료를 받을 때는 누른 동작 안에서 불러야 하고, 한 번 누르면 하나만 받을 수 있어요. 다룰 수 없는 말이면 NotSupportedError 로 거부돼요. 크롬 138 과 엣지 148 부터 컴퓨터에서 되고, 안드로이드의 크롬은 157 부터 LanguageDetector 만 돼요. 사파리와 파이어폭스에는 없어요.',
    tips: ["Translator.availability({ sourceLanguage, targetLanguage }) 로 먼저 물어요. 'available' 이면 바로 되고, 'downloadable' 이면 자료를 받아야 해요.", '받는 동안 멈춘 것처럼 보여요. create() 의 monitor 에서 downloadprogress 이벤트를 들어 진행률을 보여 줘요.', '낱말 하나처럼 짧은 글은 무슨 말인지 자주 틀려요. confidence 가 낮으면 사용자가 고르게 해요.'],
    sig: 'translator.translate(text) · detector.detect(text)', params: [['text', '옮길 글이나 무슨 말인지 알아낼 글']], ret: '옮긴 글을 주는 프로미스',
    html: `<p id="text">Take an umbrella. It will rain in Jeju tomorrow.</p>
<button id="go">우리말로 보기</button>
<p id="out"></p>`,
    code: `const text = document.querySelector('#text').textContent;
const out = document.querySelector('#out');

async function toKorean() {
  const detector = await LanguageDetector.create();
  // 가장 그럴듯한 것이 맨 앞에 와요
  const [guess] = await detector.detect(text);
  const translator = await Translator.create({
    sourceLanguage: guess.detectedLanguage,
    targetLanguage: 'ko',
  });
  return translator.translate(text);
}

document.querySelector('#go').addEventListener('click', async () => {
  if (!('Translator' in window)) {
    out.textContent = '이 브라우저는 아직 스스로 번역하지 못해요';
    return;
  }
  try {
    out.textContent = await toKorean();
  } catch (e) {
    // 이 미리보기 창은 번역을 허락받지 않아서 NotAllowedError 가 나요.
    // 내 페이지에서 나면 자료를 하나만 받은 것이니 한 번 더 눌러요
    out.textContent = \`옮기지 못했어요 (\${e.name})\`;
  }
});`,
    see: ['html:attr-translate', 'html:attr-lang', 'navigator-language', 'speech-recognition', 'intl-display-names', 'fetch'],
    kw: '번역 번역기 통역 다른 나라 말 외국어 언어 감지 무슨 언어인지 영어 한국어 AI 인공지능 내장 번역 translate',
    mdn: 'Web/API/Translator',
  },
  {
    id: 'close-watcher', name: 'CloseWatcher', ko: '닫고 싶다는 신호 듣기', cat: 'web', lv: 3, since: 2026, kind: 'class', tok: ['CloseWatcher', 'requestClose'],
    easy: '직접 만든 창도 Esc 로 닫히게 해요. 컴퓨터의 Esc 와 안드로이드의 뒤로 가기가 같은 이벤트로 와서, 기기마다 따로 듣지 않아도 돼요.',
    pro: '만든 순간부터 닫기 신호를 기다려요. 신호가 오면 cancel 이벤트가 먼저 오고, 막지 않으면 close 이벤트가 와요. 창을 감추는 일은 close 에서 직접 해요. close 가 한 번 오면 그 객체는 끝나서, 열 때마다 새로 만들어요. 여러 개가 열려 있으면 나중에 연 것부터 하나씩 닫혀요. 닫기 단추에서 requestClose() 를 부르면 단추도 같은 길로 닫혀요. 크롬 126, 파이어폭스 149 부터 되고, 사파리는 27.3(2026년 12월)부터 돼요.',
    tips: ['<dialog> 와 popover 는 이 일을 벌써 해 줘요. 그것으로 만들 수 없는 옆 패널이나 목록에만 써요.', '적던 글이 있으면 cancel 이벤트에서 preventDefault() 로 막고 물어봐요. 사용자가 페이지를 누른 적이 없으면 막아지지 않아요.', '누른 동작 없이 여러 개를 만들면 한 묶음이 되어 신호 한 번에 다 닫혀요.'],
    sig: 'new CloseWatcher(options)', params: [['options', '{ signal } 중단 신호. 안 줘도 돼요']], ret: 'CloseWatcher 객체. 닫으려 하면 close 가 와요',
    html: `<button id="open">날씨 패널 열기</button>
<div id="panel">
  <b>제주 12도</b>
  <p>Esc 를 눌러 봐요</p>
  <button>닫기</button>
</div>
<p id="out"></p>`,
    css: `body {
  min-height: 180px;
}

#panel {
  position: absolute;
  inset: 0 0 0 auto;
  width: 160px;
  padding: 16px;
  color: white;
  background: #2b4c7e;
  transition: translate 0.2s;
  translate: 110%;
}

#panel.on {
  translate: 0;
}`,
    code: `const panel = document.querySelector('#panel');
const closeButton = panel.querySelector('button');
const out = document.querySelector('#out');

function close() {
  panel.classList.remove('on');
  out.textContent = '닫았어요';
}

document.querySelector('#open').addEventListener('click', () => {
  panel.classList.add('on');
  if (!window.CloseWatcher) {
    out.textContent = '이 브라우저는 아직 닫기 단추로만 닫아요';
    closeButton.onclick = close;
    return;
  }
  const watcher = new CloseWatcher();
  watcher.addEventListener('close', close);
  // 단추도 Esc 와 같은 길로 닫히게 해요
  closeButton.onclick = () => watcher.requestClose();
});`,
    see: ['dialog-show-modal', 'popover-api', 'event-dialog-close', 'event-keydown', 'html:attr-closedby', 'prevent-default'],
    kw: 'Esc 이스케이프 이에스씨 뒤로 가기 닫기 신호 창 닫기 모달 닫기 패널 닫기 사이드바 안드로이드 뒤로 버튼 닫기 요청',
    mdn: 'Web/API/CloseWatcher',
  },
  {
    id: 'virtual-keyboard', name: 'navigator.virtualKeyboard · visualViewport', ko: '화면 자판 비켜 가기', cat: 'web', lv: 3, kind: 'api', tok: ['virtualKeyboard', 'overlaysContent', 'geometrychange'],
    easy: '휴대폰에서 자판이 올라오면 화면의 아래쪽이 가려져요. 얼마나 가려졌는지 알아내서 입력 칸이나 보내기 단추를 자판 위로 올려요.',
    pro: 'visualViewport 는 지금 눈에 보이는 자리예요. 자판이 올라오면 window.innerHeight 는 그대로인데 visualViewport.height 만 줄어서, 그 차이가 가려진 높이예요. 바뀔 때마다 resize 이벤트가 오고, 세 브라우저에서 다 돼요. navigator.virtualKeyboard 는 크롬 계열에만 있어요. overlaysContent 를 켜면 자판이 화면을 줄이지 않고 덮기만 하고, 자판의 자리는 boundingRect 와 geometrychange 이벤트로 알려 줘요. 이 설정은 맨 바깥 페이지에서만 들어요.',
    tips: ['CSS 로도 돼요. overlaysContent 를 켠 크롬에서는 env(keyboard-inset-height) 가 자판의 높이예요.', '두 손가락으로 크게 봐도 visualViewport.height 가 줄어요. visualViewport.scale 이 1 인지 함께 봐요.', 'overlaysContent 만 켜 두면 적는 칸이 자판 밑에 숨어요. 켰으면 자리를 직접 비켜 줘야 해요.'],
    html: `<div id="phone">
  <p>우산 챙겼어?</p>
  <div id="bar">답장 쓰는 칸</div>
  <div id="keys"></div>
</div>
<label>자판 높이
  <input type="range" id="height" max="120" value="80">
</label>`,
    css: `#phone {
  position: relative;
  width: 160px;
  height: 220px;
  margin-bottom: 12px;
  overflow: hidden;
  border: 6px solid #1c2733;
  border-radius: 20px;
}

#phone p {
  margin: 12px;
}

#bar {
  position: absolute;
  right: 0;
  left: 0;
  padding: 8px 12px;
  color: #17324d;
  background: #cfe6ff;
}

#keys {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  background: repeating-linear-gradient(90deg, #8c97a3 0 18px,
      #6f7a86 18px 20px);
}`,
    code: `const range = document.querySelector('#height');

function covered() {
  // 크롬은 자판의 자리를 바로 알려 줘요
  const box = navigator.virtualKeyboard?.boundingRect;
  if (box) return box.height;
  const { height, offsetTop } = visualViewport;
  return window.innerHeight - height - offsetTop;
}

function lift() {
  // 컴퓨터에는 화면 자판이 없어서, 막대로 정한 높이를 더해 흉내 내요
  const bottom = \`\${covered() + range.valueAsNumber}px\`;
  document.querySelector('#bar').style.bottom = bottom;
  document.querySelector('#keys').style.height = bottom;
}

if (navigator.virtualKeyboard) {
  // 자판이 화면을 줄이지 않고 덮게 해야 자리를 알려 줘요
  navigator.virtualKeyboard.overlaysContent = true;
  navigator.virtualKeyboard.addEventListener('geometrychange', lift);
} else {
  visualViewport.addEventListener('resize', lift);
}
range.addEventListener('input', lift);
lift();`,
    see: ['window-size', 'html:meta-viewport-options', 'event-focus', 'html:attr-inputmode', 'screen-orientation', 'event-resize'],
    kw: '가상 키보드 소프트 키보드 휴대폰 키보드 모바일 키보드 올라오면 가려짐 입력창 가림 하단 고정 채팅 입력 키보드 높이 visualViewport',
    mdn: 'Web/API/VirtualKeyboard_API',
  },
] satisfies JsEntry[]

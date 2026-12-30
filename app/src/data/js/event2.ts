// 이벤트 2: 두 번 누르기, 한글 조합, 주소 바뀜, 창끼리 주고받기처럼 더 깊이 들어가는 이벤트
import type { JsEntry } from '../../types'

export default [
  {
    id: 'event-dblclick', name: 'dblclick', ko: '빠르게 두 번 누르기', cat: 'event', lv: 2, kind: 'event',
    easy: '같은 곳을 빠르게 두 번 눌렀을 때 일어나요. 그 앞에 click 이 두 번 먼저 일어나요.',
    pro: '주 단추로 빠르게 두 번 누르면 mousedown, mouseup, click 이 두 번씩 일어난 뒤에 dblclick 이 한 번 일어나요. 두 번 사이를 얼마나 기다릴지는 운영체제 설정을 따라서 페이지가 바꿀 수 없어요. click 의 event.detail 에는 연달아 누른 횟수가 들어 있어요. 그래서 click 에서도 detail 이 2 인지 보면 두 번째 누름을 알 수 있어요. 키보드로는 일으킬 수 없어요.',
    tips: ['click 과 dblclick 을 함께 걸면 두 번 누를 때 click 도 두 번 불려요. 두 일이 부딪히지 않게 나눠요.', '글 위를 두 번 누르면 낱말이 골라져요. 막으려면 CSS 의 user-select: none 을 써요.', '두 번 눌러야만 되는 일은 키보드와 터치로 하기 어려워요. 단추 같은 다른 길도 열어 둬요.'],
    html: `<div id="photo">제주 바다 사진</div>
<p id="out">사진을 두 번 눌러 찜해 보세요</p>`,
    css: `#photo {
  padding: 28px 0;
  border-radius: 8px;
  background: #dbe1ff;
  text-align: center;
  user-select: none;
}`,
    code: `const photo = document.querySelector('#photo');
const out = document.querySelector('#out');
let liked = false;

photo.addEventListener('click', (event) => {
  console.log('click, 연달아 누른 횟수:', event.detail);
});

photo.addEventListener('dblclick', () => {
  liked = !liked;
  out.textContent = liked ? '찜했어요' : '찜을 풀었어요';
  console.log('dblclick, 찜:', liked);
});`,
    see: ['event-click', 'event-mouse', 'event-contextmenu', 'event-object', 'event-pointer', 'css:user-select'],
    kw: '더블클릭 더블 클릭 두 번 클릭 연속 클릭 따닥 ondblclick 클릭 횟수 detail',
    mdn: 'Web/API/Element/dblclick_event',
  },
  {
    id: 'event-contextmenu', name: 'contextmenu', ko: '오른쪽 단추 메뉴', cat: 'event', lv: 2, kind: 'event',
    easy: '마우스 오른쪽 단추를 누르면 메뉴가 뜨기 전에 일어나요. 브라우저 메뉴 대신 나만의 메뉴를 보여 줄 때 써요.',
    pro: '마우스 이벤트 객체가 와서 clientX 와 clientY 로 누른 자리를 알아요. 부모로 올라가고 취소할 수 있어서, preventDefault() 를 부르면 브라우저 메뉴가 뜨지 않아요. 맥에서 Control 을 누른 채 누를 때와 키보드의 메뉴 키를 누를 때도 일어날 수 있어요. 터치 화면에서는 길게 누를 때 일어나는 브라우저도 있지만, 아이폰과 아이패드의 사파리에서는 일어나지 않아요. 누를 때 일어날지 뗄 때 일어날지는 운영체제마다 달라요.',
    tips: ['브라우저 메뉴를 막으면 복사, 새 탭에서 열기 같은 기능도 함께 사라져요. 꼭 필요한 곳에서만 막아요.', '내 메뉴는 바깥을 누르거나 Esc 를 누르면 닫히게 해요.', '파이어폭스에서는 Shift 를 누른 채 오른쪽 단추를 누르면 막아 둬도 브라우저 메뉴가 떠요.'],
    html: `<div id="card">제주: 비, 23도 (오른쪽 단추로 눌러 보세요)</div>
<div id="menu" hidden>
  <button>날씨 자세히</button>
  <button>즐겨찾기</button>
</div>
<p id="out"></p>`,
    css: `#card {
  padding: 20px;
  border-radius: 8px;
  background: #dbe1ff;
}
#menu {
  position: fixed;
  padding: 4px;
  border: 1px solid #3451c6;
  border-radius: 8px;
  background: #fff;
}`,
    code: `const card = document.querySelector('#card');
const menu = document.querySelector('#menu');
const out = document.querySelector('#out');

card.addEventListener('contextmenu', (event) => {
  event.preventDefault();
  menu.style.left = \`\${event.clientX}px\`;
  menu.style.top = \`\${event.clientY}px\`;
  menu.hidden = false;
  console.log('contextmenu', event.clientX, event.clientY);
});

menu.addEventListener('click', (event) => {
  const item = event.target.closest('button');
  if (item) out.textContent = \`고른 것: \${item.textContent}\`;
});

document.addEventListener('click', () => {
  menu.hidden = true;
});`,
    see: ['event-click', 'event-mouse', 'prevent-default', 'event-dblclick', 'event-pointer', 'popover-api'],
    kw: '오른쪽 클릭 우클릭 컨텍스트 메뉴 마우스 오른쪽 버튼 길게 누르기 우클릭 막기 우클릭 방지 oncontextmenu',
    mdn: 'Web/API/Element/contextmenu_event',
  },
  {
    id: 'event-beforeinput', name: 'beforeinput', ko: '값이 바뀌기 바로 전', cat: 'event', lv: 3, kind: 'event', tok: ['beforeinput', 'inputType'],
    easy: '입력 칸의 값이 바뀌기 바로 전에 일어나요. 무엇이 들어오려는지 미리 보고, 마음에 들지 않으면 막을 수 있어요.',
    pro: 'InputEvent 의 inputType 은 바뀌는 방식(insertText, insertFromPaste, deleteContentBackward 등)이고, data 는 들어오려는 글자예요. 지울 때는 data 가 null 이에요. 대부분 취소할 수 있어서, preventDefault() 를 부르면 값이 그대로이고 input 도 일어나지 않아요. 다만 한글처럼 조합 중인 글자(insertCompositionText)는 막을 수 없어요. keydown 과 달리 붙여넣기, 끌어다 놓기, 되돌리기처럼 키로 적지 않은 변경도 받아요.',
    tips: ['막기 전에 event.cancelable 을 봐요. false 면 preventDefault() 를 불러도 그대로 들어가요.', '코드로 value 를 바꿀 때는 일어나지 않아요. 사용자가 바꾸는 것만 받아요.', 'maxlength 처럼 HTML 속성으로 되는 제한은 속성으로 해요. 그것으로 안 될 때 beforeinput 을 써요.'],
    html: `<label for="temp">기온 (숫자만)</label>
<input id="temp" placeholder="-3">
<p id="out">숫자가 아닌 글자를 적거나 붙여 넣어 보세요</p>`,
    code: `const temp = document.querySelector('#temp');
const out = document.querySelector('#out');

temp.addEventListener('beforeinput', (event) => {
  console.log(event.inputType, event.data, event.cancelable);
  if (!event.data || /^[0-9-]+$/.test(event.data)) return;
  // 한글을 조합하는 중에는 cancelable 이 false 라서 막을 수 없어요
  if (!event.cancelable) return;
  event.preventDefault();
  out.textContent = \`"\${event.data}" 는 넣을 수 없어요\`;
});

temp.addEventListener('input', () => {
  out.textContent = \`지금 값: \${temp.value}\`;
});`,
    see: ['event-input', 'event-composition', 'event-keydown', 'prevent-default', 'event-clipboard', 'html:attr-inputmode'],
    kw: '비포인풋 입력 전 입력 막기 글자제한 숫자만 입력 InputEvent getTargetRanges 붙여넣기막기',
    since: 2021,
    mdn: 'Web/API/Element/beforeinput_event',
  },
  {
    id: 'event-composition', name: 'compositionstart · compositionend', ko: '글자 조합 시작과 끝', cat: 'event', lv: 2, kind: 'event', tok: ['compositionstart', 'compositionupdate', 'compositionend', 'isComposing'],
    easy: '한글처럼 자음과 모음을 모아 한 글자를 만드는 것을 조합이라고 해요. 조합을 시작하면 compositionstart, 글자가 다 만들어지면 compositionend 가 일어나요.',
    pro: '입력기(IME)로 적을 때 일어나는 CompositionEvent 예요. 조합하는 동안 compositionupdate 와 input 이 이어지고, 그사이의 keydown 과 input 은 isComposing 이 true 예요. compositionend 의 data 는 다 만든 글자예요. 맥과 아이폰의 사파리는 한글을 칠 때 이 이벤트들을 보내지 않고 input 만 보내요. 브라우저와 운영체제에 따라, 한글을 조합하다 누른 Enter 의 keydown 이 조합 중에 한 번, 조합이 끝난 뒤에 한 번 더 와요. 첫 번째에서 값을 보내고 칸을 비우면, 조합이 끝나며 마지막 글자가 빈 칸에 다시 들어가 한 번 더 보내져요.',
    tips: ['Enter 로 보내는 코드에서는 isComposing 이 true 인 keydown 을 넘겨요. 사파리는 조합을 끝내는 Enter 에서 이 값이 false 로 오기도 하니, keyCode 가 229 인 것도 넘겨요.', 'input 에서 조합 중인 것을 넘겼다면, 다 만든 글자는 compositionend 에서 한 번 더 처리해요.', '이벤트가 오는 차례는 브라우저와 운영체제마다 조금씩 달라요. 한글 입력기로 여러 브라우저에서 시험해 봐요.'],
    html: `<input id="msg" placeholder="한글로 적고 Enter">
<label>
  <input type="checkbox" id="guard" checked>
  isComposing 확인하기
</label>
<ul id="list"></ul>`,
    code: `const msg = document.querySelector('#msg');
const guard = document.querySelector('#guard');
const list = document.querySelector('#list');
const types = ['compositionstart', 'compositionupdate', 'compositionend'];

for (const type of types) {
  msg.addEventListener(type, (event) => console.log(type, event.data));
}

msg.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter') return;
  console.log('Enter keydown, isComposing:', event.isComposing);
  // 조합 중에 온 Enter 까지 받으면 마지막 글자가 한 번 더 들어가요
  if (guard.checked && event.isComposing) return;
  if (!msg.value) return;

  const item = document.createElement('li');
  item.textContent = msg.value;
  list.append(item);
  msg.value = '';
});`,
    see: ['event-keydown', 'event-input', 'event-beforeinput', 'event-submit', 'input-value', 'make-live-search'],
    kw: '한글 입력 조합 IME 입력기 isComposing 엔터 두 번 마지막 글자 중복 한글 엔터 버그 keyCode 229 compositionupdate 일본어 중국어',
    mdn: 'Web/API/CompositionEvent',
  },
  {
    id: 'event-invalid', name: 'invalid', ko: '폼 검사에 걸렸을 때', cat: 'event', lv: 3, kind: 'event', tok: ['invalid', 'checkValidity', 'reportValidity', 'setCustomValidity', 'validationMessage'],
    easy: 'required, min 같은 조건을 지키지 않은 입력 칸에서 일어나요. 브라우저가 띄우는 말풍선 대신 내 말로 알려 줄 때 써요.',
    pro: '폼을 보내려 할 때, 또는 checkValidity(), reportValidity() 를 부를 때 조건을 지키지 않은 칸마다 일어나요. 하나라도 걸리면 submit 은 일어나지 않아요. 부모로 올라가지 않고, preventDefault() 를 부르면 그 칸의 말풍선이 뜨지 않아요. 무엇이 틀렸는지는 el.validity 의 valueMissing, rangeUnderflow 같은 값으로 알아요. 브라우저가 띄울 문구는 validationMessage 에 있어요.',
    tips: ['invalid 는 부모로 올라가지 않아요. form 에 한 번만 걸려면 { capture: true } 로 걸어요.', 'setCustomValidity() 로 넣은 문구는 빈 문자열을 넣기 전까지 남아서, 칸이 계속 틀린 채예요.', 'form 에 novalidate 를 붙이면 보낼 때 검사하지 않아서 invalid 도 일어나지 않아요.'],
    html: `<form id="trip">
  <label for="days">며칠 동안 (1~30일)</label>
  <input id="days" type="number" min="1" max="30" required>
  <button>저장</button>
</form>
<p id="out">비워 두거나 0 을 적고 저장해 보세요</p>`,
    code: `const days = document.querySelector('#days');
const out = document.querySelector('#out');

days.addEventListener('invalid', (event) => {
  // 브라우저 말풍선 대신 아래 글로 알려요
  event.preventDefault();
  console.log('invalid:', days.validationMessage);
  if (days.validity.valueMissing) out.textContent = '며칠 동안 갈지 적어 주세요';
  else out.textContent = '1일에서 30일 사이로 적어 주세요';
});

document.querySelector('#trip').addEventListener('submit', (event) => {
  event.preventDefault();
  out.textContent = \`\${days.value}일 여행으로 저장했어요\`;
  console.log('submit:', days.value);
});`,
    see: ['event-submit', 'prevent-default', 'html:idea-form-validation', 'html:attr-required', 'html:attr-novalidate', 'css:user-invalid', 'constraint-validation'],
    kw: '유효성 검사 폼 검증 입력 검사 오류 문구 required validity checkValidity reportValidity setCustomValidity validationMessage 말풍선 인밸리드',
    mdn: 'Web/API/HTMLInputElement/invalid_event',
  },
  {
    id: 'event-touch', name: 'touch 이벤트', ko: '손가락 터치', cat: 'event', lv: 3, kind: 'event', tok: ['touchstart', 'touchmove', 'touchend', 'touchcancel', 'touches', 'changedTouches'],
    easy: '터치 화면에 손가락을 대면 touchstart, 움직이면 touchmove, 떼면 touchend 가 일어나요. 손가락 여러 개를 하나하나 따로 알 수 있어요.',
    pro: 'touches 는 화면에 닿아 있는 모든 손가락, targetTouches 는 이 요소에서 시작한 손가락, changedTouches 는 이번에 바뀐 손가락이에요. touchend 에서는 뗀 손가락이 touches 에서 빠지니 changedTouches 로 읽어요. 손가락마다 identifier 가 있고, touchmove 와 touchend 는 손가락이 처음 닿은 요소에서 일어나요. 톡 누르고 떼면 마우스를 쓰는 옛 코드를 위해 mousedown, mouseup, click 도 이어서 일어나요.',
    tips: ['마우스만 있는 컴퓨터에서는 일어나지 않아요. 마우스와 터치를 함께 다루려면 pointer 이벤트를 써요.', 'touchstart 에서 preventDefault() 를 부르면 스크롤과 확대, 뒤따르는 click 까지 막혀요.', '개발자 도구의 기기 흉내 모드를 켜면 컴퓨터에서도 마우스로 터치를 시험할 수 있어요.'],
    html: `<div id="pad">서울</div>
<p id="out">휴대폰에서 손가락으로 옆으로 밀어 도시를 넘겨 보세요</p>`,
    css: `#pad {
  height: 100px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: #dbe1ff;
  font-size: 22px;
  touch-action: pan-y;
  user-select: none;
}`,
    code: `const pad = document.querySelector('#pad');
const out = document.querySelector('#out');
const cities = ['서울', '부산', '제주', '강릉', '전주'];
let index = 0;
let startX = 0;

pad.addEventListener('touchstart', (event) => {
  startX = event.changedTouches[0].clientX;
  console.log('touchstart, 닿은 손가락:', event.touches.length);
});

pad.addEventListener('touchend', (event) => {
  // 뗀 손가락은 touches 에서 빠져서 changedTouches 로 읽어요
  const moved = event.changedTouches[0].clientX - startX;
  console.log('touchend, 옆으로 움직인 거리:', Math.round(moved));
  if (Math.abs(moved) < 40) return;
  const step = moved < 0 ? 1 : cities.length - 1;
  index = (index + step) % cities.length;
  pad.textContent = cities[index];
  out.textContent = \`\${index + 1}번째 도시예요\`;
});`,
    see: ['event-pointer', 'event-mouse', 'event-click', 'listener-options', 'event-wheel', 'css:touch-action', 'element-from-point'],
    kw: '터치 이벤트 손가락 스와이프 밀기 넘기기 멀티터치 TouchEvent touchstart touchmove touchend changedTouches 모바일 탭',
    mdn: 'Web/API/Touch_events',
  },
  {
    id: 'event-wheel', name: 'wheel', ko: '마우스 휠 굴리기', cat: 'event', lv: 3, kind: 'event', tok: ['wheel', 'deltaY', 'deltaX', 'deltaMode'],
    easy: '마우스 휠을 굴리거나 터치패드를 두 손가락으로 밀 때 일어나요. 얼마나 굴렸는지는 deltaY 로 알아요.',
    pro: 'WheelEvent 의 deltaX, deltaY, deltaZ 는 굴린 양이고, 페이지를 아래로 내리는 쪽이면 deltaY 가 양수예요. 단위는 deltaMode 로 알려 줘요(0 픽셀, 1 줄, 2 쪽). scroll 과 달리 스크롤할 것이 없어도 일어나요. 취소할 수 있어서 preventDefault() 로 스크롤을 막을 수 있는데, 그래서 브라우저가 리스너를 기다리느라 스크롤이 늦어질 수 있어요. 크롬 등에서는 터치패드로 두 손가락을 벌리는 확대가 ctrlKey 가 true 인 wheel 로 와요.',
    tips: ['deltaY 의 크기는 기기와 브라우저마다 크게 달라요. 방향만 쓰거나 deltaMode 를 함께 봐요.', '막지 않을 거라면 { passive: true } 로 걸어서 스크롤이 버벅이지 않게 해요.', 'mousewheel 과 DOMMouseScroll 은 이제는 쓰지 않아요. wheel 을 써요.'],
    html: `<div id="map">
  <b id="label">제주 지도</b>
</div>
<p id="out">지도 위에서 휠을 굴려 보세요</p>`,
    css: `#map {
  height: 110px;
  display: grid;
  place-items: center;
  overflow: hidden;
  border-radius: 8px;
  background: #dbe1ff;
}`,
    code: `const map = document.querySelector('#map');
const label = document.querySelector('#label');
const out = document.querySelector('#out');
let scale = 1;

// 페이지가 함께 스크롤되지 않게 막을 거라서 passive: false 로 걸어요
map.addEventListener('wheel', (event) => {
  event.preventDefault();
  console.log('deltaY:', event.deltaY, 'deltaMode:', event.deltaMode);
  const next = event.deltaY < 0 ? scale * 1.1 : scale / 1.1;
  scale = Math.min(3, Math.max(0.5, next));
  label.style.transform = \`scale(\${scale})\`;
  out.textContent = \`지도 크기: \${Math.round(scale * 100)}%\`;
}, { passive: false });`,
    see: ['event-scroll', 'listener-options', 'event-mouse', 'event-touch', 'prevent-default', 'css:overscroll-behavior', 'event-wheel-delta'],
    kw: '휠 마우스 휠 굴리기 스크롤 휠 확대 축소 줌 핀치 트랙패드 터치패드 WheelEvent mousewheel 두 손가락',
    mdn: 'Web/API/Element/wheel_event',
  },
  {
    id: 'event-dom-content-loaded', name: 'DOMContentLoaded', ko: '요소가 다 생겼을 때', cat: 'event', lv: 2, kind: 'event', tok: ['DOMContentLoaded', 'readystatechange'],
    easy: 'HTML 을 끝까지 읽어서 모든 요소가 만들어지면 document 에서 일어나요. 그림이나 글꼴 같은 파일은 기다리지 않아요.',
    pro: 'HTML 을 다 읽고 defer 스크립트와 모듈 스크립트가 모두 돈 다음에 일어나요. async 스크립트와 그림은 기다리지 않아요. defer 스크립트가 돌기 전에 readyState 가 interactive 로 바뀌며 readystatechange 가 일어나고, window 의 load 앞에서 complete 로 바뀌며 한 번 더 일어나요. 부모로 올라가서 window 에 걸어도 받아요. 한 번 지나간 뒤에 건 리스너는 불리지 않으니, readyState 가 loading 일 때만 걸고 아니면 바로 실행해요.',
    tips: ['document.onDOMContentLoaded 같은 on 속성은 없어요. addEventListener 로 걸어요.', 'CSS 는 기다리지 않지만, CSS 뒤의 script 는 CSS 를 다 받을 때까지 기다려서 함께 늦어질 수 있어요.', '그림 크기처럼 파일을 받아야 아는 값은 여기서 말고 load 에서 읽어요.'],
    html: `<p id="out">아직 준비 중이에요</p>
<button id="late">나중에 리스너 걸기</button>`,
    code: `const out = document.querySelector('#out');

function ready(fn) {
  // 이미 지나간 뒤에 건 리스너는 불리지 않아서 지금 상태를 먼저 봐요
  if (document.readyState !== 'loading') return fn();
  document.addEventListener('DOMContentLoaded', fn);
}

document.addEventListener('readystatechange', () => {
  console.log('readystatechange:', document.readyState);
});
ready(() => {
  out.textContent = '요소가 다 생겼어요';
  console.log('DOMContentLoaded 뒤에 돌아요');
});
console.log('스크립트가 돌아요:', document.readyState);

document.querySelector('#late').addEventListener('click', () => {
  document.addEventListener('DOMContentLoaded', () => console.log('안 찍혀요'));
  ready(() => console.log('ready 로 건 것은 바로 돌아요'));
});`,
    see: ['event-load', 'document', 'module-script', 'query-selector', 'html:attr-defer', 'html:script', 'document-ready-state'],
    kw: '돔 컨텐트 로디드 DOM 준비 문서 준비 다 읽은 뒤 ready document.ready readyState readystatechange interactive 페이지 로딩 load 차이',
    mdn: 'Web/API/Document/DOMContentLoaded_event',
  },
  {
    id: 'event-beforeunload', name: 'beforeunload', ko: '페이지를 떠나기 전', cat: 'event', lv: 3, kind: 'event',
    easy: '창을 닫거나, 새로 고침하거나, 다른 주소로 가려고 할 때 떠나기 바로 전에 일어나요. 저장하지 않은 글이 있으면 정말 떠날지 물어볼 수 있어요.',
    pro: 'window 에서 일어나는 BeforeUnloadEvent 예요. 리스너에서 preventDefault() 를 부르면 브라우저가 떠날지 묻는 창을 띄워요. 묻는 창의 글은 브라우저가 정해서 바꿀 수 없어요. 사용자가 그 페이지를 한 번도 누르거나 적지 않았으면 묻지 않아요. # 뒤만 바뀌거나 pushState 로 주소를 바꿀 때는 떠나는 것이 아니라서 일어나지 않아요. 휴대폰에서는 탭을 닫거나 다른 앱으로 갈 때 일어나지 않을 때가 많아요.',
    tips: ['저장할 것이 생겼을 때만 걸고, 저장하면 떼요. 늘 걸어 두면 괜히 물어봐요.', '리스너 안에서 alert(), confirm() 을 불러도 브라우저가 막아서 뜨지 않아요.', '꼭 남길 것은 여기에 기대지 말고, visibilitychange 에서 hidden 일 때 저장해요.'],
    html: `<label for="memo">여행 메모</label>
<input id="memo" placeholder="적은 채로 떠나면 물어봐요">
<button id="save">저장</button>
<button id="leave">떠나 보기</button>
<p id="out"></p>`,
    code: `const memo = document.querySelector('#memo');
const out = document.querySelector('#out');
function warn(event) {
  event.preventDefault();
  // 예전 브라우저는 returnValue 에 값이 있어야 물어봐요
  event.returnValue = true;
}

memo.addEventListener('input', () => {
  window.addEventListener('beforeunload', warn);
});
document.querySelector('#save').addEventListener('click', () => {
  window.removeEventListener('beforeunload', warn);
  out.textContent = '저장했어요. 이제 묻지 않고 떠나요';
});

// 이 미리보기 창도 메모를 적은 채로 다시 실행하면 진짜로 물어볼 수 있어요
// 여기서는 떠나지 않고, 같은 이벤트를 만들어 보내 봐요
document.querySelector('#leave').addEventListener('click', () => {
  const event = new Event('beforeunload', { cancelable: true });
  const asked = !window.dispatchEvent(event);
  out.textContent = asked ? '정말 떠날지 물어봐요' : '묻지 않고 떠나요';
  console.log('물어보나요?', asked);
});`,
    see: ['event-visibility', 'event-load', 'window', 'prevent-default', 'local-storage', 'dispatch-event', 'event-pageshow'],
    kw: '페이지 떠나기 나가기 전 경고 저장 안 함 경고 창 닫기 새로고침 확인 onbeforeunload returnValue 이탈 방지 unload pagehide',
    mdn: 'Web/API/Window/beforeunload_event',
  },
  {
    id: 'event-error', name: 'error', ko: '파일을 못 불러왔을 때', cat: 'event', lv: 2, kind: 'event',
    easy: 'img, script 같은 요소가 파일을 받지 못하거나 열지 못하면 그 요소에서 일어나요. 깨진 그림 대신 다른 그림을 보여 줄 때 써요.',
    pro: '주소에 파일이 없거나, 네트워크가 끊기거나, 받은 것을 그림으로 열 수 없을 때 일어나요. 그냥 Event 라서 까닭은 알려 주지 않고, 부모로 올라가지 않아요. 그래서 window 에서 모아 받으려면 capture 로 걸어요. script 는 파일을 받지 못했을 때만 일어나고, 받은 코드가 돌다가 난 오류는 window 의 error(ErrorEvent)로 와요.',
    tips: ['대신 넣은 그림도 없으면 error 가 또 일어나요. { once: true } 로 걸어서 끝없이 되풀이되지 않게 해요.', '리스너를 걸기 전에 이미 실패했을 수 있어요. 그림의 complete 가 true 인데 naturalWidth 가 0 이면 실패한 것이에요.', 'alt 를 적어 두면 그림을 못 불러와도 무엇이었는지 글로 보여요.'],
    html: `<img id="photo" alt="비 오는 제주 바다" width="160" height="100">
<p id="out">그림을 받는 중이에요</p>`,
    code: `const photo = document.querySelector('#photo');
const out = document.querySelector('#out');

// error 는 부모로 올라가지 않아서, window 에서 모아 받으려면 capture 로 걸어요
window.addEventListener('error', (event) => {
  if (event.target !== window) console.log('못 불러온 요소:', event.target);
}, { capture: true });

photo.addEventListener('error', () => {
  out.textContent = '그림이 없어서 다른 그림을 보여 줘요';
  photo.src = 'weather.svg';
}, { once: true });

photo.addEventListener('load', () => {
  console.log('load:', photo.getAttribute('src'));
});

// 리스너를 먼저 걸고 나서 주소를 넣어야 놓치지 않아요
photo.src = 'jeju-rain.png';`,
    see: ['event-load', 'global-error', 'listener-options', 'add-event-listener', 'html:img', 'html:script'],
    kw: '오류 에러 onerror 그림 깨짐 이미지 깨짐 엑박 로드 실패 불러오기 실패 대체 이미지 스크립트 실패 리소스 오류 404 naturalWidth',
    mdn: 'Web/API/HTMLElement/error_event',
  },
  {
    id: 'event-hashchange', name: 'hashchange', ko: '주소의 # 뒤가 바뀔 때', cat: 'event', lv: 3, kind: 'event',
    easy: '주소에서 # 뒤의 부분이 바뀌면 window 에서 일어나요. 페이지를 새로 불러오지 않고 화면만 바꾸는 간단한 길잡이(라우터)를 만들 때 써요.',
    pro: 'HashChangeEvent 의 oldURL 과 newURL 에 바뀌기 전과 뒤의 주소 전체가 들어 있어요. #링크를 누를 때, location.hash 에 넣을 때, 그렇게 쌓인 기록을 뒤로 가기로 되짚을 때 일어나요. 바꾼 그 자리가 아니라 조금 뒤에 일어나요. 같은 # 를 다시 넣으면 바뀐 것이 없어서 일어나지 않아요. 페이지를 처음 열 때와 history.pushState 로 # 뒤를 바꿀 때도 일어나지 않아요.',
    tips: ['한글을 넣으면 location.hash 가 %EC%A0%9C 처럼 바뀌어 와요. decodeURIComponent 로 풀어 써요.', '처음 열 때는 일어나지 않아요. 첫 화면은 location.hash 를 읽어 직접 그려요.', '# 가 바뀌면 popstate 가 먼저, hashchange 가 그 뒤에 일어나요. 둘 다 걸었다면 같은 일을 두 번 하지 않게 해요.'],
    html: `<button>서울</button>
<button>부산</button>
<button>제주</button>
<p id="out">도시를 눌러 보세요. 그다음 브라우저의 뒤로 가기도 눌러 보세요</p>`,
    code: `const out = document.querySelector('#out');

window.addEventListener('hashchange', (event) => {
  const city = decodeURIComponent(location.hash.slice(1));
  out.textContent = city ? \`\${city} 날씨를 보여 줘요\` : '처음 화면이에요';
  console.log('hashchange', location.hash);
  console.log('바뀌기 전 #:', new URL(event.oldURL).hash || '없음');
});

for (const button of document.querySelectorAll('button')) {
  button.addEventListener('click', () => {
    location.hash = button.textContent;
    console.log('location.hash 에 넣었어요:', button.textContent);
  });
}`,
    see: ['location', 'event-popstate', 'history', 'url', 'encode-uri-component', 'html:a'],
    kw: '해시 해시체인지 # 주소 앵커 라우터 해시 라우팅 SPA 페이지 이동 없이 location.hash oldURL newURL onhashchange',
    mdn: 'Web/API/Window/hashchange_event',
  },
  {
    id: 'event-popstate', name: 'popstate', ko: '방문 기록을 옮겼을 때', cat: 'event', lv: 3, kind: 'event',
    easy: '뒤로 가기나 앞으로 가기로 같은 페이지 안의 방문 기록을 옮겨 다닐 때 window 에서 일어나요. pushState 로 넣어 둔 값을 돌려받아 그때 화면으로 되돌려요.',
    pro: 'PopStateEvent 의 state 에는 옮겨 간 기록에 pushState 나 replaceState 로 넣어 둔 값이 와요. history.state 와 같은 값이에요. 뒤로 가기, 앞으로 가기, back(), forward(), go() 로 기록을 옮길 때 일어나요. # 뒤만 바꾸는 이동에서도 일어나는데, 이때 state 는 null 이고 바로 뒤에 hashchange 가 이어져요. pushState 와 replaceState 를 부를 때는 일어나지 않아요.',
    tips: ['popstate 는 이미 옮겨 간 뒤에 일어나요. preventDefault() 로 뒤로 가기를 막을 수 없어요.', 'back() 은 그 자리에서 옮기지 않아요. 다음 줄이 먼저 돌고 popstate 는 조금 뒤에 와요.', 'state 가 null 인 기록도 있어요. 그때도 화면을 그릴 수 있게 location 을 함께 봐요.'],
    html: `<button id="push">제주로 (pushState)</button>
<button id="hash">#rain 으로</button>
<button id="back">뒤로</button>
<p id="out">지금 화면: 처음</p>`,
    code: `const out = document.querySelector('#out');

window.addEventListener('popstate', (event) => {
  console.log('popstate', event.state, location.search + location.hash);
  out.textContent = \`지금 화면: \${event.state?.city ?? 'state 없음'}\`;
});
window.addEventListener('hashchange', () => console.log('hashchange'));

document.querySelector('#push').addEventListener('click', () => {
  history.pushState({ city: '제주' }, '', \`\${location.pathname}?city=jeju\`);
  out.textContent = '지금 화면: 제주';
  console.log('pushState 를 불러도 popstate 는 일어나지 않아요');
});
document.querySelector('#hash').addEventListener('click', () => {
  location.hash = 'rain';
});
document.querySelector('#back').addEventListener('click', () => {
  // 이 예시가 만든 기록에서만 뒤로 가요. 사이트 밖으로 나가지 않게요
  if (!location.search && !location.hash) return;
  history.back();
  console.log('back() 다음 줄이 먼저 찍혀요');
});`,
    see: ['history', 'event-hashchange', 'location', 'url-search-params', 'structured-clone'],
    kw: '팝스테이트 뒤로 가기 앞으로 가기 뒤로가기 감지 history.state PopStateEvent SPA 라우터 방문 기록 이동 onpopstate',
    mdn: 'Web/API/Window/popstate_event',
  },
  {
    id: 'event-online', name: 'online · offline', ko: '인터넷 연결이 바뀔 때', cat: 'event', lv: 3, kind: 'event', tok: ['online', 'offline', 'onLine'],
    easy: '인터넷이 끊기면 offline, 다시 붙으면 online 이 window 에서 일어나요. 지금 붙어 있는지는 navigator.onLine 으로 알아요.',
    pro: '브라우저가 네트워크에 붙었는지만 보고, 바깥 인터넷까지 정말 되는지는 확인하지 않아요. 그래서 offline 과 onLine 의 false 는 믿을 만하지만, online 과 true 는 서버에 닿는다는 뜻이 아니에요. 공유기에는 붙었는데 바깥 인터넷이 끊긴 때가 그래요. 연결이 바뀔 때만 일어나고 페이지를 열 때는 일어나지 않으니, 처음 상태는 navigator.onLine 으로 읽어요.',
    tips: ['연결됐다고 믿지 말고, 요청이 실패하면 다시 해 보는 코드를 함께 둬요.', '끊긴 동안 보내지 못한 것은 모아 두었다가 online 에서 보내요.', '개발자 도구의 네트워크 탭에서 오프라인을 고르면 두 이벤트를 시험해 볼 수 있어요.'],
    html: `<p>연결: <b id="state"></b></p>
<button id="send">날씨 기록 보내기</button>
<p id="out">개발자 도구에서 오프라인으로 바꾸고 눌러 보세요</p>`,
    code: `const state = document.querySelector('#state');
const out = document.querySelector('#out');
let waiting = 0;

function show() {
  state.textContent = navigator.onLine ? '붙어 있음' : '끊김';
  console.log('navigator.onLine:', navigator.onLine);
}
function flush() {
  if (!waiting) return;
  out.textContent = \`기록 \${waiting}개를 보냈어요\`;
  waiting = 0;
}
show();
window.addEventListener('offline', show);
window.addEventListener('online', show);
window.addEventListener('online', flush);
document.querySelector('#send').addEventListener('click', () => {
  waiting = waiting + 1;
  if (navigator.onLine) flush();
  else out.textContent = \`끊겨서 모아 뒀어요 (\${waiting}개)\`;
});`,
    see: ['navigator', 'fetch-error', 'service-worker', 'event-visibility', 'window', 'make-offline-notice'],
    kw: '온라인 오프라인 인터넷연결끊김 네트워크 상태 연결감지 와이파이 navigator.onLine ononline onoffline',
    mdn: 'Web/API/Window/online_event',
  },
  {
    id: 'event-storage', name: 'storage', ko: '다른 탭에서 바뀐 저장소', cat: 'event', lv: 3, kind: 'event', tok: ['storage', 'StorageEvent'],
    easy: '같은 사이트를 연 다른 탭이나 창에서 localStorage 를 바꾸면 이 페이지의 window 에서 일어나요. 탭끼리 설정이나 로그인 상태를 맞출 때 써요.',
    pro: 'StorageEvent 의 key, oldValue, newValue 로 무엇이 어떻게 바뀌었는지 알고, url 로 바꾼 문서의 주소를 알아요. 값을 바꾼 바로 그 문서에서는 일어나지 않고, 같은 출처의 다른 문서에서만 일어나요. clear() 로 모두 지우면 key 와 두 값이 모두 null 로 와요. sessionStorage 는 탭마다 따로라서, 같은 탭 안의 iframe 처럼 같은 저장소를 쓰는 문서끼리만 알려요.',
    tips: ['값을 바꾼 탭에서는 일어나지 않아요. 그 탭의 화면은 setItem 을 부른 자리에서 직접 고쳐요.', '이미 있는 것과 같은 값을 다시 넣으면 바뀐 것이 없어서 일어나지 않아요.', '저장하지 않고 탭끼리 말만 주고받으려면 BroadcastChannel 이 더 알맞아요.'],
    html: `<p>테마: <b id="theme">밝게</b></p>
<button id="here">이 탭에서 어둡게</button>
<button id="other">다른 탭에서 밝게 (흉내)</button>`,
    code: `const theme = document.querySelector('#theme');

function paint(value) {
  theme.textContent = value === 'dark' ? '어둡게' : '밝게';
}
window.addEventListener('storage', (event) => {
  console.log('storage:', event.key, event.oldValue, event.newValue);
  if (event.key === 'theme') paint(event.newValue);
});

document.querySelector('#here').addEventListener('click', () => {
  localStorage.setItem('theme', 'dark');
  // 바꾼 이 탭에서는 storage 가 일어나지 않아서 직접 그려요
  paint('dark');
  console.log('setItem 을 불렀어요');
});

// 미리보기에는 다른 탭이 없어서, 다른 탭이 바꿨을 때 오는 이벤트를 만들어 보내요
document.querySelector('#other').addEventListener('click', () => {
  const init = { key: 'theme', oldValue: 'dark', newValue: 'light' };
  window.dispatchEvent(new StorageEvent('storage', init));
});`,
    see: ['local-storage', 'session-storage', 'broadcast-channel', 'event-message', 'dispatch-event'],
    kw: '스토리지 이벤트 탭 동기화 다른 탭 다른 창 로그아웃 동기화 localStorage 변경 감지 newValue oldValue onstorage',
    mdn: 'Web/API/Window/storage_event',
  },
  {
    id: 'event-message', name: 'message', ko: '다른 창이 보낸 메시지', cat: 'event', lv: 3, kind: 'event', tok: ['message', 'MessageEvent'],
    easy: 'iframe, 팝업 창, 워커 같은 다른 곳이 postMessage 로 보낸 값을 받을 때 일어나요. 받은 값은 event.data 에 들어 있어요.',
    pro: 'MessageEvent 의 data 는 보낸 값을 structuredClone 과 같은 방식으로 복사한 값이에요. origin 은 보낸 쪽의 출처, source 는 보낸 창이에요. window 의 message 는 어느 사이트에서든 보낼 수 있으니 event.origin 이나 event.source 로 보낸 곳을 꼭 확인해요. Worker, BroadcastChannel, MessagePort, WebSocket 도 같은 이름의 이벤트로 받아요. postMessage 를 부른 다음 줄이 먼저 돌고, message 는 조금 뒤에 일어나요.',
    tips: ['다른 사이트의 창에서 받을 때는 event.origin 을 그 사이트의 출처와 견줘요. 확인하지 않으면 아무 사이트가 보낸 값이나 믿게 돼요.', "보낼 때 targetOrigin 에 '*' 대신 받을 곳의 출처를 적으면 엉뚱한 창으로 가지 않아요.", '함수나 요소처럼 복사할 수 없는 값을 보내면 보내는 쪽에서 DataCloneError 가 나요.'],
    html: `<button id="send">날씨 보내기</button>
<p id="out">아직 받은 것이 없어요</p>`,
    code: `const out = document.querySelector('#out');
const report = { city: '제주', weather: '비', temp: 23 };

window.addEventListener('message', (event) => {
  // 아무 창이나 보낼 수 있어서 보낸 창부터 확인해요
  if (event.source !== window) return;
  // 이 미리보기 창은 출처가 없어서 'null' 로 찍혀요
  console.log('보낸 곳의 출처:', event.origin);
  const { city, weather, temp } = event.data;
  out.textContent = \`\${city}: \${weather}, \${temp}도\`;
  console.log('같은 객체인가요?', event.data === report);
});

// 미리보기에는 다른 창이 없어서 이 창이 자기에게 보내요
document.querySelector('#send').addEventListener('click', () => {
  window.postMessage(report, '*');
  console.log('postMessage 다음 줄');
});`,
    see: ['post-message', 'broadcast-channel', 'web-worker', 'structured-clone', 'event-storage', 'html:iframe'],
    kw: '메시지 이벤트 postMessage 창끼리 통신 iframe 통신 부모 창 팝업 origin 확인 event.data 크로스 도메인 onmessage',
    mdn: 'Web/API/Window/message_event',
  },
  {
    id: 'event-toggle', name: 'toggle', ko: '펼치거나 접을 때', cat: 'event', lv: 3, kind: 'event', tok: ['toggle', 'beforetoggle', 'ToggleEvent'],
    easy: 'details 를 펼치거나 접을 때, 팝오버(popover)가 열리거나 닫힐 때 그 요소에서 일어나요.',
    pro: 'details 의 toggle 은 open 이 바뀐 뒤에 일어나서, 리스너 안에서 el.open 을 보면 바뀐 상태예요. toggle 은 details 와 팝오버 모두 ToggleEvent 라서 oldState 와 newState 에 open 이나 closed 가 들어 있어요. 팝오버는 열고 닫기 바로 전에 beforetoggle 이 먼저 일어나고, 열 때의 beforetoggle 은 preventDefault() 로 막을 수 있어요. 짧은 사이에 여러 번 바뀌면 toggle 은 한 번으로 모여 일어날 수 있어요. 팝오버는 2025년부터 주요 브라우저가 모두 지원해요.',
    tips: ['toggle 은 부모로 올라가지 않아요. 여러 details 를 한곳에서 받으려면 capture 로 걸어요.', 'details 의 open 을 코드로 바꿔도 toggle 이 일어나요. 사용자가 눌렀는지는 따로 알아야 해요.', '팝오버를 열지 못하게 하려면 beforetoggle 에서 newState 가 open 일 때 preventDefault() 를 불러요.'],
    html: `<details id="info">
  <summary>제주 날씨 자세히</summary>
  <p>내일은 비가 와요. 우산을 챙겨요.</p>
</details>
<button popovertarget="tip">준비물 보기</button>
<div id="tip" popover>우산, 충전기, 물병</div>
<p id="out"></p>`,
    code: `const info = document.querySelector('#info');
const tip = document.querySelector('#tip');
const out = document.querySelector('#out');

info.addEventListener('toggle', () => {
  out.textContent = info.open ? '자세히 펼쳤어요' : '접었어요';
  console.log('details toggle, open:', info.open);
});

tip.addEventListener('beforetoggle', (event) => {
  console.log('beforetoggle 앞:', event.oldState, '뒤:', event.newState);
});

tip.addEventListener('toggle', (event) => {
  out.textContent = \`준비물 창: \${event.newState}\`;
  console.log('popover toggle', event.newState);
});`,
    see: ['popover-api', 'dialog-show-modal', 'html:details', 'html:summary', 'html:attr-popover', 'html:attr-popovertarget', 'event-beforetoggle', 'details-open'],
    kw: '토글 열기 닫기 펼치기 접기 아코디언 팝오버 beforetoggle ToggleEvent newState oldState ontoggle',
    mdn: 'Web/API/HTMLElement/toggle_event',
  },
  {
    id: 'event-transitionend', name: 'transitionend', ko: '천천히 바뀌기가 끝날 때', cat: 'event', lv: 3, kind: 'event', tok: ['transitionend', 'transitioncancel', 'transitionstart', 'transitionrun'],
    easy: 'CSS transition 으로 천천히 바뀌던 값이 끝까지 바뀌면 일어나요. 움직임이 다 끝난 뒤에 할 일을 여기서 해요.',
    pro: 'TransitionEvent 의 propertyName 은 끝난 속성 이름, elapsedTime 은 걸린 시간(초, delay 는 빼고)이에요. 속성마다 따로 일어나서, padding 같은 단축 속성은 padding-top 처럼 세부 속성마다 한 번씩 와요. 끝나기 전에 멈추면(값이 다시 바뀌거나, display: none 이 되거나, 요소가 빠지면) transitionend 는 일어나지 않고 transitioncancel 이 일어나요. 시작 쪽에는 transitionrun 과 transitionstart 가 있어요.',
    tips: ['부모로 올라와서 자식의 transitionend 도 받아요. event.target 이 그 요소인지 확인해요.', '여러 속성이 바뀌면 여러 번 일어나요. propertyName 으로 하나를 골라 한 번만 일해요.', '값이 그대로이거나 시간이 0 이면 일어나지 않아요. 이것만 기다리는 코드는 멈춰 버릴 수 있어요.'],
    html: `<div id="card">
  내일 제주: 비, 23도
  <button id="close">닫기</button>
</div>
<p id="out"></p>`,
    css: `#card {
  padding: 12px;
  border-radius: 8px;
  background: #dbe1ff;
  transition: opacity 0.5s, transform 0.5s;
}
#card.gone {
  opacity: 0;
  transform: translateX(40px);
}`,
    code: `const card = document.querySelector('#card');
const out = document.querySelector('#out');

document.querySelector('#close').addEventListener('click', () => {
  card.classList.add('gone');
  out.textContent = '사라지는 중이에요';
});

card.addEventListener('transitionend', (event) => {
  console.log('transitionend', event.propertyName, event.elapsedTime);
  // opacity 와 transform 이 따로 끝나서, 하나만 골라 한 번만 지워요
  if (event.propertyName !== 'opacity') return;
  card.remove();
  out.textContent = '다 사라져서 지웠어요';
});`,
    see: ['css:transition', 'event-animationend', 'class-list', 'element-animate', 'css:transition-property', 'remove', 'event-transitionrun'],
    kw: '트랜지션 끝 전환 끝남 효과 끝 움직임 끝 transitioncancel transitionstart transitionrun propertyName elapsedTime ontransitionend',
    mdn: 'Web/API/Element/transitionend_event',
  },
  {
    id: 'event-animationend', name: 'animationend', ko: '키프레임 움직임이 끝날 때', cat: 'event', lv: 3, kind: 'event', tok: ['animationend', 'animationstart', 'animationiteration'],
    easy: 'CSS animation 이 끝까지 돌면 일어나요. 시작할 때는 animationstart, 되풀이하는 동안에는 한 바퀴마다 animationiteration 이 일어나요.',
    pro: 'AnimationEvent 의 animationName 은 @keyframes 이름, elapsedTime 은 돈 시간(초)이에요. animationstart 는 delay 가 지나 움직이기 시작할 때, animationiteration 은 한 바퀴를 마치고 다음 바퀴로 넘어갈 때, animationend 는 마지막 바퀴까지 끝났을 때 일어나요. animation-iteration-count 가 infinite 면 animationend 는 오지 않아요. 끝나기 전에 animation 을 빼거나 display: none 이 되어도 일어나지 않아요. 부모로 올라가요.',
    tips: ['같은 움직임을 다시 돌리려면 animationend 에서 class 를 빼 두었다가 다시 붙여요.', '자식의 움직임도 올라와요. event.target 이나 animationName 으로 내 것인지 확인해요.', 'JS 에서 끝을 기다리려면 el.getAnimations() 로 얻은 움직임의 finished 프로미스도 쓸 수 있어요.'],
    html: `<button id="btn">날씨 새로 받기</button>
<span id="badge">비</span>`,
    css: `#badge {
  display: inline-block;
  margin-left: 8px;
  padding: 2px 10px;
  border-radius: 99px;
  background: #ffd65a;
}
#badge.bounce { animation: bounce 0.5s ease-in-out 2; }
@keyframes bounce {
  50% { transform: translateY(-10px); }
}`,
    code: `const badge = document.querySelector('#badge');

document.querySelector('#btn').addEventListener('click', () => {
  badge.classList.add('bounce');
});

badge.addEventListener('animationstart', (event) => {
  console.log('animationstart', event.animationName);
});
badge.addEventListener('animationiteration', (event) => {
  console.log('animationiteration', event.elapsedTime);
});
badge.addEventListener('animationend', (event) => {
  console.log('animationend', event.elapsedTime);
  // class 를 빼 둬야 다음에 눌렀을 때 다시 움직여요
  badge.classList.remove('bounce');
});`,
    see: ['css:animation', 'css:at-keyframes', 'event-transitionend', 'element-animate', 'class-list', 'css:animation-iteration-count', 'event-animation'],
    kw: '애니메이션 끝 키프레임 끝 움직임 끝 다시 재생 흔들기 animationstart animationiteration animationcancel animationName onanimationend',
    mdn: 'Web/API/Element/animationend_event',
  },
  {
    id: 'dispatch-event', name: 'dispatchEvent()', ko: '이벤트 일으키기', cat: 'event', lv: 3, kind: 'method', tok: ['dispatchEvent'],
    easy: '이벤트 객체를 만들어 요소에 보내면, 그 이벤트가 정말 일어난 것처럼 걸어 둔 리스너들이 불려요.',
    pro: "new Event('input'), new KeyboardEvent('keydown') 처럼 브라우저 이벤트도 만들어 보낼 수 있지만, 브라우저가 하는 일은 따라 일어나지 않아요. keydown 을 보내도 칸에 글자가 들어가지 않고, submit 을 보내도 파이어폭스 말고는 폼이 보내지지 않아요. MouseEvent 로 만든 click 만은 예외라서 체크 상자가 바뀌고 링크가 열려요. 리스너에서 오류가 나도 dispatchEvent 를 부른 쪽으로 던져지지 않고, 따로 알려진 뒤 다음 리스너가 불려요.",
    tips: ['코드로 value 나 checked 를 바꾸면 input, change 가 일어나지 않아요. 알려야 하면 직접 보내요.', '단추를 누른 것처럼 하려면 dispatchEvent 보다 el.click() 이 간단해요.', '보내는 중인 이벤트 객체를 리스너 안에서 다시 보내면 InvalidStateError 가 나요. 새로 만들어 보내요.'],
    sig: 'target.dispatchEvent(event)', params: [['event', "보낼 이벤트 객체. new Event('input') 처럼 만들어요"]], ret: '취소할 수 있는 이벤트를 리스너가 preventDefault() 로 막았으면 false, 아니면 true',
    html: `<input id="city" placeholder="도시">
<label>
  <input type="checkbox" id="umbrella">
  우산 챙김
</label>`,
    code: `const city = document.querySelector('#city');
const umbrella = document.querySelector('#umbrella');

city.addEventListener('input', (event) => {
  console.log('input 리스너:', city.value, 'isTrusted:', event.isTrusted);
});

// 코드로 value 를 바꾸면 input 이 일어나지 않아서 직접 보내요
city.value = '제주';
city.dispatchEvent(new Event('input', { bubbles: true }));

city.dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));
console.log('keydown 을 보낸 뒤 값:', city.value);

umbrella.dispatchEvent(new MouseEvent('click'));
console.log('MouseEvent click 뒤 체크:', umbrella.checked);
umbrella.dispatchEvent(new Event('click'));
console.log('그냥 Event click 뒤 체크:', umbrella.checked);`,
    see: ['custom-event', 'add-event-listener', 'event-object', 'event-input', 'prevent-default', 'event-click', 'event-is-trusted'],
    kw: '이벤트 발생 이벤트 보내기 트리거 trigger 강제로 이벤트 일으키기 new Event 가짜 이벤트 isTrusted 디스패치',
    mdn: 'Web/API/EventTarget/dispatchEvent',
  },
] satisfies JsEntry[]

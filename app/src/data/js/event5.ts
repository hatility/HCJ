// 이벤트 더: 이벤트 객체 안의 값(누른 단추, 자리, 움직인 만큼, 단계, 때), 끌어다 놓기와 붙여 넣기의 짐,
// 놓친 프로미스, 새로 나온 command 와 interest, 스냅, 전체 화면, 영상과 자막, 이벤트를 거는 다른 방법
import type { JsEntry } from '../../types'

export default [
  {
    id: 'event-pointer-type', name: 'pointerType · pressure · width', ko: '마우스인지 손가락인지', cat: 'event', lv: 2, kind: 'prop', tok: ['pointerType', 'pressure'],
    easy: '무엇으로 눌렀는지, 얼마나 세게 눌렀는지, 닿은 넓이가 얼마인지 알려 줘요. 손가락일 때만 단추를 크게 하거나, 펜일 때 선을 굵게 그릴 때 써요.',
    pro: "pointerType 은 'mouse', 'touch', 'pen' 가운데 하나이고, 무엇인지 모르면 빈 글이에요. pressure 는 0 부터 1 까지예요. 세기를 못 재는 마우스는 누르는 동안 0.5, 뗀 동안 0 이에요. width 와 height 는 닿은 넓이를 CSS 픽셀로 잰 값이고 마우스는 1 이에요. 펜이면 tiltX 와 tiltY 로 기울기도 알 수 있어요. 요즘 브라우저는 click 이벤트에도 pointerType 을 담아 줘요.",
    tips: [
      '기기를 미리 짐작하지 말고 누를 때마다 봐요. 노트북 하나에 마우스와 터치가 함께 있기도 해요.',
      '손가락의 pressure 는 못 재는 기기가 많아요. 세기에 따라 바뀌는 것은 없어도 되는 꾸밈으로만 써요.',
      '키보드로 누른 click 은 pointerType 이 비어 있어요. 마우스가 아니면 모두 손가락이라고 여기지 않아요.',
    ],
    ret: "'mouse', 'touch', 'pen' 가운데 하나",
    html: `<div id="pad">여기를 눌러 보세요. 마우스와 손가락이 다르게 나와요.</div>
<p id="say">아직 안 눌렀어요.</p>`,
    css: `#pad {
  display: grid;
  place-items: center;
  height: 130px;
  padding: 0 16px;
  border-radius: 12px;
  background-color: #dbe1ff;
  color: #1d2230;
}`,
    code: `const pad = document.querySelector('#pad');
const say = document.querySelector('#say');
const names = { mouse: '마우스', touch: '손가락', pen: '펜' };

pad.addEventListener('pointerdown', (event) => {
  const name = names[event.pointerType] ?? '모르는 것';
  const power = event.pressure.toFixed(2);
  const size = \`\${Math.round(event.width)}×\${Math.round(event.height)}\`;

  say.textContent = \`\${name}, 세기 \${power}, 닿은 넓이 \${size}\`;
  console.log(event.pointerType, event.pressure, event.width);
});`,
    see: ['event-pointer', 'event-touch', 'event-mouse-button', 'event-coalesced', 'css:touch-action', 'event-click'],
    kw: '터치인지 마우스인지 구분 손가락 펜 구분 필압 누르는 세기 압력 스타일러스 애플 펜슬 입력 장치 확인 터치 기기 감지',
    mdn: 'Web/API/PointerEvent/pointerType',
  },
  {
    id: 'event-mouse-button', name: 'event.button · buttons', ko: '누른 마우스 단추', cat: 'event', lv: 2, kind: 'prop', tok: [],
    easy: 'button 은 이번에 누르거나 뗀 단추, buttons 는 지금 누르고 있는 단추 모두예요. 이름은 비슷해도 숫자를 세는 법이 달라요.',
    pro: 'button 은 0 이 왼쪽, 1 이 가운데, 2 가 오른쪽이에요. buttons 는 왼쪽 1, 오른쪽 2, 가운데 4 를 더한 수라서 왼쪽과 오른쪽을 함께 누르면 3 이에요. 둘 다 왼손잡이 설정을 따라가요. pointermove 에서는 button 이 -1 이라 끄는 중인지는 buttons 로 봐요. 이미 하나를 누른 채 다른 단추를 누르면 pointerdown 이 아니라 pointermove 가 와요. mousedown 은 누를 때마다 와요.',
    tips: [
      '끌기를 만들 때 pointerdown 에서 button 이 0 이 아니면 그냥 돌아가요. 안 그러면 오른쪽 단추로도 끌려요.',
      '창 밖에서 단추를 떼면 pointerup 을 못 받을 수 있어요. 움직일 때 buttons 가 0 이면 끌기를 끝내요.',
      '오른쪽 단추의 메뉴를 막거나 바꾸는 일은 contextmenu 이벤트에서 해요.',
    ],
    ret: '0 왼쪽, 1 가운데, 2 오른쪽',
    html: `<div id="pad">왼쪽, 오른쪽, 가운데 단추로 눌러 보세요</div>
<p>button: <b id="one">-</b></p>
<p>buttons: <b id="all">0</b></p>`,
    css: `#pad {
  display: grid;
  place-items: center;
  height: 110px;
  border-radius: 12px;
  background-color: #ffe9a8;
  color: #1d2230;
}`,
    code: `const pad = document.querySelector('#pad');
const one = document.querySelector('#one');
const all = document.querySelector('#all');
const names = ['왼쪽', '가운데', '오른쪽'];

function show(event) {
  one.textContent = \`\${event.button} (\${names[event.button] ?? '그 밖'})\`;
  all.textContent = event.buttons;
  console.log(event.type, event.button, event.buttons);
}

pad.addEventListener('mousedown', show);
pad.addEventListener('mouseup', show);
// 메뉴가 뜨면 뗀 것을 못 볼 수 있어서 여기서만 막아요
pad.addEventListener('contextmenu', (event) => event.preventDefault());`,
    see: ['event-mouse', 'event-auxclick', 'event-contextmenu', 'event-pointer', 'op-bit-and', 'make-drag-scroll'],
    kw: '마우스 왼쪽 오른쪽 클릭 구분 우클릭 감지 휠 버튼 클릭 가운데 버튼 누르고 있는지 드래그 중인지 button 0 1 2',
    mdn: 'Web/API/MouseEvent/button',
  },
  {
    id: 'event-wheel-delta', name: 'event.deltaY · deltaMode', ko: '휠을 굴린 만큼', cat: 'event', lv: 3, kind: 'prop', tok: ['deltaY', 'deltaMode'],
    easy: '휠을 어느 쪽으로 얼마나 굴렸는지예요. 화면이 아래로 내려가는 쪽이면 deltaY 가 양수, 올라가는 쪽이면 음수예요. 지도나 사진을 키우고 줄일 때 읽어요.',
    pro: 'deltaX 는 가로, deltaY 는 세로예요. 수의 단위는 deltaMode 가 말해 줘요. 0 이면 픽셀, 1 이면 줄, 2 면 쪽이에요. 휠은 한 번에 100 쯤이 띄엄띄엄 오고, 터치패드는 작은 수가 아주 촘촘히 와요. 크롬과 파이어폭스에서는 터치패드를 두 손가락으로 벌릴 때도 wheel 이 와요. 이때는 ctrlKey 가 참이에요. 사파리는 wheel 대신 gesturechange 를 보내요. Shift 를 누르고 굴리면 deltaX 로 바뀌는 곳도 있어요.',
    tips: [
      '굴린 횟수로 세면 터치패드에서 너무 빨리 바뀌어요. deltaY 를 더해 가며 어느 만큼 넘었을 때 한 칸 움직여요.',
      'preventDefault() 로 페이지 스크롤을 막으려면 { passive: false } 를 적어요. 창, 문서, body 에 건 wheel 은 처음부터 passive 예요.',
      '손가락으로 밀 때는 wheel 이 안 와요. 휴대폰에서도 쓸 수 있게 더하기와 빼기 단추를 함께 둬요.',
    ],
    ret: '아래로 가면 100 같은 양수, 위로 가면 음수',
    html: `<div id="map">
  <p id="pin">제주</p>
</div>
<p id="say">노란 곳에서 휠을 굴려 보세요.</p>`,
    css: `#map {
  display: grid;
  place-items: center;
  height: 150px;
  overflow: hidden;
  border-radius: 12px;
  background-color: #ffe9a8;
  color: #1d2230;
}
#pin { font-size: 20px; }`,
    code: `const map = document.querySelector('#map');
const pin = document.querySelector('#pin');
const say = document.querySelector('#say');
const units = [1, 16, 160];
let zoom = 1;

map.addEventListener('wheel', (event) => {
  event.preventDefault();
  // 줄이나 쪽으로 오면 픽셀쯤으로 맞춰요
  const pixels = event.deltaY * units[event.deltaMode];

  zoom = Math.min(4, Math.max(0.5, zoom * Math.exp(-pixels / 500)));
  pin.style.scale = zoom;
  say.textContent = \`\${zoom.toFixed(2)}배\`;
  console.log(event.deltaY, event.deltaMode);
}, { passive: false });`,
    see: ['event-wheel', 'event-scroll', 'listener-options', 'msg-passive-prevent', 'css:scroll-snap-type', 'css:scale'],
    kw: '휠 방향 알아내기 마우스 휠 위로 아래로 구분 휠로 확대 축소 줌 터치패드 핀치 deltaX 스크롤 양 wheelDelta 휠 속도',
    mdn: 'Web/API/WheelEvent/deltaY',
  },
  {
    id: 'event-stop-immediate', name: 'stopImmediatePropagation()', ko: '남은 리스너 모두 막기', cat: 'event', lv: 3, kind: 'method', tok: ['stopImmediatePropagation'],
    easy: '부모로 올라가는 것은 물론, 같은 요소에 걸린 다음 리스너까지 못 불리게 해요. 먼저 걸린 확인이 뒤의 일을 멈춰 세울 때 써요.',
    pro: '리스너는 건 차례대로 불려요. 그래서 막을 쪽을 먼저 걸거나 { capture: true } 로 걸어야 해요. stopPropagation() 은 부모로 가는 길만 막고, 같은 요소에 걸린 나머지는 그대로 불려요. 둘 다 링크로 가기나 폼 보내기 같은 브라우저의 기본 동작은 막지 않아요. 기본 동작은 preventDefault() 로 막아요.',
    tips: [
      '리스너를 건 차례에 기대는 코드라 찾기 어려운 오류가 되기 쉬워요. 함수 하나 안에서 if 로 나눌 수 있으면 그렇게 해요.',
      '눌렀는데 아무 일도 안 일어나면, 먼저 걸린 다른 코드가 이것을 불렀는지 봐요.',
      '못 누르게 하는 것이 목적이면 단추에 disabled 를 줘요. 화면 낭독기에도 못 누른다고 알려져요.',
    ],
    sig: 'event.stopImmediatePropagation()', ret: '없음. 뒤에 걸린 리스너와 부모가 안 불려요',
    html: `<div id="card">
  <label><input id="ready" type="checkbox"> 우산을 챙겼어요</label>
  <button id="go">출발하기</button>
</div>
<ol id="log"></ol>`,
    css: `button { min-height: 40px; }
label {
  display: block;
  padding: 10px 0;
}`,
    code: `const ready = document.querySelector('#ready');
const go = document.querySelector('#go');
const log = document.querySelector('#log');

function write(text) {
  const row = document.createElement('li');
  row.textContent = text;
  log.append(row);
  console.log(text);
}

go.addEventListener('click', (event) => {
  if (ready.checked) return;
  event.stopImmediatePropagation();
  write('우산이 없어요. 여기서 멈춰요.');
});
go.addEventListener('click', () => write('단추: 출발해요!'));
document.querySelector('#card').addEventListener('click', (event) => {
  if (event.target === go) write('부모도 들었어요.');
});`,
    see: ['stop-propagation', 'event-bubbling', 'prevent-default', 'listener-options', 'add-event-listener', 'vs-prevent-stop'],
    kw: '같은 요소 다른 이벤트 막기 리스너 여러 개 중단 이벤트 전파 중단 뒤에 걸린 이벤트 취소 stopPropagation 차이 클릭 안먹힘',
    mdn: 'Web/API/Event/stopImmediatePropagation',
  },
  {
    id: 'event-phase', name: 'event.eventPhase', ko: '이벤트의 지금 단계', cat: 'event', lv: 3, kind: 'prop', tok: ['eventPhase'],
    easy: '이벤트가 내려가는 중인지, 누른 요소에 닿았는지, 다시 올라가는 중인지를 숫자로 알려 줘요. 이벤트가 어떤 길로 다니는지 눈으로 볼 때 좋아요.',
    pro: '1 은 바깥에서 안으로 내려가는 캡처, 2 는 이벤트가 난 그 요소, 3 은 안에서 바깥으로 올라가는 버블이에요. 다 끝난 뒤에 읽으면 0 이에요. 이름은 Event.CAPTURING_PHASE, Event.AT_TARGET, Event.BUBBLING_PHASE 예요. 그 요소에서는 capture 로 걸어도 2 이고, 캡처로 건 리스너가 먼저 불려요.',
    tips: [
      '실제 코드에서 이 숫자로 나눌 일은 드물어요. 자기를 눌렀는지 물을 때는 event.target === event.currentTarget 이 읽기 쉬워요.',
      'focus 처럼 올라가지 않는 이벤트도 내려가기는 해요. 부모에서 받으려면 { capture: true } 로 걸어요.',
      'setTimeout 이나 await 뒤에서 읽으면 0 이에요. 필요하면 리스너가 시작될 때 변수에 담아요.',
    ],
    ret: '1 내려가는 중, 2 그 요소, 3 올라가는 중',
    html: `<div id="trip">
  여행
  <button id="city">제주</button>
</div>
<ol id="log"></ol>`,
    css: `#trip {
  padding: 16px;
  border: 2px solid #b3bce8;
  border-radius: 12px;
}
#city { min-height: 40px; }`,
    code: `const trip = document.querySelector('#trip');
const city = document.querySelector('#city');
const log = document.querySelector('#log');
const names = ['끝남', '내려가는 중', '그 요소', '올라가는 중'];

function write(event) {
  const row = document.createElement('li');
  const place = event.currentTarget.id;
  row.textContent = \`\${place}: \${event.eventPhase} \${names[event.eventPhase]}\`;
  log.append(row);
  console.log(place, event.eventPhase);
}

trip.addEventListener('click', () => log.replaceChildren(), true);
trip.addEventListener('click', write, true);
city.addEventListener('click', write);
trip.addEventListener('click', write);

city.click();`,
    see: ['event-bubbling', 'vs-bubble-capture', 'event-target', 'listener-options', 'event-composed-path', 'event-stop-immediate'],
    kw: '이벤트 단계 캡처링 버블링 순서 이벤트 흐름 capture bubble target 단계 확인 전파 순서 이벤트가 내려가고 올라가는',
    mdn: 'Web/API/Event/eventPhase',
  },
  {
    id: 'event-detail', name: 'event.detail', ko: '잇달아 누른 횟수', cat: 'event', lv: 2, kind: 'prop', tok: [],
    easy: 'click 에서 몇 번째로 이어 눌렀는지 알려 줘요. 빠르게 세 번 누르면 1, 2, 3 이 차례로 와서, 세 번 누르기도 가려낼 수 있어요.',
    pro: '얼마나 빨리 눌러야 이어진 것으로 칠지는 운영체제의 두 번 누르기 빠르기를 따라가요. 단추를 키보드로 누르거나 el.click() 으로 부르면 0 이에요. 두 번 누르면 click 1, click 2, dblclick 이 차례로 와요. 아이폰 사파리는 이어 눌러도 수가 늘지 않아요. 직접 만든 CustomEvent 에서는 뜻이 달라요. 만들 때 detail 에 담은 값이 그대로 들어 있어요.',
    tips: [
      '보내기 단추를 급히 두 번 누르는 것은 if (event.detail > 1) return 으로 거를 수 있어요. 진짜로 막는 일은 보내는 동안 단추를 끄는 것으로 해요.',
      '세 번 누르기에만 있는 기능은 찾기 어려워요. 같은 일을 하는 단추를 따로 둬요.',
      '글 위에서 이어 누르면 낱말과 문단이 골라져요. 누르는 상자에는 CSS user-select: none 을 줘요.',
    ],
    ret: '한 번이면 1, 이어서 또 누르면 2, 3. 키보드면 0',
    html: `<button id="map">지도</button>
<p id="say">빠르게 여러 번 눌러 보세요. 세 번이면 처음 크기로 돌아가요.</p>`,
    css: `#map {
  width: 120px;
  height: 80px;
  border: 0;
  border-radius: 12px;
  background-color: #dbe1ff;
  color: #1d2230;
  font-size: 18px;
  user-select: none;
}`,
    code: `const map = document.querySelector('#map');
const say = document.querySelector('#say');
const words = ['키보드로 눌렀어요', '한 번', '두 번: 커져요', '세 번: 처음으로'];

map.addEventListener('click', (event) => {
  const times = event.detail;
  say.textContent = words[times] ?? \`\${times}번\`;
  if (times === 2) map.style.width = '200px';
  if (times === 3) map.style.width = '';
  console.log(times);
});`,
    see: ['event-click', 'event-dblclick', 'custom-event', 'css:user-select-none', 'event-timestamp'],
    kw: '더블클릭 트리플클릭 세 번 클릭 연속 클릭 횟수 세기 중복 클릭 방지 키보드로 클릭했는지 확인 클릭 카운트',
    mdn: 'Web/API/UIEvent/detail',
  },
  {
    id: 'event-timestamp', name: 'event.timeStamp', ko: '일어난 때', cat: 'event', lv: 3, kind: 'prop', tok: ['timeStamp'],
    easy: '이벤트가 일어난 때를 페이지를 연 뒤부터 센 밀리초로 알려 줘요. 두 이벤트의 값을 빼면 그 사이가 얼마나 걸렸는지 나와요.',
    pro: 'performance.now() 와 같은 시계예요. 그래서 리스너 안에서 performance.now() - event.timeStamp 를 하면, 누른 뒤 코드가 불리기까지 얼마나 밀렸는지 알 수 있어요. 1970년부터 센 Date.now() 와는 뺄 수 없어요. 몇 시인지가 필요하면 performance.timeOrigin 을 더해요. 브라우저는 뒤를 캐지 못하게 소수점 아래를 뭉뚱그려요.',
    tips: [
      '리스너 안에서 잰 때는 앞의 일이 밀린 만큼 늦어요. 누른 길이나 빠르기는 timeStamp 끼리 빼요.',
      '길게 누르기를 이것으로 가리면 손을 뗀 뒤에야 알 수 있어요. 누르는 도중에 알리려면 setTimeout 을 써요.',
      '리스너가 무거워 화면이 굳는지 볼 때는 performance.now() 와의 차이를 며칠 모아 봐요.',
    ],
    ret: '페이지를 연 뒤부터 센 밀리초. 5230.4 같은 수',
    html: `<button id="hold">꾹 눌렀다 떼 보세요</button>
<p id="say">얼마나 눌렀는지 재요.</p>`,
    css: `#hold {
  width: 100%;
  min-height: 90px;
  border: 0;
  border-radius: 12px;
  background-color: #ffd65a;
  color: #1d2230;
  font-size: 18px;
  touch-action: none;
  user-select: none;
}
#hold:active { background-color: #ffb347; }`,
    code: `const hold = document.querySelector('#hold');
const say = document.querySelector('#say');
let start = 0;

hold.addEventListener('pointerdown', (event) => {
  start = event.timeStamp;
  hold.setPointerCapture(event.pointerId);
});

hold.addEventListener('pointerup', (event) => {
  const long = event.timeStamp - start;
  say.textContent = \`\${(long / 1000).toFixed(2)}초 눌렀어요.\`;

  const late = performance.now() - event.timeStamp;
  console.log('누른 길이', Math.round(long));
  console.log('코드가 밀린 만큼', late.toFixed(1));
});`,
    see: ['performance-now', 'event-pointer', 'date-now', 'pointer-capture', 'vs-date-performance', 'event-detail'],
    kw: '이벤트 발생 시간 길게 누르기 시간 재기 누른 시간 측정 롱프레스 입력 지연 반응 속도 이벤트 간격 밀리초',
    mdn: 'Web/API/Event/timeStamp',
  },
  {
    id: 'event-default-prevented', name: 'defaultPrevented · cancelable', ko: '이미 막았는지 보기', cat: 'event', lv: 3, kind: 'prop', tok: ['defaultPrevented', 'cancelable'],
    easy: 'defaultPrevented 는 누가 벌써 preventDefault() 를 불렀는지, cancelable 은 막을 수 있는 이벤트인지 알려 줘요.',
    pro: '안쪽에서 막은 것을 부모가 읽을 수 있어요. 그래서 stopPropagation() 으로 길을 끊지 않아도 ‘이건 내가 처리했어요’ 라고 알릴 수 있어요. cancelable 이 거짓인 이벤트나 passive 로 건 리스너에서는 preventDefault() 를 불러도 그대로 거짓이에요. 직접 만든 이벤트는 cancelable: true 로 만들어야 막을 수 있고, 막히면 dispatchEvent() 가 false 를 돌려줘요.',
    tips: [
      '메뉴 바깥을 누르면 닫는 코드에서, 안쪽이 이미 다룬 누르기인지 이것으로 가려요.',
      '막았는데도 기본 동작이 일어나면 cancelable 을 찍어 봐요. input 이벤트처럼 막을 수 없는 것이 있어요.',
      'await 뒤에서 preventDefault() 를 부르면 늦어요. 기본 동작이 이미 일어났어요.',
    ],
    ret: '누가 preventDefault() 를 불렀으면 true',
    html: `<div id="card">
  <b>제주 여행</b>
  <button id="like">찜하기</button>
</div>
<p id="say">카드의 빈 곳과 찜하기를 번갈아 눌러 보세요.</p>`,
    css: `#card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-radius: 12px;
  background-color: #e8edf5;
  cursor: pointer;
}
#like { min-height: 40px; }`,
    code: `const card = document.querySelector('#card');
const say = document.querySelector('#say');

document.querySelector('#like').addEventListener('click', (event) => {
  event.preventDefault();
  say.textContent = '찜했어요. 카드는 열리지 않아요.';
});

card.addEventListener('click', (event) => {
  console.log(event.target.tagName, event.defaultPrevented);
  if (event.defaultPrevented) return;
  say.textContent = '카드를 열었어요.';
});

const plan = new Event('plan', { cancelable: true });
card.addEventListener('plan', (event) => event.preventDefault());
console.log(card.dispatchEvent(plan), plan.defaultPrevented);`,
    see: ['prevent-default', 'stop-propagation', 'dispatch-event', 'listener-options', 'msg-passive-prevent', 'event-bubbling'],
    kw: '기본 동작 막혔는지 확인 preventDefault 했는지 카드 안 버튼 클릭 이벤트 겹침 취소 가능한 이벤트 preventDefault 안됨 passive',
    mdn: 'Web/API/Event/defaultPrevented',
  },
  {
    id: 'event-coords', name: 'clientX · pageX · offsetX', ko: '누른 자리 세 가지', cat: 'event', lv: 2, kind: 'prop', tok: ['clientX', 'clientY', 'pageX', 'pageY', 'offsetX', 'offsetY'],
    easy: '같은 곳을 눌러도 어디서부터 재는지에 따라 수가 달라요. clientX 는 보이는 화면, pageX 는 문서 전체, offsetX 는 누른 요소의 왼쪽 위에서 재요.',
    pro: 'position: fixed 인 것을 놓을 때는 client, 문서에 position: absolute 로 붙일 때는 page 가 맞아요. page 는 client 에 스크롤한 만큼을 더한 값이에요. offset 은 리스너를 건 요소가 아니라 실제로 눌린 요소(event.target)의 테두리 안쪽에서 재요. 안에 자식이 있으면 자식 기준이 돼요. 키보드로 누른 click 에서는 크롬과 파이어폭스가 0 을, 사파리가 요소의 가운데를 줘요.',
    tips: [
      '상자 안의 자리가 필요하면 clientX 에서 상자의 getBoundingClientRect().left 를 빼요. 자식을 눌러도 안 흔들려요.',
      'CSS 로 줄여 보인 canvas 에서는 그 값에 canvas.width / rect.width 를 곱해야 그림의 좌표가 돼요.',
      '모니터에서 잰 screenX 도 있어요. 페이지 안의 자리로는 쓰지 않아요.',
    ],
    ret: '왼쪽에서부터 잰 픽셀. 120 같은 수',
    html: `<p>파란 상자를 누르고, 스크롤한 뒤에 다시 눌러 보세요.</p>
<div id="pad"><i id="dot"></i></div>
<p id="say">아직 안 눌렀어요.</p>
<div id="long">아래로 더 있어요.</div>`,
    css: `#pad {
  position: relative;
  height: 130px;
  overflow: hidden;
  border-radius: 12px;
  background-color: #dbe1ff;
}
#dot {
  position: absolute;
  left: -20px;
  width: 12px;
  height: 12px;
  margin: -6px;
  border-radius: 50%;
  background-color: #b3400a;
  pointer-events: none;
}
#long { height: 500px; }`,
    code: `const pad = document.querySelector('#pad');
const dot = document.querySelector('#dot');
const say = document.querySelector('#say');

pad.addEventListener('click', (event) => {
  dot.style.left = \`\${event.offsetX}px\`;
  dot.style.top = \`\${event.offsetY}px\`;

  const spots = [event.clientY, event.pageY, event.offsetY];
  const [view, page, box] = spots.map(Math.round);
  say.textContent = \`위에서부터 화면 \${view}, 문서 \${page}, 상자 \${box}\`;
  console.log(event.clientX, event.pageX, event.offsetX);
});`,
    see: ['event-mouse', 'get-bounding-client-rect', 'offset-props', 'event-movement', 'vs-offset-client-scroll', 'css:pointer-events'],
    kw: '마우스 좌표 클릭 위치 구하기 clientX pageX 차이 offsetX 이상함 캔버스 좌표 요소 안 위치 스크롤 좌표 screenX layerX',
    mdn: 'Web/API/MouseEvent/clientX',
  },
  {
    id: 'event-movement', name: 'event.movementX · movementY', ko: '바로 앞보다 움직인 만큼', cat: 'event', lv: 3, kind: 'prop', tok: ['movementX', 'movementY'],
    easy: '바로 앞의 움직임 이벤트보다 얼마나 더 갔는지예요. 앞의 자리를 변수에 담아 두지 않아도, 끄는 만큼 더해 가며 옮길 수 있어요.',
    pro: 'mousemove 와 pointermove 에서만 값이 있고 다른 이벤트에서는 0 이에요. 마우스를 화면에 가두는 requestPointerLock() 과 함께 쓰라고 만든 값이에요. 그때는 clientX 가 멈춰 있어도 이 값은 계속 와요. 화면 배율이 100% 가 아니면 CSS 픽셀과 어긋나는 브라우저가 있어요. 오래 더하면 마우스와 요소가 조금씩 벌어져요.',
    tips: [
      '꼭 맞게 따라와야 하는 끌기는 처음 누른 clientX 를 담아 두고 빼요. 어긋남이 쌓이지 않아요.',
      '돌리기나 밝기 바꾸기처럼 방향과 양만 필요한 일에 어울려요.',
      '손가락으로 끌 때는 touch-action: none 이 있어야 pointermove 가 끊기지 않아요.',
    ],
    ret: '오른쪽으로 갔으면 8 같은 양수, 왼쪽이면 음수',
    html: `<button id="dial" aria-label="바늘">↑</button>
<p id="say">바늘을 누른 채 옆으로 끌어 보세요.</p>`,
    css: `#dial {
  display: grid;
  place-items: center;
  width: 130px;
  height: 130px;
  border: 6px solid #b3bce8;
  border-radius: 50%;
  font-size: 48px;
  cursor: grab;
  touch-action: none;
  user-select: none;
}`,
    code: `const dial = document.querySelector('#dial');
const say = document.querySelector('#say');
let angle = 0;

function turn(amount) {
  angle += amount;
  dial.style.rotate = \`\${angle}deg\`;
  say.textContent = \`\${Math.round(angle)}도 돌렸어요.\`;
}

dial.addEventListener('pointerdown', (event) => {
  dial.setPointerCapture(event.pointerId);
});
dial.addEventListener('pointermove', (event) => {
  if (event.buttons === 0) return;
  turn(event.movementX);
  console.log(event.movementX);
});
dial.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') turn(10);
  if (event.key === 'ArrowLeft') turn(-10);
});`,
    see: ['event-coords', 'event-mouse-button', 'pointer-capture', 'make-drag-scroll', 'css:touch-action', 'css:cursor-grab'],
    kw: '마우스 이동량 얼마나 움직였는지 드래그 거리 pointer lock 1인칭 시점 회전 돌리기 이전 위치와 차이 끌어서 돌리기',
    mdn: 'Web/API/MouseEvent/movementX',
  },
  {
    id: 'event-coalesced', name: 'getCoalescedEvents()', ko: '합쳐진 움직임 꺼내기', cat: 'event', lv: 3, kind: 'method', tok: ['getCoalescedEvents'], since: 2024,
    easy: '빠르게 움직이면 브라우저가 여러 움직임을 이벤트 하나로 합쳐요. 그 안에 든 움직임을 모두 꺼내 줘서, 빨리 그은 선도 각지지 않고 매끈해요.',
    pro: '마우스나 펜은 1초에 수백 번 자리를 알리는데, pointermove 는 보통 화면을 그리는 횟수만큼만 와요. 돌려주는 것은 PointerEvent 배열이고, 하나마다 clientX 와 pressure 가 있어요. 천천히 움직이면 하나만 들어 있어요. 끝의 것이 지금 이벤트의 자리예요. 앞으로 갈 자리를 어림해 주는 getPredictedEvents() 도 있어요.',
    tips: [
      '그림이나 서명처럼 지나간 길이 필요한 곳에만 써요. 요소를 끌어 옮길 때는 마지막 자리만 알면 돼요.',
      '꺼낸 자리는 선으로 이어 그려요. 점만 찍으면 빠르게 그을 때 사이가 비어요.',
      'https 가 아닌 주소에서는 이 메서드가 없어요. localhost 에서는 돼요. 없을 때는 [event] 로 대신해요.',
    ],
    sig: 'event.getCoalescedEvents()', ret: '합쳐진 PointerEvent 의 배열',
    html: `<canvas id="paper" width="300" height="170"></canvas>
<p id="say">빠르게 휘갈겨 보세요. 주황 점이 합쳐져 있던 자리예요.</p>`,
    css: `#paper {
  border: 1px solid #b3bce8;
  border-radius: 12px;
  background-color: #ffffff;
  touch-action: none;
}`,
    code: `const paper = document.querySelector('#paper');
const say = document.querySelector('#say');
const pen = paper.getContext('2d');
let most = 0;

function dot(event, color, size) {
  const box = paper.getBoundingClientRect();
  pen.fillStyle = color;
  const half = size / 2;
  const x = event.clientX - box.left - half;
  const y = event.clientY - box.top - half;
  pen.fillRect(x, y, size, size);
}

paper.addEventListener('pointermove', (event) => {
  if (event.buttons === 0) return;
  const all = event.getCoalescedEvents?.() ?? [event];
  for (const small of all) dot(small, '#ff8a3d', 4);
  dot(event, '#3451c6', 8);

  most = Math.max(most, all.length);
  say.textContent = \`이벤트 하나에 많게는 \${most}번이 들어 있었어요.\`;
  console.log(all.length);
});`,
    see: ['event-pointer', 'event-pointer-type', 'canvas-path', 'request-animation-frame', 'event-coords', 'css:touch-action'],
    kw: '그림판 선 끊김 선이 각짐 부드러운 선 펜 필기 서명 만들기 캔버스 드로잉 끊겨서 그려짐 이벤트 합치기 고주사율 마우스',
    mdn: 'Web/API/PointerEvent/getCoalescedEvents',
  },
  {
    id: 'event-key-location', name: 'event.location', ko: '키보드의 어느 쪽 키', cat: 'event', lv: 3, kind: 'prop', tok: [],
    easy: '같은 이름의 키가 둘 있을 때 어느 쪽인지 알려 줘요. 왼쪽 Shift 와 오른쪽 Shift, 글자 쪽 1 과 숫자판의 1 을 가려요.',
    pro: '0 은 자리가 하나인 보통 키, 1 은 왼쪽, 2 는 오른쪽, 3 은 숫자판이에요. 이름은 KeyboardEvent.DOM_KEY_LOCATION_LEFT 처럼 있어요. event.key 는 양쪽 모두 Shift 라서 이 값이나 event.code 를 봐요. code 에는 ShiftLeft, Numpad1 처럼 자리가 이름에 들어 있어요. 숫자판의 Enter 도 key 는 Enter 이고 location 은 3 이에요.',
    tips: [
      '숫자판이 없는 노트북이 많아요. 숫자판만으로 되는 기능은 다른 키로도 되게 해요.',
      '키 하나를 콕 집을 때는 event.code 가 더 짧아요. 왼쪽 모두, 숫자판 모두처럼 묶어서 물을 때 이것을 써요.',
      '휴대폰의 화면 자판은 자리를 알려 주지 않아서 거의 0 이에요.',
    ],
    ret: '0 보통, 1 왼쪽, 2 오른쪽, 3 숫자판',
    html: `<label for="keys">여기를 누르고 Shift 나 숫자판을 눌러 보세요</label>
<input id="keys" autocomplete="off">
<div id="map">
  <b>왼쪽</b>
  <b>보통</b>
  <b>오른쪽</b>
  <b>숫자판</b>
</div>`,
    css: `#keys {
  display: block;
  min-height: 40px;
  margin: 8px 0 16px;
}
#map {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
b {
  padding: 14px 4px;
  border-radius: 10px;
  background-color: #e8edf5;
  color: #1d2230;
  text-align: center;
}
b.on { background-color: #ffd65a; }`,
    code: `const keys = document.querySelector('#keys');
const [left, normal, right, pad] = document.querySelectorAll('b');
const spots = [normal, left, right, pad];

keys.addEventListener('keydown', (event) => {
  spots.forEach((spot, i) => {
    spot.classList.toggle('on', i === event.location);
  });
  console.log(event.key, event.code, event.location);
});`,
    see: ['event-keydown', 'key-code-vs-key', 'key-names', 'key-modifiers', 'class-list-toggle'],
    kw: '왼쪽 시프트 오른쪽 시프트 구분 숫자 키패드 구분 넘패드 엔터 키 위치 좌우 컨트롤 알트 구분 numpad 키보드 자리',
    mdn: 'Web/API/KeyboardEvent/location',
  },
  {
    id: 'event-data-transfer', name: 'dataTransfer.setData() · getData()', ko: '끌 때 실어 보내는 값', cat: 'event', lv: 3, kind: 'method', tok: ['dataTransfer', 'setData', 'getData', 'effectAllowed', 'dropEffect'],
    easy: '끌기 시작할 때 값을 실어 두고, 놓은 곳에서 꺼내요. 끄는 요소와 놓는 곳이 서로를 몰라도 되고, 다른 창으로도 건너가요.',
    pro: "setData(종류, 글) 은 dragstart 에서만 돼요. 종류를 달리해 여러 개를 실을 수 있어요. 'text/plain' 은 메모장 같은 다른 앱에도 놓이고, 'text/x-city' 처럼 지은 이름은 내 페이지끼리만 알아봐요. getData() 는 drop 에서 읽어요. 끄는 도중에는 크롬과 사파리가 빈 글을 줘서, types 로 종류만 봐요. 담을 수 있는 것은 글자뿐이라 객체는 JSON 으로 바꿔요. 없는 종류를 꺼내면 빈 글이에요.",
    tips: [
      "dragover 에서 types.includes('text/x-city') 를 보고 내 것일 때만 받아요. 다른 앱에서 끌어 온 글이나 파일을 가려내요.",
      '마우스 옆의 표시는 effectAllowed(끄는 쪽)와 dropEffect(놓는 쪽)가 맞아야 떠요. 서로 안 맞으면 drop 이 안 와요.',
      '손가락과 키보드로는 끌기 어려워요. 누르면 옮겨지는 단추도 함께 둬요.',
    ],
    sig: 'event.dataTransfer.getData(type)', params: [['type', "'text/plain' 이나 직접 지은 'text/x-city'"]], ret: "dragstart 에서 실은 글. 없으면 빈 글",
    html: `<p id="cities">
  <span draggable="true" data-days="3">제주</span>
  <span draggable="true" data-days="2">부산</span>
</p>
<div id="plan">가고 싶은 곳을 여기로 끌어 놓아요.</div>`,
    css: `span {
  display: inline-block;
  padding: 12px 24px;
  border-radius: 12px;
  background-color: #ffe9a8;
  color: #1d2230;
  cursor: grab;
}
#plan {
  padding: 30px 16px;
  border: 2px dashed #b3bce8;
  border-radius: 12px;
}`,
    code: `const plan = document.querySelector('#plan');
const type = 'text/x-city';

for (const city of document.querySelectorAll('span')) {
  city.addEventListener('dragstart', (event) => {
    const trip = { name: city.textContent, days: city.dataset.days };
    event.dataTransfer.setData(type, JSON.stringify(trip));
    event.dataTransfer.setData('text/plain', trip.name);
  });
}

plan.addEventListener('dragover', (event) => {
  if (event.dataTransfer.types.includes(type)) event.preventDefault();
});
plan.addEventListener('drop', (event) => {
  event.preventDefault();
  const trip = JSON.parse(event.dataTransfer.getData(type));
  plan.textContent = \`\${trip.name}에서 \${trip.days}일\`;
  console.log(trip, event.dataTransfer.getData('text/plain'));
});`,
    see: ['event-drag', 'event-drop-files', 'json-stringify', 'make-drag-sort', 'html:attr-draggable', 'event-clipboard'],
    kw: '드래그 앤 드롭 데이터 전달 끌어다 놓기 값 넘기기 getData 빈 문자열 dragover 에서 못 읽음 드래그한 요소 알아내기 dropEffect',
    mdn: 'Web/API/DataTransfer/setData',
  },
  {
    id: 'event-drop-files', name: 'dataTransfer.files', ko: '끌어다 놓은 파일', cat: 'event', lv: 2, kind: 'prop', tok: ['dataTransfer'],
    easy: '바탕화면이나 폴더에서 페이지로 끌어다 놓은 파일들이에요. drop 이벤트에서 읽고, 파일 칸에서 고른 파일과 똑같이 다뤄요.',
    pro: "값은 FileList 이고 drop 에서만 채워져요. 끄는 도중에는 비어 있어서 이름도 크기도 몰라요. 그때는 types 에 'Files' 가 있는지로 파일을 끄는 중인지만 알아요. drop 을 받으려면 dragover 에서 preventDefault() 를 불러야 해요. 폴더를 놓으면 그 안의 파일이 아니라 폴더가 파일 하나처럼 들어와요. 안까지 읽으려면 items 의 webkitGetAsEntry() 를 써요.",
    tips: [
      '상자를 빗나가면 브라우저가 그 파일을 열어 버려요. 크롬은 새 탭에 열지만, 사파리와 파이어폭스는 적던 글이 사라져요. window 에도 dragover 와 drop 을 막아 둬요.',
      '파일 칸의 accept 는 끌어다 놓은 파일을 걸러 주지 않아요. type 과 size 를 직접 확인해요.',
      '휴대폰에서는 파일을 끌어 올 일이 거의 없어요. 고르는 파일 칸을 꼭 함께 둬요.',
    ],
    ret: '놓은 파일 목록. 끄는 도중에는 비어 있어요',
    html: `<div id="box">
  <p>여행 일정이 적힌 글 파일(.txt)을 여기에 놓아요.</p>
  <label>직접 고르기 <input id="pick" type="file" accept=".txt"></label>
</div>
<pre id="plan">아직 읽은 파일이 없어요.</pre>`,
    css: `#box {
  padding: 20px;
  border: 2px dashed #b3bce8;
  border-radius: 12px;
}
#box.over {
  background-color: #dbe1ff;
  color: #1d2230;
}
input { min-height: 40px; }
#plan { white-space: pre-wrap; }`,
    code: `const box = document.querySelector('#box');
const plan = document.querySelector('#plan');

async function read(file) {
  if (!file) return;
  const isText = file.type === 'text/plain';
  plan.textContent = isText ? await file.text() : '글 파일만 읽어요.';
  console.log(file.name, file.type, file.size);
}

window.addEventListener('dragover', (event) => {
  event.preventDefault();
  const hasFile = event.dataTransfer.types.includes('Files');
  box.classList.toggle('over', hasFile && box.contains(event.target));
});
window.addEventListener('drop', (event) => {
  event.preventDefault();
  box.classList.remove('over');
  if (box.contains(event.target)) read(event.dataTransfer.files[0]);
});

document.querySelector('#pick').addEventListener('change', (event) => {
  read(event.target.files[0]);
});`,
    see: ['event-drag', 'event-data-transfer', 'input-files', 'make-file-drop', 'blob-file', 'event-paste-image'],
    kw: '파일 드래그 앤 드롭 업로드 끌어서 올리기 드롭존 파일 놓기 파일이 새 창에서 열림 막기 drop 안됨 폴더 업로드 dropzone',
    mdn: 'Web/API/DataTransfer/files',
  },
  {
    id: 'event-paste-image', name: 'clipboardData.files', ko: '붙여 넣은 그림', cat: 'event', lv: 3, kind: 'prop', tok: ['clipboardData'],
    easy: '화면을 찍거나 그림을 복사한 뒤 Ctrl+V 로 붙이면 여기에 파일로 들어와요. 채팅창에 사진을 바로 붙이는 기능을 만들 때 써요.',
    pro: '값은 FileList 이고 paste 이벤트 안에서만 읽을 수 있어요. 화면을 찍은 그림은 보통 image.png 라는 이름으로 와요. 글을 붙이면 비어 있으니 먼저 length 를 봐요. 웹 페이지에서 복사한 그림은 text/html 과 함께 오기도 해요. 그래서 contenteditable 에서는 막지 않으면 그림이 두 번 들어갈 수 있어요. 이 방법은 navigator.clipboard.read() 와 달리 브라우저가 허락을 묻지 않아요.',
    tips: [
      '그림이 있을 때만 preventDefault() 를 불러요. 늘 부르면 글 붙여넣기까지 막혀요.',
      '이름이 모두 image.png 라서 서버에 그대로 저장하면 서로 덮어써요. 저장할 이름은 새로 지어요.',
      '휴대폰은 붙여넣기를 찾기 어렵고 그림이 안 오는 앱도 있어요. 파일 칸을 함께 둬요.',
    ],
    ret: '붙여 넣은 파일 목록. 글만 붙이면 비어 있어요',
    html: `<label for="chat">그림을 복사한 뒤 여기에 붙여 넣어요</label>
<textarea id="chat" rows="2"></textarea>
<div id="photos"></div>
<p id="say">글을 붙이면 글이, 그림을 붙이면 사진이 들어가요.</p>`,
    css: `#chat {
  display: block;
  width: 100%;
  box-sizing: border-box;
  margin: 8px 0;
  font: inherit;
}
#photos img {
  max-width: 160px;
  border-radius: 12px;
}`,
    code: `const chat = document.querySelector('#chat');
const photos = document.querySelector('#photos');
const say = document.querySelector('#say');

chat.addEventListener('paste', (event) => {
  const files = [...event.clipboardData.files];
  const image = files.find((file) => file.type.startsWith('image/'));
  console.log(files.length, [...event.clipboardData.types]);
  if (!image) return;

  event.preventDefault();
  const photo = new Image();
  photo.src = URL.createObjectURL(image);
  photo.alt = '붙여 넣은 그림';
  photo.onload = () => URL.revokeObjectURL(photo.src);
  photos.append(photo);
  say.textContent = \`\${image.name}, \${Math.ceil(image.size / 1024)}KB\`;
});`,
    see: ['event-clipboard', 'clipboard', 'clipboard-item', 'event-drop-files', 'object-url', 'input-files'],
    kw: '스크린샷 붙여넣기 이미지 붙여넣기 캡처 ctrl+v 이미지 업로드 클립보드 이미지 가져오기 채팅 사진 붙이기 paste image 복사한 그림',
    mdn: 'Web/API/ClipboardEvent/clipboardData',
  },
  {
    id: 'event-auxclick', name: 'auxclick', ko: '가운데와 오른쪽 누르기', cat: 'event', lv: 3, kind: 'event', since: 2024,
    easy: '왼쪽이 아닌 마우스 단추로 눌렀다 뗐을 때 일어나요. click 은 왼쪽 단추에만 오니까, 가운데 단추로 누른 것을 알려면 이것을 써요.',
    pro: 'event.button 으로 가운데(1)와 오른쪽(2)을 가려요. 오른쪽 단추는 메뉴를 여는 contextmenu 도 함께 와요. 링크를 가운데 단추로 누르면 새 탭이 열리는데, 여기서 preventDefault() 를 부르면 막혀요. 키보드로 누른 것은 auxclick 이 아니라 click 이에요.',
    tips: [
      '새 탭으로 열리는 것이 목적이면 진짜 a 태그를 써요. 가운데 단추, Ctrl+누르기, 메뉴가 모두 저절로 돼요.',
      '오른쪽 단추의 메뉴를 막는 일은 여기서 안 돼요. contextmenu 이벤트에서 막아요.',
      '손가락과 터치패드에는 가운데 단추가 없을 때가 많아요. 닫기 단추처럼 눈에 보이는 길을 함께 둬요.',
    ],
    html: `<p>탭을 가운데 단추(휠)로 누르면 닫혀요.</p>
<div id="tabs">
  <div class="tab">서울 <button aria-label="서울 닫기">×</button></div>
  <div class="tab">부산 <button aria-label="부산 닫기">×</button></div>
  <div class="tab">제주 <button aria-label="제주 닫기">×</button></div>
</div>`,
    css: `#tabs {
  display: flex;
  gap: 6px;
}
.tab {
  display: flex;
  align-items: center;
  padding-left: 14px;
  border-radius: 10px;
  background-color: #dbe1ff;
  color: #1d2230;
}
.tab button {
  width: 40px;
  height: 44px;
  border: 0;
  background: none;
  color: inherit;
  font-size: 18px;
}`,
    code: `const tabs = document.querySelector('#tabs');

tabs.addEventListener('auxclick', (event) => {
  console.log('auxclick', event.button);
  if (event.button !== 1) return;
  event.target.closest('.tab')?.remove();
});

// 휠을 눌러 화면을 끄는 기능이 켜지지 않게 막아요
tabs.addEventListener('mousedown', (event) => {
  if (event.button === 1) event.preventDefault();
});

tabs.addEventListener('click', (event) => {
  console.log('click', event.button);
  const close = event.target.closest('button');
  if (close) close.closest('.tab').remove();
});`,
    see: ['event-click', 'event-mouse-button', 'event-contextmenu', 'prevent-default', 'closest', 'html:a'],
    kw: '휠 클릭 감지 가운데 버튼 클릭 마우스 휠 버튼 눌렀을 때 새 탭 열기 막기 중간 버튼 우클릭 이벤트 탭 닫기',
    mdn: 'Web/API/Element/auxclick_event',
  },
  {
    id: 'event-unhandledrejection', name: 'unhandledrejection', ko: '놓친 거부 모아 보기', cat: 'event', lv: 3, kind: 'event', tok: ['unhandledrejection', 'rejectionhandled', 'PromiseRejectionEvent'],
    easy: 'catch 가 없는 프로미스가 거부되면 window 에서 일어나요. 뒤늦게 catch 를 달면 rejectionhandled 가 와서, 아직 안 다뤄진 것만 추릴 수 있어요.',
    pro: '거부된 그 자리에서 바로 오지 않고, 하던 일과 이어진 then 이 모두 끝난 뒤에 와요. 그 안에 catch 가 달리면 안 와요. 두 이벤트 모두 같은 promise 를 담고 있어서, Map 에 넣었다가 빼면 짝을 맞출 수 있어요. reason 은 거부할 때 넘긴 값이고 꼭 Error 는 아니에요. preventDefault() 를 부르면 콘솔에 저절로 찍히는 오류를 막아요. 파이어폭스는 154(2026년 8월)부터 막아요.',
    tips: [
      '여기는 마지막 그물이에요. 사람에게 알리거나 다시 해 보는 일은 await 하는 곳의 try...catch 에서 해요.',
      'reason 이 글자나 undefined 일 수도 있어요. reason?.message ?? String(reason) 처럼 읽어요.',
      'Promise.all 앞에서 여러 일을 먼저 시작해 두고 다른 것을 await 하면, 그사이 거부된 것이 놓친 것으로 잡혀요.',
    ],
    html: `<button id="drop">날씨 받기 실패시키기</button>
<button id="late">뒤늦게 catch 달기</button>
<p>아직 안 다뤄진 거부: <b id="count">0</b>개</p>
<p id="list"></p>`,
    css: 'button { min-height: 40px; }',
    code: `const missed = new Map();

function show() {
  document.querySelector('#count').textContent = missed.size;
  const words = [...missed.values()].map((reason) => reason.message);
  document.querySelector('#list').textContent = words.join(', ');
}

window.addEventListener('unhandledrejection', (event) => {
  event.preventDefault();
  missed.set(event.promise, event.reason);
  show();
});
window.addEventListener('rejectionhandled', (event) => {
  missed.delete(event.promise);
  show();
});

document.querySelector('#drop').addEventListener('click', () => {
  Promise.reject(new Error('제주 날씨를 못 받았어요'));
});
document.querySelector('#late').addEventListener('click', () => {
  const [first] = missed.keys();
  first?.catch((error) => console.log('이제 다뤘어요:', error.message));
});`,
    see: ['global-error', 'promise-states', 'try-catch', 'msg-uncaught-promise', 'promise-all', 'event-loop'],
    kw: '프로미스 에러 놓침 catch 안 함 uncaught in promise 전역 에러 처리 에러 수집 rejectionhandled 비동기 오류 모으기 reason',
    mdn: 'Web/API/Window/unhandledrejection_event',
  },
  {
    id: 'event-command', name: 'command', ko: '단추가 보낸 명령', cat: 'event', lv: 3, kind: 'event', since: 2025, tok: ['CommandEvent', 'commandForElement'],
    easy: 'HTML 의 단추에 commandfor 와 command 를 적으면, 단추를 누를 때 가리킨 요소에 이 이벤트가 와요. 단추마다 click 리스너를 걸지 않아도 돼요.',
    pro: "event.command 가 명령의 이름, event.source 가 누른 단추예요. 직접 지은 이름은 --bigger 처럼 줄표 둘로 시작해야 하고, 아니면 이벤트가 안 와요. show-modal 이나 close 처럼 정해진 명령은 이벤트가 온 다음에 브라우저가 그 일을 해요. 그때 preventDefault() 로 막을 수 있어요. 부모로 올라가지 않으니 가리킨 요소에 바로 걸어요.",
    tips: [
      '대화 상자나 popover 를 여닫기만 할 때는 HTML 만 적으면 돼요. 이 이벤트는 직접 지은 명령에 써요.',
      '옛 브라우저에서는 단추를 눌러도 조용해요. commandForElement 가 있는지 보고 없으면 click 을 걸어요.',
      '단추는 button 태그여야 해요. a 나 div 에 적은 commandfor 는 아무 일도 안 해요.',
    ],
    html: `<div id="card">제주 18도</div>
<button commandfor="card" command="--bigger">크게</button>
<button commandfor="card" command="--smaller">작게</button>
<button commandfor="card" command="--rain">비</button>
<p id="say">단추를 눌러 보세요.</p>`,
    css: `#card {
  display: grid;
  place-items: center;
  height: 110px;
  margin-bottom: 12px;
  border-radius: 12px;
  background-color: #ffe9a8;
  color: #1d2230;
  font-size: 20px;
}
#card.rain { background-color: #b3bce8; }
button { min-height: 40px; }`,
    code: `const card = document.querySelector('#card');
const say = document.querySelector('#say');
let size = 20;

card.addEventListener('command', (event) => {
  if (event.command === '--bigger') size += 6;
  if (event.command === '--smaller') size = Math.max(14, size - 6);
  if (event.command === '--rain') card.classList.toggle('rain');

  card.style.fontSize = \`\${size}px\`;
  say.textContent = \`\${event.source.textContent}: \${event.command}\`;
  console.log(event.command, event.source);
});

if (!('commandForElement' in HTMLButtonElement.prototype)) {
  say.textContent = '이 브라우저는 아직 command 를 지원하지 않아요.';
}`,
    see: ['html:attr-command', 'html:command-show-modal', 'event-interest', 'event-delegation', 'dataset', 'event-toggle'],
    kw: '버튼 명령 commandfor invoker commands 자바스크립트 없이 버튼 연결 커스텀 명령 선언형 버튼 새 기능 CommandEvent click 대신',
    mdn: 'Web/API/HTMLElement/command_event',
  },
  {
    id: 'event-interest', name: 'interest · loseinterest', ko: '관심을 보이고 거둘 때', cat: 'event', lv: 3, kind: 'event', tok: ['InterestEvent', 'interestForElement', 'loseinterest'],
    easy: 'interestfor 를 적은 링크나 단추에 마우스를 잠깐 올려 두면 가리킨 요소에 와요. 떠나면 loseinterest 가 와요. 누르기 전에 미리 보여 줄 때 써요.',
    pro: '마우스뿐 아니라 키보드로 초점을 옮겨도 일어나요. 스치기만 한 것은 치지 않게 조금 기다렸다 오고, 기다리는 시간은 CSS 의 interest-delay 로 정해요. 가리킨 요소가 popover 면 저절로 열리고 닫혀요. event.source 가 관심을 받은 링크예요. preventDefault() 로 막을 수 있고, 부모로 올라가지는 않아요.',
    tips: [
      '크롬과 엣지에만 있고, 사파리와 파이어폭스는 아직이에요(2026년 12월). 없는 브라우저에서도 링크를 누르면 같은 내용을 볼 수 있게 해요.',
      '여기에만 있는 내용은 만들지 않아요. 휴대폰에서는 알아채기 어려워요.',
      '미리 받을 자료가 있으면 interest 에서 받기 시작해요. 열린 뒤에 받는 것보다 빨리 보여요.',
    ],
    html: `<p>
  <a href="#jeju" interestfor="tip" data-sky="비, 14도">제주</a>
  <a href="#busan" interestfor="tip" data-sky="맑음, 11도">부산</a>
</p>
<div id="tip" popover="hint"></div>
<p id="say">도시에 마우스를 올려 두거나 Tab 으로 옮겨 보세요.</p>`,
    css: `a {
  display: inline-block;
  padding: 12px 20px;
}
#tip {
  padding: 16px;
  border: 0;
  border-radius: 12px;
  background-color: #ffd65a;
  color: #1d2230;
}`,
    code: `const tip = document.querySelector('#tip');
const say = document.querySelector('#say');

tip.addEventListener('interest', (event) => {
  const city = event.source;
  tip.textContent = \`\${city.textContent}: \${city.dataset.sky}\`;
  say.textContent = \`\${city.textContent}에 관심이 있어요.\`;
  console.log('interest', city.textContent);
});

tip.addEventListener('loseinterest', (event) => {
  say.textContent = '다른 곳으로 갔어요.';
  console.log('loseinterest', event.source.textContent);
});

if (!('interestForElement' in HTMLAnchorElement.prototype)) {
  say.textContent = '이 브라우저는 아직 interest 를 지원하지 않아요.';
}`,
    see: ['html:attr-interestfor', 'event-command', 'event-mouseenter', 'popover-api', 'make-tooltip', 'html:popover-hint'],
    kw: '마우스 올리면 미리보기 호버 카드 툴팁 띄우기 interestfor 링크 미리보기 hover 이벤트 새 기능 관심 이벤트 InterestEvent',
    mdn: 'Web/API/HTMLElement/interest_event',
  },
  {
    id: 'event-snap-change', name: 'scrollsnapchange · scrollsnapchanging', ko: '딱 맞은 칸이 바뀔 때', cat: 'event', lv: 3, kind: 'event', tok: ['scrollsnapchange', 'scrollsnapchanging', 'snapTargetInline', 'snapTargetBlock'],
    easy: 'CSS 스크롤 스냅으로 한 장씩 넘기는 상자에서, 자리에 딱 맞은 칸이 바뀌면 일어나요. 지금 몇째 사진인지 점으로 보여 줄 때 써요.',
    pro: 'scrollsnapchange 는 넘기기가 끝나고 칸이 바뀌었을 때 한 번 와요. scrollsnapchanging 은 미는 도중에, 지금 놓으면 맞을 칸이 바뀔 때마다 와요. 맞은 칸은 가로로 넘기는 상자면 event.snapTargetInline, 세로면 snapTargetBlock 에 있어요. 같은 칸으로 되돌아오면 안 와요. 상자에 바로 걸어요. 부모로 올라가지 않아요.',
    tips: [
      '크롬과 엣지에만 있고, 사파리와 파이어폭스는 아직이에요(2026년 12월). 어디서나 되게 하려면 IntersectionObserver 로 가장 많이 보이는 칸을 찾아요.',
      '처음 자리를 잡을 때도 한 번 올 수 있는데 늘 오지는 않아요. 첫 칸의 표시는 HTML 이나 코드로 미리 해 둬요.',
      '무거운 일은 scrollsnapchange 에서 해요. 도중에 오는 쪽은 색 바꾸기처럼 가벼운 일만 해요.',
    ],
    html: `<div id="strip" tabindex="0" role="region" aria-label="여행 사진">
  <div>서울</div>
  <div>부산</div>
  <div>제주</div>
</div>
<p id="say">옆으로 넘겨 보세요. 지금은 서울이에요.</p>`,
    css: `#strip {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  border-radius: 12px;
}
#strip div {
  flex: none;
  width: 100%;
  background-color: #dbe1ff;
  color: #1d2230;
  font-size: 24px;
  line-height: 130px;
  text-align: center;
  scroll-snap-align: start;
}
#strip .on { background-color: #ffd65a; }`,
    code: `const strip = document.querySelector('#strip');
const say = document.querySelector('#say');

strip.addEventListener('scrollsnapchanging', (event) => {
  const next = event.snapTargetInline;
  for (const card of strip.children) {
    card.classList.toggle('on', card === next);
  }
  console.log('놓으면', next.textContent);
});

strip.addEventListener('scrollsnapchange', (event) => {
  const now = event.snapTargetInline.textContent;
  say.textContent = \`지금 보는 곳: \${now}\`;
  console.log('맞았어요', now);
});

if (!('onscrollsnapchange' in window)) {
  say.textContent = '이 브라우저는 아직 스냅 이벤트를 지원하지 않아요.';
}`,
    see: ['css:scroll-snap-type', 'css:scroll-snap-align', 'event-scrollend', 'make-carousel', 'intersection-observer', 'scroll-by'],
    kw: '캐러셀 현재 슬라이드 몇 번째인지 스냅 이벤트 슬라이드 바뀔 때 스크롤 스냅 감지 페이지 점 표시 snap change 넘기기 끝',
    mdn: 'Web/API/Element/scrollsnapchange_event',
  },
  {
    id: 'event-fullscreenchange', name: 'fullscreenchange', ko: '전체 화면이 바뀔 때', cat: 'event', lv: 3, kind: 'event', since: 2023, tok: ['fullscreenchange', 'fullscreenerror', 'fullscreenElement'],
    easy: '전체 화면으로 들어갈 때와 나올 때 모두 일어나요. Esc 로 나온 것도 알 수 있어서, 화면에 보이는 단추와 안내를 진짜 상태에 맞춰요.',
    pro: '전체 화면이 된 요소에서 일어나 document 까지 올라가요. 이벤트에는 들어갔는지 나왔는지가 적혀 있지 않아요. document.fullscreenElement 가 있으면 들어간 것, null 이면 나온 것이에요. 이벤트가 올 때는 이미 바뀐 뒤라 새 크기를 바로 잴 수 있어요. 막혀서 못 들어가면 fullscreenerror 가 와요.',
    tips: [
      '단추를 누를 때 상태를 바꿔 적지 않아요. Esc 로 나오면 어긋나요. 이 이벤트에서만 바꿔요.',
      '모양만 바꿀 때는 이벤트 없이 CSS 의 :fullscreen 으로 충분해요.',
      '아이폰에는 요소를 전체 화면으로 만드는 기능이 없어서 이 이벤트도 안 와요. 아이패드에서는 돼요.',
    ],
    html: `<div id="show">
  <p id="word">발표를 시작해요</p>
  <button id="start">전체 화면으로 발표</button>
</div>
<p id="say">시작한 다음 Esc 로 나와 보세요.</p>`,
    css: `#show {
  display: grid;
  place-content: center;
  gap: 12px;
  min-height: 150px;
  border-radius: 12px;
  background-color: #dbe1ff;
  color: #1d2230;
  text-align: center;
}
button { min-height: 40px; }`,
    code: `const show = document.querySelector('#show');
const word = document.querySelector('#word');
const start = document.querySelector('#start');
const say = document.querySelector('#say');
let began = 0;

show.addEventListener('fullscreenchange', (event) => {
  const on = document.fullscreenElement === show;
  start.hidden = on;
  word.textContent = on ? 'Esc 를 누르면 끝나요' : '발표를 시작해요';
  console.log(on, show.clientWidth, show.clientHeight);

  if (on) began = event.timeStamp;
  else {
    const seconds = Math.round((event.timeStamp - began) / 1000);
    say.textContent = \`\${seconds}초 동안 발표했어요.\`;
  }
});

start.addEventListener('click', async () => {
  try {
    await show.requestFullscreen();
  } catch {
    say.textContent = '여기서는 전체 화면을 열 수 없어요.';
  }
});`,
    see: ['fullscreen', 'css:fullscreen', 'event-resize', 'event-timestamp', 'css:backdrop', 'wake-lock'],
    kw: '전체화면 나갈 때 감지 esc 눌러서 나왔을 때 풀스크린 종료 이벤트 전체 화면 여부 확인 fullscreenElement 발표 모드 fullscreenerror',
    mdn: 'Web/API/Element/fullscreenchange_event',
  },
  {
    id: 'event-time-update', name: 'timeupdate · loadedmetadata', ko: '재생 시간이 흐를 때', cat: 'event', lv: 2, kind: 'event', tok: ['timeupdate', 'loadedmetadata', 'durationchange'],
    easy: '영상이나 소리가 재생되는 동안 timeupdate 가 1초에 몇 번씩 와요. 전체 길이는 loadedmetadata 가 온 뒤에 알 수 있어요. 재생 막대를 직접 만들 때 써요.',
    pro: '지금 자리는 currentTime, 전체 길이는 duration 이고 둘 다 초예요. 길이를 알기 전의 duration 은 NaN 이에요. timeupdate 는 보통 250밀리초쯤마다 오고, 자리를 옮기거나 멈출 때도 와요. 화면을 그릴 때마다 오는 것이 아니라서 막대가 뚝뚝 끊겨 보일 수 있어요. 매끈해야 하면 재생하는 동안 requestAnimationFrame 에서 currentTime 을 읽어요.',
    tips: [
      '스크립트가 늦으면 loadedmetadata 가 이미 지나갔을 수 있어요. readyState 가 1 이상이면 바로 읽어요.',
      '몇 초에 꼭 맞춰 무엇을 띄울 때는 이것 말고 자막 트랙의 cuechange 를 써요. 자막이 나오는 구간 안으로 건너뛰어도 와요. 구간을 통째로 건너뛰면 안 와요.',
      '생방송이면 duration 이 Infinity 예요. 나누기 전에 Number.isFinite() 로 봐요.',
    ],
    html: `<video id="sea" src="jeju.mp4" width="280" muted playsinline
  aria-label="제주 바다"></video>
<p>
  <button id="play">재생</button>
  <input id="bar" type="range" min="0" value="0" step="0.1"
    aria-label="재생 자리">
  <span id="time"></span>
</p>`,
    css: `button { min-height: 40px; }
#sea {
  display: block;
  border-radius: 12px;
}`,
    code: `const sea = document.querySelector('#sea');
const bar = document.querySelector('#bar');
const time = document.querySelector('#time');

function show() {
  bar.value = sea.currentTime;
  time.textContent = \`\${sea.currentTime.toFixed(1)} / \${sea.duration}초\`;
  console.log(sea.currentTime);
}

function ready() {
  bar.max = sea.duration;
  show();
  console.log('길이', sea.duration);
}

if (sea.readyState >= 1) ready();
else sea.addEventListener('loadedmetadata', ready);

sea.addEventListener('timeupdate', show);
bar.addEventListener('input', () => {
  sea.currentTime = bar.valueAsNumber;
});
document.querySelector('#play').addEventListener('click', () => {
  if (sea.paused) sea.play();
  else sea.pause();
});`,
    see: ['event-media', 'media-element', 'media-time-ranges', 'event-cue-change', 'request-animation-frame', 'html:video'],
    kw: '영상 재생 시간 표시 진행 바 만들기 현재 시간 전체 길이 duration NaN currentTime 동영상 플레이어 직접 만들기 재생 위치 감지',
    mdn: 'Web/API/HTMLMediaElement/timeupdate_event',
  },
  {
    id: 'event-cue-change', name: 'cuechange', ko: '자막이 바뀔 때', cat: 'event', lv: 3, kind: 'event', tok: ['cuechange', 'activeCues'],
    easy: '영상에 단 자막이 다음 것으로 넘어갈 때 일어나요. 자막을 영상 밖에 크게 보여 주거나, 대본에서 지금 읽는 줄을 칠할 때 써요.',
    pro: "track 요소에 걸면 돼요. 지금 나오는 자막은 track.track.activeCues 에 있어요. 자막이 끝나 아무것도 없을 때도 와서, 그때는 목록이 비어 있어요. 겹친 자막이면 여러 개가 들어 있어요. mode 가 'hidden' 이면 화면에는 안 그리고 이벤트는 와요. 'disabled' 면 파일도 안 받고 이벤트도 안 와요.",
    tips: [
      "내가 직접 그릴 거면 mode 를 'hidden' 으로 둬요. 'showing' 이면 영상 위에도 나와 두 번 보여요.",
      '자막 파일은 다 받은 뒤에야 cues 가 채워져요. 모든 줄이 필요하면 track 의 load 이벤트를 기다려요.',
      '자막에는 kind="metadata" 로 JSON 도 담을 수 있어요. 그 시간에 지도를 옮기는 것처럼 시간에 맞춘 일을 시켜요.',
    ],
    html: `<video id="sea" src="jeju.mp4" width="280" controls muted playsinline
  crossorigin aria-label="제주 바다">
  <track kind="subtitles" srclang="ko" label="한국어" src="jeju-ko.vtt">
</video>
<ol id="lines"></ol>`,
    css: `#lines { padding-left: 24px; }
#lines li { padding: 6px 8px; }
#lines .now {
  border-radius: 8px;
  background-color: #ffd65a;
  color: #1d2230;
}`,
    code: `const lines = document.querySelector('#lines');
const track = document.querySelector('track');
const subtitle = track.track;

track.addEventListener('load', () => {
  for (const cue of subtitle.cues) {
    const line = document.createElement('li');
    line.textContent = cue.text;
    lines.append(line);
  }
});

track.addEventListener('cuechange', () => {
  const now = [...subtitle.activeCues];
  [...subtitle.cues].forEach((cue, i) => {
    lines.children[i].classList.toggle('now', now.includes(cue));
  });
  console.log(now.map((cue) => cue.text));
});

// 이제부터 자막을 받아요. 영상 위에는 그리지 않아요
subtitle.mode = 'hidden';`,
    see: ['html:track', 'event-time-update', 'event-media', 'media-element', 'html:video', 'css:cue'],
    kw: '자막 바뀔 때 현재 자막 가져오기 대본 하이라이트 자막 밖에 표시 vtt 읽기 activeCues 텍스트 트랙 가사 싱크 노래 가사',
    mdn: 'Web/API/HTMLTrackElement/cuechange_event',
  },
  {
    id: 'event-handler-property', name: 'el.onclick = …', ko: 'on 칸에 넣는 함수', cat: 'event', lv: 2, kind: 'prop', tok: ['onclick'],
    easy: 'click 이나 input 같은 이벤트는 요소에 on 으로 시작하는 칸이 하나씩 있어요. 함수를 넣으면 걸리고 null 을 넣으면 풀려요. 지금 무엇이 걸렸는지 읽을 수도 있어요.',
    pro: "칸이 하나라 새로 넣으면 앞의 것은 사라져요. addEventListener 로 건 것과는 따로 불려요. 함수가 아닌 글을 넣으면 null 이 돼요. false 를 돌려주면 preventDefault() 를 부른 것과 같아요. 부르는 차례는 처음 넣은 때를 따라가서, 나중에 다른 함수로 바꿔도 자리는 그대로예요. window.onerror 는 이벤트 대신 메시지와 줄 번호를 따로 받아요.",
    tips: [
      'el.onclick = save() 는 지금 바로 부른 결과를 넣어요. 괄호를 빼고 save 를 넣어요.',
      '이름은 모두 작은 글자예요. onClick 에 넣으면 오류 없이 아무 일도 안 일어나요.',
      '내가 만든 그림이나 요청처럼 다른 코드가 건드리지 않는 것에는 img.onload = 가 짧고 좋아요.',
    ],
    ret: '넣어 둔 함수. 안 걸려 있으면 null',
    html: `<button id="go">출발</button>
<button id="other">다른 함수 넣기</button>
<button id="off">null 넣기</button>
<p id="say">출발을 눌러 보세요.</p>`,
    css: `button { min-height: 40px; }
#go {
  background-color: #ffd65a;
  color: #1d2230;
}`,
    code: `const go = document.querySelector('#go');
const say = document.querySelector('#say');

function bus() {
  say.textContent = '버스로 가요.';
}

function train() {
  say.textContent = '기차로 가요.';
}

console.log(go.onclick);
go.onclick = bus;
go.addEventListener('click', () => console.log('이것은 늘 불려요'));

document.querySelector('#other').onclick = () => {
  go.onclick = train;
  say.textContent = \`이제 \${go.onclick.name} 이 걸려 있어요.\`;
};
document.querySelector('#off').onclick = () => {
  go.onclick = null;
  say.textContent = '풀었어요. 눌러도 글이 안 바뀌어요.';
};`,
    see: ['vs-onclick-listener', 'add-event-listener', 'remove-event-listener', 'prevent-default', 'global-error', 'event-handle-object'],
    kw: 'onclick 함수 넣기 온클릭 이벤트 제거 onclick null 이벤트 덮어쓰기 하나만실행 onload onchange',
    mdn: 'Web/API/Element/click_event',
  },
  {
    id: 'event-handle-object', name: 'addEventListener(이름, 객체)', ko: '함수 대신 객체 걸기', cat: 'event', lv: 3, kind: 'method', tok: ['handleEvent'],
    easy: '리스너 자리에 함수 대신 handleEvent 메서드가 든 객체를 넘겨요. 여러 이벤트와 그 상태를 객체 하나에 모을 수 있어요.',
    pro: '이벤트가 오면 브라우저가 객체의 handleEvent(event) 를 불러요. 그 안의 this 는 요소가 아니라 그 객체예요. 그래서 bind 나 화살표 함수가 필요 없어요. 불릴 때마다 handleEvent 를 새로 찾아서, 나중에 메서드를 바꾸면 바뀐 것이 불려요. 같은 객체를 두 번 걸어도 한 번만 걸려요. 풀 때도 같은 객체를 removeEventListener 에 넘기면 돼요.',
    tips: [
      '철자는 handleEvent 하나뿐이에요. 다르게 적으면 크롬은 아무 말 없이 지나가고, 사파리와 파이어폭스는 콘솔에 오류를 찍어요.',
      '누른 요소는 this 가 아니라 event.currentTarget 으로 읽어요.',
      '리스너가 하나뿐이면 함수가 더 읽기 쉬워요. 상태가 있고 이벤트가 셋 넷일 때 어울려요.',
    ],
    sig: 'el.addEventListener(name, object)', params: [['name', '이벤트 이름'], ['object', 'handleEvent 메서드가 든 객체']], ret: '없음. 이벤트가 오면 object.handleEvent(event) 를 불러요',
    html: `<div id="pad">누르고, 끌고, 떼 보세요</div>
<button id="stop">그만 듣기</button>
<p id="say"></p>`,
    css: `#pad {
  display: grid;
  place-items: center;
  height: 120px;
  margin-bottom: 12px;
  border-radius: 12px;
  background-color: #dbe1ff;
  color: #1d2230;
  touch-action: none;
  user-select: none;
}
button { min-height: 40px; }`,
    code: `const pad = document.querySelector('#pad');
const say = document.querySelector('#say');
const types = ['pointerdown', 'pointermove', 'pointerup'];

const finger = {
  moves: 0,
  handleEvent(event) {
    if (event.type === 'pointerdown') this.moves = 0;
    if (event.type === 'pointermove' && event.buttons) this.moves += 1;
    if (event.type === 'pointerup') console.log(this.moves);
    say.textContent = \`\${event.type}, 끈 횟수 \${this.moves}\`;
  },
};

for (const type of types) {
  pad.addEventListener(type, finger);
}

document.querySelector('#stop').addEventListener('click', () => {
  for (const type of types) {
    pad.removeEventListener(type, finger);
  }
  say.textContent = '이제 듣지 않아요.';
});`,
    see: ['add-event-listener', 'remove-event-listener', 'this', 'why-this-lost', 'class', 'event-handler-property'],
    kw: '이벤트 리스너 객체 handleEvent 클래스에서 이벤트 처리 this 잃어버림 bind 없이 여러 이벤트 한 함수 리스너 묶기 상태 저장',
    mdn: 'Web/API/EventTarget/addEventListener',
  },
] satisfies JsEntry[]

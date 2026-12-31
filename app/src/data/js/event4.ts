// 이벤트 더: 키의 이름과 자리, 함께 누른 키, 꾹 누르기, 스크롤을 가볍게
// key · code · repeat 는 변수나 메서드 이름으로도 흔해서, 편집기 도움말이 잘못 뜨지 않게 tok 를 비워 뒀어요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'key-names', name: 'event.key', ko: '누른 키의 이름', cat: 'event', lv: 2, kind: 'prop', tok: [],
    easy: "keydown 에서 어떤 키를 눌렀는지 글로 알려 줘요. 글자 키는 'a' 나 '7' 처럼 그 글자가, 나머지는 'Enter', 'ArrowUp' 처럼 정해진 이름이 와요.",
    pro: "자주 쓰는 이름은 Enter, Escape, Tab, Backspace, Delete, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End, PageUp, PageDown, F1, Shift, Control, Alt, Meta 예요. 스페이스는 이름이 없고 빈칸 하나 ' ' 로 와요. 글자는 지금 쳐지는 글자라서 Shift 를 함께 누르면 'A' 예요. 한글을 조합하는 중에는 운영체제와 브라우저에 따라 'ㄱ' 같은 낱자나 'Process' 가 오고, 이때 keyCode 는 229 예요. 번호로 견주는 keyCode 는 이 밖에는 쓰지 않아요.",
    tips: [
      "스페이스를 'Space' 로 견주면 안 맞아요. 그것은 event.code 의 이름이고 event.key 는 ' ' 예요.",
      "글자는 event.key?.toLowerCase() 로 견줘요. Caps Lock 이 켜지면 'K' 로 오고, 크롬에서 자동 완성을 고르면 key 가 없는 keydown 도 와요.",
      "안드로이드의 화면 자판은 'Unidentified' 로 올 때가 많아요. 무엇을 적었는지는 input 이벤트로 알아봐요.",
    ],
    ret: "'Enter', 'ArrowUp', 'a' 같은 문자열",
    html: `<input id="box" aria-label="키를 눌러 볼 칸"
  placeholder="이 칸에서 키를 눌러 보세요">
<p id="say">누른 키의 이름이 여기에 나와요.</p>
<div id="keys">
  <kbd>Escape</kbd> <kbd>Tab</kbd> <kbd>Backspace</kbd> <kbd>Enter</kbd>
  <kbd>Shift</kbd> <kbd>Control</kbd> <kbd>Alt</kbd> <kbd>Meta</kbd>
  <kbd>ArrowLeft</kbd> <kbd>ArrowUp</kbd> <kbd>ArrowDown</kbd>
  <kbd>ArrowRight</kbd>
</div>`,
    css: `#box {
  box-sizing: border-box;
  width: 100%;
  max-width: 340px;
  padding: 8px 10px;
}
#keys {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
kbd {
  padding: 6px 10px;
  border: 1px solid #b3bce8;
  border-bottom-width: 4px;
  border-radius: 8px;
}
kbd.on {
  border-color: #c98a00;
  background-color: #ffd65a;
  color: #1d2230;
}`,
    code: `const box = document.querySelector('#box');
const say = document.querySelector('#say');
const caps = document.querySelectorAll('kbd');

box.addEventListener('keydown', (event) => {
  const name = event.key;
  say.textContent = \`event.key 는 '\${name}' 예요.\`;
  for (const cap of caps) {
    cap.classList.toggle('on', cap.textContent === name);
  }

  // 조합 중인 글자는 key 만으로 알 수 없어서 keyCode 를 함께 봐요
  if (event.keyCode === 229) {
    say.textContent += ' 한글을 조합하는 중이에요.';
  }
  console.log([name]);
});`,
    see: ['event-keydown', 'key-code-vs-key', 'key-modifiers', 'event-composition', 'event-input', 'html:kbd'],
    kw: '키 이름 목록 엔터 esc 방향키 화살표 스페이스바 keyCode 13 27 32 37 which 키값 어떤 키 눌렀는지 Process',
    mdn: 'Web/API/KeyboardEvent/key',
  },
  {
    id: 'key-code-vs-key', name: 'event.code', ko: '자판 위의 자리', cat: 'event', lv: 3, kind: 'prop', tok: [],
    easy: "쳐진 글자가 아니라 키가 놓인 자리를 알려 줘요. 한글 상태이거나 Shift 를 함께 눌러도 R 자리의 키는 늘 'KeyR' 로 와요.",
    pro: "글자는 KeyA, 윗줄 숫자는 Digit1, 오른쪽 숫자판은 Numpad1, 스페이스는 Space 예요. 왼쪽과 오른쪽이 있는 키는 ShiftLeft 와 ShiftRight 로 나뉘어요. 한글을 조합하는 중에 key 가 'ㄱ' 이나 'Process' 로 와도 code 는 그대로예요. 이름은 미국 자판의 자리를 따라 지었어요. 프랑스 자판에서 A 라고 적힌 키는 그 자리가 Q 라서 KeyQ 로 와요. 그래서 자리가 중요한 놀이 조작은 code 로, 적힌 글자가 중요한 일은 key 로 봐요.",
    tips: [
      "숫자 1 을 받으려면 key 가 '1' 인지 봐요. code 로는 Digit1 과 Numpad1 을 둘 다 적어야 해요.",
      "code 로 받으면서 'W 를 누르세요'라고 안내하면 프랑스 자판에서는 어긋나요. 그 자리에 Z 가 적혀 있어요. 화살표 키도 함께 받아요.",
      '휴대폰의 화면 자판으로 치면 비어 있을 때가 많아요. 자리로 조작하는 놀이에는 화면에 누를 단추도 둬요.',
    ],
    ret: "'KeyR', 'Digit1', 'Space' 같은 문자열",
    html: `<p>지도를 누르고 W A S D 로 버스를 옮겨 보세요. 한글 상태여도 돼요.</p>
<div id="board" role="application" tabindex="0" aria-label="지도">
  <div id="bus">버스</div>
</div>
<p id="say">아직 누른 키가 없어요.</p>`,
    css: `#board {
  position: relative;
  width: 280px;
  height: 160px;
  border-radius: 8px;
  background-color: #e6ebff;
  background-image:
    linear-gradient(#b3bce8 1px, transparent 1px),
    linear-gradient(90deg, #b3bce8 1px, transparent 1px);
  background-size: 40px 40px;
}
#bus {
  width: 40px;
  border-radius: 8px;
  background-color: #3451c6;
  color: white;
  line-height: 40px;
  text-align: center;
  translate: 120px 40px;
  transition: translate 0.15s;
}`,
    code: `const step = { KeyW: [0, -1], KeyA: [-1, 0], KeyS: [0, 1], KeyD: [1, 0] };
const board = document.querySelector('#board');
const bus = document.querySelector('#bus');
const say = document.querySelector('#say');
let x = 3;
let y = 1;

board.addEventListener('keydown', (event) => {
  say.textContent = \`key: \${event.key}, code: \${event.code}\`;
  console.log(event.key, event.code);

  const move = step[event.code];
  if (!move) return;
  x = Math.min(Math.max(x + move[0], 0), 6);
  y = Math.min(Math.max(y + move[1], 0), 3);
  bus.style.translate = \`\${x * 40}px \${y * 40}px\`;
});`,
    see: ['key-names', 'event-keydown', 'key-modifiers', 'event-composition', 'make-shortcut', 'gamepad', 'event-key-location'],
    kw: '한영 한글 자판 게임 조작 wasd 키 위치 물리 키 KeyA Digit1 Numpad 자판 배열 한글일 때 단축키 안 돼요 key 와 code 차이',
    mdn: 'Web/API/KeyboardEvent/code',
  },
  {
    id: 'key-modifiers', name: 'ctrlKey · metaKey · shiftKey · altKey', ko: '함께 누른 키', cat: 'event', lv: 2, kind: 'prop',
    easy: 'Ctrl 이나 Shift 를 누른 채로 다른 키를 눌렀는지 참 · 거짓으로 알려 줘요. 맥의 ⌘ 는 metaKey 예요. 단축키를 만들 때 봐요.',
    pro: '맥은 ⌘, 다른 컴퓨터는 Ctrl 을 쓰니 단축키는 ctrlKey || metaKey 로 함께 봐요. 맥의 Option 은 altKey, 윈도우 키는 metaKey 예요. 브라우저가 이미 쓰는 짝이면 preventDefault() 를 불러야 내가 만든 일만 일어나요. 새 탭(Ctrl + T)과 탭 닫기(Ctrl + W)는 브라우저가 내주지 않아서 못 막아요. Shift 나 Ctrl 만 눌러도 keydown 이 와요. 이때 key 는 글자가 아니라 Shift 나 Control 이에요. click 같은 마우스 이벤트에도 있어서, Shift 를 누른 채 고르면 여러 개를 한 번에 고르게 만들 수 있어요.',
    tips: [
      '쓰지 않는 키가 같이 눌렸는지도 봐요. Ctrl + K 만 받으려는데 altKey 와 shiftKey 를 안 보면 Ctrl + Shift + K 에도 걸려요.',
      "맥에서 Option 을 누르고 치면 key 가 '˚' 같은 다른 글자로 와요. altKey 와 함께 볼 때는 event.code 로 견줘요.",
      '누를 것이 많은 화면이면 어떤 단축키가 있는지 보여 주는 표를 둬요. 글자 키 하나만 쓰는 단축키는 끌 수 있게 해요.',
    ],
    ret: '누르고 있으면 true, 아니면 false',
    html: `<p>이 안을 한 번 누르고, Shift 나 Ctrl 을 꾹 눌러 보세요.</p>
<p>
  <kbd>ctrlKey</kbd>
  <kbd>metaKey</kbd>
  <kbd>shiftKey</kbd>
  <kbd>altKey</kbd>
</p>
<input id="city" aria-label="도시 찾기"
  placeholder="도시 찾기 (Ctrl + K, 맥은 ⌘ + K)">`,
    css: `kbd {
  display: inline-block;
  padding: 6px 10px;
  border: 1px solid #b3bce8;
  border-bottom-width: 4px;
  border-radius: 8px;
}
kbd.on {
  border-color: #c98a00;
  background-color: #ffd65a;
  color: #1d2230;
}
#city {
  box-sizing: border-box;
  width: 100%;
  max-width: 340px;
  padding: 8px 10px;
}`,
    code: `const caps = document.querySelectorAll('kbd');
const city = document.querySelector('#city');

function light(event) {
  for (const cap of caps) {
    cap.classList.toggle('on', event[cap.textContent]);
  }
}

addEventListener('keyup', light);
addEventListener('keydown', (event) => {
  light(event);

  const held = event.ctrlKey || event.metaKey;
  const extra = event.shiftKey || event.altKey;
  // 한글 상태면 key 가 'ㅏ' 로 오기도 해서 키의 자리로 견줘요
  if (!held || extra || event.code !== 'KeyK') return;
  event.preventDefault();
  city.focus();
  console.log('도시 찾기 칸으로 갔어요');
});`,
    see: ['event-keydown', 'key-names', 'key-code-vs-key', 'make-shortcut', 'prevent-default', 'html:aria-keyshortcuts'],
    kw: '단축키 컨트롤 시프트 알트 커맨드 command 윈도우키 옵션 조합키 보조키 cmd ctrl+k 동시에 누르기 shift 클릭 여러 개 고르기',
    mdn: 'Web/API/KeyboardEvent/metaKey',
  },
  {
    id: 'key-hold', name: 'event.repeat', ko: '꾹 누르고 있는지 알기', cat: 'event', lv: 3, kind: 'prop', tok: [],
    easy: '키를 꾹 누르면 keydown 이 계속 와요. repeat 은 처음 누른 것이면 false, 누르고 있어서 또 온 것이면 true 예요. 한 번만 할 일이면 true 일 때 넘겨요.',
    pro: '되풀이가 시작되기까지의 시간과 빠르기는 컴퓨터의 자판 설정을 따라요. 그래서 놀이에서 움직이는 빠르기를 keydown 이 오는 횟수에 맡기면 사람마다 달라져요. keydown 에서 누른 키를 Set 에 넣고 keyup 에서 빼 두면, requestAnimationFrame 에서 지금 눌린 것을 보고 일정하게 움직일 수 있어요. 여러 키를 함께 눌러도 되풀이되는 것은 마지막에 누른 하나뿐이라, 대각선으로 움직이는 데에도 이 방법을 써요.',
    tips: [
      '누른 채로 다른 창으로 가면 keyup 이 오지 않아요. window 의 blur 에서 담아 둔 키를 모두 비워요.',
      '화살표로 목록을 훑거나 글자를 지울 때는 되풀이가 있어야 편해요. 이런 키까지 막지 않아요.',
      '맥에서는 ⌘ 를 누른 채 다른 키를 떼면 keyup 이 안 올 때가 있어요. Meta 의 keyup 에서도 함께 비워요.',
    ],
    ret: '누르고 있어서 또 온 것이면 true',
    html: `<p>이 안을 한 번 누르고, 스페이스를 꾹 눌러 보세요.</p>
<div class="row">
  <div><div class="umbrella" id="all"></div>올 때마다 펴고 접기</div>
  <div><div class="umbrella" id="once"></div>repeat 는 넘기기</div>
</div>
<p>떼기 전까지 온 keydown: <b id="count">0</b>번</p>`,
    css: `.row {
  display: flex;
  gap: 24px;
}
.row > div {
  width: 140px;
  text-align: center;
}
.umbrella {
  width: 14px;
  height: 56px;
  margin: 0 auto 8px;
  border-radius: 7px;
  background-color: #3451c6;
}
.umbrella.open {
  width: 112px;
  border-radius: 56px 56px 0 0;
}`,
    code: `const all = document.querySelector('#all');
const once = document.querySelector('#once');
const count = document.querySelector('#count');
let times = 0;

addEventListener('keydown', (event) => {
  if (event.key !== ' ') return;
  // 스페이스를 눌러도 화면이 아래로 내려가지 않게 해요
  event.preventDefault();

  times = event.repeat ? times + 1 : 1;
  count.textContent = times;
  all.classList.toggle('open');
  if (!event.repeat) once.classList.toggle('open');
});

addEventListener('keyup', (event) => {
  if (event.key === ' ') console.log(\`뗐어요. keydown \${times}번\`);
});`,
    see: ['event-keydown', 'key-names', 'request-animation-frame', 'set', 'event-pointer', 'gamepad', 'make-pong'],
    kw: '꾹 누르기 길게 누르기 키 반복 연속 입력 여러 번 실행돼요 한 번만 실행 키 누르고 있는 동안 동시 입력 대각선 이동',
    mdn: 'Web/API/KeyboardEvent/repeat',
  },
  {
    id: 'event-animation-frame-scroll', name: '스크롤을 가볍게', ko: '장면마다 한 번만 고치기', cat: 'event', lv: 3, kind: 'idea', tok: [],
    easy: '스크롤하는 동안 화면이 버벅이지 않게 하는 방법이에요. 이벤트에서는 할 일이 생겼다고만 적어 두고, 화면을 그릴 때 한 번만 고쳐요.',
    pro: 'scroll 은 화면을 그리기 바로 앞에 장면마다 한 번 와요. 그래서 버벅이는 까닭은 횟수보다 리스너가 하는 일이에요. wheel, touchmove, resize 까지 함께 들으면 한 장면에 여러 번 불리니, requestAnimationFrame 을 한 번만 걸어 하나로 모아요. passive: true 는 리스너가 스크롤을 막지 않겠다는 약속이라, 브라우저가 기다리지 않고 바로 움직여요. 막을 수 있는 wheel, touchstart, touchmove 에만 뜻이 있고, scroll 은 원래 막을 수 없어서 붙여도 그대로예요.',
    tips: [
      '자리를 재는 줄(scrollTop, offsetTop)을 위에 모으고, 모양을 바꾸는 줄은 아래에 둬요. 번갈아 적으면 그때마다 자리를 다시 셈해요.',
      '화면에 들어왔는지는 IntersectionObserver 로, 스크롤을 따라가는 움직임은 CSS 의 animation-timeline 으로 돼요. JS 가 할 일이 없어져요.',
      '지금 자리를 담아 두는 일처럼 멈춘 뒤 한 번이면 되는 것은 scrollend 에 걸어요.',
    ],
    html: `<div id="road"><div id="bus">버스</div></div>
<div id="box">
  <p>서울에서 떠나요. 아래로 굴려 보세요.</p>
  <p>대전을 지나요.</p>
  <p>대구를 지나요.</p>
  <p>경주를 지나요.</p>
  <p>부산에 닿았어요.</p>
</div>
<p id="say">이벤트 0번, 고친 것 0번</p>`,
    css: `#road {
  position: relative;
  height: 34px;
  margin-bottom: 10px;
  border-bottom: 4px dashed #b3bce8;
}
#bus {
  position: absolute;
  left: 0;
  width: 48px;
  border-radius: 8px;
  background-color: #3451c6;
  color: white;
  line-height: 30px;
  text-align: center;
}
#box {
  height: 120px;
  overflow: auto;
  border: 2px solid #b3bce8;
  border-radius: 8px;
}
#box p {
  margin: 0;
  padding: 44px 12px;
}`,
    code: `let id = 0;
function ask() {
  id ||= requestAnimationFrame(draw);
  events += 1;
}

const box = document.querySelector('#box');
const bus = document.querySelector('#bus');
const say = document.querySelector('#say');
let events = 0;
let draws = 0;

function draw() {
  id = 0;
  draws += 1;
  // 재는 일을 먼저 끝내고, 고치는 일은 뒤에 몰아서 해요
  const room = box.scrollHeight - box.clientHeight;
  const end = box.clientWidth - bus.offsetWidth;
  bus.style.translate = \`\${(box.scrollTop / room) * end}px\`;
  say.textContent = \`이벤트 \${events}번, 고친 것 \${draws}번\`;
}

for (const type of ['scroll', 'wheel', 'touchmove']) {
  box.addEventListener(type, ask, { passive: true });
}`,
    see: ['event-scroll', 'listener-options', 'request-animation-frame', 'intersection-observer', 'event-scrollend', 'throttle'],
    kw: '스크롤 버벅임 끊김 렉 느려요 성능 최적화 ticking 패시브 passive 리스너 리플로우 강제 레이아웃 스크롤 이벤트 너무 많이',
  },
] satisfies JsEntry[]

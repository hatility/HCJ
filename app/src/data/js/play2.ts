// 만들기 · 놀이 2: 규칙이 있는 놀이와 저절로 움직이는 그림. 목록 그림은 act 까지 한 뒤의 모습이에요 (npm run pics)
import type { JsEntry } from '../../types'

export default [
  {
    id: 'make-hangman', name: '글자 맞히기', ko: '눈사람 녹기 전에 맞히기', cat: 'play', lv: 2, kind: 'make',
    easy: '숨은 낱말을 글자 하나씩 대며 맞혀요. 없는 글자를 댈 때마다 눈사람이 한 군데씩 녹고, 여섯 번 틀리면 다 녹아요.',
    pro: '기억하는 것은 답과 여태 댄 글자뿐이에요. 남은 기회, 맞힌 자리, 끝났는지는 그릴 때마다 그 둘에서 셈해요. 따로 적어 두면 하나만 고치고 잊어서 서로 어긋나요. 댄 글자는 Set 에 담아서 같은 글자를 두 번 대도 한 번으로 쳐요. 키보드는 key 가 아니라 code 로 알아봐요. 그래서 영어를 치는 중이어도 ㄱ 자리를 누르면 ㄱ 이에요.',
    tips: ['\'산\'.normalize(\'NFD\') 로도 풀 수 있지만, 받침 ㄴ 과 첫소리 ㄴ 이 서로 다른 글자로 나와요. 그래서 여기서는 풀어 쓴 것을 같이 적어 뒀어요.', '쓴 글자의 단추를 disabled 로 잠그면 거기 있던 초점이 사라져요. 흐리게만 하고, 또 눌러도 아무 일이 없게 해요.', 'ㅐ 나 ㅘ 가 든 낱말을 넣으려면 그 글자의 단추도 더해요. 없으면 끝내 못 맞혀요.'],
    html: `<section class="letters">
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M0 90Q50 78 100 90V100H0Z" fill="#fff"/>
    <g id="man">
      <path class="snow" d="M50 48a23 21 0 0 1 0 42a23 21 0 0 1 0-42"/>
      <g>
        <circle class="snow" cx="50" cy="36" r="16"/>
        <path d="M44 32v1M56 32v1"/>
      </g>
      <path d="M29 62 12 50M20 56 12 60"/>
      <path d="M71 62 88 50M80 56 88 60"/>
      <path class="nose" d="M50 37 66 40 50 43Z"/>
      <path d="M33 23H67M40 21V7H60V21Z"/>
    </g>
  </svg>
  <p id="word"></p>
  <p id="talk" role="status"></p>
  <div id="keys">
    <button id="again">새 낱말</button>
  </div>
</section>`,
    css: `.letters {
  display: grid;
  grid-template-columns: 92px 1fr;
  gap: 0 14px;
  width: 301px;
}
.letters svg {
  grid-row: span 2;
  border-radius: 12px;
  background: #9fc3ff;
}
#man path {
  stroke: #16205e;
  stroke-width: 4;
  stroke-linecap: round;
}
#man .snow {
  fill: #fff;
  stroke: none;
}
#man .nose {
  fill: #e8590c;
  stroke: none;
}
#man > * { transition: opacity 0.4s; }
#man .gone { opacity: 0; }
#word {
  align-self: end;
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 2px;
  white-space: nowrap;
}
#talk { margin: 0; }
#keys {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: repeat(7, 1fr);
  gap: 3px;
  margin-top: 8px;
}
#keys button {
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
  font-size: 17px;
  font-weight: 700;
}
#keys .used { opacity: 0.3; }
#keys #again {
  grid-column: span 4;
  background: #3451c6;
  color: #fff;
}`,
    code: `const man = [...document.querySelector('#man').children];
const word = document.querySelector('#word');
const talk = document.querySelector('#talk');
const again = document.querySelector('#again');
const letters = [...'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ'];
// 그 글자가 있는 자판의 키. 위와 차례가 같아요
const codes = [...'RSEFAQTDWCZXVGKIJUHYNBML'].map((key) => \`Key\${key}\`);
// 낱말과 그것을 풀어 쓴 글자. 빈칸은 글자가 나뉘는 곳이에요
const words = [
  ['우산', 'ㅇㅜ ㅅㅏㄴ'], ['기차표', 'ㄱㅣ ㅊㅏ ㅍㅛ'],
  ['소나기', 'ㅅㅗ ㄴㅏ ㄱㅣ'], ['눈사람', 'ㄴㅜㄴ ㅅㅏ ㄹㅏㅁ'],
  ['충전기', 'ㅊㅜㅇ ㅈㅓㄴ ㄱㅣ'], ['수영복', 'ㅅㅜ ㅇㅕㅇ ㅂㅗㄱ'],
];
let answer, parts, used, over;

function render() {
  const left = man.length - [...used].filter((x) => !parts.includes(x)).length;
  const won = [...parts].every((x) => used.has(x));
  over = won || left === 0;
  man.forEach((part, i) => part.classList.toggle('gone', i >= left));
  keys.forEach((key, i) => key.classList.toggle('used', used.has(letters[i])));
  const shown = [...parts].map((x) => (over || used.has(x) ? x : '＿'));
  word.textContent = shown.join('');
  const end = \`\${won ? '맞혔어요!' : '다 녹았어요.'} 답은 \${answer}\`;
  talk.textContent = over ? end : \`\${left}번 더 틀리면 다 녹아요.\`;
}

function guess(letter) {
  if (over || !letter) return;
  used.add(letter);
  render();
}

function start() {
  [answer, parts] = words[Math.floor(Math.random() * words.length)];
  used = new Set(' ');
  render();
}
const keys = letters.map((letter) => {
  const key = document.createElement('button');
  key.textContent = letter;
  key.addEventListener('click', () => guess(letter));
  again.before(key);
  return key;
});
document.addEventListener('keydown', (event) => {
  guess(letters[codes.indexOf(event.code)]);
});
again.addEventListener('click', start);
start();`,
    act: "[answer, parts] = words[3]; used = new Set(' ㄴㅏㅅㅇㄱ'); render()",
    see: ['set', 'array-every', 'key-code-vs-key', 'string-normalize', 'element-hidden', 'make-number-guess', 'make-typing-game'],
    kw: '행맨 hangman 단어 맞추기 낱말 맞히기 철자 스펠링 자음 모음 자모 초성 글자 추측 게임 만들기',
  },
  {
    id: 'make-typing-game', name: '낱말 빨리 치기', ko: '땅에 닿기 전에 치기', cat: 'play', lv: 2, kind: 'make',
    easy: '구름에서 내려오는 낱말을 보고 똑같이 친 뒤 Enter 를 눌러 없애요. 열 개를 다 없애면 이기고, 땅에 세 번 닿으면 져요.',
    pro: '내리는 낱말마다 요소와 높이(y)를 짝지어 배열에 담아 두고, 장면마다 지난 시간만큼 내려요. 글을 견주는 때는 칠 때(input)가 아니라 Enter 로 보낼 때(submit)예요. 한글은 마지막 글자를 아직 짓는 중일 수 있어서, 그때 칸을 비우면 그 글자가 도로 나타나기도 해요. submit 은 글자를 다 지은 뒤에 와요. 폼이라서 휴대폰 자판의 이동 단추로도 돼요.',
    tips: ['keydown 에서 Enter 를 기다리면 한글을 짓던 중에 한 번 더 불리기도 해요. 꼭 써야 하면 event.isComposing 이 true 일 때는 넘겨요.', 'role="status" 의 글을 장면마다 새로 넣으면 화면 낭독기가 쉴 새 없이 읽어요. 글이 달라졌을 때만 바꿔요.', '칸의 글자가 16px 보다 작으면 아이폰이 화면을 키워요. 놀이판이 밀려나니 16px 이상으로 둬요.'],
    html: `<form class="rain" id="form">
  <div id="sky"></div>
  <input id="typed" aria-label="낱말 치는 칸" autocomplete="off"
    placeholder="낱말을 치고 Enter" enterkeyhint="go">
  <button type="button" id="go">시작</button>
  <p id="talk" role="status">낱말이 땅에 닿기 전에 쳐요.</p>
</form>`,
    css: `.rain {
  display: grid;
  grid-template-columns: 1fr 84px;
  gap: 8px;
  width: 300px;
}
#sky {
  position: relative;
  grid-column: 1 / -1;
  height: 164px;
  border-radius: 14px;
  background:
    radial-gradient(60px 26px at 20% 0, #f4f5ff 98%, #0000),
    radial-gradient(80px 34px at 48% 0, #dfe5f5 98%, #0000),
    radial-gradient(70px 28px at 80% 0, #f4f5ff 98%, #0000),
    linear-gradient(#0000 150px, #4f7a5a 0),
    linear-gradient(#5468bd, #a9bbec);
  overflow: hidden;
}
#sky b {
  position: absolute;
  top: 12px;
  padding: 0 12px;
  border-radius: 0 14px 14px;
  background: #16205e;
  color: #fff;
  font-size: 16px;
  line-height: 28px;
}
#typed {
  min-width: 0;
  height: 44px;
  padding: 0 12px;
  border: 1px solid #8a90a0;
  border-radius: 10px;
  box-sizing: border-box;
  font: inherit;
  font-size: 17px;
}
#go {
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
#talk {
  grid-column: 1 / -1;
  margin: 0;
}`,
    code: `const sky = document.querySelector('#sky');
const typed = document.querySelector('#typed');
const talk = document.querySelector('#talk');
const words = '우산 장화 우비 소나기 먹구름 천둥 번개 안개 장마 이슬비'.split(' ');
let rest, lives, last, frame;
let drops = [];

// 아직 안 내린 낱말에서 하나를 골라 구름 밑에 달아요
function add() {
  const el = document.createElement('b');
  el.textContent = rest.splice(Math.floor(Math.random() * rest.length), 1)[0];
  el.style.left = \`\${Math.random() * 74}%\`;
  sky.append(el);
  drops.push({ el, y: 0 });
}

function remove(list) {
  list.forEach(({ el }) => el.remove());
  drops = drops.filter((drop) => !list.includes(drop));
}

function loop(time) {
  const dt = Math.min(time - last, 50) / 1000;
  last = time;
  // 앞 낱말이 조금 내려왔거나 하늘이 비었으면 하나 더 내려요
  if (rest.length && !(drops.at(-1)?.y < 44)) add();
  for (const drop of drops) drop.y += 20 * dt;
  for (const { el, y } of drops) el.style.translate = \`0 \${y}px\`;
  const landed = drops.filter(({ y }) => y > 110);
  remove(landed);
  lives -= landed.length;
  const left = rest.length + drops.length;
  const text = \`남은 낱말 \${left}개, 목숨 \${lives}개\`;
  if (talk.textContent !== text) talk.textContent = text;
  if (left && lives) frame = requestAnimationFrame(loop);
  else talk.textContent = lives ? '다 받아쳤어요!' : '세 번 닿았어요. 졌어요.';
}

document.querySelector('#form').addEventListener('submit', (event) => {
  event.preventDefault();
  remove(drops.filter(({ el }) => el.textContent === typed.value.trim()));
  typed.value = '';
});
document.querySelector('#go').addEventListener('click', () => {
  cancelAnimationFrame(frame);
  remove(drops);
  [rest, lives, last] = [[...words], 3, performance.now()];
  typed.focus();
  frame = requestAnimationFrame(loop);
});`,
    act: "document.querySelector('#go').click(); cancelAnimationFrame(frame); rest = ['소나기', '무지개', '번개']; for (const [y, left] of [[84, '8%'], [44, '62%'], [6, '30%']]) { add(); Object.assign(drops.at(-1), { y }); drops.at(-1).el.style.left = left } drops.forEach(({ el, y }) => { el.style.translate = `0 ${y}px` }); talk.textContent = '남은 낱말 6개, 목숨 3개'; typed.value = '무지'; typed.blur()",
    see: ['event-submit', 'event-composition', 'request-animation-frame', 'html:attr-enterkeyhint', 'css:make-rain', 'make-hangman', 'make-catch-falling'],
    kw: '타자 연습 타이핑 게임 산성비 한글 타자 typing game 자판 연습 키보드 빨리 치기 낱말 떨어지는 단어 IME',
  },
  {
    id: 'make-simon', name: '차례 외우기', ko: '울린 대로 따라 치기', cat: 'play', lv: 3, kind: 'make',
    easy: '건반이 하나씩 켜지며 소리를 내면 그 차례를 외웠다가 똑같이 눌러요. 맞힐 때마다 하나씩 길어지고, 일곱 개까지 외우면 이겨요.',
    pro: '울린 차례는 배열 order 하나예요. show() 는 하나를 더 붙이고, await 로 0.6초씩 쉬며 앞에서부터 들려줘요. 쉬는 동안에도 다른 코드는 돌아서 시작을 또 누를 수 있어요. 그래서 처음에 받아 둔 배열 mine 이 지금의 order 와 같은 것인지 쉴 때마다 보고, 다르면 그만둬요. 새 판은 새 배열이라 늘 달라요. 들려주는 동안에는 turn 을 -1 로 둬서 누른 것을 못 본 체해요.',
    tips: ['AudioContext 는 사람이 누른 다음에 만들어요. 화면이 열리자마자 만들면 브라우저가 소리를 막아 둬요.', '색만으로 가르면 못 가리는 사람이 있어요. 건반마다 번호, 길이, 소리를 다르게 해요.', '다 들려준 뒤 setTimeout 으로 누를 때를 열면 새로 시작한 판까지 열려요. 기다린 다음에는 아직 내 판인지 다시 봐요.'],
    html: `<section class="echo">
  <div id="bars">
    <button>1</button>
    <button>2</button>
    <button>3</button>
    <button>4</button>
  </div>
  <p id="talk" role="status">울린 차례대로 똑같이 눌러요.</p>
  <button id="go">시작</button>
</section>`,
    css: `.echo {
  display: grid;
  grid-template-columns: 1fr 84px;
  gap: 10px;
  align-items: center;
  width: 300px;
}
#bars {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  align-items: center;
  padding: 12px 16px;
  border-radius: 16px;
  background: linear-gradient(#0000 44%, #b98a5a 0 56%, #0000 0) #f1e3cf;
}
#bars button {
  height: 160px;
  padding: 112px 0 0;
  border: 0;
  border-radius: 10px;
  background: #8c2f1c;
  color: #fff;
  font: inherit;
  font-size: 20px;
  font-weight: 700;
  touch-action: manipulation;
}
#bars button:nth-child(2) {
  height: 144px;
  padding-top: 96px;
  background: #806210;
}
#bars button:nth-child(3) {
  height: 128px;
  padding-top: 80px;
  background: #1f6b3c;
}
#bars button:nth-child(4) {
  height: 112px;
  padding-top: 64px;
  background: #27459c;
}
#talk { margin: 0; }
#go {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #16205e;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const bars = document.querySelectorAll('#bars button');
const talk = document.querySelector('#talk');
const GOAL = 7;
const tones = [523, 659, 784, 1047];
// turn 은 몇 번째를 누를 차례인지예요. 들려주는 동안은 -1 이에요
let order, audio, turn = -1;

function ring(i) {
  const tone = new OscillatorNode(audio, { frequency: tones[i] });
  const volume = new GainNode(audio, { gain: 0.2 });
  volume.gain.setTargetAtTime(0, audio.currentTime, 0.15);
  tone.connect(volume).connect(audio.destination);
  tone.start();
  tone.stop(audio.currentTime + 1);
  bars[i].animate({ filter: ['brightness(2.3)', 'brightness(1)'] }, 500);
}

async function show() {
  const mine = order;
  turn = -1;
  order.push(Math.floor(Math.random() * 4));
  talk.textContent = \`\${order.length}개를 들려줄게요.\`;
  for (const i of mine) {
    await new Promise((done) => setTimeout(done, 600));
    // 그사이에 시작을 또 눌렀으면 이 판은 그만둬요
    if (mine !== order) return;
    ring(i);
  }
  turn = 0;
  talk.textContent = '똑같이 눌러요.';
}

function press(i) {
  if (turn < 0 || !bars[i]) return;
  ring(i);
  const right = i === order[turn];
  turn = right && turn < order.length - 1 ? turn + 1 : -1;
  if (turn > 0) return;
  if (right && order.length < GOAL) show();
  else talk.textContent = right ? '일곱 개를 다 외웠어요!' : '틀렸어요.';
}
bars.forEach((bar, i) => bar.addEventListener('click', () => press(i)));
document.addEventListener('keydown', ({ key, repeat }) => {
  if (!repeat) press(key - 1);
});
document.querySelector('#go').addEventListener('click', () => {
  audio ??= new AudioContext();
  order = [];
  show();
});`,
    act: "bars[1].style.filter = 'brightness(2.3)'; talk.textContent = '4개를 들려줄게요.'",
    see: ['async-function', 'sleep', 'audio-oscillator', 'audio-gain', 'element-animate', 'make-piano', 'make-memory-cards', 'make-drum'],
    kw: '사이먼 simon says 기억력 게임 순서 기억 외우기 따라 누르기 실로폰 소리 불빛 패턴 게임 만들기',
  },
  {
    id: 'make-2048', name: '숫자 합치기', ko: '밀어서 256 만들기', cat: 'play', lv: 3, kind: 'make',
    easy: '화살표로 판을 밀면 같은 수끼리 붙어 두 배가 돼요. 256 을 만들면 이기고, 어느 쪽으로도 밀 수 없으면 져요.',
    pro: '왼쪽으로 미는 법 하나만 짜 두고 나머지 세 쪽은 판을 돌려서 해결해요. 판을 네 번 돌리면 제자리로 와요. 도는 사이에 밀 쪽이 왼쪽에 온 순간에만 밀면 돼요. 한 줄을 밀 때는 0 을 빼고 앞에서부터 붙은 둘을 하나로 바꿔요. 바꾼 자리는 지나가고 다음을 보니까, 방금 합친 수가 또 합쳐지지 않아요. 밀어 본 판이 지금과 똑같으면 밀 수 없는 쪽이에요. 네 쪽이 다 그러면 진 거예요.',
    tips: ['밀어도 달라지지 않는 쪽을 눌렀을 때 새 수를 놓으면 안 돼요. 제자리에서 누르기만 해도 판이 차 버려요.', '손가락으로 쓸어서 밀게 하려면 pointerdown 과 pointerup 의 자리를 견줘요. 판에는 touch-action: none 이 있어야 화면이 굴러가지 않아요.', '칸이 미끄러지는 모습까지 보이려면 수마다 요소를 따로 두고 어디서 어디로 갔는지 기억해야 해요. 여기서는 칸의 글자만 바꿔요.'],
    html: `<section class="merge">
  <div id="board">
    <b></b><b></b><b></b><b></b>
    <b></b><b></b><b></b><b></b>
    <b></b><b></b><b></b><b></b>
    <b></b><b></b><b></b><b></b>
  </div>
  <p id="talk" role="status"></p>
  <div id="pad">
    <button value="ArrowUp" aria-label="위로">↑</button>
    <button value="ArrowLeft" aria-label="왼쪽으로">←</button>
    <button value="ArrowDown" aria-label="아래로">↓</button>
    <button value="ArrowRight" aria-label="오른쪽으로">→</button>
  </div>
  <button id="again">새 판</button>
</section>`,
    css: `.merge {
  display: grid;
  grid-template: 1fr auto auto / 178px 1fr;
  gap: 8px 12px;
  width: 316px;
}
#board {
  display: grid;
  grid-row: span 3;
  grid-template: repeat(4, 38px) / repeat(4, 1fr);
  gap: 5px;
  padding: 6px;
  border-radius: 12px;
  background: #56607f;
}
#board b {
  border-radius: 7px;
  background: hsl(calc(230 - var(--n) * 28) 85% 80%);
  color: #16205e;
  font-size: 17px;
  line-height: 38px;
  text-align: center;
}
#board :empty { background: #7c86a6; }
#talk {
  align-self: center;
  margin: 0;
  font-weight: 700;
}
#pad {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3px;
}
#pad :first-child { grid-area: 1 / 2; }
#pad :not(:first-child) { grid-row: 2; }
.merge button {
  height: 42px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
  font-size: 18px;
  font-weight: 700;
  touch-action: manipulation;
}
.merge #again {
  background: #16205e;
  color: #fff;
  font-size: 15px;
}`,
    code: `const cells = document.querySelectorAll('#board b');
const talk = document.querySelector('#talk');
const GOAL = 256;
const keys = ['ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown'];
let nums;
// 한 줄을 왼쪽으로 밀어요. 합친 수는 한 번 더 합치지 않아요
function slide(line) {
  const rest = line.filter(Boolean);
  rest.forEach((n, i) => { if (n === rest[i + 1]) rest.splice(i, 2, n * 2); });
  return [...rest, 0, 0, 0, 0].slice(0, 4);
}

// 판을 네 번 돌리면 제자리예요. 밀 쪽이 왼쪽에 왔을 때만 밀어요
const push = (key) => keys.reduce((now, side) => {
  const lines = [0, 4, 8, 12].map((i) => now.slice(i, i + 4));
  const next = side === key ? lines.flatMap(slide) : now;
  return next.map((_, i) => next[(i % 4) * 4 + 3 - Math.floor(i / 4)]);
}, nums);
const canPush = (key) => String(push(key)) !== String(nums);

// 빈칸 하나에 2 를 놓고 그려요
function add() {
  const empty = [...nums.keys()].filter((i) => !nums[i]);
  nums[empty[Math.floor(Math.random() * empty.length)]] = 2;
  cells.forEach((cell, i) => {
    cell.textContent = nums[i] || '';
    cell.style.setProperty('--n', Math.log2(nums[i] || 1));
  });
  const top = \`가장 큰 수 \${Math.max(...nums)}\`;
  const now = keys.some(canPush) ? top : '막혔어요. 졌어요.';
  talk.textContent = nums.includes(GOAL) ? '256! 이겼어요!' : now;
}

function press(event) {
  const key = event.key ?? event.target.value;
  if (!keys.includes(key)) return;
  event.preventDefault();
  if (nums.includes(GOAL) || !canPush(key)) return;
  nums = push(key);
  add();
}
function start() {
  nums = Array(16).fill(0);
  add();
  add();
}
document.addEventListener('keydown', press);
document.querySelector('#pad').addEventListener('click', press);
document.querySelector('#again').addEventListener('click', start);
start();`,
    act: "nums = [2, 8, 32, 128, 0, 4, 16, 64, 0, 0, 2, 32, 0, 0, 0, 4]; add()",
    see: ['array-reduce', 'array-flat-map', 'array-splice', 'idea-immutability', 'event-keydown', 'make-rotate-grid', 'make-sliding-puzzle'],
    kw: '2048 이공사팔 숫자 게임 숫자 퍼즐 타일 합치기 두 배 밀기 방향키 merge puzzle 게임 만들기 배열 돌리기',
  },
  {
    id: 'make-minesweeper', name: '지뢰 찾기', ko: '숫자로 지뢰 피하기', cat: 'play', lv: 3, kind: 'make',
    easy: '칸을 열면 둘레 여덟 칸에 지뢰가 몇 개 있는지 나와요. 지뢰 여섯 개를 피해 나머지를 다 열면 이겨요. 지뢰인 것 같으면 깃발을 꽂아요.',
    pro: '지뢰, 연 칸, 깃발을 저마다 칸 번호의 Set 에 담아요. 둘레에 지뢰가 없는 칸을 열면 둘레도 저절로 열려요. for...of 로 Set 을 도는 사이에 더한 것은 그 반복이 이어서 돌아요. 그래서 연 칸을 돌며 이웃을 더하기만 해도 숫자가 나올 때까지 번져 나가요. 지뢰는 처음 연 칸의 둘레를 피해서 그때 묻어요. 첫 칸에서 바로 지는 일이 없고, 늘 넓게 열리면서 시작해요.',
    tips: ['왼쪽 끝에서 1 을 빼면 윗줄의 오른쪽 끝이 나와요. 줄이 바뀌었는지까지 봐야 진짜 이웃이에요.', '오른쪽 단추(contextmenu)로만 깃발을 꽂게 하면 아이폰에서는 꽂을 수 없어요. 켜고 끄는 단추를 같이 둬요.', '지뢰의 자리가 코드에 다 들어 있어요. 기록을 겨루는 놀이라면 서버가 쥐고 있다가 연 칸만 알려 줘야 해요.'],
    html: `<section class="mines">
  <p id="talk" role="status"></p>
  <label><input type="checkbox" id="flag"> 깃발</label>
  <button id="again">새 판</button>
  <div id="board"></div>
</section>`,
    css: `.mines {
  display: grid;
  grid-template-columns: 1fr 84px 72px;
  gap: 8px;
  align-items: center;
  width: 296px;
}
#talk { margin: 0; }
.mines label {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 42px;
  border-radius: 10px;
  background: #e4e6ec;
  font-weight: 700;
}
.mines label:has(:checked) { background: #ffd65a; }
.mines label:has(:focus-visible) { outline: 3px solid #3451c6; }
#again {
  height: 42px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
#board {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
}
#board button {
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: #86b86b;
  color: #6b1a03;
  font: 700 18px/1 system-ui, sans-serif;
  touch-action: manipulation;
}
#board .open {
  background: #f1e6d0;
  color: #27459c;
}
#board .mine {
  background: #b3400a;
  color: #fff;
}
#board button:focus-visible {
  outline: 3px solid #16205e;
  outline-offset: -3px;
}`,
    code: `const board = document.querySelector('#board');
const flag = document.querySelector('#flag');
const talk = document.querySelector('#talk');
const MINES = 6;
board.innerHTML = '<button></button>'.repeat(35);
const cells = [...board.children];
let mines, open, flags, over;

// 제 칸과 둘레 여덟 칸. 한 줄에 일곱 칸이에요
const near = (i) => [-8, -7, -6, -1, 0, 1, 6, 7, 8].map((step) => i + step)
  .filter((k) => cells[k] && Math.abs((k % 7) - (i % 7)) < 2);
const count = (i) => near(i).filter((k) => mines.has(k)).length;
function dig(i) {
  // 처음 연 칸의 둘레에는 묻지 않아요
  const far = [...cells.keys()].filter((k) => !near(i).includes(k));
  while (mines.size < MINES)
    mines.add(far[Math.floor(Math.random() * far.length)]);
  open.add(i);
  for (const k of open) if (!count(k)) near(k).forEach((n) => open.add(n));
  open.forEach((k) => flags.delete(k));
}
function render() {
  const lost = [...open].some((i) => mines.has(i));
  over = lost || open.size === 35 - MINES;
  cells.forEach((cell, i) => {
    const mine = over && mines.has(i);
    const text = open.has(i) ? count(i) || '' : flags.has(i) ? '⚑' : '';
    cell.textContent = mine ? '✹' : text;
    cell.className = mine ? 'mine' : open.has(i) ? 'open' : '';
    cell.setAttribute('aria-label', \`\${i + 1}번 칸 \${cell.textContent}\`);
  });
  const end = lost ? '펑! 졌어요.' : '이겼어요!';
  talk.textContent = over ? end : \`지뢰 \${MINES - flags.size}개\`;
}
function press(event) {
  event.preventDefault();
  const i = cells.indexOf(event.target);
  if (i < 0 || over || open.has(i)) return;
  const marking = flag.checked || event.type === 'contextmenu';
  if (marking && !flags.delete(i)) flags.add(i);
  if (!marking && !flags.has(i)) dig(i);
  render();
}
function start() {
  [mines, open, flags] = [new Set(), new Set(), new Set()];
  render();
}
['click', 'contextmenu'].forEach((type) => board.addEventListener(type, press));
document.querySelector('#again').addEventListener('click', start);
start();`,
    act: "mines = new Set([4, 11, 20, 26, 28, 33]); flags = new Set([11, 28]); dig(8); dig(24); render()",
    see: ['set-add', 'set', 'for-of', 'event-contextmenu', 'event-delegation', 'make-bfs', 'html:input-checkbox', 'make-lights-out'],
    kw: '지뢰찾기 마인스위퍼 minesweeper 폭탄 깃발 퍼즐 번져 열기 flood fill 이웃 칸 세기 게임 만들기 격자',
  },
  {
    id: 'make-pong', name: '공 치고받기', ko: '컴퓨터와 다섯 점 내기', cat: 'play', lv: 3, kind: 'make',
    easy: '왼쪽 채를 끌거나 위아래 화살표로 움직여 공을 받아쳐요. 공이 상대 뒤로 넘어가면 한 점이고, 다섯 점을 먼저 내면 이겨요.',
    pro: '화살표는 눌린 키를 Set 에 넣었다 빼 두고, 장면마다 지금 눌린 것을 보고 움직여요. 그래서 꾹 누르는 동안 멈칫하지 않아요. 받아쳤는지는 공이 채와 겹쳤는지로 보지 않아요. 채가 선 줄에 공이 닿는 순간 채가 그 높이에 있는지만 봐요. 겹침으로 보면 빠른 공이 채를 건너뛰어요. 채의 끝에 맞을수록 많이 꺾이고 칠 때마다 빨라져요. 컴퓨터는 공을 따라가되 빠르기에 끝이 있어서 이길 수 있어요.',
    tips: ['누른 채로 다른 창으로 가면 keyup 이 오지 않아서 채가 끝까지 가 버려요. window 의 blur 에서 held.clear() 를 불러 주면 돼요.', '벽에 닿을 때 vy 에 -1 을 곱하면, 벽을 깊이 넘은 공이 장면마다 뒤집혀 벽에 붙어 떨어요. 어느 쪽 벽인지 보고 방향을 정해 줘요.', '컴퓨터가 너무 세거나 약하면 -80 * dt 와 80 * dt 의 80 을 같이 바꿔요. 이 빠르기가 어렵기예요.'],
    html: `<section class="rally">
  <div id="table">
    <i class="bat"></i>
    <i class="bat"></i>
    <i id="ball"></i>
  </div>
  <p id="talk" role="status">노란 채가 나예요.</p>
  <button id="go">시작</button>
</section>`,
    css: `.rally {
  display: grid;
  grid-template-columns: 1fr 84px;
  gap: 8px;
  align-items: center;
  width: 300px;
}
#table {
  --me: 80px;
  --com: 80px;
  --x: 150px;
  --y: 80px;
  position: relative;
  grid-column: 1 / -1;
  height: 160px;
  border-radius: 10px;
  background:
    linear-gradient(#fff 0 0) 50% / 4px 100% no-repeat,
    linear-gradient(#ffffff80 0 0) 50% / 100% 2px no-repeat,
    #2c6e56;
  overflow: hidden;
  touch-action: none;
}
#table i {
  position: absolute;
  background: #fff;
  pointer-events: none;
}
.bat {
  top: -21px;
  left: 4px;
  width: 8px;
  height: 42px;
  border-radius: 4px;
  translate: 0 var(--com);
}
#table .bat:first-child {
  background: #ffd65a;
  translate: 0 var(--me);
}
.bat:nth-child(2) { left: 288px; }
#ball {
  inset: -6px auto auto -6px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  translate: var(--x) var(--y);
}
#talk { margin: 0; }
#go {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const table = document.querySelector('#table');
const talk = document.querySelector('#talk');
const held = new Set();
let me = 80, com = 80, last = 0, score, ball, frame;
const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
function serve(way) {
  talk.textContent = \`나 \${score.join(' : ')} 컴퓨터\`;
  ball = { x: 150, y: 20 + Math.random() * 120, vx: 200 * way, vy: 60 };
}

function move(dt) {
  ball.x += ball.vx * dt;
  ball.y += ball.vy * dt;
  if (ball.y < 6) ball.vy = Math.abs(ball.vy);
  if (ball.y > 154) ball.vy = -Math.abs(ball.vy);
  if (ball.vx < 0 ? ball.x > 18 : ball.x < 282) return;
  // 채가 선 줄에 닿았어요. 채가 거기 없으면 점수, 있으면 받아쳐요
  const off = ball.y - (ball.vx < 0 ? me : com);
  if (Math.abs(off) > 27) {
    score[ball.vx < 0 ? 1 : 0] += 1;
    return serve(Math.sign(ball.vx));
  }
  ball.x = clamp(ball.x, 18, 282);
  ball.vx *= -1.08;
  ball.vy = off * 7 + Math.random() * 60 - 30;
}
function loop(time) {
  const dt = Math.min(time - last, 40) / 1000;
  last = time;
  const way = held.has('ArrowDown') - held.has('ArrowUp');
  me = clamp(me + way * 260 * dt, 21, 139);
  com += clamp(clamp(ball.y, 21, 139) - com, -80 * dt, 80 * dt);
  move(dt);
  const spots = { me, com, x: ball.x, y: ball.y };
  for (const k in spots) table.style.setProperty(\`--\${k}\`, \`\${spots[k]}px\`);
  if (Math.max(...score) < 5) frame = requestAnimationFrame(loop);
  else talk.textContent += score[0] === 5 ? '. 이겼어요!' : '. 졌어요.';
}
table.addEventListener('pointermove', (event) => { me = event.offsetY; });
document.addEventListener('keydown', (event) => {
  if (event.key.startsWith('Arrow')) event.preventDefault();
  held.add(event.key);
});
document.addEventListener('keyup', (event) => held.delete(event.key));
document.querySelector('#go').addEventListener('click', () => {
  cancelAnimationFrame(frame);
  score = [0, 0];
  serve(1);
  frame = requestAnimationFrame(loop);
});`,
    act: "for (const [k, v] of Object.entries({ me: 58, com: 104, x: 206, y: 46 })) table.style.setProperty(`--${k}`, `${v}px`); talk.textContent = '나 3 : 2 컴퓨터'",
    see: ['key-hold', 'request-animation-frame', 'event-pointer', 'style-set-property', 'css:touch-none', 'make-breakout', 'make-bounce-ball'],
    kw: '퐁 pong 탁구 게임 핑퐁 테니스 공 튕기기 라켓 컴퓨터 상대 충돌 검사 두 사람 키 꾹 누르기 게임 만들기',
  },
  {
    id: 'make-maze', name: '미로', ko: '울타리 길 빠져나가기', cat: 'play', lv: 3, kind: 'make',
    easy: '화살표 키나 손가락으로 끌어서 아래쪽 파란 문까지 가요. 지나온 길은 노랗게 남아요. 이백 걸음 안에 나가면 이기고, 다 쓰면 져요.',
    pro: '처음에는 칸이 모두 울타리예요. dig() 는 두 칸 앞이 아직 울타리인 쪽을 하나 골라 사이까지 파고, 그 자리에서 자기를 또 불러요. 갈 데가 없으면 돌아와서 남은 쪽을 파요. 안 판 칸으로만 이어 가니 끊긴 칸도, 빙 도는 길도 안 생겨요. 어디든 가는 길이 딱 하나예요. 그래서 노란 칸을 도로 밟았다면 왔던 길로 돌아선 것이라 자국을 지워요. 마지막에 남은 노란 줄이 곧 빠져나온 길이에요.',
    tips: ['두 칸씩 파야 길과 길 사이에 울타리가 한 겹 남아요. 한 칸씩 파면 넓은 마당이 돼 버려요.', '한 줄이 25칸이라, 줄 끝에서 두 칸을 더 가면 다음 줄 맨 앞이 나와요. 줄 안의 번호가 홀수인지 봐서 걸러요.', 'dig() 는 부른 것이 끝나기 전에 또 불려서 겹겹이 쌓여요. 가로세로가 수백 칸이면 넘쳐서 멈추니, 갈 칸을 배열에 쌓는 식으로 바꿔요.'],
    html: `<section class="maze">
  <div id="field" role="img" aria-label="미로"></div>
  <p id="talk" role="status"></p>
  <button id="again">새 미로</button>
</section>`,
    css: `.maze {
  display: grid;
  grid-template-columns: 1fr 92px;
  gap: 8px;
  align-items: center;
  width: 300px;
}
#field {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: repeat(25, 12px);
  grid-auto-rows: 12px;
  background: #f7ecd2;
  touch-action: none;
}
#field i { pointer-events: none; }
.k0 { background: #3f7a52; }
.k2 { background: #ffc83d; }
.k3 {
  border-radius: 50%;
  background: #b3400a;
  box-shadow: 0 0 0 2px #ffc83d;
}
.k4 { background: #3451c6; }
#talk { margin: 0; }
#again {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const field = document.querySelector('#field');
const talk = document.querySelector('#talk');
const W = 25;
const GOAL = 373;
const steps = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -W, ArrowDown: W };
// 칸의 종류는 0 울타리, 1 길, 2 지나온 길, 3 나, 4 나가는 곳이에요
let grid, here, left;

function dig(i) {
  grid[i] = 1;
  // 두 칸 앞이 아직 울타리인 쪽만 골라요
  const isNew = (step) => grid[i + step * 2] === 0 && (i + step * 2) % W % 2;
  const next = Object.values(steps).filter(isNew);
  if (!next.length) return;
  const step = next[Math.floor(Math.random() * next.length)];
  grid[i + step] = 1;
  dig(i + step * 2);
  // 돌아와서 아직 남은 쪽을 마저 파요
  dig(i);
}

function go(step) {
  if (!step || !grid[here + step] || here === GOAL || !left) return;
  // 왔던 길로 돌아서면 자국을 지워요
  grid[here] = grid[here + step] === 2 ? 1 : 2;
  here += step;
  grid[here] = 3;
  left -= 1;
  field.innerHTML = grid.map((kind) => \`<i class="k\${kind}"></i>\`).join('');
  talk.textContent = left ? \`\${left}걸음 남았어요.\` : '걸음을 다 썼어요.';
  if (here === GOAL) talk.textContent = '빠져나왔어요!';
}
function start() {
  grid = Array(375).fill(0);
  dig(26);
  grid[GOAL] = 4;
  [here, left] = [1, 201];
  go(W);
}
document.addEventListener('keydown', (event) => {
  if (steps[event.key]) event.preventDefault();
  go(steps[event.key]);
});
field.addEventListener('pointermove', (event) => {
  if (!event.buttons) return;
  go(Math.sign(Math.floor(event.offsetX / 12) - (here % W)));
  go(Math.sign(Math.floor(event.offsetY / 12) - Math.floor(here / W)) * W);
});
document.querySelector('#again').addEventListener('click', start);
start();`,
    act: "const from = new Map([[here, null]]), line = [here]; for (const i of line) for (const s of Object.values(steps)) if (grid[i + s] && i + s !== 1 && !from.has(i + s)) { from.set(i + s, i); line.push(i + s) } const way = []; for (let i = GOAL; i; i = from.get(i)) way.unshift(i); way.slice(1, Math.floor(way.length * 0.62)).forEach((i) => go(i - here))",
    see: ['recursion', 'make-dfs', 'idea-backtracking', 'prevent-default', 'event-pointer', 'css:touch-none', 'make-bfs', 'make-snake'],
    kw: '미로 찾기 미로 만들기 maze generator 길 찾기 탈출 방향키 재귀 깊이 우선 탐색 되돌아가기 게임 만들기',
  },
  {
    id: 'make-sliding-puzzle', name: '밀어 맞추기', ko: '빈칸으로 미는 그림', cat: 'play', lv: 3, kind: 'make',
    easy: '빈칸 옆의 조각을 눌러 빈칸으로 밀어요. 여덟 조각을 제자리에 놓으면 그림이 다 맞춰져요. 화살표 키로도 밀 수 있어요.',
    pro: 'spots 는 조각마다 지금 놓인 자리의 번호예요. 미는 것은 조각과 빈칸의 번호를 맞바꾸는 일이고, 화면은 그 번호를 보고 translate 로 옮겨요. 백분율은 제 크기가 기준이라 100% 가 꼭 한 칸이에요. 조각을 아무렇게나 섞으면 절반은 아무리 밀어도 못 맞추는 판이 돼요. 그래서 다 맞춘 판에서 조각을 되는 대로 밀어서 섞어요. 밀어서 온 판이니 거꾸로 밀면 꼭 풀려요.',
    tips: ['화살표는 조각이 가는 쪽이에요. 왼쪽을 누르면 빈칸의 오른쪽 조각이 왼쪽으로 와요. 빈칸이 가는 쪽으로 짜면 거꾸로 느껴져요.', '그림을 아홉으로 자르지 않아요. 조각마다 같은 그림을 세 배 크기로 깔고 background-position 만 다르게 줘요.', '하늘처럼 똑같이 생긴 조각이 있으면 제자리를 알 수 없어요. 작은 번호를 같이 적어 줘요.'],
    html: `<section class="slide">
  <div id="board">
    <button>1</button>
    <button>2</button>
    <button>3</button>
    <button>4</button>
    <button>5</button>
    <button>6</button>
    <button>7</button>
    <button>8</button>
    <i></i>
  </div>
  <p id="talk" role="status"></p>
  <button id="again">다시 섞기</button>
</section>`,
    css: `.slide {
  display: grid;
  grid-template-columns: 1fr 104px;
  gap: 8px;
  align-items: center;
  width: 288px;
}
#board {
  display: grid;
  grid-column: 1 / -1;
  grid-template: repeat(3, 60px) / repeat(3, 96px);
  border-radius: 12px;
  background: #3a4256;
  overflow: hidden;
}
#board > * {
  grid-area: 1 / 1;
  padding: 4px 8px;
  border: 1px solid #fff;
  background: url(mountain.svg) 0 0 / 300% 300%;
  color: #16205e;
  font: 700 15px/1 system-ui, sans-serif;
  text-align: left;
  vertical-align: top;
  touch-action: manipulation;
}
#board button {
  display: flex;
  align-items: start;
}
#board i { visibility: hidden; }
#board.done i { visibility: visible; }
#board.done > * { border-color: #0000; }
#board button:focus-visible {
  z-index: 1;
  outline: 3px solid #b3400a;
  outline-offset: -3px;
}
#talk { margin: 0; }
#again {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
@media (prefers-reduced-motion: no-preference) {
  #board button { transition: translate 0.15s; }
}`,
    code: `const board = document.querySelector('#board');
const talk = document.querySelector('#talk');
const tiles = [...board.children];
const BLANK = 8;
// 조각마다 지금 놓인 자리. 제자리면 제 번호와 같아요
const spots = [...tiles.keys()];
let moves;

const row = (i) => Math.floor(i / 3);
const isDone = () => spots.every((spot, i) => spot === i);
const isNear = (a, b) =>
  Math.abs((a % 3) - (b % 3)) + Math.abs(row(a) - row(b)) === 1;

function slide(tile) {
  const [from, to] = [spots[tile], spots[BLANK]];
  if (!isNear(from, to)) return;
  [spots[tile], spots[BLANK]] = [to, from];
  moves += 1;
}

function play(tile) {
  if (tile < 0 || isDone()) return;
  slide(tile);
  render();
}

function render() {
  tiles.forEach((tile, i) => {
    tile.style.translate = \`\${(spots[i] % 3) * 100}% \${row(spots[i]) * 100}%\`;
    tile.style.backgroundPosition = \`\${(i % 3) * 50}% \${row(i) * 50}%\`;
  });
  board.classList.toggle('done', isDone());
  talk.textContent = \`\${moves}번 밀었어요.\${isDone() ? ' 완성!' : ''}\`;
}

function start() {
  for (let i = 0; i < 1000; i++) slide(Math.floor(Math.random() * 8));
  moves = 0;
  render();
}
tiles.forEach((tile, i) => tile.addEventListener('click', () => play(i)));
document.addEventListener('keydown', (event) => {
  const far = { ArrowLeft: 1, ArrowRight: -1, ArrowUp: 3, ArrowDown: -3 };
  if (!far[event.key]) return;
  event.preventDefault();
  play(spots.indexOf(spots[BLANK] + far[event.key]));
});
document.querySelector('#again').addEventListener('click', start);
start();`,
    act: "spots.forEach((_, i) => { spots[i] = i }); [7, 4, 1, 2, 5].forEach(slide); moves = 12; render()",
    see: ['destructuring-array', 'array-every', 'prevent-default', 'css:background-position', 'css:touch-manipulation', 'make-2048', 'make-swap'],
    kw: '슬라이딩 퍼즐 15퍼즐 8퍼즐 숫자 퍼즐 조각 그림 맞추기 직소 sliding puzzle 빈칸 옮기기 섞기 게임 만들기',
  },
  {
    id: 'make-lights-out', name: '불 끄기', ko: '이웃까지 바뀌는 창문', cat: 'play', lv: 2, kind: 'make',
    easy: '창문을 누르면 그 창과 위아래, 양옆 창의 불이 한꺼번에 바뀌어요. 열두 번 안에 건물의 불을 다 끄면 이기고, 못 끄면 져요.',
    pro: '창마다 켜졌는지를 참과 거짓으로 배열에 담아요. flip() 은 누른 창에서 한 칸 안에 있는 것만 뒤집은 새 배열을 만들어요. 같은 창을 두 번 누르면 없던 일이 되고, 어떤 차례로 눌러도 결과가 같아요. 그래서 다 꺼진 판에서 네 곳을 눌러 만들면, 그 네 곳을 다시 눌러 꼭 끌 수 있어요. 처음부터 아무 창이나 켜 두면 넷 가운데 셋은 끝내 다 못 꺼요.',
    tips: ['참과 거짓을 !== 로 견주면 뒤집기가 돼요. isNear 가 true 인 창만 반대로 바뀌고 나머지는 그대로예요.', '켜진 창을 색으로만 알리지 않아요. aria-pressed 를 같이 바꾸면 화면 낭독기도 켜졌는지 읽어 줘요.', '더 어렵게 하려면 네 곳을 여섯 곳으로 늘려요. 누를 수 있는 횟수도 같이 늘려 줘요.'],
    html: `<section class="night">
  <div id="tower"></div>
  <p id="talk" role="status"></p>
  <button id="again">새 판</button>
</section>`,
    css: `.night {
  display: grid;
  grid-template: 1fr auto / 232px 1fr;
  gap: 8px 12px;
  width: 316px;
}
#tower {
  display: grid;
  grid-row: span 2;
  grid-template-columns: repeat(5, 40px);
  gap: 4px;
  padding: 8px;
  border-top: 10px solid #5e3427;
  background: #94553f;
}
#tower button {
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: 3px;
  background:
    linear-gradient(#94553f 0 0) 50% / 3px 100% no-repeat,
    linear-gradient(#94553f 0 0) 50% / 100% 3px no-repeat,
    #1d2340;
  touch-action: manipulation;
}
#tower [aria-pressed="true"] {
  background-color: #ffd65a;
  box-shadow: 0 0 10px #ffd65a;
}
#tower button:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 1px;
}
#talk {
  align-self: center;
  margin: 0;
  font-weight: 700;
  word-break: keep-all;
}
#again {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const tower = document.querySelector('#tower');
const talk = document.querySelector('#talk');
let lit, left;

const row = (i) => Math.floor(i / 5);
const isNear = (a, b) =>
  Math.abs((a % 5) - (b % 5)) + Math.abs(row(a) - row(b)) < 2;

// 누른 창과 위아래, 양옆 창을 뒤집어요
function flip(i) {
  lit = lit.map((on, k) => on !== isNear(i, k));
}

function render() {
  windows.forEach((el, i) => el.setAttribute('aria-pressed', lit[i]));
  const isDark = !lit.includes(true);
  const end = isDark ? '다 껐어요! 이겼어요.' : '불이 남았어요. 졌어요.';
  talk.textContent = isDark || !left ? end : \`\${left}번 남았어요.\`;
}

function press(i) {
  if (!left || !lit.includes(true)) return;
  flip(i);
  left -= 1;
  render();
}

function start() {
  lit = Array(25).fill(false);
  left = 12;
  // 다 꺼진 판에서 네 곳을 눌러 만들어요. 그래서 꼭 끌 수 있어요
  const spots = new Set();
  while (spots.size < 4) spots.add(Math.floor(Math.random() * 25));
  spots.forEach((i) => flip(i));
  render();
}

const windows = Array.from({ length: 25 }, (_, i) => {
  const el = document.createElement('button');
  el.setAttribute('aria-label', \`\${5 - row(i)}층 \${(i % 5) + 1}번 창\`);
  el.addEventListener('click', () => press(i));
  tower.append(el);
  return el;
});
document.querySelector('#again').addEventListener('click', start);
start();`,
    act: "lit = Array(25).fill(false); [6, 8, 17, 21].forEach((i) => flip(i)); left = 9; render()",
    see: ['array-includes', 'op-logical', 'html:aria-pressed', 'css:touch-manipulation', 'make-minesweeper', 'make-life-game', 'make-tic-tac-toe'],
    kw: '라이츠아웃 lights out 불끄기 게임 전구 창문 퍼즐 토글 뒤집기 이웃 칸 다섯 칸 게임 만들기 xor',
  },
  {
    id: 'make-connect-four', name: '네 개 잇기', ko: '돌을 떨어뜨려 넷 잇기', cat: 'play', lv: 3, kind: 'make', still: 1,
    easy: '둘이 번갈아 줄을 하나 골라 돌을 떨어뜨려요. 가로, 세로, 비스듬히 넷을 먼저 이으면 이겨요. 숫자 키 1~7 로도 떨어뜨려요.',
    pro: '세로줄마다 배열을 하나씩 두고 push 로 쌓아요. 배열의 길이가 곧 다음 돌이 앉을 높이라서 빈자리를 찾을 일이 없어요. 이겼는지는 방금 놓은 돌 둘레에서만 봐요. run() 은 옆자리가 같은 색이면 그 자리를 담고, 거기서 자기를 또 불러요. 마주 보는 두 쪽을 이어 붙여 넷 이상이면 이긴 거예요. 가로, 세로, 비스듬히 둘, 이렇게 네 방향이면 모두 봐요.',
    tips: ['판 밖을 물어도 괜찮아요. columns[c + x]?.[r + y] 는 그런 줄이 없으면 오류 대신 undefined 를 내요.', '한쪽만 세면 가운데를 채워서 넷이 되는 수를 놓쳐요. 꼭 마주 보는 쪽까지 더해요.', '두 색을 못 가리는 사람도 있어요. 한쪽 돌에는 가운데에 점을 찍어 뒀어요.'],
    html: `<section class="four">
  <div id="board"></div>
  <p id="talk" role="status"></p>
  <button id="again">새 판</button>
</section>`,
    css: `.four {
  display: grid;
  grid-template-columns: 1fr 84px;
  gap: 8px;
  align-items: center;
  width: 300px;
}
#board {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: repeat(7, 1fr);
  padding: 6px;
  border-radius: 14px;
  background: #2f6f5e;
}
#board button {
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  gap: 4px;
  padding: 2px 0;
  border: 0;
  border-radius: 14px;
  background: none;
  overflow: hidden;
  touch-action: manipulation;
}
#board button:hover { background: #ffffff26; }
#board button:focus-visible { outline: 3px solid #fff; }
#board i {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #1c463b;
}
#board .p0 { background: #ff9d3b; }
#board .p1 { background: radial-gradient(#1c463b 5px, #f7f2e4 6px); }
#board .win { box-shadow: inset 0 0 0 4px #d9290b; }
#talk { margin: 0; }
#again {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
@media (prefers-reduced-motion: no-preference) {
  #board .on { animation: fall 0.35s ease-in; }
}
@keyframes fall {
  from { translate: 0 -190px; }
}`,
    code: `const board = document.querySelector('#board');
const talk = document.querySelector('#talk');
const names = ['귤색', '흰색'];
board.innerHTML = [1, 2, 3, 4, 5, 6, 7].map((n) =>
  \`<button aria-label="\${n}번 줄">\${'<i></i>'.repeat(6)}</button>\`).join('');
const slots = [...board.children];
// 세로줄마다 밑에서부터 쌓인 돌. 0 은 귤색, 1 은 흰색이에요
let columns, turn, line;

// 그쪽으로 같은 색이 이어지는 자리를 모아요
const run = (c, r, x, y) => (columns[c + x]?.[r + y] === turn
  ? [\`\${c + x},\${r + y}\`, ...run(c + x, r + y, x, y)]
  : []);

function drop(c) {
  const column = columns[c];
  if (line || !column || column.length > 5) return;
  const r = column.push(turn) - 1;
  line = [[1, 0], [0, 1], [1, 1], [1, -1]]
    .map(([x, y]) => [\`\${c},\${r}\`, ...run(c, r, x, y), ...run(c, r, -x, -y)])
    .find((spots) => spots.length > 3);
  if (!line) turn = 1 - turn;
  render();
}

function render() {
  slots.forEach((slot, c) => [...slot.children].forEach((disc, r) => {
    const stone = columns[c][r];
    const win = line?.includes(\`\${c},\${r}\`) ? 'win' : '';
    disc.className = stone === undefined ? '' : \`on p\${stone} \${win}\`;
  }));
  const isFull = columns.flat().length === 42;
  const next = isFull ? '꽉 찼어요. 비겼어요.' : \`\${names[turn]} 차례예요.\`;
  talk.textContent = line ? \`\${names[turn]} 쪽이 이겼어요!\` : next;
}

function start() {
  columns = slots.map(() => []);
  [turn, line] = [0, undefined];
  render();
}
slots.forEach((slot, c) => slot.addEventListener('click', () => drop(c)));
document.addEventListener('keydown', ({ key, repeat }) => {
  if (!repeat) drop(key - 1);
});
document.querySelector('#again').addEventListener('click', start);
start();`,
    act: "[3, 3, 2, 4, 4, 2, 5, 1, 3, 5, 2, 4, 5, 5].forEach((c) => drop(c))",
    see: ['recursion', 'op-optional-chaining', 'array-find', 'css:at-keyframes', 'make-tic-tac-toe', 'make-omok'],
    kw: '커넥트 포 connect four 사목 네목 넷 잇기 네 줄 돌 떨어뜨리기 두 사람 보드게임 게임 만들기 승리 판정',
  },
  {
    id: 'make-omok', name: '오목', ko: '컴퓨터와 다섯 개 잇기', cat: 'play', lv: 3, kind: 'make',
    easy: '칸을 눌러 검은 돌을 놓으면 컴퓨터가 흰 돌로 받아요. 가로, 세로, 비스듬히 다섯을 먼저 이으면 이겨요. 여덟 줄짜리 작은 판이에요.',
    pro: 'value() 는 어떤 칸에 돌을 놓았다 치고 점수를 매겨요. 네 방향마다 몇 개가 이어지는지, 그 끝이 비어 있는지를 봐요. 하나 늘 때마다 열 배라서, 끝이 빈 넷은 어떤 셋보다도 앞서요. 컴퓨터는 빈칸마다 제가 놓을 때와 사람이 놓을 때의 점수를 더해, 가장 큰 데에 놓아요. 사람에게 좋은 자리를 먼저 차지하는 것이 곧 막기예요. 막는 점수에는 무작위를 곱해서 가끔 놓쳐요. 그 틈으로 이길 수 있어요.',
    tips: ['이겼는지도 value() 로 알아요. 다섯이 이어지면 백만 점을 주니, 놓은 자리가 백만 점 이상이면 끝이에요.', '컴퓨터를 더 세게 하려면 Math.random() 을 빼요. 잘 막는 대신 비기는 판이 훨씬 늘어요.', '칸을 단추로 만들면 Tab 과 Enter 로도 둘 수 있어요. 캔버스에 그리면 자판으로 두는 길을 손수 만들어야 해요.'],
    html: `<section class="omok">
  <div id="board"></div>
  <p id="talk" role="status"></p>
  <button id="again">새 판</button>
</section>`,
    css: `.omok {
  display: grid;
  grid-template-columns: 1fr 84px;
  gap: 8px;
  align-items: center;
  width: 320px;
}
#board {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: repeat(8, 40px);
  border-radius: 8px;
  background: #e9bf7a;
}
#board button {
  height: 40px;
  padding: 0;
  border: 0;
  background:
    linear-gradient(#7a5426 0 0) 50% / 1px 100% no-repeat,
    linear-gradient(#7a5426 0 0) 50% / 100% 1px no-repeat;
  touch-action: manipulation;
}
#board :is(.s1, .s2)::before {
  display: block;
  width: 34px;
  height: 34px;
  margin: auto;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #6b7183, #14161c 60%);
  content: '';
}
#board .s2::before {
  background: radial-gradient(circle at 35% 30%, #fff 30%, #cfd3dd);
}
#board .last::before { box-shadow: 0 0 0 3px #d9290b; }
#board button:focus-visible {
  outline: 3px solid #16205e;
  outline-offset: -3px;
}
#talk { margin: 0; }
#again {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const board = document.querySelector('#board');
const talk = document.querySelector('#talk');
board.innerHTML = '<button></button>'.repeat(64);
const cells = [...board.children];
// 칸마다 놓인 돌. 0 은 빈칸, 1 은 사람, 2 는 컴퓨터예요
let stones, over, last;
const at = (x, y) => (x >= 0 && x < 8 ? stones[y * 8 + x] : undefined);
// 그 칸에 놓으면 몇 개가 이어지고, 그 끝이 몇 군데 비는지로 매긴 점수
function value(i, who) {
  let sum = 0;
  for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
    let count = 1, open = 0;
    for (const way of [1, -1]) {
      let [x, y] = [(i % 8) + dx * way, Math.floor(i / 8) + dy * way];
      for (; at(x, y) === who; x += dx * way, y += dy * way) count += 1;
      if (at(x, y) === 0) open += 1;
    }
    sum += count > 4 ? 1e6 : open * 10 ** count;
  }
  return sum;
}

function put(i, who) {
  if (value(i, who) >= 1e6) over = who === 1 ? '이겼어요!' : '졌어요.';
  [stones[i], last] = [who, i];
  if (!stones.includes(0)) over ||= '꽉 찼어요. 비겼어요.';
}
function render() {
  cells.forEach((cell, i) => {
    cell.className = \`s\${stones[i]} \${i === last ? 'last' : ''}\`;
    cell.ariaLabel = \`\${i + 1}번 칸 \${['', '내 돌', '컴퓨터 돌'][stones[i]]}\`;
  });
  talk.textContent = over || '내 차례예요.';
}

function play(i) {
  if (over || stones[i]) return;
  put(i, 1);
  const scores = stones.map((who, k) =>
    (who ? -1 : value(k, 2) * 3 + value(k, 1) * Math.random()));
  if (!over) put(scores.indexOf(Math.max(...scores)), 2);
  render();
}
function start() {
  [stones, over, last] = [Array(64).fill(0), '', -1];
  render();
}
cells.forEach((cell, i) => cell.addEventListener('click', () => play(i)));
document.querySelector('#again').addEventListener('click', start);
start();`,
    act: "[19, 27, 28, 20, 21, 12, 26, 35, 37, 13].forEach((i, k) => put(i, (k % 2) + 1)); render(); cells.slice(48).forEach((cell) => cell.remove()); talk.remove(); document.querySelector('#again').remove()",
    see: ['array-map', 'math-max', 'op-logical-assign', 'make-tic-tac-toe', 'make-connect-four', 'make-minimax', 'html:role-status'],
    kw: '오목 게임 omok gomoku 다섯 개 바둑판 바둑돌 컴퓨터 상대 인공지능 ai 점수 매기기 보드게임 게임 만들기',
  },
  {
    id: 'make-bingo', name: '빙고', ko: '번갈아 불러 세 줄 먼저', cat: 'play', lv: 2, kind: 'make',
    easy: '내 판에서 수를 하나 누르면 두 판에 같이 표시돼요. 다음은 컴퓨터가 불러요. 가로, 세로, 비스듬히 세 줄을 먼저 채우면 이겨요.',
    pro: '수를 부를 때 판을 고치지 않아요. 부른 수는 called 라는 Set 하나에 담고, 두 판은 섞은 그대로 둬요. 표시도 줄 수도 called 를 보고 그때그때 셈해요. 줄이 될 수 있는 자리는 열두 가지뿐이라 미리 다 적어 뒀어요. 줄마다 다섯 자리를 모두 불렀는지 세면 돼요. 컴퓨터는 가장 많이 찬 줄을 골라 그 줄의 빈자리를 불러요.',
    tips: ['섞을 때 sort(() => Math.random() - 0.5) 를 쓰면 골고루 섞이지 않아요. 통에서 하나씩 꺼내면 어떤 차례든 똑같이 나와요.', '수 하나로 두 줄이 한꺼번에 차기도 해요. 줄 수가 3 인지 보지 말고 2 보다 큰지 봐요.', '컴퓨터 판에는 수를 적지 않아요. 보이면 그 수만 피해서 부를 수 있어요.'],
    html: `<section class="bingo">
  <div id="board"></div>
  <div id="other" role="img" aria-label="컴퓨터 판"></div>
  <p id="talk" role="status"></p>
  <button id="again">새 판</button>
</section>`,
    css: `.bingo {
  display: grid;
  grid-template: auto 1fr auto / 216px 1fr;
  gap: 8px 12px;
  width: 316px;
}
#board {
  display: grid;
  grid-row: span 3;
  grid-template-columns: repeat(5, 1fr);
  gap: 4px;
}
#board button {
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: #ffe6b8;
  color: #5a2c00;
  font: 700 17px/1 system-ui, sans-serif;
  touch-action: manipulation;
}
#board [aria-pressed="true"] {
  background: #c2410c;
  color: #fff;
}
#board button:focus-visible { outline: 3px solid #16205e; }
#other {
  display: grid;
  grid-template-columns: repeat(5, 12px);
  grid-auto-rows: 12px;
  gap: 3px;
}
#other i {
  border-radius: 3px;
  background: #d5d9e4;
}
#other .on { background: #3451c6; }
#talk {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  white-space: pre-line;
}
#again {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const board = document.querySelector('#board');
const other = document.querySelector('#other');
const talk = document.querySelector('#talk');
board.innerHTML = '<button></button>'.repeat(25);
const five = [0, 1, 2, 3, 4];
// 줄이 되는 자리 다섯씩. 가로 다섯, 세로 다섯, 비스듬히 둘이에요
const lines = five.flatMap((a) => [
  five.map((b) => a * 5 + b), five.map((b) => b * 5 + a),
]).concat([[0, 6, 12, 18, 24], [4, 8, 12, 16, 20]]);
let mine, theirs, called, over;
// 1~25 가 든 통에서 아무거나 하나씩 꺼내 늘어놓아요
function shuffled() {
  const bag = Array.from({ length: 25 }, (_, i) => i + 1);
  const take = () => bag.splice(Math.floor(Math.random() * bag.length), 1)[0];
  return Array.from({ length: 25 }, take);
}
const marks = (card, line) => line.filter((i) => called.has(card[i])).length;
const count = (card) => lines.filter((line) => marks(card, line) === 5).length;

function render(note) {
  [...board.children].forEach((cell, i) => {
    cell.textContent = mine[i];
    cell.setAttribute('aria-pressed', called.has(mine[i]));
  });
  other.innerHTML = theirs.map((number) =>
    \`<i class="\${called.has(number) ? 'on' : ''}"></i>\`).join('');
  const [me, com] = [count(mine), count(theirs)];
  over = me > 2 || com > 2;
  const end = me > com ? '이겼어요!' : me < com ? '졌어요.' : '비겼어요.';
  talk.textContent = \`나 \${me}줄\\n컴퓨터 \${com}줄\\n\${over ? end : note}\`;
}

board.addEventListener('click', ({ target }) => {
  const i = [...board.children].indexOf(target);
  if (i < 0 || over || called.has(mine[i])) return;
  called.add(mine[i]);
  render('');
  if (over) return;
  const [best] = lines.filter((line) => marks(theirs, line) < 5)
    .sort((a, b) => marks(theirs, b) - marks(theirs, a));
  const reply = theirs[best.find((k) => !called.has(theirs[k]))];
  called.add(reply);
  render(\`컴퓨터가 부른 수 \${reply}\`);
});
function start() {
  [mine, theirs, called] = [shuffled(), shuffled(), new Set()];
  render('먼저 불러요.');
}
document.querySelector('#again').addEventListener('click', start);
start();`,
    act: "[...lines[0], 12, 18, 7].forEach((i) => called.add(mine[i])); render('컴퓨터가 부른 수 17')",
    see: ['set', 'array-every', 'make-shuffle', 'array-find', 'html:aria-pressed', 'make-tic-tac-toe', 'make-lotto'],
    kw: '빙고 게임 bingo 숫자 빙고 다섯 줄 한 줄 완성 교실 놀이 번호 부르기 컴퓨터 상대 게임 만들기',
  },
  {
    id: 'make-slot-machine', name: '그림 셋 맞추기', ko: '굴러가는 띠 멈추기', cat: 'play', lv: 2, kind: 'make',
    easy: '단추를 누르면 띠 셋이 굴러가고, 다시 누를 때마다 왼쪽부터 하나씩 멈춰요. 세 칸에 같은 그림을 세우면 이겨요.',
    pro: '띠 하나는 그림을 세로로 이은 긴 그림이고, 창 밖은 overflow: hidden 이 가려요. 자리(spots)는 0 이상 5 미만의 수예요. 지난 시간만큼 늘리고 5 로 나눈 나머지만 남겨서 끝없이 돌아요. 맨 위와 맨 아래에 반대쪽 그림을 하나씩 더 그려 둬서 처음으로 돌아가는 순간이 보이지 않아요. 멈출 때는 가까운 정수로 반올림해 그림이 반듯하게 서요. 단추가 할 일은 몇 개가 멈췄는지(stopped) 하나로 정해요.',
    tips: ['장면마다 똑같은 만큼 굴리면 1초에 120번 그리는 화면에서는 두 배로 빨라요. 지난 시간(dt)을 곱해 줘요.', '여기서는 누른 때의 자리가 그대로 결과예요. 결과를 미리 뽑아 두고 멈추는 척만 하면, 잘 눌러도 소용이 없어요.', '돈이나 상품을 걸게 만들면 법이 막는 도박이 될 수 있어요. 이긴 판만 세요.'],
    html: `<section class="slots">
  <svg class="pics" aria-hidden="true">
    <symbol id="pic0" viewBox="0 0 60 60">
      <circle cx="30" cy="30" r="13" fill="#f59f00"/>
      <path d="M30 5v8M30 47v8M5 30h8M47 30h8M12 12l6 6M42 42l6 6
        M12 48l6-6M42 18l6-6" stroke="#f59f00" stroke-width="5"/>
    </symbol>
    <symbol id="pic1" viewBox="0 0 60 60">
      <path d="M30 14v34a6 6 0 0 1-12 0" fill="none" stroke="#16205e"
        stroke-width="4"/>
      <path d="M6 34a24 24 0 0 1 48 0Z" fill="#3451c6"/>
    </symbol>
    <symbol id="pic2" viewBox="0 0 60 60">
      <circle cx="30" cy="35" r="19" fill="#ff7a1a"/>
      <path d="M30 18q2-13 18-11q-3 11-18 11Z" fill="#2f7d4f"/>
    </symbol>
    <symbol id="pic3" viewBox="0 0 60 60">
      <path d="M36 7a24 24 0 1 0 18 33a20 20 0 0 1-18-33Z" fill="#8466c9"/>
    </symbol>
    <symbol id="pic4" viewBox="0 0 60 60">
      <path d="M3 52 24 12 37 36 43 27 57 52Z" fill="#3f7a52"/>
      <path d="M24 12 15 29 23 25 32 27Z" fill="#fff"/>
    </symbol>
  </svg>
  <div id="reels"></div>
  <p id="talk" role="status">같은 그림 셋을 세워요.</p>
  <button id="go">돌리기</button>
</section>`,
    css: `.slots {
  display: grid;
  grid-template-columns: 1fr 96px;
  gap: 10px;
  align-items: center;
  width: 300px;
}
.pics { display: none; }
#reels {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: repeat(3, 80px);
  gap: 10px;
  justify-content: center;
  height: 112px;
  padding: 14px 0;
  border-radius: 18px;
  background: #c2410c;
  box-shadow: inset 0 0 0 5px #ffd65a;
}
#reels div {
  border-radius: 8px;
  background: #fffaf0;
  box-shadow: inset 0 0 0 2px #6b2205;
  overflow: hidden;
}
#reels svg {
  display: block;
  width: 72px;
  height: 504px;
  margin: 20px auto 0;
}
#talk { margin: 0; }
#go {
  height: 48px;
  border: 0;
  border-radius: 24px;
  background: #16205e;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const reels = document.querySelector('#reels');
const talk = document.querySelector('#talk');
const go = document.querySelector('#go');
const names = ['해', '우산', '귤', '달', '산'];
// 1초에 지나가는 그림 수. 뒤로 갈수록 빨라요
const speeds = [2.5, 3.2, 4];
const spots = [0, 1, 2];
let stopped = 3;
let wins = 0;
let last;

// 띠의 양 끝에는 반대쪽 끝 그림을 하나씩 더 둬요
const strip = [4, 0, 1, 2, 3, 4, 0].map((pic, i) =>
  \`<use href="#pic\${pic}" y="\${i * 60}" width="60" height="60"/>\`).join('');
reels.innerHTML =
  \`<div><svg viewBox="0 0 60 420">\${strip}</svg></div>\`.repeat(3);

function render() {
  [...reels.children].forEach((reel, i) => {
    reel.firstChild.style.translate = \`0 \${(spots[i] + 1) * -72}px\`;
  });
  go.textContent = stopped === 3 ? '돌리기' : \`\${stopped + 1}번 멈추기\`;
}

function loop(time) {
  const dt = Math.min(time - last, 50) / 1000;
  last = time;
  for (let i = stopped; i < 3; i++) spots[i] = (spots[i] + speeds[i] * dt) % 5;
  render();
  if (stopped < 3) requestAnimationFrame(loop);
}

go.addEventListener('click', () => {
  if (stopped === 3) {
    stopped = 0;
    last = performance.now();
    talk.textContent = '왼쪽부터 멈춰요.';
    requestAnimationFrame(loop);
    return;
  }
  spots[stopped] = Math.round(spots[stopped]) % 5;
  stopped += 1;
  render();
  if (stopped < 3) return;
  const won = new Set(spots).size === 1;
  wins += won;
  const shown = spots.map((spot) => names[spot]).join(', ');
  talk.textContent = \`\${shown}. \${won ? \`\${wins}번째 이겼어요!\` : '졌어요.'}\`;
});
render();`,
    act: "spots.splice(0, 3, 2, 2, 1.62); stopped = 2; render(); talk.textContent = '왼쪽부터 멈춰요.'",
    see: ['op-remainder', 'math-round', 'set', 'request-animation-frame', 'html:svg-symbol', 'html:svg-use', 'css:overflow', 'make-roulette'],
    kw: '슬롯머신 slot machine 릴 과일 그림 맞추기 잭팟 돌리기 멈추기 운 타이밍 게임 만들기 세 칸',
  },
  {
    id: 'make-coin-flip', name: '동전 던지기', ko: '세 번 이어 맞히기', cat: 'play', lv: 2, kind: 'make',
    easy: '앞과 뒤 가운데 하나를 고르면 동전이 빙글빙글 돌아요. 열 번 안에 세 번을 이어서 맞히면 이기고, 열 번을 다 쓰면 져요.',
    pro: '맞히면 O, 틀리면 X 를 글자 하나에 이어 붙여요. 기억하는 것은 그것뿐이에요. OOO 로 끝나면 이긴 것이고, 열 글자가 되면 다 쓴 것이에요. 어느 면인지는 던지기 전에 뽑아 두고, 앞이면 다섯 바퀴, 뒤면 다섯 바퀴 반이 되는 각도까지 돌려요. 동전은 앞면과 뒷면을 겹쳐 놓은 것이고, 뒷면은 미리 반 바퀴 돌려 뒀어요. finished 를 기다렸다가 결과를 적어서 동전이 서기 전에 답이 새지 않아요.',
    tips: ['앞이 다섯 번 이어 나왔어도 다음은 반반이에요. 동전은 앞서 나온 것을 기억하지 않아요.', '열 번 안에 세 번을 이어 맞힐 셈은 1024 가운데 520 이에요. 이기는 판이 반을 조금 넘어요.', '도는 동안 또 누르면 두 번 던져져 결과가 엉켜요. flying 이 true 인 동안은 못 본 체해요.'],
    html: `<section class="toss">
  <div id="air">
    <div id="coin"><b>앞</b><b>뒤</b></div>
  </div>
  <p id="dots"></p>
  <button value="앞">앞</button>
  <button value="뒤">뒤</button>
  <p id="talk" role="status">어느 쪽이 나올까요?</p>
</section>`,
    css: `.toss {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  width: 300px;
  text-align: center;
}
.toss p { margin: 0; }
#air {
  grid-column: 1 / -1;
  padding: 34px 0 10px;
  border-radius: 16px 16px 0 0;
  background: linear-gradient(#0000 80%, #5d7a3f 0) #bfe3f5;
  overflow: hidden;
  perspective: 500px;
}
#coin {
  width: 92px;
  height: 92px;
  margin: auto;
  transform-style: preserve-3d;
}
#coin b {
  position: absolute;
  inset: 0;
  border: 5px solid #b9811a;
  border-radius: 50%;
  background: radial-gradient(#ffe08a 56%, #c98f22 58% 62%, #ffd65a 64%);
  color: #6b4300;
  font-size: 36px;
  line-height: 82px;
  backface-visibility: hidden;
}
#coin b + b { rotate: x 180deg; }
#dots {
  grid-column: 1 / -1;
  font: 700 20px/1.2 ui-monospace, monospace;
  letter-spacing: 8px;
}
.toss button {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-size: 17px;
  font-weight: 700;
}
#talk { grid-column: 1 / -1; }`,
    code: `const coin = document.querySelector('#coin');
const dots = document.querySelector('#dots');
const talk = document.querySelector('#talk');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
// 맞히면 O, 틀리면 X 를 이어 붙여요. 몇 번 남았는지도 여기서 나와요
let log = '';
let flying = false;

const isWon = () => log.endsWith('OOO');
const isOver = () => isWon() || log.length === 10;

function render(note) {
  dots.textContent = log.padEnd(10, '·');
  const end = isWon() ? '세 번 이어 맞혔어요. 이겼어요!' : '다 던졌어요. 졌어요.';
  talk.textContent = isOver() ? end : note;
}

async function toss(guess) {
  if (flying) return;
  flying = true;
  // 끝난 판에서 누르면 새 판이에요
  if (isOver()) log = '';
  render('빙글빙글 도는 중이에요.');
  const side = Math.random() < 0.5 ? '앞' : '뒤';
  const turn = side === '앞' ? 0 : 180;
  await coin.animate({
    rotate: \`x \${1800 + turn}deg\`,
    translate: ['0', '0 -34px', '0'],
  }, calm.matches ? 1 : 900).finished;
  coin.style.rotate = \`x \${turn}deg\`;
  log += side === guess ? 'O' : 'X';
  render(\`\${side}! \${side === guess ? '맞혔어요.' : '틀렸어요.'}\`);
  flying = false;
}

document.querySelectorAll('.toss button').forEach((button) => {
  button.addEventListener('click', () => toss(button.value));
});
render('어느 쪽이 나올까요?');`,
    act: "log = 'XOXOO'; render('앞! 맞혔어요.'); coin.style.rotate = 'x 28deg'; coin.style.translate = '0 -14px'",
    see: ['math-random', 'animation-finished', 'string-pad-start', 'css:backface-visibility', 'css:perspective', 'make-dice', 'make-monte-carlo'],
    kw: '동전 뒤집기 앞뒤 앞면 뒷면 코인 플립 coin flip toss 확률 반반 운 3D 돌리기 결정하기 게임 만들기',
  },
  {
    id: 'make-catch-falling', name: '떨어지는 귤 받기', ko: '바구니로 열다섯 개', cat: 'play', lv: 2, kind: 'make',
    easy: '나무에서 떨어지는 귤을 바구니로 받아요. 끌거나 좌우 화살표로 움직여요. 열다섯 개를 받으면 이기고, 세 개를 놓치면 져요.',
    pro: '떨어지는 귤은 모두 배열 하나에 있어요. 받았는지는 귤이 바구니 높이에 닿은 순간 한 번만 봐요. 그때 가로로 가까우면 받은 것이고 아니면 놓친 것이에요. 어느 쪽이든 그 귤은 배열과 화면에서 함께 지워서 두 번 세지 않아요. 받을수록 빨리 떨어지고 자주 떨어지게 받은 수(caught)를 빠르기와 틈에 섞었어요.',
    tips: ['바구니의 자리는 하나(x)뿐이고, 화살표와 손가락이 그것을 같이 바꿔요. 자리를 따로 두면 바구니가 둘 사이를 튀어 다녀요.', '귤을 지울 때 요소만 없애고 배열에 남기면, 안 보이는 귤이 땅에 닿아 놓친 것으로 세요.', '끌 자리에는 touch-action: none 을 줘요. 없으면 손가락을 옆으로 밀 때 화면이 굴러가 끌기가 끊겨요.'],
    html: `<section class="catch">
  <div id="field"><b id="basket"></b></div>
  <p id="talk" role="status">바구니로 귤을 받아요.</p>
  <button id="go">시작</button>
</section>`,
    css: `.catch {
  display: grid;
  grid-template-columns: 1fr 84px;
  gap: 8px;
  align-items: center;
  width: 300px;
}
#field {
  position: relative;
  grid-column: 1 / -1;
  height: 184px;
  border-radius: 14px;
  background:
    radial-gradient(circle, #2f7d4f 60%, #0000 63%) 0 -26px / 50px 50px
      repeat-x,
    radial-gradient(circle, #24633e 60%, #0000 63%) 25px -14px / 50px 44px
      repeat-x,
    linear-gradient(#0000 164px, #b98a5a 0) #cfeaf7;
  overflow: hidden;
  touch-action: none;
}
#field * {
  position: absolute;
  pointer-events: none;
}
#field i {
  top: 12px;
  width: 24px;
  height: 22px;
  margin-left: -12px;
  border-radius: 50%;
  background:
    radial-gradient(circle at 50% 8%, #2f7d4f 3px, #0000 4px),
    radial-gradient(circle at 35% 35%, #ffb066, #f76707 70%);
}
#basket {
  top: 142px;
  width: 64px;
  height: 30px;
  margin-left: -32px;
  background:
    linear-gradient(#5c3310 6px, #0000 0),
    repeating-linear-gradient(90deg, #a0632a 0 6px, #7d4a1b 6px 8px);
  clip-path: polygon(0 0, 100% 0, 86% 100%, 14% 100%);
  translate: 150px;
}
#talk { margin: 0; }
#go {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const field = document.querySelector('#field');
const basket = document.querySelector('#basket');
const talk = document.querySelector('#talk');
const held = new Set();
let fruits = [];
let x = 150, last = 0, caught, missed, wait, frame;

function add() {
  const el = field.appendChild(document.createElement('i'));
  const fruit = { el, x: 20 + Math.random() * 260, y: 0 };
  el.style.left = \`\${fruit.x}px\`;
  fruits.push(fruit);
  wait = 1.1 - caught * 0.03;
}

function remove(list) {
  list.forEach(({ el }) => el.remove());
  fruits = fruits.filter((fruit) => !list.includes(fruit));
}

function loop(time) {
  const dt = Math.min(time - last, 40) / 1000;
  last = time;
  const way = held.has('ArrowRight') - held.has('ArrowLeft');
  x = Math.min(268, Math.max(32, x + way * 320 * dt));
  basket.style.translate = \`\${x}px\`;
  wait -= dt;
  if (wait < 0) add();
  for (const fruit of fruits) fruit.y += (90 + caught * 7) * dt;
  for (const { el, y } of fruits) el.style.translate = \`0 \${y}px\`;
  // 바구니 높이에 닿은 귤만 봐요
  const landed = fruits.filter(({ y }) => y > 124);
  const hits = landed.filter((fruit) => Math.abs(fruit.x - x) < 38);
  remove(landed);
  caught += hits.length;
  missed += landed.length - hits.length;
  const end = caught > 14 ? ' 이겼어요!' : missed > 2 ? ' 졌어요.' : '';
  const text = \`\${caught}개 받고 \${missed}개 놓쳤어요.\${end}\`;
  if (talk.textContent !== text) talk.textContent = text;
  if (!end) frame = requestAnimationFrame(loop);
}
field.addEventListener('pointermove', (event) => { x = event.offsetX; });
document.addEventListener('keydown', ({ key }) => held.add(key));
document.addEventListener('keyup', ({ key }) => held.delete(key));
document.querySelector('#go').addEventListener('click', () => {
  cancelAnimationFrame(frame);
  remove(fruits);
  [caught, missed, wait] = [0, 0, 0];
  frame = requestAnimationFrame(loop);
});`,
    act: "[caught, missed] = [8, 1]; for (const [fx, y] of [[60, 34], [118, 88], [176, 60], [236, 12]]) { add(); Object.assign(fruits.at(-1), { x: fx, y }); fruits.at(-1).el.style.left = `${fx}px`; fruits.at(-1).el.style.translate = `0 ${y}px` } basket.style.translate = '124px'; talk.textContent = '8개 받고 1개 놓쳤어요.'",
    see: ['key-hold', 'event-pointer', 'request-animation-frame', 'array-filter', 'css:touch-none', 'make-dodge', 'make-breakout'],
    kw: '떨어지는 물건 받기 과일 받기 바구니 게임 캐치 catch game 귤 따기 받기 놀이 방향키 게임 만들기',
  },
  {
    id: 'make-dodge', name: '눈덩이 피하기', ko: '이십 초 버티기', cat: 'play', lv: 3, kind: 'make',
    easy: '사방에서 날아오는 눈덩이를 피해요. 끌거나 화살표 네 개로 움직여요. 이십 초를 버티면 이기고, 한 번이라도 맞으면 져요.',
    pro: '눈덩이는 판 밖의 둥근 테두리 어딘가에서 나와 그때 내가 있는 쪽으로 날아와요. Math.atan2 로 그쪽 각도를 재고, 코사인과 사인으로 가로 빠르기와 세로 빠르기를 나눠 가져요. 나와 눈덩이는 모두 자리와 빠르기를 가진 같은 꼴이라 한 반복문이 함께 움직여요. 맞았는지는 두 가운데 점 사이의 거리(Math.hypot)로 봐요. 그림이 둥그니 네모로 재는 것보다 억울한 일이 적어요.',
    tips: ['화살표 둘을 함께 누르면 비스듬히 가면서 1.4배쯤 빨라져요. 방향의 길이로 나눠 주면 어느 쪽으로든 같은 빠르기예요.', '손가락 바로 밑에 사람을 두면 가려서 안 보여요. 가리킨 곳보다 조금 위에 세워요.', '맞았다고 보는 거리는 그림보다 조금 짧게 잡아요. 스치기만 해도 지면 억울해요.'],
    html: `<section class="dodge">
  <div id="field"><b id="me"></b></div>
  <p id="talk" role="status">눈덩이를 피해요.</p>
  <button id="go">시작</button>
</section>`,
    css: `.dodge {
  display: grid;
  grid-template-columns: 1fr 84px;
  gap: 8px;
  align-items: center;
  width: 300px;
}
#field {
  position: relative;
  grid-column: 1 / -1;
  height: 190px;
  border-radius: 14px;
  background: linear-gradient(#26406e, #5b7fb5);
  overflow: hidden;
  touch-action: none;
}
#field * {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
#me {
  inset: -14px auto auto -11px;
  width: 22px;
  height: 28px;
  background:
    radial-gradient(circle at 7px 18px, #16205e 1.5px, #0000 2px),
    radial-gradient(circle at 15px 18px, #16205e 1.5px, #0000 2px),
    linear-gradient(#ff6b4a 11px, #fff 0 14px, #ffd9b8 0);
  translate: 150px 95px;
}
#field i {
  inset: -8px auto auto -8px;
  width: 16px;
  height: 16px;
  background: radial-gradient(circle at 35% 35%, #fff 40%, #c7d6ee);
}
#talk { margin: 0; }
#go {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const field = document.querySelector('#field');
const talk = document.querySelector('#talk');
const held = new Set();
const me = { el: document.querySelector('#me'), x: 150, y: 95 };
let balls = [], left, last, frame;
const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
// 판 밖 둥근 테두리에서 지금 내가 있는 쪽으로 던져요
function add() {
  const el = field.appendChild(document.createElement('i'));
  const from = Math.random() * Math.PI * 2;
  const [x, y] = [150 + Math.cos(from) * 190, 95 + Math.sin(from) * 190];
  const to = Math.atan2(me.y - y, me.x - x);
  balls.push({ el, x, y, vx: Math.cos(to) * 95, vy: Math.sin(to) * 95 });
}

function loop(time) {
  const dt = Math.min(time - last, 40) / 1000;
  last = time;
  left -= dt;
  if (balls.length < (20 - left) * 2.5) add();
  const x = held.has('ArrowRight') - held.has('ArrowLeft');
  const y = held.has('ArrowDown') - held.has('ArrowUp');
  const speed = 150 / (Math.hypot(x, y) || 1);
  Object.assign(me, { vx: x * speed, vy: y * speed });
  for (const one of [me, ...balls]) {
    one.x += one.vx * dt;
    one.y += one.vy * dt;
    one.el.style.translate = \`\${one.x}px \${one.y}px\`;
  }
  [me.x, me.y] = [clamp(me.x, 11, 289), clamp(me.y, 14, 176)];
  const isHit = balls.some((b) => Math.hypot(b.x - me.x, b.y - me.y) < 17);
  const end = isHit ? '맞았어요. 졌어요.' : left < 0 ? '버텼어요! 이겼어요.' : '';
  const text = end || \`\${Math.ceil(left)}초 남았어요.\`;
  if (talk.textContent !== text) talk.textContent = text;
  if (!end) frame = requestAnimationFrame(loop);
}
field.addEventListener('pointermove', ({ offsetX, offsetY }) => {
  [me.x, me.y] = [offsetX, offsetY - 30];
});
document.addEventListener('keydown', (event) => {
  if (event.key.startsWith('Arrow')) event.preventDefault();
  held.add(event.key);
});
document.addEventListener('keyup', ({ key }) => held.delete(key));
document.querySelector('#go').addEventListener('click', () => {
  cancelAnimationFrame(frame);
  balls.forEach(({ el }) => el.remove());
  [balls, left, last] = [[], 20, performance.now()];
  frame = requestAnimationFrame(loop);
});`,
    act: "Object.assign(me, { x: 150, y: 110 }); me.el.style.translate = '150px 110px'; for (const [x, y] of [[62, 40], [98, 132], [214, 62], [246, 148], [180, 24], [30, 96]]) { add(); balls.at(-1).el.style.translate = `${x}px ${y}px` } talk.textContent = '12초 남았어요.'",
    see: ['key-hold', 'math-trig', 'math-hypot', 'event-pointer', 'css:touch-none', 'make-catch-falling', 'make-snake'],
    kw: '피하기 게임 dodge 똥피하기 총알 피하기 탄막 버티기 생존 눈싸움 장애물 충돌 검사 방향키 게임 만들기',
  },
  {
    id: 'make-balloon-pop', name: '풍선 터뜨리기', ko: '날아가기 전에 누르기', cat: 'play', lv: 2, kind: 'make',
    easy: '떠오르는 풍선을 누르거나 풍선에 적힌 숫자 키로 터뜨려요. 스무 개를 터뜨리면 이기고, 다섯 개가 하늘로 날아가면 져요.',
    pro: '풍선은 배열도 높이 셈도 없이 animate() 한 번으로 떠올라요. 끝까지 올라가면 finish 가 와서 놓친 것으로 치고, 그 전에 누르면 pause() 로 세워 터뜨려요. 다 터진 뒤 cancel() 로 되돌리면 finish 가 오지 않아서 놓친 것으로 세지 않아요. 누른 것은 click 이 아니라 pointerdown 으로 받아요. click 은 뗄 때 오는데, 그사이 풍선이 손가락 밑을 벗어나기도 해요.',
    tips: ['움직이는 것을 Tab 으로 쫓아가기는 어려워요. 풍선마다 숫자를 적어 두면 자판으로도 겨룰 수 있어요.', '터지는 0.2초 동안 또 누르면 두 개로 세요. 멈춘 풍선(paused)은 못 본 체해요.', '다른 탭을 보는 동안에도 animate() 의 시간은 흘러요. 돌아오면 놓친 풍선이 늘어 있을 수 있어요.'],
    html: `<section class="party">
  <div id="field">
    <button>1</button>
    <button>2</button>
    <button>3</button>
    <button>4</button>
    <button>5</button>
  </div>
  <p id="talk" role="status">풍선을 터뜨려요.</p>
  <button id="go">시작</button>
</section>`,
    css: `.party {
  display: grid;
  grid-template-columns: 1fr 84px;
  gap: 8px;
  align-items: center;
  width: 300px;
}
#field {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: repeat(5, 48px);
  justify-content: space-evenly;
  height: 190px;
  padding-top: 190px;
  border-radius: 14px;
  box-sizing: border-box;
  background:
    radial-gradient(70px 30px at 20% 78%, #fff 98%, #0000),
    radial-gradient(90px 40px at 84% 34%, #fff 98%, #0000),
    linear-gradient(#8ecdf0, #dff3fb);
  overflow: hidden;
}
#field button {
  --color: #c92a2a;
  position: relative;
  height: 60px;
  padding: 0;
  border: 0;
  border-radius: 50% 50% 50% 50% / 44% 44% 56% 56%;
  background: radial-gradient(circle at 32% 26%, #fff9 6px, #0000 9px)
    var(--color);
  color: #fff;
  font: 700 19px/1 system-ui, sans-serif;
  touch-action: manipulation;
}
#field button::after {
  position: absolute;
  inset: 100% auto auto 50%;
  height: 16px;
  border-left: 2px solid #5b6478;
  content: '';
}
#field button:nth-child(2) { --color: #a14a00; }
#field button:nth-child(3) { --color: #2b6e3f; }
#field button:nth-child(4) { --color: #2f55c4; }
#field button:nth-child(5) { --color: #8a37a6; }
#talk { margin: 0; }
#go {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #16205e;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const field = document.querySelector('#field');
const talk = document.querySelector('#talk');
const balloons = [...field.children];
let popped, missed;

const clear = () => field.getAnimations({ subtree: true })
  .forEach((move) => move.cancel());

function render() {
  const end = popped > 19 ? ' 이겼어요!' : missed > 4 ? ' 졌어요.' : '';
  talk.textContent = \`\${popped}개 터뜨리고 \${missed}개 놓쳤어요.\${end}\`;
  if (end) clear();
}

// 터뜨릴수록 빨리 떠올라요
function fly(balloon) {
  const rise = balloon.animate({ translate: ['0 0', '0 -275px'] }, {
    delay: Math.random() * 1500,
    duration: 4800 - popped * 110,
  });
  rise.onfinish = () => {
    missed += 1;
    fly(balloon);
    render();
  };
}

function pop(balloon) {
  const [rise] = balloon?.getAnimations() ?? [];
  // 터지는 중이거나 아직 땅 밑에 있으면 못 본 체해요
  if (rise?.playState !== 'running') return;
  if (!(rise.effect.getComputedTiming().progress > 0.05)) return;
  rise.pause();
  popped += 1;
  balloon.animate({ scale: 1.7, opacity: 0 }, 200).onfinish = () => {
    rise.cancel();
    fly(balloon);
  };
  render();
}

for (const type of ['pointerdown', 'click'])
  field.addEventListener(type, ({ target }) => pop(target));
document.addEventListener('keydown', ({ key }) => pop(balloons[key - 1]));
document.querySelector('#go').addEventListener('click', () => {
  clear();
  [popped, missed] = [0, 0];
  balloons.forEach(fly);
  render();
});`,
    act: "['-96px', '-168px', '-44px', '-130px', '-76px'].forEach((y, i) => { balloons[i].style.translate = `0 ${y}` }); talk.textContent = '7개 터뜨리고 1개 놓쳤어요.'",
    see: ['element-animate', 'animation-finished', 'animation-control', 'event-pointer', 'make-whack-a-mole', 'make-catch-falling', 'make-firework'],
    kw: '풍선 터트리기 balloon pop 누르기 게임 클릭 게임 터치 게임 반응 숫자 키 떠오르는 풍선 게임 만들기',
  },
  {
    id: 'make-color-quiz', name: '다른 색 찾기', ko: '조금 더 밝은 칸 하나', cat: 'play', lv: 2, kind: 'make',
    easy: '색이 똑같아 보이는 칸들 가운데 조금 더 밝은 하나를 찾아 눌러요. 단계마다 6초예요. 열 단계를 넘기면 이기고, 틀리거나 늦으면 져요.',
    pro: '색은 oklch() 로 만들어요. 첫 수가 눈에 보이는 밝기라서, 색상(hue)을 무엇으로 뽑든 밝기 차이가 비슷하게 느껴져요. hsl() 로 하면 노랑과 파랑에서 어렵기가 크게 달라져요. 단추 스물다섯 개는 처음에 다 만들어 두고, 단계마다 쓸 만큼만 보여 줘요. 남은 시간은 막대의 animate() 하나가 맡아요. 줄어드는 그림이면서 시계라서 setTimeout 이 따로 없고, 다음 단계로 갈 때 cancel() 만 하면 돼요.',
    tips: ['색상이 아니라 밝기로 가르면 빨강과 초록을 잘 못 가리는 사람도 할 수 있어요.', '화면이 어둡거나 푸르게 바꿔 주는 설정이 켜져 있으면 훨씬 어려워요. 밝기 차이를 너무 작게 잡지 않아요.', '졌을 때는 답이 어디였는지 테두리로 보여 줘요. 안 보여 주면 억울하기만 해요.'],
    html: `<section class="shade">
  <div id="board"></div>
  <p id="talk" role="status">시작을 누르면 시간이 가요.</p>
  <div class="time"><i id="bar"></i></div>
  <button id="go">시작</button>
</section>`,
    css: `.shade {
  display: grid;
  grid-template: 1fr auto auto / 212px 1fr;
  gap: 10px 12px;
  width: 312px;
}
#board {
  --n: 2;
  display: grid;
  grid-row: span 3;
  grid-template-columns: repeat(var(--n), 1fr);
  gap: 3px;
  height: 212px;
  border-radius: 10px;
  background: #eef0f6;
}
#board button {
  padding: 0;
  border: 0;
  border-radius: 8px;
  touch-action: manipulation;
}
#board [hidden] { display: none; }
#board .odd { outline: 4px solid #16205e; }
#board button:focus-visible {
  outline: 3px solid #16205e;
  outline-offset: 1px;
}
#talk {
  align-self: center;
  margin: 0;
  font-weight: 700;
  word-break: keep-all;
}
.time {
  height: 10px;
  border-radius: 5px;
  background: #d5d9e4;
  overflow: hidden;
}
#bar {
  display: block;
  height: 100%;
  background: #c2410c;
  transform-origin: left;
}
#go {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const board = document.querySelector('#board');
const talk = document.querySelector('#talk');
const bar = document.querySelector('#bar');
board.innerHTML = '<button hidden></button>'.repeat(25);
const cells = [...board.children];
let level, n, odd, timer;

function next() {
  level += 1;
  n = Math.min(level + 1, 5);
  odd = Math.floor(Math.random() * n * n);
  const hue = Math.random() * 360;
  board.style.setProperty('--n', n);
  cells.forEach((cell, i) => {
    // 단계가 오를수록 밝기 차이가 15% 에서 3% 로 줄어요
    const light = i === odd ? 76 - level * 1.3 : 60;
    cell.style.background = \`oklch(\${light}% 0.12 \${hue})\`;
    cell.hidden = i >= n * n;
    cell.ariaLabel = \`\${i + 1}번 칸\`;
    cell.className = '';
  });
  talk.textContent = \`\${level}단계\`;
  timer?.cancel();
  timer = bar.animate({ scale: ['1 1', '0 1'] }, 6000);
  timer.onfinish = () => end('늦었어요. 졌어요.');
}

function end(text) {
  timer.cancel();
  cells[odd].className = 'odd';
  talk.textContent = text;
}

function press(i) {
  if (timer?.playState !== 'running') return;
  if (i !== odd) end('틀렸어요. 졌어요.');
  else if (level < 10) next();
  else end('열 단계를 넘겼어요!');
}
cells.forEach((cell, i) => cell.addEventListener('click', () => press(i)));
document.addEventListener('keydown', (event) => {
  const far = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -n, ArrowDown: n };
  if (!far[event.key]) return;
  event.preventDefault();
  cells[cells.indexOf(document.activeElement) + far[event.key]]?.focus();
});
document.querySelector('#go').addEventListener('click', () => {
  level = 0;
  next();
});`,
    act: "level = 3; next(); timer.cancel(); board.style.setProperty('--n', 5); cells.forEach((cell, i) => { cell.style.background = `oklch(${i === 13 ? 71 : 60}% 0.12 165)`; }); bar.style.width = '58%'",
    see: ['element-animate', 'animation-control', 'style-set-property', 'css:fn-oklch', 'css:fn-hsl', 'css:vs-hsl-oklch', 'make-reaction'],
    kw: '색깔 찾기 색 구별 색감 테스트 틀린 색 다른 색 하나 찾기 눈썰미 밝기 시간 제한 게임 만들기 hue',
  },
  {
    id: 'make-capital-quiz', name: '수도 맞히기', ko: '국기 보고 고르기', cat: 'play', lv: 2, kind: 'make',
    easy: '국기와 나라 이름을 보고 수도를 고르는 퀴즈예요. 고르면 맞았는지 알려 주고 다음 나라로 넘어가요. 두 번 틀리면 지고, 여덟 나라를 다 지나면 이겨요.',
    pro: '나라마다 이름, 수도, 국기 색을 한 줄에 적은 표가 문제은행이에요. 틀린 보기를 따로 적지 않고, 다른 나라의 수도에서 셋을 뽑아 섞어요. 그래서 표에 한 줄만 더하면 문제도 보기도 함께 늘어요. 국기는 색 띠를 나란히 놓은 linear-gradient 예요. 다음 색이 시작하는 자리를 0 으로 적으면 앞 색이 끝난 자리에서 바로 시작해서, 두 색이 번지지 않고 딱 나뉘어요.',
    tips: ['맞았는지는 단추의 글자가 아니라 몇 번째를 골랐는지로 봐요. 글자를 견주면 띄어쓰기 하나에도 틀려 버려요.', '국기마다 가로세로 비율이 달라요. 여기서는 모두 3:2 로 그렸으니, 진짜 국기가 필요하면 나라마다 정한 비율과 색을 찾아봐요.', '답이 코드에 그대로 들어 있어요. 점수가 중요한 시험이라면 채점은 서버에서 해요.'],
    html: `<section class="quiz">
  <div id="flag" role="img" aria-label="국기"></div>
  <h3 id="ask"></h3>
  <div id="choices">
    <button></button>
    <button></button>
    <button></button>
    <button></button>
  </div>
  <p id="talk" role="status"></p>
  <button id="again">처음부터</button>
</section>`,
    css: `.quiz {
  display: grid;
  grid-template-columns: 1fr 92px;
  gap: 8px;
  align-items: center;
  width: 300px;
}
#flag {
  justify-self: center;
  grid-column: 1 / -1;
  width: 102px;
  height: 68px;
  border: 1px solid #9aa1b2;
  border-radius: 4px;
}
#ask {
  grid-column: 1 / -1;
  margin: 0;
  font-size: 18px;
  text-align: center;
}
#choices {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.quiz button {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
  font-weight: 700;
  touch-action: manipulation;
}
#talk {
  margin: 0;
  min-height: 48px;
  word-break: keep-all;
}
.quiz #again {
  background: #16205e;
  color: #fff;
}`,
    code: `const flag = document.querySelector('#flag');
const ask = document.querySelector('#ask');
const talk = document.querySelector('#talk');
const buttons = document.querySelectorAll('#choices button');
const lands = [
  ['프랑스', '파리', 'to right, #0050a4 33%, #fff 0 67%, #ef4135 0'],
  ['이탈리아', '로마', 'to right, #008c45 33%, #fff 0 67%, #cd212a 0'],
  ['아일랜드', '더블린', 'to right, #169b62 33%, #fff 0 67%, #ff883e 0'],
  ['나이지리아', '아부자', 'to right, #008751 33%, #fff 0 67%, #008751 0'],
  ['페루', '리마', 'to right, #d91023 33%, #fff 0 67%, #d91023 0'],
  ['독일', '베를린', '#000 33%, #d00 0 67%, #fc0 0'],
  ['네덜란드', '암스테르담', '#ae1c28 33%, #fff 0 67%, #21468b 0'],
  ['폴란드', '바르샤바', '#fff 50%, #dc143c 0'],
];
let queue, choices, wrong;

function shuffled(list) {
  const bag = [...list];
  const take = () => bag.splice(Math.floor(Math.random() * bag.length), 1)[0];
  return list.map(take);
}

function show(note) {
  const isOver = wrong > 1 || !queue.length;
  const end = wrong > 1 ? '두 번 틀렸어요. 졌어요.' : '다 지났어요. 이겼어요!';
  talk.textContent = isOver ? \`\${note} \${end}\` : note;
  choices = [];
  if (isOver) return;
  const [now] = queue;
  const others = shuffled(lands).filter((land) => land !== now).slice(0, 3);
  choices = shuffled([now, ...others]);
  ask.textContent = \`\${now[0]}의 수도는?\`;
  flag.style.background = \`linear-gradient(\${now[2]})\`;
  buttons.forEach((button, i) => { button.textContent = choices[i][1]; });
}

function pick(i) {
  if (!choices[i]) return;
  const isRight = choices[i] === queue[0];
  const [land, city] = queue.shift();
  if (!isRight) wrong += 1;
  show(\`\${isRight ? '맞아요!' : '아니에요.'} \${land}, \${city}.\`);
}
function start() {
  [queue, wrong] = [shuffled(lands), 0];
  show('어디일까요?');
}
buttons.forEach((button, i) => button.addEventListener('click', () => pick(i)));
document.querySelector('#again').addEventListener('click', start);
start();`,
    act: "queue = [lands[0], lands[2]]; wrong = 0; show('맞아요! 독일, 베를린.')",
    see: ['array-splice', 'destructuring-array', 'css:fn-linear-gradient', 'css:fn-gradient-stops', 'make-quiz', 'make-shuffle', 'make-memory-cards'],
    kw: '수도 퀴즈 나라 이름 국기 맞히기 세계 지리 사회 공부 객관식 보기 네 개 문제 은행 게임 만들기 flag',
  },
  {
    id: 'make-lotto', name: '여섯 수 뽑기', ko: '내 수와 몇 개 맞나', cat: 'play', lv: 2, kind: 'make',
    easy: '1부터 45까지에서 수 여섯 개를 뽑아 내 수와 견줘요. 세 개 이상 맞으면 이긴 판이에요. 천 판을 한꺼번에 뽑아 얼마나 드문지 볼 수 있어요.',
    pro: '수를 Set 에 넣으며 여섯 개가 찰 때까지 뽑아요. 이미 나온 수는 넣어도 늘지 않아서 겹쳤는지 따로 볼 필요가 없어요. 판마다 몇 개가 맞았는지 세어, counts 에서 그 번호의 칸을 하나 늘려요. 여섯 수를 고르는 길은 8,145,060가지예요. 세 개 이상 맞는 판은 마흔두 판에 하나쯤이고, 여섯이 다 맞는 판은 팔백만 판에 하나쯤이에요. 천 판을 거듭 뽑을수록 막대가 이 비율에 가까워져요.',
    tips: ['앞에 안 나온 수가 이번에 나올 것 같아도 그렇지 않아요. 판마다 처음부터 다시 뽑으니 앞의 판과 이어지지 않아요.', 'sort() 를 그냥 부르면 글자로 견줘서 10 이 9 보다 앞에 와요. 수는 (a, b) => a - b 를 줘요.', '상품이 걸린 추첨이라면 Math.random() 대신 crypto.getRandomValues() 를 써요. 짐작하기가 훨씬 어려워요.'],
    html: `<section class="draw">
  <p>내 수</p>
  <div class="balls" id="mine"></div>
  <p>뽑은 수</p>
  <div class="balls" id="drawn"></div>
  <div class="buttons">
    <button value="1">한 판</button>
    <button value="1000">천 판</button>
    <button id="again">내 수 바꾸기</button>
  </div>
  <div id="chart"></div>
  <p id="talk" role="status"></p>
</section>`,
    css: `.draw {
  display: grid;
  grid-template-columns: 52px 1fr;
  gap: 6px 4px;
  align-items: center;
  width: 306px;
}
.draw p { margin: 0; }
.balls {
  display: grid;
  grid-template-columns: repeat(6, 36px);
  gap: 5px;
  height: 36px;
}
.balls b {
  border-radius: 50%;
  background: #e4e7ef;
  line-height: 36px;
  text-align: center;
}
.balls .hit { background: #ffc83d; }
.buttons {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: 1fr 1fr 1.5fr;
  gap: 6px;
}
.buttons button {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
#chart {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;
  align-items: end;
  height: 74px;
}
#chart b {
  border-top: calc(var(--share) * 52px) solid #ff9d7a;
  font-size: 13px;
  text-align: center;
}
.draw #talk { grid-column: 1 / -1; }`,
    code: `const chart = document.querySelector('#chart');
const talk = document.querySelector('#talk');
let mine, drawn, counts;

function draw() {
  const picked = new Set();
  while (picked.size < 6) picked.add(Math.floor(Math.random() * 45) + 1);
  return [...picked].sort((a, b) => a - b);
}

const sum = (list) => list.reduce((all, one) => all + one, 0);
const balls = (list, other) => list.map((number) =>
  \`<b class="\${other.includes(number) ? 'hit' : ''}">\${number}</b>\`).join('');

function render() {
  document.querySelector('#mine').innerHTML = balls(mine, drawn);
  document.querySelector('#drawn').innerHTML = balls(drawn, mine);
  // 가장 많이 나온 것을 1 로 두고 막대의 높이를 정해요
  chart.replaceChildren(...counts.map((count, i) => {
    const bar = document.createElement('b');
    bar.style.setProperty('--share', count / Math.max(...counts, 1));
    bar.textContent = \`\${i}개\`;
    bar.title = \`\${count}판\`;
    return bar;
  }));
  const won = sum(counts.slice(3));
  talk.textContent = \`\${sum(counts)}판 가운데 \${won}판 이겼어요.\`;
}

function play(times) {
  for (let i = 0; i < times; i++) {
    drawn = draw();
    counts[drawn.filter((number) => mine.includes(number)).length] += 1;
  }
  render();
}

function start() {
  [mine, drawn, counts] = [draw(), [], Array(7).fill(0)];
  render();
}
document.querySelectorAll('.buttons [value]').forEach((button) => {
  button.addEventListener('click', () => play(Number(button.value)));
});
document.querySelector('#again').addEventListener('click', start);
start();`,
    act: "mine = [4, 11, 19, 27, 33, 42]; play(1000); drawn = [7, 11, 20, 27, 33, 45]; render()",
    see: ['set', 'array-sort', 'why-sort-number', 'get-random-values', 'make-random-int', 'make-monte-carlo', 'make-bingo'],
    kw: '로또 번호 생성기 lotto 복권 추첨 번호 뽑기 당첨 확률 무작위 숫자 겹치지 않게 뽑기 시뮬레이션',
  },
  {
    id: 'make-starfield', name: '별 사이 날기', ko: '스쳐 지나가는 별', cat: 'play', lv: 3, kind: 'make',
    easy: '별이 한가운데에서 나와 점점 빨라지며 화면 밖으로 스쳐 가요. 막대로 빠르기를 바꾸고, 단추로 멈춰요.',
    pro: '별마다 가로(x), 세로(y), 멀리 있는 정도(z)를 가져요. 화면의 자리는 x 와 y 를 z 로 나눈 것이에요. 멀면(z 가 크면) 한가운데로 모이고, 가까우면 바깥으로 벌어져요. 장면마다 z 만 똑같이 줄이는데도, 가까워질수록 더 빨리 달아나는 것처럼 보여요. 별은 점이 아니라 조금 전 자리에서 지금 자리까지 그은 선이에요. 그래서 빠를수록 길게 늘어나요.',
    tips: ['앞으로 쏟아지는 움직임은 어지럼을 일으키기 쉬워요. 움직임을 줄여 달라고 한 사람에게는 멈춘 채로 보여 줘요.', '눈앞까지 온 별은 z 만 1 로 되돌리지 말고 x 와 y 도 새로 뽑아요. 안 그러면 같은 자리로만 지나가요.', 'z 가 0 이 되면 나눈 값이 끝없이 커져요. 0 이 되기 전에 되돌려요.'],
    html: `<section class="space">
  <canvas id="sky" width="600" height="360" role="img"
    aria-label="다가오는 별"></canvas>
  <label>빠르기
    <input id="speed" type="range" min="0.05" max="1" step="0.05" value="0.3">
  </label>
  <button id="go"></button>
</section>`,
    css: `.space {
  display: grid;
  grid-template-columns: 1fr 84px;
  gap: 8px;
  align-items: center;
  width: 300px;
}
#sky {
  grid-column: 1 / -1;
  width: 300px;
  height: 180px;
  border-radius: 14px;
  background: radial-gradient(#26306e, #070a1f);
}
.space label {
  display: flex;
  align-items: center;
  gap: 8px;
}
#speed {
  min-width: 0;
  flex: 1;
  height: 40px;
  margin: 0;
}
#go {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const canvas = document.querySelector('#sky');
const speed = document.querySelector('#speed');
const go = document.querySelector('#go');
const ctx = canvas.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const some = () => Math.random() * 2 - 1;
const stars = Array.from({ length: 240 }, () =>
  ({ x: some(), y: some(), z: Math.random() }));
let isMoving = !calm.matches;
let last = 0, frame;

// 멀수록(z 가 클수록) 한가운데로 모여요
const place = ({ x, y }, z) => [300 + (x / z) * 160, 180 + (y / z) * 160];

function draw(dt) {
  ctx.clearRect(0, 0, 600, 360);
  ctx.strokeStyle = '#fff';
  ctx.lineCap = 'round';
  for (const star of stars) {
    star.z -= speed.value * dt;
    if (star.z < 0.02) Object.assign(star, { x: some(), y: some(), z: 1 });
    ctx.globalAlpha = 1 - star.z * 0.8;
    ctx.lineWidth = 6.5 - star.z * 6;
    ctx.beginPath();
    // 조금 전 자리에서 지금 자리까지 그어요
    ctx.moveTo(...place(star, star.z + speed.value * 0.05));
    ctx.lineTo(...place(star, star.z));
    ctx.stroke();
  }
}

function loop(time) {
  draw(Math.min(time - last, 50) / 1000);
  last = time;
  frame = requestAnimationFrame(loop);
}

function render() {
  go.textContent = isMoving ? '멈추기' : '움직이기';
  cancelAnimationFrame(frame);
  if (isMoving) frame = requestAnimationFrame(loop);
}
go.addEventListener('click', () => {
  isMoving = !isMoving;
  render();
});
draw(0);
render();`,
    see: ['request-animation-frame', 'canvas-loop', 'canvas-path', 'canvas-line-style', 'match-media', 'css:make-night-sky', 'make-flock'],
    kw: '별 우주 starfield 워프 속도 별빛 원근 3D 배경 화면 보호기 캔버스 움직이는 배경 canvas space',
  },
  {
    id: 'make-spirograph', name: '톱니 무늬 그리기', ko: '큰 바퀴 속을 구르는 펜', cat: 'play', lv: 3, kind: 'make',
    easy: '큰 바퀴 안에서 작은 바퀴가 구르며 꽃무늬를 그려요. 막대로 작은 바퀴의 크기와 펜을 꽂은 자리를 바꾸면 무늬가 달라져요.',
    pro: '펜의 자리는 두 원을 더한 것이에요. 작은 바퀴의 한가운데가 큰 바퀴 안을 돌고, 펜은 그 둘레를 거꾸로 돌아요. 언제 처음 자리로 돌아올지는 두 톱니 수의 최대공약수가 정해요. 96과 36이면 12라서 36 ÷ 12 = 3바퀴를 돌고, 꽃잎은 96 ÷ 12 = 8개예요. 그만큼만 셈하면 줄의 끝과 처음이 꼭 맞붙어요. 점들은 SVG 의 path 하나로 이어서 크게 늘려도 흐려지지 않아요.',
    tips: ['펜이 지나가듯 그리는 것은 줄을 점선으로 만들고 밀어 넣는 방법이에요. pathLength="1" 로 두면 길이를 재지 않아도 돼요.', '톱니가 하나만 달라도 무늬가 확 바뀌어요. 96과 35는 공약수가 1뿐이라 35바퀴를 돌아야 끝나요.', '자리마다 소수를 길게 적으면 글자가 몇 배로 늘어요. toFixed(1) 로 줄여도 눈으로는 똑같아요.'],
    html: `<section class="gear">
  <svg viewBox="-98 -98 196 196" role="img" aria-label="톱니 무늬">
    <linearGradient id="ink" gradientTransform="rotate(45)">
      <stop offset="0" stop-color="#d9480f"/>
      <stop offset="0.5" stop-color="#8a37a6"/>
      <stop offset="1" stop-color="#1f5fbf"/>
    </linearGradient>
    <path id="line" pathLength="1"/>
  </svg>
  <label>작은 바퀴
    <input id="wheel" type="range" min="20" max="84" value="36">
  </label>
  <label>펜 자리
    <input id="pen" type="range" min="0.2" max="1" step="0.05" value="0.8">
  </label>
  <p id="talk" role="status"></p>
  <button id="go">그리기</button>
</section>`,
    css: `.gear {
  display: grid;
  grid-template: auto auto 1fr auto / 216px 1fr;
  gap: 4px 12px;
  width: 316px;
}
.gear svg {
  grid-row: span 4;
  border-radius: 50%;
  background: #fff8e6;
}
#line {
  fill: none;
  stroke: url(#ink);
  stroke-width: 1.2;
  stroke-dasharray: 1;
}
.gear input {
  width: 100%;
  height: 40px;
  margin: 0;
}
#talk {
  margin: 0;
  font-size: 14px;
  word-break: keep-all;
}
#go {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const line = document.querySelector('#line');
const wheel = document.querySelector('#wheel');
const pen = document.querySelector('#pen');
const talk = document.querySelector('#talk');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const BIG = 96;
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

function render() {
  const small = Number(wheel.value);
  const far = small * pen.value;
  const turns = small / gcd(BIG, small);
  const points = [];
  // 한 바퀴를 120번으로 나눠 펜의 자리를 셈해요
  for (let i = 0; i <= turns * 120; i++) {
    const turn = (i / 120) * Math.PI * 2;
    const spin = (turn * (BIG - small)) / small;
    const x = (BIG - small) * Math.cos(turn) + far * Math.cos(spin);
    const y = (BIG - small) * Math.sin(turn) - far * Math.sin(spin);
    points.push(\`\${x.toFixed(1)} \${y.toFixed(1)}\`);
  }
  line.setAttribute('d', \`M\${points.join('L')}Z\`);
  talk.textContent = \`\${turns}바퀴 돌아 꽃잎 \${BIG / gcd(BIG, small)}개\`;
}

document.querySelector('.gear').addEventListener('input', render);
document.querySelector('#go').addEventListener('click', () => {
  if (calm.matches) return;
  line.getAnimations().forEach((move) => move.cancel());
  line.animate({ strokeDashoffset: [1, 0] }, 4000);
});
render();`,
    act: "wheel.value = 58; pen.value = 0.85; render()",
    see: ['make-gcd', 'math-trig', 'element-animate', 'html:svg-path-line', 'html:input-range', 'make-kaleidoscope', 'make-fractal-tree'],
    kw: '스피로그래프 spirograph 모양자 톱니바퀴 꽃무늬 기하 무늬 하이포트로코이드 원 그리기 제너레이티브 아트 svg',
  },
  {
    id: 'make-kaleidoscope', name: '만화경 그림판', ko: '한 줄이 열두 줄로', cat: 'play', lv: 3, kind: 'make',
    easy: '까만 유리 위에 선을 그으면 거울에 비친 것처럼 빙 둘러 똑같이 그려져요. 화살표 키로도 그어요. 조각 수는 막대로 바꿔요.',
    pro: '한 번 그은 선을 저장하지 않고 그 자리에서 여러 번 그어요. 캔버스의 원점을 한가운데로 옮기고, 조각만큼 돌리며 같은 좌표로 또 그어요. 저마다 scale(1, -1) 로 뒤집은 것도 그어서 여섯 조각이면 열두 줄이 돼요. 거울이 마주 보는 것과 같아서 어느 쪽에서 봐도 무늬가 이어져요. save() 와 restore() 로 감싸면 돌린 것이 다음 줄에 쌓이지 않아요. 색상(hue)은 그을 때마다 조금씩 돌려요.',
    tips: ['그린 것이 픽셀로만 남아서 조각 수를 바꿔도 먼저 그은 줄은 그대로예요. 다시 그리게 하려면 선의 좌표를 배열에 담아 둬요.', '캔버스의 폭과 높이는 화면에 보이는 크기의 두 배로 잡았어요. 그래서 포인터의 자리에도 2 를 곱해요.', 'canvas 는 원래 초점을 못 받아요. tabindex="0" 을 줘야 화살표 키를 들을 수 있어요.'],
    html: `<section class="mirror">
  <canvas id="glass" width="440" height="440" tabindex="0" role="application"
    aria-label="만화경. 화살표 키로 그어요"></canvas>
  <p>안쪽에 선을 그어 봐요.</p>
  <label><span id="count">6</span>조각
    <input id="slices" type="range" min="3" max="12" value="6">
  </label>
  <button id="clear">지우기</button>
</section>`,
    css: `.mirror {
  display: grid;
  grid-template: 1fr auto auto / 220px 1fr;
  gap: 8px 12px;
  width: 316px;
}
#glass {
  grid-row: span 3;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: #14102b;
  cursor: crosshair;
  touch-action: none;
}
#glass:focus-visible {
  outline: 3px solid #3451c6;
  outline-offset: 2px;
}
.mirror p {
  margin: 0;
  word-break: keep-all;
}
#slices {
  width: 100%;
  height: 40px;
  margin: 0;
}
#clear {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const canvas = document.querySelector('#glass');
const slices = document.querySelector('#slices');
const ctx = canvas.getContext('2d');
const moves = { ArrowLeft: [-9, 0], ArrowRight: [9, 0] };
Object.assign(moves, { ArrowUp: [0, -9], ArrowDown: [0, 9] });
// 펜의 자리. 한가운데가 0, 0 이에요
let pen = [0, -60];
let hue = 0;

function draw(to) {
  hue += 1.5;
  ctx.strokeStyle = \`hsl(\${hue} 90% 66%)\`;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < slices.value * 2; i++) {
    ctx.save();
    ctx.translate(220, 220);
    ctx.rotate((Math.floor(i / 2) * Math.PI * 2) / slices.value);
    // 하나 걸러 하나는 거울처럼 뒤집어요
    ctx.scale(1, i % 2 ? -1 : 1);
    ctx.beginPath();
    ctx.moveTo(...pen);
    ctx.lineTo(...to);
    ctx.stroke();
    ctx.restore();
  }
  pen = to;
}

const place = (event) => [event.offsetX * 2 - 220, event.offsetY * 2 - 220];
canvas.addEventListener('pointerdown', (event) => {
  pen = place(event);
  draw(pen);
});
canvas.addEventListener('pointermove', (event) => {
  if (event.buttons) draw(place(event));
});
canvas.addEventListener('keydown', (event) => {
  const move = moves[event.key];
  if (!move) return;
  event.preventDefault();
  draw(pen.map((n, i) => Math.max(-215, Math.min(215, n + move[i]))));
});
slices.addEventListener('input', () => {
  document.querySelector('#count').textContent = slices.value;
});
document.querySelector('#clear').addEventListener('click', () => {
  ctx.clearRect(0, 0, 440, 440);
});`,
    act: "const strokes = [[(t) => 30 + t * 150, (t) => Math.sin(t * 9) * 34], [(t) => 200 - t * 60, (t) => 12 + t * 70], [(t) => 70 + Math.cos(t * 6.3) * 26, (t) => 24 + Math.sin(t * 6.3) * 14], [(t) => 118 + Math.cos(t * 6.3) * 14, (t) => 62 + Math.sin(t * 6.3) * 14]]; for (const [x, y] of strokes) { pen = [x(0), y(0)]; for (let t = 0; t <= 1.001; t += 0.02) draw([x(t), y(t)]) }",
    see: ['canvas-transform', 'canvas-save', 'event-pointer', 'css:touch-none', 'css:fn-hsl', 'make-paint', 'make-spirograph'],
    kw: '만화경 kaleidoscope 대칭 그림 거울 무늬 만다라 mandala 데칼코마니 캔버스 그림판 낙서 좌우 대칭',
  },
  {
    id: 'make-sand', name: '모래 뿌리기', ko: '흘러내려 쌓이는 모래', cat: 'play', lv: 3, kind: 'make',
    easy: '위에서 쏟아진 모래가 산처럼 쌓여요. 상자 위에서 손을 움직이거나 막대를 밀면 쏟는 자리가 따라와요. 막힌 알갱이는 비스듬히 미끄러져요.',
    pro: '칸마다 모래의 색을 적은 배열이 전부예요. 한 걸음마다 칸을 밑에서부터 보며, 바로 밑이 비었으면 내려가고 막혔으면 양옆 밑을 봐요. 이 규칙만으로 산 모양이 저절로 나와요. 밑에서부터 봐야 방금 내려간 알갱이를 한 번 더 옮기지 않아요. 걸음은 화면이 그리는 때와 따로 셈해요. 지난 시간을 모아 두었다가 16ms 가 찰 때마다 한 걸음씩 가서, 어떤 화면에서도 같은 빠르기로 떨어져요.',
    tips: ['양옆 가운데 어느 쪽을 먼저 볼지는 그때그때 무작위로 골라요. 늘 왼쪽부터 보면 꼭대기의 알갱이가 늘 왼쪽으로 먼저 미끄러져요.', '작은 캔버스(100 × 60)에 그리고 CSS 로 세 배 키웠어요. image-rendering: pixelated 를 주면 번지지 않고 네모나게 보여요.', '상자가 다 찬 뒤에도 반복은 돌아요. 오래 켜 둘 화면이라면 한 걸음에 움직인 것이 없을 때 멈춰요.'],
    html: `<section class="sand">
  <canvas id="box" width="100" height="60" role="img"
    aria-label="모래 상자"></canvas>
  <label>쏟는 자리
    <input id="spout" type="range" min="2" max="97" value="50">
  </label>
  <button id="go">붓기</button>
  <button id="clear">비우기</button>
</section>`,
    css: `.sand {
  display: grid;
  grid-template-columns: 1fr 76px 76px;
  gap: 8px;
  align-items: end;
  width: 300px;
}
#box {
  grid-column: 1 / -1;
  width: 300px;
  height: 180px;
  border-radius: 12px;
  background: #1d2742;
  image-rendering: pixelated;
  touch-action: none;
}
.sand label { font-size: 14px; }
#spout {
  width: 100%;
  height: 40px;
  margin: 0;
}
.sand button {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const box = document.querySelector('#box');
const spout = document.querySelector('#spout');
const go = document.querySelector('#go');
const ctx = box.getContext('2d');
const W = 100;
// 칸마다 모래의 색. 빈칸은 빈 글자예요
const grid = Array(W * 60).fill('');
let isMoving = false;
let hue = 30, last = 0, saved = 0, frame;

function put(i, color) {
  grid[i] = color;
  ctx.fillStyle = color || '#1d2742';
  ctx.fillRect(i % W, Math.floor(i / W), 1, 1);
}

// 밑에서부터 보며, 바로 밑이나 비스듬한 밑이 비었으면 내려가요
function step() {
  for (let i = W * 59 - 1; i >= 0; i--) {
    if (!grid[i]) continue;
    const side = Math.random() < 0.5 ? 1 : -1;
    const to = [i + W, i + W + side, i + W - side].find((k) =>
      !grid[k] && Math.abs((k % W) - (i % W)) < 2);
    if (!to) continue;
    put(to, grid[i]);
    put(i, '');
  }
  hue += 0.1;
  const i = Number(spout.value) + Math.floor(Math.random() * 5) - 2;
  if (!grid[i]) put(i, \`hsl(\${hue} 85% 66%)\`);
}
function loop(time) {
  saved += Math.min(time - last, 50);
  last = time;
  for (; saved >= 16; saved -= 16) step();
  frame = requestAnimationFrame(loop);
}
function toggle() {
  isMoving = !isMoving;
  go.textContent = isMoving ? '멈추기' : '붓기';
  cancelAnimationFrame(frame);
  if (isMoving) frame = requestAnimationFrame(loop);
}
box.addEventListener('pointermove', (event) => {
  spout.value = event.offsetX / 3;
});
document.querySelector('#clear').addEventListener('click', () =>
  grid.forEach((_, i) => put(i, '')));
go.addEventListener('click', toggle);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) toggle();`,
    act: "if (isMoving) toggle(); for (const [x, times] of [[30, 700], [68, 1100], [46, 500], [82, 300]]) { spout.value = x; hue += 70; for (let n = 0; n < times; n++) step() }",
    see: ['request-animation-frame', 'array-fill', 'canvas-rect', 'css:image-pixelated', 'make-life-game', 'make-snow', 'html:input-range'],
    kw: '모래 놀이 falling sand 샌드 시뮬레이션 알갱이 입자 쌓이기 픽셀 세포 자동자 물리 게임 만들기 캔버스',
  },
  {
    id: 'make-flock', name: '새 떼', ko: '이웃을 따라 나는 새', cat: 'play', lv: 3, kind: 'make',
    easy: '노을 속을 새 일흔 마리가 떼 지어 날아요. 규칙을 하나씩 꺼 보면 떼가 어떻게 달라지는지 보여요. 단추로 멈춰요.',
    pro: '앞장서는 새는 없어요. 새마다 가까운 이웃만 보고 세 규칙을 지켜요. 이웃의 한가운데로 다가가고(모이기), 이웃이 나는 쪽으로 돌고(맞추기), 너무 가까우면 물러나요(떨어지기). 세 가지를 조금씩 더하면 떼가 저절로 생겨요. 빠르기는 마지막에 늘 같게 맞춰서 방향만 바뀌어요. 새를 그릴 때는 빠르기를 길이로 나눈 두 수가 곧 코사인과 사인이라, 각도를 구하지 않고 바로 돌려요.',
    tips: ['새마다 다른 새를 모두 보니 일흔 마리면 한 장면에 4,900번 견줘요. 두 배로 늘리면 일은 네 배가 돼요.', '맞추기를 끄면 저마다 딴 데로 날아 어수선해지고, 떨어지기를 끄면 한 점으로 겹쳐요. 모이기는 꺼도 여기서는 거의 그대로예요.', '저절로 움직이는 화면에는 멈추는 단추를 둬요. 움직임을 줄여 달라고 한 사람에게는 멈춘 채로 보여 줘요.'],
    html: `<section class="flock">
  <canvas id="sky" width="600" height="340" role="img"
    aria-label="떼 지어 나는 새"></canvas>
  <div id="rules">
    <label><input type="checkbox" checked> 모이기</label>
    <label><input type="checkbox" checked> 맞추기</label>
    <label><input type="checkbox" checked> 떨어지기</label>
  </div>
  <button id="go">날리기</button>
</section>`,
    css: `.flock {
  display: grid;
  gap: 6px;
  width: 300px;
}
#sky {
  width: 300px;
  height: 170px;
  border-radius: 14px;
  background: linear-gradient(#5b4a8a, #e0706a 60%, #ffc27a);
}
#rules {
  display: flex;
  justify-content: space-between;
}
#rules label {
  display: flex;
  align-items: center;
  gap: 5px;
  height: 40px;
}
#rules input { margin: 0; }
#go {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const ctx = document.querySelector('#sky').getContext('2d');
const go = document.querySelector('#go');
const [gather, turn, avoid] = document.querySelectorAll('#rules input');
const shape = new Path2D('M11 0-7 6-3 0-7-6Z');
const birds = Array.from({ length: 70 }, () => ({
  x: Math.random() * 600, y: Math.random() * 340,
  vx: Math.random() - 0.5, vy: Math.random() - 0.5,
}));
let isMoving = false;
let last = 0, frame;
function steer(bird, dt) {
  const push = (x, y, power) => {
    bird.vx += x * power * dt;
    bird.vy += y * power * dt;
  };
  const far = (one) => Math.hypot(one.x - bird.x, one.y - bird.y);
  const near = birds.filter((one) => far(one) < 70);
  for (const one of near) {
    const [x, y] = [one.x - bird.x, one.y - bird.y];
    if (gather.checked) push(x, y, 3 / near.length);
    if (turn.checked) push(one.vx - bird.vx, one.vy - bird.vy, 5 / near.length);
    if (avoid.checked && far(one) < 30) push(x, y, -32);
  }
  // 하늘 밖으로 안 나가게, 가장자리일수록 세게 한가운데로 당겨요
  push(((300 - bird.x) / 240) ** 3, ((170 - bird.y) / 130) ** 3, 900);
}
function loop(time) {
  const dt = Math.min(time - last, 50) / 1000;
  last = time;
  ctx.canvas.width = 600; // 크기를 다시 적으면 판이 비워져요
  for (const bird of birds) {
    steer(bird, dt);
    const speed = Math.hypot(bird.vx, bird.vy) || 1;
    const [cos, sin] = [bird.vx / speed, bird.vy / speed];
    Object.assign(bird, { vx: cos * 130, vy: sin * 130 });
    [bird.x, bird.y] = [bird.x + bird.vx * dt, bird.y + bird.vy * dt];
    ctx.setTransform(cos, sin, -sin, cos, bird.x, bird.y);
    ctx.fill(shape);
  }
  if (isMoving) frame = requestAnimationFrame(loop);
}
function toggle() {
  isMoving = !isMoving;
  go.textContent = isMoving ? '멈추기' : '날리기';
  cancelAnimationFrame(frame);
  if (isMoving) loop(last);
}
go.addEventListener('click', toggle);
loop(0);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) toggle();`,
    act: "for (let i = 1; i < 420; i++) { cancelAnimationFrame(frame); loop(last + 16) } cancelAnimationFrame(frame)",
    see: ['math-hypot', 'canvas-transform', 'canvas-path', 'request-animation-frame', 'html:input-checkbox', 'make-starfield', 'make-life-game'],
    kw: '새떼 보이드 boids flocking 무리 군집 떼 물고기 떼 움직임 시뮬레이션 자연 규칙 인공 생명 캔버스',
  },
  {
    id: 'make-drum', name: '북 치기', ko: '여덟 박 장단 되풀이', cat: 'play', lv: 3, kind: 'make',
    easy: '큰 단추 셋이나 1, 2, 3 키로 북을 쳐요. 위의 칸을 눌러 칠 박을 고르고 장단을 틀면 여덟 박이 되풀이돼요.',
    pro: '소리 파일이 없어요. 시간(초)을 넣으면 떨림을 내는 함수로 파동을 셈해 AudioBuffer 에 담아요. 쿵은 빠르게 낮아지는 사인파, 탁은 무작위 잡음과 사인파를 섞은 것, 칙은 무작위 잡음이고, Math.exp() 로 뚝 줄어들게 했어요. 박자는 setInterval 에 맡기지 않아요. 타이머는 조금씩 늦으니까, 0.15초 앞까지의 박을 start(때) 로 미리 예약만 해요. 소리를 내는 때는 오디오의 시계가 지켜서 화면이 바빠도 장단이 흔들리지 않아요.',
    tips: ['AudioContext 는 처음 누를 때 하나만 만들어 계속 써요. 칠 때마다 새로 만들면 쌓이다가 소리가 안 나기도 해요.', '북은 손을 뗄 때가 아니라 누르는 순간 울려야 해서 pointerdown 으로 받아요. Enter 로 누르면 click 만 와서 detail 이 0 인 것도 들어요.', '빠르기를 바꾸려면 0.22 를 고쳐요. 한 박의 길이(초)라서 작을수록 빨라져요.'],
    html: `<section class="drum">
  <div id="beats"></div>
  <div id="pads">
    <button>쿵</button>
    <button>탁</button>
    <button>칙</button>
  </div>
  <button id="go">장단 틀기</button>
</section>`,
    css: `.drum {
  display: grid;
  gap: 8px;
  width: 320px;
}
#beats {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  padding: 2px 0;
  border-radius: 10px;
  background: #2a2030;
}
#beats button {
  height: 40px;
  padding: 3px;
  border: 0;
  border-radius: 9px;
  background: #574a60 content-box;
  touch-action: manipulation;
}
#beats [aria-pressed="true"] { background-color: #ff8f6b; }
#beats :nth-child(n + 9)[aria-pressed="true"] { background-color: #ffd65a; }
#beats :nth-child(n + 17)[aria-pressed="true"] { background-color: #8fd4c1; }
#beats button:focus-visible { outline: 3px solid #fff; }
#pads {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
#pads button {
  height: 60px;
  border: 0;
  border-radius: 30px;
  background: #ff8f6b;
  color: #2a2030;
  font: inherit;
  font-size: 22px;
  font-weight: 700;
  touch-action: manipulation;
}
#pads button:nth-child(2) { background: #ffd65a; }
#pads button:nth-child(3) { background: #8fd4c1; }
#go {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #16205e;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const beats = document.querySelector('#beats');
// 시간(초)을 넣으면 그때의 떨림을 내요. 차례대로 쿵, 탁, 칙이에요
const sounds = [
  (t) => Math.sin(300 * t + 20 * (1 - Math.exp(-30 * t))) * Math.exp(-9 * t),
  (t) => (Math.random() - 0.5 + Math.sin(1200 * t) / 2) * Math.exp(-22 * t),
  (t) => (Math.random() - 0.5) * 0.7 * Math.exp(-70 * t),
].map((wave) => {
  const buffer = new AudioBuffer({ length: 22050, sampleRate: 44100 });
  const data = buffer.getChannelData(0);
  data.forEach((_, i) => { data[i] = wave(i / 44100); });
  return buffer;
});
// 한 줄에 여덟 박씩, 1 인 칸에서 쳐요
const plan = [...'100101000010001011111111'].map(Number);
beats.innerHTML = plan.map((on, i) => \`<button aria-pressed="\${on > 0}"
  aria-label="\${'쿵탁칙'.at(i / 8)} \${(i % 8) + 1}박"></button>\`).join('');
let audio, timer, beat, at;
function hit(kind, time = 0) {
  audio ??= new AudioContext();
  const source = new AudioBufferSourceNode(audio, { buffer: sounds[kind] });
  source.connect(audio.destination);
  source.start(time);
}
// 곧 칠 박을 조금 앞서 예약하고, 이미 지난 박은 건너뛰어요
function tick() {
  for (; at < audio.currentTime + 0.15; at += 0.22, beat = (beat + 1) % 8) {
    const delay = Math.max(0, (at - audio.currentTime) * 1000);
    for (let i = beat; i < 24; i += 8) {
      if (plan[i] && delay) hit(Math.floor(i / 8), at);
      beats.children[i].animate({ opacity: [0, 1] }, { delay, duration: 220 });
    }
  }
}
document.querySelectorAll('#pads button').forEach((pad, i) => {
  pad.addEventListener('pointerdown', () => hit(i)); // 손가락은 떼야 소리가 켜져요
  pad.addEventListener('click', (e) => (e.detail ? audio?.resume() : hit(i)));
});
document.addEventListener('keydown', ({ key, repeat }) => {
  if (!repeat && '123'.includes(key)) hit(key - 1);
});
[...beats.children].forEach((cell, i) => cell.addEventListener('click', () => {
  plan[i] = 1 - plan[i];
  cell.setAttribute('aria-pressed', plan[i] > 0);
}));
document.querySelector('#go').addEventListener('click', ({ target }) => {
  audio ??= new AudioContext();
  [beat, at] = [0, audio.currentTime + 0.1];
  timer = timer ? clearInterval(timer) : setInterval(tick, 50);
  target.textContent = timer ? '멈추기' : '장단 틀기';
});`,
    act: "document.querySelectorAll('#beats button').forEach((cell, i) => { if (i % 8 === 3) cell.style.opacity = 0.5 })",
    see: ['web-audio', 'audio-buffer', 'audio-oscillator', 'set-interval', 'html:aria-pressed', 'make-piano', 'make-simon'],
    kw: '드럼 머신 비트 만들기 drum machine sequencer 시퀀서 리듬 박자 장단 악기 연주 소리 내기 web audio 음악',
  },
] satisfies JsEntry[]

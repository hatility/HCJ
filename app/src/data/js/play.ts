// 만들기 · 놀이: 손으로 해 보는 작은 놀이들. 목록 그림은 act 까지 한 뒤의 모습이에요 (npm run pics)
import type { JsEntry } from '../../types'

export default [
  {
    id: 'make-rock-paper-scissors', name: '가위바위보', ko: '컴퓨터와 세 번 먼저', cat: 'play', lv: 2, kind: 'make',
    easy: '가위, 바위, 보 가운데 하나를 누르면 컴퓨터도 하나를 내요. 세 번을 먼저 이기는 쪽이 이겨요.',
    pro: '손마다 번호를 매겨요. 가위는 0, 바위는 1, 보는 2 예요. 이기는 손의 번호가 늘 하나 커서, 내 번호에서 컴퓨터의 번호를 빼면 승부가 나와요. 가위가 보를 이기는 것만 0 에서 2 를 빼는 셈이라, 3 을 더한 뒤 3 으로 나눈 나머지를 봐요. 그래서 if 로 아홉 가지를 나눌 일이 없어요. 어느 한쪽이 세 번 이긴 뒤에는 play() 가 첫 줄에서 돌아가요.',
    tips: ['컴퓨터의 손은 내가 누른 값을 쓰지 않고 뽑아요. 코드만 읽어도 몰래 보고 내지 않는다는 걸 알 수 있어요.', '나머지(%)는 음수를 그대로 음수로 줘요. (0 - 2) % 3 은 1 이 아니라 -2 라서 3 을 먼저 더해요.'],
    html: `<section class="match">
  <div class="side">
    <span>나 <b></b></span>
    <svg viewBox="0 0 100 100"><use href="#hand-1"/></svg>
  </div>
  <p id="talk" role="status"></p>
  <div class="side">
    <span>컴퓨터 <b></b></span>
    <svg viewBox="0 0 100 100"><use href="#hand-1"/></svg>
  </div>
  <div id="hands">
    <button data-hand="0">
      <svg viewBox="0 0 100 100">
        <path id="hand-0" d="M42 58 30 18M58 58 70 18M36 62H64V82H36Z"/>
      </svg>
      가위
    </button>
    <button data-hand="1">
      <svg viewBox="0 0 100 100">
        <path id="hand-1" d="M31 44v8M44 39v8M57 39v8M70 44v8M31 54H70V82H31Z"/>
      </svg>
      바위
    </button>
    <button data-hand="2">
      <svg viewBox="0 0 100 100">
        <path id="hand-2" d="M34 54 24 26M45 50 41 16M56 50 60 16
          M67 54 78 26M34 78 14 60M34 56H67V82H34Z"/>
      </svg>
      보
    </button>
    <button id="again">처음부터</button>
  </div>
</section>`,
    css: `.match {
  display: grid;
  grid-template-columns: 84px 1fr 84px;
  gap: 12px 8px;
  width: 300px;
  text-align: center;
}
.match path, .match use {
  fill: #16205e;
  stroke: #16205e;
  stroke-width: 13;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.side svg {
  box-sizing: border-box;
  display: block;
  width: 84px;
  padding: 8px;
  border-radius: 50%;
  background: #dbe1ff;
}
.side.won svg { background: #ffd65a; }
#talk {
  align-self: end;
  min-height: 70px;
  margin: 0;
  white-space: pre-line;
}
#talk::first-line {
  font-size: 22px;
  font-weight: 700;
}
#hands {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
#hands button {
  height: 70px;
  padding: 0;
  border: 1px solid #8a90a0;
  border-radius: 14px;
  background: #fff;
  color: #16205e;
  font: inherit;
  font-weight: 700;
}
#hands svg {
  display: block;
  width: 34px;
  margin: 0 auto;
}
#hands [aria-disabled="true"] { opacity: 0.35; }`,
    code: `const words = ['비겼어요', '이겼어요!', '졌어요'];
const names = ['가위', '바위', '보'];
const GOAL = 3;
const sides = document.querySelectorAll('.side');
const hands = document.querySelectorAll('[data-hand]');
const talk = document.querySelector('#talk');
let wins;

const isOver = () => wins.includes(GOAL);

function render(text, picks, winner) {
  talk.textContent = text;
  sides.forEach((side, i) => {
    side.classList.toggle('won', i === winner);
    side.querySelector('b').textContent = wins[i];
    side.querySelector('use').setAttribute('href', \`#hand-\${picks[i]}\`);
  });
  hands.forEach((hand) => hand.setAttribute('aria-disabled', isOver()));
}

function play(mine) {
  if (isOver()) return;
  const com = Math.floor(Math.random() * 3);
  // 0 이면 비기고, 1 이면 내가 이기고, 2 면 컴퓨터가 이겨요
  const result = (mine - com + 3) % 3;
  if (result) wins[result - 1] += 1;
  const below = isOver() ? '승부가 났어요' : \`\${names[mine]} 대 \${names[com]}\`;
  render(\`\${words[result]}\\n\${below}\`, [mine, com], result - 1);
}

function start() {
  wins = [0, 0];
  render('안 내면 진다!\\n세 번 먼저 이기기', [1, 1]);
}

hands.forEach((hand, i) => {
  hand.addEventListener('click', () => play(i));
});
document.querySelector('#again').addEventListener('click', start);
start();`,
    act: "const b = document.querySelectorAll('[data-hand]'); [0, 1, 2].forEach((i) => b[i].click())",
    see: ['math-random', 'op-arithmetic', 'array-includes', 'html:svg-use', 'html:role-status', 'make-dice', 'make-tic-tac-toe'],
    kw: '게임 가위 바위 보 묵찌빠 컴퓨터 대결 승부 랜덤 게임 만들기 rock paper scissors 나머지 연산',
  },
  {
    id: 'make-number-guess', name: '숫자 맞히기', ko: '크다 · 작다로 좁히기', cat: 'play', lv: 2, kind: 'make',
    easy: '1부터 100 사이에 숨은 수를 일곱 번 안에 맞혀요. 적을 때마다 더 큰지 작은지 알려 주고, 답이 될 수 없는 칸은 빛을 잃어요.',
    pro: '숨은 수 answer 와 남은 범위 low, high 만 기억해요. 적은 수가 답보다 작으면 low 를 그다음 수로 올리고, 크면 high 를 그 앞 수로 내려요. 이미 좁힌 범위 밖의 수를 적어도 도로 넓어지지 않게 Math.max() 와 Math.min() 을 거쳐요. 늘 남은 칸의 가운데를 적으면 절반씩 줄어서 일곱 번 안에 꼭 맞혀요. 2 를 일곱 번 곱하면 128 이라 100 보다 크거든요.',
    tips: ['1부터 100까지인지 보는 일은 input 의 min 과 max 에 맡겨요. 벗어나면 브라우저가 알려 주고 submit 이 오지 않아요.', '칸의 value 는 글자예요. 그대로 === 로 견주면 늘 틀리니 valueAsNumber 로 숫자를 받아요.', '끝났을 때 칸을 disabled 로 잠그면 초점이 사라져요. readOnly 로 두면 Enter 한 번으로 다시 시작할 수 있어요.'],
    html: `<form class="guess" id="form">
  <label for="number">1부터 100 사이의 수</label>
  <input type="number" id="number" min="1" max="100" required>
  <button id="go">맞히기</button>
  <p id="talk" role="status"></p>
  <div id="room"></div>
</form>`,
    css: `.guess {
  display: grid;
  grid-template-columns: 1fr 110px;
  gap: 6px 8px;
  width: 298px;
}
.guess label {
  grid-column: 1 / -1;
  font-weight: 700;
}
.guess input {
  box-sizing: border-box;
  width: 100%;
  height: 48px;
  padding: 0 14px;
  border: 1px solid #8a90a0;
  border-radius: 10px;
  font: inherit;
  font-size: 22px;
}
.guess button {
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
#talk {
  grid-column: 1 / -1;
  margin: 4px 0;
  font-size: 18px;
}
#room {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: repeat(20, 1fr);
  gap: 3px;
}
#room i {
  aspect-ratio: 1;
  border-radius: 3px;
  background: #3451c6;
}
#room .out { background: #dbe1ff; }`,
    code: `const form = document.querySelector('#form');
const input = document.querySelector('#number');
const go = document.querySelector('#go');
const talk = document.querySelector('#talk');
const room = document.querySelector('#room');
const TRIES = 7;
let answer, low, high, left;

// 1부터 100까지 한 칸씩. 답이 될 수 없는 수는 흐려져요
for (let i = 0; i < 100; i++) room.append(document.createElement('i'));

function render(text, over = false) {
  talk.textContent = text;
  go.textContent = over ? '다시 하기' : '맞히기';
  input.readOnly = over;
  if (!over) input.value = '';
  [...room.children].forEach((dot, i) => {
    dot.classList.toggle('out', i + 1 < low || i + 1 > high);
  });
}

function start() {
  answer = Math.floor(Math.random() * 100) + 1;
  [low, high, left] = [1, 100, TRIES];
  render(\`\${TRIES}번 안에 맞혀 보세요.\`);
}

function guess(number) {
  left -= 1;
  if (number === answer || left === 0) {
    low = high = answer;
    const won = \`정답! \${TRIES - left}번 만에 맞혔어요.\`;
    const lost = \`아쉬워요. 숨은 수는 \${answer}!\`;
    return render(number === answer ? won : lost, true);
  }
  if (number < answer) low = Math.max(low, number + 1);
  else high = Math.min(high, number - 1);
  const hint = number < answer ? '커요' : '작아요';
  render(\`\${number}보다 \${hint}. \${left}번 남았어요.\`);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (input.readOnly) start();
  else guess(input.valueAsNumber);
});
start();`,
    act: "const i = document.querySelector('#number'), go = document.querySelector('#go'); for (const n of [50, 80]) { i.value = n; go.click() } i.value = 64",
    see: ['make-binary-search', 'make-random-int', 'event-submit', 'html:input-number', 'math-max', 'vs-value-text-content', 'make-quiz'],
    kw: '숫자맞추기 게임 업다운 업 다운 up down 숫자 추측 랜덤 스무고개 예측 number guessing game 만들기 숫자맞추기게임',
  },
  {
    id: 'make-memory-cards', name: '같은 그림 찾기', ko: '여덟 장 뒤집어 짝 찾기', cat: 'play', lv: 2, kind: 'make', still: 1,
    easy: '엎어 둔 카드 여덟 장에서 두 장씩 뒤집어 같은 그림을 찾아요. 다르면 잠깐 보여 준 뒤 다시 엎어요.',
    pro: 'HTML 에는 그림 네 장만 있고, cloneNode(true) 로 한 벌 더 만들어요. 섞을 때는 아직 안 고른 앞쪽에서 하나를 뽑아 맨 뒤로 보내기를 여덟 번 해요. append() 는 이미 있는 요소를 넘기면 베끼지 않고 옮기거든요. 뒤집은 카드는 배열 open 에 모으고, 두 장이 차 있는 동안에는 누른 것을 못 본 체해요. 다시 시작할 때는 엎으려고 걸어 둔 타이머도 지워요. 안 지우면 새 판의 카드가 혼자 엎어져요.',
    tips: ['두 장을 견주는 사이에 셋째 장을 누를 수 있어요. 막지 않으면 짝이 엇갈려 카드가 펼쳐진 채 남아요.', '같은 카드를 두 번 누르면 제 짝이 돼 버려요. 이미 펼친 카드인지 먼저 봐요.', 'data-name 을 개발자 도구로 보면 답이 다 보여요. 겨루는 놀이라면 그림을 서버가 쥐고 있어야 해요.'],
    html: `<section class="memory">
  <div id="board">
    <button data-name="해">
      <svg viewBox="0 0 60 60" fill="#ffd65a" stroke="#ffd65a">
        <circle cx="30" cy="30" r="11"/>
        <circle cx="30" cy="30" r="21" fill="none" stroke-width="7"
          stroke-dasharray="5 11.5"/>
      </svg>
    </button>
    <button data-name="구름">
      <svg viewBox="0 0 60 60" fill="#fff">
        <path d="M18 45a11 11 0 0 1 0-22 15 15 0 0 1 28 1 10 10 0 0 1 0 21z"/>
      </svg>
    </button>
    <button data-name="우산">
      <svg viewBox="0 0 60 60" fill="#ff9d7a">
        <path d="M7 31a23 23 0 0 1 46 0z"/>
        <path d="M30 31v15a5 5 0 0 0 10 0" fill="none" stroke="#fff"
          stroke-width="4"/>
      </svg>
    </button>
    <button data-name="물방울">
      <svg viewBox="0 0 60 60" fill="#9fc3ff">
        <path d="M30 7c9 14 16 21 16 30a16 16 0 0 1-32 0c0-9 7-16 16-30z"/>
      </svg>
    </button>
  </div>
  <p id="talk" role="status"></p>
  <button id="again">다시 섞기</button>
</section>`,
    css: `.memory {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 10px;
  align-items: center;
  width: 300px;
}
#board {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
#board button {
  height: 76px;
  padding: 0;
  border: 0;
  border-radius: 12px;
  background: radial-gradient(#dbe1ff 3px, #9aa5e8 4px) 0 0 / 14px 14px;
}
#board svg {
  display: none;
  width: 52px;
  margin: 0 auto;
}
#board .up {
  background: #16205e;
  animation: turn 0.25s;
}
#board .up svg { display: block; }
@keyframes turn {
  from { transform: scaleX(0); }
}
#talk { margin: 0; }
#again {
  height: 42px;
  padding: 0 16px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
@media (prefers-reduced-motion: reduce) {
  #board .up { animation: none; }
}`,
    code: `const board = document.querySelector('#board');
const talk = document.querySelector('#talk');
// 네 장을 베껴서 한 벌 더 만들어요
board.append(...[...board.children].map((card) => card.cloneNode(true)));
const cards = [...board.children];
let open, turns, timer;

function flip(card, up) {
  const place = [...board.children].indexOf(card) + 1;
  card.classList.toggle('up', up);
  card.setAttribute('aria-label', up ? card.dataset.name : \`\${place}번 카드\`);
}

function start() {
  clearTimeout(timer);
  [open, turns] = [[], 0];
  // 앞에 남은 카드 가운데 하나를 뽑아 맨 뒤로 보내요
  for (let left = cards.length; left > 0; left--) {
    board.append(board.children[Math.floor(Math.random() * left)]);
  }
  cards.forEach((card) => flip(card, false));
  talk.textContent = '같은 그림 두 장을 찾아요.';
}

function compare() {
  const [a, b] = open.map((card) => card.dataset.name);
  turns += 1;
  if (a === b) {
    open = [];
    const done = cards.every((card) => card.matches('.up'));
    talk.textContent = done ? \`\${turns}번 만에 다 찾았어요!\` : \`\${a}, 찾았어요!\`;
  } else {
    talk.textContent = \`\${a}, \${b}. 달라요.\`;
    timer = setTimeout(() => {
      open.forEach((card) => flip(card, false));
      open = [];
    }, 900);
  }
}

board.addEventListener('click', (event) => {
  const card = event.target.closest('button');
  if (!card || card.matches('.up') || open.length === 2) return;
  flip(card, true);
  open.push(card);
  if (open.length === 2) compare();
});
document.querySelector('#again').addEventListener('click', start);
start();`,
    act: "const by = (n) => [...document.querySelectorAll(`#board [data-name=${n}]`)]; [...by('우산'), ...by('해'), by('구름')[0]].forEach((c) => c.click())",
    see: ['clone-node', 'append', 'event-delegation', 'set-timeout', 'clear-timeout', 'make-shuffle', 'css:make-flip-card', 'dataset'],
    kw: '게임 카드 뒤집기 메모리 게임 기억력 짝 맞추기 짝맞추기 카드 게임 memory card flip 만들기',
  },
  {
    id: 'make-dice', name: '주사위', ko: '눈이 있는 주사위', cat: 'play', lv: 2, kind: 'make',
    easy: '누르면 1 에서 6 까지 가운데 하나가 나와요. 아홉 칸 가운데 어느 칸에 점을 찍을지 정해 두고 그려요.',
    pro: 'Math.random() 은 0 이상 1 미만의 수를 주니, 6 을 곱해 내리고 1 을 더하면 1 부터 6 까지가 고르게 나와요. 눈의 자리는 아홉 칸의 번호로 적어 둔 표에서 꺼내요. if 를 여섯 번 쓰는 대신 표를 두면 모양을 바꾸기도 쉬워요. 나온 수는 aria-label 에 넣어 화면 낭독기도 읽게 해요.',
    tips: ['Math.round(Math.random() * 6) 은 0 이 나올 수 있고 끝의 수가 덜 나와요.', '같은 수가 이어서 나와도 고장이 아니에요. 여섯 번에 한 번은 바로 앞과 같은 수가 나와요.'],
    html: `<button class="dice" id="dice"></button>`,
    css: `.dice {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  width: 120px;
  aspect-ratio: 1;
  padding: 14px;
  border: 1px solid #8a90a0;
  border-radius: 22px;
  background: #fff;
}
.dice i {
  width: 20px;
  aspect-ratio: 1;
  margin: auto;
  border-radius: 50%;
}
.dice .on { background: #3451c6; }`,
    code: `const dice = document.querySelector('#dice');
// 아홉 칸에 번호를 매겼을 때 점이 놓이는 칸
const dots = {
  1: [4],
  2: [2, 6],
  3: [2, 4, 6],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

function roll() {
  const number = Math.floor(Math.random() * 6) + 1;
  dice.setAttribute('aria-label', \`주사위 \${number}, 다시 굴리기\`);
  dice.replaceChildren();
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('i');
    cell.classList.toggle('on', dots[number].includes(i));
    dice.append(cell);
  }
}

dice.addEventListener('click', roll);
roll();`,
    see: ['math-random', 'make-random-int', 'create-element', 'class-list', 'idea-lookup-table', 'css:grid-template-columns'],
    kw: '주사위 굴리기 랜덤 무작위 보드게임 던지기 dice 게임 만들기',
  },
  {
    id: 'make-roulette', name: '돌림판', ko: '어디로 갈지 정하기', cat: 'play', lv: 2, kind: 'make',
    easy: '돌리기를 누르면 판이 다섯 바퀴 넘게 돌다가 멈추고, 바늘이 가리킨 도시를 알려 줘요. 배열의 이름만 바꾸면 점심 고르기가 돼요.',
    pro: '멈출 각도를 먼저 무작위로 정하고, 돌리는 일은 CSS transition 에 맡겨요. 다 멈추면 오는 transitionend 에서 각도로 칸을 셈해요. 판이 시계 방향으로 90도 돌면 바늘 밑에는 90도 앞에 있던 칸이 와요. 그래서 360 에서 돈 각도를 빼고, 칸 하나의 각도로 나눠 내리면 배열의 번호예요. 각도를 0 으로 되돌리지 않고 계속 더하니 늘 같은 쪽으로 돌아요.',
    tips: ['움직임을 줄인 기기라고 transition 을 none 으로 끄면 transitionend 가 안 와요. 아주 짧게라도 남겨 둬요.', '4초 뒤에 답을 보여 주려고 setTimeout 을 또 걸지 않아요. 나중에 CSS 의 시간만 바꾸면 답이 먼저 나와 버려요.', '칸의 크기를 다르게 그리면 나올 확률도 달라져요. 크기가 같아야 공평해요.'],
    html: `<section class="spin">
  <div class="frame">
    <div id="wheel"></div>
  </div>
  <p id="talk" role="status">어디로 갈까요?</p>
  <button id="go">돌리기</button>
</section>`,
    css: `.spin {
  display: grid;
  grid-template: 1fr 1fr / 200px 96px;
  gap: 8px 14px;
}
.frame {
  grid-row: span 2;
  position: relative;
}
.frame::after {
  position: absolute;
  top: 88px;
  right: -10px;
  border: 12px solid transparent;
  border-right: 22px solid #b3400a;
  content: '';
}
#wheel {
  position: relative;
  height: 200px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 5px #16205e;
  transition: rotate 4s cubic-bezier(0.1, 0.7, 0.1, 1);
}
#wheel span {
  position: absolute;
  top: calc(50% - 0.5lh);
  left: 50%;
  width: 50%;
  box-sizing: border-box;
  padding-right: 24px;
  color: #16205e;
  font-size: 17px;
  font-weight: 700;
  text-align: right;
  transform-origin: 0 50%;
}
#talk {
  align-self: end;
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.3;
}
#go {
  height: 46px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
@media (prefers-reduced-motion: reduce) {
  #wheel { transition-duration: 0.01s; }
}`,
    code: `const cities = ['서울', '부산', '제주', '강릉', '전주', '여수'];
const colors = ['#ffd65a', '#dbe1ff', '#9fc3ff'];
const wheel = document.querySelector('#wheel');
const talk = document.querySelector('#talk');
const size = 360 / cities.length;
let turned = 0;
let spinning = false;

// 색은 바늘이 있는 오른쪽(90도)에서 시작해 시계 방향으로 칠해요
const slices = cities.map((city, i) => {
  const label = document.createElement('span');
  label.textContent = city;
  label.style.rotate = \`\${(i + 0.5) * size}deg\`;
  wheel.append(label);
  return \`\${colors[i % colors.length]} \${i * size}deg \${(i + 1) * size}deg\`;
});
wheel.style.background = \`conic-gradient(from 90deg, \${slices.join(', ')})\`;

document.querySelector('#go').addEventListener('click', () => {
  if (spinning) return;
  spinning = true;
  talk.textContent = '도는 중…';
  turned += 360 * 5 + Math.random() * 360;
  wheel.style.rotate = \`\${turned}deg\`;
});

wheel.addEventListener('transitionend', () => {
  const under = (360 - (turned % 360)) % 360;
  talk.textContent = \`\${cities[Math.floor(under / size)]}!\`;
  spinning = false;
});`,
    act: "Math.random = () => 0.59; document.querySelector('#wheel').style.transitionDuration = '0.01s'; document.querySelector('#go').click(); await new Promise((r) => setTimeout(r, 200))",
    see: ['event-transitionend', 'css:fn-conic-gradient', 'css:fn-cubic-bezier', 'css:rotate', 'make-random-pick', 'css:make-pie', 'make-ladder'],
    kw: '룰렛 roulette 뽑기 추첨 점심 메뉴 고르기 랜덤 돌리기 당첨 원판 wheel spin 여행지 정하기',
  },
  {
    id: 'make-tic-tac-toe', name: '세 칸 잇기', ko: '가로세로 먼저 세 칸', cat: 'play', lv: 3, kind: 'make',
    easy: '아홉 칸에 번갈아 O 와 X 를 두고, 가로나 세로나 비스듬히 세 칸을 먼저 이으면 이겨요. X 는 컴퓨터가 둬요.',
    pro: '판은 칸 아홉 개짜리 배열 marks 하나이고, 이기는 줄 여덟 개는 번호로 적은 표예요. 줄의 세 칸이 모두 같은 표시면 이긴 거예요. 컴퓨터는 빈칸마다 하나씩 둬 보며, 자기가 이길 칸을 먼저 찾고 없으면 내가 이길 칸을 막아요. 둘 다 없으면 아무 데나 둬요. 둬 볼 때 쓰는 with() 는 한 칸만 바꾼 새 배열을 줘서 진짜 판은 그대로예요.',
    tips: ['컴퓨터는 한 수 앞만 봐요. 두 줄을 한꺼번에 만들면 하나밖에 못 막으니 이길 수 있어요.', '내가 이긴 뒤에 컴퓨터가 한 번 더 두는 실수가 흔해요. 두기 전마다 끝났는지 봐요.', '판이 커지면 줄을 손으로 적기 어려워요. 오목은 둔 칸에서 네 방향으로 몇 개가 이어지는지 세요.'],
    html: `<section class="line3">
  <div id="board">
    <button></button>
    <button></button>
    <button></button>
    <button></button>
    <button></button>
    <button></button>
    <button></button>
    <button></button>
    <button></button>
  </div>
  <p id="talk" role="status"></p>
  <button id="again">다시 하기</button>
</section>`,
    css: `.line3 {
  display: grid;
  grid-template: 1fr 1fr / 186px 100px;
  gap: 8px 14px;
}
#board {
  display: grid;
  grid-row: span 2;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}
#board button {
  height: 58px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: #dbe1ff;
  color: #3451c6;
  font: 800 36px/1 system-ui, sans-serif;
}
#board [data-mark="X"] { color: #b3400a; }
#board .won { background: #ffd65a; }
#talk {
  align-self: end;
  margin: 0;
  font-size: 20px;
  font-weight: 700;
}
#again {
  height: 46px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];
const cells = [...document.querySelectorAll('#board button')];
const talk = document.querySelector('#talk');
let marks;

const lineOf = (mark, board = marks) =>
  lines.find((line) => line.every((i) => board[i] === mark));
const empty = () => [...marks.keys()].filter((i) => !marks[i]);
const isOver = () => lineOf('O') || lineOf('X') || !empty().length;
// 그 표시를 하나 더 두면 세 칸이 이어지는 자리
const lastOf = (mark) =>
  empty().find((i) => lineOf(mark, marks.with(i, mark)));

function think() {
  const random = empty()[Math.floor(Math.random() * empty().length)];
  return lastOf('X') ?? lastOf('O') ?? random;
}

function render() {
  const line = lineOf('O') ?? lineOf('X') ?? [];
  const ends = { O: '이겼어요!', X: '졌어요' };
  cells.forEach((cell, i) => {
    cell.textContent = marks[i];
    cell.dataset.mark = marks[i];
    cell.classList.toggle('won', line.includes(i));
    cell.setAttribute('aria-label', \`\${i + 1}번 칸 \${marks[i] || '비었음'}\`);
  });
  const going = empty().length ? 'O 차례예요' : '비겼어요';
  talk.textContent = ends[marks[line[0]]] ?? going;
}

cells.forEach((cell, i) => {
  cell.addEventListener('click', () => {
    if (marks[i] || isOver()) return;
    marks[i] = 'O';
    if (!isOver()) marks[think()] = 'X';
    render();
  });
});

function start() {
  marks = Array(9).fill('');
  render();
}
document.querySelector('#again').addEventListener('click', start);
start();`,
    act: "Math.random = () => 0.99; const b = document.querySelectorAll('#board button'); [4, 0, 6, 3].forEach((i) => b[i].click())",
    see: ['array-find', 'array-every', 'array-with', 'op-nullish', 'idea-lookup-table', 'make-rock-paper-scissors', 'make-life-game'],
    kw: '게임 틱택토 틱 택 토 tic tac toe 삼목 오목 빙고 보드게임 승리 조건 컴퓨터 상대 인공지능',
  },
  {
    id: 'make-snake', name: '지렁이', ko: '귤 먹고 길어지기', cat: 'play', lv: 3, kind: 'make',
    easy: '화살표 키나 단추로 지렁이를 움직여 귤을 먹어요. 먹을 때마다 길어지고 빨라져요. 열 개를 먹으면 이기고, 벽이나 제 몸에 부딪히면 끝나요.',
    pro: '자리를 가로와 세로로 나누지 않고 칸마다 매긴 번호 하나로 적어요. 오른쪽 칸은 1 이 크고 아래 칸은 17 이 커요. 지렁이는 번호의 배열이에요. 앞에 새 머리를 넣고 끝을 빼면 한 칸 나아간 것이고, 귤을 먹은 때는 끝을 안 빼서 길어져요. requestAnimationFrame 은 화면이 바뀔 때마다 불리지만, 정한 시간이 지났을 때만 한 칸 가요. 다른 탭으로 가면 불리지 않으니 지렁이도 기다려요.',
    tips: ['위를 누르고 바로 왼쪽을 누르면 한 칸도 가기 전에 뒤로 돌아 죽기 쉬워요. 마지막에 간 쪽(way)과 견줘서 막아요.', '자리를 [x, y] 배열로 적으면 includes() 로 못 찾아요. 속의 값이 같아도 서로 다른 배열이에요.', '걸어 둔 것을 안 지우고 시작을 또 누르면 loop 가 둘이 돌아요. 부딪혀도 하나만 멈춰서, 한 칸 더 가고 글도 두 번 적혀요.'],
    html: `<section class="snake">
  <canvas id="field" width="600" height="320" role="img"
    aria-label="지렁이 놀이판"></canvas>
  <p id="talk" role="status">시작을 누르고 귤 열 개를 먹어요.</p>
  <div id="pad">
    <button value="ArrowLeft" aria-label="왼쪽">←</button>
    <button value="ArrowUp" aria-label="위">↑</button>
    <button value="ArrowDown" aria-label="아래">↓</button>
    <button value="ArrowRight" aria-label="오른쪽">→</button>
    <button id="go">시작</button>
  </div>
</section>`,
    css: `.snake { width: 300px; }
#field {
  display: block;
  width: 100%;
  border-radius: 12px;
  background: #16205e;
}
#talk { margin: 6px 0; }
#pad {
  display: grid;
  grid-template-columns: repeat(4, 1fr) 88px;
  gap: 6px;
}
#pad button {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
  font-size: 18px;
  font-weight: 700;
  touch-action: manipulation;
}
#pad #go {
  background: #3451c6;
  color: #fff;
  font-size: 15px;
}`,
    code: `const ctx = document.querySelector('#field').getContext('2d');
const talk = document.querySelector('#talk');
// 한 줄은 열다섯 칸과 양 끝의 벽이라, 바로 아래 칸은 번호가 17 커요
const ways = { ArrowUp: -17, ArrowDown: 17, ArrowLeft: -1, ArrowRight: 1 };
const isWall = (n) => n < 17 || n > 152 || n % 17 === 0 || n % 17 === 16;
let snake, food, way, next, frame;
let last = 0;

function putFood() {
  do food = Math.floor(Math.random() * 153);
  while (isWall(food) || snake.includes(food));
  talk.textContent = \`귤 \${snake.length - 3}개\`;
}

function loop(time) {
  frame = requestAnimationFrame(loop);
  if (time - last < 170 - snake.length * 5) return;
  last = time;
  way = next;
  const head = snake[0] + way;
  if (head !== food) snake.pop();
  const hit = isWall(head) || snake.includes(head);
  snake.unshift(head);
  if (head === food) putFood();
  ctx.clearRect(0, 0, 600, 320);
  [food, ...snake].forEach((n, i) => {
    ctx.fillStyle = ['#ff9d7a', '#ffd65a'][i] ?? '#9fc3ff';
    ctx.fillRect((n % 17) * 40 - 38, Math.floor(n / 17) * 40 - 38, 36, 36);
  });
  if (!hit && snake.length < 13) return;
  frame = cancelAnimationFrame(frame);
  talk.textContent += hit ? '. 부딪혔어요!' : '. 이겼어요!';
}

function turn(event) {
  const to = ways[event.key ?? event.target.value];
  if (!frame || !to) return;
  event.preventDefault();
  // 정반대 쪽은 더하면 0 이에요. 뒤로는 못 돌아요
  if (to + way !== 0) next = to;
}
document.addEventListener('keydown', turn);
document.querySelector('#pad').addEventListener('click', turn);
document.querySelector('#go').addEventListener('click', () => {
  cancelAnimationFrame(frame);
  snake = [54, 53, 52];
  way = next = 1;
  putFood();
  frame = requestAnimationFrame(loop);
});`,
    act: "document.querySelector('#go').click(); cancelAnimationFrame(frame); snake = [60, 59, 58, 57, 74, 91, 90, 89, 88, 105, 122]; food = 63; talk.textContent = '귤 8개'; loop(1e9); cancelAnimationFrame(frame)",
    see: ['canvas-rect', 'request-animation-frame', 'event-keydown', 'prevent-default', 'array-unshift', 'array-includes', 'make-breakout', 'make-life-game'],
    kw: '게임 스네이크 snake 뱀 게임 지렁이 게임 화살표 키 방향키 canvas 게임 만들기 먹이 꼬리 길어지는',
  },
  {
    id: 'make-breakout', name: '벽돌 깨기', ko: '막대로 공 받아치기', cat: 'play', lv: 3, kind: 'make',
    easy: '아래의 막대를 좌우로 옮겨 공을 받아치고, 위의 벽돌 열여덟 장을 모두 깨요. 공을 놓치면 끝나요.',
    pro: '막대는 그림이 아니라 type="range" 인 input 이에요. 끌기와 화살표 키를 브라우저가 맡아 주니, JS 는 그 값만 읽어요. 공은 장면 사이에 지난 시간만큼 나아가요. 다른 탭에 다녀와도 훌쩍 뛰지 않게 한 번에 0.04초까지만 쳐줘요. 닿았는지는 가운데끼리의 거리를 가로와 세로로 따로 봐요. 벽돌의 옆면이면 vx 를, 위아래면 vy 를 뒤집어요. 막대의 끝에 맞을수록 옆으로 많이 꺾여서, 어디로 보낼지 겨눌 수 있어요.',
    tips: ['한 번에 나아가는 거리가 벽돌의 두께보다 길면 그냥 지나가 버려요. 공을 빠르게 하려면 한 장면을 여러 번에 나눠 셈해요.', '나란한 두 장에 함께 닿았을 때 한 장씩 처리하면 방향이 두 번 뒤집혀 뚫고 나가요. 닿은 것을 모두 빼고 한 번만 뒤집어요.', '화살표 키를 누르고 있으면 잠깐 쉬었다가 움직여요. 바로 이어지게 하려면 keydown 과 keyup 으로 눌린 키를 기억해요.'],
    html: `<section class="breakout">
  <canvas id="field" width="600" height="300" role="img"
    aria-label="벽돌과 공이 있는 놀이판"></canvas>
  <input type="range" id="bat" min="60" max="540" step="16" value="300"
    aria-label="막대의 자리">
  <p id="talk" role="status">벽돌을 모두 깨 보세요.</p>
  <button id="go">시작</button>
</section>`,
    css: `.breakout {
  display: grid;
  grid-template-columns: 1fr 88px;
  align-items: center;
  width: 300px;
}
#field, #bat {
  grid-column: 1 / -1;
  width: 100%;
}
#field {
  border-radius: 12px 12px 0 0;
  background: #16205e;
}
#bat {
  height: 36px;
  /* 1px 겹쳐야 놀이판과의 사이로 흰 줄이 안 보여요 */
  margin: -1px 0 8px;
  border-radius: 0 0 12px 12px;
  background: #26337f;
  appearance: none;
}
#bat::-webkit-slider-thumb {
  width: 60px;
  height: 36px;
  border-radius: 8px;
  background: #ffd65a;
  appearance: none;
}
#bat::-moz-range-thumb {
  width: 60px;
  height: 36px;
  border: 0;
  border-radius: 8px;
  background: #ffd65a;
}
#bat:focus-visible { outline: 3px solid #b3400a; }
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
    code: `const ctx = document.querySelector('#field').getContext('2d');
const bat = document.querySelector('#bat');
const talk = document.querySelector('#talk');
let bricks, ball, frame, last = 0;

// 벽돌은 92 × 28 이에요. 가운데끼리 이만큼 가까우면 닿은 거예요
const touches = (brick) =>
  Math.abs(ball.x - brick.x) < 55 && Math.abs(ball.y - brick.y) < 23;

function move(dt) {
  ball.x += ball.vx * dt;
  ball.y += ball.vy * dt;
  if (ball.x < 9) ball.vx = Math.abs(ball.vx);
  if (ball.x > 591) ball.vx = -Math.abs(ball.vx);
  if (ball.y < 9) ball.vy = Math.abs(ball.vy);
  const off = ball.x - bat.valueAsNumber;
  if (ball.y > 291 && Math.abs(off) < 69) {
    ball.vx = off * 6;
    ball.vy = -Math.abs(ball.vy);
  }
  const hit = bricks.find(touches);
  if (!hit) return;
  if (Math.abs(ball.x - hit.x) > 46) ball.vx *= -1;
  else ball.vy *= -1;
  bricks = bricks.filter((brick) => !touches(brick));
}

function loop(time) {
  move(Math.min(time - last, 40) / 1000);
  last = time;
  ctx.clearRect(0, 0, 600, 300);
  for (const { x, y, w = 92, h = 28 } of [ball, ...bricks]) {
    ctx.fillStyle = \`hsl(\${y * 2} 90% 75%)\`;
    ctx.fillRect(x - w / 2, y - h / 2, w, h);
  }
  if (ball.y < 330 && bricks.length) frame = requestAnimationFrame(loop);
  else talk.textContent = bricks.length ? '공을 놓쳤어요.' : '다 깼어요!';
}

document.querySelector('#go').addEventListener('click', () => {
  bricks = Array.from({ length: 18 }, (_, i) => ({
    x: 50 + (i % 6) * 100,
    y: 30 + Math.floor(i / 6) * 34,
  }));
  ball = { x: 300, y: 180, w: 18, h: 18, vx: 150, vy: 320 };
  talk.textContent = '막대를 끌거나 ← → 를 눌러요.';
  bat.focus();
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(loop);
});`,
    act: "document.querySelector('#go').click(); cancelAnimationFrame(frame); bricks = bricks.filter((b, i) => ![4, 8, 9, 10, 13, 14, 15, 16].includes(i)); Object.assign(ball, { x: 340, y: 200 }); bat.value = 396; loop(1e9); cancelAnimationFrame(frame)",
    see: ['canvas-loop', 'request-animation-frame', 'math-abs', 'html:input-range', 'make-bounce-ball', 'make-snake', 'canvas-rect'],
    kw: '게임 벽돌깨기 브릭 브레이커 breakout brick breaker 알카노이드 공 튕기기 충돌 검사 부딪힘 게임 만들기',
  },
  {
    id: 'make-whack-a-mole', name: '두더지 잡기', ko: '20초 동안 열다섯 마리', cat: 'play', lv: 2, kind: 'make',
    easy: '구멍 여섯 곳에서 튀어나오는 두더지를 누르거나, 구멍의 번호를 키보드로 쳐서 잡아요. 시간이 갈수록 빨리 숨어요.',
    pro: '두더지가 있는 구멍의 번호는 mole 하나에만 있고, show() 가 그것을 보고 화면을 맞춰요. 잡으면 mole 을 바로 비워서 한 마리를 두 번 세지 않아요. 스무 초는 줄어드는 막대의 움직임 하나로 재요. animate() 가 돌려준 clock 이 끝나면 놀이도 끝나고, clock.currentTime 을 보고 두더지를 점점 빨리 바꿔요. 그래서 막대와 실제 시간이 어긋날 일이 없어요. 옮길 때는 있던 구멍을 빼고 골라서 제자리에 머물지 않아요.',
    tips: ['비었다는 표시를 -1 로 두면 0 을 눌렀을 때 0 - 1 과 같아져 점수가 올라요. null 처럼 나올 수 없는 값으로 둬요.', '두더지를 지우고 새로 만들지 않고 class 만 붙였다 떼요. 단추가 그대로라 Tab 으로 옮겨 둔 초점도 안 잃어요.', '빨리 두 번 두드리면 휴대폰이 화면을 키우기도 해요. 단추에 touch-action: manipulation 을 줘요.'],
    html: `<section class="moles">
  <div id="bar"></div>
  <div id="holes">
    <button>1<i></i></button>
    <button>2<i></i></button>
    <button>3<i></i></button>
    <button>4<i></i></button>
    <button>5<i></i></button>
    <button>6<i></i></button>
  </div>
  <p id="talk" role="status">열다섯 마리를 잡으면 이겨요.</p>
  <button id="go">시작</button>
</section>`,
    css: `.moles {
  display: grid;
  grid-template-columns: 1fr 88px;
  gap: 8px;
  align-items: center;
  width: 300px;
}
#bar {
  grid-column: 1 / -1;
  height: 10px;
  border-radius: 5px;
  background: linear-gradient(#b3400a 0 0) 0 / 100% no-repeat #dbe1ff;
}
#holes {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: repeat(3, 1fr);
  border-radius: 14px;
  background: #a9d18e;
}
#holes button {
  position: relative;
  height: 76px;
  padding: 46px 0 0;
  border: 0;
  background: radial-gradient(36px 12px at 50% 58px, #3b2a20 97%, #a9d18e00);
  color: #fff;
  font: 700 13px/24px system-ui, sans-serif;
  touch-action: manipulation;
}
#holes i {
  position: absolute;
  inset: 8px 50% 22px calc(50% - 22px);
  width: 44px;
  border-radius: 22px 22px 8px 8px;
  background:
    radial-gradient(circle at 50% 27px, #ff9d7a 5px, transparent 6px),
    radial-gradient(circle at 14px 17px, #1b1d22 3px, transparent 4px),
    radial-gradient(circle at 30px 17px, #1b1d22 3px, #a8714a 4px);
  scale: 1 0;
  transform-origin: 50% 100%;
}
#holes .up i { scale: 1; }
#talk { margin: 0; }
#go {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
@media (prefers-reduced-motion: no-preference) {
  #holes i { transition: scale 0.1s; }
}`,
    code: `const holes = [...document.querySelectorAll('#holes button')];
const bar = document.querySelector('#bar');
const talk = document.querySelector('#talk');
const GOAL = 15;
let mole = null;
let score = 0;
let clock, timer;

function show(at) {
  mole = at;
  holes.forEach((hole, i) => hole.classList.toggle('up', i === at));
}

function pop() {
  const others = [...holes.keys()].filter((i) => i !== mole);
  show(others[Math.floor(Math.random() * others.length)]);
  // 처음에는 0.9초, 끝날 때쯤에는 0.4초 만에 자리를 옮겨요
  timer = setTimeout(pop, 900 - clock.currentTime / 40);
}

function hit(i) {
  if (i !== mole) return;
  score += 1;
  show(null);
  talk.textContent = \`\${score}마리!\`;
  clearTimeout(timer);
  timer = setTimeout(pop, 250);
}

function end() {
  clearTimeout(timer);
  show(null);
  const won = score >= GOAL;
  talk.textContent = \`\${score}마리. \${won ? '이겼어요!' : '조금 아쉬워요.'}\`;
}

document.querySelector('#go').addEventListener('click', () => {
  clearTimeout(timer);
  clock?.cancel();
  clock = bar.animate({ backgroundSize: ['100%', '0%'] }, 20000);
  clock.onfinish = end;
  score = 0;
  talk.textContent = '나왔다!';
  pop();
});
holes.forEach((hole, i) => hole.addEventListener('click', () => hit(i)));
document.addEventListener('keydown', (event) => hit(Number(event.key) - 1));`,
    act: "document.querySelector('#go').click(); for (let i = 0; i < 7; i++) { hit(mole); await new Promise((r) => setTimeout(r, 270)) } clearTimeout(timer); bar.style.backgroundSize = '70%'",
    see: ['set-timeout', 'clear-timeout', 'element-animate', 'class-list', 'key-names', 'css:touch-action', 'make-reaction', 'make-stopwatch'],
    kw: '게임 두더지잡기 두더지 게임 whack a mole 랜덤 위치 제한 시간 점수 순발력 타이머 게임 만들기',
  },
  {
    id: 'make-reaction', name: '반응 빠르기', ko: '초록이 되면 누르기', cat: 'play', lv: 2, kind: 'make',
    easy: '누르면 주황으로 바뀌고, 언제일지 모르는 때에 초록이 돼요. 초록을 보고 다시 누르기까지 걸린 시간을 재요.',
    pro: '쉬는 때, 기다리는 때, 누를 때의 세 상태가 있고, 같은 판을 눌러도 상태마다 할 일이 달라요. 그 일을 press 라는 객체에 상태의 이름으로 적어 두고 press[state]() 로 불러요. 초록이 되기까지는 1초에서 4초 사이에서 무작위로 골라요. 늘 같으면 보지 않고 박자로 누를 수 있거든요. 걸린 시간은 performance.now() 두 번의 차이예요. 컴퓨터의 시계를 고쳐도 흔들리지 않아요. 크롬은 0.1밀리초, 사파리와 파이어폭스는 1밀리초 단위로 재요.',
    tips: ['너무 일찍 눌렀을 때 타이머를 지우지 않으면, 쉬는 중인데 혼자 초록이 돼요.', 'click 은 손을 뗄 때 와요. 누른 순간을 재려면 pointerdown 과 keydown 을 써요.', '화면과 마우스가 늦는 만큼이 더해져서 실제보다 몇십 밀리초 느리게 나와요. 같은 기기의 기록끼리 견줘요.'],
    html: `<section class="react">
  <button id="pad"></button>
  <p id="log" role="status">대개 200에서 300밀리초쯤 나와요.</p>
</section>`,
    css: `.react { width: 300px; }
#pad {
  width: 100%;
  height: 160px;
  border: 0;
  border-radius: 18px;
  background: #16205e;
  color: #fff;
  font: inherit;
  font-size: 18px;
  touch-action: manipulation;
  user-select: none;
  white-space: pre-line;
}
#pad::first-line {
  font-size: 34px;
  font-weight: 700;
}
#pad[data-state="wait"] { background: #b3400a; }
#pad[data-state="go"] { background: #1f7a43; }
#log { margin: 8px 0; }`,
    code: `const pad = document.querySelector('#pad');
const log = document.querySelector('#log');
let best = Infinity;
let state, timer, shown;

function enter(name, text) {
  state = name;
  pad.dataset.state = name;
  pad.textContent = text;
}

// 상태의 이름마다, 그때 누르면 할 일이에요
const press = {
  rest() {
    enter('wait', '기다려요\\n초록이 되면 눌러요');
    timer = setTimeout(() => {
      enter('go', '지금!');
      shown = performance.now();
    }, 1000 + Math.random() * 3000);
  },
  wait() {
    clearTimeout(timer);
    enter('rest', '너무 빨라요\\n눌러서 다시 하기');
  },
  go() {
    const ms = Math.round(performance.now() - shown);
    best = Math.min(best, ms);
    enter('rest', \`\${ms}밀리초\\n눌러서 다시 하기\`);
    log.textContent = \`이번에는 \${ms}, 가장 빠른 기록은 \${best}밀리초\`;
  },
};

pad.addEventListener('pointerdown', () => press[state]());
pad.addEventListener('keydown', (event) => {
  if (event.repeat || !['Enter', ' '].includes(event.key)) return;
  event.preventDefault();
  press[state]();
});
enter('rest', '시작\\n눌러서 해 보기');`,
    act: "for (const ms of [243, 287]) { enter('go', ''); shown = performance.now() - ms; press.go() } enter('go', '지금!')",
    see: ['performance-now', 'idea-state-machine', 'set-timeout', 'clear-timeout', 'event-pointer', 'key-hold', 'make-stopwatch', 'make-whack-a-mole'],
    kw: '반응속도 반응 속도 테스트 순발력 측정 신호등 게임 reaction time test 밀리초 빠르기 재기',
  },
  {
    id: 'make-ladder', name: '사다리 타기', ko: '여행에서 맡을 일 정하기', cat: 'play', lv: 3, kind: 'make',
    easy: '이름을 누르면 선이 사다리를 타고 내려가 맡을 일을 알려 줘요. 다시 놓기를 누르면 가로대가 새로 놓여요.',
    pro: '사다리는 줄마다 가로대가 하나씩이라, 그 왼쪽 세로줄의 번호만 배열 rungs 에 적으면 돼요. ride() 는 위에서부터 한 줄씩 보며 제 자리에 가로대가 걸리면 옆줄로 건너가요. 지나간 길은 SVG path 의 V(아래로)와 H(옆으로)로 이어 적어요. 가로대 하나는 두 사람의 자리를 맞바꿀 뿐이라, 아무리 많이 놓아도 둘이 같은 곳에 닿지 않아요. pathLength 를 1 로 적어 둬서 길이가 저마다 달라도 점선을 1 에서 0 으로 밀면 다 그려져요.',
    tips: ['같은 자리에 가로대를 이어 놓으면 갔다가 도로 와서 없는 것과 같아요. 바로 윗줄의 자리는 빼고 골라요. 셋이 타면 남는 자리가 하나라 결과가 뻔해지니 빼지 않아요.', '선이 내려가는 사이에 다시 놓으면 옛 답이 새 사다리에 적힐 수 있어요. 끝났을 때 d 가 그대로인지 봐요.', '가로대가 적으면 바로 아래로 떨어질 때가 많아서 공평하지 않아요. 네 사람은 여덟 개로도 거의 공평하지만, 여섯이면 서른 개는 놓아야 그만큼 공평해요.'],
    html: `<section class="ladder">
  <div class="row">
    <button>봄</button>
    <button>여름</button>
    <button>가람</button>
    <button>나래</button>
  </div>
  <svg viewBox="0 0 300 112" aria-hidden="true">
    <path id="lines"/>
    <path class="way" pathLength="1" stroke="#3451c6"/>
    <path class="way" pathLength="1" stroke="#b3400a"/>
    <path class="way" pathLength="1" stroke="#3d8b52"/>
    <path class="way" pathLength="1" stroke="#e0a100"/>
  </svg>
  <ol class="row" aria-live="polite">
    <li data-job="운전"></li>
    <li data-job="사진"></li>
    <li data-job="지도"></li>
    <li data-job="간식"></li>
  </ol>
  <button id="again">다시 놓기</button>
</section>`,
    css: `.ladder { width: 300px; }
.ladder button {
  height: 40px;
  border: 0;
  border-radius: 10px;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
  font-weight: 700;
}
.row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
  text-align: center;
}
.row li {
  border-radius: 10px;
  background: #f4f5ff;
  line-height: 34px;
}
.ladder svg {
  display: block;
  width: 100%;
}
.ladder path {
  fill: none;
  stroke-linejoin: round;
  stroke-width: 6;
}
#lines { stroke: #c3c8d4; }
.way { stroke-dasharray: 1; }
.ladder #again {
  width: 100%;
  margin-top: 8px;
  background: #3451c6;
  color: #fff;
}`,
    code: `const names = document.querySelectorAll('.row button');
const ends = document.querySelectorAll('.row li');
const ways = document.querySelectorAll('.way');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const x = (col) => 34 + col * 77;
const y = (row) => 12 + row * 12;
let rungs;

function ride(col) {
  let path = \`M\${x(col)} 0\`;
  rungs.forEach((left, row) => {
    if (left === col) col += 1;
    else if (left === col - 1) col -= 1;
    path += \`V\${y(row)}H\${x(col)}\`;
  });
  return [\`\${path}V112\`, col];
}

function deal() {
  rungs = [];
  for (let row = 0; row < 8; row++) {
    const rest = [0, 1, 2].filter((left) => left !== rungs.at(-1));
    rungs.push(rest[Math.floor(Math.random() * rest.length)]);
  }
  const posts = [0, 1, 2, 3].map((col) => \`M\${x(col)} 0V112\`);
  const bars = rungs.map((left, row) => \`M\${x(left)} \${y(row)}h77\`);
  const lines = [...posts, ...bars].join('');
  document.querySelector('#lines').setAttribute('d', lines);
  ways.forEach((way) => way.removeAttribute('d'));
  ends.forEach((end) => end.replaceChildren('?'));
}

names.forEach((name, i) => {
  name.addEventListener('click', () => {
    const way = ways[i];
    if (way.hasAttribute('d')) return;
    const [path, col] = ride(i);
    way.setAttribute('d', path);
    const time = calm.matches ? 0 : 1600;
    const run = way.animate({ strokeDashoffset: [1, 0] }, time);
    run.onfinish = () => {
      // 그사이에 사다리를 새로 놓았으면 그만둬요
      if (way.getAttribute('d') !== path) return;
      ends[col].textContent = \`\${name.textContent} \${ends[col].dataset.job}\`;
    };
  });
});
document.querySelector('#again').addEventListener('click', deal);
deal();`,
    act: "document.querySelectorAll('.row button').forEach((b) => b.click()); await new Promise((r) => setTimeout(r, 1700))",
    see: ['element-animate', 'html:svg-path-line', 'css:idea-line-draw', 'html:vs-svg-canvas', 'template-literal', 'make-roulette', 'make-shuffle'],
    kw: '사다리타기 제비뽑기 추첨 당첨 순서 정하기 역할 나누기 벌칙 ladder game amidakuji 랜덤 뽑기',
  },
  {
    id: 'make-paint', name: '그림판', ko: '끄는 대로 선 긋기', cat: 'play', lv: 2, kind: 'make',
    easy: '종이 위를 끌면 선이 그려지고, 톡 누르면 점이 찍혀요. 색과 굵기를 바꿔 가며 그려요. 키보드로는 화살표 키로 그어요.',
    pro: '포인터는 지나간 길을 다 알려 주지 않고 띄엄띄엄 알려 줘요. 그래서 자리마다 점을 찍지 않고, 바로 앞 자리에서 지금 자리까지 선을 그어 이어요. lineCap 을 round 로 두면 이은 곳이 둥글게 메워져요. setPointerCapture() 를 부르면 종이 밖으로 나가거나 밖에서 손을 떼도 그 이벤트가 종이로 와요. 그래서 지금 그리는 중인지 따로 적어 두지 않고 hasPointerCapture() 로 물어봐요.',
    tips: ['캔버스에 touch-action: none 을 줘요. 없으면 손가락으로 그을 때 화면이 굴러가면서 선이 끊겨요.', '획을 시작할 때마다 getImageData() 로 그림을 담아 두면, putImageData() 로 되돌리기를 만들 수 있어요.', '빨리 그으면 선이 각져 보여요. getCoalescedEvents() 로 그사이의 자리까지 받아 이으면 부드러워요.'],
    html: `<section class="paint">
  <canvas id="paper" width="600" height="320" tabindex="0"
    role="application" aria-label="그림 종이"></canvas>
  <input type="color" id="ink" value="#3451c6" aria-label="색">
  <input type="range" id="size" min="4" max="40" value="14"
    aria-label="굵기">
  <button id="clear">새 종이</button>
</section>`,
    css: `.paint {
  display: grid;
  grid-template-columns: 48px 1fr 84px;
  gap: 10px;
  width: 300px;
}
#paper {
  grid-column: 1 / -1;
  width: 100%;
  border-radius: 12px;
  box-shadow: 0 0 0 2px #c3ccf5;
  cursor: crosshair;
  touch-action: none;
}
#paper:focus-visible { outline: 3px solid #b3400a; }
#ink {
  width: 100%;
  height: 44px;
  padding: 0;
  border: 0;
  background: none;
}
#size {
  width: 100%;
  margin: 0;
  accent-color: #3451c6;
}
#clear {
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const paper = document.querySelector('#paper');
const ink = document.querySelector('#ink');
const size = document.querySelector('#size');
const ctx = paper.getContext('2d');
const steps = {
  ArrowUp: [0, -12],
  ArrowDown: [0, 12],
  ArrowLeft: [-12, 0],
  ArrowRight: [12, 0],
};
let pen = { x: 300, y: 160 };
ctx.lineCap = 'round';

// 펜이 있던 자리에서 새 자리까지 그어요
function lineTo(x, y) {
  ctx.strokeStyle = ink.value;
  ctx.lineWidth = size.value;
  ctx.beginPath();
  ctx.moveTo(pen.x, pen.y);
  ctx.lineTo(x, y);
  ctx.stroke();
  pen = { x, y };
}

paper.addEventListener('pointerdown', (event) => {
  if (event.button || !event.isPrimary) return;
  paper.setPointerCapture(event.pointerId);
  // 600칸짜리를 300px 로 보여 주니, 누른 자리도 두 배예요
  pen = { x: event.offsetX * 2, y: event.offsetY * 2 };
  // 길이가 0 인 선은 점으로 안 찍히기도 해서 조금 길게 그어요
  lineTo(pen.x + 0.1, pen.y);
});
paper.addEventListener('pointermove', (event) => {
  if (!paper.hasPointerCapture(event.pointerId)) return;
  lineTo(event.offsetX * 2, event.offsetY * 2);
});
paper.addEventListener('keydown', (event) => {
  const step = steps[event.key];
  if (!step) return;
  event.preventDefault();
  const x = Math.min(600, Math.max(0, pen.x + step[0]));
  const y = Math.min(320, Math.max(0, pen.y + step[1]));
  lineTo(x, y);
});
document.querySelector('#clear').addEventListener('click', () => {
  ctx.clearRect(0, 0, 600, 320);
});`,
    act: "const draw = (color, width, ...to) => { ink.value = color; size.value = width; pen = { x: to[0], y: to[1] }; for (let i = 2; i < to.length; i += 2) lineTo(to[i], to[i + 1]); }; draw('#ffb02e', 40, 462, 70, 478, 62, 494, 74, 486, 90, 466, 86, 470, 72); draw('#ffb02e', 8, 478, 22, 478, 12); draw('#ffb02e', 8, 532, 76, 544, 76); draw('#ffb02e', 8, 440, 38, 430, 30); draw('#ffb02e', 8, 518, 40, 528, 30); draw('#4f7a5a', 18, 40, 220, 130, 96, 196, 178, 262, 112, 350, 222); draw('#3451c6', 14, 24, 262, 64, 246, 104, 262, 144, 246, 184, 262, 224, 246, 264, 262, 304, 246, 344, 262, 384, 246, 424, 262, 464, 246, 504, 262, 544, 246, 576, 260); draw('#3451c6', 14, 64, 298, 104, 284, 144, 298, 184, 284, 224, 298, 264, 284, 304, 298, 344, 284)",
    see: ['pointer-capture', 'event-pointer', 'canvas-path', 'canvas-style', 'css:touch-action', 'html:input-color', 'canvas-to-blob', 'make-undo'],
    kw: '그림판 만들기 낙서장 그리기 drawing paint canvas 마우스로 그리기 손글씨 서명 펜 붓 굵기',
  },
  {
    id: 'make-snow', name: '눈 내리는 그림', ko: '점 여러 개로 내리는 눈', cat: 'play', lv: 2, kind: 'make',
    easy: '밤하늘에 흰 점 140개가 내려와요. 바람을 좌우로 바꿀 수 있고, 멈출 수도 있어요.',
    pro: '눈송이마다 자리와 가까운 정도(near)만 적어 두고, 장면마다 모두 지우고 새 자리에 다시 그려요. near 하나로 크기, 빠르기, 진하기를 함께 정해요. 앞의 눈은 크고 빠르고 뒤의 눈은 작고 느려서 깊이가 느껴져요. 바닥에 닿은 눈은 버리지 않고 나머지(%)로 맨 위에 돌려놓아요. 그래서 140개로 끝없이 내려요. 움직인 거리는 빠르기에 지난 시간을 곱한 값이라, 1초에 120번 그리는 화면에서도 똑같이 내려요.',
    tips: ['저절로 움직이기 시작해 5초 넘게 이어지는 그림에는 멈추는 단추를 둬요. 옆의 글을 읽기 힘든 사람이 있어요.', '쪽의 배경으로 쓴다면 IntersectionObserver 로 화면에 보일 때만 그려요. 안 보이는 눈에 배터리를 쓰지 않아요.', '바람이 왼쪽으로 불면 x 가 음수가 되기 쉬워요. 음수의 나머지는 음수라, 너비를 한 번 더한 뒤에 나눠요.'],
    html: `<div class="night">
  <canvas id="sky" width="600" height="320" role="img"
    aria-label="눈 내리는 밤"></canvas>
</div>
<div class="tools">
  <label for="wind">바람</label>
  <input type="range" id="wind" min="-240" max="240" value="60">
  <button id="play">내리기</button>
</div>`,
    css: `.night {
  width: 300px;
  border-radius: 14px;
  background:
    radial-gradient(circle at 76% 24%, #ffe9a8 18px, #0000 19px),
    radial-gradient(200px 46px at 24% 100%, #f4f5ff 98%, #0000),
    radial-gradient(180px 64px at 92% 100%, #c9d3ff 98%, #0000),
    linear-gradient(#16205e, #5468bd);
}
#sky {
  display: block;
  width: 100%;
}
.tools {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 300px;
  margin-top: 10px;
}
#wind {
  flex: 1;
  min-width: 0;
  accent-color: #3451c6;
}
#play {
  width: 84px;
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const ctx = document.querySelector('#sky').getContext('2d');
const wind = document.querySelector('#wind');
const button = document.querySelector('#play');
// near 가 1 에 가까울수록 앞에 있는 눈이에요
const flakes = Array.from({ length: 140 }, () => ({
  x: Math.random() * 640,
  y: Math.random() * 340,
  near: 0.25 + Math.random() * 0.75,
}));
let frame;
let last = 0;

function fall(dt) {
  ctx.clearRect(0, 0, 600, 320);
  ctx.fillStyle = '#fff';
  for (const flake of flakes) {
    const { near } = flake;
    flake.y = (flake.y + 130 * near * dt) % 340;
    flake.x = (flake.x + wind.value * near * dt + 640) % 640;
    const sway = Math.sin(flake.y / 30 + near * 20) * 10;
    ctx.globalAlpha = near;
    ctx.beginPath();
    ctx.arc(flake.x - 20 + sway, flake.y - 10, near * 6, 0, Math.PI * 2);
    ctx.fill();
  }
}

function loop(time) {
  fall(Math.min(time - last, 50) / 1000);
  last = time;
  frame = requestAnimationFrame(loop);
}

function toggle() {
  if (frame) frame = cancelAnimationFrame(frame);
  else frame = requestAnimationFrame(loop);
  button.textContent = frame ? '멈추기' : '내리기';
}

button.addEventListener('click', toggle);
fall(0);
// 움직임을 줄인 사람에게는 멈춘 채로 보여 줘요
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) toggle();`,
    act: "cancelAnimationFrame(frame); fall(0)",
    see: ['canvas-arc', 'canvas-loop', 'request-animation-frame', 'op-arithmetic', 'intersection-observer', 'css:mq-prefers-reduced-motion', 'css:make-night-sky', 'make-firework'],
    kw: '눈 내리기 눈송이 snow snowfall 겨울 배경 파티클 particle canvas 눈 효과 비 내리기 꽃잎',
  },
  {
    id: 'make-firework', name: '불꽃놀이', ko: '누른 곳에서 터지기', cat: 'play', lv: 3, kind: 'make',
    easy: '밤하늘을 누르면 그 자리에서 불꽃이 터져요. 불티 90개가 사방으로 퍼졌다가, 꼬리를 남기며 떨어지면서 사라져요.',
    pro: '불티마다 자리, 빠르기(vx, vy), 남은 힘(life)을 적어 둬요. 각도를 하나 뽑아 가로는 cos 으로, 세로는 sin 으로 나누면 사방으로 퍼져요. 장면마다 vy 를 조금씩 키우는 것이 중력이에요. 꼬리는 따로 그리지 않아요. 앞 장면을 지우는 대신 밤하늘색을 옅게 덮으면, 지나온 자리가 서서히 흐려져서 꼬리로 보여요. 불티가 다 사라지면 다음 장면을 부르지 않아요. 누르지 않는 동안에는 아무 일도 하지 않는 거예요.',
    tips: ['옅게 덮기만 하면 흐린 자국이 끝내 남아요. 불티가 모두 사라졌을 때 clearRect() 로 한 번 깨끗이 지워요.', '키보드로 누른 click 에는 누른 자리가 없어요. event.detail 이 0 이면 아무 데서나 터뜨려요.', '움직임을 줄인 사람에게는 활짝 퍼진 모습 한 장만 그려요. 누른 보람은 남고 눈은 편해요.'],
    html: `<button id="sky" aria-label="불꽃 쏘기">
  <canvas width="600" height="360"></canvas>
</button>
<p>밤하늘 아무 데나 눌러 보세요.</p>`,
    css: `#sky {
  display: block;
  width: 300px;
  padding: 0;
  border: 0;
  border-radius: 14px;
  background: #16205e;
  overflow: hidden;
  cursor: pointer;
  touch-action: manipulation;
}
#sky:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
canvas {
  display: block;
  width: 100%;
}
p { margin: 8px 0 0; }`,
    code: `const sky = document.querySelector('#sky');
const ctx = sky.querySelector('canvas').getContext('2d');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let sparks = [];
let frame = null;
let last = 0;

function burst(x, y) {
  const color = \`hsl(\${Math.random() * 360} 100% 75%)\`;
  for (let i = 0; i < 90; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 60 + Math.random() * 200;
    const vx = Math.cos(angle) * speed;
    const vy = Math.sin(angle) * speed;
    sparks.push({ x, y, vx, vy, color, life: 0.6 + Math.random() * 0.4 });
  }
}

function draw(dt) {
  ctx.globalAlpha = dt * 12;
  ctx.fillStyle = '#16205e';
  ctx.fillRect(0, 0, 600, 360);
  for (const spark of sparks) {
    spark.vy += 160 * dt;
    spark.x += spark.vx * dt;
    spark.y += spark.vy * dt;
    spark.life -= dt * 0.7;
    ctx.globalAlpha = Math.max(0, spark.life);
    ctx.fillStyle = spark.color;
    ctx.fillRect(spark.x - 3, spark.y - 3, 6, 6);
  }
  sparks = sparks.filter((spark) => spark.life > 0);
}

function loop(time) {
  draw(Math.min(time - last, 30) / 1000);
  last = time;
  frame = sparks.length ? requestAnimationFrame(loop) : null;
  if (!frame) ctx.clearRect(0, 0, 600, 360);
}

sky.addEventListener('click', (event) => {
  if (event.detail) burst(event.offsetX * 2, event.offsetY * 2);
  else burst(100 + Math.random() * 400, 80 + Math.random() * 160);
  // 움직임을 줄인 사람에게는 0.45초 뒤의 모습 한 장만 그려요
  if (calm.matches) for (let i = 0; i < 15; i++) draw(0.03);
  else frame ??= requestAnimationFrame(loop);
});`,
    act: "const go = (n) => { for (let i = 0; i < n; i++) draw(0.03); }; const tint = (color) => sparks.slice(-90).forEach((s) => { s.color = color; }); burst(150, 130); tint('#9fc3ff'); go(6); burst(460, 120); tint('#ffd65a'); go(6); burst(300, 210); tint('#ff9d7a'); go(6)",
    see: ['canvas-loop', 'math-trig', 'canvas-rect', 'event-click', 'op-logical-assign', 'css:make-burst', 'html:canvas', 'make-snow'],
    kw: '불꽃놀이 폭죽 축포 firework fireworks confetti 파티클 particle 터지는 효과 중력 꼬리 잔상 canvas',
  },
  {
    id: 'make-bounce-ball', name: '튀는 공', ko: '벽에 닿으면 되돌기', cat: 'play', lv: 2, kind: 'make',
    easy: '공이 상자 안을 돌아다니다가 벽에 닿으면 튕겨요. 지나온 길이 선으로 남아서 어떻게 꺾이는지 보여요. 상자를 누르면 그 자리에 공이 하나 더 생겨요.',
    pro: '공은 자리(x, y)와 1초에 가는 거리(vx, vy)를 가진 객체예요. 장면마다 지난 시간만큼 나아가고, 반지름까지 셈에 넣어 벽을 넘었는지 봐요. 가로와 세로를 따로 보니까 비스듬히 부딪혀도 거울에 비친 듯 튕겨요. 넘었을 때는 방향을 뒤집지 않고 새로 정해요. 왼쪽 벽이면 vx 를 양수로, 오른쪽 벽이면 음수로 두는 거예요. 그러면 벽 바로 옆에 공을 넣어도 늘 안쪽으로 가요.',
    tips: ['vx 에 -1 을 곱해 뒤집으면, 다음 장면에도 아직 벽 속일 때 또 뒤집혀요. 공이 벽에 붙어 부르르 떨어요.', '공끼리도 부딪히게 하려면 Math.hypot() 으로 가운데 사이의 거리를 재요. 반지름의 합보다 짧으면 닿은 거예요.', '꾸밈일 뿐이라면 CSS 애니메이션 둘로도 돼요. 가로와 세로를 따로 alternate 로 오가게 하면 비스듬히 튕겨요.'],
    html: `<canvas id="box" width="600" height="320" role="img"
  aria-label="공이 튀는 상자"></canvas>
<div class="tools">
  <button id="add">공 넣기</button>
  <label><input type="checkbox" id="play"> 움직이기</label>
</div>`,
    css: `#box {
  display: block;
  width: 300px;
  border-radius: 14px;
  background: #16205e;
  touch-action: manipulation;
}
.tools {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 10px;
}
#add {
  width: 104px;
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
  touch-action: manipulation;
}
label {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 44px;
}
#play {
  width: 22px;
  height: 22px;
  margin: 0;
  accent-color: #3451c6;
}`,
    code: `const box = document.querySelector('#box');
const play = document.querySelector('#play');
const ctx = box.getContext('2d');
let balls = [], last = 0;
ctx.lineWidth = 4;

function add(x, y) {
  const angle = Math.random() * Math.PI * 2;
  const vx = Math.cos(angle) * 280;
  const vy = Math.sin(angle) * 280;
  const r = 16 + Math.random() * 16;
  const color = \`hsl(\${angle}rad 90% 75%)\`;
  // 서른 개까지만 두고, 넘치면 먼저 넣은 공부터 빼요
  balls = [...balls.slice(-29), { x, y, vx, vy, r, color, path: [] }];
  draw(0);
}

function draw(dt) {
  ctx.clearRect(0, 0, 600, 320);
  for (const ball of balls) {
    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;
    const { x, y, vx, vy, r } = ball;
    if (x < r) ball.vx = Math.abs(vx);
    if (x > 600 - r) ball.vx = -Math.abs(vx);
    if (y < r) ball.vy = Math.abs(vy);
    if (y > 320 - r) ball.vy = -Math.abs(vy);
    ball.path = [...ball.path.slice(-30), [x, y]];
    ctx.fillStyle = ctx.strokeStyle = ball.color;
    ctx.beginPath();
    ball.path.forEach(([pastX, pastY]) => ctx.lineTo(pastX, pastY));
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function loop(time) {
  if (play.checked) draw(Math.min(time - last, 30) / 1000);
  last = time;
  requestAnimationFrame(loop);
}
document.querySelector('#add').addEventListener('click', () => add(300, 160));
box.addEventListener('click', (event) => {
  add(event.offsetX * 2, event.offsetY * 2);
});
play.checked = !matchMedia('(prefers-reduced-motion: reduce)').matches;
add(180, 120);
requestAnimationFrame(loop);`,
    act: "play.checked = false; balls = []; add(90, 150); add(470, 110); add(250, 230); add(390, 200); Object.assign(balls[0], { vx: -230, vy: -160 }); Object.assign(balls[1], { vx: 250, vy: 125 }); Object.assign(balls[2], { vx: 170, vy: 220 }); Object.assign(balls[3], { vx: -60, vy: -270 }); for (let i = 0; i < 36; i++) draw(0.02)",
    see: ['canvas-arc', 'canvas-loop', 'math-abs', 'math-hypot', 'math-trig', 'css:make-bounce', 'make-breakout'],
    kw: '공 튀기기 튕기는 공 bouncing ball 벽 충돌 반사 물리 canvas 움직이는 공 애니메이션',
  },
  {
    id: 'make-fractal-tree', name: '가지 치는 나무', ko: '스스로를 부르는 가지', cat: 'play', lv: 3, kind: 'make',
    easy: '가지 하나를 긋고, 그 끝에서 같은 일을 두 번 되풀이해요. 벌어진 정도와 갈라지는 횟수를 밀어 보면 전혀 다른 나무가 돼요.',
    pro: '가지를 긋는 함수가 제 안에서 스스로를 두 번 불러요. 이것이 재귀예요. 부를 때마다 길이를 0.78배로 줄이고 남은 횟수를 1 줄여요. 남은 횟수가 0 이면 바로 돌아가는 첫 줄이 멈추는 조건이에요. 왼쪽 가지를 끝까지 다 그린 다음에야 오른쪽 가지로 넘어가요. 끝점은 각도와 길이로 셈해요. 캔버스는 아래로 갈수록 y 가 커서, 위로 뻗는 각도는 -90도예요.',
    tips: ['한 번 더 갈라질 때마다 그릴 가지가 두 배로 늘어요. 10번이면 1,023개지만 20번이면 백만 개가 넘어 화면이 한참 굳어요.', '멈추는 조건을 빠뜨리면 끝없이 스스로를 부르다가 Maximum call stack size exceeded 같은 오류가 나요.', '가지마다 각도와 길이에 무작위를 조금 섞으면 진짜 나무처럼 보여요.'],
    html: `<section class="tree">
  <canvas id="yard" width="600" height="340" role="img"
    aria-label="가지가 둘씩 갈라지는 나무"></canvas>
  <label for="wide">벌어지기</label>
  <input type="range" id="wide" min="0" max="90" value="24">
  <output id="turn" for="wide"></output>
  <label for="times">갈라지기</label>
  <input type="range" id="times" min="1" max="11" value="10">
  <output id="count" for="times"></output>
</section>`,
    css: `.tree {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 4px 12px;
  align-items: center;
  width: 300px;
}
#yard {
  grid-column: 1 / -1;
  width: 100%;
  border-radius: 14px;
  background: linear-gradient(#dbe1ff, #f4f5ff);
}
input {
  min-width: 0;
  height: 28px;
  margin: 0;
  accent-color: #3451c6;
}
output { width: 52px; }`,
    code: `const ctx = document.querySelector('#yard').getContext('2d');
const wide = document.querySelector('#wide');
const times = document.querySelector('#times');
const turn = document.querySelector('#turn');
const count = document.querySelector('#count');
ctx.lineCap = 'round';

function branch(x, y, angle, length, left) {
  if (left === 0) return;
  const endX = x + Math.cos(angle) * length;
  const endY = y + Math.sin(angle) * length;
  ctx.lineWidth = left > 2 ? left * 1.6 : 6;
  ctx.strokeStyle = left > 2 ? '#6b4a3a' : '#ff9d7a';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(endX, endY);
  ctx.stroke();
  const open = wide.value * Math.PI / 180;
  branch(endX, endY, angle - open, length * 0.78, left - 1);
  branch(endX, endY, angle + open, length * 0.78, left - 1);
}

function draw() {
  ctx.clearRect(0, 0, 600, 340);
  branch(300, 340, -Math.PI / 2, 76, times.valueAsNumber);
  turn.value = \`\${wide.value}도\`;
  count.value = \`\${(2 ** times.value - 1).toLocaleString()}개\`;
}

document.querySelector('.tree').addEventListener('input', draw);
draw();`,
    act: "",
    see: ['recursion', 'idea-call-stack', 'math-trig', 'canvas-path', 'make-binary-tree', 'make-hanoi', 'html:input-range', 'msg-call-stack'],
    kw: '프랙탈 나무 프랙털 fractal tree 재귀 함수 recursion 자기 닮음 가지치기 canvas 그림',
  },
  {
    id: 'make-life-game', name: '생명 게임', ko: '이웃을 세어 살고 죽기', cat: 'play', lv: 3, kind: 'make',
    easy: '칸마다 둘레의 여덟 칸을 보고 다음 세대를 정해요. 빈 칸은 산 이웃이 꼭 셋이면 태어나고, 산 칸은 둘이나 셋이면 살아남아요. 칸을 눌러 무늬를 그리고 시작해요.',
    pro: '수학자 존 콘웨이가 만들어 1970년에 알려진 놀이예요. 규칙은 이것뿐인데 걸어가는 무늬, 깜빡이는 무늬가 저절로 생겨요. 이웃은 번호가 1, 23, 24, 25 씩 다른 여덟 칸이에요. 288 로 나눈 나머지를 번호로 써서, 판의 끝은 반대쪽 끝으로 이어져요. 오른쪽 끝을 나가면 한 줄 아래의 왼쪽이에요. 칸에는 산 지 몇 세대째인지를 적어요. 그래서 갓 태어난 칸은 노랗게, 오래 산 칸은 파랗게 칠할 수 있어요. 다만 칸을 하나씩 그리는 일은 마우스나 손가락으로만 돼요. 키보드로도 그리게 하려면 화살표로 옮겨 다닐 칸 하나를 더 기억해요.',
    tips: ['칸을 제자리에서 하나씩 고치면, 뒤의 칸은 벌써 바뀐 이웃을 세게 돼요. map() 으로 새 배열을 다 만든 뒤에 바꿔요.', '세 칸을 나란히 그리면 가로와 세로로 번갈아 깜빡여요. 2 × 2 네모는 영영 그대로예요.', '판이 아주 넓으면 산 칸의 번호만 Set 에 담아 두는 편이 빨라요. 텅 빈 곳을 세지 않아도 되니까요.'],
    html: `<section class="life">
  <canvas id="board" width="600" height="300" role="img"
    aria-label="생명 게임 판"></canvas>
  <button id="run">시작</button>
  <button id="one">한 세대</button>
  <button class="fill" value="0.3">뿌리기</button>
  <button class="fill" value="0">비우기</button>
</section>`,
    css: `.life {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  width: 300px;
}
#board {
  grid-column: 1 / -1;
  width: 100%;
  border-radius: 10px;
  background: #16205e;
  cursor: pointer;
  touch-action: manipulation;
}
button {
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
  font-weight: 700;
  touch-action: manipulation;
}
#run {
  background: #3451c6;
  color: #fff;
}`,
    code: `const board = document.querySelector('#board');
const run = document.querySelector('#run');
const ctx = board.getContext('2d');
// 가로 24칸, 세로 12칸이라 바로 아래 칸은 번호가 24 커요
const around = [-25, -24, -23, -1, 1, 23, 24, 25];
let cells = Array(288).fill(0);
let frame, last = 0;

function draw() {
  cells.forEach((age, i) => {
    ctx.fillStyle = ['#26337f', '#ffd65a'][age] ?? '#9fc3ff';
    ctx.fillRect((i % 24) * 25 + 1, Math.floor(i / 24) * 25 + 1, 23, 23);
  });
}

function step() {
  cells = cells.map((age, i) => {
    const near = around.filter((n) => cells[(i + n + 288) % 288]).length;
    return near === 3 || (age && near === 2) ? age + 1 : 0;
  });
  draw();
}

function loop(time) {
  frame = requestAnimationFrame(loop);
  if (time - last < 200) return;
  last = time;
  step();
}

run.addEventListener('click', () => {
  frame = frame ? cancelAnimationFrame(frame) : requestAnimationFrame(loop);
  run.textContent = frame ? '멈추기' : '시작';
});
document.querySelector('#one').addEventListener('click', step);
document.querySelectorAll('.fill').forEach((button) => {
  button.addEventListener('click', () => {
    cells = cells.map(() => (Math.random() < button.value ? 1 : 0));
    draw();
  });
});
board.addEventListener('click', ({ offsetX, offsetY }) => {
  const i = Math.floor(offsetY / 12.5) * 24 + Math.floor(offsetX / 12.5);
  cells[i] = cells[i] ? 0 : 1;
  draw();
});
// 이 다섯 칸은 비스듬히 걸어가는 무늬예요
for (const i of [25, 50, 72, 73, 74]) cells[i] = 1;
draw();`,
    act: "document.querySelector('[value=\"0.3\"]').click(); for (let i = 0; i < 9; i++) step()",
    see: ['array-map', 'array-filter', 'op-arithmetic', 'idea-immutability', 'canvas-rect', 'request-animation-frame', 'make-snake', 'set'],
    kw: '콘웨이 생명 게임 라이프 게임 game of life conway 세포 자동자 cellular automata 글라이더 이웃 세기 격자',
  },
  {
    id: 'make-piano', name: '피아노', ko: '누르면 나는 열세 음', cat: 'play', lv: 3, kind: 'make',
    easy: '건반을 누르면 소리가 나요. 소리 파일 없이 브라우저가 그 자리에서 음을 만들어요. 컴퓨터에서는 키보드로도 쳐요.',
    pro: 'Web Audio 는 소리를 만드는 것과 다듬는 것을 선으로 이어서 써요. OscillatorNode 가 정한 빠르기로 떠는 소리를 내고, GainNode 가 크기를 1.2초에 걸쳐 줄여서 친 뒤에 잦아드는 소리가 돼요. 건반이 하나 올라갈 때마다 떨리는 빠르기가 2의 열두제곱근 배, 약 1.06배가 돼요. 열둘을 올라가면 꼭 두 배라서 한 옥타브 높은 도예요. 기준은 1초에 440번 떠는 라예요.',
    tips: ['키는 event.key 가 아니라 event.code 로 알아봐요. 한글을 치는 중이면 A 키의 key 가 ㅁ 으로 오기도 하지만, code 는 늘 KeyA 예요.', 'AudioContext 는 하나만 만들어 계속 써요. 누르기 전에 만든 것은 소리가 막힌 채로 있어서 resume() 을 불러야 해요.', 'exponentialRampToValueAtTime() 에 0 을 넣으면 오류가 나요. 곱해 가며 줄이는 방식이라 0.001 처럼 아주 작은 수로 끝내요.'],
    html: `<div id="keys" role="group" aria-label="피아노 건반"></div>
<p>도 도 솔 솔 라 라 솔, 작은 별을 쳐 보세요.<br>
  흰 건반은 A부터 K까지, 검은 건반은 W E T Y U</p>`,
    css: `#keys {
  display: flex;
  width: 284px;
  padding: 8px;
  border-radius: 12px;
  background: #3451c6;
}
#keys button {
  display: grid;
  align-content: end;
  justify-content: center;
  flex: 1;
  height: 132px;
  padding: 0 0 8px;
  border: 1px solid #16205e;
  border-radius: 0 0 8px 8px;
  background: #fff;
  color: #16205e;
  font: inherit;
  font-weight: 700;
  touch-action: manipulation;
}
#keys .black {
  z-index: 1;
  flex: none;
  width: 26px;
  height: 82px;
  margin: 0 -13px;
  background: #16205e;
  color: #fff;
  font-size: 11px;
}
#keys button:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: -5px;
}
#keys .black:focus-visible { outline-color: #ffd65a; }
p {
  margin: 8px 0 0;
  font-size: 13px;
}`,
    code: `const keys = document.querySelector('#keys');
const names = '도 도# 레 레# 미 파 파# 솔 솔# 라 라# 시 도'.split(' ');
const codes = [...'AWSEDFTGYHUJK'].map((letter) => \`Key\${letter}\`);
let audio;

function play(n) {
  audio ??= new AudioContext();
  audio.resume();
  const now = audio.currentTime;
  const tone = new OscillatorNode(audio, {
    type: 'triangle',
    // 0번부터 세어 9번이 440Hz 인 라예요
    frequency: 440 * 2 ** ((n - 9) / 12),
  });
  const volume = new GainNode(audio);
  volume.gain.setValueAtTime(0.15, now);
  volume.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
  tone.connect(volume).connect(audio.destination);
  tone.start(now);
  tone.stop(now + 1.2);
  keys.children[n].animate([{ background: '#ffd65a' }, {}], 500);
}

names.forEach((name, n) => {
  const key = document.createElement('button');
  key.textContent = name;
  key.classList.toggle('black', name.endsWith('#'));
  key.addEventListener('pointerdown', () => play(n));
  key.addEventListener('click', (event) => {
    // 키보드로 누른 click 은 detail 이 0 이에요
    if (event.detail === 0) play(n);
    // 손가락은 떼는 순간에야 소리를 낼 수 있게 돼요
    else audio?.resume();
  });
  keys.append(key);
});

document.addEventListener('keydown', (event) => {
  const n = codes.indexOf(event.code);
  if (n < 0 || event.repeat || event.ctrlKey || event.metaKey) return;
  play(n);
});`,
    act: "[0, 4, 7].forEach((n) => { keys.children[n].style.background = '#ffd65a'; })",
    see: ['web-audio', 'audio-play', 'key-code-vs-key', 'event-keydown', 'event-pointer', 'op-logical-assign', 'math-pow', 'element-animate'],
    kw: '피아노 만들기 건반 piano 악기 소리 내기 음계 도레미 주파수 web audio oscillator 효과음 멜로디',
  },
] satisfies JsEntry[]

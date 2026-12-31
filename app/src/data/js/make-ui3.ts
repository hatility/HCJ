// 만들기 · 화면 조각 셋째: 도움말 · 입력 칸 · 사진 · 표. 목록 그림은 act 까지 한 뒤의 모습이에요 (npm run pics)
import type { JsEntry } from '../../types'

export default [
  {
    id: 'make-tooltip', name: '도움말 말풍선', ko: '끝에 닿으면 비켜서기', cat: 'ui', lv: 3, kind: 'make',
    easy: '물음표에 마우스를 올리거나 Tab 으로 가면 짧은 풀이가 떠요. 낯선 말 옆에 두면 화면을 어지럽히지 않고 뜻을 알려 줄 수 있어요.',
    pro: '풀이는 HTML 에 미리 적어 두고 hidden 만 떼요. aria-describedby 로 이어 두면 숨어 있을 때도 낭독기가 단추 이름 뒤에 읽어 줘요. show() 는 띄운 다음에 자리를 재요. 옆이 화면 밖으로 나갔으면 나간 만큼 --move 로 밀고, 위가 모자라면 단추 아래로 보내요. mouseenter 는 단추가 아니라 둘을 감싼 상자에 걸었어요. 그래서 마우스를 말풍선 위로 옮겨도 사라지지 않아요.',
    tips: ['Esc 로 닫히게 해요. 말풍선이 아래 글을 가렸을 때 마우스를 치우지 않고도 읽을 수 있어야 해요.', '꼭 알아야 하는 말은 여기에만 두지 않아요. 올려 보지 않은 사람은 있는 줄도 몰라요.', '안에 링크나 단추를 넣고 싶어졌다면 말풍선으로는 모자라요. 눌러서 여는 popover 로 만들어요.'],
    html: `<section class="now">
  <h2>서울의 지금</h2>
  <p>
    체감 온도
    <span class="help">
      <button aria-label="체감 온도 뜻" aria-describedby="feel">?</button>
      <span role="tooltip" id="feel" hidden>
        바람까지 더해 몸이 느끼는 온도예요.
      </span>
    </span>
    <b>−2도</b>
  </p>
  <p>
    강수 확률
    <span class="help">
      <button aria-label="강수 확률 뜻" aria-describedby="rain">?</button>
      <span role="tooltip" id="rain" hidden>
        이런 날이 열 번이면 세 번은 비가 와요.
      </span>
    </span>
    <b>30%</b>
  </p>
</section>`,
    css: `.now {
  width: 260px;
  padding: 14px 18px 6px;
  border: 1px solid #d5d9e0;
  border-radius: 14px;
  background: #fff;
  color: #1b1d22;
}
.now h2 {
  margin: 0 0 6px;
  font-size: 18px;
}
.now p {
  display: flex;
  align-items: center;
  height: 48px;
  margin: 0;
  border-top: 1px solid #d5d9e0;
}
.now b { margin-left: auto; }
.help { position: relative; }
.help button {
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 50%;
  background: radial-gradient(#dbe1ff 11px, transparent 12px);
  color: #16205e;
  font: inherit;
}
[role="tooltip"] {
  position: absolute;
  bottom: 100%;
  left: 50%;
  z-index: 1;
  width: max-content;
  max-width: 190px;
  padding: 8px 12px;
  border-radius: 10px;
  background: #16205e;
  color: #fff;
  translate: calc(var(--move) - 50%);
}
[role="tooltip"]::after {
  position: absolute;
  top: 100%;
  left: calc(50% - var(--move));
  border: 8px solid transparent;
  border-top-color: #16205e;
  content: '';
  translate: -50%;
}
[role="tooltip"].below {
  top: 100%;
  bottom: auto;
}
[role="tooltip"].below::after {
  top: -16px;
  rotate: 180deg;
}`,
    code: `const helps = document.querySelectorAll('.help');
let opened;

function hide() {
  if (opened) opened.hidden = true;
  opened = undefined;
}

function show(tip) {
  hide();
  opened = tip;
  tip.hidden = false;
  tip.classList.remove('below');
  tip.style.setProperty('--move', '0px');

  // 화면 끝에 걸리면 걸린 만큼 안으로 밀어요
  const { left, right, top } = tip.getBoundingClientRect();
  const end = document.documentElement.clientWidth - 8;
  const move = Math.max(8 - left, 0) + Math.min(end - right, 0);
  tip.style.setProperty('--move', \`\${move}px\`);
  tip.classList.toggle('below', top < 0);
}

helps.forEach((help) => {
  const [button, tip] = help.children;
  help.addEventListener('mouseenter', () => show(tip));
  help.addEventListener('mouseleave', hide);
  button.addEventListener('focus', () => show(tip));
  button.addEventListener('blur', hide);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') hide();
});
// 손가락으로 띄웠을 때는 다른 곳을 누르면 닫아요
document.addEventListener('pointerdown', (event) => {
  if (!event.target.closest('.help')) hide();
});`,
    act: "document.querySelectorAll('.help button')[1].focus(); document.querySelectorAll('.help')[1].insertAdjacentHTML('beforeend', '<svg viewBox=\"0 0 24 24\" width=\"30\" style=\"position: absolute; top: 20px; left: 18px\"><path d=\"M4 2v18l5-4 3 7 3-1-3-7h7z\" fill=\"#1b1d22\" stroke=\"#fff\" stroke-width=\"1.5\"/></svg>')",
    see: ['event-mouseenter', 'event-focus', 'get-bounding-client-rect', 'html:role-tooltip', 'html:aria-describedby', 'css:make-tooltip', 'css:idea-anchor-tooltip', 'popover-api'],
    kw: '툴팁 tooltip 마우스 올리면 설명 풍선 도움말 물음표 아이콘 hover 힌트 말풍선 띄우기',
  },
  {
    id: 'make-context-menu', name: '오른쪽 단추 메뉴', ko: '누른 자리에 뜨는 메뉴', cat: 'ui', lv: 3, kind: 'make',
    easy: '사진을 마우스 오른쪽 단추로 누르면 브라우저 메뉴 대신 내가 만든 메뉴가 그 자리에 떠요. 점 세 개를 눌러도 같은 메뉴가 나와요.',
    pro: 'contextmenu 이벤트에서 preventDefault() 를 부르면 브라우저 메뉴가 안 떠요. 메뉴는 position: fixed 라서 clientX 와 clientY 를 그대로 자리로 써요. 다만 오른쪽이나 아래 끝에서 누르면 넘치니, 메뉴 크기만큼 안쪽에서 멈추게 해요. 이벤트는 목록 하나에만 걸고 closest() 로 어느 사진인지 찾아요. 그래서 나중에 늘어난 사진에서도 바로 돼요. 키보드의 메뉴 키나 Shift + F10 도 같은 이벤트를 보내요.',
    tips: ['아이폰과 아이패드의 사파리는 길게 눌러도 contextmenu 를 보내지 않아요. 점 세 개 같은 단추를 꼭 같이 둬요.', '글이나 링크 위에서까지 막으면 복사하기와 새 탭에서 열기를 못 써요. 내 메뉴가 뜰 곳에서만 막아요.', '메뉴를 연 사진은 cell 에 담아 둬요. 누를 때 마우스가 어디 있는지를 다시 보면 엉뚱한 것이 지워져요.'],
    html: `<section class="album">
  <h2>여행 사진</h2>
  <ul id="list">
    <li>
      <img src="mountain.svg" alt="산 위로 뜬 해">
      <button aria-label="산 사진 메뉴" aria-haspopup="menu">⋯</button>
    </li>
    <li>
      <img src="night.svg" alt="달이 뜬 밤하늘">
      <button aria-label="밤 사진 메뉴" aria-haspopup="menu">⋯</button>
    </li>
    <li>
      <img src="weather.svg" alt="해를 가린 구름">
      <button aria-label="구름 사진 메뉴" aria-haspopup="menu">⋯</button>
    </li>
  </ul>
  <p id="say" role="status">사진을 오른쪽 단추로 눌러 보세요.</p>
  <div id="menu" role="menu" aria-label="사진 메뉴" hidden>
    <button role="menuitem" tabindex="-1" data-done="맨 앞으로 옮겼어요.">
      맨 앞으로
    </button>
    <button role="menuitem" tabindex="-1" data-done="하나 더 만들었어요.">
      하나 더
    </button>
    <button role="menuitem" tabindex="-1" data-done="지웠어요.">
      지우기
    </button>
  </div>
</section>`,
    css: `.album { width: 300px; }
.album h2 {
  margin: 0 0 8px;
  font-size: 18px;
}
#list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
#list li { position: relative; }
#list img {
  display: block;
  width: 100%;
  height: 96px;
  border-radius: 12px;
  object-fit: cover;
}
#list button {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 10px;
  background: rgb(255 255 255 / 0.9);
  color: #16205e;
  font-size: 20px;
}
#menu {
  position: fixed;
  z-index: 1;
  width: 140px;
  padding: 6px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 6px 24px rgb(22 32 94 / 0.4);
}
#menu button {
  width: 100%;
  height: 40px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px;
  background: none;
  color: #1b1d22;
  font: inherit;
  text-align: left;
}
#menu button:is(:hover, :focus) { background: #dbe1ff; }
#menu button:last-child { color: #a03000; }`,
    code: `const list = document.querySelector('#list');
const menu = document.querySelector('#menu');
const items = [...menu.children];
let cell; // 메뉴를 연 사진

function show(target, x, y) {
  cell = target.closest('li');
  menu.hidden = false;
  menu.style.left = \`\${Math.min(x, innerWidth - menu.offsetWidth - 8)}px\`;
  menu.style.top = \`\${Math.min(y, innerHeight - menu.offsetHeight - 8)}px\`;
  items[0].focus();
}

list.addEventListener('contextmenu', (event) => {
  if (!event.target.closest('li')) return;
  event.preventDefault();
  show(event.target, event.clientX, event.clientY);
});
list.addEventListener('click', ({ target }) => {
  if (!target.matches('button')) return;
  const { left, bottom } = target.getBoundingClientRect();
  show(target, left, bottom);
});
const jobs = [
  () => list.prepend(cell),
  () => cell.after(cell.cloneNode(true)),
  () => cell.remove(),
];
items.forEach((item, i) => {
  item.addEventListener('click', () => {
    const near = cell.nextElementSibling ?? cell.previousElementSibling;
    jobs[i]();
    menu.hidden = true;
    (cell.isConnected ? cell : near)?.querySelector('button').focus();
    document.querySelector('#say').textContent = item.dataset.done;
  });
});
menu.addEventListener('keydown', (event) => {
  const now = items.indexOf(document.activeElement);
  const to = {
    ArrowDown: items[(now + 1) % items.length],
    ArrowUp: items.at(now - 1),
    Escape: cell.querySelector('button'),
  }[event.key];
  if (to) event.preventDefault();
  to?.focus();
});
menu.addEventListener('focusout', (event) => {
  if (!menu.contains(event.relatedTarget)) menu.hidden = true; // 밖으로 나갔어요
});`,
    act: "const li = document.querySelectorAll('#list li')[1]; li.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true })); document.querySelector('#say').remove(); Object.assign(document.querySelector('.album').style, { height: '190px', position: 'relative' }); menu.style.cssText = 'position: absolute; left: 140px; top: 60px'; menu.insertAdjacentHTML('beforebegin', '<svg viewBox=\"0 0 24 24\" width=\"34\" style=\"position: absolute; z-index: 2; left: 118px; top: 42px\"><path d=\"M4 2v18l5-4 3 7 3-1-3-7h7z\" fill=\"#1b1d22\" stroke=\"#fff\" stroke-width=\"1.5\"/></svg>')",
    see: ['event-contextmenu', 'event-coords', 'event-delegation', 'closest', 'make-dropdown', 'html:role-menu', 'css:cursor-context-menu', 'key-names'],
    kw: '우클릭 메뉴 오른쪽 클릭 마우스 우측 버튼 context menu 컨텍스트 메뉴 우클릭 막기 길게 누르기 단축 메뉴',
  },
  {
    id: 'make-tag-input', name: '꼬리표 넣는 칸', ko: 'Enter 로 더하는 낱말', cat: 'ui', lv: 3, kind: 'make',
    easy: '낱말을 적고 Enter 를 누르면 칸 안에 꼬리표로 쌓여요. 가위표로 하나씩 빼고, 빈칸에서 Backspace 를 누르면 마지막 것이 빠져요.',
    pro: "넣은 낱말은 tags 배열에만 있고, 바뀔 때마다 그것을 보고 다시 그려요. Enter 는 keydown 이 아니라 form 의 submit 으로 받아요. 한글을 조합하다 누른 Enter 가 두 번 오는 일을 막아 줘요. 쉼표로 이어진 글을 붙여 넣고 Enter 를 누르면 split(',') 으로 나눠 한꺼번에 넣어요. 이미 있는 것은 거르고, 다섯 개를 넘는 것은 지우지 않고 칸에 남겨 둬요. 하나를 빼면 그 자리로 온 가위표로 초점이 가서, 키보드로 이어서 뺄 수 있어요.",
    tips: ['Backspace 를 꾹 누르면 글을 다 지운 뒤 꼬리표까지 줄줄이 빠져요. event.repeat 이 true 면 넘겨요.', '폼 안에 폼은 못 넣어요. 글쓰기 폼 속에 둘 때는 빈 form 을 밖에 두고 input 의 form 속성으로 이어요.', '화면의 꼬리표는 폼이 저절로 보내 주지 않아요. FormData 에 tags 를 하나씩 append() 해요.'],
    html: `<form class="tags" id="form">
  <label for="text">여행 꼬리표</label>
  <span id="left"></span>
  <div class="box">
    <ul id="list"></ul>
    <input id="text" placeholder="적고 Enter" autocomplete="off"
      enterkeyhint="done">
  </div>
  <p id="say" role="status"></p>
</form>`,
    css: `.tags {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 6px;
  width: 300px;
}
.tags label { font-weight: 700; }
.tags span, .tags p { color: #555b66; }
.tags p {
  grid-column: 1 / -1;
  min-height: 1lh;
  margin: 0;
}
.box {
  display: flex;
  flex-wrap: wrap;
  grid-column: 1 / -1;
  gap: 6px;
  padding: 6px;
  border: 2px solid #8a90a0;
  border-radius: 14px;
}
.box:has(input:focus) { border-color: #3451c6; }
#list {
  display: contents;
  list-style: none;
}
#list li {
  display: flex;
  align-items: center;
  padding-left: 14px;
  border-radius: 20px;
  background: #dbe1ff;
  color: #16205e;
}
#list button {
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 50%;
  background: none;
  color: inherit;
}
#text {
  flex: 1;
  min-width: 90px;
  height: 40px;
  padding: 0 8px;
  border: 0;
  outline: 0;
  font: inherit;
}`,
    code: `const form = document.querySelector('#form');
const input = document.querySelector('#text');
const list = document.querySelector('#list');
const MAX = 5;
const tags = ['제주', '비'];

function render(text) {
  list.replaceChildren(...tags.map((tag, i) => {
    const row = document.createElement('li');
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = '✕';
    remove.ariaLabel = \`\${tag} 빼기\`;
    remove.addEventListener('click', () => drop(i));
    row.append(\`#\${tag}\`, remove);
    return row;
  }));
  document.querySelector('#left').textContent = \`\${tags.length} / \${MAX}\`;
  document.querySelector('#say').textContent = text;
}

function drop(at) {
  const [gone] = tags.splice(at, 1);
  render(\`\${gone} 뺐어요.\`);
  (list.querySelectorAll('button')[at] ?? input).focus();
}

function take() {
  const words = input.value.split(',').map((word) => word.trim());
  const fresh = new Set(words.filter((word) => word && !tags.includes(word)));
  const added = [...fresh].slice(0, MAX - tags.length);
  const rest = [...fresh].slice(added.length);
  tags.push(...added);
  input.value = rest.join(', ');
  if (rest.length) render(\`꼬리표는 \${MAX}개까지예요.\`);
  else render(added.length ? \`\${added.join(', ')} 넣었어요.\` : '이미 있어요.');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (input.value.trim()) take();
});
input.addEventListener('input', () => {
  if (input.value.endsWith(',')) take();
});
input.addEventListener('keydown', ({ key, repeat }) => {
  if (key !== 'Backspace' || repeat || input.value || !tags.length) return;
  drop(tags.length - 1);
});
render('');`,
    act: "input.value = '바다'; take(); input.value = '우산'",
    see: ['event-submit', 'key-hold', 'set', 'array-splice', 'string-split', 'make-todo', 'css:make-tag-input', 'html:attr-form'],
    kw: '태그 입력 해시태그 tag input 키워드 추가 칩 입력 엔터로 추가 쉼표로 나누기 관심사',
  },
  {
    id: 'make-otp-input', name: '인증 번호 나눠 적기', ko: '저절로 다음 칸으로', cat: 'ui', lv: 3, kind: 'make',
    easy: '숫자를 하나 적으면 초점이 다음 칸으로 넘어가요. 문자로 온 번호를 통째로 붙여 넣으면 여섯 칸에 하나씩 나뉘어 들어가요.',
    pro: '여섯 숫자는 digits 배열에 있고, 칸은 그것을 보여 주기만 해요. 휴대폰이 문자의 번호를 채워 줄 때는 첫 칸에 여섯 자리가 한꺼번에 들어와요. 그래서 칸에 maxlength 를 적지 않고, fill() 이 받은 숫자를 뒤 칸까지 나눠 담아요. 이미 숫자가 있는 칸에 또 적으면 value 는 두 글자가 돼요. event.data 에는 방금 적은 글자만 있으니 그것을 먼저 써요. 빈칸에서 Backspace 를 누르면 앞 칸을 지우고 돌아가요.',
    tips: ['여섯 칸처럼 보이기만 하면 된다면 input 하나로 만드는 쪽이 탈이 적어요. 지우기와 붙여넣기를 브라우저가 다 해 줘요.', 'type="number" 는 e 나 빼기표도 받고, 그때 value 는 빈 글자예요. 글자 칸에 inputmode="numeric" 을 줘요.', '맞는 번호인지는 서버가 봐요. 여기처럼 코드에 답을 적어 두면 누구나 볼 수 있어요.'],
    html: `<fieldset class="otp">
  <legend>문자로 받은 번호 <span>연습용은 241224</span></legend>
  <div id="row"></div>
  <p id="say" role="status"></p>
</fieldset>`,
    css: `.otp {
  width: 294px;
  margin: 0;
  padding: 0;
  border: 0;
}
.otp legend {
  margin-bottom: 8px;
  padding: 0;
  font-weight: 700;
}
.otp span {
  margin-left: 6px;
  color: #555b66;
  font-weight: 400;
}
#row {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 6px;
}
#row input {
  min-width: 0;
  height: 56px;
  padding: 0;
  border: 2px solid #8a90a0;
  border-radius: 12px;
  background: #fff;
  color: #16205e;
  font: inherit;
  font-size: 26px;
  font-weight: 700;
  text-align: center;
}
#row input:focus {
  border-color: #3451c6;
  outline: 3px solid #dbe1ff;
}
#row.right input {
  border-color: #4f7a5a;
  background: #eaf3ec;
}
#row.wrong input { border-color: #b3400a; }
#say {
  min-height: 1lh;
  margin: 8px 0 0;
}
#row.wrong + #say { color: #b3400a; }`,
    code: `const row = document.querySelector('#row');
const say = document.querySelector('#say');
const digits = Array(6).fill('');
const boxes = digits.map((digit, i) => {
  const box = document.createElement('input');
  box.inputMode = 'numeric';
  box.autocomplete = i ? 'off' : 'one-time-code';
  box.ariaLabel = \`\${i + 1}번째 숫자\`;
  return box;
});

function render() {
  boxes.forEach((box, i) => { box.value = digits[i]; });
  const right = digits.join('') === '241224'; // 진짜로는 서버에 물어봐요
  const wrong = digits.every(Boolean) && !right;
  row.classList.toggle('right', right);
  row.classList.toggle('wrong', wrong);
  say.textContent = right ? '확인했어요.' : wrong ? '번호가 달라요.' : '';
}

// 여러 자리가 한꺼번에 오면 뒤 칸까지 나눠 담아요
function fill(at, text) {
  const numbers = text.replace(/\\D/g, '').slice(0, 6);
  const from = numbers.length === 6 ? 0 : at;
  digits.splice(from, numbers.length, ...numbers);
  digits.length = 6;
  render();
  boxes[Math.min(from + numbers.length, 5)].focus();
}

boxes.forEach((box, i) => {
  box.addEventListener('focus', () => box.select());
  box.addEventListener('input', (event) => {
    if (!box.value) digits[i] = '';
    fill(i, event.data ?? box.value);
  });
  box.addEventListener('keydown', (event) => {
    const to = {
      ArrowLeft: i - 1,
      ArrowRight: i + 1,
      Backspace: digits[i] ? i : i - 1,
    }[event.key];
    if (!boxes[to]) return;
    event.preventDefault();
    if (event.key === 'Backspace') digits[to] = '';
    render();
    boxes[to].focus();
  });
});
row.append(...boxes);`,
    act: "fill(0, '2412'); document.activeElement.style.cssText = 'border-color: #3451c6; outline: 3px solid #dbe1ff'",
    see: ['html:make-otp', 'css:make-otp', 'html:auto-one-time-code', 'event-input', 'array-splice', 'html:inputmode-numeric', 'web-otp', 'input-selection'],
    kw: '인증번호 입력 otp 여섯 자리 6자리 자동 포커스 이동 다음 칸 자동 이동 문자 인증 핀 번호 pin',
  },
  {
    id: 'make-phone-input', name: '전화번호 칸', ko: '저절로 붙는 줄표', cat: 'ui', lv: 3, kind: 'make',
    easy: '숫자만 적으면 줄표가 알맞은 자리에 붙어요. 가운데를 고쳐도 커서가 끝으로 튀지 않고, 서울과 대표 번호도 알아서 나눠요.',
    pro: '코드로 value 를 바꾸면 커서가 맨 끝으로 가요. 그래서 바꾸기 전에 커서 앞에 숫자가 몇 개인지 세어 두고, 줄표를 붙인 뒤 숫자를 그만큼 지난 자리로 되돌려요. 끊는 자리는 rules 에서 앞 번호를 보고 골라요. 02-123-4567 처럼 한 자리 적은 번호는 가운데를 세 자리로 끊어요. 자동 채우기가 +82 로 시작하는 번호를 넣어도 0 으로 바꿔 받아요. 서버로 보낼 값은 숫자만 남긴 digits 예요.',
    tips: ['type="tel" 은 숫자 자판을 띄울 뿐, 전화번호가 맞는지 확인해 주지 않아요. 다 적었는지는 자릿수로 봐요.', '코드로 고쳐 쓴 칸은 Ctrl + Z 로 되돌릴 때 브라우저마다 다르게 어긋나요. 전화번호처럼 짧은 칸에만 써요.', '나라 밖 번호도 받는 곳이라면 나라부터 고르게 해요. 이 규칙은 우리나라 번호에만 맞아요.'],
    html: `<form class="phone">
  <label for="tel">전화번호</label>
  <output id="kind" for="tel"></output>
  <input type="tel" id="tel" autocomplete="tel" placeholder="숫자만 적어요">
  <p>보낼 값 <b id="sent">없음</b></p>
</form>`,
    css: `.phone {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 8px;
  width: 280px;
}
.phone label { font-weight: 700; }
#kind {
  padding: 1px 12px;
  border-radius: 20px;
  background: #dbe1ff;
  color: #16205e;
}
#kind:empty { visibility: hidden; }
#tel {
  grid-column: 1 / -1;
  min-width: 0;
  padding: 10px 14px;
  border: 2px solid #3451c6;
  border-radius: 12px;
  color: #16205e;
  font: inherit;
  font-size: 26px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
#tel::placeholder {
  color: #6b7280;
  font-size: 18px;
  font-weight: 400;
}
.phone p {
  grid-column: 1 / -1;
  margin: 0;
  color: #555b66;
}`,
    code: `const input = document.querySelector('#tel');
const kind = document.querySelector('#kind');
const sent = document.querySelector('#sent');
let digits = '';
// 앞에서부터 보고 처음 맞는 것을 써요. short 는 한 자리 적어도 되는 번호예요
const rules = [
  { start: '010', name: '휴대폰', cut: [3, 4, 4] },
  { start: '02', name: '서울', cut: [2, 4, 4], short: true },
  { start: '0', name: '일반 전화', cut: [3, 4, 4], short: true },
  { start: '1', name: '대표 번호', cut: [4, 4, 0] },
  { start: '', name: '', cut: [11, 0, 0] },
];

function render(text) {
  digits = text.replace(/^\\+82[\\s-]*0?/, '0').replace(/\\D/g, '');
  const rule = rules.find(({ start }) => digits.startsWith(start));
  const [head, middle, tail] = rule.cut;
  const most = head + middle + tail;
  digits = digits.slice(0, most);
  const less = rule.short && digits.length === most - 1 ? 1 : 0;
  const second = head + middle - less;
  input.value = [
    digits.slice(0, head),
    digits.slice(head, second),
    digits.slice(second),
  ].filter(Boolean).join('-');
  kind.textContent = rule.name;
  sent.textContent = digits || '없음';
}

input.addEventListener('input', () => {
  const front = input.value.slice(0, input.selectionStart);
  let left = front.replace(/\\D/g, '').length; // 커서 앞의 숫자 수
  render(input.value);

  // 숫자를 그만큼 지난 자리로 커서를 되돌려요
  let at = 0;
  while (left > 0 && at < input.value.length) {
    if (input.value[at] !== '-') left -= 1;
    at += 1;
  }
  input.setSelectionRange(at, at);
});`,
    act: "render('01012345678')",
    see: ['make-phone-format', 'event-input', 'input-selection', 'html:input-tel', 'html:auto-tel', 'make-money-input', 'string-replace', 'html:pattern-phone'],
    kw: '전화번호 자동 하이픈 휴대폰 번호 입력 폰번호 하이픈 자동 입력 대시 커서 튐 커서 위치 마스크',
  },
  {
    id: 'make-money-input', name: '돈 적는 칸', ko: '세 자리마다 쉼표', cat: 'ui', lv: 3, kind: 'make',
    easy: '숫자를 적는 동안 세 자리마다 쉼표가 붙고, 아래에 12만 원처럼 읽는 말이 나와요. 단추로 1만 원, 5만 원씩 더할 수도 있어요.',
    pro: '값은 숫자 won 하나에 두고, 칸에는 toLocaleString() 으로 쉼표를 붙여 보여 줘요. 이렇게 칸을 고쳐 쓰면 커서가 끝으로 튀어요. 쉼표는 오른쪽에서부터 세 자리마다 붙으니, 커서도 오른쪽에 남은 숫자가 몇 개인지로 기억해요. 그 수에 쉼표 몫인 right / 3 을 더해 끝에서부터 되돌아가면 돼요. 쉼표 바로 뒤에서 지웠을 때는 커서를 쉼표 앞에 둬요. 뒤에 두면 쉼표가 도로 붙어서 아무리 눌러도 안 지워져요.',
    tips: ['폼으로 보내면 쉼표까지 든 120,000 이 가요. FormData 에 won 을 따로 담아 보내요.', 'type="number" 칸에는 쉼표를 넣을 수 없어요. 글자 칸에 inputmode="numeric" 을 줘서 숫자 자판을 띄워요.', '0 을 하나 더 적는 실수가 가장 잦아요. 한글 단위로도 보여 주면 보내기 전에 눈에 띄어요.'],
    html: `<form class="money" id="form">
  <label for="input">하루에 쓸 돈</label>
  <div class="field">
    <input id="input" inputmode="numeric" placeholder="0" autocomplete="off">
    <span>원</span>
  </div>
  <output id="read" for="input"></output>
  <div class="add">
    <button type="button" value="10000">+1만</button>
    <button type="button" value="50000">+5만</button>
    <button type="button" value="100000">+10만</button>
    <button type="reset">지우기</button>
  </div>
</form>`,
    css: `.money {
  width: 280px;
  padding: 16px;
  border-radius: 18px;
  background: #16205e;
  color: #fff;
}
.field {
  display: flex;
  align-items: baseline;
  gap: 6px;
  border-bottom: 2px solid #9aa5e8;
  font-size: 22px;
}
.field:focus-within { border-color: #ffd65a; }
#input {
  flex: 1;
  min-width: 0;
  padding: 4px 0;
  border: 0;
  outline: 0;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 34px;
  font-weight: 700;
  text-align: right;
}
#input::placeholder { color: #9aa5e8; }
#read {
  display: block;
  margin: 4px 0 12px;
  color: #ffd65a;
  text-align: right;
}
.add {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
}
.add button {
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: #34408a;
  color: inherit;
  font: inherit;
}
.add button:focus-visible { outline: 3px solid #ffd65a; }`,
    code: `const form = document.querySelector('#form');
const input = document.querySelector('#input');
const read = document.querySelector('#read');
let won = 0;

// 네 자리씩 끊어 만과 억을 붙여요
function inWords(n) {
  let words = '';
  for (const unit of ['', '만 ', '억 ']) {
    const part = n % 10000;
    if (part) words = part.toLocaleString('ko-KR') + unit + words;
    n = Math.floor(n / 10000);
  }
  return \`\${words}원\`;
}

function show(value) {
  won = Math.min(value, 999999999999);
  input.value = won ? won.toLocaleString('ko-KR') : '';
  read.textContent = won ? inWords(won) : '얼마를 쓸까요?';
}

input.addEventListener('input', () => {
  const behind = input.value.slice(input.selectionStart);
  const right = behind.replace(/\\D/g, '').length; // 커서 뒤의 숫자 수
  show(Number(input.value.replace(/\\D/g, '').slice(0, 12)));

  const back = right + Math.floor(right / 3);
  const at = Math.max(0, input.value.length - back);
  input.setSelectionRange(at, at);
});
form.addEventListener('click', ({ target }) => {
  if (target.matches('[type="button"]')) show(won + Number(target.value));
});
form.addEventListener('reset', () => show(0));
form.addEventListener('submit', (event) => event.preventDefault());
show(0);`,
    act: "show(120000)",
    see: ['make-won', 'to-locale-string', 'input-selection', 'html:inputmode-numeric', 'make-phone-input', 'event-reset', 'intl-number-format', 'make-budget'],
    kw: '금액 입력 콤마 자동 천 단위 콤마 세자리 콤마 돈 입력 가격 입력 원화 송금 화면 쉼표 자동',
  },
  {
    id: 'make-select-all', name: '모두 고르기', ko: '맨 위 체크 상자 하나로', cat: 'ui', lv: 2, kind: 'make',
    easy: '맨 위 상자를 누르면 사진이 모두 골라지고, 한 번 더 누르면 모두 풀려요. 몇 장만 골랐을 때는 체크 대신 가로줄이 보여요.',
    pro: '고른 사진은 Set 인 chosen 에 담아요. 체크 상자는 update() 가 그것을 보고 맞춰요. 가로줄은 indeterminate 를 true 로 두면 나와요. HTML 속성으로는 못 켜고 JS 로만 켜요. 모양만 바꾸는 것이라 checked 와 폼으로 가는 값은 그대로예요. 하나씩 누른 것은 목록의 click 하나로 받아요. Shift 를 누른 채 누르면 마지막에 누른 줄부터 여기까지 한꺼번에 바꿔요. 지운 뒤에는 단추가 꺼지니 초점을 맨 위 상자로 옮겨요.',
    tips: ['쪽이 나뉜 목록이면 이 쪽만 고른 것인지 전체를 고른 것인지 꼭 적어요. 전체인 줄 알고 지우기를 눌러요.', '몇 개를 골랐는지 단추 옆에 보여 줘요. 화면 밖으로 굴러간 체크는 잊기 쉬워요.', 'Shift 로 고르는 법은 아는 사람만 아는 덤이에요. 파이어폭스에서는 글자 말고 상자를 눌러야 돼요.'],
    html: `<form class="photos" id="form">
  <div class="bar">
    <label><input type="checkbox" id="all"> 모두</label>
    <span id="count" role="status"></span>
    <button id="remove">지우기</button>
  </div>
  <div id="list" role="group" aria-label="사진"></div>
</form>`,
    css: `.photos {
  width: 290px;
  border: 1px solid #d5d9e0;
  border-radius: 14px;
  overflow: hidden;
}
.bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-right: 8px;
  background: #16205e;
  color: #fff;
}
.photos label {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 48px;
  padding: 0 14px;
}
.photos input {
  width: 20px;
  height: 20px;
  margin: 0;
  accent-color: #5b78f0;
}
.photos input:focus-visible { outline: 3px solid #ffd65a; }
.bar button {
  height: 40px;
  margin-left: auto;
  padding: 0 14px;
  border: 0;
  border-radius: 10px;
  background: #ffd65a;
  color: #16205e;
  font: inherit;
  font-weight: 700;
}
.bar button:disabled { opacity: 0.4; }
#list label {
  border-top: 1px solid #d5d9e0;
  user-select: none;
}
#list label:has(:checked) { background: #dbe1ff; }
#list:empty::before {
  display: block;
  padding: 12px 14px;
  content: '남은 사진이 없어요.';
}`,
    code: `const all = document.querySelector('#all');
const list = document.querySelector('#list');
let photos = ['성산 해돋이', '흐린 바다', '귤밭 길', '숙소 앞'];
let chosen = new Set();
let last = 0; // 마지막에 누른 줄

function update() {
  const { size } = chosen;
  list.querySelectorAll('input').forEach((box) => {
    box.checked = chosen.has(box.value);
  });
  all.checked = size > 0 && size === photos.length;
  all.indeterminate = size > 0 && size < photos.length;
  document.querySelector('#count').textContent = \`\${size}장 골랐어요\`;
  document.querySelector('#remove').disabled = size === 0;
}

function build() {
  list.replaceChildren(...photos.map((photo) => {
    const row = document.createElement('label');
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.value = photo;
    row.append(box, photo);
    return row;
  }));
  update();
}

all.addEventListener('change', () => {
  chosen = new Set(all.checked ? photos : []);
  update();
});
list.addEventListener('click', ({ target, shiftKey }) => {
  if (!target.matches('input')) return;
  const now = photos.indexOf(target.value);
  const [from, to] = [shiftKey ? last : now, now].sort((a, b) => a - b);
  const job = target.checked ? 'add' : 'delete';
  photos.slice(from, to + 1).forEach((photo) => chosen[job](photo));
  last = now;
  update();
});
document.querySelector('#form').addEventListener('submit', (event) => {
  event.preventDefault();
  photos = photos.filter((photo) => !chosen.has(photo));
  chosen.clear();
  build();
  all.focus();
});
build();`,
    act: "document.querySelectorAll('#list input')[0].click(); document.querySelectorAll('#list input')[2].click(); all.outerHTML = '<b style=\"width: 20px; border-radius: 4px; background: #5b78f0; line-height: 20px; text-align: center\">−</b>'; list.lastChild.remove()",
    see: ['element-checked', 'css:indeterminate', 'set', 'event-delegation', 'key-modifiers', 'html:input-checkbox', 'html:make-terms', 'why-checkbox-value'],
    kw: '전체 선택 체크박스 전체선택 모두 선택 해제 일괄 삭제 다중 선택 indeterminate 쉬프트 여러 개 선택',
  },
  {
    id: 'make-linked-select', name: '이어진 고르기 칸', ko: '도를 고르면 바뀌는 도시', cat: 'ui', lv: 2, kind: 'make',
    easy: '첫 칸에서 도를 고르면 둘째 칸의 도시가 그 도의 것으로 바뀌어요. 주소나 갈래처럼 큰 것부터 좁혀 고를 때 써요.',
    pro: '자료는 도를 이름으로 삼고 그 안에 도시를 담은 객체 하나예요. 도를 고르면 그 이름으로 도시를 꺼내 둘째 칸의 option 을 통째로 갈아요. new Option(글, 값) 은 option 요소를 바로 만들고, 값을 안 적으면 글이 값이 돼요. 도를 아직 안 골랐으면 ?? {} 덕분에 빈 목록이 되고 둘째 칸은 꺼져요. 결과 글은 두 칸을 함께 보고 다시 적어서, 도만 바꿨을 때 앞 도시의 날씨가 남지 않아요.',
    tips: ['도를 바꿨는데 앞에 고른 도시가 남으면 제주의 강릉 같은 짝이 서버로 가요. 둘째 칸은 꼭 비우고 다시 채워요.', '도시를 서버에서 받아 온다면 늦게 온 답이 새 목록을 덮을 수 있어요. 앞 요청은 AbortController 로 끊어요.', '꺼진 칸은 Tab 으로 갈 수 없고 폼으로도 안 보내져요. 왜 못 고르는지 첫 줄에 적어 둬요.'],
    html: `<form class="where">
  <label>도 <select id="region"></select></label>
  <label>도시 <select id="city"></select></label>
  <p id="say" role="status"></p>
</form>`,
    css: `.where {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px 30px;
  width: 300px;
}
.where label {
  display: grid;
  position: relative;
  gap: 4px;
  font-weight: 700;
}
.where label + label::before {
  position: absolute;
  bottom: 2px;
  left: -22px;
  color: #3451c6;
  content: '›' / '';
  font-size: 32px;
  line-height: 48px;
}
.where select {
  min-width: 0;
  height: 48px;
  padding: 0 8px;
  border: 2px solid #3451c6;
  border-radius: 12px;
  background: #fff;
  color: #16205e;
  font: inherit;
}
.where select:disabled {
  border-color: #8a90a0;
  border-style: dashed;
  color: #555b66;
}
.where #region {
  background: #3451c6;
  color: #fff;
}
#region option {
  background: #fff;
  color: #16205e;
}
#say {
  grid-column: 1 / -1;
  min-height: 1lh;
  margin: 0;
  font-size: 18px;
}`,
    code: `const region = document.querySelector('#region');
const city = document.querySelector('#city');
const say = document.querySelector('#say');
const places = {
  강원: { 강릉: '눈, −2도', 속초: '맑음, 0도', 춘천: '맑음, −5도' },
  경북: { 경주: '맑음, 4도', 안동: '흐림, 1도' },
  전북: { 전주: '맑음, 5도', 군산: '흐림, 4도' },
  제주: { 제주시: '비, 12도', 서귀포: '흐림, 13도' },
};

function fill(select, hint, names) {
  const options = names.map((name) => new Option(name));
  select.replaceChildren(new Option(hint, ''), ...options);
  select.disabled = names.length === 0;
}

function show() {
  const weather = places[region.value]?.[city.value];
  say.textContent = weather ? \`\${city.value}의 오늘: \${weather}\` : '';
}

region.addEventListener('change', () => {
  const names = Object.keys(places[region.value] ?? {});
  fill(city, names.length ? '도시 고르기' : '도를 먼저 골라요', names);
  show();
});
city.addEventListener('change', show);

fill(region, '도 고르기', Object.keys(places));
fill(city, '도를 먼저 골라요', []);`,
    act: "region.value = '강원'; region.dispatchEvent(new Event('change')); city.value = '강릉'; show()",
    see: ['select-options', 'select-add-option', 'event-input', 'html:select', 'html:optgroup', 'replace-children', 'abort-controller', 'object-keys'],
    kw: '연동 셀렉트 종속 셀렉트 시도 시군구 선택 지역 선택 대분류 소분류 카테고리 이중 셀렉트 옵션 바꾸기 콤보박스',
  },
  {
    id: 'make-range-value', name: '값이 따라오는 막대', ko: '손잡이 위의 말풍선', cat: 'ui', lv: 2, kind: 'make',
    easy: '막대를 밀면 손잡이 위의 말풍선이 따라오며 지금 몇 도인지 알려 줘요. 그 기온에 맞는 옷차림도 바로 바뀌어요.',
    pro: '말풍선의 자리는 CSS 가 셈하고, JS 는 0 부터 1 사이의 비율인 --at 만 넣어요. 손잡이의 가운데는 막대의 끝까지 가지 않고 손잡이 너비의 반만큼 안쪽에서 멈춰요. 그래서 비율을 그대로 % 로 쓰면 양 끝에서 어긋나요. 100% 에서 손잡이 너비 40px 을 뺀 길이에 비율을 곱하고 20px 을 더하면 늘 한가운데예요. input 은 미는 동안 계속 오고, change 는 손을 뗀 뒤에 한 번만 와요.',
    tips: ['손잡이 크기를 바꾸면 말풍선 셈의 40px 과 20px 도 같이 고쳐요. 끝까지 밀어 봐야 어긋난 것이 보여요.', '낭독기는 막대의 숫자만 읽어요. ariaValueText 에 뜻까지 적어 두면 그 글을 읽어 줘요.', '손가락으로는 1도씩 맞추기 어려워요. 꼭 맞는 값이 있어야 하면 숫자를 적는 칸도 같이 둬요.'],
    html: `<div class="temp" id="box">
  <label for="bar">그날의 낮 기온</label>
  <output id="bubble" for="bar"></output>
  <input type="range" id="bar" min="-10" max="35" value="18">
  <p id="wear"></p>
</div>`,
    css: `.temp {
  --knob: radial-gradient(#16205e 9px, #fff 10px 14px, transparent 15px);
  width: 300px;
}
.temp label { font-weight: 700; }
#bubble {
  display: block;
  position: relative;
  left: calc(20px + var(--at) * (100% - 40px));
  width: max-content;
  margin: 6px 0 4px;
  padding: 2px 14px;
  border-radius: 12px;
  background: #16205e;
  color: #fff;
  font-size: 22px;
  font-weight: 700;
  translate: -50%;
}
#bubble::after {
  position: absolute;
  top: 100%;
  left: 50%;
  border: 8px solid transparent;
  border-top-color: #16205e;
  content: '';
  translate: -50%;
}
#bar {
  box-sizing: border-box;
  width: 100%;
  height: 40px;
  margin: 0;
  padding: 13px 0;
  border-radius: 20px;
  background: linear-gradient(90deg, #3451c6, #8fc3ff, #ffd65a, #e2632b)
    content-box;
  appearance: none;
}
#bar::-webkit-slider-thumb {
  width: 40px;
  height: 40px;
  background: var(--knob);
  appearance: none;
}
#bar::-moz-range-thumb {
  width: 40px;
  height: 40px;
  border: 0;
  background: var(--knob);
}
#wear {
  margin: 4px 0 0;
  text-align: center;
}`,
    code: `const box = document.querySelector('#box');
const bar = document.querySelector('#bar');
const bubble = document.querySelector('#bubble');
const wear = document.querySelector('#wear');
// [이 기온보다 낮으면, 이렇게 입어요]
const clothes = [
  [5, '두꺼운 외투에 장갑까지 껴요.'],
  [12, '외투를 챙겨요.'],
  [20, '얇은 겉옷 하나면 돼요.'],
  [27, '반소매로 다녀요.'],
  [Infinity, '모자와 물병을 챙겨요.'],
];

function render() {
  const temp = bar.valueAsNumber;
  const min = Number(bar.min);
  const max = Number(bar.max);
  box.style.setProperty('--at', (temp - min) / (max - min));
  bubble.textContent = \`\${temp}도\`;
  wear.textContent = clothes.find(([below]) => temp < below)[1];
  bar.ariaValueText = \`\${temp}도, \${wear.textContent}\`;
}

bar.addEventListener('input', render);
render();`,
    act: "bar.value = 24; render()",
    see: ['html:input-range', 'html:make-range-form', 'css:slider-thumb', 'css:idea-custom-property', 'style-set-property', 'value-as-number', 'vs-input-change', 'css:make-range'],
    kw: '슬라이더 값 표시 range 값 보이기 레인지 말풍선 볼륨 조절 밝기 조절 가격 범위 슬라이드바 따라다니는 숫자',
  },
  {
    id: 'make-drag-scroll', name: '잡고 끌어 넘기는 줄', ko: '마우스로 미는 카드', cat: 'ui', lv: 3, kind: 'make',
    easy: '옆으로 긴 줄을 마우스로 잡고 끌어 넘겨요. 놓으면 조금 더 미끄러지고, 끌지 못해도 양옆 단추와 화살표 키로 넘어가요.',
    pro: '손가락으로 미는 것은 브라우저가 원래 해 줘요. 그래서 pointerType 이 mouse 일 때만 끌기를 맡아요. 누른 자리에서 움직인 만큼 scrollLeft 를 거꾸로 옮기면 돼요. 카드가 링크라서, 6px 을 넘게 움직였을 때부터 끌기로 치고 그때 setPointerCapture() 로 포인터를 붙잡아요. 누르자마자 붙잡으면 그냥 누른 것까지 링크로 안 가요. 끌었다 놓은 뒤에 따라오는 click 은 막아서 엉뚱한 카드가 열리지 않아요.',
    tips: ['링크와 그림은 끌면 브라우저가 따로 떼어 옮기려고 해요. dragstart 를 막지 않으면 끌기가 바로 끊겨요.', '끄는 동안에는 scroll-behavior 를 auto 로 돌려놔요. smooth 인 채로 scrollLeft 를 바꾸면 줄이 마우스를 뒤늦게 따라와요.', '끌 수 있다는 것이 안 보이면 아무도 안 끌어요. cursor: grab 을 주고 다음 카드가 조금 보이게 잘라요.'],
    html: `<section class="days">
  <header>
    <h2 id="title">이번 주 제주</h2>
    <button id="back" aria-label="앞 날씨">‹</button>
    <button id="next" aria-label="다음 날씨">›</button>
  </header>
  <ul id="row" tabindex="0" aria-labelledby="title">
    <li><a href="#thu">목 <b>12도</b> 비</a></li>
    <li><a href="#fri">금 <b>9도</b> 흐림</a></li>
    <li><a href="#sat">토 <b>11도</b> 맑음</a></li>
    <li><a href="#sun">일 <b>13도</b> 맑음</a></li>
    <li><a href="#mon">월 <b>8도</b> 비</a></li>
    <li><a href="#tue">화 <b>7도</b> 눈</a></li>
  </ul>
</section>`,
    css: `.days { width: 300px; }
.days header {
  display: flex;
  align-items: center;
  gap: 6px;
}
.days h2 {
  flex: 1;
  margin: 0;
  font-size: 18px;
}
.days button {
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 50%;
  background: #dbe1ff;
  color: #16205e;
  font-size: 22px;
}
#row {
  display: flex;
  gap: 10px;
  margin: 8px 0 0;
  padding: 0 0 6px;
  overflow-x: auto;
  cursor: grab;
  list-style: none;
  scrollbar-width: none;
  user-select: none;
}
#row a {
  display: block;
  width: 84px;
  padding: 14px 0;
  border-radius: 16px;
  background: #3451c6;
  color: #fff;
  cursor: inherit;
  text-align: center;
  text-decoration: none;
}
#row li:nth-child(even) a { background: #16205e; }
#row b {
  display: block;
  font-size: 24px;
}
#row a:focus-visible { outline-offset: -6px; }
@media (prefers-reduced-motion: no-preference) {
  #row { scroll-behavior: smooth; }
}
#row.held {
  cursor: grabbing;
  scroll-behavior: auto;
}`,
    code: `const row = document.querySelector('#row');
let drag = {}; // 마우스로 누른 뒤의 일

row.addEventListener('pointerdown', (event) => {
  const { pointerType, clientX: x } = event;
  const left = row.scrollLeft;
  drag = { on: pointerType === 'mouse', x, left, last: x, speed: 0 };
});

row.addEventListener('pointermove', (event) => {
  if (!drag.on || event.buttons !== 1) return;
  const far = event.clientX - drag.x;
  if (!drag.moved && Math.abs(far) < 6) return; // 이만큼은 그냥 누른 거예요
  if (!drag.moved) row.setPointerCapture(event.pointerId);
  row.classList.add('held');
  row.scrollLeft = drag.left - far;
  const speed = event.clientX - drag.last;
  Object.assign(drag, {
    moved: true,
    last: event.clientX,
    speed,
    time: event.timeStamp,
  });
});

row.addEventListener('lostpointercapture', (event) => {
  row.classList.remove('held');
  // 멈췄다 놓으면 그 자리에, 밀면서 놓으면 조금 더 가요
  const push = event.timeStamp - drag.time < 60 ? drag.speed * 10 : 0;
  row.scrollBy({ left: -push });
  // 뒤따라오는 click 까지 막고 나서 풀어요
  setTimeout(() => { drag = {}; });
});
row.addEventListener('click', (event) => {
  if (drag.moved) event.preventDefault();
});
row.addEventListener('dragstart', (event) => event.preventDefault());

document.querySelector('#back').addEventListener('click', () => {
  row.scrollBy({ left: -row.clientWidth * 0.8 });
});
document.querySelector('#next').addEventListener('click', () => {
  row.scrollBy({ left: row.clientWidth * 0.8 });
});`,
    act: "row.style.overflow = 'hidden'; row.firstElementChild.style.marginLeft = '-46px'; const box = row.parentElement; box.style.position = 'relative'; box.insertAdjacentHTML('beforeend', '<svg viewBox=\"0 0 64 40\" width=\"104\" style=\"position: absolute; left: 84px; top: 112px\"><path d=\"M11 14 4 20l7 6M53 14l7 6-7 6\" fill=\"none\" stroke=\"#ffd65a\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M24 19v-4a2.7 2.7 0 0 1 5.4 0v-2a2.7 2.7 0 0 1 5.4 0v2a2.7 2.7 0 0 1 5.4 0v2a2.5 2.5 0 0 1 5 0v7c0 6-3.6 10-9 10h-3c-3.5 0-5.5-1.6-7.2-4.600L20 24.5c-1.400-2.700 2-5 4-2.5z\" fill=\"#fff\" stroke=\"#1b1d22\" stroke-width=\"1.6\"/></svg>')",
    see: ['event-pointer', 'pointer-capture', 'scroll-by', 'css:cursor-grab', 'css:make-scroll-row', 'make-carousel', 'event-pointer-type', 'scroll-top'],
    kw: '드래그 스크롤 가로 스크롤 마우스로 끌기 drag scroll 잡아서 넘기기 관성 스크롤 가로 목록 스와이프 PC',
  },
  {
    id: 'make-infinite-scroll', name: '끝없이 이어지는 목록', ko: '바닥에 닿으면 더 받기', cat: 'ui', lv: 3, kind: 'make',
    easy: '목록을 끝까지 내리면 다음 것을 저절로 받아 이어 붙여요. 더 받을 것이 없거나 인터넷이 끊기면 그렇다고 알려 줘요.',
    pro: '목록 끝에 둔 빈 줄 end 를 IntersectionObserver 가 지켜봐요. 그 줄이 보일락 말락 하면 다음 쪽을 받아요. 받기 시작할 때 unobserve() 로 멈추고 다 붙인 뒤 observe() 로 다시 걸어요. 그래서 받는 중에 또 부르는 일이 없어요. observe() 는 걸자마자 한 번 알려 주니, 화면이 커서 바닥이 아직 보이면 이어서 더 받아요. rootMargin 을 60px 넓혀 두면 바닥에 닿기 조금 전에 받기 시작해요.',
    tips: ['찾아볼 것이 많은 목록이나 아래에 연락처가 있는 페이지에는 더 보기 단추가 나아요. 끝없는 목록은 바닥에 닿지 못해요.', '글을 읽고 뒤로 가면 맨 위로 돌아가 있기 쉬워요. 몇 쪽까지 봤는지 주소나 sessionStorage 에 적어 둬요.', '수천 줄이 쌓이면 느려져요. 줄에 content-visibility: auto 를 주면 안 보이는 줄은 그리지 않아요.'],
    html: `<section class="past">
  <h2 id="title">지난 날씨</h2>
  <div id="box" tabindex="0" role="region" aria-labelledby="title">
    <ol id="list"></ol>
    <div id="end">
      <span id="say" role="status"></span>
      <button id="retry" hidden>다시 받기</button>
    </div>
  </div>
</section>`,
    css: `.past { width: 280px; }
.past h2 {
  margin: 0 0 6px;
  font-size: 18px;
}
#box {
  height: 220px;
  border: 1px solid #8a90a0;
  border-radius: 14px;
  overflow-y: auto;
}
#list {
  margin: 0;
  padding: 0;
  list-style: none;
}
#list li {
  display: flex;
  justify-content: space-between;
  padding: 9px 16px;
  border-bottom: 1px solid #d5d9e0;
}
#end {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  min-height: 56px;
  background: #f4f5ff;
  color: #16205e;
}
#end.busy::before {
  width: 20px;
  height: 20px;
  border: 4px solid #c3cdf7;
  border-top-color: #3451c6;
  border-radius: 50%;
  content: '';
  animation: spin 0.8s linear infinite;
}
#retry {
  height: 40px;
  padding: 0 14px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
}
@keyframes spin {
  to { rotate: 360deg; }
}
@media (prefers-reduced-motion: reduce) {
  #end.busy::before { animation-duration: 4s; }
}`,
    code: `const box = document.querySelector('#box');
const list = document.querySelector('#list');
const end = document.querySelector('#end');
const say = document.querySelector('#say');
const retry = document.querySelector('#retry');
const skies = ['맑음', '흐림', '비', '맑음', '눈', '맑음', '흐림'];
const PAGES = 4; // 한 쪽에 일주일씩
let page = 0;

// 서버에서 한 쪽을 받아 오는 셈 치고 1초를 기다려요
async function load() {
  await new Promise((done) => setTimeout(done, 1000));
  if (!navigator.onLine) throw new Error('인터넷이 끊겼어요');
  return skies.map((sky, i) => \`\${page * skies.length + i + 1}일 전 \${sky}\`);
}

function show(text, busy = false, failed = false) {
  say.textContent = text;
  end.classList.toggle('busy', busy);
  retry.hidden = !failed;
}

async function more() {
  watcher.unobserve(end); // 받는 동안 또 부르지 않아요
  show('더 받고 있어요', true);
  try {
    const rows = await load();
    list.append(...rows.map((text) => {
      const row = document.createElement('li');
      row.textContent = text;
      return row;
    }));
    page += 1;
    show(page < PAGES ? '' : '여기가 끝이에요.');
    if (page < PAGES) watcher.observe(end);
  } catch {
    show('받지 못했어요.', false, true);
  }
}

const watcher = new IntersectionObserver((entries) => {
  if (entries.at(-1).isIntersecting) more();
}, { root: box, rootMargin: '0px 0px 60px' });
watcher.observe(end);
retry.addEventListener('click', more);`,
    act: "await new Promise((r) => setTimeout(r, 1100)); watcher.disconnect(); [...list.children].slice(0, -3).forEach((x) => x.remove()); box.style.height = 'auto'; show('더 받고 있어요', true)",
    see: ['intersection-observer', 'make-load-more', 'html:role-feed', 'try-catch', 'css:make-spinner', 'css:content-visibility', 'polling', 'scroll-restoration'],
    kw: '무한스크롤 무한 스크롤 infinite scroll 인피니트 스크롤 스크롤 끝 감지 바닥 감지 자동 더보기 피드 계속 불러오기',
  },
  {
    id: 'make-lazy-image', name: '내려가면 받는 사진', ko: '흐렸다가 또렷해지기', cat: 'ui', lv: 3, kind: 'make',
    easy: '아래로 내려 사진이 보일 때가 되면 그제야 받아 와요. 받는 동안에는 비슷한 색을 깔아 두고, 다 오면 서서히 또렷해져요.',
    pro: '주소를 src 대신 data-src 에 적어 두면 브라우저가 받지 않아요. IntersectionObserver 가 보인다고 알려 주면 그때 src 로 옮겨요. decode() 는 사진을 그릴 준비까지 끝나면 이행해서, 반쯤 그려진 사진이 보이는 일이 없어요. 받는 때만 미루면 된다면 img 에 loading="lazy" 한 줄이면 돼요. 직접 만드는 까닭은 언제 받을지 내가 정하고, 다 온 것을 보고 서서히 보여 주려는 거예요.',
    tips: ['쓸 때는 rootMargin 을 300px 쯤 넓혀요. 보이기 조금 전에 받아 두면 빈칸을 볼 일이 거의 없어요.', '첫 화면에 보이는 사진은 미루지 않아요. 스크립트가 돌고 나서야 받으니 오히려 늦게 떠요.', '사진 자리는 aspect-ratio 로 미리 잡아 둬요. 안 그러면 사진이 올 때마다 아래 글이 밀려요.'],
    html: `<section class="feed">
  <p id="say" role="status"></p>
  <div id="box" tabindex="0" role="region" aria-label="여행 사진">
    <img class="day" data-src="mountain.svg" alt="산 위로 뜬 해">
    <img class="night" data-src="night.svg" alt="달이 뜬 밤하늘">
    <img class="day" data-src="weather.svg" alt="해를 가린 구름">
    <img class="night" data-src="night.svg" alt="별이 뜬 산">
    <img class="day" data-src="mountain.svg" alt="낮에 본 산">
  </div>
</section>`,
    css: `.feed { width: 280px; }
.feed p {
  min-height: 1lh;
  margin: 0 0 6px;
}
#box {
  display: grid;
  gap: 12px;
  height: 250px;
  padding: 12px;
  border-radius: 16px;
  background: #16205e;
  overflow-y: auto;
}
#box img {
  width: 100%;
  aspect-ratio: 8 / 5;
  border-radius: 12px;
  filter: blur(14px);
  object-fit: cover;
  opacity: 0.35;
}
#box .day { background: linear-gradient(#bfd7ff 55%, #4f7a5a 75%); }
#box .night {
  background: linear-gradient(#4b5cb0, #2a366f);
  color: #fff;
}
#box .on {
  filter: none;
  opacity: 1;
}
@media (prefers-reduced-motion: no-preference) {
  #box img { transition: filter 0.9s, opacity 0.9s; }
}`,
    code: `const box = document.querySelector('#box');
const say = document.querySelector('#say');
const photos = box.querySelectorAll('img');
let got = 0;

async function load(photo) {
  photo.src = photo.dataset.src;
  try {
    await photo.decode();
    got += 1;
    say.textContent = \`\${photos.length}장 가운데 \${got}장 받았어요.\`;
  } catch {
    say.textContent = \`\${photo.alt} 사진을 못 받았어요.\`;
  }
  photo.classList.add('on'); // 못 받았을 때는 alt 글이 또렷해져요
}

const watcher = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) {
    if (!isIntersecting) continue;
    watcher.unobserve(target); // 한 번 받으면 그만 지켜봐요
    load(target);
  }
}, { root: box, rootMargin: '0px' });

photos.forEach((photo) => watcher.observe(photo));`,
    act: "watcher.disconnect(); const [a, b, c] = photos; box.style.cssText = 'height: auto; grid-template-columns: 1fr 1fr 1fr; padding: 14px'; [...photos].slice(3).forEach((x) => x.remove()); a.classList.add('on'); a.src = a.dataset.src; b.src = b.dataset.src; b.className = 'night'; b.style.cssText = 'filter: blur(5px); opacity: 0.75'; c.className = 'day'; c.removeAttribute('src'); c.removeAttribute('alt'); [a, b, c].forEach((x) => (x.style.aspectRatio = '3 / 4')); say.textContent = '3장 가운데 1장 받았어요.'; document.querySelector('.feed').style.width = '330px'",
    see: ['intersection-observer', 'image-decode', 'html:attr-loading', 'html:idea-lazy-loading', 'dataset', 'css:idea-skeleton', 'make-infinite-scroll', 'html:idea-layout-shift'],
    kw: '이미지 지연 로딩 lazy loading 레이지 로딩 스크롤하면 이미지 로드 흐린 이미지 블러업 placeholder 사진 늦게 불러오기',
  },
  {
    id: 'make-lightbox', name: '사진 크게 보기', ko: '눌러서 넓게, 키로 넘기기', cat: 'ui', lv: 3, kind: 'make',
    easy: '작은 사진을 누르면 화면 가득 크게 떠요. 양옆 단추나 화살표 키로 넘기고, 휴대폰에서는 옆으로 밀어요. Esc 를 누르면 닫혀요.',
    pro: '몇 번째 사진인지는 now 하나에 있고, show() 가 그것을 보고 사진과 글을 함께 바꿔요. 창은 dialog 를 showModal() 로 열어요. 그러면 Esc 로 닫기와 Tab 이 뒤로 새지 않게 하는 일을 브라우저가 맡아요. dialog 가 화면을 가득 덮으니, 사진 칸 밖을 누르면 event.target 이 dialog 예요. 닫으면 브라우저는 처음 누른 사진으로 초점을 돌려줘요. 여기서는 마지막에 본 사진으로 옮겨서 이어 보기 쉽게 했어요.',
    tips: ['작은 사진은 img 만 두지 말고 button 으로 감싸요. 그래야 Tab 으로 가고 Enter 로 열려요.', '목록에는 줄인 사진을, 크게 볼 때는 data-big 처럼 따로 적은 원본을 써요. 줄인 것을 키우면 흐려요.', '옆으로 밀기를 받는 사진에는 touch-action: pan-y pinch-zoom 을 줘요. 두 손가락으로 키우는 것은 그대로 돼요.'],
    html: `<ul id="thumbs">
  <li><button><img src="mountain.svg" alt="산 위로 뜬 해"></button></li>
  <li><button><img src="weather.svg" alt="해를 가린 구름"></button></li>
  <li><button><img src="night.svg" alt="달이 뜬 밤하늘"></button></li>
</ul>
<dialog id="dialog" aria-label="사진 크게 보기">
  <img id="big" alt="" draggable="false">
  <p id="text" role="status"></p>
  <button id="prev" aria-label="앞 사진">‹</button>
  <button id="next" aria-label="다음 사진">›</button>
  <button id="close" aria-label="닫기">✕</button>
</dialog>`,
    css: `#thumbs {
  display: flex;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
#thumbs button {
  padding: 0;
  border: 0;
  border-radius: 12px;
  cursor: zoom-in;
}
#thumbs img {
  display: block;
  width: 92px;
  height: 92px;
  border-radius: 12px;
  object-fit: cover;
}
#dialog {
  box-sizing: border-box;
  width: 100%;
  max-width: none;
  height: max(100%, 300px);
  max-height: none;
  padding: 14px 56px 8px;
  border: 0;
  background: rgb(10 15 44 / 0.95);
  color: #fff;
}
#dialog[open] {
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  justify-items: center;
}
#big {
  max-width: 100%;
  height: 100%;
  object-fit: contain;
  touch-action: pan-y pinch-zoom;
}
#text { margin: 6px 0 0; }
#dialog button {
  position: absolute;
  top: calc(50% - 22px);
  left: 6px;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: #fff;
  color: #16205e;
  font-size: 20px;
}
#dialog #next, #dialog #close {
  right: 6px;
  left: auto;
}
#dialog #close { top: 6px; }`,
    code: `const photos = [...document.querySelectorAll('#thumbs img')];
const dialog = document.querySelector('#dialog');
const big = document.querySelector('#big');
const text = document.querySelector('#text');
let now = 0;

function show(index) {
  now = (index + photos.length) % photos.length;
  big.src = photos[now].src;
  big.alt = photos[now].alt;
  text.textContent = \`\${big.alt} \${now + 1} / \${photos.length}\`;
}

photos.forEach((photo, i) => {
  photo.parentElement.addEventListener('click', () => {
    show(i);
    dialog.showModal();
  });
});
document.querySelector('#prev').addEventListener('click', () => show(now - 1));
document.querySelector('#next').addEventListener('click', () => show(now + 1));
document.querySelector('#close').addEventListener('click', () => {
  dialog.close();
});

dialog.addEventListener('keydown', ({ key }) => {
  if (key === 'ArrowLeft') show(now - 1);
  if (key === 'ArrowRight') show(now + 1);
});
dialog.addEventListener('close', () => photos[now].parentElement.focus());

let from = 0; // 누르기 시작한 자리
dialog.addEventListener('pointerdown', ({ clientX }) => { from = clientX; });
dialog.addEventListener('pointerup', ({ clientX }) => {
  const far = clientX - from;
  if (Math.abs(far) > 40) show(now - Math.sign(far)); // 옆으로 밀면 넘겨요
});
dialog.addEventListener('click', ({ target, clientX }) => {
  // 밀다가 놓은 것이 아니고 사진 밖을 누른 것이면 닫아요
  if (target === dialog && Math.abs(clientX - from) <= 40) dialog.close();
});`,
    act: "document.querySelector('#thumbs button').click(); show(0); dialog.style.cssText = 'position: relative; width: 340px; height: 200px'; document.querySelector('#thumbs').remove()",
    see: ['dialog-show-modal', 'html:dialog', 'make-carousel', 'make-modal', 'css:object-fit', 'css:make-gallery', 'css:cursor-zoom', 'key-names'],
    kw: '라이트박스 lightbox 이미지 확대 팝업 사진 클릭하면 크게 갤러리 뷰어 원본 보기 이미지 모달 전체 보기',
  },
  {
    id: 'make-magnifier', name: '돋보기로 보는 사진', ko: '올린 곳만 크게 보기', cat: 'ui', lv: 3, kind: 'make',
    easy: '사진 위로 돋보기를 움직이면 그 자리만 두 배로 크게 보여요. 물건이나 지도처럼 작은 데까지 살펴볼 사진에 써요.',
    pro: '렌즈는 같은 사진을 배경으로 깐 동그란 상자예요. 배경을 두 배로 키우고, 보는 자리가 렌즈 한가운데로 오게 background-position 으로 밀어요. 보는 자리는 사진의 왼쪽 위를 0, 오른쪽 아래를 1 로 친 x 와 y 에 둬요. 그래서 사진이 얼마나 크게 보이든 셈이 같아요. 마우스, 손가락, 화살표 키는 모두 show() 하나로 x 와 y 를 바꿔요. 손가락일 때는 손에 가리지 않게 렌즈를 80px 위에 그려요.',
    tips: ['background-size 는 원본 크기 말고 화면에 보이는 크기에 배율을 곱해요. 안 그러면 좁은 화면에서 엉뚱한 데가 보여요.', 'touch-action: none 을 준 사진 위에서는 페이지를 굴릴 수 없어요. 휴대폰에서는 사진 옆에 손가락 둘 자리를 남겨요.', '사진은 누르고 끌면 그림이 따로 딸려 나와요. img 에 pointer-events: none 을 주면 상자가 대신 받아서 괜찮아요.'],
    html: `<div id="box" tabindex="0" role="group" aria-labelledby="tip">
  <img src="mountain.svg" alt="산 위로 뜬 해" width="160" height="100">
  <span id="lens" hidden></span>
</div>
<p id="tip">사진 위에서 움직여 보세요. 화살표 키도 돼요.</p>`,
    css: `#box {
  position: relative;
  max-width: 310px;
  border-radius: 14px;
  cursor: none;
  overflow: hidden;
  touch-action: none;
  user-select: none;
}
#box img {
  display: block;
  width: 100%;
  height: auto;
  pointer-events: none;
}
#lens {
  position: absolute;
  width: 108px;
  height: 108px;
  border: 5px solid #fff;
  border-radius: 50%;
  background: #dbe1ff no-repeat;
  box-shadow: 0 0 0 4px #16205e, 0 8px 18px rgb(0 0 0 / 0.4);
  pointer-events: none;
  translate: -50% -50%;
}
#lens::after {
  position: absolute;
  top: 50%;
  left: calc(50% - 8px);
  width: 16px;
  height: 112px;
  border-radius: 8px;
  background: linear-gradient(transparent 62px, #16205e 62px);
  content: '';
  rotate: -45deg;
  transform-origin: 50% 0;
}
#tip { margin: 8px 0 0; }`,
    code: `const box = document.querySelector('#box');
const photo = box.querySelector('img');
const lens = document.querySelector('#lens');
const ZOOM = 2;
const STEPS = {
  ArrowLeft: [-0.05, 0],
  ArrowRight: [0.05, 0],
  ArrowUp: [0, -0.05],
  ArrowDown: [0, 0.05],
};
let x = 0.5; // 보는 자리. 왼쪽 위가 0, 오른쪽 아래가 1 이에요
let y = 0.5;

function show(toX, toY, lift = 0) {
  x = Math.min(Math.max(toX, 0), 1);
  y = Math.min(Math.max(toY, 0), 1);
  lens.hidden = false; // 보여야 크기를 잴 수 있어요
  const { offsetWidth: width, offsetHeight: height } = photo;
  const half = lens.clientWidth / 2;
  const left = half - x * width * ZOOM;
  const top = half - y * height * ZOOM;
  lens.style.left = \`\${x * width}px\`;
  lens.style.top = \`\${y * height - lift}px\`;
  lens.style.backgroundSize = \`\${width * ZOOM}px \${height * ZOOM}px\`;
  lens.style.backgroundPosition = \`\${left}px \${top}px\`;
}
function hide() {
  lens.hidden = true;
}
function follow({ clientX, clientY, pointerType }) {
  const rect = box.getBoundingClientRect();
  const toX = (clientX - rect.left) / rect.width;
  const toY = (clientY - rect.top) / rect.height;
  show(toX, toY, pointerType === 'touch' ? 80 : 0);
}

lens.style.backgroundImage = \`url("\${photo.src}")\`;
box.addEventListener('pointerdown', follow);
box.addEventListener('pointermove', follow);
box.addEventListener('pointerleave', hide);
box.addEventListener('blur', hide);
box.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') hide();
  const step = STEPS[event.key];
  if (!step) return;
  event.preventDefault(); // 화살표 키로 페이지가 굴러가지 않게 해요
  show(x + step[0], y + step[1]);
});`,
    act: 'show(0.3, 0.46)',
    see: ['event-pointer', 'get-bounding-client-rect', 'css:background-size', 'css:background-position', 'make-lightbox', 'css:touch-none', 'css:pointer-events-none', 'css:make-magnifier'],
    kw: '이미지 돋보기 확대경 이미지 줌 zoom magnifier 상품 사진 확대 마우스 올리면 확대 부분 확대 렌즈',
  },
  {
    id: 'make-typing-effect', name: '한 글자씩 치기', ko: '한글은 자모부터 치는 글', cat: 'ui', lv: 3, kind: 'make',
    easy: '사람이 자판을 치듯 글이 한 글자씩 써져요. 한글은 ㅂ, 벼, 별처럼 자모부터 모여요. 다 치면 지우고 다음 글을 쳐요.',
    pro: '보일 장면을 scenes 배열로 미리 만들고, setTimeout 이 하나씩 넘겨요. 한글은 유니코드에 가부터 힣까지 첫소리, 가운뎃소리, 받침 차례로 늘어서 있어요. 그래서 588 로 나눈 몫이 첫소리의 차례, 28 로 나눈 나머지가 받침이에요. 나머지를 빼면 받침 없는 글자가 나와요. 한 글자씩 바뀌는 글은 aria-hidden 으로 낭독기에게서 숨기고, 다 적은 글을 눈에 안 보이게 따로 뒀어요.',
    tips: ['5초 넘게 저절로 움직이는 글에는 멈추는 단추가 있어야 해요. 옆에서 글자가 계속 바뀌면 다른 글을 읽기 어려워요.', '글이 두 줄이 되는 순간 아래 내용이 밀려요. 가장 긴 글에 맞춰 min-height 를 잡아 둬요.', '치는 틈을 똑같이 두면 기계 같아요. Math.random() 으로 조금씩 다르게 하면 사람이 치는 것 같아요.'],
    html: `<section class="trip">
  <h1>
    <span class="read">이번 주말에는 바다로 떠나요</span>
    <span aria-hidden="true">이번 주말에는<br>
      <b id="done"></b><u id="now"></u></span>
  </h1>
  <button id="button">멈추기</button>
</section>`,
    css: `.trip {
  max-width: 300px;
  padding: 20px;
  border-radius: 18px;
  background: #16205e;
  color: #fff;
}
.trip h1 {
  position: relative;
  min-height: 3lh;
  margin: 0;
  font-size: 26px;
  font-weight: 400;
  line-height: 1.4;
}
.read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
#done, #now {
  color: #ffd65a;
  font-size: 34px;
  font-weight: 700;
}
#now { text-underline-offset: 6px; }
#now::after {
  display: inline-block;
  width: 3px;
  height: 1em;
  margin-left: 3px;
  background: #fff;
  content: '';
  vertical-align: -0.15em;
}
.trip button {
  height: 40px;
  padding: 0 16px;
  border: 0;
  border-radius: 20px;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
}`,
    code: `const words = ['바다로 떠나요', '눈 보러 가요', '별 보며 걸어요'];
const FIRST = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const done = document.querySelector('#done');
const now = document.querySelector('#now');
const button = document.querySelector('#button');
let turn = 0; // 몇 번째 글
let at = 0; // 그 글의 몇 번째 장면
let timer = 0;

// '별' 은 ㅂ, 벼, 별 차례로 모여요
function build(char) {
  const code = char.charCodeAt(0) - 0xac00; // 0xac00 은 '가'
  if (code < 0 || code > 11171) return [char]; // 한글이 아니면 그대로
  const first = FIRST[Math.floor(code / 588)];
  const last = code % 28; // 받침. 없으면 0
  const open = String.fromCharCode(char.charCodeAt(0) - last);
  return last ? [first, open, char] : [first, char];
}

// 장면은 [다 친 글, 치고 있는 글자] 예요
function scenesOf(word) {
  const scenes = [[word, '']];
  for (let i = word.length - 1; i >= 0; i -= 1) {
    const before = word.slice(0, i);
    scenes.unshift(...build(word[i]).map((part) => [before, part]));
    scenes.push([before, '']); // 다 친 뒤에 지우는 장면
  }
  return scenes;
}

function tick() {
  const scenes = scenesOf(words[turn]);
  [done.textContent, now.textContent] = scenes[at];
  const full = done.textContent === words[turn];
  at = (at + 1) % scenes.length;
  if (at === 0) turn = (turn + 1) % words.length;
  timer = setTimeout(tick, full ? 1800 : 70 + Math.random() * 90);
}

function play(on) {
  clearTimeout(timer);
  button.textContent = on ? '멈추기' : '이어서 치기';
  timer = 0;
  if (on) return tick();
  at = scenesOf(words[turn]).findIndex(([text]) => text === words[turn]);
  [done.textContent, now.textContent] = [words[turn], ''];
}
button.addEventListener('click', () => play(!timer));
play(!matchMedia('(prefers-reduced-motion: reduce)').matches);`,
    act: "play(false); done.textContent = '바다로 떠'; now.textContent = 'ㄴ'; button.remove(); document.querySelector('h1').style.minHeight = 0",
    see: ['string-char-code-at', 'string-from-char-code', 'set-timeout', 'css:make-typewriter', 'css:make-blink-cursor', 'css:idea-visually-hidden', 'match-media', 'html:aria-hidden'],
    kw: '타이핑 효과 타자 효과 typing effect typewriter 한글 자모 분리 초성 중성 종성 글자 하나씩 나오게 자동 타이핑',
  },
  {
    id: 'make-count-up', name: '세어 올라가는 숫자', ko: '보이면 0 부터 세어요', cat: 'ui', lv: 3, kind: 'make',
    easy: '숫자가 화면에 들어오면 0 에서 시작해 차르르 올라가요. 처음에는 빠르게 세다가 끝에 가까워질수록 천천히 멈춰요.',
    pro: '화면을 그릴 때마다 requestAnimationFrame() 이 frame 을 불러요. 1.5초 가운데 얼마나 지났는지를 0 과 1 사이의 수로 바꾸고, 그만큼을 끝 숫자에 곱해요. 1 - (1 - t) ** 3 이 끝으로 갈수록 느려지게 해요. 지난 시간으로 셈하니 화면이 1초에 60번 바뀌든 120번 바뀌든 꼭 1.5초가 걸려요. 끝 숫자는 HTML 에 적힌 글에서 읽어요. 스크립트가 못 돌아도 맞는 숫자가 남아요.',
    tips: ['시작 시각은 performance.now() 말고 첫 frame 이 받은 now 로 잡아요. 둘이 어긋나면 첫 숫자가 -0 으로 나올 때가 있어요.', '단추를 여러 번 누르면 세는 일이 겹쳐 한 장면에 같은 셈을 여러 번 해요. 다시 세기 전에 cancelAnimationFrame() 으로 앞의 것을 멈춰요.', '숫자 칸에 min-width 를 줘요. 자릿수가 늘 때마다 뒤의 낱말이 옆으로 밀리지 않아요.'],
    html: `<section id="stats">
  <h2>올해 여행 기록</h2>
  <dl>
    <div><dt>걸은 거리</dt><dd><b>1,284</b> km</dd></div>
    <div><dt>찍은 사진</dt><dd><b>3,650</b> 장</dd></div>
    <div><dt>다녀온 곳</dt><dd><b>27</b> 곳</dd></div>
  </dl>
  <button id="again">다시 세기</button>
</section>`,
    css: `#stats { width: 290px; }
#stats h2 {
  margin: 0 0 8px;
  font-size: 18px;
}
#stats dl {
  margin: 0 0 10px;
  padding: 4px 18px;
  border-radius: 18px;
  background: #16205e;
  color: #fff;
}
#stats dl div {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 0;
}
#stats div + div { border-top: 1px solid #45508f; }
#stats dd { margin: 0; }
#stats b {
  display: inline-block;
  min-width: 5ch;
  color: #ffd65a;
  font-size: 30px;
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
  text-align: right;
}
#again {
  height: 40px;
  padding: 0 16px;
  border: 0;
  border-radius: 12px;
  background: #3451c6;
  color: #fff;
  font: inherit;
}
@media (prefers-reduced-motion: reduce) {
  #again { display: none; }
}`,
    code: `const stats = document.querySelector('#stats');
const goals = [...stats.querySelectorAll('b')].map((box) => ({
  box,
  to: Number(box.textContent.replaceAll(',', '')), // 적힌 수까지 세어요
}));
const LONG = 1500; // 다 세는 데 1.5초
let start;
let loop;

function draw(part) {
  for (const { box, to } of goals) {
    box.textContent = Math.round(to * part).toLocaleString('ko-KR');
  }
}

function frame(now) {
  start ??= now; // 첫 장면의 시각
  const t = Math.min((now - start) / LONG, 1);
  draw(1 - (1 - t) ** 3); // 빠르게 시작해서 천천히 멈춰요
  if (t < 1) loop = requestAnimationFrame(frame);
}

function play() {
  cancelAnimationFrame(loop);
  start = undefined;
  loop = requestAnimationFrame(frame);
}

const watcher = new IntersectionObserver((entries) => {
  if (!entries.at(-1).isIntersecting) return;
  watcher.disconnect(); // 처음 보일 때 한 번만
  play();
}, { threshold: 0.3 });

// 움직임을 줄여 둔 사람에게는 적힌 숫자를 그대로 둬요
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  draw(0);
  watcher.observe(stats);
}
document.querySelector('#again').addEventListener('click', play);`,
    act: "cancelAnimationFrame(loop); watcher.disconnect(); document.querySelector('#again').remove(); const [{ box, to }] = goals; stats.querySelectorAll('dl div + div').forEach((x) => x.remove()); box.nextSibling.remove(); box.parentElement.parentElement.style.alignItems = 'flex-start'; box.innerHTML = [0.9, 0.74, 0.5, 0.21].map((p, i) => `<i style=\"display: block; font-style: normal; font-size: ${[44, 34, 26, 20][i]}px; opacity: ${[1, 0.6, 0.38, 0.22][i]}\">${Math.round(to * p).toLocaleString('ko-KR')}${i ? '' : ' <small style=\"color: #fff; font-size: 15px\">km</small>'}</i>`).join('')",
    see: ['request-animation-frame', 'to-locale-string', 'intersection-observer', 'css:make-number-up', 'match-media', 'css:font-variant-numeric', 'string-replace-all', 'make-reveal'],
    kw: '카운트업 count up 숫자 올라가는 효과 숫자 애니메이션 통계 숫자 스크롤하면 숫자 카운팅 counter',
  },
  {
    id: 'make-reveal', name: '굴리면 나타나기', ko: '보일 때 떠오르는 칸', cat: 'ui', lv: 2, kind: 'make',
    easy: '아래로 굴려서 새 칸이 보이면 밑에서 살짝 떠오르며 나타나요. 긴 소개 글이나 여행 일정을 차례로 읽게 할 때 써요.',
    pro: 'IntersectionObserver 가 칸이 30% 보였다고 알려 주면 on 을 붙이고, 나머지는 CSS 의 transition 이 움직여요. 한 번 나타난 칸은 unobserve() 로 그만 지켜봐요. 숨기는 규칙은 스크립트가 붙이는 ready 안에만 있어요. 그래서 스크립트가 못 돌거나 움직임을 줄여 둔 사람에게는 처음부터 다 보여요. 여러 칸이 한꺼번에 들어오면 transitionDelay 를 조금씩 늘려 차례로 띄워요.',
    tips: ['멀리서 날아오게 옮겨 두면 끝내 안 나타날 수 있어요. 관찰자는 옮겨진 자리로 셈하니 30px 안쪽으로 둬요.', '첫 화면의 제목과 사진에는 쓰지 않아요. 가장 먼저 보여야 할 것이 늦게 떠요.', '종이로 뽑으면 아직 안 나타난 칸이 비어요. @media print 에서 opacity 를 1 로 돌려놔요.'],
    html: `<section class="plan">
  <h2 id="title">제주 하루 일정</h2>
  <ol id="box" tabindex="0" aria-labelledby="title">
    <li><b>09:00</b> 공항에 내리기</li>
    <li><b>10:30</b> 바닷가 걷기</li>
    <li><b>12:00</b> 국수 먹기</li>
    <li><b>14:00</b> 오름에 오르기</li>
    <li><b>16:30</b> 귤 따기</li>
    <li><b>18:00</b> 노을 보기</li>
    <li><b>19:30</b> 야시장 구경</li>
  </ol>
</section>`,
    css: `.plan { width: 280px; }
.plan h2 {
  margin: 0 0 8px;
  font-size: 18px;
}
#box {
  display: grid;
  gap: 12px;
  height: 210px;
  margin: 0;
  padding: 12px;
  border-radius: 16px;
  background: #dbe1ff;
  list-style: none;
  overflow-y: auto;
}
#box li {
  padding: 14px 16px;
  border-left: 6px solid #3451c6;
  border-radius: 6px 12px 12px 6px;
  background: #fff;
}
#box b {
  margin-right: 8px;
  color: #3451c6;
}
@media (prefers-reduced-motion: no-preference) {
  #box.ready li {
    opacity: 0;
    transition: opacity 0.6s, translate 0.6s;
    translate: 0 26px;
  }
  #box.ready .on {
    opacity: 1;
    translate: 0;
  }
}`,
    code: `const box = document.querySelector('#box');
box.classList.add('ready'); // 스크립트가 돌 때만 숨겨요

const watcher = new IntersectionObserver((entries) => {
  const seen = entries.filter((entry) => entry.isIntersecting);
  seen.forEach(({ target }, i) => {
    target.style.transitionDelay = \`\${i * 120}ms\`; // 함께 오면 차례로
    target.classList.add('on');
    watcher.unobserve(target); // 한 번 나타나면 그대로 둬요
  });
}, { root: box, threshold: 0.3 });

for (const row of box.children) watcher.observe(row);`,
    act: "watcher.disconnect(); const rows = [...box.children]; rows.slice(4).forEach((x) => x.remove()); box.style.cssText = 'height: auto; overflow: hidden; position: relative; padding-right: 74px'; rows.slice(0, 4).forEach((x, i) => { x.className = 'on'; x.style.cssText = `opacity: ${[1, 1, 0.55, 0.22][i]}; translate: 0 ${[0, 0, 8, 18][i]}px` }); box.insertAdjacentHTML('beforeend', '<svg viewBox=\"0 0 40 84\" width=\"40\" style=\"position: absolute; right: 18px; top: 58px\"><rect x=\"6\" y=\"2\" width=\"28\" height=\"46\" rx=\"14\" fill=\"#fff\" stroke=\"#16205e\" stroke-width=\"3\"/><path d=\"M20 12v9\" stroke=\"#3451c6\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"m11 58 9 8 9-8M11 70l9 8 9-8\" fill=\"none\" stroke=\"#16205e\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>')",
    see: ['intersection-observer', 'css:make-scroll-reveal', 'css:make-fade-in', 'css:make-stagger', 'class-list', 'css:transition-delay', 'css:idea-motion-safe', 'make-count-up'],
    kw: '스크롤 애니메이션 스크롤하면 나타나기 scroll reveal AOS 페이드인 등장 효과 스크롤 이벤트 위로 떠오르기',
  },
  {
    id: 'make-hide-header', name: '내리면 숨는 머리말', ko: '올리면 다시 나오는 줄', cat: 'ui', lv: 2, kind: 'make',
    easy: '아래로 읽어 내려가면 위쪽 머리말이 숨어서 글이 더 넓게 보여요. 조금만 위로 올리면 머리말이 바로 돌아와요.',
    pro: '머리말은 position: sticky 로 늘 붙어 있고, away 가 붙으면 제 높이만큼 위로 올라가 숨어요. scroll 이 올 때마다 앞서 적어 둔 자리(last)와 지금 자리를 견줘 내려가는지 올라가는지 알아요. 8px 보다 적게 움직인 것은 넘겨서 손가락이 떨려도 깜빡이지 않아요. 키보드로 머리말 안의 단추에 가면 focusin 이 다시 꺼내 줘요. 그 안에서 글을 적는 동안에는 숨기지 않아요.',
    tips: ['페이지 전체에 쓸 때는 window 에 scroll 을 걸고, 자리는 document.scrollingElement 에서 읽어요.', '아이폰은 끝까지 가면 화면이 튕겼다 돌아와요. 자리를 0 과 끝 사이로 묶지 않으면 그때 머리말이 번쩍여요.', '숨길 때 display: none 을 쓰면 글 전체가 위로 덜컥 밀려요. translate 로 옮기면 자리는 그대로 남아요.'],
    html: `<div id="page" tabindex="0" role="region" aria-label="여행 글">
  <header id="bar">
    <b>제주 여행기</b>
    <button>찾기</button>
  </header>
  <p>아침 비행기로 제주에 내렸어요. 하늘이 아주 맑았어요.</p>
  <p>바닷가를 걷는데 바람이 세서 모자를 벗었어요.</p>
  <p>점심에는 국수를 먹고 오름에 올랐어요.</p>
  <p>꼭대기에서 한라산과 바다가 한눈에 보였어요.</p>
  <p>내려오는 길에 귤을 땄어요. 손에서 귤 냄새가 났어요.</p>
  <p>저녁에는 노을을 보고 야시장을 구경했어요.</p>
</div>`,
    css: `#page {
  box-sizing: border-box;
  width: 230px;
  height: 260px;
  border: 7px solid #1b1d22;
  border-radius: 26px;
  overflow-y: auto;
  scroll-padding-top: 60px;
}
#bar {
  display: flex;
  position: sticky;
  top: 0;
  justify-content: space-between;
  align-items: center;
  padding: 6px 8px 6px 16px;
  background: #3451c6;
  color: #fff;
}
#bar.away { translate: 0 -100%; }
#bar button {
  height: 40px;
  padding: 0 14px;
  border: 0;
  border-radius: 20px;
  background: #fff;
  color: #16205e;
  font: inherit;
}
#page p {
  margin: 14px 16px;
  font-size: 17px;
}
@media (prefers-reduced-motion: no-preference) {
  #bar { transition: translate 0.25s; }
}`,
    code: `const page = document.querySelector('#page');
const bar = document.querySelector('#bar');
let last = 0; // 앞서 있던 자리

page.addEventListener('scroll', () => {
  const end = page.scrollHeight - page.clientHeight;
  const now = Math.min(Math.max(page.scrollTop, 0), end); // 튕긴 만큼은 빼요
  if (Math.abs(now - last) < 8) return;
  const down = now > last && now > bar.offsetHeight; // 맨 위에서는 늘 보여요
  const busy = bar.querySelector(':focus-visible'); // 머리말을 쓰는 중
  bar.classList.toggle('away', down && !busy);
  last = now;
});

bar.addEventListener('focusin', () => bar.classList.remove('away'));`,
    act: "const box = document.createElement('div'); page.before(box); box.style.cssText = 'display: flex; gap: 14px; align-items: center'; document.querySelector('#bar button').remove(); bar.style.padding = '9px 14px'; page.querySelector('p').remove(); const twin = page.cloneNode(true); const arrow = (d) => `<svg viewBox=\"0 0 24 40\" width=\"24\" style=\"flex: none\"><path d=\"${d}\" fill=\"none\" stroke=\"#3451c6\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>`; box.append(twin, page); twin.querySelector('header').remove(); for (const x of [twin, page]) { x.style.cssText = 'flex: none; width: 124px; height: 186px; overflow: hidden'; x.querySelectorAll('p').forEach((y) => { y.style.cssText = 'margin: 10px 12px; font-size: 14px' }) } twin.querySelector('p').style.marginTop = '-14px'; twin.insertAdjacentHTML('beforebegin', arrow('M12 4v31M3 25l9 10 9-10')); page.insertAdjacentHTML('afterend', arrow('M12 36V5M3 15l9-10 9 10'))",
    see: ['event-scroll', 'css:position-sticky', 'css:idea-sticky-header', 'scroll-top', 'class-list-toggle', 'event-focusin', 'make-scroll-progress', 'make-back-to-top'],
    kw: '스크롤 내리면 헤더 숨기기 hide header on scroll 스크롤 방향 감지 헤더 숨김 상단바 숨기기 네비게이션 바 sticky header',
  },
  {
    id: 'make-table-search', name: '표에서 찾기', ko: '맞는 줄만 남기고 칠하기', cat: 'ui', lv: 3, kind: 'make',
    easy: '찾는 말을 적으면 그 말이 든 줄만 표에 남고, 맞은 글자는 노랗게 칠해져요. 어느 칸에 있든 찾아요.',
    pro: '줄마다 칸을 하나씩 보고, 한 칸이라도 찾는 말이 들어 있으면 그 줄을 남겨요. 나머지는 지우지 않고 hidden 만 달아요. 칠할 때는 indexOf() 로 자리를 찾고, 그 자리만 Range 로 잡아 mark 로 감싸요. 새로 찾을 때마다 먼저 원래 글로 되돌려서 mark 가 겹치지 않아요. 제주를 치는 동안에는 잠깐 젲 이 돼요. 그때 하나도 못 찾으면 앞 결과를 그대로 둬서 표가 깜빡이지 않아요.',
    tips: ['칸 안에 링크나 단추가 있으면 원래 글로 되돌릴 때 사라져요. 그런 표는 CSS.highlights 로 칠하면 HTML 을 안 건드려요.', '줄무늬를 nth-child(even) 으로 칠하면 숨은 줄까지 세서 무늬가 어긋나요. even of :not([hidden]) 으로 적어요.', '줄이 숨을 때마다 칸 너비가 출렁이면 table-layout: fixed 로 묶어요.'],
    html: `<section class="cities">
  <label for="find">표에서 찾기</label>
  <input id="find" type="search" autocomplete="off">
  <table>
    <thead>
      <tr><th>도시</th><th>날씨</th><th>챙길 것</th></tr>
    </thead>
    <tbody id="body">
      <tr><td>서울</td><td>흐림</td><td>겉옷</td></tr>
      <tr><td>부산</td><td>비 온 뒤 갬</td><td>우산</td></tr>
      <tr><td>강릉</td><td>눈</td><td>장갑, 우산</td></tr>
      <tr><td>전주</td><td>맑음</td><td>모자</td></tr>
      <tr><td>제주</td><td>비</td><td>비옷</td></tr>
    </tbody>
  </table>
  <p id="say" role="status"></p>
</section>`,
    css: `.cities { width: 300px; }
.cities input {
  box-sizing: border-box;
  width: 100%;
  height: 44px;
  margin: 4px 0 8px;
  padding: 0 12px;
  border: 2px solid #3451c6;
  border-radius: 12px;
  font: inherit;
}
.cities table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}
.cities :is(th, td) {
  padding: 7px 10px;
  border-bottom: 1px solid #d5d9e0;
  text-align: left;
}
.cities th {
  background: #16205e;
  color: #fff;
}
.cities mark {
  padding: 1px 0;
  border-radius: 4px;
  background: #ffd65a;
  color: #16205e;
}
.cities p { margin: 8px 0 0; }`,
    code: `const find = document.querySelector('#find');
const say = document.querySelector('#say');
const rows = [...document.querySelectorAll('#body tr')];

function has(cell, word) {
  return cell.textContent.toLowerCase().includes(word);
}

// 칸에서 찾는 말이 나온 자리를 mark 로 감싸요
function paint(cell, word) {
  const text = cell.textContent;
  cell.textContent = text; // 앞서 칠한 것을 지워요
  const at = text.toLowerCase().indexOf(word);
  if (!word || at < 0) return;
  const range = new Range();
  range.setStart(cell.firstChild, at);
  range.setEnd(cell.firstChild, at + word.length);
  range.surroundContents(document.createElement('mark'));
}

function search(event) {
  const word = find.value.trim().toLowerCase();
  const found = rows.filter((row) => {
    return [...row.cells].some((cell) => has(cell, word));
  });
  // 한글을 모으는 중이라 못 찾은 것이면 앞 결과를 그대로 둬요
  if (!found.length && event?.isComposing) return;

  for (const row of rows) {
    row.hidden = !found.includes(row);
    for (const cell of row.cells) paint(cell, word);
  }
  const { length } = found;
  say.textContent = length ? \`\${length}줄이 있어요.\` : '맞는 줄이 없어요.';
}

find.addEventListener('input', search);
find.addEventListener('compositionend', search); // 다 지은 뒤 한 번 더 찾아요
search();`,
    act: "find.value = '우산'; search(); find.setAttribute('value', '우산')",
    see: ['make-live-search', 'range-object', 'html:mark', 'highlight-api', 'event-composition', 'make-sort-table', 'element-hidden', 'css:table-fixed'],
    kw: '표 검색 테이블 검색 table search filter 표 필터 검색어 하이라이트 검색어 강조 줄 거르기 데이터 테이블',
  },
  {
    id: 'make-table-pages', name: '쪽으로 나눈 표', ko: '네 줄씩 넘겨 보기', cat: 'ui', lv: 2, kind: 'make',
    easy: '긴 표를 네 줄씩 잘라 보여 주고, 아래 번호를 눌러 넘겨요. 지금 몇 번째 줄을 보는지도 함께 적어 줘요.',
    pro: '줄은 모두 HTML 에 있고, 지금 쪽(page)이 아닌 줄에 hidden 을 달아요. 그래서 스크립트가 안 돌아도 표가 통째로 보여요. 지금 쪽은 rows 의 (page - 1) * SIZE 자리에서 시작해요. 번호 단추는 줄 수를 SIZE 로 나눠 올린 만큼 만들어요. 지금 쪽은 aria-current="page" 로 알리고 CSS 도 그 값을 보고 칠해요. 첫 쪽에서 앞 단추를 또 눌러도 Math.max() 가 1 로 묶어 줘요.',
    tips: ['끝에 닿은 단추를 disabled 로 끄면 초점이 사라져서 키보드로 쓰던 사람이 길을 잃어요. aria-disabled 로 흐리게만 해요.', '마지막 쪽이 짧으면 번호 단추가 위로 올라와 엉뚱한 곳을 누르게 돼요. 첫 쪽의 높이를 min-height 로 잡아 둬요.', '브라우저의 찾기(Ctrl+F)는 숨은 줄을 못 찾아요. 긴 표라면 찾기 칸을 함께 둬요.'],
    html: `<section class="log">
  <div id="box">
    <table>
      <thead>
        <tr><th>날짜</th><th>걸은 곳</th><th>거리</th></tr>
      </thead>
      <tbody>
        <tr><td>12월 2일</td><td>서울 둘레길</td><td>7km</td></tr>
        <tr><td>12월 5일</td><td>부산 바닷길</td><td>5km</td></tr>
        <tr><td>12월 6일</td><td>부산 산길</td><td>9km</td></tr>
        <tr><td>12월 9일</td><td>전주 골목길</td><td>4km</td></tr>
        <tr><td>12월 12일</td><td>강릉 솔숲길</td><td>6km</td></tr>
        <tr><td>12월 13일</td><td>강릉 호숫길</td><td>8km</td></tr>
        <tr><td>12월 17일</td><td>서울 강변길</td><td>11km</td></tr>
        <tr><td>12월 20일</td><td>제주 바닷길</td><td>13km</td></tr>
        <tr><td>12월 21일</td><td>제주 오름길</td><td>6km</td></tr>
        <tr><td>12월 22일</td><td>제주 숲길</td><td>10km</td></tr>
      </tbody>
    </table>
  </div>
  <nav id="nav" aria-label="쪽 고르기">
    <button id="prev" aria-label="앞 쪽">‹</button>
    <button id="next" aria-label="다음 쪽">›</button>
  </nav>
  <p id="say" role="status"></p>
</section>`,
    css: `.log { width: 300px; }
.log table {
  width: 100%;
  border-collapse: collapse;
}
.log :is(th, td) {
  padding: 7px 8px;
  border-bottom: 1px solid #d5d9e0;
  text-align: left;
}
.log th { border-bottom: 2px solid #16205e; }
.log :is(th, td):last-child { text-align: right; }
#nav {
  display: flex;
  justify-content: center;
  gap: 6px;
  margin-top: 10px;
}
#nav button {
  width: 42px;
  height: 42px;
  border: 0;
  border-radius: 12px;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
  font-size: 18px;
}
#nav [aria-current="page"] {
  background: #3451c6;
  color: #fff;
  font-weight: 700;
}
#nav [aria-disabled="true"] {
  background: #f2f3f5;
  color: #5f6673;
}
#say {
  margin: 6px 0 0;
  text-align: center;
}`,
    code: `const SIZE = 4; // 한 쪽에 네 줄
const box = document.querySelector('#box');
const say = document.querySelector('#say');
const prev = document.querySelector('#prev');
const next = document.querySelector('#next');
const rows = [...box.querySelectorAll('tbody tr')];
const last = Math.ceil(rows.length / SIZE);
let page = 1;

const numbers = Array.from({ length: last }, (_, i) => {
  const button = document.createElement('button');
  button.textContent = i + 1;
  button.setAttribute('aria-label', \`\${i + 1}쪽\`);
  button.addEventListener('click', () => show(i + 1));
  return button;
});
next.before(...numbers);

function show(to) {
  page = Math.min(Math.max(to, 1), last);
  const from = (page - 1) * SIZE;
  const until = Math.min(from + SIZE, rows.length);
  rows.forEach((row, i) => {
    row.hidden = i < from || i >= until;
  });
  numbers.forEach((button, i) => {
    button.setAttribute('aria-current', i + 1 === page ? 'page' : 'false');
  });
  prev.setAttribute('aria-disabled', page === 1);
  next.setAttribute('aria-disabled', page === last);
  say.textContent = \`\${rows.length}줄 가운데 \${from + 1}~\${until}번째\`;
}

prev.addEventListener('click', () => show(page - 1));
next.addEventListener('click', () => show(page + 1));
show(1);
box.style.minHeight = \`\${box.offsetHeight}px\`; // 짧은 쪽에서도 단추가 제자리`,
    act: "show(2); say.remove(); document.querySelector('thead').remove(); box.style.minHeight = 0",
    see: ['make-paginate', 'math-ceil', 'array-from', 'html:aria-current', 'make-table-search', 'make-load-more', 'element-hidden', 'css:make-pagination'],
    kw: '페이지네이션 pagination 표 페이지 나누기 테이블 페이징 쪽 번호 다음 페이지 이전 페이지 게시판 목록',
  },
  {
    id: 'make-table-edit', name: '눌러서 고치는 표', ko: '칸을 바로 고쳐 적기', cat: 'ui', lv: 3, kind: 'make',
    easy: '표의 칸을 누르면 그 자리가 적는 칸으로 바뀌어요. Enter 를 누르거나 다른 곳을 누르면 저장하고, Esc 를 누르면 되돌려요.',
    pro: '칸마다 button 이 들어 있고, 누르면 그 자리만 input 으로 바꿔 끼워요. 값은 rows 배열에 있고, 끝나면 배열을 고친 뒤 단추를 도로 넣고 합계를 다시 내요. 숫자 칸에 글을 적거나 비워 두면 앞의 값을 그대로 둬요. Enter 와 Esc 뒤에는 초점을 그 칸으로 돌려줘요. 이때 preventDefault() 가 없으면 같은 Enter 가 단추까지 눌러 칸이 또 열려요.',
    tips: ['저장할 때 표를 통째로 다시 그리면 안 돼요. 방금 누른 다른 칸이 사라져서 그 누름이 헛일이 돼요.', 'Enter 에도 저장을 따로 걸면 두 번 저장될 수 있어요. 적는 칸이 빠질 때 blur 가 또 오는 브라우저가 있어서 한 곳에만 걸어요.', '서버에 저장한다면 화면을 먼저 바꾸고, 실패하면 앞의 값으로 되돌리며 까닭을 알려 줘요.'],
    html: `<table class="cost">
  <caption>여행에 쓸 돈</caption>
  <thead>
    <tr><th scope="col">쓸 곳</th><th scope="col">원</th></tr>
  </thead>
  <tbody id="body"></tbody>
  <tfoot>
    <tr><th scope="row">모두</th><td id="sum"></td></tr>
  </tfoot>
</table>
<p id="say" role="status">칸을 누르면 고칠 수 있어요.</p>`,
    css: `.cost {
  width: 280px;
  border-collapse: collapse;
  table-layout: fixed;
}
.cost caption {
  padding-bottom: 6px;
  font-weight: 700;
  text-align: left;
}
.cost :is(th, td) {
  height: 44px;
  padding: 0 12px;
  border: 1px solid #c3c8d4;
  text-align: left;
}
.cost #body td { padding: 0; }
.cost thead th {
  height: 34px;
  background: #dbe1ff;
}
.cost tfoot { background: #f4f5ff; }
.cost :is(button, input) {
  box-sizing: border-box;
  width: 100%;
  height: 44px;
  padding: 0 12px;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: inherit;
}
.cost button { cursor: text; }
.cost button:hover { background: #fff6d6; }
.cost input { box-shadow: inset 0 0 0 3px #3451c6; }
.cost tr > :last-child { text-align: right; }
#sum { font-weight: 700; }`,
    code: `const rows = [['숙소', 120000], ['기차', 59800], ['밥', 45000]];
const body = document.querySelector('#body');
const say = document.querySelector('#say');
const show = (value) => value.toLocaleString('ko-KR'); // 글은 그대로 나와요

function drawSum() {
  const sum = rows.reduce((all, [, won]) => all + won, 0);
  document.querySelector('#sum').textContent = show(sum);
}

function read(text, old) {
  if (typeof old === 'string') return text || null; // 못 쓰는 글은 null
  const plain = text.replaceAll(',', '');
  return /^\\d+$/.test(plain) ? Number(plain) : null;
}

function edit(button, row, at) {
  const input = document.createElement('input');
  input.value = row[at];
  input.setAttribute('aria-label', \`\${show(row[at])} 고치기\`);
  button.replaceWith(input);
  input.select();
  input.addEventListener('keydown', (event) => {
    // 한글을 모으는 중에 누른 Enter 는 넘겨요
    if (event.isComposing || !['Enter', 'Escape'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Escape') input.value = row[at];
    input.blur(); // 끝내는 일은 아래 blur 한 곳에서 해요
    button.focus();
  });
  input.addEventListener('blur', () => {
    const value = read(input.value.trim(), row[at]);
    row[at] = value ?? row[at];
    button.textContent = show(row[at]);
    input.replaceWith(button);
    say.textContent = value === null ? '못 쓰는 값이라 그대로 뒀어요.' : '';
    drawSum();
  }, { once: true });
}

for (const row of rows) {
  const line = body.insertRow();
  row.forEach((value, at) => {
    const button = document.createElement('button');
    button.textContent = show(value);
    button.addEventListener('click', () => edit(button, row, at));
    line.insertCell().append(button);
  });
}
drawSum();`,
    act: "body.rows[1].cells[1].firstChild.click(); const input = body.querySelector('input'); input.value = '62300'; input.setAttribute('value', '62300'); say.remove()",
    see: ['replace-with', 'event-focus', 'event-composition', 'table-insert-row', 'array-reduce', 'html:table', 'make-sort-table', 'html:attr-contenteditable'],
    kw: '표 편집 테이블 수정 셀 편집 inline edit editable table 인라인 수정 클릭하면 입력창 엑셀처럼 칸 수정',
  },
  {
    id: 'make-table-csv', name: '표를 CSV 로 받기', ko: '표 계산 파일로 내려받기', cat: 'ui', lv: 3, kind: 'make',
    easy: '화면의 표를 쉼표로 나눈 CSV 파일로 저장해요. 표 계산 프로그램에서 바로 열어 더하거나 고칠 수 있어요.',
    pro: '표의 줄(rows)과 칸(cells)을 차례로 읽어 칸은 쉼표로, 줄은 줄바꿈으로 이어요. 칸 안에 쉼표나 따옴표가 있으면 그 칸을 따옴표로 감싸고, 안의 따옴표는 두 번 적어요. 이 글을 Blob 에 담아 주소를 만들고, download 를 단 링크를 코드가 대신 눌러요. 맨 앞의 \\uFEFF 는 한글이 깨지지 않게 UTF-8 이라고 알리는 표시예요. 만든 글은 아래에도 보여 줘서, 내려받기가 막혀도 복사할 수 있어요.',
    tips: ['남이 적은 글이 =, +, -, @ 로 시작하면 표 계산 프로그램이 셈으로 알고 실행해요. 그런 칸은 앞에 작은따옴표를 붙여요.', '파일 이름의 날짜를 toISOString() 으로 만들면 한국에서는 아침 9시 전에 어제 날짜가 나와요.', '파일이 저장됐는지는 코드가 알 수 없어요. 저장했다고 하지 말고 내려받기를 시작했다고만 알려요.'],
    html: `<section class="bill">
  <table id="table">
    <thead>
      <tr><th>날짜</th><th>쓴 곳</th><th>원</th></tr>
    </thead>
    <tbody>
      <tr><td>12-24</td><td>기차, 버스</td><td>62300</td></tr>
      <tr><td>12-25</td><td>"노을" 숙소</td><td>98000</td></tr>
      <tr><td>12-26</td><td>귤 따기</td><td>15000</td></tr>
    </tbody>
  </table>
  <button id="save">CSV 로 받기</button>
  <p id="say" role="status"></p>
  <pre id="view" role="region" tabindex="0" aria-label="CSV 내용"
    hidden></pre>
</section>`,
    css: `.bill { width: 280px; }
.bill table {
  width: 100%;
  border-collapse: collapse;
}
.bill :is(th, td) {
  padding: 6px 10px;
  border: 1px solid #4f7a5a;
  text-align: left;
}
.bill th {
  background: #4f7a5a;
  color: #fff;
}
.bill button {
  height: 44px;
  margin-top: 10px;
  padding: 0 18px;
  border: 0;
  border-radius: 12px;
  background: #16205e;
  color: #fff;
  font: inherit;
}
.bill p { margin: 8px 0; }
#view {
  margin: 0;
  padding: 12px 14px;
  border: 2px solid #16205e;
  border-radius: 4px 24px 4px 4px;
  background: #fff;
  font: 14px/1.7 ui-monospace, monospace;
  overflow-x: auto;
}`,
    code: `const table = document.querySelector('#table');
const say = document.querySelector('#say');
const view = document.querySelector('#view');

// 쉼표, 따옴표, 줄바꿈이 든 칸은 따옴표로 감싸요
function toCell(cell) {
  const text = cell.innerText.trim();
  return /[",\\n]/.test(text) ? \`"\${text.replaceAll('"', '""')}"\` : text;
}

function toCsv() {
  const lines = [...table.rows].map((row) => {
    return [...row.cells].map(toCell).join(',');
  });
  return lines.join('\\r\\n');
}

function today() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return \`\${now.getFullYear()}-\${month}-\${day}\`;
}

document.querySelector('#save').addEventListener('click', () => {
  const csv = toCsv();
  const file = new Blob(['\\uFEFF', csv], { type: 'text/csv' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = \`여행 경비 \${today()}.csv\`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000); // 다 받고 나서 치워요

  view.textContent = csv;
  view.hidden = false;
  say.textContent = '내려받기를 시작했어요. 파일이 없으면 아래 글을 복사해요.';
});`,
    act: "view.remove(); say.remove(); document.querySelector('#save').remove(); document.querySelector('.bill').style.cssText = 'display: flex; align-items: center; gap: 12px; width: 336px'; table.style.cssText = 'width: auto; font-size: 13px; white-space: nowrap'; table.insertAdjacentHTML('afterend', '<svg viewBox=\"0 0 30 24\" width=\"30\" style=\"flex: none\"><path d=\"M3 12h23M17 3l9 9-9 9\" fill=\"none\" stroke=\"#16205e\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg><svg viewBox=\"0 0 80 100\" width=\"84\" style=\"flex: none\"><path d=\"M6 3h46l22 22v72H6z\" fill=\"#fff\" stroke=\"#16205e\" stroke-width=\"4\" stroke-linejoin=\"round\"/><path d=\"M52 3v22h22\" fill=\"#dbe1ff\" stroke=\"#16205e\" stroke-width=\"4\" stroke-linejoin=\"round\"/><rect x=\"6\" y=\"50\" width=\"68\" height=\"30\" fill=\"#4f7a5a\"/><text x=\"40\" y=\"72\" fill=\"#fff\" font-size=\"21\" font-weight=\"700\" text-anchor=\"middle\">CSV</text></svg>')",
    see: ['download-file', 'make-csv', 'make-parse-csv', 'blob-file', 'object-url', 'inner-text', 'string-replace-all', 'html:table'],
    kw: 'CSV 내보내기 csv export 엑셀 다운로드 표 다운로드 테이블 엑셀로 저장 한글 깨짐 BOM 파일 저장',
  },
  {
    id: 'make-share', name: '공유 단추', ko: '공유 창이 없으면 주소 복사', cat: 'ui', lv: 3, kind: 'make',
    easy: '누르면 휴대폰의 공유 창이 떠서 고른 앱으로 보내요. 공유 창이 없는 컴퓨터에서는 주소를 복사하는 칸이 대신 열려요.',
    pro: '먼저 navigator.share() 를 불러 봐요. 이 기능이 없거나 막혀 있으면 오류가 나고, 그때 catch 에서 직접 만든 칸을 열어요. 사용자가 공유 창을 그냥 닫은 것도 오류로 오는데 이름이 AbortError 예요. 그때는 아무 일도 하지 않아요. 직접 만든 칸은 popover 라서 바깥을 누르거나 Esc 를 누르면 닫히고, Esc 로 닫으면 초점도 단추로 돌아가요. 복사까지 막히면 주소를 통째로 골라 두고 손으로 복사하게 해요.',
    tips: ['공유 창은 사용자가 누른 바로 그때만 열려요. 서버에서 짧은 주소를 받아 온 뒤에 부르면 막힐 수 있으니 미리 받아 둬요.', '보낼 주소에서 내 검색어나 로그인 값이 붙은 물음표 뒤를 떼요. link rel="canonical" 에 적은 주소가 알맞아요.', '주소만 보내면 휑해 보여요. 페이지에 og:title 과 og:image 를 적어 두면 받은 사람에게 그림까지 보여요.'],
    html: `<article class="trip">
  <img src="mountain.svg" alt="산 위로 뜬 해">
  <h2>제주 사흘 여행</h2>
  <button id="share">
    <svg viewBox="0 0 24 24" width="20" aria-hidden="true">
      <path d="M6 12 18 5M6 12l12 7" />
      <circle cx="6" cy="12" r="3.5" />
      <circle cx="18" cy="5" r="3.5" />
      <circle cx="18" cy="19" r="3.5" />
    </svg>
    공유
  </button>
</article>
<div id="panel" popover role="dialog" aria-label="공유하기">
  <label for="link">이 주소를 보내요</label>
  <input id="link" readonly>
  <button id="copy" autofocus>주소 복사</button>
  <a id="mail">메일로 보내기</a>
  <p id="say" role="status"></p>
</div>`,
    css: `.trip {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 10px;
  width: 270px;
}
.trip img {
  grid-column: 1 / -1;
  width: 100%;
  border-radius: 14px;
}
.trip h2 {
  margin: 0;
  font-size: 18px;
}
.trip button, #panel :is(button, a) {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 44px;
  padding: 0 16px;
  border: 0;
  border-radius: 22px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  text-decoration: none;
}
.trip svg {
  fill: currentColor;
  stroke: currentColor;
}
#panel {
  box-sizing: border-box;
  width: 290px;
  padding: 16px;
  border: 2px solid #16205e;
  border-radius: 18px;
}
#panel input {
  box-sizing: border-box;
  width: 100%;
  height: 44px;
  margin: 6px 0 10px;
  padding: 0 12px;
  border: 1px solid #8a90a0;
  border-radius: 10px;
  font: inherit;
}
#panel a {
  background: #dbe1ff;
  color: #16205e;
}
#panel p { margin: 8px 0 0; }`,
    code: `const panel = document.querySelector('#panel');
const link = document.querySelector('#link');
const say = document.querySelector('#say');
// 내 사이트에서는 document.title 과 location.href 를 써요
const page = { title: '제주 사흘 여행', url: 'https://example.com/jeju' };

document.querySelector('#share').addEventListener('click', async () => {
  try {
    await navigator.share(page);
  } catch (error) {
    if (error.name === 'AbortError') return; // 공유 창을 그냥 닫았어요
    say.textContent = '';
    panel.showPopover(); // 공유 창이 없거나 막혀 있어요
  }
});

document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(page.url);
    say.textContent = '주소를 복사했어요.';
  } catch {
    link.select();
    say.textContent = '주소를 골라 뒀어요. 복사 키를 눌러요.';
  }
});

link.value = page.url;
const subject = encodeURIComponent(page.title);
const body = encodeURIComponent(page.url);
const mail = document.querySelector('#mail');
mail.href = \`mailto:?subject=\${subject}&body=\${body}\`;`,
    act: "link.setAttribute('value', page.url); panel.removeAttribute('popover'); say.textContent = '주소를 복사했어요.'; const box = document.createElement('div'); document.querySelector('.trip').before(box); box.style.cssText = 'display: flex; gap: 16px; align-items: center'; box.append(document.querySelector('.trip'), panel); document.querySelector('.trip h2').remove(); document.querySelector('.trip').style.cssText = 'width: 116px; grid-template-columns: 1fr; justify-items: center'; panel.style.cssText = 'width: 200px; position: static; margin: 0'; document.querySelector('#mail').remove()",
    see: ['web-share', 'clipboard', 'popover-api', 'make-copy-button', 'try-catch', 'html:attr-popover', 'html:meta-og-image', 'encode-uri-component'],
    kw: '공유하기 버튼 share button 링크 공유 URL 복사 navigator.share 카카오톡 공유 SNS 공유 주소 복사 메일로 보내기',
  },
  {
    id: 'make-fullscreen', name: '전체 화면 단추', ko: '사진을 화면 가득 보기', cat: 'ui', lv: 3, kind: 'make',
    easy: '사진 구석의 단추를 누르면 사진이 화면을 가득 채워요. 다시 누르거나 Esc 를 누르면 돌아오고, F 키로도 바꿀 수 있어요.',
    pro: '단추는 requestFullscreen() 과 exitFullscreen() 을 부르기만 하고, 모양은 fullscreenchange 가 왔을 때 바꿔요. Esc 로 나와도 이 이벤트가 오니 단추가 늘 맞아요. 아이폰처럼 전체 화면이 없거나 막힌 곳에서는 오류가 나요. 그때는 catch 에서 full 만 붙여 창 안을 가득 채워요. 두 길이 같은 full 을 쓰니 CSS 는 한 벌이면 돼요.',
    tips: ['한글 자판으로 F 를 누르면 key 가 ㄹ 로 올 때가 있어요. 자판의 자리를 알려 주는 code 로 견줘요.', '글을 적는 칸에서 누른 F 와 찾기를 여는 Ctrl + F 는 꼭 넘겨요. 안 그러면 ㄹ 을 칠 때마다 화면이 커져요.', '전체 화면에는 그 요소 안에 든 것만 보여요. 닫기 단추와 설명도 같은 상자 안에 넣어요.'],
    html: `<figure class="photo">
  <div id="view">
    <img src="mountain.svg" alt="산 위로 뜬 해">
    <button id="button">
      <svg viewBox="0 0 24 24" width="26" aria-hidden="true">
        <path class="grow" d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
        <path class="back" d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5" />
      </svg>
    </button>
  </div>
</figure>`,
    css: `/* 안의 것이 화면을 채우러 나가도 이 자리는 그대로 남아요 */
.photo {
  max-width: 300px;
  aspect-ratio: 8 / 5;
  margin: 0;
}
#view {
  display: grid;
  position: relative;
}
#view img {
  width: 100%;
  border-radius: 14px;
}
#view button {
  position: absolute;
  right: 10px;
  bottom: 10px;
  width: 44px;
  height: 44px;
  padding: 9px;
  border: 0;
  border-radius: 12px;
  background: #16205e;
  color: #fff;
}
#view button path {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2.5;
}
#view:not(.full) .back, #view.full .grow { display: none; }
#view.full {
  position: fixed;
  inset: 0;
  background: #000;
}
#view.full img {
  width: 100%;
  height: 100%;
  min-height: 0;
  border-radius: 0;
  object-fit: contain;
}`,
    code: `const view = document.querySelector('#view');
const button = document.querySelector('#button');

function show(on) {
  view.classList.toggle('full', on);
  const name = on ? '전체 화면 끝내기' : '전체 화면으로 보기';
  button.setAttribute('aria-label', name);
  button.title = name;
}

async function toggle() {
  const on = !view.classList.contains('full');
  try {
    if (on) await view.requestFullscreen();
    else await document.exitFullscreen();
  } catch {
    show(on); // 전체 화면이 없거나 막혔으면 창 안만 가득 채워요
  }
}

button.addEventListener('click', toggle);
document.addEventListener('fullscreenchange', () => {
  show(document.fullscreenElement === view);
});
document.addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.repeat) return;
  if (event.target.closest('input, textarea, [contenteditable]')) return;
  const inside = view.classList.contains('full');
  if (event.code === 'KeyF' || (event.key === 'Escape' && inside)) toggle();
});
show(false);`,
    act: "button.remove(); view.insertAdjacentHTML('beforeend', '<svg viewBox=\"0 0 160 100\" style=\"position: absolute; inset: 0\"><path d=\"M64 38 40 22M38 36V20h19M96 38l24-16M103 20h19v16M64 62 40 78M38 64v16h19M96 62l24 16M103 80h19V64\" fill=\"none\" stroke=\"#16205e\" stroke-width=\"11\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M64 38 40 22M38 36V20h19M96 38l24-16M103 20h19v16M64 62 40 78M38 64v16h19M96 62l24 16M103 80h19V64\" fill=\"none\" stroke=\"#fff\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>')",
    see: ['fullscreen', 'event-fullscreenchange', 'css:fullscreen', 'make-lightbox', 'key-code-vs-key', 'try-catch', 'css:object-fit', 'make-shortcut'],
    kw: '전체화면 버튼 fullscreen button 전체 화면 전환 꽉 찬 화면 사진 전체 보기 영상 크게 F키 풀스크린',
  },
  {
    id: 'make-read-aloud', name: '소리 내어 읽기', ko: '읽는 문장을 칠하며 따라가기', cat: 'ui', lv: 3, kind: 'make',
    easy: '듣기를 누르면 컴퓨터 목소리가 글을 읽어 줘요. 읽고 있는 문장이 칠해져서 눈으로도 따라갈 수 있어요.',
    pro: 'Intl.Segmenter 로 글을 문장마다 잘라 span 에 담고, 한 문장씩 speak() 에 넘겨요. 한 문장이 끝나 end 가 오면 at 을 하나 늘려 다음을 읽어요. 낱말마다 알려 주는 boundary 는 안 오는 기기가 있어서, 문장마다 칠하는 편이 어디서나 맞아요. 멈추면 cancel() 로 말을 끊고 at 은 그대로 둬요. 그래서 다시 누르면 그 문장부터 읽어요. 끊은 말의 end 는 늦게 올 수 있어 지금 말(now)이 아니면 넘겨요.',
    tips: ['안드로이드에서는 pause() 가 잠깐 멈추는 대신 말을 끝내 버려요. 그래서 문장마다 끊어 두고 cancel() 로 멈춰요.', '빠르기는 이미 시작한 말에는 안 먹혀요. 바꾸면 그 문장을 처음부터 다시 읽게 해요.', '낭독기를 쓰는 사람은 이미 듣고 있어요. 저절로 읽지 말고, 꼭 누를 때만 시작해요.'],
    html: `<section class="read">
  <p id="text">제주는 아침부터 비가 와요. 나갈 때 우산을 꼭 챙겨요.
    오후에는 비가 그치고 해가 나요. 바람이 세니 겉옷도 가져가요.</p>
  <button id="play">듣기</button>
  <label>빠르기
    <select id="rate">
      <option value="0.8">천천히</option>
      <option value="1" selected>보통</option>
      <option value="1.4">빨리</option>
    </select>
  </label>
  <p id="say" role="status"></p>
</section>`,
    css: `.read { max-width: 300px; }
#text {
  margin: 0 0 12px;
  padding: 14px 16px;
  border-radius: 16px;
  background: #f4f5ff;
  font-size: 17px;
  line-height: 1.8;
}
#text .on {
  border-radius: 6px;
  background: #ffd65a;
  box-shadow: 0 0 0 3px #ffd65a;
}
.read button {
  height: 44px;
  margin-right: 10px;
  padding: 0 20px;
  border: 0;
  border-radius: 22px;
  background: #3451c6;
  color: #fff;
  font: inherit;
}
.read button::before { content: '▶ '; }
.read .playing::before { content: '■ '; }
.read select {
  height: 44px;
  padding: 0 8px;
  border: 1px solid #8a90a0;
  border-radius: 10px;
  background: #fff;
  color: inherit;
  font: inherit;
}
#say { margin: 8px 0 0; }`,
    code: `const text = document.querySelector('#text');
const button = document.querySelector('#play');
const rate = document.querySelector('#rate');
const say = document.querySelector('#say');
const cutter = new Intl.Segmenter('ko', { granularity: 'sentence' });
const plain = text.textContent.replace(/\\s+/g, ' ');
// 문장마다 span 에 담아서, 읽을 때 칠할 수 있게 해요
const lines = [...cutter.segment(plain)].map(({ segment }) => {
  const line = document.createElement('span');
  line.textContent = segment;
  return line;
});
text.replaceChildren(...lines);
let at = 0; // 읽을 문장
let now = null; // 지금 하는 말. 멈췄으면 null

function draw(note = '') {
  button.textContent = now ? '멈추기' : '듣기';
  button.className = now ? 'playing' : '';
  lines.forEach((line, i) => line.classList.toggle('on', now && i === at));
  say.textContent = note;
}

function stop(note) {
  now = null;
  speechSynthesis.cancel();
  draw(note);
}

function read() {
  speechSynthesis.cancel();
  const talk = new SpeechSynthesisUtterance(lines[at].textContent);
  talk.lang = 'ko-KR';
  talk.rate = Number(rate.value);
  talk.addEventListener('end', () => {
    if (talk !== now) return; // 끊은 말이 늦게 끝났어요
    at = (at + 1) % lines.length;
    if (at) read();
    else stop('다 읽었어요.');
  });
  talk.addEventListener('error', () => {
    if (talk === now) stop('이 브라우저에서는 읽을 수 없어요.');
  });
  now = talk;
  speechSynthesis.speak(talk);
  draw();
}
button.addEventListener('click', () => (now ? stop() : read()));
rate.addEventListener('change', () => now && read());
window.addEventListener('pagehide', () => speechSynthesis.cancel());`,
    act: 'at = 1; now = true; draw()',
    see: ['speech-synthesis', 'intl-segmenter', 'html:idea-screen-reader', 'css:make-highlighter', 'speech-recognition', 'class-list-toggle', 'html:mark', 'event-pageshow'],
    kw: 'TTS 텍스트 음성 변환 글 읽어 주기 음성으로 듣기 speechSynthesis 낭독 문장 하이라이트 본문 듣기 read aloud',
  },
] satisfies JsEntry[]

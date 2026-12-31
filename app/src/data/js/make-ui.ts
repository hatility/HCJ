// 만들기 · 화면 조각: 누르고 적는 작은 화면. 목록 그림은 act 까지 한 뒤의 모습이에요 (npm run pics)
import type { JsEntry } from '../../types'

export default [
  {
    id: 'make-counter', name: '눌러서 세기', ko: '더하고 빼는 숫자', cat: 'ui', lv: 2, kind: 'make',
    easy: '단추를 누르면 숫자가 하나씩 늘고 줄어요. 값은 변수에 두고, 바뀔 때마다 화면에 다시 적어요.',
    pro: '화면의 글자를 읽어 셈하지 않고 변수 count 하나를 기준으로 삼아요. 바꾸는 곳을 change() 한 군데로 모아 두면 0 아래로 내려가지 않게 하는 규칙도 한 번만 적으면 돼요. output 태그는 바뀐 값을 화면 낭독기가 읽어 줘요.',
    tips: ['화면의 글자를 다시 읽어 더하면 문자열이라서 1 다음이 11 이 돼요.', '더 못 빼는 때는 단추를 disabled 로 꺼 두면 눌러 보지 않아도 알 수 있어요. 대신 누르던 단추라면 초점도 사라져요.'],
    html: `<div class="counter">
  <button id="minus" aria-label="하나 빼기">−</button>
  <output id="count">0</output>
  <button id="plus" aria-label="하나 더하기">+</button>
</div>`,
    css: `.counter {
  display: inline-flex;
  align-items: center;
  border: 1px solid #8a90a0;
  border-radius: 12px;
  overflow: hidden;
}
.counter button {
  width: 52px;
  height: 52px;
  border: 0;
  background: #dbe1ff;
  color: #16205e;
  font-size: 24px;
  outline-offset: -4px;
}
.counter button:disabled { color: #9aa5e8; }
.counter output {
  width: 64px;
  font-size: 24px;
  font-weight: 700;
  text-align: center;
}`,
    code: `const minus = document.querySelector('#minus');
const plus = document.querySelector('#plus');
const output = document.querySelector('#count');
let count = 0;

function change(amount) {
  count = Math.max(0, count + amount);
  output.textContent = count;
  minus.disabled = count === 0;
}

minus.addEventListener('click', () => change(-1));
plus.addEventListener('click', () => change(1));
change(0);`,
    act: "for (let i = 0; i < 3; i++) document.querySelector('#plus').click()",
    see: ['event-click', 'text-content', 'math-max', 'html:output', 'html:make-quantity', 'make-cart'],
    kw: '카운터 숫자 세기 증가 감소 플러스 마이너스 버튼 좋아요 수량 counter 버튼누르면숫자올라가게',
  },
  {
    id: 'make-todo', name: '할 일 목록', ko: '넣고 체크하고 지우기', cat: 'ui', lv: 2, kind: 'make',
    easy: '챙길 것을 적어 넣고, 챙긴 것은 체크하고, 필요 없으면 지워요. 배열 하나에 담아 두고 그 배열을 보고 목록을 그려요.',
    pro: '할 일은 { text, done } 객체를 담은 배열 items 에만 있어요. 넣거나 지우면 배열을 고친 뒤 render() 로 목록을 새로 그려요. 체크할 때는 done 만 바꾸고 줄은 그대로 둬요. 새로 그리면 방금 누른 체크 상자가 없어져서 키보드로 쓰던 자리를 잃거든요. 지운 뒤에는 그 자리로 올라온 줄의 지우기 단추에 초점을 줘요. 글은 append() 에 문자열로 넣어서 <b> 같은 태그를 적어도 글자로만 보여요.',
    tips: ['Enter 를 keydown 으로 받으면 한글을 조합하다 누른 Enter 가 두 번 올 수 있어요. form 의 submit 으로 받아요.', '새로 고침하면 처음으로 돌아가요. 바뀔 때마다 불리는 count() 에서 localStorage 에 담고, 열 때 꺼내 items 에 넣으면 남아요.'],
    html: `<form class="add" id="add">
  <label for="text">챙길 것</label>
  <span id="left" role="status"></span>
  <input id="text" placeholder="예: 물병" autocomplete="off">
  <button>넣기</button>
</form>
<ul class="list" id="list"></ul>`,
    css: `.add {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 6px 8px;
  width: 280px;
}
.add label { font-weight: 700; }
.add span {
  color: #555b66;
  text-align: right;
}
.add input {
  min-width: 0;
  padding: 9px 12px;
  border: 1px solid #8a90a0;
  border-radius: 8px;
  font: inherit;
}
.add button {
  padding: 0 18px;
  border: 0;
  border-radius: 8px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
.list {
  width: 280px;
  margin: 6px 0;
  padding: 0;
  list-style: none;
}
.list li {
  display: flex;
  border-bottom: 1px solid #d5d9e0;
}
.list label {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 10px;
  min-height: 44px;
}
.list label:has(:checked) {
  color: #555b66;
  text-decoration: line-through;
}
.list button {
  width: 44px;
  border: 0;
  background: none;
  color: #555b66;
}`,
    code: `const form = document.querySelector('#add');
const input = document.querySelector('#text');
const list = document.querySelector('#list');
const left = document.querySelector('#left');
const items = [{ text: '우산', done: false }];

function makeRow(item) {
  const row = document.createElement('li');
  const label = document.createElement('label');
  const box = document.createElement('input');
  const remove = document.createElement('button');
  box.type = 'checkbox';
  box.checked = item.done;
  label.append(box, item.text);
  remove.textContent = '✕';
  remove.setAttribute('aria-label', \`\${item.text} 지우기\`);
  row.append(label, remove);

  box.addEventListener('change', () => {
    item.done = box.checked;
    count();
  });
  remove.addEventListener('click', () => {
    const at = items.indexOf(item);
    items.splice(at, 1);
    render();
    (list.querySelectorAll('button')[at] ?? input).focus();
  });
  return row;
}

function count() {
  const rest = items.filter((item) => !item.done).length;
  left.textContent = rest ? \`\${rest}개 남았어요\` : '다 챙겼어요';
}

function render() {
  list.replaceChildren(...items.map(makeRow));
  count();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (text) items.push({ text, done: false });
  form.reset();
  render();
});
render();`,
    act: "const i = document.querySelector('#text'); i.value = '충전기'; i.form.requestSubmit(); document.querySelector('#list input').click()",
    see: ['create-element', 'event-submit', 'array-splice', 'local-storage', 'make-undo', 'html:make-packing-list'],
    kw: '투두 리스트 투두리스트 todo list 할일 체크리스트 추가 삭제 완료 준비물 만들기',
  },
  {
    id: 'make-tabs', name: '탭', ko: '한 칸씩 바꿔 보기', cat: 'ui', lv: 2, kind: 'make',
    easy: '도시 이름을 누르면 그 도시의 날씨만 보이고 나머지는 숨어요. 왼쪽과 오른쪽 화살표 키로도 넘길 수 있어요.',
    pro: '고른 번호를 select() 에 넘기면 탭의 상태와 보일 칸을 한꺼번에 맞춰요. tabIndex 는 고른 탭만 0 이고 나머지는 -1 이에요. 그래서 Tab 키로는 탭 줄에 한 번만 들르고, 그 안에서는 화살표와 Home, End 키로 옮겨요. 끝에서 더 가면 처음으로 돌아와요. 고른 모습은 CSS 가 aria-selected 를 보고 꾸미니, 눈에 보이는 것과 낭독기가 읽는 것이 어긋나지 않아요.',
    tips: ['글은 HTML 에 모두 적어 두고 숨기는 일만 JS 에 맡겨요. 스크립트가 안 돌아도 내용은 다 읽을 수 있어요.', '나란히 견줘 봐야 하는 글은 탭으로 나누지 않아요. 넘기면 앞의 것이 안 보여요.', '칸을 열 때마다 자료를 받아 온다면 화살표로는 옮기기만 하고, Enter 를 눌렀을 때 열어요.'],
    html: `<div class="tabs">
  <div role="tablist" aria-label="도시별 날씨">
    <button role="tab" id="tab-1" aria-controls="seoul">서울</button>
    <button role="tab" id="tab-2" aria-controls="busan">부산</button>
    <button role="tab" id="tab-3" aria-controls="jeju">제주</button>
  </div>
  <div role="tabpanel" id="seoul" aria-labelledby="tab-1" tabindex="0">
    <b>3도</b> 맑음. 아침에는 장갑을 껴요.
  </div>
  <div role="tabpanel" id="busan" aria-labelledby="tab-2" tabindex="0">
    <b>11도</b> 흐림. 바닷바람이 세요.
  </div>
  <div role="tabpanel" id="jeju" aria-labelledby="tab-3" tabindex="0">
    <b>14도</b> 비. 우산을 챙겨요.
  </div>
</div>`,
    css: `.tabs {
  width: 280px;
  border: 1px solid #d5d9e0;
  border-radius: 12px;
}
[role="tablist"] {
  display: flex;
  border-bottom: 1px solid #d5d9e0;
}
[role="tab"] {
  flex: 1;
  padding: 10px 0;
  border: 0;
  border-bottom: 3px solid transparent;
  background: none;
  color: #555b66;
  font: inherit;
  font-weight: 700;
}
[role="tab"][aria-selected="true"] {
  border-bottom-color: #3451c6;
  color: #3451c6;
}
[role="tabpanel"] { padding: 12px 20px 18px; }
[role="tabpanel"] b {
  display: block;
  font-size: 30px;
}`,
    code: `const tabs = [...document.querySelectorAll('[role="tab"]')];

function select(now) {
  tabs.forEach((tab, i) => {
    const panel = document.getElementById(tab.getAttribute('aria-controls'));
    tab.setAttribute('aria-selected', i === now);
    tab.tabIndex = i === now ? 0 : -1;
    panel.hidden = i !== now;
  });
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => select(i));
  tab.addEventListener('keydown', (event) => {
    const to = {
      ArrowLeft: i - 1,
      ArrowRight: i + 1,
      Home: 0,
      End: -1,
    }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    const next = tabs.at(to % tabs.length);
    next.focus();
    next.click();
  });
});
select(0);`,
    act: "document.querySelector('#tab-3').click()",
    see: ['html:make-tabs', 'css:make-tab-bar', 'html:aria-selected', 'html:aria-controls', 'key-names', 'element-hidden', 'make-accordion', 'html:role-tablist'],
    kw: '탭 메뉴 탭메뉴 tab tabs 탭 전환 화살표 키 키보드 tablist 내용 바꾸기',
  },
  {
    id: 'make-accordion', name: '여닫는 글', ko: '하나만 펼치는 질문', cat: 'ui', lv: 2, kind: 'make',
    easy: '질문을 누르면 답이 스르르 펼쳐지고, 먼저 펼쳐 둔 답은 접혀요. 자주 묻는 질문처럼 글이 길 때 줄여서 보여 줘요.',
    pro: '펼친 줄의 번호를 opened 하나에 담아서 둘이 같이 펼쳐질 일이 없어요. 하나만 펼치면 되는 것이라면 details 여럿에 같은 name 을 주면 JS 없이 돼요. 이렇게 직접 만드는 까닭은 움직임이에요. 높이를 auto 까지 부드럽게 여는 CSS 는 아직 크롬과 엣지에서만 돼서, 그리드의 줄을 0fr 에서 1fr 로 바꿔요. 접힌 답에는 inert 를 달아 Tab 키와 낭독기가 지나치게 해요.',
    tips: ['질문은 h3 로 두고 그 안에 button 을 넣어요. 낭독기에서 제목만 훑어도 질문이 모두 잡혀요.', '여러 답을 같이 펼쳐 견줘야 하면 opened 를 번호 하나 대신 Set 으로 바꿔요.', '안쪽 여백은 p 에 줘요. 0fr 로 줄이는 상자에 바로 주면 접어도 여백만큼 남아요.'],
    html: `<div class="faq">
  <h3>
    <button aria-controls="rain">비가 오면 어떻게 하나요?</button>
  </h3>
  <div class="answer" id="rain">
    <div><p>박물관과 찻집으로 바꿔요. 표는 그대로 쓸 수 있어요.</p></div>
  </div>
  <h3>
    <button aria-controls="pack">무엇을 챙기면 좋나요?</button>
  </h3>
  <div class="answer" id="pack">
    <div><p>바람이 세니 우산보다 비옷이 나아요.</p></div>
  </div>
  <h3>
    <button aria-controls="cost">경비는 얼마나 드나요?</button>
  </h3>
  <div class="answer" id="cost">
    <div><p>이틀에 한 사람 120000원쯤 들어요.</p></div>
  </div>
</div>`,
    css: `.faq {
  width: 290px;
  border-top: 1px solid #d5d9e0;
}
.faq h3 { margin: 0; }
.faq button {
  display: flex;
  justify-content: space-between;
  width: 100%;
  padding: 12px 4px;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  font-weight: 700;
  text-align: left;
}
.faq button::after {
  content: '+' / '';
  color: #3451c6;
  font-size: 20px;
  line-height: 24px;
}
.faq button[aria-expanded="true"] { color: #3451c6; }
.faq button[aria-expanded="true"]::after { content: '−' / ''; }
.answer {
  display: grid;
  grid-template-rows: 1fr;
  border-bottom: 1px solid #d5d9e0;
  transition: grid-template-rows 0.25s;
}
.answer[inert] { grid-template-rows: 0fr; }
.answer > div { overflow: hidden; }
.answer p {
  margin: 0;
  padding: 0 4px 14px;
}
@media (prefers-reduced-motion: reduce) {
  .answer { transition: none; }
}`,
    code: `const heads = [...document.querySelectorAll('.faq button')];
// 펼친 줄의 번호. 모두 접었으면 -1
let opened = 0;

function render() {
  heads.forEach((head, i) => {
    const answer = document.getElementById(head.getAttribute('aria-controls'));
    head.setAttribute('aria-expanded', i === opened);
    answer.inert = i !== opened;
  });
}

heads.forEach((head, i) => {
  head.addEventListener('click', () => {
    opened = opened === i ? -1 : i;
    render();
  });
});
render();`,
    act: "document.querySelectorAll('.faq button')[1].click(); document.querySelector('.faq h3:last-of-type').remove(); document.querySelector('.faq').lastElementChild.remove()",
    see: ['html:make-accordion', 'css:make-accordion', 'html:attr-details-name', 'html:aria-expanded', 'html:attr-inert', 'css:interpolate-size'],
    kw: '아코디언 accordion 접기 펼치기 faq 자주 묻는 질문 토글 부드럽게 열기 높이 애니메이션',
  },
  {
    id: 'make-modal', name: '떠 있는 창', ko: '고치고 닫는 작은 창', cat: 'ui', lv: 2, kind: 'make', w: 420,
    easy: '단추를 누르면 작은 창이 떠서 여행 이름을 고쳐요. 뒤쪽은 어두워지고, 창을 닫을 때까지 누를 수 없어요.',
    pro: 'dialog 를 showModal() 로 열면 초점을 창 안에 두는 일, Esc 로 닫기, 닫은 뒤 초점을 돌려주는 일을 브라우저가 맡아요. form 이 method="dialog" 라서 보내면 창이 닫히고, 누른 단추의 value 가 returnValue 에 남아요. 어떻게 닫았든 close 이벤트 한 곳에서 save 인지만 보면 돼요. 뒤를 덮은 막은 dialog 에 딸린 것이라, 그곳을 누르면 event.target 이 dialog 예요.',
    tips: ['칸의 글을 긁다가 창 밖에서 손을 떼면 크롬과 사파리는 그것도 바깥을 누른 것으로 쳐요. 그래서 누르기 시작한 곳(pressed)도 같이 봐요.', '칸에서 Enter 를 누르면 폼의 첫 번째 보내기 단추가 눌려요. 그래서 그만두기에는 type="button" 을 적어요.', '창이 떠 있어도 뒤쪽은 휠로 굴러가요. :root:has(dialog[open]) { overflow: hidden; } 을 더하면 멈춰요.'],
    html: `<h1 id="title"></h1>
<p>첫날은 바닷가를 걷고, 둘째 날은 산에 올라요.</p>
<button id="open">이름 바꾸기</button>

<dialog id="dialog" aria-labelledby="ask">
  <form method="dialog">
    <h2 id="ask">여행 이름 바꾸기</h2>
    <input id="name" aria-labelledby="ask" autocomplete="off" required>
    <div class="acts">
      <button type="button" id="cancel">그만두기</button>
      <button value="save">바꾸기</button>
    </div>
  </form>
</dialog>`,
    css: `dialog {
  width: 260px;
  padding: 0;
  border: 0;
  border-radius: 14px;
}
dialog::backdrop { background: rgb(22 32 94 / 0.45); }
form { padding: 20px; }
h2 {
  margin: 0 0 12px;
  font-size: 18px;
}
input {
  box-sizing: border-box;
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #8a90a0;
  border-radius: 8px;
  font: inherit;
}
.acts {
  display: flex;
  justify-content: end;
  gap: 8px;
  margin-top: 14px;
}
button {
  padding: 10px 16px;
  border: 0;
  border-radius: 8px;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
  font-weight: 700;
}
button[value="save"] {
  background: #3451c6;
  color: #fff;
}`,
    code: `const title = document.querySelector('#title');
const dialog = document.querySelector('#dialog');
const input = document.querySelector('#name');
let trip = '제주 여행';
let pressed;

function render() {
  title.textContent = trip;
}

document.querySelector('#open').addEventListener('click', () => {
  input.value = trip;
  dialog.returnValue = '';
  dialog.showModal();
  input.select();
});
document.querySelector('#cancel').addEventListener('click', () => {
  dialog.close();
});

// 창 바깥에서 눌러 바깥에서 뗐을 때만 닫아요
dialog.addEventListener('pointerdown', (event) => {
  pressed = event.target;
});
dialog.addEventListener('click', (event) => {
  if (event.target === dialog && pressed === dialog) dialog.close();
});

dialog.addEventListener('close', () => {
  if (dialog.returnValue !== 'save') return;
  trip = input.value.trim() || trip;
  render();
});
render();`,
    act: "document.querySelector('#open').click(); document.querySelector('#dialog').style.cssText = 'inset: 0; box-shadow: 0 0 0 999px rgb(22 32 94 / 0.45)'",
    see: ['dialog-show-modal', 'event-dialog-close', 'html:make-modal', 'css:make-modal', 'html:attr-closedby', 'make-toast', 'make-command'],
    kw: '모달 모달창 팝업 팝업창 다이얼로그 modal popup 대화 상자 바깥 눌러 닫기 esc',
  },
  {
    id: 'make-toast', name: '잠깐 뜨는 알림', ko: '2초 뒤 사라지는 글', cat: 'ui', lv: 2, kind: 'make', w: 400,
    easy: '저장하기를 누르면 아래쪽에 짧은 글이 떴다가 2초 뒤에 사라져요. 하던 일을 막지 않고 잘됐는지만 알려 줄 때 써요.',
    pro: '알림마다 p 를 하나 만들어 쌓고, setTimeout 으로 2초를 기다렸다가 지워요. 마우스를 올리면 clearTimeout 으로 시계를 멈추고, 벗어나면 다시 2초를 세요. 쌓는 상자 tray 는 비어 있어도 처음부터 HTML 에 둬요. aria-live 를 단 상자가 먼저 있어야 나중에 들어온 글을 낭독기가 읽어요. 나타날 때는 @starting-style, 사라질 때는 animate() 로 옅게 이어 줘요.',
    tips: ['되돌리기 같은 단추를 같이 넣으려면 2초는 짧아요. 더 오래 두거나 직접 닫게 해요.', '틀린 곳을 알리는 글은 이렇게 띄우지 않아요. 읽다가 사라지니 고칠 칸 바로 옆에 적어요.', 'dialog 가 떠 있으면 알림이 그 뒤로 가려져요. popover="manual" 로 띄우면 맨 위 층에 올라가요.'],
    html: `<h1>제주 여행</h1>
<button data-toast="여행을 저장했어요.">저장하기</button>
<button data-toast="나래님에게 보냈어요.">보내기</button>
<p>첫날은 바닷가를 걷고 귤밭에 들러요.</p>
<p>둘째 날은 산에 오르고 시장에 가요.</p>
<p>셋째 날은 아침 배로 돌아와요.</p>
<div class="tray" id="tray" aria-live="polite"></div>`,
    css: `button {
  padding: 10px 18px;
  border: 0;
  border-radius: 8px;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
  font-weight: 700;
}
.tray {
  position: fixed;
  inset: auto 0 16px;
  display: grid;
  justify-items: center;
  gap: 8px;
  pointer-events: none;
}
.tray p {
  margin: 0;
  padding: 10px 18px;
  border-radius: 999px;
  background: #16205e;
  color: #fff;
  pointer-events: auto;
  transition: opacity 0.2s, translate 0.2s;
}
@starting-style {
  .tray p {
    opacity: 0;
    translate: 0 12px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .tray p { transition: none; }
}`,
    code: `const tray = document.querySelector('#tray');

function toast(text) {
  const note = document.createElement('p');
  note.textContent = text;
  tray.append(note);

  let timer;
  const leave = async () => {
    await note.animate({ opacity: 0 }, 200).finished;
    note.remove();
  };
  const wait = () => {
    timer = setTimeout(leave, 2000);
  };
  note.addEventListener('pointerenter', () => clearTimeout(timer));
  note.addEventListener('pointerleave', wait);
  wait();
}

document.querySelectorAll('[data-toast]').forEach((button) => {
  button.addEventListener('click', () => toast(button.dataset.toast));
});`,
    act: "document.querySelector('[data-toast]').click()",
    see: ['set-timeout', 'clear-timeout', 'element-animate', 'html:aria-live', 'css:make-toast', 'popover-api', 'make-undo'],
    kw: '토스트 toast 스낵바 snackbar 알림 메시지 저장했어요 잠깐 뜨는 글 자동으로 사라지기 토스트알림 토스트메시지',
  },
  {
    id: 'make-dropdown', name: '내려오는 메뉴', ko: '바깥을 누르면 닫기', cat: 'ui', lv: 3, kind: 'make',
    easy: '점 세 개를 누르면 할 일 목록이 내려와요. 바깥을 누르거나 Esc 를 누르면 닫히고, 위아래 화살표로 골라요.',
    pro: '바깥을 눌렀는지는 document 에서 pointerdown 을 받아 box.contains(event.target) 로 알아요. 열리면 첫 줄에 초점을 주고, 고르거나 Esc 로 닫으면 단추로 돌려줘요. 줄마다 tabindex="-1" 을 달아 화살표로만 옮겨 다니고, Tab 을 누르면 메뉴를 닫고 다음 것으로 넘어가요. 여닫기만 필요하면 popover 속성이 바깥 누르기와 Esc 를 맡아 줘요. 그때도 화살표 키는 직접 만들어야 해요.',
    tips: ['단추와 메뉴를 한 상자에 넣고 그 바깥만 봐요. 단추가 상자 밖에 있으면, 닫으려고 눌러도 닫혔다가 다시 열려요.', 'role="menu" 는 화살표 키로 옮긴다는 약속이에요. 링크를 늘어놓은 메뉴라면 nav 와 목록으로 충분해요.', '지도 같은 iframe 안을 누르면 pointerdown 이 이 문서로 오지 않아요. window 의 blur 에서도 닫아요.'],
    html: `<article class="trip">
  <header>
    <h2>제주 여행</h2>
    <div class="more" id="more">
      <button id="open" aria-haspopup="menu" aria-expanded="false"
        aria-controls="menu" aria-label="제주 여행 메뉴">⋯</button>
      <div id="menu" role="menu" aria-label="제주 여행 메뉴" hidden>
        <button role="menuitem" tabindex="-1">이름 바꾸기</button>
        <button role="menuitem" tabindex="-1">같이 보기</button>
        <button role="menuitem" tabindex="-1">지우기</button>
      </div>
    </div>
  </header>
  <img src="mountain.svg" alt="산 위로 뜬 해">
  <p id="out" role="status">할 일을 골라요.</p>
</article>`,
    css: `.trip { width: 280px; }
.trip header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.trip h2 {
  margin: 0;
  font-size: 20px;
}
.trip img {
  display: block;
  width: 100%;
  height: 120px;
  border-radius: 12px;
  object-fit: cover;
}
.trip p { margin: 6px 0 0; }
.more { position: relative; }
.more > button {
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: none;
  color: inherit;
  font-size: 24px;
}
.more > button[aria-expanded="true"] { background: #dbe1ff; }
[role="menu"] {
  position: absolute;
  top: 100%;
  right: 0;
  z-index: 1;
  width: 160px;
  padding: 6px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 6px 24px rgb(22 32 94 / 0.3);
}
[role="menuitem"] {
  width: 100%;
  padding: 9px 12px;
  border: 0;
  border-radius: 8px;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
}
[role="menuitem"]:is(:hover, :focus-visible) { background: #dbe1ff; }`,
    code: `const box = document.querySelector('#more');
const button = document.querySelector('#open');
const menu = document.querySelector('#menu');
const items = [...menu.children];

function show(open) {
  menu.hidden = !open;
  button.setAttribute('aria-expanded', open);
}

button.addEventListener('click', () => {
  show(menu.hidden);
  if (!menu.hidden) items[0].focus();
});
items.forEach((item) => {
  item.addEventListener('click', () => {
    document.querySelector('#out').textContent = \`고른 일: \${item.textContent}\`;
    show(false);
    button.focus();
  });
});

box.addEventListener('keydown', (event) => {
  const now = items.indexOf(document.activeElement);
  const to = {
    ArrowDown: now + 1,
    ArrowUp: Math.max(now, 0) - 1,
  }[event.key];
  if (to !== undefined) {
    event.preventDefault();
    show(true);
    items.at(to % items.length).focus();
  }
  if (event.key === 'Tab') show(false);
  if (event.key === 'Escape') {
    show(false);
    button.focus();
  }
});

document.addEventListener('pointerdown', (event) => {
  if (!box.contains(event.target)) show(false);
});`,
    act: "document.querySelector('#open').click()",
    see: ['contains', 'event-pointer', 'html:make-dropdown', 'css:make-dropdown', 'html:aria-haspopup', 'popover-api', 'key-names', 'html:role-menu'],
    kw: '드롭다운 dropdown 펼침 메뉴 더보기 메뉴 점 세개 바깥 클릭 감지 외부 클릭 닫기',
  },
  {
    id: 'make-carousel', name: '넘기는 사진', ko: '앞 · 뒤 단추와 점', cat: 'ui', lv: 2, kind: 'make',
    easy: '양옆 단추나 아래의 점을 누르면 사진이 한 장씩 넘어가요. 휴대폰에서는 손가락으로 밀어도 돼요.',
    pro: '넘기는 일은 CSS 의 스크롤 스냅이 맡고, JS 는 몇 번째로 갈지만 정해요. 그래서 손가락으로 미는 것은 저절로 되고, 줄에 tabindex="0" 을 달아 화살표 키로도 넘어가요. go() 는 사진 수로 나눈 나머지를 써서, 마지막에서 다음을 누르면 처음으로 돌아가요. 손으로 밀었을 때는 멈춘 뒤에 오는 scrollend 에서, 굴린 거리를 상자 너비로 나눠 번호를 다시 맞춰요. 점은 사진 수만큼 JS 가 만들어서 HTML 에는 사진만 더하면 돼요.',
    tips: ['점을 scroll 이벤트에서 맞추면, 단추로 넘기는 동안 지나가는 점마다 깜빡여요. 멈춘 뒤에 한 번만 맞춰요.', '저절로 넘어가게 만들면 읽다가 놓쳐요. 꼭 필요하면 멈추는 단추를 같이 둬요.', 'scrollend 는 사파리 26.2 부터 와요. 그 앞 판에서는 손으로 밀어도 now 가 그대로예요. 점도 안 바뀌고, 단추를 누르면 밀기 전 사진부터 세어 넘어가요.'],
    html: `<section class="photos" aria-label="여행 사진">
  <ul id="track" tabindex="0">
    <li><img src="mountain.svg" alt="산 위로 뜬 해"></li>
    <li><img src="weather.svg" alt="해를 가린 구름"></li>
    <li><img src="night.svg" alt="달이 뜬 밤하늘"></li>
  </ul>
  <button id="prev" aria-label="앞 사진">‹</button>
  <button id="next" aria-label="다음 사진">›</button>
  <div id="dots"></div>
</section>`,
    css: `.photos {
  position: relative;
  width: 280px;
}
#track {
  display: flex;
  margin: 0;
  padding: 0;
  border-radius: 14px;
  overflow-x: auto;
  list-style: none;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}
#track li {
  flex: 0 0 100%;
  scroll-snap-align: center;
}
#track img {
  display: block;
  width: 100%;
  height: 170px;
  object-fit: cover;
  object-position: 50% 20%;
}
#prev, #next {
  position: absolute;
  top: 65px;
  left: 8px;
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 50%;
  background: #fff;
  color: #16205e;
  font-size: 24px;
  line-height: 1;
}
#next {
  right: 8px;
  left: auto;
}
#dots { text-align: center; }
#dots button {
  width: 40px;
  height: 40px;
  border: 0;
  background: radial-gradient(#9aa5e8 5px, transparent 6px);
}
#dots [aria-current="true"] {
  background: radial-gradient(#3451c6 7px, transparent 8px);
}
@media (prefers-reduced-motion: no-preference) {
  #track { scroll-behavior: smooth; }
}`,
    code: `const track = document.querySelector('#track');
const dots = document.querySelector('#dots');
const count = track.children.length;
let now = 0;

function render() {
  [...dots.children].forEach((dot, i) => {
    dot.setAttribute('aria-current', i === now);
  });
}

function go(index) {
  now = (index + count) % count;
  track.scrollTo({ left: track.clientWidth * now });
  render();
}

for (let i = 0; i < count; i++) {
  const dot = document.createElement('button');
  dot.setAttribute('aria-label', \`\${i + 1}번째 사진\`);
  dot.addEventListener('click', () => go(i));
  dots.append(dot);
}
document.querySelector('#prev').addEventListener('click', () => go(now - 1));
document.querySelector('#next').addEventListener('click', () => go(now + 1));

// 손가락으로 밀어서 넘겼을 때도 점을 맞춰요
track.addEventListener('scrollend', () => {
  now = Math.round(track.scrollLeft / track.clientWidth);
  render();
});
render();`,
    act: "document.querySelector('#next').click(); await new Promise((r) => setTimeout(r, 900)); const t = document.querySelector('#track'), c = t.cloneNode(true); c.firstElementChild.remove(); t.replaceWith(c)",
    see: ['event-scrollend', 'scroll-to', 'css:scroll-snap-type', 'css:scroll-behavior', 'html:aria-current', 'css:make-scroll-row'],
    kw: '캐러셀 carousel 슬라이드 슬라이더 slider 배너 사진 넘기기 이미지 슬라이드 스와이프 다음버튼누르면사진바뀌게 이미지슬라이더 사진넘기기',
  },
  {
    id: 'make-char-counter', name: '글자 수 세기', ko: '남은 글자와 고리', cat: 'ui', lv: 2, kind: 'make',
    easy: '글을 적는 동안 몇 자를 더 쓸 수 있는지 보여 줘요. 열 자가 안 남으면 색이 바뀌고, 넘으면 올리기를 누를 수 없어요.',
    pro: '글자는 length 대신 Intl.Segmenter 로 세요. length 로는 이모지 하나가 2 를 넘기도 하지만, 이것은 눈에 보이는 대로 하나로 세요. input 은 한글을 조합하는 동안에도 와서 숫자가 바로 바뀌어요. 고리는 conic-gradient 로 그리고, JS 는 --used 에 0 부터 1 사이의 수만 넣어요. 남은 글자는 aria-describedby 로 칸에 이어 둬서, 칸에 들어설 때 낭독기가 읽어 줘요.',
    tips: ['maxlength 로 막으면 붙여 넣은 긴 글의 뒤가 말없이 잘려요. 넘치게 두고 얼마나 넘었는지 알려 줘요.', '뒤로 가기로 돌아오면 적던 글이 되살아나 있어요. 크롬은 load 뒤에 되살리니 pageshow 에서 한 번 더 세요.', '서버도 같은 법으로 세는지 봐요. 이모지나 줄바꿈을 다르게 세면 여기서는 되고 거기서 막혀요.'],
    html: `<form class="write">
  <label for="note">한 줄 여행기</label>
  <textarea id="note" name="note" rows="3" aria-describedby="left"></textarea>
  <div class="foot" id="foot">
    <i class="ring"></i>
    <span id="left"></span>
    <button id="send">올리기</button>
  </div>
</form>`,
    css: `.write {
  display: grid;
  gap: 6px;
  width: 280px;
}
.write label { font-weight: 700; }
.write textarea {
  padding: 10px 12px;
  border: 1px solid #8a90a0;
  border-radius: 10px;
  font: inherit;
  resize: vertical;
}
.foot {
  --color: #3451c6;
  display: flex;
  align-items: center;
  gap: 8px;
  color: #555b66;
}
.foot[data-state="near"] {
  --color: #b3400a;
  color: #b3400a;
}
.foot[data-state="over"] {
  --color: #c4223a;
  color: #c4223a;
  font-weight: 700;
}
.ring {
  width: 28px;
  aspect-ratio: 1;
  border-radius: 50%;
  background:
    radial-gradient(#fff 52%, transparent 54%),
    conic-gradient(var(--color) calc(var(--used) * 1turn), #dbe1ff 0);
}
.foot button {
  margin-left: auto;
  padding: 10px 18px;
  border: 0;
  border-radius: 8px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
.foot button:disabled {
  background: #d5d9e0;
  color: #555b66;
}`,
    code: `const note = document.querySelector('#note');
const foot = document.querySelector('#foot');
const left = document.querySelector('#left');
const send = document.querySelector('#send');
const letters = new Intl.Segmenter('ko');
const max = 40;

function count() {
  const used = [...letters.segment(note.value.trim())].length;
  const rest = max - used;
  left.textContent = rest < 0 ? \`\${-rest}자 넘었어요\` : \`\${rest}자 남았어요\`;
  foot.dataset.state = rest < 0 ? 'over' : rest < 10 ? 'near' : 'ok';
  foot.style.setProperty('--used', Math.min(used / max, 1));
  send.disabled = used === 0 || rest < 0;
}

note.addEventListener('input', count);
addEventListener('pageshow', count);
count();`,
    act: "const n = document.querySelector('#note'); n.value = '비가 그친 뒤의 귤밭은 냄새부터 달랐어요. 내일 또 와야지.'; n.dispatchEvent(new Event('input'))",
    see: ['intl-segmenter', 'string-length', 'event-input', 'event-pageshow', 'html:attr-maxlength', 'css:fn-conic-gradient', 'html:textarea'],
    kw: '글자수 글자 수 제한 남은 글자 카운터 트윗 입력 제한 이모지 글자수 textarea count',
  },
  {
    id: 'make-password-toggle', name: '비밀번호 보기', ko: '가리고 보이는 단추', cat: 'ui', lv: 2, kind: 'make',
    easy: '보기를 누르면 점으로 가려진 비밀번호가 글자로 보여요. 작은 자판에서 잘못 친 글자를 찾을 때 좋아요.',
    pro: '하는 일은 input 의 type 을 password 와 text 로 바꾸는 것이 전부예요. 적은 값은 그대로 남아요. text 가 되면 보통 글 칸이라 맞춤법 검사와 첫 글자 대문자가 끼어들 수 있어서 spellcheck 와 autocapitalize 를 미리 꺼 둬요. 보낼 때는 다시 가려요. 글자로 둔 채 보내면 브라우저가 보통 글로 보고 자동 완성 목록에 담아 둘 수 있어요.',
    tips: ['단추에 type="button" 을 빼먹으면 누를 때마다 폼이 보내져요.', '눈으로 볼 수 있으니 비밀번호를 한 번 더 적게 하는 칸은 없어도 돼요.', '엣지는 이 칸에 눈 모양 단추를 스스로 그려요. 겹치면 ::-ms-reveal 을 display: none 으로 감춰요.'],
    html: `<form class="login" action="#" method="post">
  <label for="password">비밀번호</label>
  <div class="field">
    <input type="password" id="password" name="password"
      autocomplete="current-password"
      autocapitalize="none" spellcheck="false">
    <button type="button" id="show"></button>
  </div>
  <button class="go">들어가기</button>
</form>`,
    css: `.login {
  display: grid;
  gap: 8px;
  width: 280px;
}
.login label { font-weight: 700; }
.field {
  display: flex;
  border: 1px solid #8a90a0;
  border-radius: 8px;
}
.field:focus-within {
  outline: 3px solid #3451c6;
  outline-offset: 1px;
}
.field input {
  flex: 1;
  min-width: 0;
  padding: 10px 12px;
  border: 0;
  border-radius: 8px;
  outline: 0;
  font: inherit;
}
.field button {
  min-width: 68px;
  border: 0;
  border-radius: 0 7px 7px 0;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
  font-weight: 700;
}
.go {
  padding: 11px;
  border: 0;
  border-radius: 8px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const input = document.querySelector('#password');
const button = document.querySelector('#show');
let shown = false;

function render() {
  const word = shown ? '숨기기' : '보기';
  input.type = shown ? 'text' : 'password';
  button.textContent = word;
  button.setAttribute('aria-label', \`비밀번호 \${word}\`);
}

button.addEventListener('click', () => {
  shown = !shown;
  render();
});
input.form.addEventListener('submit', () => {
  shown = false;
  render();
});
render();`,
    act: "document.querySelector('.go').remove(); document.querySelector('#password').value = 'jeju-tangerine-7'; const f = document.querySelector('.field'); f.before(f.cloneNode(true)); document.querySelector('.field:last-of-type button').click()",
    see: ['html:input-password', 'html:auto-current-password', 'html:make-login', 'html:attr-spellcheck', 'make-password-strength', 'event-submit'],
    kw: '비밀번호 보이기 숨기기 표시 토글 눈 아이콘 show password 암호 보기 마스킹 해제 비밀번호보이게하기',
  },
  {
    id: 'make-password-strength', name: '비밀번호 세기', ko: '네 칸 막대로 알리기', cat: 'ui', lv: 2, kind: 'make',
    easy: '비밀번호를 적는 동안 얼마나 튼튼한지 막대 네 칸으로 보여 줘요. 길게 적을수록 칸이 더 차요.',
    pro: '길이에 가장 큰 점수를 줘요. 한 글자가 늘 때마다 맞혀 봐야 할 가짓수가 몇십 배로 늘거든요. 이어지는 숫자나 자판 차례, 흔한 낱말이 들어 있으면 아무리 길어도 한 칸이에요. 색만으로 알리지 않고 글도 같이 적어요. levelOf() 는 글을 받아 숫자만 돌려줘서 규칙을 바꾸기 쉬워요. 이 막대는 길잡이일 뿐이라, 이미 새어 나간 비밀번호인지는 서버에서 따로 봐요.',
    tips: ['대문자, 숫자, 기호를 모두 넣으라고 시키면 Jeju-2026 같은 뻔한 꼴이 늘어요. 길게 적게 하는 편이 나아요.', '붙여넣기를 막지 않아요. 비밀번호 관리자가 만든 긴 값이 가장 튼튼해요.', '적는 도중의 비밀번호를 서버로 보내지 않아요. 세기를 재는 일은 브라우저 안에서 끝내요.'],
    html: `<div class="new">
  <label for="password">새 비밀번호</label>
  <input type="password" id="password"
    autocomplete="new-password" aria-describedby="say">
  <div class="bar" id="bar">
    <i></i><i></i><i></i><i></i>
  </div>
  <p id="say" role="status"></p>
</div>`,
    css: `.new {
  display: grid;
  gap: 8px;
  width: 280px;
}
.new label { font-weight: 700; }
.new input {
  padding: 10px 12px;
  border: 1px solid #8a90a0;
  border-radius: 8px;
  font: inherit;
}
.new p { margin: 0; }
.bar {
  display: flex;
  gap: 6px;
}
.bar i {
  flex: 1;
  height: 10px;
  border-radius: 5px;
  background: #d5d9e0;
}
.bar[data-level="1"] i:nth-child(-n + 1) { background: #c4223a; }
.bar[data-level="2"] i:nth-child(-n + 2) { background: #e08a1e; }
.bar[data-level="3"] i:nth-child(-n + 3) { background: #3451c6; }
.bar[data-level="4"] i { background: #4f7a5a; }`,
    code: `const input = document.querySelector('#password');
const bar = document.querySelector('#bar');
const say = document.querySelector('#say');
const common = /(.)\\1\\1|1234|4321|abcd|qwer|asdf|1q2w|password/i;
const words = [
  '여덟 글자 이상 적어 주세요.',
  '약해요. 금방 맞힐 수 있어요.',
  '아쉬워요. 조금 더 길게 적어요.',
  '괜찮아요.',
  '튼튼해요.',
];

function levelOf(text) {
  if (text === '') return 0;
  if (text.length < 8 || common.test(text)) return 1;
  const more = [
    text.length >= 12,
    text.length >= 16,
    /\\d/.test(text) && /\\D/.test(text),
  ];
  return 1 + more.filter(Boolean).length;
}

function render() {
  const level = levelOf(input.value);
  bar.dataset.level = level;
  say.textContent = words[level];
}

input.addEventListener('input', render);
render();`,
    act: "const i = document.querySelector('#password'); i.value = 'jeju-sea-2026'; i.dispatchEvent(new Event('input'))",
    see: ['html:input-password', 'html:auto-new-password', 'make-password-toggle', 'make-validate', 'regex-test', 'css:pick-first-three', 'html:meter'],
    kw: '비밀번호 강도 안전도 세기 표시 password strength 막대 게이지 안전한 비밀번호 검사',
  },
  {
    id: 'make-validate', name: '적을 때 확인하기', ko: '이메일 모양 보기', cat: 'ui', lv: 2, kind: 'make',
    easy: '칸을 떠나면 잘 적었는지 바로 알려 줘요. 틀렸다고 나온 칸은 고치는 동안 한 글자마다 다시 봐서, 맞는 순간 빨간 글이 사라져요.',
    pro: '맞는 모양은 HTML 의 required, type, pattern 에 적고, JS 는 validity 에서 어긋난 것을 찾아 글로 바꿔요. 처음 적는 동안에는 잠자코 있다가 칸을 떠날 때 오는 change 에서 보고, 한 번 본 칸만 input 마다 다시 봐요. noValidate 를 HTML 이 아니라 JS 에서 켜서, 스크립트가 안 돌면 브라우저의 말풍선이 대신 알려 줘요. 보낼 때는 모든 칸을 보고 처음 틀린 칸으로 초점을 옮겨요. 이 검사는 누구나 끌 수 있으니 서버에서도 다시 봐요.',
    tips: ['type="email" 은 @ 뒤에 점이 하나도 없어도 맞다고 봐요. 그래서 pattern 으로 점까지 봐요.', '이메일을 긴 정규식으로 깐깐하게 가리면 멀쩡한 주소까지 막혀요. 진짜 쓰는 주소인지는 확인 메일로만 알 수 있어요.', 'change 대신 blur 에서 보면 빈칸을 지나가기만 해도 빨개져요.'],
    html: `<form class="join" id="form">
  <label for="name">이름</label>
  <input id="name" name="name" autocomplete="name"
    aria-describedby="name-say" required>
  <p id="name-say" aria-live="polite"></p>
  <label for="email">이메일</label>
  <input type="email" id="email" name="email" autocomplete="email"
    aria-describedby="email-say" pattern=".+@.+\\..+" required>
  <p id="email-say" aria-live="polite"></p>
  <button>보내기</button>
</form>`,
    css: `.join {
  display: grid;
  width: 280px;
}
.join label { font-weight: 700; }
.join input {
  margin: 4px 0;
  padding: 9px 12px;
  border: 2px solid #8a90a0;
  border-radius: 8px;
  font: inherit;
}
.join input[aria-invalid="false"] { border-color: #4f7a5a; }
.join input[aria-invalid="true"] { border-color: #c4223a; }
.join p {
  min-height: 1lh;
  margin: 0 0 8px;
  color: #4f7a5a;
}
.join input[aria-invalid="true"] + p { color: #c4223a; }
.join button {
  padding: 11px;
  border: 0;
  border-radius: 8px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const form = document.querySelector('#form');
const fields = [...form.querySelectorAll('input')];
const words = {
  valueMissing: '꼭 적어야 해요.',
  typeMismatch: '이름@주소 꼴로 적어 주세요.',
  patternMismatch: '.com 같은 주소 끝이 빠졌어요.',
};
form.noValidate = true;

function check(field) {
  const say = document.getElementById(field.getAttribute('aria-describedby'));
  const wrong = Object.keys(words).find((key) => field.validity[key]);
  field.setAttribute('aria-invalid', !field.validity.valid);
  say.textContent = words[wrong] ?? '좋아요.';
}

fields.forEach((field) => {
  field.addEventListener('change', () => check(field));
  field.addEventListener('input', () => {
    if (field.hasAttribute('aria-invalid')) check(field);
  });
});

form.addEventListener('submit', (event) => {
  fields.forEach(check);
  const wrong = form.querySelector(':invalid');
  if (!wrong) return;
  event.preventDefault();
  wrong.focus();
});`,
    act: "const set = (id, text) => { const i = document.querySelector(id); i.value = text; i.dispatchEvent(new Event('change')) }; set('#name', '하늘'); set('#email', 'haneul@example'); document.querySelectorAll('.join :is(label, button)').forEach((x) => x.remove())",
    see: ['constraint-validation', 'event-input', 'html:attr-pattern', 'html:aria-invalid', 'html:input-email', 'html:idea-form-errors', 'css:user-invalid', 'make-password-strength'],
    kw: '유효성 검사 폼 검증 validation 이메일 형식 실시간 오류 메시지 입력 확인 빨간 글',
  },
  {
    id: 'make-live-search', name: '적으면 바로 찾기', ko: '초성으로도 찾는 목록', cat: 'ui', lv: 3, kind: 'make',
    easy: '한 글자 적을 때마다 목록이 바로 줄어들어요. 제주를 찾을 때 제 까지만 적어도 되고, ㅈㅈ 처럼 초성만 적어도 돼요.',
    pro: '한글은 조합하는 중에도 input 이 와요. 제주를 치면 젲 을 거쳐 가는데, 글자째로 견주면 그때마다 결과가 사라졌다 나타나요. 그래서 spell() 이 제주를 ㅈㅔㅈㅜ 로 풀어 견줘요. 한글 글자의 번호는 가 부터 초성, 중성, 종성 차례로 이어져서, 588 과 28 로 나누면 자모의 번호가 나와요. 자음만 적었으면 목록도 초성만 남겨서 견줘요. 찾은 수는 role="status" 에 적어 낭독기도 알게 해요.',
    tips: ['조합이 끝나는 compositionend 를 기다리면 치고 있는 마지막 글자가 결과에 안 들어와요. input 에서 바로 찾아요.', 'ㄱㅅ 을 이어 치면 ㄳ 한 글자로 묶는 자판이 있어요. PAIRS 로 풀어 두면 그때도 찾아요.', '서버에 물어서 찾는다면 글자마다 묻지 말고, 손이 잠깐 멈췄을 때 한 번만 물어요.'],
    html: `<div class="find">
  <label for="word">도시 찾기</label>
  <input type="search" id="word" placeholder="제주 또는 ㅈㅈ"
    autocomplete="off">
  <p id="count" role="status"></p>
  <ul id="list"></ul>
</div>`,
    css: `.find {
  display: grid;
  gap: 8px;
  width: 290px;
}
.find label { font-weight: 700; }
.find input {
  padding: 10px 14px;
  border: 1px solid #8a90a0;
  border-radius: 10px;
  font: inherit;
  appearance: none;
}
.find p {
  margin: 0;
  color: #555b66;
}
.find ul {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.find li {
  padding: 6px 15px;
  border-radius: 999px;
  background: #dbe1ff;
  color: #16205e;
  font-weight: 700;
}`,
    code: `const cities = ['서울', '부산', '제주', '강릉', '전주', '여수', '경주', '속초'];
const input = document.querySelector('#word');
const FIRST = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'];
const MIDDLE = [...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'];
const LAST = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
// 두 번에 나눠 치는 자모는 친 차례대로 풀어요
const PAIRS = {
  ㄳ: 'ㄱㅅ', ㄵ: 'ㄴㅈ', ㄶ: 'ㄴㅎ', ㄺ: 'ㄹㄱ', ㄻ: 'ㄹㅁ', ㄼ: 'ㄹㅂ',
  ㄽ: 'ㄹㅅ', ㄾ: 'ㄹㅌ', ㄿ: 'ㄹㅍ', ㅀ: 'ㄹㅎ', ㅄ: 'ㅂㅅ', ㅘ: 'ㅗㅏ',
  ㅙ: 'ㅗㅐ', ㅚ: 'ㅗㅣ', ㅝ: 'ㅜㅓ', ㅞ: 'ㅜㅔ', ㅟ: 'ㅜㅣ', ㅢ: 'ㅡㅣ',
};

function split(letter, onlyFirst) {
  const n = letter.charCodeAt(0) - 0xac00;
  if (n < 0 || n > 11171) return letter;
  const first = FIRST[Math.floor(n / 588)];
  if (onlyFirst) return first;
  return first + MIDDLE[Math.floor(n / 28) % 21] + LAST[n % 28];
}

function spell(text, onlyFirst) {
  const all = [...text].map((letter) => split(letter, onlyFirst)).join('');
  return [...all].map((letter) => PAIRS[letter] ?? letter).join('');
}

function makeRow(city) {
  const row = document.createElement('li');
  row.textContent = city;
  return row;
}

function render() {
  const word = spell(input.value.trim());
  const onlyFirst = /^[ㄱ-ㅎ]+$/.test(word);
  const found = cities.filter((city) => spell(city, onlyFirst).includes(word));
  const say = found.length ? \`\${found.length}곳\` : '그런 도시가 없어요.';
  document.querySelector('#count').textContent = say;
  document.querySelector('#list').replaceChildren(...found.map(makeRow));
}

input.addEventListener('input', render);
render();`,
    act: "const i = document.querySelector('#word'); i.value = 'ㅈㅈ'; i.dispatchEvent(new Event('input'))",
    see: ['event-input', 'event-composition', 'array-filter', 'make-choseong', 'debounce', 'html:input-search', 'make-autocomplete', 'make-filter'],
    kw: '실시간 검색 초성 검색 필터 자동 찾기 한글 조합 자모 분리 search 목록 거르기 검색기능',
  },
  {
    id: 'make-filter', name: '갈래로 거르기', ko: '단추로 골라 보기', cat: 'ui', lv: 2, kind: 'make',
    easy: '비를 누르면 비 오는 도시만 남고 나머지는 숨어요. 단추마다 몇 곳인지 적혀 있어서 눌러 보기 전에도 알 수 있어요.',
    pro: '줄마다 data-kind 로 갈래를 적어 두고, 고른 갈래(kind)가 아닌 줄에 hidden 을 달아요. 줄을 지우지 않고 숨기기만 해서 다시 보일 때 새로 만들 것이 없어요. 눌린 단추는 aria-pressed 로 알리고, CSS 도 그것을 보고 칠해요. 단추 옆의 수는 JS 가 세어 넣으니 HTML 에서 줄을 더하거나 빼도 맞아요. 누른 뒤에도 초점은 단추에 있으니, 몇 곳이 남았는지는 role="status" 로 알려요.',
    tips: ['li 에 display: grid 나 flex 를 주면 hidden 을 이겨서 안 숨어요. .places [hidden] { display: none; } 처럼 더 센 선택자로 감춰요.', '갈래를 여럿 같이 고르게 하려면 kind 를 Set 으로 바꿔요. 그때는 단추보다 체크 상자가 알맞아요.', '고른 갈래를 주소의 물음표 뒤에 적어 두면 새로 고침해도 남고, 그 주소를 친구에게 보낼 수도 있어요.'],
    html: `<div class="kinds" id="kinds" role="group" aria-label="날씨로 거르기">
  <button data-kind="all">전체</button>
  <button data-kind="sun">맑음</button>
  <button data-kind="rain">비</button>
  <button data-kind="snow">눈</button>
</div>
<ul class="places" id="places">
  <li data-kind="sun">서울 <b>3°</b></li>
  <li data-kind="rain">부산 <b>11°</b></li>
  <li data-kind="rain">제주 <b>14°</b></li>
  <li data-kind="snow">강릉 <b>-2°</b></li>
  <li data-kind="sun">전주 <b>5°</b></li>
  <li data-kind="rain">여수 <b>9°</b></li>
  <li data-kind="sun">경주 <b>7°</b></li>
  <li data-kind="snow">속초 <b>-1°</b></li>
</ul>
<p id="count" role="status"></p>`,
    css: `.kinds {
  display: flex;
  gap: 6px;
}
.kinds button {
  padding: 8px 14px;
  border: 1px solid #8a90a0;
  border-radius: 999px;
  background: #fff;
  color: #16205e;
  font: inherit;
  font-weight: 700;
}
.kinds button[aria-pressed="true"] {
  border-color: #16205e;
  background: #16205e;
  color: #fff;
}
.places {
  display: grid;
  grid-template-columns: repeat(4, 68px);
  gap: 8px;
  margin: 12px 0 8px;
  padding: 0;
  list-style: none;
}
.places li {
  display: grid;
  justify-items: center;
  padding: 8px 0;
  border-radius: 12px;
}
.places b { font-size: 22px; }
.places [hidden] { display: none; }
.places [data-kind="sun"] {
  background: #ffd65a;
  color: #16205e;
}
.places [data-kind="rain"] {
  background: #3451c6;
  color: #fff;
}
.places [data-kind="snow"] {
  background: #dbe1ff;
  color: #16205e;
}`,
    code: `const buttons = [...document.querySelectorAll('#kinds button')];
const places = [...document.querySelectorAll('#places li')];
const count = document.querySelector('#count');
let kind = 'all';

function pick(name) {
  if (name === 'all') return places;
  return places.filter((place) => place.dataset.kind === name);
}

function render() {
  const shown = pick(kind);
  places.forEach((place) => {
    place.hidden = !shown.includes(place);
  });
  buttons.forEach((button) => {
    button.setAttribute('aria-pressed', button.dataset.kind === kind);
  });
  count.textContent = \`\${shown.length}곳이 보여요.\`;
}

buttons.forEach((button) => {
  button.append(\` \${pick(button.dataset.kind).length}\`);
  button.addEventListener('click', () => {
    kind = button.dataset.kind;
    render();
  });
});
render();`,
    act: "document.querySelector('[data-kind=\"rain\"]').click()",
    see: ['dataset', 'element-hidden', 'array-filter', 'html:aria-pressed', 'html:attr-hidden', 'url-search-params', 'make-live-search', 'make-sort-table'],
    kw: '필터 필터링 filter 카테고리 분류 버튼 종류별로 보기 골라 보기 태그 목록 거르기',
  },
  {
    id: 'make-sort-table', name: '누르면 줄 서는 표', ko: '제목 칸으로 차례 바꾸기', cat: 'ui', lv: 2, kind: 'make',
    easy: '표의 제목 칸을 누르면 그 칸을 기준으로 줄이 다시 서요. 한 번 더 누르면 거꾸로 서고, 화살표가 지금 차례를 알려 줘요.',
    pro: '차례는 sort 객체 하나에 있어요. 제목을 누르면 sort 를 바꾸고, 배열을 다시 줄 세워 표의 본문을 새로 그려요. 같은 제목을 또 누르면 up 만 뒤집어요. 글은 localeCompare() 로, 숫자는 빼기로 견줘요. toSorted() 는 원본을 그대로 두니, 값이 같은 줄끼리는 늘 처음 적은 차례예요. aria-sort 는 지금 기준인 제목에만 달고, 화살표는 CSS 가 그 값을 보고 그려요.',
    tips: ['자료에는 14도 가 아니라 숫자 14 를 담고 단위는 그릴 때 붙여요. 글자로 담으면 14도 가 3도 보다 앞에 와요.', 'th 에 바로 click 을 걸면 키보드로는 누를 수 없어요. 안에 button 을 넣으면 Tab 과 Enter 가 저절로 돼요.', '값이 빠진 줄이 있으면 빼기가 NaN 이 돼서 브라우저마다 차례가 달라져요. 빠진 줄은 맨 뒤로 보내게 compare() 에 적어요.'],
    html: `<table class="cities">
  <caption>오늘의 날씨</caption>
  <thead>
    <tr>
      <th data-key="name"><button>도시</button></th>
      <th data-key="temp"><button>기온</button></th>
      <th data-key="rain"><button>비 올 확률</button></th>
    </tr>
  </thead>
  <tbody></tbody>
</table>`,
    css: `.cities {
  width: 290px;
  border-collapse: collapse;
}
.cities caption {
  padding-bottom: 6px;
  font-weight: 700;
  text-align: left;
}
.cities th { padding: 0; }
.cities button {
  width: 100%;
  padding: 10px 12px;
  border: 0;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
  font-weight: 700;
  text-align: inherit;
}
.cities button::after {
  content: ' ↕' / '';
  color: #6f7bb8;
}
.cities [aria-sort] button {
  background: #3451c6;
  color: #fff;
}
.cities [aria-sort="ascending"] button::after {
  content: ' ▲' / '';
  color: #ffd65a;
}
.cities [aria-sort="descending"] button::after {
  content: ' ▼' / '';
  color: #ffd65a;
}
.cities td {
  padding: 5px 12px;
  border-bottom: 1px solid #d5d9e0;
}
.cities :is(th, td) { text-align: right; }
.cities :is(th, td):first-child { text-align: left; }`,
    code: `const cities = [
  { name: '서울', temp: 3, rain: 10 },
  { name: '부산', temp: 11, rain: 30 },
  { name: '제주', temp: 14, rain: 80 },
  { name: '강릉', temp: -2, rain: 0 },
];
const units = { temp: '도', rain: '%' };
const heads = [...document.querySelectorAll('.cities th')];
const body = document.querySelector('.cities tbody');
let sort = { key: 'name', up: true };

function compare(a, b) {
  const [x, y] = [a[sort.key], b[sort.key]];
  const order = typeof x === 'string' ? x.localeCompare(y, 'ko') : x - y;
  return sort.up ? order : -order;
}

function makeRow(city) {
  const row = document.createElement('tr');
  heads.forEach((head) => {
    const { key } = head.dataset;
    row.insertCell().textContent = \`\${city[key]}\${units[key] ?? ''}\`;
  });
  return row;
}

function render() {
  body.replaceChildren(...cities.toSorted(compare).map(makeRow));
  heads.forEach((head) => {
    head.removeAttribute('aria-sort');
    if (head.dataset.key !== sort.key) return;
    head.setAttribute('aria-sort', sort.up ? 'ascending' : 'descending');
  });
}

heads.forEach((head) => {
  head.firstElementChild.addEventListener('click', () => {
    const { key } = head.dataset;
    sort = { key, up: key !== sort.key || !sort.up };
    render();
  });
});
render();`,
    act: "const b = document.querySelector('[data-key=temp] button'); b.click(); b.click(); document.querySelector('caption').remove()",
    see: ['array-to-sorted', 'string-locale-compare', 'html:aria-sort', 'html:idea-table-a11y', 'css:make-table', 'make-sort-by', 'make-filter'],
    kw: '표 정렬 테이블 정렬 sort table 오름차순 내림차순 가나다순 제목 클릭 엑셀처럼',
  },
  {
    id: 'make-load-more', name: '더 보기', ko: '세 개씩 이어 붙이기', cat: 'ui', lv: 2, kind: 'make',
    easy: '처음에는 세 개만 보여 주고, 더 보기를 누를 때마다 세 개씩 아래에 붙여요. 끝까지 다 보이면 단추가 사라져요.',
    pro: '몇 개까지 보였는지는 shown 에 두고, slice() 로 그다음 세 개를 잘라 append() 로 붙여요. 이미 있는 것은 건드리지 않아서 그림이 깜빡이지 않고, 읽던 자리도 그대로예요. 누른 뒤에는 새로 나온 첫 링크로 초점을 옮겨요. 키보드로 쓰는 사람이 바로 이어서 보고, 마지막에 단추가 사라져도 초점을 잃지 않아요.',
    tips: ['서버에서 받아 온다면 받는 동안 단추를 꺼 둬요. 안 그러면 빨리 두 번 눌렀을 때 같은 것이 두 번 붙어요.', '바닥에 닿으면 저절로 더 불러오는 목록은 페이지 맨 아래의 연락처에 닿기 어려워요. 단추로 두면 멈출 곳을 직접 정해요.', '서버에는 몇 번째부터 달라고 하지 말고 마지막으로 받은 항목의 id 를 보내요. 그 사이에 새 글이 올라와도 겹치지 않아요.'],
    html: `<section class="diary">
  <h2>나의 여행 기록</h2>
  <ul id="list"></ul>
  <button id="more"></button>
</section>`,
    css: `.diary { width: 290px; }
.diary h2 {
  margin: 0 0 8px;
  font-size: 18px;
}
.diary ul {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 0 0 12px;
  padding: 0;
  list-style: none;
}
.diary a {
  color: inherit;
  font-weight: 700;
  text-decoration: none;
}
.diary img {
  display: block;
  width: 100%;
  height: 56px;
  margin-bottom: 4px;
  border-radius: 8px;
  object-fit: cover;
  object-position: top;
}
.diary button {
  width: 100%;
  padding: 10px;
  border: 0;
  border-radius: 8px;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
  font-weight: 700;
}`,
    code: `const trips = [
  { title: '제주 오름', photo: 'mountain.svg' },
  { title: '강릉 밤', photo: 'night.svg' },
  { title: '서울 산책', photo: 'weather.svg' },
  { title: '부산 야경', photo: 'night.svg' },
  { title: '전주 골목', photo: 'weather.svg' },
  { title: '속초 산', photo: 'mountain.svg' },
  { title: '여수 밤', photo: 'night.svg' },
  { title: '경주 하늘', photo: 'weather.svg' },
];
const list = document.querySelector('#list');
const button = document.querySelector('#more');
const step = 3;
let shown = 0;

function makeItem({ title, photo }) {
  const item = document.createElement('li');
  const link = document.createElement('a');
  const image = new Image();
  link.href = '#';
  image.src = photo;
  image.alt = '';
  link.append(image, title);
  item.append(link);
  return item;
}

function more() {
  const items = trips.slice(shown, shown + step).map(makeItem);
  list.append(...items);
  shown += items.length;
  const left = trips.length - shown;
  button.textContent = \`더 보기 (\${left}개 남음)\`;
  button.hidden = left === 0;
  return items[0];
}

button.addEventListener('click', () => {
  more().firstElementChild.focus();
});
more();`,
    act: "document.querySelector('.diary h2').remove()",
    see: ['array-slice', 'append', 'focus', 'make-paginate', 'intersection-observer', 'html:attr-loading', 'html:make-card-list', 'html:role-feed'],
    kw: '더보기 버튼 load more 무한 스크롤 페이징 페이지 나누기 목록 이어 보기 추가로 불러오기',
  },
  {
    id: 'make-scroll-progress', name: '읽은 만큼 차는 막대', ko: '몇 % 읽었는지', cat: 'ui', lv: 2, kind: 'make', w: 360,
    easy: '글을 아래로 내린 만큼 위쪽의 막대가 차고, 몇 % 읽었는지도 적어 줘요. 긴 글이 얼마나 남았는지 한눈에 보여요.',
    pro: '굴릴 수 있는 거리는 scrollHeight 에서 clientHeight 를 뺀 만큼이에요. 지금 내려온 scrollTop 을 그 거리로 나누면 0 과 1 사이의 수가 나와요. 글이 짧아 다 보이면 거리가 0 이라 나눌 수 없으니 1 로 쳐요. 창 크기가 바뀌면 거리도 달라져서 resize 에서도 다시 재요. 막대만 있으면 될 때는 CSS 의 animation-timeline: scroll() 로 JS 없이 돼요. 몇 % 인지 글로 적거나 읽던 자리를 담아 두려면 JS 가 있어야 해요.',
    tips: ['글 아래에 댓글이 길게 붙으면 글을 다 읽어도 막대는 절반이에요. 그때는 페이지 말고 article 이 지나간 만큼만 재요.', '그림이 늦게 뜨면 페이지가 길어져서 찼던 막대가 줄어들어요. img 에 width 와 height 를 적어 자리를 미리 잡아요.', 'progress 태그로 그리면 값이 바뀔 때마다 소리를 내는 낭독기가 있어요. 눈으로만 보는 막대라서 뜻이 없는 태그로 그려요.'],
    html: `<header class="top">
  <b>제주 여행 사흘</b>
  <span id="say"></span>
  <i class="bar" id="bar"></i>
</header>
<article>
  <h2>첫날, 바닷길</h2>
  <p>동쪽 바닷가를 걸었어요. 바람이 세서 모자는 손에 들었어요.</p>
  <img src="weather.svg" alt="해를 가린 구름">
  <h2>둘째 날, 오름</h2>
  <p>새벽에 올라 해 뜨는 것을 봤어요. 물병은 두 개가 좋아요.</p>
  <img src="mountain.svg" alt="산 위로 뜬 해">
  <h2>셋째 날, 밤바다</h2>
  <p>배가 뜨기 전까지 방파제에 앉아 별을 셌어요.</p>
  <img src="night.svg" alt="달이 뜬 밤하늘">
</article>`,
    css: `body { margin: 0; }
.top {
  position: sticky;
  top: 0;
  display: flex;
  justify-content: space-between;
  padding: 12px 16px 16px;
  background: #16205e;
  color: #fff;
}
.bar {
  position: absolute;
  inset: auto 0 0;
  height: 6px;
  background: #ffd65a;
  transform-origin: left;
  scale: 0 1;
}
article { padding: 0 16px 16px; }
article img {
  height: 180px;
  border-radius: 12px;
}`,
    code: `const page = document.documentElement;
const bar = document.querySelector('#bar');
const say = document.querySelector('#say');

function render() {
  const room = page.scrollHeight - page.clientHeight;
  const read = room > 0 ? page.scrollTop / room : 1;
  // 끝을 넘겨 당기는 화면에서는 0 과 1 을 벗어나기도 해요
  const now = Math.min(Math.max(read, 0), 1);
  bar.style.scale = \`\${now} 1\`;
  say.textContent = \`\${Math.round(now * 100)}%\`;
}

addEventListener('scroll', render);
addEventListener('resize', render);
render();`,
    act: "const p = document.documentElement; scrollTo(0, (p.scrollHeight - p.clientHeight) * 0.64); await new Promise((r) => setTimeout(r, 200)); const t = document.querySelector('.top'); t.replaceWith(t.cloneNode(true)); [...document.querySelector('article').children].slice(0, 3).forEach((x) => x.remove())",
    see: ['event-scroll', 'scroll-top', 'element-size', 'css:animation-timeline', 'css:idea-scroll-driven', 'css:make-progress', 'make-back-to-top', 'make-scroll-spy'],
    kw: '스크롤 진행 바 progress bar 읽기 진행률 퍼센트 블로그 상단 막대 얼마나 읽었나',
  },
  {
    id: 'make-back-to-top', name: '맨 위로', ko: '내려가면 나타나는 단추', cat: 'ui', lv: 2, kind: 'make', w: 360,
    easy: '목록을 내리다 보면 오른쪽 아래에 화살표 단추가 나타나요. 누르면 맨 위로 올라가고, 단추는 다시 숨어요.',
    pro: '굴린 거리를 재는 대신, 맨 위의 제목이 화면에 보이는지를 IntersectionObserver 로 지켜봐요. 처음 걸 때와 보였다 안 보였다 할 때만 불려서 scroll 이벤트보다 일이 적어요. 숨겨 둔 동안에는 inert 를 달아 눌리지도, Tab 으로 닿지도 않게 해요. 누르면 제목에 초점을 줘요. 그러지 않으면 화면은 맨 위인데 다음 Tab 은 단추가 있던 맨 아래에서 이어져요. 부드럽게 올라가는 일은 CSS 의 scroll-behavior 가 맡아요.',
    tips: ['링크에 #top 만 적어도 맨 위로 가요. JS 는 내려갔을 때만 보이게 하려고 쓰는 거예요.', '단추가 마지막 줄을 가리지 않게 페이지 아래쪽에 단추 높이만큼 여백을 둬요.', "scrollTo() 에 behavior: 'smooth' 를 적으면 움직임을 줄인 기기에서도 미끄러져요. 그래서 CSS 의 미디어 쿼리 안에서 켜요."],
    html: `<h1 id="title" tabindex="-1">도시별 날씨</h1>
<ul class="cities">
  <li><b>3°</b> 서울 맑음</li>
  <li><b>11°</b> 부산 비</li>
  <li><b>14°</b> 제주 비</li>
  <li><b>-2°</b> 강릉 눈</li>
  <li><b>5°</b> 전주 맑음</li>
  <li><b>9°</b> 여수 비</li>
  <li><b>7°</b> 경주 맑음</li>
  <li><b>-1°</b> 속초 눈</li>
  <li><b>4°</b> 대전 흐림</li>
  <li><b>8°</b> 대구 맑음</li>
  <li><b>6°</b> 광주 흐림</li>
  <li><b>2°</b> 인천 맑음</li>
  <li><b>-4°</b> 춘천 눈</li>
  <li><b>10°</b> 목포 비</li>
</ul>
<button id="up" aria-label="맨 위로" inert>↑</button>`,
    css: `body { padding-bottom: 72px; }
h1 {
  margin: 0;
  font-size: 24px;
}
.cities {
  margin: 0;
  padding: 0;
  list-style: none;
}
.cities li {
  padding: 12px 4px;
  border-bottom: 1px solid #d5d9e0;
}
.cities b {
  display: inline-block;
  width: 44px;
  color: #3451c6;
}
#up {
  position: fixed;
  right: 16px;
  bottom: 16px;
  width: 52px;
  height: 52px;
  border: 0;
  border-radius: 50%;
  background: #3451c6;
  box-shadow: 0 4px 14px rgb(22 32 94 / 0.35);
  color: #fff;
  font-size: 24px;
}
#up[inert] {
  opacity: 0;
  translate: 0 12px;
}
@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
  #up { transition: opacity 0.2s, translate 0.2s; }
}`,
    code: `const title = document.querySelector('#title');
const up = document.querySelector('#up');

const watcher = new IntersectionObserver((entries) => {
  up.inert = entries.at(-1).isIntersecting;
});
watcher.observe(title);

up.addEventListener('click', () => {
  scrollTo({ top: 0 });
  title.focus({ preventScroll: true });
});`,
    act: "scrollTo({ top: 300, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 300)); document.querySelector('#title').remove(); [...document.querySelectorAll('.cities li')].slice(0, 4).forEach((x) => x.remove())",
    see: ['intersection-observer', 'scroll-to', 'focus', 'html:attr-inert', 'html:idea-fragment-links', 'css:scroll-behavior', 'css:position-fixed', 'make-scroll-progress'],
    kw: '위로가기버튼 탑 버튼 top 버튼 위로 가기 맨위로 스크롤 back to top 플로팅 버튼 떠 있는 단추',
  },
  {
    id: 'make-theme-toggle', name: '밝게 · 어둡게', ko: '고른 대로 기억하기', cat: 'ui', lv: 2, kind: 'make',
    easy: '스위치를 누르면 화면 전체가 어두워지고, 한 번 더 누르면 밝아져요. 고른 것은 기억해 둬서 다음에 열어도 그대로예요.',
    pro: '고른 것은 picked 하나에 있어요. 아직 안 골랐으면 null 이라서 matchMedia() 로 기기 설정을 따라요. render() 는 html 요소에 data-theme 만 적고, 색은 CSS 변수가 한꺼번에 바꿔요. 그래서 JS 에는 색이 하나도 없어요. 고른 값은 localStorage 에 담아요. color-scheme: dark 를 같이 적어야 스크롤 막대와 입력 칸도 어두워져요. 단추는 role="switch" 라서 낭독기가 켜짐이나 꺼짐으로 읽어 줘요.',
    tips: ['열 때마다 밝은 화면이 잠깐 번쩍이면 data-theme 을 적는 때가 늦은 거예요. 그 일만 head 안의 script 로 옮겨요.', '기기 설정으로 되돌리는 길도 있으면 좋아요. removeItem() 으로 지우고 picked 를 null 로 두면 돼요.', '저장소를 막아 둔 브라우저는 localStorage 를 읽기만 해도 오류를 내요. try 로 감싸 두면 단추는 그대로 돼요.'],
    html: `<header class="bar">
  <h1>오늘의 날씨</h1>
  <button type="button" id="dark" role="switch"
    aria-checked="false" aria-label="어두운 화면"></button>
</header>
<p class="note">제주는 14도, 저녁부터 비가 와요.</p>`,
    css: `:root {
  --back: #f4f5ff;
  --text: #16205e;
  --note: #dbe1ff;
  --track: #9fc3ff;
}
[data-theme="dark"] {
  --back: #16205e;
  --text: #f4f5ff;
  --note: #26337f;
  --track: #3451c6;
  color-scheme: dark;
}
body { background: var(--back); }
.bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 250px;
  padding: 12px 16px;
  border-radius: 14px;
  background: var(--back);
  color: var(--text);
}
.bar h1 {
  margin: 0;
  font-size: 20px;
}
.note {
  width: 250px;
  margin: 4px 0;
  padding: 14px 16px;
  border-radius: 14px;
  background: var(--note);
  color: var(--text);
}
.bar button {
  width: 76px;
  height: 40px;
  padding: 6px;
  border: 0;
  border-radius: 20px;
  background: var(--track);
}
.bar button::before {
  display: block;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #ffd65a;
  content: '';
}
.bar [aria-checked="true"]::before {
  background: none;
  box-shadow: inset -9px -4px 0 #ffd65a;
  translate: 36px;
}
@media (prefers-reduced-motion: no-preference) {
  .bar button::before { transition: translate 0.25s; }
}`,
    code: `const root = document.documentElement;
const button = document.querySelector('#dark');
const device = matchMedia('(prefers-color-scheme: dark)');
// 아직 고르지 않았으면 null 이에요. 그동안은 기기 설정을 따라요
let picked = localStorage.getItem('theme');

const now = () => picked ?? (device.matches ? 'dark' : 'light');

function render() {
  root.dataset.theme = now();
  button.setAttribute('aria-checked', now() === 'dark');
}

button.addEventListener('click', () => {
  picked = now() === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', picked);
  render();
});
device.addEventListener('change', render);
render();`,
    act: "const a = document.querySelector('.bar'), b = a.cloneNode(true); document.querySelector('.note').replaceWith(b); b.dataset.theme = 'dark'; b.lastElementChild.setAttribute('aria-checked', true)",
    see: ['dataset', 'match-media', 'local-storage', 'css:idea-dark-mode', 'css:color-scheme', 'css:idea-custom-property', 'html:role-switch'],
    kw: '다크모드 다크 모드 토글 테마 전환 dark mode theme toggle 야간 모드 라이트 모드 스위치',
  },
  {
    id: 'make-copy-button', name: '복사 단추', ko: '복사하고 알려 주기', cat: 'ui', lv: 2, kind: 'make',
    easy: '복사를 누르면 예약 번호가 복사되고, 단추가 2초 동안 체크 표시로 바뀌어요. 긴 번호를 손으로 긁다가 빠뜨릴 일이 없어요.',
    pro: 'navigator.clipboard.writeText() 는 프로미스를 돌려줘요. await 로 끝난 것을 본 뒤에 됐다고 알려요. http 로 연 페이지나 권한이 막힌 iframe 에서는 안 되니 catch 로 받아요. 그때는 selectAllChildren() 으로 번호를 골라 둬서 복사 단축키만 누르면 돼요. 체크 표시가 떠 있는 동안 또 누르면 앞의 타이머를 clearTimeout() 으로 지워요. 안 그러면 먼저 것이 끝나면서 새 체크 표시까지 지워요.',
    tips: ['누른 뒤 서버에서 글을 받아 오느라 몇 초가 지나면 복사가 막혀요. 글은 미리 받아 두고, 누르면 바로 복사해요.', '글이 바뀌며 단추 너비가 달라지면 옆의 것이 밀려요. 너비를 미리 정해 둬요.', '보기 좋게 띄어 적은 번호라면 복사할 값을 data-copy 에 따로 적어 두고 그것을 복사해요.'],
    html: `<div class="ticket">
  <span>예약 번호</span>
  <b id="code">JEJU-1224-08</b>
  <button id="copy" aria-label="예약 번호 복사">복사</button>
</div>
<p id="say" role="status"></p>`,
    css: `.ticket {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  width: 250px;
  padding: 12px 14px 12px 18px;
  border: 2px dashed #9aa5e8;
  border-radius: 14px;
  background: #f4f5ff;
  color: #16205e;
}
.ticket b {
  grid-row: 2;
  font-family: ui-monospace, Menlo, Consolas, monospace;
  font-size: 19px;
}
.ticket button {
  grid-area: 1 / 2 / span 2;
  width: 68px;
  height: 48px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
.ticket .done {
  background: #4f7a5a;
  font-size: 22px;
}
#say {
  width: 282px;
  min-height: 1lh;
  margin: 8px 0 0;
}`,
    code: `const code = document.querySelector('#code');
const button = document.querySelector('#copy');
const say = document.querySelector('#say');
let timer;

function show(done, text) {
  clearTimeout(timer);
  button.classList.toggle('done', done);
  button.textContent = done ? '✓' : '복사';
  say.textContent = text;
}

button.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(code.textContent);
    show(true, '복사했어요. 이제 붙여 넣으면 돼요.');
    timer = setTimeout(() => show(false, ''), 2000);
  } catch {
    getSelection().selectAllChildren(code);
    show(false, '복사가 막혀 있어요. 골라 둔 번호를 직접 복사해 주세요.');
  }
});`,
    act: "navigator.clipboard.writeText = () => Promise.resolve(); document.querySelector('#copy').click()",
    see: ['clipboard', 'try-catch', 'set-timeout', 'clear-timeout', 'get-selection', 'html:role-status', 'web-share', 'css:user-select'],
    kw: '복사 버튼 클립보드 copy clipboard 링크 복사 주소 복사 쿠폰 코드 복사하기',
  },
] satisfies JsEntry[]

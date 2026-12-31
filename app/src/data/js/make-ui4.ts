// 만들기 · 화면 조각 넷째: 파일과 그림, 묻고 저장하는 창, 그래프와 알림. 목록 그림은 act 까지 한 뒤의 모습이에요 (npm run pics)
import type { JsEntry } from '../../types'

export default [
  {
    id: 'make-file-drop', name: '파일 끌어다 놓기', ko: '놓은 파일을 가려 받기', cat: 'ui', lv: 3, kind: 'make',
    easy: '파일을 상자에 끌어다 놓으면 이름과 크기를 보여 주고, 못 받는 것은 까닭도 알려 줘요. 누르면 고르는 창이 떠서 끌지 않아도 돼요.',
    pro: '브라우저는 페이지에 파일을 놓으면 그 파일을 열어 버려요. 그래서 상자만이 아니라 창 전체의 dragover 와 drop 에서 preventDefault() 를 불러요. 조금 빗나가게 놓아도 적던 글이 날아가지 않아요. accept 는 고르는 창만 거르고 끌어온 것은 거르지 않아요. 그래서 종류와 크기를 problem() 이 다시 봐요. 투명한 파일 칸이 상자를 다 덮어서, 끌고 지나가는 동안 대상이 바뀌지 않고 칠한 색도 깜빡이지 않아요.',
    tips: ['뺀 파일을 다시 고르면 change 가 안 올 때가 있어요. 받은 뒤 input.value 를 비워 두면 같은 파일도 또 받아요.', '보낼 때는 files 에서 problem() 이 빈 글인 것만 골라 FormData 에 하나씩 append() 해요. 파일 칸은 늘 비워 두니 폼만 보내면 안 가요.', 'file.type 은 이름 끝의 확장자를 보고 적은 것이에요. 이름만 바꾼 파일도 통과하니 서버에서 속을 열어 봐야 해요.'],
    html: `<section class="up">
  <label class="drop" id="drop">
    <b>여기에 파일을 놓아요</b>
    <span>눌러서 골라도 돼요. 사진과 PDF, 5MB 까지</span>
    <input type="file" id="file" accept="image/*,.pdf" multiple>
  </label>
  <ul id="list" aria-live="polite"></ul>
  <button id="try">연습용 파일 넣기</button>
  <p>고른 파일은 이 브라우저 안에서만 봐요.</p>
</section>
<template id="blank">
  <li><span></span> <small></small> <button>✕</button></li>
</template>`,
    css: `.up { width: 300px; }
.drop {
  position: relative;
  display: grid;
  justify-items: center;
  padding: 14px 8px;
  border: 2px dashed #3451c6;
  border-radius: 14px;
  background: #f4f5ff;
  color: #16205e;
}
.drop::before {
  width: 36px;
  border-radius: 50%;
  background: #3451c6;
  color: #fff;
  content: '↓' / '';
  font-size: 22px;
  line-height: 36px;
  text-align: center;
}
.drop.over {
  border-style: solid;
  background: #ffd65a;
}
.drop:has(:focus-visible) { outline: 3px solid #b3400a; }
.drop input {
  position: absolute;
  inset: 0;
  opacity: 0;
}
#list {
  margin: 8px 0;
  padding: 0;
  list-style: none;
}
#list li {
  display: grid;
  grid-template-columns: 1fr auto 40px;
  align-items: center;
  border-bottom: 1px solid #d5d9e0;
}
#list small { color: #555b66; }
#list .bad small {
  color: #c4223a;
  font-weight: 700;
}
.up button {
  height: 40px;
  border: 0;
  background: none;
  font: inherit;
}
#try {
  padding: 0 16px;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font-weight: 700;
}`,
    code: `const drop = document.querySelector('#drop');
const input = document.querySelector('#file');
const list = document.querySelector('#list');
const blank = document.querySelector('#blank').content.firstElementChild;
const MB = 1024 * 1024;
const files = [];

// 못 받는 파일이면 그 까닭을 돌려줘요
function problem({ type, size }) {
  if (!/^image\\/|\\/pdf$/.test(type)) return '사진과 PDF 만 받아요';
  return size > 5 * MB ? '5MB 를 넘어요' : '';
}

function makeRow(file, at) {
  const row = blank.cloneNode(true);
  const [name, info, remove] = row.children;
  name.textContent = file.name;
  info.textContent = problem(file) || \`\${(file.size / MB).toFixed(1)}MB\`;
  row.classList.toggle('bad', problem(file) !== '');
  remove.ariaLabel = \`\${file.name} 빼기\`;
  remove.addEventListener('click', () => {
    files.splice(at, 1);
    add([]);
    (list.querySelectorAll('button')[at] ?? input).focus();
  });
  return row;
}

function add(more) {
  files.push(...more);
  list.replaceChildren(...files.map(makeRow));
}

input.addEventListener('change', () => {
  add(input.files);
  input.value = '';
});
for (const type of ['dragover', 'dragleave', 'drop']) {
  addEventListener(type, (event) => {
    if (!event.dataTransfer.types.includes('Files')) return;
    event.preventDefault();
    const inside = drop.contains(event.target);
    drop.classList.toggle('over', inside && type === 'dragover');
    if (inside && type === 'drop') add(event.dataTransfer.files);
  });
}
document.querySelector('#try').addEventListener('click', () => add([
  new File([new Uint8Array(2 * MB)], '바닷가.jpg', { type: 'image/jpeg' }),
  new File([new Uint8Array(MB)], '파도 소리.mp3', { type: 'audio/mpeg' }),
]));`,
    act: "document.querySelector('#try').click(); document.querySelector('#drop').classList.add('over'); document.querySelectorAll('#try, .up > p').forEach((x) => x.remove())",
    see: ['event-drag', 'event-drop-files', 'blob-file', 'html:input-file', 'html:make-photo-upload', 'make-image-preview', 'form-data', 'make-file-size'],
    kw: '파일 업로드 드래그 앤 드롭 dropzone drag and drop 파일 올리기 첨부 파일 끌어놓기 용량 제한 확장자 거르기',
  },
  {
    id: 'make-image-resize', name: '사진 크기 줄이기', ko: '올리기 전에 가볍게 하기', cat: 'ui', lv: 3, kind: 'make',
    easy: '사진의 가로를 줄여 새 파일로 만들고, 얼마나 가벼워졌는지 막대로 견줘 봐요. 사진은 서버에 보내지 않고 이 브라우저 안에서 줄여요.',
    pro: '캔버스를 바라는 크기로 만들고 drawImage() 로 사진을 줄여 그린 뒤, toBlob() 으로 JPEG 파일을 뽑아요. 파일은 픽셀만 가지고 새로 만들어서 찍은 곳의 좌표 같은 정보는 따라오지 않아요. JPEG 에는 투명이 없어 빈 곳이 검게 나오니 흰색을 먼저 깔아요. toBlob() 은 조금 뒤에 답해요. 막대를 빨리 밀면 앞의 것이 늦게 올 수 있어서, 차례 번호 turn 이 바뀌었으면 그 답은 버려요.',
    tips: ['세로로 찍은 휴대폰 사진은 돌려 보라는 표시만 들어 있기도 해요. createImageBitmap() 은 그 표시대로 돌려서 줘요.', '원본보다 크게 늘리면 파일만 커지고 흐려져요. 그래서 원본의 가로를 넘지 않게 Math.min() 으로 막아요.', '휴대폰으로 찍은 HEIC 사진처럼 그 브라우저가 못 여는 파일이면 createImageBitmap() 이 거부돼요. catch 로 받아 알려 줘요.'],
    html: `<form class="shrink">
  <canvas id="paper" width="1600" height="1000" role="img"
    aria-label="줄인 사진"></canvas>
  <p>
    <span id="before"></span>
    <b id="after"></b>
    <meter id="bar" value="0" aria-label="원본에 견준 크기"></meter>
  </p>
  <label class="wide">
    가로
    <input type="range" id="wide" min="80" max="1600" step="40" value="640">
  </label>
  <label class="pick">
    내 사진 고르기
    <input type="file" id="file" accept="image/*">
  </label>
  <a id="save" href="#" download="작은 사진.jpg">내려받기</a>
  <p class="wide">사진은 이 브라우저 안에서만 줄여요.</p>
</form>`,
    css: `.shrink {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 8px 12px;
  align-items: center;
  width: 310px;
}
.shrink p { margin: 0; }
.shrink p > * { display: block; }
#paper {
  width: 100%;
  max-height: 150px;
  border-radius: 10px;
  object-fit: contain;
}
#before {
  color: #555b66;
  font-size: 14px;
}
#after {
  color: #3451c6;
  font-size: 17px;
}
#bar {
  width: 100%;
  height: 20px;
}
.wide {
  display: flex;
  grid-column: 1 / -1;
  align-items: center;
  gap: 12px;
}
.wide input {
  flex: 1;
  height: 40px;
  margin: 0;
  accent-color: #3451c6;
}
.pick, #save {
  position: relative;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font-weight: 700;
  line-height: 44px;
  text-align: center;
  text-decoration: none;
}
.pick:has(:focus-visible), #save:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
.pick input {
  position: absolute;
  inset: 0;
  width: 100%;
  opacity: 0;
}`,
    code: `const paper = document.querySelector('#paper');
const wide = document.querySelector('#wide');
const file = document.querySelector('#file');
const save = document.querySelector('#save');
const before = document.querySelector('#before');
const after = document.querySelector('#after');
const bar = document.querySelector('#bar');
const pen = paper.getContext('2d');
let photo;
let turn = 0;
const toFile = () => new Promise((ok) => paper.toBlob(ok, 'image/jpeg', 0.8));
const kb = ({ size }) => \`\${Math.ceil(size / 1024)}KB\`;

async function shrink() {
  const mine = ++turn;
  paper.width = Math.min(wide.value, photo.width);
  paper.height = photo.height * paper.width / photo.width;
  pen.fillStyle = '#fff'; // JPEG 는 투명한 곳이 검게 나와요
  pen.fillRect(0, 0, paper.width, paper.height);
  pen.drawImage(photo, 0, 0, paper.width, paper.height);
  const small = await toFile();
  if (mine !== turn) return; // 그사이 막대를 더 밀었어요
  URL.revokeObjectURL(save.href);
  save.href = URL.createObjectURL(small);
  after.textContent = \`\${paper.width} × \${paper.height}, \${kb(small)}\`;
  bar.value = small.size;
}

async function start(whole) {
  photo = await createImageBitmap(whole);
  before.textContent = \`원본 \${photo.width} × \${photo.height}, \${kb(whole)}\`;
  bar.max = whole.size;
  shrink();
}
wide.addEventListener('input', shrink);
file.addEventListener('change', () => {
  start(file.files[0]).catch(() => {
    after.textContent = '이 사진은 열 수 없어요.';
  });
});
// 연습용 사진: 눈 오는 산이에요
pen.fillStyle = '#9fc3ff';
pen.fillRect(0, 0, 1600, 1000);
pen.fillStyle = '#26337f';
pen.fill(new Path2D('M0 1000 550 300 900 750 1150 480 1600 1000z'));
pen.fillStyle = '#fff';
for (let i = 0; i < 1500; i++) {
  pen.fillRect(Math.random() * 1600, Math.random() * 1000, 9, 9);
}
toFile().then(start);`,
    act: "await new Promise((r) => setTimeout(r, 600)); document.querySelectorAll('.pick, #save, p.wide').forEach((x) => x.remove())",
    see: ['canvas-to-blob', 'canvas-draw-image', 'image-bitmap', 'download-file', 'html:input-file', 'make-image-preview', 'html:idea-image-weight', 'html:input-range'],
    kw: '이미지 리사이즈 압축 용량 줄이기 사진 용량 resize compress canvas 업로드 전에 줄이기 해상도 JPEG 변환 썸네일',
  },
  {
    id: 'make-signature', name: '서명 칸', ko: '손으로 쓰고 되돌리기', cat: 'ui', lv: 3, kind: 'make',
    easy: '손가락이나 마우스로 이름을 써요. 잘못 그은 획은 하나씩 지우고, 손으로 쓰기 어려우면 이름을 적어도 돼요.',
    pro: '획 하나는 지나간 점의 배열이고, strokes 에 획이 차례로 쌓여요. 그래서 한 획 지우기는 pop() 한 번이에요. 그림은 캔버스 대신 SVG 의 path 하나로 그려요. 크게 뽑아도 깨지지 않고 화면의 픽셀 비율을 셈할 일도 없어요. 점을 곧은 선으로 이으면 각져 보여요. 그래서 점과 점의 가운데를 지나는 곡선(Q)으로 이어요. XMLSerializer 는 xmlns 까지 넣어 줘서 그대로 SVG 파일이 돼요.',
    tips: ['칸에 touch-action: none 을 안 주면 손가락으로 긋다가 페이지가 굴러가면서 획이 끊겨요.', '획과 글자의 꾸밈은 CSS 말고 stroke 같은 속성으로 적어요. CSS 는 파일로 뽑을 때 따라가지 않아요.', '이렇게 받은 것은 그림일 뿐이에요. 누가 언제 했는지까지 남겨야 하는 계약이라면 전자서명 서비스를 써요.'],
    html: `<form class="sign" id="form">
  <svg id="pad" viewBox="0 0 300 130" role="img" aria-label="서명 칸">
    <path d="M20 104H280" stroke="#9aa5e8" stroke-dasharray="4 4"/>
    <path id="ink" fill="none" stroke="#16205e" stroke-width="3"
      stroke-linecap="round" stroke-linejoin="round"/>
    <text id="print" x="150" y="86" text-anchor="middle" fill="#16205e"
      font-family="cursive" font-size="44" font-style="italic"></text>
  </svg>
  <button type="button" id="undo">한 획 지우기</button>
  <button type="button" id="clear">새로 쓰기</button>
  <button>다 썼어요</button>
  <label for="typed">손으로 쓰기 어려우면 이름을 적어요.</label>
  <input id="typed" autocomplete="name" placeholder="예: 봄">
  <p id="say" role="status"></p>
</form>`,
    css: `.sign {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 10px 8px;
  width: 300px;
}
.sign > :is(svg, label, input, p) {
  box-sizing: border-box;
  grid-column: 1 / -1;
  margin: 0;
}
#pad {
  width: 300px;
  height: 130px;
  border-radius: 12px;
  background: #f4f5ff;
  box-shadow: 0 0 0 2px #9aa5e8;
  cursor: crosshair;
  touch-action: none;
}
#pad * { pointer-events: none; }
.sign button {
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
  font-size: 14px;
  font-weight: 700;
}
.sign button:not([type]) {
  background: #3451c6;
  color: #fff;
}
#typed {
  height: 44px;
  padding: 0 12px;
  border: 1px solid #8a90a0;
  border-radius: 10px;
  font: inherit;
}
#say { min-height: 1lh; }`,
    code: `const pad = document.querySelector('#pad');
const typed = document.querySelector('#typed');
const say = document.querySelector('#say');
const strokes = [];

// 점과 점의 가운데를 지나는 곡선이에요. 톡 찍은 점도 보이게 조금 그어요
function toPath(points) {
  const curves = points.slice(1).map(([x, y], i) => {
    const [x0, y0] = points[i];
    return \`Q\${x0} \${y0} \${(x0 + x) / 2} \${(y0 + y) / 2}\`;
  });
  return \`M\${points[0]}h0.1\${curves.join('')}\`;
}

function render() {
  pad.querySelector('#ink').setAttribute('d', strokes.map(toPath).join(''));
  pad.querySelector('#print').textContent = typed.value;
  say.textContent = '';
}
function clear() {
  strokes.length = 0;
  render();
}
pad.addEventListener('pointerdown', (event) => {
  if (event.button || !event.isPrimary) return;
  pad.setPointerCapture(event.pointerId);
  typed.value = '';
  strokes.push([[event.offsetX, event.offsetY]]);
  render();
});
pad.addEventListener('pointermove', (event) => {
  if (!pad.hasPointerCapture(event.pointerId)) return;
  strokes.at(-1).push([event.offsetX, event.offsetY]);
  render();
});
document.querySelector('#undo').addEventListener('click', () => {
  strokes.pop();
  render();
});
typed.addEventListener('input', clear);
document.querySelector('#clear').addEventListener('click', () => {
  typed.value = '';
  clear();
});
document.querySelector('#form').addEventListener('submit', (event) => {
  event.preventDefault();
  const file = new Blob([new XMLSerializer().serializeToString(pad)]);
  const empty = !strokes.length && !typed.value.trim();
  say.textContent = empty ? '아직 비어 있어요.' : \`\${file.size}바이트 그림이에요.\`;
});`,
    act: "const s = []; for (let t = 0; t <= 1; t += 0.008) s.push([50 + 170 * t + 17 * Math.sin(t * 40), 66 - (36 * (1 - t) + 7) * Math.cos(t * 40)]); strokes.push(s, [[44, 112], [120, 104], [200, 106], [262, 92]]); render(); document.querySelectorAll('.sign > label, #typed, #say').forEach((x) => x.remove())",
    see: ['make-paint', 'pointer-capture', 'event-pointer', 'html:svg-path', 'html:svg-path-q', 'html:make-svg-signature', 'css:touch-action', 'canvas-hidpi'],
    kw: '서명 사인 패드 signature pad 전자 서명 싸인 손글씨 그리기 동의서 계약서 사인 받기 SVG 저장 획 지우기',
  },
  {
    id: 'make-color-picker', name: '색 고르고 코드 보기', ko: '막대 셋으로 만드는 색', cat: 'ui', lv: 2, kind: 'make',
    easy: '색상, 채도, 밝기 막대를 밀어 색을 만들어요. 그 색을 CSS 에 적을 코드가 세 가지로 나오고, 누르면 복사돼요.',
    pro: '막대의 값 셋을 CSS 변수로 넘기고 색은 CSS 의 hsl() 이 칠해요. 막대의 바탕도 같은 변수로 그려서, 어느 쪽으로 밀면 무슨 색이 되는지 미리 보여요. hsl 을 16진수로 바꾸는 긴 셈은 하지 않아요. getComputedStyle() 로 칠해진 색을 물으면 브라우저가 rgb(52, 81, 197) 꼴로 셈해 주니, 숫자만 골라 16진수로 적어요. 복사는 막힐 수 있어서 catch 로 받아 알려요.',
    tips: ['칠한 색에 transition 을 걸면 getComputedStyle() 이 바뀌는 도중의 색을 줘요. 이 상자에는 걸지 않아요.', '채도가 0 이거나 밝기가 0 이나 100 이면 색상을 밀어도 그대로예요. 고장이 아니라 회색과 검정, 흰색이라서 그래요.', '색만 고르면 되는 칸이라면 input type="color" 하나로 돼요. 컴퓨터가 가진 고르개를 띄우고 값도 #3451c5 꼴로 줘요.'],
    html: `<form class="mixer" id="mixer">
  <div id="swatch"></div>
  <label>색상 <input type="range" name="h" max="360" value="228"></label>
  <label>채도 <input type="range" name="s" max="100" value="58"></label>
  <label>밝기 <input type="range" name="l" max="100" value="49"></label>
  <button type="button"></button>
  <button type="button"></button>
  <button type="button"></button>
  <p id="say" role="status">코드를 누르면 복사돼요.</p>
</form>`,
    css: `.mixer {
  display: grid;
  grid-template-columns: 84px 1fr;
  gap: 0 14px;
  width: 300px;
}
#swatch {
  grid-row: span 3;
  border-radius: 14px;
  background: hsl(var(--h) var(--s) var(--l));
}
.mixer label {
  display: flex;
  align-items: center;
  gap: 10px;
}
.mixer input {
  flex: 1;
  min-width: 0;
  height: 40px;
  margin: 0;
  border-radius: 12px;
  background: var(--track) center / 100% 14px no-repeat;
  appearance: none;
}
.mixer :focus-visible { outline: 3px solid #3451c6; }
[name="h"] {
  --track: linear-gradient(90deg, red, #ff0, lime, cyan, blue, #f0f, red);
}
[name="s"] { --track: linear-gradient(90deg, #888, hsl(var(--h) 100% 50%)); }
[name="l"] {
  --track: linear-gradient(90deg, #000, hsl(var(--h) var(--s) 50%), #fff);
}
.mixer input::-webkit-slider-thumb {
  width: 26px;
  height: 26px;
  border: 3px solid #fff;
  border-radius: 50%;
  background: #1b1d22;
  appearance: none;
}
.mixer input::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border: 3px solid #fff;
  background: #1b1d22;
}
.mixer button, #say { margin: 8px 0 0; }
#say, .mixer button:last-of-type { grid-column: 1 / -1; }
.mixer button {
  height: 40px;
  border: 1px solid #8a90a0;
  border-radius: 10px;
  background: #fff;
  color: #1b1d22;
  font: 14px ui-monospace, Menlo, Consolas, monospace;
}`,
    code: `const mixer = document.querySelector('#mixer');
const swatch = document.querySelector('#swatch');
const buttons = mixer.querySelectorAll('button');
const say = document.querySelector('#say');
const toHex = (n) => Number(n).toString(16).padStart(2, '0');

function render() {
  const { h, s, l } = Object.fromEntries(new FormData(mixer));
  mixer.style.cssText = \`--h: \${h}; --s: \${s}%; --l: \${l}%\`;
  const rgb = getComputedStyle(swatch).backgroundColor.match(/\\d+/g);
  const codes = [
    \`#\${rgb.map(toHex).join('')}\`,
    \`rgb(\${rgb.join(' ')})\`,
    \`hsl(\${h} \${s}% \${l}%)\`,
  ];
  buttons.forEach((button, i) => {
    button.textContent = codes[i];
  });
}

mixer.addEventListener('input', render);
buttons.forEach((button) => {
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.textContent);
      say.textContent = \`\${button.textContent} 복사했어요.\`;
    } catch {
      say.textContent = '복사가 막혀 있어요. 코드를 직접 긁어 주세요.';
    }
  });
});
render();`,
    act: "document.querySelector('#say').remove()",
    see: ['html:input-color', 'css:fn-hsl', 'get-computed-style', 'make-hex-rgb', 'make-readable-color', 'eye-dropper', 'make-copy-button', 'css:idea-custom-property'],
    kw: '컬러 피커 color picker 색상 선택기 색 고르기 팔레트 hex rgb hsl 변환 색상 코드 복사 슬라이더 채도 명도',
  },
  {
    id: 'make-emoji-picker', name: '이모지 고르기', ko: '글 사이에 끼워 넣기', cat: 'ui', lv: 3, kind: 'make',
    easy: '메모를 적다가 이모지를 눌러 커서가 있는 자리에 끼워 넣어요. ‘비’ 나 ‘바다’ 처럼 우리말로 찾을 수도 있어요.',
    pro: "넣는 일은 setRangeText(글자, 시작, 끝, 'end') 하나예요. 커서 자리에 끼우고, 골라 둔 글이 있으면 그것과 바꾸고, 커서를 넣은 글자 뒤로 옮겨 줘요. 이모지는 하나가 문자열의 한 칸에서 여러 칸까지 써서 자리를 손으로 셈하면 어긋나요. 목록에서 mousedown 을 막아 두면 눌러도 글 칸이 초점을 잃지 않아 이어서 적을 수 있어요. Tab 은 목록에 한 번만 멈추고, 그 안은 화살표 키로 다녀요.",
    tips: ['낭독기는 이모지마다 정해진 이름을 읽는데 말이 길고 낯설어요. aria-label 에 우리말을 짧게 적어 둬요.', 'setRangeText() 로 넣은 글자에는 maxlength 가 걸리지 않아요. 길이를 막으려면 넣기 전에 직접 재요.', '휴대폰 자판과 컴퓨터에는 이모지 창이 이미 있어요. 자주 쓰는 몇 개를 가까이 둘 때나 만들 까닭이 있어요.'],
    html: `<section class="memo">
  <label for="text">여행 메모</label>
  <input id="text" value="제주 도착! " autocomplete="off">
  <button id="open" aria-expanded="false" aria-controls="box"
    aria-label="이모지 고르기">😀</button>
  <div id="box" hidden>
    <input type="search" id="word" placeholder="찾기: 비, 바다"
      aria-label="이모지 찾기">
    <div id="list" role="toolbar" aria-label="이모지"></div>
    <p id="none" role="status"></p>
  </div>
</section>`,
    css: `.memo {
  display: grid;
  grid-template-columns: 1fr 48px;
  gap: 6px 8px;
  width: 304px;
}
.memo label {
  grid-column: 1 / -1;
  font-weight: 700;
}
.memo input {
  box-sizing: border-box;
  width: 100%;
  height: 44px;
  padding: 0 12px;
  border: 1px solid #8a90a0;
  border-radius: 10px;
  font: inherit;
}
.memo button {
  border: 0;
  border-radius: 10px;
  background: #ffd65a;
  font-size: 24px;
}
.memo :focus-visible { outline: 3px solid #3451c6; }
#box {
  grid-column: 1 / -1;
  padding: 8px;
  border-radius: 14px;
  background: #dbe1ff;
}
#list {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  margin-top: 6px;
}
#list button {
  height: 41px;
  padding: 0;
  background: none;
}
#list button:is(:hover, :focus-visible) { background: #fff; }
#none { margin: 0; }
#none:empty { display: none; }`,
    code: `const names = {
  '☀️': '맑음 해', '☁️': '흐림 구름', '☔': '비 우산', '⛄': '눈사람 겨울',
  '🌊': '바다 파도', '⛰️': '산 오름', '🌅': '해돋이 아침', '🌙': '달 밤',
  '✈️': '비행기 공항', '🚆': '기차 역', '🚌': '버스', '🚕': '택시',
  '🧳': '짐 가방', '📷': '사진 카메라', '🗺️': '지도 길', '🏨': '숙소 호텔',
  '😍': '반함 좋아요', '😂': '웃음', '😴': '졸림 잠', '🥶': '추위', '👍': '최고',
};
const text = document.querySelector('#text');
const open = document.querySelector('#open');
const box = document.querySelector('#box');
const word = document.querySelector('#word');
const list = document.querySelector('#list');
const none = document.querySelector('#none');
const moves = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };

function render() {
  const key = word.value.trim();
  const found = Object.keys(names).filter((face) => names[face].includes(key));
  list.replaceChildren(...found.map((face, i) => {
    const button = document.createElement('button');
    button.textContent = face;
    button.ariaLabel = names[face];
    button.tabIndex = i === 0 ? 0 : -1;
    return button;
  }));
  none.textContent = found.length ? '' : '맞는 이모지가 없어요.';
}

list.addEventListener('mousedown', (event) => event.preventDefault());
list.addEventListener('click', ({ target }) => {
  if (target === list) return;
  const { selectionStart, selectionEnd } = text;
  text.setRangeText(target.textContent, selectionStart, selectionEnd, 'end');
});
list.addEventListener('keydown', (event) => {
  const at = [...list.children].indexOf(event.target);
  const next = list.children[at + moves[event.key]];
  if (!next) return;
  event.preventDefault();
  event.target.tabIndex = -1;
  next.tabIndex = 0;
  next.focus();
});
word.addEventListener('input', render);
open.addEventListener('click', () => {
  box.hidden = !box.hidden;
  open.ariaExpanded = !box.hidden;
});
text.selectionStart = text.value.length; // 처음에는 커서가 맨 앞에 있어요
render();`,
    act: "document.querySelector('#open').click(); document.querySelectorAll('#list button')[4].click(); document.querySelectorAll('.memo > label').forEach((x) => x.remove())",
    see: ['input-selection', 'html:char-emoji', 'why-emoji-length', 'html:role-toolbar', 'key-names', 'string-includes', 'make-autocomplete', 'html:aria-expanded'],
    kw: '이모지 피커 emoji picker 이모티콘 넣기 스티커 채팅 입력창 커서 위치에 글자 넣기 setRangeText 그림 문자',
  },
  {
    id: 'make-like', name: '하트 누르기', ko: '실패하면 되돌아오는 하트', cat: 'ui', lv: 3, kind: 'make',
    easy: '누르면 하트가 바로 채워지고 숫자가 하나 늘어요. 서버에 저장하는 일은 뒤에서 하고, 실패하면 하트를 되돌리고 알려 줘요.',
    pro: '답을 기다렸다가 칠하면 누를 때마다 굼떠 보여요. 그래서 liked 를 먼저 바꿔 그리고, 서버가 아는 값은 saved 에 따로 둬요. sync() 는 둘이 같아질 때까지만 보내요. 보내는 동안 여러 번 눌러도 요청은 한 번에 하나이고, 끝에 남은 것이 이미 저장된 값과 같으면 보내지 않아요. 요청이 엇갈려 엉뚱한 값이 남을 일이 없어요. 눌린 상태는 aria-pressed 하나가 들고, 하트의 색은 CSS 가 그것을 보고 칠해요.',
    tips: ['서버에는 ‘하나 더하기’ 말고 ‘켬’ 이나 ‘끔’ 을 보내요. 같은 요청이 두 번 가도 숫자가 틀어지지 않아요.', '색만 바뀌면 색을 가려 보기 어려운 사람은 눌렀는지 몰라요. 빈 하트와 찬 하트로 모양도 다르게 해요.', '결제나 예약처럼 틀리면 큰일인 것은 먼저 바꾸지 않아요. 답을 받은 뒤에 됐다고 보여 줘요.'],
    html: `<article class="post">
  <img src="mountain.svg" alt="산 위로 뜬 해">
  <button id="like" aria-pressed="false">
    <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
      <path
        d="M12 21C5 15 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 13z"/>
    </svg>
    좋아요 <b id="count"></b>
  </button>
  <p id="say" role="status"></p>
  <label><input type="checkbox" id="broken"> 서버가 안 되는 척하기</label>
</article>`,
    css: `.post {
  width: 280px;
  border: 1px solid #d5d9e0;
  border-radius: 16px;
}
.post img {
  display: block;
  width: 100%;
  height: 130px;
  border-radius: 15px 15px 0 0;
  object-fit: cover;
}
#like {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 56px;
  padding: 0 14px;
  border: 0;
  border-radius: 0 0 15px 15px;
  background: #fff;
  color: #1b1d22;
  font: inherit;
  font-size: 18px;
}
#like:focus-visible { outline: 3px solid #b3400a; }
#like path {
  fill: none;
  stroke: #1b1d22;
  stroke-width: 2;
}
#like[aria-pressed="true"] path {
  fill: #c4223a;
  stroke: #c4223a;
}
#like[aria-pressed="true"] svg { animation: pop 0.35s; }
@keyframes pop {
  40% { scale: 1.45; }
}
@media (prefers-reduced-motion: reduce) {
  #like[aria-pressed="true"] svg { animation: none; }
}
#say {
  min-height: 1lh;
  margin: 0;
  padding: 0 14px;
  color: #c4223a;
}
.post label {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 14px;
}`,
    code: `const button = document.querySelector('#like');
const count = document.querySelector('#count');
const say = document.querySelector('#say');
const broken = document.querySelector('#broken');
const others = 128;
let liked = false; // 화면에 보이는 것
let saved = false; // 서버가 아는 것
let sending = false;

// 서버를 흉내 내요. 진짜 사이트라면 여기서 fetch 로 value 를 보내요
const send = (value) => new Promise((done, fail) => {
  setTimeout(() => (broken.checked ? fail() : done(value)), 500);
});

function render() {
  button.ariaPressed = liked;
  count.textContent = liked ? others + 1 : others;
}

async function sync() {
  if (sending) return;
  sending = true;
  while (liked !== saved) {
    try {
      saved = await send(liked);
    } catch {
      liked = saved;
      say.textContent = '저장하지 못해서 되돌렸어요.';
      render();
    }
  }
  sending = false;
}

button.addEventListener('click', () => {
  liked = !liked;
  say.textContent = '';
  render();
  sync();
});
render();`,
    act: "document.querySelector('#like').click(); await new Promise((r) => setTimeout(r, 700)); document.querySelectorAll('.post label, #say').forEach((x) => x.remove())",
    still: 1,
    see: ['html:aria-pressed', 'async-function', 'try-catch', 'css:make-btn-like', 'css:make-heart', 'while', 'make-run-queue', 'make-counter'],
    kw: '좋아요 버튼 하트 버튼 찜하기 like button heart 토글 낙관적 업데이트 optimistic 두 번 누르면 취소 좋아요 수',
  },
  {
    id: 'make-poll', name: '투표하고 결과 보기', ko: '표만큼 차오르는 줄', cat: 'ui', lv: 2, kind: 'make',
    easy: '하나를 골라 투표하면 줄마다 받은 표만큼 색이 차올라요. 마음이 바뀌면 다시 고를 수 있고, 내 표는 하나로만 세요.',
    pro: '표는 votes 에 담고 내가 고른 것은 mine 하나에 둬요. mine 이 비었으면 고르는 화면, 차 있으면 결과 화면이에요. 다시 고르기를 누르면 내 표부터 빼서 두 번 세지 않아요. 고르는 일은 라디오가 맡아서 화살표 키로 옮겨 다닐 수 있고, required 덕분에 안 고르고 누르면 브라우저가 알려 줘요. 결과를 보는 동안에는 라디오를 disabled 로 꺼요. 꺼진 칸은 required 도 보지 않아서 단추 하나로 두 일을 해요.',
    tips: ['고르자마자 결과를 내지 말고 단추를 따로 둬요. 화살표 키로 지나가기만 해도 표가 가 버려요.', '저마다 반올림하면 다 더해 99% 나 101% 가 되기도 해요. 틀린 셈이 아니니, 표의 수도 같이 적어 두면 묻지 않아요.', '한 사람이 한 표인지는 서버가 지켜요. 여기 적은 것은 새로 고치면 처음으로 돌아가요.'],
    html: `<form class="poll" id="poll">
  <fieldset>
    <legend>겨울 여행, 어디로 갈까요?</legend>
    <div id="picks"></div>
  </fieldset>
  <button id="send"></button>
  <span id="total" role="status"></span>
</form>`,
    css: `.poll { width: 300px; }
.poll fieldset {
  margin: 0;
  padding: 0;
  border: 0;
}
.poll legend {
  margin-bottom: 8px;
  padding: 0;
  font-weight: 700;
}
#picks {
  display: grid;
  gap: 6px;
}
#picks label {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 42px;
  padding: 0 14px;
  border: 1px solid #9aa5e8;
  border-radius: 12px;
  background: linear-gradient(#ffd65a 0 0) no-repeat #f4f5ff;
  background-size: var(--part, 0%) 100%;
  color: #16205e;
  transition: background-size 0.6s;
}
#picks label:has(:checked) { box-shadow: 0 0 0 2px #3451c6; }
#picks label:has(:focus-visible) { outline: 3px solid #b3400a; }
#picks input {
  margin: 0;
  accent-color: #3451c6;
}
#picks b { margin-left: auto; }
#send {
  height: 44px;
  margin: 12px 10px 0 0;
  padding: 0 20px;
  border: 0;
  border-radius: 12px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
@media (prefers-reduced-motion: reduce) {
  #picks label { transition: none; }
}`,
    code: `const poll = document.querySelector('#poll');
const send = document.querySelector('#send');
const total = document.querySelector('#total');
const votes = { 제주: 41, 강릉: 28, 부산: 19, 전주: 11 };
let mine = '';

const rows = Object.keys(votes).map((city) => {
  const label = document.createElement('label');
  const radio = document.createElement('input');
  const share = document.createElement('b');
  radio.type = 'radio';
  radio.name = 'city';
  radio.value = city;
  radio.required = true;
  label.append(radio, city, share);
  document.querySelector('#picks').append(label);
  return { city, label, radio, share };
});

function render() {
  const sum = Object.values(votes).reduce((all, n) => all + n, 0);
  for (const { city, label, radio, share } of rows) {
    const part = \`\${Math.round(votes[city] / sum * 100)}%\`;
    radio.disabled = mine !== '';
    share.textContent = mine && part;
    label.style.setProperty('--part', mine ? part : '0%');
  }
  send.textContent = mine ? '다시 고르기' : '투표하기';
  total.textContent = mine ? \`\${sum}명이 골랐어요.\` : '';
}

poll.addEventListener('submit', (event) => {
  event.preventDefault();
  if (mine) {
    votes[mine] -= 1;
    mine = '';
  } else {
    mine = poll.elements.city.value;
    votes[mine] += 1;
  }
  render();
});
render();`,
    act: 'document.querySelector(\'[value="제주"]\').click(); document.querySelector(\'#send\').click(); await new Promise((r) => setTimeout(r, 700)); document.querySelector(\'.poll legend\').style.fontSize = \'18px\'; document.querySelectorAll(\'#send, #total\').forEach((x) => x.remove())',
    see: ['html:make-poll', 'html:input-radio', 'html:attr-required', 'object-values', 'array-reduce', 'make-percent', 'css:background-size', 'make-bar-chart'],
    kw: '투표 만들기 설문 poll vote 여론조사 결과 퍼센트 막대 찬반 선택지 투표율 그래프 다시 투표',
  },
  {
    id: 'make-comments', name: '댓글 달고 지우기', ko: '이름과 때를 함께 남기기', cat: 'ui', lv: 2, kind: 'make',
    easy: '이름과 글을 적어 댓글을 남기고, 내가 쓴 것만 지워요. 쓴 때는 ‘방금’ 이나 ‘12분 전’ 처럼 보이고 시간이 가면 저절로 바뀌어요.',
    pro: '댓글은 { name, text, at } 객체를 담은 배열에 있고 화면은 그것을 보고 그려요. at 에는 ‘방금’ 이 아니라 쓴 시각의 숫자를 담아요. 보여 줄 때마다 지금과 견줘서 말로 바꾸니 틀린 말이 남지 않아요. 1분마다 도는 타이머는 목록을 새로 그리지 않고 시각만 고쳐요. 통째로 그리면 지우기 단추에 있던 초점이 사라져요. 남이 쓴 글은 textContent 로만 넣어서 <b> 나 <script> 를 적어도 글자로 보여요.',
    tips: ['여기 쓴 댓글은 이 창에만 있어요. 다른 사람에게도 보이려면 서버에 보내고, 지워도 되는 사람인지도 서버가 봐야 해요.', '이름의 첫 글자는 name[0] 말고 [...name][0] 으로 꺼내요. 🍊 같은 이모지로 시작하는 이름이 반쪽으로 깨지지 않아요.', '하루가 넘은 댓글까지 적으려면 day 와 month 도 있어야 해요. ‘얼마 전’ 만드는 셈은 따로 떼어 두면 편해요.'],
    html: `<section class="talk">
  <h2>댓글</h2>
  <ol id="list"></ol>
  <form id="form">
    <input name="who" aria-label="이름" placeholder="이름"
      required maxlength="10">
    <input name="text" aria-label="댓글" placeholder="댓글을 적어요"
      required maxlength="200" autocomplete="off">
    <button>남기기</button>
  </form>
</section>
<template id="blank">
  <li>
    <i aria-hidden="true"></i>
    <b></b>
    <time></time>
    <p></p>
    <button>지우기</button>
  </li>
</template>`,
    css: `.talk { width: 310px; }
.talk h2 {
  margin: 0;
  font-size: 18px;
}
#list {
  margin: 0;
  padding: 0;
  list-style: none;
}
#list li {
  display: grid;
  grid-template-columns: 40px auto 1fr auto;
  align-items: center;
  gap: 0 8px;
  min-height: 64px;
}
#list i {
  grid-row: span 2;
  border-radius: 50%;
  background: hsl(var(--hue) 70% 85%);
  color: #16205e;
  font-style: normal;
  font-weight: 700;
  line-height: 40px;
  text-align: center;
}
#list time { color: #555b66; }
#list p {
  grid-column: 2 / 4;
  margin: 0;
  overflow-wrap: anywhere;
}
#list button {
  grid-area: 1 / 4 / span 2;
  background: none;
  color: #c4223a;
}
#form {
  display: grid;
  grid-template-columns: 72px 1fr auto;
  gap: 6px;
}
.talk :is(input, button) {
  min-width: 0;
  height: 44px;
  padding: 0 10px;
  border: 1px solid #8a90a0;
  border-radius: 10px;
  font: inherit;
}
.talk button { border: 0; }
#form button {
  background: #3451c6;
  color: #fff;
}`,
    code: `const MINUTE = 60 * 1000;
const form = document.querySelector('#form');
const list = document.querySelector('#list');
const blank = document.querySelector('#blank').content.firstElementChild;
const rtf = new Intl.RelativeTimeFormat('ko');
const comments = [
  { name: '나래', text: '눈 와도 버스가 다녀요?', at: Date.now() - 190 * MINUTE },
  { name: '가람', text: '네, 조금 늦게 와요.', at: Date.now() - 12 * MINUTE },
];

function ago(at) {
  const minutes = Math.floor((Date.now() - at) / MINUTE);
  if (minutes < 1) return '방금';
  if (minutes < 60) return rtf.format(-minutes, 'minute');
  return rtf.format(-Math.floor(minutes / 60), 'hour');
}

function makeRow(comment) {
  const row = blank.cloneNode(true);
  const [face, name, when, text, remove] = row.children;
  face.textContent = [...comment.name][0];
  row.style.setProperty('--hue', comment.name.codePointAt(0) % 360);
  name.textContent = comment.name;
  when.dateTime = new Date(comment.at).toISOString(); // 기계가 읽는 시각
  when.textContent = ago(comment.at);
  text.textContent = comment.text;
  remove.hidden = !comment.mine;
  remove.addEventListener('click', () => {
    comments.splice(comments.indexOf(comment), 1);
    render();
    form.elements.text.focus();
  });
  return row;
}
const render = () => list.replaceChildren(...comments.map(makeRow));
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = form.elements.who.value.trim();
  const text = form.elements.text.value.trim();
  if (!name || !text) return;
  comments.push({ name, text, at: Date.now(), mine: true });
  form.elements.text.value = '';
  render();
});
setInterval(() => {
  list.querySelectorAll('time').forEach((when, i) => {
    when.textContent = ago(comments[i].at);
  });
}, MINUTE);
render();`,
    act: "const f = document.querySelector('#form'); f.elements.who.value = '봄'; f.elements.text.value = '눈길이라 장갑 챙겼어요!'; f.requestSubmit(); document.querySelectorAll('.talk h2, #form').forEach((x) => x.remove())",
    see: ['html:make-comments', 'html:make-comment-form', 'css:make-comment', 'make-time-ago', 'intl-relative-time-format', 'text-content', 'make-escape-html', 'html:time'],
    kw: '댓글 만들기 댓글창 comment 답글 후기 리뷰 남기기 몇 분 전 방금 전 작성자 삭제 방명록 게시판',
  },
  {
    id: 'make-kanban', name: '옮기는 할 일 판', ko: '칸에서 칸으로 끌기', cat: 'ui', lv: 3, kind: 'make',
    easy: '할 일 카드를 ‘하는 중’ 과 ‘다 했어요’ 칸으로 끌어 옮겨요. 톡 누르거나 화살표 키를 눌러도 옆 칸으로 가요.',
    pro: '카드가 어느 칸에 있는지는 cards 에 번호로 적고, 옮기면 번호와 화면을 같이 바꿔요. 끄는 동안에는 칸을 건드리지 않고 카드의 translate 만 바꿔요. 손을 뗀 곳에 어느 칸이 있는지는 elementsFromPoint() 로 물어요. 끌던 카드가 맨 위를 가리고 있어도 그 아래의 칸까지 모두 알려 주거든요. 끌고 나면 click 도 따라오니 moved 를 보고 넘겨요. 카드를 다른 칸에 옮겨 넣으면 초점이 풀려서 다시 줘요.',
    tips: ['카드에 touch-action: none 을 줘서 그 위에서는 손가락으로 페이지를 굴릴 수 없어요. 카드가 많으면 잡는 손잡이를 따로 둬요.', '끌어서만 옮기게 만들면 키보드나 스위치로 쓰는 사람은 아무것도 못 해요. 누르거나 키로 옮기는 길을 꼭 같이 둬요.', '여럿이 같이 쓰는 판이라면 옮긴 카드의 칸 번호만 서버에 보내요. 판을 통째로 보내면 남이 옮긴 것을 덮어써요.'],
    html: `<div class="board">
  <section><h3>할 일</h3></section>
  <section><h3>하는 중</h3></section>
  <section><h3>다 했어요</h3></section>
</div>
<p id="how">끌어서 옮겨요. 누르거나 화살표 키로도 옮겨요.</p>
<p id="say" role="status"></p>`,
    css: `.board {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  width: 316px;
}
.board section {
  min-height: 150px;
  padding: 8px 6px;
  border-radius: 12px;
  background: #dbe1ff;
  color: #16205e;
}
.board section:nth-child(2) { background: #ffe9a8; }
.board section:nth-child(3) { background: #cfe3d3; }
.board .over { box-shadow: inset 0 0 0 3px #3451c6; }
.board h3 {
  margin: 0 0 6px;
  font-size: 14px;
  text-align: center;
}
.board button {
  position: relative;
  width: 100%;
  min-height: 42px;
  margin-bottom: 6px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 1px 3px rgb(22 32 94 / 0.3);
  color: #1b1d22;
  font: inherit;
  cursor: grab;
  touch-action: none;
}
.board button:focus-visible { outline: 3px solid #3451c6; }
.board button[style*="translate"] {
  z-index: 1;
  box-shadow: 0 8px 18px rgb(22 32 94 / 0.4);
  rotate: 3deg;
}
#how, #say {
  margin: 8px 0 0;
  color: #555b66;
}`,
    code: `// 카드마다 지금 있는 칸의 번호예요
const cards = { 우산: 0, 충전기: 0, 숙소: 1, '비행기 표': 2 };
const columns = [...document.querySelectorAll('.board section')];

function makeCard(name) {
  const item = document.createElement('button');
  let from;
  let over;
  let moved = false;
  item.textContent = name;
  columns[cards[name]].append(item);
  function move(to) {
    if (!columns[to]) return;
    cards[name] = to;
    columns[to].append(item);
    item.focus();
    const title = columns[to].firstElementChild.textContent;
    document.querySelector('#say').textContent = \`\${name}: \${title}\`;
  }

  item.addEventListener('pointerdown', (event) => {
    if (event.button) return;
    item.setPointerCapture(event.pointerId);
    from = event;
    moved = false;
  });
  item.addEventListener('pointermove', ({ pointerId, clientX, clientY }) => {
    if (!item.hasPointerCapture(pointerId)) return;
    const [x, y] = [clientX - from.clientX, clientY - from.clientY];
    const under = document.elementsFromPoint(clientX, clientY);
    over = columns.findIndex((column) => under.includes(column));
    moved ||= Math.hypot(x, y) > 6; // 손이 조금 떨린 것은 누른 것이에요
    item.style.translate = moved ? \`\${x}px \${y}px\` : '';
    columns.forEach((c, i) => c.classList.toggle('over', moved && i === over));
  });
  item.addEventListener('lostpointercapture', () => {
    item.style.translate = '';
    columns[over]?.classList.remove('over');
    if (moved) move(over);
  });
  item.addEventListener('click', (event) => {
    // 끌고 나서도 click 이 와요. 키보드로 누른 것은 detail 이 0 이에요
    if (!moved || !event.detail) move((cards[name] + 1) % columns.length);
  });
  item.addEventListener('keydown', ({ key }) => {
    if (key === 'ArrowLeft') move(cards[name] - 1);
    if (key === 'ArrowRight') move(cards[name] + 1);
  });
}
Object.keys(cards).forEach(makeCard);`,
    act: "Element.prototype.setPointerCapture = () => {}; Element.prototype.hasPointerCapture = () => true; const c = document.querySelectorAll('.board button')[1], r = c.getBoundingClientRect(); const go = (t, x, y) => c.dispatchEvent(new PointerEvent(t, { clientX: r.x + 20 + x, clientY: r.y + 20 + y, pointerId: 1 })); go('pointerdown', 0, 0); go('pointermove', 84, 22); document.querySelectorAll('#how, #say').forEach((x) => x.remove())",
    see: ['css:make-kanban', 'make-drag-sort', 'pointer-capture', 'element-from-point', 'css:touch-action', 'event-pointer', 'html:role-status', 'key-names'],
    kw: '칸반 보드 kanban 할 일 관리 드래그 카드 옮기기 진행 상황 작업판 업무 보드 drag board',
  },
  {
    id: 'make-tree-view', name: '접고 펴는 폴더', ko: '화살표로 다니는 파일 나무', cat: 'ui', lv: 3, kind: 'make',
    easy: '폴더를 누르면 안에 든 것이 펴지고 다시 누르면 접혀요. 위아래 화살표로 옮겨 다니고 오른쪽과 왼쪽 화살표로 펴고 접어요.',
    pro: '폴더가 열렸는지는 aria-expanded 에만 적어요. 숨기는 일도 화살표의 방향도 CSS 가 그것을 보고 하니, 눈에 보이는 것과 낭독기가 읽는 것이 어긋나지 않아요. Tab 은 나무 전체에 한 번만 멈추게 tabIndex 를 한 줄만 0 으로 둬요. 위아래로 갈 때는 지금 보이는 줄만 모은 rows 에서 앞뒤를 골라요. 오른쪽 키는 접힌 폴더를 펴고, 펴진 폴더에서는 안으로 들어가요. 왼쪽 키는 접거나 위 폴더로 나와요.',
    tips: ['li 에는 안에 든 ul 의 글까지 들어 있어요. aria-label 에 제 이름만 적어야 낭독기가 폴더 속까지 다 읽지 않아요.', '펴고 접기만 하면 되는 목록이라면 details 를 겹쳐 써요. JS 없이 되고, 브라우저의 ‘페이지에서 찾기’ 로도 펼쳐져요.', '폴더가 수백 개면 처음부터 다 그리지 않아요. 펼 때 그 안의 줄만 만들어 넣어요.'],
    html: `<ul id="tree" role="tree" aria-label="여행 폴더">
  <li aria-label="제주 여행" aria-expanded="true">
    <span>제주 여행</span>
    <ul role="group">
      <li aria-label="사진" aria-expanded="false">
        <span>사진</span>
        <ul role="group">
          <li aria-label="바다.jpg"><span>바다.jpg</span></li>
          <li aria-label="오름.jpg"><span>오름.jpg</span></li>
        </ul>
      </li>
      <li aria-label="일정.txt"><span>일정.txt</span></li>
    </ul>
  </li>
  <li aria-label="부산 여행" aria-expanded="false">
    <span>부산 여행</span>
    <ul role="group">
      <li aria-label="기차표.pdf"><span>기차표.pdf</span></li>
    </ul>
  </li>
  <li aria-label="준비물.txt"><span>준비물.txt</span></li>
</ul>
<p id="say" role="status">폴더를 눌러 봐요.</p>`,
    css: `#tree, #tree ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
#tree {
  width: 270px;
  padding: 6px;
  border: 1px solid #d5d9e0;
  border-radius: 12px;
}
#tree ul {
  margin-left: 21px;
  border-left: 2px solid #dbe1ff;
}
#tree li { outline: none; }
#tree span {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 40px;
  padding: 0 12px;
  border-radius: 8px;
  cursor: pointer;
}
#tree span:hover { background: #f4f5ff; }
#tree [tabindex="0"] > span { background: #dbe1ff; }
#tree li:focus-visible > span { outline: 2px solid #3451c6; }
#tree span::before {
  box-sizing: border-box;
  width: 14px;
  height: 18px;
  border: 2px solid #6f7bb8;
  border-radius: 3px;
  background: #fff;
  content: '';
}
#tree [aria-expanded] > span::before {
  width: 22px;
  border: 0;
  background: #e0a100;
  clip-path: polygon(0 0, 45% 0, 55% 20%, 100% 20%, 100% 100%, 0 100%);
}
#tree [aria-expanded] > span::after {
  margin-left: auto;
  content: '›' / '';
  font-size: 22px;
}
#tree [aria-expanded="true"] > span::after { rotate: 90deg; }
#tree [aria-expanded="false"] > ul { display: none; }
#say { width: 270px; }`,
    code: `const tree = document.querySelector('#tree');
const say = document.querySelector('#say');
const items = [...tree.querySelectorAll('li')];
const up = (item) => item.parentElement.closest('li');
// 위 폴더의 이름부터 차례로 이어 적어요
const pathOf = (item) => (
  up(item) ? \`\${pathOf(up(item))} / \${item.ariaLabel}\` : item.ariaLabel
);

function go(item) {
  if (!item) return;
  tree.querySelector('[tabindex="0"]').tabIndex = -1;
  item.tabIndex = 0;
  item.focus();
  say.textContent = pathOf(item);
}

// 파일에는 aria-expanded 가 없어서 null 이에요
function toggle(item) {
  if (item.ariaExpanded) item.ariaExpanded = item.ariaExpanded === 'false';
}

tree.addEventListener('click', ({ target }) => {
  if (target === tree) return;
  go(target.closest('li'));
  toggle(target.closest('li'));
});
tree.addEventListener('keydown', (event) => {
  const item = event.target;
  const open = item.ariaExpanded;
  const rows = items.filter((row) => row.offsetParent);
  const at = rows.indexOf(item);
  if (event.key === 'ArrowDown') go(rows[at + 1]);
  else if (event.key === 'ArrowUp') go(rows[at - 1]);
  else if (event.key === 'Home') go(rows[0]);
  else if (event.key === 'End') go(rows.at(-1));
  else if (event.key === 'Enter' || event.key === ' ') toggle(item);
  else if (event.key === 'ArrowRight' && open === 'true') go(rows[at + 1]);
  else if (event.key === 'ArrowRight') toggle(item);
  else if (event.key === 'ArrowLeft' && open === 'true') toggle(item);
  else if (event.key === 'ArrowLeft') go(up(item));
  else return;
  event.preventDefault();
});
items.forEach((item, i) => {
  item.role = 'treeitem';
  item.tabIndex = i === 0 ? 0 : -1;
});`,
    act: "document.querySelectorAll('#tree li')[4].remove(); document.querySelectorAll('#tree li')[1].querySelector('span').click(); document.querySelectorAll('#tree > li')[2].remove(); document.querySelector('#say').remove()",
    see: ['html:role-tree', 'html:aria-expanded', 'html:details', 'key-names', 'closest', 'event-delegation', 'make-accordion'],
    kw: '트리 뷰 tree view 폴더 구조 파일 탐색기 디렉터리 접기 펼치기 계층 메뉴 하위 메뉴 트리 메뉴 화살표 키',
  },
  {
    id: 'make-split-view', name: '끌어서 나누는 두 칸', ko: '가운데 막대로 너비 정하기', cat: 'ui', lv: 3, kind: 'make',
    easy: '가운데 막대를 끌어 왼쪽과 오른쪽 칸의 너비를 정해요. 화살표 키로도 되고, 두 번 누르면 반반으로 돌아와요.',
    pro: '왼쪽 칸이 몇 % 인지를 left 에 담고, 그 값을 --left 로 넘기면 그리드가 두 칸을 나눠요. 막대를 누르면 setPointerCapture() 로 포인터를 붙잡아서, 빨리 끌다가 막대를 벗어나도 놓치지 않아요. 누른 자리가 막대의 어디쯤인지도 grab 에 적어 둬요. 안 그러면 처음 끌 때 막대가 손끝으로 툭 뛰어요. 막대는 초점을 받는 role="separator" 라서 aria-valuenow 로 지금 자리를 알려요.',
    tips: ['왼쪽과 오른쪽에 남길 너비를 꼭 정해 둬요. 0 까지 밀리면 칸이 사라지고 막대를 다시 찾기 어려워요.', '칸 안에 iframe 이 있으면 끄는 동안 그쪽이 포인터를 가져가요. 여기처럼 setPointerCapture() 로 붙잡으면 빼앗기지 않아요.', '정한 너비를 localStorage 에 담아 두면 다음에 열 때도 그대로예요. 끄는 내내 말고 손을 뗄 때 한 번만 담아요.'],
    html: `<div class="split" id="split">
  <pre id="source">&lt;h1&gt;제주&lt;/h1&gt;
&lt;p&gt;
  14도, 맑음
&lt;/p&gt;</pre>
  <div id="bar" role="separator" tabindex="0" aria-label="코드 칸 너비"
    aria-controls="source" aria-orientation="vertical"
    aria-valuemin="20" aria-valuemax="80"></div>
  <div class="result">
    <h1>제주</h1>
    <p>14도, 맑음</p>
  </div>
</div>
<p>가운데 막대를 끌거나 화살표 키로 밀어요.</p>`,
    css: `.split {
  display: grid;
  grid-template-columns: var(--left) 12px 1fr;
  width: 310px;
  height: 170px;
  border-radius: 14px;
  box-shadow: 0 0 0 1px #8a90a0;
  overflow: hidden;
}
#source {
  margin: 0;
  padding: 14px;
  background: #16205e;
  color: #dbe1ff;
  font: 14px/1.7 ui-monospace, Menlo, Consolas, monospace;
  overflow: auto;
}
.result {
  padding: 14px;
  background: #f4f5ff;
  color: #1b1d22;
  overflow: auto;
}
.result h1 {
  margin: 0;
  font-size: 28px;
}
.result p { margin: 0; }
#bar {
  position: relative;
  background: #ffd65a;
  cursor: col-resize;
  touch-action: none;
  user-select: none;
}
#bar:focus-visible {
  background: #b3400a;
  outline: none;
}
#bar::before {
  position: absolute;
  inset: 0 -14px;
  content: '';
}
#bar::after {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 4px;
  height: 34px;
  border-radius: 2px;
  background: #16205e;
  content: '';
  translate: -50% -50%;
}
#bar:focus-visible::after { background: #fff; }`,
    code: `const split = document.querySelector('#split');
const bar = document.querySelector('#bar');
let left = 50;
let grab = 0;

function render(next) {
  left = Math.min(80, Math.max(20, next));
  split.style.setProperty('--left', \`\${left}%\`);
  bar.ariaValueNow = Math.round(left);
}

bar.addEventListener('pointerdown', (event) => {
  if (event.button) return;
  bar.setPointerCapture(event.pointerId);
  grab = event.clientX - bar.getBoundingClientRect().x;
});
bar.addEventListener('pointermove', (event) => {
  if (!bar.hasPointerCapture(event.pointerId)) return;
  const { x, width } = split.getBoundingClientRect();
  render((event.clientX - grab - x) / width * 100);
});
bar.addEventListener('dblclick', () => render(50));
bar.addEventListener('keydown', (event) => {
  const next = {
    ArrowLeft: left - 5,
    ArrowRight: left + 5,
    Home: 20,
    End: 80,
  }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  render(next);
});
render(left);`,
    see: ['pointer-capture', 'html:role-separator', 'html:aria-valuenow', 'css:cursor-col-resize', 'css:touch-action', 'get-bounding-client-rect', 'make-before-after', 'css:make-split'],
    kw: '스플릿 뷰 split view 화면 분할 리사이저 resizer 크기 조절 바 패널 너비 조절 드래그 두 칸 나누기 splitter',
  },
  {
    id: 'make-command', name: '명령 찾기 창', ko: 'Ctrl K 로 바로 하기', cat: 'ui', lv: 3, kind: 'make',
    easy: 'Ctrl + K 나 ⌘K 를 누르면 창이 떠요. 하고 싶은 일을 몇 글자 적고 Enter 를 누르면, 메뉴를 뒤지지 않고 바로 해요.',
    pro: "할 일은 이름과 함수를 짝지은 commands 에 모아요. 창에 뜰 이름도 실행할 함수도 여기서 나와서, 하나만 더 적으면 명령이 늘어요. 초점은 내내 적는 칸에 있고, 가리키는 줄은 aria-activedescendant 로 알려요. 견줄 때는 normalize('NFKD') 로 한글을 자모로 풀고 끝의 받침을 떼요. ‘보기’ 를 치다 보면 ‘복’ 을 거쳐 가는데, 그때 목록이 텅 비지 않아요. 띄어쓰기도 지우니 붙여 적어도 찾아요.",
    tips: ['메뉴를 없애고 이것만 두지는 않아요. 이름을 아는 사람에게는 지름길이지만, 처음 온 사람은 무엇을 할 수 있는지부터 봐야 해요.', '한글 자판에서는 key 가 ㅏ 로 오기도 해요. 그래서 K 를 눌렀는지는 키의 자리인 code 로 봐요.', '지우기처럼 되돌릴 수 없는 명령은 Enter 한 번에 끝내지 않아요. 한 번 더 묻는 창을 거치게 해요.'],
    html: `<button id="open" aria-keyshortcuts="Control+K Meta+K">
  할 일 찾기 <kbd>Ctrl K</kbd>
</button>
<p id="say" role="status">맥에서는 ⌘K 예요.</p>
<dialog id="palette" aria-label="할 일 찾기">
  <input id="word" role="combobox" aria-controls="list"
    aria-expanded="true" aria-autocomplete="list" aria-label="할 일"
    placeholder="무엇을 할까요?" autocomplete="off">
  <ul id="list" role="listbox" aria-label="할 수 있는 일"></ul>
</dialog>`,
    css: `.night {
  background: #16205e;
  color: #fff;
}
#open {
  height: 44px;
  padding: 0 14px;
  border: 1px solid #8a90a0;
  border-radius: 10px;
  background: #fff;
  font: inherit;
}
kbd {
  margin-left: 24px;
  padding: 2px 6px;
  border-radius: 5px;
  background: #dbe1ff;
  color: #16205e;
  font-size: 13px;
}
#palette {
  width: 290px;
  margin-top: 40px;
  padding: 0;
  border: 0;
  border-radius: 14px;
  background: #26337f;
  color: #fff;
}
#palette::backdrop { background: rgb(22 32 94 / 0.5); }
#word {
  box-sizing: border-box;
  width: 100%;
  height: 52px;
  padding: 0 16px;
  border: 0;
  border-bottom: 1px solid #6f7bb8;
  background: none;
  color: #fff;
  font: 17px system-ui, sans-serif;
  outline: none;
}
#word::placeholder { color: #c3ccf5; }
#list {
  margin: 0;
  padding: 6px;
  list-style: none;
}
#list li, #list:empty::before {
  display: flex;
  justify-content: space-between;
  padding: 9px 10px;
  border-radius: 8px;
}
#list [aria-selected="true"] {
  background: #ffd65a;
  color: #16205e;
}
#list [aria-selected="true"]::after { content: 'Enter' / ''; }
#list:empty::before { content: '맞는 것이 없어요.'; }`,
    code: `const palette = document.querySelector('#palette');
const word = document.querySelector('#word');
const list = document.querySelector('#list');
const say = document.querySelector('#say');
const commands = {
  '오늘 날씨 보기': () => say.replaceChildren('서울은 3도, 맑아요.'),
  '준비물 보기': () => say.replaceChildren('우산과 충전기를 챙겨요.'),
  '새 여행 만들기': () => say.replaceChildren('새 여행을 만들었어요.'),
  '어둡게 보기': () => document.body.classList.toggle('night'),
};
let now = 0;

const rows = Object.entries(commands).map(([name, run], i) => {
  const row = document.createElement('li');
  row.id = \`row-\${i}\`;
  row.role = 'option';
  row.textContent = name;
  row.addEventListener('click', () => palette.close());
  row.addEventListener('click', run);
  return row;
});
const flat = (text) => text.normalize('NFKD').replaceAll(' ', '');

function render(to) {
  // ‘보기’ 를 치는 도중의 ‘복’ 으로도 찾게 끝의 받침을 떼요
  const key = flat(word.value).replace(/[\\u11a8-\\u11c2]$/, '');
  const found = rows.filter((row) => flat(row.textContent).includes(key));
  now = (to + found.length) % found.length || 0;
  for (const row of rows) row.ariaSelected = row === found[now];
  list.replaceChildren(...found);
  word.setAttribute('aria-activedescendant', found[now]?.id ?? '');
}

function open() {
  word.value = '';
  render(0);
  if (!palette.open) palette.showModal();
}

document.querySelector('#open').addEventListener('click', open);
word.addEventListener('input', () => render(0));
addEventListener('keydown', (event) => {
  const way = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  if (event.code === 'KeyK' && (event.ctrlKey || event.metaKey)) open();
  else if (!palette.open || event.isComposing) return;
  else if (way) render(now + way);
  else if (event.key === 'Enter') list.children[now]?.click();
  else return;
  event.preventDefault();
});`,
    act: "document.querySelector('#open').click(); const i = document.querySelector('#word'); i.value = '보기'; i.dispatchEvent(new Event('input')); i.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true })); document.querySelectorAll('#open, #say').forEach((x) => x.remove())",
    see: ['make-shortcut', 'make-modal', 'make-autocomplete', 'string-normalize', 'html:aria-activedescendant', 'html:aria-keyshortcuts', 'key-modifiers', 'dialog-show-modal'],
    kw: '커맨드 팔레트 command palette 단축키 메뉴 빠른 실행 검색 명령어 창 ctrl k cmd k 빠른 찾기 바로 가기',
  },
  {
    id: 'make-confirm', name: '한 번 더 묻는 창', ko: '답을 기다렸다가 지우기', cat: 'ui', lv: 2, kind: 'make',
    easy: '지우기를 누르면 바로 지우지 않고 정말인지 물어요. ‘지우기’ 를 눌러야만 지우고, 그만두거나 Esc 로 닫으면 그대로 둬요.',
    pro: 'ask() 는 창을 띄우고 답이 올 때 끝나는 프로미스를 돌려줘요. 그래서 쓰는 쪽은 if (await ask(…)) 한 줄이면 되고, 창 하나를 여러 곳에서 물음만 바꿔 써요. 어떻게 닫혔는지는 returnValue 로 알아요. 이 값은 창을 닫아도 남아 있어서, 사파리와 파이어폭스에서는 한 번 지운 뒤 다음 창을 Esc 로 닫아도 앞의 yes 가 읽혀요. 안 지우려던 것이 지워지니 열기 전에 꼭 비워요. confirm() 과 달리 페이지를 멈추지 않고 단추의 글도 정할 수 있어요.',
    tips: ['단추에 ‘예’ 와 ‘아니요’ 대신 ‘지우기’ 처럼 할 일을 적어요. 물음을 안 읽은 사람도 무엇을 누르는지 알아요.', '처음 초점은 그만두기에 둬요. 창이 뜨는 순간 무심코 누른 Enter 로 지워지지 않아요.', '물음이 잦으면 읽지 않고 누르게 돼요. 되돌릴 수 있는 일이면 묻지 말고 되돌리기를 줘요.'],
    html: `<ul id="trips"></ul>
<p id="say" role="status"></p>
<dialog id="box" role="alertdialog" aria-labelledby="ask"
  aria-describedby="more">
  <form method="dialog">
    <h2 id="ask"></h2>
    <p id="more"></p>
    <button value="no" autofocus>그만두기</button>
    <button value="yes" id="yes"></button>
  </form>
</dialog>`,
    css: `#trips {
  width: 290px;
  margin: 0;
  padding: 0;
  list-style: none;
}
#trips li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 52px;
  border-bottom: 1px solid #d5d9e0;
}
#trips button {
  height: 40px;
  padding: 0 10px;
  border: 0;
  background: none;
  color: #c4223a;
  font: inherit;
}
#box {
  box-sizing: border-box;
  width: 290px;
  padding: 22px 20px 18px;
  border: 0;
  border-top: 8px solid #c4223a;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 10px 40px rgb(22 32 94 / 0.35);
}
#box::backdrop { background: rgb(22 32 94 / 0.5); }
#box form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
#box :is(h2, p) {
  grid-column: 1 / -1;
  margin: 0;
}
#box h2 { font-size: 19px; }
#box p { margin-bottom: 10px; }
#box button {
  height: 46px;
  border: 0;
  border-radius: 10px;
  background: #e8eaef;
  color: #1b1d22;
  font: inherit;
  font-weight: 700;
}
#box #yes {
  background: #c4223a;
  color: #fff;
}
#box button:focus-visible {
  outline: 3px solid #3451c6;
  outline-offset: 2px;
}`,
    code: `const box = document.querySelector('#box');
const trips = document.querySelector('#trips');
const say = document.querySelector('#say');

function ask(question, more, yes) {
  box.querySelector('#ask').textContent = question;
  box.querySelector('#more').textContent = more;
  box.querySelector('#yes').textContent = yes;
  box.returnValue = ''; // 앞에서 고른 답이 남아 있어요
  box.showModal();
  return new Promise((done) => {
    const answer = () => done(box.returnValue === 'yes');
    box.addEventListener('close', answer, { once: true });
  });
}

async function remove(name, row) {
  const more = '사진과 메모도 함께 사라져요.';
  if (!await ask(\`‘\${name}’ 을 지울까요?\`, more, '지우기')) return;
  const next = row.nextElementSibling ?? row.previousElementSibling;
  row.remove();
  say.textContent = \`\${name}을 지웠어요.\`;
  next?.querySelector('button').focus();
}

for (const name of ['제주 여행', '부산 여행', '강릉 여행']) {
  const row = document.createElement('li');
  const button = document.createElement('button');
  button.textContent = '지우기';
  button.ariaLabel = \`\${name} 지우기\`;
  button.addEventListener('click', () => remove(name, row));
  row.append(name, button);
  trips.append(row);
}`,
    act: "document.querySelector('#trips button').click(); document.querySelectorAll('#trips, #say').forEach((x) => x.remove())",
    see: ['vs-confirm-dialog', 'make-modal', 'dialog-return-value', 'promise', 'await', 'html:role-alertdialog', 'make-undo', 'event-dialog-close'],
    kw: '확인 창 confirm 삭제 확인 정말 지울까요 경고창 모달 확인 취소 alert 대신 다이얼로그 예 아니요 확인취소창',
  },
  {
    id: 'make-autosave', name: '쓰는 대로 저장', ko: '손을 멈추면 적어 두기', cat: 'ui', lv: 2, kind: 'make',
    easy: '일기를 적다가 손을 멈추면 저절로 저장돼요. 창을 닫았다가 다시 열어도 적던 글이 그대로 있어요.',
    pro: '글자마다 저장하면 바쁘기만 해서, 0.8초 동안 더 안 적으면 저장해요. 그런데 쉬지 않고 적는 사람은 끝까지 저장되지 않아요. 그래서 기다릴 시간을 ‘0.8초’ 와 ‘마지막 저장에서 10초가 될 때까지’ 가운데 짧은 쪽으로 잡아요. 탭을 옮기거나 닫을 때는 visibilitychange 가 와요. 이때 기다리던 것을 바로 저장해야 마지막 한 줄을 잃지 않아요. 저장소가 꽉 차면 setItem() 이 오류를 내니 catch 로 받아 알려요.',
    tips: ['localStorage 는 이 브라우저에만 있어요. 다른 기기에서도 이어 쓰게 하려면 같은 자리에서 서버에도 보내요.', '두 탭에서 같은 글을 열면 나중에 저장한 쪽이 앞의 것을 덮어써요. storage 이벤트로 다른 탭의 변화를 알 수 있어요.', '비밀번호나 카드 번호가 든 칸은 이렇게 담지 않아요. 같은 컴퓨터를 쓰는 사람이 꺼내 볼 수 있어요.'],
    html: `<section class="note">
  <label for="text">여행 일기</label>
  <span id="state" role="status"></span>
  <textarea id="text" rows="4" placeholder="오늘 본 것을 적어요."></textarea>
  <button id="clear">새 일기</button>
</section>`,
    css: `.note {
  display: grid;
  grid-template-columns: auto 1fr;
  width: 300px;
  border-radius: 14px;
  background: #fff8e1;
  box-shadow: 0 2px 10px rgb(22 32 94 / 0.25);
  color: #1b1d22;
}
.note label {
  padding: 10px 0 6px 40px;
  font-weight: 700;
}
#state {
  padding: 10px 14px 6px 0;
  color: #3d6248;
  text-align: right;
}
#text {
  grid-column: 1 / -1;
  padding: 0 14px 0 40px;
  border: 0;
  background: repeating-linear-gradient(#0000 0 31px, #d9cfae 31px 32px);
  background-attachment: local;
  color: inherit;
  font: 16px/32px system-ui, sans-serif;
  resize: none;
}
.note:has(#text:focus-visible) { outline: 3px solid #3451c6; }
#text:focus-visible { outline: none; }
#clear {
  grid-column: 1 / -1;
  justify-self: end;
  height: 44px;
  padding: 0 14px;
  border: 0;
  border-radius: 10px;
  background: none;
  color: #b3400a;
  font: inherit;
}`,
    code: `const text = document.querySelector('#text');
const state = document.querySelector('#state');
const clock = new Intl.DateTimeFormat('ko', { timeStyle: 'short' });
let timer;
let saved = Date.now();

function save() {
  clearTimeout(timer);
  timer = undefined;
  saved = Date.now();
  try {
    localStorage.setItem('diary', text.value);
    state.textContent = \`✓ \${clock.format(saved)} 저장\`;
  } catch {
    state.textContent = '저장할 자리가 없어요.';
  }
}

text.addEventListener('input', () => {
  state.textContent = '적는 중…';
  clearTimeout(timer);
  // 쉬지 않고 적어도 10초에 한 번은 저장해요
  timer = setTimeout(save, Math.min(800, saved + 10000 - Date.now()));
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && timer) save();
});
document.querySelector('#clear').addEventListener('click', () => {
  text.value = '';
  save();
  text.focus();
});

text.value = localStorage.getItem('diary') ?? '';
if (text.value) state.textContent = '적던 글을 꺼냈어요.';`,
    act: "const t = document.querySelector('#text'); t.value = '눈 덮인 오름에 올랐다.\\n바람이 세서 모자를 꼭 잡았다.'; save()",
    see: ['local-storage', 'debounce', 'event-visibility', 'event-storage', 'try-catch', 'make-shortcut', 'make-leave-warning', 'make-storage'],
    kw: '자동 저장 오토세이브 autosave 임시 저장 초안 draft 글 날아감 새로고침 복구 입력 내용 유지 저장됨 표시',
  },
  {
    id: 'make-leave-warning', name: '안 저장하고 나갈 때', ko: '떠나기 전에 붙잡기', cat: 'ui', lv: 3, kind: 'make',
    easy: '메모를 고치고 저장하지 않은 채 나가려고 하면 붙잡아요. 저장하고 나갈지, 그냥 나갈지, 계속 쓸지 골라요.',
    pro: '나가는 길은 둘이라 막는 법도 둘이에요. 화면 안의 단추로 나갈 때는 내가 만든 창을 띄워요. 탭을 닫거나 새로 고칠 때는 beforeunload 에서 preventDefault() 를 부르는 것뿐이고, 창과 글은 브라우저가 정해요. 저장할 것이 있는지는 따로 적어 두지 않고 칸의 글과 saved 가 같은지로 알아요. 그래서 고쳤다가 도로 되돌리면 묻지 않아요. 지킬 것이 있을 때만 리스너를 걸고 저장하면 떼요. 같은 함수는 여러 번 걸어도 하나예요.',
    tips: ['한 번도 누르거나 적지 않은 페이지에서는 브라우저가 묻지 않아요. 시험할 때는 칸을 눌러 글을 고친 다음 닫아 봐요.', '휴대폰에서 앱을 밀어 닫으면 beforeunload 가 안 올 때가 많아요. 꼭 지킬 글은 적는 동안 저장해 둬요.', '단추를 누를 때마다 묻는 창은 귀찮아요. 바뀐 것이 없으면 조용히 보내 줘요.'],
    html: `<section id="edit">
  <button id="back">‹ 목록</button>
  <label for="memo">제주 여행 메모</label>
  <textarea id="memo" rows="3">첫날은 바닷길을 걸어요.</textarea>
  <button id="save">저장</button>
  <b id="state" role="status"></b>
</section>
<section id="list" hidden>
  <p>메모 목록이에요.</p>
  <button id="open">제주 여행 메모 열기</button>
</section>
<dialog id="ask" aria-labelledby="title">
  <form method="dialog">
    <h2 id="title">저장하지 않은 글이 있어요</h2>
    <button value="save">저장하고 나가기</button>
    <button value="drop">그냥 나가기</button>
    <button autofocus>계속 쓰기</button>
  </form>
</dialog>`,
    css: `#edit, #list { width: 290px; }
#edit label {
  display: block;
  margin: 8px 0 4px;
  font-weight: 700;
}
#memo {
  box-sizing: border-box;
  width: 100%;
  margin-bottom: 8px;
  padding: 10px 12px;
  border: 1px solid #8a90a0;
  border-radius: 10px;
  font: inherit;
}
button {
  height: 44px;
  padding: 0 16px;
  border: 0;
  border-radius: 10px;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
  font-weight: 700;
}
#state {
  margin-left: 8px;
  color: #3d6248;
}
#state.dirty {
  padding: 4px 10px;
  border-radius: 14px;
  background: #ffd65a;
  color: #16205e;
}
#ask {
  box-sizing: border-box;
  width: 270px;
  padding: 20px;
  border: 3px solid #ffd65a;
  border-radius: 16px;
  color: #1b1d22;
}
#ask::backdrop { background: rgb(22 32 94 / 0.5); }
#ask form {
  display: grid;
  gap: 8px;
}
#ask h2 {
  margin: 0 0 4px;
  font-size: 18px;
}
#ask [value="save"] {
  background: #3451c6;
  color: #fff;
}
#ask [value="drop"] { color: #c4223a; }
#ask button:focus-visible { outline: 3px solid #b3400a; }`,
    code: `const edit = document.querySelector('#edit');
const list = document.querySelector('#list');
const memo = document.querySelector('#memo');
const state = document.querySelector('#state');
const ask = document.querySelector('#ask');
let saved = memo.value;

const isDirty = () => memo.value !== saved;
const hold = (event) => event.preventDefault();

function render() {
  const dirty = isDirty();
  state.textContent = dirty ? '저장 안 됨' : '저장됨';
  state.classList.toggle('dirty', dirty);
  // 지킬 것이 있을 때만 떠나는 길을 막아요
  if (dirty) addEventListener('beforeunload', hold);
  else removeEventListener('beforeunload', hold);
}

function save() {
  saved = memo.value;
  render();
}

function show(editing) {
  edit.hidden = !editing;
  list.hidden = editing;
}

memo.addEventListener('input', render);
document.querySelector('#save').addEventListener('click', save);
document.querySelector('#open').addEventListener('click', () => show(true));
document.querySelector('#back').addEventListener('click', () => {
  if (!isDirty()) return show(false);
  ask.returnValue = '';
  ask.showModal();
});
ask.addEventListener('close', () => {
  // 계속 쓰기나 Esc 로 닫으면 빈 글이에요
  if (!ask.returnValue) return memo.focus();
  if (ask.returnValue === 'drop') memo.value = saved;
  save();
  show(false);
});
render();`,
    act: "const m = document.querySelector('#memo'); m.value = '첫날은 오름에 올라요.'; m.dispatchEvent(new Event('input')); document.querySelector('#back').click(); document.querySelectorAll('#edit > :not(#state), #list').forEach((x) => x.remove())",
    see: ['event-beforeunload', 'make-autosave', 'make-confirm', 'dialog-return-value', 'add-event-listener', 'remove-event-listener', 'event-visibility', 'make-shortcut'],
    kw: '페이지 나가기 경고 저장하지 않은 변경 사항 beforeunload 뒤로 가기 막기 새로고침 경고 창 닫기 막기 작성 중 이탈 방지',
  },
  {
    id: 'make-wizard', name: '한 단계씩 적는 폼', ko: '앞뒤로 넘기고 끝에 확인', cat: 'ui', lv: 3, kind: 'make',
    easy: '긴 폼을 세 단계로 나눠 한 번에 하나씩 물어요. 빠진 것이 있으면 넘어가지 않고, 앞으로 돌아가도 적은 것은 그대로예요.',
    pro: '폼은 처음부터 끝까지 하나이고 단계마다 fieldset 이에요. 넘길 때는 숨기기만 해서 적은 값이 남아요. 브라우저의 검사를 그냥 두면 숨은 단계의 빈칸까지 보다가 보내기가 막혀요. 그래서 novalidate 로 끄고, 지금 단계의 칸만 reportValidity() 로 봐요. every() 는 첫 번째로 틀린 칸에서 멈추니 그 칸에만 말풍선이 떠요. 다음 단추가 보내기 단추라서 Enter 로도 넘어가요. 넘긴 뒤에는 새 fieldset 에 초점을 줘서 낭독기가 그 제목을 읽어요.',
    tips: ['단계는 셋에서 다섯이 좋아요. 물을 것이 네댓 개뿐이면 나누지 말고 한 화면에 다 보여 줘요. 이 예시는 짜임이 잘 보이게 칸을 하나씩만 넣었어요.', '뒤로 가기를 누르면 폼 전체를 떠나 버려요. 단계마다 history.pushState() 를 쌓고 popstate 에서 go() 를 불러요.', '마지막에는 보내기 전에 적은 것을 다 보여 줘요. 고치고 싶으면 앞 단계로 돌아가면 돼요.'],
    html: `<form class="wizard" id="form" novalidate>
  <ol id="steps">
    <li>어디로</li>
    <li>언제</li>
    <li>확인</li>
  </ol>
  <fieldset tabindex="-1">
    <legend>어디로 가나요?</legend>
    <label>도시 <input name="city" required></label>
  </fieldset>
  <fieldset tabindex="-1">
    <legend>언제 가나요?</legend>
    <label>떠나는 날 <input type="date" name="day" required></label>
  </fieldset>
  <fieldset tabindex="-1">
    <legend>이대로 만들까요?</legend>
    <p id="sum"></p>
  </fieldset>
  <button type="button" id="back">이전</button>
  <button id="next"></button>
  <p id="say" role="status"></p>
</form>`,
    css: `.wizard { width: 300px; }
#steps {
  display: flex;
  margin: 0 0 16px;
  padding: 0;
  list-style: none;
  counter-reset: step;
}
#steps li {
  position: relative;
  flex: 1;
  color: #555b66;
  counter-increment: step;
  text-align: center;
}
#steps li::before {
  display: block;
  width: 32px;
  margin: 0 auto 2px;
  border-radius: 50%;
  background: #dbe1ff;
  color: #16205e;
  content: counter(step);
  font-weight: 700;
  line-height: 32px;
}
#steps .done::before { content: '✓' / '마침'; }

.wizard fieldset {
  min-height: 100px;
  margin: 0 0 12px;
  padding: 0;
  border: 0;
  outline: none;
}
.wizard legend {
  padding: 0;
  font-size: 19px;
  font-weight: 700;
}
.wizard :is(input, button) {
  box-sizing: border-box;
  height: 46px;
  padding: 0 14px;
  border: 1px solid #8a90a0;
  border-radius: 10px;
  font: inherit;
}
.wizard input { width: 100%; }
/* 이전 단추가 있든 없든 다음 단추는 늘 같은 자리예요 */
#next { float: right; }
#say { clear: both; }
.wizard button {
  width: 100px;
  border: 0;
  background: #dbe1ff;
  color: #16205e;
  font-weight: 700;
}
#next, #steps [aria-current]::before {
  background: #3451c6;
  color: #fff;
}`,
    code: `const form = document.querySelector('#form');
const steps = [...form.querySelectorAll('fieldset')];
const marks = document.querySelectorAll('#steps li');
const back = document.querySelector('#back');
const next = document.querySelector('#next');
const say = document.querySelector('#say');
let now = 0;

function render() {
  const last = now === steps.length - 1;
  const { city, day } = Object.fromEntries(new FormData(form));
  steps.forEach((step, i) => {
    step.hidden = i !== now;
    marks[i].ariaCurrent = i === now ? 'step' : null;
    marks[i].classList.toggle('done', i < now);
  });
  document.querySelector('#sum').textContent = \`\${day}, \${city} 여행\`;
  back.hidden = now === 0;
  next.textContent = last ? '만들기' : '다음';
}

function go(to) {
  now = to;
  say.textContent = '';
  render();
  steps[now].focus();
  // 두 번 누른 것이 확인 단계까지 넘기지 않게 잠깐 막아요
  next.disabled = true;
  setTimeout(() => { next.disabled = false; }, 400);
}

back.addEventListener('click', () => go(now - 1));
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = [...steps[now].elements];
  // 빈칸만 적은 것도 안 적은 것으로 봐요
  for (const field of fields) field.value = field.value.trim();
  if (!fields.every((field) => field.reportValidity())) return;
  if (now < steps.length - 1) return go(now + 1);
  const city = form.elements.city.value;
  form.reset();
  go(0);
  say.textContent = \`\${city} 여행을 만들었어요.\`;
});
render();`,
    act: "const f = document.querySelector('#form'); f.elements.city.value = '제주'; f.requestSubmit(); f.elements.day.value = '2027-01-09'",
    see: ['html:fieldset', 'css:make-stepper', 'html:attr-novalidate', 'constraint-validation', 'html:aria-current', 'form-data', 'event-submit', 'make-validate'],
    kw: '단계별 폼 멀티 스텝 multi step wizard 마법사 회원 가입 단계 다음 이전 버튼 설문 진행 단계 예약 폼',
  },
  {
    id: 'make-pack-progress', name: '챙긴 만큼 차는 가방', ko: '다음에 열어도 그대로', cat: 'ui', lv: 2, kind: 'make',
    easy: '준비물을 하나 챙길 때마다 가방이 그만큼 차올라요. 다 채우면 색이 바뀌고, 창을 닫았다 열어도 챙긴 것이 남아 있어요.',
    pro: '챙긴 것은 이름을 담은 Set 하나에 있고, 가방의 높이와 글은 그것을 보고 그려요. Set 은 같은 것을 두 번 담지 않아서 여러 번 눌러도 수가 어긋나지 않아요. 수는 packed.size 로 세지 않고 목록에 있는 것 가운데 몇 개인지 세요. 나중에 목록에서 뺀 물건이 저장된 채로 남아 있어도 다섯 가운데 여섯이 되지 않아요. Set 은 JSON 으로 바꾸면 {} 가 되어서, 배열로 펼쳐서 담아요.',
    tips: ['가방의 높이만 보고는 몇 개가 남았는지 모르니 ‘3 / 5’ 처럼 수도 같이 적어요.', 'role="progressbar" 에는 aria-valuenow 와 aria-valuemax 를 같이 적어요. 빠지면 얼마나 됐는지 읽어 주지 못해요.', '다음 여행을 위해 모두 비우는 단추를 둬요. 하나씩 지우게 하면 다시 안 쓰게 돼요.'],
    html: `<section class="pack">
  <div id="bag" role="progressbar" aria-label="챙긴 것" aria-valuemin="0">
    <b id="rate"></b>
  </div>
  <div id="list"></div>
  <span id="say" role="status"></span>
  <button id="clear">모두 비우기</button>
</section>`,
    css: `.pack {
  display: grid;
  grid-template-columns: 136px 1fr;
  gap: 0 24px;
  align-items: center;
  width: 300px;
}
#bag {
  --fill: #ffd65a;
  display: grid;
  place-items: center;
  position: relative;
  height: 128px;
  margin-top: 26px;
  border: 4px solid #16205e;
  border-radius: 18px;
  background: linear-gradient(var(--fill) 0 0) no-repeat bottom #f4f5ff;
  background-size: 100% var(--part);
  color: #16205e;
  font-size: 30px;
  transition: background-size 0.4s;
}
#bag::before {
  position: absolute;
  bottom: 100%;
  width: 44px;
  height: 18px;
  border: 5px solid #16205e;
  border-bottom: 0;
  border-radius: 12px 12px 0 0;
  content: '';
}
#bag.full { --fill: #9ed2a9; }
#list label {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 40px;
}
#list input {
  width: 18px;
  height: 18px;
  margin: 0;
  accent-color: #3451c6;
}
#say { grid-column: 1 / -1; }
#clear {
  height: 44px;
  margin-top: 8px;
  border: 0;
  border-radius: 10px;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
  font-weight: 700;
}
@media (prefers-reduced-motion: reduce) {
  #bag { transition: none; }
}`,
    code: `const things = ['우산', '충전기', '물병', '지도', '모자'];
const bag = document.querySelector('#bag');
const list = document.querySelector('#list');
const say = document.querySelector('#say');
const packed = new Set(JSON.parse(localStorage.getItem('packed') ?? '[]'));

const boxes = things.map((thing) => {
  const label = document.createElement('label');
  const box = document.createElement('input');
  box.type = 'checkbox';
  box.addEventListener('change', () => {
    if (box.checked) packed.add(thing);
    else packed.delete(thing);
    render();
  });
  label.append(box, thing);
  list.append(label);
  return box;
});

function render() {
  const count = things.filter((thing) => packed.has(thing)).length;
  const full = count === things.length;
  boxes.forEach((box, i) => {
    box.checked = packed.has(things[i]);
  });
  bag.ariaValueMax = things.length;
  bag.ariaValueNow = count;
  bag.classList.toggle('full', full);
  bag.style.setProperty('--part', \`\${count / things.length * 100}%\`);
  document.querySelector('#rate').textContent = \`\${count} / \${things.length}\`;
  say.textContent = full
    ? '다 챙겼어요. 잘 다녀와요!'
    : \`\${things.length - count}개 남았어요.\`;
  localStorage.setItem('packed', JSON.stringify([...packed]));
}

document.querySelector('#clear').addEventListener('click', () => {
  packed.clear();
  render();
});
render();`,
    act: "document.querySelectorAll('#list input').forEach((x, i) => { if (i % 2 === 0) x.click() }); document.querySelector('#clear').remove()",
    see: ['html:make-packing-list', 'set', 'local-storage', 'html:role-progressbar', 'css:make-progress', 'make-todo', 'make-percent', 'json-stringify'],
    kw: '준비물 체크리스트 진행률 진행 막대 progress bar 몇 개 남았는지 달성률 체크하면 올라가는 바 짐 싸기 완료율',
  },
  {
    id: 'make-pomodoro', name: '집중 25분 타이머', ko: '쉬는 시간도 이어서 재기', cat: 'ui', lv: 3, kind: 'make',
    easy: '25분 집중하고 5분 쉬기를 되풀이하며 재요. 고리가 줄어드는 만큼 시간이 지난 것이고, 멈췄다가 이어서 할 수도 있어요.',
    pro: '재는 동안에는 끝나는 시각 end 를 적어 두고, 볼 때마다 지금 시각을 빼서 남은 시간을 구해요. 멈추면 left 에 남은 만큼만 두고 end 를 비워요. 그래서 재는 중인지도 end 하나로 알아요. 뒤에 있는 탭이나 잠든 컴퓨터에서는 타이머가 한참 늦게 와요. 돌아왔을 때 여러 차례가 지나 있을 수 있어서 if 가 아니라 while 로 넘겨요. 다음 차례는 지금부터가 아니라 앞 차례가 끝난 때부터 재요.',
    tips: ['네 번째마다 길게 쉬려면 minutes 를 [25, 5, 25, 5, 25, 5, 25, 15] 로 바꾸기만 해요. 짝수 자리는 집중, 홀수 자리는 쉬기예요.', '다른 탭을 보고 있으면 끝난 줄 몰라요. 차례가 바뀔 때 탭 제목을 바꾸거나 Notification 으로 알려요.', "휴대폰은 가만두면 화면이 꺼져요. 재는 동안 켜 두려면 navigator.wakeLock.request('screen') 을 불러요."],
    html: `<section class="pomo" id="pomo">
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="44"/>
    <circle id="ring" cx="50" cy="50" r="44" pathLength="1"/>
  </svg>
  <b id="time" role="timer"></b>
  <p id="say" role="status"></p>
  <button id="run"></button>
  <button id="skip">건너뛰기</button>
  <button id="reset">처음으로</button>
</section>`,
    css: `.pomo {
  --color: #3451c6;
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 8px 20px;
  align-content: center;
  width: 300px;
}
.pomo.rest { --color: #4f7a5a; }
.pomo svg, #time { grid-area: 1 / 1 / span 4; }
.pomo svg {
  align-self: center;
  width: 100%;
  rotate: -90deg;
}
.pomo circle {
  fill: none;
  stroke: #e3e6f0;
  stroke-width: 9;
}
#ring {
  stroke: var(--color);
  stroke-dasharray: var(--rate) 1;
}
#time {
  place-self: center;
  color: #16205e;
  font-size: 34px;
  font-variant-numeric: tabular-nums;
}
#say {
  align-self: end;
  margin: 0;
  word-break: keep-all;
}
.pomo button {
  height: 40px;
  border: 0;
  border-radius: 10px;
  background: #e8eaef;
  color: #1b1d22;
  font: inherit;
}
.pomo #run {
  background: var(--color);
  color: #fff;
  font-weight: 700;
}
.pomo button:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}`,
    code: `const pomo = document.querySelector('#pomo');
const say = document.querySelector('#say');
const run = document.querySelector('#run');
const minutes = [25, 5]; // 집중, 쉬기
let turn = 0;
let done = 0;
let left = minutes[0] * 60000;
let end = null; // 끝나는 시각. 멈춰 있으면 null
let timer;

function tick() {
  const now = Date.now();
  while (end && end <= now) {
    if (turn % 2 === 0) done += 1;
    turn = (turn + 1) % minutes.length;
    end += minutes[turn] * 60000;
  }
  if (end) left = end - now;
  const all = Math.ceil(left / 1000);
  const [min, sec] = [Math.floor(all / 60), String(all % 60).padStart(2, '0')];
  const text = \`\${turn % 2 ? '쉬는' : '집중할'} 시간. \${done}번 마쳤어요.\`;
  document.querySelector('#time').textContent = \`\${min}:\${sec}\`;
  // 같은 글을 또 넣으면 낭독기가 1초마다 읽을 수 있어요
  if (say.textContent !== text) say.textContent = text;
  run.textContent = end ? '멈춤' : '시작';
  pomo.classList.toggle('rest', turn % 2 === 1);
  pomo.style.setProperty('--rate', left / minutes[turn] / 60000);
  clearTimeout(timer);
  if (end) timer = setTimeout(tick, left % 1000); // 초가 바뀔 때
}

function go(next) {
  turn = next % minutes.length;
  left = minutes[turn] * 60000;
  if (end) end = Date.now() + left;
  tick();
}

run.addEventListener('click', () => {
  tick();
  end = end ? null : Date.now() + left;
  tick();
});
document.querySelector('#skip').addEventListener('click', () => go(turn + 1));
document.querySelector('#reset').addEventListener('click', () => {
  end = null;
  done = 0;
  go(0);
});
tick();`,
    act: "end = Date.now() + 17.4 * 60000; done = 2; tick(); document.querySelector('#reset').remove()",
    see: ['make-countdown', 'make-stopwatch', 'date-now', 'set-timeout', 'css:make-ring-progress', 'html:role-timer', 'wake-lock', 'make-tab-title'],
    kw: '뽀모도로 포모도로 pomodoro 집중 타이머 공부 시간 휴식 시간 25분 5분 알람 공부 타이머 timer',
  },
  {
    id: 'make-world-clock', name: '도시마다 시각', ko: '시간대 넷을 한눈에', cat: 'ui', lv: 2, kind: 'make',
    easy: '서울, 런던, 뉴욕, 시드니가 지금 몇 시인지 나란히 보여 줘요. 막대를 밀면 몇 시간 뒤에는 어떤지도 알 수 있어요.',
    pro: "몇 시간 차이인지는 어디에도 적지 않고, 시간대의 이름만 timeZone 에 넘겨요. 런던과 뉴욕과 시드니는 여름에 시계를 한 시간 당겨서 서울과의 차이가 철마다 달라요. 브라우저가 그 날짜를 보고 알아서 셈해요. 낮인지 밤인지는 hourCycle: 'h23' 으로 0 부터 23 까지의 시를 받아서 봐요. 다음에 그릴 때는 분이 바뀌는 순간에 맞춰 잡아요. 1분마다 부르면 최대 1분 늦은 시각이 보여요.",
    tips: ['Intl.DateTimeFormat 은 만들 때가 가장 오래 걸려요. 도시마다 하나씩 만들어 두고 format() 만 되풀이해요.', '보는 사람이 있는 곳의 이름은 new Intl.DateTimeFormat().resolvedOptions().timeZone 으로 알아요.', '약속을 저장할 때는 시각과 함께 도시의 시간대 이름도 적어 둬요. 나라가 여름 시간을 없애기도 해요.'],
    html: `<section class="world">
  <ul id="clocks"></ul>
  <label for="later">언제</label>
  <input type="range" id="later" min="0" max="24" value="0">
  <output id="when" for="later"></output>
</section>
<template id="blank"><li><b></b><span></span></li></template>`,
    css: `.world {
  display: grid;
  grid-template-columns: auto 1fr 74px;
  gap: 6px 12px;
  align-items: center;
  width: 300px;
}
#clocks {
  grid-column: 1 / -1;
  margin: 0;
  padding: 0;
  list-style: none;
}
#clocks li {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 42px;
  margin-bottom: 4px;
  padding: 0 14px;
  border-radius: 12px;
  background: #ffefb8;
  color: #1b1d22;
}
#clocks li::before {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #f0a400;
  content: '';
}
#clocks .night {
  background: #16205e;
  color: #fff;
}
#clocks .night::before {
  background: none;
  box-shadow: inset -7px -3px 0 #ffd65a;
}
#clocks span {
  margin-left: auto;
  font-variant-numeric: tabular-nums;
}
#later {
  width: 100%;
  height: 40px;
  margin: 0;
  accent-color: #3451c6;
}
#when { text-align: right; }`,
    code: `const cities = {
  서울: 'Asia/Seoul',
  런던: 'Europe/London',
  뉴욕: 'America/New_York',
  시드니: 'Australia/Sydney',
};
const blank = document.querySelector('#blank').content.firstElementChild;
const later = document.querySelector('#later');
let timer;

// 도시마다 줄을 만들고, 그 줄을 새로 그리는 함수를 모아 둬요
const draws = Object.entries(cities).map(([city, timeZone]) => {
  const row = blank.cloneNode(true);
  const time = new Intl.DateTimeFormat('ko', {
    timeZone,
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
  });
  const hours = new Intl.DateTimeFormat('en', {
    timeZone,
    hour: 'numeric',
    hourCycle: 'h23',
  });
  row.firstElementChild.textContent = city;
  document.querySelector('#clocks').append(row);
  return (when) => {
    const hour = Number(hours.format(when));
    row.lastElementChild.textContent = time.format(when);
    row.classList.toggle('night', hour < 6 || hour >= 18);
  };
});

function render() {
  const now = Date.now();
  const hours = later.valueAsNumber;
  for (const draw of draws) draw(now + hours * 3600000);
  const text = hours ? \`\${hours}시간 뒤\` : '지금';
  document.querySelector('#when').textContent = text;
  later.ariaValueText = text;
  clearTimeout(timer);
  timer = setTimeout(render, 60000 - now % 60000);
}

later.addEventListener('input', render);
render();`,
    see: ['intl-date-time-format', 'date-timezone', 'make-clock', 'set-timeout', 'html:input-range', 'html:output', 'intl-date-parts', 'date-now'],
    kw: '세계 시계 시차 계산 타임존 timezone 해외 시간 현지 시각 뉴욕 시간 런던 시간 world clock 시차 변환 서머타임',
  },
  {
    id: 'make-budget', name: '여행 경비 적기', ko: '남은 돈을 바로 보기', cat: 'ui', lv: 3, kind: 'make',
    easy: '쓴 돈을 적으면 남은 돈이 바로 줄고, 막대에는 어디에 얼마나 썼는지 색으로 쌓여요. 정한 돈을 넘으면 빨갛게 알려 줘요.',
    pro: '적어 두는 것은 쓴 돈의 목록 costs 하나예요. 남은 돈도 막대의 길이도 따로 담지 않고 그릴 때마다 목록을 더해서 구해요. 더하고 빼는 값을 변수에 따로 두면, 지울 때 한 곳만 빠뜨려도 서로 어긋나요. 금액은 원 단위의 정수로만 다뤄요. 화면에 보일 때만 toLocaleString() 으로 쉼표를 넣고, 쉼표가 든 글은 다시 셈에 쓰지 않아요. 막대의 조각은 flex 라서, 정한 돈을 넘게 써도 상자 안에서 저마다 줄어들어요.',
    tips: ['0.1 + 0.2 처럼 소수는 조금씩 어긋나요. 달러와 센트라면 센트로 바꿔 정수로 더하고, 보일 때만 100 으로 나눠요.', '지우기 전의 costs 를 변수에 남겨 두면 되돌리기도 돼요. filter() 는 앞의 배열을 고치지 않고 새로 만들어 줘요.', '닫아도 남게 하려면 render() 끝에서 costs 를 JSON.stringify() 로 바꿔 localStorage 에 담아요.'],
    html: `<section class="budget">
  <p>남은 돈 <b id="left" role="status"></b></p>
  <div id="bar">
    <i class="k0"></i><i class="k1"></i><i class="k2"></i>
  </div>
  <ul id="list"></ul>
  <form id="form">
    <select name="kind" aria-label="갈래">
      <option>교통</option>
      <option>음식</option>
      <option>구경</option>
    </select>
    <input name="what" aria-label="쓴 곳" placeholder="쓴 곳" required>
    <input name="price" type="number" min="1" aria-label="금액"
      placeholder="금액" required>
    <button>적기</button>
  </form>
</section>
<template id="blank">
  <li><i></i><span></span><b></b><button>지우기</button></li>
</template>`,
    css: `.budget { width: 310px; }
.budget :is(button, input, select) { font: inherit; }
.budget p {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0 0 6px;
}
#left { font-size: 24px; }
#left.over { color: #c4223a; }
#bar {
  display: flex;
  height: 20px;
  border-radius: 10px;
  background: #e3e6f0;
  overflow: hidden;
}
.k0 { background: #3451c6; }
.k1 { background: #ffd65a; }
.k2 { background: #7fb88d; }
#list {
  margin: 6px 0 10px;
  padding: 0;
  list-style: none;
}
#list li {
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid #e3e6f0;
}
#list i {
  padding: 6px;
  border-radius: 4px;
}
#list b { margin-left: auto; }
#list button {
  height: 40px;
  padding: 0 4px;
  border: 0;
  background: none;
  color: #c4223a;
}
#form {
  display: grid;
  grid-template-columns: 76px 1fr 90px;
  gap: 6px;
}
#form > * {
  box-sizing: border-box;
  width: 100%;
  height: 42px;
  padding: 0 8px;
  border: 1px solid #8a90a0;
  border-radius: 8px;
}
#form button {
  grid-column: 1 / -1;
  background: #dbe1ff;
}`,
    code: `const budget = 200000;
const kinds = ['교통', '음식', '구경'];
let costs = [
  ['교통', '기차표', 59800],
  ['음식', '국수', 18000],
  ['구경', '전망대', 24000],
];
const form = document.querySelector('#form');
const left = document.querySelector('#left');
const parts = document.querySelectorAll('#bar i');
const blank = document.querySelector('#blank').content.firstElementChild;

const won = (price) => \`\${price.toLocaleString('ko')}원\`;
const sum = (rows) => rows.reduce((total, row) => total + row[2], 0);

function makeRow(cost) {
  const row = blank.cloneNode(true);
  const [mark, what, price, remove] = row.children;
  mark.className = \`k\${kinds.indexOf(cost[0])}\`;
  what.textContent = \`\${cost[0]} · \${cost[1]}\`;
  price.textContent = won(cost[2]);
  remove.ariaLabel = \`\${cost[1]} 지우기\`;
  remove.addEventListener('click', () => {
    costs = costs.filter((other) => other !== cost);
    render();
    form.elements.what.focus();
  });
  return row;
}

function render() {
  const rest = budget - sum(costs);
  left.textContent = rest < 0 ? \`\${won(-rest)} 넘었어요\` : won(rest);
  left.classList.toggle('over', rest < 0);
  parts.forEach((part, i) => {
    const own = costs.filter((cost) => cost[0] === kinds[i]);
    part.style.width = \`\${sum(own) / budget * 100}%\`;
  });
  document.querySelector('#list').replaceChildren(...costs.map(makeRow));
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const { kind, what, price } = form.elements;
  costs.push([kind.value, what.value, price.valueAsNumber]);
  form.reset();
  render();
  what.focus();
});
render();`,
    act: "document.querySelector('#form').remove(); document.querySelectorAll('#list button').forEach((x) => x.remove())",
    see: ['array-reduce', 'make-won', 'to-locale-string', 'html:input-number', 'form-elements', 'make-percent', 'make-todo', 'css:make-progress'],
    kw: '가계부 지출 관리 예산 여행 비용 정산 남은 금액 합계 용돈 기입장 budget expense tracker 소비 기록',
  },
  {
    id: 'make-line-chart', name: '기온 꺾은선', ko: '가리키면 값이 뜨는 그래프', cat: 'ui', lv: 3, kind: 'make',
    easy: '한 주의 낮 기온을 선으로 이어 그려요. 그래프 위를 가리키면 가장 가까운 날의 기온이 떠요. 화살표 키로도 하루씩 옮겨요.',
    pro: '요일과 기온을 그림 안의 자리로 바꾸는 일은 x() 와 y() 가 맡아요. SVG 는 아래로 갈수록 y 가 커져서 기온을 뺄셈으로 뒤집어요. 가리킨 곳은 x() 를 거꾸로 풀어 몇 번째 날인지 구해요. 그래서 점을 콕 집지 않아도 되고, 점마다 이벤트를 걸지도 않아요. 고른 날은 눈에 안 보이는 range 칸이 갖고 있어요. 그 칸에 초점이 가니 화살표 키가 저절로 되고, 낭독기는 aria-valuetext 에 적은 요일과 기온을 읽어요.',
    tips: ['꺾은선의 눈금은 막대와 달리 0 부터 안 시작해도 돼요. 대신 눈금의 숫자를 꼭 적어요. 얼마나 달라졌는지는 그것을 봐야 알아요.', '재지 못한 날이 있으면 그 자리에서 선을 끊어요. 0 으로 넣으면 갑자기 추워진 것처럼 보여요.', '손가락은 값을 가려요. 값은 점 바로 옆보다 그래프 위쪽에 적는 편이 잘 보여요.'],
    html: `<section class="chart">
  <select id="city" aria-label="도시">
    <option>서울</option>
    <option>제주</option>
  </select>
  <b id="value"></b>
  <svg id="graph" viewBox="0 0 300 150" aria-hidden="true">
    <path d="M22 40H300M22 70H300M22 100H300M22 130H300"/>
    <text x="0" y="44">10°</text>
    <text x="0" y="104">0°</text>
    <text y="148" x="35 76 117 158 199 240 281">월화수목금토일</text>
    <line id="rule" y1="16" y2="130"/>
    <polyline id="line"/>
    <circle id="dot" r="6"/>
  </svg>
  <input type="range" id="day" max="6" value="3" aria-label="요일">
</section>`,
    css: `.chart {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  width: 300px;
  padding: 6px;
  border-radius: 12px;
}
.chart:has(#day:focus-visible) { outline: 3px solid #3451c6; }
#city {
  justify-self: start;
  height: 40px;
  padding: 0 8px;
  border: 1px solid #8a90a0;
  border-radius: 8px;
  font: inherit;
}
#value {
  color: #16205e;
  font-size: 20px;
}
#graph {
  grid-column: 1 / -1;
  width: 100%;
  cursor: crosshair;
  touch-action: pan-y;
}
#graph path {
  stroke: #e3e6f0;
  stroke-width: 1;
}
#graph text {
  fill: #555b66;
  font-size: 13px;
}
#graph text:last-of-type { text-anchor: middle; }
#line {
  fill: none;
  stroke: #3451c6;
  stroke-linejoin: round;
  stroke-width: 4;
}
#rule {
  stroke: #9aa5e8;
  stroke-dasharray: 4;
}
#dot {
  fill: #ffd65a;
  stroke: #16205e;
  stroke-width: 3;
}
#day {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}`,
    code: `const temps = {
  서울: [2, 4, -1, -4, -2, 3, 5],
  제주: [9, 11, 8, 6, 7, 10, 12],
};
const names = [...'월화수목금토일'];
const city = document.querySelector('#city');
const graph = document.querySelector('#graph');
const day = document.querySelector('#day');
const line = document.querySelector('#line');
const rule = document.querySelector('#rule');
const dot = document.querySelector('#dot');

// 요일과 기온을 그림 안의 자리로 바꿔요
const x = (i) => 35 + i * 41;
const y = (temp) => 100 - temp * 6;

function render() {
  const list = temps[city.value];
  const i = day.valueAsNumber;
  const cold = list[i] < 0 ? '영하 ' : '';
  const text = \`\${names[i]}요일 \${cold}\${Math.abs(list[i])}도\`;
  line.setAttribute('points', list.map((t, j) => [x(j), y(t)]).join(' '));
  rule.setAttribute('transform', \`translate(\${x(i)})\`);
  dot.setAttribute('transform', \`translate(\${x(i)} \${y(list[i])})\`);
  document.querySelector('#value').textContent = text;
  day.ariaValueText = text;
}

function point({ clientX }) {
  const { left, width } = graph.getBoundingClientRect();
  // 화면의 px 을 viewBox 의 자리로 바꾼 뒤 x() 를 거꾸로 풀어요
  const at = (clientX - left) / width * 300;
  day.value = Math.round((at - 35) / 41);
  render();
}

graph.addEventListener('pointermove', point);
graph.addEventListener('pointerdown', point);
day.addEventListener('input', render);
city.addEventListener('change', render);
render();`,
    act: "document.querySelector('.chart select').remove()",
    see: ['html:svg-polyline', 'html:svg-viewbox', 'html:svg-text', 'make-bar-chart', 'event-pointer', 'html:input-range', 'html:aria-valuetext', 'css:touch-action'],
    kw: '꺾은선 그래프 선 그래프 라인 차트 line chart svg 그래프 기온 그래프 툴팁 데이터 시각화 추이 그래프',
  },
  {
    id: 'make-pie-chart', name: '동그란 그래프', ko: '조각을 눌러 비율 보기', cat: 'ui', lv: 3, kind: 'make',
    easy: '전체에서 저마다 얼마나 되는지 동그라미를 나눠 보여 줘요. 조각이나 이름을 누르면 그 조각이 두꺼워지고 비율이 가운데에 떠요.',
    pro: '조각은 모두 똑같은 원이고, 테두리를 점선으로 그려 제 몫만 보이게 해요. pathLength 를 100 으로 정하면 한 바퀴가 100 이 되니, 비율을 그대로 점선의 길이로 쓸 수 있어요. 시작하는 자리는 앞 조각들의 합만큼 stroke-dashoffset 으로 밀어요. 점선의 빈 곳은 눌리지 않아서 겹쳐 둔 원들도 제 조각만 눌려요. 키보드와 낭독기는 옆의 이름 단추를 써요. 같은 조각을 또 누르면 picked 를 비워서 모두의 수로 돌아가요.',
    tips: ['조각은 다섯이 넘으면 견주기 어려워요. 작은 것은 ‘그 밖에’ 로 묶거나 막대그래프로 그려요.', '반올림한 비율을 다 더하면 99 나 101 이 되기도 해요. 셈에는 반올림하지 않은 값을 쓰고 보일 때만 반올림해요.', '색만으로 짝을 찾게 하지 않아요. 누르면 이름과 수가 가운데에 뜨고, 단추에도 비율을 글로 적었어요.'],
    html: `<section class="pie">
  <svg id="ring" viewBox="0 0 100 100" aria-hidden="true"></svg>
  <p id="center" role="status"></p>
  <div id="names"></div>
</section>`,
    css: `.pie {
  display: grid;
  grid-template-columns: 170px 1fr;
  gap: 0 18px;
  align-items: center;
  width: 310px;
}
#ring, #center { grid-area: 1 / 1; }
#ring {
  width: 100%;
  rotate: -90deg;
}
#ring circle {
  fill: none;
  stroke: var(--color);
  stroke-width: 14;
  cursor: pointer;
  transition: stroke-width 0.2s;
}
#ring .on { stroke-width: 21; }
#center {
  justify-self: center;
  margin: 0;
  color: #16205e;
  text-align: center;
  pointer-events: none;
}
#center b {
  display: block;
  font-size: 26px;
  line-height: 1.2;
}
#names button {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 40px;
  padding: 0 8px;
  border: 0;
  border-radius: 8px;
  background: none;
  font: inherit;
}
#names button::before {
  width: 14px;
  height: 14px;
  border-radius: 4px;
  background: var(--color);
  content: '';
}
#names button::after {
  margin-left: auto;
  content: attr(data-rate);
}
#names [aria-pressed="true"] { background: #e8ebfa; }
#names button:focus-visible { outline: 3px solid #b3400a; }
@media (prefers-reduced-motion: reduce) {
  #ring circle { transition: none; }
}`,
    code: `const votes = { 바다: 84, 오름: 54, 시장: 36, 박물관: 26 };
const colors = ['#3451c6', '#ffc21a', '#4f9a6a', '#9aa5e8'];
const svg = 'http://www.w3.org/2000/svg';
const ring = document.querySelector('#ring');
const names = document.querySelector('#names');
const center = document.querySelector('#center');
const total = Object.values(votes).reduce((sum, n) => sum + n);
const percent = (count) => \`\${Math.round(count / total * 100)}%\`;
let picked = null;

function pick(name) {
  picked = picked === name ? null : name;
  const big = document.createElement('b');
  big.textContent = picked ? percent(votes[picked]) : \`\${total}명\`;
  center.replaceChildren(big, picked ? \`\${picked} \${votes[picked]}명\` : '모두');
  for (const { button, slice } of parts) {
    const on = button.textContent === picked;
    button.ariaPressed = on;
    slice.classList.toggle('on', on);
  }
}

let start = 0;
const parts = Object.entries(votes).map(([name, count], i) => {
  const rate = count / total * 100;
  const slice = document.createElementNS(svg, 'circle');
  const button = document.createElement('button');
  for (const [key, value] of Object.entries({
    cx: 50,
    cy: 50,
    r: 38,
    pathLength: 100,
    // 조각 사이가 조금 벌어지게 0.8 만큼 덜 그려요
    'stroke-dasharray': \`\${rate - 0.8} 100\`,
    'stroke-dashoffset': -start,
  })) slice.setAttribute(key, value);
  button.textContent = name;
  button.dataset.rate = percent(count);
  for (const element of [slice, button]) {
    element.style.setProperty('--color', colors[i]);
    element.addEventListener('click', () => pick(name));
  }
  ring.append(slice);
  names.append(button);
  start += rate;
  return { button, slice };
});
pick(null);`,
    act: "pick('오름')",
    see: ['html:svg-circle', 'html:svg-pathlength', 'css:stroke-dasharray', 'css:make-donut', 'css:make-pie', 'make-bar-chart', 'make-percent', 'html:aria-pressed'],
    kw: '원 그래프 파이 차트 도넛 차트 pie chart donut chart 비율 그래프 퍼센트 통계 설문 결과 점유율',
  },
  {
    id: 'make-font-size', name: '글자 크기 조절 단추', ko: '가 단추로 키우고 줄이기', cat: 'ui', lv: 2, kind: 'make',
    easy: '작은 ‘가’ 와 큰 ‘가’ 를 누르면 글이 작아지고 커져요. 고른 크기는 기억해 둬서 다음에 열어도 그대로예요.',
    pro: '크기는 px 이 아니라 % 로 줘요. 브라우저 설정에서 글자를 키워 둔 사람에게는 그 크기에 곱해져서, 설정을 무시하지 않아요. 글 안쪽은 제목의 크기도 사이 간격도 em 으로 적었어요. 그래서 JS 는 바깥의 글자 크기 하나만 바꾸고 나머지는 같은 비율로 따라와요. 고를 수 있는 크기는 sizes 배열에 정해 두고 몇 번째인지만 담아요. 저장해 둔 값이 이상하면 처음 크기로 돌아가요.',
    tips: ['사이트 전체에 쓰려면 html 요소의 글자 크기를 바꾸고, 안쪽은 em 대신 rem 으로 적어요.', '글이 커지면 높이를 못 박은 상자에서 넘쳐요. height 대신 min-height 를 쓰고 가장 큰 크기로 꼭 눌러 봐요.', '이 단추가 있어도 브라우저의 확대는 막지 않아요. viewport 의 user-scalable=no 는 넣지 않아요.'],
    html: `<article class="story">
  <div class="sizes" role="group" aria-label="글자 크기">
    <button id="down" aria-label="글자 작게">가</button>
    <span id="now" role="status"></span>
    <button id="up" aria-label="글자 크게">가</button>
  </div>
  <div id="text">
    <h2>눈 온 다음 날의 강릉</h2>
    <p>바다 앞 소나무에 눈이 쌓였어요. 파도 소리만 들렸어요.</p>
  </div>
</article>`,
    css: `.story {
  box-sizing: border-box;
  width: 310px;
  padding: 12px 16px;
  border-radius: 14px;
  background: #f4f5ff;
  color: #1b1d22;
}
.sizes {
  display: flex;
  justify-content: flex-end;
  align-items: center;
}
.sizes button {
  width: 44px;
  height: 40px;
  border: 1px solid #8a90a0;
  background: #fff;
  color: #16205e;
  font: 700 15px system-ui, sans-serif;
}
#down { border-radius: 10px 0 0 10px; }
#up {
  border-radius: 0 10px 10px 0;
  font-size: 24px;
}
.sizes button[aria-disabled="true"] {
  background: #e8eaef;
  color: #6b7280;
}
.sizes button:focus-visible {
  z-index: 1;
  outline: 3px solid #3451c6;
}
#now {
  box-sizing: border-box;
  width: 64px;
  height: 40px;
  border: solid #8a90a0;
  border-width: 1px 0;
  background: #fff;
  line-height: 38px;
  text-align: center;
}
#text { word-break: keep-all; }
#text h2 {
  margin: 0.4em 0 0.3em;
  font-size: 1.3em;
  line-height: 1.35;
}
#text p { margin: 0; }`,
    code: `const sizes = [85, 100, 120, 145, 175]; // %
const text = document.querySelector('#text');
const down = document.querySelector('#down');
const up = document.querySelector('#up');
let at = sizes.indexOf(Number(localStorage.getItem('size')));
if (at < 0) at = 1;

function step(by) {
  at = Math.min(sizes.length - 1, Math.max(0, at + by));
  text.style.fontSize = \`\${sizes[at]}%\`;
  document.querySelector('#now').textContent = \`\${sizes[at]}%\`;
  down.ariaDisabled = at === 0;
  up.ariaDisabled = at === sizes.length - 1;
  localStorage.setItem('size', sizes[at]);
}

down.addEventListener('click', () => step(-1));
up.addEventListener('click', () => step(1));
step(0);`,
    act: 'step(2)',
    see: ['css:font-size', 'css:unit-em', 'css:unit-rem', 'css:unit-percent', 'local-storage', 'make-theme-toggle', 'html:role-group', 'css:idea-percentage'],
    kw: '글자 크기 조절 폰트 크기 글씨 키우기 확대 축소 버튼 가독성 접근성 노안 font size resize text 큰 글씨',
  },
  {
    id: 'make-offline-notice', name: '인터넷이 끊겼을 때', ko: '모아 뒀다가 다시 보내기', cat: 'ui', lv: 3, kind: 'make',
    easy: '인터넷이 끊기면 위에 알리는 띠가 떠요. 그동안 적은 글은 기다리는 중으로 남았다가, 다시 이어지면 적은 차례대로 보내져요.',
    pro: '글은 이어져 있든 끊겼든 먼저 waiting 에 넣고, 보내는 일은 flush() 한 곳에서만 해요. flush() 는 맨 앞 것부터 하나씩 보내고, 보낸 것이 확인돼야 줄에서 빼요. 가다가 끊겨도 잃어버리지 않아요. online 이벤트가 오면 남은 것부터 이어 가요. 글을 빨리 여러 번 보내면 flush() 도 여러 번 불리는데, busy 를 보고 하나만 돌게 해서 같은 글이 두 번 가지 않아요. navigator.onLine 은 처음 상태를 알 때만 써요.',
    tips: ['online 은 공유기 같은 가까운 망에 붙었다는 뜻이에요. 서버까지 닿는지는 보내 봐야 아니, 실패한 글을 줄에 남기는 일이 꼭 있어야 해요.', '창을 닫으면 waiting 도 사라져요. 넣고 뺄 때마다 localStorage 에도 담아 두면 다음에 열 때 이어서 보내요.', '답이 오기 전에 끊기면 서버에는 이미 갔을 수도 있어요. 글마다 번호를 붙여 보내면 서버가 같은 글을 걸러요.'],
    html: `<section class="chat">
  <p id="bar" role="status"></p>
  <ul id="list"></ul>
  <form id="form">
    <input name="text" aria-label="남길 글" required autocomplete="off">
    <button>보내기</button>
  </form>
  <button id="cut">인터넷 끊어 보기</button>
</section>`,
    css: `.chat {
  display: grid;
  gap: 8px;
  width: 300px;
}
#bar {
  margin: 0;
  padding: 10px 14px;
  border-radius: 10px;
  background: #dcefe0;
  color: #1f4a2c;
}
#bar.off {
  background: #3b3f4a;
  color: #fff;
}
#list {
  display: grid;
  gap: 6px;
  align-content: start;
  min-height: 80px;
  margin: 0;
  padding: 0;
  list-style: none;
}
#list li {
  justify-self: end;
  padding: 8px 14px;
  border: 1px solid #3451c6;
  border-radius: 16px 16px 4px;
  background: #3451c6;
  color: #fff;
}
#list li::after {
  margin-left: 10px;
  content: '보냄';
  font-size: 13px;
}
#list .wait {
  border-color: #555b66;
  border-style: dashed;
  background: none;
  color: #1b1d22;
}
#list .wait::after { content: '기다리는 중'; }
#form {
  display: grid;
  grid-template-columns: 1fr 80px;
  gap: 6px;
}
.chat :is(input, button) {
  box-sizing: border-box;
  height: 42px;
  padding: 0 12px;
  border: 1px solid #8a90a0;
  border-radius: 10px;
  font: inherit;
}`,
    code: `const bar = document.querySelector('#bar');
const list = document.querySelector('#list');
const form = document.querySelector('#form');
const cut = document.querySelector('#cut');
const waiting = []; // 아직 못 보낸 줄
let online = true;
let busy = false;

// 연습용이에요. 진짜는 fetch(…).then((r) => r.ok, () => false) 를 돌려줘요
async function send(text) {
  await new Promise((done) => setTimeout(done, 500));
  return online;
}

async function flush() {
  if (busy) return;
  busy = true;
  while (waiting.length && await send(waiting[0].textContent)) {
    waiting.shift().className = '';
  }
  busy = false;
}

function connect(now) {
  online = now;
  bar.textContent = online
    ? '인터넷에 이어져 있어요.'
    : '인터넷이 끊겼어요. 글은 모아 둘게요.';
  bar.classList.toggle('off', !online);
  cut.textContent = online ? '인터넷 끊어 보기' : '다시 이어 보기';
  if (online) flush();
}

addEventListener('online', () => connect(true));
addEventListener('offline', () => connect(false));
cut.addEventListener('click', () => {
  dispatchEvent(new Event(online ? 'offline' : 'online'));
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.elements.text.value.trim()) return;
  const row = document.createElement('li');
  row.className = 'wait';
  row.textContent = form.elements.text.value;
  list.append(row);
  waiting.push(row);
  form.reset();
  flush();
});
connect(navigator.onLine);`,
    act: "document.querySelector('#cut').click(); const f = document.querySelector('#form'); f.elements.text.value = '강릉에 눈이 와요'; f.requestSubmit(); f.remove(); document.querySelector('#cut').remove()",
    see: ['event-online', 'idea-offline-first', 'make-run-queue', 'fetch-error', 'fetch-retry', 'html:role-status', 'make-autosave', 'dispatch-event'],
    kw: '오프라인 알림 인터넷 끊김 네트워크 연결 끊김 online offline 재전송 전송 대기 대기열 다시 보내기 와이파이 끊김',
  },
  {
    id: 'make-tab-title', name: '탭 제목에 새 알림', ko: '(3) 을 붙여 부르기', cat: 'ui', lv: 2, kind: 'make',
    easy: '다른 탭을 보는 사이에 새 글이 오면 탭 제목 앞에 (1), (2) 가 붙고 아이콘에 빨간 점이 찍혀요. 돌아오면 저절로 지워져요.',
    pro: '처음 제목은 title 에 따로 남겨 두고 늘 그것에 숫자를 붙여요. document.title 을 읽어서 고치면 (2) (1) 처럼 숫자가 쌓여요. 아이콘은 canvas 에 그려서 toDataURL() 로 바꾼 글을 link 의 href 에 넣어요. 진짜 탭에서는 visibilitychange 로 떠났는지 돌아왔는지 알고, 보고 있을 때 온 글은 세지 않아요. 화면에 그린 탭은 연습용이에요. 진짜 제목은 이 실행 창 밖의 탭에는 나오지 않아요.',
    tips: ['제목이 깜빡이게 하지 않아요. 눈이 자꾸 가서 다른 일을 못 하고, 낭독기는 바뀔 때마다 읽기도 해요.', '탭이 좁으면 제목의 뒤가 잘려요. 숫자는 꼭 맨 앞에 붙여요.', '화면을 꺼 둔 사람에게도 알려야 하면 Notification 이나 푸시를 써요. 제목은 탭이 보일 때만 눈에 띄어요.'],
    html: `<div class="tabs" role="group" aria-label="연습용 탭">
  <button id="here"><img id="icon" alt=""><span id="name"></span></button>
  <button id="away">지도</button>
</div>
<div class="page">
  <p id="say" role="status"></p>
  <button id="ring">새 글 오게 하기</button>
</div>`,
    css: `.tabs {
  display: flex;
  gap: 4px;
  box-sizing: border-box;
  width: 310px;
  padding: 8px 8px 0;
  border-radius: 14px 14px 0 0;
  background: #cfd5ee;
}
.tabs button {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 42px;
  padding: 0 14px;
  border: 0;
  border-radius: 10px 10px 0 0;
  background: none;
  color: #1b1d22;
  font: inherit;
}
.tabs [aria-pressed="true"] { background: #fff; }
.tabs button:focus-visible { outline: 3px solid #b3400a; }
#here { width: 190px; }
#icon {
  width: 22px;
  height: 22px;
}
.page {
  box-sizing: border-box;
  width: 310px;
  padding: 14px 16px;
  border: 1px solid #cfd5ee;
  border-radius: 0 0 14px 14px;
}
.page p { margin: 0 0 12px; }
#ring {
  height: 44px;
  padding: 0 16px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const title = '여행 이야기';
const here = document.querySelector('#here');
const away = document.querySelector('#away');
const say = document.querySelector('#say');
const link = document.createElement('link');
link.rel = 'icon';
document.head.append(link);
let watching;
let count = 0;

function makeIcon() {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const pen = canvas.getContext('2d');
  const dot = (color, x, y, r) => {
    pen.fillStyle = color;
    pen.beginPath();
    pen.arc(x, y, r, 0, Math.PI * 2);
    pen.fill();
  };
  dot('#3451c6', 16, 16, 15);
  if (count) dot('#fff', 23, 9, 9);
  if (count) dot('#d3213d', 23, 9, 7);
  return canvas.toDataURL();
}

function render() {
  document.title = count ? \`(\${count}) \${title}\` : title;
  link.href = makeIcon();
  document.querySelector('#icon').src = link.href;
  document.querySelector('#name').textContent = document.title;
  here.ariaPressed = watching;
  away.ariaPressed = !watching;
  say.textContent = watching ? '이 탭을 보고 있어요.' : '지도를 보고 있어요.';
}

function look(now) {
  watching = now;
  if (watching) count = 0;
  render();
}
document.addEventListener('visibilitychange', () => look(!document.hidden));
here.addEventListener('click', () => look(true));
away.addEventListener('click', () => look(false));
document.querySelector('#ring').addEventListener('click', () => {
  if (!watching) count += 1;
  render();
});
look(true);`,
    act: "document.querySelector('#away').click(); for (let i = 0; i < 3; i++) document.querySelector('#ring').click(); document.querySelector('#ring').remove()",
    see: ['document-title', 'event-visibility', 'html:link-icon', 'canvas-to-data-url', 'html:idea-favicon-set', 'notification', 'html:idea-page-title'],
    kw: '탭 제목 바꾸기 새 메시지 알림 안 읽은 개수 파비콘 배지 favicon badge 탭 깜빡임 document.title 새 글 표시',
  },
] satisfies JsEntry[]

// 만들기 · 화면 조각 뒤쪽: 고르고 끌고 재는 작은 화면. 목록 그림은 act 까지 한 뒤의 모습이에요 (npm run pics)
import type { JsEntry } from '../../types'

export default [
  {
    id: 'make-star-rating', name: '별점 주기', ko: '미리 채워 보고 고르기', cat: 'ui', lv: 2, kind: 'make',
    easy: '별에 마우스를 올리면 거기까지 미리 채워지고, 누르면 점수가 정해져요. 마음이 바뀌면 다른 별을 누르고, 안 주고 싶으면 지워요.',
    pro: '별 하나가 라디오 하나라서 화살표 키로 고르기와 폼에 실어 보내기는 브라우저가 맡아요. JS 는 나머지를 해요. 정한 점수는 score 에만 있고, 마우스를 올린 동안은 show() 로 그리기만 해요. 벗어나면 show(score) 로 돌아와요. 라디오는 한번 고르면 사람이 풀 길이 없어서 지우기 단추를 따로 둬요. 점수의 뜻은 aria-label 에 한 번만 적고 화면의 글도 거기서 가져와요.',
    tips: ['지우기를 누르면 그 단추가 숨으면서 초점도 사라져요. 첫 별로 옮겨 둬야 키보드로 이어서 고를 수 있어요.', '같은 별을 한 번 더 눌러 지우게 하면 손가락이 두 번 닿았을 때도 지워져요. 지우는 단추가 따로 있는 편이 나아요.', '손가락에는 올려 두기가 없어요. 누르기 전에 알아야 할 것은 처음부터 글로 적어 둬요.'],
    html: `<form class="rate">
  <h2 id="ask">제주 여행은 어땠나요?</h2>
  <div id="stars" role="radiogroup" aria-labelledby="ask">
    <input type="radio" name="star" value="1" aria-label="1점, 아쉬웠어요">
    <input type="radio" name="star" value="2" aria-label="2점, 그저 그래요">
    <input type="radio" name="star" value="3" aria-label="3점, 괜찮았어요">
    <input type="radio" name="star" value="4" aria-label="4점, 좋았어요">
    <input type="radio" name="star" value="5" aria-label="5점, 또 갈래요">
  </div>
  <div class="foot">
    <span id="say"></span>
    <button type="button" id="clear">지우기</button>
  </div>
</form>`,
    css: `.rate {
  width: 250px;
  padding: 14px 18px;
  border-radius: 16px;
  background: #16205e;
  color: #fff;
}
.rate h2 {
  margin: 0;
  font-size: 17px;
}
.rate :focus-visible { outline: 3px solid #fff; }
#stars { display: flex; }
#stars input {
  width: 50px;
  height: 54px;
  margin: 0;
  border-radius: 10px;
  color: #9aa5e8;
  font: 42px/54px system-ui, sans-serif;
  text-align: center;
  appearance: none;
}
#stars input::before { content: '☆' / ''; }
#stars .on { color: #ffd65a; }
#stars .on::before { content: '★' / ''; }
.foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 40px;
}
.foot button {
  min-height: 40px;
  padding: 0 14px;
  border: 1px solid #9aa5e8;
  border-radius: 8px;
  background: none;
  color: #fff;
  font: inherit;
}`,
    code: `const box = document.querySelector('#stars');
const stars = [...box.querySelectorAll('input')];
const say = document.querySelector('#say');
const clear = document.querySelector('#clear');
let score = 0;

function show(n) {
  stars.forEach((star, i) => star.classList.toggle('on', i < n));
  say.textContent = n ? stars[n - 1].ariaLabel : '별을 눌러 골라요';
}

function pick(n) {
  score = n;
  clear.hidden = n === 0;
  show(n);
}

stars.forEach((star, i) => {
  star.addEventListener('change', () => pick(i + 1));
  star.addEventListener('pointerenter', () => show(i + 1));
});
box.addEventListener('pointerleave', () => show(score));

clear.addEventListener('click', () => {
  stars.forEach((star) => {
    star.checked = false;
  });
  pick(0);
  stars[0].focus();
});
pick(0);`,
    act: "document.querySelectorAll('#stars input')[3].click()",
    see: ['html:make-star-rating', 'css:make-rating', 'html:input-radio', 'event-pointer', 'aria-reflection', 'html:aria-label', 'make-quiz'],
    kw: '별점 평점 별 다섯 개 리뷰 후기 점수 매기기 rating star 별 누르기 취소 마우스 올리면 채우기',
  },
  {
    id: 'make-image-preview', name: '고른 사진 미리보기', ko: '올리기 전에 보고 빼기', cat: 'ui', lv: 3, kind: 'make',
    easy: '사진을 고르면 올리기 전에 작은 그림으로 보여 줘요. 끌어다 놓아도 되고, 잘못 고른 것은 하나씩 뺄 수 있어요.',
    pro: 'URL.createObjectURL(file) 은 파일을 가리키는 blob: 주소를 바로 만들어요. 파일을 다 읽어 긴 글자로 바꾸는 FileReader 보다 가볍고, 다 쓴 주소는 revokeObjectURL() 로 놓아줘요. 파일 칸은 다시 고르면 앞에 고른 것을 버리고, 하나만 뺄 수도 없어요. 그래서 고른 것은 files 배열에 모으고, 바뀔 때마다 DataTransfer 에 담아 input.files 에 통째로 넣어요. 그러면 폼이 보이는 그대로 보내져요.',
    tips: ['accept 는 고르는 창을 거를 뿐 막지는 못해요. 사진이 아닌 파일도 올 수 있으니 file.type 을 다시 봐요.', '아이폰 사진(HEIC)은 그리지 못하는 브라우저가 있어요. alt 에 파일 이름을 적어 두면 그림 대신 이름이 보여요.', '휴대폰 사진은 한 장이 5MB 를 넘기도 해요. file.size 를 보고 너무 크면 올리기 전에 알려 줘요.'],
    html: `<form class="album">
  <label class="drop">
    <b>사진 고르기</b>
    <span>여기에 끌어다 놓아도 돼요.</span>
    <input type="file" id="photos" name="photos" accept="image/*" multiple>
  </label>
  <ul id="list"></ul>
  <p id="say" role="status"></p>
</form>`,
    css: `.album { width: 290px; }
.drop {
  position: relative;
  display: grid;
  justify-items: center;
  padding: 10px;
  border: 2px dashed #9aa5e8;
  border-radius: 14px;
  background: #f4f5ff;
  color: #16205e;
}
.drop:has(:focus-visible) { outline: 3px solid #3451c6; }
.drop input {
  position: absolute;
  inset: 0;
  opacity: 0;
}
#list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
}
#list li { position: relative; }
#list img {
  display: block;
  width: 100%;
  height: 72px;
  border-radius: 10px;
  background: #dbe1ff;
  object-fit: cover;
}
#list button {
  position: absolute;
  top: 0;
  right: 0;
  width: 40px;
  height: 40px;
  border: 0;
  background: radial-gradient(#16205e 12px, transparent 13px);
  color: #fff;
}
#say { margin: 8px 0 0; }`,
    code: `const input = document.querySelector('#photos');
const list = document.querySelector('#list');
const say = document.querySelector('#say');
let files = [];

const isPhoto = (file) => file.type.startsWith('image/');

function makeItem(file) {
  const item = document.createElement('li');
  const image = new Image();
  const remove = document.createElement('button');
  image.src = URL.createObjectURL(file);
  image.alt = file.name;
  remove.type = 'button';
  remove.textContent = '✕';
  remove.ariaLabel = \`\${file.name} 빼기\`;
  remove.addEventListener('click', () => {
    URL.revokeObjectURL(image.src);
    item.remove();
    update(files.filter((other) => other !== file));
    input.focus();
  });
  item.append(image, remove);
  return item;
}

// 칸에 담긴 파일은 하나만 뺄 수 없어서, 남길 것을 모아 통째로 넣어요
function update(next) {
  const bag = new DataTransfer();
  next.forEach((file) => bag.items.add(file));
  files = next;
  input.files = bag.files;
  say.textContent = \`\${files.length}장을 골랐어요.\`;
}

input.addEventListener('change', () => {
  const photos = [...input.files].filter(isPhoto);
  list.append(...photos.map(makeItem));
  update([...files, ...photos]);
});`,
    act: "const b = new DataTransfer(), n = ['mountain.svg', 'night.svg', 'weather.svg'], i = document.querySelector('#photos'); n.forEach((x) => b.items.add(new File([''], x, { type: 'image/svg+xml' }))); i.files = b.files; i.dispatchEvent(new Event('change')); document.querySelectorAll('#list img').forEach((x, k) => { x.src = n[k] })",
    see: ['blob-file', 'html:input-file', 'html:make-photo-upload', 'file-reader', 'html:attr-accept', 'event-drag', 'form-data'],
    kw: '이미지미리보기 이미지 미리보기 사진 업로드 썸네일 파일 선택 preview createObjectURL 드래그 앤 드롭 올리기 전에 보기',
  },
  {
    id: 'make-drag-sort', name: '끌어서 차례 바꾸기', ko: '손잡이로 옮기는 줄', cat: 'ui', lv: 3, kind: 'make',
    easy: '줄 끝의 손잡이를 잡고 끌면 옆줄이 비켜 주면서 차례가 바뀌어요. 손가락으로도 되고, 위아래 화살표 키로도 한 칸씩 옮겨요.',
    pro: '누르면 setPointerCapture() 로 포인터를 붙잡아서 빨리 끌어도 놓치지 않아요. 줄 높이의 반을 넘으면 step() 이 한 칸 옮겨요. 이때 끌고 있는 줄을 옮기면 문서에서 잠깐 빠지면서 붙잡은 포인터와 초점이 풀려요. 그래서 그 줄은 두고 옆줄을 건너편으로 보내요. 손가락을 뗄 때도, 전화가 와서 끊길 때도 lostpointercapture 가 오니 놓는 일은 거기서 한 번만 해요. 바뀐 차례는 places 배열에 있어요.',
    tips: ['손잡이에 touch-action: none 을 안 주면 손가락으로 끌 때 페이지가 굴러가면서 끌기가 끊겨요.', '줄 전체를 손잡이로 삼으면 휴대폰에서 목록을 굴릴 수 없어요. 잡는 곳은 따로 작게 둬요.', '끌기만 되는 목록은 키보드로 쓰는 사람에게 막힌 길이에요. 화살표 키나 위아래 단추를 꼭 같이 둬요.'],
    html: `<section class="route">
  <h2 id="title">첫날 들를 곳</h2>
  <ol id="list" aria-labelledby="title"></ol>
  <p id="how">손잡이를 끌거나 위아래 화살표로 옮겨요.</p>
  <p id="say" role="status"></p>
</section>`,
    css: `.route { width: 270px; }
.route h2 {
  margin: 0 0 8px;
  font-size: 18px;
}
#list {
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: stop;
}
#list li {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 46px;
  border-bottom: 1px solid #d5d9e0;
  background: #fff;
  color: #1b1d22;
  counter-increment: stop;
}
#list li::before {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #3451c6;
  color: #fff;
  content: counter(stop);
  font-weight: 700;
  line-height: 26px;
  text-align: center;
}
#list .held {
  position: relative;
  z-index: 1;
  border-radius: 10px;
  background: #dbe1ff;
  box-shadow: 0 6px 18px rgb(22 32 94 / 0.35);
}
#list button {
  width: 46px;
  height: 46px;
  margin-left: auto;
  border: 0;
  background: none;
  color: #555b66;
  font-size: 22px;
  cursor: grab;
  touch-action: none;
}
.route p {
  margin: 8px 0 0;
  color: #555b66;
}`,
    code: `const places = ['공항', '바닷길', '귤밭', '숙소'];
const list = document.querySelector('#list');
const say = document.querySelector('#say');

// 한 칸 옮기고, 옮긴 만큼의 높이를 돌려줘요. 끝이면 0 이에요
function step(row, way) {
  const at = [...list.children].indexOf(row);
  const other = list.children[at + way];
  if (!other) return 0;
  [places[at], places[at + way]] = [places[at + way], places[at]];
  if (way > 0) row.before(other);
  else row.after(other);
  say.textContent = \`\${places[at + way]}, \${at + way + 1}번째로 옮겼어요.\`;
  return way * row.offsetHeight;
}

function makeRow(place) {
  const row = document.createElement('li');
  const grip = document.createElement('button');
  let from;
  grip.textContent = '≡';
  grip.ariaLabel = \`\${place} 옮기기\`;
  grip.setAttribute('aria-describedby', 'how');
  row.append(place, grip);

  grip.addEventListener('pointerdown', (event) => {
    if (event.button) return; // 왼쪽 단추와 손가락은 0 이에요
    grip.setPointerCapture(event.pointerId);
    from = event.clientY;
    row.classList.add('held');
  });
  grip.addEventListener('pointermove', ({ pointerId, clientY }) => {
    if (!grip.hasPointerCapture(pointerId)) return;
    const far = Math.round((clientY - from) / row.offsetHeight);
    for (let i = 0; i < Math.abs(far); i++) from += step(row, Math.sign(far));
    row.style.translate = \`0 \${clientY - from}px\`;
  });
  grip.addEventListener('lostpointercapture', () => {
    row.classList.remove('held');
    row.style.translate = '';
  });
  grip.addEventListener('keydown', (event) => {
    const way = { ArrowUp: -1, ArrowDown: 1 }[event.key];
    if (!way) return;
    event.preventDefault();
    step(row, way);
  });
  return row;
}
list.append(...places.map(makeRow));`,
    act: "Element.prototype.setPointerCapture = () => {}; Element.prototype.hasPointerCapture = () => true; const g = document.querySelectorAll('#list button')[2], y = g.getBoundingClientRect().y; const go = (t, d) => g.dispatchEvent(new PointerEvent(t, { clientY: y + d, pointerId: 1 })); go('pointerdown', 0); go('pointermove', -32); document.querySelectorAll('.route h2, .route p, li:last-child').forEach((x) => x.remove())",
    see: ['pointer-capture', 'event-pointer', 'before-after', 'html:attr-draggable', 'css:touch-action', 'key-names', 'destructuring-array', 'make-before-after'],
    kw: '드래그 정렬 순서 바꾸기 드래그 앤 드롭 drag sort sortable 목록 순서 변경 손잡이 터치로 끌기',
  },
  {
    id: 'make-autocomplete', name: '적으면 권해 주기', ko: '화살표로 고르는 도시', cat: 'ui', lv: 3, kind: 'make',
    easy: '첫 글자만 적어도 그 글자로 시작하는 도시를 아래에 권해 줘요. 위아래 화살표로 고르고 Enter 를 누르면 칸에 채워져요.',
    pro: '초점은 내내 입력 칸에 있어요. 화살표로 옮긴 줄은 aria-activedescendant 에 그 줄의 id 를 적어 낭독기에 알려요. 상태는 권할 도시 found 와 가리키는 번호 now 둘이고, 바뀔 때마다 show() 가 목록을 새로 그려요. 한글은 제주를 치는 동안 젲 을 거쳐서 잠깐 맞는 것이 없어져요. 그래서 끝 글자 하나만 안 맞으면 앞의 목록을 그대로 둬서 깜빡이지 않게 해요. 목록에서 mousedown 을 막는 것은, 누르는 순간 칸이 초점을 잃고 목록이 먼저 닫히기 때문이에요.',
    tips: ['한글을 치다가 화살표나 Enter 를 누르면 keydown 이 두 번 오는 브라우저가 있어요. 조합하는 중의 것은 넘겨야 두 칸씩 안 뛰어요.', '권한 것만 고르게 할지, 없는 도시도 적게 할지 먼저 정해요. 이 칸은 무엇이든 적을 수 있으니 보낼 때 맞는지 봐요.', '몇 안 되는 것을 권하기만 하면 되는 칸은 datalist 로도 돼요. 생김새를 바꿀 수 없는 대신 JS 가 없어도 돼요.'],
    html: `<form class="go">
  <label for="city">어디로 가나요?</label>
  <input id="city" name="city" autocomplete="off" role="combobox"
    aria-autocomplete="list" aria-controls="list" aria-expanded="false">
  <ul id="list" role="listbox" aria-label="권하는 도시" hidden></ul>
  <img src="mountain.svg" alt="산 위로 뜬 해">
  <button>날씨 보기</button>
</form>`,
    css: `.go {
  position: relative;
  width: 260px;
}
.go label { font-weight: 700; }
.go input {
  box-sizing: border-box;
  width: 100%;
  margin: 6px 0 8px;
  padding: 10px 14px;
  border: 2px solid #3451c6;
  border-radius: 12px;
  font: inherit;
}
#list {
  position: absolute;
  width: 100%;
  margin: 0;
  padding: 6px;
  box-sizing: border-box;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 6px 24px rgb(22 32 94 / 0.25);
  color: #1b1d22;
  list-style: none;
}
#list li {
  padding: 8px 10px;
  border-radius: 8px;
}
#list b { color: #3451c6; }
#list li:hover { background: #f4f5ff; }
#list [aria-selected="true"] { background: #dbe1ff; }
.go img {
  width: 100%;
  height: 130px;
  border-radius: 12px;
  object-fit: cover;
}
.go button {
  width: 100%;
  padding: 10px;
  border: 0;
  border-radius: 12px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    code: `const cities = '서울 서귀포 서산 부산 부여 제주 제천 강릉 강화 전주 여수'.split(' ');
const input = document.querySelector('#city');
const list = document.querySelector('#list');
let found = [];
let now = -1;

function makeRow(city, i) {
  const row = document.createElement('li');
  const typed = document.createElement('b');
  const { length } = input.value.trim();
  typed.textContent = city.slice(0, length);
  row.append(typed, city.slice(length));
  row.id = \`city-\${i}\`;
  row.role = 'option';
  row.ariaSelected = i === now;
  row.addEventListener('click', () => {
    input.value = city;
    show([]);
  });
  return row;
}

function show(next, at = -1) {
  found = next;
  now = at;
  list.replaceChildren(...found.map(makeRow));
  list.hidden = found.length === 0;
  input.ariaExpanded = !list.hidden;
  input.setAttribute('aria-activedescendant', now < 0 ? '' : \`city-\${now}\`);
}

input.addEventListener('input', () => {
  const word = input.value.trim();
  const next = cities.filter((city) => word && city.startsWith(word));
  // 끝 글자는 아직 조합하는 중일 수 있어요. 그 앞까지 맞으면 목록을 그대로 둬요
  const keep = word && found.some((city) => city.startsWith(word.slice(0, -1)));
  if (next.length || !keep) show(next);
});
input.addEventListener('keydown', (event) => {
  if (event.isComposing || !found.length) return;
  const to = { ArrowDown: now + 1, ArrowUp: Math.max(now, 0) - 1 }[event.key];
  if (to !== undefined) show(found, (to + found.length) % found.length);
  else if (event.key === 'Enter' && now >= 0) list.children[now].click();
  else if (event.key === 'Escape') show([]);
  else return;
  event.preventDefault();
});
input.addEventListener('blur', () => show([]));
list.addEventListener('mousedown', (event) => event.preventDefault());`,
    act: "const i = document.querySelector('#city'); i.value = '서'; i.dispatchEvent(new InputEvent('input')); for (let k = 0; k < 2; k++) i.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' })); document.querySelector('#list').style.position = 'static'; document.querySelectorAll('.go :is(label, img, button)').forEach((x) => x.remove())",
    see: ['html:aria-autocomplete', 'html:aria-activedescendant', 'html:role-combobox', 'html:datalist', 'event-composition', 'string-starts-with', 'make-live-search', 'make-trie'],
    kw: '자동 완성 자동완성 autocomplete 검색어 추천 제안 combobox 콤보박스 입력하면 목록 화살표 키 선택',
  },
  {
    id: 'make-countdown', name: '남은 시간', ko: '해돋이까지 1초씩 줄기', cat: 'ui', lv: 2, kind: 'make',
    easy: '정한 때까지 며칠, 몇 시간, 몇 분, 몇 초가 남았는지 1초마다 줄어들며 보여 줘요. 여행 떠나는 날이나 표 파는 때를 알릴 때 써요.',
    pro: '남은 시간을 변수에 두고 1씩 빼지 않고, 부를 때마다 goal 에서 지금 시각을 빼서 새로 구해요. 탭이 뒤에 있으면 타이머가 늦게 오는데, 이렇게 하면 돌아왔을 때 바로 맞아요. 나눈 몫이 그 칸의 수이고, 나머지를 다음 칸으로 넘겨요. 다음은 1초 뒤가 아니라 초가 바뀌는 바로 그때(ms % 1000)에 불러요. setInterval 로 1초마다 부르면 숫자가 늦게 바뀌고, 어쩌다 하나를 건너뛰기도 해요.',
    tips: ["시간대 없이 적은 때는 보는 사람의 시간대로 셈해요. '2027-01-01' 처럼 날짜만 적으면 UTC 로 봐요. 온 세계가 같이 끝나야 하면 '2027-01-01T07:40:00+09:00' 처럼 적어요.", '숫자에 aria-live 를 달면 낭독기가 1초마다 읽어요. role="timer" 는 가만히 있다가 사람이 물어볼 때만 읽어 줘요.', '기기의 시계는 틀릴 수 있어요. 표를 파는 때처럼 꼭 맞아야 하면 서버가 준 시각과 벌어진 만큼을 더해서 셈해요.'],
    html: `<section class="until">
  <h2>강릉 새해 해돋이까지</h2>
  <p id="left" role="timer">
    <span><b id="day"></b>일</span>
    <span><b id="hour"></b>시간</span>
    <span><b id="minute"></b>분</span>
    <span><b id="second"></b>초</span>
  </p>
</section>`,
    css: `.until {
  width: 290px;
  padding-bottom: 44px;
  border-radius: 18px;
  background:
    radial-gradient(circle at 50% 100%, #ffd65a 30px, transparent 31px),
    linear-gradient(#16205e, #3451c6 55%, #b3400a);
  color: #fff;
  text-align: center;
}
.until h2 {
  margin: 0;
  padding: 14px 0 6px;
  font-size: 17px;
}
#left {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin: 0;
}
#left span {
  width: 58px;
  padding: 4px 0;
  border-radius: 12px;
  background: rgb(255 255 255 / 0.16);
}
#left b {
  display: block;
  font-size: 30px;
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
}`,
    code: `const left = document.querySelector('#left');
const sizes = { day: 86400, hour: 3600, minute: 60, second: 1 };
const goal = new Date(new Date().getFullYear(), 0, 1, 7, 40);
// 올해 것이 벌써 지났으면 다음 해로 넘겨요
if (goal < Date.now()) goal.setFullYear(goal.getFullYear() + 1);

function tick() {
  const ms = goal - Date.now();
  if (ms <= 0) {
    left.textContent = '해가 떴어요. 새해 복 많이 받으세요!';
    return;
  }
  let rest = Math.ceil(ms / 1000);
  for (const [name, size] of Object.entries(sizes)) {
    const n = Math.floor(rest / size);
    left.querySelector(\`#\${name}\`).textContent = \`\${n}\`.padStart(2, '0');
    rest -= n * size;
  }
  setTimeout(tick, ms % 1000 || 1000);
}
tick();`,
    see: ['set-timeout', 'date-diff', 'date-new', 'string-pad-start', 'html:role-timer', 'make-dday', 'make-duration', 'make-stopwatch'],
    kw: '카운트다운 countdown 남은 시간 타이머 디데이 d-day 몇일 몇시간 이벤트 마감 초읽기',
  },
  {
    id: 'make-stopwatch', name: '초시계', ko: '재고 멈추고 구간 나누기', cat: 'ui', lv: 2, kind: 'make',
    easy: '시작을 누르면 100분의 1초까지 올라가고, 멈췄다가 이어서 잴 수 있어요. 재는 동안 구간을 누르면 그때까지 걸린 시간이 남아요.',
    pro: '숫자를 조금씩 더하지 않아요. 시작한 때(began)를 적어 두고, 그릴 때마다 지금에서 빼요. 멈추면 거기까지를 saved 에 옮겨 담고 began 을 null 로 비워요. 재는 중인지도 began 하나로 알 수 있어요. 화면은 requestAnimationFrame 으로 그려서, 그리기가 밀려도 시간은 어긋나지 않아요. 그리기를 걸 때마다 앞에 건 것을 지우니, 시작을 빨리 여러 번 눌러도 겹쳐 돌지 않아요.',
    tips: ['setInterval 로 10 밀리초마다 10 을 더하면 진짜 시간보다 늦어져요. 정한 때보다 늦게 불린 만큼이 쌓여요.', '숫자마다 너비가 다른 글꼴은 초가 바뀔 때 글이 떨려요. tabular-nums 를 주면 모든 숫자가 같은 너비가 돼요.', '기기가 잠든 동안에는 performance.now() 도 멈춰 있는 곳이 많아요. 그 시간까지 재야 하면 Date.now() 를 써요.'],
    html: `<section class="watch">
  <p id="time" role="timer"></p>
  <button id="side"></button>
  <button id="main"></button>
  <ol id="laps" aria-live="polite"></ol>
</section>`,
    css: `.watch {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  width: 260px;
  padding: 6px 16px 14px;
  border-radius: 18px;
  background: #16205e;
  color: #fff;
}
#time {
  grid-column: span 2;
  margin: 0;
  font-size: 52px;
  font-variant-numeric: tabular-nums;
  font-weight: 700;
  line-height: 1.3;
  text-align: center;
}
.watch button {
  height: 46px;
  border: 0;
  border-radius: 23px;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
  font-weight: 700;
}
#main { background: #ffd65a; }
.watch :focus-visible {
  outline: 3px solid #fff;
  outline-offset: 2px;
}
#laps {
  display: grid;
  grid-column: span 2;
  margin: 0;
  padding: 0;
  list-style: none;
}
#laps li {
  padding: 4px 10px;
  border-bottom: 1px solid #3451c6;
  font-variant-numeric: tabular-nums;
  text-align-last: justify;
}`,
    code: `const time = document.querySelector('#time');
const main = document.querySelector('#main');
const side = document.querySelector('#side');
const laps = document.querySelector('#laps');
let saved = 0;
let began = null;
let marks = [0];
let frame;

const passed = () => saved + (began === null ? 0 : performance.now() - began);

function format(ms) {
  const parts = [ms / 60000, (ms / 1000) % 60, (ms / 10) % 100];
  const [m, s, c] = parts.map((n) => \`\${Math.floor(n)}\`.padStart(2, '0'));
  return \`\${m}:\${s}.\${c}\`;
}

function draw() {
  time.textContent = format(passed());
  cancelAnimationFrame(frame);
  if (began !== null) frame = requestAnimationFrame(draw);
}

function render() {
  main.textContent = began === null ? '시작' : '멈춤';
  side.textContent = began === null ? '처음으로' : '구간';
  draw();
}

function addLap() {
  const row = document.createElement('li');
  marks.push(passed());
  const [from, to] = marks.slice(-2);
  row.textContent = \`\${marks.length - 1}구간 \${format(to - from)}\`;
  laps.prepend(row);
}

main.addEventListener('click', () => {
  saved = passed();
  began = began === null ? performance.now() : null;
  render();
});
side.addEventListener('click', () => {
  if (began !== null) return addLap();
  saved = 0;
  marks = [0];
  laps.replaceChildren();
  render();
});
render();`,
    act: "let t = 1; performance.now = () => t; const go = document.querySelector('#main'), lap = document.querySelector('#side'); go.click(); t = 5211; lap.click(); t = 12481; lap.click()",
    see: ['performance-now', 'request-animation-frame', 'string-pad-start', 'css:font-variant-numeric', 'html:role-timer', 'make-countdown', 'make-reaction', 'make-pomodoro'],
    kw: '스톱워치 stopwatch 타이머 시간 재기 기록 랩 타임 lap 달리기 시작 정지 리셋 초시계 만들기',
  },
  {
    id: 'make-clock', name: '바늘 시계', ko: '시각을 각도로 바꾸기', cat: 'ui', lv: 2, kind: 'make',
    easy: '지금 시각을 바늘 셋으로 보여 주는 시계예요. 한 바퀴 360도를 시침은 12로, 분침과 초침은 60으로 나눠서 얼마나 돌릴지 정해요.',
    pro: '분침은 1분에 6도, 시침은 1시간에 30도 돌아요. 10시 30분이면 시침이 10 과 11 사이에 있어야 하니, 분을 60 으로 나눠 시에 더한 다음 각도로 바꿔요. 숫자 열둘은 sin 과 cos 로 자리를 구해요. 12시가 위쪽이라 x 는 sin, y 는 -cos 이에요. viewBox 를 -50 부터 시작해서 한가운데가 (0, 0) 이에요. SVG 는 그 점을 중심으로 돌리니 바늘의 중심을 따로 적지 않아도 돼요.',
    tips: ['초침에 transition 을 걸면 59초에서 0초로 갈 때 거꾸로 한 바퀴를 돌아요. 0 으로 돌리지 말고 각도를 계속 늘려 가요.', '바늘만 있으면 낭독기로는 몇 시인지 알 수 없어요. 그림은 aria-hidden 으로 감추고 시각을 글로도 적어요.', '다른 도시의 시각은 몇 시간을 더해서 구하지 않아요. 여름에 시계를 당기는 곳이 있으니 Intl.DateTimeFormat 의 timeZone 에 맡겨요.'],
    html: `<figure class="clock">
  <svg viewBox="-50 -50 100 100" aria-hidden="true">
    <circle r="48"/>
    <g id="numbers"></g>
    <line id="hour" y2="-22"/>
    <line id="minute" y2="-32"/>
    <line id="second" y1="8" y2="-36"/>
  </svg>
  <figcaption id="time"></figcaption>
</figure>`,
    css: `.clock {
  width: 190px;
  margin: 0;
  text-align: center;
}
.clock circle {
  fill: #f4f5ff;
  stroke: #16205e;
  stroke-width: 4;
}
.clock text {
  dominant-baseline: central;
  fill: #16205e;
  font-size: 9px;
  font-weight: 700;
  text-anchor: middle;
}
.clock line {
  stroke: #16205e;
  stroke-linecap: round;
  stroke-width: 4;
}
.clock #minute { stroke-width: 2.5; }
.clock #second {
  stroke: #b3400a;
  stroke-width: 1;
}
.clock figcaption {
  font-variant-numeric: tabular-nums;
  font-weight: 700;
}`,
    code: `const numbers = document.querySelector('#numbers');
const time = document.querySelector('#time');

for (let n = 1; n <= 12; n++) {
  const angle = (n / 12) * 2 * Math.PI;
  const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  text.textContent = n;
  text.setAttribute('x', Math.sin(angle) * 38);
  text.setAttribute('y', -Math.cos(angle) * 38);
  numbers.append(text);
}

function turn(hand, degrees) {
  document.querySelector(hand).setAttribute('transform', \`rotate(\${degrees})\`);
}

function tick() {
  const now = new Date();
  const second = now.getSeconds();
  const minute = now.getMinutes() + second / 60;
  const hour = now.getHours() + minute / 60;
  turn('#second', second * 6);
  turn('#minute', minute * 6);
  turn('#hour', hour * 30);
  time.textContent = now.toLocaleTimeString('ko-KR');
  // 다음 초가 되는 때에 맞춰 다시 불러요
  setTimeout(tick, 1000 - now.getMilliseconds());
}
tick();`,
    act: "const s = document.querySelector('#second'); s.setAttribute('transform', 'rotate(210)'); document.querySelector('#minute').setAttribute('transform', 'rotate(3.5)'); document.querySelector('#time').textContent = '오전 10:00:35'",
    see: ['math-trig', 'date-get', 'set-timeout', 'html:svg-viewbox', 'html:svg-line', 'svg-element', 'css:make-clock', 'intl-date-time-format'],
    kw: '아날로그 시계 analog clock 시침 분침 초침 각도 rotate 현재 시각 시계 만들기 벽시계',
  },
  {
    id: 'make-calendar', name: '달력', ko: '앞뒤로 넘기는 한 달', cat: 'ui', lv: 2, kind: 'make',
    easy: '이번 달을 일곱 칸씩 늘어놓고 오늘에 동그라미를 쳐요. 화살표를 누르면 앞 달과 다음 달로 넘어가고, 달마다 다른 시작 요일도 알아서 맞아요.',
    pro: '1일에서 그날의 요일 수만큼 앞으로 가면 첫 줄의 일요일이에요. 거기서 하루씩 더하며 일곱 칸을 채우고, 다음 달이 나오면 멈춰요. 며칠까지 있는지, 윤년인지는 Date 가 알아서 넘겨 주니 셈하지 않아요. 보고 있는 달은 늘 1일인 shown 에 담아요. 오늘 날짜를 그대로 쓰면 1월 31일에서 다음 달을 눌렀을 때 2월 31일이 3월로 넘어가 2월을 건너뛰어요.',
    tips: ['낭독기가 날마다 요일을 같이 읽게 진짜 표로 만들어요. 제목 줄의 th 가 그 칸의 요일이 돼요.', '날을 고르는 달력이라면 칸마다 button 을 넣고 화살표 키로 옮기게 해요. 하루만 고르면 되는 곳은 input type="date" 가 먼저예요.', '두 날짜가 같은 날인지는 === 로 알 수 없어요. 서로 다른 객체라서, 글자로 바꾼 toDateString() 끼리 견줘요.'],
    html: `<section class="month">
  <header>
    <button id="prev" aria-label="앞 달">‹</button>
    <h2 id="title" aria-live="polite"></h2>
    <button id="next" aria-label="다음 달">›</button>
  </header>
  <table aria-labelledby="title">
    <thead>
      <tr>
        <th>일</th>
        <th>월</th>
        <th>화</th>
        <th>수</th>
        <th>목</th>
        <th>금</th>
        <th>토</th>
      </tr>
    </thead>
    <tbody id="days"></tbody>
  </table>
</section>`,
    css: `.month { width: 280px; }
.month header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.month h2 {
  margin: 0;
  font-size: 18px;
}
.month button {
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: #dbe1ff;
  color: #16205e;
  font-size: 22px;
}
.month table {
  width: 100%;
  border-spacing: 0;
  table-layout: fixed;
  text-align: center;
}
.month th { color: #555b66; }
.month td { padding: 2px 0; }
.month :is(th, td):first-child { color: #c4223a; }
.month td.other { color: #6b7080; }
.month td[aria-current] {
  background: radial-gradient(circle, #3451c6 13px, transparent 14px);
  color: #fff;
  font-weight: 700;
}`,
    code: `const title = document.querySelector('#title');
const days = document.querySelector('#days');
const today = new Date();
const mark = today.toDateString();
const shown = new Date(today.getFullYear(), today.getMonth(), 1);

function render() {
  const month = shown.getMonth();
  const day = new Date(shown);
  title.textContent = \`\${shown.getFullYear()}년 \${month + 1}월\`;
  days.replaceChildren();
  // 1일이 든 주의 일요일로 가요
  day.setDate(1 - day.getDay());
  do {
    const row = days.insertRow();
    for (let i = 0; i < 7; i++) {
      const cell = row.insertCell();
      cell.textContent = day.getDate();
      cell.classList.toggle('other', day.getMonth() !== month);
      if (day.toDateString() === mark) cell.ariaCurrent = 'date';
      day.setDate(day.getDate() + 1);
    }
  } while (day.getMonth() === month);
}

function move(months) {
  shown.setMonth(shown.getMonth() + months);
  render();
}

document.querySelector('#prev').addEventListener('click', () => move(-1));
document.querySelector('#next').addEventListener('click', () => move(1));
render();`,
    see: ['date-day-of-week', 'date-set', 'date-new', 'html:make-calendar', 'html:input-date', 'html:aria-current', 'make-days-in-month', 'html:role-grid'],
    kw: '캘린더 calendar 달력 만들기 월 이동 이번 달 다음 달 오늘 표시 요일 맞추기 날짜 선택 datepicker',
  },
  {
    id: 'make-calculator', name: '계산기', ko: '단추 열여섯 개로 셈하기', cat: 'ui', lv: 3, kind: 'make',
    easy: '숫자와 셈 단추를 차례로 누르면 답이 나와요. 자판의 숫자와 + - * / 로 쳐도 되고, Enter 는 답, Esc 는 모두 지우기예요.',
    pro: '상태는 넷이에요. 화면의 수 now, 앞의 수 before, 고른 셈 sign, 다음 숫자부터 새로 적을지를 담은 fresh 예요. 셈 단추를 누르면 기다리던 앞의 셈부터 끝내요. 그래서 3 + 4 × 2 는 14 예요. 주머니 계산기처럼 누른 차례대로 셈하는 거예요. 단추의 value 를 자판의 키 이름(event.key)과 같게 적어 둬서, 누르든 치든 press() 하나로 들어와요. 0 으로 나누면 Infinity 나 NaN 이 되니 isFinite() 로 알아봐요.',
    tips: ['안 끝나는 답은 보여 줄 때만 열 자리로 줄여요. 셈에 쓸 값까지 줄이면 1 ÷ 3 × 3 이 1 이 안 돼요.', '마우스로 누른 단추에 초점이 남아 있으면 Enter 를 쳤을 때 답 대신 그 단추가 또 눌려요. 그래서 blur() 로 초점을 떼요.', '적은 식을 통째로 eval() 에 넣으면 편해 보여도, 글 속에 든 코드까지 그대로 돌아가요. 셈마다 함수를 따로 둬요.'],
    html: `<section class="calc">
  <output id="screen">0</output>
  <div id="pad">
    <button value="7">7</button>
    <button value="8">8</button>
    <button value="9">9</button>
    <button value="/" aria-label="나누기">÷</button>
    <button value="4">4</button>
    <button value="5">5</button>
    <button value="6">6</button>
    <button value="*" aria-label="곱하기">×</button>
    <button value="1">1</button>
    <button value="2">2</button>
    <button value="3">3</button>
    <button value="-" aria-label="빼기">−</button>
    <button value="Escape" aria-label="모두 지우기">C</button>
    <button value="0">0</button>
    <button value="Enter" aria-label="답 보기">=</button>
    <button value="+" aria-label="더하기">+</button>
  </div>
</section>`,
    css: `.calc {
  width: 230px;
  padding: 10px 12px 12px;
  border-radius: 18px;
  background: #16205e;
}
#screen {
  display: block;
  padding: 0 8px 6px;
  color: #fff;
  font-size: 26px;
  font-weight: 700;
  line-height: 1.4;
  overflow: hidden;
  text-align: right;
  text-overflow: ellipsis;
  white-space: nowrap;
}
#pad {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
}
#pad button {
  height: 42px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: #fff;
  color: #16205e;
  font: inherit;
  font-size: 20px;
  font-weight: 700;
}
#pad button:nth-child(4n) { background: #ffd65a; }
#pad button:active { translate: 0 2px; }
#pad button:focus-visible { outline: 3px solid #9aa5e8; }
#pad .on { box-shadow: inset 0 0 0 3px #b3400a; }
#pad [value="Escape"] { background: #dbe1ff; }
#pad [value="Enter"] {
  background: #3451c6;
  color: #fff;
}`,
    code: `const screen = document.querySelector('#screen');
const pad = document.querySelector('#pad');
const ops = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '*': (a, b) => a * b,
  '/': (a, b) => a / b,
};
let [now, before, sign, fresh] = [0, 0, '', true];

function show(n) {
  const size = Math.abs(n);
  if (n === 0) return '0'; // -0 도 0 으로 보여 줘요
  if (!Number.isFinite(n)) return '나눌 수 없어요';
  if (size >= 1e10 || size < 1e-6) return n.toExponential(5);
  return n.toLocaleString('ko-KR', { maximumSignificantDigits: 10 });
}

function press(key) {
  if (/\\d/.test(key)) {
    if (fresh) now = 0;
    if (now < 1e8) now = now * 10 + Number(key);
    fresh = false;
  } else if (key === 'Escape') {
    [now, before, sign, fresh] = [0, 0, '', true];
  } else {
    if (sign && !fresh) now = ops[sign](before, now);
    before = now;
    sign = key === 'Enter' ? '' : key;
    fresh = true;
  }
  screen.textContent = show(now);
  [...pad.children].forEach((button) => {
    button.classList.toggle('on', fresh && button.value === sign);
  });
}

pad.addEventListener('click', ({ target, detail }) => {
  if (target !== pad) press(target.value);
  if (detail) target.blur();
});
addEventListener('keydown', (event) => {
  const { key, target } = event;
  if (event.ctrlKey || event.metaKey) return;
  if (![...pad.children].some((button) => button.value === key)) return;
  // 키보드로 찾아간 단추에서 누른 Enter 는 그 단추를 누르는 거예요
  if (key === 'Enter' && target !== document.body) return;
  event.preventDefault();
  press(key);
});`,
    act: 'for (const k of [...\'120000/3\', \'Enter\']) document.querySelector(`#pad [value="${k}"]`).click()',
    see: ['idea-state-machine', 'idea-lookup-table', 'event-delegation', 'event-keydown', 'floating-point', 'to-locale-string', 'number-is-finite', 'make-counter'],
    kw: '계산기 calculator 사칙연산 더하기 빼기 곱하기 나누기 버튼 키보드 입력 숫자판 전자 계산기',
  },
  {
    id: 'make-converter', name: '단위 바꾸기', ko: '섭씨와 화씨 서로 바꾸기', cat: 'ui', lv: 2, kind: 'make',
    easy: '섭씨를 적으면 화씨가, 화씨를 적으면 섭씨가 바로 바뀌어요. 아래 막대는 얼마나 더운지 색으로 알려 줘요.',
    pro: '두 칸이 서로를 고치게 하면 주고받을 때마다 반올림한 값이 조금씩 달라져요. 그래서 기준은 celsius 하나만 두고, 어느 칸에 적든 toC() 로 섭씨로 바꿔 담아요. 화면은 그 값을 보고 나머지를 다시 적어요. 적고 있는 칸은 건드리지 않아서 커서가 뛰지 않아요. 단위를 더하려면 rules 에 섭씨로 가는 법과 오는 법만 적으면 돼요. 단위끼리 하나하나 짝지을 때보다 식이 훨씬 적어요.',
    tips: ['반올림은 화면에 적을 때만 해요. 18도를 화씨로 바꿨다가 되돌리면 18.000000000000004 처럼 나와서 그대로는 못 보여 줘요.', '숫자 칸을 비우면 valueAsNumber 는 NaN 이에요. 0 으로 쳐서 화씨 32도를 보여 주지 말고 다른 칸도 비워요.', 'inputmode="decimal" 을 적으면 아이폰에 빼기 키가 없는 숫자판이 떠요. 영하가 있는 칸에는 적지 않아요.'],
    html: `<form class="temp" id="temp">
  <label for="c">섭씨 °C</label>
  <label for="f">화씨 °F</label>
  <input type="number" id="c" step="any">
  <input type="number" id="f" step="any">
  <i></i>
  <p id="say" role="status"></p>
</form>`,
    css: `.temp {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px 14px;
  width: 280px;
}
.temp label { font-weight: 700; }
.temp input {
  min-width: 0;
  padding: 8px 12px;
  border: 2px solid #8a90a0;
  border-radius: 10px;
  color: #16205e;
  font: inherit;
  font-size: 26px;
  font-weight: 700;
}
.temp i {
  position: relative;
  grid-column: span 2;
  height: 14px;
  margin-top: 14px;
  border-radius: 7px;
  background: linear-gradient(90deg, #3451c6, #9fc3ff, #ffd65a, #c4223a);
}
.temp i::before {
  position: absolute;
  top: -5px;
  left: calc(var(--at) * (100% - 24px));
  width: 16px;
  height: 16px;
  border: 4px solid #16205e;
  border-radius: 50%;
  background: #fff;
  content: '';
}
.temp p {
  grid-column: span 2;
  min-height: 1lh;
  margin: 6px 0 0;
}`,
    code: `const form = document.querySelector('#temp');
const inputs = [...form.querySelectorAll('input')];
const say = document.querySelector('#say');
// 단위마다 섭씨로 가는 법과 섭씨에서 오는 법
const rules = {
  c: { toC: (n) => n, fromC: (c) => c },
  f: { toC: (n) => (n - 32) / 1.8, fromC: (c) => c * 1.8 + 32 },
};
const clothes = [
  [-Infinity, '장갑과 목도리까지 챙겨요.'],
  [5, '두꺼운 외투를 입어요.'],
  [12, '가벼운 겉옷이 좋아요.'],
  [20, '긴소매 하나면 돼요.'],
  [26, '반소매를 입어요.'],
];
let celsius = 18;

function render(typing) {
  inputs.forEach((input) => {
    if (input === typing) return;
    const n = rules[input.id].fromC(celsius);
    input.value = Number.isNaN(n) ? '' : Math.round(n * 10) / 10;
  });
  // 영하 20도부터 영상 40도까지를 막대의 처음과 끝으로 봐요
  const at = Math.min(Math.max((celsius + 20) / 60, 0), 1);
  form.style.setProperty('--at', at || 0);
  say.textContent = clothes.findLast(([from]) => celsius >= from)?.[1] ?? '';
}

inputs.forEach((input) => {
  input.addEventListener('input', () => {
    celsius = rules[input.id].toC(input.valueAsNumber);
    render(input);
  });
});
render();`,
    see: ['event-input', 'html:input-number', 'math-round', 'floating-point', 'html:attr-inputmode', 'idea-lookup-table', 'css:fn-linear-gradient'],
    kw: '단위 변환 변환기 섭씨 화씨 온도 변환 converter celsius fahrenheit 환산 인치 센티미터 마일 킬로미터',
  },
  {
    id: 'make-cart', name: '장바구니', ko: '수를 바꾸면 합계도 바로', cat: 'ui', lv: 2, kind: 'make',
    easy: '물건마다 수를 늘리고 줄이면 값과 합계가 바로 바뀌어요. 하나 남은 것을 또 빼면 목록에서 사라져요.',
    pro: '배열 cart 에는 물건마다 이름과 값, 고른 수만 담아요. 합계와 배송비는 적어 두지 않고 그릴 때마다 reduce() 로 새로 셈해요. 적어 둔 것이 없으니 서로 어긋날 일도 없어요. 줄은 template 을 복사해 처음에 한 번만 만들고, 그 뒤로는 숫자만 고쳐요. 더할 수를 단추의 data-step 에 적어 둬서 리스너는 목록에 하나만 걸어요. 수가 0 이 되면 배열과 화면에서 같이 빼고 초점은 옆줄로 옮겨요.',
    tips: ['바뀔 때마다 목록을 통째로 다시 그리면 누르던 단추가 사라져서 초점을 잃어요. 키보드로 쓰는 사람은 맨 앞부터 다시 찾아와야 해요.', '화면의 값은 개발자 도구로 누구나 고칠 수 있어요. 서버는 물건 번호와 수만 받아서 낼 돈을 다시 셈해요.', '12.34달러처럼 소수가 있는 돈은 1234센트로 담아요. 소수로 더하면 0.1 + 0.2 처럼 끝자리가 어긋나요.'],
    html: `<section class="cart">
  <h2>여행 가방에 담을 것</h2>
  <ul id="list"></ul>
  <p id="say" tabindex="-1"></p>
  <p class="sum">합계 <output id="total"></output></p>
</section>
<template id="row">
  <li>
    <b></b>
    <button data-step="-1" aria-label="하나 빼기">−</button>
    <output></output>
    <button data-step="1" aria-label="하나 더하기">+</button>
    <span></span>
  </li>
</template>`,
    css: `.cart { width: 310px; }
.cart h2 {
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
  grid-template-columns: 1fr 40px 32px 40px minmax(84px, auto);
  align-items: center;
  padding: 6px 0;
  border-bottom: 1px solid #d5d9e0;
}
#list output {
  font-weight: 700;
  text-align: center;
}
#list span { text-align: right; }
#list button {
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: #dbe1ff;
  color: #16205e;
  font-size: 20px;
}
#say {
  margin: 8px 0 0;
  color: #555b66;
}
.sum {
  display: flex;
  justify-content: space-between;
  margin: 0;
  color: #16205e;
  font-size: 20px;
  font-weight: 700;
}`,
    code: `const cart = [
  { name: '접는 우산', price: 12000, count: 1 },
  { name: '충전기', price: 25000, count: 1 },
  { name: '물병', price: 9000, count: 1 },
];
const free = 60000; // 이만큼 담으면 배송비가 없어요
const list = document.querySelector('#list');
const say = document.querySelector('#say');
const total = document.querySelector('#total');
const won = (n) => \`\${n.toLocaleString('ko-KR')}원\`;

for (const { name } of cart) {
  const row = document.querySelector('#row').content.cloneNode(true);
  row.querySelector('b').textContent = name;
  row.querySelectorAll('button').forEach((button) => {
    button.ariaLabel = \`\${name} \${button.ariaLabel}\`;
  });
  list.append(row);
}

function render() {
  const sum = cart.reduce((all, { price, count }) => all + price * count, 0);
  const fee = sum && sum < free ? 3000 : 0;
  cart.forEach(({ price, count }, i) => {
    list.children[i].querySelector('output').textContent = count;
    list.children[i].querySelector('span').textContent = won(price * count);
  });
  say.textContent = sum ? \`배송비 \${won(fee)}\` : '담은 것이 없어요.';
  if (fee) say.textContent += \` (\${won(free - sum)} 더 담으면 없어요)\`;
  total.textContent = won(sum + fee);
}

list.addEventListener('click', ({ target }) => {
  const { step } = target.dataset;
  if (!step) return;
  const row = target.closest('li');
  const i = [...list.children].indexOf(row);
  cart[i].count += Number(step);
  if (cart[i].count === 0) {
    const next = row.nextElementSibling ?? row.previousElementSibling;
    cart.splice(i, 1);
    row.remove();
    (next?.querySelector('[data-step="1"]') ?? say).focus();
  }
  render();
});
render();`,
    act: 'const b = document.querySelectorAll(\'[data-step="1"]\')[2]; b.click(); b.click(); document.querySelectorAll(\'.cart h2, #say\').forEach((x) => x.remove())',
    see: ['array-reduce', 'template-clone', 'event-delegation', 'to-locale-string', 'floating-point', 'html:output', 'make-counter', 'make-undo'],
    kw: '장바구니 cart 쇼핑 카트 수량 조절 합계 총액 계산 배송비 가격 원 콤마 주문 담기',
  },
  {
    id: 'make-quiz', name: '퀴즈', ko: '고르면 바로 맞혀 보기', cat: 'ui', lv: 2, kind: 'make',
    easy: '셋 가운데 하나를 고르면 맞았는지, 지금까지 몇 개를 맞혔는지 바로 알려 줘요. 다음 문제를 누르면 새 문제가 나와요.',
    pro: '상태는 지금 문제의 번호 now 와 고른 답을 모은 mine 둘뿐이에요. 맞힌 수는 쌓아 두지 않아요. 그릴 때마다 mine 에서 답과 같은 것을 골라 세면 돼요. 이미 풀었는지도 mine 에 그 번호가 있는지로 알아요. 고르고 나면 단추 셋을 disabled 로 잠가 답을 못 바꾸게 해요. 누른 단추가 잠기면 초점이 갈 곳을 잃으니 다음 단추로 옮기고, 넘어가면 새 문제로 옮겨요.',
    tips: ['답이 코드에 들어 있으면 누구나 볼 수 있어요. 점수가 중요한 시험은 고른 것만 보내고 서버가 매겨요.', '맞고 틀림을 초록과 빨강으로만 나타내면 둘이 비슷해 보이는 사람이 있어요. ✓ 와 ✕ 도 같이 보여 줘요.', '답이 늘 같은 자리에 있으면 자리를 외워서 맞혀요. 다시 풀 때 고를 것의 차례를 섞으면 나아요.'],
    html: `<section class="quiz">
  <h2 id="ask" tabindex="-1"></h2>
  <div id="picks">
    <button></button>
    <button></button>
    <button></button>
  </div>
  <p id="say" role="status"></p>
  <button id="next"></button>
</section>`,
    css: `.quiz { width: 310px; }
.quiz h2 {
  margin: 0 0 10px;
  font-size: 18px;
  outline: 0;
}
#picks {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
.quiz button {
  min-height: 60px;
  padding: 0 4px;
  border: 2px solid #9aa5e8;
  border-radius: 14px;
  background: #f4f5ff;
  color: #16205e;
  font: inherit;
  font-size: 16px;
  font-weight: 700;
}
#picks .mine {
  border-color: #c4223a;
  background: #c4223a;
  color: #fff;
}
#picks .right {
  border-color: #4f7a5a;
  background: #4f7a5a;
  color: #fff;
}
#picks .mine::after { content: ' ✕'; }
#picks .right::after { content: ' ✓'; }
.quiz #next {
  min-height: 44px;
  padding: 0 18px;
  border: 0;
  background: #3451c6;
  color: #fff;
}
.quiz :focus-visible { outline: 3px solid #16205e; }
#say {
  min-height: 1lh;
  margin: 10px 0;
}`,
    code: `// 문제, 답, 고를 것
const quiz = [
  ['강릉에서 해가 뜨는 바다는?', '동해', ['서해', '동해', '남해']],
  ['섭씨 0도는 화씨로 몇 도일까요?', '32도', ['0도', '32도', '100도']],
  ['번개가 치면 먼저 오는 것은?', '빛', ['빛', '소리', '둘이 같이']],
];
const ask = document.querySelector('#ask');
const buttons = [...document.querySelectorAll('#picks button')];
const say = document.querySelector('#say');
const next = document.querySelector('#next');
let now = 0;
let mine = [];

function render() {
  const [text, right, picks] = quiz[now];
  const done = now in mine;
  const score = mine.filter((pick, i) => pick === quiz[i][1]).length;
  const cheer = mine[now] === right ? '맞아요!' : '아쉬워요.';
  ask.textContent = \`\${now + 1}. \${text}\`;
  buttons.forEach((button, i) => {
    button.textContent = picks[i];
    button.disabled = done;
    button.classList.toggle('mine', picks[i] === mine[now]);
    button.classList.toggle('right', done && picks[i] === right);
  });
  say.textContent = done ? \`\${cheer} \${now + 1}개 중 \${score}개 맞혔어요.\` : '';
  next.hidden = !done;
  next.textContent = now + 1 < quiz.length ? '다음 문제' : '처음부터 다시';
}

buttons.forEach((button, i) => {
  button.addEventListener('click', () => {
    mine[now] = quiz[now][2][i];
    render();
    next.focus();
  });
});
next.addEventListener('click', () => {
  now = (now + 1) % quiz.length;
  if (now === 0) mine = [];
  render();
  ask.focus();
});
render();`,
    act: "document.querySelectorAll('#picks button')[1].click(); document.querySelector('#next').click(); document.querySelectorAll('#picks button')[2].click()",
    see: ['array-filter', 'destructuring-array', 'focus', 'html:role-status', 'html:attr-disabled', 'make-shuffle', 'make-number-guess', 'make-star-rating'],
    kw: '퀴즈 quiz 문제 풀기 객관식 정답 오답 점수 채점 맞힌 개수 시험 설문 다음 문제',
  },
  {
    id: 'make-bar-chart', name: '막대그래프', ko: '비 온 날수를 길이로', cat: 'ui', lv: 2, kind: 'make',
    easy: '달마다 비 온 날수만큼 막대를 세워요. 도시를 바꾸면 막대가 늘고 줄면서 새 숫자로 옮겨 가고, 가장 많은 달은 노랗게 보여요.',
    pro: '막대 여섯은 처음에 한 번만 만들어요. 도시를 바꿀 때는 새로 만들지 않고 날수만 --days 에 넣어요. 같은 요소의 높이가 바뀌어야 transition 이 걸려서 그사이를 이어 보여 주기 때문이에요. 하루를 몇 px 로 그릴지는 CSS 의 calc() 가 정해요. 두 도시에 같은 길이를 쓰니 바꿔 봐도 막대끼리 견줄 수 있어요. 숫자는 막대 안에 글로도 적어서 낭독기가 달과 날수를 차례로 읽어요.',
    tips: ['막대그래프의 눈금은 꼭 0 부터 시작해요. 중간부터 그리면 조금 다른 것도 몇 배나 차이 나 보여요.', '수가 얼마나 클지 모를 때는 모든 자료에서 가장 큰 수로 나눠요. 그 비율에 그래프의 높이를 곱하면 넘치지 않아요.', '막대나 점이 수천 개면 요소를 하나씩 만들 때 느려져요. 그때는 canvas 한 장에 그려요.'],
    html: `<figure class="rain">
  <figcaption>달마다 비 온 날</figcaption>
  <ol id="bars"></ol>
  <div id="cities">
    <button value="서울">서울</button>
    <button value="제주">제주</button>
  </div>
  <p>연습용으로 지어낸 숫자예요.</p>
</figure>`,
    css: `.rain {
  width: 310px;
  margin: 0;
  color: #16205e;
}
figcaption {
  font-size: 18px;
  font-weight: 700;
}
#bars {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 8px;
  height: 152px;
  margin: 0 0 10px;
  padding: 0;
  list-style: none;
  text-align: center;
}
#bars li {
  display: flex;
  flex-direction: column-reverse;
}
#bars b {
  height: calc(var(--days) * 8px);
  border-radius: 6px 6px 0 0;
  background: #3451c6;
  color: #fff;
  transition: height 0.5s;
}
#bars .top {
  background: #ffd65a;
  color: #16205e;
}
#cities button {
  min-width: 72px;
  height: 40px;
  border: 2px solid #3451c6;
  border-radius: 20px;
  background: #fff;
  color: #3451c6;
  font: inherit;
  font-weight: 700;
}
#cities [aria-pressed="true"] {
  background: #3451c6;
  color: #fff;
}
.rain p { margin: 8px 0 0; }
@media (prefers-reduced-motion: reduce) {
  #bars b { transition: none; }
}`,
    code: `const months = ['7월', '8월', '9월', '10월', '11월', '12월'];
const rain = {
  서울: [16, 14, 9, 6, 9, 8],
  제주: [12, 14, 12, 7, 10, 13],
};
const list = document.querySelector('#bars');
const buttons = document.querySelectorAll('#cities button');

const bars = months.map((month) => {
  const row = document.createElement('li');
  const bar = document.createElement('b');
  row.append(month, bar);
  list.append(row);
  return bar;
});

function show(city) {
  const most = Math.max(...rain[city]);
  bars.forEach((bar, i) => {
    const days = rain[city][i];
    bar.textContent = days;
    bar.style.setProperty('--days', days);
    bar.classList.toggle('top', days === most);
  });
  buttons.forEach((button) => {
    button.ariaPressed = button.value === city;
  });
}

buttons.forEach((button) => {
  button.addEventListener('click', () => show(button.value));
});
show('서울');`,
    act: "document.querySelector('.rain p').remove()",
    see: ['array-map', 'math-max', 'css:fn-calc', 'style', 'css:idea-custom-property', 'css:transition', 'html:aria-pressed', 'canvas-rect'],
    kw: '막대그래프 바 차트 bar chart 그래프 그리기 통계 시각화 데이터 비 온 날 강수일수 세로 막대',
  },
  {
    id: 'make-before-after', name: '앞뒤 사진 견주기', ko: '막대를 끌어 앞뒤 보기', cat: 'ui', lv: 2, kind: 'make',
    easy: '사진 두 장을 겹쳐 놓고 막대를 끌어 서로 견줘요. 흑백 사진에 색을 입히거나 집을 고친 뒤에 무엇이 달라졌는지 보여 줄 때 써요.',
    pro: '끄는 일은 사진 위에 투명하게 덮은 input type="range" 가 해요. 그래서 마우스와 손가락은 물론 화살표 키로도 움직이고, 낭독기도 막대로 알아들어요. JS 는 그 값을 --at 하나에 옮겨 적기만 해요. 위에 겹친 사진은 clip-path: inset() 으로 왼쪽을 --at 만큼 가려서 아래 사진이 드러나요. 손잡이도 같은 --at 을 보고 자리를 잡아요. ariaValueText 는 낭독기가 숫자 대신 읽을 말이에요.',
    tips: ['두 사진은 크기와 찍은 자리가 같아야 해요. 조금만 어긋나도 바뀐 것이 아니라 흔들린 것으로 보여요.', '위 사진의 너비를 줄여서 가리면 사진이 눌려요. clip-path 는 크기를 그대로 두고 보이는 곳만 바꿔요.', '사진이 화면을 가득 채우면 손가락으로 쪽을 내릴 때도 막대에 닿아요. touch-action: pan-y 를 주면 위아래로는 쪽이 굴러가요.'],
    html: `<div class="compare" id="box">
  <img class="before" src="mountain.svg" alt="흑백으로 찍은 산">
  <img class="after" src="mountain.svg" alt="색을 입힌 같은 산">
  <input type="range" id="bar" aria-label="앞뒤 사진을 나누는 자리">
</div>`,
    css: `.compare {
  position: relative;
  width: 300px;
  aspect-ratio: 8 / 5;
  border-radius: 14px;
  overflow: hidden;
}
.compare img, .compare input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
}
.compare .before { filter: grayscale(1); }
.compare .after { clip-path: inset(0 0 0 var(--at)); }
.compare input {
  opacity: 0;
  cursor: ew-resize;
  touch-action: pan-y;
}
.compare::before, .compare::after {
  position: absolute;
  z-index: 1;
  top: 50%;
  left: var(--at);
  background: #fff;
  content: '';
  pointer-events: none;
  translate: -50% -50%;
}
.compare::before {
  width: 4px;
  height: 100%;
}
.compare::after {
  width: 44px;
  border-radius: 50%;
  color: #16205e;
  content: '‹ ›';
  font-size: 24px;
  font-weight: 700;
  line-height: 44px;
  text-align: center;
}
.compare:has(:focus-visible)::after { box-shadow: 0 0 0 4px #3451c6; }`,
    code: `const box = document.querySelector('#box');
const bar = document.querySelector('#bar');

function render() {
  box.style.setProperty('--at', \`\${bar.value}%\`);
  bar.ariaValueText = \`앞 \${bar.value}%, 뒤 \${100 - bar.value}%\`;
}

bar.addEventListener('input', render);
render();`,
    see: ['html:input-range', 'event-input', 'css:clip-path', 'css:touch-action', 'css:idea-custom-property', 'aria-reflection', 'make-drag-sort'],
    kw: '비포 애프터 before after 전후 비교 슬라이더 이미지 비교 사진 비교 보정 전후 compare slider',
  },
  {
    id: 'make-scroll-spy', name: '지금 읽는 제목', ko: '굴리면 차례도 따라오기', cat: 'ui', lv: 3, kind: 'make',
    easy: '글을 굴리면 지금 읽는 곳의 제목이 차례에서 색으로 나타나요. 긴 설명서나 약관 옆에 붙은 차례에 많이 써요.',
    pro: '굴릴 때마다 자리를 재지 않고 IntersectionObserver 에 맡겨요. rootMargin 으로 위에서 30%, 아래에서 69% 를 깎으면 1% 높이의 가는 띠만 남아요. 칸이 서로 붙어 있으니 이 띠에 걸리는 칸은 하나뿐이고, 그것이 지금 읽는 곳이에요. 걸린 칸의 id 와 같은 링크에 aria-current 를 달고 나머지에서는 떼요. 색은 CSS 가 그 속성을 보고 입혀요. 차례를 눌러 옮기는 일은 href="#jeju" 같은 주소가 해서 JS 가 없어도 돼요.',
    tips: ['마지막 칸이 짧으면 끝까지 굴려도 띠에 닿지 않아요. 아래에 여백을 넉넉히 줘서 그 제목도 위까지 올라오게 해요.', '쪽이 통째로 굴러가는 글이면 root 를 빼요. 다만 다른 사이트의 iframe 안에서는 rootMargin 이 안 먹으니 root: document 를 적어요.', '조금이라도 보이는 칸을 모두 칠하면 여러 제목에 색이 들어가요. 한 줄만 지켜보는 쪽이 읽는 사람에게 또렷해요.'],
    html: `<div class="trip">
  <nav id="toc" aria-label="차례">
    <a href="#seoul">서울</a>
    <a href="#jeonju">전주</a>
    <a href="#busan">부산</a>
    <a href="#jeju">제주</a>
  </nav>
  <div id="box" tabindex="0" role="region" aria-label="여행기">
    <section id="seoul">
      <h2>서울</h2>
      <p>아침 첫 기차를 탔어요. 역에는 벌써 사람이 많았어요.</p>
    </section>
    <section id="jeonju">
      <h2>전주</h2>
      <p>점심을 먹고 한옥 사이를 걸었어요. 골목마다 감나무가 있었어요.</p>
    </section>
    <section id="busan">
      <h2>부산</h2>
      <p>저녁 바다에 바람이 셌어요. 모자를 두 번이나 놓쳤어요.</p>
    </section>
    <section id="jeju">
      <h2>제주</h2>
      <p>비가 와서 우산을 쓰고 오름에 올랐어요. 안개 사이로 말이 보였어요.</p>
    </section>
  </div>
</div>`,
    css: `.trip {
  display: grid;
  grid-template-columns: 76px 1fr;
  gap: 14px;
  width: 310px;
}
#toc a {
  display: block;
  padding: 8px 12px;
  border-left: 4px solid #d5d9e0;
  color: #555b66;
  text-decoration: none;
}
#toc [aria-current] {
  border-color: #3451c6;
  background: #dbe1ff;
  color: #16205e;
  font-weight: 700;
}
#box {
  height: 180px;
  border-radius: 12px;
  background: #f4f5ff;
  overflow: auto;
}
#box section {
  min-height: 150px;
  padding: 10px 16px;
}
#box section:last-child { min-height: 180px; }
#box h2 {
  margin: 0;
  color: #16205e;
  font-size: 20px;
}
#box p { margin: 4px 0 0; }
@media (prefers-reduced-motion: no-preference) {
  #box { scroll-behavior: smooth; }
}`,
    code: `const box = document.querySelector('#box');
const links = document.querySelectorAll('#toc a');

const observer = new IntersectionObserver((entries) => {
  const now = entries.find((entry) => entry.isIntersecting);
  if (!now) return;
  links.forEach((link) => {
    // link.hash 는 한글 id 를 %EC 처럼 바꿔 줘서, 적은 그대로를 봐요
    const same = link.getAttribute('href') === \`#\${now.target.id}\`;
    link.ariaCurrent = same ? 'true' : null;
  });
}, { root: box, rootMargin: '-30% 0px -69%' });

box.querySelectorAll('section').forEach((part) => observer.observe(part));`,
    act: "document.querySelectorAll('#box section')[0].remove(); await new Promise((r) => setTimeout(r, 200))",
    see: ['intersection-observer', 'event-scroll', 'html:aria-current', 'html:make-toc', 'css:scroll-behavior', 'make-scroll-progress', 'make-load-more'],
    kw: '스크롤 스파이 scrollspy 목차 하이라이트 차례 현재 위치 읽는 중 toc 스크롤하면 메뉴 색 바뀌기',
  },
  {
    id: 'make-undo', name: '되돌리기', ko: '배열 둘로 앞뒤로 가기', cat: 'ui', lv: 3, kind: 'make',
    easy: '도시를 눌러 코스를 짜다가 잘못 누르면 되돌리고, 되돌린 것을 다시 할 수도 있어요. 모두 지운 것도 되돌아와요.',
    pro: '바꾸기 앞의 모습을 past 에 차례로 쌓아요. 되돌리기는 지금 것을 future 에 넣고 past 에서 하나를 꺼내요. 다시 하기는 방향만 거꾸로라서 step() 하나로 둘 다 해요. 새로 바꾸면 되돌렸던 길은 쓸모가 없으니 future 를 비워요. 배열을 고치지 않고 [...course, 도시] 로 늘 새로 만드는 것이 중요해요. push() 로 고치면 past 에 쌓아 둔 것까지 같이 바뀌어요.',
    tips: ['되돌릴 것이 없을 때 disabled 로 막으면 누르던 단추에서 초점이 사라져요. aria-disabled 로 알리기만 하고 눌러도 아무 일이 없게 해요.', '글을 적는 칸이 같이 있으면 그 안에서 누른 Ctrl + Z 는 넘겨요. 그 칸의 글자는 브라우저가 되돌려 줘요.', '계속 쌓으면 메모리도 늘어요. past 가 100개를 넘으면 맨 앞의 것을 shift() 로 버려요.'],
    html: `<section class="plan">
  <div id="cities">
    <button value="서울">서울</button>
    <button value="전주">전주</button>
    <button value="부산">부산</button>
    <button value="제주">제주</button>
  </div>
  <ol id="route" aria-live="polite"></ol>
  <button id="undo"></button>
  <button id="redo"></button>
  <button id="clear">모두 지우기</button>
</section>`,
    css: `.plan { width: 310px; }
.plan button {
  height: 40px;
  padding: 0 12px;
  border: 0;
  border-radius: 10px;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
  font-weight: 700;
}
#cities button {
  border: 2px solid #3451c6;
  border-radius: 20px;
  background: #fff;
  color: #3451c6;
}
.plan [aria-disabled="true"] { opacity: 0.45; }
#route {
  display: flex;
  flex-wrap: wrap;
  min-height: 58px;
  margin: 12px 0;
  padding: 0;
  list-style: none;
}
#route:empty::before { content: '위에서 갈 곳을 눌러요.'; }
#route li {
  position: relative;
  width: 62px;
  padding-top: 26px;
  font-weight: 700;
  text-align: center;
}
#route li::before, #route li + li::after {
  position: absolute;
  content: '';
}
#route li::before {
  top: 4px;
  left: 22px;
  width: 10px;
  height: 10px;
  border: 4px solid #3451c6;
  border-radius: 50%;
}
#route li + li::after {
  top: 11px;
  right: 40px;
  width: 44px;
  height: 4px;
  background: #3451c6;
}`,
    code: `const route = document.querySelector('#route');
const undo = document.querySelector('#undo');
const redo = document.querySelector('#redo');
const past = [];
const future = [];
let course = [];

function render() {
  route.replaceChildren(...course.map((city) => {
    const stop = document.createElement('li');
    stop.textContent = city;
    return stop;
  }));
  undo.textContent = \`되돌리기 \${past.length}\`;
  undo.ariaDisabled = past.length === 0;
  redo.textContent = \`다시 하기 \${future.length}\`;
  redo.ariaDisabled = future.length === 0;
}

function change(next) {
  if (!course.length && !next.length) return; // 빈 것을 또 비울 때예요
  past.push(course);
  future.length = 0;
  course = next;
  render();
}

// 지금 것을 to 에 넣고 from 에서 하나를 꺼내요
function step(from, to) {
  if (from.length === 0) return;
  to.push(course);
  course = from.pop();
  render();
}

document.querySelector('#cities').addEventListener('click', ({ target }) => {
  if (target.value) change([...course, target.value]);
});
document.querySelector('#clear').addEventListener('click', () => change([]));
undo.addEventListener('click', () => step(past, future));
redo.addEventListener('click', () => step(future, past));
addEventListener('keydown', (event) => {
  if (!event.ctrlKey && !event.metaKey) return;
  // 한글 자판이면 key 가 ㅋ 으로 오기도 해서 키의 자리도 봐요
  if (event.key.toLowerCase() !== 'z' && event.code !== 'KeyZ') return;
  event.preventDefault();
  if (event.shiftKey) step(future, past);
  else step(past, future);
});
render();`,
    act: "const c = document.querySelectorAll('#cities button'); [1, 3, 2, 0].forEach((i) => c[i].click()); document.querySelector('#undo').click()",
    see: ['array-push', 'array-pop', 'op-spread', 'key-modifiers', 'html:aria-disabled', 'structured-clone', 'make-stack', 'make-shortcut'],
    kw: '되돌리기 undo redo 실행 취소 다시 실행 컨트롤 제트 ctrl z 히스토리 이전 상태 취소하기',
  },
  {
    id: 'make-shortcut', name: '단축키', ko: 'Ctrl + S 로 저장하기', cat: 'ui', lv: 2, kind: 'make',
    easy: '메모를 적다가 Ctrl 과 S 를 같이 누르면 저장돼요. 맥에서는 ⌘ 과 S 예요. 단추를 눌러도 똑같이 저장돼요.',
    pro: 'keydown 에서 ctrlKey 나 metaKey 를 보면 Ctrl 이나 ⌘ 을 누르고 있는지 알 수 있어요. preventDefault() 를 부르지 않으면 브라우저가 이 쪽을 파일로 저장하는 창을 띄워요. Caps Lock 이 켜져 있으면 key 가 S 로, 한글 자판이면 ㄴ 으로 오기도 해요. 그래서 소문자로 바꿔 견주고, 키의 자리인 code 도 같이 봐요. 저장했는지는 따로 적어 두지 않아요. 칸의 글과 저장된 글이 같은지를 보면 돼요.',
    tips: ['창과 탭을 여닫는 Ctrl + N, T, W 는 브라우저가 먼저 가져가서 막을 수 없는 곳이 많아요. 다른 키를 골라요.', 'Ctrl 없이 글자 하나만 쓰는 단축키는 글을 적을 때도 걸려요. 적는 칸 안에서 누른 것이면 넘겨요.', '단축키만 두면 있는 줄 모르는 사람이 많아요. 같은 일을 하는 단추를 두고 키 이름을 그 위에 적어요.'],
    html: `<section class="note">
  <label for="memo">여행 메모</label>
  <textarea id="memo" rows="3"></textarea>
  <button id="save" aria-keyshortcuts="Control+S Meta+S">
    저장 <kbd id="mod">Ctrl</kbd> <kbd>S</kbd>
  </button>
  <span id="say" role="status"></span>
</section>`,
    css: `.note {
  width: 300px;
  color: #16205e;
}
.note label { font-weight: 700; }
.note textarea {
  box-sizing: border-box;
  display: block;
  width: 100%;
  margin: 4px 0 10px;
  padding: 10px 12px;
  border: 2px solid #8a90a0;
  border-radius: 12px;
  color: inherit;
  font: inherit;
}
.note button {
  height: 44px;
  padding: 0 14px;
  border: 0;
  border-radius: 12px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
.note kbd {
  display: inline-block;
  min-width: 14px;
  margin-left: 2px;
  padding: 1px 6px;
  border-radius: 6px;
  background: #fff;
  box-shadow: 0 3px 0 #9aa5e8;
  color: #16205e;
  font: inherit;
  font-size: 13px;
}
#say { margin-left: 10px; }`,
    code: `const memo = document.querySelector('#memo');
const say = document.querySelector('#say');
memo.value = localStorage.getItem('memo') ?? '';
if (navigator.userAgent.includes('Mac')) {
  document.querySelector('#mod').textContent = '⌘';
}

function render() {
  const same = memo.value === localStorage.getItem('memo');
  say.textContent = same ? '저장했어요.' : '아직 저장 전이에요.';
}

function save() {
  localStorage.setItem('memo', memo.value);
  render();
}

memo.addEventListener('input', render);
document.querySelector('#save').addEventListener('click', save);
addEventListener('keydown', (event) => {
  const { key, code, altKey, shiftKey } = event;
  if (!event.ctrlKey && !event.metaKey) return;
  if (altKey || shiftKey) return;
  if (key.toLowerCase() !== 's' && code !== 'KeyS') return;
  event.preventDefault();
  save();
});`,
    act: "const m = document.querySelector('#memo'); m.value = '토요일 부산 가는 기차\\n우산과 충전기 챙기기'; m.textContent = m.value; document.querySelector('#mod').textContent = 'Ctrl'; document.querySelector('#save').click()",
    see: ['event-keydown', 'key-modifiers', 'key-code-vs-key', 'prevent-default', 'html:aria-keyshortcuts', 'html:kbd', 'local-storage', 'make-undo'],
    kw: '단축키 shortcut hotkey 핫키 키보드 컨트롤 에스 ctrl s 저장하기 cmd 커맨드 키 조합 키',
  },
  {
    id: 'make-seat-picker', name: '자리 고르기', ko: '비행기에서 나란히 앉기', cat: 'ui', lv: 3, kind: 'make',
    easy: '빈자리를 누르면 파랗게 바뀌며 정해져요. 두 자리까지 고를 수 있고, 하나를 더 누르면 먼저 고른 자리가 풀려요.',
    pro: '자리 하나가 체크 상자 하나예요. 이미 찬 자리는 disabled 로 잠가요. 고른 자리는 picked 배열에 두고 화면의 checked 는 그것을 보고 맞춰요. 새 자리를 뒤에 붙인 다음 slice(-2) 로 뒤의 둘만 남겨서, 셋째를 누르면 처음 것이 빠져요. 다 찼다고 막는 것보다 바꿔 고르기가 쉬워요. 한 줄이 여섯 자리라 위아래 화살표는 번호를 6씩 옮기고, 찬 자리는 건너뛰어요.',
    tips: ['고르는 사이에 다른 사람이 먼저 예매할 수 있어요. 보낼 때 서버가 다시 확인하고, 늦었으면 다른 자리를 고르게 해요.', '색만으로 찬 자리를 나타내면 못 알아보는 사람이 있어요. ✕ 를 넣고, 낭독기를 위해 창가인지 통로인지도 이름에 적어요.', '자리가 작으면 손가락으로 옆자리를 눌러요. 한 자리는 40px 보다 작지 않게 하고 사이도 조금 띄워요.'],
    html: `<form class="plane">
  <div id="seats" role="group" aria-label="제주행 자리"></div>
  <p id="say" role="status"></p>
</form>`,
    css: `.plane { width: 300px; }
#seats {
  display: grid;
  grid-template-columns: repeat(6, auto);
  gap: 6px;
  justify-content: center;
  padding: 42px 0 12px;
  border-radius: 150px 150px 20px 20px / 60px 60px 20px 20px;
  background: #dbe1ff;
}
#seats input {
  width: 40px;
  height: 40px;
  margin: 0;
  border-radius: 12px 12px 6px 6px;
  background: #fff;
  color: #16205e;
  font: inherit;
  font-size: 13px;
  font-weight: 700;
  line-height: 40px;
  text-align: center;
  appearance: none;
}
#seats input::before { content: attr(value); }
#seats input:nth-child(6n + 3) { margin-right: 18px; }
#seats input:checked {
  background: #3451c6;
  color: #fff;
}
#seats input:disabled {
  background: #b9c0d4;
  color: #555b66;
}
#seats input:disabled::before { content: '✕'; }
#seats input:focus-visible { outline: 3px solid #b3400a; }
#say {
  margin: 8px 0 0;
  text-align: center;
}`,
    code: `const taken = ['10B', '10E', '11A', '12C', '12D', '13F'];
const where = ['창가', '가운데', '통로', '통로', '가운데', '창가'];
const box = document.querySelector('#seats');
const say = document.querySelector('#say');
const people = 2;
let picked = [];

const seats = [10, 11, 12, 13].flatMap((row) => where.map((side, i) => {
  const seat = document.createElement('input');
  seat.type = 'checkbox';
  seat.name = 'seat';
  seat.value = row + 'ABCDEF'[i];
  seat.ariaLabel = \`\${seat.value} \${side}\`;
  seat.disabled = taken.includes(seat.value);
  return seat;
}));
box.append(...seats);

function render() {
  const left = people - picked.length;
  seats.forEach((seat) => {
    seat.checked = picked.includes(seat.value);
  });
  say.textContent = \`고른 자리: \${picked.join(', ') || '없음'}\`;
  if (left) say.textContent += \` (\${left}자리 남음)\`;
}

box.addEventListener('change', ({ target }) => {
  const rest = picked.filter((name) => name !== target.value);
  picked = target.checked ? [...rest, target.value].slice(-people) : rest;
  render();
});
box.addEventListener('keydown', (event) => {
  const moves = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -6, ArrowDown: 6 };
  const step = moves[event.key];
  if (!step) return;
  event.preventDefault();
  let at = seats.indexOf(event.target) + step;
  while (seats[at]?.disabled) at += step;
  seats[at]?.focus();
});
render();`,
    act: 'document.querySelector(\'[value="11C"]\').click(); document.querySelector(\'[value="11D"]\').click(); document.querySelector(\'#say\').remove()',
    see: ['array-slice', 'array-includes', 'array-flat-map', 'html:input-checkbox', 'html:attr-disabled', 'css:display-grid', 'key-names', 'make-cart'],
    kw: '좌석 선택 자리 예약 비행기 좌석 영화관 좌석 예매 seat picker 자리 배치도 창가 통로 체크',
  },
  {
    id: 'make-weather', name: '날씨 불러오기', ko: '기다림과 실패도 보이기', cat: 'ui', lv: 3, kind: 'make',
    easy: '서버에서 도시 다섯 곳의 날씨를 받아 카드로 보여 줘요. 기다리는 동안에는 빈 카드를, 못 받으면 다시 불러 달라는 글을 보여 줘요.',
    pro: '화면은 wait, done, fail 세 모습 가운데 하나예요. show() 가 그 이름 하나로 카드와 글을 함께 바꾸니, 오류 글이 떴는데 빈 카드가 남는 일이 없어요. fetch() 는 서버가 404 로 답해도 성공으로 쳐요. 그래서 response.ok 를 보고 직접 오류를 던져요. 5초가 지나면 AbortSignal.timeout() 이 끊어 줘요. 끊긴 연결, 늦은 답, 잘못된 JSON 은 모두 catch 한 곳으로 와요. 기다리는 중에 또 누르면 넘겨서 답 둘이 엇갈리지 않아요.',
    tips: ['내 컴퓨터에서는 금방 와서 기다리는 모습을 놓치기 쉬워요. 개발자 도구의 Network 에서 느린 속도로 바꿔서 봐요.', '빈 카드는 진짜 카드와 크기를 같게 해요. 다르면 날씨가 나오는 순간 아래 글이 밀려 내려가요.', '날씨 서비스의 키를 이 코드에 적으면 누구나 볼 수 있어요. 키는 내 서버에 두고 거기서 대신 불러와요.'],
    html: `<section class="weather">
  <ul id="list"></ul>
  <p id="say" role="status"></p>
  <button value="cities.json">다시 부르기</button>
  <button value="wrong.json">없는 주소로 부르기</button>
</section>`,
    css: `.weather { width: 310px; }
#list {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
  min-height: 112px;
  margin: 0;
  padding: 0;
  list-style: none;
}
#list li {
  padding: 8px 0;
  border-radius: 14px;
  background: #dbe1ff;
  color: #16205e;
  text-align: center;
}
#list [data-sky="맑음"] { background: #ffd65a; }
#list [data-sky="흐림"] { background: #d5d9e0; }
#list b, #list span { display: block; }
#list span {
  font-size: 32px;
  line-height: 40px;
}
#list li:empty {
  background: #d5d9e0;
  animation: wait 0.6s infinite alternate;
}
.weather button {
  height: 44px;
  padding: 0 14px;
  border: 2px solid #3451c6;
  border-radius: 12px;
  background: #fff;
  color: #3451c6;
  font: inherit;
  font-weight: 700;
}
#say { margin: 10px 0; }
@keyframes wait {
  to { opacity: 0.4; }
}
@media (prefers-reduced-motion: reduce) {
  #list li:empty { animation: none; }
}`,
    code: `const list = document.querySelector('#list');
const say = document.querySelector('#say');
const buttons = document.querySelectorAll('.weather button');
const signs = { 맑음: '☀', 흐림: '☁', 비: '☂', 눈: '❄' };
const words = {
  wait: '날씨를 불러오고 있어요.',
  done: '방금 불러온 날씨예요.',
  fail: '날씨를 못 불러왔어요. 조금 뒤에 다시 불러 주세요.',
};
let state;

function show(next, cities = []) {
  state = next;
  say.textContent = words[state];
  list.ariaBusy = state === 'wait';
  list.innerHTML = state === 'wait' ? '<li></li>'.repeat(5) : '';
  for (const { city, weather, temp } of cities) {
    const card = document.createElement('li');
    const sign = document.createElement('span');
    const name = document.createElement('b');
    card.dataset.sky = weather;
    sign.textContent = \`\${signs[weather] ?? '?'}\\uFE0E\`; // 글자 모양으로
    sign.ariaHidden = 'true';
    name.textContent = city;
    card.append(sign, name, \`\${weather} \${temp}°\`);
    list.append(card);
  }
}

async function load(url) {
  if (state === 'wait') return;
  show('wait');
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (!response.ok) throw new Error(\`서버 오류 \${response.status}\`);
    const cities = await response.json();
    // 기다리는 모습이 보이게 일부러 늦춰요
    await new Promise((done) => setTimeout(done, 800));
    show('done', cities);
  } catch (error) {
    console.error(error);
    show('fail');
  }
}

buttons.forEach((button) => {
  button.addEventListener('click', () => load(button.value));
});
load('cities.json');`,
    act: 'await new Promise((r) => setTimeout(r, 1200))',
    see: ['fetch', 'fetch-error', 'response-json', 'abort-signal-timeout', 'try-catch', 'html:aria-busy', 'css:idea-skeleton', 'idea-state-machine'],
    kw: '날씨 앱 weather api 불러오기 fetch 로딩 스켈레톤 오류 처리 다시 시도 비동기 서버 데이터 json',
  },
] satisfies JsEntry[]

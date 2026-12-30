// 브라우저 기능 다섯째 묶음: 자리 셈하기, 글꼴 받기, 움직임 다루기, 화면 정보, 인쇄와 페이지 옮기기, 기기 알아보기, 가까운 기기, 영상 풀기, 기기 안의 언어 모델
// 브라우저마다 되고 안 되는 것이 많아서, 지원은 2026-12-23 의 MDN 호환 자료(BCD)로 적었어요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'dom-matrix', name: 'new DOMMatrix()', ko: '옮기고 돌린 값 셈하기', cat: 'web', lv: 3, kind: 'class', tok: ['DOMMatrix', 'DOMMatrixReadOnly', 'transformPoint', 'DOMPoint'],
    easy: '옮기기, 돌리기, 키우기를 하나로 모아 담는 계산기예요. 요소가 지금 얼마나 옮겨지고 돌아가 있는지 숫자로 꺼낼 때 써요.',
    pro: "CSS 의 transform 글을 그대로 넣어 만들 수 있어요. getComputedStyle(el).transform 이 주는 'matrix(…)' 도 읽어요. 옮긴 거리는 e 와 f, 돌아간 각은 Math.atan2(b, a) 로 꺼내요. translate, rotate, scale 은 새 행렬을 돌려주고, 이름 끝에 Self 가 붙은 것은 자신을 바꿔요. 캔버스와 달리 rotate 의 각은 라디안이 아니라 도예요. transformPoint 로 점이 옮겨 갈 자리를, inverse 로 되돌리는 행렬을 얻어요.",
    tips: ['차례가 중요해요. 옮긴 뒤 돌리는 것과 돌린 뒤 옮기는 것은 자리가 달라요.', '1em 이나 50% 처럼 요소를 알아야 정해지는 길이는 SyntaxError 가 나요. px 로 적어요.', '캔버스에는 ctx.setTransform(matrix), 무늬에는 pattern.setTransform(matrix) 로 바로 넣어요.'],
    sig: 'new DOMMatrix(init)', params: [['init', 'transform 에 적는 글이나 수 여섯 개(3D 는 열여섯 개)를 담은 배열. 안 주면 아무것도 안 바꾸는 행렬']], ret: '옮기기, 돌리기, 키우기를 함께 담은 행렬',
    html: `<div id="plane">비행기</div>`,
    css: `#plane {
  width: 90px;
  padding: 8px;
  text-align: center;
  color: white;
  background: #3451c6;
  transform: translate(120px, 40px) rotate(20deg);
}`,
    code: `const plane = document.querySelector('#plane');
const now = new DOMMatrix(getComputedStyle(plane).transform);
const angle = Math.atan2(now.b, now.a) * (180 / Math.PI);
console.log('옮긴 거리:', now.e, now.f);
console.log('돌아간 각:', Math.round(angle));

// 같은 일도 차례가 다르면 다른 곳에 닿아요
const nose = { x: 10, y: 0 };
const first = new DOMMatrix().translate(100, 0).rotate(90);
const second = new DOMMatrix().rotate(90).translate(100, 0);
for (const matrix of [first, second]) {
  const { x, y } = matrix.transformPoint(nose);
  console.log(String(matrix), Math.round(x), Math.round(y));
}`,
    see: ['canvas-transform', 'canvas-pattern', 'get-computed-style', 'dom-rect', 'css:transform', 'css:fn-matrix'],
    kw: '행렬 매트릭스 transform 값 읽기 회전 각도 구하기 이동 거리 좌표 변환 matrix translateX 숫자로 WebKitCSSMatrix',
    mdn: 'Web/API/DOMMatrix',
  },
  {
    id: 'dom-rect', name: 'new DOMRect()', ko: '네모의 자리와 크기', cat: 'web', lv: 3, kind: 'class', tok: ['DOMRect', 'DOMRectReadOnly', 'fromRect'],
    easy: '네모 하나의 왼쪽 위 점과 너비, 높이를 담아요. 오른쪽 끝과 아래쪽 끝은 저절로 셈해 줘요. 두 네모가 겹쳤는지 볼 때 편해요.',
    pro: 'getBoundingClientRect() 가 돌려주는 것이 바로 이 객체예요. x, y, width, height 는 바꿀 수 있고, top, right, bottom, left 는 그것으로 셈한 읽기 전용 값이에요. 너비가 음수면 left 는 x + width, right 는 x 가 돼요. 그래서 어느 쪽으로 끌어도 left 가 늘 작은 쪽이에요. 겹쳤는지 묻는 메서드는 없어서 네 변을 직접 견줘요. 화면의 요소와 이어져 있지 않아서, 요소가 움직여도 값은 그대로예요.',
    tips: ['{ ...rect } 로 펼치면 빈 객체가 나와요. 값이 물려받은 것이라서 그래요. rect.toJSON() 을 써요.', '맞닿기만 한 것도 겹친 것으로 보려면 < 대신 <= 로 견줘요.', 'right 와 bottom 은 창의 오른쪽 끝에서 잰 거리가 아니에요. 둘 다 왼쪽 위에서부터 재요.'],
    sig: 'new DOMRect(x, y, width, height)', params: [['x, y', '시작하는 점. 안 주면 0'], ['width, height', '너비와 높이. 음수도 돼요']], ret: '네 변의 자리까지 셈해 둔 네모',
    html: `<div id="map"></div>`,
    css: `#map {
  position: relative;
  height: 130px;
  background: #dbe1ff;
}
#map span {
  position: absolute;
  background: rgb(52 81 198 / 50%);
}`,
    code: `const map = document.querySelector('#map');
function draw(rect) {
  const box = document.createElement('span');
  for (const side of ['left', 'top', 'width', 'height']) {
    box.style[side] = \`\${Math.abs(rect[side])}px\`;
  }
  map.append(box);
}
const overlaps = (one, other) =>
  one.left < other.right && other.left < one.right &&
  one.top < other.bottom && other.top < one.bottom;

const cloud = new DOMRect(20, 20, 120, 60);
// 오른쪽 아래에서 왼쪽 위로 끌어 그린 네모라서 크기가 음수예요
const drag = new DOMRect(200, 110, -90, -50);
draw(cloud);
draw(drag);

console.log(drag.toJSON());
console.log('겹쳤나요?', overlaps(cloud, drag));`,
    see: ['get-bounding-client-rect', 'get-client-rects', 'dom-matrix', 'element-size', 'element-from-point', 'canvas-rect'],
    kw: '사각형 좌표 네모 겹침 충돌 판정 충돌 검사 드래그 선택 영역 left top right bottom ClientRect 교차',
    mdn: 'Web/API/DOMRect',
  },
  {
    id: 'font-face', name: 'new FontFace()', ko: 'JS 로 글꼴 넣기', cat: 'web', lv: 3, kind: 'class', module: true, async: true, tok: ['FontFace'],
    easy: 'CSS 의 @font-face 를 적지 않고 JS 에서 글꼴을 받아 페이지에 더해요. 사용자가 고른 글꼴만 그때 받아 올 때 좋아요.',
    pro: "이름, 글꼴이 있는 곳, 굵기 같은 설정을 차례로 줘요. 만들기만 하면 status 는 'unloaded' 이고, load() 를 부르면 받기 시작해요. 다 받아도 document.fonts.add() 로 더하기 전에는 이름을 적어도 쓰이지 않아요. 있는 곳에는 url(…) 이나 local(…) 을 적거나, 파일에서 읽은 ArrayBuffer 를 바로 넣어요. 못 받으면 load() 가 NetworkError 로 거부돼요. 더한 글꼴은 document.fonts.delete() 로 빼요.",
    tips: ["둘째 값은 주소만이 아니라 'url(trip.woff2)' 처럼 CSS 의 src 에 적는 꼴이에요. 주소만 적으면 SyntaxError 가 나요.", '굵은 글꼴 파일이면 { weight: 700 } 을 함께 줘요. 안 주면 보통 굵기로 알고 굵은 글자를 억지로 더 굵혀요.', '다른 사이트의 글꼴은 서버가 CORS 로 허락해야 받아져요.'],
    sig: 'new FontFace(family, source, descriptors)', params: [['family', 'font-family 에 적을 이름. 마음대로 지어요'], ['source', "'url(…)' 같은 글이나 ArrayBuffer"], ['descriptors', '{ weight, style, unicodeRange, display } 같은 설정. 안 줘도 돼요']], ret: 'FontFace 객체. load() 는 자신을 주는 프로미스',
    html: `<p id="title">Jeju 18°C</p>
<p id="out">글꼴을 받고 있어요.</p>`,
    css: `#title {
  margin: 0;
  font: 40px sans-serif;
}`,
    code: `const title = document.querySelector('#title');
const out = document.querySelector('#out');

// 받을 파일이 있으면 'url(trip.woff2)' 처럼 적어요. 여기서는 기기의 글꼴을 써요
const source = 'local("Georgia"), local("Times New Roman")';
const font = new FontFace('Trip', source);
console.log('만든 뒤:', font.status);

try {
  await font.load();
  document.fonts.add(font);
  title.style.fontFamily = 'Trip, sans-serif';
  out.textContent = '글꼴을 바꿨어요.';
} catch (error) {
  out.textContent = \`글꼴을 못 찾았어요 (\${error.name})\`;
}
console.log('받은 뒤:', font.status, document.fonts.has(font));`,
    see: ['font-loading', 'css:at-font-face', 'css:font-family', 'css:font-display', 'css:idea-web-font', 'canvas-text'],
    kw: '웹 폰트 동적 로딩 글꼴 바꾸기 폰트 추가 폰트 파일 올리기 사용자 글꼴 woff2 폰트페이스',
    mdn: 'Web/API/FontFace',
  },
  {
    id: 'font-loading', name: 'document.fonts.ready · check()', ko: '글꼴 다 받았는지 보기', cat: 'web', lv: 3, kind: 'api', module: true, async: true, tok: ['fonts', 'FontFaceSet'],
    easy: '페이지의 웹 글꼴을 다 받았는지 알려 줘요. 글자 크기를 재거나 캔버스에 글을 쓰기 전에 기다리면, 엉뚱한 글꼴로 나오지 않아요.',
    pro: "ready 는 글꼴 받기와 자리 잡기가 끝나면 이행하는 프로미스예요. 글꼴 하나를 못 받아도 거부되지 않아요. @font-face 에 적기만 하고 쓰지 않은 글꼴은 받지 않으니, 그런 것은 ready 도 기다리지 않아요. load('16px Trip') 는 그 글꼴을 받게 하고 FontFace 배열을 주는 프로미스예요. check() 는 지금 바로 그 글꼴로 쓸 수 있는지 참과 거짓으로 답해요. 첫 값은 모두 CSS 의 font 와 같은 꼴이라 크기까지 적어요.",
    tips: ['페이지에 없는 이름을 check() 에 물으면 true 가 나와요. 기다릴 것이 없다는 뜻이지 그 글꼴이 있다는 뜻이 아니에요.', "캔버스에만 쓰는 글꼴은 글을 재거나 그릴 때에야 받기 시작해서, 첫 글은 다른 글꼴로 나와요. load() 를 기다린 뒤에 그려요.", '글꼴을 새로 받기 시작하면 ready 도 새 프로미스로 바뀌어요. 그때그때 다시 읽어요.'],
    sig: 'document.fonts.ready · document.fonts.check(font, text)', params: [['font', "'16px Trip' 처럼 크기와 이름"], ['text', '그 글을 쓰는 데 드는 글꼴만 따져요. 안 줘도 돼요']], ret: 'ready 는 document.fonts 를 주는 프로미스, check() 는 true 나 false',
    html: `<p id="title">Busan 21°C</p>`,
    css: `@font-face {
  font-family: Trip;
  src: local('Georgia'), local('Times New Roman');
}
#title {
  width: fit-content;
  margin: 0;
  font-size: 40px;
}`,
    code: `const title = document.querySelector('#title');
console.log('받기 전:', document.fonts.check('40px Trip'));

console.log('앞의 글꼴로 잰 너비:', title.offsetWidth);

const fonts = await document.fonts.load('40px Trip');
title.style.fontFamily = 'Trip';
await document.fonts.ready;

console.log('받은 글꼴 수:', fonts.length);
console.log('받은 뒤:', document.fonts.check('40px Trip'));
console.log('새 글꼴로 잰 너비:', title.offsetWidth);`,
    see: ['font-face', 'canvas-measure-text', 'canvas-text', 'css:at-font-face', 'css:font-display', 'css:why-font-fallback'],
    kw: '폰트 로딩 완료 웹 폰트 기다리기 글꼴 불러오기 끝 글꼴 깜빡임 FOUT FOIT 폰트 로드 이벤트',
    mdn: 'Web/API/Document/fonts',
  },
  {
    id: 'animation-control', name: 'pause() · play() · reverse()', ko: '움직임 멈추고 되감기', cat: 'web', lv: 3, kind: 'method', tok: ['playbackRate', 'updatePlaybackRate', 'currentTime'],
    easy: '움직이는 요소를 영상처럼 다뤄요. 멈추고, 이어서 움직이고, 거꾸로 돌리고, 빠르기를 바꾸고, 원하는 자리로 건너뛸 수 있어요.',
    pro: "el.animate() 가 돌려준 Animation 객체의 메서드예요. pause() 는 그 자리에 세우고 play() 는 이어 가요. 끝난 뒤에 play() 를 부르면 처음부터 다시 해요. reverse() 는 빠르기를 음수로 뒤집어 지금 자리에서 거꾸로 가요. currentTime 은 지금 자리(밀리초)라서 값을 넣으면 그리로 건너뛰어요. finish() 는 끝으로 보내고, cancel() 은 움직임을 아예 걷어 내요. 바뀐 빠르기와 상태는 ready 를 기다린 뒤에 읽어요.",
    tips: ['움직이는 중에 빠르기를 바꿀 때는 updatePlaybackRate() 를 써요. playbackRate 에 바로 넣으면 잠깐 튈 수 있어요.', '끝없이 되풀이하는 움직임은 끝이 없어서, 맨 앞(0)에 있을 때 reverse() 를 부르면 InvalidStateError 가 나요.', 'CSS 로 적은 움직임은 el.getAnimations() 로 꺼내면 똑같이 다룰 수 있어요.'],
    sig: 'animation.pause() · animation.play() · animation.reverse()', ret: '없음. 상태는 animation.playState 로 읽어요',
    html: `<div id="boat">배</div>
<button data-do="pause">멈추기</button>
<button data-do="play">가기</button>
<button data-do="reverse">되돌아가기</button>
<p id="out"></p>`,
    css: `#boat {
  width: 48px;
  margin-bottom: 14px;
  line-height: 48px;
  text-align: center;
  color: white;
  background: #3451c6;
  border-radius: 8px 8px 24px 24px;
}
button { min-height: 40px; }`,
    code: `const boat = document.querySelector('#boat');
const out = document.querySelector('#out');
const trip = boat.animate(
  { transform: ['translateX(0)', 'translateX(220px)'] },
  { duration: 5000, fill: 'both' },
);
// 움직임을 줄여 달라고 한 사람에게는 누를 때만 움직여요
if (matchMedia('(prefers-reduced-motion: reduce)').matches) trip.pause();

function show() {
  const second = (trip.currentTime / 1000).toFixed(1);
  out.textContent = \`\${trip.playState}, \${second}초 자리\`;
}
for (const button of document.querySelectorAll('button')) {
  button.addEventListener('click', async () => {
    trip[button.dataset.do]();
    await trip.ready;
    console.log(button.textContent, trip.playState, trip.playbackRate);
  });
}
setInterval(show, 100);
console.log('시작:', trip.playState);`,
    see: ['element-animate', 'animation-finished', 'get-animations', 'css:animation-play-state', 'css:animation-direction', 'request-animation-frame', 'make-color-quiz'],
    kw: '애니메이션 멈추기 일시 정지 재생 되감기 거꾸로 빠르기 조절 배속 웹 애니메이션 WAAPI cancel finish',
    since: 2020,
    mdn: 'Web/API/Animation',
  },
  {
    id: 'animation-finished', name: 'animation.finished · onfinish', ko: '움직임이 끝나면 이어 하기', cat: 'web', lv: 3, kind: 'prop', module: true, async: true, tok: ['finished', 'onfinish'],
    easy: '움직임이 끝날 때까지 기다렸다가 다음 일을 해요. 하나가 다 움직인 뒤 다음 것을 움직이거나, 사라진 요소를 지울 때 써요.',
    pro: "finished 는 끝나면 그 Animation 을 주는 프로미스예요. await 로 줄줄이 잇거나 Promise.all 로 여럿이 다 끝나기를 기다려요. 끝난 뒤 play() 로 다시 돌리면 새 프로미스로 바뀌어요. 도중에 cancel() 을 부르면 기다리던 것이 AbortError 로 거부돼요. onfinish 와 'finish' 이벤트는 같은 때를 이벤트로 받는 길이고, 취소는 'cancel' 이벤트로 따로 와요. 끝없이 되풀이하는 움직임은 끝나지 않으니 finished 도 'finish' 도 오지 않아요.",
    tips: ['움직임이 끝난 요소를 지울 때는 await 다음 줄에서 el.remove() 를 불러요. setTimeout 으로 시간을 맞추지 않아도 돼요.', '취소될 수 있으면 try 와 catch 로 감싸요. 안 받으면 콘솔에 거부된 프로미스 오류가 떠요.', "CSS 로 준 움직임을 기다릴 때는 el.getAnimations() 로 꺼내 finished 를 모아요."],
    ret: '끝난 Animation 을 주는 프로미스',
    html: `<ol>
  <li>우산</li>
  <li>충전기</li>
  <li>물병</li>
</ol>
<p id="out">하나씩 넣는 중이에요.</p>`,
    css: `li {
  width: 160px;
  margin: 6px 0;
  padding: 4px 10px;
  background: #dbe1ff;
}`,
    code: `const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

for (const item of document.querySelectorAll('li')) {
  const slide = item.animate(
    { opacity: [0.2, 1], translate: ['60px 0', '0 0'] },
    { duration: calm ? 0 : 400, easing: 'ease-out' },
  );
  // 앞의 것이 다 들어와야 다음 것이 움직여요
  const done = await slide.finished;
  console.log(item.textContent, done.playState);
}
document.querySelector('#out').textContent = '가방을 다 쌌어요.';

const extra = document.querySelector('#out').animate({ opacity: [0, 1] }, 900);
extra.finished.catch((error) => console.log('취소하면:', error.name));
extra.cancel();`,
    see: ['element-animate', 'animation-control', 'get-animations', 'event-animationend', 'await', 'promise-all', 'make-coin-flip'],
    kw: '애니메이션 끝난 뒤 실행 완료 콜백 순서대로 움직이기 차례로 나타나기 사라진 뒤 지우기 끝날 때까지 기다리기',
    since: 2020,
    mdn: 'Web/API/Animation/finished',
  },
  {
    id: 'get-animations', name: 'document.getAnimations()', ko: '지금 움직이는 것 모으기', cat: 'web', lv: 3, kind: 'method', tok: ['getAnimations'],
    easy: '지금 페이지에서 움직이고 있는 것을 모두 배열로 줘요. CSS 로 적은 움직임도 들어 있어서, 단추 하나로 전부 멈출 수 있어요.',
    pro: '움직이는 중이거나 앞으로 움직일 것, 멈춰 세운 것이 들어 있어요. 끝난 것은 빠지지만, fill 로 마지막 모습을 붙잡고 있으면 남아요. CSS 의 animation 은 CSSAnimation 이라 animationName 이 있고, transition 은 CSSTransition 이라 transitionProperty 가 있어요. el.getAnimations() 는 그 요소의 것만 주고, { subtree: true } 를 주면 안쪽 요소와 ::before 같은 가상 요소의 것까지 줘요. 움직이는 요소는 effect.target 으로 알아요.',
    tips: ['부른 때의 목록이라 저절로 늘거나 줄지 않아요. 필요할 때마다 다시 불러요.', '화면을 찍는 검사에서는 모두 finish() 를 불러 두면 사진이 늘 같아요. 끝없는 움직임은 finish() 가 안 되니 pause() 하고 currentTime 에 0 을 넣어요.', '움직임을 끄는 단추를 만들 때 좋지만, 기기의 움직임 줄이기 설정은 CSS 의 prefers-reduced-motion 으로 따로 챙겨요.'],
    sig: 'document.getAnimations()', ret: 'Animation 객체의 배열',
    html: `<p><b id="sun">해</b> <b id="wind">바람</b></p>
<button id="stop">모두 멈추기</button>`,
    css: `b {
  display: inline-block;
  padding: 12px 18px;
  background: #ffd65a;
  border-radius: 8px;
}
#sun { animation: warm 1.5s infinite alternate; }
#wind { animation: sway 1.2s infinite alternate ease-in-out; }
#stop { min-height: 40px; }
@keyframes warm {
  to { background: #ff9d5a; }
}
@keyframes sway {
  to { transform: translateX(60px); }
}`,
    code: `const stop = document.querySelector('#stop');

for (const move of document.getAnimations()) {
  console.log(move.effect.target, move.animationName, move.playState);
}

let still = false;
stop.addEventListener('click', () => {
  still = !still;
  const moves = document.getAnimations();
  for (const move of moves) {
    if (still) move.pause();
    else move.play();
  }
  stop.textContent = still ? '다시 움직이기' : '모두 멈추기';
  console.log(moves.map((move) => move.playState));
});`,
    see: ['animation-control', 'animation-finished', 'element-animate', 'css:animation', 'css:animation-play-state', 'css:transition'],
    kw: '모든 애니메이션 멈추기 애니메이션 목록 CSS 애니메이션 제어 움직임 끄기 단추 CSSAnimation CSSTransition 전체 정지',
    since: 2020,
    mdn: 'Web/API/Document/getAnimations',
  },
  {
    id: 'scroll-timeline-js', name: 'new ScrollTimeline() · new ViewTimeline()', ko: '스크롤만큼 움직이기', cat: 'web', lv: 3, kind: 'class', tok: ['ScrollTimeline', 'ViewTimeline', 'rangeStart', 'rangeEnd'],
    easy: '시간이 아니라 스크롤한 만큼 움직임이 나아가게 해요. 읽은 만큼 차오르는 막대나, 화면에 들어오면서 나타나는 카드를 만들어요.',
    pro: "el.animate 의 설정에 timeline 으로 넣어요. ScrollTimeline 은 source 상자를 처음부터 끝까지 굴린 정도이고, ViewTimeline 은 subject 요소가 화면에 들어와서 나갈 때까지예요. ViewTimeline 은 rangeStart 와 rangeEnd 로 'entry 0%' 처럼 구간을 좁힐 수 있어요. scroll 이벤트로 셈하는 것과 달리 화면 그리는 쪽에서 따라가서 덜 끊겨요. 크롬 115, 사파리 26, 파이어폭스 159(2026년 10월)부터 돼요. 옛 브라우저에서는 이름이 없으니 먼저 물어요.",
    tips: ["duration 을 적지 않아요. 초를 적어도 그 시간만큼 걸리지 않고 스크롤을 따라가요.", 'CSS 만으로 되는 일이면 animation-timeline: scroll() 이 더 짧아요. JS 는 상자나 구간을 그때 정해야 할 때 써요.', '굴릴 것이 없는 상자면 currentTime 이 null 이고 움직임도 들지 않아요.'],
    sig: 'new ScrollTimeline({ source, axis }) · new ViewTimeline({ subject, axis })', params: [['source', '굴러가는 상자. 페이지 전체면 document.documentElement'], ['subject', '화면에 들어오는지 지켜볼 요소'], ['axis', "'block'(기본), 'inline', 'x', 'y'"]], ret: 'el.animate() 의 timeline 에 넣을 객체',
    html: `<div id="bar"></div>
<div id="trip">
  <p>서울 맑음</p><p>부산 흐림</p><p>제주 비</p>
  <p>강릉 눈</p><p>전주 맑음</p>
</div>`,
    css: `#bar {
  height: 8px;
  background: #3451c6;
  transform-origin: left;
}
#trip {
  height: 150px;
  overflow: auto;
}
#trip p {
  margin: 14px;
  padding: 18px;
  background: #dbe1ff;
}`,
    code: `const trip = document.querySelector('#trip');
const bar = document.querySelector('#bar');

if ('ScrollTimeline' in window) {
  const timeline = new ScrollTimeline({ source: trip });
  bar.animate({ transform: ['scaleX(0)', 'scaleX(1)'] }, { timeline });

  for (const card of trip.children) {
    card.animate({ opacity: [0.1, 1], scale: [0.8, 1] }, {
      timeline: new ViewTimeline({ subject: card }),
      rangeStart: 'entry 0%',
      rangeEnd: 'entry 100%',
      fill: 'both',
    });
  }
  trip.scrollTop = 90;
  requestAnimationFrame(() => {
    console.log('굴린 정도:', String(timeline.currentTime));
  });
} else {
  console.log('이 브라우저는 아직 ScrollTimeline 을 지원하지 않아요.');
}`,
    see: ['element-animate', 'css:animation-timeline', 'css:animation-range', 'css:scroll-timeline', 'make-scroll-progress', 'intersection-observer'],
    kw: '스크롤 애니메이션 스크롤에 따라 움직이기 읽은 만큼 막대 진행률 패럴랙스 나타나기 스크롤 연동 타임라인',
    since: 2026,
    mdn: 'Web/API/ScrollTimeline',
  },
  {
    id: 'css-insert-rule', name: 'sheet.insertRule() · deleteRule()', ko: '시트에 규칙 넣고 빼기', cat: 'web', lv: 3, kind: 'method', tok: ['insertRule', 'deleteRule', 'cssRules'],
    easy: '스타일시트에 CSS 규칙을 한 줄씩 넣거나 빼요. 요소마다 스타일을 주지 않아도, 나중에 생기는 요소까지 한꺼번에 꾸며져요.',
    pro: "insertRule 은 규칙 글 하나와 넣을 자리를 받고, 넣은 자리를 돌려줘요. 자리를 안 주면 맨 앞이에요. @media 같은 묶음 규칙도 insertRule 을 갖고 있어서, 빈 묶음을 넣은 뒤 그 안을 채울 수 있어요. 선택자가 틀리면 SyntaxError 가 나지만, 속성 이름만 틀리면 빈 규칙이 조용히 들어가요. @import 는 다른 규칙보다 뒤에 넣으면 HierarchyRequestError 가 나요. deleteRule 에 없는 자리를 주면 IndexSizeError 예요.",
    tips: ['여럿을 지울 때는 뒤에서부터 지워요. 하나를 빼면 뒤의 규칙이 한 칸씩 당겨져요.', 'style 요소의 textContent 를 고치면 시트가 새로 만들어져서, 넣어 둔 규칙이 모두 사라져요.', '넣은 규칙은 개발자 도구의 Elements 에 글로 보이지 않아요. Styles 쪽에서 봐요.'],
    sig: 'sheet.insertRule(rule, index) · sheet.deleteRule(index)', params: [['rule', "규칙 하나를 통째로 적은 글. 'p { color: red; }'"], ['index', '넣거나 뺄 자리. 넣을 때 안 주면 0']], ret: 'insertRule 은 넣은 자리, deleteRule 은 없음',
    html: `<p class="rain">제주: 비</p>
<p>서울: 맑음</p>
<button id="clear">꾸밈 걷기</button>`,
    code: `const style = document.createElement('style');
document.head.append(style);
const { sheet } = style;
const add = (rule) => sheet.insertRule(rule, sheet.cssRules.length);

add('p { padding: 8px; border-left: 6px solid #ffd65a; }');
add('.rain { border-color: #3451c6; }');

// 묶음 규칙은 빈 채로 넣고 그 안을 따로 채워요
const media = sheet.cssRules[add('@media (min-width: 1px) {}')];
media.insertRule('.rain { background: #dbe1ff; }');
console.log(media.cssText);

const typo = sheet.cssRules[add('p { colour: red; }')];
console.log('이름이 틀리면:', typo.cssText);

document.querySelector('#clear').addEventListener('click', () => {
  // 앞에서부터 지우면 자리가 당겨져서 하나씩 건너뛰어요
  for (let i = sheet.cssRules.length - 1; i >= 0; i--) sheet.deleteRule(i);
  console.log('남은 규칙:', sheet.cssRules.length);
});`,
    see: ['style-sheets', 'adopted-style-sheets', 'style-set-property', 'class-list', 'html:style', 'css:at-media'],
    kw: 'CSS 규칙 추가 스타일 동적으로 넣기 CSS 규칙 삭제 미디어 쿼리 JS 로 넣기 CSSOM 스타일시트 조작 CSS in JS',
    mdn: 'Web/API/CSSStyleSheet/insertRule',
  },
  {
    id: 'css-typed-om', name: 'CSS.px() · CSSUnitValue', ko: '단위 붙은 수 셈하기', cat: 'web', lv: 3, kind: 'api', tok: ['CSSUnitValue', 'CSSNumericValue', 'CSSMathSum', 'CSSStyleValue'],
    easy: "10px 이나 50% 처럼 단위가 붙은 값을 글자가 아니라 값으로 만들어요. 더하고, 곱하고, 다른 단위로 바꿀 수 있어요.",
    pro: 'CSS.px(10) 은 value 가 10, unit 이 px 인 CSSUnitValue 를 줘요. add, sub, mul, div, min, max 로 셈하면 새 값이 나와요. 단위가 다른 것끼리 더하거나 빼면 CSSMathSum 이 되어 calc() 로 적혀요. to(단위) 는 cm 를 px 로 바꾸듯 늘 비율이 같은 단위끼리만 되고, em 처럼 요소에 따라 달라지는 것은 TypeError 가 나요. 글을 값으로 바꿀 때는 CSSStyleValue.parse(속성, 글) 을 써요. 크롬 66, 사파리 16.4, 파이어폭스 161(2026년 11월)부터 돼요.',
    tips: ["글에 넣을 때는 String(값) 이나 템플릿 리터럴로 바꿔요. '10px' 꼴로 나와요.", '퍼센트만 이름이 달라요. unit 이 % 가 아니라 percent 로 나와요.', '요소의 값을 이 꼴로 읽고 쓰는 것은 el.computedStyleMap() 과 el.attributeStyleMap 이에요.'],
    sig: 'CSS.px(number) · CSS.percent(number) · CSS.deg(number)', params: [['number', '단위를 뺀 숫자']], ret: 'CSSUnitValue 객체. value 와 unit 을 가져요',
    html: '',
    code: `if ('CSSUnitValue' in window) {
  const gap = CSS.px(12);
  console.log(gap.value, gap.unit, String(gap));

  console.log('더하기:', String(gap.add(CSS.px(8))));
  console.log('곱하기:', String(gap.mul(3)));
  console.log('단위가 다르면:', String(CSS.percent(50).add(gap)));
  console.log('바꾸기:', String(CSS.turn(0.25).to('deg')));

  const width = CSSStyleValue.parse('width', '18.5px');
  console.log('글에서 읽기:', width.value, width.unit);

  try {
    CSS.em(1).to('px');
  } catch (error) {
    console.log('em 은 요소를 알아야 해요:', error.name);
  }
} else {
  console.log('이 브라우저는 아직 CSSUnitValue 를 지원하지 않아요.');
}`,
    see: ['computed-style-map', 'parse-float', 'style', 'css:fn-calc', 'css:unit-px', 'get-computed-style'],
    kw: '타입드 OM Typed OM 단위 변환 px 계산 cm 를 px 로 단위 더하기 calc 만들기 CSS 값 객체 퍼센트',
    since: 2026,
    mdn: 'Web/API/CSS_Typed_OM_API',
  },
  {
    id: 'visual-viewport', name: 'visualViewport', ko: '정말 보이는 넓이', cat: 'web', lv: 3, kind: 'api', tok: ['visualViewport', 'VisualViewport'],
    easy: '두 손가락으로 키웠거나 화면 자판이 올라왔을 때, 지금 눈에 보이는 부분의 크기와 자리를 알려 줘요. 자판에 가린 단추를 위로 올릴 때 써요.',
    pro: 'innerHeight 는 자판이 올라와도 그대로인 때가 많지만 visualViewport.height 는 가려진 만큼 줄어요. scale 은 손가락으로 키운 배율이고, offsetLeft 와 offsetTop 은 보이는 부분이 레이아웃 뷰포트의 왼쪽 위에서 얼마나 떨어졌는지예요. 크기가 바뀌면 resize 가, 키운 채로 화면을 밀면 scroll 이 window 가 아니라 visualViewport 에서 일어나요. Ctrl 과 + 로 키운 것은 scale 에 들지 않아요. iframe 안에서는 그 창의 크기만 나와요.',
    tips: ['resize 하나만 들으면 모자라요. 키운 화면을 밀 때는 scroll 만 일어나니 둘 다 들어요.', '맨 아래 단추가 주소창에 가리면 CSS 의 dvh 로, 자판에 가리면 meta viewport 의 interactive-widget=resizes-content 로 먼저 풀어 봐요.', '이벤트가 아주 자주 와요. 자리를 옮기는 일은 requestAnimationFrame 으로 한 번씩만 해요.'],
    ret: '보이는 너비와 높이, 배율이 든 객체',
    html: `<label>메모 <input></label>
<p id="out"></p>
<button id="save">저장</button>`,
    css: `input, #save { min-height: 40px; }
#save {
  position: fixed;
  right: 12px;
  bottom: 12px;
}`,
    code: `const save = document.querySelector('#save');
const view = window.visualViewport;

function follow() {
  // 자판이나 확대 때문에 아래쪽이 가려진 높이
  const hidden = innerHeight - view.height - view.offsetTop;
  save.style.translate = \`0 \${-Math.max(0, hidden)}px\`;
  document.querySelector('#out').textContent =
    \`보이는 높이 \${Math.round(view.height)}px, \${view.scale.toFixed(1)}배\`;
}
view.addEventListener('resize', follow);
view.addEventListener('scroll', follow);
follow();

console.log('창:', innerWidth, innerHeight);
console.log('보이는 곳:', view.width, view.height, view.scale);`,
    see: ['window-size', 'virtual-keyboard', 'event-resize', 'device-pixel-ratio', 'css:unit-dvh', 'html:meta-viewport'],
    kw: '화면 키보드 높이 자판에 가려진 단추 확대 배율 핀치 줌 모바일 뷰포트 키보드 올라올 때 아이폰 입력창 가림',
    since: 2021,
    mdn: 'Web/API/VisualViewport',
  },
  {
    id: 'device-pixel-ratio', name: 'devicePixelRatio', ko: '화면이 촘촘한 정도', cat: 'web', lv: 3, kind: 'prop', tok: ['devicePixelRatio'],
    easy: 'CSS 의 1px 을 화면의 점 몇 개로 그리는지 알려 줘요. 보통 화면은 1, 촘촘한 화면은 2 나 3 이에요.',
    pro: '비율이 2 면 가로 1px 이 점 두 개라서, 그림이 또렷하려면 보이는 너비의 두 배인 원본이 있어야 해요. 화면을 확대하거나 창을 다른 모니터로 옮기면 바뀌고, 1.25 같은 소수도 나와요. 바뀌었다고 알려 주는 이벤트는 따로 없어요. 지금 비율을 적은 resolution 미디어 조건이 어긋나는 때를 matchMedia 의 change 로 알아채요. 사파리는 26.4 전까지 화면을 확대해도 값이 바뀌지 않았어요.',
    tips: ['그림을 고르는 일은 JS 로 하지 말고 img 의 srcset 에 맡겨요. 브라우저가 비율을 보고 골라요.', '정수라고 믿고 셈하면 확대한 화면에서 어긋나요. 점의 수로 바꿀 때 Math.round() 를 해요.', '값이 크다고 휴대폰인 것은 아니에요. 노트북도 2 인 것이 많아요.'],
    ret: '화면 점의 수를 CSS 픽셀로 나눈 수. 1, 1.25, 2, 3',
    html: `<p>1px 선 <span id="one"></span></p>
<p>점 하나짜리 선 <span id="thin"></span></p>`,
    css: `span {
  display: block;
  background: #1b1d22;
}
#one { height: 1px; }`,
    code: `console.log('비율:', window.devicePixelRatio);
console.log('100px 그림에 있어야 할 점:', Math.round(100 * devicePixelRatio));

function draw() {
  document.querySelector('#thin').style.height = \`\${1 / devicePixelRatio}px\`;
}
draw();

// 지금 비율이 아니게 되는 순간을 듣고, 새 비율로 다시 걸어요
function watch() {
  const now = matchMedia(\`(resolution: \${devicePixelRatio}dppx)\`);
  now.addEventListener('change', () => {
    console.log('바뀐 비율:', devicePixelRatio);
    draw();
    watch();
  }, { once: true });
}
watch();`,
    see: ['canvas-hidpi', 'match-media', 'window-size', 'screen-info', 'html:attr-srcset', 'css:mq-resolution'],
    kw: '픽셀 비율 레티나 고해상도 화면 배율 dpr retina 2배 이미지 얇은 선 0.5px 확대 감지 줌 감지',
    mdn: 'Web/API/Window/devicePixelRatio',
  },
  {
    id: 'screen-info', name: 'screen.width · availWidth', ko: '모니터 크기', cat: 'web', lv: 3, kind: 'prop', tok: ['screen', 'availWidth', 'availHeight', 'colorDepth'],
    easy: '브라우저 창이 아니라 모니터 전체의 크기를 알려 줘요. avail 이 붙은 것은 작업 표시줄이나 메뉴 막대를 뺀 넓이예요.',
    pro: '모두 CSS 픽셀이라, 화면 점의 수는 devicePixelRatio 를 곱해야 비슷하게 나와요. 창이 걸친 모니터 하나의 값이고 창을 줄여도 바뀌지 않아요. screen.orientation.type 은 landscape-primary 처럼 지금 놓인 방향이에요. colorDepth 는 색 하나를 적는 비트 수인데 대개 24 로 나와요. 모니터 여러 대의 자리까지 아는 getScreenDetails() 는 크롬 계열에만 있고 허락을 물어요.',
    tips: ['화면 배치를 여기에 맞추면 창을 줄인 사람에게 깨져 보여요. 배치는 innerWidth 나 CSS @media 로 해요.', '작은 창을 모니터 가운데에 띄울 때 availWidth 와 창 너비의 차이를 반으로 나눠요.', '사람을 알아보는 데 쓰일 수 있어서, 브라우저가 진짜와 다른 값을 줄 때도 있어요.'],
    html: `<div id="monitor">
  <div id="usable">쓸 수 있는 넓이</div>
</div>
<p id="out"></p>`,
    css: `#monitor { background: #1b1d22; }
#usable {
  background: #dbe1ff;
  text-align: center;
}`,
    code: `// 진짜 모니터를 같은 비율로 줄여 그려요. 검은 곳은 못 쓰는 자리예요
function draw(selector, width, height) {
  const { style } = document.querySelector(selector);
  const small = 200 / screen.width;
  style.width = \`\${width * small}px\`;
  style.height = \`\${height * small}px\`;
}
draw('#monitor', screen.width, screen.height);
draw('#usable', screen.availWidth, screen.availHeight);

const { type } = screen.orientation ?? {};
document.querySelector('#out').textContent =
  \`모니터 \${screen.width} x \${screen.height}, \${type ?? '방향 모름'}\`;
console.log('모니터:', screen.width, screen.height);
console.log('쓸 수 있는 곳:', screen.availWidth, screen.availHeight);
console.log('이 창:', innerWidth, innerHeight);`,
    see: ['window-size', 'device-pixel-ratio', 'screen-orientation', 'window-open', 'match-media', 'css:at-media'],
    kw: '모니터 해상도 화면 해상도 구하기 스크린 크기 작업 표시줄 뺀 크기 가로 세로 방향 orientation 듀얼 모니터',
    mdn: 'Web/API/Screen',
  },
  {
    id: 'scroll-restoration', name: 'history.scrollRestoration', ko: '뒤로 갈 때 스크롤 자리', cat: 'web', lv: 3, kind: 'prop', tok: ['scrollRestoration'],
    easy: "뒤로 가거나 새로 고칠 때 보던 자리로 돌아갈지 정해요. 'manual' 로 두면 브라우저가 손대지 않아서, 돌아갈 자리를 직접 정할 수 있어요.",
    pro: "처음 값은 'auto' 라서 브라우저가 기억한 자리로 데려가요. 그런데 목록을 나중에 받아 그리는 화면에서는 아직 짧은 페이지에 맞추다 엉뚱한 곳에 멈춰요. 이럴 때 'manual' 로 두고 자리를 적어 뒀다가 다 그린 뒤 scrollTo 로 옮겨요. 값은 지금 방문 기록에 붙고, 뒤이어 pushState 로 만든 기록도 물려받아요. 두 낱말 밖의 값을 넣으면 오류 없이 무시돼요.",
    tips: ["'manual' 로만 두고 직접 옮기지 않으면, 뒤로 온 사람이 보던 곳을 잃어요. 옮기는 코드와 늘 짝으로 써요.", '자리는 떠나기 전에 적어 둬요. popstate 가 온 때에는 화면이 이미 바뀌었을 수 있어요.', '쪽을 통째로 옮기는 보통 사이트는 auto 로 둬요. 대개 브라우저가 더 잘해요.'],
    html: `<div id="list"></div>
<button id="back" hidden>목록으로 돌아가기</button>`,
    css: `button { min-height: 40px; }
#list button {
  display: block;
  width: 100%;
  margin-bottom: 8px;
}`,
    code: `const list = document.querySelector('#list');
const back = document.querySelector('#back');
for (let day = 1; day <= 20; day++) {
  const row = document.createElement('button');
  row.textContent = \`\${day}일째 여행 기록\`;
  list.append(row);
}
console.log('처음 값:', history.scrollRestoration);
history.scrollRestoration = 'manual';

let place = 0;
function show(detail) {
  list.hidden = detail;
  back.hidden = !detail;
}
list.addEventListener('click', (event) => {
  if (event.target === list) return;
  place = scrollY;
  show(true);
  scrollTo(0, 0);
});
back.addEventListener('click', () => {
  show(false);
  // 목록을 다시 그린 다음에 옮겨야 제자리를 찾아요
  scrollTo(0, place);
  console.log('돌아온 자리:', Math.round(scrollY));
});`,
    see: ['history', 'scroll-to', 'navigation-api', 'event-pageshow', 'event-scroll', 'session-storage'],
    kw: '스크롤 위치 기억 뒤로 가기 스크롤 복원 새로고침 맨 위로 스크롤 유지 목록으로 돌아가기 SPA 스크롤',
    mdn: 'Web/API/History/scrollRestoration',
  },
  {
    id: 'print-events', name: 'beforeprint · afterprint', ko: '인쇄하기 앞과 뒤', cat: 'web', lv: 3, kind: 'event', tok: ['beforeprint', 'afterprint', 'onbeforeprint', 'onafterprint'],
    easy: '인쇄할 모양을 만들기 바로 앞과, 다 만들고 난 뒤에 일어나요. 접어 둔 글을 잠깐 펼쳐서 종이에 다 나오게 할 때 써요.',
    pro: 'window 에서 일어나고, print() 로 부르든 단축키로 부르든 똑같이 와요. beforeprint 에서 바꾼 화면이 그대로 종이에 담겨요. 다만 기다려 주지 않아서 fetch 나 그림 받기처럼 시간이 걸리는 일은 늦어요. afterprint 는 인쇄할 모양을 다 만들었거나 인쇄 창을 닫았다는 뜻일 뿐이에요. 정말 뽑았는지, 취소했는지는 알 수 없어요. 숨기기나 색 바꾸기는 CSS 의 @media print 로 하고, JS 는 CSS 로 안 되는 일에만 써요.',
    tips: ['afterprint 에서는 beforeprint 때 바꾼 것만 되돌려요. 원래 펼쳐 둔 것까지 접지 않게 바꾼 것을 적어 둬요.', '받아 와야 할 것이 있으면 먼저 다 받은 뒤 print() 를 불러요.', "차례를 시험할 때는 dispatchEvent(new Event('beforeprint')) 로 인쇄 창 없이 불러 볼 수 있어요."],
    html: `<details open><summary>서울</summary>맑음, 18도</details>
<details><summary>부산</summary>흐림, 21도</details>
<details><summary>제주</summary>비, 20도</details>
<button id="print">인쇄하기</button>`,
    css: `button {
  min-height: 40px;
  margin-top: 8px;
}
@media print {
  button { display: none; }
}`,
    code: `const count = () => document.querySelectorAll('details[open]').length;
let opened = [];

window.addEventListener('beforeprint', () => {
  // 접혀 있던 것만 적어 둬야 나중에 그것만 다시 접어요
  opened = [...document.querySelectorAll('details:not([open])')];
  for (const item of opened) item.open = true;
  console.log('인쇄 앞, 펼친 수:', count());
});
window.addEventListener('afterprint', () => {
  for (const item of opened) item.open = false;
  console.log('인쇄 뒤, 펼친 수:', count());
});

const button = document.querySelector('#print');
button.addEventListener('click', () => window.print());

// 인쇄 창을 띄우지 않고 차례만 먼저 불러 봐요
window.dispatchEvent(new Event('beforeprint'));
window.dispatchEvent(new Event('afterprint'));`,
    see: ['window-print', 'match-media', 'css:mq-print', 'css:idea-print', 'html:details', 'html:make-print-ticket'],
    kw: '인쇄 이벤트 프린트 전 프린트 후 인쇄할 때 펼치기 접힌 글 인쇄 인쇄 감지 onbeforeprint PDF 저장',
    mdn: 'Web/API/Window/beforeprint_event',
  },
  {
    id: 'page-reveal', name: 'pageswap · pagereveal', ko: '페이지 넘어가는 순간', cat: 'web', lv: 3, kind: 'event', norun: true, tok: ['pageswap', 'pagereveal', 'PageRevealEvent', 'PageSwapEvent'],
    easy: '링크로 다른 페이지에 갈 때, 옛 페이지를 떠나기 바로 앞과 새 페이지가 처음 그려지기 바로 앞에 일어나요. 화면 전환을 그때그때 다르게 꾸며요.',
    pro: 'CSS 의 @view-transition 을 켠 페이지 사이에서 event.viewTransition 에 전환 객체가 들어 있어요. 전환이 없으면 null 이에요. pageswap 의 event.activation 으로 어디로 가는지, 새 페이지에서는 navigation.activation 으로 어디서 왔는지 알아요. 여기서 view-transition-name 을 붙이면 누른 사진만 이어지게 할 수 있어요. pagereveal 은 뒤로 가기로 되살아난 페이지에서도 일어나요. 크롬 124, 사파리 18.2, 파이어폭스 162(2026년 12월)부터 둘 다 돼요.',
    tips: ['pagereveal 리스너는 첫 그리기보다 먼저 걸려 있어야 해요. head 안의 보통 script 에 적고, 모듈이나 defer 로 미루지 않아요.', '붙인 view-transition-name 은 전환이 끝나면 떼요. 남겨 두면 다음 전환에서 이름이 겹쳐요.', 'viewTransition 은 null 인 때가 흔해요. navigation.activation 도 사파리에는 26.2 부터 있으니, 둘 다 먼저 확인하고 써요.'],
    sig: "window.addEventListener('pagereveal', fn)",
    code: `// 같은 사이트의 페이지 둘이 있어야 해서 이 창에서는 돌릴 수 없어요
// 두 페이지의 CSS 에 @view-transition { navigation: auto; } 를 적어 둬요

// 목록 페이지: 떠나기 바로 앞, 누른 도시의 사진에만 이름을 붙여요
window.addEventListener('pageswap', async (event) => {
  if (!event.viewTransition || !event.activation) return;
  const { pathname } = new URL(event.activation.entry.url);
  const photo = document.querySelector(\`a[href="\${pathname}"] img\`);
  if (!photo) return;

  photo.style.viewTransitionName = 'city-photo';
  await event.viewTransition.finished;
  photo.style.viewTransitionName = '';
});

// 도시 페이지: 처음 그리기 바로 앞, 어디서 왔는지 보고 정해요
window.addEventListener('pagereveal', (event) => {
  if (!event.viewTransition) return;
  const from = window.navigation?.activation?.from?.url;
  if (!from || new URL(from).pathname !== '/cities') {
    event.viewTransition.skipTransition();
  }
});`,
    see: ['view-transition', 'navigation-api', 'event-pageshow', 'css:at-view-transition', 'css:view-transition-name', 'css:at-view-transition-types'],
    kw: '페이지 전환 애니메이션 화면 전환 이벤트 다른 페이지로 이동 MPA 뷰 트랜지션 사진 이어지기 cross-document',
    since: 2026,
    mdn: 'Web/API/Window/pagereveal_event',
  },
  {
    id: 'user-agent', name: 'navigator.userAgent', ko: '브라우저가 대는 이름', cat: 'web', lv: 3, kind: 'prop', tok: ['userAgent'],
    easy: '브라우저가 자기를 소개하는 긴 글이에요. 옛날부터 서로 흉내 내 와서 엉뚱한 이름이 섞여 있어요. 이것으로 브라우저를 가려내면 자주 틀려요.',
    pro: "거의 모든 브라우저가 Mozilla 로 시작하고, 크롬에도 Safari 가, 엣지에도 Chrome 이 들어 있어요. 요즘은 사람을 알아보지 못하게 자세한 숫자를 굳혀 둬요. 크롬은 큰 판 번호 뒤를 0.0.0 으로 적고, 크롬과 사파리 모두 macOS 를 새 판에서도 10_15_7 이라고 해요. 아이패드의 사파리는 기본 설정이 맥인 척하는 것이에요. 같은 글이 서버로 가는 User-Agent 헤더에도 실려요.",
    tips: ["되는지 알고 싶은 것은 기능이에요. 'share' in navigator 나 CSS.supports() 로 바로 물어요.", '휴대폰인지로 배치를 나누지 말고 화면 너비나 pointer: coarse 미디어 조건으로 나눠요.', '오류 기록에 함께 적어 두는 데는 쓸모가 있어요. 사람이 읽고 짐작하는 자료로만 써요.'],
    ret: '브라우저 소개 글 한 줄',
    html: '',
    code: `console.log(navigator.userAgent);

// 엣지가 대는 이름이에요. 흔히 하는 짐작에 넣어 봐요
const edge = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ' +
  'AppleWebKit/537.36 (KHTML, like Gecko) ' +
  'Chrome/150.0.0.0 Safari/537.36 Edg/150.0.0.0';
console.log('크롬인가요?', edge.includes('Chrome'));
console.log('사파리인가요?', edge.includes('Safari'));

// 이름 대신 하고 싶은 일이 되는지 물어요
console.log('공유 창:', 'share' in navigator);
console.log('화면 전환:', 'startViewTransition' in document);
console.log('손가락으로 누르나요?', matchMedia('(pointer: coarse)').matches);`,
    see: ['navigator', 'user-agent-data', 'match-media', 'css:at-supports', 'op-in', 'hardware-info', 'header-user-agent'],
    kw: '브라우저 구분 크롬인지 확인 모바일인지 확인 유저 에이전트 UA 스니핑 아이폰 감지 사파리 감지 기기 구분',
    mdn: 'Web/API/Navigator/userAgent',
  },
  {
    id: 'user-agent-data', name: 'navigator.userAgentData', ko: '칸을 나눈 브라우저 정보', cat: 'web', lv: 3, kind: 'api', module: true, async: true, tok: ['userAgentData', 'getHighEntropyValues'],
    easy: '브라우저 이름, 판, 운영체제를 긴 글이 아니라 칸이 나뉜 객체로 알려 줘요. 크롬 계열에만 있어요.',
    pro: 'brands, mobile, platform 은 바로 읽고, 운영체제의 자세한 판이나 기기 이름은 getHighEntropyValues() 에 달라고 적어야 와요. 프로미스라서 기다려야 해요. brands 에는 \'Not/A)Brand\' 같은 가짜 이름이 일부러 섞여 있고 차례도 바뀌어요. 정해진 자리에서 꺼내지 말고 이름으로 찾아요. 사파리와 파이어폭스에는 없고, https 나 localhost 에서만 있어요. 서버에는 같은 내용이 Sec-CH-UA 로 시작하는 헤더로 가요.',
    tips: ['없는 브라우저가 많으니 navigator.userAgentData?.mobile 처럼 물음표를 붙여 읽어요.', "엣지와 다른 크롬 계열에도 brands 에 Chromium 이 들어 있어요. 엔진을 볼 때는 이것을 찾아요.", '되고 안 되는 기능을 가리는 데는 이것도 알맞지 않아요. 기능이 있는지 바로 물어요.'],
    sig: 'navigator.userAgentData.getHighEntropyValues(hints)', params: [['hints', "더 알고 싶은 것의 이름 배열. 'platformVersion', 'model', 'architecture'"]], ret: '달라고 한 칸이 든 객체를 주는 프로미스',
    html: '',
    code: `const data = navigator.userAgentData;

if (data) {
  console.log('운영체제:', data.platform, '휴대폰인가요?', data.mobile);
  for (const { brand, version } of data.brands) {
    console.log(brand, version);
  }
  const chromium = data.brands.find((item) => item.brand === 'Chromium');
  console.log('엔진의 판:', Number(chromium?.version));

  const hints = ['platformVersion', 'architecture'];
  const more = await data.getHighEntropyValues(hints);
  console.log(more.platformVersion, more.architecture);
} else {
  console.log('이 브라우저에는 userAgentData 가 없어요.');
}`,
    see: ['user-agent', 'navigator', 'hardware-info', 'op-optional-chaining', 'array-find', 'await'],
    kw: '클라이언트 힌트 Client Hints 운영체제 확인 윈도우 11 구분 브라우저 버전 확인 Sec-CH-UA 기기 모델 brands',
    mdn: 'Web/API/Navigator/userAgentData',
  },
  {
    id: 'hardware-info', name: 'navigator.hardwareConcurrency · deviceMemory', ko: '기기의 힘 어림하기', cat: 'web', lv: 3, kind: 'prop', tok: ['hardwareConcurrency', 'deviceMemory'],
    easy: '컴퓨터가 한꺼번에 할 수 있는 일의 수와 메모리 크기를 어림해서 알려 줘요. 약한 기기에서는 무거운 꾸밈을 줄이는 데 써요.',
    pro: 'hardwareConcurrency 는 CPU 가 함께 돌릴 수 있는 스레드 수예요. 사람을 알아보는 데 쓰이지 않게 사파리는 4 나 8 로만 답해요. deviceMemory 는 기가바이트로 어림한 값이고 크롬 계열에만, https 나 localhost 에서만 있어요. 크롬 147 부터 컴퓨터에서는 2, 4, 8, 16, 32 가운데 하나, 안드로이드에서는 1, 2, 4, 8 가운데 하나예요. 둘 다 지금 얼마나 바쁜지, 메모리가 얼마나 비었는지는 말해 주지 않아요.',
    tips: ['워커 수를 정할 때는 하나를 빼서 화면을 그릴 몫을 남겨요.', 'deviceMemory 가 undefined 인 것은 약한 기기라는 뜻이 아니에요. 모를 때의 값을 따로 정해요.', '값만 보고 기능을 막지 말고, 사용자가 고를 수 있는 설정의 첫 값으로만 써요.'],
    ret: 'CPU 가 함께 돌릴 수 있는 스레드 수',
    html: '',
    code: `function look() {
  const threads = navigator.hardwareConcurrency ?? 4;
  const memory = navigator.deviceMemory;
  console.log('함께 돌릴 수 있는 일:', threads);
  console.log('메모리:', memory ? \`\${memory}GB 쯤\` : '알려 주지 않아요');

  // 화면을 그릴 몫을 하나 남기고, 아무리 많아도 여덟까지만 써요
  const workers = Math.min(Math.max(threads - 1, 1), 8);
  const weak = threads <= 2 || (memory !== undefined && memory <= 2);
  return { workers, snow: weak ? 40 : 200 };
}

const { workers, snow } = look();
console.log('쓸 워커 수:', workers);
console.log('눈송이 수:', snow);`,
    see: ['navigator', 'web-worker', 'compute-pressure', 'network-information', 'user-agent-data', 'request-idle-callback'],
    kw: 'CPU 코어 수 램 용량 메모리 크기 저사양 기기 스레드 수 성능 확인 워커 몇 개',
    mdn: 'Web/API/Navigator/hardwareConcurrency',
  },
  {
    id: 'idle-detector', name: 'IdleDetector', ko: '자리 비움 알아채기', cat: 'web', lv: 3, kind: 'class', norun: true, async: true, tok: ['IdleDetector', 'userState', 'screenState'],
    easy: '사용자가 한동안 자판도 마우스도 건드리지 않았는지, 화면이 잠겼는지 알려 줘요. 채팅에서 자리 비움 표시를 바꿀 때 써요.',
    pro: "누른 동작 안에서 IdleDetector.requestPermission() 으로 허락을 받고 start() 를 불러요. userState 는 active 나 idle, screenState 는 locked 나 unlocked 이고, 바뀔 때마다 change 이벤트가 와요. 이 페이지만이 아니라 기기 전체를 봐서, 다른 프로그램을 쓰는 동안에는 active 예요. threshold 는 1분이 가장 짧고, 더 짧게 주면 TypeError 가 나요. 크롬 계열에만 있고 https 나 localhost 에서만 돼요. iframe 안에서는 바깥 페이지의 허락도 있어야 해요.",
    tips: ['이 페이지에서 손을 뗐는지만 알고 싶으면, pointermove 와 keydown 이 올 때마다 setTimeout 을 다시 걸면 돼요.', '언제 자리를 비우는지는 사생활이에요. 왜 묻는지 먼저 알리고, 거절해도 나머지는 다 되게 해요.', '그만 볼 때는 start 에 준 signal 의 AbortController 로 끊어요.'],
    sig: 'detector.start(options)', params: [['options', '{ threshold, signal }. threshold 는 밀리초이고 60000 이상이에요']], ret: '지켜보기 시작하면 이행하는 프로미스',
    code: `// 이 실행 창은 허락받지 않은 iframe 이라 막혀요. 직접 만든 페이지에서 돌려요
const button = document.querySelector('#away');

button.addEventListener('click', async () => {
  if (!('IdleDetector' in window)) {
    console.log('이 브라우저는 아직 IdleDetector 를 지원하지 않아요.');
    return;
  }
  const answer = await IdleDetector.requestPermission();
  if (answer !== 'granted') return;

  const detector = new IdleDetector();
  detector.addEventListener('change', () => {
    const away = detector.userState === 'idle';
    const locked = detector.screenState === 'locked';
    button.textContent = away || locked ? '자리 비움' : '여기 있어요';
  });

  const controller = new AbortController();
  const { signal } = controller;
  await detector.start({ threshold: 60_000, signal });
  window.addEventListener('pagehide', () => controller.abort());
});`,
    see: ['event-visibility', 'set-timeout', 'wake-lock', 'notification', 'abort-controller', 'request-idle-callback'],
    kw: '자리 비움 감지 유휴 상태 부재중 표시 화면 잠금 감지 자동 로그아웃 활동 없음 Idle Detection API',
    mdn: 'Web/API/IdleDetector',
  },
  {
    id: 'compute-pressure', name: 'PressureObserver', ko: '컴퓨터가 버거운지 보기', cat: 'web', lv: 3, kind: 'class', norun: true, module: true, async: true, tok: ['PressureObserver', 'PressureRecord'],
    easy: '컴퓨터의 CPU 가 얼마나 힘들어하는지 네 단계로 알려 줘요. 버거워하면 영상 화질이나 움직임을 줄여서 끊기지 않게 해요.',
    pro: "단계는 가벼운 쪽부터 nominal, fair, serious, critical 이에요. 몇 퍼센트인지는 알려 주지 않아요. observe('cpu') 로 지켜보기 시작하면 단계가 바뀔 때 콜백에 기록의 배열이 와요. sampleInterval 은 밀리초로 적는 바람일 뿐, 더 드물게 올 수 있어요. 볼 수 있는 것은 PressureObserver.knownSources 에 있고, 없는 이름을 적으면 TypeError 가 나요. 컴퓨터의 크롬 계열에만 있고, https 나 localhost 에서만 돼요.",
    tips: ['이 페이지가 아니라 컴퓨터 전체의 형편이에요. 다른 프로그램 때문에 올라갈 수도 있어요.', '한 번 올랐다고 바로 바꾸면 화질이 오락가락해요. 몇 번 이어질 때 바꾸고, 천천히 되돌려요.', '배열의 맨 뒤가 가장 새 기록이에요. records.at(-1) 로 꺼내요.'],
    sig: 'new PressureObserver(callback) · observer.observe(source, options)', params: [['callback(records)', '단계가 바뀌면 불려요. 기록에는 source, state, time 이 있어요'], ['source', "지켜볼 것. 'cpu'"], ['options', '{ sampleInterval } 밀리초. 안 줘도 돼요']], ret: 'observe() 는 지켜보기 시작하면 이행하는 프로미스',
    code: `// 이 실행 창은 허락받지 않은 iframe 이라 막혀요. 직접 만든 페이지에서 돌려요
const frames = { nominal: 60, fair: 60, serious: 30, critical: 15 };

function change(records) {
  const { state } = records.at(-1);
  console.log(\`지금 \${state}, 1초에 \${frames[state]}장만 그려요\`);
}

if ('PressureObserver' in window) {
  const observer = new PressureObserver(change);
  try {
    await observer.observe('cpu', { sampleInterval: 2000 });
  } catch (error) {
    console.log('지켜볼 수 없어요:', error.name);
  }
  document.querySelector('#stop').addEventListener('click', () => {
    observer.disconnect();
  });
} else {
  console.log('이 브라우저는 아직 PressureObserver 를 지원하지 않아요.');
}`,
    see: ['hardware-info', 'battery', 'performance-observer', 'request-animation-frame', 'scheduler', 'web-worker'],
    kw: 'CPU 사용량 부하 감지 발열 버벅임 성능 줄이기 화질 자동 조절 Compute Pressure API 과부하',
    mdn: 'Web/API/PressureObserver',
  },
  {
    id: 'contact-picker', name: 'navigator.contacts.select()', ko: '휴대폰 연락처 고르기', cat: 'web', lv: 3, kind: 'method', norun: true, async: true, tok: ['contacts', 'ContactsManager'],
    easy: '휴대폰의 연락처 목록을 띄우고, 사용자가 고른 사람의 이름과 전화번호만 받아요. 친구를 여행에 부를 때 번호를 옮겨 적지 않아도 돼요.',
    pro: "받을 칸의 이름을 배열로 줘요. 'name', 'tel', 'email', 'address', 'icon' 이 있고, 기기가 줄 수 있는 것은 getProperties() 로 물어요. 고른 사람마다 객체 하나가 오고, 번호가 여럿일 수 있어서 칸의 값은 모두 배열이에요. 고르지 않고 닫으면 빈 배열이 와요. 누른 동작 안에서, https 의 맨 바깥 페이지에서만 돼요. 안드로이드의 크롬에만 있고, 아이폰의 사파리는 설정에서 실험 기능을 켜야 해요.",
    tips: ['연락처 전체를 읽는 방법은 없어요. 부를 때마다 사용자가 직접 골라요.', '없는 기기가 훨씬 많아요. 적는 칸을 늘 두고, 단추는 될 때만 보여 줘요.', "내 정보만 받을 거라면 input 의 autocomplete 속성이 더 간단하고 어디서나 돼요."],
    sig: 'navigator.contacts.select(properties, options)', params: [['properties', "받을 칸의 이름 배열. ['name', 'tel']"], ['options', '{ multiple: true } 면 여럿을 골라요. 기본은 한 사람']], ret: '고른 사람들의 배열을 주는 프로미스',
    code: `// 안드로이드 크롬의 맨 바깥 페이지에서만 돼서 이 창에서는 돌릴 수 없어요
const button = document.querySelector('#invite');
button.hidden = !('contacts' in navigator);

button.addEventListener('click', async () => {
  const ready = await navigator.contacts.getProperties();
  const wanted = ['name', 'tel'].filter((key) => ready.includes(key));
  try {
    const options = { multiple: true };
    const people = await navigator.contacts.select(wanted, options);
    for (const { name, tel } of people) {
      // 칸마다 값이 여럿일 수 있어서 늘 배열로 와요
      console.log(name?.[0] ?? '이름 없음', tel?.[0] ?? '번호 없음');
    }
  } catch (error) {
    console.log('연락처를 열지 못했어요:', error.name);
  }
});`,
    see: ['web-share', 'credentials', 'event-click', 'html:input-tel', 'html:attr-autocomplete', 'op-optional-chaining'],
    kw: '연락처 불러오기 주소록 전화번호 가져오기 친구 초대 연락처 선택 Contact Picker API 안드로이드',
    mdn: 'Web/API/ContactsManager/select',
  },
  {
    id: 'launch-queue', name: 'launchQueue', ko: '앱이 열린 까닭 받기', cat: 'web', lv: 3, kind: 'api', norun: true, tok: ['launchQueue', 'LaunchParams', 'setConsumer', 'targetURL'],
    easy: '깔아 둔 웹 앱이 어떤 링크나 파일 때문에 열렸는지 받아요. 이미 열린 창을 다시 쓰면서 그 링크만 이어서 처리할 수 있어요.',
    pro: "setConsumer 에 함수를 맡기면, 앱이 열릴 때마다 LaunchParams 를 넣어 불러 줘요. 맡기기 전에 열린 것도 줄에 서 있다가 와요. targetURL 은 열린 주소, files 는 파일을 눌러 열었을 때의 파일 손잡이예요. 매니페스트의 launch_handler 에 client_mode 를 focus-existing 으로 적으면, 열린 창이 앞으로 나오기만 하고 주소는 옮겨 가지 않아요. 그 뒤의 일은 이 함수가 해요. 파일로 열리려면 file_handlers 도 적어요. 컴퓨터의 크롬 계열에만 있어요.",
    tips: ['깔지 않고 보통 탭으로 연 페이지에는 거의 쓸 일이 없어요. 앱으로 깐 다음에 시험해요.', "처음 열릴 때도 불려요. 그때 이미 그 주소라면 다시 옮기지 않게 견줘 봐요.", '파일은 handle.getFile() 로 읽어요. 여러 개를 한꺼번에 열 수 있으니 되풀이해서 다뤄요.'],
    sig: 'launchQueue.setConsumer(consumer)', params: [['consumer(params)', '앱이 열릴 때마다 불려요. params 에 targetURL 과 files 가 있어요']], ret: '없음. 앱이 열릴 때마다 맡긴 함수를 불러요',
    code: `// 앱으로 깔아야 돌아서 이 창에서는 돌릴 수 없어요
// 매니페스트에 적어 둘 것:
//   "launch_handler": { "client_mode": "focus-existing" }
//   "file_handlers": [{ "action": "/", "accept": { "text/plain": [".txt"] } }]

if ('launchQueue' in window) {
  launchQueue.setConsumer(async ({ targetURL, files }) => {
    // 여행 메모 파일을 두 번 눌러 열었을 때
    for (const handle of files) {
      const file = await handle.getFile();
      console.log(file.name, await file.text());
    }
    // 링크로 열렸을 때: 보던 화면을 두고 그 여행만 옆에 띄워요
    if (targetURL && targetURL !== location.href) {
      const trip = new URL(targetURL).searchParams.get('trip');
      console.log('열어 볼 여행:', trip);
    }
  });
} else {
  console.log('이 브라우저는 아직 launchQueue 를 지원하지 않아요.');
}`,
    see: ['install-prompt', 'show-open-file-picker', 'service-worker', 'url-search-params', 'html:link-manifest', 'html:idea-manifest'],
    kw: 'PWA 웹 앱 파일 연결 파일 더블 클릭으로 열기 이미 열린 창 다시 쓰기 앱 링크 열기 launch_handler file_handlers',
    mdn: 'Web/API/LaunchQueue',
  },
  {
    id: 'web-midi', name: 'navigator.requestMIDIAccess()', ko: '전자 건반과 잇기', cat: 'web', lv: 3, kind: 'method', norun: true, module: true, async: true, tok: ['requestMIDIAccess', 'MIDIAccess', 'MIDIInput', 'MIDIOutput'],
    easy: '컴퓨터에 꽂은 전자 건반이나 패드에서 어떤 건반을 얼마나 세게 눌렀는지 받아요. 거꾸로 신호를 보내 악기를 울릴 수도 있어요.',
    pro: '허락을 받으면 MIDIAccess 를 줘요. inputs 와 outputs 는 기기가 든 Map 이에요. 신호는 소리가 아니라 바이트 몇 개예요. 건반이면 event.data 에 [무슨 일, 건반 번호, 세기] 가 와요. 첫 바이트의 앞 네 비트가 9 면 누름, 8 이면 뗌이고, 뒤 네 비트는 채널이에요. 가운데 도는 60 번이에요. 크롬 계열은 되고, 파이어폭스는 108 부터 확인 창에서 허락해야 돼요. 사파리에는 없어요. https 나 localhost 에서만 돼요.',
    tips: ['뗌 대신 세기가 0 인 누름을 보내는 건반이 많아요. 둘 다 뗌으로 다뤄요.', '소리는 직접 내야 해요. 받은 번호로 Web Audio 의 음 높이를 정해요.', '중간에 꽂거나 뽑는 것은 MIDIAccess 의 statechange 이벤트로 알아요.'],
    sig: 'navigator.requestMIDIAccess(options)', params: [['options', '{ sysex: true } 면 악기 설정까지 바꾸는 신호도 다뤄요. 안 줘도 돼요']], ret: 'MIDIAccess 를 주는 프로미스',
    code: `// 이 실행 창은 허락받지 않은 iframe 이라 막혀요. 직접 만든 페이지에서 돌려요
const names = '도 도# 레 레# 미 파 파# 솔 솔# 라 라# 시'.split(' ');

function hear({ data }) {
  const [status, note, power] = data;
  const kind = status >> 4;
  const pressed = kind === 9 && power > 0;
  const released = kind === 8 || (kind === 9 && power === 0);
  if (pressed) console.log(names[note % 12], '세기', power);
  if (released) console.log(names[note % 12], '뗐어요');
}

if ('requestMIDIAccess' in navigator) {
  try {
    const midi = await navigator.requestMIDIAccess();
    for (const input of midi.inputs.values()) {
      console.log('찾은 악기:', input.name);
      input.addEventListener('midimessage', hear);
    }
  } catch (error) {
    console.log('악기를 쓸 수 없어요:', error.name);
  }
} else {
  console.log('이 브라우저는 아직 미디를 지원하지 않아요.');
}`,
    see: ['web-audio', 'web-usb', 'web-hid', 'op-bitwise', 'map', 'gamepad'],
    kw: '미디 키보드 전자 피아노 신디사이저 드럼 패드 악기 연결 Web MIDI API 건반 입력 노트 번호',
    mdn: 'Web/API/Navigator/requestMIDIAccess',
  },
  {
    id: 'web-nfc', name: 'NDEFReader', ko: 'NFC 태그 읽고 쓰기', cat: 'web', lv: 3, kind: 'class', norun: true, async: true, tok: ['NDEFReader', 'NDEFMessage', 'NDEFRecord'],
    easy: '휴대폰을 NFC 스티커에 대면 그 안에 담긴 글이나 주소를 읽어요. 빈 스티커에 새로 적을 수도 있어요.',
    pro: "scan() 을 부르면 허락을 묻고 기다려요. 태그가 닿을 때마다 reading 이벤트가 오고, message.records 에 담긴 것이 차례로 들어 있어요. 기록마다 recordType 이 'text' 나 'url' 처럼 적혀 있고 data 는 DataView 라서 TextDecoder 로 풀어요. write() 는 다음에 닿는 태그에 적어요. NDEF 라는 정해진 꼴로 담긴 태그만 되고, 교통 카드나 결제 카드는 다루지 못해요. 안드로이드의 크롬 계열에만 있고, https 의 맨 바깥 페이지가 화면에 보일 때만 돼요.",
    tips: ['write() 는 태그에 있던 것을 덮어써요. { overwrite: false } 를 주면 빈 태그가 아닐 때 거부돼요.', '아이폰에서는 안 돼요. 주소만 담긴 태그라면 페이지 없이도 휴대폰이 알아서 열어 주니, 태그에 주소를 담아 둬요.', '그만 읽을 때는 scan 에 준 signal 로 끊어요.'],
    sig: 'reader.scan(options) · reader.write(message, options)', params: [['message', '글. 주소를 적을 때는 records 배열에 recordType 과 data 를 담은 객체'], ['options', '{ signal }. write 에는 { overwrite } 도 있어요']], ret: 'scan 은 기다리기 시작하면, write 는 다 적으면 이행하는 프로미스',
    code: `// NFC 가 있는 안드로이드 휴대폰에서만 돼서 이 창에서는 돌릴 수 없어요
document.querySelector('#scan').addEventListener('click', async () => {
  if (!('NDEFReader' in window)) {
    console.log('이 브라우저는 아직 NFC 를 지원하지 않아요.');
    return;
  }
  const reader = new NDEFReader();
  reader.addEventListener('reading', ({ message, serialNumber }) => {
    console.log('태그 번호:', serialNumber);
    for (const { recordType, encoding, data } of message.records) {
      const text = new TextDecoder(encoding || 'utf-8').decode(data);
      console.log(recordType, text);
    }
  });
  reader.addEventListener('readingerror', () => {
    console.log('읽을 수 없는 태그예요. 다시 대 보세요.');
  });

  try {
    await reader.scan();
    console.log('태그에 휴대폰을 대 주세요.');
  } catch (error) {
    console.log('읽기를 시작하지 못했어요:', error.name);
  }
});`,
    see: ['web-bluetooth', 'web-usb', 'barcode-detector', 'text-encoder', 'data-view', 'abort-controller'],
    kw: 'NFC 태그 스티커 읽기 쓰기 근거리 무선 통신 엔에프씨 태깅 스탬프 투어 Web NFC API',
    mdn: 'Web/API/NDEFReader',
  },
  {
    id: 'web-hid', name: 'navigator.hid', ko: '특별한 입력 기기 쓰기', cat: 'web', lv: 3, kind: 'api', norun: true, async: true, tok: ['hid', 'HIDDevice', 'inputreport', 'sendReport'],
    easy: '브라우저가 잘 모르는 입력 기기의 신호를 그대로 받아요. 단추가 많은 작은 자판, 발판, 불이 들어오는 조종기 같은 것을 다뤄요.',
    pro: 'requestDevice() 를 누른 동작 안에서 부르면 목록이 뜨고, 고른 기기가 배열로 와요. 고르지 않고 닫으면 빈 배열이에요. open() 으로 연 뒤 inputreport 이벤트에서 reportId 와 DataView 인 data 를 받아요. 바이트의 뜻은 기기마다 달라서 설명서를 봐야 해요. 불이나 떨림은 sendReport() 로 보내요. 보통 자판과 마우스의 입력, 보안 키는 막혀 있어요. 컴퓨터의 크롬 계열과 안드로이드 17 이상의 크롬(158부터)에만 있고 https 나 localhost 에서만 돼요.',
    tips: ['보통 조종기의 단추와 막대는 navigator.getGamepads() 로 충분해요. 거기 없는 불빛이나 센서에만 이것을 써요.', '한 번 허락받은 기기는 getDevices() 로 묻지 않고 다시 찾아요.', '기기 하나가 목록에 여러 줄로 나올 수 있어요. filters 에 usagePage 와 usage 까지 적으면 좁혀져요.'],
    sig: 'navigator.hid.requestDevice({ filters })', params: [['filters', '{ vendorId, productId, usagePage, usage } 로 추린 조건의 배열. 빈 배열이면 모두 보여 줘요']], ret: '고른 HIDDevice 의 배열을 주는 프로미스',
    code: `// 기기를 꽂고 직접 만든 페이지에서 돌려요. 이 실행 창에서는 막혀요
document.querySelector('#connect').addEventListener('click', async () => {
  if (!('hid' in navigator)) {
    console.log('이 브라우저는 아직 HID 기기를 지원하지 않아요.');
    return;
  }
  // 만든 회사와 제품의 번호는 기기 설명서에 있어요
  const filters = [{ vendorId: 0x1234, productId: 0x0001 }];
  const [device] = await navigator.hid.requestDevice({ filters });
  if (!device) return;

  await device.open();
  console.log('이은 기기:', device.productName);
  device.addEventListener('inputreport', ({ reportId, data }) => {
    // 첫 바이트의 비트마다 단추가 하나씩이라고 할 때
    const buttons = data.getUint8(0);
    for (let i = 0; i < 8; i++) {
      if (buttons & (1 << i)) console.log(reportId, \`\${i + 1}번 단추\`);
    }
  });
});`,
    see: ['web-usb', 'web-bluetooth', 'gamepad', 'data-view', 'op-bitwise', 'web-midi'],
    kw: '매크로 키패드 발판 풋 페달 조이스틱 게임 조종기 불빛 입력 장치 WebHID 리포트 스트림 덱',
    mdn: 'Web/API/WebHID_API',
  },
  {
    id: 'web-transport', name: 'WebTransport', ko: '빠른 새 서버 연결', cat: 'web', lv: 3, kind: 'class', norun: true, module: true, async: true, tok: ['WebTransport', 'createBidirectionalStream', 'datagrams'],
    easy: '서버와 이어 두고 여러 갈래로 값을 주고받아요. 한 갈래가 막혀도 나머지는 계속 가서, 놀이나 생방송처럼 늦으면 안 되는 일에 써요.',
    pro: "HTTP/3 위에서 돌아요. 스트림은 빠짐없이 차례대로 오고 몇 갈래든 열 수 있어요. 데이터그램은 빠르지만 잃어버리거나 차례가 바뀔 수 있어요. 웹소켓은 갈래가 하나라 앞의 것이 늦으면 뒤도 기다려요. ready 를 기다린 뒤에 쓰고, closed 로 끊긴 때를 알아요. 주소는 https 로 시작해야 하고, 다른 꼴이면 SyntaxError 가 나요. 크롬 97, 파이어폭스 114, 사파리 26.4(2026년 3월)부터 돼요. 서버도 HTTP/3 와 WebTransport 를 알아야 해요.",
    tips: ['글자는 바로 못 보내요. TextEncoder 로 바이트로 바꿔 보내요.', '데이터그램에는 늦게 오면 쓸모없는 것만 실어요. 지금 자리 같은 값이 알맞고, 채팅 글은 스트림으로 보내요.', 'UDP 를 막은 곳에서는 이어지지 않을 수 있어요. 웹소켓으로 넘어가는 길을 남겨 둬요.'],
    sig: 'new WebTransport(url, options)', params: [['url', 'https 로 시작하는 서버 주소. 포트까지 적어요'], ['options', '{ serverCertificateHashes, requireUnreliable } 같은 설정. 안 줘도 돼요']], ret: 'WebTransport 객체. ready 는 이어지면 이행하는 프로미스',
    code: `// HTTP/3 서버가 있어야 해서 이 창에서는 돌릴 수 없어요
const transport = new WebTransport('https://example.com:4433/trip');
transport.closed
  .then(() => console.log('연결을 닫았어요'))
  .catch((error) => console.log('끊겼어요:', error.name));
await transport.ready;

// 꼭 가야 하는 것은 스트림 하나를 열어 보내고 답을 받아요
const stream = await transport.createBidirectionalStream();
const writer = stream.writable.getWriter();
await writer.write(new TextEncoder().encode('제주 날씨 알려 줘요'));
await writer.close();
console.log(await new Response(stream.readable).text());

// 늦으면 쓸모없는 것은 데이터그램으로 받아요. 몇 개는 빠질 수 있어요
const reader = transport.datagrams.readable.getReader();
for (let i = 0; i < 5; i++) {
  const { value, done } = await reader.read();
  if (done) break;
  console.log('지금 바람:', new TextDecoder().decode(value));
}
transport.close();`,
    see: ['websocket', 'event-source', 'webrtc', 'readable-stream', 'text-encoder', 'fetch'],
    kw: '웹트랜스포트 HTTP/3 QUIC 실시간 통신 웹소켓 대신 데이터그램 UDP 게임 서버 저지연 스트리밍',
    since: 2026,
    mdn: 'Web/API/WebTransport',
  },
  {
    id: 'video-decoder', name: 'VideoDecoder · VideoFrame', ko: '영상을 한 장씩 풀기', cat: 'web', lv: 3, kind: 'class', module: true, async: true, tok: ['VideoDecoder', 'VideoFrame', 'VideoEncoder', 'EncodedVideoChunk'],
    easy: '압축된 영상 조각을 받아 그림 한 장씩으로 풀어 줘요. 거꾸로 그림을 압축할 수도 있어요. 브라우저에서 영상을 자르고 꾸미는 도구를 만들 때 써요.',
    pro: "VideoDecoder 는 configure 로 압축 방식을 정하고 decode 에 조각을 넣으면, 만들 때 준 output 함수로 VideoFrame 을 하나씩 돌려줘요. 프레임은 drawImage 로 바로 그려져요. mp4 나 webm 파일을 뜯어 조각을 꺼내는 일은 해 주지 않아서 다른 라이브러리가 있어야 해요. 받는 방식인지는 isConfigSupported() 로 물어요. 이 묶음의 이름은 WebCodecs 이고 https 나 localhost 에서만 돼요. 크롬 94, 사파리 16.4, 컴퓨터의 파이어폭스 130 부터 돼요.",
    tips: ['다 쓴 프레임은 바로 close() 해요. 쌓아 두면 메모리가 차고 다음 장이 나오지 않을 수 있어요.', '첫 조각은 키 프레임이어야 해요. 아니면 DataError 가 나요.', 'canvas 로 VideoFrame 을 만들 때는 timestamp 를 꼭 줘요. 단위는 밀리초가 아니라 마이크로초예요.'],
    sig: 'new VideoDecoder({ output, error })', params: [['output(frame)', '한 장이 풀릴 때마다 불려요'], ['error(e)', '풀다가 잘못되면 불려요']], ret: 'VideoDecoder 객체. configure() 를 한 다음에 써요',
    html: `<canvas id="film" width="560" height="100"
  role="img" aria-label="달이 떠오르는 영상을 다섯 장으로 푼 모습"></canvas>`,
    css: `#film {
  width: 280px;
}`,
    code: `const film = document.querySelector('#film').getContext('2d');
const scene = new OffscreenCanvas(112, 96).getContext('2d');
scene.fillStyle = '#ffd65a';
let count = 0;

async function play() {
  const decoder = new VideoDecoder({ error: console.log, output(frame) {
    film.drawImage(frame, count++ * 112, 0, 108, 96);
    frame.close();
  } });
  const encoder = new VideoEncoder({ error: console.log, output(chunk, meta) {
    if (meta.decoderConfig) decoder.configure(meta.decoderConfig);
    decoder.decode(chunk);
  } });
  encoder.configure({ codec: 'vp8', width: 112, height: 96 });
  for (let i = 0; i < 5; i++) {
    scene.clearRect(0, 0, 112, 96);
    scene.fillRect(10 + i * 16, 60 - i * 12, 26, 26);
    const frame = new VideoFrame(scene.canvas, { timestamp: i * 100_000 });
    encoder.encode(frame);
    frame.close();
  }
  await encoder.flush();
  await decoder.flush();
  console.log('푼 그림:', count);
}
if ('VideoDecoder' in window) await play();
else console.log('이 브라우저는 아직 VideoDecoder 를 지원하지 않아요.');`,
    see: ['offscreen-canvas', 'canvas-draw-image', 'media-recorder', 'media-source', 'image-bitmap', 'html:video'],
    kw: '웹코덱 WebCodecs 영상 편집 프레임 추출 동영상 인코딩 디코딩 비디오 압축 풀기 키 프레임 한 장씩',
    since: 2024,
    mdn: 'Web/API/VideoDecoder',
  },
  {
    id: 'edit-context', name: 'EditContext', ko: '직접 만드는 글 입력 칸', cat: 'web', lv: 3, kind: 'class', tok: ['EditContext', 'editContext', 'textupdate', 'updateText'],
    easy: 'input 이 아닌 요소가 자판과 한글 입력기의 글을 받게 해요. 캔버스에 글을 그리는 문서 편집기처럼, 글 보여 주는 일을 다 직접 할 때 써요.',
    pro: '객체를 만들어 el.editContext 에 넣으면 그 요소에 초점이 갈 수 있고 글이 들어와요. contenteditable 과 달리 브라우저가 화면을 바꾸지 않아요. textupdate 이벤트의 updateRangeStart 부터 updateRangeEnd 까지가 text 로 바뀌었다고 알려 주니, 그것을 보고 직접 그려요. 글자를 치고 지우는 것은 text 에 저절로 반영되지만, 화살표로 커서를 옮기거나 Enter 로 줄을 바꾸는 일은 스스로 해야 해요. 크롬 계열에만 있고 사파리와 파이어폭스에는 없어요.',
    tips: ['보통 입력 칸은 input 과 textarea 로 만들어요. 이것을 쓰면 고르기, 붙여넣기, 되돌리기까지 다 직접 만들어야 해요.', '한글을 조합하는 동안 밑줄은 textformatupdate 이벤트가 알려 줘요.', 'updateCharacterBounds() 로 글자 자리를 알려 줘야 입력기의 후보 창이 글자 옆에 떠요.'],
    sig: 'new EditContext({ text, selectionStart, selectionEnd })', params: [['text', '처음에 들어 있을 글'], ['selectionStart, selectionEnd', '커서나 고른 부분의 자리. 안 주면 0']], ret: 'EditContext 객체. el.editContext 에 넣어요',
    html: `<div id="memo" role="textbox" aria-label="여행 메모"></div>
<p id="out">상자를 누르고 글을 적어 보세요.</p>`,
    css: `#memo {
  min-height: 40px;
  padding: 8px 12px;
  font-size: 20px;
  border: 2px solid #9aa5e8;
  border-radius: 8px;
}
#memo:focus { outline: 3px solid #3451c6; }
#memo::after { content: '|'; }`,
    code: `const memo = document.querySelector('#memo');
const out = document.querySelector('#out');

if ('EditContext' in window) {
  const text = '제주 ';
  const end = text.length;
  const context = new EditContext({
    text, selectionStart: end, selectionEnd: end,
  });
  memo.editContext = context;
  memo.textContent = context.text;

  context.addEventListener('textupdate', (event) => {
    // 브라우저는 값만 알려 줘요. 화면에 보이는 일은 우리가 해요
    memo.textContent = context.text;
    const { updateRangeStart: from, updateRangeEnd: to } = event;
    out.textContent = \`\${from}~\${to} 자리가 '\${event.text}' 로 바뀌었어요\`;
  });
  console.log('담긴 글:', context.text, '커서:', context.selectionStart);
} else {
  out.textContent = '이 브라우저는 아직 EditContext 를 지원하지 않아요.';
}`,
    see: ['event-input', 'event-beforeinput', 'event-composition', 'input-selection', 'html:attr-contenteditable', 'canvas-text'],
    kw: '에디터 만들기 글 편집기 한글 입력기 IME 조합 캔버스 글 입력 커스텀 입력창 contenteditable 대신',
    mdn: 'Web/API/EditContext',
  },
  {
    id: 'language-model', name: 'LanguageModel', ko: '기기 안의 언어 모델', cat: 'web', lv: 3, kind: 'class', norun: true, async: true, tok: ['LanguageModel', 'promptStreaming', 'responseConstraint'],
    easy: '브라우저가 내려받아 둔 작은 언어 모델에 글로 부탁하고 답을 받아요. 글이 서버로 가지 않고 기기 안에서 처리돼요.',
    pro: "availability() 로 물은 다음 create() 로 대화를 하나 열고 prompt() 로 부탁해요. 같은 대화는 앞의 말을 기억하고, 담을 수 있는 양은 contextWindow, 쓴 양은 contextUsage 예요. responseConstraint 에 JSON 스키마를 주면 답이 그 꼴로 와요. 컴퓨터의 크롬 148(2026년 5월)부터 되고 사파리와 파이어폭스에는 없어요. 크롬 159 는 영어, 독일어, 스페인어, 프랑스어, 일본어만 받는다고 알려 줘요. 한국어를 적으면 unavailable 이에요. 저장 공간이 모자란 기기에서도 안 돼요.",
    tips: ['모델을 처음 받을 때는 누른 동작 안에서 create() 를 불러요. 크기가 커서 오래 걸리니 monitor 로 진행률을 보여 줘요.', '그럴듯하게 틀린 답을 해요. 답을 innerHTML 로 넣지 말고, 중요한 일은 사람이 확인하게 해요.', 'availability() 에도 create() 와 같은 설정을 줘요. 말이 다르면 답도 달라져요.'],
    sig: 'LanguageModel.create(options) · session.prompt(input, options)', params: [['options', '{ initialPrompts, expectedInputs, expectedOutputs, monitor, signal }. prompt 에는 { responseConstraint, signal }'], ['input', '부탁할 글이나 { role, content } 의 배열']], ret: 'create 는 대화를, prompt 는 답 글을 주는 프로미스',
    code: `// 이 실행 창은 허락받지 않은 iframe 이라 막혀요. 직접 만든 페이지에서 돌려요
const text = [{ type: 'text', languages: ['en'] }];
const options = { expectedInputs: text, expectedOutputs: text };
const schema = {
  type: 'object',
  properties: { umbrella: { type: 'boolean' }, reason: { type: 'string' } },
  required: ['umbrella', 'reason'],
};

document.querySelector('#ask').addEventListener('click', async () => {
  if (!('LanguageModel' in window)) {
    console.log('이 브라우저에는 언어 모델이 없어요.');
    return;
  }
  const state = await LanguageModel.availability(options);
  console.log('쓸 수 있나요?', state);
  if (state === 'unavailable') return;

  const session = await LanguageModel.create(options);
  const question = 'Jeju, rain 70%, 18°C. Do I need an umbrella?';
  const answer = await session.prompt(question, { responseConstraint: schema });
  const { umbrella, reason } = JSON.parse(answer);
  console.log(umbrella ? '우산을 챙겨요' : '우산은 두고 가요', reason);
  session.destroy();
});`,
    see: ['summarizer', 'translator', 'json-parse', 'await', 'abort-controller', 'idea-api-key'],
    kw: '인공지능 AI 프롬프트 내장 AI 온디바이스 LLM 챗봇 만들기 Prompt API 제미나이 나노 브라우저 AI',
    mdn: 'Web/API/LanguageModel',
  },
  {
    id: 'summarizer', name: 'Summarizer', ko: '브라우저가 하는 요약', cat: 'web', lv: 3, kind: 'class', norun: true, async: true, tok: ['Summarizer', 'summarize', 'summarizeStreaming'],
    easy: '긴 글을 짧게 줄여 줘요. 요점만 뽑을지, 한두 문장으로 줄일지, 제목을 지을지 고를 수 있어요. 글이 서버로 가지 않아요.',
    pro: "type 은 요점(key-points), 짧은 요약(tldr), 궁금하게 하는 글(teaser), 제목(headline) 가운데 고르고, 안 적으면 key-points 예요. length 는 short, medium, long 이고 format 은 markdown 이나 plain-text 예요. sharedContext 에 어떤 글인지 적어 주면 더 알맞게 줄여요. availability() 에 같은 설정을 주어 먼저 묻고, 틀린 type 을 적으면 TypeError 가 나요. 크롬과 엣지 138 부터 컴퓨터에서만 되고, 사파리와 파이어폭스에는 없어요.",
    tips: ['모든 말을 다루지는 않아요. outputLanguage 를 적어 availability() 에 묻고, unavailable 이면 단추를 감춰요.', 'innerText 를 넣어요. innerHTML 을 넣으면 태그까지 글로 읽어 요약이 흐려져요.', '한 번에 넣을 수 있는 양이 있어요. measureInputUsage() 의 답이 inputQuota 를 넘으면 나눠서 줄여요.'],
    sig: 'Summarizer.create(options) · summarizer.summarize(text, options)', params: [['options', '{ type, length, format, sharedContext, outputLanguage, monitor }'], ['text', '줄일 글']], ret: 'create 는 Summarizer 를, summarize 는 줄인 글을 주는 프로미스',
    code: `// 이 실행 창은 허락받지 않은 iframe 이라 막혀요. 직접 만든 페이지에서 돌려요
const options = {
  type: 'tldr',
  length: 'short',
  format: 'plain-text',
  expectedInputLanguages: ['en'],
  outputLanguage: 'en',
};
const button = document.querySelector('#short');
const article = document.querySelector('article');

button.addEventListener('click', async () => {
  const state = await globalThis.Summarizer?.availability(options);
  if (!state || state === 'unavailable') {
    console.log('이 브라우저에서는 요약할 수 없어요.');
    return;
  }
  const summarizer = await Summarizer.create({ ...options, monitor(watcher) {
    watcher.addEventListener('downloadprogress', ({ loaded }) => {
      button.textContent = \`\${Math.round(loaded * 100)}% 받았어요\`;
    });
  } });
  console.log(await summarizer.summarize(article.innerText));
  summarizer.destroy();
});`,
    see: ['language-model', 'translator', 'inner-text', 'await', 'html:article', 'html:details'],
    kw: '글 요약 자동 요약 세 줄 요약 긴 글 줄이기 제목 짓기 인공지능 AI Summarizer API 내장 AI',
    mdn: 'Web/API/Summarizer',
  },
] satisfies JsEntry[]

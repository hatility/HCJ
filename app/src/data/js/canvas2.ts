// 캔버스 둘째 묶음: 오려 그리기, 점선, 무늬, 둥근 네모, 글자 자리, 눌린 자리 찾기, 또렷하게 그리기, 필터, 글자로 바꾸기
// 예시의 판은 보이는 크기의 두 배(560 → 280px)로 잡고 ctx.scale(2, 2) 를 해서 고해상도 화면에서도 또렷해요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'canvas-clip', name: 'ctx.clip()', ko: '모양대로 오려 그리기', cat: 'web', lv: 3, kind: 'method', module: true, tok: ['clip'],
    easy: '지금 그리던 모양을 가위처럼 써요. clip 을 부른 뒤에 그리는 것은 그 모양 안쪽만 보여요. 네모난 사진을 동그랗게 보여 줄 때 좋아요.',
    pro: '지금 경로의 안쪽을 앞으로 그릴 자리로 정해요. 이미 그린 것은 잘리지 않아요. 또 부르면 새 모양으로 바뀌는 것이 아니라 앞 자리와 겹치는 곳만 남아서, 부를수록 좁아져요. 따로 넓히는 메서드는 없어요. 먼저 save() 를 부르고 다 그린 뒤 restore() 로 되돌려요. 경로 자체는 save() 가 담아 두지 않아서, 되돌린 뒤에도 남아 있어요. 가운데가 뚫린 모양은 clip(\'evenodd\') 로 오려요.',
    tips: ['clip 앞에 beginPath() 를 빠뜨리면 앞서 그린 모양까지 합쳐서 오려요.', 'restore() 를 잊으면 그 뒤에 그린 것이 모두 잘려서 안 보여요. 아무것도 안 나오면 여기부터 봐요.', '테두리는 되돌린 다음에 그려요. 오린 채로 그으면 선의 바깥쪽 반이 잘려요.'],
    sig: 'ctx.clip(path, fillRule)', params: [['path', '오릴 모양을 담은 Path2D. 안 주면 지금 경로를 써요'], ['fillRule', "'nonzero'(기본)나 'evenodd'. 겹친 곳을 안쪽으로 볼지 정해요"]], ret: '없음. 뒤에 그리는 것부터 잘려요',
    html: `<canvas id="photo" width="560" height="300"
  role="img" aria-label="네모난 산 사진과 동그랗게 오린 산 사진"></canvas>`,
    css: `#photo {
  width: 280px;
  background: #dbe1ff;
  border-radius: 8px;
}`,
    code: `const ctx = document.querySelector('#photo').getContext('2d');
ctx.scale(2, 2);

const photo = new Image();
photo.src = 'mountain.svg';
await photo.decode();
ctx.drawImage(photo, 10, 37, 122, 76);

ctx.save();
ctx.beginPath();
ctx.arc(208, 75, 58, 0, Math.PI * 2);
ctx.clip();
ctx.drawImage(photo, 114, 16, 188, 118);
ctx.restore();

// 자리는 되돌렸지만 경로는 남아 있어서, 테두리를 바로 그을 수 있어요
ctx.lineWidth = 5;
ctx.strokeStyle = '#3451c6';
ctx.stroke();
console.log('경로가 남아 있나요?', ctx.isPointInPath(416, 150));`,
    see: ['canvas-save', 'canvas-draw-image', 'canvas-composite', 'path2d', 'css:clip-path', 'html:svg-clippath'],
    kw: '캔버스 클립 클리핑 마스크 자르기 오리기 동그란 사진 프로필 사진 원형 이미지 그릴 영역 제한',
    mdn: 'Web/API/CanvasRenderingContext2D/clip',
  },
  {
    id: 'canvas-dash', name: 'setLineDash() · lineDashOffset', ko: '점선 긋기', cat: 'web', lv: 3, kind: 'method', tok: ['setLineDash', 'getLineDash', 'lineDashOffset'],
    easy: '캔버스의 선을 점선으로 바꿔요. 그을 길이와 띄울 길이를 배열로 줘요. [12, 6] 이면 12 를 긋고 6 을 띄우는 일을 되풀이해요.',
    pro: '배열은 긋기와 띄우기를 번갈아 적은 것이에요. 수가 홀수 개면 한 번 더 이어 붙여서, [20] 은 [20, 20] 이 돼요. 음수나 숫자가 아닌 값이 섞이면 오류 없이 무시되고 앞의 점선이 남아요. lineDashOffset 은 무늬를 시작할 자리예요. 값을 키우면 무늬가 선이 시작한 쪽으로 당겨져요. 점선은 경로를 따라 이어져서 꺾인 곳에서 새로 시작하지 않고, moveTo 로 떨어뜨린 선마다 처음부터 시작해요.',
    tips: ['실선으로 되돌리려면 setLineDash([]) 처럼 빈 배열을 줘요. null 을 주면 TypeError 가 나요.', "동그란 점은 긋는 길이를 0 으로 하고 lineCap 에 'round' 를 줘요. 띄우는 길이는 선 굵기보다 커야 점이 떨어져요.", 'lineDashOffset 을 조금씩 바꾸며 다시 그리면 점선이 흘러가요. 지도에서 가는 길을 보여 줄 때 써요.'],
    sig: 'ctx.setLineDash(segments)', params: [['segments', '긋는 길이와 띄우는 길이를 번갈아 담은 배열. 빈 배열이면 실선']], ret: '없음. 지금 무늬는 getLineDash() 로 읽어요',
    html: `<canvas id="route" width="560" height="320"
  role="img" aria-label="무늬가 다른 점선 다섯 줄"></canvas>`,
    css: `#route {
  width: 280px;
}`,
    code: `const ctx = document.querySelector('#route').getContext('2d');
ctx.scale(2, 2);
ctx.lineWidth = 5;
ctx.strokeStyle = '#3451c6';
ctx.font = '13px sans-serif';

const lines = [
  { name: '[12, 6]', dash: [12, 6] },
  { name: '[0, 10] 둥글게', dash: [0, 10], cap: 'round' },
  { name: '[16, 5, 3, 5]', dash: [16, 5, 3, 5] },
  { name: '[20]', dash: [20] },
  { name: '[20] 10 밀기', dash: [20], offset: 10 },
];

lines.forEach(({ name, dash, cap = 'butt', offset = 0 }, i) => {
  const y = 20 + i * 30;
  ctx.fillText(name, 4, y + 4);
  ctx.setLineDash(dash);
  ctx.lineCap = cap;
  ctx.lineDashOffset = offset;
  ctx.beginPath();
  ctx.moveTo(110, y);
  ctx.lineTo(274, y);
  ctx.stroke();
  console.log(name, ctx.getLineDash());
});`,
    see: ['canvas-line-style', 'canvas-path', 'canvas-style', 'canvas-loop', 'html:svg-pathlength', 'css:border-style'],
    kw: '캔버스 점선 파선 끊어진 선 대시 dash 흐르는 점선 행진하는 개미 경로 표시 실선으로 되돌리기',
    mdn: 'Web/API/CanvasRenderingContext2D/setLineDash',
  },
  {
    id: 'canvas-pattern', name: 'ctx.createPattern()', ko: '무늬로 칠하기', cat: 'web', lv: 3, kind: 'method', tok: ['createPattern', 'CanvasPattern'],
    easy: '작은 그림 하나를 타일처럼 이어 붙여 칠해요. 물방울 하나만 그려 두면 우산도 벽지도 물방울무늬로 채울 수 있어요.',
    pro: "그림과 되풀이하는 방향으로 CanvasPattern 을 만들고, fillStyle 이나 strokeStyle 에 넣어 써요. 방향은 'repeat', 'repeat-x', 'repeat-y', 'no-repeat' 이고, 틀린 말을 적으면 SyntaxError 가 나요. 타일은 칠하는 도형이 아니라 판의 왼쪽 위(0, 0)부터 깔려요. 도형에 맞추려면 translate 로 판을 옮기거나 pattern.setTransform(행렬) 로 무늬만 움직여요. 그림으로는 img, 다른 canvas, video, ImageBitmap 을 넣어요.",
    tips: ['img 를 아직 다 받지 못했으면 오류 없이 null 이 나와요. 그대로 fillStyle 에 넣으면 앞의 색이 남아요.', '만들 때의 그림을 찍어 두는 것이라, 타일로 쓴 canvas 를 나중에 고쳐도 무늬는 그대로예요.', "파이어폭스에서는 'repeat-x' 와 'repeat-y' 가 fill() 에는 듣지 않고 fillRect() 에만 들어요."],
    sig: 'ctx.createPattern(image, repetition)', params: [['image', '타일로 쓸 그림. img, canvas, video, ImageBitmap'], ['repetition', "되풀이하는 방향. 빈 문자열이나 null 은 'repeat' 와 같아요"]], ret: 'CanvasPattern. 그림을 아직 못 받았으면 null',
    html: `<canvas id="wall" width="560" height="260"
  role="img" aria-label="물방울을 사방, 가로, 한 번만 깐 네모 셋"></canvas>`,
    css: `#wall {
  width: 280px;
}`,
    code: `const ctx = document.querySelector('#wall').getContext('2d');

// 보이지 않는 작은 판에 물방울 하나를 그려 타일로 써요
const tile = document.createElement('canvas');
tile.width = 44;
tile.height = 44;
const pen = tile.getContext('2d');
pen.fillStyle = '#3451c6';
pen.arc(22, 26, 10, 0, Math.PI);
pen.lineTo(22, 6);
pen.fill();

ctx.font = '24px sans-serif';
['repeat', 'repeat-x', 'no-repeat'].forEach((repetition, i) => {
  ctx.save();
  ctx.translate(i * 190, 0);
  ctx.fillStyle = '#dbe1ff';
  ctx.fillRect(0, 0, 176, 200);
  ctx.fillStyle = ctx.createPattern(tile, repetition);
  ctx.fillRect(0, 0, 176, 200);
  ctx.fillStyle = '#1b1d22';
  ctx.fillText(repetition, 0, 236);
  ctx.restore();
});
console.log(ctx.createPattern(new Image(), 'repeat'));`,
    see: ['canvas-style', 'canvas-gradient', 'canvas-draw-image', 'canvas-transform', 'css:background-repeat', 'html:svg-pattern', 'dom-matrix'],
    kw: '캔버스 패턴 무늬 채우기 타일 반복 배경 물방울무늬 벽지 바둑판 텍스처 이미지로 채우기',
    mdn: 'Web/API/CanvasRenderingContext2D/createPattern',
  },
  {
    id: 'canvas-round-rect', name: 'ctx.roundRect()', ko: '모서리 둥근 네모', cat: 'web', lv: 3, kind: 'method', tok: ['roundRect'],
    easy: '모서리가 둥근 네모를 캔버스에 그려요. CSS 의 border-radius 처럼 모서리마다 다르게 둥글릴 수도 있어요. 말풍선이나 이름표에 알맞아요.',
    pro: '경로에 네모를 더할 뿐이라 fill() 이나 stroke() 를 불러야 보여요. 둥근 정도는 숫자 하나나 넷까지 든 배열로 줘요. 넷이면 왼쪽 위부터 시계 방향이고, 둘이면 앞이 왼쪽 위와 오른쪽 아래, 뒤가 나머지 둘이에요. { x: 40, y: 12 } 처럼 가로와 세로를 다르게 줄 수도 있어요. 반지름이 변보다 크면 오류 없이 네모에 맞게 함께 줄어요. 음수를 주거나 배열에 넷보다 많이 넣으면 RangeError 가 나요.',
    tips: ['fillRect 처럼 바로 칠해지지 않아요. beginPath(), roundRect(), fill() 셋이 한 벌이에요.', '알약 모양은 반지름을 높이의 반이 넘게 넉넉히 주면 돼요. 높이를 미리 셈하지 않아도 돼요.', '2023년 4월보다 앞선 브라우저까지 챙기려면 arcTo() 로 네 모서리를 직접 그려요.'],
    sig: 'ctx.roundRect(x, y, width, height, radii)', params: [['x, y', '왼쪽 위 점'], ['width, height', '너비와 높이'], ['radii', '모서리 반지름. 숫자 하나, 또는 하나에서 넷까지 담은 배열. 안 주면 0']], ret: '없음. fill() 이나 stroke() 를 불러야 보여요',
    html: `<canvas id="tags" width="560" height="300"
  role="img" aria-label="모서리를 다르게 둥글린 네모 넷"></canvas>`,
    css: `#tags {
  width: 280px;
}`,
    code: `const ctx = document.querySelector('#tags').getContext('2d');
ctx.scale(2, 2);
ctx.font = '14px sans-serif';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';

const tags = [
  ['12', 12],
  ['999', 999],
  ['[30, 0]', [30, 0]],
  ['[0, 24, 24, 24]', [0, 24, 24, 24]],
];
tags.forEach(([name, radii], i) => {
  const x = (i % 2) * 144;
  const y = Math.floor(i / 2) * 78;
  ctx.beginPath();
  ctx.roundRect(x, y, 134, 66, radii);
  ctx.fillStyle = '#dbe1ff';
  ctx.fill();
  ctx.fillStyle = '#1b1d22';
  ctx.fillText(name, x + 67, y + 33);
  // 판이 두 배라서 점의 자리도 두 배로 물어요
  const corner = ctx.isPointInPath(x * 2 + 4, y * 2 + 4);
  console.log(name, corner ? '왼쪽 위가 각져요' : '왼쪽 위가 둥글어요');
});`,
    see: ['canvas-rect', 'canvas-path', 'canvas-arc', 'canvas-measure-text', 'css:border-radius', 'html:svg-rx-ry'],
    kw: '캔버스 둥근 사각형 모서리 둥글게 라운드 사각형 알약 모양 말풍선 배지 이름표 border-radius',
    since: 2023,
    mdn: 'Web/API/CanvasRenderingContext2D/roundRect',
  },
  {
    id: 'canvas-text-align', name: 'textAlign · textBaseline', ko: '글자를 점에 맞추기', cat: 'web', lv: 3, kind: 'prop', tok: ['textAlign', 'textBaseline'],
    easy: '글자를 쓸 때 준 점이 글자의 어디에 닿을지 정해요. textAlign 은 왼쪽, 가운데, 오른쪽을, textBaseline 은 위, 가운데, 아래를 골라요.',
    pro: "textAlign 의 처음 값은 'start' 라서 왼쪽에서 오른쪽으로 쓰는 글이면 점에서 글이 시작해요. 'center' 는 점의 양쪽으로 반씩 나뉘어요. CSS 처럼 상자 안에서 정렬하는 것이 아니라 점 하나를 기준으로 해요. textBaseline 의 처음 값은 'alphabetic' 이고, 영문 소문자 a 가 올라서는 줄이에요. 'middle' 은 글꼴 상자의 가운데라서 한글은 눈으로 본 가운데와 조금 다를 수 있어요. 모르는 이름을 넣으면 무시되고 앞의 값이 남아요.",
    tips: ["판 가운데에 쓰려면 textAlign 은 'center', textBaseline 은 'middle' 로 두고 너비와 높이의 반을 점으로 줘요.", "'top' 으로 두면 y 가 글자의 위가 돼요. fillText 에 y 를 0 으로 줬는데 글자가 안 보일 때 이것을 써요.", '두 값은 다시 바꿀 때까지 이어져요. 잠깐만 바꿀 때는 save() 와 restore() 로 감싸요.'],
    html: `<canvas id="align" width="560" height="280"
  role="img" aria-label="같은 점에 글자를 다르게 맞춘 모습"></canvas>`,
    css: `#align {
  width: 280px;
}`,
    code: `const ctx = document.querySelector('#align').getContext('2d');
ctx.scale(2, 2);
console.log('처음 값:', ctx.textAlign, ctx.textBaseline);

// 기준이 되는 세로줄과 가로줄
ctx.fillStyle = '#b3400a';
ctx.fillRect(66, 0, 1, 90);
ctx.fillRect(0, 115, 280, 1);

ctx.fillStyle = '#1b1d22';
ctx.font = '17px sans-serif';
['left', 'center', 'right'].forEach((align, i) => {
  ctx.textAlign = align;
  ctx.fillText(align, 66, 22 + i * 28);
});

ctx.textAlign = 'left';
['top', 'middle', 'alphabetic', 'bottom'].forEach((line, i) => {
  ctx.textBaseline = line;
  ctx.fillText(line, [0, 46, 118, 218][i], 115);
});`,
    see: ['canvas-text', 'canvas-measure-text', 'canvas-round-rect', 'css:text-align', 'css:vertical-align', 'html:svg-dominant-baseline'],
    kw: '캔버스 글자 가운데 정렬 오른쪽 정렬 세로 가운데 텍스트 정렬 기준선 베이스라인 글자가 안 보여요',
    mdn: 'Web/API/CanvasRenderingContext2D/textAlign',
  },
  {
    id: 'canvas-measure-text', name: 'ctx.measureText()', ko: '글자 크기 미리 재기', cat: 'web', lv: 3, kind: 'method', tok: ['measureText', 'TextMetrics', 'actualBoundingBoxAscent', 'fontBoundingBoxAscent'],
    easy: '글자를 그리기 전에 얼마나 넓고 높은지 재 줘요. 글자에 꼭 맞는 상자를 두르거나, 넘치면 줄을 바꿀 때 써요.',
    pro: '돌려주는 TextMetrics 에는 너비 말고 높이를 셈할 값도 있어요. actualBoundingBoxAscent 와 Descent 는 점의 높이에서 실제로 칠해지는 맨 위와 맨 아래까지의 거리라서 글자마다 달라요. fontBoundingBoxAscent 와 Descent 는 글꼴이 정한 값이라 어떤 글을 재도 같아요. 줄 간격을 고르게 하려면 뒤의 것을 써요. width 는 다음 글자가 놓일 자리까지의 거리라, 기울인 글자는 이보다 조금 넘칠 수 있어요. 지금의 font, textAlign, textBaseline 으로 재요.',
    tips: ['font 를 바꾸면 다시 재요. 재고 나서 font 를 바꾸면 상자와 글자가 어긋나요.', '높이를 바로 주는 칸은 없어요. 위쪽 값과 아래쪽 값을 더해요.', '웹 글꼴을 다 받기 전에 재면 다른 글꼴의 너비가 나와요. document.fonts.load() 를 기다린 뒤에 재요.'],
    sig: 'ctx.measureText(text)', params: [['text', '잴 글. 그리지는 않아요']], ret: 'TextMetrics. width 와 위아래 거리가 들어 있어요',
    html: `<canvas id="sizes" width="560" height="240"
  role="img" aria-label="글자에 꼭 맞는 상자와 글꼴이 정한 상자"></canvas>`,
    css: `#sizes {
  width: 280px;
}`,
    code: `const ctx = document.querySelector('#sizes').getContext('2d');
ctx.scale(2, 2);
ctx.font = 'bold 42px sans-serif';

let x = 6;
for (const word of ['비', 'sun', 'foggy']) {
  const size = ctx.measureText(word);
  const up = size.actualBoundingBoxAscent;
  const down = size.actualBoundingBoxDescent;
  // 노란 상자는 칠해지는 만큼, 파란 테두리는 글꼴이 정한 만큼
  ctx.fillStyle = '#ffd65a';
  ctx.fillRect(x, 70 - up, size.width, up + down);
  ctx.strokeStyle = '#3451c6';
  const top = size.fontBoundingBoxAscent;
  ctx.strokeRect(x, 70 - top, size.width, top + size.fontBoundingBoxDescent);

  ctx.fillStyle = '#1b1d22';
  ctx.fillText(word, x, 70);
  console.log(word, Math.round(size.width), Math.round(up + down));
  x += size.width + 12;
}`,
    see: ['canvas-text', 'canvas-text-align', 'canvas-round-rect', 'font-loading', 'get-bounding-client-rect', 'css:line-height'],
    kw: '캔버스 글자 너비 재기 글자 높이 텍스트 크기 측정 줄바꿈 말줄임 TextMetrics 글자에 맞는 상자',
    mdn: 'Web/API/CanvasRenderingContext2D/measureText',
  },
  {
    id: 'canvas-hit-test', name: 'isPointInPath() · isPointInStroke()', ko: '점이 모양 안인지 묻기', cat: 'web', lv: 3, kind: 'method', tok: ['isPointInPath', 'isPointInStroke'],
    easy: '어떤 점이 그려 둔 모양의 안쪽인지, 선 위인지 참과 거짓으로 알려 줘요. 캔버스 지도에서 어느 섬을 눌렀는지 알아낼 때 써요.',
    pro: '캔버스 안의 모양은 요소가 아니라서 click 을 따로 받지 못해요. 그래서 누른 점을 모양마다 물어봐요. isPointInStroke 는 지금의 lineWidth 와 점선까지 따져서, 칠한 선 위인지 알려 줘요. 묻는 점은 scale 이나 translate 를 따르지 않는 판의 픽셀 자리예요. CSS 로 크기를 바꾼 판이면 offsetX 에 canvas.width / canvas.clientWidth 를 곱해요. 경로를 채운 색과는 상관없어서, 그리지 않고 물어도 돼요.',
    tips: ['모양이 여럿이면 Path2D 로 하나씩 담아 두고 위에 그린 것부터 물어요. 처음 참인 것이 눈에 보이는 것이에요.', '얇은 선은 누르기 어려워요. 물을 때만 lineWidth 를 크게 하면 넉넉하게 잡혀요.', '가운데가 뚫린 모양은 fill 과 같은 규칙으로 물어요. 뚫린 곳까지 참이면 evenodd 를 빠뜨린 거예요.'],
    sig: 'ctx.isPointInPath(path, x, y, fillRule)', params: [['path', '물어볼 Path2D. 안 주면 지금 경로에 물어요'], ['x, y', '판의 픽셀 자리. scale 을 따르지 않아요'], ['fillRule', "'nonzero'(기본)나 'evenodd'"]], ret: '안쪽이면 true, 아니면 false',
    html: `<canvas id="island" width="560" height="280"
  role="img" aria-label="가운데 호수가 있는 섬과 점들"></canvas>
<p id="out">섬이나 바다를 눌러 보세요.</p>`,
    css: `#island {
  width: 280px;
  background: #dbe1ff;
  border-radius: 8px;
}`,
    code: `const canvas = document.querySelector('#island');
const ctx = canvas.getContext('2d');
const island = new Path2D();
island.ellipse(280, 140, 210, 110, 0, 0, Math.PI * 2);
island.moveTo(350, 140);
island.arc(280, 140, 70, 0, Math.PI * 2);
ctx.fillStyle = '#ffffff';
ctx.fill(island, 'evenodd');

function dot(x, y, size) {
  const inside = ctx.isPointInPath(island, x, y, 'evenodd');
  ctx.fillStyle = inside ? '#b3400a' : '#8a94c8';
  ctx.beginPath();
  ctx.arc(x, y, size, 0, Math.PI * 2);
  ctx.fill();
  return inside;
}
let count = 0;
for (let x = 20; x < 560; x += 40) {
  for (let y = 20; y < 280; y += 40) count += dot(x, y, 7);
}
console.log('섬에 닿은 점:', count);

canvas.addEventListener('click', (event) => {
  const ratio = canvas.width / canvas.clientWidth;
  const inside = dot(event.offsetX * ratio, event.offsetY * ratio, 14);
  document.querySelector('#out').textContent = inside ? '섬이에요.' : '물이에요.';
});`,
    see: ['path2d', 'canvas-path', 'canvas-dash', 'event-click', 'element-from-point', 'canvas-hidpi'],
    kw: '캔버스 클릭 감지 누른 도형 찾기 충돌 검사 히트 테스트 hit test 지도 클릭 캔버스 안 요소 이벤트 마우스 좌표',
    mdn: 'Web/API/CanvasRenderingContext2D/isPointInPath',
  },
  {
    id: 'canvas-ellipse', name: 'ctx.ellipse()', ko: '타원 그리기', cat: 'web', lv: 3, kind: 'method', tok: ['ellipse'],
    easy: '가로와 세로 반지름이 다른 납작한 동그라미를 그려요. 기울일 수도 있고, 각을 주면 일부만 그릴 수도 있어요.',
    pro: 'arc 와 같은데 반지름이 가로와 세로 둘이고, 그 뒤에 기울이는 각이 하나 더 있어요. 각은 모두 라디안이에요. 기울이기는 타원의 가운데를 축으로 시계 방향으로 돌려요. 시작 각과 끝 각은 기울인 타원을 기준으로 재요. 경로에 더할 뿐이라 fill() 이나 stroke() 를 불러야 보여요. 반지름이 음수면 IndexSizeError 가 나요.',
    tips: ['넣는 값이 일곱이라 차례를 헷갈리기 쉬워요. 가운데 둘, 반지름 둘, 기울기, 시작 각, 끝 각이에요.', '원을 scale 로 눌러 그린 타원은 테두리 굵기도 함께 눌려요. ellipse 는 굵기가 고르게 나와요.', '각을 빠뜨리면 TypeError 가 나요. 한 바퀴를 다 그릴 때도 0 과 Math.PI * 2 를 적어요.'],
    sig: 'ctx.ellipse(x, y, radiusX, radiusY, rotation, startAngle, endAngle, counterclockwise)', params: [['x, y', '가운데 점'], ['radiusX, radiusY', '가로 반지름과 세로 반지름. 0 이상'], ['rotation', '기울이는 각(라디안)'], ['startAngle, endAngle', '시작 각과 끝 각(라디안)'], ['counterclockwise', 'true 면 시계 반대 방향. 기본은 false']], ret: '없음. fill() 이나 stroke() 를 불러야 보여요',
    html: `<canvas id="planet" width="560" height="300"
  role="img" aria-label="기울어진 고리를 두른 행성"></canvas>`,
    css: `#planet {
  width: 280px;
  background: #1b2350;
  border-radius: 8px;
}`,
    code: `const ctx = document.querySelector('#planet').getContext('2d');
ctx.scale(2, 2);
const tilt = -20 * (Math.PI / 180);

// 고리의 뒤쪽 반: 180도에서 360도까지
ctx.strokeStyle = '#9aa5e8';
ctx.lineWidth = 8;
ctx.beginPath();
ctx.ellipse(140, 75, 110, 26, tilt, Math.PI, Math.PI * 2);
ctx.stroke();

ctx.fillStyle = '#ffd65a';
ctx.beginPath();
ctx.ellipse(140, 75, 54, 48, tilt, 0, Math.PI * 2);
ctx.fill();

// 앞쪽 반은 행성을 그린 다음에 그려서 위로 지나가게 해요
ctx.beginPath();
ctx.ellipse(140, 75, 110, 26, tilt, 0, Math.PI);
ctx.stroke();
console.log('고리는', Math.round(tilt * (180 / Math.PI)), '도 기울었어요');`,
    see: ['canvas-arc', 'canvas-path', 'canvas-curve', 'canvas-transform', 'math-pi', 'html:svg-ellipse'],
    kw: '캔버스 타원 그리기 납작한 원 찌그러진 원 기울어진 타원 행성 고리 궤도 달걀 모양 그림자',
    mdn: 'Web/API/CanvasRenderingContext2D/ellipse',
  },
  {
    id: 'canvas-line-style', name: 'lineCap · lineJoin', ko: '선의 끝과 꺾인 곳', cat: 'web', lv: 3, kind: 'prop', tok: ['lineCap', 'lineJoin', 'miterLimit'],
    easy: '굵은 선의 끝과 꺾인 곳을 어떤 모양으로 그릴지 정해요. 둘 다 round 로 두면 붓으로 그은 것처럼 부드러워져요.',
    pro: "lineCap 의 처음 값 'butt' 는 끝점에서 딱 자르고, 'round' 와 'square' 는 끝점 밖으로 굵기의 반만큼 더 나가요. lineJoin 의 처음 값 'miter' 는 바깥 변을 뾰족하게 만날 때까지 늘이고, 'bevel' 은 모서리를 깎고, 'round' 는 둥글려요. 좁게 꺾인 miter 는 아주 길게 튀어나와요. 꺾인 점에서 뾰족한 끝까지가 굵기 반의 miterLimit 배(기본 10)를 넘으면 bevel 처럼 깎여요. 닫지 않은 경로의 시작과 끝은 꺾인 곳이 아니라 두 끝으로 그려져요.",
    tips: ['네모의 한 모서리만 비어 보이면 lineTo 로 처음 점에 돌아온 거예요. closePath() 로 닫아야 그 모서리도 이어져요.', "손으로 그리는 판에서는 둘 다 'round' 로 둬요. 짧은 선을 이어 붙인 티가 나지 않아요.", "'square' 와 'round' 는 선이 그만큼 길어져요. 길이를 맞춰야 하는 막대그래프에는 'butt' 를 써요."],
    html: `<canvas id="ends" width="560" height="310"
  role="img" aria-label="선 끝 모양 셋과 꺾인 모양 셋"></canvas>`,
    css: `#ends {
  width: 280px;
}`,
    code: `const ctx = document.querySelector('#ends').getContext('2d');
ctx.scale(2, 2);
ctx.font = '13px sans-serif';
console.log('처음 값:', ctx.lineCap, ctx.lineJoin, ctx.miterLimit);

function line(points, width, color) {
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.beginPath();
  for (const [x, y] of points) ctx.lineTo(x, y);
  ctx.stroke();
}
['butt', 'round', 'square'].forEach((cap, i) => {
  const x = 20 + i * 95;
  ctx.lineCap = cap;
  line([[x, 16], [x + 50, 16]], 20, '#9aa5e8');
  line([[x, 16], [x + 50, 16]], 1, '#1b1d22');
  ctx.fillText(cap, x, 46);
});
ctx.lineCap = 'butt';
['miter', 'round', 'bevel'].forEach((join, i) => {
  const x = 20 + i * 95;
  ctx.lineJoin = join;
  line([[x, 128], [x + 25, 86], [x + 50, 128]], 20, '#9aa5e8');
  line([[x, 128], [x + 25, 86], [x + 50, 128]], 1, '#1b1d22');
  ctx.fillText(join, x, 152);
});`,
    see: ['canvas-dash', 'canvas-path', 'canvas-style', 'make-paint', 'html:svg-miterlimit', 'html:svg-presentation-attr'],
    kw: '캔버스 선 끝 둥글게 모서리 둥글게 뾰족한 모서리 꺾은선 butt round square miter bevel 선 모양 그림판 부드러운 선',
    mdn: 'Web/API/CanvasRenderingContext2D/lineCap',
  },
  {
    id: 'canvas-alpha', name: 'ctx.globalAlpha', ko: '모두 비치게 그리기', cat: 'web', lv: 3, kind: 'prop', tok: ['globalAlpha'],
    easy: '앞으로 그리는 모든 것이 얼마나 비쳐 보일지 정해요. 1 이면 그대로이고 0 이면 안 보여요. 색뿐 아니라 사진과 글자에도 들어요.',
    pro: '0 에서 1 까지의 수이고, 벗어난 값은 오류 없이 무시되고 앞의 값이 남아요. 색이 이미 반투명하면 두 값을 곱한 만큼 비쳐요. CSS 의 opacity 와 달리 묶음이 아니라 그릴 때마다 따로 들어서, 도형 둘이 겹친 곳은 더 진해져요. 여러 도형을 한 덩어리로 흐리게 하려면 다른 canvas 에 불투명하게 다 그린 뒤, 그 판을 drawImage 로 한 번에 올려요. putImageData 에는 듣지 않아요.',
    tips: ['다 그린 뒤 1 로 돌려놓아요. 잊으면 그다음에 그리는 것까지 옅어져요.', '한 도형만 비치게 할 때는 fillStyle 에 rgb(52 81 198 / 40%) 같은 색을 주는 쪽이 간단해요.', '판을 지우지 않고 매번 옅은 네모로 덮으면, 움직이는 것 뒤에 꼬리가 남아요.'],
    html: `<canvas id="fog" width="560" height="260"
  role="img" aria-label="따로 겹친 구름과 한 덩어리로 올린 구름"></canvas>`,
    css: `#fog {
  width: 280px;
}`,
    code: `const ctx = document.querySelector('#fog').getContext('2d');

function cloud(target, color) {
  target.fillStyle = color;
  for (const [x, y, size] of [[70, 110, 48], [130, 80, 60], [185, 115, 45]]) {
    target.beginPath();
    target.arc(x, y, size, 0, Math.PI * 2);
    target.fill();
  }
}
ctx.globalAlpha = 0.5;
cloud(ctx, '#3451c6');

// 다른 판에 불투명하게 다 그린 다음, 한 번에 반투명하게 올려요
const layer = document.createElement('canvas');
layer.width = 250;
layer.height = 180;
cloud(layer.getContext('2d'), '#3451c6');
ctx.drawImage(layer, 290, 0);

ctx.globalAlpha = 2;
console.log('2 를 넣어도', ctx.globalAlpha);
ctx.globalAlpha = 1;
ctx.fillStyle = '#1b1d22';
ctx.font = '26px sans-serif';
ctx.fillText('하나씩 겹치기', 50, 225);
ctx.fillText('한 덩어리로', 350, 225);`,
    see: ['canvas-composite', 'canvas-style', 'canvas-draw-image', 'canvas-save', 'css:opacity', 'canvas-filter'],
    kw: '캔버스 투명도 반투명 비치게 불투명도 알파 흐리게 워터마크 겹친 곳 진해짐 잔상 꼬리 opacity',
    mdn: 'Web/API/CanvasRenderingContext2D/globalAlpha',
  },
  {
    id: 'canvas-hidpi', name: 'canvas.width × devicePixelRatio', ko: '흐린 캔버스 또렷하게', cat: 'web', lv: 3, kind: 'idea', tok: ['devicePixelRatio'],
    easy: '휴대폰이나 레티나 화면에서 캔버스의 글자가 뿌옇게 보일 때 고치는 법이에요. 판의 점 수를 화면의 촘촘함만큼 늘리고, 보이는 크기는 그대로 둬요.',
    pro: '캔버스에는 크기가 둘 있어요. width 와 height 속성은 그림을 담는 점의 수이고, CSS 의 너비와 높이는 화면에 보이는 크기예요. 비율이 2 인 화면에서 점이 모자라면 브라우저가 늘여 그려서 흐려져요. 그래서 보이는 크기에 devicePixelRatio 를 곱해 width 와 height 를 정하고, ctx.scale 로 같은 배율을 줘요. 그러면 그리는 코드의 숫자는 CSS 픽셀 그대로 써요. width 에 값을 넣으면 같은 값이라도 판이 비워지고 scale 도 풀려요.',
    tips: ['CSS 로 보이는 크기를 꼭 정해요. 빠뜨리면 캔버스가 두 배로 크게 보여요.', '비율이 1.25 같은 소수일 때도 있어요. Math.round() 로 점의 수를 정수로 맞춰요.', '아주 큰 판에 비율 3 을 곱하면 점이 아홉 배라 느려져요. Math.min(devicePixelRatio, 2) 로 막기도 해요.'],
    html: `<figure>
  <canvas id="plain" role="img" aria-label="흐린 제주 18도"></canvas>
  <canvas id="sharp" role="img" aria-label="또렷한 제주 18도"></canvas>
</figure>
<p>왼쪽은 그냥 그린 것, 오른쪽은 비율을 곱한 것이에요.</p>`,
    css: `/* 어느 화면에서나 차이가 보이게 두 배로 키워 봐요 */
figure {
  margin: 0;
  zoom: 2;
}
canvas {
  width: 66px;
  height: 50px;
  background: #dbe1ff;
}`,
    code: `function draw(canvas, ratio) {
  // 점의 수는 비율만큼 늘리고, 눈금도 같은 비율로 키워요
  canvas.width = Math.round(66 * ratio);
  canvas.height = Math.round(50 * ratio);
  const ctx = canvas.getContext('2d');
  ctx.scale(ratio, ratio);

  // 여기서부터는 비율을 몰라도 돼요. CSS 픽셀 그대로 적어요
  ctx.fillStyle = '#f0a500';
  ctx.arc(52, 13, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1b1d22';
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText('제주 18도', 3, 40);
  console.log(canvas.id, \`\${canvas.width} x \${canvas.height}\`);
}

draw(document.querySelector('#plain'), 1);
// 여기서는 두 배로 키워 보고 있어서 2 를 더 곱해요
draw(document.querySelector('#sharp'), devicePixelRatio * 2);`,
    see: ['device-pixel-ratio', 'canvas-2d', 'canvas-transform', 'canvas-text', 'resize-observer', 'html:canvas'],
    kw: '캔버스 흐림 흐릿해요 뿌옇게 글자 번짐 레티나 고해상도 선명하게 픽셀 비율 hidpi retina 차트 흐림',
    mdn: 'Web/API/Window/devicePixelRatio',
  },
  {
    id: 'canvas-filter', name: 'ctx.filter', ko: '캔버스에 필터 씌우기', cat: 'web', lv: 3, kind: 'prop', module: true, tok: ['filter'],
    easy: '앞으로 그리는 것에 흐리기, 흑백, 밝게 같은 효과를 줘요. CSS 의 filter 와 같은 글을 적으면 돼요. 사진 꾸미기를 만들 때 좋아요.',
    pro: "처음 값은 'none' 이에요. 'grayscale(1) blur(2px)' 처럼 띄어쓰면 차례대로 들어요. 틀린 글을 넣으면 무시되고 앞의 값이 남아요. CSS 의 filter 는 보이는 모습만 바꾸지만, 이것은 판의 점을 바꿔서 toBlob 으로 뽑은 파일에도 남아요. 크롬과 파이어폭스는 되고, 사파리는 27.3 까지도 개발자용 설정을 켜야만 돼요. 그래서 'filter' in ctx 로 먼저 물어요. 없으면 getImageData 로 점을 직접 고쳐요.",
    tips: ['이미 그린 것에는 들지 않아요. filter 를 정한 다음에 drawImage 를 불러요.', '없는 브라우저에서는 오류 없이 필터만 빠져요. 사진을 가리려고 흐리게 하는 일을 여기에만 맡기면 안 돼요.', '도형을 하나 그릴 때마다 필터를 새로 셈해요. 많이 그릴 때는 다른 판에 모아 그린 뒤 한 번만 씌워요.'],
    html: `<canvas id="looks" width="560" height="330"
  role="img" aria-label="원본, 흐리게, 흑백, 색 돌리기 필터를 준 날씨 그림"></canvas>
<p id="out"></p>`,
    css: `#looks {
  width: 280px;
}`,
    code: `const ctx = document.querySelector('#looks').getContext('2d');
if (!('filter' in ctx)) {
  document.querySelector('#out').textContent =
    '이 브라우저는 아직 ctx.filter 를 지원하지 않아서 넷이 똑같아요.';
}
const photo = new Image();
photo.src = 'mountain.svg';
await photo.decode();

const looks = ['none', 'blur(6px)', 'grayscale(1)', 'hue-rotate(180deg)'];
ctx.font = '24px sans-serif';
looks.forEach((look, i) => {
  const x = (i % 2) * 290 + 20;
  const y = Math.floor(i / 2) * 168;
  ctx.filter = look;
  ctx.drawImage(photo, x, y + 4, 200, 125);
  // 글자에는 필터가 들지 않게 꺼 둬요
  ctx.filter = 'none';
  ctx.fillText(look, x, y + 156);
});
ctx.filter = 'blur(많이)';
console.log('틀린 값을 넣은 뒤:', ctx.filter);`,
    see: ['css:filter', 'canvas-image-data', 'canvas-shadow', 'canvas-draw-image', 'canvas-composite', 'html:svg-filter'],
    kw: '캔버스 필터 흐리게 블러 흑백 사진 필터 밝기 세피아 사진 꾸미기 blur grayscale 모자이크 사파리 필터 안 됨',
    mdn: 'Web/API/CanvasRenderingContext2D/filter',
  },
  {
    id: 'canvas-conic', name: 'createConicGradient() · createRadialGradient()', ko: '둥글게 번지는 색', cat: 'web', lv: 3, kind: 'method', tok: ['createConicGradient', 'createRadialGradient'],
    easy: '색이 동그랗게 번지는 물감이에요. radial 은 가운데에서 밖으로 퍼지고, conic 은 시곗바늘처럼 둘레를 따라 돌며 바뀌어요.',
    pro: 'createRadialGradient 는 원 둘을 받아요. 첫 원의 둘레가 0, 둘째 원의 둘레가 1 이고 그 사이가 이어져요. 두 원의 가운데를 어긋나게 두면 빛이 비스듬히 든 공처럼 보여요. createConicGradient 는 시작 각과 가운데 점을 받고, 각이 0 이면 3시 방향에서 시작해 시계 방향으로 돌아요. CSS 의 conic-gradient 는 12시에서 시작하니 같게 하려면 -Math.PI / 2 를 줘요. 둘 다 addColorStop 으로 색을 놓고 fillStyle 에 넣어 써요.',
    tips: ['conic 은 끝 색과 첫 색이 다르면 시작한 자리에 뚜렷한 금이 생겨요. 이어지게 하려면 첫 색을 끝에 한 번 더 놓아요.', 'createConicGradient 는 각이 맨 앞이에요. 가운데 점부터 적으면 엉뚱한 곳에서 돌아요.', 'radial 의 반지름이 음수면 IndexSizeError 가 나요.'],
    sig: 'ctx.createConicGradient(startAngle, x, y) · ctx.createRadialGradient(x0, y0, r0, x1, y1, r1)', params: [['startAngle', '시작 각(라디안). 0 은 3시 방향'], ['x, y', 'conic 의 가운데 점'], ['x0, y0, r0', '안쪽 원. 보통 반지름을 0 으로 둬요'], ['x1, y1, r1', '바깥 원']], ret: 'CanvasGradient. 색은 addColorStop() 으로 놓아요',
    html: `<canvas id="round" width="560" height="280"
  role="img" aria-label="빛이 든 공과 색이 도는 동그라미"></canvas>`,
    css: `#round {
  width: 280px;
}`,
    code: `const ctx = document.querySelector('#round').getContext('2d');
ctx.scale(2, 2);

function ball(x, gradient, colors) {
  colors.forEach((color, i) => {
    gradient.addColorStop(i / (colors.length - 1), color);
  });
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, 70, 62, 0, Math.PI * 2);
  ctx.fill();
}

// 안쪽 원을 왼쪽 위로 옮겨서 빛이 비스듬히 들어요
const light = ctx.createRadialGradient(48, 48, 4, 70, 70, 62);
ball(70, light, ['#fff6d6', '#ffd65a', '#b3400a']);

// 12시에서 시작하게 4분의 1바퀴를 되돌려요
const wheel = ctx.createConicGradient(-Math.PI / 2, 210, 70);
ball(210, wheel, ['#3451c6', '#4f7a5a', '#ffd65a', '#b3400a', '#3451c6']);
console.log(light, wheel);`,
    see: ['canvas-gradient', 'canvas-style', 'canvas-arc', 'css:fn-conic-gradient', 'css:fn-radial-gradient', 'html:svg-radialgradient'],
    kw: '캔버스 원형 그라데이션 방사형 그라디언트 원뿔 색상환 컬러 휠 빛나는 공 조명 효과 레이더 도넛',
    since: 2023,
    mdn: 'Web/API/CanvasRenderingContext2D/createConicGradient',
  },
  {
    id: 'canvas-to-data-url', name: 'canvas.toDataURL()', ko: '캔버스를 글자로', cat: 'web', lv: 3, kind: 'method', tok: ['toDataURL'],
    easy: '캔버스에 그린 것을 data: 로 시작하는 긴 주소 글자로 바꿔요. 그 글자를 img 의 src 에 넣거나 localStorage 에 담아 둘 수 있어요.',
    pro: "형식을 안 주면 image/png 예요. 'image/jpeg' 와 'image/webp' 는 둘째 값으로 품질을 0 에서 1 까지 줄 수 있고, PNG 는 품질을 무시해요. 만들지 못하는 형식을 달라고 하면 오류 없이 PNG 를 줘요. 사파리는 WebP 를 만들지 못하니 돌려받은 글의 앞부분으로 확인해요. 너비나 높이가 0 인 판은 'data:,' 만 나와요. 다른 출처의 그림을 올린 판에서는 SecurityError 가 나요. 기다리지 않고 바로 돌려주는 대신, 만드는 동안 화면이 멈춰요.",
    tips: ['글자는 파일보다 3분의 1쯤 커요. 내려받거나 서버로 보낼 때는 toBlob() 을 써요.', 'JPEG 에는 투명이 없어서 칠하지 않은 곳이 검게 나와요. 먼저 흰 네모를 깔아요.', 'localStorage 는 5MB 쯤이면 가득 차요. 큰 그림은 줄여서 담거나 IndexedDB 에 Blob 으로 둬요.'],
    sig: 'canvas.toDataURL(type, quality)', params: [['type', "그림 형식. 'image/png'(기본), 'image/jpeg', 'image/webp'"], ['quality', 'JPEG 와 WebP 의 품질. 0 에서 1 까지']], ret: "'data:image/png;base64,…' 꼴의 문자열",
    html: `<div>
  <canvas id="stamp" width="180" height="180"
    role="img" aria-label="해가 뜬 바다"></canvas>
  <img id="copy" alt="글자에서 되살린 그림">
</div>
<code id="out"></code>`,
    css: `#stamp, #copy {
  width: 90px;
  border-radius: 8px;
}
#out {
  display: block;
  width: 270px;
  overflow-wrap: anywhere;
  font-size: 12px;
}`,
    code: `const canvas = document.querySelector('#stamp');
const ctx = canvas.getContext('2d');
ctx.fillStyle = '#dbe1ff';
ctx.fillRect(0, 0, 180, 180);
ctx.fillStyle = '#ffd65a';
ctx.arc(90, 100, 48, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = '#3451c6';
ctx.fillRect(0, 110, 180, 70);

const url = canvas.toDataURL();
document.querySelector('#copy').src = url;
document.querySelector('#out').textContent = \`\${url.slice(0, 96)}…\`;

for (const type of ['image/png', 'image/jpeg', 'image/webp']) {
  const text = canvas.toDataURL(type, 0.8);
  const made = text.slice(5, text.indexOf(';'));
  console.log(\`\${type} 를 달라고 하면 \${made}, \${text.length}글자\`);
}`,
    see: ['canvas-to-blob', 'canvas-image-data', 'local-storage', 'file-reader', 'download-file', 'html:img'],
    kw: '캔버스 저장 이미지 주소로 바꾸기 base64 데이터 주소 그림을 문자열로 캔버스 이미지 변환 서명 저장 data url',
    mdn: 'Web/API/HTMLCanvasElement/toDataURL',
  },
  {
    id: 'image-bitmap', name: 'createImageBitmap()', ko: '자르고 뒤집어 풀기', cat: 'web', lv: 3, kind: 'func', module: true, async: true, tok: ['createImageBitmap', 'ImageBitmap'],
    easy: '사진에서 쓸 곳만 자르거나 위아래를 뒤집어서, 캔버스에 바로 그릴 수 있는 꼴로 풀어 둬요. 물에 비친 모습도 쉽게 만들어요.',
    pro: 'img, canvas, video, ImageData, Blob 을 받아 ImageBitmap 을 주는 프로미스예요. 고른 파일(File)을 그대로 넣을 수 있어서 주소를 만들지 않아도 돼요. drawImage 로 그릴 때 압축을 풀 일이 없어 움직이는 그림에서 덜 끊겨요. 워커에서도 되고, postMessage 의 옮기기 목록에 넣으면 베끼지 않고 넘어가요. 그림이 아닌 Blob 이면 InvalidStateError 로 거부돼요. SVG 는 Blob 으로 넣으면 안 되고 img 에 받은 다음 넣어야 해요.',
    tips: ['다 쓰면 close() 를 불러 메모리를 비워요. 닫은 뒤에는 너비가 0 이고, 그리면 InvalidStateError 가 나요.', '큰 사진은 resizeWidth 만 줘도 비율에 맞춰 높이가 줄어요. 미리보기를 만들 때 메모리를 아껴요.', '자를 자리는 옵션이 아니라 그림 다음의 네 숫자(x, y, 너비, 높이)로 줘요.'],
    sig: 'createImageBitmap(image, sx, sy, sw, sh, options)', params: [['image', '그림. img, canvas, video, ImageData, Blob'], ['sx, sy, sw, sh', '잘라 낼 자리와 크기. 안 주면 통째로'], ['options', "{ resizeWidth, resizeHeight, resizeQuality, imageOrientation: 'flipY' }. 안 줘도 돼요"]], ret: 'ImageBitmap 을 주는 프로미스',
    html: `<canvas id="lake" width="320" height="400"
  role="img" aria-label="호수에 거꾸로 비친 산"></canvas>`,
    css: `#lake {
  width: 160px;
  border-radius: 8px;
}`,
    code: `const ctx = document.querySelector('#lake').getContext('2d');
const photo = new Image();
photo.src = 'mountain.svg';
await photo.decode();

const size = { resizeWidth: 320, resizeHeight: 200 };
const [mountain, mirror] = await Promise.all([
  // 그림 다음의 네 숫자는 잘라 낼 자리예요
  createImageBitmap(photo, 0, 0, 160, 100, size),
  createImageBitmap(photo, { ...size, imageOrientation: 'flipY' }),
]);
console.log(mountain, mountain.width, mountain.height);

ctx.drawImage(mountain, 0, 0);
ctx.drawImage(mirror, 0, 200);
// 물빛을 얹어요
ctx.fillStyle = 'rgb(52 81 198 / 40%)';
ctx.fillRect(0, 200, 320, 200);

mountain.close();
mirror.close();
console.log('닫은 뒤 너비:', mountain.width);`,
    see: ['image-decode', 'canvas-draw-image', 'offscreen-canvas', 'web-worker', 'input-files', 'make-image-resize'],
    kw: '이미지 비트맵 사진 줄이기 사진 자르기 뒤집기 썸네일 미리보기 파일을 캔버스에 디코딩 ImageBitmap 스프라이트',
    since: 2021,
    mdn: 'Web/API/Window/createImageBitmap',
  },
] satisfies JsEntry[]

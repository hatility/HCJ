// 캔버스에 그리기: 네모 · 선 · 원 · 글자, 색과 그라디언트, 그림 올리기, 판 움직이기, 겹치는 법, 움직이는 그림
// 바탕이 되는 canvas-2d 는 web.ts 에, Path2D · 픽셀 · 파일로 바꾸기는 web3.ts 에 있어요
// save · scale · rotate · translate 는 다른 뜻으로도 흔한 이름이라 tok 에서 뺐어요 (style.translate, function save)
import type { JsEntry } from '../../types'

export default [
  {
    id: 'canvas-rect', name: 'fillRect() · strokeRect() · clearRect()', ko: '네모 칠하고 지우기', cat: 'web', lv: 3, kind: 'method', tok: ['fillRect', 'strokeRect', 'clearRect', 'roundRect'],
    easy: '캔버스에 네모를 그려요. fillRect 는 속을 채우고, strokeRect 는 테두리만 긋고, clearRect 는 네모만큼 지워요. 막대그래프나 바탕을 칠할 때 가장 많이 써요.',
    pro: '셋 다 왼쪽 위 점의 x 와 y, 너비, 높이를 받아요. 부르자마자 판에 칠해져서 beginPath 나 fill 이 필요 없고, 그리던 경로도 건드리지 않아요. 너비나 높이에 음수를 주면 왼쪽이나 위쪽으로 그려요. strokeRect 의 선은 네모의 변을 가운데에 두고 안팎으로 반씩 걸쳐요. clearRect 는 흰색을 칠하지 않고 투명하게 비워서, 캔버스에 준 CSS 배경이 그대로 비쳐요. 모서리가 둥근 네모는 경로에 roundRect() 로 더한 뒤 fill() 로 칠해요.',
    tips: [
      '1px 테두리가 흐릿하면 x 와 y 에 0.5 를 더해요. 정수 자리에서는 선이 픽셀 두 줄에 반씩 걸쳐요.',
      '판 전체는 clearRect(0, 0, canvas.width, canvas.height) 로 비워요. 옮기거나 돌린 판에서는 지우는 자리도 함께 움직여요.',
      '먼저 그린 것이 아래에 깔려요. 바탕을 나중에 칠하면 앞에 그린 것이 다 덮여요.',
    ],
    sig: 'ctx.fillRect(x, y, width, height)', params: [['x, y', '네모의 왼쪽 위 점. 판의 왼쪽 위가 0, 0 이에요'], ['width, height', '너비와 높이']], ret: '없음. 판에 바로 칠해져요',
    html: `<canvas id="bag" width="280" height="160"
  role="img" aria-label="이름표가 달린 여행 가방"></canvas>`,
    css: `#bag {
  background: #dbe1ff;
  border-radius: 8px;
}`,
    code: `const ctx = document.querySelector('#bag').getContext('2d');

ctx.fillStyle = '#3451c6';
ctx.fillRect(60, 46, 160, 96);

ctx.lineWidth = 8;
ctx.strokeRect(110, 20, 60, 26);

// 이름표 자리를 지워서 비워요. 뒤의 배경색이 그대로 비쳐요
ctx.clearRect(82, 66, 64, 32);

const { data } = ctx.getImageData(90, 70, 1, 1);
console.log('이름표 자리의 불투명도:', data[3]);`,
    see: ['canvas-2d', 'canvas-path', 'canvas-style', 'canvas-composite', 'html:canvas', 'html:svg-rect', 'make-snake'],
    kw: '사각형 직사각형 박스 그리기 캔버스 지우기 막대그래프 둥근 사각형 화면 비우기',
    mdn: 'Web/API/CanvasRenderingContext2D/fillRect',
  },
  {
    id: 'canvas-path', name: 'beginPath() · moveTo() · lineTo()', ko: '점을 이어 선 긋기', cat: 'web', lv: 3, kind: 'method', tok: ['beginPath', 'moveTo', 'lineTo', 'closePath', 'stroke', 'fill', 'lineCap', 'lineJoin', 'setLineDash'],
    easy: '점과 점을 이어 선을 긋거나 모양을 칠해요. moveTo 로 붓을 시작점에 놓고 lineTo 로 다음 점까지 이은 뒤, stroke 나 fill 을 불러야 화면에 보여요.',
    pro: '이어 놓은 점들을 경로라고 해요. 경로는 보이지 않는 밑그림이고, stroke() 는 그 선을 따라 긋고 fill() 은 안쪽을 칠해요. fill() 은 열린 모양도 닫힌 것으로 보고 칠하지만, stroke() 는 이은 곳만 그어요. 마지막 변까지 그으려면 closePath() 로 닫아요. 칠한 뒤에도 경로는 남아 있어서, beginPath() 로 비우지 않으면 앞의 모양까지 다시 그려져요. 한 경로 안에서 moveTo 를 또 부르면 떨어진 선도 함께 담을 수 있어요.',
    tips: [
      '앞에 그린 선의 색까지 바뀌었다면 beginPath() 를 빠뜨린 거예요. 모양마다 맨 앞에서 한 번씩 불러요.',
      "꺾인 곳을 둥글게 하려면 lineJoin, 선의 끝을 둥글게 하려면 lineCap 에 'round' 를 줘요.",
      '점선은 setLineDash([6, 4]) 로 긋고, setLineDash([]) 로 되돌려요.',
    ],
    sig: 'ctx.lineTo(x, y) · ctx.moveTo(x, y) · ctx.beginPath()', params: [['x, y', '선을 이을 점이나 붓을 놓을 점']], ret: '없음. stroke() 나 fill() 을 불러야 보여요',
    html: `<canvas id="map" width="280" height="150"
  role="img" aria-label="산 앞으로 난 길"></canvas>`,
    css: `#map {
  background: #dbe1ff;
  border-radius: 8px;
}`,
    code: `const ctx = document.querySelector('#map').getContext('2d');

ctx.beginPath();
ctx.moveTo(40, 120);
ctx.lineTo(120, 25);
ctx.lineTo(200, 120);
ctx.closePath();
ctx.fillStyle = '#4f7a5a';
ctx.fill();
console.log('경로 안의 점:', ctx.isPointInPath(120, 80));

// 길은 경로를 비우고 새로 시작해요. 칠한 산은 그대로 남아요
ctx.beginPath();
console.log('비운 뒤에는:', ctx.isPointInPath(120, 80));
ctx.moveTo(15, 135);
for (const [x, y] of [[95, 100], [160, 122], [260, 60]]) {
  ctx.lineTo(x, y);
}
ctx.strokeStyle = '#b3400a';
ctx.lineWidth = 7;
ctx.stroke();`,
    see: ['canvas-2d', 'canvas-arc', 'canvas-curve', 'canvas-style', 'path2d', 'html:svg-path-line', 'make-paint'],
    kw: '캔버스 선 긋기 직선 그리기 경로 다각형 삼각형 꺾은선 그래프 점선 closePath stroke',
    mdn: 'Web/API/CanvasRenderingContext2D/beginPath',
  },
  {
    id: 'canvas-arc', name: 'arc()', ko: '동그라미와 부채꼴', cat: 'web', lv: 3, kind: 'method', tok: ['arc', 'arcTo', 'ellipse'],
    easy: '가운데 점과 반지름으로 동그라미를 그려요. 시작 각과 끝 각을 주면 그만큼만 그려서, 반달이나 원그래프의 조각도 만들 수 있어요.',
    pro: '각은 도가 아니라 라디안이에요. 한 바퀴가 Math.PI * 2 이고, 도는 Math.PI / 180 을 곱해 바꿔요. 0 은 시계의 3시 방향이고, 각이 커질수록 시계 방향으로 돌아요. 끝에 true 를 주면 시계 반대 방향으로 그려요. 경로에 더할 뿐이라 fill() 이나 stroke() 를 불러야 보여요. 경로에 앞 점이 있으면 그 점에서 호가 시작되는 곳까지 곧은 선이 이어져요. 부채꼴은 이것을 써서, moveTo 로 가운데에 점을 찍고 시작해요.',
    tips: [
      '원 둘이 곧은 선으로 이어져 보이면 그 사이에 beginPath() 를 빠뜨린 거예요.',
      '12시 방향에서 시작하려면 각에서 Math.PI / 2 를 빼요. 원그래프는 보통 여기서 시작해요.',
      '반지름이 음수면 IndexSizeError 가 나요. 크기가 줄어드는 움직임에서는 Math.max(0, r) 로 막아요.',
    ],
    sig: 'ctx.arc(x, y, radius, startAngle, endAngle, counterclockwise)', params: [['x, y', '가운데 점'], ['radius', '반지름. 0 이상이어야 해요'], ['startAngle, endAngle', '시작 각과 끝 각(라디안). 0 은 3시 방향'], ['counterclockwise', 'true 면 시계 반대 방향. 기본은 false']], ret: '없음. fill() 이나 stroke() 를 불러야 보여요',
    html: `<canvas id="days" width="280" height="150"
  role="img" aria-label="해와 한 달 날씨 원그래프"></canvas>`,
    code: `const ctx = document.querySelector('#days').getContext('2d');
ctx.fillStyle = '#ffd65a';
ctx.arc(65, 75, 45, 0, Math.PI * 2);
ctx.fill();

const days = [
  ['맑음', 15, '#f0a500'], ['흐림', 9, '#9aa5e8'], ['비', 6, '#3451c6'],
];
let start = -Math.PI / 2;
for (const [sky, count, color] of days) {
  const end = start + (count / 30) * Math.PI * 2;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(200, 75);
  ctx.arc(200, 75, 65, start, end);
  ctx.fill();

  const degree = ((end - start) * 180) / Math.PI;
  console.log(sky, \`\${count}일\`, \`\${Math.round(degree)}도\`);
  start = end;
}`,
    see: ['canvas-path', 'canvas-curve', 'math-pi', 'canvas-2d', 'html:svg-circle', 'css:fn-conic-gradient', 'make-snow', 'canvas-ellipse'],
    kw: '캔버스 원 그리기 동그라미 반원 호 원그래프 파이차트 부채꼴 라디안 각도 타원 ellipse',
    mdn: 'Web/API/CanvasRenderingContext2D/arc',
  },
  {
    id: 'canvas-curve', name: 'quadraticCurveTo() · bezierCurveTo()', ko: '굽은 선 그리기', cat: 'web', lv: 3, kind: 'method', tok: ['quadraticCurveTo', 'bezierCurveTo'],
    easy: '선을 부드럽게 휘어 그려요. 선 밖에 둔 조절점이 자석처럼 선을 끌어당겨요. 조절점이 하나면 언덕, 둘이면 물결 같은 선을 그리기 좋아요.',
    pro: '지금 점에서 시작해 맨 끝에 적은 점까지 베지에 곡선을 경로에 더해요. quadraticCurveTo 는 조절점을 하나, bezierCurveTo 는 둘 받아요. 선은 조절점을 지나지 않아요. 첫 조절점 쪽으로 떠나서 마지막 조절점 쪽에서 들어와요. 그래서 두 곡선을 매끄럽게 이으려면 이음매와 그 앞뒤의 조절점을 한 줄에 놓아요. SVG path 의 Q, C 와 같은 곡선이라 숫자를 그대로 옮겨 쓸 수 있어요.',
    tips: [
      '먼저 moveTo 로 시작점을 놓아요. 앞 점이 없으면 첫 조절점에서 시작해서 모양이 달라져요.',
      '손으로 그린 점들을 부드럽게 이으려면 이웃한 두 점의 가운데를 끝점으로, 점 자체를 조절점으로 써요.',
      '복잡한 모양은 그림 프로그램에서 SVG 로 그려요. d 의 글자를 new Path2D() 에 넣으면 숫자를 하나씩 맞추지 않아도 돼요.',
    ],
    sig: 'ctx.quadraticCurveTo(cpx, cpy, x, y) · ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x, y)', params: [['cpx, cpy', '선을 끌어당기는 조절점. cp1 은 첫째, cp2 는 둘째'], ['x, y', '곡선이 끝나는 점']], ret: '없음. stroke() 나 fill() 을 불러야 보여요',
    html: `<canvas id="sea" width="280" height="150"
  role="img" aria-label="언덕 같은 곡선과 물결 같은 곡선"></canvas>`,
    code: `const ctx = document.querySelector('#sea').getContext('2d');
ctx.lineWidth = 6;

ctx.beginPath();
ctx.moveTo(15, 125);
ctx.quadraticCurveTo(70, 15, 125, 125);
ctx.strokeStyle = '#4f7a5a';
ctx.stroke();

ctx.beginPath();
ctx.moveTo(155, 75);
ctx.bezierCurveTo(175, 0, 245, 150, 265, 75);
ctx.strokeStyle = '#3451c6';
ctx.stroke();

// 조절점까지 점선으로 이어 보여 줘요. 굽은 선은 조절점에 닿지 않아요
const hill = [[15, 125], [70, 15], [125, 125]];
const wave = [[155, 75], [175, 0], [245, 150], [265, 75]];
ctx.lineWidth = 1.5;
ctx.strokeStyle = '#b3400a';
ctx.setLineDash([5, 4]);
for (const points of [hill, wave]) {
  ctx.beginPath();
  for (const [x, y] of points) ctx.lineTo(x, y);
  ctx.stroke();
}
console.log('조절점의 y: 15, 언덕 꼭대기의 y:', (125 + 15) / 2);`,
    see: ['canvas-path', 'canvas-arc', 'path2d', 'html:svg-path-curve', 'css:fn-cubic-bezier'],
    kw: '캔버스 곡선 베지에 조절점 부드러운 선 물결 언덕 휘어진 선 손글씨 펜',
    mdn: 'Web/API/CanvasRenderingContext2D/quadraticCurveTo',
  },
  {
    id: 'canvas-text', name: 'fillText() · measureText()', ko: '글자 쓰고 너비 재기', cat: 'web', lv: 3, kind: 'method', tok: ['fillText', 'strokeText', 'measureText', 'textAlign', 'textBaseline'],
    easy: '캔버스에 글자를 그려요. measureText 는 그 글이 차지할 너비를 미리 재 줘요. 글에 꼭 맞는 이름표를 그리거나 줄을 바꿀 자리를 찾을 때 써요.',
    pro: "fillText 의 y 는 글자의 위가 아니라 글자가 올라서는 기준선의 높이예요. 그래서 y 가 0 이면 글자가 판 위로 나가요. 글꼴은 ctx.font 에 CSS 의 font 와 같은 꼴로 적고, 처음 값은 '10px sans-serif' 예요. 줄은 저절로 바뀌지 않고, 글에 든 줄바꿈도 빈칸으로 그려져요. 점을 글자의 어디에 맞출지는 textAlign 과 textBaseline 으로 정해요. measureText 의 width 는 지금 글꼴로 잰 값이라, font 를 먼저 정한 뒤에 재요.",
    tips: [
      "font 에 '20px' 만 적으면 틀린 값이라 무시돼요. '20px sans-serif' 처럼 글꼴 이름까지 적어요.",
      '웹 글꼴은 다 받기 전에 그리면 다른 글꼴로 나오고 저절로 바뀌지 않아요. document.fonts.load() 를 기다렸다가 그려요.',
      '글자가 흐리면 width 와 height 를 devicePixelRatio 배로 키우고, CSS 크기는 그대로 둔 채 ctx.scale 로 맞춰요.',
    ],
    sig: 'ctx.fillText(text, x, y, maxWidth) · ctx.measureText(text)', params: [['text', '그리거나 잴 글'], ['x, y', '글이 시작하는 기준선 위의 점'], ['maxWidth', '이 너비를 넘으면 글자를 좁혀 그려요. 안 줘도 돼요']], ret: 'fillText 는 없음, measureText 는 width 가 든 TextMetrics',
    html: `<canvas id="sign" width="280" height="140"
  role="img" aria-label="제주 18도. 맑음, 바람 조금"></canvas>`,
    code: `const ctx = document.querySelector('#sign').getContext('2d');

ctx.font = 'bold 44px sans-serif';
ctx.fillStyle = '#3451c6';
ctx.fillText('제주 18도', 20, 60);

// y 로 준 60 의 자리예요. 글자는 이 줄 위에 올라서요
ctx.fillStyle = '#b3400a';
ctx.fillRect(0, 60, 280, 1);

// 글의 너비를 재서 꼭 맞는 이름표를 그려요
const sky = '맑음, 바람 조금';
ctx.font = '18px sans-serif';
const { width } = ctx.measureText(sky);
ctx.fillStyle = '#ffd65a';
ctx.fillRect(20, 84, width + 24, 38);

ctx.fillStyle = '#1b1d22';
ctx.fillText(sky, 32, 109);
console.log(sky, \`\${Math.round(width)}px\`);`,
    see: ['canvas-2d', 'canvas-style', 'canvas-transform', 'html:svg-text', 'html:idea-a11y'],
    kw: '캔버스 글씨 쓰기 텍스트 그리기 글자 너비 재기 줄바꿈 가운데 정렬 글꼴 흐린 글자 devicePixelRatio',
    mdn: 'Web/API/CanvasRenderingContext2D/fillText',
  },
  {
    id: 'canvas-style', name: 'fillStyle · strokeStyle · lineWidth', ko: '색과 선 굵기', cat: 'web', lv: 3, kind: 'prop', tok: ['fillStyle', 'strokeStyle', 'lineWidth', 'globalAlpha', 'createPattern'],
    easy: '앞으로 그릴 색과 선의 굵기를 정해요. fillStyle 은 속을 칠하는 색, strokeStyle 은 선의 색, lineWidth 는 선의 굵기예요. 이미 그린 것은 바뀌지 않아요.',
    pro: "색은 CSS 와 같은 꼴의 문자열로 적고, 그라디언트나 되풀이하는 무늬(CanvasPattern)를 넣을 수도 있어요. 처음 색은 둘 다 검정이고 굵기는 1 이에요. 한 번 정하면 다시 바꿀 때까지 이어져요. 틀린 색이나 0 이하의 굵기를 넣으면 오류 없이 무시되고 앞의 값이 남아요. 읽으면 적은 그대로가 아니라 고친 꼴이 나와요. 'navy' 는 #000080 으로, 반투명한 색은 rgba() 로 읽혀요. 선은 경로를 가운데에 두고 양쪽으로 반씩 굵어져요.",
    tips: [
      '모두 반투명하게 그리려면 ctx.globalAlpha 에 0.5 를 넣어요. 다 그린 뒤 1 로 돌려놓지 않으면 뒤의 것까지 옅어져요.',
      "CSS 변수는 알아듣지 못해요. getComputedStyle(canvas).getPropertyValue('--main') 으로 꺼내 넣어요.",
      '많이 그릴 때는 같은 색끼리 모아서 그려요. 색을 자꾸 바꾸는 것보다 빨라요.',
    ],
    html: `<canvas id="rain" width="280" height="150"
  role="img" aria-label="이슬비, 소나기, 장대비의 굵기"></canvas>`,
    code: `const ctx = document.querySelector('#rain').getContext('2d');
ctx.fillStyle = 'navy';
console.log(ctx.fillStyle, ctx.strokeStyle, ctx.lineWidth);

const rains = [
  ['이슬비', 2, '#9aa5e8'], ['소나기', 5, '#3451c6'], ['장대비', 10, '#1f2f7a'],
];
ctx.font = '15px sans-serif';
rains.forEach(([name, width, color], i) => {
  const left = 20 + i * 90;
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  for (const x of [15, 40, 65]) {
    ctx.beginPath();
    ctx.moveTo(left + x, 15);
    ctx.lineTo(left + x - 15, 110);
    ctx.stroke();
  }
  ctx.fillText(name, left, 138);
});

// 틀린 색은 무시돼서 앞의 색이 그대로 남아요
ctx.fillStyle = '파랑';
console.log(ctx.fillStyle);`,
    see: ['canvas-2d', 'canvas-gradient', 'canvas-save', 'canvas-path', 'css:val-color-names', 'html:svg-presentation-attr', 'canvas-shadow'],
    kw: '색칠 선 색 선 굵기 채우기 테두리 색 안바뀜 캔버스 색 무늬 투명도 globalAlpha',
    mdn: 'Web/API/CanvasRenderingContext2D/fillStyle',
  },
  {
    id: 'canvas-gradient', name: 'createLinearGradient()', ko: '색이 번지게 칠하기', cat: 'web', lv: 3, kind: 'method', tok: ['createLinearGradient', 'createRadialGradient', 'createConicGradient', 'addColorStop'],
    easy: '색이 서서히 바뀌는 물감을 만들어요. 시작점과 끝점을 정하고 addColorStop 으로 색을 놓은 뒤, fillStyle 에 넣어 칠해요. 노을 지는 하늘을 그릴 때 좋아요.',
    pro: '두 점을 잇는 방향으로 색이 바뀌는 CanvasGradient 를 만들어요. 점의 자리는 칠할 도형이 아니라 판을 기준으로 해요. 그래서 도형이 두 점 바깥에 있으면 끝 색 하나로만 칠해져요. 색을 놓는 자리는 0 에서 1 까지이고, 벗어나면 IndexSizeError, 틀린 색이면 SyntaxError 가 나요. 한 점에서 동그랗게 번지는 것은 createRadialGradient(), 둘레를 따라 도는 것은 createConicGradient() 로 만들어요.',
    tips: [
      "투명하게 사라지게 할 때는 'transparent' 말고 '#ffd65a00' 처럼 같은 색의 투명한 값을 놓아요. CSS 와 달리 중간이 거무스름해져요.",
      '도형마다 똑같이 번지게 하려면 translate 로 판을 옮긴 뒤 칠해요. 그라디언트도 판을 따라 움직여요.',
      '색을 하나도 안 놓거나 두 점이 같으면 아무것도 칠해지지 않아요.',
    ],
    sig: 'ctx.createLinearGradient(x0, y0, x1, y1) · gradient.addColorStop(offset, color)', params: [['x0, y0', '첫 색이 놓이는 점'], ['x1, y1', '마지막 색이 놓이는 점'], ['offset', '색을 놓을 자리. 0 이 시작, 1 이 끝'], ['color', 'CSS 의 색']], ret: 'fillStyle 에 넣는 CanvasGradient',
    html: `<canvas id="dusk" width="280" height="150"
  role="img" aria-label="바다 위로 해가 지는 노을"></canvas>`,
    code: `const ctx = document.querySelector('#dusk').getContext('2d');

const sky = ctx.createLinearGradient(0, 0, 0, 110);
sky.addColorStop(0, '#1f2f7a');
sky.addColorStop(0.6, '#e0785a');
sky.addColorStop(1, '#ffd65a');
ctx.fillStyle = sky;
ctx.fillRect(0, 0, 280, 110);

// 안쪽 원에서 바깥 원으로 번지는 빛이에요
const glow = ctx.createRadialGradient(190, 105, 14, 190, 105, 70);
glow.addColorStop(0, '#fff6d0');
glow.addColorStop(1, '#fff6d000');
ctx.fillStyle = glow;
ctx.fillRect(0, 0, 280, 110);

ctx.fillStyle = '#27357f';
ctx.fillRect(0, 110, 280, 40);

try {
  sky.addColorStop(1.5, 'red');
} catch (err) {
  console.log(err.name);
}`,
    see: ['canvas-style', 'canvas-2d', 'canvas-rect', 'css:fn-linear-gradient', 'css:fn-radial-gradient', 'html:svg-lineargradient', 'canvas-conic'],
    kw: '캔버스 그라데이션 그라디언트 색 번짐 노을 하늘 방사형 원형 빛 번지는 색',
    mdn: 'Web/API/CanvasRenderingContext2D/createLinearGradient',
  },
  {
    id: 'canvas-draw-image', name: 'drawImage()', ko: '그림 올리고 자르기', cat: 'web', lv: 3, kind: 'method', tok: ['drawImage', 'imageSmoothingEnabled'],
    easy: '사진이나 그림을 캔버스에 올려요. 크기를 바꿔 그리거나 한 부분만 잘라 크게 그릴 수도 있어요. 사진 줄이기와 자르기를 만들 때 써요.',
    pro: '넣는 값의 수에 따라 하는 일이 달라요. 셋이면 제 크기로 놓고, 다섯이면 크기를 바꿔 놓고, 아홉이면 한 부분을 잘라 놓아요. 아홉일 때 앞의 넷은 원본에서 자를 자리, 뒤의 넷은 판에 놓을 자리예요. img 말고 video, 다른 canvas, ImageBitmap 도 그려요. 아직 다 받지 않은 그림은 오류 없이 그려지지 않고, 깨진 그림은 InvalidStateError 를 내요. 원본의 크기는 naturalWidth 와 naturalHeight 로 알아요.',
    tips: [
      'load 이벤트가 온 다음이나 await img.decode() 다음에 그려요. src 를 넣자마자 그리면 빈 판만 보여요.',
      '다른 사이트의 그림을 올린 판은 잠겨서 toBlob 과 getImageData 가 SecurityError 를 내요. crossorigin 과 서버의 허락이 함께 있어야 해요.',
      '작은 픽셀 그림을 키울 때 흐려지면 ctx.imageSmoothingEnabled = false 로 꺼요.',
    ],
    sig: 'ctx.drawImage(image, dx, dy, dw, dh) · ctx.drawImage(image, sx, sy, sw, sh, dx, dy, dw, dh)', params: [['image', '다 받은 img, video, canvas, ImageBitmap'], ['sx, sy, sw, sh', '원본에서 자를 자리와 크기'], ['dx, dy', '판에 놓을 왼쪽 위 점'], ['dw, dh', '판에 그릴 크기. 안 주면 제 크기']], ret: '없음. 판에 바로 그려져요',
    html: `<canvas id="album" width="280" height="150"
  role="img" aria-label="산 그림과 작게 줄인 것, 해만 자른 것"></canvas>`,
    code: `const ctx = document.querySelector('#album').getContext('2d');
const photo = new Image();

photo.addEventListener('load', () => {
  ctx.drawImage(photo, 0, 0);
  ctx.drawImage(photo, 0, 108, 64, 40);

  // 원본의 (98, 10) 에서 40 x 40 만 잘라 100 x 100 으로 키워요
  ctx.drawImage(photo, 98, 10, 40, 40, 172, 0, 100, 100);
  console.log('원본:', photo.naturalWidth, photo.naturalHeight);
});
photo.src = 'mountain.svg';

ctx.drawImage(photo, 0, 0);
console.log('아직 받는 중이라 안 그려져요. complete:', photo.complete);`,
    see: ['image-decode', 'canvas-to-blob', 'canvas-image-data', 'canvas-2d', 'html:attr-crossorigin', 'css:object-fit'],
    kw: '캔버스 사진 올리기 이미지 그리기 자르기 크롭 확대 축소 썸네일 스프라이트 그림 안나옴',
    mdn: 'Web/API/CanvasRenderingContext2D/drawImage',
  },
  {
    id: 'canvas-transform', name: 'translate() · rotate() · scale()', ko: '판을 옮기고 돌리기', cat: 'web', lv: 3, kind: 'method', tok: ['setTransform', 'resetTransform', 'getTransform'],
    easy: '도형이 아니라 판을 움직여요. translate 는 0, 0 의 자리를 옮기고, rotate 는 돌리고, scale 은 늘려요. 같은 모양을 여러 곳에 기울이거나 키워 그릴 때 써요.',
    pro: 'rotate 는 라디안을 받고, 도형의 가운데가 아니라 지금의 0, 0 을 중심으로 돌아요. 도형을 제자리에서 돌리려면 그 가운데로 translate 하고 rotate 한 뒤 0, 0 둘레에 그려요. 움직임은 차곡차곡 쌓여서, 부르는 차례를 바꾸면 결과가 달라져요. scale 은 선 굵기와 글자도 함께 키우고, scale(-1, 1) 은 좌우를 뒤집어요. 이미 그린 것은 움직이지 않아요. setTransform(1, 0, 0, 1, 0, 0) 이나 resetTransform() 을 부르면 처음으로 돌아와요.',
    tips: [
      '도는 Math.PI / 180 을 곱해 바꿔요. rotate(45) 는 45도가 아니라 일곱 바퀴 넘게 도는 값이에요.',
      '도형마다 save() 로 시작해 restore() 로 끝내요. 그러면 움직인 것이 다음 도형까지 남지 않아요.',
      '판을 지우기 전에도 움직임을 되돌려요. 돌아간 판에서 clearRect 를 부르면 비스듬한 네모만 지워져요.',
    ],
    sig: 'ctx.rotate(angle) · ctx.translate(x, y) · ctx.scale(x, y)', params: [['angle', '돌릴 각(라디안). 양수면 시계 방향'], ['x, y', 'translate 는 옮길 거리, scale 은 가로와 세로의 배율']], ret: '없음. 다음에 그리는 것부터 달라져요',
    html: `<canvas id="snow" width="280" height="150"
  role="img" aria-label="큰 눈송이와 작은 눈송이"></canvas>`,
    css: `#snow {
  background: #27357f;
  border-radius: 8px;
}`,
    code: `const ctx = document.querySelector('#snow').getContext('2d');
ctx.strokeStyle = '#ffffff';
ctx.lineWidth = 5;

// 가지 하나만 그릴 줄 알면 돼요. 판을 60도씩 돌려 가며 여섯 번 그려요
function flake() {
  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -58);
    ctx.moveTo(-14, -52);
    ctx.lineTo(0, -36);
    ctx.lineTo(14, -52);
    ctx.stroke();
  }
}

ctx.translate(85, 75);
flake();

ctx.translate(120, 15);
ctx.scale(0.6, 0.6);
flake();
const { e, f, a } = ctx.getTransform();
console.log('지금의 0, 0 은', Math.round(e), Math.round(f));
console.log('배율은', a.toFixed(1));`,
    see: ['canvas-save', 'canvas-2d', 'math-pi', 'canvas-path', 'css:fn-transform', 'html:svg-transform'],
    kw: '캔버스 회전 돌리기 기울이기 이동 옮기기 확대 축소 뒤집기 좌표 변환 라디안 원점',
    mdn: 'Web/API/CanvasRenderingContext2D/rotate',
  },
  {
    id: 'canvas-save', name: 'save() · restore()', ko: '붓 설정 담고 되돌리기', cat: 'web', lv: 3, kind: 'method', tok: ['restore', 'clip'],
    easy: '지금의 색, 굵기, 판의 움직임을 save 로 담아 두었다가 restore 로 되돌려요. 잠깐 바꿔서 그리고 원래대로 돌아갈 때 둘을 짝지어 써요.',
    pro: '담기는 것은 fillStyle, lineWidth, font 같은 설정과 translate, rotate, scale 로 움직인 판, clip() 으로 오린 자리예요. 이미 그린 그림과 그리던 경로는 담기지 않아요. save 는 차곡차곡 쌓이고 restore 는 맨 위의 것부터 하나씩 꺼내요. 담아 둔 것이 없으면 restore 는 아무 일도 안 해요. clip() 은 지금 경로의 안쪽에만 그려지게 하는 메서드예요. 이것만 따로 푸는 메서드는 없어서 save 와 restore 로 감싸서 써요.',
    tips: [
      'save 와 restore 의 수를 맞춰요. 반복문에서 restore 를 빠뜨리면 움직임이 쌓여 그림이 점점 밀려나요.',
      '사이에서 return 하거나 오류가 나면 restore 를 건너뛰어요. 그럴 수 있으면 try 와 finally 로 감싸요.',
      'ctx.reset() 은 담아 둔 것까지 모두 버리고 처음 상태로 돌아가요. 그린 그림도 함께 지워져요.',
    ],
    sig: 'ctx.save() · ctx.restore()', ret: '없음. 되돌린 뒤에 그리는 것부터 달라져요',
    html: `<canvas id="plane" width="280" height="150"
  role="img" aria-label="비행기 창문 셋 너머의 하늘"></canvas>
<p>
  <label><input type="checkbox" id="on" checked> restore 부르기</label>
</p>`,
    code: `const ctx = document.querySelector('#plane').getContext('2d');
const on = document.querySelector('#on');
const views = [[50, '#9fc5ff'], [140, '#f3a25f'], [230, '#27357f']];

function draw() {
  ctx.reset();
  for (const [x, sky] of views) {
    ctx.save();
    // 판을 옮기고 창문 모양으로 오려요. 안쪽에만 칠해져요
    ctx.translate(x, 75);
    ctx.beginPath();
    ctx.ellipse(0, 0, 36, 60, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = sky;
    ctx.fillRect(-40, -60, 80, 120);
    ctx.fillStyle = '#4f7a5a';
    ctx.fillRect(-40, 24, 80, 40);
    if (on.checked) ctx.restore();
  }
  console.log('다 그린 뒤 판이 밀린 거리:', ctx.getTransform().e);
}

on.addEventListener('change', draw);
draw();`,
    see: ['canvas-transform', 'canvas-style', 'canvas-2d', 'try-catch', 'html:svg-clippath', 'canvas-clip'],
    kw: '캔버스 저장 되돌리기 상태 원래대로 설정 초기화 오리기 클리핑 clip 동그랗게 자르기',
    mdn: 'Web/API/CanvasRenderingContext2D/save',
  },
  {
    id: 'canvas-composite', name: 'globalCompositeOperation', ko: '겹치는 법과 지우개', cat: 'web', lv: 3, kind: 'prop',
    easy: '새로 그리는 것이 이미 그린 것과 어떻게 겹칠지 정해요. destination-out 을 주면 붓이 지우개가 되고, destination-over 를 주면 이미 그린 것의 뒤에 그려져요.',
    pro: 'source 는 지금 그리는 것, destination 은 이미 그려진 것이에요. 처음 값은 위에 덮는 source-over 예요. destination-out 은 붓이 지나간 곳을 붓의 불투명도만큼 지우고, source-atop 은 이미 그린 것 위에만 칠해요. multiply, screen 처럼 CSS 의 mix-blend-mode 와 같은 색 섞기도 돼요. source-in, destination-in, copy 같은 값은 도형이 닿지 않은 곳까지 모두 지우니 조심해요. 모르는 이름을 넣으면 무시돼요.',
    tips: [
      "다 쓴 뒤에는 'source-over' 로 돌려놓아요. 잊으면 그다음에 그리는 것도 계속 지워져요.",
      '지워진 곳은 흰색이 아니라 투명이에요. 비쳐 보일 사진은 CSS 배경이나 아래에 깐 다른 canvas 에 둬요.',
      '손가락으로 문지르는 캔버스에는 CSS 의 touch-action: none 을 줘요. 안 주면 휴대폰에서 화면이 함께 스크롤돼요.',
    ],
    html: `<canvas id="glass" width="280" height="160"
  role="img" aria-label="김 서린 창 너머의 산"></canvas>
<p>창을 문질러서 김을 닦아 보세요.</p>`,
    css: `#glass {
  border-radius: 8px;
  background: url(mountain.svg) center / cover;
  touch-action: none;
}`,
    code: `const glass = document.querySelector('#glass');
const ctx = glass.getContext('2d');
ctx.fillStyle = '#e6eaf5';
ctx.fillRect(0, 0, 280, 160);

ctx.globalCompositeOperation = 'destination-out';
ctx.lineWidth = 34;
ctx.lineCap = 'round';
ctx.lineJoin = 'round';
ctx.beginPath();
for (const [x, y] of [[40, 120], [130, 45], [165, 110], [240, 40]]) {
  ctx.lineTo(x, y);
}
ctx.stroke();
console.log('지금 붓이 하는 일:', ctx.globalCompositeOperation);

glass.addEventListener('pointerdown', (event) => {
  glass.setPointerCapture(event.pointerId);
  ctx.beginPath();
  ctx.moveTo(event.offsetX, event.offsetY);
});
glass.addEventListener('pointermove', (event) => {
  if (!event.buttons) return;
  ctx.lineTo(event.offsetX, event.offsetY);
  ctx.stroke();
});`,
    see: ['canvas-rect', 'canvas-save', 'canvas-2d', 'event-pointer', 'css:mix-blend-mode', 'css:mask-image', 'canvas-alpha'],
    kw: '캔버스 지우개 지우기 긁기 복권 스크래치 합성 블렌드 겹치기 뒤에 그리기 색 섞기',
    mdn: 'Web/API/CanvasRenderingContext2D/globalCompositeOperation',
  },
  {
    id: 'canvas-shadow', name: 'shadowBlur · shadowColor', ko: '그린 것의 그림자', cat: 'web', lv: 3, kind: 'prop', tok: ['shadowBlur', 'shadowColor', 'shadowOffsetX', 'shadowOffsetY'],
    easy: '앞으로 그리는 것마다 그림자를 붙여요. shadowColor 로 색을, shadowBlur 로 번지는 정도를 정해요. 밝은 색을 크게 번지게 하면 빛나는 달이나 등불이 돼요.',
    pro: '처음에는 shadowColor 가 투명해서 그림자가 없어요. 색을 정해도 shadowBlur, shadowOffsetX, shadowOffsetY 가 모두 0 이면 보이지 않아요. 그림자는 네모, 글자, 올린 그림의 모양을 그대로 따르고, 반투명하게 칠하면 그림자도 그만큼 옅어요. 판을 돌리거나 키워도 그림자의 방향과 크기는 그대로예요. CSS 의 box-shadow 와 달리 안쪽 그림자와 퍼지는 크기(spread)는 없어요. 음수 번짐은 무시돼요.',
    tips: [
      "그림자가 필요한 것을 그린 뒤에는 shadowColor 를 'transparent' 로 돌려요. 안 그러면 그다음 글자에도 그림자가 붙어요.",
      'fill 과 stroke 를 둘 다 부르면 선의 그림자가 칠한 면 위에 얹혀요. 둘째 것을 부르기 전에 그림자를 꺼요.',
      '번짐은 셈이 많아요. 움직이는 그림이면 그림자까지 다른 캔버스에 한 번 그려 두고 drawImage 로 옮겨요.',
    ],
    html: `<canvas id="night" width="280" height="150"
  role="img" aria-label="빛나는 달과 떠 있는 날씨 카드"></canvas>`,
    css: `#night {
  background: #3d4ea8;
  border-radius: 8px;
}`,
    code: `const ctx = document.querySelector('#night').getContext('2d');
ctx.shadowBlur = 45;
ctx.shadowColor = '#ffd65a';

ctx.fillStyle = '#ffe9a8';
ctx.beginPath();
ctx.arc(70, 75, 32, 0, Math.PI * 2);
ctx.fill();

// 카드는 그림자를 아래로 내리고 조금만 번지게 해요
ctx.shadowColor = 'rgb(0 0 0 / 60%)';
ctx.shadowBlur = 12;
ctx.shadowOffsetY = 10;
ctx.fillStyle = '#ffffff';
ctx.fillRect(140, 35, 112, 72);

// 글자에는 그림자가 붙지 않게 꺼요
ctx.shadowColor = 'transparent';
ctx.fillStyle = '#1b1d22';
ctx.font = 'bold 18px sans-serif';
ctx.fillText('제주 18도', 156, 78);
console.log(ctx.shadowBlur, ctx.shadowOffsetX, ctx.shadowOffsetY);`,
    see: ['canvas-style', 'canvas-save', 'canvas-2d', 'css:box-shadow', 'css:fn-drop-shadow', 'html:svg-fedropshadow'],
    kw: '캔버스 그림자 빛나게 번짐 네온 광선 효과 입체 띄우기 후광 블러',
    mdn: 'Web/API/CanvasRenderingContext2D/shadowBlur',
  },
  {
    id: 'canvas-loop', name: '움직이는 canvas', ko: '지우고 다시 그리기', cat: 'web', lv: 3, kind: 'idea', tok: [],
    easy: '캔버스에 그린 것은 나중에 움직일 수 없어요. 그래서 판을 지우고 조금 옮긴 자리에 다시 그리는 일을 되풀이해요. 공책 귀퉁이에 그린 그림을 빠르게 넘기는 것과 같아요.',
    pro: 'requestAnimationFrame 의 콜백에서 지우고, 자리를 셈하고, 다시 그린 뒤 자기를 또 걸어요. 자리는 변수에 두고, 판은 늘 그 값을 보고 처음부터 새로 그려요. 움직인 거리는 불린 횟수가 아니라 지난 시간으로 셈해요. 그래야 1초에 60번 그리는 화면과 120번 그리는 화면에서 빠르기가 같아요. 콜백이 받는 시각에서 앞 장면의 시각을 빼면 지난 밀리초예요. 지우기를 빼면 앞 장면이 그대로 남아서 자국이 이어져요.',
    tips: [
      '탭을 떠났다 돌아오면 지난 시간이 아주 커져요. 0.1초처럼 위쪽을 막아 두면 그림이 확 건너뛰지 않아요.',
      '5초 넘게 저절로 움직이는 그림에는 멈추는 단추를 둬요. 움직임을 줄여 달라고 한 사람에게는 멈춘 채로 보여 줘요.',
      '바뀌지 않는 배경은 캔버스를 하나 더 깔아 한 번만 그려 둬요. 장면마다 할 일이 줄어요.',
    ],
    html: `<canvas id="sky" width="280" height="130"
  role="img" aria-label="비가 내리는 하늘"></canvas>
<p>
  <button id="stop">멈추기</button>
  <label><input type="checkbox" id="wipe" checked> 장면마다 지우기</label>
</p>`,
    css: `#sky {
  background: #dbe1ff;
  border-radius: 8px;
}`,
    code: `const sky = document.querySelector('#sky');
const wipe = document.querySelector('#wipe');
const ctx = sky.getContext('2d');

function draw(now) {
  if (wipe.checked) ctx.clearRect(0, 0, sky.width, sky.height);
  // 지난 시간만큼 옮겨서, 어느 화면에서나 같은 빠르기로 내려요
  const seconds = Math.min((now - before) / 1000, 0.1);
  before = now;
  for (const drop of drops) {
    drop.y = (drop.y + drop.speed * seconds) % sky.height;
    ctx.fillRect(drop.x, drop.y, 3, 12);
  }
  id = requestAnimationFrame(draw);
}

const drops = Array.from({ length: 35 }, (_, i) => (
  { x: i * 8 + 3, y: (i * 47) % 130, speed: 70 + (i * 31) % 60 }
));
let before = 0;
ctx.fillStyle = '#3451c6';
let id = requestAnimationFrame(draw);

document.querySelector('#stop').addEventListener('click', (event) => {
  cancelAnimationFrame(id);
  id = id ? 0 : requestAnimationFrame(draw);
  event.target.textContent = id ? '멈추기' : '다시 내리기';
});`,
    see: ['request-animation-frame', 'canvas-2d', 'canvas-rect', 'match-media', 'offscreen-canvas', 'css:mq-prefers-reduced-motion', 'make-bounce-ball', 'make-snow'],
    kw: '캔버스 애니메이션 움직이기 게임 만들기 프레임 되풀이 비 내리기 눈 내리기 주사율 지난 시간 자국',
    mdn: 'Web/API/Canvas_API/Tutorial/Basic_animations',
  },
] satisfies JsEntry[]

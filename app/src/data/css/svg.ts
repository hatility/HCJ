// SVG 꾸밈: SVG 그림의 칠과 선, 도형, 글자, 필터와 가리개를 CSS 로 정해요
import type { CssEntry } from '../../types'

// 무대의 SVG 틀 (가로 240, 세로 120). 값은 class="box" 가 붙은 도형에 들어가요
const svg = (inner: string, box = '0 0 240 120') => `<svg width="240" height="120" viewBox="${box}">${inner}</svg>`
// 구름 모양 (fill-opacity 무대)
const CLOUD = 'M70 96H170A22 22 0 0 0 170 52A34 34 0 0 0 106 58A19 19 0 0 0 70 96Z'
// 뒤쪽 풍경의 산
const HILLS = '<path d="M0 120 64 50 110 96 150 70 240 120Z" fill="#4f7a5a"/>'
// 하늘, 해, 산이 있는 풍경 한 장 (PIC 은 image 로 넣으면 240 × 120 을 다 덮지 않아서 도형으로 그려요)
const SCENE = `<rect width="240" height="120" fill="#bfd7ff"/><circle cx="176" cy="38" r="18" fill="#ffd65a"/>${HILLS}`
// 맞붙은 네모 칸 14개 (shape-rendering 무대). 한 칸이 34.3픽셀이라 칸 사이가 픽셀 경계에 딱 맞지 않아요
const TILES = Array.from({ length: 14 }, (_, i) => `<rect x="${i % 7}" y="${Math.floor(i / 7) * 1.75}" width="1" height="1.75"/>`).join('')
// 남색과 노랑이 번갈아 선 줄무늬 (color-interpolation-filters 무대)
const STRIPES = Array.from({ length: 12 }, (_, i) => `<rect x="${i * 20}" width="20" height="120" fill="${i % 2 ? '#ffd65a' : '#16205e'}"/>`).join('')

export default [
  {
    id: 'fill', name: 'fill', ko: '도형 안 칠하기', cat: 'svg', lv: 2, kind: 'prop',
    easy: 'SVG 도형과 글자의 안쪽을 칠해요. 색을 적거나, none 으로 비우거나, url(#이름) 으로 그라디언트를 칠해요.',
    pro: '값은 칠감(paint)이라 색, none, url(#id) 를 써요. url() 뒤에 색을 하나 더 적으면 가리킨 그라디언트를 못 찾을 때 그 색으로 칠해요. 물려받는 속성이라 svg 나 g 에 한 번 주면 안의 도형이 모두 따라가요. 초깃값이 black 이라 아무것도 적지 않은 도형은 검게 칠해져요. HTML 요소에는 듣지 않아요.',
    tips: ['선만 그린 polyline 도 안이 검게 칠해지니, 선만 보이게 하려면 fill: none 을 줘요.', 'fill="red" 같은 SVG 속성은 우선순위가 가장 낮아서 어떤 CSS 규칙에도 져요. 다만 부모에게서 물려받은 값보다는 앞서요.', 'img 로 넣은 SVG 파일은 바깥 CSS 가 닿지 않아서 안의 색을 바꿀 수 없어요.'],
    demo: {
      html: svg('<defs><linearGradient id="sun" x2="0" y2="1"><stop offset="0" stop-color="#ffd65a"/><stop offset="1" stop-color="#b3400a"/></linearGradient></defs><circle class="box" cx="80" cy="60" r="42"/><path class="box" d="M140 100 180 24 220 100Z"/>'),
      css: '.box { stroke: #3451c6; stroke-width: 3px; stroke-linejoin: round; }\nsvg { color: #4f7a5a; }',
      vals: [['#ffd65a', '노란색으로 칠해요'], ['url(#sun)', 'defs 에 둔 그라디언트로 칠해요'], ['currentColor', '글자색(color)인 초록을 따라가요'], ['none', '안을 비워서 선만 남아요'], ['black', '검정 (초깃값)']],
    },
    syntax: 'none | <color> | <url> [ none | <color> ]? | context-fill | context-stroke', init: 'black', inh: true, applies: 'SVG 도형과 글자', anim: true,
    see: ['stroke', 'fill-opacity', 'fill-rule', 'val-currentcolor', 'idea-svg-css', 'html:svg'],
    kw: '필 채우기 칠하기 색 채우기 안쪽 색 아이콘 색 svg 색 바꾸기 도형 색깔',
  },
  {
    id: 'stroke', name: 'stroke', ko: '도형의 선 색', cat: 'svg', lv: 2, kind: 'prop',
    easy: 'SVG 도형과 글자의 테두리 선 색을 정해요. 초깃값이 none 이라서 색을 주어야 선이 보여요.',
    pro: '값은 fill 과 같은 칠감이라 색, none, url(#id) 를 써요. 선은 도형의 윤곽선 한가운데에 걸쳐 그려져서 굵기의 절반은 안쪽, 절반은 바깥쪽에 놓여요. 그래서 굵은 선은 안쪽 칠을 덮고, viewBox 가장자리에 붙은 도형은 바깥 절반이 잘려요. 굵기와 끝 모양, 끊긴 무늬는 stroke-width, stroke-linecap, stroke-dasharray 가 정해요. 물려받는 속성이에요.',
    tips: ['viewBox 끝에 닿는 도형은 선 굵기의 절반만큼 안으로 들여 그려야 선이 잘리지 않아요.', 'HTML 글자의 테두리는 stroke 가 아니라 -webkit-text-stroke 로 그려요.', '선이 글자 안쪽을 덮어 글자가 가늘어 보이면 paint-order: stroke 를 줘요.'],
    demo: {
      html: svg('<defs><linearGradient id="dusk"><stop offset="0" stop-color="#3451c6"/><stop offset="1" stop-color="#b3400a"/></linearGradient></defs><circle class="box" cx="80" cy="60" r="40"/><path class="box" d="M140 98 180 26 220 98Z"/>'),
      css: '.box { fill: #dbe1ff; stroke-width: 8px; stroke-linejoin: round; }\nsvg { color: #4f7a5a; }',
      vals: [['#3451c6', '파란 선'], ['url(#dusk)', '그라디언트로 칠한 선'], ['currentColor', '글자색을 따라 초록 선'], ['none', '선 없음 (초깃값)']],
    },
    syntax: 'none | <color> | <url> [ none | <color> ]? | context-fill | context-stroke', init: 'none', inh: true, applies: 'SVG 도형과 글자', anim: true,
    see: ['fill', 'stroke-width', 'stroke-dasharray', 'stroke-linecap', 'paint-order', '-webkit-text-stroke'],
    kw: '스트로크 선 색 테두리 외곽선 윤곽선 아웃라인 선 긋기 svg 테두리',
  },
  {
    id: 'stroke-width', name: 'stroke-width', ko: '선 굵기', cat: 'svg', lv: 2, kind: 'prop',
    easy: 'SVG 도형의 선 굵기를 정해요. 단위 없이 적은 숫자는 그림 좌표(viewBox)의 한 칸이에요.',
    pro: '값은 길이, 퍼센트, 단위 없는 숫자예요. 숫자와 px 은 SVG 안의 좌표 단위라서, viewBox 로 그림이 커지면 선도 같은 비율로 굵어져요. 퍼센트는 SVG 뷰포트의 대각선을 √2 로 나눈 길이가 기준이에요. 선은 윤곽선에 걸쳐 그려져 굵기의 절반씩 안팎으로 퍼지고, 0 이면 선을 그리지 않아요. 물려받는 속성이에요.',
    tips: ['그림을 키워도 선 굵기는 그대로 두려면 vector-effect: non-scaling-stroke 를 같이 줘요.', '아이콘 묶음은 svg 나 g 에 stroke-width 를 한 번 주면 안의 선이 모두 같은 굵기가 돼요.', '굵은 선은 절반이 도형 밖으로 나가서 viewBox 가장자리에서 잘리기 쉬워요.'],
    demo: {
      html: svg('<polyline class="box" points="16,96 64,36 112,84 160,32"/><circle class="box" cx="200" cy="72" r="24"/>'),
      css: '.box { fill: none; stroke: #3451c6; stroke-linejoin: round; }',
      vals: [['8', '단위 없는 8, 그림 좌표로 8칸'], ['2px', '2픽셀로 가늘게'], ['5%', '그림 대각선에 맞춘 굵기 (9.5쯤)'], ['1px', '1픽셀 (초깃값)']],
    },
    syntax: '<length-percentage> | <number>', init: '1px', inh: true, applies: 'SVG 도형과 글자', anim: true,
    see: ['stroke', 'vector-effect', 'stroke-linecap', 'stroke-dasharray', 'html:svg'],
    kw: '선 두께 굵기 스트로크 너비 선폭 라인 두께 얇게 굵게',
  },
  {
    id: 'stroke-dasharray', name: 'stroke-dasharray · stroke-dashoffset', ko: '끊긴 선 무늬', cat: 'svg', lv: 2, kind: 'prop',
    easy: '선을 끊어서 점선이나 파선으로 그려요. 그은 길이와 빈 길이를 차례로 적으면 그 무늬가 되풀이돼요.',
    pro: '값은 그은 길이와 빈 길이를 번갈아 적은 목록이고, 띄어쓰기나 쉼표로 나눠요. 값이 홀수 개면 목록을 한 번 더 이어서 12 6 4 는 12 6 4 12 6 4 가 돼요. 음수는 쓸 수 없고, 모두 0 이면 끊지 않은 선이 돼요. stroke-dashoffset 은 무늬를 어디서부터 그릴지 정해서, 값을 키우면 무늬가 선의 시작 쪽으로 밀려가요. 두 속성 모두 물려받아요.',
    tips: ['stroke-dasharray: 0 8 에 stroke-linecap: round 를 더하면 동그란 점이 줄지어 그려져요.', '원의 무늬는 오른쪽 끝(3시 방향)에서 시작해 시계 방향으로 이어져요.', 'stroke-dashoffset 을 animation 으로 바꾸면 무늬가 선을 따라 흐르는 것처럼 보여요.'],
    demo: {
      html: svg('<rect class="box" x="16" y="16" width="100" height="88" rx="10"/><circle class="box" cx="182" cy="60" r="42"/>'),
      css: '.box { fill: none; stroke: #3451c6; stroke-width: 4px; }',
      prop: 'stroke-dasharray',
      vals: [['12 6', '12 긋고 6 비우기를 되풀이'], ['4', '하나만 적으면 4 긋고 4 비우기'], ['20 6 4 6', '긴 선과 짧은 선을 번갈아'], ['none', '끊지 않은 선 (초깃값)']],
    },
    syntax: 'none | [ [ <length-percentage> | <number> ]+ ]#', init: 'none', inh: true, applies: 'SVG 도형과 글자', anim: true,
    see: ['stroke', 'stroke-linecap', 'idea-line-draw', 'stroke-width', 'border-style'],
    kw: '점선 파선 대시 끊긴 선 선 무늬 대시 오프셋 dashoffset 스트로크 대시 선 흐르기',
  },
  {
    id: 'stroke-linecap', name: 'stroke-linecap · stroke-linejoin · stroke-miterlimit', ko: '선 끝과 꺾인 곳', cat: 'svg', lv: 2, kind: 'prop',
    easy: '선의 두 끝과 꺾이는 곳의 모양을 정해요. round 를 주면 끝과 모서리가 둥글어져요.',
    pro: 'stroke-linecap 은 열린 선의 끝을 butt(끝점에서 자름), round(반원), square(네모)로 마감해요. round 와 square 는 굵기의 절반만큼 끝 밖으로 나와요. stroke-linejoin 은 꺾인 곳을 miter(뾰족), round(둥글게), bevel(비스듬히 자름)로 이어요. 뾰족한 모서리가 선 굵기의 몇 배까지 나올 수 있는지는 stroke-miterlimit(초깃값 4)이 정하고, 넘으면 bevel 로 잘려요. 셋 다 물려받아요.',
    tips: ['round 와 square 는 끝 밖으로 굵기의 절반만큼 나와서, 끝이 viewBox 에 닿으면 잘릴 수 있어요.', '점선에서는 끊긴 조각마다 끝 모양이 붙어서, round 를 주면 빈칸이 그만큼 좁아 보여요.', '손으로 그린 듯한 선 아이콘은 stroke-linecap 과 stroke-linejoin 을 둘 다 round 로 줘요.'],
    demo: {
      html: svg('<path class="guide" d="M40 10V110M200 10V110"/><polyline class="box" points="40,82 100,36 140,84 200,40"/><polyline class="line" points="40,82 100,36 140,84 200,40"/>'),
      css: '.box { fill: none; stroke: #3451c6; stroke-width: 22px; }\n.line { fill: none; stroke: #fff; stroke-width: 1.5px; }\n.guide { stroke: #b3400a; stroke-dasharray: 4 3; }',
      prop: 'stroke-linecap',
      vals: [['round', '끝을 반원으로 둥글게'], ['square', '끝을 네모로, 굵기 절반만큼 더 나와요'], ['butt', '끝점(점선)에서 딱 잘라요 (초깃값)']],
    },
    syntax: 'butt | round | square', init: 'butt', inh: true, applies: 'SVG 도형과 글자', anim: false,
    see: ['stroke-width', 'stroke-dasharray', 'stroke', 'border-radius'],
    kw: '라인캡 선 끝 둥글게 둥근 선 끝 라인조인 꺾인 곳 모서리 마이터 뾰족한 모서리 bevel stroke-linejoin stroke-miterlimit',
  },
  {
    id: 'fill-rule', name: 'fill-rule · clip-rule', ko: '겹친 곳 칠하는 규칙', cat: 'svg', lv: 3, kind: 'prop',
    easy: '선이 스스로 겹치거나 안에 구멍이 있는 도형에서 어디를 안쪽으로 보고 칠할지 정해요. evenodd 를 주면 별 가운데가 비어요.',
    pro: '한 점에서 도형 밖으로 반직선을 그어 선과 만나는 수를 세서 안팎을 가려요. nonzero 는 선의 방향을 따져서, 한쪽으로 도는 선과 반대로 도는 선의 수가 다르면 안쪽이에요. evenodd 는 방향과 상관없이 홀수 번 만나면 안쪽, 짝수 번이면 바깥이에요. 그래서 같은 방향으로 그린 두 원은 nonzero 에서 구멍이 메워지고 evenodd 에서 뚫려요. clip-rule 은 같은 규칙을 clipPath 안의 도형에 써요.',
    tips: ['clip-rule 은 clipPath 안의 도형에 줘야 해요. 잘리는 요소에 주면 듣지 않아요.', '아이콘을 옮겨 오다 구멍이 메워졌다면, 원래 파일에 fill-rule="evenodd" 가 있었는지 봐요.', 'CSS 의 polygon() 도 polygon(evenodd, …) 처럼 첫 자리에 같은 규칙을 적을 수 있어요.'],
    demo: {
      html: svg('<path class="box" d="M70 8 99 98 22 42H118L41 98Z"/><path class="box" d="M140 60a40 40 0 1 0 80 0a40 40 0 1 0-80 0ZM160 60a20 20 0 1 0 40 0a20 20 0 1 0-40 0Z"/>'),
      css: '.box { fill: #ffd65a; stroke: #b3400a; stroke-width: 2px; stroke-linejoin: round; }',
      prop: 'fill-rule',
      vals: [['evenodd', '겹친 곳은 번갈아 비워요. 별 가운데와 고리 안이 뚫려요'], ['nonzero', '선의 방향을 따져요. 같은 방향으로 돌면 다 채워요 (초깃값)']],
    },
    syntax: 'nonzero | evenodd', init: 'nonzero', inh: true, applies: 'SVG 도형과 글자', anim: false,
    see: ['fill', 'clip-path', 'fn-basic-shape', 'path-d', 'mask-type'],
    kw: '필 룰 채우기 규칙 짝홀 구멍 뚫기 도넛 별 모양 evenodd nonzero 클립 룰 clip-rule 와인딩',
  },
  {
    id: 'fill-opacity', name: 'fill-opacity · stroke-opacity', ko: '칠과 선의 투명도', cat: 'svg', lv: 2, kind: 'prop',
    easy: '도형 안쪽의 칠만 투명하게 해요. 선은 그대로 진하게 남아서, 요소 전체를 흐리게 하는 opacity 와 달라요.',
    pro: '값은 0 에서 1 사이의 숫자나 퍼센트이고, 0 이면 완전히 투명해요. stroke-opacity 는 선에만 같은 일을 해요. 둘 다 물려받는 속성이라 g 에 주면 안의 도형이 모두 따라가요. 칠과 선은 따로 비쳐서, 반투명한 선의 안쪽 절반 아래로 칠이 보여요. 색에 든 알파와는 곱해지고, 요소 전체를 한 장으로 흐리게 하려면 opacity 를 써요.',
    tips: ['fill: rgb(52 81 198 / 0.5) 처럼 색에 알파를 넣어도 같은 효과예요.', 'stroke-opacity 를 낮추면 선의 안쪽 절반이 칠과 겹쳐 두 색으로 나뉘어 보여요.', '여러 도형을 한 덩어리로 흐리게 하려면 g 에 opacity 를 줘요. fill-opacity 는 도형마다 따로 비쳐요.'],
    demo: {
      html: svg(`<rect width="240" height="120" fill="#bfd7ff"/><circle cx="150" cy="46" r="26" fill="#ffd65a"/><path class="box" d="${CLOUD}"/>`),
      css: '.box { fill: #fff; stroke: #3451c6; stroke-width: 3px; }',
      prop: 'fill-opacity',
      vals: [['0.3', '칠은 30% 만, 뒤의 해가 비쳐요. 선은 그대로'], ['0.6', '칠을 60% 로'], ['50%', '퍼센트로도 적어요'], ['1', '다 칠해요 (초깃값)']],
    },
    syntax: '<number> | <percentage>', init: '1', inh: true, applies: 'SVG 도형과 글자', anim: true,
    see: ['opacity', 'fill', 'stroke', 'fn-rgb', 'val-transparent'],
    kw: '필 오퍼시티 투명도 반투명 칠 투명 선 투명 흐리게 알파 stroke-opacity 스트로크 오퍼시티',
  },
  {
    id: 'paint-order', name: 'paint-order', ko: '칠하는 차례', cat: 'svg', lv: 3, kind: 'prop',
    easy: '칠과 선 가운데 무엇을 먼저 그릴지 정해요. stroke 를 주면 선을 먼저 그려서 글자 테두리가 바깥에만 생겨요.',
    pro: 'fill, stroke, markers 를 그릴 차례대로 적어요. 적지 않은 것은 원래 차례(fill, stroke, markers)대로 뒤에 붙어서, stroke 하나만 적으면 stroke, fill, markers 가 돼요. 선은 윤곽선에 걸쳐 그려져 절반이 안쪽을 덮는데, 선을 먼저 그리면 칠이 그 절반을 덮어 바깥 절반만 보여요. 크롬 123, 사파리 11, 파이어폭스 60 부터는 -webkit-text-stroke 를 쓴 HTML 글자에도 들어요.',
    tips: ['선을 먼저 그리면 바깥 절반만 보이니, 보이고 싶은 테두리 두께의 두 배를 stroke-width 로 줘요.', '글자 테두리의 꺾인 곳이 뾰족하게 튀면 stroke-linejoin: round 를 같이 줘요.', '사진 위에 얹는 글자에 쓰면 어느 배경에서도 또렷하게 읽혀요.'],
    demo: {
      html: svg(`${SCENE}<text class="box" x="120" y="74" text-anchor="middle">제주 여행</text>`),
      css: '.box { font: 800 36px system-ui, sans-serif; fill: #fff; stroke: #16205e; stroke-width: 8px; stroke-linejoin: round; }',
      vals: [['stroke', '선을 먼저 그려 테두리가 글자 바깥에만'], ['stroke fill markers', '셋 다 적은 꼴, 뜻은 같아요'], ['normal', '칠 다음에 선, 선이 글자 안쪽을 덮어요 (초깃값)']],
    },
    syntax: 'normal | [ fill || stroke || markers ]', init: 'normal', inh: true, applies: 'SVG 도형과 글자', anim: false,
    see: ['stroke', '-webkit-text-stroke', 'text-shadow', 'marker-props', 'stroke-linecap', 'text-anchor', 'make-text-outline'],
    kw: '페인트 오더 글자 테두리 바깥 테두리 외곽선 글씨 테두리 아웃라인 텍스트 스트로크 칠 순서 그리는 순서',
    since: 2024,
  },
  {
    id: 'vector-effect', name: 'vector-effect', ko: '선 굵기 그대로 두기', cat: 'svg', lv: 3, kind: 'prop',
    easy: '그림을 키우거나 줄여도 선의 굵기는 그대로 두게 해요. non-scaling-stroke 를 주면 커진 그림에서도 선이 가늘게 남아요.',
    pro: '보통 선 굵기는 도형과 함께 변형돼서, viewBox 나 transform 으로 그림이 커지면 선도 굵어지고, 한쪽으로만 늘리면 가로선과 세로선의 굵기가 달라져요. non-scaling-stroke 를 주면 선 굵기가 도형의 변형을 따르지 않아서 stroke-width 가 그대로 화면의 CSS 픽셀 굵기가 돼요. 도형의 크기와 자리는 그대로 변형돼요. 명세의 다른 값은 브라우저가 아직 지원하지 않아요.',
    tips: ['확대하고 줄이는 지도나 차트의 선에 주면 크기가 바뀌어도 선이 뭉개지지 않아요.', 'preserveAspectRatio="none" 으로 그림을 늘일 때 선 굵기가 짝짝이가 되는 것도 막아요.', '물려받지 않는 속성이라 g 가 아니라 선이 있는 도형마다 줘요.'],
    demo: {
      html: svg('<polyline class="box" points="2,9 7,4 11,8 16,3"/><circle class="box" cx="20" cy="7" r="2.5"/>', '0 0 24 12'),
      css: '.box { fill: none; stroke: #3451c6; stroke-width: 2; stroke-linejoin: round; }',
      vals: [['non-scaling-stroke', '그림은 열 배로 커져도 선은 2픽셀'], ['none', '그림을 따라 선도 열 배, 20픽셀 (초깃값)']],
    },
    syntax: 'none | non-scaling-stroke | non-scaling-size | non-rotation | fixed-position', init: 'none', inh: false, applies: 'SVG 그래픽 요소와 use', anim: false,
    see: ['stroke-width', 'transform', 'shape-rendering', 'html:svg', 'make-stat-card'],
    kw: '벡터 이펙트 선 굵기 유지 선 두께 고정 확대해도 얇게 스케일 non-scaling-stroke 늘려도',
  },
  {
    id: 'stop-color', name: 'stop-color · stop-opacity', ko: '그라디언트 지점 색', cat: 'svg', lv: 3, kind: 'prop',
    easy: 'SVG 그라디언트 안의 stop(색이 바뀌는 지점)에 쓸 색을 정해요. CSS 로 적으면 그라디언트 색을 한곳에서 바꿀 수 있어요.',
    pro: 'linearGradient 와 radialGradient 안의 stop 요소에만 들어요. 물려받지 않아서 그라디언트 요소에 줘도 안의 stop 에 퍼지지 않으니, stop 마다 줘요. stop-opacity 는 그 지점의 불투명도를 0 에서 1 로 정하고, 색에 든 알파와 곱해져요. 초깃값은 stop-color 가 black, stop-opacity 가 1 이에요. 둘 다 transition 으로 부드럽게 바뀌어서 하늘색이 천천히 바뀌는 효과도 만들 수 있어요.',
    tips: ['stop-color: var(--sky) 처럼 CSS 변수를 쓰면 밝은 화면과 어두운 화면의 그라디언트를 쉽게 바꿔요.', 'stop 의 offset(자리)은 CSS 속성이 아니라서 HTML 의 offset 속성으로 적어요.', '그라디언트를 쓰는 도형이 여럿이면, stop 색 하나만 바꿔도 모두 함께 바뀌어요.'],
    demo: {
      html: svg(`<defs><linearGradient id="sky" x2="0" y2="1"><stop class="box" offset="0"/><stop class="end" offset="1"/></linearGradient></defs><rect width="240" height="120" fill="url(#sky)"/>${HILLS}`),
      css: '.end { stop-color: #fff; }',
      prop: 'stop-color',
      vals: [['#ffd65a', '위쪽을 노을빛 노랑으로'], ['#3451c6', '위쪽을 파랑으로'], ['rgb(52 81 198 / 0.2)', '알파 0.2, 거의 비쳐요'], ['black', '검정 (초깃값)']],
    },
    syntax: '<color>', init: 'black', inh: false, applies: 'stop 요소', anim: true,
    see: ['fill', 'fn-linear-gradient', 'fill-opacity', 'fn-var', 'color-interpolation-filters'],
    kw: '스톱 컬러 그라디언트 색 그러데이션 stop 색 linearGradient radialGradient stop-opacity 지점 색 하늘 그라디언트',
  },
  {
    id: 'svg-geometry', name: 'cx · cy · r · rx · ry · x · y', ko: '도형 자리와 크기', cat: 'svg', lv: 3, kind: 'prop',
    easy: 'SVG 도형의 자리와 크기를 CSS 로 정해요. 원의 가운데(cx, cy)와 반지름(r), 사각형의 자리(x, y)와 모서리 둥글기(rx, ry)를 바꿔요.',
    pro: 'SVG 2 에서 도형의 몇몇 속성이 CSS 속성이 됐어요. cx 와 cy 는 circle 과 ellipse, r 은 circle, rx 와 ry 는 ellipse 와 rect, x 와 y 는 rect, image, svg, foreignObject 에 들어요. CSS 에서는 r: 20px 처럼 단위를 붙이고, px 은 viewBox 의 한 칸이에요. 퍼센트는 SVG 뷰포트가 기준이라 r 은 대각선을 √2 로 나눈 길이, cx 와 x 는 너비, cy 와 y 는 높이를 따라요. CSS 값은 도형에 적은 같은 이름의 속성보다 이기고, transition 으로 부드럽게 바뀌어요.',
    tips: ['CSS 에서 r: 20 처럼 단위를 빼면 사파리와 파이어폭스가 그 선언을 버리니 r: 20px 로 적어요.', 'rect 의 rx, ry 를 CSS 로 바꾸는 것은 사파리 17.4(2024년)부터 돼요.', 'text 의 x, y 는 글자마다 자리를 주는 목록이라 CSS 로 바꿀 수 없어요.'],
    demo: {
      html: svg(`<rect width="240" height="120" fill="#bfd7ff"/><circle class="box" cx="170" cy="44" r="20" fill="#ffd65a"/>${HILLS}`),
      prop: 'r',
      vals: [['36px', '반지름 36, 큰 해'], ['10px', '반지름 10, 작은 해'], ['15%', '그림 대각선 기준 15%, 28쯤'], ['0', '반지름 0, 그리지 않아요 (초깃값)']],
    },
    syntax: '<length-percentage>', init: '0 (rx 와 ry 는 auto)', inh: false, applies: 'r 은 circle, cx · cy 는 circle 과 ellipse, rx · ry 는 rect 와 ellipse, x · y 는 rect, image, svg, foreignObject', anim: true,
    see: ['html:svg', 'path-d', 'transform', 'transition', 'width'],
    kw: '반지름 원 중심 좌표 위치 cx cy r rx ry x y 지오메트리 도형 크기 도형 위치 svg 속성 css 로 바꾸기',
    mdn: 'Web/CSS/r',
  },
  {
    id: 'path-d', name: 'd · path()', ko: '경로 모양을 CSS 로', cat: 'svg', lv: 3, kind: 'fn',
    easy: 'SVG path 의 모양을 정하는 d 를 CSS 에서 path("…") 로 적어요. 마우스를 올리면 모양이 바뀌는 아이콘을 CSS 만으로 만들 수 있어요.',
    pro: 'd 는 path 요소에만 듣는 CSS 속성이고, 값은 none 이나 path("SVG 경로 글") 이에요. CSS 값은 path 에 적은 d 속성보다 이겨요. 두 모양의 명령 수와 종류가 같으면 transition 과 animation 으로 사이 모양이 부드럽게 이어지고, 다르면 한 번에 바뀌어요. 크롬 52, 파이어폭스 97 부터 지원하고, 사파리는 아직 지원하지 않아서 HTML 에 적은 d 모양이 그대로 보여요.',
    tips: ['path 에 d 속성을 같이 적어 두면, 지원하지 않는 브라우저에서는 그 모양이 대신 보여요.', '사이 모양이 부드럽게 이어지려면 두 경로의 명령 수와 차례를 똑같이 맞춰요.', 'path() 안의 숫자는 그림 좌표라서 단위를 붙이지 않고, 경로 글은 따옴표로 감싸요.'],
    code: `.wave {
  fill: none;
  stroke: #3451c6;
  stroke-width: 6;
  stroke-linecap: round;
  transition: d 0.5s;
}
svg:hover .wave {
  d: path("M 20 60 Q 70 10 120 60 T 220 60");
}
.note { display: none; }
@supports not (d: path("M 0 0")) {
  .note { display: block; }
}`,
    html: `<svg width="240" height="120" viewBox="0 0 240 120">
  <path class="wave" d="M 20 60 Q 70 60 120 60 T 220 60" />
</svg>
<p>그림에 마우스를 올려 보세요.</p>
<p class="note">이 브라우저는 아직 CSS 의 d 를 지원하지 않아요.</p>`,
    syntax: 'none | path(<string>)', init: 'none', inh: false, applies: 'SVG path 요소',
    see: ['offset-path', 'fn-basic-shape', 'svg-geometry', 'transition', 'at-supports', 'html:svg'],
    kw: '디 속성 경로 패스 모양 바꾸기 모핑 morph 아이콘 변신 path 애니메이션 svg 모양 변형',
    mdn: 'Web/CSS/d',
  },
  {
    id: 'text-anchor', name: 'text-anchor · dominant-baseline', ko: 'SVG 글자 맞춤', cat: 'svg', lv: 2, kind: 'prop',
    easy: 'SVG 글자를 x, y 로 정한 점의 어느 쪽에 놓을지 정해요. middle 을 주면 글의 가운데가 그 점에 와요.',
    pro: 'text-anchor 는 가로를 맞춰서 start 는 글의 처음, middle 은 가운데, end 는 끝을 x 에 둬요. 오른쪽에서 왼쪽으로 쓰는 글에서는 start 가 오른쪽 끝이에요. 세로는 dominant-baseline 이 맞춰서, central 을 주면 글자의 세로 가운데가 y 에 와요. tspan 한 조각만 맞추거나 올리고 내릴 때는 alignment-baseline 과 baseline-shift 를 쓰고, 파이어폭스는 이 둘을 149(2026년)부터 지원해요.',
    tips: ['원이나 막대 한가운데에 글을 넣을 때는 text-anchor: middle 과 dominant-baseline: central 을 같이 줘요.', 'text-align 은 SVG 글자에 듣지 않아서 text-anchor 를 써요.', '사파리는 dominant-baseline 을 tspan 에 물려주지 않으니, 안에 tspan 이 있으면 tspan 에도 같이 적어요.'],
    demo: {
      html: svg('<path class="guide" d="M120 8V112M12 60H228"/><text class="box" x="120" y="60">오늘의 날씨</text><circle cx="120" cy="60" r="4" fill="#b3400a"/>'),
      css: '.guide { stroke: #9aa5e8; stroke-dasharray: 4 3; }\n.box { font: 700 22px system-ui, sans-serif; fill: #3451c6; }',
      base: 'dominant-baseline: central',
      prop: 'text-anchor',
      vals: [['middle', '글의 가운데가 점에 와요'], ['end', '글의 끝이 점에 와요'], ['start', '글의 처음이 점에 와요 (초깃값)']],
    },
    syntax: 'start | middle | end', init: 'start', inh: true, applies: 'SVG 글자 (text, tspan, textPath)', anim: false,
    see: ['text-align', 'vertical-align', 'paint-order', 'fill', 'html:svg'],
    kw: '텍스트 앵커 svg 글자 가운데 정렬 가운데 맞춤 세로 가운데 dominant-baseline 도미넌트 베이스라인 alignment-baseline baseline-shift 기준선 위첨자',
  },
  {
    id: 'marker-props', name: 'marker · marker-start · marker-mid · marker-end', ko: '선 꼭짓점 표시', cat: 'svg', lv: 3, kind: 'prop',
    easy: '선의 처음, 꺾이는 곳, 끝에 화살표나 점 같은 표시를 붙여요. 표시 모양은 SVG 의 marker 요소로 그려 두고 url(#이름) 으로 가리켜요.',
    pro: 'marker-start 는 처음 꼭짓점, marker-mid 는 처음과 끝을 뺀 모든 꼭짓점, marker-end 는 마지막 꼭짓점에 marker 를 그려요. marker 는 세 속성을 한 번에 같은 값으로 정하는 단축 속성이에요. 꺾은선을 그리는 path, line, polyline, polygon 에 쓰고, 물려받는 속성이라 g 에 줘도 돼요. 화살표가 선의 방향을 따라 돌게 하려면 marker 요소에 orient="auto" 를 적어요.',
    tips: ['marker 안의 모양은 기본으로 선 굵기에 맞춰 커져서, 선을 굵게 하면 화살표도 같이 커져요.', 'marker 요소는 그 자리에 그려지지 않으니 defs 안에 모아 두고 id 로 가리켜요.', 'marker-mid 는 경로의 꼭짓점마다 붙어서, 잘게 나눈 곡선에서는 표시가 아주 많아질 수 있어요.'],
    demo: {
      html: svg('<defs><marker id="dot" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4"><circle cx="5" cy="5" r="4" fill="#b3400a"/></marker><marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10Z" fill="#3451c6"/></marker></defs><polyline class="box" points="20,96 80,40 130,74 210,26"/>'),
      css: '.box { fill: none; stroke: #16205e; stroke-width: 3px; }',
      base: 'marker-start: url(#dot); marker-mid: url(#dot)',
      prop: 'marker-end',
      vals: [['url(#arrow)', '끝에 화살표'], ['url(#dot)', '끝에도 점'], ['none', '끝에는 표시 없음 (초깃값)']],
    },
    syntax: 'none | <url>', init: 'none', inh: true, applies: 'SVG 도형 (주로 path, line, polyline, polygon)', anim: false,
    parts: ['marker-start', 'marker-mid', 'marker-end'],
    see: ['stroke', 'stroke-width', 'paint-order', 'fn-url', 'html:svg'],
    kw: '마커 화살표 선 끝 화살촉 꺾은선 그래프 점 꼭짓점 표시 marker-start marker-mid marker-end orient',
    mdn: 'Web/CSS/marker',
  },
  {
    id: 'shape-rendering', name: 'shape-rendering', ko: '가장자리 다듬기', cat: 'svg', lv: 3, kind: 'prop',
    easy: '도형의 가장자리를 부드럽게 그릴지, 픽셀에 맞춰 또렷하게 그릴지 정해요. 붙어 있는 칸 사이에 실금이 보일 때 crispEdges 를 써요.',
    pro: 'auto 는 브라우저가 정하고, 보통 가장자리 픽셀을 반쯤 칠해 부드럽게 하는 앤티에일리어싱을 해요. crispEdges 는 가장자리를 픽셀에 맞춰 또렷하게 그려서 칸 사이 실금이 사라지지만, 비스듬한 선과 곡선은 계단처럼 보여요. geometricPrecision 은 모양의 정확함을, optimizeSpeed 는 그리는 빠르기를 앞세워요. 브라우저에 주는 바람이라 결과는 브라우저마다 조금씩 달라요. 물려받는 속성이에요.',
    tips: ['고해상도 화면에서는 픽셀이 작아서 계단 모양이 잘 보이지 않아요.', '표나 차트의 가는 가로세로 선이 흐릿하게 번져 보일 때도 crispEdges 를 줘요.', '글자에는 듣지 않아요. 글자는 text-rendering 이 맡아요.'],
    demo: {
      html: svg(`<g class="box" fill="#3451c6">${TILES}<circle cx="5" cy="1.4" r="0.9" fill="#ffd65a"/></g>`, '0 0 7 3.5'),
      vals: [['crispEdges', '픽셀에 맞춰 그려요. 칸 사이 실금이 없어지고 해는 계단처럼'], ['geometricPrecision', '모양을 정확하게, 가장자리를 부드럽게'], ['optimizeSpeed', '빠르게 그리기를 앞세워요'], ['auto', '브라우저가 정해요. 칸 사이에 실금이 보여요 (초깃값)']],
    },
    syntax: 'auto | optimizeSpeed | crispEdges | geometricPrecision', init: 'auto', inh: true, applies: 'SVG 도형', anim: false,
    see: ['image-rendering', 'text-rendering', 'vector-effect', 'stroke-width'],
    kw: '셰이프 렌더링 앤티앨리어싱 안티에일리어싱 계단 현상 또렷하게 선명하게 흐린 선 픽셀 맞춤 실금 틈 이음매',
  },
  {
    id: 'flood-color', name: 'flood-color · flood-opacity', ko: '필터 채움 색', cat: 'svg', lv: 3, kind: 'prop',
    easy: 'SVG 필터에서 바탕을 칠하는 feFlood 와 그림자를 만드는 feDropShadow 의 색을 정해요. CSS 로 그림자 색만 쉽게 바꿀 수 있어요.',
    pro: 'feFlood 와 feDropShadow 요소에만 들어요. flood-opacity 는 그 색의 불투명도를 0 에서 1 로 정하고, 색에 든 알파와 곱해져요. 초깃값은 flood-color 가 black, flood-opacity 가 1 이에요. 같은 꼴의 lighting-color 는 feDiffuseLighting 과 feSpecularLighting 의 빛 색을 정하고, 초깃값은 white 예요. 셋 다 물려받지 않아서 filter 요소가 아니라 안의 필터 조각에 줘요.',
    tips: ['feDropShadow 에 class 를 붙여 두면, 그 필터를 쓰는 모든 그림자의 색을 한곳에서 바꿔요.', '그림자 하나만 필요하면 SVG 필터 대신 CSS 의 filter: drop-shadow() 가 간단해요.', 'flood-opacity 를 낮추면 그림자만 옅어지고 그림은 그대로예요.'],
    demo: {
      html: svg('<defs><filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow class="box" dx="4" dy="6" stdDeviation="3"/></filter></defs><g filter="url(#shadow)"><circle cx="90" cy="54" r="30" fill="#ffd65a"/><path d="M96 100H180A18 18 0 0 0 180 64A28 28 0 0 0 128 68A16 16 0 0 0 96 100Z" fill="#fff"/></g>'),
      base: 'flood-opacity: 0.8',
      prop: 'flood-color',
      vals: [['#3451c6', '파란 그림자'], ['#b3400a', '주황 그림자'], ['rgb(0 0 0 / 0.5)', '색의 알파 0.5 와 곱해져 더 옅어요'], ['black', '검정 (초깃값)']],
    },
    syntax: '<color>', init: 'black', inh: false, applies: 'feFlood, feDropShadow', anim: true,
    see: ['filter', 'fn-drop-shadow', 'color-interpolation-filters', 'box-shadow', 'fn-url'],
    kw: '플러드 컬러 필터 색 그림자 색 feFlood feDropShadow flood-opacity lighting-color 조명 색 svg 필터 그림자 색 바꾸기',
  },
  {
    id: 'color-interpolation-filters', name: 'color-interpolation-filters · color-interpolation', ko: '필터가 색 섞는 공간', cat: 'svg', lv: 3, kind: 'prop',
    easy: 'SVG 필터가 색을 섞고 계산할 때 쓸 색 공간을 정해요. 초깃값 linearRGB 와 sRGB 는 흐림이나 그림자의 밝기가 조금 달라요.',
    pro: 'linearRGB 는 빛의 세기에 비례하는 값으로 계산해서, 밝은 색과 어두운 색이 섞인 곳이 sRGB 보다 밝게 나와요. sRGB 는 화면에 쓰는 색 값 그대로 계산해요. 필터 조각마다 따로 줄 수 있고, 물려받는 속성이라 filter 요소에 한 번 줘도 돼요. SVG 그라디언트에는 color-interpolation 이 같은 일을 하고, 초깃값은 sRGB 예요.',
    tips: ['디자인 도구에서 만든 그림자와 색이 다르게 보이면 color-interpolation-filters: sRGB 를 줘 봐요.', 'feColorMatrix 로 색을 바꾸는 필터는 색 공간에 따라 결과가 크게 달라져요.', 'CSS 의 linear-gradient() 는 이 속성 대신 in oklab 처럼 함수 안에 색 공간을 적어요.'],
    demo: {
      html: svg(`<defs><filter class="box" id="soft"><feGaussianBlur stdDeviation="4"/></filter></defs><g filter="url(#soft)">${STRIPES}</g>`),
      prop: 'color-interpolation-filters',
      vals: [['sRGB', '화면 색 그대로 섞어요. 어두운 줄이 넓어 보여요'], ['auto', '브라우저가 골라요'], ['linearRGB', '빛의 세기로 섞어요. 밝은 줄이 번져요 (초깃값)']],
    },
    syntax: 'auto | sRGB | linearRGB', init: 'linearRGB', inh: true, applies: 'SVG 필터 조각 (filter primitive)', anim: false,
    see: ['flood-color', 'filter', 'idea-color-space', 'fn-blur', 'stop-color', 'html:svg-filter'],
    kw: '색 공간 선형 linearRGB sRGB 필터 색 감마 color-interpolation 그라디언트 색 공간 흐림 밝기 컬러 인터폴레이션',
  },
  {
    id: 'transform-box', name: 'transform-box', ko: '변형 기준 상자', cat: 'svg', lv: 3, kind: 'prop',
    easy: 'transform 으로 돌리거나 키울 때 기준이 되는 상자를 정해요. SVG 도형을 제자리에서 돌리려면 fill-box 를 줘요.',
    pro: 'transform-origin 의 퍼센트와 낱말은 이 상자를 기준으로 셈해요. 초깃값 view-box 는 SVG 도형에서 가장 가까운 SVG 의 viewBox 가 기준이라, 도형을 돌리면 그림 전체의 기준점을 축으로 크게 돌아요. fill-box 는 도형을 감싼 상자, stroke-box 는 선까지 넣은 상자가 기준이에요. HTML 요소에서는 fill-box 가 content-box 로, view-box 와 stroke-box 가 border-box 로 다뤄져요.',
    tips: ['SVG 도형은 transform-origin 의 초깃값이 0 0 이라서, fill-box 와 함께 transform-origin: center 도 줘요.', '빙글빙글 도는 SVG 아이콘이 엉뚱한 곳을 축으로 돌면 먼저 transform-box 를 살펴요.', 'stroke-box 는 크롬 118(2023년), 파이어폭스 125(2024년)부터 쓸 수 있어요.'],
    demo: {
      html: svg('<rect class="ghost" x="146" y="26" width="40" height="40"/><rect class="box" x="146" y="26" width="40" height="40"/><circle cx="120" cy="60" r="3" fill="#b3400a"/>'),
      css: '.ghost { fill: none; stroke: #9aa5e8; stroke-dasharray: 4 3; }\n.box { fill: #3451c6; }',
      base: 'transform-origin: center; transform: rotate(45deg)',
      vals: [['fill-box', '도형의 가운데를 축으로 제자리에서 돌아요'], ['stroke-box', '선까지 넣은 상자가 기준이에요. 선이 없어 fill-box 와 같아요'], ['view-box', '그림 전체의 가운데(점)를 축으로 돌아 자리를 벗어나요 (초깃값)']],
    },
    syntax: 'content-box | border-box | fill-box | stroke-box | view-box', init: 'view-box', inh: false, applies: '변형할 수 있는 요소', anim: false,
    see: ['transform-origin', 'transform', 'rotate', 'animation', 'html:svg'],
    kw: '트랜스폼 박스 제자리 회전 svg 회전 중심 도는 축 회전 기준 fill-box view-box 빙글빙글 스피너 로딩 아이콘',
  },
  {
    id: 'mask-type', name: 'mask-type', ko: 'SVG 가리개 읽는 법', cat: 'svg', lv: 3, kind: 'prop',
    easy: 'SVG 의 mask 요소를 밝기로 읽을지 투명도로 읽을지 정해요. alpha 를 주면 색과 상관없이 칠한 곳은 모두 보여요.',
    pro: 'mask 요소에 주는 속성이에요. 초깃값 luminance 는 가리개 안 그림의 밝기를 써서 흰 곳은 보이고 검은 곳은 가려지며, 그 사이 밝기는 반쯤 비쳐요. alpha 는 투명도만 봐서 색이 무엇이든 칠한 곳은 보이고 빈 곳은 가려져요. 가리개를 쓰는 요소에 mask-mode 를 alpha 나 luminance 로 적으면 그 값이 mask-type 보다 앞서요.',
    tips: ['mask-image 의 그림 가리개는 기본으로 투명도를 보지만, SVG mask 요소는 기본으로 밝기를 봐요.', '아이콘 모양 그대로 가리려면 색을 신경 쓰지 않아도 되는 mask-type: alpha 가 편해요.', '물려받지 않는 속성이라 mask 요소 자체에 줘요.'],
    demo: {
      html: svg(`<defs><mask class="box" id="holes"><circle cx="50" cy="52" r="32" fill="#fff"/><circle cx="120" cy="52" r="32" fill="#3451c6"/><circle cx="190" cy="52" r="32" fill="#000"/></mask></defs><g mask="url(#holes)">${SCENE}</g><g class="ring"><circle cx="50" cy="52" r="32"/><circle cx="120" cy="52" r="32"/><circle cx="190" cy="52" r="32"/></g><g class="label"><text x="50" y="112">흰색</text><text x="120" y="112">파랑</text><text x="190" y="112">검정</text></g>`),
      css: '.ring { fill: none; stroke: #9aa5e8; stroke-dasharray: 4 3; }\n.label { font: 12px system-ui, sans-serif; fill: #5b6170; text-anchor: middle; }',
      vals: [['alpha', '투명도만 봐요. 칠한 동그라미는 색과 상관없이 다 보여요'], ['luminance', '밝기를 봐요. 흰색만 다 보이고 검정은 가려져요 (초깃값)']],
    },
    syntax: 'luminance | alpha', init: 'luminance', inh: false, applies: 'mask 요소', anim: false,
    see: ['mask', 'mask-image', 'mask-mode', 'clip-path', 'fill-rule'],
    kw: '마스크 타입 가리개 밝기 투명도 알파 마스크 루미넌스 svg mask 마스킹',
  },
  // ─── 개념 ───
  {
    id: 'idea-svg-css', name: 'SVG 와 CSS', ko: 'SVG 를 CSS 로 꾸미기', cat: 'idea', lv: 2, kind: 'idea',
    easy: 'HTML 안에 바로 쓴 SVG 는 안의 도형도 요소라서 CSS 로 색과 선을 바꿀 수 있어요. fill 과 stroke 를 쓰고, currentColor 로 글자색에 맞춰요.',
    pro: 'CSS 가 닿는 것은 HTML 에 직접 쓴 인라인 SVG 뿐이에요. img 나 background-image 로 넣은 SVG 파일은 그림 한 장처럼 다뤄져서 안의 도형을 고를 수 없어요. fill="red" 같은 표현 속성은 명시도가 0 인 스타일처럼 다뤄져서, 어떤 CSS 규칙에든 지고 style 속성에도 져요. fill="currentColor" 로 그려 두면 color 만 바꿔도 아이콘이 둘레의 글자색을 따라가요.',
    tips: ['img 로 넣은 아이콘의 색을 바꾸려면 SVG 코드를 HTML 에 바로 붙이거나 mask-image 로 칠해요.', 'use 로 불러온 아이콘은 안을 고를 수 없으니, 그릴 때 fill="currentColor" 로 그려 두고 바깥에서 color 를 바꿔요.', '아이콘의 width 와 height 를 1em 으로 두면 둘레의 글자 크기를 따라 커지고 작아져요.'],
    code: `/* 모든 circle 을 골라도 img 안의 그림까지는 닿지 않아요 */
circle {
  fill: #b3400a;
}
.icon {
  width: 64px;
  height: 64px;
  vertical-align: middle;
  color: #3451c6;
}
button:hover .icon {
  color: #4f7a5a;
}`,
    html: `<button type="button">
  <svg class="icon" viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="18" cy="18" r="10" fill="black" />
    <path d="M14 38H36A7 7 0 0 0 36 24A11 11 0 0 0 15 26A6 6 0 0 0 14 38Z"
      fill="currentColor" />
  </svg>
  흐림
</button>
<img src="weather.svg" width="96" alt="해와 구름">`,
    see: ['fill', 'stroke', 'val-currentcolor', 'html:svg', 'idea-specificity', 'mask-image'],
    kw: '인라인 svg 아이콘 색 바꾸기 svg 색 변경 currentColor 표현 속성 presentation attribute img svg css 안 먹음 use symbol 스프라이트 아이콘 꾸미기',
    mdn: 'Web/SVG/Tutorials/SVG_from_scratch/SVG_and_CSS',
  },
  {
    id: 'idea-line-draw', name: '선 그리기 효과', ko: '선이 그려지는 움직임', cat: 'idea', lv: 2, kind: 'idea',
    easy: '펜으로 그리듯 선이 처음부터 끝까지 이어지는 움직임이에요. 끊긴 선 무늬를 선 길이만큼 길게 잡고, 무늬의 시작 자리를 옮겨서 만들어요.',
    pro: 'stroke-dasharray 를 선 길이와 같게 주면 무늬가 그은 선 하나와 빈칸 하나가 돼요. stroke-dashoffset 을 선 길이에서 0 으로 줄이면 빈칸이 빠져나가며 선이 처음부터 나타나요. path 에 pathLength="1" 을 적으면 실제 길이와 상관없이 길이를 1 로 셈해서, 두 값을 1 로 맞추면 돼요. 실제 길이가 필요하면 JS 의 getTotalLength() 로 재요.',
    tips: ['다 그린 모습을 기본으로 두고 @keyframes 에는 from 만 적으면, 움직임을 꺼도 선이 다 보여요.', '움직임 줄이기를 켠 사람에게는 @media (prefers-reduced-motion: reduce) 로 움직임을 꺼요.', '실제 길이를 재서 쓸 때 끝에 조각이 조금 남으면 dasharray 를 길이보다 조금 크게 줘요.'],
    code: `.route {
  fill: none;
  stroke: #3451c6;
  stroke-width: 4;
  stroke-dasharray: 1;
  animation: draw 2.5s ease-in-out infinite alternate;
}
@keyframes draw {
  from { stroke-dashoffset: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .route { animation: none; }
}`,
    html: `<svg width="240" height="120" viewBox="0 0 240 120">
  <path class="route" pathLength="1"
    d="M 24 92 C 70 10, 110 10, 128 60 S 190 112, 216 28" />
  <circle cx="24" cy="92" r="6" fill="#b3400a" />
  <circle cx="216" cy="28" r="6" fill="#b3400a" />
</svg>
<p>서울에서 제주까지 가는 길</p>`,
    see: ['stroke-dasharray', 'at-keyframes', 'mq-prefers-reduced-motion', 'animation', 'idea-svg-css', 'path-d'],
    kw: '라인 드로잉 선 그리기 애니메이션 손글씨 효과 서명 그리기 dashoffset 애니메이션 pathLength getTotalLength 경로 그리기 로고 애니메이션 svg 애니메이션',
    mdn: 'Web/CSS/stroke-dashoffset',
  },
] satisfies CssEntry[]

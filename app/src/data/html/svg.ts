// SVG: 코드로 그리는 도형. <svg> 안에서 쓰는 태그와 속성이에요
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'svg-viewbox', name: 'viewBox', ko: '그림 안의 좌표 자', cat: 'svg', lv: 2, kind: 'attr',
    easy: 'SVG 그림 속에서 자리를 잴 자를 정해요. 화면에 보이는 크기를 바꿔도 그림이 이 자에 맞춰 통째로 커지고 작아져요.',
    pro: '왼쪽 위의 x 와 y, 너비, 높이를 차례로 띄어 적어요. 안의 도형은 이 좌표로 놓이고, width 와 height 는 그 그림을 화면에 얼마로 보여 줄지 정해요. 둘의 비율이 다르면 preserveAspectRatio 에 따라 맞추는데, 초깃값은 비율을 지키며 가운데에 다 보이게 넣는 xMidYMid meet 이에요. x 와 y 를 바꾸면 그림의 다른 곳을 비추고, 너비와 높이를 줄이면 그만큼 크게 보여요.',
    tips: ['viewBox 가 없으면 CSS 로 크기를 바꿔도 도형은 그대로이고 보이는 창만 커지거나 잘려요.', '이름의 B 는 대문자예요. SVG 파일과 JS 의 setAttribute 에서는 viewbox 라고 적으면 듣지 않아요.', '아이콘은 0 0 24 24 처럼 같은 자로 그려 두면 나란히 놓았을 때 크기가 맞아요.'],
    code: `<svg width="40" height="40" viewBox="0 0 24 24">
  <circle cx="12" cy="12" r="10" fill="#ffd65a" />
</svg>
<svg width="80" height="80" viewBox="0 0 24 24">
  <circle cx="12" cy="12" r="10" fill="#ffd65a" />
</svg>
<svg width="80" height="80" viewBox="0 0 48 48">
  <circle cx="12" cy="12" r="10" fill="#ffd65a" />
</svg>`,
    css: `svg { border: 1px solid #9aa5e8; }`,
    attrs: [['viewBox', '왼쪽 위 x, 왼쪽 위 y, 너비, 높이', '0 0 24 24'], ['width · height', '화면에 보일 크기', '80'], ['preserveAspectRatio', '비율이 다를 때 맞추는 법', 'xMidYMid meet · none']],
    see: ['svg', 'svg-preserveaspectratio', 'svg-icon', 'svg-symbol', 'css:object-fit', 'make-weather-week', 'svg-nested'],
    kw: '뷰박스 좌표계 크기 조절 반응형 아이콘 확대 축소 잘림 비율',
    mdn: 'Web/SVG/Reference/Attribute/viewBox',
  },
  {
    id: 'svg-preserveaspectratio', name: 'preserveAspectRatio', ko: '비율이 다를 때 맞추기', cat: 'svg', lv: 3, kind: 'attr',
    easy: '그림의 비율과 그림이 놓일 칸의 비율이 다를 때 어떻게 맞출지 정해요. 다 보이게 줄일지, 꽉 채우고 자를지, 그냥 늘일지 골라요.',
    pro: '맞출 자리와 맞추는 법을 띄어 적어요. 자리는 xMin, xMid, xMax 가운데 하나와 YMin, YMid, YMax 가운데 하나를 붙여 적어요. 맞추는 법은 다 보이게 줄이는 meet 과 꽉 채우고 넘치는 곳을 자르는 slice 예요. 안 적으면 xMidYMid meet 이에요. none 은 비율을 버리고 칸에 맞춰 늘여요. viewBox 가 없는 svg 에서는 아무 일도 하지 않아요. svg 말고도 image, symbol, pattern, marker 에 적을 수 있어요.',
    tips: ['배경처럼 칸을 꽉 채우려면 xMidYMid slice 를 적어요. CSS 의 object-fit: cover 와 같은 일이에요.', '가운데의 Y 는 대문자예요. xMidyMid 로 적으면 통째로 무시하고 초깃값으로 그려요.', '화면 너비에 맞춰 늘어나는 물결 띠는 none 으로 만들어요. 선 굵기까지 찌그러지면 vector-effect: non-scaling-stroke 를 더해요.'],
    code: `<svg viewBox="0 0 60 40">
  <rect width="60" height="40" fill="#bfd7ff" />
  <circle cx="30" cy="20" r="18" fill="#ffd65a" />
</svg>
<svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice">
  <rect width="60" height="40" fill="#bfd7ff" />
  <circle cx="30" cy="20" r="18" fill="#ffd65a" />
</svg>
<svg viewBox="0 0 60 40" preserveAspectRatio="none">
  <rect width="60" height="40" fill="#bfd7ff" />
  <circle cx="30" cy="20" r="18" fill="#ffd65a" />
</svg>`,
    css: `svg {
  width: 72px;
  height: 100px;
  border: 1px solid #9aa5e8;
}`,
    attrs: [['xMidYMid meet', '가운데에 두고 다 보이게 줄여요. 초깃값이에요'], ['xMidYMid slice', '가운데에 두고 꽉 채워요. 넘치는 곳은 잘려요'], ['xMinYMin meet', '왼쪽 위에 붙이고 다 보이게 줄여요'], ['xMaxYMax slice', '오른쪽 아래를 남기고 나머지를 잘라요'], ['none', '비율을 버리고 칸에 맞춰 늘여요']],
    see: ['svg-viewbox', 'svg-image', 'css:object-fit', 'css:background-size', 'css:vector-effect'],
    kw: '비율 유지 찌그러짐 꽉 채우기 여백 늘리기 정렬 cover contain',
    mdn: 'Web/SVG/Reference/Attribute/preserveAspectRatio',
  },
  {
    id: 'svg-xmlns', name: 'xmlns', ko: 'SVG 라는 이름표', cat: 'svg', lv: 3, kind: 'attr',
    easy: '이 안의 태그가 SVG 라고 알리는 이름표예요. 파일로 저장할 때는 svg 태그에 꼭 적고, HTML 안에 바로 그릴 때는 빼도 돼요.',
    pro: '값은 정해진 글자 그대로예요. 주소처럼 생겼지만 접속하지는 않고, 어느 언어의 태그인지 가리는 이름으로만 써요. 이런 이름을 이름 공간이라고 해요. HTML 을 읽을 때는 svg 태그를 만나면 브라우저가 이 이름을 저절로 붙여요. svg 파일과 data: 주소는 XML 규칙으로 읽어서 스스로 적어야 해요. 없으면 img 와 CSS 배경에서 안 나오고, 파일을 바로 열면 그림 대신 태그가 그대로 보이거나 빈 화면이 나와요.',
    tips: ['화면의 SVG 를 outerHTML 로 뽑아 파일로 저장하면 이 이름이 빠져 있어요. XMLSerializer 로 뽑으면 저절로 붙어요.', '앞의 http 를 https 로 고치지 않아요. 한 글자만 달라도 다른 이름이 돼서 그림이 안 나와요.', '옛 코드의 xmlns:xlink 는 xlink:href 때문에 있어요. xlink:href 를 href 로 바꾸면 이것도 지울 수 있어요.'],
    code: `<figure>
  <img alt="" src='data:image/svg+xml,
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <path d="M6 22 V2 L20 8 L6 14" fill="gold" stroke="navy" />
    </svg>'>
  <figcaption>xmlns 있음</figcaption>
</figure>
<figure>
  <img alt="" src='data:image/svg+xml,
    <svg viewBox="0 0 24 24">
      <path d="M6 22 V2 L20 8 L6 14" fill="gold" stroke="navy" />
    </svg>'>
  <figcaption>xmlns 없음</figcaption>
</figure>`,
    css: `figure {
  display: inline-block;
  margin: 0 4px;
  padding: 8px 12px;
  border: 1px solid #9aa5e8;
  border-radius: 8px;
  text-align: center;
}

img {
  display: block;
  width: 80px;
  height: 72px;
}`,
    attrs: [['http://www.w3.org/2000/svg', 'SVG. svg 태그에 적어요'], ['http://www.w3.org/1999/xhtml', 'HTML. svg 파일의 foreignObject 안에 넣은 HTML 에 적어요'], ['http://www.w3.org/1998/Math/MathML', '수식. math 태그에 적어요']],
    see: ['svg', 'svg-inline-vs-file', 'svg-foreignobject', 'js:svg-element', 'css:fn-url'],
    kw: '네임스페이스 이름 공간 namespace 파일 안 열림 배경 그림 안 나옴 xlink',
    mdn: 'Web/SVG/Guides/Namespaces_crash_course',
  },
  {
    id: 'svg-rect', name: '<rect>', ko: 'SVG 네모', cat: 'svg', lv: 2, kind: 'el', box: 'svg',
    easy: 'SVG 그림 안에 네모를 그려요. 왼쪽 위 꼭짓점의 자리와 너비, 높이를 숫자로 적어요.',
    pro: 'x 와 y 를 안 적으면 0 이에요. width 나 height 가 0 이면 그려지지 않아요. rx 로 모서리를 둥글리고, ry 를 안 적으면 rx 와 같은 값을 써요. 반지름은 너비와 높이의 절반까지만 커져요. x, y, width, height, rx, ry 는 CSS 속성이기도 해서 스타일시트에서 바꿀 수 있어요. 선(stroke)은 도형의 가장자리를 가운데에 두고 안팎으로 절반씩 그려져요.',
    tips: ['선이 그림 끝에서 반쯤 잘리면, 선 굵기의 절반만큼 안쪽으로 옮겨 그려요.', 'SVG 안의 태그는 끝에 / 를 적어 바로 닫아요. 빼먹으면 다음 도형이 이 네모 안에 들어가서 보이지 않아요.'],
    code: `<svg width="200" height="100" viewBox="0 0 200 100">
  <rect x="10" y="20" width="80" height="60" fill="#3451c6" />
  <rect x="110" y="20" width="80" height="60" rx="16" fill="#ffd65a" />
</svg>`,
    attrs: [['x · y', '왼쪽 위 꼭짓점의 자리', '10'], ['width · height', '너비와 높이', '80'], ['rx · ry', '모서리의 둥글기', '16'], ['fill', '안을 칠할 색', '#3451c6 · none'], ['stroke · stroke-width', '선의 색과 굵기']],
    parent: ['svg', 'svg-g'],
    see: ['svg', 'svg-circle', 'svg-polygon', 'svg-viewbox', 'css:border-radius', 'css:fill'],
    kw: '사각형 직사각형 정사각형 렉트 둥근 네모 박스 도형 그리기 rectangle',
  },
  {
    id: 'svg-circle', name: '<circle>', ko: 'SVG 동그라미', cat: 'svg', lv: 2, kind: 'el', box: 'svg',
    easy: 'SVG 그림 안에 동그라미를 그려요. 가운데 점의 자리와 반지름만 적으면 돼서 해와 달, 지도의 점, 둥근 진행 표시에 두루 써요.',
    pro: 'cx 와 cy 를 안 적으면 0 이라 그림의 왼쪽 위에 걸쳐요. r 이 0 이면 그려지지 않아요. r 을 % 로 적으면 viewBox 의 대각선을 √2 로 나눈 길이에서 재요. 정사각형이면 너비에서 재는 것과 같아요. 선은 오른쪽 끝에서 시작해 시계 방향으로 돌아요.',
    tips: ['r 은 반지름이에요. 너비가 40 인 동그라미는 r="20" 이에요.', '고리만 그리려면 fill="none" 을 적어요. 빼먹으면 안이 까맣게 칠해져요.', 'stroke-dasharray 로 둥근 진행 표시를 만들면 3시 자리부터 차올라요. 12시부터 시작하게 하려면 -90도 돌려요.'],
    code: `<svg width="220" height="110" viewBox="0 0 220 110">
  <circle cx="55" cy="55" r="46" fill="none"
    stroke="#b3400a" stroke-width="4" />
  <circle cx="55" cy="55" r="32" fill="#ffd65a" />
  <circle cx="165" cy="55" r="48" fill="#16205e" />
  <circle cx="165" cy="55" r="30" fill="#ffd65a" />
  <circle cx="178" cy="46" r="26" fill="#16205e" />
</svg>`,
    attrs: [['cx · cy', '가운데 점의 자리', '55'], ['r', '반지름', '32'], ['fill', '안을 칠할 색', '#ffd65a · none'], ['stroke · stroke-width', '선의 색과 굵기'], ['pathLength', '한 바퀴의 길이를 이 숫자로 쳐요. 진행 표시에 편해요', '100']],
    parent: ['svg', 'svg-g'],
    see: ['svg-ellipse', 'svg-rect', 'svg-path-arc', 'css:svg-geometry', 'css:stroke-dasharray', 'css:make-ring-progress'],
    kw: '원 둥근 점 반지름 써클 고리 도넛 링 해 달',
  },
  {
    id: 'svg-ellipse', name: '<ellipse>', ko: 'SVG 타원', cat: 'svg', lv: 2, kind: 'el', box: 'svg',
    easy: '납작하거나 길쭉한 동그라미를 그려요. 가로 반지름과 세로 반지름을 따로 적어서 열기구, 연못, 발밑 그림자 같은 모양을 만들어요.',
    pro: 'rx 는 가로, ry 는 세로 반지름이에요. 하나만 적으면 다른 쪽도 같은 값을 써서 동그라미가 돼요. 어느 한쪽이 0 이면 그려지지 않아요. 두 축은 늘 가로와 세로로 반듯해서, 비스듬한 타원은 transform 으로 돌려서 그려요.',
    tips: ['떠 있는 느낌을 내려면 물건 아래에 납작한 타원을 옅은 색으로 깔아요.', '기울일 때는 rotate(-20 100 48) 처럼 가운데 점까지 적어요. 각도만 적으면 그림의 왼쪽 위를 축으로 돌아 멀리 가 버려요.'],
    code: `<svg width="200" height="130" viewBox="0 0 200 130">
  <ellipse cx="100" cy="125" rx="40" ry="4" fill="#9aa5e8" />
  <path d="M74 84 L91 103 M126 84 L109 103" stroke="#16205e" />
  <ellipse cx="100" cy="48" rx="40" ry="46" fill="#3451c6" />
  <ellipse cx="100" cy="48" rx="16" ry="46" fill="#ffd65a" />
  <rect x="88" y="101" width="24" height="14" rx="3" fill="#b3400a" />
</svg>`,
    attrs: [['cx · cy', '가운데 점의 자리', '100'], ['rx', '가로 반지름', '40'], ['ry', '세로 반지름', '46'], ['fill', '안을 칠할 색', '#3451c6'], ['stroke · stroke-width', '선의 색과 굵기']],
    parent: ['svg', 'svg-g'],
    see: ['svg-circle', 'svg-transform', 'svg-path-arc', 'css:border-radius', 'css:svg-geometry'],
    kw: '길쭉한 원 납작한 원 달걀 그림자 일립스 찌그러진 동그라미 열기구',
  },
  {
    id: 'svg-line', name: '<line>', ko: '곧은 선', cat: 'svg', lv: 2, kind: 'el', box: 'svg',
    easy: '두 점을 잇는 곧은 선 하나를 그려요. 빗줄기, 시곗바늘, 그래프의 눈금처럼 짧은 선이 여럿일 때 편해요.',
    pro: '시작하는 점은 x1 과 y1, 끝나는 점은 x2 와 y2 에 적고 안 적으면 0 이에요. 선에는 안쪽이 없어서 fill 은 듣지 않고 stroke 가 있어야 보여요. 이 네 값은 CSS 속성이 아니라서 스타일시트로는 못 바꿔요. 점이 셋 이상이면 polyline 하나로 잇는 편이 이음매가 깔끔해요.',
    tips: ['선이 안 보이면 stroke 부터 봐요. 초깃값이 none 이에요.', '굵기 1 인 선이 흐려 보이면 좌표에 0.5 를 더해요. 픽셀 두 줄에 걸치던 선이 한 줄에 딱 들어가요.', 'stroke-linecap 을 round 나 square 로 바꾸면 양 끝이 굵기의 절반씩 길어져요. 길이가 딱 맞아야 하는 눈금은 butt 로 둬요.'],
    code: `<svg width="200" height="120" viewBox="0 0 200 120">
  <g fill="#9aa5e8">
    <rect x="40" y="32" width="120" height="36" rx="18" />
    <circle cx="92" cy="34" r="26" />
  </g>
  <g stroke="#3451c6" stroke-width="5" stroke-linecap="round">
    <line x1="64" y1="80" x2="58" y2="96" />
    <line x1="92" y1="80" x2="81" y2="112" />
    <line x1="120" y1="80" x2="114" y2="96" />
    <line x1="148" y1="80" x2="137" y2="112" />
  </g>
</svg>`,
    attrs: [['x1 · y1', '시작하는 점의 자리', '64'], ['x2 · y2', '끝나는 점의 자리', '96'], ['stroke', '선의 색. 꼭 적어요', '#3451c6'], ['stroke-width', '선의 굵기. 안 적으면 1', '5'], ['stroke-linecap', '선 끝의 모양', 'butt · round · square']],
    parent: ['svg', 'svg-g'],
    see: ['svg-polyline', 'svg-path-line', 'svg-marker', 'css:stroke', 'css:stroke-linecap', 'css:stroke-dasharray'],
    kw: '직선 선 긋기 라인 눈금 시곗바늘 빗줄기 구분선 안 보임',
  },
  {
    id: 'svg-polyline', name: '<polyline>', ko: '꺾은선', cat: 'svg', lv: 2, kind: 'el', box: 'svg',
    easy: '점을 차례로 이어 꺾은선을 그려요. 기온 그래프나 지나온 길처럼 꺾이는 곳이 여럿이어도 태그 하나로 끝나요.',
    pro: 'points 에 x 와 y 를 번갈아 적어요. 사이는 쉼표와 빈칸 어느 쪽으로 나눠도 돼요. 숫자가 홀수 개면 짝이 없는 마지막 하나를 버려요. 끝점과 처음 점은 이어지지 않지만 안쪽은 이은 것처럼 칠해지고, fill 의 초깃값이 검정이에요. 그래서 선만 그리려면 fill="none" 이 꼭 있어야 해요.',
    tips: ['y 는 아래로 갈수록 커져요. 기온이 높을수록 위로 보내려면 그림 높이에서 기온을 빼서 적어요.', 'points 에는 숫자만 적어요. px 나 % 를 하나라도 붙이면 선이 통째로 안 그려져요.', '뾰족하게 꺾인 곳이 창끝처럼 튀어나오면 stroke-linejoin="round" 로 둥글려요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <polyline points="20,10 20,108 230,108" fill="none" stroke="#9aa5e8" />
  <polyline points="40,84 80,62 120,70 160,30 200,48" fill="none"
    stroke="#3451c6" stroke-width="5" stroke-linejoin="round" />
  <g font-size="14" text-anchor="middle" fill="#b3400a">
    <text x="44" y="72">9도</text>
    <text x="160" y="20">21도</text>
  </g>
</svg>`,
    attrs: [['points', '이을 점들. x 와 y 를 번갈아 적어요', '40,84 80,62 120,70'], ['fill', '안쪽 색. 선만 그리려면 none', 'none'], ['stroke · stroke-width', '선의 색과 굵기'], ['stroke-linejoin', '꺾인 곳의 모양', 'miter · round · bevel']],
    parent: ['svg', 'svg-g'],
    see: ['svg-polygon', 'svg-line', 'svg-path-line', 'svg-marker', 'css:fill', 'js:svg-element'],
    kw: '그래프 차트 기온 여러 점 잇기 폴리라인 경로 지그재그 까맣게',
  },
  {
    id: 'svg-polygon', name: '<polygon>', ko: '다각형', cat: 'svg', lv: 2, kind: 'el', box: 'svg',
    easy: '점을 차례로 잇고 마지막 점을 처음 점과 저절로 이어서 닫힌 도형을 만들어요. 산, 별, 세모, 화살표처럼 모서리가 있는 모양에 써요.',
    pro: 'points 를 적는 법은 polyline 과 같고, 끝에서 처음으로 돌아가는 선이 하나 더 그려져요. 그래서 처음 점을 끝에 또 적지 않아요. 점을 잇는 차례가 곧 모양이라, 같은 점이라도 차례를 바꾸면 선이 엇갈려요. 엇갈려 겹친 곳을 칠할지 비울지는 fill-rule 이 정해요.',
    tips: ['별이나 정육각형의 점은 눈대중으로 찍지 말고 JS 의 Math.cos 과 Math.sin 으로 셈해요.', 'HTML 상자를 같은 모양으로 자르려면 CSS 의 clip-path: polygon() 을 써요. 거기서는 % 도 적을 수 있어요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <rect width="240" height="120" rx="14" fill="#bfd7ff" />
  <polygon points="8,120 90,14 172,120" fill="#3451c6" />
  <polygon points="90,14 115,46 102,40 90,52 78,40 65,46" fill="#fff" />
  <polygon points="104,120 170,52 232,120" fill="#4f7a5a" />
</svg>`,
    attrs: [['points', '꼭짓점들. x 와 y 를 번갈아 적어요', '8,120 90,14 172,120'], ['fill', '안을 칠할 색', '#3451c6'], ['stroke · stroke-width', '선의 색과 굵기'], ['fill-rule', '겹친 곳을 칠하는 법', 'nonzero · evenodd']],
    parent: ['svg', 'svg-g'],
    see: ['svg-polyline', 'svg-path', 'css:fill-rule', 'css:fn-basic-shape', 'css:make-star', 'css:make-mountain'],
    kw: '삼각형 세모 오각형 육각형 별 산 폴리곤 화살표',
  },
  {
    id: 'svg-path', name: '<path>', ko: '마음대로 그리는 선', cat: 'svg', lv: 2, kind: 'el', box: 'svg',
    easy: '곧은 선과 굽은 선을 이어 어떤 모양이든 그려요. d 에 어떻게 그릴지는 글자로, 어디에 그릴지는 숫자로 적어요. 아이콘은 거의 이 태그로 되어 있어요.',
    pro: 'M 은 자리를 옮기고, L, H, V 는 곧은 선, C, S, Q, T 는 굽은 선을 그어요. A 는 둥근 호를 긋고, Z 는 처음 자리로 돌아가 닫아요. 대문자 뒤에는 그림의 좌표를, 소문자 뒤에는 지금 자리에서 얼마나 갈지를 적어요. 한 d 안에 M 을 여러 번 쓰면 떨어진 조각을 여러 개 그려요. 조각끼리 겹치면 fill-rule 로 구멍을 낼 수 있어요. 잘못 적은 곳이 있으면 그 앞까지만 그려져요.',
    tips: ['그림이 중간에 끊기면 콘솔을 봐요. 크롬은 d 의 어느 글자에서 막혔는지 알려 줘요.', '그림 프로그램이 내보낸 d 는 소수점 아래가 길어요. 둘째 자리까지만 남겨도 눈에는 똑같고 파일은 작아져요.', '동그라미나 네모로 되는 모양은 circle 과 rect 로 그려요. 나중에 숫자만 보고 고칠 수 있어요.'],
    code: `<svg width="160" height="130" viewBox="0 0 160 130">
  <path fill="#3451c6" d="M15 72 A65 60 0 0 1 145 72
    Q129 58 112 72 Q96 58 80 72 Q64 58 48 72 Q31 58 15 72 Z" />
  <path fill="#ffd65a" d="M48 72 Q50 30 80 12 Q110 30 112 72
    Q96 58 80 72 Q64 58 48 72 Z" />
  <path d="M80 12 V5 M80 68 V112 A9 9 0 0 1 62 112" fill="none"
    stroke="#b3400a" stroke-width="5" stroke-linecap="round" />
</svg>`,
    attrs: [['d', '그리는 법과 자리', 'M15 72 L80 12 L145 72 Z'], ['fill', '안쪽 색. 선만 그리려면 none', '#3451c6 · none'], ['stroke · stroke-width', '선의 색과 굵기'], ['fill-rule', '겹친 조각으로 구멍을 낼 때', 'evenodd'], ['pathLength', '선의 길이를 이 숫자로 쳐요', '100']],
    parent: ['svg', 'svg-g', 'svg-symbol'],
    see: ['svg-path-line', 'svg-path-curve', 'svg-path-arc', 'css:path-d', 'css:idea-line-draw', 'js:path2d'],
    kw: '패스 경로 아이콘 자유 곡선 모양 그리기 붓 펜 우산',
  },
  {
    id: 'svg-path-line', name: 'd 의 M · L · H · V · Z', ko: '옮기기와 곧은 선', cat: 'svg', lv: 2, kind: 'idea',
    easy: 'path 의 d 에서 곧은 선을 맡은 글자 다섯이에요. M 으로 붓을 옮기고, L 과 H 와 V 로 긋고, Z 로 처음 자리에 돌아가 닫아요.',
    pro: 'd 는 늘 M 으로 시작해요. 같은 글자가 이어지면 다시 적지 않아도 되고, M 뒤에 점을 더 적으면 L 로 봐요. 소문자 l, h, v 는 지금 자리에서 잰 거리예요. Z 는 처음 자리로 선을 긋고 끝과 처음을 한 모서리로 이어요. L 로 처음 자리에 돌아오면 이어지지 않아서, 선이 굵으면 모서리가 파여 보여요. Z 뒤에는 새 조각이 시작돼요.',
    tips: ['첫 점만 M 으로 적고 나머지를 소문자로 적으면, 첫 점 하나만 고쳐서 통째로 옮길 수 있어요.', '짧게 줄인 d 에는 l10-5 처럼 붙여 쓴 숫자가 자주 나와요. 빼기 기호가 숫자를 나눠 줘서 10 과 -5 로 읽혀요.', 'Z 가 없어도 안은 닫힌 것처럼 칠해져요. 테두리를 두를 때만 다르게 보여요.'],
    code: `<svg width="210" height="130" viewBox="0 0 210 130">
  <marker id="dot" overflow="visible">
    <circle r="1.2" fill="#b3400a" />
  </marker>
  <path d="M35 30 H140 L175 55 L140 80 H35 Z" fill="#ffd65a"
    stroke="#3451c6" stroke-width="4"
    marker-start="url(#dot)" marker-mid="url(#dot)" />
  <path d="M85 82 V126" stroke="#3451c6" stroke-width="8" />
  <g font-size="15" font-weight="bold">
    <text x="18" y="24">M</text>
    <text x="134" y="22">H</text>
    <text x="184" y="60">L</text>
    <text x="14" y="60">Z</text>
    <text x="96" y="120">V</text>
  </g>
</svg>`,
    attrs: [['d 의 M', '선을 긋지 않고 그 자리로 옮겨요', 'M35 30'], ['d 의 L', '그 자리까지 곧은 선을 그어요', 'L175 55'], ['d 의 H', '옆으로 그어요. x 만 적어요', 'H140'], ['d 의 V', '위아래로 그어요. y 만 적어요', 'V126'], ['d 의 Z', '처음 자리로 돌아가 닫아요. 숫자가 없어요', 'Z']],
    see: ['svg-path', 'svg-path-curve', 'svg-polyline', 'svg-marker', 'css:path-d', 'js:canvas-path'],
    kw: '직선 경로 명령 절대 좌표 상대 좌표 소문자 대문자 닫기 표지판',
    mdn: 'Web/SVG/Reference/Attribute/d',
  },
  {
    id: 'svg-path-curve', name: 'd 의 C · Q · S · T', ko: '굽은 선과 조절점', cat: 'svg', lv: 3, kind: 'idea',
    easy: 'path 의 d 에서 굽은 선을 맡은 글자 넷이에요. 선 밖에 둔 조절점이 선을 끌어당겨 휘게 해요. 물결, 언덕, 꽃잎 같은 모양에 써요.',
    pro: 'C 는 조절점 둘과 끝점, Q 는 조절점 하나와 끝점을 적어요. S 와 T 는 앞 곡선의 조절점을 이음매 반대쪽으로 뒤집어 저절로 써서, 이음매가 꺾이지 않아요. S 는 앞에 C 나 S 가, T 는 앞에 Q 나 T 가 있어야 해요. 없으면 지금 자리를 조절점으로 써서, 혼자 쓴 T 는 곧은 선이 돼요. 이런 선을 베지에 곡선이라고 해요.',
    tips: ['선은 조절점에 닿지 않아요. Q 하나로 그린 언덕의 꼭대기는 조절점까지 높이의 딱 절반이에요.', '두 곡선을 매끄럽게 이으려면 이음매와 앞뒤 조절점을 한 줄에 놓아요. S 와 T 는 저절로 그렇게 돼요.', 'T 만 이어 만든 물결은 첫 조절점을 고치면 끝까지 다 바뀌어요.'],
    code: `<svg width="250" height="124" viewBox="0 0 250 124">
  <marker id="dot" overflow="visible"><circle r="2.2" fill="#b3400a" /></marker>
  <g fill="none" stroke="#9aa5e8" stroke-width="2" stroke-dasharray="4 4"
    marker-start="url(#dot)" marker-mid="url(#dot)" marker-end="url(#dot)">
    <path d="M12 62 V8 M62 62 V8 M62 62 V116 M112 62 V116" />
    <path d="M138 62 L163 8 L188 62 L213 116 L238 62" />
  </g>
  <g fill="none" stroke="#3451c6" stroke-width="5">
    <path d="M12 62 C12 8 62 8 62 62 S112 116 112 62" />
    <path d="M138 62 Q163 8 188 62 T238 62" />
  </g>
  <text x="32" y="60">C</text>
  <text x="82" y="76">S</text>
  <text x="157" y="60">Q</text>
  <text x="208" y="76">T</text>
</svg>`,
    attrs: [['d 의 C', '조절점 둘과 끝점을 적어요', 'C12 8 62 8 62 62'], ['d 의 S', 'C 를 이어요. 둘째 조절점과 끝점만 적어요', 'S112 116 112 62'], ['d 의 Q', '조절점 하나와 끝점을 적어요', 'Q163 8 188 62'], ['d 의 T', 'Q 를 이어요. 끝점만 적어요', 'T238 62']],
    see: ['svg-path', 'svg-path-arc', 'svg-path-line', 'css:make-waves', 'css:fn-cubic-bezier', 'js:canvas-curve'],
    kw: '베지어 곡선 커브 핸들 물결 웨이브 언덕 부드러운 선 bezier',
    mdn: 'Web/SVG/Tutorials/SVG_from_scratch/Paths',
  },
  {
    id: 'svg-path-arc', name: 'd 의 A', ko: '둥근 호 그리기', cat: 'svg', lv: 3, kind: 'idea',
    easy: 'path 의 d 에서 동그라미나 타원의 한 조각을 그려요. 두 점과 반지름이 같아도 가는 길이 네 가지라, 0 과 1 두 개로 하나를 골라요.',
    pro: 'A 뒤에 가로 반지름, 세로 반지름, 기울기, 큰 호, 방향, 끝점의 x 와 y 를 적어요. 큰 호가 1 이면 반 바퀴보다 긴 쪽으로, 방향이 1 이면 시계 방향으로 가요. 반지름이 두 점을 잇기에 모자라면 닿을 때까지 저절로 커져요. 반지름이 0 이면 곧은 선이 되고, 끝점이 시작점과 같으면 아무것도 그려지지 않아요.',
    tips: ['한 바퀴는 A 하나로 못 그려요. 반 바퀴씩 둘로 나눠 적어요.', '원그래프에서 반이 넘는 조각만 이상하게 나오면 그 조각의 큰 호를 1 로 바꿔요.', '적은 반지름보다 호가 크게 나오면 두 점이 지름보다 멀리 떨어진 거예요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <path d="M120 15 V105" stroke="#9aa5e8" stroke-dasharray="4 4" />
  <g fill="none" stroke-width="5">
    <path d="M120 15 A50 50 0 1 0 120 105" stroke="#3451c6" />
    <path d="M120 15 A50 50 0 0 0 120 105" stroke="#b3400a" />
    <path d="M120 15 A50 50 0 0 1 120 105" stroke="#4f7a5a" />
    <path d="M120 15 A50 50 0 1 1 120 105" stroke="#e0a800" />
  </g>
  <circle cx="120" cy="15" r="6" />
  <circle cx="120" cy="105" r="6" />
  <g font-size="13" text-anchor="middle">
    <text x="70" y="65">1 0</text>
    <text x="105" y="65">0 0</text>
    <text x="135" y="65">0 1</text>
    <text x="170" y="65">1 1</text>
  </g>
</svg>`,
    attrs: [['d 의 A', '반지름 둘, 기울기, 큰 호, 방향, 끝점', 'A50 50 0 1 1 120 105'], ['큰 호', '0 은 짧은 길, 1 은 긴 길', '0 · 1'], ['방향', '0 은 시계 반대 방향, 1 은 시계 방향', '0 · 1'], ['기울기', '타원을 돌릴 각도. 동그라미면 0 을 적어요', '0']],
    see: ['svg-path', 'svg-path-curve', 'svg-circle', 'css:make-pie', 'js:canvas-arc'],
    kw: '원호 부채꼴 원그래프 파이 조각 게이지 반원 도넛 아크',
    mdn: 'Web/SVG/Tutorials/SVG_from_scratch/Paths',
  },
  {
    id: 'svg-text', name: '<text>', ko: '그림 속 글자', cat: 'svg', lv: 2, kind: 'el', box: 'svg',
    easy: 'SVG 그림 안에 글자를 적어요. 그림을 키우면 글자도 같이 커지고, 사진 속 글자와 달리 긁어서 복사하거나 찾을 수 있어요.',
    pro: 'x 와 y 는 글자의 왼쪽 위가 아니라 글자가 올라서는 기준선의 시작점이에요. y 를 안 적으면 0 이라 글자가 그림 위로 나가 버려요. 글자색은 color 가 아니라 fill 로 칠하고, stroke 로 테두리도 그려요. 글이 길어도 저절로 줄이 바뀌지 않아요. 이어진 빈칸은 하나로 합쳐지고, 코드에서 줄을 바꿔도 한 줄로 이어져요. 글자 크기도 그림의 좌표로 재서 viewBox 에 맞춰 커지고 작아져요.',
    tips: ['글자가 안 보이면 y 부터 봐요. 적어도 글자 크기만큼은 내려와야 다 보여요.', '가운데에 놓으려면 x 를 한가운데로 잡고 text-anchor="middle" 을 적어요. 위아래까지 맞추려면 dominant-baseline="central" 도 적어요.', '휴대폰에서 그림이 줄면 글자도 같이 작아져요. 꼭 읽어야 하는 글은 그림 밖에 HTML 로도 적어요.'],
    code: `<svg width="230" height="120" viewBox="0 0 230 120">
  <path d="M0 58 H230" stroke="#9aa5e8" stroke-dasharray="4 4" />
  <text x="18" y="58" font-size="40" font-weight="bold"
    fill="#3451c6">제주 18도</text>
  <circle cx="18" cy="58" r="5" fill="#b3400a" />
  <text x="115" y="106" font-size="34" font-weight="bold"
    text-anchor="middle" fill="#ffd65a" stroke="#b3400a">맑음</text>
</svg>`,
    attrs: [['x · y', '기준선이 시작하는 자리', '18 · 58'], ['text-anchor', '그 자리에 맞출 쪽', 'start · middle · end'], ['font-size · font-weight', '글자 크기와 굵기', '40 · bold'], ['fill · stroke', '글자색과 테두리색', '#3451c6'], ['textLength', '글 전체를 이 길이에 맞춰 벌리거나 좁혀요', '200']],
    parent: ['svg', 'svg-g', 'svg-a'], child: ['svg-tspan', 'svg-textpath'],
    see: ['svg-tspan', 'svg-textpath', 'svg-foreignobject', 'css:text-anchor', 'css:paint-order', 'js:canvas-text', 'svg-switch'],
    kw: '텍스트 글씨 넣기 문구 라벨 이름표 안 보임 가운데 정렬 외곽선',
  },
  {
    id: 'svg-tspan', name: '<tspan>', ko: '글자 조각과 줄 바꾸기', cat: 'svg', lv: 3, kind: 'el', box: 'svg',
    easy: 'text 안에서 글자 몇 개만 색이나 굵기를 다르게 해요. SVG 글자는 줄이 저절로 바뀌지 않아서, 여러 줄로 나눌 때도 써요.',
    pro: 'x 나 y 를 안 적으면 앞 글자 바로 뒤에 이어져요. 줄을 바꾸려면 첫 줄과 같은 x 를 적고 dy 로 한 줄만큼 내려요. text-anchor 는 x 나 y 를 새로 적은 조각마다 따로 맞춰요. 그래서 가운데로 모은 여러 줄도 줄마다 가운데에 와요. dy 로 옮긴 높이는 조각이 끝난 뒤의 글자에도 그대로 남아요. tspan 에는 transform 이 듣지 않아요.',
    tips: ['dy 를 1.5em 처럼 em 으로 적으면 글자 크기를 바꿔도 줄 사이가 같이 맞아요.', '작은 글자를 dy="-8" 로 올렸으면 다음 조각에서 dy="8" 로 도로 내려요. 안 그러면 뒤가 모두 떠 있어요.', '글이 자주 바뀌면 손으로 줄을 나누지 말고 foreignObject 에 HTML 로 넣어요.'],
    code: `<svg width="230" height="110" viewBox="0 0 230 110">
  <rect width="230" height="110" rx="14" fill="#16205e" />
  <text font-size="22" text-anchor="middle" fill="#fff">
    <tspan x="115" y="48">
      내일은 <tspan fill="#ffd65a" font-weight="bold">비</tspan>가 와요.
    </tspan>
    <tspan x="115" dy="1.5em" font-size="18">우산을 챙겨요.</tspan>
  </text>
</svg>`,
    attrs: [['x', '줄이 시작하는 자리. 줄을 바꿀 때 적어요', '115'], ['dy', '지금 높이에서 더 내릴 거리', '1.5em'], ['dx', '지금 자리에서 옆으로 더 갈 거리', '6'], ['fill · font-weight', '이 조각만의 색과 굵기', '#ffd65a · bold'], ['baseline-shift', '위첨자와 아래첨자로 올리고 내려요', 'super · sub']],
    parent: ['svg-text', 'svg-textpath'],
    see: ['svg-text', 'svg-foreignobject', 'svg-textpath', 'span', 'css:text-anchor'],
    kw: '티스팬 줄바꿈 여러 줄 부분 색 강조 위첨자 아래첨자 줄 안 바뀜',
  },
  {
    id: 'svg-textpath', name: '<textPath>', ko: '선을 따라 휘는 글자', cat: 'svg', lv: 3, kind: 'el', box: 'svg',
    easy: '글자를 미리 그려 둔 선 위에 얹어요. 둥근 배지, 언덕이나 물결을 따라 흐르는 글을 만들 때 써요.',
    pro: 'text 안에 넣고 href 에 따라갈 path 의 id 를 적어요. 글자는 선을 그린 방향으로 놓여요. 어디부터 시작할지는 startOffset 에 길이나 % 로 적어요. 선보다 글이 길면 넘친 글자는 그려지지 않아요. 크롬과 사파리는 path 만 따라갈 수 있고 circle 같은 기본 도형은 안 돼요. 그래서 둥근 글도 path 로 원을 그려 만들어요.',
    tips: ['글자가 뒤집혀 안쪽에 놓이면 선을 반대로 그려요. 글자는 늘 가는 방향의 왼쪽에 서요.', '가운데에 맞추려면 startOffset="50%" 와 text-anchor="middle" 을 같이 적어요.', '선은 안 보이고 글자만 휘게 하려면 path 를 defs 에 담아 둬요.'],
    code: `<svg width="250" height="120" viewBox="0 0 250 120">
  <path id="hill" d="M22 98 C62 14 150 14 186 70 S222 108 246 78"
    fill="none" stroke="#9aa5e8" stroke-width="3" />
  <text font-size="19" font-weight="bold" fill="#3451c6" dy="-7">
    <textPath href="#hill">언덕을 넘어 바다로 걸어요</textPath>
  </text>
</svg>`,
    attrs: [['href', '따라갈 path 의 id. 앞에 # 을 붙여요', '#hill'], ['startOffset', '글이 시작할 자리', '30 · 50%'], ['text-anchor', '그 자리에 맞출 쪽', 'start · middle · end'], ['dy', '선에서 띄울 거리. text 에 적고, 빼기 값이면 선 위로 떠요', '-7']],
    parent: ['svg-text'], child: ['svg-tspan'],
    see: ['svg-text', 'svg-path', 'svg-path-curve', 'svg-defs', 'css:offset-path', 'css:text-anchor'],
    kw: '곡선 글자 휘어진 글씨 둥근 텍스트 원형 글자 배지 물결 로고',
  },
  {
    id: 'svg-g', name: '<g>', ko: '도형 묶음', cat: 'svg', lv: 2, kind: 'el', box: 'svg',
    easy: '도형 여럿을 하나로 묶어요. 색이나 선 굵기를 한 번만 적어 다 같이 칠하고, 통째로 옮기거나 돌릴 때 써요.',
    pro: '묶음은 스스로 아무것도 그리지 않아요. g 에 적은 fill 과 stroke 는 안의 도형이 물려받아요. 도형에 직접 적은 값이 있으면 그쪽이 이겨요. x, y, width, height 가 없어서 옮길 때는 transform 을 써요. 겹겹이 묶으면 바깥 묶음의 transform 이 안의 것에 이어서 걸려요. opacity 는 물려주지 않고 묶음을 한 장으로 합친 뒤 흐리게 해요.',
    tips: ['겹친 도형을 같이 흐리게 할 때는 g 에 opacity 를 적어요. 도형마다 적으면 겹친 곳만 진해 보여요.', '누르는 일도 g 에 한 번만 달면 돼요. 안의 어느 도형을 눌러도 g 까지 올라와요.', '부분마다 g 로 묶고 class 를 붙여 두면 CSS 와 JS 로 그 부분만 움직이기 쉬워요.'],
    code: `<svg width="240" height="116" viewBox="0 0 240 116">
  <g fill="#3451c6">
    <polygon points="14,80 96,80 82,104 28,104" />
    <polygon points="52,10 52,72 18,72" />
    <polygon points="60,22 60,72 90,72" />
  </g>
  <g fill="#b3400a" transform="translate(120 18) rotate(-12)">
    <polygon points="14,80 96,80 82,104 28,104" />
    <polygon points="52,10 52,72 18,72" />
    <polygon points="60,22 60,72 90,72" />
  </g>
</svg>`,
    attrs: [['fill · stroke', '안의 도형이 물려받을 색', '#3451c6'], ['transform', '묶음을 통째로 옮기고 돌리고 키우기', 'translate(120 18)'], ['opacity', '묶음을 한 장처럼 흐리게', '0.5'], ['id · class', 'CSS 와 JS 에서 부를 이름']],
    parent: ['svg', 'svg-g', 'svg-defs'], child: ['svg-path', 'svg-rect', 'svg-circle', 'svg-text'],
    see: ['svg-transform', 'svg-defs', 'svg-use', 'div', 'css:transform', 'css:idea-inheritance'],
    kw: '그룹 묶기 이동 한꺼번에 색 레이어 배 group',
  },
  {
    id: 'svg-defs', name: '<defs>', ko: '나중에 쓸 것 담기', cat: 'svg', lv: 3, kind: 'el', box: 'svg',
    easy: '바로 그리지 않고 나중에 불러 쓸 도형, 그라디언트, 무늬를 담아 둬요. 같은 것을 여러 번 그릴 때 한 번만 적으면 돼요.',
    pro: '안에 든 것은 화면에 그려지지 않고 id 로 불러야 나와요. 도형은 use 로 꺼내고, 그라디언트와 무늬는 fill="url(#이름)" 처럼 적어요. 그라디언트, pattern, clipPath, mask, marker, symbol 은 defs 밖에 둬도 그려지지 않아요. 그래도 모아 두면 찾기 쉬워요. id 는 SVG 하나가 아니라 페이지 전체에서 하나뿐이어야 해요.',
    tips: ['아이콘 여럿을 한 페이지에 붙여 넣으면 같은 id 가 생기기 쉬워요. 먼저 나온 것만 쓰여서 색이 뒤바뀌니 이름을 다르게 지어요.', '모아 둔 svg 를 display: none 으로 숨기면 그라디언트와 무늬가 안 나와요. width="0" height="0" 으로 숨겨요.', '색이 안 칠해지면 이름의 철자와 # 을 봐요. 없는 이름을 부르면 오류 없이 투명해져요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <defs>
    <path id="star" d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4 Z" />
  </defs>
  <rect width="240" height="120" rx="14" fill="#16205e" />
  <g fill="#ffd65a">
    <use href="#star" x="40" y="36" />
    <use href="#star" x="94" y="84" />
    <use href="#star" x="144" y="30" />
    <use href="#star" x="200" y="74" />
  </g>
</svg>`,
    attrs: [['href="#이름"', 'use 에 적어 도형을 꺼내요', '#star'], ['fill="url(#이름)"', '그라디언트와 무늬로 칠해요', 'url(#sky)'], ['clip-path="url(#이름)"', '담아 둔 모양대로 잘라요', 'url(#window)'], ['marker-end="url(#이름)"', '선 끝에 화살촉을 달아요', 'url(#arrow)']],
    parent: ['svg'], child: ['svg-lineargradient', 'svg-pattern', 'svg-clippath', 'svg-symbol'],
    see: ['svg-use', 'svg-symbol', 'svg-lineargradient', 'svg-pattern', 'template', 'css:fn-url'],
    kw: '정의 재사용 모아 두기 숨겨 두기 참조 별 색 안 나옴 definitions',
  },
  {
    id: 'svg-symbol', name: '<symbol>', ko: '아이콘 틀', cat: 'svg', lv: 3, kind: 'el', box: 'svg',
    easy: '아이콘 하나를 제 좌표까지 갖춘 틀로 담아 둬요. 화면에는 안 보이고, use 로 꺼낼 때마다 원하는 크기로 그려져요.',
    pro: 'g 와 달리 제 viewBox 를 가져서 use 의 width 와 height 에 맞춰 커지고 작아져요. 크기를 안 적고 꺼내면 그림을 꽉 채울 만큼 커져요. 스스로 그려지지 않으니 defs 에 넣지 않아도 돼요. viewBox 밖으로 나간 곳은 잘려요.',
    tips: ['여러 페이지에서 쓰는 아이콘은 symbol 만 모은 파일에 둬요. 꺼낼 때는 use 에 href="icons.svg#sun" 처럼 적어요.', '굵은 선이 가장자리에서 잘리면 viewBox 를 선 굵기만큼 넓게 잡아요.', 'use 에 크기를 적어도 그대로면 symbol 에 viewBox 를 빼먹은 거예요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <symbol id="sun" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="5.5" fill="#ffd65a" />
    <path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2 2M17.8 17.8l2 2
      M4.2 19.8l2-2M17.8 6.2l2-2" stroke="#b3400a" stroke-width="2" />
  </symbol>
  <symbol id="cloud" viewBox="0 0 24 24">
    <path fill="#9aa5e8"
      d="M7 19a5 5 0 0 1 0-10a6 6 0 0 1 11 1a4.5 4.5 0 0 1 0 9Z" />
  </symbol>
  <use href="#sun" x="4" y="8" width="104" height="104" />
  <use href="#cloud" x="116" y="30" width="60" height="60" />
  <use href="#sun" x="188" y="38" width="44" height="44" />
</svg>`,
    attrs: [['id', 'use 로 부를 이름', 'sun'], ['viewBox', '이 아이콘만의 좌표', '0 0 24 24'], ['preserveAspectRatio', '꺼낸 칸과 비율이 다를 때 맞추는 법', 'xMidYMid meet']],
    parent: ['svg', 'svg-defs'], child: ['svg-path', 'svg-circle', 'svg-g'],
    see: ['svg-use', 'svg-icon', 'svg-viewbox', 'svg-defs', 'css:make-btn-icon', 'svg-view'],
    kw: '스프라이트 아이콘 모음 심볼 템플릿 재사용 sprite 해 구름',
  },
  {
    id: 'svg-use', name: '<use>', ko: '담아 둔 것 꺼내기', cat: 'svg', lv: 2, kind: 'el', box: 'svg',
    easy: '담아 둔 도형이나 아이콘을 원하는 자리에 그려요. 같은 것을 여러 번 꺼낼 수 있고, 원본을 고치면 꺼낸 곳이 모두 따라 바뀌어요.',
    pro: 'href 에 # 과 원본의 id 를 적어요. x 와 y 만큼 원본을 옮겨 그려요. width 와 height 는 symbol 이나 svg 를 꺼낼 때만 들어요. 색은 원본에 적힌 것이 이겨요. 곳마다 다르게 칠하려면 원본의 fill 을 비우고 use 에 적어 물려줘요. 꺼낸 그림은 문서와 따로 있는 섀도 트리에 들어가요. 그래서 use path 같은 선택자나 querySelector 로는 잡히지 않아요.',
    tips: ['두 가지 색을 따로 바꾸려면 원본의 한쪽은 비우고 한쪽은 fill="currentColor" 로 그려요. use 에 fill 과 color 를 따로 줄 수 있어요.', '다른 파일의 것을 꺼낼 때는 같은 사이트의 파일만 돼요. 서버 없이 내 컴퓨터에서 바로 연 페이지에서는 브라우저가 막아요.', '옛 코드의 xlink:href 는 href 로 바꿔도 돼요. 지금 브라우저는 모두 알아들어요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <defs>
    <path id="tree" d="M24 0 L48 60 H29 V78 H19 V60 H0 Z" />
  </defs>
  <use href="#tree" x="8" y="34" fill="#4f7a5a" />
  <use href="#tree" x="64" y="14" fill="#ffd65a" />
  <use href="#tree" x="124" y="36" fill="#b3400a" />
  <use href="#tree" x="182" y="20" fill="#4f7a5a" />
</svg>`,
    attrs: [['href', '꺼낼 것의 id. 앞에 # 을 붙여요', '#tree · icons.svg#sun'], ['x · y', '원본에서 옮길 거리', '64 · 14'], ['width · height', 'symbol 을 꺼낼 때의 크기', '48'], ['fill · stroke', '원본에 색이 없을 때 물려줄 색', '#ffd65a'], ['transform', '꺼낸 것만 돌리고 키우기', 'scale(2)']],
    parent: ['svg', 'svg-g', 'svg-clippath'],
    see: ['svg-symbol', 'svg-defs', 'svg-icon', 'svg-g', 'template', 'css:val-currentcolor'],
    kw: '재사용 복사 되풀이 아이콘 꺼내기 색 안 바뀜 xlink 나무 숲',
  },
  {
    id: 'svg-image', name: '<image>', ko: '그림 파일 넣기', cat: 'svg', lv: 3, kind: 'el', box: 'svg',
    easy: 'SVG 그림 안에 사진이나 다른 SVG 파일을 넣어요. 사진 위에 선과 글자를 겹치거나, 사진을 원하는 모양으로 자를 때 써요.',
    pro: 'HTML 의 img 와 하는 일은 같지만 이름이 image 예요. 주소도 src 가 아니라 href 에 적어요. 크기를 안 적으면 파일의 크기 그대로, 하나만 적으면 비율에 맞춰 그려요. 칸과 사진의 비율이 다르면 다 보이게 줄여 가운데에 놓아요. 꽉 채우려면 preserveAspectRatio 를 xMidYMid slice 로 적어요. 파일을 통째로 넣는 것이라 그 안의 도형을 CSS 로 고칠 수는 없어요.',
    tips: ['svg 안에 img 를 적으면 svg 가 그 자리에서 닫혀 버려요. 뒤에 적은 도형까지 사라지면 이것부터 의심해요.', 'image 가 든 SVG 파일을 img 로 부르면 안의 사진이 안 나와요. 사진을 data: 주소로 바꿔 파일에 담아야 해요.', 'alt 가 없어요. 사진에 뜻이 있으면 svg 에 role="img" 와 aria-label 을 적어요.'],
    code: `<svg width="200" height="130" viewBox="0 0 200 130">
  <g transform="rotate(-4 100 65)">
    <rect x="30" y="8" width="140" height="114" fill="#fff" stroke="#9aa5e8" />
    <image href="mountain.svg" x="40" y="16" width="120" height="75" />
    <text x="100" y="112" font-size="16" text-anchor="middle">제주 여행</text>
  </g>
</svg>`,
    attrs: [['href', '그림 파일의 주소', 'mountain.svg'], ['x · y', '왼쪽 위 자리', '40 · 16'], ['width · height', '그릴 칸의 크기', '120 · 75'], ['preserveAspectRatio', '칸과 비율이 다를 때 맞추는 법', 'xMidYMid slice'], ['crossorigin', '다른 사이트의 그림을 허락받아 불러요', 'anonymous']],
    parent: ['svg', 'svg-g', 'svg-pattern'],
    see: ['img', 'svg-clippath', 'svg-preserveaspectratio', 'svg-inline-vs-file', 'js:canvas-draw-image'],
    kw: '사진 넣기 이미지 겹치기 폴라로이드 안 나옴 사라짐 png jpg',
  },
  {
    id: 'svg-foreignobject', name: '<foreignObject>', ko: 'SVG 안의 HTML 칸', cat: 'svg', lv: 3, kind: 'el', box: 'svg',
    easy: 'SVG 그림 안에 HTML 을 넣을 칸을 만들어요. 줄이 저절로 바뀌는 긴 글이나 입력 칸을 그림 속에 놓을 때 써요.',
    pro: 'width 와 height 를 꼭 적어요. 안 적으면 칸이 0 이라 아무것도 안 보이고, 칸을 넘친 내용은 잘려요. 안의 HTML 에는 CSS 를 평소처럼 쓸 수 있어요. 그림을 키우거나 돌리면 안의 글도 함께 커지고 돌아가요. HTML 문서에서는 태그를 그냥 적으면 돼요. svg 파일에서는 맨 바깥 HTML 태그에 XHTML 의 xmlns 를 적어야 해요.',
    tips: ['안에 도형을 또 그리려면 svg 태그부터 새로 열어요. path 만 적으면 HTML 로 읽어서 안 보여요.', '브라우저가 아닌 그림 프로그램에서는 이 칸이 안 보일 수 있어요. 밖으로 내보낼 그림이면 text 와 tspan 으로 적어요.', 'svg 파일과 JS 의 createElementNS 에서는 이름의 O 를 꼭 대문자로 적어요. HTML 안에서만 브라우저가 고쳐 줘요.'],
    code: `<svg width="240" height="124" viewBox="0 0 240 124">
  <rect x="1" y="1" width="238" height="122" rx="8"
    fill="#fff" stroke="#9aa5e8" />
  <foreignObject x="14" y="12" width="122" height="102">
    <p>봄에게. 제주는 지금 <b>맑음</b>이에요. 바다를 따라 오래 걸었어요.</p>
  </foreignObject>
  <rect x="178" y="14" width="46" height="40" fill="#bfd7ff" />
  <circle cx="201" cy="34" r="12" fill="#ffd65a" />
  <path d="M152 78 H224 M152 98 H224" stroke="#9aa5e8" />
</svg>`,
    css: `p {
  margin: 0;
  font-size: 15px;
  line-height: 1.6;
}`,
    attrs: [['x · y', '칸의 왼쪽 위 자리', '14 · 12'], ['width · height', '칸의 크기. 꼭 적어요', '122 · 102']],
    parent: ['svg', 'svg-g'], child: ['p', 'div', 'input'],
    see: ['svg-text', 'svg-tspan', 'svg-xmlns', 'svg-image', 'js:canvas-draw-image'],
    kw: '줄바꿈 긴 글 자동 줄 바꿈 입력 칸 넣기 엽서 html 섞기',
  },
  {
    id: 'svg-a', name: '<a>', ko: 'SVG 속 링크', cat: 'svg', lv: 3, kind: 'el', box: 'svg',
    easy: '그림의 한 부분만 링크로 만들어요. 노선도의 역이나 지도의 도시, 도표의 막대를 눌러 다른 페이지로 갈 때 써요.',
    pro: 'HTML 의 a 와 이름이 같고 href, target, rel 도 똑같이 적어요. 여러 도형을 감싸면 한 링크로 움직이고, 칠해진 곳만 눌려요. fill="none" 인 도형은 테두리만 눌려요. 키보드로도 초점이 가고 Enter 로 열려요. a 안에는 다른 a 를 넣지 않아요.',
    tips: ['색과 밑줄이 저절로 붙지 않아서 링크인 줄 모르기 쉬워요. 밑줄을 긋고 :hover 와 :focus-visible 에서 색을 바꿔요.', '작은 점은 누르기 어려워요. fill="transparent" 인 큰 동그라미를 같이 넣으면 누르는 자리가 넓어져요.', '도형만 든 링크에는 이름이 없어요. a 에 aria-label 을 적거나 안에 title 을 넣어요.'],
    code: `<svg width="240" height="110" viewBox="0 0 240 110">
  <path d="M30 48 H96 L144 80 H210" fill="none"
    stroke="#9aa5e8" stroke-width="8" />
  <g text-anchor="middle">
    <a href="#seoul">
      <circle cx="30" cy="48" r="13" />
      <text x="30" y="25">서울</text>
    </a>
    <a href="#jeonju">
      <circle cx="120" cy="64" r="13" />
      <text x="120" y="40">전주</text>
    </a>
    <a href="#busan">
      <circle cx="210" cy="80" r="13" />
      <text x="210" y="56">부산</text>
    </a>
  </g>
</svg>`,
    css: `a {
  fill: #3451c6;
  text-decoration: underline;
}

a:hover,
a:focus-visible {
  fill: #b3400a;
}`,
    attrs: [['href', '갈 주소', '#seoul · /weather'], ['target', '어디에 열지', '_blank'], ['aria-label', '도형만 들었을 때 붙일 이름', '서울 날씨 보기']],
    parent: ['svg', 'svg-g', 'svg-text'], child: ['svg-circle', 'svg-path', 'svg-text', 'svg-g'],
    see: ['a', 'map', 'svg-title', 'css:pointer-events', 'css:focus-visible'],
    kw: '지도 노선도 링크 누르기 클릭 영역 이미지맵 앵커 하이퍼링크',
  },
  {
    id: 'svg-title', name: '<title>', ko: 'SVG 그림의 이름', cat: 'svg', lv: 2, kind: 'el', box: 'svg',
    easy: 'SVG 그림이나 그 안의 도형에 이름을 붙여요. 화면 낭독기가 이 이름을 읽고, 마우스를 올리면 작은 풍선 글로 떠요.',
    pro: '이름을 붙일 요소의 첫째 자식으로 적어요. svg 바로 아래에 적으면 그림 전체의 이름, 도형이나 g 에 적으면 그 부분의 이름이에요. 글자는 화면에 그려지지 않아요. aria-label 이나 aria-labelledby 가 있으면 낭독기는 title 대신 그쪽을 이름으로 읽어요. svg 파일을 브라우저에서 바로 열면 탭의 제목이 돼요.',
    tips: ['풍선 글은 터치 화면에서 안 떠요. 꼭 알아야 하는 값은 그림 안에 글자로도 적어요.', '풍선 글이 거슬리면 title 을 빼고 svg 에 aria-label 을 적어요.', '비어 있는 title 은 두지 않아요. 이름이 없는 그림이 돼요.'],
    code: `<svg width="230" height="90" viewBox="0 0 230 90" role="img">
  <title>세 도시의 기온</title>
  <rect x="10" y="44" width="60" height="46" fill="#3451c6">
    <title>서울 12도</title>
  </rect>
  <rect x="85" y="28" width="60" height="62" fill="#4f7a5a">
    <title>부산 16도</title>
  </rect>
  <rect x="160" y="10" width="60" height="80" fill="#b3400a">
    <title>제주 20도</title>
  </rect>
</svg>
<p>막대에 마우스를 올려 봐요.</p>`,
    attrs: [['id', '이름을 aria-labelledby 로 이을 때 적어요', 'chart-name']],
    parent: ['svg', 'svg-g', 'svg-path'],
    see: ['svg-a11y', 'title', 'attr-title', 'aria-labelledby', 'vs-title-aria-label'],
    kw: '툴팁 말풍선 접근성 낭독기 대체 텍스트 alt 막대그래프',
  },
  {
    id: 'svg-lineargradient', name: '<linearGradient>', ko: '곧게 바뀌는 색', cat: 'svg', lv: 3, kind: 'el', box: 'svg',
    easy: '한 색에서 다른 색으로 곧은 방향을 따라 서서히 바뀌게 칠해요. 노을 지는 하늘, 빛을 받은 단추, 그래프 아래의 옅은 칠에 써요.',
    pro: '스스로 그려지지 않아요. 도형에 fill="url(#이름)" 처럼 적어 불러 쓰고, stroke 에도 적을 수 있어요. 색은 x1, y1 에서 x2, y2 로 가며 바뀌어요. 0 은 도형의 왼쪽이나 위, 1 은 오른쪽이나 아래예요. 안 적으면 왼쪽에서 오른쪽으로 가고, 위에서 아래로 보내려면 x2="0" y2="1" 을 적어요. 시작 전과 끝난 뒤는 양 끝의 색으로 채우는데, spreadMethod 로 되풀이하게 할 수도 있어요.',
    tips: ['fill 에 linear-gradient() 를 적어도 듣지 않아요. CSS 의 그라디언트는 배경용이라 SVG 도형에는 이 태그를 써요.', '정사각형이 아닌 도형에서는 비스듬한 방향이 도형의 비율만큼 더 기울어요.', '색은 같고 방향만 다르면 stop 을 또 적지 않아요. 새 linearGradient 에 href="#sky" 를 적어 빌려 와요.'],
    code: `<svg width="240" height="124" viewBox="0 0 240 124">
  <defs>
    <linearGradient id="sky" x2="0" y2="1">
      <stop offset="0" stop-color="#16205e" />
      <stop offset="0.6" stop-color="#e0704a" />
      <stop offset="1" stop-color="#ffd65a" />
    </linearGradient>
  </defs>
  <rect width="240" height="88" fill="url(#sky)" />
  <circle cx="150" cy="88" r="24" fill="#fff3c4" />
  <rect y="88" width="240" height="36" fill="#3451c6" />
</svg>`,
    attrs: [['x1 · y1', '색이 시작하는 점. 초깃값은 둘 다 0', '0'], ['x2 · y2', '색이 끝나는 점. 초깃값은 1 과 0', '0 · 1'], ['gradientUnits', '좌표를 도형에 맞출지 그림에 맞출지', 'userSpaceOnUse'], ['gradientTransform', '색의 방향을 돌리거나 키우기', 'rotate(30)'], ['spreadMethod', '끝난 뒤를 채우는 법', 'pad · reflect · repeat']],
    parent: ['svg-defs', 'svg'], child: ['svg-stop'],
    see: ['svg-radialgradient', 'svg-stop', 'svg-gradient-units', 'css:fn-linear-gradient', 'css:stop-color', 'css:make-sunset'],
    kw: '그라데이션 그라디언트 노을 하늘 점점 변하는 색 서서히 안 칠해짐 투명',
  },
  {
    id: 'svg-radialgradient', name: '<radialGradient>', ko: '둥글게 퍼지는 색', cat: 'svg', lv: 3, kind: 'el', box: 'svg',
    easy: '가운데에서 바깥으로 둥글게 색이 바뀌게 칠해요. 달무리나 불빛처럼 번지는 빛, 공처럼 볼록한 느낌을 그릴 때 써요.',
    pro: 'cx, cy 와 r 은 마지막 색이 놓이는 바깥 원이고, 안 적으면 모두 50% 예요. fx 와 fy 는 첫 색이 나오는 빛의 자리예요. 안 적으면 cx, cy 와 같아서 한가운데부터 퍼져요. fr 을 적으면 빛의 자리가 점이 아니라 그만한 원이 돼요. 좌표를 도형에 맞춰 재서, 도형이 정사각형이 아니면 원도 같은 비율로 납작해져요.',
    tips: ['fx 와 fy 를 왼쪽 위로 조금 옮기면 빛을 받은 공처럼 보여요.', '번지는 빛의 끝은 같은 색에 stop-opacity="0" 을 적어요. transparent 로 적으면 검은색으로 바뀌며 사라져서 가장자리가 거뭇해요.', '원이 납작해지지 않게 하려면 gradientUnits 를 userSpaceOnUse 로 바꾸고 그림의 좌표로 적어요.'],
    code: `<svg width="240" height="124" viewBox="0 0 240 124">
  <defs>
    <radialGradient id="glow">
      <stop offset="0.4" stop-color="#ffd65a" />
      <stop offset="1" stop-color="#ffd65a" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="ball" fx="0.35" fy="0.3">
      <stop offset="0" stop-color="#fff" />
      <stop offset="1" stop-color="#3451c6" />
    </radialGradient>
  </defs>
  <rect width="240" height="124" rx="14" fill="#16205e" />
  <circle cx="72" cy="62" r="56" fill="url(#glow)" />
  <circle cx="182" cy="62" r="34" fill="url(#ball)" />
</svg>`,
    attrs: [['cx · cy', '바깥 원의 가운데. 초깃값은 50%', '0.5'], ['r', '바깥 원의 반지름. 여기에 마지막 색이 놓여요', '0.5'], ['fx · fy', '첫 색이 나오는 빛의 자리', '0.35 · 0.3'], ['fr', '빛의 자리를 원으로 넓힐 반지름', '0.1'], ['gradientUnits', '좌표를 도형에 맞출지 그림에 맞출지', 'userSpaceOnUse']],
    parent: ['svg-defs', 'svg'], child: ['svg-stop'],
    see: ['svg-lineargradient', 'svg-stop', 'svg-gradient-units', 'css:fn-radial-gradient', 'css:make-moon', 'js:canvas-gradient'],
    kw: '원형 그라데이션 방사형 빛 번짐 달무리 공 입체 광택 후광',
  },
  {
    id: 'svg-stop', name: '<stop>', ko: '색이 바뀌는 자리', cat: 'svg', lv: 3, kind: 'el', box: 'svg',
    easy: '그라디언트 안에서 어느 자리에 어떤 색이 올지 정해요. 둘 이상 적으면 그 사이의 색은 브라우저가 이어서 칠해 줘요.',
    pro: 'offset 은 시작이 0, 끝이 1 이고 % 로도 적어요. 자리는 차례대로 커져야 해서, 앞보다 작은 값을 적으면 앞의 값으로 맞춰져요. 두 stop 을 같은 자리에 두면 섞이지 않고 딱 끊겨요. stop 이 하나뿐이면 그 색 하나로 칠하고, 하나도 없으면 아무것도 칠하지 않아요. 색을 안 적으면 검정이에요.',
    tips: ['깃발이나 온도계처럼 색 띠를 만들려면 경계마다 같은 offset 을 두 번 적어요.', '두 색 사이가 칙칙해 보이면 가운데에 밝은 색을 하나 더 넣어요.', 'stop-color 의 currentColor 는 stop 이 놓인 곳의 글자색이에요. 칠해지는 도형의 글자색이 아니에요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <linearGradient id="soft">
    <stop offset="0" stop-color="#3451c6" />
    <stop offset="0.5" stop-color="#ffd65a" />
    <stop offset="1" stop-color="#b3400a" />
  </linearGradient>
  <linearGradient id="hard">
    <stop offset="0.5" stop-color="#3451c6" />
    <stop offset="0.5" stop-color="#ffd65a" />
  </linearGradient>
  <rect x="10" y="8" width="220" height="36" fill="url(#soft)" />
  <rect x="10" y="76" width="220" height="36" fill="url(#hard)" />
  <g font-size="14" text-anchor="middle">
    <text x="14" y="65">0</text>
    <text x="120" y="65">0.5</text>
    <text x="226" y="65">1</text>
  </g>
</svg>`,
    attrs: [['offset', '색이 놓일 자리. 시작이 0, 끝이 1', '0.5 · 50%'], ['stop-color', '그 자리의 색', '#ffd65a'], ['stop-opacity', '그 자리의 불투명도', '0 · 0.5 · 1']],
    parent: ['svg-lineargradient', 'svg-radialgradient'],
    see: ['svg-lineargradient', 'svg-radialgradient', 'svg-gradient-units', 'css:stop-color', 'css:fn-linear-gradient'],
    kw: '정지점 오프셋 위치 경계 끊기 줄무늬 색 띠 그라데이션 색 추가',
  },
  {
    id: 'svg-gradient-units', name: 'gradientUnits', ko: '그라디언트의 기준', cat: 'svg', lv: 3, kind: 'attr',
    easy: '그라디언트를 도형마다 새로 펼칠지, 그림 전체에 한 번만 펼칠지 정해요. 막대그래프처럼 여러 도형이 색을 나눠 가질 때 써요.',
    pro: '초깃값 objectBoundingBox 는 도형을 감싼 상자의 왼쪽 위를 0, 오른쪽 아래를 1 로 봐요. 그래서 크든 작든 도형마다 첫 색부터 끝 색까지 다 나와요. userSpaceOnUse 는 그림의 좌표를 그대로 써요. 그래서 도형들이 큰 그라디언트 하나를 한 조각씩 나눠 보여 줘요. 다만 transform 으로 옮긴 도형은 색도 같이 따라 옮겨져요. 이어지게 하려면 x 와 y 로 자리를 잡아요.',
    tips: ['userSpaceOnUse 로 바꾸고 y2="1" 을 그대로 두면 거의 끝 색으로만 칠해져요. x1, y2 같은 값도 그림의 좌표로 고쳐 적어요.', '가로나 세로로 반듯한 선은 감싼 상자의 높이나 너비가 0 이라 초깃값으로는 안 칠해져요. 이때도 userSpaceOnUse 를 써요.', 'pattern, clipPath, mask 에도 같은 두 값을 쓰는 속성이 있어요. 초깃값은 저마다 달라요.'],
    code: `<svg width="246" height="120" viewBox="0 0 246 120">
  <linearGradient id="each" x2="0" y2="1">
    <stop offset="0" stop-color="#b3400a" />
    <stop offset="1" stop-color="#ffd65a" />
  </linearGradient>
  <linearGradient id="whole" href="#each"
    gradientUnits="userSpaceOnUse" y1="10" y2="110" />
  <g fill="url(#each)">
    <rect x="10" y="82" width="26" height="28" />
    <rect x="42" y="52" width="26" height="58" />
    <rect x="74" y="10" width="26" height="100" />
  </g>
  <g fill="url(#whole)">
    <rect x="146" y="82" width="26" height="28" />
    <rect x="178" y="52" width="26" height="58" />
    <rect x="210" y="10" width="26" height="100" />
  </g>
</svg>`,
    attrs: [['objectBoundingBox', '도형마다 새로 펼쳐요. 좌표는 0 에서 1 이고 초깃값이에요'], ['userSpaceOnUse', '그림의 좌표로 한 번만 펼쳐요']],
    see: ['svg-lineargradient', 'svg-radialgradient', 'svg-pattern', 'svg-clippath', 'svg-stop'],
    kw: '그라데이션 여러 도형에 이어지게 막대그래프 색 선에 안 칠해짐 좌표',
    mdn: 'Web/SVG/Reference/Attribute/gradientUnits',
  },
  {
    id: 'svg-pattern', name: '<pattern>', ko: '무늬로 채우기', cat: 'svg', lv: 3, kind: 'el', box: 'svg',
    easy: '작은 그림 한 칸을 타일처럼 되풀이해서 도형을 채워요. 물방울, 줄, 체크 무늬를 만들 때 써요.',
    pro: '그라디언트처럼 fill="url(#이름)" 으로 불러요. width 와 height 는 타일 한 칸의 크기이고, 칸 밖으로 나간 그림은 잘려요. patternUnits 의 초깃값은 도형의 몇 배인지로 재는 objectBoundingBox 예요. 그래서 그림의 좌표로 재려면 userSpaceOnUse 를 꼭 적어요. 이때 타일은 도형이 아니라 그림의 왼쪽 위부터 깔려요. patternTransform 으로 무늬만 돌리거나 키울 수 있어요.',
    tips: ['무늬가 되풀이되지 않고 하나만 보이면 patternUnits 부터 봐요. userSpaceOnUse 를 빼먹기 쉬워요.', '빗금은 세로줄 하나만 그리고 patternTransform="rotate(45)" 로 돌리면 이음매가 딱 맞아요.', '타일 사이로 가는 금이 보이면 바탕색은 무늬에 넣지 말고, 같은 도형을 밑에 하나 더 깔아서 칠해요.'],
    code: `<svg width="200" height="130" viewBox="0 0 200 130">
  <defs>
    <pattern id="dots" width="22" height="22"
      patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
      <circle cx="11" cy="11" r="5" fill="#ffd65a" />
    </pattern>
  </defs>
  <path d="M74 32 V12 H126 V32" fill="none" stroke="#16205e" stroke-width="7" />
  <circle cx="56" cy="120" r="8" fill="#16205e" />
  <circle cx="144" cy="120" r="8" fill="#16205e" />
  <rect x="26" y="30" width="148" height="88" rx="14" fill="#3451c6" />
  <rect x="26" y="30" width="148" height="88" rx="14" fill="url(#dots)" />
</svg>`,
    attrs: [['width · height', '타일 한 칸의 크기', '22'], ['patternUnits', '그 크기를 재는 기준. 대개 userSpaceOnUse', 'userSpaceOnUse'], ['patternTransform', '무늬만 돌리거나 키우기', 'rotate(45)'], ['x · y', '타일을 깔기 시작할 자리', '0'], ['viewBox', '타일 안만의 좌표', '0 0 24 24']],
    parent: ['svg-defs', 'svg'], child: ['svg-circle', 'svg-path', 'svg-rect', 'svg-image'],
    see: ['svg-defs', 'svg-gradient-units', 'svg-image', 'css:background-repeat', 'css:fn-repeating-gradient', 'css:make-stripes', 'svg-fetile'],
    kw: '패턴 물방울 땡땡이 체크 줄무늬 타일 반복 벽지 빗금 가방',
  },
  {
    id: 'svg-clippath', name: '<clipPath>', ko: '모양대로 잘라 내기', cat: 'svg', lv: 3, kind: 'el', box: 'svg',
    easy: '도형의 모양을 가위처럼 써서 그림을 오려요. 사진을 둥근 창이나 구름, 글자 모양으로 자를 때 써요.',
    pro: '안에 넣은 도형은 그려지지 않고 모양만 쓰여요. 자를 것에 clip-path="url(#이름)" 을 적으면 그 안쪽만 보여요. 색과 선 굵기는 보지 않아서 반쯤 비치게는 못 해요. 도형을 여럿 넣으면 합친 모양으로 잘려요. 잘려 나간 곳은 눌리지도 않아요. CSS 로 HTML 요소를 자를 때는 clipPathUnits="objectBoundingBox" 를 적어요. 0 에서 1 사이의 숫자로 그리면 상자 크기에 맞춰져요.',
    tips: ['곧은 선처럼 넓이가 없는 것을 넣으면 전부 잘려서 안 보여요. 닫힌 모양을 넣어요.', '자른 모양에 테두리를 두르려면 같은 도형을 fill="none" 으로 한 번 더 그려요.', '가장자리를 흐리게 하는 일은 clipPath 로 안 돼요. mask 를 써요.'],
    code: `<svg width="220" height="130" viewBox="0 0 220 130">
  <defs>
    <clipPath id="window">
      <rect x="16" y="8" width="82" height="114" rx="38" />
    </clipPath>
    <clipPath id="word">
      <text x="110" y="104" font-size="104" font-weight="900">밤</text>
    </clipPath>
  </defs>
  <image href="night.svg" x="7" y="-2" width="100" height="140"
    clip-path="url(#window)" />
  <rect x="16" y="8" width="82" height="114" rx="38" fill="none"
    stroke="#9aa5e8" stroke-width="6" />
  <image href="night.svg" x="112" y="0" width="100" height="140"
    clip-path="url(#word)" />
</svg>`,
    attrs: [['clipPathUnits', '안의 좌표를 재는 기준', 'userSpaceOnUse · objectBoundingBox'], ['clip-path="url(#이름)"', '자를 그림에 적어요', 'url(#window)'], ['clip-rule', '겹친 모양으로 구멍을 낼 때 안의 도형에 적어요', 'evenodd']],
    parent: ['svg-defs', 'svg'], child: ['svg-rect', 'svg-circle', 'svg-path', 'svg-text'],
    see: ['svg-mask', 'svg-image', 'css:clip-path', 'css:fn-basic-shape', 'css:idea-gradient-text'],
    kw: '클립 자르기 오려내기 사진 동그랗게 글자 모양 사진 비행기 창문 crop',
  },
  {
    id: 'svg-mask', name: '<mask>', ko: '밝기로 가리기', cat: 'svg', lv: 3, kind: 'el', box: 'svg',
    easy: '가리개를 밝고 어둡게 그려서 덮어요. 흰 곳은 보이고 검은 곳은 숨고 회색은 반쯤 비쳐서, 끝이 스르르 사라지는 그림을 만들어요.',
    pro: '가리개는 화면에 나오지 않고 밝기만 쓰여요. 아무것도 안 그린 곳은 검정처럼 숨어요. 가릴 것에 mask="url(#이름)" 을 적어요. 흰색에서 검은색으로 가는 그라디언트를 넣으면 서서히 사라지고, 흰 바탕에 검은 도형을 놓으면 구멍이 뚫려요. 처음에는 가릴 것보다 사방으로 10% 넓은 곳까지만 보여요. 사파리에서 HTML 요소에 걸면 밝기 대신 투명도로 읽어서 검은 곳도 그대로 보여요.',
    tips: ['구멍을 낼 때는 흰 네모부터 깔아요. 검은 도형만 넣으면 전부 사라져요.', '흰색, 회색, 검은색으로만 그려요. 색을 쓰면 노랑은 거의 다 보이고 파랑은 거의 숨어서 헷갈려요.', '딱 잘라도 되는 곳에는 clipPath 를 써요. mask 는 넓을수록 그리는 데 힘이 더 들어요.'],
    code: `<svg width="244" height="88" viewBox="0 0 244 88">
  <defs>
    <linearGradient id="dim">
      <stop offset="0.3" stop-color="#fff" />
      <stop offset="1" stop-color="#000" />
    </linearGradient>
    <g id="shade">
      <rect x="4" y="8" width="112" height="70" fill="url(#dim)" />
      <circle cx="32" cy="36" r="16" fill="#000" />
    </g>
    <mask id="fade">
      <use href="#shade" x="124" />
    </mask>
  </defs>
  <use href="#shade" stroke="#9aa5e8" />
  <image href="mountain.svg" x="128" y="8" width="112" height="70"
    mask="url(#fade)" />
</svg>`,
    attrs: [['mask="url(#이름)"', '가릴 그림에 적어요', 'url(#fade)'], ['x · y · width · height', '가리개가 닿는 넓이', '-50% · 200%'], ['maskContentUnits', '안의 좌표를 재는 기준', 'userSpaceOnUse · objectBoundingBox'], ['mask-type', '밝기로 볼지 투명도로 볼지', 'luminance · alpha']],
    parent: ['svg-defs', 'svg'], child: ['svg-rect', 'svg-circle', 'svg-path', 'svg-g'],
    see: ['svg-clippath', 'svg-lineargradient', 'css:mask-type', 'css:mask-image', 'css:mask'],
    kw: '마스크 가리개 흐리게 사라지게 페이드 구멍 뚫기 반투명 서서히',
  },
  {
    id: 'svg-marker', name: '<marker>', ko: '선 끝의 화살촉', cat: 'svg', lv: 3, kind: 'el', box: 'svg',
    easy: '선의 처음과 끝, 꺾이는 점마다 붙일 작은 그림을 만들어 둬요. 화살표나 지나온 길의 점을 그릴 때 써요.',
    pro: '선에 marker-end="url(#이름)" 처럼 적어 불러요. 시작점에는 marker-start, 꺾이는 점에는 marker-mid 를 적어요. refX 와 refY 는 이 그림에서 선의 점과 맞닿을 자리예요. orient="auto" 를 적어야 선의 방향을 따라 돌아요. 크기는 선 굵기의 몇 배인지로 재고 초깃값은 3 이에요. markerUnits="userSpaceOnUse" 로 바꾸면 선 굵기와 상관없이 같은 크기로 그려요. rect 와 circle 에는 붙지 않아요.',
    tips: ['굵은 선이 뾰족한 촉 옆으로 비져나오면 refX 를 줄여요. 촉이 선 끝보다 앞으로 나가요.', '선의 색을 따라가지 않아요. 같은 색으로 맞춰 주는 context-stroke 는 사파리가 아직 몰라서 색마다 하나씩 만들어요.', '화살촉은 눌리지 않아요. 누르는 일은 선에 달아요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="3" refY="5"
      markerWidth="4" markerHeight="4" orient="auto">
      <path d="M0 0 L10 5 L0 10 Z" fill="#b3400a" />
    </marker>
    <marker id="place" viewBox="0 0 10 10" refX="5" refY="5">
      <circle cx="5" cy="5" r="4" fill="#ffd65a" stroke="#b3400a" />
    </marker>
  </defs>
  <polyline points="22,96 82,36 138,80 208,32" fill="none"
    stroke="#b3400a" stroke-width="5" marker-start="url(#place)"
    marker-mid="url(#place)" marker-end="url(#arrow)" />
</svg>`,
    attrs: [['refX · refY', '선의 점과 맞닿을 자리', '3 · 5'], ['orient', '선의 방향을 따라 돌지, 정해진 각도일지', 'auto · 45'], ['markerWidth · markerHeight', '크기. 선 굵기의 몇 배인지 적어요', '4'], ['markerUnits', '크기를 재는 기준', 'strokeWidth · userSpaceOnUse'], ['viewBox', '화살촉 안만의 좌표', '0 0 10 10']],
    parent: ['svg-defs', 'svg'], child: ['svg-path', 'svg-circle', 'svg-polygon'],
    see: ['svg-line', 'svg-polyline', 'svg-path', 'svg-defs', 'css:marker-props', 'css:make-arrow', 'svg-marker-orient'],
    kw: '화살표 점 찍기 흐름도 다이어그램 연결선 여행 경로 안 돌아감 arrow',
  },
  {
    id: 'svg-transform', name: 'transform', ko: '옮기고 돌리고 키우기', cat: 'svg', lv: 2, kind: 'attr',
    easy: '도형이나 묶음을 옮기고, 돌리고, 키우고, 기울여요. 점마다 좌표를 다시 적지 않고 통째로 움직일 때 써요.',
    pro: 'CSS 의 transform 과 적는 법이 조금 달라요. px 나 deg 없이 숫자만 적고, 여럿이면 띄어서 이어요. rotate 는 도는 축을 둘째와 셋째 숫자로 받고, 안 적으면 그림의 왼쪽 위를 축으로 돌아요. 앞에 적은 것이 좌표 자체를 바꿔서, rotate 뒤에 적은 translate 는 기울어진 방향으로 가요. CSS 로 transform 을 주면 이 속성은 통째로 무시돼요.',
    tips: ['rotate(45deg) 처럼 단위를 붙이면 안 돼요. 하나만 틀려도 같이 적은 것까지 모두 안 들어요.', '제자리에서 돌리고 키우려면 도형을 0, 0 둘레에 그려 두고 translate 로 자리를 잡아요.', 'CSS 로 움직일 도형은 g 로 한 번 감싸요. 자리는 g 의 속성으로, 움직임은 안쪽의 CSS 로 나누면 서로 지우지 않아요.'],
    code: `<svg width="248" height="100" viewBox="0 0 248 100">
  <defs>
    <path id="plane" d="M0 -22 L5 -6 L22 6 V11 L5 7 L4 15 L9 20 V23
      L0 20 L-9 23 V20 L-4 15 L-5 7 L-22 11 V6 L-5 -6 Z" />
  </defs>
  <g fill="#3451c6">
    <use href="#plane" transform="translate(28 46)" />
    <use href="#plane" transform="translate(90 46) rotate(45)" />
    <use href="#plane" transform="translate(154 46) scale(1.5)" />
    <use href="#plane" transform="translate(220 46) skewX(-25)" />
  </g>
  <g font-size="12" text-anchor="middle">
    <text x="28" y="95">translate</text>
    <text x="90" y="95">rotate</text>
    <text x="154" y="95">scale</text>
    <text x="220" y="95">skewX</text>
  </g>
</svg>`,
    attrs: [['translate(x y)', '옮겨요. y 를 안 적으면 0 이에요', 'translate(28 46)'], ['rotate(각도 x y)', '시계 방향으로 돌려요. x 와 y 는 도는 축이에요', 'rotate(45 90 46)'], ['scale(x y)', '키우고 줄여요. x 가 -1 이면 좌우가 뒤집혀요', 'scale(1.5)'], ['skewX(각도) · skewY(각도)', '옆이나 위아래로 기울여요', 'skewX(-25)'], ['matrix(a b c d e f)', '위의 것을 숫자 여섯 개로 한 번에 적어요', 'matrix(1 0 0 1 28 46)']],
    see: ['svg-g', 'svg-use', 'css:transform', 'css:transform-box', 'css:transform-origin', 'js:canvas-transform'],
    kw: '회전 이동 확대 축소 기울이기 좌우 반전 트랜스폼 엉뚱한 곳으로 비행기',
    mdn: 'Web/SVG/Reference/Attribute/transform',
  },
  {
    id: 'svg-presentation-attr', name: 'fill · stroke · stroke-width', ko: '태그에 바로 칠하기', cat: 'svg', lv: 2, kind: 'attr',
    easy: 'CSS 없이 태그에 바로 색과 선 굵기를 적어요. 그림 파일에 색까지 담아 둘 때 편하고, 페이지에서는 CSS 로 덮어쓸 수 있어요.',
    pro: '이렇게 CSS 속성과 이름이 같은 SVG 속성을 표현 속성이라고 해요. opacity, font-size, text-anchor 도 그래요. 브라우저는 이 값을 스타일시트 맨 앞에 적힌, 명시도가 0 인 규칙으로 다뤄요. 그래서 그 도형을 고른 CSS 라면 무엇이든 이겨요. 하지만 부모에게 물려받은 값보다는 앞서요. 부모 g 에 CSS 로 색을 줘도, 안의 도형에 fill 이 적혀 있으면 그 색이 그대로예요.',
    tips: ['아이콘의 svg 에 색을 줬는데 안 바뀌면 안의 path 에 fill 이 적혀 있는지 봐요. 지우거나 path 를 바로 골라요.', '값 뒤에 !important 를 적으면 틀린 값이 돼서 까맣게 칠해져요.', 'fill="var(--main, #3451c6)" 처럼 CSS 변수도 적을 수 있어요. 변수 하나로 그림 여럿의 색을 바꿔요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <g stroke="#16205e" stroke-width="3">
    <path d="M16 52 l29 -34 l29 34 v38 h-58 Z" fill="#ffd65a" />
    <path class="blue" d="M91 52 l29 -34 l29 34 v38 h-58 Z" fill="#ffd65a" />
    <g class="blue">
      <path d="M166 52 l29 -34 l29 34 v38 h-58 Z" fill="#ffd65a" />
    </g>
  </g>
  <g font-size="13" text-anchor="middle">
    <text x="45" y="112">속성만</text>
    <text x="120" y="112">도형에 CSS</text>
    <text x="195" y="112">묶음에 CSS</text>
  </g>
</svg>`,
    css: `.blue { fill: #3451c6; }`,
    attrs: [['fill', '안을 칠할 색. 안 적으면 검정', '#ffd65a · none'], ['stroke', '선의 색. 안 적으면 없음', '#16205e'], ['stroke-width', '선의 굵기. 안 적으면 1', '3'], ['opacity', '도형 전체의 불투명도', '0.5'], ['font-size · text-anchor', '글자에 쓰는 표현 속성', '13 · middle']],
    see: ['css:fill', 'css:stroke', 'css:idea-specificity', 'css:idea-inheritance', 'attr-style', 'svg-icon'],
    kw: '표현 속성 색 채우기 테두리 색 안 바뀜 css 안 먹힘 까맣게 우선순위',
    mdn: 'Web/SVG/Reference/Attribute/fill',
  },
  {
    id: 'svg-icon', name: '아이콘 만들기', ko: '글자색을 따라가는 그림', cat: 'svg', lv: 2, kind: 'idea',
    easy: 'SVG 로 단추나 글 옆에 놓을 작은 그림을 만들어요. 색을 currentColor 로 적으면 글자색을 따라가서, 놓는 곳마다 색을 바꿔 그리지 않아도 돼요.',
    pro: 'viewBox 를 0 0 24 24 로 잡고 그려요. 선으로 그린 아이콘에는 fill="none" 과 stroke="currentColor" 를 적어요. 면으로 그린 아이콘에는 fill="currentColor" 만 적어요. svg 의 너비와 높이를 em 으로 적으면 글자 크기도 따라가요. 글자색은 HTML 안에 svg 태그로 넣었을 때만 따라가요. 파일로 두고 img 로 부르면 검게 나와요.',
    tips: ['아이콘이 글자보다 위로 떠 보이면 vertical-align: -0.3em 처럼 음수를 줘요. 부모가 flex 면 align-items: center 로 맞춰요.', '글 없이 아이콘만 든 단추에는 이름이 없어요. svg 가 아니라 button 에 aria-label 을 적어요.', '크게 키우면 선도 같이 굵어져요. 큰 자리에 쓸 때는 stroke-width 를 줄여서 굵기를 맞춰요.'],
    code: `<button type="button">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <path d="M3 12a9 9 0 0 1 18 0ZM12 12v6.5a2.5 2.5 0 0 1-5 0M12 3V1" />
  </svg>
  우산 챙기기
</button>
<p>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <path d="M3 12a9 9 0 0 1 18 0ZM12 12v6.5a2.5 2.5 0 0 1-5 0M12 3V1" />
  </svg>
  내일은 비가 와요.
</p>`,
    css: `svg {
  width: 1.5em;
  height: 1.5em;
  vertical-align: -0.4em;
  stroke-width: 2;
  stroke-linecap: round;
}

button {
  padding: 10px 18px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font-size: 18px;
}

p {
  margin: 16px 0 0;
  color: #b3400a;
  font-size: 22px;
}`,
    attrs: [['viewBox', '그림 안의 좌표. 아이콘끼리 같게 맞춰요', '0 0 24 24'], ['stroke="currentColor"', '선으로 그린 아이콘이 글자색을 따라가요'], ['fill="currentColor"', '면으로 그린 아이콘이 글자색을 따라가요'], ['stroke-linecap · stroke-linejoin', '선 끝과 모서리를 둥글게 해요', 'round'], ['aria-hidden="true"', '꾸밈 아이콘을 낭독기가 건너뛰게 해요']],
    see: ['svg-symbol', 'svg-viewbox', 'svg-presentation-attr', 'svg-a11y', 'css:val-currentcolor', 'css:make-btn-icon'],
    kw: '단추 아이콘 색 바꾸기 크기 맞추기 심볼 선 아이콘 우산 줄 맞추기',
    mdn: 'Web/SVG/Tutorials/SVG_from_scratch/Fills_and_strokes',
  },
  {
    id: 'svg-inline-vs-file', name: 'SVG 를 넣는 세 방법', ko: '코드와 그림과 배경', cat: 'svg', lv: 2, kind: 'idea',
    easy: '같은 그림을 HTML 안에 코드로 적거나, img 로 부르거나, CSS 배경으로 깔 수 있어요. 색을 바꾸거나 누르게 할 그림만 코드로 넣어요.',
    pro: '코드로 넣으면 안의 도형이 모두 요소라서 CSS 와 JS 가 닿아요. 대신 쓰는 곳마다 코드를 또 적어야 해요. img 와 배경은 그림 한 장으로 다뤄서 안의 색을 못 바꿔요. 그래도 한 번 받은 파일을 여러 쪽에서 다시 쓸 수 있어요. 이렇게 부른 파일에서는 스크립트가 돌지 않고, 파일이 가리키는 바깥 사진과 글꼴도 오지 않아요. 뜻이 있는 그림은 alt 를 적는 img 로, 꾸밈은 배경으로 넣어요.',
    tips: ['색이 하나뿐인 아이콘은 파일인 채로도 색을 바꿀 수 있어요. mask-image 로 걸고 background-color 로 칠해요.', '남이 올린 SVG 는 코드로 넣지 않아요. 스크립트가 숨어 있을 수 있어서 img 로 보여 주는 편이 안전해요.', 'img 로 부르니 글꼴이 달라졌다면 글자를 path 로 바꿔서 저장해요.'],
    code: `<figure>
  <svg width="76" height="57" viewBox="0 0 120 90">
    <rect width="120" height="90" rx="12" fill="#e8f1ff" />
    <circle cx="44" cy="40" r="20" fill="#ffc83d" />
    <path d="M44 72h50a14 14 0 0 0 0-28a20 20 0 0 0-38 6a11 11 0 0 0-12 22Z"
      fill="#fff" />
  </svg>
  <figcaption>코드</figcaption>
</figure>
<figure>
  <img src="weather.svg" alt="해와 구름" width="76" height="57">
  <figcaption>img</figcaption>
</figure>
<figure>
  <div class="bg"></div>
  <figcaption>배경</figcaption>
</figure>`,
    css: `rect { fill: #16205e; }
svg, img { display: block; }

.bg {
  width: 76px;
  height: 57px;
  background: url(weather.svg) center / cover;
}

figure {
  display: inline-block;
  margin: 0;
  text-align: center;
}`,
    see: ['svg', 'img', 'vs-img-background', 'svg-xmlns', 'css:background-image', 'css:mask-image'],
    kw: '인라인 파일로 넣기 색 안 바뀜 차이 캐시 보안 바로 넣기',
    mdn: 'Web/SVG/Guides/SVG_in_HTML',
  },
  {
    id: 'svg-a11y', name: 'SVG 에 이름 붙이기', ko: '낭독기가 읽는 그림', cat: 'svg', lv: 2, kind: 'idea',
    easy: '화면 낭독기가 SVG 그림을 알맞게 읽게 해요. 뜻이 있는 그림에는 이름을 붙이고, 꾸밈이면 건너뛰게 해요.',
    pro: 'SVG 에는 alt 가 없어서 svg 에 role="img" 와 aria-label 을 함께 적어요. role="img" 가 없으면 낭독기마다 달라서, 안의 글자를 조각조각 읽거나 그냥 지나치기도 해요. 긴 설명까지 있어야 하면 안에 title 과 desc 를 넣어요. 둘은 aria-labelledby 와 aria-describedby 로 이어요. 꾸밈이거나 옆에 같은 뜻의 글이 있으면 aria-hidden="true" 로 숨겨요. img 로 부를 때는 alt 만 적으면 돼요.',
    tips: ['이름에는 그림의 종류보다 내용을 적어요. 막대그래프라고만 하지 말고, 제주가 20도로 가장 따뜻하다고 적어요.', '안에 누를 것이 있으면 role="img" 를 적지 않아요. 그림 한 장으로 읽어서 안의 링크가 묻혀요.', '색만으로 나눈 도표는 색을 가리기 어려운 사람에게 안 보여요. 글자나 무늬를 함께 넣어요.'],
    code: `<figure>
  <svg role="img" aria-label="맑은 하늘"
    width="72" height="50" viewBox="0 0 72 50">
    <rect width="72" height="50" rx="8" fill="#bfd7ff" />
    <circle cx="36" cy="25" r="14" fill="#ffd65a" />
  </svg>
  <figcaption>맑은 하늘, 그림</figcaption>
</figure>
<figure>
  <svg aria-hidden="true" width="72" height="50" viewBox="0 0 72 50">
    <path d="M3 17q11-12 22 0t22 0t22 0M3 35q11-12 22 0t22 0t22 0"
      fill="none" stroke="#9aa5e8" stroke-width="5" />
  </svg>
  <figcaption>건너뛰어요</figcaption>
</figure>`,
    css: `figure {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 12px;
}

figcaption::before { content: '낭독기: '; }`,
    attrs: [['role="img"', '안을 쪼개지 않고 그림 하나로 읽게 해요'], ['aria-label', '그림의 이름을 바로 적어요', '맑은 하늘'], ['aria-labelledby', '안의 title 을 이름으로 이어요', 'chart-name'], ['aria-hidden="true"', '꾸밈 그림을 건너뛰게 해요']],
    see: ['svg-title', 'role-img', 'aria-label', 'aria-hidden', 'idea-alt-text', 'idea-a11y'],
    kw: '접근성 대체 텍스트 alt 없음 스크린 리더 설명 desc 장식 숨기기',
    mdn: 'Web/Accessibility/ARIA/Reference/Roles/img_role',
  },
] satisfies HtmlEntry[]

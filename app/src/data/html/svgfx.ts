// SVG 움직임과 필터: animate · animateMotion · set · begin, filter 와 그 안에 넣는 효과(fe-)들
// 필터 예시는 왼쪽이 그대로, 오른쪽이 필터를 씌운 것이에요. 움직임은 세 브라우저 모두 '움직임 줄이기'에 저절로 멈추지 않아요
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'svg-animate', name: '<animate>', ko: '값을 바꾸는 움직임', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg', still: 0.5,
    easy: '도형의 속성 하나를 정한 시간 동안 조금씩 바꿔요. 움직일 도형 안에 넣으면 CSS 나 JS 없이도 동그라미가 커지며 흐려져요.',
    pro: 'attributeName 에 적은 속성을 from 에서 to 까지 dur 동안 이어서 바꿔요. 거쳐 갈 값이 여럿이면 values 에 세미콜론으로 나눠 적어요. 다 끝나면 도형에 적어 둔 값으로 돌아가는데, fill="freeze" 를 적으면 마지막 값에 머물러요. points, viewBox, stdDeviation 처럼 CSS 로는 못 바꾸는 속성도 움직일 수 있어요. 색이나 투명도만 바꿀 때는 CSS 애니메이션이 다루기 쉬워요.',
    tips: ['움직임 줄이기를 켠 사람의 화면에서도 저절로 멈추지 않아요. 예시처럼 prefers-reduced-motion 일 때 퍼지는 원만 숨겨요.', 'dur 를 빼면 from 값에 멈춰 있어요. 안 움직이면 dur 부터 봐요.', 'path 의 d 를 바꿀 때는 두 모양의 명령 차례와 점의 수를 같게 그려요. 다르면 서서히 변하지 않고 뚝 바뀌거나 사라져요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <rect width="240" height="120" rx="14" fill="#dbe1ff" />
  <path d="M0 92 Q70 40 130 70 T240 30" fill="none"
    stroke="#fff" stroke-width="14" />
  <circle class="wave" cx="130" cy="70" r="8" fill="#3451c6">
    <animate attributeName="r" from="8" to="46"
      dur="2s" repeatCount="indefinite" />
    <animate attributeName="opacity" from="0.7" to="0"
      dur="2s" repeatCount="indefinite" />
  </circle>
  <circle cx="130" cy="70" r="9" fill="#3451c6"
    stroke="#fff" stroke-width="4" />
</svg>`,
    css: `@media (prefers-reduced-motion: reduce) {
  .wave { display: none; }
}`,
    attrs: [['attributeName', '바꿀 속성의 이름', 'r'], ['from · to', '처음 값과 마지막 값', '8'], ['values', '거쳐 갈 값들. 세미콜론으로 나눠요', '8; 46; 8'], ['dur', '한 번에 걸리는 시간', '2s'], ['repeatCount', '되풀이할 횟수. 끝없이는 indefinite', '3'], ['fill', '끝난 뒤의 모습. 안 적으면 remove', 'freeze']],
    parent: ['svg-circle', 'svg-path', 'svg-rect'],
    see: ['svg-animatetransform', 'svg-set', 'svg-begin', 'css:animation', 'css:mq-prefers-reduced-motion', 'js:element-animate'],
    kw: '애니메이트 애니메이션 움직이기 SMIL 스마일 퍼지는원 물결 현재위치 안움직임',
  },
  {
    id: 'svg-animatetransform', name: '<animateTransform>', ko: '돌리고 키우는 움직임', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg', still: 0.2,
    easy: '도형을 돌리거나 옮기거나 키우는 움직임이에요. 풍력 발전기 날개를 한 점에 꽂아 두고 빙글빙글 돌릴 때 써요.',
    pro: 'type 에 rotate, translate, scale, skewX, skewY 가운데 하나를 적어요. rotate 의 값은 각도와 축의 x, 축의 y 까지 세 수예요. 움직이는 동안에는 도형에 적어 둔 transform 을 밀어내고 들어가요. 원래 값에 더하려면 additive="sum" 을 적어요. 돌리면서 키우려면 이 태그를 둘 넣고 뒤의 것에 additive="sum" 을 적어요.',
    tips: ['축을 빼고 from="0" 만 적으면 그림의 왼쪽 위 구석을 축으로 크게 돌아요.', '같은 도형에 CSS 의 transform 이 있으면 크롬과 사파리에서는 CSS 가 이겨서 멈춘 듯 보여요. g 로 한 겹 감싸서 나눠요.', '저절로 시작해 5초 넘게 움직이는 그림에는 멈추는 단추를 둬요. JS 의 svg.pauseAnimations() 가 그림 전체를 멈춰요.'],
    code: `<svg width="240" height="130" viewBox="0 0 240 130">
  <rect width="240" height="130" rx="14" fill="#bfd7ff" />
  <path d="M0 116 Q120 84 240 116 V130 H0 Z" fill="#4f7a5a" />
  <path d="M118 60 H122 L125 106 H115 Z" fill="#9aa5e8" />
  <g fill="#fff">
    <path id="blade" d="M120 60 L113 46 L120 6 L124 46 Z" />
    <use href="#blade" transform="rotate(120 120 60)" />
    <use href="#blade" transform="rotate(240 120 60)" />
    <animateTransform attributeName="transform" type="rotate"
      from="0 120 60" to="360 120 60"
      dur="5s" repeatCount="indefinite" />
  </g>
  <circle cx="120" cy="60" r="5" fill="#b3400a" />
</svg>`,
    attrs: [['type', '어떤 변환인지. 안 적으면 translate', 'rotate'], ['from · to', 'rotate 는 각도, 축의 x, 축의 y', '0 120 60'], ['additive', '원래 transform 에 더하려면 sum', 'sum'], ['dur', '한 번에 걸리는 시간', '5s'], ['repeatCount', '되풀이할 횟수', 'indefinite']],
    parent: ['svg-g', 'svg-path', 'svg-use'],
    see: ['svg-transform', 'svg-animate', 'svg-animatemotion', 'css:transform-origin', 'css:make-spinner', 'make-svg-spinner'],
    kw: '회전 돌리기 빙글빙글 바람개비 풍차 확대 축소 SMIL 애니메이트트랜스폼 축이이상함',
  },
  {
    id: 'svg-animatemotion', name: '<animateMotion>', ko: '길을 따라가는 움직임', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg', still: 0.6,
    easy: '그려 둔 길을 따라 도형을 옮겨요. 비행기가 서울에서 제주까지 굽은 길을 날아가는 지도를 만들 수 있어요.',
    pro: '안에 넣은 mpath 로 이미 그린 path 를 가리키거나, path 속성에 d 와 같은 글을 바로 적어요. 길의 점이 도형의 0 0 자리에 오고, 도형에 원래 있던 자리와 transform 은 그 위에 더해져요. rotate 를 auto 로 적으면 길이 굽는 쪽으로 머리를 돌려요. 빠르기는 처음부터 끝까지 고른데, calcMode 를 바꾸면 빨랐다가 느려지게도 돼요.',
    tips: ['도형은 0 0 을 한가운데로 두고 오른쪽을 보게 그려요. 다른 자리에 그리면 그만큼 길에서 벗어나요.', '글이나 사진 같은 HTML 요소를 길 따라 옮길 때는 CSS 의 offset-path 를 써요.', '멈춰 놓고 봐도 뜻이 통하는지 살펴봐요. 예시는 비행기가 서 있어도 길과 두 도시가 보여서 어디로 가는지 알아요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <path id="route" d="M30 92 C70 0 150 10 206 72" fill="none"
    stroke="#9aa5e8" stroke-width="3" stroke-dasharray="7 6" />
  <circle cx="30" cy="92" r="6" fill="#b3400a" />
  <circle cx="206" cy="72" r="6" fill="#b3400a" />
  <path d="M20 0 L-8 -16 L-3 -3 L-18 -8 V8 L-3 3 L-8 16 Z" fill="#3451c6">
    <animateMotion dur="4s" repeatCount="indefinite" rotate="auto">
      <mpath href="#route" />
    </animateMotion>
  </path>
  <g font-size="14" text-anchor="middle">
    <text x="30" y="114">서울</text>
    <text x="206" y="96">제주</text>
  </g>
</svg>`,
    attrs: [['path', '길을 바로 적어요. mpath 가 있으면 그쪽을 따라요', 'M30 92 H206'], ['rotate', '길이 굽는 쪽으로 머리를 돌려요', 'auto'], ['dur', '끝까지 가는 시간', '4s'], ['keyPoints', '그때까지 간 거리(0~1). keyTimes 와 calcMode="linear" 를 같이 적어요', '0; 0.8; 1'], ['repeatCount', '되풀이할 횟수', 'indefinite']],
    parent: ['svg-path', 'svg-g', 'svg-use'],
    see: ['svg-path', 'svg-path-curve', 'svg-animatetransform', 'svg-textpath', 'css:offset-path', 'svg-mpath'],
    kw: '경로 길따라 비행기 노선 지도 엠패스 mpath 모션패스 따라가기',
  },
  {
    id: 'svg-set', name: '<set>', ko: '정한 때에 값 바꾸기', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg', still: 0.3,
    easy: '정한 때가 되면 속성 값을 한 번에 바꿔요. 서서히 변하지 않고 딱 바뀌어서, 창문에 불이 하나씩 켜지는 그림에 맞아요.',
    pro: 'begin 에 적은 때에 to 에 적은 값으로 바꿔요. dur 를 적으면 그동안만 바뀌었다가 돌아오고, 안 적으면 바뀐 채로 있어요. 중간 값을 셈하지 않으니 class, href, visibility 처럼 숫자가 아닌 것도 바꿔요. animate 에 있는 from, by, values 는 여기서 쓰지 않아요.',
    tips: ['마우스를 올린 동안만 바꾸려면 begin="mouseover" end="mouseout" 을 적어요. 색만 바꿀 때는 CSS 의 :hover 가 쉬워요.', '예시의 넷째 창문은 dur="2s" 가 있어서 켜졌다가 다시 꺼져요.', '켜졌다 꺼졌다를 되풀이하려면 animate 에 calcMode="discrete" 를 적고 values 에 두 값을 넣어요. 1초에 세 번은 넘기지 않아요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <rect width="240" height="120" rx="14" fill="#16205e" />
  <path d="M24 106 V44 L120 14 L216 44 V106 Z" fill="#9aa5e8" />
  <g fill="#3451c6">
    <rect x="40" y="52" width="34" height="38">
      <set attributeName="fill" to="#ffd65a" begin="0.5s" />
    </rect>
    <rect x="82" y="52" width="34" height="38">
      <set attributeName="fill" to="#ffd65a" begin="1s" />
    </rect>
    <rect x="124" y="52" width="34" height="38">
      <set attributeName="fill" to="#ffd65a" begin="1.5s" />
    </rect>
    <rect x="166" y="52" width="34" height="38">
      <set attributeName="fill" to="#ffd65a" begin="2s" dur="2s" />
    </rect>
  </g>
</svg>`,
    attrs: [['attributeName', '바꿀 속성의 이름', 'fill'], ['to', '바꿀 값', '#ffd65a'], ['begin', '바꿀 때. 안 적으면 바로 바꿔요', '1.5s'], ['dur', '바뀐 채로 있을 시간', '2s'], ['end', '원래대로 돌아올 때', 'mouseout']],
    parent: ['svg-rect', 'svg-circle', 'svg-use'],
    see: ['svg-animate', 'svg-begin', 'css:hover', 'css:at-keyframes', 'css:make-blink-cursor'],
    kw: '셋 켜기 끄기 깜빡이기 한번에 바꾸기 차례로 나타나기 SMIL 딱',
  },
  {
    id: 'svg-begin', name: 'begin', ko: '움직임을 시작할 때', cat: 'svgfx', lv: 3, kind: 'attr', still: 0.8,
    easy: '움직임이 언제 시작할지 정해요. 몇 초 뒤, 무엇을 눌렀을 때, 앞의 움직임이 끝났을 때 가운데서 골라 적어요.',
    pro: '2s 처럼 시간만 적으면 그림이 열린 때부터 재요. click 은 움직일 도형 자신을, go.click 은 id 가 go 인 요소를 눌렀을 때예요. one.end 는 id 가 one 인 움직임이 끝난 때예요. one.end+0.5s 처럼 시간을 더하거나 뺄 수도 있어요. 때를 여럿 적으려면 세미콜론으로 나눠요. indefinite 로 두면 JS 의 beginElement() 로 시작해요. 안 적으면 0s 예요.',
    tips: ['id 에 하이픈이 있으면 세 브라우저 모두 못 찾아요. go-bus 대신 goBus 처럼 지어요.', '도형은 키보드로 누를 수 없어요. 예시처럼 button 을 두고 그 id 로 시작하게 해요.', '저절로 움직이지 않고 눌러야 시작하게 두면 움직임에 어지러워하는 사람도 편하게 봐요.'],
    code: `<svg width="240" height="84" viewBox="0 0 240 84">
  <path d="M84 16 H226 M84 42 H226 M84 68 H226"
    stroke="#dbe1ff" stroke-width="20" />
  <text x="0" y="21" font-size="14">1s</text>
  <text x="0" y="47" font-size="14">one.end</text>
  <text x="0" y="73" font-size="14">go.click</text>
  <rect x="84" y="8" width="30" height="16" rx="4" fill="#3451c6">
    <animate id="one" attributeName="x" to="196"
      begin="1s" dur="2s" fill="freeze" />
  </rect>
  <rect x="84" y="34" width="30" height="16" rx="4" fill="#b3400a">
    <animate attributeName="x" to="196"
      begin="one.end" dur="2s" fill="freeze" />
  </rect>
  <rect x="84" y="60" width="30" height="16" rx="4" fill="#4f7a5a">
    <animate attributeName="x" to="196"
      begin="go.click" dur="2s" fill="freeze" />
  </rect>
</svg>
<button type="button" id="go">눌러서 출발</button>`,
    attrs: [['2s', '그림이 열리고 2초 뒤'], ['click', '움직일 도형을 누를 때'], ['go.click', 'id 가 go 인 요소를 누를 때'], ['one.end', 'one 이라는 움직임이 끝날 때'], ['0s; go.click', '열리자마자 한 번, 누를 때마다 또 한 번'], ['indefinite', 'JS 가 시작하라고 할 때']],
    see: ['svg-animate', 'svg-set', 'button', 'css:animation-delay', 'js:event-click'],
    kw: '비긴 시작 시점 클릭하면 움직이기 지연 순서대로 이어서 다음 애니메이션',
    mdn: 'Web/SVG/Reference/Attribute/begin',
  },
  {
    id: 'svg-filter', name: '<filter>', ko: '효과를 담는 묶음', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '흐리게 하기, 그림자, 물결 같은 효과를 담아 두는 묶음이에요. id 를 붙여 두고 도형에서 filter="url(#이름)" 으로 불러 써요.',
    pro: '안에 든 효과를 위에서 아래로 차례대로 셈하고, 마지막 결과만 화면에 그려요. 효과가 그려지는 넓이는 그림을 두른 네모보다 사방으로 10% 씩만 넓어요. 더 멀리 번지는 효과는 거기서 잘리니 x, y, width, height 로 넓혀요. 안에 효과가 하나도 없으면 그림이 사라져요. HTML 요소에도 CSS 의 filter: url(#이름) 으로 씌울 수 있어요.',
    tips: ['예시의 가운데 해처럼 빛이 네모나게 잘리면 필터의 넓이가 모자란 거예요.', '필터만 모아 둔 svg 를 display: none 으로 숨기면 효과가 안 나오거나 그림까지 사라지는 브라우저가 있어요. width="0" height="0" 으로 숨겨요.', '큰 그림에 필터를 걸고 계속 움직이면 화면이 버벅여요. 셈할 점이 많을수록 느려요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <filter id="glow">
    <feGaussianBlur stdDeviation="9" />
  </filter>
  <filter id="wide" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="9" />
  </filter>
  <rect width="240" height="120" rx="14" fill="#16205e" />
  <g fill="#ffd65a">
    <circle cx="42" cy="52" r="24" />
    <circle cx="120" cy="52" r="24" filter="url(#glow)" />
    <circle cx="198" cy="52" r="24" filter="url(#wide)" />
  </g>
  <g font-size="13" text-anchor="middle" fill="#fff">
    <text x="42" y="108">그대로</text>
    <text x="120" y="108">기본 넓이</text>
    <text x="198" y="108">넓힌 넓이</text>
  </g>
</svg>`,
    attrs: [['id', '도형에서 부를 이름', 'glow'], ['x · y', '효과 넓이의 왼쪽 위. 안 적으면 -10%', '-50%'], ['width · height', '효과 넓이의 크기. 안 적으면 120%', '200%'], ['filterUnits', '넓이를 그림 크기가 아닌 좌표로 적으려면', 'userSpaceOnUse'], ['color-interpolation-filters', '색을 셈하는 법. CSS 필터와 같게 하려면 sRGB', 'sRGB']],
    parent: ['svg', 'svg-defs'], child: ['svg-fegaussianblur', 'svg-fedropshadow', 'svg-fecolormatrix', 'svg-femerge'],
    see: ['svg-filter-in', 'svg-fegaussianblur', 'css:filter', 'css:fn-url', 'css:color-interpolation-filters', 'svg-feimage', 'svg-feconvolvematrix'],
    kw: '필터 효과 이펙트 특수효과 빛번짐 글로우 잘림 안나옴',
  },
  {
    id: 'svg-filter-in', name: 'in · result', ko: '효과를 잇는 이름', cat: 'svgfx', lv: 3, kind: 'attr',
    easy: '앞 효과의 결과에 result 로 이름을 붙이고, 뒤 효과가 in 으로 그 이름을 불러 써요. 효과 여럿을 엮어 스티커 같은 흰 테두리를 만들어요.',
    pro: 'in 을 안 적으면 첫 효과는 원래 그림을, 그다음부터는 바로 앞 효과의 결과를 받아요. 처음부터 있는 이름은 SourceGraphic 과 SourceAlpha 둘이에요. 둘을 섞는 효과는 in2 도 받아요. 이름이 겹치면 가장 가까운 앞의 것을 써요. 표준에는 BackgroundImage 도 있지만 되는 브라우저가 없어요. FillPaint 는 파이어폭스만 알아들어요.',
    tips: ['이름은 위에서 붙인 것만 부를 수 있어요. 철자가 틀려도 오류 없이 엉뚱한 그림이 나오니, 이름부터 견줘 봐요.', '중간 결과가 궁금하면 맨 끝에 <feOffset in="thick" /> 을 잠깐 넣어요. thick 까지의 그림만 따로 보여요.', 'SourceGraphic 은 대문자까지 똑같이 적어요. 소문자로 적으면 없는 이름이에요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <filter id="sticker">
    <feMorphology in="SourceAlpha" operator="dilate" radius="5"
      result="thick" />
    <feFlood flood-color="#fff" result="white" />
    <feComposite in="white" in2="thick" operator="in" result="edge" />
    <feMerge>
      <feMergeNode in="edge" />
      <feMergeNode in="SourceGraphic" />
    </feMerge>
  </filter>
  <rect width="240" height="120" rx="14" fill="#9aa5e8" />
  <g id="sky">
    <circle cx="48" cy="46" r="20" fill="#ffd65a" />
    <path d="M46 88H82A14 14 0 0 0 84 60A20 20 0 0 0 48 62A13 13 0 0 0 46 88Z"
      fill="#3451c6" />
  </g>
  <use href="#sky" x="118" filter="url(#sticker)" />
</svg>`,
    attrs: [['SourceGraphic', '필터를 씌운 원래 그림'], ['SourceAlpha', '원래 그림의 모양만 검게 남긴 것'], ['thick', '위에서 result 로 붙인 이름. 마음대로 지어요']],
    see: ['svg-filter', 'svg-femerge', 'svg-fecomposite', 'svg-femorphology', 'svg-feflood'],
    kw: '인 리절트 결과 이름 연결 순서 in2 SourceGraphic SourceAlpha 스티커 외곽선',
    mdn: 'Web/SVG/Reference/Attribute/in',
  },
  {
    id: 'svg-fegaussianblur', name: '<feGaussianBlur>', ko: '흐리게 하기', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '그림을 뿌옇게 흐려요. 수를 둘 적으면 가로와 세로를 따로 흐려서, 버스가 옆으로 휙 지나가는 느낌을 낼 수 있어요.',
    pro: 'stdDeviation 이 번지는 정도이고, 안 적으면 0 이라 그대로예요. 한 점의 색은 사방으로 이 수의 세 배쯤까지 퍼져요. CSS 의 blur(3px) 가 stdDeviation 3 과 같은 정도예요. 첫 수가 가로, 둘째 수가 세로이고 한쪽만 0 이면 그쪽은 안 흐려요. 가장자리를 다루는 edgeMode 는 사파리만 알아들어요.',
    tips: ['box-shadow 의 흐림 길이와는 자가 달라요. box-shadow 의 6px 이 stdDeviation 3 과 비슷해요.', '양쪽을 똑같이 흐리기만 하면 CSS 의 filter: blur() 한 줄로 충분해요. 방향을 줄 때 이 태그를 꺼내요.', '사진을 흐리면 가장자리가 비쳐 보여요. 사진을 조금 크게 그리고 clipPath 로 원래 크기만큼 잘라요.'],
    code: `<svg width="246" height="100" viewBox="0 0 246 100">
  <filter id="soft"><feGaussianBlur stdDeviation="3" /></filter>
  <filter id="fast" x="-40%" width="180%">
    <feGaussianBlur stdDeviation="9 0" />
  </filter>
  <g id="bus" fill="#16205e">
    <rect x="10" y="24" width="60" height="32" rx="7" fill="#b3400a" />
    <path d="M17 36H64" stroke="#fff" stroke-width="11"
      stroke-dasharray="13 4" />
    <circle cx="24" cy="57" r="6" />
    <circle cx="56" cy="57" r="6" />
  </g>
  <use href="#bus" x="80" filter="url(#soft)" />
  <use href="#bus" x="164" filter="url(#fast)" />
  <g font-size="13" text-anchor="middle">
    <text x="40" y="90">그대로</text>
    <text x="120" y="90">3</text>
    <text x="204" y="90">9 0</text>
  </g>
</svg>`,
    attrs: [['stdDeviation', '번지는 정도. 둘이면 가로, 세로', '9 0'], ['in', '흐리게 할 것', 'SourceAlpha'], ['result', '결과에 붙일 이름', 'blur']],
    parent: ['svg-filter'],
    see: ['svg-fedropshadow', 'svg-filter', 'css:fn-blur', 'css:backdrop-filter', 'css:box-shadow'],
    kw: '가우시안 블러 흐림 뿌옇게 번짐 속도감 모션블러 잔상 초점',
  },
  {
    id: 'svg-fedropshadow', name: '<feDropShadow>', ko: '모양 따라 그림자', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '그림의 생김새 그대로 그림자를 깔아요. 양옆이 파인 차표처럼 네모가 아닌 모양에도 딱 맞는 그림자가 생겨요.',
    pro: '모양을 검게 뜨고, 흐리고, 옮기고, 색을 입혀 원래 그림 밑에 까는 일을 한 번에 해요. dx 와 dy 는 옮길 거리, stdDeviation 은 흐린 정도이고 셋 다 안 적으면 2 예요. 색은 flood-color, 진하기는 flood-opacity 로 정해요. 결과에 원래 그림까지 들어 있어서 따로 겹치지 않아도 돼요.',
    tips: ['도형 여럿에 하나씩 걸면 위 도형의 그림자가 아래 도형에 얹혀요. g 로 묶어 한 번만 걸면 한 덩어리로 깔려요.', '그림자를 새까맣게 두지 않아요. 바탕색을 아주 어둡게 한 색을 옅게 깔면 자연스러워요.', 'HTML 요소라면 CSS 의 filter: drop-shadow() 로도 같은 그림자가 나와요.'],
    code: `<svg width="244" height="110" viewBox="0 0 244 110">
  <filter id="float" x="-20%" y="-20%" width="140%" height="160%">
    <feDropShadow dx="0" dy="6" stdDeviation="5"
      flood-color="#16205e" flood-opacity="0.45" />
  </filter>
  <rect width="244" height="110" rx="14" fill="#dbe1ff" />
  <g id="ticket" font-size="18" font-weight="bold" text-anchor="middle">
    <path d="M14 26H112V46A8 8 0 0 0 112 62V82H14V62A8 8 0 0 0 14 46Z"
      fill="#fff" />
    <text x="63" y="60" fill="#3451c6">제주행</text>
  </g>
  <use href="#ticket" x="118" filter="url(#float)" />
</svg>`,
    attrs: [['dx · dy', '오른쪽과 아래로 옮길 거리', '6'], ['stdDeviation', '그림자가 흐린 정도', '5'], ['flood-color', '그림자 색', '#16205e'], ['flood-opacity', '그림자의 진하기(0~1)', '0.45']],
    parent: ['svg-filter'],
    see: ['svg-feoffset', 'svg-fegaussianblur', 'css:fn-drop-shadow', 'css:vs-box-drop-shadow', 'css:flood-color'],
    kw: '드롭섀도 그림자 음영 입체 떠보이게 그늘 티켓 쿠폰',
  },
  {
    id: 'svg-feoffset', name: '<feOffset>', ko: '옆으로 밀어 옮기기', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '그림을 흐리지 않고 그대로 옆이나 아래로 밀어요. 옮긴 것 위에 원래 글자를 다시 얹으면 포스터 같은 또렷한 그림자가 돼요.',
    pro: 'dx 는 오른쪽, dy 는 아래로 미는 거리이고, 빼기를 붙이면 반대로 가요. 둘 다 안 적으면 0 이에요. 나오는 것은 옮긴 그림뿐이라, 원래 그림도 보이려면 feMerge 로 얹어요. in 을 SourceAlpha 로 적으면 색을 뺀 모양만 옮겨요. 필터의 넓이 밖으로 밀려난 곳은 안 보여요.',
    tips: ['SourceAlpha 를 옮긴 그림자는 늘 검정이에요. 다른 색으로 하려면 feFlood 의 색을 그 모양만큼 오려서 깔아요.', '글자에 쓰는 딱딱한 그림자는 CSS 의 text-shadow: 5px 5px 0 이 더 짧아요. 선과 채움이 섞인 그림에는 이쪽이 편해요.'],
    code: `<svg width="240" height="90" viewBox="0 0 240 90">
  <filter id="poster">
    <feOffset in="SourceAlpha" dx="5" dy="5" result="shade" />
    <feMerge>
      <feMergeNode in="shade" />
      <feMergeNode in="SourceGraphic" />
    </feMerge>
  </filter>
  <g font-size="52" font-weight="900"
    fill="#ffd65a" stroke="#16205e" stroke-width="2">
    <text x="6" y="62">부산</text>
    <text x="128" y="62" filter="url(#poster)">부산</text>
  </g>
</svg>`,
    attrs: [['dx', '오른쪽으로 미는 거리', '5'], ['dy', '아래로 미는 거리', '5'], ['in', '옮길 것', 'SourceAlpha'], ['result', '결과에 붙일 이름', 'shade']],
    parent: ['svg-filter'],
    see: ['svg-fedropshadow', 'svg-femerge', 'svg-filter-in', 'css:text-shadow', 'css:make-text-long-shadow'],
    kw: '오프셋 이동 밀기 하드섀도 포스터 레트로 만화 글자그림자',
  },
  {
    id: 'svg-femerge', name: '<feMerge>', ko: '효과 여럿 겹치기', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '따로 만든 효과들을 종이 겹치듯 쌓아 하나로 만들어요. 넓은 빛, 좁은 빛, 원래 글자를 차례로 쌓으면 네온사인이 돼요.',
    pro: '안의 feMergeNode 하나가 종이 한 장이에요. 먼저 적은 것이 맨 밑, 마지막에 적은 것이 맨 위예요. feMergeNode 에는 in 하나만 적고, 몇 장이든 넣을 수 있어요. 색을 섞지 않고 그냥 얹는 일이라, 위가 비쳐야 아래가 보여요. 두 장을 곱하거나 밝게 섞으려면 feBlend 를, 오리거나 빼려면 feComposite 를 써요.',
    tips: ['원래 그림이 사라졌다면 SourceGraphic 을 마지막 장으로 넣었는지 봐요.', '흐린 빛 하나로는 뿌옇기만 해요. 예시처럼 넓게 번진 빛과 좁게 번진 빛을 같이 쌓아야 켜진 불처럼 보여요.'],
    code: `<svg width="240" height="110" viewBox="0 0 240 110">
  <filter id="neon" x="-40%" y="-40%" width="180%" height="180%">
    <feGaussianBlur stdDeviation="8" result="far" />
    <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="near" />
    <feMerge>
      <feMergeNode in="far" />
      <feMergeNode in="near" />
      <feMergeNode in="SourceGraphic" />
    </feMerge>
  </filter>
  <rect width="240" height="110" rx="14" fill="#16205e" />
  <g font-size="40" font-weight="bold"
    fill="none" stroke="#ffd65a" stroke-width="2">
    <text x="22" y="70">맑음</text>
    <text x="138" y="70" filter="url(#neon)">맑음</text>
  </g>
</svg>`,
    attrs: [['feMergeNode', '겹칠 종이 한 장. 안에 넣는 태그예요'], ['in', 'feMergeNode 에 적는, 얹을 결과의 이름', 'far']],
    parent: ['svg-filter'],
    see: ['svg-filter-in', 'svg-feblend', 'svg-fecomposite', 'svg-fegaussianblur', 'css:text-shadow', 'svg-femergenode'],
    kw: '머지 합치기 쌓기 레이어 feMergeNode 네온 간판 빛나는글자 원본사라짐',
  },
  {
    id: 'svg-feblend', name: '<feBlend>', ko: '두 그림의 색 섞기', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '그림 두 장을 겹치면서 색을 섞는 법을 골라요. 낮에 찍은 사진에 주황색을 곱하면 해 질 녘처럼 어둡고 붉어져요.',
    pro: 'in 에 적은 것이 위, in2 에 적은 것이 아래예요. mode 를 안 적으면 normal 이라 그냥 얹어요. multiply 는 두 색을 곱해 어두워지고, screen 은 뒤집어 곱해 밝아져요. mode 의 이름은 CSS 의 mix-blend-mode 와 같아요. 다만 색을 빛의 세기로 바꿔 셈해서 결과가 조금 달라요. color-interpolation-filters="sRGB" 를 적으면 CSS 와 같은 색이 나와요.',
    tips: ['예시는 필터의 넓이를 사진과 똑같이 맞췄어요. 안 맞추면 주황색이 사진 밖으로 10% 씩 삐져나와요.', '곱할 색은 밝은 쪽에서 골라요. 흰색은 아무것도 안 바꾸고, 짙은 색은 사진을 까맣게 덮어요.', 'img 나 배경 사진에는 CSS 의 mix-blend-mode 나 background-blend-mode 로 충분해요.'],
    code: `<svg width="246" height="78" viewBox="0 0 246 78">
  <filter id="dusk" x="0" y="0" width="1" height="1">
    <feFlood flood-color="#e0704a" result="sunset" />
    <feBlend in="SourceGraphic" in2="sunset" mode="multiply" />
  </filter>
  <filter id="haze" x="0" y="0" width="1" height="1">
    <feFlood flood-color="#e0704a" result="sunset" />
    <feBlend in="SourceGraphic" in2="sunset" mode="screen" />
  </filter>
  <image id="photo" href="mountain.svg" width="80" height="50" />
  <use href="#photo" x="83" filter="url(#dusk)" />
  <use href="#photo" x="166" filter="url(#haze)" />
  <g font-size="13" text-anchor="middle">
    <text x="40" y="70">그대로</text>
    <text x="123" y="70">multiply</text>
    <text x="206" y="70">screen</text>
  </g>
</svg>`,
    attrs: [['in', '위에 놓을 것', 'SourceGraphic'], ['in2', '밑에 놓을 것', 'sunset'], ['mode', '섞는 법. 안 적으면 normal', 'multiply']],
    parent: ['svg-filter'],
    see: ['svg-feflood', 'svg-femerge', 'css:mix-blend-mode', 'css:blend-multiply', 'css:blend-screen', 'css:background-blend-mode'],
    kw: '블렌드 섞기 곱하기 멀티플라이 스크린 오버레이 색보정 노을 사진톤',
  },
  {
    id: 'svg-fecolormatrix', name: '<feColorMatrix>', ko: '색 통째로 바꾸기', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '그림의 색을 한꺼번에 바꿔요. 색을 빼서 흑백으로 만들거나, 색 바퀴를 돌려 빨강을 초록으로 바꿀 수 있어요.',
    pro: 'type 을 고르고 values 에 수를 적어요. saturate 는 색의 진하기라 0 이면 흑백, 1 이면 그대로예요. hueRotate 는 색을 돌릴 각도예요. luminanceToAlpha 는 밝은 곳일수록 불투명한 검은 그림으로 바꿔요. 안 적으면 matrix 예요. 이때는 새 빨강, 초록, 파랑, 투명도를 만드는 비율을 다섯 개씩 네 줄, 모두 스무 개 적어요.',
    tips: ['CSS 의 grayscale(1) 보다 회색이 밝게 나와요. 같게 맞추려면 color-interpolation-filters="sRGB" 를 적어요.', 'matrix 의 넷째 줄은 투명도예요. 그대로 두려면 0 0 0 1 0 을 적어요. 모두 0 이면 그림이 사라져요.', '지도나 그래프를 흑백으로 바꿔 보면, 색으로만 구별하게 만든 곳이 어디인지 바로 보여요.'],
    code: `<svg width="246" height="112" viewBox="0 0 246 112">
  <filter id="gray"><feColorMatrix type="saturate" values="0" /></filter>
  <filter id="turn"><feColorMatrix type="hueRotate" values="120" /></filter>
  <g id="umbrella">
    <path d="M40 14V9M40 44V74A6 6 0 0 1 28 74"
      fill="none" stroke="#b3400a" stroke-width="4" />
    <path fill="#3451c6" d="M6 46A34 32 0 0 1 74 46
      Q66 38 57 46Q49 38 40 46Q31 38 23 46Q14 38 6 46" />
    <path fill="#ffd65a" d="M23 46Q24 24 40 14
      Q56 24 57 46Q49 38 40 46Q31 38 23 46" />
  </g>
  <use href="#umbrella" x="83" filter="url(#gray)" />
  <use href="#umbrella" x="166" filter="url(#turn)" />
  <g font-size="13" text-anchor="middle">
    <text x="40" y="104">그대로</text>
    <text x="123" y="104">saturate</text>
    <text x="206" y="104">hueRotate</text>
  </g>
</svg>`,
    attrs: [['type', '바꾸는 법. 안 적으면 matrix', 'saturate'], ['values', 'saturate 는 0 부터, hueRotate 는 각도, matrix 는 수 스무 개', '0'], ['in', '색을 바꿀 것', 'SourceGraphic']],
    parent: ['svg-filter'],
    see: ['svg-fecomponenttransfer', 'svg-feblend', 'css:fn-grayscale', 'css:fn-hue-rotate', 'css:color-interpolation-filters'],
    kw: '컬러매트릭스 흑백 회색 그레이스케일 세피아 채도 색조 행렬 휴로테이트',
  },
  {
    id: 'svg-fecomponenttransfer', name: '<feComponentTransfer>', ko: '색마다 따로 손보기', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '빨강, 초록, 파랑, 투명도를 저마다 따로 손봐요. 부드러운 노을을 네 단계로 끊으면 물감 몇 개로 찍은 포스터처럼 보여요.',
    pro: '안에 feFuncR, feFuncG, feFuncB, feFuncA 를 넣고 하나씩 type 을 골라요. table 은 tableValues 의 수 사이를 부드럽게 잇고, discrete 는 계단처럼 끊어요. linear 는 slope 를 곱하고 intercept 를 더해요. gamma 는 휘어진 곡선으로 밝기를 바꿔요. 안 넣은 색은 그대로 둬요. CSS 의 brightness(), contrast(), invert() 도 이 태그로 풀어 쓸 수 있어요.',
    tips: ['그림을 반투명하게 하려면 feFuncA 하나에 type="linear" slope="0.5" 만 적어요.', '세 색에 모두 type="table" tableValues="1 0" 을 적으면 필름처럼 색이 뒤집혀요.', '예시에서 sRGB 를 빼면 어두운 절반이 한 단계로 뭉쳐요. 눈에 고르게 나누려면 color-interpolation-filters 를 적어요.'],
    code: `<svg width="244" height="110" viewBox="0 0 244 110">
  <linearGradient id="dusk" x2="0" y2="1">
    <stop offset="0.1" stop-color="#16205e" />
    <stop offset="0.6" stop-color="#e0704a" />
    <stop offset="1" stop-color="#ffd65a" />
  </linearGradient>
  <filter id="poster" x="0" y="0" width="1" height="1"
    color-interpolation-filters="sRGB">
    <feComponentTransfer>
      <feFuncR type="discrete" tableValues="0.1 0.4 0.7 1" />
      <feFuncG type="discrete" tableValues="0.1 0.3 0.6 0.9" />
      <feFuncB type="discrete" tableValues="0.1 0.3 0.4 0.5" />
    </feComponentTransfer>
  </filter>
  <g id="sea">
    <rect width="118" height="110" fill="url(#dusk)" />
    <circle cx="59" cy="76" r="15" fill="#fff" />
  </g>
  <use href="#sea" x="126" filter="url(#poster)" />
</svg>`,
    attrs: [['feFuncR · G · B', '빨강, 초록, 파랑을 다루는 안쪽 태그'], ['feFuncA', '투명도를 다루는 안쪽 태그'], ['type', '안쪽 태그에 적는 바꾸는 법', 'discrete'], ['tableValues', 'table 과 discrete 가 쓸 값들(0~1)', '0.1 0.4 0.7 1'], ['slope · intercept', 'linear 가 곱할 수와 더할 수', '0.5'], ['amplitude · exponent · offset', 'gamma 가 쓸 수', '1']],
    parent: ['svg-filter'],
    see: ['svg-fecolormatrix', 'svg-lineargradient', 'css:fn-brightness', 'css:fn-contrast', 'css:fn-invert', 'svg-fefunc'],
    kw: 'feFuncR feFuncG feFuncB feFuncA 포스터 밝기 대비 감마 반전 색단계 판화',
  },
  {
    id: 'svg-fecomposite', name: '<feComposite>', ko: '겹친 곳 남기고 빼기', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '두 그림을 겹쳐 놓고 겹친 곳만 남기거나, 겹친 곳을 베어 내요. 동그란 달을 조금 옮긴 것으로 원래 달을 베면 초승달이 돼요.',
    pro: 'operator 로 남길 곳을 정해요. in 은 in2 와 겹친 곳만, out 은 겹치지 않은 곳만 남겨요. atop 은 in2 의 모양 안에만 얹고, xor 는 겹친 곳만 비워요. 안 적으면 over 라 그냥 위에 얹고, lighter 는 두 색을 더해요. arithmetic 은 k1 부터 k4 까지의 수로 두 그림을 곱하고 더해요. 어디가 겹쳤는지는 색이 아니라 투명도로 가려요.',
    tips: ['in 이 두 번 나와도 서로 달라요. 속성 in 은 받을 그림이고, operator="in" 은 겹친 곳만 남기라는 말이에요.', '남기거나 벨 때 보이는 것은 속성 in 에 적은 그림이에요. in 과 in2 를 바꾸면 다른 그림이 나와요.', '가장자리가 흐린 그림을 in2 에 넣으면 칼로 자른 듯하지 않고 서서히 사라져요.'],
    code: `<svg width="244" height="110" viewBox="0 0 244 110">
  <filter id="in">
    <feOffset dx="-13" dy="-8" result="moved" />
    <feComposite in="SourceGraphic" in2="moved" operator="in" />
  </filter>
  <filter id="out">
    <feOffset dx="-13" dy="-8" result="moved" />
    <feComposite in="SourceGraphic" in2="moved" operator="out" />
  </filter>
  <rect width="244" height="110" rx="14" fill="#16205e" />
  <circle cx="35" cy="42" r="24" fill="none" stroke="#9aa5e8" />
  <g fill="#ffd65a" font-size="13" text-anchor="middle">
    <circle cx="48" cy="50" r="24" />
    <text x="48" y="98">그대로</text>
    <circle cx="126" cy="50" r="24" filter="url(#in)" />
    <text x="126" y="98">in</text>
    <circle cx="204" cy="50" r="24" filter="url(#out)" />
    <text x="204" y="98">out</text>
  </g>
</svg>`,
    attrs: [['in', '남기거나 벨 그림', 'SourceGraphic'], ['in2', '기준이 되는 그림', 'moved'], ['operator', '남길 곳. 안 적으면 over', 'out'], ['k1 · k2 · k3 · k4', 'arithmetic 이 쓸 수. 안 적으면 0', '0.5']],
    parent: ['svg-filter'],
    see: ['svg-filter-in', 'svg-feoffset', 'svg-femerge', 'svg-mask', 'svg-clippath', 'css:make-moon'],
    kw: '컴포지트 합성 오리기 자르기 빼기 교집합 차집합 초승달 구멍 마스크',
  },
  {
    id: 'svg-feflood', name: '<feFlood>', ko: '한 색으로 채우기', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '효과가 그려지는 넓이를 한 색으로 꽉 채워요. 사진 위 글자에 걸면 글 길이를 재지 않아도 글자 뒤에 꼭 맞는 바탕이 깔려요.',
    pro: 'flood-color 는 채울 색이고 안 적으면 검정이에요. flood-opacity 는 진하기이고 1 이 꽉 찬 색이에요. 둘 다 CSS 로도 정할 수 있어요. 원래 그림은 전혀 쓰지 않아서, 이것만 넣으면 그림은 안 보이고 색 네모만 남아요. 그래서 feMerge 로 글자를 얹거나 feComposite 로 모양을 오려 써요.',
    tips: ['filter 의 x 와 width 를 -6%, 112% 로 적으면 바탕이 글자보다 양옆으로 조금 넓어져요.', '그림자나 테두리에 색을 입힐 때도 써요. feComposite 의 operator="in" 으로 그 모양만큼 오려요.', 'HTML 의 글자라면 필터 말고 CSS 의 background-color 와 padding 을 써요.'],
    code: `<svg width="244" height="76" viewBox="0 0 244 76">
  <filter id="label" x="-6%" y="-4%" width="112%" height="108%">
    <feFlood flood-color="#16205e" result="paper" />
    <feMerge>
      <feMergeNode in="paper" />
      <feMergeNode in="SourceGraphic" />
    </feMerge>
  </filter>
  <image href="mountain.svg" width="118" height="74" />
  <image href="mountain.svg" x="126" width="118" height="74" />
  <g font-size="17" fill="#fff">
    <text x="8" y="26">제주 한라산</text>
    <text x="134" y="26" filter="url(#label)">제주 한라산</text>
  </g>
</svg>`,
    attrs: [['flood-color', '채울 색. 안 적으면 검정', '#16205e'], ['flood-opacity', '진하기(0~1). 안 적으면 1', '0.6'], ['x · y · width · height', '채울 자리. 안 적으면 필터의 넓이 전부', '50%'], ['result', '결과에 붙일 이름', 'paper']],
    parent: ['svg-filter'],
    see: ['svg-fecomposite', 'svg-femerge', 'svg-text', 'css:flood-color', 'css:background-color'],
    kw: '플러드 채우기 단색 배경색 글자배경 라벨 바탕 이름표 형광펜',
  },
  {
    id: 'svg-feimage', name: '<feImage>', ko: '효과에 사진 끌어오기', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '바깥의 그림 파일을 효과 안으로 끌어와요. 끌어온 산 사진을 글자 모양으로 오리면 글자 속에 풍경이 담겨요.',
    pro: 'href 에 적은 그림을 필터의 넓이에 맞춰 그려요. 비율이 다르면 다 보이게 줄이는데, preserveAspectRatio 로 꽉 채우게 바꿀 수 있어요. x, y, width, height 를 적으면 그 자리에만 그려요. href="#이름" 으로 문서 안의 도형을 가리키는 것은 파이어폭스가 아직 못 해요. 세 브라우저에 다 보이게 하려면 그림을 파일로 빼 둬요.',
    tips: ['사진이 네모로 다 보이면 feComposite 로 글자만큼 오리는 줄이 빠진 거예요.', '필터를 씌워도 글자는 그대로 글자예요. 끌어서 고를 수 있고 화면 낭독기도 읽어요.', 'HTML 의 제목이라면 CSS 의 background-clip: text 가 더 짧아요.'],
    code: `<svg width="246" height="88" viewBox="0 0 246 88">
  <filter id="photo" x="0" y="0" width="1" height="1">
    <feImage href="mountain.svg" preserveAspectRatio="xMidYMid slice" />
    <feComposite in2="SourceGraphic" operator="in" />
  </filter>
  <rect width="246" height="88" rx="14" fill="#16205e" />
  <g font-size="54" font-weight="900" fill="#9aa5e8">
    <text x="12" y="63">산행</text>
    <text x="132" y="63" filter="url(#photo)">산행</text>
  </g>
</svg>`,
    attrs: [['href', '끌어올 그림 파일', 'mountain.svg'], ['preserveAspectRatio', '비율이 다를 때 맞추는 법', 'xMidYMid slice'], ['x · y · width · height', '그릴 자리. 안 적으면 필터의 넓이 전부', '10'], ['result', '결과에 붙일 이름', 'photo']],
    parent: ['svg-filter'],
    see: ['svg-image', 'svg-fecomposite', 'svg-preserveaspectratio', 'css:background-clip', 'css:make-text-image'],
    kw: '이미지 글자속사진 텍스처 사진채우기 워터마크 도장 질감입히기',
  },
  {
    id: 'svg-femorphology', name: '<feMorphology>', ko: '깎고 불리기', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '그림을 통째로 깎아 가늘게 하거나 불려서 두껍게 해요. 눈송이 하나만 그려 두고 얇은 것과 굵은 것을 만들 수 있어요.',
    pro: 'operator 가 erode 면 깎고 dilate 면 불려요. 안 적으면 erode 예요. radius 는 사방으로 얼마나 깎거나 불릴지이고, 수를 둘 적으면 가로와 세로가 따로예요. 안 적거나 0 이면 그대로예요. 네모난 붓으로 훑는 셈이라 많이 불리면 둥근 점도 네모가 돼요. 색이 여럿이면 불릴 때는 밝은 색이, 깎을 때는 어두운 색이 이겨요.',
    tips: ['깎기는 양쪽에서 함께 먹어 들어가요. 굵기 4 인 선은 radius 2 면 사라져요.', '글자 테두리는 SourceAlpha 를 불려서 글자 밑에 깔아요. CSS 의 -webkit-text-stroke 와 달리 글자를 파먹지 않아요.', '도형의 선만 굵게 할 때는 stroke-width 를 바꿔요. 이 태그는 글자나 사진처럼 선 굵기가 없는 것에 써요.'],
    code: `<svg width="246" height="110" viewBox="0 0 246 110">
  <filter id="thin"><feMorphology operator="erode" radius="1" /></filter>
  <filter id="thick"><feMorphology operator="dilate" radius="2" /></filter>
  <rect width="246" height="110" rx="14" fill="#16205e" />
  <g fill="none" stroke="#fff" stroke-width="5">
    <path id="snow" d="M41 14V78M13 30L69 62M69 30L13 62
      M32 18L41 27L50 18M32 74L41 65L50 74" />
    <use href="#snow" x="82" filter="url(#thin)" />
    <use href="#snow" x="164" filter="url(#thick)" />
  </g>
  <g font-size="13" text-anchor="middle" fill="#fff">
    <text x="41" y="100">그대로</text>
    <text x="123" y="100">erode</text>
    <text x="205" y="100">dilate</text>
  </g>
</svg>`,
    attrs: [['operator', '깎으면 erode, 불리면 dilate', 'dilate'], ['radius', '깎거나 불릴 폭. 둘이면 가로, 세로', '2'], ['in', '깎거나 불릴 것', 'SourceAlpha'], ['result', '결과에 붙일 이름', 'thick']],
    parent: ['svg-filter'],
    see: ['svg-filter-in', 'svg-feflood', 'svg-presentation-attr', 'css:make-text-outline', 'css:-webkit-text-stroke'],
    kw: '모폴로지 두껍게 가늘게 굵게 외곽선 글자테두리 팽창 침식 스트로크',
  },
  {
    id: 'svg-feturbulence', name: '<feTurbulence>', ko: '구름 같은 무늬 만들기', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '구름이나 종이 결처럼 제멋대로인 무늬를 그림 파일 없이 만들어요. 막 만든 무늬는 알록달록한데, 흰색만 남기면 구름 낀 하늘이 돼요.',
    pro: 'baseFrequency 는 무늬의 잘기예요. 작으면 큰 구름, 크면 고운 모래가 되고, 수를 둘 적으면 가로와 세로가 따로예요. numOctaves 는 잔결을 몇 겹 더할지이고 안 적으면 1 이에요. type 은 안 적으면 일렁이는 turbulence 이고, 구름에는 fractalNoise 를 써요. seed 를 바꾸면 다른 무늬가 나와요. 원래 그림은 쓰지 않고 필터의 넓이를 채워요.',
    tips: ['baseFrequency 를 안 적으면 0 이라 무늬가 안 생겨요. 0.01 에서 1 사이에서 찾아요.', '0.8 쯤으로 높여 옅게 깔면 종이나 필름의 거친 알갱이가 돼요.', '새로 열 때마다 무늬가 바뀌지 않아요. 같은 수를 적으면 언제나 같은 무늬라 안심하고 글을 얹어도 돼요.'],
    code: `<svg width="244" height="104" viewBox="0 0 244 104">
  <filter id="raw" x="0" y="0" width="1" height="1">
    <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="4" />
  </filter>
  <filter id="cloud" x="0" y="0" width="1" height="1">
    <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="4" />
    <feColorMatrix values="
      0 0 0 0 1
      0 0 0 0 1
      0 0 0 0 1
      3 0 0 0 -1" />
  </filter>
  <rect width="118" height="104" filter="url(#raw)" />
  <rect x="126" width="118" height="104" fill="#3451c6" />
  <rect x="126" width="118" height="104" filter="url(#cloud)" />
</svg>`,
    attrs: [['baseFrequency', '무늬의 잘기. 클수록 잘아요', '0.02'], ['numOctaves', '더할 잔결의 겹 수. 안 적으면 1', '4'], ['type', '무늬의 성격', 'fractalNoise · turbulence'], ['seed', '다른 무늬를 뽑는 번호', '7'], ['stitchTiles', '이어 붙일 때 이음새를 맞춰요', 'stitch']],
    parent: ['svg-filter'],
    see: ['svg-fedisplacementmap', 'svg-fediffuselighting', 'svg-fecolormatrix', 'css:make-cloud', 'css:make-torn-paper'],
    kw: '터뷸런스 노이즈 질감 텍스처 종이질감 안개 연기 필름 모래 랜덤무늬',
  },
  {
    id: 'svg-fedisplacementmap', name: '<feDisplacementMap>', ko: '물결처럼 일그러뜨리기', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '다른 무늬를 보고 그림의 점들을 이리저리 밀어 일그러뜨려요. 거꾸로 뒤집은 산에 물결무늬를 쓰면 호수에 비친 산이 돼요.',
    pro: 'in 은 일그러뜨릴 그림, in2 는 얼마나 밀지 알려 주는 무늬예요. 무늬의 값이 0.5 인 곳은 제자리이고, 크고 작음에 따라 서로 반대쪽으로 밀려요. scale 은 미는 힘이고 한 점은 많아야 그 절반만큼 움직여요. 안 적으면 0 이라 그대로예요. 가로로 밀 때는 xChannelSelector, 세로로 밀 때는 yChannelSelector 에 적은 색을 봐요.',
    tips: ['그림이 통째로 오른쪽 아래로 쏠리면 feTurbulence 의 type 을 봐요. fractalNoise 여야 양쪽으로 고르게 밀려요.', '가장자리가 뜯겨 보이면 예시처럼 밑에 비슷한 색을 깔아 둬요.', 'feTurbulence 의 baseFrequency 를 animate 로 조금씩 바꾸면 물이 일렁여요. 글자에 걸면 읽을 수 없으니 그림에만 써요.'],
    code: `<svg width="244" height="112" viewBox="0 0 244 112">
  <filter id="wave" x="0" y="0" width="1" height="1">
    <feTurbulence type="fractalNoise" baseFrequency="0.01 0.15"
      numOctaves="2" result="noise" />
    <feDisplacementMap in="SourceGraphic" in2="noise" scale="28"
      xChannelSelector="R" yChannelSelector="G" />
  </filter>
  <image id="hill" href="mountain.svg" y="-14" width="118" height="74" />
  <use href="#hill" transform="matrix(1 0 0 -1 0 120)" opacity="0.6" />
  <use href="#hill" x="126" />
  <rect x="126" y="60" width="118" height="52" fill="#d8e6ff" />
  <g filter="url(#wave)">
    <use href="#hill" transform="matrix(1 0 0 -1 126 120)" opacity="0.6" />
  </g>
</svg>`,
    attrs: [['in', '일그러뜨릴 그림', 'SourceGraphic'], ['in2', '얼마나 밀지 알려 주는 무늬', 'noise'], ['scale', '미는 힘. 빼기면 반대쪽', '28'], ['xChannelSelector', '가로로 밀 때 볼 색. 안 적으면 A', 'R'], ['yChannelSelector', '세로로 밀 때 볼 색. 안 적으면 A', 'G']],
    parent: ['svg-filter'],
    see: ['svg-feturbulence', 'svg-filter-in', 'svg-animate', 'css:make-waves', 'css:make-wave-edge'],
    kw: '디스플레이스먼트 왜곡 일그러짐 물결 반사 흔들림 글리치 아지랑이 손그림선',
  },
  {
    id: 'svg-fediffuselighting', name: '<feDiffuseLighting>', ko: '빛을 비춘 거친 겉', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '그림의 겉에 빛을 비춰 울퉁불퉁한 결을 드러내요. 잔무늬를 높낮이로 삼으면 밋밋한 돌이 제주 돌담처럼 거칠어져요.',
    pro: '받은 그림의 투명도를 높낮이로 봐요. 불투명할수록 높은 곳이에요. surfaceScale 은 그 높이를 몇 배로 할지, lighting-color 는 빛의 색이에요. 빛은 안에 하나만 넣어요. feDistantLight 는 해처럼 멀리서, fePointLight 는 전구처럼 한 점에서 비춰요. feSpotLight 는 손전등처럼 한쪽만 비춰요. 결과는 투명한 곳이 없는 네모라 feComposite 로 모양을 오려요.',
    tips: ['azimuth 는 빛이 오는 쪽이에요. 225 는 왼쪽 위예요. elevation 을 낮추면 빛이 비스듬해져 결이 거칠어 보여요.', '빛은 위쪽에서 오게 해요. 아래쪽에서 비추면 솟은 곳이 오히려 파인 곳처럼 보여요.', '같은 수를 적어도 브라우저와 화면에 따라 결의 세기가 조금 달라요. 휴대폰에서도 보고 정해요.'],
    code: `<svg width="244" height="104" viewBox="0 0 244 104">
  <filter id="rock" x="0" y="0" width="1" height="1">
    <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="4" />
    <feDiffuseLighting surfaceScale="4" lighting-color="#a5a5b4">
      <feDistantLight azimuth="225" elevation="50" />
    </feDiffuseLighting>
    <feComposite in2="SourceGraphic" operator="in" />
  </filter>
  <g id="wall" fill="#7d7d8c">
    <ellipse cx="28" cy="84" rx="27" ry="19" />
    <ellipse cx="87" cy="84" rx="30" ry="19" />
    <ellipse cx="17" cy="47" rx="16" ry="17" />
    <ellipse cx="59" cy="49" rx="25" ry="15" />
    <ellipse cx="101" cy="48" rx="16" ry="16" />
    <ellipse cx="40" cy="18" rx="21" ry="15" />
    <ellipse cx="84" cy="18" rx="21" ry="14" />
  </g>
  <use href="#wall" x="126" filter="url(#rock)" />
</svg>`,
    attrs: [['surfaceScale', '높낮이를 몇 배로. 안 적으면 1', '4'], ['diffuseConstant', '빛의 세기. 안 적으면 1', '1.2'], ['lighting-color', '빛의 색. 안 적으면 흰색', '#a5a5b4'], ['feDistantLight', '멀리서 고르게 오는 빛. azimuth 와 elevation', '225 · 50'], ['fePointLight', '한 점에서 오는 빛. x, y, z', '60 · 20 · 80']],
    parent: ['svg-filter'],
    see: ['svg-fespecularlighting', 'svg-feturbulence', 'svg-fecomposite', 'svg-filter', 'css:make-torn-paper'],
    kw: '라이팅 조명 빛 질감 돌 바위 벽 종이결 울퉁불퉁 입체 feDistantLight fePointLight',
  },
  {
    id: 'svg-fespecularlighting', name: '<feSpecularLighting>', ko: '반짝이는 겉', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '매끈한 겉에 빛이 맺힌 반짝임을 만들어요. 납작한 물방울에 흰 반짝임을 얹으면 볼록하고 젖은 것처럼 보여요.',
    pro: '반짝이는 곳만 남고 나머지는 투명해서 원래 그림 위에 얹어 써요. specularExponent 는 겉이 매끈한 정도이고, 클수록 반짝임이 작고 또렷해요. specularConstant 는 반짝임의 세기예요. 둘 다 안 적으면 1 이에요. 높낮이는 받은 그림의 투명도로 정하니, 모양을 먼저 흐려서 넣어야 가장자리가 둥글게 솟아요.',
    tips: ['반짝임이 모양 밖으로 번지면 feComposite 의 operator="in" 으로 원래 모양만큼 오려요.', '빛의 x 와 y 는 도형 안의 자리가 아니라 svg 의 좌표예요. 도형을 옮기면 빛의 자리도 같이 바꿔요.', '가장자리만 가늘게 빛나면 흐리기의 stdDeviation 을 키워요. 솟은 곳이 넓어져 더 통통해 보여요.'],
    code: `<svg width="244" height="120" viewBox="0 0 244 120">
  <filter id="shine">
    <feGaussianBlur in="SourceAlpha" stdDeviation="5" />
    <feSpecularLighting surfaceScale="6" specularExponent="22">
      <fePointLight x="130" y="-10" z="90" />
    </feSpecularLighting>
    <feComposite in2="SourceGraphic" operator="in" result="light" />
    <feMerge>
      <feMergeNode in="SourceGraphic" />
      <feMergeNode in="light" />
    </feMerge>
  </filter>
  <path id="drop" fill="#3451c6"
    d="M62 10C70 34 94 52 94 78A32 32 0 0 1 30 78C30 52 54 34 62 10Z" />
  <g filter="url(#shine)">
    <use href="#drop" x="120" />
  </g>
</svg>`,
    attrs: [['specularExponent', '매끈한 정도. 클수록 반짝임이 작아요', '22'], ['specularConstant', '반짝임의 세기', '1.5'], ['surfaceScale', '높낮이를 몇 배로', '6'], ['lighting-color', '빛의 색. 안 적으면 흰색', '#fff3c4'], ['fePointLight', '빛이 있는 자리. z 는 눈 쪽으로 떨어진 거리', '130 · -10 · 90']],
    parent: ['svg-filter'],
    see: ['svg-fediffuselighting', 'svg-fegaussianblur', 'svg-femerge', 'css:make-raindrop', 'css:make-glass'],
    kw: '스페큘러 하이라이트 광택 윤기 유리 물방울 볼록 젤리단추 반사',
  },
  {
    id: 'svg-feconvolvematrix', name: '<feConvolveMatrix>', ko: '가장자리 뽑아내기', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '한 점의 색을 둘레의 점들과 견줘 다시 정해요. 수를 어떻게 적느냐에 따라 가장자리만 남기거나, 새긴 듯 솟아 보이게 하거나, 또렷하게 해요.',
    pro: 'kernelMatrix 에 자기 자신과 둘레 여덟 점에 곱할 수를 아홉 개 적어요. 곱해서 더한 값은 그 수들의 합으로 나눠서 밝기를 지켜요. 합이 0 이면 나누지 않아서, 색이 달라지는 곳만 남아요. 또렷하게 하는 표는 0 -1 0 -1 5 -1 0 -1 0 이에요. order 를 5 로 적으면 다섯 칸씩 스물다섯 개를 적어요. preserveAlpha 는 투명도를 그대로 두라는 뜻이에요.',
    tips: ['합이 0 인 표에서 preserveAlpha="true" 를 빼면 투명도까지 0 이 되어 그림이 사라져요.', '수의 개수가 모자라거나 남아도 그림이 사라져요. 안 보이면 개수부터 세요.', '화면의 점 하나를 한 칸으로 봐요. 점이 촘촘한 화면에서는 선이 가늘어지는데, 파이어폭스만 굵기가 그대로예요.'],
    code: `<svg width="246" height="88" viewBox="0 0 246 88">
  <filter id="edge" x="0" y="0" width="1" height="1">
    <feConvolveMatrix preserveAlpha="true"
      kernelMatrix="-1 -1 -1  -1 8 -1  -1 -1 -1" />
  </filter>
  <filter id="carve" x="0" y="0" width="1" height="1">
    <feConvolveMatrix preserveAlpha="true"
      kernelMatrix="-2 -1 0  -1 1 1  0 1 2" />
  </filter>
  <image id="photo" href="weather.svg" width="80" height="60" />
  <use href="#photo" x="83" filter="url(#edge)" />
  <use href="#photo" x="166" filter="url(#carve)" />
  <g font-size="13" text-anchor="middle">
    <text x="40" y="80">그대로</text>
    <text x="123" y="80">가장자리만</text>
    <text x="206" y="80">새긴 듯이</text>
  </g>
</svg>`,
    attrs: [['kernelMatrix', '곱할 수들. 첫 수는 오른쪽 아래 점에, 마지막 수는 왼쪽 위 점에 곱해요', '0 -1 0 -1 5 -1 0 -1 0'], ['order', '표 한 줄의 칸 수. 안 적으면 3', '5'], ['preserveAlpha', '투명도는 건드리지 않아요', 'true'], ['divisor', '나눌 수. 안 적으면 수들의 합', '9'], ['edgeMode', '그림 밖의 점을 어떻게 칠지', 'duplicate · wrap · none']],
    parent: ['svg-filter'],
    see: ['svg-fecolormatrix', 'svg-femorphology', 'svg-fegaussianblur', 'css:fn-contrast', 'css:filter'],
    kw: '컨볼루션 커널 엣지 윤곽선 선따기 샤픈 선명하게 엠보싱 양각 스케치',
  },
  {
    id: 'svg-fetile', name: '<feTile>', ko: '조각 되풀이해 깔기', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '작은 조각 하나를 타일처럼 되풀이해 넓이를 채워요. 빗방울 하나만 그려 두면 비 오는 날의 무늬가 돼요.',
    pro: '바로 앞 효과에 적은 x, y, width, height 가 타일 한 장이에요. 그 네모만큼 잘라서 필터의 넓이가 다 찰 때까지 이어 붙여요. 앞 효과에 크기를 안 적으면 필터 전체가 한 장이 되어 아무것도 안 바뀌어요. filter 에 filterUnits="userSpaceOnUse" 를 적으면 채울 넓이를 그림보다 크게 정할 수 있어요.',
    tips: ['도형을 무늬로 칠할 때는 pattern 이 쉬워요. 이 태그는 흐리거나 색을 바꾼 조각처럼 필터로 만든 것을 이어 깔 때 써요.', '타일보다 큰 그림은 타일 크기에서 잘려요. 빗방울 둘레처럼 빈 자리를 조금 남겨 둬요.', '그림을 늘려 보여 주면 타일을 화면의 점에 맞춰 잘라서 간격이 브라우저마다 조금 달라요. 딱 맞아야 하면 pattern 을 써요.'],
    code: `<svg width="246" height="102" viewBox="0 0 246 102">
  <filter id="rain" filterUnits="userSpaceOnUse"
    x="126" y="0" width="120" height="102">
    <feOffset x="126" y="0" width="40" height="34" />
    <feTile />
  </filter>
  <rect width="120" height="102" fill="#dbe1ff" />
  <rect x="126" width="120" height="102" fill="#dbe1ff" />
  <rect width="40" height="34" fill="none" stroke="#b3400a" />
  <path id="drop" fill="#3451c6"
    d="M20 5C22 12 28 16 28 21A8 8 0 0 1 12 21C12 16 18 12 20 5Z" />
  <g filter="url(#rain)">
    <use href="#drop" x="126" />
  </g>
</svg>`,
    attrs: [['in', '되풀이할 조각. 안 적으면 바로 앞 효과', 'drop'], ['x · y · width · height', '앞 효과에 적으면 타일의 자리와 크기', '40']],
    parent: ['svg-filter'],
    see: ['svg-pattern', 'svg-feoffset', 'svg-filter', 'css:background-repeat', 'css:make-raindrop'],
    kw: '타일 반복 패턴 벽지 무늬 바둑판 이어붙이기 빗방울',
  },
] satisfies HtmlEntry[]

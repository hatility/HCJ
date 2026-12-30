// SVG 의 속성을 하나씩 깊게: 자리와 크기, 경로 명령, 글자, 색과 무늬의 기준, 움직임의 때와 빠르기, 필터 잇기
// 값의 뜻(반지름 · 조절점 · 기준선)은 점선과 점으로 그림 위에 그려 보여 줘요
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'svg-cx-cy-r', name: 'cx · cy · r', ko: '원의 가운데와 반지름', cat: 'svg', lv: 2, kind: 'attr',
    easy: '원을 어디에 얼마나 크게 그릴지 정해요. cx 는 왼쪽에서, cy 는 위에서 원의 가운데까지 잰 거리이고 r 은 반지름이에요.',
    pro: 'cx 와 cy 는 안 적으면 0 이에요. 그래서 원의 가운데가 그림의 왼쪽 위 구석에 놓이고 4분의 1만 보여요. r 이 0 이거나 없으면 그려지지 않고, 음수는 틀린 값이라 버려져요. 원이 차지하는 자리는 왼쪽으로 cx - r, 오른쪽으로 cx + r 까지예요. 선을 두르면 거기서 굵기의 절반만큼 더 나가요. radialGradient 에도 이름이 같은 속성이 있는데, 거기서는 안 적으면 0 이 아니라 50% 예요.',
    tips: ['그림에 딱 맞는 원은 r 을 너비의 절반에서 선 굵기의 절반을 뺀 값으로 적어요. 너비 24 에 선 2 면 r="11" 이에요.', '원을 옮기는 일은 cx 와 cy 만 고치면 돼요. 여러 도형을 함께 옮길 때는 g 의 transform 이 편해요.', 'r 에 지름을 적는 실수가 잦아요. 원이 두 배로 크게 나오면 r 부터 봐요.'],
    code: `<svg width="160" height="130" viewBox="0 0 160 130">
  <rect width="160" height="130" fill="#dbe1ff" />
  <circle cx="90" cy="70" r="44" fill="#ffd65a" />
  <path d="M90 0 V70 M0 70 H90" stroke="#3451c6" stroke-dasharray="4 4" />
  <path d="M90 70 H134" stroke="#b3400a" stroke-width="3" />
  <g font-size="13">
    <text x="95" y="15">cx 90</text>
    <text x="4" y="64">cy 70</text>
    <text x="98" y="88">r 44</text>
  </g>
</svg>
<svg width="76" height="130" viewBox="0 0 76 130">
  <rect width="76" height="130" fill="#dbe1ff" />
  <circle r="44" fill="#ffd65a" />
  <text x="8" y="70" font-size="13">r 44 만</text>
</svg>`,
    attrs: [['cx', '왼쪽 끝에서 원의 가운데까지', '90 · 50%'], ['cy', '위쪽 끝에서 원의 가운데까지', '70 · 50%'], ['r', '반지름. 지름의 절반이에요', '44']],
    see: ['svg-circle', 'svg-x-y', 'svg-rx-ry', 'svg-viewbox', 'svg-radialgradient', 'css:svg-geometry'],
    kw: '원 중심 좌표 반지름 지름 동그라미 위치 옮기기 가운데 점 radius center',
    mdn: 'Web/SVG/Reference/Attribute/cx',
  },
  {
    id: 'svg-x-y', name: 'x · y · width · height', ko: '왼쪽 위에서 재는 자리', cat: 'svg', lv: 2, kind: 'attr',
    easy: 'SVG 에서 자리는 왼쪽 위 구석을 0 으로 두고 재요. x 가 커지면 오른쪽으로, y 가 커지면 아래로 가요. 수학 시간의 그래프와 위아래가 반대예요.',
    pro: 'rect, image, foreignObject, 안쪽 svg 는 x 와 y 에 왼쪽 위 꼭짓점을 적어요. text 만 달라서 y 가 글자의 윗변이 아니라 글자가 올라서는 기준선이에요. circle 과 ellipse 는 x 와 y 대신 cx 와 cy 를, line 은 x1 과 y1 을 써요. x 와 y 는 안 적으면 0 이고 음수도 돼요. 단위가 없는 수는 viewBox 의 한 칸이고, 퍼센트는 viewBox 의 너비나 높이에서 재요.',
    tips: ['막대그래프의 막대는 아래에서 자라지 않아요. 바닥이 100 이고 높이가 30 이면 y 를 70 으로 적어요.', 'path, polygon, g 에는 x 와 y 를 적어도 아무 일이 없어요. transform="translate(20 10)" 으로 옮겨요.', 'width 를 빼먹은 rect 는 오류 없이 안 보여요. 네모가 사라졌으면 너비와 높이부터 봐요.'],
    code: `<svg width="240" height="140" viewBox="0 0 240 140">
  <rect width="240" height="140" fill="#dbe1ff" />
  <path d="M7 7 H230 M222 1 L230 7 L222 13" fill="none"
    stroke="#b3400a" stroke-width="3" />
  <path d="M7 7 V130 M1 122 L7 130 L13 122" fill="none"
    stroke="#b3400a" stroke-width="3" />
  <rect x="40" y="30" width="80" height="34" fill="#ffd65a" />
  <rect x="140" y="90" width="80" height="34" fill="#ffd65a" />
  <g font-size="13">
    <text x="15" y="25">0, 0</text>
    <text x="46" y="52">x 40 y 30</text>
    <text x="144" y="112">x 140 y 90</text>
  </g>
</svg>`,
    attrs: [['x', '왼쪽 끝에서 잰 거리. 커지면 오른쪽으로 가요', '40'], ['y', '위쪽 끝에서 잰 거리. 커지면 아래로 가요', '30'], ['width', '오른쪽으로 뻗는 너비', '80 · 100%'], ['height', '아래로 뻗는 높이', '34 · 100%']],
    see: ['svg-rect', 'svg-viewbox', 'svg-cx-cy-r', 'svg-text', 'svg-transform', 'css:svg-geometry'],
    kw: '좌표 위치 원점 y축 거꾸로 위아래 반대 뒤집힘 가로 세로 크기 막대그래프',
    mdn: 'Web/SVG/Reference/Attribute/x',
  },
  {
    id: 'svg-rx-ry', name: 'rx · ry', ko: '네모 모서리 둥글기', cat: 'svg', lv: 2, kind: 'attr',
    easy: 'SVG 네모의 모서리를 둥글려요. rx 는 가로로, ry 는 세로로 얼마나 깎을지예요. 하나만 적으면 다른 쪽도 같은 값을 써요.',
    pro: '모서리마다 가로 반지름 rx, 세로 반지름 ry 인 타원의 4분의 1이 들어가요. rx 는 너비의 절반, ry 는 높이의 절반까지만 커지고, 둘은 따로 막혀요. 그래서 납작한 네모에 rx="100" 처럼 큰 값 하나만 적으면 알약이 아니라 타원이 돼요. CSS 의 border-radius 는 두 값을 같은 비율로 줄여서 알약이 되니 서로 달라요. 네 모서리는 늘 같은 값이에요.',
    tips: ['알약 모양은 rx 를 높이의 절반으로 딱 맞춰 적어요. 높이가 40 이면 rx="20" 이에요.', '한쪽 모서리만 둥글게 하는 속성은 없어요. path 의 A 로 그 모서리만 굽혀 그려요.', 'border-radius 는 SVG 의 rect 에 듣지 않아요. CSS 로 바꾸려면 rx: 12px 로 적어요.'],
    code: `<svg width="240" height="110" viewBox="0 0 240 110">
  <g fill="#3451c6">
    <rect x="4" y="15" width="70" height="50" rx="12" />
    <rect x="85" y="15" width="70" height="50" rx="30" ry="12" />
    <rect x="166" y="15" width="70" height="50" rx="100" />
  </g>
  <g fill="#ffd65a">
    <ellipse cx="16" cy="27" rx="12" ry="12" />
    <ellipse cx="115" cy="27" rx="30" ry="12" />
  </g>
  <g font-size="13" text-anchor="middle">
    <text x="39" y="88">rx 12</text>
    <text x="120" y="88">rx 30 ry 12</text>
    <text x="201" y="88">rx 100</text>
  </g>
</svg>`,
    attrs: [['rx', '가로 반지름. 너비의 절반까지만 들어요', '12'], ['ry', '세로 반지름. 안 적으면 rx 와 같아요', '12']],
    see: ['svg-rect', 'svg-ellipse', 'svg-path-arc', 'css:border-radius', 'css:svg-geometry'],
    kw: '둥근 네모 모서리 라운드 알약 캡슐 반지름 border-radius 안됨 타원 됨',
    mdn: 'Web/SVG/Reference/Attribute/rx',
  },
  {
    id: 'svg-path-m', name: 'd 의 M · m', ko: '펜을 들어 옮기기', cat: 'svg', lv: 2, kind: 'attr',
    easy: 'path 의 d 에서 선을 긋지 않고 펜만 옮겨요. 종이에서 연필을 떼었다가 다른 자리에 대는 것과 같아요. 그림은 늘 M 으로 시작해요.',
    pro: '중간에 M 을 또 적으면 앞의 조각은 거기서 끝나고 새 조각이 시작돼요. 조각이 여럿이어도 path 하나라 색과 선이 같고, 누르는 일도 하나로 받아요. M 뒤에 점을 더 적으면 두 번째 점부터는 L 로 읽어 선을 그어요. 소문자 m 은 지금 자리에서 잰 거리예요. 맨 앞의 m 만은 잴 자리가 없어서 M 과 같아요.',
    tips: ['맨 앞에 M 이 없으면 path 전체가 안 그려져요. 콘솔에 오류가 남는 브라우저도 있어요.', '떨어진 선 여럿은 line 여러 개보다 M 을 여러 번 쓴 path 하나가 짧아요. 더하기 표는 M12 4 V20 M4 12 H20 이에요.', '면을 칠할 때도 조각마다 따로 닫혀요. 큰 조각 안에 작은 조각을 넣고 fill-rule="evenodd" 를 적으면 구멍이 나요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <g fill="none" stroke="#3451c6" stroke-width="6">
    <path d="M15 80 L40 25 L70 80 L95 25" />
    <path d="M145 80 L170 25 M200 80 L225 25" />
  </g>
  <path d="M170 25 L200 80" stroke="#b3400a" stroke-width="2"
    stroke-dasharray="4 4" />
  <g fill="#b3400a">
    <circle cx="170" cy="25" r="5" />
    <circle cx="200" cy="80" r="5" />
  </g>
  <g font-size="14" text-anchor="middle">
    <text x="55" y="108">L70 80</text>
    <text x="185" y="108">M200 80</text>
  </g>
</svg>`,
    attrs: [['M x y', '그림의 좌표로 옮겨요', 'M200 80'], ['m dx dy', '지금 자리에서 그만큼 옮겨요', 'm30 55'], ['M x y x y', '둘째 점부터는 선을 그어요', 'M15 80 40 25']],
    see: ['svg-path', 'svg-path-line', 'svg-path-hv', 'svg-path-z', 'svg-path-relative', 'css:fill-rule'],
    kw: 'moveto 무브투 펜 옮기기 시작점 끊어 그리기 떨어진 선 경로 명령',
    mdn: 'Web/SVG/Reference/Attribute/d',
  },
  {
    id: 'svg-path-hv', name: 'd 의 H · V', ko: '가로선과 세로선', cat: 'svg', lv: 2, kind: 'attr',
    easy: 'path 의 d 에서 반듯한 선을 숫자 하나로 그어요. H 는 가로로 어디까지, V 는 세로로 어디까지 갈지만 적어요.',
    pro: 'H 는 y 를, V 는 x 를 지금 그대로 둬요. H 뒤의 수는 길이가 아니라 도착할 x 좌표예요. 길이로 적으려면 소문자 h 와 v 를 쓰고, 왼쪽이나 위로 갈 때는 음수를 적어요. 여기서 가로와 세로는 화면이 아니라 그림의 축이에요. transform 으로 돌린 도형 안에서는 H 도 비스듬히 그어져요.',
    tips: ['네모는 M10 10 H90 V60 H10 Z 로 끝나요. L 로 적을 때보다 숫자가 반으로 줄어요.', 'H 에 수를 둘 적어도 V 로 넘어가지 않아요. 가로로 두 번 갈 뿐이에요.', '계단, 표의 줄, 눈금처럼 반듯해야 하는 선에 써요. 한쪽 좌표를 잘못 적어 살짝 기우는 일이 없어요.'],
    code: `<svg width="240" height="130" viewBox="0 0 240 130">
  <path d="M20 110 H70 V80 H120 V50 H170 V20 H220" fill="none"
    stroke="#3451c6" stroke-width="6" />
  <g fill="#b3400a">
    <circle cx="20" cy="110" r="6" />
    <circle cx="70" cy="110" r="6" />
    <circle cx="70" cy="80" r="6" />
  </g>
  <g font-size="14">
    <text x="12" y="96">M20 110</text>
    <text x="80" y="116">H70</text>
    <text x="34" y="74">V80</text>
  </g>
</svg>`,
    attrs: [['H x', '그 x 까지 가로로 그어요', 'H70'], ['V y', '그 y 까지 세로로 그어요', 'V80'], ['h dx', '지금 자리에서 가로로 그만큼', 'h50 · h-50'], ['v dy', '지금 자리에서 세로로 그만큼', 'v-30']],
    see: ['svg-path', 'svg-path-line', 'svg-path-m', 'svg-path-relative', 'svg-line'],
    kw: '수평선 수직선 계단 직각 격자 눈금 lineto horizontal vertical 경로 명령',
    mdn: 'Web/SVG/Reference/Attribute/d',
  },
  {
    id: 'svg-path-z', name: 'd 의 Z', ko: '처음으로 돌아가 닫기', cat: 'svg', lv: 2, kind: 'attr',
    easy: 'path 의 d 끝에 적어 도형을 닫아요. 마지막 점에서 처음 점까지 선을 긋고, 두 끝을 다른 모서리처럼 말끔하게 이어요.',
    pro: '돌아가는 곳은 d 의 맨 앞이 아니라 가장 가까운 앞의 M 이에요. 닫은 자리는 stroke-linejoin 으로 이어지고, 닫지 않은 끝에는 stroke-linecap 이 붙어요. 그래서 L 로 처음 자리까지 돌아와도 그 모서리만 파여 보여요. Z 뒤의 펜은 처음 점에 있어요. M 없이 선을 이어 적으면 거기서 새 조각이 시작돼요. 숫자를 받지 않아서 소문자 z 도 똑같아요.',
    tips: ['선이 가늘면 L 로 돌아온 것과 똑같아 보여요. 나중에 선을 굵게 바꾸면 그제야 모서리가 파여 보여요.', '면만 칠하고 선이 없으면 Z 가 있든 없든 같아 보여요.', '이미 처음 점까지 온 뒤에 Z 를 적어도 괜찮아요. 길이가 0 인 선이 더해질 뿐이고 모서리는 이어져요.'],
    code: `<svg width="240" height="110" viewBox="0 0 240 110">
  <g fill="none" stroke="#3451c6" stroke-width="14">
    <path d="M18 72 L40 28 L62 72" />
    <path d="M98 72 L120 28 L142 72 L98 72" />
    <path d="M178 72 L200 28 L222 72 Z" />
  </g>
  <g fill="#ffd65a">
    <circle cx="18" cy="72" r="3" />
    <circle cx="98" cy="72" r="3" />
    <circle cx="178" cy="72" r="3" />
  </g>
  <g font-size="13" text-anchor="middle">
    <text x="40" y="102">안 닫음</text>
    <text x="120" y="102">L 로 돌아옴</text>
    <text x="200" y="102">Z</text>
  </g>
</svg>`,
    attrs: [['Z · z', '가장 가까운 앞의 M 까지 선을 긋고 닫아요']],
    see: ['svg-path', 'svg-path-line', 'svg-path-m', 'svg-polygon', 'css:stroke-linecap'],
    kw: 'closepath 닫기 이어지지 않음 모서리 파임 끝 틈 삼각형 경로 명령',
    mdn: 'Web/SVG/Reference/Attribute/d',
  },
  {
    id: 'svg-path-relative', name: 'd 의 소문자 명령', ko: '지금 자리에서 재기', cat: 'svg', lv: 3, kind: 'attr',
    easy: 'path 의 명령을 소문자로 적으면 좌표가 아니라 지금 자리에서 얼마나 갈지로 읽어요. 처음 점 하나만 고치면 모양 그대로 통째로 옮겨져요.',
    pro: 'M, L, H, V, C, S, Q, T, A 모두 소문자 짝이 있어요. 기준은 앞 명령이 끝난 자리예요. c 와 q 의 조절점도 곡선이 시작하는 점에서 재요. 앞 조절점에서 재는 게 아니에요. a 는 끝점의 두 수만 거리로 바뀌고 반지름과 기울기, 0 과 1 은 그대로예요. 한 d 안에 대문자와 소문자를 섞어 써도 돼요.',
    tips: ['같은 모양을 여러 자리에 그릴 때는 d 를 고쳐 베끼는 것보다 use 로 꺼내는 편이 나아요.', '아이콘 파일의 d 가 거의 소문자인 것은 숫자가 작아져 파일이 줄기 때문이에요.', '중간의 수 하나를 고치면 그 뒤가 모두 밀려요. 한 점만 옮기려면 대문자로 적은 쪽이 고치기 쉬워요.'],
    code: `<svg width="118" height="130" viewBox="0 0 118 130">
  <path d="M10 62 l25 -25 l25 25 v36 h-50 z" fill="none"
    stroke="#9aa5e8" stroke-width="2" stroke-dasharray="4 4" />
  <path d="M55 42 l25 -25 l25 25 v36 h-50 z" fill="#3451c6" />
  <text x="59" y="122" font-size="13" text-anchor="middle">소문자</text>
</svg>
<svg width="118" height="130" viewBox="0 0 118 130">
  <path d="M10 62 L35 37 L60 62 V98 H10 Z" fill="none"
    stroke="#9aa5e8" stroke-width="2" stroke-dasharray="4 4" />
  <path d="M55 42 L35 37 L60 62 V98 H10 Z" fill="#b3400a" />
  <text x="59" y="122" font-size="13" text-anchor="middle">대문자</text>
</svg>`,
    attrs: [['l dx dy', '지금 자리에서 그만큼 곧은 선', 'l25 -25'], ['h dx · v dy', '가로나 세로로 그만큼', 'h-50'], ['c · s · q · t', '조절점과 끝점을 모두 곡선의 시작점에서 재요', 'q20 -30 40 0'], ['a', '끝점만 거리로 적어요', 'a20 20 0 0 1 40 0']],
    see: ['svg-path', 'svg-path-m', 'svg-path-line', 'svg-path-curve', 'svg-use'],
    kw: '상대 좌표 절대 좌표 대문자 소문자 차이 통째로 옮기기 relative absolute 경로 명령',
    mdn: 'Web/SVG/Reference/Attribute/d',
  },
  {
    id: 'svg-path-q', name: 'd 의 Q · T', ko: '조절점 하나인 곡선', cat: 'svg', lv: 3, kind: 'attr',
    easy: 'Q 는 조절점 하나와 끝점을 적어 활처럼 휜 선을 그어요. T 는 끝점만 적으면 앞 곡선을 뒤집어 이어서 물결을 만들어요.',
    pro: '곡선은 시작점에서 조절점을 바라보며 떠나고, 조절점 쪽에서 끝점으로 들어와요. 곡선의 한가운데는 조절점과, 두 끝을 이은 선의 한가운데 사이의 딱 중간을 지나요. 그래서 높이 25 인 언덕을 그리려면 조절점을 50 위에 둬요. T 의 조절점은 앞 조절점을 이음매 맞은편으로 옮긴 자리예요. Q 는 모두 C 로 바꿔 그릴 수 있지만 거꾸로는 안 될 때가 많아요.',
    tips: ['T 를 길게 이으면 점 사이가 조금만 들쭉날쭉해도 뒤로 갈수록 크게 출렁일 수 있어요. 고른 물결은 점 사이를 똑같이 둬요.', 'S 자처럼 한 번에 두 방향으로 휘는 선은 Q 하나로 못 그려요. C 를 쓰거나 Q 둘을 이어요.', '둥근 모서리도 Q 로 그려요. 조절점을 원래 꼭짓점에 두면 모서리가 부드럽게 깎여요.'],
    code: `<svg width="240" height="140" viewBox="0 0 240 140">
  <path d="M20 70 L70 10 L120 70 L170 130 L220 70" fill="none"
    stroke="#9aa5e8" stroke-width="2" stroke-dasharray="4 4" />
  <path d="M20 70 Q70 10 120 70 T220 70" fill="none"
    stroke="#3451c6" stroke-width="6" />
  <circle cx="70" cy="10" r="6" fill="#b3400a" />
  <circle cx="170" cy="130" r="5" fill="#fff"
    stroke="#b3400a" stroke-width="2" />
  <g font-size="14">
    <text x="82" y="18">Q 의 조절점</text>
    <text x="50" y="134">T 가 만든 조절점</text>
  </g>
</svg>`,
    attrs: [['Q x1 y1 x y', '조절점과 끝점', 'Q70 10 120 70'], ['T x y', '끝점만. 조절점은 앞 것을 뒤집어 써요', 'T220 70'], ['q · t', '곡선의 시작점에서 잰 거리로 적어요', 'q50 -60 100 0']],
    see: ['svg-path', 'svg-path-curve', 'svg-path-s', 'svg-path-arc', 'svg-path-relative'],
    kw: '이차 베지에 quadratic bezier 곡선 물결 언덕 포물선 제어점 둥근 모서리 경로 명령',
    mdn: 'Web/SVG/Reference/Attribute/d',
  },
  {
    id: 'svg-path-s', name: 'd 의 S', ko: '꺾이지 않게 곡선 잇기', cat: 'svg', lv: 3, kind: 'attr',
    easy: '앞 곡선에 새 곡선을 매끄럽게 이어요. 첫 조절점을 브라우저가 알아서 정해 줘서, 둘째 조절점과 끝점만 적으면 돼요.',
    pro: '첫 조절점은 앞 곡선의 마지막 조절점을 이음매 맞은편으로 똑같이 옮긴 자리예요. 이음매로 들어온 방향과 빠르기 그대로 나가서 꺾인 곳이 보이지 않아요. 앞 명령이 C 나 S 일 때만 그렇게 해요. 다른 명령 뒤에서는 지금 자리를 첫 조절점으로 써요. Q 뒤에 이을 때는 S 가 아니라 T 를 써요.',
    tips: ['일부러 꺾고 싶은 곳에서는 S 대신 C 를 써요. 첫 조절점을 마음대로 둘 수 있어요.', '앞 곡선의 둘째 조절점을 옮기면 S 로 이은 뒤 곡선까지 같이 휘어요. 한쪽만 고치려면 C 로 풀어 적어요.', '점을 여럿 지나는 부드러운 길은 첫 곡선만 C 로, 나머지는 S 로 적으면 짧아요.'],
    code: `<svg width="240" height="140" viewBox="0 0 240 140">
  <g fill="none" stroke="#3451c6" stroke-width="6">
    <path d="M10 60 C10 0 40 0 55 55 C55 55 105 80 105 15" />
    <path d="M135 60 C135 0 165 0 180 55 S230 80 230 15" />
  </g>
  <path d="M165 0 L195 110" stroke="#b3400a" stroke-width="2"
    stroke-dasharray="4 4" />
  <g fill="#b3400a">
    <circle cx="55" cy="55" r="5" />
    <circle cx="180" cy="55" r="5" />
    <circle cx="195" cy="110" r="5" />
  </g>
  <g font-size="14">
    <text x="24" y="130">C 로 꺾임</text>
    <text x="140" y="130">S 로 이음</text>
  </g>
</svg>`,
    attrs: [['S x2 y2 x y', '둘째 조절점과 끝점', 'S230 80 230 15'], ['s', '곡선의 시작점에서 잰 거리로 적어요', 's50 25 50 -40']],
    see: ['svg-path', 'svg-path-curve', 'svg-path-q', 'svg-path-relative', 'make-svg-wave'],
    kw: '삼차 베지에 cubic smooth 부드럽게 이음매 꺾임 제어점 핸들 경로 명령',
    mdn: 'Web/SVG/Reference/Attribute/d',
  },
  {
    id: 'svg-points', name: 'points', ko: '점을 잇는 차례', cat: 'svg', lv: 2, kind: 'attr',
    easy: 'polyline 과 polygon 이 지나갈 점을 차례로 적어요. x 와 y 를 번갈아 적고, 적은 차례대로 선이 이어져요. 같은 점도 차례를 바꾸면 다른 모양이 돼요.',
    pro: '숫자는 빈칸이나 쉼표로 나눠요. 20,80 40,25 처럼 한 점의 두 수는 쉼표로, 점과 점은 빈칸으로 나누면 눈으로 읽기 쉬워요. 줄을 바꿔 적어도 돼요. 좌표는 늘 그림의 왼쪽 위에서 재고, path 처럼 지금 자리에서 재는 법은 없어요. 단위와 퍼센트도 못 적어요. CSS 속성이 아니라서 스타일시트로는 못 바꿔요.',
    tips: ['도형이 모래시계처럼 꼬이면 점의 차례가 엇갈린 거예요. 가장자리를 한 방향으로 돌며 적어요.', 'JS 로 그래프를 그릴 때는 점을 배열로 만들고, join 으로 사이에 빈칸을 넣어 이은 다음 setAttribute 로 적어요.', '굽은 선이 하나라도 섞이면 points 로는 안 돼요. path 로 바꿔 그려요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <g fill="#ffd65a" stroke="#3451c6" stroke-width="4">
    <polygon points="15,95 35,30 85,30 105,95" />
    <polygon points="135,95 205,30 155,30 225,95" />
  </g>
  <g font-size="15" font-weight="700" text-anchor="middle">
    <text x="15" y="116">1</text>
    <text x="35" y="22">2</text>
    <text x="85" y="22">3</text>
    <text x="105" y="116">4</text>
    <text x="135" y="116">1</text>
    <text x="205" y="22">2</text>
    <text x="155" y="22">3</text>
    <text x="225" y="116">4</text>
  </g>
</svg>`,
    attrs: [['points', 'x 와 y 를 번갈아 적은 점들', '15,95 35,30 85,30']],
    see: ['svg-polyline', 'svg-polygon', 'svg-path', 'svg-viewbox', 'make-svg-line-chart', 'js:array-join'],
    kw: '꼭짓점 좌표 목록 점 순서 꼬임 모래시계 사다리꼴 삼각형 별 포인트',
    mdn: 'Web/SVG/Reference/Attribute/points',
  },
  {
    id: 'svg-pathlength', name: 'pathLength', ko: '길이를 100으로 치기', cat: 'svg', lv: 3, kind: 'attr',
    easy: '선의 진짜 길이가 얼마든 정한 숫자로 치게 해요. 100 으로 적어 두면 점선 무늬를 퍼센트처럼 적어서 진행 표시를 쉽게 그려요.',
    pro: 'stroke-dasharray, stroke-dashoffset 과 textPath 의 startOffset 이 이 숫자를 자로 써요. 선의 모양과 크기는 그대로예요. path 말고도 circle, rect, line, ellipse, polyline, polygon 에 적을 수 있어요. JS 의 getTotalLength() 는 이 숫자가 아니라 진짜 길이를 돌려줘요. 0 을 적으면 무늬가 없어지고 이어진 선이 돼요.',
    tips: ['진행 표시는 stroke-dasharray="60 100" 처럼 적어요. 뒤의 수가 100 이면 한 바퀴를 넘지 않아 무늬가 되풀이되지 않아요.', '둥근 선 끝은 0% 에서도 점 하나로 보여요. 0 일 때는 선을 숨겨요.', '이름의 L 은 대문자예요. JS 의 setAttribute 로 넣을 때 pathlength 라고 적으면 듣지 않아요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <g fill="none" stroke="#dbe1ff" stroke-width="10">
    <path d="M10 25 H100" />
    <path d="M10 80 Q35 20 60 80 T110 80" />
    <circle cx="180" cy="55" r="42" />
  </g>
  <g fill="none" stroke="#3451c6" stroke-width="10"
    stroke-dasharray="60 100">
    <path pathLength="100" d="M10 25 H100" />
    <path pathLength="100" d="M10 80 Q35 20 60 80 T110 80" />
    <circle pathLength="100" cx="180" cy="55" r="42" />
  </g>
  <text x="180" y="61" font-size="17" text-anchor="middle">60%</text>
</svg>`,
    attrs: [['pathLength', '선 전체를 이 길이로 쳐요', '100 · 1']],
    see: ['svg-circle', 'svg-path', 'css:stroke-dasharray', 'css:make-ring-progress', 'make-svg-donut-chart', 'svg-textpath'],
    kw: '진행률 퍼센트 게이지 도넛 선 그려지는 애니메이션 대시 길이 정규화 getTotalLength',
    since: 2020,
    mdn: 'Web/SVG/Reference/Attribute/pathLength',
  },
  {
    id: 'svg-textlength', name: 'textLength · lengthAdjust', ko: '글자를 폭에 맞추기', cat: 'svg', lv: 3, kind: 'attr',
    easy: 'SVG 글자가 정한 폭에 딱 맞게 해요. 글꼴이 달라져도 폭이 같아서 글이 칸 밖으로 넘치지 않아요.',
    pro: 'textLength 에 맞출 폭을 그림의 좌표로 적어요. lengthAdjust 의 초깃값 spacing 은 글자 모양은 두고 사이만 벌리거나 좁혀요. spacingAndGlyphs 는 글자까지 옆으로 늘이거나 눌러요. 높이는 어느 쪽이든 그대로예요. 폭이 글보다 좁으면 줄어들기도 해서, spacing 에서는 글자가 서로 겹쳐요. text 에 적어요. tspan 에 적은 것은 파이어폭스가 몰라요.',
    tips: ['원래 폭과 많이 다르면 보기 흉해요. 글꼴마다 조금씩 다른 폭을 붙잡아 두는 데 써요.', '글이 바뀌면 폭도 다시 적어야 해요. 길이가 제각각인 글에는 text-anchor 로 자리만 맞추는 편이 나아요.', '원래 폭이 궁금하면 textLength 를 떼고 콘솔에서 getComputedTextLength() 를 불러 봐요.'],
    code: `<svg width="240" height="130" viewBox="0 0 240 130">
  <path d="M10 0 V130 M230 0 V130" stroke="#b3400a"
    stroke-dasharray="4 4" />
  <g font-size="26" font-weight="700" fill="#3451c6">
    <text x="10" y="34">제주 맑음</text>
    <text x="10" y="76" textLength="220">제주 맑음</text>
    <text x="10" y="118" textLength="220"
      lengthAdjust="spacingAndGlyphs">제주 맑음</text>
  </g>
</svg>`,
    attrs: [['textLength', '글이 차지할 폭', '220'], ['lengthAdjust', '무엇을 바꿔 맞출지. 안 적으면 spacing 이에요', 'spacing · spacingAndGlyphs']],
    see: ['svg-text', 'svg-tspan', 'svg-dx-dy', 'css:letter-spacing', 'css:text-anchor'],
    kw: '글자 폭 자간 늘이기 장평 넘침 꽉 채우기 양쪽 맞춤 간격 텍스트 길이',
    mdn: 'Web/SVG/Reference/Attribute/textLength',
  },
  {
    id: 'svg-dominant-baseline', name: 'dominant-baseline', ko: '글자의 위아래 맞춤', cat: 'svg', lv: 3, kind: 'attr',
    easy: '글자의 어느 높이를 y 에 맞출지 정해요. 안 적으면 글자가 y 선 위에 올라서고, central 을 적으면 글자의 가운데가 선에 와요.',
    pro: 'auto 는 영어 글자가 올라서는 알파벳 기준선이에요. middle 은 소문자 x 높이의 가운데라서, 한글이나 숫자에 쓰면 살짝 위로 치우쳐요. central 은 글자 칸의 가운데예요. hanging 은 글자의 위쪽을 선에 매달아요. 기준선의 자리는 글꼴이 정해서 글꼴이 바뀌면 1, 2px 쯤 움직여요. CSS 속성이기도 해서 스타일시트로 한꺼번에 줄 수도 있어요.',
    tips: ['원이나 단추 한가운데에 글자를 넣을 때는 text-anchor="middle" 과 함께 적어요.', '픽셀까지 맞춰야 하는 숫자는 dominant-baseline 대신 dy="0.35em" 으로 내리기도 해요. 글꼴 정보에 덜 기대요.', '한글과 숫자에는 middle 보다 central 이 눈에 가운데로 보여요.'],
    code: `<svg width="248" height="110" viewBox="0 0 248 110">
  <path d="M0 45 H248" stroke="#b3400a" stroke-width="2" />
  <g font-size="30" font-weight="700" fill="#3451c6">
    <text x="4" y="45">비x</text>
    <text x="68" y="45" dominant-baseline="middle">비x</text>
    <text x="130" y="45" dominant-baseline="central">비x</text>
    <text x="194" y="45" dominant-baseline="hanging">비x</text>
  </g>
  <g font-size="12">
    <text x="8" y="100">auto</text>
    <text x="66" y="100">middle</text>
    <text x="130" y="100">central</text>
    <text x="192" y="100">hanging</text>
  </g>
</svg>`,
    attrs: [['auto', '글자가 선 위에 올라서요. 초깃값이에요'], ['middle', '소문자 x 의 가운데를 맞춰요'], ['central', '글자 칸의 가운데를 맞춰요'], ['hanging', '글자의 위쪽을 선에 매달아요']],
    see: ['svg-text', 'svg-dx-dy', 'svg-x-y', 'css:text-anchor', 'css:idea-baseline'],
    kw: '세로 가운데 정렬 기준선 베이스라인 수직 중앙 글자 위치 어긋남 원 안에 글자',
    mdn: 'Web/SVG/Reference/Attribute/dominant-baseline',
  },
  {
    id: 'svg-dx-dy', name: 'dx · dy', ko: '글자마다 조금씩 밀기', cat: 'svg', lv: 3, kind: 'attr',
    easy: 'SVG 글자를 원래 놓일 자리에서 조금 밀어요. dx 는 옆으로, dy 는 위아래로예요. 수를 여럿 적으면 글자 하나에 하나씩 나눠 가져요.',
    pro: '민 만큼 뒤의 글자도 따라 밀려서 계속 쌓여요. dy="0 12 12 12" 는 글자마다 12씩 더 내려가 계단이 돼요. 적은 수가 글자보다 적으면 나머지는 0 이라, 마지막 글자가 있던 높이를 그대로 이어 가요. 빈칸도 글자 하나로 세요. em 으로 적으면 글자 크기에 맞춰 움직여요. text 와 tspan 에 적고, x 와 y 를 함께 적으면 그 자리에서 다시 밀어요.',
    tips: ['한 글자만 올리려면 바로 다음 수에 같은 만큼을 반대로 적어요. 0 -14 14 처럼요.', '글자 사이를 고르게 벌리는 일에는 dx 보다 CSS 의 letter-spacing 이 편해요.', '글을 바꾸면 수의 자리도 어긋나요. 꾸밈 글자처럼 바뀌지 않는 글에만 써요.'],
    code: `<svg width="240" height="146" viewBox="0 0 240 146">
  <path d="M0 40 H120 M130 40 H240 M10 132 H230" stroke="#b3400a"
    stroke-dasharray="4 4" />
  <g font-size="24" font-weight="700" fill="#3451c6">
    <text x="6" y="40" dx="0 6 6 6">봄바람길</text>
    <text x="134" y="40" dy="0 12 12 12">봄바람길</text>
    <text x="10" y="132" dy="0 -14 14 -14 14 -14">봄바람부는길</text>
  </g>
  <g font-size="13">
    <text x="6" y="62">dx 6씩</text>
    <text x="134" y="92">dy 12씩</text>
    <text x="172" y="126">-14, 14</text>
  </g>
</svg>`,
    attrs: [['dx', '옆으로 밀 만큼. 음수는 왼쪽이에요', '6 · 0 6 6'], ['dy', '아래로 밀 만큼. 음수는 위쪽이에요', '12 · 1.5em']],
    see: ['svg-text', 'svg-tspan', 'svg-text-rotate', 'svg-dominant-baseline', 'css:letter-spacing'],
    kw: '글자 간격 자간 위첨자 아래첨자 출렁이는 글자 계단 글자 옮기기 delta',
    mdn: 'Web/SVG/Reference/Attribute/dx',
  },
  {
    id: 'svg-text-rotate', name: 'text 의 rotate', ko: '글자를 하나씩 돌리기', cat: 'svg', lv: 3, kind: 'attr',
    easy: '글줄은 그대로 두고 글자만 한 자씩 돌려요. 수를 여럿 적으면 글자마다 다른 각도로 기울어져서 장난스러운 제목이 돼요.',
    pro: '각도는 도 단위이고 양수가 시계 방향이에요. 글자는 저마다 기준선 위의 왼쪽 끝을 축으로 돌아요. 수가 하나면 모든 글자에, 글자보다 적으면 마지막 수를 남은 글자가 모두 써요. dx 와 dy 는 남은 글자를 0 으로 두는데 rotate 는 이어 쓰니 서로 달라요. 글자 사이의 간격은 돌리기 전 그대로예요. 글줄을 통째로 기울이려면 transform="rotate()" 를 써요.',
    tips: ['많이 돌리면 옆 글자와 겹쳐요. dx 로 사이를 조금 벌려요.', '글자마다 따로 놓여서 이어 쓰는 필기체나 아랍 글자에는 맞지 않아요.', 'animateMotion 의 rotate 는 이름만 같고 다른 일을 해요. 거기서는 길을 따라 머리를 돌려요.'],
    code: `<svg width="240" height="140" viewBox="0 0 240 140">
  <path d="M8 44 H112 M128 44 H232 M8 124 H112" stroke="#b3400a"
    stroke-dasharray="4 4" />
  <g font-size="24" font-weight="700" fill="#3451c6">
    <text x="10" y="44" rotate="25">바람부네</text>
    <text x="130" y="44" rotate="-20 20 -20 20">바람부네</text>
    <text x="10" y="124" transform="rotate(-15 10 124)">바람부네</text>
  </g>
  <g font-size="13">
    <text x="10" y="70">rotate 25</text>
    <text x="130" y="70">-20 20 -20 20</text>
    <text x="118" y="120">transform 은 통째로</text>
  </g>
</svg>`,
    attrs: [['rotate', '글자를 돌릴 각도. 여럿이면 글자마다 하나씩', '25 · -20 20 -20 20']],
    see: ['svg-text', 'svg-dx-dy', 'svg-transform', 'svg-textpath', 'css:writing-mode'],
    kw: '글자 기울이기 회전 각도 삐뚤빼뚤 비스듬히 제목 꾸미기 글자별 회전',
    mdn: 'Web/SVG/Reference/Attribute/rotate',
  },
  {
    id: 'svg-miterlimit', name: 'stroke-miterlimit', ko: '뾰족한 끝의 한계', cat: 'svg', lv: 3, kind: 'attr',
    easy: '굵은 선이 꺾이는 곳의 뾰족한 끝을 어디까지 봐줄지 정해요. 이 한계를 넘게 길어지면 끝을 싹둑 잘라요.',
    pro: '꺾인 안쪽부터 바깥쪽 끝까지의 길이를 선 굵기로 나눈 값이 한계예요. 초깃값 4 에서는 꺾인 각이 29도보다 좁으면 잘려요. 각이 좁을수록 끝이 길어져서, 90도에는 1.42, 20도에는 5.8 이 있어야 뾰족해요. stroke-linejoin 이 초깃값 miter 일 때만 들어서, round 나 bevel 이면 아무 일도 하지 않아요.',
    tips: ['같은 그림인데 어떤 모서리만 뭉툭하면 고장이 아니라 이 한계 때문이에요. 값을 10 쯤으로 올려 봐요.', '한계를 올리면 좁은 모서리의 끝이 창끝처럼 멀리 나가요. viewBox 밖으로 잘리지 않는지 봐요.', '모서리의 생김새가 들쭉날쭉한 그래프 선은 한계를 만지기보다 stroke-linejoin="round" 가 깔끔해요.'],
    code: `<svg width="240" height="130" viewBox="0 0 240 130">
  <g fill="none" stroke="#9aa5e8" stroke-width="12">
    <path d="M22 98 L34 42 L46 98" />
    <path d="M102 98 L114 42 L126 98" stroke-miterlimit="8" />
    <path d="M172 98 L200 42 L228 98" />
  </g>
  <g fill="none" stroke="#16205e" stroke-width="2">
    <path d="M22 98 L34 42 L46 98" />
    <path d="M102 98 L114 42 L126 98" />
    <path d="M172 98 L200 42 L228 98" />
  </g>
  <g font-size="13" text-anchor="middle">
    <text x="34" y="122">초깃값 4</text>
    <text x="114" y="122">8</text>
    <text x="200" y="122">4, 넓은 각</text>
  </g>
</svg>`,
    attrs: [['stroke-miterlimit', '뾰족한 끝을 선 굵기의 몇 배까지 봐줄지', '4 · 10'], ['stroke-linejoin', '꺾인 곳의 모양. 안 적으면 miter', 'miter · round · bevel']],
    see: ['svg-presentation-attr', 'svg-path-z', 'svg-polyline', 'css:stroke-linecap', 'css:stroke-width'],
    kw: '마이터 모서리 잘림 뭉툭 뾰족하게 각진 꺾인 선 끝 튀어나옴 linejoin',
    mdn: 'Web/SVG/Reference/Attribute/stroke-miterlimit',
  },
  {
    id: 'svg-href', name: 'href · xlink:href', ko: '다른 것을 가리키기', cat: 'svg', lv: 2, kind: 'attr',
    easy: 'SVG 태그가 다른 도형이나 그림, 주소를 가리켜요. 옛 코드에는 xlink:href 로 적혀 있는데, 지금은 앞을 떼고 href 만 적어요.',
    pro: 'use, textPath, mpath 는 # 과 id 로 같은 문서의 것을 가리켜요. image 는 그림 파일, a 는 이동할 주소를 적어요. 그라디언트와 pattern 에 적으면 가리킨 것의 설정을 물려받아요. 둘 다 적혀 있으면 href 가 이겨요. xlink:href 는 표준에서 물러났지만 브라우저는 아직 알아들어요. href 는 사파리 12.1(2019년)부터 모두 돼요.',
    tips: ['svg 파일에 xlink:href 를 쓰려면 xmlns:xlink 도 있어야 해요. 없으면 파일이 통째로 안 열려요.', 'JS 의 setAttribute 로 xlink:href 를 넣으면 화면에 안 나와요. href 로 넣으면 바로 돼요.', '가리킨 id 가 없으면 오류 없이 그냥 안 그려져요. 철자와 앞의 # 부터 봐요.'],
    code: `<svg width="240" height="110" viewBox="0 0 240 110">
  <defs>
    <path id="cloud" d="M24 60 a14 14 0 0 1 2 -28 a22 22 0 0 1 42 -4
      a16 16 0 0 1 4 32 z" />
  </defs>
  <use href="#cloud" x="12" fill="#3451c6" />
  <use xlink:href="#cloud" x="132" fill="#9aa5e8" />
  <g font-size="14" text-anchor="middle">
    <text x="60" y="92">href</text>
    <text x="180" y="92">xlink:href (옛것)</text>
  </g>
</svg>`,
    attrs: [['href="#id"', '같은 문서 안의 것', '#cloud'], ['href="파일"', 'image 의 그림이나 a 의 주소', 'mountain.svg'], ['xlink:href', '옛 이름. 새로 쓸 때는 적지 않아요']],
    see: ['svg-use', 'svg-image', 'svg-a', 'svg-textpath', 'svg-xmlns', 'js:svg-element'],
    kw: 'xlink 엑스링크 네임스페이스 참조 가리키기 연결 링크 use 안 보임 deprecated',
    mdn: 'Web/SVG/Reference/Attribute/href',
  },
  {
    id: 'svg-pattern-units', name: 'patternUnits', ko: '무늬 한 칸을 재는 자', cat: 'svg', lv: 3, kind: 'attr',
    easy: '무늬 한 칸의 크기를 무엇으로 잴지 정해요. 그림의 좌표로 재면 어디서나 같은 칸이고, 도형에 맞춰 재면 도형이 클수록 칸도 커져요.',
    pro: 'patternUnits 는 pattern 의 x, y, width, height 를 재는 자예요. 초깃값 objectBoundingBox 에서 0.25 는 도형 너비의 4분의 1이라 한 줄에 네 칸이 들어가요. patternContentUnits 는 칸 안에 그린 도형을 재는 자이고, 초깃값이 반대로 userSpaceOnUse 예요. 그래서 둘 다 안 적으면 칸은 도형 따라 커지는데 안의 점은 그대로예요. viewBox 를 적으면 patternContentUnits 는 무시돼요.',
    tips: ['점과 줄처럼 크기가 늘 같아야 하는 무늬는 patternUnits="userSpaceOnUse" 로 적어요.', '칸과 그림이 같이 커지게 하려면 pattern 에 viewBox 를 적는 길이 가장 쉬워요.', 'objectBoundingBox 인 채로 width="20" 을 적으면 도형의 스무 배라 한 칸도 다 안 보여요.'],
    code: `<svg width="240" height="136" viewBox="0 0 240 136">
  <pattern id="same" width="18" height="18" patternUnits="userSpaceOnUse">
    <circle cx="9" cy="9" r="5" fill="#3451c6" />
  </pattern>
  <pattern id="fit" width="0.25" height="0.25">
    <circle cx="6" cy="6" r="5" fill="#b3400a" />
  </pattern>
  <g stroke="#9aa5e8">
    <rect x="36" y="4" width="36" height="36" fill="url(#same)" />
    <rect x="18" y="46" width="72" height="72" fill="url(#same)" />
    <rect x="164" y="4" width="48" height="36" fill="url(#fit)" />
    <rect x="132" y="46" width="104" height="72" fill="url(#fit)" />
  </g>
  <g font-size="12" text-anchor="middle">
    <text x="54" y="132">userSpaceOnUse</text>
    <text x="184" y="132">objectBoundingBox</text>
  </g>
</svg>`,
    attrs: [['patternUnits', '칸의 자리와 크기를 재는 자. 안 적으면 objectBoundingBox', 'userSpaceOnUse'], ['patternContentUnits', '칸 안의 그림을 재는 자. 안 적으면 userSpaceOnUse', 'objectBoundingBox']],
    see: ['svg-pattern', 'svg-gradient-units', 'svg-clippath-units', 'svg-mask-units', 'svg-viewbox'],
    kw: '패턴 타일 크기 반복 무늬 하나만 보임 단위 patternContentUnits 바둑판',
    mdn: 'Web/SVG/Reference/Attribute/patternUnits',
  },
  {
    id: 'svg-spreadmethod', name: 'spreadMethod', ko: '색이 끝난 뒤 채우기', cat: 'svg', lv: 3, kind: 'attr',
    easy: '그라디언트가 도형보다 짧을 때 남는 자리를 어떻게 채울지 정해요. 끝 색으로 채우거나, 거울처럼 뒤집거나, 처음부터 되풀이해요.',
    pro: '초깃값 pad 는 앞뒤를 양 끝의 색으로 채워요. reflect 는 방향을 바꿔 가며 이어서 경계가 부드럽고, repeat 은 처음 색으로 뚝 돌아가서 경계가 보여요. 시작 앞쪽과 끝 뒤쪽 모두에 들어요. linearGradient 는 x1 에서 x2 까지, radialGradient 는 r 까지가 한 번이에요. 이 구간이 도형을 다 덮으면 세 값이 똑같아 보여요.',
    tips: ['값을 바꿔도 그대로라면 x2 나 r 부터 줄여요. 다만 사파리는 radialGradient 를 늘 pad 로 그려요. linearGradient 는 처음부터 도형을 끝까지 덮어서 남는 자리가 없어요.', '같은 자리에 stop 을 둘씩 두고 repeat 을 적으면 pattern 없이 줄무늬가 돼요.', 'CSS 배경의 repeating-linear-gradient() 가 repeat 과 같은 일이에요. reflect 는 CSS 에 없어요.'],
    code: `<svg width="240" height="136" viewBox="0 0 240 136">
  <linearGradient id="pad" x1="0.4" x2="0.6">
    <stop offset="0" stop-color="#ffd65a" />
    <stop offset="1" stop-color="#3451c6" />
  </linearGradient>
  <linearGradient id="reflect" href="#pad" spreadMethod="reflect" />
  <linearGradient id="repeat" href="#pad" spreadMethod="repeat" />
  <rect x="60" y="4" width="176" height="34" fill="url(#pad)" />
  <rect x="60" y="48" width="176" height="34" fill="url(#reflect)" />
  <rect x="60" y="92" width="176" height="34" fill="url(#repeat)" />
  <path d="M130.4 0 V136 M165.6 0 V136" stroke="#b3400a"
    stroke-width="2" stroke-dasharray="4 4" />
  <g font-size="14">
    <text x="4" y="26">pad</text>
    <text x="4" y="70">reflect</text>
    <text x="4" y="114">repeat</text>
  </g>
</svg>`,
    attrs: [['pad', '양 끝의 색으로 채워요. 초깃값이에요'], ['reflect', '거울처럼 뒤집으며 이어요'], ['repeat', '처음 색부터 다시 시작해요']],
    see: ['svg-lineargradient', 'svg-radialgradient', 'svg-stop', 'svg-gradient-transform', 'css:fn-repeating-gradient'],
    kw: '그라데이션 반복 줄무늬 되풀이 거울 반사 남는 자리 채우기 repeating',
    mdn: 'Web/SVG/Reference/Attribute/spreadMethod',
  },
  {
    id: 'svg-gradient-transform', name: 'gradientTransform', ko: '색의 방향만 돌리기', cat: 'svg', lv: 3, kind: 'attr',
    easy: '도형은 그대로 두고 안에 칠한 그라디언트만 돌리거나 옮기거나 키워요. 비스듬히 지는 노을빛을 각도 하나로 만들어요.',
    pro: 'transform 과 같은 함수를 적어요. 축의 자리는 gradientUnits 의 자로 재요. 초깃값에서는 도형을 감싼 상자의 왼쪽 위가 0 0, 오른쪽 아래가 1 1 이에요. 그래서 한가운데를 축으로 돌리려면 rotate(45 0.5 0.5) 로 적어요. 먼저 돌리고 나서 도형의 크기로 늘여요. 그래서 정사각형이 아니면 45도로 적어도 눈에는 다른 각도로 보여요. radialGradient 에 scale 을 적으면 타원으로 퍼져요.',
    tips: ['축을 안 적으면 왼쪽 위 구석을 돌아요. rotate(180) 만 적으면 색이 도형 밖으로 나가 한 색으로 칠해져요.', '방향만 바꿀 때는 x1, y1, x2, y2 를 고쳐도 돼요. 각도로 생각하는 게 편하면 이쪽을 써요.', 'pattern 에서는 이름이 patternTransform 이에요.'],
    code: `<svg width="240" height="110" viewBox="0 0 240 110">
  <linearGradient id="dusk">
    <stop offset="0.2" stop-color="#ffd65a" />
    <stop offset="0.8" stop-color="#3451c6" />
  </linearGradient>
  <linearGradient id="slant" href="#dusk"
    gradientTransform="rotate(45 0.5 0.5)" />
  <linearGradient id="down" href="#dusk"
    gradientTransform="rotate(90 0.5 0.5)" />
  <rect x="4" y="6" width="70" height="70" fill="url(#dusk)" />
  <rect x="85" y="6" width="70" height="70" fill="url(#slant)" />
  <rect x="166" y="6" width="70" height="70" fill="url(#down)" />
  <g font-size="13" text-anchor="middle">
    <text x="39" y="98">안 적음</text>
    <text x="120" y="98">rotate 45</text>
    <text x="201" y="98">rotate 90</text>
  </g>
</svg>`,
    attrs: [['rotate(각도 x y)', 'x, y 를 축으로 돌려요', 'rotate(45 0.5 0.5)'], ['translate(x y)', '색을 통째로 옮겨요', 'translate(0.2 0)'], ['scale(x y)', '색이 퍼지는 길이를 바꿔요', 'scale(0.5 1)']],
    see: ['svg-lineargradient', 'svg-gradient-units', 'svg-spreadmethod', 'svg-transform', 'css:fn-linear-gradient'],
    kw: '그라데이션 각도 회전 대각선 비스듬한 기울기 방향 patternTransform',
    mdn: 'Web/SVG/Reference/Attribute/gradientTransform',
  },
  {
    id: 'svg-marker-orient', name: 'orient · refX · refY', ko: '화살촉의 방향과 자리', cat: 'svg', lv: 3, kind: 'attr',
    easy: '선 끝에 붙인 화살촉이 어느 쪽을 볼지, 촉의 어디가 선 끝에 닿을지 정해요. orient="auto" 를 적으면 선을 따라 돌아요.',
    pro: 'orient 의 초깃값은 0 이라 늘 오른쪽을 봐요. auto 는 선이 가는 방향, 숫자는 그 각도로 고정이에요. auto-start-reverse 는 auto 와 같되 marker-start 에 붙은 것만 뒤로 돌려요. 그래서 촉 하나로 양쪽 화살표를 그려요. refX 와 refY 는 marker 의 viewBox 좌표로 적어요. markerUnits 의 초깃값 strokeWidth 는 촉의 크기를 선 굵기의 배수로 재요.',
    tips: ['촉은 오른쪽을 보게 그려요. 위를 보게 그리면 auto 를 적어도 90도 돌아가 있어요.', '선이 촉 밖으로 삐져나오면 refX 를 촉의 뾰족한 끝보다 조금 작게 적어요.', '꺾이는 점의 marker-mid 는 들어오는 방향과 나가는 방향의 가운데를 봐요.'],
    code: `<svg width="240" height="130" viewBox="0 0 240 130">
  <marker id="fixed" viewBox="0 0 10 10" refX="8" refY="5">
    <path d="M0 0 L10 5 L0 10 Z" fill="#b3400a" />
  </marker>
  <marker id="turn" viewBox="0 0 10 10" refX="8" refY="5"
    markerWidth="4" markerHeight="4" orient="auto-start-reverse">
    <path d="M0 0 L10 5 L0 10 Z" fill="#b3400a" />
  </marker>
  <g fill="none" stroke="#3451c6" stroke-width="5">
    <path d="M10 95 L60 25" marker-end="url(#fixed)" />
    <path d="M90 95 L140 25" marker-end="url(#turn)" />
    <path d="M172 88 Q172 25 224 25" marker-start="url(#turn)"
      marker-end="url(#turn)" />
  </g>
  <text x="14" y="122" font-size="13">안 적음</text>
  <text x="120" y="122" font-size="13">auto-start-reverse</text>
</svg>`,
    attrs: [['orient', '촉이 볼 방향. 안 적으면 0', 'auto · auto-start-reverse · 90'], ['refX · refY', '선의 점과 맞닿을 촉 안의 자리', '8'], ['markerWidth · markerHeight', '촉의 크기. 안 적으면 3', '4'], ['markerUnits', '크기를 재는 자. 안 적으면 strokeWidth', 'userSpaceOnUse']],
    see: ['svg-marker', 'svg-path', 'css:marker-props', 'make-svg-arrow', 'svg-viewbox'],
    kw: '화살표 방향 양쪽 화살표 회전 촉 어긋남 삐져나옴 markerUnits 화살 머리',
    mdn: 'Web/SVG/Reference/Attribute/orient',
  },
  {
    id: 'svg-clippath-units', name: 'clipPathUnits', ko: '오릴 모양을 재는 자', cat: 'svg', lv: 3, kind: 'attr',
    easy: '가위로 쓸 모양을 그림의 좌표로 잴지, 오릴 도형에 맞춰 잴지 정해요. 도형에 맞추면 크기가 달라도 저마다 같은 모양으로 잘려요.',
    pro: '초깃값 userSpaceOnUse 에서는 오릴 모양이 그림의 한자리에 붙박여 있어요. 그 자리에 걸치지 않은 도형은 통째로 사라져요. objectBoundingBox 는 도형을 감싼 상자의 왼쪽 위를 0, 오른쪽 아래를 1 로 봐요. 그래서 cx="0.5" 는 늘 한가운데예요. 상자가 정사각형이 아니면 원도 타원으로 눌려요. 여기서 상자는 선 굵기를 뺀 크기예요.',
    tips: ['HTML 요소에 clip-path: url(#이름) 을 걸 때는 objectBoundingBox 를 적어요. 그래야 상자 크기가 바뀌어도 맞아요.', '100 단위로 그려 둔 path 는 안의 도형에 transform="scale(0.01)" 을 적으면 다시 그리지 않아도 돼요.', '오린 것이 통째로 안 보이면 단위부터 봐요. 0 에서 1 사이로 그리고 이 속성을 빼먹은 일이 많아요.'],
    code: `<svg width="240" height="140" viewBox="0 0 240 140">
  <clipPath id="place">
    <circle cx="59" cy="38" r="32" />
  </clipPath>
  <clipPath id="each" clipPathUnits="objectBoundingBox">
    <circle cx="0.5" cy="0.5" r="0.5" />
  </clipPath>
  <path d="M9 6 H109 V70 H9 Z M39 76 H79 V116 H39 Z
    M131 6 H231 V70 H131 Z M161 76 H201 V116 H161 Z"
    fill="none" stroke="#9aa5e8" stroke-dasharray="4 4" />
  <g fill="#3451c6">
    <rect x="9" y="6" width="100" height="64" clip-path="url(#place)" />
    <rect x="39" y="76" width="40" height="40" clip-path="url(#place)" />
    <rect x="131" y="6" width="100" height="64" clip-path="url(#each)" />
    <rect x="161" y="76" width="40" height="40" clip-path="url(#each)" />
  </g>
  <text x="14" y="134" font-size="12">userSpaceOnUse</text>
  <text x="126" y="134" font-size="12">objectBoundingBox</text>
</svg>`,
    attrs: [['userSpaceOnUse', '그림의 좌표로 재요. 초깃값이에요'], ['objectBoundingBox', '오릴 도형의 상자를 0 에서 1 로 봐요']],
    see: ['svg-clippath', 'svg-mask-units', 'svg-gradient-units', 'svg-pattern-units', 'css:clip-path'],
    kw: '클립패스 단위 비율 반응형 자르기 안 보임 사라짐 0 1 사이 HTML 요소 오리기',
    mdn: 'Web/SVG/Reference/Attribute/clipPathUnits',
  },
  {
    id: 'svg-mask-units', name: 'maskUnits', ko: '가리개가 닿는 넓이', cat: 'svg', lv: 3, kind: 'attr',
    easy: '가리개를 어디까지 펼칠지와 그 넓이를 재는 자를 정해요. 굵은 선이나 그림자가 가장자리에서 반듯하게 잘릴 때 여기를 봐요.',
    pro: 'mask 의 x, y, width, height 가 가리개의 넓이이고 maskUnits 가 그 자예요. 초깃값은 도형을 감싼 상자보다 사방으로 10% 넓은 곳까지예요. 그런데 이 상자에는 선 굵기가 들지 않아요. 그래서 굵은 선의 바깥쪽은 넓이 밖으로 나가 사라져요. maskContentUnits 는 안에 그린 도형을 재는 자이고 초깃값은 userSpaceOnUse 예요. objectBoundingBox 로 바꾸면 0 에서 1 로 그려요.',
    tips: ['가로로 반듯한 선에 mask 를 걸면 상자의 높이가 0 이라 통째로 사라져요. maskUnits="userSpaceOnUse" 로 적어요.', '넓이를 그림 전체로 잡으면 잘릴 걱정은 없지만, 넓을수록 그리는 데 힘이 더 들어요.', '두 속성은 초깃값이 서로 반대예요. 하나를 바꿔도 다른 하나는 따라 바뀌지 않아요.'],
    code: `<svg width="240" height="130" viewBox="0 0 240 130">
  <mask id="tight">
    <rect width="240" height="130" fill="#fff" />
    <path d="M0 52 H240" stroke="#000" stroke-width="8" />
  </mask>
  <mask id="wide" maskUnits="userSpaceOnUse"
    x="0" y="0" width="240" height="130">
    <rect width="240" height="130" fill="#fff" />
    <path d="M0 52 H240" stroke="#000" stroke-width="8" />
  </mask>
  <g fill="#ffd65a" stroke="#3451c6" stroke-width="26">
    <circle cx="58" cy="52" r="34" mask="url(#tight)" />
    <circle cx="180" cy="52" r="34" mask="url(#wide)" />
  </g>
  <g font-size="13" text-anchor="middle">
    <text x="58" y="122">안 적음</text>
    <text x="180" y="122">userSpaceOnUse</text>
  </g>
</svg>`,
    attrs: [['maskUnits', '넓이를 재는 자. 안 적으면 objectBoundingBox', 'userSpaceOnUse'], ['x · y', '넓이의 왼쪽 위. 안 적으면 -10%', '0'], ['width · height', '넓이의 크기. 안 적으면 120%', '240'], ['maskContentUnits', '안에 그린 도형을 재는 자. 안 적으면 userSpaceOnUse', 'objectBoundingBox']],
    see: ['svg-mask', 'svg-clippath-units', 'svg-filter-region', 'svg-gradient-units', 'css:mask'],
    kw: '마스크 잘림 영역 단위 선이 잘려요 사라짐 maskContentUnits 가장자리',
    mdn: 'Web/SVG/Reference/Attribute/maskUnits',
  },
  {
    id: 'svg-nested', name: 'svg 안의 svg', ko: '그림 속 작은 그림판', cat: 'svg', lv: 3, kind: 'idea',
    easy: 'svg 안에 svg 를 또 넣어 자리와 자를 따로 가진 작은 그림판을 만들어요. 24칸으로 그린 아이콘을 큰 그림의 원하는 자리에 원하는 크기로 놓아요.',
    pro: '안쪽 svg 에는 x 와 y 로 자리를, width 와 height 로 크기를, viewBox 로 새 자를 적어요. 안의 도형은 새 자로만 재고 퍼센트도 안쪽 크기에서 재요. g 의 transform 과 달리 상자 밖으로 나간 그림은 잘려요. 잘리지 않게 하려면 overflow="visible" 을 적어요. width 와 height 를 안 적으면 100% 라 바깥 그림을 가득 채워요. HTML 에 바로 놓인 svg 의 x 와 y 는 아무 일도 하지 않아요.',
    tips: ['viewBox 를 안 적은 안쪽 svg 는 크기를 줄여도 그림이 안 줄고 잘리기만 해요.', '같은 아이콘을 여러 번 놓을 때는 symbol 에 담고 use 로 꺼내요. 한 번만 놓을 때 안쪽 svg 가 편해요.', '그래프에서 선이 축 밖으로 나가지 않게 가둘 때도 써요. clipPath 를 따로 만들지 않아도 돼요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <rect width="240" height="120" rx="12" fill="#dbe1ff" />
  <svg x="16" y="16" width="88" height="88" viewBox="0 0 24 24">
    <rect width="24" height="24" fill="#fff" />
    <circle cx="16" cy="8" r="11" fill="#ffd65a" />
    <path d="M0 24 L9 11 L18 24 Z" fill="#4f7a5a" />
  </svg>
  <svg x="124" y="60" width="44" height="44" viewBox="0 0 24 24">
    <rect width="24" height="24" fill="#fff" />
    <circle cx="16" cy="8" r="11" fill="#ffd65a" />
    <path d="M0 24 L9 11 L18 24 Z" fill="#4f7a5a" />
  </svg>
  <text x="124" y="32" font-size="13">같은 24칸 그림</text>
  <text x="178" y="100" font-size="13">절반</text>
</svg>`,
    attrs: [['x · y', '바깥 그림에서의 자리', '16'], ['width · height', '바깥 그림에서의 크기', '88'], ['viewBox', '안에서 쓸 새 자', '0 0 24 24'], ['overflow', '밖으로 나간 그림을 보일지. 안 적으면 잘려요', 'visible']],
    see: ['svg-viewbox', 'svg-symbol', 'svg-use', 'svg-g', 'svg-transform', 'svg-clippath'],
    kw: '중첩 svg 겹쳐 넣기 좌표계 새로 아이콘 배치 뷰포트 잘라내기 nested',
    mdn: 'Web/SVG/Reference/Element/svg',
  },
  {
    id: 'svg-currentcolor', name: 'fill="currentColor"', ko: '둘레의 글자색 받기', cat: 'svg', lv: 2, kind: 'idea',
    easy: '도형의 색 자리에 currentColor 를 적으면 그 자리의 글자색으로 칠해져요. 글자색을 바꾸면 아이콘도 같이 바뀌어요.',
    pro: 'currentColor 는 그 요소에 걸린 CSS 의 color 값이에요. color 는 위에서 물려받는 속성이라, 아이콘을 넣은 링크나 단추의 색이 도형까지 내려와요. 마우스를 올렸을 때나 어두운 화면에서 글자색만 바꿔도 따라와요. stroke, stop-color, flood-color 에도 적을 수 있어요. 일부만 따라가게 하려면 나머지 도형에는 색을 바로 적어요. img 나 CSS 배경으로 부른 파일에는 둘레의 글자색이 닿지 않아요.',
    tips: ['적었는데 안 바뀌면 안쪽 도형에 색이 따로 적혀 있는지 봐요. svg 에 적은 것보다 도형에 적은 색이 이겨요.', '그림 프로그램에서 내보낸 아이콘은 fill="#000" 을 fill="currentColor" 로 바꿔 두고 써요.', '색을 두 가지 바꾸고 싶으면 하나는 currentColor, 하나는 CSS 변수로 적어요.'],
    code: `<p class="sun">
  <svg viewBox="0 0 24 24">
    <path d="M12 2 L22 22 H2 Z" fill="currentColor" />
  </svg>
  강릉 폭염 주의
</p>
<p class="rain">
  <svg viewBox="0 0 24 24">
    <path d="M12 2 L22 22 H2 Z" fill="currentColor" />
  </svg>
  부산 호우 주의
</p>
<p class="rain">
  <svg viewBox="0 0 24 24">
    <path d="M12 2 L22 22 H2 Z" fill="#9aa5e8" />
  </svg>
  색을 적은 아이콘
</p>`,
    css: `p {
  margin: 8px 0;
  font-size: 20px;
  font-weight: 700;
}

.sun { color: #b3400a; }
.rain { color: #3451c6; }

svg {
  width: 1em;
  height: 1em;
  vertical-align: -0.1em;
}`,
    attrs: [['fill="currentColor"', '면을 글자색으로 칠해요'], ['stroke="currentColor"', '선을 글자색으로 그려요. fill="none" 과 같이 써요'], ['fill="none"', '비워 둬요']],
    see: ['svg-icon', 'svg-presentation-attr', 'css:val-currentcolor', 'css:fill', 'css:idea-svg-css', 'why-svg-black'],
    kw: '아이콘 색 바꾸기 글자색 따라가기 호버 다크모드 커런트컬러 상속',
    mdn: 'Web/CSS/Reference/Values/color_value',
  },
  {
    id: 'svg-data-uri', name: 'data:image/svg+xml', ko: 'SVG 를 주소 한 줄로', cat: 'svg', lv: 3, kind: 'idea',
    easy: '작은 SVG 를 파일로 두지 않고 주소 자리에 코드째 적어요. CSS 배경이나 img 에 바로 넣어서, 체크 표시나 화살표 같은 작은 그림에 써요.',
    pro: 'data:image/svg+xml, 뒤에 SVG 코드를 이어 적어요. 주소라서 # 은 뜻이 따로 있어요. 색의 # 을 %23 으로 바꾸지 않으면 거기서 주소가 끝나 그림이 깨져요. % 는 %25 로 적어요. base64 로 바꾸지 않아도 되고, 그대로 두는 편이 더 짧고 읽기 쉬워요. 파일로 읽는 것이라 xmlns 가 꼭 있어야 하고, currentColor 와 바깥 CSS 는 닿지 않아요.',
    tips: ['url 은 큰따옴표로 감싸고 SVG 안은 작은따옴표로 적으면 따옴표가 부딪치지 않아요.', 'JS 에서 만들 때는 encodeURIComponent(코드) 로 통째로 바꿔요. 작은따옴표와 괄호는 안 바뀌니 url 은 꼭 큰따옴표로 감싸요.', '여러 곳에서 쓰거나 큰 그림은 파일로 둬요. 주소에 적은 그림은 쓰는 곳마다 코드가 통째로 또 들어가요.'],
    code: `<p class="ok">%23 으로 적음</p>
<p class="broken"># 을 그대로 적음</p>`,
    css: `p {
  margin: 0 0 10px;
  padding: 14px 14px 14px 54px;
  border: 1px solid #9aa5e8;
  border-radius: 8px;
}

.ok {
  background: url("data:image/svg+xml,\\
<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'>\\
<path d='M12 1 L23 22 H1 Z' fill='%23b3400a'/></svg>")
    14px center / 28px no-repeat;
}

.broken {
  background: url("data:image/svg+xml,\\
<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'>\\
<path d='M12 1 L23 22 H1 Z' fill='#b3400a'/></svg>")
    14px center / 28px no-repeat;
}`,
    attrs: [['data:image/svg+xml,', '뒤에 SVG 코드를 그대로 이어요'], ['%23', '# 을 바꿔 적은 것', '%233451c6'], ['%25', '% 를 바꿔 적은 것', '50%25'], ['xmlns', '꼭 적어요', 'http://www.w3.org/2000/svg']],
    see: ['svg-xmlns', 'svg-inline-vs-file', 'css:fn-url', 'css:background-image', 'css:mask-image', 'js:encode-uri-component'],
    kw: '데이터 URI base64 인라인 배경 아이콘 %23 인코딩 안 나옴 주소에 넣기',
    mdn: 'Web/URI/Reference/Schemes/data',
  },
  {
    id: 'svg-switch', name: '<switch>', ko: '맞는 하나만 그리기', cat: 'svg', lv: 3, kind: 'el', box: 'svg',
    easy: '안에 넣은 것 가운데 조건에 맞는 첫 번째 하나만 그려요. 표지판의 글을 보는 사람의 언어에 맞춰 바꿀 때 써요.',
    pro: '위에서부터 systemLanguage 를 보고 처음 맞은 자식 하나만 그려요. 나머지는 화면에 없어요. 조건이 없는 자식은 늘 맞는 것으로 치니 맨 끝에 하나 둬요. ko 라고 적으면 ko-KR 에도 맞아요. 쉼표로 여러 언어를 적을 수도 있어요. 언어는 페이지의 lang 이 아니라 브라우저 설정에서 가져와요. 바로 아래 자식만 고르니, 여러 도형을 한꺼번에 바꾸려면 g 로 묶어요.',
    tips: ['조건이 없는 것을 맨 위에 두면 늘 그것만 나와요. 차례를 거꾸로 적기 쉬워요.', '언어를 고르는 단추가 있는 사이트에는 맞지 않아요. 브라우저 설정만 보니 단추를 눌러도 안 바뀌어요.', 'systemLanguage 는 switch 밖의 도형에도 적을 수 있어요. 언어가 다르면 그 도형만 안 그려져요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <rect x="4" y="10" width="110" height="60" rx="8" fill="#4f7a5a" />
  <rect x="126" y="10" width="110" height="60" rx="8" fill="#4f7a5a" />
  <g font-size="22" font-weight="700" fill="#fff" text-anchor="middle">
    <switch>
      <text x="59" y="48" systemLanguage="ko">제주</text>
      <text x="59" y="48" systemLanguage="en">Jeju</text>
      <text x="59" y="48">JEJU</text>
    </switch>
    <switch>
      <text x="181" y="48" systemLanguage="eo">Insulo</text>
      <text x="181" y="48">나머지</text>
    </switch>
  </g>
  <g font-size="13" text-anchor="middle">
    <text x="59" y="94">ko, en, 나머지</text>
    <text x="181" y="94">eo, 나머지</text>
  </g>
</svg>`,
    attrs: [['systemLanguage', '이 언어를 쓰는 브라우저에서만 그려요. 자식에 적어요', 'ko · en, fr']],
    parent: ['svg', 'svg-g'], child: ['svg-text', 'svg-g', 'svg-foreignobject'],
    see: ['svg-text', 'svg-g', 'svg-foreignobject', 'attr-lang'],
    kw: '스위치 다국어 번역 언어별 systemLanguage 조건 골라 그리기 한국어 영어',
  },
  {
    id: 'svg-view', name: '<view>', ko: '그림의 한 곳 비추기', cat: 'svg', lv: 3, kind: 'el', box: 'svg',
    easy: 'SVG 파일 안에 보여 줄 자리를 이름 붙여 적어 둬요. 주소 끝에 #이름 을 붙이면 그림에서 그 자리만 크게 보여요.',
    pro: 'view 의 viewBox 가 파일의 viewBox 를 대신해요. 파일 하나에 아이콘을 여럿 늘어놓고 img 에서 icons.svg#sun 처럼 하나씩 꺼내 쓸 수 있어요. 이런 파일을 스프라이트라고 해요. 파일에 view 가 없어도 주소 끝에 #svgView(viewBox(98,10,40,40)) 처럼 바로 적으면 돼요. HTML 안에 바로 적은 svg 에는 듣지 않고, 파일을 열거나 img, 배경으로 부를 때만 들어요.',
    tips: ['칸의 비율이 view 의 비율과 다르면 옆의 그림도 같이 보여요. 아이콘끼리 사이를 넉넉히 띄워 둬요.', '색을 바꿔야 하는 아이콘에는 맞지 않아요. 그때는 symbol 과 use 를 써요.', 'view 는 스스로 그려지지 않아요. 도형이 아니라 자리의 이름표예요.'],
    code: `<img alt="산과 해" src="data:image/svg+xml,
  <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 100'>
    <view id='sun' viewBox='98 10 40 40' />
    <rect width='160' height='100' fill='lightblue' />
    <circle cx='118' cy='30' r='14' fill='orange' />
    <path d='M0 100 L48 44 L84 78 L112 56 L160 100 Z' fill='green' />
  </svg>">
<img alt="해" src="data:image/svg+xml,
  <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 100'>
    <view id='sun' viewBox='98 10 40 40' />
    <rect width='160' height='100' fill='lightblue' />
    <circle cx='118' cy='30' r='14' fill='orange' />
    <path d='M0 100 L48 44 L84 78 L112 56 L160 100 Z' fill='green' />
  </svg>#sun">`,
    css: `img {
  width: 116px;
  height: 100px;
  border: 1px solid #9aa5e8;
}`,
    attrs: [['id', '주소 끝에 붙일 이름', 'sun'], ['viewBox', '비출 자리', '98 10 40 40'], ['preserveAspectRatio', '칸과 비율이 다를 때 맞추는 법', 'xMidYMid slice']],
    parent: ['svg'],
    see: ['svg-viewbox', 'svg-symbol', 'svg-inline-vs-file', 'svg-data-uri', 'svg-preserveaspectratio'],
    kw: '뷰 스프라이트 sprite 아이콘 모음 조각 확대 일부만 보기 fragment svgView',
  },
  {
    id: 'svg-desc', name: '<desc>', ko: 'SVG 그림의 긴 설명', cat: 'svg', lv: 3, kind: 'el', box: 'svg', nosee: true,
    easy: '그림에 무엇이 담겼는지 길게 풀어 적어요. 화면에는 안 보이고, 그림을 볼 수 없는 사람에게 화면 낭독기가 읽어 줘요.',
    pro: 'title 이 짧은 이름이면 desc 는 그 뒤에 듣는 설명이에요. title 과 달리 마우스를 올려도 풍선 글이 뜨지 않아요. svg 나 g, 도형의 첫머리에 넣어요. 저절로 읽어 주는지는 브라우저와 낭독기마다 달라서, id 를 붙이고 aria-describedby 로 이어 두는 편이 확실해요. HTML 안에 바로 적은 svg 라면 desc 안에 HTML 태그를 넣어도 svg 가 끊기지 않아요. 다만 읽을 때는 글만 남아요.',
    tips: ['그래프라면 모양보다 읽어 낸 내용을 적어요. 어느 도시가 가장 따뜻한지처럼요.', '모두에게 쓸모 있는 설명이면 desc 에 숨기지 말고 그림 밑에 글로 적어요.', 'img 로 부른 파일의 desc 는 읽히지 않아요. 그때는 alt 에 적어요.'],
    code: `<svg width="240" height="110" viewBox="0 0 240 110" role="img"
  aria-labelledby="name" aria-describedby="more">
  <title id="name">세 도시의 오늘 기온</title>
  <desc id="more">제주가 20도로 가장 높고 강릉이 12도로 가장 낮아요.</desc>
  <g fill="#3451c6">
    <rect x="20" y="30" width="50" height="60" />
    <rect x="95" y="10" width="50" height="80" />
    <rect x="170" y="42" width="50" height="48" />
  </g>
  <g font-size="13" text-anchor="middle">
    <text x="45" y="106">서울</text>
    <text x="120" y="106">제주</text>
    <text x="195" y="106">강릉</text>
  </g>
</svg>`,
    attrs: [['id', 'aria-describedby 로 가리킬 이름', 'more']],
    parent: ['svg', 'svg-g', 'svg-path'],
    see: ['svg-title', 'svg-a11y', 'svg-metadata', 'aria-describedby', 'attr-alt'],
    kw: '대체 텍스트 설명 접근성 낭독기 그래프 풀이 description 숨은 글',
  },
  {
    id: 'svg-metadata', name: '<metadata>', ko: '그림에 딸린 정보', cat: 'svg', lv: 3, kind: 'el', box: 'svg', nosee: true,
    easy: '그림을 누가 언제 그렸는지, 어떻게 써도 되는지 같은 정보를 담아요. 화면에는 나오지 않고 그림 프로그램이나 코드가 읽어요.',
    pro: '안에는 다른 규칙의 XML 이나 글을 자유롭게 넣어요. 그림 프로그램은 보통 RDF 라는 꼴로 만든 사람과 이용 조건을 적어 둬요. 브라우저는 뜻을 풀지 않고 그대로 두며, 낭독기도 읽지 않아요. JS 로는 querySelector 로 찾아 textContent 를 읽을 수 있어요. HTML 에 바로 적은 svg 에서는 안에 p 나 div 를 넣으면 안 돼요. 거기서 svg 가 끊기고 뒤의 도형이 사라져요.',
    tips: ['남의 그림에서 지우기 전에 이용 조건이 적혀 있는지 봐요. 파일을 줄이는 도구는 묻지 않고 지우기도 해요.', '내가 그린 파일을 올릴 때도 한 번 열어 봐요. 이름이나 프로그램 정보가 남아 있을 수 있어요.', '사람이 읽을 설명은 여기 적지 않아요. title 과 desc 에 적어야 낭독기가 읽어요.'],
    code: `<svg width="200" height="110" viewBox="0 0 200 110">
  <metadata>
    {
      "title": "강릉 바다",
      "author": "가람",
      "date": "2026-07-18",
      "license": "출처를 밝히면 써도 돼요"
    }
  </metadata>
  <rect width="200" height="110" fill="#bfd7ff" />
  <circle cx="150" cy="34" r="18" fill="#ffd65a" />
  <path d="M0 74 Q50 54 100 74 T200 74 V110 H0 Z" fill="#3451c6" />
</svg>`,
    parent: ['svg'],
    see: ['svg-title', 'svg-desc', 'svg-xmlns', 'js:query-selector', 'meta'],
    kw: '메타데이터 저작권 라이선스 만든 사람 RDF 파일 줄이기 최적화 숨은 정보',
  },
  {
    id: 'svg-style', name: '<style>', ko: 'SVG 안에 적는 CSS', cat: 'svg', lv: 3, kind: 'el', box: 'svg',
    easy: 'SVG 안에 CSS 를 적어요. 파일로 저장해도 색과 움직임이 그림과 함께 다녀서, img 로 부른 그림에도 그대로 들어요.',
    pro: '어디서 쓰느냐에 따라 닿는 곳이 달라요. 파일을 img 나 배경으로 부르면 그 그림 안에만 들어요. HTML 에 바로 적은 svg 에서는 울타리가 없어서 페이지 전체에 들어요. 예시에서 왼쪽 svg 에 적은 .sky 가 오른쪽 svg 와 글까지 바꿔요. 여기 적은 규칙은 fill 같은 속성보다 이겨요. @media 와 @keyframes 도 쓸 수 있고, 파일 안의 @media 너비는 화면이 아니라 그림이 놓인 크기예요.',
    tips: ['그림 프로그램이 내보낸 파일은 .cls-1 같은 이름을 자주 써요. 둘을 한 페이지에 바로 넣으면 색이 섞여요.', '페이지에 바로 넣을 그림은 앞에 이름을 붙여 .map-sky 처럼 겹치지 않게 지어요.', 'img 로 부른 파일에서는 :hover 가 듣지 않아요. 그림 한 장으로 다뤄서 마우스가 안의 도형에 닿지 않아요.'],
    code: `<svg width="100" height="80" viewBox="0 0 100 80">
  <style>
    .sky { fill: #16205e; color: #b3400a; }
  </style>
  <rect class="sky" width="100" height="80" />
  <circle cx="50" cy="40" r="20" fill="#ffd65a" />
</svg>
<svg width="100" height="80" viewBox="0 0 100 80">
  <rect class="sky" width="100" height="80" fill="#bfd7ff" />
  <circle cx="50" cy="40" r="20" fill="#ffd65a" />
</svg>
<p class="sky">옆 그림과 이 글까지 바뀌어요.</p>`,
    attrs: [['media', '이 조건일 때만 써요', '(max-width: 200px)']],
    parent: ['svg', 'svg-defs'],
    see: ['style', 'svg-presentation-attr', 'svg-inline-vs-file', 'css:idea-svg-css', 'svg-currentcolor'],
    kw: '스타일 파일 안 CSS cls-1 색 섞임 충돌 아이콘 클래스 겹침 호버 안됨',
  },
  {
    id: 'svg-script', name: '<script>', ko: 'SVG 안에 적는 JS', cat: 'svg', lv: 3, kind: 'el', box: 'svg',
    easy: 'SVG 안에 JS 를 적어 도형을 만들거나 바꿔요. 예시에서는 스크립트가 구름 밑에 빗줄기를 그려 넣어요.',
    pro: 'HTML 에 바로 적었을 때, 그리고 파일을 주소창이나 iframe, object 로 열었을 때 돌아요. img 나 CSS 배경으로 부른 파일에서는 안전을 위해 돌지 않아요. JS 의 innerHTML 로 넣은 svg 안의 스크립트도 마찬가지예요. 그래서 이 사전의 목록 그림에는 비가 없고, 실행 창에만 비가 와요. 바깥 파일을 부를 때는 src 가 아니라 href 를 적어요. 도형을 만들 때는 createElementNS 에 SVG 이름을 넘겨요.',
    tips: ['페이지에 바로 넣는 그림이면 보통의 script 에 적어요. 하는 일이 같고 나중에 찾기도 쉬워요.', '남이 올린 svg 파일을 그대로 열어 보여 주면 안의 스크립트도 돌아요. 받을 때 걸러 내요. img 로만 보여 줘도 파일 주소를 바로 열면 스크립트가 돌아요.', '파일 안에서는 코드의 작다 기호가 태그로 읽혀 파일이 깨져요. 코드를 CDATA 구역으로 감싸면 글자로 읽어요.'],
    code: `<svg id="rain" width="240" height="138" viewBox="0 0 240 138">
  <path d="M76 78 a24 24 0 0 1 4 -48 a36 36 0 0 1 68 -4
    a27 27 0 0 1 8 52 z" fill="#9aa5e8" />
  <script>
    const rain = document.querySelector('#rain');
    for (const x of [80, 100, 120, 140, 160]) {
      const drop = document.createElementNS(rain.namespaceURI, 'path');
      drop.setAttribute('d', \`M\${x} 88 l-8 24\`);
      drop.setAttribute('stroke', '#3451c6');
      drop.setAttribute('stroke-width', 5);
      rain.append(drop);
    }
  </script>
  <text x="120" y="132" font-size="13" text-anchor="middle">
    비는 스크립트가 그려요
  </text>
</svg>`,
    attrs: [['href', '바깥 JS 파일. src 는 듣지 않아요', 'rain.js']],
    parent: ['svg'],
    see: ['script', 'js:svg-element', 'svg-inline-vs-file', 'svg-href', 'svg-image'],
    kw: '스크립트 안 돌아감 보안 XSS 업로드 CDATA createElementNS 자바스크립트로 그리기',
  },
  {
    id: 'svg-from-to', name: 'from · to · by', ko: '어디서 어디까지', cat: 'svgfx', lv: 3, kind: 'attr', still: 0.75,
    easy: '움직임이 시작할 값과 끝날 값을 적어요. from 은 처음, to 는 마지막이고, by 는 처음에서 얼마나 바뀔지예요.',
    pro: 'from 을 빼면 도형에 적어 둔 값에서 시작해요. 그래서 to 만 적으면 지금 모습에서 자연스럽게 떠나요. from 이 도형의 값과 다르면 시작할 때 그 자리로 뚝 건너뛰어요. to 와 by 를 둘 다 적으면 to 만 써요. values 가 있으면 셋 다 무시돼요. by 는 더하는 값이라 숫자와 색처럼 더할 수 있는 것에만 들어요. animate, animateTransform, animateMotion 에 적고, set 에는 to 만 있어요.',
    tips: ['도형이 이미 있던 자리에서 떠나야 하면 from 을 적지 않아요. 나중에 자리를 바꿔도 따로 안 고쳐요.', '단위는 도형에 적은 것과 맞춰요. 한쪽만 % 면 이상하게 움직일 수 있어요.', '움직임 줄이기는 저절로 따르지 않아요. CSS 의 @media 로 움직이는 도형을 가리고 멈춘 그림을 보여 줘요.'],
    code: `<svg width="240" height="130" viewBox="0 0 240 130">
  <path d="M120 28 H220 M60 68 H220 M60 108 H110" stroke="#9aa5e8"
    stroke-width="6" />
  <g fill="#3451c6">
    <circle cx="60" cy="28" r="11">
      <animate attributeName="cx" from="120" to="220" dur="2s"
        repeatCount="indefinite" />
    </circle>
    <circle cx="60" cy="68" r="11">
      <animate attributeName="cx" to="220" dur="2s"
        repeatCount="indefinite" />
    </circle>
    <circle cx="60" cy="108" r="11"><animate attributeName="cx"
      by="50" dur="2s" repeatCount="indefinite" /></circle>
  </g>
  <text x="2" y="33" font-size="13">from to</text>
  <text x="2" y="73" font-size="13">to</text>
  <text x="2" y="113" font-size="13">by 50</text>
</svg>`,
    attrs: [['from', '처음 값. 안 적으면 도형의 값', '120'], ['to', '마지막 값', '220'], ['by', '처음 값에 더할 만큼', '50']],
    see: ['svg-animate', 'svg-values', 'svg-additive', 'svg-fill-freeze', 'svg-dur', 'css:mq-prefers-reduced-motion'],
    kw: '시작값 끝값 처음 마지막 건너뜀 뚝 끊김 SMIL 움직임 범위 더하기',
    mdn: 'Web/SVG/Reference/Attribute/from',
  },
  {
    id: 'svg-dur', name: 'dur', ko: '한 번에 걸리는 시간', cat: 'svgfx', lv: 3, kind: 'attr', still: 0.22,
    easy: '움직임이 처음부터 끝까지 한 번 가는 데 걸리는 시간이에요. 숫자가 작을수록 빨라요. 2s 는 2초, 300ms 는 0.3초예요.',
    pro: '단위는 h, min, s, ms 이고, 안 붙이면 초로 읽어요. 00:01:30 처럼 시계 꼴로도 적을 수 있어요. 안 적으면 indefinite 라 끝이 없는 것으로 봐서, animate 는 처음 값에 멈춰 있어요. 0 과 음수는 틀린 값이에요. animateMotion 은 길이 길어도 dur 가 같으면 그만큼 빨리 가요. 빠르기를 맞추려면 길이에 맞춰 dur 도 늘려요.',
    tips: ['누른 것에 답하는 움직임은 0.2s 에서 0.4s 가 알맞아요. 배경에서 도는 것은 몇 초로 느긋하게 둬요.', '여럿을 되풀이할 때 dur 가 서로 다르면 조금씩 어긋나요. 일부러 그러면 반짝이는 별처럼 자연스러워요.', 'CSS 의 animation-duration 과 달리 단위를 빼도 듣지만, 헷갈리지 않게 s 를 붙여요.'],
    code: `<svg width="240" height="130" viewBox="0 0 240 130">
  <path d="M50 28 H226 M50 68 H226 M50 108 H226" stroke="#9aa5e8"
    stroke-width="3" stroke-dasharray="6 6" />
  <g fill="#3451c6">
    <circle cx="50" cy="28" r="11">
      <animate attributeName="cx" to="226" dur="1s"
        repeatCount="indefinite" />
    </circle>
    <circle cx="50" cy="68" r="11">
      <animate attributeName="cx" to="226" dur="2s"
        repeatCount="indefinite" />
    </circle>
    <circle cx="50" cy="108" r="11"><animate attributeName="cx"
      to="226" dur="4s" repeatCount="indefinite" /></circle>
  </g>
  <text x="6" y="33" font-size="14">1s</text>
  <text x="6" y="73" font-size="14">2s</text>
  <text x="6" y="113" font-size="14">4s</text>
</svg>`,
    attrs: [['초', '소수도 돼요', '2s · 0.5s'], ['밀리초', '1000ms 가 1초예요', '300ms'], ['indefinite', '끝없이. 안 적으면 이것이에요. set 에 어울려요']],
    see: ['svg-animate', 'svg-repeatcount', 'svg-begin', 'svg-end', 'css:animation-duration'],
    kw: '지속 시간 속도 빠르기 느리게 빠르게 duration 초 밀리초 안 움직임',
    mdn: 'Web/SVG/Reference/Attribute/dur',
  },
  {
    id: 'svg-repeatcount', name: 'repeatCount · repeatDur', ko: '되풀이할 만큼', cat: 'svgfx', lv: 3, kind: 'attr', still: 0.75,
    easy: '움직임을 몇 번 되풀이할지 정해요. repeatCount 는 횟수로, repeatDur 는 시간으로 적어요. indefinite 를 적으면 끝없이 돌아요.',
    pro: '안 적으면 한 번이에요. 횟수는 1.5 처럼 소수도 돼서 가는 길 한가운데에서 끝낼 수 있어요. repeatDur="5s" 는 5초가 되는 순간 어디에 있든 끝내요. 둘 다 적으면 먼저 끝나는 쪽을 따라요. 되풀이는 늘 처음 값부터 다시예요. CSS 의 alternate 처럼 거꾸로 돌아오는 설정은 없어요. 갔다가 돌아오려면 values 에 처음 값을 한 번 더 적어요.',
    tips: ['끝없이 도는 그림은 글을 읽는 데 방해가 돼요. 5초를 넘기면 멈추는 단추를 두거나 횟수를 정해요.', 'indefinite 의 철자를 틀리면 한 번만 돌고 끝나요. infinite 는 CSS 의 말이에요.', '끝난 자리에 두려면 fill="freeze" 를 같이 적어요. 안 적으면 처음 모습으로 돌아가요.'],
    code: `<svg width="240" height="130" viewBox="0 0 240 130">
  <path d="M84 24 H226 M84 62 H226 M84 100 H226" stroke="#9aa5e8"
    stroke-width="3" stroke-dasharray="6 6" />
  <rect y="124" height="6" fill="#b3400a">
    <animate id="lap" attributeName="width" from="0" to="240" dur="6s"
      begin="0s; lap.end" />
  </rect>
  <g fill="#3451c6">
    <circle cx="84" cy="24" r="10"><animate attributeName="cx" to="226"
      dur="2s" begin="lap.begin" fill="freeze" /></circle>
    <circle cx="84" cy="62" r="10"><animate attributeName="cx" to="226"
      dur="2s" begin="lap.begin" fill="freeze" repeatCount="1.5" /></circle>
    <circle cx="84" cy="100" r="10"><animate attributeName="cx" to="226"
      dur="2s" repeatCount="indefinite" /></circle>
  </g>
  <text x="2" y="29" font-size="13">안 적음</text>
  <text x="2" y="67" font-size="13">1.5</text>
  <text x="2" y="105" font-size="13">indefinite</text>
</svg>`,
    attrs: [['repeatCount', '되풀이할 횟수', '3 · 1.5 · indefinite'], ['repeatDur', '되풀이할 시간', '5s · indefinite']],
    see: ['svg-animate', 'svg-dur', 'svg-fill-freeze', 'svg-values', 'svg-additive', 'css:animation-iteration-count'],
    kw: '반복 횟수 무한 반복 계속 돌기 한 번만 왕복 infinite alternate loop',
    mdn: 'Web/SVG/Reference/Attribute/repeatCount',
  },
  {
    id: 'svg-values', name: 'values', ko: '거쳐 갈 값 늘어놓기', cat: 'svgfx', lv: 3, kind: 'attr', still: 0.42,
    easy: '움직임이 지나갈 값을 차례로 적어요. 둘뿐인 from 과 to 대신 여러 곳을 들르거나, 처음 값을 끝에 또 적어 부드럽게 되돌아오게 해요.',
    pro: '값은 세미콜론으로 나눠요. 전체 시간을 값 사이의 칸 수로 똑같이 나눠 써서, 값이 넷이면 칸은 셋이고 한 칸에 3분의 1씩이에요. 가까운 곳은 천천히, 먼 곳은 빨리 가요. 칸마다 시간을 달리하려면 keyTimes 를 더해요. values 가 있으면 from, to, by 는 무시돼요. animateTransform 에서는 한 칸에 수가 여럿이라 0 60 60; 360 60 60 처럼 적어요.',
    tips: ['되풀이할 때 툭 끊겨 보이면 첫 값과 끝 값을 같게 적어요.', '쉼표로 나누면 안 들어요. 쉼표는 한 값 안의 수를 나눌 때 써요.', '한곳에 잠깐 서 있게 하려면 같은 값을 두 번 이어 적어요.'],
    code: `<svg width="240" height="110" viewBox="0 0 240 110">
  <path d="M20 50 H220" stroke="#9aa5e8" stroke-width="4" />
  <g fill="#ffd65a" stroke="#b3400a" stroke-width="2">
    <circle cx="20" cy="50" r="7" />
    <circle cx="70" cy="50" r="7" />
    <circle cx="220" cy="50" r="7" />
  </g>
  <circle cx="20" cy="50" r="13" fill="#3451c6">
    <animate attributeName="cx" values="20; 70; 220; 20" dur="4s"
      repeatCount="indefinite" />
  </circle>
  <g font-size="14" text-anchor="middle">
    <text x="24" y="86">20</text>
    <text x="70" y="86">70</text>
    <text x="216" y="86">220</text>
    <text x="120" y="22">20; 70; 220; 20</text>
  </g>
</svg>`,
    attrs: [['values', '거쳐 갈 값들. 세미콜론으로 나눠요', '20; 70; 220; 20']],
    see: ['svg-animate', 'svg-keytimes', 'svg-calcmode', 'svg-from-to', 'svg-morph', 'css:at-keyframes'],
    kw: '여러 값 왕복 되돌아오기 키프레임 중간 단계 세미콜론 부드럽게 반복 끊김',
    mdn: 'Web/SVG/Reference/Attribute/values',
  },
  {
    id: 'svg-keytimes', name: 'keyTimes', ko: '값마다 닿을 때', cat: 'svgfx', lv: 3, kind: 'attr', still: 0.5,
    easy: 'values 에 적은 값에 언제 닿을지 정해요. 전체 시간을 0 에서 1 로 보고 적어요. 버스가 정류장에 오래 서 있다가 떠나는 움직임을 만들어요.',
    pro: 'values 와 수가 같아야 해요. 0 으로 시작하고, 뒤의 수가 앞보다 작으면 안 돼요. calcMode 가 linear 나 spline 이면 마지막은 1 이에요. 하나라도 어긋나면 움직임이 통째로 멈춰요. calcMode="paced" 일 때는 무시돼요. animateMotion 에서는 keyPoints 와 짝을 지어 길의 어디쯤에 언제 닿을지 정해요. CSS 의 @keyframes 에 적는 퍼센트와 같은 일이에요.',
    tips: ['꿈쩍도 안 하면 values 와 keyTimes 의 개수부터 세어 봐요.', '초가 아니라 비율이에요. dur="4s" 에서 1초 뒤는 0.25 로 적어요.', '되풀이 사이에 쉬게 하려면 끝 값을 두 번 적고 마지막 칸을 길게 둬요.'],
    code: `<svg width="240" height="130" viewBox="0 0 240 130">
  <path d="M20 94 H220 M20 88 V100 M80 88 V100 M160 88 V100 M220 88 V100"
    stroke="#9aa5e8" stroke-width="2" />
  <path d="M20 80 L80 50 H160 L220 20" fill="none" stroke="#9aa5e8"
    stroke-width="4" />
  <circle cx="20" cy="80" r="10" fill="#3451c6">
    <animate attributeName="cx" from="20" to="220" dur="4s"
      repeatCount="indefinite" />
    <animate attributeName="cy" values="80; 50; 50; 20" dur="4s"
      keyTimes="0; 0.3; 0.7; 1" repeatCount="indefinite" />
  </circle>
  <g font-size="14" text-anchor="middle">
    <text x="20" y="118">0</text>
    <text x="80" y="118">0.3</text>
    <text x="160" y="118">0.7</text>
    <text x="220" y="118">1</text>
    <text x="120" y="38">머무름</text>
  </g>
</svg>`,
    attrs: [['keyTimes', '값마다 닿을 때. 0 에서 1 사이', '0; 0.3; 0.7; 1']],
    see: ['svg-values', 'svg-calcmode', 'svg-keysplines', 'svg-animatemotion', 'css:at-keyframes'],
    kw: '타이밍 비율 멈췄다 가기 머무르기 쉬는 시간 키타임 구간 시간 나누기',
    mdn: 'Web/SVG/Reference/Attribute/keyTimes',
  },
  {
    id: 'svg-calcmode', name: 'calcMode', ko: '값 사이를 잇는 법', cat: 'svgfx', lv: 3, kind: 'attr', still: 0.32,
    easy: '적어 둔 값과 값 사이를 어떻게 지나갈지 정해요. 뚝뚝 건너뛰거나, 칸마다 같은 시간을 쓰거나, 처음부터 끝까지 같은 빠르기로 가요.',
    pro: 'linear 는 값 사이를 고르게 잇는 초깃값이에요. 칸마다 시간이 같아서 넓은 칸에서 빨라져요. paced 는 간 거리에 시간을 맞춰 빠르기가 늘 같아요. discrete 는 중간 없이 건너뛰고, spline 은 keySplines 로 칸마다 빠르기를 휘어요. animateMotion 만 초깃값이 paced 예요. 글자나 visibility 처럼 사이 값이 없는 것은 무엇을 적든 discrete 로 움직여요.',
    tips: ['값이 둘뿐이면 linear 와 paced 는 똑같아요. 셋 이상이고 사이가 고르지 않을 때 달라져요.', '한 장씩 넘기는 그림이나 깜빡임에는 discrete 를 써요. 1초에 세 번 넘게 번쩍이지 않게 해요.', 'spline 이라고만 적고 keySplines 를 빼면 멈춰 버리는 브라우저가 있어요. 늘 짝으로 적어요.'],
    code: `<svg width="240" height="130" viewBox="0 0 240 130">
  <path d="M80 10 V120 M120 10 V120 M226 10 V120" stroke="#b3400a"
    stroke-dasharray="4 4" />
  <g fill="#3451c6">
    <circle cx="80" cy="26" r="10">
      <animate attributeName="cx" values="80; 120; 226" dur="3s"
        repeatCount="indefinite" />
    </circle>
    <circle cx="80" cy="66" r="10">
      <animate attributeName="cx" values="80; 120; 226" dur="3s"
        repeatCount="indefinite" calcMode="paced" />
    </circle>
    <circle cx="80" cy="106" r="10"><animate attributeName="cx"
      values="80; 120; 226" dur="3s" repeatCount="indefinite"
      calcMode="discrete" /></circle>
  </g>
  <text x="2" y="31" font-size="13">linear</text>
  <text x="2" y="71" font-size="13">paced</text>
  <text x="2" y="111" font-size="13">discrete</text>
</svg>`,
    attrs: [['linear', '칸마다 같은 시간. 초깃값이에요'], ['paced', '처음부터 끝까지 같은 빠르기'], ['discrete', '중간 없이 건너뛰어요'], ['spline', 'keySplines 로 칸마다 빠르기를 휘어요']],
    see: ['svg-values', 'svg-keytimes', 'svg-keysplines', 'svg-set', 'css:fn-steps'],
    kw: '보간 등속 일정한 속도 끊어서 스톱모션 계단 부드럽게 linear discrete spline',
    mdn: 'Web/SVG/Reference/Attribute/calcMode',
  },
  {
    id: 'svg-keysplines', name: 'keySplines', ko: '빠르기를 휘는 곡선', cat: 'svgfx', lv: 3, kind: 'attr', still: 0.3,
    easy: '움직임이 천천히 떠나 빨라지거나, 끝에서 부드럽게 멈추게 해요. CSS 의 cubic-bezier() 와 같은 네 숫자를 적어요.',
    pro: 'calcMode="spline" 을 같이 적어야 들어요. 네 수는 두 조절점의 x1 y1 x2 y2 예요. 값과 값 사이의 칸마다 한 묶음이라, values 가 셋이면 묶음은 둘이고 세미콜론으로 나눠요. 수는 모두 0 에서 1 사이여야 해요. cubic-bezier() 와 달리 y 도 1 을 넘을 수 없어요. 지나쳤다 돌아오게 하려면 values 에 지나친 값을 하나 더 적어요.',
    tips: ['CSS 의 ease 는 0.25 0.1 0.25 1, ease-in-out 은 0.42 0 0.58 1 이에요. 그대로 옮겨 적어요.', '묶음의 수는 값의 수보다 하나 적어요. 어긋나면 움직임이 통째로 멈춰요.', '갔다가 돌아오는 움직임은 두 칸 모두에 같은 묶음을 적어야 양쪽 끝에서 부드러워요.'],
    code: `<svg width="240" height="140" viewBox="0 0 240 140">
  <path d="M20 110 H100 V20" fill="none" stroke="#9aa5e8" />
  <path d="M20 110 L88 110 M100 20 L32 20" stroke="#b3400a"
    stroke-width="2" stroke-dasharray="4 4" />
  <path d="M20 110 C88 110 32 20 100 20" fill="none" stroke="#3451c6"
    stroke-width="4" />
  <path d="M150 110 V20 M210 110 V20" stroke="#9aa5e8" stroke-width="3" />
  <circle cx="150" cy="110" r="11" fill="#9aa5e8">
    <animate attributeName="cy" values="110; 20" dur="2s"
      repeatCount="indefinite" />
  </circle>
  <circle cx="210" cy="110" r="11" fill="#3451c6">
    <animate attributeName="cy" values="110; 20" dur="2s"
      calcMode="spline" keySplines="0.85 0 0.15 1"
      repeatCount="indefinite" />
  </circle>
  <text x="16" y="134" font-size="13">0.85 0 0.15 1</text>
  <text x="130" y="134" font-size="13">linear</text>
  <text x="192" y="134" font-size="13">spline</text>
</svg>`,
    attrs: [['keySplines', '칸마다 x1 y1 x2 y2 한 묶음', '0.42 0 0.58 1'], ['calcMode', '꼭 같이 적어요', 'spline']],
    see: ['svg-calcmode', 'svg-keytimes', 'svg-values', 'css:fn-cubic-bezier', 'css:animation-timing-function'],
    kw: '이징 easing 가속 감속 부드럽게 천천히 시작 튕김 베지에 곡선 자연스러운',
    mdn: 'Web/SVG/Reference/Attribute/keySplines',
  },
  {
    id: 'svg-fill-freeze', name: 'fill="freeze"', ko: '끝난 자리에 머물기', cat: 'svgfx', lv: 3, kind: 'attr', still: 0.75,
    easy: '움직임이 끝난 뒤 마지막 모습으로 남아 있게 해요. 안 적으면 끝나자마자 처음 모습으로 뚝 돌아가요.',
    pro: '값은 remove 와 freeze 둘이고 초깃값은 remove 예요. animate, animateTransform, animateMotion, set 에 적어요. 도형을 칠하는 fill 과 이름만 같고 하는 일이 달라요. freeze 는 도형에 적힌 속성을 고치지 않고 화면의 모습만 붙잡아요. JS 의 getAttribute 로 읽으면 처음 값이 나오고, 지금 값은 cx.animVal 처럼 읽어요. CSS 의 animation-fill-mode: forwards 와 같은 일이에요.',
    tips: ['repeatCount 를 indefinite 로 적고 end 도 없으면 끝이 없으니 freeze 도 할 일이 없어요.', '도형의 처음 값을 끝난 모습으로 적고 from 과 to 를 모두 적어도 같은 그림이 돼요. 움직임이 안 돌아도 끝 모습이 보여요.', '앞에서 얼린 움직임이 있어도 뒤에 시작한 움직임이 이겨요. 이어 움직일 때 풀어 줄 필요가 없어요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <rect y="114" height="6" fill="#b3400a">
    <animate id="lap" attributeName="width" from="0" to="240" dur="4s"
      begin="0s; lap.end" />
  </rect>
  <path d="M80 30 H224 M80 80 H224" stroke="#9aa5e8"
    stroke-width="3" stroke-dasharray="6 6" />
  <circle cx="80" cy="30" r="12" fill="#3451c6">
    <animate attributeName="cx" to="224" dur="2s" begin="lap.begin" />
  </circle>
  <circle cx="80" cy="80" r="12" fill="#3451c6">
    <animate attributeName="cx" to="224" dur="2s" begin="lap.begin"
      fill="freeze" />
  </circle>
  <text x="4" y="35" font-size="14">안 적음</text>
  <text x="4" y="85" font-size="14">freeze</text>
</svg>`,
    attrs: [['remove', '처음 모습으로 돌아가요. 초깃값이에요'], ['freeze', '마지막 모습에 머물러요']],
    see: ['svg-animate', 'svg-repeatcount', 'svg-end', 'svg-additive', 'css:animation-fill-mode'],
    kw: '끝나면 돌아가요 원래대로 멈춘 채 유지 마지막 프레임 forwards 되돌아감',
    mdn: 'Web/SVG/Reference/Attribute/fill',
  },
  {
    id: 'svg-additive', name: 'additive · accumulate', ko: '값 위에 더하기', cat: 'svgfx', lv: 3, kind: 'attr', still: 0.75,
    easy: '움직이는 값으로 원래 값을 밀어낼지, 원래 값에 더할지 정해요. accumulate 는 한 바퀴 돌 때마다 앞에서 간 만큼을 쌓아요.',
    pro: '초깃값은 additive="replace" 와 accumulate="none" 이에요. additive="sum" 이면 도형에 적힌 값과 먼저 돌던 움직임의 값에 더해요. accumulate="sum" 이면 두 번째 바퀴부터 앞 바퀴의 마지막 값을 더해서 시작해요. 그래서 되풀이하지 않으면 아무 차이가 없어요. 더할 수 없는 글자나 visibility 에서는 둘 다 무시돼요. by 만 적은 움직임은 저절로 더하기로 돌아요.',
    tips: ['한 도형에 animateTransform 을 둘 걸면 뒤의 것만 보여요. 뒤의 것에 additive="sum" 을 적으면 돌면서 커져요.', 'accumulate 와 repeatCount="indefinite" 를 같이 쓰면 끝없이 멀어져요. 횟수를 꼭 정해요.', 'to 만 적은 움직임에서는 accumulate 가 듣지 않아요. from 이나 values 를 적어요.'],
    code: `<svg width="240" height="136" viewBox="-14 0 240 136">
  <set id="lap" attributeName="opacity" to="1" dur="3s"
    begin="0s; lap.end" />
  <path d="M100 0 V136" stroke="#b3400a" stroke-dasharray="4 4" />
  <path d="M0 32 H40 M100 76 H140 M100 120 H220" stroke="#9aa5e8"
    stroke-width="5" />
  <circle cx="100" cy="32" r="9" fill="#3451c6"><animate
    attributeName="cx" from="0" to="40" dur="1s" repeatCount="3"
    begin="lap.begin" /></circle>
  <circle cx="100" cy="76" r="9" fill="#3451c6"><animate
    attributeName="cx" from="0" to="40" dur="1s" repeatCount="3"
    begin="lap.begin" additive="sum" /></circle>
  <circle cx="100" cy="120" r="9" fill="#3451c6"><animate
    attributeName="cx" from="0" to="40" dur="1s" repeatCount="3"
    begin="lap.begin" additive="sum" accumulate="sum" /></circle>
  <text x="0" y="16" font-size="13">안 적음</text>
  <text x="106" y="60" font-size="13">additive</text>
  <text x="106" y="104" font-size="13">둘 다</text>
</svg>`,
    attrs: [['additive', '원래 값에 더할지. 안 적으면 replace', 'sum'], ['accumulate', '바퀴마다 쌓을지. 안 적으면 none', 'sum']],
    see: ['svg-from-to', 'svg-repeatcount', 'svg-animatetransform', 'svg-fill-freeze', 'css:animation-composition'],
    kw: '누적 쌓기 합치기 움직임 여러 개 겹치기 돌면서 커지기 덮어씀 sum replace',
    mdn: 'Web/SVG/Reference/Attribute/additive',
  },
  {
    id: 'svg-restart', name: 'restart', ko: '다시 시작해도 되는지', cat: 'svgfx', lv: 3, kind: 'attr',
    easy: '움직이는 도중에 또 누르면 어떻게 할지 정해요. 처음부터 다시 돌지, 끝날 때까지 못 들은 척할지, 한 번만 돌고 말지 골라요.',
    pro: '초깃값 always 는 시작할 때가 올 때마다 하던 것을 끊고 처음부터 돌아요. whenNotActive 는 도는 동안 온 신호를 버려요. never 는 한 번 시작하면 페이지를 다시 열 때까지 또 돌지 않아요. 신호는 begin 에 적은 누름이나 시간, JS 의 beginElement() 모두예요. repeatCount 의 되풀이는 다시 시작하는 게 아니라서 never 여도 정한 만큼 돌아요.',
    tips: ['연달아 누르면 움칫거리는 단추 그림은 whenNotActive 로 바꾸면 차분해져요.', 'whenNotActive 와 repeatCount="indefinite" 를 같이 쓰면 끝나지 않아서, 다시 눌러도 아무 일이 없어요.', '예시의 단추를 빠르게 여러 번 눌러 봐요. 한 번만 눌러서는 셋이 똑같아 보여요.'],
    code: `<button id="go">출발</button>
<svg width="240" height="116" viewBox="0 0 240 116">
  <path d="M116 20 H226 M116 58 H226 M116 96 H226" stroke="#9aa5e8"
    stroke-width="3" stroke-dasharray="6 6" />
  <g fill="#3451c6">
    <circle cx="116" cy="20" r="10"><animate attributeName="cx"
      to="226" dur="2s" begin="go.click" /></circle>
    <circle cx="116" cy="58" r="10"><animate attributeName="cx"
      to="226" dur="2s" begin="go.click" restart="whenNotActive" />
    </circle>
    <circle cx="116" cy="96" r="10"><animate attributeName="cx"
      to="226" dur="2s" begin="go.click" restart="never" /></circle>
  </g>
  <g font-size="13">
    <text y="25">always</text>
    <text y="63">whenNotActive</text>
    <text y="101">never</text>
  </g>
</svg>`,
    css: `button {
  display: block;
  margin-bottom: 8px;
}`,
    attrs: [['always', '도는 중이라도 처음부터 다시. 초깃값이에요'], ['whenNotActive', '도는 동안에는 못 들은 척해요'], ['never', '한 번만 돌아요']],
    see: ['svg-begin', 'svg-end', 'svg-repeatcount', 'svg-animate', 'js:element-animate'],
    kw: '여러 번 클릭 연타 다시 재생 한 번만 중복 실행 처음부터 replay',
    mdn: 'Web/SVG/Reference/Attribute/restart',
  },
  {
    id: 'svg-end', name: 'end', ko: '움직임을 끝낼 때', cat: 'svgfx', lv: 3, kind: 'attr',
    easy: '움직임을 도중에 끝낼 때를 정해요. 몇 초 뒤, 단추를 눌렀을 때, 다른 움직임이 시작할 때 가운데서 골라 적어요.',
    pro: '적는 법은 begin 과 같아요. 끝나는 때는 dur 와 repeatCount 로 셈한 때와 end 가운데 먼저 오는 쪽이에요. 그래서 끝없이 도는 움직임도 end 로 멈춰요. 시작하기 전에 누른 것은 없던 일로 쳐요. 하지만 end 에 시간만 적으면 그때가 지난 뒤로는 시작하지 않아요. fill="freeze" 가 있으면 끊긴 그 모습으로 서고, 없으면 처음 모습으로 돌아가요. JS 에서는 endElement() 가 같은 일을 해요.',
    tips: ['다시 시작하면 멈춘 자리가 아니라 처음부터 돌아요. 이어서 돌리려면 JS 의 svg.pauseAnimations() 로 멈춰요.', '5초 넘게 도는 그림에 멈추는 단추를 붙일 때 JS 없이 이것만으로 돼요.', '시간만 적은 end="3s" 는 움직임이 아니라 그림이 열린 때부터 재요. 시작한 뒤로 재려면 dur 나 repeatDur 로 맞춰요.'],
    code: `<svg width="200" height="110" viewBox="0 0 200 110">
  <rect width="200" height="110" rx="12" fill="#bfd7ff" />
  <path d="M97 50 H103 L106 110 H94 Z" fill="#fff" />
  <path d="M100 50 L92 34 L100 4 L108 34 Z M100 50 L118 51 L140 73 L110 65 Z
    M100 50 L90 65 L60 73 L82 51 Z" fill="#3451c6">
    <animateTransform attributeName="transform" type="rotate"
      from="0 100 50" to="360 100 50" dur="4s" repeatCount="indefinite"
      begin="play.click" end="stop.click" fill="freeze" />
  </path>
</svg>
<p>
  <button id="play">돌리기</button>
  <button id="stop">멈추기</button>
</p>`,
    css: `p { margin: 8px 0 0; }`,
    attrs: [['시간', '그림이 열린 때부터', '3s'], ['id.click', '그 요소를 눌렀을 때', 'stop.click'], ['id.begin · id.end', '다른 움직임이 시작하거나 끝날 때', 'next.begin'], ['indefinite', 'endElement() 를 부를 때까지']],
    see: ['svg-begin', 'svg-dur', 'svg-fill-freeze', 'svg-restart', 'svg-animatetransform', 'css:animation-play-state'],
    kw: '멈추기 정지 버튼 끝내기 중단 stop 일시정지 endElement 도중에',
    mdn: 'Web/SVG/Reference/Attribute/end',
  },
  {
    id: 'svg-mpath', name: '<mpath>', ko: '그려 둔 길 빌려 쓰기', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg', still: 0.2,
    easy: '이미 그린 path 를 움직임의 길로 빌려 써요. 눈에 보이는 도로와 차가 달리는 길이 같은 선이라, 도로를 고치면 차도 따라가요.',
    pro: 'animateMotion 안에 하나만 넣고 href 에 # 과 path 의 id 를 적어요. animateMotion 의 path 속성에 좌표를 바로 적는 것과 하는 일이 같아요. 둘 다 있으면 mpath 를 따라요. 길 하나를 여럿이 함께 써도 돼요. 가는 방향은 path 를 그린 방향이에요. 반대로 가려면 keyPoints="1;0" 을 keyTimes="0;1", calcMode="linear" 와 함께 적어요.',
    tips: ['예시의 노란 차는 begin="-3s" 라서 이미 3초 달린 자리에서 시작해요. 여러 대를 띄워 놓을 때 편해요.', '움직이지 않으면 href 의 id 부터 봐요. 없는 id 를 가리켜도 오류가 안 떠요.', '움직임을 싫어하는 사람에게는 CSS 의 prefers-reduced-motion 으로 차를 가리고 길만 보여 줘요.'],
    code: `<svg width="240" height="130" viewBox="0 0 240 130">
  <path id="road" d="M65 20 H175 A45 45 0 0 1 175 110 H65
    A45 45 0 0 1 65 20 Z" fill="#dbe1ff" stroke="#9aa5e8"
    stroke-width="22" />
  <rect class="car" x="-13" y="-7" width="26" height="14" rx="4"
    fill="#b3400a">
    <animateMotion dur="6s" repeatCount="indefinite" rotate="auto">
      <mpath href="#road" />
    </animateMotion>
  </rect>
  <rect class="car" x="-13" y="-7" width="26" height="14" rx="4"
    fill="#ffd65a">
    <animateMotion dur="6s" begin="-3s" repeatCount="indefinite"
      rotate="auto">
      <mpath href="#road" />
    </animateMotion>
  </rect>
</svg>`,
    css: `@media (prefers-reduced-motion: reduce) {
  .car { display: none; }
}`,
    attrs: [['href', '따라갈 path', '#road']],
    parent: ['svg-animatemotion'],
    see: ['svg-animatemotion', 'svg-path', 'svg-textpath', 'svg-href', 'css:offset-path'],
    kw: '엠패스 길 따라가기 경로 재사용 도로 자동차 순환 모션 패스 빙빙',
  },
  {
    id: 'svg-morph', name: 'd 를 바꾸는 움직임', ko: '모양이 서서히 변하기', cat: 'svgfx', lv: 3, kind: 'idea', still: 0.25,
    easy: 'path 의 d 를 움직여서 한 모양이 다른 모양으로 녹아들듯 변하게 해요. 빗방울이 부풀어 해가 되는 그림을 만들어요.',
    pro: '두 d 의 명령 글자와 차례, 수의 개수가 같아야 점끼리 짝을 지어 이어요. 예시는 둘 다 M 하나, C 넷, Z 하나예요. 짝이 안 맞으면 크롬과 파이어폭스는 중간 모양 없이 뚝 바뀌고, 사파리는 모양이 잘리거나 사라져요. 곧은 선도 조절점을 선 위에 둔 C 로 적으면 굽은 선과 짝이 돼요. 크롬과 파이어폭스는 CSS 의 d: path() 로도 되지만 사파리가 아직 몰라서, 모두에게 보이려면 animate 를 써요.',
    tips: ['변하면서 모양이 꼬이면 점의 차례를 봐요. 두 모양 모두 맨 위에서 시작해 같은 방향으로 돌아요.', '점이 적은 쪽에 점을 더해 수를 맞춰요. 같은 자리에 점을 겹쳐 두어도 돼요.', '저절로 멈추지 않으니 움직임을 싫어하는 화면에서는 CSS 로 이 도형을 가리고 멈춘 그림을 둬요.'],
    code: `<svg width="240" height="100" viewBox="0 0 360 150">
  <path fill="#3451c6" d="M60 14 C60 14 98 55 98 76 C98 98 80 110 60 110
    C40 110 22 98 22 76 C22 55 60 14 60 14 Z" />
  <path fill="#ffd65a" d="M300 18 C325 18 346 39 346 64 C346 89 325 110
    300 110 C275 110 254 89 254 64 C254 39 275 18 300 18 Z" />
  <path fill="#4f7a5a">
    <animate attributeName="d" dur="4s" repeatCount="indefinite" values="
      M180 14 C180 14 218 55 218 76 C218 98 200 110 180 110
      C160 110 142 98 142 76 C142 55 180 14 180 14 Z;
      M180 18 C205 18 226 39 226 64 C226 89 205 110 180 110
      C155 110 134 89 134 64 C134 39 155 18 180 18 Z;
      M180 14 C180 14 218 55 218 76 C218 98 200 110 180 110
      C160 110 142 98 142 76 C142 55 180 14 180 14 Z" />
  </path>
  <g font-size="20" text-anchor="middle">
    <text x="60" y="140">처음</text>
    <text x="180" y="140">변하는 중</text>
    <text x="300" y="140">끝</text>
  </g>
</svg>`,
    attrs: [['attributeName="d"', 'path 의 모양을 움직여요'], ['values', '모양들. 세미콜론으로 나눠요'], ['keySplines', '변하는 빠르기를 휘어요', '0.42 0 0.58 1']],
    see: ['svg-animate', 'svg-values', 'svg-path-curve', 'svg-keysplines', 'css:path-d', 'css:clip-path'],
    kw: '모핑 morphing 변신 모양 바꾸기 블롭 물방울 도형 전환 path 애니메이션',
    mdn: 'Web/SVG/Reference/Attribute/d',
  },
  {
    id: 'svg-filter-region', name: 'filter 의 x · y · width', ko: '효과가 닿는 넓이', cat: 'svgfx', lv: 3, kind: 'attr',
    easy: '필터가 그려지는 네모의 자리와 크기를 정해요. 그림자가 칼로 자른 듯 끊기면 이 네모를 넓혀요.',
    pro: '안 적으면 x 와 y 는 -10%, width 와 height 는 120% 예요. 도형을 감싼 상자에서 재고 선 굵기는 상자에 들지 않아요. 도형이 작을수록 10% 도 작아서 그림자가 잘 잘려요. 왼쪽 위로 넓히려면 x 와 y 를 줄이고, 그만큼 width 와 height 도 키워요. filterUnits="userSpaceOnUse" 로 바꾸면 그림의 좌표로 적어요. 필터를 단 도형 자신도 이 네모 밖은 잘려요.',
    tips: ['흐리기는 stdDeviation 의 세 배쯤 번져요. 그만큼 사방에 자리를 둬요.', '가로로 반듯한 선은 상자의 높이가 0 이에요. 필터가 안 걸리거나 선까지 사라지니 userSpaceOnUse 로 넓이를 적어요.', '넉넉하게 잡으려고 1000% 를 적지 않아요. 넓을수록 셈할 점이 많아 느려질 수 있어요.'],
    code: `<svg width="240" height="136" viewBox="0 0 240 136">
  <filter id="cut">
    <feDropShadow dx="24" dy="24" stdDeviation="3" flood-opacity="0.5" />
  </filter>
  <filter id="room" x="-10%" y="-10%" width="170%" height="170%">
    <feDropShadow dx="24" dy="24" stdDeviation="3" flood-opacity="0.5" />
  </filter>
  <circle cx="44" cy="44" r="30" fill="#ffd65a" filter="url(#cut)" />
  <circle cx="158" cy="44" r="30" fill="#ffd65a" filter="url(#room)" />
  <g fill="none" stroke="#b3400a" stroke-dasharray="4 4">
    <rect x="8" y="8" width="72" height="72" />
    <rect x="122" y="8" width="102" height="102" />
  </g>
  <g font-size="14">
    <text x="8" y="130">안 적음</text>
    <text x="122" y="130">170%</text>
  </g>
</svg>`,
    attrs: [['x · y', '네모의 왼쪽 위. 안 적으면 -10%', '-50%'], ['width · height', '네모의 크기. 안 적으면 120%', '200%'], ['filterUnits', '네모를 재는 자. 안 적으면 objectBoundingBox', 'userSpaceOnUse']],
    see: ['svg-filter', 'svg-fedropshadow', 'svg-fegaussianblur', 'svg-mask-units', 'css:fn-drop-shadow'],
    kw: '그림자 잘림 흐림 잘림 끊김 반듯하게 잘려요 필터 영역 filterUnits 넓히기',
    mdn: 'Web/SVG/Reference/Element/filter',
  },
  {
    id: 'svg-femergenode', name: '<feMergeNode>', ko: '겹칠 종이 한 장', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: 'feMerge 안에서 쌓을 그림을 한 장씩 가리켜요. 먼저 적은 것이 밑에 깔려서, 차례만 바꿔도 그림자가 뒤로 가거나 앞을 덮어요.',
    pro: 'in 하나만 적어요. 앞 효과가 result 로 붙인 이름이나 SourceGraphic, SourceAlpha 를 넣어요. in 을 안 적으면 feMerge 바로 앞 효과의 결과를 받아요. 같은 이름을 여러 장 넣어도 되고, 옅은 빛을 두세 번 겹치면 그만큼 진해져요. 두 장만 겹칠 때는 feComposite 의 operator="over" 나 feBlend 로도 같은 그림이 나와요. feMerge 는 셋 이상일 때 짧아요.',
    tips: ['원래 그림이 효과에 덮여 흐릿하면 SourceGraphic 을 맨 마지막에 적었는지 봐요.', 'feMerge 밖에 적으면 아무 일도 안 해요. 닫는 태그의 자리를 봐요.', '이름의 M 과 N 은 대문자예요. JS 의 createElementNS 로 만들 때는 대소문자까지 똑같이 적어요.'],
    code: `<svg width="240" height="110" viewBox="0 0 240 110">
  <filter id="under" x="-20%" y="-20%" width="150%" height="170%">
    <feFlood flood-color="#b3400a" />
    <feComposite operator="in" in2="SourceAlpha" />
    <feOffset dx="12" dy="12" result="shade" />
    <feMerge>
      <feMergeNode in="shade" /> <feMergeNode in="SourceGraphic" />
    </feMerge>
  </filter>
  <filter id="over" x="-20%" y="-20%" width="150%" height="170%">
    <feFlood flood-color="#b3400a" />
    <feComposite operator="in" in2="SourceAlpha" />
    <feOffset dx="12" dy="12" result="shade" />
    <feMerge>
      <feMergeNode in="SourceGraphic" /> <feMergeNode in="shade" />
    </feMerge>
  </filter>
  <path d="M14 14 h80 v60 h-80 z" fill="#ffd65a" filter="url(#under)" />
  <path d="M134 14 h80 v60 h-80 z" fill="#ffd65a" filter="url(#over)" />
</svg>`,
    attrs: [['in', '이 장에 올릴 그림', 'shade · SourceGraphic']],
    parent: ['svg-femerge'],
    see: ['svg-femerge', 'svg-filter-in', 'svg-fecomposite', 'svg-feblend', 'svg-feoffset'],
    kw: '레이어 순서 쌓기 앞뒤 바꾸기 밑에 깔기 위로 합치기 노드',
  },
  {
    id: 'svg-fefunc', name: '<feFuncR> · G · B · A', ko: '한 색만 바꾸는 줄', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '빨강, 초록, 파랑, 투명도 가운데 하나만 골라 세기를 바꿔요. 흰 해에서 빨강을 빼면 하늘색, 파랑을 빼면 노랑이 돼요.',
    pro: 'feComponentTransfer 안에 feFuncR, feFuncG, feFuncB, feFuncA 를 색마다 하나까지 넣어요. 값은 0 에서 1 이고, type="linear" 는 원래 값에 slope 를 곱하고 intercept 를 더해요. slope="0" 은 그 색을 아예 꺼요. type 의 초깃값은 그대로 두는 identity 라서, slope 만 적고 type 을 빼면 아무 일도 없어요. 같은 태그를 둘 적으면 뒤의 것만 써요.',
    tips: ['투명도만 줄이려면 필터보다 opacity 가 쉬워요. feFuncA 는 흐린 그림자의 끝을 또렷하게 끊을 때 써요.', '중간 밝기가 생각과 다르면 filter 에 color-interpolation-filters="sRGB" 를 적어요.', '색이 있는 그림에서 한 색을 끄면 그 색이 있던 곳만 어두워져요. 흰색과 회색에서 차이가 가장 잘 보여요.'],
    code: `<svg width="240" height="96" viewBox="0 0 240 96" fill="#fff">
  <filter id="red"><feComponentTransfer>
    <feFuncR type="linear" slope="0" />
  </feComponentTransfer></filter>
  <filter id="green"><feComponentTransfer>
    <feFuncG type="linear" slope="0" />
  </feComponentTransfer></filter>
  <filter id="blue"><feComponentTransfer>
    <feFuncB type="linear" slope="0" />
  </feComponentTransfer></filter>
  <rect width="240" height="96" rx="10" fill="#16205e" />
  <circle cx="32" cy="38" r="24" />
  <circle cx="91" cy="38" r="24" filter="url(#red)" />
  <circle cx="150" cy="38" r="24" filter="url(#green)" />
  <circle cx="209" cy="38" r="24" filter="url(#blue)" />
  <text y="84" font-size="13"><tspan x="14">그대로</tspan>
    <tspan x="78">R 끔</tspan> <tspan x="137">G 끔</tspan>
    <tspan x="196">B 끔</tspan></text>
</svg>`,
    attrs: [['type', '바꾸는 법. 안 적으면 identity', 'linear · table · discrete · gamma'], ['slope · intercept', 'linear 에서 곱할 수와 더할 수', '0.5'], ['tableValues', 'table 과 discrete 에서 쓸 값들', '0 0.5 1'], ['amplitude · exponent · offset', 'gamma 에서 곡선을 정해요', '2']],
    parent: ['svg-fecomponenttransfer'],
    see: ['svg-fecomponenttransfer', 'svg-fecolormatrix', 'svg-filter', 'css:color-interpolation-filters', 'css:opacity'],
    kw: 'feFuncG feFuncB feFuncA 채널 빨강 빼기 RGB 색 분리 밝기 대비 투명도',
    mdn: 'Web/SVG/Reference/Element/feFuncR',
  },
  {
    id: 'svg-fedistantlight', name: '<feDistantLight>', ko: '해처럼 먼 빛', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '아주 먼 곳에서 오는 햇빛을 만들어요. 어느 쪽에서 얼마나 높이 떠서 비추는지만 각도로 정하고, 그림 어디나 같은 방향으로 비춰요.',
    pro: 'feDiffuseLighting 이나 feSpecularLighting 안에 하나만 넣어요. azimuth 는 빛이 오는 쪽이에요. 0 은 오른쪽, 90 은 아래, 180 은 왼쪽, 270 은 위예요. elevation 은 겉에서 잰 높이라 90 이면 바로 위예요. 둘 다 안 적으면 0 이고, elevation 이 0 이면 평평한 곳이 까맣게 나와요. 방향이 어디서나 같아서 평평한 곳은 밝기가 고르고, 솟거나 파인 가장자리만 달라 보여요.',
    tips: ['누를 것처럼 솟아 보이게 하려면 빛을 위쪽에 둬요. 225 나 315 가 무난해요.', '한 화면의 그림들은 azimuth 를 모두 같게 맞춰요. 해가 둘이면 어색해요.', '평평한 곳의 밝기는 elevation 이 정해요. 전체가 어두우면 60 쯤으로 올려요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <filter id="left">
    <feGaussianBlur in="SourceAlpha" stdDeviation="5" />
    <feDiffuseLighting surfaceScale="6" lighting-color="#ffd65a">
      <feDistantLight azimuth="180" elevation="45" />
    </feDiffuseLighting>
    <feComposite operator="in" in2="SourceGraphic" />
  </filter>
  <filter id="up">
    <feGaussianBlur in="SourceAlpha" stdDeviation="5" />
    <feDiffuseLighting surfaceScale="6" lighting-color="#ffd65a">
      <feDistantLight azimuth="270" elevation="45" />
    </feDiffuseLighting>
    <feComposite operator="in" in2="SourceGraphic" />
  </filter>
  <circle cx="60" cy="46" r="40" filter="url(#left)" />
  <circle cx="180" cy="46" r="40" filter="url(#up)" />
  <text x="34" y="112" font-size="13">180 왼쪽</text>
  <text x="160" y="112" font-size="13">270 위</text>
</svg>`,
    attrs: [['azimuth', '빛이 오는 쪽의 각도', '225'], ['elevation', '빛의 높이 각도. 90 은 바로 위', '45']],
    parent: ['svg-fediffuselighting', 'svg-fespecularlighting'],
    see: ['svg-fediffuselighting', 'svg-fespecularlighting', 'svg-fepointlight', 'svg-fespotlight'],
    kw: '햇빛 조명 방향 각도 입체 엠보싱 볼록 방위각 고도 태양 광원',
  },
  {
    id: 'svg-fepointlight', name: '<fePointLight>', ko: '전구처럼 한 점의 빛', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '한 점에 놓인 전구처럼 사방으로 퍼지는 빛이에요. 전구 바로 밑이 가장 밝고 멀어질수록 어두워져요.',
    pro: 'x 와 y 는 그림의 좌표이고 z 는 겉에서 앞으로 띄운 높이예요. z 가 작으면 빛이 비스듬히 닿아 밝은 곳이 좁고, 크면 넓고 고르게 밝아요. 거리로 빛이 약해지는 게 아니라 닿는 각도 때문에 어두워져요. 셋 다 안 적으면 0 이에요. z 가 0 이면 겉과 나란해서 평평한 곳은 거의 안 밝아요. 도형의 x 나 cx 를 고쳐 옮기면 전구는 따라가지 않으니 전구의 x 와 y 도 같이 고쳐요.',
    tips: ['마우스를 따라다니는 손전등은 JS 로 x 와 y 를 바꿔 만들어요. 넓은 그림에서는 느리니 작은 곳에만 써요.', 'z 를 음수로 적지 않아요. 빛이 뒤에서 비춰 앞이 까매져요.', '평평한 면에 불빛만 얹을 때는 예시처럼 surfaceScale="0" 을 적어요. 가장자리에 검은 줄이 안 생겨요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <filter id="near" x="0" y="0" width="1" height="1">
    <feDiffuseLighting surfaceScale="0" lighting-color="#ffd65a">
      <fePointLight x="58" y="48" z="14" />
    </feDiffuseLighting>
  </filter>
  <filter id="far" x="0" y="0" width="1" height="1">
    <feDiffuseLighting surfaceScale="0" lighting-color="#ffd65a">
      <fePointLight x="182" y="48" z="50" />
    </feDiffuseLighting>
  </filter>
  <rect x="4" y="4" width="108" height="88" filter="url(#near)" />
  <rect x="128" y="4" width="108" height="88" filter="url(#far)" />
  <g font-size="14" text-anchor="middle">
    <text x="58" y="112">z 14</text>
    <text x="182" y="112">z 50</text>
  </g>
</svg>`,
    attrs: [['x · y', '전구의 자리. 그림의 좌표예요', '58'], ['z', '겉에서 앞으로 띄운 높이', '14']],
    parent: ['svg-fediffuselighting', 'svg-fespecularlighting'],
    see: ['svg-fediffuselighting', 'svg-fespecularlighting', 'svg-fedistantlight', 'svg-fespotlight', 'svg-radialgradient'],
    kw: '전구 조명 불빛 등불 가까이 멀리 마우스 따라다니는 빛 광원 점광원',
  },
  {
    id: 'svg-fespotlight', name: '<feSpotLight>', ko: '손전등처럼 모은 빛', cat: 'svgfx', lv: 3, kind: 'el', box: 'svg',
    easy: '손전등이나 무대 조명처럼 한쪽으로 모아 비추는 빛이에요. 빛이 나오는 곳과 향하는 곳, 퍼지는 각도를 정해요.',
    pro: '빛은 x, y, z 에서 나와 pointsAtX, pointsAtY, pointsAtZ 를 향해요. limitingConeAngle 은 가운데 줄기에서 한쪽으로 벌어지는 각도라서, 20 이면 빛 원뿔이 모두 40도예요. 안 적으면 막지 않아서 빛이 넓게 퍼져요. specularExponent 를 키우면 가운데로 빛이 더 몰리고, 안 적으면 1 이에요. 비스듬히 비추면 바닥의 빛이 타원이 돼요.',
    tips: ['pointsAtX 와 pointsAtY 를 빼면 0 이라 그림의 왼쪽 위 구석을 비춰요. 빛이 안 보이면 여기부터 봐요.', '빛의 가장자리가 톱니처럼 보이는 브라우저가 있어요. 결과를 feGaussianBlur 로 살짝 흐리면 부드러워요.', 'feDiffuseLighting 에서는 원뿔 밖이 까맣게 나와요. 원래 그림이 비치게 하려면 feBlend 나 feComposite 로 섞어요.'],
    code: `<svg width="240" height="120" viewBox="0 0 240 120">
  <filter id="thin" x="0" y="0" width="1" height="1">
    <feDiffuseLighting surfaceScale="0" lighting-color="#ffd65a">
      <feSpotLight x="14" y="10" z="60" limitingConeAngle="12"
        pointsAtX="62" pointsAtY="52" />
    </feDiffuseLighting>
  </filter>
  <filter id="broad" x="0" y="0" width="1" height="1">
    <feDiffuseLighting surfaceScale="0" lighting-color="#ffd65a">
      <feSpotLight x="138" y="10" z="60" limitingConeAngle="18"
        pointsAtX="186" pointsAtY="52" />
    </feDiffuseLighting>
  </filter>
  <rect x="4" y="4" width="108" height="88" filter="url(#thin)" />
  <rect x="128" y="4" width="108" height="88" filter="url(#broad)" />
  <text x="40" y="112" font-size="14">12도</text>
  <text x="164" y="112" font-size="14">18도</text>
</svg>`,
    attrs: [['x · y · z', '빛이 나오는 자리', '14'], ['pointsAtX · pointsAtY · pointsAtZ', '빛이 향하는 자리', '62'], ['limitingConeAngle', '가운데 줄기에서 벌어지는 각도', '20'], ['specularExponent', '가운데로 몰리는 정도', '8']],
    parent: ['svg-fediffuselighting', 'svg-fespecularlighting'],
    see: ['svg-fediffuselighting', 'svg-fespecularlighting', 'svg-fepointlight', 'svg-fedistantlight', 'svg-fecomposite'],
    kw: '손전등 무대 조명 스포트라이트 비추기 원뿔 각도 집중 광원 가로등',
  },
] satisfies HtmlEntry[]

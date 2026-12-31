// 함수 · 값 (셋째 묶음): 변형 함수와 필터 함수 하나하나, oklab(), 시스템 색, shape() · ray(), contrast-color(), revert-layer, abs() · sign(), sibling-index()
import type { CssEntry } from '../../types'
import { PIC } from '../stage'

// 바둑판 무늬(투명한 곳이 보이게). fn.ts 와 같은 무늬예요
const CHECKER = 'repeating-conic-gradient(#e3e6ee 0 25%, #fff 0 50%) 0 0 / 16px 16px'
// 변형 무대: 점선 자리(.spot)가 움직이기 전 자리이고 안의 .box 만 움직여요. .spot 의 perspective 로 Z 쪽 움직임이 크기 차이로 보여요
const SPOT = '<div class="spot"><div class="box">상자</div></div>'
const SPOT_CSS = '.spot { display: inline-block; outline: 1px dashed #9aa5e8; background: #f4f5ff; perspective: 300px; }\n.box { padding: 14px 22px; background: #dbe1ff; color: #16205e; font-weight: 600; }'
// perspective() 무대: 위 줄은 부모에 perspective 속성을 준 카드이고, 아래 줄 카드(.box)에 값이 들어가요
const PERS = '<p class="cap">부모에 perspective: 200px 를 준 줄</p><div class="row scene"><span>서울</span><span>부산</span><span>제주</span></div><p class="cap">카드마다 transform 값을 준 줄</p><div class="row"><span class="box">서울</span><span class="box">부산</span><span class="box">제주</span></div>'
const PERS_CSS = '.cap { margin: 0 0 2px; font-size: 12px; color: #5b6170; }\n.row { display: flex; gap: 14px; justify-content: center; width: 240px; margin: 0 auto 6px; padding: 6px 0; outline: 1px dashed #9aa5e8; }\n.row span { padding: 8px 12px; background: #3451c6; color: #fff; font-weight: 700; }\n.scene { perspective: 200px; }\n.scene span { transform: rotateY(45deg); }'
// 필터 무대: 왼쪽은 원래 그림이고, 오른쪽 그림(.box)에만 값이 들어가요
const DUO = `<div class="wrap"><figure><img src="${PIC}" alt=""><figcaption>원래</figcaption></figure><figure><img class="box" src="${PIC}" alt=""><figcaption>값을 준 그림</figcaption></figure></div>`
const DUO_CSS = '.wrap { display: flex; gap: 14px; justify-content: center; }\nfigure { margin: 0; }\nimg { display: block; width: 112px; height: 70px; }\nfigcaption { margin-top: 6px; font-size: 12px; color: #5b6170; }'
// 같은 무대를 바둑판 위에 올려서 투명해진 곳이 보여요
const DUO_SEE = DUO_CSS + `\nfigure { padding: 6px; background: ${CHECKER}; }\nimg { width: 100px; height: 62.5px; }\nfigcaption { background: #fff; }`
// 해와 구름 그림(바탕이 투명해요). 왼쪽 그림은 box-shadow 를 주고, 오른쪽 그림(.box)에 filter 값이 들어가요
const SUN_CLOUD = "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20120%2090'%3E%3Ccircle%20cx='46'%20cy='36'%20r='22'%20fill='%23ffd65a'/%3E%3Cg%20fill='%237b88d9'%3E%3Ccircle%20cx='52'%20cy='62'%20r='16'/%3E%3Ccircle%20cx='74'%20cy='52'%20r='22'/%3E%3Ccircle%20cx='96'%20cy='64'%20r='14'/%3E%3Crect%20x='36'%20y='60'%20width='74'%20height='18'%20rx='9'/%3E%3C/g%3E%3C/svg%3E"
const SHADOW = `<div class="wrap"><figure><img class="plain" src="${SUN_CLOUD}" alt=""><figcaption>box-shadow</figcaption></figure><figure><img class="box" src="${SUN_CLOUD}" alt=""><figcaption>filter 에 넣은 값</figcaption></figure></div>`
const SHADOW_CSS = '.wrap { display: flex; gap: 22px; justify-content: center; padding-top: 4px; }\nfigure { margin: 0; }\nimg { display: block; width: 104px; height: 78px; }\n.plain { box-shadow: 4px 6px 6px rgb(0 0 0 / 0.35); }\nfigcaption { margin-top: 10px; font-size: 12px; color: #5b6170; }'
// 색 견본: 바둑판 위의 색 상자 (fn.ts 와 같은 꼴)
const SWATCH = '<div class="wrap"><div class="box"></div></div>'
const SWATCH_CSS = `.wrap { padding: 10px; border-radius: 10px; background: ${CHECKER}; outline: 1px solid #d5d9e0; }\n.box { width: 170px; height: 80px; border-radius: 6px; }`
// 바탕색 변수(--bg)만 바꿔요. 글자색은 contrast-color() 가 골라요
const LABEL = '<p class="box">제주 맑음 18도</p>'
const LABEL_CSS = '.box { display: inline-block; margin: 0; padding: 18px 26px; border-radius: 10px; font-size: 18px; font-weight: 700; }'
// 기온 막대: 가운데 세로줄이 0도예요. 막대 길이는 abs() 로, 방향과 색은 sign() 으로 정해요
const TEMP = '<div class="wrap"><div class="box"></div></div><p class="axis"><span>-20도</span><span>0도</span><span>20도</span></p>'
const TEMP_CSS = '.wrap { position: relative; width: 240px; height: 36px; margin: 0 auto; background: linear-gradient(#9aa5e8, #9aa5e8) 50% 0 / 2px 100% no-repeat, #f4f5ff; outline: 1px dashed #9aa5e8; }\n.box { position: absolute; left: 50%; top: 8px; height: 20px; border-radius: 4px; }\n.axis { display: flex; justify-content: space-between; width: 240px; margin: 6px auto 0; font-size: 12px; color: #5b6170; }'
// 크기가 다른 상자 둘. % 로 적은 모양은 두 상자에 맞춰 늘고 줄어요. 잘린 곳은 바둑판이 보여요
const PAIR = '<div class="wrap"><div class="box"></div><div class="box small"></div></div>'
const PAIR_CSS = `.wrap { display: flex; gap: 16px; align-items: flex-start; justify-content: center; padding: 10px; background: ${CHECKER}; }\n.box { width: 140px; height: 100px; background: linear-gradient(135deg, #3451c6, #ffd65a); }\n.small { width: 80px; height: 60px; }`
// ray() 무대: 주황 점이 담는 블록(.wrap)의 가운데예요. 화살표(.box)가 길을 따라 오가요
const RAY = '<div class="wrap"><span class="dot"></span><div class="box"></div></div>'
const RAY_CSS = '.wrap { position: relative; width: 240px; height: 140px; margin: 0 auto; background: #eef0ff; outline: 1px dashed #9aa5e8; }\n.dot { position: absolute; left: 116px; top: 66px; width: 8px; height: 8px; border-radius: 50%; background: #b3400a; }\n.box { position: absolute; top: 0; left: 0; width: 24px; height: 16px; background: #3451c6; clip-path: polygon(0 0, 100% 50%, 0 100%); }\n@keyframes d-ray { from { offset-distance: 0%; } to { offset-distance: 100%; } }'
// 도시 막대 다섯. 막대(.box)마다 자기가 몇째인지로 길이를 셈해요
const BARS = '<div class="wrap"><div class="box">서울</div><div class="box">부산</div><div class="box">제주</div><div class="box">강릉</div><div class="box">전주</div></div>'
const BARS_CSS = '.wrap { width: 240px; margin: 0 auto; padding: 3px 4px; outline: 1px dashed #9aa5e8; background: #f4f5ff; text-align: left; }\n.box { box-sizing: border-box; margin: 3px 0; padding: 2px 8px; border-radius: 4px; background: #3451c6; color: #fff; font-size: 13px; white-space: nowrap; }'

export default [
  // ─── 색 ───
  {
    id: 'fn-oklab', name: 'oklab()', ko: '밝기와 두 색 축의 색', cat: 'fn', lv: 3, kind: 'fn',
    easy: '사람 눈에 보이는 밝기(L)와 두 색 축(a, b)으로 색을 적어요. a 는 초록과 빨강 사이, b 는 파랑과 노랑 사이의 자리예요.',
    pro: 'oklab(L a b / A) 에서 L 은 0~1 이나 % 로 적는 밝기예요. a 는 - 쪽이 초록, + 쪽이 빨강이고, b 는 - 쪽이 파랑, + 쪽이 노랑이에요. a 와 b 는 대개 -0.4~0.4 안이고, % 로 적으면 100% 가 0.4 예요. oklch() 는 같은 공간을 진하기와 색상 각도로 적은 꼴이에요. 그래서 두 색을 이을 때 oklab 은 곧게 가로질러 색상이 엉뚱하게 돌지 않고, oklch 는 색상환을 따라 돌아서 가운데도 진해요.',
    tips: ['보색끼리 oklab 으로 이으면 가운데가 회색빛으로 바래요. 가운데도 진하게 하려면 in oklch 를 써요.', '밝기만 바꾸거나 색상만 돌리는 일은 oklch() 가 쉽고, 두 색을 섞거나 이을 때는 oklab 이 고르게 섞여요.', 'getComputedStyle 로 읽어도 rgb() 로 바뀌지 않고 oklab() 꼴 그대로 나와요.'],
    demo: { html: SWATCH, css: SWATCH_CSS, prop: 'background', vals: [['linear-gradient(to right in oklab, #3451c6, #ffd65a)', 'oklab 에서 파랑과 노랑을 이으면 곧게 가로질러 가운데가 회색빛'], ['linear-gradient(to right in oklch, #3451c6, #ffd65a)', '견주기: oklch 는 색상환을 돌아 가운데가 진한 청록'], ['oklab(0.49 -0.01 -0.19)', 'b 가 - 쪽이라 파랑. #3451c6 과 거의 같아요'], ['oklab(0.63 0.22 0.13)', 'a 가 + 쪽이라 빨강. red 와 거의 같아요'], ['oklab(0.6 0 0)', 'a 와 b 가 모두 0 이면 회색'], ['oklab(0.49 -0.01 -0.19 / 50%)', '빗금 뒤는 불투명도. 뒤의 바둑판이 비쳐요']] },
    since: 2023,
    see: ['fn-oklch', 'fn-lab', 'fn-color-mix', 'fn-linear-gradient', 'idea-color-space', 'fn-relative-color'],
    kw: 'OKLab 오케이랩 지각 균일 색 공간 a축 b축 색 보간 그라디언트 섞기 in oklab',
    mdn: 'Web/CSS/color_value/oklab',
  },
  {
    id: 'fn-contrast-color', name: 'contrast-color()', ko: '잘 보이는 글자색 고르기', cat: 'fn', lv: 3, kind: 'fn',
    easy: '바탕색을 넣으면 그 위에서 더 잘 읽히는 글자색을 흰색과 검정 가운데서 골라 줘요. 바탕색이 바뀌어도 글자색을 따로 고르지 않아도 돼요.',
    pro: 'contrast-color(색) 은 넣은 색을 바탕에 칠했을 때 글자와의 대비가 더 큰 쪽을 white 와 black 가운데서 돌려줘요. 대비가 같으면 white 예요. 대비를 재는 셈은 브라우저가 정해요. 명세는 결과가 WCAG 2.1 의 큰 글자 기준(3:1)을 넘기를 바랄 뿐이라, 보통 글자 기준(4.5:1)은 보장하지 않아요. 가운데 밝기의 바탕에서는 어느 쪽도 또렷하지 않을 수 있어요. 앞으로는 후보 색과 셈법을 고르는 꼴이 더해질 예정이에요.',
    tips: ['color: contrast-color(var(--bg)) 처럼 바탕색 변수를 넣으면 테마 색이 바뀌어도 글자색이 따라가요.', '바탕색을 var() 로 넣으면, 이 함수를 모르는 브라우저는 앞 줄의 대체 색 대신 물려받은 글자색을 써요. 옛 브라우저는 @supports 로 챙겨요.', '흰색과 검정만 돌려줘요. 다른 색 글자가 필요하면 직접 고르고 대비를 재 봐요.'],
    demo: { html: LABEL, css: LABEL_CSS, base: 'background: var(--bg); color: contrast-color(var(--bg))', prop: '--bg', vals: [['#3451c6', '진한 파랑에는 흰 글자'], ['#ffd65a', '노랑에는 검은 글자'], ['#b3400a', '주황에는 흰 글자'], ['#dbe1ff', '연파랑에는 검은 글자'], ['#777777', '가운데 회색. 어느 쪽을 골라도 대비가 크지 않아요']] },
    since: 2026,
    see: ['color', 'fn-contrast', 'fn-light-dark', 'fn-var', 'mq-prefers-contrast', 'at-supports'],
    kw: '대비 색 자동 글자색 흰색 검정 접근성 읽기 쉬운 글자 대비 비율 WCAG 텍스트 색',
    mdn: 'Web/CSS/color_value/contrast-color',
  },
  {
    id: 'val-system-color', name: 'Canvas · CanvasText · ButtonFace · LinkText', ko: '사용자 환경의 색', cat: 'fn', lv: 3, kind: 'fn',
    easy: 'Canvas(바탕), CanvasText(글자)처럼 브라우저와 운영체제가 정해 둔 색을 이름으로 불러 써요. 사용자가 고대비 테마를 켜면 이 색들도 함께 바뀌어요.',
    pro: '짝을 지어 써요. Canvas 와 CanvasText 는 바탕과 글자, ButtonFace 와 ButtonText 는 단추, Field 와 FieldText 는 입력 칸, Highlight 와 HighlightText 는 고른 글자예요. LinkText, VisitedText, ActiveText 는 링크 글자, GrayText 는 쓸 수 없는 것의 글자예요. 실제 색은 color-scheme 에 따라 밝은 쪽과 어두운 쪽이 달라요. forced-colors: active 일 때 브라우저가 칠하는 색이 바로 이 색들이라, 그 안에서 색을 적을 때 써요. 대소문자는 가리지 않아요.',
    tips: ['짝이 아닌 색끼리 쓰면 어떤 테마에서는 바탕과 글자가 같은 색이 될 수 있어요.', 'ButtonBorder, Mark, MarkText 처럼 나중에 생긴 이름은 브라우저마다 지원한 때가 달라서, 앞 줄에 다른 색을 먼저 적어 둬요.', 'AccentColor 와 AccentColorText 는 강조된 컨트롤의 바탕과 글자예요. 같은 이름이어도 브라우저마다 나오는 색이 달라요.'],
    code: `.card {
  margin: 0 0 8px;
  padding: 8px 12px;
  border: 1px solid CanvasText;
  background: Canvas;
  color: CanvasText;
}
.card p { margin: 0 0 6px; }
.dark { color-scheme: dark; }
a { color: LinkText; }
button {
  border: 1px solid ButtonText;
  background: ButtonFace;
  color: ButtonText;
}
.pick {
  background: Highlight;
  color: HighlightText;
}`,
    html: `<div class="card">
  <p>오늘의 날씨: <span class="pick">제주 맑음</span></p>
  <a href="#">자세히 보기</a>
  <button>새로고침</button>
</div>
<div class="card dark">
  <p>오늘의 날씨: <span class="pick">제주 맑음</span></p>
  <a href="#">자세히 보기</a>
  <button>새로고침</button>
</div>
<p>아래 카드는 color-scheme: dark 라서 같은 이름이 어두운 쪽 색이 돼요.</p>`,
    see: ['mq-forced-colors', 'color-scheme', 'val-color-names', 'fn-light-dark', 'accent-color', 'mq-prefers-contrast'],
    kw: '시스템 색상 system color 고대비 강제 색 forced colors 운영체제 색 테마 색 Highlight GrayText Field AccentColor',
    mdn: 'Web/CSS/system-color',
  },
  // ─── 셈 ───
  {
    id: 'fn-abs-sign', name: 'abs() · sign()', ko: '절댓값과 부호', cat: 'fn', lv: 3, kind: 'fn',
    easy: 'abs() 는 값에서 - 부호를 떼어 크기만 남기고, sign() 은 양수면 1, 음수면 -1, 0 이면 0 을 돌려줘요. 변수 하나에서 크기와 방향을 나눠 쓸 때 좋아요.',
    pro: 'abs(A) 는 A 와 같은 종류의 값을 돌려줘서 abs(-20px) 는 20px 이에요. sign(A) 는 A 가 길이든 각도든 단위 없는 숫자 -1, 0, 1 을 돌려줘요. 그래서 길이로 쓰려면 calc(sign(var(--x)) * 10px) 처럼 곱해요. 둘 다 calc() 없이 값 자리에 바로 써도 돼요. % 는 기준 크기로 바꾼 다음 셈해서, background-position 처럼 % 가 음수 길이가 되는 곳에서는 sign(10%) 가 -1 일 수도 있어요.',
    tips: ['크롬은 138 판(2025년 6월)부터 지원해요. 못 쓰는 브라우저에서는 max(A, -1 * A) 로 같은 절댓값을 셈해요.', 'sign() 은 단위 없는 숫자라서 calc(sign(-5px) + 1px) 처럼 길이와 바로 더하면 틀린 값이에요.', '0 이 들어오면 sign() 도 0 이라서, 거기에 곱한 값은 모두 0 이 돼요.'],
    demo: { html: TEMP, css: TEMP_CSS, base: 'width: calc(abs(var(--t)) * 6px); translate: calc((sign(var(--t)) - 1) * 50%) 0; background: hsl(calc(30 + (1 - sign(var(--t))) * 100) 70% 50%)', prop: '--t', vals: [['-12', '영하 12도. 막대가 왼쪽으로 12도만큼, 파랑'], ['18', '18도. 막대가 오른쪽으로 18도만큼, 주황'], ['-3', '영하 3도. 짧은 파랑'], ['0', 'sign(0) 은 0 이고 길이도 0 이라 막대가 없어요']] },
    since: 2025,
    see: ['fn-calc', 'fn-min', 'fn-round', 'fn-var', 'js:math-abs', 'js:math-sign'],
    kw: '절댓값 부호 양수 음수 방향 크기 앱솔루트 사인 시그넘 수학 함수 음수 값',
    mdn: 'Web/CSS/abs',
  },
  // ─── 모양 · 길 ───
  {
    id: 'fn-shape', name: 'shape()', ko: '명령으로 그리는 모양', cat: 'fn', lv: 3, kind: 'fn',
    easy: '시작점에서 선과 곡선을 하나씩 이어 그려 자유로운 모양을 만들어요. path() 와 같은 일을 하지만 % 를 쓸 수 있어서 요소 크기에 맞춰 늘고 줄어요.',
    pro: 'shape(from 시작점, 명령, …) 꼴이고 명령은 쉼표로 나눠요. line, hline, vline 은 곧은 선, curve 와 smooth 는 베지에 곡선, arc 는 호, move 는 선을 끊고 옮기기, close 는 처음 점으로 닫기예요. to 뒤에는 끝점을, by 뒤에는 앞 점에서 옮길 만큼을 적어요. 곡선의 조절점은 with 뒤에, 호의 반지름은 of 뒤에 적어요. path() 는 픽셀 숫자만 받지만 shape() 는 %, calc(), var() 를 받아 상자 크기를 따라가요. clip-path 와 offset-path 에 써요.',
    tips: ['SVG 경로의 첫 M 은 from, 나머지 M 은 move, L 은 line, C 와 Q 는 curve, A 는 arc, Z 는 close 로 옮겨 적어요.', '명령의 수와 종류가 같은 두 shape() 사이는 부드럽게 바뀌어서, 모양이 변하는 움직임을 만들 수 있어요.', '파이어폭스는 148 판(2026년 2월)부터 지원해요. 옛 브라우저를 위해 앞 줄에 polygon() 이나 path() 값을 먼저 둬요.'],
    demo: { html: PAIR, css: PAIR_CSS, prop: 'clip-path', vals: [['shape(from 0 0, hline to 100%, vline to 75%, hline to 40%, line to 25% 100%, line to 25% 75%, hline to 0, close)', '말풍선. % 로 적어서 두 상자 모두 같은 모양이에요'], ['path("M 0 0 H 140 V 75 H 56 L 35 100 L 35 75 H 0 Z")', '견주기: 같은 말풍선을 path() 픽셀로. 작은 상자는 꼬리 없는 네모가 돼요'], ['shape(from 0 0, hline to 100%, vline to 80%, curve to 50% 80% with 75% 100%, smooth to 0 80%, close)', '아래 변을 물결처럼. smooth 가 앞 곡선에 매끄럽게 이어요'], ['shape(from 0 100%, vline to 50%, arc to 100% 50% of 50% 50% cw, vline to 100%, close)', 'arc 로 둥근 지붕을 얹은 아치'], ['shape(from 0 100%, line by 50% -100%, line by 50% 100%, close)', 'by 는 앞 점에서 옮길 만큼. 세모']] },
    since: 2026,
    see: ['fn-basic-shape', 'clip-path', 'offset-path', 'fn-ray', 'path-d', 'html:svg'],
    kw: '셰이프 자유 도형 경로 패스 반응형 경로 곡선 베지에 말풍선 물결 아치 모양 자르기',
    mdn: 'Web/CSS/basic-shape/shape',
  },
  {
    id: 'fn-ray', name: 'ray()', ko: '한 방향으로 뻗은 길', cat: 'fn', lv: 3, kind: 'fn',
    easy: 'offset-path 에 적어 한 점에서 정한 각도로 곧게 뻗은 길을 만들어요. offset-distance 를 늘리면 요소가 그 길을 따라 나아가요.',
    pro: 'ray(각도 크기 contain at 시작점) 꼴이고 각도 말고는 빼도 돼요. 0deg 가 위쪽이고 시계 방향으로 커져요. 크기는 길의 길이로, 기본 closest-side 는 가장 가까운 변까지, farthest-side 는 가장 먼 변까지, closest-corner 와 farthest-corner 는 모서리까지, sides 는 그 방향으로 가다 변에 닿을 때까지예요. 변과 모서리는 담는 블록의 것이에요. contain 을 적으면 끝에서도 요소가 삐져나가지 않게 길을 줄여요. at 을 빼면 offset-position 을 따르고, 초깃값이면 담는 블록의 가운데예요.',
    tips: ['요소는 길 방향으로 돌아서, ray(0deg) 에서는 오른쪽을 보던 요소가 위를 봐요. 돌지 않게 하려면 offset-rotate: 0deg 를 줘요.', '가운데에서 여러 방향으로 펼치는 메뉴는 요소마다 각도만 다른 ray() 를 주고 offset-distance 를 같게 둬요.', 'sides 로 변까지 가면 끝에서 요소의 반쯤이 밖으로 나가요. contain 을 함께 적어 안에 둬요.'],
    demo: { html: RAY, css: RAY_CSS, base: 'animation: d-ray 2s ease-in-out infinite alternate', prop: 'offset-path', vals: [['ray(45deg)', '오른쪽 위 45도로. 기본은 가장 가까운 변까지의 거리만큼 가요'], ['ray(90deg sides)', '오른쪽으로 변에 닿을 때까지. 끝에서 반쯤 삐져나가요'], ['ray(90deg sides contain)', 'contain 을 더하면 끝에서도 상자 안에 있어요'], ['ray(300deg closest-corner)', '왼쪽 위로, 모서리까지의 거리만큼 가요'], ['ray(0deg sides at 20% 80%)', '시작점을 왼쪽 아래로 옮겨 위쪽 변까지'], ['none', '견주기: 길이 없어 왼쪽 위 제자리에 있어요']] },
    since: 2024,
    see: ['offset-path', 'offset-distance', 'fn-basic-shape', 'at-keyframes', 'unit-deg', 'fn-trig'],
    kw: '레이 직선 경로 방향 각도로 이동 모션 패스 방사형 배치 원형 메뉴 뻗기',
    mdn: 'Web/CSS/ray',
  },
  // ─── 변형 함수 ───
  {
    id: 'fn-translate', name: 'translate() · translateX() · translateY() · translateZ() · translate3d()', ko: '축을 따라 옮기기', cat: 'fn', lv: 2, kind: 'fn',
    easy: 'transform 에 적어 요소를 가로(X), 세로(Y), 앞뒤(Z)로 옮겨요. translate(20px, 10px) 는 오른쪽으로 20, 아래로 10픽셀 옮겨요.',
    pro: 'translate(x, y) 는 둘째 값을 빼면 0 이라 가로로만 옮겨요. translateX(), translateY(), translateZ() 는 한 축만, translate3d(x, y, z) 는 세 축을 함께 옮겨요. x 와 y 의 % 는 요소 자신의 테두리 상자 크기가 기준이고, z 에는 % 를 쓸 수 없어요. 그려지는 자리만 바뀌어 이웃의 배치는 그대로지만, 넘친 부분은 스크롤 영역에 들어가요. z 로 옮긴 것은 원근이 있어야 크기 차이로 보여요.',
    tips: ['top: 50%; left: 50% 에 translate(-50%, -50%) 를 더하면 크기를 몰라도 가운데에 놓여요.', 'rotate() 뒤에 적은 translateX() 는 돌아간 축을 따라 비스듬히 옮겨요.', '예전에는 translateZ(0) 을 적어 GPU 로 그리게 하는 요령을 썼어요. 지금은 will-change: transform 으로 적어요.'],
    demo: { html: SPOT, css: SPOT_CSS, prop: 'transform', vals: [['translate(50px, 20px)', '오른쪽으로 50, 아래로 20'], ['translateY(-50%)', '자기 높이의 절반만큼 위로'], ['translateX(-30px)', '가로로만, 왼쪽으로 30'], ['translateZ(80px)', '앞으로 80. 부모의 원근 때문에 가까워져 커 보여요'], ['translate3d(40px, 0, -150px)', '오른쪽으로 40, 뒤로 150. 멀어져 작아 보여요'], ['none', '견주기: 옮기지 않음']] },
    see: ['fn-transform', 'translate', 'transform', 'fn-perspective', 'idea-center', 'will-change'],
    kw: '이동 옮기기 위치 이동 트랜슬레이트 가운데 정렬 X축 Y축 Z축 3D 이동 -50%',
    mdn: 'Web/CSS/transform-function/translate',
  },
  {
    id: 'fn-rotate', name: 'rotate() · rotateX() · rotateY() · rotateZ() · rotate3d()', ko: '축을 중심으로 돌리기', cat: 'fn', lv: 2, kind: 'fn',
    easy: '요소를 각도만큼 돌려요. rotate(45deg) 는 화면 위에서 시계 방향으로 돌리고, rotateY() 는 세로축을 중심으로 문이 열리듯 돌려요.',
    pro: 'rotate(a) 는 rotateZ(a) 와 같고, 화면에 수직인 축을 중심으로 돌아요. CSS 는 y 축이 아래를 향해서 양수가 시계 방향이에요. rotateX() 와 rotateY() 는 가로축과 세로축, rotate3d(x, y, z, a) 는 세 수로 적은 방향의 축을 중심으로 돌려요. 각도는 deg, turn, rad, grad 로 적고 중심은 transform-origin 이에요. 같은 함수끼리 움직이면 각도 숫자를 이어서, rotate(0) 에서 rotate(2turn) 까지 두 바퀴를 돌아요.',
    tips: ['rotateX() 와 rotateY() 는 원근이 없으면 납작하게 줄어든 것처럼만 보여요. 부모에 perspective 를 줘요.', 'rotate(1turn) 은 모양이 rotate(0) 과 같지만, 둘 사이를 움직이면 한 바퀴를 돌아요.', '모서리를 축으로 돌리려면 transform-origin: left top 처럼 중심을 옮겨요.'],
    demo: { html: SPOT, css: SPOT_CSS, prop: 'transform', vals: [['rotate(30deg)', '화면 위에서 시계 방향으로 30도'], ['rotateY(60deg)', '세로축을 중심으로. 문이 열리듯 비스듬히'], ['rotateX(60deg)', '가로축을 중심으로. 위아래가 눌려 보여요'], ['rotate3d(1, 1, 0, 60deg)', '대각선 축을 중심으로 60도'], ['rotate(0.5turn)', '반 바퀴. 글자가 거꾸로 서요'], ['none', '견주기: 돌리지 않음']] },
    see: ['fn-transform', 'rotate', 'transform-origin', 'perspective', 'unit-deg', 'backface-visibility'],
    kw: '회전 돌리기 각도 로테이트 3D 회전 축 카드 뒤집기 시계 방향 deg turn',
    mdn: 'Web/CSS/transform-function/rotate',
  },
  {
    id: 'fn-scale', name: 'scale() · scaleX() · scaleY() · scaleZ() · scale3d()', ko: '배수로 키우고 줄이기', cat: 'fn', lv: 2, kind: 'fn',
    easy: '요소를 몇 배로 키우거나 줄여요. scale(2) 는 두 배, scale(0.5) 는 절반이고, scaleX() 는 가로만, scaleY() 는 세로만 바꿔요.',
    pro: 'scale(sx, sy) 는 둘째 값을 빼면 첫째 값과 같아서 가로세로를 같은 배수로 바꿔요. 1 이 그대로이고 음수는 그 축을 뒤집어요. 글자와 테두리도 함께 커지지만 차지한 자리와 이웃의 배치는 그대로예요. 기준점은 transform-origin 이에요. scaleZ() 와 scale3d() 의 z 는 z 좌표에 곱하는 값이라, 평평한 요소 하나에는 아무 일도 없고 translateZ() 나 3D 회전과 함께 쓸 때만 보여요.',
    tips: ['scaleX(-1) 은 좌우를 뒤집어요. 화살표 아이콘 하나로 양쪽 방향을 만들 때 써요.', 'scale(0) 은 보이지 않을 뿐 자리는 남아요. 나타나는 움직임의 시작 값으로 자주 써요.', 'scale: 2 와 transform: scale(2) 를 함께 주면 두 배율이 곱해져 네 배가 돼요.'],
    demo: { html: SPOT, css: SPOT_CSS, prop: 'transform', vals: [['scale(1.4)', '가로세로 1.4배'], ['scale(1.6, 0.7)', '가로 1.6배, 세로 0.7배'], ['scaleX(-1)', '좌우 뒤집기. 글자가 거울 글자로'], ['scaleY(0.5)', '세로만 절반'], ['scaleZ(3) translateZ(30px)', 'Z 로 옮긴 30을 세 배로 늘려 90만큼 가까워져요'], ['none', '견주기: 그대로']] },
    see: ['fn-transform', 'scale', 'transform-origin', 'fn-translate', 'transition'],
    kw: '크기 확대 축소 키우기 줄이기 스케일 뒤집기 반전 거울 좌우 반전 배율',
    mdn: 'Web/CSS/transform-function/scale',
  },
  {
    id: 'fn-skew', name: 'skew() · skewX() · skewY()', ko: '비스듬히 기울이기', cat: 'fn', lv: 3, kind: 'fn',
    easy: '요소를 평행사변형처럼 비스듬히 기울여요. skewX() 는 세로 변을, skewY() 는 가로 변을 적은 각도만큼 기울여요.',
    pro: 'skewX(a) 는 점마다 기준점에서의 y 에 tan(a) 를 곱한 만큼 가로로 밀어서 세로 변이 a 만큼 기울어요. 음수면 위쪽이 오른쪽으로 가서 기울임꼴 글자처럼 보여요. skewY(a) 는 같은 일을 세로로 해서 양수면 오른쪽이 아래로 처져요. skew(ax, ay) 는 두 축을 한 번에 기울이는데, skewX() 와 skewY() 를 차례로 쓴 것과 결과가 달라요. 명세도 skew() 는 옛 코드와 맞추려고 남긴 것이라며 skewX() 와 skewY() 를 쓰라고 해요.',
    tips: ['기울인 띠 안의 글자는 반대 각도로 한 번 더 기울이면 똑바로 서요.', 'translate, rotate, scale 과 달리 skew 속성은 없어서 transform 에 적어요.', '90deg 에 가까울수록 한없이 늘어나니 보통 30deg 안쪽으로 써요.'],
    demo: { html: SPOT, css: SPOT_CSS, prop: 'transform', vals: [['skewX(-20deg)', '위가 오른쪽으로. 기울임꼴처럼 앞으로 기울어요'], ['skewX(20deg)', '위가 왼쪽으로 기울어요'], ['skewY(10deg)', '오른쪽이 아래로 처져요'], ['skew(20deg, 10deg)', '두 축을 한꺼번에'], ['skewX(20deg) skewY(10deg)', '견주기: 차례로 쓰면 skew() 와 조금 달라요'], ['none', '견주기: 기울이지 않음']] },
    see: ['fn-transform', 'transform', 'fn-matrix', 'transform-origin', 'font-style'],
    kw: '기울이기 비스듬 평행사변형 스큐 사선 기울임 리본 배너 띠',
    mdn: 'Web/CSS/transform-function/skew',
  },
  {
    id: 'fn-matrix', name: 'matrix() · matrix3d()', ko: '숫자로 적는 변형', cat: 'fn', lv: 3, kind: 'fn',
    easy: '옮기기, 돌리기, 키우기, 기울이기를 숫자 여섯 개로 한꺼번에 적어요. 손으로 쓰기보다 브라우저가 셈해 준 값을 읽을 때 자주 만나요.',
    pro: 'matrix(a, b, c, d, e, f) 는 점 (x, y) 를 (a·x + c·y + e, b·x + d·y + f) 로 옮기는 행렬이에요. a 와 d 는 가로세로 배율, b 와 c 는 기울임과 회전, e 와 f 는 픽셀 단위의 옮김이에요. 그래서 rotate(θ) 는 matrix(cosθ, sinθ, -sinθ, cosθ, 0, 0) 과 같아요. matrix3d() 는 4×4 행렬의 열여섯 값을 한 열씩 차례로 적고, 열셋째부터 셋이 x, y, z 옮김이에요. getComputedStyle 로 transform 을 읽으면 어떤 함수로 적었든 이 두 꼴로 나와요.',
    tips: ['e 와 f 는 단위 없이 적지만 픽셀로 셈해요. % 로 옮긴 값은 matrix() 로 적을 수 없어요.', 'rotate(0) 에서 rotate(1turn) 은 한 바퀴 돌지만, 같은 두 값을 matrix() 로 적으면 행렬이 같아서 움직이지 않아요.', '3D 변형이 없으면 matrix3d() 로 적어도 getComputedStyle 은 matrix() 로 줄여 돌려줘요.'],
    demo: { html: SPOT, css: SPOT_CSS, prop: 'transform', vals: [['matrix(0.87, 0.5, -0.5, 0.87, 30, 0)', 'translate(30px) rotate(30deg) 와 같아요'], ['matrix(1, 0, 0, 1, 40, 10)', 'e 와 f 는 옮김. translate(40px, 10px) 와 같아요'], ['matrix(1.5, 0, 0, 1.5, 0, 0)', 'a 와 d 는 배율. scale(1.5) 와 같아요'], ['matrix(1, 0, -0.36, 1, 0, 0)', 'c 는 가로 기울임. skewX(-20deg) 와 거의 같아요'], ['matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 40, 10, 0, 1)', '3D 꼴에서는 열셋째와 열넷째 값이 옮김이에요']] },
    see: ['fn-transform', 'transform', 'fn-rotate', 'fn-skew', 'js:get-computed-style'],
    kw: '행렬 매트릭스 변환 행렬 아핀 변환 계산된 값 matrix3d 4x4 DOMMatrix',
    mdn: 'Web/CSS/transform-function/matrix',
  },
  {
    id: 'fn-perspective', name: 'perspective()', ko: '요소 하나에 주는 원근', cat: 'fn', lv: 3, kind: 'fn',
    easy: 'transform 맨 앞에 적어 그 요소 하나만 원근이 있게 그려요. 거리가 짧을수록 앞으로 나온 쪽은 크게, 뒤로 간 쪽은 작게 보여요.',
    pro: 'perspective(d) 는 눈이 z=0 평면에서 d 만큼 떨어져 본다고 셈해요. 목록에서 뒤에 오는 함수에만 들어서 맨 앞에 적어요. perspective 속성은 부모에 주어 3D 로 변형한 자식들이 소실점 하나를 나눠 쓰고, 그 자리는 부모의 perspective-origin 이에요. 함수는 요소마다 따로 셈하고 소실점은 그 요소의 transform-origin 이라, 나란히 놓인 요소가 모두 같은 모습이 돼요. d 는 0 이상의 길이이고 none 은 원근이 없는 것과 같아요.',
    tips: ['rotateY(45deg) perspective(400px) 처럼 뒤에 적으면 원근이 듣지 않아요.', '카드 여러 장을 한 장면처럼 보이게 하려면 부모에 perspective 속성을, 장마다 같은 모습이 필요하면 함수를 써요.', '거리는 보통 300px 에서 1000px 사이를 써요. 작을수록 일그러짐이 세요.'],
    demo: { html: PERS, css: PERS_CSS, prop: 'transform', vals: [['perspective(200px) rotateY(45deg)', '세 장 모두 같은 모습. 저마다 자기 가운데에서 바라봐요'], ['perspective(80px) rotateY(45deg)', '거리가 짧을수록 원근이 세져요'], ['rotateY(45deg) perspective(200px)', '뒤에 적으면 원근이 듣지 않아 납작해요'], ['rotateY(45deg)', '견주기: 원근 없이 납작하게 줄어요']] },
    see: ['perspective', 'perspective-origin', 'fn-rotate', 'fn-translate', 'transform-style', 'fn-transform'],
    kw: '원근 원근법 3D 입체 소실점 깊이 퍼스펙티브 거리 카드 뒤집기 시점',
    mdn: 'Web/CSS/transform-function/perspective',
  },
  // ─── 필터 함수 ───
  {
    id: 'fn-blur', name: 'blur()', ko: '뿌옇게 흐리기', cat: 'fn', lv: 2, kind: 'fn',
    easy: '요소를 뿌옇게 흐려요. 괄호 안의 길이가 클수록 더 흐려지고, 0 이면 그대로예요.',
    pro: 'blur(길이) 는 가우스 흐림이고, 길이는 이웃 점과 얼마나 멀리까지 섞을지 정하는 표준 편차예요. px, rem 같은 길이만 쓰고 % 와 음수는 안 되며, 값을 빼면 0 이에요. 흐림은 요소의 상자 밖으로 번지고, 가장자리는 바깥의 투명한 곳과 섞여 옅어져요. filter 에 주면 요소 자신을, backdrop-filter 에 주면 요소 뒤에 비친 것을 흐려요.',
    tips: ['그림 둘레가 바래는 것이 싫으면 부모에 overflow: hidden 을 주고 그림을 scale(1.1) 쯤 키워요.', '흐린 사진 위에 글자를 얹을 때는 사진에만 blur() 를 주고 글자는 다른 요소에 둬요.', '큰 값의 blur() 를 움직이면 그리는 일이 무거워서 느린 기기에서 끊길 수 있어요.'],
    demo: { html: DUO, css: DUO_CSS, prop: 'filter', vals: [['blur(3px)', '3픽셀만큼 흐리게'], ['blur(8px)', '더 흐리게. 둘레가 밖으로 번져요'], ['blur(0.25rem)', 'rem 같은 길이 단위도 돼요'], ['blur(0)', '견주기: 0 이면 그대로']] },
    see: ['fn-filter', 'filter', 'backdrop-filter', 'fn-drop-shadow', 'overflow', 'html:svg-fegaussianblur', 'make-text-blur-in'],
    kw: '블러 흐림 흐리게 뿌옇게 가우시안 블러 아웃포커스 배경 흐림 유리 효과',
    mdn: 'Web/CSS/filter-function/blur',
  },
  {
    id: 'fn-brightness', name: 'brightness()', ko: '밝기 바꾸기', cat: 'fn', lv: 2, kind: 'fn',
    easy: '요소를 밝게 하거나 어둡게 해요. 1 이 그대로이고 1.5 는 더 밝게, 0.5 는 어둡게, 0 은 새까맣게 돼요.',
    pro: 'brightness(양) 은 빨강, 초록, 파랑 값마다 양을 곱해요. 0 이면 검정, 1 이면 그대로예요. 1 보다 크면 밝아지지만 이미 가장 밝은 값은 더 오르지 못하고 잘려서, 밝은 곳부터 하얗게 날아가요. 숫자나 % 로 적고 음수는 안 돼요. 값을 빼면 1 이에요. 알파(불투명한 정도)는 건드리지 않아서 투명한 곳은 그대로예요.',
    tips: ['흰 글자를 얹을 사진은 brightness(0.6) 쯤으로 어둡게 하면 글자가 잘 읽혀요.', '단추에 마우스를 올렸을 때 brightness(1.1) 을 주면 색마다 밝은 색을 따로 고르지 않아도 돼요.', 'brightness(2) 처럼 크게 올리면 하늘 같은 밝은 곳의 무늬가 하얗게 사라져요.'],
    demo: { html: DUO, css: DUO_CSS, prop: 'filter', vals: [['brightness(1.5)', '1.5배 밝게. 밝은 하늘은 하얗게 날아가요'], ['brightness(0.5)', '절반으로 어둡게'], ['brightness(0.8) contrast(1.3)', '조금 어둡게 하고 대비를 올려 또렷하게'], ['brightness(0)', '0 이면 새까맣게'], ['brightness(1)', '견주기: 1 이면 그대로']] },
    see: ['fn-filter', 'fn-contrast', 'fn-saturate', 'filter', 'backdrop-filter'],
    kw: '밝기 밝게 어둡게 노출 브라이트니스 사진 보정 디밍 dim',
    mdn: 'Web/CSS/filter-function/brightness',
  },
  {
    id: 'fn-contrast', name: 'contrast()', ko: '명암 대비 바꾸기', cat: 'fn', lv: 3, kind: 'fn',
    easy: '밝은 곳과 어두운 곳의 차이를 키우거나 줄여요. 1 이 그대로이고 2 면 더 또렷하게, 0.5 면 흐릿하게, 0 이면 온통 회색이 돼요.',
    pro: 'contrast(양) 은 빨강, 초록, 파랑 값마다 가운데 값 0.5 에서 떨어진 거리에 양을 곱해요. 그래서 0 이면 모든 점이 같은 50% 회색이 되고, 1 보다 크면 밝은 곳은 더 밝게, 어두운 곳은 더 어둡게 벌어져요. 끝에 닿은 값은 잘려요. 숫자나 % 로 적고 음수는 안 돼요. 값을 빼면 1 이에요.',
    tips: ['contrast(0) 은 원래 색과 상관없이 모두 같은 회색이 돼요.', '빛바랜 느낌을 내려면 contrast(0.8) 처럼 1 보다 조금 낮춰요.', '이 함수는 글자와 바탕의 대비 비율을 맞춰 주지 않아요. 읽기 좋은 글자색은 contrast-color() 로 골라요.'],
    demo: { html: DUO, css: DUO_CSS, prop: 'filter', vals: [['contrast(2)', '두 배로 또렷하게'], ['contrast(0.5)', '절반으로 흐릿하게'], ['contrast(1.4) saturate(1.3)', '대비와 채도를 함께 올려 쨍하게'], ['contrast(0)', '0 이면 온통 회색'], ['contrast(1)', '견주기: 그대로']] },
    see: ['fn-filter', 'fn-brightness', 'fn-saturate', 'filter', 'fn-contrast-color'],
    kw: '대비 명암 콘트라스트 또렷하게 선명하게 흐릿하게 사진 보정',
    mdn: 'Web/CSS/filter-function/contrast',
  },
  {
    id: 'fn-drop-shadow', name: 'drop-shadow()', ko: '모양 따라 그림자', cat: 'fn', lv: 2, kind: 'fn',
    easy: '그려진 모양을 따라 그림자를 만들어요. box-shadow 는 네모난 상자에 그림자를 주지만, drop-shadow() 는 투명한 곳을 빼고 그림 모양 그대로 그림자를 그려요.',
    pro: 'drop-shadow(가로 세로 흐림 색) 은 그림의 알파(불투명한 정도)를 본떠 옮기고 흐린 다음, 색을 칠해 아래에 깔아요. 그래서 투명한 PNG 와 SVG, 글자, 가상 요소, 넘친 자식까지 모양대로 그림자가 생겨요. box-shadow 와 달리 퍼짐 값과 inset 이 없고, 쉼표로 여럿을 적을 수도 없어요. 여럿이 필요하면 drop-shadow() 를 띄어 이어 적는데, 뒤의 것은 앞의 그림자까지 본떠요.',
    tips: ['clip-path 로 자른 요소에 주면 그림자도 같이 잘려요. 감싼 부모에 drop-shadow() 를 줘요.', '배경이 투명한 상자에 주면 안의 글자마다 그림자가 생겨요. 상자의 그림자는 box-shadow 로 줘요.', '색을 빼고 적으면 글자색(currentColor)을 따라가서, color 만 바꿔도 그림자 색이 함께 바뀌어요.'],
    demo: { html: SHADOW, css: SHADOW_CSS, prop: 'filter', vals: [['drop-shadow(4px 6px 3px rgb(0 0 0 / 0.4))', '해와 구름 모양을 따라 그림자가 생겨요'], ['drop-shadow(0 0 6px #3451c6)', '둘레에 파란 빛이 번지듯'], ['drop-shadow(5px 5px 0 #b3400a)', '흐림 0. 또렷한 주황 그림자'], ['drop-shadow(4px 4px 0 #3451c6) drop-shadow(4px 4px 0 #ffd65a)', '이어 적으면 뒤의 것이 앞 그림자까지 본떠 두 겹이 돼요'], ['none', '견주기: 그림자 없음']] },
    see: ['fn-filter', 'filter', 'box-shadow', 'text-shadow', 'clip-path', 'fn-blur', 'html:svg-fedropshadow'],
    kw: '그림자 드롭섀도 드롭 섀도 투명png그림자 아이콘 그림자 모양 그림자 글로우 빛 번짐',
    mdn: 'Web/CSS/filter-function/drop-shadow',
  },
  {
    id: 'fn-grayscale', name: 'grayscale()', ko: '흑백으로 바꾸기', cat: 'fn', lv: 2, kind: 'fn',
    easy: '색을 빼서 흑백으로 바꿔요. 1(100%) 이면 완전한 흑백이고, 0.5 면 색이 반쯤 빠져요.',
    pro: 'grayscale(양) 은 원래 색과 흑백 사이를 양만큼 섞어요. 흑백의 밝기는 빨강, 초록, 파랑에 0.21, 0.72, 0.07 쯤의 무게를 주어 셈해서, 같은 진하기라도 초록은 밝은 회색, 파랑은 어두운 회색이 돼요. 1 보다 큰 값은 1 로 잘리고 음수는 안 돼요. 값을 빼면 1 이에요. saturate(0) 과 거의 같은 결과예요.',
    tips: ['평소에 grayscale(1) 을 주고 :hover 에서 grayscale(0) 으로 바꾸면 마우스를 올린 그림만 색이 살아나요.', '흑백으로 바꿔 보면 색으로만 나눈 정보가 사라지는지 알 수 있어요. 색을 가리기 어려운 사람을 위한 점검에 써요.', 'grayscale(2) 처럼 1 을 넘겨도 1 과 같아요.'],
    demo: { html: DUO, css: DUO_CSS, prop: 'filter', vals: [['grayscale(1)', '완전한 흑백'], ['grayscale(0.5)', '색이 반쯤 빠져요'], ['grayscale()', '값을 빼면 1 이라 완전한 흑백'], ['grayscale(0)', '견주기: 0 이면 그대로']] },
    see: ['fn-filter', 'fn-saturate', 'fn-sepia', 'filter', 'hover', 'transition'],
    kw: '흑백 회색조 모노 모노크롬 그레이스케일 색 빼기 무채색 흑백 사진',
    mdn: 'Web/CSS/filter-function/grayscale',
  },
  {
    id: 'fn-hue-rotate', name: 'hue-rotate()', ko: '색상환 돌리기', cat: 'fn', lv: 3, kind: 'fn',
    easy: '모든 색을 색상환(무지개 색을 둥글게 늘어놓은 띠) 위에서 적은 각도만큼 돌려요. 180deg 면 맞은편 색이 되어 파란 하늘이 노란빛으로 바뀌어요.',
    pro: 'hue-rotate(각도) 는 색마다 색상을 그만큼 돌려요. 360deg 면 한 바퀴라 제자리이고, 값을 빼면 0deg 예요. 0 말고는 deg, turn 같은 각도 단위를 꼭 적어요. 밝기를 지키도록 만든 근사 행렬로 셈해서 hsl() 의 색상을 돌린 것과 똑같지는 않고, 채도와 밝기도 조금 달라져요. 흰색, 검정, 회색은 색상이 없어서 그대로예요.',
    tips: ['한 색만 바뀌지 않고 모든 색이 함께 돌아요. 한 색만 바꾸려면 그 색을 변수로 따로 둬요.', '아이콘 색을 정확히 바꾸려면 hue-rotate() 보다 SVG 의 fill 과 currentColor 를 써요.', 'hue-rotate(180) 처럼 단위를 빼면 틀린 값이 되어 무시돼요.'],
    demo: { html: DUO, css: DUO_CSS, prop: 'filter', vals: [['hue-rotate(180deg)', '반 바퀴. 파란 하늘은 노란빛, 노란 해는 파란빛'], ['hue-rotate(90deg)', '4분의 1바퀴'], ['hue-rotate(-0.25turn)', '거꾸로 4분의 1바퀴'], ['hue-rotate(1turn)', '한 바퀴 돌면 제자리'], ['hue-rotate(0deg)', '견주기: 그대로']] },
    see: ['fn-filter', 'fn-invert', 'fn-hsl', 'unit-deg', 'filter', 'fn-saturate'],
    kw: '색상 회전 색 바꾸기 색조 휴 로테이트 색상환 무지개 맞은편 색',
    mdn: 'Web/CSS/filter-function/hue-rotate',
  },
  {
    id: 'fn-invert', name: 'invert()', ko: '색 뒤집기', cat: 'fn', lv: 3, kind: 'fn',
    easy: '색을 반대로 뒤집어 필름 사진처럼 만들어요. 흰색은 검정, 검정은 흰색, 파랑은 노랑이 돼요.',
    pro: 'invert(양) 은 빨강, 초록, 파랑 값마다 원래 값과 뒤집은 값(1 − 값) 사이를 양만큼 섞어요. 1 이면 완전히 뒤집히고, 0.5 면 모든 색이 가운데 회색이 돼요. 1 보다 큰 값은 1 로 잘리고 음수는 안 돼요. 값을 빼면 1 이에요. 밝기와 함께 색상도 맞은편으로 바뀌어서, 뒤에 hue-rotate(180deg) 를 이어 적으면 색상은 원래 쪽에 가깝게 돌아와요.',
    tips: ['어두운 모드에서 검은 선으로 그린 그림이나 아이콘을 흰 선으로 바꿀 때 invert(1) 을 줘요.', '사진에 주면 필름처럼 낯설어 보이니, 어두운 모드에서는 사진은 빼고 선 그림에만 줘요.', 'invert(1) hue-rotate(180deg) 는 밝기만 뒤집은 것에 가까워서 색이 든 그림에 쓸 만해요.'],
    demo: { html: DUO, css: DUO_CSS, prop: 'filter', vals: [['invert(1)', '완전히 뒤집기. 필름처럼'], ['invert(1) hue-rotate(180deg)', '색상은 돌려놓고 밝기만 뒤집은 것에 가깝게'], ['invert(0.5)', '0.5 면 모든 색이 가운데 회색'], ['invert(0.2)', '조금만'], ['invert(0)', '견주기: 그대로']] },
    see: ['fn-filter', 'fn-hue-rotate', 'filter', 'mq-prefers-color-scheme', 'idea-dark-mode'],
    kw: '반전 색 반전 네거티브 필름 뒤집기 인버트 다크 모드 아이콘 흰색 검정 바꾸기',
    mdn: 'Web/CSS/filter-function/invert',
  },
  {
    id: 'fn-opacity', name: 'opacity()', ko: '필터로 투명하게', cat: 'fn', lv: 3, kind: 'fn',
    easy: 'filter 안에 적어 요소를 반투명하게 해요. 1 이 그대로이고 0 이면 완전히 투명해서, 결과는 opacity 속성과 거의 같아요.',
    pro: 'opacity(양) 은 알파(불투명한 정도)에 양을 곱해요. 숫자나 % 로 적고, 1 보다 큰 값은 1 로 잘리며 음수는 안 돼요. 값을 빼면 1 이에요. 요소 하나에 쓰면 opacity 속성과 같아 보이지만, 다른 필터와 적은 차례대로 섞여요. 또 filter 라서 안에 든 position: absolute 와 fixed 요소의 담는 블록이 되는데, opacity 속성은 그러지 않아요. 둘 다 쌓임 맥락은 만들어요.',
    tips: ['그냥 투명하게 할 때는 opacity 속성이 짧고 흔해요. 다른 필터와 차례를 맞춰 섞을 때 opacity() 를 써요.', 'drop-shadow() 앞에 두면 투명해진 요소 사이로 그림자가 비치고, 뒤에 두면 그림자까지 한꺼번에 투명해져요.', 'opacity(0) 이어도 자리를 차지하고 마우스로 누를 수 있어요.'],
    demo: { html: DUO, css: DUO_SEE, prop: 'filter', vals: [['opacity(0.5)', '반투명. 뒤의 바둑판이 비쳐요'], ['opacity(20%)', '거의 투명'], ['opacity(0.5) drop-shadow(8px 8px 0 #3451c6)', '먼저 투명하게 해서 그림 사이로 그림자가 비쳐요'], ['drop-shadow(8px 8px 0 #3451c6) opacity(0.5)', '그림자까지 그린 다음 한꺼번에 투명하게'], ['opacity(1)', '견주기: 그대로']] },
    see: ['opacity', 'fn-filter', 'filter', 'fn-drop-shadow', 'idea-containing-block', 'idea-stacking-context'],
    kw: '투명도 반투명 투명하게 알파 오파시티 필터 투명 opacity 차이',
    mdn: 'Web/CSS/filter-function/opacity',
  },
  {
    id: 'fn-saturate', name: 'saturate()', ko: '채도 바꾸기', cat: 'fn', lv: 3, kind: 'fn',
    easy: '색의 진하기(채도)를 높이거나 낮춰요. 1 이 그대로이고 2 면 더 쨍하게, 0.5 면 칙칙하게, 0 이면 흑백이 돼요.',
    pro: 'saturate(양) 은 색을 같은 밝기의 회색에서 양만큼 밀어내거나 당겨요. 0 은 흑백, 1 은 그대로이고, 1 보다 크면 위로 끝없이 더 쨍해져요. 다만 끝에 닿은 색 값은 잘려서 너무 올리면 색이 뭉개져요. 숫자나 % 로 적고 음수는 안 돼요. 값을 빼면 1 이에요. 회색은 grayscale() 과 같은 무게로 셈해서 saturate(0) 은 grayscale(1) 과 거의 같아요.',
    tips: ['칙칙한 사진은 saturate(1.2) 쯤만 올려도 달라 보여요.', 'grayscale() 은 1 을 넘으면 잘리지만, saturate() 는 1 을 넘을수록 계속 진해져요.', '마우스를 올렸을 때 색이 살아나게 하려면 saturate(0.3) 에서 saturate(1) 로 transition 을 걸어요.'],
    demo: { html: DUO, css: DUO_CSS, prop: 'filter', vals: [['saturate(2.5)', '2.5배 쨍하게'], ['saturate(0.4)', '칙칙하게'], ['saturate(0)', '0 이면 흑백'], ['saturate(1)', '견주기: 그대로']] },
    see: ['fn-filter', 'fn-grayscale', 'fn-brightness', 'fn-contrast', 'filter'],
    kw: '채도 진하게 선명하게 쨍하게 색감 새추레이트 비비드 칙칙하게 사진 보정',
    mdn: 'Web/CSS/filter-function/saturate',
  },
  {
    id: 'fn-sepia', name: 'sepia()', ko: '빛바랜 갈색 톤', cat: 'fn', lv: 3, kind: 'fn',
    easy: '오래된 사진처럼 누런 갈색 톤으로 바꿔요. 1(100%) 이면 완전히 갈색 톤이고, 0.5 면 반쯤 바뀌어요.',
    pro: 'sepia(양) 은 정해진 색 행렬로 빨강, 초록, 파랑을 섞어 따뜻한 갈색 톤을 만들고, 원래 색과 양만큼 섞어요. 1 이면 흑백 사진에 갈색을 입힌 것과 비슷해져요. 1 보다 큰 값은 1 로 잘리고 음수는 안 돼요. 값을 빼면 1 이에요. 다른 색 톤이 필요하면 뒤에 hue-rotate() 와 saturate() 를 이어 적어 색을 옮겨요.',
    tips: ['빛바랜 옛날 사진은 sepia(0.6) 에 contrast(0.9) 와 brightness(1.1) 을 더하면 자연스러워요.', 'sepia(1) 뒤에 hue-rotate() 를 이으면 흑백 그림을 원하는 색 한 가지로 물들일 수 있어요.'],
    demo: { html: DUO, css: DUO_CSS, prop: 'filter', vals: [['sepia(1)', '완전히 갈색 톤'], ['sepia(0.5)', '반쯤'], ['sepia(0.6) contrast(0.9) brightness(1.1)', '빛바랜 옛날 사진처럼'], ['sepia(1) hue-rotate(180deg) saturate(2)', '갈색을 돌려 푸른 톤으로'], ['sepia(0)', '견주기: 그대로']] },
    see: ['fn-filter', 'fn-grayscale', 'fn-hue-rotate', 'fn-saturate', 'filter'],
    kw: '세피아 갈색 옛날 사진 빈티지 레트로 빛바랜 누런 톤 필름',
    mdn: 'Web/CSS/filter-function/sepia',
  },
  // ─── 계층 · 차례 ───
  {
    id: 'val-revert-layer', name: 'revert-layer', ko: '계층 하나만 걷어 내기', cat: 'fn', lv: 3, kind: 'fn',
    easy: '지금 @layer 계층에서 준 값을 없던 셈 치고, 앞 계층이 준 값으로 돌아가요. 앞 계층에도 값이 없으면 브라우저 기본 모양으로 돌아가요.',
    pro: 'revert-layer 는 그 선언이 든 계층을 통째로 건너뛰고, 앞 계층들에서 이긴 값을 써요. 같은 계층의 다른 규칙도 함께 건너뛰어요. 앞 계층 어디에도 값이 없으면 revert 처럼 브라우저 기본 스타일 쪽으로 돌아가요. @layer 밖의 규칙은 맨 마지막 계층으로 쳐서, 거기서 쓰면 계층 안에서 이긴 값으로 돌아가요. 계층을 하나도 쓰지 않으면 대개 revert 와 같아요. 다만 img 의 width 같은 HTML 속성 값은 revert-layer 일 때만 남아요. 모든 속성에 쓸 수 있고, all: revert-layer 로 그 계층이 준 값을 한 번에 걷어 내요.',
    tips: ['revert 는 내 CSS 를 모두 걷어 내 브라우저 기본 모양으로 가고, revert-layer 는 지금 계층만 걷어 내 앞 계층의 값으로 가요.', '라이브러리 CSS 를 앞 계층에 두면, 내 계층에서 revert-layer 로 내 꾸밈만 빼고 라이브러리 모양을 되살릴 수 있어요.', '어느 계층이 앞인지는 이름이 처음 나온 차례로 정해져요. @layer base, theme; 에서는 base 가 앞 계층이에요.'],
    code: `@layer base, theme;
@layer base {
  button {
    padding: 6px 12px;
    border: 1px solid #3451c6;
    background: #dbe1ff;
    color: #16205e;
  }
}
@layer theme {
  button {
    background: #3451c6;
    color: #fff;
  }
  .plain { all: revert-layer; }
}`,
    html: `<button>제주 날씨</button>
<button class="plain">서울 날씨</button>
<p>둘째 단추는 theme 꾸밈을 걷어 내 base 색으로 돌아가요.</p>
<p>revert-layer 를 revert 로 바꾸면 브라우저 기본 단추가 돼요.</p>`,
    since: 2022,
    see: ['at-layer', 'val-global', 'all', 'idea-cascade', 'idea-cascade-layers', 'idea-reset', 'val-revert-rule'],
    kw: '리버트 레이어 되돌리기 계층 캐스케이드 레이어 앞 계층 값 초기화 라이브러리 덮어쓰기 취소',
    mdn: 'Web/CSS/revert-layer',
  },
  {
    id: 'fn-sibling-index', name: 'sibling-index() · sibling-count()', ko: '형제 가운데 몇째인지', cat: 'fn', lv: 3, kind: 'fn',
    easy: 'sibling-index() 는 요소가 형제 가운데 몇째인지, sibling-count() 는 형제가 모두 몇인지를 숫자로 줘요. calc() 에 넣어 차례마다 다른 값을 줄 수 있어요.',
    pro: '둘 다 단위 없는 정수예요. sibling-index() 는 첫째가 1 이고, sibling-count() 는 자기까지 센 형제 요소의 수예요. 글자 노드는 세지 않고 요소만 세며, display: none 인 요소도 세요. 길이로 쓰려면 calc(sibling-index() * 10px) 처럼 곱해요. ::before 같은 가상 요소에서는 주인 요소의 차례를 써요. :nth-child() 규칙을 여러 개 적거나 style="--i: 3" 처럼 차례를 손으로 적던 일을 함수 하나로 끝내요.',
    tips: ['animation-delay: calc(sibling-index() * 80ms) 로 목록이 하나씩 차례로 나타나게 할 수 있어요.', '0 부터 세고 싶으면 calc(sibling-index() - 1) 로 적어요.', '파이어폭스는 154 판(2026년 8월)부터 지원해요. 옛 판을 챙기려면 @supports 로 나눠 적어요.'],
    demo: { html: BARS, css: BARS_CSS, prop: 'width', vals: [['calc(sibling-index() * 20%)', '첫째 20%, 둘째 40% … 다섯째 100%'], ['calc(100% / sibling-count())', '형제가 다섯이라 모두 20%'], ['calc((sibling-count() - sibling-index() + 1) * 20%)', '거꾸로 세서 첫째가 가장 길어요'], ['calc(sibling-index() * 40px)', '차례마다 40px 씩 길어져요'], ['auto', '견주기: 모두 꽉 찬 너비']] },
    since: 2026,
    see: ['nth-child', 'fn-calc', 'animation-delay', 'fn-counter', 'fn-trig', 'at-supports', 'fn-ident'],
    kw: '형제 순서 몇 번째 인덱스 개수 sibling index count 차례 지연 계단식 nth-child 대신',
    mdn: 'Web/CSS/sibling-index',
  },
] satisfies CssEntry[]

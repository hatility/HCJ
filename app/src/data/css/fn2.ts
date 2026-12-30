// 함수 · 값 (둘째 묶음): 새 색 함수, 배수 · 삼각 · 거듭제곱 셈, 그림 고르기, 도형, 점 이징, 스크롤 타임라인
import type { CssEntry } from '../../types'

// 색 견본: fn.ts 와 같은 바둑판 무늬(투명한 곳이 보이게) 위의 색 상자
const CHECKER = 'repeating-conic-gradient(#e3e6ee 0 25%, #fff 0 50%) 0 0 / 16px 16px'
const SWATCH = '<div class="wrap"><div class="box"></div></div>'
const SWATCH_CSS = `.wrap { padding: 10px; border-radius: 10px; background: ${CHECKER}; outline: 1px solid #d5d9e0; }\n.box { width: 170px; height: 80px; border-radius: 6px; }`
// 바탕 색(--main)과 거기서 만든 색(.box)을 나란히 놓아 견줘요
const PAIR = '<div class="wrap"><div class="from"><span>바탕 색</span></div><div class="box"><span>만든 색</span></div></div>'
const PAIR_CSS = `.wrap { --main: #3451c6; display: flex; gap: 10px; padding: 10px; border-radius: 10px; background: ${CHECKER}; outline: 1px solid #d5d9e0; }\n.wrap > div { width: 100px; height: 80px; padding: 6px; box-sizing: border-box; border-radius: 6px; display: flex; align-items: flex-end; justify-content: center; }\n.from { background: var(--main); }\n.wrap span { padding: 0 6px; border-radius: 4px; background: #fff; font-size: 12px; }`
// 눈금 울타리 둘(너비 240 · 140). 눈금 한 칸이 50픽셀이라 어느 배수에 맞췄는지 보여요
const RULER = '<div class="wrap"><div class="box">서울</div></div><div class="wrap narrow"><div class="box">제주</div></div>'
const RULER_CSS = '.wrap { width: 240px; margin: 6px 0; outline: 1px dashed #9aa5e8; background: repeating-linear-gradient(to right, #f4f5ff 0 49px, #9aa5e8 49px 50px); text-align: left; }\n.narrow { width: 140px; }\n.box { box-sizing: border-box; padding: 8px 10px; background: #dbe1ffcc; color: #16205e; font-weight: 600; white-space: nowrap; }'
// 반지름 60픽셀 원 둘레와 가운데의 해. 각도(--a)를 바꾸면 translate 가 둘레 위 자리를 셈해요
const ORBIT = '<div class="wrap"><div class="ring"></div><div class="box"></div></div>'
const ORBIT_CSS = '.wrap { position: relative; width: 150px; height: 150px; margin: 0 auto; }\n.ring { position: absolute; inset: 15px; border: 2px dashed #9aa5e8; border-radius: 50%; }\n.box { position: absolute; left: 63px; top: 63px; width: 24px; height: 24px; border-radius: 50%; background: #ffd65a; outline: 2px solid #b3400a; }'
// 글자 크기를 바꿔 볼 제목 한 줄
const TYPE = '<p class="box">제주 여행</p>'
const TYPE_CSS = '.box { margin: 0; color: #16205e; font-weight: 700; line-height: 1.2; }'
// 바둑판 한 칸이 15픽셀, 곧 상자(150픽셀)의 10% 예요. 잘려 나간 곳은 바둑판이 보여요
const SHAPE = '<div class="wrap"><div class="box"></div></div>'
const SHAPE_CSS = '.wrap { display: inline-block; vertical-align: top; background: repeating-conic-gradient(#e3e6ee 0 25%, #fff 0 50%) 0 0 / 30px 30px; outline: 1px solid #d5d9e0; }\n.box { width: 150px; height: 150px; background: linear-gradient(135deg, #3451c6, #ffd65a); }'
// 움직임 무대: 길(.wrap) 위에 마우스를 올리면 공(.box)이 오른쪽 끝으로 가요. 길에 올리는 것이라 공이 마우스에서 달아나지 않아요
const TRACK = '<div class="wrap"><div class="box"></div></div>'
const TRACK_CSS = '.wrap { width: 230px; padding: 24px 8px; border-radius: 10px; background: #eef0ff; }\n.box { width: 36px; height: 36px; border-radius: 50%; background: #3451c6; transition: transform 1.5s; }\n.wrap:hover .box { transform: translateX(194px); }'
// 넘치는 상자 안의 날씨 카드 다섯. 스크롤하면 카드가 노랑에서 연파랑으로, 왼쪽에서 오른쪽으로 바뀌어요
const ROLL = '<div class="wrap"><p class="box">서울 맑음</p><p class="box">부산 흐림</p><p class="box">제주 비</p><p class="box">강릉 눈</p><p class="box">전주 맑음</p></div>'
const ROLL_CSS = '.wrap { width: 230px; height: 140px; overflow: auto; padding: 0 10px; box-sizing: border-box; background: #eef0ff; text-align: left; }\n.box { width: 110px; margin: 10px 0; padding: 8px 10px; border-radius: 8px; background: #dbe1ff; color: #16205e; font-weight: 600; }\n@keyframes d-roll { from { translate: 0 0; background: #ffd65a; } to { translate: 70px 0; background: #9aa5e8; } }'

export default [
  // ─── 색 ───
  {
    id: 'fn-hwb', name: 'hwb()', ko: '흰색과 검정 섞기', cat: 'fn', lv: 3, kind: 'fn',
    easy: '색상을 하나 고르고, 거기에 흰색과 검정을 얼마나 섞을지 적어 색을 만들어요. 물감에 흰색이나 검정을 섞는 것과 비슷해요.',
    pro: 'hwb(H W B / A) 에서 H 는 hsl() 과 같은 색상 각도이고, W 는 섞을 흰색, B 는 섞을 검정의 양이에요. W 와 B 가 모두 0% 면 가장 선명한 색이에요. 둘을 더해 100% 이상이면 색상은 사라지고 W 와 B 의 비율대로 회색이 돼요. 쉼표로 나누는 옛 꼴과 hwba() 는 없어요. 결과는 sRGB 안의 색이라 rgb() 로 적을 수 있는 색과 범위가 같아요.',
    tips: ['쉼표 꼴이 없어서 hwb(228, 20%, 22%) 는 틀린 값이에요. 불투명도는 빗금 뒤에 적어요.', 'W 와 B 를 더해 100% 를 넘기면 H 를 바꿔도 같은 회색이에요.', 'getComputedStyle 로 읽으면 hwb() 가 아니라 rgb() 꼴로 나와요.'],
    demo: { html: SWATCH, css: SWATCH_CSS, prop: 'background', vals: [['hwb(228 20% 22%)', '파랑. #3451c6 과 거의 같아요'], ['hwb(228 60% 22%)', '같은 색상에 흰색을 더 섞어 옅게'], ['hwb(228 20% 60%)', '검정을 더 섞어 어둡게'], ['hwb(45 35% 0%)', '노랑. #ffd65a 와 거의 같아요'], ['hwb(228 50% 50%)', '흰색과 검정을 더해 100% 면 회색']] },
    since: 2022,
    see: ['fn-hsl', 'fn-rgb', 'fn-oklch', 'val-hex', 'fn-color-mix'],
    kw: 'HWB 흰색 섞기 검정 섞기 명도 HSV HSB 물감 색 고르기 틴트 셰이드',
    mdn: 'Web/CSS/color_value/hwb',
  },
  {
    id: 'fn-lab', name: 'lab() · lch()', ko: '밝기와 색 축으로 적기', cat: 'fn', lv: 3, kind: 'fn',
    easy: '사람 눈에 보이는 밝기(L)와 두 색 축으로 색을 적어요. lch() 는 같은 색을 밝기, 진하기, 색상 각도로 적는 꼴이에요.',
    pro: 'CIE Lab 색 공간이에요. L 은 0~100 의 밝기예요. lab(L a b) 의 a 는 - 쪽이 초록, + 쪽이 빨강이고 b 는 - 쪽이 파랑, + 쪽이 노랑이에요. lch(L C H) 는 같은 공간을 진하기 C 와 색상 각도 H 로 적은 꼴이라 C 가 0 이면 회색이에요. sRGB 밖의 넓은 색도 적을 수 있어요. 다만 파랑 근처에서 밝기를 바꾸면 보라 쪽으로 쏠리기 쉬워서, 요즘은 같은 꼴의 oklab() 과 oklch() 를 더 많이 써요.',
    tips: ['lab() 의 L 은 0~100 이고 oklab() 의 L 은 0~1 이라 숫자를 옮길 때 헷갈리기 쉬워요.', 'lch() 의 C 는 150 안팎까지 쓰고, 0.4 안팎까지 쓰는 oklch() 의 C 와 크기가 달라요.', '파랑에 흰색을 섞으면 lab 과 lch 에서는 보랏빛이 돌아요. color-mix() 로 섞을 때는 in oklab 을 써요.'],
    demo: { html: SWATCH, css: SWATCH_CSS, prop: 'background', vals: [['lch(38 69 289)', 'lch 로 적은 파랑. #3451c6 과 거의 같아요'], ['lab(38 22 -66)', '같은 파랑을 lab 으로. b 가 - 쪽이라 파랑'], ['lab(80 -20 70)', 'a 는 - 쪽 초록, b 는 + 쪽 노랑. 연두'], ['lch(38 0 289)', 'C 가 0 이면 같은 밝기의 회색']] },
    since: 2023,
    see: ['fn-oklch', 'fn-color', 'fn-hsl', 'fn-relative-color', 'fn-color-mix', 'idea-color-space'],
    kw: 'CIELAB CIE 랩 LCH 색 공간 넓은 색역 지각 밝기 L a b 색차 D50',
    mdn: 'Web/CSS/color_value/lab',
  },
  {
    id: 'fn-color', name: 'color()', ko: '색 공간을 골라 적는 색', cat: 'fn', lv: 3, kind: 'fn',
    easy: '어느 색 공간의 값인지 이름을 먼저 적고 색을 적어요. display-p3 를 고르면 보통 화면 색(sRGB)보다 더 쨍한 색을 적을 수 있어요.',
    pro: 'color(색 공간 값1 값2 값3 / A) 꼴이에요. 색 공간은 srgb, srgb-linear, display-p3, display-p3-linear, a98-rgb, prophoto-rgb, rec2020, xyz-d50, xyz-d65 가 있고 xyz 는 xyz-d65 와 같아요. RGB 공간의 세 값은 0~1 이나 % 로 적고, 1 이 그 공간에서 가장 진한 값이에요. display-p3 는 많은 휴대폰과 노트북 화면이 그릴 수 있는 넓은 색 공간이에요. 화면이 그리지 못하는 색은 그릴 수 있는 가까운 색으로 바꿔 그려요.',
    tips: ['값은 0~255 가 아니라 0~1 이에요. rgb(52 81 198) 은 color(srgb 0.2 0.32 0.78) 쯤이에요.', '앞 줄에 #ff0000 같은 sRGB 색을 먼저 적고 다음 줄에 color(display-p3 …) 를 적으면 옛 브라우저도 챙겨요.', '넓은 색을 그리는 화면인지는 @media (color-gamut: p3) 로 물어요.'],
    demo: { html: SWATCH, css: SWATCH_CSS, prop: 'background', vals: [['color(display-p3 1 0 0)', 'P3 의 가장 진한 빨강. 넓은 색 화면에서는 red 보다 쨍해요'], ['color(srgb 1 0 0)', '견주기: sRGB 의 가장 진한 빨강. red 와 같아요'], ['color(display-p3 0 0.8 0.4)', 'P3 의 진한 초록'], ['color(srgb 0.2 0.32 0.78)', '0~1 로 적은 파랑. #3451c6 과 거의 같아요']] },
    since: 2023,
    see: ['fn-rgb', 'fn-oklch', 'fn-lab', 'fn-relative-color', 'idea-color-space', 'at-media', 'mq-color-gamut'],
    kw: 'display-p3 P3 넓은 색역 광색역 wide gamut 색 공간 srgb rec2020 쨍한 색 color-gamut',
    mdn: 'Web/CSS/color_value/color',
  },
  {
    id: 'fn-relative-color', name: 'rgb(from …)', ko: '있는 색을 고쳐 만들기', cat: 'fn', lv: 3, kind: 'fn',
    easy: '이미 있는 색을 바탕으로 밝기나 불투명도 같은 일부만 바꾼 새 색을 만들어요. rgb(from 바탕색 r g b / 50%) 처럼 써요.',
    pro: 'rgb(), hsl(), hwb(), lab(), lch(), oklab(), oklch(), color() 안에 from 바탕색 을 먼저 적어요. 그러면 바탕색을 그 함수의 색 공간 값으로 풀고, r g b 나 h s l, l c h 같은 채널 이름으로 꺼내 써요. alpha 는 불투명도예요. 채널 이름은 단위 없는 숫자로 풀려서 calc() 로 더하고 뺄 수 있어요. 바탕색에 var() 를 쓰면 변수 하나로 밝은 색, 어두운 색, 반투명한 색을 모두 만들어요.',
    tips: ['hsl(from …) 안의 s 와 l 은 % 가 아니라 숫자라서 calc(l + 20) 처럼 적어요. calc(l + 20%) 는 틀린 값이에요.', '바꾸지 않는 채널도 빼면 안 돼요. rgb(from red r g) 는 틀린 값이에요.', '두 색을 비율로 섞을 때는 color-mix() 를, 채널 하나를 정확히 바꿀 때는 이 문법을 써요.'],
    demo: { html: PAIR, css: PAIR_CSS, prop: 'background', vals: [['hsl(from var(--main) calc(h + 180) s l)', '색상만 반 바퀴 돌린 맞은편 색'], ['hsl(from var(--main) h s calc(l + 30))', '밝기만 30 올리기'], ['rgb(from var(--main) r g b / 40%)', '색은 그대로, 불투명도만 40%'], ['oklch(from var(--main) calc(l - 0.2) c h)', '밝기만 내려 어둡게'], ['rgb(from var(--main) b g r)', '빨강과 파랑 값을 맞바꾸기']] },
    since: 2024,
    see: ['fn-color-mix', 'fn-var', 'fn-hsl', 'fn-oklch', 'fn-calc', 'idea-custom-property'],
    kw: '상대 색 문법 상대 색상 relative color from 색 바꾸기 밝게 어둡게 투명하게 채널 파생 색 보색 테마',
    mdn: 'Web/CSS/CSS_colors/Relative_colors',
  },
  // ─── 셈 ───
  {
    id: 'fn-round', name: 'round() · mod()', ko: '배수로 맞추기와 나머지', cat: 'fn', lv: 3, kind: 'fn',
    easy: 'round() 는 값을 정한 크기의 배수로 맞추고, mod() 와 rem() 은 나누고 남은 나머지를 줘요. 너비를 50픽셀 단위로 맞출 때처럼 써요.',
    pro: 'round(방식, A, B) 는 A 를 B 의 배수 가운데 하나로 맞춰요. 방식은 nearest(가까운 쪽, 기본), up, down, to-zero 이고, 딱 가운데면 nearest 는 큰 쪽으로 가요. mod(A, B) 와 rem(A, B) 는 A 를 B 로 나눈 나머지예요. 나머지의 부호는 mod() 가 B 를, rem() 이 A 를 따라서 mod(-18px, 5px) 는 2px, rem(-18px, 5px) 는 -3px 이에요. A 와 B 는 같은 종류의 값이어야 해요. B 는 round() 에 숫자를 넣을 때만 빼서 1 로 셀 수 있어요.',
    tips: ['길이를 맞출 때 B 를 빼면 틀린 값이에요. round(100%, 1px) 처럼 꼭 적어요.', 'JS 의 % 처럼 부호가 앞 값을 따르는 것은 rem() 이고, mod() 는 늘 뒤 값의 부호를 따라요.', 'rem() 함수와 길이 단위 rem 은 이름만 같고 서로 다른 것이에요.'],
    demo: { html: RULER, css: RULER_CSS, prop: 'width', vals: [['round(down, 100%, 50px)', '울타리 너비를 50픽셀 배수로 내림. 240 은 200, 140 은 100'], ['round(up, 50%, 50px)', '절반을 50픽셀 배수로 올림. 120 은 150, 70 은 100'], ['round(50%, 50px)', '가까운 배수로. 120 은 100, 70 은 50'], ['mod(100%, 90px)', '90픽셀씩 덜고 남은 나머지. 240 은 60, 140 은 50'], ['100%', '견주기: 울타리 너비 그대로']] },
    since: 2024,
    see: ['fn-calc', 'fn-min', 'fn-clamp', 'fn-trig', 'fn-pow', 'js:math-round'],
    kw: '반올림 올림 내림 버림 나머지 모듈로 rem() 배수 계단 격자 맞추기 스냅 정수 픽셀',
    mdn: 'Web/CSS/round',
  },
  {
    id: 'fn-trig', name: 'sin() · cos() · tan() · atan2()', ko: '각도로 셈하는 삼각 함수', cat: 'fn', lv: 3, kind: 'fn',
    easy: 'sin() 과 cos() 은 각도를 넣으면 -1 에서 1 사이의 숫자를 돌려줘요. 원 둘레에 요소를 늘어놓을 때처럼 각도로 자리를 셈하는 데 써요.',
    pro: 'sin(), cos(), tan() 은 각도를 받아 단위 없는 숫자를 돌려줘요. 단위 없이 숫자만 넣으면 라디안으로 셈해요. asin(), acos(), atan() 은 숫자를, atan2(y, x) 는 같은 종류의 두 값을 받아 각도를 돌려줘요. 돌려받은 숫자에 길이를 곱해야 길이가 되니 calc(cos(30deg) * 80px) 처럼 써요. 셈 안에서 pi 와 e 같은 상수도 쓸 수 있어요.',
    tips: ['sin(30) 은 30도가 아니라 30라디안이에요. 도로 셈하려면 30deg 처럼 단위를 붙여요.', 'CSS 는 아래쪽이 + 라서, sin() 이 + 인 각도는 원의 아래쪽 자리예요.', '여러 요소를 원 둘레에 놓을 때는 요소마다 --i 같은 변수로 각도를 나눠 주고 같은 식으로 셈해요.'],
    demo: { html: ORBIT, css: ORBIT_CSS, base: 'translate: calc(cos(var(--a)) * 60px) calc(sin(var(--a)) * 60px)', prop: '--a', vals: [['-45deg', '-45도 자리. 오른쪽 위'], ['0deg', '0도 자리. 오른쪽 끝'], ['90deg', '90도 자리. 아래쪽 끝'], ['210deg', '210도 자리. 왼쪽 위'], ['3.14', '단위 없는 숫자는 라디안. 약 180도라 왼쪽 끝']] },
    since: 2023,
    see: ['fn-calc', 'unit-deg', 'fn-pow', 'fn-round', 'translate', 'js:math-trig'],
    kw: '삼각함수 사인 코사인 탄젠트 아크사인 아크코사인 아크탄젠트 asin acos atan 원형 배치 원 둘레 각도 계산 라디안 pi',
    mdn: 'Web/CSS/sin',
  },
  {
    id: 'fn-pow', name: 'pow() · sqrt() · hypot() · log() · exp()', ko: '거듭제곱과 제곱근', cat: 'fn', lv: 3, kind: 'fn',
    easy: '같은 수를 여러 번 곱하는 거듭제곱(pow), 제곱근(sqrt) 같은 셈을 CSS 안에서 해요. 단계마다 일정한 비율로 커지는 글자 크기를 만들 때 써요.',
    pro: 'pow(A, B) 는 A 의 B 제곱, sqrt(A) 는 제곱근, exp(A) 는 e 의 A 제곱이에요. log(A) 는 자연로그이고, log(A, B) 처럼 둘째 값을 주면 B 를 밑으로 셈해요. 이 넷은 단위 없는 숫자만 받으니 길이로 쓰려면 calc(16px * pow(1.25, 3)) 처럼 곱해요. hypot(A, B, …) 는 값마다 제곱해 더한 뒤 제곱근을 구해요. 이것만 30px 같은 길이를 받아 같은 종류로 돌려줘요.',
    tips: ['pow(2px, 2) 처럼 단위를 넣으면 틀린 값이에요. 단위는 바깥에서 곱해요.', '가로와 세로 길이로 대각선 길이를 구할 때는 hypot(가로, 세로) 하나면 돼요.', '글자 크기 단계는 --step 변수에 단계 번호를 담고 pow(1.25, var(--step)) 로 셈하면 고치기 쉬워요.'],
    demo: { html: TYPE, css: TYPE_CSS, prop: 'font-size', vals: [['calc(16px * pow(1.25, 4))', '1.25 를 네 번 곱한 배. 약 39픽셀'], ['calc(16px * pow(1.25, 2))', '두 번 곱하면 25픽셀'], ['calc(16px * pow(1.25, -1))', '-1 제곱은 1.25 로 나누기. 12.8픽셀'], ['calc(16px * sqrt(2))', '2 의 제곱근 배. 약 22.6픽셀'], ['hypot(12px, 16px)', '12 와 16 으로 만든 빗변. 20픽셀']] },
    since: 2023,
    see: ['fn-calc', 'fn-trig', 'fn-round', 'font-size', 'js:math-pow', 'js:math-hypot'],
    kw: '제곱 거듭제곱 제곱근 루트 로그 지수 빗변 대각선 타입 스케일 모듈러 스케일 글자 크기 비율',
    mdn: 'Web/CSS/pow',
  },
  // ─── 그림 · 모양 ───
  {
    id: 'fn-image-set', name: 'image-set()', ko: '화면에 맞는 그림 고르기', cat: 'fn', lv: 3, kind: 'fn',
    easy: '해상도가 다른 그림 여러 장을 적어 두면, 브라우저가 화면에 맞는 한 장을 골라 써요. 점이 촘촘한 화면에 더 큰 그림을 줄 때 써요.',
    pro: 'image-set(그림 배율, 그림 배율, …) 꼴이에요. 그림은 url() 이나 따옴표 주소, 그라디언트로 적고, 배율은 1x, 2x 처럼 x 나 dppx 로 적어요. 배율을 빼면 1x 예요. type("image/avif") 를 붙이면 그 형식을 못 그리는 브라우저는 그 후보를 건너뛰어요. 2x 로 고른 그림은 원래 크기의 절반으로 그려서 화면에 보이는 크기는 1x 그림과 같아요. HTML 의 srcset 과 같은 일을 CSS 의 그림 자리에서 해요.',
    tips: ['앞 줄에 url() 하나만 적은 배경을 먼저 두면 image-set() 을 모르는 브라우저도 그림을 보여 줘요.', '2x 그림은 1x 그림보다 가로세로 픽셀이 두 배인 같은 그림으로 준비해요.', 'img 태그의 그림은 이 함수가 아니라 srcset 속성이나 picture 요소로 골라요.'],
    code: `.trip {
  height: 120px;
  padding: 10px;
  color: #fff;
  font-weight: 700;
  /* image-set() 을 모르는 브라우저는 이 줄을 써요 */
  background-image: url(mountain.svg);
  background-image: image-set(
    url(mountain.svg) 1x,
    url(night.svg) 2x
  );
  background-size: cover;
}`,
    html: `<div class="trip">제주 여행</div>
<p>보통 화면에는 산 그림, 점이 촘촘한 2배 화면에는 밤 그림이 보여요.</p>
<p>어느 그림을 골랐는지 보이게 일부러 다른 그림을 넣었어요.</p>`,
    since: 2023,
    see: ['fn-url', 'background-image', 'unit-x', 'mq-resolution', 'html:attr-srcset', 'html:picture'],
    kw: '레티나 고해상도 2x 배율 srcset 반응형 이미지 dppx 그림 고르기 webkit-image-set avif 이미지 세트',
    mdn: 'Web/CSS/image/image-set',
  },
  {
    id: 'fn-basic-shape', name: 'circle() · ellipse() · inset() · polygon() · path()', ko: '모양을 적는 도형 함수', cat: 'fn', lv: 3, kind: 'fn',
    easy: 'clip-path 같은 속성에 원, 타원, 사각형, 다각형 모양을 적는 함수예요. circle(40%) 는 반지름이 40% 인 원이에요.',
    pro: 'circle(반지름 at 자리), ellipse(가로 반지름 세로 반지름 at 자리), inset(위 오른쪽 아래 왼쪽 round 둥글기), polygon(x y, x y, …), path("SVG 경로") 꼴이에요. 반지름을 빼면 closest-side, 자리를 빼면 가운데예요. % 는 기준 상자의 크기를 따르고, circle() 반지름의 % 는 대각선 길이를 √2 로 나눈 값이 기준이에요. path() 는 픽셀 좌표만 써요. 이 함수들은 clip-path, shape-outside, offset-path 에 써요. 다만 shape-outside 의 path() 는 파이어폭스에서 안 되고, 사파리는 27.3(2026년 12월)부터 돼요.',
    tips: ['polygon() 은 한 점의 x 와 y 를 띄어쓰고, 점과 점 사이를 쉼표로 나눠요.', 'inset() 의 네 값은 margin 처럼 위, 오른쪽, 아래, 왼쪽 차례이고 round 뒤에 모서리 둥글기를 적어요.', 'shape-outside 에 쓰면 float 한 요소 둘레로 글이 그 모양을 따라 흘러요.'],
    demo: { html: SHAPE, css: SHAPE_CSS, prop: 'clip-path', vals: [['polygon(50% 0, 100% 50%, 50% 100%, 0 50%)', '네 변의 가운데 점을 이은 마름모'], ['circle(30% at 70% 30%)', '반지름 30% 인 원을 오른쪽 위에'], ['ellipse(50% 25%)', '가로 반지름 50%, 세로 반지름 25% 인 타원'], ['inset(15% 5% round 24px 0)', '위아래 15%, 양옆 5% 깎고 두 모서리만 둥글게'], ["path('M 75 10 L 140 140 L 10 140 Z')", 'SVG 경로로 그린 세모. 픽셀 좌표예요']] },
    see: ['clip-path', 'shape-outside', 'offset-path', 'border-radius', 'html:svg', 'fn-shape', 'fn-ray', 'make-octagon'],
    kw: '도형 원 타원 사각형 다각형 마름모 별 모양 자르기 클립 basic-shape rect xywh 셰이프',
    mdn: 'Web/CSS/basic-shape',
  },
  // ─── 움직임 ───
  {
    id: 'fn-linear-easing', name: 'linear()', ko: '점을 이어 만든 빠르기', cat: 'fn', lv: 3, kind: 'fn',
    easy: '움직임의 진행 정도를 점 여러 개로 찍고, 그 점들을 곧은 선으로 이어 빠르기를 만들어요. 통통 튀거나 출렁이는 움직임도 만들 수 있어요.',
    pro: 'linear(값 위치, 값 위치, …) 에서 값은 진행 정도로, 0 이 처음이고 1 이 끝이에요. 1 을 넘거나 0 아래로 내려가도 돼요. 위치(%)를 빼면 앞뒤 점 사이를 고르게 나눠요. 한 점에 위치를 둘 적으면 그동안 그 값에 머물러요. 점이 많을수록 곡선에 가까워져서 cubic-bezier() 로는 못 만드는 튕김이나 용수철 같은 움직임도 흉내 낼 수 있어요. 키워드 linear 는 linear(0, 1) 과 같아요.',
    tips: ['괄호 없는 linear 는 늘 같은 빠르기이고, 괄호를 붙이면 점을 찍는 함수가 돼요.', '튀는 움직임의 점은 손으로 찍기보다 곡선을 점으로 바꿔 주는 도구로 만들어 붙여 넣는 일이 많아요.', '옛 브라우저를 위해 앞 줄에 ease-out 같은 값을 먼저 적고 다음 줄에 linear() 를 적어요.'],
    demo: { html: TRACK, css: TRACK_CSS, hover: true, prop: 'transition-timing-function', vals: [['linear(0, 0.25, 1 45%, 0.75 60%, 1 75%, 0.94 87%, 1)', '끝에 닿고 두 번 튕겨요'], ['linear(0, 0.5 25% 75%, 1)', '반쯤 가서 멈췄다가 다시 가요'], ['linear(0, 0.9 20%, 1)', '처음에 빨리 가고 끝에서 천천히'], ['linear(0, 1)', '견주기: linear 와 같아요. 늘 같은 빠르기']] },
    since: 2023,
    see: ['fn-cubic-bezier', 'fn-steps', 'transition-timing-function', 'animation-timing-function', 'at-keyframes'],
    kw: '리니어 이징 easing 바운스 튕김 스프링 용수철 탄성 출렁임 속도 곡선 점 찍기',
    mdn: 'Web/CSS/easing-function/linear',
  },
  {
    id: 'fn-scroll-view', name: 'scroll() · view()', ko: '스크롤에 맞춘 움직임', cat: 'fn', lv: 3, kind: 'fn', since: 2026,
    easy: '움직임을 시간이 아니라 스크롤에 맞춰 진행시켜요. 내린 만큼 차는 진행 막대나, 화면에 들어오며 나타나는 카드를 만들 때 써요.',
    pro: 'animation-timeline 에 적어요. scroll(스크롤 상자 축) 은 스크롤 상자를 내린 정도를 0% 에서 100% 로 셈해요. 상자는 nearest(가장 가까운 조상, 기본), root, self, 축은 block(기본), inline, x, y 예요. view(축 안쪽 여백) 은 그 요소가 스크롤 상자에 들어오기 시작할 때부터 다 나갈 때까지를 셈해요. 둘 다 이름 없이 그 자리에서 만드는 타임라인이라, 다른 요소와 나눠 쓰려면 scroll-timeline-name 이나 view-timeline-name 을 써요.',
    tips: ['animation 단축 속성이 animation-timeline 을 되돌리니, animation-timeline 은 animation 보다 뒤에 적어요.', 'view() 에서 들어오는 동안만 움직이려면 animation-range: entry 를 함께 줘요.', '모르는 브라우저를 위해 @supports (animation-timeline: view()) 안에 넣으면 평소 모습 그대로 남아요.'],
    demo: { html: ROLL, css: ROLL_CSS, base: 'animation: d-roll 1s linear both', prop: 'animation-timeline', vals: [['view()', '카드마다 상자 안에서 보이는 자리에 따라 달라요. 스크롤해 보세요'], ['scroll()', '상자를 내린 만큼 모든 카드가 함께 바뀌어요'], ['auto', '견주기: 스크롤과 상관없이 1초 동안 한 번 움직여요']] },
    see: ['animation-timeline', 'animation-range', 'idea-scroll-driven', 'at-keyframes', 'at-supports', 'js:intersection-observer'],
    kw: '스크롤 애니메이션 스크롤 진행 막대 스크롤 연동 패럴랙스 시차 scroll-driven 스크롤 타임라인 뷰 타임라인 나타나기',
    mdn: 'Web/CSS/animation-timeline/scroll',
  },
] satisfies CssEntry[]

// 함수 · 값: 계산하거나 색과 그림을 만드는 값
import type { CssEntry } from '../../types'

// 색 견본: 바둑판 무늬(투명한 곳이 보이게) 위에 색 상자 하나
const CHECKER = 'repeating-conic-gradient(#e3e6ee 0 25%, #fff 0 50%) 0 0 / 16px 16px'
const SWATCH = '<div class="wrap"><div class="box"></div></div>'
const SWATCH_CSS = `.wrap { padding: 10px; border-radius: 10px; background: ${CHECKER}; outline: 1px solid #d5d9e0; }\n.box { width: 170px; height: 80px; border-radius: 6px; }`
// 점선 울타리 둘(너비 240 · 140)에 같은 값을 넣어서, 무엇을 기준으로 셈하는지 견줘요
const TWO = '<div class="wrap"><div class="box">서울</div></div><div class="wrap narrow"><div class="box">제주</div></div>'
const TWO_CSS = '.wrap { width: 240px; margin: 6px 0; outline: 1px dashed #9aa5e8; background: #f4f5ff; text-align: left; }\n.narrow { width: 140px; }\n.box { box-sizing: border-box; padding: 8px 10px; background: #dbe1ff; color: #16205e; font-weight: 600; white-space: nowrap; }'
// 그라디언트를 칠할 빈 상자
const GRAD = '<div class="box"></div>'
const GRAD_CSS = '.box { width: 210px; height: 110px; border-radius: 8px; background-color: #eef0ff; }'
// 그리드 무대: 도시 다섯 칸 (.box 가 그리드 상자)
const GRID = '<div class="box"><div>서울</div><div>부산</div><div>제주</div><div>강릉</div><div>전주</div></div>'
const GRID_CSS = '.box { width: 250px; gap: 4px; padding: 4px; background: #eef0ff; outline: 1px dashed #9aa5e8; }\n.box > div { padding: 6px 0; background: #3451c6; color: #fff; border-radius: 6px; text-align: center; }'
// 움직임 무대: 길(.wrap) 위에 마우스를 올리면 공(.box)이 오른쪽 끝으로 가요. 길에 올리는 것이라 공이 마우스에서 달아나지 않아요
const TRACK = '<div class="wrap"><div class="box"></div></div>'
const TRACK_CSS = '.wrap { width: 230px; padding: 24px 8px; border-radius: 10px; background: #eef0ff; }\n.box { width: 36px; height: 36px; border-radius: 50%; background: #3451c6; transition: transform 1.2s; }\n.wrap:hover .box { transform: translateX(194px); }'

export default [
  // ─── 색 ───
  {
    id: 'val-color-names', name: '색 이름', ko: '이름으로 쓰는 색', cat: 'fn', lv: 1, kind: 'fn',
    easy: 'red, blue, tomato 처럼 영어 낱말로 적는 색이에요. 이름이 정해진 색이 140개 남짓 있어요.',
    pro: '이름마다 sRGB 값이 정해져 있어서 red 는 #ff0000, tomato 는 #ff6347 과 같아요. 대소문자는 가리지 않아요. gray 와 grey 처럼 같은 색에 이름이 둘인 것도 있어요. transparent 와 currentColor 도 이름처럼 쓰는 특별한 키워드예요. Canvas, CanvasText 같은 시스템 색은 사용자 환경의 색을 따라가요.',
    tips: ['darkgray(#a9a9a9) 는 gray(#808080) 보다 밝으니 이름만 믿지 말고 눈으로 확인해요.', 'green 은 #008000 이라 생각보다 어둡고, 밝은 초록은 lime 이에요.', '디자인에 맞춘 색은 이름 대신 16진수 코드나 rgb() 로 정확하게 적어요.'],
    demo: { html: SWATCH, css: SWATCH_CSS, prop: 'background', vals: [['tomato', '토마토색'], ['skyblue', '하늘색'], ['gold', '금색'], ['rebeccapurple', '보라. 가장 나중에 생긴 이름']] },
    see: ['colors-red', 'colors-green', 'colors-blue', 'val-hex', 'fn-rgb', 'color', 'val-transparent', 'val-currentcolor'],
    kw: '컬러 네임드 컬러 키워드 색깔 레드 블루 영어 색',
    mdn: 'Web/CSS/named-color',
  },
  {
    id: 'val-hex', name: '#16진수', ko: '16진수 색 코드', cat: 'fn', lv: 1, kind: 'fn',
    easy: '# 뒤에 0~9 와 a~f 를 적어 색을 나타내요. 두 자리씩 빨강, 초록, 파랑의 양이라서 #ff0000 은 빨강이에요.',
    pro: '#RRGGBB 의 두 자리는 00 부터 ff 까지, 곧 0~255 를 나타내는 16진수예요. 두 자리씩 같으면 #RGB 세 자리로 줄여 써서 #f60 은 #ff6600 이에요. 여덟 자리 #RRGGBBAA 와 네 자리 #RGBA 는 끝에 불투명도를 붙인 꼴이고, 80 은 약 50% 예요. 대소문자는 가리지 않아요.',
    tips: ['세 자리 줄임은 #aabbcc 처럼 두 자리씩 같을 때만 돼요.', '불투명도 두 자리는 #3451c680 처럼 맨 뒤에 붙여요.', 'getComputedStyle 로 읽은 색은 16진수가 아니라 rgb() 꼴로 나와요.'],
    demo: { html: SWATCH, css: SWATCH_CSS, prop: 'background', vals: [['#3451c6', '파랑'], ['#ffd65a', '노랑'], ['#f60', '#ff6600 을 줄여 쓴 주황'], ['#3451c680', '파랑을 불투명도 약 50% 로']] },
    see: ['fn-rgb', 'val-color-names', 'color', 'background-color', 'fn-hsl', 'js:get-computed-style', 'html:input-color', 'val-hex-alpha'],
    kw: '헥스 hex 색상 코드 샵 컬러 코드 16진법 색 번호',
    mdn: 'Web/CSS/hex-color',
  },
  {
    id: 'fn-rgb', name: 'rgb()', ko: '빨강 초록 파랑 섞기', cat: 'fn', lv: 2, kind: 'fn',
    easy: '빨강, 초록, 파랑 빛을 0부터 255까지 얼마나 섞을지 적어 색을 만들어요. rgb(255 0 0) 은 빨강이에요.',
    pro: 'rgb(R G B / A) 처럼 띄어쓰고, 불투명도는 빗금 뒤에 0~1 이나 % 로 적어요. 세 값은 0~255 의 숫자나 0%~100% 로 적어요. 쉼표로 나눈 옛 꼴 rgb(255, 0, 0) 과 rgba() 도 그대로 돼요. 다만 옛 꼴에서는 숫자와 % 를 섞을 수 없어요. 지금은 rgba() 가 rgb() 의 다른 이름이라 어느 쪽에나 불투명도를 넣을 수 있어요.',
    tips: ['rgb(255 0 0, 0.5) 처럼 띄어쓰는 꼴과 쉼표 꼴을 섞으면 틀린 값이에요.', '255 를 넘는 값은 255 로 잘려요.', '밝기만 바꾼 비슷한 색을 만들 때는 hsl() 이나 oklch() 가 다루기 쉬워요.'],
    demo: { html: SWATCH, css: SWATCH_CSS, prop: 'background', vals: [['rgb(52 81 198)', '파랑. #3451c6 과 같아요'], ['rgb(255 214 90)', '노랑'], ['rgb(52 81 198 / 40%)', '파랑을 불투명도 40% 로. 뒤가 비쳐요'], ['rgb(0 0 0)', '모두 0 이면 검정']] },
    see: ['val-hex', 'fn-hsl', 'fn-oklch', 'opacity', 'color', 'val-transparent'],
    kw: 'rgba 빛의 삼원색 투명도 알파 불투명도 색 섞기',
    mdn: 'Web/CSS/color_value/rgb',
  },
  {
    id: 'fn-hsl', name: 'hsl()', ko: '색상 채도 밝기로 고르기', cat: 'fn', lv: 2, kind: 'fn',
    easy: '색상(무지개 속 자리), 채도(선명함), 밝기 세 가지로 색을 적어요. 밝기만 바꾸면 같은 색의 밝고 어두운 단계를 쉽게 만들어요.',
    pro: 'hsl(H S L / A) 에서 H 는 색상환의 각도로, 0 은 빨강, 120 은 초록, 240 은 파랑이에요. S 와 L 은 % 로 적어요. L 이 50% 일 때 가장 선명하고 0% 는 검정, 100% 는 흰색이에요. 다만 같은 L 이라도 노랑은 파랑보다 훨씬 밝아 보여서, 밝기를 고르게 맞추려면 oklch() 가 나아요. 쉼표로 나눈 꼴과 hsla() 도 돼요.',
    tips: ['한 색의 밝기 단계를 만들 때는 H 와 S 는 두고 L 만 바꿔요.', '같은 L 이어도 색상마다 밝아 보이는 정도가 달라서 글자 대비는 따로 확인해요.', 'H 에 400 이나 -20 을 적어도 한 바퀴 돌린 각도로 셈해요.'],
    demo: { html: SWATCH, css: SWATCH_CSS, prop: 'background', vals: [['hsl(228 58% 49%)', '파랑. #3451c6 과 거의 같아요'], ['hsl(228 58% 85%)', '같은 파랑을 L 만 올려 밝게'], ['hsl(45 100% 68%)', '노랑'], ['hsl(228 0% 49%)', '채도 0. 같은 밝기의 회색']] },
    see: ['fn-rgb', 'fn-oklch', 'unit-deg', 'val-hex', 'fn-color-mix', 'fn-hwb', 'vs-hsl-oklch'],
    kw: 'hsla 색상환 채도 명도 밝기 톤 색 단계 팔레트',
    mdn: 'Web/CSS/color_value/hsl',
  },
  {
    id: 'fn-oklch', name: 'oklch()', ko: '눈에 고른 밝기의 색', cat: 'fn', lv: 3, kind: 'fn',
    easy: '사람 눈에 보이는 밝기(L), 진하기(C), 색상(H)으로 색을 적어요. L 이 같으면 어느 색상이든 비슷한 밝기로 보여요.',
    pro: 'oklch(L C H / A) 에서 L 은 0~1 이나 %, C 는 0 에서 0.4 안팎, H 는 각도예요. 사람이 느끼는 밝기에 맞춰 만든 Oklab 색 공간을 원통 좌표로 적은 것이라, L 이 같으면 색상이 달라도 밝기가 비슷해 보여요. 그래서 H 만 돌려 색 묶음을 만들거나 L 만 바꿔 단계를 만들기 좋아요. sRGB 밖의 넓은 색도 적을 수 있고, 화면이 그릴 수 없는 색은 그릴 수 있는 색으로 바꿔 그려요.',
    tips: ['C 를 너무 크게 잡으면 화면이 그릴 수 없는 색이 되어 생각과 다르게 보일 수 있어요.', '같은 L 과 C 로 H 만 돌리면 밝기가 고른 색 묶음이 나와요.', '옛 브라우저를 챙기려면 앞 줄에 16진수 색을 먼저 적어 두어요.'],
    demo: { html: SWATCH, css: SWATCH_CSS, prop: 'background', vals: [['oklch(0.7 0.15 250)', '밝기 0.7 의 파랑'], ['oklch(0.7 0.15 90)', '같은 밝기의 노랑'], ['oklch(0.7 0.15 25)', '같은 밝기의 빨강'], ['oklch(0.7 0 0)', '채도 0. 같은 밝기의 회색']] },
    since: 2023,
    see: ['fn-hsl', 'fn-color-mix', 'fn-rgb', 'fn-light-dark', 'color', 'fn-oklab', 'vs-hsl-oklch'],
    kw: 'oklab 지각 균일 색 공간 넓은 색역 P3 디자인 토큰 팔레트',
    mdn: 'Web/CSS/color_value/oklch',
  },
  {
    id: 'fn-color-mix', name: 'color-mix()', ko: '두 색 섞기', cat: 'fn', lv: 3, kind: 'fn',
    easy: '두 색을 정한 비율로 섞어 새 색을 만들어요. 기본 색을 조금 밝게 하거나 투명하게 할 때 써요.',
    pro: 'color-mix(in 색 공간, 색1 비율, 색2 비율) 꼴이에요. 비율을 모두 빼면 반반이고, 하나만 적으면 나머지가 다른 색의 몫이에요. 어느 색 공간에서 섞느냐에 따라 결과가 달라서, srgb 는 중간색이 칙칙해지기 쉽고 oklab 이나 oklch 는 고르게 섞여요. transparent 와 섞으면 색은 그대로 두고 불투명도만 낮아져요. 변수에 담은 색으로 밝은 단계나 어두운 단계를 만들기 좋아요.',
    tips: ['color-mix(in oklch, var(--main), white 30%) 처럼 변수 색을 밝게 만들 때 좋아요.', '색은 두고 투명하게만 하려면 transparent 와 섞어요.', '파랑과 노랑을 srgb 에서 섞으면 초록이 아니라 회색에 가까워요.'],
    demo: { html: SWATCH, css: SWATCH_CSS, prop: 'background', vals: [['color-mix(in oklch, #3451c6, #ffd65a)', '파랑과 노랑을 oklch 에서 반반'], ['color-mix(in srgb, #3451c6, #ffd65a)', '같은 반반을 srgb 에서. 칙칙해요'], ['color-mix(in oklch, #3451c6 30%, white)', '파랑 30% 에 흰색. 밝은 파랑'], ['color-mix(in srgb, #3451c6 40%, transparent)', '투명과 섞어 불투명도 40%']] },
    since: 2023,
    see: ['fn-oklch', 'fn-var', 'val-transparent', 'fn-rgb', 'fn-light-dark', 'idea-color-tokens', 'fn-calc-mix'],
    kw: '색 섞기 믹스 혼합 밝게 어둡게 틴트 셰이드 투명도',
    mdn: 'Web/CSS/color_value/color-mix',
  },
  {
    id: 'fn-light-dark', name: 'light-dark()', ko: '화면 모드에 맞는 색', cat: 'fn', lv: 3, kind: 'fn',
    easy: '밝은 화면일 때의 색과 어두운 화면일 때의 색을 한 번에 적어요. 사용자가 고른 화면 모드에 맞는 색이 저절로 쓰여요.',
    pro: 'light-dark(밝을 때, 어두울 때) 는 그 요소에 쓰이는 color-scheme 에 따라 둘 가운데 하나를 골라요. 그래서 :root 에 color-scheme: light dark 를 적어야 사용자 설정을 따라요. 적지 않으면 늘 첫째 색이에요. 미디어 쿼리 없이 한 줄로 두 모드를 적을 수 있어요. 한 구역에만 color-scheme: dark 를 주면 그 안만 어두운 쪽 색이 돼요.',
    tips: [':root 에 color-scheme: light dark 가 없으면 늘 첫째 색만 나와요.', 'prefers-color-scheme 미디어 쿼리로 나눠 적던 색을 한 줄로 줄일 수 있어요.', '아직 못 쓰는 브라우저를 위해 앞 줄에 평범한 색을 먼저 적어 두어요.'],
    demo: {
      html: '<div class="wrap"><div class="box">밝은 모드</div></div><div class="wrap dark"><div class="box">어두운 모드</div></div>',
      css: '.wrap { display: inline-block; margin: 4px; color-scheme: light; }\n.dark { color-scheme: dark; }\n.box { width: 100px; padding: 24px 6px; border-radius: 8px; outline: 1px solid #d5d9e0; color: light-dark(#1b1d22, #fff); font-weight: 700; }',
      prop: 'background',
      vals: [['light-dark(#ffd65a, #3451c6)', '밝으면 노랑, 어두우면 파랑'], ['light-dark(#dbe1ff, #16205e)', '밝으면 연파랑, 어두우면 남색'], ['light-dark(white, black)', '밝으면 흰색, 어두우면 검정']],
    },
    since: 2024,
    see: ['color-scheme', 'mq-prefers-color-scheme', 'fn-var', 'val-currentcolor', 'root', 'idea-color-tokens'],
    kw: '다크 모드 라이트 모드 어두운 화면 밝은 화면 테마 야간 모드',
    mdn: 'Web/CSS/color_value/light-dark',
  },
  {
    id: 'val-currentcolor', name: 'currentColor', ko: '글자색 따라가기', cat: 'fn', lv: 2, kind: 'fn',
    easy: '그 요소의 글자색(color)을 그대로 가져다 쓰는 값이에요. 테두리나 아이콘의 색을 글자색에 맞출 때 써요.',
    pro: 'currentColor 는 그 요소의 color 값이에요. color 속성 자체에 쓰면 부모에게 물려받은 color 가 돼요. border-color, text-decoration-color, column-rule-color 의 초깃값이 이 값이에요. box-shadow 와 text-shadow 에서 색을 빼도 이 값이 쓰여요. 그래서 글자색만 바꿔도 함께 바뀌어요. SVG 의 fill 과 stroke 에 적으면 아이콘이 둘레의 글자색을 따라가요.',
    tips: ['SVG 아이콘에 fill="currentColor" 를 적어 두면 CSS 의 color 만으로 아이콘 색을 바꿔요.', '테두리 색을 따로 적지 않으면 이미 글자색을 따라가요.', '대소문자를 가리지 않아서 currentcolor 로 적어도 돼요.'],
    demo: {
      html: '<div class="box"><svg width="22" height="22" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><circle cx="10" cy="10" r="6"/></svg>맑음</div>',
      css: '.box { display: inline-flex; align-items: center; gap: 8px; padding: 10px 18px; border-radius: 10px; background: #fff; font-size: 20px; font-weight: 700; }',
      base: 'border: 3px solid currentColor; box-shadow: 0 5px 0 currentColor',
      prop: 'color',
      vals: [['#b3400a', '주황. 테두리와 그림자, 해 그림도 같이 바뀌어요'], ['#3451c6', '파랑으로 한 번에'], ['#4f7a5a', '초록으로 한 번에'], ['black', '검정']],
    },
    see: ['color', 'border-color', 'html:svg', 'box-shadow', 'fn-light-dark', 'val-color-names', 'idea-svg-css'],
    kw: '현재 색 글자색 따라 아이콘 색 svg fill 커런트컬러',
    mdn: 'Web/CSS/color_value#currentcolor_keyword',
  },
  {
    id: 'val-transparent', name: 'transparent', ko: '완전히 투명한 색', cat: 'fn', lv: 2, kind: 'fn',
    easy: '아무것도 칠하지 않은 것처럼 뒤가 다 비치는 색이에요. 자리는 남기고 색만 없앨 때 써요.',
    pro: 'transparent 는 rgb(0 0 0 / 0) 과 같은 색이에요. background-color 의 초깃값이라 배경을 정하지 않은 요소는 뒤에 있는 부모의 배경이 비쳐 보여요. border: 2px solid transparent 처럼 두면 자리는 차지하고 보이지는 않아요. 그래서 나중에 색만 바꿔도 크기가 흔들리지 않아요. 그라디언트와 color-mix() 는 미리 곱한 불투명도로 섞어서 transparent 쪽으로 번져도 검게 탁해지지 않아요.',
    tips: ['마우스를 올릴 때 생기는 테두리는 평소에 transparent 로 자리를 잡아 두면 글이 밀리지 않아요.', '배경이 투명해도 그 요소는 여전히 누르기를 받아요.', 'opacity: 0 과 달리 글자와 자식은 그대로 보이고 칠한 색만 없어져요.'],
    demo: {
      html: '<div class="wrap"><div class="box">맑음</div></div>',
      css: `.wrap { padding: 12px; border-radius: 10px; background: ${CHECKER}; outline: 1px solid #d5d9e0; }\n.box { width: 150px; padding: 20px 0; border: 3px solid #3451c6; border-radius: 8px; color: #16205e; font-weight: 700; }`,
      prop: 'background-color',
      vals: [['transparent', '칠하지 않아요. 뒤 무늬가 다 비쳐요'], ['#ffd65a', '견주기: 노랑으로 칠하기'], ['rgb(255 214 90 / 50%)', '노랑을 반만 칠하기'], ['white', '흰색으로 가리기']],
    },
    see: ['background-color', 'opacity', 'fn-rgb', 'border-color', 'fn-linear-gradient'],
    kw: '투명 투명색 비치는 색 없애기 배경 없음 트랜스페어런트',
    mdn: 'Web/CSS/named-color#transparent',
  },
  // ─── 변수 · 계산 ───
  {
    id: 'fn-var', name: 'var()', ko: '변수 값 꺼내기', cat: 'fn', lv: 2, kind: 'fn',
    easy: '-- 로 시작하는 이름에 담아 둔 값을 꺼내 써요. 담아 둔 값 하나만 바꾸면 그 변수를 쓴 곳이 모두 바뀌어요.',
    pro: 'var(--이름, 대체값) 은 사용자 정의 속성(CSS 변수)의 값을 그 자리에 넣어요. 대체값은 변수가 정해지지 않았을 때만 쓰고, 쉼표가 든 값도 돼요. 변수는 보통 속성처럼 자식에게 물려지므로, 자식에서 다시 정하면 그 안에서만 바뀌어요. 변수는 있는데 그 속성에 맞지 않는 값이면 대체값을 쓰지 않고, 그 선언이 unset 처럼 돼요.',
    tips: ['변수 이름은 대소문자를 가려서 --Main 과 --main 은 서로 달라요.', '숫자만 담은 변수에 단위를 붙이려면 var(--n)px 이 아니라 calc(var(--n) * 1px) 로 써요.', 'var() 는 값 자리에만 쓸 수 있고 속성 이름이나 선택자에는 못 써요.'],
    demo: { on: 'box', css: '.box { --main: #ffd65a; }', prop: 'background', vals: [['var(--main)', '변수 --main 에 담은 노랑'], ['var(--sub, orange)', '--sub 가 없어서 대체값 주황'], ['var(--main, orange)', '--main 이 있으니 대체값은 안 써요'], ['var(--sub)', '대체값도 없으면 초깃값. 배경이 없어져요']] },
    see: ['idea-custom-property', 'at-property', 'fn-calc', 'idea-inheritance', 'js:style'],
    kw: 'CSS 변수 커스텀 프로퍼티 사용자 정의 속성 대체값 테마 디자인 토큰',
    mdn: 'Web/CSS/var',
  },
  {
    id: 'fn-calc', name: 'calc()', ko: '값 계산하기', cat: 'fn', lv: 2, kind: 'fn',
    easy: '더하기, 빼기, 곱하기, 나누기로 값을 계산해요. 100% - 40px 처럼 단위가 다른 값끼리도 섞어 셈할 수 있어요.',
    pro: '+ 와 - 는 양옆을 꼭 띄어써야 해요. calc(100%-40px) 은 -40px 을 음수 하나로 읽어서 틀린 값이 돼요. 곱하기는 한쪽을, 나누기는 나누는 쪽을 단위 없는 숫자로 쓰면 옛 브라우저에서도 돼요. 최신 브라우저는 100px / 10px 처럼 단위끼리 나누는 것도 돼요. 괄호로 셈의 차례를 묶을 수 있고, 안에 calc() 를 또 넣어도 돼요. 값이 그려질 때 셈하므로 % 처럼 나중에 정해지는 값과 px 을 섞을 수 있어요.',
    tips: ['calc(100%-40px) 처럼 빼기 양옆을 붙이면 틀린 값이 되어 무시돼요.', 'calc() 안의 0 은 0px 처럼 단위를 붙여 적어요.', '고정 머리글만큼 뺀 높이는 calc(100dvh - 60px) 처럼 적어요.'],
    demo: { html: TWO, css: TWO_CSS, prop: 'width', vals: [['calc(100% - 40px)', '울타리 너비에서 40픽셀 빼기'], ['calc(50% + 20px)', '절반에 20픽셀 더하기'], ['calc(100% / 3)', '울타리의 3분의 1'], ['100%', '견주기: 울타리 너비 그대로']] },
    see: ['fn-min', 'fn-clamp', 'fn-var', 'unit-percent', 'width', 'fn-abs-sign', 'fn-mod', 'make-btn-progress'],
    kw: '계산 사칙연산 더하기 빼기 곱하기 나누기 수식',
    mdn: 'Web/CSS/calc',
  },
  {
    id: 'fn-min', name: 'min() · max()', ko: '작은 쪽, 큰 쪽 고르기', cat: 'fn', lv: 3, kind: 'fn',
    easy: '쉼표로 적은 값 가운데 가장 작은 값(min)이나 가장 큰 값(max)을 골라 써요. 넓은 화면에서 너무 커지지 않게 막을 때 써요.',
    pro: 'min(A, B, …) 은 가장 작은 값을, max() 는 가장 큰 값을 골라요. 이름과 반대로 min() 은 위쪽 한계, max() 는 아래쪽 한계 노릇을 해요. width: min(100%, 600px) 는 width: 100% 에 max-width: 600px 을 준 것과 같아요. 안에 계산식을 바로 쓸 수 있고, % 나 vw 를 섞으면 미디어 쿼리 없이도 크기가 이어져서 바뀌어요.',
    tips: ['이름과 반대로 min() 이 상한, max() 가 하한이라 거꾸로 쓰기 쉬워요.', '여백을 padding: max(16px, 4vw) 로 주면 좁은 화면에서도 16픽셀은 남아요.', '둘을 겹쳐 쓰는 일이면 clamp() 하나로 줄여요.'],
    demo: { html: TWO, css: TWO_CSS, prop: 'width', vals: [['min(100%, 160px)', '160픽셀까지만. 좁은 울타리에서는 100%'], ['max(50%, 100px)', '절반이 100픽셀보다 작으면 100픽셀'], ['min(50%, 90px)', '절반과 90픽셀 가운데 작은 쪽'], ['50%', '견주기: 늘 울타리의 절반']] },
    since: 2020,
    see: ['fn-clamp', 'fn-calc', 'max-width', 'min-width', 'idea-responsive', 'unit-vw'],
    kw: '최솟값 최댓값 작은 값 큰 값 반응형 한계 상한 하한',
    mdn: 'Web/CSS/min',
  },
  {
    id: 'fn-clamp', name: 'clamp()', ko: '사이에 가두기', cat: 'fn', lv: 3, kind: 'fn',
    easy: '가장 작은 값, 바라는 값, 가장 큰 값을 적으면 그 사이에서만 움직이는 값을 줘요. 화면에 따라 커지되 너무 작거나 크지 않게 할 때 써요.',
    pro: 'clamp(MIN, VAL, MAX) 는 max(MIN, min(VAL, MAX)) 와 같아요. 가운데 값에 vw 같은 화면 단위를 섞으면 미디어 쿼리 없이 크기가 이어져서 바뀌어요. MIN 이 MAX 보다 크면 MIN 이 이겨요.',
    tips: ['글자 크기에 vw 만 쓰면 확대해도 커지지 않아요. rem 을 더해서 써요.', '안에 계산식을 넣을 때 calc() 로 따로 감쌀 필요가 없어요.'],
    demo: { on: 'text', prop: 'font-size', vals: [['clamp(1rem, 4vw, 2rem)', '화면 너비의 4%, 16에서 32픽셀 사이'], ['clamp(12px, 1vw, 14px)', '작은 글자 범위'], ['clamp(1rem, 0.5rem + 3vw, 3rem)', 'rem 을 섞어 확대에도 답하게']] },
    since: 2020,
    see: ['fn-min', 'fn-calc', 'unit-vw', 'font-size', 'idea-responsive', 'idea-fluid-type', 'fn-progress'],
    kw: '클램프 최소 최대 유동 타이포 반응형 글자',
    mdn: 'Web/CSS/clamp',
  },
  // ─── 그라디언트 ───
  {
    id: 'fn-linear-gradient', name: 'linear-gradient()', ko: '직선으로 번지는 색', cat: 'fn', lv: 2, kind: 'fn',
    easy: '한쪽에서 다른 쪽으로 색이 서서히 바뀌는 그림을 만들어요. 방향과 색을 차례대로 적어요.',
    pro: 'linear-gradient(방향, 색 위치, 색 위치, …) 꼴이에요. 방향은 to right 같은 낱말이나 각도로 적고, 빼면 to bottom 이에요. 그라디언트는 색이 아니라 그림(<image>)이에요. 그래서 background-color 가 아니라 background-image 나 background 에 써요. 한 색에 위치를 둘 적으면 그 사이를 한 색으로 채우고, 이웃한 두 색의 위치를 같게 하면 번지지 않고 딱 끊겨요. 정해진 크기가 없어서 칠하는 상자의 크기에 맞춰 그려져요.',
    tips: ['background-color 에 그라디언트를 쓰면 틀린 값이라 무시돼요.', 'to right 는 90deg 와 같지만, to top right 는 상자 모양에 따라 각도가 달라져요.', '그림 위 글을 읽기 쉽게 하려면 투명에서 반투명 검정으로 번지는 그라디언트를 덮어요.'],
    demo: { html: GRAD, css: GRAD_CSS, prop: 'background-image', vals: [['linear-gradient(#3451c6, #ffd65a)', '위에서 아래로 파랑에서 노랑'], ['linear-gradient(to right, #3451c6, #ffd65a)', '왼쪽에서 오른쪽으로'], ['linear-gradient(45deg, #3451c6, #ffd65a)', '45도 방향으로'], ['linear-gradient(to right, #3451c6 50%, #ffd65a 50%)', '50% 에서 딱 끊기기']] },
    see: ['background-image', 'fn-radial-gradient', 'fn-conic-gradient', 'fn-repeating-gradient', 'unit-deg', 'val-transparent', 'make-text-shine', 'make-argyle'],
    kw: '그라데이션 그라디언트 선형 색 번짐 배경 색 이어지기',
    mdn: 'Web/CSS/gradient/linear-gradient',
  },
  {
    id: 'fn-radial-gradient', name: 'radial-gradient()', ko: '가운데서 번지는 색', cat: 'fn', lv: 3, kind: 'fn',
    easy: '한 점에서 바깥으로 동그랗게 색이 번지는 그림을 만들어요. 빛이나 그림자처럼 은은한 효과에 써요.',
    pro: 'radial-gradient(모양 크기 at 자리, 색, 색, …) 꼴이에요. 모양은 ellipse 와 circle 이 있고, 빼면 ellipse 예요. 크기는 closest-side 같은 낱말이나 길이로 적고, 빼면 farthest-corner 예요. 자리를 빼면 가운데예요. 모양을 빼고 크기에 길이 하나만 적으면 원, 둘을 적으면 타원이에요. 쉼표로 여러 개를 겹쳐 무늬를 만들 수도 있어요.',
    tips: ['모양을 빼면 상자 비율을 따라 타원이 되니, 동그라미는 circle 을 적어요.', '번지는 가운데는 circle at 30% 30% 처럼 at 뒤에 적어요.', '두 색의 위치를 같게 하면 경계가 또렷한 원이 돼요.'],
    demo: { html: GRAD, css: GRAD_CSS, prop: 'background-image', vals: [['radial-gradient(circle at 30% 30%, #fff, #3451c6 60%)', '왼쪽 위에서 빛나는 공처럼'], ['radial-gradient(#ffd65a, #3451c6)', '가운데 노랑에서 바깥 파랑으로. 타원'], ['radial-gradient(circle, #ffd65a, #3451c6)', '동그랗게'], ['radial-gradient(circle, #ffd65a 40%, #3451c6 40%)', '경계가 또렷한 원']] },
    see: ['fn-linear-gradient', 'fn-conic-gradient', 'fn-repeating-gradient', 'background-image', 'box-shadow', 'make-vignette'],
    kw: '원형 그라데이션 방사형 동그란 번짐 빛 스포트라이트 비네팅',
    mdn: 'Web/CSS/gradient/radial-gradient',
  },
  {
    id: 'fn-conic-gradient', name: 'conic-gradient()', ko: '한 바퀴 도는 색', cat: 'fn', lv: 3, kind: 'fn',
    easy: '가운데를 중심으로 시곗바늘처럼 돌면서 색이 바뀌는 그림을 만들어요. 원그래프나 색상환을 그릴 때 써요.',
    pro: 'conic-gradient(from 각도 at 자리, 색 위치, …) 꼴이에요. 0deg 는 위쪽이고 시계 방향으로 돌아요. 색 위치는 각도나 % 로 적고, 앞 색이 끝난 위치에서 다음 색을 바로 시작하면 경계가 또렷한 원그래프가 돼요. border-radius: 50% 를 더하면 동그란 원그래프가 돼요. repeating-conic-gradient() 로는 바둑판 무늬도 만들어요.',
    tips: ['한 색에 위치를 둘 적으면 그 사이를 한 색으로 칠해서 원그래프 조각이 돼요.', '원그래프의 숫자는 글로도 따로 적어 두어야 화면 낭독기 사용자도 알 수 있어요.', '바둑판 무늬는 repeating-conic-gradient() 에 background-size 를 주어 만들어요.'],
    demo: { html: '<div class="box"></div>', css: '.box { width: 120px; height: 120px; border-radius: 50%; background-color: #eef0ff; }', prop: 'background-image', vals: [['conic-gradient(#ffd65a 0 40%, #9aa5e8 0 75%, #3451c6 0)', '원그래프. 맑음 40%, 흐림 35%, 비 25%'], ['conic-gradient(red, yellow, lime, aqua, blue, magenta, red)', '한 바퀴 도는 색상환'], ['conic-gradient(from 90deg, #3451c6, #ffd65a)', '오른쪽에서 시작해 한 바퀴'], ['conic-gradient(at 30% 30%, #3451c6, #ffd65a, #3451c6)', '가운데를 왼쪽 위로 옮기기']] },
    since: 2020,
    see: ['fn-linear-gradient', 'fn-radial-gradient', 'fn-repeating-gradient', 'border-radius', 'unit-deg', 'make-color-wheel', 'make-honeycomb', 'make-film-strip'],
    kw: '원뿔형 그라데이션 원그래프 파이 차트 도넛 색상환 바둑판',
    mdn: 'Web/CSS/gradient/conic-gradient',
  },
  {
    id: 'fn-repeating-gradient', name: 'repeating-linear-gradient()', ko: '되풀이 줄무늬', cat: 'fn', lv: 3, kind: 'fn',
    easy: '그라디언트를 한 번만 그리지 않고 끝까지 되풀이해요. 줄무늬나 사선 무늬를 만들 때 써요.',
    pro: '첫 색 위치부터 마지막 색 위치까지를 한 마디로 보고 상자 끝까지 되풀이해요. 그래서 색 위치를 px 같은 길이로 짧게 적어야 무늬가 생기고, 0 과 100% 로 적으면 한 번 그린 것과 같아요. 같은 자리에서 색을 바꾸면 경계가 또렷한 줄무늬가 돼요. repeating-radial-gradient() 와 repeating-conic-gradient() 도 같은 방식으로 되풀이해요.',
    tips: ['마지막 색 위치를 100% 로 두면 되풀이할 자리가 없어서 한 번만 그려져요.', '사선 줄무늬의 경계가 계단처럼 보이면 색 위치 사이를 1px 쯤 벌려 부드럽게 해요.', 'linear-gradient 에 background-size 를 주어 깔아도 무늬를 되풀이할 수 있어요.'],
    demo: { html: GRAD, css: GRAD_CSS, prop: 'background-image', vals: [['repeating-linear-gradient(45deg, #3451c6 0 10px, #dbe1ff 10px 20px)', '사선 줄무늬'], ['repeating-linear-gradient(to right, #ffd65a 0 12px, #fff 12px 24px)', '세로 줄무늬'], ['repeating-radial-gradient(circle, #3451c6 0 8px, #dbe1ff 8px 16px)', '과녁 무늬'], ['repeating-conic-gradient(#ffd65a 0 5%, #fff 0 10%)', '햇살 무늬']] },
    see: ['fn-linear-gradient', 'fn-radial-gradient', 'fn-conic-gradient', 'background-size', 'background-repeat', 'make-stripes', 'make-aurora'],
    kw: '줄무늬 스트라이프 사선 무늬 패턴 반복 그라데이션',
    mdn: 'Web/CSS/gradient/repeating-linear-gradient',
  },
  // ─── 파일 · 글자 ───
  {
    id: 'fn-url', name: 'url()', ko: '파일 주소 넣기', cat: 'fn', lv: 2, kind: 'fn',
    easy: '그림이나 글꼴 같은 파일의 주소를 CSS 에 적어요. background-image: url(mountain.svg) 처럼 써요.',
    pro: 'url() 안의 상대 주소는 HTML 문서가 아니라 그 CSS 파일이 있는 곳이 기준이에요. 따옴표는 있어도 없어도 되지만, 빈칸이나 괄호가 든 주소는 따옴표로 감싸요. data: 주소로 그림을 CSS 안에 바로 넣을 수도 있어요. background-image, @font-face 의 src, cursor, mask-image 같은 곳에 써요. url(var(--pic)) 처럼 변수를 안에 넣을 수는 없어요.',
    tips: ['CSS 파일이 css 폴더 안에 있으면 그림 주소 앞에 ../ 를 붙여야 할 때가 많아요.', '변수에는 --pic: url(night.svg) 처럼 url() 을 통째로 담아요.', 'SVG 를 data: 주소로 넣을 때는 # 을 %23 으로 바꿔 적어요.'],
    code: `.trip {
  height: 110px;
  padding: 10px;
  background-image: url(mountain.svg);
  background-size: cover;
  background-position: center;
  color: #fff;
  font-weight: 700;
}

.sky {
  height: 90px;
  background: url("weather.svg") no-repeat;
}`,
    html: `<div class="trip">제주 여행</div>
<div class="sky"></div>`,
    see: ['background-image', 'at-font-face', 'cursor', 'list-style-image', 'at-import', 'mask-image', 'html:svg-filter', 'fn-url-modifiers'],
    kw: '유알엘 주소 경로 이미지 그림 넣기 배경 그림 상대 경로 data uri',
    mdn: 'Web/CSS/url_function',
  },
  {
    id: 'fn-attr', name: 'attr()', ko: 'HTML 속성 값 꺼내기', cat: 'fn', lv: 3, kind: 'fn',
    easy: 'HTML 요소에 적힌 속성의 값을 CSS 로 꺼내 와요. 주로 ::before 나 ::after 의 content 에 넣어 글자로 보여 줘요.',
    pro: '오랫동안 모든 브라우저에서 content 속성 안에서만, 문자열로만 쓸 수 있었어요. 속성이 없으면 빈 문자열이 돼요. attr(data-size type(<length>), 0px) 처럼 형을 붙여 아무 속성에나 쓰는 확장도 생겼어요. 크롬 133, 파이어폭스 155 부터 되고, 사파리는 27.3(2026년 12월)부터 돼요. 그래서 content 밖에서 쓸 때는 브라우저 지원을 먼저 확인해요. 속성 이름에는 따옴표를 붙이지 않아요.',
    tips: ['content: attr(data-temp) "도" 처럼 다른 글자와 이어 붙일 수 있어요.', '형을 붙이지 않고 꺼낸 값은 문자열이라 width 같은 길이 자리에 쓸 수 없어요.', 'content 로 보여 준 글자는 복사되지 않으니 꼭 필요한 내용은 HTML 에 적어요.'],
    code: `.city::after {
  content: " " attr(data-temp) "도";
  color: #b3400a;
  font-weight: 700;
}`,
    html: `<p class="city" data-temp="-3">서울</p>
<p class="city" data-temp="18">제주</p>`,
    see: ['before', 'content', 'html:attr-data', 'sel-attr', 'fn-counter', 'fn-attr-type'],
    kw: '속성값 데이터 속성 data 가져오기 꺼내기 콘텐트',
    mdn: 'Web/CSS/attr',
  },
  {
    id: 'fn-counter', name: 'counter()', ko: '번호 세어 붙이기', cat: 'fn', lv: 3, kind: 'fn',
    easy: 'CSS 가 요소를 세어 매긴 번호를 꺼내 글자로 보여 줘요. HTML 을 고치지 않고 1, 2, 3 같은 번호를 붙여요.',
    pro: 'counter-reset 으로 카운터를 만들고, counter-increment 로 요소마다 수를 올려요. 그 수를 content 에서 counter(이름) 으로 꺼내요. 둘째 값에 list-style-type 의 모양을 줄 수 있어서 counter(n, upper-roman) 은 로마 숫자예요. 겹친 목록의 번호를 1.2 처럼 이을 때는 counters(이름, ".") 을 써요.',
    tips: ['counter-reset 을 빠뜨리면 구역마다 번호가 1 로 다시 시작할 수 있으니 공통 부모에 적어 두어요.', 'counter(n, decimal-leading-zero) 는 01, 02 처럼 두 자리로 보여 줘요.', '꾸밈으로 붙인 번호라서 글을 복사하면 따라오지 않아요.'],
    code: `.trip {
  counter-reset: day;
}

.trip p::before {
  counter-increment: day;
  content: counter(day) "일째: ";
  color: #3451c6;
  font-weight: 700;
}`,
    html: `<div class="trip">
  <p>서울에서 출발해요.</p>
  <p>부산 바다를 봐요.</p>
  <p>제주에서 비를 만나요.</p>
</div>`,
    see: ['counter-reset', 'counter-increment', 'content', 'before', 'list-style-type', 'marker', 'fn-counters'],
    kw: '카운터 번호 매기기 자동 번호 순번 숫자 붙이기 목차',
    mdn: 'Web/CSS/counter',
  },
  // ─── 그리드 칸 ───
  {
    id: 'fn-repeat', name: 'repeat()', ko: '같은 칸 되풀이', cat: 'fn', lv: 2, kind: 'fn',
    easy: '그리드에서 같은 크기의 칸을 여러 번 적을 때 줄여 써요. repeat(3, 1fr) 은 1fr 1fr 1fr 과 같아요.',
    pro: 'repeat(횟수, 트랙들) 은 grid-template-columns 와 grid-template-rows 에 써요. 트랙을 여럿 적으면 묶음을 통째로 되풀이해서 repeat(2, 1fr 2fr) 은 1fr 2fr 1fr 2fr 이에요. 횟수 자리에 auto-fill 을 적으면 들어가는 만큼 칸을 만들고, auto-fit 은 남는 빈 칸을 접어서 있는 아이템을 넓혀요. 이 둘은 칸 크기가 정해져 있어야 해서 minmax(120px, 1fr) 처럼 써요.',
    tips: ['카드 목록은 repeat(auto-fill, minmax(160px, 1fr)) 하나로 미디어 쿼리 없이 칸 수가 바뀌어요.', '아이템이 적을 때 auto-fill 은 빈 칸을 남기고 auto-fit 은 있는 칸을 늘려요.', 'repeat(auto-fill, 1fr) 처럼 크기가 정해지지 않은 칸만 적으면 틀린 값이에요.'],
    demo: { html: GRID, css: GRID_CSS, base: 'display: grid', prop: 'grid-template-columns', vals: [['repeat(3, 1fr)', '같은 너비 세 칸'], ['repeat(2, 1fr 2fr)', '1fr 2fr 을 두 번. 네 칸'], ['repeat(auto-fill, minmax(56px, 1fr))', '56픽셀 넘는 칸을 들어가는 만큼'], ['repeat(5, 1fr)', '다섯 칸']] },
    see: ['grid-template-columns', 'fn-minmax', 'unit-fr', 'grid-template-rows', 'grid-auto-flow'],
    kw: '반복 리피트 auto-fill auto-fit 자동 칸 반응형 그리드 카드 목록',
    mdn: 'Web/CSS/repeat',
  },
  {
    id: 'fn-minmax', name: 'minmax()', ko: '칸 크기의 범위', cat: 'fn', lv: 2, kind: 'fn',
    easy: '그리드 칸이 가장 작을 때와 가장 클 때의 크기를 함께 적어요. minmax(100px, 1fr) 은 100픽셀보다 좁아지지 않고 남는 자리만큼 넓어져요.',
    pro: 'minmax(MIN, MAX) 는 그리드 트랙 크기에만 써요. 칸은 MIN 보다 작아지지 않고 MAX 보다 커지지 않아요. MAX 가 MIN 보다 작으면 MAX 는 무시되고 MIN 이 돼요. fr 은 MAX 에만 쓸 수 있어요. 1fr 은 사실 minmax(auto, 1fr) 이라 내용보다 좁아지지 않아요. 내용과 상관없이 똑같이 나누려면 minmax(0, 1fr) 을 써요.',
    tips: ['repeat(auto-fill, minmax(140px, 1fr)) 은 반응형 카드 목록에 자주 쓰는 식이에요.', 'MIN 에 fr 을 쓰면 틀린 값이 되어 무시돼요.', '긴 낱말이나 그림 때문에 1fr 칸이 넓어지면 minmax(0, 1fr) 로 바꿔요.'],
    demo: { html: GRID, css: GRID_CSS, base: 'display: grid', prop: 'grid-template-columns', vals: [['minmax(150px, 1fr) 1fr', '첫 칸은 150픽셀 아래로 줄지 않아요'], ['minmax(40px, 80px) 1fr', '첫 칸은 40에서 80픽셀 사이'], ['repeat(3, minmax(0, 1fr))', '내용과 상관없이 똑같이 세 칸'], ['1fr 1fr', '견주기: 반반']] },
    see: ['fn-repeat', 'grid-template-columns', 'unit-fr', 'fn-fit-content', 'val-min-content'],
    kw: '최소 최대 범위 민맥스 칸 크기 반응형 그리드',
    mdn: 'Web/CSS/minmax',
  },
  {
    id: 'fn-fit-content', name: 'fit-content()', ko: '내용에 맞추되 한도까지', cat: 'fn', lv: 3, kind: 'fn',
    easy: '그리드 칸을 내용만큼만 넓히되, 적어 둔 크기보다는 넓어지지 않게 해요. 글이 짧으면 좁게, 길면 한도까지만 넓어져요.',
    pro: 'fit-content(한도) 는 max(최소 크기, min(한도, max-content)) 로 셈해요. 내용이 한 줄에 다 들어가는 너비를 넘지 않고 한도에서 멈춰요. 다만 내용의 가장 작은 크기보다는 작아지지 않고, 이 크기는 보통 min-content 예요. grid-template-columns 같은 그리드 트랙 크기에 써요. width 에는 괄호 없는 fit-content 키워드를 쓰는 것이 안전해요.',
    tips: ['사이드바처럼 내용만큼 넓되 너무 넓어지면 안 되는 칸에 fit-content(200px) 를 줘요.', '괄호 없는 fit-content 는 width 의 값이고, 괄호 있는 fit-content() 는 주로 그리드 트랙에 써요.', '한도를 % 로 적으면 그리드 상자의 너비가 기준이에요.'],
    demo: { html: '<div class="box"><div>제주 여행</div><div>맑음</div><div>둘째 날</div><div>비</div></div>', css: GRID_CSS + '\n.box > div { padding: 6px 8px; text-align: left; }', base: 'display: grid', prop: 'grid-template-columns', vals: [['fit-content(120px) 1fr', '첫 칸은 내용만큼. 한도 120픽셀 안쪽이에요'], ['fit-content(50px) 1fr', '한도 50픽셀에서 멈추고 줄을 바꿔요'], ['1fr 1fr', '견주기: 반반']] },
    see: ['fn-minmax', 'grid-template-columns', 'val-min-content', 'width', 'fn-repeat'],
    kw: '핏 콘텐트 내용 맞춤 최대 한도 그리드 칸 사이드바',
    mdn: 'Web/CSS/fit-content_function',
  },
  // ─── 모양 · 효과 · 움직임 ───
  {
    id: 'fn-transform', name: 'transform 함수', ko: '옮기고 돌리고 키우기', cat: 'fn', lv: 2, kind: 'fn',
    easy: 'transform 속성에 적는 함수들이에요. translate() 는 옮기고, rotate() 는 돌리고, scale() 은 키우거나 줄이고, skew() 는 비스듬히 기울여요.',
    pro: '여러 함수를 띄어 적으면 오른쪽 것부터 차례로 적용한 것처럼 보여서, 차례를 바꾸면 결과가 달라져요. 기준점은 transform-origin 이고 초깃값은 가운데예요. 모양만 바뀌어 그려지고 레이아웃의 자리는 그대로라서 옆 요소를 밀지 않아요. translate() 의 % 는 요소 자신의 크기가 기준이에요. 3D 로 움직이는 translate3d(), rotateX(), perspective() 같은 함수도 있어요.',
    tips: ['rotate(45deg) translateX(60px) 와 translateX(60px) rotate(45deg) 는 다른 곳에 놓여요.', ':hover 에서 transform 을 다시 적으면 앞의 함수가 지워지니, 따로 쓰려면 translate, rotate, scale 속성을 써요.', '움직임에는 top, left 를 바꾸는 것보다 transform 이 부드러워요.'],
    demo: { on: 'box', prop: 'transform', vals: [['rotate(-12deg) scale(1.2)', '돌리고 키우기'], ['translateX(40px)', '오른쪽으로 40픽셀'], ['scale(1.5)', '1.5배로 키우기'], ['skew(-15deg)', '비스듬히 기울이기'], ['none', '바꾸지 않음']] },
    see: ['transform', 'transform-origin', 'fn-translate', 'fn-rotate', 'fn-scale', 'fn-skew', 'fn-matrix', 'fn-perspective'],
    kw: '변형 이동 회전 확대 축소 기울이기 트랜스폼 translate rotate scale skew matrix',
    mdn: 'Web/CSS/transform-function',
  },
  {
    id: 'fn-filter', name: 'filter 함수', ko: '흐림과 밝기 같은 효과', cat: 'fn', lv: 2, kind: 'fn',
    easy: 'filter 속성에 적어 그림이나 요소를 흐리게, 밝게, 흑백으로 바꾸는 함수들이에요. blur(), brightness(), grayscale() 같은 것이 있어요.',
    pro: 'blur(), brightness(), contrast(), grayscale(), sepia(), saturate(), hue-rotate(), invert(), opacity(), drop-shadow() 가 있어요. 띄어 적으면 왼쪽부터 차례로 적용돼요. drop-shadow() 는 box-shadow 와 달리 투명한 곳을 빼고 그림 모양을 따라 그림자를 그려요. backdrop-filter 에도 같은 함수를 써요. none 이 아닌 filter 는 쌓임 맥락을 새로 만들어요.',
    tips: ['blur() 는 가장자리가 밖으로 번지니 부모에 overflow: hidden 을 주어 잘라요.', 'filter 를 준 요소 안의 position: fixed 자식은 화면이 아니라 그 요소를 기준으로 놓여요.', '투명한 곳이 있는 그림의 모양대로 그림자를 주려면 box-shadow 대신 drop-shadow() 를 써요.'],
    demo: { on: 'img', prop: 'filter', vals: [['blur(4px)', '4픽셀만큼 흐리게'], ['grayscale(1)', '흑백으로'], ['brightness(1.4)', '1.4배 밝게'], ['sepia(0.8) contrast(1.2)', '빛바랜 사진처럼. 차례로 적용'], ['hue-rotate(180deg)', '색상환을 반 바퀴 돌린 색'], ['none', '효과 없음']] },
    see: ['filter', 'backdrop-filter', 'fn-blur', 'fn-drop-shadow', 'fn-opacity', 'box-shadow', 'opacity', 'idea-stacking-context'],
    kw: '필터 흐림 블러 흑백 밝기 대비 세피아 그림자 효과 보정',
    mdn: 'Web/CSS/filter-function',
  },
  {
    id: 'fn-cubic-bezier', name: 'cubic-bezier()', ko: '속도 곡선 직접 그리기', cat: 'fn', lv: 3, kind: 'fn',
    easy: '움직임이 처음에 빠를지, 끝에서 느려질지 같은 속도의 흐름을 숫자 넷으로 직접 정해요. transition 과 animation 의 속도에 써요.',
    pro: 'cubic-bezier(x1, y1, x2, y2) 는 (0, 0) 에서 (1, 1) 로 가는 3차 베지에 곡선의 두 조절점이에요. 가로축은 흐른 시간, 세로축은 진행 정도예요. x 는 0~1 안이어야 하지만 y 는 범위를 넘어도 돼서, 넘으면 목표를 지나쳤다 돌아오는 튕김이 생겨요. ease 는 cubic-bezier(0.25, 0.1, 0.25, 1) 과 같아요. ease-in-out 은 cubic-bezier(0.42, 0, 0.58, 1) 과 같아요.',
    tips: ['x 값에 0~1 밖의 수를 적으면 틀린 값이 되어 무시돼요.', '튕기는 느낌은 cubic-bezier(0.3, 1.6, 0.6, 1) 처럼 y 를 1 보다 크게 줘요.', '브라우저 개발자 도구에서 곡선을 끌어 보며 값을 고를 수 있어요.'],
    demo: { html: TRACK, css: TRACK_CSS, hover: true, prop: 'transition-timing-function', vals: [['cubic-bezier(0.3, 1.6, 0.6, 1)', '끝을 지나쳤다 돌아오는 튕김'], ['cubic-bezier(0.9, 0, 0.1, 1)', '천천히 떠나 빠르게 가다 천천히 멈춤'], ['cubic-bezier(0.25, 0.1, 0.25, 1)', 'ease 와 같아요'], ['cubic-bezier(0, 0, 1, 1)', 'linear 와 같아요. 늘 같은 빠르기']] },
    see: ['transition-timing-function', 'animation-timing-function', 'fn-steps', 'transition', 'unit-s', 'fn-linear-easing', 'make-hourglass'],
    kw: '베지에 곡선 이징 easing 속도 곡선 가속 감속 튕김 바운스',
    mdn: 'Web/CSS/easing-function/cubic-bezier',
  },
  {
    id: 'fn-steps', name: 'steps()', ko: '뚝뚝 끊어 움직이기', cat: 'fn', lv: 3, kind: 'fn',
    easy: '움직임을 부드럽게 잇지 않고 정한 수만큼 계단처럼 끊어서 바꿔요. 시계 초침이나 그림을 한 장씩 넘기는 효과에 써요.',
    pro: 'steps(n, 자리) 는 진행을 n 개의 계단으로 나눠요. 기본인 jump-end 는 end 와 같고, 각 계단의 끝에서 올라요. jump-start 는 start 와 같고, 시작하자마자 한 계단 올라요. jump-none 은 처음 값과 끝 값에서도 한 계단만큼 머물러요. jump-both 는 처음과 끝에서 모두 올라서 높이가 n+1 등분돼요. step-start 는 steps(1, start), step-end 는 steps(1, end) 와 같아요.',
    tips: ['jump-none 은 steps(1, jump-none) 처럼 한 칸으로는 쓸 수 없어요.', '그림 여러 장을 이어 붙인 띠를 한 장씩 넘길 때는 그림 장수만큼 steps() 를 줘요.', 'transition 에 쓰면 마우스를 뗄 때도 계단처럼 돌아가요.'],
    demo: { html: TRACK, css: TRACK_CSS, hover: true, prop: 'transition-timing-function', vals: [['steps(4)', '네 칸으로 뚝뚝'], ['steps(4, jump-start)', '올리자마자 한 칸 가기'], ['steps(8)', '여덟 칸으로'], ['steps(4, jump-none)', '처음과 끝에서도 한 칸씩 머물러요'], ['linear', '견주기: 끊지 않고 고르게']] },
    see: ['fn-cubic-bezier', 'transition-timing-function', 'animation-timing-function', 'at-keyframes', 'animation', 'make-typewriter', 'make-countdown-ring'],
    kw: '스텝 계단 끊어서 프레임 스프라이트 타자기 초침 뚝뚝',
    mdn: 'Web/CSS/easing-function/steps',
  },
  {
    id: 'fn-env', name: 'env()', ko: '기기 환경 값 꺼내기', cat: 'fn', lv: 3, kind: 'fn',
    easy: '휴대폰 화면 위의 카메라 자리나 둥근 모서리처럼 가려지는 곳의 크기를 꺼내 써요. 내용이 그 아래로 숨지 않게 여백을 줄 때 써요.',
    pro: 'env(safe-area-inset-bottom) 처럼 브라우저가 정해 둔 환경 변수를 꺼내요. safe-area-inset-top, right, bottom, left 가 대표적이에요. var() 처럼 둘째 값에 대체값을 적을 수 있어요. 가려지는 곳이 없는 기기에서는 0 이에요. 휴대폰에서 0 이 아닌 값을 받으려면 viewport meta 태그에 viewport-fit=cover 를 적어요. 그래야 페이지가 화면 끝까지 넓어져요.',
    tips: ['max(12px, env(safe-area-inset-bottom)) 처럼 max() 와 같이 쓰면 가려지지 않는 기기에서도 여백이 남아요.', 'viewport-fit=cover 가 없으면 대개 값이 0 이라 여백이 생기지 않아요.', 'env() 에는 브라우저가 정한 이름만 쓸 수 있고, 내가 만든 변수는 var() 로 꺼내요.'],
    code: `.bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 12px 16px;
  /* 화면 아래 가려지는 곳만큼 더 띄워요 */
  padding-bottom: max(12px, env(safe-area-inset-bottom));
  background: #3451c6;
  color: #fff;
}`,
    html: `<p>오늘의 날씨: 제주는 맑고 18도예요.</p>
<div class="bar">아래 메뉴</div>`,
    see: ['fn-var', 'fn-min', 'position', 'html:meta', 'padding', 'idea-safe-area'],
    kw: '노치 안전 영역 세이프 에어리어 safe area 홈 막대 가림 환경 변수 휴대폰',
    mdn: 'Web/CSS/env',
  },
  // ─── 키워드 값 ───
  {
    id: 'val-global', name: 'inherit · initial · unset · revert', ko: '모든 속성 공통 키워드', cat: 'fn', lv: 3, kind: 'fn',
    easy: '어느 속성에나 쓸 수 있는 특별한 값이에요. 부모 값을 물려받거나(inherit), 초깃값으로 돌리거나(initial), 브라우저 기본 모양으로 돌려요(revert).',
    pro: 'inherit 은 부모의 계산값을 물려받고, initial 은 그 속성의 초깃값이에요. unset 은 물려받는 속성이면 inherit, 아니면 initial 처럼 돼요. revert 는 작성자가 쓴 스타일을 걷어 내고 브라우저 기본 스타일로 돌아가요. 그래서 div 의 display: revert 는 block 이에요. 캐스케이드 레이어 하나만 걷어 내는 revert-layer 도 있어요. all: unset 처럼 all 과 같이 쓰면 거의 모든 속성을 한 번에 돌려요.',
    tips: ['div 에 display: initial 을 주면 block 이 아니라 inline 이 되니, 기본 모양으로 돌리려면 revert 를 써요.', 'all: unset 은 초점 테두리까지 지우니 :focus-visible 꾸밈을 다시 줘요.', 'inherit 을 쓰면 border 처럼 물려받지 않는 속성도 부모 값을 가져와요.'],
    demo: {
      html: '<div class="wrap"><button class="box">우산 챙기기</button></div>',
      css: '.wrap { padding: 14px 18px; border: 2px dashed #9aa5e8; background: #f4f5ff; color: #b3400a; }\n.box { padding: 8px 16px; border: 0; border-radius: 8px; background: #3451c6; color: #fff; font: inherit; font-weight: 700; }',
      prop: 'all',
      vals: [['revert', '내가 쓴 꾸밈을 걷어 내고 브라우저 기본 단추로'], ['unset', '글자색과 글꼴은 물려받고 나머지는 초깃값'], ['initial', '모든 속성을 초깃값으로. 글꼴과 색도요'], ['inherit', '모든 속성을 부모에게서. 점선 테두리까지 따라 해요']],
    },
    see: ['val-inherit', 'val-initial', 'val-unset', 'val-revert', 'val-revert-layer', 'all', 'idea-inheritance', 'idea-cascade'],
    kw: '상속 초기화 기본값 되돌리기 리셋 인헤릿 이니셜 언셋 리버트 revert-layer',
    mdn: 'Web/CSS/inherit',
  },
  {
    id: 'val-auto', name: 'auto', ko: '브라우저가 알아서 정하기', cat: 'fn', lv: 2, kind: 'fn',
    easy: '값을 정하지 않고 브라우저가 상황에 맞게 셈하도록 맡기는 값이에요. 속성마다 auto 가 하는 일이 달라요.',
    pro: '블록의 width: auto 는 바깥 여백까지 더해 담는 블록을 채우고, height: auto 는 내용만큼이에요. margin 의 auto 는 남는 공간을 가져가서, 너비가 정해진 블록에 margin: 0 auto 를 주면 가로 가운데에 놓여요. 플렉스 아이템에 margin-left: auto 를 주면 남는 공간을 모두 왼쪽에 넣어 오른쪽 끝으로 밀어요. z-index: auto 는 새 쌓임 맥락을 만들지 않아요.',
    tips: ['보통 흐름에서 위아래 margin: auto 는 0 이 되지만, 플렉스나 그리드 안에서는 세로 가운데에 놓여요.', 'width: 100% 는 여백과 테두리만큼 넘칠 수 있지만, auto 는 그것을 빼고 알맞게 채워요.', 'height 의 % 가 듣지 않으면 부모의 height 가 auto 인지 봐요.'],
    demo: {
      html: '<div class="wrap"><div class="box">제주</div></div>',
      css: '.wrap { width: 240px; padding: 8px 0; outline: 1px dashed #9aa5e8; background: #f4f5ff; }\n.box { width: 90px; padding: 8px 0; background: #dbe1ff; color: #16205e; font-weight: 600; }',
      prop: 'margin',
      vals: [['0 auto', '양옆을 똑같이 나눠 가로 가운데'], ['0 0 0 auto', '왼쪽 여백이 남는 자리를 다 가져가요'], ['auto', '위아래 auto 는 0 이라 가로만 가운데'], ['0', '견주기: 여백 없이 왼쪽에']],
    },
    see: ['margin', 'width', 'height', 'justify-content', 'z-index', 'val-min-content'],
    kw: '오토 자동 마진 오토 알아서 기본값 마진오토',
  },
  {
    id: 'val-min-content', name: 'min-content · max-content', ko: '내용으로 정하는 크기', cat: 'fn', lv: 3, kind: 'fn',
    easy: '내용을 보고 크기를 정하는 값이에요. min-content 는 줄을 최대한 바꿔 가장 좁게, max-content 는 줄을 바꾸지 않고 한 줄로 넓게 잡아요.',
    pro: 'min-content 는 넘치지 않는 가장 작은 크기라서 가장 긴 낱말이나 그림의 너비가 돼요. max-content 는 줄을 전혀 바꾸지 않을 때의 너비예요. fit-content 는 담는 블록의 남는 자리만큼이되 둘 사이에서 멈춰요. width, height, flex-basis, 그리드 트랙 크기 같은 곳에 써요. 한글은 글자 사이에서도 줄이 바뀌어서 min-content 가 한 글자 너비까지 좁아질 수 있어요.',
    tips: ['단추나 표 칸의 짧은 글이 줄바꿈되지 않게 하려면 white-space: nowrap 을 줘요. 크롬과 파이어폭스는 표 칸의 width: max-content 를 따르지 않아요.', '한글이 한 글자씩 끊겨 세로로 서면 word-break: keep-all 을 같이 줘요.', 'max-content 는 넘쳐도 줄이지 않으니 좁은 화면에서는 max-width: 100% 를 같이 줘요.'],
    demo: {
      html: '<div class="wrap"><p class="box">맑음</p><p class="box">내일은 비가 와요. 우산과 물병을 챙겨요.</p></div>',
      css: '.wrap { width: 180px; padding: 2px 0; outline: 1px dashed #9aa5e8; background: #f4f5ff; text-align: left; }\n.box { margin: 4px 0; padding: 4px 8px; background: #dbe1ff; color: #16205e; }',
      base: 'word-break: keep-all',
      prop: 'width',
      vals: [['min-content', '가장 긴 낱말 너비로 가장 좁게'], ['max-content', '한 줄로. 긴 글은 울타리를 넘어가요'], ['fit-content', '짧은 글은 내용만큼, 긴 글은 울타리만큼'], ['auto', '견주기: 둘 다 울타리를 가득']],
    },
    see: ['width', 'fn-fit-content', 'val-auto', 'word-break', 'fn-minmax', 'min-width', 'vs-intrinsic'],
    kw: '내용 크기 최소 내용 최대 내용 핏콘텐트 줄바꿈 내용만큼',
    mdn: 'Web/CSS/min-content',
  },
] satisfies CssEntry[]

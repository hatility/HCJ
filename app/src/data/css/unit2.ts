// 단위 (둘째 묶음): 글자 높이, 글 방향 기준 화면 비율, 해상도
import type { CssEntry } from '../../types'

// 눈금 막대: 20픽셀마다 금이 있어서 길이를 눈으로 셀 수 있어요 (unit.ts 와 같은 생김새)
const RULER = '<div class="box"></div>'
const RULER_CSS = '.box { height: 36px; background-color: #dbe1ff; background-image: repeating-linear-gradient(90deg, transparent 0 19px, #9aa5e8 19px 20px); }'

export default [
  {
    id: 'unit-vi', name: 'vi · vb', ko: '글 방향 기준 화면 비율', cat: 'unit', lv: 3, kind: 'unit',
    easy: '글이 흐르는 방향을 기준으로 한 화면 비율 단위예요. 가로쓰기 문서에서 1vi 는 화면 너비의 1%, 1vb 는 화면 높이의 1% 예요.',
    pro: '1vi 는 뷰포트의 인라인 축, 1vb 는 블록 축 길이의 1% 예요. 축은 그 단위를 쓴 요소의 writing-mode 로 정해요. 그래서 가로쓰기 요소에서는 vi 가 vw, vb 가 vh 와 같고, 세로쓰기 요소에서는 둘이 서로 바뀌어요. svi, lvi, dvi 와 svb, lvb, dvb 처럼 휴대폰 주소창을 따지는 꼴도 있어요.',
    tips: ['inline-size, margin-inline 같은 논리 속성과 짝을 맞춰 쓰면 세로쓰기로 바꿔도 같은 뜻을 지켜요.', '가로쓰기 문서라도 writing-mode 를 세로로 바꾼 요소 안에서는 vi 가 화면 높이, vb 가 화면 너비를 따라요.', '화면 대신 부모 상자의 글 방향 길이를 따르려면 cqi 를 써요.'],
    demo: { html: RULER, css: RULER_CSS, prop: 'inline-size', vals: [['20vi', '글이 흐르는 쪽 화면 길이의 20%'], ['20vw', '견주기: 가로쓰기 문서라 20vi 와 같아요'], ['20vb', '줄이 쌓이는 쪽(가로쓰기에서는 높이)의 20%'], ['20vh', '견주기: 가로쓰기 문서라 20vb 와 같아요']] },
    since: 2022,
    see: ['unit-vw', 'unit-dvh', 'idea-logical', 'writing-mode', 'inline-size', 'unit-cq'],
    kw: '뷰포트 인라인 블록 논리 단위 세로쓰기 글 방향 화면 너비 화면 높이 svi dvi',
    mdn: 'Web/CSS/length#vi',
  },
  {
    id: 'unit-ex', name: 'ex · cap', ko: 'x 높이와 대문자 높이', cat: 'unit', lv: 3, kind: 'unit',
    easy: '글자 높이에 맞춘 단위예요. 1ex 는 소문자 x 의 높이, 1cap 은 대문자의 높이예요. 글자 옆 작은 그림의 크기를 글자에 맞출 때 써요.',
    pro: '1ex 는 그 요소 글꼴의 x 높이, 곧 소문자 x 의 높이예요. 글꼴에서 x 높이를 알 수 없으면 0.5em 으로 셈해요. 1cap 은 대문자의 높이이고, 알 수 없으면 글꼴의 위쪽 높이(ascent)로 셈해요. 둘 다 글꼴이 정하는 값이라 글자 크기가 같아도 글꼴을 바꾸면 길이가 달라져요. 루트 요소의 글꼴이 기준인 rex 와 rcap 도 있어요.',
    tips: ['글자 옆 아이콘의 높이를 1cap 으로 주면 대문자 높이에 딱 맞아요.', '1ex 는 영문 소문자의 높이라서 한글 글자의 높이와는 맞지 않아요.', 'font-size-adjust 는 대신 쓰는 글꼴의 x 높이가 달라도 글자가 비슷한 크기로 보이게 맞춰 줘요.'],
    demo: {
      html: '<p class="line">Sun <i class="box"></i> Rain</p>',
      css: ".line { margin: 0; font: 40px/1.3 Georgia, 'Times New Roman', serif; color: #16205e; white-space: nowrap; }\n.box { display: inline-block; aspect-ratio: 1; background: #ffd65a; outline: 1px solid #b3400a; }",
      target: '.box',
      prop: 'height',
      vals: [['1ex', '소문자 x 높이. u 와 n 의 꼭대기에 맞아요'], ['1cap', '대문자 높이. S 와 R 의 꼭대기에 맞아요'], ['1em', '견주기: 글자 크기 전체'], ['2ex', 'x 높이의 두 배']],
    },
    see: ['unit-em', 'unit-ch', 'unit-lh', 'font-size-adjust', 'vertical-align', 'unit-rem'],
    kw: 'x 높이 x-height 엑스 하이트 대문자높이 cap height 소문자높이 rex rcap 아이콘 높이',
    mdn: 'Web/CSS/length#ex',
  },
  {
    id: 'unit-x', name: 'x · dppx · dpi', ko: '화면 해상도 단위', cat: 'unit', lv: 3, kind: 'unit', since: 2022,
    easy: '화면이 얼마나 촘촘한지 적는 단위예요. 2x 화면은 CSS 의 1픽셀을 화면의 점 두 개 너비로 그려서 더 또렷해요.',
    pro: '해상도는 CSS 의 1px 자리에 화면의 점(물리 화소)이 몇 개 들어가는지예요. dppx 는 1px, dpi 는 1인치, dpcm 은 1센티미터에 든 점의 수이고, x 는 dppx 의 다른 이름이에요. CSS 에서 1in 은 96px 이라 1dppx 는 96dpi 와 같아요. @media 의 resolution 조건과 image-set() 에 쓰고, JS 의 devicePixelRatio 가 같은 값을 알려 줘요.',
    tips: ['휴대폰 화면은 2x 나 3x 가 흔해서, 그림을 두세 배 크기로 준비하면 또렷하게 보여요.', 'dpi 의 1인치는 자로 잰 길이가 아니라 CSS 의 96px 이에요.', '예전에는 -webkit-min-device-pixel-ratio: 2 를 함께 적었어요. 지금은 min-resolution: 2x 로 적어요.'],
    code: `.dpr::after {
  content: '1배 화면이에요.';
}
@media (min-resolution: 2x) {
  .dpr::after { content: '2배 넘는 화면이에요.'; }
}
/* 1x 는 96dpi 와 같아서 288dpi 는 3x 예요 */
@media (min-resolution: 288dpi) {
  .dpr::after { content: '3배 넘는 화면이에요.'; }
}

.sky {
  width: 160px;
  height: 100px;
  background: image-set('mountain.svg' 1x, 'night.svg' 2x) center / cover;
}`,
    html: `<p class="dpr">이 화면은 </p>
<div class="sky"></div>
<p>1x 화면이면 산을, 2x 넘는 화면이면 밤 그림을 골라요.</p>
<p>실제로는 같은 그림을 두 배 크기로 만들어 2x 에 적어요.</p>`,
    see: ['mq-resolution', 'fn-image-set', 'unit-px', 'html:attr-srcset', 'js:window'],
    kw: '해상도 레티나 고해상도 HiDPI 픽셀 밀도 devicePixelRatio 2배 3배 dpcm 촘촘한 화면',
    mdn: 'Web/CSS/resolution',
  },
] satisfies CssEntry[]

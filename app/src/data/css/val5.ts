// 값 하나씩 · 글꼴 · 숫자 꼴 · 정렬 · 꾸밈 선 · 세로쓰기 · 목록 번호 · 표. name 은 '속성: 값' 이고, 무대의 첫 값이 그 값이에요
import type { CssEntry } from '../../types'
import { PIC } from '../stage'

export default [
  // ── 굵기와 기울기
  {
    id: 'font-bold', name: 'font-weight: bold', ko: '굵은 글자', cat: 'font', lv: 2, kind: 'val',
    easy: '글자를 굵게 보여 줘요. 문장 속의 시각, 장소, 금액처럼 훑어보는 눈이 먼저 닿아야 할 낱말에 써요.',
    pro: '숫자로는 700 이에요. 글꼴에 700 이 없으면 더 굵은 800, 900 부터 찾고, 그것도 없으면 600 쪽으로 내려가요. 굵은 꼴이 하나도 없으면 브라우저가 획을 덧칠해 흉내 내요. 획이 많은 한글은 이때 속이 메워져 보여요. h1 에서 h6 까지와 th, strong, b 는 브라우저가 처음부터 굵게 그려요.',
    tips: ['고른 메뉴만 굵게 하면 영어와 숫자가 넓어져서 옆 메뉴가 밀려요. 색이나 밑줄로 표시하는 편이 나아요.', '한 문단에 한두 군데만 써요. 다 굵으면 아무것도 눈에 띄지 않아요.', '제목이나 th 를 가늘게 하고 싶으면 font-weight: normal 을 줘요. 처음부터 굵은 것이라 직접 풀어야 해요.'],
    demo: {
      html: `<p class="note">
  내일 <span class="box">오후 3시</span>부터
  <span class="box">제주</span>에 비가 와요.
  <span class="box">우산</span>을 챙겨요.
</p>`,
      css: '.note { width: 216px; margin: 0; padding: 14px 16px; border-left: 6px solid #3451c6; background: #eef0ff; font-size: 20px; line-height: 1.7; text-align: left; word-break: keep-all; }',
      prop: 'font-weight',
      vals: [['bold', '굵은 낱말만 훑어도 뜻이 잡혀요'], ['900', '더 굵게. 글꼴에 있는 만큼만 굵어져요'], ['500', '조금만 굵게. 가까이 봐야 알아요'], ['normal', '무엇이 중요한지 안 보여요 (초깃값)']],
    },
    see: ['font-weight', 'font-light', 'why-font-weight', 'font-synthesis', 'html:strong', 'html:b'],
    kw: '볼드 굵게 두껍게 진하게 700 글씨 굵기 강조 볼드체 메뉴 밀림',
  },
  {
    id: 'font-light', name: 'font-weight: 300', ko: '가는 글자', cat: 'font', lv: 2, kind: 'val',
    easy: '글자를 보통보다 가늘게 보여 줘요. 날씨 앱의 기온처럼 아주 크게 쓴 숫자나 제목을 가볍고 시원하게 할 때 써요.',
    pro: '흔히 Light 라고 부르는 굵기예요. 글꼴에 300 이 없으면 더 가는 200, 100 부터 찾고, 그것도 없으면 400 쪽으로 올라가요. 그래서 400 과 700 만 있는 글꼴에서는 보통 글자와 똑같아요. 굵은 글자와 달리 브라우저가 가늘게 흉내 내 주지는 않아요.',
    tips: ['본문에 쓰면 획이 흐려서 읽기 힘들어요. 24px 보다 큰 글자에만 쓰고 색은 진하게 둬요.', 'lighter 는 조금 가늘게가 아니에요. 부모가 보통 굵기면 100 이 돼서 실처럼 가늘어져요.', '웹 글꼴이면 300 짜리 파일도 따로 불러와야 해요. 빠뜨리면 400 으로 보여요.'],
    demo: {
      html: `<div class="sky">
  <span>제주</span>
  <b class="box">18°</b>
  <span>맑음</span>
</div>`,
      css: `.sky { display: grid; justify-items: center; width: 168px; padding: 14px 0 16px; border-radius: 26px; background: linear-gradient(#1d3f8f, #3a6fc4); color: #fff; line-height: 1.2; }
.box { padding-left: 14px; font-size: 72px; line-height: 1.1; }`,
      prop: 'font-weight',
      vals: [['300', '큰 숫자가 가볍고 시원해요'], ['100', '실처럼 가늘어요. 이만큼 큰 글자에만 어울려요'], ['400', '보통 굵기예요 (초깃값)'], ['700', '묵직해서 가장 먼저 눈에 들어와요']],
    },
    see: ['font-weight', 'font-bold', 'why-font-weight', 'at-font-weight-range', 'font-variation-settings', 'idea-contrast'],
    kw: '라이트 얇게 얇은 글씨 가는 글꼴 날씨 앱 큰 숫자 가늘게안됨 lighter 두께',
  },
  {
    id: 'font-italic', name: 'font-style: italic', ko: '기울인 글자', cat: 'font', lv: 2, kind: 'val',
    easy: '글자를 오른쪽으로 비스듬히 기울여 보여 줘요. 책 제목, 혼잣말, 다른 나라 말처럼 본문과 결이 다른 글에 써요.',
    pro: '글꼴에 든 기울인 꼴을 먼저 찾아요. 영어 글꼴은 흘려 쓴 모양을 따로 그려 둔 것이 많아 a 와 f 의 생김새까지 달라져요. 그 꼴이 없으면 똑바른 글자를 14도쯤 눕혀 흉내 내요. 한글 글꼴은 거의 다 이쪽이에요. font-synthesis-style: none 을 주면 흉내를 내지 않고 바로 서 있어요.',
    tips: ['한글이 많은 글에서 em 이 기울어 보기 싫으면 em 에 font-style: normal 과 굵은 글씨를 줘요.', '기울인 낱말의 끝이 바로 선 다음 글자에 닿으면 margin-right: 0.1em 쯤 띄워요.', '웹 글꼴은 기울인 꼴이 파일로 따로 있어요. 안 불러오면 영어도 눕힌 흉내로 나와요.'],
    demo: {
      html: `<p><span class="box" lang="en">a fair day</span> 따로 그린 꼴</p>
<p><span class="box">맑은 하루</span> 눕힌 꼴</p>`,
      css: `p { display: flex; align-items: baseline; justify-content: space-between; width: 240px; margin: 0; color: #555; font-size: 12px; }
.box { color: #16205e; font-family: Georgia, serif; font-size: 37px; line-height: 1.6; }`,
      prop: 'font-style',
      vals: [['italic', '영어는 a 와 f 의 모양까지 바뀌고, 한글은 눕기만 해요'], ['normal', '둘 다 똑바로 서요 (초깃값)']],
    },
    see: ['font-style', 'font-oblique', 'vs-italic-oblique', 'font-synthesis', 'text-emphasis', 'html:em'],
    kw: '이탤릭 이탈릭체 기울임꼴 비스듬히 책 제목 글씨 한글 기울임 어색함 삐뚤게',
  },
  {
    id: 'font-oblique', name: 'font-style: oblique 14deg', ko: '눕힌 글자와 각도', cat: 'font', lv: 3, kind: 'val',
    easy: '똑바로 그린 글자를 그대로 눕혀서 보여 줘요. 뒤에 각도를 적을 수 있고, 안 적으면 14도예요. 기울기를 조절하는 가변 글꼴에 써요.',
    pro: 'italic 과 다른 점은 둘이에요. 눕힌 꼴부터 찾고, 각도를 적을 수 있어요. 기울기 축(slnt)이 든 가변 글꼴이면 그 글꼴이 정한 범위 안에서 적은 만큼 누워요. 그 축이 없는 글꼴이면 크롬과 사파리는 얼마를 적어도 14도로 눕혀요. 파이어폭스는 흉내 낼 때도 적은 각도를 따라요.',
    tips: ['가변 글꼴의 @font-face 에 font-style: normal 을 적으면 각도가 안 들어요. 비워 두거나 oblique 0deg 10deg 처럼 범위를 적어요.', 'font-variation-settings 의 slnt 는 부호가 거꾸로예요. 오른쪽으로 눕히려면 -10 처럼 음수를 적어요.', '글자의 밑선은 그대로 평평해요. 상자째 기울이려면 transform: skewX() 를 써요.'],
    demo: {
      html: `<div class="guide">
  <svg viewBox="0 0 60 124" width="60" height="124">
    <path d="M12 118V24M12 118L35 24M12 56A62 62 0 0 1 27 58"/>
    <text x="10" y="16">14°</text>
  </svg>
  <span class="box">제주</span>
</div>`,
      css: `.guide { display: flex; align-items: center; background: repeating-linear-gradient(104deg, #f3c3ae 0 1px, #0000 1px 26px); }
.guide path { fill: none; stroke: #b3400a; stroke-width: 2; }
.guide text { fill: #b3400a; font-size: 13px; font-weight: 700; }
.box { padding-right: 12px; color: #16205e; font-size: 84px; font-weight: 700; line-height: 1.4; }`,
      prop: 'font-style',
      vals: [['oblique 14deg', '세로획이 14도 선과 나란해요'], ['oblique 30deg', '파이어폭스만 더 누워요. 크롬과 사파리는 14도 그대로예요'], ['normal', '세로획이 바로 서요 (초깃값)']],
    },
    see: ['font-style', 'font-italic', 'vs-italic-oblique', 'font-variation-settings', 'fn-skew', 'unit-deg'],
    kw: '오블리크 기울기 각도 눕히기 비스듬히 가변 글꼴 slnt 슬랜트 각도안먹힘',
  },
  // ── 글꼴 갈래와 크기
  {
    id: 'font-ui-rounded', name: 'font-family: ui-rounded', ko: '끝이 둥근 화면 글꼴', cat: 'font', lv: 3, kind: 'val',
    easy: '획 끝이 동글동글한 애플 기기의 글꼴로 보여 줘요. 걸음 수나 기온처럼 숫자를 다정하게 보여 주는 화면에 어울려요. 사파리에서만 돼요.',
    pro: '사파리 13.1 부터 아이폰과 맥에 깔린 SF Pro Rounded 로 이어져요. 영어와 숫자만 둥글고 한글은 보통 시스템 글꼴 그대로예요. 크롬과 파이어폭스는 이 이름을 몰라 다음에 적은 글꼴로 넘어가요. 그래서 예시는 맥과 오피스에 함께 깔리는 Arial Rounded MT Bold 를 뒤에 적었어요.',
    tips: ['이것 하나만 적으면 모르는 브라우저가 기본 글꼴로 그려요. 뒤에 다른 글꼴을 꼭 이어 적어요.', '한글까지 둥글게 하려면 둥근 한글 글꼴 파일을 @font-face 로 불러와요.', 'ui-serif, ui-sans-serif, ui-monospace 도 같은 식구예요. 모두 애플 기기의 화면 글꼴을 불러요.'],
    html: `<p class="round">18° <span>둥근 글꼴</span></p>
<p class="plain">18° <span>보통 글꼴</span></p>`,
    code: `body {
  display: flex;
  gap: 12px;
}
p {
  width: 112px;
  margin: 0;
  padding: 14px 0;
  border-radius: 28px;
  background: #1f7a63;
  color: white;
  font-size: 50px;
  font-weight: 700;
  line-height: 1.3;
  text-align: center;
}
.round { font-family: ui-rounded, 'Arial Rounded MT Bold', sans-serif; }
.plain { font-family: system-ui, sans-serif; }
span {
  display: block;
  font-size: 14px;
}`,
    see: ['font-family', 'font-system-ui', 'font-sans-serif', 'at-font-face', 'idea-font-fallback'],
    kw: '둥근 글꼴 라운드 폰트 동글동글 애플 워치 숫자 귀여운 글씨 SF 라운디드 크롬안됨',
  },
  {
    id: 'font-fantasy', name: 'font-family: fantasy', ko: '멋부린 장식 글꼴', cat: 'font', lv: 3, kind: 'val',
    easy: '포스터 제목처럼 한껏 멋을 낸 장식 글꼴로 보여 줘요. 어떤 글꼴이 나올지는 기기가 정해서, 장난스러운 영어 제목이 아니면 거의 안 써요.',
    pro: '어떤 생김새여야 한다는 약속이 없는 이름이에요. 맥의 크롬은 나뭇결 같은 Papyrus, 윈도의 크롬은 두툼한 Impact 로 이어져서 느낌이 정반대예요. 표준은 늘 이어지는 이름이라고 하지만, 언어에 따라 이어 줄 장식 글꼴이 없는 브라우저도 있어요. 그때는 보통 글꼴로 나와요.',
    tips: ['맥의 사파리와 파이어폭스는 lang="ko" 인 글이면 영어도 보통 글꼴로 그려요. 영어 줄에 lang="en" 을 적어요.', '한글에는 이어질 장식 글꼴이 없어요. 한글 제목은 웹 글꼴을 불러와서 꾸며요.', '기기마다 글자 너비가 크게 달라요. 한 줄에 딱 맞춘 제목은 다른 기기에서 두 줄이 돼요.'],
    demo: {
      html: `<div class="poster">
  <b class="box" lang="en">Jeju Night</b>
  <span class="box">제주의 밤</span>
</div>`,
      css: `.poster { width: 220px; padding: 18px 10px 16px; background: radial-gradient(circle at 93% 16%, #ffd65a 9px, #0000 10px), linear-gradient(#1b1f4d, #5a2f6b); color: #ffe9b0; }
.box { display: block; font-size: 25px; font-weight: 400; line-height: 1.5; }
b.box { font-size: 31px; line-height: 2; white-space: nowrap; }`,
      prop: 'font-family',
      vals: [['fantasy', '영어가 장식 글꼴로 바뀌어요. 한글은 보통 글꼴이에요'], ['cursive', '손으로 쓴 듯한 글꼴이에요'], ['sans-serif', '꾸밈없이 반듯해요']],
    },
    see: ['font-family', 'font-cursive', 'at-font-face', 'html:attr-lang', 'make-text-retro'],
    kw: '판타지 장식 글꼴 파피루스 임팩트 포스터 제목 특이한 글꼴 멋진 폰트 글씨체',
  },
  {
    id: 'font-size-keywords', name: 'font-size: x-large', ko: '이름으로 정하는 크기', cat: 'font', lv: 2, kind: 'val',
    easy: '글자 크기를 숫자 대신 이름으로 정해요. xx-small 부터 xxx-large 까지 여덟 단계예요. x-large 는 본문의 1.5배라 작은 제목에 알맞아요.',
    pro: '넷째인 medium 은 보는 사람이 브라우저에 정해 둔 글자 크기이고, 나머지는 거기에 견준 크기예요. 바꾸지 않았다면 medium 은 16px, large 는 18px, x-large 는 24px, xx-large 는 32px, xxx-large 는 48px 이에요. 부모의 크기는 보지 않아서 겹쳐 적어도 곱해지지 않아요.',
    tips: ['단계 사이가 고르지 않아요. large 는 티가 안 나고 x-large 부터 훌쩍 커져요. 사이트의 크기 단계는 rem 으로 정하는 편이 나아요.', 'xxx-large 는 늦게 들어왔어요. 사파리는 16.4(2023년)부터 알아들어요.', 'xx-small 과 x-small 은 10px 안팎이에요. 꼭 읽어야 할 글에는 쓰지 않아요.'],
    demo: {
      html: `<p class="steps">
  <i>가</i><i>가</i><i>가</i><i>가</i>
  <i>가</i><i>가</i><i>가</i><i>가</i>
</p>
<p class="box">제주 18도</p>`,
      css: `.steps { display: flex; align-items: baseline; gap: 7px; margin: 0 0 6px; border-bottom: 1px solid #c9cfdd; color: #7b8296; line-height: 1.2; }
.steps i { font-style: normal; }
.steps i:nth-child(1) { font-size: xx-small; }
.steps i:nth-child(2) { font-size: x-small; }
.steps i:nth-child(3) { font-size: small; }
.steps i:nth-child(4) { font-size: medium; }
.steps i:nth-child(5) { font-size: large; }
.steps i:nth-child(6) { font-size: x-large; }
.steps i:nth-child(7) { font-size: xx-large; }
.steps i:nth-child(8) { font-size: xxx-large; }
.box { margin: 0; color: #3451c6; font-weight: 700; line-height: 1.3; text-align: left; }`,
      prop: 'font-size',
      vals: [['x-large', '여섯째 단계. 보통 크기의 1.5배예요'], ['xxx-large', '맨 끝 단계. 보통 크기의 3배예요'], ['medium', '넷째 단계. 브라우저에 정해 둔 보통 크기 (초깃값)'], ['xx-small', '첫 단계. 읽기 힘들 만큼 작아요']],
    },
    see: ['font-size', 'font-size-smaller', 'unit-rem', 'idea-type-scale', 'why-em-nested'],
    kw: '글자 크기 이름 스몰 미디엄 라지 xxlarge 글씨 크게 단계 글자크기 키워드 제목 크기',
  },
  {
    id: 'font-size-smaller', name: 'font-size: smaller', ko: '부모보다 한 단계 작게', cat: 'font', lv: 2, kind: 'val',
    easy: '둘러싼 글자보다 한 단계 작게 보여 줘요. 값 뒤의 단위, 제목 옆의 날짜처럼 곁다리 글에 써요. 반대로 키우는 값은 larger 예요.',
    pro: '부모의 크기를 1.2 로 나눈 값이에요. 30px 안에서는 25px 이 되고, 그 안에 또 적으면 20.8px 이 돼요. larger 는 1.2 를 곱해요. small, sub, sup 태그가 처음부터 이 값으로 그려져요. 이름이 비슷한 small 은 부모를 보지 않고 늘 13px 쯤이에요.',
    tips: ['겹칠수록 작아져요. 답글의 답글처럼 몇 겹이 될지 모르는 자리에는 rem 으로 적어요.', '얼마나 줄일지 정하고 싶으면 0.7em 처럼 숫자로 적어요. 이 값은 0.83em 과 거의 같아요.'],
    demo: {
      html: `<p class="hill">야호!
  <span class="box">야호!
    <span class="box">야호!
      <span class="box">야호!</span>
    </span>
  </span>
</p>`,
      css: `.hill { width: 216px; height: 146px; margin: 0; padding: 8px 12px; background: #bfd7ff url("${PIC}") 0 100% / 240px 150px no-repeat; color: #16205e; font-size: 23px; font-weight: 700; line-height: 1.2; text-align: left; word-break: keep-all; }`,
      prop: 'font-size',
      vals: [['smaller', '메아리처럼 겹칠 때마다 작아져요'], ['larger', '겹칠 때마다 커져요'], ['1em', '부모와 같은 크기라 그대로예요']],
    },
    see: ['font-size', 'font-size-keywords', 'unit-em', 'html:small', 'html:sub', 'vertical-super'],
    kw: '스몰러 라저 larger 한 단계 작게 단위 작게 글자 줄이기 상대 크기 작은 글씨',
  },
  // ── 숫자 꼴과 작은 대문자. 글꼴에 그 꼴이 들어 있어야 바뀌어서, 무대마다 그 꼴이 든 글꼴을 앞에 적었어요
  {
    id: 'nums-tabular', name: 'font-variant-numeric: tabular-nums', ko: '숫자 너비 똑같이', cat: 'font', lv: 2, kind: 'val',
    easy: '숫자마다 너비를 똑같이 맞춰요. 위아래로 놓인 금액의 자릿수가 줄을 서고, 초가 흘러가는 시계도 좌우로 떨리지 않아요.',
    pro: '맥의 시스템 글꼴처럼 1 을 8 보다 좁게 그리는 글꼴이 있어요. 이 값을 주면 글꼴에 함께 든, 너비가 같은 숫자(tnum)로 바꿔 그려요. 숫자만 바뀌고 영어와 한글은 그대로라서 글꼴을 통째로 monospace 로 바꾸는 것보다 티가 덜 나요. 반대로 숫자마다 제 너비를 주는 값은 proportional-nums 예요.',
    tips: ['1초마다 바뀌는 숫자가 떨리면 이 값부터 줘요. 카운트다운, 점수판, 진행률이 그래요.', '자릿수가 다른 값들은 text-align: right 까지 줘야 끝자리가 맞아요.', '글자 수를 줄여 만든 웹 글꼴에는 이 꼴이 빠져 있기도 해요. 안 먹으면 글꼴 파일부터 봐요.'],
    demo: {
      html: `<table>
  <caption>하루 걸음 수</caption>
  <tr><th>서울</th><td class="box">11171</td></tr>
  <tr><th>부산</th><td class="box">9408</td></tr>
  <tr><th>제주</th><td class="box">21110</td></tr>
</table>`,
      css: `table { border-spacing: 0; font-size: 32px; line-height: 1.25; }
caption { padding-bottom: 4px; font-size: 14px; }
th { padding-right: 18px; font-size: 16px; }
.box { padding: 0; background: repeating-linear-gradient(270deg, #c9d2ff 0 1ch, #eef0ff 0 2ch); text-align: right; }`,
      prop: 'font-variant-numeric',
      vals: [['tabular-nums', '숫자가 칸마다 하나씩 들어가요'], ['proportional-nums', '1 이 좁아서 칸이 어긋나요'], ['normal', '글꼴이 정한 대로예요 (초깃값)']],
    },
    see: ['font-variant-numeric', 'font-monospace', 'text-right', 'unit-ch', 'font-feature-settings', 'make-number-up', 'nums-slashed-zero'],
    kw: '숫자 떨림 흔들림 시계 타이머 금액 자릿수 맞추기 고정폭 숫자 tnum 표 숫자 정렬',
  },
  {
    id: 'nums-oldstyle', name: 'font-variant-numeric: oldstyle-nums', ko: '키가 다른 옛 숫자', cat: 'font', lv: 3, kind: 'val',
    easy: '숫자의 키를 들쭉날쭉하게 바꿔요. 3 과 7 은 밑으로 내려오고 6 과 8 은 위로 솟아요. 영어 글 속에 섞이면 옛 책 같은 느낌이 나요.',
    pro: '소문자에 g 와 h 가 있듯이 숫자에도 오르내림을 준 꼴(onum)이에요. 0, 1, 2 는 소문자 x 만 한 키에 머물고, 3, 4, 5, 7, 9 는 밑선 아래로 내려와요. 키가 모두 같은 꼴은 lining-nums 예요. Georgia 처럼 처음부터 이 모양인 글꼴도 있어요.',
    tips: ['표, 금액, 전화번호에는 쓰지 않아요. 키가 제각각이면 자릿수를 견주기 힘들어요.', '한글 옆에서는 0, 1, 2 가 푹 꺼져 보여요. 영어로만 된 연도나 간판에 어울려요.', '맥의 시스템 글꼴에는 이 꼴이 없어요. Iowan Old Style 이나 Avenir Next 같은 글꼴에서 볼 수 있어요.'],
    demo: {
      html: `<p class="sign">바닷가 책방
  <b class="box" lang="en">since 1973</b>
</p>`,
      css: `.sign { width: 212px; margin: 0; padding: 14px 10px 20px; border: 3px double #e8d3a4; background: #4a3222; color: #f6e6c2; font-size: 16px; }
.box { display: block; font-family: 'Iowan Old Style', Cambria, 'Avenir Next', Georgia, serif; font-size: 42px; font-weight: 400; line-height: 1.35; text-decoration: underline 1px #ffb38a; text-decoration-skip-ink: none; text-underline-offset: 0; }`,
      prop: 'font-variant-numeric',
      vals: [['oldstyle-nums', '9, 7, 3 이 밑선 아래로 내려와요'], ['lining-nums', '숫자의 키가 모두 같아요'], ['normal', '글꼴이 정한 대로예요 (초깃값)']],
    },
    see: ['font-variant-numeric', 'nums-tabular', 'caps-small', 'font-serif', 'font-feature-settings'],
    kw: '올드스타일 숫자 옛날 숫자 책 숫자 높이 다른 숫자 onum 연도 간판 클래식 세리프',
  },
  {
    id: 'nums-fractions', name: 'font-variant-numeric: diagonal-fractions', ko: '1/2 를 분수 꼴로', cat: 'font', lv: 3, kind: 'val',
    easy: '1/2 처럼 빗금으로 적은 수를 진짜 분수 모양으로 바꿔요. 조리법의 3/4컵처럼 작은 분수를 보기 좋게 적을 때 써요.',
    pro: '글꼴의 분수 기능(frac)을 켜요. 빗금 앞의 수는 위로, 뒤의 수는 아래로 작게 모여요. 미리 만들어 둔 ½ 글자와 달리 11/16 같은 아무 분수나 되고, 복사하면 적은 그대로 11/16 이 나와요. 위아래로 쌓는 stacked-fractions 도 있지만 그 꼴이 든 글꼴은 드물어요.',
    tips: ['분수만 span 으로 감싸서 줘요. 1 1/2 를 통째로 감싸면 앞의 1 까지 작아져요.', '12/24 같은 날짜까지 분수로 바뀌어요. 문단 전체에 걸지 않아요.', '크게 보여 줄 수식이면 math 태그의 mfrac 으로 적어요. 낭독기도 분수로 읽어요.'],
    demo: {
      html: `<ul>
  <li>쌀 <b class="box">3/4</b> 컵</li>
  <li>물 1 <b class="box">1/2</b> 컵</li>
</ul>`,
      css: `ul { width: 178px; margin: 0; padding: 12px 22px; border-top: 8px solid #d97800; background: #fff3dc; list-style: none; font-size: 28px; line-height: 1.75; text-align: left; }
.box { color: #b3400a; font-family: 'Hiragino Sans', Calibri, system-ui, sans-serif; font-size: 34px; font-weight: 400; line-height: 1; }`,
      prop: 'font-variant-numeric',
      vals: [['diagonal-fractions', '빗금을 사이에 두고 작게 모여요'], ['stacked-fractions', '위아래로 쌓여요. 그 꼴이 든 글꼴에서만 바뀌어요'], ['normal', '적은 그대로 한 줄이에요 (초깃값)']],
    },
    see: ['font-variant-numeric', 'html:math-mfrac', 'font-feature-settings', 'vertical-super', 'nums-tabular'],
    kw: '분수 이분의일 반컵 레시피 조리법 frac 분모 분자 빗금 숫자 작게 1/2 예쁘게',
  },
  {
    id: 'nums-slashed-zero', name: 'font-variant-numeric: slashed-zero', ko: '빗금 그은 0', cat: 'font', lv: 3, kind: 'val',
    easy: '숫자 0 안에 빗금을 그어 영어 O 와 헷갈리지 않게 해요. 예약 번호, 쿠폰, 와이파이 비밀번호처럼 보고 옮겨 적는 글자에 써요.',
    pro: '글꼴에 든 빗금 0(zero)으로 바꿔 그려요. 그 꼴이 없는 글꼴에서는 아무 일도 없어요. 맥의 시스템 글꼴에는 없고, 함께 깔린 Hiragino Sans 에는 있어요. 코드용 글꼴은 이 값이 없어도 0 에 빗금이나 점이 든 것이 많아요. 글자는 그대로라서 복사하면 보통 0 이에요.',
    tips: ['번호를 새로 만드는 쪽이라면 O, 0, I, 1 을 아예 빼는 편이 더 확실해요.', 'tabular-nums slashed-zero 처럼 띄어서 함께 적어요. 두 줄로 나눠 적으면 뒤의 것만 남아요.', '덴마크어와 노르웨이어에는 Ø 라는 글자가 있어요. 그런 글 옆에서는 도리어 헷갈려요.'],
    demo: {
      html: `<p class="ticket">예약 번호
  <b class="box">O0C08Q</b>
</p>`,
      css: `.ticket { width: 200px; margin: 0; padding: 14px 12px; border: 2px dashed #3451c6; border-radius: 14px; background: #fff; font-size: 14px; }
.box { display: block; color: #16205e; font-family: 'Hiragino Sans', 'Cascadia Mono', 'Noto Sans', sans-serif; font-size: 42px; font-weight: 600; line-height: 1.5; }`,
      prop: 'font-variant-numeric',
      vals: [['slashed-zero', '숫자 0 에만 빗금이 그어져요'], ['normal', 'O 와 0 이 닮아 보여요 (초깃값)']],
    },
    see: ['font-variant-numeric', 'nums-tabular', 'font-monospace', 'font-feature-settings', 'html:code'],
    kw: '영 숫자0 알파벳O 구별 헷갈림 제로 슬래시 쿠폰 예약 번호 비밀번호 0 에 줄 긋기',
  },
  {
    id: 'caps-small', name: 'font-variant-caps: small-caps', ko: '소문자만 작은 대문자', cat: 'font', lv: 3, kind: 'val',
    easy: '영어 소문자를 키 작은 대문자로 보여 줘요. 첫 글자만 크게 남아서 호텔 간판이나 책의 장 제목처럼 점잖아 보여요. 한글은 달라지지 않아요.',
    pro: '소문자만 바꾸고 대문자는 그대로 둬요. 글꼴에 작은 대문자가 들어 있으면 그것을 써서 큰 글자와 획의 굵기가 맞아요. 없으면 대문자를 70~80% 로 줄여 흉내 내서 작은 쪽이 가늘어 보여요. 한글과 한자에는 대소문자가 없어서 어떤 글꼴에서도 그대로예요.',
    tips: ['HTML 에 모두 대문자로 적혀 있으면 아무 일도 없어요. JEJU 가 아니라 Jeju 로 적어요.', '작은 글자끼리 빽빽해 보이면 letter-spacing: 0.05em 쯤 벌려요.', 'font-variant: small-caps 로 적어도 모양은 같지만, 숫자 꼴 같은 다른 변형까지 초깃값으로 돌아가요.'],
    demo: {
      html: `<div class="sign">
  <b class="box" lang="en">Harbor View</b>
  <span class="box">항구가 보이는 방</span>
</div>`,
      css: `.sign { width: 212px; padding: 18px 10px; border-radius: 8px; background: #1f4d3f; outline: 1px solid #f3dfb8; outline-offset: -7px; color: #f3dfb8; }
.box { display: block; font-family: Georgia, serif; font-size: 18px; font-weight: 400; line-height: 1.6; }
b.box { font-size: 35px; line-height: 1.35; }`,
      prop: 'font-variant-caps',
      vals: [['small-caps', 'H 와 V 는 크고, 나머지는 작은 대문자예요'], ['all-small-caps', 'H 와 V 까지 작아져요'], ['normal', '소문자 그대로예요 (초깃값)']],
    },
    see: ['font-variant-caps', 'uppercase', 'capitalize', 'font-variant', 'first-letter', 'letter-spacing'],
    kw: '스몰캡 스몰캡스 작은대문자 영어 제목 간판 글씨 호텔 로고 소문자를 대문자로',
  },
  // ── 글 정렬
  {
    id: 'text-center', name: 'text-align: center', ko: '글을 가운데로', cat: 'text', lv: 2, kind: 'val',
    easy: '상자 안의 글과 그림, 단추를 줄마다 가운데로 모아요. 첫 화면의 제목, 초대장, 텅 빈 화면의 안내처럼 짧은 글에 써요.',
    pro: '줄에 놓인 것이면 다 옮겨요. 글자뿐 아니라 img 와 inline-block 인 단추도 함께 가요. 물려받는 속성이라 바깥 상자에 한 번 적으면 그 안의 글 전체에 들어요. 긴 글이 섞여 있으면 그 문단에만 text-align: start 를 줘서 되돌려요.',
    tips: ['너비를 정한 상자는 왼쪽에 남아요. 고장이 아니라 글이 아니어서 그래요. 상자에 margin-inline: auto 를 줘요.', '두 줄이 되는 제목은 text-wrap: balance 를 같이 줘요. 줄 길이가 비슷해져서 훨씬 반듯해 보여요.', '위아래 가운데는 이 값이 하는 일이 아니에요. 높이가 있는 상자에 align-content: center 를 더해요.'],
    demo: {
      html: `<div class="box">
  <img src="${PIC}" alt="">
  <b>제주 여행</b>
  <p>바다와 오름을 사흘 동안 걸어요.</p>
  <a>일정 보기</a>
</div>`,
      css: `.box { width: 216px; padding: 12px 14px; border: 1px solid #c9cfdd; border-radius: 14px; background: #fff; word-break: keep-all; }
img { width: 52px; height: 52px; border-radius: 50%; object-fit: cover; }
b { display: block; font-size: 19px; }
p { margin: 0 0 8px; font-size: 13px; }
a { display: inline-block; padding: 5px 16px; border-radius: 99px; background: #3451c6; color: #fff; font-size: 13px; }`,
      prop: 'text-align',
      vals: [['center', '그림, 글, 단추가 모두 가운데로 모여요'], ['start', '시작하는 쪽에 붙어요 (초깃값)'], ['end', '끝나는 쪽에 붙어요']],
    },
    see: ['text-align', 'why-text-align-block', 'vs-text-align-margin-auto', 'wrap-balance', 'vertical-middle', 'idea-center'],
    kw: '가운데 정렬 중앙 정렬 글자가운데 센터 가운데로 제목 가운데 이미지가운데 단추 가운데 버튼가운데로',
  },
  {
    id: 'text-right', name: 'text-align: right', ko: '글을 오른쪽으로', cat: 'text', lv: 2, kind: 'val',
    easy: '글을 상자의 오른쪽 끝에 붙여요. 표의 금액과 수량, 영수증의 합계처럼 끝자리를 맞춰 위아래로 견주는 글에 써요.',
    pro: '글의 방향과 상관없이 늘 화면의 오른쪽이에요. 이름이 비슷한 end 는 글이 끝나는 쪽이라, 아랍어처럼 오른쪽에서 시작하는 글에서는 왼쪽이 돼요. 숫자는 어느 언어에서나 오른쪽이 일의 자리라서 right 가 맞고, 날짜나 이름을 글 끝에 붙일 때는 end 가 알맞아요.',
    tips: ['표의 한 열에 주려면 td:nth-child(2) 로 골라요. col 에 적은 text-align 은 듣지 않아요.', '소수가 섞인 열은 12.5 와 8.0 처럼 소수점 아래 자릿수까지 맞춰 적어요.', '단추나 상자를 오른쪽으로 보내는 일은 따로예요. 플렉스 안에서 margin-left: auto 를 줘요.'],
    demo: {
      html: `<table>
  <tr><th>비행기</th><td class="box">128,000원</td></tr>
  <tr><th>숙소</th><td class="box">96,000원</td></tr>
  <tr><th>간식</th><td class="box">8,500원</td></tr>
  <tr><th>합계</th><td class="box">232,500원</td></tr>
</table>`,
      css: `table { width: 224px; border-collapse: collapse; font-size: 17px; }
th, td { padding: 6px 4px; border-bottom: 1px dashed #b4bbcf; }
th { font-weight: 400; text-align: left; }
.box { font-variant-numeric: tabular-nums; }
tr:last-child > * { border-bottom: 0; border-top: 2px solid #16205e; font-weight: 700; }`,
      prop: 'text-align',
      vals: [['right', '끝자리가 맞아 큰돈이 바로 보여요'], ['left', '앞자리만 맞아서 자릿수를 세어 봐야 해요'], ['center', '앞도 뒤도 맞지 않아요']],
    },
    see: ['text-align', 'nums-tabular', 'text-start', 'margin-left-auto', 'make-receipt', 'html:make-budget-table'],
    kw: '오른쪽 정렬 우측 정렬 숫자 정렬 금액 맞추기 표 숫자 오른쪽 끝자리 합계 영수증',
  },
  {
    id: 'text-align-justify', name: 'text-align: justify', ko: '줄의 양 끝 맞추기', cat: 'text', lv: 2, kind: 'val',
    easy: '줄의 왼쪽 끝과 오른쪽 끝을 모두 반듯하게 맞춰요. 낱말 사이를 조금씩 벌려서 신문의 단처럼 네모나게 떨어져요.',
    pro: '줄마다 남은 자리를 띄어쓰기에 나눠 넣어요. 한글은 글자 사이가 아니라 낱말 사이만 벌어져요. 그래서 띄어쓰기가 적은 줄일수록 틈이 커요. 마지막 줄은 늘이지 않고 시작하는 쪽에 붙여요. 한글을 낱말째 옮기는 word-break: keep-all 을 같이 주면 남는 자리가 늘어 틈도 더 벌어져요.',
    tips: ['좁은 단에서는 하얀 틈이 강물처럼 이어져요. 한 줄에 한글 스물다섯 자는 들어가는 너비에서 써요.', '웹 접근성 지침은 긴 글에 이 값을 쓰지 않기를 권해요. 낱말 사이가 고르지 않으면 읽기 힘든 사람이 있어요.', '영어 문단이면 hyphens: auto 를 같이 줘요. 긴 낱말을 나눠서 틈이 줄어요.'],
    demo: {
      html: `<p class="box">아침에는 맑았는데 낮부터 구름이 많아졌어요. 우산을 사러 시장에 들렀다가 바닷가까지 걸었어요. 저녁에는 비가 그쳤어요.</p>`,
      css: `.box { width: 226px; margin: 0; border: solid #b3400a; border-width: 0 2px; background: #fbf6e9; font-size: 16px; line-height: 1.7; }`,
      prop: 'text-align',
      vals: [['justify', '글이 양쪽 선에 딱 닿아요'], ['start', '오른쪽 끝이 들쭉날쭉해요 (초깃값)'], ['center', '양쪽 끝이 다 들쭉날쭉해요']],
    },
    see: ['text-align', 'text-justify', 'text-align-last', 'hyphens-auto', 'break-keep-all', 'make-newspaper'],
    kw: '양쪽 정렬 양끝 정렬 신문 단 맞추기 저스티파이 띄어쓰기 벌어짐 글자 벌어짐 네모나게',
  },
  {
    id: 'text-start', name: 'text-align: start', ko: '글이 시작하는 쪽', cat: 'text', lv: 2, kind: 'val',
    easy: '글을 그 언어가 시작하는 쪽에 붙여요. 한글과 영어는 왼쪽, 아랍어와 히브리어는 오른쪽이 돼요. 가운데로 모은 상자에서 본문만 되돌릴 때도 써요.',
    pro: '초깃값이라 따로 적을 일은 드물어요. 부모에게서 center 를 물려받은 글을 되돌리거나, left 로 못 박은 옛 CSS 를 여러 언어에 맞게 고칠 때 적어요. 어느 쪽이 시작인지는 그 요소의 direction 을 보고 정해요. 세로쓰기에서는 위쪽이에요. th 는 브라우저가 가운데로 맞춰 둬서 직접 적어야 해요.',
    tips: ['아랍어를 적기만 해서는 오른쪽으로 안 가요. 그 요소나 html 에 dir="rtl" 이 있어야 해요.', '무엇이 적힐지 모르는 댓글에는 dir="auto" 를 줘요. 글의 첫 글자를 보고 시작하는 쪽을 정해요.'],
    demo: {
      html: `<p class="box" lang="ko">오늘의 날씨</p>
<p class="box" lang="ar" dir="rtl">الطقس اليوم</p>`,
      css: `.box { width: 196px; margin: 0; padding: 12px 14px; border-inline-start: 7px solid #3451c6; background: #dbe1ff; font-size: 23px; line-height: 1.4; }
.box + .box { margin-top: 12px; }`,
      prop: 'text-align',
      vals: [['start', '저마다 굵은 선이 있는 시작 쪽에 붙어요 (초깃값)'], ['left', '둘 다 왼쪽. 아랍어는 끝나는 쪽에 가 붙어요'], ['end', '저마다 끝나는 쪽에 붙어요']],
    },
    see: ['text-align', 'direction-rtl', 'text-right', 'idea-logical', 'html:attr-dir', 'html:dir-auto'],
    kw: '시작쪽 왼쪽 정렬 되돌리기 가운데 풀기 기본값 start end 아랍어 다국어 왼쪽정렬안됨',
  },
  // ── 줄 안과 표 칸의 위아래
  {
    id: 'vertical-middle', name: 'vertical-align: middle', ko: '글자 가운데 높이로', cat: 'text', lv: 2, kind: 'val',
    easy: '글 사이에 낀 그림이나 아이콘의 가운데를 글자의 가운데 높이에 맞춰요. 글자보다 큰 아이콘이 위로 솟아 보일 때 그 아이콘에 줘요.',
    pro: '맞추는 곳은 줄의 한가운데가 아니라 부모 글꼴의 소문자 x 의 가운데예요. 밑선에서 x 높이의 절반만큼 올라간 자리예요. 표 칸에 주면 뜻이 달라져서, 칸 안의 글이 위아래 가운데에 놓여요. td 와 th 는 처음부터 이 값이에요.',
    tips: ['한글 옆에서는 아이콘이 살짝 낮아 보여요. 한글의 가운데가 x 의 가운데보다 0.1em 쯤 높아서예요.', '블록 상자 안의 글을 가운데로 내리는 값이 아니에요. 그때는 상자에 align-content: center 를 줘요.', '아이콘과 글자가 짝인 단추라면 display: inline-flex 와 align-items: center 가 더 잘 맞아요.'],
    demo: {
      html: `<p class="line"><i class="mid"></i>제주
  <svg class="box" viewBox="0 0 64 64" width="72" height="72">
    <circle cx="32" cy="32" r="31"/>
    <path d="M1 32h62"/>
  </svg>
  맑음
</p>`,
      css: `.line { position: relative; width: 236px; margin: 0; background: #eef0ff; font-size: 32px; font-weight: 700; }
.mid { display: inline-block; vertical-align: 0.5ex; }
.mid::before { content: ''; position: absolute; left: 0; right: 0; border-top: 2px dashed #b3400a; }
.box { position: relative; fill: #ffd65a; stroke: #b3400a; stroke-width: 2; }`,
      prop: 'vertical-align',
      vals: [['middle', '해의 한가운데가 글자 가운데 점선에 놓여요'], ['baseline', '해가 글자 밑선 위에 올라앉아요 (초깃값)'], ['top', '줄의 맨 위에 붙고 글자는 위로 몰려요']],
    },
    see: ['vertical-align', 'why-vertical-align', 'vertical-top', 'vertical-super', 'align-items', 'why-image-gap'],
    kw: '아이콘 글자 높이 맞추기 세로 가운데 아이콘안맞음 이미지 옆 글자 미들 버티컬 얼라인',
  },
  {
    id: 'vertical-top', name: 'vertical-align: top', ko: '표 칸의 위쪽에', cat: 'text', lv: 2, kind: 'val',
    easy: '표에서 키가 다른 칸들의 글을 모두 위쪽에 맞춰요. 일정표의 날짜처럼 옆 칸의 첫 줄과 나란히 읽어야 하는 칸에 줘요.',
    pro: '표 칸은 처음에 middle 이라, 옆 칸의 글이 길어지면 짧은 글이 가운데로 내려와요. top 을 주면 칸의 맨 위에 붙어요. 글줄 속의 그림에 주면 뜻이 달라져요. 그때는 그 줄에서 가장 높은 것의 위 끝에 맞춰요. 글자의 위 끝에 맞추는 값은 text-top 이에요.',
    tips: ['table 에 적으면 안 들어요. 브라우저가 tbody 에 middle 을 적어 둬서, tbody 나 tr, td 에 줘야 해요.', '머리 칸의 글자가 더 크면 baseline 이 나아요. 글자 크기가 달라도 첫 줄의 밑선끼리 맞아요.', 'display: table-cell 로 만든 div 는 middle 이 아니라 baseline 에서 시작해요.'],
    demo: {
      html: `<table>
  <tr>
    <th class="box">첫날</th>
    <td>비행기 타기<br>바닷가 산책<br>시장 구경</td>
  </tr>
  <tr>
    <th class="box">둘째 날</th>
    <td>오름 오르기<br>집으로</td>
  </tr>
</table>`,
      css: `table { border-collapse: collapse; background: #fff; }
th, td { padding: 6px 14px; border: 1px solid #7b88d9; font-size: 15px; text-align: left; }
.box { background: #dbe1ff; color: #16205e; }`,
      prop: 'vertical-align',
      vals: [['top', '날짜가 첫 줄과 나란해요'], ['middle', '날짜가 칸 가운데로 내려와요 (표 칸의 처음 값)'], ['bottom', '날짜가 칸 바닥에 붙어요']],
    },
    see: ['vertical-align', 'vertical-middle', 'html:td', 'display-table-cell', 'html:make-timetable', 'align-items'],
    kw: '표 칸 위로 맞추기 셀 위쪽 정렬 글 위에 붙이기 td 위 정렬 일정표 valign 첫 줄 맞추기',
  },
  {
    id: 'vertical-super', name: 'vertical-align: super', ko: '어깨에 올려 쓰기', cat: 'text', lv: 3, kind: 'val',
    easy: '글자를 옆 글자보다 위로 올려요. 각주 번호나 제곱미터의 2 처럼 어깨에 붙는 글자에 써요. 아래로 내리는 값은 sub 예요.',
    pro: '높이만 옮기고 크기는 그대로 둬서 font-size 로 따로 줄여요. sup 태그는 여기에 font-size: smaller 까지 더한 모습이에요. 얼마나 올릴지는 브라우저가 정해요. 올라간 글자가 줄의 위 끝을 넘으면 그 줄만 키가 커져서 줄 사이가 고르지 않게 돼요.',
    tips: ['줄 사이가 벌어지면 올린 글자에 line-height: 0 을 줘요. 줄의 키를 밀어 올리지 않아요.', '뜻이 있는 위첨자는 sup 태그로 적어요. CSS 를 못 불러와도 20m2 가 되지 않아요.', '각주 번호는 작아서 누르기 힘들어요. 링크로 만들고 padding 으로 누를 자리를 넓혀요.'],
    demo: {
      html: `<p class="note">
  첫 배는 여섯 시에 떠나요.<b class="box">1</b>
  비가 오면 쉬어요.<b class="box">2</b>
</p>`,
      css: `.note { width: 212px; margin: 0; padding: 12px 14px; border-bottom: 2px solid #c9cfdd; font-size: 23px; line-height: 1.7; text-align: left; word-break: keep-all; }
.box { padding: 0 3px; color: #b3400a; font-size: 16px; line-height: 0; }`,
      prop: 'vertical-align',
      vals: [['super', '번호가 글자의 어깨로 올라가요'], ['baseline', '글자와 같은 밑선에 놓여요 (초깃값)'], ['sub', '밑선 아래로 내려가요']],
    },
    see: ['vertical-align', 'html:sup', 'html:sub', 'font-variant-position', 'font-size-smaller', 'line-height'],
    kw: '위첨자 각주 번호 제곱 제곱미터 어깨 글자 작은 숫자 위로 지수 줄간격벌어짐 sup',
  },
  // ── 꾸밈 선
  {
    id: 'decoration-none', name: 'text-decoration: none', ko: '밑줄 없애기', cat: 'text', lv: 2, kind: 'val',
    easy: '글자에 그어진 선을 지워요. 메뉴나 단추처럼 모양만 봐도 누를 수 있는 링크에서 밑줄을 없앨 때 가장 많이 써요.',
    pro: '선을 그은 바로 그 요소에 적어야 지워져요. 링크의 밑줄은 브라우저가 a 에 그어 둔 것이라, 링크를 감싼 nav 나 li 에 적으면 그대로 남아요. u, ins, s, del 의 선도 그 태그에 적어 지워요. a 에 한 번 적으면 다녀온 링크와 마우스를 올린 링크까지 모두 지워져요.',
    tips: ['글 속의 링크는 밑줄을 남겨요. 색만 다르면 색을 가려 보기 힘든 사람이 링크를 못 찾아요.', '지운 링크에도 :hover 와 :focus-visible 에서는 underline 을 다시 줘요. 누를 수 있다는 표시가 돌아와요.', '지웠는데도 선이 보이면 border-bottom 이나 배경으로 그은 선이에요. 그쪽 속성을 지워요.'],
    demo: {
      html: `<nav>
  <a class="box" href="#">일정</a>
  <a class="box" href="#">지도</a>
  <a class="box" href="#">날씨</a>
</nav>
<p>비가 오면 <a href="#">실내 코스</a>로 바꿔요.</p>`,
      css: `nav { display: flex; gap: 2px; padding: 6px; border-radius: 12px; background: #16205e; }
.box { padding: 8px 17px; border-radius: 8px; color: #fff; font-size: 19px; font-weight: 700; }
.box:first-child { background: #3451c6; }
p { margin: 16px 0 0; font-size: 16px; }
p a { color: #3451c6; }`,
      prop: 'text-decoration',
      vals: [['none', '메뉴가 깔끔해요. 글 속의 링크에는 밑줄을 남겼어요'], ['underline', '브라우저가 링크에 처음부터 긋는 밑줄이에요']],
    },
    see: ['text-decoration', 'vs-underline-border', 'text-underline-offset', 'focus-visible', 'link', 'make-underline-grow'],
    kw: '링크 밑줄 제거 a 태그 밑줄 없애기 하이퍼링크 줄 지우기 밑줄안없어짐 언더라인 메뉴 밑줄',
  },
  {
    id: 'decoration-line-through', name: 'text-decoration: line-through', ko: '글자에 가운데 줄', cat: 'text', lv: 2, kind: 'val',
    easy: '글자 한가운데에 줄을 그어요. 늦춰진 시각이나 할인 전 값처럼, 이제는 맞지 않지만 무엇이 바뀌었는지 보여 줘야 할 때 써요.',
    pro: '밑줄과 윗줄은 글자 뒤에 깔리지만 이 줄은 글자 위에 덧그려져요. 그래서 굵게 하면 글자가 가려져요. 줄의 높이는 글꼴이 정해서 옮길 수 없고, 색과 굵기와 모양은 바꿀 수 있어요. 띄어쓰기 위로도 끊기지 않고 이어져요. s 와 del 에는 브라우저가 처음부터 이 줄을 그어요.',
    tips: ['줄만 긋지 말고 글자색도 옅게 해요. 새로 맞는 값이 먼저 눈에 들어와요.', '한글은 획이 많아서 줄과 겹치면 뭉개져 보여요. 줄을 1px 로 두고 색을 글자와 다르게 해요.', '끝낸 일에 줄을 그으려면 input:checked + span 처럼 체크한 칸의 옆 글을 골라서 줘요.'],
    demo: {
      html: `<ul>
  <li>강릉행 <s class="box">9:20</s> <b>10:05</b></li>
  <li>전주행 <s class="box">9:40</s> <b>10:30</b></li>
</ul>`,
      css: `ul { width: 212px; margin: 0; padding: 14px 18px; border-radius: 12px; background: #16205e; color: #fff; list-style: none; font-size: 22px; line-height: 2; }
li { display: flex; justify-content: space-between; }
.box { color: #b9c4f5; }
b { color: #ffd65a; }`,
      prop: 'text-decoration',
      vals: [['line-through', '바뀌기 전 시각에 줄이 그어져요'], ['line-through 4px #ff8a65', '굵기와 색도 함께 적었어요. 굵으면 글자를 가려요'], ['none', '어느 쪽이 맞는 시각인지 알 수 없어요 (초깃값)']],
    },
    see: ['text-decoration', 'text-decoration-thickness', 'html:s', 'html:del', 'make-strike-move', 'make-price-text'],
    kw: '취소선 가운데줄 글자에 줄 긋기 할인 전 가격 정가 표시 할일 완료 줄긋기 스트라이크',
  },
  {
    id: 'decoration-overline', name: 'text-decoration: overline', ko: '글자 위에 줄', cat: 'text', lv: 3, kind: 'val',
    easy: '글자 위에 줄을 그어요. 수학 시간의 선분 AB 나, 위아래를 줄로 감싼 제목처럼 줄이 위에 있어야 하는 글에 써요.',
    pro: '줄은 글꼴이 글자 자리로 잡아 둔 높이의 맨 위를 지나요. 그래서 한글에는 바짝 붙고, 대문자에서는 조금, 키 작은 소문자에서는 꽤 떠 보여요. text-underline-offset 은 밑줄만 옮겨서 이 줄의 높이는 바꾸지 못해요. underline overline 처럼 띄어 적으면 위아래에 함께 그어져요.',
    tips: ['줄 간격이 좁으면 윗줄의 글자에 닿아요. line-height 를 1.6 보다 넓게 둬요.', '고른 메뉴 위에 긋는 줄은 border-top 이 나아요. 글자가 아니라 단추 너비만큼 그어지고 간격도 정할 수 있어요.', '교과서처럼 제대로 적을 수식이면 math 태그의 mover 를 써요. 낭독기에도 수식으로 전해져요.'],
    demo: {
      html: `<svg viewBox="0 0 230 54" width="230" height="54">
  <path d="M30 14H200"/>
  <circle cx="30" cy="14" r="8"/>
  <circle cx="200" cy="14" r="8"/>
  <text x="30" y="46">서울 A</text>
  <text x="200" y="46">부산 B</text>
</svg>
<p><span class="box">AB</span> = 325km</p>`,
      css: `path { stroke: #3451c6; stroke-width: 3; }
circle { fill: #b3400a; }
text { font-size: 16px; text-anchor: middle; }
p { margin: 6px 0 0; color: #16205e; font-size: 36px; font-weight: 700; }`,
      prop: 'text-decoration',
      vals: [['overline', '두 점을 잇는 선분 AB 라는 뜻이 돼요'], ['underline overline', '위아래에 함께 그어져요'], ['none', '그냥 글자 AB 예요 (초깃값)']],
    },
    see: ['text-decoration', 'text-decoration-line', 'text-underline-offset', 'html:math-mover', 'vs-underline-border'],
    kw: '윗줄 위쪽 줄 글자 위 선 선분 기호 평균 바 수학 기호 오버라인 위아래 줄',
  },
  {
    id: 'decoration-wavy', name: 'text-decoration-style: wavy', ko: '물결 밑줄', cat: 'text', lv: 2, kind: 'val',
    easy: '밑줄을 물결 모양으로 그어요. 맞춤법이 틀린 낱말이나 다시 확인할 곳을 짚어 줄 때 써요.',
    pro: '물결의 크기를 따로 정하는 속성은 없어요. 크롬과 파이어폭스는 선이 굵을수록 물결이 높고 넓어지고, 사파리는 글자 크기를 따라가서 굵게 하면 오히려 펴져 보여요. 어디서나 물결로 보이는 굵기는 2px 안팎이에요. 실선보다 아래로 더 내려와서, 줄 간격이 좁으면 아랫줄에 닿아요.',
    tips: ['underline wavy red 처럼 한 줄에 적은 text-decoration 은 사파리 26.2(2025년)부터 들어요. 그 전까지 챙기려면 속성을 나눠 적어요.', '입력 칸에 브라우저가 긋는 맞춤법 밑줄은 이 값으로 안 바뀌어요. ::spelling-error 로 골라요.', '빨간 물결은 틀린 말, 파란 물결은 다듬을 말로 읽는 사람이 많아요. 그 약속을 따르면 설명이 없어도 통해요.'],
    demo: {
      html: `<p>제주에 <span class="box">몇일</span> 있어요?</p>
<b>며칠</b>`,
      css: `p { margin: 0; font-size: 32px; }
.box { text-decoration-line: underline; text-decoration-color: #d92d20; text-decoration-thickness: 2px; text-underline-offset: 3px; }
b { display: inline-block; margin: 12px 24px 0 0; padding: 4px 18px; border-radius: 9px; background: #fff; box-shadow: 0 2px 10px #16205e55; color: #3451c6; font-size: 20px; }`,
      prop: 'text-decoration-style',
      vals: [['wavy', '틀린 낱말이라는 걸 바로 알아채요'], ['solid', '강조인지 링크인지 헷갈려요 (초깃값)'], ['double', '가는 줄이 두 개 그어져요']],
    },
    see: ['text-decoration-style', 'decoration-dotted', 'spelling-error', 'text-decoration-color', 'text-decoration-thickness', 'text-underline-offset'],
    kw: '물결선 물결 밑줄 구불구불 맞춤법 검사 빨간 줄 웨이브 틀린 글자 표시 사파리안됨',
  },
  {
    id: 'decoration-dotted', name: 'text-decoration-style: dotted', ko: '점선 밑줄', cat: 'text', lv: 2, kind: 'val',
    easy: '밑줄을 점으로 찍어서 그어요. 줄임말이나 어려운 낱말에 풀이가 딸려 있다고 알릴 때 많이 써요.',
    pro: 'title 을 단 abbr 에는 브라우저가 처음부터 이 밑줄을 그어요. 링크의 실선과 달라서, 눌러도 다른 쪽으로 옮겨 가지 않는 낱말이라는 표시가 돼요. 점의 크기는 선의 굵기와 같아요. 굵게 하면 크롬과 파이어폭스는 동그란 점, 사파리는 네모난 점으로 그려요. 더 길게 끊긴 선은 dashed 예요.',
    tips: ['점이 글자 획에 붙으면 지저분해요. text-underline-offset: 4px 쯤 내려요.', '풀이를 띄우는 낱말은 button 으로 만들어요. 마우스를 안 쓰는 사람도 열 수 있어요.', '같은 낱말이 여러 번 나오면 처음 한 번만 그어요. 줄마다 점이 찍히면 읽다가 자꾸 걸려요.'],
    demo: {
      html: `<p>내일 <span class="box">체감 온도</span>는 영하 3도예요.</p>
<small>바람까지 더해 몸이 느끼는 온도</small>`,
      css: `p { margin: 0; font-size: 21px; }
.box { color: #3451c6; font-weight: 700; text-decoration-line: underline; text-decoration-thickness: 3px; text-underline-offset: 6px; }
small { position: relative; display: inline-block; margin: 20px 20px 0 0; padding: 7px 14px; border-radius: 10px; background: #16205e; color: #fff; font-size: 14px; }
small::before { content: ''; position: absolute; left: 44%; bottom: 100%; border: 8px solid #0000; border-bottom-color: #16205e; }`,
      prop: 'text-decoration-style',
      vals: [['dotted', '풀이가 딸린 낱말처럼 보여요'], ['dashed', '짧은 선으로 끊어져요'], ['solid', '누르면 옮겨 가는 링크처럼 보여요 (초깃값)']],
    },
    see: ['text-decoration-style', 'decoration-wavy', 'html:abbr', 'cursor-help', 'make-tooltip', 'html:make-glossary'],
    kw: '점선 밑줄 도트 용어 설명 줄임말 약어 풀이 툴팁 낱말 점점 밑줄 abbr 밑줄',
  },
  // ── 대소문자와 글자 폭
  {
    id: 'uppercase', name: 'text-transform: uppercase', ko: '모두 대문자로', cat: 'text', lv: 2, kind: 'val',
    easy: '영어 글자를 모두 대문자로 보여 줘요. 공항 코드, 여권 이름, 짧은 간판 글자처럼 대문자로 보여야 하는 글에 써요.',
    pro: '보이는 모양만 바뀌어요. textContent 로 읽으면 적은 글이 나오고, innerText 로 읽으면 대문자가 나와요. 입력 칸에 걸어도 서버로 가는 값은 적은 그대로예요. 글자 수가 늘기도 해서 독일어의 ß 는 SS 두 글자가 돼요. lang="tr" 인 글의 i 는 점이 있는 İ 가 돼요. 한글과 숫자는 달라지지 않아요.',
    tips: ['대문자끼리는 빽빽해 보여요. letter-spacing: 0.06em 쯤 벌리면 간판처럼 또렷해요.', '쿠폰 번호를 정말 대문자로 보내려면 자바스크립트의 toUpperCase() 로 값을 바꿔요.', '낱말을 그림으로 바꿔 주는 아이콘 글꼴이 안에 있으면 그림 대신 글자가 나와요. 그 아이콘에는 none 을 줘요.'],
    demo: {
      html: `<div class="pass">
  <p><b class="box">gmp</b>김포</p>
  <svg viewBox="0 0 24 24" width="38" height="38">
    <path d="M22 12q-1-1.5-4-1.5h-4L9 3H7l2 7.5H5L3 8H1.5l1 4-1 4H3l2-2.5h4L7
      21h2l5-7.5h4q3 0 4-1.5"/>
  </svg>
  <p><b class="box">cju</b>제주</p>
</div>`,
      css: `.pass { display: flex; align-items: center; justify-content: space-between; width: 212px; padding: 34px 16px 18px; border-radius: 16px; background: linear-gradient(#3451c6 0 18px, #dbe1ff 18px); color: #16205e; }
p { margin: 0; font-size: 15px; }
.box { display: block; font-size: 34px; line-height: 1.2; }
path { fill: #b3400a; }`,
      prop: 'text-transform',
      vals: [['uppercase', '소문자로 적은 gmp 가 GMP 로 보여요'], ['capitalize', '첫 글자만 커져요'], ['none', 'HTML 에 적은 그대로예요 (초깃값)']],
    },
    see: ['text-transform', 'lowercase', 'capitalize', 'caps-small', 'letter-spacing', 'make-boarding-pass'],
    kw: '대문자 영어 대문자로 전부 대문자 자동 대문자 어퍼케이스 소문자를 대문자로 쿠폰 코드',
  },
  {
    id: 'lowercase', name: 'text-transform: lowercase', ko: '모두 소문자로', cat: 'text', lv: 2, kind: 'val',
    easy: '영어 글자를 모두 소문자로 보여 줘요. 대문자로 적어 온 메일 주소나 태그를 눈에 편하게 보여 줄 때 써요.',
    pro: '대문자만 낮추고 숫자, 기호, 한글은 그대로 둬요. 전각 글자 Ａ 도 ａ 가 되고, 그리스어의 Σ 는 낱말 끝에 있을 때만 ς 로 바뀌어요. 보이는 모양만 달라져서 [data-tag="SEA"] 같은 선택자와 링크의 주소는 HTML 에 적힌 대문자를 그대로 써요.',
    tips: ['모두 대문자로 적힌 JEJU 를 Jeju 로 보이려면 lowercase 를 주고 ::first-letter 에 uppercase 를 줘요.', '메일 주소는 보여 줄 때만 바꾸면 소용없어요. 견주거나 저장하기 전에 toLowerCase() 로 맞춰요.', '사람 이름과 도시 이름까지 소문자가 돼요. 글 전체가 아니라 필요한 칸에만 줘요.'],
    demo: {
      html: `<p><small>적은 글</small>BOM@EXAMPLE.COM</p>
<p><small>보이는 글</small>
  <b class="box">BOM@EXAMPLE.COM</b>
</p>`,
      css: `p { width: 220px; margin: 0; padding: 8px 14px; border: 1px solid #c9cfdd; border-radius: 10px; font-size: 20px; line-height: 1.4; text-align: left; }
p + p { margin-top: 10px; border: 2px solid #3451c6; background: #eef0ff; color: #16205e; }
small { display: block; color: #555; font-size: 12px; }`,
      prop: 'text-transform',
      vals: [['lowercase', '모두 소문자로 보여요'], ['capitalize', '이미 대문자인 글자는 낮추지 않아요'], ['none', '적은 그대로 대문자예요 (초깃값)']],
    },
    see: ['text-transform', 'uppercase', 'capitalize', 'first-letter', 'html:make-tag-list'],
    kw: '소문자 영어 소문자로 전부 소문자 로워케이스 대문자를 소문자로 이메일 소문자 첫글자만 대문자',
  },
  {
    id: 'capitalize', name: 'text-transform: capitalize', ko: '낱말 첫 글자 대문자', cat: 'text', lv: 2, kind: 'val',
    easy: '영어 낱말마다 첫 글자만 대문자로 보여 줘요. 소문자로 저장된 도시 이름이나 사람 이름을 이름답게 보여 줄 때 써요.',
    pro: '띄어쓰기와 붙임표 뒤를 새 낱말로 봐서 e-mail 은 E-Mail 이 돼요. 밑줄로 이은 jeju_do 는 한 낱말이라 Jeju_do 예요. 괄호와 따옴표는 건너뛰고 그 뒤의 첫 글자를 올려요. 숫자로 시작하는 3rd 는 그대로예요. 한글에는 대소문자가 없어서 섞여 있어도 달라지지 않아요.',
    tips: ['영어 제목 쓰는 법과는 달라요. 작게 둬야 할 of 와 the 까지 모두 올라가요. 제목은 직접 적어요.', '맞는 표기가 정해진 낱말까지 맞춰 주지는 않아요. wifi 는 첫 글자만 커질 뿐 붙임표까지 넣어 주지는 않아요.', '문장의 맨 첫 글자만 올리려면 이 값 말고 ::first-letter 에 text-transform: uppercase 를 줘요.'],
    demo: {
      html: `<ul>
  <li class="box">jeju island</li>
  <li class="box">busan port</li>
  <li class="box">seoul station</li>
</ul>`,
      css: `ul { position: relative; display: grid; gap: 9px; width: 214px; margin: 0; padding: 4px 0 8px; list-style: none; }
ul::before { content: ''; position: absolute; inset: -4px auto -6px 100px; width: 14px; background: #8a6a4a; }
.box { position: relative; padding: 4px 14px; background: #1f6b4f; clip-path: polygon(0 0, 91% 0, 100% 50%, 91% 100%, 0 100%); color: #fff; font-size: 23px; font-weight: 700; line-height: 1.45; text-align: left; }`,
      prop: 'text-transform',
      vals: [['capitalize', '낱말마다 첫 글자만 커져요'], ['uppercase', '모든 글자가 커져요'], ['none', '적은 그대로 소문자예요 (초깃값)']],
    },
    see: ['text-transform', 'uppercase', 'lowercase', 'first-letter', 'caps-small'],
    kw: '첫글자 대문자 앞글자만 대문자 영어 이름 대문자 캐피털라이즈 단어 첫 글자 제목 대문자',
  },
  {
    id: 'full-width', name: 'text-transform: full-width', ko: '한 칸짜리 넓은 글자', cat: 'text', lv: 3, kind: 'val',
    easy: '영어와 숫자를 가로세로가 같은 한 칸짜리 넓은 글자로 보여 줘요. 원고지처럼 칸을 맞춘 글이나 세로쓰기 속 번호에 써요. 크롬은 아직 몰라요.',
    pro: 'A 를 유니코드에 따로 있는 전각 글자 Ａ 로 바꿔 그려요. 띄어쓰기도 한 칸 너비로 넓어지고, 좁은 반각 가타카나도 넓은 글자가 돼요. 한글은 달라지지 않아요. 세로쓰기에서는 전각 글자가 옆으로 눕지 않고 서요. 파이어폭스는 19(2013년)부터, 사파리는 17(2023년)부터 알아들어요.',
    tips: ['uppercase full-width 로 함께 적으면 크롬은 그 줄을 통째로 버려요. uppercase 만 적은 줄을 앞에 하나 더 둬요.', '세로쓰기에서 영어를 세우려는 것뿐이면 text-orientation: upright 를 써요. 크롬에서도 돼요.', '크롬에서도 넓어야 하면 HTML 에 Ａ 를 직접 적어요. 대신 보통 A 로 찾으면 안 나올 수 있어요.'],
    html: `<p class="paper wide">JEJU 2026</p>
<small>full-width 를 준 글</small>
<p class="paper">ＪＥＪＵ　２０２６</p>
<small>넓은 글자를 직접 적은 글</small>`,
    code: `.paper {
  width: 9em;
  margin: 0;
  border-right: 1px solid #e0a48a;
  background: repeating-linear-gradient(
    90deg, #e0a48a 0 1px, #fff8ec 1px 1em
  );
  font-size: 27px;
  line-height: 1.5;
  white-space: nowrap;
}
.wide {
  color: #b3400a;
  text-transform: full-width;
}
small {
  display: block;
  margin: 2px 0 12px;
  color: #555;
}`,
    see: ['text-transform', 'orientation-upright', 'text-combine-upright', 'font-variant-east-asian', 'text-spacing-trim'],
    kw: '전각 문자 반각 전각 넓은 글자 영어 넓게 원고지 칸 맞추기 풀위드 크롬안됨',
  },
  // ── 넘친 글과 줄바꿈
  {
    id: 'ellipsis', name: 'text-overflow: ellipsis', ko: '넘친 글 끝을 점점점', cat: 'text', lv: 2, kind: 'val',
    easy: '한 줄로 늘어놓은 글이 칸을 넘치면 끝을 … 로 줄여 보여 줘요. 채팅 목록의 마지막 말이나 공지 제목처럼 앞부분만 보여도 되는 글에 써요.',
    pro: '세 줄이 한 벌이에요. white-space: nowrap 이 글을 한 줄로 펴고, overflow: hidden 이 넘친 곳을 자르고, 이 값이 잘린 자리에 … 를 그려요. 반쯤 걸린 글자는 통째로 빠져요. 칸에 다 들어가는 글에는 아무 표시도 없어요. 화면에 그리기만 한 것이라, 복사하면 … 없이 글 전체가 나와요.',
    tips: ['잘리면 안 되는 말은 앞에 적어요. 뒤에 붙인 날짜나 값부터 사라져요.', '표의 칸에서는 table 에 너비와 table-layout: fixed 를 줘야 잘려요. 안 그러면 칸이 글만큼 늘어나요.', '파일 이름은 끝의 .jpg 도 중요해요. 이름과 확장자를 두 요소로 나누고 이름에만 이 값을 줘요.'],
    demo: {
      html: `<ul>
  <li>
    <b>가람</b>
    <p class="box">내일 아홉 시에 서울역 앞에서 만나자</p>
  </li>
  <li>
    <b>나래</b>
    <p class="box">우산은 내가 두 개 챙겨서 갈게</p>
  </li>
</ul>`,
      css: `ul { width: 240px; margin: 0; padding: 0; list-style: none; text-align: left; }
li { position: relative; padding: 9px 10px 9px 60px; border-bottom: 1px solid #ccd3e6; }
li::before { content: ''; position: absolute; left: 8px; top: 15px; width: 40px; height: 40px; border-radius: 50%; background: #ffd65a; }
li + li::before { background: #b9c8ff; }
b { font-size: 15px; }
.box { overflow: hidden; margin: 0; font-size: 17px; white-space: nowrap; }`,
      prop: 'text-overflow',
      vals: [['ellipsis', '뒤에 글이 더 있다는 걸 알 수 있어요'], ['clip', '글자가 반쪽에서 뚝 끊겨요 (초깃값)']],
    },
    see: ['text-overflow', 'why-ellipsis', 'line-clamp', 'space-nowrap', 'table-fixed', 'idea-truncate'],
    kw: '말줄임표 점점점 글자 자르기 한줄 말줄임 쩜쩜쩜 ... 처리 긴 제목 자르기 말줄임안됨 엘립시스',
  },
  {
    id: 'wrap-anywhere', name: 'overflow-wrap: anywhere', ko: '넘칠 때 아무 데서나', cat: 'text', lv: 2, kind: 'val', since: 2022,
    easy: '누가 무엇을 적을지 모르는 말풍선과 댓글 칸에 걸어 두는 안전장치예요. 긴 링크가 칸을 뚫고 나갈 때만 아무 글자에서나 끊어요.',
    pro: '영어는 띄어쓰기에서 줄이 바뀌고, 한 낱말이 한 줄보다 길 때만 그 낱말을 끊어요. break-word 와 다른 점은 상자의 가장 좁은 너비를 잴 때 드러나요. 이 값은 한 글자까지 좁아질 수 있다고 재서, 플렉스 아이템이나 표의 칸이 긴 링크에 떠밀려 넓어지지 않아요.',
    tips: ['표에서는 옆의 짧은 칸이 한 글자 너비로 찌그러지기도 해요. 그 칸에 white-space: nowrap 이나 너비를 줘요.', '주소를 보기 좋은 자리에서 끊고 싶으면 빗금 뒤에 wbr 태그를 넣어요. 그 자리를 먼저 골라요.', '끊은 자리에 붙임표가 안 붙어요. 주소에 없는 글자가 끼면 옮겨 적을 때 틀리니 이대로가 좋아요.'],
    demo: {
      html: `<div class="phone">
  <i></i>
  <p class="box">여기 봐!
    https://example.com/jejuolle07wintertripmap</p>
</div>`,
      css: `.phone { display: flex; gap: 8px; width: 204px; padding: 16px 12px; border: 3px solid #16205e; border-radius: 18px; background: #dfe6f3; }
i { flex: none; width: 34px; height: 34px; border-radius: 50%; background: #ffd65a; }
.box { margin: 0; padding: 8px 12px; border-radius: 4px 16px 16px; background: #fff; box-shadow: 0 1px 3px #16205e55; font-size: 16px; text-align: left; }`,
      prop: 'overflow-wrap',
      vals: [['anywhere', '긴 링크가 말풍선 안에서 끊겨요'], ['break-word', '플렉스 안이라 말풍선이 링크만큼 늘어나요'], ['normal', '끊지 않아서 화면 밖으로 나가요 (초깃값)']],
    },
    see: ['overflow-wrap', 'vs-word-break-wrap', 'why-long-word', 'break-all', 'html:wbr', 'make-chat'],
    kw: '긴 링크 줄바꿈 url 넘침 글자 삐져나옴 말풍선 뚫고 나감 줄바꿈안됨 긴 영어 애니웨어',
  },
  {
    id: 'hyphens-auto', name: 'hyphens: auto', ko: '줄 끝 낱말 나누기', cat: 'text', lv: 3, kind: 'val', since: 2023,
    easy: '줄 끝에 걸린 긴 영어 낱말을 알맞은 마디에서 나누고 붙임표(-)를 붙여요. 신문처럼 좁은 단에 양쪽을 맞춘 영어 글에 써요.',
    pro: '그 요소에 걸린 lang 을 보고 사전을 골라요. html 이 lang="ko" 인 사이트라면 영어 문단에 lang="en" 을 따로 적어야 나뉘어요. 대문자로 시작하는 낱말은 이름일 수 있어서 크롬과 파이어폭스가 나누지 않아요. 붙임표는 그려지기만 해서 복사한 글에는 안 들어가요. 한글은 글자마다 줄을 바꿀 수 있어서 붙임표가 필요 없어요.',
    tips: ['제목에는 manual 을 줘서 되돌려요. 큰 글자가 나뉘면 뜻을 잡다가 걸려요.', '두세 줄 이어서 붙임표가 나오면 지저분해요. 칸을 조금 넓히거나 글자를 줄여서 풀어요.', '너무 짧게 나뉘면 hyphenate-limit-chars 로 나눌 낱말의 길이를 정해요. 사파리는 27.3(2026년)부터 돼요.'],
    demo: {
      html: `<p class="box" lang="en">
  Tomorrow brings intermittent thunderstorms
  throughout the mountainous countryside.
</p>`,
      css: '.box { width: 178px; margin: 0; padding: 8px 14px; border-top: 5px solid #16205e; background: #fbf6e9; font-family: Georgia, serif; font-size: 17px; line-height: 1.4; text-align: justify; }',
      prop: 'hyphens',
      vals: [['auto', '낱말을 나눠서 틈이 고르게 메워져요'], ['manual', '낱말이 통째로 넘어가서 하얀 틈이 벌어져요 (초깃값)']],
    },
    see: ['hyphens', 'text-align-justify', 'html:attr-lang', 'hyphenate-limit-chars', 'hyphenate-character', 'make-newspaper'],
    kw: '하이픈 자동 하이픈 영어 줄바꿈 단어 나누기 붙임표 하이픈안나옴 신문 영어 lang 음절',
  },
  // ── 쓰는 방향
  {
    id: 'vertical-rl', name: 'writing-mode: vertical-rl', ko: '오른쪽부터 세로쓰기', cat: 'text', lv: 2, kind: 'val',
    easy: '글을 위에서 아래로 쓰고 다음 줄은 왼쪽에 놓아요. 옛 책과 시, 초대장처럼 오른쪽부터 읽는 세로쓰기예요.',
    pro: '상자의 시작이 오른쪽 위가 돼요. 먼저 적은 제목이 맨 오른쪽 줄에 오고, 넘친 글은 왼쪽으로 삐져나가요. 높이를 안 정하면 화면 높이만큼 내려간 뒤에야 줄이 바뀌어요. 한글과 한자는 서 있고, 영어와 숫자는 오른쪽으로 누워요.',
    tips: ['height 나 inline-size 로 한 줄의 길이를 먼저 정해요. 줄마다 열두 자 안팎이면 눈이 편해요.', '넘겨 보는 긴 글이면 overflow-x: auto 를 줘요. 글의 처음인 오른쪽 끝부터 보이고 scrollLeft 는 음수로 움직여요.', 'text-align: center 를 주면 좌우가 아니라 위아래 가운데로 모여요. 글이 흐르는 쪽이 세로라서 그래요.'],
    demo: {
      html: `<article class="box">
  <h3>첫눈</h3>
  <p>지붕은 하얀 모자</p>
  <p>골목은 하얀 길</p>
  <p>발자국은 나 먼저</p>
</article>`,
      css: `.box { width: fit-content; padding: 8px 14px; border: 4px double #b3400a; background: #fbf3dc; text-align: start; }
h3 { margin: 0; color: #b3400a; font-size: 25px; line-height: 1.7; }
p { margin: 0; font-size: 15px; line-height: 2.1; }`,
      prop: 'writing-mode',
      vals: [['vertical-rl', '제목이 오른쪽 끝에서 시작해요'], ['vertical-lr', '줄이 왼쪽부터 쌓여서 제목이 왼쪽 끝이에요'], ['horizontal-tb', '우리가 늘 보는 가로쓰기예요 (초깃값)']],
    },
    see: ['writing-mode', 'vertical-lr', 'orientation-upright', 'text-combine-upright', 'idea-logical', 'html:ruby'],
    kw: '세로쓰기 세로 글씨 위에서 아래로 옛날 책 시 세로 간판 글자 세로로 초대장 버티컬',
  },
  {
    id: 'vertical-lr', name: 'writing-mode: vertical-lr', ko: '왼쪽부터 세로쓰기', cat: 'text', lv: 3, kind: 'val',
    easy: '글을 위에서 아래로 쓰고 다음 줄은 오른쪽에 놓아요. 가로로 읽는 화면에 세로 글자를 끼울 때 왼쪽부터 읽혀서 자연스러워요.',
    pro: '글자가 서는 모양은 vertical-rl 과 같고 줄이 쌓이는 쪽만 반대예요. 그래서 글이 한 줄뿐이면 둘은 똑같아 보여요. 블록의 시작이 왼쪽이라 margin-block-start 와 border-block-start 는 왼쪽에 붙어요. 플렉스에 주면 row 는 위에서 아래로, column 은 왼쪽에서 오른쪽으로 놓여요. 몽골 글자가 이 차례로 써요.',
    tips: ['세로 슬라이더도 이 값으로 만들어요. input type="range" 에 direction: rtl 까지 주면 위로 갈수록 커져요.', '크롬 124, 사파리 17.4(2024년)부터는 단추와 입력 칸도 함께 세로로 서요. 그 전 판에서는 가로로 남아요.', '왼쪽 벽에 기댄 이름표는 sideways-lr 이 나아요. 영어와 숫자가 아래에서 위로 읽혀요.'],
    demo: {
      html: `<ul class="box">
  <li>월 맑음</li>
  <li>화 흐림</li>
  <li>수 비</li>
  <li>목 눈</li>
</ul>`,
      css: `.box { width: fit-content; margin: 0; padding: 0; list-style: none; font-size: 21px; font-weight: 700; line-height: 1.4; text-align: start; }
li { padding-block: 5px; padding-inline: 14px 24px; background: #dbe1ff; }
li:nth-child(even) { background: #eef0ff; }
li:first-child { background: #3451c6; color: #fff; }`,
      prop: 'writing-mode',
      vals: [['vertical-lr', '월요일이 왼쪽 첫 줄이에요'], ['vertical-rl', '월요일이 오른쪽 끝으로 가요'], ['horizontal-tb', '가로로 쓰고 위에서 아래로 쌓여요 (초깃값)']],
    },
    see: ['writing-mode', 'vertical-rl', 'sideways-lr', 'html:input-range', 'direction', 'idea-logical'],
    kw: '세로쓰기 왼쪽부터 세로 글자 몽골 세로 슬라이더 세로 막대 레인지 세로로 글자 세우기',
  },
  {
    id: 'sideways-lr', name: 'writing-mode: sideways-lr', ko: '아래에서 위로 눕히기', cat: 'text', lv: 3, kind: 'val', since: 2025,
    easy: '가로로 쓴 글을 왼쪽으로 통째로 돌려 아래에서 위로 읽게 해요. 그래프의 세로축 이름처럼 왼쪽 벽에 기댄 짧은 글에 써요.',
    pro: 'vertical-lr 은 한글을 세우지만 이 값은 한글까지 모든 글자를 왼쪽으로 90도 눕혀요. 다음 줄은 오른쪽에 쌓여요. transform 으로 돌린 글자는 돌기 전의 넓은 자리를 그대로 차지하는데, 이 값은 돌아간 모양만큼만 차지해서 옆 요소가 바짝 붙어요. 위에서 아래로 눕히는 값은 sideways-rl 이에요.',
    tips: ['사파리 18.3 까지는 몰라요. vertical-rl 에 text-orientation: sideways 와 rotate: 180deg 를 함께 주면 같은 모양이 돼요.', '고개를 기울여야 읽히는 글이에요. 축 이름이나 탭 이름처럼 한두 낱말에만 써요.', '한글만 있는 이름표면 vertical-lr 로 세우는 편이 더 빨리 읽혀요.'],
    demo: {
      html: `<div class="chart">
  <b class="box">기온 (°C)</b>
  <div><i>월</i><i>화</i><i>수</i><i>목</i><i>금</i></div>
</div>`,
      css: `.chart { display: flex; align-items: center; gap: 8px; width: 236px; }
.box { color: #b3400a; font-size: 20px; line-height: 1.3; }
.chart div { display: flex; flex: 1; align-items: end; gap: 7px; height: 136px; padding: 0 8px; border: solid #16205e; border-width: 0 0 3px 3px; }
i { display: grid; flex: 1; align-items: end; height: 42%; background: #b9c8ff; font-style: normal; }
i:nth-child(2) { height: 58%; }
i:nth-child(3) { height: 90%; background: #ffd65a; }
i:nth-child(4) { height: 74%; }`,
      prop: 'writing-mode',
      vals: [['sideways-lr', '아래에서 위로 읽혀요'], ['vertical-lr', '한글은 서고 괄호와 영어는 오른쪽으로 누워요'], ['horizontal-tb', '이름이 옆으로 자리를 차지해 막대가 좁아져요 (초깃값)']],
    },
    see: ['writing-mode', 'vertical-lr', 'text-orientation', 'rotate', 'fn-rotate'],
    kw: '글자 옆으로 눕히기 세로축 이름 그래프 y축 글자 돌리기 90도 왼쪽으로 회전 책등 사이드웨이',
  },
  {
    id: 'direction-rtl', name: 'direction: rtl', ko: '오른쪽부터 놓기', cat: 'text', lv: 3, kind: 'val',
    easy: '글과 칸이 오른쪽에서 시작하게 해요. 아랍어나 히브리어 화면에서 글뿐 아니라 단추와 메뉴의 자리까지 거울처럼 뒤집을 때 써요.',
    pro: '따라 뒤집히는 것은 글의 시작 쪽, 목록의 점, 표의 열, 플렉스와 그리드의 차례예요. 그대로 남는 것은 left 와 margin-left 처럼 왼쪽 오른쪽을 못 박은 속성, 그림, 그림자예요. 앞으로 가기 화살표 같은 그림은 scale: -1 1 로 직접 뒤집어요. 한글과 영어의 글자 차례는 바뀌지 않아요. 진짜 페이지라면 CSS 보다 html 의 dir="rtl" 로 적어요.',
    tips: ['왼쪽부터 쓰는 화면에도 dir="rtl" 을 잠깐 적어 봐요. left 로 못 박아 둔 곳이 바로 드러나요.', '아랍어 글에 섞인 전화번호와 영어 주소는 차례가 꼬여 보여요. bdi 로 감싸면 제 차례로 돌아와요.', ':dir(rtl) 선택자는 HTML 의 dir 만 봐요. CSS 로만 방향을 바꾸면 골라지지 않아요.'],
    demo: {
      html: `<div class="box" lang="ar">
  <header><i></i><b>الطقس اليوم</b><span>+</span></header>
  <p>القاهرة <b>25°</b></p>
</div>
<small>오늘의 날씨, 카이로 25도</small>`,
      css: `.box { overflow: hidden; width: 232px; border-radius: 14px; background: #dbe1ff; }
header { display: flex; align-items: center; gap: 12px; padding: 8px 16px; background: #16205e; color: #fff; font-size: 19px; }
i { width: 20px; height: 7px; border: solid #ffd65a; border-width: 3px 0; }
span { margin-inline-start: auto; color: #ffd65a; font-size: 26px; line-height: 1.2; }
.box p { display: flex; justify-content: space-between; margin: 0; padding: 12px 16px; font-size: 23px; }
small { display: block; margin-top: 10px; color: #555; font-size: 13px; }`,
      prop: 'direction',
      vals: [['rtl', '글도 메뉴 단추도 오른쪽부터 놓여요'], ['ltr', '아랍어인데 왼쪽부터 놓여서 어색해요 (초깃값)']],
    },
    see: ['direction', 'text-start', 'dir', 'idea-logical', 'html:dir-rtl', 'html:bdi'],
    kw: '오른쪽에서 왼쪽 아랍어 히브리어 화면 뒤집기 rtl 거울 방향 바꾸기 다국어 좌우반전',
  },
  {
    id: 'orientation-upright', name: 'text-orientation: upright', ko: '영어도 똑바로 세우기', cat: 'text', lv: 3, kind: 'val', since: 2020,
    easy: '세로쓰기에 섞인 영어와 숫자를 눕히지 않고 한 글자씩 똑바로 세워요. 세로로 거는 간판이나 책등 제목에 써요.',
    pro: '한글과 한자는 처음부터 서 있어서 영어와 숫자만 달라져요. 글자마다 한 칸씩 내려가니 눕혔을 때보다 두 배쯤 길어져요. I 처럼 홀쭉한 글자와 W 처럼 넓은 글자가 섞여도 가운데를 맞춰 서요. 낱말이 한 덩어리로 안 보여서, 대여섯 글자가 넘는 영어에는 맞지 않아요.',
    tips: ['영어 글자 사이가 벌어져 보여요. 영어만 span 으로 감싸고 letter-spacing 에 -0.1em 쯤 음수를 줘요.', '소문자는 키가 제각각이라 들쭉날쭉해요. 세로로 세울 영어는 대문자로 적어요.', '12월의 12 처럼 두 자리를 한 칸에 나란히 넣으려면 text-combine-upright: all 을 써요.'],
    demo: {
      html: `<div class="pole">
  <b class="box">JEJU 민박</b>
  <b class="box">CAFE 구름</b>
</div>`,
      css: `.pole { display: flex; gap: 26px; padding: 0 30px; border-top: 8px solid #8a6a4a; }
.box { padding: 5px 9px; writing-mode: vertical-rl; border-radius: 0 0 10px 10px; background: #16205e; color: #ffd65a; font-size: 16px; line-height: 1.4; }
.box + .box { background: #1f6b4f; color: #fff; }`,
      prop: 'text-orientation',
      vals: [['upright', '영어도 한 글자씩 서요'], ['mixed', '한글은 서고 영어만 누워요 (초깃값)'], ['sideways', '한글까지 모두 누워요']],
    },
    see: ['text-orientation', 'vertical-rl', 'text-combine-upright', 'writing-mode', 'letter-spacing'],
    kw: '세로쓰기 영어 세우기 숫자 세우기 세로 간판 영어눕는문제 업라이트 세로 영어 똑바로',
  },
  {
    id: 'break-spaces', name: 'white-space: break-spaces', ko: '줄 끝 빈칸도 넘기기', cat: 'text', lv: 3, kind: 'val', since: 2020,
    easy: '띄어쓰기를 하나도 버리지 않고, 줄 끝에 온 것까지 다음 줄로 넘겨서 보여 줘요. 빈칸을 몇 번 눌렀는지 보여야 하는 입력 화면에 써요.',
    pro: 'pre-wrap 도 띄어쓰기를 살리지만, 줄 끝에 걸린 빈칸은 줄을 안 바꾸고 상자 밖으로 흘려보내요. 그래서 몇 칸인지 알 수 없어요. 이 값은 빈칸도 글자처럼 다뤄서, 줄이 차면 빈칸과 빈칸 사이에서도 줄을 바꿔요. 빈칸이 줄 안에 다 들어갈 때는 둘이 똑같아 보여요.',
    tips: ['읽는 글에는 pre-wrap 이 나아요. 이 값은 다음 줄 앞에 빈칸이 생겨서 들여쓴 글처럼 보여요.', 'textarea 뒤에 같은 글을 겹쳐서 색을 칠한다면 두 상자의 white-space 를 똑같이 맞춰요. 다르면 줄이 어긋나요.', '빈칸은 눈에 안 보여요. 잘 되는지 볼 때는 mark 로 감싸서 배경색을 깔아 봐요.'],
    demo: {
      html: '<p class="box">우산 챙겼지?<mark>              </mark>응!</p>',
      css: `.box { width: 196px; margin: 0 auto; border: 3px solid #3451c6; background: #fff; font-size: 27px; line-height: 1.7; text-align: left; }
mark { background: #ffd65a; }`,
      prop: 'white-space',
      vals: [['break-spaces', '남은 빈칸이 다음 줄로 넘어가요'], ['pre-wrap', '넘친 빈칸은 줄을 안 바꾸고 밖으로 흘러요'], ['normal', '빈칸 열네 개가 한 칸으로 줄어요 (초깃값)']],
    },
    see: ['white-space', 'space-pre-wrap', 'white-space-collapse', 'space-pre', 'html:textarea'],
    kw: '빈칸 유지 공백 여러 개 줄 끝 공백 스페이스 살리기 띄어쓰기 사라짐 글자 세기 브레이크 스페이스',
  },
  {
    id: 'line-break-anywhere', name: 'line-break: anywhere', ko: '아무 데서나 줄바꿈', cat: 'text', lv: 3, kind: 'val', since: 2020,
    easy: '글자든 문장 부호든 가리지 않고 줄이 차는 자리에서 바로 끊어요. 터미널 화면이나 긴 암호문처럼 칸을 빈틈없이 채워 보여 줄 때 써요.',
    pro: '줄바꿈을 막는 규칙을 모두 꺼요. 보통은 느낌표나 닫는 괄호가 줄 맨 앞에 오지 않게 앞 글자와 묶어서 옮기는데, 이 값이면 그 사이도 끊어요. word-break: break-all 은 글자 사이만 풀어 주고 부호 앞은 지켜서, !!!! 처럼 부호만 길게 이어지면 넘쳐요. hyphens: auto 를 같이 줘도 붙임표는 안 붙어요.',
    tips: ['읽는 글에 걸면 마침표가 줄 첫머리에 혼자 떨어져요. 코드와 번호에만 써요.', '고정폭 글꼴에 너비를 ch 로 주면 줄마다 글자 수가 같아져요. 40ch 면 영어와 숫자가 마흔 자씩 들어가요.', '이름이 닮은 overflow-wrap: anywhere 는 끊을 곳이 없어 넘칠 때만 끊어요. 글 속의 긴 링크에는 그쪽을 써요.'],
    demo: {
      html: '<p class="box">눈이다!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!</p>',
      css: '.box { width: 176px; margin: 0; padding: 12px 16px; border-radius: 20px 20px 20px 4px; background: #dbe1ff; color: #16205e; font-size: 28px; font-weight: 700; line-height: 1.4; text-align: left; }',
      prop: 'line-break',
      vals: [['anywhere', '느낌표 사이에서도 줄이 바뀌어요'], ['auto', '느낌표를 떼어 놓지 못해 밖으로 나가요 (초깃값)']],
    },
    see: ['line-break', 'wrap-anywhere', 'break-all', 'break-keep-all', 'unit-ch', 'why-long-word'],
    kw: '느낌표 넘침 아무데서나 줄바꿈 문장부호 줄바꿈 ㅋㅋㅋㅋ 글자수 맞추기 터미널 해시 암호',
  },
  // ── 목록의 점과 번호
  {
    id: 'marker-circle', name: 'list-style-type: circle', ko: '속 빈 동그라미 점', cat: 'listtable', lv: 2, kind: 'val',
    easy: '목록의 점을 속 빈 동그라미로 그려요. 까만 점보다 가벼워 보여서, 큰 항목 아래에 딸린 작은 항목을 늘어놓을 때 써요.',
    pro: '목록을 겹치면 브라우저가 바깥은 disc, 그 안은 circle, 세 겹째부터는 square 로 저절로 바꿔요. 그래서 안쪽 목록이라면 안 적어도 이 모양이에요. 층마다 달라지는 것이 싫으면 ul ul 에 list-style-type: inherit 을 줘서 바깥 모양을 따르게 해요. 동그라미 선의 굵기는 따로 못 정해요.',
    tips: ['설문지의 고르는 칸과 닮았어요. 하나를 고르는 목록이라면 input type="radio" 로 만들어요.', '동그라미가 작으면 li::marker 에 font-size 를 줘요. 글자는 그대로이고 점만 커져요.', '점과 글 사이를 벌리려면 li 에 padding-left 를 줘요. 점은 제자리에 있고 글만 밀려나요.'],
    demo: {
      html: `<ul>
  <li>가방에 넣을 것
    <ul class="box">
      <li>우산</li>
      <li>충전기</li>
      <li>물병</li>
    </ul>
  </li>
</ul>`,
      css: `ul { margin: 0; padding-left: 34px; font-size: 22px; line-height: 1.55; text-align: left; }
.box li::marker { color: #b3400a; font-size: 26px; }`,
      prop: 'list-style-type',
      vals: [['circle', '안쪽 목록의 점은 속이 비었어요'], ['disc', '바깥 목록과 똑같은 까만 점이에요 (초깃값)'], ['square', '네모난 점이에요']],
    },
    see: ['list-style-type', 'marker-square', 'marker', 'marker-none', 'list-style-position', 'html:ul'],
    kw: '빈 동그라미 목록 점 모양 하위 목록 안쪽 목록 동그란 점 서클 불릿 중첩 리스트',
  },
  {
    id: 'marker-square', name: 'list-style-type: square', ko: '속 찬 네모 점', cat: 'listtable', lv: 2, kind: 'val',
    easy: '목록의 점을 속이 찬 네모로 그려요. 둥근 점보다 딱딱하고 또렷해서 안내문, 보고서, 규칙처럼 반듯한 글에 어울려요.',
    pro: '네모는 글자 크기를 따라 커지고, 정확한 크기와 높이는 브라우저마다 조금씩 달라요. 색은 글자색을 따라가니 네모만 물들이려면 li::marker 에 color 를 줘요. ul 에 한 번 적으면 li 에 모두 들어가지만 그 안의 ul 까지는 안 들어가요. 브라우저가 안쪽 목록에 circle 을 따로 적어 두었기 때문이에요.',
    tips: ['보고서에서 보던 큼직한 ■ 가 필요하면 list-style-type: "■ " 처럼 글자를 바로 적어요.', '속 빈 네모는 값이 따로 없어요. "□ " 를 적거나, 정말 체크하는 목록이면 input type="checkbox" 를 써요.'],
    demo: {
      html: `<div class="notice">
  <b>눈길 안내</b>
  <ul class="box">
    <li>버스는 20분 늦어요</li>
    <li>계단은 천천히 걸어요</li>
    <li>산길은 문을 닫아요</li>
  </ul>
</div>`,
      css: `.notice { width: 206px; padding: 6px 16px 8px; border-top: 6px solid #16205e; background: #eef0ff; text-align: left; }
b { font-size: 20px; }
ul { margin: 4px 0 0; padding-left: 24px; font-size: 18px; line-height: 1.5; }
li::marker { color: #b3400a; font-size: 22px; }`,
      prop: 'list-style-type',
      vals: [['square', '네모난 점이라 딱딱하고 또렷해요'], ['disc', '둥근 점이에요 (초깃값)'], ['circle', '속 빈 동그라미예요']],
    },
    see: ['list-style-type', 'marker-circle', 'marker-string', 'marker', 'why-list-dot', 'html:make-notice-page'],
    kw: '네모 점 목록 네모 사각형 불릿 까만 네모 스퀘어 점 색 바꾸기 보고서 목록',
  },
  {
    id: 'marker-leading-zero', name: 'list-style-type: decimal-leading-zero', ko: '01, 02 두 자리 번호', cat: 'listtable', lv: 2, kind: 'val',
    easy: '목록 번호를 01, 02, 03 처럼 두 자리로 맞춰요. 잡지의 차례나 일하는 순서처럼 번호를 크게 내세운 목록에 써요.',
    pro: '1 부터 9 까지만 앞에 0 을 붙이고 10 부터는 그대로예요. 그래서 100 이 넘는 목록은 자릿수가 다시 어긋나요. 번호 뒤에는 보통 번호처럼 마침표가 붙어요. counter() 에도 이 이름을 적을 수 있어서, ::before 에 counter(step, decimal-leading-zero) 로 쓰면 마침표 없이 01 만 나와요.',
    tips: ['번호만 크게 하려면 li::marker 에 font-size 와 color 를 줘요. 글과 밑선이 맞춰진 채로 커져요.', '커진 번호가 왼쪽 밖으로 잘리면 ol 의 padding-left 를 넓혀요.', '001 처럼 세 자리로 맞추려면 @counter-style 에 pad: 3 "0" 을 적어서 새 이름을 만들어요.'],
    demo: {
      html: `<ol class="box">
  <li>숙소 정하기</li>
  <li>기차표 사기</li>
  <li>짐 싸기</li>
</ol>`,
      css: `.box { width: 140px; margin: 0; padding-left: 74px; font-size: 20px; line-height: 1.3; text-align: left; }
li { padding: 3px 0; border-bottom: 1px solid #b9c0d4; }
li::marker { color: #3451c6; font-size: 34px; font-weight: 800; }`,
      prop: 'list-style-type',
      vals: [['decimal-leading-zero', '한 자리 번호 앞에 0 이 붙어요'], ['decimal', '보통 번호예요. ol 의 처음 모양이에요'], ['upper-alpha', 'A, B, C 예요']],
    },
    see: ['list-style-type', 'marker', 'at-counter-pad', 'counter-increment', 'make-number-list', 'make-number-heading'],
    kw: '01 02 03 번호 앞에 0 붙이기 두자리 숫자 목차 번호 잡지 차례 제로 단계 번호 순서',
  },
  {
    id: 'marker-lower-roman', name: 'list-style-type: lower-roman', ko: '소문자 로마 숫자', cat: 'listtable', lv: 3, kind: 'val',
    easy: '목록 번호를 i, ii, iii 로 매겨요. 각주, 책 머리말의 쪽수, 큰 조항에 딸린 작은 조항처럼 본문의 1, 2, 3 과 섞이면 안 되는 곳에 써요.',
    pro: '1 부터 3999 까지 적을 수 있고, 0 이나 4000 부터는 보통 숫자로 돌아가요. HTML 의 ol type="i" 와 모양이 같아요. 조항처럼 번호를 글에서 부르는 문서라면 HTML 에 적어 둬야 CSS 를 못 불러와도 번호가 안 바뀌어요. 이 값은 모양만 바꾸는 곳에 알맞아요.',
    tips: ['번호는 오른쪽 끝을 맞춰 서요. i 와 viii 이 섞이면 왼쪽이 들쭉날쭉한데, 고장이 아니에요.', '삐침이 없는 글꼴에서는 i 와 l 과 1 이 닮아 보여요. li::marker 에 font-family: serif 를 줘요.', '글 속의 작은 번호는 목록이 만들어 주지 않아요. sup 에 i, ii 를 직접 적고 링크로 이어요.'],
    demo: {
      html: `<p>첫 배<sup>i</sup>는 여섯 시, 막배<sup>ii</sup>는
  다섯 시, 쉬는 날<sup>iii</sup>은 월요일.</p>
<ol class="box">
  <li>겨울에는 일곱 시</li>
  <li>바람이 세면 네 시</li>
  <li>연휴에는 안 쉬어요</li>
</ol>`,
      css: `p { width: 236px; margin: 0; padding-bottom: 8px; border-bottom: 2px solid #8b93ad; font-size: 16px; text-align: left; word-break: keep-all; }
sup { padding: 0 2px; color: #b3400a; font-weight: 700; line-height: 0; }
ol { margin: 8px 0 0; padding-left: 34px; font-size: 17px; text-align: left; }
li::marker { color: #b3400a; font-weight: 700; }`,
      prop: 'list-style-type',
      vals: [['lower-roman', '글 속의 i, ii, iii 과 짝이 맞아요'], ['upper-roman', '대문자 I, II, III 이에요'], ['decimal', '1, 2, 3 이라 글 속의 표시와 안 맞아요']],
    },
    see: ['list-style-type', 'marker-roman', 'marker-alpha', 'html:attr-ol-type', 'html:make-footnote', 'html:sup'],
    kw: '로마 숫자 소문자 i ii iii 각주 번호 머리말 쪽수 조항 번호 로만 작은 로마자',
  },
  {
    id: 'marker-korean-formal', name: 'list-style-type: korean-hangul-formal', ko: '일, 이, 삼 번호', cat: 'listtable', lv: 3, kind: 'val', since: 2021,
    easy: '목록 번호를 일, 이, 삼 처럼 한글로 적어요. 서약서, 상장, 옛 규칙처럼 숫자 대신 글로 번호를 매기는 문서에 써요.',
    pro: '10 은 십이 아니라 일십, 100 은 일백이에요. 은행에서 금액을 한글로 적을 때처럼 앞의 일을 빼지 않는 꼴이에요. 번호 뒤에는 마침표가 아니라 쉼표가 붙어요. 0 은 영이고, 음수에는 앞에 마이너스가 붙어요. 같은 수를 한자로 적는 짝이 korean-hanja-formal 이에요.',
    tips: ['가, 나, 다 로 매기는 값은 이름이 비슷한 hangul 이에요. 크롬과 사파리에서만 돼요.', '쉼표를 마침표로 바꾸려면 @counter-style 에 system: extends korean-hangul-formal 과 suffix: ". " 를 적어요.', '하나, 둘, 셋 이나 첫째, 둘째 로 세는 값은 없어요. @counter-style 의 symbols 에 낱말을 적어 만들어요.'],
    demo: {
      html: `<ol class="box" start="9">
  <li>쓰레기는 되가져가요</li>
  <li>밤에는 조용히 걸어요</li>
  <li>꽃은 눈으로만 봐요</li>
</ol>`,
      css: `.box { width: 168px; margin: 0; padding: 14px 10px 14px 72px; border-left: 8px solid #4f7a5a; background: #edf4e8; font-size: 18px; line-height: 2; text-align: left; }
li::marker { color: #35603f; font-weight: 700; }`,
      prop: 'list-style-type',
      vals: [['korean-hangul-formal', '구 다음이 십이 아니라 일십이에요'], ['decimal', '9, 10, 11 이에요. ol 의 처음 모양이에요'], ['korean-hanja-informal', '九, 十, 十一 이에요']],
    },
    see: ['list-style-type', 'marker-hanja', 'marker-hangul', 'at-counter-style', 'at-counter-suffix', 'html:attr-reversed-start'],
    kw: '한글 숫자 번호 일이삼 일 이 삼 한글로 번호 서약서 상장 규칙 번호 일십 한글 목록',
  },
  {
    id: 'marker-hanja', name: 'list-style-type: korean-hanja-formal', ko: '획 많은 한자 번호', cat: 'listtable', lv: 3, kind: 'val', since: 2021,
    easy: '목록 번호를 壹, 貳, 參 처럼 획이 많은 한자로 적어요. 옛 문서나 계약서의 엄숙한 느낌을 낼 때 써요.',
    pro: '쉬운 한자 一 은 획 하나만 더 그어도 二 가 돼요. 그래서 돈을 적는 문서에는 고치기 어려운 이런 글자를 썼고, 이것을 갖은자라고 불러요. 달라지는 글자는 壹, 貳, 參 과 10 을 뜻하는 拾, 1000 을 뜻하는 仟 뿐이에요. 4 부터 9 까지는 四, 五 처럼 쉬운 한자로 나와요. 11 은 壹拾壹, 100 은 壹百 이에요. 번호 뒤에는 쉼표가 붙어요.',
    tips: ['못 읽는 사람이 많아요. 번호로 찾아가야 하는 규칙은 숫자로 매기고 이 값은 꾸밈에만 써요.', '쉬운 한자 一, 二, 三 이면 korean-hanja-informal 이에요. 10 도 앞에 一 을 붙이지 않고 十 으로 적어요.', '일본식 문서라면 japanese-formal 을 써요. 壱, 弐 로 글자 모양이 달라요.'],
    demo: {
      html: `<ol class="box">
  <li>배는 함께 탄다</li>
  <li>짐은 나눠 든다</li>
  <li>표는 내가 산다</li>
</ol>`,
      css: `.box { width: fit-content; margin: 0; padding: 36px 16px 4px; writing-mode: vertical-rl; border: 1px solid #b89b62; background: #f6ecd2; font-size: 14px; line-height: 3.2; text-align: start; }
li::marker { color: #b3400a; font-size: 22px; font-weight: 700; }`,
      prop: 'list-style-type',
      vals: [['korean-hanja-formal', '줄 맨 위에 壹, 貳, 參 이 서요'], ['korean-hanja-informal', '쉬운 한자 一, 二, 三 이에요'], ['decimal', '보통 번호예요. ol 의 처음 모양이에요']],
    },
    see: ['list-style-type', 'marker-korean-formal', 'marker-hangul', 'vertical-rl', 'at-counter-style'],
    kw: '한자 번호 갖은자 일이삼 한자 壹貳參 계약서 옛날 문서 차용증 한자 숫자 목록',
  },
  {
    id: 'marker-disclosure', name: 'list-style-type: disclosure-closed', ko: '접힌 목록의 세모', cat: 'listtable', lv: 3, kind: 'val', since: 2021,
    easy: '목록 앞에 오른쪽을 가리키는 세모를 그려요. 누르면 펼쳐질 것이 있다는 뜻이라, 접는 목록이나 폴더 목록을 만들 때 써요.',
    pro: 'details 를 열고 닫는 summary 앞의 세모와 같은 모양이에요. 펼쳤을 때의 짝은 아래를 가리키는 disclosure-open 이에요. 글의 방향을 따라가서, 아랍어처럼 오른쪽에서 시작하는 글에서는 왼쪽을 가리켜요. 모양만 그리는 값이라 눌러도 아무 일도 없어요. 여닫는 일은 details 나 자바스크립트가 맡아요.',
    tips: ['질문과 답을 접는 목록은 details 로 만들어요. 세모도 키보드로 여닫기도 저절로 따라와요.', '이 세모에는 돌아가는 움직임을 줄 수 없어요. 빙글 돌리려면 점을 없애고 ::before 로 그려요.', '펼친 줄은 li:has([aria-expanded="true"]) 로 골라 disclosure-open 을 줘요. 낭독기가 듣는 상태와 늘 맞아요.'],
    demo: {
      html: `<ul class="box">
  <li>표는 언제 열려요?</li>
  <li>비가 오면 쉬나요?</li>
  <li>짐은 어디에 맡겨요?</li>
</ul>`,
      css: `.box { width: 236px; margin: 0; padding: 0; list-style-position: inside; font-size: 19px; text-align: left; }
li { padding: 8px 12px; border-bottom: 1px solid #b9c0d4; }
li::marker { color: #3451c6; }`,
      prop: 'list-style-type',
      vals: [['disclosure-closed', '오른쪽을 가리켜서 펼칠 것이 있어 보여요'], ['disclosure-open', '아래를 가리켜서 이미 펼친 것처럼 보여요'], ['disc', '그냥 늘어놓은 목록이에요 (초깃값)']],
    },
    see: ['list-style-type', 'marker', 'html:summary', 'html:details', 'html:make-faq', 'make-accordion'],
    kw: '세모 목록 삼각형 화살표 목록 접기 펼치기 폴더 목록 토글 세모 디스클로저 트리 메뉴',
  },
  {
    id: 'marker-greek', name: 'list-style-type: lower-greek', ko: '그리스 글자 번호', cat: 'listtable', lv: 3, kind: 'val',
    easy: '목록 번호를 α, β, γ 로 매겨요. 삼각형의 각이나 실험 조건처럼 그리스 글자로 부르는 것을 차례로 적을 때 써요.',
    pro: '스물네 글자를 차례로 쓰고, 스물다섯째부터는 αα, αβ 처럼 두 글자가 돼요. 낱말 끝에서만 쓰는 ς 는 건너뛰어요. 대문자로 매기는 upper-greek 은 표준에 없는 이름이라 브라우저마다 다르게 나와요. 필요하면 @counter-style 에 system: alphabetic 과 symbols 를 적어서 만들어요.',
    tips: ['ν 와 ο 는 영어 v, o 와 구별이 안 돼요. 열두 개가 넘는 목록에는 맞지 않아요.', '글에서 각 α 라고 부를 것이면 번호에 기대지 않아요. 목록의 순서를 바꾸면 글자도 따라 바뀌어요.'],
    demo: {
      html: `<div class="hill">
  <svg viewBox="0 0 134 90" width="134" height="90">
    <path d="M6 80H122V13z"/>
    <text x="42" y="76">α</text>
    <text x="108" y="75">β</text>
    <text x="112" y="42">γ</text>
  </svg>
  <ol class="box">
    <li>30°</li>
    <li>90°</li>
    <li>60°</li>
  </ol>
</div>`,
      css: `.hill { display: flex; align-items: center; gap: 10px; }
path { fill: #dbe1ff; stroke: #3451c6; stroke-width: 3; stroke-linejoin: round; }
text { fill: #b3400a; font-size: 20px; font-weight: 700; text-anchor: middle; }
ol { margin: 0; padding-left: 36px; font-size: 24px; line-height: 1.6; text-align: left; }
li::marker { color: #b3400a; font-weight: 700; }`,
      prop: 'list-style-type',
      vals: [['lower-greek', '그림의 α, β, γ 와 짝이 맞아요'], ['lower-alpha', 'a, b, c 예요. 그림과 달라서 헷갈려요'], ['decimal', '보통 번호예요. ol 의 처음 모양이에요']],
    },
    see: ['list-style-type', 'marker-alpha', 'marker-lower-roman', 'at-counter-system', 'at-counter-symbols'],
    kw: '알파 베타 감마 그리스 문자 각도 이름 수학 번호 α β γ 그리스어 목록 물리',
  },
  // ── 표
  {
    id: 'collapse-collapse', name: 'border-collapse: collapse', ko: '맞닿은 선 합치기', cat: 'listtable', lv: 2, kind: 'val',
    easy: '맞닿은 칸의 테두리를 한 줄로 합쳐요. 칸마다 그은 선이 두 겹으로 보이고 사이가 벌어진 표를 반듯한 모눈으로 만들 때 써요.',
    pro: '한 선을 두 칸이 함께 쓰니, 서로 다른 테두리를 적으면 하나만 남아요. 굵은 쪽이 이겨서 한 칸의 테두리만 굵게 해도 옆 칸의 선까지 덮어요. 굵기와 모양이 같고 색만 다르면 칸, 줄, 표의 차례로 안쪽 것이 이겨요. border-style: hidden 은 굵기를 따지지 않고 그 선을 지워 버려요.',
    tips: ['선 하나만 없애려면 none 이 아니라 hidden 을 줘요. none 은 옆 칸이 적은 선에 져요.', '머리 줄을 position: sticky 로 붙이면 글만 따라오고 선은 두고 가요. 그런 표는 separate 와 border-spacing: 0 으로 만들어요.', 'table 에 적어야 들어요. td 나 tr 에 적으면 아무 일도 없어요.'],
    demo: {
      html: `<table class="box">
  <tr><th>목</th><th>금</th><th>토</th></tr>
  <tr><td>17</td><td>18</td><td>19</td></tr>
  <tr><td>24</td><td class="day">25</td><td>26</td></tr>
  <tr><td>31</td><td>1</td><td>2</td></tr>
</table>`,
      css: `th, td { width: 54px; padding: 3px 0; border: 2px solid #7b88d9; background: #fff; font-size: 18px; text-align: center; }
th { background: #dbe1ff; }
.day { border: 5px solid #b3400a; font-weight: 700; }`,
      prop: 'border-collapse',
      vals: [['collapse', '선이 하나로 합쳐지고 굵은 선이 이겨요'], ['separate', '칸마다 제 테두리를 따로 그려요 (초깃값)']],
    },
    see: ['border-collapse', 'border-spacing', 'border-style', 'make-table', 'html:table', 'html:make-calendar'],
    kw: '표 테두리 합치기 표 선 두줄 칸 사이 벌어짐 이중선 없애기 셀 간격 콜랩스 표 한 줄',
  },
  {
    id: 'table-fixed', name: 'table-layout: fixed', ko: '표 칸 너비 지키기', cat: 'listtable', lv: 2, kind: 'val',
    easy: '칸에 든 글이 길든 짧든 정한 너비를 지켜요. 게시판처럼 제목 길이가 제각각인 표에서 번호와 날짜 칸이 밀리지 않게 할 때 써요.',
    pro: '첫 줄에 적은 너비만 따르고 나머지 줄의 글은 보지 않아요. 너비를 안 적은 열은 남은 자리를 똑같이 나눠 가져요. table 에 width 가 없으면 듣지 않으니 width: 100% 를 함께 적어요. 칸이 글에 떠밀리지 않게 되니, 칸에 걸어 둔 text-overflow: ellipsis 도 이때부터 들어요.',
    tips: ['첫 줄이 colspan 으로 합친 제목이면 아래 줄에 적은 너비는 무시돼요. colgroup 의 col 에 적어요.', '휴대폰에서는 너비를 안 적은 열만 좁아져요. table 에 min-width 를 주고 감싼 상자에 overflow-x: auto 를 줘요.'],
    demo: {
      html: `<div class="page">
  <table class="box">
    <tr><th>7</th><td>눈 오는 날 버스 시간 바뀜</td><th>24일</th></tr>
    <tr><th>6</th><td>바닷가 주차장 공사</td><th>23일</th></tr>
    <tr><th>5</th><td>겨울 산길 여는 시각 안내</td><th>21일</th></tr>
  </table>
</div>`,
      css: `.page { width: 210px; padding: 10px 8px; border: 3px solid #16205e; border-radius: 12px; background: #eef0ff; }
table { width: 100%; border-collapse: collapse; font-size: 17px; }
th, td { padding: 6px 3px; border-bottom: 1px solid #aeb8dc; }
th { width: 20px; color: #3451c6; }
th:last-child { width: 38px; white-space: nowrap; }
td { overflow: hidden; text-align: left; text-overflow: ellipsis; white-space: nowrap; }`,
      prop: 'table-layout',
      vals: [['fixed', '번호와 날짜는 제자리, 긴 제목만 … 로 잘려요'], ['auto', '제목이 칸을 밀어서 날짜가 밖으로 나가요 (초깃값)']],
    },
    see: ['table-layout', 'ellipsis', 'why-table-width', 'html:col', 'make-table-scroll', 'html:make-board-list'],
    kw: '표 너비 고정 칸 너비 고정 표 밀림 테이블 넘침 td 말줄임 픽스드 게시판 표 칸똑같이 열 너비안먹힘',
  },
  {
    id: 'caption-bottom', name: 'caption-side: bottom', ko: '표 제목을 아래로', cat: 'listtable', lv: 2, kind: 'val',
    easy: '표의 제목을 표 아래에 보여 줘요. 언제 어디서 잰 값인지처럼, 표를 다 본 뒤에 확인할 글에 어울려요.',
    pro: '보이는 자리만 옮겨요. HTML 에서는 여전히 table 의 첫 자식이라, 낭독기는 표에 들어서면서 이 글을 먼저 읽어요. 제목은 표의 테두리와 배경 밖에 놓이고, 표보다 길면 표의 너비에서 줄을 바꿔요. table 에 준 margin 은 제목까지 합친 덩어리의 바깥에 붙어요.',
    tips: ['표와 붙어 보이면 caption 에 padding-top 을 줘요. table 의 padding 으로는 안 벌어져요.', '표 이름은 위에, 출처는 아래에 두고 싶으면 이름만 caption 으로 적어요. 출처는 표 뒤의 p 에 적어요.'],
    demo: {
      html: `<table class="box">
  <caption>12월 24일 아침 7시에 쟀어요</caption>
  <tr><th>서울</th><td>영하 3도</td></tr>
  <tr><th>부산</th><td>영상 4도</td></tr>
  <tr><th>제주</th><td>영상 8도</td></tr>
</table>`,
      css: `table { width: 216px; border-collapse: collapse; font-size: 18px; }
caption { padding: 7px 0; color: #b3400a; font-size: 15px; font-weight: 700; }
th, td { padding: 4px 14px; border: 1px solid #7b88d9; }
th { background: #dbe1ff; }`,
      prop: 'caption-side',
      vals: [['bottom', '표를 다 본 뒤에 읽게 돼요'], ['top', '표보다 먼저 읽는 자리예요 (초깃값)']],
    },
    see: ['caption-side', 'html:caption', 'html:figcaption', 'html:table', 'collapse-collapse'],
    kw: '표 설명 아래 표 캡션 아래로 출처 적기 표 이름 위치 캡션 위치 표 밑에 글',
  },
] satisfies CssEntry[]

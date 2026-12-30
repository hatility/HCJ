// @규칙: 조건을 걸거나, 바깥 것을 불러오는 특별한 규칙
import type { CssEntry } from '../../types'

export default [
  {
    id: 'at-media', name: '@media', ko: '조건에 맞을 때만', cat: 'at', lv: 2, kind: 'at',
    easy: '화면 너비 같은 조건이 맞을 때만 안에 든 CSS 를 써요. 휴대폰과 PC 에서 다르게 보이게 할 때 써요.',
    pro: '미디어 종류(screen, print)와 미디어 특성(width, prefers-color-scheme 등)을 and, 쉼표, not 으로 엮어요. 조건이 맞아도 명시도는 그대로라서, 같은 선택자면 뒤에 적은 규칙이 이겨요. (width >= 600px) 같은 범위 문법도 쓸 수 있어요.',
    tips: ['작은 화면을 바탕으로 쓰고 min-width 로 큰 화면을 덧붙이면 관리하기 쉬워요.', '기준은 기기 이름이 아니라 내용이 깨지는 너비로 잡아요.', '요소가 놓인 칸의 너비로 바꾸려면 @container 를 써요.'],
    code: `.box {
  padding: 12px;
  background: #dbe1ff;
}

/* 화면 너비가 400픽셀 이상이면 */
@media (min-width: 400px) {
  .box {
    background: #ffd65a;
    font-size: 20px;
  }
}`,
    html: `<div class="box">미리보기의 너비를 바꿔 보세요.</div>`,
    see: ['mq-width', 'mq-prefers-color-scheme', 'at-container', 'idea-responsive', 'at-supports', 'html:attr-media'],
    kw: '미디어쿼리 미디어 쿼리 반응형 모바일 화면 크기 분기점 브레이크포인트 화면크기별 화면크기에따라 다르게',
    mdn: 'Web/CSS/@media',
  },
  {
    id: 'mq-width', name: 'width · min-width · max-width', ko: '화면 너비 조건', cat: 'at', lv: 2, kind: 'at',
    easy: '화면의 가로 길이로 조건을 걸어요. min-width 는 정한 값 이상일 때, max-width 는 정한 값 이하일 때 안의 CSS 를 써요.',
    pro: 'width 는 뷰포트의 너비이고, 세로 스크롤바가 있으면 그 폭도 들어가요. min-width 와 max-width 에 같은 값을 쓰면 그 너비에서 두 조건이 함께 맞아요. (width >= 600px), (400px <= width < 800px) 같은 범위 문법을 쓰면 경계가 또렷해요. 범위 문법은 2023년부터 주요 브라우저가 모두 지원해요. 조건 안의 em 과 rem 은 html 에 정한 글자 크기가 아니라 브라우저의 처음 글자 크기를 따라요.',
    tips: ['확대한 화면의 599.5px 같은 너비는 max-width: 599px 과 min-width: 600px 어디에도 들지 않아요.', '(width < 600px) 과 (width >= 600px) 처럼 범위 문법으로 나누면 경계에 틈이 생기지 않아요.', "JS 에서는 matchMedia('(min-width: 600px)') 로 같은 조건을 읽어요."],
    code: `.small, .big {
  padding: 8px 12px;
  background: #dbe1ff;
}

/* 500px 보다 좁을 때 */
@media (width < 500px) {
  .big { display: none; }
}

/* 500px 이상일 때 */
@media (min-width: 500px) {
  .small { display: none; }
}`,
    html: `<p class="small">좁은 화면용 줄이에요. 지금 화면이 기준보다 좁아요.</p>
<p class="big">넓은 화면용 줄이에요. 지금 화면이 기준과 같거나 넓어요.</p>
<p>CSS 의 500px 두 곳을 모두 300px 또는 800px 로 바꿔 보세요.</p>`,
    see: ['at-media', 'idea-responsive', 'at-container', 'mq-orientation', 'unit-vw', 'js:match-media', 'mq-device-width', 'mq-zoom'],
    kw: '미디어쿼리 미디어 쿼리 반응형 분기점 브레이크포인트 화면크기 모바일 태블릿 데스크톱 범위문법 이상 이하',
    mdn: 'Web/CSS/@media/width',
  },
  {
    id: 'mq-prefers-color-scheme', name: 'prefers-color-scheme', ko: '어두운 모드 조건', cat: 'at', lv: 2, kind: 'at',
    easy: '사용자가 기기를 어두운 모드로 쓰는지 알아내요. 어두운 모드라면 어두운 바탕에 밝은 글자처럼 그에 맞는 색으로 바꿀 수 있어요.',
    pro: '값은 light 와 dark 예요. 운영체제나 브라우저에서 고른 화면 모드를 따라요. @media 안에서 바꾼 것만 달라져요. 폼 단추와 스크롤바 같은 브라우저 기본 부품까지 어둡게 하려면 color-scheme 을 함께 적어요. 색을 사용자 정의 속성에 모아 두고 조건 안에서 값만 바꾸면 고칠 곳이 줄어요.',
    tips: ['개발자 도구에서 어두운 모드를 흉내 내면 기기 설정을 바꾸지 않고도 볼 수 있어요.', 'light-dark( ) 함수와 color-scheme 을 함께 쓰면 @media 없이 두 색을 한 줄에 적을 수 있어요.', "JS 에서는 matchMedia('(prefers-color-scheme: dark)') 로 같은 조건을 읽어요."],
    code: `.dark-only {
  display: none;
}

@media (prefers-color-scheme: dark) {
  body {
    background: #1f2a5c;
    color: #f4f1d0;
  }
  .light-only { display: none; }
  .dark-only { display: block; }
}`,
    html: `<p class="light-only">@media 조건이 맞지 않아서 처음 꾸밈 그대로예요.</p>
<p class="dark-only">@media 조건이 맞아서 바탕과 글자색이 바뀌었어요.</p>
<p>기기를 어두운 모드로 바꾸거나, CSS 의 dark 를 light 로 바꿔 보세요.</p>`,
    see: ['color-scheme', 'fn-light-dark', 'idea-custom-property', 'at-media', 'mq-prefers-contrast', 'js:match-media'],
    kw: '다크모드 다크 라이트모드 밝은모드 야간모드 테마 바꾸기 시스템 설정',
    mdn: 'Web/CSS/@media/prefers-color-scheme',
  },
  {
    id: 'mq-prefers-reduced-motion', name: 'prefers-reduced-motion', ko: '움직임 줄이기 설정', cat: 'at', lv: 2, kind: 'at',
    easy: '사용자가 기기에서 화면의 움직임을 줄여 달라고 해 두었는지 알아내요. 그렇다면 애니메이션을 멈추거나 잔잔하게 바꿔요.',
    pro: '값은 no-preference 와 reduce 예요. 움직임 때문에 어지럼을 느끼는 사람을 위한 설정이에요. reduce 일 때는 크게 옮기거나 키우는 효과, 시차 스크롤, 저절로 넘어가는 슬라이드를 빼요. 모든 움직임을 없앨 필요는 없고, opacity 로 서서히 나타나는 정도는 남겨도 돼요.',
    tips: ['no-preference 일 때만 움직임을 넣으면, 이 조건을 모르는 브라우저에서도 움직이지 않아 더 안전해요.', 'scroll-behavior: smooth 도 reduce 가 아닐 때만 켜요.', 'JS 로 만든 움직임은 matchMedia 로 같은 조건을 읽어서 꺼요.'],
    code: `.sun {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #ffd65a;
  animation: move 1s ease-in-out infinite alternate;
}
.calm { display: none; }

@media (prefers-reduced-motion: reduce) {
  .sun { animation: none; }
  .moving { display: none; }
  .calm { display: block; }
}

@keyframes move {
  to { transform: translateX(200px); }
}`,
    html: `<div class="sun"></div>
<p class="moving">해가 움직여요. 움직임 줄이기 설정이 꺼져 있어요.</p>
<p class="calm">움직임 줄이기 설정이 켜져 있어서 해가 멈췄어요.</p>`,
    see: ['at-keyframes', 'animation', 'transition', 'scroll-behavior', 'at-media', 'js:match-media'],
    kw: '애니메이션 끄기 모션 동작줄이기 접근성 어지럼 멀미 최소화 reduce motion',
    mdn: 'Web/CSS/@media/prefers-reduced-motion',
  },
  {
    id: 'mq-orientation', name: 'orientation', ko: '화면 방향 조건', cat: 'at', lv: 3, kind: 'at',
    easy: '화면이 가로로 긴지 세로로 긴지로 조건을 걸어요. 너비가 높이보다 크면 landscape(가로), 아니면 portrait(세로)예요.',
    pro: 'portrait 는 높이가 너비보다 크거나 같을 때, landscape 는 너비가 더 클 때 맞아요. 기기를 돌렸는지가 아니라 뷰포트의 생김새를 보므로, PC 에서도 창을 좁고 길게 줄이면 portrait 가 돼요. 비율을 더 자세히 나누려면 (min-aspect-ratio: 16/9) 같은 조건을 써요.',
    tips: ['가로로 돌린 휴대폰도 PC 창도 landscape 라서, 배치는 너비 조건으로 나누는 편이 좋아요.', '미리보기 같은 iframe 안에서는 그 iframe 의 너비와 높이로 정해요.'],
    code: `p {
  display: none;
  padding: 8px 12px;
  background: #dbe1ff;
}

@media (orientation: portrait) {
  .portrait { display: block; }
}

@media (orientation: landscape) {
  .landscape { display: block; }
}`,
    html: `<p class="portrait">세로로 긴 화면이에요. 높이가 너비보다 크거나 같아요.</p>
<p class="landscape">가로로 긴 화면이에요. 너비가 높이보다 커요.</p>`,
    see: ['mq-width', 'at-media', 'aspect-ratio', 'idea-responsive', 'at-container', 'js:screen-orientation', 'at-container-orientation'],
    kw: '가로모드 세로모드 회전 랜드스케이프 포트레이트 기기 돌리기',
    mdn: 'Web/CSS/@media/orientation',
  },
  {
    id: 'mq-hover', name: 'hover · pointer', ko: '마우스와 터치 구분', cat: 'at', lv: 3, kind: 'at',
    easy: '마우스처럼 요소 위에 올려 둘 수 있는 장치인지, 손가락처럼 굵게 누르는 장치인지 알아내요. 터치 화면에서는 단추를 크게, 마우스에서는 올렸을 때의 효과를 줄 때 써요.',
    pro: 'hover 는 주된 입력 장치가 올려 두기를 할 수 있으면 hover, 아니면 none 이에요. pointer 는 주된 장치가 얼마나 정확한지를 fine(마우스), coarse(손가락), none(없음) 으로 알려요. 터치 화면 노트북처럼 장치가 여럿이면 any-hover 와 any-pointer 로 그런 장치가 하나라도 있는지 물어요.',
    tips: ['터치 화면에서 누른 뒤에 :hover 꾸밈이 남지 않게 하려면 (hover: hover) 안에 넣어요.', '손가락으로 누르는 곳은 가로세로 44px 쯤으로 넉넉하게 잡아요.', ':hover 로만 보이는 것은 키보드로 쓸 수 없으니 :focus-visible 에도 같은 꾸밈을 줘요.'],
    code: `.btn {
  padding: 6px 12px;
  border: 2px solid #3451c6;
  background: #dbe1ff;
}
.mouse { display: none; }

@media (hover: hover) {
  .btn:hover { background: #ffd65a; }
  .touch { display: none; }
  .mouse { display: block; }
}

/* 손가락처럼 굵게 누르는 장치면 단추를 키워요 */
@media (pointer: coarse) {
  .btn { padding: 14px 24px; }
}`,
    html: `<button class="btn">날씨 보기</button>
<p class="mouse">마우스처럼 올려 둘 수 있는 장치예요. 단추 위에 올려 보세요.</p>
<p class="touch">올려 두기가 안 되는 장치예요. 손가락으로 쓰는 화면일 거예요.</p>`,
    see: ['hover', 'cursor', 'focus-visible', 'touch-action', 'at-media', 'mq-any-hover'],
    kw: '마우스 모바일 손가락 포인터 정밀도 any-hover any-pointer 호버 감지 coarse fine 터치기기',
    mdn: 'Web/CSS/@media/hover',
  },
  {
    id: 'mq-print', name: 'print', ko: '인쇄할 때 꾸밈', cat: 'at', lv: 2, kind: 'at',
    easy: '종이에 인쇄하거나 PDF 로 저장할 때만 쓰는 CSS 를 적어요. 메뉴와 단추는 감추고 글만 깔끔하게 남길 때 써요.',
    pro: 'print 는 미디어 특성이 아니라 미디어 종류예요. @media print { … } 처럼 적거나 link 의 media="print" 로 나누고, 화면용은 screen 으로 적어요. 브라우저는 보통 배경색과 배경 그림을 인쇄하지 않아요. 꼭 필요하면 print-color-adjust: exact 로 남겨 달라고 해요. 종이 크기와 가장자리 여백은 @page 로 정해요.',
    tips: ['개발자 도구에서 print 를 흉내 내면 인쇄 모습을 화면에서 바로 볼 수 있어요.', '종이에는 링크 주소가 보이지 않으니 a[href]::after 의 content 에 attr(href) 를 넣어 함께 찍어요.', '글자 크기를 pt 로 적으면 종이에 찍힐 크기를 짐작하기 쉬워요.'],
    code: `.paper-only {
  display: none;
}

@media print {
  .screen-only { display: none; }
  .paper-only { display: block; }
  h1 { font-size: 20pt; }
}`,
    html: `<h1>제주 여행 일정</h1>
<p class="screen-only">화면에서만 보이는 줄이에요. 인쇄하면 사라져요.</p>
<p class="paper-only">인쇄한 종이에만 나오는 줄이에요.</p>
<button class="screen-only" onclick="print()">인쇄 미리보기</button>`,
    see: ['at-page', 'at-media', 'print-color-adjust', 'break-inside', 'unit-pt', 'page-pseudo', 'mq-update', 'html:make-print-ticket'],
    kw: '프린트 인쇄 출력 종이 PDF저장 인쇄용 프린터 인쇄미리보기 숨기기',
    mdn: 'Web/CSS/CSS_media_queries/Printing',
  },
  {
    id: 'mq-prefers-contrast', name: 'prefers-contrast', ko: '대비 높이기 설정', cat: 'at', lv: 3, kind: 'at',
    easy: '사용자가 기기에서 색의 대비를 높여 달라고 해 두었는지 알아내요. 그렇다면 글자와 테두리를 더 진하고 또렷하게 바꿔요.',
    pro: '값은 no-preference, more, less, custom 이에요. 운영체제의 대비 높이기 설정을 켜면 more 가 맞아요. 옅은 회색 글, 그림자만으로 나눈 경계, 비치는 바탕처럼 대비가 약한 곳을 more 에서 보강해요. 사용자가 고른 색으로 화면 전체를 바꾸는 고대비 모드는 forced-colors 조건으로 따로 알아내요.',
    tips: ['이 조건이 없어도 읽기 쉽게, 처음부터 글자와 배경의 대비를 4.5:1 이상으로 맞춰요.', '색만 바꾸지 말고 테두리와 밑줄처럼 모양으로도 구분되게 해요.'],
    code: `.card {
  padding: 12px;
  color: #5b6170;
  background: #f4f5ff;
  border: 1px solid #dbe1ff;
}
.more { display: none; }

@media (prefers-contrast: more) {
  .card {
    color: #000;
    border: 2px solid #000;
  }
  .normal { display: none; }
  .more { display: block; }
}`,
    html: `<div class="card">
  <p class="normal">대비 높이기 설정이 꺼져 있어요. 옅은 테두리와 회색 글이에요.</p>
  <p class="more">대비 높이기 설정이 켜져 있어서 글자와 테두리가 진해졌어요.</p>
</div>`,
    since: 2022,
    see: ['mq-prefers-color-scheme', 'mq-prefers-reduced-motion', 'at-media', 'color', 'outline'],
    kw: '고대비 접근성 저시력 색대비 high contrast 또렷하게 forced-colors',
    mdn: 'Web/CSS/@media/prefers-contrast',
  },
  {
    id: 'at-import', name: '@import', ko: '다른 CSS 불러오기', cat: 'at', lv: 2, kind: 'at',
    easy: '다른 CSS 파일을 지금 CSS 안으로 불러와요. 불러온 파일의 규칙은 그 자리에 적은 것처럼 똑같이 적용돼요.',
    pro: '@charset 과 @layer 차례 문장을 빼면 모든 규칙보다 앞에 와야 하고, 그렇지 않으면 무시돼요. 주소 뒤에 print 같은 미디어 조건을 붙이면 그 조건에서만 쓰고, layer(이름) 을 붙이면 그 계층에 넣어요. CSS 파일을 받아 읽은 뒤에야 @import 를 알게 되어 받기가 한 단계씩 늦어져요. 여러 파일은 HTML 에서 link 로 나란히 부르는 편이 빨라요.',
    tips: ['@import 위에 다른 규칙이 하나라도 있으면 아무 알림 없이 무시돼요.', '끝의 쌍반점(;)을 빠뜨리면 바로 아래 규칙까지 함께 무시돼요.', '빌드 도구로 여러 CSS 를 한 파일로 합치면 @import 때문에 느려지지 않아요.'],
    code: `/* 연습 폴더의 style.css 를 불러와요. .file 규칙이 그 안에 있어요. */
@import url("style.css");

.note {
  padding: 12px;
  border: 2px solid #3451c6;
}`,
    html: `<p class="note file">
  @import 는 CSS 의 맨 앞에 적어요. 앞에 다른 규칙이 있으면 무시돼요.
</p>`,
    see: ['at-layer', 'idea-ways', 'html:link', 'at-media', 'fn-url', 'at-charset'],
    kw: '임포트 가져오기 외부 스타일시트 css파일 포함 연결',
    mdn: 'Web/CSS/@import',
  },
  {
    id: 'at-font-face', name: '@font-face', ko: '글꼴 등록하기', cat: 'at', lv: 2, kind: 'at',
    easy: '글꼴 파일에 이름을 붙여 등록해요. 그 이름을 font-family 에 적으면 사용자의 기기에 없는 글꼴도 쓸 수 있어요.',
    pro: 'font-family 에 쓸 이름을, src 에 파일 주소 url( ) 이나 기기에 깔린 글꼴 local( ) 을 차례로 적어요. 굵기나 기울임마다 파일이 따로 있으면 font-weight, font-style 만 바꿔 같은 이름으로 하나씩 더 등록해요. 받는 동안의 모습은 font-display 가 정해요. swap 은 바탕 글꼴로 먼저 보여 주고 다 받으면 바꾸며, block 은 잠깐 글자를 숨겨요.',
    tips: ['파일은 크기가 작은 woff2 로 쓰고, 한글처럼 글자가 많은 글꼴은 unicode-range 로 나눠 받으면 빨라요.', '다른 주소(도메인)에 둔 글꼴 파일은 그 서버가 CORS 로 허락해야 받아져요.', '브라우저는 그 글꼴로 그릴 글자가 화면에 있을 때 비로소 파일을 받아요.'],
    code: `@font-face {
  font-family: '여행 제목';
  /* 바깥 파일 대신 기기에 깔린 글꼴을 이름으로 찾아요 */
  src: local('Georgia'), local('Times New Roman');
  font-display: swap;
}

.title {
  font-family: '여행 제목', serif;
  font-size: 28px;
}`,
    html: `<p class="title">제주 여행 Jeju 2026</p>
<p>제주 여행 Jeju 2026 (바탕 글꼴)</p>
<p>기기에 두 글꼴이 모두 없으면 serif 글꼴로 보여요.</p>`,
    see: ['font-family', 'font-weight', 'fn-url', 'font-variation-settings', 'at-import', 'font-display', 'unicode-range', 'font-metric-override'],
    kw: '웹폰트 폰트 폰트추가 woff2 불러오기 FOUT 깜빡임 로컬폰트',
    mdn: 'Web/CSS/@font-face',
  },
  {
    id: 'at-keyframes', name: '@keyframes', ko: '움직임 단계 정하기', cat: 'at', lv: 2, kind: 'at',
    easy: '움직임의 처음과 끝, 그 사이의 모습을 단계별로 적어요. 이름을 붙여 두고 animation 속성으로 불러서 움직여요.',
    pro: 'from 은 0%, to 는 100% 와 같고, 그 사이는 퍼센트로 원하는 만큼 나눠 적어요. 처음이나 끝 단계를 빼면 요소의 평소 값에서 출발하거나 평소 값으로 끝나요. 같은 이름의 @keyframes 가 여럿이면 마지막 것만 쓰고, 단계 안의 !important 선언은 무시돼요. 단계마다 animation-timing-function 을 적어 그 구간의 속도 곡선만 바꿀 수도 있어요.',
    tips: ['이름만 정해 둔 @keyframes 는 animation 으로 불러야 비로소 움직여요.', 'transform 과 opacity 를 움직이면 브라우저가 할 일이 적어 부드러워요.', '움직임 줄이기를 켠 사용자를 위해 prefers-reduced-motion 을 함께 챙겨요.'],
    code: `.cloud {
  width: 72px;
  padding: 8px;
  border-radius: 20px;
  background: #dbe1ff;
  text-align: center;
  animation: drift 3s ease-in-out infinite;
}

@keyframes drift {
  from { transform: translateX(0); }
  50% {
    transform: translateX(200px);
    background: #ffd65a;
  }
  to { transform: translateX(0); }
}`,
    html: `<div class="cloud">구름</div>`,
    see: ['animation', 'animation-name', 'animation-timing-function', 'transition', 'mq-prefers-reduced-motion', 'transform', 'idea-skeleton', 'make-confetti'],
    kw: '키프레임 애니메이션 만들기 반복 장면 from to 퍼센트 keyframe 움직이는효과',
    mdn: 'Web/CSS/@keyframes',
  },
  {
    id: 'at-supports', name: '@supports', ko: '기능 지원 조건', cat: 'at', lv: 3, kind: 'at',
    easy: '브라우저가 어떤 속성과 값을 아는지 물어보고, 알 때만 안의 CSS 를 써요. 새 기능을 쓰면서 그 기능을 모르는 브라우저도 챙길 때 써요.',
    pro: '(속성: 값) 꼴로 묻고 and, or, not 으로 엮어요. selector( ) 로는 선택자를 아는지 물어요. 브라우저가 그 문법을 읽을 수 있는지만 볼 뿐, 실제로 잘 그려 주는지는 알 수 없어요. JS 에서는 CSS.supports( ) 로 같은 것을 물어요.',
    tips: ['and 와 or 를 섞으면 괄호로 묶어야 하고, 묶지 않으면 규칙 전체가 무시돼요.', 'not 뒤의 조건도 not (display: grid) 처럼 괄호로 감싸요.', '바탕 꾸밈은 @supports 밖에 두고, 새 기능만 안에 넣어 덧붙여요.'],
    code: `.ok {
  display: none;
}

@supports (display: grid) {
  .grid { display: block; }
}

@supports selector(:has(p)) {
  .has { display: block; }
}

@supports not (display: sunny) {
  .sunny { display: block; }
}`,
    html: `<p class="ok grid">이 브라우저는 display: grid 를 알아요.</p>
<p class="ok has">:has( ) 선택자도 알아요.</p>
<p class="ok sunny">display: sunny 같은 값은 몰라요.</p>`,
    see: ['at-media', 'at-container', 'has', 'idea-vendor-prefix', 'at-import', 'js:css-supports', 'html:old-conditional-comment'],
    kw: '기능감지 지원여부 피처쿼리 feature query 브라우저 호환 대체 꾸밈 폴백 fallback CSS.supports',
    mdn: 'Web/CSS/@supports',
  },
  {
    id: 'at-container', name: '@container', ko: '칸 크기 조건', cat: 'at', lv: 3, kind: 'at',
    easy: '화면이 아니라 요소가 놓인 칸(컨테이너)의 크기로 조건을 걸어요. 같은 카드가 넓은 칸에서는 옆으로, 좁은 칸에서는 위아래로 놓이게 할 수 있어요.',
    pro: '기준이 될 조상에 container-type: inline-size 를 주면 크기 컨테이너가 돼요. @container 는 가장 가까운 크기 컨테이너를 보며, container-name 으로 이름을 붙여 고를 수도 있어요. 조건은 컨테이너 안의 자손에게만 쓰여서 컨테이너 자신은 꾸미지 못해요. 안에서는 cqi, cqw 같은 컨테이너 단위도 쓸 수 있어요.',
    tips: ['너비나 높이를 묻는 @container 는 container-type 을 준 조상이 없으면 쓰이지 않아요.', 'inline-size 를 준 요소는 너비가 내용으로 정해지지 않아서, inline-block 이나 플렉스 아이템에 주면 너비가 0 으로 줄어들 수 있어요.', 'size 는 높이까지 가둬서 높이를 따로 정해야 하니, 보통은 inline-size 를 써요.'],
    code: `.box {
  container-type: inline-size;
  margin-bottom: 8px;
}

.wide {
  width: 340px;
}

.narrow {
  width: 160px;
}

.card {
  display: flex;
  flex-direction: column;
  padding: 10px;
  background: #dbe1ff;
}

@container (min-width: 250px) {
  .card {
    flex-direction: row;
    justify-content: space-between;
    background: #ffd65a;
  }
}`,
    html: `<div class="box wide">
  <div class="card"><b>제주</b><span>맑음, 18도</span></div>
</div>
<div class="box narrow">
  <div class="card"><b>제주</b><span>맑음, 18도</span></div>
</div>
<p>.wide 와 .narrow 의 width 를 바꿔 보세요.</p>`,
    since: 2023,
    see: ['container', 'unit-cq', 'at-media', 'vs-media-container', 'idea-responsive', 'container-type', 'container-name', 'idea-container-query'],
    kw: '컨테이너쿼리 컨테이너 쿼리 container query 부모 너비 카드 반응형 컴포넌트 요소크기',
    mdn: 'Web/CSS/@container',
  },
  {
    id: 'at-layer', name: '@layer', ko: '계층 나누기', cat: 'at', lv: 3, kind: 'at',
    easy: 'CSS 를 몇 개의 계층으로 나누고 어느 계층이 이길지 차례를 정해요. 뒤 계층이 이기므로, 앞 계층의 규칙은 선택자가 아무리 세도 져요.',
    pro: '@layer a, b; 처럼 차례를 먼저 적어 두면 뒤에 적은 b 가 a 를 이겨요. 계층끼리의 승부는 명시도보다 먼저 정해지고, 계층에 넣지 않은 규칙은 모든 계층을 이겨요. !important 선언은 거꾸로 앞 계층이 이겨요. @import url( ) layer(이름) 으로 불러온 파일을 계층에 넣을 수도 있어요.',
    tips: ['계층에 넣지 않은 CSS 가 모든 계층을 이기니, 옛 CSS 와 섞어 쓸 때 헷갈리지 않게 조심해요.', '맨 위에 @layer base, theme; 처럼 차례를 한 줄로 먼저 적어 두면 좋아요.', '남이 만든 CSS 를 앞 계층에 넣으면 내 CSS 가 명시도 다툼 없이 이겨요.'],
    code: `@layer base, theme;

@layer base {
  #today {
    color: #b3400a;
  }
}

@layer theme {
  p {
    color: #3451c6;
  }
}`,
    html: `<p id="today">
  #today 는 명시도가 세지만 base 계층에 있어요.
  어느 계층이 뒤에 오는지가 먼저예요.
</p>
<p>첫 줄의 차례를 @layer theme, base; 로 바꿔 보세요.</p>`,
    since: 2022,
    see: ['idea-cascade', 'idea-specificity', 'idea-important', 'at-import', 'where', 'val-revert-layer', 'idea-cascade-layers'],
    kw: '캐스케이드레이어 레이어 cascade layers 우선순위 순서 덮어쓰기 명시도 싸움 리셋 정리',
    mdn: 'Web/CSS/@layer',
  },
  {
    id: 'at-property', name: '@property', ko: '타입이 있는 변수', cat: 'at', lv: 3, kind: 'at',
    easy: '사용자 정의 속성(--변수)이 어떤 종류의 값인지 등록해요. 색이나 길이라고 알려 주면 그 변수도 부드럽게 바뀌는 움직임을 만들 수 있어요.',
    pro: "syntax 에는 '<color>', '<length>', '<angle>' 같은 타입을 적어요. inherits 에는 물려받는지를, initial-value 에는 초깃값을 적어요. 등록하지 않은 변수는 글자로만 다뤄져 중간값이 없으니 한 번에 바뀌지만, 등록하면 브라우저가 중간값을 계산해요. 타입에 맞지 않는 값이 들어가면 그 값은 버리고 초깃값이나 물려받은 값을 써요.",
    tips: ["syntax 값은 '<color>' 처럼 따옴표로 감싸 적어요.", "syntax 와 inherits 는 늘, initial-value 는 syntax 가 '*' 가 아니면 꼭 적어야 등록돼요.", 'JS 의 CSS.registerProperty( ) 로도 같은 일을 할 수 있어요.'],
    code: `@property --sky {
  syntax: '<color>';
  inherits: false;
  initial-value: #ffd65a;
}

.sky, .raw {
  --raw: #ffd65a;
  margin-bottom: 8px;
  padding: 12px;
  animation: dusk 2s infinite alternate;
}
.sky { background: linear-gradient(to right, #dbe1ff, var(--sky)); }
.raw { background: linear-gradient(to right, #dbe1ff, var(--raw)); }

@keyframes dusk {
  to {
    --sky: #b3400a;
    --raw: #b3400a;
  }
}`,
    html: `<div class="sky">등록한 --sky 는 부드럽게 바뀌어요.</div>
<div class="raw">등록하지 않은 --raw 는 한 번에 바뀌어요.</div>`,
    since: 2024,
    see: ['idea-custom-property', 'fn-var', 'fn-linear-gradient', 'at-keyframes', 'transition', 'js:css-register-property', 'make-number-up'],
    kw: '사용자정의속성 등록 커스텀프로퍼티 타입 그라디언트 애니메이션 registerProperty',
    mdn: 'Web/CSS/@property',
  },
  {
    id: 'at-page', name: '@page', ko: '인쇄 쪽 설정', cat: 'at', lv: 3, kind: 'at', since: 2024,
    easy: '인쇄할 때 종이의 크기와 방향, 가장자리 여백을 정해요. 화면에는 아무 변화가 없고, 인쇄하거나 PDF 로 저장할 때만 쓰여요.',
    pro: 'size 에 A4, letter 같은 종이 크기나 landscape 같은 방향을, margin 에 종이 가장자리의 여백을 적어요. :first, :left, :right 를 붙이면 첫 쪽이나 왼쪽, 오른쪽 쪽만 따로 정할 수 있어요. 파이어폭스는 :left 와 :right 를 아직 쓰지 않아요. 쪽 번호를 넣는 @top-center 같은 가장자리 칸과 size 의 방향 값도 브라우저마다 지원이 달라요.',
    tips: ['미리보기 화면에는 보이지 않으니 인쇄 미리보기에서 확인해요.', 'margin 을 0 으로 두면 브라우저가 넣는 머리글과 바닥글이 들어갈 자리가 없어져요.', '쪽이 나뉘는 곳은 break-before, break-inside 로 다뤄요.'],
    code: `@page {
  size: A4;
  margin: 20mm;
}

@page :first {
  margin-top: 40mm;
}

@media print {
  button { display: none; }
}

.paper {
  padding: 12px;
  border: 1px dashed #3451c6;
}`,
    html: `<div class="paper">
  <h1>제주 여행 일정</h1>
  <p>@page 는 화면에서는 보이지 않아요. 인쇄 미리보기에서 첫 쪽의 위쪽 여백이 넓어요.</p>
  <button onclick="print()">인쇄 미리보기</button>
</div>`,
    see: ['mq-print', 'break-before', 'break-inside', 'print-color-adjust', 'unit-pt', 'page-pseudo', 'js:window-print', 'at-page-margin'],
    kw: '프린트 종이 크기 A4 여백 페이지 가로인쇄 pdf 쪽번호',
    mdn: 'Web/CSS/@page',
  },
  {
    id: 'at-starting-style', name: '@starting-style', ko: '처음 나타날 때 모습', cat: 'at', lv: 3, kind: 'at',
    easy: '요소가 처음 나타날 때 어떤 모습에서 출발할지 정해요. display: none 이던 요소가 보일 때도 transition 으로 부드럽게 나타나게 할 수 있어요.',
    pro: '요소가 처음 그려지거나 display: none 에서 벗어나 처음 스타일을 받을 때는 이전 값이 없어요. 그래서 보통은 transition 이 일어나지 않아요. @starting-style 안의 값을 이전 값으로 삼아 그 차이만큼 transition 을 시작해요. 사라질 때까지 부드럽게 하려면 transition-behavior: allow-discrete 로 display 도 함께 바꿔요. 파이어폭스는 아직 display 를 천천히 바꾸지 못해서 바로 사라져요.',
    tips: ['@starting-style 은 transition 과 함께 써야 효과가 있어요.', '원래 규칙과 명시도가 같아서, 따로 둘 때는 원래 규칙보다 뒤에 적어야 이겨요.', 'popover 와 dialog 가 열릴 때 나타나는 움직임에 자주 써요.'],
    code: `.note {
  display: none;
  padding: 12px;
  background: #ffd65a;
  transition: opacity 0.6s, translate 0.6s;
}

#show:checked ~ .note {
  display: block;
}

/* 처음 나타날 때는 투명하고 조금 위에서 출발해요 */
@starting-style {
  #show:checked ~ .note {
    opacity: 0;
    translate: 0 -12px;
  }
}`,
    html: `<input type="checkbox" id="show">
<label for="show">내일 날씨 보기</label>
<p class="note">내일은 비가 와요. 우산을 챙겨요.</p>`,
    since: 2024,
    see: ['transition', 'transition-behavior', 'display', 'popover-open', 'at-keyframes', 'make-number-up'],
    kw: '등장 애니메이션 나타나기 페이드인 display none 전환 시작값 진입효과 팝오버',
    mdn: 'Web/CSS/@starting-style',
  },
  {
    id: 'at-scope', name: '@scope', ko: '꾸밀 범위 정하기', cat: 'at', lv: 3, kind: 'at',
    easy: '정한 요소의 안쪽에서만 규칙이 듣게 범위를 정해요. 다른 곳에 있는 같은 이름의 class 와 부딪히지 않아요.',
    pro: '@scope (.card) { … } 처럼 범위의 뿌리를 정하고, to (.note) 를 붙이면 그 안쪽은 범위에서 빼요. 안에서 :scope 는 뿌리 요소를 가리켜요. 두 규칙의 명시도가 같으면 뿌리에 더 가까운 범위의 규칙이 이겨요. 범위의 선택자는 안쪽 규칙의 명시도에 더해지지 않아요.',
    tips: ['to 로 정한 안쪽 경계 요소는 그 자신도 범위에 들지 않아요.', '괄호 없는 @scope 를 style 요소 안에 쓰면 그 style 의 부모 요소가 뿌리가 돼요.', '뿌리 요소 자신을 꾸밀 때는 :scope 를 선택자로 써요.'],
    code: `@scope (.card) to (.note) {
  :scope {
    padding: 10px;
    border: 2px solid #3451c6;
  }
  p {
    color: #3451c6;
    font-weight: 700;
  }
}`,
    html: `<p>범위 밖의 p 는 그대로예요.</p>
<div class="card">
  <p>.card 안의 p 는 파랗고 굵어요.</p>
  <div class="note">
    <p>.note 안쪽은 to 로 범위에서 뺐어요.</p>
  </div>
</div>`,
    since: 2026,
    see: ['nesting', 'idea-specificity', 'idea-cascade', 'sel-descendant', 'at-layer', 'scope', 'at-scope-limit'],
    kw: '스코프 지역 격리 컴포넌트 도넛스코프 :scope 충돌 막기 제한',
    mdn: 'Web/CSS/@scope',
  },
  {
    id: 'at-charset', name: '@charset', ko: '글자 인코딩 알리기', cat: 'at', lv: 3, kind: 'at',
    easy: 'CSS 파일이 어떤 글자 인코딩으로 저장됐는지 알려요. 요즘은 거의 UTF-8 이라서 적지 않아도 되는 일이 많아요.',
    pro: '파일의 맨 첫 글자부터 @charset "UTF-8"; 이라고 정확히 적어야 해요. 큰따옴표와 띄어쓰기 하나, 쌍반점까지 맞아야 하고, 앞에 빈 줄이나 주석이 있으면 무시돼요. 파일 앞의 BOM 과 서버가 보낸 Content-Type 의 charset 이 이보다 먼저예요. style 요소나 style 속성 안에서는 아무 뜻이 없어요.',
    tips: ['작은따옴표로 적으면 듣지 않으니 반드시 큰따옴표로 적어요.', '파일을 UTF-8 로 저장하고 HTML 에 <meta charset="utf-8"> 을 두면 따로 적을 일이 거의 없어요.', 'content 에 넣은 한글이 깨져 보이면 파일의 인코딩부터 살펴요.'],
    code: `@charset "UTF-8";

.weather::before {
  content: '오늘의 날씨: ';
  color: #b3400a;
  font-weight: 700;
}`,
    html: `<p class="weather">맑음, 18도</p>
<p>CSS 파일에 한글을 적을 때 인코딩이 맞아야 글자가 깨지지 않아요.</p>`,
    see: ['at-import', 'content', 'idea-comment', 'html:meta'],
    kw: '문자집합 charset utf-8 한글깨짐 글자깨짐 BOM 문자셋',
    mdn: 'Web/CSS/@charset',
  },
] satisfies CssEntry[]

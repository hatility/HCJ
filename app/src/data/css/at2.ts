// @규칙 더 보기: 화면 설정 조건, 범위 문법, 글꼴 기능 · 목록 번호 · 페이지 전환을 정하는 규칙
import type { CssEntry } from '../../types'

export default [
  {
    id: 'mq-forced-colors', name: 'forced-colors', ko: '강제 색 모드 조건', cat: 'at', lv: 3, kind: 'at', since: 2022,
    easy: '사용자가 고대비 테마처럼 몇 가지 색만 쓰도록 화면 전체의 색을 바꿔 두었는지 알아내요. 그럴 때 사라지는 그림자 대신 테두리를 넣어 단추 모양을 지켜요.',
    pro: '값은 none 과 active 예요. Windows 의 대비 테마 같은 설정을 켜면 active 가 되고, 브라우저가 color, background-color, border-color, outline-color 같은 색을 사용자가 고른 시스템 색으로 바꿔요. box-shadow 와 text-shadow 는 없애고, url( ) 이 아닌 그라디언트 배경 그림도 지워요. 이 안에서 색을 적을 때는 CanvasText, ButtonText 같은 시스템 색 이름을 써야 테마와 어울려요. 색 견본처럼 원래 색이 꼭 보여야 하는 곳만 forced-color-adjust: none 으로 빼요.',
    tips: ['box-shadow 로만 그린 초점 표시는 사라지니, outline: 2px solid transparent 를 함께 주면 이 모드에서 선이 보여요.', '개발자 도구의 렌더링 탭에서 forced-colors: active 를 흉내 내면 Windows 가 없어도 볼 수 있어요.', '대비만 높여 달라는 설정은 prefers-contrast 로 따로 알아내요.'],
    code: `.btn {
  padding: 8px 14px;
  border: 0;
  color: #fff;
  background: #3451c6;
  box-shadow: 0 3px 0 #1f2a5c;
}
.on { display: none; }

@media (forced-colors: active) {
  .btn { border: 2px solid ButtonText; }
  .off { display: none; }
  .on { display: block; }
}`,
    html: `<button class="btn">날씨 보기</button>
<p class="off">@media 조건이 맞지 않아서 그림자로 단추 모양을 냈어요.</p>
<p class="on">@media 조건이 맞아서 단추에 테두리를 더했어요.</p>
<p>CSS 의 active 를 none 으로 바꿔 보세요.</p>`,
    see: ['mq-prefers-contrast', 'at-media', 'outline', 'focus-visible', 'val-color-names', 'html:idea-a11y', 'val-system-color'],
    kw: '고대비 강제색 대비 테마 고대비 모드 접근성 시스템 색 forced-color-adjust CanvasText ButtonText high contrast',
    mdn: 'Web/CSS/@media/forced-colors',
  },
  {
    id: 'mq-resolution', name: 'resolution · min-resolution · max-resolution', ko: '화면 점 밀도 조건', cat: 'at', lv: 3, kind: 'at', since: 2022,
    easy: '화면이 같은 넓이에 점을 얼마나 촘촘하게 찍는지로 조건을 걸어요. 점이 촘촘한 화면에는 더 큰 그림을 보내서 또렷하게 보이게 할 때 써요.',
    pro: '값은 dppx 로 적고, CSS 1px 에 기기의 점이 가로세로 몇 개씩 드는지를 뜻해요. x 는 dppx 와 같고, dpi 와 dpcm 도 쓸 수 있으며 1dppx 는 96dpi 예요. min-resolution, max-resolution 이나 (resolution >= 2x) 같은 범위 문법으로 적어요. JS 의 devicePixelRatio 와 같은 값이라서, 브라우저를 확대하면 값이 커지는 브라우저도 있어요. 예전 Safari 를 위해 -webkit-min-device-pixel-ratio 를 함께 적은 코드도 많아요.',
    tips: ['그림 하나만 바꿀 때는 @media 보다 CSS 의 image-set( ) 이나 HTML 의 srcset 이 간단해요.', '개발자 도구의 기기 흉내 내기에서 DPR 값을 바꾸면 다른 밀도의 화면을 볼 수 있어요.', "JS 에서는 matchMedia('(resolution >= 2x)') 로 같은 조건을 읽어요."],
    code: `.note {
  padding: 8px 12px;
  background: #dbe1ff;
}
.note::after {
  content: "2x 보다 덜 촘촘해요.";
}

@media (resolution >= 2x) {
  .note::after { content: "2x 이상으로 촘촘해요."; }
}

@media (min-resolution: 3dppx) {
  .note::after { content: "3x 이상으로 아주 촘촘해요."; }
}`,
    html: `<p class="note">이 화면은 </p>
<p>점이 촘촘한 휴대폰에서 열어 보세요.</p>
<p>브라우저를 200% 로 확대해도 바뀌는 브라우저가 있어요.</p>`,
    see: ['fn-image-set', 'unit-x', 'at-media', 'html:attr-srcset', 'mq-range', 'js:match-media'],
    kw: '해상도 레티나 고해상도 픽셀 밀도 디피아이 dpi dppx 기기 픽셀 비율 devicePixelRatio 2배 그림',
    mdn: 'Web/CSS/@media/resolution',
  },
  {
    id: 'mq-aspect-ratio', name: 'aspect-ratio · min-aspect-ratio · max-aspect-ratio', ko: '화면 비율 조건', cat: 'at', lv: 3, kind: 'at',
    easy: '화면의 너비와 높이의 비율로 조건을 걸어요. 16/9 처럼 너비/높이 꼴로 적고, 넓적한 화면과 길쭉한 화면을 나눌 때 써요.',
    pro: '뷰포트의 너비를 높이로 나눈 값을 16/9 같은 비율과 견줘요. min-aspect-ratio: 4/3 은 4/3 이상, max-aspect-ratio: 4/3 은 4/3 이하일 때 맞고, (aspect-ratio >= 4/3) 같은 범위 문법도 돼요. (aspect-ratio > 1) 은 (orientation: landscape) 와 같은 조건이에요. 기기 화면 전체의 비율을 보던 device-aspect-ratio 는 이제 쓰지 않아요.',
    tips: ['이름이 같은 aspect-ratio 속성은 요소의 비율을 정하고, 이 조건은 화면의 비율을 물어요.', '미리보기 같은 iframe 안에서는 그 iframe 의 너비와 높이로 비율을 재요.'],
    code: `li {
  margin: 4px 0;
  padding: 6px 12px;
  background: #f4f5ff;
}

/* 너비가 높이의 4/3 배까지 */
@media (max-aspect-ratio: 4/3) {
  .tall { background: #ffd65a; }
}

/* 너비가 높이의 4/3 배 이상 */
@media (min-aspect-ratio: 4/3) {
  .wide { background: #ffd65a; }
}

/* 너비가 높이의 2배 이상 */
@media (min-aspect-ratio: 2/1) {
  .wider { background: #ffd65a; }
}`,
    html: `<ul>
  <li class="tall">너비가 높이의 4/3 배를 넘지 않아요.</li>
  <li class="wide">너비가 높이의 4/3 배 이상인 넓적한 화면이에요.</li>
  <li class="wider">너비가 높이의 2배 이상인 아주 넓적한 화면이에요.</li>
</ul>
<p>조건이 맞는 줄이 노랗게 바뀌어요. 미리보기의 너비를 바꿔 보세요.</p>`,
    see: ['mq-orientation', 'aspect-ratio', 'mq-width', 'mq-range', 'at-media'],
    kw: '화면비 비율 가로세로 비율 16대9 와이드 넓적한 화면 길쭉한 화면 종횡비',
    mdn: 'Web/CSS/@media/aspect-ratio',
  },
  {
    id: 'mq-display-mode', name: 'display-mode', ko: '앱으로 열었는지 조건', cat: 'at', lv: 3, kind: 'at',
    easy: '웹 페이지를 브라우저 탭에서 열었는지, 기기에 설치한 앱처럼 따로 열었는지 알아내요. 앱으로 열었을 때만 화면 안에 뒤로 가기 단추를 보여 주는 식으로 써요.',
    pro: '값은 browser, minimal-ui, standalone, fullscreen 이 기본이에요. 웹 앱 매니페스트의 display 에 적은 방식으로 설치한 앱을 열면 그 값이 맞아요. 브라우저가 그 방식을 못 하면 fullscreen, standalone, minimal-ui, browser 차례로 한 단계씩 물러나요. standalone 은 주소창과 브라우저 단추가 없는 창이라서, 뒤로 가기와 새로 고침을 화면 안에 마련해 주는 편이 좋아요.',
    tips: ['앱 설치를 권하는 안내는 (display-mode: browser) 일 때만 보여 줘요.', "JS 에서는 matchMedia('(display-mode: standalone)') 로 같은 조건을 읽어요."],
    code: `.app-only {
  display: none;
}

/* 설치한 앱으로 따로 열었을 때 */
@media (display-mode: standalone) {
  .web-only { display: none; }
  .app-only { display: block; }
}`,
    html: `<p class="web-only">@media 조건이 맞지 않아서 탭에서 볼 안내가 보여요.</p>
<p class="app-only">@media 조건이 맞아서 앱에서 볼 안내가 보여요.</p>
<p>CSS 의 standalone 을 browser 로 바꿔 보세요.</p>`,
    see: ['at-media', 'mq-hover', 'mq-print', 'html:link', 'js:match-media', 'js:service-worker'],
    kw: '웹앱 설치 앱 모드 홈 화면 바로가기 전체 화면 standalone 매니페스트 manifest PWA',
    mdn: 'Web/CSS/@media/display-mode',
  },
  {
    id: 'mq-range', name: '(width >= 600px)', ko: '범위 문법과 조건 엮기', cat: 'at', lv: 2, kind: 'at',
    easy: '조건을 (width >= 600px) 처럼 부등호로 적어요. and, or, not 으로 여러 조건을 엮어서 "넓으면서 가로로 긴 화면" 같은 조건도 만들어요.',
    pro: '부등호는 <, <=, >, >=, = 를 쓰고, (400px <= width < 800px) 처럼 양쪽을 한 번에 막을 수 있어요. (min-width: 600px) 과 (width >= 600px) 은 같은 조건이에요. and 는 모두 맞을 때, or 와 쉼표는 하나라도 맞을 때 맞고, not 은 조건을 뒤집어요. and 와 or 를 섞을 때는 괄호로 묶어야 해요. 안 묶으면 그 조건은 늘 맞지 않아요. 쉼표로 나눈 조건은 하나가 잘못돼도 나머지는 살아 있어요.',
    tips: ['(width >= 600px and width < 900px) 처럼 한 괄호에 몰아 적으면 늘 맞지 않아요. (600px <= width < 900px) 로 적어요.', '(400px < width > 700px) 처럼 부등호 방향을 섞으면 잘못된 조건이라, not 을 붙여도 맞지 않아요.', '예전 문법은 not 뒤에 screen 같은 미디어 종류가 꼭 있어야 했지만, 이제는 not (width < 600px) 처럼 바로 써요.'],
    code: `.small, .middle, .big, .narrow {
  display: none;
  padding: 8px 12px;
  background: #dbe1ff;
}

@media (width < 400px) {
  .small { display: block; }
}

@media (400px <= width < 700px) {
  .middle { display: block; }
}

@media not (width < 700px) {
  .big { display: block; }
}

@media (width < 400px) or (orientation: portrait) {
  .narrow { display: block; }
}`,
    html: `<p class="small">400px 보다 좁은 화면이에요.</p>
<p class="middle">400px 이상, 700px 보다 좁은 화면이에요.</p>
<p class="big">700px 이상인 넓은 화면이에요. not 으로 뒤집었어요.</p>
<p class="narrow">400px 보다 좁거나 세로로 긴 화면이에요.</p>
<p>미리보기의 너비를 바꿔 보세요.</p>`,
    since: 2023,
    see: ['mq-width', 'at-media', 'mq-aspect-ratio', 'mq-orientation', 'at-container', 'js:match-media'],
    kw: '범위 문법 부등호 이상 이하 미만 초과 and or not 쉼표 조건 엮기 미디어 쿼리 레벨4 반응형 분기점',
    mdn: 'Web/CSS/CSS_media_queries/Using_media_queries',
  },
  {
    id: 'at-font-feature-values', name: '@font-feature-values', ko: '글꼴 기능에 이름 붙이기', cat: 'at', lv: 3, kind: 'at', since: 2023,
    easy: '글꼴 파일에 숨어 있는 다른 글자 모양(스타일 세트, 꾸민 글자 등)에 알아보기 쉬운 이름을 붙여요. 그 이름을 font-variant-alternates 에 적어서 켜요.',
    pro: '@font-feature-values 뒤에 글꼴 이름을 적고 안에 블록을 둬요. @styleset 은 ss01~ss20, @character-variant 는 cv01~cv99, @swash 는 swsh 와 cswh, @stylistic 은 salt, @ornaments 는 ornm, @annotation 은 nalt 기능이에요. 블록 안에 이름: 번호; 로 적으면 font-variant-alternates: styleset(이름) 이 그 번호의 기능을 켜요. 같은 이름도 글꼴마다 다른 번호를 가리킬 수 있어서, 글꼴을 바꿔도 쓰는 쪽 CSS 는 그대로 둬요.',
    tips: ['serif 나 system-ui 같은 바탕 글꼴 이름에는 붙일 수 없어요. 실제 글꼴 이름을 적어요.', '글꼴에 그 기능이 없거나 정하지 않은 이름을 부르면 아무 일도 일어나지 않아요.', "번호로 바로 켜는 font-feature-settings: 'ss01' 과 결과는 같지만, 이름이 있어 읽기 쉬워요."],
    code: `/* '여행 제목' 글꼴의 숨은 모양에 이름을 붙여요 */
@font-feature-values '여행 제목' {
  @styleset {
    open-digits: 1;
  }
  @swash {
    fancy: 1;
  }
}

.title {
  font-family: '여행 제목', serif;
  font-size: 24px;
}
.fancy {
  /* 이름으로 swsh 와 ss01 을 켜요 */
  font-variant-alternates: swash(fancy) styleset(open-digits);
}`,
    html: `<p class="title">제주 여행 2026</p>
<p class="title fancy">제주 여행 2026</p>
<p>글꼴 파일에 swsh 와 ss01 기능이 있어야 둘째 줄이 달라져요.</p>
<p>여기서는 '여행 제목' 글꼴이 없어서 serif 로 보이고, 두 줄이 같아요.</p>`,
    see: ['font-feature-settings', 'font-variant', 'at-font-face', 'font-family', 'font-variant-numeric', 'font-variant-alternates'],
    kw: '글꼴 기능 스타일 세트 styleset swash 꾸민 글자 대체 글자 오픈타입 opentype font-variant-alternates ss01 이름 붙이기',
    mdn: 'Web/CSS/@font-feature-values',
  },
  {
    id: 'at-counter-style', name: '@counter-style', ko: '목록 번호 모양 만들기', cat: 'at', lv: 3, kind: 'at', since: 2023,
    easy: '목록 앞에 붙는 번호나 기호의 모양을 새로 만들어요. "1일째", "◆" 처럼 원하는 글자로 번호를 매기고, 지은 이름을 list-style 에 적어 써요.',
    pro: 'system 으로 세는 방식을 정해요. cyclic 은 기호를 돌려 쓰고, fixed 는 기호 수만큼만, symbolic 은 * ** 처럼 겹쳐서, alphabetic 은 a … z, aa 처럼, numeric 은 진법처럼, additive 는 로마 숫자처럼 더해서 세요. extends decimal 처럼 있는 모양을 이어받아 prefix(앞 글자)와 suffix(뒤 글자)만 바꿀 수도 있어요. 기호는 symbols 에, 쓸 번호의 범위는 range 에 적고, 범위 밖에서는 fallback 의 모양(처음 값 decimal)을 써요.',
    tips: ['숫자를 기호로 쓸 때는 "1" 처럼 따옴표로 감싸요. 따옴표가 없으면 그 줄이 무시돼요.', 'suffix 를 적지 않으면 마침표와 빈칸 ". " 이 붙어요.', 'decimal, disc, square, circle 같은 이름은 새로 정할 수 없어서, 다른 이름을 지어요.'],
    code: `@counter-style day {
  system: extends decimal;
  suffix: "일째 ";
}

@counter-style mark {
  system: cyclic;
  symbols: "◆" "◇";
  suffix: " ";
}

.plan {
  list-style: day;
  padding-left: 4em;
}
.pack { list-style: mark; }`,
    html: `<ol class="plan">
  <li>제주 오름 걷기</li>
  <li>부산 바다 보기</li>
  <li>강릉 커피 거리</li>
</ol>
<ul class="pack">
  <li>우산</li>
  <li>얇은 겉옷</li>
  <li>모자</li>
</ul>`,
    see: ['list-style-type', 'fn-counter', 'marker', 'counter-reset', 'html:ol', 'list-style'],
    kw: '목록 번호 기호 글머리 기호 카운터 스타일 번호 모양 리스트 꾸미기 symbols suffix prefix 일째',
    mdn: 'Web/CSS/@counter-style',
  },
  {
    id: 'at-view-transition', name: '@view-transition', ko: '페이지 사이 화면 전환', cat: 'at', lv: 3, kind: 'at', since: 2026,
    easy: '링크를 눌러 다른 페이지로 넘어갈 때, 화면이 툭 바뀌지 않고 부드럽게 바뀌게 해요. 오가는 두 페이지의 CSS 에 모두 적어요.',
    pro: '두 페이지 모두에 @view-transition { navigation: auto; } 를 적으면, 같은 출처(origin) 안에서 링크나 뒤로 가기로 옮길 때 옛 화면이 서서히 사라지며 새 화면이 나타나요. 새로 고침이나 주소창에 주소를 쳐서 옮길 때는 일어나지 않아요. 두 페이지의 요소에 같은 view-transition-name 을 주면 그 요소는 옛 자리에서 새 자리로 옮겨 가듯 움직여요. 움직임은 ::view-transition-old(root) 같은 가상 요소에 animation 을 주어 바꾸고, 모르는 브라우저는 평소처럼 넘어가요.',
    tips: ['움직임 줄이기 설정을 켠 사람에게는 @media (prefers-reduced-motion: reduce) 안에서 navigation: none 으로 꺼요.', '한 페이지 안에서 화면을 바꿀 때는 JS 의 document.startViewTransition( ) 을 써요.', '예전 글에 나오는 <meta name="view-transition"> 은 이제 쓰지 않고, 이 @규칙으로 켜요.'],
    code: `@view-transition {
  navigation: auto;
}

/* 두 페이지에서 같은 이름을 준 요소는 옮겨 가듯 움직여요 */
.title {
  view-transition-name: title;
}

::view-transition-group(root) {
  animation-duration: 0.5s;
}

@media (prefers-reduced-motion: reduce) {
  @view-transition {
    navigation: none;
  }
}`,
    html: `<h1 class="title">제주 날씨</h1>
<p>이 전환은 링크로 다른 페이지에 넘어갈 때 보여요.</p>
<p>미리보기는 한 페이지뿐이라 여기서는 움직이지 않아요.</p>`,
    see: ['view-transition-name', 'view-transition-pseudo', 'active-view-transition', 'js:view-transition', 'at-keyframes', 'animation', 'mq-prefers-reduced-motion'],
    kw: '뷰 트랜지션 화면 전환 페이지 전환 부드럽게 넘어가기 크로스페이드 다중 페이지 MPA navigation auto',
    mdn: 'Web/CSS/@view-transition',
  },
] satisfies CssEntry[]

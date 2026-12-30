// Sass 화면(/css/sass)의 자료. 사전 항목이 아니라 CSS 안의 한 화면이에요: 왼쪽에 Sass, 오른쪽에 그것이 만든 CSS 를 놓아요.
// 나온 CSS 는 손으로 적지 않아요. 진짜 Sass 로 바꿔서 sass-css.json 에 둬요: scss 를 고쳤으면 npm run sass (sass.test.ts 가 낡은 것을 알려 줘요).
import MADE from './sass-css.json'

export interface SassItem {
  id: string
  ko: string
  /** 코드 이름 */
  code: string
  /** 무엇인지 한두 문장 */
  line: string
  scss: string
  /** 함께 쓰는 다른 파일: 이름과 내용 */
  files?: [name: string, scss: string][]
  /** 처음에 켜 둘 Sass 줄 */
  on: number
  /** 소스맵에 안 나오는 이음: 이 줄이 저 줄들의 결과도 만들었어요 (함수 · @extend) */
  also?: Record<number, number[]>
  /** 결과 화면: 바탕 꾸밈과 HTML. 오류가 나는 예시에는 없어요 */
  base?: string
  html?: string
  /** 요즘 CSS 로는 어떻게 하는지. 오류 예시에는 고치는 법 */
  now: string
  /** 이어 볼 CSS 항목 */
  to: string
  /** 찾는 말. Sass 에서만 쓰는 말을 적어요 (이 말로 찾으면 맨 위에 나와요) */
  kw: string
}
export interface SassMade {
  css: string
  /** CSS 줄마다 그 줄을 만든 Sass 줄 */
  from: number[][]
  /** Sass 줄마다 그 줄이 만든 CSS 줄 */
  made: Record<string, number[]>
  /** 오류가 나는 예시: 오류 글과 줄 */
  err?: { text: string; line: number }
}

const CARD = '.card { padding: 14px 18px; border-radius: 12px; font-weight: 600; }'
const CHIP = 'b { display: inline-block; margin: 0 4px; padding: 6px 16px; border-radius: 8px; }'

export const SASS: { ko: string; items: SassItem[] }[] = [
  { ko: '담아 두기', items: [
    {
      id: 'variable', ko: '변수', code: '$이름', on: 1,
      line: '값에 이름을 붙여 두고 여러 곳에서 꺼내 써요. 값을 바꿀 때 한 곳만 고치면 돼요.',
      scss: `$sky: #3451c6;

.card {
  border: 2px solid $sky;
}
.badge {
  background: $sky;
}`,
      base: `${CARD}\n.badge { margin-left: 8px; padding: 3px 10px; border-radius: 99px; font-size: 13px; color: #fff; }`,
      html: '<div class="card">제주<span class="badge">맑음</span></div>',
      now: 'CSS 변수로 똑같이 할 수 있어요. 화면이 열린 뒤에도 값을 바꿀 수 있어서 더 편해요.', to: 'vs-css-sass-variable',
      kw: 'sass변수 $변수 scss변수',
    },
    {
      id: 'map', ko: '짝지어 담기', code: 'map.get()', on: 5,
      line: '이름과 값의 짝을 한 변수에 모아 두고, 이름으로 꺼내요. 이런 묶음을 맵이라고 해요.',
      scss: `@use "sass:map";
$sky: (sun: #ffd65a, rain: #a9bdf5);

.today {
  background: map.get($sky, rain);
}`,
      base: '.today { padding: 14px 18px; border-radius: 12px; font-weight: 600; }', html: '<div class="today">오늘은 비</div>',
      now: 'CSS 에는 묶음에서 꺼내는 말이 없어요. --sky-sun, --sky-rain 처럼 변수를 하나씩 둬요.', to: 'idea-custom-property',
      kw: 'map.get map-get sass:map sass맵',
    },
    {
      id: 'default', ko: '없을 때만 넣기', code: '!default', on: 1,
      line: '변수에 이미 값이 있으면 그대로 두고, 없을 때만 넣어요. 남이 고쳐 쓸 값을 적을 때 붙여요.',
      scss: `$gap: 24px;
$gap: 8px !default;

.list {
  gap: $gap;
}`,
      base: '.list { display: flex; }\n.list b { padding: 6px 14px; border-radius: 8px; background: #dbe1ff; }', html: '<div class="list"><b>서울</b><b>강릉</b><b>부산</b></div>',
      now: 'var(--gap, 8px) 처럼 쉼표 뒤에 적은 값이 같은 일을 해요.', to: 'fn-var',
      kw: '!default',
    },
    {
      id: 'interpolation', ko: '글자 자리에 끼우기', code: '#{ }', on: 4,
      line: '속성 이름이나 선택자처럼 값이 아닌 자리에 변수를 넣을 때 써요.',
      scss: `$side: left;

.trip {
  border-#{$side}: 6px solid #3451c6;
}`,
      base: '.trip { padding: 12px 18px; background: #eef0ff; }', html: '<div class="trip">1월 3일 강릉</div>',
      now: 'CSS 변수는 값 자리에만 쓸 수 있어요. 속성 이름이나 선택자는 그대로 적어요.', to: 'fn-var',
      kw: '#{} #{ sass보간',
    },
    {
      id: 'comment', ko: '남지 않는 주석', code: '//', on: 2,
      line: '두 빗금으로 적은 주석은 나온 CSS 에 남지 않아요. 나만 볼 말을 적을 때 써요.',
      scss: `// 나만 보는 말
/* CSS 에도 남는 말 */
.note {
  border: 2px dashed #b3400a;
}`,
      base: '.note { padding: 14px 18px; border-radius: 12px; }', html: '<div class="note">우산을 챙겨요</div>',
      now: 'CSS 의 주석은 /* */ 하나뿐이에요. // 를 적으면 바로 뒤의 규칙이 깨져요.', to: 'idea-comment',
      kw: 'sass주석 scss주석',
    },
  ] },
  { ko: '겹쳐 쓰기', items: [
    {
      id: 'nesting', ko: '규칙 안에 규칙', code: '중첩', on: 4,
      line: '안쪽에 있는 요소의 규칙을 바깥 규칙 안에 적어요. 바깥 선택자를 되풀이해서 적지 않아도 돼요.',
      scss: `.card {
  border: 2px solid #c6ccd5;

  b { color: #3451c6; }
  small { color: #59616d; }
}`,
      base: CARD, html: '<div class="card">부산 <b>16°</b> <small>흐림</small></div>',
      now: 'CSS 에도 중첩이 있어요. 거의 그대로 옮겨 적으면 돼요.', to: 'nesting',
      kw: 'sass중첩 scss중첩 sass네스팅',
    },
    {
      id: 'parent', ko: '나 자신 가리키기', code: '&', on: 4,
      line: '& 자리에는 바깥 선택자가 들어가요. 마우스를 올렸을 때나 클래스가 더 붙었을 때를 적어요.',
      scss: `.btn {
  background: #3451c6;

  &:hover { background: #22357f; }
  &.big { font-size: 20px; }
}`,
      base: '.btn { padding: 10px 22px; border: 0; border-radius: 10px; font: 600 15px system-ui; color: #fff; }', html: '<button class="btn">표 예매</button> <button class="btn big">표 예매</button>',
      now: 'CSS 의 중첩에서도 &:hover 와 &.big 을 똑같이 적어요.', to: 'nesting',
      kw: 'sass& sass부모선택자',
    },
    {
      id: 'suffix', ko: '이름 이어 붙이기', code: '&-이름', on: 4,
      line: '& 바로 뒤에 글자를 붙이면 바깥 클래스 이름에 이어져요.',
      scss: `.trip {
  padding: 14px 18px;

  &-title { font-weight: 700; }
  &-date { color: #59616d; }
}`,
      base: '.trip { border: 1px solid #c6ccd5; border-radius: 12px; }', html: '<div class="trip"><div class="trip-title">강릉 여행</div><div class="trip-date">1월 3일</div></div>',
      now: 'CSS 의 중첩으로는 안 돼요. .trip-title 처럼 이름을 다 적어요.', to: 'vs-nesting-plain',
      kw: '&- &__',
    },
    {
      id: 'ancestor', ko: '바깥이 바뀌었을 때', code: '.dark &', on: 4,
      line: '& 앞에 .dark 를 적으면, 더 바깥에 .dark 가 있을 때의 모습을 정해요.',
      scss: `.card {
  background: #eef0ff;

  .dark & {
    background: #22357f;
    color: #fff;
  }
}`,
      base: `${CARD}\n.dark { margin-top: 10px; }`, html: '<div class="card">낮</div><div class="dark"><div class="card">밤</div></div>',
      now: 'CSS 의 중첩에서도 & 를 뒤에 적을 수 있어요.', to: 'nesting',
      kw: 'sass다크모드',
    },
    {
      id: 'media', ko: '화면 폭도 안에서', code: '@media', on: 4,
      line: '화면이 넓을 때의 모습을 그 규칙 안에 바로 적어요. 나온 CSS 에서는 밖으로 나와요.',
      scss: `.list {
  display: grid;

  @media (min-width: 600px) {
    grid-template-columns: 1fr 1fr;
  }
}`,
      base: '.list { gap: 8px; }\n.list b { padding: 6px 20px; border-radius: 8px; background: #dbe1ff; }', html: '<div class="list"><b>서울</b><b>강릉</b><b>부산</b><b>제주</b></div>',
      now: 'CSS 의 중첩에서도 규칙 안에 @media 를 적을 수 있어요.', to: 'mq-nested',
      kw: 'sass미디어쿼리 sass반응형 scss반응형',
    },
  ] },
  { ko: '묶어 쓰기', items: [
    {
      id: 'mixin', ko: '믹스인', code: '@mixin', on: 7,
      line: '선언 묶음에 이름을 붙이고, @include 로 가져다 써요. 괄호로 값을 넘길 수 있어요.',
      scss: `@mixin pill($bg) {
  padding: 6px 16px;
  border-radius: 99px;
  background: $bg;
}

.sun { @include pill(#ffd65a); }
.rain { @include pill(#a9bdf5); }`,
      base: 'b { display: inline-block; margin: 0 4px; }', html: '<b class="sun">맑음</b><b class="rain">비</b>',
      now: '모든 브라우저에서 되는 믹스인은 아직 없어요. 같은 선언은 클래스 하나로 모으고, 다른 값만 변수로 넘겨요.', to: 'fn-var',
      kw: '@mixin mixin @include 믹스인 믹신 인클루드',
    },
    {
      id: 'mixin-default', ko: '안 넘기면 쓸 값', code: '$값: 기본값', on: 7,
      line: '믹스인이 받을 값에 기본값을 적어요. 부를 때 이름을 적으면 그 값만 바꿀 수 있어요.',
      scss: `@mixin box($pad: 8px, $line: #c6ccd5) {
  padding: $pad 18px;
  border: 2px solid $line;
}

.seoul { @include box; }
.jeju { @include box($line: #3451c6); }`,
      base: 'div { border-radius: 10px; }\n.jeju { margin-top: 8px; }', html: '<div class="seoul">서울</div><div class="jeju">제주</div>',
      now: 'var(--pad, 8px) 처럼 변수가 없을 때 쓸 값을 적어요.', to: 'fn-var',
      kw: '믹스인기본값',
    },
    {
      id: 'content', ko: '묶음째 넘기기', code: '@content', on: 9,
      line: '믹스인을 부르면서 중괄호로 규칙을 넘기면 @content 자리에 들어가요. 화면 폭에 이름을 붙일 때 많이 써요.',
      scss: `@mixin wide {
  @media (min-width: 600px) {
    @content;
  }
}

.trip {
  padding: 8px 18px;
  @include wide { padding: 22px 44px; }
}`,
      base: '.trip { border-radius: 12px; background: #dbe1ff; font-weight: 600; }', html: '<div class="trip">강릉 가는 길</div>',
      now: 'CSS 에는 없어요. 그 규칙 안에 @media 를 그대로 적어요.', to: 'mq-nested',
      also: { 3: [9] },
      kw: '@content',
    },
    {
      id: 'extend', ko: '물려받아 쓰기', code: '@extend', on: 5,
      line: '이미 있는 클래스의 선언을 함께 써요. 나온 CSS 에는 두 선택자가 나란히 적혀요.',
      scss: `.msg {
  padding: 8px 18px;
  border-radius: 10px;
}
.rain { @extend .msg; background: #a9bdf5; }`,
      also: { 5: [1] },
      base: '.msg { background: #e7eaef; }\n.rain { margin-top: 8px; }', html: '<div class="msg">알림</div><div class="rain">비가 와요</div>',
      now: '.msg, .rain 처럼 선택자를 쉼표로 이어 적어요. HTML 에 클래스를 둘 다 적어도 돼요.', to: 'sel-list',
      kw: '@extend sass상속',
    },
    {
      id: 'placeholder', ko: '물려주기만 하는 규칙', code: '%이름', on: 1,
      line: '% 로 시작하는 규칙은 혼자서는 CSS 가 되지 않아요. @extend 로 물려받은 곳에만 나와요.',
      scss: `%tag {
  padding: 6px 16px;
  border-radius: 8px;
}

.sun { @extend %tag; background: #ffd65a; }
.rain { @extend %tag; background: #a9bdf5; }`,
      also: { 6: [1], 7: [1] },
      base: 'b { display: inline-block; margin: 0 4px; }', html: '<b class="sun">맑음</b><b class="rain">비</b>',
      now: '.sun, .rain 을 쉼표로 이어 적거나, 같은 선언을 .tag 같은 클래스로 모아요.', to: 'sel-list',
      kw: '플레이스홀더선택자 %placeholder',
    },
  ] },
  { ko: '셈하기', items: [
    {
      id: 'math', ko: '나누기', code: 'math.div()', on: 4,
      line: '수를 나눠요. 예전에 쓰던 빗금은 이제 나누기가 아니에요.',
      scss: `@use "sass:math";

.bar {
  width: math.div(100%, 4);
}`,
      base: '.road { width: 220px; background: #e7eaef; }\n.bar { height: 28px; background: #3451c6; }', html: '<div class="road"><div class="bar"></div></div>',
      now: 'width: calc(100% / 4) 로 바로 적어요.', to: 'fn-calc',
      kw: 'math.div sass:math sass나누기',
    },
    {
      id: 'function', ko: '내 함수', code: '@function', on: 1,
      line: '자주 쓰는 셈에 이름을 붙여요. 믹스인은 선언을 만들고, 함수는 값 하나를 돌려줘요.',
      scss: `@function space($n) {
  @return $n * 4px;
}

.card {
  padding: space(3) space(8);
}`,
      also: { 1: [6], 2: [6] },
      base: '.card { border-radius: 12px; background: #dbe1ff; font-weight: 600; }', html: '<div class="card">속초</div>',
      now: 'CSS 에도 @function 이 생겼지만 아직 안 되는 브라우저가 있어요.', to: 'at-function',
      kw: '@return sass함수 scss함수',
    },
    {
      id: 'color', ko: '색 어둡게', code: 'color.adjust()', on: 6,
      line: '정해 둔 색에서 조금 어둡거나 밝은 색을 만들어요.',
      scss: `@use "sass:color";
$sky: hsl(228, 60%, 50%);

.btn {
  background: $sky;
  border-color: color.adjust($sky,
    $lightness: -20%);
}`,
      base: '.btn { padding: 8px 22px; border: 5px solid; border-radius: 10px; font: 600 15px system-ui; color: #fff; }', html: '<button class="btn">표 예매</button>',
      now: 'color-mix() 로 검정을 조금 섞으면 비슷해요.', to: 'fn-color-mix',
      also: { 7: [6] },
      kw: 'color.adjust color.scale sass:color lighten',
    },
  ] },
  { ko: '되풀이와 조건', items: [
    {
      id: 'each', ko: '하나씩 되풀이', code: '@each', on: 4,
      line: '묶음에서 하나씩 꺼내 비슷한 규칙을 한꺼번에 찍어요.',
      scss: `$tags: (sun: #ffd65a, cloud: #dbe1ff,
  rain: #a9bdf5);

@each $name, $c in $tags {
  .tag-#{$name} { background: $c; }
}`,
      base: CHIP, html: '<b class="tag-sun">맑음</b><b class="tag-cloud">흐림</b><b class="tag-rain">비</b>',
      now: 'CSS 에는 없어요. 규칙을 하나씩 적어요.', to: 'idea-sass',
      also: { 2: [4] },
      kw: '@each sass반복문 scss반복문 sass되풀이',
    },
    {
      id: 'for', ko: '몇 번 되풀이', code: '@for', on: 1,
      line: '1부터 3까지처럼 수를 세면서 규칙을 찍어요.',
      scss: `@for $i from 1 through 3 {
  .bar-#{$i} { width: $i * 40px; }
}`,
      base: 'div { height: 18px; margin: 4px 0; border-radius: 4px; background: #3451c6; }', html: '<div class="bar-1"></div><div class="bar-2"></div><div class="bar-3"></div>',
      now: 'sibling-index() 로 몇째인지 알아내 셈할 수 있어요. 옛 브라우저에서는 안 돼요.', to: 'fn-sibling-index',
      kw: '@for @while sass반복문 scss반복문',
    },
    {
      id: 'if', ko: '골라서 남기기', code: '@if', on: 4,
      line: '조건에 맞는 쪽만 CSS 가 돼요. 맞지 않는 쪽은 아예 나오지 않아요.',
      scss: `$season: winter;

.sky {
  @if $season == winter {
    background: #dbe1ff;
  } @else {
    background: #ffd65a;
  }
}`,
      base: '.sky { padding: 14px 22px; border-radius: 12px; font-weight: 600; }', html: '<div class="sky">겨울 하늘</div>',
      now: 'CSS 의 if() 는 화면이 열린 뒤에 골라요. Sass 는 파일을 만들 때 하나만 남겨요. CSS 의 것은 아직 안 되는 브라우저가 있어요.', to: 'fn-if',
      kw: '@else sass조건문 scss조건문',
    },
  ] },
  { ko: '파일 나누기', items: [
    {
      id: 'use', ko: '파일 불러오기', code: '@use', on: 3,
      line: '다른 파일의 변수와 믹스인을 가져와요. 꺼낼 때는 파일 이름을 앞에 붙여요.',
      scss: `@use "colors";

.card { background: colors.$fog; }`,
      files: [['_colors.scss', '$fog: #dbe1ff;']], also: { 1: [3] },
      base: CARD, html: '<div class="card">대관령은 안개</div>',
      now: 'CSS 의 @import 는 파일을 따로 내려받아요. Sass 는 미리 하나로 합쳐요.', to: 'at-import',
      kw: '@use sass파일 scss파일 sass@import',
    },
    {
      id: 'use-as', ko: '짧은 이름으로', code: '@use … as', on: 1,
      line: '불러온 파일을 부를 이름을 정해요. 이름이 길거나 겹칠 때 써요.',
      scss: `@use "colors" as c;

.card { background: c.$sun; }`,
      files: [['_colors.scss', '$sun: #ffd65a;']], also: { 1: [3] },
      base: CARD, html: '<div class="card">여수는 맑음</div>',
      now: 'CSS 변수에는 앞에 붙는 파일 이름이 없어요. --color-sun 처럼 이름에 직접 적어요.', to: 'idea-custom-property',
      kw: 'sass네임스페이스 @useas',
    },
    {
      id: 'use-with', ko: '값을 바꿔서 불러오기', code: '@use … with', on: 1,
      line: '불러올 파일이 !default 로 적어 둔 값을 내 값으로 바꿔요.',
      scss: `@use "theme" with ($main: #4f7a5a);

.btn { background: theme.$main; }`,
      files: [['_theme.scss', '$main: #3451c6 !default;']], also: { 1: [3] },
      base: '.btn { padding: 10px 22px; border: 0; border-radius: 10px; font: 600 15px system-ui; color: #fff; }', html: '<button class="btn">길 찾기</button>',
      now: 'CSS 변수는 뒤에서 다시 적으면 그 값으로 바뀌어요. 파일을 다시 만들지 않아도 돼요.', to: 'idea-custom-property',
      kw: 'sass테마 @usewith',
    },
    {
      id: 'forward', ko: '모아서 내보내기', code: '@forward', on: 1,
      line: '여러 파일을 한 파일에 모아 둬요. 쓰는 쪽에서는 그 파일 하나만 불러와요.',
      scss: `@use "style";

.card { background: style.$fog; }`,
      files: [['_style.scss', '@forward "colors";'], ['_colors.scss', '$fog: #dbe1ff;']], also: { 1: [3] },
      base: CARD, html: '<div class="card">횡성은 안개</div>',
      now: '@import 만 모은 CSS 파일을 두면 비슷해요. 파일이 많으면 느려져요.', to: 'idea-file-split',
      kw: '@forward',
    },
  ] },
  { ko: '자주 막히는 곳', items: [
    {
      id: 'err-scope', ko: '변수를 못 찾아요', code: 'Undefined variable', on: 4,
      line: '중괄호 안에서 만든 변수는 그 안에서만 쓸 수 있어요.',
      scss: `.card {
  $sky: #3451c6;
}
.badge { background: $sky; }`,
      now: '$sky 를 맨 위로 꺼내면 어디서나 써요.', to: 'vs-css-sass-variable',
      kw: 'undefinedvariable undefinedvariable. sass오류 scss오류 sass에러',
    },
    {
      id: 'err-namespace', ko: '파일 이름을 빼먹었어요', code: 'Undefined variable', on: 3,
      line: '@use 로 불러온 변수는 파일 이름을 붙여야 나와요.',
      scss: `@use "colors";

.card { background: $fog; }`,
      files: [['_colors.scss', '$fog: #dbe1ff;']],
      now: 'colors.$fog 로 적어요.', to: 'idea-sass',
      kw: 'undefinedvariable undefinedvariable. sass오류 scss오류',
    },
    {
      id: 'err-semicolon', ko: '; 을 빼먹었어요', code: 'expected ";"', on: 3,
      line: '이 오류는 다음 줄을 가리켜요. 빠진 곳은 그 앞줄의 끝이에요.',
      scss: `.card {
  color: #3451c6
  padding: 14px;
}`,
      now: '#3451c6 뒤에 ; 을 적어요. CSS 는 오류 없이 두 줄을 다 버려요.', to: 'why-semicolon',
      kw: 'expected";" expected";". sass오류 scss오류',
    },
    {
      id: 'err-units', ko: '단위가 달라요', code: 'incompatible units', on: 2,
      line: 'px 과 em 처럼 서로 바꿀 수 없는 단위는 Sass 가 미리 더하지 못해요.',
      scss: `.card {
  width: 100px + 2em;
}`,
      now: 'calc(100px + 2em) 으로 적으면 브라우저가 셈해요.', to: 'fn-calc',
      kw: 'incompatibleunits sass오류 scss오류',
    },
    {
      id: 'raw-property', ko: '변수 이름이 그대로 나와요', code: '--이름: $이름', on: 4,
      line: 'CSS 변수에 넣는 값은 적은 그대로 나와요. 그래서 $sky 라는 글자가 남아요.',
      scss: `$sky: #3451c6;

.card {
  --bad: $sky;
  --good: #{$sky};
  border: 3px solid var(--good);
}`,
      base: '.card { padding: 14px 18px; border-radius: 12px; font-weight: 600; }', html: '<div class="card">통영</div>',
      now: 'CSS 변수에 넣을 때는 #{$sky} 로 감싸요.', to: 'vs-css-sass-variable',
      kw: '#{$ sass변수안됨 scss변수안됨',
    },
    {
      id: 'raw-slash', ko: '나누기가 안 돼요', code: '200px / 4', on: 2,
      line: '빗금은 나누지 않고 그대로 나와요. 브라우저는 이 선언을 모르는 것으로 보고 버려요.',
      scss: `.bad {
  width: 200px / 4;
}
.good {
  width: calc(200px / 4);
}`,
      base: 'div { margin: 4px 0; padding: 4px 8px; background: #dbe1ff; }', html: '<div class="bad">안 돼요</div><div class="good">돼요</div>',
      now: 'calc() 로 감싸거나 math.div() 를 써요.', to: 'fn-calc',
      kw: 'sass나누기 scss나누기 slash-div',
    },
    {
      id: 'raw-darken', ko: '옛 함수가 그대로 나와요', code: 'darken()', on: 4,
      line: '옛 글에 많은 darken() 과 lighten() 은 없어졌어요. 오류도 없이 그대로 나와서 색이 안 먹어요.',
      scss: `@use "sass:color";

.bad {
  background: darken(#dbe1ff, 20%);
}
.good {
  background: color.adjust(#dbe1ff,
    $lightness: -20%, $space: hsl);
}`,
      base: 'b { display: inline-block; margin: 0 4px; padding: 6px 16px; border-radius: 8px; }', html: '<b class="bad">안 돼요</b><b class="good">돼요</b>',
      now: 'color.adjust() 로 바꿔 적거나, CSS 의 color-mix() 를 써요.', to: 'fn-color-mix',
      also: { 8: [7] },
      kw: 'darken darken() lighten lighten() 다큰',
    },
  ] },
]
export const SASS_ALL = SASS.flatMap((g) => g.items)
export const sassById = (id: string) => SASS_ALL.find((x) => x.id === id)
export const sassHref = (id: string) => `/css/sass/${id}`
export const madeOf = (id: string) => (MADE as unknown as Record<string, SassMade>)[id]

const flat = (s: string) => s.toLowerCase().replace(/\s+/g, '')
/** 찾기 창에서 쓰는 찾기. top 은 Sass 에서만 쓰는 말이라 사전 항목보다 먼저, rest 는 그다음에 보여 줘요 */
export function findSass(q: string): { top: SassItem[]; rest: SassItem[] } {
  const said = /sass|scss|사스|싸스/i.test(q), w = flat(q.replace(/sass:?|scss|사스|싸스/gi, ' ')), all = flat(q)
  if (said && !w) return { top: SASS_ALL.filter((x) => /^(variable|mixin|nesting)$/.test(x.id)), rest: [] }
  if (w.length < 2 && !said) return { top: [], rest: [] }
  const top = SASS_ALL.filter((x) => x.kw.split(' ').some((k) => flat(k) === all || flat(k) === w))
  const hit = SASS_ALL.filter((x) => !top.includes(x) && [x.ko, x.code, x.kw].some((s) => flat(s).includes(w)))
  return said ? { top: [...top, ...hit], rest: [] } : { top, rest: hit.slice(0, 3) }
}

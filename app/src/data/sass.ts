// Sass 화면(/css/sass)의 자료. 사전 항목이 아니라 CSS 안의 한 화면이에요: 왼쪽에 Sass, 오른쪽에 그것이 만든 CSS 를 놓아요.
// 나온 CSS 는 손으로 적지 않아요. 진짜 Sass 로 바꿔서 sass-css.json 에 둬요: scss 를 고쳤으면 npm run sass (sass.test.ts 가 낡은 것을 알려 줘요).
import MADE from './sass-css.json'

export interface SassItem {
  id: string
  ko: string
  /** 코드 이름 */
  name: string
  /** 무엇인지 한두 문장 */
  line: string
  scss: string
  /** 함께 쓰는 다른 파일: 이름과 내용 */
  files?: [name: string, scss: string][]
  /** 처음에 켜 둘 Sass 줄 */
  on: number
  /** 소스맵에 안 나오는 이음: 이 줄이 저 줄들의 결과도 만들었어요 (함수 · @extend) */
  also?: Record<number, number[]>
  /** 저절로 찾은 것이 맞지 않을 때: 이 Sass 줄이 만든 CSS 줄을 바로 적어요 (값이 뒤에서 다시 바뀌는 변수) */
  only?: Record<number, number[]>
  /** 차례대로 누르는 설명: Sass 의 몇째 줄이 무슨 일을 하는지 */
  steps: [line: number, text: string][]
  /** 오류 예시의 고친 Sass */
  fix?: string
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

/** 묶음: 이름, 타일에 크게 적는 기호, 한 줄 풀이 */
export const SASS: { ko: string; ch: string; hint: string; items: SassItem[] }[] = [
  { ko: '담아 두기', ch: '$', hint: '값에 이름을 붙여 모아 둬요', items: [
    {
      id: 'variable', ko: '변수', name: '$이름', on: 1,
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
      steps: [[1, '$sky 라는 이름에 파랑을 담아요.'], [4, '카드의 테두리에 꺼내 써요.'], [7, '이름표의 바탕에도 같은 색을 써요.']],
      now: 'CSS 변수로 똑같이 할 수 있어요. 화면이 열린 뒤에도 값을 바꿀 수 있어서 더 편해요.', to: 'vs-css-sass-variable',
      kw: 'sass변수 $변수 scss변수',
    },
    {
      id: 'map', ko: '짝지어 담기', name: 'map.get()', on: 5,
      line: '이름과 값의 짝을 한 변수에 모아 두고, 이름으로 꺼내요. 이런 묶음을 맵이라고 해요.',
      scss: `@use "sass:map";
$sky: (sun: #ffd65a, rain: #a9bdf5);

.today {
  background: map.get($sky, rain);
}`,
      base: '.today { padding: 14px 18px; border-radius: 12px; font-weight: 600; }', html: '<div class="today">오늘은 비</div>',
      steps: [[2, '이름과 값을 둘씩 짝지어 담아요.'], [5, 'rain 이라는 이름으로 값을 꺼내요.'], [1, '맵을 다루는 함수는 맨 위에서 불러와요.']],
      now: 'CSS 에는 묶음에서 꺼내는 말이 없어요. --sky-sun, --sky-rain 처럼 변수를 하나씩 둬요.', to: 'idea-custom-property',
      kw: 'map.get map-get sass:map sass맵',
    },
    {
      id: 'default', ko: '없을 때만 넣기', name: '!default', on: 1,
      line: '변수에 이미 값이 있으면 그대로 두고, 없을 때만 넣어요. 남이 고쳐 쓸 값을 적을 때 붙여요.',
      scss: `$gap: 24px;
$gap: 8px !default;

.list {
  gap: $gap;
}`,
      base: '.list { display: flex; }\n.list b { padding: 6px 14px; border-radius: 8px; background: #dbe1ff; }', html: '<div class="list"><b>서울</b><b>강릉</b><b>부산</b></div>',
      steps: [[1, '먼저 24px 을 넣어 뒀어요.'], [2, '이미 값이 있어서 8px 은 쓰이지 않아요.'], [5, '그래서 24px 이 나와요.']],
      now: 'var(--gap, 8px) 처럼 쉼표 뒤에 적은 값이 같은 일을 해요.', to: 'fn-var',
      kw: '!default',
    },
    {
      id: 'interpolation', ko: '글자 자리에 끼우기', name: '#{ }', on: 4,
      line: '속성 이름이나 선택자처럼 값이 아닌 자리에 변수를 넣을 때 써요.',
      scss: `$side: left;

.trip {
  border-#{$side}: 6px solid #3451c6;
}`,
      base: '.trip { padding: 12px 18px; background: #eef0ff; }', html: '<div class="trip">1월 3일 강릉</div>',
      steps: [[1, '어느 쪽인지 글자로 담아요.'], [4, '속성 이름 가운데에 left 가 끼워져요.']],
      now: 'CSS 변수는 값 자리에만 쓸 수 있어요. 속성 이름이나 선택자는 그대로 적어요.', to: 'fn-var',
      kw: '#{} #{ sass보간',
    },
    {
      id: 'comment', ko: '남지 않는 주석', name: '//', on: 2,
      line: '두 빗금으로 적은 주석은 나온 CSS 에 남지 않아요. 나만 볼 말을 적을 때 써요.',
      scss: `// 나만 보는 말
/* CSS 에도 남는 말 */
.note {
  border: 2px dashed #b3400a;
}`,
      base: '.note { padding: 14px 18px; border-radius: 12px; }', html: '<div class="note">우산을 챙겨요</div>',
      steps: [[1, '나만 보는 말이라 CSS 에 남지 않아요.'], [2, '이 주석은 CSS 에도 그대로 남아요.']],
      now: 'CSS 의 주석은 /* */ 하나뿐이에요. // 를 적으면 바로 뒤의 규칙이 깨져요.', to: 'idea-comment',
      kw: 'sass주석 scss주석',
    },
    {
      id: 'list', ko: '차례로 담기', name: 'list.nth()', on: 5,
      line: '값 여러 개를 쉼표로 이어 한 변수에 담고, 몇째인지로 꺼내요.',
      scss: `@use "sass:list";
$gaps: 6px, 14px, 28px;

.card {
  padding: list.nth($gaps, 2) 24px;
}`,
      steps: [[2, '간격 세 개를 차례로 담아요.'], [5, '둘째 값인 14px 을 꺼내요. 첫째가 1이에요.']],
      base: '.card { border-radius: 12px; background: #dbe1ff; font-weight: 600; }', html: '<div class="card">군산</div>',
      now: 'CSS 에는 차례로 꺼내는 말이 없어요. --gap-1, --gap-2 처럼 이름을 따로 붙여요.', to: 'idea-spacing-scale',
      kw: 'list.nth nth() sass:list sass리스트 sass배열',
    },
    {
      id: 'map-deep', ko: '맵 안의 맵', name: 'map.get(맵, 이름, 이름)', on: 8,
      line: '짝 안에 또 짝을 담아 두고, 이름을 이어 적어 깊은 곳까지 꺼내요.',
      scss: `@use "sass:map";
$sky: (
  day: (bg: #dbe1ff, ink: #15181d),
  night: (bg: #22357f, ink: #ffffff),
);

.card {
  background: map.get($sky, night, bg);
  color: map.get($sky, night, ink);
}`,
      also: { 4: [8, 9] },
      steps: [[2, '낮과 밤에 바탕과 글자 색을 한 벌씩 담아요.'], [8, 'night 안의 bg 를 꺼내요.'], [9, '글자 색도 같은 벌에서 꺼내요.']],
      base: CARD, html: '<div class="card">밤 비행기</div>',
      now: 'CSS 에서는 --night-bg 처럼 이름을 이어 적은 변수를 써요.', to: 'idea-custom-property',
      kw: 'sass중첩맵 중첩맵',
    },
    {
      id: 'map-merge', ko: '맵 합치기', name: 'map.merge()', on: 3,
      line: '맵 둘을 하나로 합쳐요. 같은 이름이 있으면 뒤의 것이 이겨요.',
      scss: `@use "sass:map";
$base: (sun: #ffd65a, rain: #a9bdf5);
$mine: map.merge($base, (rain: #4f7a5a));

.sun { background: map.get($mine, sun); }
.rain { background: map.get($mine, rain); }`,
      only: { 2: [1, 2, 3] },
      steps: [[2, '처음 정해 둔 색이에요. 바꾸지 않은 sun 은 이 색으로 나와요.'], [3, 'rain 만 초록으로 바꿔 새 맵을 만들어요.'], [6, '바뀐 색이 나와요.']],
      base: `${CHIP}\n.rain { color: #fff; }`, html: '<b class="sun">맑음</b><b class="rain">비</b>',
      now: 'CSS 변수는 뒤에서 다시 적은 것만 바뀌고, 나머지는 그대로 남아요.', to: 'idea-custom-property',
      kw: 'map.merge map-merge',
    },
    {
      id: 'null', ko: '비우면 안 나와요', name: 'null', on: 4,
      line: '값이 null 이면 그 선언은 CSS 에 아예 나오지 않아요. 있을 때만 적고 싶은 선언에 써요.',
      scss: `$line: null;

.card {
  background: #dbe1ff;
  border: $line;
}`,
      steps: [[1, '아직 테두리를 정하지 않았어요.'], [4, '바탕은 그대로 나와요.'], [5, '값이 비어서 이 줄은 CSS 에 나오지 않아요.']],
      base: CARD, html: '<div class="card">테두리 없음</div>',
      now: 'CSS 에서는 그 선언을 적지 않으면 돼요. 빈 값을 적으면 틀린 선언이라 버려져요.', to: 'idea-rule',
      kw: 'sassnull',
    },
    {
      id: 'local', ko: '안에서만 바뀌는 값', name: '{ $이름 }', on: 3,
      line: '중괄호 안에서 같은 이름으로 다시 적으면 그 안에서만 바뀌어요. 밖의 값은 그대로예요.',
      scss: `$main: #3451c6;
.card {
  $main: #4f7a5a;
  border: 3px solid $main;
}
.badge { background: $main; }`,
      only: { 1: [5, 6, 7], 3: [2] },
      steps: [[1, '어디서나 쓰는 파랑이에요.'], [3, '이 카드 안에서만 초록이에요.'], [6, '밖에서는 다시 파랑이 나와요.']],
      base: `${CARD}\n.badge { display: inline-block; margin-top: 10px; padding: 3px 12px; border-radius: 99px; color: #fff; }`, html: '<div class="card">담양</div><div class="badge">맑음</div>',
      now: 'CSS 변수도 요소 안에서 다시 적으면 그 요소와 자식에게만 바뀌어요.', to: 'why-var-scope',
      kw: 'sass지역변수 sass스코프',
    },
    {
      id: 'global', ko: '밖의 값까지 바꾸기', name: '!global', on: 4,
      line: '중괄호 안에서 밖의 변수를 바꿀 때 붙여요. 어디서 바뀌었는지 찾기 어려워서 꼭 필요할 때만 써요.',
      scss: `$main: #3451c6;

@mixin forest {
  $main: #4f7a5a !global;
}
@include forest;

.btn { background: $main; }`,
      also: { 4: [8], 6: [8] },
      only: { 1: [] },
      steps: [[1, '처음에는 파랑이에요. 뒤에서 바뀌어서 CSS 에는 안 나와요.'], [4, '!global 을 붙여서 밖의 $main 이 바뀌어요.'], [6, '이 줄을 지나면 $main 은 초록이에요.'], [8, '바뀐 초록이 나와요.']],
      base: '.btn { padding: 10px 22px; border: 0; border-radius: 10px; font: 600 15px system-ui; color: #fff; }', html: '<button class="btn">숲길 걷기</button>',
      now: 'CSS 변수는 :root 에 다시 적으면 화면 전체에서 바뀌어요.', to: 'idea-custom-property',
      kw: '!global sass전역변수',
    },
  ] },
  { ko: '겹쳐 쓰기', ch: '&', hint: '바깥 규칙 안에 안쪽 규칙을 적어요', items: [
    {
      id: 'nesting', ko: '규칙 안에 규칙', name: '중첩', on: 4,
      line: '안쪽에 있는 요소의 규칙을 바깥 규칙 안에 적어요. 바깥 선택자를 되풀이해서 적지 않아도 돼요.',
      scss: `.card {
  border: 2px solid #c6ccd5;

  b { color: #3451c6; }
  small { color: #59616d; }
}`,
      base: CARD, html: '<div class="card">부산 <b>16°</b> <small>흐림</small></div>',
      steps: [[2, '카드에 바로 걸리는 선언이에요.'], [4, '카드 안의 b 만 골라요. CSS 로는 .card b 예요.'], [5, '이것은 .card small 이 돼요.']],
      now: 'CSS 에도 중첩이 있어요. 거의 그대로 옮겨 적으면 돼요.', to: 'nesting',
      kw: 'sass중첩 scss중첩 sass네스팅',
    },
    {
      id: 'parent', ko: '나 자신 가리키기', name: '&', on: 4,
      line: '& 자리에는 바깥 선택자가 들어가요. 마우스를 올렸을 때나 클래스가 더 붙었을 때를 적어요.',
      scss: `.btn {
  background: #3451c6;

  &:hover { background: #22357f; }
  &.big { font-size: 20px; }
}`,
      base: '.btn { padding: 10px 22px; border: 0; border-radius: 10px; font: 600 15px system-ui; color: #fff; }', html: '<button class="btn">표 예매</button> <button class="btn big">표 예매</button>',
      steps: [[2, '단추의 바탕이에요.'], [4, '& 자리에 .btn 이 들어가 .btn:hover 가 돼요.'], [5, '띄어 쓰지 않아서 .btn.big 이 돼요.']],
      now: 'CSS 의 중첩에서도 &:hover 와 &.big 을 똑같이 적어요.', to: 'nesting',
      kw: 'sass& sass부모선택자',
    },
    {
      id: 'suffix', ko: '이름 이어 붙이기', name: '&-이름', on: 4,
      line: '& 바로 뒤에 글자를 붙이면 바깥 클래스 이름에 이어져요.',
      scss: `.trip {
  padding: 14px 18px;

  &-title { font-weight: 700; }
  &-date { color: #59616d; }
}`,
      base: '.trip { border: 1px solid #c6ccd5; border-radius: 12px; }', html: '<div class="trip"><div class="trip-title">강릉 여행</div><div class="trip-date">1월 3일</div></div>',
      steps: [[2, '바깥 상자의 여백이에요.'], [4, '.trip 뒤에 -title 이 붙어요.'], [5, '.trip-date 도 똑같이 만들어져요.']],
      now: 'CSS 의 중첩으로는 안 돼요. .trip-title 처럼 이름을 다 적어요.', to: 'vs-nesting-plain',
      kw: '&- &__',
    },
    {
      id: 'ancestor', ko: '바깥이 바뀌었을 때', name: '.dark &', on: 4,
      line: '& 앞에 .dark 를 적으면, 더 바깥에 .dark 가 있을 때의 모습을 정해요.',
      scss: `.card {
  background: #eef0ff;

  .dark & {
    background: #22357f;
    color: #fff;
  }
}`,
      base: `${CARD}\n.dark { margin-top: 10px; }`, html: '<div class="card">낮</div><div class="dark"><div class="card">밤</div></div>',
      steps: [[2, '낮의 바탕이에요.'], [4, '& 자리에 .card 가 들어가 .dark .card 가 돼요.']],
      now: 'CSS 의 중첩에서도 & 를 뒤에 적을 수 있어요.', to: 'nesting',
      kw: 'sass다크모드',
    },
    {
      id: 'media', ko: '화면 폭도 안에서', name: '@media', on: 4,
      line: '화면이 넓을 때의 모습을 그 규칙 안에 바로 적어요. 나온 CSS 에서는 밖으로 나와요.',
      scss: `.list {
  display: grid;

  @media (min-width: 600px) {
    grid-template-columns: 1fr 1fr;
  }
}`,
      base: '.list { gap: 8px; }\n.list b { padding: 6px 20px; border-radius: 8px; background: #dbe1ff; }', html: '<div class="list"><b>서울</b><b>강릉</b><b>부산</b><b>제주</b></div>',
      steps: [[2, '좁은 화면에서는 한 줄로 놓아요.'], [4, '600px 부터예요. CSS 에서는 @media 가 밖으로 나와요.'], [5, '넓으면 두 칸으로 나눠요.']],
      now: 'CSS 의 중첩에서도 규칙 안에 @media 를 적을 수 있어요.', to: 'mq-nested',
      kw: 'sass미디어쿼리 sass반응형 scss반응형',
    },
    {
      id: 'nest-child', ko: '바로 아래만', name: '> 요소', on: 4,
      line: '중괄호 안에 > 를 먼저 적으면 바로 아래 자식만 골라요. 더 깊은 것은 고르지 않아요.',
      scss: `.menu {
  padding: 12px;

  > b { color: #3451c6; }
}`,
      steps: [[2, '메뉴에 바로 걸리는 선언이에요.'], [4, '.menu > b 가 돼요. 더 안쪽의 b 는 그대로예요.']],
      base: '.menu { border: 1px solid #c6ccd5; border-radius: 12px; }', html: '<div class="menu"><b>바로 아래</b><div><b>더 안쪽</b></div></div>',
      now: 'CSS 의 중첩에서도 > b 를 똑같이 적어요.', to: 'sel-child',
      kw: 'sass자식',
    },
    {
      id: 'nest-list', ko: '여럿을 한꺼번에', name: 'b, small { }', on: 4,
      line: '쉼표로 이어 적은 것마다 바깥 선택자가 붙어요.',
      scss: `.card {
  padding: 14px 18px;

  b, small { display: block; }
}`,
      steps: [[4, '.card b 와 .card small 둘로 나뉘어 나와요.'], [2, '카드에 바로 걸리는 선언이에요.']],
      base: '.card { border-radius: 12px; background: #eef0ff; }', html: '<div class="card"><b>경주</b><small>구름 조금</small></div>',
      now: 'CSS 의 중첩에서도 쉼표로 이어 적을 수 있어요.', to: 'sel-list',
      kw: 'sass쉼표',
    },
    {
      id: 'sibling', ko: '둘째부터만', name: '& + &', on: 4,
      line: '& 를 두 번 적으면 똑같은 것이 이어질 때를 골라요. 첫째를 뺀 나머지에만 간격을 줄 때 써요.',
      scss: `.stop {
  padding: 6px 16px;

  & + & { margin-top: 10px; }
}`,
      steps: [[4, '.stop + .stop 이 돼요. 앞에 .stop 이 있는 것만 골라요.'], [2, '모든 정거장에 걸리는 선언이에요.']],
      base: '.stop { border-radius: 8px; background: #dbe1ff; font-weight: 600; }', html: '<div class="stop">서울</div><div class="stop">대전</div><div class="stop">부산</div>',
      now: 'CSS 의 중첩에서도 & + & 를 똑같이 적어요. 간격만 줄 때는 gap 이 더 쉬워요.', to: 'sel-sibling',
      kw: '&+& sass형제',
    },
    {
      id: 'nest-not', ko: '이것만 빼고', name: '&:not()', on: 4,
      line: '& 에 :not() 을 붙이면 그 클래스가 없을 때의 모습을 정해요.',
      scss: `.seat {
  background: #e7eaef;

  &:not(.sold) {
    background: #3451c6;
    color: #fff;
  }
}`,
      steps: [[2, '모든 자리의 바탕이에요. 팔린 자리는 이대로 남아요.'], [4, '.sold 가 없는 자리만 골라요.']],
      base: '.seat { display: inline-block; margin: 0 4px; padding: 8px 14px; border-radius: 8px; font-weight: 600; }', html: '<b class="seat">1A</b><b class="seat sold">1B</b><b class="seat">1C</b>',
      now: 'CSS 의 중첩에서도 &:not(.sold) 를 똑같이 적어요.', to: 'nesting',
      kw: '&:not sass:not',
    },
    {
      id: 'nest-prop', ko: '속성도 묶기', name: 'font: { }', on: 2,
      line: 'font-size, font-weight 처럼 앞이 같은 속성을 묶어 적어요.',
      scss: `.sign {
  font: {
    size: 22px;
    weight: 700;
  }
}`,
      also: { 2: [3, 4] },
      steps: [[2, 'font 뒤에 : 을 적고 중괄호를 열어요.'], [3, 'font-size 가 돼요.'], [4, 'font-weight 가 돼요.']],
      base: '.sign { padding: 10px 18px; border-radius: 10px; background: #ffd65a; }', html: '<div class="sign">나가는 곳</div>',
      now: 'CSS 에는 없어요. 속성을 하나씩 적거나 font 한 줄로 줄여 적어요.', to: 'idea-shorthand',
      kw: 'sass속성중첩',
    },
    {
      id: 'at-root', ko: '밖으로 꺼내기', name: '@at-root', on: 4,
      line: '안에 적었지만 바깥 선택자를 붙이지 않아요. 가까이 두고 싶지만 따로도 쓰는 규칙에 써요.',
      scss: `.card {
  border: 2px solid #3451c6;

  @at-root .badge {
    background: #ffd65a;
  }
}`,
      steps: [[1, '이 안에 적으면 보통 .card 가 앞에 붙어요.'], [4, '.card .badge 가 아니라 .badge 로 나와요. 그래서 카드 밖에서도 노랗게 돼요.']],
      base: '.card { display: inline-block; margin-right: 8px; padding: 10px 16px; border-radius: 10px; }\nb { padding: 2px 10px; border-radius: 99px; font-size: 14px; }', html: '<div class="card">바람 <b class="badge">강함</b></div><b class="badge">카드 밖</b>',
      now: 'CSS 에서는 중첩하지 않고 밖에 따로 적어요.', to: 'vs-nesting-plain',
      kw: '@at-root atroot',
    },
    {
      id: 'nest-supports', ko: '되는지 묻고 쓰기', name: '@supports', on: 4,
      line: '브라우저가 아는 것일 때만 쓸 선언을 그 규칙 안에 적어요. 나온 CSS 에서는 밖으로 나와요.',
      scss: `.card {
  border-radius: 14px;

  @supports (corner-shape: squircle) {
    border-radius: 28px;
    corner-shape: squircle;
  }
}`,
      steps: [[2, '모든 브라우저가 쓰는 모습이에요.'], [4, '아는 브라우저인지 물어요. CSS 에서는 밖으로 나와요.'], [6, '아는 브라우저만 이 모양이 돼요.']],
      base: '.card { padding: 16px 24px; background: #dbe1ff; font-weight: 600; }', html: '<div class="card">평창</div>',
      now: 'CSS 의 중첩에서도 규칙 안에 @supports 를 적을 수 있어요.', to: 'at-supports',
      kw: 'sass@supports',
    },
  ] },
  { ko: '묶어 쓰기', ch: '@', hint: '자주 쓰는 선언을 묶어 두고 꺼내 써요', items: [
    {
      id: 'mixin', ko: '믹스인', name: '@mixin', on: 7,
      line: '선언 묶음에 이름을 붙이고, @include 로 가져다 써요. 괄호로 값을 넘길 수 있어요.',
      scss: `@mixin pill($bg) {
  padding: 6px 16px;
  border-radius: 99px;
  background: $bg;
}

.sun { @include pill(#ffd65a); }
.rain { @include pill(#a9bdf5); }`,
      base: 'b { display: inline-block; margin: 0 4px; }', html: '<b class="sun">맑음</b><b class="rain">비</b>',
      steps: [[1, '선언 묶음에 pill 이라는 이름을 붙여요. $bg 는 나중에 받을 값이에요.'], [7, '묶음을 가져다 쓰면서 노랑을 넘겨요.'], [8, '같은 묶음을 파랑으로 한 번 더 써요.']],
      now: '모든 브라우저에서 되는 믹스인은 아직 없어요. 같은 선언은 클래스 하나로 모으고, 다른 값만 변수로 넘겨요.', to: 'fn-var',
      kw: '@mixin mixin @include 믹스인 믹신 인클루드',
    },
    {
      id: 'mixin-default', ko: '안 넘기면 쓸 값', name: '$값: 기본값', on: 7,
      line: '믹스인이 받을 값에 기본값을 적어요. 부를 때 이름을 적으면 그 값만 바꿀 수 있어요.',
      scss: `@mixin box($pad: 8px, $line: #c6ccd5) {
  padding: $pad 18px;
  border: 2px solid $line;
}

.seoul { @include box; }
.jeju { @include box($line: #3451c6); }`,
      base: 'div { border-radius: 10px; }\n.jeju { margin-top: 8px; }', html: '<div class="seoul">서울</div><div class="jeju">제주</div>',
      steps: [[1, '안 넘기면 쓸 값을 : 뒤에 적어 둬요.'], [6, '아무것도 넘기지 않아서 기본값이 나와요.'], [7, '이름을 적어 $line 만 바꿔요.']],
      now: 'var(--pad, 8px) 처럼 변수가 없을 때 쓸 값을 적어요.', to: 'fn-var',
      kw: '믹스인기본값',
    },
    {
      id: 'content', ko: '묶음째 넘기기', name: '@content', on: 9,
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
      steps: [[1, '화면 폭에 wide 라는 이름을 붙여요.'], [3, '넘겨받은 규칙이 들어올 자리예요.'], [9, '중괄호 안의 규칙이 그 자리에 들어가요.']],
      now: 'CSS 에는 없어요. 그 규칙 안에 @media 를 그대로 적어요.', to: 'mq-nested',
      also: { 3: [9] },
      kw: '@content',
    },
    {
      id: 'extend', ko: '물려받아 쓰기', name: '@extend', on: 5,
      line: '이미 있는 클래스의 선언을 함께 써요. 나온 CSS 에는 두 선택자가 나란히 적혀요.',
      scss: `.msg {
  padding: 8px 18px;
  border-radius: 10px;
}
.rain { @extend .msg; background: #a9bdf5; }`,
      also: { 5: [1] },
      base: '.msg { background: #e7eaef; }\n.rain { margin-top: 8px; }', html: '<div class="msg">알림</div><div class="rain">비가 와요</div>',
      steps: [[1, '알림의 꾸밈이에요.'], [5, '.msg 의 꾸밈을 함께 쓰고 바탕만 바꿔요.']],
      now: '.msg, .rain 처럼 선택자를 쉼표로 이어 적어요. HTML 에 클래스를 둘 다 적어도 돼요.', to: 'sel-list',
      kw: '@extend sass상속',
    },
    {
      id: 'placeholder', ko: '물려주기만 하는 규칙', name: '%이름', on: 1,
      line: '% 로 시작하는 규칙은 혼자서는 CSS 가 되지 않아요. @extend 로 물려받은 곳에만 나와요.',
      scss: `%tag {
  padding: 6px 16px;
  border-radius: 8px;
}

.sun { @extend %tag; background: #ffd65a; }
.rain { @extend %tag; background: #a9bdf5; }`,
      also: { 6: [1], 7: [1] },
      base: 'b { display: inline-block; margin: 0 4px; }', html: '<b class="sun">맑음</b><b class="rain">비</b>',
      steps: [[1, '%tag 라는 이름은 CSS 에 나오지 않아요.'], [6, '물려받은 .sun 이 그 자리에 적혀요.'], [7, '.rain 도 쉼표로 나란히 적혀요.']],
      now: '.sun, .rain 을 쉼표로 이어 적거나, 같은 선언을 .tag 같은 클래스로 모아요.', to: 'sel-list',
      kw: '플레이스홀더선택자 %placeholder',
    },
    {
      id: 'mixin-rest', ko: '몇 개든 받기', name: '$값...', on: 1,
      line: '이름 뒤에 점 셋을 붙이면 몇 개를 넘기든 다 받아요. 그림자처럼 쉼표로 잇는 값에 알맞아요.',
      scss: `@mixin shade($list...) {
  box-shadow: $list;
}

.card {
  @include shade(0 1px 2px #8b94a3,
    0 10px 20px #dbe1ff);
}`,
      also: { 7: [6] },
      steps: [[1, '점 셋을 붙여 여러 값을 한꺼번에 받아요.'], [6, '그림자 둘을 넘겨요. 셋이어도 돼요.'], [2, '받은 것을 그대로 이어 적어요.']],
      base: CARD + '\n.card { background: #fff; }', html: '<div class="card">울릉도</div>',
      now: 'CSS 변수에는 쉼표로 이은 값도 통째로 담을 수 있어요.', to: 'shadow-layers',
      kw: 'sass가변인자 ...',
    },
    {
      id: 'mixin-if', ko: '받은 값으로 고르기', name: '@mixin + @if', on: 9,
      line: '넘겨받은 값을 보고 믹스인 안에서 다른 선언을 골라요.',
      scss: `@mixin badge($on) {
  @if $on {
    background: #3451c6;
    color: #fff;
  } @else {
    background: #e7eaef;
  }
}
.open { @include badge(true); }
.shut { @include badge(false); }`,
      steps: [[1, '켜졌는지를 $on 으로 받아요.'], [9, 'true 를 넘겨서 위쪽 선언이 들어가요.'], [10, 'false 를 넘겨서 아래쪽 선언이 들어가요.']],
      base: CHIP, html: '<b class="open">운행 중</b><b class="shut">운행 끝</b>',
      now: 'CSS 에서는 클래스를 둘로 나눠 적어요.', to: 'idea-component-variables',
      kw: '믹스인조건 sass믹스인if',
    },
    {
      id: 'content-using', ko: '규칙에 값 건네기', name: '@content() using', on: 8,
      line: '믹스인이 가진 값을 넘겨받은 규칙에 건네줘요. 되풀이하면서 규칙은 밖에서 정할 때 써요.',
      scss: `$days: (sat: #a9bdf5, sun: #ffb3a7);

@mixin days {
  @each $d, $c in $days {
    .#{$d} { @content($c); }
  }
}
@include days using ($c) {
  background: $c;
}`,
      also: { 5: [9] },
      steps: [[4, '토요일과 일요일을 하나씩 꺼내요.'], [5, '꺼낸 색을 @content 에 건네요.'], [8, 'using 뒤의 이름으로 그 색을 받아요.'], [9, '받은 색을 어디에 쓸지는 여기서 정해요.']],
      base: CHIP, html: '<b class="sat">토</b><b class="sun">일</b>',
      now: 'CSS 에는 없어요. 규칙을 하나씩 적어요.', to: 'idea-sass',
      kw: 'using sassusing',
    },
  ] },
  { ko: '셈하기', ch: '+', hint: '수와 색을 셈해서 넣어요', items: [
    {
      id: 'math', ko: '나누기', name: 'math.div()', on: 4,
      line: '수를 나눠요. 예전에 쓰던 빗금은 이제 나누기가 아니에요.',
      scss: `@use "sass:math";

.bar {
  width: math.div(100%, 4);
}`,
      base: '.road { width: 220px; background: #e7eaef; }\n.bar { height: 28px; background: #3451c6; }', html: '<div class="road"><div class="bar"></div></div>',
      steps: [[1, '셈하는 함수는 맨 위에서 불러와요.'], [4, '100% 를 넷으로 나눠 25% 가 돼요.']],
      now: 'width: calc(100% / 4) 로 바로 적어요.', to: 'fn-calc',
      kw: 'math.div sass:math sass나누기',
    },
    {
      id: 'function', ko: '내 함수', name: '@function', on: 1,
      line: '자주 쓰는 셈에 이름을 붙여요. 믹스인은 선언을 만들고, 함수는 값 하나를 돌려줘요.',
      scss: `@function space($n) {
  @return $n * 4px;
}

.card {
  padding: space(3) space(8);
}`,
      also: { 1: [6], 2: [6] },
      base: '.card { border-radius: 12px; background: #dbe1ff; font-weight: 600; }', html: '<div class="card">속초</div>',
      steps: [[1, 'space 라는 함수를 만들어요. $n 은 받을 수예요.'], [2, '받은 수에 4px 을 곱해 돌려줘요.'], [6, '3 은 12px, 8 은 32px 이 돼요.']],
      now: 'CSS 에도 @function 이 생겼지만 아직 안 되는 브라우저가 있어요.', to: 'at-function',
      kw: '@return sass함수 scss함수',
    },
    {
      id: 'color', ko: '색 어둡게', name: 'color.adjust()', on: 6,
      line: '정해 둔 색에서 조금 어둡거나 밝은 색을 만들어요.',
      scss: `@use "sass:color";
$sky: hsl(228, 60%, 50%);

.btn {
  background: $sky;
  border-color: color.adjust($sky,
    $lightness: -20%);
}`,
      base: '.btn { padding: 8px 22px; border: 5px solid; border-radius: 10px; font: 600 15px system-ui; color: #fff; }', html: '<button class="btn">표 예매</button>',
      steps: [[2, '바탕이 될 색이에요.'], [5, '바탕에는 그대로 써요.'], [6, '테두리에는 밝기를 20% 낮춘 색을 써요.']],
      now: 'color-mix() 로 검정을 조금 섞으면 비슷해요.', to: 'fn-color-mix',
      also: { 7: [6] },
      kw: 'color.adjust color.scale sass:color lighten',
    },
    {
      id: 'ops', ko: '더하고 곱하기', name: '+ - *', on: 4,
      line: '더하기, 빼기, 곱하기는 기호로 바로 적어요. 빈칸을 앞뒤로 띄어요.',
      scss: `$base: 8px;

.card {
  padding: ($base + 6px) ($base * 3);
  margin-top: $base * 2;
}`,
      steps: [[1, '간격의 기준이에요.'], [4, '14px 과 24px 이 돼요.'], [5, '16px 이 돼요.']],
      base: '.card { border-radius: 12px; background: #dbe1ff; font-weight: 600; }', html: '<div class="card">목포</div>',
      now: 'calc(var(--base) * 3) 처럼 calc() 안에 적어요.', to: 'fn-calc',
      kw: 'sass더하기 sass곱하기 sass계산',
    },
    {
      id: 'mod', ko: '나머지', name: '%', on: 4,
      line: '나누고 남은 수를 돌려줘요. 둘에 하나, 셋에 하나를 고를 때 써요.',
      scss: `@for $i from 1 through 4 {
  .d#{$i} {
    height: 24px;
    @if $i % 2 == 0 { height: 44px; }
  }
}`,
      steps: [[1, '1부터 4까지 되풀이해요.'], [4, '2로 나눈 나머지가 0이면 짝수예요. 짝수만 높아져요.']],
      base: '.row { display: flex; align-items: end; gap: 8px; }\n.row div { width: 28px; border-radius: 6px; background: #3451c6; }', html: '<div class="row"><div class="d1"></div><div class="d2"></div><div class="d3"></div><div class="d4"></div></div>',
      now: '짝수 번째를 고를 때는 :nth-child(even) 이면 돼요.', to: 'pick-even',
      kw: 'sass나머지 sass홀짝',
    },
    {
      id: 'unitless', ko: '단위 지우기', name: 'math.div(px, px)', on: 6,
      line: '같은 단위끼리 나누면 단위가 지워져요. 줄 높이처럼 단위 없는 수가 필요할 때 써요.',
      scss: `@use "sass:math";
$size: 16px;

.note {
  font-size: $size;
  line-height: math.div(28px, $size);
}`,
      steps: [[2, '글자 크기예요.'], [6, '28px 을 16px 으로 나눠 1.75 가 돼요.']],
      base: '.note { width: 210px; padding: 12px 16px; border-radius: 12px; background: #eef0ff; }', html: '<div class="note">줄 사이가 넉넉하면 긴 글도 편하게 읽혀요.</div>',
      now: '줄 높이는 1.75 처럼 단위 없는 수로 바로 적으면 돼요.', to: 'vs-unitless-line-height',
      kw: 'sass단위 strip-unit stripunit',
    },
    {
      id: 'round', ko: '반올림', name: 'math.round()', on: 4,
      line: '소수를 가까운 정수로 맞춰요. 올림은 math.ceil(), 내림은 math.floor() 예요.',
      scss: `@use "sass:math";

.bar {
  width: math.round(133.7px);
  height: math.floor(28.9px);
}`,
      steps: [[4, '134px 이 돼요.'], [5, '소수를 버려서 28px 이 돼요.']],
      base: '.bar { border-radius: 6px; background: #3451c6; }', html: '<div class="bar"></div>',
      now: 'CSS 에도 round() 가 있어요. round(133.7px, 1px) 처럼 몇 단위로 맞출지 함께 적어요.', to: 'fn-round',
      kw: 'math.round math.ceil math.floor sass반올림',
    },
    {
      id: 'percentage', ko: '비율을 %로', name: 'math.percentage()', on: 4,
      line: '0.375 같은 비율을 37.5% 로 바꿔요.',
      scss: `@use "sass:math";

.done {
  width: math.percentage(math.div(3, 8));
}`,
      steps: [[4, '여덟 가운데 셋이라 37.5% 가 돼요.']],
      base: '.road { width: 230px; border-radius: 99px; background: #e7eaef; }\n.done { height: 18px; border-radius: 99px; background: #3451c6; }', html: '<div class="road"><div class="done"></div></div>',
      now: 'calc(3 / 8 * 100%) 로 적어요.', to: 'fn-calc',
      kw: 'math.percentage percentage() sass퍼센트',
    },
    {
      id: 'mix', ko: '두 색 섞기', name: 'color.mix()', on: 6,
      line: '물감처럼 두 색을 섞어요. 셋째 값은 앞의 색이 얼마나 들어가는지예요.',
      scss: `@use "sass:color";
$sea: #a9bdf5;
$sand: #ffd75b;

.a { background: $sea; }
.b { background: color.mix($sea, $sand); }
.c { background: $sand; }`,
      steps: [[2, '바다색이에요.'], [3, '모래색이에요.'], [6, '비율을 안 적으면 반씩 섞어요.']],
      base: CHIP, html: '<b class="a">바다</b><b class="b">바닷가</b><b class="c">모래</b>',
      now: 'color-mix(in srgb, 바다색, 모래색) 으로 똑같이 섞어요.', to: 'fn-color-mix',
      kw: 'color.mix sass색섞기',
    },
    {
      id: 'scale', ko: '비율로 밝게', name: 'color.scale()', on: 6,
      line: '남은 만큼의 몇 %를 옮겨요. 아무리 밝혀도 넘치지 않아서 color.adjust() 보다 다루기 쉬워요.',
      scss: `@use "sass:color";
$sky: hsl(228, 60%, 50%);

.a { background: $sky; }
.b {
  background: color.scale($sky,
    $lightness: 60%);
}`,
      also: { 7: [6] },
      steps: [[2, '밝기가 50% 인 파랑이에요.'], [6, '100% 까지 남은 50% 에서 60% 만큼 가요. 그래서 80% 가 돼요.']],
      base: `${CHIP}\n.a { color: #fff; }`, html: '<b class="a">한낮</b><b class="b">아침</b>',
      now: 'hsl(from 색 h s 80%) 처럼 있는 색에서 밝기만 바꿔 적어요.', to: 'fn-relative-color',
      kw: 'color.scale sass밝게',
    },
    {
      id: 'alpha', ko: '색 비치게', name: 'rgba($색, 0.3)', on: 4,
      line: '담아 둔 색에 투명도만 붙여요.',
      scss: `$main: #3451c6;

.glass {
  background: rgba($main, 0.3);
  border: 2px solid $main;
}`,
      steps: [[1, '색은 한 번만 적어요.'], [4, '같은 색이 30% 만 칠해져요.'], [5, '테두리는 그대로 진해요.']],
      base: '.glass { padding: 14px 22px; border-radius: 12px; font-weight: 600; }', html: '<div class="glass">유리창</div>',
      now: 'CSS 의 rgb(from 색 r g b / 0.3) 으로도 할 수 있어요.', to: 'fn-relative-color',
      kw: 'sass투명도 rgba($',
    },
    {
      id: 'concat', ko: '글자 잇기', name: '"글" + $값', on: 5,
      line: '더하기로 글자를 이어요. 따옴표 안에 #{ } 로 끼워도 똑같아요.',
      scss: `$city: "강릉";

.go::before {
  margin-right: 6px;
  content: $city + "행";
}`,
      steps: [[1, '도시 이름을 담아요.'], [5, '두 글을 이어서 "강릉행" 이 돼요.']],
      base: '.go { padding: 8px 16px; border-radius: 8px; background: #22357f; color: #fff; font-weight: 600; }', html: '<div class="go">09:20</div>',
      now: 'content: var(--city) "행" 처럼 나란히 적으면 이어서 보여요.', to: 'content',
      kw: 'sass문자열 sass글자',
    },
  ] },
  { ko: '되풀이와 조건', ch: 'if', hint: '비슷한 규칙을 한꺼번에 찍거나, 골라서 남겨요', items: [
    {
      id: 'each', ko: '하나씩 되풀이', name: '@each', on: 4,
      line: '묶음에서 하나씩 꺼내 비슷한 규칙을 한꺼번에 찍어요.',
      scss: `$tags: (sun: #ffd65a, cloud: #dbe1ff,
  rain: #a9bdf5);

@each $name, $c in $tags {
  .tag-#{$name} { background: $c; }
}`,
      base: CHIP, html: '<b class="tag-sun">맑음</b><b class="tag-cloud">흐림</b><b class="tag-rain">비</b>',
      steps: [[1, '이름과 색을 짝지어 담아요.'], [4, '하나씩 꺼내 $name 과 $c 에 담아요.'], [5, '꺼낼 때마다 규칙 하나가 나와요.']],
      now: 'CSS 에는 없어요. 규칙을 하나씩 적어요.', to: 'idea-sass',
      also: { 2: [4] },
      kw: '@each sass반복문 scss반복문 sass되풀이',
    },
    {
      id: 'for', ko: '몇 번 되풀이', name: '@for', on: 1,
      line: '1부터 3까지처럼 수를 세면서 규칙을 찍어요.',
      scss: `@for $i from 1 through 3 {
  .bar-#{$i} { width: $i * 40px; }
}`,
      base: 'div { height: 18px; margin: 4px 0; border-radius: 4px; background: #3451c6; }', html: '<div class="bar-1"></div><div class="bar-2"></div><div class="bar-3"></div>',
      steps: [[1, '$i 가 1, 2, 3 으로 바뀌며 세 번 돌아요.'], [2, '이름과 너비에 $i 가 들어가요.']],
      now: 'sibling-index() 로 몇째인지 알아내 셈할 수 있어요. 옛 브라우저에서는 안 돼요.', to: 'fn-sibling-index',
      kw: '@for @while sass반복문 scss반복문',
    },
    {
      id: 'if', ko: '골라서 남기기', name: '@if', on: 4,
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
      steps: [[1, '고를 때 볼 값이에요.'], [4, '값이 같아서 이쪽만 남아요.'], [6, '맞지 않는 쪽은 CSS 에 나오지 않아요.']],
      now: 'CSS 의 if() 는 화면이 열린 뒤에 골라요. Sass 는 파일을 만들 때 하나만 남겨요. CSS 의 것은 아직 안 되는 브라우저가 있어요.', to: 'fn-if',
      kw: '@else sass조건문 scss조건문',
    },
    {
      id: 'each-list', ko: '이름만 되풀이', name: '@each $이름 in', on: 1,
      line: '짝이 아니라 이름만 늘어놓고 하나씩 꺼내요.',
      scss: `@each $side in top, left {
  .line-#{$side} {
    border-#{$side}: 6px solid #3451c6;
  }
}`,
      steps: [[1, 'top 과 left 를 차례로 $side 에 담아요.'], [2, '클래스 이름에 끼워요.'], [3, '속성 이름에도 끼울 수 있어요.']],
      base: 'b { display: inline-block; margin: 0 6px; padding: 8px 18px; background: #eef0ff; }', html: '<b class="line-top">위</b><b class="line-left">왼쪽</b>',
      now: 'CSS 에는 없어요. 규칙을 하나씩 적어요.', to: 'idea-sass',
      kw: 'sass목록반복',
    },
    {
      id: 'for-to', ko: '끝을 빼고 세기', name: '@for … to', on: 1,
      line: 'through 는 끝 수까지, to 는 끝 수 바로 앞까지 세요.',
      scss: `@for $i from 1 to 4 {
  .to-#{$i} { opacity: $i * 0.3; }
}`,
      steps: [[1, '4 앞에서 멈춰서 1, 2, 3 만 돌아요.'], [2, '클수록 진해져요.']],
      base: 'b { display: inline-block; margin: 0 4px; padding: 8px 16px; border-radius: 8px; background: #3451c6; color: #fff; }', html: '<b class="to-1">1</b><b class="to-2">2</b><b class="to-3">3</b>',
      now: 'CSS 에는 없어요. 규칙을 하나씩 적어요.', to: 'nth-child',
      kw: 'through @forto',
    },
    {
      id: 'while', ko: '될 때까지 되풀이', name: '@while', on: 2,
      line: '조건이 맞는 동안 되풀이해요. 수를 바꾸는 줄을 빼먹으면 끝나지 않아요.',
      scss: `$w: 160;
@while $w > 30 {
  .w-#{$w} { width: $w * 1px; }
  $w: $w * 0.5;
}`,
      steps: [[1, '160 에서 시작해요.'], [2, '30 보다 큰 동안 돌아요. 160, 80, 40 이에요.'], [4, '한 바퀴마다 반으로 줄여요. 이 줄이 없으면 끝나지 않아요.']],
      also: { 4: [3] },
      base: 'div { height: 18px; margin: 4px 0; border-radius: 4px; background: #3451c6; }', html: '<div class="w-160"></div><div class="w-80"></div><div class="w-40"></div>',
      now: 'CSS 에는 없어요. 몇 번인지 알면 Sass 에서도 @for 가 더 안전해요.', to: 'idea-sass',
      kw: '@while sasswhile',
    },
    {
      id: 'index', ko: '몇째인지 함께', name: 'list.index()', on: 6,
      line: '되풀이하면서 지금 것이 몇째인지 알아내요.',
      scss: `@use "sass:list";
$all: seoul, daejeon, busan;

@each $s in $all {
  .#{$s} {
    width: 60px * list.index($all, $s);
  }
}`,
      steps: [[2, '역 이름을 차례로 담아요.'], [4, '하나씩 꺼내요.'], [6, '몇째인지에 60px 을 곱해서 점점 길어져요.']],
      base: 'div { margin-top: 6px; padding: 4px 12px; border-radius: 6px; background: #dbe1ff; font-weight: 600; }', html: '<div class="seoul">서울</div><div class="daejeon">대전</div><div class="busan">부산</div>',
      now: 'sibling-index() 가 몇째인지 알려 줘요. 옛 브라우저에서는 안 돼요.', to: 'fn-sibling-index',
      kw: 'list.index sass인덱스',
    },
    {
      id: 'else-if', ko: '여러 갈래', name: '@else if', on: 6,
      line: '위에서부터 하나씩 묻고, 처음 맞는 곳에서 멈춰요.',
      scss: `$temp: 24;

.now {
  @if $temp > 28 {
    background: #ffb3a7;
  } @else if $temp > 18 {
    background: #ffd65a;
  } @else {
    background: #a9bdf5;
  }
}`,
      steps: [[1, '오늘 기온이에요.'], [4, '28보다 크지 않아서 지나가요.'], [6, '18보다 커서 여기가 남아요.'], [8, '앞에서 골랐으니 여기까지 오지 않아요.']],
      base: '.now { padding: 14px 24px; border-radius: 12px; font-weight: 700; }', html: '<div class="now">24°</div>',
      now: 'CSS 의 if() 도 갈래를 여럿 적을 수 있어요. 아직 안 되는 브라우저가 있어요.', to: 'fn-if',
      kw: '@elseif sasselseif',
    },
    {
      id: 'logic', ko: '둘 다, 하나라도', name: 'and, or, not', on: 5,
      line: '조건을 이어요. and 는 둘 다 맞을 때, or 는 하나라도 맞을 때, not 은 반대일 때예요.',
      scss: `$rain: true;
$wind: false;

.trip {
  @if $rain and not $wind {
    background: #a9bdf5;
  }
}`,
      steps: [[1, '비가 와요.'], [2, '바람은 안 불어요.'], [5, '비가 오고 바람이 없을 때라서 맞아요.']],
      base: '.trip { padding: 14px 22px; border-radius: 12px; font-weight: 600; }', html: '<div class="trip">우산 쓰고 걷기</div>',
      now: '@media 에서도 and, or, not 으로 조건을 이어요.', to: 'at-media',
      kw: 'sassand sassor sassnot',
    },
    {
      id: 'if-fn', ko: '한 줄로 고르기', name: 'if(sass())', on: 4,
      line: '값 하나만 고를 때는 한 줄로 적어요. 조건을 sass() 로 감싸면 Sass 가 미리 골라요.',
      scss: `$dark: true;

.card {
  color: if(sass($dark): #fff; else: #111);
  background: if(sass($dark): #22357f;
    else: #dbe1ff);
}`,
      also: { 6: [5] },
      steps: [[1, '어두운 화면이라고 정해요.'], [4, '맞으니 앞의 흰색만 남아요.'], [5, '바탕도 앞의 남색만 남아요.']],
      base: CARD, html: '<div class="card">밤 기차</div>',
      now: 'CSS 의 if() 와 꼴이 같아요. CSS 의 것은 화면이 열린 뒤에 골라요.', to: 'fn-if',
      kw: 'if(sass sass삼항 if($',
    },
  ] },
  { ko: '파일 나누기', ch: '_', hint: '여러 파일에 나눠 적고 하나로 합쳐요', items: [
    {
      id: 'use', ko: '파일 불러오기', name: '@use', on: 3,
      line: '다른 파일의 변수와 믹스인을 가져와요. 꺼낼 때는 파일 이름을 앞에 붙여요.',
      scss: `@use "colors";

.card { background: colors.$fog; }`,
      files: [['_colors.scss', '$fog: #dbe1ff;']], also: { 1: [3] },
      base: CARD, html: '<div class="card">대관령은 안개</div>',
      steps: [[1, '_colors.scss 를 불러와요. 밑줄과 .scss 는 빼고 적어요.'], [3, '파일 이름 colors 를 앞에 붙여 꺼내요.']],
      now: 'CSS 의 @import 는 파일을 따로 내려받아요. Sass 는 미리 하나로 합쳐요.', to: 'at-import',
      kw: '@use sass파일 scss파일 sass@import',
    },
    {
      id: 'use-as', ko: '짧은 이름으로', name: '@use … as', on: 1,
      line: '불러온 파일을 부를 이름을 정해요. 이름이 길거나 겹칠 때 써요.',
      scss: `@use "colors" as c;

.card { background: c.$sun; }`,
      files: [['_colors.scss', '$sun: #ffd65a;']], also: { 1: [3] },
      base: CARD, html: '<div class="card">여수는 맑음</div>',
      steps: [[1, 'colors 를 c 라고 부르기로 해요.'], [3, '짧은 이름으로 꺼내요.']],
      now: 'CSS 변수에는 앞에 붙는 파일 이름이 없어요. --color-sun 처럼 이름에 직접 적어요.', to: 'idea-custom-property',
      kw: 'sass네임스페이스 @useas',
    },
    {
      id: 'use-with', ko: '값을 바꿔서 불러오기', name: '@use … with', on: 1,
      line: '불러올 파일이 !default 로 적어 둔 값을 내 값으로 바꿔요.',
      scss: `@use "theme" with ($main: #4f7a5a);

.btn { background: theme.$main; }`,
      files: [['_theme.scss', '$main: #3451c6 !default;']], also: { 1: [3] },
      base: '.btn { padding: 10px 22px; border: 0; border-radius: 10px; font: 600 15px system-ui; color: #fff; }', html: '<button class="btn">길 찾기</button>',
      steps: [[1, '$main 을 초록으로 바꿔서 불러와요.'], [3, '바뀐 초록이 나와요.']],
      now: 'CSS 변수는 뒤에서 다시 적으면 그 값으로 바뀌어요. 파일을 다시 만들지 않아도 돼요.', to: 'idea-custom-property',
      kw: 'sass테마 @usewith',
    },
    {
      id: 'forward', ko: '모아서 내보내기', name: '@forward', on: 1,
      line: '여러 파일을 한 파일에 모아 둬요. 쓰는 쪽에서는 그 파일 하나만 불러와요.',
      scss: `@use "style";

.card { background: style.$fog; }`,
      files: [['_style.scss', '@forward "colors";'], ['_colors.scss', '$fog: #dbe1ff;']], also: { 1: [3] },
      base: CARD, html: '<div class="card">횡성은 안개</div>',
      steps: [[1, 'style 하나만 불러와요.'], [3, '_colors.scss 의 변수도 style 이름으로 꺼내요.']],
      now: '@import 만 모은 CSS 파일을 두면 비슷해요. 파일이 많으면 느려져요.', to: 'idea-file-split',
      kw: '@forward',
    },
    {
      id: 'use-star', ko: '이름 없이 꺼내기', name: '@use … as *', on: 1,
      line: '파일 이름을 앞에 붙이지 않고 바로 꺼내요. 이름이 겹치면 어느 파일의 것인지 몰라 오류가 나요.',
      scss: `@use "colors" as *;

.card { background: $fog; }`,
      files: [['_colors.scss', '$fog: #dbe1ff;']], also: { 1: [3] },
      steps: [[1, '별표를 적으면 앞에 붙일 이름이 없어져요.'], [3, 'colors. 없이 바로 써요.']],
      base: CARD, html: '<div class="card">안개 낀 호수</div>',
      now: 'CSS 변수는 어느 파일에서 왔든 이름만으로 꺼내요.', to: 'fn-var',
      kw: 'as* @useas*',
    },
    {
      id: 'private', ko: '파일 안에 감추기', name: '$-이름', on: 3,
      line: '이름을 - 로 시작하면 다른 파일에서 꺼낼 수 없어요. 그 파일 안에서만 쓸 값에 붙여요.',
      scss: `@use "theme";

.btn { background: theme.$main; }`,
      files: [['_theme.scss', '$-blue: #3451c6;\n$main: $-blue;']], also: { 1: [3] },
      steps: [[1, 'theme 을 불러와요. $-blue 는 밖에서 안 보여요.'], [3, '밖에 내놓은 $main 만 꺼낼 수 있어요.']],
      base: '.btn { padding: 10px 22px; border: 0; border-radius: 10px; font: 600 15px system-ui; color: #fff; }', html: '<button class="btn">지도 열기</button>',
      now: 'CSS 변수는 감출 수 없어요. --_blue 처럼 밑줄을 붙여 안쪽 것이라고 약속해요.', to: 'idea-component-variables',
      kw: '$- sass비공개',
    },
    {
      id: 'forward-as', ko: '이름을 바꿔 내보내기', name: '@forward … as', on: 3,
      line: '내보낼 때 이름 앞에 말을 붙여요. 여러 파일을 모을 때 이름이 겹치지 않아요.',
      scss: `@use "kit";

.card { background: kit.$color-fog; }`,
      files: [['_kit.scss', '@forward "colors" as color-*;'], ['_colors.scss', '$fog: #dbe1ff;']], also: { 1: [3] },
      steps: [[1, 'kit 하나만 불러와요.'], [3, '_kit.scss 가 color- 를 붙여 내보내서 이름이 $color-fog 예요.']],
      base: CARD, html: '<div class="card">안개</div>',
      now: 'CSS 에는 없어요. 처음부터 --color-fog 처럼 적어요.', to: 'idea-custom-property',
      kw: 'forwardas',
    },
  ] },
  { ko: '만들어 보기', ch: '{}', hint: '사이트를 만들 때 정말로 자주 쓰는 것이에요', items: [
    {
      id: 'make-ellipsis', ko: '말줄임 한 줄로', name: '@mixin ellipsis', on: 8,
      line: '셋을 늘 같이 적어야 하는 말줄임을 믹스인 하나로 만들어요.',
      scss: `@mixin ellipsis {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.title {
  @include ellipsis;
  width: 180px;
}`,
      also: { 8: [2, 3, 4] },
      steps: [[1, '말줄임에 필요한 셋을 묶어요.'], [8, '한 줄이면 셋이 다 들어와요. 하나를 빼먹을 일이 없어요.'], [9, '글이 이 너비를 넘으면 … 로 줄어요. 안 적으면 부모의 너비에서 잘려요.']],
      base: '.title { padding: 10px 16px; border-radius: 10px; background: #eef0ff; font-weight: 600; }', html: '<div class="title">바다를 따라 걷는 사흘짜리 여행</div>',
      now: '.ellipsis 클래스를 하나 만들어 HTML 에 붙여도 돼요.', to: 'idea-truncate',
      kw: '말줄임믹스인',
    },
    {
      id: 'make-screens', ko: '화면 폭에 이름 붙이기', name: '@include up(sm)', on: 12,
      line: '480px, 768px 을 외우지 않고 이름으로 불러요. 사이트를 만들 때 자주 쓰는 믹스인이에요.',
      scss: `@use "sass:map";
$sizes: (sm: 480px, md: 768px);

@mixin up($at) {
  @media (min-width: map.get($sizes, $at)) {
    @content;
  }
}

.list {
  display: grid;
  @include up(sm) {
    grid-template-columns: 1fr 1fr;
  }
}`,
      also: { 6: [13] },
      steps: [[2, '화면 폭마다 이름을 붙여 한곳에 모아요.'], [5, '이름으로 폭을 찾아 @media 를 만들어요.'], [12, '480px 부터 두 칸이 돼요. 숫자를 안 적어도 돼요.']],
      base: '.list { gap: 8px; }\n.list b { padding: 6px 20px; border-radius: 8px; background: #dbe1ff; }', html: '<div class="list"><b>서울</b><b>강릉</b><b>부산</b><b>제주</b></div>',
      now: 'CSS 변수는 @media 의 괄호 안에서 못 써요. 숫자를 바로 적어요.', to: 'mq-breakpoints',
      kw: 'sass브레이크포인트 breakpoint믹스인 반응형믹스인',
    },
    {
      id: 'make-space', ko: '간격 클래스 한 벌', name: '.mt-1 … .mt-4', on: 1,
      line: 'mt-1 부터 mt-4 까지, 값만 다른 클래스를 한꺼번에 찍어요.',
      scss: `@for $i from 1 through 4 {
  .mt-#{$i} { margin-top: $i * 6px; }
}`,
      steps: [[1, '네 번 되풀이해요.'], [2, '6px 씩 커지는 클래스가 네 개 나와요.']],
      base: 'div { padding: 2px 16px; border-radius: 6px; background: #dbe1ff; font-weight: 600; }', html: '<div class="mt-1">1</div><div class="mt-2">2</div><div class="mt-3">3</div><div class="mt-4">4</div>',
      now: 'CSS 로는 네 줄을 다 적어요. 안 쓰는 클래스까지 만들지 않도록 필요한 만큼만 찍어요.', to: 'idea-spacing-scale',
      kw: '유틸리티클래스 sass유틸리티',
    },
    {
      id: 'make-vars', ko: 'CSS 변수 한 벌 만들기', name: '--#{$이름}', on: 5,
      line: '색은 Sass 맵에 모아 두고, 쓰는 것은 CSS 변수로 해요. 둘의 좋은 점을 같이 써요.',
      scss: `$colors: (sea: #3451c6, sand: #ffe9a8);

:root {
  @each $name, $c in $colors {
    --#{$name}: #{$c};
  }
}
.card {
  color: var(--sea);
  background: var(--sand);
}`,
      steps: [[1, '색을 한곳에 모아요.'], [5, '이름마다 --sea, --sand 가 나와요.'], [9, '쓸 때는 보통 CSS 변수예요.']],
      base: CARD, html: '<div class="card">해운대</div>',
      now: ':root 에 변수를 하나씩 적으면 똑같아요.', to: 'idea-custom-property',
      kw: 'sasscss변수 sass테마변수',
    },
    {
      id: 'make-buttons', ko: '단추 색 한 벌', name: '.btn-#{$이름}', on: 6,
      line: '색 하나만 적으면 바탕과, 마우스를 올렸을 때의 색까지 함께 나와요.',
      scss: `@use "sass:color";
$kinds: (go: hsl(228, 60%, 48%),
  stop: hsl(8, 60%, 44%));

@each $name, $c in $kinds {
  .btn-#{$name} {
    background: $c;
    &:hover {
      background: color.scale($c,
        $lightness: -30%);
    }
  }
}`,
      also: { 3: [5], 10: [9] },
      steps: [[2, '단추 이름과 색을 짝지어요.'], [6, '이름마다 클래스가 나와요.'], [9, '올렸을 때의 색은 바탕색에서 저절로 만들어요.']],
      base: 'button { margin: 0 4px; padding: 10px 22px; border: 0; border-radius: 10px; font: 600 15px system-ui; color: #fff; }', html: '<button class="btn-go">떠나기</button><button class="btn-stop">그만두기</button>',
      now: '클래스마다 --c 만 바꾸고, 올렸을 때는 color-mix() 로 진하게 해요.', to: 'idea-component-variables',
      kw: 'sass버튼 버튼믹스인',
    },
    {
      id: 'make-hover', ko: '마우스와 키보드 함께', name: '@mixin hover', on: 6,
      line: '마우스를 올렸을 때와 키보드로 왔을 때를 늘 같이 적게 해 줘요.',
      scss: `@mixin hover {
  &:hover, &:focus-visible { @content; }
}
.btn {
  background: #3451c6;
  @include hover { background: #22357f; }
}`,
      also: { 2: [6] },
      steps: [[2, '두 상태를 한 묶음으로 만들어요.'], [6, '한 번만 적어도 둘 다 나와요. 올려 보거나 Tab 으로 가 보세요.']],
      base: '.btn { padding: 10px 22px; border: 0; border-radius: 10px; font: 600 15px system-ui; color: #fff; }', html: '<button class="btn">자리 고르기</button>',
      now: 'CSS 의 중첩에서도 &:hover, &:focus-visible 를 이어 적으면 돼요.', to: 'focus-visible',
      kw: 'hover믹스인',
    },
    {
      id: 'make-dark', ko: '어두운 화면 한 줄로', name: '@mixin dark', on: 9,
      line: '어두운 화면일 때의 긴 조건을 믹스인 뒤에 감춰요.',
      scss: `@mixin dark {
  @media (prefers-color-scheme: dark) {
    @content;
  }
}

.card {
  background: #dbe1ff;
  @include dark {
    background: #22357f;
    color: #fff;
  }
}`,
      also: { 3: [10, 11] },
      steps: [[2, '긴 조건은 여기에 한 번만 적어요.'], [8, '밝은 화면의 바탕이에요.'], [9, '어두운 화면의 모습을 바로 옆에 적어요. 컴퓨터가 어두운 화면이면 남색으로 보여요.']],
      base: CARD, html: '<div class="card">창가 자리</div>',
      now: '색만 바꿀 때는 :root 에 color-scheme: light dark 를 적어 두고, light-dark(#dbe1ff, #22357f) 로 적어요.', to: 'fn-light-dark',
      kw: 'dark믹스인 다크모드믹스인',
    },
    {
      id: 'make-rem', ko: 'px 을 rem 으로', name: '@function rem()', on: 7,
      line: '디자인에 적힌 px 을 그대로 적으면 rem 으로 바꿔 줘요. 글자 크기를 키운 사람에게도 맞게 커져요.',
      scss: `@use "sass:math";
@function rem($px) {
  @return math.div($px, 16px) * 1rem;
}

.sign {
  font-size: rem(24px);
  padding: rem(12px) rem(20px);
}`,
      also: { 2: [7, 8], 3: [7, 8] },
      steps: [[2, 'px 을 받는 함수를 만들어요.'], [3, '16px 으로 나누고 1rem 을 곱해요.'], [7, '24px 은 1.5rem 이 돼요.']],
      base: '.sign { border-radius: 10px; background: #ffd65a; font-weight: 700; }', html: '<div class="sign">3번 승강장</div>',
      now: 'calc(24 / 16 * 1rem) 으로 적을 수 있어요.', to: 'vs-px-rem',
      kw: 'pxtorem px-to-rem rem함수 sassrem',
    },
    {
      id: 'make-columns', ko: '칸 너비 한 벌', name: '.col-1 … .col-4', on: 4,
      line: '한 줄을 넷으로 나눠, 몇 칸을 차지할지 이름으로 골라요.',
      scss: `@use "sass:math";
@for $i from 1 through 4 {
  .col-#{$i} {
    width: math.percentage(math.div($i, 4));
  }
}`,
      steps: [[2, '1칸부터 4칸까지 되풀이해요.'], [4, '넷 가운데 몇 칸인지를 % 로 바꿔요.']],
      base: 'div { box-sizing: border-box; }\n.road { width: 230px; }\n.road div { margin-top: 5px; padding: 1px 10px; border-radius: 5px; background: #a9bdf5; font-weight: 600; }', html: '<div class="road"><div class="col-1">1</div><div class="col-2">2</div><div class="col-3">3</div><div class="col-4">4</div></div>',
      now: 'grid-template-columns: repeat(4, 1fr) 로 칸을 나누고, 두 칸을 차지할 것에는 grid-column: span 2 를 적어요.', to: 'fn-repeat',
      kw: 'sass그리드 sass칸',
    },
    {
      id: 'make-ramp', ko: '색 진하기 단계', name: '.sea-1 … .sea-5', on: 4,
      line: '색 하나에서 옅은 것부터 진한 것까지 다섯 단계를 만들어요.',
      scss: `@use "sass:color";
$sea: hsl(228, 60%, 50%);

@for $i from 1 through 5 {
  .sea-#{$i} {
    background: color.change($sea,
      $lightness: 100% - $i * 13%);
  }
}`,
      also: { 7: [6] },
      steps: [[2, '바탕이 될 색이에요.'], [4, '다섯 번 되풀이해요.'], [7, '한 단계마다 13% 씩 어두워져요.']],
      base: '.row { display: flex; }\n.row i { width: 44px; height: 44px; }', html: '<div class="row"><i class="sea-1"></i><i class="sea-2"></i><i class="sea-3"></i><i class="sea-4"></i><i class="sea-5"></i></div>',
      now: 'hsl(from 색 h s 74%) 처럼 단계마다 한 줄씩 적어요.', to: 'fn-relative-color',
      kw: 'color.change sass팔레트 색팔레트',
    },
    {
      id: 'make-triangle', ko: '말풍선 꼬리', name: '@mixin tail', on: 13,
      line: '외우기 어려운 세모 만들기를 믹스인에 넣고, 색과 크기만 넘겨요.',
      scss: `@mixin tail($size, $color) {
  position: relative;
  &::after {
    content: "";
    position: absolute;
    top: 100%;
    left: 24px;
    border: $size solid transparent;
    border-top-color: $color;
  }
}

.say { @include tail(9px, #3451c6); }`,
      only: { 13: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
      steps: [[1, '크기와 색을 받아요.'], [3, '상자 아래에 세모 하나를 붙여요.'], [13, '한 줄이면 꼬리가 생겨요.']],
      base: '.say { margin-bottom: 12px; padding: 12px 20px; border-radius: 12px; background: #3451c6; color: #fff; font-weight: 600; }', html: '<div class="say">곧 도착해요</div>',
      now: '한 군데에서만 쓰면 ::after 를 바로 적는 것이 더 짧아요.', to: 'make-speech-bubble',
      kw: '세모믹스인 triangle믹스인',
    },
  ] },
  { ko: '자주 막히는 곳', ch: '!', hint: '오류 글과 고친 코드를 나란히 놓고 봐요', items: [
    {
      id: 'err-scope', ko: '변수를 못 찾아요', name: 'Undefined variable', on: 4,
      line: '중괄호 안에서 만든 변수는 그 안에서만 쓸 수 있어요.',
      scss: `.card {
  $sky: #3451c6;
}
.badge { background: $sky; }`,
      steps: [[2, '이 중괄호 안에서만 사는 변수예요.'], [4, '밖이라서 $sky 를 몰라요.']],
      fix: `$sky: #3451c6;

.card { color: $sky; }
.badge { background: $sky; }`,
      now: '$sky 를 맨 위로 꺼내면 어디서나 써요.', to: 'vs-css-sass-variable',
      kw: 'undefinedvariable undefinedvariable. sass오류 scss오류 sass에러',
    },
    {
      id: 'err-namespace', ko: '파일 이름을 빼먹었어요', name: 'Undefined variable', on: 3,
      line: '@use 로 불러온 변수는 파일 이름을 붙여야 나와요.',
      scss: `@use "colors";

.card { background: $fog; }`,
      files: [['_colors.scss', '$fog: #dbe1ff;']],
      steps: [[1, 'colors 는 잘 불러왔어요.'], [3, '어느 파일의 $fog 인지 안 적었어요.']],
      fix: `@use "colors";

.card { background: colors.$fog; }`,
      now: 'colors.$fog 로 적어요.', to: 'idea-sass',
      kw: 'undefinedvariable undefinedvariable. sass오류 scss오류',
    },
    {
      id: 'err-semicolon', ko: '; 을 빼먹었어요', name: 'expected ";"', on: 3,
      line: '이 오류는 다음 줄을 가리켜요. 빠진 곳은 그 앞줄의 끝이에요.',
      scss: `.card {
  color: #3451c6
  padding: 14px;
}`,
      steps: [[2, '이 줄의 끝에 ; 이 빠졌어요.'], [3, 'Sass 는 다음 줄에 와서야 알아채요.']],
      fix: `.card {
  color: #3451c6;
  padding: 14px;
}`,
      now: '#3451c6 뒤에 ; 을 적어요. CSS 는 오류 없이 두 줄을 다 버려요.', to: 'why-semicolon',
      kw: 'expected";" expected";". sass오류 scss오류',
    },
    {
      id: 'err-units', ko: '단위가 달라요', name: 'incompatible units', on: 2,
      line: 'px 과 em 처럼 서로 바꿀 수 없는 단위는 Sass 가 미리 더하지 못해요.',
      scss: `.card {
  width: 100px + 2em;
}`,
      steps: [[2, 'em 이 몇 px 인지는 브라우저가 글자 크기를 알아야 셈할 수 있어요.']],
      fix: `.card {
  width: calc(100px + 2em);
}`,
      now: 'calc(100px + 2em) 으로 적으면 브라우저가 셈해요.', to: 'fn-calc',
      kw: 'incompatibleunits sass오류 scss오류',
    },
    {
      id: 'raw-property', ko: '변수 이름이 그대로 나와요', name: '--이름: $이름', on: 4,
      line: 'CSS 변수에 넣는 값은 적은 그대로 나와요. 그래서 $sky 라는 글자가 남아요.',
      scss: `$sky: #3451c6;

.card {
  --bad: $sky;
  --good: #{$sky};
  border: 3px solid var(--good);
}`,
      base: '.card { padding: 14px 18px; border-radius: 12px; font-weight: 600; }', html: '<div class="card">통영</div>',
      steps: [[4, '$sky 라는 글자가 그대로 나와요.'], [5, '#{ } 로 감싸면 색이 들어가요.'], [6, '그래서 테두리에는 --good 을 써요.']],
      now: 'CSS 변수에 넣을 때는 #{$sky} 로 감싸요.', to: 'vs-css-sass-variable',
      kw: '#{$ sass변수안됨 scss변수안됨',
    },
    {
      id: 'raw-slash', ko: '나누기가 안 돼요', name: '200px / 4', on: 2,
      line: '빗금은 나누지 않고 그대로 나와요. 브라우저는 이 선언을 모르는 것으로 보고 버려요.',
      scss: `.bad {
  width: 200px / 4;
}
.good {
  width: calc(200px / 4);
}`,
      base: 'div { margin: 4px 0; padding: 4px 8px; background: #dbe1ff; }', html: '<div class="bad">안 돼요</div><div class="good">돼요</div>',
      steps: [[2, '나누지 않고 빗금이 그대로 나와요.'], [5, 'calc() 로 감싸면 나눠요.']],
      now: 'calc() 로 감싸거나 math.div() 를 써요.', to: 'fn-calc',
      kw: 'sass나누기 scss나누기 slash-div',
    },
    {
      id: 'raw-darken', ko: '옛 함수가 그대로 나와요', name: 'darken()', on: 4,
      line: '옛 글에 많은 darken() 과 lighten() 은 지금 Sass 에 없어요. 오류도 없이 그대로 나와서 색이 안 먹어요.',
      scss: `@use "sass:color";

.bad {
  background: darken(#dbe1ff, 20%);
}
.good {
  background: color.adjust(#dbe1ff,
    $lightness: -20%, $space: hsl);
}`,
      base: 'b { display: inline-block; margin: 0 4px; padding: 6px 16px; border-radius: 8px; }', html: '<b class="bad">안 돼요</b><b class="good">돼요</b>',
      steps: [[4, '없어진 함수라서 글자 그대로 나와요.'], [7, 'color.adjust() 로 적으면 어두운 색이 나와요.']],
      now: 'color.adjust() 로 바꿔 적거나, CSS 의 color-mix() 를 써요.', to: 'fn-color-mix',
      also: { 8: [7] },
      kw: 'darken darken() lighten lighten() 다큰',
    },
    {
      id: 'err-mixin', ko: '믹스인을 못 찾아요', name: 'Undefined mixin', on: 5,
      line: '이름의 철자가 다르거나, 믹스인을 만들기 전에 불렀어요.',
      scss: `@mixin card {
  padding: 14px;
}

.trip { @include crad; }`,
      steps: [[1, '만든 이름은 card 예요.'], [5, 'crad 라고 잘못 적었어요.']],
      fix: `@mixin card {
  padding: 14px;
}

.trip { @include card; }`,
      now: '이름을 똑같이 적어요. 다른 파일의 믹스인이면 파일 이름도 앞에 붙여요.', to: 'idea-sass',
      kw: 'undefinedmixin undefinedmixin. sass오류 scss오류',
    },
    {
      id: 'err-args', ko: '값을 덜 넘겼어요', name: 'Missing argument', on: 5,
      line: '믹스인이나 함수가 받아야 할 값을 안 적었어요.',
      scss: `@mixin pill($bg) {
  background: $bg;
}

.sun { @include pill; }`,
      steps: [[1, '색을 하나 꼭 받아야 해요.'], [5, '아무것도 넘기지 않았어요.']],
      fix: `@mixin pill($bg) {
  background: $bg;
}

.sun { @include pill(#ffd65a); }`,
      now: '값을 넘기거나, $bg: #e7eaef 처럼 기본값을 적어 둬요.', to: 'idea-sass',
      kw: 'missingargument missingargument$bg. sass오류 scss오류',
    },
    {
      id: 'err-brace', ko: '중괄호를 안 닫았어요', name: 'expected end of rule', on: 5,
      line: '이 오류는 파일의 맨 끝을 가리켜요. 진짜 빠진 곳은 훨씬 위일 수 있어요.',
      scss: `.card {
  b { color: #3451c6;
}
.badge {
  color: #fff; }`,
      steps: [[2, '여기서 연 중괄호가 안 닫혔어요.'], [5, '끝까지 읽고 나서야 모자란 것을 알아요.']],
      fix: `.card {
  b { color: #3451c6; }
}
.badge {
  color: #fff; }`,
      now: '줄을 가지런히 맞춰 적으면 짝이 안 맞는 곳이 눈에 보여요.', to: 'why-brace-missing',
      kw: 'expectedendofrule expectedendofrule. expected"}" expected"}". sass오류 scss오류',
    },
    {
      id: 'err-file', ko: '파일을 못 찾아요', name: "Can't find stylesheet", on: 1,
      line: '파일 이름이나 폴더가 달라요. 지금 파일이 있는 곳에서부터 적어야 해요.',
      scss: `@use "color";

.card { background: color.$fog; }`,
      files: [['_colors.scss', '$fog: #dbe1ff;']],
      steps: [[1, '진짜 파일은 _colors.scss 인데 s 가 빠졌어요.'], [3, '못 불러왔으니 여기까지 오지 못해요.']],
      fix: `@use "colors";

.card { background: colors.$fog; }`,
      now: '이름을 똑같이 적어요. 다른 폴더에 있으면 "../base/colors" 처럼 길을 적어요.', to: 'idea-file-split',
      kw: "can'tfindstylesheettoimport can'tfindstylesheettoimport. can'tfindstylesheet sass오류 scss오류",
    },
    {
      id: 'err-order', ko: '@use 를 늦게 적었어요', name: '@use rules must be …', on: 2,
      line: '@use 는 파일의 맨 위에 적어요. 규칙을 하나라도 적은 뒤에는 쓸 수 없어요.',
      scss: `.card { padding: 14px; }
@use "colors";`,
      files: [['_colors.scss', '$fog: #dbe1ff;']],
      steps: [[1, '규칙을 먼저 적었어요.'], [2, '그 뒤에 온 @use 는 받아 주지 않아요.']],
      fix: `@use "colors";
.card { padding: 14px; }`,
      now: '@use 를 모두 맨 위로 옮겨요.', to: 'why-import-late',
      kw: '@userulesmustbewrittenbeforeanyotherrules @userulesmustbewrittenbeforeanyotherrules. sass오류 scss오류',
    },
    {
      id: 'err-extend', ko: '물려받을 것이 없어요', name: 'target selector …', on: 4,
      line: '@extend 에 적은 선택자가 어디에도 없어요.',
      scss: `.msg {
  padding: 8px 18px;
}
.rain { @extend .message; }`,
      steps: [[1, '있는 이름은 .msg 예요.'], [4, '.message 는 없어서 물려받지 못해요.']],
      fix: `.msg {
  padding: 8px 18px;
}
.rain { @extend .msg; }`,
      now: '이름을 똑같이 적어요. 다른 파일에 있으면 그 파일을 먼저 @use 로 불러와요.', to: 'idea-sass',
      kw: 'thetargetselectorwasnotfound thetargetselectorwasnotfound. targetselector sass오류 scss오류',
    },
    {
      id: 'err-calc', ko: '% 에서 px 을 못 빼요', name: '100% - 20px', on: 2,
      line: '부모의 너비를 모르니 Sass 는 미리 셈할 수 없어요.',
      scss: `.main {
  width: 100% - 20px;
}`,
      steps: [[2, '% 가 몇 px 인지는 브라우저가 화면을 그릴 때 알아요.']],
      fix: `.main {
  width: calc(100% - 20px);
}`,
      now: 'calc() 로 감싸면 브라우저가 셈해요. 안에 $변수도 바로 쓸 수 있어요.', to: 'fn-calc',
      kw: '100%-20px sasscalc sass오류 scss오류',
    },
    {
      id: 'warn-import', ko: '@import 를 쓰지 말래요', name: 'Deprecation Warning', on: 1,
      line: '옛날에 파일을 불러오던 방법이에요. 지금은 되지만 앞으로 없어져서 경고가 나와요.',
      scss: `@import "colors";

.card { background: $fog; }`,
      files: [['_colors.scss', '$fog: #dbe1ff;']],
      steps: [[1, '@import 로 불러오면 경고가 나와요.'], [3, '어느 파일에서 온 $fog 인지 알 수 없는 것이 문제였어요.']],
      fix: `@use "colors";

.card { background: colors.$fog; }`,
      now: '@use 로 바꾸고, 쓰는 곳마다 파일 이름을 앞에 붙여요.', to: 'at-import',
      kw: 'deprecationwarning sass@importrulesaredeprecated sass경고 sass@import',
    },
    {
      id: 'warn-global', ko: '옛 이름으로 불렀어요', name: 'map-get()', on: 4,
      line: 'map-get() 처럼 아무 데서나 부르던 함수는 앞으로 없어져요. 지금은 경고만 나와요.',
      scss: `$sky: (sun: #ffd65a, rain: #a9bdf5);

.today {
  background: map-get($sky, rain);
}`,
      steps: [[4, '붙임표로 이은 옛 이름이에요.']],
      fix: `@use "sass:map";
$sky: (sun: #ffd65a, rain: #a9bdf5);

.today {
  background: map.get($sky, rain);
}`,
      now: '맨 위에서 @use "sass:map" 을 부르고 점으로 이어 적어요.', to: 'idea-sass',
      kw: 'map-get() globalbuilt-infunctionsaredeprecated sass경고',
    },
    {
      id: 'raw-function', ko: '함수가 그대로 나와요', name: 'spce(3)', on: 6,
      line: '모르는 함수는 CSS 의 함수인 줄 알고 그대로 내보내요. 그래서 철자를 틀려도 오류가 없어요.',
      scss: `@function space($n) {
  @return $n * 4px;
}

.bad {
  padding: spce(6);
}
.good {
  padding: space(6);
}`,
      also: { 1: [9], 2: [9] },
      steps: [[1, '만든 이름은 space 예요.'], [6, 'spce 라고 적어서 글자 그대로 나와요.'], [9, '이름이 맞으면 24px 이 돼요.']],
      base: 'b { display: inline-block; margin: 0 4px; border-radius: 8px; background: #dbe1ff; }', html: '<b class="bad">안 돼요</b><b class="good">돼요</b>',
      now: '나온 CSS 를 열어 내가 만든 함수 이름이 그대로 남아 있는지 봐요. 다른 파일의 함수라면 파일 이름도 앞에 붙여요.', to: 'why-var-missing',
      kw: 'sass함수안됨 scss함수안됨',
    },
    {
      id: 'raw-parent', ko: '& 가 그대로 나와요', name: '&:hover', on: 5,
      line: '중괄호 밖에서는 & 가 가리킬 것이 없어요. 오류 없이 & 가 그대로 나와서 엉뚱한 데 걸려요.',
      scss: `.btn {
  background: #3451c6;
}

&:hover {
  background: #b3400a;
}`,
      steps: [[1, '.btn 은 여기서 끝났어요.'], [5, '밖에 적어서 & 가 그대로 나와요.']],
      base: '.btn { padding: 10px 22px; border: 0; border-radius: 10px; font: 600 15px system-ui; color: #fff; }', html: '<button class="btn">올려도 그대로예요</button>',
      now: '.btn 의 중괄호 안으로 옮겨요.', to: 'nesting',
      kw: 'sass&안됨',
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
  const hit = SASS_ALL.filter((x) => !top.includes(x) && [x.ko, x.name, x.kw].some((s) => flat(s).includes(w)))
  return said ? { top: [...top, ...hit], rest: [] } : { top, rest: hit.slice(0, 3) }
}

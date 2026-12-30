// @규칙 셋째 묶음: 조건을 더 자세히 묻는 법, 칸의 상태와 변수 값 묻기, 종이, 내 함수
import type { CssEntry } from '../../types'

export default [
  {
    id: 'mq-height', name: '@media (max-height: …)', ko: '화면 높이 조건', cat: 'at', lv: 3, kind: 'at',
    easy: '화면의 세로 길이로 조건을 걸어요. 눕힌 휴대폰처럼 키가 낮은 화면에서 큰 그림을 감추거나 머리글을 줄일 때 써요.',
    pro: 'height 는 기기의 높이가 아니라 뷰포트의 높이라서, PC 에서도 창을 낮게 줄이면 맞아요. 화면을 크게 확대해도 높이가 줄어요. 1280×1024 창을 400% 로 키우면 320×256 만큼만 남으니, 화면에 붙여 둔 머리글이 글을 거의 다 가려요. iframe 안에서는 그 iframe 의 높이로 셈해요.',
    tips: ['붙박이 머리글은 (min-height: 500px) 처럼 키가 넉넉할 때만 붙이면 눕힌 휴대폰과 확대한 화면에서도 글이 보여요.', '높이에 맞춰 크기를 바꾸기만 할 거면 조건보다 dvh 단위나 clamp( ) 가 간단해요.', '내용이 높이에 따라 잘리는지 보려면 개발자 도구에서 화면을 눕혀 봐요.'],
    code: `@media (max-height: 400px) {
  .photo, .tall { display: none; }
}

@media (height > 400px) {
  .short { display: none; }
}

p {
  padding: 8px 12px;
  background: #dbe1ff;
}`,
    html: `<img class="photo" src="mountain.svg" alt="산 위에 뜬 해">
<p class="tall">화면의 키가 넉넉해서 그림이 보여요.</p>
<p class="short">화면의 키가 낮아서 그림을 감췄어요.</p>
두 곳의 400px 을 100px 로 바꿔 보세요.`,
    see: ['mq-width', 'mq-orientation', 'unit-dvh', 'idea-sticky-header', 'mq-aspect-ratio', 'at-container'],
    kw: '세로 길이 화면 높이 min-height height 가로로 눕힌 휴대폰 노트북 낮은 화면 머리글 줄이기 키보드 확대',
    mdn: 'Web/CSS/@media/height',
  },
  {
    id: 'mq-logic', name: 'and · or · not', ko: '조건 여럿 엮기', cat: 'at', lv: 3, kind: 'at',
    easy: '화면 조건 여럿을 하나로 엮는 말이에요. and 는 모두 맞을 때, or 는 하나라도 맞을 때, not 은 맞지 않을 때예요.',
    pro: 'not 을 맨 앞에 적으면 바로 뒤의 낱말이 아니라 쉼표 앞까지의 조건 전체가 뒤집혀요. 그래서 not screen and (width < 600px) 는 ‘화면이 아닌 것’이 아니라 ‘600px 보다 좁은 화면이 아닌 것’이에요. 하나만 뒤집으려면 (not (hover)) 처럼 괄호로 감싸요. 브라우저가 모르는 조건은 참도 거짓도 아니어서, not 을 붙여도 맞지 않아요. or 는 2023년부터 주요 브라우저가 모두 알아요.',
    tips: ['and 와 or 를 한 줄에 섞으면 괄호로 묶어야 하고, 묶지 않으면 조건이 통째로 무시돼요.', '쉼표는 or 와 같지만, 한쪽이 잘못된 글이어도 나머지는 살아 있어요. 옛 브라우저까지 챙기면 쉼표로 적어요.', 'only screen 의 only 는 아주 옛 브라우저를 속이던 말이에요. 지금은 빼도 똑같아요.'],
    code: `@media (width > 300px) and (orientation: landscape) {
  .and { background: #ffd65a; }
}

@media (width > 3000px) or (hover: hover) {
  .or { background: #ffd65a; }
}

@media not print {
  .not { background: #ffd65a; }
}

p {
  padding: 8px 12px;
  border: 1px solid #c9d0e4;
}`,
    html: `<p class="and">and: 300px 보다 넓고, 가로로 긴 화면</p>
<p class="or">or: 아주 넓거나, 마우스가 있는 화면</p>
<p class="not">not: 종이가 아닌 화면</p>
지금 맞는 조건이 노랗게 칠해져요.`,
    since: 2023,
    see: ['mq-range', 'at-media', 'mq-width', 'mq-hover', 'mq-print', 'at-supports-not'],
    kw: '그리고 또는 아니면 미디어쿼리 여러 조건 동시에 쉼표 screen only screen and 조건 두 개 안먹힘',
    mdn: 'Web/CSS/Guides/Media_queries/Using',
  },
  {
    id: 'mq-breakpoints', name: '브레이크포인트', ko: '화면 폭 나누는 자리', cat: 'at', lv: 2, kind: 'idea',
    easy: '화면이 이 폭을 넘으면 배치를 바꾸자고 정해 둔 숫자예요. 기기 이름이 아니라, 내용이 답답하거나 휑해 보이기 시작하는 폭으로 골라요.',
    pro: '600px, 900px, 1200px 을 많이 써요. 세워 든 휴대폰은 대개 360에서 440px, 세워 든 태블릿은 744px 부터라서 그 사이의 빈 곳을 고른 숫자예요. 가장 좁은 화면을 바탕에 적고 폭이 넓어질 때마다 덧붙이면 규칙이 서로 덮어쓰는 일이 줄어요. 조건에 40em 처럼 em 을 쓰면 브라우저의 글자 크기를 키운 사람에게는 더 넓은 화면에서도 좁은 배치가 남아서 글이 덜 답답해요.',
    tips: ['조건 자리에는 var( ) 를 쓸 수 없어요. 정한 숫자를 CSS 맨 위에 주석으로 적어 두고 어디서나 같은 값을 써요.', '세 자리면 넉넉해요. 자리가 늘수록 확인할 화면도 그만큼 늘어요.', '카드 목록은 repeat(auto-fill, minmax(160px, 1fr)) 로 하면 나누는 자리가 없어도 칸 수가 저절로 바뀌어요.'],
    code: `/* 바탕: 가장 좁은 화면. 한 줄에 하나 */
.list {
  display: grid;
  gap: 8px;
}

/* 두 칸이 답답하지 않은 폭부터 */
@media (width >= 400px) {
  .list { grid-template-columns: 1fr 1fr; }
}

/* 네 칸이 답답하지 않은 폭부터 */
@media (width >= 700px) {
  .list { grid-template-columns: repeat(4, 1fr); }
}

.list div {
  padding: 16px;
  background: #dbe1ff;
}`,
    html: `<div class="list">
  <div>서울</div>
  <div>부산</div>
  <div>제주</div>
  <div>강릉</div>
</div>`,
    see: ['mq-width', 'mq-range', 'idea-responsive', 'grid-auto-fill', 'at-container', 'idea-fluid-type'],
    kw: 'breakpoint 분기점 반응형 기준 모바일 태블릿 데스크톱 몇 픽셀 화면 크기 나누기 768 1024 모바일퍼스트',
    mdn: 'Learn_web_development/Core/CSS_layout/Media_queries',
  },
  {
    id: 'mq-any-hover', name: '@media (any-hover: hover)', ko: '마우스가 있는지 묻기', cat: 'at', lv: 3, kind: 'at',
    easy: '기기에 붙은 장치 가운데 마우스처럼 올려 둘 수 있는 것이 하나라도 있는지 물어요. 터치 화면에 마우스를 꽂아 쓰는 사람까지 챙길 때 써요.',
    pro: 'hover 는 주로 쓰는 장치 하나만 보고, any-hover 는 붙어 있는 장치를 모두 봐요. 태블릿에 마우스를 꽂으면 (hover: none) 이면서 (any-hover: hover) 일 수 있어요. 짝인 any-pointer 는 장치가 얼마나 또렷이 가리키는지를 fine, coarse, none 으로 물어요. 마우스와 손가락을 함께 쓰는 기기에서는 fine 과 coarse 가 둘 다 맞아요.',
    tips: ['any-hover 가 맞아도 지금은 손가락으로 누르는 중일 수 있어요. 올려야만 보이는 단추는 만들지 않아요.', '누르는 자리를 키울 때는 (any-pointer: coarse) 로 물으면 터치가 되는 노트북도 챙겨요.'],
    code: `@media (any-hover: hover) {
  .any { background: #ffd65a; }
}

@media (hover: hover) {
  .main { background: #ffd65a; }
}

@media (any-pointer: coarse) {
  .touch { background: #ffd65a; }
}

p {
  padding: 8px 12px;
  border: 1px solid #c9d0e4;
}`,
    html: `<p class="any">any-hover: 마우스가 하나라도 있어요</p>
<p class="main">hover: 주로 마우스로 써요</p>
<p class="touch">any-pointer: 손가락으로도 눌러요</p>
지금 기기에 맞는 줄이 노랗게 칠해져요.`,
    see: ['mq-hover', 'hover', 'focus-visible', 'cursor', 'touch-action', 'js:match-media', 'mq-any-pointer'],
    kw: 'any-pointer 터치스크린 노트북 태블릿 마우스 연결 트랙패드 펜 여러 입력 장치 호버 감지 coarse fine',
    mdn: 'Web/CSS/@media/any-hover',
  },
  {
    id: 'mq-reduced-transparency', name: '@media (prefers-reduced-transparency: reduce)', ko: '비침 줄이기 설정', cat: 'at', lv: 3, kind: 'at',
    easy: '기기에서 비치는 효과를 줄여 달라고 해 둔 사람인지 알아내요. 그렇다면 흐린 유리 같은 바탕을 불투명한 색으로 바꿔 줘요.',
    pro: '값은 no-preference 와 reduce 예요. 지금은 크롬과 엣지(118부터)만 알아요. 사파리와 파이어폭스에서는 reduce 도 no-preference 도 맞지 않아요. 그러니 비치는 꾸밈을 바탕에 두고 reduce 일 때만 불투명하게 덮어써요. 윈도우의 투명 효과, 맥의 투명도 줄이기 설정을 따라요.',
    tips: ['비치는 바탕 위의 글은 뒤에 무엇이 오느냐에 따라 안 읽힐 수 있어요. 설정이 없는 사람에게도 글과 바탕의 대비는 넉넉히 둬요.', '크롬의 개발자 도구에서 ‘렌더링’ 칸을 열면 이 설정을 켠 것처럼 볼 수 있어요.'],
    code: `.photo {
  width: 260px;
  padding: 40px 20px 20px;
  background: url("mountain.svg") center / cover;
}

.glass {
  padding: 12px;
  border-radius: 8px;
  background: rgb(255 255 255 / 0.5);
  backdrop-filter: blur(4px);
}

@media (prefers-reduced-transparency: reduce) {
  .glass {
    background: #fff;
    backdrop-filter: none;
  }
}`,
    html: `<div class="photo">
  <div class="glass">
    <b>제주</b>
    <br>맑음, 18도
  </div>
</div>`,
    see: ['backdrop-filter', 'opacity', 'mq-prefers-contrast', 'mq-prefers-reduced-motion', 'mq-inverted-colors', 'at-media'],
    kw: '투명도 줄이기 반투명 유리 효과 끄기 글래스모피즘 블러 접근성 저시력 불투명하게',
    mdn: 'Web/CSS/@media/prefers-reduced-transparency',
  },
  {
    id: 'mq-inverted-colors', name: '@media (inverted-colors: inverted)', ko: '색 뒤집기 설정', cat: 'at', lv: 3, kind: 'at',
    easy: '기기에서 화면의 색을 모두 뒤집어 쓰는 사람인지 알아내요. 글은 뒤집힌 채로 두고, 사진만 한 번 더 뒤집어 제 색으로 돌려놓아요.',
    pro: '값은 none 과 inverted 예요. 지금은 사파리만 알고, 크롬과 파이어폭스에서는 이 조건이 늘 맞지 않아요. 눈이 부셔서 밝은 바탕을 어둡게 뒤집어 쓰는 사람이 많은데, 이때 사진은 필름의 음화처럼 보여요. filter: invert(1) 로 다시 뒤집으면 두 번 뒤집혀 원래 색이 돼요. 사파리는 img, picture, video 를 스스로 다시 뒤집어 줘요. 여기에 picture 안의 img 까지 고르면 색이 또 뒤집히니 예시처럼 빼요. 배경 그림은 저절로 안 되니 따로 챙겨요.',
    tips: ['어두운 화면을 따로 만들어 두면(prefers-color-scheme: dark) 색을 뒤집지 않아도 되는 사람이 늘어요.', '그림자도 뒤집혀 하얗게 빛나 보여요. 이 조건 안에서는 box-shadow 도 빼요.'],
    code: `.card {
  width: 180px;
  padding: 10px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgb(0 0 0 / 0.25);
}

@media (inverted-colors: inverted) {
  img:not(picture > img), picture, video {
    filter: invert(1);
  }
  .card { box-shadow: none; }
}`,
    html: `<div class="card">
  <img src="mountain.svg" alt="산 위에 뜬 해">
  <div>기기의 색을 뒤집어도 사진은 제 색이에요.</div>
</div>`,
    see: ['fn-invert', 'filter', 'mq-prefers-color-scheme', 'mq-forced-colors', 'mq-reduced-transparency', 'at-media'],
    kw: '색상 반전 컬러 반전 음화 네거티브 사진 원래 색 접근성 저시력 아이폰 맥 손쉬운 사용 invert',
    mdn: 'Web/CSS/@media/inverted-colors',
  },
  {
    id: 'at-supports-selector', name: '@supports selector(…)', ko: '선택자를 아는지 묻기', cat: 'at', lv: 3, kind: 'at',
    easy: '브라우저가 그 선택자를 알아듣는지 물어보고, 알 때만 안의 CSS 를 써요. 새 선택자로 만든 꾸밈과 대신할 꾸밈을 나눌 때 써요.',
    pro: '쉼표로 묶은 선택자 가운데 하나라도 모르는 것이 있으면 규칙 전체가 버려져요. 그래서 새 선택자는 따로 적거나 먼저 물어봐요. 괄호 안에는 선택자를 하나만 적고, a, b 처럼 쉼표로 묶으면 늘 거짓이에요. :is( ) 안의 모르는 선택자는 보통 조용히 넘어가지만, 여기서 물을 때는 거짓이 돼요.',
    tips: ['크롬과 사파리는 ::-webkit-scrollbar-thumb 을 알고 파이어폭스는 몰라요. 스크롤바를 꾸미는 법을 이것으로 나눠요.', "JS 에서는 CSS.supports('selector(:has(img))') 로 물어요.", '문법을 아는지만 봐요. 알아들어도 제대로 그리는지는 직접 확인해요.'],
    code: `@supports selector(:has(img)) {
  .has { background: #ffd65a; }
}

@supports selector(::-webkit-scrollbar-thumb) {
  .bar { background: #ffd65a; }
}

@supports selector(:sunny) {
  .sunny { background: #ffd65a; }
}

p {
  padding: 8px 12px;
  border: 1px solid #c9d0e4;
}`,
    html: `<p class="has">:has(img)</p>
<p class="bar">::-webkit-scrollbar-thumb</p>
<p class="sunny">:sunny (없는 선택자)</p>
이 브라우저가 아는 선택자가 노랗게 칠해져요.`,
    since: 2021,
    see: ['at-supports', 'at-supports-not', 'has', 'is', 'scrollbar-color', 'js:css-supports'],
    kw: '선택자 지원 확인 기능 감지 has 지원 여부 폴백 브라우저 호환 피처쿼리 feature query',
    mdn: 'Web/CSS/@supports',
  },
  {
    id: 'at-supports-not', name: '@supports not (…)', ko: '모르는 브라우저에만', cat: 'at', lv: 3, kind: 'at',
    easy: '새 기능을 모르는 브라우저에서만 쓸 CSS 를 적어요. 새 기능이 없으면 어색해지는 곳을 옛 방법으로 메울 때 써요.',
    pro: 'not 뒤에는 조건 하나가 괄호로 감싸여 와요. 둘을 함께 뒤집으려면 not ((A: a) and (B: b)) 처럼 한 겹 더 감싸요. 모르는 값은 그 선언만 버려지니, 선언 하나로 끝나는 일은 옛 값을 바로 위에 적어 두는 것으로 충분해요. 옆의 다른 속성까지 같이 바꿔야 할 때 이 규칙이 필요해요.',
    tips: ['예시의 corner-shape 는 크롬 139부터, 사파리는 27.3(2026년 12월)부터 돼요. 모르는 브라우저에서 모서리를 50% 로 두면 동그라미가 돼요.', '아는 쪽과 모르는 쪽을 둘 다 적기보다, 모두에게 통하는 꾸밈을 바탕에 두고 한쪽만 덧붙이는 것이 고치기 쉬워요.'],
    code: `.card {
  width: 120px;
  padding: 36px 0;
  border-radius: 50%;
  corner-shape: squircle;
  background: #ffd65a;
  text-align: center;
}

@supports not (corner-shape: squircle) {
  .card { border-radius: 36px; }
  .know { display: none; }
}

@supports (corner-shape: squircle) {
  .unknown { display: none; }
}`,
    html: `<div class="card">제주</div>
<p class="know">corner-shape 를 아는 브라우저예요.</p>
<p class="unknown">모르는 브라우저라서 모서리를 36px 로 줄였어요.</p>`,
    see: ['at-supports', 'at-supports-selector', 'corner-shape', 'fn-var-fallback', 'idea-vendor-prefix', 'mq-logic'],
    kw: '지원 안 하는 브라우저 폴백 fallback 대체 옛 브라우저 대신할 꾸밈 호환성 기능 감지 unsupported',
    mdn: 'Web/CSS/@supports',
  },
  {
    id: 'at-container-named', name: '@container 이름 (…)', ko: '이름으로 고른 칸 기준', cat: 'at', lv: 3, kind: 'at',
    easy: '칸에 이름을 붙여 두고, 여러 겹 가운데 어느 칸의 너비를 볼지 골라요. 이름을 적지 않으면 늘 가장 가까운 칸을 봐요.',
    pro: '이름은 container-name 이나 container: page / inline-size 로 붙여요. 이름을 적으면 그 이름을 가진 가장 가까운 조상까지 올라가서 조건을 물어요. 그런 조상이 없으면 조건은 맞지 않아요. 이름 하나를 여러 칸에 붙여도 되고, 한 칸에 이름 둘을 붙여도 돼요. 2026년부터는 @container page { … } 처럼 조건 없이 이름만 적어서 그 칸 안에 있는지를 물을 수도 있어요.',
    tips: ['이름은 따옴표 없이 적고, 큰 글자와 작은 글자를 가려요.', '본문과 곁 칸에 다른 이름을 붙이면 같은 부품을 자리마다 다르게 꾸밀 수 있어요.'],
    code: `.page {
  container: page / inline-size;
  padding: 10px;
  background: #eef0ff;
}
.slot {
  container: slot / inline-size;
  width: 200px;
  padding: 1px 10px;
  background: #fff;
}
p {
  padding: 8px;
  border: 1px solid #c9d0e4;
}

@container page (width > 240px) {
  .far { background: #ffd65a; }
}

@container (width > 240px) {
  .near { background: #ffd65a; }
}`,
    html: `<div class="page">
  <div class="slot">
    <p class="far">page 칸을 봐요</p>
    <p class="near">가까운 slot 칸을 봐요</p>
  </div>
</div>
두 조건이 같아도 보는 칸이 달라요.`,
    since: 2023,
    see: ['at-container', 'container-name', 'container', 'idea-container-query', 'at-container-style', 'unit-cq'],
    kw: 'container-name 컨테이너 이름 여러 겹 바깥 칸 조상 고르기 컨테이너쿼리 중첩 부모의 부모 너비',
    mdn: 'Web/CSS/@container',
  },
  {
    id: 'at-container-style', name: '@container style(…)', ko: '변수 값에 따라 꾸미기', cat: 'at', lv: 3, kind: 'at',
    easy: '부모에 담아 둔 변수의 값을 물어서, 그 값일 때만 안의 것을 꾸며요. 변수 하나로 카드의 색과 글, 그림을 한꺼번에 바꿀 수 있어요.',
    pro: '너비를 묻는 것과 달리 container-type 이 없어도 돼요. 모든 요소가 변수를 묻는 칸이 될 수 있어서예요. 조건은 그 요소가 아니라 부모 쪽의 값을 봐요. 지금은 --weather 같은 변수만 물을 수 있고 display: grid 같은 보통 속성은 못 물어요. 값 없이 style(--weather) 라고 적으면 그 변수가 정해져 있는지를 물어요.',
    tips: ['변수를 적은 그 요소는 바뀌지 않아요. 그 요소까지 꾸미려면 바깥에 한 겹을 더 두거나 if( ) 함수를 써요.', '변수는 자손에게 물려지니, 안쪽 카드에서 값을 다시 정하면 거기서부터 달라져요.'],
    code: `.card {
  display: grid;
  gap: 4px;
  margin-bottom: 8px;
  padding: 12px;
  background: #ffd65a;
}

.rain { --weather: rain; }

@container style(--weather: rain) {
  .card {
    background: #3451c6;
    color: #fff;
  }
  .card::after { content: "우산을 챙겨요"; }
}`,
    html: `<div class="rain">
  <div class="card">부산, 비</div>
</div>
<div>
  <div class="card">제주, 맑음</div>
</div>`,
    since: 2026,
    see: ['at-container', 'idea-custom-property', 'fn-if', 'at-container-named', 'fn-var', 'at-container-scroll-state'],
    kw: '스타일 쿼리 style query 변수로 테마 바꾸기 부모 변수 조건 상태에 따라 꾸미기 커스텀 프로퍼티 조건문',
    mdn: 'Web/CSS/@container',
  },
  {
    id: 'at-container-scroll-state', name: '@container scroll-state(…)', ko: '굴린 상태에 따라', cat: 'at', lv: 3, kind: 'at',
    easy: '화면에 달라붙었는지, 아래에 더 볼 것이 남았는지 같은 굴림의 상태를 물어요. 붙은 머리글에만 그림자를 주는 일이 JS 없이 돼요.',
    pro: '물어볼 요소에 container-type: scroll-state 를 줘요. stuck 은 sticky 요소가 붙었는지, snapped 는 스크롤 스냅으로 멈춘 자리인지, scrollable 은 그쪽으로 더 굴릴 것이 있는지예요(모두 크롬 133부터). scrolled 는 마지막으로 어느 쪽으로 굴렸는지예요(크롬 144부터). 사파리와 파이어폭스는 아직 몰라요. 조건으로 꾸미는 것은 그 요소의 자손이에요.',
    tips: ['붙은 요소 자신은 못 꾸며요. 머리글 안에 한 겹을 더 두고 그것을 꾸며요.', '모르는 브라우저에서는 그림자가 없을 뿐 나머지는 그대로 되게, 없어도 되는 꾸밈에만 써요.'],
    code: `.list {
  height: 150px;
  overflow: auto;
  border: 1px solid #c9d0e4;
}
.list p { padding: 0 12px; }

.top {
  container-type: scroll-state;
  position: sticky;
  top: 0;
}
.bar {
  padding: 8px 12px;
  background: #dbe1ff;
}

@container scroll-state(stuck: top) {
  .bar {
    background: #3451c6;
    color: #fff;
  }
}`,
    html: `<div class="list">
  <p>목록을 아래로 굴려 보세요.</p>
  <div class="top">
    <div class="bar">제주의 날씨</div>
  </div>
  <p>월요일, 맑음</p>
  <p>화요일, 비</p>
  <p>수요일, 흐림</p>
  <p>목요일, 맑음</p>
  <p>금요일, 눈</p>
</div>
크롬과 엣지에서는 머리글이 위에 붙으면 파랗게 바뀌어요.`,
    see: ['position-sticky', 'idea-sticky-header', 'at-container', 'scroll-snap-type', 'container-type', 'js:intersection-observer'],
    kw: 'stuck 붙었을 때 그림자 sticky 감지 스크롤 상태 snapped scrollable 더 볼 것 남음 머리글 고정 되면',
    mdn: 'Web/CSS/@container',
  },
  {
    id: 'at-page-size', name: '@page { size: … }', ko: '종이 크기와 쪽 번호', cat: 'at', lv: 3, kind: 'at',
    easy: '인쇄할 종이의 크기를 정해요. A4 같은 이름뿐 아니라 길이 둘로 이름표나 표 같은 작은 종이도 만들고, 가장자리에 쪽 번호를 넣을 수 있어요.',
    pro: 'size 에 A5, B5, letter 같은 이름이나 100mm 150mm 처럼 가로와 세로를 적어요. 이름 뒤에 landscape 를 붙이면 눕힌 종이예요. 사파리는 크기는 알지만(18.2부터) landscape 는 몰라서, 눕히려면 길이를 바꿔 적어요. 쪽 번호는 @bottom-center 같은 가장자리 칸의 content 에 counter(page) 로 넣고, 지금은 크롬과 엣지(131부터)에서만 나와요.',
    tips: ['인쇄 창에서 사용자가 고른 종이보다 size 가 먼저예요. 꼭 그 크기여야 하는 표나 이름표에만 적어요.', '가장자리 칸은 margin 자리에 들어가요. margin 이 0 이면 쪽 번호가 놓일 곳이 없어요.', '길이는 px 보다 mm 나 cm 로 적어야 종이에서 잰 크기와 맞아요.'],
    code: `@page {
  size: 100mm 150mm;
  margin: 12mm;

  @bottom-center {
    content: counter(page) " / " counter(pages);
  }
}

.ticket {
  break-after: page;
  margin-bottom: 8px;
  padding: 12px;
  border: 2px dashed #3451c6;
}

@media print {
  button { display: none; }
}`,
    html: `<div class="ticket">서울에서 부산까지, 3호차 12번</div>
<div class="ticket">부산에서 서울까지, 5호차 2번</div>
<button onclick="print()">인쇄 미리보기</button>`,
    since: 2024,
    see: ['at-page', 'mq-print', 'break-before', 'fn-counter', 'js:window-print', 'html:make-print-ticket', 'at-page-orientation'],
    kw: '용지 크기 A5 B5 라벨 이름표 영수증 프린터 쪽번호 페이지 번호 인쇄 가로 방향 landscape 사용자 정의 용지',
    mdn: 'Web/CSS/@page/size',
  },
  {
    id: 'at-function', name: '@function', ko: '내 함수 만들기', cat: 'at', lv: 3, kind: 'at',
    easy: '자주 쓰는 계산에 이름을 붙여 내 함수로 만들어요. --tint(#3451c6, 20%) 처럼 값을 넣으면 정해 둔 식으로 셈한 값이 나와요.',
    pro: '이름은 -- 로 시작하고, 괄호에 받을 값과 안 넣었을 때 쓸 값을 적어요. 돌려줄 값은 result: 에 적어요. --size <length> 처럼 이름 뒤에 형을 적어 두면, 다른 값이 들어왔을 때는 안 넣은 것으로 쳐요. 그때 쓸 값이 없으면 함수가 값을 내지 못해요. 안에서 @media 로 화면에 따라 다른 값을 낼 수도 있어요. 크롬 139부터 되고, 사파리는 27.3(2026년 12월)부터 돼요. 파이어폭스는 아직 몰라요.',
    tips: ['모르는 브라우저는 그 선언을 버려요. 바로 위에 보통 값을 한 줄 적어 두면 그 값이 남아요.', '값 하나를 되풀이해 쓰는 것이면 함수보다 변수가 간단해요. 넣는 값마다 결과가 다를 때 함수로 만들어요.'],
    code: `@function --tint(--color, --amount: 20%) {
  result: color-mix(in oklab, var(--color) var(--amount), white);
}

.a, .b, .c {
  background: #eef0ff;
  padding: 12px;
}

.a { background: --tint(#3451c6); }
.b { background: --tint(#3451c6, 50%); }
.c { background: --tint(#b3400a, 50%); }`,
    html: `<div class="a">--tint(#3451c6)</div>
<div class="b">--tint(#3451c6, 50%)</div>
<div class="c">--tint(#b3400a, 50%)</div>
<p>세 칸의 색이 같으면 아직 @function 을 모르는 브라우저예요.</p>`,
    see: ['fn-var', 'fn-color-mix', 'fn-if', 'idea-custom-property', 'at-property', 'at-supports-not'],
    kw: '커스텀 함수 사용자 정의 함수 css function 만들기 재사용 sass 함수 매개변수 result 이름 붙인 계산',
    mdn: 'Web/CSS/@function',
  },
] satisfies CssEntry[]

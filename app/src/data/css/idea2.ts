// 개념 둘째 묶음: ‘어떻게 해요?’ 에 바로 답하는 방법들 (가운데 놓기 · 숨기기 · 말줄임 · 카드 격자 …)
import type { CssEntry } from '../../types'

export default [
  {
    id: 'idea-center', name: '가운데 정렬', ko: '가로 세로 가운데 맞추기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '무엇을 가운데에 둘지에 따라 방법이 달라요. 글자는 text-align: center, 너비가 있는 상자는 margin-inline: auto, 가로와 세로를 한꺼번에 맞출 때는 부모에 display: grid 와 place-items: center 를 줘요.',
    pro: '글자와 인라인 요소의 가로 자리는 부모의 text-align 이 정해요. 블록 요소는 너비가 부모보다 좁을 때 margin-inline: auto 가 남는 공간을 양쪽에 똑같이 나눠요. 세로 가운데는 플렉스나 그리드에서 align-items 로 맞추고, 2024년부터는 보통 블록에서도 align-content: center 가 먹어요. 겹쳐 띄우는 상자는 position: absolute 에 inset: 0 과 margin: auto 를 주는데, 이때 상자의 너비와 높이가 정해져 있어야 해요.',
    tips: ['보통 흐름에서는 위아래 margin 의 auto 가 0 이 되어서, margin: auto 만으로는 세로 가운데가 되지 않아요.', 'line-height 를 상자 높이와 같게 주는 방법은 글이 한 줄일 때만 맞아요. 두 줄이 되면 상자를 넘쳐요.', 'top: 50% 와 left: 50% 만 주면 상자의 왼쪽 위 모서리가 가운데에 와요. translate: -50% -50% 를 더해 되돌려요.'],
    code: `.title {
  text-align: center;
}

.ticket {
  width: 220px;
  margin-inline: auto;
  padding: 8px;
  background: #ffd65a;
}

.sky {
  display: grid;
  place-items: center;
  height: 110px;
  margin-top: 10px;
  background: #dbe1ff;
}`,
    html: `<p class="title">글자는 text-align 으로 가운데</p>
<div class="ticket">탑승권 · margin-inline: auto</div>
<div class="sky">
  <p>제주 맑음, 18도</p>
</div>
<p>.sky 의 place-items 를 start 나 end 로 바꿔 보세요.</p>`,
    see: ['text-align', 'margin-inline', 'place-items', 'align-items', 'justify-content', 'inset'],
    kw: '가운데정렬 센터 수직정렬 세로가운데정렬 중앙 정렬 가운데 정렬 center 수직 가운데 세로 가운데 수평 가운데 정중앙 div 가운데로 위아래가운데 이미지가운데정렬 사진을가운데로',
    mdn: 'Web/CSS/Layout_cookbook/Center_an_element',
  },
  {
    id: 'idea-hide', name: '숨기기', ko: '요소를 숨기는 여러 방법', cat: 'idea', lv: 2, kind: 'idea',
    easy: '감추는 방법마다 남는 것이 달라요. display: none 은 자리까지 없애고, visibility: hidden 은 자리를 남기고, opacity: 0 은 투명하게만 해요. 눈에는 안 보이고 화면 낭독기만 읽게 하려면 sr-only 꼴을 써요.',
    pro: 'display: none 과 hidden 속성은 상자를 만들지 않아서 자리도 없고, 초점도 가지 않고, 화면 낭독기도 읽지 않아요. visibility: hidden 은 자리만 남기고 나머지는 같으며, 자식에 visibility: visible 을 주면 그 자식은 보여요. opacity: 0 은 눈에만 안 보일 뿐 눌리고 읽혀요. sr-only 는 1px 상자에서 넘친 부분을 잘라 눈에서만 감추고, aria-hidden="true" 는 거꾸로 화면 낭독기에서만 감춰요.',
    tips: ['opacity: 0 으로 감춘 단추는 보이지 않아도 눌리고 Tab 으로 초점도 가요.', '꾸민 체크 상자를 만들 때 진짜 input 을 display: none 으로 숨기면 키보드로 고를 수 없어요. sr-only 로 숨겨요.', 'hidden 속성을 단 요소도 CSS 에서 display: flex 를 받으면 다시 보여요. [hidden]:not([hidden="until-found"]) { display: none !important; } 로 막아 둬요.'],
    code: `.row {
  display: flex;
  gap: 6px;
}

.row span {
  padding: 6px;
  background: #dbe1ff;
}

.ghost { visibility: hidden; }
.clear { opacity: 0; }
.gone { display: none; }

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}`,
    html: `<div class="row">
  <span>서울</span>
  <span class="ghost">부산</span>
  <span class="clear">대구</span>
  <span class="gone">광주</span>
  <span>제주</span>
</div>
<p>부산 · 대구는 자리가 남고, 광주는 자리까지 사라져요.</p>
<button>
  <span aria-hidden="true">☂</span>
  <span class="sr-only">비 소식 알림 켜기</span>
</button>
<p>단추에는 그림만 보이지만 화면 낭독기는 숨긴 글을 읽어요.</p>`,
    see: ['display', 'visibility', 'opacity', 'content-visibility', 'html:attr-hidden', 'html:attr-aria'],
    kw: '숨김 감추기 안 보이게 투명 화면 읽기 스크린 리더 sr-only visually-hidden 접근성 aria-hidden 자리 남기기',
  },
  {
    id: 'idea-truncate', name: '말줄임', ko: '넘치는 글을 … 로 줄이기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '글이 칸보다 길 때 끝을 … 로 줄여 보여 줘요. 한 줄은 white-space: nowrap, overflow: hidden, text-overflow: ellipsis 셋을 함께 주고, 여러 줄은 -webkit-line-clamp 로 줄 수를 정해요.',
    pro: 'text-overflow 는 넘친 글을 어떻게 보일지만 정해요. 글이 줄바꿈 없이 상자보다 길고(nowrap), 넘친 부분이 잘려야(overflow: hidden) … 가 나와요. 여러 줄은 display: -webkit-box, -webkit-box-orient: vertical, -webkit-line-clamp 를 함께 쓰는 꼴이 모든 주요 브라우저에서 돼요. 잘린 것은 보이는 모습뿐이라 화면 낭독기와 복사에는 글 전체가 들어가요.',
    tips: ['여러 줄 말줄임 상자에 아래쪽 padding 을 주면 다음 줄 윗부분이 비쳐 보여요. 여백은 바깥 상자에 줘요.', '표 칸에서 말줄임이 안 되면 표에 table-layout: fixed 와 너비를 줘요. 칸이 글 길이만큼 늘어나지 않아요.', 'JS 로 글자 수를 세어 자르면 글꼴과 화면 너비에 따라 어긋나요. 자르는 일은 CSS 에 맡겨요.'],
    code: `.one {
  width: 200px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  background: #dbe1ff;
}

.two {
  width: 200px;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  background: #ffd65a;
}`,
    html: `<p class="one" title="제주 남쪽 바다는 오후부터 비가 오고 바람이 세요">
  제주 남쪽 바다는 오후부터 비가 오고 바람이 세요
</p>
<p class="two">
  강릉은 아침에 안개가 짙고 낮에는 맑아요.
  저녁부터 바닷바람이 세지니 겉옷을 챙겨요.
  밤에는 별이 잘 보여요.
</p>
<p>.two 의 2 를 3 으로 바꿔 보세요.</p>`,
    see: ['text-overflow', 'line-clamp', 'white-space', 'overflow', 'min-width', 'table-layout'],
    kw: '말줄임표 ellipsis 점점점 생략 글자 자르기 한 줄 말줄임 두 줄 말줄임 여러 줄 말줄임 텍스트 자르기 truncate 넘침',
  },
  {
    id: 'idea-card-grid', name: '카드 격자', ko: '칸 수가 저절로 바뀌는 카드', cat: 'idea', lv: 2, kind: 'idea',
    easy: '여행지 카드처럼 같은 꼴의 상자를 늘어놓을 때, 화면이 넓으면 한 줄의 칸이 늘고 좁으면 줄게 만드는 방법이에요. 미디어 쿼리 없이 그리드 한 줄로 돼요.',
    pro: 'grid-template-columns: repeat(auto-fill, minmax(min(160px, 100%), 1fr)) 꼴을 많이 써요. 칸마다 160px 이상 줄 수 있는 만큼 칸을 만들고, 남는 너비는 1fr 로 고르게 나눠요. min( ) 은 화면이 160px 보다 좁을 때 카드가 넘치지 않게 해요. 그리드 아이템은 줄 높이만큼 늘어나서 같은 줄의 카드 높이가 저절로 같아져요. 카드 안을 세로 플렉스로 만들고 단추에 margin-top: auto 를 주면 단추가 늘 바닥에 붙어요. 제목과 본문 줄까지 맞추려면 subgrid 를 써요.',
    tips: ['minmax 의 최솟값에 min(…, 100%) 를 넣지 않으면, 최솟값보다 좁은 화면에서 카드가 가로로 넘쳐요.', '카드 그림에 aspect-ratio 와 object-fit: cover 를 주면 그림 크기가 달라도 카드 높이가 고르게 돼요.', 'grid-auto-flow: dense 로 빈칸을 메우면 보이는 차례와 Tab 으로 옮겨 가는 차례가 어긋나요.'],
    code: `.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(130px, 100%), 1fr));
  gap: 10px;
}

.card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px;
  background: #dbe1ff;
}

.card h3,
.card p {
  margin: 0;
}

.card button {
  margin-top: auto;
}`,
    html: `<div class="cards">
  <article class="card">
    <h3>제주</h3>
    <p>맑음, 바람 조금</p>
    <button>일정 보기</button>
  </article>
  <article class="card">
    <h3>강릉</h3>
    <p>아침에 안개, 낮에는 맑고 저녁부터 바람이 세요</p>
    <button>일정 보기</button>
  </article>
  <article class="card">
    <h3>전주</h3>
    <p>흐림</p>
    <button>일정 보기</button>
  </article>
</div>
<p>글 길이가 달라도 단추는 모두 카드 바닥에 붙어요.</p>`,
    see: ['fn-repeat', 'fn-minmax', 'grid-template-columns', 'subgrid', 'aspect-ratio', 'idea-responsive', 'idea-equal-height'],
    kw: '카드 레이아웃 카드 목록 반응형 그리드 갤러리 썸네일 목록 auto-fill auto-fit 카드 높이 맞추기 같은 높이 단추 바닥',
    mdn: 'Web/CSS/Layout_cookbook/Card',
  },
  {
    id: 'idea-fluid-type', name: '유동 글자 크기', ko: '화면 따라 크는 글자', cat: 'idea', lv: 3, kind: 'idea',
    easy: '화면이 넓으면 글자를 키우고 좁으면 줄이되, 너무 크거나 작아지지 않게 끝을 정하는 방법이에요. font-size 에 clamp(가장 작게, 늘어나는 값, 가장 크게) 를 줘요.',
    pro: '가운데 값은 rem 과 vw 를 더해 적어야 확대와 기본 글자 크기 설정에도 답해요. 값은 두 화면 너비에서 바라는 크기로 구해요. 360px 에서 20px, 1200px 에서 36px 이면 기울기는 16 ÷ 840 ≈ 1.9vw 예요. 360px 에서 1.9vw 는 6.8px 쯤이니 남은 13.2px(0.82rem)을 더해 0.82rem + 1.9vw 로 적어요. 카드처럼 칸 너비를 따라야 하면 vw 대신 컨테이너 단위 cqi 를 써요.',
    tips: ['최솟값과 최댓값도 rem 으로 적어요. px 로 적으면 브라우저 설정에서 기본 글자 크기를 키워도 그 끝은 그대로예요.', '최댓값을 최솟값의 2.5배보다 크게 잡으면, 확대해도 글자가 두 배까지 커지지 못할 수 있어요.', '단계마다 clamp 를 --step-1, --step-2 같은 변수에 담아 두면 제목 크기를 한 곳에서 고쳐요.'],
    code: `h1 {
  font-size: clamp(1.25rem, 0.82rem + 1.9vw, 2.25rem);
}

.card {
  container-type: inline-size;
  margin-bottom: 8px;
  padding: 8px;
  background: #dbe1ff;
}

.card h2 {
  margin: 0;
  font-size: clamp(1rem, 0.6rem + 6cqi, 1.75rem);
}

.half {
  width: 50%;
}`,
    html: `<h1>이번 주 여행 날씨</h1>
<div class="card">
  <h2>제주 맑음</h2>
</div>
<div class="card half">
  <h2>강릉 흐림</h2>
</div>
<p>h1 은 창 너비를, 카드 제목은 카드 너비를 따라 커져요.</p>`,
    see: ['fn-clamp', 'font-size', 'unit-rem', 'unit-vw', 'unit-cq', 'idea-responsive'],
    kw: '유동 타이포그래피 fluid typography 반응형 글자 크기 글씨 크기 자동 조절 화면 비례 글자 vw 글자 크기 계산',
  },
  {
    id: 'idea-dark-mode', name: '어두운 모드', ko: '다크 모드 만들기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '기기가 어두운 화면을 쓰면 사이트도 어둡게 바꾸는 방법이에요. :root 에 color-scheme: light dark 를 적고, 색은 밝을 때와 어두울 때 두 벌을 준비해요.',
    pro: ':root 에 color-scheme: light dark 를 적으면 기기 설정을 따르고, 스크롤바와 입력 칸 같은 기본 부품도 함께 바뀌어요. 색은 light-dark(밝을 때, 어두울 때) 로 적거나, 색 변수를 @media (prefers-color-scheme: dark) 안에서 바꿔요. light-dark( ) 로 적었다면 사용자가 고르게 할 때 color-scheme 만 light 나 dark 로 덮어쓰면 돼요. 고른 값은 localStorage 에 담아 다음에도 쓰게 해요. light-dark( ) 는 2024년부터 모든 주요 브라우저가 알아들어요.',
    tips: ['고른 모드를 페이지가 다 뜬 뒤에 JS 로 입히면 처음에 밝은 화면이 번쩍여요. head 안의 짧은 스크립트에서 먼저 입혀요.', '어두운 바탕에서도 글자와 바탕의 명암 대비를 4.5 대 1 이상으로 지켜요.', 'picture 의 source 에 media="(prefers-color-scheme: dark)" 를 적으면 어두운 모드용 그림을 따로 줄 수 있어요.'],
    code: `:root {
  color-scheme: light dark;
}

:root:has(#light:checked) {
  color-scheme: light;
}

:root:has(#dark:checked) {
  color-scheme: dark;
}

body {
  background: light-dark(#f4f5ff, #16205e);
  color: light-dark(#16205e, #f4f5ff);
}

.card {
  padding: 10px;
  background: light-dark(#dbe1ff, #3451c6);
}`,
    html: `<fieldset>
  <legend>화면 모드</legend>
  <label>
    <input type="radio" name="mode" checked>
    기기 따라
  </label>
  <label>
    <input type="radio" name="mode" id="light">
    밝게
  </label>
  <label>
    <input type="radio" name="mode" id="dark">
    어둡게
  </label>
</fieldset>
<div class="card">제주 맑음, 낮 최고 18도</div>`,
    see: ['color-scheme', 'fn-light-dark', 'mq-prefers-color-scheme', 'idea-custom-property', 'has', 'js:local-storage', 'idea-color-tokens', 'js:make-theme-toggle'],
    kw: '다크모드 다크 테마 어두운 테마 야간 모드 밤 모드 dark mode 라이트 모드 테마 전환 테마 바꾸기 prefers-color-scheme 어둡게',
  },
  {
    id: 'idea-color-space', name: '색 공간', ko: '색을 재는 기준과 범위', cat: 'idea', lv: 3, kind: 'idea',
    easy: '색을 숫자로 적을 때 쓰는 기준이에요. #3451c6 같은 16진수와 rgb( ) 는 sRGB 라는 좁은 공간을 쓰고, oklch( ) 나 color(display-p3 …) 로는 요즘 화면이 그리는 더 넓은 색을 적을 수 있어요.',
    pro: '색 공간은 담을 수 있는 색의 범위(색역)와 숫자를 읽는 규칙을 함께 정해요. 16진수, rgb( ), hsl( ), hwb( ) 는 모두 sRGB 이고, display-p3 와 rec2020 은 더 넓어요. lab, lch, oklab, oklch 는 사람 눈이 느끼는 밝기와 색 차이에 맞춘 공간이라, 숫자를 고르게 바꾸면 보이는 색도 대체로 고르게 바뀌어요. 그라디언트와 color-mix( ) 는 in oklab 처럼 섞을 공간을 고를 수 있고, 공간마다 가운데 색이 달라요.',
    tips: ['hsl( ) 의 L 은 눈이 느끼는 밝기와 달라서, 같은 50% 라도 노랑은 밝고 파랑은 어둡게 보여요. 고른 밝기가 필요하면 oklch( ) 를 써요.', 'in oklch 로 섞으면 색상 각도를 따라 돌아서 가운데에 두 색에 없던 색이 나와요. longer hue 를 붙이면 반대쪽으로 돌아요.', 'in 을 모르는 옛 브라우저는 그 선언을 통째로 버려요. 앞 줄에 in 없는 그라디언트를 먼저 적어 두어요.'],
    code: `.bar {
  margin: 0 0 6px;
  padding: 8px;
  color: #fff;
}

.srgb {
  background: linear-gradient(to right in srgb, #3451c6, #ffd65a);
}

.oklab {
  background: linear-gradient(to right in oklab, #3451c6, #ffd65a);
}

.oklch {
  background: linear-gradient(to right in oklch, #3451c6, #ffd65a);
}

.longer {
  background: linear-gradient(to right in oklch longer hue, #3451c6, #ffd65a);
}`,
    html: `<p class="bar srgb">in srgb</p>
<p class="bar oklab">in oklab</p>
<p class="bar oklch">in oklch</p>
<p class="bar longer">in oklch longer hue</p>
<p>같은 파랑과 노랑을 섞어도 어느 공간에서 섞느냐에 따라 가운데 색이 달라요.</p>`,
    see: ['fn-oklch', 'fn-color', 'fn-lab', 'fn-color-mix', 'fn-linear-gradient', 'fn-hsl'],
    kw: '색공간 색역 gamut sRGB P3 display-p3 rec2020 넓은 색 광색역 지각 균일 oklab oklch 보간 그러데이션 섞기 interpolation',
    mdn: 'Glossary/Color_space',
  },
  {
    id: 'idea-perf-animation', name: '움직임 성능', ko: '버벅이지 않는 움직임', cat: 'idea', lv: 3, kind: 'idea',
    easy: '움직임은 transform 과 opacity 로 만들면 부드러워요. width, top, margin 처럼 자리와 크기를 바꾸는 속성을 움직이면, 브라우저가 매번 배치를 다시 계산해서 버벅일 수 있어요.',
    pro: '브라우저는 스타일 계산, 배치(layout), 칠하기(paint), 합성(composite) 차례로 화면을 그려요. width 나 top 을 바꾸면 배치부터, 색이나 그림자를 바꾸면 칠하기부터 다시 해요. transform 과 opacity 는 보통 합성 단계만 다시 해서, JS 가 바쁠 때도 따로 움직일 수 있어요. will-change 는 움직이기 바로 전에만 잠깐 주고, 많은 요소에 늘 걸어 두지 않아요. 움직임을 줄이고 싶은 사용자를 위해 prefers-reduced-motion 도 챙겨요.',
    tips: ['상자를 옮길 때는 left 대신 translate 를 써요. 자리는 그대로 두고 그려진 모습만 옮겨서 이웃 요소가 밀리지 않아요.', '개발자 도구 Rendering 탭의 Paint flashing 을 켜면 다시 칠하는 곳이 초록으로 번쩍여요.', 'box-shadow 를 직접 움직이기보다, 그림자를 미리 그린 ::after 의 opacity 만 바꾸면 가벼워요.'],
    code: `.sky p {
  width: 90px;
  padding: 6px;
  background: #dbe1ff;
}

.fast {
  animation: move 2s ease-in-out infinite alternate;
}

.slow {
  position: relative;
  left: 0;
  animation: slide 2s ease-in-out infinite alternate;
}

@keyframes move {
  to { transform: translateX(150px); }
}

@keyframes slide {
  to { left: 150px; }
}

@media (prefers-reduced-motion: reduce) {
  .sky p { animation: none; }
}`,
    html: `<div class="sky">
  <p class="fast">transform</p>
  <p class="slow">left</p>
</div>
<button>1초 동안 JS 바쁘게 하기</button>
<p>단추를 누르면 left 는 멈추고, transform 은 계속 움직여요.</p>
<script>
  document.querySelector('button').onclick = () => {
    const end = Date.now() + 1000;
    while (Date.now() < end) {}
  };
</script>`,
    see: ['transform', 'opacity', 'will-change', 'animation', 'transition', 'mq-prefers-reduced-motion'],
    kw: '애니메이션 성능 버벅임 끊김 부드러운 애니메이션 60fps 프레임 GPU 가속 하드웨어 가속 리플로우 리페인트 레이아웃 합성 jank',
    mdn: 'Web/Performance/CSS_JavaScript_animation_performance',
  },
  {
    id: 'idea-naming', name: 'BEM', ko: '클래스 이름 짓기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '클래스 이름만 보고도 어디에 쓰는지 알게 짓는 약속이에요. BEM 은 덩어리(card), 그 안의 부분(card__title), 바뀐 모습(card--rainy)을 밑줄 둘과 하이픈 둘로 나눠 적어요.',
    pro: 'BEM 은 Block, Element, Modifier 의 머리글자예요. 모든 꾸밈을 클래스 하나로 골라서 명시도가 늘 (0, 1, 0) 으로 같고, 뒤에 적은 규칙이 이긴다는 단순한 규칙만 남아요. .card h2 처럼 태그 구조에 기대지 않으니 HTML 을 바꿔도 덜 깨져요. 이름이 길어지는 대신 어느 덩어리의 것인지 바로 보여요. 요즘은 CSS 모듈이나 @scope 로 범위를 나누는 방법과 함께 쓰기도 해요.',
    tips: ['부분의 부분도 card__head__title 처럼 잇지 않고 card__title 로 적어요.', '생김새(.blue-box)보다 하는 일(.forecast)로 이름을 지으면 색이 바뀌어도 이름을 고치지 않아요.', '변형 클래스만 붙이면 바탕 꾸밈이 빠져요. class="card card--rainy" 처럼 함께 붙여요.'],
    code: `.card {
  margin-bottom: 8px;
  padding: 10px;
  background: #dbe1ff;
}

.card__title {
  margin: 0;
  font-size: 18px;
}

.card__temp {
  margin: 4px 0 0;
  font-weight: 700;
}

.card--rainy {
  background: #16205e;
  color: #f4f5ff;
}`,
    html: `<article class="card">
  <h2 class="card__title">제주</h2>
  <p class="card__temp">맑음, 18도</p>
</article>
<article class="card card--rainy">
  <h2 class="card__title">부산</h2>
  <p class="card__temp">비, 14도</p>
</article>`,
    see: ['sel-class', 'idea-specificity', 'at-scope', 'at-layer', 'nesting', 'html:attr-class'],
    kw: 'BEM 블록 엘리먼트 모디파이어 클래스명 작명 네이밍 이름 규칙 naming convention 밑줄 두 개 하이픈 두 개 OOCSS SMACSS',
    mdn: 'Learn_web_development/Core/Styling_basics/Organizing#bem',
  },
  {
    id: 'idea-devtools', name: '개발자 도구', ko: 'CSS 살펴보고 고치는 도구', cat: 'idea', lv: 2, kind: 'idea',
    easy: '브라우저에 들어 있는 도구예요. 요소를 골라 어떤 CSS 가 들었는지 보고, 값을 바로 고쳐 볼 수 있어요. 윈도우는 F12, 맥은 ⌥ + ⌘ + I 를 누르거나, 요소에서 오른쪽 단추를 눌러 ‘검사’를 골라요.',
    pro: 'Elements(요소) 패널의 Styles 칸은 고른 요소에 맞는 규칙을 이기는 차례대로 보여 줘요. 다른 규칙에 진 선언에는 줄이 그어지고, 알아듣지 못한 값에는 노란 세모가 붙어요. Computed 칸에서는 마지막에 쓰인 값과 상자 모형 그림을 보고, :hov 단추로 :hover 나 :focus 를 켠 채 살펴볼 수 있어요. 그리드와 플렉스 옆의 작은 단추를 누르면 칸과 틈이 화면에 그려져요. 고친 값은 새로 고침하면 사라지니, 맞는 값을 찾으면 파일에 옮겨 적어요.',
    tips: ['요소 패널에서 ⌘ + F (윈도우는 Ctrl + F) 를 누르면 선택자로 요소를 찾을 수 있어요.', '숫자 값에 커서를 두고 ↑ ↓ 키를 누르면 1씩, Shift 와 함께 누르면 10씩 바뀌어요.', '색 견본을 누르면 색 고르는 창이 열리고, 글자색이면 바탕과의 대비 비율도 보여 줘요.'],
    code: `#today h2 {
  color: #3451c6;
}

.title {
  color: #b3400a;
  font-size: 20pxx;
}

.row {
  display: flex;
  gap: 8px;
}

.row span {
  padding: 6px;
  background: #dbe1ff;
}`,
    html: `<section id="today">
  <h2 class="title">오늘의 날씨</h2>
  <div class="row">
    <span>서울 맑음</span>
    <span>부산 비</span>
  </div>
</section>
<p>제목에서 오른쪽 단추를 눌러 ‘검사’를 골라 보세요.</p>
<p>.title 의 color 에는 줄이 그어져 있고, 20pxx 에는 노란 세모가 붙어요.</p>`,
    see: ['idea-cascade', 'idea-specificity', 'idea-box-model', 'idea-inheritance', 'js:console-log', 'js:debugger', 'js:idea-devtools'],
    kw: '개발자도구 데브툴 devtools 검사 요소 검사 F12 인스펙터 크롬 디버깅 inspect 스타일 확인 CSS 안 먹을 때 적용 안 됨',
    mdn: 'Learn/CSS/Building_blocks/Debugging_CSS',
  },
] satisfies CssEntry[]

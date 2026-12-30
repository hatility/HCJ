import type { CssEntry } from '../../types'

export default [
  {
    id: 'host-fn', name: ':host(…)', ko: '조건에 맞는 주인만', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '웹 컴포넌트 안의 CSS 에서, 자기 태그에 붙은 속성이나 상태를 보고 모습을 바꿔요. trip-tag 에 rain 을 적으면 비 오는 날 색이 되는 식이에요.',
    pro: '괄호에는 겹치지 않은 선택자 하나를 적어요. :host([rain]), :host(:hover), :host(:not([open])), :host(:state(busy)) 가 모두 돼요. 뒤에 안쪽 요소를 이어 :host([rain]) b 처럼 쓰면, 주인의 상태에 따라 안의 조각을 꾸밀 수 있어요. 괄호 안에 띄어쓴 선택자(.night trip-tag)는 못 적어서 바깥 조상은 볼 수 없어요.',
    tips: ['크기나 모양 같은 고르기는 클래스보다 속성으로 받아요. 태그만 보고도 뜻이 읽혀요.', '속성에 따른 색은 변수 하나만 바꾸게 적으면 규칙이 짧아져요.'],
    code: `trip-tag {
  width: 200px;
  margin-bottom: 10px;
}`,
    html: `<trip-tag>
  <template shadowrootmode="open">
    <style>
      :host { display: block; background: #ffd65a; }
      b { display: block; padding: 14px; }
    </style>
    <b><slot></slot></b>
  </template>
  제주
</trip-tag>
<trip-tag rain>
  <template shadowrootmode="open">
    <style>
      :host { display: block; background: #ffd65a; }
      :host([rain]) { background: #3451c6; color: #fff; }
      :host([rain]) b::after { content: " 우산 챙기기"; }
      b { display: block; padding: 14px; }
    </style>
    <b><slot></slot></b>
  </template>
  부산
</trip-tag>`,
    see: ['host', 'host-context', 'state', 'sel-attr', 'slotted', 'js:custom-elements'],
    kw: '웹 컴포넌트 속성으로 스타일 바꾸기 variant 섀도 돔 호스트 상태 host 괄호 disabled 컴포넌트',
    mdn: 'Web/CSS/:host_function',
  },
  {
    id: 'host-context', name: ':host-context(…)', ko: '바깥 조상을 보고', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '웹 컴포넌트를 담은 바깥 요소를 보고 모습을 바꿔요. 밤 화면 안에 놓인 카드만 어둡게 하는 식이에요. 크롬에서만 되고 없어질 이름이에요.',
    pro: '괄호 안의 선택자가 주인 요소나 그 위의 조상 가운데 하나에 맞으면 골라요. 그림자 DOM 의 경계를 넘어 위로 올라가며 살펴봐요. 사파리와 파이어폭스는 넣지 않기로 했고, 표준에서도 빠질 것으로 표시돼 있어요. 대신 바깥에서 변수(--card)를 정해 두면 그림자 DOM 안까지 물려받으니, 안에서 var(--card) 로 받아 쓰는 길이 모든 브라우저에서 통해요.',
    tips: ['예시의 위쪽 카드는 이 선택자, 아래쪽 카드는 변수로 했어요. 크롬이 아니면 아래쪽만 어두워요.', '밝기만 나누는 일이라면 light-dark() 와 color-scheme 이 더 짧아요. color-scheme 도 안쪽까지 물려받아요.'],
    code: `.night {
  --card: #16205e;
  --ink: #ffd65a;
  padding: 14px;
  background: #7b88d9;
}
trip-tag {
  margin: 6px 0;
}`,
    html: `<section class="night">
  <trip-tag>
    <template shadowrootmode="open"><style>
      :host { display: block; padding: 12px; background: #fff; }
      :host-context(.night) { background: #16205e; color: #ffd65a; }
    </style><slot></slot></template>
    제주 (:host-context)
  </trip-tag>
  <trip-tag>
    <template shadowrootmode="open"><style>
      :host { display: block; padding: 12px; }
      :host { background: var(--card, #fff); color: var(--ink, #222); }
    </style><slot></slot></template>
    부산 (변수)
  </trip-tag>
</section>`,
    see: ['host-fn', 'host', 'fn-var', 'idea-inheritance', 'fn-light-dark', 'part'],
    kw: '웹 컴포넌트 다크 모드 테마 부모에 따라 섀도 돔 바깥 클래스 host-context 사파리 안 됨 대신',
    mdn: 'Web/CSS/:host-context',
  },
  {
    id: 'webkit-scrollbar-thumb', name: '::-webkit-scrollbar-thumb', ko: '스크롤 막대 손잡이', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '스크롤 막대에서 잡고 끄는 손잡이를 꾸며요. 글이 길면 손잡이가 아주 작아지는데, 가장 작은 길이를 정해 두면 잡기 좋아요.',
    pro: '손잡이의 길이는 보이는 만큼과 전체의 비로 저절로 정해져요. 세로 막대에서는 min-height, 가로 막대에서는 min-width 로 너무 작아지지 않게 막아요. 뒤에 :hover 와 :active 를 붙이면 가리킬 때와 끄는 동안의 모습을 따로 줄 수 있고, :vertical 과 :horizontal 로 방향을 나눠요. 투명한 테두리에 background-clip: padding-box 를 함께 쓰면 잡는 자리는 넓고 보이는 막대는 가늘어요. 파이어폭스는 몰라요.',
    tips: ['막대 전체인 ::-webkit-scrollbar 의 규칙이 없으면 손잡이의 꾸밈도 안 보여요.', '손잡이와 길의 밝기 차이를 넉넉히 둬요. 너무 옅으면 더 굴릴 글이 있는지 알기 어려워요.'],
    code: `.list {
  width: 230px;
  height: 130px;
  overflow-y: scroll;
  background: #eef0ff;
}
.list p {
  margin: 0;
  padding: 12px;
}
.list::-webkit-scrollbar { width: 24px; }

.list::-webkit-scrollbar-thumb {
  min-height: 48px;
  border: 5px solid transparent;
  border-radius: 12px;
  background: #3451c6 padding-box;
}
.list::-webkit-scrollbar-thumb:hover {
  background-color: #b3400a;
}

/* 파이어폭스는 색만 */
@supports not selector(::-webkit-scrollbar-thumb) {
  .list { scrollbar-color: #3451c6 transparent; }
}`,
    html: `<div class="list" tabindex="0">
  <p>1일 서울</p>
  <p>2일 전주</p>
  <p>3일 부산</p>
  <p>4일 제주</p>
  <p>5일 강릉</p>
</div>`,
    see: ['webkit-scrollbar', 'webkit-scrollbar-track', 'scrollbar-color', 'background-clip', 'hover', 'scrollbar-width'],
    kw: '스크롤바 손잡이 크기 최소 길이 너무 작음 둥근 스크롤바 호버 색 thumb 스크롤바 여백',
    mdn: 'Web/CSS/Reference/Selectors/::-webkit-scrollbar',
  },
  {
    id: 'webkit-scrollbar-track', name: '::-webkit-scrollbar-track · -corner · -button', ko: '막대의 길과 모서리', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '손잡이가 지나는 길, 가로 막대와 세로 막대가 만나는 네모 모서리, 막대 끝의 화살표 단추를 꾸며요. 넓은 표를 담은 상자에서 많이 보여요.',
    pro: '-track 은 손잡이 뒤에 깔린 길이에요. margin 을 주면 길의 양 끝이 짧아져서 둥근 상자의 모서리를 피할 수 있어요. -corner 는 두 막대가 모두 있을 때만 생기고, 크롬은 그냥 두면 흰 네모가 남아 어두운 화면에서 눈에 띄어요. -button 은 끝의 단추로, 맥에서는 크기와 색에 display: block 까지 적어야 보여요. 사파리도 같아요. 파이어폭스는 셋 다 몰라요.',
    tips: ['예시의 노란 네모가 모서리, 파란 바탕이 길이에요.', '단추의 화살표는 background-image 로 직접 그려야 해요. 없어도 되는 것이라 보통은 안 만들어요.'],
    code: `.table {
  width: 230px;
  height: 130px;
  overflow: scroll;
}
.table::-webkit-scrollbar {
  width: 22px;
  height: 22px;
}
.table::-webkit-scrollbar-track {
  background: #a9b9ff;
}
.table::-webkit-scrollbar-corner {
  background: #ffd65a;
}
.table::-webkit-scrollbar-thumb {
  background: #16205e;
}`,
    html: `<div class="table" tabindex="0">
  <pre>
도시    아침    낮    저녁    밤
서울    12도    18도  15도    11도
부산    15도    20도  18도    16도
제주    17도    22도  19도    18도
강릉    10도    16도  13도    9도
전주    11도    19도  15도    10도
  </pre>
</div>`,
    see: ['webkit-scrollbar', 'webkit-scrollbar-thumb', 'webkit-resizer', 'scrollbar-gutter', 'overflow', 'scrollbar-color'],
    kw: '스크롤바 배경 모서리 흰 네모 없애기 가로 세로 스크롤 만나는 곳 화살표 버튼 corner track',
    mdn: 'Web/CSS/Reference/Selectors/::-webkit-scrollbar',
  },
  {
    id: 'webkit-meter-parts', name: '::-webkit-meter-bar · ::-moz-meter-bar', ko: '잰 값 막대의 테두리', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: 'meter 막대의 바탕 틀을 꾸며요. 테두리를 두르고 찬 부분을 칸칸이 나누면 건전지처럼 보이는 막대가 돼요.',
    pro: '이름이 비슷해도 가리키는 곳이 달라요. 크롬과 사파리의 ::-webkit-meter-bar 는 바탕 틀이고, 파이어폭스의 ::-moz-meter-bar 는 찬 부분이에요. 파이어폭스에서 바탕 틀은 meter 자체예요. 크롬과 사파리의 구조는 ::-webkit-meter-inner-element 안에 -bar, 그 안에 상태에 따른 -optimum-value, -suboptimum-value, -even-less-good-value 가운데 하나가 들어 있어요.',
    tips: ['찬 부분의 % 는 찬 너비를 따라요. 칸을 고르게 나누려면 무늬를 px 로 적어요.', '두 이름을 쉼표로 묶으면 크롬과 사파리가 규칙을 통째로 버려요. 따로 적어요.'],
    code: `meter {
  --cell: repeating-linear-gradient(90deg,
    #4f7a5a 0 40px, #fff 0 44px);
  appearance: none;
  box-sizing: border-box;
  width: 226px;
  height: 46px;
  border: 3px solid #16205e;
  border-radius: 8px;
  background: #fff;
}

/* 크롬 · 사파리: 바탕 틀과 찬 부분 */
meter::-webkit-meter-bar {
  height: 40px;
  border: 0;
  border-radius: 5px;
  background: #fff;
}
meter::-webkit-meter-optimum-value {
  background: var(--cell);
}

/* 파이어폭스: 찬 부분 */
meter::-moz-meter-bar {
  background: var(--cell);
}`,
    html: `<label>
  충전기 배터리 60%<br>
  <meter value="0.6">60%</meter>
</label>`,
    see: ['meter-value', 'html:meter', 'webkit-progress-bar', 'moz-progress-bar', 'appearance-none', 'fn-repeating-gradient'],
    kw: '배터리 모양 게이지 칸 나누기 미터 막대 테두리 meter 스타일 안 먹음 배경 색 webkit-meter-bar',
    mdn: 'Web/CSS/Reference/Selectors/::-webkit-meter-bar',
  },
  {
    id: 'webkit-progress-bar', name: '::-webkit-progress-bar', ko: '진행 막대의 빈 길', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '크롬과 사파리에서 progress 의 아직 안 찬 길을 꾸며요. 길에 눈금을 그려 두면 얼마나 남았는지 한눈에 보여요.',
    pro: '찬 부분(::-webkit-progress-value)은 이 길 안에 들어 있어서 길 위에 덮여 보여요. 그래서 길에 그린 눈금은 안 찬 쪽에만 남아요. 길에 border-radius 와 overflow: hidden 을 주면 찬 부분의 모서리까지 함께 둥글어져요. 파이어폭스는 progress 태그 자체가 길이라, 같은 배경을 태그에 바로 적으면 세 브라우저를 모두 맞출 수 있어요.',
    tips: ['progress 가 운영체제의 모양 그대로면 이 규칙은 보이지 않아요. appearance: none 을 적어요.', '길을 안 꾸미면 크롬은 회색을 깔아요. progress 의 배경을 보이려면 여기에 background: none 을 적어요.'],
    code: `progress {
  appearance: none;
  width: 240px;
  height: 34px;
  border: 0;
  background: repeating-linear-gradient(90deg,
    #3451c6 0 2px, #dbe1ff 0 25%);
}

/* 길을 비워 progress 에 그린 눈금이 비치게 */
progress::-webkit-progress-bar {
  background: none;
}
progress::-webkit-progress-value {
  background: #b3400a;
}
progress::-moz-progress-bar {
  background: #b3400a;
}`,
    html: `<label>
  지도 내려받는 중, 40%<br>
  <progress value="40" max="100">40%</progress>
</label>`,
    see: ['progress-value', 'moz-progress-bar', 'html:progress', 'webkit-meter-parts', 'appearance-none', 'accent-color'],
    kw: '프로그레스 배경 색 회색 안 없어짐 진행률 바 눈금 빈 부분 로딩 바 progress 배경 안 바뀜',
    mdn: 'Web/CSS/Reference/Selectors/::-webkit-progress-bar',
  },
  {
    id: 'webkit-resizer', name: '::-webkit-resizer', ko: '크기 조절 귀퉁이', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '여러 줄 입력 칸의 오른쪽 아래, 끌어서 크기를 바꾸는 귀퉁이를 꾸며요. 빗금 두 줄 대신 눈에 띄는 색을 칠할 수 있어요.',
    pro: 'resize 가 none 이 아니고 overflow 가 visible 이 아닌 상자에 생겨요. textarea 는 처음부터 그래요. 배경과 그림은 바꿀 수 있는데, 끄는 동작과 커서는 브라우저가 맡아요. 크기는 스크롤 막대의 굵기를 따라서 여기에 width 를 적어도 커지지 않아요. 크롬과 사파리에서 통하고, 파이어폭스는 이름을 몰라 원래 빗금이 보여요.',
    tips: ['귀퉁이를 없애려면 색을 지우지 말고 resize: none 을 적어요. 색만 지우면 안 보이는데 끌려요.', '글에 맞춰 저절로 늘어나게 하려면 field-sizing: content 가 있어요.'],
    code: `textarea {
  width: 220px;
  height: 100px;
  padding: 10px;
  border: 2px solid #3451c6;
  font: inherit;
}
textarea::-webkit-resizer {
  background: linear-gradient(135deg,
    transparent 50%, #b3400a 0);
}`,
    html: `<label>
  여행 메모<br>
  <textarea>오른쪽 아래 귀퉁이를 끌어 봐요</textarea>
</label>`,
    see: ['resize', 'html:textarea', 'field-sizing', 'webkit-scrollbar-track', 'resize-none', 'overflow'],
    kw: '텍스트에어리어 크기 조절 손잡이 빗금 모서리 textarea 핸들 색 바꾸기 resize 아이콘',
    mdn: 'Web/CSS/Reference/Selectors/::-webkit-scrollbar',
  },
  {
    id: 'slider-track', name: '::-webkit-slider-runnable-track', ko: '밀기 막대의 길', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: 'type="range" 의 손잡이가 지나는 길을 꾸며요. 지금 값까지만 색을 채우면 얼마나 올렸는지 바로 보여요.',
    pro: '크롬과 사파리에는 지나온 쪽만 고르는 이름이 없어요. 그래서 길에 두 색 그라디언트를 깔고, 색이 바뀌는 자리를 변수로 둔 뒤 input 이벤트에서 값을 넣어요. 파이어폭스에서 길은 ::-moz-range-track 이고 지나온 쪽은 ::-moz-range-progress 라 스크립트가 필요 없어요. 손잡이는 길의 위쪽에 맞춰 놓이니 margin-top 으로 올려 가운데에 맞춰요.',
    tips: ['올릴 길이는 (길 높이 - 손잡이 높이) ÷ 2 예요. 예시는 (12 - 32) ÷ 2 라서 -10px 이에요.', '한 색으로 충분하면 accent-color 한 줄로 끝나요. 지나온 쪽도 저절로 채워져요.'],
    code: `input {
  appearance: none;
  width: 240px;
  height: 40px;
}
input::-webkit-slider-runnable-track {
  height: 12px;
  background: linear-gradient(90deg,
    #b3400a var(--now), #dbe1ff 0);
}
input::-webkit-slider-thumb {
  appearance: none;
  width: 32px;
  height: 32px;
  margin-top: -10px;
  border-radius: 50%;
  background: #16205e;
}

/* 파이어폭스: 길과 지나온 쪽 */
input::-moz-range-track {
  height: 12px;
  background: #dbe1ff;
}
input::-moz-range-progress {
  height: 12px;
  background: #b3400a;
}`,
    html: `<label>
  소리 크기<br>
  <input type="range" value="60" style="--now: 60%">
</label>
<script>
  const input = document.querySelector('input');
  input.addEventListener('input', () => {
    input.style.setProperty('--now', input.value + '%');
  });
</script>`,
    see: ['slider-thumb', 'moz-range-parts', 'html:input-range', 'accent-color', 'fn-gradient-stops', 'js:style-set-property'],
    kw: '슬라이더 채운 부분 색 볼륨 조절 막대 레인지 배경 range 왼쪽 색 track 손잡이 가운데 안 맞음',
    mdn: 'Web/CSS/Reference/Selectors/::-webkit-slider-runnable-track',
  },
  {
    id: 'heading-fn', name: ':heading(1, 2)', ko: '단계로 고르는 제목', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '제목을 태그 이름이 아니라 단계 번호로 골라요. 1, 2 를 적으면 큰 제목 둘만 한꺼번에 꾸며요.',
    pro: '괄호에는 1부터 9까지의 정수를 쉼표로 늘어놓아요. 단계는 태그의 숫자에 바깥 상자의 headingoffset 을 더한 값이에요. 그래서 headingoffset="1" 안에 놓인 h1 은 :heading(2) 에 맞아요. 명시도는 클래스 하나와 같아 h2 라고 적은 규칙을 이겨요. 괄호가 있는 꼴도 괄호 없는 :heading 처럼 사파리 27(2026년 9월)과 파이어폭스 162(2026년 12월)부터 돼요. 크롬은 아직 둘 다 몰라요.',
    tips: ['h1, h2 와 쉼표로 묶지 않아요. 모르는 브라우저가 규칙을 통째로 버려요. 예시처럼 따로 적어요.', '제목의 단계를 크기 때문에 고르지 않아요. 크기는 CSS 로, 단계는 글의 짜임으로 정해요.'],
    code: `h1, h2, h3, h4 {
  margin: 0 0 8px;
  padding-left: 10px;
  border-left: 8px solid transparent;
  font-size: 18px;
}

/* 모르는 브라우저: 태그 이름으로 */
h1, h2 {
  border-left: 8px solid #b3400a;
}

/* 아는 브라우저: 단계 번호로 */
:heading(1, 2) {
  border-left: 8px solid #b3400a;
}`,
    html: `<h1>1단계 제주 여행</h1>
<h2>2단계 첫째 날</h2>
<h3>3단계 아침</h3>
<h4>4단계 챙길 것</h4>`,
    see: ['heading', 'html:h1', 'is', 'where', 'idea-specificity', 'at-supports-selector'],
    kw: '제목 한꺼번에 스타일 h1 h2 h3 묶기 제목 단계 헤딩 레벨 headingoffset heading level 선택자',
    mdn: '',
  },
  {
    id: 'target-before', name: ':target-before · :target-after', ko: '지나온 곳과 남은 곳', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '넘겨 보는 카드의 점들 가운데, 지금 카드보다 앞의 점과 뒤의 점을 따로 골라요. 지나온 단계만 색을 채우는 진행 표시를 스크립트 없이 만들어요.',
    pro: '지금 자리의 점은 :target-current 이고, 그 앞은 모두 :target-before, 뒤는 모두 :target-after 예요. ::scroll-marker 로 만든 점에도, scroll-target-group: auto 를 준 상자 안의 # 링크에도 붙어요. 그래서 긴 글의 차례에서 읽은 항목만 흐리게 할 수도 있어요. 크롬 142(2025년 10월)부터 되고, 사파리와 파이어폭스는 아직 몰라요.',
    tips: ['예시에서 카드를 옆으로 넘기면 채워진 막대가 늘거나 줄어요. 아래 막대를 눌러도 그 카드로 가요.', '모르는 브라우저에는 점이 아예 안 생겨요. 카드는 그대로 옆으로 넘길 수 있어요.'],
    code: `.trip {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-marker-group: after;
}
.trip p {
  flex: 0 0 100%;
  margin: 0;
  padding: 26px 0;
  background: #dbe1ff;
  scroll-snap-align: start;
}
.now { scroll-initial-target: nearest; }
.trip::scroll-marker-group {
  display: flex;
  height: 44px;
}
.trip p::scroll-marker {
  content: "";
  flex: 1;
  border: solid #fff;
  border-width: 12px 2px;
}
p::scroll-marker:target-before { background: #4f7a5a; }
p::scroll-marker:target-current { background: #b3400a; }
p::scroll-marker:target-after { background: #a9b9ff; }`,
    html: `<div class="trip" tabindex="0">
  <p>1 서울</p>
  <p>2 전주</p>
  <p class="now">3 부산, 지금 여기</p>
  <p>4 제주</p>
</div>`,
    see: ['scroll-marker', 'scroll-snap-type', 'target', 'scroll-initial-target', 'scroll-button', 'make-stepper'],
    kw: '진행 단계 표시 스텝 지나온 점 색 캐러셀 점 목차 읽은 곳 scroll spy 이전 다음 단계 표시',
    mdn: 'Web/CSS/Reference/Selectors/:target-before',
  },
  {
    id: 'moz-progress-bar', name: '::-moz-progress-bar', ko: '파이어폭스의 찬 막대', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '파이어폭스에서 progress 의 찬 부분을 꾸며요. 이름은 막대 전체 같지만, 찬 쪽만 가리켜요.',
    pro: '파이어폭스의 progress 는 태그 자체가 길이고 이 조각이 그 안에서 값만큼 늘어나요. 값이 없는 막대(:indeterminate)에서는 너비가 100% 가 되니, 끝이 정해지지 않은 모습을 따로 그려야 해요. 크롬과 사파리에서 ::-webkit-progress-bar 는 거꾸로 빈 길이에요. 찬 쪽은 ::-webkit-progress-value 예요. 둘을 옮겨 적을 때 이름만 바꾸면 색이 뒤집혀요.',
    tips: ['progress 에 border: 0 이나 appearance: none 을 적어야 운영체제의 모양이 사라져요.', '예시의 아래 막대는 다른 브라우저에서도 볼 수 있게 div 로 흉내 낸 그림이에요.'],
    code: `progress,
.copy {
  --fill: repeating-linear-gradient(120deg,
    #4f7a5a 0 12px, #8fbf9b 0 24px);
  appearance: none;
  width: 240px;
  height: 28px;
  border: 2px solid #16205e;
  background: #fff;
}
progress::-moz-progress-bar {
  background: var(--fill);
}

/* 흉내 낸 그림 */
.copy i {
  display: block;
  width: 70%;
  height: 100%;
  background: var(--fill);
}`,
    html: `<label>
  이 브라우저의 progress<br>
  <progress value="70" max="100">70%</progress>
</label>
<p>파이어폭스에서 보이는 모습</p>
<div class="copy" aria-hidden="true"><i></i></div>`,
    see: ['progress-value', 'webkit-progress-bar', 'html:progress', 'indeterminate', 'moz-range-parts', 'idea-vendor-prefix'],
    kw: '파이어폭스 진행 막대 색 progress firefox 색 안 바뀜 줄무늬 로딩 막대 moz progress',
    mdn: 'Web/CSS/Reference/Selectors/::-moz-progress-bar',
  },
  {
    id: 'moz-range-parts', name: '::-moz-range-progress · -thumb · -track', ko: '파이어폭스의 밀기 막대', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '파이어폭스에서 type="range" 를 꾸미는 세 조각이에요. 손잡이, 길, 그리고 손잡이까지 지나온 쪽이 저마다 이름을 가져요.',
    pro: '::-moz-range-thumb 은 손잡이, ::-moz-range-track 은 길, ::-moz-range-progress 는 지나온 쪽이에요. 지나온 쪽은 값에 따라 저절로 늘어나서 스크립트가 필요 없어요. 손잡이는 길의 가운데에 저절로 맞으니 margin-top 도 필요 없어요. 크롬과 사파리에는 지나온 쪽을 고르는 이름이 없고, 손잡이와 길의 이름도 달라요.',
    tips: ['지나온 쪽과 길은 높이를 따로 가져요. 두 곳에 같은 height 를 적어요.', '예시의 아래쪽은 다른 브라우저에서도 볼 수 있게 흉내 낸 그림이에요.'],
    code: `input { width: 240px; }
/* 모르는 이름은 따로 적어요 */
input::-moz-range-track {
  height: 12px;
  background: #dbe1ff;
}
input::-moz-range-progress {
  height: 12px;
  background: #4f7a5a;
}
input::-moz-range-thumb {
  width: 26px;
  height: 26px;
  border: 3px solid #16205e;
  border-radius: 50%;
  background: #ffd65a;
}

/* 흉내 낸 그림: 손잡이, 지나온 쪽, 길 */
.copy {
  width: 240px;
  height: 32px;
  background:
    radial-gradient(circle at 60%,
      #ffd65a 12px, #16205e 13px 15px, transparent 16px),
    linear-gradient(90deg, #4f7a5a 60%, #dbe1ff 0)
      0 / 100% 12px no-repeat;
}`,
    html: `<label>
  이 브라우저의 range<br>
  <input type="range" value="60">
</label>
<p>파이어폭스에서 보이는 모습</p>
<div class="copy"></div>`,
    see: ['slider-track', 'slider-thumb', 'html:input-range', 'moz-progress-bar', 'accent-color', 'idea-vendor-prefix'],
    kw: '파이어폭스 슬라이더 range firefox 손잡이 색 채운 부분 moz range thumb track 볼륨',
    mdn: 'Web/CSS/Reference/Selectors/::-moz-range-progress',
  },
  {
    id: 'color-swatch', name: '::-webkit-color-swatch · ::-moz-color-swatch', ko: '색 고르기 칸의 색', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: 'type="color" 칸 안에 보이는 색 조각을 꾸며요. 네모난 기본 모양을 동그란 물감처럼 바꿀 때 써요.',
    pro: '크롬과 사파리에서는 색 조각을 ::-webkit-color-swatch-wrapper 가 한 겹 싸고 있고, 이 겹의 안쪽 여백 때문에 가장자리에 틈이 남아요. padding: 0 으로 없애요. 파이어폭스에는 싸는 겹이 없어요. 조각의 배경색은 고른 색이 들어가는 자리라 바꾸지 않고, border 와 border-radius 만 정해요. input 에는 appearance: none 을 적고 배경과 테두리를 지워요.',
    tips: ['모양이 바뀌면 누를 수 있는 칸인지 알기 어려워요. 옆에 무엇의 색인지 label 로 적어요.', '한 변을 40px 이상으로 둬야 손가락으로 누르기 편해요.'],
    code: `input {
  appearance: none;
  width: 64px;
  height: 64px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}

/* 크롬 · 사파리: 둘레의 틈부터 없애요 */
input::-webkit-color-swatch-wrapper { padding: 0; }
input::-webkit-color-swatch {
  border: 4px solid #16205e;
  border-radius: 50%;
}

/* 파이어폭스 */
input::-moz-color-swatch {
  border: 4px solid #16205e;
  border-radius: 50%;
}`,
    html: `<p>지도에 칠할 색</p>
<input type="color" value="#ffd65a" aria-label="맑은 곳">
<input type="color" value="#7b88d9" aria-label="비 오는 곳">
<input type="color" value="#4f7a5a" aria-label="다녀온 곳">`,
    see: ['html:input-color', 'appearance-none', 'radius-circle', 'slider-thumb', 'idea-vendor-prefix', 'accent-color'],
    kw: '컬러 피커 동그랗게 색 선택 칸 둥글게 테두리 여백 없애기 input color 스타일 스와치',
    mdn: 'Web/CSS/Reference/Selectors/::-moz-color-swatch',
  },
  {
    id: 'past-future', name: ':past · :future', ko: '지나간 자막, 올 자막', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '자막 한 줄 안에서 이미 읽은 낱말과 아직 안 읽은 낱말을 나눠 골라요. 노래방처럼 부른 데까지만 색이 차는 자막을 만들어요.',
    pro: '자막(WebVTT) 줄 안에 <00:00:02.000> 처럼 시각을 적어 두면, 영상이 그 시각을 지날 때 뒤의 낱말이 :future 에서 :past 로 바뀌어요. ::cue(:past) 처럼 자막을 고르는 ::cue() 안에 써요. 색이 바뀌려면 낱말을 <c>제주</c> 처럼 태그로 싸야 해요. 싸지 않은 글자는 고를 수 없어요. 크롬과 사파리에서 되고, 파이어폭스는 몰라요.',
    tips: ['예시의 영상을 틀면 아래 자막이 1초마다 한 낱말씩 노래져요. 밑의 상자는 2초를 지났을 때의 모습을 흉내 낸 그림이에요.', '색만으로 나누지 않게 text-decoration 을 함께 줘도 좋아요. 자막에는 쓸 수 있는 속성이 몇 가지뿐이에요.'],
    code: `video {
  display: block;
  width: 240px;
}
::cue(:past) {
  color: #ffd65a;
}
::cue(:future) {
  color: #a9b9ff;
}

/* 흉내 낸 그림 */
.copy {
  width: 240px;
  margin: 4px 0;
  background: #16205e;
  color: #a9b9ff;
  text-align: center;
}
.copy b { color: #ffd65a; }`,
    html: `<video src="jeju.mp4" controls muted playsinline></video>
<p class="copy"><b>제주 바다에</b> 바람이 불어요</p>
<script>
  const video = document.querySelector('video');
  const track = video.addTextTrack('subtitles', '한국어', 'ko');
  track.mode = 'showing';
  const words = ['제주 ', '바다에 ', '바람이 ', '불어요'];
  const text = words
    .map((w, i) => '<00:00:0' + (i + 1) + '.000><c>' + w + '</c>')
    .join('');
  track.addCue(new VTTCue(0, 6, text));
</script>`,
    see: ['cue', 'html:track', 'html:video', 'media-pseudo', 'color', 'text-decoration'],
    kw: '노래방 자막 가사 하이라이트 자막 색 바뀌게 한 글자씩 vtt 시간 karaoke 자막 스타일',
    mdn: 'Web/CSS/Reference/Selectors/:past',
  },
  {
    id: 'interest-source', name: ':interest-source · :interest-target', ko: '관심을 보인 짝', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '링크에 마우스를 올리거나 초점을 두어 설명 상자가 열려 있는 동안, 그 링크와 설명 상자를 저마다 골라요. 어느 것의 설명인지 색으로 이어 줘요.',
    pro: 'HTML 의 interestfor 로 이어진 짝에 붙어요. 관심을 보인 쪽이 :interest-source, 그것이 가리키는 쪽이 :interest-target 이에요. :hover 와 달리 키보드 초점으로도 켜지고, 마우스가 설명 상자로 옮겨 가도 이어져요. 켜지고 꺼지기까지의 시간은 interest-delay 로 정해요. 크롬 142부터 되고, 사파리와 파이어폭스는 아직 몰라요. 손가락으로 쓰는 화면을 위한 작은 단추 ::interest-button 은 크롬 149에 들어왔어요.',
    tips: ['예시의 맨 아래 줄은 관심을 보였을 때의 모습을 흉내 낸 그림이에요.', '모르는 브라우저에서는 설명이 안 바뀌어요. 꼭 알아야 할 것은 설명 상자에만 두지 않아요.'],
    code: `a, .copy b, p {
  display: inline-block;
  margin: 0 0 8px;
  padding: 10px 14px;
  border: 2px solid #7b88d9;
}
a { interest-delay: 0.1s; }

/* 가리킨 링크와 그 설명을 같은 색으로 */
a:interest-source {
  background: #ffd65a;
}
p:interest-target {
  background: #ffd65a;
}

/* 흉내 낸 그림 */
.copy * { background: #ffd65a; }`,
    html: `<a href="#jeju" interestfor="jeju">제주</a>
<p id="jeju">비, 우산 챙기기</p><br>
<a href="#seoul" interestfor="seoul">서울</a>
<p id="seoul">맑음, 모자 챙기기</p>
<div class="copy" aria-hidden="true">
  <b>전주</b>
  <p>가리키면 이렇게</p>
</div>`,
    see: ['html:attr-interestfor', 'hover', 'focus-visible', 'popover-open', 'html:attr-popover', 'anchor-name'],
    kw: '툴팁 마우스 올리면 설명 호버 카드 미리보기 interestfor 관심 표시 링크 설명 interest-button',
    mdn: 'Web/CSS/Reference/Selectors/:interest-source',
  },
  {
    id: 'navigation-source', name: ':navigation-source', ko: '이동을 일으킨 링크', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '눌러서 지금 이동을 일으킨 바로 그 링크나 단추를 골라요. 다음 화면이 오는 동안 누른 곳에만 여는 중 표시를 할 수 있어요.',
    pro: '이동이 시작되어 끝날 때까지 그 이동을 일으킨 a, area, 보내기 단추, form 에 붙어요. Navigation API 의 sourceElement 와 같은 요소예요. 화면 전환에도 쓸모가 커요. a:navigation-source img 에 view-transition-name 을 주면 목록에서 누른 사진만 다음 화면의 큰 사진으로 이어져요. 크롬 156(2026년 10월)부터 되고, 사파리와 파이어폭스는 아직 몰라요.',
    tips: ['예시 창은 다른 쪽으로 나가지 않게 막아 둔 곳이라, 누르면 aria-busy 로 1.5초 동안 같은 모습을 내요. 모르는 브라우저의 대신 쓰는 길이기도 해요.', '주소창이나 뒤로 가기로 움직일 때는 누른 요소가 없어서 아무것도 골라지지 않아요.'],
    code: `a {
  display: block;
  width: 200px;
  margin-bottom: 6px;
  padding: 10px 14px;
  background: #dbe1ff;
  color: #16205e;
}

/* 아는 브라우저: 누른 링크만 */
a:navigation-source {
  background: #ffd65a;
}
a:navigation-source::after {
  content: " 여는 중";
}

/* 모르는 브라우저: 스크립트로 표시 */
[aria-busy="true"] {
  background: #ffd65a;
}
[aria-busy="true"]::after {
  content: " 여는 중";
}`,
    html: `<a href="#seoul">서울</a>
<a href="#busan">부산</a>
<a href="#jeju" aria-busy="true">제주</a>
<script>
  const links = document.querySelectorAll('a');
  for (const link of links) {
    link.addEventListener('click', () => {
      for (const other of links) other.removeAttribute('aria-busy');
      link.setAttribute('aria-busy', 'true');
      setTimeout(() => link.removeAttribute('aria-busy'), 1500);
    });
  }
</script>`,
    see: ['active', 'view-transition-name', 'at-view-transition', 'js:navigation-api', 'link', 'target'],
    kw: '누른 링크만 로딩 표시 여는 중 클릭한 링크 페이지 이동 중 스타일 뷰 트랜지션 누른 사진',
    mdn: '',
  },
  {
    id: 'vt-group', name: '::view-transition-group()', ko: '자리를 옮기는 상자', cat: 'pseudo', lv: 3, kind: 'sel', since: 2025,
    easy: '화면 전환에서 옛 자리에서 새 자리로 미끄러져 가는 상자를 골라요. 얼마나 오래, 어떤 빠르기로 갈지, 무엇 위로 지나갈지 정해요.',
    pro: '이름을 붙인 요소마다 하나씩 생겨요. 브라우저가 옛 자리와 크기에서 새 자리와 크기로 가는 움직임(width, height, transform)을 저절로 만들어 여기에 붙여요. 그래서 animation-name 은 두고 시간과 빠르기만 바꾸는 일이 많아요. 여러 상자가 겹칠 때는 z-index 로 차례를 정해요. 크롬 140부터는 view-transition-group 속성으로 상자 안에 상자를 넣을 수 있고, 그 안쪽을 ::view-transition-group-children() 이 담아요.',
    tips: ['animation 줄임말을 쓰면 저절로 만든 이름까지 지워져 자리가 안 움직여요. animation-duration 처럼 하나씩 적어요.', '빠르기에 1 보다 큰 값을 넣으면 살짝 지나쳤다가 돌아와요.'],
    code: `.road {
  display: flex;
  justify-content: space-between;
  width: 270px;
  background: linear-gradient(#7b88d9 0 0)
    50% / 48% 3px no-repeat;
}
.road::after {
  content: "여기로";
  padding: 22px 14px;
  border: 2px dashed #b3400a;
}
.bag {
  padding: 24px 16px;
  background: #ffd65a;
  view-transition-name: bag;
}
.end { flex-direction: row-reverse; }
.end::after { content: "여기서"; }
button { min-height: 40px; }

::view-transition-group(bag) {
  animation-duration: 0.7s;
  animation-timing-function: cubic-bezier(0.3, 1.5, 0.6, 1);
}
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*) { animation: none; }
}`,
    html: `<div class="road"><b class="bag">가방</b></div>
<p><button>옮기기</button></p>
<script>
  const road = document.querySelector('.road');
  const move = () => { road.classList.toggle('end'); };
  document.querySelector('button').addEventListener('click', () => {
    if (document.startViewTransition) document.startViewTransition(move);
    else move();
  });
</script>`,
    see: ['view-transition-pseudo', 'vt-image-pair', 'vt-old', 'vt-new', 'view-transition-name', 'fn-cubic-bezier'],
    kw: '뷰 트랜지션 위치 이동 애니메이션 속도 바꾸기 튕기는 효과 겹치는 순서 z-index 화면 전환 시간',
    mdn: 'Web/CSS/Reference/Selectors/::view-transition-group',
  },
  {
    id: 'vt-image-pair', name: '::view-transition-image-pair()', ko: '옛 그림 새 그림 액자', cat: 'pseudo', lv: 3, kind: 'sel', since: 2025,
    easy: '화면 전환에서 옛 모습과 새 모습을 겹쳐 담는 액자예요. 카드를 뒤집는 효과처럼 두 모습을 한 덩어리로 다룰 때 써요.',
    pro: '::view-transition-group() 바로 안에 있고, 그 안에 old 와 new 가 포개져 있어요. 기본으로 isolation: isolate 가 걸려서, 두 그림이 섞이며 밝아지는 일이 액자 밖의 화면에는 번지지 않아요. group 은 자리 옮기기를 맡고 있으니, 돌리거나 자르는 일은 이 액자에 주면 서로 부딪히지 않아요. 한쪽 모습만 있을 때도 액자는 생겨요.',
    tips: ['카드를 뒤집을 때는 old 를 앞의 절반, new 를 뒤의 절반에만 보이게 해요. 예시처럼 steps(1) 로 가운데에서 바꿔요.', '대개는 old 와 new 만 꾸며도 충분해요. 둘을 함께 움직일 때만 이것을 써요.'],
    code: `.card {
  width: 130px;
  padding: 36px 0;
  background: #ffd65a;
  box-shadow: 14px 14px 0 #7b88d9;
  text-align: center;
  view-transition-name: card;
}
.back { background: #a9b9ff; }
button { min-height: 40px; }

/* 액자를 통째로 한 바퀴 접었다 펴요 */
::view-transition-image-pair(card) {
  animation: flip 0.6s;
}
::view-transition-old(card) { animation: out 0.6s steps(1); }
::view-transition-new(card) { animation: in 0.6s steps(1, start); }

@keyframes flip { 50% { scale: 0 1; } }
@keyframes out { 50%, 100% { opacity: 0; } }
@keyframes in { 0%, 50% { opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  ::view-transition-image-pair(card) { animation: none; }
}`,
    html: `<div class="card">앞: 제주</div>
<p><button>뒤집기</button></p>
<script>
  const card = document.querySelector('.card');
  function turn() {
    const back = card.classList.toggle('back');
    card.textContent = back ? '뒤: 22도' : '앞: 제주';
  }
  document.querySelector('button').addEventListener('click', () => {
    if (document.startViewTransition) document.startViewTransition(turn);
    else turn();
  });
</script>`,
    see: ['view-transition-pseudo', 'vt-group', 'vt-old', 'vt-new', 'isolation', 'fn-steps'],
    kw: '카드 뒤집기 뷰 트랜지션 겹친 그림 두 장 묶음 액자 image pair 플립 효과 화면 전환',
    mdn: 'Web/CSS/Reference/Selectors/::view-transition-image-pair',
  },
  {
    id: 'vt-old', name: '::view-transition-old()', ko: '사라지는 옛 모습', cat: 'pseudo', lv: 3, kind: 'sel', since: 2025,
    easy: '화면이 바뀌기 바로 전의 모습을 골라요. 지운 항목이 툭 떨어지며 사라지게 하는 것처럼, 없어지는 쪽의 움직임을 정해요.',
    pro: '바뀌기 전 모습을 찍어 둔 멈춘 그림이에요. 그래서 안에서 돌던 움직임이나 영상도 멈춰 보여요. DOM 에서 요소를 벌써 지웠어도 이 그림은 남아 있어서, 지워지는 요소에 움직임을 주기 어렵던 일이 쉬워져요. 새 화면에 같은 이름이 없으면 이것만 생기고 :only-child 로 고를 수 있어요. 그냥 두면 0.25초 동안 흐려져요.',
    tips: ['이름은 지우는 항목에만 그때 붙여요. 목록 전체에 같은 이름을 붙이면 전환이 통째로 취소돼요.', '움직임이 끝나면 그림이 원래대로 돌아와 번쩍일 수 있어요. animation-fill-mode: both 를 줘요.'],
    code: `li {
  width: 220px;
  margin-bottom: 6px;
  background: #dbe1ff;
  list-style: none;
}
ul {
  height: 144px;
  padding: 0;
}
button {
  min-height: 40px;
  margin-right: 10px;
}

::view-transition-old(gone) {
  animation: drop 0.5s ease-in both;
}
@keyframes drop {
  to {
    translate: 0 80px;
    rotate: 12deg;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  ::view-transition-old(gone) { animation: none; }
}`,
    html: `<ul>
  <li><button>지우기</button>우산</li>
  <li><button>지우기</button>충전기</li>
  <li><button>지우기</button>물병</li>
</ul>
<script>
  document.querySelector('ul').addEventListener('click', (event) => {
    if (!event.target.matches('button')) return;
    const item = event.target.closest('li');
    item.style.viewTransitionName = 'gone';
    const remove = () => { item.remove(); };
    if (document.startViewTransition) document.startViewTransition(remove);
    else remove();
  });
</script>`,
    see: ['view-transition-pseudo', 'vt-new', 'vt-group', 'only-child', 'view-transition-name', 'js:remove'],
    kw: '삭제 애니메이션 지울 때 사라지는 효과 목록에서 빼기 나가는 화면 이전 화면 뷰 트랜지션 old',
    mdn: 'Web/CSS/Reference/Selectors/::view-transition-old',
  },
  {
    id: 'vt-new', name: '::view-transition-new()', ko: '나타나는 새 모습', cat: 'pseudo', lv: 3, kind: 'sel', since: 2025,
    easy: '화면이 바뀐 뒤의 모습을 골라요. 새로 더한 카드가 커지며 톡 나타나게 하는 것처럼, 들어오는 쪽의 움직임을 정해요.',
    pro: 'old 는 멈춘 그림인데 new 는 살아 있는 화면을 비춰요. 그래서 전환하는 동안에도 안의 움직임이나 영상이 계속 가요. 옛 화면에 같은 이름이 없으면 이것만 생겨요. ::view-transition-new(*):only-child 라고 적으면 새로 나타난 것 모두에 같은 움직임을 줄 수 있어요. 그냥 두면 0.25초 동안 투명에서 또렷해져요.',
    tips: ['화면 전체가 천천히 바뀌는 것이 거슬리면 ::view-transition-new(root) 와 old(root) 의 animation 을 none 으로 꺼요.', '전환이 끝날 때까지 화면이 눌리지 않아요. 0.5초를 넘기지 않게 해요.'],
    code: `.days {
  display: flex;
  gap: 8px;
}
.days b {
  width: 50px;
  padding: 18px 0;
  background: #dbe1ff;
  text-align: center;
}
.days b:last-child:not(:first-child) {
  background: #ffd65a;
  view-transition-name: fresh;
}
button { min-height: 40px; }

::view-transition-new(fresh) {
  animation: pop 0.4s ease-out;
}
@keyframes pop {
  from { scale: 0; }
}
@media (prefers-reduced-motion: reduce) {
  ::view-transition-new(fresh) { animation: none; }
}`,
    html: `<div class="days"><b>1일</b><b>2일</b><b>3일</b></div>
<p><button>하루 더하기</button></p>
<script>
  const days = document.querySelector('.days');
  function add() {
    // 네 칸이 차면 첫날만 남겨요
    if (days.children.length > 3) return days.replaceChildren(days.children[0]);
    const day = document.createElement('b');
    day.textContent = days.children.length + 1 + '일';
    days.append(day);
  }
  document.querySelector('button').addEventListener('click', () => {
    if (document.startViewTransition) document.startViewTransition(add);
    else add();
  });
</script>`,
    see: ['view-transition-pseudo', 'vt-old', 'vt-group', 'only-child', 'at-starting-style', 'js:view-transition'],
    kw: '새로 나타나는 효과 추가 애니메이션 들어오는 화면 등장 다음 화면 카드 더하기 뷰 트랜지션 new',
    mdn: 'Web/CSS/Reference/Selectors/::view-transition-new',
  },
] satisfies CssEntry[]

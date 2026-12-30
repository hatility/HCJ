// 만들기 · 모양: 그림 파일 없이 CSS 로 그리는 도형과 작은 그림
import type { CssEntry } from '../../types'

export default [
  {
    id: 'make-triangle', name: '세모', ko: '잘라서 만든 세모', cat: 'shape', lv: 2, kind: 'make',
    easy: '네모난 상자를 세 점만 남기고 잘라서 세모를 만들어요. 말풍선의 꼬리나 펼침 표시에 써요.',
    pro: 'clip-path 의 polygon() 에 꼭짓점을 가로, 세로 차례로 적어요. 퍼센트라서 상자의 크기를 바꿔도 모양이 그대로예요. 예전에는 너비와 높이를 0 으로 두고 두꺼운 테두리의 한 쪽에만 색을 주는 방법을 많이 썼어요. 잘린 바깥은 눌리지 않고 그림자도 같이 잘려요.',
    tips: ['그림자를 주려면 부모에 filter: drop-shadow() 를 걸어요. 자른 상자의 box-shadow 는 보이지 않아요.', '방향을 바꿀 때는 점을 다시 적는 대신 rotate 로 돌려도 돼요.'],
    html: `<div class="triangle"></div>
<div class="old"></div>`,
    code: `.triangle {
  width: 90px;
  height: 78px;
  background: #3451c6;
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
}

/* 예전 방법: 두꺼운 테두리의 한 쪽만 칠하기 */
.old {
  width: 0;
  margin-top: 16px;
  border: 45px solid transparent;
  border-top-color: #ffd65a;
}`,
    see: ['clip-path', 'fn-basic-shape', 'border', 'make-speech-bubble', 'make-arrow', 'fn-drop-shadow'],
    kw: '삼각형 화살촉 꼬리 triangle 세모 그리기 css 삼각형',
  },
  {
    id: 'make-diamond', name: '마름모', ko: '돌린 네모', cat: 'shape', lv: 2, kind: 'make',
    easy: '네모를 45도 돌려 세운 모양이에요. 조심하라는 표지판처럼 눈에 띄어야 하는 표시에 써요.',
    pro: 'rotate 는 다 그린 상자를 통째로 돌려서 테두리와 둥근 모서리가 그대로 남아요. 대신 자리는 돌리기 전의 네모만큼만 차지해요. 모서리가 한 변의 21%쯤 바깥으로 나가니 그만큼 margin 을 둬요. 안의 글도 같이 기우니 글은 반대로 돌려 세워요. 가로와 세로가 다른 마름모는 clip-path 로 네 변의 가운데 점을 이어요. 이쪽은 상자 안에 꼭 맞지만 테두리가 같이 잘려요.',
    tips: ['네모를 ::before 로 글 뒤에 깔고 그것만 돌려도 돼요. 글은 기울지 않으니 반대로 돌릴 일이 없어요.', '사진을 마름모로 보여 줄 때는 clip-path 를 써요. 상자를 돌리면 사진도 같이 기울어요.'],
    html: `<p class="sign"><b>!</b></p>
<div class="diamond"></div>`,
    code: `.sign,
.diamond {
  display: inline-grid;
  vertical-align: middle;
}

/* 돌린 네모: 테두리와 둥근 모서리가 남아요 */
.sign {
  place-items: center;
  width: 74px;
  aspect-ratio: 1;
  margin: 20px 44px 20px 20px;
  border: 4px solid #1b1d22;
  border-radius: 10px;
  background: #ffd65a;
  font-size: 42px;
  line-height: 1;
  rotate: 45deg;
}
.sign b { rotate: -45deg; }

/* 자른 네모: 가로와 세로가 달라도 돼요 */
.diamond {
  width: 64px;
  height: 112px;
  background: #3451c6;
  clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%);
}`,
    see: ['rotate', 'clip-path', 'fn-basic-shape', 'make-triangle', 'make-hexagon', 'html:svg-polygon'],
    kw: '다이아몬드 마름모꼴 네모 돌리기 45도 기울인 네모 표지판 rhombus diamond',
  },
  {
    id: 'make-hexagon', name: '여섯모꼴', ko: '벌집의 한 칸', cat: 'shape', lv: 2, kind: 'make',
    easy: '상자의 네 모서리를 비스듬히 잘라 벌집의 한 칸처럼 만들어요. 빈틈없이 이어 붙일 수 있어서 딱지나 그림 목록에 어울려요.',
    pro: 'polygon() 에 꼭짓점 여섯 개를 적어요. 위아래가 뾰족한 꼴은 가로가 세로의 0.866배일 때 여섯 변의 길이가 같아요. 그 비율을 aspect-ratio 로 묶어 둬요. border 는 모양을 따라가지 않고 네모난 채로 잘려요. 그래서 조금 작은 여섯모꼴을 ::before 로 한 겹 더 깔아 테두리처럼 보이게 했어요. clip-path: inherit 이라 점을 다시 적지 않아도 돼요.',
    tips: ['양옆이 뾰족한 꼴은 점마다 가로와 세로를 맞바꾸고 비율을 1.155 로 적어요.', '벌집처럼 이으려면 아랫줄을 반 칸 옆으로 밀고, 높이의 4분의 1만큼 끌어 올려요.'],
    html: `<p class="hexagon">눈<b>-3도</b></p>`,
    code: `.hexagon {
  position: relative;
  display: grid;
  place-content: center;
  width: 110px;
  aspect-ratio: 0.866;
  margin: 0;
  background: #3451c6;
  color: #16205e;
  text-align: center;
  clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%);
}
.hexagon b {
  font-size: 26px;
  line-height: 1.2;
}

/* 안쪽 한 겹. 위아래를 1px 더 줄여야 여섯 변의 두께가 같아요 */
.hexagon::before {
  content: '';
  position: absolute;
  inset: 7px 6px;
  z-index: -1;
  background: #dbe1ff;
  clip-path: inherit;
}`,
    see: ['clip-path', 'fn-basic-shape', 'aspect-ratio', 'make-diamond', 'make-star', 'html:svg-polygon'],
    kw: '육각형 벌집 육각 배지 헥사곤 hexagon 눈 결정 테두리 있는 육각형',
  },
  {
    id: 'make-star', name: '별', ko: '점 열 개를 이은 별', cat: 'shape', lv: 2, kind: 'make',
    easy: '뾰족한 점 다섯과 오목한 점 다섯을 번갈아 이으면 별이 돼요. 별점이나 즐겨찾기 표시에 써요.',
    pro: '점은 맨 위에서 시작해 시계 방향으로 적어요. 반듯한 별은 가운데에서 오목한 점까지가 뾰족한 점까지의 38%쯤이에요. 이 값을 키우면 통통한 별이 돼요. 배경을 칠한 다음에 자르는 것이라, 그라디언트를 50% 에서 뚝 끊으면 반만 찬 별이 돼요. aspect-ratio: 1.05 는 반듯한 별의 가로와 세로 비율이에요.',
    tips: ['별점을 고르게 하려면 그림 대신 라디오 단추로 만들어요. 그래야 키보드로도 골라요.', 'polygon() 의 꼭짓점을 둥글리는 round 는 아직 크롬(150 판부터)만 알아들어요. 둥근 별은 SVG 로 그려요.'],
    html: `<div class="star"></div>
<div class="star half"></div>`,
    code: `.star {
  display: inline-block;
  width: 110px;
  aspect-ratio: 1.05;
  background: #ffc233;
  clip-path: polygon(
    50% 0, 62% 38%, 100% 38%, 69% 62%, 81% 100%,
    50% 76%, 19% 100%, 31% 62%, 0 38%, 38% 38%
  );
}
.half { background: linear-gradient(90deg, #ffc233 50%, #d5d9e0 0); }`,
    see: ['clip-path', 'fn-basic-shape', 'fn-linear-gradient', 'make-rating', 'make-burst', 'html:char-star'],
    kw: '별 모양 별점 별표 오각별 반쪽 별 즐겨찾기 star rating 별 그리기',
  },
  {
    id: 'make-heart', name: '하트', ko: '위가 둥근 막대 둘', cat: 'shape', lv: 2, kind: 'make',
    easy: '위쪽이 둥근 막대 둘을 양쪽으로 45도씩 기울여 겹치면 하트가 돼요. 좋아요나 찜 표시에 써요.',
    pro: '막대 둘은 ::before 와 ::after 이고, 아래쪽의 안쪽 모서리를 축으로 돌려요. 그 축이 하트의 뾰족한 끝이에요. 막대의 가로와 세로가 2 대 3 이면 겹친 곳이 정사각형이 되고, 위에 반원 둘이 남아 하트가 딱 맞아요. 58.6% 와 1.094 는 하트가 상자에 꼭 차도록 셈한 값이에요. 그래서 .heart 의 너비만 바꾸면 통째로 커져요. shape() 로 곡선을 직접 그릴 수도 있지만, 파이어폭스는 148 판(2026년 2월)부터 돼요.',
    tips: ['반투명한 색을 주면 겹친 네모만 진해져요. 색은 그대로 두고 .heart 에 opacity 를 줘요.', '누르면 켜지는 찜 단추는 색만 바꾸지 말고 aria-pressed 도 같이 바꿔요.'],
    html: `<div class="heart"></div>`,
    code: `.heart {
  position: relative;
  width: 130px;
  aspect-ratio: 1.094;
}
.heart::before,
.heart::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 58.6%;
  aspect-ratio: 2 / 3;
  border-radius: 999px 999px 0 0;
  background: #d9304f;
  transform-origin: 0 100%;
  rotate: -45deg;
}
.heart::after {
  right: 50%;
  left: auto;
  transform-origin: 100% 100%;
  rotate: 45deg;
}`,
    see: ['before', 'transform-origin', 'rotate', 'fn-shape', 'make-heartbeat', 'html:char-heart'],
    kw: '하트 모양 좋아요 찜 사랑 하트 그리기 heart like',
  },
  {
    id: 'make-half-circle', name: '반원', ko: '반원과 무지개', cat: 'shape', lv: 2, kind: 'make',
    easy: '가로가 세로의 두 배인 상자에서 위쪽 두 모서리를 끝까지 둥글리면 반원이에요. 둥근 문이나 해돋이에 쓰고, 색 고리로 채우면 무지개가 돼요.',
    pro: 'aspect-ratio: 2 로 비율을 묶고 위쪽 두 모서리에 아주 큰 반지름을 줘요. 반지름을 더한 길이가 변보다 길면 브라우저가 같은 비율로 줄여서, 꼭 너비의 반이 돼요. 50% 로 적으면 세로 반지름이 높이의 반이라 납작한 지붕이 돼요. 무지개는 가운데를 바닥(at bottom)에 둔 radial-gradient() 예요. 색마다 시작과 끝을 적어 고리로 만들고, 안쪽 44% 는 비워요.',
    tips: ['왼쪽 반원은 aspect-ratio: 1 / 2 와 border-radius: 999px 0 0 999px 로 적어요.', '색과 색 사이를 1% 띄워 두면 그 사이가 살짝 섞여서 경계가 톱니처럼 보이지 않아요.'],
    html: `<div class="half"></div>
<div class="half rainbow"></div>`,
    code: `.half {
  width: 150px;
  aspect-ratio: 2;
  margin-bottom: 14px;
  border-radius: 999px 999px 0 0;
  background: #3451c6;
}
.rainbow {
  background: radial-gradient(
    circle farthest-side at bottom,
    transparent 44%, #8457d1 45% 52%, #3451c6 53% 60%, #3f9ae0 61% 68%,
    #3fae6a 69% 76%, #ffd65a 77% 84%, #f7963a 85% 92%, #e5484d 93%
  );
}`,
    see: ['border-radius', 'border-radius-corners', 'aspect-ratio', 'fn-radial-gradient', 'make-pie', 'make-umbrella'],
    kw: '반쪽 동그라미 반달 모양 무지개 아치 둥근 지붕 semicircle half circle rainbow',
  },
  {
    id: 'make-pie', name: '부채꼴', ko: '떨어져 나온 한 조각', cat: 'shape', lv: 2, kind: 'make',
    easy: '동그라미를 시곗바늘이 도는 만큼만 칠하면 부채꼴이 돼요. 전체에서 한 부분이 얼마나 되는지 보여 줄 때 써요.',
    pro: 'conic-gradient() 는 12시에서 시작해 시계 방향으로 칠해요. 25% 까지만 칠하고 나머지를 transparent 로 비우면 조각 하나가 남아요. 뒤의 위치를 0 으로 적으면 앞 색이 끝난 곳으로 맞춰져서 경계가 또렷해요. 남은 동그라미와 조각은 서로 반대쪽을 비운 두 겹이에요. 조각은 제 한가운데가 향하는 쪽으로 비켜 놓아요. 25% 의 한가운데는 45도라서 오른쪽과 위로 똑같이 8px 씩 옮겼어요.',
    tips: ['비스듬한 경계가 톱니처럼 보이면 색 30%, transparent 30.5% 처럼 조금 띄워 섞어요.', '값이 담긴 그림이라 role="img" 와 aria-label 로 무엇이 몇 %인지 알려 줘요.', '고대비 테마에서는 그라디언트로 칠한 그림이 통째로 사라져요. forced-color-adjust: none 이 그것을 막아요.'],
    html: `<div class="pie" role="img" aria-label="여행 경비의 25%가 밥값"></div>`,
    code: `.pie {
  position: relative;
  width: 112px;
  aspect-ratio: 1;
  forced-color-adjust: none;
}
.pie::before,
.pie::after {
  content: '';
  position: absolute;
  inset: 8px 8px 0 0;
  border-radius: 50%;
  background: conic-gradient(transparent 25%, #3451c6 0);
}

/* 떨어져 나온 조각은 오른쪽 위로 8px 비켜 놓아요 */
.pie::after {
  inset: 0 0 8px 8px;
  background: conic-gradient(#ffc233 25%, transparent 0);
}`,
    see: ['fn-conic-gradient', 'mq-forced-colors', 'make-donut', 'make-ring-progress', 'html:role-img', 'js:make-bar-chart'],
    kw: '파이 차트 원그래프 조각 피자 조각 부채꼴 그리기 원형 그래프 pie chart 비율',
  },
  {
    id: 'make-donut', name: '도넛', ko: '가운데를 뚫은 원그래프', cat: 'shape', lv: 2, kind: 'make', since: 2023,
    easy: '원그래프의 가운데를 뚫어 고리로 만든 모양이에요. 빈 가운데에 가장 중요한 숫자를 크게 적을 수 있어요.',
    pro: '흰 동그라미를 덮는 대신 mask 로 정말 뚫어서, 뒤에 무엇이 있든 비쳐 보여요. 가리개는 투명한 곳을 지우고 불투명한 곳만 남겨요. closest-side 를 적어야 100% 가 동그라미의 가장자리와 맞아요. 빼면 100% 가 네모의 모서리까지라 구멍이 더 커져요. mask 는 안에 든 것도 같이 지우니, 글은 도넛 밖에 두고 같은 그리드 칸에 겹쳐 놓아요.',
    tips: ['transparent 62%, #000 64% 처럼 2% 띄워야 구멍의 가장자리가 매끈해요.', '2023년 12월(크롬 120) 전의 크롬까지 챙기려면 같은 값을 -webkit-mask 로도 적어요.'],
    html: `<figure class="chart">
  <div class="donut"></div>
  <figcaption>맑은 날<b>60%</b></figcaption>
</figure>`,
    code: `.chart {
  display: grid;
  place-items: center;
  width: 132px;
  margin: 0;
}
.chart > * { grid-area: 1 / 1; }
.donut {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: conic-gradient(
    #ffc233 60%, #9aa5e8 60.5% 85%, #3451c6 85.5%
  );
  mask: radial-gradient(closest-side, transparent 62%, #000 64%);
}
.chart figcaption {
  font-size: 13px;
  line-height: 1.2;
  text-align: center;
}
.chart b {
  display: block;
  font-size: 26px;
}`,
    see: ['mask', 'fn-conic-gradient', 'fn-radial-gradient', 'make-pie', 'make-ring-progress', 'html:figcaption'],
    kw: '도넛 차트 고리 그래프 반지 모양 구멍 뚫기 가운데 숫자 원형 통계 donut chart ring',
  },
  {
    id: 'make-arrow', name: '화살표', ko: '막대 끝에 붙인 세모', cat: 'shape', lv: 2, kind: 'make',
    easy: '막대 끝에 세모를 붙인 모양이에요. 길 안내판처럼 어느 쪽인지 알려 줄 때 써요. 글이 길어지면 막대만 늘어나요.',
    pro: 'polygon() 에 꼭짓점 일곱 개를 적어요. 모두 퍼센트로 적으면 글이 길 때 화살촉까지 옆으로 늘어나요. 그래서 화살촉이 시작하는 곳은 calc(100% - var(--head)) 로 적었어요. 오른쪽 끝에서 잰 길이라 글이 길어져도 그대로예요. 세로는 퍼센트라서 막대는 늘 높이의 60% 예요. 오른쪽 padding 에도 --head 를 더해야 글이 화살촉 안으로 들어가지 않아요.',
    tips: ['왼쪽 화살표를 scale: -1 1 로 만들면 글까지 뒤집혀요. 점의 가로 위치를 왼쪽 끝에서 다시 재요.', '글 속의 작은 화살표는 &rarr; 같은 글자나 SVG 가 더 간단해요.'],
    html: `<p class="arrow">바다</p>
<p class="arrow">제주 공항 3km</p>`,
    code: `.arrow {
  --head: 34px;
  width: max-content;
  margin: 0 0 12px;
  padding: 22px calc(var(--head) + 6px) 22px 18px;
  background: #4f7a5a;
  color: #fff;
  font-weight: 700;
  line-height: 1;
  clip-path: polygon(
    0 20%, calc(100% - var(--head)) 20%, calc(100% - var(--head)) 0,
    100% 50%,
    calc(100% - var(--head)) 100%, calc(100% - var(--head)) 80%, 0 80%
  );
}`,
    see: ['clip-path', 'fn-calc', 'fn-var', 'make-triangle', 'make-btn-arrow', 'html:char-arrow'],
    kw: '화살표 모양 이정표 안내판 방향 표시 오른쪽 화살촉 arrow 길 안내',
  },
  {
    id: 'make-speech-bubble', name: '말풍선', ko: '꼬리 달린 상자', cat: 'shape', lv: 2, kind: 'make',
    easy: '둥근 상자 아래에 작은 세모를 붙이면 누가 말하는 것처럼 보여요. 채팅이나 도움말, 지도 위의 설명에 써요.',
    pro: '꼬리는 ::after 로 만든 네모를 세모로 자른 거예요. 말풍선에 position: relative 를 줘야 꼬리가 말풍선을 기준으로 붙어요. background: inherit 이라 색은 한 곳에서만 정해요. 그림자를 box-shadow 로 주면 몸통에만 생겨요. filter: drop-shadow() 는 그려진 모양 전체를 따라가서 꼬리까지 하나로 이어져요.',
    tips: ['꼬리를 몸통에 1px 겹쳐 둬요. 높이가 소수점으로 떨어질 때 둘 사이에 실금이 보이지 않아요.', '테두리만 있는 말풍선은 테두리색 세모 위에 배경색 세모를 조금 작게 겹쳐서 만들어요.'],
    html: `<p class="bubble">내일은 비가 와요.<br>우산을 챙겨요.</p>`,
    code: `.bubble {
  position: relative;
  width: max-content;
  margin: 0 8px 26px;
  padding: 14px 20px;
  border-radius: 18px;
  background: #3451c6;
  color: #fff;
  filter: drop-shadow(0 4px 6px rgb(16 24 40 / 0.25));
}
.bubble::after {
  content: '';
  position: absolute;
  top: calc(100% - 1px);
  left: 28px;
  width: 24px;
  height: 18px;
  background: inherit;
  clip-path: polygon(0 0, 100% 0, 0 100%);
}`,
    see: ['before', 'position-absolute', 'fn-drop-shadow', 'make-triangle', 'make-chat', 'vs-box-drop-shadow'],
    kw: '말풍선 만들기 말풍선 꼬리 채팅 툴팁 도움말 대화 상자 speech bubble tooltip',
  },
  {
    id: 'make-ribbon', name: '리본 띠', ko: '꼬리가 접힌 띠', cat: 'shape', lv: 3, kind: 'make',
    easy: '가운데 띠 뒤로 꼬리가 접혀 들어간 리본이에요. 제목이나 축하하는 말을 돋보이게 할 때 써요.',
    pro: '띠 두 장을 글 뒤에 겹쳤어요. 앞 띠는 ::after 예요. 뒤 띠는 ::before 이고, 10px 내리고 양옆으로 32px 씩 늘였어요. 뒤 띠의 양 끝을 세모로 파고 아래쪽을 비스듬히 깎으면 접혀 들어간 것처럼 보여요. 둘 다 z-index: -1 로 글 뒤에 보내요. 이때 .ribbon 에 isolation: isolate 가 있어야 해요. 없으면 부모에 배경색이 있을 때 띠가 그 뒤로 숨어 버려요.',
    tips: ['꼬리는 앞 띠보다 어두운 색으로 칠해요. 같은 색이면 접힌 것이 아니라 붙은 것처럼 보여요.', '꼬리 없이 양 끝만 파인 띠는 요소 하나에 clip-path 만 걸어도 돼요. 글 옆에 padding 을 넉넉히 둬요.'],
    html: `<p class="ribbon">나의 여행 기록</p>`,
    code: `.ribbon {
  position: relative;
  isolation: isolate;
  width: max-content;
  margin: 4px 34px 18px;
  padding: 10px 24px;
  color: #fff;
  font-size: 18px;
  font-weight: 700;
}
.ribbon::before,
.ribbon::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: #b3400a;
}

/* 뒤 띠. 앞 띠보다 10px 낮고 양옆으로 32px 길어요 */
.ribbon::before {
  inset: 10px -32px -10px;
  background: #7d2c06;
  clip-path: polygon(
    0 0, 100% 0, calc(100% - 13px) 50%, 100% 100%,
    calc(100% - 32px) 100%, calc(100% - 46px) calc(100% - 10px),
    46px calc(100% - 10px), 32px 100%, 0 100%, 13px 50%
  );
}`,
    see: ['clip-path', 'isolation', 'before', 'make-corner-ribbon', 'make-price-tag', 'idea-stacking-context'],
    kw: '리본 배너 제목 띠 접힌 리본 축하 상장 ribbon banner 리본 모양 제목 꾸미기',
  },
  {
    id: 'make-corner-ribbon', name: '모서리 띠', ko: '귀퉁이에 비스듬한 띠', cat: 'shape', lv: 2, kind: 'make',
    easy: '카드 귀퉁이를 비스듬히 지나가는 띠예요. 새 글이나 할인처럼 먼저 눈에 띄어야 하는 표시에 써요.',
    pro: '카드에 position: relative 와 overflow: hidden 을 같이 줘요. 앞의 것은 띠가 카드를 기준으로 붙게 해요. 뒤의 것은 카드 밖으로 나간 띠의 양 끝을 잘라요. 띠는 right 를 음수로 줘서 가운데가 귀퉁이 가까이 오게 하고, 그 자리에서 45도 돌려요. 길이가 모자라면 끝의 네모난 모서리가 카드 안에 보여요. 띠를 넉넉히 길게 잡아요.',
    tips: ['짧은 말만 담아요. 눈에 보이는 길이가 띠의 3분의 2쯤이라 여섯 글자만 돼도 끝이 잘려요.', 'overflow: hidden 은 카드 안 링크의 초점 테두리도 잘라요. outline-offset 을 음수로 줘서 안쪽에 그려요.'],
    html: `<article class="card">
  <b class="new">새 글</b>
  <img src="mountain.svg" alt="산 위로 해가 뜬 그림">
  <h3>제주 여행</h3>
</article>`,
    code: `.card {
  position: relative;
  width: 190px;
  overflow: hidden;
  border: 1px solid #d5d9e0;
  border-radius: 14px;
}
.card img {
  display: block;
  width: 100%;
  height: 92px;
  object-fit: cover;
}
.card h3 {
  margin: 0;
  padding: 8px 14px;
  font-size: 16px;
}
.new {
  position: absolute;
  top: 18px;
  right: -32px;
  width: 124px;
  background: #b3400a;
  color: #fff;
  font-size: 14px;
  text-align: center;
  rotate: 45deg;
}`,
    see: ['overflow', 'rotate', 'position-absolute', 'make-ribbon', 'make-badge', 'make-card'],
    kw: '모서리 리본 새 글 표시 할인 띠 귀퉁이 대각선 띠 신상품 딱지 corner ribbon',
  },
  {
    id: 'make-ticket', name: '표', ko: '양옆이 파인 종이 표', cat: 'shape', lv: 3, kind: 'make',
    easy: '양옆이 동그랗게 파인 종이 표예요. 비행기나 공연 예약, 할인권 화면에 써요.',
    pro: '배경을 반쪽씩 둘로 나누고, 저마다 바깥쪽 변에 투명한 동그라미를 둬요. radial-gradient() 하나에는 구멍이 하나뿐이라 둘이 필요해요. 배경을 비운 것이라 구멍으로 뒤가 비쳐요. 아래 칸은 37px, 점선은 2px 이에요. 그래서 점선의 한가운데는 늘 아래에서 38px 이고, 구멍도 calc(100% - 38px) 에 뚫었어요. 위의 글이 길어져도 점선과 구멍이 어긋나지 않아요.',
    tips: ['배경 둘은 51% 로 조금 겹쳐요. 50% 로 나누면 너비에 따라 가운데에 세로 실금이 보여요.', '그림자는 filter: drop-shadow() 로 줘요. box-shadow 는 구멍을 모르고 네모난 채로 생겨요.', '인쇄할 때는 브라우저가 노란 바탕을 빼고 찍어요. print-color-adjust: exact 를 적으면 색까지 찍혀요.'],
    html: `<div class="ticket">
  <p>서울에서 제주까지<b>12월 24일 09:20</b></p>
  <small>자리 12A</small>
</div>`,
    code: `.ticket {
  --y: calc(100% - 38px);
  --hole: transparent 10px, #ffd65a 11px;
  width: 200px;
  border-radius: 10px;
  background:
    radial-gradient(circle at 0 var(--y), var(--hole)) left / 51% no-repeat,
    radial-gradient(circle at 100% var(--y), var(--hole)) right / 51% no-repeat;
  filter: drop-shadow(0 3px 5px rgb(16 24 40 / 0.25));
}
.ticket p {
  margin: 0 18px;
  padding: 12px 0;
  border-bottom: 2px dashed #a37a10;
  line-height: 1.5;
}
.ticket b {
  display: block;
  font-size: 20px;
}
.ticket small {
  display: block;
  padding: 0 18px;
  line-height: 37px;
}`,
    see: ['fn-radial-gradient', 'background-size', 'fn-drop-shadow', 'print-color-adjust', 'make-price-tag', 'html:make-boarding-pass'],
    kw: '티켓 입장권 승차권 쿠폰 할인권 절취선 구멍 뚫린 카드 ticket coupon',
  },
  {
    id: 'make-corner-fold', name: '접힌 종이', ko: '귀퉁이가 접힌 메모지', cat: 'shape', lv: 2, kind: 'make',
    easy: '종이 한 귀퉁이를 접어 올린 것처럼 보이게 해요. 메모지나 안내 글을 꾸밀 때 써요.',
    pro: '오른쪽 아래 모서리를 clip-path 로 비스듬히 자르고, 그 자리에 어두운 네모를 붙여요. 네모도 같은 선에서 반이 잘려서 접힌 세모처럼 보여요. 흰 세모로 덮는 방법과 달리 정말로 자른 것이라, 뒤에 무슨 색이 와도 괜찮아요. 접힌 크기는 --fold 하나로 정해요. 아래쪽 padding 도 같은 값이라 글이 접힌 곳 밑으로 들어가지 않아요.',
    tips: ['접힌 면은 종이보다 어둡게 칠하고 그림자는 종이 안쪽으로 줘요. 그래야 위로 올라온 것처럼 보여요.', '다른 귀퉁이를 접을 때는 자르는 점 두 개, ::after 의 자리, 둥근 모서리를 함께 옮겨요.'],
    html: `<p class="memo"><b>준비물</b>우산, 충전기, 물병</p>`,
    code: `.memo {
  --fold: 32px;
  position: relative;
  box-sizing: border-box;
  width: 170px;
  min-height: 112px;
  margin: 0;
  padding: 14px 18px var(--fold);
  background: #ffe58f;
  clip-path: polygon(
    0 0, 100% 0, 100% calc(100% - var(--fold)),
    calc(100% - var(--fold)) 100%, 0 100%
  );
}
.memo b { display: block; }
.memo::after {
  content: '';
  position: absolute;
  right: 0;
  bottom: 0;
  width: var(--fold);
  aspect-ratio: 1;
  border-radius: 8px 0 0;
  background: #f0c23a;
  box-shadow: -2px -2px 6px rgb(120 80 0 / 0.35);
}`,
    see: ['clip-path', 'fn-var', 'before', 'make-ticket', 'make-torn-paper', 'make-ruled-paper'],
    kw: '접힌 모서리 메모지 포스트잇 종이 접기 귀퉁이 책갈피 쪽지 folded corner',
  },
  {
    id: 'make-burst', name: '톱니 딱지', ko: '뾰족한 끝이 열두 개', cat: 'shape', lv: 2, kind: 'make',
    easy: '가장자리가 톱니처럼 뾰족한 동그란 딱지예요. 값을 깎아 주거나 눈길을 끌어야 할 때 붙여요.',
    pro: '같은 네모 셋을 30도씩 돌려 겹치면 뾰족한 끝이 열두 개가 돼요. 네모는 90도마다 같은 모양이라 30도와 60도만 더하면 고르게 나뉘어요. polygon() 으로 그리려면 점을 스물네 개 적어야 해요. 두 장은 ::before 와 ::after 이고 z-index: -1 로 글 뒤에 놓아요. rotate 를 준 요소는 쌓임 맥락을 만들어서, 두 장이 딱지 밖의 배경 뒤로는 내려가지 않아요. 딱지를 기울이지 않을 때는 isolation: isolate 를 대신 적어요.',
    tips: ['::after 를 지우고 ::before 만 45도로 돌리면 끝이 여덟 개인 별 딱지가 돼요.', '값이나 기한처럼 중요한 말은 본문에도 적어요. 딱지는 광고로 보고 지나치기 쉬워요.'],
    html: `<p class="burst">지금만<b>30%</b></p>`,
    code: `.burst {
  position: relative;
  display: grid;
  place-content: center;
  width: 88px;
  aspect-ratio: 1;
  margin: 22px;
  background: #b3400a;
  color: #fff;
  line-height: 1.2;
  text-align: center;
  rotate: -12deg;
}
.burst::before,
.burst::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: inherit;
  rotate: 30deg;
}
.burst::after { rotate: 60deg; }
.burst b { font-size: 30px; }`,
    see: ['rotate', 'isolation', 'idea-stacking-context', 'make-star', 'make-corner-ribbon', 'make-price-tag'],
    kw: '별 딱지 할인 스티커 톱니 모양 세일 배지 폭발 모양 starburst sale badge',
  },
  {
    id: 'make-map-pin', name: '지도 핀', ko: '지도에 꽂는 자리 표시', cat: 'shape', lv: 3, kind: 'make',
    easy: '물방울을 뒤집은 모양으로 지도의 한 곳을 짚어요. 찾아오는 길이나 여행 지도에 써요.',
    pro: '왼쪽 아래만 빼고 둥글린 네모를 시계 반대 방향으로 45도 돌리면 뾰족한 끝이 아래로 와요. 중요한 것은 그 끝이 정확한 자리에 닿는 거예요. top 과 left 로는 상자의 왼쪽 위가 맞춰지니 translate 로 한 번 더 옮겨요. 돌린 네모의 끝은 가운데에서 한 변의 71%쯤 떨어져 있어요. 그래서 세로로는 50% 에 71% 를 더한 121% 만큼 올려요. 핀의 크기를 바꿔도 끝은 그 자리를 짚어요.',
    tips: ['translate 속성은 rotate 와 함께 적어도 기울지 않은 방향으로 옮겨요. 적은 차례와도 상관없어요.', '누를 수 있는 핀은 button 으로 만들고, 그곳의 이름을 aria-label 로 적어요.'],
    html: `<div class="map" role="img" aria-label="숙소 자리를 표시한 지도">
  <span class="pin"></span>
</div>`,
    code: `.map {
  position: relative;
  width: 200px;
  height: 112px;
  border-radius: 14px;
  background:
    linear-gradient(#fff 0 0) 0 70% / 100% 12px no-repeat,
    linear-gradient(#fff 0 0) 72% 0 / 12px 100% no-repeat,
    #cfe3c8;
}

/* 핀의 끝이 지도의 가로 45%, 세로 68% 를 짚어요 */
.pin {
  position: absolute;
  top: 68%;
  left: 45%;
  width: 56px;
  aspect-ratio: 1;
  border-radius: 50% 50% 50% 0;
  background: #d9304f;
  translate: -50% -121%;
  rotate: -45deg;
}
.pin::after {
  content: '';
  position: absolute;
  inset: 30%;
  border-radius: 50%;
  background: #fff;
}`,
    see: ['border-radius', 'rotate', 'translate', 'position-absolute', 'make-raindrop', 'make-ripple-ring'],
    kw: '위치 표시 마커 장소 핀 찾아오는 길 지도 마커 여기 map pin marker location',
  },
  {
    id: 'make-raindrop', name: '물방울', ko: '한 귀만 뾰족한 동그라미', cat: 'shape', lv: 2, kind: 'make',
    easy: '동그라미에서 한 귀만 뾰족하게 남긴 모양이에요. 비 소식이나 습도, 물의 양을 나타낼 때 써요.',
    pro: 'border-radius 는 왼쪽 위부터 시계 방향으로 적어요. 첫 값만 0 으로 두면 왼쪽 위가 뾰족해지고, 45도 돌리면 그 끝이 위로 와요. 돌리기와 늘이기를 transform 한 줄에 적은 것은 차례 때문이에요. transform 은 뒤에 적은 것부터 들어가서, 먼저 돌린 다음 세로로 늘여요. rotate 와 scale 속성으로 나눠 적으면 늘이기가 먼저라 물방울이 비스듬히 찌그러져요.',
    tips: ['배경의 그라디언트도 함께 돌아요. 위에서 아래로 진해지게 하려면 180deg 대신 135deg 로 적어요.', '돌리고 늘여도 차지하는 자리는 그대로예요. 뾰족한 끝이 나갈 만큼 바깥 상자에 padding 을 둬요.'],
    html: `<div class="rain">
  <span class="drop"></span>
  <span class="drop small"></span>
</div>`,
    code: `.rain {
  display: flex;
  align-items: center;
  gap: 28px;
  padding: 26px 8px 8px;
}
.drop {
  width: 80px;
  aspect-ratio: 1;
  border-radius: 0 50% 50% 50%;
  background: linear-gradient(135deg, #a9c4ff, #3451c6);
  transform: scaleY(1.15) rotate(45deg);
}
.small { width: 42px; }`,
    see: ['border-radius', 'fn-transform', 'rotate', 'make-map-pin', 'make-rain', 'html:char-weather'],
    kw: '물방울 모양 빗방울 눈물 습도 비 표시 물 한 방울 water drop teardrop',
  },
  {
    id: 'make-cloud', name: '구름', ko: '동그라미를 얹은 알약', cat: 'shape', lv: 2, kind: 'make',
    easy: '옆으로 긴 알약 위에 크고 작은 동그라미를 얹으면 구름이 돼요. 흐린 날씨 표시나 하늘 배경에 써요.',
    pro: '알약은 .cloud 자신이고 동그라미 둘은 ::before 와 ::after 예요. 두 동그라미의 bottom 을 같게 두고 크기만 다르게 하면 봉우리의 높이가 달라져요. 아래쪽이 알약 속에 넉넉히 묻혀야 사이가 벌어지지 않아요. 동그라미의 배경은 inherit 이라 .cloud 의 색 하나만 바꾸면 먹구름도 돼요.',
    tips: ['동그라미를 box-shadow 로 찍어 낼 수도 있어요. 그런데 파이어폭스에서는 겹친 자리에 실금이 보일 수 있어요.', '구름을 흘러가게 할 때는 left 대신 translate 를 바꿔요. 자리를 다시 셈하지 않아서 부드러워요.'],
    html: `<div class="cloud"></div>`,
    code: `body { background: #8db4f2; }
.cloud {
  position: relative;
  width: 150px;
  height: 54px;
  margin-top: 46px;
  border-radius: 999px;
  background: #fff;
}
.cloud::before,
.cloud::after {
  content: '';
  position: absolute;
  bottom: 14px;
  left: 24px;
  width: 72px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: inherit;
}
.cloud::after {
  left: 76px;
  width: 52px;
}`,
    see: ['border-radius', 'before', 'box-shadow', 'make-sun', 'make-float', 'make-rain'],
    kw: '구름 모양 흐림 하늘 날씨 아이콘 뭉게구름 구름 그리기 cloud',
  },
  {
    id: 'make-sun', name: '해', ko: '빛살이 둘러싼 동그라미', cat: 'shape', lv: 3, kind: 'make', since: 2023,
    easy: '동그라미 둘레를 빛살이 빙 둘러싼 모양이에요. 맑은 날씨 표시나 밝은 화면으로 바꾸는 단추에 써요.',
    pro: 'repeating-conic-gradient() 로 30도마다 빛살을 하나씩, 모두 열두 개를 칠해요. 그대로 두면 빛살이 가운데까지 이어져서 부채처럼 보여요. 그래서 mask 로 안쪽 68% 를 지우고 바깥 고리만 남겼어요. from -6deg 는 첫 빛살의 한가운데를 12시에 맞추려는 거예요. 빛살의 폭이 12도라 그 반만큼 당겼어요.',
    tips: ['빛살의 간격은 360도가 나누어떨어지는 값으로 정해요. 30도면 열두 개, 45도면 여덟 개예요.', '빛살만 돌리고 싶으면 ::before 에만 움직임을 걸어요. 움직임을 줄인 사람에게는 멈춰 둬요.'],
    html: `<div class="sun"></div>`,
    code: `.sun {
  position: relative;
  width: 120px;
  aspect-ratio: 1;
}
.sun::before,
.sun::after {
  content: '';
  position: absolute;
  border-radius: 50%;
}

/* 가운데 동그라미 */
.sun::after {
  inset: 24%;
  background: #ffb52e;
}

/* 빛살 */
.sun::before {
  inset: 0;
  background: repeating-conic-gradient(
    from -6deg, #ffb52e 0 12deg, transparent 13deg 29deg, #ffb52e 30deg
  );
  mask: radial-gradient(closest-side, transparent 68%, #000 70%);
}`,
    see: ['fn-conic-gradient', 'fn-repeating-gradient', 'mask', 'make-sunburst', 'make-sun-rise', 'make-cloud'],
    kw: '해 모양 태양 햇살 맑음 빛살 햇빛 날씨 아이콘 밝은 화면 sun',
  },
  {
    id: 'make-moon', name: '초승달', ko: '안쪽 그림자로 그린 달', cat: 'shape', lv: 2, kind: 'make',
    easy: '동그라미의 한쪽만 칠해서 초승달을 만들어요. 밤 날씨 표시나 어두운 화면으로 바꾸는 단추에 써요.',
    pro: '동그라미는 비워 두고 box-shadow 의 inset 그림자만 줘요. 가로 값을 음수로 적으면 그림자가 왼쪽으로 밀리면서 오른쪽 가장자리만 칠해져요. 흐림을 0 으로 둬서 경계가 또렷해요. 달의 나머지는 정말로 비어 있어요. 그래서 뒤의 별이나 하늘이 그대로 비쳐요. 배경색 동그라미로 덮는 방법은 하늘색이 바뀌면 덮은 자리가 드러나요.',
    tips: ['북반구에서는 오른쪽이 밝으면 초승달이고 왼쪽이 밝으면 그믐달이에요. 가로 값의 부호를 바꾸면 그믐달이 돼요.', '가로 값이 0 에서 멀어질수록 달이 차올라요. 세로 값은 달이 기운 정도예요.'],
    html: `<div class="moon"></div>`,
    code: `body { background: #1f2a5c; }
.moon {
  width: 112px;
  aspect-ratio: 1;
  border-radius: 50%;
  box-shadow: inset -30px -8px 0 #ffe9a3;
}`,
    see: ['box-shadow', 'border-radius', 'mask-composite', 'make-sun', 'make-night-sky', 'js:make-theme-toggle'],
    kw: '달 모양 초승달 그믐달 밤 어두운 화면 다크 모드 아이콘 moon crescent',
  },
  {
    id: 'make-umbrella', name: '우산', ko: '반원에 손잡이 달기', cat: 'shape', lv: 3, kind: 'make', since: 2023,
    easy: '다섯 폭으로 나뉜 반원에 굽은 손잡이를 단 우산이에요. 비 소식이나 준비물 표시에 써요.',
    pro: '요소 하나로 세 부분을 그려요. 천은 ::before, 자루는 요소의 배경, 굽은 손잡이는 위쪽 테두리를 뺀 ::after 예요. 천의 폭은 바닥에서 솟는 타원 둘을 겹쳐 나눴어요. 좁은 것은 너비의 5분의 1, 넓은 것은 5분의 3이에요. 아래쪽 물결은 mask 로 파냈어요. 너비의 20% 마다 되풀이되는 작은 타원이 천의 끝을 둥글게 지워요.',
    tips: ['가로는 모두 퍼센트라서 .umbrella 의 너비를 바꿔도 다섯 폭이 그대로예요.', '요소 하나로 그리는 것은 이만큼이 알맞아요. 더 자세한 그림은 SVG 로 그리는 편이 고치기 쉬워요.'],
    html: `<div class="umbrella"></div>`,
    code: `.umbrella {
  position: relative;
  width: 120px;
  height: 112px;
  background:
    linear-gradient(transparent 50%, #5b3a1e 0)
    50% 0 / 6px calc(100% - 17px) no-repeat;
}
.umbrella::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  aspect-ratio: 2;
  border-radius: 999px 999px 0 0;
  background:
    radial-gradient(10% 100% at bottom, #6d8bf0 96%, transparent),
    radial-gradient(30% 100% at bottom, #3451c6 96%, transparent),
    #6d8bf0;
  mask: radial-gradient(50% 8px at bottom, transparent 94%, #000) 0 0 / 20%;
}

/* 높이가 18px 라 자루와 1px 겹쳐요. 이음매에 실금이 안 보여요 */
.umbrella::after {
  content: '';
  position: absolute;
  right: calc(50% - 3px);
  bottom: 0;
  width: 16px;
  height: 12px;
  border: 6px solid #5b3a1e;
  border-top: 0;
  border-radius: 0 0 99px 99px;
}`,
    see: ['border-radius', 'mask', 'fn-radial-gradient', 'make-half-circle', 'make-raindrop', 'html:svg-path'],
    kw: '우산 모양 비 소식 준비물 장마 파라솔 날씨 아이콘 umbrella',
  },
  {
    id: 'make-snowman', name: '눈사람', ko: '동그라미로 쌓은 눈사람', cat: 'shape', lv: 3, kind: 'make',
    easy: '동그라미 둘을 위아래로 겹치고 눈, 코, 단추를 점으로 찍어요. 눈 오는 날의 날씨 화면이나 겨울 꾸밈에 써요.',
    pro: '머리와 몸은 ::after 와 ::before 이고, 눈과 단추는 배경으로 찍은 점이에요. radial-gradient() 하나가 점 하나예요. 점의 자리를 at 뒤에 퍼센트로 적어서 동그라미를 키워도 제자리에 있어요. 여러 배경은 먼저 적은 것이 위에 오니 흰 바탕을 맨 끝에 적어요. 목도리는 머리의 그림자예요. 흐림 없이 아래로 7px 내린 box-shadow 가 머리 밑에 휘어진 띠로 남아요.',
    tips: ['점의 끝을 3px, 4px 처럼 1px 띄워요. 같은 값으로 끊으면 작은 점의 가장자리가 톱니처럼 거칠어요.', '::after 는 ::before 보다 나중에 그려서 위에 놓여요. 그래서 머리를 ::after 로 만들었어요.'],
    html: `<div class="snowman"></div>`,
    code: `.snowman {
  --dot: #1b1d22 3px, transparent 4px;
  position: relative;
  width: 200px;
  height: 126px;
  border-radius: 14px;
  background: linear-gradient(#9dbdf5 80%, #eef3ff 0);
}
.snowman::before,
.snowman::after {
  content: '';
  position: absolute;
  left: 50%;
  aspect-ratio: 1;
  border-radius: 50%;
  translate: -50% 0;
}
.snowman::before {
  bottom: 12px;
  width: 76px;
  background:
    radial-gradient(circle at 50% 44%, var(--dot)),
    radial-gradient(circle at 50% 66%, var(--dot)),
    #fff;
}
.snowman::after {
  top: 8px;
  width: 50px;
  background:
    radial-gradient(circle at 32% 44%, var(--dot)),
    radial-gradient(circle at 68% 44%, var(--dot)),
    radial-gradient(circle at 50% 62%, #f08a3c 4px, transparent 5px),
    #fff;
  box-shadow: 0 7px 0 #d9304f;
}`,
    see: ['fn-radial-gradient', 'background-image', 'box-shadow', 'before', 'make-snow', 'make-cloud'],
    kw: '눈사람 그리기 겨울 눈 오는 날 목도리 크리스마스 CSS 그림 snowman',
  },
  {
    id: 'make-mountain', name: '산', ko: '겹겹이 놓인 산', cat: 'shape', lv: 2, kind: 'make',
    easy: '뾰족한 능선을 두어 겹 겹쳐서 멀고 가까운 산을 그려요. 여행 화면의 맨 위나 빈 화면을 채울 때 써요.',
    pro: '산 한 겹이 그림 전체를 덮는 상자 하나예요. clip-path 의 polygon() 으로 능선 위쪽을 잘라 내요. 점은 왼쪽부터 능선을 따라가고, 오른쪽 아래와 왼쪽 아래에서 끝나요. 점이 모두 퍼센트라서 그림의 크기를 바꾸면 산도 같이 늘어나요. 꼭대기의 눈은 배경을 위에서 34% 까지만 희게 칠한 거예요. 그 선보다 높은 봉우리에만 눈이 보여요.',
    tips: ['먼 산은 하늘색에 가깝게, 가까운 산은 짙게 칠해요. 그래야 사이가 멀어 보여요.', '바깥 상자에 overflow: hidden 을 줘요. 없으면 둥근 모서리 밖으로 산의 귀퉁이가 나와요.'],
    html: `<div class="mountain"></div>`,
    code: `.mountain {
  position: relative;
  width: 220px;
  height: 124px;
  overflow: hidden;
  border-radius: 14px;
  background:
    radial-gradient(circle at 76% 28%, #ffd65a 13px, transparent 14px),
    #cfe0ff;
}
.mountain::before,
.mountain::after {
  content: '';
  position: absolute;
  inset: 0;
}

/* 먼 산 */
.mountain::before {
  background: linear-gradient(#fff 34%, #8ea9d9 0);
  clip-path: polygon(
    0 78%, 18% 48%, 28% 60%, 48% 14%, 70% 62%, 80% 50%, 100% 80%,
    100% 100%, 0 100%
  );
}

/* 가까운 산 */
.mountain::after {
  background: #4f7a5a;
  clip-path: polygon(
    0 66%, 24% 88%, 46% 70%, 68% 92%, 88% 64%, 100% 76%,
    100% 100%, 0 100%
  );
}`,
    see: ['clip-path', 'fn-basic-shape', 'fn-linear-gradient', 'make-sunset', 'make-wave-edge', 'html:svg-polygon', 'make-fog'],
    kw: '산 그리기 산맥 능선 풍경 배경 그림 눈 덮인 산 등산 landscape mountain',
  },
  {
    id: 'make-close', name: '닫기 가위표', ko: '돌린 막대 둘', cat: 'shape', lv: 2, kind: 'make',
    easy: '막대 둘을 반대쪽으로 기울여 겹치면 가위표가 돼요. 알림이나 창을 닫는 단추에 써요.',
    pro: '막대는 ::before 와 ::after 의 위쪽 테두리예요. 같은 자리에 겹쳐 두고 45도와 -45도로 돌려요. 배경색 대신 테두리로 그린 것은 고대비 테마 때문이에요. 거기서는 배경색이 바탕과 같아져 사라질 수 있지만 테두리는 남아요. 보이는 가위표는 작아도 누르는 자리는 44px 로 넉넉해요. 글자가 없는 단추라 aria-label 이 곧 이름이에요.',
    tips: ['글자 × 를 넣으면 글꼴마다 크기와 높이가 달라서 한가운데에 맞추기 어려워요.', '창을 닫은 다음에는 초점을 그 창을 열었던 단추로 돌려보내요. 안 그러면 키보드로 쓰던 자리를 잃어요.'],
    html: `<div class="notice">
  <p>내일은 비가 와요.</p>
  <button type="button" class="close" aria-label="닫기"></button>
</div>`,
    code: `.notice {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 230px;
  padding: 8px 8px 8px 18px;
  border-radius: 14px;
  background: #dbe1ff;
}
.notice p { margin: 0; }
.close {
  position: relative;
  width: 44px;
  aspect-ratio: 1;
  border: 0;
  border-radius: 50%;
  background: none;
  color: inherit;
  cursor: pointer;
}
.close::before,
.close::after {
  content: '';
  position: absolute;
  inset: 50% 11px auto;
  border-top: 3px solid;
  translate: 0 -50%;
  rotate: 45deg;
}
.close::after { rotate: -45deg; }
.close:hover { background: #fff; }
.close:focus-visible { outline: 3px solid #3451c6; }`,
    see: ['before', 'rotate', 'border', 'make-hamburger', 'html:aria-label', 'js:make-modal'],
    kw: '엑스 표시 닫기 버튼 X 아이콘 창 닫기 팝업 닫기 취소 close icon',
  },
  {
    id: 'make-check', name: '체크 표시', ko: '두 변만 남긴 네모', cat: 'shape', lv: 2, kind: 'make',
    easy: '길쭉한 네모에서 두 변의 테두리만 남기고 45도 돌리면 체크 표시가 돼요. 다 한 일이나 끝났다는 알림에 써요.',
    pro: 'border-width 는 위, 오른쪽, 아래, 왼쪽 차례로 적어요. 위와 왼쪽을 0 으로 두면 오른쪽과 아래쪽만 남아요. 네모의 가로가 짧은 획, 세로가 긴 획의 길이예요. 돌린 체크는 눈에 조금 처져 보여서 위로 10% 올렸어요. 크기는 모두 em 으로 적었어요. 그래서 큰 것과 글 속의 작은 것이 같은 규칙이고, 글자 크기를 따라 저절로 달라져요.',
    tips: ['표시 옆에 무엇이 끝났는지 글로도 적어요. 색과 모양만으로는 낭독기에 전해지지 않아요.', '누르는 체크 상자는 그림으로 만들지 말고 input type="checkbox" 를 써요. 그래야 키보드로 켜고 꺼요.'],
    html: `<span class="check big"></span>
<p><span class="check"></span> 우산을 챙겼어요.</p>`,
    code: `.check {
  display: inline-grid;
  place-items: center;
  width: 1.3em;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #4f7a5a;
  vertical-align: middle;
}
.check::after {
  content: '';
  width: 0.36em;
  height: 0.64em;
  border: solid #fff;
  border-width: 0 0.16em 0.16em 0;
  /* 살짝 둥글려야 꺾인 곳에 실금이 보이지 않아요 */
  border-radius: 0.03em;
  translate: 0 -10%;
  rotate: 45deg;
}
.big { font-size: 60px; }`,
    see: ['border', 'rotate', 'unit-em', 'make-close', 'html:char-check', 'html:input-checkbox'],
    kw: '체크 모양 브이 표시 완료 아이콘 성공 표시 다 했어요 확인 check mark tick',
  },
  {
    id: 'make-magnifier', name: '돋보기', ko: '동그라미와 막대', cat: 'shape', lv: 2, kind: 'make',
    easy: '테두리만 있는 동그라미에 비스듬한 손잡이를 붙인 모양이에요. 찾기 칸과 찾기 단추에 써요.',
    pro: '손잡이는 동그라미의 한가운데에서 시작하는 긴 막대예요. transform-origin 을 막대의 왼쪽 끝으로 잡고 45도 돌리면 가운데에서 오른쪽 아래로 곧게 뻗어요. 동그라미의 어디에 붙일지 따로 셈하지 않아도 돼요. 유리알을 지나는 앞의 40% 는 투명하게 칠해서 숨겼어요. 손잡이까지 합쳐 꼭 1em 이라 글 속에 넣으면 글자 하나만 한 그림이 돼요.',
    tips: ['글 속에 넣을 때는 display: inline-block 과 vertical-align: middle 을 더해요. font-size 는 지워도 돼요.', '찾기 단추에 그림만 넣을 때는 aria-label="찾기" 로 이름을 적어요.'],
    html: `<div class="magnifier"></div>`,
    code: `.magnifier {
  position: relative;
  width: 1em;
  aspect-ratio: 1;
  font-size: 112px;
}
.magnifier::before,
.magnifier::after {
  content: '';
  position: absolute;
}
.magnifier::before {
  inset: 0 28% 28% 0;
  border: 0.09em solid #3451c6;
  border-radius: 50%;
  background: radial-gradient(circle at 34% 30%, #fff 12%, #cfe0ff 60%);
}

/* 36% 는 동그라미의 한가운데예요 */
.magnifier::after {
  top: calc(36% - 0.07em);
  left: 36%;
  width: 0.87em;
  height: 0.14em;
  border-radius: 1em;
  background: linear-gradient(90deg, transparent 40%, #16205e 0);
  transform-origin: 0 50%;
  rotate: 45deg;
}`,
    see: ['transform-origin', 'rotate', 'border-radius', 'make-search-box', 'html:input-search', 'js:make-live-search'],
    kw: '찾기 아이콘 검색 아이콘 확대 유리 돋보기 모양 search icon magnifying glass',
  },
  {
    id: 'make-hamburger', name: '메뉴 세 줄', ko: '배경 하나로 그린 세 줄', cat: 'shape', lv: 2, kind: 'make',
    easy: '가로줄 셋으로 접어 둔 메뉴가 있다고 알려요. 좁은 화면에서 메뉴를 펼치는 단추예요.',
    pro: 'repeating-linear-gradient() 가 4px 칠하고 5px 비우기를 되풀이해요. 그리는 높이를 22px 로 끊으면 꼭 세 줄만 남아요. 줄마다 요소를 두지 않아도 되고, currentColor 라서 글자색을 따라가요. 대신 배경 한 장이라 줄을 따로 움직이지는 못해요. 고대비 테마는 그라디언트를 지워요. 그래서 forced-colors 안에서 그 처리를 끄고, 단추에 맞는 시스템 색으로 다시 칠해요.',
    tips: ['메뉴를 열고 닫을 때 aria-expanded 도 true 와 false 로 함께 바꿔요.', '세 줄만 보고 메뉴인지 모르는 사람도 있어요. 자리가 되면 ‘메뉴’라고 글로도 적어요.'],
    html: `<header class="top">
  <b>나의 여행 기록</b>
  <button type="button" class="menu" aria-label="메뉴"
    aria-expanded="false"></button>
</header>`,
    code: `.top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 230px;
  padding: 8px 8px 8px 18px;
  border-radius: 14px;
  background: #3451c6;
  color: #fff;
}
.menu {
  width: 48px;
  aspect-ratio: 1;
  border: 0;
  border-radius: 10px;
  background:
    repeating-linear-gradient(currentColor 0 4px, transparent 0 9px)
    center / 24px 22px no-repeat;
  color: inherit;
  cursor: pointer;
}
.menu:hover { background-color: #26399a; }
.menu:focus-visible { outline: 3px solid #ffd65a; }

@media (forced-colors: active) {
  .menu {
    forced-color-adjust: none;
    background-color: ButtonFace;
    color: ButtonText;
  }
}`,
    see: ['fn-repeating-gradient', 'background-size', 'mq-forced-colors', 'make-menu-icon', 'html:aria-expanded', 'html:make-nav'],
    kw: '햄버거 메뉴 햄버거 버튼 메뉴 아이콘 줄 세 개 모바일 메뉴 펼치기 hamburger menu',
  },
  {
    id: 'make-battery', name: '배터리', ko: '남은 만큼 차는 상자', cat: 'shape', lv: 2, kind: 'make',
    easy: '테두리 안이 남은 만큼만 차 있는 그림이에요. 배터리나 남은 자리처럼 얼마나 남았는지 보여 줄 때 써요.',
    pro: '배경색은 크기를 정할 수 없어요. 그래서 한 가지 색만 쓴 linear-gradient() 를 배경 그림으로 깔아요. 너비는 background-size 로 정해요. 남은 양은 --left 하나로 바꿔요. content-box 를 적어서 색이 padding 안쪽에만 칠해져요. 그 덕분에 테두리와 색 사이에 고르게 틈이 생겨요. 꼭지는 ::after 로 테두리 바깥에 붙였어요.',
    tips: ['값은 JS 에서 el.style.setProperty(\'--left\', \'70%\') 로 넣어요. 값마다 클래스를 만들지 않아도 돼요.', '모자랄 때 색만 바꾸지 말고 숫자도 같이 보여 줘요. 빨강과 초록을 가리기 어려운 사람도 있어요.'],
    html: `<p><span class="battery" role="img" aria-label="배터리"></span> 70%</p>
<p>
  <span class="battery low" role="img" aria-label="배터리"></span> 15%
</p>`,
    code: `p {
  margin: 0 0 12px;
  font-size: 24px;
  font-weight: 700;
}
.battery {
  --left: 70%;
  --color: #3f9a5f;
  position: relative;
  display: inline-block;
  width: 90px;
  height: 30px;
  margin-right: 14px;
  padding: 5px;
  border: 5px solid #1b1d22;
  border-radius: 12px;
  background:
    linear-gradient(var(--color) 0 0)
    0 / var(--left) 100% no-repeat content-box;
  vertical-align: middle;
}
.battery::after {
  content: '';
  position: absolute;
  top: 25%;
  bottom: 25%;
  left: calc(100% + 7px);
  width: 6px;
  border-radius: 0 4px 4px 0;
  background: #1b1d22;
}
.low {
  --left: 15%;
  --color: #d9304f;
}`,
    see: ['background-size', 'fn-linear-gradient', 'fn-var', 'make-progress', 'html:meter', 'js:style'],
    kw: '배터리 모양 충전 표시 남은 양 게이지 전지 퍼센트 그림 battery level',
  },
] satisfies CssEntry[]

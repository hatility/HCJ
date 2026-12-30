// 만들기 · 모양 둘째 묶음: 기울이고 잘라서 만드는 도형과 여행길에서 만나는 작은 그림
import type { CssEntry } from '../../types'

export default [
  {
    id: 'make-parallelogram', name: '평행사변형', ko: '판만 기울인 이름표', cat: 'shape', lv: 2, kind: 'make',
    easy: '네모를 옆으로 민 듯한 모양이에요. 출발 시각이나 할인 문구처럼 힘 있어 보여야 하는 짧은 글의 바탕에 써요.',
    pro: '글이 담긴 요소를 skewX() 로 기울이면 글까지 기울어요. 그래서 ::before 로 판을 하나 깔고 그것만 기울였어요. 각도가 음수면 위쪽이 오른쪽으로 밀려요. 밀리는 길이는 높이에 tan 16도(0.287)를 곱한 만큼이고, 양옆으로 반씩 나눠 튀어나와요. 높이가 51px 이면 한쪽에 7px 쯤이라 margin 을 8px 뒀어요. 기울이기는 rotate 나 scale 처럼 따로 쓰는 속성이 없어서 transform 으로 적어요.',
    tips: ['같은 각도로 기울인 판끼리는 옆면이 나란해요. 여럿을 이어 놓을 때는 실선 같은 틈만 남겨도 깔끔해요.', 'clip-path 로 네 점을 잘라도 모양은 같아요. 대신 둥근 모서리와 그림자가 잘려 나가요.'],
    html: `<p class="slant">서울 09:20</p>
<p class="slant sun">제주 10:30</p>`,
    code: `.slant {
  position: relative;
  isolation: isolate;
  display: inline-block;
  margin: 8px;
  padding: 14px 18px;
  color: #fff;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.3;
}

/* 글은 그대로 두고 뒤에 깐 판만 기울여요 */
.slant::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: 6px;
  background: #3451c6;
  transform: skewX(-16deg);
}
.sun { color: #1b1d22; }
.sun::before { background: #ffd65a; }`,
    see: ['fn-skew', 'before', 'isolation', 'clip-path', 'make-trapezoid', 'make-diamond'],
    kw: '기울인 네모 비스듬한 단추 사선 배경 스큐 skew parallelogram 기울이기 이름표',
  },
  {
    id: 'make-trapezoid', name: '사다리꼴', ko: '윗변이 짧은 탭', cat: 'shape', lv: 3, kind: 'make',
    easy: '윗변이 아랫변보다 짧은 모양이에요. 서류철의 귀처럼 생긴 탭에 쓰면 어느 칸을 보고 있는지 한눈에 들어와요.',
    pro: '탭 하나에 판 둘을 깔아요. ::before 는 왼쪽 반, ::after 는 오른쪽 반이고 서로 안쪽으로 16도씩 기울였어요. transform-origin: bottom 이라 바닥은 제자리에 있고 위쪽만 모여요. 가운데에서는 두 판이 겹치니 틈이 보이지 않아요. 판은 글 뒤에 있어서 글은 기울지 않아요. clip-path 로 잘라도 모양은 같지만, 위쪽의 둥근 모서리와 초점 테두리까지 잘려요.',
    tips: ['::before 하나를 perspective() 와 rotateX() 로 눕혀도 사다리꼴이 돼요. 대신 기운 정도가 높이에 따라 달라져요.', '지금 있는 쪽은 aria-current="page" 로 알려요. 색도 그 속성을 보고 칠하면 둘이 어긋나지 않아요.'],
    html: `<nav class="tabs" aria-label="여행 묶음">
  <a href="#" aria-current="page">일정</a>
  <a href="#">지도</a>
  <a href="#">사진</a>
</nav>
<p class="page">첫날은 바다에 가요.</p>`,
    code: `.tabs {
  display: flex;
  padding: 0 16px;
}
.tabs a {
  --tab: #d5dbe6;
  position: relative;
  isolation: isolate;
  padding: 10px 20px;
  color: #1b1d22;
  text-decoration: none;
}

/* 왼쪽 반과 오른쪽 반을 서로 안쪽으로 기울여요 */
.tabs a::before,
.tabs a::after {
  content: '';
  position: absolute;
  inset: 0 50% 0 0;
  z-index: -1;
  border-radius: 8px 0 0;
  background: var(--tab);
  transform: skewX(-16deg);
  transform-origin: bottom;
}
.tabs a::after {
  inset: 0 0 0 50%;
  border-radius: 0 8px 0 0;
  transform: skewX(16deg);
}
.tabs [aria-current] {
  --tab: #2f6f5e;
  color: #fff;
  font-weight: 700;
}
.tabs a:focus-visible {
  outline: 3px solid #ffb52e;
  outline-offset: -4px;
}
.page {
  width: 210px;
  margin: 0;
  padding: 16px 20px;
  border-radius: 12px;
  background: #2f6f5e;
  color: #fff;
}`,
    see: ['fn-skew', 'transform-origin', 'fn-perspective', 'html:aria-current', 'make-parallelogram', 'make-tabs'],
    kw: '사다리꼴 탭 서류철 폴더 탭 파일 탭 비스듬한 메뉴 trapezoid 크롬 탭 모양',
  },
  {
    id: 'make-octagon', name: '여덟모꼴', ko: '띠를 두른 정지 표지판', cat: 'shape', lv: 2, kind: 'make',
    easy: '네 모서리를 똑같이 잘라 낸 모양이에요. 정지 표지판처럼 멈추거나 조심해야 하는 일을 알릴 때 써요.',
    pro: '모서리마다 변의 29.3% 를 잘라 내면 여덟 변의 길이가 같아요. 1 을 2 + √2 로 나눈 값이에요. border 는 clip-path 를 따라가지 않아요. 그래서 조금 작은 하얀 판과 빨간 판을 차례로 얹어 띠를 만들었어요. 여덟 변이 모두 가운데에서 같은 거리에 있으니 inset 만 바꿔도 띠의 두께가 고르게 나와요. 점은 clip-path: inherit 으로 물려받아 한 번만 적어요.',
    tips: ['border-radius: 29.3% 에 corner-shape: bevel 을 더하면 진짜 border 도 따라가요. 파이어폭스는 아직 안 돼요.', '점은 왼쪽 위에서 시작해 시계 방향으로 적어요. 하나라도 차례가 바뀌면 모양이 꼬여요.'],
    html: `<p class="stop">정지<small>STOP</small></p>`,
    code: `.stop {
  position: relative;
  isolation: isolate;
  display: grid;
  place-content: center;
  width: 114px;
  aspect-ratio: 1;
  margin: 0;
  background: #c4162e;
  color: #fff;
  font-size: 34px;
  font-weight: 800;
  line-height: 1.15;
  text-align: center;
  clip-path: polygon(
    29.3% 0, 70.7% 0, 100% 29.3%, 100% 70.7%,
    70.7% 100%, 29.3% 100%, 0 70.7%, 0 29.3%
  );
}
.stop small {
  display: block;
  font-size: 17px;
}

/* 하얀 판 위에 빨간 판을 조금 작게 얹어요 */
.stop::before,
.stop::after {
  content: '';
  position: absolute;
  inset: 4px;
  z-index: -1;
  background: #fff;
  clip-path: inherit;
}
.stop::after {
  inset: 8px;
  background: #c4162e;
}`,
    see: ['clip-path', 'fn-basic-shape', 'corner-shape', 'make-hexagon', 'make-diamond', 'html:svg-polygon'],
    kw: '팔각형 정지 표지판 스톱 사인 octagon stop sign 도로 표지 모서리 자르기',
  },
  {
    id: 'make-chevron', name: '꺾쇠 띠', ko: '맞물린 단계 화살표', cat: 'shape', lv: 3, kind: 'make',
    easy: '한쪽은 뾰족하고 한쪽은 파인 띠를 이어 붙인 모양이에요. 예약, 결제, 출발처럼 차례가 있는 일이 어디까지 왔는지 보여 줄 때 써요.',
    pro: '뾰족한 끝의 길이를 --tip 에 담고, 파인 쪽도 같은 길이로 파요. 그래서 앞 칸의 끝이 뒤 칸의 홈에 꼭 맞아요. margin-right 를 calc(5px - 20px) 만큼 당겨서 사이에는 5px 틈만 남아요. 첫 칸은 왼쪽이 반듯해야 하니 --in 을 0 으로 바꿔요. 지나온 칸은 초록, 지금 칸은 노랑이에요. 남은 칸은 지금 칸 뒤의 형제를 고르는 ~ 로 한꺼번에 흐리게 해요.',
    tips: ['지금 칸은 aria-current="step" 으로 알려요. 색만 바꾸면 화면 낭독기로 듣는 사람은 어디까지 왔는지 몰라요.', '칸이 넷을 넘으면 휴대폰에서 글이 잘려요. 좁은 화면에서는 세로로 쌓거나 지금 단계만 보여 줘요.'],
    html: `<ol class="steps">
  <li>예약</li>
  <li aria-current="step">결제</li>
  <li>출발</li>
</ol>`,
    code: `.steps {
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
}
.steps li {
  --tip: 20px;
  --in: var(--tip);
  margin-right: calc(5px - var(--tip));
  padding: 18px 28px 18px 40px;
  background: #2f6f5e;
  color: #fff;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.3;
  clip-path: polygon(
    0 0, calc(100% - var(--tip)) 0, 100% 50%,
    calc(100% - var(--tip)) 100%, 0 100%, var(--in) 50%
  );
}
.steps li:first-child {
  --in: 0;
  padding-left: 24px;
}
.steps li:last-child { margin-right: 0; }
.steps [aria-current] {
  background: #ffc233;
  color: #1b1d22;
}
.steps [aria-current] ~ li {
  background: #e1e6ee;
  color: #4a5263;
}`,
    see: ['clip-path', 'fn-var', 'fn-calc', 'html:aria-current', 'make-arrow', 'make-stepper'],
    kw: '진행 단계 화살표 띠 쉐브론 셰브런 chevron 스텝 주문 단계 꺾쇠',
  },
  {
    id: 'make-leaf', name: '나뭇잎', ko: '두 귀만 뾰족한 상자', cat: 'shape', lv: 2, kind: 'make',
    easy: '마주 보는 두 귀만 뾰족하게 남긴 상자예요. 봄이나 숲을 말하는 쪽의 꾸밈, 자연을 아끼자는 표시에 써요.',
    pro: 'border-radius: 100% 0 은 왼쪽 위와 오른쪽 아래만 끝까지 둥글려요. 나머지 두 귀는 뾰족하게 남아요. 잎맥은 줄무늬 두 장이에요. 위쪽 반에는 세로줄을, 아래쪽 반에는 가로줄을 깔았어요. 둘이 가운데 선에서 만나 양쪽으로 벌어진 잎맥처럼 보여요. 가운데 선은 to bottom right 그라디언트로 그어요. 이 방향에서는 50% 자리의 선이 늘 나머지 두 귀를 지나요.',
    tips: ['반대쪽을 보는 잎은 scale: -1 1 로 통째로 뒤집어요. 두 값만 맞바꾸면 잎맥이 어긋나요.', '귀가 너무 날카로우면 0 대신 8px 을 적어요. 넘치는 길이는 브라우저가 같은 비율로 줄여 줘요.'],
    html: `<div class="leaf" role="img" aria-label="나뭇잎"></div>`,
    code: `.leaf {
  --rib: linear-gradient(
    to bottom right, transparent calc(50% - 2px),
    #3c6b26 0 calc(50% + 2px), transparent 0
  );
  --vein: transparent 0 18%, rgb(255 255 255 / 0.4) 0 20%;
  position: relative;
  width: 116px;
  aspect-ratio: 1;
  background: var(--rib);
}
.leaf::before,
.leaf::after {
  content: '';
  position: absolute;
  inset: 0 0 16% 16%;
  border-radius: 100% 0;
}
.leaf::before {
  background:
    var(--rib),
    repeating-linear-gradient(90deg, var(--vein)),
    #7cb84f;
}

/* 아래쪽 반 */
.leaf::after {
  background: var(--rib), repeating-linear-gradient(var(--vein)), #569638;
  clip-path: polygon(100% 0, 100% 100%, 0 100%);
}`,
    see: ['border-radius', 'border-radius-corners', 'fn-repeating-gradient', 'fn-gradient-angle', 'make-flower', 'make-raindrop'],
    kw: '잎사귀 잎맥 이파리 리프 leaf 새싹 숲 친환경 표시',
  },
  {
    id: 'make-flower', name: '꽃', ko: '그라디언트 꽃잎 다섯', cat: 'shape', lv: 3, kind: 'make',
    easy: '동그란 그라디언트로 꽃잎 다섯 장을 찍어 만든 꽃이에요. 봄 여행 안내나 축하 카드의 꾸밈에 써요.',
    pro: '꽃잎 하나가 radial-gradient() 하나예요. 꽃잎의 가운데를 상자의 가운데에서 28% 떨어진 곳에 72도씩 돌아가며 놓았어요. 자리도 반지름도 퍼센트라서 너비를 바꿔도 꽃잎끼리 어긋나지 않아요. 배경은 먼저 적은 것이 위에 오니 꽃술을 맨 앞에 적어요. 꽃잎의 색은 95% 부터 투명해져서 가장자리가 매끈해요. 줄기는 요소의 배경이고, 잎은 두 귀만 뾰족한 상자예요.',
    tips: ['꽃잎의 색은 --petal 한 곳에만 적었어요. 그 줄만 바꾸면 다섯 장이 같이 바뀌어요.', '꽃잎이 더 많으면 자리를 손으로 셈하기 어려워요. cos() 과 sin() 에 맡기거나 SVG 로 그려요.'],
    html: `<div class="flower" role="img" aria-label="꽃"></div>`,
    code: `.flower {
  position: relative;
  width: 84px;
  height: 118px;
  background: linear-gradient(#4f8a3c 0 0) 50% 100% / 6px 50% no-repeat;
}

/* 꽃술과 꽃잎 다섯 */
.flower::before {
  --petal: #ffd9e6 8%, #f27ca5 95%, transparent;
  content: '';
  position: absolute;
  inset: 0 0 auto;
  aspect-ratio: 1;
  background:
    radial-gradient(16% 16%, #ffd65a 60%, #f0a62e 94%, transparent),
    radial-gradient(22% 22% at 50% 22%, var(--petal)),
    radial-gradient(22% 22% at 77% 41%, var(--petal)),
    radial-gradient(22% 22% at 67% 73%, var(--petal)),
    radial-gradient(22% 22% at 33% 73%, var(--petal)),
    radial-gradient(22% 22% at 23% 41%, var(--petal));
}

/* 잎 */
.flower::after {
  content: '';
  position: absolute;
  bottom: 6px;
  left: 50%;
  width: 34px;
  height: 20px;
  border-radius: 100% 0;
  background: #6fae4e;
}`,
    see: ['fn-radial-gradient', 'fn-gradient-stops', 'fn-trig', 'make-leaf', 'make-cherry-blossom', 'make-sun'],
    kw: '꽃 그리기 꽃잎 꽃술 플라워 flower 봄꽃 꽃 모양 벚꽃',
  },
  {
    id: 'make-house', name: '집', ko: '배경으로 찍은 창과 문', cat: 'shape', lv: 2, kind: 'make',
    easy: '세모 지붕과 네모 벽으로 그린 작은 집이에요. 첫 화면으로 가는 표시나 숙소 안내에 써요.',
    pro: '벽과 문과 창은 요소 하나의 배경으로 찍은 네모예요. 색 하나짜리 네모는 linear-gradient(색 0 0) 으로 만들어요. 그 뒤에 자리와 크기를 px 로 적으면 원하는 곳에 딱지처럼 붙어요. 먼저 적은 것이 위에 오니 벽을 맨 뒤에 적어요. 지붕은 세 점만 남기고 자른 ::after 이고, 굴뚝은 ::before 예요. ::after 가 나중에 그려져서 굴뚝의 아래쪽은 지붕 뒤로 숨어요.',
    tips: ['색 0 0 은 그 색을 0 에서 시작해 0 에서 끝내라는 뜻이에요. 뒤에 다른 색이 없으니 칸이 통째로 그 색이 돼요.', 'px 로 놓은 조각은 크기를 바꾸면 자리를 모두 다시 셈해야 해요. 여러 크기로 쓸 그림은 SVG 로 그려요.'],
    html: `<div class="house" role="img" aria-label="집"></div>`,
    code: `.house {
  --window: linear-gradient(#8fc4ee 0 0);
  position: relative;
  width: 150px;
  height: 116px;
  background:
    linear-gradient(#8a3b1d 0 0) 50% 100% / 24px 38px no-repeat,
    var(--window) 34px 72px / 20px 20px no-repeat,
    var(--window) 96px 72px / 20px 20px no-repeat,
    linear-gradient(#ffeccf 0 0) 50% 100% / 114px 66px no-repeat;
}
.house::before,
.house::after {
  content: '';
  position: absolute;
}

/* 굴뚝 */
.house::before {
  top: 4px;
  left: 104px;
  width: 16px;
  height: 40px;
  background: #9a3a28;
}

/* 지붕 */
.house::after {
  inset: 0 0 auto;
  height: 54px;
  background: #d2503a;
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
}`,
    see: ['fn-linear-gradient', 'background-position', 'background-size', 'clip-path', 'make-mountain', 'html:make-svg-house'],
    kw: '집 그리기 홈 아이콘 지붕 굴뚝 house home 숙소 오두막',
  },
  {
    id: 'make-lock', name: '자물쇠', ko: '고리를 밀어 여는 그림', cat: 'shape', lv: 2, kind: 'make',
    easy: '테두리로 만든 고리와 네모난 몸통을 겹친 자물쇠예요. 비밀 일기나 비공개 사진첩처럼 잠긴 것을 알릴 때 써요.',
    pro: '고리는 위쪽 두 모서리를 둥글린 상자의 테두리예요. 아래 테두리만 없애서 두 다리가 몸통 속으로 들어가요. 몸통은 ::after 라 고리 위에 그려져요. 열쇠 구멍은 동그라미와 막대를 배경으로 찍은 거예요. 길이가 모두 em 이라 font-size 하나로 통째로 커지고 작아져요. 열린 자물쇠는 고리만 옆으로 78% 밀었어요. translate 의 퍼센트는 고리 자신의 너비를 기준으로 재요.',
    tips: ['고리에 transition: translate 0.2s 를 걸어 두면 클래스만 바꿔도 스르르 열려요.', '잠김과 열림은 작은 그림으로 보면 헷갈려요. 단추로 쓸 때는 ‘비공개’처럼 글을 함께 적어요.'],
    html: `<span class="lock" role="img" aria-label="잠김"></span>
<span class="lock open" role="img" aria-label="열림"></span>`,
    code: `.lock {
  position: relative;
  display: inline-block;
  width: 5.4em;
  height: 7em;
  margin-right: 2.4em;
  font-size: 16px;
}
.lock::before,
.lock::after {
  content: '';
  position: absolute;
  box-sizing: border-box;
}

/* 고리 */
.lock::before {
  inset: 0 15% 34%;
  border: 0.8em solid #7d8799;
  border-bottom: 0;
  border-radius: 9em 9em 0 0;
}

/* 몸통과 열쇠 구멍 */
.lock::after {
  inset: 42% 0 0;
  border-radius: 0.7em;
  background:
    radial-gradient(circle at 50% 40%, #5b3a1e 0.55em, transparent 0.6em),
    linear-gradient(#5b3a1e 0 0) 50% 66% / 0.5em 1.4em no-repeat,
    linear-gradient(#ffc94d, #f0a62e);
}
.open::before { translate: 78% 0; }`,
    see: ['border-radius', 'unit-em', 'translate', 'html:role-img', 'make-shield', 'html:make-svg-lock'],
    kw: '잠금 표시 비밀 보안 열쇠 구멍 lock 잠김 비공개 자물쇠 그리기',
  },
  {
    id: 'make-envelope', name: '편지 봉투', ko: '그늘로 접은 종이', cat: 'shape', lv: 3, kind: 'make',
    easy: '네 귀가 가운데로 접힌 편지 봉투예요. 메일이나 초대장, 새 소식을 알리는 자리에 써요.',
    pro: '봉투를 네 칸으로 나누고 칸마다 비스듬한 그라디언트를 하나씩 깔았어요. to top right 처럼 귀퉁이로 방향을 적으면 50% 자리의 선이 늘 다른 두 귀퉁이를 지나요. 그래서 칸의 비율이 바뀌어도 접힌 선이 모서리에 꼭 맞아요. 46% 에서 50% 사이에 넣은 옅은 그늘이 종이가 겹친 느낌을 내요. 칸의 너비를 50.2% 로 조금 겹쳐 두면 가운데에 실금이 생기지 않아요.',
    tips: ['♥ 가 이모지로 나오는 휴대폰이 있어요. 글자 뒤에 \\FE0E 를 붙이면 글꼴에 든 한 가지 색 하트로 그려요.', '칸의 높이는 50% 보다 조금 크게 잡아요. 작으면 위아래 종이가 만나지 못하고 가운데가 벌어져요.'],
    html: `<div class="envelope" role="img" aria-label="편지"></div>`,
    code: `.envelope {
  --fold: transparent 46%, rgb(120 70 20 / 0.35) 50%;
  position: relative;
  width: 184px;
  height: 116px;
  border-radius: 8px;
  background:
    linear-gradient(to top right, var(--fold), #fff3dc 0) 0 0,
    linear-gradient(to top left, var(--fold), #fff3dc 0) 100% 0,
    linear-gradient(to bottom right, var(--fold), #f8e5c6 0) 0 100%,
    linear-gradient(to bottom left, var(--fold), #f8e5c6 0) 100% 100%,
    #ecd2a6;
  background-size: 50.2% 58%;
  background-repeat: no-repeat;
}

/* 가운데에 붙인 딱지 */
.envelope::after {
  content: '♥';
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  width: 36px;
  aspect-ratio: 1;
  margin: auto;
  border-radius: 50%;
  background: #c8344c;
  color: #fff;
}`,
    see: ['fn-linear-gradient', 'fn-gradient-angle', 'background-size', 'make-airmail', 'make-stamp-edge', 'html:make-svg-mail'],
    kw: '봉투 그리기 메일 아이콘 우편 초대장 envelope mail letter 편지지',
  },
  {
    id: 'make-camera', name: '카메라', ko: '고리를 겹친 렌즈', cat: 'shape', lv: 3, kind: 'make',
    easy: '둥근 네모 몸통에 고리를 겹친 렌즈를 얹은 카메라예요. 사진첩이나 사진 올리기 단추의 그림에 써요.',
    pro: '그림이 세 겹이에요. 요소의 배경이 위로 솟은 부분과 빨간 단추, ::before 가 몸통, ::after 가 렌즈예요. 렌즈는 radial-gradient() 로 그려요. closest-side 를 적으면 100% 가 동그라미의 가장자리예요. 그래서 고리의 자리를 퍼센트로 정하기 쉬워요. 60% 까지 유리, 78% 까지 검은 테, 그 밖은 은색 테예요. 왼쪽 위의 하얀 점은 유리에 비친 빛이에요. 이 점 하나로 평평한 동그라미가 볼록해 보여요.',
    tips: ['비친 빛은 늘 같은 쪽에 둬요. 여러 그림을 함께 놓을 때 빛의 방향이 제각각이면 어색해요.', '사진을 고르는 단추라면 그림 옆에 ‘사진 올리기’라고 적어요. 카메라만 있으면 바로 찍는 단추로 알기 쉬워요.'],
    html: `<div class="camera" role="img" aria-label="카메라"></div>`,
    code: `.camera {
  position: relative;
  width: 164px;
  height: 116px;
  background:
    linear-gradient(#aab3c2 0 0) 50% 0 / 62px 30px no-repeat,
    linear-gradient(#d2503a 0 0) 20px 6px / 28px 12px no-repeat;
}
.camera::before,
.camera::after {
  content: '';
  position: absolute;
}

/* 몸통 */
.camera::before {
  inset: 14px 0 0;
  border-radius: 16px;
  background:
    linear-gradient(#fff4c4 0 0) 134px 8px / 18px 10px no-repeat,
    linear-gradient(#d5dbe6 26px, #2b3040 0 84px, #d5dbe6 0);
}

/* 렌즈 */
.camera::after {
  top: 26px;
  left: 50%;
  width: 78px;
  aspect-ratio: 1;
  border-radius: 50%;
  background:
    radial-gradient(circle at 34% 30%, #fff 6%, transparent 7%),
    radial-gradient(
      closest-side, #14204d 28%, #4c78e0 60%, #1b1d22 61% 78%, #eef1f6 79%
    );
  translate: -50% 0;
}`,
    see: ['fn-radial-gradient', 'fn-gradient-stops', 'before', 'make-magnifier', 'html:make-svg-camera', 'html:attr-capture'],
    kw: '카메라 그리기 사진 아이콘 렌즈 셔터 camera photo 사진첩 찍기',
  },
  {
    id: 'make-bookmark', name: '책갈피', ko: '제비 꼬리 끈', cat: 'shape', lv: 2, kind: 'make',
    easy: '책장 위로 늘어진 책갈피 끈이에요. 끝이 제비 꼬리처럼 갈라져 있어요. 저장한 글이나 다시 볼 여행지를 표시할 때 써요.',
    pro: '끈은 ::after 로 만든 긴 네모예요. polygon() 에서 아래 변의 가운데 점만 14px 올려 끝을 갈랐어요. 그 자리를 calc(100% - 14px) 로 적어서, 끈이 길어져도 갈라진 깊이는 그대로예요. 끈의 맨 위는 조금 어두운 색으로 시작해 책 속에서 나온 것처럼 보여요. 뒤에 겹친 종이는 번지지 않는 box-shadow 둘이에요. 먼저 적은 그림자가 위에 와요.',
    tips: ['끈이 글을 덮지 않게 오른쪽 padding 을 끈의 너비보다 넉넉히 둬요.', '누르면 저장되는 단추로 쓸 때는 aria-pressed 도 같이 바꿔요. 끈의 색만 바뀌면 켜졌는지 모르는 사람이 있어요.'],
    html: `<article class="book">
  <h3>제주 사흘</h3>
  <p>첫날은 바닷가를<br>오래 걸었어요.</p>
</article>`,
    code: `.book {
  position: relative;
  width: 150px;
  padding: 14px 62px 14px 22px;
  border-radius: 4px 12px 12px 4px;
  background: linear-gradient(90deg, #d9cdb4, transparent 14px) #fffaf0;
  box-shadow: 3px 3px 0 #f1e7d2, 6px 6px 0 #e0d2b4;
}
.book h3 {
  margin: 0 0 4px;
  font-size: 18px;
}
.book p { margin: 0; }

/* 끝이 제비 꼬리처럼 갈라진 끈 */
.book::after {
  content: '';
  position: absolute;
  top: 0;
  right: 20px;
  width: 28px;
  height: 66px;
  background: linear-gradient(#a81f3a, #d9304f 10px);
  clip-path: polygon(
    0 0, 100% 0, 100% 100%, 50% calc(100% - 14px), 0 100%
  );
}`,
    see: ['clip-path', 'fn-calc', 'box-shadow', 'html:aria-pressed', 'make-corner-ribbon', 'make-ribbon'],
    kw: '북마크 저장 표시 즐겨찾기 책 끈 bookmark 갈라진 끝 다시 보기',
  },
  {
    id: 'make-shield', name: '방패', ko: '큰 동그라미 둘의 옆선', cat: 'shape', lv: 3, kind: 'make', since: 2023,
    easy: '아래로 갈수록 좁아지는 방패예요. 여행자 보험이나 안전 수칙, 비밀번호 설정처럼 지켜 준다는 뜻을 전할 때 써요.',
    pro: '방패의 옆선은 큰 동그라미의 옆구리예요. 가리개를 왼쪽 반과 오른쪽 반으로 나눠요. 왼쪽에는 상자의 오른쪽 끝이 가운데인 동그라미를 걸고, 오른쪽에는 그 반대를 걸어요. 가리개 한 장이 상자의 반이라, 상자의 오른쪽 끝은 그 안에서 200% 자리예요. farthest-side 가 반지름을 상자의 너비에 맞춰 줘요. 비율 0.88 은 두 동그라미가 바닥에서 만나는 값이에요. 두 장을 50.5% 로 조금 겹쳐야 가운데에 실금이 안 생겨요.',
    tips: ['가리개는 배경만 아니라 안에 든 것과 바깥 그림자까지 지워요. 그림자는 부모에 filter: drop-shadow() 로 줘요.', '너비만 바꾸면 방패는 통째로 커지지만 확인 표시의 굵기 10px 은 그대로예요. 크게 쓸 때는 같이 키워요.'],
    html: `<div class="shield" role="img" aria-label="안전"></div>`,
    code: `.shield {
  --arc: circle farthest-side at;
  display: grid;
  place-items: center;
  width: 102px;
  aspect-ratio: 0.88;
  background: linear-gradient(90deg, #4a8fdc 50%, #2467ad 0);
  mask:
    radial-gradient(var(--arc) 200% 23%, #000 99%, transparent) 0 0,
    radial-gradient(var(--arc) -100% 23%, #000 99%, transparent) 100% 0;
  mask-size: 50.5% 100%;
  mask-repeat: no-repeat;
}

/* 가운데의 확인 표시 */
.shield::after {
  content: '';
  width: 22%;
  aspect-ratio: 0.55;
  border: solid #fff;
  border-width: 0 10px 10px 0;
  border-radius: 2px;
  translate: 0 -22%;
  rotate: 45deg;
}`,
    see: ['mask', 'mask-gradient', 'mask-size', 'vs-mask-clip', 'make-check', 'make-lock'],
    kw: '보안 안전 보호 실드 shield 여행자 보험 지킴이 방패 모양',
  },
  {
    id: 'make-wifi', name: '와이파이 신호', ko: '돌려세운 고리 조각', cat: 'shape', lv: 3, kind: 'make',
    easy: '점 하나와 둥근 띠 둘로 신호의 세기를 보여 줘요. 연결이 약하거나 끊겼을 때 알리는 그림으로 써요.',
    pro: '동그라미의 가운데를 상자의 오른쪽 아래 귀퉁이에 두면 고리가 4분의 1만 보여요. 그 상자를 45도 돌리면 귀퉁이가 아래로 와서 띠가 위를 봐요. 돌린 그림은 상자의 가운데보다 21% 아래로 처져서 translate 로 끌어 올렸어요. translate 는 rotate 보다 먼저 계산돼요. 그래서 돌린 방향과 상관없이 똑바로 위로 가요. 바깥 띠의 색은 --far 에 담아 두고 신호가 약할 때 그것만 회색으로 바꿔요.',
    tips: ['연결이 끊겼는지는 CSS 가 몰라요. 자바스크립트의 online, offline 이벤트를 듣고 클래스를 바꿔요.', '띠가 상자의 양옆으로 21% 씩 나가요. 옆 글과 겹치지 않게 margin 을 둬요.'],
    html: `<span class="wifi" role="img" aria-label="신호 강함"></span>
<span class="wifi weak" role="img" aria-label="신호 약함"></span>`,
    code: `.wifi {
  --far: #3451c6;
  display: inline-block;
  width: 80px;
  aspect-ratio: 1;
  margin: 0 20px;
  background: radial-gradient(
    circle farthest-side at 100% 100%,
    #3451c6 19%, transparent 20% 37%,
    #3451c6 38% 56%, transparent 57% 75%,
    var(--far) 76% 98%, transparent
  );
  translate: 0 -21%;
  rotate: 45deg;
}
.weak { --far: #c9d0dc; }`,
    see: ['fn-radial-gradient', 'rotate', 'translate', 'fn-var', 'js:event-online', 'html:make-svg-wifi'],
    kw: '와이파이 아이콘 신호 세기 인터넷 연결 무선 wifi 부채꼴 끊김',
  },
  {
    id: 'make-cube', name: '정육면체', ko: '세 가지 색으로 세운 상자', cat: 'shape', lv: 3, kind: 'make',
    easy: '윗면과 옆면 둘이 보이는 입체 상자예요. 돌리거나 기울이지 않고 색 세 가지만으로 그려요. 짐이나 묶음 상품을 나타낼 때 써요.',
    pro: '여섯모꼴의 가운데에서 꼭짓점 셋으로 선을 그으면 정육면체가 보여요. conic-gradient() 로 120도씩 세 색을 칠하면 그 선이 저절로 생겨요. from -60deg 는 왼쪽 위에서 시작하라는 뜻이라 첫 칸이 윗면이 돼요. 경계마다 1도씩 섞어 두어서 톱니처럼 보이지 않아요. 가로가 세로의 0.866배여야 여섯 변의 길이가 같아요. 모두 비율이라 크기는 너비만 바꾸면 돼요.',
    tips: ['세 면의 밝기를 또렷이 다르게 해요. 윗면이 가장 밝고 한쪽 옆면이 가장 어두우면 빛을 받은 것처럼 보여요.', '정말로 돌아가는 상자는 여섯 면을 따로 만들고 transform-style: preserve-3d 로 세워요.'],
    html: `<div class="cube" role="img" aria-label="정육면체"></div>
<div class="cube small" role="img" aria-label="작은 정육면체"></div>`,
    code: `.cube {
  display: inline-block;
  width: 100px;
  aspect-ratio: 0.866;
  background: conic-gradient(
    from -60deg, #9478e0, #c9b8f5 1deg 119deg,
    #6c4bc4 120deg 239deg, #9478e0 240deg
  );
  clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%);
}
.small { width: 50px; }`,
    see: ['fn-conic-gradient', 'clip-path', 'aspect-ratio', 'transform-style', 'make-hexagon', 'make-cube-spin'],
    kw: '큐브 입체 상자 아이소메트릭 cube box 3d 주사위 택배 상자',
  },
  {
    id: 'make-mug', name: '머그컵', ko: '김이 오르는 컵', cat: 'shape', lv: 3, kind: 'make',
    easy: '둥근 컵에 손잡이와 김을 더한 그림이에요. 쉬어 가는 곳을 알려 주거나 아직 내용이 없는 화면을 채울 때 써요.',
    pro: '손잡이는 왼쪽 테두리를 없애고 오른쪽 두 모서리를 둥글린 상자라 고리의 반만 보여요. 김은 가는 고리를 잘라 이은 무늬예요. 윗줄은 칸의 왼쪽 끝을, 아랫줄은 오른쪽 끝을 가운데로 삼아서 두 조각이 S 자로 이어져요. 컵 위에는 투명한 테두리를 38px 둬서 김이 설 자리를 잡았어요. 배경에 padding-box 를 적어야 그 자리까지 컵 색이 칠해지지 않아요.',
    tips: ['손잡이는 상자 밖으로 나가요. 옆에 놓일 것과 겹치지 않게 margin-right 로 자리를 비워요.', '김이 피어오르게 하려면 ::before 만 위로 옮기며 옅어지게 해요. 움직임 줄이기 설정에서는 멈춰요.'],
    html: `<div class="mug" role="img" aria-label="김이 나는 머그컵"></div>`,
    code: `.mug {
  position: relative;
  width: 88px;
  height: 76px;
  margin-right: 30px;
  border-top: 38px solid transparent;
  border-radius: 0 0 28px 28px;
  background:
    linear-gradient(#fff 0 0) 0 24px / 100% 8px no-repeat padding-box,
    linear-gradient(#e0523a 0 0) padding-box;
}
.mug::before,
.mug::after {
  content: '';
  position: absolute;
}

/* 김 */
.mug::before {
  --line: transparent 8px, #98a2b3 8.5px 11.5px, transparent 12px;
  bottom: calc(100% + 4px);
  left: 10px;
  width: 68px;
  height: 32px;
  background:
    radial-gradient(circle at 0 50%, var(--line)) 0 0 / 28px 16px repeat-x,
    radial-gradient(circle at 100% 50%, var(--line))
      -16px 16px / 28px 16px repeat-x;
}

/* 손잡이 */
.mug::after {
  top: 10px;
  left: calc(100% - 2px);
  width: 16px;
  height: 26px;
  border: 9px solid #e0523a;
  border-left: 0;
  border-radius: 0 22px 22px 0;
}`,
    see: ['border', 'background-origin', 'fn-radial-gradient', 'border-radius-corners', 'make-waves', 'at-keyframes'],
    kw: '커피잔 머그잔 따뜻한 차 김 손잡이 카페 mug cup coffee',
  },
  {
    id: 'make-tent', name: '텐트', ko: '불 켜진 밤 캠핑', cat: 'shape', lv: 3, kind: 'make',
    easy: '밤하늘 아래 불을 켠 텐트예요. 캠핑장 안내나 여행 기록의 머리 그림으로 써요.',
    pro: '천은 conic-gradient() 두 겹이에요. 꼭대기를 축으로 주황 두 가지를 반씩 칠하면 텐트가 돼요. 조금 아래를 축으로 노란 빛을 부채꼴로 얹으면 열린 문이 돼요. from 은 부채꼴이 시작하는 각도예요. 끝나는 각도 뒤에 transparent 0 을 적어 바깥을 비워요. 42.4도는 텐트 너비의 반 75px 과 높이 82px 로 셈한 기울기예요. 기둥은 비스듬한 그라디언트 둘을 엇갈려 천 뒤에 둔 거예요.',
    tips: ['from calc(180deg - atan(75 / 82)) 로 적으면 각도를 브라우저가 셈해 줘요.', '천 두 폭의 밝기를 다르게 해야 가운데가 앞으로 나온 것처럼 보여요. 같은 색이면 종이로 오린 세모가 돼요.'],
    html: `<div class="tent" role="img" aria-label="밤에 불을 켠 텐트"></div>`,
    code: `.tent {
  position: relative;
  width: 230px;
  height: 118px;
  border-radius: 14px;
  background:
    linear-gradient(transparent 84%, #23483a 0),
    radial-gradient(circle at 18% 26%, #ffe9a3 11px, transparent 12px),
    linear-gradient(#17204a, #4a5a9c);
}
.tent::before,
.tent::after {
  content: '';
  position: absolute;
  left: 50%;
  translate: -50% 0;
}

/* 꼭대기에서 엇갈린 기둥 */
.tent::before {
  --pole: transparent 44%, #d9bf94 0 56%, transparent 0;
  bottom: 83px;
  width: 20px;
  height: 22px;
  background:
    linear-gradient(to top right, var(--pole)),
    linear-gradient(to top left, var(--pole));
}

/* 열린 문과 천 두 폭 */
.tent::after {
  bottom: 12px;
  width: 150px;
  height: 82px;
  background:
    conic-gradient(from 157deg at 50% 32%, #ffe08a 46deg, transparent 0),
    conic-gradient(
      from 137.6deg at 50% 0,
      #d95f1e 42.4deg, #f5914a 0 84.8deg, transparent 0
    );
}`,
    see: ['fn-conic-gradient', 'fn-trig', 'fn-gradient-angle', 'make-mountain', 'make-moon', 'html:make-svg-tent'],
    kw: '캠핑 야영 천막 밤하늘 캠핑장 tent camping 텐트 그리기',
  },
  {
    id: 'make-lightning', name: '번개', ko: '점 일곱 개를 이은 번개', cat: 'shape', lv: 2, kind: 'make',
    easy: '지그재그로 꺾인 번개예요. 천둥 번개 예보나 빠른 예약, 충전 중이라는 표시에 써요.',
    pro: 'polygon() 에 점 일곱 개를 시계 방향으로 적었어요. 오른쪽은 38% 에서, 왼쪽은 54% 에서 꺾여서 두 조각이 어긋나 보여요. 그라디언트를 44% 에서 뚝 끊어 빛을 받는 쪽과 그늘진 쪽을 나눴어요. 빛 번짐은 부모에 drop-shadow() 로 걸어요. 자른 요소에 걸면 번짐을 그린 다음에 잘라서 하나도 남지 않아요.',
    tips: ['번쩍이게 할 때는 1초에 세 번 넘게 깜박이지 않아야 해요. 빛에 예민한 사람은 발작을 일으킬 수 있어요.', '노란 번개는 하얀 바탕에서 흐려 보여요. 밝은 화면에서는 어두운 상자 위에 올려요.'],
    html: `<div class="storm" role="img" aria-label="번개"></div>`,
    code: `body { background: #4b4a6b; }
.storm {
  width: 96px;
  height: 116px;
  filter: drop-shadow(0 0 10px rgb(255 214 90 / 0.8));
}
.storm::before {
  content: '';
  display: block;
  height: 100%;
  background: linear-gradient(100deg, #fff3b0 44%, #ffc233 0);
  clip-path: polygon(
    42% 0, 88% 0, 62% 38%, 100% 38%, 26% 100%, 44% 54%, 8% 54%
  );
}`,
    see: ['clip-path', 'fn-drop-shadow', 'fn-linear-gradient', 'make-star', 'make-cloud', 'html:make-svg-lightning'],
    kw: '번개 그리기 천둥 벼락 충전 표시 볼트 lightning bolt 날씨 아이콘',
  },
  {
    id: 'make-rainbow', name: '무지개', ko: '두 색으로 만든 일곱 빛깔', cat: 'shape', lv: 3, kind: 'make', since: 2024,
    easy: '보라와 빨강 두 색만 적으면 그 사이는 브라우저가 채워 주는 무지개예요. 비 갠 뒤의 날씨 카드나 축하 화면에 써요.',
    pro: '그라디언트는 보통 두 색을 곧장 섞어서 보라와 빨강 사이가 분홍이 돼요. in hsl decreasing hue 를 적으면 색상을 280도에서 0도까지 줄여 가며 지나요. 그 길에 파랑, 초록, 노랑이 차례로 있어요. farthest-side at bottom 이라 100% 가 위와 양옆의 끝에 맞고, 안쪽 58% 는 비워요. 이 적기는 2024년 6월부터 세 브라우저에서 모두 돼요. 모르는 브라우저는 그 줄을 버리니 위에 여느 그라디언트를 먼저 적어 둬요.',
    tips: ['shorter hue 는 가까운 쪽으로, longer hue 는 먼 쪽으로 돌아요. 도는 방향을 못 박을 때 increasing 이나 decreasing 을 써요.', '띠가 또렷하게 나뉜 무지개는 색마다 시작과 끝을 적어요. ‘반원’ 항목에 그렇게 만든 것이 있어요.'],
    html: `<div class="rainbow" role="img" aria-label="구름에 걸린 무지개"></div>`,
    code: `body { background: #a9d3f7; }
.rainbow {
  position: relative;
  width: 210px;
  aspect-ratio: 2;
  background: radial-gradient(
    farthest-side at bottom,
    transparent 58%, #ba7af0 61%, #6be08a 79%, #fa6060 97%, transparent
  );
  background: radial-gradient(
    farthest-side at bottom in hsl decreasing hue,
    transparent 58%, hsl(280 80% 70%) 61%, hsl(0 95% 68%) 97%, transparent
  );
}

/* 동그라미 하나를 그림자로 늘려 만든 구름 */
.rainbow::before,
.rainbow::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: -8px;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 20px -6px 0 6px #fff, 44px -1px 0 1px #fff;
}
.rainbow::after {
  right: -8px;
  left: auto;
  scale: -1 1;
}`,
    see: ['fn-gradient-in', 'fn-radial-gradient', 'fn-hsl', 'make-half-circle', 'make-cloud', 'make-rain'],
    kw: '무지개 그리기 레인보우 rainbow 일곱 색 비 갠 뒤 색상환 무지개색 그라데이션',
  },
  {
    id: 'make-traffic-light', name: '신호등', ko: '켜진 등만 바꾸는 색', cat: 'shape', lv: 2, kind: 'make',
    easy: '등 세 개를 세로로 단 신호등이에요. 여유, 혼잡, 만석처럼 세 가지로 나뉘는 상태를 한눈에 보여 줄 때 써요.',
    pro: '등 셋은 요소 하나의 배경이에요. 등마다 색을 변수에 담고 처음에는 꺼진 색으로 둬요. .red 나 .green 은 제 등의 변수 하나만 밝은 색으로 바꿔요. 그래서 긴 배경을 상태마다 다시 적지 않아도 돼요. 등은 14px 까지 칠하고 15px 에서 투명해져요. 그 1px 사이에서 색이 섞여 가장자리가 매끈해요.',
    tips: ['빨강과 초록을 가려 보기 어려운 사람이 많아요. 등만 두지 말고 ‘만석’ 같은 글을 옆에 적어요.', '상태가 바뀌면 클래스와 aria-label 을 같이 바꿔요. 하나만 바꾸면 보이는 것과 들리는 것이 달라져요.'],
    html: `<span class="light red" role="img" aria-label="빨간불"></span>
<span class="light yellow" role="img" aria-label="노란불"></span>
<span class="light green" role="img" aria-label="초록불"></span>`,
    code: `.light {
  --red: #54292e;
  --yellow: #564a26;
  --green: #21483a;
  display: inline-block;
  width: 46px;
  height: 116px;
  margin-right: 14px;
  border-radius: 14px;
  background:
    radial-gradient(circle at 50% 18%, var(--red) 14px, transparent 15px),
    radial-gradient(circle at 50% 50%, var(--yellow) 14px, transparent 15px),
    radial-gradient(circle at 50% 82%, var(--green) 14px, transparent 15px),
    #1f232c;
}

/* 켜진 등만 밝게 */
.red { --red: #ff4b4b; }
.yellow { --yellow: #ffd23e; }
.green { --green: #2fd07c; }`,
    see: ['fn-radial-gradient', 'fn-var', 'html:aria-label', 'idea-contrast', 'make-badge', 'make-battery'],
    kw: '신호등 그리기 빨간불 초록불 상태 표시 traffic light 혼잡도 등',
  },
  {
    id: 'make-suitcase', name: '여행 가방', ko: '골이 파인 몸통', cat: 'shape', lv: 2, kind: 'make',
    easy: '골이 파인 몸통에 손잡이와 바퀴를 단 여행 가방이에요. 여행 일정이나 짐 목록의 머리 그림으로 써요.',
    pro: '골은 repeating-linear-gradient() 로 그려요. 밝은 색 12px 과 어두운 색 3px 을 되풀이하고 그 사이를 1px 씩 섞었어요. 한 번이 17px 이에요. 너비를 17px 여섯 번에 12px 을 더한 114px 로 하면 양쪽 끝이 똑같이 밝은 색이에요. 손잡이는 아래 테두리를 없앤 상자예요. 몸통보다 먼저 그려져서 아래쪽이 가려져요. 바퀴는 요소의 배경이고, 몸통을 바닥에서 8px 띄워 반쯤 보이게 했어요.',
    tips: ['골의 색은 몸통색에서 조금만 어둡게 해요. 차이가 크면 파인 골이 아니라 줄무늬로 보여요.', '두 색을 변수로 빼 두면 여행마다 다른 색 가방을 보여 주기 쉬워요.'],
    html: `<div class="suitcase" role="img" aria-label="여행 가방"></div>`,
    code: `.suitcase {
  position: relative;
  width: 114px;
  height: 118px;
  background:
    radial-gradient(circle at 22px 110px, #2b3040 7px, transparent 8px),
    radial-gradient(circle at 92px 110px, #2b3040 7px, transparent 8px);
}
.suitcase::before,
.suitcase::after {
  content: '';
  position: absolute;
}

/* 손잡이 */
.suitcase::before {
  inset: 0 34px auto;
  height: 26px;
  border: 5px solid #7d8799;
  border-bottom: 0;
  border-radius: 9px 9px 0 0;
}

/* 몸통 */
.suitcase::after {
  inset: 26px 0 8px;
  border-radius: 16px;
  background: repeating-linear-gradient(
    90deg, #1f8a8a 0 12px, #166b6b 13px 16px, #1f8a8a 17px
  );
}`,
    see: ['fn-repeating-gradient', 'fn-gradient-stops', 'border', 'before', 'make-stripes', 'html:make-svg-suitcase'],
    kw: '캐리어 트렁크 짐 싸기 여행 짐 suitcase luggage 바퀴 가방 가방 그리기',
  },
] satisfies CssEntry[]

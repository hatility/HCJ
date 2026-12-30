// 만들기 · 움직임: @keyframes 로 만드는 움직임들. still 은 목록 그림을 멈춰 둘 자리예요
import type { CssEntry } from '../../types'

export default [
  {
    id: 'make-spinner', name: '도는 동그라미', ko: '기다리는 표시', cat: 'move', lv: 2, kind: 'make', still: 0.15,
    easy: '자료를 불러오는 동안 빙글빙글 도는 동그라미예요. 테두리의 한 쪽만 진하게 칠하고 끝없이 돌려요.',
    pro: 'border-radius: 50% 로 둥글게 만든 상자의 border-top-color 만 다른 색으로 둬요. 0.8초에 한 바퀴를 linear 로 돌려야 이음매가 안 보여요. 화면 낭독기를 위해 role="status" 를 달고 글을 같이 둬요. 움직임을 줄이도록 해 둔 사람에게는 더 천천히 돌려요.',
    tips: ['1초 안에 끝나는 일에는 보여 주지 않아요. 깜빡였다 사라지면 더 느리게 느껴져요.', '얼마나 남았는지 알 수 있으면 도는 동그라미보다 진행 막대가 나아요.'],
    html: `<p class="wait" role="status">
  <i class="spinner"></i>
  날씨를 불러오고 있어요
</p>`,
    code: `.wait {
  display: flex;
  align-items: center;
  gap: 12px;
}
.spinner {
  width: 32px;
  aspect-ratio: 1;
  box-sizing: border-box;
  border: 4px solid #dbe1ff;
  border-top-color: #3451c6;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to { rotate: 1turn; }
}
@media (prefers-reduced-motion: reduce) {
  .spinner { animation-duration: 3s; }
}`,
    see: ['animation', 'at-keyframes', 'make-ring-progress', 'make-btn-loading', 'rotate', 'html:progress'],
    kw: '로딩 스피너 로딩바 로더 빙글빙글 불러오는 중 기다림 loading spinner 로딩애니메이션 로딩스피너 로딩뱅글뱅글 뱅글뱅글',
  },
  {
    id: 'make-dots-loading', name: '통통 튀는 점 셋', ko: '적고 있다는 표시', cat: 'move', lv: 2, kind: 'make', still: 0.24,
    easy: '점 셋이 조금씩 늦게 차례로 뛰어요. 채팅에서 상대가 글을 적는 동안이나 답을 기다리는 동안 보여 줘요.',
    pro: '점 셋의 움직임은 똑같고 animation-delay 만 0.15초씩 달라요. 기다리는 것은 처음 한 번뿐이라 이 차이가 끝까지 이어져요. 한 번 뛴 점은 키프레임의 60% 부터 바닥에서 쉬어요. 쉬는 틈이 없으면 어느 점이 먼저인지 모르게 출렁이기만 해요. 움직임을 줄인 사람에게는 animation-name 만 바꿔서, 뛰는 대신 차례로 흐려지게 했어요.',
    tips: ['role="status" 는 안의 글이 바뀔 때 읽어 줘요. 빈 채로 미리 두고, 상대가 적기 시작하면 글과 점을 넣어요.', '점을 늘리면 한 번 도는 시간도 늘려요. 끝의 점이 뛰기 전에 첫 점이 다시 뛰면 차례가 안 보여요.'],
    html: `<p class="typing" role="status">
  가람이 적고 있어요
  <span class="dots"><i></i><i></i><i></i></span>
</p>`,
    code: `.typing {
  margin: 0;
  font-size: 14px;
}
.dots {
  display: flex;
  gap: 8px;
  width: max-content;
  margin-top: 6px;
  padding: 32px 26px 18px;
  border-radius: 24px 24px 24px 6px;
  background: #dbe1ff;
}
.dots i {
  width: 16px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #3451c6;
  animation: hop 1.2s ease-in-out infinite;
}
.dots i:nth-child(2) { animation-delay: 0.15s; }
.dots i:nth-child(3) { animation-delay: 0.3s; }

/* 한 번 뛴 점은 60% 부터 바닥에서 쉬어요 */
@keyframes hop {
  30% { translate: 0 -16px; }
  60%, 100% { translate: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .dots i { animation-name: dim; }
}
@keyframes dim {
  30% { opacity: 0.3; }
  60%, 100% { opacity: 1; }
}`,
    see: ['animation-delay', 'at-keyframes', 'translate', 'make-spinner', 'make-chat', 'html:role-status'],
    kw: '타이핑 표시 입력 중 점 세 개 로딩 말줄임표 움직이기 채팅 기다림 typing indicator dots loader',
  },
  {
    id: 'make-bar-loading', name: '지나가는 막대', ko: '끝을 모르는 진행 표시', cat: 'move', lv: 2, kind: 'make', still: 0.5,
    easy: '짧은 막대가 왼쪽에서 오른쪽으로 끝없이 지나가요. 얼마나 남았는지 모르는 일을 기다리는 동안 화면이나 카드의 맨 위에 둬요.',
    pro: '안의 조각을 translate 로 옮겨요. 퍼센트는 조각 자신의 너비가 기준이에요. 조각이 막대의 40% 라서 -100% 는 왼쪽 바깥, 250% 는 오른쪽 바깥이에요. left 나 width 를 움직이면 프레임마다 배치를 다시 셈해요. 자료를 불러오느라 바쁠 때 뚝뚝 끊기기 쉬워요. translate 는 배치를 건드리지 않아서 그때도 매끄러운 편이에요.',
    tips: ['얼마나 됐는지 알게 되면 aria-valuenow 를 적고 채워지는 막대로 바꿔요. 이 값이 없으면 끝을 모른다는 뜻이에요.', 'progress 태그도 value 를 빼면 같은 뜻이에요. 다만 생김새가 브라우저마다 달라서 꾸미기 까다로워요.'],
    html: `<section class="panel">
  <div class="bar" role="progressbar" aria-label="제주 지도"></div>
  <p>제주 지도를 불러오고 있어요</p>
</section>`,
    code: `.panel {
  width: 230px;
  overflow: hidden;
  border-radius: 14px;
  background: #eef0ff;
}
.panel p {
  margin: 0;
  padding: 32px 0 38px;
  text-align: center;
}
.bar {
  height: 10px;
  overflow: hidden;
  background: #c3ccf7;
}
.bar::before {
  content: '';
  display: block;
  width: 40%;
  height: 100%;
  border-radius: 99px;
  background: linear-gradient(90deg, transparent, #3451c6 60%);
  animation: pass 1.4s ease-in-out infinite;
}
@keyframes pass {
  from { translate: -100%; }
  to { translate: 250%; }
}

/* 움직임을 줄인 사람에게는 꽉 찬 막대가 천천히 밝아졌다 어두워져요 */
@media (prefers-reduced-motion: reduce) {
  .bar::before {
    width: 100%;
    background: #3451c6;
    animation: glow 1.5s ease-in-out infinite alternate;
  }
}
@keyframes glow {
  from { opacity: 0.3; }
}`,
    see: ['translate', 'overflow', 'idea-perf-animation', 'make-progress', 'html:progress', 'html:role-progressbar'],
    kw: '로딩바 로딩 막대 무한 진행 막대 프로그레스바 상단 로딩 불러오는 중 indeterminate progress bar',
  },
  {
    id: 'make-pulse', name: '두근두근', ko: '숨 쉬듯 커지는 표시', cat: 'move', lv: 2, kind: 'make', still: 0.7,
    easy: '점 뒤의 옅은 동그라미가 커졌다 작아지기를 되풀이해요. 녹음 중이나 실시간처럼 지금도 이어지는 일을 알려 줘요.',
    pro: '가운데 점은 가만히 있고, 같은 색의 ::after 만 커지면서 옅어져요. scale 은 그려진 모습만 키워서 옆의 글이 밀리지 않아요. 점의 width 를 키우면 글까지 프레임마다 흔들려요. alternate 를 적어서 키프레임에는 다 커진 모습 하나만 있으면 돼요. 처음 모습은 평소 값에서 가져오고, 돌아오는 길은 거꾸로 가요.',
    tips: ['한 화면에 하나만 둬요. 여기저기서 두근거리면 정작 볼 것이 안 보여요.', '1초에 세 번 넘게 번쩍이는 것은 발작을 일으킬 수 있어서 피해야 해요(WCAG 2.3.1).'],
    html: `<p class="rec">
  <i></i>
  <span><b>파도 소리 녹음 중</b>00:12</span>
</p>`,
    code: `.rec {
  display: flex;
  align-items: center;
  gap: 34px;
  margin: 0;
  padding: 24px 24px 24px 28px;
}
.rec b { display: block; }
.rec i {
  position: relative;
  width: 36px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #d9304f;
}
.rec i::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: inherit;
  opacity: 0.5;
  animation: pulse 0.9s ease-in-out infinite alternate;
}
@keyframes pulse {
  to {
    opacity: 0.15;
    scale: 2.4;
  }
}

/* 움직임을 줄인 사람에게는 옅은 동그라미를 멈춘 채로 남겨요 */
@media (prefers-reduced-motion: reduce) {
  .rec i::after {
    opacity: 0.25;
    scale: 1.7;
    animation: none;
  }
}`,
    see: ['scale', 'opacity', 'animation-direction', 'make-ripple-ring', 'make-heartbeat', 'make-badge'],
    kw: '펄스 깜빡이는 점 라이브 표시 실시간 녹화 중 빨간 점 맥박 강조 pulse live dot',
  },
  {
    id: 'make-ripple-ring', name: '퍼지는 고리', ko: '지금 자리 표시', cat: 'move', lv: 2, kind: 'make', still: 0.3,
    easy: '점에서 고리 둘이 번갈아 퍼지며 사라져요. 지도에서 지금 있는 곳을 알려 줄 때 써요.',
    pro: '고리는 다 퍼진 크기로 그려 두고 0.2배에서 시작해요. 작게 그려서 키우면 테두리도 그만큼 두꺼워져요. 둘째 고리의 animation-delay 는 -1.2초예요. 음수면 이미 그만큼 움직인 것으로 쳐서, 열자마자 반쯤 퍼진 채로 시작해요. 양수로 적으면 기다리는 동안 다 커진 고리가 멈춘 채 보여요. ease-out 이라 물결처럼 처음에 빠르고 끝에서 느려요.',
    tips: ['고리를 셋으로 늘릴 때는 한 번 도는 시간을 셋으로 나눠 -0.8s, -1.6s 처럼 미뤄요.', '여러 곳에 한꺼번에 쓰지 않아요. 가게나 숙소는 가만히 있는 핀으로 표시해요.'],
    html: `<div class="map" role="img" aria-label="지금 있는 자리를 표시한 지도">
  <span class="here"></span>
</div>`,
    code: `.map {
  position: relative;
  width: 224px;
  height: 120px;
  overflow: hidden;
  border-radius: 14px;
  background:
    linear-gradient(112deg, transparent 76%, #a9c9f5 0),
    linear-gradient(#fff 0 0) 0 24% / 100% 10px no-repeat,
    linear-gradient(#fff 0 0) 22% 0 / 10px 100% no-repeat,
    #cfe3c8;
}
.here {
  position: absolute;
  top: 54%;
  left: 50%;
  box-sizing: border-box;
  width: 24px;
  aspect-ratio: 1;
  border: 4px solid #fff;
  border-radius: 50%;
  background: #3451c6;
  translate: -50% -50%;
}
.here::before,
.here::after {
  content: '';
  position: absolute;
  inset: -42px;
  border: 3px solid #3451c6;
  border-radius: 50%;
  background: rgb(52 81 198 / 0.18);
  animation: spread 2.4s ease-out infinite;
}
.here::after { animation-delay: -1.2s; }
@keyframes spread {
  from { scale: 0.2; }
  to { opacity: 0; }
}

/* 움직임을 줄인 사람에게는 고리 하나만 멈춘 채로 보여요 */
@media (prefers-reduced-motion: reduce) {
  .here::before {
    scale: 0.6;
    animation: none;
  }
  .here::after { content: none; }
}`,
    see: ['animation-delay', 'scale', 'before', 'make-pulse', 'make-map-pin', 'js:geolocation'],
    kw: '현재 위치 내 위치 파동 레이더 물결 퍼지는 원 핑 효과 ping ripple location dot',
  },
  {
    id: 'make-fade-in', name: '스르르 나타나기', ko: '떠오르며 나타나기', cat: 'move', lv: 2, kind: 'make', still: 0.4,
    easy: '투명하고 조금 아래에 있던 것이 또렷해지며 제자리로 올라와요. 눌러서 펼친 글이나 새로 들어온 카드에 써요.',
    pro: '키프레임에는 from 하나만 적어요. to 를 빼면 평소 모습에서 끝나서, 움직임을 끄거나 못 쓰는 곳에서도 글이 보여요. 평소 규칙에 opacity: 0 을 적고 to 에서 되살리면, 움직임이 걸리지 않을 때 영영 안 보여요. display: none 이던 것이 보이게 되면 animation 은 처음부터 다시 돌아요. 그래서 체크할 때마다 새로 나타나요.',
    tips: ['옮기는 거리는 10px 에서 30px 이면 넉넉해요. 멀리서 날아오면 읽기까지 더 기다려야 해요.', '첫 화면의 큰 제목에는 걸지 않아요. 늦게 보이는 만큼 페이지가 느리다고 느껴요.'],
    html: `<input type="checkbox" id="rain" checked>
<label for="rain">비 소식 받기</label>
<div class="place">
  <p class="card"><b>아침 7시에 알려 드려요</b>우산이 필요한 날만요.</p>
</div>`,
    code: `label {
  display: inline-block;
  padding: 8px 4px;
  cursor: pointer;
}

/* 점선은 도착할 자리를 보여 주려고 그렸어요. 쓸 때는 지워요 */
.place {
  width: max-content;
  margin-bottom: 28px;
  border-radius: 14px;
}
:checked ~ .place { outline: 2px dashed #9aa5e8; }
.card {
  display: none;
  margin: 0;
  padding: 14px 20px;
  border-radius: 14px;
  background: #3451c6;
  color: #fff;
}
.card b {
  display: block;
  font-size: 20px;
}
:checked ~ .place .card {
  display: block;
  animation: fade-in 0.7s ease-out;
}
@keyframes fade-in {
  from {
    opacity: 0;
    translate: 0 26px;
  }
}

/* 움직임을 줄인 사람에게는 자리는 그대로 두고 흐림만 풀어요 */
@media (prefers-reduced-motion: reduce) {
  :checked ~ .place .card { animation-name: fade-only; }
}
@keyframes fade-only {
  from { opacity: 0; }
}`,
    see: ['opacity', 'translate', 'at-keyframes', 'at-starting-style', 'make-slide-in', 'html:input-checkbox'],
    kw: '페이드인 서서히 나타나기 등장 효과 부드럽게 보이기 스크롤 등장 나타나는 애니메이션 fade in up',
  },
  {
    id: 'make-slide-in', name: '옆에서 들어오기', ko: '밀려 나오는 옆 메뉴', cat: 'move', lv: 2, kind: 'make', still: 0.42, since: 2023,
    easy: '화면 밖에 있던 것이 옆에서 밀려 들어와요. 휴대폰 화면의 옆 메뉴나 알림을 보여 줄 때 써요.',
    pro: '메뉴는 처음부터 제자리에 두고, 출발할 때만 제 너비만큼 왼쪽으로 빼요. translate 의 -100% 는 제 너비라서 메뉴를 넓혀도 꼭 바깥에서 출발해요. left 를 바꿔도 비슷해 보이지만, 프레임마다 배치를 다시 셈해서 느린 기기에서는 끊겨요. 들어올 때는 빨리 와서 천천히 멈추는 ease-out 이 어울려요. details 로 만들 때는 조심해요. 안에 든 것에 걸면 크롬은 다시 열 때 움직이지 않으니, 펼쳐지는 칸인 ::details-content 에 걸어요.',
    tips: ['오른쪽에서 들어오게 하면 그동안 페이지가 옆으로 넓어져요. 부모에 overflow: clip 을 줘서 막아요.', '닫을 때는 바로 사라져요. 나가는 움직임까지 넣으려면 animation 대신 allow-discrete 를 적은 transition 을 걸어요. 파이어폭스에서는 아직 바로 사라져요.', '진짜 메뉴는 단추로 열어요. 누를 때 JS 로 nav 의 hidden 속성을 떼면, 그때마다 처음부터 움직여요.'],
    html: `<div class="app">
  <label><input type="checkbox" checked> 메뉴 열기</label>
  <nav>
    <a href="#">오늘 날씨</a>
    <a href="#">여행 기록</a>
  </nav>
</div>`,
    code: `.app {
  width: 230px;
  height: 148px;
  overflow: clip;
  border: 1px solid #c5cad3;
  border-radius: 14px;
  background: linear-gradient(#fff 44px, #eef0ff 0);
}
.app label {
  display: block;
  padding: 0 14px;
  font-weight: 700;
  line-height: 44px;
  cursor: pointer;
}
.app nav {
  display: none;
  width: 130px;
  height: 104px;
  background: #3451c6;
}
.app a {
  display: block;
  padding: 0 16px;
  color: #fff;
  line-height: 46px;
  text-decoration: none;
}
.app a:hover { background: #26399a; }
.app a:focus-visible {
  outline: 3px solid #ffd65a;
  outline-offset: -4px;
}
label:has(:checked) + nav {
  display: block;
  animation: slide-in 0.5s ease-out;
}
@keyframes slide-in {
  from { translate: -100%; }
}

/* 움직임을 줄인 사람에게는 옮기지 않고 흐림만 풀어요 */
@media (prefers-reduced-motion: reduce) {
  label:has(:checked) + nav { animation-name: fade; }
}
@keyframes fade {
  from { opacity: 0; }
}`,
    see: ['translate', 'overflow-clip', 'details-content', 'idea-perf-animation', 'make-fade-in', 'html:aria-expanded'],
    kw: '슬라이드 메뉴 사이드 메뉴 서랍 메뉴 드로어 옆으로 나오는 메뉴 햄버거 메뉴 slide in drawer',
  },
  {
    id: 'make-stagger', name: '차례로 나타나기', ko: '하나씩 이어 나오는 카드', cat: 'move', lv: 2, kind: 'make', still: 0.53, since: 2026,
    easy: '여러 개가 한꺼번에 나오지 않고 하나씩 이어서 나와요. 목록이나 카드 묶음을 펼칠 때 눈이 차례를 따라가요.',
    pro: 'sibling-index() 는 형제 가운데 몇째인지를 숫자로 줘요. 이 수를 곱해 animation-delay 를 적으면 뒤의 것일수록 늦게 출발해요. 기다리는 동안에는 키프레임이 걸리지 않아요. backwards 가 없으면 다 보이던 카드가 갑자기 사라졌다가 나타나요. 이 함수를 모르는 브라우저는 그 줄만 버려서 다섯이 한꺼번에 나와요. 파이어폭스는 154 판(2026년 8월)부터 알아들어요.',
    tips: ['모르는 브라우저까지 챙기려면 li 마다 style="--i: 2" 처럼 적고, 그 값을 var(--i) 로 곱해요.', '수가 많으면 끝의 것이 한참 뒤에 나와요. min(sibling-index() * 90ms, 600ms) 처럼 끝을 정해 둬요.'],
    html: `<input type="checkbox" id="show" checked>
<label for="show">이번 주 날씨</label>
<ol class="week">
  <li>월<b>3도</b></li>
  <li>화<b>5도</b></li>
  <li>수<b>8도</b></li>
  <li>목<b>9도</b></li>
  <li>금<b>6도</b></li>
</ol>`,
    code: `label {
  display: inline-block;
  padding: 8px 4px;
  cursor: pointer;
}
.week {
  display: none;
  gap: 6px;
  margin: 0 0 34px;
  padding: 0;
  list-style: none;
}
:checked ~ .week { display: flex; }
.week li {
  width: 46px;
  padding: 10px 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  text-align: center;
  animation: rise 0.5s ease-out backwards;
  animation-delay: calc(sibling-index() * 90ms);
}
.week b { display: block; }
@keyframes rise {
  from {
    opacity: 0;
    translate: 0 34px;
  }
}

/* 움직임을 줄인 사람에게는 기다리지 않고 한꺼번에 보여 줘요 */
@media (prefers-reduced-motion: reduce) {
  .week li { animation: none; }
}`,
    see: ['fn-sibling-index', 'animation-delay', 'animation-fill-mode', 'make-fade-in', 'make-dots-loading', 'fn-calc'],
    kw: '순서대로 나타나기 하나씩 등장 목록 애니메이션 시차 지연 계단식 따닥따닥 stagger delay list',
  },
  {
    id: 'make-bounce', name: '튀는 공', ko: '눌렸다 펴지는 공', cat: 'move', lv: 2, kind: 'make', still: 0.02,
    easy: '공이 떨어져 바닥에서 납작하게 눌렸다가 펴지며 다시 튀어 올라요. 눌리는 모습이 있어야 말랑한 공처럼 보여요.',
    pro: '떨어질 때는 점점 빨라지고 오를 때는 점점 느려져야 공 같아요. 그래서 키프레임 안에 animation-timing-function 을 따로 적었어요. 이 값은 그 키프레임에서 다음 키프레임까지만 쓰여요. 90% 에서 10% 까지는 바닥에 닿아 있는 때라 자리는 그대로 두고 모양만 바꿔요. 위아래로 누른 만큼 옆으로 늘여야 부피가 그대로인 것처럼 보여요. transform-origin 이 bottom 이라 눌려도 바닥에서 뜨지 않아요.',
    tips: ['튀는 높이를 키우면 시간도 늘려요. 높이가 네 배면 시간은 두 배가 자연스러워요.', '튀는 단추처럼 눌러야 하는 것에는 쓰지 않아요. 움직이는 것은 누르기 어려워요.'],
    html: `<span class="spot"><i class="ball"></i></span>
<span class="spot second"><i class="ball"></i></span>`,
    code: `.spot {
  position: relative;
  display: inline-block;
  width: 108px;
  height: 146px;
}

/* 둘째 공은 반 박자 먼저 가 있어요 */
.second { --delay: -0.5s; }
.ball,
.spot::before {
  position: absolute;
  bottom: 6px;
  left: 18px;
  width: 72px;
  animation: bounce 1s var(--delay, 0s) infinite;
}
.ball {
  aspect-ratio: 1;
  border-radius: 50%;
  background: conic-gradient(
    #d9304f 60deg, #fff 0 120deg, #3451c6 0 180deg,
    #fff 0 240deg, #ffc233 0 300deg, #fff 0
  );
  box-shadow: inset 0 0 0 2px #16205e;
  transform-origin: bottom;
}
@keyframes bounce {
  0%, 100% { scale: 1.25 0.7; }
  10% {
    translate: 0;
    scale: 1;
    animation-timing-function: ease-out;
  }
  50% {
    translate: 0 -66px;
    animation-timing-function: ease-in;
  }
  90% {
    translate: 0;
    scale: 1;
  }
}

/* 바닥의 그림자 */
.spot::before {
  content: '';
  bottom: 0;
  height: 13px;
  border-radius: 50%;
  background: rgb(16 24 40 / 0.35);
  animation-name: shade;
}
@keyframes shade {
  50% { scale: 0.5; }
}
@media (prefers-reduced-motion: reduce) {
  .ball, .spot::before { animation: none; }
}`,
    see: ['animation-timing-function', 'transform-origin', 'scale', 'make-float', 'make-dots-loading', 'js:make-bounce-ball'],
    kw: '바운스 통통 튀기기 공 튀기기 스쿼시 앤 스트레치 탄성 말랑 비치볼 bounce squash stretch',
  },
  {
    id: 'make-shake', name: '도리도리', ko: '틀렸다고 흔들리는 칸', cat: 'move', lv: 2, kind: 'make', still: 0.3, since: 2023,
    easy: '잘못 적은 칸이 고개를 젓듯 좌우로 짧게 흔들려요. 비밀번호나 번호를 틀렸을 때 어느 칸인지 바로 알려 줘요.',
    pro: '흔들리는 폭을 9px, 8px, 6px, 3px 로 점점 줄여서 스스로 멈추는 것처럼 보여요. 마지막 키프레임을 안 적으면 제자리로 돌아와요. :user-invalid 는 사람이 적고 나간 뒤에야 맞는지를 봐서, 처음 적는 동안에는 흔들리지 않아요. 한 번 나갔다 온 칸은 적는 동안에도 바로 봐요. 예약 번호처럼 서버만 아는 틀림은 aria-invalid="true" 로 알려요. 두 경우를 한 규칙으로 묶었어요.',
    tips: ['흔들기만 하면 무엇이 틀렸는지 몰라요. 까닭을 글로 적고 aria-describedby 로 칸에 이어요.', '또 틀렸을 때 다시 흔들려면, 보낼 때 aria-invalid 를 떼고 서버의 답이 온 뒤에 붙여요. 한꺼번에 떼었다 붙이면 안 흔들려요.'],
    html: `<form>
  <label for="zip">우편번호</label>
  <input id="zip" inputmode="numeric" pattern="\\d{5}" value="06321">
  <label for="book">예약 번호</label>
  <input id="book" value="A-1224" aria-invalid="true"
    aria-describedby="why">
  <p id="why">그런 예약이 없어요.</p>
</form>`,
    code: `form {
  display: grid;
  grid-template-columns: max-content 140px;
  align-items: center;
  gap: 12px 14px;
  padding: 0 12px;
}
input {
  box-sizing: border-box;
  width: 100%;
  height: 42px;
  padding: 0 12px;
  border: 2px solid #7a86ad;
  border-radius: 10px;
  font: inherit;
}
input:focus-visible { outline: 3px solid #3451c6; }
#why {
  grid-column: 2;
  margin: -8px 0 0;
  color: #b3202f;
  font-size: 13px;
}

input:is(:user-invalid, [aria-invalid='true']) {
  border-color: #d9304f;
  background: #fff0f2;
  animation: shake 0.45s;
}
@keyframes shake {
  15% { translate: -9px; }
  35% { translate: 8px; }
  55% { translate: -6px; }
  75% { translate: 3px; }
}

/* 움직임을 줄인 사람에게는 빨간 테두리만 보여요 */
@media (prefers-reduced-motion: reduce) {
  input:is(:user-invalid, [aria-invalid='true']) { animation: none; }
}`,
    see: ['user-invalid', 'html:aria-invalid', 'html:aria-describedby', 'at-keyframes', 'translate', 'js:make-validate'],
    kw: '흔들기 효과 로그인 실패 비밀번호 틀림 입력 오류 쉐이크 좌우 떨림 잘못된 값 shake error',
  },
  {
    id: 'make-swing', name: '흔들리는 간판', ko: '못에 걸려 흔들리는 판', cat: 'move', lv: 2, kind: 'make', still: 0.94,
    easy: '못에 걸린 간판이 바람에 좌우로 흔들려요. 가게 안내나 휴일 알림을 재미있게 보여 줄 때 써요.',
    pro: 'rotate 는 transform-origin 을 축으로 돌아요. 초깃값은 상자의 한가운데라서 그대로 두면 시소처럼 돌아요. 축을 못이 있는 곳, 곧 상자의 위쪽 바깥 44px 로 옮겼어요. 세로 값은 상자의 위쪽에서 재니 음수로 적어요. 흔들리는 추는 양 끝에서 느리고 가운데에서 빨라요. ease-in-out 과 alternate 를 같이 쓰면 그 빠르기가 나와요.',
    tips: ['각도는 10도 안쪽이면 잔잔한 바람, 20도를 넘으면 거센 바람처럼 보여요.', '축 자리를 모르겠으면 rotate 를 크게 주고 멈춰 둔 채 transform-origin 을 바꿔 봐요.'],
    html: `<div class="wall">
  <p class="sign">빈방 있어요</p>
</div>`,
    code: `.wall { padding: 50px 24px 22px; }
.sign {
  position: relative;
  width: max-content;
  margin: 0;
  padding: 12px 24px;
  border: 4px solid #5b3a1e;
  border-radius: 10px;
  background: #ffd65a;
  font-size: 20px;
  font-weight: 700;
  transform-origin: 50% -44px;
  animation: swing 1.4s ease-in-out infinite alternate;
}

/* 끈: 네모의 두 변만 그리고 45도 돌려 세웠어요 */
.sign::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  width: 62px;
  aspect-ratio: 1;
  border: solid #5b3a1e;
  border-width: 3px 0 0 3px;
  translate: -50% -50%;
  rotate: 45deg;
}

/* 못 */
.sign::after {
  content: '';
  position: absolute;
  top: -54px;
  left: calc(50% - 6px);
  width: 12px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #16205e;
}
@keyframes swing {
  from { rotate: -9deg; }
  to { rotate: 9deg; }
}

@media (prefers-reduced-motion: reduce) {
  .sign { animation: none; }
}`,
    see: ['transform-origin', 'rotate', 'animation-direction', 'ease-in-out', 'make-float', 'make-shake'],
    kw: '흔들흔들 진자 시계추 매달린 간판 현수막 종 그네 바람 swing pendulum sign',
  },
  {
    id: 'make-float', name: '둥둥 떠 있기', ko: '위아래로 떠 있는 풍선', cat: 'move', lv: 2, kind: 'make', still: 0.92,
    easy: '풍선이 위아래로 천천히 오르내려서 떠 있는 것처럼 보여요. 첫 화면의 그림이나 빈 화면의 안내 그림에 써요.',
    pro: '키프레임에는 맨 아래와 맨 위만 적고 alternate 로 오가게 해요. ease-in-out 이라 위와 아래에서 잠깐 머무는 듯해요. linear 로 바꾸면 벽에 부딪혀 튕기는 것처럼 보여요. 그림자를 함께 움직이면 높이가 느껴져요. 풍선이 오르면 그림자는 작고 옅어져요. 둘의 시간과 빠르기가 같아야 어긋나지 않아요.',
    tips: ['옮기는 거리는 그림 높이의 10분의 1에서 5분의 1쯤이 잔잔해요. 더 크면 떠 있는 게 아니라 오르내리는 승강기 같아요.', '여럿을 띄울 때는 시간을 2.4초, 3.1초처럼 다르게 줘요. 같으면 한 덩어리로 움직여요.'],
    html: `<div class="sky" role="img" aria-label="하늘에 떠 있는 열기구">
  <svg class="balloon" viewBox="0 0 60 84">
    <path fill="#d9304f"
      d="M30 2a28 28 0 0 1 28 28c0 15-13 26-19 36H21C15 56 2 45 2 30A28
        28 0 0 1 30 2Z"/>
    <path fill="#ffd65a"
      d="M30 2c9 7 13 17 13 28s-5 26-8 36H25c-3-10-8-25-8-36S21 9 30 2Z"/>
    <path stroke="#5b3a1e" stroke-width="2" d="m23 66 2 8M37 66l-2 8"/>
    <rect x="23" y="73" width="14" height="10" rx="2" fill="#5b3a1e"/>
  </svg>
</div>`,
    code: `.sky {
  position: relative;
  width: 224px;
  height: 140px;
  overflow: hidden;
  border-radius: 14px;
  background:
    radial-gradient(30px 12px at 40px 40px, #fff 96%, transparent),
    radial-gradient(22px 9px at 186px 66px, #fff 96%, transparent),
    linear-gradient(#9cc2f5, #dcebff 80%, #8fbf8a 0);
}
.balloon {
  position: absolute;
  top: 16px;
  left: 82px;
  width: 60px;
  animation: float 2.4s ease-in-out infinite alternate;
}
@keyframes float {
  from { translate: 0 12px; }
  to { translate: 0 -8px; }
}

/* 땅에 비친 그림자 */
.sky::after {
  content: '';
  position: absolute;
  bottom: 8px;
  left: 84px;
  width: 56px;
  height: 11px;
  border-radius: 50%;
  background: rgb(16 24 40 / 0.4);
  animation: shade 2.4s ease-in-out infinite alternate;
}
@keyframes shade {
  to {
    opacity: 0.5;
    scale: 0.6;
  }
}

@media (prefers-reduced-motion: reduce) {
  .balloon, .sky::after { animation: none; }
}`,
    see: ['translate', 'animation-direction', 'ease-in-out', 'make-bounce', 'make-cloud', 'html:svg-path'],
    kw: '떠다니는 효과 위아래 움직임 공중에 뜬 열기구 풍선 둥실둥실 부유 float hover 빈 화면 그림',
  },
  {
    id: 'make-flip-card', name: '뒤집히는 카드', ko: '앞면과 뒷면이 있는 카드', cat: 'move', lv: 3, kind: 'make', since: 2022,
    easy: '누르면 카드가 빙글 돌아 뒷면이 보여요. 낱말 외우기 카드나 그림 뒤에 설명을 숨긴 소개 카드에 써요.',
    pro: '앞면과 뒷면을 같은 그리드 칸에 겹치고 뒷면은 미리 반 바퀴 돌려 둬요. backface-visibility: hidden 이 등을 보이는 면을 감춰서 늘 한 면만 보여요. 누르면 두 면이 같은 쪽으로 반 바퀴씩 돌아서 한 장처럼 보여요. 두 면을 저마다 돌리니 transform-style: preserve-3d 는 없어도 돼요. perspective 는 돌아가는 면의 부모에 줘요. 없으면 납작하게 좁아졌다 넓어질 뿐이에요.',
    tips: ['올렸을 때 뒤집으면 손가락으로 쓰는 화면에서 뒷면을 보기 어려워요. 체크 상자면 누르기와 스페이스 키로 뒤집혀요.', '감춘 면의 글도 낭독기는 읽어요. 답을 숨기는 문제 카드라면 JS 로 뒷면의 aria-hidden 도 같이 바꿔요.'],
    html: `<div class="cards">
  <label class="flip">
    <input type="checkbox">
    <span class="front">서울</span>
    <span class="back">맑음<b>3도</b></span>
  </label>
  <label class="flip half">
    <input type="checkbox">
    <span class="front">부산</span>
    <span class="back">흐림<b>9도</b></span>
  </label>
  <label class="flip">
    <input type="checkbox" checked>
    <span class="front">제주</span>
    <span class="back">비<b>12도</b></span>
  </label>
</div>`,
    code: `.cards {
  display: flex;
  gap: 12px;
}
.flip {
  display: grid;
  width: 76px;
  height: 108px;
  perspective: 320px;
  cursor: pointer;
}
.flip input {
  position: absolute;
  opacity: 0;
}
.flip span {
  grid-area: 1 / 1;
  display: grid;
  place-content: center;
  border-radius: 12px;
  text-align: center;
  backface-visibility: hidden;
  transition: rotate 0.6s;
}
.front {
  background: #3451c6;
  color: #fff;
  font-size: 20px;
  font-weight: 700;
  rotate: y 0deg;
}
.back {
  background: #ffd65a;
  rotate: y 180deg;
}
.back b { font-size: 22px; }

/* .half 는 뒤집히는 중인 모습을 보여 주려고 멈춰 두었어요 */
.half .front { rotate: y -52deg; }
.half .back { rotate: y 128deg; }

.flip input:checked ~ .front { rotate: y -180deg; }
.flip input:checked ~ .back { rotate: y 0deg; }
.flip input:focus-visible ~ span {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .flip span { transition: none; }
}`,
    see: ['backface-visibility', 'perspective', 'transform-style', 'rotate', 'html:input-checkbox', 'js:make-memory-cards'],
    kw: '카드뒤집기 플립카드 플립 카드 카드 뒤집기 앞뒤 낱말 카드 단어 카드 3D 회전 뒷면 보기 flip card 카드뒤집는효과',
  },
  {
    id: 'make-zoom-photo', name: '올리면 커지는 사진', ko: '틀 안에서 커지는 사진', cat: 'move', lv: 2, kind: 'make',
    easy: '마우스를 올리면 틀은 그대로인데 안의 사진만 천천히 커져요. 누를 수 있는 사진이라고 알려 줘요.',
    pro: '커지는 것은 사진이고 틀에는 overflow: hidden 이 있어서 넘친 만큼 잘려요. scale 은 배치를 바꾸지 않아서 옆의 사진이 밀리지 않아요. transition 은 올렸을 때의 규칙이 아니라 평소 규칙에 적어요. 그래야 마우스를 떼었을 때도 천천히 돌아와요. 커지는 중심은 transform-origin 으로 바꿔요. 얼굴이나 해가 있는 쪽으로 옮기면 그곳이 덜 밀려나요.',
    tips: ['1.1배에서 1.2배면 넉넉해요. 여기서는 잘 보이게 1.35배로 했어요. 더 키우면 사진이 흐려지고 많이 잘려요.', '글은 사진과 따로 둬요. 틀을 통째로 키우면 글자까지 커지며 흔들려 보여요.', '키보드로 왔을 때도 커지게 :focus-visible 을 같이 적어요.'],
    html: `<div class="row">
  <a class="photo" href="#">
    <img src="mountain.svg" alt="">
    <b>제주 여행</b>
  </a>
  <a class="photo on" href="#">
    <img src="mountain.svg" alt="">
    <b>올렸을 때</b>
  </a>
</div>`,
    code: `.row {
  display: flex;
  gap: 12px;
}
.photo {
  position: relative;
  width: 120px;
  height: 116px;
  overflow: hidden;
  border-radius: 12px;
}
.photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: scale 0.5s;
}

/* .on 은 다 커진 모습을 견줘 보려고 두었어요 */
.photo:hover img,
.photo:focus-visible img,
.on img { scale: 1.35; }
.photo b {
  position: absolute;
  inset: auto 0 0;
  padding: 18px 10px 6px;
  background: linear-gradient(transparent, rgb(0 0 0 / 0.75));
  color: #fff;
  font-size: 14px;
}
.photo:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .photo img { transition: none; }
  .photo:hover img,
  .photo:focus-visible img { scale: none; }
}`,
    see: ['overflow', 'scale', 'transition', 'object-fit', 'transform-origin', 'make-gallery'],
    kw: '이미지 확대 호버 줌 마우스 올리면 확대 썸네일 커지기 사진 확대 효과 hover zoom image',
  },
  {
    id: 'make-marquee', name: '흐르는 글 띠', ko: '끝없이 이어지는 소식', cat: 'move', lv: 3, kind: 'make', still: 0.37, since: 2023,
    easy: '짧은 소식들이 옆으로 흐르면서 끊기지 않고 이어져요. 날씨 속보나 함께하는 곳의 이름을 한 줄로 보여 줄 때 써요.',
    pro: '똑같은 목록을 둘 이어 두고 둘 다 제 너비만큼, 곧 -100% 씩 왼쪽으로 옮겨요. 한 바퀴가 끝나면 둘째가 첫째의 처음 자리에 와 있어서 되돌아가는 순간이 안 보여요. 목록의 끝에도 사이 간격과 같은 padding 을 둬야 이음매가 벌어지거나 붙지 않아요. 둘째 목록은 눈속임이라 aria-hidden="true" 로 낭독기에서 빼요.',
    tips: ['5초 넘게 저절로 움직이는 글은 멈출 방법이 있어야 해요(WCAG 2.2.2). 올렸을 때 멈추는 것만으로는 모자라요.', '글이 띠보다 짧으면 뒤쪽이 비어 보여요. 목록 하나가 띠의 너비보다 길게 채워요.', '꼭 읽어야 하는 공지는 흐르게 하지 않아요. 지나가 버리면 기다려야 해요.'],
    html: `<div class="news">
  <div class="lane">
    <ul>
      <li>서울 맑음 3도</li>
      <li>부산 흐림 9도</li>
      <li>제주 비 12도</li>
    </ul>
    <ul aria-hidden="true">
      <li>서울 맑음 3도</li>
      <li>부산 흐림 9도</li>
      <li>제주 비 12도</li>
    </ul>
  </div>
  <label><input type="checkbox"> 멈추기</label>
</div>`,
    code: `.news { width: 250px; }
.lane {
  display: flex;
  overflow: hidden;
  border-radius: 12px;
  background: #16205e;
  color: #ffd65a;
  font-weight: 700;
}
.lane ul {
  flex: none;
  display: flex;
  gap: 32px;
  margin: 0;
  padding: 16px 32px 16px 0;
  list-style: none;
  animation: flow 9s linear infinite;
}
@keyframes flow {
  to { translate: -100%; }
}

/* 올렸을 때나 '멈추기' 를 켰을 때 그 자리에 멈춰요 */
.lane:hover ul,
.news:has(:checked) ul { animation-play-state: paused; }
.news label {
  display: block;
  width: max-content;
  padding: 8px 0;
  font-size: 14px;
  cursor: pointer;
}

/* 움직임을 줄인 사람은 손으로 밀어서 읽어요 */
@media (prefers-reduced-motion: reduce) {
  .lane { overflow-x: auto; }
  .lane ul { animation: none; }
  .lane [aria-hidden] { display: none; }
}`,
    see: ['translate', 'animation-play-state', 'html:aria-hidden', 'html:old-marquee', 'has', 'make-scroll-row'],
    kw: '마퀴 전광판 흐르는 글씨 흘러가는 텍스트 무한 롤링 로고 슬라이드 자막 뉴스 띠 ticker marquee 글자흐르게 흐르는글자',
  },
  {
    id: 'make-number-up', name: '올라가는 숫자', ko: '고르면 세어 올리는 숫자', cat: 'move', lv: 3, kind: 'make', since: 2024,
    easy: '숫자가 뚝 바뀌지 않고 차르르 세어 올라가요. 걸은 거리나 찍은 사진 수처럼 자랑하고 싶은 숫자에 써요.',
    pro: 'content 의 글은 부드럽게 이어지지 않아서 숫자는 변수 --n 에 둬요. @property 로 정수라고 등록하면 84 와 312 사이를 차례로 지나가요. 등록하지 않은 변수는 중간값이 없어서 바로 바뀌어요. counter-reset 이 그 수를 카운터로 옮기고 counter() 가 글자로 적어요. 사파리에서는 그 사이가 소수로 나와서, calc() 로 감싸 정수로 반올림해요. @starting-style 은 처음 열었을 때 0 부터 세게 해요. 평소 규칙보다 선택자가 약하면 지니 같은 선택자로 뒤에 적어요. 막대의 길이도 같은 --n 을 써서 숫자와 함께 자라요.',
    tips: ['font-variant-numeric: tabular-nums 가 없으면 숫자마다 폭이 달라서 세는 동안 글이 떨려요.', 'counter() 는 1,280 처럼 쉼표를 넣지 못해요. 네 자리부터는 JS 의 toLocaleString() 으로 적는 편이 나아요.', '가상 요소의 글은 복사도 찾기도 안 돼요. 꼭 남겨야 하는 값은 본문에도 적어요.'],
    html: `<fieldset class="stat">
  <legend>걸은 거리</legend>
  <label><input type="radio" name="year" value="last"> 지난해</label>
  <label><input type="radio" name="year" checked> 올해</label>
  <p class="km"></p>
</fieldset>`,
    code: `@property --n {
  syntax: '<integer>';
  inherits: true;
  initial-value: 0;
}
.km {
  --n: 312;
  margin: 10px 0 0;
  padding-bottom: 14px;
  background:
    linear-gradient(#ffb52e 0 0) bottom left no-repeat,
    linear-gradient(#e4e7ee 0 0) bottom left / 100% 10px no-repeat;
  background-size: calc(var(--n, 312) / 4 * 1%) 10px, 100% 10px;
  color: #3451c6;
  font-size: 46px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
  counter-reset: n calc(var(--n, 312));
  transition: --n 1.4s ease-out;
}
.stat:has([value='last']:checked) .km { --n: 84; }

/* 처음 열었을 때는 0 부터 세요 */
@starting-style {
  .km { --n: 0; }
}
.km::before { content: counter(n); }
.km::after {
  content: 'km';
  margin-left: 6px;
  color: #555b66;
  font-size: 20px;
}

.stat {
  width: 210px;
  padding: 10px 16px 18px;
  border: 1px solid #c5cad3;
  border-radius: 14px;
}
.stat label {
  display: inline-block;
  margin-right: 10px;
  padding: 8px 0;
  cursor: pointer;
}

@media (prefers-reduced-motion: reduce) {
  .km { transition: none; }
}`,
    see: ['at-property', 'fn-counter', 'counter-reset', 'at-starting-style', 'font-variant-numeric', 'js:to-locale-string'],
    kw: '카운트 업 숫자 애니메이션 숫자 올리기 통계 숫자 세기 카운터 0부터 올라가는 count up number',
  },
  {
    id: 'make-gradient-move', name: '흐르는 바탕색', ko: '천천히 물드는 배경', cat: 'move', lv: 2, kind: 'make', still: 0.42,
    easy: '새벽에서 밤까지의 하늘색이 배경을 천천히 지나가요. 첫 화면의 큰 배경을 은은하게 살아 있게 해요.',
    pro: '색을 바꾸는 것이 아니라 상자보다 네 배 넓은 그라디언트를 옆으로 밀어요. background-position 의 퍼센트는 남는 폭에 대한 비율이에요. 0% 는 왼쪽 끝끼리, 100% 는 오른쪽 끝끼리 맞춘 자리예요. 배경의 자리를 바꾸면 프레임마다 다시 칠해야 해요. 화면을 다 덮는 큰 배경이 버벅이면, 넓은 ::before 에 색을 깔고 translate 로 밀어요.',
    tips: ['글자색은 지나가는 모든 색과 대비가 나야 해요. 가장 밝은 색에서 4.5:1 을 넘는지 봐요.', 'alternate 를 빼면 밤에서 새벽으로 뚝 끊겨요. 갔던 길을 되돌아오게 하면 이음매를 맞출 일이 없어요.'],
    html: `<header class="sky">
  <h2>오늘의 하늘</h2>
  <p>새벽부터 밤까지</p>
</header>`,
    code: `.sky {
  width: 200px;
  padding: 34px 24px;
  border-radius: 16px;
  background:
    linear-gradient(
      100deg, #26307a, #8a3f9e 22%, #c23a5e 40%, #b3480f 52%,
      #2f6db3 74%, #16205e
    )
    0 / 400%;
  color: #fff;
  animation: drift 16s ease-in-out infinite alternate;
}
@keyframes drift {
  to { background-position: 100%; }
}
.sky h2,
.sky p { margin: 0; }

/* 움직임을 줄인 사람에게는 노을에서 멈춰 둬요 */
@media (prefers-reduced-motion: reduce) {
  .sky {
    background-position: 40%;
    animation: none;
  }
}`,
    see: ['background-position', 'background-size', 'fn-linear-gradient', 'idea-perf-animation', 'make-btn-gradient', 'make-mesh'],
    kw: '움직이는 그라데이션 배경 애니메이션 그라디언트 움직이기 색 변하는 배경 오로라 animated gradient',
  },
  {
    id: 'make-rain', name: '내리는 비', ko: '두 겹으로 내리는 빗줄기', cat: 'move', lv: 3, kind: 'make', still: 0.35,
    easy: '비스듬한 빗줄기가 앞뒤 두 겹으로 쏟아져요. 비 오는 날의 날씨 화면이나 여행 기록의 배경에 써요.',
    pro: '빗줄기 하나는 아주 길쭉한 radial-gradient() 예요. 72×100px 칸에 셋을 그려 바둑판처럼 깔고, 꼭 한 칸(100px)만큼 내려요. 끝과 처음의 모습이 같아서 이음매가 안 보여요. 내려오는 동안 위가 비지 않게 한 칸 넘게 위로 늘려 뒀어요. transform 은 앞에 적은 rotate() 가 방향까지 돌려서 빗줄기가 기운 쪽으로 떨어져요. 뒤의 겹은 옅고 느려서 멀어 보여요.',
    tips: ['한 칸의 높이를 바꾸면 키프레임의 거리도 같은 값으로 바꿔요. 다르면 한 바퀴마다 툭 튀어요.', '글 위에 깔 때는 pointer-events: none 을 줘요. 없으면 비에 가려 단추가 눌리지 않아요.'],
    html: `<div class="rain" role="img" aria-label="비 오는 날의 노란 우산">
  <svg viewBox="0 0 120 96">
    <path fill="none" stroke="#16205e" stroke-width="5"
      stroke-linecap="round" d="M60 14v66a9 9 0 0 1-18 0"/>
    <path fill="#ffd65a" d="M8 60a52 50 0 0 1 104 0q-13-9-26 0-13-9-26
      0-13-9-26 0-13-9-26 0Z"/>
  </svg>
</div>`,
    code: `.rain {
  position: relative;
  display: grid;
  place-items: end center;
  width: 230px;
  height: 140px;
  overflow: hidden;
  border-radius: 14px;
  background: linear-gradient(#4b5f8f, #8ea3cc);
}
.rain svg { width: 120px; }
.rain::before,
.rain::after {
  content: '';
  position: absolute;
  inset: -120px -30px -20px;
  background:
    radial-gradient(1.5px 14px at 14px 24px, #fff, transparent),
    radial-gradient(1.5px 14px at 40px 72px, #fff, transparent),
    radial-gradient(1.5px 14px at 62px 44px, #fff, transparent);
  background-size: 72px 100px;
  transform: rotate(10deg);
  animation: fall 0.6s linear infinite;
}

/* 뒤의 겹: 자리를 비켜 놓고, 옅고 느리게 */
.rain::before {
  background-position: 30px 50px;
  opacity: 0.45;
  animation-duration: 1s;
}
@keyframes fall {
  to { transform: rotate(10deg) translateY(100px); }
}

@media (prefers-reduced-motion: reduce) {
  .rain::before, .rain::after { animation: none; }
}`,
    see: ['fn-radial-gradient', 'background-size', 'fn-transform', 'make-snow', 'make-raindrop', 'make-umbrella'],
    kw: '비 오는 효과 빗방울 애니메이션 장마 우산 날씨 배경 빗줄기 rain effect',
  },
  {
    id: 'make-snow', name: '내리는 눈', ko: '빠르기가 다른 눈송이', cat: 'move', lv: 3, kind: 'make', still: 0.3,
    easy: '크고 작은 눈송이가 저마다 다른 빠르기로 내려와요. 겨울 날씨 화면이나 연말 인사에 써요.',
    pro: '점무늬 배경을 아홉 겹 깔고 큰 눈, 중간 눈, 작은 눈의 차례로 세 번 되풀이했어요. background-size 와 background-position 은 셋만 적어도 돼요. 모자라면 처음 값부터 다시 짝을 지어요. 큰 눈은 많이, 작은 눈은 조금 내려서 가깝고 먼 느낌이 나요. 옮기는 거리가 무늬 칸에 딱 떨어져서 되돌아갈 때 안 튀어요. 배경을 옮기면 프레임마다 다시 칠하니, 화면을 다 덮을 때는 겹마다 요소를 두고 translate 로 내려요.',
    tips: ['옆으로도 한 칸을 옮겨서 바람에 날리는 듯해요. 옆의 값 셋을 0 으로 바꾸면 곧게 내려요.', '글 뒤에 깔 때는 눈을 옅게 해요. 흰 점이 글자 사이를 지나가면 읽기 어려워요.'],
    html: `<div class="snow" role="img" aria-label="눈 내리는 밤의 작은 집">
  <svg viewBox="0 0 230 70">
    <path fill="#5f7fc4" d="M24 54 42 16l18 38ZM176 56l14-32 14 32Z"/>
    <path fill="#b3400a" d="M98 36h46v24H98z"/>
    <path fill="#fff" d="m90 38 31-24 31 24Z"/>
    <path fill="#ffd65a" d="M114 43h14v12h-14z"/>
    <path fill="#eef3ff" d="M0 56q60-12 120 0t110-2v16H0Z"/>
  </svg>
</div>`,
    code: `.snow {
  position: relative;
  display: grid;
  align-items: end;
  width: 230px;
  height: 140px;
  overflow: hidden;
  border-radius: 14px;
  background: linear-gradient(#16205e, #4a64a8);
}

/* 큰 눈, 중간 눈, 작은 눈의 차례를 세 번 되풀이해요 */
.snow::before {
  --big: #fff 3.5px, transparent 4.5px;
  --mid: #fff 2.2px, transparent 3.2px;
  --small: #cfdcff 1px, transparent 2px;
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 18px 20px, var(--big)),
    radial-gradient(circle at 34px 70px, var(--mid)),
    radial-gradient(circle at 12px 14px, var(--small)),
    radial-gradient(circle at 92px 66px, var(--big)),
    radial-gradient(circle at 70px 24px, var(--mid)),
    radial-gradient(circle at 46px 38px, var(--small)),
    radial-gradient(circle at 52px 108px, var(--big)),
    radial-gradient(circle at 8px 44px, var(--mid)),
    radial-gradient(circle at 26px 60px, var(--small));
  background-size: 130px 140px, 86px 90px, 58px 70px;
  animation: snow 10s linear infinite;
}

/* 저마다 옆으로 한 칸, 아래로 두 칸을 가니 되돌아가도 티가 안 나요 */
@keyframes snow {
  to {
    background-position: 130px 280px, 86px 180px, 58px 140px;
  }
}

/* 움직임을 줄인 사람에게는 내리던 눈이 멈춰 있어요 */
@media (prefers-reduced-motion: reduce) {
  .snow::before { animation: none; }
}`,
    see: ['background-position', 'fn-radial-gradient', 'background-image', 'make-rain', 'make-snowman', 'js:make-snow'],
    kw: '눈 오는 효과 눈송이 애니메이션 겨울 배경 크리스마스 눈 내리기 첫눈 snow effect',
  },
  {
    id: 'make-sun-rise', name: '떠오르는 해', ko: '길을 따라 뜨고 지는 해', cat: 'move', lv: 3, kind: 'make', still: 0.24, since: 2022,
    easy: '해가 둥근 길을 따라 떠올랐다가 반대쪽으로 져요. 해 뜨는 시각을 알려 주는 날씨 화면에 써요.',
    pro: 'offset-path 에 길을 적고 offset-distance 를 0% 에서 100% 로 바꾸면 요소의 한가운데가 그 길을 따라가요. 점선은 같은 글을 SVG 의 d 에 그대로 적은 거예요. 그래서 눈에 보이는 길과 해가 어긋나지 않아요. 하늘은 새벽빛 한 겹을 덮어 두고 opacity 로 걷어 내요. 해와 같은 시간으로 움직여서 한낮에 가장 맑고, 되돌아가는 순간은 해가 땅 밑에 있을 때라 안 보여요.',
    tips: ['진짜 시각에 맞추려면 animation 대신 JS 로 offset-distance 에 낮이 지난 만큼을 퍼센트로 넣어요.', 'path() 의 숫자는 px 이라 상자가 늘어나도 길은 그대로예요. 크기를 바꿀 때는 scale 로 통째로 키워요.'],
    html: `<div class="day" role="img" aria-label="언덕 위로 떠오르는 해">
  <svg viewBox="0 0 230 140">
    <path fill="none" stroke="#7a86ad" stroke-width="2"
      stroke-dasharray="3 6" d="M20 140A95 110 0 0 1 210 140"/>
  </svg>
  <i class="sun"></i>
</div>`,
    code: `.day {
  position: relative;
  width: 230px;
  height: 140px;
  overflow: hidden;
  border-radius: 14px;
  background: linear-gradient(#8fc1ff, #e4f1ff);
}
.day svg,
.day::before,
.day::after {
  position: absolute;
  inset: 0;
}
.sun {
  position: absolute;
  top: 0;
  left: 0;
  width: 38px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #ffc233;
  box-shadow: 0 0 22px #ff9d2e;
  offset-path: path('M20 140A95 110 0 0 1 210 140');
  animation: cross 8s linear infinite;
}
@keyframes cross {
  from { offset-distance: 0%; }
  to { offset-distance: 100%; }
}

/* 새벽과 저녁 하늘. 한낮에는 걷혀요 */
.day::before {
  content: '';
  background: linear-gradient(#3b4a94, #f2946b 75%);
  animation: clear 8s linear infinite;
}
@keyframes clear {
  35%, 65% { opacity: 0; }
}

/* 앞의 언덕 */
.day::after {
  content: '';
  background:
    radial-gradient(130px 46px at 70px 140px, #4f7a5a 98%, transparent),
    radial-gradient(120px 34px at 190px 140px, #375a41 98%, transparent);
}

/* 움직임을 줄인 사람에게는 한낮의 해가 멈춰 있어요 */
@media (prefers-reduced-motion: reduce) {
  .sun {
    offset-distance: 50%;
    animation: none;
  }
  .day::before { content: none; }
}`,
    see: ['offset-path', 'offset-distance', 'make-airplane', 'make-sun', 'make-sunset', 'html:svg-path-arc'],
    kw: '해돋이 일출 일몰 해 뜨는 애니메이션 곡선 따라 움직이기 낮과 밤 포물선 이동 sunrise motion path',
  },
  {
    id: 'make-airplane', name: '나는 비행기', ko: '길 따라 나는 비행기', cat: 'move', lv: 3, kind: 'make', still: 0.62, since: 2022,
    easy: '비행기가 지도 위의 둥근 길을 따라 날아가요. 굽은 곳에서는 머리를 길 쪽으로 저절로 돌려요. 여행 경로를 보여 줄 때 써요.',
    pro: 'offset-path 는 길, offset-distance 는 그 길에서 얼마나 갔는지예요. offset-rotate 의 초깃값 auto 가 요소의 오른쪽을 나아가는 쪽으로 돌려요. 그래서 비행기는 오른쪽을 보게 그려 둬요. 위를 보는 그림이면 offset-rotate: auto 90deg 를 줘요. 뜨고 내릴 때 작아지는 것은 transform: scale() 이에요. scale 속성은 길보다 먼저 걸려서, 쓰면 길까지 함께 줄어 비행기가 엉뚱한 데로 가요.',
    tips: ['점선과 offset-path 에 같은 글을 적어요. svg 의 viewBox 가 상자의 px 크기와 같아야 둘이 겹쳐요.', '한 번만 날게 하려면 infinite 를 빼고 forwards 를 적어요. 도착한 자리에 그대로 있어요.'],
    html: `<div class="map" role="img" aria-label="서울에서 제주로 나는 비행기">
  <svg viewBox="0 0 230 140">
    <path class="route" d="M34 100C60 4 150 4 196 100"/>
    <circle cx="34" cy="100" r="5"/>
    <circle cx="196" cy="100" r="5"/>
    <text x="34" y="124">서울</text>
    <text x="196" y="124">제주</text>
  </svg>
  <svg class="plane" viewBox="0 0 32 32">
    <path d="M30 16q0 2.5-4 2.5h-7l-7 11H8.5l3.5-11H7l-3 4H1.5L3 16 1.5
      9.5H4l3 4h5L8.5 2.5H12l7 11h7q4 0 4 2.5Z"/>
  </svg>
</div>`,
    code: `.map {
  position: relative;
  width: 230px;
  height: 140px;
  border-radius: 14px;
  background:
    radial-gradient(74px 50px at 26px 112px, #cfe3c8 98%, transparent),
    radial-gradient(52px 30px at 198px 108px, #cfe3c8 98%, transparent),
    #bcd7fb;
}
.route {
  fill: none;
  stroke: #3451c6;
  stroke-width: 2;
  stroke-dasharray: 3 6;
}
.map circle { fill: #16205e; }
.map text {
  font-size: 14px;
  font-weight: 700;
  text-anchor: middle;
}
.plane {
  position: absolute;
  top: 0;
  left: 0;
  width: 44px;
  fill: #fff;
  stroke: #16205e;
  stroke-width: 1.5;
  offset-path: path('M34 100C60 4 150 4 196 100');
  animation: fly 5s ease-in-out infinite;
}
@keyframes fly {
  from {
    offset-distance: 0%;
    transform: scale(0.4);
  }
  25%, 75% { transform: scale(1); }
  to {
    offset-distance: 100%;
    transform: scale(0.4);
  }
}

/* 움직임을 줄인 사람에게는 길 한가운데에 멈춰 있어요 */
@media (prefers-reduced-motion: reduce) {
  .plane {
    offset-distance: 50%;
    animation: none;
  }
}`,
    see: ['offset-path', 'offset-rotate', 'offset-distance', 'make-sun-rise', 'make-car', 'html:svg-path-curve'],
    kw: '비행기 애니메이션 경로 따라 이동 여행 지도 항로 곡선 이동 모션 패스 날아가는 airplane motion path',
  },
  {
    id: 'make-car', name: '달리는 자동차', ko: '길이 뒤로 흐르는 장면', cat: 'move', lv: 3, kind: 'make', still: 0.3,
    easy: '자동차는 제자리에 있고 길과 언덕이 뒤로 흘러서 달리는 것처럼 보여요. 배송 중이거나 가는 길이라고 알리는 화면에 써요.',
    pro: '차선과 언덕은 되풀이되는 배경이고 background-position 으로 왼쪽으로 밀어요. 차선은 44px 칸을 여섯 번, 언덕은 110px 칸을 한 번 지나가서 끝이 처음과 맞아떨어져요. 가까운 차선이 빠르고 먼 언덕이 느려야 깊이가 생겨요. 바퀴는 SVG 도형이라 축의 초깃값이 그림의 왼쪽 위예요. transform-box: fill-box 와 transform-origin: center 를 같이 적어야 제자리에서 돌아요.',
    tips: ['차가 왼쪽을 보게 하려면 .road 에 scale: -1 1 을 줘요. 그림과 흐르는 쪽이 한꺼번에 뒤집혀요.', '바퀴의 빠르기는 길에 맞춰요. 여기서는 바퀴 둘레가 88px 쯤이고 길이 1초에 110px 흘러서, 한 바퀴가 0.8초예요.'],
    html: `<div class="road" role="img" aria-label="언덕길을 달리는 자동차">
  <svg class="car" viewBox="0 0 110 62">
    <path fill="#5b3a1e" d="M40 1h26v8H40z"/>
    <path fill="#d9304f" d="M5 48V36q0-6 6-7l14-2 11-14q3-4 8-4h22q5 0
      8 4l11 14 15 3q6 2 6 8v10Z"/>
    <path fill="#dcebff" d="m33 27 8-11q2-2 4-2h7v13ZM57 14h8q3 0 5 2l8
      11H57Z"/>
    <g class="wheel"><circle cx="28" cy="49" r="11"/>
      <path d="M28 41v16M20 49h16"/></g>
    <g class="wheel"><circle cx="83" cy="49" r="11"/>
      <path d="M83 41v16M75 49h16"/></g>
  </svg>
</div>`,
    code: `.road {
  display: grid;
  place-items: end center;
  box-sizing: border-box;
  width: 230px;
  height: 140px;
  padding-bottom: 20px;
  border-radius: 14px;
  background:
    linear-gradient(90deg, #fff 55%, transparent 0)
      0 127px / 44px 4px repeat-x,
    linear-gradient(#4a5160 0 0) 0 100px / 100% 40px no-repeat,
    radial-gradient(52px 44px at bottom, #7fae86 98%, transparent)
      0 56px / 110px 44px repeat-x,
    linear-gradient(#a9cdfa, #e6f1ff);
  animation: drive 2.4s linear infinite;
}
@keyframes drive {
  to {
    background-position: -264px 127px, 0 100px, -110px 56px, 0 0;
  }
}
.car {
  width: 124px;
  animation: bump 0.25s ease-in-out infinite alternate;
}
@keyframes bump {
  to { translate: 0 -2px; }
}
.wheel {
  fill: #1b1d22;
  stroke: #d5d9e0;
  stroke-width: 3;
  transform-box: fill-box;
  transform-origin: center;
  animation: roll 0.8s linear infinite;
}
@keyframes roll {
  to { rotate: 1turn; }
}

@media (prefers-reduced-motion: reduce) {
  .road, .car, .wheel { animation: none; }
}`,
    see: ['background-position', 'background-repeat', 'transform-box', 'make-airplane', 'make-waves-move', 'make-gradient-move'],
    kw: '자동차 애니메이션 움직이는 배경 도로 시차 스크롤 패럴랙스 바퀴 돌리기 배송 중 car parallax road',
  },
  {
    id: 'make-waves-move', name: '출렁이는 물결', ko: '두 겹이 엇갈리는 물결', cat: 'move', lv: 3, kind: 'make', still: 0.3,
    easy: '앞뒤 두 겹의 물결이 서로 다른 쪽으로 흘러서 바다가 출렁이는 것처럼 보여요. 화면 맨 아래의 꾸밈이나 바다 여행 화면에 써요.',
    pro: '물결 하나는 path 의 q 로 첫 굽이를 그리고 t 로 이어 가요. t 는 앞의 굽이를 뒤집어 이어서 오르내림이 저절로 매끄러워요. 굽이 둘이 120px 이니 꼭 그만큼 밀면 처음과 똑같은 모습이 돼요. 화면보다 한 물결 길게 그려 둬야 밀었을 때 끝이 안 보여요. 두 겹의 방향과 시간을 다르게 하면 같은 그림이 좀처럼 되풀이되지 않아요.',
    tips: ['뒤 물결은 옅고 느리게, 앞 물결은 짙고 빠르게 해요. 둘이 같으면 종이가 미끄러지는 것처럼 보여요.', '물결을 높게 하려면 q 의 둘째 수만 키워요. 뒤의 t 는 앞 굽이를 따라 하니 한 군데만 고치면 돼요.'],
    html: `<svg class="sea" viewBox="0 0 230 140" role="img"
  aria-label="출렁이는 바다 위의 돛단배">
  <path class="back" d="M0 86q30-18 60 0t60 0 60 0 60 0 60 0 60 0V140H0Z"/>
  <g class="boat">
    <path fill="#fff" d="M116 22v56h38ZM110 34v44H86Z"/>
    <path fill="#b3400a" d="M80 82h78l-12 20H94Z"/>
  </g>
  <path class="front"
    d="M-120 108q30-22 60 0t60 0 60 0 60 0 60 0 60 0V140H-120Z"/>
</svg>`,
    code: `.sea {
  width: 230px;
  height: 140px;
  overflow: hidden;
  border-radius: 14px;
  background: linear-gradient(#bfe0ff, #eef7ff);
}
.back {
  fill: #7fa8ee;
  animation: back 5s linear infinite;
}
.front {
  fill: #3451c6;
  animation: front 3.4s linear infinite;
}

/* 물결 하나(120px)만큼 서로 반대로 밀어요 */
@keyframes back {
  to { translate: -120px; }
}
@keyframes front {
  to { translate: 120px; }
}

/* 배는 물결을 따라 갸웃거려요 */
.boat {
  transform-box: fill-box;
  transform-origin: 50% 100%;
  animation: rock 1.7s ease-in-out infinite alternate;
}
@keyframes rock {
  from { rotate: -6deg; }
  to {
    rotate: 6deg;
    translate: 0 5px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .back, .front, .boat { animation: none; }
}`,
    see: ['translate', 'transform-box', 'html:svg-path-curve', 'make-waves', 'make-wave-edge', 'make-swing'],
    kw: '파도 애니메이션 물결 움직이기 바다 웨이브 배 흔들리는 물 배경 파도치는 wave animation svg',
  },
  {
    id: 'make-clock', name: '도는 시계 바늘', ko: '빠르기가 다른 세 바늘', cat: 'move', lv: 3, kind: 'make', still: 0,
    easy: '시침, 분침, 초침이 저마다 다른 빠르기로 도는 둥근 시계예요. 여행지의 시각을 보여 주는 화면에 써요.',
    pro: '세 바늘은 같은 키프레임을 쓰고 한 바퀴 시간만 달라요. 초침은 60초, 분침은 3600초, 시침은 43200초예요. linear 여야 늘 같은 빠르기로 돌아요. 시작하는 시각은 음수 animation-delay 로 정해요. 8분 36초면 분침이 이미 516초 동안 돈 것으로 쳐요. 바늘은 transform-origin 을 아래 끝에 둬서 시계의 한가운데를 축으로 돌아요.',
    tips: ['CSS 는 지금 몇 시인지 몰라요. JS 로 --h, --m, --s 에 지금 시각을 한 번 넣으면 그 뒤로는 저절로 가요.', '초침을 똑딱똑딱 끊어 움직이려면 그 바늘에만 linear 대신 steps(60) 을 줘요.', '고대비 테마에서는 배경으로 칠한 바늘이 사라져요. forced-color-adjust: none 이 그것을 막아요.'],
    html: `<div class="clock" role="img" aria-label="10시 8분부터 가는 시계">
  <i class="hour"></i>
  <i class="minute"></i>
  <i class="second"></i>
</div>`,
    code: `.clock {
  --h: 10;
  --m: 8;
  --s: 36;
  position: relative;
  width: 128px;
  aspect-ratio: 1;
  border: 6px solid #16205e;
  border-radius: 50%;
  background:
    radial-gradient(closest-side, #fff 82%, transparent 83% 94%, #fff 95%),
    repeating-conic-gradient(from -2deg, #7a86ad 0 4deg, #fff 0 30deg);
  forced-color-adjust: none;
}
.clock i {
  position: absolute;
  bottom: 50%;
  left: calc(50% - 3px);
  width: 6px;
  height: 36%;
  border-radius: 9px;
  background: #16205e;
  transform-origin: bottom;
  animation: turn 3600s linear infinite;
  animation-delay: calc((var(--m) * 60 + var(--s)) * -1s);
}
.clock .hour {
  height: 24%;
  animation-duration: 43200s;
  animation-delay: calc((var(--h) * 60 + var(--m)) * -60s);
}
.clock .second {
  left: calc(50% - 1px);
  width: 2px;
  height: 41%;
  background: #d9304f;
  animation-duration: 60s;
  animation-delay: calc(var(--s) * -1s);
}
@keyframes turn {
  to { rotate: 1turn; }
}

/* 가운데 못 */
.clock::after {
  content: '';
  position: absolute;
  inset: calc(50% - 6px);
  border-radius: 50%;
  background: #d9304f;
}

/* 움직임을 줄인 사람에게는 쉬지 않고 도는 초침만 감춰요 */
@media (prefers-reduced-motion: reduce) {
  .clock .second { display: none; }
}`,
    see: ['rotate', 'transform-origin', 'animation-delay', 'ease-linear', 'fn-steps', 'js:make-clock'],
    kw: '아날로그 시계 초침 분침 시침 벽시계 회전 애니메이션 계속 돌기 시계 만들기 analog clock hands',
  },
  {
    id: 'make-orbit', name: '도는 별', ko: '가운데를 도는 별 둘', cat: 'move', lv: 2, kind: 'make', still: 0.18,
    easy: '별 둘이 해를 가운데에 두고 둥근 길을 따라 돌아요. 여럿이 하나를 둘러싼 관계를 그리거나 기다리는 화면에 써요.',
    pro: '도는 것은 별이 아니라 별을 단 고리예요. 고리는 제 한가운데를 축으로 돌고, 위쪽 끝에 붙은 별은 저절로 둥근 길을 그려요. 고리의 크기가 곧 길의 크기라서 멀고 가까움은 width 하나로 정해요. 겹쳐 놓기는 그리드의 같은 칸과 place-items: center 로 했어요. linear 가 아니면 한 바퀴마다 빨라졌다 느려져서 이음매가 보여요.',
    tips: ['별에 글자나 얼굴이 있으면 함께 돌아 거꾸로 서요. 별에 같은 시간으로 거꾸로 도는 움직임을 걸면 늘 바로 서요.', '안쪽 별을 바깥쪽보다 빨리 돌려요. 진짜 행성도 해에 가까울수록 빨리 돌아요.'],
    html: `<div class="space" role="img" aria-label="해 둘레를 도는 별 둘">
  <i class="sun"></i>
  <i class="ring"></i>
  <i class="ring far"></i>
</div>`,
    code: `.space {
  display: grid;
  place-items: center;
  width: 230px;
  height: 148px;
  border-radius: 14px;
  background:
    radial-gradient(circle at 18px 24px, #fff 1px, transparent 2px),
    radial-gradient(circle at 60px 52px, #9fb0f5 1px, transparent 2px)
    #16205e;
  background-size: 94px 83px, 71px 62px;
}
.space i {
  grid-area: 1 / 1;
  aspect-ratio: 1;
  border-radius: 50%;
}
.sun {
  width: 34px;
  background: #ffc233;
  box-shadow: 0 0 24px #ff9d2e;
}
.ring {
  box-sizing: border-box;
  width: 76px;
  border: 1px solid rgb(255 255 255 / 0.45);
  animation: orbit 3s linear infinite;
}
.far {
  width: 124px;
  animation-duration: 7s;
}
@keyframes orbit {
  to { rotate: 1turn; }
}

/* 고리의 맨 위에 붙은 별 */
.ring::before {
  content: '';
  display: block;
  width: 14px;
  aspect-ratio: 1;
  margin: -8px auto 0;
  border-radius: 50%;
  background: #8fd0ff;
}
.far::before {
  width: 22px;
  margin-top: -12px;
  background: linear-gradient(#ffb199 50%, #e8734f 0);
}

@media (prefers-reduced-motion: reduce) {
  .ring { animation: none; }
}`,
    see: ['rotate', 'place-items', 'ease-linear', 'make-spinner', 'make-clock', 'make-night-sky'],
    kw: '공전 궤도 행성 태양계 원을 그리며 돌기 빙글빙글 주위를 도는 위성 원형 이동 orbit solar system',
  },
  {
    id: 'make-heartbeat', name: '뛰는 하트', ko: '두 번 뛰고 쉬는 하트', cat: 'move', lv: 2, kind: 'make', still: 0.12,
    easy: '하트가 쿵쿵 두 번 뛰고 잠깐 쉬기를 되풀이해요. 찜 단추를 눌렀을 때나 고마운 마음을 전하는 화면에 써요.',
    pro: '한 번의 움직임 안에 크게 뛰기, 작게 뛰기, 쉬기를 다 넣었어요. 12% 와 36% 에서 커지고 50% 부터 끝까지는 가만히 있어요. animation-delay 는 처음 한 번만 기다려서, 되풀이할 때마다 쉬려면 이렇게 키프레임에 쉬는 때를 둬야 해요. SVG 도형은 축의 초깃값이 그림의 왼쪽 위예요. transform-box: fill-box 와 transform-origin: center 가 있어야 제자리에서 커져요.',
    tips: ['찜을 눌렀을 때 한 번만 뛰게 하려면 [aria-pressed="true"] 규칙에 걸고 infinite 를 빼요.', '쉬지 않고 같은 크기로 뛰면 기계 같아요. 둘째를 조금 작게 하고 쉬는 때를 길게 둬요.'],
    html: `<svg class="beat" viewBox="0 0 230 120" role="img"
  aria-label="쿵쿵 뛰는 하트">
  <path class="line"
    d="M6 66h22l7-13 9 28 11-52 10 37h100l7-13 9 28 11-52 10 37h22"/>
  <path class="heart"
    d="M115 98 81 64a22 22 0 0 1 34-28 22 22 0 0 1 34 28Z"/>
</svg>`,
    code: `.beat { width: 230px; }
.line {
  fill: none;
  stroke: #f3b6c0;
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.heart {
  fill: #d9304f;
  stroke: #fff;
  stroke-width: 5;
  transform-box: fill-box;
  transform-origin: center;
  animation: beat 1.3s ease-in-out infinite;
}

/* 크게 한 번, 작게 한 번 뛰고 50% 부터 쉬어요 */
@keyframes beat {
  12% { scale: 1.3; }
  24% { scale: 1; }
  36% { scale: 1.16; }
  50%, 100% { scale: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .heart { animation: none; }
}`,
    see: ['scale', 'at-keyframes', 'transform-box', 'make-heart', 'make-pulse', 'html:aria-pressed'],
    kw: '심장 박동 하트 애니메이션 좋아요 효과 찜 두근두근 쿵쿵 심전도 맥박 heartbeat like animation',
  },
  {
    id: 'make-menu-icon', name: '메뉴가 가위표로', ko: '세 줄이 엑스로', cat: 'move', lv: 2, kind: 'make',
    easy: '메뉴를 열면 세 줄이 스르르 모여 가위표로 바뀌어요. 같은 단추를 한 번 더 누르면 닫힌다는 것을 알려 줘요.',
    pro: '가운데 줄은 i 자신이고 위아래 줄은 ::before 와 ::after 예요. 열리면 두 줄이 가운데로 모이면서 45도와 -45도로 돌아요. translate 와 rotate 를 따로 적어서 두 움직임이 서로 부딪히지 않아요. 가운데 줄은 배경색만 투명하게 해요. opacity 로 감추면 안에 든 위아래 줄까지 사라져요. details 를 쓰면 열리고 닫히는 일과 낭독기에 알리는 일을 브라우저가 맡아요.',
    tips: ['JS 로 만든 메뉴라면 [open] 대신 단추의 [aria-expanded="true"] 를 보고 모양을 바꿔요.', '단추에 글이 없으니 aria-label 로 이름을 꼭 적어요. 없으면 낭독기를 쓰는 사람은 무슨 단추인지 몰라요.', '고대비 테마에서는 배경으로 그린 줄이 사라지기도 해요. forced-color-adjust: none 이 그것을 막아요.'],
    html: `<div class="row">
  <details class="menu">
    <summary aria-label="메뉴"><i></i></summary>
    <a href="#">오늘 날씨</a>
    <a href="#">여행 기록</a>
  </details>
  <details class="menu" open>
    <summary aria-label="메뉴"><i></i></summary>
    <a href="#">오늘 날씨</a>
    <a href="#">여행 기록</a>
  </details>
</div>`,
    code: `.row {
  display: flex;
  gap: 14px;
}
.menu {
  width: 112px;
  height: 146px;
  border-radius: 14px;
}
.menu[open] { background: #eef0ff; }
.menu summary {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: #3451c6;
  color: #fff;
  forced-color-adjust: none;
  cursor: pointer;
}
.menu summary::-webkit-details-marker { display: none; }
.menu a {
  display: block;
  padding: 10px 14px;
  color: #16205e;
  text-decoration: none;
}

.menu i,
.menu i::before,
.menu i::after {
  display: block;
  width: 28px;
  height: 4px;
  border-radius: 4px;
  background: currentColor;
  transition: translate 0.3s, rotate 0.3s, background-color 0.3s;
}
.menu i::before,
.menu i::after {
  content: '';
  position: absolute;
  translate: 0 -9px;
}
.menu i::after { translate: 0 9px; }

/* 열리면 위아래 줄이 가운데로 모이며 엇갈려요 */
.menu[open] i { background-color: transparent; }
.menu[open] i::before {
  rotate: 45deg;
  translate: 0;
}
.menu[open] i::after {
  rotate: -45deg;
  translate: 0;
}
@media (prefers-reduced-motion: reduce) {
  .menu i, .menu i::before, .menu i::after { transition: none; }
}`,
    see: ['rotate', 'transition', 'before', 'make-hamburger', 'make-close', 'html:details'],
    kw: '햄버거 버튼 애니메이션 메뉴 열기 닫기 아이콘 엑스로 바뀌기 X 변환 모바일 메뉴 hamburger to x toggle',
  },
  {
    id: 'make-confetti', name: '흩날리는 색종이', ko: '축하하는 색종이 조각', cat: 'move', lv: 3, kind: 'make', still: 0.16,
    easy: '색종이 조각들이 저마다 다른 때와 빠르기로 흩날리며 떨어져요. 예약이 끝났거나 목표를 이룬 순간을 축하할 때 써요.',
    pro: '색은 네 조각마다, 빠르기는 세 조각마다, 출발은 다섯 조각마다 되풀이돼요. 주기가 서로 달라서 예순 조각까지는 똑같은 조각이 하나도 없어요. 떨어지기는 translate, 흔들리기는 transform 에 따로 걸어서 두 움직임이 겹쳐도 지워지지 않아요. rotate: 1 1 0 은 비스듬한 축이라 조각이 팔랑팔랑 뒤집혀요. animation-delay 가 음수라 처음부터 하늘에 흩어져 있어요.',
    tips: ['축하는 잠깐이면 돼요. 쓸 때는 fall 뒤의 infinite 를 2 로 바꿔서 두 번만 떨어지게 해요.', '조각은 뜻이 없는 꾸밈이라 aria-hidden 으로 감춰요. 축하하는 말은 글로 적어요.', 'random() 을 쓰면 규칙 없이도 조각마다 값이 달라져요. 파이어폭스는 161 판(2026년 11월)부터 돼요.'],
    html: `<div class="party">
  <p>제주에 도착했어요!</p>
  <div class="bits" aria-hidden="true">
    <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
    <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  </div>
</div>`,
    code: `.party {
  position: relative;
  display: grid;
  place-items: center;
  width: 230px;
  height: 140px;
  overflow: hidden;
  border-radius: 14px;
  background: #16205e;
  color: #fff;
  font-size: 18px;
  font-weight: 700;
}

/* 글은 조각보다 앞에 둬서 가려지지 않아요 */
.party p { z-index: 1; }

/* 조각들은 맨 위 바깥에 한 줄로 서 있다가 떨어져요 */
.bits {
  position: absolute;
  inset: -20px 4px auto;
  display: flex;
  justify-content: space-between;
}
.bits i {
  width: 8px;
  height: 14px;
  background: #ffd65a;
  animation:
    fall 3s linear infinite,
    sway 0.7s ease-in-out infinite alternate;
}
.bits i:nth-child(4n) { background: #ff8fa3; }
.bits i:nth-child(4n + 1) { background: #7fd1ff; }
.bits i:nth-child(4n + 2) { background: #8fe3b0; }
.bits i:nth-child(3n) { animation-duration: 2.3s, 0.9s; }
.bits i:nth-child(3n + 1) { animation-duration: 3.7s, 0.6s; }
.bits i:nth-child(5n) { animation-delay: -0.4s; }
.bits i:nth-child(5n + 1) { animation-delay: -1.9s; }
.bits i:nth-child(5n + 2) { animation-delay: -0.9s; }
.bits i:nth-child(5n + 3) { animation-delay: -2.8s; }
.bits i:nth-child(5n + 4) { animation-delay: -1.4s; }
@keyframes fall {
  to {
    translate: 0 170px;
    rotate: 1 1 0 3turn;
  }
}
@keyframes sway {
  from { transform: translateX(-9px); }
  to { transform: translateX(9px); }
}

/* 움직임을 줄인 사람에게는 흩어진 채로 멈춰 있어요 */
@media (prefers-reduced-motion: reduce) {
  .bits i { animation-play-state: paused; }
}`,
    see: ['nth-child', 'animation-delay', 'fn-random', 'rotate', 'make-snow', 'js:make-firework'],
    kw: '컨페티 폭죽 축하 효과 색종이 날리기 꽃가루 종이 조각 완료 축하 파티 confetti celebration',
  },
] satisfies CssEntry[]

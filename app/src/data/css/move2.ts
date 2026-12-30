// 만들기 · 움직임(둘째 파일): 나타나기 · 기다림 · 스크롤 · 풍경 · 올리면 바뀌는 것. still 은 목록 그림을 멈춰 둘 자리예요
import type { CssEntry } from '../../types'

export default [
  {
    id: 'make-flip-in', name: '접혔다 펴지기', ko: '한 줄씩 넘어오는 안내판', cat: 'move', lv: 3, kind: 'make', still: 0.44, since: 2023,
    easy: '눕혀 있던 판이 앞으로 넘어오며 펴져요. 공항 안내판처럼 한 줄씩 바뀌는 시간표나 새로 들어온 소식을 보여 줄 때 써요.',
    pro: 'rotate: x 90deg 는 판을 눕혀서 옆면만 보이게 해요. 두께가 없으니 이때는 거의 안 보여요. 원근 때문에 실금처럼 남는 것은 opacity: 0 이 가려요. transform-origin: top 이 위쪽 변을 경첩으로 삼아서, 아래쪽이 앞으로 들렸다가 내려와 붙어요. 부모의 perspective 가 있어야 가까운 아래쪽이 더 넓어 보여요. 없으면 납작하게 눌린 글이 늘어나는 것처럼 보여요. 늦게 출발하는 줄은 backwards 가 기다리는 동안에도 눕혀 둬요. display: none 이던 목록이 보이게 되면 움직임은 처음부터 다시 돌아요.',
    tips: ['값을 -90deg 로 바꾸면 아래쪽이 뒤에서 앞으로 밀려 나와요. 문이 안쪽에서 열리는 느낌이에요.', '줄과 줄 사이는 0.1초에서 0.2초면 넉넉해요. 줄이 많을수록 짧게 잡아야 마지막 줄을 오래 기다리지 않아요.'],
    html: `<div class="board">
  <label><input type="radio" name="way" checked> 출발</label>
  <label><input type="radio" name="way" id="in"> 도착</label>
  <ul>
    <li><b>09:10</b> 제주 <i>타는 중</i></li>
    <li><b>09:40</b> 부산 <i>제시간</i></li>
    <li><b>10:05</b> 강릉 <i>늦어짐</i></li>
  </ul>
  <ul class="in">
    <li><b>09:05</b> 서울 <i>내렸음</i></li>
    <li><b>09:30</b> 전주 <i>제시간</i></li>
    <li><b>09:55</b> 제주 <i>제시간</i></li>
  </ul>
</div>`,
    code: `.board {
  width: 216px;
  padding: 2px 12px 12px;
  overflow: hidden;
  border-radius: 14px;
  background: #1b1d22;
  color: #fff;
}
.board label {
  display: inline-block;
  padding: 8px 12px 8px 0;
  cursor: pointer;
}
.board ul {
  display: grid;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
  perspective: 220px;
}
.board:has(#in:checked) ul:not(.in),
.board:not(:has(#in:checked)) .in { display: none; }

.board li {
  display: flex;
  gap: 12px;
  padding: 6px 10px;
  border-radius: 6px;
  background: #3b404a;
  transform-origin: top;
  animation: flip-in 0.7s ease-out backwards;
}
.board li:nth-child(2) { animation-delay: 0.2s; }
.board li:nth-child(3) { animation-delay: 0.4s; }
@keyframes flip-in {
  from {
    opacity: 0;
    rotate: x 90deg;
  }
}
.board b { color: #ffd65a; }
.board i {
  margin-left: auto;
  font-style: normal;
}

/* 움직임을 줄인 사람에게는 넘기지 않고 흐림만 풀어요 */
@media (prefers-reduced-motion: reduce) {
  .board li { animation-name: show; }
}
@keyframes show {
  from { opacity: 0; }
}`,
    see: ['rotate', 'perspective', 'transform-origin', 'animation-fill-mode', 'make-flip-card', 'make-stagger'],
    kw: '플립 인 펼쳐지며 등장 공항 전광판 출발 안내판 시간표 스플릿 플랩 넘어가는 판 세로 뒤집기 flip in x',
  },
  {
    id: 'make-loading-squares', name: '차례로 깜빡이는 네모', ko: '아홉 칸 기다림 표시', cat: 'move', lv: 2, kind: 'make', still: 0.25,
    easy: '네모 아홉 칸이 왼쪽 위부터 비스듬히 작아졌다 커져요. 물결이 지나가는 것 같아서, 찾거나 셈하는 동안 보여 주기 좋아요.',
    pro: '아홉 칸의 움직임은 똑같고 animation-delay 만 달라요. 몇째 줄인지와 몇째 칸인지를 더해서 같은 수가 나오면 한 빗줄에 놓인 칸이에요. 그 칸끼리 같은 값을 주면 물결이 비스듬히 지나가요. 1번부터 9번까지 차례로 늦추면 글을 읽듯 줄마다 지나가요. 한 번 작아진 칸은 키프레임의 60% 부터 쉬어요. 쉬는 0.64초가 가장 늦은 칸의 지연 0.6초보다 길어서, 물결이 끝까지 간 뒤에 첫 칸이 다시 시작해요.',
    tips: ['칸을 늘려 지연이 길어지면 한 번 도는 시간도 늘려요. 물결 둘이 겹치면 어디서 시작했는지 안 보여요.', '다 찾았으면 role="status" 상자는 남기고 안의 글만 바꿔요. 상자째 새로 넣으면 낭독기가 못 읽을 때가 있어요.'],
    html: `<p class="wait" role="status">
  <span class="grid" aria-hidden="true">
    <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  </span>
  가까운 숙소를 찾고 있어요
</p>`,
    code: `.wait {
  display: grid;
  justify-items: center;
  gap: 14px;
  margin: 0;
}
.grid {
  display: grid;
  grid-template-columns: repeat(3, 26px);
  gap: 5px;
}
.grid i {
  aspect-ratio: 1;
  border-radius: 5px;
  background: #0e7c7b;
  animation: shrink 1.6s ease-in-out infinite;
}

/* 같은 빗줄에 놓인 칸은 함께 움직여요 */
.grid i:is(:nth-child(2), :nth-child(4)) { animation-delay: 0.15s; }
.grid i:is(:nth-child(3), :nth-child(5), :nth-child(7)) {
  animation-delay: 0.3s;
}
.grid i:is(:nth-child(6), :nth-child(8)) { animation-delay: 0.45s; }
.grid i:nth-child(9) { animation-delay: 0.6s; }

@keyframes shrink {
  30% {
    opacity: 0.25;
    scale: 0.4;
  }
  60%, 100% {
    opacity: 1;
    scale: 1;
  }
}

/* 움직임을 줄인 사람에게는 크기는 두고 천천히 흐려지기만 해요 */
@media (prefers-reduced-motion: reduce) {
  .grid i {
    animation-name: dim;
    animation-duration: 3s;
  }
}
@keyframes dim {
  30% { opacity: 0.4; }
  60%, 100% { opacity: 1; }
}`,
    see: ['animation-delay', 'nth-child', 'at-keyframes-percent', 'make-dots-loading', 'make-spinner', 'html:role-status'],
    kw: '로딩 네모 격자 로더 사각형 로딩 물결 대각선 깜빡임 검색 중 처리 중 불러오는 중 grid loader squares loading',
  },
  {
    id: 'make-progress-line', name: '맨 위의 진행 줄', ko: '쪽을 옮길 때 자라는 줄', cat: 'move', lv: 3, kind: 'make', w: 300, still: 0.1, since: 2023,
    easy: '링크를 누르면 화면 맨 위에서 가는 줄이 자라다가, 다음 쪽이 뜨면 끝까지 차고 사라져요. 화면을 가리지 않고 기다리는 중이라고 알려요.',
    pro: '얼마나 남았는지는 아무도 몰라요. 그래서 처음에는 빨리, 갈수록 느리게 자라고 85% 에서 멈춰서 기다려요. 다 차 놓고도 화면이 안 바뀌면 고장 난 것처럼 보여요. 답이 오면 다른 키프레임으로 바꿔 짧게 끝까지 채우고 흐려지게 해요. 이 키프레임에는 from 이 없어서 평소 모습인 85% 에서 출발해요. width 대신 scale 을 써서 배치를 다시 셈하지 않고, transform-origin: left 라서 왼쪽 끝은 그대로 있어요.',
    tips: ['진짜로 쓸 때는 체크 상자 대신 JS 를 써요. 요청을 보낼 때 줄을 보이고, 답이 오면 끝내는 클래스를 붙여요.', '금방 끝나는 일에는 줄이 번쩍하고 말아요. animation 에 0.3s 와 backwards 를 더하고, 그 안에 끝난 일은 끝내는 클래스 대신 줄을 바로 감춰요.', '새 문서를 여는 보통 링크에는 필요 없어요. 브라우저가 탭에 스스로 보여 줘요.'],
    html: `<div class="line" role="progressbar" aria-label="다음 쪽 불러오기"></div>
<h2>강릉 여행</h2>
<p>바닷가에서 해돋이를 보고 커피를 마셨어요.</p>
<label><input type="checkbox" id="done"> 다 불러왔어요</label>`,
    code: `.line {
  position: fixed;
  inset: 0 0 auto;
  height: 6px;
  background: linear-gradient(90deg, #3451c6, #d9304f);
  transform-origin: left;
  scale: 0.85 1;
  animation: grow 12s cubic-bezier(0.1, 0.7, 0.2, 1);
}
@keyframes grow {
  from { scale: 0 1; }
}

/* 다 불러오면 끝까지 채운 뒤에 흐려져요 */
body:has(#done:checked) .line {
  animation: finish 0.5s ease-out forwards;
}
@keyframes finish {
  40% {
    opacity: 1;
    scale: 1;
  }
  to {
    opacity: 0;
    scale: 1;
  }
}

h2 { margin: 16px 0 4px; }
label {
  display: inline-block;
  padding: 8px 0;
  cursor: pointer;
}

/* 움직임을 줄인 사람에게는 자라지 않는 줄이 보였다가 사라져요 */
@media (prefers-reduced-motion: reduce) {
  .line { animation: none; }
  body:has(#done:checked) .line {
    opacity: 0;
    animation: none;
  }
}`,
    see: ['scale', 'transform-origin', 'fn-cubic-bezier', 'make-bar-loading', 'make-scroll-bar', 'html:role-progressbar', 'js:fetch'],
    kw: '상단 로딩 바 페이지 로딩 줄 맨 위 진행바 페이지 이동 로딩 화면 넘어갈 때 가는 막대 top loading bar page loader',
  },
  {
    id: 'make-check-draw', name: '그려지는 체크 표시', ko: '다 됐다고 알리는 동그라미', cat: 'move', lv: 3, kind: 'make', still: 0.85,
    easy: '동그라미가 한 바퀴 그려진 다음 체크가 쓱 그어져요. 예약이나 보내기가 끝났다고 기분 좋게 알려 줄 때 써요.',
    pro: '선을 점선으로 바꾸고 그 점선을 밀어 넣으면 그려지는 것처럼 보여요. stroke-dasharray 의 1 2 는 1 만큼 긋고 2 만큼 비운다는 뜻이에요. stroke-dashoffset 이 1 이면 비운 곳만 걸려서 안 보이고, 0 이 되면 다 그어져요. 보통은 선의 진짜 길이를 재서 적어야 해요. pathLength="1" 을 적으면 길이를 1 로 쳐서, 길이가 다른 두 선이 같은 키프레임을 써요. 원은 3시에서 그려지기 시작하니 -90도 돌려 12시에서 출발하게 했어요.',
    tips: ['체크는 동그라미보다 빨리 그어요. 손으로 쓸 때처럼 짧은 획이 더 빨라야 자연스러워요.', '키프레임에 from 만 적었어요. 움직임을 끈 사람에게도 다 그려진 체크가 보여요.', '표시만 두지 말고 무엇이 끝났는지 글로도 적어요. 그림은 낭독기가 읽지 않아요.'],
    html: `<input type="checkbox" id="book" checked>
<label for="book">숙소 예약하기</label>
<p class="done" role="status">
  <svg viewBox="0 0 80 80" aria-hidden="true">
    <circle class="ring" cx="40" cy="40" r="34" pathLength="1"/>
    <path class="tick" d="m24 41 12 12 21-24" pathLength="1"/>
  </svg>
  예약이 끝났어요
</p>`,
    code: `label {
  display: inline-block;
  padding: 8px 4px;
  cursor: pointer;
}
.done {
  display: none;
  align-items: center;
  gap: 16px;
  margin: 0;
  font-size: 18px;
  font-weight: 700;
}
:checked ~ .done { display: flex; }
.done svg {
  width: 92px;
  fill: #dff3e6;
  stroke: #1d7a46;
  stroke-width: 7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ring {
  transform-origin: center;
  rotate: -90deg;
}
.ring,
.tick {
  stroke-dasharray: 1 2;
  animation: draw 0.7s ease-out;
}
.tick {
  fill: none;
  animation: draw 0.4s 0.6s ease-out backwards;
}
@keyframes draw {
  from { stroke-dashoffset: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .ring, .tick { animation: none; }
}`,
    see: ['stroke-dasharray', 'html:svg-pathlength', 'make-check', 'animation-fill-mode', 'make-btn-border-draw', 'html:role-status'],
    kw: '체크 애니메이션 완료 표시 성공 애니메이션 선 그리기 svg 그려지는 효과 결제 완료 예약 완료 success checkmark draw line',
  },
  {
    id: 'make-pop', name: '톡 튀어나오기', ko: '커졌다 돌아오는 스티커', cat: 'move', lv: 2, kind: 'make', still: 0.44,
    easy: '없던 것이 제 크기보다 조금 더 커졌다가 돌아와 앉아요. 스티커나 말풍선, 새 알림 수처럼 작은 것이 나타날 때 써요.',
    pro: 'cubic-bezier() 의 둘째와 넷째 수는 1 을 넘어도 돼요. 많이 넘길수록 제 크기를 더 지나쳤다가 돌아와서, 키프레임에 from 하나만 있어도 톡 튀는 느낌이 나요. 둘째 수를 1.4 쯤으로 낮추면 얌전하고 2 를 넘기면 까불거려요. scale: 0 에서 시작하면 아무것도 없던 데서 생겨난 것처럼 보여요. 커지는 중심은 transform-origin 이 정해요. 말풍선이라면 꼬리 끝으로 옮겨야 그곳에서 튀어나와요.',
    tips: ['작은 것 두세 개에만 걸어요. 큰 상자나 긴 목록이 통째로 튀면 글을 읽기 어려워요.', '사라질 때는 거꾸로 튀게 하지 않아요. 0.15초쯤에 그냥 작아지는 편이 깔끔해요.'],
    html: `<input type="checkbox" id="pop" checked>
<label for="pop">다녀온 곳에 스티커 붙이기</label>
<ul class="stickers">
  <li>강릉</li>
  <li>부산</li>
  <li>제주</li>
</ul>`,
    code: `label {
  display: inline-block;
  padding: 8px 4px;
  cursor: pointer;
}
.stickers {
  display: none;
  gap: 12px;
  margin: 6px 0;
  padding: 0;
  list-style: none;
}
:checked ~ .stickers { display: flex; }
.stickers li {
  display: grid;
  place-content: center;
  box-sizing: border-box;
  width: 72px;
  aspect-ratio: 1;
  border: 5px solid #fff;
  border-radius: 50%;
  background: #3451c6;
  box-shadow: 0 2px 8px rgb(16 24 40 / 0.4);
  color: #fff;
  font-weight: 700;
  animation: pop 0.5s cubic-bezier(0.34, 1.9, 0.64, 1) backwards;
}
.stickers li:nth-child(2) {
  background: #c0213f;
  animation-delay: 0.15s;
}
.stickers li:nth-child(3) {
  background: #1d7a46;
  animation-delay: 0.3s;
}
@keyframes pop {
  from { scale: 0; }
}

/* 움직임을 줄인 사람에게는 커지지 않고 흐림만 풀어요 */
@media (prefers-reduced-motion: reduce) {
  .stickers li { animation: show 0.3s; }
}
@keyframes show {
  from { opacity: 0; }
}`,
    see: ['fn-cubic-bezier', 'ease-back', 'scale', 'transform-origin', 'make-drop-in', 'make-badge'],
    kw: '팝 효과 뿅 나타나기 뽕 커지면서 등장 스티커 붙이기 탄력 오버슛 말풍선 나타나기 pop in scale in bounce in',
  },
  {
    id: 'make-drop-in', name: '떨어져서 통통', ko: '바닥에 튀는 여행 가방', cat: 'move', lv: 3, kind: 'make', still: 0.44, since: 2023,
    easy: '위에서 떨어진 가방이 바닥에 두 번 튀고 멈춰요. 새로 담은 짐이나 찾아낸 것을 화면에 툭 내려놓을 때 써요.',
    pro: '떨어지는 높이는 키프레임에, 튀는 모양은 linear() 에 적어요. linear() 는 점을 찍어 빠르기를 직접 그리는 함수예요. 1 이 바닥이고, 0.75 는 처음 높이의 4분의 1만큼 다시 떠오른 때예요. 점 열한 개는 시간 간격이 같아요. 앞의 네 칸은 떨어지기, 다음 네 칸은 크게 튀기, 끝의 두 칸은 작게 튀기예요. 높이가 4분의 1이 되면 떠 있는 시간은 절반이 되어야 진짜처럼 보여요.',
    tips: ['linear() 를 모르는 옛 브라우저는 그 줄만 버려요. animation 과 나눠 적어 두면 튀지 않고 그냥 내려와요.', '한 번만 튀게 하려면 끝의 0.94, 1 을 지워요. 점이 줄어든 만큼 나머지 칸의 시간이 저절로 늘어나요.'],
    html: `<input type="checkbox" id="drop" checked>
<label for="drop">짐 내려놓기</label>
<div class="hall" role="img" aria-label="바닥에 놓인 여행 가방 셋">
  <i></i><i></i><i></i>
</div>`,
    code: `label {
  display: inline-block;
  padding: 8px 4px;
  cursor: pointer;
}
.hall {
  display: grid;
  grid-auto-flow: column;
  place-content: end center;
  gap: 18px;
  box-sizing: border-box;
  width: 230px;
  height: 132px;
  padding-bottom: 22px;
  overflow: hidden;
  border-radius: 14px;
  background: linear-gradient(#dcebff 115px, #7a86ad 0);
}
.hall i {
  position: relative;
  width: 50px;
  height: 56px;
  border-radius: 8px;
  background:
    repeating-linear-gradient(
      90deg, transparent 0 11px, rgb(255 255 255 / 0.4) 0 14px
    )
    var(--color, #3451c6);
}
.hall i:nth-child(2) { --color: #d9304f; }
.hall i:nth-child(3) { --color: #1d7a46; }
.hall i::before {
  content: '';
  position: absolute;
  inset: -12px 14px auto;
  height: 12px;
  border: solid #1b1d22;
  border-width: 4px 4px 0;
  border-radius: 6px 6px 0 0;
}

:checked ~ .hall i {
  animation: drop 1.1s backwards;
  animation-timing-function:
    linear(0, 0.06, 0.25, 0.56, 1, 0.81, 0.75, 0.81, 1, 0.94, 1);
}
:checked ~ .hall i:nth-child(2) { animation-delay: 0.15s; }
:checked ~ .hall i:nth-child(3) { animation-delay: 0.3s; }
@keyframes drop {
  from { translate: 0 -130px; }
}

@media (prefers-reduced-motion: reduce) {
  :checked ~ .hall i { animation: none; }
}`,
    see: ['fn-linear-easing', 'animation-timing-function', 'translate', 'make-bounce', 'make-pop', 'make-suitcase'],
    kw: '위에서 떨어지기 통통 튀며 등장 바운스 인 공처럼 튀기 중력 낙하 떨어지는 효과 drop in bounce in down gravity',
  },
  {
    id: 'make-curtain', name: '커튼 열기', ko: '양쪽으로 걷히는 첫 화면', cat: 'move', lv: 2, kind: 'make', still: 0.62,
    easy: '빨간 커튼이 양쪽으로 걷히면서 뒤에 있던 화면이 나타나요. 행사나 여행 기록의 첫 화면을 무대처럼 열 때 써요.',
    pro: '커튼은 ::before 와 ::after 두 장이에요. scale 로 가로만 줄이면 줄무늬까지 함께 좁아져요. 주름이 촘촘해져서 진짜 천이 걷히는 것처럼 보여요. translate 로 밀어내면 판자 문이 열리는 느낌이에요. 왼쪽 천은 transform-origin: left, 오른쪽 천은 right 라서 저마다 제 쪽 끝에 매달려 있어요. 키프레임에는 닫힌 모습만 적었어요. 그래서 움직임이 걸리지 않아도 커튼은 열려 있고 글이 보여요.',
    tips: ['천이 글과 단추 위에 남아 있어요. pointer-events: none 을 줘야 그 밑의 것이 눌려요.', '2초 안에 끝내요. 화면을 가린 채 오래 끌면 들어온 사람이 답답해서 나가요.'],
    html: `<section class="stage">
  <h2>강릉의 아침</h2>
  <p>맑음 18도</p>
</section>`,
    code: `.stage {
  position: relative;
  box-sizing: border-box;
  width: 236px;
  height: 148px;
  padding-top: 62px;
  overflow: hidden;
  border-top: 10px solid #5b3a1e;
  border-radius: 6px;
  background:
    radial-gradient(circle at 50% 34px, #ffc233 20px, transparent 21px),
    linear-gradient(#a9d0ff 108px, #3b7fc4 0);
  text-align: center;
}
.stage h2,
.stage p {
  margin: 0;
  line-height: 1.3;
}
.stage p {
  padding-top: 18px;
  color: #fff;
}

.stage::before,
.stage::after {
  content: '';
  position: absolute;
  inset: 0 50% 0 0;
  background: repeating-linear-gradient(
    90deg, #8f1730 0, #d9304f 10px, #8f1730 20px
  );
  transform-origin: left;
  scale: 0.2 1;
  pointer-events: none;
  animation: open 2s ease-in-out;
}
.stage::after {
  inset: 0 0 0 50%;
  transform-origin: right;
}
@keyframes open {
  from { scale: 1; }
}

/* 움직임을 줄인 사람에게는 열린 커튼으로 시작해요 */
@media (prefers-reduced-motion: reduce) {
  .stage::before, .stage::after { animation: none; }
}`,
    see: ['scale', 'transform-origin', 'fn-repeating-gradient', 'pointer-events-none', 'make-slide-in', 'before'],
    kw: '커튼 효과 무대 막 열리는 화면 인트로 첫 화면 연출 양옆으로 열기 문 열리는 오프닝 curtain reveal intro',
  },
  {
    id: 'make-scroll-reveal', name: '굴리면 들어오는 사진', ko: 'JS 없이 양옆에서 들어오기', cat: 'move', lv: 3, kind: 'make', since: 2026,
    easy: '아래로 굴리면 사진이 왼쪽과 오른쪽에서 번갈아 밀려 들어와요. JS 가 없어도 되고, 긴 여행 기록이나 소개 쪽에 써요.',
    pro: 'view() 는 흐르는 시간 대신 이 요소가 스크롤 상자를 얼마나 지났는지를 써요. animation-range: entry 는 아래 끝에 닿을 때부터 다 들어올 때까지예요. 들어온 만큼만 나타나니 천천히 굴리면 천천히 들어와요. 어느 쪽에서 올지는 변수 --from 이 정해서 키프레임은 하나뿐이에요. 옆으로 비켜 둔 만큼 상자가 옆으로도 굴러가지 않게 overflow-x 를 hidden 으로 막았어요. 이 기능을 모르는 브라우저와 움직임을 줄인 사람에게는 처음부터 다 보여요.',
    tips: ['맨 위의 큰 제목에는 걸지 않아요. 열자마자 반쯤 걸쳐 있는 것은 굴리기 전까지 흐린 채로 보여요.', '글이 든 것은 옮기는 거리를 30px 안쪽으로 줄여요. 읽으려는 글이 움직이면 눈이 따라가기 힘들어요.', '파이어폭스는 159 판(2026년 10월)부터 돼요.'],
    html: `<div class="trip" tabindex="0" role="region" aria-label="여행 사진">
  <figure>
    <img src="mountain.svg" alt="해가 뜬 산">
    <figcaption>첫째 날<b>산에 올랐어요</b></figcaption>
  </figure>
  <figure>
    <img src="night.svg" alt="달이 뜬 밤">
    <figcaption>둘째 날<b>달이 밝았어요</b></figcaption>
  </figure>
  <figure>
    <img src="weather.svg" alt="해와 구름">
    <figcaption>셋째 날<b>구름이 꼈어요</b></figcaption>
  </figure>
  <figure>
    <img src="mountain.svg" alt="해가 뜬 산">
    <figcaption>넷째 날<b>또 산에 갔어요</b></figcaption>
  </figure>
</div>`,
    code: `.trip {
  width: 244px;
  height: 154px;
  overflow: hidden auto;
  border-radius: 14px;
  background: #ccd8f5;
}
.trip:focus-visible { outline: 3px solid #b3400a; }
.trip figure {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 10px;
  overflow: hidden;
  border-radius: 12px;
  background: #fff;
  font-size: 13px;
}
.trip img {
  width: 96px;
  height: 80px;
  object-fit: cover;
}
.trip b {
  display: block;
  font-size: 15px;
}

@keyframes arrive {
  from {
    opacity: 0;
    translate: var(--from, -100px);
  }
}
.trip figure:nth-child(even) { --from: 100px; }

@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .trip figure {
      animation: arrive linear both;
      animation-timeline: view();
      animation-range: entry;
    }
  }
}`,
    see: ['idea-scroll-driven', 'fn-scroll-view', 'animation-range', 'at-supports', 'make-fade-in', 'js:make-reveal'],
    kw: '스크롤 등장 효과 스크롤 애니메이션 내리면 나타나기 좌우 번갈아 aos 스크롤하면 나타나는 사진 scroll reveal fade in on scroll',
  },
  {
    id: 'make-scroll-bar', name: '굴린 만큼 차는 막대', ko: 'JS 없는 읽기 막대', cat: 'move', lv: 3, kind: 'make', since: 2026,
    easy: '글을 내린 만큼 위쪽 막대가 차서, 얼마나 더 읽어야 하는지 보여요. 긴 여행기나 약관처럼 끝이 안 보이는 글에 써요.',
    pro: '막대는 페이지를 굴린 양이 아니라 글이 지나간 양을 따라가요. 글에 view-timeline 으로 이름을 붙이고 막대가 그 이름을 따라요. entry-crossing 은 글의 첫머리가 상자의 아래 끝에 닿을 때부터 글의 끝이 닿을 때까지예요. 그래서 밑에 댓글이 길게 붙어도 글을 다 읽으면 막대가 꽉 차요. 열자마자 조금 차 있는 것은 처음 화면에 보이는 만큼을 읽은 것으로 쳐서예요. scroll() 을 쓰면 0 에서 시작하지만 댓글까지 재요.',
    tips: ['막대는 글 안에 넣고 sticky 로 붙여요. 크롬은 이름을 붙인 요소의 안쪽에서만 그 이름을 찾아요.', '이 기능을 모르는 브라우저에서는 막대가 늘 꽉 차 보여요. 그래서 평소에는 감추고 @supports 안에서만 보여 줘요.', '읽던 자리를 담아 두려면 JS 가 있어야 해요.'],
    html: `<div class="page" tabindex="0" role="region" aria-label="여행기">
  <article class="story">
    <div class="read"></div>
    <h3>제주에서 보낸 사흘</h3>
    <p>첫날은 비가 와서 숙소에서 책을 읽었어요.</p>
    <p>둘째 날에는 구름이 걷혀 오름에 올랐어요.</p>
    <p>셋째 날 아침 바다는 아주 잔잔했어요.</p>
    <p>돌아오는 비행기에서 다음 여행을 정했어요.</p>
  </article>
  <p class="talk">댓글 3개</p>
  <p class="talk">저도 가 보고 싶어요.</p>
</div>`,
    code: `.page {
  width: 240px;
  height: 150px;
  overflow-y: auto;
  border: 1px solid #c5cad3;
  border-radius: 12px;
  background: #fff;
}
.page:focus-visible { outline: 3px solid #3451c6; }
.page h3 { margin: 12px 16px 0; }
.page p {
  margin: 0;
  padding: 8px 16px;
}
.page .talk { background: #eef0f4; }

.story { view-timeline: --story; }
.read {
  position: sticky;
  top: 0;
  display: none;
  height: 10px;
  background: #f3d9cb;
}
.read::before {
  content: '';
  display: block;
  height: 100%;
  background: #b3400a;
  transform-origin: left;
}

@supports (animation-timeline: view()) {
  .read { display: block; }
  .read::before {
    animation: fill linear both;
    animation-timeline: --story;
    animation-range: entry-crossing;
  }
}
@keyframes fill {
  from { scale: 0 1; }
}

/* 움직임을 줄인 사람에게는 네 번에 나눠 뚝뚝 차요 */
@media (prefers-reduced-motion: reduce) {
  .read::before { animation-timing-function: steps(4); }
}`,
    see: ['view-timeline', 'animation-range', 'fn-scroll-view', 'idea-scroll-driven', 'make-progress-line', 'js:make-scroll-progress'],
    kw: '읽기 진행 막대 스크롤 진행률 스크롤 바 표시 얼마나 읽었는지 상단 막대 스크롤 프로그레스 reading progress bar scroll indicator',
  },
  {
    id: 'make-parallax', name: '층마다 빠르기가 다른 배경', ko: '굴리면 깊어 보이는 산', cat: 'move', lv: 3, kind: 'make', since: 2026,
    easy: '화면을 굴리면 가까운 언덕은 빨리, 먼 산과 해는 느리게 올라가요. 그 차이 때문에 납작한 그림이 깊어 보여요. 첫 화면의 큰 그림에 써요.',
    pro: 'scroll() 은 가장 가까운 스크롤 상자를 굴린 양을 따라가요. animation-range: 0 150px 은 그림이 보이는 처음 150px 동안만 쓰겠다는 뜻이에요. 그동안 해는 110px, 먼 산은 60px 을 아래로 밀어요. 페이지는 150px 올라가는데 해는 110px 을 되돌아오니, 눈에는 40px 만 움직인 것으로 보여요. 덜 움직이는 것일수록 멀어 보여요. background-attachment: fixed 는 그림 한 장을 통째로 붙박아 둘 뿐이라, 층마다 빠르기를 다르게 줄 수 없어요.',
    tips: ['화면이 엇갈려 움직이면 어지러운 사람이 있어요. 움직임을 줄인 설정에서는 꼭 꺼요.', '밀려 내려온 그림이 아래 글을 덮지 않게 그림 상자에 overflow: clip 을 줘요. hidden 을 주면 scroll() 이 이 상자를 따라가서 그림이 안 움직여요.', '글자는 함께 밀지 않아요. 굴리는 빠르기와 다르게 움직이는 글은 읽기 어려워요.'],
    html: `<div class="page" tabindex="0" role="region" aria-label="오름 여행기">
  <header class="scene">
    <i class="sun"></i>
    <svg class="far" viewBox="0 0 240 150" aria-hidden="true">
      <path d="M0 150V92l38-30 34 28 46-50 50 54 32-24 40 32v48Z"/>
    </svg>
    <svg class="near" viewBox="0 0 240 150" aria-hidden="true">
      <path d="M0 150v-34q44-24 88-6t76-6 76 6v40Z"/>
    </svg>
    <h3>해 질 녘의 오름</h3>
  </header>
  <p>아래로 굴리면 해와 산이 저마다 다른 빠르기로 올라가요.</p>
  <p>멀리 있는 것일수록 천천히 움직여요.</p>
  <p>기차 창밖을 볼 때와 같아요.</p>
</div>`,
    code: `.page {
  width: 240px;
  height: 150px;
  overflow-y: auto;
  border-radius: 14px;
  background: #fff;
}
.page:focus-visible { outline: 3px solid #3451c6; }
.page p {
  margin: 0;
  padding: 12px 16px;
}
.scene {
  position: relative;
  height: 150px;
  overflow: clip;
  background: linear-gradient(#6a3f8f, #e8735f 60%, #ffc27a);
}
.scene svg {
  position: absolute;
  inset: 0;
}
.sun {
  position: absolute;
  top: 26px;
  left: 142px;
  width: 44px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #ffe3a0;
}
.far { fill: #8a3f6f; }
.near { fill: #3b1f47; }
.scene h3 {
  position: absolute;
  inset: auto 16px 8px;
  margin: 0;
  color: #fff;
}

@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .sun, .far {
      animation: lag linear both;
      animation-timeline: scroll();
      animation-range: 0 150px;
    }
  }
}
.sun { --lag: 110px; }
.far { --lag: 60px; }
@keyframes lag {
  to { translate: 0 var(--lag); }
}`,
    see: ['fn-scroll-view', 'animation-range', 'idea-parallax', 'background-attachment', 'make-car', 'make-mountain'],
    kw: '패럴랙스 시차 스크롤 배경 느리게 움직이기 깊이감 입체 배경 원근감 겹겹이 산 스크롤 배경 parallax scrolling layers',
  },
  {
    id: 'make-ken-burns', name: '천천히 다가가는 사진', ko: '영화처럼 움직이는 사진', cat: 'move', lv: 2, kind: 'make', still: 0.45,
    easy: '멈춘 사진이 아주 천천히 커져서 카메라가 다가가는 것처럼 보여요. 첫 화면의 큰 사진이나 여행 영상의 첫 장면에 써요.',
    pro: '틀이 넘친 곳을 자르고 안의 사진만 scale 로 커져요. transform-origin 을 해에 두어서 그 자리는 가만히 있고 나머지가 바깥으로 밀려나요. 눈이 갈 곳을 정해 주는 셈이에요. 한가운데에 두면 빨려 드는 느낌이 나요. 사진을 옆으로도 옮기고 싶으면 먼저 그만큼 키워 둬야 가장자리에 빈틈이 안 보여요. 배경 그림이라면 background-size 를 움직이지 말고 img 를 깔아요. background-size 는 프레임마다 사진을 다시 칠해요.',
    tips: ['여기서는 잘 보이게 1.5배로 했어요. 진짜 사진은 1.1배에서 1.2배를 10초 넘게 걸리게 해야 잔잔해요.', '1.2배까지 키우려면 사진도 틀보다 1.2배 넘게 큰 것을 써요. 모자라면 다가갈수록 흐려져요.'],
    html: `<figure class="film">
  <div><img src="mountain.svg" alt="해가 뜬 산"></div>
  <figcaption>그해 여름, 산으로 떠났어요.</figcaption>
</figure>`,
    code: `.film {
  width: 240px;
  margin: 0;
  padding-top: 16px;
  background: #000;
}
.film div {
  height: 118px;
  overflow: hidden;
}
.film img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 30%;
  transform-origin: 74% 30%;
  animation: closer 14s ease-in-out infinite alternate;
}
@keyframes closer {
  to { scale: 1.5; }
}
.film figcaption {
  padding: 5px 0 7px;
  color: #fff;
  font-size: 13px;
  text-align: center;
}

/* 움직임을 줄인 사람에게는 사진 한 장으로 보여요 */
@media (prefers-reduced-motion: reduce) {
  .film img { animation: none; }
}`,
    see: ['scale', 'transform-origin', 'overflow', 'object-fit', 'make-zoom-photo', 'make-photo-fade'],
    kw: '켄 번즈 효과 켄번스 사진 줌인 천천히 확대 다큐멘터리 느낌 배경 사진 움직이기 영상 같은 사진 ken burns slow zoom pan',
  },
  {
    id: 'make-photo-fade', name: '번갈아 나타나는 사진', ko: '저절로 넘어가는 세 장', cat: 'move', lv: 3, kind: 'make', still: 0.232, since: 2023,
    easy: '겹쳐 둔 사진 세 장이 스르르 바뀌며 되풀이돼요. 첫 화면이나 숙소 소개에서 여러 사진을 한 자리에 보여 줄 때 써요.',
    pro: '세 장을 그리드의 같은 칸에 겹치고 같은 움직임을 4초씩 늦게 걸어요. 12초를 셋으로 나누면 한 장의 몫은 33% 예요. 그런데 43% 까지 보이게 했어요. 다음 사진이 그 위에 다 나타난 뒤에 걷혀야 하거든요. 한 장이 흐려지는 동안 다른 장이 진해지면, 가운데에서 둘 다 반쯤 비쳐 뒤의 바탕이 희끗 보여요. 네 장으로 늘리면 16초에 한 장의 몫이 25% 이니 35% 까지 보이게 해요.',
    tips: ['5초 넘게 저절로 바뀌는 것은 멈출 방법이 있어야 해요(WCAG 2.2.2). 그래서 멈추기를 두었어요.', '사진마다 다른 링크를 걸지 않아요. 투명해도 맨 위에 있는 사진의 링크만 눌려요.'],
    html: `<div class="show">
  <div class="photos">
    <img src="mountain.svg" alt="해가 뜬 산">
    <img src="night.svg" alt="달이 뜬 밤">
    <img src="weather.svg" alt="해와 구름">
  </div>
  <label><input type="checkbox"> 멈추기</label>
</div>`,
    code: `.show { width: 210px; }
.photos {
  display: grid;
  overflow: hidden;
  border-radius: 14px;
}
.photos img {
  grid-area: 1 / 1;
  width: 100%;
  height: 128px;
  object-fit: cover;
  object-position: top;
  animation: turn 12s linear infinite backwards;
}
.photos img:nth-child(2) { animation-delay: 4s; }
.photos img:nth-child(3) { animation-delay: 8s; }
@keyframes turn {
  from { opacity: 0; }
  10%, 43% { opacity: 1; }
  53%, to { opacity: 0; }
}

.show:has(:checked) img,
.photos:hover img { animation-play-state: paused; }
.show label {
  display: block;
  width: max-content;
  padding: 8px 0;
  font-size: 14px;
  cursor: pointer;
}

/* 움직임을 줄인 사람은 손으로 밀어서 세 장을 다 봐요 */
@media (prefers-reduced-motion: reduce) {
  .photos {
    display: flex;
    gap: 6px;
    overflow-x: auto;
  }
  .photos img {
    flex: none;
    width: 80%;
    animation: none;
  }
  .show label { display: none; }
}`,
    see: ['opacity', 'animation-delay', 'at-keyframes-percent', 'animation-play-state', 'make-ken-burns', 'js:make-carousel'],
    kw: '사진 자동 슬라이드 크로스페이드 이미지 번갈아 배경 사진 전환 슬라이드쇼 겹쳐서 바뀌는 crossfade slideshow',
  },
  {
    id: 'make-tada', name: '짜잔 하고 흔들기', ko: '눈길을 끄는 선물 상자', cat: 'move', lv: 2, kind: 'make', still: 0.26,
    easy: '상자가 살짝 움츠렸다가 커지면서 좌우로 신나게 흔들려요. 선물이나 할인권처럼 꼭 봐 주었으면 하는 것 하나에 써요.',
    pro: '움츠리는 때가 먼저 있어야 튀어나오는 힘이 느껴져요. 그다음에는 커진 채로 여섯 번 흔들려요. 움직임은 50% 에서 끝나고 나머지 반은 쉬어요. 쉬지 않고 흔들면 눈길을 끄는 것이 아니라 거슬려요. 단추는 가만히 있고 안의 그림만 흔들려서 누르기 어렵지 않아요. SVG 도형은 축의 초깃값이 그림의 왼쪽 위라서, transform-box: fill-box 와 transform-origin: center 를 같이 적어야 제자리에서 흔들려요.',
    tips: ['끝없이 흔들리는 것은 곧 광고처럼 보여요. infinite 대신 3 을 적으면 세 번만 하고 멈춰요.', '새 소식이 올 때마다 흔들려면 infinite 를 빼고 JS 로 클래스를 붙였다가, animationend 이벤트에서 떼요.'],
    html: `<button class="gift" type="button">
  <svg viewBox="0 0 120 92" aria-hidden="true">
    <path class="rays" d="M60 14V3M27 24 19 14M93 24l8-10M15
      50H3M105 50h12"/>
    <g class="box">
      <path fill="#d9304f" d="M31 50h58v36H31z"/>
      <path fill="#b3203c" d="M27 38h66v14H27z"/>
      <path fill="#ffd65a" d="M54 38h12v48H54z"/>
      <path fill="none" stroke="#ffd65a" stroke-width="5"
        d="M60 37c-5-14-23-14-20-4 2 5 12 5 20 4 8 1 18 1 20-4 3-10-15-10-20
          4"/>
    </g>
  </svg>
  숙소 할인권이 왔어요
</button>`,
    code: `.gift {
  display: grid;
  justify-items: center;
  gap: 4px;
  padding: 10px 24px 14px;
  border: 2px solid #e6c65a;
  border-radius: 16px;
  background: #fff8e0;
  color: #1b1d22;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.gift:focus-visible {
  outline: 3px solid #3451c6;
  outline-offset: 2px;
}
.gift svg { width: 124px; }
.box {
  transform-box: fill-box;
  transform-origin: center;
  animation: tada 3s ease-in-out infinite;
}
@keyframes tada {
  7% {
    rotate: -4deg;
    scale: 0.85;
  }
  14%, 26%, 38% {
    rotate: 7deg;
    scale: 1.12;
  }
  20%, 32%, 44% {
    rotate: -7deg;
    scale: 1.12;
  }
  50%, 100% {
    rotate: 0deg;
    scale: 1;
  }
}

/* 상자에서 뻗는 빛. 흔들리는 동안에만 보여요 */
.rays {
  stroke: #b3400a;
  stroke-width: 5;
  stroke-linecap: round;
  animation: rays 3s infinite;
}
@keyframes rays {
  0%, 8%, 50%, 100% { opacity: 0; }
  14%, 42% { opacity: 1; }
}

/* 움직임을 줄인 사람에게는 빛이 켜진 상자가 멈춰 있어요 */
@media (prefers-reduced-motion: reduce) {
  .box, .rays { animation: none; }
}`,
    see: ['at-keyframes-percent', 'transform-box', 'make-shake', 'make-swing', 'make-pop', 'js:event-animationend'],
    kw: '타다 애니메이션 짜잔 효과 시선 끌기 주목 강조 흔들흔들 선물 상자 이벤트 단추 tada attention wiggle gift',
  },
  {
    id: 'make-cherry-blossom', name: '흩날리는 벚꽃', ko: '바람에 날리는 꽃잎', cat: 'move', lv: 3, kind: 'make', still: 0.5,
    easy: '벚꽃잎이 바람을 타고 비스듬히 흔들리며 떨어져요. 봄 여행 소식이나 꽃 축제 안내의 배경에 써요.',
    pro: '꽃잎 하나에 움직임이 둘이에요. fall 은 translate 로 비스듬히 끌어 내리고, sway 는 transform 으로 옆으로 밀면서 기울여요. 오른쪽으로 갈 때 오른쪽으로 기울어야 공기를 타는 것처럼 보여요. 둘은 다른 속성이라 함께 걸려도 서로 지우지 않아요. 둘의 시간이 딱 나누어떨어지지 않아서 떨어질 때마다 길이 조금씩 달라요. 가지의 꽃은 원의 테두리를 점선으로 그린 거예요. 길이 0 인 토막에 둥근 끝을 주면 점이 되고, 다섯 개가 꽃잎처럼 둘러서요.',
    tips: ['꽃잎은 열두 장이면 넉넉해요. 글 뒤에 깔 때는 색을 더 옅게 하고 여섯 장쯤으로 줄여요.', '바람을 바꾸려면 fall 에 있는 두 translate 의 앞 값을 고쳐요. 둘이 같으면 곧게 떨어지고, to 쪽이 더 크면 오른쪽으로 날려요.'],
    html: `<div class="spring" role="img" aria-label="꽃잎이 흩날리는 벚나무 가지">
  <i></i><i></i><i></i><i></i><i></i><i></i>
  <i></i><i></i><i></i><i></i><i></i><i></i>
  <svg viewBox="0 0 236 148">
    <path class="branch" d="M236 6q-50 4-84 26t-66 22M178 18q-6 20-26 34"/>
    <circle cx="88" cy="52" r="6"/>
    <circle cx="116" cy="38" r="6"/>
    <circle cx="150" cy="54" r="6"/>
    <circle cx="150" cy="22" r="6"/>
    <circle cx="184" cy="32" r="6"/>
    <circle cx="206" cy="10" r="6"/>
  </svg>
</div>`,
    code: `.spring {
  position: relative;
  display: flex;
  justify-content: space-around;
  width: 236px;
  height: 148px;
  overflow: hidden;
  border-radius: 14px;
  background: linear-gradient(#bfe0ff, #fff0f5);
}
.spring svg {
  position: absolute;
  inset: 0;
}
.branch {
  fill: none;
  stroke: #6b4630;
  stroke-width: 5;
  stroke-linecap: round;
}

/* 둘레가 37.7 인 원에 점 다섯을 7.54 마다 찍으면 꽃이 돼요 */
.spring circle {
  fill: #e0557f;
  stroke: #ffb3cb;
  stroke-width: 10;
  stroke-dasharray: 0 7.54;
  stroke-linecap: round;
}

.spring i {
  flex: none;
  width: 13px;
  height: 9px;
  border-radius: 90% 10% 90% 30%;
  background: #f283a6;
  animation:
    fall 7s linear infinite,
    sway 1.6s ease-in-out infinite alternate;
}
.spring i:nth-child(3n) { animation-duration: 5.5s, 1.3s; }
.spring i:nth-child(3n + 1) { animation-duration: 8.5s, 1.9s; }
.spring i:nth-child(4n) { animation-delay: -1.5s; }
.spring i:nth-child(4n + 1) { animation-delay: -6.4s; }
.spring i:nth-child(4n + 2) { animation-delay: -3.2s; }
.spring i:nth-child(4n + 3) { animation-delay: -4.8s; }
@keyframes fall {
  from { translate: 40px -20px; }
  to { translate: -50px 160px; }
}
@keyframes sway {
  from { transform: translateX(-12px) rotate(-50deg); }
  to { transform: translateX(12px) rotate(40deg); }
}

/* 움직임을 줄인 사람에게는 흩날리던 꽃잎이 멈춰 있어요 */
@media (prefers-reduced-motion: reduce) {
  .spring i { animation-play-state: paused; }
}`,
    see: ['translate', 'animation-delay', 'stroke-dasharray', 'make-confetti', 'make-snow', 'make-flower'],
    kw: '벚꽃 애니메이션 꽃잎 날리기 봄 배경 꽃비 떨어지는 꽃잎 낙엽 효과 벚꽃 축제 cherry blossom sakura petals falling',
  },
  {
    id: 'make-bubbles', name: '올라가는 물방울', ko: '바닷속 뽀글뽀글', cat: 'move', lv: 3, kind: 'make', still: 0.4,
    easy: '크고 작은 물방울이 바닥에서 흔들거리며 올라와요. 바다 여행이나 수족관 안내, 시원한 음료 소개의 배경에 써요.',
    pro: '물방울은 올라갈수록 둘레의 물이 덜 눌러서 커져요. 그래서 rise 에서 자리와 함께 크기도 0.5배에서 1배로 바꿨어요. 큰 방울이 작은 방울보다 빨리 올라가게 해야 진짜 같아요. 옆으로 흔들리는 sway 는 transform 을 써서 translate 를 지우지 않아요. 동그라미 안은 거의 비치게 두고 가장자리와 왼쪽 위의 빛만 하얗게 칠했어요. 속까지 하얗게 칠하면 눈송이처럼 보여요.',
    tips: ['animation-delay 를 음수로 줘서 열자마자 방울이 물속에 흩어져 있어요. 양수면 떠오르기 전까지 방울이 바닥에 줄지어 멈춰 있어요.', '단추 위에 깔 때는 방울 상자에 pointer-events: none 을 줘요. 없으면 방울이 누르기를 가로채요.'],
    html: `<div class="sea" role="img" aria-label="물방울이 올라오는 바닷속의 물고기">
  <svg viewBox="0 0 236 148">
    <path fill="#ff8a3d" d="M84 78q26-30 62-6l20-16q-5 22 0 44l-20-16q-36
      24-62-6Z"/>
    <path fill="#fff" d="M108 60q8 18 0 36l9 1q8-19 0-38ZM134 65q5 13 0
      26l6-4q3-9 0-18Z"/>
    <circle cx="97" cy="74" r="4" fill="#16205e"/>
    <path fill="#0b7a6b" d="M18 148q-12-30 2-56 2 26 12 56ZM36 148q0-24
      16-40-2 22-4 40ZM206 148q-10-22 4-44 2 22 12 44Z"/>
    <path fill="#e9cf94" d="M0 148v-10q60-12 118-2t118-4v16Z"/>
  </svg>
  <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
</div>`,
    code: `.sea {
  position: relative;
  display: flex;
  justify-content: space-around;
  align-items: end;
  width: 236px;
  height: 148px;
  overflow: hidden;
  border-radius: 14px;
  background: linear-gradient(#4db3e6, #14508f);
}
.sea svg {
  position: absolute;
  inset: 0;
}
.sea i {
  --size: 16px;
  flex: none;
  width: var(--size);
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(
    circle at 32% 30%,
    #fff 14%, rgb(255 255 255 / 0.15) 20% 55%, rgb(255 255 255 / 0.75)
  );
  animation:
    rise 6s linear infinite,
    sway 1.1s ease-in-out infinite alternate;
}

/* 큰 방울은 빨리, 작은 방울은 천천히 */
.sea i:nth-of-type(3n) {
  --size: 26px;
  animation-duration: 4.6s, 1.4s;
}
.sea i:nth-of-type(3n + 1) {
  --size: 11px;
  animation-duration: 7.7s, 0.9s;
}
.sea i:nth-of-type(4n) { animation-delay: -3.1s; }
.sea i:nth-of-type(4n + 1) { animation-delay: -5.2s; }
.sea i:nth-of-type(4n + 2) { animation-delay: -1.2s; }
.sea i:nth-of-type(4n + 3) { animation-delay: -2.4s; }
@keyframes rise {
  from {
    scale: 0.5;
    translate: 0 30px;
  }
  to { translate: 0 -170px; }
}
@keyframes sway {
  from { transform: translateX(-7px); }
  to { transform: translateX(7px); }
}
@media (prefers-reduced-motion: reduce) {
  .sea i { animation-play-state: paused; }
}`,
    see: ['translate', 'fn-radial-gradient', 'animation-delay', 'make-ocean', 'make-snow', 'js:make-balloon-pop'],
    kw: '거품 애니메이션 기포 물방울 올라가기 바닷속 수족관 탄산 비눗방울 어항 물고기 배경 bubbles rising underwater',
  },
  {
    id: 'make-lighthouse', name: '돌아가는 등대 불빛', ko: '밤바다를 훑는 빛줄기', cat: 'move', lv: 3, kind: 'make', still: 0.06, since: 2022,
    easy: '등대의 빛줄기가 빙 돌면서 밤바다를 훑어요. 길을 찾는 중이라는 안내나 찾는 쪽이 없다는 화면에 어울려요.',
    pro: '빛줄기는 clip-path 로 자른 세모이고, 왼쪽 끝을 축으로 rotate: y 1turn 을 해요. 세로축으로 돌면 빛이 짧아졌다가 사라지고 반대쪽으로 길어져요. 평평한 그림인데도 등불이 한 바퀴 도는 것처럼 보여요. 빛이 이쪽을 볼 때는 줄기가 안 보이는 대신 등불이 환해야 해요. y 축으로 270도 돈 때가 그때라서, 등불은 키프레임의 75% 에서 가장 밝아요. 두 움직임의 시간이 6초로 같아야 어긋나지 않아요.',
    tips: ['빛을 빨리 돌리지 않아요. 1초에 세 번 넘게 번쩍이면 발작을 일으킬 수 있어요.', '빛이 탑 뒤로 지나가게 하려면 HTML 에서 빛을 그림보다 먼저 적어요. 뒤에 적은 것이 위에 그려져요.'],
    html: `<div class="night" role="img" aria-label="밤바다를 비추는 등대">
  <i class="beam"></i>
  <svg viewBox="0 0 236 148">
    <path fill="#17396f" d="M0 116q30-8 60 0t60 0 60 0 60 0v32H0Z"/>
    <path fill="#2c3146" d="M16 134q12-26 36-28h40q24 2 36 28Z"/>
    <path fill="#fff" d="m56 108 6-62h20l6 62Z"/>
    <path fill="#d9304f" d="m57.5 92 1.6-16h25.8l1.6 16ZM61 60l1.2-14h19.6L83
      60Z"/>
    <path fill="#d9304f" d="m58 27 14-13 14 13Z"/>
    <path fill="#1b1d22" d="M57 42h30v5H57z"/>
    <path fill="#ffd65a" d="M64 27h16v15H64z"/>
    <circle class="lamp" cx="72" cy="35" r="9"/>
  </svg>
</div>`,
    code: `.night {
  position: relative;
  width: 236px;
  height: 148px;
  overflow: hidden;
  border-radius: 14px;
  background:
    radial-gradient(circle at 20px 26px, #fff 1px, transparent 2px)
      0 0 / 74px 47px,
    linear-gradient(#0c1440, #35509c 80%);
}
.night svg {
  position: absolute;
  inset: 0;
}

/* 등불(72, 35)에서 오른쪽으로 퍼지는 세모 */
.beam {
  position: absolute;
  top: -5px;
  left: 72px;
  width: 200px;
  height: 80px;
  background: linear-gradient(
    90deg, rgb(255 233 140 / 0.95), rgb(255 233 140 / 0.2)
  );
  clip-path: polygon(0 45%, 100% 0, 100% 100%, 0 55%);
  transform-origin: left;
  animation: sweep 6s linear infinite;
}
@keyframes sweep {
  to { rotate: y 1turn; }
}

/* 빛이 이쪽을 보는 75% 에서 등불이 가장 환해요 */
.lamp {
  fill: #fff6c8;
  opacity: 0.4;
  transform-box: fill-box;
  transform-origin: center;
  animation: flash 6s ease-in-out infinite;
}
@keyframes flash {
  60%, 90% { opacity: 0.4; }
  75% {
    opacity: 1;
    scale: 2;
  }
}

/* 움직임을 줄인 사람에게는 빛이 바다를 비춘 채 멈춰 있어요 */
@media (prefers-reduced-motion: reduce) {
  .beam, .lamp { animation: none; }
}`,
    see: ['rotate', 'clip-path', 'transform-origin', 'make-night-sky', 'make-ocean', 'make-orbit'],
    kw: '등대 애니메이션 빛줄기 서치라이트 회전하는 불빛 밤바다 탐조등 404 화면 그림 길 찾는 중 lighthouse beam rotate',
  },
  {
    id: 'make-windmill', name: '도는 풍차', ko: '바람 따라 도는 날개', cat: 'move', lv: 2, kind: 'make', still: 0.06,
    easy: '꽃밭에 선 풍차의 날개 네 장이 천천히 돌아요. 바람이 부는 날씨 화면이나 시골 여행 안내의 그림에 써요.',
    pro: 'SVG 안의 것은 그림의 왼쪽 위(0, 0)를 축으로 돌아요. 그래서 바깥 g 를 날개의 한가운데로 옮기고, 날개는 그 자리를 0 으로 삼아 위아래로 그렸어요. 그러면 transform-origin 을 적지 않아도 제자리에서 돌아요. 도는 g 와 옮기는 g 를 나눈 데는 까닭이 있어요. 한 g 에 둘을 다 적으면 옮긴 자리째 크게 돌아요. 늘 같은 빠르기로 돌게 linear 를 적어요. 안 적으면 ease 라서 한 바퀴마다 멈칫해요.',
    tips: ['도는 중에 animation-duration 을 바꾸면 날개가 툭 튀어요. 바람을 세게 하려면 JS 로 playbackRate 를 바꿔요.', '날개 넷을 다 그리기 번거로우면 하나만 그리고 use 로 90도씩 돌려 놓아요.'],
    html: `<svg class="field" viewBox="0 0 236 148" role="img"
  aria-label="꽃밭에서 도는 풍차">
  <path fill="#8cc084" d="M0 116q60-16 120-6t116-4v42H0Z"/>
  <path fill="#fff3dc" d="m96 130 9-66h26l9 66Z"/>
  <path fill="#b3400a" d="M101 66q17-28 34 0Z"/>
  <path fill="#5b3a1e" d="M111 130v-15q7-8 14 0v15ZM113 80h10v11h-10z"/>
  <path class="tulip" stroke="#d9304f" d="M6 130h230"/>
  <path class="tulip" stroke="#ffd65a" d="M0 142h236"/>
  <g transform="translate(118 62)">
    <g class="sails">
      <path fill="#fff" d="M1-52h14v38H1ZM14 1h38v14H14ZM-15 14h14v38h-14ZM-52
        -15h38v14h-38Z"/>
      <path d="M0-54V54M-54 0H54M8-52v38M14 8h38M-8 14v38M-52-8h38"/>
      <circle r="5"/>
    </g>
  </g>
</svg>`,
    code: `.field {
  width: 236px;
  height: 148px;
  border-radius: 14px;
  background: linear-gradient(#9ccbff, #e9f5ff);
}

/* 둥근 끝의 점선은 점이 되어서, 줄지어 핀 꽃처럼 보여요 */
.tulip {
  stroke-width: 8;
  stroke-dasharray: 0 14;
  stroke-linecap: round;
}

.sails {
  fill: #5b3a1e;
  stroke: #5b3a1e;
  stroke-width: 2;
  animation: turn 8s linear infinite;
}
@keyframes turn {
  to { rotate: 1turn; }
}

/* 움직임을 줄인 사람에게는 바람이 멎은 풍차로 보여요 */
@media (prefers-reduced-motion: reduce) {
  .sails { animation: none; }
}`,
    see: ['rotate', 'transform-box', 'ease-linear', 'html:svg-g', 'make-ferris-wheel', 'js:animation-control'],
    kw: '풍차 애니메이션 바람개비 돌아가는 날개 프로펠러 선풍기 풍력 발전기 네덜란드 바람 부는 날 windmill rotate svg',
  },
  {
    id: 'make-ferris-wheel', name: '도는 관람차', ko: '늘 바로 서 있는 칸', cat: 'move', lv: 3, kind: 'make', still: 0.04, since: 2023,
    easy: '바퀴는 천천히 도는데 매달린 칸은 기울지 않고 늘 바로 서 있어요. 놀이공원 안내나 둘러앉은 얼굴 사진을 돌릴 때 써요.',
    pro: '칸은 바퀴에 붙어서 함께 돌아요. 그대로 두면 반 바퀴 돌았을 때 모두 거꾸로 서요. 그래서 칸마다 같은 시간 동안 거꾸로 도는 reverse 를 걸어 기울기를 지웠어요. 둥글게 놓는 자리는 cos() 과 sin() 으로 셈한 translate 예요. translate 는 rotate 보다 먼저 걸려서, 칸이 옮겨 간 자리에서 저만 돌아요. 자리를 transform 의 translate() 로 적으면 거꾸로 도는 rotate 가 자리까지 되돌려서 칸이 제자리에 멈춰 버려요.',
    tips: ['두 움직임의 시간과 빠르기가 꼭 같아야 해요. 하나만 고치면 칸이 조금씩 기울어요.', '칸이 여섯이면 60deg 씩, 열이면 36deg 씩 띄워요. 360 을 칸 수로 나눠요.'],
    html: `<div class="park" role="img" aria-label="해 질 녘의 관람차">
  <svg viewBox="0 0 236 148">
    <path fill="#2b1b4d" d="M0 148v-14h34v-12h22v12h124v-18h20v18h36v14Z"/>
    <path stroke="#fff" stroke-width="5" d="M118 68 88 140M118 68l30 72"/>
  </svg>
  <div class="wheel">
    <svg viewBox="0 0 100 100">
      <path stroke="#fff" stroke-width="2" d="M0 50h100M50 0v100M15 15l70
        70M15 85l70-70"/>
    </svg>
    <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  </div>
</div>`,
    code: `.park {
  position: relative;
  width: 236px;
  height: 148px;
  overflow: hidden;
  border-radius: 14px;
  background: linear-gradient(#3b2f7a, #c8557a 70%, #ffb36b);
}
.park svg {
  position: absolute;
  inset: 0;
}
.wheel {
  position: absolute;
  top: 14px;
  left: 64px;
  box-sizing: border-box;
  width: 108px;
  aspect-ratio: 1;
  border: 4px solid #fff;
  border-radius: 50%;
  animation: turn 24s linear infinite;
}
@keyframes turn {
  to { rotate: 1turn; }
}

/* 칸은 저마다 거꾸로 돌아서 늘 바로 서요 */
.wheel i {
  --angle: 0deg;
  position: absolute;
  top: calc(50% - 5px);
  left: calc(50% - 11px);
  width: 22px;
  height: 20px;
  border-radius: 6px 6px 10px 10px;
  background: linear-gradient(#ffe9a8 45%, var(--color, #ff7a59) 0);
  transform-origin: 50% 5px;
  translate: calc(cos(var(--angle)) * 52px) calc(sin(var(--angle)) * 52px);
  animation: turn 24s linear infinite reverse;
}
.wheel i:nth-of-type(2) { --angle: 45deg; }
.wheel i:nth-of-type(3) { --angle: 90deg; }
.wheel i:nth-of-type(4) { --angle: 135deg; }
.wheel i:nth-of-type(5) { --angle: 180deg; }
.wheel i:nth-of-type(6) { --angle: 225deg; }
.wheel i:nth-of-type(7) { --angle: 270deg; }
.wheel i:nth-of-type(8) { --angle: 315deg; }
.wheel i:nth-of-type(even) { --color: #4fc3c7; }

@media (prefers-reduced-motion: reduce) {
  .wheel, .wheel i { animation: none; }
}`,
    see: ['animation-direction', 'translate', 'fn-trig', 'make-orbit', 'make-windmill', 'make-color-wheel'],
    kw: '관람차 애니메이션 대관람차 놀이공원 원형으로 배치 둥글게 놓기 돌아도 똑바로 회전해도 글자 그대로 ferris wheel counter rotate',
  },
  {
    id: 'make-hot-air-balloon', name: '떠오르는 열기구', ko: '저마다 떠오르는 셋', cat: 'move', lv: 3, kind: 'make', still: 0,
    easy: '색과 크기가 다른 열기구 셋이 저마다 다른 빠르기로 떠올라요. 해 뜰 무렵의 여행 화면이나 새로 문을 연다는 소식에 써요.',
    pro: '가까운 것은 크고 빠르게, 먼 것은 작고 느리게 떠올라야 하늘이 깊어 보여요. 바구니의 크기는 퍼센트로 적어서 --size 만 바꾸면 통째로 커져요. 떠오르기는 translate, 바람에 밀리기는 transform 을 써서 둘이 함께 걸려요. animation-delay 를 음수로 줘서 열자마자 저마다 다른 높이에 떠 있어요. 다 올라간 것은 화면 위로 나간 뒤에 아래로 되돌아가서 티가 안 나요.',
    tips: ['한 자리에 둥둥 떠 있게만 하려면 alternate 로 위아래를 오가게 해요. 글 옆에는 그쪽이 덜 거슬려요.', '시간을 셋 다 다르게 줘요. 같으면 줄에 매단 것처럼 한꺼번에 올라가요.'],
    html: `<div class="dawn" role="img" aria-label="해 뜰 무렵 떠오르는 열기구 셋">
  <i></i><i></i><i></i>
</div>`,
    code: `.dawn {
  position: relative;
  width: 236px;
  height: 148px;
  overflow: hidden;
  border-radius: 14px;
  background:
    radial-gradient(90px 34px at 40px 148px, #7a4a6b 98%, transparent),
    radial-gradient(120px 26px at 180px 148px, #5b3558 98%, transparent),
    linear-gradient(#7fa8ee, #ffc9a3 70%, #ffe3b8);
}
.dawn i {
  --size: 42px;
  position: absolute;
  bottom: -90px;
  left: 24px;
  width: var(--size);
  aspect-ratio: 1 / 1.15;
  border-radius: 50% / 42% 42% 58% 58%;
  background: repeating-linear-gradient(
    90deg, var(--color, #d9304f) 0 20%, #ffe9a8 0 40%
  );
  animation:
    rise 14s linear -6.4s infinite,
    drift 3s ease-in-out infinite alternate;
}
.dawn i:nth-child(2) {
  --size: 64px;
  --color: #3451c6;
  left: 88px;
  animation-duration: 10s, 3.6s;
  animation-delay: -4s;
}
.dawn i:nth-child(3) {
  --size: 28px;
  --color: #0e7c7b;
  left: 184px;
  animation-duration: 20s, 4.4s;
  animation-delay: -11.6s;
}

/* 바구니 */
.dawn i::after {
  content: '';
  position: absolute;
  inset: 110% 36% -26%;
  border-radius: 0 0 4px 4px;
  background: #5b3a1e;
}
@keyframes rise {
  to { translate: 0 -320px; }
}
@keyframes drift {
  to { transform: translateX(14px); }
}
@media (prefers-reduced-motion: reduce) {
  .dawn i { animation-play-state: paused; }
}`,
    see: ['translate', 'animation-delay', 'border-radius', 'make-float', 'make-cloud-drift', 'html:make-svg-balloon'],
    kw: '열기구 애니메이션 풍선 올라가기 하늘로 떠오르는 기구 새벽 하늘 위로 올라가는 효과 hot air balloon rising',
  },
  {
    id: 'make-cloud-drift', name: '흘러가는 구름', ko: '비행기 창밖 풍경', cat: 'move', lv: 3, kind: 'make', still: 0,
    easy: '비행기 창밖으로 구름이 느릿느릿 지나가요. 흐린 날의 날씨 화면이나 가는 길이라고 알려 주는 화면에 써요.',
    pro: '구름은 창의 오른쪽 바깥(left: 100%)에서 나와 왼쪽 바깥까지 가요. 옮기는 거리를 창과 구름의 너비를 더한 것보다 길게 잡아야 되돌아가는 순간이 안 보여요. 셋의 시간은 11초, 17초, 29초예요. 서로 나누어떨어지지 않아서 같은 장면이 좀처럼 되풀이되지 않아요. 가까운 구름은 크고 빠르게, 먼 구름은 작고 옅고 느리게 해요. 구름 모양은 알약에 동그라미 둘을 얹은 거예요. 작은 동그라미는 ::before 의 그림자라서 요소를 더하지 않아도 돼요.',
    tips: ['구름을 스무 개 넘게 띄우려면 요소를 늘리지 말고, 구름을 그린 넓은 배경 한 장을 통째로 밀어요.', '창틀의 안쪽 그림자는 구름 밑에 그려져요. 구름 위에 덮으려면 ::after 를 창에 꽉 채우고 거기에 그림자를 줘요.'],
    html: `<div class="cabin" role="img" aria-label="비행기 창밖으로 지나가는 구름">
  <div class="window">
    <i></i><i></i><i></i>
    <svg viewBox="0 0 132 132">
      <path fill="#dfe5ee" d="M132 84 38 108l-6 9 100 5Z"/>
      <path fill="#d9304f" d="m40 109-14-22h11l19 18Z"/>
    </svg>
  </div>
</div>`,
    code: `.cabin {
  display: grid;
  place-content: center;
  width: 236px;
  height: 148px;
  border-radius: 14px;
  background: #c9d1de;
}
.window {
  position: relative;
  width: 132px;
  height: 116px;
  overflow: hidden;
  border: 8px solid #fff;
  border-radius: 48px;
  background: linear-gradient(#2f7fd6, #bfe0ff);
}
.window svg {
  position: absolute;
  inset: 0;
}
.window i {
  position: absolute;
  inset: 62px auto auto 100%;
  width: 78px;
  height: 22px;
  border-radius: 99px;
  background: #fff;
  animation: pass 11s linear -4.4s infinite;
}
.window i::before {
  content: '';
  position: absolute;
  bottom: 5px;
  left: 14px;
  width: 36px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #fff;
  box-shadow: 24px 6px 0 -5px #fff;
}
.window i:nth-child(2) {
  top: 34px;
  opacity: 0.85;
  scale: 0.6;
  animation: pass 17s linear -11s infinite;
}
.window i:nth-child(3) {
  top: 16px;
  opacity: 0.7;
  scale: 0.4;
  animation: pass 29s linear -10s infinite;
}
@keyframes pass {
  to { translate: -240px; }
}

@media (prefers-reduced-motion: reduce) {
  .window i { animation-play-state: paused !important; }
}`,
    see: ['translate', 'animation-delay', 'box-shadow', 'make-cloud', 'make-train-pass', 'make-airplane'],
    kw: '구름 애니메이션 구름 움직이기 하늘 배경 비행기 창문 떠다니는 구름 흐림 날씨 배경 cloud drifting animation sky',
  },
  {
    id: 'make-twinkle', name: '반짝이는 별', ko: '텐트 위의 밤하늘', cat: 'move', lv: 2, kind: 'make', still: 0,
    easy: '크고 작은 별이 저마다 다른 때에 흐려졌다 밝아져요. 밤 날씨 화면이나 캠핑 안내, 새로 나왔다는 표시 둘레에 써요.',
    pro: '별은 네 귀퉁이가 뾰족한 path 예요. 맨 앞 M 의 자리만 다르고 뒤의 상대 좌표는 모두 같아서, 복사한 다음 M 만 고치면 별이 늘어나요. 별의 크기는 scale 속성으로, 반짝일 때 작아지는 것은 transform 의 scale() 로 나눠 적었어요. 둘은 곱해져서 큰 별은 크게, 작은 별은 작게 반짝여요. 걸리는 시간은 세 개마다, 출발은 네 개마다 되풀이돼요. 그래서 별 여덟 개의 박자가 모두 달라요.',
    tips: ['가장 어두울 때도 조금은 남겨 둬요. 아예 사라지면 반짝이는 것이 아니라 고장 난 불처럼 깜빡여 보여요.', '하늘 가득 잔별을 깔 때는 멈춘 별을 배경 그라디언트로 그리고, 반짝이는 별은 열 개 안쪽만 얹어요.'],
    html: `<svg class="camp" viewBox="0 0 236 148" role="img"
  aria-label="텐트 위에서 반짝이는 별">
  <g class="stars">
    <path d="M34 14q2 12 14 14-12 2-14 14-2-12-14-14 12-2 14-14Z"/>
    <path d="M76 46q2 12 14 14-12 2-14 14-2-12-14-14 12-2 14-14Z"/>
    <path d="M112 8q2 12 14 14-12 2-14 14-2-12-14-14 12-2 14-14Z"/>
    <path d="M160 36q2 12 14 14-12 2-14 14-2-12-14-14 12-2 14-14Z"/>
    <path d="M206 12q2 12 14 14-12 2-14 14-2-12-14-14 12-2 14-14Z"/>
    <path d="M28 66q2 12 14 14-12 2-14 14-2-12-14-14 12-2 14-14Z"/>
    <path d="M208 62q2 12 14 14-12 2-14 14-2-12-14-14 12-2 14-14Z"/>
    <path d="M176 2q2 12 14 14-12 2-14 14-2-12-14-14 12-2 14-14Z"/>
  </g>
  <path fill="#0b1236" d="M0 148v-26q60-12 120-4t116-4v34Z"/>
  <path fill="#e8734f" d="m66 136 52-64 52 64Z"/>
  <path fill="#ffd65a" d="m100 136 18-44 18 44Z"/>
</svg>`,
    code: `.camp {
  width: 236px;
  height: 148px;
  border-radius: 14px;
  background: linear-gradient(#131c4f, #3f58a8);
}
.stars path {
  fill: #ffe9a8;
  transform-box: fill-box;
  transform-origin: center;
  animation: twinkle 3s ease-in-out infinite;
}
@keyframes twinkle {
  50% {
    opacity: 0.25;
    transform: scale(0.5);
  }
}

/* 세 개마다 크기와 시간, 네 개마다 출발하는 때가 달라요 */
.stars path:nth-child(3n) {
  scale: 0.6;
  animation-duration: 2.3s;
}
.stars path:nth-child(3n + 2) {
  scale: 0.8;
  animation-duration: 4.1s;
}
.stars path:nth-child(4n) { animation-delay: -0.8s; }
.stars path:nth-child(4n + 2) { animation-delay: -1.7s; }
.stars path:nth-child(4n + 3) { animation-delay: -2.6s; }

/* 움직임을 줄인 사람에게는 밝은 별이 가만히 떠 있어요 */
@media (prefers-reduced-motion: reduce) {
  .stars path { animation: none; }
}`,
    see: ['opacity', 'nth-child', 'animation-delay', 'transform-box', 'make-night-sky', 'make-tent'],
    kw: '별 반짝임 애니메이션 별빛 밤하늘 스파클 캠핑 반짝반짝 효과 깜빡이는 별 twinkle sparkle stars animation',
  },
  {
    id: 'make-train-pass', name: '지나가는 기차', ko: '돌다리를 건너는 기차', cat: 'move', lv: 3, kind: 'make', still: 0.27,
    easy: '기차가 왼쪽에서 나와 골짜기의 다리를 건너 사라져요. 여행 안내의 첫 화면이나 표를 찾는 동안 보여 주는 그림에 써요.',
    pro: '기차는 다리 한가운데에 그려 두고, 키프레임에서 왼쪽 바깥과 오른쪽 바깥으로 빼요. 그래서 움직임이 걸리지 않아도 다리 위에 선 기차로 보여요. SVG 안에서 1px 은 화면의 1px 이 아니라 viewBox 의 한 칸이에요. 그림을 두 배로 키우면 옮기는 거리도 두 배가 되어서 고칠 것이 없어요. 55% 에 벌써 다 지나가고 나머지는 바깥에서 쉬어요. 나중에 적은 것이 위에 그려지니, 다리를 기차보다 뒤에 적어야 바퀴가 난간에 가려요.',
    tips: ['빠르기는 linear 로 둬요. ease 를 쓰면 다리를 벗어날 때 느려져서 역에 들어서는 기차처럼 보여요.', '역에 섰다 가게 하려면 키프레임의 30% 와 45% 에 똑같이 translate: 0 을 적어요.', '기차를 길게 늘이면 -205px 과 210px 도 함께 늘려요. 모자라면 끝 칸이 화면 안에서 툭 사라져요.'],
    html: `<svg class="valley" viewBox="0 0 236 148" role="img"
  aria-label="돌다리를 건너는 기차">
  <path fill="#9db7d6" d="M0 84 46 34l34 32 40-46 56 58 30-26 30 28v60H0Z"/>
  <path fill="#6f9c74" d="M0 148v-26q60-20 118-8t118-10v44Z"/>
  <g class="train">
    <path d="M28 52h46v30H28ZM78 52h46v30H78ZM128 52h44q22 4 30 30h-74Z"/>
    <path class="glass" d="M34 63h34M84 63h34M134 63h46"/>
    <path class="wheel" d="M37 83h160"/>
  </g>
  <path fill="#c2ab8a" d="M0 84h236v64h-6v-24a23.5 23.5 0 0 0-47 0v24h-12
    v-24a23.5 23.5 0 0 0-47 0v24h-12v-24a23.5 23.5 0 0 0-47 0v24H53
    v-24a23.5 23.5 0 0 0-47 0v24H0Z"/>
</svg>`,
    code: `.valley {
  width: 236px;
  height: 148px;
  border-radius: 14px;
  background: linear-gradient(#ffd9a8, #fff3dc 60%);
}
.train {
  fill: #c0213f;
  animation: pass 9s linear infinite;
}
@keyframes pass {
  from { translate: -205px; }
  55%, to { translate: 210px; }
}

/* 창문은 굵은 점선, 바퀴는 끝이 둥근 점선이에요 */
.glass {
  stroke: #fff3c4;
  stroke-width: 10;
  stroke-dasharray: 8 4.6;
}
.wheel {
  stroke: #1b1d22;
  stroke-width: 9;
  stroke-dasharray: 0 14.5;
  stroke-linecap: round;
}

/* 움직임을 줄인 사람에게는 다리 위에 선 기차로 보여요 */
@media (prefers-reduced-motion: reduce) {
  .train { animation: none; }
}`,
    see: ['translate', 'at-keyframes-percent', 'stroke-dasharray', 'make-car', 'make-airplane', 'html:make-svg-train'],
    kw: '기차 애니메이션 열차 지나가기 철도 다리 왼쪽에서 오른쪽으로 지나가는 효과 기차 여행 표 찾는 중 train passing bridge',
  },
  {
    id: 'make-equalizer', name: '뛰는 소리 막대', ko: '소리가 나온다는 표시', cat: 'move', lv: 2, kind: 'make', still: 0, since: 2023,
    easy: '높이가 다른 막대 일곱 개가 노래에 맞추듯 오르내려요. 지금 소리가 나오는 곳이 어디인지 알려 줄 때 써요.',
    pro: '막대를 scale 로 늘였다 줄이면 둥근 끝이 납작하게 찌그러져요. 그래서 키가 같은 막대를 아래로 끌어 내려 두고, 바닥 밑으로 넘친 만큼은 상자가 overflow: hidden 으로 잘라요. 막대마다 다른 것은 가장 높이 뛰는 자리(--peak)와 걸리는 시간뿐이에요. 진짜 소리를 재는 것은 아니에요. 소리의 크기를 따라가게 하려면 웹 오디오의 AnalyserNode 로 잰 값을 --peak 에 넣고 animation 을 빼요.',
    tips: ['소리가 멈추면 막대도 세워요. audio 의 play 와 pause 이벤트에서 클래스를 붙이고 떼면 돼요.', '노래 목록에서 지금 나오는 줄에 붙일 때는 막대 세 개를 글자만 하게 줄여요.', '막대만으로 알리지 않아요. 움직임이 안 보이는 사람도 알 수 있게 ‘듣는 중’처럼 글로도 적어요.'],
    html: `<div class="now">
  <div class="bars" aria-hidden="true">
    <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  </div>
  <div>
    듣는 중<br>
    <b>제주의 파도 소리</b><br>
    <label><input type="checkbox"> 멈추기</label>
  </div>
</div>`,
    code: `.now {
  display: flex;
  align-items: center;
  gap: 18px;
  width: max-content;
  padding: 16px 22px 12px 18px;
  border-radius: 18px;
  background: #1b1d22;
  color: #fff;
  font-size: 14px;
}
.now b { font-size: 16px; }
.now label {
  display: inline-block;
  padding: 10px 0;
  cursor: pointer;
}

.bars {
  display: flex;
  gap: 4px;
  height: 80px;
  overflow: hidden;
}
.bars i {
  width: 8px;
  border-radius: 4px;
  background: linear-gradient(#ffd65a, #ff6a4d 80%);
  translate: 0 var(--peak, 24%);
  animation: beat 0.7s ease-in-out infinite alternate;
}
.bars i:nth-child(2n) {
  --peak: 48%;
  animation-duration: 0.5s;
}
.bars i:nth-child(3n) {
  --peak: 5%;
  animation-duration: 0.9s;
}
.bars i:nth-child(5n + 1) {
  --peak: 64%;
  animation-duration: 0.6s;
}
@keyframes beat {
  to { translate: 0 84%; }
}
.now:has(:checked) i { animation-play-state: paused; }

/* 움직임을 줄인 사람에게는 높이가 다른 막대가 가만히 서 있어요 */
@media (prefers-reduced-motion: reduce) {
  .bars i { animation: none; }
  .now label { display: none; }
}`,
    see: ['animation-play-state', 'animation-direction', 'translate', 'make-audio-player', 'make-record', 'js:audio-analyser'],
    kw: '이퀄라이저 음악 재생 중 표시 소리 막대 오디오 비주얼라이저 파형 노래 나오는 중 뮤직 바 equalizer sound bars now playing',
  },
  {
    id: 'make-record', name: '도는 음반', ko: '바늘을 얹은 레코드판', cat: 'move', lv: 3, kind: 'make', still: 0.06, since: 2023,
    easy: '노래를 틀면 바늘이 판 위로 옮겨 가고 판이 돌아요. 배경 음악을 켜고 끄는 자리나 노래 소개에 써요.',
    pro: '도는 것은 가운데 종이뿐이에요. 홈은 어디서 봐도 똑같은 동그라미라서 돌려도 티가 안 나요. 판에 비친 빛은 방의 불빛이라 판과 함께 돌면 어색해요. 그래서 홈과 빛은 판에 그려 두고 종이만 돌려요. 종이는 반반 다른 색이라야 도는 것이 보여요. 한 바퀴를 1.8초로 둔 것은 LP 판이 1분에 33과 3분의 1바퀴를 돌기 때문이에요. 멈출 때는 animation 을 지우지 않고 animation-play-state 로 세워요. 지우면 종이가 처음 자리로 툭 돌아가요.',
    tips: ['바늘 팔의 축은 위쪽 끝에 있어요. transform-origin 을 그 자리로 옮기지 않으면 팔이 한가운데를 중심으로 헛돌아요.', '들어오자마자 소리가 나오게 하지 않아요. 브라우저가 막기도 하고, 조용한 곳에 있는 사람이 깜짝 놀라요.'],
    html: `<div class="player">
  <div class="deck" aria-hidden="true">
    <div class="disc"><b>여름</b></div>
    <i class="arm"></i>
  </div>
  <label><input type="checkbox" checked> 노래 틀기</label>
</div>`,
    code: `.deck {
  position: relative;
  width: 220px;
  height: 140px;
  border-radius: 16px;
  background:
    radial-gradient(circle at 194px 112px, #fff3dc 11px, transparent 12px),
    #a8673a;
}
.disc {
  position: absolute;
  top: 8px;
  left: 10px;
  display: grid;
  place-content: center;
  width: 124px;
  aspect-ratio: 1;
  border-radius: 50%;
  background:
    conic-gradient(
      from 30deg, rgb(255 255 255 / 0.35), transparent 30deg 150deg,
      rgb(255 255 255 / 0.35) 180deg, transparent 210deg 330deg,
      rgb(255 255 255 / 0.35)
    ),
    repeating-radial-gradient(#1b1d22 0 2px, #3b3f49 3px 4px);
}
.disc b {
  width: 54px;
  height: 54px;
  border-radius: 50%;
  background:
    radial-gradient(#1b1d22 3px, transparent 4px),
    linear-gradient(#c0213f 50%, #ffd65a 0);
  color: #fff;
  font-size: 12px;
  line-height: 28px;
  text-align: center;
  animation: turn 1.8s linear infinite paused;
}
@keyframes turn {
  to { rotate: 1turn; }
}
.arm {
  position: absolute;
  top: 14px;
  right: 44px;
  width: 8px;
  height: 100px;
  border-radius: 4px;
  background: linear-gradient(#1b1d22 16px, #eef1f6 0 84px, #1b1d22 0);
  transform-origin: 50% 8px;
  transition: rotate 0.8s;
}
.player:has(:checked) b { animation-play-state: running; }
.player:has(:checked) .arm { rotate: 34deg; }

@media (prefers-reduced-motion: reduce) {
  .disc b { animation: none; }
  .arm { transition: none; }
}`,
    see: ['animation-play-state', 'fn-repeating-gradient', 'fn-conic-gradient', 'transform-origin', 'make-equalizer', 'js:audio-play'],
    kw: '레코드판 엘피 턴테이블 음악 재생 애니메이션 돌아가는 판 배경 음악 앨범 회전 축음기 vinyl record spinning turntable lp',
  },
  {
    id: 'make-countdown-ring', name: '줄어드는 고리', ko: '10초를 거꾸로 세는 원', cat: 'move', lv: 3, kind: 'make', still: 0.44,
    easy: '둥근 고리가 10초 동안 줄어들고 가운데 수가 함께 내려가요. 자리를 잡아 두는 시간이나 문제를 푸는 시간을 보여 줄 때 써요.',
    pro: '수는 10부터 0까지 세로로 적은 긴 띠예요. 한 줄만 보이는 창 안에서 steps(10) 으로 한 줄씩 툭툭 올려요. 줄 높이가 1.2em 이라 열 줄을 올리면 12em 이에요. 고리는 linear 라서 끊김 없이 줄어요. 둘 다 10초라 고리가 다 사라질 때 0 이 나와요. 색은 70% 까지 파랗다가 짧게 붉어져요. 키프레임에 적은 속성은 따로따로 이어져요. 그래서 색의 자리를 더 적어도 줄어드는 빠르기는 그대로예요.',
    tips: ['CSS 는 다 됐다는 것을 보여 주기만 해요. 끝난 뒤에 할 일은 JS 에서 animationend 이벤트로 받아요.', '돈이나 자리가 걸린 시간은 화면이 아니라 서버의 시계로 다시 확인해요. 새로 고치면 고리는 처음부터 줄어요.', '남은 시간이 적다고 고리를 깜빡이지 않아요. 색과 수만으로 넉넉하고, 깜빡이면 마음만 급해져요.'],
    html: `<input type="checkbox" id="hold" checked>
<label for="hold">창가 자리 잡아 두기</label>
<div class="timer" role="timer" aria-label="10초 동안 잡아 둬요">
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="43"/>
    <circle class="left" cx="50" cy="50" r="43" pathLength="1"/>
  </svg>
  <b aria-hidden="true"></b>
</div>`,
    code: `label {
  display: inline-block;
  padding: 8px 4px;
  cursor: pointer;
}
.timer {
  display: grid;
  place-items: center;
  width: 120px;
  margin: 0 auto;
}
.timer > * { grid-area: 1 / 1; }
.timer circle {
  fill: none;
  stroke: #dbe1ee;
  stroke-width: 11;
}
.timer .left {
  stroke: #3451c6;
  stroke-dasharray: 1 2;
  transform-origin: center;
  rotate: -90deg;
}

/* 한 줄만 보이는 창과 그 안의 긴 띠 */
.timer b {
  height: 1.2em;
  overflow: hidden;
  font-size: 40px;
  line-height: 1.2;
  text-align: center;
}
.timer b::before {
  content: '10\\A 9\\A 8\\A 7\\A 6\\A 5\\A 4\\A 3\\A 2\\A 1\\A 0';
  display: block;
  white-space: pre;
}

:checked ~ .timer .left { animation: drain 10s linear forwards; }
:checked ~ .timer b::before { animation: count 10s steps(10) forwards; }
@keyframes drain {
  70% { stroke: #3451c6; }
  74% { stroke: #c0213f; }
  to {
    stroke: #c0213f;
    stroke-dashoffset: 1;
  }
}
@keyframes count {
  to { translate: 0 -12em; }
}

/* 움직임을 줄인 사람에게는 고리도 1초에 한 칸씩 줄어요 */
@media (prefers-reduced-motion: reduce) {
  :checked ~ .timer .left { animation-timing-function: steps(10); }
}`,
    see: ['fn-steps', 'stroke-dasharray', 'make-ring-progress', 'html:role-timer', 'js:make-countdown', 'js:event-animationend'],
    kw: '카운트다운 원형 타이머 남은 시간 거꾸로 세기 10초 세기 줄어드는 원 제한 시간 퀴즈 시간 countdown ring timer circle',
  },
  {
    id: 'make-hourglass', name: '모래시계', ko: '다 내려오면 뒤집혀요', cat: 'move', lv: 3, kind: 'make', still: 0.5, since: 2022,
    easy: '위 칸의 모래가 줄고 아래 칸에 쌓이다가, 다 내려오면 통째로 뒤집혀요. 조금 오래 걸리는 일을 기다릴 때 보여 줘요.',
    pro: '세모로 자른 칸 둘이 있고, 모래는 칸을 꽉 채운 네모예요. 위 칸에서는 네모가 아래로 빠지고 아래 칸에서는 밀려 들어와요. 아래 칸은 위 칸을 180도 돌린 것이라 자르는 모양을 한 번만 적었어요. 좁아지는 병에서 모래가 고르게 새면 윗면은 처음에 느리고 끝에 빨라요. cubic-bezier(0.67, 0.33, 1, 0.67) 이 세모에 꼭 맞는 빠르기예요. 다 돌아간 모습과 처음 모습이 똑같아서 되풀이되는 자리가 안 보여요.',
    tips: ['얼마나 남았는지 알 수 있는 일에는 진행 막대를 써요. 모래시계는 기다려 달라는 뜻만 전해요.', '바탕이 어두우면 병 색을 rgb(255 255 255 / 0.2) 처럼 비치는 흰색으로 바꿔요.'],
    html: `<div class="wait">
  <div class="glass" aria-hidden="true"><i></i><i></i></div>
  <p role="status">일주일 치 날씨를<br>모으고 있어요</p>
</div>`,
    code: `.wait {
  display: flex;
  align-items: center;
  gap: 20px;
}
.glass {
  position: relative;
  display: grid;
  width: 78px;
  height: 104px;
  padding: 0 6px;
  border: solid #8a5a2b;
  border-width: 11px 0;
  border-radius: 6px;
  animation: turn 8s ease-in-out infinite;
}
.glass i {
  background: #cfdcf2;
  clip-path: polygon(0 0, 100% 0, 53% 100%, 47% 100%);
}
.glass i + i { rotate: 180deg; }
.glass i::before {
  content: '';
  display: block;
  height: 100%;
  background: #d98e1f;
  animation: sink 8s cubic-bezier(0.67, 0.33, 1, 0.67) infinite;
}
.glass i + i::before { animation-name: fill; }

/* 가운데로 떨어지는 모래 줄기 */
.glass::after {
  content: '';
  position: absolute;
  inset: 50% calc(50% - 1.5px) 0;
  background: #d98e1f;
  animation: stream 8s step-end infinite;
}
@keyframes sink {
  88%, to { translate: 0 100%; }
}
@keyframes fill {
  from { translate: 0 -100%; }
  88%, to { translate: 0 0; }
}
@keyframes stream {
  88%, to { opacity: 0; }
}
@keyframes turn {
  90% { rotate: 0deg; }
  to { rotate: 180deg; }
}

/* 움직임을 줄인 사람에게는 반쯤 내려온 모래시계가 멈춰 있어요 */
@media (prefers-reduced-motion: reduce) {
  .glass, .glass::after, .glass i::before {
    animation-play-state: paused;
    animation-delay: -4s;
  }
}`,
    see: ['clip-path', 'fn-cubic-bezier', 'rotate', 'make-loading-squares', 'make-spinner', 'html:role-status'],
    kw: '모래시계 애니메이션 기다림 로딩 시간 재는 그림 뒤집히는 모래 처리 중 대기 화면 hourglass sand timer loading',
  },
  {
    id: 'make-hover-lift', name: '올리면 떠오르는 카드', ko: '그림자가 깊어지는 여행지', cat: 'move', lv: 2, kind: 'make', since: 2022,
    easy: '마우스를 올린 카드가 살짝 떠오르고 밑의 그림자가 넓게 번져요. 여러 카드 가운데 어느 것을 누르게 될지 알려 줘요.',
    pro: '마우스는 움직이지 않는 li 가 받고, 떠오르는 것은 안의 카드예요. 카드에 바로 :hover 를 걸면 아래쪽 끝에 댔을 때 카드가 마우스를 벗어나 내려왔다 올라갔다 하며 덜덜 떨려요. 깊은 그림자는 ::after 에 미리 그려 두고 opacity 만 바꿔요. box-shadow 를 바로 움직이면 흐린 그림자를 프레임마다 다시 그려서, 카드가 많은 쪽에서는 버벅일 수 있어요. ::after 가 카드를 덮고 있지만 링크의 자식이라 누르는 데는 지장이 없어요.',
    tips: ['떠오르는 높이는 4px 에서 8px 이면 넉넉해요. 여기서는 잘 보이게 10px 로 했어요.', '누를 수 없는 카드에는 걸지 않아요. 떠오르면 눌러도 되는 것으로 알아요.', '떠오르기만 하고 색이나 밑줄이 그대로면 저시력인 사람은 모를 수 있어요. 초점 테두리는 꼭 남겨요.'],
    html: `<ul class="places">
  <li><a href="#"><img src="mountain.svg" alt=""><b>강릉</b> 맑음</a></li>
  <li class="on">
    <a href="#"><img src="night.svg" alt=""><b>부산</b> 맑은 밤</a>
  </li>
  <li><a href="#"><img src="weather.svg" alt=""><b>제주</b> 구름</a></li>
</ul>`,
    code: `.places {
  display: flex;
  gap: 14px;
  margin: 0;
  padding: 14px 4px 24px;
  list-style: none;
}
.places a {
  position: relative;
  display: block;
  width: 80px;
  padding: 6px 6px 10px;
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 1px 4px rgb(16 24 40 / 0.35);
  color: #1b1d22;
  font-size: 13px;
  text-align: center;
  text-decoration: none;
  transition: translate 0.25s ease-out;
}
.places img {
  display: block;
  width: 100%;
  height: 66px;
  margin-bottom: 6px;
  border-radius: 9px;
  object-fit: cover;
  object-position: 50% 25%;
}

/* 깊은 그림자는 미리 그려 두고 진하기만 바꿔요 */
.places a::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 14px;
  box-shadow: 0 16px 22px -4px rgb(16 24 40 / 0.5);
  opacity: 0;
  transition: opacity 0.25s ease-out;
}

/* .on 은 떠오른 모습을 견줘 보려고 두었어요 */
.places :is(li:hover, .on) a::after,
.places a:focus-visible::after { opacity: 1; }
.places a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}

/* 움직임을 줄인 사람에게는 떠오르지 않고 그림자만 짙어져요 */
@media (prefers-reduced-motion: no-preference) {
  .places :is(li:hover, .on) a,
  .places a:focus-visible { translate: 0 -10px; }
}`,
    see: ['translate', 'box-shadow', 'transition', 'hover', 'make-hover-overlay', 'make-card'],
    kw: '호버 카드 효과 마우스 올리면 떠오르기 그림자 커지기 카드 들리기 떠 있는 느낌 hover lift card elevation shadow',
  },
  {
    id: 'make-hover-overlay', name: '올리면 덮이는 설명', ko: '사진 위로 올라오는 글', cat: 'move', lv: 2, kind: 'make', since: 2022,
    easy: '사진 밑에 이름만 보이다가, 마우스를 올리면 설명이 올라와 사진을 덮어요. 사진이 주인공인 목록에서 글을 아껴 보여 줄 때 써요.',
    pro: '설명은 사진만큼 큰 상자이고, 이름 한 줄(42px)만 남기고 밑으로 내려가 있어요. 올리면 translate 가 0 이 되어 제자리로 와요. 이름은 늘 보이니 무엇인지 몰라서 마우스를 대 볼 일이 없어요. 터치 화면에는 올린다는 것이 없어요. 그래서 @media (hover: none) 에서는 덮는 대신 사진 밑에 글을 그대로 펼쳐 둬요. 넘친 상자는 눈에만 안 보일 뿐이라 낭독기는 설명까지 다 읽어요.',
    tips: ['설명은 두세 줄로 끝나게 적어요. 상자보다 길면 끝이 잘려서 못 읽어요.', '값이나 마감 날처럼 꼭 봐야 하는 것은 숨기지 않아요. 올려 보지 않고 지나가는 사람은 모르고 넘어가요.', '설명 안에 단추를 넣으려면 바깥을 a 로 감싸지 않아요. 링크 안에는 단추를 넣을 수 없어요.'],
    html: `<div class="spots">
  <a href="#">
    <img src="weather.svg" alt="">
    <span><b>제주</b> 오름에 올라 구름을 봐요. 한 시간쯤 걸려요.</span>
  </a>
  <a class="on" href="#">
    <img src="night.svg" alt="">
    <span><b>부산</b> 밤바다를 따라 걸어요. 20분쯤 걸려요.</span>
  </a>
</div>`,
    code: `.spots {
  display: flex;
  gap: 12px;
}
.spots a {
  position: relative;
  width: 122px;
  height: 142px;
  overflow: hidden;
  border-radius: 14px;
}
.spots img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.spots span {
  position: absolute;
  inset: 0;
  padding: 9px 12px;
  background: rgb(13 60 58 / 0.9);
  color: #fff;
  font-size: 14px;
  translate: 0 calc(100% - 42px);
  transition: translate 0.3s ease-out;
}
.spots b {
  display: block;
  margin-bottom: 8px;
  font-size: 16px;
}

/* .on 은 다 덮인 모습을 견줘 보려고 두었어요 */
.spots a:is(:hover, :focus-visible, .on) span { translate: 0 0; }
.spots a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}

/* 터치 화면에서는 사진 밑에 글을 펼쳐 둬요 */
@media (hover: none) {
  .spots a { height: auto; }
  .spots img { height: 80px; }
  .spots a span {
    position: static;
    display: block;
    translate: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .spots span { transition: none; }
}`,
    see: ['translate', 'overflow', 'mq-hover', 'idea-hover-touch', 'make-hover-lift', 'make-zoom-photo'],
    kw: '이미지 오버레이 호버 설명 마우스 올리면 글 나오기 사진 위 글자 덮개 썸네일 설명 캡션 올라오기 hover overlay caption slide up',
  },
  {
    id: 'make-accordion-gallery', name: '올리면 펴지는 사진 띠', ko: '하나만 넓어지는 네 장', cat: 'move', lv: 3, kind: 'make',
    easy: '좁게 접힌 사진 넷 가운데 마우스를 올린 것만 넓게 펴져요. 좁은 자리에 여행지 몇 곳을 나란히 소개할 때 써요.',
    pro: '펴지는 것은 flex-grow 를 1 에서 4 로 바꾼 거예요. 남는 너비를 몫대로 나누는 값이라, 하나가 커지면 나머지는 저절로 좁아지고 전체 너비는 그대로예요. 칸이 사진보다 좁게 줄어들 수 있는 것은 overflow: hidden 과 사진의 width: 100% 덕분이에요. 둘 다 없으면 사진 너비에서 멈춰요. 가로로 긴 사진은 벌써 높이에 맞춰 커져 있어요. 그래서 칸이 넓어져도 더 커지지 않고 가려진 옆쪽만 드러나요. 아무 데도 올리지 않았을 때는 :not(:hover, :focus-within) 이 맞아서 첫 장이 펴져 있어요.',
    tips: ['flex-grow 는 프레임마다 배치를 다시 셈해요. 사진은 다섯 장 안쪽으로 두고, 밑의 글이 밀리지 않게 띠의 높이를 못 박아요.', '좁아졌을 때도 이름이 잘리지 않게 두세 글자로 적어요. 긴 이름은 펴졌을 때만 보여요.'],
    html: `<div class="strip">
  <a href="#"><img src="mountain.svg" alt=""><b>강릉</b></a>
  <a href="#"><img src="night.svg" alt=""><b>부산</b></a>
  <a href="#"><img src="weather.svg" alt=""><b>제주</b></a>
  <a href="#"><img src="mountain.svg" alt=""><b>전주</b></a>
</div>`,
    code: `.strip {
  display: flex;
  gap: 6px;
  width: 264px;
  height: 146px;
}
.strip a {
  position: relative;
  flex: 1;
  overflow: hidden;
  border-radius: 16px;
  transition: flex-grow 0.4s ease-out;
}
.strip img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.strip b {
  position: absolute;
  inset: auto 0 0;
  padding: 18px 0 8px;
  background: linear-gradient(transparent, rgb(16 24 40 / 0.85) 40%);
  color: #fff;
  font-size: 14px;
  text-align: center;
  white-space: nowrap;
}

.strip a:is(:hover, :focus-visible),
.strip:not(:hover, :focus-within) a:first-child { flex-grow: 4; }
.strip a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 1px;
}

/* 터치 화면에서는 모두 펴 두고 옆으로 밀어 봐요 */
@media (hover: none) {
  .strip { overflow-x: auto; }
  .strip a { flex: 0 0 60%; }
}
@media (prefers-reduced-motion: reduce) {
  .strip a { transition: none; }
}`,
    see: ['flex-grow', 'flex', 'focus-within', 'object-fit', 'make-zoom-photo', 'make-gallery'],
    kw: '아코디언 갤러리 이미지 아코디언 마우스 올리면 넓어지는 사진 펼쳐지는 배너 가로 아코디언 expanding cards image accordion',
  },
  {
    id: 'make-details-smooth', name: '부드럽게 펼쳐지는 칸', ko: '0fr 에서 1fr 로 열기', cat: 'move', lv: 3, kind: 'make', since: 2025,
    easy: '누르면 밑의 글이 스르르 내려오며 펼쳐져요. 안에 든 글이 얼마나 긴지 몰라도 되고 JS 도 필요 없어요.',
    pro: 'height 를 0 에서 auto 로 잇는 것은 아직 크롬에서만 돼요. 그리드의 줄은 어디서나 0fr 에서 1fr 까지 이어져요. 줄이 하나면 1fr 은 그 안의 글이 다 보이는 높이예요. ::details-content 는 details 가 여닫는 부분을 감싼 상자예요. 이것을 그리드로 만들고 안의 div 에 overflow: hidden 을 주면 0 까지 줄어요. 닫을 때 글이 먼저 사라지지 않게 content-visibility 도 allow-discrete 로 이어요. 사파리(27.2)는 열 때만 부드럽고 닫을 때는 바로 접혀요.',
    tips: ['여백은 줄어드는 div 가 아니라 그 안의 ul 에 줘요. div 에 준 여백은 줄지 않아서 열릴 때 그만큼 툭 튀어요.', '::details-content 를 모르는 브라우저는 그 규칙만 버려요. 움직임 없이 예전처럼 잘 열려요.', '0.2초에서 0.4초가 알맞아요. 자주 여닫는 칸이 느리면 답답해요.'],
    html: `<details class="more" open>
  <summary>오늘 제주는 18도예요</summary>
  <div>
    <ul>
      <li>아침 <b>맑음</b></li>
      <li>낮 <b>구름 조금</b></li>
      <li>밤 <b>비</b></li>
    </ul>
  </div>
</details>`,
    code: `.more {
  width: 236px;
  overflow: hidden;
  border-radius: 16px;
  background: #0e5f5e;
  color: #fff;
}
.more summary {
  padding: 12px 16px;
  font-weight: 700;
  cursor: pointer;
}
.more summary::marker { color: #ffd65a; }
.more summary:focus-visible {
  border-radius: 16px;
  outline: 3px solid #ffd65a;
  outline-offset: -3px;
}

/* 줄 높이를 0 에서 글이 다 보이는 만큼까지 이어요 */
.more::details-content {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.35s ease-out,
    content-visibility 0.35s allow-discrete;
}
.more[open]::details-content { grid-template-rows: 1fr; }
.more > div { overflow: hidden; }

.more ul {
  margin: 0;
  padding: 0 16px 10px;
  list-style: none;
}
.more li {
  display: flex;
  justify-content: space-between;
  padding: 6px 0;
  border-top: 1px solid rgb(255 255 255 / 0.3);
}

@media (prefers-reduced-motion: reduce) {
  .more::details-content { transition: none; }
}`,
    see: ['details-content', 'grid-template-rows', 'transition-behavior', 'content-visibility', 'make-accordion', 'html:details'],
    kw: '높이 자동 애니메이션 height auto 트랜지션 details 부드럽게 접기 펼치기 더 보기 스르륵 열기 0fr 1fr smooth expand collapse',
  },
  {
    id: 'make-dialog-fade', name: '스르르 닫히는 창', ko: '닫힐 때도 흐려지는 알림', cat: 'move', lv: 3, kind: 'make', w: 360, since: 2025,
    easy: '창이 나타날 때뿐 아니라 닫힐 때도 스르르 흐려지며 사라져요. 툭 없어지는 창이 거슬릴 때 써요.',
    pro: '닫힌 dialog 는 그 자리에서 display: none 이 돼서 흐려질 틈이 없어요. 여기서는 display: block 으로 늘 남겨 두고 visibility 로 감춰요. visibility 를 transition 에 함께 적으면 다 흐려진 다음에야 숨어요. 숨은 창은 낭독기가 읽지 않고 Tab 으로도 못 가요. 뒤를 덮는 막은 ::backdrop 이 아니라 창의 아주 큰 그림자예요. ::backdrop 은 사파리와 파이어폭스에서 창이 닫히자마자 사라지는데, 그림자는 창과 함께 흐려져요. 닫힌 창은 맨 위 층에서 내려오니 z-index 도 적어 둬요.',
    tips: ['display 와 overlay 를 allow-discrete 로 잇는 새 방법도 있어요. 다만 아직은 크롬에서만 닫을 때까지 부드러워요.', '닫히는 시간은 0.3초를 넘기지 않아요. 이미 닫은 창이 오래 남아 있으면 뒤의 것을 누르기 어려워요.', '열릴 때는 visibility 를 잇지 않아요. 이으면 초점이 창 안으로 못 들어가요. 사파리에서는 그래도 못 들어가니, 연 다음 JS 로 단추에 focus() 를 불러요.'],
    html: `<main>
  <h3>강릉 가는 날</h3>
  <button class="btn" type="button" commandfor="rain"
    command="show-modal">날씨 알림 보기</button>
</main>
<!-- open 은 모습을 보려고 적었어요. 쓸 때는 빼요 -->
<dialog class="notice" id="rain" aria-labelledby="title" open>
  <img src="weather.svg" alt="">
  <h3 id="title">오후부터 흐려져요</h3>
  <p>밤에는 비가 와요. 우산을 챙겨요.</p>
  <form method="dialog"><button class="btn">알겠어요</button></form>
</dialog>`,
    code: `h3 { margin: 0 0 4px; }
.btn {
  height: 42px;
  padding: 0 18px;
  border: 0;
  border-radius: 21px;
  background: #0e5f5e;
  color: #fff;
  font: inherit;
  cursor: pointer;
}
.btn:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}

/* 닫혀도 자리는 남겨 두고 눈에만 안 보이게 해요 */
.notice {
  position: fixed;
  inset: 0;
  z-index: 10;
  display: block;
  box-sizing: border-box;
  width: 270px;
  padding: 0 0 16px;
  overflow: hidden;
  border: 0;
  border-radius: 20px;
  box-shadow: 0 0 0 100vmax rgb(12 60 72 / 0.6);
  text-align: center;
  visibility: hidden;
  opacity: 0;
  translate: 0 20px;
  transition: opacity 0.3s, translate 0.3s, visibility 0.3s;
}
.notice[open] {
  visibility: visible;
  transition: opacity 0.3s, translate 0.3s;
  opacity: 1;
  translate: 0 0;
}
.notice::backdrop { background: none; }
.notice img {
  width: 100%;
  height: 72px;
  margin-bottom: 8px;
  object-fit: cover;
}
.notice p { margin: 0 0 10px; }

/* 움직임을 줄인 사람에게는 옮기지 않고 흐림만 바꿔요 */
@media (prefers-reduced-motion: reduce) {
  .notice { translate: 0 0; }
}`,
    see: ['visibility', 'transition-behavior', 'backdrop', 'make-modal', 'html:dialog', 'html:attr-command'],
    kw: '모달 닫힘 애니메이션 팝업 페이드 아웃 다이얼로그 부드럽게 닫기 창 사라지는 효과 fade out dialog close transition modal exit',
  },
  {
    id: 'make-cube-spin', name: '도는 정육면체', ko: '면마다 다른 여행지', cat: 'move', lv: 3, kind: 'make', still: 0.03, since: 2022,
    easy: '도시 이름이 적힌 여섯 면짜리 상자가 비스듬히 돌아요. 여행지를 하나씩 돌려 보여 주거나 무엇이 나올지 고르는 화면에 써요.',
    pro: '여섯 면은 모두 한자리에 겹쳐 있던 네모예요. 저마다 다른 쪽을 보게 돌린 뒤 translateZ() 로 한 변의 반만큼 앞으로 밀어내면 상자가 돼요. 먼저 돌리고 밀어야 해서 순서가 정해진 rotate 속성 대신 transform 에 적었어요. transform-style: preserve-3d 가 없으면 여섯 면이 한 장으로 납작해져요. 앞으로 기운 것은 상자의 rotate, 도는 것은 transform 이 맡아요. 그래서 키프레임에는 도는 각도만 있어요.',
    tips: ['크기를 바꿀 때는 --size 만 고쳐요. 밀어내는 거리도 이 값의 반으로 셈해요.', '상자에 overflow: hidden 이나 1보다 작은 opacity 를 주면 납작해져요. 흐리게 하려면 바깥 상자에 줘요.', '키프레임에 from 도 적어요. 빼면 사파리(27.2)는 한 바퀴 뒤의 각도를 같은 자리로 보고 돌지 않아요.'],
    html: `<div class="view" role="img" aria-label="도시 이름이 적힌 정육면체">
  <div class="cube">
    <b>서울</b><b>부산</b><b>강릉</b><b>전주</b><b>제주</b><b></b>
  </div>
</div>`,
    code: `.view {
  --size: 88px;
  display: grid;
  place-content: center;
  width: 220px;
  height: 152px;
  perspective: 460px;
}
.cube {
  position: relative;
  width: var(--size);
  aspect-ratio: 1;
  rotate: x -26deg;
  transform: rotateY(-34deg);
  transform-style: preserve-3d;
  animation: spin 14s linear infinite;
}
@keyframes spin {
  from { transform: rotateY(-34deg); }
  to { transform: rotateY(326deg); }
}

/* 돌린 다음 상자 크기의 반만큼 앞으로 밀어내요 */
.cube b {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  background: #3451c6;
  color: #fff;
  font-size: 24px;
  transform: rotateY(var(--turn, 0deg)) translateZ(calc(var(--size) / 2));
}
.cube b:nth-child(2) {
  --turn: 90deg;
  background: #1f3288;
}
.cube b:nth-child(3) { --turn: 180deg; }
.cube b:nth-child(4) {
  --turn: 270deg;
  background: #1f3288;
}
.cube b:nth-child(n + 5) {
  background: #ffd65a;
  color: #1b1d22;
  transform: rotateX(90deg) translateZ(calc(var(--size) / 2));
}
.cube b:nth-child(6) {
  transform: rotateX(-90deg) translateZ(calc(var(--size) / 2));
}

/* 움직임을 줄인 사람에게는 세 면이 보이게 멈춰 있어요 */
@media (prefers-reduced-motion: reduce) {
  .cube { animation: none; }
}`,
    see: ['preserve-3d', 'transform-style', 'perspective', 'fn-rotate', 'make-cube', 'make-flip-card'],
    kw: '3D 큐브 회전 입체 상자 돌리기 주사위 굴리기 정육면체 애니메이션 여섯 면 rotating cube 3d spin preserve-3d',
  },
] satisfies CssEntry[]

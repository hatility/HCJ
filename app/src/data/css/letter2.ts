// 만들기 · 글자 둘째 묶음: 어긋나고 출렁이고 비치는 제목 글자
import type { CssEntry } from '../../types'

export default [
  {
    id: 'make-text-glitch', name: '지직거리는 글자', ko: '어긋난 색 조각 둘', cat: 'letter', lv: 3, kind: 'make', still: 0.3,
    easy: '신호가 끊기는 화면처럼 글자가 가로로 찢어져 튀어요. 찾는 쪽이 없다는 화면이나 게임, 공포 이야기의 제목에 써요.',
    pro: '같은 글을 ::before 와 ::after 로 한 겹씩 더 얹어요. 분홍은 왼쪽으로, 하늘색은 오른쪽으로 5px 밀어요. 겹마다 clip-path: inset() 으로 높이의 24% 만 남겨 가는 띠로 만들어요. 띠의 자리는 --y 하나가 정해요. steps(1) 은 값과 값 사이를 잇지 않아서 띠가 뚝뚝 건너뛰어요. 글은 attr() 로 data-text 에서 가져와요. 빗금 뒤의 빈 따옴표는 낭독기가 같은 글을 세 번 읽지 않게 하는 빈 대체 글이에요.',
    tips: ['1초에 세 번 넘게 번쩍이면 빛에 예민한 사람에게 위험해요. 여기서는 0.5초에 한 번쯤 튀어요.', '글을 고칠 때 data-text 도 같이 고쳐요. 하나만 바꾸면 다른 글자가 겹쳐 보여요.'],
    html: `<h2 class="glitch" data-text="신호 없음">신호 없음</h2>`,
    code: `body { background: #12172b; }
.glitch {
  position: relative;
  width: max-content;
  margin: 0;
  color: #fff;
  font-size: 54px;
  font-weight: 900;
  line-height: 1.3;
}

/* 같은 글을 두 겹 더 얹고 가는 띠만 남겨요 */
.glitch::before,
.glitch::after {
  --y: 24%;
  content: attr(data-text);
  content: attr(data-text) / '';
  position: absolute;
  inset: 0;
  color: #ff4d8d;
  clip-path: inset(var(--y) -9px calc(76% - var(--y)));
  translate: -5px 0;
  animation: tear 2.4s steps(1) 2;
}
.glitch::after {
  --y: 54%;
  color: #35e0ff;
  translate: 5px 0;
  animation-direction: reverse;
}
@keyframes tear {
  0% { --y: 24%; }
  20% { --y: 60%; }
  40% { --y: 38%; }
  60% { --y: 14%; }
  80% { --y: 50%; }
}
@media (prefers-reduced-motion: reduce) {
  .glitch::before,
  .glitch::after { animation: none; }
}`,
    see: ['fn-attr', 'clip-path', 'fn-steps', 'content', 'mq-prefers-reduced-motion', 'make-text-cut'],
    kw: '글리치 깨진 글자 신호 끊김 화면 떨림 지지직 glitch 노이즈 404 제목',
  },
  {
    id: 'make-text-wave', name: '물결치는 글자', ko: '한 글자씩 늦게 뛰기', cat: 'letter', lv: 3, kind: 'make', still: 0.29,
    easy: '글자가 왼쪽부터 차례로 뛰어올라 물결이 지나가는 것처럼 보여요. 물놀이 안내나 축하하는 짧은 제목에 써요.',
    pro: '글자마다 span 으로 감싸고 --i 에 차례를 적어요. 거기에 0.12초를 곱한 만큼 늦게 시작해요. 30% 에서 가장 높이 뛰고 60% 에서 내려와 나머지는 쉬어요. 이 쉬는 시간이 있어야 물결이 한 번씩 밀려와요. translate 로 옮겨서 둘레의 글은 밀리지 않아요. 글자를 쪼개면 낭독기가 하나씩 끊어 읽을 수 있어요. 그래서 제목에 aria-label 로 온전한 글을 적고 조각은 aria-hidden 으로 감춰요.',
    tips: ['줄 속의 span 에는 translate 가 안 걸려요. 여기서는 부모의 flex 가 상자로 바꿔 줬어요. 부모를 그대로 두려면 inline-block 을 줘요.', 'sibling-index() 를 쓰면 --i 를 손으로 안 적어도 돼요. 2026년 8월부터 세 브라우저에서 모두 돼요.'],
    html: `<h2 class="wave" aria-label="여름 바다">
  <span aria-hidden="true" style="--i: 0">여</span>
  <span aria-hidden="true" style="--i: 1">름</span>
  <span aria-hidden="true" style="--i: 2">바</span>
  <span aria-hidden="true" style="--i: 3">다</span>
</h2>`,
    code: `.wave {
  display: flex;
  margin: 0;
  padding-top: 22px;
  color: #1b7fc0;
  font-size: 56px;
  font-weight: 900;
  line-height: 1.3;
}
.wave span:nth-child(3) { margin-left: 0.25em; }
.wave span {
  animation: hop 1.2s ease-in-out calc(var(--i) * 0.12s) 3;
}
@keyframes hop {
  30% { translate: 0 -22px; }
  60% { translate: 0 0; }
}
@media (prefers-reduced-motion: reduce) {
  .wave span { animation: none; }
}`,
    see: ['animation-delay', 'translate', 'fn-sibling-index', 'html:aria-label', 'make-stagger', 'make-bounce'],
    kw: '통통 튀는 글자 웨이브 파도타기 출렁이는 글자 wave text 점프 글자 애니메이션',
  },
  {
    id: 'make-text-fill', name: '물이 차오르는 글자', ko: '글자 속의 물결', cat: 'letter', lv: 3, kind: 'make', still: 1, since: 2023,
    easy: '글자 안에 물이 출렁이며 차올라요. 바다 여행의 제목이나 얼마나 모였는지 알려 주는 짧은 글에 써요.',
    pro: '물은 되풀이되는 배경 한 장이에요. 너비 36px 짜리 칸의 위쪽을 납작한 타원으로 파내서, 칸이 이어지면 물마루가 돼요. 이 배경을 아래로 48px 내려 두면 그만큼은 배경색이 보이고 나머지는 물이 차요. background-clip: text 가 그 모두를 글자 모양으로 잘라요. 움직임에는 처음만 적었어요. 아래로 112px 내려간 곳에서 올라오면서 옆으로 144px, 곧 네 칸만큼 흘러요.',
    tips: ['물의 높이를 퍼센트로 적으면 꿈쩍도 안 해요. 배경의 높이가 상자와 같아서 나눌 자리가 0 이에요. px 나 em 으로 적어요.', '물이 덜 찬 곳의 색도 바탕과 또렷이 달라야 해요. 너무 옅으면 글자의 윗부분이 안 읽혀요.'],
    html: `<p class="fill">부산</p>`,
    code: `.fill {
  width: max-content;
  margin: 0;
  color: #1273b8;
  font-size: 92px;
  font-weight: 900;
  line-height: 1.2;
}

@supports (background-clip: text) {
  .fill {
    background: #8fb3cc radial-gradient(
      19px 9px at 50% 0, transparent 95%, #1273b8
    ) 0 48px / 36px 100% repeat-x;
    background-clip: text;
    color: transparent;
    animation: rise 4s ease-out;
  }
}
@keyframes rise {
  from { background-position: -144px 112px; }
}
@media (prefers-reduced-motion: reduce) {
  .fill { animation: none; }
}

/* 고대비 테마의 파이어폭스에서 글이 사라지지 않게 해요 */
@media (forced-colors: active) {
  .fill { color: CanvasText; }
}`,
    see: ['background-clip', 'background-position', 'fn-radial-gradient', 'idea-gradient-text', 'make-waves', 'make-text-image'],
    kw: '물 차는 글자 물결 글자 채워지는 글자 liquid water text 게이지 글자 출렁',
  },
  {
    id: 'make-text-stripe', name: '줄무늬 글자', ko: '글자 모양으로 자른 천', cat: 'letter', lv: 2, kind: 'make', since: 2023,
    easy: '비스듬한 줄무늬를 글자 모양으로 오려 낸 제목이에요. 여름 축제나 놀이공원 안내의 큰 글자에 써요.',
    pro: '줄무늬를 배경으로 깔고 background-clip: text 로 글자 모양만 남겨요. 둘째 색의 시작을 0 으로 적으면 앞 색이 끝난 자리에서 뚝 바뀌어요. 줄의 두께는 획의 절반보다 얇게 잡아요. 그보다 굵으면 획 하나에 줄이 하나도 다 안 들어가서 얼룩처럼 보여요. 둘레에는 -webkit-text-stroke 로 진한 선을 둘러요. 밝은 줄이 하얀 바탕에 묻히는 것을 막아 줘요.',
    tips: ['-webkit- 이 붙었지만 세 브라우저가 모두 알아들어요. 선은 글자 테두리의 안쪽과 바깥쪽에 반씩 그려져요.', '줄무늬가 흐르게 하려면 background-size 를 19.8px 19.8px 로 적고, background-position 을 옆으로 19.8px 옮겨요. 14px 을 sin 45도로 나눈 값이라 이음매가 안 튀어요.'],
    html: `<p class="candy">여름</p>`,
    code: `.candy {
  width: max-content;
  margin: 0;
  color: #d9304f;
  font-size: 92px;
  font-weight: 900;
  line-height: 1.2;
}

@supports (background-clip: text) {
  .candy {
    background: repeating-linear-gradient(
      -45deg, #ff5c77 0 7px, #ffe1e1 0 14px
    );
    background-clip: text;
    color: transparent;
    -webkit-text-stroke: 2px #b3203c;
  }
}

/* 고대비 테마의 파이어폭스에서 글이 사라지지 않게 해요 */
@media (forced-colors: active) {
  .candy { color: CanvasText; }
}`,
    see: ['background-clip', 'fn-repeating-gradient', '-webkit-text-stroke', 'idea-gradient-text', 'make-stripes', 'make-text-outline'],
    kw: '스트라이프 글자 무늬 글자 사탕 사선 글자 패턴 글자 striped text candy',
  },
  {
    id: 'make-text-retro', name: '옛날 간판 글자', ko: '색 띠가 된 그림자', cat: 'letter', lv: 2, kind: 'make',
    easy: '글자 뒤로 노랑, 주황, 자주색 띠가 층층이 이어져요. 오래된 극장 간판이나 옛 여행 포스터를 흉내 낼 때 써요.',
    pro: '흐림 없는 그림자를 3px 씩 더 밀어 네 겹 쌓았어요. 먼저 적은 그림자가 위에 와서, 겹마다 3px 만큼만 아래로 드러나 띠가 돼요. 첫 겹은 바탕과 같은 색이에요. 그래서 글자와 띠 사이에 빈틈이 생기고, 색이 조금 어긋난 옛 인쇄물처럼 보여요. 미는 길이는 획의 두께보다 짧아야 해요. 더 길면 띠가 이어지지 않고 글자가 여러 번 찍힌 것처럼 보여요.',
    tips: ['그림자는 자리를 차지하지 않아요. 가장 긴 그림자만큼 오른쪽과 아래에 padding 을 둬요.', '윈도우의 맑은 고딕은 가장 굵은 글자가 700 이에요. 띠가 얇아 보이면 굵은 웹 글꼴을 불러와요.'],
    html: `<p class="retro">부산행</p>`,
    code: `body { background: #fdf0d5; }
.retro {
  width: max-content;
  margin: 0;
  padding: 0 12px 12px 0;
  color: #1f4e5f;
  font-size: 68px;
  font-weight: 900;
  line-height: 1.2;
  letter-spacing: 5px;
  text-shadow:
    3px 3px #fdf0d5, 6px 6px #f0a83c, 9px 9px #e2683c, 12px 12px #a83250;
}`,
    see: ['text-shadow', 'letter-spacing', 'font-weight', 'make-text-3d', 'make-text-long-shadow', 'make-text-outline'],
    kw: '레트로 복고 빈티지 극장 간판 색 띠 그림자 retro 70년대 옛날 포스터',
  },
  {
    id: 'make-text-stamp', name: '도장 글자', ko: '얼룩진 두 겹 테두리', cat: 'letter', lv: 3, kind: 'make', since: 2023,
    easy: '여권에 찍어 주는 입국 도장이에요. 다녀온 곳을 모아 보여 주거나 끝난 일에 확인했다는 표시를 남길 때 써요.',
    pro: '테두리는 double 이에요. 6px 을 셋으로 나눠 선, 빈칸, 선을 2px 씩 그려요. 통째로 -9도 돌려 손으로 찍은 느낌을 냈어요. 잉크가 덜 묻은 자리는 가리개 세 장이 만들어요. 두 장은 작은 구멍을 23px 과 37px 마다 뚫고, 한 장은 오른쪽으로 갈수록 옅어져요. 구멍의 간격이 서로 달라서 줄지어 보이지 않아요. 가리개는 여러 장이면 더해져요. mask-composite: intersect 로 셋이 겹친 곳만 남겨야 구멍이 나요.',
    tips: ['mask-composite 는 mask 보다 아래에 적어요. 줄여 쓰는 mask 가 이 값을 처음으로 되돌려요.', 'mix-blend-mode: multiply 를 더하면 도장 아래의 글과 그림이 비쳐요. 정말 그 위에 찍은 것 같아요.', '쿵 찍히는 장면은 scale 을 1.6 에서 1 로 0.2초 만에 줄여요.'],
    html: `<p class="visa">입국<small>제주 2026. 12. 24.</small></p>`,
    code: `.visa {
  width: max-content;
  margin: 12px 8px;
  padding: 6px 20px 8px;
  border: 6px double;
  border-radius: 12px;
  color: #b3204d;
  font-size: 34px;
  font-weight: 900;
  line-height: 1.25;
  letter-spacing: 0.3em;
  text-align: center;
  text-indent: 0.3em;
  rotate: -9deg;
  mask:
    radial-gradient(circle at 20% 30%, transparent 1px, #000 2px)
      0 0 / 23px 19px,
    radial-gradient(circle at 70% 60%, transparent 1.5px, #000 3px)
      0 0 / 37px 31px,
    linear-gradient(100deg, #000 45%, rgb(0 0 0 / 0.55));
  mask-composite: intersect;
}
.visa small {
  display: block;
  font-size: 15px;
  letter-spacing: 0;
  text-indent: 0;
}`,
    see: ['border-style', 'mask-composite', 'mask', 'rotate', 'blend-multiply', 'make-stamp-edge'],
    kw: '스탬프 도장 찍기 여권 입국 도장 확인 도장 인증 stamp 잉크 번짐 완료 표시',
  },
  {
    id: 'make-text-circle', name: '둥글게 두른 글자', ko: '30도씩 돌린 글자 열둘', cat: 'letter', lv: 3, kind: 'make',
    easy: '글자가 동그라미의 둘레를 따라 돌아가며 서 있어요. 여행 배지나 동전 모양의 표시, 사진 귀퉁이의 딱지에 써요.',
    pro: '글자마다 span 을 동그라미의 맨 위에 겹쳐 두고 조금씩 더 돌려요. inset 의 아래 값이 50% 라서 span 의 아래 끝이 동그라미의 한가운데예요. 그래서 transform-origin: bottom 만으로 모두 같은 점을 축으로 돌아요. 글자가 열둘이니 하나에 30도예요. --i 에 차례를 적고 30도를 곱해요. 조각난 글은 낭독기가 띄엄띄엄 읽으니 role="img" 와 aria-label 로 온전한 글을 붙였어요.',
    tips: ['너비가 제각각인 로마자는 사이가 고르지 않아요. 그때는 SVG 의 textPath 로 곡선에 글을 얹어요.', '천천히 돌리려면 .ring 을 통째로 rotate 해요. 글자마다 움직이면 열두 번 셈해야 해요.'],
    html: `<p class="ring" role="img" aria-label="서울, 부산, 제주, 강릉 2026">
  <span style="--i: 0">서</span><span style="--i: 1">울</span>
  <span style="--i: 2">·</span><span style="--i: 3">부</span>
  <span style="--i: 4">산</span><span style="--i: 5">·</span>
  <span style="--i: 6">제</span><span style="--i: 7">주</span>
  <span style="--i: 8">·</span><span style="--i: 9">강</span>
  <span style="--i: 10">릉</span><span style="--i: 11">·</span>
</p>`,
    code: `.ring {
  position: relative;
  width: 112px;
  aspect-ratio: 1;
  margin: 0;
  border-radius: 50%;
  background: radial-gradient(closest-side, #ffd65a 48%, #1f4e5f 50%);
  color: #fff;
  font-size: 17px;
  font-weight: 700;
  line-height: 1;
}
.ring span {
  position: absolute;
  inset: 6px 0 50%;
  text-align: center;
  transform-origin: bottom;
  rotate: calc(var(--i) * 30deg);
}

/* 가운데 글 */
.ring::after {
  content: '2026';
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  color: #1f4e5f;
}`,
    see: ['transform-origin', 'rotate', 'fn-sibling-index', 'html:svg-textpath', 'html:role-img', 'make-clock'],
    kw: '원형 글자 동그라미 글자 휘어진 글자 곡선 글자 배지 circle text 둥근 텍스트',
  },
  {
    id: 'make-text-vertical', name: '세로로 쓴 책등', ko: '위에서 아래로 쓴 제목', cat: 'letter', lv: 2, kind: 'make',
    easy: '책꽂이에 꽂힌 책처럼 제목을 위에서 아래로 써요. 여행기 목록이나 좁은 옆 띠에 이름을 적을 때 써요.',
    pro: 'writing-mode: vertical-rl 은 글을 위에서 아래로 쓰고 다음 줄을 왼쪽에 놓아요. 한글은 똑바로 서지만 로마자와 숫자는 옆으로 누워요. 그래서 12 만 text-combine-upright: all 로 한 글자 자리에 나란히 세웠어요. 글을 돌린 것이 아니라 자리도 세로쓰기에 맞게 잡혀요. 줄이 옆으로 쌓이니 line-height 와 좌우 padding 이 책등의 너비를 정해요.',
    tips: ['rotate: 90deg 로 돌린 글은 처음의 가로 자리가 그대로 남아 옆의 것과 겹쳐요. 세로 글에는 writing-mode 를 써요.', '세 자리가 넘는 숫자를 한 칸에 묶으면 글자가 홀쭉하게 눌리고, 사파리에서는 아예 안 묶여요. 두 자리까지만 묶어요.', '고대비 테마에서는 배경색이 사라져 책이 모두 똑같아져요. forced-color-adjust: none 이 책등의 색과 글자색을 지켜 줘요.'],
    html: `<ul class="shelf">
  <li>제주 사흘</li>
  <li>부산의 밤</li>
  <li><b>12</b>월 강릉</li>
  <li>눈 온 전주</li>
</ul>`,
    code: `.shelf {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  width: max-content;
  margin: 0;
  padding: 0 14px;
  border-bottom: 8px solid #8a5a2b;
  list-style: none;
}
.shelf li {
  writing-mode: vertical-rl;
  padding: 12px 8px;
  white-space: nowrap;
  border-radius: 4px 4px 0 0;
  background: #1f4e5f;
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.4;
  forced-color-adjust: none;
}
.shelf li:nth-child(2) { background: #a83250; }
.shelf li:nth-child(3) {
  background: #ffd65a;
  color: #1b1d22;
}
.shelf li:nth-child(4) { background: #4a6fb5; }
.shelf b { text-combine-upright: all; }`,
    see: ['writing-mode', 'text-combine-upright', 'text-orientation', 'orientation-upright', 'line-height', 'make-bookmark'],
    kw: '세로쓰기 책꽂이 내려쓰기 세로 글씨 책장 vertical text 옛 책 간판',
  },
  {
    id: 'make-text-mirror', name: '물에 비친 글자', ko: '뒤집어 흐린 글자', cat: 'letter', lv: 3, kind: 'make', since: 2023,
    easy: '잔잔한 호수에 비친 것처럼 글자 아래에 뒤집힌 글자가 옅게 나타나요. 물가 여행지의 이름이나 첫 화면의 제목에 써요.',
    pro: '::after 로 같은 글을 하나 더 만들어 바로 아래에 두고 scale: 1 -1 로 위아래를 뒤집어요. 가리개는 뒤집기 전의 글자에 걸려요. 그래서 위가 투명하고 아래가 진한 그라디언트를 적어야, 뒤집은 뒤에 물가 쪽이 진하고 멀어질수록 옅어져요. blur(1px) 이 물에 흔들린 느낌을 조금 더해요. 한 줄로 되는 -webkit-box-reflect 도 있지만 표준이 아니고 파이어폭스에서는 안 돼요.',
    tips: ['글자 밑의 빈칸은 글꼴마다 달라요. 비친 글자가 떨어져 보이면 top 을 조금 줄여요.', '사진을 비출 때는 ::after 가 안 돼요. 같은 사진을 하나 더 두고 alt="" 로 비워 뒤집어요.'],
    html: `<div class="lake">
  <h2 class="mirror" data-text="호숫가">호숫가</h2>
</div>`,
    code: `.lake {
  width: 240px;
  height: 112px;
  overflow: hidden;
  border-radius: 14px;
  background: linear-gradient(#d3e8f7, #f4f8ea 56%, #5f9cc0 0, #2f6d96);
}
.mirror {
  position: relative;
  width: max-content;
  margin: 8px auto 0;
  color: #16324f;
  font-size: 50px;
  font-weight: 900;
  line-height: 1.2;
}
.mirror::after {
  content: attr(data-text);
  content: attr(data-text) / '';
  position: absolute;
  top: 82%;
  left: 0;
  filter: blur(1px);
  mask: linear-gradient(transparent 20%, #000);
  scale: 1 -1;
}`,
    see: ['scale', 'mask-gradient', 'fn-attr', 'fn-blur', '-webkit-box-reflect', 'content'],
    kw: '반사 글자 거울 글자 비친 그림자 뒤집힌 글자 reflection mirror 호수',
  },
  {
    id: 'make-text-cut', name: '베어 낸 글자', ko: '비스듬히 어긋난 두 쪽', cat: 'letter', lv: 3, kind: 'make',
    easy: '칼로 벤 종이처럼 글자가 비스듬히 잘려 어긋나요. 비행기가 못 뜬다는 알림처럼 일이 끊긴 것을 알리는 짧은 제목에 써요.',
    pro: '같은 글을 두 번 적어 그리드의 한 칸에 겹쳐요. 첫째는 비스듬한 선의 위쪽만, 둘째는 아래쪽만 clip-path 로 남겨요. 두 모양이 0 62% 에서 100% 40% 로 가는 선을 함께 써서, 겹쳐 두면 원래 글자와 똑같아요. 그다음 서로 반대쪽으로 5px 씩 밀면 벤 자리가 드러나요. 둘째 글은 눈속임이라 aria-hidden 으로 낭독기에서 빼요.',
    tips: ['긁어서 베끼면 글이 두 번 따라와요. 둘째 글에 user-select: none 을 줘요. 27.3 보다 앞선 사파리에는 -webkit- 을 붙인 것도 적어요.', '두 쪽을 더 벌리고 그 사이에 작은 글을 끼우면 표지 제목이 돼요.'],
    html: `<h2 class="cut">
  <span>결항</span>
  <span aria-hidden="true">결항</span>
</h2>`,
    code: `.cut {
  display: grid;
  width: max-content;
  margin: 0;
  color: #1f2a5c;
  font-size: 84px;
  font-weight: 900;
  line-height: 1.25;
}
.cut span {
  grid-area: 1 / 1;
  clip-path: polygon(0 0, 100% 0, 100% 40%, 0 62%);
  translate: -5px -1px;
}

/* 같은 선의 아래쪽 */
.cut span + span {
  color: #d9304f;
  clip-path: polygon(0 62%, 100% 40%, 100% 100%, 0 100%);
  translate: 5px 1px;
}`,
    see: ['clip-path', 'fn-basic-shape', 'grid-area', 'translate', 'html:aria-hidden', 'make-text-glitch'],
    kw: '잘린 글자 쪼개진 글자 갈라진 제목 슬라이스 slice split text 어긋난 글자',
  },
  {
    id: 'make-rotate-word', name: '바뀌는 낱말', ko: '창 하나로 보는 낱말 줄', cat: 'letter', lv: 3, kind: 'make', still: 0.5, since: 2023,
    easy: '문장은 그대로 있고 낱말 하나만 위로 올라가며 다음 낱말로 바뀌어요. 첫 화면에서 갈 곳 몇 군데를 한 문장으로 보여 줄 때 써요.',
    pro: '낱말 셋을 세로로 쌓고 두 줄 높이의 창으로 보여 줘요. 가운데 한 줄만 또렷하고, 위아래로 반 줄씩은 가리개가 옅게 지워요. 낱말마다 제 높이만큼, 곧 -100% 씩 올라가면 다음 낱말이 가운데로 와요. 퍼센트라 글자 크기를 바꿔도 맞아요. 키프레임에 값을 두 자리씩 적은 까닭은 그 사이에 멈춰 서서 읽을 시간을 주려는 거예요. forwards 가 있어서 다 돌면 마지막 낱말에서 멈춰요.',
    tips: ['둘째 낱말부터는 aria-hidden 으로 감춰요. 아니면 낭독기가 ‘다음 여행은 제주 부산 강릉’으로 읽어요.', '계속 돌리려면 첫 낱말을 맨 뒤에 한 번 더 둬요. 그래야 처음으로 돌아가는 순간이 튀지 않아요. 멈추는 단추도 같이 둬요.', '창의 너비는 가장 긴 낱말이 정해요. 길이가 비슷한 낱말로 골라야 뒤가 휑하지 않아요.'],
    html: `<p class="next">
  다음 여행은
  <span class="slot">
    <b>제주</b>
    <b aria-hidden="true">부산</b>
    <b aria-hidden="true">강릉</b>
  </span>
</p>`,
    code: `.next {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  font-size: 30px;
  font-weight: 700;
  line-height: 1.5;
}

/* 두 줄 높이의 창. 위아래로 반 줄씩은 옅게 비쳐요 */
.slot {
  height: 2.25em;
  padding-top: 0.75em;
  overflow: hidden;
  color: #c2410c;
  mask: linear-gradient(transparent, #000 35% 65%, transparent);
}
.slot b {
  display: block;
  animation: swap 4s ease-in-out forwards;
}
@keyframes swap {
  0%, 20% { translate: 0 0; }
  40%, 60% { translate: 0 -100%; }
  80%, 100% { translate: 0 -200%; }
}
@media (prefers-reduced-motion: reduce) {
  .slot b { animation: none; }
}`,
    see: ['at-keyframes', 'overflow', 'mask-gradient', 'html:aria-hidden', 'make-marquee', 'make-typewriter'],
    kw: '낱말 바꾸기 돌아가는 글자 슬롯 단어 교체 첫 화면 문구 rotating text slot',
  },
] satisfies CssEntry[]

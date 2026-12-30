// 만들기 · 단추: 올렸을 때, 눌렀을 때, 초점이 갔을 때까지 갖춘 단추들
import type { CssEntry } from '../../types'

export default [
  {
    id: 'make-btn-basic', name: '기본 단추', ko: '올리고 누르는 단추', cat: 'btn', lv: 2, kind: 'make',
    easy: '마우스를 올리면 진해지고, 누르면 살짝 내려가는 단추예요. 다른 단추를 만들 때도 여기서 시작하면 돼요.',
    pro: '상태는 넷을 챙겨요. 올렸을 때(:hover), 누르는 동안(:active), 키보드로 왔을 때(:focus-visible), 못 쓸 때(:disabled)예요. 올렸을 때와 누를 때에는 :enabled 를 붙여서 쓸 수 있는 단추만 움직여요. 명시도가 같으면 나중 것이 이기니 :active 를 :hover 뒤에 둬요. font: inherit 이 없으면 단추의 글자는 페이지의 글꼴을 물려받지 않아요.',
    tips: ['초점 테두리를 outline: none 으로 없애기만 하면 키보드로 쓰는 사람이 자리를 잃어요.', '휴대폰에는 올리는 일이 없어요. :hover 에만 뜻을 담지 않아요.'],
    html: `<button class="btn">여행 떠나기</button>
<button class="btn" disabled>자리가 없어요</button>`,
    code: `.btn {
  padding: 12px 22px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s;
}
.btn:enabled:hover { background: #26399a; }
.btn:enabled:active { translate: 0 2px; }
.btn:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 3px;
}
.btn:disabled {
  background: #d5d9e0;
  color: #555b66;
  cursor: not-allowed;
}`,
    see: ['html:button', 'hover', 'active', 'focus-visible', 'disabled', 'make-btn-outline'],
    kw: '버튼 꾸미기 버튼 만들기 호버 효과 예쁜 버튼 눌림 효과 button 버튼예쁘게 버튼디자인 버튼꾸미기',
  },
  {
    id: 'make-btn-outline', name: '테두리 단추', ko: '올리면 채워지는 단추', cat: 'btn', lv: 2, kind: 'make',
    easy: '테두리만 있고 속이 빈 단추예요. 가장 중요한 단추 옆에서 덜 급한 일을 맡아요. 올리면 속이 채워져요.',
    pro: '속을 채운 단추에도 같은 굵기의 테두리를 줘야 둘의 높이가 같아요. 테두리 없는 단추와 나란히 두면 이쪽이 위아래로 2px 씩 더 커요. 올릴 때 배경색과 글자색이 함께 바뀌니 둘 다 transition 에 적어요. :hover 와 :active 는 못 쓰는 단추에도 맞아요. 그래서 :enabled 를 붙여 쓸 수 있는 단추만 반응하게 했어요.',
    tips: ['사진이나 무늬 위에는 쓰지 않아요. 속이 비어서 뒤의 그림과 글이 뒤섞여요.', '채운 단추는 한 화면에 하나만 두고 나머지를 테두리로 해요. 그래야 무엇부터 누를지 바로 보여요.', '고대비 테마에서는 배경색이 지워지기도 해요. 테두리가 있으면 그때도 어디까지가 단추인지 보여요.'],
    html: `<button type="button" class="btn">예약하기</button>
<button type="button" class="btn outline">일정 보기</button>`,
    code: `.btn {
  padding: 10px 20px;
  border: 2px solid #3451c6;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s;
}
.outline {
  background: transparent;
  color: #3451c6;
}
.btn:enabled:hover { background: #26399a; }
.outline:enabled:hover {
  background: #3451c6;
  color: #fff;
}
.btn:enabled:active { translate: 0 2px; }
.btn:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
.btn:disabled {
  border-color: #c5cad3;
  background: transparent;
  color: #6b7280;
  cursor: not-allowed;
}`,
    see: ['border', 'hover', 'disabled', 'make-btn-basic', 'make-btn-fill', 'vs-border-outline'],
    kw: '아웃라인 버튼 고스트 버튼 빈 버튼 보조 버튼 선 버튼 outline ghost button',
  },
  {
    id: 'make-btn-pill', name: '알약 단추', ko: '양 끝이 반원인 단추', cat: 'btn', lv: 2, kind: 'make',
    easy: '양 끝이 반원으로 둥근 단추예요. 날씨나 지역처럼 짧은 이름을 골라 누르는 곳에 잘 어울려요.',
    pro: 'border-radius 에 단추의 높이보다 훨씬 큰 값을 적으면 브라우저가 높이의 반까지 줄여 써요. 그래서 글자나 여백을 키워도 양 끝은 늘 반원이에요. 50% 로 적으면 가로 반지름이 너비의 반이 되어 달걀 모양이 돼요. 양 끝이 둥글면 글이 좁게 갇혀 보이니, 옆 여백을 위아래의 두 배 넘게 줘요.',
    tips: ['글이 두 줄이 되면 반원도 커져서 글의 귀퉁이가 걸려요. white-space: nowrap 으로 한 줄을 지켜요.', '누를 수 없는 이름표도 같은 모양으로 만들곤 해요. 단추에는 색을 채워서 눌리는 것이라고 알려 줘요.'],
    html: `<button type="button" class="pill">맑음</button>
<button type="button" class="pill main">비 오는 날 갈 곳</button>`,
    code: `.pill {
  padding: 10px 22px;
  border: 0;
  border-radius: 999px;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.2s;
}
.main {
  background: #3451c6;
  color: #fff;
}
.pill:enabled:hover { background: #c3ccf7; }
.main:enabled:hover { background: #26399a; }
.pill:enabled:active { scale: 0.96; }
.pill:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
.pill:disabled {
  background: #d5d9e0;
  color: #555b66;
  cursor: not-allowed;
}`,
    see: ['border-radius', 'white-space', 'padding', 'make-btn-basic', 'make-chip', 'make-badge'],
    kw: '둥근 버튼 캡슐 버튼 알약 모양 타원 버튼 칩 동글동글한 버튼 pill button',
  },
  {
    id: 'make-btn-3d', name: '눌리는 단추', ko: '누르면 내려가는 단추', cat: 'btn', lv: 2, kind: 'make',
    easy: '아래에 두께가 보이고, 누르면 그만큼 내려가는 단추예요. 눌렀다는 느낌이 또렷해서 게임이나 퀴즈에 어울려요.',
    pro: '두께는 흐림 없는 box-shadow 를 아래로 6px 내린 거예요. 누르면 그림자를 0 으로 줄이고 단추는 똑같이 6px 내려요. 바닥은 그대로이고 앞면만 들어간 것처럼 보여요. 두 값이 다르면 바닥이 들썩이니 --deep 하나를 같이 써요. 단추가 내려가면 윗변을 누른 손끝이 단추 밖으로 벗어나서 click 이 일어나지 않아요. ::after 로 내려간 만큼 위를 메워서 막아요.',
    tips: ['그림자는 자리를 차지하지 않아요. 아래에 놓인 것과 겹치지 않게 --deep 만큼 margin 을 둬요.', '못 쓰는 단추를 이미 눌린 모습으로 두면, 색을 가리기 어려운 사람도 눌리지 않는다는 것을 알아요.'],
    html: `<button type="button" class="push">예약하기</button>
<button type="button" class="push" disabled>매진</button>`,
    code: `.push {
  --deep: 6px;
  position: relative;
  margin-bottom: var(--deep);
  padding: 12px 24px;
  border: 0;
  border-radius: 12px;
  background: #3451c6;
  box-shadow: 0 var(--deep) 0 #1d2f80;
  color: #fff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: translate 0.08s, box-shadow 0.08s;
}
.push:enabled:hover { background: #3f5fdc; }
.push:enabled:active {
  translate: 0 var(--deep);
  box-shadow: 0 0 0 #1d2f80;
}

/* 내려간 만큼 위를 메워요. 윗변을 눌러도 손끝이 벗어나지 않아요 */
.push:enabled:active::after {
  content: '';
  position: absolute;
  inset: calc(var(--deep) * -1) 0 0;
}
.push:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
.push:disabled {
  background: #d5d9e0;
  box-shadow: none;
  color: #555b66;
  translate: 0 var(--deep);
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .push { transition: none; }
}`,
    see: ['box-shadow', 'active', 'translate', 'fn-var', 'make-btn-basic', 'make-btn-soft'],
    kw: '입체 버튼 3D 버튼 눌리는 버튼 두께 있는 버튼 게임 버튼 튀어나온 버튼 push button',
  },
  {
    id: 'make-btn-gradient', name: '색이 흐르는 단추', ko: '넓은 배경을 미는 단추', cat: 'btn', lv: 2, kind: 'make',
    easy: '올리면 여러 색이 섞인 배경이 옆으로 흘러가는 단추예요. 화면에서 가장 눈에 띄어야 하는 단추 하나에만 써요.',
    pro: '그라디언트는 색이 아니라 그림이에요. 다른 그라디언트로 바꿔 적어도 transition 이 듣지 않고 뚝 바뀌어요. 그래서 단추보다 2.5배 넓게 깔아 두고 보이는 자리만 옮겨요. background-position 은 숫자라서 부드럽게 이어져요. 0% 는 왼쪽 끝끼리, 100% 는 오른쪽 끝끼리 맞춘 자리예요. 배경을 넓게 깔수록 색이 더 멀리 흘러요.',
    tips: ['흰 글은 배경의 어느 색 위에서도 읽혀야 해요. 가장 밝은 색과의 대비가 4.5:1 을 넘는지 살펴요.', '색 자체를 서서히 바꾸고 싶으면 @property 로 색 변수를 등록해요. 등록한 변수에는 transition 이 들어요.'],
    html: `<button type="button" class="flow">지금 떠나기</button>
<button type="button" class="flow end">올렸을 때</button>`,
    code: `.flow {
  padding: 13px 22px;
  border: 0;
  border-radius: 12px;
  background: linear-gradient(90deg, #b3400a, #a82a6b, #3451c6) 0 / 250%;
  color: #fff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: background-position 0.6s;
}

/* .end 는 다 흐른 모습을 견줘 보려고 두었어요 */
.flow:enabled:hover,
.end { background-position: 100%; }
.flow:enabled:active { scale: 0.97; }
.flow:focus-visible {
  outline: 3px solid #16205e;
  outline-offset: 2px;
}
.flow:disabled {
  background: #d5d9e0;
  color: #555b66;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .flow { transition: none; }
}`,
    see: ['background-position', 'background-size', 'fn-linear-gradient', 'at-property', 'make-gradient-move', 'make-btn-fill'],
    kw: '그라데이션 버튼 그라디언트 버튼 움직이는 배경 호버 색 변화 무지개 버튼 gradient button',
  },
  {
    id: 'make-btn-fill', name: '차오르는 단추', ko: '아래에서 색이 차는 단추', cat: 'btn', lv: 2, kind: 'make',
    easy: '올리면 아래에서 위로 색이 차오르는 단추예요. 여러 단추 가운데 무엇을 가리키고 있는지 또렷하게 보여 줘요.',
    pro: '차오르는 노랑은 한 가지 색만 쓴 linear-gradient() 예요. 배경 그림이라서 background-size 로 높이를 0 에서 100% 까지 키울 수 있어요. 놓은 자리가 bottom 이라 아래에서 위로 차요. left 에 놓고 0 100% 에서 키우면 왼쪽부터 차요. ::before 를 깔고 늘리는 방법도 있어요. 그때는 글이 그 밑에 깔리지 않게 z-index 를 따로 챙겨야 해요.',
    tips: ['차오르는 동안 글은 흰 바탕과 노란 바탕에 반씩 걸려요. 두 색 모두와 대비가 나는 글자색을 골라요.', '손가락으로 쓰는 기기에서는 누르기 전에 차오르는 모습을 볼 수 없어요. 그것이 없어도 단추로 보이게 테두리를 둬요.'],
    html: `<button type="button" class="fill">지도 보기</button>
<button type="button" class="fill half">올리는 중</button>`,
    code: `.fill {
  padding: 11px 22px;
  border: 2px solid #16205e;
  border-radius: 12px;
  background: linear-gradient(#ffd65a 0 0) bottom / 100% 0 no-repeat;
  color: #16205e;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: background-size 0.3s;
}

/* 반쯤 찬 모습을 견줘 보려고 두었어요 */
.half { background-size: 100% 50%; }
.fill:enabled:hover { background-size: 100% 100%; }
.fill:enabled:active { background-color: #ffd65a; }
.fill:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
.fill:disabled {
  border-color: #c5cad3;
  color: #6b7280;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .fill { transition: none; }
}`,
    see: ['background-size', 'fn-linear-gradient', 'transition', 'mq-hover', 'make-btn-outline', 'make-btn-gradient'],
    kw: '채워지는 버튼 호버 채우기 물 차는 버튼 배경 채우기 슬라이드 버튼 hover fill button',
  },
  {
    id: 'make-btn-arrow', name: '화살표가 밀리는 단추', ko: '화살표만 움직이는 단추', cat: 'btn', lv: 2, kind: 'make',
    easy: '올리면 글은 가만히 있고 화살표만 앞으로 나가는 단추예요. 다음 화면으로 이어진다고 알려 줄 때 써요.',
    pro: '화살표만 translate 로 옮겨요. 그려지는 자리만 바뀌어서 단추의 너비와 글은 그대로예요. gap 이나 margin 을 늘리면 단추가 넓어지면서 옆에 있는 것까지 밀려요. 화살표가 나가는 곳은 오른쪽 padding 이에요. 옮기는 거리를 padding 보다 짧게 잡아야 단추 밖으로 안 나가요. stroke 가 currentColor 라서 글자색을 바꾸면 화살표도 따라 바뀌어요.',
    tips: ['다른 페이지로 옮겨 가는 것이면 a 로 만들어요. 클래스는 그대로 쓰고 text-decoration: none 만 더해요.', '화살표를 span 에 글자로 넣으면 flex 가 아닌 곳에서는 안 움직여요. 그때는 display: inline-block 을 줘요.'],
    html: `<button type="button" class="go">
  다음 여행지
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6"/>
  </svg>
</button>`,
    code: `.go {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border: 0;
  border-radius: 12px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s;
}
.go svg {
  width: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: translate 0.2s;
}
.go:hover { background: #26399a; }
.go:hover svg { translate: 6px 0; }
.go:active svg { translate: 10px 0; }
.go:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
.go:disabled {
  background: #d5d9e0;
  color: #555b66;
  cursor: not-allowed;
}
.go:disabled svg { translate: none; }

@media (prefers-reduced-motion: reduce) {
  .go svg { transition: none; }
}`,
    see: ['translate', 'gap', 'val-currentcolor', 'make-arrow', 'html:svg-icon', 'html:idea-buttons-vs-links'],
    kw: '화살표 버튼 다음 버튼 호버 화살표 이동 더 보기 버튼 화살표 애니메이션 arrow button next',
  },
  {
    id: 'make-btn-icon', name: '동그란 아이콘 단추', ko: '누르는 자리가 넉넉한 단추', cat: 'btn', lv: 2, kind: 'make',
    easy: '글 없이 그림만 든 동그란 단추예요. 찜하기나 더하기처럼 그림만 봐도 아는 일에 써요.',
    pro: '작은 단추는 30px 로 보이지만 44px 안이면 어디든 눌려요. ::after 를 사방으로 7px 씩 넓혔는데, 가상 요소를 눌러도 단추를 누른 것이 되기 때문이에요. 점선은 그 자리를 보여 주려고 그렸으니 쓸 때는 지워요. 그림에는 aria-hidden="true" 를 주고, 이름은 단추의 aria-label 로 적어요. 이름이 없으면 낭독기는 그냥 ‘단추’라고만 읽어요.',
    tips: ['웹 접근성 지침(WCAG 2.2)은 누르는 자리를 적어도 24px, 넉넉하게는 44px 로 하라고 해요.', '넓힌 자리끼리 겹치면 엉뚱한 단추가 눌려요. 아이콘 단추 사이는 넓힌 만큼 띄워요.'],
    html: `<button type="button" class="icon" aria-label="찜하기">
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 20 4 12a5 5 0 0 1 8-6 5 5 0 0 1 8 6Z"/>
  </svg>
</button>
<button type="button" class="icon small" aria-label="준비물 더하기">
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 5v14M5 12h14"/>
  </svg>
</button>`,
    code: `.icon {
  position: relative;
  display: inline-grid;
  place-items: center;
  width: 64px;
  aspect-ratio: 1;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: #3451c6;
  color: #fff;
  vertical-align: middle;
  cursor: pointer;
  transition: background-color 0.2s;
}
.icon svg {
  width: 60%;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.icon + .icon { margin-left: 20px; }
.small { width: 30px; }

/* 보이는 것은 30px, 눌리는 자리는 점선까지 44px */
.small::after {
  content: '';
  position: absolute;
  inset: -7px;
  border: 1px dashed #7a86ad;
  border-radius: 50%;
}
.icon:enabled:hover { background: #26399a; }
.icon:enabled:active { scale: 0.94; }
.icon:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
.icon:disabled {
  background: #d5d9e0;
  color: #555b66;
  cursor: not-allowed;
}`,
    see: ['before', 'html:aria-label', 'html:aria-hidden', 'html:svg-icon', 'make-close', 'make-btn-float'],
    kw: '아이콘 버튼 원형 버튼 그림 버튼 찜 버튼 플러스 버튼 터치 영역 누르는 크기 icon button',
  },
  {
    id: 'make-btn-loading', name: '기다리는 단추', ko: '도는 동그라미가 든 단추', cat: 'btn', lv: 2, kind: 'make',
    easy: '누른 뒤 일이 끝날 때까지 동그라미가 도는 단추예요. 예약이나 저장처럼 시간이 걸리는 일에 써요.',
    pro: '동그라미는 ::before 의 테두리 가운데 위쪽만 진하게 칠해 돌린 거예요. 기다리는 동안 disabled 를 주면 방금 누른 단추가 초점을 잃어요. 키보드를 쓰던 사람은 자리를 놓쳐요. 그래서 aria-disabled="true" 를 적고 모습도 그 속성으로 골라요. 이 속성은 알리기만 할 뿐 누르기를 막지 않아요. 같은 일을 두 번 하지 않게 JS 에서도 걸러요.',
    tips: ['글이 바뀌면 단추의 너비도 달라져요. min-width 를 정해 두면 옆의 것이 밀리지 않아요.', '움직임을 줄인 사람에게는 동그라미가 멈춰 있어요. ‘예약하는 중’처럼 글도 함께 바꿔요.'],
    html: `<button type="button" class="btn">예약하기</button>
<button type="button" class="btn" aria-disabled="true">예약하는 중</button>`,
    code: `.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 18px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
  vertical-align: middle;
  cursor: pointer;
}
.btn:hover { background: #26399a; }
.btn:active { translate: 0 2px; }
.btn:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
.btn[aria-disabled='true'] {
  background: #5b6fcb;
  translate: none;
  cursor: progress;
}
.btn[aria-disabled='true']::before {
  content: '';
  box-sizing: border-box;
  width: 16px;
  aspect-ratio: 1;
  border: 3px solid rgb(255 255 255 / 0.4);
  border-top-color: #fff;
  border-radius: 50%;
  animation: turn 0.8s linear infinite;
}
@keyframes turn {
  to { rotate: 1turn; }
}

@media (prefers-reduced-motion: reduce) {
  .btn[aria-disabled='true']::before { animation: none; }
}`,
    see: ['animation', 'html:aria-disabled', 'html:aria-busy', 'mq-prefers-reduced-motion', 'make-spinner', 'make-btn-basic'],
    kw: '로딩 버튼 스피너 버튼 저장 중 전송 중 두 번 누르기 막기 중복 클릭 loading button',
  },
  {
    id: 'make-btn-group', name: '붙은 단추 묶음', ko: '한 줄로 이어진 단추들', cat: 'btn', lv: 2, kind: 'make',
    easy: '서로 이어진 일을 하는 단추들을 틈 없이 붙여 하나처럼 보이게 해요. 날짜 옮기기나 보기 바꾸기에 써요.',
    pro: '단추마다 테두리가 있어서 그냥 붙이면 사이의 선이 두 배로 두꺼워져요. margin-left: -1px 로 한 줄을 포개요. 둥근 모서리는 첫째의 왼쪽과 끝의 오른쪽에만 줘서, 가운데에 단추를 더해도 고칠 것이 없어요. 초점 테두리는 뒤에 오는 단추에 가려져요. flex 안에서는 position 이 없어도 z-index 가 들으니, 초점이 온 단추만 위로 올려요.',
    tips: ['여럿 가운데 하나를 고르는 묶음이면 라디오 단추로 만들어요. 그래야 화살표 키로 옮겨 다녀요.', 'role="group" 에는 aria-label 을 꼭 같이 적어요. 이름이 없으면 무엇을 모은 묶음인지 알 수 없어요.'],
    html: `<div class="group" role="group" aria-label="날짜 옮기기">
  <button type="button">이전</button>
  <button type="button">오늘</button>
  <button type="button">다음</button>
</div>`,
    code: `.group { display: inline-flex; }
.group button {
  margin-left: -1px;
  padding: 10px 20px;
  border: 1px solid #7a86ad;
  background: #fff;
  color: #16205e;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.group button:first-child {
  margin-left: 0;
  border-radius: 10px 0 0 10px;
}
.group button:last-child { border-radius: 0 10px 10px 0; }
.group button:enabled:hover { background: #dbe1ff; }
.group button:enabled:active { background: #c3ccf7; }
.group button:focus-visible {
  z-index: 1;
  outline: 3px solid #b3400a;
}
.group button:disabled {
  background: #eef0f4;
  color: #5d6370;
  cursor: not-allowed;
}`,
    see: ['margin', 'first-child', 'z-index', 'html:role-group', 'make-radio-cards', 'make-btn-basic'],
    kw: '버튼 그룹 이어진 버튼 세그먼트 버튼 나란히 붙이기 이전 다음 button group segmented 버튼두개나란히 버튼나란히',
  },
  {
    id: 'make-btn-float', name: '떠 있는 단추', ko: '오른쪽 아래에 붙는 단추', cat: 'btn', lv: 2, kind: 'make', w: 320,
    easy: '글을 굴려도 늘 화면 오른쪽 아래에 떠 있는 단추예요. 새 글 쓰기처럼 그 화면에서 가장 자주 하는 일 하나를 맡겨요.',
    pro: 'position: fixed 는 자리를 차지하지 않아서 맨 아래까지 굴리면 마지막 글을 덮어요. main 의 아래에 단추의 키보다 큰 padding 을 둬서 끝까지 읽을 수 있게 해요. env() 는 휴대폰 아래쪽 막대나 둥근 모서리에 가려지는 만큼의 길이예요. 가려질 것이 없으면 0 이라, calc() 로 16px 에 더해 두면 어디서나 알맞게 떨어져요.',
    tips: ['한 화면에 하나만 둬요. 둘이 되면 글을 더 가리고 무엇이 중요한지도 흐려져요.', '인쇄하면 쪽마다 찍혀요. @media print 에서 display: none 으로 감춰요.'],
    html: `<main>
  <h1>나의 여행 기록</h1>
  <p>제주는 맑고 바람이 세요. 바닷가를 따라 걸었어요.</p>
  <p>저녁에는 강릉으로 가는 표를 샀어요.</p>
</main>
<button type="button" class="float" aria-label="새 기록 쓰기">
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 5v14M5 12h14"/>
  </svg>
</button>`,
    code: `main { padding-bottom: 80px; }
h1 { font-size: 20px; }
.float {
  position: fixed;
  right: calc(16px + env(safe-area-inset-right));
  bottom: calc(16px + env(safe-area-inset-bottom));
  display: grid;
  place-items: center;
  width: 56px;
  aspect-ratio: 1;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: #3451c6;
  box-shadow: 0 6px 16px rgb(16 24 40 / 0.35);
  color: #fff;
  cursor: pointer;
}
.float svg {
  width: 30px;
  stroke: currentColor;
  stroke-width: 2.5;
  stroke-linecap: round;
}
.float:enabled:hover { background: #26399a; }
.float:enabled:active { scale: 0.94; }
.float:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
.float:disabled {
  background: #d5d9e0;
  color: #555b66;
  cursor: not-allowed;
}`,
    see: ['position-fixed', 'fn-env', 'z-index', 'make-btn-icon', 'at-media', 'js:make-back-to-top'],
    kw: '플로팅 버튼 FAB 글쓰기 버튼 고정 버튼 따라다니는 버튼 오른쪽 아래 고정 floating action button',
  },
  {
    id: 'make-btn-soft', name: '말랑한 단추', ko: '바탕에서 솟아난 단추', cat: 'btn', lv: 2, kind: 'make',
    easy: '바탕과 같은 색인데 빛과 그늘만으로 솟아 보이는 단추예요. 누르면 움푹 들어가요. 켜고 끄는 설정에 어울려요.',
    pro: '빛이 왼쪽 위에서 비춘다고 보고 그림자를 둘 줘요. 왼쪽 위에는 밝은 것을, 오른쪽 아래에는 어두운 것을 놓아요. 눌린 모습은 두 그림자를 inset 으로 바꿔 안쪽에 드리운 거예요. 바깥 그림자와 안쪽 그림자 사이는 transition 으로 이어지지 않아서 바로 바뀌어요. 켜져 있는지는 aria-pressed 로 적고, 눌린 모습도 그 값을 보고 골라요.',
    tips: ['단추와 바탕의 색이 같아서 경계가 흐려요. 꼭 눌러야 하는 중요한 단추에는 쓰지 않아요.', '고대비 테마에서는 그림자가 사라져요. 투명한 테두리가 그때 선으로 나타나고, 켜진 단추는 시스템 색으로 따로 칠해요.'],
    html: `<button type="button" class="soft" aria-pressed="false">비 알림</button>
<button type="button" class="soft" aria-pressed="true">눈 알림</button>`,
    code: `body { background: #e6ebf5; }
.soft {
  --light: #fff;
  --dark: #bfc8da;
  margin: 10px;
  padding: 14px 22px;
  border: 1px solid transparent;
  border-radius: 14px;
  background: #e6ebf5;
  box-shadow: -6px -6px 12px var(--light), 6px 6px 12px var(--dark);
  color: #16205e;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.soft:enabled:hover { color: #3451c6; }
.soft:enabled:active,
.soft[aria-pressed='true'] {
  box-shadow:
    inset -4px -4px 8px var(--light),
    inset 4px 4px 8px var(--dark);
}
.soft:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
.soft:disabled {
  box-shadow: none;
  color: #5d6370;
  cursor: not-allowed;
}

/* 끄지 않으면 크롬이 글 뒤에 바탕색을 깔아서 글이 묻혀요 */
@media (forced-colors: active) {
  .soft[aria-pressed='true'] {
    forced-color-adjust: none;
    background: Highlight;
    box-shadow: none;
    color: HighlightText;
  }
}`,
    see: ['box-shadow', 'active', 'html:aria-pressed', 'mq-forced-colors', 'make-btn-3d', 'make-btn-basic'],
    kw: '뉴모피즘 뉴모픽 버튼 부드러운 버튼 그림자 버튼 올록볼록 토글 버튼 neumorphism soft ui',
  },
  {
    id: 'make-btn-ripple', name: '퍼지는 단추', ko: '누르면 번지는 동그라미', cat: 'btn', lv: 3, kind: 'make',
    easy: '누르면 물방울이 떨어진 듯 동그라미가 번지는 단추예요. 손가락으로 쓰는 화면에서 눌렸다는 것을 알려 줘요.',
    pro: '동그라미는 평소에 다 커진 채로 투명해요. 누르고 있는 동안에는 transition 을 끄고 크기를 0 으로 되돌려요. 손을 떼면 원래 규칙으로 돌아가면서 커지고 흐려져요. 그래서 누르는 순간이 아니라 떼는 순간에 번져요. 단추 밖으로 나간 부분은 overflow: hidden 이 잘라요. JS 없이 되는 대신 어디를 눌러도 한가운데에서 시작해요.',
    tips: ['누른 자리에서 번지게 하려면 JS 가 있어야 해요. pointerdown 에서 잰 좌표를 --x, --y 로 넣고 left 와 top 에 써요.', '흰 동그라미가 지나가면 흰 글이 흐려져요. 단추는 짙은 색으로, 동그라미는 옅게 해요.'],
    html: `<button type="button" class="ripple">길 찾기</button>
<button type="button" class="ripple mid">번지는 중</button>`,
    code: `.ripple {
  position: relative;
  overflow: hidden;
  padding: 13px 22px;
  border: 0;
  border-radius: 12px;
  background: #26399a;
  color: #fff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.ripple::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 120%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #fff;
  opacity: 0;
  translate: -50% -50%;
  transition: scale 0.6s, opacity 0.6s;
}

/* .mid 는 번지는 모습을 보여 주려고 멈춰 두었어요 */
.mid::after {
  opacity: 0.25;
  scale: 0.5;
}
.ripple:enabled:active::after {
  opacity: 0.25;
  scale: 0;
  transition: none;
}
.ripple:enabled:hover { background: #1d2f80; }
.ripple:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
.ripple:disabled {
  background: #d5d9e0;
  color: #555b66;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .ripple::after { transition: none; }
}`,
    see: ['active', 'scale', 'transition', 'overflow', 'make-ripple-ring', 'js:event-pointer'],
    kw: '리플 효과 물결 효과 번지는 효과 클릭 효과 터치 반응 물방울 버튼 ripple effect',
  },
] satisfies CssEntry[]

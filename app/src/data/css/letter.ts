// 만들기 · 글자 꾸미기: 테두리, 그림자, 배경, 움직임으로 꾸미는 글자들
import type { CssEntry } from '../../types'

export default [
  {
    id: 'make-text-outline', name: '테두리 글자', ko: '선으로 그린 글자', cat: 'letter', lv: 2, kind: 'make', since: 2024,
    easy: '속이 빈 글자와 바깥에 테두리를 두른 글자예요. 포스터의 제목이나 사진 위의 큰 글에 써요.',
    pro: '-webkit-text-stroke 는 글자의 윤곽을 따라 선을 그려요. 이름에 -webkit- 이 붙었지만 세 브라우저가 모두 알아들어요. 선은 윤곽의 안팎으로 절반씩 그어져요. 그래서 8px 을 주면 4px 이 글자 속을 파고들어요. paint-order: stroke fill 은 선을 먼저 긋고 속을 나중에 칠해요. 안쪽 절반이 가려져 바깥 4px 만 남아요. 고대비 테마에서는 선과 속이 같은 색이 되어 글자가 뭉개지니 선을 지우고 글자색을 되살려요.',
    tips: ['가변 글꼴에는 획이 겹친 안쪽에도 선이 보이는 것이 있어요. 속을 채우고 paint-order 로 덮으면 가려져요.', '속이 빈 글자는 굵고 큰 글에만 써요. 작은 글에 쓰면 선끼리 붙어 읽기 어려워요.'],
    html: `<p class="hollow">강릉</p>
<p class="ring">바다</p>`,
    code: `.hollow,
.ring {
  margin: 0;
  font-size: 56px;
  font-weight: 900;
  line-height: 1.3;
}

/* 속이 빈 글자 */
.hollow {
  color: transparent;
  -webkit-text-stroke: 2px #2467ad;
}

/* 속을 채우고 바깥에만 선을 두른 글자 */
.ring {
  color: #ffd65a;
  -webkit-text-stroke: 8px #1b1d22;
  paint-order: stroke fill;
}

@media (forced-colors: active) {
  .hollow,
  .ring {
    color: CanvasText;
    -webkit-text-stroke: 0;
  }
}`,
    see: ['-webkit-text-stroke', 'paint-order', 'text-shadow', 'mq-forced-colors', 'make-text-3d', 'html:svg-text'],
    kw: '외곽선 윤곽선 속 빈 글자 스트로크 글자 테두리 outline text',
  },
  {
    id: 'make-text-neon', name: '네온 글자', ko: '밤에 켜진 간판', cat: 'letter', lv: 2, kind: 'make',
    easy: '어두운 밤에 빛나는 간판 같은 글자예요. 야시장이나 밤 축제를 알리는 제목에 써요.',
    pro: 'text-shadow 를 네 겹 쌓아요. 네 겹 모두 자리는 글자와 똑같은 0 0 이고 흐린 정도만 5px, 12px, 26px, 50px 로 커져요. 가까운 겹은 연한 분홍이라 달아오른 유리관처럼 보여요. 먼 겹은 진한 분홍이라 벽에 번진 빛이 돼요. 글자는 하양으로 둬서 가운데가 가장 밝아요. 빛은 어두운 데서만 보이니 바탕색까지 한 묶음이에요.',
    tips: ['바탕이 사진이면 background-color 도 어둡게 적어요. 사진이 늦게 뜨는 동안 흰 글자가 사라지지 않아요.', '깜빡이게 할 때는 1초에 세 번을 넘기지 않아요. 더 빨리 번쩍이는 빛은 발작을 일으킬 수 있어요.'],
    html: `<p class="neon">밤바다</p>`,
    code: `body { background: #0e1230; }
.neon {
  margin: 0;
  padding: 20px 30px;
  color: #fff;
  font-size: 56px;
  font-weight: 600;
  line-height: 1.3;
  text-align: center;
  text-shadow:
    0 0 5px #ffb3e2,
    0 0 12px #ff5ec4,
    0 0 26px #ff2fae,
    0 0 50px #ff2fae;
}`,
    see: ['text-shadow', 'background-color', 'animation', 'mq-prefers-reduced-motion', 'make-text-long-shadow', 'make-night-sky'],
    kw: '네온사인 간판 빛나는 글자 번쩍이는 글자 야광 글로우 neon glow',
  },
  {
    id: 'make-text-long-shadow', name: '긴 그림자 글자', ko: '길게 늘어진 그림자', cat: 'letter', lv: 2, kind: 'make',
    easy: '해가 낮게 뜬 오후처럼 그림자가 길게 늘어진 글자예요. 한 가지 색 바탕의 앱 그림이나 납작한 느낌의 제목에 써요.',
    pro: '흐림 없는 그림자를 오른쪽 아래로 2px 씩 옮겨 가며 열다섯 겹 쌓아요. 획이 2px 보다 굵어서 겹과 겹이 이어지고 한 덩어리로 보여요. 그림자는 자리를 차지하지 않아요. 그래서 상자의 padding 을 오른쪽과 아래에 더 주고 overflow: hidden 으로 넘친 끝을 잘라요. 그림자색은 바탕색을 조금 어둡게 한 색이라 글자보다 튀지 않아요.',
    tips: ['글자를 span 으로 감싸 filter 를 줘도 돼요. drop-shadow() 를 1, 2, 4, 8, 16px 로 이어요. 앞의 그림자에도 그림자가 져서 31px 이 돼요.', '왼쪽으로 늘어뜨리려면 모든 겹의 가로 값에 빼기를 붙여요. 빛이 오는 쪽은 한 화면에서 하나로 맞춰요.'],
    html: `<p class="long">여행</p>`,
    code: `.long {
  --c: #1f6d51;
  width: max-content;
  margin: 0;
  padding: 20px 56px 24px 40px;
  border-radius: 16px;
  background: #2b8a68;
  color: #fff;
  font-size: 64px;
  font-weight: 800;
  line-height: 1.3;
  text-shadow:
    2px 2px var(--c), 4px 4px var(--c), 6px 6px var(--c),
    8px 8px var(--c), 10px 10px var(--c), 12px 12px var(--c),
    14px 14px var(--c), 16px 16px var(--c), 18px 18px var(--c),
    20px 20px var(--c), 22px 22px var(--c), 24px 24px var(--c),
    26px 26px var(--c), 28px 28px var(--c), 30px 30px var(--c);
  overflow: hidden;
}`,
    see: ['text-shadow', 'fn-drop-shadow', 'overflow', 'fn-var', 'make-text-3d', 'make-text-neon'],
    kw: '롱 섀도 긴그림자 납작한 디자인 플랫 앱 아이콘 long shadow',
  },
  {
    id: 'make-text-3d', name: '두꺼운 글자', ko: '옆면이 보이는 글자', cat: 'letter', lv: 2, kind: 'make',
    easy: '나무를 깎아 세운 간판처럼 두께가 보이는 글자예요. 놀이공원이나 여름 축제의 제목에 써요.',
    pro: '흐림 없는 그림자를 바로 아래로 1px 씩 여섯 겹 쌓으면 글자의 옆면이 돼요. 내려갈수록 어두운 색을 써야 빛이 위에서 비추는 것처럼 보여요. 마지막 겹은 12px 아래에서 10px 만큼 흐려요. 옆면이 아니라 바닥에 진 그림자라 글자가 떠 보여요. 그림자는 먼저 적은 것이 위에 놓여요. 순서를 뒤집으면 가장 어두운 겹이 나머지 옆면을 덮어요.',
    tips: ['두께는 글자 크기의 10분의 1 안쪽으로 둬요. 더 두꺼우면 획 사이의 빈 곳이 메워져 읽기 어려워요.', '누르는 글자라면 :active 에서 겹을 줄이고 translate 로 그만큼 내려요. 옆면이 눌려 들어간 것처럼 보여요.'],
    html: `<p class="thick">여름</p>`,
    code: `.thick {
  margin: 0;
  color: #e8661a;
  font-size: 72px;
  font-weight: 900;
  line-height: 1.2;
  text-shadow:
    0 1px #cc5712,
    0 2px #bb4e0f,
    0 3px #aa450c,
    0 4px #993d0a,
    0 5px #883508,
    0 6px #772e06,
    0 12px 10px rgb(16 24 40 / 0.35);
}`,
    see: ['text-shadow', 'make-btn-3d', 'make-text-long-shadow', 'make-text-emboss', 'translate', 'active'],
    kw: '입체 글자 삼차원 돌출 블록 글자 두께 간판 3d text',
  },
  {
    id: 'make-text-emboss', name: '눌러 찍은 글자', ko: '파인 글자와 솟은 글자', cat: 'letter', lv: 2, kind: 'make',
    easy: '종이에 눌러 찍어 움푹 파인 글자와 볼록 솟은 글자예요. 초대장이나 수첩 표지의 제목에 써요.',
    pro: '빛이 위에서 온다고 치고 그림자를 놓아요. 파인 글자는 어둡게 칠하고 2px 아래에 밝은 그림자를 둬요. 파인 자리의 아래쪽 턱이 빛을 받는 모습이에요. 솟은 글자는 밝게 칠하고 아래에 어두운 그림자를 둬요. 밝은 그림자와 어두운 그림자가 둘 다 보이려면 바탕이 가운데 밝기여야 해요. 하양이나 검정 바탕에서는 한쪽이 사라져요.',
    tips: ['글자색을 바탕색과 똑같이 하면 더 진짜 같지만 그림자만으로는 읽기 어려워요. 바탕과 3:1 은 넘게 둬요.', '그림자는 1px 이나 2px 만 옮겨요. 멀리 옮기면 파인 글자가 아니라 떠 있는 글자가 돼요.'],
    html: `<p class="press">눌림</p>
<p class="raise">볼록</p>`,
    code: `body { background: #7a8ca3; }
.press,
.raise {
  display: inline-block;
  margin: 0 8px;
  font-size: 56px;
  font-weight: 900;
  line-height: 1.4;
}

/* 파인 글자: 아래쪽 턱이 밝아요 */
.press {
  color: #1b2634;
  text-shadow: 0 2px 1px rgb(255 255 255 / 0.55);
}

/* 솟은 글자: 아래에 그림자가 져요 */
.raise {
  color: #fff;
  text-shadow: 0 2px 2px #1b2634;
}`,
    see: ['text-shadow', 'make-text-3d', 'background-color', 'vs-box-drop-shadow', 'color'],
    kw: '엠보싱 음각 양각 활판 도장 스탬프 새긴 글자 letterpress emboss',
  },
  {
    id: 'make-text-image', name: '그림을 품은 글자', ko: '글자 모양의 창문', cat: 'letter', lv: 3, kind: 'make', since: 2023,
    easy: '글자 모양으로 뚫린 창문 너머로 그림이 보여요. 여행지 이름처럼 짧고 큰 제목에 써요.',
    pro: 'background-clip: text 는 배경을 글자 모양만큼만 남겨요. 그 위에 글자색이 칠해지니 color 를 투명하게 해야 그림이 보여요. 이 값을 모르는 브라우저에서 글자색만 투명해지면 글이 통째로 사라져요. 그래서 하늘색을 먼저 적고 투명은 @supports 안에만 둬요. background 는 자르는 자리까지 초깃값으로 되돌리니 background-clip 을 그 뒤에 적어요.',
    tips: ['획이 굵고 글자가 커야 그림이 무엇인지 보여요. 긴 문장에는 쓰지 않아요.', '그림의 어느 자리든 바탕색과 구별돼야 해요. 밝은 하늘이 든 그림이면 바탕을 어둡게 둬요.', '고대비 테마에서 크롬은 투명한 글자색을 또렷한 색으로 바꾸지만 파이어폭스는 투명한 채로 둬요. 그래서 글자색을 CanvasText 로 되살려요.'],
    html: `<p class="photo">제주</p>`,
    code: `body { background: #12172b; }
.photo {
  width: max-content;
  margin: 0;
  color: #bfd7ff;
  font-size: 110px;
  font-weight: 900;
  line-height: 1.2;
}

@supports (background-clip: text) {
  .photo {
    background: url(mountain.svg) center / cover;
    background-clip: text;
    color: transparent;
  }
}
@media (forced-colors: active) {
  .photo { color: CanvasText; }
}`,
    see: ['background-clip', 'idea-gradient-text', 'at-supports', '-webkit-text-fill-color', 'mq-forced-colors', 'make-text-half'],
    kw: '사진 글자 이미지 텍스트 글자 마스크 클립 image text',
  },
  {
    id: 'make-text-half', name: '반반 색 글자', ko: '바탕 따라 뒤집히는 색', cat: 'letter', lv: 3, kind: 'make', since: 2023,
    easy: '제목의 한가운데에서 바탕색과 글자색이 서로 바뀌어요. 낮과 밤, 산과 바다처럼 둘을 견주는 글에 써요.',
    pro: '상자와 글자에 그라디언트를 하나씩 줘요. 색이 바뀌는 자리는 같고 색의 차례만 서로 반대예요. 그 자리를 --cut 에 담아 두어서 값을 바꾸면 둘이 같이 움직여요. 글자 쪽은 background-clip: text 로 글자 모양만 남겨요. 문단이 상자와 너비가 같아야 두 자리가 꼭 맞아요. 한 요소에 두 배경을 겹치면 파이어폭스에서 글자 모양으로 잘리지 않아서 요소를 둘로 나눴어요.',
    tips: ['--cut 을 30%, 60% 처럼 바꾸면 막대가 차면서 글자색도 바뀌는 진행 표시가 돼요.', '빨강은 자르지 못하는 브라우저에서 쓰는 색이에요. 두 바탕 어디에서나 보이는 색으로 골라요.'],
    html: `<div class="sky">
  <p class="half">낮과 밤</p>
</div>`,
    code: `.sky {
  --cut: 50%;
  width: 250px;
  padding: 26px 0;
  border-radius: 16px;
  background: linear-gradient(90deg, #ffe9a8 var(--cut), #1f2a5c 0);
}
.half {
  margin: 0;
  color: #d9534f;
  font-size: 60px;
  font-weight: 900;
  line-height: 1.3;
  text-align: center;
}

@supports (background-clip: text) {
  .half {
    background: linear-gradient(90deg, #1f2a5c var(--cut), #ffe9a8 0);
    background-clip: text;
    color: transparent;
  }
}

/* 고대비 테마의 파이어폭스에서 글이 사라지지 않게 해요 */
@media (forced-colors: active) {
  .half { color: CanvasText; }
}`,
    see: ['background-clip', 'fn-linear-gradient', 'fn-var', 'make-progress', 'make-text-image', 'mix-blend-mode'],
    kw: '투톤 글자 반전 색 나뉜 글자 진행막대 split text',
  },
  {
    id: 'make-text-shine', name: '빛이 지나가는 글자', ko: '빛줄기가 훑고 가요', cat: 'letter', lv: 3, kind: 'make', still: 0.46, since: 2023,
    easy: '밝은 빛줄기가 글자 위를 비스듬히 훑고 지나가요. 새해 인사나 상을 알리는 제목처럼 한 번 눈길을 끌 때 써요.',
    pro: '글자보다 세 배 넓은 그라디언트를 깔고 글자 모양으로 잘라요. 밝은 띠는 그 한가운데에 있어요. background-position 이 100% 면 띠가 글자의 왼쪽 밖에, 0 이면 오른쪽 밖에 놓여요. 그 사이를 움직이면 빛이 왼쪽에서 오른쪽으로 지나가요. 처음과 끝에는 띠가 글자 밖이라 멈춘 뒤에도 자국이 없어요. 110deg 는 띠를 살짝 기울인 각도예요.',
    tips: ['저절로 움직이는 것은 5초 안에 끝내요. 그래서 2.4초짜리를 두 번만 돌려요.', '어두운 바탕에 써요. 하양 바탕에서는 빛이 지나는 글자가 잠깐 지워진 것처럼 보여요.'],
    html: `<p class="shine">해돋이</p>`,
    code: `body { background: #1f2a5c; }
.shine {
  width: max-content;
  margin: 0;
  color: #e8a33b;
  font-size: 72px;
  font-weight: 900;
  line-height: 1.3;
}

@supports (background-clip: text) {
  .shine {
    background:
      linear-gradient(110deg, #e8a33b 44%, #fffbe6 50%, #e8a33b 56%)
      100% 0 / 300% 100%;
    background-clip: text;
    color: transparent;
    animation: pass 2.4s ease-in-out 2;
  }
}
@keyframes pass {
  to { background-position: 0 0; }
}
@media (prefers-reduced-motion: reduce) {
  .shine { animation: none; }
}

/* 고대비 테마의 파이어폭스에서 글이 사라지지 않게 해요 */
@media (forced-colors: active) {
  .shine { color: CanvasText; }
}`,
    see: ['background-position', 'background-clip', 'at-keyframes', 'idea-skeleton', 'idea-gradient-text', 'mq-prefers-reduced-motion'],
    kw: '반짝이는 글자 광택 빛 효과 금색 글자 시머 shimmer shine 반짝이는글자',
  },
  {
    id: 'make-highlighter', name: '형광펜', ko: '아래쪽만 칠한 표시', cat: 'letter', lv: 2, kind: 'make',
    easy: '형광펜으로 그은 것처럼 글자의 아래쪽에만 색을 깔아요. 긴 글에서 놓치면 안 되는 말을 표시할 때 써요.',
    pro: '투명, 노랑, 투명을 차례로 놓은 linear-gradient() 예요. 55% 에서 92% 까지만 칠해서 띠가 글자의 아래 반에 걸려요. mark 는 눈여겨볼 자리라는 뜻까지 전하는 요소예요. 처음부터 노란 바탕과 검은 글자색을 가지고 있어서 둘 다 다시 적어요. box-decoration-break: clone 은 표시가 두 줄로 나뉠 때 줄마다 좌우 여백을 줘요. 고대비 테마에서는 그라디언트가 사라지니 Mark 색을 되돌려 줘요.',
    tips: ['색으로만 뜻을 나누지 않아요. 노랑은 준비물, 민트는 날씨라고 정해도 색이 안 보이는 사람에게는 같은 표시예요.', '화면 낭독기는 mark 를 따로 알리지 않는 것이 많아요. 꼭 알아야 할 말이면 글로도 적어요.'],
    html: `<p class="memo">
  우산은 <mark>꼭</mark> 챙기고<br>
  모자는 <mark class="mint">가볍게</mark>
</p>`,
    code: `.memo {
  margin: 0;
  font-size: 36px;
  font-weight: 700;
  line-height: 1.5;
}
mark {
  --pen: #ffe066;
  padding: 0 0.12em;
  background: linear-gradient(
    transparent 55%, var(--pen) 0 92%, transparent 0
  );
  color: inherit;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}
.mint { --pen: #9fe8c8; }

@media (forced-colors: active) {
  mark {
    background: Mark;
    color: MarkText;
  }
}`,
    see: ['html:mark', 'fn-linear-gradient', 'box-decoration-break', 'mq-forced-colors', 'make-wavy-underline', 'js:make-highlight-word'],
    kw: '하이라이트 강조 밑줄 형광 펜 마커 글자 배경 표시 highlighter',
  },
  {
    id: 'make-wavy-underline', name: '물결 밑줄', ko: '넘실대는 밑줄 둘', cat: 'letter', lv: 2, kind: 'make',
    easy: '글자 밑에 물결선을 그어요. 맞춤법을 다시 보라는 표시나 바다 이야기의 제목에 써요.',
    pro: '첫째는 밑줄의 모양을 wavy 로 바꿨어요. text-underline-offset 이 글자와 줄 사이를 벌려요. 물결의 높이와 너비를 정하는 속성은 없어요. 크롬과 파이어폭스는 굵기를, 사파리는 글자 크기를 따라 물결이 커져서 브라우저마다 모양이 달라요. 둘째는 배경으로 그렸어요. 위로 볼록한 활과 아래로 볼록한 활을 24px 마다 이었고, 반 칸씩 어긋나 한 줄이 돼요. 크기를 마음대로 정할 수 있고 어느 브라우저에서나 똑같아요.',
    tips: ['줄의 모양, 색, 굵기는 따로 적어요. 사파리는 26.2(2025년 12월)부터야 text-decoration 한 줄에서 모두 알아들어요.', '고대비 테마에서는 배경으로 그린 줄이 사라져요. 뜻이 있는 줄이면 첫째 방법으로 그어요.'],
    html: `<p class="wavy">파도</p>
<p class="drawn">바다</p>`,
    code: `p {
  width: fit-content;
  margin: 0;
  font-size: 48px;
  font-weight: 800;
  line-height: 1.7;
}

/* 밑줄의 모양을 바꾼 것 */
.wavy {
  text-decoration: underline;
  text-decoration-style: wavy;
  text-decoration-color: #e8743b;
  text-decoration-thickness: 4px;
  text-underline-offset: 8px;
}

/* 활 두 개를 이어 배경으로 그린 것 */
.drawn {
  --arc: transparent 5.5px, #2f8fc9 6px 9px, transparent 9.5px;
  background:
    radial-gradient(circle at 50% calc(100% + 4.5px), var(--arc))
      0 calc(100% - 5px) / 24px 5px repeat-x,
    radial-gradient(circle at 50% -4.5px, var(--arc))
      12px 100% / 24px 5px repeat-x;
}`,
    see: ['text-decoration-style', 'text-underline-offset', 'text-decoration-thickness', 'fn-radial-gradient', 'make-waves', 'make-underline-grow'],
    kw: '웨이비 구불구불 밑줄 맞춤법 물결선 밑줄 꾸미기 wavy underline',
  },
  {
    id: 'make-underline-grow', name: '자라나는 밑줄', ko: '왼쪽에서 자라는 줄', cat: 'letter', lv: 2, kind: 'make',
    easy: '올리면 밑줄이 왼쪽에서 오른쪽으로 자라나는 링크예요. 메뉴나 글 속의 링크에 써요.',
    pro: '밑줄을 배경으로 그려요. 색 하나뿐인 그라디언트를 왼쪽 아래에 붙이고 너비를 0 에서 100% 로 늘려요. text-decoration 으로 그은 줄의 길이는 text-decoration-inset 이 바꾸는데, 사파리는 27.2 판까지 이 속성을 몰라요. background-size 는 숫자라서 transition 이 부드럽게 이어 줘요. 얇은 회색 줄은 늘 깔아 둬요. 올리기 전에도 링크인 것을 알 수 있어요. 지금 보는 페이지에는 aria-current 를 적고 줄을 다 자란 채로 둬요.',
    tips: ['줄이 오른쪽으로 빠져나가게 하려면 평소 background-position 을 100% 100% 로 둬요. 올렸을 때만 0 100% 로 바꿔요.', '글 속의 링크가 두 줄로 나뉘면 첫 줄이 다 자란 다음에 둘째 줄이 자라요. ::after 로 그린 줄은 이렇게 이어지지 않아요.'],
    html: `<nav class="menu">
  <a href="#">지도</a>
  <a href="#" class="mid">날씨</a>
  <a href="#" aria-current="page">숙소</a>
</nav>`,
    code: `.menu {
  display: flex;
  gap: 26px;
  font-size: 36px;
  font-weight: 800;
}
.menu a {
  padding-bottom: 4px;
  background:
    linear-gradient(#e8743b 0 0) 0 100% / 0 6px no-repeat,
    linear-gradient(#7b8494 0 0) 0 100% / 100% 2px no-repeat;
  color: inherit;
  text-decoration: none;
  transition: background-size 0.3s;
}
/* 반쯤 자란 모습을 견줘 보려고 두었어요 */
.menu .mid { background-size: 55% 6px, 100% 2px; }
.menu a:hover,
.menu a:focus-visible,
.menu [aria-current] { background-size: 100% 6px, 100% 2px; }
.menu a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 4px;
}

/* 고대비 테마에서는 배경이 사라져서 밑줄을 되살려요 */
@media (forced-colors: active) {
  .menu a { text-decoration: underline; }
}
@media (prefers-reduced-motion: reduce) {
  .menu a { transition: none; }
}`,
    see: ['background-size', 'transition', 'hover', 'make-btn-fill', 'make-wavy-underline', 'html:a'],
    kw: '밑줄 애니메이션 호버 링크 효과 늘어나는 줄 hover underline',
  },
  {
    id: 'make-drop-cap', name: '큰 첫 글자', ko: '세 줄 높이의 첫 글자', cat: 'letter', lv: 3, kind: 'make',
    easy: '문단의 첫 글자만 세 줄 높이로 키워요. 잡지나 여행기처럼 긴 글이 시작하는 자리를 눈에 띄게 해요.',
    pro: '::first-letter 는 첫 글자만 골라 줘서 태그를 더 넣지 않아도 돼요. 첫 문단은 글자를 키우고 float 로 세워서 글이 옆으로 흘러요. 크기와 위 margin 은 세 줄에 맞춰 손으로 골랐어요. 둘째 문단은 initial-letter: 3 으로 세 줄 높이를 브라우저에 맡겨요. 로마자 대문자의 높이로 셈하니 숫자에는 꼭 맞고 한글은 세 줄보다 커져요. 파이어폭스는 이 속성을 몰라서 둘째 문단에도 float 방법을 써요.',
    tips: ['글이 따옴표로 시작하면 따옴표까지 같이 커져요.', '세 줄이 안 되는 문단에서는 다음 문단이 큰 글자 옆으로 올라와요. 문단에 display: flow-root 를 줘요.'],
    html: `<p class="story">
  제주에 내리니 비가 그쳤어요. 우산을 접고 바닷가를 걸었어요.
  바람이 세서 모자도 썼어요.
</p>
<p class="story auto">
  7월의 강릉은 새벽에도 더웠어요. 물병을 챙겨 모래밭을 걸었어요.
  발끝이 시원했어요.
</p>`,
    code: `.story {
  width: 250px;
  margin: 0 0 16px;
  line-height: 1.7;
}

/* 글자를 키우고 float 로 세우기 */
.story::first-letter {
  float: left;
  margin: 0.06em 8px 0 0;
  color: #2467ad;
  font-size: 4.4em;
  font-weight: 900;
  line-height: 1;
}

/* 세 줄 높이를 브라우저에 맡기기 */
@supports (initial-letter: 3) or (-webkit-initial-letter: 3) {
  .auto::first-letter {
    float: none;
    margin-top: 0;
    -webkit-initial-letter: 3;
    initial-letter: 3;
  }
}`,
    see: ['first-letter', 'initial-letter', 'float', 'at-supports', 'line-height', 'display-flow-root'],
    kw: '드롭캡 머리글자 첫 글자 크게 잡지 문단 drop cap',
  },
  {
    id: 'make-typewriter', name: '한 글자씩 나타나기', ko: '타자기로 치는 글', cat: 'letter', lv: 3, kind: 'make', still: 0.72,
    easy: '타자기로 치듯 글자가 하나씩 나타나요. 비행기 안내판 같은 장면이나 첫 화면의 짧은 글에 써요.',
    pro: '글은 처음부터 다 들어 있고 상자의 너비만 0 에서 10ch 까지 늘려요. 1ch 는 숫자 0 하나의 너비예요. monospace 글꼴은 로마자와 숫자의 너비가 모두 같아서 열 글자가 꼭 10ch 예요. steps(10) 은 너비를 열 번에 나눠 뚝뚝 늘려서 한 번에 한 글자씩 보여 줘요. 아직 나오지 않은 글자는 overflow: hidden 이 가리고, nowrap 이 줄을 바꾸지 못하게 해요. 커서는 오른쪽 테두리예요.',
    tips: ['한글은 monospace 글꼴에서도 1ch 보다 넓어서 글자 중간이 잘려요. 한글은 자바스크립트로 한 글자씩 넣어요.', '글이 이미 들어 있어서 화면 낭독기는 기다리지 않고 끝까지 읽어요.', '글자 수가 바뀌면 width 와 steps() 의 수를 같이 고쳐요.'],
    html: `<p class="type">JEJU 09:20</p>`,
    code: `.type {
  width: 10ch;
  margin: 0;
  border-right: 4px solid #e8743b;
  font: 700 40px/1.4 ui-monospace, Menlo, Consolas, monospace;
  white-space: nowrap;
  overflow: hidden;
  animation: type 2s steps(10);
}
@keyframes type {
  from { width: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .type { animation: none; }
}`,
    see: ['fn-steps', 'unit-ch', 'white-space', 'overflow', 'mq-prefers-reduced-motion', 'make-blink-cursor'],
    kw: '타이핑 효과 타자 효과 글자 하나씩 안내판 터미널 typewriter typing',
  },
  {
    id: 'make-blink-cursor', name: '깜빡이는 커서', ko: '글 끝의 세로줄', cat: 'letter', lv: 2, kind: 'make', still: 0.2,
    easy: '글 끝에서 세로줄이 깜빡여요. 물음을 던지는 첫 화면이나 대화창을 본뜬 그림에 써요.',
    pro: '세로줄은 ::after 로 만든 빈 상자의 왼쪽 테두리예요. 글자가 아니라서 화면 낭독기가 읽지 않고 글을 베낄 때 딸려 오지 않아요. 배경으로 칠하면 고대비 테마에서 사라지지만 테두리는 남아요. steps(1) 은 켜짐과 꺼짐 사이를 흐리지 않고 뚝 바꿔요. 1초의 앞 절반은 보이고 뒤 절반은 사라져요. 다섯 번 깜빡이면 보이는 채로 멈춰요.',
    tips: ['저절로 깜빡이는 것은 5초 안에 멈춰요. 계속 깜빡이면 곁의 글에 집중하기 어려운 사람이 있어요.', '글을 적는 칸의 진짜 커서는 브라우저가 그려요. 색만 바꾸려면 caret-color 를 써요.'],
    html: `<p class="ask">어디로 떠날까요?</p>`,
    code: `.ask {
  margin: 0;
  font-size: 36px;
  font-weight: 800;
}
.ask::after {
  content: '';
  display: inline-block;
  height: 1em;
  margin-left: 6px;
  border-left: 4px solid #e8743b;
  vertical-align: -0.12em;
  animation: blink 1s steps(1) 5;
}
@keyframes blink {
  50% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .ask::after { animation: none; }
}`,
    see: ['animation', 'fn-steps', 'at-keyframes', 'caret-color', 'content', 'make-typewriter'],
    kw: '커서 깜빡임 캐럿 입력 막대 점멸 대화창 프롬프트 blinking cursor',
  },
  {
    id: 'make-quote-mark', name: '큰따옴표 인용', ko: '옮긴 말 앞의 장식', cat: 'letter', lv: 2, kind: 'make',
    easy: '옮겨 온 말 앞에 큰따옴표를 그려요. 다녀온 사람의 한마디나 책에서 옮긴 글을 돋보이게 해요.',
    pro: '옮긴 말은 blockquote 에, 누구의 말인지는 figcaption 에 적고 figure 로 묶어요. 따옴표는 ::before 의 content 로 그린 장식이에요. 빗금 뒤에는 화면 낭독기가 대신 읽을 글을 적어요. 비워 두면 읽지 않고 지나가요. 이 꼴을 모르는 옛 브라우저는 그 줄을 통째로 버려요. 그래서 빗금이 없는 줄을 먼저 적어요. 따옴표는 글자 칸의 위쪽에만 그려져요. 높이를 0.5em 으로 줄여 밑의 빈 곳을 없앴어요.',
    tips: ['따옴표의 모양은 글꼴마다 달라요. Georgia 같은 명조 글꼴이 통통해서 크게 그리기 좋아요.', '문장 속의 짧은 인용은 q 로 적어요. 따옴표를 브라우저가 붙여 줘요.'],
    html: `<figure class="quote">
  <blockquote>비가 와도<br>여행은 여행이다.</blockquote>
  <figcaption>가람의 여행 일기</figcaption>
</figure>`,
    code: `.quote {
  width: max-content;
  margin: 0;
  padding: 16px 26px 18px;
  border-radius: 16px;
  background: #fdf1ea;
}
.quote blockquote {
  margin: 0;
  font-size: 26px;
  font-weight: 800;
  line-height: 1.4;
}
.quote blockquote::before {
  content: '“';
  content: '“' / '';
  display: block;
  height: 0.5em;
  color: #e8743b;
  font: 900 96px/1 Georgia, serif;
}
.quote figcaption {
  margin-top: 8px;
  color: #5b6170;
}`,
    see: ['html:blockquote', 'html:figcaption', 'content', 'before', 'quotes', 'html:vs-quote'],
    kw: '인용구 명언 후기 따옴표 장식 추천사 블록 인용 quote mark',
  },
  {
    id: 'make-number-heading', name: '번호 달린 제목', ko: '저절로 붙는 번호', cat: 'letter', lv: 2, kind: 'make',
    easy: '제목 앞에 01, 02, 03 이 저절로 붙어요. 여행을 준비하는 차례나 설명서처럼 순서가 있는 글에 써요.',
    pro: 'body 의 counter-reset 이 셈을 0 에 맞춰요. h2 를 만날 때마다 counter-increment 가 하나씩 올려요. counter() 는 지금 수를 글로 바꿔 ::before 에 넣어요. 둘째 값 decimal-leading-zero 는 한 자리 수 앞에 0 을 붙여요. tabular-nums 로 숫자의 너비를 같게 하니 번호판의 크기도 모두 같아요. 제목을 더하거나 자리를 바꿔도 번호는 알아서 다시 매겨져요.',
    tips: ['‘2번을 보세요’처럼 글에서 가리킬 번호라면 HTML 에 직접 적어요. 이 번호는 글을 베끼면 빠져요.', 'h3 까지 1.2 처럼 매기려면 셈을 하나 더 만들어요. h2 를 만날 때마다 counter-reset 으로 0 에 되돌려요.'],
    html: `<h2>짐 싸기</h2>
<h2>기차 타기</h2>
<h2>바다 보기</h2>`,
    code: `body { counter-reset: step; }
h2 {
  display: flex;
  gap: 14px;
  align-items: center;
  margin: 0 0 12px;
  font-size: 32px;
  line-height: 1.3;
  counter-increment: step;
}
h2::before {
  content: counter(step, decimal-leading-zero);
  padding: 2px 10px;
  border-radius: 10px;
  background: #2467ad;
  color: #fff;
  font-size: 26px;
  font-variant-numeric: tabular-nums;
}`,
    see: ['fn-counter', 'counter-increment', 'counter-reset', 'at-counter-style', 'html:ol', 'font-variant-numeric'],
    kw: '자동 번호 매기기 순번 카운터 단계 목차 numbered heading',
  },
  {
    id: 'make-keycap', name: '키캡 글자', ko: '누르고 싶은 자판', cat: 'letter', lv: 2, kind: 'make',
    easy: '키보드의 키처럼 생긴 글자예요. 단축키를 알려 주는 도움말에 써요.',
    pro: 'kbd 는 키보드로 누를 것을 적는 요소예요. 테두리를 두르고 아래쪽만 6px 로 두껍게 해서 키의 앞면을 만들어요. 위에서 아래로 살짝 어두워지는 배경과 옅은 그림자가 볼록한 느낌을 줘요. 가장 좁은 너비가 높이와 같아서 F 같은 한 글자는 정사각형이 돼요. Ctrl 처럼 긴 이름은 좌우 padding 을 두고 늘어나요. kbd 는 처음부터 monospace 글꼴이라 글꼴도 다시 적어요.',
    tips: ['맥에서는 Ctrl 대신 ⌘ 을 누르는 단축키가 많아요. 둘을 같이 적어 줘요.', '보여 주기만 하는 글이에요. 눌러서 일하는 것은 button 으로 만들어요.'],
    html: `<p class="keys">
  <kbd>Ctrl</kbd> + <kbd>F</kbd>
</p>`,
    code: `.keys {
  margin: 0;
  font-size: 22px;
}
kbd {
  display: inline-grid;
  place-items: center;
  box-sizing: border-box;
  min-width: 60px;
  height: 60px;
  padding: 0 16px;
  border: 1px solid #aab2c0;
  border-bottom-width: 6px;
  border-radius: 12px;
  background: linear-gradient(#fff, #eef1f6);
  font: 700 24px/1 system-ui, sans-serif;
  box-shadow: 0 3px 5px rgb(16 24 40 / 0.2);
}`,
    see: ['html:kbd', 'border', 'box-shadow', 'min-width', 'make-btn-3d', 'fn-linear-gradient'],
    kw: '단축키 자판 키캡 키보드 버튼 모양 도움말 keycap kbd',
  },
  {
    id: 'make-line-title', name: '양옆에 줄이 있는 제목', ko: '남은 너비를 채우는 줄', cat: 'letter', lv: 2, kind: 'make',
    easy: '제목의 양옆으로 줄이 뻗어요. 긴 페이지를 나누거나, 들어오는 방법 둘 사이에 ‘또는’이라고 적을 때 써요.',
    pro: 'display: flex 가 ::before, 글, ::after 를 한 줄에 세워요. 두 가상 요소는 빈 상자에 위쪽 테두리만 준 줄이에요. flex: 1 로 남은 너비를 똑같이 나눠 가지니 제목이 길면 줄이 짧아지고 짧으면 길어져요. align-items: center 는 줄을 글자의 가운데 높이에 놓아요. 글과 줄의 사이는 gap 으로 벌려요. 제목의 길이를 재거나 배경색으로 줄을 가릴 일이 없어요.',
    tips: ['제목이 길어지면 줄이 0 까지 줄어 사라져요. flex: 1 0 24px 로 적으면 24px 은 남아요.', '왼쪽에서 시작하는 제목으로 바꾸려면 ::before 만 지워요.'],
    html: `<h2 class="lined">오늘의 날씨</h2>`,
    code: `.lined {
  display: flex;
  gap: 14px;
  align-items: center;
  width: 290px;
  margin: 0;
  font-size: 36px;
  white-space: nowrap;
}
.lined::before,
.lined::after {
  content: '';
  flex: 1;
  border-top: 3px solid #3f9ae0;
}`,
    see: ['display-flex', 'flex', 'align-items', 'before', 'gap', 'html:hr'],
    kw: '구분선 제목 양쪽 선 나누는 줄 또는 divider heading',
  },
  {
    id: 'make-text-blur-in', name: '흐렸다 또렷해지는 글', ko: '안개가 걷히는 글', cat: 'letter', lv: 3, kind: 'make', still: 0.45,
    easy: '흐릿하던 글이 낱말마다 차례로 또렷해져요. 첫 화면의 한마디를 부드럽게 보여 줄 때 써요.',
    pro: '움직임에는 흐리고 투명한 처음만 적어요. 끝을 비워 두면 브라우저가 원래 모습으로 이어 줘요. 낱말마다 span 으로 감싸 --i 에 차례를 적고, 거기에 0.35초를 곱해 늦게 시작해요. both 가 있어야 기다리는 동안에도 처음 모습을 지켜요. 없으면 또렷한 글이 먼저 보였다가 흐려져요. 글자마다 감싸지 않고 낱말로 감싸서 화면 낭독기가 글자를 하나씩 끊어 읽지 않아요.',
    tips: ['낱말 사이의 빈칸은 span 밖에 둬요. inline-block 안의 끝에 있는 빈칸은 사라져요.', '글을 읽기까지 1초를 넘게 기다리게 하지 않아요. 낱말이 많으면 간격을 줄여요.'],
    html: `<p class="mist">
  <span style="--i: 0">안개가</span>
  <span style="--i: 1">걷혀요</span>
</p>`,
    code: `.mist {
  margin: 0;
  font-size: 44px;
  font-weight: 800;
}
.mist span {
  display: inline-block;
  animation: clear 0.9s ease-out calc(var(--i) * 0.35s) both;
}
@keyframes clear {
  from {
    opacity: 0;
    filter: blur(12px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .mist span { animation: none; }
}`,
    see: ['fn-blur', 'animation-delay', 'animation-fill-mode', 'make-stagger', 'make-fade-in', 'mq-prefers-reduced-motion'],
    kw: '블러 등장 흐림 효과 글자 나타나기 안개 blur in',
  },
] satisfies CssEntry[]

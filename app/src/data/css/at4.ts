// @규칙 넷째 묶음: 드문 화면 조건, 칸 조건 엮기, 번호 모양의 세부, 글꼴 파일, 종이 여백, 계층과 범위의 차례
import type { CssEntry } from '../../types'

export default [
  {
    id: 'mq-screen', name: '@media screen · print · all', ko: '매체의 종류', cat: 'at', lv: 3, kind: 'at',
    easy: '@media 바로 뒤에 적는 낱말로, 무엇에 그리는지를 갈라요. screen 은 화면, print 는 종이와 PDF, all 은 전부예요.',
    pro: '아무것도 안 적고 (width > 600px) 처럼 조건만 쓰면 all 이에요. 그래서 화면용으로 만든 조건이 종이에서도 맞을 수 있어요. 화면에만 쓰려면 screen and (width > 600px) 로 적어요. 종류는 맨 앞에 하나만 올 수 있고, 뒤에는 and 로만 이어요. tv, handheld, projection 같은 옛 종류는 적어도 오류는 아니지만 어디에도 맞지 않아요.',
    tips: ['screen or (width > 600px) 는 잘못된 글이라 통째로 버려져요. 이때는 screen, (width > 600px) 처럼 쉼표로 적어요.', '휴대폰도 태블릿도 screen 이에요. 휴대폰을 고르려고 handheld 를 적으면 어디서도 안 쓰여요.', '넓은 화면용 배치가 종이까지 따라오면, 그 조건 앞에 screen and 를 붙였는지 봐요.'],
    code: `li::after {
  content: "안 맞음";
  float: right;
  color: #6b7280;
}

@media screen {
  .screen::after { content: "맞음"; }
}
@media print {
  .print::after { content: "맞음"; }
}
@media all {
  .all::after { content: "맞음"; }
}
@media handheld {
  .handheld::after { content: "맞음"; }
}

ul {
  width: 220px;
  padding: 0;
  list-style: none;
}
li { border-bottom: 1px solid #c9d0e4; }`,
    html: `<ul>
  <li class="screen">screen (화면)</li>
  <li class="print">print (종이)</li>
  <li class="all">all (모두)</li>
  <li class="handheld">handheld (옛것)</li>
</ul>`,
    see: ['mq-print', 'at-media', 'mq-logic', 'mq-update', 'mq-overflow-block', 'at-page'],
    kw: '미디어 타입 media type only screen 화면용 인쇄용 tv handheld speech 미디어 종류',
    mdn: 'Web/CSS/@media',
  },
  {
    id: 'mq-any-pointer', name: '@media (any-pointer: coarse)', ko: '손가락도 쓰는지 묻기', cat: 'at', lv: 3, kind: 'at',
    easy: '붙어 있는 장치 가운데 손가락처럼 굵게 짚는 것이 하나라도 있는지 물어요. 터치되는 노트북에서도 누르는 자리를 넓혀 줄 때 써요.',
    pro: '값은 fine(마우스, 펜), coarse(손가락), none(짚는 장치가 없음)이에요. pointer 는 주로 쓰는 장치 하나의 답이라 셋 중 하나만 맞아요. any-pointer 는 장치마다 물어서 fine 과 coarse 가 함께 맞을 수 있어요. 터치되는 노트북은 대개 pointer: fine 이면서 any-pointer: coarse 예요. none 은 짚는 장치가 하나도 없을 때만 맞아요.',
    tips: ['누르는 자리는 손가락 기준으로 44px 쯤이면 넉넉해요. WCAG 의 AA 기준은 24px 이에요.', '글자는 그대로 두고 min-height 와 padding 만 늘리면 마우스로 쓰는 사람에게도 덜 어색해요.', '지금 손가락으로 눌렀는지는 이 조건이 아니라 JS 의 event.pointerType 으로 알아요.'],
    code: `.btn {
  display: inline-grid;
  place-items: center;
  width: 88px;
  height: 28px;
  margin-right: 12px;
  background: #3451c6;
}
.big { height: 48px; }

.btn::before {
  content: "";
  grid-area: 1 / 1;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ffd65a;
}
.big::before {
  width: 40px;
  height: 40px;
}

@media (any-pointer: coarse) {
  .now { height: 48px; }
}`,
    html: `<div>
  <span class="btn"></span>
  <span class="btn big"></span>
</div>
<p>왼쪽은 마우스, 오른쪽은 손가락이 짚는 넓이</p>
<span class="btn now"></span> 지금 이 기기의 단추`,
    see: ['mq-any-hover', 'mq-hover', 'touch-action', 'idea-hover-touch', 'js:match-media'],
    kw: '터치 노트북 손가락 터치스크린 단추 크기 누르는 영역 fine coarse none pointer 애니포인터',
    mdn: 'Web/CSS/@media/any-pointer',
  },
  {
    id: 'mq-monochrome', name: '@media (monochrome)', ko: '흑백 화면 조건', cat: 'at', lv: 3, kind: 'at',
    easy: '색 없이 회색만 보여 주는 화면인지 알아내요. 색으로만 나눈 그래프에 무늬를 더해, 흑백에서도 구별되게 할 때 써요.',
    pro: '값은 점 하나의 밝기를 몇 비트로 나타내는지예요. 색이 나오는 화면은 0 이라서 (monochrome) 은 0 이 아닐 때, 곧 흑백일 때만 맞아요. 짝인 color 는 색 하나마다의 비트 수라 거꾸로 흑백에서 0 이에요. 기기의 흑백 필터를 켜면 아이폰과 맥에서는 대개 맞고, 윈도우와 안드로이드에서는 대개 안 맞아요.',
    tips: ['종이에 흑백으로 찍는 사람도 있어요. 무늬나 이름표는 조건에 맡기지 말고 처음부터 넣는 편이 든든해요.', '예시의 파랑과 주황은 밝기가 거의 같아요. 색을 고를 때 회색으로 바꿔 보면 이런 짝을 찾을 수 있어요.', '색만으로 뜻을 나누지 않으면 색을 가리기 어려운 사람에게도 도움이 돼요.'],
    code: `.bar {
  display: flex;
  width: 220px;
  height: 32px;
}
.sun, .rain { flex: 1; }
.sun { background: #b3400a; }
.rain { background: #3451c6; }

/* 흑백 화면을 흉내 내요 */
.gray { filter: grayscale(1); }

.mark .rain {
  background-image: repeating-linear-gradient(
    45deg, #fff 0 3px, transparent 3px 9px
  );
}

@media (monochrome) {
  .rain { border-left: 4px solid #fff; }
}`,
    html: `<div class="bar"><i class="sun"></i><i class="rain"></i></div>
색 화면: 맑은 날과 비 온 날
<div class="bar gray"><i class="sun"></i><i class="rain"></i></div>
흑백 화면: 어디서 나뉘나요?
<div class="bar gray mark"><i class="sun"></i><i class="rain"></i></div>
흑백 화면: 무늬를 더했어요`,
    see: ['mq-color-gamut', 'mq-update', 'mq-print', 'fn-grayscale', 'mq-forced-colors'],
    kw: '흑백 모노크롬 전자책 이잉크 e-ink 회색 화면 색맹 색약 그래프 무늬 grayscale',
    mdn: 'Web/CSS/@media/monochrome',
  },
  {
    id: 'mq-device-width', name: 'device-width · device-height', ko: '기기 화면 너비', cat: 'at', lv: 3, kind: 'at', old: true,
    easy: '창이 아니라 기기 화면 전체의 너비를 묻던 옛 조건이에요. 이제는 창의 너비를 보는 width 를 써요.',
    pro: '창을 반으로 줄여도 값이 그대로라서, 좁은 창에 넓은 배치가 들어가 넘쳐요. iframe 안에서도 iframe 이 아니라 기기 화면을 봐요. 옛 코드의 max-device-width: 480px 은 휴대폰을 고르려던 것이에요. 브라우저들은 옛 사이트를 위해 아직 알아듣지만, 표준에서는 쓰지 말라고 해요. device-height 와 device-aspect-ratio 도 마찬가지예요.',
    tips: ['max-device-width 를 만나면 max-width 로 바꾸고, 창을 줄여 가며 배치를 다시 확인해요.', 'viewport 메타 태그에 적는 width=device-width 는 이것과 다른 것이에요. 그쪽은 지금도 꼭 적어요.'],
    code: `.device {
  width: 240px;
  height: 120px;
  border: 6px solid #1f2a5c;
  border-radius: 8px;
  text-align: center;
}

.window {
  width: 110px;
  height: 60px;
  margin: 8px;
  background: #dbe1ff;
}

@media (device-width >= 800px) {
  .device { border-color: #b3400a; }
}
@media (width >= 800px) {
  .window { background: #ffd65a; }
}`,
    html: `<div class="device">
  <div class="window">창<br>width</div>
  기기 화면 device-width
</div>
<p>800px 이상이면 테두리는 주황, 창은 노랑이 돼요.</p>`,
    see: ['mq-width', 'mq-breakpoints', 'mq-aspect-ratio', 'html:meta-viewport', 'mq-resolution'],
    kw: 'max-device-width min-device-width 아이폰 미디어쿼리 옛 코드 기기 너비 device-aspect-ratio',
    mdn: 'Web/CSS/@media/device-width',
  },
  {
    id: 'mq-device-posture', name: '@media (device-posture: folded)', ko: '접힌 자세 조건', cat: 'at', lv: 3, kind: 'at',
    easy: '접히는 기기를 지금 접어서 세워 두었는지 알아내요. 반쯤 접은 휴대폰에서 영상은 위쪽, 단추는 아래쪽에 두는 식으로 써요.',
    pro: '값은 continuous 와 folded 예요. 다 펼친 기기와 접히지 않는 보통 기기는 모두 continuous 예요. 책이나 노트북처럼 꺾어 둔 동안은 folded 예요. 접힌 자리가 어디인지는 알려 주지 않으니, 자리는 env(viewport-segment-…) 로 알아내요. 크롬과 엣지는 132부터 알고, 사파리와 파이어폭스는 아직 몰라요.',
    tips: ['모르는 브라우저에서는 두 값 모두 맞지 않아요. 펼친 모습을 조건 밖에 바탕으로 적어요.', '크롬 개발자 도구의 기기 흉내 내기에서 접히는 기기를 고르면 자세를 바꿔 볼 수 있어요.', 'JS 에서는 navigator.devicePosture.type 으로 읽고, change 이벤트로 바뀌는 때를 알아요.'],
    code: `.phones {
  display: flex;
  gap: 48px;
}
.phone {
  width: 76px;
  perspective: 160px;
}

.top, .low {
  height: 56px;
  border: 3px solid #1f2a5c;
  background: #dbe1ff;
}
.low { background: #ffd65a; }

.bent .top {
  transform-origin: bottom;
  transform: rotateX(20deg);
}
.bent .low {
  transform-origin: top;
  transform: rotateX(60deg);
}

@media (device-posture: folded) {
  .now { background: #ffd65a; }
}`,
    html: `<div class="phones">
  <div class="phone">
    <div class="top"></div>
    <div class="low"></div>
    continuous
  </div>
  <div class="phone bent">
    <div class="top">영상</div>
    <div class="low">단추</div>
    folded
  </div>
</div>
<p class="now">지금 접혀 있으면 이 줄이 노래져요.</p>`,
    see: ['mq-viewport-segments', 'mq-orientation', 'fn-env', 'mq-aspect-ratio', 'at-media'],
    kw: '폴더블 폴드 플립 접는폰 접히는 화면 반쯤 접기 foldable posture 듀얼 스크린',
    mdn: 'Web/CSS/@media/device-posture',
  },
  {
    id: 'mq-viewport-segments', name: '@media (horizontal-viewport-segments: 2)', ko: '나뉜 화면 칸 수', cat: 'at', lv: 3, kind: 'at',
    easy: '접힌 자리나 이음매 때문에 화면이 옆으로 몇 칸으로 나뉘었는지 물어요. 두 칸이면 글과 사진을 한 칸씩 두어 접힌 자리에 글이 걸리지 않게 해요.',
    pro: '옆으로 나란하면 horizontal-viewport-segments, 위아래로 나뉘면 vertical-viewport-segments 의 수가 늘어요. 보통 화면은 둘 다 1 이에요. 칸의 크기는 env(viewport-segment-width 0 0) 처럼 읽어요. 뒤의 두 수는 왼쪽부터, 위부터 센 칸 번호예요. 크롬과 엣지는 138부터 알고, 사파리와 파이어폭스는 아직 몰라요.',
    tips: ['env( ) 의 칸 값은 화면이 나뉘었을 때만 있어요. 이 조건 안에서만 쓰거나 두 번째 값으로 대신할 길이를 적어요.', '이음매에 폭이 있는 기기도 있어요. 둘째 칸의 left 에서 첫 칸의 right 를 빼면 그 폭이에요.', '폴더블이 아니어도 배치가 되게, 바탕은 한 줄로 적고 이 조건은 덧붙이기로만 써요.'],
    code: `.page {
  display: flex;
  width: 240px;
  height: 110px;
  border: 3px solid #1f2a5c;
}
.text, .photo {
  flex: 1;
  padding: 8px;
}
.photo { background: #dbe1ff; }

/* 접힌 자리를 그림으로 흉내 내요 */
.fold {
  width: 14px;
  background: linear-gradient(90deg, #8b93a7, #fff, #8b93a7);
}

@media (horizontal-viewport-segments: 2) {
  .page { width: auto; }
  .text { flex: 0 0 env(viewport-segment-width 0 0); }
}`,
    html: `<div class="page">
  <div class="text">첫 칸<br>제주 여행 글</div>
  <div class="fold"></div>
  <div class="photo">둘째 칸<br>사진</div>
</div>`,
    see: ['mq-device-posture', 'fn-env', 'mq-width', 'display-grid', 'mq-aspect-ratio'],
    kw: '폴더블 듀얼 화면 접힌 자리 힌지 이음매 vertical-viewport-segments viewport-segment-width 두 화면',
    mdn: 'Web/CSS/@media/horizontal-viewport-segments',
  },
  {
    id: 'mq-overflow-block', name: '@media (overflow-block: scroll)', ko: '넘친 글을 보는 방식', cat: 'at', lv: 3, kind: 'at', since: 2023,
    easy: '글이 화면보다 길 때 굴려서 보는지, 쪽을 넘겨서 보는지 물어요. 굴릴 수 없는 곳에서는 ‘맨 위로’ 같은 단추를 감출 수 있어요.',
    pro: '값은 scroll(굴려 봄), paged(쪽으로 나뉨), none(넘친 것을 볼 길이 없음)이에요. 컴퓨터와 휴대폰의 화면은 scroll, 인쇄는 paged 예요. print 가 매체의 이름을 묻는다면, 이 조건은 그 매체가 넘친 글을 어떻게 다루는지를 물어요. 가로로 넘친 것은 overflow-inline 으로 묻고, 값은 scroll 과 none 뿐이에요.',
    tips: ['overflow 속성과는 상관없어요. 상자에 overflow: hidden 을 줘도 이 조건의 답은 그대로예요.', '종이에서만 다르게 하려는 것이면 @media print 가 더 널리 알려져 있어 읽기 쉬워요.'],
    code: `.box {
  display: inline-block;
  width: 96px;
  margin-right: 16px;
  border: 2px solid #3451c6;
}

.scroll {
  height: 96px;
  overflow-y: scroll;
}

.paged {
  border: 0;
  vertical-align: top;
}
.paged p {
  height: 40px;
  margin: 0 0 12px;
  border: 1px solid #8b93a7;
}

@media (overflow-block: scroll) {
  .now { background: #ffd65a; }
}`,
    html: `<div class="box scroll">
  scroll<br>서울<br>부산<br>제주<br>강릉<br>전주
</div>
<div class="box paged">
  <p>paged 1쪽</p>
  <p>2쪽</p>
</div>
<p class="now">굴려 보는 화면이면 이 줄이 노래져요.</p>`,
    see: ['mq-print', 'mq-update', 'mq-screen', 'overflow', 'break-inside', 'at-page'],
    kw: 'overflow-inline paged 스크롤 가능한지 쪽 넘김 전자책 인쇄 매체 미디어쿼리',
    mdn: 'Web/CSS/@media/overflow-block',
  },
  {
    id: 'mq-nested', name: '규칙 안의 @media', ko: '조건을 안에 넣기', cat: 'at', lv: 2, kind: 'at', since: 2023,
    easy: '@media 를 선택자의 중괄호 안에 바로 적어요. 카드의 바탕 꾸밈과 넓은 화면의 꾸밈을 한곳에 모아 두니 고칠 때 찾아다니지 않아도 돼요.',
    pro: '안에 바로 적은 선언은 바깥 선택자에 붙어요. 밖에 .card 를 한 번 더 적은 것과 같고 명시도도 그대로예요. @container, @supports, @layer 도 이렇게 넣을 수 있어요. @media 안에 @media 를 또 넣으면 두 조건이 and 로 이어져요. 2023년 끝부터 세 브라우저에서 돼요.',
    tips: ['조건 아래에 바탕 선언을 이어 적으면 그 선언이 이겨요. 바탕을 먼저, 조건은 맨 아래에 적어요.', '크롬 130, 사파리 18.2, 파이어폭스 132 보다 옛 판은 조건 아래의 선언을 위로 끌어올려 결과가 달랐어요.', '이 문법을 모르는 옛 브라우저는 안의 조건만 버리고 바탕 꾸밈은 살려요.'],
    code: `.card {
  width: 200px;
  padding: 10px;

  @media (width >= 200px) {
    display: flex;
    justify-content: space-between;
    background: #dbe1ff;
  }

  @media (width >= 3000px) {
    background: #ffd65a;
  }
}`,
    html: `<div class="card">
  <b>제주</b>
  <span>맑음</span>
  <span>18도</span>
</div>
화면 폭이 200px 을 넘어서 한 줄로 놓였어요.`,
    see: ['nesting', 'at-media', 'mq-breakpoints', 'vs-nesting-plain', 'mq-logic', 'at-container'],
    kw: '중첩 미디어쿼리 네스팅 nesting media 안에 media sass scss 한곳에 모으기 규칙 안에',
    mdn: 'Web/CSS/Guides/Nesting/At-rules',
  },
  {
    id: 'mq-zoom', name: '확대와 폭 조건', ko: '키우면 좁아지는 화면', cat: 'at', lv: 3, kind: 'at',
    easy: '브라우저를 200% 로 확대하면 CSS 가 아는 화면 폭은 반이 돼요. 그래서 넓은 PC 에서도 휴대폰용 배치가 나와요. 잘못이 아니라 글을 크게 읽게 해 주는 일이에요.',
    pro: '1280px 창은 200% 에서 640px, 400% 에서 320px 로 셈해요. 접근성 기준 WCAG 1.4.10 이 폭 320px 에서도 옆으로 굴리지 않게 하라는 까닭이 이것이에요. 두 손가락으로 벌려 키우는 확대는 달라요. 이미 놓인 화면을 돋보기로 보는 것이라 폭 조건이 바뀌지 않아요. 브라우저의 글자 크기 설정만 키우면 px 조건은 그대로이고 em 조건은 바뀌어요.',
    tips: ['좁은 화면이라고 메뉴나 기능을 빼면 확대해서 보는 사람도 그것을 잃어요. 접어 두기만 해요.', 'PC 에서 창을 1280px 로 두고 400% 까지 키워 보면 좁은 배치가 잘 되는지 바로 알 수 있어요.', 'user-scalable=no 로 확대를 막지 않아요. 작은 글을 읽을 길이 없어져요.'],
    code: `.screen {
  display: grid;
  gap: 6px;
  width: 200px;
  height: 62px;
  margin-bottom: 6px;
  padding: 6px;
  border: 3px solid #1f2a5c;
}
.normal {
  grid-template-columns: 1fr 1fr 1fr;
  font-size: 12px;
}
.zoomed { font-size: 24px; }

.screen b {
  padding: 2px 6px;
  background: #dbe1ff;
}

@media (width <= 640px) {
  /* 1280px 창을 200% 로 키워도 맞아요 */
  .now { background: #ffd65a; }
}`,
    html: `<div class="screen normal">
  <b>서울</b>
  <b>부산</b>
  <b>제주</b>
</div>
100%: 폭 1280px
<div class="screen zoomed"><b>서울</b></div>
200%: 폭 640px
<p class="now">확대해서 폭이 640px 이하가 되면 노래져요.</p>`,
    see: ['mq-width', 'mq-breakpoints', 'zoom', 'unit-em', 'html:meta-viewport', 'idea-responsive'],
    kw: '브라우저 확대 배율 ctrl + 플러스 200% 400% 리플로우 reflow 저시력 모바일 화면으로 바뀜 접근성',
    mdn: 'Web/CSS/@media/width',
  },
  {
    id: 'at-container-range', name: '@container (width >= 200px)', ko: '칸 너비의 범위', cat: 'at', lv: 3, kind: 'at', since: 2023,
    easy: '감싼 칸의 너비를 부등호로 물어요. (120px <= width < 200px) 처럼 양쪽을 한 번에 막아서 좁은 칸, 보통 칸, 넓은 칸을 틈 없이 나눠요.',
    pro: '재는 것은 칸의 안쪽 너비예요. padding 과 테두리는 뺀 값이라서, 눈에 보이는 너비가 220px 이고 padding 이 20px 씩이면 180px 로 셈해요. width 대신 inline-size 를 적으면 글이 흐르는 방향의 길이를 물어요. 조건에 적은 em 은 화면이 아니라 그 칸의 글자 크기로 셈해요. 부등호 꼴은 @container 가 생길 때부터 함께 됐어요.',
    tips: ['조건이 어긋나 보이면 개발자 도구에서 칸의 안쪽(content) 너비를 봐요. 눈에 보이는 상자보다 작아요.', '조건 안의 var( ) 는 아직 파이어폭스만 읽어요. 크롬과 사파리에서는 (width >= var(--wide)) 가 늘 맞지 않아요.', 'max-width: 199px 과 min-width: 200px 로 나누면 199.5px 이 빠져요. 부등호로 나누면 틈이 없어요.'],
    code: `.box {
  container-type: inline-size;
  margin-bottom: 6px;
  border: 2px solid #3451c6;
}
.large { width: 236px; }
.medium { width: 160px; }
.small { width: 80px; }

p {
  margin: 0;
  padding: 6px;
}

@container (width >= 200px) {
  p { background: #ffd65a; }
}
@container (120px <= width < 200px) {
  p { background: #dbe1ff; }
}
@container (width < 120px) {
  p { font-size: 12px; }
}`,
    html: `<div class="box large"><p>제주 맑음, 바람 조금</p></div>
<div class="box medium"><p>제주 맑음</p></div>
<div class="box small"><p>제주</p></div>`,
    see: ['at-container', 'mq-range', 'at-container-logic', 'container-type', 'idea-container-query', 'make-container-card'],
    kw: '컨테이너쿼리 부등호 이상 이하 사이 구간 min-width max-width 칸 너비 범위 inline-size',
    mdn: 'Web/CSS/@container',
  },
  {
    id: 'at-container-logic', name: '@container (…) and (…)', ko: '칸 조건 엮기', cat: 'at', lv: 3, kind: 'at', since: 2023,
    easy: '칸에 대한 조건 여럿을 엮어요. 넓으면서 높기까지 한 칸에만 사진을 넣거나, 넓지 않은 칸만 따로 꾸밀 때 써요.',
    pro: 'and, or, not 을 써요. 높이까지 물으려면 칸이 container-type: size 여야 해요. 이때 브라우저는 물은 것에 모두 답할 수 있는 가장 가까운 조상을 찾아요. 그래서 inline-size 칸은 건너뛰고, 그런 조상이 없으면 맞지 않아요. not 은 이름 뒤에 와요. @container trip not (width > 160px) 처럼 적어요.',
    tips: ['and 와 or 를 섞거나 not 을 다른 조건과 이을 때는 괄호로 감싸요. not (…) and (…) 는 통째로 버려져요.', '칸이 없으면 not 을 붙여도 맞지 않아요. ‘좁을 때’의 꾸밈은 조건 없이 바탕에 적는 편이 든든해요.'],
    code: `.box {
  container-type: size;
  display: inline-block;
  border: 2px solid #3451c6;
}
.wide { width: 220px; }
.short { height: 44px; }
.tall { height: 84px; }
.thin { width: 100px; }

p {
  height: 100%;
  margin: 0;
}

@container (width > 160px)
  and (height > 60px) {
  p { background: #ffd65a; }
}
@container not (width > 160px) {
  p { background: #dbe1ff; }
}`,
    html: `<div class="box wide short"><p>넓지만 낮아요</p></div>
<div class="box wide tall"><p>and: 넓고 높아요</p></div>
<div class="box thin tall"><p>not: 넓지 않아요</p></div>`,
    see: ['mq-logic', 'at-container', 'at-container-range', 'at-container-named', 'container-type', 'at-container-units-fallback'],
    kw: '그리고 또는 아니면 컨테이너쿼리 조건 두 개 여러 조건 높이까지 container-type size',
    mdn: 'Web/CSS/@container',
  },
  {
    id: 'at-container-orientation', name: '@container (orientation: landscape)', ko: '칸이 누웠는지 섰는지', cat: 'at', lv: 3, kind: 'at', since: 2023,
    easy: '화면이 아니라 칸이 가로로 긴지 세로로 긴지 물어요. 누운 칸에는 사진과 글을 옆으로, 선 칸에는 위아래로 놓을 때 써요.',
    pro: '너비가 높이보다 크면 landscape, 아니면 portrait 이고, 정사각형은 portrait 예요. 더 자세히 나누려면 (aspect-ratio > 2) 처럼 비율로 물어요. 둘 다 높이를 알아야 해서 칸에 container-type: size 가 있어야 해요. size 는 내용으로 높이를 정하지 않으니 height 나 aspect-ratio 를 칸에 꼭 적어요.',
    tips: ['칸이 납작하게 사라졌다면 size 를 주고 높이를 안 정한 거예요.', '높이를 정할 수 없는 글 상자라면 방향 대신 inline-size 로 너비만 물어요.', '격자의 칸처럼 바깥에서 높이가 정해지는 자리에 잘 맞아요.'],
    code: `.box {
  container-type: size;
  display: inline-block;
  margin-right: 8px;
  border: 2px solid #3451c6;
}
.lying {
  width: 130px;
  height: 76px;
}
.standing {
  width: 80px;
  height: 130px;
}

.trip { display: flex; }
.trip img { width: 50%; }

@container (orientation: portrait) {
  .trip { flex-direction: column; }
  .trip img { width: 100%; }
}`,
    html: `<div class="box lying">
  <div class="trip">
    <img src="mountain.svg" alt="산 위에 뜬 해">
    <b>제주</b>
  </div>
</div>
<div class="box standing">
  <div class="trip">
    <img src="mountain.svg" alt="산 위에 뜬 해">
    <b>제주</b>
  </div>
</div>`,
    see: ['mq-orientation', 'mq-aspect-ratio', 'container-type', 'aspect-ratio', 'at-container-logic'],
    kw: '컨테이너쿼리 가로 세로 방향 비율 aspect-ratio portrait 칸 방향 높이 0',
    mdn: 'Web/CSS/@container',
  },
  {
    id: 'at-container-anchored', name: '@container anchored(…)', ko: '뒤집힌 말풍선 알아내기', cat: 'at', lv: 3, kind: 'at',
    easy: '띄운 말풍선이 자리가 모자라 반대쪽으로 옮겨 갔는지 물어요. 옮겨 갔을 때 화살표의 방향까지 함께 뒤집어 줄 수 있어요.',
    pro: '말풍선에 container-type: anchored 를 주고, 그 안의 것을 @container anchored(fallback: flip-block) 안에서 꾸며요. fallback 뒤에는 position-try-fallbacks 에 적은 후보를 그대로 적어요. 아직 옮기지 않은 처음 자리는 none 이에요. 다른 칸 조건처럼 말풍선 자신은 못 꾸미지만 ::before 같은 가상 요소는 꾸밀 수 있어요. 크롬과 엣지 143부터이고, 사파리와 파이어폭스는 아직 몰라요.',
    tips: ['모르는 브라우저에서는 화살표가 틀린 쪽을 가리켜요. 화살표는 @supports (container-type: anchored) 안에서만 그리면 안전해요.', '후보를 여럿 적었다면 옮겨 간 후보마다 조건을 하나씩 적어요.'],
    code: `.box {
  position: relative;
  height: 72px;
  anchor-scope: --city;
}
.city { anchor-name: --city; }
.low { margin-top: 44px; }

.tip {
  position: absolute;
  position-anchor: --city;
  position-area: top;
  position-try-fallbacks: flip-block;
  container-type: anchored;
  background: #ffd65a;
}
.tip::after { content: " ▼"; }

@container anchored(
  fallback: flip-block
) {
  .tip::after { content: " ▲"; }
}`,
    html: `<div class="box">
  <button class="city low">제주</button>
  <div class="tip">위에 자리가 있어요</div>
</div>
<div class="box">
  <button class="city">부산</button>
  <div class="tip">아래로 옮겨 갔어요</div>
</div>`,
    see: ['at-position-try', 'position-try-fallbacks', 'idea-anchor-tooltip', 'at-container', 'at-container-scroll-state', 'anchor-name'],
    kw: '툴팁 화살표 방향 뒤집기 말풍선 꼬리 앵커 anchor position fallback 넘치면 반대쪽',
    mdn: 'Web/CSS/@container',
  },
  {
    id: 'at-container-units-fallback', name: '감싼 칸이 없을 때', ko: '기준 칸을 못 찾음', cat: 'at', lv: 3, kind: 'idea', since: 2023,
    easy: 'container-type 을 준 조상이 없으면 @container 안의 꾸밈은 쓰이지 않아요. cqi 같은 단위는 멈추지 않고 칸 대신 화면의 크기로 셈해요.',
    pro: '너비를 묻는 조건은 답할 칸이 없으면 참도 거짓도 아니라서 not 을 붙여도 맞지 않아요. 단위는 달라요. 1cqi 는 작은 뷰포트의 1%(1svi)로 셈해서, 막대나 글자가 칸을 뚫고 커져요. 기준은 늘 조상이에요. 요소가 자기에게 container-type 을 줘도 자기 너비에 적은 cqi 는 자기가 아니라 더 바깥의 칸을 봐요.',
    tips: ['조건은 안 먹고 글자만 커졌다면 container-type 이 빠졌는지, 요소 자신에게 줬는지부터 봐요.', '글자 크기는 clamp(1rem, 6cqi, 2rem) 처럼 끝을 정해 두면 칸이 없어도 덜 망가져요.', '바깥에 다른 칸이 또 있으면 화면이 아니라 그 칸으로 셈해요. 이름을 붙이면 조건은 엉뚱한 칸을 보지 않아요.'],
    code: `/* 칸이 없으면 화면의 반 */
.bar { width: 50cqi; }

.on { container-type: inline-size; }

.box {
  width: 220px;
  margin-bottom: 8px;
  border: 2px solid #3451c6;
  overflow: hidden;
}
.bar {
  padding: 8px;
  box-sizing: border-box;
  background: #dbe1ff;
}

@container (width > 100px) {
  .bar { background: #ffd65a; }
}`,
    html: `칸이 있어요: 너비는 칸의 반, 조건도 맞아요
<div class="box on">
  <div class="bar">50cqi</div>
</div>
칸이 없어요: 화면의 반, 조건은 안 맞아요
<div class="box">
  <div class="bar">50cqi</div>
</div>`,
    see: ['unit-cq', 'container-type', 'at-container', 'idea-container-query', 'fn-clamp', 'at-container-named'],
    kw: '컨테이너쿼리 안됨 안먹힘 cqw 너무 큼 cqi 화면 기준 container-type 빠짐 기준 없음',
    mdn: 'Web/CSS/Guides/Containment/Container_queries',
  },
  {
    id: 'at-counter-system', name: '@counter-style { system: … }', ko: '번호 세는 방식', cat: 'at', lv: 3, kind: 'at', since: 2023,
    easy: '기호가 모자랄 때 어떻게 이어 셀지 정해요. 처음으로 돌아갈지, 겹쳐 적을지, 자리를 늘릴지에 따라 같은 기호로도 다른 번호가 나와요.',
    pro: '기호 셋을 준 예시의 넷째 번호를 봐요. cyclic 은 가로 돌아가고, symbolic 은 가가로 겹치고, alphabetic 도 가가지만 다섯째부터 가나로 갈려요. numeric 은 첫 기호를 0 으로 치는 진법이라 기호가 둘 이상 있어야 해요. fixed 는 기호를 다 쓰면 fallback 으로 넘어가고, fixed 5 처럼 첫 기호를 맡을 번호도 정할 수 있어요. 안 적으면 symbolic 이에요.',
    tips: ['system 을 빼먹으면 symbolic 이라, 기호를 하나만 적은 목록이 ◆, ◆◆, ◆◆◆ 처럼 길어져요.', '있는 모양을 조금만 고칠 때는 extends decimal 을 써요. 이때는 symbols 를 함께 적으면 규칙 전체가 버려져요.'],
    code: `@counter-style turn {
  system: cyclic;
  symbols: "가" "나" "다";
}
@counter-style twice {
  system: symbolic;
  symbols: "가" "나" "다";
}
@counter-style letter {
  system: alphabetic;
  symbols: "가" "나" "다";
}

div {
  display: inline-block;
  width: 84px;
}
ol {
  margin: 0;
  padding: 0;
  list-style-position: inside;
}
.turn { list-style-type: turn; }
.twice { list-style-type: twice; }
.letter { list-style-type: letter; }`,
    html: `<div>
  cyclic
  <ol class="turn"><li></li><li></li><li></li><li></li><li></li></ol>
</div>
<div>
  symbolic
  <ol class="twice"><li></li><li></li><li></li><li></li><li></li></ol>
</div>
<div>
  alphabetic
  <ol class="letter"><li></li><li></li><li></li><li></li><li></li></ol>
</div>`,
    see: ['at-counter-style', 'at-counter-symbols', 'at-counter-additive', 'at-counter-range', 'list-style-type', 'fn-counter'],
    kw: 'cyclic fixed symbolic alphabetic numeric additive extends 번호 방식 가나다 목록 돌려쓰기',
    mdn: 'Web/CSS/@counter-style/system',
  },
  {
    id: 'at-counter-symbols', name: '@counter-style { symbols: … }', ko: '번호로 쓸 글자들', cat: 'at', lv: 3, kind: 'at', since: 2023,
    easy: '번호 자리에 차례로 나올 글자를 적어요. 요일처럼 여러 글자로 된 낱말도 하나의 기호로 쓸 수 있어서 ‘토요일, 일요일’ 로 세는 목록이 돼요.',
    pro: '기호는 띄어쓰기로 나눠요. 쉼표를 넣으면 그 줄이 버려지고, symbols 가 필요한 방식에서는 규칙 전체가 못 쓰게 돼요. A B C 처럼 이름으로 쓸 수 있는 글자는 따옴표 없이도 되지만, 숫자와 기호는 따옴표가 있어야 해요. 표준은 그림도 기호로 허락하지만 세 브라우저 모두 아직 글자만 받아요.',
    tips: ['그림을 번호로 쓰려면 list-style-image 나 ::marker 의 content 를 써요.', '기호의 너비가 저마다 달라도 글의 시작 자리는 같아요. 긴 낱말을 쓰면 padding-left 를 넉넉히 줘요.', '날씨 기호 같은 글자는 기기의 글꼴에 따라 색이 든 그림으로 나오기도 해요.'],
    code: `@counter-style weekday {
  system: cyclic;
  symbols: "토" "일" "월" "화" "수" "목" "금";
  suffix: "요일  ";
}

ol {
  width: 200px;
  padding-left: 64px;
  list-style: weekday;
}

li {
  margin-bottom: 4px;
  padding: 4px 8px;
  background: #dbe1ff;
}

li::marker { color: #b3400a; }`,
    html: `<ol>
  <li>서울에서 출발</li>
  <li>강릉 바다 걷기</li>
  <li>전주 한옥마을</li>
  <li>집으로</li>
</ol>`,
    see: ['at-counter-system', 'at-counter-style', 'at-counter-suffix', 'marker', 'list-style-image', 'list-style-type'],
    kw: '요일 목록 기호 여러개 글머리 글자 따옴표 symbols 안먹힘 쉼표 이모지 번호',
    mdn: 'Web/CSS/@counter-style/symbols',
  },
  {
    id: 'at-counter-suffix', name: '@counter-style { prefix · suffix }', ko: '번호 앞뒤에 붙는 말', cat: 'at', lv: 3, kind: 'at', since: 2023,
    easy: '번호의 앞과 뒤에 붙일 글자를 정해요. ‘제1장’ 이나 ‘(1)’ 처럼 번호를 감싸는 모양을 HTML 에 적지 않고 만들어요.',
    pro: '안 적으면 prefix 는 빈 글자, suffix 는 마침표와 빈칸이에요. 둘은 목록의 표시(::marker)에만 붙어요. counter(이름, chapter) 처럼 글 속에 번호를 꺼내면 앞뒤 말은 빠지고 번호만 나와요. extends decimal 로 이어받으면 숫자는 그대로 두고 앞뒤만 바꿀 수 있어요.',
    tips: ['suffix 끝에 빈칸을 넣지 않으면 번호와 글이 딱 붙어요. ")" 가 아니라 ") " 로 적어요.', '목록 글을 복사하면 번호와 앞뒤 말은 빠질 수 있어요. 꼭 필요한 말이면 글에 직접 적어요.'],
    code: `@counter-style chapter {
  system: extends decimal;
  prefix: "제";
  suffix: "장  ";
}
@counter-style round {
  system: extends decimal;
  prefix: "(";
  suffix: ") ";
}

ol { padding-left: 56px; }
.chapter { list-style: chapter; }
.round { list-style: round; }

li::marker {
  color: #3451c6;
  font-weight: bold;
}`,
    html: `<ol class="chapter">
  <li>서울을 떠나다</li>
  <li>부산의 밤</li>
</ol>
<ol class="round">
  <li>우산</li>
  <li>충전기</li>
</ol>
<ol>
  <li>그냥 decimal</li>
</ol>`,
    see: ['at-counter-style', 'marker', 'fn-counter', 'at-counter-pad', 'list-style-type', 'html:ol'],
    kw: '괄호 번호 제1장 1) 점 없애기 마침표 빼기 번호 뒤 글자 목록 숫자 괄호 접두사 접미사',
    mdn: 'Web/CSS/@counter-style/suffix',
  },
  {
    id: 'at-counter-range', name: '@counter-style { range · fallback }', ko: '모양을 쓸 번호 범위', cat: 'at', lv: 3, kind: 'at', since: 2023,
    easy: '새로 만든 모양을 몇 번부터 몇 번까지 쓸지 정해요. 범위 밖의 번호는 fallback 에 적은 다른 모양으로 나와요. 앞의 셋만 별을 붙이는 목록이 이렇게 돼요.',
    pro: '1 3 처럼 두 수를 적고, 쉼표로 여러 구간을 이어요. 끝이 없으면 infinite 를 써요. 안 적으면 auto 이고 세는 방식마다 달라요. cyclic 과 numeric 은 모든 번호, alphabetic 과 symbolic 은 1 부터, additive 는 0 부터예요. fallback 을 안 적으면 decimal 이에요. 대신할 모양도 그 번호를 못 그리면 그 모양의 fallback 으로 또 넘어가요.',
    tips: ['범위 밖에서도 앞뒤 말은 원래 모양의 prefix 와 suffix 가 그대로 붙어요. 번호만 바뀌어요.', '3 1 처럼 큰 수를 앞에 적으면 그 줄이 버려져서 안 적은 것과 같아져요.'],
    code: `@counter-style best {
  system: cyclic;
  symbols: "★";
  range: 1 3;
  fallback: decimal;
  suffix: "  ";
}

ol {
  width: 180px;
  padding-left: 40px;
  list-style: best;
}

li { border-bottom: 1px solid #c9d0e4; }
li:nth-child(-n + 3) { background: #ffd65a; }`,
    html: `다녀온 곳 가운데 좋았던 차례
<ol>
  <li>제주</li>
  <li>강릉</li>
  <li>부산</li>
  <li>전주</li>
  <li>서울</li>
</ol>`,
    see: ['at-counter-style', 'at-counter-system', 'at-counter-additive', 'at-counter-suffix', 'nth-child'],
    kw: '몇 번까지만 상위 3개 순위 목록 infinite auto 범위 밖 번호 숫자로 나옴 decimal',
    mdn: 'Web/CSS/@counter-style/range',
  },
  {
    id: 'at-counter-pad', name: '@counter-style { pad: … }', ko: '번호 자릿수 맞추기', cat: 'at', lv: 3, kind: 'at', since: 2023,
    easy: '번호가 짧으면 앞을 0 같은 글자로 채워 자릿수를 맞춰요. pad: 3 "0" 이면 7 은 007, 12 는 012 로 나와요.',
    pro: '첫 수는 가장 짧은 글자 수이고, 뒤의 글자는 모자란 만큼 앞에 되풀이돼요. 정한 수보다 긴 번호는 자르지 않고 그대로 나와요. 빼기 기호도 글자 수에 들어가서 -7 은 -07 이 돼요. prefix 와 suffix 는 세지 않아요. 앞뒤 말과 달리 counter( ) 로 꺼낸 번호에도 채운 글자가 나와요.',
    tips: ['두 자리면 새로 만들지 않고 list-style: decimal-leading-zero 로도 돼요.', '목록이 아닌 곳에서는 content: counter(순번, ticket) 처럼 둘째 자리에 모양의 이름을 적어요.'],
    code: `@counter-style ticket {
  system: extends decimal;
  pad: 3 "0";
  suffix: "  ";
}

ol {
  display: inline-block;
  width: 70px;
  padding-left: 48px;
}
.pad { list-style: ticket; }

li::marker {
  color: #b3400a;
  font-weight: bold;
}`,
    html: `<ol class="pad" start="8">
  <li>서울</li>
  <li>부산</li>
  <li>제주</li>
  <li>강릉</li>
</ol>
<ol start="8">
  <li>서울</li>
  <li>부산</li>
  <li>제주</li>
  <li>강릉</li>
</ol>`,
    see: ['at-counter-style', 'at-counter-suffix', 'list-style-type', 'fn-counter', 'js:string-pad-start'],
    kw: '001 002 앞에 0 붙이기 자릿수 채우기 제로패딩 decimal-leading-zero 번호 정렬 두 자리',
    mdn: 'Web/CSS/@counter-style/pad',
  },
  {
    id: 'at-counter-additive', name: '@counter-style { additive-symbols }', ko: '더해서 만드는 번호', cat: 'at', lv: 3, kind: 'at', since: 2023,
    easy: '수마다 글자를 정해 두고, 더해서 번호를 만들어요. 열과 하나를 정하면 11 은 저절로 열하나가 돼요. 로마 숫자도 이 방식이에요.',
    pro: 'system: additive 와 함께 써요. 수와 글자를 짝지어 큰 수부터 쉼표로 적고, 브라우저는 큰 수부터 빼 가며 글자를 이어요. 차례가 틀리면 그 줄이 버려져요. 빼는 셈은 없어서 로마 숫자의 4 는 4 "IV" 처럼 짝을 따로 적어야 해요. 딱 떨어지지 않는 번호는 fallback 으로 넘어가요.',
    tips: ['예시에서 range 를 빼면 30 이 스물열로 나와요. 말이 되는 곳까지만 범위를 정해요.', '로마 숫자는 이미 있어요. 새로 만들지 말고 list-style: upper-roman 을 써요.'],
    code: `@counter-style korean {
  system: additive;
  additive-symbols:
    20 "스물", 10 "열",
    9 "아홉", 8 "여덟", 7 "일곱",
    6 "여섯", 5 "다섯", 4 "넷",
    3 "셋", 2 "둘", 1 "하나";
  range: 1 29;
  suffix: ",  ";
}

ol {
  width: 160px;
  padding-left: 72px;
  list-style: korean;
}

li::marker { color: #3451c6; }`,
    html: `<ol start="9">
  <li>서울</li>
  <li>부산</li>
  <li>제주</li>
  <li>강릉</li>
</ol>
<ol start="21">
  <li>전주</li>
</ol>`,
    see: ['at-counter-system', 'at-counter-range', 'at-counter-style', 'list-style-type', 'fn-counter'],
    kw: '하나 둘 셋 한글 숫자 로마 숫자 만들기 열하나 우리말 번호 additive 더하기',
    mdn: 'Web/CSS/@counter-style/additive-symbols',
  },
  {
    id: 'at-font-src', name: '@font-face { src: … }', ko: '글꼴 찾는 차례', cat: 'at', lv: 3, kind: 'at',
    easy: '글꼴을 어디서 가져올지 쉼표로 이어 적어요. 앞에서부터 보고 처음으로 쓸 수 있는 것 하나만 골라요. 기기에 있으면 받지 않고, 없으면 파일을 받게 할 수 있어요.',
    pro: 'local( ) 은 기기에 깔린 글꼴을 온전한 이름으로 찾아요. 굵은 꼴은 이름이 따로예요. url( ) 뒤의 format( ) 은 파일의 종류를 미리 알려 줘서, 모르는 종류면 받지 않고 넘어가요. 색 글꼴처럼 특별한 기능이 있어야 하면 tech( ) 를 덧붙여요. 주소가 틀렸거나 파일이 깨졌으면 다음 것으로 넘어가요. 주소는 CSS 파일이 있는 곳에서부터 세요.',
    tips: ['format 을 안 적으면 못 쓰는 파일도 일단 받아 보고 버려요. 파일이 둘 이상이면 꼭 적어요.', 'local( ) 로 찾은 글꼴은 판이 달라 모양이 조금 다를 수 있어요. 똑같아야 하면 url( ) 만 적어요.', '한 규칙에 src 를 두 번 적으면 이어지지 않고 뒤의 것만 남아요. 쉼표로 이어요.'],
    code: `@font-face {
  font-family: "여행 제목";
  src:
    local("Georgia"),
    local("Times New Roman"),
    url("trip.woff2") format("woff2");
}

.title {
  font-family: "여행 제목", serif;
  font-size: 28px;
}

li:first-child { background: #ffd65a; }`,
    html: `<div class="title">Jeju 2026</div>
<ol>
  <li>Georgia 가 기기에 있으면 끝</li>
  <li>없으면 Times New Roman</li>
  <li>둘 다 없을 때만 파일 받기</li>
</ol>`,
    see: ['at-font-face', 'at-font-woff2', 'fn-url', 'why-font-fallback', 'font-display', 'at-supports-font-tech'],
    kw: 'local url format tech 웹폰트 경로 폰트 주소 404 여러 파일 로컬 폰트 우선',
    mdn: 'Web/CSS/@font-face/src',
  },
  {
    id: 'at-font-weight-range', name: '@font-face { font-weight: 100 900 }', ko: '가변 글꼴 굵기 범위', cat: 'at', lv: 3, kind: 'at',
    easy: '파일 하나에 여러 굵기가 든 가변 글꼴을 등록할 때, 낼 수 있는 굵기의 처음과 끝을 적어요. 그러면 450 같은 중간 굵기도 그대로 나와요.',
    pro: '여기의 font-weight 는 글자를 굵게 하는 값이 아니라 이 파일이 무엇을 낼 수 있는지 알리는 말이에요. 가변 글꼴인데 400 하나만 적으면 그 모양에 묶여서, 700 을 달라고 하면 획을 덧칠해 흉내 내요. 거꾸로 굵기가 하나뿐인 파일에 100 900 을 적으면 다 된다고 믿어서 700 도 얇게 나와요. 아예 안 적으면 지금 브라우저들은 파일에서 범위를 읽지만, 400 하나로 아는 옛 브라우저도 있어서 적어 두는 편이 든든해요.',
    tips: ['범위는 글꼴이 정말 가진 만큼만 적어요. 300 700 이라고 적으면 100 을 달라고 해도 300 으로 나와요.', '넓은 꼴이 있는 가변 글꼴은 font-stretch: 75% 125% 처럼 폭의 범위도 적어요.', '굵기를 둘만 쓴다면 굵기마다 나뉜 파일 둘이 가변 글꼴 하나보다 가벼울 때도 있어요. 크기를 견줘 봐요.'],
    code: `@font-face {
  font-family: "여행 가변";
  font-weight: 100 900;
  src: url("trip.woff2") format("woff2");
}

/* 파일 대신 기기의 글꼴로 견줘 봐요 */
p {
  margin: 0;
  font-family: system-ui;
  font-size: 26px;
}
.w100 { font-weight: 100; }
.w300 { font-weight: 300; }
.w450 { font-weight: 450; }
.w700 { font-weight: 700; }
.w900 { font-weight: 900; }`,
    html: `<p class="w100">Jeju 100</p>
<p class="w300">Jeju 300</p>
<p class="w450">Jeju 450</p>
<p class="w700">Jeju 700</p>
<p class="w900">Jeju 900</p>
기기의 글꼴이 가변이면 다섯 줄이 모두 달라요.`,
    see: ['font-weight', 'font-variation-settings', 'at-font-face', 'why-font-weight', 'font-synthesis', 'at-font-src'],
    kw: '가변 폰트 variable font 베리어블 굵기 안먹힘 볼드 안됨 wght 중간 굵기 font-weight 범위',
    mdn: 'Web/CSS/@font-face/font-weight',
  },
  {
    id: 'at-font-woff2', name: 'WOFF2', ko: '웹 글꼴 파일 형식', cat: 'at', lv: 2, kind: 'at',
    easy: '웹에서 쓰려고 꽉 눌러 담은 글꼴 파일이에요. 담긴 글자는 TTF 와 같고 크기만 훨씬 작아요. 지금은 이것 하나만 있으면 돼요.',
    pro: 'TTF 와 OTF 는 컴퓨터에 까는 글꼴이라 줄이지 않은 채예요. WOFF 는 zip 과 같은 방법으로, WOFF2 는 글꼴에 맞춘 손질과 Brotli 로 더 작게 줄여요. 예시의 막대는 이 사이트가 쓰는 한글 글꼴 한 굵기의 파일들을 잰 거예요. WOFF2 는 2016년에 나온 사파리 10 부터 모두 읽어요. 옛 코드의 EOT 는 인터넷 익스플로러만 쓰던 것이라 이제 필요 없어요.',
    tips: ['이미 줄어든 파일이라 서버에서 gzip 으로 또 줄여도 거의 그대로예요.', '한글 글꼴은 WOFF2 여도 커요. 쓰는 글자만 남기거나 unicode-range 로 나눠 받아요.', '받은 글꼴을 다른 형식으로 바꿔도 되는지는 글꼴의 사용 조건에서 먼저 확인해요.'],
    code: `@font-face {
  font-family: "여행 글꼴";
  src: url("trip.woff2") format("woff2");
  font-display: swap;
}

.bar {
  display: inline-block;
  height: 20px;
  margin-right: 8px;
  background: #dbe1ff;
  vertical-align: middle;
}
.ttf { width: 150px; }
.woff { width: 61px; }
.woff2 {
  width: 42px;
  background: #ffd65a;
}`,
    html: `<div><i class="bar ttf"></i>TTF 2.73MB</div>
<div><i class="bar woff"></i>WOFF 1.12MB</div>
<div><i class="bar woff2"></i>WOFF2 0.77MB</div>
<p>같은 한글 글꼴을 담은 파일의 크기</p>`,
    see: ['at-font-src', 'at-font-face', 'unicode-range', 'font-display', 'at-supports-font-tech'],
    kw: 'woff ttf otf eot 차이 폰트 용량 줄이기 폰트 변환 확장자 웹폰트 형식 느린 폰트',
    mdn: 'Web/CSS/Guides/Fonts/WOFF',
  },
  {
    id: 'at-font-color', name: '색 글꼴 · COLRv1', ko: '색이 든 글꼴', cat: 'at', lv: 3, kind: 'at',
    easy: '글자 하나에 여러 색이 미리 칠해진 글꼴이에요. 그림문자나 화려한 제목에 써요. 만든 방식이 여럿이라 브라우저마다 그릴 수 있는 것이 달라요.',
    pro: 'COLRv0 은 한 가지 색으로 칠한 모양을 겹쳐요. COLRv1 은 그라디언트와 섞기까지 돼요. SVG 방식은 글자마다 SVG 그림을 넣어요. COLRv0 은 세 브라우저가 모두 그려요. COLRv1 은 크롬 98, 파이어폭스 107부터이고 사파리는 아직이에요. SVG 방식은 거꾸로 사파리와 파이어폭스만 그려요. src 에 tech( ) 를 적으면 그릴 수 있는 파일을 골라 받아요.',
    tips: ['color 를 바꿔도 글꼴에 정해진 색은 그대로예요. 색은 font-palette 로 바꿔요.', '세 브라우저에서 모두 보이게 하려면 COLRv0 이나 색 없는 꼴을 마지막 파일로 적어 둬요.', '글자를 그라디언트로 칠하기만 할 거면 background-clip: text 로 충분해요.'],
    code: `@font-face {
  font-family: "색 글꼴";
  src:
    url("v1.woff2") tech(color-COLRv1),
    url("v0.woff2") tech(color-COLRv0);
}

/* 색 글꼴의 모습을 흉내 내요 */
b { font-size: 44px; }
.v0 {
  color: #3451c6;
  text-shadow: 4px 4px #ffd65a;
}
.v1 {
  color: transparent;
  background: linear-gradient(90deg, #3451c6, #b3400a, #ffd65a);
  background-clip: text;
}

@supports font-tech(color-COLRv1) {
  .yes { background: #ffd65a; }
}`,
    html: `<div><b class="v0">Jeju</b> COLRv0: 납작한 색</div>
<div><b class="v1">Jeju</b> COLRv1: 번지는 색</div>
<p class="yes">COLRv1 을 그릴 줄 알면 노래져요.</p>`,
    see: ['font-palette', 'at-font-palette-values', 'at-supports-font-tech', 'at-font-src', 'background-clip', 'font-variant-emoji'],
    kw: '컬러 폰트 color font 이모지 글꼴 COLR CPAL SVG 폰트 그라데이션 글꼴 색깔 폰트 sbix',
    mdn: 'Web/CSS/@font-face/src',
  },
  {
    id: 'at-page-margin', name: '@top-center · @bottom-right …', ko: '종이 여백의 머리글', cat: 'at', lv: 3, kind: 'at',
    easy: '@page 안에 적어서 종이의 여백에 글을 넣어요. 쪽마다 위에는 제목, 아래에는 쪽 번호가 저절로 찍혀요.',
    pro: '자리는 열여섯이에요. 위와 아래에 left, center, right 셋씩, 왼쪽과 오른쪽에 top, middle, bottom 셋씩, 모서리에 -corner 가 붙은 넷이 있어요. content 를 적은 자리만 생겨요. 여기에는 요소를 못 넣고 글, counter(page), counter(pages), 그림만 넣어요. 글자색, 크기, 테두리는 바꿀 수 있어요. 크롬과 엣지 131부터이고, 사파리와 파이어폭스는 아직 몰라요.',
    tips: ['표지에는 @page :first 안에서 content: none 으로 빼요.', '인쇄 창의 ‘머리글과 바닥글’ 은 브라우저가 넣는 날짜와 주소예요. 이 규칙으로 적은 글과는 따로예요.', '사파리와 파이어폭스에서는 빈 여백이 돼요. 꼭 있어야 하는 말은 본문에도 적어요.'],
    code: `@page {
  margin: 20mm;
  @top-center { content: "여행 기록"; }
  @bottom-right {
    content: counter(page);
  }
}
@page :first {
  @top-center { content: none; }
}

.paper {
  display: grid;
  grid-template: 28px 100px 28px / 1fr 1fr 1fr;
  width: 230px;
  border: 1px solid #8b93a7;
  font-size: 11px;
  text-align: center;
}
.body {
  grid-column: 1 / -1;
  background: #dbe1ff;
}
.on { background: #ffd65a; }`,
    html: `<div class="paper">
  <span>top-left</span>
  <span class="on">top-center</span>
  <span>top-right</span>
  <div class="body">본문</div>
  <span>bottom-left</span>
  <span>bottom-center</span>
  <span class="on">bottom-right</span>
</div>
<button onclick="print()">인쇄 미리보기</button>`,
    see: ['at-page', 'at-page-size', 'page-pseudo', 'fn-counter', 'mq-print', 'js:window-print'],
    kw: '쪽번호 페이지 번호 넣기 머리말 꼬리말 헤더 푸터 인쇄 PDF 여백 글자 bottom-center',
    mdn: 'Web/CSS/@page',
  },
  {
    id: 'at-page-orientation', name: '@page { page-orientation: … }', ko: '쪽 돌려서 보여 주기', cat: 'at', lv: 3, kind: 'at',
    easy: '다 짜 놓은 쪽을 통째로 왼쪽이나 오른쪽으로 돌려요. 눕혀 그린 넓은 표가 든 쪽을 PDF 에서 바로 읽히게 세울 때 써요.',
    pro: '값은 upright, rotate-left, rotate-right 예요. size 의 landscape 는 종이를 눕혀 놓고 글을 새로 흘려요. page-orientation 은 배치를 끝낸 쪽을 돌리기만 해서 줄바꿈이 바뀌지 않아요. 한 쪽만 돌리려면 @page wide 처럼 이름을 짓고, 요소에 page: wide 를 줘요. 크롬 85와 파이어폭스 122부터 되고, 사파리는 아직 몰라요.',
    tips: ['화면에서는 달라지는 것이 없어요. PDF 로 저장해서 확인해요.', '글을 세로쓰기로 짠 쪽이나 90도 돌려 그린 표에 써요. 보통 글에 쓰면 글이 누워 버려요.'],
    code: `@page wide {
  page-orientation: rotate-left;
}
.table { page: wide; }

.papers {
  display: flex;
  gap: 32px;
}
.paper {
  width: 64px;
  height: 84px;
  border: 2px solid #3451c6;
  background: #dbe1ff;
  font-size: 12px;
  text-align: center;
}
.left { transform: rotate(-90deg); }
.right { transform: rotate(90deg); }`,
    html: `<div class="papers">
  <div class="paper">▲<br>upright</div>
  <div class="paper left">▲<br>rotate-<br>left</div>
  <div class="paper right">▲<br>rotate-<br>right</div>
</div>
<p>같은 쪽을 PDF 에서 볼 때의 방향이에요.</p>`,
    see: ['at-page', 'at-page-size', 'mq-print', 'writing-mode', 'idea-print'],
    kw: '인쇄 가로 세로 섞기 한 페이지만 가로 PDF 회전 표 눕히기 landscape 돌리기',
    mdn: 'Web/CSS/@page/page-orientation',
  },
  {
    id: 'at-property-syntax', name: "@property { syntax: '…' }", ko: '변수에 담을 값의 꼴', cat: 'at', lv: 3, kind: 'at', since: 2024,
    easy: '변수에 어떤 값만 담을 수 있는지 정해요. 색이라고 적어 두면 길이를 넣어도 받지 않고, 물려받은 값이나 초깃값을 써요.',
    pro: '<color>, <length>, <percentage>, <number>, <angle>, <time>, <image> 같은 꼴을 써요. | 로 이으면 여럿 가운데 하나이고, small | large 처럼 낱말을 그대로 적어도 돼요. 뒤에 + 를 붙이면 빈칸으로, # 을 붙이면 쉼표로 나눈 목록을 받아요. * 는 무엇이든 받지만 중간값을 셈하지 못해요. initial-value 도 이 꼴에 맞아야 하고, 2em 처럼 글자 크기에 기대는 값은 안 돼요.',
    tips: ['syntax 는 따옴표로 감싸요. 따옴표가 없으면 규칙 전체가 버려져서 보통 변수처럼 움직여요.', '0% 에서 200px 로 부드럽게 이으려면 <length-percentage> 로 적어요. | 로 나눠 적은 꼴끼리는 중간에서 툭 바뀌어요.', '틀린 값을 넣어도 콘솔에는 경고가 없어요. 색이 초깃값으로 나오면 넣은 값의 꼴부터 봐요.'],
    code: `@property --wide {
  syntax: "<length> | <percentage>";
  inherits: false;
  initial-value: 60px;
}
@property --tone {
  syntax: "<color>";
  inherits: false;
  initial-value: #dbe1ff;
}

p {
  width: var(--wide);
  padding: 8px 0;
  background: var(--tone);
  white-space: nowrap;
}

.right {
  --wide: 90%;
  --tone: #ffd65a;
}
.wrong {
  --wide: 넓게;
  --tone: 18px;
}`,
    html: `<p class="right">90% 와 #ffd65a: 꼴이 맞아요</p>
<p class="wrong">넓게 와 18px: 안 받고 초깃값으로</p>
<p>아무것도 안 넣음: 초깃값</p>`,
    see: ['at-property', 'at-property-inherits', 'vs-property-var', 'idea-custom-property', 'at-function'],
    kw: 'syntax 종류 타입 length color percentage 변수 타입 정하기 등록 안됨 안먹힘 따옴표 목록',
    mdn: 'Web/CSS/@property/syntax',
  },
  {
    id: 'at-property-inherits', name: '@property { inherits: … }', ko: '변수 물려주기 정하기', cat: 'at', lv: 3, kind: 'at', since: 2024,
    easy: '변수의 값을 안쪽 요소에게 물려줄지 정해요. false 로 두면 적은 그 요소에서만 쓰이고, 안쪽은 초깃값에서 다시 시작해요.',
    pro: '보통 변수는 늘 물려줘요. 그래서 바깥 카드에 준 여백 값이 그 안에 넣은 카드까지 새어 들어가요. inherits: false 로 등록하면 이런 일이 없어요. inherits 는 꼭 적어야 하고, 빼먹으면 규칙 전체가 버려져요. 색 테마처럼 아래로 내려보낼 값은 true, 상자 하나의 각도나 여백은 false 가 어울려요.',
    tips: ['false 인 변수를 :root 에 적으면 html 에서만 쓰이고 나머지는 모두 초깃값이에요. 테마 값이 안 먹으면 여기부터 봐요.', '::before 같은 가상 요소도 안쪽으로 쳐요. false 면 그 요소의 값을 못 받으니 inherit 을 적어 줘요.', '자주 바뀌는 값은 false 로 두면 안쪽을 다시 셈할 일이 줄어 움직임이 가벼워져요.'],
    code: `@property --only-me {
  inherits: false;
  syntax: "<color>";
  initial-value: white;
}
@property --family {
  inherits: true;
  syntax: "<color>";
  initial-value: white;
}

div {
  width: fit-content;
  margin: 6px;
  padding: 10px;
  border: 2px solid #3451c6;
}
.a, .a div { background: var(--family); }
.b, .b div { background: var(--only-me); }

.a { --family: #ffd65a; }
.b { --only-me: #ffd65a; }`,
    html: `<div class="a">
  inherits: true
  <div>안쪽도 노란색을 받아요</div>
</div>
<div class="b">
  inherits: false
  <div>안쪽은 초깃값 흰색이에요</div>
</div>`,
    see: ['at-property', 'at-property-syntax', 'why-var-scope', 'val-inherit', 'idea-custom-property', 'vs-property-var'],
    kw: '변수 상속 끊기 자식에게 안 물려주기 새어 나감 범위 inherit false 중첩 컴포넌트',
    mdn: 'Web/CSS/@property/inherits',
  },
  {
    id: 'at-supports-font-tech', name: '@supports font-tech(…)', ko: '글꼴 기능 묻기', cat: 'at', lv: 3, kind: 'at', since: 2023,
    easy: '브라우저가 어떤 글꼴 파일을 읽고 어떤 글꼴 기술을 그릴 줄 아는지 물어요. 가변 글꼴이나 색 글꼴을 쓸 수 있을 때만 그에 맞춘 꾸밈을 넣어요.',
    pro: 'font-format( ) 은 파일의 종류를, font-tech( ) 는 그 안에 든 기술을 물어요. 괄호에는 src 의 format( ) 과 tech( ) 에 적는 낱말을 하나만, 따옴표 없이 적어요. 어느 파일을 받을지 고르는 일은 src 가 알아서 해요. 이 조건은 글꼴에 따라 크기나 색 같은 다른 꾸밈까지 바꿔야 할 때 써요.',
    tips: ['font-format("woff2") 처럼 따옴표를 붙이면 늘 거짓이에요. src 의 format( ) 은 따옴표를 붙여도 돼서 헷갈리기 쉬워요.', '글꼴을 다 받았는지는 알 수 없어요. 그것은 JS 의 document.fonts 로 봐요.'],
    code: `@supports font-tech(variations) {
  .variable { background: #ffd65a; }
}
@supports font-tech(color-COLRv1) {
  .colr { background: #ffd65a; }
}
@supports font-tech(color-SVG) {
  .svg { background: #ffd65a; }
}
@supports font-format(woff2) {
  .woff2 { background: #ffd65a; }
}
@supports font-format(embedded-opentype) {
  .eot { background: #ffd65a; }
}

li {
  width: 210px;
  margin-bottom: 4px;
  padding: 4px 10px;
  border: 1px solid #c9d0e4;
}`,
    html: `<ul>
  <li class="variable">가변 글꼴</li>
  <li class="colr">색 글꼴 COLRv1</li>
  <li class="svg">색 글꼴 SVG</li>
  <li class="woff2">WOFF2 파일</li>
  <li class="eot">EOT 파일 (옛것)</li>
</ul>
이 브라우저가 아는 것이 노래져요.`,
    see: ['at-supports', 'at-font-src', 'at-font-color', 'at-font-woff2', 'at-supports-at-rule', 'at-supports-selector'],
    kw: 'font-format 가변 폰트 지원 확인 컬러 폰트 지원 woff2 지원 여부 variations COLRv1',
    mdn: 'Web/CSS/@supports',
  },
  {
    id: 'at-supports-at-rule', name: '@supports at-rule(…)', ko: '@규칙을 아는지 묻기', cat: 'at', lv: 3, kind: 'at', since: 2026,
    easy: '브라우저가 @scope 나 @function 같은 @규칙을 아는지 물어요. 속성과 값을 묻는 @supports 로는 알 수 없던 것이에요.',
    pro: '괄호에 @ 를 붙인 이름만 적어요. 이름을 아는지만 답하고, 그 안의 새 문법까지 되는지는 알려 주지 않아요. @charset 은 진짜 @규칙이 아니라서 늘 거짓이에요. 크롬 148(2026년 5월), 파이어폭스 157(9월), 사파리 27.3(12월)부터 돼요. 이 물음 자체를 모르는 브라우저는 @규칙을 알아도 거짓으로 답해요.',
    tips: ['거짓이라고 그 @규칙을 모른다고 믿지 않아요. 조건이 맞을 때 덧붙이는 쪽으로만 써요.', '모르는 @규칙은 어차피 통째로 버려져요. 규칙 밖의 다른 꾸밈까지 함께 바꿔야 할 때만 물으면 돼요.'],
    code: `@supports at-rule(@function) {
  .function { background: #ffd65a; }
}
@supports at-rule(@scope) {
  .scope { background: #ffd65a; }
}
@supports at-rule(@sunny) {
  .sunny { background: #ffd65a; }
}

code {
  display: block;
  width: 200px;
  margin-bottom: 6px;
  padding: 8px 12px;
  border-left: 6px solid #3451c6;
  background: #eef0ff;
}`,
    html: `<code class="function">@function</code>
<code class="scope">@scope</code>
<code class="sunny">@sunny (없는 규칙)</code>
이 브라우저가 아는 @규칙이 노래져요.`,
    see: ['at-supports', 'at-supports-selector', 'at-supports-not', 'at-function', 'at-scope'],
    kw: '앳룰 지원 확인 @container 되는지 @layer 지원 여부 기능 감지 feature query',
    mdn: 'Web/CSS/@supports',
  },
  {
    id: 'at-keyframes-percent', name: '@keyframes { 0%, 50% { … } }', ko: '한 모습에 자리 여럿', cat: 'at', lv: 2, kind: 'at',
    easy: '퍼센트를 쉼표로 묶어 같은 모습을 여러 자리에 둬요. 이어진 두 자리에 같은 모습을 두면 그동안 멈춰 있어서, 역마다 쉬는 버스 같은 움직임이 돼요.',
    pro: '퍼센트는 animation-duration 에 대한 비율이에요. 4초짜리의 0%, 25% 는 처음 1초 동안 그대로라는 뜻이에요. 적은 차례는 상관없이 작은 수부터 이어요. 같은 퍼센트를 두 번 적으면 속성을 합치고, 겹친 속성은 나중 것을 써요. 0% 보다 작거나 100% 보다 큰 자리는 버려져요. 속도 곡선은 전체가 아니라 자리와 자리 사이마다 새로 걸려요.',
    tips: ['0 처럼 % 를 빼면 그 묶음이 통째로 버려져요. from 과 to 를 섞어 from, 50% 로 적는 것은 돼요.', '되풀이 사이에 쉬는 시간은 animation-delay 로 안 돼요. 80%, 100% 를 같은 모습으로 두어 만들어요.'],
    code: `@keyframes bus {
  0%, 25% { left: 0; }
  45%, 65% { left: 90px; }
  85%, 100% { left: 180px; }
}

.road {
  position: relative;
  display: flex;
  justify-content: space-between;
  width: 220px;
  padding-top: 32px;
  border-bottom: 3px solid #8b93a7;
}

.bus {
  position: absolute;
  top: 0;
  width: 40px;
  height: 24px;
  background: #ffd65a;
  animation: bus 4s infinite;
}

@media (prefers-reduced-motion: reduce) {
  .bus { animation: none; }
}`,
    html: `<div class="road">
  <div class="bus"></div>
  <span>서울</span>
  <span>전주</span>
  <span>부산</span>
</div>`,
    see: ['at-keyframes', 'animation-duration', 'animation-timing-function', 'animation-delay', 'at-keyframes-range', 'make-tada'],
    kw: '키프레임 퍼센트 여러개 중간에 멈추기 쉬었다 반복 애니메이션 사이 쉬는 시간 동시에 쉼표',
    mdn: 'Web/CSS/@keyframes',
  },
  {
    id: 'at-keyframes-range', name: '@keyframes { entry 0% · exit 100% }', ko: '구간 이름으로 단계', cat: 'at', lv: 3, kind: 'at',
    easy: '스크롤에 맞춘 움직임에서 ‘들어올 때’ 와 ‘나갈 때’ 를 이름으로 적어요. 규칙 하나에 나타나는 모습과 사라지는 모습을 함께 담아요.',
    pro: 'entry 는 요소가 들어오는 동안, exit 는 나가는 동안, cover 는 지나가는 내내예요. animation-range 를 쓰면 한 구간에만 걸리지만, 단계에 바로 적으면 여러 구간을 한 번에 다뤄요. animation-timeline: view( ) 나 view-timeline 의 이름이 있어야 뜻이 있고, 시간으로 움직일 때는 이 단계들이 쓰이지 않아요. 크롬 115, 사파리 26, 파이어폭스 159부터 돼요.',
    tips: ['animation 단축 속성이 animation-timeline 을 되돌려요. 단축 속성을 먼저, animation-timeline 을 뒤에 적어요.', '모르는 브라우저에서도 글이 보이게, 투명한 모습은 단계 안에만 적고 요소에는 적지 않아요.', '들어오는 모습만 필요하면 보통 단계에 animation-range: entry 로 충분해요.'],
    code: `@keyframes pass {
  entry 0% { opacity: 0; }
  entry 100% { opacity: 1; }
  exit 0% { opacity: 1; }
  exit 100% { opacity: 0; }
}

.scroll {
  width: 200px;
  height: 160px;
  overflow-y: scroll;
  border: 2px solid #3451c6;
}

.city {
  margin: 12px;
  padding: 20px;
  background: #ffd65a;
}

@media (prefers-reduced-motion: no-preference) {
  .city {
    animation: pass linear both;
    animation-timeline: view();
  }
}`,
    html: `<div class="scroll">
  <div class="city">서울</div>
  <div class="city">부산</div>
  <div class="city">제주</div>
  <div class="city">강릉</div>
  <div class="city">전주</div>
</div>
상자를 굴려 보세요.`,
    see: ['animation-range', 'animation-timeline', 'at-keyframes', 'at-keyframes-percent', 'animation-fill-mode'],
    kw: '스크롤 애니메이션 나타나기 사라지기 view cover contain 들어올때 나갈때 스크롤 등장',
    mdn: 'Web/CSS/@keyframes',
  },
  {
    id: 'at-layer-order', name: '@layer base, theme;', ko: '계층 차례 먼저 적기', cat: 'at', lv: 3, kind: 'at', since: 2022,
    easy: '계층의 이름만 쉼표로 이어 한 줄로 적어요. 내용은 없고 차례만 정하는 줄이에요. 뒤에 적은 계층이 이기니, 아래에서 어떤 차례로 채워도 결과가 같아요.',
    pro: '계층의 차례는 이름이 처음 나온 때에 굳어요. 이 줄이 없으면 먼저 읽힌 파일이 앞 계층이 돼서, 파일을 합치는 차례만 바뀌어도 이기는 쪽이 달라져요. 한번 굳은 차례는 나중에 다른 줄로 뒤집지 못해요. 계층 안의 계층도 @layer theme.light, theme.dark; 처럼 점으로 이어 정해요. @import 보다 앞에 둘 수 있는 몇 안 되는 줄이에요.',
    tips: ['맨 먼저 읽히는 CSS 의 맨 위에 둬요. 다른 파일이 먼저 계층을 열면 이 줄은 늦어요.', '끝에 쌍반점을 빼먹으면 뒤의 규칙까지 휩쓸려 버려져요.'],
    code: `@layer base, theme;

/* theme 을 먼저 채워도 뒤 계층이라 이겨요 */
@layer theme {
  .one { background: #ffd65a; }
}
@layer base {
  .one { background: #dbe1ff; }
}

/* 차례를 안 적으면 나중에 나온 쪽이 이겨요 */
@layer theme2 {
  .two { background: #ffd65a; }
}
@layer base2 {
  .two { background: #dbe1ff; }
}

div {
  margin-bottom: 8px;
  padding: 12px;
}`,
    html: `<div class="one">차례를 적음: theme 의 노랑</div>
<div class="two">안 적음: 나중에 나온 base2 의 파랑</div>`,
    see: ['at-layer', 'idea-cascade-layers', 'at-import-layer', 'val-revert-layer', 'idea-cascade'],
    kw: '레이어 순서 우선순위 계층 순서 바꾸기 layer 안먹힘 덮어쓰기 reset base components utilities',
    mdn: 'Web/CSS/@layer',
  },
  {
    id: 'at-import-layer', name: '@import … layer() supports()', ko: '조건 달아 불러오기', cat: 'at', lv: 3, kind: 'at', since: 2024,
    easy: 'CSS 파일을 불러오면서 어느 계층에 넣을지, 어떤 기능을 알 때만 쓸지를 함께 적어요. 남이 만든 CSS 를 앞 계층에 넣으면 !important 가 없는 한 내 꾸밈이 이겨요.',
    pro: '차례가 정해져 있어요. 주소, layer, supports( ), 화면 조건이에요. supports( ) 를 layer 앞에 적으면 파일을 받고도 꾸밈이 쓰이지 않아요. 괄호 없이 layer 만 적으면 이름 없는 계층에 들어가요. supports( ) 의 조건이 안 맞으면 꾸밈이 쓰이지 않고, 크롬은 파일도 받지 않아요. layer 는 2022년, supports( ) 는 2024년부터 세 브라우저에서 돼요. 이 문법을 모르는 옛 브라우저는 그 파일의 꾸밈을 쓰지 않아요.',
    tips: ['불러온 파일 안의 !important 는 계층에 넣으면 오히려 세져요. 계층 밖의 !important 로도 못 이겨요.', '이미 @layer 로 계층을 연 뒤에는 @import 를 못 적어요. 앞에 둘 수 있는 것은 차례만 적은 @layer 줄이에요.'],
    code: `@import url("style.css")
  layer(vendor)
  supports(display: grid)
  screen;

/* style.css 의 .file 은 파랑이에요.
  계층 밖에 적은 이 규칙이 이겨요 */
.mine { color: #b3400a; }

p {
  padding: 12px;
  background: #eef0ff;
}`,
    html: `<p class="file">style.css 의 꾸밈: 굵은 파랑</p>
<p class="file mine">
  색은 내 주황, 굵기는 style.css 의 것
</p>`,
    see: ['at-import', 'at-layer', 'at-layer-order', 'at-supports', 'idea-cascade-layers', 'html:link'],
    kw: '임포트 레이어 부트스트랩 덮어쓰기 라이브러리 css 우선순위 외부 css 이기기 조건부 불러오기',
    mdn: 'Web/CSS/@import',
  },
  {
    id: 'at-view-transition-types', name: '@view-transition { types: … }', ko: '화면 전환에 이름표', cat: 'at', lv: 3, kind: 'at', since: 2026,
    easy: '페이지를 옮기는 전환에 이름표를 붙여요. 그 이름표가 있을 때만 쓰는 움직임을 따로 적어서, 어떤 페이지는 옆으로 밀고 어떤 페이지는 서서히 바뀌게 해요.',
    pro: '이름은 여럿을 빈칸으로 나눠 적고, 고를 때는 :active-view-transition-type(이름) 을 써요. 이름표는 두 페이지가 나눠 갖지 않아요. 떠나는 페이지와 도착한 페이지가 저마다 자기 CSS 에 적은 것을 써요. ‘다음’ 과 ‘이전’ 처럼 그때그때 달라지면 JS 의 pageswap 과 pagereveal 이벤트에서 viewTransition.types.add( ) 로 붙여요. 파이어폭스는 162(2026년 12월)부터 돼요.',
    tips: ['움직임을 그리는 것은 도착한 페이지예요. ::view-transition-old 와 -new 의 꾸밈은 도착할 페이지의 CSS 에 있어야 해요.', '한 페이지 안의 전환에는 쓰이지 않아요. 그때는 startViewTransition({ update, types }) 로 붙여요.'],
    code: `@view-transition {
  navigation: auto;
  types: slide;
}

html:active-view-transition-type(slide) {
  &::view-transition-old(root) {
    animation-name: leave;
  }
}
@keyframes leave {
  to { translate: -100%; }
}

/* 밀려나는 모습을 그림으로 흉내 내요 */
.screen {
  display: flex;
  gap: 8px;
  width: 200px;
  overflow: hidden;
  border: 3px solid #1f2a5c;
}
.old, .new { flex: 0 0 200px; }
.old {
  margin-left: -90px;
  text-align: right;
}
.new { background: #ffd65a; }`,
    html: `<div class="screen">
  <div class="old">서울<br>떠나는 페이지</div>
  <div class="new">부산<br>오는 페이지</div>
</div>
<p>페이지를 옮길 때만 움직여서 여기서는 그림으로 봐요.</p>`,
    see: ['at-view-transition', 'active-view-transition', 'view-transition-pseudo', 'view-transition-class', 'idea-view-transition'],
    kw: '페이지 전환 방향 다음 이전 슬라이드 pageswap pagereveal 뷰 트랜지션 타입 mpa',
    mdn: 'Web/CSS/@view-transition',
  },
  {
    id: 'at-scope-limit', name: '@scope (…) to (…)', ko: '범위에서 안쪽 빼기', cat: 'at', lv: 3, kind: 'at', since: 2026,
    easy: '어디서부터 어디까지 꾸밀지 정해요. to 뒤에 적은 요소부터 안쪽은 건드리지 않아서, 카드의 링크만 꾸미고 그 안에 끼운 다른 부품의 링크는 그대로 둬요.',
    pro: '가운데가 빈 도넛 같은 범위예요. to 에 적은 요소는 그 자신도 빠져요. 그 요소까지는 넣고 안쪽만 빼려면 to (.slot > *) 처럼 적어요. to 안의 선택자에는 :scope 를 쓸 수 있어서, to (:scope > .slot) 는 바로 아래의 .slot 에서만 끊어요. 고르는 일만 막고 상속은 못 막아요. 뿌리에 준 color 는 뺀 곳까지 물려져요.',
    tips: ['뺀 곳의 글자색까지 바뀌었다면 상속 때문이에요. 색은 뿌리가 아니라 p 나 a 에 바로 적어요.', '.card p:not(.slot p) 로도 비슷하게 되지만 명시도가 올라가요. @scope 는 p 하나의 명시도 그대로예요.'],
    code: `@scope (.card) to (.slot) {
  p { background: #ffd65a; }
}

.card, .slot {
  padding: 10px;
  border: 2px solid #3451c6;
}
.slot { border: 2px dashed #8b93a7; }

p {
  margin: 0 0 8px;
  padding: 4px 8px;
}`,
    html: `<div class="card">
  <p>카드의 글: 범위 안</p>
  <div class="slot">
    <p>끼운 부품의 글: 범위 밖</p>
  </div>
  <p>카드의 글: 다시 범위 안</p>
</div>`,
    see: ['at-scope', 'scope', 'pick-not-nested', 'nesting', 'idea-specificity', 'idea-inheritance'],
    kw: '도넛 스코프 donut scope 안쪽 제외 특정 요소 빼고 자식 컴포넌트 스타일 안 새게 범위 제한',
    mdn: 'Web/CSS/@scope',
  },
] satisfies CssEntry[]

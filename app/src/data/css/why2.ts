// 왜 안 되지? (놓기 · 크기 · 겹침 · 스크롤): bad 는 안 되는 CSS, code 는 고친 CSS 예요. html 은 둘이 같이 써요.
import type { CssEntry } from '../../types'

/** 카드는 굴러가지 않아서, 스크롤이 있어야 보이는 것은 창 하나를 그려 흉내 내요. 창 밖으로 나간 것은 옅게 그려요 */
const WIN = `.win { position: relative; box-sizing: border-box; border: 3px solid #15181d; border-radius: 10px; background: #fff; font-size: 14px; line-height: 1.4; }
.win * { position: absolute; box-sizing: border-box; font-style: normal; }
.bar { border-radius: 4px; background: #8b93a1; }`

export default [
  {
    id: 'why-margin-collapse', name: '위아래 여백이 모자라요', ko: '큰 여백 하나만 남음', cat: 'why', lv: 2, kind: 'why',
    easy: '위 상자의 아래 여백과 아래 상자의 위 여백은 더해지지 않아요. 24px 씩 줬다면 사이는 48px 이 아니라 24px 이에요. 부모를 display: grid 로 바꾸면 둘 다 살아나요.',
    pro: '보통 흐름에서 위아래로 쌓인 블록끼리 일어나는 마진 겹침이에요. 문단마다 위아래 여백을 줘도 사이가 두 배로 벌어지지 않게 하려고 만든 규칙이에요. 플렉스와 그리드의 아이템은 겹치지 않아서 적은 만큼 더해져요. 처음부터 부모의 gap 으로 사이를 정하거나, margin 을 한쪽으로만 주면 셈할 일이 없어요.',
    tips: ['거꾸로, 부모를 그리드로 바꾼 뒤 사이가 두 배가 됐다면 그동안 겹쳐 있던 여백이 따로 세어진 거예요.', '양옆 여백은 겹치지 않아요. 나란히 놓은 상자의 좌우 margin 은 둘 다 남아요.'],
    html: `<div class="week">
  <div class="today">오늘 맑음</div>
  <div class="next">내일 비</div>
</div>`,
    bad: `.week {
  width: 160px;
  background: #ffd65a;
}
.week div {
  padding: 14px 16px;
  background: #3451c6;
  color: #fff;
}
.today { margin-bottom: 24px; }
.next { margin-top: 24px; }`,
    code: `.week {
  display: grid;
  width: 160px;
  background: #ffd65a;
}
.week div {
  padding: 14px 16px;
  background: #3451c6;
  color: #fff;
}
.today { margin-bottom: 24px; }
.next { margin-top: 24px; }`,
    see: ['idea-margin-collapse', 'vs-gap-margin', 'why-margin-escape', 'gap', 'margin'],
    kw: 'margin안먹힘 여백안더해짐 margin겹쳐요 마진겹침 마진상쇄 마진병합 간격이상함 위아래간격 위아래여백 collapse',
  },
  {
    id: 'why-margin-escape', name: '부모까지 같이 내려가요', ko: '밖으로 샌 위 여백', cat: 'why', lv: 2, kind: 'why',
    easy: '제목에 위 여백을 줬는데 제목은 부모에 붙어 있고, 색칠한 부모가 통째로 내려앉아요. 여백이 부모 밖으로 새어 나간 거예요. 부모에 display: flow-root 를 주면 안에 갇혀요.',
    pro: '부모의 위 여백과 첫 자식의 위 여백이 맞닿으면 하나로 겹쳐서 부모 바깥에 생겨요. 사이에 테두리나 padding 이 1px 이라도 있으면 맞닿지 않아서 새지 않아요. flow-root 는 부모를 새 블록 서식 맥락으로 만들어 겹침을 끊어요. 높이를 안 정한 부모와 마지막 자식의 아래 여백도 똑같이 새요.',
    tips: ['페이지 맨 위에 흰 틈이 생겼으면 첫 상자 안의 h1 이나 p 부터 봐요. 적은 적이 없어도 브라우저가 위아래 여백을 줘 놨어요.', 'overflow: hidden 으로도 막히지만 상자 밖으로 나온 그림자와 말풍선까지 잘려요.'],
    html: `<header>나의 여행 기록</header>
<section>
  <h2>제주</h2>
</section>`,
    bad: `header {
  padding: 8px 12px;
  background: #3451c6;
  color: #fff;
}
section {
  background: #ffd65a;
}
h2 {
  margin: 24px 12px;
}`,
    code: `header {
  padding: 8px 12px;
  background: #3451c6;
  color: #fff;
}
section {
  display: flow-root;
  background: #ffd65a;
}
h2 {
  margin: 24px 12px;
}`,
    w: 240,
    see: ['idea-margin-collapse', 'display-flow-root', 'idea-bfc', 'why-margin-collapse', 'padding'],
    kw: 'margin-top안먹힘 margin-top부모 부모내려감 부모같이내려옴 위에흰틈 위에빈공간 상단여백 여백밖으로 마진상쇄',
  },
  {
    id: 'why-vertical-center', name: '세로 가운데로 안 가요', ko: '부모에 높이가 없음', cat: 'why', lv: 2, kind: 'why',
    easy: 'align-items: center 를 줘도 위에 붙어 있으면, 부모의 키가 내용만큼이라 나눌 자리가 없는 거예요. 부모에 높이를 주면 그제야 가운데로 내려와요.',
    pro: '블록의 너비는 저절로 부모를 꽉 채우지만 높이는 내용만큼만 잡혀요. 그래서 같은 코드인데 가로 가운데는 바로 되고 세로만 안 돼요. 화면 한가운데면 min-height: 100dvh, 정해진 칸이면 height 를 줘요. height: 100% 는 그 위의 부모에도 높이가 있어야 들어요.',
    tips: ['부모에 배경색을 잠깐 칠해 봐요. 색이 글자 높이에서 끝나면 높이가 없는 거예요.', 'flex-direction: column 으로 쌓았으면 세로는 justify-content 가 맡아요. 두 속성을 바꿔 적어 봐요.'],
    html: `<div class="sky">
  <b>제주 18도</b>
</div>`,
    bad: `body {
  margin: 0;
}
.sky {
  display: flex;
  justify-content: center;
  align-items: center;
  background: #bfd7ff;
}
.sky b {
  padding: 14px 24px;
  background: #3451c6;
  color: #fff;
}`,
    code: `body {
  margin: 0;
}
.sky {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100dvh;
  background: #bfd7ff;
}
.sky b {
  padding: 14px 24px;
  background: #3451c6;
  color: #fff;
}`,
    w: 220,
    see: ['align-center', 'idea-center', 'min-height', 'unit-dvh', 'why-height-percent', 'why-vertical-align'],
    kw: '세로가운데안됨 align-items안먹힘 수직정렬안됨 align-items:center안먹힘 세로가운데정렬 세로중앙 수직정렬 수직가운데 위에붙음 flex가운데 높이',
  },
  {
    id: 'why-text-align-block', name: '글만 가운데로 가요', ko: '상자는 안 옮기는 속성', cat: 'why', lv: 2, kind: 'why',
    easy: 'text-align: center 는 글줄에 놓인 것만 옮겨요. 너비를 정한 상자는 글자가 아니라서 왼쪽에 남아요. 상자에 margin: 0 auto 를 주면 같이 가운데로 와요.',
    pro: 'text-align 은 블록 안의 글자, 인라인 요소, inline-block, 그림을 줄 안에서 맞춰요. 블록 상자는 글줄에 놓이지 않고 위아래로 쌓이는 것이라 옮길 대상이 아니에요. 물려받는 속성이라 그 상자 안의 글은 가운데로 가요. 그래서 반만 들은 것처럼 보여요.',
    tips: ['잘 되던 그림이 display: block 을 준 뒤 왼쪽으로 갔다면 같은 까닭이에요. 그림에 margin: 0 auto 를 더해요.', '상자가 여럿이면 부모를 세로 플렉스로 만들고 align-items: center 를 주면 하나씩 margin 을 안 적어도 돼요.'],
    html: `<div class="page">
  오늘의 날씨
  <div class="box">맑음</div>
</div>`,
    bad: `.page {
  width: 170px;
  padding: 14px;
  border: 3px solid #3451c6;
  text-align: center;
}
.box {
  width: 84px;
  padding: 20px 0;
  background: #ffd65a;
}`,
    code: `.page {
  width: 170px;
  padding: 14px;
  border: 3px solid #3451c6;
  text-align: center;
}
.box {
  width: 84px;
  margin: 0 auto;
  padding: 20px 0;
  background: #ffd65a;
}`,
    see: ['text-align', 'text-center', 'margin-auto', 'vs-text-align-margin-auto', 'why-margin-auto', 'idea-center'],
    kw: 'text-align안먹힘 text-align:center안먹힘 div가운데정렬안됨 가운데정렬안됨 div가운데 상자가운데 글자만가운데 중앙정렬 block',
  },
  {
    id: 'why-align-no-room', name: '정렬을 줘도 그대로예요', ko: '남는 자리가 없음', cat: 'why', lv: 2, kind: 'why',
    easy: 'justify-content 는 남는 자리를 나누는 속성이에요. 칸마다 flex: 1 이 있으면 줄이 벌써 꽉 차서 나눌 것이 없어요. flex: 1 을 빼면 적은 대로 움직여요.',
    pro: '남는 자리는 차례대로 나눠 가져요. flex-grow 가 먼저, 그다음이 margin 의 auto, justify-content 는 맨 나중이에요. 앞에서 다 쓰면 뒤에는 0 이 남아요. 아이템에 width: 100% 를 준 때도 같아요. 세로로 쌓은 플렉스라면 상자에 높이가 없어서 자리가 안 남는 일이 많아요.',
    tips: ['하나만 오른쪽 끝으로 보내려면 justify-content 대신 그 아이템에 margin-left: auto 를 줘요.', 'flex: 1 은 칸을 똑같이 나눌 때 써요. 끝으로 몰거나 벌리는 일과는 같이 쓸 수 없어요.'],
    html: `<div class="bar">
  <b>지도</b>
  <b>목록</b>
</div>`,
    bad: `.bar {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 10px;
  background: #ffd65a;
}
.bar b {
  flex: 1;
  padding: 32px 12px;
  background: #3451c6;
  color: #fff;
}`,
    code: `.bar {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 10px;
  background: #ffd65a;
}
.bar b {
  padding: 32px 12px;
  background: #3451c6;
  color: #fff;
}`,
    w: 230,
    see: ['justify-content', 'flex-1', 'flex-grow', 'margin-left-auto', 'why-flex-child'],
    kw: 'justify-content안먹힘 정렬안됨 오른쪽정렬안됨 오른쪽으로안감 space-between flex-end 안움직임 flex:1',
  },
  {
    id: 'why-height-percent', name: '높이가 안 채워져요', ko: '기준 높이가 없음', cat: 'why', lv: 2, kind: 'why',
    easy: 'height: 100% 는 부모 높이의 100% 라는 뜻이에요. 부모에 높이가 없으면 잴 기준이 없어서 내용만큼만 커져요. html 과 body 에도 높이를 이어 주면 화면 끝까지 내려가요.',
    pro: '담는 블록의 높이가 auto 면 height 의 퍼센트도 auto 로 셈해요. 부모의 높이는 자식을 재야 나오고 자식의 높이는 부모를 재야 나와서, 서로 기다리게 되거든요. 그래서 html 부터 한 겹도 빠짐없이 높이가 있어야 해요. 목표가 화면 높이라면 부모와 상관없는 min-height: 100dvh 한 줄이 덜 깨져요.',
    tips: ['옆 칸과 키를 맞추려는 거라면 부모를 플렉스나 그리드로 만들고 height 를 지워요. 칸은 저절로 늘어나요.', 'position: absolute 로 띄운 요소는 부모의 높이가 auto 여도 퍼센트가 들어요. 부모를 다 잰 뒤에 놓거든요.'],
    html: `<nav class="side">
  <b>서울</b>
  <b>부산</b>
</nav>`,
    bad: `body {
  margin: 0;
}
.side {
  width: 100px;
  height: 100%;
  background: #1f2a5c;
  color: #fff;
}
.side b {
  display: block;
  padding: 12px 20px;
}`,
    code: `html, body { height: 100%; }
body {
  margin: 0;
}
.side {
  width: 100px;
  height: 100%;
  background: #1f2a5c;
  color: #fff;
}
.side b {
  display: block;
  padding: 12px 20px;
}`,
    w: 200,
    see: ['height', 'unit-percent', 'unit-dvh', 'min-height', 'idea-containing-block', 'why-vertical-center'],
    kw: 'height100%안먹힘 높이100%안먹힘 height안먹힘 높이안먹힘 화면꽉채우기 바닥까지 세로꽉차게 부모높이',
  },
  {
    id: 'why-vh-scroll', name: '늘 스크롤이 생겨요', ko: '머리말 높이를 안 뺌', cat: 'why', lv: 2, kind: 'why',
    easy: '본문에 100vh 를 주면 본문만으로 화면이 꽉 차요. 그 위에 머리말까지 있으니 글이 짧아도 머리말 높이만큼 늘 넘쳐요. 본문에서 그만큼을 빼면 딱 맞아요.',
    pro: 'vh 는 위아래에 무엇이 있든 화면 높이만 봐요. 그래서 어느 화면에서나 똑같이 머리말 높이만큼 남아요. 머리말이 두 줄로 바뀔 수 있다면 calc() 로 뺀 수가 다시 어긋나요. body 를 세로 플렉스로 만들어 min-height: 100dvh 를 주고 본문에 flex: 1 을 주면, 머리말의 키가 바뀌어도 남은 만큼만 채워요.',
    tips: ['머리말이 없는데 16px 쯤 넘치면 body 의 기본 margin 8px 이 위아래로 더해진 거예요. body 에 margin: 0 을 줘요.', '휴대폰에서만 넘치면 주소창 때문이에요. 100vh 는 주소창이 접혔을 때의 높이라서 100dvh 로 바꿔요.'],
    html: `<header>나의 여행 기록</header>
<main>제주는 맑아요.</main>`,
    bad: `body {
  margin: 0;
}
header {
  height: 56px;
  background: #3451c6;
  color: #fff;
}
main {
  min-height: 100vh;
  background: #bfd7ff;
}`,
    code: `body {
  margin: 0;
}
header {
  height: 56px;
  background: #3451c6;
  color: #fff;
}
main {
  min-height: calc(100vh - 56px);
  background: #bfd7ff;
}`,
    views: [`<style>${WIN}
.room { height: 186px; }
.win { width: 176px; height: 150px; }
.win::after { content: ''; position: absolute; inset: -3px; border: 3px solid #15181d; border-radius: 10px; }
.top { inset: 0 0 auto; height: 36px; padding: 8px 12px; background: #3451c6; color: #fff; }
.main { top: 36px; left: 0; right: 0; height: 144px; padding: 40px 0 0 12px; background: #bfd7ff; }
.out { top: 147px; left: 0; right: 0; height: 33px; padding: 7px 0 0 12px; border: 2px dashed #b3400a; border-top: 0; background: #fff; color: #b3400a; }
.bar { top: 6px; right: 5px; width: 8px; height: 96px; }</style>
<div class="room"><div class="win"><i class="top">머리말</i><i class="main">본문 100vh</i><i class="out">넘친 만큼</i><i class="bar"></i></div></div>`,
    `<style>${WIN}
.room { height: 186px; }
.win { width: 176px; height: 150px; overflow: hidden; }
.top { inset: 0 0 auto; height: 36px; padding: 8px 12px; background: #3451c6; color: #fff; }
.main { inset: 36px 0 0; padding: 40px 0 0 12px; background: #bfd7ff; }</style>
<div class="room"><div class="win"><i class="top">머리말</i><i class="main">본문</i></div></div>`],
    see: ['vs-vh-dvh', 'unit-dvh', 'fn-calc', 'idea-sticky-footer', 'min-height', 'why-horizontal-scroll'],
    kw: '100vh스크롤 100vh넘침 세로스크롤생김 불필요한스크롤 내용없는데스크롤 화면꽉차게 휴대폰주소창 vh',
  },
  {
    id: 'why-width-overflow', name: '칸이 밖으로 삐져나와요', ko: '너비에 여백이 더해짐', cat: 'why', lv: 2, kind: 'why',
    easy: 'width: 100% 인 입력 칸에 padding 을 주면 그만큼 더 넓어져서 부모를 뚫고 나가요. box-sizing: border-box 를 주면 여백과 테두리까지 합쳐서 100% 가 돼요.',
    pro: '초깃값 content-box 에서 width 는 글자가 놓이는 안쪽만의 너비예요. 그래서 진짜 너비는 100% 에 좌우 padding 과 테두리를 더한 값이 돼요. 모든 요소에 border-box 를 주고 시작하는 곳이 많은 까닭이에요. div 나 p 처럼 저절로 줄을 채우는 블록이라면 width: 100% 를 지우기만 해도 딱 맞아요.',
    tips: ['물려받지 않는 속성이라 부모에 줘도 안의 칸은 그대로예요. *, *::before, *::after 에 한꺼번에 줘요.', '그래도 나가면 좌우 margin 을 봐요. margin 은 border-box 에서도 너비에 들어가지 않아요.'],
    html: `<div class="card">
  <input class="city" value="제주" aria-label="도시">
</div>`,
    bad: `.card {
  width: 150px;
  padding: 30px 16px;
  background: #dbe1ff;
}
.city {
  width: 100%;
  padding: 20px 24px;
  border: 3px solid #b3400a;
}`,
    code: `.card {
  width: 150px;
  padding: 30px 16px;
  background: #dbe1ff;
}
.city {
  box-sizing: border-box;
  width: 100%;
  padding: 20px 24px;
  border: 3px solid #b3400a;
}`,
    w: 244,
    see: ['box-sizing', 'box-sizing-border-box', 'idea-box-model', 'why-horizontal-scroll', 'why-image-overflow'],
    kw: 'width100%넘침 width100%삐져나옴 부모밖으로 튀어나옴 padding넘침 input삐져나옴 입력칸 box-sizing border-box 버튼이화면밖으로나가요 화면밖으로나가요',
  },
  {
    id: 'why-horizontal-scroll', name: '가로 스크롤이 생겨요', ko: '화면보다 넓은 100vw', cat: 'why', lv: 2, kind: 'why',
    easy: '화면보다 넓은 것이 하나만 있어도 페이지 전체가 옆으로 밀려요. 100vw 는 body 의 여백을 생각하지 않아서 그만큼 오른쪽으로 넘쳐요. 100% 로 바꾸면 담긴 자리만큼만 넓어져요.',
    pro: '넘친 것은 부모를 넓히지 않고 그려지기만 해요. 하지만 브라우저는 그것까지 굴려 볼 수 있게 가로 막대를 만들어요. 100vw 는 세로 스크롤 막대의 자리까지 넣은 너비라서, 막대가 늘 보이는 컴퓨터에서는 body 의 여백을 지워도 넘쳐요. 480px 처럼 못 박은 너비, 끊기지 않는 긴 주소, 큰 그림도 자주 나오는 범인이에요.',
    tips: ['범인을 못 찾겠으면 * { outline: 1px solid red } 를 잠깐 적어요. 화면 오른쪽으로 나간 선이 그것이에요.', 'body 와 html 에 overflow-x: hidden 부터 주지 않아요. 넘친 것은 그대로고 position: sticky 까지 안 붙어요.'],
    html: `<div class="banner">제주 여행</div>
<p>내일은 비가 와요.</p>`,
    bad: `body {
  margin: 24px;
}
.banner {
  width: 100vw;
  padding: 28px 0;
  background: #b3400a;
  color: #fff;
  text-align: center;
}`,
    code: `body {
  margin: 24px;
}
.banner {
  width: 100%;
  padding: 28px 0;
  background: #b3400a;
  color: #fff;
  text-align: center;
}`,
    views: [`<style>${WIN}
.room { width: 156px; }
.win { width: 132px; height: 176px; }
.win::after { content: ''; position: absolute; inset: -3px; border: 3px solid #15181d; border-radius: 10px; }
.banner { top: 20px; left: 20px; width: 126px; height: 64px; padding: 22px 0 0 30px; background: #b3400a; color: #fff; }
.out { top: 20px; left: 129px; width: 17px; height: 64px; border: 2px dashed #b3400a; border-left: 0; background: #fff; }
.line { left: 20px; height: 8px; background: #cdd2da; }
.bar { bottom: 5px; left: 6px; width: 92px; height: 8px; }</style>
<div class="room"><div class="win"><i class="banner">100vw</i><i class="out"></i><i class="line" style="top: 102px; width: 86px"></i><i class="line" style="top: 118px; width: 60px"></i><i class="bar"></i></div></div>`,
    `<style>${WIN}
.room { width: 156px; }
.win { width: 132px; height: 176px; }
.banner { top: 20px; left: 20px; width: 86px; height: 64px; padding: 22px 0 0 25px; background: #b3400a; color: #fff; }
.line { left: 20px; height: 8px; background: #cdd2da; }</style>
<div class="room"><div class="win"><i class="banner">100%</i><i class="line" style="top: 102px; width: 86px"></i><i class="line" style="top: 118px; width: 60px"></i></div></div>`],
    see: ['vs-percent-vw', 'idea-debug-outline', 'overflow-clip', 'why-image-overflow', 'why-width-overflow', 'why-long-word'],
    kw: '가로스크롤생김 가로스크롤없애기 옆으로스크롤됨 옆으로밀림 좌우스크롤 화면넘침 100vw 모바일흔들림 오른쪽여백생김 overflow-x',
  },
  {
    id: 'why-z-index', name: '뒤에 숨어서 안 보여요', ko: 'position 이 없음', cat: 'why', lv: 2, kind: 'why',
    easy: 'z-index 는 보통 position 을 준 요소에만 들어요. 아무리 큰 수를 적어도 position 이 없으면 무시돼요. position: relative 를 더하면 자리는 그대로인 채 앞으로 나와요.',
    pro: '겹친 것은 층으로 나눠 그려요. position 이 없는 것이 먼저이고, 있는 것이 그 위예요. 그래서 사진에 relative 가 있으면 이름표는 z-index 가 10 이어도 그 밑에 깔려요. 플렉스와 그리드의 바로 아래 자식은 position 이 없어도 z-index 가 들어요. 수가 같으면 HTML 에서 뒤에 적은 것이 위로 와요.',
    tips: ['position 이 이미 있는데도 뒤에 있으면 수를 키우지 말고 부모를 봐요. 부모가 더 낮은 층이면 자식은 못 넘어요.', '겹치는 두 요소의 HTML 차례만 바꿔도 풀리는 일이 많아요. 그러면 z-index 를 안 적어도 돼요.'],
    html: `<b class="tag">새 사진</b>
<img class="photo" src="mountain.svg" alt="한라산">`,
    bad: `.tag {
  z-index: 10;
  display: block;
  width: 100px;
  margin: 0 0 -26px 12px;
  padding: 10px 0;
  background: #ffd65a;
  text-align: center;
}
.photo {
  position: relative;
  display: block;
  width: 176px;
}`,
    code: `.tag {
  position: relative;
  z-index: 10;
  display: block;
  width: 100px;
  margin: 0 0 -26px 12px;
  padding: 10px 0;
  background: #ffd65a;
  text-align: center;
}
.photo {
  position: relative;
  display: block;
  width: 176px;
}`,
    see: ['z-index', 'position-relative', 'why-z-index-parent', 'idea-stacking-context', 'why-shadow-hidden'],
    kw: 'z-index안먹힘 z-index 뒤로감 뒤에숨음 가려짐 모달이뒤에가려져요 앞으로안나옴 겹침순서 제트인덱스 position',
  },
  {
    id: 'why-z-index-parent', name: '999 를 줘도 안 올라와요', ko: '부모의 층이 낮음', cat: 'why', lv: 2, kind: 'why',
    easy: '메뉴에 z-index: 999 를 줘도 메뉴가 든 머리말이 1 이고 아래 배너가 2 면, 메뉴는 배너 밑에 깔려요. 자식은 부모의 층을 못 벗어나요. 머리말의 수를 배너보다 높여요.',
    pro: 'position 과 z-index 를 함께 받은 요소는 쌓임 맥락이 돼요. 999 는 그 안의 형제끼리만 견주는 수이고, 밖에서는 머리말이 통째로 1 층짜리 한 장이에요. 머리말의 z-index 를 지워 auto 로 돌려도 풀려요. 그러면 메뉴가 배너와 바로 견줘요. opacity 가 1 보다 작거나 transform, filter 가 있는 부모는 z-index 를 안 적어도 맥락을 만들어서 더 찾기 어려워요.',
    tips: ['개발자 도구에서 부모를 하나씩 올라가며 z-index, opacity, transform 을 꺼 봐요. 껐을 때 메뉴가 올라오는 곳이 범인이에요.', '메뉴나 알림 창을 popover 나 dialog 의 showModal() 로 띄우면 맨 위 층에 그려져서 수를 겨룰 일이 없어요.'],
    html: `<header>
  제주
  <div class="menu">날씨<br>지도</div>
</header>
<div class="banner">겨울 여행</div>`,
    bad: `header {
  position: relative;
  z-index: 1;
  padding: 12px 16px;
  background: #1f2a5c;
  color: #fff;
}
.menu {
  position: absolute;
  z-index: 999;
  top: 40px;
  left: 16px;
  padding: 10px 26px;
  background: #ffd65a;
  color: #15181d;
}
.banner {
  position: relative;
  z-index: 2;
  padding: 10px 16px;
  background: #4f7a5a;
  color: #fff;
  text-align: right;
}`,
    code: `header {
  position: relative;
  z-index: 3;
  padding: 12px 16px;
  background: #1f2a5c;
  color: #fff;
}
.menu {
  position: absolute;
  z-index: 999;
  top: 40px;
  left: 16px;
  padding: 10px 26px;
  background: #ffd65a;
  color: #15181d;
}
.banner {
  position: relative;
  z-index: 2;
  padding: 10px 16px;
  background: #4f7a5a;
  color: #fff;
  text-align: right;
}`,
    w: 220,
    see: ['idea-stacking-context', 'why-z-index', 'z-index', 'isolation', 'html:attr-popover', 'html:dialog'],
    kw: 'z-index999 z-index9999 높여도안됨 메뉴가려짐 드롭다운가려짐 드롭다운뒤로숨음 모달뒤로숨음 쌓임맥락',
  },
  {
    id: 'why-top-ignored', name: 'top 을 줘도 안 움직여요', ko: '제자리에 묶인 요소', cat: 'why', lv: 2, kind: 'why',
    easy: 'top, right, bottom, left 는 position 을 준 요소에만 들어요. position: relative 를 더하면 제자리에서 적은 만큼 옮겨 가요.',
    pro: 'position 을 안 적으면 값이 static 이고, static 은 이 네 속성을 무시해요. relative 는 원래 자리를 비워 둔 채 보이는 곳만 옮겨서 옆 칸이 밀리지 않아요. 살짝 옮기기만 할 거면 translate: 0 -20px 로도 돼요. 이쪽은 position 이 없어도 들고, 움직임을 넣을 때 더 매끄러워요.',
    tips: ['margin-top: -20px 로 올리면 차지하는 자리까지 옮겨 가서 아래에 있는 것도 딸려 올라와요.', 'relative 에 top 과 bottom 을 함께 적으면 top 만 들어요.', 'top 을 퍼센트로 적었다면 부모의 높이도 정해져 있어야 해요. 높이가 없으면 0 으로 쳐요.'],
    html: `<div class="days">
  <b>금</b>
  <b class="pick">토</b>
  <b>일</b>
</div>`,
    bad: `.days {
  display: flex;
  justify-content: center;
  gap: 6px;
  padding-top: 24px;
}
.days b {
  width: 46px;
  padding: 22px 0;
  background: #d8e2ff;
  text-align: center;
}
.days .pick {
  top: -20px;
  background: #ffd65a;
}`,
    code: `.days {
  display: flex;
  justify-content: center;
  gap: 6px;
  padding-top: 24px;
}
.days b {
  width: 46px;
  padding: 22px 0;
  background: #d8e2ff;
  text-align: center;
}
.days .pick {
  position: relative;
  top: -20px;
  background: #ffd65a;
}`,
    see: ['position', 'top', 'position-relative', 'translate', 'why-z-index', 'why-absolute-far'],
    kw: 'top안먹힘 left안먹힘 위치안바뀜 안움직임 이동안됨 bottom안먹힘 right position static 자리옮기기',
  },
  {
    id: 'why-absolute-far', name: '엉뚱한 구석에 붙어요', ko: '기준 삼을 부모가 없음', cat: 'why', lv: 2, kind: 'why',
    easy: 'position: absolute 는 position 이 있는 부모를 찾아 거기에 붙어요. 카드에 없으면 카드를 지나쳐 화면 구석까지 가요. 카드에 position: relative 를 주면 카드 안에 붙어요.',
    pro: '찾는 것은 바로 위의 부모가 아니라, position 이 static 이 아닌 가장 가까운 조상이에요. 끝까지 없으면 페이지 맨 위의 첫 화면이 기준이 돼요. top: 0 은 그 조상의 테두리 바로 안쪽이라서 카드의 padding 은 세지 않아요. relative 는 카드의 자리를 그대로 두고 기준만 세워 줘서 이 일에 가장 알맞아요.',
    tips: ['카드가 이미 absolute, fixed, sticky 면 그것만으로 기준이 돼요. relative 를 덧붙이면 앞의 값이 지워져서 카드의 자리가 틀어져요.', '생각보다 가까운 곳에 붙었다면 카드와 그 요소 사이에 position 을 준 상자가 하나 더 있는 거예요.'],
    html: `<p>여행 사진</p>
<div class="card">
  제주
  <b class="new">새 글</b>
</div>`,
    bad: `.card {
  width: 110px;
  margin: 0 auto;
  padding: 48px 16px 16px;
  background: #4f7a5a;
  color: #fff;
}
.new {
  position: absolute;
  top: 0;
  right: 0;
  padding: 6px 14px;
  background: #ffd65a;
  color: #15181d;
}`,
    code: `.card {
  position: relative;
  width: 110px;
  margin: 0 auto;
  padding: 48px 16px 16px;
  background: #4f7a5a;
  color: #fff;
}
.new {
  position: absolute;
  top: 0;
  right: 0;
  padding: 6px 14px;
  background: #ffd65a;
  color: #15181d;
}`,
    w: 236,
    see: ['position-absolute', 'position-relative', 'idea-containing-block', 'vs-static-relative', 'why-fixed-in-transform', 'why-inset-width'],
    kw: 'absolute안먹힘 absolute위치 position:absolute안먹힘 엉뚱한위치 위치이상함 부모기준 화면구석으로감 뱃지위치 relative',
  },
  {
    id: 'why-absolute-collapse', name: '부모가 납작해져요', ko: '자리를 안 차지하는 자식', cat: 'why', lv: 2, kind: 'why',
    easy: '그림에 position: absolute 를 주면 떠올라서 부모의 높이에 들지 않아요. 부모는 테두리만 남아 납작해지고, 다음 글은 그림 밑에 깔려요. 부모에 높이를 적어 줘요.',
    pro: '띄운 요소는 보통 흐름에서 빠져요. 부모는 남은 것만 재는데 남은 것이 없어서 높이가 0 이 돼요. float 와 달리 flow-root 로도 감쌀 수 없어요. 사진처럼 비율이 정해진 것이면 height 대신 aspect-ratio 로 자리를 잡아요. 겹치는 것이 목적이면 부모를 그리드로 만들고 자식마다 grid-area: 1 / 1 을 줘요. 한자리에 겹쳐도 가장 큰 것에 맞춰 부모가 커져요.',
    tips: ['사진 여러 장을 겹칠 때는 맨 밑의 한 장에서 absolute 를 빼요. 그 한 장이 부모의 높이를 잡아 줘요.', '길이가 바뀌는 글은 띄우지 않아요. 부모에 높이를 적어 둬도 글이 길어지면 아래 내용과 겹쳐요.'],
    html: `<div class="frame">
  <img src="mountain.svg" alt="한라산">
</div>
<p>한라산 정상</p>`,
    bad: `.frame {
  position: relative;
  width: 144px;
  border: 6px solid #b3400a;
}
.frame img {
  position: absolute;
  top: 8px;
  left: 8px;
  width: 128px;
}
p {
  margin: 4px 0;
}`,
    code: `.frame {
  position: relative;
  width: 144px;
  height: 96px;
  border: 6px solid #b3400a;
}
.frame img {
  position: absolute;
  top: 8px;
  left: 8px;
  width: 128px;
}
p {
  margin: 4px 0;
}`,
    w: 260,
    see: ['position-absolute', 'aspect-ratio', 'grid-area', 'why-float-collapse', 'why-absolute-far'],
    kw: 'absolute부모높이 부모높이0 높이사라짐 부모높이안잡힘 아래글올라옴 겹쳐짐 이미지겹치기 position',
  },
  {
    id: 'why-fixed-in-transform', name: '화면 구석에 안 붙어요', ko: '부모의 transform', cat: 'why', lv: 2, kind: 'why',
    easy: 'position: fixed 는 화면에 붙어요. 그런데 부모 가운데 transform 을 준 것이 있으면 화면 대신 그 부모에 붙어요. 그 줄을 지우거나 단추를 부모 밖으로 꺼내요.',
    pro: 'transform 이 걸린 요소는 안의 것을 한 장으로 묶어 옮기려고, 스스로 fixed 의 포함 블록이 돼요. translateY(0) 처럼 움직임이 없는 값도 none 이 아니면 마찬가지예요. filter, backdrop-filter, perspective, will-change: transform, contain: paint 도 똑같고, opacity 와 overflow 는 그렇지 않아요. 늘 화면에 붙어 있을 것은 body 바로 아래에 두는 편이 안전해요.',
    tips: ['떠오르는 움직임에 animation-fill-mode: forwards 를 준 부모도 봐요. 끝 값이 transform: none 이어도 끝난 뒤까지 붙잡고 있어요.', 'popover 나 dialog 의 showModal() 로 띄운 것은 맨 위 층으로 올라가서 부모의 transform 에 걸리지 않아요.'],
    html: `<section class="day">
  첫째 날
  <b class="up">위로</b>
</section>
<section class="next">둘째 날</section>`,
    bad: `body { margin: 0; }
.day {
  height: 60px;
  padding: 10px 14px;
  background: #bfd7ff;
  transform: translateY(0);
}
.next {
  height: 700px;
  padding: 10px 14px;
  background: #ffe9a8;
}
.up {
  position: fixed;
  right: 12px;
  bottom: 12px;
  padding: 12px 18px;
  background: #b3400a;
  color: #fff;
}`,
    code: `body { margin: 0; }
.day {
  height: 60px;
  padding: 10px 14px;
  background: #bfd7ff;
}
.next {
  height: 700px;
  padding: 10px 14px;
  background: #ffe9a8;
}
.up {
  position: fixed;
  right: 12px;
  bottom: 12px;
  padding: 12px 18px;
  background: #b3400a;
  color: #fff;
}`,
    w: 260,
    see: ['position-fixed', 'transform', 'idea-containing-block', 'vs-absolute-fixed', 'why-absolute-far', 'html:attr-popover'],
    kw: 'fixed안먹힘 position:fixed안먹힘 고정안됨 화면고정안됨 하단고정 스크롤따라감 모달위치 플로팅버튼 transform',
  },
  {
    id: 'why-sticky-dead', name: '굴리면 머리말이 사라져요', ko: 'top 을 안 적음', cat: 'why', lv: 2, kind: 'why',
    easy: 'position: sticky 만 적으면 어디에 붙을지 몰라서 글과 함께 굴러 올라가요. top: 0 을 더하면 화면 위쪽 끝에 닿는 순간부터 거기에 붙어 있어요.',
    pro: 'top, right, bottom, left 가 모두 auto 인 sticky 는 relative 와 똑같이 움직여요. 0 은 안 적은 것과 달라요. 끝에 딱 맞춰 붙이라는 뜻이에요. 위에 먼저 붙은 띠가 있으면 top: 56px 처럼 그 키만큼 적어요. 화면 아래에 붙일 예약 단추 줄에는 bottom: 0, 옆으로 굴리는 표의 첫 칸에는 left: 0 을 써요.',
    tips: ['그래도 안 붙으면 머리말만 따로 감싼 상자가 있는지 봐요. 부모의 키가 머리말과 같으면 붙어서 움직일 자리가 없어요.', '붙은 머리말에 글이 비치면 배경색을 칠해요. 사진이 그 위로 지나가면 z-index: 1 을 줘요.'],
    html: `<header>제주 여행</header>
<p>1일차 공항</p>
<p>2일차 한라산</p>
<p>3일차 바다</p>
<p>4일차 시장</p>`,
    bad: `body { margin: 0; }
header {
  position: sticky;
  padding: 10px 16px;
  background: #3451c6;
  color: #fff;
}
p {
  height: 160px;
  margin: 0;
  padding: 10px 16px;
  border-top: 1px solid #cdd2da;
}`,
    code: `body { margin: 0; }
header {
  position: sticky;
  top: 0;
  padding: 10px 16px;
  background: #3451c6;
  color: #fff;
}
p {
  height: 160px;
  margin: 0;
  padding: 10px 16px;
  border-top: 1px solid #cdd2da;
}`,
    views: [`<style>${WIN}
.room { padding-top: 44px; }
.win { width: 176px; height: 140px; }
.in { inset: 0; overflow: hidden; border-radius: 7px; }
.day { left: 0; right: 0; height: 64px; padding: 18px 14px; border-bottom: 2px solid #cdd2da; }
.gone { top: -44px; left: 6px; right: 6px; height: 39px; padding: 8px 12px; border: 2px dashed #3451c6; border-bottom: 0; color: #3451c6; }
.bar { top: 48px; right: 5px; width: 8px; height: 40px; }</style>
<div class="room"><div class="win"><i class="in"><i class="day" style="top: -26px">1일차 공항</i><i class="day" style="top: 38px">2일차 한라산</i><i class="day" style="top: 102px">3일차 바다</i></i><i class="gone">제주 여행</i><i class="bar"></i></div></div>`,
    `<style>${WIN}
.room { padding-top: 44px; }
.win { width: 176px; height: 140px; }
.in { inset: 0; overflow: hidden; border-radius: 7px; }
.day { left: 0; right: 0; height: 64px; padding: 18px 14px; border-bottom: 2px solid #cdd2da; }
.top { inset: 0 0 auto; height: 38px; padding: 9px 14px; background: #3451c6; color: #fff; }
.bar { top: 48px; right: 5px; width: 8px; height: 40px; }</style>
<div class="room"><div class="win"><i class="in"><i class="day" style="top: 38px">2일차 한라산</i><i class="day" style="top: 102px">3일차 바다</i><i class="top">제주 여행</i></i><i class="bar"></i></div></div>`],
    see: ['position-sticky', 'top', 'why-sticky-overflow', 'idea-sticky-header', 'vs-fixed-sticky', 'make-sticky-headings'],
    kw: 'sticky안먹힘 position:sticky안먹힘 스티키안됨 헤더고정안됨 메뉴고정안됨 상단고정안됨 스크롤하면사라짐 top sticky가안붙어요 스티키가안붙어요',
  },
  {
    id: 'why-sticky-overflow', name: '옆 메뉴가 안 따라와요', ko: '부모의 overflow', cat: 'why', lv: 2, kind: 'why',
    easy: 'position: sticky 는 화면에 붙기 전에 overflow 를 준 부모부터 찾아요. 있으면 그 상자에 붙는데, 그 상자는 굴러가지 않으니 붙을 일이 없어요. hidden 을 clip 으로 바꿔요.',
    pro: 'overflow 가 hidden, auto, scroll 인 상자는 모두 스크롤 상자예요. hidden 은 막대가 없을 뿐 코드로는 굴릴 수 있거든요. sticky 는 그 가운데 가장 가까운 것만 봐요. overflow-x: hidden 만 적어도 걸려요. clip 은 자르기만 하고 스크롤 상자가 되지 않아요. 사파리에서는 16(2022년)부터 돼요. 자를 까닭이 없었다면 그 줄을 지우는 것이 가장 쉬워요.',
    tips: ['html 과 body 둘 다에 overflow-x: hidden 을 준 사이트에서도 안 붙어요. 하나만 남기거나 둘 다 clip 으로 바꿔요.', '그리드의 옆 칸이면 align-self: start 도 적어요. 없으면 메뉴가 본문만큼 길어져서 움직일 자리가 없어요.'],
    html: `<div class="page">
  <nav>목차</nav>
  <main>제주 여행기</main>
</div>`,
    bad: `body { margin: 0; }
.page {
  display: grid;
  grid-template-columns: 90px 1fr;
  overflow: hidden;
  border-radius: 16px;
  background: #dbe1ff;
}
nav {
  position: sticky;
  top: 0;
  align-self: start;
  padding: 16px;
  background: #1f2a5c;
  color: #fff;
}
main {
  height: 700px;
  padding: 16px;
}`,
    code: `body { margin: 0; }
.page {
  display: grid;
  grid-template-columns: 90px 1fr;
  overflow: clip;
  border-radius: 16px;
  background: #dbe1ff;
}
nav {
  position: sticky;
  top: 0;
  align-self: start;
  padding: 16px;
  background: #1f2a5c;
  color: #fff;
}
main {
  height: 700px;
  padding: 16px;
}`,
    views: [`<style>${WIN}
.room { padding-top: 44px; }
.win { width: 176px; height: 140px; background: #dbe1ff; }
.gone { top: -44px; left: -3px; width: 68px; height: 41px; padding: 10px 0 0 16px; border: 2px dashed #1f2a5c; border-bottom: 0; }
.line { left: 80px; height: 9px; background: #8f9fdc; }
.bar { top: 56px; right: 5px; width: 8px; height: 40px; }</style>
<div class="room"><div class="win"><i class="gone">목차</i><i class="line" style="top: 14px; width: 66px"></i><i class="line" style="top: 34px; width: 52px"></i><i class="line" style="top: 54px; width: 70px"></i><i class="line" style="top: 74px; width: 60px"></i><i class="line" style="top: 94px; width: 68px"></i><i class="line" style="top: 114px; width: 44px"></i><i class="bar"></i></div></div>`,
    `<style>${WIN}
.room { padding-top: 44px; }
.win { width: 176px; height: 140px; background: #dbe1ff; }
.nav { top: 0; left: 0; width: 65px; height: 62px; padding: 20px 0 0 16px; border-radius: 6px 0 0 0; background: #1f2a5c; color: #fff; }
.line { left: 80px; height: 9px; background: #8f9fdc; }
.bar { top: 56px; right: 5px; width: 8px; height: 40px; }</style>
<div class="room"><div class="win"><i class="nav">목차</i><i class="line" style="top: 14px; width: 66px"></i><i class="line" style="top: 34px; width: 52px"></i><i class="line" style="top: 54px; width: 70px"></i><i class="line" style="top: 74px; width: 60px"></i><i class="line" style="top: 94px; width: 68px"></i><i class="line" style="top: 114px; width: 44px"></i><i class="bar"></i></div></div>`],
    see: ['overflow-clip', 'position-sticky', 'why-sticky-dead', 'overflow-hidden', 'make-sticky-aside', 'vs-overflow'],
    kw: 'sticky부모 사이드바고정 목차고정 옆메뉴고정 따라오는메뉴 스티키 overflow:hidden sticky안붙음',
  },
  {
    id: 'why-inline-width', name: '너비를 줘도 안 커져요', ko: '글자처럼 놓인 요소', cat: 'why', lv: 2, kind: 'why',
    easy: 'span 과 a 는 글자처럼 놓여서 width 와 height 를 적어도 글자 크기 그대로예요. display: inline-block 을 주면 옆으로 나란한 채 적은 크기가 돼요.',
    pro: '인라인 상자는 글이 길면 두 줄에 걸쳐 나뉘어요. 조각마다 길이가 다르니 너비와 높이를 정한다는 말이 통하지 않고, 적어도 오류 없이 지나가요. 한 줄을 통째로 쓸 것이면 block, 옆에 나란히 둘 것이면 inline-block 이에요. 부모가 플렉스나 그리드면 span 도 저절로 블록이 되어 display 를 안 적어도 크기가 들어요.',
    tips: ['위아래 padding 이 칠해지기만 하고 윗줄을 덮는 것도 같은 까닭이에요. inline-block 이면 줄도 그만큼 벌어져요.', 'img, input, button 은 글줄에 놓여도 크기가 들어요. 이런 것이 안 커지면 max-width 나 더 센 선택자를 찾아봐요.'],
    html: `<span class="day">맑음</span>
<span class="day">비</span>`,
    bad: `.day {
  width: 80px;
  height: 80px;
  background: #4f7a5a;
  color: #fff;
  text-align: center;
}`,
    code: `.day {
  display: inline-block;
  width: 80px;
  height: 80px;
  background: #4f7a5a;
  color: #fff;
  text-align: center;
}`,
    w: 200,
    see: ['display-inline-block', 'display-inline', 'idea-block-inline', 'vs-block-inline', 'width'],
    kw: 'width안먹힘 span너비안먹힘 너비안먹힘 a태그너비 span크기 높이안먹힘 링크크기 인라인 inline',
  },
  {
    id: 'why-inline-block-gap', name: '사이에 작은 틈이 생겨요', ko: '빈칸이 된 줄바꿈', cat: 'why', lv: 2, kind: 'why',
    easy: 'inline-block 으로 나란히 놓으면 HTML 에서 줄을 바꾼 자리가 빈칸 하나로 보여요. 여백을 모두 0 으로 해도 남아요. 부모에 display: flex 를 주면 틈 없이 붙어요.',
    pro: '코드의 줄바꿈과 들여쓰기는 빈칸 하나로 합쳐져서 낱말 사이처럼 그려져요. 그래서 틈의 너비는 부모의 글꼴과 글자 크기를 따라가요. 50% 짜리 두 칸이 한 줄에 못 들어가고 떨어지는 것도 이 빈칸 때문이에요. 플렉스는 아이템 사이의 빈칸을 버려요. 벌리고 싶을 때는 gap 으로 원하는 만큼 줘요.',
    tips: ['margin-left: -4px 로 메우지 않아요. 글꼴이나 글자 크기가 바뀌면 틈도 달라져서 겹치거나 다시 벌어져요.', '글이 든 칸과 빈 칸의 높이가 어긋나던 것도 함께 풀려요. 플렉스에서는 글자 밑선에 맞춰 앉지 않거든요.'],
    html: `<div class="train">
  <b>서울</b>
  <b>대전</b>
  <b>부산</b>
</div>`,
    bad: `.train {
  width: fit-content;
  background: #b3400a;
  font-size: 24px;
}
.train b {
  display: inline-block;
  padding: 24px 10px;
  background: #ffd65a;
}`,
    code: `.train {
  display: flex;
  width: fit-content;
  background: #b3400a;
  font-size: 24px;
}
.train b {
  display: inline-block;
  padding: 24px 10px;
  background: #ffd65a;
}`,
    see: ['display-inline-block', 'display-flex', 'gap', 'why-image-gap', 'html:why-space-collapsed'],
    kw: 'inline-block간격 inline-block틈 inline-block여백 여백생김 버튼사이틈 틈없애기 줄바꿈공백 붙이기',
  },
  {
    id: 'why-image-gap', name: '그림 아래에 틈이 있어요', ko: '글줄에 놓인 그림', cat: 'why', lv: 2, kind: 'why',
    easy: 'img 는 글자처럼 글줄 위에 놓여요. 글자가 하나도 없어도 g 나 y 의 꼬리가 내려올 자리가 밑에 남아요. display: block 을 주면 글줄에서 빠져나와 딱 붙어요.',
    pro: '글줄에 놓인 그림은 밑변을 글자의 밑선(baseline)에 맞춰요. 그 아래로 글꼴의 내림 길이와, 줄 높이에서 남은 몫의 절반이 더해진 것이 이 틈이에요. 그래서 글자가 클수록 틈도 커져요. 글 사이에 끼운 아이콘처럼 줄에 그대로 둘 그림이면 vertical-align: middle 이나 bottom 을 줘서 밑선에서 떼어 놓아요.',
    tips: ['margin 과 padding 이 모두 0 인데 남아 있으면 이 틈이에요. 부모의 글자 크기를 바꿔서 틈도 바뀌면 틀림없어요.', 'video, canvas, iframe 아래에 생기는 틈도 같은 방법으로 없애요.'],
    html: `<div class="card">
  <img src="mountain.svg" alt="한라산">
</div>`,
    bad: `.card {
  width: 170px;
  border: 5px solid #b3400a;
  background: #ffd65a;
  font-size: 28px;
}
.card img {
  width: 100%;
}`,
    code: `.card {
  width: 170px;
  border: 5px solid #b3400a;
  background: #ffd65a;
  font-size: 28px;
}
.card img {
  display: block;
  width: 100%;
}`,
    see: ['display-block', 'vertical-align', 'display-inline', 'why-inline-block-gap', 'html:img'],
    kw: '이미지아래여백 이미지밑틈 이미지아래틈 이미지밑여백 이미지아래공백 이미지공백 img아래틈 여백안없어짐 빈공간 vertical-align display:block',
  },
  {
    id: 'why-image-stretch', name: '사진이 길쭉하게 늘어나요', ko: 'stretch 가 기본값', cat: 'why', lv: 2, kind: 'why',
    easy: '플렉스는 나란히 놓은 것들의 키를 가장 큰 것에 맞춰 늘려요. 글이 길면 사진 칸도 그만큼 길어져 모양이 깨져요. 부모에 align-items: flex-start 를 주면 사진이 제 비율로 남아요.',
    pro: 'align-items 를 안 적으면 normal 이고, 플렉스에서는 stretch 와 똑같이 움직여요. 늘어나는 것은 height 가 auto 인 아이템뿐이라 너비만 적은 사진이 딱 걸려요. aspect-ratio 를 적어 둬도 못 막아요. 글 칸은 늘린 채로 두고 싶으면 사진에만 align-self: flex-start 를 줘요. 그리드는 그림을 저절로 늘리지 않아서 이런 일이 없어요.',
    tips: ['사진과 글의 키를 일부러 맞추고 싶다면 늘어난 채로 두고 object-fit: cover 를 줘요. 비율은 지키고 넘친 곳만 잘려요.', 'HTML 에 height 속성이 있거나 CSS 에 높이가 적혀 있으면 안 늘어나요. 그래도 눌려 보이면 그 높이가 틀린 거예요.'],
    html: `<div class="guide">
  <img src="night.svg" alt="밤하늘">
  <p>별을 보려면 달이 없는 날 오름으로 가요. 밤에는 추우니 겉옷도 챙겨요.</p>
</div>`,
    bad: `.guide {
  display: flex;
  gap: 14px;
  width: 200px;
}
.guide img {
  width: 76px;
  aspect-ratio: 1;
  border-radius: 50%;
  object-fit: cover;
}
.guide p { margin: 0; }`,
    code: `.guide {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  width: 200px;
}
.guide img {
  width: 76px;
  aspect-ratio: 1;
  border-radius: 50%;
  object-fit: cover;
}
.guide p { margin: 0; }`,
    see: ['align-items', 'align-flex-start', 'align-self', 'object-fit', 'why-aspect-ratio', 'html:why-image-squashed'],
    kw: 'flex이미지늘어남 이미지늘어남 flex이미지찌그러짐 세로로늘어남 비율깨짐 프로필사진 align-items stretch',
  },
  {
    id: 'why-image-overflow', name: '사진이 칸을 뚫고 나가요', ko: '제 크기대로 나온 사진', cat: 'why', lv: 2, kind: 'why',
    easy: '너비를 안 정한 사진은 파일의 크기 그대로 나와요. 칸이 110px 이어도 160px 짜리 사진은 160px 로 그려져요. max-width: 100% 를 주면 칸보다 커지지 않아요.',
    pro: 'width: 100% 도 넘치지는 않지만 작은 그림까지 칸만큼 늘려서 흐려져요. max-width 는 넘칠 때만 줄여요. HTML 에 width 와 height 속성을 적은 사진이면 height: auto 도 같이 줘요. 안 주면 너비만 줄고 높이는 그대로라 찌그러져요. 그래도 속성은 지우지 않아요. 사진이 오기 전에 자리를 잡아 줘서 아래 글이 덜컹거리지 않거든요.',
    tips: ['퍼센트는 부모의 너비로 재요. 그래도 넘치면 부모가 이미 화면보다 넓은 것은 아닌지 봐요.', '플렉스에 놓인 사진은 줄어들지 않고 옆의 글을 밀어내기도 해요. 사진에 min-width: 0 을 더하면 같이 줄어들어요.', '표와 긴 코드에는 이 방법이 안 통해요. 감싼 칸에 overflow-x: auto 를 줘서 그 칸만 옆으로 굴려요.'],
    html: `<div class="card">
  <img src="mountain.svg" alt="한라산">
</div>`,
    bad: `.card {
  width: 110px;
  padding: 12px;
  border: 4px solid #3451c6;
}
.card img {
  display: block;
}`,
    code: `.card {
  width: 110px;
  padding: 12px;
  border: 4px solid #3451c6;
}
.card img {
  display: block;
  max-width: 100%;
}`,
    w: 252,
    see: ['max-width-full', 'max-width', 'object-fit', 'why-width-overflow', 'why-horizontal-scroll', 'html:img'],
    kw: '이미지넘침 이미지삐져나옴 이미지튀어나와요 이미지크기안줄어듦 이미지부모보다큼 반응형이미지 이미지잘림 max-width img 사진이너무커요 사진이넘쳐요 사진이화면보다커요 사진이상자보다커요',
  },
  {
    id: 'why-float-collapse', name: '상자가 그림을 못 감싸요', ko: '높이에 안 드는 float', cat: 'why', lv: 2, kind: 'why',
    easy: '상자는 float 로 띄운 그림의 높이를 세지 않아요. 글이 짧으면 글 높이에서 상자가 끝나고 그림만 밑으로 빠져나와요. 상자에 display: flow-root 를 주면 그림까지 감싸요.',
    pro: '일부러 그렇게 만든 규칙이에요. 그림이 문단보다 길면 다음 문단도 그림 옆을 따라 흘러야 하는데, 문단의 상자가 그림을 붙잡으면 그럴 수 없거든요. 새 블록 서식 맥락을 만드는 상자만 띄운 것까지 높이에 넣어요. flow-root 는 그 일만 하는 값이에요. 옛 코드에 나오는 clearfix 와 overflow: hidden 도 이것을 하려고 적은 거예요.',
    tips: ['사진 옆에 글을 나란히 두는 것이 목적이면 float 를 빼고 부모에 display: flex 를 줘요. 이런 일이 아예 안 생겨요.', '안에 띄운 것만 있으면 상자의 높이가 0 이라 배경색까지 사라져요. 배경이 안 보일 때도 float 를 찾아봐요.'],
    html: `<div class="card">
  <img src="night.svg" alt="밤하늘">
  별이 많은 날
</div>`,
    bad: `.card {
  width: 170px;
  padding: 12px;
  border: 4px solid #4f7a5a;
  background: #ffe9a8;
}
.card img {
  float: left;
  width: 70px;
  margin-right: 12px;
}`,
    code: `.card {
  display: flow-root;
  width: 170px;
  padding: 12px;
  border: 4px solid #4f7a5a;
  background: #ffe9a8;
}
.card img {
  float: left;
  width: 70px;
  margin-right: 12px;
}`,
    w: 250,
    see: ['display-flow-root', 'float', 'idea-bfc', 'why-float-wrap', 'vs-float-flex', 'why-absolute-collapse'],
    kw: 'float부모높이 clearfix 부모높이0 높이안잡힘 클리어픽스 배경색사라짐 감싸기 그림삐져나옴',
  },
  {
    id: 'why-float-wrap', name: '다음 제목이 옆에 붙어요', ko: 'clear 를 안 적음', cat: 'why', lv: 2, kind: 'why',
    easy: 'float 로 띄운 그림의 옆자리는 뒤에 오는 글이 차례로 채워요. 앞의 글이 짧으면 다음 제목까지 그 옆으로 올라와요. 제목에 clear: both 를 주면 그림 아래로 내려가요.',
    pro: '제목의 상자는 사실 그림 밑까지 깔려 있고, 안의 글줄만 그림을 피해 짧아져요. 그래서 배경색이 그림 뒤로 이어져요. clear 는 그 상자를 띄운 것의 바닥까지 밀어 내려요. 사진과 글이 여러 묶음이면 묶음마다 상자로 감싸고 display: flow-root 를 줘요. 다음 묶음에 clear 를 하나하나 안 적어도 돼요.',
    tips: ['내린 제목과 그림 사이는 그림의 margin-bottom 으로 벌려요. 제목의 margin-top 은 밀려 내려온 거리에 묻혀서 안 들어요.', 'clear 는 블록에만 들어요. span 이나 a 에 적었다면 display: block 도 함께 줘요.'],
    html: `<img src="mountain.svg" alt="한라산">
<p>맑았어요</p>
<h3>둘째 날</h3>`,
    bad: `img {
  float: left;
  width: 116px;
  margin-right: 12px;
}
p { margin: 4px 0; }
h3 {
  margin: 0;
  padding: 4px 8px;
  background: #ffd65a;
}`,
    code: `img {
  float: left;
  width: 116px;
  margin-right: 12px;
}
p { margin: 4px 0; }
h3 {
  clear: both;
  margin: 0;
  padding: 4px 8px;
  background: #ffd65a;
}`,
    w: 236,
    see: ['clear', 'clear-both', 'float', 'why-float-collapse', 'display-flow-root'],
    kw: 'float다음글 float해제 clear안먹힘 옆에붙음 글옆으로올라감 줄안내려감 아래로안내려감 그림옆글',
  },
  {
    id: 'why-flex-child', name: '나란히 놓이지 않아요', ko: '한 겹 더 안쪽에 있음', cat: 'why', lv: 2, kind: 'why',
    easy: 'display: flex 는 바로 아래 자식만 나란히 놓아요. nav 에 줬는데 사이에 ul 이 있으면 늘어놓을 것이 ul 하나뿐이에요. li 를 바로 감싼 ul 에 줘요.',
    pro: 'display 는 물려받지 않는 속성이에요. 손자까지 나란히 두려면 그들을 바로 감싼 상자가 플렉스여야 하고, gap 과 justify-content 도 그 상자에 적어야 들어요. 사이에 낀 것이 뜻 없는 div 라면 거기에 display: contents 를 줘서 한 겹을 없애는 길도 있어요. ul 처럼 뜻이 있는 태그에는 쓰지 않아요.',
    tips: ['개발자 도구의 요소 목록에서 flex 라고 적힌 딱지를 찾아요. 딱지가 붙은 태그의 바로 아래에 있는 것만 움직여요.', '글쓰기 도구나 프레임워크가 div 를 한 겹 더 넣기도 해요. 내 코드에는 없어도 개발자 도구에는 보여요.'],
    html: `<nav>
  <ul>
    <li>서울</li>
    <li>부산</li>
    <li>제주</li>
  </ul>
</nav>`,
    bad: `nav { display: flex; }
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  margin: 0 4px 4px 0;
  padding: 8px 14px;
  background: #1f2a5c;
  color: #fff;
}`,
    code: `nav ul { display: flex; }
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  margin: 0 4px 4px 0;
  padding: 8px 14px;
  background: #1f2a5c;
  color: #fff;
}`,
    w: 246,
    see: ['display-flex', 'sel-child', 'display-contents', 'why-gap-ignored', 'vs-descendant-child', 'flex-direction'],
    kw: 'flex안먹힘 flex가로정렬안됨 가로배치안됨 옆으로안놓임 세로로쌓임 메뉴가로 li손자 div가옆으로안붙어요',
  },
  {
    id: 'why-flex-shrink', name: '정한 너비보다 좁아져요', ko: '줄어드는 것이 기본값', cat: 'why', lv: 2, kind: 'why',
    easy: '플렉스에서는 자리가 모자라면 width 를 적은 칸도 같이 줄어들어요. 옆의 글이 길면 84px 짜리 칸이 반쯤으로 눌려요. 그 칸에 flex-shrink: 0 을 주면 그대로 남아요.',
    pro: '플렉스에서 width 는 끝까지 지키는 너비가 아니라 셈을 시작하는 너비예요. 글 칸은 글을 한 줄로 다 편 길이에서 시작해서 모자란 양이 아주 커지고, 그것을 처음 너비에 비례해 나눠 빼니 옆 칸까지 줄어요. 글 칸에 flex: 1 을 줘도 풀려요. 0 에서 시작해 남는 자리만 가져가서 모자랄 일이 없어요.',
    tips: ['min-width: 84px 로 막아도 돼요. 아이콘처럼 늘 제 크기여야 하는 것에는 처음부터 flex: none 을 적어 둬요.', '동그란 아이콘이 달걀처럼 눌리는 것도 같은 일이에요. 높이는 그대로인데 너비만 줄어든 거예요.'],
    html: `<div class="trip">
  <b class="day">24일</b>
  <p>아침에 한라산을 오르고 저녁에 바다를 봐요.</p>
</div>`,
    bad: `.trip {
  display: flex;
  gap: 12px;
  width: 210px;
}
.trip p { margin: 0; }
.day {
  width: 84px;
  height: 84px;
  background: #3451c6;
  color: #fff;
  line-height: 84px;
  text-align: center;
}`,
    code: `.trip {
  display: flex;
  gap: 12px;
  width: 210px;
}
.trip p { margin: 0; }
.day {
  flex-shrink: 0;
  width: 84px;
  height: 84px;
  background: #3451c6;
  color: #fff;
  line-height: 84px;
  text-align: center;
}`,
    w: 234,
    see: ['flex-shrink', 'flex-none', 'vs-flex-basis-width', 'vs-grow-shrink', 'why-flex-min-width', 'flex-1'],
    kw: 'flex너비줄어듦 flex너비안먹힘 flex-width안먹힘 아이콘찌그러짐 동그라미찌그러짐 이미지줄어듦 눌림 flex-shrink',
  },
  {
    id: 'why-flex-min-width', name: '긴 글이 옆 칸을 밀어내요', ko: '글보다 안 좁아지는 칸', cat: 'why', lv: 2, kind: 'why',
    easy: '플렉스의 칸은 안에 든 글보다 좁아지지 않아요. 줄을 안 바꾸는 긴 제목이 있으면 칸이 그만큼 넓어져서 단추가 밖으로 밀려나요. 그 칸에 min-width: 0 을 주면 줄어들어요.',
    pro: '플렉스 아이템의 min-width 는 초깃값이 auto 예요. 이때 가장 좁은 너비는 안에서 끊기지 않는 가장 긴 조각이고, white-space: nowrap 이면 제목 한 줄이 통째로 그 조각이에요. 0 으로 풀어 줘야 칸이 줄고, 그제야 제목의 text-overflow: ellipsis 도 일해요. 그 칸에 overflow: hidden 을 줘도 풀려요. 스크롤 상자의 auto 는 0 이거든요.',
    tips: ['상자가 여러 겹이면 제목까지 내려가는 플렉스 칸마다 min-width: 0 이 있어야 해요. 한 겹만 빠져도 다시 밀려나요.', '그리드라면 1fr 대신 minmax(0, 1fr) 로 적고, 세로로 쌓은 플렉스라면 min-height: 0 을 줘요.'],
    html: `<div class="row">
  <div class="info">
    <p>제주 올레길을 걸은 사흘</p>
  </div>
  <b class="more">보기</b>
</div>`,
    bad: `.row {
  display: flex;
  width: 170px;
  border: 4px solid #3451c6;
}
.info {
  flex: 1;
}
p {
  margin: 0;
  padding: 32px 10px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.more {
  padding: 32px 12px;
  background: #ffd65a;
}`,
    code: `.row {
  display: flex;
  width: 170px;
  border: 4px solid #3451c6;
}
.info {
  flex: 1;
  min-width: 0;
}
p {
  margin: 0;
  padding: 32px 10px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.more {
  padding: 32px 12px;
  background: #ffd65a;
}`,
    w: 264,
    see: ['min-width-0', 'text-overflow', 'why-ellipsis', 'why-grid-overflow', 'why-flex-shrink', 'why-scroll-flex'],
    kw: 'flex말줄임안됨 flex말줄임 flex넘침 버튼밀려남 글이안줄어듦 min-width:0 점점점안됨 긴제목 ellipsis',
  },
  {
    id: 'why-flex-wrap', name: '한 줄에 몰려 찌그러져요', ko: '줄을 안 바꾸는 기본값', cat: 'why', lv: 2, kind: 'why',
    easy: '플렉스는 칸이 아무리 많아도 한 줄에 다 넣으려고 해요. 너비를 90px 로 정해도 넷이면 반으로 찌그러져요. 부모에 flex-wrap: wrap 을 주면 남는 칸이 다음 줄로 내려가요.',
    pro: '초깃값 nowrap 에서는 넘치는 만큼 모든 칸이 같이 줄어들어요. wrap 이면 flex-basis 나 width 로 먼저 줄을 나누고, 그다음에 줄마다 늘리고 줄여요. 그래서 flex: 1 만 적은 칸은 wrap 을 줘도 대개 안 내려가요. 처음 너비가 0 이라, 안의 글이 들어갈 자리만 있으면 한 줄에 다 넣거든요. flex: 1 1 120px 처럼 바라는 너비를 적어 둬야 줄이 바뀌어요.',
    tips: ['마지막 줄에 남은 하나가 혼자 넓어지는 것이 싫으면 그리드의 repeat(auto-fill, minmax(120px, 1fr)) 로 바꿔요.', '줄이 바뀌면 위아래도 벌려야 해요. margin 대신 gap 을 적으면 가로와 세로가 한 번에 벌어져요.'],
    html: `<div class="list">
  <div>서울</div>
  <div>부산</div>
  <div>제주</div>
  <div>강릉</div>
</div>`,
    bad: `.list {
  display: flex;
  gap: 8px;
  width: 190px;
}
.list div {
  width: 90px;
  padding: 24px 0;
  background: #b3400a;
  color: #fff;
  text-align: center;
}`,
    code: `.list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  width: 190px;
}
.list div {
  width: 90px;
  padding: 24px 0;
  background: #b3400a;
  color: #fff;
  text-align: center;
}`,
    see: ['flex-wrap', 'flex-wrap-wrap', 'vs-flex-wrap-grid', 'why-flex-shrink', 'idea-card-grid'],
    kw: 'flex줄바꿈안됨 flex-wrap안먹힘 다음줄로안내려감 카드여러줄 한줄에다나옴 찌그러짐 여러줄 줄바꿈',
  },
  {
    id: 'why-grid-overflow', name: '똑같이 나눴는데 넘쳐요', ko: '글보다 안 좁아지는 1fr', cat: 'why', lv: 2, kind: 'why',
    easy: '1fr 은 안에 든 글보다 좁아지지 않아요. 긴 메일 주소가 든 칸이 넓어지면서 옆 칸을 상자 밖으로 밀어내요. 1fr 대신 minmax(0, 1fr) 로 적으면 글과 상관없이 똑같이 나눠요.',
    pro: '1fr 은 minmax(auto, 1fr) 을 줄여 적은 것이에요. 이 auto 는 칸에서 끊기지 않는 가장 긴 글의 너비라서, 거기까지 넓힌 다음에야 남은 자리를 나눠요. 아이템에 min-width: 0 을 줘도 풀리지만, 칸 쪽에 적어 두면 무엇이 들어와도 안 밀려요. 좁아진 칸에서 긴 글이 줄을 바꾸려면 overflow-wrap 도 함께 있어야 해요.',
    tips: ['overflow-wrap: break-word 만으로는 칸이 안 줄어요. anywhere 로 바꾸면 1fr 을 그대로 둬도 줄어들어요.', '칸이 셋이면 repeat(3, minmax(0, 1fr)) 로 한 번에 적어요. 큰 사진이나 긴 코드가 든 칸에도 똑같이 들어요.'],
    html: `<div class="grid">
  <div>jeju.trip@example.com</div>
  <div>제주</div>
</div>`,
    bad: `.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  width: 180px;
  border: 4px solid #15181d;
}
.grid div {
  padding: 30px 10px;
  background: #bfd7ff;
  overflow-wrap: break-word;
}`,
    code: `.grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 6px;
  width: 180px;
  border: 4px solid #15181d;
}
.grid div {
  padding: 30px 10px;
  background: #bfd7ff;
  overflow-wrap: break-word;
}`,
    w: 270,
    see: ['fn-minmax', 'grid-three-equal', 'vs-fr-percent', 'why-flex-min-width', 'min-width-0', 'why-long-word'],
    kw: '1fr넘침 grid넘침 grid칸너비다름 똑같이안나뉨 균등분할안됨 그리드삐져나옴 minmax(0,1fr) 긴글',
  },
  {
    id: 'why-grid-area-name', name: '칸이 엉뚱한 데 놓여요', ko: '이름 철자가 다름', cat: 'why', lv: 2, kind: 'why',
    easy: 'grid-area 에 적은 이름이 배치에 없으면 그 칸은 정해 둔 자리 바깥으로 밀려나요. 배치에는 head 인데 header 라고 적은 거예요. 두 이름을 똑같이 맞춰요.',
    pro: '없는 이름을 만나도 그리드는 오류를 내지 않아요. 바깥에 그 이름의 선이 있다고 치고 줄과 칸을 새로 만들어 거기에 놓아요. 대문자와 소문자도 가려요. 하나가 아니라 모든 칸이 어긋났다면 grid-template-areas 가 통째로 버려진 거예요. 줄마다 칸의 수가 다르거나 같은 이름이 네모로 모이지 않으면 그래요.',
    tips: ['grid-area 의 이름에는 따옴표를 안 붙여요. 따옴표는 grid-template-areas 에만 써요.', '개발자 도구의 레이아웃 화면에서 영역 이름 표시를 켜 봐요. 비어 있는 자리의 이름이 짝을 못 찾은 이름이에요.'],
    html: `<div class="page">
  <header>제주</header>
  <nav>목차</nav>
  <main>첫째 날</main>
</div>`,
    bad: `.page {
  display: grid;
  grid-template-areas:
    "head head"
    "menu main";
  gap: 6px;
  width: 190px;
}
.page * { padding: 18px 12px; }
header {
  grid-area: header;
  background: #3451c6;
  color: #fff;
}
nav {
  grid-area: menu;
  background: #ffd65a;
}
main {
  grid-area: main;
  background: #bfd7ff;
}`,
    code: `.page {
  display: grid;
  grid-template-areas:
    "head head"
    "menu main";
  gap: 6px;
  width: 190px;
}
.page * { padding: 18px 12px; }
header {
  grid-area: head;
  background: #3451c6;
  color: #fff;
}
nav {
  grid-area: menu;
  background: #ffd65a;
}
main {
  grid-area: main;
  background: #bfd7ff;
}`,
    see: ['grid-template-areas', 'grid-area', 'vs-grid-areas-lines', 'grid-template-columns', 'idea-devtools'],
    kw: 'grid-area안먹힘 grid-template-areas안먹힘 그리드위치이상함 배치깨짐 영역이름 오타 엉뚱한칸 따옴표',
  },
  {
    id: 'why-gap-ignored', name: '사이가 안 벌어져요', ko: 'flex 나 grid 가 아님', cat: 'why', lv: 2, kind: 'why',
    easy: 'gap 은 flex 나 grid 로 놓은 것들의 사이예요. 그냥 쌓인 블록에는 적어도 아무 일이 없어요. 부모에 display: grid 를 주면 쌓인 모습은 그대로인 채 사이만 벌어져요.',
    pro: '보통 흐름에서 블록 사이는 margin 의 몫이에요. gap 은 플렉스, 그리드, 다단에서만 뜻이 있고, 다단에서는 단과 단 사이만 벌려요. 세로로 쌓기만 할 때는 grid 가 짧아요. flex 는 flex-direction: column 까지 적어야 해요. 크롬과 파이어폭스의 개발자 도구에서는 듣지 않는 gap 이 흐리게 보이고, 옆의 표시에 마우스를 올리면 까닭도 나와요.',
    tips: ['flex 를 줬는데도 그대로면 벌리려는 것이 바로 아래 자식인지 봐요. 한 겹 안쪽에 있는 것까지는 안 닿아요.', '옛 아이폰에서만 붙어 보이면 판을 봐요. 플렉스의 gap 은 사파리 14.1(2021년 4월)부터 들어요.'],
    html: `<div class="list">
  <div>서울</div>
  <div>부산</div>
  <div>제주</div>
</div>`,
    bad: `.list {
  gap: 14px;
  width: 170px;
}
.list div {
  padding: 10px 16px;
  background: #4f7a5a;
  color: #fff;
}`,
    code: `.list {
  display: grid;
  gap: 14px;
  width: 170px;
}
.list div {
  padding: 10px 16px;
  background: #4f7a5a;
  color: #fff;
}`,
    see: ['gap', 'display-grid', 'display-flex', 'vs-gap-margin', 'why-flex-child', 'why-last-margin'],
    kw: 'gap안먹힘 간격안벌어짐 간격안생김 사이띄우기 갭 row-gap column-gap 사파리gap 아이폰gap',
  },
  {
    id: 'why-last-margin', name: '오른쪽 끝이 안 맞아요', ko: '끝에도 붙은 여백', cat: 'why', lv: 2, kind: 'why',
    easy: '칸마다 margin-right 를 주면 맨 끝 칸의 오른쪽에도 여백이 남아요. 그만큼 줄이 왼쪽으로 치우쳐 보여요. margin 을 빼고 부모에 gap 을 주면 칸 사이에만 생겨요.',
    pro: 'margin 은 옆에 누가 있는지 모르고 늘 붙어요. :last-child 로 맨 끝만 0 으로 지워도, 줄이 바뀌면 윗줄의 끝에는 또 남아요. gap 은 줄마다 이웃한 둘 사이에만 생겨서 이런 뒤처리가 필요 없어요. 플렉스나 그리드로 못 바꾸는 곳이면 .card + .card { margin-left: 20px; } 처럼 앞에 형제가 있는 칸에만 줘요.',
    tips: ['가운데로 모은 단추 줄이 조금 왼쪽으로 치우쳐 보이는 것도 끝에 남은 이 여백 때문이에요.', '카드 아래쪽만 유난히 넓어도 같은 일이에요. 마지막 문단의 margin-bottom 이 카드의 padding 에 더해진 거예요.'],
    html: `<div class="list">
  <b>서울</b>
  <b>부산</b>
</div>`,
    bad: `.list {
  display: flex;
  width: 190px;
  background: #ffd65a;
}
.list b {
  flex: 1;
  margin-right: 20px;
  padding: 36px 0;
  background: #3451c6;
  color: #fff;
  text-align: center;
}`,
    code: `.list {
  display: flex;
  gap: 20px;
  width: 190px;
  background: #ffd65a;
}
.list b {
  flex: 1;
  padding: 36px 0;
  background: #3451c6;
  color: #fff;
  text-align: center;
}`,
    see: ['gap', 'vs-gap-margin', 'last-child', 'why-gap-ignored', 'why-margin-collapse'],
    kw: '마지막여백 끝여백 오른쪽여백남음 margin-right 줄안맞음 last-child 카드간격 치우침 정렬틀어짐',
  },
  {
    id: 'why-shadow-clipped', name: '그림자가 뚝 잘려요', ko: '넘치면 자르는 부모', cat: 'why', lv: 2, kind: 'why',
    easy: '그림자는 자리를 차지하지 않고 상자 밖에 그려져요. 그래서 넘친 것을 자르는 부모 안에서는 가장자리에서 뚝 끊겨요. 부모에 그림자가 번질 만큼 padding 을 주면 다 보여요.',
    pro: '자르는 선은 padding 의 바깥 끝이라, padding 을 늘리면 그림자가 놓일 자리가 생겨요. 옆으로 굴리는 카드 줄처럼 overflow-x: auto 만 적은 곳에서도 위아래가 잘려요. 한 축이 auto 면 다른 축도 auto 가 되거든요. 굴릴 일이 없는 상자에 버릇처럼 적은 overflow: hidden 이면 padding 보다 그 줄을 지우는 것이 먼저예요.',
    tips: ['padding 때문에 카드 줄이 안쪽으로 밀렸으면 같은 크기의 음수 margin 으로 제자리에 당겨 놓아요.', '키보드로 옮길 때 보이는 초점 테두리도 같은 선에서 잘려요. Tab 을 눌러 함께 확인해요.'],
    html: `<div class="list">
  <div class="card">제주 여행</div>
</div>`,
    bad: `.list {
  padding: 8px;
  border: 3px solid #3451c6;
  overflow-x: auto;
}
.card {
  padding: 28px 16px;
  border-radius: 12px;
  background: #ffd65a;
  box-shadow: 0 16px 16px rgb(0 0 0 / 0.6);
}`,
    code: `.list {
  padding: 32px;
  border: 3px solid #3451c6;
  overflow-x: auto;
}
.card {
  padding: 28px 16px;
  border-radius: 12px;
  background: #ffd65a;
  box-shadow: 0 16px 16px rgb(0 0 0 / 0.6);
}`,
    w: 250,
    see: ['box-shadow', 'overflow', 'overflow-x', 'overflow-clip-margin', 'why-tooltip-clipped', 'make-scroll-row'],
    kw: '그림자잘림 box-shadow잘림 섀도우잘림 그림자안보임 카드그림자 슬라이더그림자 overflow 음영',
  },
  {
    id: 'why-tooltip-clipped', name: '말풍선이 반만 보여요', ko: '밖을 자르는 부모', cat: 'why', lv: 2, kind: 'why',
    easy: 'overflow: hidden 은 상자 밖으로 나간 것을 잘라요. 카드 위로 띄운 말풍선도 카드 끝에서 잘려 반만 보여요. 카드에서 그 줄을 지우면 말풍선이 다 나와요.',
    pro: 'z-index 를 아무리 높여도 안 나와요. 뒤에 가려진 것이 아니라 잘려 나간 것이거든요. 둥근 모서리에 맞춰 사진을 자르려고 적은 줄이라면, 카드 대신 사진에 border-radius 를 줘요. 굴리는 목록처럼 자르기를 못 없애는 곳이면 popover 로 띄워요. 맨 위 층에 그려져서 어떤 상자에도 안 잘려요.',
    tips: ['overflow-x: hidden 옆에 overflow-y: visible 을 적어도 위로는 못 나와요. 양옆만 자르려면 overflow-x: clip 을 써요.', '자르는 상자에는 position 을 안 주고 그 바깥 상자에 relative 를 줘도 돼요. 기준이 바깥에 있으면 안 잘려요.'],
    html: `<div class="card">
  <b class="tip">맑은 날</b>
  한라산 정상
</div>`,
    bad: `body { padding-top: 24px; }
.card {
  position: relative;
  width: 150px;
  padding: 40px 16px 20px;
  overflow: hidden;
  background: #ffd65a;
}
.tip {
  position: absolute;
  top: -20px;
  left: 16px;
  padding: 8px 16px;
  border-radius: 8px;
  background: #15181d;
  color: #fff;
}`,
    code: `body { padding-top: 24px; }
.card {
  position: relative;
  width: 150px;
  padding: 40px 16px 20px;
  background: #ffd65a;
}
.tip {
  position: absolute;
  top: -20px;
  left: 16px;
  padding: 8px 16px;
  border-radius: 8px;
  background: #15181d;
  color: #fff;
}`,
    w: 220,
    see: ['overflow-hidden', 'make-tooltip', 'why-shadow-clipped', 'idea-containing-block', 'why-z-index-parent', 'html:attr-popover'],
    kw: '툴팁잘림 말풍선잘림 드롭다운잘림 메뉴잘림 팝업잘림 absolute잘림 overflow:hidden 넘친것보이기',
  },
  {
    id: 'why-overflow-absolute', name: '잘라야 하는데 삐져나와요', ko: '기준이 더 바깥에 있음', cat: 'why', lv: 2, kind: 'why',
    easy: 'overflow: hidden 은 그 상자를 기준으로 놓인 것만 잘라요. 안의 요소가 absolute 면 상자에도 position: relative 를 줘야 잘려요.',
    pro: 'position: absolute 인 요소는 position 이 있는 가장 가까운 조상을 기준으로 놓여요. 그 조상이 overflow 를 준 상자보다 바깥이면, 상자는 그 요소를 자르지도 굴리지도 못해요. 거꾸로 펼침 메뉴가 잘려서 곤란할 때는 이 성질을 써요. 기준을 바깥 상자에 두면 메뉴가 잘리지 않고 나와요.',
    tips: ['굴리는 목록에서도 같아요. 목록을 굴려도 이름표만 제자리에 떠 있으면 목록에 position: relative 가 빠진 거예요.', 'position: fixed 인 요소는 상자에 relative 를 줘도 안 잘려요. 상자가 아니라 화면을 기준으로 놓이기 때문이에요.'],
    html: `<div class="card">
  <i class="sun"></i>
  제주 맑음
</div>`,
    bad: `.card {
  overflow: hidden;
  width: 130px;
  height: 90px;
  margin: 20px auto;
  background: #1f2a5c;
  color: #fff;
}
.sun {
  position: absolute;
  width: 80px;
  height: 80px;
  margin: -26px 0 0 84px;
  border-radius: 50%;
  background: #ffd65a;
}`,
    code: `.card {
  position: relative;
  overflow: hidden;
  width: 130px;
  height: 90px;
  margin: 20px auto;
  background: #1f2a5c;
  color: #fff;
}
.sun {
  position: absolute;
  width: 80px;
  height: 80px;
  margin: -26px 0 0 84px;
  border-radius: 50%;
  background: #ffd65a;
}`,
    see: ['overflow', 'position-absolute', 'position-relative', 'why-absolute-far', 'why-tooltip-clipped', 'why-shadow-clipped'],
    kw: 'overflow:hidden안먹힘 overflow안먹힘 안잘림 absolute안잘림 자르기안됨 밖으로나옴 넘침 둥근모서리밖',
  },
  {
    id: 'why-scroll-none', name: '스크롤이 안 생겨요', ko: '높이를 안 정함', cat: 'why', lv: 2, kind: 'why',
    easy: 'overflow: auto 는 넘칠 때만 스크롤을 붙여요. 높이를 안 정한 상자는 내용만큼 늘어나서 넘칠 일이 없어요. max-height 를 주면 거기서 멈추고 나머지는 굴려서 봐요.',
    pro: '높이의 초깃값 auto 는 내용을 다 담는 높이예요. height 로 못 박으면 줄이 적을 때도 빈자리가 남아서, 목록에는 대개 max-height 가 알맞아요. 화면에 맞추려면 max-height: 60dvh 처럼 적어요. 퍼센트는 부모의 높이가 정해져 있을 때만 들어요. 목록이 플렉스 칸 안에 들어 있으면 그 칸의 min-height 까지 봐야 해요.',
    tips: ['옆으로 굴리려는 것이면 높이가 아니라 줄바꿈을 봐요. white-space: nowrap 이나 flex-shrink: 0 이 있어야 옆으로 넘쳐요.', '맥과 휴대폰에서는 막대가 굴릴 때만 보여요. 안 보인다고 안 되는 것이 아니니 먼저 밀어 봐요.'],
    html: `<ul>
  <li>서울</li>
  <li>부산</li>
  <li>제주</li>
  <li>강릉</li>
  <li>전주</li>
</ul>`,
    bad: `ul {
  width: 160px;
  margin: 0;
  padding: 0;
  overflow: auto;
  background: #ffe9a8;
  list-style: none;
}
li {
  padding: 10px 16px;
  border-bottom: 2px solid #fff;
}`,
    code: `ul {
  width: 160px;
  max-height: 120px;
  margin: 0;
  padding: 0;
  overflow: auto;
  background: #ffe9a8;
  list-style: none;
}
li {
  padding: 10px 16px;
  border-bottom: 2px solid #fff;
}`,
    views: [`<style>${WIN}
.room { height: 196px; }
.win { width: 176px; height: 140px; }
.win::after { content: ''; position: absolute; inset: -3px; border: 3px solid #15181d; border-radius: 10px; }
.row { left: 14px; right: 14px; height: 34px; padding: 7px 12px; border-bottom: 2px solid #fff; background: #ffd65a; }
.out { background: #ffefc2; color: #7a6a35; }</style>
<div class="room"><div class="win"><i class="row" style="top: 14px">서울</i><i class="row" style="top: 48px">부산</i><i class="row" style="top: 82px">제주</i><i class="row out" style="top: 116px">강릉</i><i class="row out" style="top: 150px">전주</i></div></div>`,
    `<style>${WIN}
.room { height: 196px; }
.win { width: 176px; height: 140px; }
.box { inset: 14px 14px auto; height: 86px; overflow: hidden; background: #ffd65a; }
.row { left: 0; right: 0; height: 34px; padding: 7px 12px; border-bottom: 2px solid #fff; }
.bar { top: 4px; right: 4px; width: 8px; height: 44px; }
.line { left: 14px; bottom: 14px; width: 90px; height: 8px; background: #cdd2da; }</style>
<div class="room"><div class="win"><i class="box"><i class="row" style="top: 0">서울</i><i class="row" style="top: 34px">부산</i><i class="row" style="top: 68px">제주</i><i class="bar"></i></i><i class="line"></i></div></div>`],
    see: ['overflow-auto', 'max-height', 'why-scroll-flex', 'why-height-percent', 'overflow', 'unit-dvh'],
    kw: '스크롤안생김 스크롤안됨 overflow안먹힘 overflow:auto안먹힘 스크롤바안나옴 목록스크롤 안굴러감 max-height',
  },
  {
    id: 'why-scroll-flex', name: '목록이 바닥을 뚫고 가요', ko: '내용보다 안 낮아지는 칸', cat: 'why', lv: 2, kind: 'why',
    easy: '세로로 쌓은 플렉스의 가운데 칸은 안에 든 목록보다 낮아지지 않아요. overflow: auto 를 줘도 굴러가지 않고 꼬리말까지 밀어내요. 그 칸에 min-height: 0 을 주면 굴러가요.',
    pro: 'flex: 1 은 남는 높이만큼 되라는 뜻이지만, 아이템의 min-height 가 auto 라서 내용의 높이가 바닥이 돼요. 0 으로 풀어야 칸이 남는 높이로 줄고, 그때 안의 목록이 넘쳐서 굴릴 것이 생겨요. overflow: auto 를 준 목록이 바로 플렉스 아이템이면 저절로 0 이에요. 그래서 main 같은 태그로 한 겹 감싼 뒤에 생기는 일이 많아요.',
    tips: ['겹이 여럿이면 맨 바깥에서 목록까지 내려가며 모든 칸에 min-height: 0 을 줘요.', '맨 바깥 상자는 min-height 가 아니라 height: 100dvh 로 정해요. min-height 면 목록을 따라 바깥도 늘어나요.'],
    html: `<div class="app">
  <main>
    <div class="list">
      <p>서울</p>
      <p>부산</p>
      <p>제주</p>
    </div>
  </main>
  <b>지도 보기</b>
</div>`,
    bad: `.app {
  display: flex;
  flex-direction: column;
  width: 180px;
  height: 100px;
  border: 4px solid #15181d;
}
.app main {
  flex: 1;
}
.list {
  height: 100%;
  overflow: auto;
  background: #dbe1ff;
}
.list p {
  margin: 0;
  padding: 6px 14px;
}
.app b {
  padding: 6px 14px;
  background: #3451c6;
  color: #fff;
}`,
    code: `.app {
  display: flex;
  flex-direction: column;
  width: 180px;
  height: 100px;
  border: 4px solid #15181d;
}
.app main {
  flex: 1;
  min-height: 0;
}
.list {
  height: 100%;
  overflow: auto;
  background: #dbe1ff;
}
.list p {
  margin: 0;
  padding: 6px 14px;
}
.app b {
  padding: 6px 14px;
  background: #3451c6;
  color: #fff;
}`,
    w: 280,
    see: ['min-height', 'overflow-auto', 'why-scroll-none', 'why-flex-min-width', 'make-app-shell', 'make-chat-layout'],
    kw: 'flex스크롤안됨 채팅스크롤안됨 min-height:0 꼬리말밀림 푸터밀림 화면넘침 목록스크롤 column',
  },
  {
    id: 'why-table-width', name: '표 칸 너비가 제멋대로예요', ko: '글에 맞추는 표', cat: 'why', lv: 2, kind: 'why',
    easy: 'th 에 width: 50% 를 적어도 표는 긴 글이 든 열부터 넓혀요. 표에 table-layout: fixed 를 주면 글을 보지 않고 적은 너비대로 나눠요. 표의 width 도 함께 적어야 들어요.',
    pro: '초깃값 auto 에서 칸의 width 는 부탁일 뿐이에요. 브라우저는 모든 줄을 다 읽고 끊기지 않는 가장 긴 글이 들어갈 자리부터 챙겨요. fixed 는 col 과 첫 줄의 너비만 보고 바로 정해요. 대신 긴 글이 칸 밖으로 나갈 수 있으니 overflow-wrap: break-word 를 같이 줘요. 줄이 수천 개인 표도 다 읽기 전에 그리기 시작해요.',
    tips: ['너비는 첫 줄의 칸이나 col 에 적어요. fixed 에서 둘째 줄부터 적은 너비는 안 봐요.', '첫 줄이 colspan 으로 합친 제목이면 모든 열이 똑같이 나뉘어요. colgroup 을 넣고 col 마다 너비를 적어요.'],
    html: `<table>
  <tr><th>도시</th><th>메일</th></tr>
  <tr><td>부산</td><td>busan.trip@example.com</td></tr>
</table>`,
    bad: `table {
  width: 220px;
  border-collapse: collapse;
}
th, td {
  padding: 10px 5px;
  border: 3px solid #3451c6;
  overflow-wrap: break-word;
}
th {
  width: 50%;
  background: #bfd7ff;
}`,
    code: `table {
  table-layout: fixed;
  width: 220px;
  border-collapse: collapse;
}
th, td {
  padding: 10px 5px;
  border: 3px solid #3451c6;
  overflow-wrap: break-word;
}
th {
  width: 50%;
  background: #bfd7ff;
}`,
    see: ['table-layout', 'table-fixed', 'overflow-wrap', 'html:col', 'make-table-scroll', 'why-long-word'],
    kw: 'td너비안먹힘 표너비안먹힘 td너비고정 칸너비안먹힘 열너비 th너비 칸너비고정 표깨짐 table',
  },
  {
    id: 'why-center-off', name: '가운데에서 비켜나 있어요', ko: '모서리가 가운데에 옴', cat: 'why', lv: 2, kind: 'why',
    easy: 'top: 50% 와 left: 50% 는 상자의 왼쪽 위 모서리를 한가운데에 놓아요. 그래서 제 크기의 반만큼 오른쪽 아래로 비켜나요. translate: -50% -50% 를 더해 그만큼 되돌려요.',
    pro: '같은 50% 여도 재는 것이 달라요. top 과 left 는 기준 상자의 크기로, translate 는 자기 크기로 재요. 그래서 글이 바뀌어 상자가 커져도 늘 한가운데예요. 옛 코드에 자주 보이는 transform: translate(-50%, -50%) 도 같은 일을 해요. 크기를 정해 둔 상자라면 inset: 0 과 margin: auto 로도 가운데에 와요.',
    tips: ['margin-left: -60px 처럼 반을 px 로 빼 둔 코드는 글이 바뀌면 다시 어긋나요. translate 의 퍼센트로 바꿔요.', '글이 너무 일찍 줄을 바꾸면 width: max-content 를 더해요. left: 50% 부터 오른쪽 끝까지만 쓸 수 있어서 그래요.'],
    html: `<div class="map">
  <b class="pin">한라산</b>
</div>`,
    bad: `.map {
  position: relative;
  width: 180px;
  height: 150px;
  background:
    linear-gradient(90deg, #0000 49%, #8f9fdc 49% 51%, #0000 51%),
    linear-gradient(#0000 49%, #8f9fdc 49% 51%, #0000 51%),
    #dbe1ff;
}
.pin {
  position: absolute;
  top: 50%;
  left: 50%;
  padding: 14px 16px;
  background: #b3400a;
  color: #fff;
}`,
    code: `.map {
  position: relative;
  width: 180px;
  height: 150px;
  background:
    linear-gradient(90deg, #0000 49%, #8f9fdc 49% 51%, #0000 51%),
    linear-gradient(#0000 49%, #8f9fdc 49% 51%, #0000 51%),
    #dbe1ff;
}
.pin {
  position: absolute;
  top: 50%;
  left: 50%;
  translate: -50% -50%;
  padding: 14px 16px;
  background: #b3400a;
  color: #fff;
}`,
    see: ['translate', 'idea-center', 'vs-center-ways', 'inset-0', 'position-absolute', 'why-transform-overwrite'],
    kw: '가운데안맞음 정가운데안됨 absolute가운데 top50%left50% 치우침 translate(-50%,-50%) 모달가운데 중앙정렬',
  },
  {
    id: 'why-aspect-ratio', name: '비율대로 안 나와요', ko: '너비와 높이를 다 적음', cat: 'why', lv: 2, kind: 'why',
    easy: 'aspect-ratio 는 너비와 높이 가운데 안 적은 쪽을 셈해 줘요. 둘 다 적으면 셈할 것이 없어서 무시돼요. height 를 지우면 너비에 맞춰 높이가 저절로 나와요.',
    pro: '비율은 auto 로 남은 쪽만 채우고, 적은 크기에는 언제나 져요. height 를 안 적었는데도 어긋나면 다른 것이 높이를 정한 거예요. 플렉스가 키를 맞추려고 늘렸거나, min-height 가 있거나, 안의 글이 넘친 거예요. 글이 넘치면 비율보다 글이 먼저라 상자가 길어져요. 이때 min-height: 0 을 주면 비율은 지키고 글만 밖으로 넘쳐요.',
    tips: ['img 는 HTML 의 height 속성도 높이로 쳐요. 비율로 맞추려면 CSS 에 height: auto 를 함께 적어요.', '모양이 뒤집혀 나오면 차례를 봐요. 너비가 앞, 높이가 뒤라서 가로로 긴 칸은 16 / 9 예요.'],
    html: `<div class="photo"></div>`,
    bad: `.photo {
  width: 150px;
  height: 56px;
  aspect-ratio: 1;
  background: url(mountain.svg) center / cover;
}`,
    code: `.photo {
  width: 150px;
  aspect-ratio: 1;
  background: url(mountain.svg) center / cover;
}`,
    see: ['aspect-ratio', 'aspect-square', 'why-image-stretch', 'vs-aspect-padding', 'object-fit', 'html:why-image-squashed'],
    kw: 'aspect-ratio안먹힘 비율안맞음 비율안먹힘 정사각형안됨 가로세로비율 16:9 높이자동 찌그러짐',
  },
  {
    id: 'why-column-break', name: '카드가 반으로 잘려요', ko: '카드 속에서 나뉜 단', cat: 'why', lv: 2, kind: 'why',
    easy: 'columns 는 글을 신문처럼 여러 단으로 흘려보내요. 단이 끝나는 자리에 카드가 걸리면 카드 한가운데서 끊겨 옆 단으로 넘어가요. 카드에 break-inside: avoid 를 주면 통째로 옮겨 가요.',
    pro: '브라우저는 모든 단의 높이가 비슷해지는 곳에서 끊어요. 그 자리가 상자 안이어도 테두리와 배경까지 두 조각으로 갈라요. avoid 를 주면 갈라지지 않는 대신 단마다 높이가 조금씩 달라져요. 꼭 지키라는 값은 아니라서 카드가 단 하나보다 길면 그래도 잘려요.',
    tips: ['차례는 왼쪽 단을 다 채운 뒤 옆 단으로 가요. 옆으로 읽혀야 하는 카드 목록이면 columns 대신 그리드를 써요.', '제목만 단 끝에 남고 본문이 넘어가면, 제목과 첫 문단을 한 상자로 묶고 그 상자에 break-inside: avoid 를 줘요.'],
    html: `<div class="list">
  <div class="card">서울<br>비</div>
  <div class="card">부산<br>흐림</div>
  <div class="card">제주<br>맑음</div>
</div>`,
    bad: `.list {
  columns: 2;
  column-gap: 10px;
  width: 190px;
}
.card {
  margin-bottom: 10px;
  padding: 14px 16px;
  border: 4px solid #4f7a5a;
  background: #ffe9a8;
}`,
    code: `.list {
  columns: 2;
  column-gap: 10px;
  width: 190px;
}
.card {
  break-inside: avoid;
  margin-bottom: 10px;
  padding: 14px 16px;
  border: 4px solid #4f7a5a;
  background: #ffe9a8;
}`,
    see: ['break-inside-avoid', 'break-inside', 'columns', 'column-count', 'vs-columns-grid'],
    kw: 'columns잘림 column-count잘림 카드잘림 상자잘림 단나누기 메이슨리 masonry 벽돌쌓기 다단 끊김',
  },
  {
    id: 'why-border-width', name: '올리면 옆 칸이 밀려요', ko: '갑자기 생긴 테두리', cat: 'why', lv: 2, kind: 'why',
    easy: ':hover 에서 테두리가 새로 생기면 그 두께만큼 칸이 커져서 옆 칸을 밀어요. 평소에도 같은 두께의 투명한 테두리를 둘러 두면, 올렸을 때 색만 바뀌고 자리는 그대로예요.',
    pro: '4px 테두리는 양쪽에 생기니 칸은 가로와 세로로 8px 씩 커져요. 너비를 안 정한 칸은 내용에 테두리를 더해 커지는 것이라 box-sizing: border-box 를 줘도 똑같이 밀려요. 자리를 안 차지하는 것으로 바꾸는 길도 있어요. outline 이나 box-shadow: inset 0 0 0 4px 로 그리면 평소의 규칙은 안 건드려도 돼요.',
    tips: ['올렸을 때 글자를 굵게 해도 옆이 밀려요. 한글은 대개 그대로지만 영어와 숫자는 굵은 글자가 더 넓거든요. 색이나 밑줄로 바꾸는 편이 잔잔해요.', '조금 커지게 하고 싶으면 width 말고 scale: 1.05 를 써요. 그려진 모습만 커지고 옆 칸은 안 움직여요.'],
    html: `<b class="tab">서울</b>
<b class="tab">부산</b>
<b class="tab">제주</b>`,
    bad: `.tab {
  display: inline-block;
  padding: 12px 16px;
  background: #dbe1ff;
}
.tab:hover {
  border: 4px solid #3451c6;
}`,
    code: `.tab {
  display: inline-block;
  padding: 12px 16px;
  border: 4px solid transparent;
  background: #dbe1ff;
}
.tab:hover {
  border: 4px solid #3451c6;
}`,
    views: [`<style>small { color: #5b6270; }
.row { position: relative; display: flex; gap: 6px; width: max-content; margin-bottom: 14px; }
.tab { padding: 8px 12px; background: #bfd7ff; }
.on { border: 6px solid #3451c6; }
.end::after { content: ''; position: absolute; top: -4px; right: -2px; height: 130px; border-right: 2px dashed #b3400a; }
svg { position: absolute; top: 30px; left: 34px; width: 16px; }</style>
<small>평소</small>
<div class="row end"><b class="tab">서울</b><b class="tab">부산</b><b class="tab">제주</b></div>
<small>올렸을 때</small>
<div class="row"><b class="tab on">서울</b><b class="tab">부산</b><b class="tab">제주</b><svg viewBox="-1 -1 14 20"><path d="M0 0v15l4-3.4 2.6 6 2.6-1.2-2.7-5.8H12z" fill="#15181d" stroke="#fff"/></svg></div>`,
    `<style>small { color: #5b6270; }
.row { position: relative; display: flex; gap: 6px; width: max-content; margin-bottom: 14px; }
.tab { padding: 8px 12px; border: 6px solid #bfd7ff; background: #bfd7ff; }
.row .on { border-color: #3451c6; }
.end::after { content: ''; position: absolute; top: -4px; right: -2px; height: 142px; border-right: 2px dashed #b3400a; }
svg { position: absolute; top: 30px; left: 34px; width: 16px; }</style>
<small>평소</small>
<div class="row end"><b class="tab">서울</b><b class="tab">부산</b><b class="tab">제주</b></div>
<small>올렸을 때</small>
<div class="row"><b class="tab on">서울</b><b class="tab">부산</b><b class="tab">제주</b><svg viewBox="-1 -1 14 20"><path d="M0 0v15l4-3.4 2.6 6 2.6-1.2-2.7-5.8H12z" fill="#15181d" stroke="#fff"/></svg></div>`],
    see: ['border-transparent', 'vs-border-outline', 'outline', 'shadow-ring', 'hover', 'idea-hover-touch'],
    kw: 'hover테두리밀림 border밀림 hover움직임 흔들림 덜컹거림 버튼밀림 옆으로밀림 레이아웃흔들림',
  },
  {
    id: 'why-percent-padding', name: '위아래가 너무 길어져요', ko: '너비로 잰 퍼센트', cat: 'why', lv: 2, kind: 'why',
    easy: 'padding 의 퍼센트는 위아래도 부모의 너비로 재요. 납작한 띠에 25% 를 주면 띠 너비의 4분의 1 씩이 위와 아래에 붙어서 띠를 뚫고 나가요. 위아래는 px 로 적어요.',
    pro: '높이로 재면 끝이 안 나요. padding 이 커지면 부모가 길어지고, 그러면 padding 이 또 커지거든요. 그래서 네 쪽 모두 담는 블록의 너비로 재기로 정했고 margin 도 같아요. 넓은 화면에서 위아래가 유난히 휑해지는 것도 이 때문이에요. 옛 코드의 padding-top: 56.25% 는 이 규칙을 거꾸로 이용해 16 대 9 칸을 만든 거예요.',
    tips: ['세로 가운데에 놓으려고 셈한 퍼센트라면 띠에 align-content: center 를 줘요. 여백을 셈할 일이 없어요. 사파리는 17.4 부터 들어요.', 'top 과 bottom 의 퍼센트는 높이로 재요. padding 과 섞어 적었다면 둘의 기준이 다른 것부터 봐요.'],
    html: `<div class="banner">
  <p>겨울 여행</p>
</div>`,
    bad: `.banner {
  width: 190px;
  height: 80px;
  border: 4px solid #1f2a5c;
}
.banner p {
  margin: 0;
  padding: 25% 0;
  background: #ffd65a;
  text-align: center;
}`,
    code: `.banner {
  width: 190px;
  height: 80px;
  border: 4px solid #1f2a5c;
}
.banner p {
  margin: 0;
  padding: 28px 0;
  background: #ffd65a;
  text-align: center;
}`,
    w: 236,
    see: ['idea-percentage', 'unit-percent', 'padding', 'vs-aspect-padding', 'why-height-percent'],
    kw: 'padding퍼센트 padding% 위아래여백퍼센트 세로여백 높이기준안됨 너무길어짐 56.25% 너비기준',
  },
  {
    id: 'why-inset-width', name: '띠가 글자만큼만 깔려요', ko: '내용만큼 줄어든 너비', cat: 'why', lv: 2, kind: 'why',
    easy: 'position: absolute 로 띄운 상자는 부모를 채우지 않고 글자만큼만 넓어요. left: 0 옆에 right: 0 까지 적으면 양 끝을 잡아당겨 사진 끝까지 깔려요.',
    pro: '보통 블록은 담는 블록의 너비를 채우지만, 띄운 블록은 내용에 맞춰 줄어들어요. left 와 right 를 둘 다 적고 width 를 비워 두면 그 사이가 곧 너비예요. width: 100% 로도 넓어지지만 padding 이 더해져 사진 밖으로 나가요. 위아래까지 덮는 층이면 inset: 0 한 줄로 끝나요. fixed 로 띄운 머리말도 똑같아요.',
    tips: ['img 는 양 끝을 잡아도 제 크기 그대로예요. 사진을 띄워 채울 때는 width: 100% 와 height: 100% 를 따로 적어요.', '양 끝을 다 적었는데도 좁으면 width 나 max-width 가 어디 적혀 있는지 봐요. 그쪽이 먼저예요.'],
    html: `<div class="photo">
  <img src="night.svg" alt="밤하늘" width="110" height="154">
  <p>별 보기</p>
</div>`,
    bad: `.photo {
  position: relative;
  width: 110px;
}
.photo img { display: block; }
.photo p {
  position: absolute;
  bottom: 0;
  left: 0;
  margin: 0;
  padding: 8px 10px;
  background: #ffd65a;
}`,
    code: `.photo {
  position: relative;
  width: 110px;
}
.photo img { display: block; }
.photo p {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  margin: 0;
  padding: 8px 10px;
  background: #ffd65a;
}`,
    see: ['position-absolute', 'inset', 'inset-0', 'why-absolute-far', 'why-width-overflow', 'position-fixed'],
    kw: 'absolute너비 absolute너비안채워짐 width100%안먹힘 꽉안참 가로꽉차게 fixed너비 헤더너비 left right 캡션',
  },
] satisfies CssEntry[]

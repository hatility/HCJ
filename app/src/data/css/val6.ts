// 값 하나씩 · 테두리와 그림자 · 배경 · 가리개 · 입체와 움직임. name 은 '속성: 값' 이고, 무대의 첫 값이 그 값이에요
import type { CssEntry } from '../../types'
import { PIC } from '../stage'

const svg = (w: number, h: number, body: string) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>${body}</svg>`)
const SUN = svg(56, 56, "<g stroke='#e08a00' stroke-width='5' stroke-linecap='round'><path d='M28 4v6M28 46v6M4 28h6M46 28h6M11 11l4 4M41 41l4 4M45 11l-4 4M15 41l-4 4'/></g><circle cx='28' cy='28' r='13' fill='#ffc93c'/>")
// 공책 왼쪽의 고리 한 칸 (구멍과 쇠고리)
const RING = svg(36, 28, "<circle cx='26' cy='16' r='6' fill='#4a5268'/><path d='M0 10C8 4 20 4 26 15' fill='none' stroke='#5b6fc4' stroke-width='6' stroke-linecap='round'/>")
// 옆으로 긴 사진: 왼쪽에 배, 가운데에 등대, 오른쪽에 구름
const COAST = svg(360, 120, "<rect width='360' height='120' fill='#bfd7ff'/><path d='M0 84h360v36H0Z' fill='#3f7fc4'/><path d='M136 90q44-26 88 0Z' fill='#4f7a5a'/><path d='m168 80 5-54h14l5 54Z' fill='#fff'/><path d='m171 62 1-13h16l1 13ZM173 35l1-9h12l1 9Z' fill='#d9432f'/><path d='M172 26h16l-3-12h-10Z' fill='#ffd65a'/><path d='M170 15 180 6l10 9Z' fill='#16205e'/><path d='M22 86h52l-9 14H31Z' fill='#b3400a'/><path d='M47 82V40l24 42ZM43 82V50L25 82Z' fill='#fff'/><path d='M288 60a14 14 0 0 1 4-27 20 20 0 0 1 38 3 12 12 0 0 1 3 24Z' fill='#fff'/>")
// 16×16 도트 우산
const UMBRELLA = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAXklEQVR42mNgwAPEFOL+gzADqQCm8aaBPxgTbRC6RhCAsQkahKwRm2Z0g/AagE8zVgPQbScGoxhCkQHYQpsUPjzkkZ2EzMclR1TUkp2QhrAB+AKTJANICmlChhBSDwDusO41ydYq5QAAAABJRU5ErkJggg=='

export default [
  // ── 테두리와 그림자
  {
    id: 'border-ridge', name: 'border-style: ridge', ko: '솟아오른 선', cat: 'border', lv: 3, kind: 'val',
    easy: '선의 한가운데가 산등성이처럼 솟아 보이는 테두리예요. 창틀이나 나무 표지판처럼 도톰한 틀을 그림 없이 만들 때 써요.',
    pro: '굵기를 반으로 나눠 위와 왼쪽은 바깥 절반을 밝게, 안쪽 절반을 어둡게 칠해요. 아래와 오른쪽은 그 반대예요. outset 은 상자가 통째로 튀어나와 보이고, 이 값은 선만 솟아 보여요. 2px 이면 절반이 1px 씩이라 솟은 느낌이 거의 안 나요. 8px 은 넘어야 도톰해요.',
    tips: ['밝은 쪽이 바탕과 비슷하면 선의 절반이 사라진 것처럼 보여요. 흰 바탕에는 중간 밝기의 색을 골라요.', '적지도 않은 ridge 가 표에 나오면 칸의 inset 이에요. border-collapse: collapse 로 합친 표는 inset 을 이 모양으로 그려요.'],
    demo: {
      html: `<div class="window">
  <i class="box"></i>
  <i class="box"></i>
  <i class="box"></i>
  <i class="box"></i>
</div>`,
      css: `.window { display: grid; grid-template-columns: 110px 110px; width: max-content; background: radial-gradient(circle at 74% 26%, #ffc93c 16px, #0000 17px), radial-gradient(70px 40px at 30% 100%, #4f7a5a 98%, #0000), radial-gradient(90px 26px at 78% 100%, #6f9d7a 98%, #0000), linear-gradient(#7db4ff, #e3f0ff); }
.box { height: 46px; }`,
      base: 'border-width: 12px; border-color: #c98a4b',
      prop: 'border-style',
      vals: [['ridge', '창살이 도톰하게 솟아요'], ['groove', '창살에 홈이 파여요'], ['outset', '유리 넉 장이 따로 튀어나와요'], ['solid', '종이를 오려 붙인 듯 납작해요']],
    },
    see: ['border-style', 'border-groove', 'border-outset', 'border-image', 'border-collapse', 'make-wood'],
    kw: '릿지 볼록한 테두리 솟은 테두리 액자 창틀 나무틀 입체 테두리 레트로 옛날 홈페이지',
  },
  {
    id: 'border-outset', name: 'border-style: outset', ko: '튀어나온 상자', cat: 'border', lv: 3, kind: 'val',
    easy: '상자가 앞으로 튀어나온 것처럼 보이는 테두리예요. 키보드의 키나 옛날 프로그램의 단추처럼 눌러 보고 싶은 모양을 선 하나로 내요.',
    pro: '위와 왼쪽은 밝게, 아래와 오른쪽은 어둡게 칠해요. 꾸미지 않은 button 에도 2px outset 이 들어 있는데, 평소에는 기기가 그린 모습에 가려 안 보여요. 배경색이나 테두리를 하나라도 적으면 기기의 모습이 벗겨지면서 드러나요. 단추를 누르는 동안에는 브라우저가 inset 으로 바꿔서 쏙 들어가 보여요.',
    tips: ['단추에 배경색만 줬는데 옛날 단추처럼 테가 생기면 이 값이에요. border: 0 이나 border: 1px solid 로 다시 정해요.', '직접 만든 키라면 :active 에 border-style: inset 을 줘요. 누르는 동안 들어가 보여요.', '키보드의 키는 kbd 태그로 감싸요. 꾸밈을 다 걷어 내도 키라는 뜻이 남아요.'],
    demo: {
      html: `<div class="keys">
  <kbd class="box">Ctrl</kbd> + <kbd class="box">C</kbd>
  <p>고른 글 복사하기</p>
</div>`,
      css: `.keys { font-size: 24px; font-weight: 700; }
.keys p { margin: 12px 0 0; font-size: 15px; }
.box { display: inline-block; padding: 8px 16px; background: #e9edf6; color: #16205e; font: inherit; }`,
      base: 'border-width: 7px; border-color: #aab4d0',
      prop: 'border-style',
      vals: [['outset', '키가 앞으로 튀어나와요'], ['inset', '꾹 눌러 들어간 키예요'], ['ridge', '키는 납작하고 테만 솟아요'], ['solid', '이름표처럼 납작해요']],
    },
    see: ['border-style', 'border-inset', 'border-ridge', 'appearance', 'make-keycap', 'make-btn-3d', 'html:kbd'],
    kw: '아웃셋 튀어나온 버튼 볼록한 단추 키보드 키 모양 버튼 테두리 생김 배경색 바꾸면 테두리 옛날 버튼',
  },
  {
    id: 'border-none', name: 'border: none', ko: '테두리 없애기', cat: 'border', lv: 2, kind: 'val',
    easy: '테두리를 아예 없애요. 입력 칸이나 단추, iframe 처럼 브라우저가 미리 선을 둘러 둔 것을 내 모양으로 바꿀 때 맨 먼저 적어요.',
    pro: '모양이 none 이면 굵기도 0 으로 셈해서, 지운 선만큼 상자가 작아져요. border: 0 으로 적어도 모양이 none 으로 돌아가니 결과가 같아요. 브라우저는 input 과 iframe 에 2px inset, button 에 2px outset, fieldset 에 2px groove 를 미리 줘요. 지도를 넣은 iframe 의 회색 테가 그것이에요. border-bottom: none 처럼 한쪽만 지울 수도 있어요.',
    tips: ['입력 칸의 테를 지웠다면 배경색이나 감싼 상자의 선을 남겨요. 어디에 적는지 보여야 해요.', '합친 표의 칸에 주면 옆 칸의 선이 그대로 나와요. none 이 가장 약해서예요. 그 자리를 비우려면 hidden 을 써요.', 'outline: none 까지 같이 지우지는 말아요. 키보드로 들어온 칸이 어디인지 안 보여요.'],
    demo: {
      html: `<div class="bars">
  <small>브라우저가 준 대로</small>
  <div class="bar"><input value="제주 날씨" aria-label="찾는 말"><b>찾기</b></div>
  <small>이 값을 준 칸</small>
  <div class="bar"><input class="box" value="제주 날씨" aria-label="찾는 말"><b>찾기</b></div>
</div>`,
      css: `.bars { width: 236px; text-align: left; color: #555; }
.bar { display: flex; gap: 8px; margin: 2px 0 12px; padding: 5px 5px 5px 18px; border: 2px solid #3451c6; border-radius: 99px; background: #fff; }
.bar b { padding: 6px 14px; border-radius: 99px; background: #3451c6; color: #fff; }
input { flex: 1; min-width: 0; padding: 4px; background: #fff; color: #1b1d22; font: inherit; }`,
      prop: 'border',
      vals: [['none', '칸의 테가 사라져 바깥 상자와 하나로 보여요'], ['2px inset gray', '브라우저가 미리 둘러 둔 선이에요'], ['2px dashed #b3400a', '지우는 대신 다른 선으로 바꿨어요']],
    },
    see: ['border', 'border-style', 'border-transparent', 'border-collapse', 'idea-form-style', 'html:iframe', 'html:input'],
    kw: '테두리 없애기 지우기 보더 제거 border 0 아이프레임 테두리 인풋 테두리 버튼 선 안사라짐',
  },
  {
    id: 'border-transparent', name: 'border-color: transparent', ko: '자리만 남긴 테두리', cat: 'border', lv: 2, kind: 'val',
    easy: '테두리의 자리는 두고 색만 안 보이게 해요. 마우스를 올리거나 고른 뒤에 선이 나타나는 메뉴가 덜컥 밀리지 않게 미리 깔아 둬요.',
    pro: '굵기가 남아서 상자의 크기와 글의 자리가 달라지지 않아요. 배경은 본래 테두리 밑까지 칠해져서, 선 자리에는 상자의 배경색이 나와요. background-clip: padding-box 를 주면 그 자리까지 비어 뒤의 것이 비쳐요. 고대비 테마에서는 브라우저가 테두리 색을 시스템 색으로 바꿔서 이 선이 드러나요. 배경색만으로 모양을 낸 단추에 깔아 두면 그때도 누를 곳이 보여요.',
    tips: ['그라디언트 배경이면 선 자리에 반대쪽 끝의 색이 끼어들어요. background-origin: border-box 를 같이 주면 이어져요.', '너비와 높이가 0 인 상자에 굵은 선을 두르고 세 쪽을 투명하게 하면 세모가 남아요.', '없앤 것이 아니라 안 보이는 것이에요. 자리까지 비우려면 border: none 을 써요.'],
    demo: {
      html: `<div class="photo">
  <div class="box">제주 여행<br><small>테두리 16px</small></div>
</div>`,
      css: `.photo { display: grid; place-items: center; width: 240px; height: 148px; background: url("${PIC}") center / cover; }
.box { padding: 10px 24px; background: #fff; background-clip: padding-box; outline: 2px dashed #16205e; font-size: 20px; font-weight: 700; line-height: 1.4; }
.box small { font-size: 13px; font-weight: 400; }`,
      base: 'border-width: 16px; border-style: solid',
      prop: 'border-color',
      vals: [['transparent', '흰 종이와 점선 사이로 사진이 비쳐요'], ['#ffd65a', '선이 나타나도 글은 제자리예요'], ['#ffffff80', '반투명한 선. 유리 틀처럼 보여요']],
    },
    see: ['border-color', 'border-none', 'background-clip', 'background-origin', 'make-triangle', 'mq-forced-colors', 'vs-border-outline'],
    kw: '투명 테두리 트랜스페어런트 호버하면 밀림 흔들림 덜컥거림 삼각형 만들기 고대비 자리 남기기',
  },
  {
    id: 'radius-circle', name: 'border-radius: 50%', ko: '동그라미 만들기', cat: 'border', lv: 2, kind: 'val',
    easy: '정사각형을 동그라미로 만들어요. 얼굴 사진, 알림 점, 그림만 든 단추에 가장 많이 써요. 옆으로 긴 상자에 주면 달걀 모양이 돼요.',
    pro: '퍼센트는 가로 반지름을 너비로, 세로 반지름을 높이로 재요. 그래서 너비와 높이가 같아야 동그라미예요. 100% 로 적어도 이웃한 모서리끼리 부딪쳐 절반으로 줄어드니 50% 와 똑같아요. 깎인 귀퉁이는 누르는 자리에서도 빠져서, 동그란 단추의 바깥 귀퉁이를 눌러도 눌리지 않아요.',
    tips: ['사진이 달걀처럼 나오면 너비와 높이가 다른 거예요. aspect-ratio: 1 과 object-fit: cover 를 같이 줘요.', 'padding 으로만 키운 동그란 단추는 글자가 바뀌면 달걀이 돼요. width 와 height 를 같게 적어요.', 'border-top-left-radius: 100% 처럼 한 모서리에만 다 주면 부채꼴이 돼요.'],
    demo: {
      html: `<div class="two">
  <p><i class="box"></i>정사각형</p>
  <p><i class="box wide"></i>옆으로 긴 네모</p>
</div>`,
      css: `.two { display: flex; gap: 14px; }
.two p { margin: 0; }
.box { display: block; width: 100px; height: 100px; margin-bottom: 8px; background: #bfd7ff url("${PIC}") 72% 0 / cover; }
.wide { width: 138px; }`,
      prop: 'border-radius',
      vals: [['50%', '정사각형은 동그라미, 긴 네모는 달걀이 돼요'], ['24px', '모서리만 둥근 네모예요'], ['50% 0', '마주 보는 두 모서리만 깎아 잎사귀가 돼요'], ['0', '깎지 않은 네모예요 (초깃값)']],
    },
    see: ['border-radius', 'radius-pill', 'vs-radius-px-percent', 'aspect-ratio', 'object-fit', 'make-avatar', 'why-radius-image'],
    kw: '동그라미 원 만들기 프로필 사진 동그랗게 원형 이미지 타원 달걀 찌그러짐 50퍼센트',
  },
  {
    id: 'radius-pill', name: 'border-radius: 999px', ko: '알약 모양', cat: 'border', lv: 2, kind: 'val',
    easy: '양 끝이 반원인 알약 모양을 만들어요. 단추, 꼬리표, 찾기 칸에 많이 써요. 상자 높이의 절반만 넘으면 얼마를 적어도 같은 모양이에요.',
    pro: '반지름이 상자보다 크면 브라우저가 네 모서리를 같은 비율로 줄여서 서로 맞닿는 데까지만 둥글려요. 그래서 999px 은 높이를 모를 때 넉넉하게 적는 수예요. 50% 는 너비의 절반까지 휘어 달걀이 되지만, 이 값은 높이에 맞춰 줄어서 위아래가 곧게 남아요. 글이 길어져도 양 끝의 반원은 그대로예요.',
    tips: ['999px 10px 처럼 섞으면 10px 쪽이 거의 네모가 돼요. 모두 같은 비율로 줄이기 때문이에요. 이때는 높이의 절반을 적어요.', '글이 두 줄이 되면 끝이 크게 휘어 글자가 걸려요. white-space: nowrap 으로 한 줄에 두거나 20px 쯤으로 줄여요.'],
    demo: {
      html: `<div class="tags">
  <b class="box">비 조금</b>
  <b class="box warm">18도</b>
  <b class="box wind">바람이 세게 불어요</b>
</div>`,
      css: `.tags { display: flex; flex-wrap: wrap; gap: 12px; width: 236px; }
.box { padding: 11px 22px; background: #3451c6; color: #fff; font-size: 18px; }
.warm { background: #b3400a; }
.wind { background: #3f6b4b; }`,
      prop: 'border-radius',
      vals: [['999px', '길이가 달라도 양 끝은 같은 반원이에요'], ['50%', '길수록 더 납작한 달걀이 돼요'], ['10px', '모서리만 살짝 둥글어요'], ['999px 10px', '섞어 적으면 10px 쪽이 뾰족해져요']],
    },
    see: ['border-radius', 'radius-circle', 'vs-radius-px-percent', 'make-btn-pill', 'make-chip', 'idea-nested-radius'],
    kw: '알약 모양 캡슐 버튼 둥근 단추 필 pill 9999px 양 끝 반원 태그 칩 완전히 둥글게',
  },
  {
    id: 'shadow-inset', name: 'box-shadow: inset 0 4px 10px #0006', ko: '안쪽 그림자', cat: 'border', lv: 2, kind: 'val',
    easy: '그림자를 상자 안쪽에 드리워서 움푹 파인 것처럼 보여요. 글을 적는 칸, 눌린 단추, 스위치의 홈처럼 안으로 들어간 것을 나타내요.',
    pro: '배경 위, 글 아래에 그려지고 테두리의 안쪽 선에서 시작해요. 사람은 빛이 위에서 온다고 느껴서, 그늘이 위쪽에 지면 파인 듯하고 아래쪽에 지면 볼록한 듯 보여요. 퍼짐은 바깥 그림자와 반대로, 키울수록 가운데가 좁아져요. inset 0 0 0 4px 처럼 흐림 없이 퍼짐만 주면 크기를 바꾸지 않는 안쪽 테두리가 돼요.',
    tips: ['img 에 주면 안 보여요. 그림이 그림자를 덮거든요. 그림을 감싼 상자에 ::after 를 덮고 거기에 줘요.', '바깥 그림자에서 이 그림자로 바꾸면 transition 이 안 이어지고 툭 바뀌어요. 둘을 늘 같이 적고 안 쓰는 쪽을 투명하게 둬요.'],
    demo: {
      html: `<div class="wall">
  <div class="box">18도</div>
</div>`,
      css: `.wall { display: grid; place-items: center; width: 236px; height: 146px; background: #d9e0ee; }
.box { padding: 18px 38px; border-radius: 24px; background: #e9eef9; color: #16205e; font-size: 30px; font-weight: 700; }`,
      prop: 'box-shadow',
      vals: [['inset 0 4px 10px #0006', '위쪽에 그늘이 져서 움푹 들어가 보여요'], ['0 4px 10px #0006', 'inset 을 빼면 앞으로 떠올라요'], ['inset 0 -9px 0 #0003', '아래쪽이 어두워 도톰한 단추가 돼요'], ['inset 0 0 0 4px #3451c6', '크기를 안 바꾸는 안쪽 테두리예요']],
    },
    see: ['box-shadow', 'shadow-layers', 'shadow-ring', 'vs-border-shadow', 'make-btn-3d', 'idea-toggle-switch'],
    kw: '이너 섀도우 인셋 움푹 파인 눌린 버튼 입력 칸 그림자 오목하게 뉴모피즘 이미지에 안보임',
  },
  {
    id: 'shadow-layers', name: 'box-shadow: …, …', ko: '겹겹이 쌓은 그림자', cat: 'border', lv: 3, kind: 'val',
    easy: '그림자 여러 개를 쉼표로 나눠 겹쳐요. 짧고 짙은 그늘과 멀리 번지는 옅은 그늘을 같이 주면 정말 떠 있는 것 같아요. 종이를 쌓은 모양도 돼요.',
    pro: '먼저 적은 것이 위에 놓여요. 겹마다 자리, 흐림, 퍼짐, 색이 따로예요. 흐림 없이 퍼짐을 음수로 주면 상자보다 작은 판이 생겨서, 아래로 밀면 뒤에 깔린 종이의 끝처럼 보여요. 그 종이의 테는 1px 큰 어두운 판을 바로 뒤에 적어 그려요. 겹 수가 다른 두 모습 사이를 움직이면 모자란 겹은 투명한 그림자로 채워져요.',
    tips: ['겹마다 진하게 칠하면 금세 까매져요. 한 겹은 15% 안팎으로 옅게 두고 겹 수로 깊이를 더해요.', '흐림이 큰 겹이 여럿이면 굴릴 때 버벅일 수 있어요. 긴 목록의 카드에는 두세 겹만 줘요.', '아래로만 미는 거리와 흐림을 겹마다 네 배씩 늘리면 자연스러워요. 1px, 4px, 16px 처럼요.'],
    html: `<div class="stack">
  <b>여행 기록</b>
  <span>세 장</span>
</div>
<div class="float">
  <b>떠 있는</b>
  <span>쪽지</span>
</div>`,
    code: `div {
  display: inline-grid;
  gap: 4px;
  width: 116px;
  margin: 14px 12px 34px;
  padding: 24px 0;
  background: #fff;
  text-align: center;
}
.stack {
  outline: 1px solid #a9b3cc;
  box-shadow:
    0 9px 0 -5px #fff,
    0 9px 0 -4px #a9b3cc,
    0 18px 0 -10px #fff,
    0 18px 0 -9px #a9b3cc;
}
.float {
  border-radius: 12px;
  box-shadow:
    0 1px 2px #16205e40,
    0 4px 8px #16205e2b,
    0 16px 32px #16205e2b;
}`,
    see: ['box-shadow', 'shadow-inset', 'shadow-ring', 'idea-shadow-depth', 'vs-box-drop-shadow', 'make-polaroid'],
    kw: '그림자 여러개 겹치기 자연스러운 그림자 부드러운 그림자 종이 쌓기 멀티 섀도우 입체감 쉼표',
  },
  {
    id: 'shadow-ring', name: 'box-shadow: 0 0 0 4px #3451c6', ko: '퍼짐으로 두른 고리', cat: 'border', lv: 2, kind: 'val',
    easy: '흐림 없이 퍼짐만 줘서 둘레에 고리를 둘러요. 자리를 차지하지 않아 옆의 것이 안 밀려요. 고른 색이나 지금 보는 사진을 표시할 때 좋아요.',
    pro: '앞의 세 길이는 가로, 세로, 흐림이라 0 이고 네 번째 퍼짐이 고리의 굵기예요. 고리의 모서리는 퍼진 만큼 더 둥글어져서 동그라미를 둘러도 굵기가 고르게 나와요. 바탕과 같은 색 고리를 먼저, 더 굵은 색 고리를 뒤에 적으면 사이가 뜬 고리가 돼요. outline 은 한 겹뿐이지만 이쪽은 몇 겹이든 둘러요.',
    tips: ['고대비 테마에서는 그림자를 아예 안 그려요. 초점 표시라면 outline 으로 그리거나 outline: 2px solid transparent 를 같이 둬요.', '넘친 것을 자르는 부모 안에서는 고리도 잘려요. 부모에 고리 굵기만큼 padding 을 줘요.', '각진 상자는 고리도 각져요. 둥근 고리를 바라면 상자에 border-radius 부터 줘요.'],
    demo: {
      html: `<div class="shop">
  <b>우산 색 고르기</b>
  <p><i></i><i class="box"></i><i class="navy"></i><i class="green"></i></p>
</div>`,
      css: `.shop { width: 240px; padding: 14px 0 20px; background: #fff; color: #1b1d22; font-size: 18px; }
.shop p { display: flex; justify-content: center; gap: 16px; margin: 18px 0 0; }
.shop i { width: 42px; height: 42px; border-radius: 50%; background: #d9432f; }
.shop .box { background: #ffc93c; }
.shop .navy { background: #24306b; }
.shop .green { background: #4f7a5a; }`,
      prop: 'box-shadow',
      vals: [['0 0 0 4px #3451c6', '둘레에 바로 붙은 고리예요'], ['0 0 0 4px #fff, 0 0 0 8px #3451c6', '흰 고리를 사이에 끼워 떠 보여요'], ['0 0 8px 4px #3451c6', '흐림을 주면 번진 빛이 돼요'], ['none', '무엇을 골랐는지 안 보여요 (초깃값)']],
    },
    see: ['box-shadow', 'shadow-layers', 'vs-border-shadow', 'vs-border-outline', 'outline', 'idea-focus-ring', 'mq-forced-colors'],
    kw: '링 테두리처럼 그림자 선택 표시 포커스 링 자리 안 차지하는 테두리 이중 테두리 spread 퍼짐',
  },

  // ── 배경
  {
    id: 'bg-repeat-x', name: 'background-repeat: repeat-x', ko: '옆으로만 이어 깔기', cat: 'bg', lv: 2, kind: 'val',
    easy: '배경 그림을 옆으로만 이어 붙여요. 도로의 차선, 물결, 카드 위쪽의 무늬 띠처럼 가로로 늘어선 것을 작은 조각 하나로 그려요.',
    pro: '세로로는 한 줄뿐이라, 어느 높이에 놓일지는 background-position 의 세로 값이 정해요. 초깃값이 맨 위라서 가운데나 바닥에 깔려면 자리를 꼭 적어요. repeat no-repeat 을 줄인 말이에요. round no-repeat 으로 풀어 적고 왼쪽 끝부터 깔면, 조각의 너비를 조금 바꿔서 오른쪽 끝에서도 안 잘려요. 그라디언트도 background-size 로 크기를 주면 한 조각이 돼요.',
    tips: ['물결처럼 이어지는 그림은 조각의 왼쪽 끝과 오른쪽 끝의 높이가 같아야 이음매가 안 보여요.', 'background-position 의 가로 값을 조각 너비만큼 옮기는 애니메이션을 되풀이하면 길이 끝없이 흘러가요.'],
    demo: {
      html: `<div class="box">
  <svg viewBox="0 0 64 30" width="64" height="30">
    <path fill="#ffd65a" d="M4 12h8L20 2h22l9 10h9q3 0 3 3v8H1v-8q0-3 3-3Z"/>
    <path fill="#16205e" d="M16 12l6-7h7v7ZM32 5h9l6 7H32Z"/>
    <circle cx="15" cy="23" r="6"/><circle cx="49" cy="23" r="6"/>
  </svg>
</div>`,
      css: `.box { position: relative; box-sizing: border-box; width: 248px; height: 148px; border: solid #8fbf9a; border-width: 22px 0; background-color: #59617a; background-clip: padding-box; }
.box svg { position: absolute; left: 92px; bottom: 8px; }`,
      base: 'background-image: linear-gradient(90deg, #fff 60%, transparent 0); background-size: 40px 8px; background-position: center',
      prop: 'background-repeat',
      vals: [['repeat-x', '차선이 길을 따라 이어져요'], ['no-repeat', '한가운데에 한 조각만 남아요'], ['repeat-y', '조각이 위아래로 쌓여요'], ['repeat', '길이 온통 줄무늬가 돼요 (초깃값)']],
    },
    see: ['background-repeat', 'bg-repeat-y', 'bg-no-repeat', 'bg-space-round', 'background-position', 'make-car', 'make-waves'],
    kw: '가로로만 반복 옆으로 반복 차선 도로 물결 띠 무늬 가로 줄 배경 한 줄로 리핏엑스',
  },
  {
    id: 'bg-repeat-y', name: 'background-repeat: repeat-y', ko: '아래로만 이어 깔기', cat: 'bg', lv: 2, kind: 'val',
    easy: '배경 그림을 아래로만 이어 붙여요. 공책의 고리, 사다리, 옆에 세운 무늬 띠처럼 글이 길어지면 따라 길어지는 꾸밈에 써요.',
    pro: '가로로는 한 줄뿐이라, 왼쪽에서 얼마나 떨어질지는 background-position 의 가로 값이 정해요. 상자의 높이를 몰라도 늘어난 만큼 조각이 더 그려져요. 끝에서 조각이 잘리는 것이 싫으면 no-repeat round 로 적어요. 세로 쪽만 round 라 조각의 높이를 조금 바꿔 딱 떨어지게 해요. 오른쪽에도 세우려면 배경을 한 겹 더 적어요.',
    tips: ['한 색으로 된 세로줄이면 되풀이할 것이 없어요. border-left 한 줄이면 돼요.', '배경은 글을 밀어내지 않아요. 띠의 너비만큼 padding-left 를 비워 둬야 겹치지 않아요.'],
    demo: {
      html: `<div class="box">
  <b>제주 첫째 날</b><br>아침에 비가 왔어요.<br>우산을 쓰고 걸었어요.<br>낮부터 맑았어요.
</div>`,
      css: `.box { width: 196px; margin-left: 14px; padding: 13px 10px 13px 40px; background: #fffdf0 url("${RING}"); border: 1px solid #c9b98a; text-align: left; font-size: 15px; line-height: 1.7; color: #1b1d22; }`,
      prop: 'background-repeat',
      vals: [['repeat-y', '고리가 왼쪽을 따라 내려가요'], ['repeat-x', '고리가 맨 윗줄에만 늘어서요'], ['no-repeat', '맨 위에 하나만 남아요'], ['repeat', '고리가 글 밑까지 다 깔려요 (초깃값)']],
    },
    see: ['background-repeat', 'bg-repeat-x', 'bg-space-round', 'background-position', 'make-ruled-paper', 'make-stitches'],
    kw: '세로로만 반복 아래로 반복 공책 고리 스프링 노트 세로 띠 옆 무늬 왼쪽 장식 리핏와이',
  },
  {
    id: 'bg-center', name: 'background-position: center', ko: '배경 한가운데 맞추기', cat: 'bg', lv: 2, kind: 'val',
    easy: '배경 그림의 한가운데를 상자의 한가운데에 맞춰요. 사진이 커서 잘릴 때 양쪽이 똑같이 잘리니, 가운데 있는 것이 살아남아요.',
    pro: '하나만 적으면 가로와 세로가 모두 가운데예요. 50% 50% 와 같은 뜻이에요. 초깃값이 0% 0% 라서, background-size: cover 만 적고 이 값을 빠뜨리면 사진의 왼쪽 위부터 보여요. center top 처럼 낱말 둘은 차례를 바꿔도 되지만, 길이나 퍼센트를 섞을 때는 가로부터 적어요. top 20px 은 틀린 값이라 선언이 버려져요.',
    tips: ['얼굴이 위쪽에 있는 사진은 가운데로 맞추면 머리가 잘려요. center 20% 처럼 세로만 올려요.', '휴대폰에서만 주인공이 잘리면 @media 안에서 자리를 바꿔요. 좁은 상자일수록 양옆이 많이 잘려요.'],
    demo: {
      html: `<div class="two">
  <div class="box"></div>
  <p><img src="${COAST}" alt=""><br>원래 사진</p>
</div>`,
      css: `.two { display: flex; gap: 14px; align-items: end; }
.two p { margin: 0; font-size: 13px; }
.two img { width: 126px; }
.box { width: 104px; height: 146px; background-image: url("${COAST}"); outline: 3px solid #16205e; }`,
      base: 'background-size: cover',
      prop: 'background-position',
      vals: [['center', '한가운데의 등대가 보여요'], ['0% 0%', '왼쪽 끝부터 보여서 배만 나와요 (초깃값)'], ['right', '오른쪽 끝의 구름이 보여요']],
    },
    see: ['background-position', 'bg-cover', 'bg-right-bottom', 'background-size', 'object-position', 'make-hero'],
    kw: '배경 가운데 정렬 중앙 사진 잘림 한쪽만 나옴 배경 이미지 위치 센터 주인공 잘림 왼쪽만 보임',
  },
  {
    id: 'bg-right-bottom', name: 'background-position: right 12px bottom 12px', ko: '끝에서 잰 배경 자리', cat: 'bg', lv: 2, kind: 'val',
    easy: '오른쪽 끝과 아래 끝에서 12px 씩 떨어진 곳에 배경 그림을 둬요. 카드 구석의 그림이나 고르는 칸의 화살표처럼 끝에서 재야 하는 것에 써요.',
    pro: '길이만 적으면 왼쪽과 위에서 재지만, 낱말을 앞에 붙이면 그 가장자리에서 재요. 그래서 상자가 넓어져도 끝에서 떨어진 거리가 그대로예요. calc(100% - 12px) 과 같은 자리예요. 한쪽만 띄우려면 right 12px center 처럼 섞어 적어요. 재는 기준은 테두리의 안쪽 선이라 padding 은 세지 않아요. 내용 자리에서 재려면 background-origin: content-box 를 줘요.',
    tips: ['글이 길어지면 배경 그림 위로 올라와요. 그림이 있는 쪽의 padding 을 그림 너비만큼 넓혀요.', 'right 10% center 의 10% 는 상자의 10% 가 아니에요. 상자에서 그림을 뺀 남는 너비의 10% 라 생각보다 조금만 떨어져요.'],
    demo: {
      html: `<div class="box">
  <b>제주</b>
  <p>맑고 바람이<br>조금 불어요.</p>
</div>`,
      css: `.box { width: 230px; height: 144px; padding: 14px 18px; box-sizing: border-box; border: 2px solid #9aa5e8; border-radius: 14px; background-color: #fff; background-image: url("${SUN}"); background-size: 72px; text-align: left; color: #1b1d22; }
.box b { font-size: 24px; }
.box p { margin: 4px 0 0; font-size: 16px; }`,
      base: 'background-repeat: no-repeat',
      prop: 'background-position',
      vals: [['right 12px bottom 12px', '오른쪽 아래 구석에서 12px 씩 띄워요'], ['right bottom', '구석에 딱 붙어요'], ['12px 12px', '왼쪽 위에서 재서 글과 겹쳐요'], ['right 12px center', '오른쪽 끝에서 띄우고 높이는 가운데예요']],
    },
    see: ['background-position', 'bg-center', 'bg-no-repeat', 'background-origin', 'make-select', 'make-weather-card'],
    kw: '오른쪽 아래 배경 위치 끝에서 떨어뜨리기 구석에 아이콘 셀렉트 화살표 위치 우측 하단 배경 이미지 오른쪽 여백',
  },
  {
    id: 'bg-clip-text', name: 'background-clip: text', ko: '글자 모양으로 자르기', cat: 'bg', lv: 2, kind: 'val', since: 2023,
    easy: '배경을 상자가 아니라 글자 모양대로 오려 내요. 글자색을 투명하게 하면 그 자리로 배경이 보여서, 글자에 무늬나 사진을 채운 것 같아요.',
    pro: '글자색은 배경 위에 그대로 칠해져요. 그래서 color 가 투명해야 배경이 드러나고, 반투명이면 섞여 보여요. 안의 한 낱말에만 color 를 따로 주면 그 낱말만 그 색으로 남아요. 이모지는 색이 사라지고 윤곽만 배경으로 채워져요. 배경 그림은 글자가 아니라 상자에 맞춰 놓여요. 상자가 글보다 훨씬 넓으면 무늬의 앞부분만 보여요. 파이어폭스는 겹마다 이 값이 다르거나 배경이 fixed 면 글자 모양으로 못 잘라요.',
    tips: ['text-shadow 를 주면 그림자가 배경 위에 그려져 무늬를 덮어요. 그림자는 filter: drop-shadow() 로 줘요.', '사파리에서는 안의 span 에 transform 이나 position 을 주면 그 글자가 사라져요. 그 span 에 배경과 이 값을 직접 줘요.', 'line-height 가 작으면 글자의 위아래가 잘려요. 배경은 상자 밖으로 안 나가니 줄 높이를 1.2 쯤으로 둬요.'],
    demo: {
      html: `<div class="cut">
  <b class="raw">무지개</b>
  <b class="box">무지개</b>
</div>`,
      css: `.cut { display: grid; gap: 6px; justify-items: center; }
.cut b { padding: 0 14px; background-image: linear-gradient(#e5484d 26%, #f08a24 0 38%, #f2c230 0 50%, #3f9b5b 0 62%, #3a6fd8 0 74%, #7a4cc2 0); font-size: 60px; font-weight: 900; line-height: 1.2; }
.raw { color: #fff; }`,
      base: 'color: transparent',
      prop: 'background-clip',
      vals: [['text', '위의 줄무늬가 글자 속에만 남아요'], ['border-box', '상자가 다 칠해지고 투명한 글자는 안 보여요 (초깃값)'], ['content-box', '안쪽 여백만 빼고 네모나게 칠해요']],
    },
    see: ['background-clip', 'idea-gradient-text', 'make-text-image', 'make-text-stripe', 'bg-clip-border-area', 'fn-linear-gradient'],
    kw: '글자에 배경 넣기 글씨 그라데이션 글자 속 사진 텍스트 클립 투명 글자 무지개 글자 글자 안보임 사파리',
  },
  {
    id: 'bg-clip-content', name: 'background-clip: content-box', ko: '여백은 안 칠하기', cat: 'bg', lv: 3, kind: 'val',
    easy: '배경을 내용이 놓이는 자리에만 칠하고 안쪽 여백은 비워 둬요. 눈에는 작은 점인데 누르는 자리는 넓은 단추를 요소 하나로 만들 수 있어요.',
    pro: '비운 여백도 요소의 자리라서 눌리고 마우스에 반응해요. 둥근 모서리는 여백만큼 반지름이 줄어서 안쪽에 걸려요. 44px 짜리 동그란 상자에서 사방 16px 을 비우면 12px 짜리 동그란 점이 남아요. 이 값은 칠하는 범위만 정해요. 배경 그림은 여전히 padding 자리부터 놓여서 위쪽과 왼쪽이 잘려요. background-origin 도 content-box 로 맞춰요.',
    tips: ['단축 속성에 상자 이름을 하나만 적으면 origin 과 clip 이 같이 정해져요. background: #3451c6 content-box 처럼요.', '초점 고리는 점이 아니라 바깥 상자를 둘러요. 점에 붙이려면 outline-offset 을 음수로 줘요.', '배경이 여러 겹이면 배경색은 맨 끝에 적은 겹의 값을 따라요.'],
    demo: {
      html: `<div class="show">
  <img src="${PIC}" alt="">
  <p><i class="box"></i><i class="box now"></i><i class="box"></i><i class="box"></i></p>
</div>`,
      css: `.show img { display: block; width: 216px; height: 88px; object-fit: cover; border-radius: 12px; }
.show p { display: flex; justify-content: center; gap: 8px; margin: 10px 0 0; }
.box { width: 12px; height: 12px; padding: 10px; border: 6px solid transparent; outline: 2px dashed #8a93b5; border-radius: 50%; background-color: #3451c6; }
.now { background-color: #b3400a; }`,
      prop: 'background-clip',
      vals: [['content-box', '점은 작아도 점선 안을 다 누를 수 있어요'], ['padding-box', '안쪽 여백까지 칠해 점이 커져요'], ['border-box', '투명한 테두리 밑까지 다 칠해요 (초깃값)']],
    },
    see: ['background-clip', 'background-origin', 'padding', 'bg-clip-text', 'bg-clip-border-area', 'idea-box-model'],
    kw: '배경 패딩 제외 여백에 배경 안 칠하기 누르는 자리 넓히기 터치 영역 점 버튼 슬라이드 점 콘텐츠 박스',
  },
  {
    id: 'bg-clip-border-area', name: 'background-clip: border-area', ko: '테두리에만 칠한 배경', cat: 'bg', lv: 3, kind: 'val', since: 2026,
    easy: '배경을 테두리 선이 그려지는 자리에만 칠해요. 속이 비치는 그라디언트 테두리를 만들 수 있어서, 사진 위에 두르는 색 띠에 좋아요.',
    pro: '선의 굵기와 모양을 그대로 따라요. 점선이면 점마다, 둥근 모서리면 휘어진 띠대로 칠해요. border-color 는 배경 위에 덧칠되니 transparent 로 둬야 배경이 드러나요. 그림이 선의 바깥 끝에서 시작하게 background-origin: border-box 도 맞춰요. border-image 로도 속이 빈 그라디언트 테두리가 되지만, 그쪽은 둥근 모서리를 안 따라요.',
    tips: ['모르는 브라우저는 이 선언을 버려서 상자를 통째로 칠해요. @supports (background-clip: border-area) 안에 배경까지 함께 적어요.', '선이 있어야 칠해져요. border-style 이 none 이면 배경이 아예 안 보여요.', '단축 속성에 border-area 하나만 적으면 background-origin 까지 border-box 로 같이 정해져요.'],
    demo: {
      html: `<div class="photo">
  <b class="box">제주</b>
  <b class="box dots">부산</b>
</div>`,
      css: `.photo { display: flex; align-items: center; justify-content: center; gap: 14px; width: 250px; height: 148px; background: url("${PIC}") center / cover; }
.box { padding: 18px 13px; border: 10px solid transparent; border-radius: 26px; background-image: linear-gradient(90deg, #ffd65a, #ff4d6d, #6a3fc4); color: #fff; font-size: 30px; line-height: 1.2; text-shadow: 0 0 5px #16205e, 0 0 5px #16205e; }
.dots { border-style: dotted; }`,
      base: 'background-origin: border-box',
      prop: 'background-clip',
      vals: [['border-area', '선에만 칠해서 속으로 사진이 보여요'], ['border-box', '속까지 다 칠해 사진을 가려요 (초깃값)'], ['padding-box', '거꾸로 선 자리만 비우고 속을 칠해요']],
    },
    see: ['background-clip', 'make-gradient-border', 'border-image', 'border-transparent', 'background-origin', 'bg-clip-text'],
    kw: '그라데이션 테두리 투명한 속 둥근 그라디언트 보더 색 띠 테두리 보더 에리어 점선 그라데이션',
  },
  {
    id: 'bg-local', name: 'background-attachment: local', ko: '글과 함께 구르는 배경', cat: 'bg', lv: 3, kind: 'val', since: 2022,
    easy: '굴러가는 상자 안에서 배경이 글에 붙어 함께 움직여요. 줄 쳐진 메모장처럼 배경의 줄과 글의 자리가 늘 맞아야 할 때 써요.',
    pro: '배경의 크기와 자리를 보이는 상자가 아니라 굴러가는 내용 전체로 재요. 세로 0% 는 글의 맨 위, 100% 는 맨 끝이에요. 그라디언트를 한 장 깔면 굴리는 동안 색이 서서히 바뀌어요. 넘치는 것이 없는 상자에서는 scroll 과 달라 보이지 않아요. textarea 에도 들어서 글이 길어져도 줄이 글자 밑을 따라가지만, 파이어폭스의 textarea 에서는 배경이 안 움직여요.',
    tips: ['이 값을 주면 테두리 밑에는 배경이 안 칠해져요. 점선 테두리의 틈이 비어 보이는 까닭이에요.', '굴러가는 상자가 아니라 안의 글 상자에 배경을 주면 이 값 없이도 같이 움직여요.'],
    demo: {
      html: `<div class="box">
  <i class="from"></i>
  우산은 가방 맨 위에<br>충전기와 긴 줄<br>물병 하나<br>종이 지도 한 장<br>바람 막는 모자<br>젖은 옷 담을 봉투<br>갈아 신을 양말<br>배표 시간 적어 두기
</div>`,
      css: `.box { position: relative; box-sizing: border-box; width: 224px; height: 148px; overflow: auto; padding: 30px 14px 12px 20px; background-color: #fffdf0; border: 1px solid #c9b98a; color: #1b1d22; text-align: left; font-size: 17px; line-height: 28px; scroll-snap-type: y proximity; }
.from { position: absolute; top: 17px; width: 1px; height: 1px; scroll-snap-align: start; }`,
      base: 'background-image: linear-gradient(transparent 26px, #8fa6e0 0); background-size: 100% 28px; background-position: 0 2px',
      prop: 'background-attachment',
      vals: [['local', '굴려도 줄이 늘 글 밑에 있어요'], ['scroll', '줄은 멈춰 있고 글만 굴러 어긋나요 (초깃값)']],
    },
    see: ['background-attachment', 'idea-scroll-shadow', 'make-ruled-paper', 'overflow', 'background-size', 'html:textarea'],
    kw: '스크롤 배경 같이 움직이게 배경 따로 놀기 줄 메모장 줄 공책 배경 고정 풀기 로컬 글과 배경 어긋남',
  },
  {
    id: 'bg-layers', name: 'background: url(…), linear-gradient(…)', ko: '배경 여러 겹 쌓기', cat: 'bg', lv: 2, kind: 'val',
    easy: '배경을 쉼표로 나눠 한 요소에 여러 장 겹쳐요. 먼저 적은 것이 맨 위에 와요. 사진과 어두운 막, 아이콘을 상자 하나에 다 담을 수 있어요.',
    pro: '겹마다 자리, 크기, 되풀이를 따로 적어요. 크기는 자리 뒤에 빗금을 긋고 적어요. 배경색은 맨 끝 겹에만 적을 수 있어요. 앞 겹에 색을 적으면 선언이 통째로 버려져요. 사진 위에 한 가지 색을 덮으려면 linear-gradient(#0008, #0008) 처럼 두 색이 같은 그라디언트를 써요. 세부 속성의 값이 겹 수보다 모자라면 처음부터 되풀이해서 채워요.',
    tips: ['한 겹만 바꾸려 해도 단축 속성은 모든 겹을 다시 적어야 해요. 바뀌는 겹을 변수에 담아 두면 편해요.', '맨 위 겹이 빈틈없이 칠해져 있으면 아래는 하나도 안 보여요. 투명한 곳이 있는 것을 먼저 적어요.', '배경 그림은 낭독기가 읽지 않아요. 뜻이 있는 사진은 img 로 넣어요.'],
    html: `<div class="card">차례대로</div>
<div class="card turned">거꾸로</div>`,
    code: `.card {
  width: 250px;
  margin-bottom: 10px;
  padding: 24px 16px;
  background:
    url(weather.svg) right 12px center / 76px no-repeat,
    linear-gradient(90deg, #16205e, transparent),
    url(mountain.svg) center / cover;
  color: #fff;
  font-size: 22px;
  font-weight: 700;
  text-shadow: 0 0 4px #16205e;
}
.turned {
  background:
    url(mountain.svg) center / cover,
    linear-gradient(90deg, #16205e, transparent),
    url(weather.svg) right 12px center / 76px no-repeat;
}`,
    see: ['background', 'background-image', 'bg-cover', 'bg-no-repeat', 'fn-linear-gradient', 'idea-overlay'],
    kw: '배경 이미지 여러개 배경 두 개 겹치기 사진 위에 어둡게 멀티 백그라운드 쉼표 배경 순서 레이어',
  },

  // ── 모양과 가리개
  {
    id: 'shape-circle', name: 'shape-outside: circle()', ko: '동그랗게 감싸는 글', cat: 'effect', lv: 3, kind: 'val',
    easy: '띄운 사진의 옆 글이 동그라미를 따라 둥글게 흘러요. 동그란 사진 옆에 네모나게 비던 귀퉁이를 글이 채워서 잡지처럼 보여요.',
    pro: '괄호를 비우면 상자의 한가운데에서 가장 가까운 변까지가 반지름이에요. 이 상자는 margin 까지 더한 크기예요. 그래서 오른쪽에만 margin 을 주면 동그라미의 가운데가 그 절반만큼 밀려요. circle() border-box 로 적으면 사진에 꼭 맞아요. 글과의 사이는 shape-margin 으로 띄워요. 모양은 margin 밖으로 못 나가니 margin 도 그만큼 같이 줘야 해요.',
    tips: ['글만 비켜 가고 사진은 여전히 네모예요. border-radius: 50% 를 같이 줘요.', '사진의 width 와 height 를 적어 둬요. 안 적으면 사진이 뜨는 순간 글이 출렁여요.', '좁은 화면에서는 옆에 두세 글자만 남아요. 그때는 float: none 으로 풀어 사진을 위에 둬요.'],
    demo: {
      html: `<p class="story"><img class="box" src="${PIC}" alt="">제주에 내리니 비가 그쳤어요. 우산을 접고 바닷가를 천천히 걸었어요. 바람이 세서 모자를 두 번이나 주우러 뛰었지만 바다 색이 참 고왔어요. 저녁에는 구름 사이로 해가 졌어요. 내일은 산에 올라가요.</p>`,
      css: `.story { width: 250px; margin: 0; text-align: left; font-size: 14px; line-height: 19px; word-break: break-all; }
.box { width: 112px; height: 112px; margin-right: 8px; border-radius: 50%; object-fit: cover; }`,
      base: 'float: left',
      prop: 'shape-outside',
      vals: [['circle()', '글이 사진의 둘레를 따라 둥글게 흘러요'], ['none', '네모난 상자를 비켜 가서 귀퉁이가 비어요 (초깃값)'], ['circle(30%)', '동그라미가 작아 글이 사진 위로 올라와요']],
    },
    see: ['shape-outside', 'shape-margin', 'float', 'radius-circle', 'fn-circle', 'clip-path'],
    kw: '글자 이미지 둘레 감싸기 둥글게 글 배치 잡지 레이아웃 원형 텍스트 흐름 동그란 사진 옆 글 플로트',
  },
  {
    id: 'image-pixelated', name: 'image-rendering: pixelated', ko: '도트 그림 또렷하게', cat: 'effect', lv: 2, kind: 'val', since: 2021,
    easy: '작은 도트 그림을 크게 늘려도 네모난 점이 또렷하게 남아요. 옛날 게임 같은 그림이나 작은 아이콘을 키울 때 써요.',
    pro: '늘어난 자리마다 가장 가까운 점의 색을 그대로 써요. 2배, 3배처럼 딱 떨어지게 키워야 점의 크기가 고르고, 2.5배로 키우면 점마다 굵기가 들쭉날쭉해요. 물려받는 값이라 그림을 감싼 상자에 한 번만 적어도 돼요. 작은 canvas 를 CSS 로 키운 게임 화면이나 배경 그림에도 들어요. SVG 는 어떤 크기로든 새로 그려서 달라지는 것이 없어요.',
    tips: ['그림을 줄일 때는 쓰지 말아요. 점을 건너뛰며 골라서 가는 선이 통째로 빠져요.', '사진이 흐리다고 주면 계단처럼 깨져 보여요. 사진은 더 큰 파일을 srcset 으로 줘요.'],
    demo: {
      html: `<div class="two">
  <img class="box" src="${UMBRELLA}" alt="">
  <p><img src="${UMBRELLA}" alt=""><br>16px 짜리<br>원래 그림</p>
</div>`,
      css: `.two { display: flex; align-items: end; justify-content: center; gap: 22px; font-size: 13px; }
.two p { margin: 0; }
.box { width: 144px; height: 144px; }`,
      prop: 'image-rendering',
      vals: [['pixelated', '점 하나하나가 네모나게 커져요'], ['auto', '이웃한 점의 색이 섞여 흐릿해요 (초깃값)']],
    },
    see: ['image-rendering', 'html:canvas', 'object-fit', 'html:attr-srcset', 'background-size'],
    kw: '픽셀 아트 도트 이미지 흐림 확대하면 뿌옇게 작은 그림 키우기 선명하게 게임 그림 픽셀레이티드 블러',
  },
  {
    id: 'mask-gradient', name: 'mask-image: linear-gradient(black 40%, transparent)', ko: '서서히 사라지는 끝', cat: 'effect', lv: 2, kind: 'val', since: 2023,
    easy: '사진이나 글의 한쪽 끝을 서서히 투명하게 지워요. 사진을 바탕에 스며들게 하거나, 옆으로 더 굴릴 것이 있다고 알려 줄 때 써요.',
    pro: '흰색 그라디언트를 위에 덮는 방법은 바탕이 흰색일 때만 맞아요. 이 값은 정말로 비치게 해서 뒤가 무늬여도, 어두운 테마여도 그대로 돼요. 여기서는 40% 까지 온전하고 그 뒤로 옅어져요. 굴러가는 상자에 주면 가리개는 제자리에 있고 안의 것만 지나가요. 상자 밖은 모두 가려져서 box-shadow 와 바깥에 두른 outline 도 사라져요.',
    tips: ['안 보이게 된 곳도 그대로 눌리고 자리도 차지해요.', '그림자가 필요하면 감싼 상자에 filter: drop-shadow() 를 줘요. 옅어진 모양을 따라 그려져요.', '안에 초점을 받는 단추가 있으면 옅어진 끝에 걸리지 않게 여백을 둬요. 초점 고리도 같이 옅어져요.'],
    demo: {
      html: `<div class="wall">
  <img class="box" src="${PIC}" alt="">
</div>`,
      css: `.wall { display: grid; place-items: center; width: 240px; height: 148px; background: repeating-conic-gradient(#c5cff5 0 25%, #fff 0 50%) 0 0 / 28px 28px; }
.box { width: 212px; height: 124px; object-fit: cover; }`,
      prop: 'mask-image',
      vals: [['linear-gradient(black 40%, transparent)', '아래로 갈수록 뒤의 무늬가 비쳐요'], ['linear-gradient(90deg, transparent, black 35% 65%, transparent)', '양옆이 옅어져 더 이어질 것 같아요'], ['none', '네모난 사진이 바탕을 다 가려요 (초깃값)']],
    },
    see: ['mask-image', 'mask', 'fn-linear-gradient', 'opacity', 'make-fade-more', 'bg-layers', 'make-rotate-word'],
    kw: '이미지 페이드 끝 흐리게 그라데이션 투명 점점 사라지게 마스크 가장자리 흐리게 스며드는 사진 페이드 아웃',
  },
  {
    id: 'isolation-isolate', name: 'isolation: isolate', ko: 'z-index 가두기', cat: 'effect', lv: 3, kind: 'val',
    easy: '안쪽의 z-index 가 바깥과 겨루지 못하게 상자 안에 가둬요. 카드의 배지가 머리말을 뚫고 올라오는 일을 카드에 한 줄로 막아요.',
    pro: '이 상자가 쌓임 맥락이 되면, 안의 z-index 는 9999 여도 상자 안의 차례일 뿐이에요. position 이나 z-index 없이 되고, opacity 나 transform 처럼 겉모습을 건드리지 않아요. position: fixed 인 자식의 기준도 바꾸지 않아요. 대신 상자 자체는 z-index: 0 처럼 칠해져서, 겹쳐 있던 보통 형제보다 위로 올라와요.',
    tips: ['::before 에 z-index: -1 을 줬더니 사라졌다면 부모에 이 값을 줘요. 부모의 배경 바로 위에 깔려요.', '카드 밖으로 나와야 하는 목록이나 말풍선까지 같이 갇혀요. 그런 것은 popover 로 맨 위층에 띄워요.'],
    demo: {
      html: `<div class="page">
  <p class="bar">여행 목록</p>
  <div class="card"><b>새 글</b>제주</div>
  <div class="card box"><b>새 글</b>강릉</div>
</div>`,
      css: `.page { position: relative; width: 244px; height: 148px; background: #dfe5fb; overflow: hidden; }
.bar { position: absolute; z-index: 10; inset: 0 0 auto; margin: 0; background: #16205e; color: #fff; font-weight: 700; line-height: 52px; }
.card { position: absolute; top: 34px; left: 14px; width: 98px; padding: 48px 0 18px; border-radius: 12px; background: #fff; color: #1b1d22; font-size: 20px; }
.box { left: 132px; }
.card b { position: absolute; z-index: 99; top: -4px; right: 8px; padding: 6px 12px; border-radius: 9px; background: #d9304f; color: #fff; font-size: 16px; }`,
      prop: 'isolation',
      vals: [['isolate', '강릉의 배지는 카드에 갇혀 머리말 밑으로 들어가요'], ['auto', '강릉의 배지도 머리말을 뚫고 나와요 (초깃값)']],
    },
    see: ['isolation', 'z-index', 'idea-stacking-context', 'why-z-index-parent', 'z-index-minus', 'html:attr-popover'],
    kw: '제트인덱스 안먹힘 뚫고 나옴 헤더 위로 올라옴 배지 겹침 쌓임 맥락 만들기 스태킹 컨텍스트 아이솔레이션',
  },

  // ── 입체와 움직임
  {
    id: 'preserve-3d', name: 'transform-style: preserve-3d', ko: '입체로 세운 자식들', cat: 'motion', lv: 3, kind: 'val',
    easy: '눕히거나 돌린 판 위에서 자식들이 저마다 입체로 서 있게 해요. 펼치면 그림이 일어서는 카드나 정육면체처럼 면이 여럿인 것에 써요.',
    pro: '초깃값 flat 이면 자식을 세워도 부모의 판에 눌려 그려져요. 판과 직각으로 세운 그림은 두께가 없어서 아예 안 보여요. 이 값을 주면 자식이 판에서 떨어져 나와 앞뒤도 깊이로 가려져요. 멀고 가까운 느낌은 perspective 가 만들어요. 그것은 돌아가는 판이 아니라 바깥 상자에 줘야 판이 돌아도 보는 자리가 그대로예요.',
    tips: ['판의 opacity 를 움직이면 그동안 납작해졌다가 끝에 튀어나와요. 투명도는 면마다 줘요.', '둥글게 자르려고 판에 overflow: hidden 을 주면 입체가 풀려요. 면마다 border-radius 를 줘요.', '판을 돌리는 단추를 판 안에 두면 돌면서 누를 자리도 움직여요. :hover 는 돌지 않는 바깥 상자에 걸어요.'],
    demo: {
      html: `<div class="scene">
  <div class="box">
    <i class="hill"></i>
    <i class="tree"></i>
    <i class="tree big"></i>
    <b>제주</b>
  </div>
</div>`,
      css: `.scene { display: grid; place-items: end center; width: 244px; height: 148px; perspective: 560px; }
.box { position: relative; width: 200px; height: 150px; border-radius: 10px; background: #a9d3a0; transform-origin: bottom; }
.box > * { position: absolute; transform: rotateX(-90deg); transform-origin: bottom; }
.hill { bottom: 128px; left: 14px; width: 172px; height: 104px; background: #6b7fd0; clip-path: polygon(0 100%, 28% 25%, 46% 62%, 68% 0, 100% 100%); }
.tree { bottom: 76px; left: 24px; width: 34px; height: 66px; background: linear-gradient(#2f6b45 76%, #8a5a34 0); clip-path: polygon(50% 0, 100% 76%, 62% 76%, 62% 100%, 38% 100%, 38% 76%, 0 76%); }
.big { bottom: 58px; left: 134px; width: 42px; height: 84px; }
.box b { bottom: 22px; left: 62px; padding: 4px 14px; background: #fff; color: #b3400a; font-size: 24px; }`,
      base: 'transform: rotateX(64deg)',
      prop: 'transform-style',
      vals: [['preserve-3d', '산과 나무와 팻말이 바닥 위에 서요'], ['flat', '세운 것이 다 눌려 빈 바닥만 남아요 (초깃값)']],
    },
    see: ['transform-style', 'perspective', 'backface-hidden', 'make-cube', 'transform', 'make-flip-card'],
    kw: '3D 입체 납작하게 나옴 팝업북 정육면체 자식 회전 안보임 프리저브 3d 공간 플랫 세우기',
  },
  {
    id: 'backface-hidden', name: 'backface-visibility: hidden', ko: '뒤집히면 감추기', cat: 'motion', lv: 3, kind: 'val', since: 2022,
    easy: '요소가 입체로 돌아 뒷면이 보이게 되면 아예 그리지 않아요. 앞면과 뒷면 두 장을 겹친 카드에서 지금 볼 면만 남길 때 써요.',
    pro: '그리지 않는 면은 눌리지도 않아요. 그래서 겹쳐 둔 뒷면이 앞면의 단추를 막지 않아요. 하지만 요소는 그대로 있어서 Tab 으로 그 안의 단추에 들어갈 수 있고 낭독기도 두 면을 다 읽어요. 카드를 뒤집을 때 안 보이는 면에 inert 를 주고, 보이는 면에서는 빼요. 뒤집힌 면은 opacity 처럼 서서히가 아니라 한순간에 사라져요.',
    tips: ['뒤집은 글이 거울처럼 보이면 이 값을 빠뜨린 거예요. 앞면과 뒷면 둘 다에 줘요.', '두 면을 감싼 판이 아니라 면에 줘요. 판에 주면 반 바퀴 돌았을 때 볼 것이 없어질 수 있어요.'],
    demo: {
      html: `<div class="film">
  <p><i><b class="box">제주</b></i>0도</p>
  <p><i><b class="box one">제주</b></i>50도</p>
  <p><i><b class="box two">제주</b></i>130도</p>
  <p><i><b class="box three">제주</b></i>180도</p>
</div>`,
      css: `.film { display: flex; gap: 10px; }
.film p { margin: 0; font-size: 14px; }
.film i { display: block; width: 54px; height: 88px; margin-bottom: 6px; outline: 2px dashed #8a93b5; border-radius: 8px; perspective: 220px; }
.box { display: grid; place-items: center; height: 100%; border-radius: 8px; background: #3451c6; color: #fff; font-size: 21px; font-style: normal; }
.one { transform: rotateY(50deg); }
.two { transform: rotateY(130deg); }
.three { transform: rotateY(180deg); }`,
      prop: 'backface-visibility',
      vals: [['hidden', '뒤로 넘어간 두 장은 그려지지 않아요'], ['visible', '넘어간 두 장이 거울 글자로 보여요 (초깃값)']],
    },
    see: ['backface-visibility', 'preserve-3d', 'make-flip-card', 'html:attr-inert', 'perspective'],
    kw: '뒷면 숨기기 카드 뒤집기 거울 글자 글자 좌우 반전 뒷면이 보임 백페이스 플립 카드 뒤집힌 글',
  },
  {
    id: 'ease-step-end', name: 'animation-timing-function: step-end', ko: '버티다 툭 바뀌기', cat: 'motion', lv: 3, kind: 'val',
    easy: '사이를 부드럽게 잇지 않아요. 다음 키프레임이 될 때까지 지금 모습으로 버티다가 툭 바뀌어요. 전광판, 깜빡이는 커서, 신호등에 써요.',
    pro: '키프레임 사이마다 따로 걸려서, 바뀌는 때를 퍼센트로 마음대로 정해요. steps(4) 는 한 구간을 똑같이 넷으로 나누지만, 이 값은 40%, 65% 처럼 고르지 않은 박자에 맞아요. step-start 는 거꾸로 구간에 들어서자마자 다음 모습이 돼요. 끝없이 되풀이하면 100% 에 적은 모습은 안 보여요. 그 순간 곧바로 0% 로 돌아가거든요.',
    tips: ['transition 에 주면 시간이 다 지난 뒤에 한 번에 바뀌어요. 늦게 바꾸고 싶을 때 써요.', '1초에 세 번 넘게 번쩍이지 않게 해요. 빛에 예민한 사람에게 발작을 일으킬 수 있어요.'],
    demo: {
      html: `<div class="board">
  <p><span class="box">맑음<br>흐림<br>비<br>눈</span></p>
  <div class="line"><i></i><i></i><i></i><i></i><b></b></div>
</div>`,
      css: `.board { width: 216px; }
.board p { height: 88px; margin: 0 0 18px; overflow: hidden; border-radius: 12px; background: #16205e; color: #ffd65a; font-size: 54px; font-weight: 900; line-height: 88px; }
.box { display: block; }
@keyframes d-board { 0% { translate: 0 0; } 40% { translate: 0 -88px; } 65% { translate: 0 -176px; } 90% { translate: 0 -264px; } }
.line { position: relative; height: 6px; border-radius: 9px; background: #c5cff5; }
.line i { position: absolute; top: -7px; left: 0; width: 4px; height: 20px; background: #3451c6; }
.line i:nth-child(2) { left: 40%; }
.line i:nth-child(3) { left: 65%; }
.line i:nth-child(4) { left: 90%; }
.line b { position: absolute; top: -6px; width: 18px; height: 18px; margin-left: -9px; border-radius: 50%; background: #d9304f; animation: d-now 8s -4.2s linear infinite; }
@keyframes d-now { from { left: 0; } to { left: 100%; } }`,
      base: 'animation: d-board 8s -4.2s infinite',
      prop: 'animation-timing-function',
      vals: [['step-end', '다음 눈금에 닿을 때까지 흐림으로 있어요'], ['step-start', '눈금을 지나자마자 다음 날씨가 돼요'], ['linear', '글자가 밀려 올라가 반씩 걸려 보여요']],
    },
    see: ['animation-timing-function', 'fn-steps', 'at-keyframes', 'ease-linear', 'make-traffic-light', 'mq-prefers-reduced-motion'],
    kw: '스텝 엔드 뚝뚝 끊기는 애니메이션 깜빡이기 커서 깜빡임 전광판 한번에 바뀌게 step-start 스텝스타트',
  },
  {
    id: 'anim-reverse', name: 'animation-direction: reverse', ko: '거꾸로 돌리기', cat: 'motion', lv: 2, kind: 'val',
    easy: '적어 둔 움직임을 끝에서 처음으로 거꾸로 틀어요. 가는 길과 오는 길, 나타나기와 사라지기를 키프레임 하나로 나눠 쓸 수 있어요.',
    pro: '100% 의 모습에서 출발해 0% 에서 끝나요. 빠르기 곡선도 뒤집혀서 ease-in 으로 적은 것이 처음에 빠르고 끝에 느려져요. animation-delay 는 뒤집히지 않아요. 기다리는 시간은 여전히 앞에 있어요. forwards 를 같이 주면 끝난 뒤에 0% 의 모습이 남아요. 옮기거나 돌린 길만 거꾸로일 뿐이라 그림의 앞뒤는 따로 뒤집어야 해요.',
    tips: ['이미 끝난 움직임에 이 값만 더하면 다시 돌지 않고 모습만 툭 바뀌어요. 사라질 때는 이름이 다른 키프레임을 걸어요.', '갔다가 돌아오는 것을 한 요소로 하려면 이 값이 아니라 alternate 를 두 번 이상 되풀이해요.'],
    demo: {
      html: `<div class="road">
  <svg class="car" viewBox="0 0 64 30"><path fill="#ffd65a" d="M4 12h8L20 2h22l9 10h9q3 0 3 3v8H1v-8q0-3 3-3Z"/><path fill="#16205e" d="M16 12l6-7h7v7ZM32 5h9l6 7H32ZM9 23a6 6 0 1 0 12 0a6 6 0 1 0-12 0ZM43 23a6 6 0 1 0 12 0a6 6 0 1 0-12 0Z"/></svg>
  <svg class="car back box" viewBox="0 0 64 30"><path fill="#ff8f8f" d="M4 12h8L20 2h22l9 10h9q3 0 3 3v8H1v-8q0-3 3-3Z"/><path fill="#16205e" d="M16 12l6-7h7v7ZM32 5h9l6 7H32ZM9 23a6 6 0 1 0 12 0a6 6 0 1 0-12 0ZM43 23a6 6 0 1 0 12 0a6 6 0 1 0-12 0Z"/></svg>
</div>`,
      css: `.road { position: relative; width: 248px; height: 140px; background: linear-gradient(#0000 68px, #fff 0 72px, #0000 0), #7d869f; }
.car { position: absolute; top: 18px; width: 72px; animation: d-trip 5s -1s linear infinite; }
.back { top: 90px; scale: -1 1; }
@keyframes d-trip { from { left: 0; } to { left: 176px; } }`,
      prop: 'animation-direction',
      vals: [['reverse', '아래 차는 같은 길을 오른쪽 끝에서 돌아와요'], ['normal', '아래 차가 뒷걸음으로 같이 가요 (초깃값)'], ['alternate', '끝까지 갔다가 되돌아오기를 되풀이해요']],
    },
    see: ['animation-direction', 'at-keyframes', 'animation-fill-mode', 'anim-both', 'animation', 'make-car'],
    kw: '애니메이션 반대로 역재생 거꾸로 재생 리버스 되감기 반대 방향 회전 닫힐 때 애니메이션',
  },
  {
    id: 'anim-backwards', name: 'animation-fill-mode: backwards', ko: '첫 모습으로 기다리기', cat: 'motion', lv: 3, kind: 'val',
    easy: '늦게 출발하는 움직임이 기다리는 동안 첫 장면으로 서 있어요. 목록이 한 줄씩 나타날 때 뒷줄이 미리 보였다가 깜빡이는 일을 막아요.',
    pro: '채우는 것은 animation-delay 의 시간뿐이에요. 끝난 뒤에는 키프레임에서 손을 떼고 요소에 적힌 원래 모습으로 돌아가요. 그래서 to 를 적지 않고 from 만 적는 움직임과 잘 맞아요. 끝난 모습이 곧 원래 모습이라 툭 바뀌지 않고, 나중에 :hover 로 바꾼 값도 잘 들어요. 되풀이하는 움직임이라면 맨 처음 기다릴 때만 걸려요.',
    tips: ['나타나는 움직임은 opacity: 0 을 요소가 아니라 from 에만 적어요. 움직임이 안 돌아도 글은 보여요.', '기다리는 동안 투명해도 자리는 차지하고 눌려요. 마지막 줄까지 1초를 안 넘기게 delay 를 잡아요.'],
    demo: {
      html: `<ul class="days">
  <li><b class="box">서울 맑음</b></li>
  <li><b class="box two">부산 흐림</b></li>
  <li><b class="box three">제주 비</b></li>
  <li><b class="box four">강릉 눈</b></li>
</ul>`,
      css: `.days { display: grid; gap: 7px; width: 216px; margin: 0; padding: 0; list-style: none; }
.days li { height: 30px; border-radius: 8px; outline: 2px dashed #a3abc8; outline-offset: -2px; }
.box { display: block; border-radius: 8px; background: #3451c6; color: #fff; line-height: 30px; animation-delay: -2s; }
.two { animation-delay: -.35s; }
.three { animation-delay: .5s; }
.four { animation-delay: 1.4s; }
@keyframes d-come { from { opacity: 0; translate: -70px 0; } }`,
      base: 'animation-name: d-come; animation-duration: .9s',
      prop: 'animation-fill-mode',
      vals: [['backwards', '차례가 안 된 줄은 빈칸으로 기다려요'], ['none', '뒷줄이 미리 다 보이다가 제 차례에 깜빡여요 (초깃값)'], ['forwards', '끝난 뒤만 챙겨서 기다릴 때는 none 과 같아요']],
    },
    see: ['animation-fill-mode', 'anim-both', 'vs-fill-mode', 'animation-delay', 'make-fade-in', 'mq-prefers-reduced-motion'],
    kw: '애니메이션 시작 전 깜빡임 딜레이 동안 보임 차례로 나타나기 스태거 하나씩 등장 백워즈 미리 보이는 문제',
  },
  {
    id: 'anim-both', name: 'animation-fill-mode: both', ko: '앞뒤 다 붙잡기', cat: 'motion', lv: 2, kind: 'val',
    easy: '기다리는 동안에는 첫 장면으로, 끝난 뒤에는 마지막 장면으로 서 있어요. 늦게 출발해서 바뀐 채로 남아야 하는 움직임에 써요.',
    pro: 'backwards 와 forwards 를 합친 값이에요. 요소에 적힌 모습은 처음에도 끝에도 안 보여요. 그래서 원래 모습, from, to 가 셋 다 다를 때 꼭 필요해요. 끝난 뒤에도 움직임이 걸린 채라 보통 규칙으로는 그 속성을 못 바꿔요. transform 을 키프레임에 적었다면 끝난 뒤에도 쌓임 맥락과 fixed 자식의 기준이 이 요소로 남아요.',
    tips: ['끝난 모습을 요소에도 적을 수 있으면 backwards 로 충분해요. 나중에 값을 바꾸기 쉬워요.', '남은 값을 이기려면 클래스로 animation: none 을 주고 새 값을 적어요.'],
    demo: {
      html: `<div class="map">
  <i class="box"></i>
  <i class="box two"></i>
  <i class="box three"></i>
</div>`,
      css: `.map { position: relative; width: 244px; height: 146px; border-radius: 12px; background: radial-gradient(closest-side, #a9d3a0 97%, #0000) 50% 90% / 220px 92px no-repeat, #bfd7ff; }
.box { position: absolute; bottom: 44px; left: 30px; width: 34px; height: 34px; border-radius: 50% 50% 50% 0; background: radial-gradient(#fff 28%, #8b93a8 32%); rotate: -45deg; animation-delay: -1s; }
.two { bottom: 66px; left: 104px; animation-delay: -.5s; }
.three { bottom: 38px; left: 178px; animation-delay: 1s; }
@keyframes d-drop { from { opacity: 0; transform: translate(50px, -50px); background: radial-gradient(#fff 28%, #d9304f 32%); } to { background: radial-gradient(#fff 28%, #d9304f 32%); } }`,
      base: 'animation-name: d-drop; animation-duration: 1s',
      prop: 'animation-fill-mode',
      vals: [['both', '왼쪽은 빨갛게 남고 오른쪽은 아직 안 보여요'], ['none', '기다릴 때도 끝난 뒤에도 원래의 회색 핀이에요 (초깃값)'], ['forwards', '왼쪽은 빨갛게 남지만 오른쪽이 미리 보여요'], ['backwards', '오른쪽은 숨지만 왼쪽이 회색으로 돌아가요']],
    },
    see: ['animation-fill-mode', 'anim-backwards', 'vs-fill-mode', 'animation-delay', 'animation', 'at-keyframes'],
    kw: '애니메이션 끝난 상태 유지 제자리로 돌아감 원래대로 돌아가는 문제 보스 지도 핀 떨어지기 앞뒤 유지',
  },
  {
    id: 'anim-paused', name: 'animation-play-state: paused', ko: '그 순간에 멈추기', cat: 'motion', lv: 2, kind: 'val',
    easy: '움직임을 지금 모습 그대로 얼려요. 마우스를 올리면 멈추는 흐르는 글이나, 움직임의 한 장면만 골라 보여 줄 때 써요.',
    pro: '처음부터 멈춰 두고 animation-delay 를 음수로 주면 원하는 장면에서 서 있어요. 10초짜리에 -3s 면 3초가 지난 모습이에요. 자바스크립트로 이 시간만 바꾸면 손잡이를 끌어 움직임을 넘겨 볼 수 있어요. 멈춰 있으면 기다리는 시간도 안 줄어요. 멈춘 움직임은 끝난 것이 아니라서 animationend 이벤트도 안 와요.',
    tips: ['저절로 5초 넘게 움직이는 것에는 멈춤 단추가 있어야 해요. 마우스를 올려 멈추는 것은 키보드와 손가락으로는 못 써요.', '안 움직이게만 하려고 이 값을 주면 첫 장면이 투명할 때 아무것도 안 보여요. 끄려면 animation: none 을 줘요.'],
    demo: {
      html: `<div class="sky">
  <i class="box"></i>
  <i class="box t2"></i>
  <i class="box t3"></i>
  <i class="box t4"></i>
  <i class="box t5"></i>
</div>`,
      css: `.sky { position: relative; width: 248px; height: 146px; overflow: hidden; background: linear-gradient(#bfd7ff 118px, #4f7a5a 0); }
.box { position: absolute; bottom: 20px; left: 106px; width: 36px; height: 36px; border-radius: 50%; transform-origin: 50% 105px; animation: d-day 10s -1.2s linear infinite; }
.t2 { animation-delay: -3.1s; }
.t3 { animation-delay: -5s; }
.t4 { animation-delay: -6.9s; }
.t5 { animation-delay: -8.8s; }
@keyframes d-day { from { transform: translateY(-84px) rotate(-95deg); background: #d9304f; } 30% { background: #ffb02e; } 50% { background: #fff3a8; } 70% { background: #ffb02e; } to { transform: translateY(-84px) rotate(95deg); background: #d9304f; } }`,
      prop: 'animation-play-state',
      vals: [['paused', '해가 하루 다섯 때에 멈춰 있어요'], ['running', '다섯 해가 줄지어 하늘을 건너가요 (초깃값)']],
    },
    see: ['animation-play-state', 'animation-delay', 'animation', 'hover', 'mq-prefers-reduced-motion'],
    kw: '애니메이션 멈추기 일시정지 마우스 올리면 멈춤 정지 포즈 특정 장면 고정 흐르는 글 멈춤',
  },
  {
    id: 'origin-corner', name: 'transform-origin: top left', ko: '왼쪽 위를 붙잡기', cat: 'motion', lv: 2, kind: 'val',
    easy: '크기를 바꾸거나 돌릴 때 왼쪽 위 구석을 못으로 박아 둔 것처럼 해요. 큰 화면을 줄여 만든 미리보기를 구석에 딱 붙일 때 써요.',
    pro: '초깃값은 한가운데라서 절반으로 줄이면 사방으로 4분의 1씩 비어요. 이 값을 주면 왼쪽 위는 그대로이고 오른쪽과 아래만 줄어들어요. 0 0 이라고 적어도 같아요. 눈에 보이는 크기만 바뀌고 차지하는 자리는 원래 크기예요. 그래서 줄인 것은 width 와 height 를 줄인 크기로 적은 상자에 담아야 뒤의 것이 당겨져요.',
    tips: ['자리까지 같이 줄이려면 zoom 을 써요. 이때는 기준점을 정할 필요가 없어요.', '펼쳐지는 목록은 단추에 붙은 쪽을 기준으로 삼아요. 왼쪽 단추면 top left, 오른쪽 단추면 top right 예요.'],
    demo: {
      html: `<div class="frame">
  <div class="box"><b>제주 여행</b><p>맑고 바람이<br>조금 불어요.</p></div>
</div>`,
      css: `.frame { width: 224px; height: 140px; outline: 3px dashed #8a93b5; }
.box { box-sizing: border-box; height: 100%; padding: 14px 18px; border-top: 34px solid #3451c6; background: #ffd65a; color: #16205e; text-align: left; font-size: 18px; line-height: 1.35; }
.box b { font-size: 22px; }
.box p { margin: 0; }`,
      base: 'transform: scale(.6)',
      prop: 'transform-origin',
      vals: [['top left', '왼쪽 위에 붙은 채 줄어들어요'], ['center', '사방이 고르게 비어요 (초깃값)'], ['bottom right', '오른쪽 아래에 붙어요'], ['top', '위쪽 한가운데에 매달려요']],
    },
    see: ['transform-origin', 'scale', 'zoom', 'transform', 'fn-scale', 'make-dropdown'],
    kw: '축소 미리보기 썸네일 왼쪽 위 기준 스케일 기준점 구석에서 커지기 여백이 생김 트랜스폼 오리진 0 0',
  },
  {
    id: 'allow-keywords', name: 'interpolate-size: allow-keywords', ko: 'auto 까지 이어 주기', cat: 'motion', lv: 3, kind: 'val',
    easy: '글 길이에 맞춘 높이까지 부드럽게 늘어나게 허락해요. 접힌 글이 얼마나 길지 몰라도 스르르 펴지는 칸을 만들 수 있어요.',
    pro: 'transition 과 @keyframes 둘 다에 들어요. 초깃값이 numeric-only 인 까닭은 옛 사이트에서 height: auto 로 툭 열리던 것이 갑자기 움직이지 않게 하려는 거예요. 그래서 직접 켜야 해요. 물려받는 값이라 :root 에 한 번 적으면 돼요. 움직임이 걸린 그 요소에서 켜져 있어야 하고, 넘치는 글은 overflow: clip 이나 hidden 으로 가려야 해요.',
    tips: ['크롬과 엣지에서만 돼요. 모르는 브라우저에서는 움직임 없이 바로 열려서 쓰는 데 탈은 없어요.', '모든 브라우저에서 움직여야 하면 grid-template-rows 를 0fr 에서 1fr 로 바꾸는 방법을 써요.', 'max-height 를 넉넉히 적는 옛 방법은 짧은 글일수록 닫을 때 한참 뜸을 들여요.'],
    demo: {
      html: `<div class="fold">
  <b>준비물</b>
  <div class="box">우산과 충전기<br>물병 하나<br>종이 지도<br>바람 막는 모자</div>
</div>`,
      css: `.fold { width: 220px; height: 148px; text-align: left; font-size: 16px; }
.fold b { display: block; padding: 0 14px; border-radius: 10px 10px 0 0; background: #3451c6; color: #fff; line-height: 34px; }
.box { overflow: hidden; padding: 0 14px; background: #dbe1ff; color: #16205e; line-height: 28px; border-bottom: 4px solid #3451c6; }
@keyframes d-open { from { height: 0; } to { height: auto; } }`,
      base: 'animation: d-open 3s -1.6s linear infinite alternate',
      prop: 'interpolate-size',
      vals: [['allow-keywords', '글 길이만큼 스르르 열렸다가 닫혀요'], ['numeric-only', '중간 없이 한순간에 열리고 닫혀요 (초깃값)']],
    },
    see: ['interpolate-size', 'fn-calc-size', 'transition', 'overflow', 'html:details', 'details-content'],
    kw: 'height auto 애니메이션 높이 트랜지션 안먹힘 아코디언 부드럽게 접었다 펴기 스르르 펼치기 max-height',
  },
  {
    id: 'will-change-transform', name: 'will-change: transform', ko: '움직일 준비 시키기', cat: 'motion', lv: 3, kind: 'val',
    easy: '이 요소가 곧 옮겨지거나 커질 거라고 미리 알려요. 브라우저가 따로 떼어 그려 둬서, 끌거나 밀기 시작할 때의 버벅임을 줄일 수 있어요.',
    pro: '아직 움직이지 않아도 transform 을 준 것처럼 다뤄요. 안의 absolute 와 fixed 자식이 이 요소를 기준으로 놓이고 쌓임 맥락도 생겨요. 겉모습은 그대로인데 배지의 자리가 바뀌었다면 이 값 때문이에요. 떼어 낸 그림은 메모리를 써요. 가로세로 1000px 상자는 두 배로 촘촘한 화면에서 16MB 쯤 돼요. 목록의 줄마다 주면 오히려 느려질 수 있어요.',
    tips: ['@keyframes 와 transition 으로 움직이는 동안에는 브라우저가 알아서 준비해요. 손으로 끄는 것처럼 JS 로 옮길 때 써요.', '끌기 시작할 때 주고, 놓으면 auto 로 되돌려요.', '떼어 낸 글자를 크게 키우면 흐릿할 수 있어요. 다 움직였으면 지워요.'],
    demo: {
      html: `<div class="page">
  <div class="card box">제주<b>새 글</b></div>
</div>`,
      css: `.page { position: relative; box-sizing: border-box; width: 244px; height: 146px; padding: 46px 0 0 20px; border: 3px dashed #8a93b5; }
.card { width: 128px; border-radius: 12px; background: #3451c6; color: #fff; font-size: 26px; font-weight: 700; line-height: 76px; }
.card b { position: absolute; top: -3px; right: -3px; padding: 0 12px; background: #ffd65a; color: #16205e; font-size: 16px; line-height: 32px; }`,
      prop: 'will-change',
      vals: [['transform', '배지가 파란 카드의 구석에 붙어요'], ['auto', '배지는 position 이 있는 점선 상자의 구석으로 가요 (초깃값)'], ['opacity', '자식이 놓이는 기준은 안 바뀌어요']],
    },
    see: ['will-change', 'transform', 'idea-containing-block', 'idea-render-steps', 'idea-stacking-context', 'why-fixed-in-transform'],
    kw: '윌체인지 성능 버벅임 끊김 레이어 분리 GPU 가속 메모리 드래그 부드럽게 fixed 안먹힘 기준 바뀜',
  },
] satisfies CssEntry[]

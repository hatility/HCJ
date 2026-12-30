// 세부 속성과 앵커 배치 더 보기: 한쪽 여백 · 한 모서리처럼 단축 속성을 나눠 쓰는 것, 기준 요소에 붙여 띄우기의 나머지, 컨테이너 쿼리의 세부 속성
import type { CssEntry } from '../../types'

// 아홉 칸 그림(30 × 30, 한 칸 10): 모서리는 주황, 변은 파랑 바탕에 노란 점, 가운데는 연파랑. border-image 의 조각을 보여 줘요
const NINE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='30' height='30'%3E%3Crect width='30' height='30' fill='%233451c6'/%3E%3Crect x='10' y='10' width='10' height='10' fill='%23dbe1ff'/%3E%3Cpath d='M0 0h10v10H0zM20 0h10v10H20zM0 20h10v10H0zM20 20h10v10H20z' fill='%23b3400a'/%3E%3Cg fill='%23ffd65a'%3E%3Ccircle cx='15' cy='5' r='4'/%3E%3Ccircle cx='25' cy='15' r='4'/%3E%3Ccircle cx='15' cy='25' r='4'/%3E%3Ccircle cx='5' cy='15' r='4'/%3E%3C/g%3E%3C/svg%3E")`
// 앵커 무대: 점선 상자 안의 기준 요소 '제주'(.city)와 띄운 말풍선(.box)
const TIP = '.box { padding: 2px 8px; border-radius: 6px; background: #ffd65a; color: #16205e; font-size: 12px; white-space: nowrap; }'
const CITY = '.city { anchor-name: --city; padding: 8px 16px; border-radius: 6px; background: #3451c6; color: #fff; font-weight: 700; }'
const FRAME = '.wrap { position: relative; width: 240px; height: 130px; outline: 1px dashed #9aa5e8; background: #f4f5ff; }'

export default [
  // ─── 크기 · 여백 ───
  {
    id: 'padding-sides', name: 'padding-top · padding-right · padding-bottom · padding-left', ko: '한쪽 안쪽 여백', cat: 'box', lv: 2, kind: 'prop',
    easy: '상자의 위, 오른쪽, 아래, 왼쪽 가운데 한쪽에만 안쪽 여백을 줘요. 그림 넣을 자리를 비우려고 왼쪽만 넓히는 일처럼 한쪽만 띄울 때 써요.',
    pro: 'padding 이 묶는 네 세부 속성이에요. 길이와 퍼센트를 쓰고, 음수와 auto 는 쓸 수 없어요. 퍼센트는 위아래 쪽도 담는 블록의 너비가 기준이라, padding-top 에 퍼센트를 주면 너비에 비례한 높이가 생겨요. 배경은 여백까지 칠해지고, box-sizing 이 content-box 면 여백만큼 상자가 커져요. 인라인 요소의 위아래 여백은 배경만 넓히고 줄 높이는 밀어내지 않아요.',
    tips: ['padding 을 먼저 적고 padding-left 를 뒤에 적어야 왼쪽만 바뀌고, 거꾸로 적으면 padding 이 덮어써요.', '입력 칸에 돋보기 같은 배경 그림을 넣을 때는 padding-left 로 글이 그림과 겹치지 않게 비워 둬요.', 'padding-top: 56.25% 로 16:9 칸을 만들던 옛 방법은 이제 aspect-ratio 로 바꿔 써요.'],
    demo: {
      html: '<p class="box">제주 맑음 18도</p>',
      css: '.box { position: relative; width: 170px; margin: 0 auto; padding: 8px; background: #dbe1ff; color: #16205e; text-align: left; }\n.box::before { content: ""; position: absolute; left: 8px; top: 50%; width: 16px; height: 16px; margin-top: -8px; border-radius: 50%; background: #ffd65a; }',
      prop: 'padding-left',
      vals: [['32px', '왼쪽만 넓혀 해 그림 자리를 비워요'], ['8px', '좁아서 글이 해 그림과 겹쳐요'], ['0', '여백 없음 (초깃값)']],
    },
    syntax: '<length-percentage [0,∞]>', init: '0', inh: false, applies: '표의 줄, 열과 그 묶음을 뺀 모든 요소', anim: true,
    see: ['padding', 'margin-sides', 'padding-inline', 'box-sizing', 'aspect-ratio', 'border-sides'],
    kw: '패딩 탑 패딩 레프트 패딩 바텀 위쪽 여백 왼쪽 여백 아래쪽 여백 오른쪽 여백 한쪽만 띄우기 아이콘 자리',
    mdn: 'Web/CSS/padding-top',
  },
  {
    id: 'margin-sides', name: 'margin-top · margin-right · margin-bottom · margin-left', ko: '한쪽 바깥 여백', cat: 'box', lv: 2, kind: 'prop',
    easy: '상자의 위, 오른쪽, 아래, 왼쪽 가운데 한쪽에만 바깥 여백을 줘요. 제목 아래만 띄우거나, 단추 하나를 줄 끝으로 밀 때 써요.',
    pro: 'margin 이 묶는 네 세부 속성이에요. 길이, 퍼센트, auto 를 쓰고 음수도 돼요. 퍼센트는 위아래 쪽도 담는 블록의 너비가 기준이에요. auto 는 남는 자리를 그쪽 여백으로 가져가서, 플렉스 아이템에 margin-left: auto 를 주면 그 아이템부터 줄 끝으로 밀려나요. 위아래로 맞닿은 블록의 margin-bottom 과 margin-top 은 더해지지 않고 큰 쪽 하나로 합쳐져요.',
    tips: ['글 사이 간격을 margin-bottom 으로만 주기로 정해 두면 여백이 합쳐져 헷갈리는 일이 줄어요.', '메뉴의 로그인 단추처럼 하나만 끝에 붙일 때는 그 플렉스 아이템에 margin-left: auto 를 줘요.', '오른쪽부터 쓰는 글도 맞추려면 margin-left 대신 margin-inline-start 를 써요.'],
    demo: {
      html: '<div class="wrap"><span>서울</span><span class="box">부산</span><span>제주</span></div>',
      css: '.wrap { display: flex; width: 228px; padding: 6px; outline: 1px dashed #9aa5e8; background: #f4f5ff; }\n.wrap span { padding: 6px 10px; background: #dbe1ff; color: #16205e; font-weight: 600; }\n.wrap .box { background: #3451c6; color: #fff; }',
      prop: 'margin-left',
      vals: [['auto', '남는 자리를 모두 왼쪽 여백으로 가져가 부산부터 끝으로 밀려요'], ['24px', '왼쪽에만 24픽셀'], ['-12px', '음수라 왼쪽의 서울 위로 겹쳐요'], ['0', '여백 없음 (초깃값)']],
    },
    syntax: '<length-percentage> | auto', init: '0', inh: false, applies: '표 안쪽 요소(줄, 칸 등)를 뺀 모든 요소', anim: true,
    see: ['margin', 'padding-sides', 'margin-inline', 'idea-margin-collapse', 'justify-content', 'gap', 'margin-trim'],
    kw: '마진 탑 마진 바텀 마진 레프트 위쪽 여백 아래쪽 여백 왼쪽 여백 오른쪽 여백 한쪽만 띄우기 끝으로 밀기 오른쪽정렬 위여백 아래여백',
    mdn: 'Web/CSS/margin-top',
  },
  {
    id: 'overflow-clip-margin', name: 'overflow-clip-margin', ko: '잘리는 경계 넓히기', cat: 'box', lv: 3, kind: 'prop',
    easy: 'overflow: clip 으로 넘친 것을 자를 때, 상자 가장자리에서 얼마나 바깥까지는 그대로 보여 줄지 정해요. 그림자나 딱지가 가장자리에서 딱 잘리지 않게 여유를 줘요.',
    pro: 'overflow 가 clip 이거나 contain: paint 로 가둔 요소에 듣고, hidden, scroll, auto 에는 듣지 않아요. 값은 길이와, 어느 가장자리부터 잴지 정하는 content-box, padding-box, border-box 를 함께 적어요. 상자 이름을 빼면 padding-box 부터 재요. 크롬은 overflow-x 와 overflow-y 가 둘 다 clip 일 때만 듣고, 사파리는 아직 이 속성을 지원하지 않아요.',
    tips: ['스크롤이 필요 없어서 hidden 을 쓰던 자리라면 clip 으로 바꿔야 이 여유를 줄 수 있어요.', '사파리에서는 여유 없이 가장자리에서 잘리니, 꼭 보여야 하는 그림자는 padding 으로 자리를 남겨요.', '가장자리보다 안쪽에서 자르려면 content-box 를 적어요. 음수 길이는 아직 크롬만 받아요.'],
    demo: {
      html: '<div class="box"><span class="tag">맑음</span>제주 여행</div><p class="note">이 브라우저는 아직 overflow-clip-margin 을 지원하지 않아요.</p>',
      css: '.box { position: relative; width: 150px; margin: 16px auto 0; padding: 12px 16px; background: #dbe1ff; color: #16205e; font-weight: 600; outline: 1px dashed #9aa5e8; }\n.tag { position: absolute; top: -8px; right: -24px; padding: 2px 8px; border-radius: 999px; background: #b3400a; color: #fff; font-size: 12px; }\n.note { display: none; margin: 10px 0 0; color: #b3400a; font-size: 12px; }\n@supports not (overflow-clip-margin: 1px) {\n  .note { display: block; }\n}',
      base: 'overflow-clip-margin: 12px',
      prop: 'overflow',
      vals: [['clip', '가장자리 밖 12픽셀까지 그리고 그 밖은 잘라요'], ['hidden', 'hidden 에는 여유가 듣지 않아 가장자리에서 잘려요'], ['visible', '자르지 않아요 (초깃값)']],
    },
    syntax: '<visual-box> || <length>', init: '0px', inh: false, applies: '블록 컨테이너, 플렉스 컨테이너, 그리드 컨테이너, 대체 요소 (img, video 등)', anim: true,
    see: ['overflow', 'overflow-x', 'box-shadow', 'outline-offset', 'contain'],
    kw: '오버플로 클립 마진 잘림 여유 그림자 잘림 클립 여백 자르기 overflow clip 딱지 배지',
  },
  {
    id: 'max-inline-size', name: 'min-inline-size · max-inline-size · min-block-size · max-block-size', ko: '글 방향 크기 범위', cat: 'box', lv: 3, kind: 'prop',
    easy: '글이 흐르는 방향과 줄이 쌓이는 방향으로 상자가 얼마나 작아지고 커질 수 있는지 정해요. 가로로 쓰는 글에서 max-inline-size 는 max-width 와 같아요.',
    pro: 'min-width, max-width, min-height, max-height 를 글 쓰는 방향에 맞춰 부르는 논리 속성이에요. inline 은 글자가 이어지는 방향, block 은 줄이 쌓이는 방향이라, 세로쓰기에서는 max-inline-size 가 max-height 처럼 움직여요. 쓸 수 있는 값은 짝이 되는 물리 속성과 같고, 초깃값은 min 쪽이 auto, max 쪽이 none 이에요. 같은 방향의 min 과 max 가 부딪히면 min 이 이겨요.',
    tips: ['글 줄의 길이를 막는 max-inline-size: 40rem 은 세로쓰기로 바꿔도 한 줄의 길이를 지켜요.', 'max-width 와 max-inline-size 를 함께 적으면 가로쓰기에서는 같은 자리를 정하는 것이라 뒤에 적은 쪽이 이겨요.', 'min-block-size 를 주면 글이 적어도 그만큼 높이가 남고, 글이 많으면 따라 늘어나요.'],
    demo: {
      html: '<div class="wrap"><p class="box">내일은 비가 와요. 우산을 챙겨요.</p><p class="box v">내일은 비가 와요.</p></div>',
      css: '.wrap { display: flex; gap: 12px; align-items: flex-start; width: 250px; height: 130px; text-align: left; }\n.box { flex: none; margin: 0; padding: 4px 8px; background: #dbe1ff; color: #16205e; font-size: 13px; word-break: keep-all; }\n.v { writing-mode: vertical-rl; background: #ffd65a; }',
      prop: 'max-inline-size',
      vals: [['90px', '가로 글은 너비, 세로 글은 높이가 90픽셀까지'], ['60px', '글 방향으로 60픽셀까지라 줄이 더 자주 바뀌어요'], ['none', '막지 않음 (초깃값)']],
    },
    syntax: "min-*: <'min-width'>, max-*: <'max-width'>", init: 'min 은 auto, max 는 none', inh: false, applies: 'width, height 와 같아요', anim: true,
    see: ['inline-size', 'max-width', 'min-height', 'idea-logical', 'writing-mode', 'min-width'],
    kw: '논리 속성 최대 너비 최소 높이 세로쓰기 최대 크기 최소 크기 맥스 인라인 사이즈 민 블록 사이즈',
  },
  // ─── 테두리 · 그림자 ───
  {
    id: 'border-radius-corners', name: 'border-top-left-radius · border-top-right-radius · border-bottom-right-radius · border-bottom-left-radius', ko: '한 모서리 둥글기', cat: 'border', lv: 2, kind: 'prop',
    easy: '네 모서리 가운데 하나만 골라 둥글게 깎아요. 말풍선이나 탭처럼 모서리마다 둥글기가 다른 모양을 만들 때 써요.',
    pro: 'border-radius 가 묶는 네 세부 속성이에요. 값이 하나면 가로와 세로 반지름이 같고, 둘이면 가로 다음 세로 반지름인 타원 모서리예요. 단축 속성과 달리 빗금(/) 없이 빈칸으로 나눠 적어요. 퍼센트는 가로가 상자의 너비, 세로가 높이 기준이에요. 글 방향을 따르는 border-start-start-radius 같은 논리 이름도 넷 있고, 이름의 앞은 block, 뒤는 inline 쪽이에요.',
    tips: ['border-radius 를 먼저 적고 그 뒤에 한 모서리만 적어야 그 모서리만 바뀌어요.', '말풍선은 꼬리 쪽 모서리 하나만 0 으로 두면 꼬리처럼 보여요.', 'border-start-start-radius 는 가로쓰기에서 왼쪽 위지만, direction: rtl 이면 오른쪽 위를 둥글게 해요.'],
    demo: {
      html: '<p class="box">내일은 비가 와요.</p>',
      css: '.box { display: inline-block; margin: 0; padding: 14px 20px; background: #3451c6; color: #fff; font-weight: 600; }',
      base: 'border-radius: 18px',
      prop: 'border-bottom-left-radius',
      vals: [['0', '왼쪽 아래만 각지게 해서 말풍선 꼬리처럼'], ['40px 8px', '가로 40, 세로 8 의 납작한 타원'], ['50%', '상자 너비와 높이의 절반씩'], ['18px', '다른 모서리와 같게']],
    },
    syntax: '<length-percentage [0,∞]>{1,2}', init: '0', inh: false, anim: true,
    see: ['border-radius', 'border-logical', 'border-sides', 'idea-logical', 'clip-path'],
    kw: '모서리 하나만 둥글게 한쪽 모서리 왼쪽 위 모서리 오른쪽 아래 모서리 말풍선 탭 라운드 border-start-start-radius border-start-end-radius border-end-start-radius border-end-end-radius 논리 모서리',
    mdn: 'Web/CSS/border-top-left-radius',
  },
  {
    id: 'border-image-parts', name: 'border-image-source · border-image-slice · border-image-width · border-image-outset · border-image-repeat', ko: '그림 테두리 나눠 정하기', cat: 'border', lv: 3, kind: 'prop',
    easy: '그림 테두리(border-image)를 쓸 그림, 자르는 자리, 굵기, 바깥으로 밀기, 되풀이 방식으로 나눠 하나씩 정해요. 하나만 바꾸거나 값을 읽기 쉽게 적을 때 써요.',
    pro: 'source 는 쓸 그림이고, slice 는 그림을 아홉 조각으로 나눌 네 선의 자리예요. slice 의 숫자는 그림의 픽셀(벡터 그림은 좌표)이고, fill 을 붙여야 가운데 조각도 그려요. width 는 그림을 그릴 굵기로 숫자는 border-width 의 몇 배인지를 뜻하고, outset 은 테두리 바깥으로 밀어낼 거리예요. repeat 은 변 조각을 stretch, repeat, round, space 가운데 하나로 채워요.',
    tips: ['border-image-width 는 그릴 굵기일 뿐 자리는 border-width 가 잡아서, 더 크게 주면 그림이 안쪽 글의 뒤까지 들어와요.', 'border-image 단축 속성을 뒤에 적으면 따로 정한 세부 속성이 모두 초깃값으로 돌아가요.', 'round 는 조각이 딱 맞게 들어가도록 크기를 조금 바꾸고, space 는 크기를 두고 사이를 띄워요.'],
    demo: {
      html: '<div class="box">제주 여행</div>',
      css: `.box { width: 170px; margin: 0 auto; padding: 10px; border: 15px solid #3451c6; border-image-source: ${NINE}; color: #16205e; font-weight: 600; }`,
      base: 'border-image-slice: 10',
      prop: 'border-image-repeat',
      vals: [['round', '조각 크기를 조금 바꿔 딱 맞게 채워요'], ['repeat', '크기는 두고 되풀이해서 양 끝 조각이 잘려요'], ['repeat stretch', '가로 변은 되풀이, 세로 변은 늘이기'], ['stretch', '한 조각을 길게 늘여 채워요 (초깃값)']],
    },
    init: 'source none, slice 100%, width 1, outset 0, repeat stretch', inh: false, applies: 'border-collapse: collapse 인 표의 안쪽 요소를 뺀 모든 요소',
    see: ['border-image', 'border-width', 'border-style', 'fn-linear-gradient', 'background-repeat'],
    kw: '보더 이미지 슬라이스 9분할 아홉 조각 그림 테두리 테두리 무늬 되풀이 늘이기 round repeat stretch outset fill',
    mdn: 'Web/CSS/border-image#constituent_properties',
  },
  {
    id: 'outline-parts', name: 'outline-color · outline-style · outline-width', ko: '바깥 선 나눠 정하기', cat: 'border', lv: 2, kind: 'prop',
    easy: '바깥 선(outline)의 색, 모양, 굵기를 하나씩 따로 정해요. 초점이 갔을 때 선의 색만 바꾸는 일처럼 하나만 고칠 때 써요.',
    pro: 'outline 이 묶는 세 세부 속성이에요. outline-style 의 초깃값이 none 이라 모양을 정하지 않으면 색과 굵기를 줘도 그려지지 않아요. 모양은 테두리와 같은 값을 쓰되 hidden 은 안 되고, 브라우저의 초점 고리를 그리는 auto 가 더 있어요. 굵기의 thin, medium, thick 은 1px, 3px, 5px 이고, 색의 초깃값은 글자색(currentcolor)이에요. 색과 굵기는 부드럽게 바뀌지만 모양은 한 번에 바뀌어요.',
    tips: ['굵기와 색만 적고 outline-style 을 빼면 아무것도 보이지 않아요.', 'auto 의 생김새는 브라우저마다 달라서, 디자인을 맞추려면 solid 같은 모양을 정해요.', '초점 표시의 색은 바탕과 밝기 차이가 큰 색으로 골라야 키보드 사용자가 잘 봐요.'],
    demo: { on: 'box', base: 'outline-width: 4px; outline-color: #b3400a', prop: 'outline-style', vals: [['dashed', '끊긴 선'], ['double', '두 겹 선'], ['auto', '브라우저가 그리는 초점 고리 모양'], ['none', '모양이 없어서 색과 굵기를 정해도 안 보여요 (초깃값)']] },
    syntax: '색 <color>, 모양 auto | <outline-line-style>, 굵기 <line-width>', init: '색 currentcolor, 모양 none, 굵기 medium', inh: false,
    see: ['outline', 'outline-offset', 'focus-visible', 'border-style', 'border-color', 'accent-color'],
    kw: '아웃라인 컬러 아웃라인 스타일 아웃라인 위드스 외곽선 색 외곽선 굵기 초점 링 색 포커스 링 점선 바깥선 모양',
    mdn: 'Web/CSS/outline#constituent_properties',
  },
  // ─── 놓는 방식 ───
  {
    id: 'inset-logical', name: 'inset-inline · inset-block', ko: '글 방향 기준 거리', cat: 'layout', lv: 3, kind: 'prop',
    easy: 'top, right, bottom, left 를 글이 흐르는 방향에 맞춰 적어요. 가로로 쓰는 글에서 inset-inline 은 왼쪽과 오른쪽, inset-block 은 위와 아래의 거리예요.',
    pro: 'inset-inline 은 글자가 이어지는 방향의 양 끝, inset-block 은 줄이 쌓이는 방향의 양 끝에서 떨어질 거리를 정하는 단축 속성이에요. 값이 하나면 양 끝에, 둘이면 시작 쪽과 끝 쪽에 줘요. 한쪽만은 inset-inline-start 처럼 적어요. direction: rtl 이면 inline 의 시작이 오른쪽이고, 세로쓰기면 두 방향이 서로 바뀌어요. position 이 static 이 아닐 때만 작동하고, 같은 쪽을 정하는 left 같은 속성과는 뒤에 적은 쪽이 이겨요.',
    tips: ['닫기 단추를 inset-inline-end: 8px 로 두면 오른쪽부터 쓰는 글에서는 저절로 왼쪽에 붙어요.', 'inset 은 이름과 달리 늘 위, 오른쪽, 아래, 왼쪽 차례라서 글 방향을 따르지 않아요.', 'inset-inline: 0 은 가로쓰기에서 left: 0 과 right: 0 을 함께 준 것과 같아요.'],
    demo: {
      html: '<p class="frame">왼쪽부터 쓰는 글<span class="box">닫기</span></p><p class="frame" dir="rtl">오른쪽부터 쓰는 글<span class="box">닫기</span></p>',
      css: '.frame { position: relative; width: 220px; margin: 0 auto 8px; padding: 30px 10px 8px; outline: 1px dashed #9aa5e8; background: #f4f5ff; font-size: 12px; text-align: start; }\n.box { position: absolute; inset-block-start: 6px; padding: 1px 8px; border-radius: 4px; background: #b3400a; color: #fff; }',
      prop: 'inset-inline',
      vals: [['8px auto', '시작 쪽에서 8픽셀. 위는 왼쪽, 아래는 오른쪽이에요'], ['auto 8px', '끝 쪽에서 8픽셀'], ['0', '양 끝 모두 0 이라 가로로 꽉 차요'], ['auto', '흐름에 있을 때의 자리 (초깃값)']],
    },
    syntax: "<'top'>{1,2}", init: 'auto', inh: false, applies: '위치가 잡힌 요소 (position 이 static 이 아닌 요소)', anim: true, since: 2021,
    parts: ['inset-inline-start', 'inset-inline-end', 'inset-block-start', 'inset-block-end'],
    see: ['inset', 'top', 'position', 'idea-logical', 'direction', 'margin-inline'],
    kw: '논리 속성 인셋 인라인 인셋 블록 시작 쪽 끝 쪽 위치 rtl 오른쪽부터 쓰는 글 inset-inline-start inset-inline-end inset-block-start inset-block-end',
    mdn: 'Web/CSS/inset-inline',
  },
  {
    id: 'position-try-fallbacks', name: 'position-try-fallbacks · position-try-order · position-try', ko: '넘칠 때 다른 자리', cat: 'layout', lv: 3, kind: 'prop',
    easy: '기준 요소 옆에 띄운 말풍선이 넘칠 때 대신 놓을 자리를 차례로 적어 둬요. 위에 자리가 없으면 아래로 뒤집는 일을 JS 없이 CSS 로 해요.',
    pro: '값은 쉼표로 나눈 후보 목록이에요. flip-block, flip-inline, flip-start 는 지금 자리를 위아래, 좌우, 대각선으로 뒤집은 자리이고, right 같은 position-area 값이나 @position-try 로 만든 --이름도 적어요. 처음 자리가 놓일 칸(position-area 의 칸이나 inset 으로 줄인 담는 블록)을 넘칠 때만 후보를 차례로 대 보고, 넘치지 않는 첫 후보를 써요. 모두 넘치면 처음 자리로 돌아가요. position-try-order 를 most-height 처럼 주면 자리가 가장 넓은 후보부터 고르고, position-try 는 둘을 묶은 단축 속성이에요.',
    tips: ['flip-block flip-inline 처럼 빈칸으로 함께 적으면 한 후보 안에서 둘 다 뒤집어 대각선 반대쪽에 놓여요.', '후보마다 margin 이나 크기까지 바꿔야 하면 @position-try 로 이름 붙인 후보를 만들어요.', '놓일 칸은 띄운 요소를 담는 블록 안에서 나누니, 작은 상자 안에서는 생각보다 일찍 뒤집혀요.'],
    demo: {
      html: '<div class="wrap"><span class="city">제주</span><span class="box">맑음 18도</span></div>',
      css: `${FRAME}\n.wrap { box-sizing: border-box; padding-top: 10px; }\n${CITY}\n.city { display: inline-block; }\n${TIP}\n.box { margin: 4px; }`,
      base: 'position: absolute; position-anchor: --city; position-area: top',
      prop: 'position-try-fallbacks',
      vals: [['flip-block', '위에 자리가 없어 아래로 뒤집어요'], ['left, bottom', '왼쪽을 먼저 대 보고, 넘치면 아래로'], ['right', '오른쪽 칸으로 옮겨요'], ['none', '후보가 없어 좁은 위 칸에 억지로 놓여 제주를 가려요 (초깃값)']],
    },
    syntax: "none | [ [ <dashed-ident> || <try-tactic> ] | <'position-area'> ]#", init: 'none', inh: false, applies: '절대 위치 요소 (position 이 absolute 나 fixed 인 요소)', anim: false, since: 2026,
    see: ['anchor-name', 'at-position-try', 'fn-anchor', 'position-visibility', 'anchor-scope', 'position'],
    kw: '앵커 포지셔닝 넘침 뒤집기 툴팁 자리 바꾸기 폴백 fallback flip-block flip-inline 자리 후보 position-try-options 말풍선 아래로',
  },
  {
    id: 'anchor-scope', name: 'anchor-scope', ko: '기준 이름 가두기', cat: 'layout', lv: 3, kind: 'prop',
    easy: '같은 이름의 기준 요소가 여럿일 때, 그 이름이 이 요소 안에서만 통하게 가둬요. 카드마다 말풍선을 붙여도 제 카드 안의 기준을 찾아가요.',
    pro: 'anchor-name 은 문서 전체에서 통해서, 같은 이름이 여럿이면 띄운 요소는 알맞은 요소 가운데 HTML 에서 마지막에 나온 것을 기준으로 삼아요. anchor-scope 에 이름을 적으면 그 이름은 이 요소와 자손 안에서만 찾을 수 있어요. 그래서 안의 띄운 요소는 같은 카드의 기준을 보고, 밖에서는 안의 기준이 보이지 않아요. all 은 모든 이름을 가두고, 초깃값 none 은 가두지 않아요.',
    tips: ['목록의 줄마다 같은 anchor-name 을 줄 때 anchor-scope 를 빼면 말풍선이 모두 마지막 줄로 몰려요.', '보통은 기준 요소와 띄운 요소를 함께 감싼 요소에 줘요.', '가둘 이름을 하나하나 적기 번거로우면 all 을 써요.'],
    demo: {
      html: '<div class="wrap"><div class="box"><b>서울</b><i>흐림</i></div><div class="box"><b>부산</b><i>맑음</i></div><div class="box"><b>제주</b><i>비</i></div></div>',
      css: `.wrap { position: relative; display: flex; gap: 10px; width: 240px; padding-top: 40px; }\n.box { flex: 1; padding: 8px 4px; border-radius: 6px; background: #dbe1ff; }\n.box b { anchor-name: --city; color: #16205e; }\n.box i { position: absolute; position-anchor: --city; position-area: top; margin-bottom: 8px; font-style: normal; }\n${TIP.replace('.box', '.box i')}`,
      vals: [['--city', '카드마다 제 기준을 찾아가요'], ['all', '모든 이름을 카드 안에 가둬요'], ['none', '모두 마지막 카드의 기준으로 몰려요 (초깃값)']],
    },
    syntax: 'none | all | <dashed-ident>#', init: 'none', inh: false, anim: false, since: 2026,
    see: ['anchor-name', 'position-try-fallbacks', 'position-visibility', 'fn-anchor', 'at-scope'],
    kw: '앵커 스코프 앵커 이름 범위 이름 겹침 같은 이름 카드마다 말풍선 목록 툴팁 앵커 포지셔닝',
    mdn: 'Web/CSS/Reference/Properties/anchor-scope',
  },
  {
    id: 'position-visibility', name: 'position-visibility', ko: '띄운 요소 숨김 조건', cat: 'layout', lv: 3, kind: 'prop',
    easy: '기준 요소에 붙여 띄운 말풍선을 언제 숨길지 정해요. 목록을 굴려 기준 요소가 가려지면 말풍선도 함께 숨겨서, 아무것도 없는 곳을 가리키지 않게 해요.',
    pro: 'position 이 absolute 나 fixed 인 요소에 줘요. anchor-visible 은 기준 요소가 스크롤 상자 밖으로 나가 하나도 보이지 않으면 숨기고, anchor-valid 는 position-anchor 로 이은 기준 요소를 찾지 못하면 숨겨요. no-overflow 는 자리 후보를 다 대 봐도 놓일 칸을 넘치면 숨겨요. 셋은 빈칸으로 함께 적을 수 있고, always 는 늘 보여요. 초깃값이 anchor-visible 이라 따로 적지 않아도 기준이 가려지면 숨어요.',
    tips: ['기준 요소가 반쯤 가려졌을 때는 숨기지 않고, 다 가려져야 숨겨요.', 'no-overflow 는 숨기기만 하니, 다른 자리로 옮기려면 position-try-fallbacks 를 함께 적어요.', '예전 글의 anchors-visible, anchors-valid 는 s 가 붙은 옛 이름이고, 지금은 anchor-visible, anchor-valid 로 적어요.'],
    demo: {
      html: '<div class="wrap"><ul class="list"><li>서울</li><li>부산</li><li>제주</li><li>강릉</li><li class="city">전주</li></ul><span class="box">비 와요</span></div>',
      css: `.wrap { position: relative; width: 240px; height: 130px; text-align: left; }\n.list { width: 110px; height: 76px; margin: 0; padding: 0; overflow: auto; list-style: none; outline: 1px dashed #9aa5e8; background: #f4f5ff; }\n.list li { padding: 2px 10px; }\n.list .city { anchor-name: --city; background: #3451c6; color: #fff; font-weight: 700; }\n${TIP}\n.box { margin-left: 8px; }`,
      base: 'position: absolute; position-anchor: --city; position-area: right',
      vals: [['always', '전주가 가려져도 말풍선이 떠서 빈 곳을 가리켜요'], ['anchor-visible', '전주가 가려지면 숨어요. 목록을 내려 보세요 (초깃값)']],
    },
    syntax: 'always | [ anchor-valid || anchor-visible || no-overflow ]', init: 'anchor-visible', inh: false, applies: '절대 위치 요소 (position 이 absolute 나 fixed 인 요소)', anim: false, since: 2026,
    see: ['anchor-name', 'position-try-fallbacks', 'anchor-scope', 'visibility', 'overflow'],
    kw: '포지션 비저빌리티 앵커 숨기기 툴팁 숨김 기준 요소 가려짐 스크롤 밖 말풍선 숨기기 anchors-visible no-overflow 앵커 포지셔닝',
  },
  // ─── 플렉스 · 그리드 ───
  {
    id: 'row-gap', name: 'row-gap · column-gap', ko: '줄 사이와 칸 사이', cat: 'flex', lv: 2, kind: 'prop',
    easy: '위아래로 쌓인 줄 사이의 틈(row-gap)과 옆으로 놓인 칸 사이의 틈(column-gap)을 따로 정해요. 카드 목록에서 위아래 틈만 넓히는 일처럼 한 방향만 바꿀 때 써요.',
    pro: 'gap 이 묶는 두 세부 속성이에요. 그리드에서는 row-gap 이 줄(행) 사이, column-gap 이 열 사이를 띄워요. 플렉스에서는 아이템이 옆으로 놓이면 column-gap 이 아이템 사이, row-gap 이 줄바꿈된 줄 사이를 띄우고, flex-direction: column 이면 둘의 몫이 바뀌어요. 값은 0 이상의 길이와 퍼센트예요. 초깃값 normal 은 플렉스와 그리드에서 0, 다단에서 1em 이에요. 옛 이름 grid-row-gap, grid-column-gap 도 아직 읽어요.',
    tips: ['gap: 24px 8px 은 row-gap: 24px 과 column-gap: 8px 을 함께 준 것과 같아요.', '줄바꿈이 없는 한 줄 플렉스에는 줄 사이가 없어서 row-gap 이 아무 일도 하지 않아요.', '다단(column-count)의 단 사이는 column-gap 으로 띄우고, column-rule 로 그 사이에 선도 그어요.'],
    demo: {
      on: 'row',
      html: '<div class="box"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>',
      css: '.box { align-content: start; }\n.box > div { padding: 2px 12px; }',
      base: 'display: grid; grid-template-columns: repeat(3, 1fr); column-gap: 8px',
      prop: 'row-gap',
      vals: [['24px', '줄 사이만 24픽셀. 칸 사이는 8픽셀 그대로'], ['4px', '줄 사이를 좁게'], ['normal', '그리드에서는 0 (초깃값)']],
    },
    syntax: 'normal | <length-percentage [0,∞]>', init: 'normal', inh: false, applies: '플렉스 컨테이너, 그리드 컨테이너, 다단 컨테이너', anim: true, since: 2021,
    see: ['gap', 'grid-template-columns', 'flex-wrap', 'column-count', 'margin-sides'],
    kw: '로우 갭 칼럼 갭 줄 간격 행 간격 열 간격 세로 간격 가로 간격 grid-row-gap grid-column-gap 거터 gutter',
  },
  {
    id: 'grid-column-start', name: 'grid-column-start · grid-column-end · grid-row-start · grid-row-end', ko: '시작 선과 끝 선 따로', cat: 'grid', lv: 3, kind: 'prop',
    easy: '그리드 아이템이 몇 번째 선에서 시작하고 어느 선에서 끝날지 하나씩 따로 정해요. 시작은 그대로 두고 끝만 바꾸는 일처럼 한쪽만 고칠 때 써요.',
    pro: 'grid-column 과 grid-row 가 묶는 네 세부 속성이에요. 값은 선 번호, 선 이름, span, auto 예요. 선은 1부터 세고 음수는 끝 선부터 거꾸로 세요. span 3 은 반대쪽 선에서 세 칸 떨어진 선이에요. 끝이 시작보다 앞이면 둘을 바꿔 읽고, 둘이 같으면 끝을 버려 한 칸만 차지해요. 한쪽만 정하면 다른 쪽은 auto 라서 한 칸이고, 끝만 3 으로 주면 3번 선 바로 앞 칸에 놓여요.',
    tips: ['grid-column: 2 / 4 는 grid-column-start: 2 와 grid-column-end: 4 를 함께 준 것과 같아요.', '시작과 끝을 둘 다 span 으로 적으면 끝 쪽의 span 은 버려요.', 'grid-template-columns 에서 [main-start] 처럼 선에 이름을 붙여 두면 번호 대신 그 이름을 적을 수 있어요.'],
    demo: {
      html: '<div class="wrap"><div>서울</div><div class="box">부산</div><div>제주</div><div>강릉</div><div>전주</div></div>',
      css: '.wrap { display: grid; grid-template-columns: repeat(4, 1fr); width: 250px; background: #eef0ff; outline: 1px dashed #9aa5e8; }\n.wrap > div { padding: 6px 0; background: #3451c6; color: #fff; border-radius: 6px; outline: 2px solid #fff; }\n.wrap > .box { background: #b3400a; }',
      base: 'grid-column-start: 2',
      prop: 'grid-column-end',
      vals: [['span 3', '2번 선에서 세 칸 떨어진 5번 선, 곧 맨 끝까지'], ['4', '2번 선부터 4번 선까지 두 칸'], ['auto', '끝을 정하지 않아 한 칸만 (초깃값)']],
    },
    syntax: '<grid-line>', init: 'auto', inh: false, applies: '그리드 아이템, 그리드가 기준인 절대 위치 요소', anim: false,
    see: ['grid-column', 'grid-row', 'grid-area', 'grid-template-columns', 'grid-auto-flow'],
    kw: '그리드 칼럼 스타트 그리드 칼럼 엔드 그리드 로우 스타트 그리드 로우 엔드 시작 선 끝 선 선 번호 칸 합치기 span',
  },
  // ─── 폼 ───
  {
    id: 'field-sizing', name: 'field-sizing', ko: '글만큼 늘어나는 칸', cat: 'ui', lv: 3, kind: 'prop',
    easy: '입력 칸과 글 상자의 크기를 적은 글의 길이에 맞춰요. 글을 적을수록 칸이 넓어지고, 글 상자는 줄이 늘면 아래로 커져요.',
    pro: '초깃값 fixed 는 칸의 크기를 내용과 상관없이 정해 둬요. input 은 size 속성(기본 20글자), textarea 는 rows 와 cols 로 크기를 정하는 식이에요. content 를 주면 적은 글에 맞춰 크기가 바뀌고, 빈 칸은 placeholder 의 길이를 따라요. textarea 에 width 를 정해 두면 너비는 그대로이고 높이만 줄 수를 따라와요. select 에 주면 가장 긴 항목이 아니라 고른 항목의 길이에 맞춰요.',
    tips: ['글이 늘 때마다 JS 로 scrollHeight 를 재서 높이를 맞추던 일을 이 속성 하나로 끝내요.', '빈 칸이 너무 좁아지지 않게 min-width 를, 끝없이 늘지 않게 max-width 나 max-height 를 함께 줘요.', '지원하지 않는 브라우저에서는 정해진 크기로 보일 뿐이라, 넣어 두어도 탈이 없어요.'],
    demo: {
      html: '<div class="wrap"><input class="box" value="제주" aria-label="도시"><textarea class="box" rows="1" aria-label="날씨 메모">내일은 비가 와요.\n모레는 맑아요.</textarea></div>',
      css: '.wrap { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; width: 240px; margin: 0 auto; }\n.box { max-width: 230px; padding: 4px 8px; font: inherit; }',
      vals: [['content', '적은 글만큼 칸이 줄고, 글 상자는 두 줄로 늘어요. 글을 더 적어 보세요'], ['fixed', '글 길이와 상관없이 정해진 크기 (초깃값)']],
    },
    syntax: 'fixed | content', init: 'fixed', inh: false, applies: '입력 칸, 글 상자, 선택 상자처럼 기본 크기가 있는 폼 요소', anim: false, since: 2026,
    see: ['resize', 'min-width', 'max-width', 'html:textarea', 'html:input', 'width', 'html:contenteditable-plaintext'],
    kw: '필드 사이징 자동 높이 늘어나는 글 상자 자동 크기 입력 칸 크기 textarea 자동 늘이기 오토 사이즈 autosize 글자 수만큼',
  },
  // ─── 함수 · @규칙 ───
  {
    id: 'fn-anchor', name: 'anchor()', ko: '기준 요소 가장자리', cat: 'fn', lv: 3, kind: 'fn',
    easy: '띄운 요소의 top, left 같은 값에 기준 요소의 가장자리 자리를 넣어요. top: anchor(bottom) 이면 기준 요소의 아래 가장자리에 띄운 요소의 위 가장자리를 맞춰요.',
    pro: 'position 이 absolute 나 fixed 인 요소의 inset 속성(top, right, bottom, left 와 inset-* 묶음)에서만 써요. 괄호 안에는 기준 요소의 어느 자리인지를 top, bottom, left, right, center, start, end 나 50% 같은 비율로 적어요. 앞에 --이름을 붙이면 position-anchor 대신 그 이름의 기준을 보고, 쉼표 뒤에는 기준을 찾지 못할 때 쓸 대신 값을 적어요. calc() 안에 넣어 틈을 더할 수도 있어요.',
    tips: ['옆에 붙이기만 할 때는 position-area 가 쉽고, 가장자리끼리 세밀하게 맞출 때 anchor() 를 써요.', 'top 에 anchor(left) 처럼 다른 방향의 자리를 적으면 기준을 못 찾은 것과 같아서 쉼표 뒤의 대신 값을 써요.', 'left: anchor(--a right) 와 right: anchor(--b left) 를 함께 주면 두 기준 요소 사이를 잇는 요소도 만들 수 있어요.'],
    demo: {
      html: '<div class="wrap"><span class="city">제주</span><span class="box">맑음 18도</span></div>',
      css: `${FRAME}\n.wrap { box-sizing: border-box; padding: 30px 0 0 30px; text-align: left; }\n${CITY}\n.city { display: inline-block; }\n${TIP}`,
      base: 'position: absolute; position-anchor: --city; left: anchor(right)',
      prop: 'top',
      vals: [['anchor(bottom)', '제주의 아래 가장자리에 위를 맞춰요'], ['anchor(top)', '제주의 위 가장자리와 나란히'], ['anchor(center)', '제주의 세로 가운데에 위를 맞춰요'], ['calc(anchor(bottom) + 10px)', '아래 가장자리에서 10픽셀 더 내려요'], ['anchor(--rain bottom, 4px)', '--rain 이라는 기준이 없어 대신 값 4px 을 써요']],
    },
    since: 2026,
    see: ['anchor-name', 'fn-anchor-size', 'position-try-fallbacks', 'inset', 'top', 'fn-calc'],
    kw: '앵커 함수 앵커 포지셔닝 기준 요소 가장자리 툴팁 위치 말풍선 붙이기 기준 위치',
    mdn: 'Web/CSS/anchor',
  },
  {
    id: 'fn-anchor-size', name: 'anchor-size()', ko: '기준 요소 크기', cat: 'fn', lv: 3, kind: 'fn',
    easy: '띄운 요소의 너비나 높이 같은 값에 기준 요소의 크기를 넣어요. 펼친 메뉴의 너비를 단추의 너비와 똑같이 맞출 때 써요.',
    pro: 'position 이 absolute 나 fixed 인 요소의 크기 속성(width, height 와 min-*, max-*)과 inset 속성, margin 에서 써요. 괄호 안에는 width, height, inline, block, self-inline, self-block 가운데 어느 쪽 크기를 쓸지 적고, 빼면 그 속성과 같은 방향의 크기를 써요. anchor() 와 달리 다른 방향의 크기를 빌려 와도 돼요. 앞에 --이름을 붙이면 그 이름의 기준을 보고, 쉼표 뒤에는 기준을 찾지 못할 때 쓸 대신 값을 적어요.',
    tips: ['펼친 메뉴에 min-width: anchor-size(width) 를 주면 메뉴가 적어도 단추만큼은 넓어요.', 'calc(anchor-size(width) / 2) 처럼 셈에 넣어 절반이나 두 배로도 써요.', 'font-size 같은 글자 속성에는 쓸 수 없어요.'],
    demo: {
      html: '<div class="wrap"><span class="city">제주 날씨</span><span class="box">맑음</span></div>',
      css: `${FRAME}\n.wrap { display: grid; place-items: center; }\n${CITY}\n${TIP}\n.box { box-sizing: border-box; margin-top: 4px; }`,
      base: 'position: absolute; position-anchor: --city; position-area: bottom',
      prop: 'width',
      vals: [['anchor-size(width)', '제주 날씨 단추와 같은 너비'], ['calc(anchor-size(width) / 2)', '단추 너비의 절반'], ['calc(anchor-size(width) + 40px)', '단추 너비보다 40픽셀 넓게'], ['calc(anchor-size(height) * 2)', '단추 높이의 두 배를 너비로 빌려 와요']],
    },
    since: 2026,
    see: ['fn-anchor', 'anchor-name', 'width', 'fn-calc', 'position-try-fallbacks'],
    kw: '앵커 사이즈 기준 요소 크기 같은 너비 드롭다운 너비 맞추기 메뉴 너비 단추 너비 앵커 포지셔닝',
    mdn: 'Web/CSS/anchor-size',
  },
  {
    id: 'at-position-try', name: '@position-try', ko: '자리 후보 만들기', cat: 'at', lv: 3, kind: 'at',
    easy: '띄운 말풍선이 넘칠 때 옮겨 갈 자리를 이름 붙인 후보로 만들어요. 자리뿐 아니라 여백과 크기까지 함께 바꾼 후보를 position-try-fallbacks 에 적어 써요.',
    pro: '@position-try 뒤에 -- 로 시작하는 이름을 적고, 중괄호 안에 그 후보에서 쓸 값을 적어요. 들어갈 수 있는 것은 position-area, position-anchor, inset 속성, margin, 크기 속성, align-self, justify-self 처럼 자리와 크기를 정하는 속성뿐이고, 나머지는 버려요. 후보가 쓰이는 동안은 이 값이 요소에 적은 같은 속성보다 앞서요. 안에서는 !important 를 붙일 수 없어요.',
    tips: ['반대쪽으로 옮기기만 할 때는 flip-block 이 position-area 와 margin 을 함께 뒤집어 주니 후보를 만들지 않아도 돼요.', '후보 안에 적은 color, background 같은 꾸밈 속성은 버려져서 쓰이지 않아요.', 'position-try-fallbacks: --side, flip-block 처럼 이름 후보와 뒤집기를 섞어 적어도 돼요.'],
    code: `.frame {
  position: relative;
  height: 120px;
  padding-top: 10px;
  text-align: center;
  background: #f4f5ff;
}

.city {
  anchor-name: --city;
}

.tip {
  position: absolute;
  position-anchor: --city;
  position-area: top;
  position-try-fallbacks: --side;
  margin: 0 0 6px;
  padding: 4px 8px;
  background: #ffd65a;
}

@position-try --side {
  position-area: right;
  margin: 0 0 0 6px;
  width: 80px;
}`,
    html: `<div class="frame">
  <button class="city">제주</button>
  <p class="tip">맑음, 낮 최고 18도</p>
</div>
<p>.frame 의 padding-top 을 60px 로 바꿔 보세요.</p>`,
    since: 2026,
    see: ['position-try-fallbacks', 'anchor-name', 'fn-anchor', 'fn-anchor-size', 'position-visibility', 'at-container-anchored'],
    kw: '포지션 트라이 자리 후보 앵커 포지셔닝 넘칠 때 툴팁 자리 바꾸기 폴백 fallback 말풍선 옆으로',
    mdn: 'Web/CSS/@position-try',
  },
  // ─── 컨테이너 · 스크롤 ───
  {
    id: 'container-type', name: 'container-type', ko: '칸의 종류 정하기', cat: 'etc', lv: 3, kind: 'prop',
    easy: '이 요소를 @container 로 크기를 물을 수 있는 칸(컨테이너)으로 만들고, 너비만 물을지 너비와 높이를 다 물을지 정해요. 보통은 inline-size 를 써요.',
    pro: 'inline-size 는 글 방향의 크기(가로쓰기에서 너비)를, size 는 두 방향의 크기를 모두 물을 수 있게 해요. 물을 수 있는 방향의 크기는 내용을 보고 정하지 않도록 갇혀서, size 를 준 요소는 높이를 정하지 않으면 내용이 없는 것처럼 납작해져요. 초깃값 normal 은 크기를 물을 수 없는 보통 요소예요. 크롬은 스크롤 상태를 묻는 scroll-state 같은 종류도 받아요.',
    tips: ['카드 목록처럼 칸의 너비만 물으면 되는 일에는 inline-size 를 써요.', 'size 를 줄 때는 height 나 aspect-ratio 로 높이를 꼭 정해요.', '칸 안의 요소에 cqi 단위를 쓰면 칸 너비에 비례한 길이가 돼요.'],
    demo: {
      html: '<div class="box"><div class="card"><b>제주</b><span>맑음 18도</span></div></div>',
      css: '.box { width: 220px; padding: 8px; outline: 1px dashed #9aa5e8; background: #f4f5ff; text-align: left; }\n.card { padding: 8px 10px; background: #dbe1ff; }\n.card b, .card span { display: block; }\n@container (min-width: 180px) {\n  .card { display: flex; justify-content: space-between; background: #ffd65a; }\n}',
      vals: [['inline-size', '너비를 물을 수 있어 넓은 칸의 모양으로 바뀌어요'], ['size', '높이도 갇혀서, 높이를 정하지 않은 칸이 납작해져요'], ['normal', '크기를 물을 수 없어 조건이 맞지 않아요 (초깃값)']],
    },
    syntax: 'normal | [ [ size | inline-size ] || scroll-state ]', init: 'normal', inh: false, anim: false, since: 2023,
    see: ['container', 'container-name', 'at-container', 'unit-cq', 'contain', 'idea-container-query'],
    kw: '컨테이너 타입 컨테이너 쿼리 container query inline-size size 크기 묻기 칸 크기 반응형 부품',
  },
  {
    id: 'container-name', name: 'container-name', ko: '칸 이름 붙이기', cat: 'etc', lv: 3, kind: 'prop',
    easy: '칸(컨테이너)에 이름을 붙여요. 칸이 겹겹이 있을 때 @container trip (조건) 처럼 이름을 적으면, 가장 가까운 칸 대신 그 이름의 칸으로 조건을 따져요.',
    pro: '이름은 none, and, or, not, default 를 뺀 낱말로 적고, 빈칸으로 나눠 여럿을 붙일 수 있어요. 이름을 적은 @container 는 조상 가운데 그 이름이 있고 조건을 물을 수 있는 가장 가까운 칸을 봐요. 이름을 빼면 알맞은 가장 가까운 칸을 보고요. 이름만으로는 크기를 물을 수 없으니 container-type 을 함께 주거나, 둘을 묶은 container 단축 속성을 써요.',
    tips: ['같은 이름의 칸이 겹쳐 있으면 안쪽 칸이 뽑혀요.', '조건 없이 @container trip { } 처럼 이름만 적으면 그 이름의 칸 안에 있는지만 물어요. 2026년부터 되고, container-type 이 없어도 맞아요.', 'card, sidebar 처럼 하는 일을 담은 이름을 붙이면 CSS 를 읽기 쉬워요.'],
    demo: {
      html: '<div class="box"><div class="inner"><div class="card">제주 맑음</div></div></div>',
      css: '.box { container-type: inline-size; width: 236px; padding: 8px; outline: 1px dashed #9aa5e8; background: #f4f5ff; }\n.inner { container-type: inline-size; width: 150px; padding: 8px; outline: 1px dashed #b3400a; }\n.card { padding: 8px; background: #dbe1ff; color: #16205e; font-weight: 600; }\n@container trip (min-width: 200px) {\n  .card { background: #ffd65a; }\n}',
      vals: [['trip', '가까운 안쪽 칸을 건너뛰고 이름이 trip 인 바깥 칸의 너비로 따져 조건이 맞아요'], ['city trip', '이름이 여럿이어도 trip 으로 찾아요'], ['none', '이름이 trip 인 칸이 없어 조건이 맞지 않아요 (초깃값)']],
    },
    syntax: 'none | <custom-ident>+', init: 'none', inh: false, anim: false, since: 2023,
    see: ['container', 'container-type', 'at-container', 'unit-cq'],
    kw: '컨테이너 네임 컨테이너 이름 이름 붙은 컨테이너 쿼리 겹친 칸 바깥 칸 @container 이름',
  },
  {
    id: 'overflow-anchor', name: 'overflow-anchor', ko: '스크롤 고정 끄기', cat: 'etc', lv: 3, kind: 'prop',
    easy: '위쪽에 그림이나 글이 늦게 들어와도 읽던 글이 밀려나지 않게, 브라우저는 스크롤을 저절로 고쳐 줘요. 이 붙잡기(스크롤 고정)를 끌 때 none 을 줘요.',
    pro: '스크롤 상자에서 보던 곳보다 위의 크기가 바뀌면, 브라우저는 화면에 보이던 요소 하나를 고정점으로 골라 그 요소가 제자리에 있도록 스크롤 위치를 고쳐요. 초깃값 auto 는 이 요소를 고정점으로 고를 수 있고, none 은 이 요소와 그 안의 요소를 고르지 않아요. 그래서 스크롤 상자에 주면 그 안의 고정이, body 에 주면 페이지 전체의 고정이 꺼져요. 맨 위까지 올려 둔 상태에서는 고정하지 않아요.',
    tips: ['스크롤 위치를 JS 로 직접 맞추는 화면에서는 브라우저의 고정과 겹쳐 두 번 움직이지 않게 none 을 줘요.', '자리가 자꾸 바뀌는 요소가 고정점으로 뽑혀 화면이 흔들리면, 그 요소에만 none 을 줘서 후보에서 빼요.', '사파리는 2026년에야 스크롤 고정을 지원해서, 그 전 사파리에서는 위가 커지면 글이 밀려 내려가요.'],
    demo: {
      html: '<div class="box"><p class="grow">새 소식</p><p>서울 흐림</p><p>부산 맑음</p><p>제주 비</p><p>강릉 눈</p><p>전주 맑음</p></div>',
      css: '.box { width: 200px; height: 96px; padding: 0 12px; overflow: auto; background: #eef0ff; text-align: left; }\n.box p { margin: 0; padding: 4px 0; }\n.box .grow { background: #ffd65a; animation: d-grow 3s steps(3) infinite alternate; }\n@keyframes d-grow {\n  to { padding-block: 28px; }\n}',
      vals: [['none', '목록을 조금 내려 보세요. 위 칸이 커질 때마다 글이 밀려요'], ['auto', '내려 둔 곳의 글이 제자리에 있어요 (초깃값)']],
    },
    syntax: 'auto | none', init: 'auto', inh: false, anim: false, since: 2026,
    see: ['overflow', 'scroll-behavior', 'overscroll-behavior', 'scroll-snap-type', 'js:scroll-top'],
    kw: '오버플로 앵커 스크롤 앵커링 scroll anchoring 스크롤 고정 화면 튐 글 밀림 레이아웃 이동 스크롤 점프',
  },
] satisfies CssEntry[]

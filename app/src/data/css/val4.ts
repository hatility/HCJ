// 값 하나씩 · 놓기와 크기, 플렉스, 그리드에서 자주 적는 값. name 은 '속성: 값' 이고, 무대의 첫 값이 그 값이에요
import type { CssEntry } from '../../types'
import { PIC, PIC2 } from '../stage'

// 기준이 되는 점선 칸
const FRAME = 'outline: 1px dashed #9aa5e8; background: #f4f5ff;'
// 남는 자리를 보여 주는 빗금
const HATCH = 'repeating-linear-gradient(45deg, #dbe1ff 0 2px, #f4f5ff 2px 8px)'
// 글줄이 든 점선 칸. 안의 .box 가 글 사이에 어떻게 놓이는지 보여 줘요
const LINE = `.line { width: 216px; margin: 0; padding: 10px; ${FRAME} font-size: 16px; text-align: left; word-break: keep-all; }`

export default [
  // ─── 놓는 방식 ───
  {
    id: 'display-table-cell', name: 'display: table-cell', ko: '표의 칸처럼 붙이기', cat: 'layout', lv: 3, kind: 'val',
    easy: '요소를 표의 칸처럼 옆으로 붙여 놓아요. 나란한 칸끼리 높이가 저절로 같아지고, 글을 칸의 위아래 가운데에 둘 수 있어요.',
    pro: 'table 로 감싸지 않아도 브라우저가 둘레에 줄과 표를 지어 넣어서, 잇달아 있는 칸이 한 줄이 돼요. 이 표는 내용만큼만 넓어요. height 는 가장 작은 높이로 쓰여서 글이 많으면 더 늘어나요. margin 은 듣지 않고, vertical-align 이 칸 안의 글을 위, 가운데, 아래로 옮겨요. float 나 position: absolute 를 함께 주면 block 으로 바뀌어요.',
    tips: ['줄을 꽉 채우려면 감싼 상자에 display: table 과 width: 100% 를 줘요.', '칸 사이를 띄우려면 margin 대신 감싼 표에 border-spacing 을 줘요.', '옛 코드의 세로 가운데 맞추기에 많이 보여요. 새로 짠다면 flex 와 align-items 가 더 쉬워요.'],
    demo: {
      html: '<div class="row"><div class="box">눈</div><div class="box">아침에 흐리다가 낮부터 맑아요</div><div class="box">비</div></div>',
      css: '.row { width: 222px; }\n.box { box-sizing: border-box; width: 72px; padding: 6px; border: 3px solid #3451c6; background: #dbe1ff; color: #16205e; font-weight: 600; vertical-align: middle; word-break: keep-all; }',
      prop: 'display', vals: [['table-cell', '옆으로 붙고, 짧은 칸도 긴 칸만큼 높아요'], ['inline-block', '나란히 놓이지만 높이가 제각각이에요'], ['block', '위에서 아래로 쌓여요 (div 의 기본)']],
    },
    see: ['display', 'display-table', 'vertical-align', 'border-spacing', 'align-stretch', 'idea-equal-height'],
    kw: '테이블셀 테이블 셀 표 칸 높이 같게 세로 가운데 옛날 방법 div 표처럼 table-row 익스플로러 margin 안먹힘',
  },
  {
    id: 'display-two-keyword', name: 'display: inline flex', ko: '바깥과 안을 두 낱말로', cat: 'layout', lv: 3, kind: 'val', since: 2023,
    easy: '첫 낱말로 바깥에서 놓이는 꼴을, 둘째 낱말로 안의 것을 놓는 방식을 적어요. inline flex 는 글줄 안에 놓이고 속은 플렉스라서 inline-flex 와 같아요.',
    pro: '한 낱말로 적던 값은 두 낱말을 줄인 말이에요. block 은 block flow, inline-block 은 inline flow-root, flex 는 block flex, grid 는 block grid 예요. 낱말의 차례는 바꿔도 되고, getComputedStyle 로 읽으면 inline-flex 처럼 짧은 이름이 나와요. none 과 contents, table-cell 은 이렇게 나눌 수 없어요.',
    tips: ['한 낱말로 적어도 결과가 같으니 옛 코드를 고쳐 적을 까닭은 없어요. 값의 뜻을 풀어 볼 때 쓸모가 커요.', '크롬은 115(2023년 7월)부터 알아들어요. 더 옛 브라우저도 챙기려면 inline-flex 로 적어요.', '바깥을 빼고 적으면 block 으로 봐요. ruby 만 inline 이에요.'],
    demo: {
      html: '<p class="line">준비물 <span class="box"><b>우산</b><b>물병</b></span> 챙기기</p><p class="key"><i></i>첫 낱말이 정하는 것</p><p class="key in"><i></i>둘째 낱말이 정하는 것</p>',
      css: `${LINE}\n.box { gap: 4px; padding: 4px; border: 3px solid #b3400a; vertical-align: middle; }\n.box b { padding: 1px 8px; background: #3451c6; color: #fff; }\n.key { margin: 8px 0 0; font-size: 13px; text-align: left; }\n.key i { display: inline-block; width: 18px; height: 12px; margin-right: 6px; box-sizing: border-box; border: 3px solid #b3400a; vertical-align: -1px; }\n.in i { border-color: #3451c6; background: #3451c6; }`,
      prop: 'display', vals: [['inline flex', '틀은 글줄 안에, 두 칸은 나란히'], ['block flex', '첫 낱말만 바꿨어요. 틀이 한 줄을 통째로 차지해요'], ['inline grid', '둘째 낱말만 바꿨어요. 두 칸이 위아래로 쌓여요'], ['inline flow-root', '두 칸이 글자처럼 이어져요. inline-block 과 같아요']],
    },
    see: ['display', 'display-inline-flex', 'display-inline-grid', 'display-flow-root', 'idea-block-inline', 'vs-block-inline'],
    kw: '두 단어 display 바깥 안쪽 outer inner block flow flow-root 멀티 키워드 inline-flex 차이 새 문법',
  },
  {
    id: 'display-grid-lanes', name: 'display: grid-lanes', ko: '벽돌처럼 쌓기', cat: 'layout', lv: 3, kind: 'val',
    easy: '높이가 제각각인 것들을 그때 가장 짧은 열에 올려, 빈틈없이 쌓아요. 크기가 다른 사진을 모은 사진첩에 알맞아요. 아직은 사파리에서만 돼요.',
    pro: '열과 줄 가운데 한쪽만 나눠요. grid-template-columns 를 적으면 아래로, grid-template-rows 를 적으면 옆으로 쌓여요. 넓은 것은 grid-column: span 2 로 두 열에 걸치고, 쌓이는 쪽의 grid-row 는 듣지 않아요. 열의 길이가 1em 안쪽으로만 다르면 같은 것으로 보고, 방금 놓은 열의 다음 열부터 차례로 놓아요. 이 폭은 fit-tolerance(사파리 27.1 까지는 flow-tolerance)로 바꿔요. 사파리는 26.4(2026년 3월)부터 되고, 크롬과 파이어폭스는 아직이에요.',
    tips: ['모르는 브라우저는 이 줄을 버려요. columns 나 보통 grid 를 먼저 적고, @supports 안에서 바꿔요.', '몇 해 전 글의 grid-template-rows: masonry 는 이 값으로 정해지기 전의 이름이에요.', 'Tab 은 HTML 차례대로 가요. 아래로 쌓는 columns 보다 눈으로 읽는 차례와 잘 맞아요.'],
    html: `<div class="photos">
  <b class="tall">1</b>
  <b>2</b>
  <b class="mid">3</b>
  <b class="mid">4</b>
  <b>5</b>
  <b class="tall">6</b>
  <b>7</b>
</div>
<p class="note">
  이 브라우저는 grid-lanes 를 아직 몰라요.
  columns 로 쌓아서 번호가 아래로 가요.
</p>`,
    code: `.photos {
  columns: 3;
  gap: 8px;
}
.photos b {
  display: block;
  height: 32px;
  margin-bottom: 8px;
  break-inside: avoid;
  background: #3451c6;
  color: #fff;
  text-align: center;
}
.photos .mid { height: 52px; }
.photos .tall { height: 78px; }

@supports (display: grid-lanes) {
  .photos {
    display: grid-lanes;
    grid-template-columns: repeat(3, 1fr);
  }
  .photos b { margin: 0; }
  .note { display: none; }
}`,
    see: ['display', 'make-masonry', 'columns', 'grid-template-columns', 'at-supports', 'vs-columns-grid'],
    kw: '메이슨리 masonry 벽돌 쌓기 핀터레스트 사진첩 높이 다른 카드 빈틈 없애기 그리드 레인 워터폴',
  },
  {
    id: 'display-ruby', name: 'display: ruby', ko: '읽는 소리 얹는 틀', cat: 'layout', lv: 3, kind: 'val',
    easy: '글자 위에 읽는 소리를 작게 얹는 틀을 만들어요. ruby 태그가 처음부터 갖는 값이라, 다른 값으로 바꾸면 소리가 글자 위에서 떨어져 나와요.',
    pro: '안의 rt 는 ruby-text 라는 값을 가져서 밑글 위에 놓여요. 바깥에서는 글자처럼 글줄에 섞이고, 소리가 놓일 만큼 윗줄과 벌어져요. 크롬은 121(2024년)부터, 파이어폭스는 그전부터 span 에 ruby 와 ruby-text 를 줘도 똑같이 얹어요. 사파리는 ruby 태그만 얹어 주고, CSS 에 적은 이 값은 아직 몰라요.',
    tips: ['소리를 켜고 끄는 단추를 만든다면 ruby 는 그대로 두고 rt 에만 display: none 을 줘요.', '리셋 CSS 때문에 소리가 옆으로 떨어졌으면 ruby 와 rt 에 display: revert 를 줘요.', '낭독기에도 뜻이 전해지게 span 이 아니라 ruby 와 rt 태그로 적어요.'],
    demo: {
      html: '<p class="line"><ruby class="box">漢江<rt>한강</rt></ruby>을 따라 걷고 <ruby class="box">南山<rt>남산</rt></ruby>에 올라요.</p>',
      css: '.line { width: 216px; margin: 0; font-size: 26px; line-height: 1.9; text-align: left; word-break: keep-all; }\n.box { color: #16205e; font-weight: 700; }\n.box rt { color: #b3400a; }',
      prop: 'display', vals: [['ruby', '소리가 글자 위에 얹혀요 (ruby 태그의 기본)'], ['inline', '얹을 자리를 잃고 글자 옆으로 떨어져요'], ['block', '한 줄을 통째로 차지하고, 소리도 옆으로 떨어져요']],
    },
    see: ['display', 'html:ruby', 'html:rt', 'ruby-position', 'ruby-overhang', 'val-revert'],
    kw: '루비 후리가나 요미가나 한자 위에 한글 읽는 법 독음 병음 ruby-text 글자 위 작은 글씨',
  },
  // ─── 띄우기와 겹치기 ───
  {
    id: 'float-left', name: 'float: left', ko: '왼쪽에 띄우기', cat: 'layout', lv: 2, kind: 'val',
    easy: '요소를 왼쪽 끝에 붙이고, 뒤의 글이 그 오른쪽과 아래를 감싸며 흐르게 해요. 글 사이에 사진을 넣는 기사나 여행기에 써요.',
    pro: '여럿을 이어서 띄우면 앞의 것 오른쪽에 차례로 붙고, 자리가 모자라면 아래로 내려가요. 내려가다 앞에 띄운 긴 것에 걸리면 왼쪽 끝까지 가지 못하고 그 옆에 멈춰요. 보통 블록에서 비켜서는 것은 글줄뿐이에요. 뒤에 오는 블록의 배경은 사진 밑까지 깔려요. 글 방향까지 챙기려면 inline-start 로 적어요.',
    tips: ['글이 사진에 바짝 붙으면 사진에 margin-right 와 margin-bottom 을 줘요.', '글이 짧으면 다음 제목까지 사진 옆으로 올라와요. 그 제목에 clear: left 를 줘요.', '사진의 동그란 가장자리를 따라 글이 돌게 하려면 shape-outside 를 더해요.'],
    demo: {
      html: `<div class="wrap"><img class="box" src="${PIC2}" alt=""><img class="box" src="${PIC}" alt="">밤에는 별을 보고 아침에는 산에 올랐어요. 낮부터 맑아져서 바닷길을 걸었어요. 저녁에는 비가 왔어요.</div>`,
      css: '.wrap { width: 232px; text-align: left; word-break: keep-all; }\n.box { height: 62px; margin: 4px 8px 4px 0; }',
      prop: 'float', vals: [['left', '두 사진이 왼쪽부터 붙고, 글이 남은 자리를 채워요'], ['right', '첫 사진이 오른쪽 끝에 붙어서 차례가 뒤집혀 보여요'], ['none', '사진이 글자처럼 글줄에 끼어요 (초깃값)']],
    },
    see: ['float', 'clear-both', 'display-flow-root', 'shape-outside', 'why-float-wrap', 'vs-float-flex'],
    kw: '플로트 레프트 왼쪽 정렬 사진 옆에 글 이미지 옆 글 감싸기 글 흐르게 띄우기 나란히 옛날 배치',
  },
  {
    id: 'clear-both', name: 'clear: both', ko: '띄운 것 다 지나서', cat: 'layout', lv: 2, kind: 'val',
    easy: '왼쪽과 오른쪽에 띄운 것이 모두 끝난 자리에서 시작하게 해요. 사진을 띄운 글 다음에 오는 제목이나 꼬리말에 줘요.',
    pro: '앞서 띄운 것 가운데 가장 아래까지 내려온 것의 밑으로 가요. 어느 쪽이 더 긴지 몰라도 되는 것이 left, right 와 다른 점이에요. 내려간 만큼은 이 요소의 위에 저절로 빈 곳을 끼워 넣은 것이라, margin-top 을 더 줘도 그 빈 곳에 묻혀 사진과 멀어지지 않아요. 블록 요소에만 듣고, flow-root 상자 바깥에 띄운 것은 보지 않아요.',
    tips: ['사진과 제목 사이를 띄우려면 제목의 margin-top 말고 사진의 margin-bottom 을 키워요.', '옛 코드의 clearfix 는 부모의 ::after 에 이 값을 줘서 띄운 것을 감싸던 방법이에요. 지금은 부모에 display: flow-root 를 줘요.'],
    demo: {
      html: `<div class="post"><img class="l" src="${PIC2}" alt=""><img class="r" src="${PIC}" alt="">밤에는 별을 봤어요.<h4 class="box">둘째 날</h4>아침에 산에 올랐어요.</div>`,
      css: '.post { width: 226px; text-align: left; word-break: keep-all; }\n.post img { margin-bottom: 6px; }\n.l { float: left; height: 84px; margin-right: 8px; }\n.r { float: right; width: 70px; margin-left: 8px; }\n.box { margin: 0; padding: 2px 8px; background: #b3400a; color: #fff; font-size: 15px; }',
      prop: 'clear', vals: [['both', '제목이 두 사진 모두의 아래에서 시작해요'], ['right', '오른쪽 사진만 지나고, 왼쪽 사진 옆에 끼어요'], ['none', '제목이 두 사진 사이에 끼어요 (초깃값)']],
    },
    see: ['clear', 'float', 'float-left', 'display-flow-root', 'why-float-wrap', 'why-float-collapse'],
    kw: '클리어 보스 클리어픽스 clearfix 플로트 해제 float 풀기 다음 줄로 제목이 옆으로 올라옴 사진 아래로',
  },
  {
    id: 'inset-0', name: 'inset: 0', ko: '네 변에 붙여 덮기', cat: 'layout', lv: 2, kind: 'val', since: 2021,
    easy: '띄운 요소를 기준 상자의 네 변에 딱 붙여 가득 채워요. 사진 위의 어두운 막이나, 카드 전체를 눌리게 하는 링크에 써요.',
    pro: 'top, right, bottom, left 를 모두 0 으로 적은 것이에요. 너비와 높이가 auto 면 네 변 사이만큼 늘어나고, margin 을 주면 그만큼 안으로 들어와요. 너비를 정해 두면 늘어나지 않고 왼쪽 위에 붙는데, margin: auto 를 더하면 한가운데로 와요. img 처럼 제 크기가 있는 것도 안 늘어나서 width: 100% 와 height: 100% 를 함께 적어요.',
    tips: ['덮개가 카드가 아니라 페이지 전체를 덮으면, 카드에 position: relative 가 빠진 거예요.', '카드 전체를 누르게 하려면 안의 a 에 ::after 를 만들고 position: absolute 와 이 값을 줘요.', '덮개가 밑의 단추를 못 누르게 막으면 덮개에 pointer-events: none 을 줘요.'],
    demo: {
      html: `<div class="photo"><div class="box">비 소식</div><img src="${PIC}" alt=""></div>`,
      css: '.photo { position: relative; width: 200px; }\n.photo img { display: block; width: 100%; }\n.box { display: grid; place-items: center; background: rgb(22 32 94 / 0.74); color: #fff; font-size: 20px; font-weight: 700; }',
      base: 'position: absolute', prop: 'inset', vals: [['0', '막이 사진의 네 변에 붙어 빈틈없이 덮어요'], ['auto 0 0', '위쪽만 놓아줘서 바닥에 띠처럼 깔려요'], ['16px', '네 변에서 16픽셀씩 안으로 들어와요'], ['auto', '글만큼만 덮어요 (초깃값)']],
    },
    see: ['inset', 'position-absolute', 'idea-overlay', 'pointer-events-none', 'width-full', 'make-hover-overlay'],
    kw: '인셋 제로 꽉 채우기 전체 덮기 덮개 오버레이 어두운 막 딤 dim top 0 left 0 right 0 bottom 0',
  },
  {
    id: 'z-index-minus', name: 'z-index: -1', ko: '글 뒤로 보내기', cat: 'layout', lv: 2, kind: 'val',
    easy: '겹친 요소를 글과 그림의 뒤로 보내요. 제목 뒤에 깔리는 동그라미나 붓 자국 같은 꾸밈에 써요.',
    pro: '쌓임 맥락 안에서는 맥락을 만든 상자의 배경이 맨 밑이고, 그 위에 음수 z-index, 그 위에 보통 글과 배경이 와요. 그래서 부모가 쌓임 맥락이면 부모의 배경과 글 사이에 놓여요. 아니면 더 바깥의 맥락까지 내려가서 부모의 배경 뒤로 숨어요. 플렉스와 그리드의 아이템이 아니면 position 도 줘야 들어요.',
    tips: ['꾸밈이 통째로 사라졌으면 부모에 isolation: isolate 를 줘요. 부모의 배경 앞으로 올라와요.', '뒤로 간 링크는 앞의 글 상자가 먼저 눌려서 안 눌릴 수 있어요. 누를 것에는 쓰지 않아요.', '꾸밈은 ::before 로 만들면 태그를 더하지 않아도 돼요.'],
    demo: {
      html: '<div class="title">맑은 제주<i class="box"></i></div>',
      css: `.title { isolation: isolate; position: relative; width: 216px; padding: 36px 0; ${FRAME} color: #16205e; font-size: 36px; font-weight: 800; line-height: 1.2; }\n.box { position: absolute; left: 20px; top: 13px; width: 90px; height: 90px; border-radius: 50%; background: #ffd65a; }`,
      prop: 'z-index', vals: [['-1', '해가 점선 칸의 배경 앞, 글 뒤에 놓여요'], ['auto', '띄운 요소라서 글을 가려요 (초깃값)']],
    },
    see: ['z-index', 'isolation-isolate', 'idea-stacking-context', 'before', 'why-z-index', 'why-z-index-parent'],
    kw: '제트인덱스 마이너스 음수 뒤로 보내기 글자 뒤 배경 장식 뒤에 깔기 사라짐 안보임 맨 아래',
  },
  {
    id: 'visibility-collapse', name: 'visibility: collapse', ko: '표의 줄 접기', cat: 'layout', lv: 3, kind: 'val',
    easy: '표의 줄이나 열을 접어서 자리까지 없애요. 접은 줄의 글까지 넣어 잰 열 너비를 지켜서, 줄을 접었다 펴도 표가 흔들리지 않아요.',
    pro: 'tr, thead, tbody, tfoot 과 col, colgroup 에서만 이렇게 접혀요. display: none 은 그 줄이 없는 것으로 치고 열 너비를 다시 재요. 이 값은 줄이 있는 것으로 치고 재서, 짧은 글만 남아도 열이 좁아지지 않아요. 그 밖의 요소에서는 hidden 처럼 빈자리가 남아요. 표준에는 플렉스 아이템도 접힌다고 적혀 있지만 지금은 파이어폭스만 그래요.',
    tips: ['사파리 26.1 까지는 hidden 처럼 빈자리가 남기도 해요. 꼭 접혀야 하면 display: none 을 써요.', '조건으로 줄을 걸러 보는 표에서 열 너비가 자꾸 바뀌어 어지러우면 display: none 대신 써 봐요.'],
    demo: {
      html: '<div class="two"><table><caption>원래</caption><tr><td>서울</td><td>눈</td></tr><tr class="long"><td>서귀포 바다</td><td>맑음</td></tr><tr><td>부산</td><td>비</td></tr></table><table><caption>지금</caption><tr><td>서울</td><td>눈</td></tr><tr class="long box"><td>서귀포 바다</td><td>맑음</td></tr><tr><td>부산</td><td>비</td></tr></table></div>',
      css: '.two { display: flex; gap: 14px; align-items: flex-start; font-size: 13px; }\ntable { border-collapse: collapse; text-align: left; }\ncaption { padding-bottom: 3px; color: #555; }\ntd { padding: 4px 7px; border: 2px solid #3451c6; background: #dbe1ff; white-space: nowrap; }\n.long td { background: #ffd65a; }',
      prop: 'visibility', vals: [['collapse', '노란 줄은 자리까지 없어지고, 열 너비는 원래대로예요'], ['hidden', '노란 줄이 있던 자리가 비어 있어요'], ['visible', '다시 보여요 (초깃값)']],
    },
    see: ['visibility', 'visibility-hidden', 'display-none', 'vs-hide', 'table-layout', 'html:tr'],
    kw: '콜랩스 표 줄 숨기기 행 감추기 열 숨기기 tr 접기 필터 표 너비 흔들림 테이블 행 없애기',
  },
  // ─── 너비 ───
  {
    id: 'width-stretch', name: 'width: stretch', ko: '여백까지 셈해 채우기', cat: 'layout', lv: 3, kind: 'val',
    easy: '담고 있는 상자의 너비를 꽉 채우되, 제 바깥 여백(margin)까지 더해서 맞춰요. 그래서 여백을 줘도 100% 처럼 밖으로 삐져나가지 않아요.',
    pro: '바깥 여백을 뺀 나머지가 보이는 너비가 되고, box-sizing 이 무엇이든 padding 과 border 는 그 안에 들어가요. div 같은 블록은 auto 도 이렇게 채워요. button 과 input, absolute 로 띄운 것은 auto 면 제 크기로 줄어들어서 이 값이 필요해요. height 에도 적을 수 있어요. 크롬은 138(2025년), 사파리는 27(2026년 9월)부터 되고, 파이어폭스는 아직 이 이름을 몰라요.',
    tips: ['파이어폭스까지 챙기려면 윗줄에 width: -webkit-fill-available 을 먼저 적어요. 146 부터 이 이름은 알아들어요.', 'calc(100% - 48px) 처럼 여백을 손으로 빼던 식을 이 한 낱말로 바꿀 수 있어요.'],
    demo: {
      html: '<div class="card"><p>제주의 날씨가 궁금해요</p><button class="box">찾아보기</button></div>',
      css: `.card { width: 190px; margin-right: 40px; padding: 12px 0; outline: 2px solid #16205e; background: ${HATCH}; }\n.card p { margin: 0 0 10px; color: #16205e; font-weight: 600; }\n.box { display: block; padding: 9px 14px; border: 0; background: #3451c6; color: #fff; font: inherit; font-weight: 700; }`,
      base: 'margin: 0 24px; width: -webkit-fill-available', prop: 'width', vals: [['stretch', '양옆 24픽셀을 남기고 딱 맞게 채워요'], ['100%', '여백까지 더해져서 오른쪽 틀 밖으로 나가요'], ['auto', '단추는 글만큼만 넓어요 (초깃값)']],
    },
    see: ['width', 'width-full', 'val-auto', 'vs-auto-full', 'why-width-overflow', 'fn-calc-size'],
    kw: '스트레치 너비 꽉 채우기 fill-available 마진 넘침 버튼 가로 꽉차게 100% 삐져나감 여백 포함',
  },
  {
    id: 'width-fit-content', name: 'width: fit-content', ko: '글에 딱 맞는 너비', cat: 'layout', lv: 2, kind: 'val', since: 2021,
    easy: '너비를 글에 딱 맞게 줄이고, 글이 길면 담고 있는 상자의 너비에서 멈춰 줄을 바꿔요. 배경을 칠한 제목이나 말풍선에 알맞아요.',
    pro: '너비만 줄 뿐 블록은 그대로라, 줄 하나를 혼자 차지하고 위아래 margin 도 들어요. inline-block 으로 바꾸면 앞뒤의 글과 한 줄에 섞이는 것과 달라요. 정해진 너비로 쳐서 margin-inline: auto 를 주면 가운데로 와요. 글이 한 번이라도 줄을 바꾸면 상자는 칸을 다 차지해서, 짧은 끝줄 옆이 비어 보여요.',
    tips: ['오른쪽 끝으로 보내려면 margin-left: auto 를 더해요. 내가 보낸 말풍선이 이렇게 놓여요.', '블록으로 바꾼 링크가 줄 끝까지 눌리면 이 값을 줘요. 글이 있는 곳만 눌려요.', '플렉스를 세로로 쌓은 상자 안에서는 align-self: flex-start 로도 같은 모습이 돼요.'],
    demo: {
      html: '<div class="chat"><p class="box">도착했어요</p><p class="box">낮부터 맑아진대요. 모자를 챙겨요.</p><p class="box">좋아요!</p></div>',
      css: `.chat { width: 176px; margin-right: 44px; padding: 2px 8px; ${FRAME} text-align: left; }\n.box { margin: 8px 0; padding: 4px 12px; border-radius: 14px; background: #ffd65a; color: #16205e; word-break: keep-all; }`,
      prop: 'width', vals: [['fit-content', '짧은 말은 글만큼, 긴 말은 점선 칸까지만'], ['auto', '짧은 말도 점선 칸을 꽉 채워요 (초깃값)'], ['max-content', '줄을 바꾸지 않아서 긴 말이 칸 밖으로 나가요']],
    },
    see: ['width', 'val-min-content', 'vs-intrinsic', 'idea-intrinsic-size', 'display-inline-block', 'margin-left-auto'],
    kw: '핏 콘텐트 글자만큼 너비 내용만큼 배경 글자만 칠하기 줄어들게 블록 너비 줄이기 말풍선 너비',
  },
  {
    id: 'width-full', name: 'width: 100%', ko: '칸의 너비 꽉 채우기', cat: 'layout', lv: 2, kind: 'val',
    easy: '담고 있는 상자의 안쪽 너비를 꽉 채워요. 적는 칸, 단추, 그림처럼 가만두면 제 크기로 있는 것을 늘릴 때 써요.',
    pro: '부모의 padding 을 뺀 안쪽 너비가 100% 예요. div 와 p 같은 블록은 auto 로도 꽉 차서 적을 까닭이 없고, 적으면 margin 이 그대로 더해져 넘쳐요. 부모의 너비가 내용에서 정해지면(inline-block, float) 먼저 내용만큼 부모를 잡고 나서 그 너비를 채워요. 그래서 이런 부모 안에서는 넓어지지 않아요.',
    tips: ['적는 칸에 이 값을 줬는데 카드 밖으로 나가면 box-sizing: border-box 를 같이 줘요.', '사진에 주면 작은 사진까지 억지로 늘어나 흐려져요. 사진에는 max-width: 100% 가 나아요.', '100vw 는 스크롤 막대의 너비까지 넣어서 가로로 넘칠 수 있어요. 화면을 채울 때도 이 값이 안전해요.'],
    demo: {
      html: '<div class="card"><label for="where">어디로 갈까요?</label><input class="box" id="where" value="제주"><button class="box">날씨 보기</button></div>',
      css: '.card { width: 200px; padding: 10px 14px 14px; border: 2px solid #9aa5e8; border-radius: 12px; background: #fff; text-align: left; }\nlabel { display: block; font-weight: 700; }\n.box { box-sizing: border-box; margin: 8px 0 0; padding: 7px 10px; border: 2px solid #3451c6; border-radius: 8px; font: inherit; }\nbutton { background: #3451c6; color: #fff; }',
      prop: 'width', vals: [['100%', '적는 칸과 단추가 카드의 안쪽을 꽉 채워요'], ['auto', '저마다 제 크기라서 끝이 안 맞아요 (초깃값)'], ['50%', '카드 안쪽의 절반만 채워요']],
    },
    see: ['width', 'max-width-full', 'width-stretch', 'vs-auto-full', 'box-sizing-border-box', 'why-width-overflow'],
    kw: '너비 100% 꽉차게 가로 꽉 채우기 입력칸 넓게 버튼 가로 전체 인풋 너비 안늘어남 부모 너비만큼',
  },
  {
    id: 'max-width-full', name: 'max-width: 100%', ko: '큰 그림만 줄이기', cat: 'layout', lv: 2, kind: 'val',
    easy: '그림이 칸보다 크면 칸에 맞게 줄이고, 작으면 제 크기로 둬요. 휴대폰에서 큰 사진이 화면 밖으로 나가는 일을 막아 줘요.',
    pro: '너비를 정하는 것이 아니라 넘지 못할 선을 그어요. 그래서 width: 100% 와 달리 작은 그림을 억지로 늘려 흐리게 만들지 않아요. img 에 height 속성이나 높이를 적어 두었으면 너비만 줄어 찌그러지니 height: auto 를 함께 적어요. video, iframe, canvas, svg 에도 똑같이 들어요.',
    tips: ['거의 모든 사이트가 img 와 video 에 이 두 줄을 미리 깔아 둬요. display: block 도 함께 줘서 그림 밑의 틈까지 없애요.', '플렉스 상자에 그림을 바로 넣으면 옆의 글을 밀어내고 넘치기도 해요. 그림에 min-width: 0 을 함께 줘요.', '칸보다 작은 한도도 걸고 싶으면 max-width: min(100%, 320px) 처럼 적어요.'],
    demo: {
      html: `<div class="post"><div>큰 사진과 작은 그림<img class="box" src="${PIC.replace('viewBox=', "width='228'%20height='142'%20viewBox=")}" alt=""><img class="box" src="${PIC2.replace('viewBox=', "width='30'%20height='42'%20viewBox=")}" alt=""></div></div>`,
      css: `.post { width: 236px; text-align: left; }\n.post div { width: 126px; padding: 6px 8px 8px; outline: 2px dashed #b3400a; background: #f4f5ff; font-size: 13px; }\n.box { display: block; margin-top: 6px; }`,
      base: 'height: auto', prop: 'max-width', vals: [['100%', '큰 사진은 점선 칸에 맞게 줄고, 작은 그림은 그대로예요'], ['none', '큰 사진이 점선 칸 밖으로 나가요 (초깃값)'], ['50%', '칸의 절반을 넘는 것만 줄어요']],
    },
    see: ['max-width', 'width-full', 'why-image-overflow', 'vs-width-max-width', 'object-fit', 'html:img'],
    kw: '이미지 반응형 그림 넘침 사진 크기 줄이기 화면 밖으로 이미지 삐져나감 모바일 사진 height auto 리셋',
  },
  // ─── 기준 요소 옆에 놓기 ───
  {
    id: 'position-area-top', name: 'position-area: top', ko: '기준 바로 위에', cat: 'layout', lv: 3, kind: 'val', since: 2026,
    easy: '띄운 요소를 기준 요소의 바로 위에 놓고, 가로로는 기준의 한가운데에 맞춰요. 단추 위로 뜨는 말풍선에 가장 많이 쓰는 자리예요.',
    pro: '기준의 네 변을 길게 이어 둘레를 아홉 칸으로 나눠요. 낱말 하나만 적으면 그쪽 줄을 통째로 써서, top 은 top span-all 과 같아요. 그래서 말풍선이 기준보다 넓어도 갇히지 않고, 담는 상자의 끝에 닿으면 안쪽으로 밀려 들어와요. top center 라고 적으면 기준과 너비가 같은 가운데 칸만 써요.',
    tips: ['사이를 띄우려면 말풍선에 margin-bottom 을 줘요. flip-block 으로 아래로 뒤집히면 여백도 함께 뒤집혀요.', '위에 자리가 모자랄 때를 위해 position-try-fallbacks: flip-block 을 같이 적어요.', '크롬 143, 파이어폭스 147 까지는 끝에서 안 밀려 들어와요. place-self: anchor-center 를 더하면 고쳐져요.'],
    demo: {
      html: '<div class="wrap"><i class="rows"></i><i class="cols"></i><i class="box area"></i><b class="help">?</b><b class="box tip">비가 와요</b></div>',
      css: `.wrap { position: relative; display: grid; place-items: center; width: 232px; height: 136px; ${FRAME} }\n.help { anchor-name: --help; z-index: 1; width: 44px; border-radius: 50%; background: #3451c6; color: #fff; font-size: 20px; line-height: 44px; }\n.rows, .cols { position: absolute; position-anchor: --help; place-self: stretch; border: 1px dashed #9aa5e8; }\n.rows { position-area: center span-all; border-width: 1px 0; }\n.cols { position-area: span-all center; border-width: 0 1px; }\n.area { place-self: stretch; background: #ffe9a8; }\n.tip { margin: 6px; padding: 2px 10px; border-radius: 8px; background: #b3400a; color: #fff; font-size: 13px; }`,
      base: 'position: absolute; position-anchor: --help', prop: 'position-area', vals: [['top', '노란 윗줄 전체가 자리이고, 말풍선은 물음표의 가운데에 맞춰요'], ['top center', '가운데 칸만 써서 글이 여러 줄로 나뉘어요'], ['right', '오른쪽 줄 전체가 자리예요'], ['bottom', '아랫줄 전체가 자리예요']],
    },
    see: ['anchor-name', 'position-area-span', 'anchor-center', 'position-try-fallbacks', 'idea-anchor-tooltip', 'fn-anchor'],
    kw: '앵커 포지셔닝 말풍선 위에 띄우기 툴팁 위치 단추 위 기준 요소 inset-area 아홉칸 tooltip',
  },
  {
    id: 'position-area-span', name: 'position-area: bottom span-right', ko: '아래로 펼칠 메뉴 자리', cat: 'layout', lv: 3, kind: 'val', since: 2026,
    easy: '띄운 요소를 기준의 아래에 놓고, 왼쪽 끝을 기준에 맞춰 오른쪽으로 펼쳐요. 단추를 누르면 열리는 메뉴가 놓이는 자리예요.',
    pro: 'span-right 는 기준이 있는 가운데 칸에 오른쪽 칸을 이어 붙인 자리예요. 두 칸짜리 자리에서는 기준이 있는 쪽 끝에 붙어서 메뉴와 단추의 왼쪽 끝이 한 줄로 맞아요. span 없이 bottom right 로 적으면 오른쪽 칸만 써서 단추를 벗어난 구석에서 시작해요. 글 방향을 따르게 하려면 block-end span-inline-end 로 적어요.',
    tips: ['화면 오른쪽 끝에 있는 단추라면 span-left 로 적어요. 오른쪽 끝을 맞춰 왼쪽으로 펼쳐요.', '메뉴가 적어도 단추만큼은 넓게 하려면 min-width: anchor-size(width) 를 더해요.', 'popover 로 연 메뉴가 옛 판에서 엉뚱한 곳에 뜨면 margin: 0 을 줘요. popover 는 처음부터 margin 이 auto 예요.'],
    demo: {
      html: '<div class="wrap"><b class="open">도시 고르기</b><i class="box area"></i><div class="box menu">서울<br>부산<br>제주</div></div>',
      css: `.wrap { position: relative; display: grid; justify-items: center; align-items: start; width: 232px; height: 132px; padding-top: 12px; ${FRAME} }\n.open { anchor-name: --open; padding: 5px 12px; border-radius: 8px; background: #3451c6; color: #fff; }\n.area { place-self: stretch; background: #ffe9a8; }\n.menu { margin: 5px 0; padding: 4px 12px; border: 2px solid #b3400a; border-radius: 8px; background: #fff; text-align: left; line-height: 1.45; }`,
      base: 'position: absolute; position-anchor: --open', prop: 'position-area', vals: [['bottom span-right', '메뉴의 왼쪽 끝이 단추의 왼쪽 끝에 맞아요'], ['bottom span-left', '오른쪽 끝을 맞춰 왼쪽으로 펼쳐요'], ['bottom', '단추의 가운데에 맞춰요'], ['bottom right', '단추를 벗어난 구석에서 시작해요']],
    },
    see: ['anchor-name', 'position-area-top', 'position-try-fallbacks', 'fn-anchor-size', 'make-dropdown', 'html:attr-popover', 'make-btn-split'],
    kw: '앵커 드롭다운 위치 메뉴 단추 아래 펼치기 왼쪽 끝 맞추기 span-right 셀렉트 메뉴 팝오버 자리',
  },
  {
    id: 'anchor-center', name: 'justify-self: anchor-center', ko: '기준의 가운데에 맞추기', cat: 'layout', lv: 3, kind: 'val', since: 2026,
    easy: '띄운 요소의 가운데를 기준 요소의 가운데에 맞춰요. 둘의 너비가 달라도 말풍선의 꼬리가 기준 한가운데를 가리키게 돼요.',
    pro: 'position 이 absolute 나 fixed 이고 position-anchor 로 이은 기준이 있을 때 들어요. 기준이 없으면 center 와 같아요. 이 속성은 가로만 맡으니 위아래 자리는 top: anchor(bottom) 처럼 따로 적어요. 세로 가운데는 align-self: anchor-center 예요. 담는 상자 밖으로 넘칠 것 같으면 가운데를 버리고 안쪽으로 밀려 들어와요.',
    tips: ['position-area: top 은 이 맞춤까지 저절로 해 줘요. anchor() 로 자리를 잡을 때 따로 적어요.', 'left: anchor(center) 와 translate: -50% 를 쓰던 것을 대신해요. 끝에서 안쪽으로 밀려 들어오는 것은 이 값뿐이에요.'],
    demo: {
      html: '<div class="wrap"><b>월</b><b class="day">화</b><b>수</b><b>목</b><b>금</b><span class="box">비가 와요</span></div>',
      css: `.wrap { position: relative; box-sizing: border-box; display: flex; gap: 7px; width: 232px; height: 104px; padding: 12px; ${FRAME} }\n.wrap b { width: 36px; height: 36px; border-radius: 50%; background: #dbe1ff; color: #16205e; line-height: 36px; }\n.wrap .day { anchor-name: --day; background: #3451c6; color: #fff; }\n.box { margin-top: 12px; padding: 4px 10px; border-radius: 8px; background: #b3400a; color: #fff; font-weight: 700; }\n.box::before { content: ''; position: absolute; left: calc(50% - 8px); top: -8px; border: 8px solid transparent; border-top-width: 0; border-bottom-color: #b3400a; }`,
      base: 'position: absolute; position-anchor: --day; top: anchor(bottom); left: 0; right: 0', prop: 'justify-self', vals: [['anchor-center', '꼬리가 화요일의 한가운데를 가리켜요'], ['center', '점선 칸의 가운데라서 수요일을 가리켜요'], ['start', '점선 칸의 왼쪽 끝에 붙어요']],
    },
    see: ['justify-self', 'fn-anchor', 'position-area-top', 'anchor-name', 'make-tooltip', 'idea-anchor-tooltip'],
    kw: '앵커 센터 말풍선 가운데 꼬리 가운데 맞추기 툴팁 중앙 기준 가운데 translate -50% 대신',
  },
  // ─── 여러 단 ───
  {
    id: 'column-span-all', name: 'column-span: all', ko: '모든 단 가로지르기', cat: 'layout', lv: 3, kind: 'val',
    easy: '여러 단으로 나눈 글을 가로질러 한 줄로 길게 놓아요. 신문처럼 본문은 두 단인데 인용문이나 새 제목만 넓게 보이게 할 때 써요.',
    pro: '글이 이 요소에서 위와 아래로 나뉘어요. 앞의 글이 두 단을 고르게 채운 뒤에 이 요소가 나오고, 뒤의 글은 그 아래 첫 단부터 다시 채워요. 그래서 왼쪽 위, 오른쪽 위, 이 요소, 왼쪽 아래 차례로 읽게 돼요. 단 사이에 그은 선(column-rule)도 여기서 끊겨요. 숫자로 두 단만 걸치게 하는 값은 없어요.',
    tips: ['소제목마다 주면 짧은 토막이 여럿 생겨서 눈이 위아래로 자꾸 오가요. 큰 제목과 인용문에만 써요.', '안 들으면 이 요소가 overflow: hidden 이나 flex 를 준 상자 속에 들어 있지 않은지 봐요. 단을 나눈 상자의 바로 안에 두면 확실해요.', '그리드로 나눈 열이라면 이 값이 아니라 grid-column: 1 / -1 을 써요.'],
    demo: {
      html: '<div class="news"><p>1. 아침에는 흐렸어요.</p><p>2. 낮부터 맑아졌어요.</p><h4 class="box">모자가 날아갔어요!</h4><p>3. 바닷길을 걸었어요.</p><p>4. 저녁에 비가 왔어요.</p></div>',
      css: '.news { columns: 2; column-gap: 22px; column-rule: 2px solid #9aa5e8; width: 226px; text-align: left; word-break: keep-all; }\n.news p { margin: 0; }\n.news > * { break-inside: avoid; }\n.box { margin: 8px 0; padding: 6px; background: #3451c6; color: #fff; text-align: center; }',
      prop: 'column-span', vals: [['all', '두 단을 가로지르고, 글은 위아래로 나뉘어 1 2 다음 3 4'], ['none', '한 단 안에 글과 함께 들어가요 (초깃값)']],
    },
    see: ['column-span', 'columns', 'column-rule', 'grid-full-row', 'make-newspaper', 'make-two-column-text'],
    kw: '컬럼 스팬 다단 제목 신문 제목 가로로 길게 두 단 걸치기 인용문 넓게 단 합치기 전체 너비',
  },
  {
    id: 'break-inside-avoid', name: 'break-inside: avoid', ko: '카드째 다음 단으로', cat: 'layout', lv: 2, kind: 'val',
    easy: '단이나 인쇄 쪽이 바뀌는 자리에 걸린 요소를 쪼개지 않고 통째로 넘겨요. 사진과 설명이 한 묶음인 카드나 표의 줄에 줘요.',
    pro: '높이를 나눌 때 이 요소를 한 덩어리로 세요. 앞 단의 아래가 조금 비더라도 다음 단의 맨 위에 놓아요. 화면의 단과 인쇄한 쪽에 모두 들어요. 요소가 한 쪽보다 길면 어쩔 수 없이 쪼개져요. 안에 든 것끼리 붙여 두는 값이라, 제목을 뒤의 글과 붙여 두려면 제목에 break-after: avoid 를 줘요. 아직 크롬과 엣지만 따라요.',
    tips: ['긴 표를 인쇄할 때는 table 이 아니라 tr 에 줘요. 사파리는 tr 에 준 것이 안 들으니, 칸 안의 글을 div 로 감싸 거기에도 줘요.', '물려받지 않는 값이에요. 카드를 감싼 상자가 아니라 카드 하나하나에 줘요.', '옛 코드의 page-break-inside: avoid 도 브라우저가 같은 뜻으로 읽어요.'],
    demo: {
      html: `<div class="wall"><figure class="box"><img src="${PIC}" alt=""><figcaption>첫째 날, 산</figcaption></figure><figure class="box"><img src="${PIC}" alt=""><figcaption>둘째 날, 오름</figcaption></figure><figure class="box"><img src="${PIC}" alt=""><figcaption>셋째 날, 섬</figcaption></figure></div>`,
      css: '.wall { columns: 2; column-gap: 14px; width: 206px; }\n.box { margin: 0 0 10px; border: 2px solid #3451c6; background: #dbe1ff; color: #16205e; font-size: 13px; }\n.box img { display: block; width: 100%; height: 44px; object-fit: cover; }',
      prop: 'break-inside', vals: [['avoid', '사진과 설명이 한 카드로 붙어 있어요'], ['auto', '둘째 사진의 설명이 다음 단으로 떨어져 나가요 (초깃값)']],
    },
    see: ['break-inside', 'columns', 'why-column-break', 'break-before-page', 'make-masonry', 'idea-print'],
    kw: '카드 잘림 다단 카드 쪼개짐 인쇄 표 잘림 페이지 나누기 막기 page-break-inside 사진 설명 떨어짐',
  },
  // ─── 상자의 크기 ───
  {
    id: 'box-sizing-border-box', name: 'box-sizing: border-box', ko: '보이는 너비로 재기', cat: 'box', lv: 2, kind: 'val',
    easy: 'width 에 안쪽 여백과 테두리까지 넣어서 재요. 적은 숫자가 곧 보이는 너비라서, 셋으로 나눈 칸이 한 줄에 딱 맞게 들어가요.',
    pro: '글이 쓸 자리는 width 에서 padding 과 border 를 뺀 나머지예요. 둘을 더한 것이 width 보다 크면 글 자리는 0 이 되고 상자가 그만큼 커져요. height, min-width, max-width, flex-basis 에 적은 길이도 이 기준으로 재요. button, select, table 에는 브라우저가 이미 이 값을 주지만, 글을 적는 input 과 textarea 에는 주지 않아요.',
    tips: ['파일 맨 위에서 *, ::before, ::after 에 이 값을 한 번 주고 시작하면 셈이 쉬워요.', 'margin 은 넣어서 재지 않아요. 33.33% 칸 셋에 margin 을 주면 다시 넘쳐요.', '입력 칸과 단추에 같은 height 를 적었는데 높이가 어긋나면 이 값이 한쪽에만 있어서예요.'],
    demo: {
      html: '<div class="row"><div class="box">서울</div><div class="box">부산</div><div class="box">제주</div></div>',
      css: `.row { display: flex; flex-wrap: wrap; width: 216px; outline: 2px solid #16205e; background: ${HATCH}; }\n.box { background: #ffd65a; color: #16205e; font-weight: 700; }`,
      base: 'width: 33.33%; padding: 12px; border: 5px solid #b3400a', prop: 'box-sizing', vals: [['border-box', '여백과 테두리까지 넣어 3분의 1이라, 셋이 한 줄에'], ['content-box', '저마다 34픽셀씩 넓어져서 셋째가 밀려나요 (초깃값)']],
    },
    see: ['box-sizing', 'vs-box-sizing', 'width-full', 'idea-box-model', 'idea-reset', 'why-width-overflow'],
    kw: '보더박스 박스사이징 패딩 포함 너비 칸 밀려남 33% 안맞음 테두리 포함 크기 넘침 줄 밀림',
  },
  {
    id: 'margin-negative', name: 'margin: 0 -16px', ko: '여백 밖으로 넓히기', cat: 'box', lv: 3, kind: 'val',
    easy: '바깥 여백을 빼기로 적어서, 요소를 담고 있는 상자의 안쪽 여백 위까지 넓혀요. 카드 안의 띠나 사진만 양 끝에 닿게 할 때 써요.',
    pro: '너비를 안 정한 블록은 여백과 너비를 더해 부모를 채워요. 그래서 양옆이 -16px 이면 너비가 32px 늘어나요. 너비를 정해 두었으면 늘지 않고 왼쪽으로 옮겨 가기만 해요. 위쪽을 빼면 제가 끌려 올라가고, 아래쪽을 빼면 뒤에 오는 것이 그만큼 당겨져요. padding 은 빼기로 적을 수 없어요.',
    tips: ['부모의 padding 과 크기를 똑같이 맞춰요. 한쪽만 고치면 어긋나니 변수 하나로 적어 두면 좋아요.', '그림은 블록이어도 저절로 넓어지지 않아요. width: calc(100% + 32px) 를 함께 적어요.', '페이지의 맨 바깥에서 쓰면 화면 밖으로 나가서 가로 스크롤이 생겨요.'],
    demo: {
      html: '<div class="card"><b>제주 여행</b><div class="box">내일은 비가 와요</div><span>우산을 챙겨요.</span></div>',
      css: '.card { width: 176px; padding: 12px 16px; border: 2px solid #3451c6; background: linear-gradient(90deg, #dbe1ff 16px, #fff 16px calc(100% - 16px), #dbe1ff calc(100% - 16px)); text-align: left; }\n.card > * { display: block; }\n.card > span { margin-top: 8px; }\n.card > b { margin-bottom: 8px; }\n.box { padding: 8px 16px; background: #b3400a; color: #fff; font-weight: 700; }',
      prop: 'margin', vals: [['0 -16px', '띠가 옅은 안쪽 여백을 지나 테두리까지 닿아요'], ['0', '안쪽 여백을 남기고 멈춰요 (초깃값)'], ['-16px', '위아래도 당겨져서 앞뒤의 글과 겹쳐요']],
    },
    see: ['margin', 'padding', 'idea-full-bleed', 'idea-custom-property', 'make-avatar-stack', 'why-horizontal-scroll'],
    kw: '마이너스 마진 음수 여백 네거티브 마진 패딩 무시 양쪽 꽉차게 카드 끝까지 겹치기 끌어당기기',
  },
  {
    id: 'margin-left-auto', name: 'margin-left: auto', ko: '하나만 오른쪽 끝으로', cat: 'box', lv: 2, kind: 'val',
    easy: '남는 자리를 제 왼쪽 여백으로 다 가져가서 오른쪽 끝까지 밀려가요. 이름과 날씨는 붙여 두고 기온만 끝에 맞출 때처럼, 하나만 보낼 때 써요.',
    pro: '플렉스에서는 뒤에 있는 것까지 함께 밀려가요. 한 줄에 둘이 이 값이면 남는 자리를 반씩 나눠요. flex-grow 가 자리를 먼저 다 채우면 밀릴 곳이 없고, 이 값이 자리를 가져가면 justify-content 는 할 일이 없어요. 보통 블록에서도 듣지만 너비가 정해져 있어야 움직여요. 글 방향까지 챙기려면 margin-inline-start 로 적어요.',
    tips: ['둘뿐이면 justify-content: space-between 으로 되고, 셋이 넘으면 이 값이 편해요.', 'span 과 a 는 글자처럼 놓여서 듣지 않아요. 감싼 요소를 flex 로 바꾸면 들어요.', '메뉴를 왼쪽 묶음과 오른쪽 묶음으로 나누려면 오른쪽 묶음의 첫째에만 줘요.'],
    demo: {
      html: '<div class="list"><p><b>서울</b><span>눈</span><i class="box">-3도</i></p><p><b>부산</b><span>흐림</span><i class="box">9도</i></p><p><b>제주</b><span>맑고 바람</span><i class="box">18도</i></p></div>',
      css: `.list { width: 216px; outline: 2px solid #16205e; }\n.list p { display: flex; margin: 0; border-bottom: 2px solid #fff; background: ${HATCH}; }\n.list p > * { padding: 6px 9px; background: #dbe1ff; color: #16205e; }\n.list b { background: #3451c6; color: #fff; }\n.list .box { background: #ffd65a; font-style: normal; font-weight: 700; }`,
      prop: 'margin-left', vals: [['auto', '빗금만큼 밀려서 기온이 오른쪽 끝에 맞아요'], ['0', '앞의 것에 붙어서 자리가 들쭉날쭉해요 (초깃값)'], ['16px', '앞의 것에서 16픽셀만 떨어져요']],
    },
    see: ['margin-auto', 'margin-sides', 'justify-space-between', 'justify-end', 'flex-grow', 'make-header'],
    kw: '마진 레프트 오토 오른쪽 정렬 하나만 오른쪽 로그인 버튼 오른쪽 끝으로 밀기 플렉스 오른쪽 붙이기 ml-auto',
  },
  {
    id: 'aspect-video', name: 'aspect-ratio: 16 / 9', ko: '영상 칸 비율', cat: 'box', lv: 2, kind: 'val', since: 2021,
    easy: '가로 16, 세로 9 의 비율을 지켜요. 너비만 정하면 높이가 따라와서, 영상이나 큰 사진이 들어갈 칸을 미리 잡아 둘 때 써요.',
    pro: '요즘 영상과 모니터가 거의 이 비율이에요. 너비가 320px 이면 높이는 180px 이 돼요. iframe 은 제 비율이 없어서 아무것도 안 적으면 300×150 이고, 너비만 늘리면 납작해져요. video 도 첫 장면이 오기 전에는 이 크기라서, 비율을 미리 적어 두면 영상이 올 때 밑의 글이 밀리지 않아요.',
    tips: ['퍼 온 iframe 에 width 와 height 속성이 있으면 CSS 에 width: 100% 와 height: auto 를 함께 적어요.', '영상의 비율이 다르면 양옆이나 위아래가 비어요. object-fit: cover 를 주면 잘라서 채워요.', '휴대폰으로 찍은 세로 영상은 9 / 16 으로 적어요.'],
    demo: {
      html: '<div class="box"><i></i></div>',
      css: `.box { display: grid; place-items: center; background: linear-gradient(90deg, #b3400a 38%, rgb(255 255 255 / 0.8) 38%) bottom / 100% 7px no-repeat, url("${PIC}") center / cover; }\n.box i { width: 52px; height: 52px; border-radius: 50%; background: #16205e; }\n.box i::before { content: ''; display: block; width: 0; margin: 15px 0 0 19px; border: 11px solid transparent; border-right-width: 0; border-left: 18px solid #fff; }`,
      base: 'width: 220px', prop: 'aspect-ratio', vals: [['16 / 9', '너비 220픽셀에 맞춰 높이가 124픽셀쯤 돼요'], ['4 / 3', '옛 텔레비전 비율이라 더 높아요'], ['21 / 9', '영화관 화면처럼 더 납작해요'], ['auto', '안에 든 단추만큼만 높아요 (초깃값)']],
    },
    see: ['aspect-ratio', 'aspect-square', 'vs-aspect-padding', 'object-fit', 'html:iframe', 'html:video'],
    kw: '16대9 16:9 유튜브 영상 비율 동영상 반응형 iframe 비율 유지 비디오 크기 썸네일 padding-top 56.25%',
  },
  {
    id: 'aspect-square', name: 'aspect-ratio: 1', ko: '늘 정사각형', cat: 'box', lv: 2, kind: 'val', since: 2021,
    easy: '너비가 얼마로 바뀌든 높이가 똑같이 따라와 늘 정사각형이에요. 사진첩의 칸, 얼굴 사진, 달력의 날짜처럼 너비를 미리 모르는 네모에 써요.',
    pro: '1 / 1 을 줄여 쓴 것이에요. 사진에 주면 사진의 원래 비율보다 이 값이 앞서니, object-fit: cover 를 함께 줘야 찌그러지지 않고 잘려요. auto 1 로 적으면 사진이 온 뒤에는 원래 비율로 돌아가고, 오기 전에만 정사각형으로 자리를 잡아요. 안의 글이 넘치면 높이가 늘어나 네모가 깨져요. min-height: 0 을 주면 안 늘어나요.',
    tips: ['플렉스 안에서 길쭉해지면 align-self: flex-start 를 줘요. 줄에 맞춰 늘어난 높이가 비율을 이겨요.', '동그란 얼굴 사진은 여기에 border-radius: 50% 만 더하면 돼요.'],
    demo: {
      html: `<div class="wall">${[PIC, PIC2, PIC, PIC2, PIC, PIC2].map((src) => `<img class="box" src="${src}" alt="">`).join('')}</div>`,
      css: '.wall { display: grid; grid-template-columns: repeat(3, 1fr); align-items: start; gap: 5px; width: 206px; }\n.box { display: block; width: 100%; }',
      base: 'object-fit: cover', prop: 'aspect-ratio', vals: [['1', '가로 사진도 세로 사진도 같은 네모로 잘려요'], ['auto', '사진마다 제 비율이라 높이가 들쭉날쭉해요 (초깃값)'], ['3 / 4', '모두 세로로 조금 길어요']],
    },
    see: ['aspect-ratio', 'aspect-video', 'fit-cover', 'make-gallery', 'radius-circle', 'why-aspect-ratio'],
    kw: '정사각형 만들기 1대1 1:1 네모 사진 썸네일 정방형 가로세로 같게 높이를 너비만큼 프로필 사진',
  },
  {
    id: 'min-width-0', name: 'min-width: 0', ko: '글보다 좁게 허락하기', cat: 'box', lv: 3, kind: 'val',
    easy: '플렉스나 그리드의 칸이 안에 든 글보다 더 좁아지게 풀어 줘요. 긴 제목 끝을 …로 줄이면서 옆의 시간이나 단추를 제자리에 둘 때 필요해요.',
    pro: '플렉스와 그리드의 아이템은 초깃값 auto 를 안의 가장 긴 낱말이나 그림의 너비로 셈해요. white-space: nowrap 을 준 글이면 글 전체가 그 너비예요. 0 을 주면 이 바닥이 없어져 뜻대로 줄어요. overflow 에 hidden 이나 auto 를 준 아이템은 바닥이 저절로 0 이라 없어도 줄어요. 보통 블록에서는 auto 도 0 이라 달라지는 것이 없어요.',
    tips: ['글이 든 태그가 아니라 플렉스 바로 안의 칸에 줘요. 플렉스가 겹겹이면 겹마다 줘야 해요.', '세로로 쌓은 플렉스에서 안쪽 목록이 안 굴러가는 것도 같은 까닭이에요. 그때는 min-height: 0 을 줘요.', '그리드라면 열을 minmax(0, 1fr) 로 적는 쪽이 깔끔해요. 칸마다 주지 않아도 돼요.'],
    demo: {
      html: `<div class="list"><div class="row"><img src="${PIC}" alt=""><div class="box"><b>올레길을 걸은 사흘</b><small>가람</small></div><i>3분</i></div><div class="row"><img src="${PIC2}" alt=""><div class="box"><b>부산의 밤</b><small>나래</small></div><i>5분</i></div></div>`,
      css: '.list { width: 176px; margin-right: 52px; outline: 2px solid #16205e; background: #f4f5ff; }\n.row { display: flex; align-items: center; gap: 7px; padding: 7px; }\n.row img { width: 40px; height: 40px; object-fit: cover; }\n.box { text-align: left; }\n.box b { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.box small { color: #555; font-size: 12px; }\n.row img, .row i { flex: none; }\n.row i { padding: 3px 6px; background: #ffd65a; font-style: normal; font-size: 13px; }',
      base: 'flex: 1', prop: 'min-width', vals: [['0', '긴 제목이 …로 줄고, 시간이 두 줄 모두 끝에 맞아요'], ['auto', '긴 제목이 안 줄어서 시간이 틀 밖으로 밀려나요 (초깃값)']],
    },
    see: ['min-width', 'why-flex-min-width', 'ellipsis', 'flex-1', 'idea-truncate', 'fn-minmax'],
    kw: '민위드 플렉스 말줄임 안됨 ellipsis 안먹힘 긴 글 밀림 점점점 안나옴 칸 넘침 줄어들지 않음 flex 넘침',
  },
  {
    id: 'min-height-screen', name: 'min-height: 100dvh', ko: '첫 화면 가득 채우기', cat: 'box', lv: 2, kind: 'val', since: 2022,
    easy: '글이 짧아도 지금 보이는 화면 높이만큼은 채우고, 글이 길면 그만큼 더 길어져요. 첫 화면을 꽉 채우는 소개 칸이나 로그인 화면에 써요.',
    pro: 'height 로 적으면 글이 길 때 칸 밖으로 흘러나와 뒤의 것과 겹쳐요. dvh 는 휴대폰의 주소창이 접히고 펴지는 것까지 따라가는 단위예요. 이 칸에 padding 이 있으면 화면보다 그만큼 길어지니 box-sizing: border-box 를 같이 적어요. 자식의 height: 100% 는 이 높이를 따르지 않아요. 자식을 늘리려면 이 칸을 flex 나 grid 로 만들어요.',
    tips: ['굴릴 때마다 칸의 높이가 달라져 출렁이면 100svh 로 적어요. 주소창이 펴진 높이로 고정돼요.', '위에 머리말이 있으면 그 높이만큼 페이지가 길어져요. 두 칸을 감싼 쪽에 이 값을 주고 이 칸은 flex: 1 로 채워요.', '오래된 브라우저까지 챙기려면 윗줄에 min-height: 100vh 를 적어 둬요.'],
    w: 300,
    html: `<section class="first">
  <h1>제주의 아침</h1>
  <p>맑음 18도, 바람이 약해요.</p>
  <a href="#plan">일정 보기</a>
</section>
<section id="plan">
  <h2>첫째 날</h2>
  <p>바닷길을 걸어요.</p>
</section>`,
    code: `body { margin: 0; }

.first {
  box-sizing: border-box;
  display: grid;
  grid-template-rows: 1fr auto 1fr;
  justify-items: center;
  min-height: 100dvh;
  padding: 16px;
  background: #3451c6;
  color: #fff;
}

.first h1 {
  align-self: end;
  margin: 0;
}

.first p { margin: 6px 0; }

.first a {
  align-self: end;
  color: #ffd65a;
}`,
    see: ['min-height', 'unit-dvh', 'vs-vh-dvh', 'why-vh-scroll', 'idea-sticky-footer', 'make-hero'],
    kw: '화면 꽉 채우기 전체 화면 높이 100vh 풀스크린 첫 화면 히어로 모바일 주소창 세로 꽉차게 로그인 화면',
  },
  // ─── 플렉스: 방향과 줄바꿈 ───
  {
    id: 'flex-row', name: 'flex-direction: row', ko: '가로로 늘어놓기', cat: 'flex', lv: 2, kind: 'val',
    easy: '안의 것을 글을 쓰는 방향으로 나란히 늘어놓아요. 안 적어도 이 값이라서, 좁은 화면에서 세로로 쌓은 것을 넓은 화면에서 도로 눕힐 때 적어요.',
    pro: '한국어에서는 왼쪽에서 오른쪽이고, direction: rtl 이면 오른쪽에서 왼쪽, 세로쓰기(writing-mode: vertical-rl)면 위에서 아래예요. 이 방향으로 남는 자리는 justify-content 가, 위아래는 align-items 가 나눠요. 아이템은 저마다 내용만큼 넓고, 높이를 안 정했으면 가장 키 큰 것에 맞춰 늘어나요.',
    tips: ['휴대폰 화면부터 짠다면 column 을 기본으로 두고, @media (width >= 600px) 안에서 이 값으로 바꿔요.', '가로로 안 놓이는 것은 이 값이 빠져서가 아니에요. 늘어놓을 것을 감싼 쪽에 display: flex 가 있는지 봐요.'],
    demo: {
      html: '<div class="box"><p>아침<b>3도</b></p><p>낮<b>11도</b></p><p>저녁<b>6도</b></p></div>',
      css: `.box { width: 214px; padding: 7px; ${FRAME} }\n.box p { flex: 1; margin: 0; padding: 4px 8px; background: #9aa5e8; color: #16205e; line-height: 1.3; }\n.box p + p { background: #ffd65a; }\n.box p + p + p { background: #3451c6; color: #fff; }\n.box b { display: block; font-size: 18px; }`,
      base: 'display: flex; gap: 6px', prop: 'flex-direction', vals: [['row', '아침, 낮, 저녁이 왼쪽에서 오른쪽으로 (초깃값)'], ['column', '위에서 아래로 쌓여요'], ['row-reverse', '저녁부터 거꾸로 보여요']],
    },
    see: ['flex-direction', 'flex-column', 'flex-row-reverse', 'display-flex', 'idea-mobile-first', 'direction-rtl'],
    kw: '플렉스 로우 가로 배치 옆으로 나란히 가로 정렬 다시 가로로 PC 에서 가로 모바일 세로 flex 방향',
  },
  {
    id: 'flex-column', name: 'flex-direction: column', ko: '위에서 아래로 쌓기', cat: 'flex', lv: 2, kind: 'val',
    easy: '안의 것을 위에서 아래로 쌓아요. 보통 블록도 쌓이지만, 이렇게 하면 gap 으로 사이를 띄우고 단추를 카드 바닥에 붙이는 일까지 할 수 있어요.',
    pro: '늘어서는 쪽이 세로가 되어 justify-content 가 위아래를, align-items 가 좌우를 맡아요. flex: 1 은 높이를 나눠 가져요. 상자에 정해진 높이가 없으면 남는 높이도 없어서 justify-content 와 flex: 1 은 티가 안 나요. 안의 것은 좌우로 꽉 늘어나고, 이웃한 위아래 margin 은 합쳐지지 않고 그대로 더해져요.',
    tips: ['단추를 바닥에 붙이려면 단추에 margin-top: auto 를 줘요. 나란한 카드의 단추가 한 줄로 맞아요.', '단추나 꼬리표가 옆으로 길게 늘어나면 부모에 align-items: flex-start 를 줘요.', '안에서 굴러가야 할 목록이 상자를 뚫고 나가면 그 목록에 overflow: auto 를 줘요. 목록을 한 겹 더 감쌌다면 감싼 것에 min-height: 0 을, 목록에 max-height: 100% 를 더 줘요.'],
    demo: {
      html: '<div class="two"><div class="box"><b>서울</b><p>눈이 와요</p><i>보기</i></div><div class="box"><b>제주</b><p>맑고 따뜻해서 걷기 좋아요</p><i>보기</i></div></div>',
      css: '.two { display: flex; gap: 12px; }\n.box { box-sizing: border-box; width: 104px; padding: 10px; border: 2px solid #3451c6; border-radius: 10px; background: #fff; word-break: keep-all; line-height: 1.4; }\n.box p { margin: 0; }\n.box i { margin-top: auto; padding: 3px 0; border-radius: 6px; background: #3451c6; color: #fff; font-style: normal; }',
      base: 'display: flex; gap: 6px', prop: 'flex-direction', vals: [['column', '이름, 글, 단추가 쌓이고 단추는 둘 다 바닥에'], ['row', '셋이 옆으로 눌려서 글이 세로로 길어져요 (초깃값)'], ['column-reverse', '단추부터 거꾸로 쌓여요']],
    },
    see: ['flex-direction', 'flex-row', 'make-card-bottom', 'justify-content', 'min-height', 'idea-sticky-footer'],
    kw: '플렉스 컬럼 세로 배치 세로로 쌓기 위아래 정렬 카드 버튼 맨 아래 세로 정렬 안먹힘 column',
  },
  {
    id: 'flex-row-reverse', name: 'flex-direction: row-reverse', ko: '오른쪽부터 늘어놓기', cat: 'flex', lv: 2, kind: 'val',
    easy: 'HTML 은 그대로 두고 첫째 것부터 오른쪽 끝에 놓아요. 사진과 글이 나란한 줄에서, 한 줄 걸러 사진의 자리를 바꿀 때 써요.',
    pro: '시작하는 쪽이 오른쪽 끝으로 바뀌어요. 그래서 남는 자리가 있으면 모두 오른쪽에 붙고, justify-content: flex-start 는 오른쪽, flex-end 는 왼쪽이 돼요. 자리가 모자라면 왼쪽으로 넘쳐요. overflow: auto 를 주면 오른쪽 끝에서 시작해 왼쪽으로 굴러가고, scrollLeft 는 음수로 나와요. margin 의 왼쪽과 오른쪽은 바뀌지 않아요.',
    tips: ['Tab 키와 화면 낭독기는 HTML 차례로 가요. 단추와 링크의 차례를 바꾸는 데는 쓰지 않아요.', '줄마다 번갈아 바꾸려면 .row:nth-child(even) 에 줘요.', '오른쪽에 모으기만 하려면 차례가 그대로인 justify-content: flex-end 를 써요.'],
    demo: {
      html: `<div class="row"><img src="${PIC}" alt=""><p><b>첫째 날</b><br>산에 올랐어요</p></div><div class="row box"><img src="${PIC2}" alt=""><p><b>둘째 날</b><br>별을 봤어요</p></div>`,
      css: `.row { display: flex; align-items: center; gap: 12px; width: 214px; ${FRAME} }\n.row + .row { margin-top: 10px; }\n.row img { width: 98px; height: 58px; object-fit: cover; }\n.row p { margin: 0; text-align: left; }`,
      prop: 'flex-direction', vals: [['row-reverse', '아랫줄만 사진이 오른쪽 끝으로 가요'], ['row', '두 줄 모두 사진이 왼쪽이에요 (초깃값)'], ['column', '아랫줄의 사진과 글이 위아래로 쌓여요']],
    },
    see: ['flex-direction', 'flex-row', 'order-first', 'justify-end', 'make-zigzag-rows', 'reading-flow'],
    kw: '플렉스 로우 리버스 좌우 바꾸기 순서 뒤집기 거꾸로 배치 사진 오른쪽 지그재그 반대로 놓기',
  },
  {
    id: 'flex-wrap-wrap', name: 'flex-wrap: wrap', ko: '넘치면 다음 줄로', cat: 'flex', lv: 2, kind: 'val',
    easy: '한 줄에 다 안 들어가는 것을 다음 줄로 넘겨요. 꼬리표나 고르는 단추처럼 개수와 길이가 그때그때 다른 것을 늘어놓을 때 써요.',
    pro: '앞에서부터 제 크기로 놓다가 다음 것이 남은 자리에 안 들어가면 줄을 바꿔요. 줄을 다 나눈 다음에 줄마다 남는 자리를 나누니, 줄어드는 것은 혼자서도 한 줄에 안 들어가는 긴 것뿐이에요. 위아래 줄의 칸은 서로 맞지 않아요. 상자에 높이를 정했으면 줄이 그 높이를 나눠 가져서 칸이 길쭉해져요.',
    tips: ['gap: 8px 하나로 옆 사이와 줄 사이가 함께 벌어져요. 줄 사이만 넓히려면 gap: 12px 8px 로 적어요.', '카드에 flex: 1 1 240px 을 주면 휴대폰에서는 하나씩, 넓은 화면에서는 여럿이 놓여요.', '마지막 줄의 카드만 넓게 늘어나 보기 싫으면 그리드의 auto-fill 로 바꿔요.'],
    demo: {
      html: '<div class="box"><b>제주</b><b>바닷길</b><b>혼자 걷기</b><b>사진</b><b>맑은 날</b><b>오름</b><b>버스 여행</b></div>',
      css: `.box { width: 204px; padding: 10px; ${FRAME} }\n.box b { padding: 4px 12px; border-radius: 99px; background: #3451c6; color: #fff; font-weight: 600; white-space: nowrap; }`,
      base: 'display: flex; gap: 8px', prop: 'flex-wrap', vals: [['wrap', '안 들어가는 꼬리표가 다음 줄로 내려가요'], ['nowrap', '한 줄에 이어져 점선 칸 밖으로 나가요 (초깃값)'], ['wrap-reverse', '새 줄이 위에 쌓여서 제주가 맨 아랫줄에 있어요']],
    },
    see: ['flex-wrap', 'flex-wrap-reverse', 'gap', 'why-flex-wrap', 'vs-flex-wrap-grid', 'make-chip'],
    kw: '플렉스 랩 줄바꿈 다음 줄로 넘기기 태그 목록 칩 여러 줄 넘침 막기 자동 줄바꿈 카드 줄바꿈',
  },
  {
    id: 'flex-wrap-reverse', name: 'flex-wrap: wrap-reverse', ko: '새 줄을 위에 쌓기', cat: 'flex', lv: 3, kind: 'val',
    easy: '자리가 모자라면 줄을 바꾸되, 새 줄을 아래가 아니라 위에 쌓아요. 좁은 화면에서 글 뒤에 적은 사진이 글 위로 올라오게 할 때 써요.',
    pro: '첫 줄이 맨 아래에 놓이고, 다음 줄이 그 위로 올라가요. 줄 안의 차례는 그대로 왼쪽부터예요. 엇갈린 쪽의 시작과 끝이 맞바뀐 것이라, align-items: flex-start 는 줄의 아래쪽에, align-content: flex-start 는 상자의 바닥에 붙어요. 줄이 하나뿐이어도 이렇게 뒤집혀 있어요. 이름에 flex 가 없는 start 와 end 는 뒤집히지 않아요.',
    tips: ['미디어 쿼리가 없어도 자리가 모자라는 순간에 저절로 바뀌어요. 언제 바뀔지는 아이템의 너비로 정해요.', '보이는 차례와 Tab 키의 차례가 어긋나요. 누를 것이 여럿인 목록에는 쓰지 않아요.'],
    demo: {
      html: `<div class="two"><div><small>넓을 때</small><div class="box wide"><b>제주<br>산길</b><img src="${PIC}" alt=""></div></div><div><small>좁을 때</small><div class="box"><b>제주<br>산길</b><img src="${PIC}" alt=""></div></div></div>`,
      css: `.two { display: flex; gap: 14px; text-align: left; }\nsmall { color: #555; font-size: 13px; }\n.box { width: 78px; padding: 6px; ${FRAME} }\n.wide { width: 130px; }\n.box b { width: 46px; color: #16205e; line-height: 1.4; }\n.box img { width: 78px; height: 52px; object-fit: cover; }`,
      base: 'display: flex; gap: 6px', prop: 'flex-wrap', vals: [['wrap-reverse', '좁아지면 뒤에 적은 사진이 글 위로 올라가요'], ['wrap', '좁아지면 사진이 글 아래로 내려가요'], ['nowrap', '좁아도 한 줄에 버텨서 글이 꺾이고 사진이 밖으로 나가요 (초깃값)']],
    },
    see: ['flex-wrap', 'flex-wrap-wrap', 'order-first', 'align-content', 'align-flex-start', 'idea-responsive'],
    kw: '플렉스 랩 리버스 위로 쌓기 줄 거꾸로 모바일 사진 위로 순서 바꾸기 미디어쿼리 없이 새 줄 위에',
  },
  // ─── 플렉스: 늘어선 쪽 ───
  {
    id: 'justify-end', name: 'justify-content: flex-end', ko: '오른쪽 끝에 모으기', cat: 'flex', lv: 2, kind: 'val',
    easy: '플렉스 상자 안의 것들을 늘어선 방향의 끝에 모아요. 가로로 늘어섰으면 오른쪽이라, 안내 창 아래의 취소와 확인 단추에 많이 써요.',
    pro: '남는 자리를 모두 앞쪽에 둬요. column 이면 바닥에, row-reverse 면 왼쪽에 모여요. row-reverse 에서도 오른쪽에 두려면 end 라고 적어요. 자리가 모자라면 왼쪽으로 넘치는데, 크롬과 파이어폭스에서는 그쪽을 굴려서 볼 수 없어요. 그리드에 주면 나눠 둔 열이 통째로 오른쪽에 붙어요.',
    tips: ['하나만 오른쪽 끝으로 보내려면 이 값 대신 그 아이템에 margin-left: auto 를 줘요.', '새 글이 바닥부터 쌓이는 채팅에 column 과 함께 쓰면 크롬과 파이어폭스에서 옛 글을 굴려 볼 수 없어요. 첫 글에 margin-top: auto 를 주는 쪽이 안전해요.'],
    demo: {
      html: '<div class="dialog"><b>여행을 지울까요?</b><p>사진 12장도 함께 지워요.</p><div class="box"><button class="no">취소</button><button>지우기</button></div></div>',
      css: '.dialog { width: 192px; padding: 14px 16px; border: 2px solid #9aa5e8; border-radius: 14px; background: #fff; text-align: left; }\n.dialog p { margin: 4px 0 14px; color: #555; }\n.dialog button { padding: 6px 14px; border: 2px solid #b3400a; border-radius: 8px; background: #b3400a; color: #fff; font: inherit; font-weight: 700; }\n.dialog .no { background: #fff; color: #b3400a; }',
      base: 'display: flex; gap: 8px', prop: 'justify-content', vals: [['flex-end', '두 단추가 창의 오른쪽 끝에 모여요'], ['flex-start', '왼쪽에 모여요. 안 적었을 때도 이렇게 놓여요'], ['center', '가운데로 모여요'], ['space-between', '하나씩 양 끝으로 갈라져요']],
    },
    see: ['justify-content', 'justify-center', 'margin-left-auto', 'align-end', 'flex-row-reverse', 'make-modal'],
    kw: '오른쪽 정렬 플렉스 엔드 버튼 오른쪽으로 모으기 우측 정렬 확인 취소 버튼 끝으로 몰기 뒤로 붙이기',
  },
  {
    id: 'justify-safe-center', name: 'justify-content: safe center', ko: '안 잘리는 가운데', cat: 'flex', lv: 3, kind: 'val', since: 2024,
    easy: '자리가 넉넉하면 가운데로 모으고, 모자라면 첫째 것부터 차례로 놓아요. 개수가 늘면 옆으로 굴려 보는 탭이나 사진 줄에 써요.',
    pro: '그냥 center 는 넘칠 때도 가운데를 지키느라 양쪽으로 똑같이 넘쳐요. 크롬과 파이어폭스에서는 왼쪽으로 넘친 것을 굴려서 볼 수도 없어요. safe 를 붙이면 넘치는 순간 start 로 바뀌어 첫째 것이 왼쪽 끝에 와요. align-items 와 align-self 에도 붙일 수 있어요. 반대로 unsafe 는 넘쳐도 가운데를 지켜요.',
    tips: ['옛 브라우저는 이 줄을 통째로 버려서 왼쪽부터 놓아요. 윗줄에 center 를 적어 두면 가운데로 오지만, 넘칠 때는 잘려요.', '세로 가운데에 띄운 긴 안내 창의 머리가 잘릴 때는 align-items: safe center 로 고쳐요.', 'safe 없이 하려면 center 를 빼고, 첫째의 margin-left 와 마지막의 margin-right 에 auto 를 줘요.'],
    demo: {
      html: '<small>셋일 때</small><div class="box"><b>서울</b><b>부산</b><b>제주</b></div><small>여섯일 때</small><div class="box"><b>서울</b><b>부산</b><b>제주</b><b>강릉</b><b>전주</b><b>여수</b></div>',
      css: `small { display: block; color: #555; font-size: 13px; text-align: left; }\n.box { width: 206px; margin-bottom: 8px; padding: 6px 0; overflow-x: auto; scrollbar-width: none; ${FRAME} }\n.box b { flex: none; padding: 6px 10px; background: #3451c6; color: #fff; }\n.box b:first-child { background: #b3400a; }`,
      base: 'display: flex; gap: 6px', prop: 'justify-content', vals: [['safe center', '셋은 가운데로, 여섯은 서울부터 놓고 옆으로 굴려요'], ['center', '여섯일 때 서울이 왼쪽으로 잘려 안 보여요'], ['flex-start', '셋일 때도 왼쪽에 붙어요']],
    },
    see: ['justify-content', 'justify-center', 'align-center', 'overflow-auto', 'make-scroll-row', 'why-center-off'],
    kw: '세이프 센터 가운데 정렬 잘림 왼쪽 잘림 스크롤 안됨 첫번째 안보임 넘치면 왼쪽부터 탭 가운데',
  },
  // ─── 플렉스: 엇갈린 쪽 ───
  {
    id: 'align-end', name: 'align-items: flex-end', ko: '바닥에 맞추기', cat: 'flex', lv: 2, kind: 'val',
    easy: '키가 다른 것들의 아래쪽 끝을 한 줄에 맞춰요. 막대그래프의 막대나 크기가 다른 사진을 한 바닥에 세워 둘 때 써요.',
    pro: '남는 높이를 모두 위쪽에 둬요. 맞추는 것은 상자의 아래 끝이라서, 글자 크기나 padding 이 다른 글을 나란히 두면 글자의 밑선은 어긋나요. 글자를 맞추려면 baseline 을 써요. flex-wrap: wrap-reverse 로 뒤집으면 위쪽에 붙고, end 는 그대로 아래예요. column 이면 오른쪽 끝에 맞춰요.',
    tips: ['이름표가 위에 붙은 입력 칸 옆에 단추를 둘 때 주면, 단추가 이름표가 아니라 입력 칸 옆에 와요.', '막대의 height 를 % 로 적으려면 감싼 상자에 height 가 있어야 해요.'],
    demo: {
      html: '<div class="box"><b>2</b><b>5</b><b>9</b><b>18</b><b>12</b></div>',
      css: '.box { width: 210px; height: 124px; border-bottom: 4px solid #16205e; }\n.box b { flex: 1; height: 26px; padding-top: 3px; box-sizing: border-box; background: #9aa5e8; color: #16205e; }\n.box b:nth-child(2) { height: 48px; }\n.box b:nth-child(3) { height: 72px; }\n.box b:nth-child(4) { height: 118px; background: #b3400a; color: #fff; }\n.box b:nth-child(5) { height: 88px; }',
      base: 'display: flex; gap: 8px', prop: 'align-items', vals: [['flex-end', '막대가 모두 바닥에서 솟아올라요'], ['flex-start', '천장에 매달린 것처럼 위쪽에 맞아요'], ['center', '가운데 높이에 맞춰 위아래로 뻗어요']],
    },
    see: ['align-items', 'align-flex-start', 'align-baseline', 'self-end', 'make-bar-chart', 'align-last-baseline'],
    kw: '아래 정렬 바닥 정렬 밑으로 붙이기 얼라인 엔드 막대그래프 하단 정렬 아래쪽 맞추기 버튼 입력칸 높이',
  },
  {
    id: 'align-last-baseline', name: 'align-items: last baseline', ko: '끝줄끼리 맞추기', cat: 'flex', lv: 3, kind: 'val', since: 2022,
    easy: '나란한 글들의 마지막 줄을 같은 높이에 맞춰요. 두세 줄이 될 수 있는 제목 옆에 날짜나 더 보기 링크를 두고, 제목의 끝줄에 맞출 때 써요.',
    pro: '저마다 마지막 줄 글자의 밑선을 찾아 서로 맞추고, 그 묶음을 상자의 아래쪽에 붙여요. baseline 은 첫 줄을 맞추고 위쪽에 붙어요. flex-end 는 상자의 아래 끝을 맞추는 것이라, 글자 크기나 줄 높이가 다르면 글자가 살짝 어긋나요. 글이 없는 요소는 아래 끝을 밑선으로 쳐요. 하나에만 주려면 align-self 에 적어요.',
    tips: ['옛 브라우저를 챙기려면 윗줄에 align-items: flex-end 를 적어 둬요. 조금 어긋나도 끝줄 옆에는 있어요.', '제목이 늘 한 줄이면 baseline 으로 충분해요.'],
    demo: {
      html: '<div class="box"><b>제주에서<br>보낸 사흘</b><i></i><span>더 보기</span></div>',
      css: `.box { width: 212px; height: 96px; padding: 0 10px; ${FRAME} text-align: left; }\n.box b { color: #16205e; font-size: 27px; line-height: 1.3; }\n.box i { flex: 1; border-bottom: 3px dotted #b3400a; }\n.box span { color: #b3400a; font-weight: 700; }`,
      base: 'display: flex; gap: 6px', prop: 'align-items', vals: [['last baseline', '제목의 둘째 줄과 더 보기가 점선 위에 함께 앉아요'], ['baseline', '제목의 첫째 줄에 맞아요'], ['flex-end', '상자의 아래 끝을 맞춰서 점선이 글자보다 처져요'], ['center', '제목의 두 줄 사이에 놓여요']],
    },
    see: ['align-items', 'align-baseline', 'align-end', 'align-self', 'baseline-source', 'make-dot-leader'],
    kw: '라스트 베이스라인 마지막 줄 맞추기 제목 끝줄 더보기 링크 여러 줄 제목 밑선 아래 줄 정렬',
  },
  {
    id: 'content-center', name: 'align-content: center', ko: '줄 묶음을 가운데로', cat: 'flex', lv: 2, kind: 'val',
    easy: '여러 줄을 한 묶음으로 보고 위아래의 가운데에 둬요. 2024년부터는 플렉스가 아닌 보통 상자에서도 돼서, 글을 세로 가운데에 놓는 가장 짧은 방법이에요.',
    pro: '플렉스에서는 flex-wrap: wrap 이 있어야 해요. 줄이 늘어나지 않고 제 높이로 모여서, 남는 높이가 위아래로 반씩 나뉘어요. 보통 블록에 주면 안의 글과 요소를 한 덩어리로 옮기고, 새 블록 서식 맥락이 생겨서 안의 margin 이 밖으로 새지 않아요. 블록에서는 크롬 123, 사파리 17.4, 파이어폭스 125부터 돼요.',
    tips: ['줄바꿈이 없는 플렉스에서 안 들으면 align-items: center 를 쓸 자리예요.', '블록의 가로 가운데는 text-align: center 로 따로 맞춰요. justify-content 는 블록에서 듣지 않아요.', '움직인 것이 없으면 상자에 남는 높이가 있는지 봐요. height 나 min-height 를 줘야 자리가 생겨요.'],
    demo: {
      html: '<div class="two"><div><small>플렉스</small><div class="box flex"><b>눈</b><b>비</b><b>맑음</b><b>흐림</b></div></div><div><small>보통 블록</small><div class="box">우산과 모자를 챙겨요</div></div></div>',
      css: `.two { display: flex; gap: 14px; }\nsmall { color: #555; font-size: 13px; }\n.box { width: 104px; height: 108px; outline: 2px solid #3451c6; background: ${HATCH}; color: #16205e; font-weight: 700; word-break: keep-all; }\n.flex { display: flex; flex-wrap: wrap; gap: 6px; }\n.flex b { flex: 1 1 36px; padding: 4px 0; background: #3451c6; color: #fff; }`,
      prop: 'align-content', vals: [['center', '두 줄이, 그리고 글이 위아래의 가운데로 모여요'], ['normal', '플렉스는 칸이 늘어나고, 블록은 글이 맨 위에 있어요 (초깃값)'], ['end', '둘 다 바닥에 붙어요']],
    },
    see: ['align-content', 'align-center', 'content-space-between', 'idea-center', 'place-content', 'vs-align-items-content'],
    kw: '세로 가운데 정렬 flex 없이 가운데 블록 세로 중앙 얼라인 콘텐트 센터 여러 줄 가운데 안먹힘',
  },
  {
    id: 'content-space-between', name: 'align-content: space-between', ko: '첫 줄 위, 끝 줄 아래', cat: 'flex', lv: 3, kind: 'val',
    easy: '첫 줄은 위쪽 끝에, 마지막 줄은 아래쪽 끝에 붙이고 남는 높이를 줄 사이에 나눠요. 승차권처럼 위와 아래에 글을 나눠 둘 때 써요.',
    pro: '남는 높이를 줄 사이의 수로 똑같이 나눠요. 줄이 하나뿐이면 위에 붙어요. 그리드에서는 줄과 줄 사이가 벌어지는데, 1fr 인 줄이 있으면 그 줄이 남는 높이를 먼저 다 가져가서 벌어지지 않아요. 플렉스에서는 flex-wrap: wrap 이 있어야 해요. gap 을 함께 주면 그만큼은 꼭 띄우고 나머지를 더 나눠요.',
    tips: ['안 벌어지면 상자에 height 나 min-height 가 있는지 먼저 봐요.', '한 줄로 쌓은 세로 플렉스를 위아래로 벌리는 것은 justify-content: space-between 이에요.', '가로도 함께 양 끝으로 벌리려면 place-content: space-between 한 줄로 적어요.'],
    demo: {
      html: '<div class="box"><b>서울</b><b>제주</b><span>12월 24일<br>09:00 출발</span><span>자리<br>3A</span></div>',
      css: '.box { box-sizing: border-box; width: 214px; height: 134px; padding: 12px 16px; border-radius: 12px; background: #3451c6; color: #fff; text-align: left; }\n.box b { font-size: 24px; line-height: 1.2; }\n.box span { font-size: 13px; line-height: 1.4; }\n.box > :nth-child(even) { text-align: right; }',
      base: 'display: grid; grid-template-columns: 1fr 1fr', prop: 'align-content', vals: [['space-between', '도시는 위 끝에, 시각과 자리는 아래 끝에'], ['start', '두 줄이 위에 모이고 아래가 비어요'], ['center', '두 줄이 가운데로 모여요'], ['normal', '두 줄이 높이를 나눠 가져서 어중간하게 떨어져요 (초깃값)']],
    },
    see: ['align-content', 'content-center', 'justify-space-between', 'place-content', 'vs-space-between-around', 'make-boarding-pass'],
    kw: '위아래 양끝 정렬 세로로 벌리기 줄 사이 벌리기 맨 위 맨 아래 티켓 카드 위 아래 글 배치',
  },
  // ─── 플렉스: 하나만 ───
  {
    id: 'self-center', name: 'align-self: center', ko: '하나만 세로 가운데', cat: 'flex', lv: 2, kind: 'val',
    easy: '나란히 놓인 것 가운데 이것 하나만 위아래의 가운데로 보내요. 사진과 글은 위에 맞춰 두고 화살표만 가운데에 놓을 때 써요.',
    pro: '부모의 align-items 보다 앞서요. 높이를 안 정한 것은 줄의 높이만큼 늘어나 있다가 제 높이로 돌아가요. 위나 아래의 margin 이 auto 면 그쪽이 남는 자리를 먼저 가져가서 듣지 않아요. 세로로 쌓은 플렉스에서는 가로 가운데예요. absolute 로 띄운 것도 inset: 0 과 함께 주면 세로 가운데로 가는데, 사파리는 26(2025년)부터 돼요.',
    tips: ['모두 가운데로 보낼 때는 하나하나 주지 말고 부모에 align-items: center 를 줘요.', '가로로 옮기려고 justify-self: center 를 적어도 플렉스에서는 그대로예요. margin: 0 auto 를 줘요.'],
    demo: {
      html: `<div class="row"><img src="${PIC2}" alt=""><p><b>한라산</b><br>눈이 쌓였어요.<br>장갑을 챙겨요.</p><i class="box"></i></div>`,
      css: `.row { display: flex; align-items: flex-start; gap: 12px; width: 220px; padding: 8px; ${FRAME} text-align: left; }\n.row img { width: 70px; height: 92px; object-fit: cover; }\n.row p { flex: 1; margin: 0; }\n.box { width: 28px; min-height: 28px; border-radius: 14px; background: linear-gradient(#fff 0 0) center / 12px 3px no-repeat, linear-gradient(#fff 0 0) center / 3px 12px no-repeat, #b3400a; }`,
      prop: 'align-self', vals: [['center', '더하기 단추만 줄의 가운데 높이로'], ['auto', '부모를 따라 위에 붙어요 (초깃값)'], ['flex-end', '바닥으로 내려가요'], ['stretch', '줄의 높이만큼 길쭉해져요']],
    },
    see: ['align-self', 'align-center', 'self-end', 'idea-center', 'place-self', 'make-media-object'],
    kw: '얼라인 셀프 센터 하나만 가운데 아이콘만 가운데 화살표 세로 중앙 버튼만 가운데 하나만 정렬 다르게',
  },
  {
    id: 'self-end', name: 'align-self: flex-end', ko: '하나만 반대쪽 끝으로', cat: 'flex', lv: 2, kind: 'val',
    easy: '이것 하나만 엇갈린 쪽의 끝에 붙여요. 세로로 쌓은 대화에서는 그쪽이 오른쪽 끝이라, 내가 보낸 말풍선만 오른쪽에 놓을 수 있어요.',
    pro: '가로로 늘어선 상자에서는 바닥, 세로로 쌓은 상자에서는 오른쪽 끝이에요. 꽉 늘어나 있던 것은 제 크기로 줄어서 글만큼만 넓어요. 글이 길면 부모 너비까지 넓어지니 max-width: 75% 를 함께 줘요. wrap-reverse 로 줄을 뒤집으면 이 값도 함께 뒤집혀요. 그리드의 아이템에 적으면 end 와 똑같아요.',
    tips: ['받은 말풍선에도 flex-start 를 줘요. 안 주면 stretch 라서 옆으로 꽉 늘어나요.', '말풍선 옆의 작은 시각을 바닥에 맞출 때도 이 값을 써요. 그때는 말풍선과 시각이 가로로 늘어선 상자예요.'],
    demo: {
      html: '<div class="chat"><p>어디예요?</p><p class="box">막 도착했어요</p><p class="box">바람이 세요</p><p>모자 챙겨요!</p></div>',
      css: '.chat { display: flex; flex-direction: column; align-items: flex-start; gap: 5px; width: 206px; padding: 9px; background: #16205e; }\n.chat p { margin: 0; padding: 3px 12px; border-radius: 14px 14px 14px 2px; background: #dbe1ff; color: #16205e; }\n.chat .box { border-radius: 14px 14px 2px; background: #ffd65a; }',
      prop: 'align-self', vals: [['flex-end', '내 말풍선 둘만 오른쪽 끝으로'], ['flex-start', '모두 왼쪽에 붙어서 누구 말인지 헷갈려요'], ['center', '가운데로 와요. 날짜 표시에 어울려요'], ['stretch', '글과 상관없이 꽉 늘어나요']],
    },
    see: ['align-self', 'self-center', 'align-end', 'make-chat', 'width-fit-content', 'margin-left-auto'],
    kw: '내 채팅 오른쪽 말풍선 오른쪽 정렬 하나만 아래로 얼라인 셀프 엔드 하나만 오른쪽 카톡 대화창',
  },
  {
    id: 'order-first', name: 'order: -1', ko: '맨 앞으로 데려오기', cat: 'flex', lv: 2, kind: 'val',
    easy: 'HTML 의 차례는 그대로 두고 이것만 맨 앞에 보이게 해요. 넓은 화면에서 글 옆에 있던 사진을, 좁은 화면에서 글 위로 올릴 때 써요.',
    pro: '안 적은 것은 모두 0 이라서, 이웃에 하나하나 숫자를 매기지 않아도 -1 하나로 앞에 와요. 둘에 주면 둘끼리는 HTML 차례를 지켜요. 정수만 되고, 플렉스와 그리드의 아이템에만 들어요. 겹쳐 놓았다면 그리는 차례도 이 숫자를 따라서, 앞으로 온 것이 이웃의 밑에 깔려요.',
    tips: ['Tab 키와 화면 낭독기는 HTML 차례로 가요. 누를 것의 차례는 CSS 가 아니라 HTML 에서 바꿔요.', '맨 뒤로 보내려면 1 을 줘요. 99 처럼 큰 수는 필요 없어요.', '어떤 화면에서만 바꿀 것이면 그 @media 안에만 적어요. 다른 화면에서 0 으로 되돌리지 않아도 돼요.'],
    demo: {
      html: '<small>HTML 에 적은 차례</small><div class="row"><b>1 글</b><b>2 사진</b><b>3 지도</b></div><small>화면에 보이는 차례</small><div class="row"><b>1 글</b><b class="box">2 사진</b><b>3 지도</b></div>',
      css: `small { display: block; color: #555; font-size: 13px; text-align: left; }\n.row { display: flex; gap: 6px; width: 208px; margin-bottom: 10px; padding: 6px; ${FRAME} }\n.row b { flex: 1; padding: 8px 0; background: #3451c6; color: #fff; }\n.row b:nth-child(2) { background: #b3400a; }`,
      prop: 'order', vals: [['-1', '둘째로 적은 사진이 맨 앞에 보여요'], ['1', '맨 뒤로 가요'], ['0', 'HTML 에 적은 차례 그대로예요 (초깃값)']],
    },
    see: ['order', 'flex-row-reverse', 'flex-wrap-reverse', 'grid-dense', 'reading-flow', 'idea-responsive'],
    kw: '순서 바꾸기 맨 앞으로 맨 위로 오더 마이너스 모바일에서 순서 이미지 먼저 보이게 차례 변경',
  },
  {
    id: 'flex-fixed', name: 'flex: 0 0 80px', ko: '너비 못 박아 두기', cat: 'flex', lv: 2, kind: 'val',
    easy: '자리가 남아도 모자라도 80픽셀을 지켜요. 옆으로 굴리는 카드의 너비를 모두 같게 하거나, 옆 메뉴의 너비를 묶어 둘 때 써요.',
    pro: '앞에서부터 flex-grow, flex-shrink, flex-basis 예요. 늘지 않고, 줄지 않고, 처음 너비가 80px 이라는 뜻이에요. width: 80px 만 적으면 자리가 모자랄 때 더 좁아져요. column 이면 너비가 아니라 높이를 묶어요. 80px 보다 긴 낱말이나 그림이 들면 그만큼 넓어지는데, min-width: 0 을 함께 주면 그래도 80px 을 지켜요.',
    tips: ['옆으로 굴릴 줄이면 감싼 상자에 overflow-x: auto 를 줘요. 안 주면 페이지째 옆으로 넘쳐요.', '카드가 두 장 반쯤 보이는 너비로 정하면, 옆에 더 있다는 것이 저절로 눈에 보여요.', 'padding 까지 넣어 80px 이 되게 하려면 box-sizing: border-box 가 있어야 해요.'],
    demo: {
      html: '<div class="row"><b class="box">서울</b><b class="box">부산</b><b class="box">제주</b><b class="box">강릉</b></div>',
      css: `.row { display: flex; gap: 8px; width: 204px; padding: 8px; overflow-x: auto; scrollbar-width: none; ${FRAME} }\n.box { height: 84px; align-content: end; background: url("${PIC}") center / cover; color: #fff; line-height: 26px; }\n.box:nth-child(even) { background-image: url("${PIC2}"); }`,
      prop: 'flex', vals: [['0 0 80px', '카드가 80픽셀을 지키고, 나머지는 옆으로 굴려서 봐요'], ['0 1 80px', '넷이 다 들어가게 좁아져요'], ['none', '너비를 안 정해서 글만큼만 넓어요']],
    },
    see: ['flex', 'flex-none', 'flex-basis', 'make-scroll-row', 'flex-shrink', 'vs-flex-basis-width'],
    kw: '플렉스 너비 고정 고정 너비 안줄어들게 사이드바 너비 카드 가로 스크롤 200px 고정 flex 0 0 auto',
  },
  // ─── 그리드 ───
  {
    id: 'grid-three-equal', name: 'grid-template-columns: repeat(3, 1fr)', ko: '똑같은 세 열', cat: 'grid', lv: 2, kind: 'val',
    easy: '상자를 너비가 똑같은 세 열로 나눠요. 안에 든 것이 몇 개든 왼쪽부터 셋씩 채우고 다음 줄로 넘어가서, 사진이나 카드 목록에 많이 써요.',
    pro: '1fr 1fr 1fr 을 줄여 적은 거예요. gap 을 먼저 빼고 남은 너비를 셋으로 나누니, 33.3% 로 나눌 때처럼 넘치지 않아요. 다만 1fr 은 안에 든 것보다 좁아지지는 않아서, 긴 주소나 큰 그림이 들면 그 열만 넓어져요. 그래도 똑같이 지키려면 repeat(3, minmax(0, 1fr)) 로 적어요.',
    tips: ['휴대폰에서는 셋이 너무 좁아요. repeat(auto-fill, minmax(140px, 1fr)) 로 적으면 들어가는 만큼만 놓여요.', '마지막 줄에 하나나 둘이 남으면 오른쪽이 비어요. 가운데로 모으거나 넓게 채우고 싶으면 플렉스와 flex-wrap 을 써요.'],
    demo: {
      html: '<div class="box"><b>맑음</b><b>구름 조금</b><b>비</b><b>눈</b><b>소나기</b><b>안개</b></div>',
      css: `.box { width: 214px; padding: 7px; ${FRAME} }\n.box b { height: 52px; align-content: center; background: #ffd65a; color: #16205e; }\n.box b:nth-child(2) { background: #dbe1ff; }\n.box b:nth-child(3) { background: #3451c6; color: #fff; }\n.box b:nth-child(4) { background: #fff; }\n.box b:nth-child(5) { background: #16205e; color: #fff; }\n.box b:nth-child(6) { background: #9aa5e8; }`,
      base: 'display: grid; gap: 6px', prop: 'grid-template-columns', vals: [['repeat(3, 1fr)', '글이 길든 짧든 세 열의 너비가 같아요'], ['repeat(3, auto)', '글이 긴 구름 조금 열만 더 넓어져요'], ['2fr 1fr 1fr', '첫 열만 두 배로 넓어요']],
    },
    see: ['grid-template-columns', 'fn-repeat', 'unit-fr', 'grid-auto-fill', 'why-grid-overflow', 'vs-fr-percent'],
    kw: '3단 3열 삼등분 세 칸 똑같이 나누기 카드 세 개씩 한 줄에 3개 그리드 균등 분할 같은 너비',
  },
  {
    id: 'grid-sidebar-main', name: 'grid-template-columns: 72px 1fr', ko: '옆 메뉴와 본문', cat: 'grid', lv: 2, kind: 'val',
    easy: '왼쪽 열은 72픽셀로 묶어 두고, 남은 너비는 모두 오른쪽 열이 가져가요. 왼쪽에 메뉴, 오른쪽에 본문을 두는 화면의 뼈대예요.',
    pro: '1fr 은 묶어 둔 너비와 gap 을 빼고 남은 전부예요. 그래서 calc(100% - 72px) 처럼 빼 가며 셈할 일이 없어요. 창을 줄이면 메뉴는 그대로이고 본문만 좁아져요. 메뉴의 한 낱말이 72px 보다 길면 열 밖으로 넘쳐요. 메뉴 글에 맞추려면 auto 1fr 로, 넓어질 한도까지 두려면 fit-content(160px) 1fr 로 적어요.',
    tips: ['본문의 긴 코드나 표가 화면을 옆으로 밀어내면 1fr 을 minmax(0, 1fr) 로 바꿔요.', '휴대폰에서는 @media (width < 600px) 안에서 1fr 하나로 바꿔 위아래로 쌓아요.', '본문을 굴려도 메뉴가 남게 하려면 메뉴에 position: sticky 와 top: 0, 그리고 align-self: start 를 줘요.'],
    demo: {
      html: '<div class="box"><nav>지도<br>날씨<br>숙소</nav><main><b>제주 여행</b><br>첫날은 바닷길을 걷고 둘째 날은 산에 올라요.</main></div>',
      css: '.box { width: 224px; border: 2px solid #3451c6; background: #fff; text-align: left; line-height: 1.6; }\n.box nav { padding: 8px 10px; background: #3451c6; color: #fff; font-weight: 700; }\n.box main { padding: 8px 12px; }\n.box main b { color: #16205e; font-size: 17px; }',
      base: 'display: grid', prop: 'grid-template-columns', vals: [['72px 1fr', '메뉴는 72픽셀, 나머지는 모두 본문이에요'], ['auto 1fr', '메뉴가 글의 너비만큼만 차지해요'], ['1fr 1fr', '메뉴가 절반이나 차지해서 본문이 좁아요'], ['1fr', '위아래로 쌓여요. 휴대폰에 어울려요']],
    },
    see: ['grid-template-columns', 'make-sidebar', 'unit-fr', 'vs-fr-auto', 'fn-fit-content', 'flex-fixed'],
    kw: '사이드바 레이아웃 왼쪽 메뉴 고정 너비 나머지 채우기 2단 두 칸 본문 메뉴 200px 1fr 관리자 화면',
  },
  {
    id: 'grid-line-names', name: 'grid-template-columns: [sat] 1fr [sun] 1fr [end]', ko: '선에 이름 붙이기', cat: 'grid', lv: 3, kind: 'val',
    easy: '열을 나누는 선에 이름을 지어 두고, 자리를 정할 때 번호 대신 그 이름을 적어요. 2 / 3 보다 sun / end 가 무슨 뜻인지 바로 알아볼 수 있어요.',
    pro: '대괄호 안에 적은 낱말이 그 자리에 있는 선의 이름이에요. [noon lunch] 처럼 한 선에 여럿을 적어도 돼요. 앞뒤 선에 text-start 와 text-end 로 짝을 지어 두면 grid-column: text 한 낱말로 그 사이를 채워요. 사이에 열을 더 넣어도 이름은 그대로라서, 자리를 적은 줄은 고치지 않아도 돼요. span 과 auto 는 이름으로 못 써요.',
    tips: ['없는 이름을 적으면 오류 없이 맨 끝에 새 열이 생겨 거기에 놓여요. 자리가 이상하면 이름의 철자부터 봐요.', 'grid-template-areas 로 칸에 이름을 지으면 main-start, main-end 같은 선 이름이 저절로 생겨요.'],
    html: `<div class="plan">\n  <b>토요일</b><b>일요일</b>\n  <p class="hotel">바닷가 숙소</p>\n  <p class="hike">한라산</p>\n  <p class="beach">협재 바다</p>\n</div>`,
    code: `.plan {\n  display: grid;\n  grid-template-columns:\n    [sat] 1fr [sun] 1fr [end];\n  gap: 6px;\n}\n.hotel {\n  grid-column: sat / end;\n  background: #16205e;\n}\n.hike {\n  grid-column: sat / sun;\n  background: #4f7a5a;\n}\n.beach {\n  grid-column: sun / end;\n  background: #3451c6;\n}\n.plan p {\n  margin: 0;\n  padding: 6px 10px;\n  color: #fff;\n}`,
    see: ['grid-template-columns', 'grid-column', 'grid-template-areas', 'vs-grid-areas-lines', 'idea-full-bleed', 'grid-full-row'],
    kw: '그리드 라인 이름 줄 이름 대괄호 named lines full-start 선 번호 대신 이름 시간표 일정표 배치',
  },
  {
    id: 'grid-full-row', name: 'grid-column: 1 / -1', ko: '한 줄 통째로 차지', cat: 'grid', lv: 2, kind: 'val',
    easy: '첫 선부터 마지막 선까지, 그리드의 한 줄을 통째로 차지해요. 사진 목록 사이에 넣는 날짜 제목이나 알림 띠에 써요.',
    pro: '-1 은 뒤에서 세어 첫째 선이라, 열이 몇 개든 끝까지 닿아요. auto-fill 로 열의 수가 화면마다 달라져도 고칠 것이 없어요. 앞줄에 빈칸이 남아 있어도 새 줄에서 시작하고, 그 빈칸은 그대로 비어 있어요. 뒤의 것으로 메우려면 부모에 grid-auto-flow: dense 를 줘요. 세는 것은 grid-template-columns 로 나눈 열까지이고, 넘쳐서 저절로 생긴 열은 안 세요.',
    tips: ['위아래를 다 차지하는 grid-row: 1 / -1 은 grid-template-rows 로 줄을 나눠 둔 때만 들어요. 안 나눴으면 한 줄만 차지해요.', '열이 셋이라고 span 3 으로 적으면, 휴대폰에서 두 열로 줄일 때 없던 열이 생겨 칸의 너비가 어그러져요.'],
    demo: {
      html: '<div class="two"><div><small>세 열</small><div class="grid three"><i></i><i></i><b class="box">둘째 날</b><i></i><i></i><i></i></div></div><div><small>네 열</small><div class="grid four"><i></i><i></i><i></i><b class="box">둘째 날</b><i></i><i></i></div></div></div>',
      css: '.two { display: flex; gap: 14px; }\nsmall { color: #555; font-size: 13px; }\n.grid { display: grid; gap: 4px; }\n.three { grid-template-columns: repeat(3, 30px); }\n.four { grid-template-columns: repeat(4, 30px); }\n.grid i { height: 30px; background: #9aa5e8; }\n.box { background: #b3400a; color: #fff; font-size: 13px; line-height: 26px; }',
      prop: 'grid-column', vals: [['1 / -1', '세 열이든 네 열이든 끝까지 닿아요'], ['span 3', '네 열에서는 한 칸이 모자라요'], ['auto', '앞줄의 빈칸에 들어가 한 칸만 차지해요 (초깃값)']],
    },
    see: ['grid-column', 'grid-span', 'grid-template-columns', 'grid-dense', 'column-span-all', 'idea-full-bleed'],
    kw: '그리드 전체 너비 한 줄 다 차지 끝까지 늘리기 가로 전체 1 / -1 뜻 마지막 선 제목 줄 전체',
  },
  {
    id: 'grid-flow-column', name: 'grid-auto-flow: column', ko: '위에서 아래로 채우기', cat: 'grid', lv: 3, kind: 'val',
    easy: '그리드의 칸을 옆으로가 아니라 아래로 먼저 채워요. 한 열이 다 차면 옆 열로 넘어가서, 순위나 목차를 두 열로 나눌 때 읽기 쉬워요.',
    pro: 'grid-template-rows 로 줄의 수를 정해 두어야 그만큼 채우고 옆으로 넘어가요. 안 정하면 줄이 하나뿐이라 모두 옆으로 나란히 놓여요. 열이 모자라면 저절로 생기고, 그 너비는 grid-auto-columns 가 정해요. 목록이 늘면 줄의 수도 고쳐야 하니, 몇 개일지 모르는 글 목록에는 columns: 2 가 나아요.',
    tips: ['grid-auto-columns: 1fr 과 함께 쓰면 단추가 셋이든 다섯이든 한 줄에 똑같은 너비로 놓여요. 화면 아래 탭 줄에 좋아요.', '옆으로 굴리는 사진 줄은 grid-auto-columns: 120px 과 overflow-x: auto 를 더해서 만들어요.'],
    demo: {
      html: '<div class="box"><b>1 제주</b><b>2 부산</b><b>3 강릉</b><b>4 전주</b><b>5 여수</b><b>6 속초</b></div>',
      css: `.box { width: 208px; padding: 8px; ${FRAME} text-align: left; }\n.box b { padding: 6px 14px; background: #3451c6; color: #fff; }\n.box b:nth-child(n + 4) { background: #ffd65a; color: #16205e; }`,
      base: 'display: grid; grid-template-rows: repeat(3, auto); grid-template-columns: 1fr 1fr; gap: 6px', prop: 'grid-auto-flow', vals: [['column', '1 2 3 이 왼쪽 열에, 4 5 6 이 오른쪽 열에'], ['row', '1 다음에 옆으로 2, 아랫줄로 가서 3 (초깃값)']],
    },
    see: ['grid-auto-flow', 'grid-auto-columns', 'grid-template-rows', 'grid-dense', 'vs-columns-grid', 'make-tab-bar'],
    kw: '세로로 채우기 세로 순서 위에서 아래 순서 두 줄 목록 그리드 방향 바꾸기 순위표 목차 2열 세로 먼저',
  },
  {
    id: 'grid-auto-rows-min', name: 'grid-auto-rows: minmax(52px, auto)', ko: '줄마다 최소 높이', cat: 'grid', lv: 3, kind: 'val',
    easy: '저절로 생기는 줄의 높이를 적어도 52픽셀로 하고, 글이 길면 그만큼 늘어나게 해요. 글이 짧은 줄도 납작해지지 않아요.',
    pro: '앞의 값은 가장 낮을 때의 높이이고, 뒤의 auto 는 내용만큼 늘어나도 된다는 뜻이에요. 한 줄에 놓인 칸은 가장 긴 칸에 맞춰 함께 높아지고, 다른 줄은 따로 셈해요. 52px 이라고만 적으면 긴 글이 칸을 넘쳐 아랫줄과 겹쳐요. grid-template-rows 로 정해 둔 줄에는 안 들고, 그 뒤에 새로 생긴 줄에만 들어요.',
    tips: ['모든 줄을 가장 높은 줄에 맞추고 싶으면 grid-auto-rows: 1fr 로 적어요.', '큰 칸과 작은 칸을 섞을 때는 이 값을 한 칸의 높이로 삼고, 큰 칸에 grid-row: span 2 를 줘요.'],
    demo: {
      html: '<div class="box"><p>낮부터 눈이 오고 밤에는 길이 얼어요</p><p>맑음</p><p>흐림</p><p>바람</p></div>',
      css: `.box { width: 208px; padding: 6px; ${FRAME} text-align: left; word-break: keep-all; }\n.box p { margin: 0; padding: 5px 10px; background: #3451c6; color: #fff; line-height: 1.5; }\n.box p:first-child { background: #b3400a; }`,
      base: 'display: grid; grid-template-columns: 1fr 1fr; gap: 6px', prop: 'grid-auto-rows', vals: [['minmax(52px, auto)', '긴 글의 줄은 늘어나고, 짧은 줄도 52픽셀은 돼요'], ['52px', '긴 글의 끝이 아랫칸 밑에 깔려 안 보여요'], ['auto', '짧은 줄이 글 높이만큼 납작해요 (초깃값)'], ['1fr', '두 줄이 가장 높은 줄에 맞춰 똑같아요']],
    },
    see: ['grid-auto-columns', 'fn-minmax', 'grid-template-rows', 'vs-template-auto-rows', 'idea-equal-height', 'make-bento'],
    kw: '그리드 줄 높이 최소 높이 행 높이 카드 높이 맞추기 글 넘침 grid-auto-rows 200px 벤토 줄 높이',
  },
  {
    id: 'place-center', name: 'place-items: center', ko: '칸 한가운데에', cat: 'grid', lv: 2, kind: 'val',
    easy: '칸 안의 것을 가로세로 한가운데에 놓아요. display: grid 와 함께 두 줄이면 끝나서, 사진 위의 재생 단추나 빈 화면의 안내 글에 써요.',
    pro: '세로를 맡는 align-items 와 가로를 맡는 justify-items 를 한 번에 center 로 적은 거예요. 칸을 꽉 채우던 것은 제 내용만큼 줄어서 가운데로 가요. 여럿이면 저마다 제 칸의 가운데에 놓이고, 한 덩어리로 모이지는 않아요. 덩어리째 모으려면 place-content: center 를 써요. 플렉스에서는 세로만 가운데로 가요.',
    tips: ['여러 줄인 글은 상자만 가운데로 가고 줄은 왼쪽에서 시작해요. text-align: center 도 함께 줘요.', '화면 한가운데에 두려면 상자에 min-height: 100svh 를 줘요. 높이가 없으면 가로만 움직인 것처럼 보여요.'],
    demo: {
      html: '<div class="box"><b></b></div>',
      css: `.box { width: 206px; height: 128px; border-radius: 12px; background: url("${PIC}") center / cover; }\n.box b { width: 54px; height: 54px; border-radius: 50%; background: #b3400a; }\n.box b::before { content: ''; display: block; margin: 15px 0 0 20px; border: 12px solid transparent; border-left: 19px solid #fff; border-right: 0; }`,
      base: 'display: grid', prop: 'place-items', vals: [['center', '재생 단추가 사진 한가운데에'], ['center start', '세로는 가운데, 가로는 왼쪽 끝에'], ['end', '세로도 가로도 끝이라 오른쪽 아래에'], ['start', '왼쪽 위에. 크기를 정한 것은 안 적었을 때도 여기예요']],
    },
    see: ['place-items', 'idea-center', 'vs-center-ways', 'vs-place-items-content', 'place-content', 'make-centered-card'],
    kw: '정중앙 가운데 정렬 제일 쉬운 방법 가로 세로 가운데 재생 버튼 가운데 완전 가운데 한가운데 그리드 센터',
  },
  {
    id: 'justify-self-end', name: 'justify-self: end', ko: '칸의 오른쪽 끝에', cat: 'grid', lv: 2, kind: 'val',
    easy: '그리드 칸 안에서 이것 하나만 오른쪽 끝에 붙여요. 이름과 금액을 나란히 적은 목록에서 금액만 오른쪽으로 보낼 때 써요.',
    pro: '그리드의 아이템은 칸을 꽉 채우고 있다가, 이 값을 받으면 제 내용만큼 줄어 글이 끝나는 쪽에 붙어요. 그래서 배경색도 글만큼만 칠해져요. 칸은 꽉 채운 채 글자만 오른쪽으로 보내려면 text-align: right 를 써요. 플렉스의 아이템에는 안 들어요. 보통 블록에는 크롬 130, 사파리 27.3부터 들고 파이어폭스는 아직이에요.',
    tips: ['플렉스에서 하나만 오른쪽 끝으로 보내려면 margin-left: auto 를 줘요.', '모든 칸에 주려면 하나하나 적지 말고 부모에 justify-items: end 를 줘요.'],
    demo: {
      html: '<div class="list"><span>비행기</span><b class="box">84,000원</b><span>숙소</span><b class="box">120,000원</b><span>버스</span><b class="box">3,600원</b></div>',
      css: '.list { display: grid; grid-template-columns: 54px 150px; gap: 8px; padding: 4px; text-align: left; }\n.list span, .list b { padding: 3px 12px; line-height: 24px; }\n.list span { padding-left: 0; }\n.box { border-radius: 99px; background: #ffd65a; color: #16205e; }\n.list { background: repeating-linear-gradient(#f4f5ff 0 30px, #fff 30px 38px) 66px 4px / 150px 100% no-repeat; }',
      prop: 'justify-self', vals: [['end', '금액이 저마다 칸의 오른쪽 끝에 붙어요'], ['start', '왼쪽 끝에 붙고, 노란 바탕은 글만큼만'], ['center', '칸의 가운데로 와요'], ['stretch', '노란 바탕이 칸을 꽉 채워요. 안 적었을 때도 이래요']],
    },
    see: ['justify-self', 'justify-items', 'text-right', 'margin-left-auto', 'self-end', 'place-self'],
    kw: '그리드 오른쪽 정렬 하나만 오른쪽 금액 오른쪽 끝 정렬 칸 끝에 붙이기 가격 우측 저스티파이 셀프',
  },
] satisfies CssEntry[]

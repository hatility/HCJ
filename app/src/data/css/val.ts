// 값 하나씩 · 놓기: display · position · overflow · 플렉스의 값. name 은 '속성: 값' 이고, 무대의 첫 값이 그 값이에요
import type { CssEntry } from '../../types'
import { PIC, PIC2 } from '../stage'

// 좁은 창 안에서 굴려 보는 목록 (.box 는 첫 묶음의 제목)
const DAYS = '<div class="win"><div class="box">12월 24일</div><p>09:00 김포 출발</p><p>10:20 제주 도착</p><p>12:00 점심</p><p>14:00 바닷길 걷기</p><p>18:00 저녁</p></div>'
const DAYS_CSS = '.win { width: 210px; height: 130px; overflow: auto; background: #eef0ff; text-align: left; }\n.box { padding: 6px 12px; background: #3451c6; color: #fff; font-weight: 700; }\n.win p { margin: 0; padding: 7px 12px; }'
// 글줄이 든 점선 칸. 안의 .box 가 글 사이에 어떻게 놓이는지 보여 줘요
const LINE = '.line { width: 200px; margin: 0; padding: 10px; background: #f4f5ff; outline: 1px dashed #9aa5e8; font-size: 16px; text-align: left; word-break: keep-all; }'
// 기준이 되는 점선 칸
const FRAME = 'outline: 1px dashed #9aa5e8; background: #f4f5ff;'
// 남는 자리를 보여 주는 빗금
const HATCH = 'repeating-linear-gradient(45deg, #dbe1ff 0 2px, #f4f5ff 2px 8px)'
// 배경으로 깔 사진. 제 크기(160 × 100)가 있고, 비율을 무시하면 함께 늘어나요
const PHOTO = PIC.replace('viewBox=', "width='160'%20height='100'%20preserveAspectRatio='none'%20viewBox=")
// 배경에 되풀이할 작은 그림 한 칸
const tile = (size: number, body: string) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">${body}</svg>`)
const SUN = tile(42, '<rect width="42" height="42" fill="#3451c6"/><circle cx="21" cy="21" r="11" fill="#ffd65a"/>')
const UMBRELLA = tile(44, '<rect width="44" height="44" rx="8" fill="#3451c6"/><path d="M8 24a14 14 0 0 1 28 0Z" fill="#fff"/><path d="M22 24v8a3 3 0 0 0 6 0" fill="none" stroke="#fff" stroke-width="3"/>')

export default [
  {
    id: 'position-sticky', name: 'position: sticky', ko: '굴리다 닿으면 붙기', cat: 'layout', lv: 2, kind: 'val',
    easy: '처음에는 제자리에 있다가, 굴려서 정한 자리에 닿으면 거기에 붙어 있어요. 목록의 날짜 제목에 많이 써요.',
    pro: 'top, bottom, left, right 가운데 하나는 꼭 적어야 붙어요. 붙어 있는 곳은 가장 가까운 스크롤 상자이고, 담고 있는 부모가 끝나면 부모와 함께 밀려 나가요. 자리는 그대로 차지해서 아래의 글이 튀어 오르지 않아요. z-index 를 적지 않아도 쌓임 맥락을 만들어요.',
    tips: ['안 붙으면 top 을 적었는지, 부모의 키가 자기 키와 같지는 않은지 봐요. 움직일 자리가 없으면 붙지 않아요.', '조상 가운데 overflow: hidden 이 있으면 그 상자에 붙으려고 해서 안 듣는 것처럼 보여요. overflow: clip 으로 바꿔요.'],
    demo: { html: DAYS, css: DAYS_CSS, base: 'top: 0', prop: 'position', vals: [['sticky', '굴리면 제목이 위에 붙어 있기'], ['static', '글과 함께 올라가 버리기 (초깃값)']] },
    see: ['position', 'position-fixed', 'inset', 'overflow-clip', 'z-index', 'idea-stacking-context', 'make-btn-top', 'js:make-hide-header'],
    kw: '스티키 고정 헤더 상단 고정 따라오는 메뉴 안붙음 안먹힘 sticky',
  },
  {
    id: 'justify-center', name: 'justify-content: center', ko: '가로 가운데로', cat: 'flex', lv: 2, kind: 'val',
    easy: '플렉스 상자 안의 것들을 늘어선 방향의 가운데로 모아요. 가로로 늘어섰으면 가로 가운데예요.',
    pro: '남는 자리를 반으로 나눠 앞뒤에 둬요. flex-direction 이 column 이면 세로 가운데가 돼요. 안의 것이 상자보다 크면 양쪽으로 똑같이 넘치는데, 크롬과 파이어폭스에서는 앞쪽으로 넘친 부분을 굴려서 볼 수 없어요. 그럴 때는 safe center 라고 적으면 앞쪽에 맞춰 줘요.',
    tips: ['가로와 세로를 모두 가운데로 보내려면 align-items: center 를 같이 적어요.', '하나뿐인 것을 가운데로 보낼 때는 아이템에 margin: auto 를 줘도 돼요.'],
    demo: { on: 'row', base: 'display: flex', prop: 'justify-content', vals: [['center', '가운데로 모으기'], ['flex-start', '앞으로 모으기'], ['flex-end', '뒤로 모으기']] },
    see: ['justify-content', 'align-center', 'margin-auto', 'justify-space-between', 'idea-center', 'justify-safe-center'],
    kw: '가운데 정렬 중앙 정렬 수평 센터 플렉스 가운데',
  },
  // ─── 놓는 방식 ───
  {
    id: 'display-none', name: 'display: none', ko: '자리까지 없애기', cat: 'layout', lv: 2, kind: 'val',
    easy: '요소를 화면에서 통째로 빼요. 차지하던 자리도 없어져서 뒤에 있던 것이 당겨져 와요. 평소에는 감춰 두는 메뉴나 안내에 써요.',
    pro: '상자를 아예 만들지 않아서 크기를 재면 0 이고, 눌리지도 초점을 받지도 않아요. 화면 낭독기도 읽지 않아요. 안의 자식도 모두 사라지고, 자식에 display: block 을 줘도 되살아나지 않아요. HTML 에는 그대로 있어서 자바스크립트로 찾을 수 있고, 폼 안의 입력 칸이면 적힌 값도 함께 보내져요. hidden 속성을 단 요소도 브라우저가 이 값으로 감춰요.',
    tips: ['다시 보일 때 block 을 주면 flex 였던 상자가 흐트러져요. 감추는 클래스를 따로 두고 그것을 떼요.', 'img 를 감춰도 그림 파일은 그대로 받아 와요. 보일 때 받으려면 loading="lazy" 를 같이 줘요.', '서서히 사라지게 하려면 transition 에 display 0.3s allow-discrete 를 넣어요. 파이어폭스에서는 아직 바로 사라져요.'],
    demo: {
      html: '<small>원래</small><div class="row"><b>서울</b><b>부산</b><b>제주</b></div><small>지금</small><div class="row"><b>서울</b><b class="box">부산</b><b>제주</b></div>',
      css: `small { display: block; color: #555; font-size: 13px; text-align: left; }\n.row { display: flex; gap: 6px; width: 204px; padding: 6px; ${FRAME} }\n.row b { width: 64px; padding: 6px 0; border-radius: 6px; background: #3451c6; color: #fff; }\n.row b:nth-child(2) { background: #b3400a; }\n.row b:nth-child(3) { background: #4f7a5a; }`,
      prop: 'display', vals: [['none', '부산이 빠지고, 제주가 그 자리로 당겨져 와요'], ['block', '다시 보여요. 자리도 돌아와요']],
    },
    see: ['display', 'visibility-hidden', 'vs-hide', 'idea-hide', 'transition-behavior', 'html:attr-hidden'],
    kw: 'none 숨기기 감추기 사라지게 안보이게 없애기 디스플레이논 hide 토글 자리 없이',
  },
  {
    id: 'display-block', name: 'display: block', ko: '한 줄을 통째로', cat: 'layout', lv: 2, kind: 'val',
    easy: '요소가 줄 하나를 통째로 차지해요. 앞뒤의 글은 위와 아래로 밀려나요. 링크를 넓게 눌리게 하거나 그림을 한 줄에 따로 둘 때 써요.',
    pro: 'width 를 정하지 않으면 담고 있는 상자의 너비를 다 채우고, width 와 height, 위아래 margin 이 모두 들어요. width 를 좁게 줘도 남는 옆자리에 다른 글이 올라오지 않아요. div, p, h1, ul 에는 브라우저가 이미 이 값을 줘요. float 나 position: absolute 를 준 요소는 inline 이라고 적어도 block 으로 계산돼요.',
    tips: ['목록 속 a 를 block 으로 바꾸면 글자만이 아니라 줄 전체가 눌려요.', '그림 아래에 생기는 작은 틈은 img 가 글자처럼 놓여서예요. block 을 주면 없어져요.', '가운데에 두려면 width 도 같이 정해요. 줄을 꽉 채우고 있으면 margin 을 auto 로 줘도 옮길 자리가 없어요.'],
    demo: {
      html: '<p class="line">이번 여행은 <span class="box">제주</span> 로 떠나요.</p>',
      css: `${LINE}\n.box { padding: 5px 10px; background: #3451c6; color: #fff; font-weight: 700; }`,
      prop: 'display', vals: [['block', '앞뒤의 글을 밀어내고 한 줄을 통째로'], ['inline', '글자처럼 글 사이에 (span 의 기본)']],
    },
    see: ['display', 'display-inline', 'display-inline-block', 'vs-block-inline', 'width', 'margin-auto'],
    kw: '블록 요소 한줄 차지 줄 전체 꽉차게 너비 먹게 링크 전체 클릭 그림 아래 틈 디스플레이블록',
  },
  {
    id: 'display-inline', name: 'display: inline', ko: '글자처럼 이어 놓기', cat: 'layout', lv: 2, kind: 'val',
    easy: '요소를 글자처럼 글줄에 이어 놓아요. 길면 낱말이 넘어가듯 다음 줄로 나뉘어요. 글의 한 부분만 칠하거나 굵게 할 때 알맞아요.',
    pro: '크기가 글자에서 나오기 때문에 width 와 height, 위아래 margin 이 듣지 않아요. 왼쪽과 오른쪽의 margin, padding, border 는 옆 글자를 밀어내요. 위아래 padding 과 border 는 그려지기만 하고 줄 사이를 벌리지 않아서 윗줄과 겹칠 수 있어요. 두 줄에 걸치면 상자도 잘려서 테두리의 왼쪽은 첫 줄에만, 오른쪽은 끝 줄에만 그려져요. img 처럼 제 크기가 있는 요소는 이 값이어도 너비와 높이가 들어요.',
    tips: ['형광펜을 친 줄끼리 붙어 보이면 margin 대신 line-height 를 키워요.', '줄마다 모서리를 둥글게 닫고 싶으면 box-decoration-break: clone 을 더해요. 사파리에는 -webkit- 을 붙여서도 적어요.', '바탕색의 높이는 줄 높이가 아니라 글꼴이 정해요. 글꼴을 바꾸면 칠해지는 높이도 달라져요.'],
    demo: {
      html: '<p class="line">제주는 아침에 흐리다가 <span class="box">낮부터 맑아져서 바닷길을 걷기 좋아요.</span> 저녁에는 겉옷을 챙겨요.</p>',
      css: `${LINE}\n.box { background: #ffd65a; }`, base: 'width: 110px; height: 80px',
      prop: 'display', vals: [['inline', '글자처럼 이어져서, 적어 둔 너비와 높이가 듣지 않아요'], ['inline-block', '한 덩어리가 되어 너비와 높이가 들어요'], ['block', '크기도 듣고 줄도 따로 차지해요']],
    },
    see: ['display', 'display-inline-block', 'vs-block-inline', 'box-decoration-break', 'line-height', 'html:span'],
    kw: '인라인 너비안먹힘 높이안먹힘 width 안됨 글 중간 형광펜 span 줄 안에 글자처럼',
  },
  {
    id: 'display-inline-block', name: 'display: inline-block', ko: '글줄 속의 상자', cat: 'layout', lv: 2, kind: 'val',
    easy: '글자처럼 글줄 안에 놓이면서 너비와 높이도 들어요. 글 사이에 숫자 칸이나 꼬리표를 끼워 넣을 때 써요.',
    pro: '바깥에서는 글자 하나처럼, 안에서는 블록처럼 다뤄요. 그래서 width, height, 위아래 margin 이 모두 듣고, 키가 크면 그 줄도 함께 높아져요. 안의 글이 길어도 두 줄에 나뉘어 걸치지 않고 상자째 다음 줄로 넘어가요. 너비를 안 정하면 내용만큼만 넓어져요. 안에 든 마지막 줄의 글자 밑선을 둘레 글자의 밑선에 맞춰 앉아요.',
    tips: ['나란히 놓으면 사이에 작은 틈이 생겨요. HTML 의 줄바꿈이 빈칸 하나로 보이는 것이에요.', '그 틈을 마음대로 정하려면 부모를 flex 로 바꾸고 gap 을 줘요.', '글이 든 상자와 빈 상자가 어긋나 보이면 vertical-align: top 이나 middle 을 줘요.'],
    demo: {
      html: '<p class="line">12월 <b class="box">24</b> <b class="box">25</b> <b class="box">26</b> 일, 제주에서 지내요.</p>',
      css: `${LINE}\n.box { box-sizing: border-box; padding-top: 7px; border-radius: 8px; background: #3451c6; color: #fff; text-align: center; }`, base: 'width: 40px; height: 40px',
      prop: 'display', vals: [['inline-block', '글줄 안에 놓이고 40픽셀 네모도 돼요'], ['inline', '글줄 안에 놓이지만 글자만큼만 칠해져요'], ['block', '네모가 되지만 한 줄에 하나씩 놓여요']],
    },
    see: ['display', 'display-inline', 'display-inline-flex', 'vertical-align', 'vs-block-inline', 'gap'],
    kw: '인라인블록 나란히 놓기 사이 틈 생김 공백 제거 4px 줄 안에 크기 숫자 칸',
  },
  {
    id: 'display-flex', name: 'display: flex', ko: '자식을 한 줄로 놓기', cat: 'layout', lv: 2, kind: 'val',
    easy: '바로 안의 자식들을 한 줄로 나란히 놓아요. 사진 옆에 글, 글 옆에 단추처럼 옆으로 늘어놓는 일은 거의 이것으로 해요.',
    pro: '이 값을 준 상자가 플렉스 컨테이너, 바로 아래 자식이 플렉스 아이템이에요. 손자에게는 미치지 않아요. 아이템은 span 이어도 블록처럼 바뀌어서 너비와 높이가 듣고, float 와 vertical-align 은 듣지 않아요. 태그 없이 적은 글도 아이템 하나가 돼요. 따로 정하지 않으면 줄을 바꾸지 않아서, 자리가 모자라면 서로 줄어들다가 넘쳐요.',
    tips: ['아무 일도 안 일어나면 자식에게 적은 것은 아닌지 봐요. 늘어놓을 것들을 감싼 쪽에 적어요.', '글과 링크가 섞인 p 에 주면 글이 토막마다 따로 놓여요. 글은 span 하나로 묶고 나서 줘요.', '좁은 화면에서 답답하면 미디어 쿼리 안에서 flex-direction: column 을 줘서 위아래로 쌓아요.'],
    demo: {
      html: `<div class="box"><img src="${PIC}" alt=""><p><b>제주</b><br>맑음 18도</p><button>보기</button></div>`,
      css: `.box { width: 204px; padding: 8px; ${FRAME} text-align: left; }\n.box img { display: block; width: 76px; }\n.box p { margin: 0; }\n.box button { padding: 5px 10px; border: 0; background: #3451c6; color: #fff; font: inherit; }`, base: 'gap: 8px; align-items: center',
      prop: 'display', vals: [['flex', '사진, 글, 단추를 한 줄로'], ['block', '위에서 아래로 쌓기 (div 의 기본)'], ['grid', '열을 나누지 않으면 이것도 쌓여요']],
    },
    see: ['display', 'flex-direction', 'justify-content', 'align-items', 'gap', 'vs-flex-grid'],
    kw: '플렉스박스 옆으로 놓기 나란히 가로 배치 한줄로 메뉴 가로로 flexbox 안먹힘',
  },
  {
    id: 'display-inline-flex', name: 'display: inline-flex', ko: '글자처럼 놓는 플렉스', cat: 'layout', lv: 2, kind: 'val',
    easy: '겉은 글자처럼 글줄 안에 놓이고, 속은 플렉스로 나란히 놓여요. 그림과 글이 함께 든 꼬리표나 단추에 알맞아요.',
    pro: '바깥 놓임은 inline, 안쪽 놓임은 flex 예요. flex 는 한 줄을 통째로 차지하지만 이 값은 내용만큼만 넓어지고, 앞뒤의 글과 한 줄에 놓여요. 안에서는 gap, align-items, justify-content 가 똑같이 들어요. 글줄에는 첫 아이템의 글자 밑선을 맞춰 앉는데, 첫 아이템이 글자 없는 그림이면 그림의 아래 끝이 밑선이 돼요.',
    tips: ['그림이 앞에 있어 꼬리표가 조금 떠 보이면 vertical-align: middle 을 줘요.', '너비를 꽉 채우는 단추가 필요해지면 flex 로 바꿔요. 안의 놓임은 그대로예요.'],
    demo: {
      html: '<div class="line"><div>내일은 <span class="box"><i class="sun"></i>맑음 18도</span></div><div>모레는 <span class="box"><i class="rain"></i>비 12도</span></div></div>',
      css: `${LINE}\n.box { margin: 4px 0; padding: 4px 12px; border-radius: 99px; background: #3451c6; color: #fff; vertical-align: middle; }\n.sun, .rain { width: 14px; height: 14px; border-radius: 50%; background: #ffd65a; }\n.rain { border-top-left-radius: 0; background: #bfd7ff; rotate: 45deg; }`, base: 'align-items: center; gap: 6px',
      prop: 'display', vals: [['inline-flex', '글줄 안에서 그림과 글을 나란히'], ['flex', '꼬리표가 한 줄을 통째로 차지해요'], ['inline', '속까지 글자처럼 놓여서, 크기를 준 그림이 안 보여요']],
    },
    see: ['display', 'display-flex', 'display-inline-block', 'display-inline-grid', 'vertical-align', 'make-btn-icon', 'display-two-keyword'],
    kw: '인라인플렉스 아이콘 버튼 아이콘과 글자 나란히 배지 칩 태그 내용만큼 너비 단추 안 정렬',
  },
  {
    id: 'display-grid', name: 'display: grid', ko: '바둑판 칸에 놓기', cat: 'layout', lv: 2, kind: 'val',
    easy: '상자 안을 줄과 열로 나눈 바둑판으로 만들고, 자식을 칸마다 하나씩 넣어요. 달력, 사진첩, 화면의 큰 틀을 짤 때 써요.',
    pro: '이것만 적으면 열이 하나라서 block 과 거의 같아 보여요. grid-template-columns 로 열을 나눠야 바둑판이 돼요. 자식은 HTML 차례대로 첫 줄 왼쪽 칸부터 들어가고, 모자라는 줄은 저절로 생겨요. 플렉스는 줄마다 따로 너비를 나누지만, 그리드는 모든 줄이 같은 열을 함께 써서 위아래 칸이 늘 맞아요.',
    tips: ['적었는데 그대로 쌓여 있으면 grid-template-columns 가 빠졌는지 봐요.', '개발자 도구에서 태그 옆의 grid 표시를 누르면 안 보이던 선과 번호가 화면에 그려져요.', '한 칸을 비우려고 빈 div 를 넣지 않아요. 다음 자식에 grid-column 을 적어 건너뛰게 해요.'],
    demo: {
      html: '<div class="box"><b>1월</b><b>2월</b><b>3월</b><b>4월</b><b>5월</b><b>6월</b><b>7월</b><b>8월</b><b>9월</b><b>10월</b><b>11월</b><b>12월</b></div>',
      css: `.box { width: 208px; min-height: 120px; padding: 6px; ${FRAME} }\n.box b { display: block; align-content: center; border-radius: 4px; background: #3451c6; color: #fff; font-size: 12px; line-height: 16px; }`, base: 'grid-template-columns: repeat(4, 1fr); gap: 5px',
      prop: 'display', vals: [['grid', '열 넷으로 나눈 바둑판에 차례대로'], ['block', '적어 둔 열이 듣지 않고 위아래로 쌓여요']],
    },
    see: ['display', 'grid-template-columns', 'grid-span', 'gap', 'vs-flex-grid', 'make-gallery'],
    kw: '그리드 그리드레이아웃 바둑판 격자 배치 여러 열 칸 나누기 사진첩 달력 만들기 표처럼 grid 안먹힘',
  },
  {
    id: 'display-inline-grid', name: 'display: inline-grid', ko: '글자처럼 놓는 그리드', cat: 'layout', lv: 3, kind: 'val',
    easy: '겉은 글자처럼 글줄 안에 놓이고, 속은 바둑판으로 나뉘어요. 글 옆에 작은 좌석표를 붙이거나 동그라미 속에 숫자를 둘 때 써요.',
    pro: '너비를 정하지 않으면 열을 더한 만큼만 넓어져요. 나눌 자리가 따로 없으니 1fr 로 나눈 열은 가장 넓은 칸에 맞춰 똑같아져요. grid-template-columns, gap, place-items 는 grid 와 똑같이 들어요. 글줄에는 첫 줄 칸의 글자 밑선을 맞춰 앉아서, 줄이 여럿이면 글줄 아래로 길게 늘어져요.',
    tips: ['동그라미 속 숫자는 너비와 높이를 정하고 place-items: center 를 더하면 한가운데에 놓여요.', '바둑판의 가운데를 글줄에 맞추려면 vertical-align: middle 을 줘요.'],
    demo: {
      html: '<p class="line">내 자리 <span class="box"><i>1A</i><i>1B</i><i>1C</i><i>2A</i><i class="me">2B</i><i>2C</i></span> 가운데</p>',
      css: `${LINE}\n.box { padding: 4px; background: #dbe1ff; vertical-align: middle; }\n.box i { padding: 2px 5px; background: #3451c6; color: #fff; font-size: 12px; font-style: normal; text-align: center; }\n.box .me { background: #b3400a; }`, base: 'grid-template-columns: repeat(3, 1fr); gap: 3px',
      prop: 'display', vals: [['inline-grid', '글줄 안에 놓인 작은 바둑판'], ['grid', '바둑판이 한 줄을 통째로 차지해요'], ['inline-block', '글줄 안에 있지만 속은 한 줄로 이어져요']],
    },
    see: ['display', 'display-grid', 'display-inline-flex', 'place-items', 'vertical-align', 'grid-template-columns'],
    kw: '인라인그리드 동그라미 숫자 번호 가운데 원 안에 글자 작은 표 글 옆 좌석표',
  },
  {
    id: 'display-contents', name: 'display: contents', ko: '상자만 없애기', cat: 'layout', lv: 3, kind: 'val',
    easy: '자기 상자는 없애고 안의 자식만 남겨요. 자식들은 한 겹 바깥 상자에 바로 든 것처럼 놓여요. 묶느라 넣은 태그가 배치를 막을 때 써요.',
    pro: '배경, 테두리, padding 처럼 자기 상자에 그리던 것은 모두 사라지고, 글자색처럼 물려주는 값은 그대로 자식에게 가요. 바깥이 플렉스나 그리드면 자식이 하나하나 아이템이 돼요. HTML 은 그대로라서 선택자와 이벤트도 그대로 들어요. img, input, select 처럼 브라우저가 속을 그리는 요소에 주면 표준에서는 none 처럼 사라져요.',
    tips: ['button 이나 a 에 주면 키보드로 초점을 옮길 수 없어요. 뜻 없는 div 에만 써요.', '옛 브라우저에서는 ul 이나 table 에 주면 목록, 표라는 뜻이 낭독기에 전해지지 않았어요.', '카드 안쪽 줄까지 맞추려는 것이라면 상자를 남겨 두는 subgrid 도 살펴봐요.'],
    demo: {
      html: '<div class="row"><b>서울</b><div class="group"><b>부산</b><b>제주</b></div><b>강릉</b></div><div class="row"><b>서울</b><div class="group box"><b>부산</b><b>제주</b></div><b>강릉</b></div>',
      css: `.row { display: flex; gap: 6px; align-items: center; width: 204px; padding: 6px; ${FRAME} }\n.row + .row { margin-top: 8px; }\n.row > *, .group > * { flex: 1; }\n.row b { display: block; padding: 3px 0; outline: 1px solid #fff; background: #3451c6; color: #fff; }\n.group { padding: 6px; border: 2px dashed #b3400a; background: #ffd65a; }`,
      prop: 'display', vals: [['contents', '아랫줄의 노란 상자가 사라지고, 넷이 나란히 놓여요'], ['block', '노란 상자가 둘을 묶고 있어요 (div 의 기본)'], ['none', '안의 것까지 모두 사라져요']],
    },
    see: ['display', 'display-none', 'subgrid', 'display-grid', 'idea-box-model', 'html:div'],
    kw: '콘텐츠 껍데기 없애기 감싼 div 무시 부모 건너뛰기 손자 배치 wrapper 제거 묶음 풀기',
  },
  {
    id: 'display-flow-root', name: 'display: flow-root', ko: '띄운 것까지 감싸기', cat: 'layout', lv: 3, kind: 'val',
    easy: '안에 띄운(float) 그림을 상자가 끝까지 감싸게 해요. 그림이 글보다 길어서 상자 밖으로 삐져나올 때 이 한 줄이면 돼요.',
    pro: 'block 과 같은 상자인데 새 블록 서식 맥락(BFC)을 하나 만들어요. 그래서 안에 띄운 것이 높이에 들어가고, 자식의 위아래 margin 이 밖으로 새지 않아요. 바깥에 띄운 것과도 겹치지 않고 비켜서요. 예전에는 overflow: hidden 이나 clearfix 로 했지만, 이 값은 넘친 것을 자르지 않고 빈 요소도 필요 없어요.',
    tips: ['첫 자식의 margin-top 때문에 상자째 아래로 밀려 내려올 때도 이 값으로 고쳐요.', '플렉스나 그리드로 바꿀 상자라면 필요 없어요. 그 안에서는 float 가 듣지 않아요.'],
    demo: {
      html: `<div class="two"><div><div class="card"><img src="${PIC2}" alt=""><b>제주</b><br>밤 산책</div></div><div><div class="card box"><img src="${PIC2}" alt=""><b>제주</b><br>밤 산책</div></div></div>`,
      css: '.two { display: flex; gap: 10px; height: 78px; }\n.card { width: 87px; padding: 5px; border: 3px solid #3451c6; background: #dbe1ff; text-align: left; font-size: 12px; }\n.card img { float: left; width: 42px; margin-right: 5px; }\n.card b { font-size: 14px; }',
      prop: 'display', vals: [['flow-root', '오른쪽 상자가 사진 끝까지 감싸요'], ['block', '사진이 상자 밖으로 삐져나와요 (왼쪽은 늘 block)']],
    },
    see: ['display', 'float', 'idea-bfc', 'idea-margin-collapse', 'clear', 'overflow-hidden'],
    kw: '플로우루트 float 감싸기 부모 높이 0 높이 안잡힘 clearfix 대신 클리어픽스 그림 삐져나옴',
  },
  {
    id: 'display-list-item', name: 'display: list-item', ko: '목록처럼 점 달기', cat: 'layout', lv: 3, kind: 'val',
    easy: 'li 가 아닌 요소에도 목록처럼 앞에 점을 달아요. li 의 display 를 바꿨다가 점이 사라졌을 때 되돌리는 값이기도 해요.',
    pro: '블록 상자를 만들고 그 앞에 표시(::marker)를 하나 더 붙여요. 표시의 모양은 list-style-type 이, 색과 크기는 ::marker 가 정해요. 점은 상자 바깥의 왼쪽에 놓여서 그만큼 빈 자리가 있어야 보여요. li 는 브라우저가 이 값을 주기 때문에, flex 나 block 으로 바꾸면 점과 번호가 없어져요. summary 앞의 세모도 이 값이 그려요. 사파리는 18.4 부터 그래요.',
    tips: ['li 안을 나란히 놓으면서 점도 남기려면 li 는 그대로 두고 안의 div 를 flex 로 해요.', '점만 붙고 목록이라는 뜻은 생기지 않아요. 목록이면 ul 과 li 로 적어요.', '점이 잘려 안 보이면 list-style-position: inside 로 상자 안에 넣어요.'],
    demo: {
      html: '<div class="wrap"><p class="box">우산</p><p class="box">충전기</p><p class="box">물병</p></div>',
      css: '.wrap { width: 150px; padding-left: 30px; text-align: left; font-size: 16px; }\n.box { margin: 0 0 6px; padding: 4px 12px; outline: 1px dashed #9aa5e8; background: #dbe1ff; color: #16205e; line-height: 26px; list-style: disc; }\n.box::marker { color: #b3400a; font-size: 1.4em; }',
      prop: 'display', vals: [['list-item', 'p 인데도 앞에 점이 생겨요'], ['block', '점이 없어요 (p 의 기본)'], ['flex', 'li 도 이렇게 바꾸면 점이 사라져요']],
    },
    see: ['display', 'list-style-type', 'marker', 'list-style-position', 'html:li', 'marker-none'],
    kw: '리스트아이템 점 찍기 불릿 글머리표 li 점 사라짐 번호 없어짐 마커 되살리기',
  },
  {
    id: 'display-table', name: 'display: table', ko: '표처럼 놓기', cat: 'layout', lv: 3, kind: 'val',
    easy: 'table 태그 없이도 줄과 칸을 표처럼 맞춰 놓아요. 표, 줄, 칸 노릇을 할 요소에 table, table-row, table-cell 을 나눠 적어요.',
    pro: '너비를 안 정하면 내용만큼만 넓어져요. 같은 열의 칸은 너비가, 같은 줄의 칸은 높이가 저절로 맞아요. table-cell 에서는 vertical-align: middle 로 세로 가운데를 맞추고, margin 은 듣지 않아서 사이를 border-spacing 으로 벌려요. 겹을 빠뜨려도 브라우저가 채워서, table-cell 만 적어도 둘레에 줄과 표가 저절로 생겨요.',
    tips: ['자료를 담은 표라면 table 태그로 적어요. 이 값으로는 제목 칸과 칸이 이어지는 뜻이 생기지 않아요.', '플렉스가 없던 때에 칸 높이를 맞추느라 많이 썼어요. 새로 짠다면 grid 가 편해요.'],
    html: `<div class="table">
  <div class="row head">
    <div>도시</div>
    <div>날씨</div>
    <div>기온</div>
  </div>
  <div class="row">
    <div>서울</div>
    <div>흐리고 눈</div>
    <div>-3도</div>
  </div>
  <div class="row">
    <div>제주</div>
    <div>맑음</div>
    <div>18도</div>
  </div>
</div>`,
    code: `.table {
  display: table;
  border-spacing: 4px;
}

.row { display: table-row; }

.row > div {
  display: table-cell;
  padding: 8px 14px;
  background: #dbe1ff;
}

.head > div {
  background: #3451c6;
  color: #fff;
  font-weight: 700;
}`,
    see: ['display', 'html:table', 'display-grid', 'border-spacing', 'vertical-align', 'table-layout'],
    kw: 'table-cell table-row 테이블셀 표 모양 div 로 표 칸 높이 맞추기 세로 가운데 옛날 배치',
  },
  {
    id: 'position-static', name: 'position: static', ko: '보통 흐름 그대로', cat: 'layout', lv: 2, kind: 'val',
    easy: 'position 을 적지 않았을 때의 값이에요. 요소가 HTML 차례대로 제자리에 놓이고, top 이나 left 를 적어도 움직이지 않아요.',
    pro: 'top, right, bottom, left, inset 이 듣지 않고, 안에 든 absolute 요소의 기준도 되지 않아요. z-index 도 듣지 않지만, 플렉스와 그리드의 아이템은 이 값이어도 z-index 가 들어요. 다른 규칙에서 준 relative 나 sticky 를 풀 때 말고는 직접 적을 일이 거의 없어요.',
    tips: ['top 이나 z-index 가 안 들으면 맨 먼저 position 을 안 적은 것은 아닌지 봐요.', '넓은 화면에서 sticky 로 붙인 옆 메뉴는 좁은 화면의 미디어 쿼리에서 이 값으로 풀어요.'],
    demo: {
      html: '<div class="wrap"><p>서울</p><div class="slot"><p class="box">부산</p></div><p>제주</p></div>',
      css: `.wrap { isolation: isolate; width: 190px; padding: 8px; ${FRAME} }\n.wrap p { width: 120px; margin: 0; padding: 2px 0; background: #3451c6; color: #fff; font-weight: 700; }\n.wrap .box { background: #b3400a; }\n.slot { position: relative; width: 120px; margin: 18px 0; }\n.slot::after { content: 'top, left'; position: absolute; z-index: -1; inset: 14px -66px -14px 66px; padding: 2px 6px 0 0; outline: 2px dashed #b3400a; color: #b3400a; font-size: 12px; text-align: right; }`, base: 'top: 14px; left: 66px',
      prop: 'position', vals: [['static', '적어 둔 top 과 left 가 듣지 않아요'], ['relative', '적은 만큼 점선 자리로 옮겨 가요']],
    },
    see: ['position', 'position-relative', 'top', 'z-index', 'idea-flow', 'vs-positions'],
    kw: '스태틱 초깃값 기본 위치 top 안먹힘 left 안됨 z-index 안먹힘 포지션 풀기 되돌리기',
  },
  {
    id: 'position-relative', name: 'position: relative', ko: '제자리에서 옮기기', cat: 'layout', lv: 2, kind: 'val',
    easy: '원래 자리는 비워 둔 채 보이는 곳만 조금 옮겨요. 옮길 것이 없어도, 안에 든 것의 자리를 이 상자에서 재게 하려고 많이 적어요.',
    pro: 'top 과 left 에 적은 만큼 제자리에서 밀려나고, 둘레의 요소는 꼼짝하지 않아요. 그래서 이웃과 겹칠 수 있고, 겹치면 보통 요소보다 위에 그려져요. 안쪽 absolute 요소는 이 상자의 테두리 안쪽을 기준으로 자리를 잡아요. z-index 를 숫자로 줄 때만 새 쌓임 맥락을 만들어요.',
    tips: ['사이를 띄우는 데는 쓰지 않아요. 옆의 것이 밀려나지 않으니 margin 이나 gap 을 써요.', '마우스를 올릴 때 살짝 뜨는 움직임에는 top 대신 translate 를 써요. 더 부드러워요.'],
    demo: {
      html: '<div class="wrap"><b>서울</b><div class="slot"><b class="box">부산<i></i></b></div><b>제주</b></div>',
      css: `.wrap { position: relative; display: flex; justify-content: center; gap: 8px; width: 204px; padding: 14px 6px 56px; ${FRAME} }\n.wrap b { display: block; width: 58px; padding: 8px 0; background: #3451c6; color: #fff; }\n.wrap .box { background: #b3400a; }\n.slot { outline: 2px dashed #b3400a; }\n.box i { position: absolute; top: -8px; right: -8px; width: 18px; height: 18px; border-radius: 50%; background: #ffd65a; }`, base: 'top: 40px; left: 14px',
      prop: 'position', vals: [['relative', '자리는 비워 두고 옮겨 가요. 안의 노란 점도 이 상자의 구석에 붙어요'], ['static', '제자리에 있어요. 노란 점은 기준을 잃고 바깥 점선 칸의 구석으로 가요']],
    },
    see: ['position', 'position-absolute', 'top', 'idea-containing-block', 'vs-translate-top', 'vs-positions'],
    kw: '렐러티브 상대 위치 조금 내리기 살짝 옮기기 부모 기준 잡기 자식 기준 겹치기 relative',
  },
  {
    id: 'position-absolute', name: 'position: absolute', ko: '기준 상자에 붙이기', cat: 'layout', lv: 2, kind: 'val',
    easy: '기준 상자 안의 정한 자리에 콕 집어 놓아요. 자리를 차지하지 않고 위에 겹쳐서, 사진 구석의 꼬리표나 닫기 단추에 써요.',
    pro: '기준은 position 이 static 이 아닌 가장 가까운 조상의 테두리 안쪽이에요. transform 이 있는 조상도 기준이 돼요. 그런 조상이 없으면 문서 맨 위의 첫 화면이 기준이에요. 부모의 높이에 들어가지 않고, 뒤의 요소가 그 자리로 올라와요. 너비는 내용만큼으로 줄지만 left 와 right 를 함께 적으면 그 사이를 채워요. 네 쪽을 모두 안 적으면 원래 있던 자리에 그대로 떠 있어요.',
    tips: ['어느 상자에 붙었는지 모르겠으면 콘솔에서 el.offsetParent 를 봐요. body 가 나오면 대개 기준이 될 조상이 없어서 첫 화면에 붙은 거예요.', '한가운데에 두려면 크기를 정하고 inset: 0 과 margin: auto 를 함께 적어요.', '화면의 큰 틀을 이것으로 짜면 글이 길어질 때 겹쳐요. 위에 얹는 작은 것에만 써요.'],
    demo: {
      html: `<div class="photo"><img src="${PIC}" alt=""><b class="box">맑음 18도</b><p>제주 바닷길</p></div>`,
      css: '.photo { position: relative; width: 160px; border: 1px solid #d5d9e0; background: #fff; text-align: left; }\n.photo img { display: block; width: 100%; }\n.photo p { margin: 0; padding: 3px 10px; }\n.box { padding: 3px 10px; border-radius: 99px; background: #b3400a; color: #fff; font-size: 12px; }', base: 'top: 8px; left: 8px',
      prop: 'position', vals: [['absolute', '사진 칸의 왼쪽 위 구석에 얹어요'], ['static', '사진 다음 줄에 자리를 차지하고 놓여요'], ['relative', '제 줄에서 아래와 오른쪽으로 8픽셀씩 밀려나요']],
    },
    see: ['position', 'position-relative', 'inset', 'z-index', 'idea-containing-block', 'make-badge'],
    kw: '앱솔루트 절대 위치 구석에 붙이기 오른쪽 위 사진 위에 글 배지 겹쳐 놓기 엉뚱한 곳',
  },
  {
    id: 'position-fixed', name: 'position: fixed', ko: '화면에 붙여 두기', cat: 'layout', lv: 2, kind: 'val',
    easy: '화면의 정한 자리에 붙어서 페이지를 굴려도 그대로 있어요. 맨 위로 가기 단추나 늘 보이는 머리말에 써요.',
    pro: '기준이 문서가 아니라 지금 보이는 화면(뷰포트)이에요. absolute 처럼 자리를 차지하지 않고, 너비도 내용만큼으로 줄어요. 조상에 transform, filter, perspective 같은 것이 있으면 화면 대신 그 조상에 붙어요. 여기 무대도 작은 화면에 transform 을 줘서 그 안에 가뒀어요. 늘 새 쌓임 맥락을 만들어요.',
    tips: ['머리말을 붙이면 본문의 첫 줄이 그 밑에 깔려요. 머리말의 높이만큼 본문에 padding-top 을 줘요.', '# 링크로 간 제목이 머리말에 가리면 html 에 scroll-padding-top 을 줘요.', '아이폰 아래쪽 막대에 단추가 걸리면 env(safe-area-inset-bottom) 만큼 더 띄워요.'],
    demo: {
      html: '<div class="phone"><div class="page"><h4>오늘의 날씨</h4><p>서울은 눈이 와요.</p><p>부산은 흐려요.</p><p>제주는 맑아요.</p><p>강릉은 바람이 세요.</p><p>전주는 비가 와요.</p><p>여수는 맑아요.</p><b class="box">지도 보기</b></div></div>',
      css: '.phone { width: 190px; height: 122px; overflow: hidden; border: 4px solid #1b1d22; border-radius: 16px; transform: translate(0); }\n.page { position: relative; height: 100%; overflow: auto; background: #eef0ff; text-align: left; }\n.page > * { margin: 0; padding: 3px 12px; }\n.page h4 { padding-top: 8px; }\n.page .box { border-radius: 99px; background: #b3400a; color: #fff; font-size: 13px; }', base: 'right: 10px; bottom: 10px',
      prop: 'position', vals: [['fixed', '목록을 굴려도 단추는 그 자리에 있어요'], ['absolute', '처음에는 같은 자리지만 굴리면 글과 함께 올라가요'], ['static', '글의 맨 끝에 놓여서 끝까지 굴려야 보여요']],
    },
    see: ['position', 'position-sticky', 'idea-containing-block', 'scroll-padding', 'fn-env', 'make-btn-float'],
    kw: '픽스드 화면 고정 따라다니는 단추 맨위로 버튼 떠있는 버튼 상단 고정 하단 고정 스크롤해도 그대로',
  },
  {
    id: 'visibility-hidden', name: 'visibility: hidden', ko: '자리 남기고 감추기', cat: 'layout', lv: 2, kind: 'val',
    easy: '보이지 않게 하되 차지하던 자리는 비워 둬요. 감췄다가 다시 보여도 둘레의 것이 움직이지 않아야 할 때 써요.',
    pro: '상자는 만들고 그리지만 않아서, 크기를 재면 원래대로 나오고 굴리는 길이도 그대로예요. 안 보이는 동안에는 눌리지도 초점을 받지도 않아서 밑에 깔린 것이 대신 눌려요. 화면 낭독기도 건너뛰어요. 물려받는 값이라 안의 것도 함께 감춰지지만, 자식에 visible 을 주면 그 자식만 보여요. transition 에 넣으면 중간값 없이 한 번에 바뀌는데, 감출 때는 정한 시간이 다 지나야 사라져요.',
    tips: ['고른 줄에만 보이는 체크 표시에 쓰면, 표시가 없는 줄도 글이 시작하는 자리가 맞아요.', '말풍선의 자리를 정하려면 크기부터 알아야 해요. 감춘 채로 재고, 자리를 옮긴 뒤에 보여 줘요.', '서서히 사라지는 메뉴는 opacity 와 함께 바꿔요. opacity 만 0 으로 두면 안 보이는 메뉴가 눌려요.'],
    demo: {
      html: `<div class="row"><div><img src="${PIC2}" alt=""></div><div><img class="box" src="${PIC}" alt=""></div><div><img src="${PIC2}" alt=""></div></div>`,
      css: '.row { display: flex; gap: 10px; }\n.row div { outline: 2px dashed #9aa5e8; }\n.row img { display: block; width: 60px; height: 84px; object-fit: cover; }',
      prop: 'visibility', vals: [['hidden', '가운데 사진은 안 보이고 점선 자리만 남아요'], ['visible', '다시 보여요 (초깃값)']],
    },
    see: ['visibility', 'display-none', 'opacity', 'idea-hide', 'vs-hide', 'transition'],
    kw: '숨기기 자리 유지 자리 남기고 안보이게 화면 안흔들리게 히든 투명 감추기',
  },
  // ─── 크기와 넘침 ───
  {
    id: 'overflow-hidden', name: 'overflow: hidden', ko: '넘친 것 감추기', cat: 'box', lv: 2, kind: 'val',
    easy: '상자보다 큰 내용을 상자 크기에서 잘라 보여 줘요. 모서리가 둥근 카드 속 사진이나, 액자만큼만 보여 줄 큰 사진에 써요.',
    pro: '자르는 선은 테두리의 안쪽 가장자리라서 padding 위로 나온 것은 보여요. border-radius 를 주면 둥근 모서리를 따라 잘려요. 눈에만 안 보일 뿐 잘린 글도 화면 낭독기가 읽어요. 휠이나 손가락으로는 굴릴 수 없지만, scrollTop 을 바꾸거나 # 링크로 안의 요소를 찾아가면 안이 굴러가요. 그래서 안에 둔 position: sticky 는 바깥 화면이 아니라 이 상자에 붙어요.',
    tips: ['펼침 메뉴나 말풍선이 잘려 보이면, 조상 가운데 이 값을 준 상자를 찾아봐요.', '가로 막대를 없애려고 body 에 이 값부터 주지 않아요. 무엇이 화면보다 넓은지 먼저 찾아 고쳐요.', '대화 상자를 띄운 동안 뒤의 페이지가 굴러가지 않게 하려면 html 에 이 값을 잠깐 줘요.'],
    demo: {
      html: `<div class="wrap"><img src="${PIC}" alt=""><div class="box"><img src="${PIC}" alt=""></div></div>`,
      css: '.wrap { position: relative; width: 208px; height: 130px; }\n.wrap > img { opacity: .25; }\n.wrap img { display: block; width: 208px; }\n.box { position: absolute; top: 0; left: 0; width: 132px; height: 88px; outline: 4px solid #b3400a; }',
      prop: 'overflow', vals: [['hidden', '주황 틀만큼만 보이고 나머지는 감춰요 (흐린 것은 원래 사진)'], ['visible', '틀 밖까지 넘친 채로 보여요 (초깃값)'], ['auto', '감춘 곳을 굴려서 볼 수 있어요']],
    },
    see: ['overflow', 'overflow-clip', 'overflow-auto', 'border-radius', 'text-overflow', 'idea-bfc'],
    kw: '오버플로우 히든 넘침 자르기 둥근 모서리 사진 스크롤 막기 배경 고정 가로 스크롤 없애기 잘림',
  },
  {
    id: 'overflow-auto', name: 'overflow: auto', ko: '넘칠 때만 굴리기', cat: 'box', lv: 2, kind: 'val',
    easy: '내용이 상자에 다 들어가면 그냥 두고, 넘칠 때만 스크롤 막대를 붙여요. 높이를 정해 둔 목록이나 옆으로 긴 표에 써요.',
    pro: '가로와 세로를 따로 살펴서 넘친 쪽에만 막대를 붙여요. 막대가 자리를 차지하는 기기에서는 그만큼 안쪽이 좁아져 글이 다시 나뉘어요. 트랙패드를 쓰는 맥과 휴대폰에서는 막대가 내용 위에 떠서 굴릴 때만 보여요. 높이를 안 정한 상자는 내용만큼 늘어나서 넘칠 일이 없고, 그래서 막대도 안 생겨요.',
    tips: ['막대가 안 생기면 height 나 max-height 를 줬는지 봐요. 플렉스 칸 안에 든 상자라면 그 칸에 min-height: 0 도 줘요.', '끝까지 굴린 뒤 바깥 페이지까지 굴러가면 overscroll-behavior: contain 을 더해요.', '안에 누를 것이 없으면 키보드로 굴리지 못하는 브라우저도 있어요. tabindex="0" 을 주면 방향키로 굴러가요.'],
    demo: {
      html: '<div class="two"><ul class="box"><li>우산</li><li>물병</li></ul><ul class="box"><li>우산</li><li>물병</li><li>충전기</li><li>지도</li><li>모자</li></ul></div>',
      css: '.two { display: flex; gap: 14px; }\n.box { width: 96px; height: 118px; margin: 0; padding: 0; outline: 2px solid #3451c6; background: #eef0ff; list-style: none; }\n.box li { margin: 6px; padding: 5px 8px; background: #3451c6; color: #fff; text-align: left; }\n.box::-webkit-scrollbar, .box::-webkit-scrollbar-corner { width: 12px; height: 12px; background: #ffd65a; }\n.box::-webkit-scrollbar-thumb { background: #b3400a; }',
      prop: 'overflow', vals: [['auto', '넘친 오른쪽 목록에만 막대가 생겨요'], ['scroll', '넘치지 않은 왼쪽에도 막대를 그려요'], ['hidden', '막대 없이 잘려서 뒤의 것을 볼 수 없어요']],
    },
    see: ['overflow', 'overflow-scroll', 'scrollbar-gutter', 'overscroll-behavior', 'max-height', 'html:attr-tabindex'],
    kw: '오버플로우 오토 스크롤 막대 스크롤바 상자 안에서 스크롤 목록 높이 고정 스크롤 안됨',
  },
  {
    id: 'overflow-scroll', name: 'overflow: scroll', ko: '막대를 늘 그려 두기', cat: 'box', lv: 2, kind: 'val',
    easy: '넘치지 않아도 스크롤 막대를 늘 그려 둬요. 글이 늘거나 줄어도 막대가 나타났다 사라지지 않아서 안쪽 너비가 흔들리지 않아요.',
    pro: 'auto 와는 넘치지 않을 때만 달라요. 넘칠 것이 없는 쪽에도 빈 막대를 그려서, 세로로만 긴 글에도 아래쪽 막대가 생겨요. 한쪽에만 두려면 overflow-y: scroll 처럼 적어요. 막대가 내용 위에 뜨는 휴대폰과 맥에서는 빈 막대를 안 그려서 auto 와 똑같아 보여요.',
    tips: ['맥에서 안 보이던 막대가 윈도우에서 나타나요. 맥의 설정에서 스크롤 막대를 항상 보이게 바꾸고 확인해요.', '막대는 싫고 자리만 지키려면 auto 에 scrollbar-gutter: stable 을 더해요.'],
    demo: {
      html: '<div class="box"><b>서울</b>은 눈이 오고<br><b>부산</b>은 흐려요.<br><b>강릉</b>은 바람이 세고<br><b>제주</b>는 맑아요.<br><b>전주</b>는 비가 와요.<br><b>여수</b>는 안개가 껴요.</div>',
      css: '.box { width: 176px; height: 122px; padding-left: 14px; outline: 2px solid #3451c6; background: #eef0ff; font-size: 16px; line-height: 1.8; text-align: left; }\n.box::-webkit-scrollbar, .box::-webkit-scrollbar-corner { width: 16px; height: 16px; background: #ffd65a; }\n.box::-webkit-scrollbar-thumb { background: #b3400a; }',
      prop: 'overflow', vals: [['scroll', '넘치지 않는 아래쪽에도 빈 막대를 그려요'], ['auto', '넘친 오른쪽에만 막대가 있어요'], ['hidden', '막대가 모두 사라져요']],
    },
    see: ['overflow', 'overflow-auto', 'overflow-x', 'scrollbar-gutter', 'webkit-scrollbar', 'scrollbar-width'],
    kw: '스크롤바 항상 보이기 늘 보이게 스크롤 막대 고정 빈 막대 화면 흔들림 윈도우 스크롤',
  },
  {
    id: 'overflow-clip', name: 'overflow: clip', ko: '굴리지 않고 자르기', cat: 'box', lv: 3, kind: 'val', since: 2022,
    easy: '상자 밖으로 나간 것을 잘라 내기만 해요. hidden 과 달리 무엇을 해도 안이 굴러가지 않고, 가로와 세로 가운데 한쪽만 자를 수도 있어요.',
    pro: '스크롤 상자를 만들지 않아서 scrollTop 을 바꿔도, # 링크로 안의 요소를 찾아가도 내용이 밀리지 않아요. 조상에 있어도 position: sticky 가 그대로 붙어요. 한 축만 clip 이면 다른 축의 visible 이 auto 로 바뀌지 않아서, 옆은 자르고 위아래는 넘친 채 둘 수 있어요. 새 블록 서식 맥락은 만들지 않아서 안에 띄운 그림을 감싸지 못해요.',
    tips: ['휴대폰에서 옆으로 삐져나온 그림 때문에 화면이 흔들리면, 그것을 감싼 상자에 overflow-x: clip 을 줘요.', '옛 브라우저까지 챙기려면 overflow: hidden 을 먼저 적고 그 아랫줄에 clip 을 적어요.'],
    demo: {
      html: '<div class="map"><i class="we"></i><i class="ns"></i><div class="box"><b class="we">해안 도로</b><b class="ns"></b></div></div>',
      css: '.map { position: relative; width: 208px; height: 130px; }\n.map i { outline: 2px dashed #9aa5e8; }\n.box { position: absolute; top: 24px; left: 34px; width: 140px; height: 82px; background: #bfd7ff; }\n.we, .ns { position: absolute; }\n.we { top: 50px; left: 0; width: 208px; height: 30px; }\n.ns { top: 0; left: 124px; width: 30px; height: 130px; }\n.box .we { top: 26px; left: -34px; background: #ffd65a; font-size: 13px; line-height: 30px; text-indent: -40px; }\n.box .ns { top: -24px; left: 90px; background: #4f7a5a; }',
      prop: 'overflow', vals: [['clip', '두 길을 지도의 네 변에서 잘라요'], ['clip visible', '옆만 자르고 위아래로는 넘친 채 둬요'], ['hidden visible', 'hidden 은 한쪽만 자르지 못해서, 세로가 굴러가는 상자가 돼요'], ['visible', '자르지 않아요 (초깃값)']],
    },
    see: ['overflow', 'overflow-hidden', 'overflow-x', 'overflow-clip-margin', 'display-flow-root', 'position-sticky'],
    kw: '오버플로우 클립 스크롤 안되게 자르기 sticky 안먹힘 hidden 대신 가로만 자르기 한쪽만',
  },
  {
    id: 'margin-auto', name: 'margin: auto', ko: '남는 자리 몰아주기', cat: 'box', lv: 2, kind: 'val',
    easy: '남는 자리를 모두 바깥 여백으로 가져가요. 양쪽에 주면 반씩 나눠 가운데에 놓이고, 한쪽에만 주면 반대쪽 끝까지 밀려나요.',
    pro: '보통 블록에서는 왼쪽과 오른쪽만 듣고 위아래의 auto 는 0 이 돼요. 플렉스와 그리드의 아이템, 네 쪽을 inset 으로 묶어 둔 absolute 요소에서는 위아래도 들어서 이것 하나로 한가운데에 놓여요. 플렉스에서는 justify-content 와 align-self 보다 먼저 남는 자리를 가져가서 그 둘이 할 일이 없어져요. 나눌 자리가 없으면 0 이 돼요.',
    tips: ['가운데로 안 오면 width 를 정했는지, display 가 inline 은 아닌지 봐요.', '카드의 단추를 맨 아래에 붙이려면 카드를 세로 플렉스로 만들고 단추에 margin-top: auto 를 줘요.', '상자를 옮기는 값이에요. 상자 안의 글자를 가운데로 모으려면 text-align: center 를 써요.'],
    demo: {
      html: '<small>블록 안에서</small><div class="row"><b class="box">부산</b></div><small>플렉스 안에서</small><div class="row flex"><b>서울</b><b class="box">부산</b><b>제주</b></div>',
      css: `small { display: block; font-size: 13px; text-align: left; }\n.row { width: 208px; padding: 5px 0; outline: 1px dashed #9aa5e8; background: ${HATCH}; }\n.flex { display: flex; }\n.row b { display: block; width: 50px; padding: 4px 0; background: #3451c6; color: #fff; }\n.row .box { background: #b3400a; }`,
      prop: 'margin', vals: [['auto', '남는 자리를 양쪽에 똑같이 나눠요'], ['0 0 0 auto', '왼쪽에 다 몰아줘서 오른쪽 끝으로 가요'], ['0 auto 0 0', '오른쪽에 다 몰아줘서 왼쪽에 붙어요'], ['0', '몰아주지 않아요 (초깃값)']],
    },
    see: ['margin', 'margin-sides', 'margin-inline', 'idea-center', 'justify-content', 'display-flex'],
    kw: '마진 오토 가운데 정렬 안됨 중앙 오른쪽 끝으로 밀기 한쪽으로 몰기 맨 아래 붙이기',
  },
  // ─── 테두리 ───
  {
    id: 'border-solid', name: 'border-style: solid', ko: '이어진 선', cat: 'border', lv: 2, kind: 'val',
    easy: '끊기지 않고 이어진 선이에요. 카드의 둘레, 제목 아래의 밑줄, 알림 왼쪽의 굵은 띠처럼 가장 많이 쓰는 모양이에요.',
    pro: '정한 굵기를 빈틈없이 한 색으로 칠해요. 색이나 굵기가 다른 두 쪽이 만나는 모서리는 비스듬히 맞물려요. 크기가 0 인 상자의 한쪽 선에만 색을 주면 이 빗금 때문에 세모가 돼요. border: 2px red 처럼 모양을 빼면 none 이 되어 아무것도 안 그려져요. 굵기를 1px 보다 얇게 적어도 기기가 그릴 수 있는 가장 얇은 선 한 줄은 그려요.',
    tips: ['굵은 띠를 둔 상자에 border-radius 를 주면 띠의 끝이 휘어요. 곧게 두려면 띠를 ::before 로 그려요.', '목록의 줄 사이에만 선을 그으려면 li + li 에 border-top 을 줘요. 첫 줄 위와 끝 줄 아래에는 안 생겨요.'],
    demo: {
      html: '<p class="box"><b>태풍이 오고 있어요</b><br>저녁 배는 뜨지 않아요.</p>',
      css: '.box { width: 170px; margin: 0; padding: 12px 14px; background: #fff; text-align: left; }', base: 'border-width: 2px 2px 2px 12px; border-color: #b3400a',
      prop: 'border-style', vals: [['solid', '끊김 없이 이어진 선과 띠'], ['dashed', '띄엄띄엄 끊겨요'], ['none', '굵기와 색을 적어 둬도 선이 없어요 (초깃값)']],
    },
    see: ['border-style', 'border', 'border-width', 'border-dashed', 'make-triangle', 'outline'],
    kw: '보더 솔리드 실선 테두리 안보임 테두리 안나옴 밑줄 왼쪽 띠 구분선 한줄',
  },
  {
    id: 'border-dashed', name: 'border-style: dashed', ko: '끊긴 선', cat: 'border', lv: 2, kind: 'val',
    easy: '짧은 금을 띄엄띄엄 그은 선이에요. 파일을 끌어다 놓는 칸, 쿠폰을 자르는 자리, 아직 비어 있는 칸을 나타낼 때 써요.',
    pro: '금의 길이는 굵기를 따라 길어져요. 길이를 표준이 정해 두지 않아서 브라우저마다 달라요. 크롬은 굵기가 3px 이상이면 그 두 배쯤 긋고 굵기만큼 띄워요. 사파리와 파이어폭스는 금과 틈을 같은 길이로 더 길게 그려요. 틈으로는 상자의 배경색이 비치는데, background-clip: padding-box 를 주면 안 비쳐요.',
    tips: ['이 선만으로는 여기에 놓으라는 뜻이 안 전해져요. 안내 글과 파일 고르는 단추를 같이 둬요.', '틈이 있는 만큼 옅어 보여요. 이어진 선보다 한 단계 진한 색을 골라요.'],
    demo: {
      html: '<div class="box"><b>+</b><br>여행 사진을<br>여기에 놓아요</div>',
      css: '.box { width: 180px; padding: 8px 0 12px; border-radius: 14px; background: #f4f5ff; }\n.box b { color: #3451c6; font-size: 30px; line-height: 1.2; }', base: 'border-width: 4px; border-color: #3451c6',
      prop: 'border-style', vals: [['dashed', '끌어다 놓는 칸에 쓰는 끊긴 선'], ['solid', '이어진 선. 비어 있는 칸 느낌이 사라져요'], ['dotted', '동그란 점으로 이은 선']],
    },
    see: ['border-style', 'border-dotted', 'background-clip', 'make-ticket', 'border-image', 'html:input-file'],
    kw: '보더 대시 점선 쿠폰 절취선 드래그 앤 드롭 업로드 칸 파일 놓는 곳 빈칸',
  },
  {
    id: 'border-dotted', name: 'border-style: dotted', ko: '동그란 점선', cat: 'border', lv: 2, kind: 'val',
    easy: '동그란 점을 줄지어 찍은 선이에요. 차림표나 시간표에서 이름과 숫자 사이를 이어, 눈이 줄을 따라가게 할 때 어울려요.',
    pro: '점의 지름이 곧 굵기이고 점 사이도 대개 그만큼 벌어져요. 굵기를 키우면 점이 커지면서 수가 줄어요. 1px 이면 네모난 점 하나씩이라 동그랗게 보이지 않아요. 이름과 숫자 사이의 점은 빈 요소에 flex: 1 을 주고 아래쪽 선만 그으면, 남는 너비만큼 저절로 이어져요.',
    tips: ['낱말 밑에 긋는 점선은 text-decoration: underline dotted 가 나아요. 글자에 더 가깝게 붙어요.', '점을 잇는 빈 요소에는 글을 적지 않아요. 마침표를 늘어놓으면 화면 낭독기가 읽을 수 있어요.'],
    demo: {
      html: '<div class="menu"><p>서울<i class="box"></i>-3도</p><p>부산<i class="box"></i>5도</p><p>제주<i class="box"></i>18도</p></div>',
      css: '.menu { width: 200px; font-size: 17px; font-weight: 700; }\n.menu p { display: flex; gap: 8px; align-items: baseline; margin: 0 0 8px; }\n.box { flex: 1; }', base: 'border-width: 0 0 5px; border-color: #b3400a',
      prop: 'border-style', vals: [['dotted', '이름과 기온을 점으로 이어요'], ['dashed', '짧은 금으로 이어요'], ['solid', '밑줄처럼 보여요']],
    },
    see: ['border-style', 'border-dashed', 'text-decoration-style', 'flex-1', 'align-baseline', 'html:abbr'],
    kw: '보더 도트 점점이 메뉴판 점선 목차 점 잇기 리더 동글동글 점 테두리',
  },
  {
    id: 'border-double', name: 'border-style: double', ko: '두 줄 선', cat: 'border', lv: 2, kind: 'val',
    easy: '나란한 선 두 줄을 그어요. 영수증의 합계 줄이나 상장 같은 틀에 어울려요. 굵기가 3px 은 되어야 두 줄로 보여요.',
    pro: '정한 굵기를 선, 틈, 선으로 나눠요. 3, 6, 9 처럼 3 으로 나누어떨어지는 굵기면 어느 브라우저에서나 셋이 똑같아요. 나머지가 남으면 선과 틈의 굵기가 브라우저마다 달라지고, 4px 이 한 줄로 붙어 보이는 곳도 있어요. 1px 과 2px 은 이어진 선과 똑같아요. 틈으로는 상자의 배경이 보여요.',
    tips: ['두 줄의 색을 다르게 하려면 border 와 outline 을 함께 긋고 outline-offset 으로 벌려요.', '합계 줄에는 border-top: 3px double 처럼 위쪽에만 그으면 장부처럼 보여요.'],
    demo: {
      html: '<div class="three"><p class="box w1">1px</p><p class="box w9">9px</p><p class="box w15">15px</p></div>',
      css: '.three { display: flex; gap: 12px; align-items: center; font-weight: 700; }\n.three p { margin: 0; padding: 12px 8px; background: #fff; }\n.w1 { border-width: 1px; }\n.w9 { border-width: 9px; }\n.w15 { border-width: 15px; }', base: 'border-color: #4f7a5a',
      prop: 'border-style', vals: [['double', '1px 은 한 줄, 굵어지면 두 줄'], ['solid', '굵기를 다 채운 한 줄'], ['groove', '두 줄 대신 파인 홈처럼']],
    },
    see: ['border-style', 'border-width', 'border-solid', 'outline-offset', 'html:make-receipt'],
    kw: '보더 더블 이중선 두줄 테두리 두겹 겹선 영수증 합계 상장 한줄로 보임',
  },
  {
    id: 'border-groove', name: 'border-style: groove', ko: '파인 선과 솟은 선', cat: 'border', lv: 3, kind: 'val',
    easy: '선 가운데가 홈처럼 파여 보이는 테두리예요. ridge 를 적으면 거꾸로 솟아 보여요. 오래된 액자나 명패 같은 느낌을 낼 때 써요.',
    pro: '굵기를 바깥 절반과 안쪽 절반으로 나눠 어두운 색과 밝은 색을 엇갈려 칠해요. 빛이 왼쪽 위에서 온다고 치고, groove 는 위쪽 선의 바깥 절반이 어둡고 ridge 는 밝아요. 두 색은 브라우저가 border-color 를 바탕으로 만들어서 저마다 조금씩 달라요. 1px 이면 나눌 수 없어 이어진 선처럼 보여요. 꾸미지 않은 fieldset 의 테두리가 2px groove 예요.',
    tips: ['정한 색 그대로 보이지는 않아요. 검정을 주면 짙은 회색과 옅은 회색으로 그려져요.', '밝고 어두운 색을 손수 정하고 싶으면 box-shadow 를 안팎으로 겹쳐 그려요.'],
    demo: {
      html: `<img class="box" src="${PIC}" alt="">`,
      css: '.box { display: block; width: 150px; }', base: 'border-width: 16px; border-color: #c98a4b',
      prop: 'border-style', vals: [['groove', '홈이 파인 액자'], ['ridge', '가운데가 솟은 액자'], ['solid', '납작한 액자']],
    },
    see: ['border-style', 'border-inset', 'border-image', 'box-shadow', 'html:fieldset'],
    kw: '보더 그루브 릿지 ridge 액자 테두리 입체 테두리 홈 옛날 느낌 파인 선',
  },
  {
    id: 'border-inset', name: 'border-style: inset', ko: '눌린 상자와 솟은 상자', cat: 'border', lv: 3, kind: 'val',
    easy: '상자가 안으로 눌려 들어간 것처럼 보이는 테두리예요. outset 을 적으면 거꾸로 튀어나와 보여요. 옛날 프로그램의 단추가 이렇게 생겼어요.',
    pro: '위와 왼쪽은 어둡게, 아래와 오른쪽은 밝게 칠해서 그늘진 것처럼 보여요. outset 은 그 반대예요. groove 는 선 하나를 반으로 갈라 두 색으로 칠하지만, 이 값은 선 하나를 한 색으로 칠해요. 꾸미지 않은 input 은 2px inset, button 은 2px outset 이 기본이에요. 칸의 테두리를 합친 표에서는 inset 이 ridge 처럼, outset 이 groove 처럼 그려져요.',
    tips: ['요즘 단추에는 box-shadow 에 inset 을 넣어 많이 그려요. 빛의 방향과 진하기를 마음대로 정할 수 있어요.', '눌린 모양만으로는 무엇을 골랐는지 모르는 사람이 있어요. aria-pressed 도 함께 바꿔요.'],
    demo: {
      html: '<div class="three"><b>서울</b><b class="box">부산</b><b>제주</b></div>',
      css: '.three { display: flex; gap: 8px; }\n.three b { padding: 14px 10px; border: 6px outset #9aa5e8; background: #dbe1ff; color: #16205e; font-size: 15px; }', base: 'border-width: 6px; border-color: #9aa5e8',
      prop: 'border-style', vals: [['inset', '부산만 눌려 들어갔어요'], ['outset', '셋 다 솟아 있어요'], ['solid', '부산만 납작해요']],
    },
    see: ['border-style', 'border-groove', 'box-shadow', 'make-btn-3d', 'html:button', 'html:aria-pressed'],
    kw: '보더 인셋 아웃셋 outset 눌린 버튼 입체 단추 옛날 버튼 윈도우 버튼 input 테두리',
  },
  // ─── 배경 ───
  {
    id: 'bg-cover', name: 'background-size: cover', ko: '빈틈없이 덮기', cat: 'bg', lv: 2, kind: 'val',
    easy: '그림의 비율을 지키면서 상자를 빈틈없이 덮어요. 상자와 비율이 다르면 넘친 쪽은 잘려요. 첫 화면을 사진으로 가득 채울 때 써요.',
    pro: '가로를 꽉 채우는 크기와 세로를 꽉 채우는 크기 가운데 큰 쪽으로 맞춰요. 160×100 그림을 80×80 상자에 깔면 128×80 이 되어 가로로 48px 이 잘려요. 어느 쪽이 잘릴지는 background-position 이 정해요. 초깃값이 왼쪽 위라서 대개 center 를 같이 적어요. 상자가 사진의 원래 크기보다 크면 늘려 그려서 흐릿해져요.',
    tips: ['사진이 안 보이면 상자의 높이가 0 은 아닌지 봐요. 배경은 상자를 키우지 못하니 height 나 aspect-ratio 를 줘요.', '뜻이 있는 사진이면 배경 대신 img 에 object-fit: cover 를 줘요. alt 로 설명을 적을 수 있어요.', '사진 위에 글을 얹으려면 어두운 그라디언트를 한 겹 더 깔아요. 밝은 곳에서도 글이 읽혀요.'],
    demo: {
      html: '<div class="three"><div class="box tall"></div><div class="box"></div><div class="box wide"></div></div>',
      css: `.three { display: flex; gap: 10px; align-items: center; }\n.box { width: 64px; height: 64px; outline: 2px dashed #3451c6; background: url("${PHOTO}") center no-repeat #fff; }\n.tall { width: 40px; height: 124px; }\n.wide { width: 90px; height: 44px; }`,
      prop: 'background-size', vals: [['cover', '세 상자 모두 빈틈없이, 넘친 쪽은 잘려요'], ['contain', '안 잘리지만 빈 곳이 남아요'], ['100% 100%', '꽉 차지만 찌그러져요'], ['auto', '원래 크기로 가운데만 보여요 (초깃값)']],
    },
    see: ['background-size', 'bg-contain', 'vs-cover-contain', 'background-position', 'object-fit', 'make-hero'],
    kw: '백그라운드 커버 배경 꽉차게 화면 가득 사진 배경 채우기 잘림 배경 이미지 안나옴',
  },
  {
    id: 'bg-contain', name: 'background-size: contain', ko: '다 보이게 넣기', cat: 'bg', lv: 2, kind: 'val',
    easy: '그림을 자르지 않고 상자 안에 다 들어가게 맞춰요. 비율이 다르면 빈 곳이 남아요. 로고나 지도처럼 잘리면 안 되는 그림에 써요.',
    pro: '비율을 지키며 키우다가 가로와 세로 가운데 먼저 닿는 쪽에서 멈춰요. 160×100 그림을 80×80 상자에 깔면 80×50 이 되고 세로로 30px 이 남아요. 되풀이를 끄지 않으면 남은 곳에 같은 그림이 또 그려져서 no-repeat 을 같이 적어요. 작은 그림도 상자에 닿을 때까지 키워요.',
    tips: ['남는 곳이 눈에 띄면 그림 가장자리와 같은 색을 background-color 로 깔아요.', '작은 그림이 커져 흐릿해지는 것이 싫으면 img 로 넣고 object-fit: scale-down 을 써요.'],
    demo: {
      html: '<div class="two"><div class="box"></div><div class="box tall"></div></div>',
      css: `.two { display: flex; gap: 14px; align-items: center; }\n.box { width: 132px; height: 52px; outline: 2px solid #3451c6; background: url("${PHOTO}") center no-repeat, ${HATCH}; }\n.tall { width: 62px; height: 124px; }`,
      prop: 'background-size', vals: [['contain', '안 잘리고 다 보여요. 빗금은 남은 곳이에요'], ['cover', '남는 곳 없이 덮고 넘친 쪽은 잘려요'], ['100% 100%', '남는 곳 없이 채우려고 찌그러져요']],
    },
    see: ['background-size', 'bg-cover', 'vs-cover-contain', 'bg-no-repeat', 'background-color', 'object-fit'],
    kw: '백그라운드 컨테인 배경 전체 보이게 안잘리게 로고 배경 여백 생김 비율 유지 맞추기',
  },
  {
    id: 'bg-no-repeat', name: 'background-repeat: no-repeat', ko: '한 번만 그리기', cat: 'bg', lv: 2, kind: 'val',
    easy: '배경 그림을 딱 한 번만 그려요. 적지 않으면 상자가 찰 때까지 바둑판처럼 되풀이돼요. 로고나 아이콘 하나를 깔 때 꼭 적어요.',
    pro: '어디에 그릴지는 background-position 이 정하고, 남는 곳에는 background-color 가 보여요. 그림을 여럿 겹쳤으면 쉼표로 나눠 그림마다 따로 적어요. 그라디언트도 그림이라서, background-size 로 작게 만들었다면 이 값이 있어야 한 조각만 남아요. repeat-x 는 repeat no-repeat 을 줄인 말이에요.',
    tips: ['멀쩡하던 배경 사진이 넓은 화면에서 두 번 보이면 이 값을 빠뜨린 것이에요.', '아이콘을 칸의 오른쪽에 두려면 background-position: right 12px center 처럼 끝에서 잰 거리를 적어요.'],
    demo: {
      html: '<div class="box"></div>',
      css: `.box { position: relative; width: 210px; height: 126px; outline: 2px solid #9aa5e8; background-color: #f4f5ff; background-image: url("${SUN}"); }\n.box::after { content: ''; position: absolute; inset: 0; background: linear-gradient(#9aa5e8 2px, transparent 2px) 0 0 / 42px 42px, linear-gradient(90deg, #9aa5e8 2px, transparent 2px) 0 0 / 42px 42px; }`,
      prop: 'background-repeat', vals: [['no-repeat', '왼쪽 위 첫 칸에 한 번만'], ['repeat', '모든 칸에 되풀이해요 (초깃값)'], ['repeat-x', '가로 한 줄에만 되풀이해요'], ['repeat-y', '세로 한 줄에만 되풀이해요']],
    },
    see: ['background-repeat', 'background-position', 'background-size', 'bg-space-round', 'background-image'],
    kw: '노리핏 배경 반복 안되게 한번만 배경 두번 나옴 바둑판 로고 배경 아이콘 배경',
  },
  {
    id: 'bg-space-round', name: 'background-repeat: space', ko: '자르지 않고 깔기', cat: 'bg', lv: 3, kind: 'val',
    easy: '무늬를 되풀이하되 끝에 잘린 조각이 안 생기게 해요. 들어가는 만큼만 놓고 남는 자리를 사이에 나눠요. round 는 틈 대신 크기를 바꿔 딱 맞춰요.',
    pro: 'space 는 첫 그림과 끝 그림을 양 끝에 붙이고 사이를 똑같이 벌려요. 자리가 이미 정해져서 background-position 은 하나밖에 안 들어갈 때만 들어요. round 는 들어가는 수를 반올림하고 그 수에 맞춰 줄이거나 늘려요. 너비 210px 에 44px 그림이면 4.8개라서 다섯 개를 42px 씩 그려요. 가로와 세로를 따로 맞춰서 비율이 조금 달라질 수 있어요.',
    tips: ['가로와 세로를 다르게 하려면 round space 처럼 두 값을 적어요.', 'round 로 그림이 찌그러지면 한 방향에만 주고, background-size 의 다른 쪽을 auto 로 둬요.'],
    demo: {
      html: '<div class="box"></div>',
      css: `.box { width: 210px; height: 126px; outline: 2px solid #b3400a; background: url("${UMBRELLA}") #eef0ff; }`,
      prop: 'background-repeat', vals: [['space', '온전한 우산만 놓고 남는 자리를 사이에 나눠요'], ['round', '우산을 조금 줄여 딱 맞게 채워요'], ['repeat', '오른쪽과 아래 끝에서 우산이 잘려요 (초깃값)']],
    },
    see: ['background-repeat', 'bg-no-repeat', 'background-size', 'background-position', 'justify-space-between'],
    kw: '무늬 반복 패턴 잘림 없이 타일 딱 맞게 스페이스 라운드 round 벽지 간격 두고 반복',
  },
  {
    id: 'bg-fixed', name: 'background-attachment: fixed', ko: '굴려도 그대로인 배경', cat: 'bg', lv: 3, kind: 'val', w: 360,
    easy: '화면을 굴려도 배경 그림은 제자리에 있고 글만 지나가요. 상자가 창문이 되어 뒤에 걸린 그림을 내다보는 것처럼 보여요.',
    pro: '그림의 자리와 크기를 상자가 아니라 화면으로 재요. 그래서 같은 그림을 준 상자가 여럿이면 저마다 다른 곳이 보이고, 이으면 한 장이 돼요. cover 도 상자가 아니라 화면을 덮을 만큼 키워요. 아이폰과 아이패드는 이 값을 듣지 않아서 그림이 상자와 함께 굴러가요. 조상에 transform 이 있으면 크롬과 파이어폭스는 보통 배경처럼 그려요.',
    tips: ['아이폰에서도 같은 모습을 내려면 그림을 position: fixed 인 요소에 깔고 z-index: -1 로 글 뒤에 둬요.', '배경과 글이 따로 움직이면 어지러운 사람도 있어요. prefers-reduced-motion: reduce 에서는 scroll 로 되돌려요.'],
    html: `<div class="window"></div>
<div class="text">
  <h2>제주 바닷길</h2>
  <p>굴려 보세요. 글만 지나가고 해와 바다는 그대로 있어요.</p>
  <p>창문 셋이 같은 그림의 다른 곳을 보여 줘요.</p>
</div>
<div class="window"></div>
<div class="text">
  <h2>챙길 것</h2>
  <p>물병, 모자, 겉옷을 챙겨요.</p>
  <p>바람이 세면 배가 안 떠요.</p>
</div>
<div class="window"></div>`,
    code: `.window {
  height: 150px;
  background-image:
    radial-gradient(circle at 75% 25%, #ffd65a 30px, transparent 31px),
    linear-gradient(#bfd7ff 55%, #3451c6 55%);
  background-attachment: fixed;
}

.text {
  padding: 4px 16px;
  background: #fff;
}`,
    see: ['background-attachment', 'position-fixed', 'bg-cover', 'background-size', 'mq-prefers-reduced-motion', 'make-hero'],
    kw: '패럴랙스 배경 고정 스크롤해도 그대로 아이폰 안먹힘 ios 안됨 배경 안움직이게 창문 효과',
  },
  // ─── 플렉스 ───
  {
    id: 'justify-space-between', name: 'justify-content: space-between', ko: '양 끝에 붙이고 벌리기', cat: 'flex', lv: 2, kind: 'val',
    easy: '첫째와 마지막을 양 끝에 붙이고, 남는 자리를 사이사이에 똑같이 나눠요. 로고는 왼쪽, 로그인 단추는 오른쪽에 두는 머리말에 많이 써요.',
    pro: '남는 자리를 사이의 수로 나눠요. 셋을 놓고 120px 이 남으면 사이가 둘이라 60px 씩이에요. 똑같아지는 것은 틈이에요. 그래서 양옆의 너비가 서로 다르면 가운데 것은 상자의 한가운데에서 벗어나요. 하나뿐이면 앞에 붙어요. 자리가 모자라면 앞에서부터 놓여 뒤로 넘쳐요.',
    tips: ['가운데 것을 꼭 한가운데에 두려면 그리드로 바꿔 grid-template-columns: 1fr auto 1fr 로 나눠요.', '줄이 바뀌는 카드 목록에는 맞지 않아요. 마지막 줄에 둘만 남으면 양 끝으로 벌어져요.'],
    demo: {
      html: '<div class="box"><b>로고</b><b>지도</b><b>내 여행</b></div>',
      css: `.box { display: flex; align-items: center; width: 208px; height: 64px; outline: 2px solid #3451c6; background: ${HATCH}; }\n.box b { padding: 10px 7px; background: #3451c6; color: #fff; }`,
      prop: 'justify-content', vals: [['space-between', '양 끝에 붙고 두 사이가 똑같아요'], ['space-around', '양 끝에도 사이의 절반만큼 띄워요'], ['space-evenly', '양 끝까지 네 틈이 똑같아요'], ['flex-start', '앞으로 모여요. 안 적었을 때도 이렇게 놓여요']],
    },
    see: ['justify-content', 'justify-space-around', 'justify-space-evenly', 'margin-auto', 'gap', 'make-header'],
    kw: '스페이스 비트윈 양쪽 정렬 양끝 정렬 왼쪽 오른쪽 끝 헤더 배치 사이 벌리기 로고 로그인',
  },
  {
    id: 'justify-space-around', name: 'justify-content: space-around', ko: '양옆에 같은 여백 두기', cat: 'flex', lv: 2, kind: 'val',
    easy: '저마다 왼쪽과 오른쪽에 같은 여백을 둬요. 이웃끼리는 두 여백이 맞닿아서, 사이가 양 끝의 틈보다 두 배 넓어요.',
    pro: '남는 자리를 아이템 수로 나눠 하나씩 주고, 저마다 그것을 양옆에 반씩 둬요. 셋을 놓고 120px 이 남으면 양 끝은 20px, 사이는 40px 이에요. 아이템의 너비가 모두 같으면, 상자를 똑같이 셋으로 나눈 구역의 한가운데에 하나씩 놓인 모습이 돼요. 하나뿐이면 한가운데로 와요.',
    tips: ['벌어진 여백은 눌리지 않아요. 아래쪽 탭 줄처럼 넓게 눌려야 하면 이 값 대신 아이템마다 flex: 1 을 줘요.', '양 끝이 답답해 보이면 space-evenly 로 바꿔 봐요. 끝의 틈이 사이만큼 넓어져요.'],
    demo: {
      html: '<div class="box"><b>홈</b><b>지도</b><b>예약</b></div>',
      css: '.box { display: flex; align-items: center; width: 210px; height: 84px; background: linear-gradient(90deg, #dbe1ff 33.3%, #ffd65a 33.3% 66.6%, #dbe1ff 66.6%); }\n.box b { width: 48px; border-radius: 50%; background: #3451c6; color: #fff; line-height: 48px; }',
      prop: 'justify-content', vals: [['space-around', '셋으로 나눈 구역의 한가운데에 하나씩'], ['space-between', '양 끝에 붙어서 구역의 가운데를 벗어나요'], ['space-evenly', '모든 틈이 같아지며 조금씩 안으로 모여요']],
    },
    see: ['justify-content', 'justify-space-between', 'justify-space-evenly', 'flex-1', 'make-tab-bar'],
    kw: '스페이스 어라운드 양옆 여백 똑같이 띄우기 골고루 배치 탭바 메뉴 간격 벌리기',
  },
  {
    id: 'justify-space-evenly', name: 'justify-content: space-evenly', ko: '모든 틈을 똑같이', cat: 'flex', lv: 2, kind: 'val',
    easy: '양 끝까지 모든 틈을 똑같이 벌려요. 노선도의 역이나 진행 단계처럼 줄 전체에 고르게 늘어놓을 때 써요.',
    pro: '틈은 아이템 수보다 하나 많아요. 셋을 놓고 120px 이 남으면 틈이 넷이라 30px 씩이에요. gap 을 같이 주면 그만큼이 사이에만 더해져서 양 끝보다 사이가 넓어져요. 하나뿐이면 한가운데로 오고, 자리가 모자라면 앞에서부터 놓여요.',
    tips: ['세 값이 헷갈리면 양 끝의 틈을 봐요. space-between 은 0, space-around 는 사이의 절반, space-evenly 는 사이와 같아요.', '그리드의 열도 이 값으로 벌려요. 열이 1fr 이면 남는 자리가 없어 아무 일도 없어요.'],
    demo: {
      html: '<div class="box"><b>서울</b><b>대전</b><b>부산</b></div>',
      css: `.box { display: flex; align-items: center; width: 210px; height: 76px; outline: 1px dashed #9aa5e8; background: linear-gradient(#b3400a 0 0) center / 100% 8px no-repeat, ${HATCH}; }\n.box b { width: 42px; border-radius: 99px; background: #3451c6; color: #fff; line-height: 36px; }`,
      prop: 'justify-content', vals: [['space-evenly', '주황 선 네 토막의 길이가 똑같아요'], ['space-around', '양 끝 토막이 사이의 절반이에요'], ['space-between', '양 끝 토막이 없어요'], ['center', '셋이 붙고 양 끝만 길어요']],
    },
    see: ['justify-content', 'justify-space-between', 'justify-space-around', 'gap', 'justify-center'],
    kw: '스페이스 이븐리 간격 똑같이 균등 배치 일정한 간격 고르게 노선도 단계 표시',
  },
  {
    id: 'align-center', name: 'align-items: center', ko: '세로 가운데로', cat: 'flex', lv: 2, kind: 'val',
    easy: '키가 다른 것들을 위아래의 가운데에 맞춰요. 아이콘 옆의 글, 사진 옆의 이름처럼 나란히 놓은 것의 높이를 맞출 때 써요.',
    pro: '저마다 남는 높이를 위아래에 반씩 둬요. 줄의 높이는 상자에 height 가 있으면 그만큼이고, 없으면 가장 키 큰 것만큼이에요. 글이 여러 줄이면 글 덩어리의 가운데를 맞춰요. 상자보다 키가 크면 위로도 넘치는데, 위로 넘친 곳은 굴려서 볼 수 없어요. flex-direction 이 column 이면 가로 가운데가 돼요.',
    tips: ['화면 한가운데에 두려면 상자에 min-height: 100dvh 를 주고 justify-content: center 도 적어요.', '아이콘이 살짝 높거나 낮아 보일 때가 있어요. 글꼴마다 글자 위아래의 빈 곳이 달라서예요.'],
    demo: {
      html: '<div class="box"><b class="l">캐리어</b><b class="m">배낭</b><b class="s">지갑</b></div>',
      css: `.box { position: relative; display: flex; gap: 16px; justify-content: center; width: 208px; height: 116px; outline: 2px solid #3451c6; background: ${HATCH}; }\n.box::after { content: ''; position: absolute; inset: 57px 0 auto; border-top: 2px dashed #b3400a; }\n.box b { z-index: 1; align-content: center; width: 46px; border-radius: 8px; background: #3451c6; color: #fff; }\n.l { height: 96px; }\n.m { height: 62px; }\n.s { height: 34px; }`,
      prop: 'align-items', vals: [['center', '가운데 높이를 주황 선에 맞춰요'], ['flex-start', '위쪽 끝을 맞춰요'], ['flex-end', '바닥에 세워 둔 것처럼 아래쪽 끝을 맞춰요']],
    },
    see: ['align-items', 'justify-center', 'align-baseline', 'align-self', 'idea-center', 'vs-justify-align'],
    kw: '얼라인 센터 세로 중앙 정렬 수직 가운데 안먹힘 높이 가운데 아이콘 글자 맞추기',
  },
  {
    id: 'align-stretch', name: 'align-items: stretch', ko: '키를 맞춰 늘리기', cat: 'flex', lv: 2, kind: 'val',
    easy: '나란한 칸들을 가장 키 큰 칸에 맞춰 늘려요. 글의 길이가 달라도 카드의 바탕색과 테두리가 같은 높이에서 끝나요.',
    pro: '플렉스에서는 적지 않아도 이렇게 돼요. height 를 정했거나 위아래 margin 이 auto 인 것은 안 늘어나고, max-height 가 있으면 거기서 멈춰요. 늘어난 높이는 정해진 높이로 쳐서, 안의 요소에 height: 100% 를 주면 함께 늘어나요. 그리드에서는 적지 않으면 그림만 제 크기로 남고, 이 값을 적으면 그림까지 늘어나요.',
    tips: ['칸의 키가 안 맞아 보이면 바탕색을 칸이 아니라 안의 글에 준 것은 아닌지 봐요.', '너비를 정한 그림은 키만 늘어나 찌그러져요. 그 그림에만 align-self: flex-start 를 줘요.'],
    demo: {
      html: '<div class="box"><div><p>눈</p></div><div><p>흐리고 바람이 세요</p></div><div><p>맑고 따뜻해 걷기 좋음</p></div></div>',
      css: `.box { display: flex; gap: 10px; width: 208px; }\n.box div { flex: 1; outline: 2px solid #3451c6; background: ${HATCH}; }\n.box p { margin: 0; padding: 8px 6px; background: #3451c6; color: #fff; word-break: keep-all; }`,
      prop: 'align-items', vals: [['stretch', '짧은 칸도 빗금만큼 늘어나 높이가 같아요'], ['flex-start', '저마다 글만큼만 높아요'], ['center', '글만큼만 높고, 가운데를 맞춰요']],
    },
    see: ['align-items', 'align-flex-start', 'idea-equal-height', 'align-self', 'height', 'make-card'],
    kw: '얼라인 스트레치 높이 맞추기 같은 높이 카드 높이 똑같이 늘어남 이미지 찌그러짐',
  },
  {
    id: 'align-baseline', name: 'align-items: baseline', ko: '글자 밑선 맞추기', cat: 'flex', lv: 2, kind: 'val',
    easy: '크기가 다른 글자의 밑선을 한 줄에 맞춰요. 큰 숫자 옆에 작은 단위를 붙이거나, 제목 옆에 날짜를 둘 때 가지런해요.',
    pro: '저마다 첫 줄 글자의 밑선을 찾아 그 높이를 맞춰요. 글이 없는 상자나 그림은 아래 끝을 밑선으로 쳐요. 맞추느라 밀려난 만큼 줄이 조금 높아질 수 있어요. 세로로 쌓은 플렉스에서는 flex-start 와 똑같아요. 글이 여러 줄일 때 마지막 줄끼리 맞추려면 last baseline 이라고 적어요.',
    tips: ['center 로 맞춘 숫자와 단위가 어긋나 보이면 이 값으로 바꿔요. 크기가 다를수록 차이가 커요.', '섞여 있는 아이콘은 떠 보일 수 있어요. 아이콘에만 align-self: center 를 줘요.'],
    demo: {
      html: '<div class="box"><b class="big">18</b><b class="mid">도</b><b>맑음</b></div>',
      css: ".box { display: flex; gap: 8px; width: 188px; height: 104px; padding: 0 10px; outline: 2px solid #3451c6; background: #f4f5ff; font-size: 20px; white-space: nowrap; }\n.big { font-size: 68px; line-height: 1.3; }\n.mid { font-size: 30px; }\n.big::after { content: ''; display: inline-block; width: 188px; height: 2px; margin: 0 -108px -5px -80px; background: #b3400a; }",
      prop: 'align-items', vals: [['baseline', '셋 다 주황 선 위에 앉아요'], ['center', '칸의 가운데를 맞춰서 글자 밑선이 어긋나요'], ['flex-end', '칸의 아래 끝을 맞춰서 작은 글자가 선 밑으로 내려가요'], ['flex-start', '작은 글자가 위로 올라가요']],
    },
    see: ['align-items', 'align-center', 'border-dotted', 'vertical-align', 'line-height', 'baseline-source'],
    kw: '베이스라인 글자 밑줄 맞추기 숫자 단위 크기 다른 글자 정렬 글씨 높이 안맞음 기준선',
  },
  {
    id: 'align-flex-start', name: 'align-items: flex-start', ko: '위에 맞추기', cat: 'flex', lv: 2, kind: 'val',
    easy: '모두 위쪽 끝에 맞추고 키는 그대로 둬요. 옆의 글이 몇 줄로 길어져도 얼굴 사진은 첫 줄 옆에 남아요.',
    pro: '늘어선 쪽과 엇갈린 쪽의 시작에 붙여요. 적지 않으면 stretch 처럼 늘어나니, 키를 늘리고 싶지 않을 때도 이 값을 적어요. start 와 거의 같지만 flex-wrap: wrap-reverse 로 줄을 거꾸로 쌓으면 달라져요. flex-start 는 함께 뒤집혀 아래로 가고, start 는 그대로 위예요.',
    tips: ['세로로 쌓은 단추들이 옆으로 길게 늘어났으면 부모에 이 값을 줘요. 글자만큼만 넓어져요.', '아이콘을 첫 줄의 가운데에 맞추려면 이 값에 margin-top 을 1~2px 더해요.'],
    demo: {
      html: '<div class="box"><i></i><p>제주에 잘 왔어요. 바람은 세지만 하늘이 맑아요. 저녁에 사진을 보낼게요.</p></div>',
      css: '.box { display: flex; gap: 10px; width: 208px; text-align: left; }\n.box i { flex: none; width: 50px; min-height: 50px; border-radius: 50%; background: radial-gradient(circle at 34% 42%, #16205e 4px, #0000 5px), radial-gradient(circle at 66% 42%, #16205e 4px, #0000 5px), #ffd65a; }\n.box p { margin: 0; padding: 8px 12px; border-radius: 4px 16px 16px; background: #dbe1ff; word-break: keep-all; }',
      prop: 'align-items', vals: [['flex-start', '얼굴이 말풍선의 첫 줄 옆에 있어요'], ['stretch', '얼굴이 말풍선 키만큼 늘어나 길쭉해져요'], ['center', '얼굴이 말풍선의 가운데로 와요'], ['flex-end', '얼굴이 말풍선의 아래 끝으로 가요']],
    },
    see: ['align-items', 'align-stretch', 'align-self', 'flex-wrap', 'make-chat', 'make-media-object'],
    kw: '얼라인 플렉스 스타트 위로 붙이기 위쪽 정렬 프로필 사진 말풍선 늘어남 막기 상단 정렬',
  },
  {
    id: 'flex-1', name: 'flex: 1', ko: '너비 똑같이 나누기', cat: 'flex', lv: 2, kind: 'val',
    easy: '나란한 칸들이 글의 길이와 상관없이 너비를 똑같이 나눠 가져요. 칸 하나에만 주면 그 칸이 남는 자리를 모두 채워요.',
    pro: '1 1 0% 를 줄인 말이에요. 모두 너비 0 에서 시작한다고 치고 상자 전체를 나눠서 똑같아져요. 한 칸에 flex: 2 를 주면 두 배를 가져가요. 긴 낱말이나 그림보다 좁게는 줄지 않아서, 그런 칸이 있으면 나머지가 좁아져요. 세로로 쌓고 상자의 높이를 안 정했으면 나눌 것이 없어 저마다 내용만큼만 높아요.',
    tips: ['찾기 칸과 단추를 나란히 둘 때는 찾기 칸에만 줘요. 단추는 제 크기로 남고 찾기 칸이 나머지를 채워요.', '글이 짧아도 꼬리말을 화면 바닥에 두려면, body 를 min-height: 100dvh 인 세로 플렉스로 만들고 본문에 줘요.'],
    demo: {
      html: '<div class="row"><b class="box">눈</b><b class="box">흐림</b><b class="box">맑다 흐림</b></div>',
      css: `.row { display: flex; width: 216px; outline: 2px solid #16205e; background: ${HATCH}; }\n.box { padding: 28px 4px; background: #3451c6; color: #fff; }\n.box:nth-child(2) { background: #b3400a; }\n.box:nth-child(3) { background: #4f7a5a; }`,
      prop: 'flex', vals: [['1', '글의 길이가 달라도 셋이 똑같아요'], ['auto', '글이 긴 칸이 더 넓어요'], ['none', '글만큼만 차지하고 빗금이 남아요']],
    },
    see: ['flex', 'flex-auto', 'flex-none', 'flex-grow', 'vs-flex-basis-width', 'idea-sticky-footer'],
    kw: '플렉스 원 같은 너비 1/3 씩 균등 나머지 채우기 꽉 채우기 반반 나누기 너비 안같음',
  },
  {
    id: 'flex-auto', name: 'flex: auto', ko: '제 크기에 더 얹어 받기', cat: 'flex', lv: 2, kind: 'val',
    easy: '저마다 제 글만큼 자리를 먼저 갖고, 남는 자리를 똑같이 나눠 얹어요. 긴 칸은 넓고 짧은 칸은 좁은 채로 줄이 꽉 차요.',
    pro: '1 1 auto 를 줄인 말이에요. flex: 1 과는 처음 크기가 달라요. 0 이 아니라 width 나 내용의 크기에서 시작해요. 너비가 40, 80, 120px 인 셋을 300px 에 넣으면, 남는 60px 을 20px 씩 얹어 60, 100, 140px 이 돼요. 자리가 모자라면 큰 칸이 더 많이 줄어요.',
    tips: ['이름의 길이가 제각각인 메뉴를 한 줄에 꽉 채울 때 어울려요. flex: 1 이면 긴 이름만 두 줄이 되기도 해요.', '글이 바뀔 때마다 너비가 달라져요. 숫자가 계속 바뀌는 칸에는 flex: 1 이나 정해 둔 너비가 나아요.'],
    demo: {
      html: '<div class="row"><div class="box"><b>눈</b></div><div class="box"><b>흐림</b></div><div class="box"><b>맑다 흐림</b></div></div>',
      css: '.row { display: flex; width: 216px; outline: 2px solid #16205e; text-align: left; }\n.box { background: #dbe1ff; }\n.box b { display: inline-block; padding: 28px 4px; background: #3451c6; color: #fff; }\n.box:nth-child(2) { background: #f7c3a8; }\n.box:nth-child(2) b { background: #b3400a; }\n.box:nth-child(3) { background: #b9d6c2; }\n.box:nth-child(3) b { background: #4f7a5a; }',
      prop: 'flex', vals: [['auto', '진한 곳은 제 크기, 옅은 곳은 셋이 똑같이 얹어 받은 자리예요'], ['1', '칸은 똑같아지고, 옅은 곳의 너비가 달라져요'], ['none', '얹어 받지 않아서 오른쪽이 비어요']],
    },
    see: ['flex', 'flex-1', 'flex-none', 'flex-basis', 'flex-grow', 'width'],
    kw: '플렉스 오토 글자 길이만큼 내용 크기대로 메뉴 꽉 채우기 1 1 auto 남는 공간 나누기',
  },
  {
    id: 'flex-none', name: 'flex: none', ko: '늘지도 줄지도 않기', cat: 'flex', lv: 2, kind: 'val',
    easy: '자리가 남아도 늘지 않고, 모자라도 줄지 않고 제 크기를 지켜요. 긴 글 옆의 얼굴 사진이나 아이콘이 눌리지 않게 할 때 써요.',
    pro: '0 0 auto 를 줄인 말이에요. 아무것도 안 적었을 때(0 1 auto)와는 줄어들지 않는 것만 달라요. 글이면 줄을 바꾸지 않은 길이가 제 크기예요. 그래서 좁아져도 한 줄로 버티다가 상자 밖으로 넘쳐요. min-width 와 max-width 는 그대로 지켜요.',
    tips: ['옆으로 미는 카드 줄을 만들 때는 카드마다 이 값을 주고, 상자에는 overflow-x: auto 를 줘요.', '크기까지 정하려면 flex: 0 0 120px 처럼 적어요. 이것도 늘거나 줄지 않아요.', '긴 글이 든 칸에는 주지 않아요. 휴대폰에서 화면 밖으로 나가요.'],
    demo: {
      html: '<div class="row"><b class="box">눈</b><b class="box">흐림</b><b class="box">맑다 흐림</b></div><div class="row narrow"><b class="box">눈</b><b class="box">흐림</b><b class="box">맑다 흐림</b></div>',
      css: `.row { display: flex; width: 208px; height: 48px; outline: 2px solid #16205e; background: ${HATCH}; }\n.narrow { width: 104px; margin-top: 18px; }\n.box { align-content: center; padding: 0 5px; background: #3451c6; color: #fff; word-break: keep-all; }\n.box:nth-child(2) { background: #b3400a; }\n.box:nth-child(3) { background: #4f7a5a; }`,
      prop: 'flex', vals: [['none', '넓으면 빗금이 남고, 좁으면 틀 밖으로 나가요'], ['0 1 auto', '안 늘지만 좁으면 줄어요 (초깃값)'], ['auto', '넓으면 채우고 좁으면 줄어요']],
    },
    see: ['flex', 'flex-1', 'flex-auto', 'flex-shrink', 'align-flex-start', 'overflow-auto'],
    kw: '플렉스 논 안줄어들게 찌그러짐 막기 아이콘 눌림 프로필 사진 납작 크기 고정 0 0 auto',
  },
  // ─── 그리드 ───
  {
    id: 'grid-dense', name: 'grid-auto-flow: dense', ko: '빈칸 메우기', cat: 'grid', lv: 3, kind: 'val',
    easy: '앞에 생긴 빈칸을 뒤에 있는 작은 것으로 메워요. 큰 사진과 작은 사진이 섞인 사진첩에 구멍이 안 나게 할 때 써요.',
    pro: '하나를 놓을 때마다 맨 앞으로 돌아가 들어갈 수 있는 첫 자리를 찾아요. 적지 않으면 뒤로만 나아가서, 넓은 것이 못 들어간 자리가 비어 있어요. dense 만 적으면 row dense 와 같고, 세로로 채우려면 column dense 라고 적어요. 바뀌는 것은 보이는 자리뿐이에요. Tab 과 화면 낭독기는 HTML 에 적힌 차례대로 가요.',
    tips: ['날짜나 순위처럼 차례에 뜻이 있으면 쓰지 않아요. 3번이 2번보다 앞에 보일 수 있어요.', '작은 것이 모자라면 빈칸이 남아요. 한 칸짜리를 넉넉히 섞어 둬요.'],
    demo: {
      html: '<div class="box"><b class="w2">1</b><b class="w3">2</b><b class="s">3</b><b class="s">4</b><b class="s">5</b></div>',
      css: `.box { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 34px; gap: 6px; width: 196px; min-height: 114px; padding: 6px; outline: 2px solid #3451c6; background: ${HATCH}; }\n.box b { align-content: center; background: #3451c6; color: #fff; font-size: 16px; }\n.box .s { background: #b3400a; }\n.w2 { grid-column: span 2; }\n.w3 { grid-column: span 3; }`,
      prop: 'grid-auto-flow', vals: [['dense', '3과 4가 첫 줄의 빈칸으로 올라가 메워요'], ['row', '2가 첫 줄에 못 들어가 빈칸이 남아요 (초깃값)']],
    },
    see: ['grid-auto-flow', 'grid-span', 'make-gallery', 'make-masonry', 'order', 'reading-flow'],
    kw: '그리드 덴스 빈공간 채우기 구멍 메우기 빈 칸 없애기 사진첩 배치 테트리스 벤토',
  },
  {
    id: 'grid-span', name: 'grid-column: span 2', ko: '두 칸 차지하기', cat: 'grid', lv: 2, kind: 'val',
    easy: '그리드에서 나란한 칸 둘을 이어 넓게 차지해요. 달력의 이틀짜리 일정이나, 사진첩에서 크게 보일 사진에 써요.',
    pro: '몇 칸에 걸칠지만 정하고 어디서 시작할지는 그리드에 맡겨요. 줄에 남은 칸이 모자라면 다음 줄로 넘어가요. 칸 사이의 gap 도 함께 덮어서, 너비가 칸 둘에 틈 하나를 더한 만큼이에요. 시작할 선까지 정하려면 2 / span 2 처럼 적어요. 세로로 두 칸은 grid-row: span 2 예요.',
    tips: ['좁은 화면에서 열을 하나로 줄일 때는 auto 로 되돌려요. 그대로 두면 안 보이는 열이 하나 더 생겨요.', '줄 전체를 차지하려면 열의 수를 세지 않고 1 / -1 로 적어요. 열의 수를 바꿔도 그대로 맞아요.'],
    demo: {
      html: '<div class="cal"><i>24</i><i>25</i><i>26</i><i>27</i><b class="box">제주 여행</b><b>쉬기</b><b>출근</b></div>',
      css: `.cal { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; width: 204px; min-height: 108px; padding: 6px; align-content: start; ${FRAME} }\n.cal i { padding: 4px 0; background: #dbe1ff; color: #16205e; font-style: normal; }\n.cal b { padding: 6px 0; border-radius: 6px; background: #3451c6; color: #fff; word-break: keep-all; }\n.cal .box { background: #b3400a; }`,
      prop: 'grid-column', vals: [['span 2', '24일부터 이틀을 차지해요'], ['span 3', '사흘을 차지하고, 출근이 다음 줄로 밀려나요'], ['auto', '한 칸만 차지해요 (초깃값)'], ['1 / -1', '줄 전체를 차지해요']],
    },
    see: ['grid-column', 'grid-dense', 'grid-template-columns', 'grid-row', 'display-grid', 'html:make-calendar'],
    kw: '그리드 스팬 칸 합치기 두칸 병합 넓게 차지 colspan 처럼 달력 일정 여러칸 걸치기',
  },
] satisfies CssEntry[]

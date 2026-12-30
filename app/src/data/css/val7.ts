// 값 하나씩 · 커서와 손짓, 스크롤, 만들어 넣는 내용. 커서는 사진에 안 나와서 그 모양을 작은 SVG 로 그려 둬요
import type { CssEntry } from '../../types'
import { PIC, PIC2 } from '../stage'

const ARROW = 'M8 4v19l5-4 3 8 4-2-3-7h6Z'
const CURSORS = {
  arrow: ARROW,
  progress: 'M5 4v15l4-3 2 6 3-1-2-6h5ZM20 13h9M20 28h9M21 14v1q0 3 3.5 5q3.5-2 3.5-5v-1ZM21 27v-1q0-3 3.5-5q3.5 2 3.5 5v1Z',
  text: 'M11 5h10M16 5v22M11 27h10',
  no: 'M16 4a12 12 0 1 0 0 24a12 12 0 1 0 0-24ZM16 6a10 10 0 1 1 0 20a10 10 0 1 1 0-20ZM9 9l14 14',
  menu: 'M4 3v16l4-3 3 7 3-1-3-7h5ZM17 15h14v16H17Z',
  cell: 'M13 5h6v8h8v6h-8v8h-6v-8H5v-6h8Z',
  copy: 'M4 3v16l4-3 3 7 3-1-3-7h5ZM23 17v11M17.5 22.5h11',
  alias: 'M4 3v16l4-3 3 7 3-1-3-7h5ZM18 29q-1-9 8-9M23 15l6 5-6 5Z',
  scroll: 'M16 3l-4 5h8ZM16 29l-4-5h8ZM3 16l5-4v8ZM29 16l-5-4v8ZM16 14a2 2 0 1 0 .1 0Z',
  col: 'M13.5 6v20M18.5 6v20M10 16H7M22 16h3M3 16l5-4v8ZM29 16l-5-4v8Z',
}
const cur = (k: keyof typeof CURSORS, at: string) => `<svg class="cur" viewBox="0 0 32 32" style="${at}"><path d="${CURSORS[k]}"/>${k === 'menu' ? '<path d="M19 19h10M19 23h10M19 27h10" style="stroke: #16205e; stroke-width: 1.6"/>' : ''}</svg>`
const CUR_CSS = `.scene { position: relative; text-align: left; }
.cur { position: absolute; width: 46px; height: 46px; fill: #fff; stroke: #fff; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; filter: drop-shadow(0 0 1px #16205e) drop-shadow(0 0 1px #16205e); pointer-events: none; }
.scene:hover .cur { opacity: 0; }
`

export default [
  // ── 커서
  {
    id: 'cursor-progress', name: 'cursor: progress', ko: '뒤에서 일하는 중', cat: 'ui', lv: 2, kind: 'val',
    easy: '화살표 옆에 작은 모래시계나 도는 동그라미가 붙어요. 뒤에서 불러오는 중이지만 다른 것은 눌러도 된다고 알려요.',
    pro: '날씨를 새로 받아 오는 동안처럼 화면이 멈추지 않는 일에 맞아요. 보통 body 에 걸었다가 끝나면 지워요. 그래도 링크와 단추, 입력 칸 위에서는 저마다의 모양이 나와요. 브라우저나 내 CSS 가 그 요소에 따로 정한 값이 물려받은 값을 이기거든요. 덕분에 링크 위에서는 여전히 손 모양이에요.',
    tips: ['포인터가 멈춰 있으면 모양이 늦게 바뀌는 때가 있어요. 화면에도 불러오는 중이라고 적어 둬요.', '받아 오는 상자에는 aria-busy="true" 를 같이 줘요. 포인터를 못 보는 낭독기에 알리는 쪽이에요.'],
    demo: {
      html: `<div class="scene box">
  <b>오늘의 날씨</b>
  <p>서울 <i></i></p>
  <p>부산 <i></i></p>
  <a href="#">어제 날씨 먼저 보기</a>
  ${cur('progress', 'right: 14px; bottom: 6px; width: 56px; height: 56px')}
</div>`,
      css: `${CUR_CSS}.scene { box-sizing: border-box; width: 236px; padding: 14px 18px; border-radius: 14px; background: #dbe1ff; color: #16205e; }
.scene p { display: flex; align-items: center; gap: 10px; margin: 8px 0; }
.scene i { width: 90px; height: 12px; border-radius: 9px; background: #fff; }
.scene a { color: #2c46ad; font-size: 14px; }`,
      prop: 'cursor',
      hover: true,
      vals: [['progress', '불러오는 중이에요. 링크 위에서는 손이 돼요'], ['wait', '아무것도 못 하고 기다리라는 모양이에요'], ['default', '일하는 중인지 알 수 없어요']],
    },
    see: ['cursor', 'cursor-wait', 'cursor-default', 'make-spinner', 'html:aria-busy', 'make-btn-loading'],
    kw: '로딩 커서 불러오는 중 마우스 모래시계 화살표 백그라운드 작업 프로그레스 빙글빙글',
  },
  {
    id: 'cursor-context-menu', name: 'cursor: context-menu', ko: '오른쪽 클릭 메뉴', cat: 'ui', lv: 3, kind: 'val',
    easy: '화살표에 작은 메뉴 그림이 붙어요. 여기서 마우스 오른쪽 단추를 누르면 따로 만든 메뉴가 나온다고 알려요.',
    pro: '모양만 바꿀 뿐이고 메뉴는 contextmenu 이벤트로 직접 만들어요. 크롬과 파이어폭스는 맥과 리눅스에서만 이 그림을 보여 줘요. 윈도우에서는 보통 화살표가 나와서, 이것 하나로만 알리면 많은 사람이 메뉴가 있는 줄 몰라요. 파일 목록이나 편집기처럼 오른쪽 클릭을 자주 쓰는 화면에서 덤으로 줘요.',
    tips: ['같은 메뉴를 여는 점 셋 단추를 옆에 둬요. 아이폰에서는 길게 눌러도 contextmenu 이벤트가 안 와요.', '글이 많은 곳에는 쓰지 말아요. 복사와 맞춤법이 든 브라우저의 메뉴를 가로막게 돼요.'],
    demo: {
      html: `<div class="scene">
  <div class="box">제주 사진.jpg</div>
  <ul><li>열기</li><li>이름 바꾸기</li><li>지우기</li></ul>
  ${cur('menu', 'left: 84px; top: 26px; width: 56px; height: 56px')}
</div>`,
      css: `${CUR_CSS}.scene { width: 240px; height: 146px; }
.box { padding: 14px 16px 46px; border-radius: 12px; background: #dbe1ff; color: #16205e; font-weight: 700; }
ul { position: absolute; right: 0; bottom: 0; width: 104px; margin: 0; padding: 6px 0; list-style: none; border: 1px solid #9aa5c4; border-radius: 9px; background: #fff; font-size: 14px; }
li { padding: 4px 12px; }`,
      prop: 'cursor',
      hover: true,
      vals: [['context-menu', '오른쪽 단추에 메뉴가 있다고 알려요'], ['default', '메뉴가 있는지 알 수 없어요'], ['pointer', '왼쪽 단추로 누르라는 손이에요']],
    },
    see: ['cursor', 'cursor-default', 'js:event-contextmenu', 'js:make-context-menu', 'make-dropdown', 'cursor-pointer'],
    kw: '우클릭 메뉴 커서 마우스 오른쪽 버튼 컨텍스트 메뉴 파일 목록 메뉴 그림 화살표',
  },
  {
    id: 'cursor-cell', name: 'cursor: cell', ko: '표 칸 고르는 십자', cat: 'ui', lv: 3, kind: 'val',
    easy: '두툼한 더하기 모양으로 바뀌어요. 누르거나 끌어서 표의 칸을 골라내는 곳, 곧 계산표나 시간표 화면에 써요.',
    pro: '가는 십자인 crosshair 는 한 점을 겨누는 모양이고, 이 값은 칸을 통째로 고르는 모양이에요. 글자가 든 칸에서 특히 쓸모 있어요. 그냥 두면 글자 위에서 막대로 바뀌어 글을 고르라는 뜻처럼 보여요. 칸을 고르는 중이 아니라 고치는 중이라면 그 칸만 text 로 바꿔요. 고르는 기능과 고른 칸의 색은 따로 만들어요.',
    tips: ['끌어서 고를 때 글자까지 파랗게 골라지면 표에 user-select: none 을 줘요.', '보기만 하는 표에는 쓰지 말아요. 칸을 누르면 무엇이 될 것처럼 보여요.'],
    demo: {
      html: `<div class="scene">
  <table class="box">
    <tr><th>요일</th><th>서울</th><th>부산</th><th>제주</th></tr>
    <tr><th>월</th><td>18</td><td class="on">20</td><td class="on">21</td></tr>
    <tr><th>화</th><td>16</td><td class="on">19</td><td class="on">22</td></tr>
    <tr><th>수</th><td>15</td><td>18</td><td>20</td></tr>
  </table>
  ${cur('cell', 'left: 178px; top: 74px')}
</div>`,
      css: `${CUR_CSS}.scene { width: 240px; }
table { width: 100%; border-collapse: collapse; background: #fff; color: #1b1d22; text-align: center; user-select: none; }
th, td { width: 25%; height: 34px; padding: 0; border: 1px solid #b9c1d6; }
th { background: #eceff7; font-size: 14px; }
.on { background: #c3cefb; }`,
      prop: 'cursor',
      hover: true,
      vals: [['cell', '칸을 골라요'], ['crosshair', '한 점을 겨누는 가는 십자예요'], ['text', '칸 속의 글자를 고르는 막대예요']],
    },
    see: ['cursor', 'cursor-crosshair', 'cursor-text', 'user-select', 'html:table', 'html:role-grid'],
    kw: '엑셀 커서 표 칸 선택 스프레드시트 두꺼운 십자 플러스 셀 드래그 선택 시간표',
  },
  {
    id: 'cursor-vertical-text', name: 'cursor: vertical-text', ko: '눕힌 글자 막대', cat: 'ui', lv: 3, kind: 'val',
    easy: '글자를 고르는 막대가 옆으로 누워요. 위에서 아래로 쓴 글을 고를 수 있다고 알려요.',
    pro: 'writing-mode 로 세로쓰기를 한 글이라면 적지 않아도 돼요. 초깃값 auto 가 글의 방향을 보고 막대를 눕혀 주거든요. 직접 적는 때는 브라우저가 모르게 눕힌 글이에요. rotate 로 90도 돌린 제목은 브라우저에게는 여전히 가로글이라 세운 막대가 나와요. 글자를 그림처럼 직접 그린 편집기도 마찬가지예요.',
    tips: ['세로로 세운 탭이나 단추의 글에는 주지 말아요. 누르는 것이니 pointer 나 default 가 맞아요.', '맨 위의 body 에 주면 가로글까지 눕힌 막대가 돼요. 세로글에만 줘요.'],
    demo: {
      html: `<div class="scene">
  <p class="box">바람 부는 제주<br>바다를 따라<br><mark>천천히</mark> 걸었다</p>
  ${cur('text', 'left: 54px; top: 34px; rotate: 90deg; width: 56px; height: 56px')}
</div>`,
      css: `${CUR_CSS}.scene { display: grid; place-items: center; width: 200px; height: 148px; border-radius: 12px; background: #fffdf0; }
.box { margin: 0; writing-mode: vertical-rl; color: #1b1d22; font-size: 19px; line-height: 1.9; }
mark { background: #b9c8ff; }`,
      prop: 'cursor',
      hover: true,
      vals: [['vertical-text', '막대가 누워서 세로글에 맞아요'], ['text', '가로로 쓴 글에 맞는 세운 막대예요'], ['auto', '세로쓰기 글이면 저절로 눕혀 줘요 (초깃값)']],
    },
    see: ['cursor', 'cursor-text', 'writing-mode', 'make-text-vertical', 'text-orientation', 'rotate'],
    kw: '세로쓰기 커서 세로 글자 선택 누운 막대 버티컬 텍스트 세로글 마우스 모양',
  },
  {
    id: 'cursor-copy', name: 'cursor: copy', ko: '복사된다는 더하기', cat: 'ui', lv: 2, kind: 'val',
    easy: '화살표에 더하기 표시가 붙어요. 누르면 복사되는 예약 번호나, 끌어다 놓으면 하나 더 생기는 것에 써요.',
    pro: '이미지나 링크를 끄는 동안에는 이 값이 안 나와요. 브라우저의 끌어 놓기가 포인터를 맡기 때문이에요. 그때는 dragover 에서 event.dataTransfer.dropEffect 를 copy 로 정하면 같은 표시가 나와요. 포인터 이벤트로 직접 만든 끌기에서는 이 값이 그대로 들어요. Alt 키를 누르는 동안만 복사라면 키를 누를 때 클래스를 바꿔 옮기기 모양과 갈아 끼워요.',
    tips: ['누르기 전의 약속일 뿐이에요. 누른 뒤에는 복사했다는 글을 꼭 보여 줘요.', '누르면 복사되는 글은 button 으로 만들어요. div 에 주면 키보드로는 복사할 수 없어요.'],
    demo: {
      html: `<div class="scene">
  <small>예약 번호</small>
  <button class="box">JEJU-1807</button>
  <p>누르면 복사돼요</p>
  ${cur('copy', 'right: 6px; top: 52px; width: 56px; height: 56px')}
</div>`,
      css: `${CUR_CSS}.scene { width: 230px; text-align: center; }
.box { width: 100%; margin: 6px 0; padding: 16px 0; border: 2px dashed #3451c6; border-radius: 12px; background: #fff; color: #16205e; font: 700 24px monospace; }
.scene p { margin: 0; font-size: 14px; }`,
      prop: 'cursor',
      hover: true,
      vals: [['copy', '누르면 복사된다고 알려요'], ['pointer', '누를 수 있다는 것만 알려요'], ['alias', '바로 가기를 만든다는 화살표예요']],
    },
    see: ['cursor', 'cursor-alias', 'cursor-no-drop', 'js:clipboard', 'js:event-drag', 'select-all'],
    kw: '복사 커서 플러스 달린 화살표 클립보드 복사하기 끌어서 복제 드래그 복사 카피',
  },
  {
    id: 'cursor-alias', name: 'cursor: alias', ko: '바로 가기 화살표', cat: 'ui', lv: 3, kind: 'val',
    easy: '화살표에 휜 화살표가 붙어요. 끌어다 놓으면 원본은 그대로 있고 그리로 가는 바로 가기만 생긴다고 알려요.',
    pro: '옮기기는 move, 하나 더 만들기는 copy, 이어 두기만 하는 것은 이 값이에요. 원본을 고치면 놓은 쪽에서도 바뀌는 것에 알맞아요. 즐겨찾기 줄에 여행 글을 끌어다 두는 화면이 그런 예예요. 브라우저의 끌어 놓기를 쓸 때는 CSS 대신 dropEffect 를 link 로 정해요. 새 창으로 열리는 링크의 표시로 쓰는 사이트도 있지만 뜻이 달라 헷갈려요.',
    tips: ['뜻을 아는 사람이 적은 모양이에요. 놓을 자리에 바로 가기 만들기라고 글도 띄워요.', '보통 링크는 손 모양인 pointer 로 둬요. 링크마다 이것을 주면 끌어야 하는 줄 알아요.'],
    demo: {
      html: `<div class="scene">
  <div class="box">제주 여행 기록</div>
  <p><i>↗</i>제주 여행 기록</p>
  <small>바로 가기</small>
  ${cur('alias', 'left: 158px; top: 38px; width: 58px; height: 58px')}
</div>`,
      css: `${CUR_CSS}.scene { width: 236px; height: 146px; }
.box { width: 150px; padding: 16px; border-radius: 12px; background: #3451c6; color: #fff; font-weight: 700; }
.scene p { width: 158px; margin: 24px 0 4px 34px; padding: 10px 12px; box-sizing: border-box; border: 2px dashed #3451c6; border-radius: 10px; background: #fff; color: #16205e; font-size: 14px; }
.scene i { margin-right: 8px; color: #b3400a; font-style: normal; font-weight: 700; }
small { margin-left: 34px; }`,
      prop: 'cursor',
      hover: true,
      vals: [['alias', '바로 가기만 만든다고 알려요'], ['copy', '똑같은 것이 하나 더 생겨요'], ['move', '원본이 통째로 옮겨 가요']],
    },
    see: ['cursor', 'cursor-copy', 'cursor-move', 'cursor-no-drop', 'js:event-drag', 'html:attr-draggable'],
    kw: '바로가기 커서 링크 만들기 별칭 단축 아이콘 휜 화살표 에일리어스 즐겨찾기 끌어놓기',
  },
  {
    id: 'cursor-no-drop', name: 'cursor: no-drop', ko: '여기에는 못 놓아요', cat: 'ui', lv: 3, kind: 'val',
    easy: '금지 표시로 바꿔서, 끌고 온 것을 이 자리에는 놓을 수 없다고 알려요. 꽉 찬 칸이나 종류가 안 맞는 칸에 써요.',
    pro: 'not-allowed 는 이 동작이 아예 안 된다는 뜻이고, 이 값은 여기만 아니면 된다는 뜻이에요. 그림은 똑같이 나오는 기기가 많아요. 그래서 되는 칸에 grabbing 이나 copy 를 주고 안 되는 칸과 견줘지게 해야 뜻이 살아요. 브라우저의 끌어 놓기에서는 dragover 를 preventDefault() 하지 않은 자리가 저절로 못 놓는 자리가 돼요.',
    tips: ['포인터만 바꾸면 왜 안 되는지 몰라요. 꽉 찼어요처럼 까닭을 칸 안에 적어요.', '손가락 끌기에서는 포인터가 없어요. 안 되는 칸의 색도 같이 흐리게 해요.'],
    demo: {
      html: `<div class="scene">
  <p><b>1호차</b>빈자리 2</p>
  <p class="full box"><b>2호차</b>꽉 찼어요</p>
  <i>봄</i>
  ${cur('no', 'left: 182px; top: 78px; width: 54px; height: 54px')}
</div>`,
      css: `${CUR_CSS}.scene { display: flex; gap: 12px; width: 244px; }
.scene p { flex: 1; height: 112px; margin: 0; padding: 14px; box-sizing: border-box; border: 3px dashed #4f7a5a; border-radius: 14px; background: #e3f3e2; color: #1b1d22; font-size: 14px; }
.scene .full { border-color: #8a8f9d; background: #d5d8e0; }
.scene b { display: block; font-size: 18px; }
.scene i { position: absolute; left: 150px; top: 72px; width: 44px; border-radius: 9px; background: #ffd65a; color: #16205e; font-style: normal; font-weight: 700; line-height: 38px; text-align: center; rotate: -6deg; pointer-events: none; }`,
      prop: 'cursor',
      hover: true,
      vals: [['no-drop', '이 칸에는 놓을 수 없어요'], ['grabbing', '쥔 손이라 놓아도 될 것 같아요'], ['copy', '놓으면 하나 더 생긴다는 뜻이에요']],
    },
    see: ['cursor', 'cursor-not-allowed', 'cursor-grab', 'cursor-copy', 'js:event-drag', 'js:make-drag-sort'],
    kw: '드롭 금지 놓을 수 없음 커서 금지 표시 드래그 앤 드롭 안되는 자리 노드롭 끌어놓기 막기',
  },
  {
    id: 'cursor-all-scroll', name: 'cursor: all-scroll', ko: '사방으로 굴리기', cat: 'ui', lv: 3, kind: 'val',
    easy: '네 방향 화살표로 바꿔서, 위아래와 옆 어느 쪽으로든 밀어 볼 수 있다고 알려요. 화면보다 큰 지도나 설계도에 써요.',
    pro: '휠을 꾹 누르면 뜨는 자동 스크롤 표시와 닮았어요. 요즘은 붙잡아 끄는 지도에 편 손인 grab 을 더 많이 써요. 이 값은 포인터를 둔 쪽으로 화면이 흘러가는 것처럼, 쥐지 않고 움직이는 화면에 어울려요. 그림이 move 와 같은 기기가 많아서, 물건을 옮기는 화면과 섞어 쓰면 구분이 안 돼요.',
    tips: ['위아래로만 굴러가는 상자에는 쓰지 말아요. 옆에도 볼 것이 있는 줄 알아요.', '모양만 바뀌어요. 밀어 보는 기능은 overflow: auto 나 포인터 이벤트로 만들어요.'],
    demo: {
      html: `<div class="scene box">
  <div class="map"><b>한라산</b></div>
  ${cur('scroll', 'left: 88px; top: 44px; width: 62px; height: 62px')}
</div>`,
      css: `${CUR_CSS}.scene { width: 238px; height: 148px; overflow: hidden; border: 3px solid #16205e; box-sizing: border-box; }
.map { position: absolute; inset: -40px -60px; background: linear-gradient(28deg, #0000 47%, #fff 0 50%, #0000 0), linear-gradient(-52deg, #0000 58%, #fff 0 61%, #0000 0), radial-gradient(circle at 70% 34%, #7fb58a 34px, #0000 35px), radial-gradient(circle at 24% 74%, #8ab6ea 50px, #0000 51px), #cfe3c4; }
.map b { position: absolute; left: 218px; top: 66px; color: #16205e; font-size: 14px; }`,
      prop: 'cursor',
      hover: true,
      vals: [['all-scroll', '사방으로 볼 것이 더 있어요'], ['grab', '붙잡아 끌라는 편 손이에요'], ['default', '움직이는 지도인지 몰라요']],
    },
    see: ['cursor', 'cursor-grab', 'cursor-move', 'overflow-scroll', 'js:make-drag-scroll', 'touch-none'],
    kw: '지도 커서 네 방향 화살표 스크롤 커서 상하좌우 이동 올스크롤 자동 스크롤 휠 클릭',
  },
  {
    id: 'cursor-col-resize', name: 'cursor: col-resize', ko: '칸 너비 조절 막대', cat: 'ui', lv: 2, kind: 'val',
    easy: '세로 막대에 좌우 화살표가 달린 모양이에요. 표의 칸 사이나 나란한 두 화면의 경계를 끌면 너비가 바뀐다고 알려요.',
    pro: '하나가 커지면 옆이 그만큼 줄어드는 경계에 써요. 상자 하나의 크기만 바꾸는 손잡이라면 ew-resize 가 맞아요. 위아래로 나뉜 화면의 경계에는 눕힌 모양인 row-resize 를 줘요. 빠르게 끌면 포인터가 선을 벗어나요. setPointerCapture() 로 붙잡으면 벗어나도 이벤트가 경계로 와요. 모양까지 지키려면 끄는 동안 body 에도 같은 값을 걸어 둬요.',
    tips: ['경계에 role="separator" 와 tabindex="0" 을 주고, 좌우 화살표 키로도 너비가 바뀌게 해요.', '끄는 동안 양쪽의 글이 파랗게 골라지지 않게 user-select: none 을 잠깐 걸어요.'],
    demo: {
      html: `<div class="scene">
  <p>서울<br>부산<br><b>제주</b></p>
  <i class="box"></i>
  <p class="wide"><b>제주</b><br>맑고 바람이<br>조금 불어요.</p>
  ${cur('col', 'left: 62px; top: 46px; width: 58px; height: 58px')}
</div>`,
      css: `${CUR_CSS}.scene { display: flex; width: 240px; height: 144px; border: 1px solid #b9c1d6; border-radius: 12px; overflow: hidden; }
.scene p { width: 86px; margin: 0; padding: 14px; box-sizing: border-box; background: #dbe1ff; color: #16205e; line-height: 1.8; }
.scene .wide { flex: 1; padding-left: 26px; background: #fff; }
.box { width: 10px; background: #3451c6; }`,
      prop: 'cursor',
      hover: true,
      vals: [['col-resize', '경계를 좌우로 끌어요'], ['row-resize', '위아래로 나뉜 화면의 경계에 써요'], ['ew-resize', '상자 하나의 너비를 바꾸는 화살표예요']],
    },
    see: ['cursor', 'cursor-resize', 'html:role-separator', 'js:pointer-capture', 'resize', 'table-fixed'],
    kw: '표 열 너비 조절 커서 칸 넓히기 화면 분할 경계 끌기 스플리터 row-resize 행 높이 컬럼 리사이즈',
  },
  {
    id: 'cursor-default', name: 'cursor: default', ko: '늘 보통 화살표', cat: 'ui', lv: 2, kind: 'val',
    easy: '무엇 위에 있든 보통 화살표로 둬요. 탭이나 이름표처럼 글자가 있어도 글을 고르는 자리가 아닌 곳에 써요.',
    pro: '초깃값은 이 값이 아니라 auto 예요. auto 는 글자 위에서 막대로 바뀌고, 이 값은 글자 위에서도 화살표 그대로예요. 브라우저는 button 과 select 에 이 값을 미리 줘서, 단추에 손 모양이 저절로 나오지 않아요. pointer 를 건 카드 안에 누를 수 없는 부분이 있으면, 물려받은 손 모양을 끊는 데도 써요.',
    tips: ['막대를 없애려고 주었다면 고르기도 막을지 생각해요. 이 값만으로는 글이 여전히 골라져요.', '읽는 글에는 주지 말아요. 막대가 안 나오면 복사할 수 없는 글로 보여요.'],
    demo: {
      html: `<div class="scene">
  <p><b class="box">여행 준비</b><small>이름표</small></p>
  <p>우산과 충전기를 챙겨요.<small>읽는 글</small></p>
  ${cur('arrow', 'left: 108px; top: 14px; width: 52px; height: 52px')}
  ${cur('text', 'left: 116px; top: 84px')}
</div>`,
      css: `${CUR_CSS}.scene { width: 240px; }
.scene p { position: relative; margin: 0 0 14px; padding: 14px; border-radius: 12px; background: #f0f2f8; color: #1b1d22; line-height: 34px; }
.scene p:last-of-type { margin: 0; }
.box { display: inline-block; padding: 0 16px; border-radius: 99px; background: #16205e; color: #fff; }
small { position: absolute; right: 12px; top: 0; line-height: 24px; }`,
      prop: 'cursor',
      hover: true,
      vals: [['default', '글자 위에서도 화살표예요'], ['auto', '글자 위라서 막대로 바뀌어요 (초깃값)'], ['pointer', '누르면 무엇이 될 것 같아요']],
    },
    see: ['cursor', 'cursor-text', 'cursor-pointer', 'user-select', 'cursor-not-allowed', 'html:button'],
    kw: '기본 커서 화살표 글자 위 막대 안나오게 디폴트 커서 원래대로 손 모양 없애기 버튼 커서',
  },

  // ── 손짓과 고르기
  {
    id: 'touch-none', name: 'touch-action: none', ko: '손짓 다 넘겨받기', cat: 'ui', lv: 3, kind: 'val',
    easy: '손가락으로 밀어도 화면이 굴러가거나 커지지 않아요. 서명 칸이나 그림판처럼 손가락의 움직임을 내가 다 받아야 하는 곳에 써요.',
    pro: '이 값이 없으면 선을 몇 픽셀 긋다가 브라우저가 스크롤로 알아듣고 pointercancel 을 보내요. 그 뒤로는 pointermove 가 끊겨서 서명이 중간에 잘려요. 손가락이 닿는 순간의 값으로 정해지니, 누른 뒤에 JS 로 바꾸면 늦어요. 처음부터 CSS 에 적어 둬요. pointermove 에서 preventDefault() 를 불러도 이 스크롤은 안 막혀요.',
    tips: ['화면을 꽉 채운 칸에 주면 그 칸을 벗어나 굴릴 길이 없어져요. 옆에 손가락이 지나갈 자리를 남겨요.', '한 방향으로만 끄는 것은 none 대신 pan-y 를 줘요. 옆으로는 내가 받고 위아래 스크롤은 남아요.'],
    html: `<div class="pad ok">
  <svg viewBox="0 0 220 60">
    <path d="M14 40Q34 0 44 30T80 26T112 32T146 24T206 34"/>
  </svg>
  <small>none: 끝까지 그려져요</small>
</div>
<div class="pad">
  <svg viewBox="0 0 220 60">
    <path d="M14 40Q34 0 44 30T80 26"/>
  </svg>
  <small>없으면: 화면이 밀리고 선이 끊겨요</small>
</div>`,
    code: `.pad {
  width: 260px;
  margin-bottom: 10px;
  border: 2px dashed #b3400a;
  border-radius: 12px;
  background: #fff;
  color: #1b1d22;
  text-align: center;
}
.ok {
  border: 2px solid #3451c6;
  touch-action: none;
}
path {
  fill: none;
  stroke: #16205e;
  stroke-width: 5;
  stroke-linecap: round;
}`,
    see: ['touch-action', 'touch-manipulation', 'js:make-signature', 'js:event-pointer', 'js:pointer-capture', 'idea-hover-touch'],
    kw: '모바일 드래그 화면 같이 움직임 서명 패드 끊김 포인터 캔슬 pointercancel 그림판 터치 스크롤 막기',
  },
  {
    id: 'touch-manipulation', name: 'touch-action: manipulation', ko: '두 번 눌러도 안 커지기', cat: 'ui', lv: 2, kind: 'val',
    easy: '빠르게 두 번 눌러도 화면이 확대되지 않아요. 사람 수를 더하고 빼는 단추처럼 연달아 누르는 것에 줘요.',
    pro: 'pan-x pan-y pinch-zoom 을 한 낱말로 적은 것이에요. 밀어서 굴리기와 두 손가락 확대는 그대로 남아서, 글을 키워 보는 사람을 막지 않아요. 화면 전체에 주어도 괜찮은 까닭이에요. 예전에는 브라우저가 두 번째 누름을 기다리느라 click 이 0.3초쯤 늦었어요. 요즘은 viewport 에 width=device-width 를 적은 페이지라면 이 값이 없어도 안 늦어요.',
    tips: ['확대를 막겠다고 meta viewport 에 user-scalable=no 를 적지 말아요. 두 손가락 확대까지 막으려는 거라 눈이 나쁜 사람이 못 읽어요.', '단추 하나하나보다 button, a 에 한꺼번에 적어 두면 빠뜨리지 않아요.'],
    html: `<div class="count">
  <button type="button" aria-label="한 명 빼기">−</button>
  <output>4명</output>
  <button type="button" aria-label="한 명 더하기">+</button>
</div>
<p>톡톡 두 번 눌러도 그대로예요</p>`,
    code: `button {
  touch-action: manipulation;
  width: 64px;
  height: 64px;
  border: 0;
  border-radius: 50%;
  background: #3451c6;
  color: #fff;
  font-size: 34px;
}
button:active { background: #16205e; }
.count {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 250px;
  padding: 12px;
  border-radius: 99px;
  background: #dbe1ff;
}
output {
  color: #16205e;
  font-size: 30px;
  font-weight: 700;
}`,
    see: ['touch-action', 'touch-none', 'make-number-stepper', 'html:meta-viewport', 'idea-hover-touch', 'html:idea-touch-target'],
    kw: '더블탭 확대 막기 두 번 누르면 커짐 아이폰 확대 방지 300ms 지연 연타 버튼 매니퓰레이션',
  },
  {
    id: 'select-all', name: 'user-select: all', ko: '한 번에 통째로 고르기', cat: 'ui', lv: 2, kind: 'val',
    easy: '한 번만 눌러도 안의 글이 처음부터 끝까지 골라져요. 예약 번호나 계좌처럼 한 글자도 빠뜨리면 안 되는 글에 써요.',
    pro: '빈칸이나 줄표가 든 번호는 두 번 눌러도 토막만 골라져요. 이 값을 주면 누르는 곳이 어디든 요소 전체가 한 덩어리로 골라져요. 안에 든 다른 요소의 글도 함께예요. 고르기만 할 뿐 복사는 아직 안 된 것이라, 복사 키를 눌러야 해요. 일부만 고르고 싶은 사람도 있으니 긴 글이나 코드 여러 줄에는 주지 않아요.',
    tips: ['누를 때마다 다 골라져서 답답할 수 있어요. 복사 단추를 옆에 두고 이 값은 덤으로 줘요.', '사파리 27.3 보다 앞선 판까지 챙기려면 -webkit-user-select: all 을 같이 적어요.', '입력 칸 안의 글에는 크롬과 파이어폭스에서 안 들어요. 거기서는 초점이 올 때 select() 를 불러요.'],
    demo: {
      html: `<div class="ticket">
  <small>예약 번호를 눌러 봐요</small>
  <p class="box">JEJU 1807 42</p>
  <span>18일 아침 비행기</span>
</div>`,
      css: `.ticket { width: 236px; padding: 14px 0; border-radius: 14px; background: #fff; color: #1b1d22; box-shadow: inset 0 0 0 2px #3451c6; }
.box { width: max-content; margin: 8px auto; padding: 2px 6px; font: 700 25px monospace; }
.box[style*="all"] { background: #a9bffc; }
.box[style*="text"] { background: linear-gradient(90deg, #0000 41%, #a9bffc 0 73%, #0000 0); }
.box::selection { background: #3451c6; color: #fff; }`,
      prop: 'user-select',
      vals: [['all', '어디를 눌러도 번호가 통째로 골라져요'], ['text', '두 번 누르면 가운데 토막만 골라져요'], ['none', '눌러도 끌어도 골라지지 않아요']],
    },
    see: ['user-select', 'cursor-copy', 'js:clipboard', 'selection', 'js:input-selection', 'cursor-text'],
    kw: '전체 선택 한번에 선택 클릭하면 전체 복사 계좌번호 복사 유저 셀렉트 올 번호 통째로 드래그',
  },
  {
    id: 'resize-vertical', name: 'resize: vertical', ko: '아래로만 늘리기', cat: 'ui', lv: 2, kind: 'val',
    easy: '글 적는 칸을 위아래로만 늘이고 줄일 수 있게 해요. 옆으로는 안 늘어나니 칸이 화면 밖으로 삐져나오지 않아요.',
    pro: '긴 글을 적는 사람은 칸을 키울 수 있고 화면의 짜임은 그대로 남아요. 그래서 textarea 에 가장 많이 써요. 손잡이를 끌면 브라우저가 그 요소의 style 에 height 를 px 로 적어요. 그 뒤로는 CSS 의 높이 규칙이 져요. 글에 맞춰 저절로 늘어나는 field-sizing: content 도 손으로 끈 다음부터는 멈춰요.',
    tips: ['min-height 를 같이 줘요. 안 그러면 한 줄도 안 보일 만큼 줄일 수 있어요.', '아이폰에는 손잡이가 안 나와요. 휴대폰을 생각해 처음부터 네댓 줄은 보이게 rows 를 정해요.'],
    demo: {
      html: `<div class="form">
  <b>여행 일기</b>
  <textarea class="box" aria-label="여행 일기">제주에 내리니 비가 그쳤어요.</textarea>
  <i></i>
</div>`,
      css: `.form { position: relative; width: 236px; height: 148px; text-align: left; }
.box { display: block; box-sizing: border-box; width: 190px; height: 74px; min-height: 48px; max-height: 118px; max-width: 236px; margin: 6px 0 0; padding: 10px; border: 2px solid #3451c6; border-radius: 0; background: #fff; color: #1b1d22; font: inherit; }
.form i { position: absolute; background: #b3400a; }
.box[style*="vertical"] + i { left: 184px; top: 108px; width: 24px; height: 38px; clip-path: polygon(50% 0, 100% 30%, 65% 30%, 65% 70%, 100% 70%, 50% 100%, 0 70%, 35% 70%, 35% 30%, 0 30%); }
.box[style*="horizontal"] + i { left: 196px; top: 82px; width: 38px; height: 24px; clip-path: polygon(0 50%, 30% 0, 30% 35%, 70% 35%, 70% 0, 100% 50%, 70% 100%, 70% 65%, 30% 65%, 30% 100%); }`,
      prop: 'resize',
      vals: [['vertical', '오른쪽 아래를 끌면 높이만 바뀌어요'], ['horizontal', '너비만 바뀌어요'], ['none', '손잡이가 없어요']],
    },
    see: ['resize', 'resize-none', 'sizing-content', 'html:textarea', 'min-height', 'webkit-resizer'],
    kw: '텍스트에어리어 세로만 늘리기 가로 막기 크기 조절 손잡이 높이만 입력창 늘어남 리사이즈 버티컬',
  },
  {
    id: 'resize-none', name: 'resize: none', ko: '손잡이 없애기', cat: 'ui', lv: 2, kind: 'val',
    easy: '글 적는 칸의 오른쪽 아래 손잡이를 없애서 크기를 못 바꾸게 해요. 대화창의 보내기 칸처럼 자리가 딱 정해진 곳에 써요.',
    pro: 'textarea 에는 브라우저가 손잡이를 미리 달아 둬요. 다른 요소는 이 값이 초깃값이라 적을 까닭이 없어요. 손잡이를 없애면 긴 글을 넓게 보며 쓸 길이 사라져요. 그래서 칸이 저절로 커지게 하는 방법과 짝을 지어요. field-sizing: content 에 max-height 를 주면 몇 줄까지는 커지고 그 뒤로는 안에서 굴러가요.',
    tips: ['보기 싫다는 까닭만으로 없애지 말아요. 긴 글을 받는 칸이라면 vertical 이 친절해요.', '손잡이의 모양이 거슬리는 것이면 크롬과 사파리에서는 ::-webkit-resizer 로 바꿔 그려요.'],
    demo: {
      html: `<div class="chat">
  <p>우산 챙겼어요?</p>
  <div class="bar"><textarea class="box" aria-label="답장">네, 두 개요!</textarea><b>보내기</b></div>
</div>`,
      css: `.chat { box-sizing: border-box; width: 244px; padding: 14px 12px 12px; border-radius: 16px; background: #dbe1ff; text-align: left; }
.chat p { width: max-content; margin: 0 0 16px; padding: 8px 14px; border-radius: 4px 14px 14px; background: #fff; color: #1b1d22; }
.bar { display: flex; gap: 8px; align-items: end; }
.box { box-sizing: border-box; flex: 1; min-width: 0; height: 56px; max-height: 80px; padding: 8px 10px; border: 0; border-radius: 0; background: #fff; color: #1b1d22; font: inherit; }
.box::-webkit-resizer { background: repeating-linear-gradient(-45deg, #b3400a 0 2px, #ffe0cf 0 5px); }
.bar b { padding: 0 12px; border-radius: 12px; background: #3451c6; color: #fff; font-size: 14px; line-height: 56px; }`,
      prop: 'resize',
      vals: [['none', '구석이 깨끗하고 크기가 안 바뀌어요'], ['both', '구석의 손잡이로 가로세로 다 바뀌어요'], ['vertical', '손잡이는 있지만 높이만 바뀌어요']],
    },
    see: ['resize', 'resize-vertical', 'sizing-content', 'webkit-resizer', 'html:textarea', 'max-height'],
    kw: '텍스트에어리어 크기 고정 손잡이 제거 드래그 막기 입력창 늘어나지 않게 리사이즈 없애기 빗금',
  },

  // ── 스크롤
  {
    id: 'snap-mandatory', name: 'scroll-snap-type: x mandatory', ko: '한 장씩 딱 멈추기', cat: 'ui', lv: 2, kind: 'val', since: 2022,
    easy: '옆으로 밀면 늘 사진 한 장이 자리에 딱 맞게 멈춰요. 두 장 사이에 어정쩡하게 걸리는 일이 없어요. 사진 넘기기나 소개 화면에 써요.',
    pro: '손을 떼면 언제나 가장 가까운 맞춤 자리로 가요. 세게 밀면 여러 장을 건너뛰는데, 자식에 scroll-snap-stop: always 를 주면 한 번에 한 장만 넘어가요. 처음 열릴 때부터 맞춰지니 첫 자식 앞에 제목을 두면 그것을 지나친 채로 열려요. 사진이 새로 끼어들거나 화면을 돌려도 보던 장에 다시 맞춰져요.',
    tips: ['세로로 긴 글에 y mandatory 를 주면 읽던 자리에서 자꾸 끌려가요. 글에는 proximity 가 맞아요.', '맞춤 자리가 없는 자식은 멈춰서 볼 수 없어요. 마지막의 더 보기 칸에도 scroll-snap-align 을 줘요.', '마우스만 있는 사람을 위해 앞뒤 단추를 같이 둬요. scrollBy() 로 옮겨도 자리에 맞춰 멈춰요.'],
    demo: {
      html: `<div class="box" tabindex="0">
  <b>제주에서<br>본 것</b>
  <img src="${PIC}" alt="산">
  <img src="${PIC2}" alt="밤 하늘">
  <img src="${PIC}" alt="산">
</div>`,
      css: `.box { display: flex; gap: 12px; width: 244px; height: 140px; overflow-x: auto; border-radius: 14px; background: #16205e; }
.box b { flex: none; width: 104px; align-self: center; color: #fff; font-size: 20px; text-align: center; }
.box img { flex: none; width: 200px; height: 116px; margin: 12px 0; border-radius: 10px; object-fit: cover; scroll-snap-align: center; }`,
      prop: 'scroll-snap-type',
      vals: [['x mandatory', '열릴 때부터 사진이 한가운데에 맞아요'], ['none', '맨 앞에서 열리고 아무 데서나 멈춰요 (초깃값)'], ['x proximity', '가까이 왔을 때만 사진에 맞춰요']],
    },
    see: ['scroll-snap-type', 'snap-proximity', 'scroll-snap-align', 'scroll-snap-stop', 'idea-scroll-snap', 'make-scroll-row'],
    kw: '캐러셀 슬라이드 한 장씩 넘기기 스와이프 가로 스크롤 멈춤 맨더토리 사진 넘기기 갤러리 css만으로',
  },
  {
    id: 'snap-proximity', name: 'scroll-snap-type: x proximity', ko: '가까우면 맞추기', cat: 'ui', lv: 3, kind: 'val', since: 2022,
    easy: '맞춤 자리 가까이에서 멈췄을 때만 살짝 끌어당겨요. 멀리서 멈추면 그대로 둬요. 시간마다 날씨가 이어지는 긴 띠에 잘 맞아요.',
    pro: '세기를 안 적으면 이 값이에요. 얼마나 가까워야 당기는지는 브라우저가 정하고 CSS 로는 못 바꿔요. 그래서 꼭 맞아야 하는 화면에는 믿고 쓸 수 없어요. 맞춤 자리를 모든 칸에 두기보다 아침 6시, 낮 12시처럼 마디가 되는 곳에만 두면 사이는 자유롭고 마디에서만 붙어요. 상자보다 넓은 칸이 섞여 있어도 가운데를 읽는 데 방해가 안 돼요.',
    tips: ['해 봐도 차이를 못 느끼면 맞춤 자리에서 너무 멀리 멈춘 거예요. 마디 바로 앞에서 손을 떼 봐요.', '붙은 머리글이 있으면 scroll-padding 을 그 너비만큼 줘요. 안 그러면 맞춘 칸이 밑에 숨어요.'],
    demo: {
      html: `<div class="box" tabindex="0">
  <i>5시</i><i class="stop">6시<b>16도</b></i><i>7시</i><i>8시</i><i>9시</i><i>10시</i><i>11시</i><i class="stop">12시<b>21도</b></i><i>13시</i><i>14시</i><i>15시</i><i>16시</i><i>17시</i><i class="stop">18시<b>18도</b></i><i>19시</i><i>20시</i><i>21시</i><i>22시</i>
</div>`,
      css: `.box { display: flex; width: 240px; height: 112px; overflow-x: auto; border: 3px solid #16205e; background: #fff; }
.box i { flex: none; box-sizing: border-box; width: 46px; padding-top: 34px; background: #e4e9fb; color: #1b1d22; font-size: 14px; font-style: normal; text-align: center; }
.box .stop { width: 74px; padding-top: 22px; background: #ffd65a; font-size: 16px; scroll-snap-align: start; }
.box b { display: block; font-size: 22px; }`,
      prop: 'scroll-snap-type',
      vals: [['x proximity', '노란 칸 가까이에서만 왼쪽 끝에 맞춰요'], ['x mandatory', '어디서 멈춰도 노란 칸으로 끌려가요'], ['none', '맞추지 않아 5시부터 보여요 (초깃값)']],
    },
    see: ['scroll-snap-type', 'snap-mandatory', 'scroll-snap-align', 'scroll-padding', 'idea-scroll-snap', 'overscroll-contain'],
    kw: '스냅 약하게 자석처럼 붙기 시간별 날씨 가로 띠 프록시미티 느슨하게 멈춤 스크롤 스냅 자유롭게',
  },
  {
    id: 'smooth-scroll', name: 'scroll-behavior: smooth', ko: '미끄러지듯 옮겨 가기', cat: 'ui', lv: 2, kind: 'val', since: 2022,
    easy: '차례를 눌렀을 때 그 자리로 툭 뛰지 않고 스르르 굴러가요. 지금 어디쯤으로 가는지 눈으로 따라갈 수 있어요.',
    pro: 'html 에 주면 #id 링크뿐 아니라 주소가 바뀔 때 맨 위로 보내는 코드까지 다 미끄러져요. 화면을 통째로 갈아 끼우는 앱에서는 새 화면이 아래에서 위로 휙 지나가요. 그런 코드에는 scrollTo() 에 behavior 를 instant 로 적어요. auto 로 적으면 이 CSS 값을 따라가서 그대로 미끄러져요.',
    tips: ['움직임에 멀미를 느끼는 사람이 있어요. prefers-reduced-motion: no-preference 안에 적어요.', '굴러가는 동안 바로 다음 코드에서 scrollTop 을 읽으면 아직 도착 전의 값이에요. 끝난 때는 scrollend 이벤트로 알아요.'],
    demo: {
      html: `<div class="trip">
  <nav><a href="#d-day1">첫째 날</a><a href="#d-day2">둘째 날</a><a href="#d-day3">셋째 날</a></nav>
  <div class="box" tabindex="0">
    <p id="d-day1">바닷가 걷기</p>
    <p id="d-day2">산에 오르기</p>
    <p id="d-day3">시장 구경</p>
  </div>
</div>`,
      css: `.trip { display: flex; gap: 12px; width: 246px; }
.trip nav { display: grid; gap: 8px; align-content: center; }
.trip a { padding: 9px 12px; border-radius: 9px; background: #3451c6; color: #fff; font-size: 14px; text-decoration: none; }
.box { flex: 1; height: 146px; overflow-y: auto; border: 3px solid #16205e; box-sizing: border-box; }
.box p { display: grid; place-items: center; height: 230px; margin: 0; background: linear-gradient(#ffd65a, #ff9d7a); color: #16205e; font-weight: 700; }
.box #d-day2 { background: linear-gradient(#ff9d7a, #8fd0a0); }
.box #d-day3 { background: linear-gradient(#8fd0a0, #8ab6ff); }`,
      prop: 'scroll-behavior',
      vals: [['smooth', '왼쪽을 누르면 스르르 굴러가요'], ['auto', '누르자마자 툭 뛰어요 (초깃값)']],
    },
    see: ['scroll-behavior', 'scroll-margin', 'mq-prefers-reduced-motion', 'js:scroll-into-view', 'html:attr-id', 'scroll-padding'],
    kw: '부드러운 스크롤 앵커 이동 스르르 목차 누르면 이동 맨 위로 버튼 스무스 스크롤 페이지 안 링크',
  },
  {
    id: 'scrollbar-none', name: 'scrollbar-width: none', ko: '스크롤 막대 숨기기', cat: 'ui', lv: 2, kind: 'val', since: 2024,
    easy: '굴러가는 것은 그대로 두고 막대만 안 보이게 해요. 옆으로 미는 꼬리표 줄처럼, 막대가 보이면 지저분한 작은 칸에 써요.',
    pro: '막대가 차지하던 자리도 같이 없어져요. overflow: hidden 은 손으로 굴리는 것까지 막지만 이 값은 휠, 손가락, 화살표 키로 다 굴러가요. 다만 세로 휠만 있는 마우스로 가로줄을 넘기려면 Shift 를 누른 채 굴려야 해요. 그것을 모르는 사람은 뒤의 것을 못 봐요. 끝의 칸을 반쯤 걸쳐 보이게 하거나 앞뒤 단추를 둬요.',
    tips: ['본문이나 긴 목록의 막대는 숨기지 말아요. 얼마나 남았는지, 어디쯤인지 알려 주는 것이에요.', '사파리 18.2 보다 앞선 판까지 챙기려면 ::-webkit-scrollbar { display: none; } 도 같이 적어요.'],
    demo: {
      html: `<div class="box" tabindex="0">
  <b>제주</b><b>부산</b><b>강릉</b><b>전주</b><b>서울</b>
</div>`,
      css: `.box { display: flex; gap: 10px; width: 236px; padding: 16px 12px; box-sizing: border-box; overflow-x: scroll; border-radius: 14px; background: #dbe1ff; }
.box b { flex: none; padding: 10px 20px; border-radius: 99px; background: #3451c6; color: #fff; font-size: 18px; }
.box::-webkit-scrollbar { height: 16px; background: #fff; }
.box::-webkit-scrollbar-thumb { border: 3px solid #fff; border-radius: 99px; background: #b3400a; }`,
      prop: 'scrollbar-width',
      vals: [['none', '막대가 없어도 옆으로 굴러가요'], ['auto', '막대가 아래에 자리를 차지해요 (초깃값)']],
    },
    see: ['scrollbar-width', 'scrollbar-thin', 'webkit-scrollbar', 'why-scroll-none', 'make-scroll-row', 'overflow'],
    kw: '스크롤바숨기기 없애기 안보이게 스크롤은 되게 가로 메뉴 스크롤 막대 제거 태그 줄',
  },
  {
    id: 'scrollbar-thin', name: 'scrollbar-width: thin', ko: '가는 스크롤 막대', cat: 'ui', lv: 2, kind: 'val', since: 2024,
    easy: '스크롤 막대를 보통보다 가늘게 그려요. 옆 메뉴나 작은 목록처럼 좁은 칸에서 글자리를 조금이라도 더 넓힐 때 써요.',
    pro: '막대를 없애지 않아서 더 볼 것이 있다는 표시와 끄는 손잡이가 남아요. 굵기는 기기마다 달라서 픽셀로 맞출 수 없어요. 그래서 막대 너비를 빼는 셈을 CSS 에 적어 두면 어긋나요. 막대가 잠깐 떠올랐다 사라지는 휴대폰이나 맥에서는 자리를 안 차지하니 달라 보이지 않아요. 막대가 늘 보이는 윈도우 같은 기기에서 차이가 나요.',
    tips: ['가늘수록 잡기 어려워요. 페이지 전체의 막대는 auto 로 두고 작은 칸에만 줘요.', '색까지 바꾸려면 scrollbar-color 를 같이 적어요. 손잡이와 길의 색을 잘 보이게 벌려요.'],
    demo: {
      html: `<div class="two">
  <div class="box" tabindex="0">우산<br>충전기<br>물병<br>지도<br>모자<br>양말<br>수건</div>
  <div class="pic">우산<br>충전기<br>물병<br>지도<i></i></div>
  <small>직접 굴려 봐요</small><small>늘 보이는 기기에서는</small>
</div>`,
      css: `.two { display: grid; grid-template-columns: 106px 128px; gap: 6px 10px; }
.two div { box-sizing: border-box; height: 118px; padding: 6px 12px; border: 2px solid #9aa5c4; background: #fff; color: #1b1d22; text-align: left; line-height: 26px; }
.box { overflow-y: scroll; }
.pic { position: relative; overflow: hidden; }
.pic i { position: absolute; inset: 0 0 0 auto; width: 18px; background: linear-gradient(#3451c6, #3451c6) 50% 8px / calc(100% - 4px) 52px no-repeat, #dbe1ff; }
.box[style*="thin"] + .pic i { width: 9px; }
.box[style*="none"] + .pic i { width: 0; }`,
      prop: 'scrollbar-width',
      vals: [['thin', '막대가 반쯤 가늘어져요'], ['auto', '기기가 정한 보통 굵기예요 (초깃값)'], ['none', '막대가 아예 안 보여요']],
    },
    see: ['scrollbar-width', 'scrollbar-none', 'scrollbar-color', 'webkit-scrollbar', 'gutter-stable', 'overflow-scroll'],
    kw: '스크롤바얇게 가늘게 굵기 조절 사이드 메뉴 스크롤 막대 씬 두께 윈도우 스크롤바 두꺼움',
  },
  {
    id: 'gutter-stable', name: 'scrollbar-gutter: stable', ko: '막대 자리 늘 비우기', cat: 'ui', lv: 3, kind: 'val', since: 2024,
    easy: '넘치지 않을 때도 스크롤 막대가 들어올 자리를 비워 둬요. 글이 길어져 막대가 생겨도 안의 것이 왼쪽으로 밀리지 않아요.',
    pro: '찾는 말을 적을 때마다 결과가 늘었다 줄었다 하는 목록에서 특히 티가 나요. 막대가 있을 때와 없을 때의 너비가 같아서 줄바꿈도 안 달라져요. 대화 상자를 열면서 바깥을 overflow: hidden 으로 잠글 때도 자리가 남아 뒤의 화면이 안 흔들려요. 대신 빈자리가 늘 보이니, 배경색이 그 자리까지 칠해지는지 봐요.',
    tips: ['가운데로 맞춘 글은 막대 반만큼 치우쳐 보여요. stable both-edges 로 양쪽을 똑같이 비워요.', '막대가 떠오르는 휴대폰과 맥에서는 아무 차이가 없어요. 윈도우나 마우스를 꽂은 맥에서 확인해요.', '막대가 떠오르는 맥의 사파리에서는 ::-webkit-scrollbar 로 꾸민 막대의 자리도 안 비워요.'],
    demo: {
      html: `<div class="two">
  <div class="box"><i>서울</i><i>부산</i></div>
  <div class="box" tabindex="0"><i>서울</i><i>부산</i><i>제주</i><i>강릉</i><i>전주</i><i>대구</i></div>
</div>`,
      css: `.two { display: flex; gap: 12px; }
.box { box-sizing: border-box; width: 116px; height: 142px; padding: 6px; overflow-y: auto; border: 2px solid #16205e; background: #fff; }
.box i { display: block; margin-bottom: 6px; background: #3451c6; color: #fff; font-style: normal; line-height: 34px; }
.box::-webkit-scrollbar { width: 24px; background: #ffe0cf; }
.box::-webkit-scrollbar-thumb { border: 6px solid #ffe0cf; border-radius: 99px; background: #b3400a; }`,
      prop: 'scrollbar-gutter',
      vals: [['stable', '막대가 없는 왼쪽도 줄의 너비가 같아요'], ['auto', '막대가 없는 왼쪽은 줄이 더 길어요 (초깃값)'], ['stable both-edges', '양쪽에 똑같은 자리를 비워요']],
    },
    see: ['scrollbar-gutter', 'scrollbar-width', 'overflow', 'scrollbar-thin', 'overflow-scroll', 'html:dialog'],
    kw: '스크롤바 생기면 밀림 화면 흔들림 덜컹 레이아웃 시프트 모달 열 때 밀림 스크롤 자리 거터 스테이블',
  },
  {
    id: 'overscroll-contain', name: 'overscroll-behavior: contain', ko: '바깥은 안 굴리기', cat: 'ui', lv: 2, kind: 'val', since: 2022,
    easy: '안쪽 상자를 끝까지 굴린 뒤 더 굴려도 뒤의 페이지가 따라 움직이지 않아요. 옆 메뉴, 채팅 목록, 떠 있는 창에 써요.',
    pro: '굴러가는 그 상자에 줘요. 뒤에 깔린 어두운 막이나 body 에 주는 것이 아니에요. 넘치는 것이 없는 상자는 브라우저마다 달라요. 새 크롬과 파이어폭스는 그때도 막지만 사파리는 그냥 바깥으로 넘겨요. 그래서 항목이 적은 날에만 뒤가 굴러가는 일이 생겨요. 포인터를 상자 밖에 두고 굴리는 것까지 막지는 않아요.',
    tips: ['html 에 overscroll-behavior-y: contain 을 주면 당겨서 새로 고침이 꺼져요. 따로 만든 새로 고침이 있을 때만 써요.', '떠 있는 창 뒤를 완전히 잠그려면 이 값과 함께 body 에 overflow: hidden 을 줘요.'],
    demo: {
      html: `<div class="page" tabindex="0">
  <div class="box" tabindex="0">서울 맑음<br>부산 흐림<br>제주 비<br>강릉 눈<br>전주 맑음<br>여기가 끝</div>
  <b class="sign"></b>
  <p>바깥 페이지</p><p>바깥 페이지</p><p>바깥 페이지</p><p>바깥 페이지</p><p>바깥 페이지</p>
</div>`,
      css: `.page { position: relative; width: 246px; height: 148px; overflow-y: auto; background: repeating-linear-gradient(#e6eafa 0 24px, #d3daf6 0 48px); color: #16205e; font-size: 14px; }
.page p { margin: 16px 12px; text-align: right; }
.box { position: sticky; z-index: 1; top: 14px; float: left; box-sizing: border-box; width: 118px; height: 118px; margin-left: 14px; padding: 8px 12px; overflow-y: auto; border: 3px solid #3451c6; background: #fff; text-align: left; line-height: 27px; }
.sign { position: sticky; top: 52px; float: right; width: 96px; margin-right: 6px; padding: 6px 0; border-radius: 9px; background: #4f7a5a; color: #fff; text-align: center; }
.sign::before { content: "뒤는 가만히"; }
.box[style*="auto"] + .sign { background: #b3400a; }
.box[style*="auto"] + .sign::before { content: "뒤도 굴러감"; }`,
      prop: 'overscroll-behavior',
      vals: [['contain', '끝까지 굴려도 줄무늬는 그대로 있어요'], ['auto', '끝에 닿으면 줄무늬까지 굴러가요 (초깃값)']],
    },
    see: ['overscroll-behavior', 'overflow', 'html:dialog', 'overscroll-behavior-axis', 'make-side-menu', 'smooth-scroll'],
    kw: '모달 뒤 배경 스크롤 막기 스크롤 전파 이어짐 바닥 페이지 같이 움직임 당겨서 새로고침 막기 체이닝',
  },

  // ── 입력 칸
  {
    id: 'sizing-content', name: 'field-sizing: content', ko: '적은 만큼 커지는 칸', cat: 'ui', lv: 2, kind: 'val', since: 2026,
    easy: '입력 칸이 적은 글의 길이에 딱 맞게 늘고 줄어요. 문장 속의 빈칸 채우기나, 글이 늘면 아래로 자라는 댓글 칸에 써요.',
    pro: 'input 의 size 와 textarea 의 rows, cols 는 크기에 안 쓰여요. 다섯 줄짜리로 적어 둔 textarea 도 비어 있으면 한 줄로 줄어들어요. 처음 크기는 min-width 와 min-height 로 다시 정해 줘요. 이때 lh 와 ch 단위를 쓰면 줄 수와 글자 수로 적을 수 있어요. min-height: 3lh 는 세 줄이에요. 빈 칸은 placeholder 에 맞춰지니 짧은 자리글을 적어요.',
    tips: ['max-width: 100% 를 같이 줘요. input 에 길게 적거나 textarea 에 띄어쓰기 없이 길게 적으면 칸이 화면 밖으로 나가요.', '적을 때마다 옆의 글이 밀려요. 표나 줄 맞춘 양식에는 fixed 가 보기 편해요.'],
    demo: {
      html: `<p class="ask">나는 <input class="box" value="비" aria-label="날씨"> 오는 <input class="box" value="제주도 서귀포" aria-label="도시"> 에서 <input class="box" value="우산" aria-label="물건"> 을 샀어요.</p>`,
      css: `.ask { width: 244px; margin: 0; text-align: left; font-size: 19px; line-height: 2.3; }
.box { box-sizing: border-box; min-width: 28px; max-width: 100%; padding: 4px 8px; border: 0; border-bottom: 3px solid #3451c6; border-radius: 6px 6px 0 0; background: #dbe1ff; color: #16205e; font: inherit; line-height: 1.3; }`,
      prop: 'field-sizing',
      vals: [['content', '칸마다 적은 글의 길이에 맞아요'], ['fixed', '한 글자를 적어도 칸이 길어요 (초깃값)']],
    },
    see: ['field-sizing', 'resize-none', 'resize-vertical', 'min-width', 'html:textarea', 'unit-ch'],
    kw: '입력창 자동 크기 글자 수만큼 늘어나기 textarea 자동 높이 인풋 너비 자동 빈칸 채우기 오토 그로우',
  },
  {
    id: 'base-select', name: 'appearance: base-select', ko: '다 꾸미는 고르는 칸', cat: 'ui', lv: 3, kind: 'val',
    easy: 'select 를 기기의 모양에서 떼어 내서, 펼친 목록까지 내 CSS 로 꾸밀 수 있게 해요. 고르고 키보드로 움직이는 기능은 그대로예요.',
    pro: '칸과 ::picker(select) 둘 다에 적어야 목록까지 바뀌어요. none 은 칸의 모양만 지우고 목록은 기기의 것이 나와요. 이 값을 주면 option 안에 그림이나 여러 줄을 넣어도 보이고, 고른 표시는 option::checkmark, 화살표는 select::picker-icon 으로 꾸며요. 휴대폰에서도 바퀴 모양의 고르개 대신 이 목록이 열려요.',
    tips: ['크롬 135 와 사파리 27 부터 되고 파이어폭스는 아직이에요. 모르는 브라우저에서는 평소의 칸이 나와요.', '목록까지 바꿀 때는 @supports (appearance: base-select) 안에 모아 두면 섞이지 않아요.', 'multiple 이나 size 를 준 목록은 브라우저마다 달라요. 하나만 고르는 칸에 써요.'],
    html: `<label>
  어디로 갈까요
  <select>
    <option>제주, 21도</option>
    <option>부산, 20도</option>
    <option>강릉, 16도</option>
  </select>
</label>`,
    code: `select, ::picker(select) {
  appearance: base-select;
}
label { font-weight: 700; }
select {
  display: flex;
  width: 240px;
  margin-top: 8px;
  padding: 12px 18px;
  border: 3px solid #3451c6;
  border-radius: 99px;
  background: #dbe1ff;
  color: #16205e;
  font-size: 20px;
}
::picker(select) {
  margin-top: 6px;
  border: 3px solid #3451c6;
  border-radius: 18px;
}
option { padding: 10px 18px; }
option:checked { background: #ffd65a; }`,
    see: ['appearance', 'picker-select', 'picker-icon', 'make-select', 'html:select', 'at-supports'],
    kw: '셀렉트 꾸미기 드롭다운 디자인 옵션 스타일 커스텀 셀렉트 목록 색 바꾸기 베이스 셀렉트 option 꾸미기',
  },

  // ── 가두기
  {
    id: 'contain-paint', name: 'contain: paint', ko: '상자 밖은 안 그리기', cat: 'etc', lv: 3, kind: 'val', since: 2022,
    easy: '상자 밖으로 나간 것은 절대 안 그리겠다고 약속해요. 브라우저는 화면 밖의 상자를 속까지 볼 것 없이 통째로 건너뛸 수 있어요.',
    pro: '잘리는 모습은 overflow: clip 과 비슷하지만 더 세요. position: fixed 인 자식까지 이 상자를 기준으로 놓이고 여기서 잘려요. 쌓임 맥락도 새로 생기고 float 와 바깥 여백도 안에 갇혀요. 잘린 곳은 굴려 볼 수 없고 눌리지도 않아요. border-radius 를 주면 둥근 모서리를 따라 잘려요. 상자 자신의 그림자는 잘리지 않아요.',
    tips: ['모서리에 걸친 배지나 말풍선이 있는 카드에는 맞지 않아요. 나간 부분이 잘려요.', '빨라지는 정도는 화면마다 달라요. 느린 곳을 개발자 도구로 재 본 다음에 줘요.'],
    demo: {
      html: `<div class="scene">
  <div class="box">제주<b>새 글</b><i></i></div>
</div>`,
      css: `.scene { display: grid; place-items: center; width: 240px; height: 148px; }
.box { position: relative; width: 156px; border-radius: 20px; background: #3451c6; color: #fff; font-size: 30px; font-weight: 700; line-height: 92px; }
.box b { position: absolute; top: -18px; right: -26px; padding: 0 16px; border-radius: 99px; background: #ffd65a; color: #16205e; font-size: 18px; line-height: 42px; }
.box i { position: absolute; bottom: -26px; left: -26px; width: 64px; height: 64px; border-radius: 50%; background: #d9304f; }`,
      prop: 'contain',
      vals: [['paint', '배지와 동그라미가 상자 끝에서 잘려요'], ['none', '밖으로 나간 것도 다 보여요 (초깃값)'], ['layout', '기준만 바뀌고 잘리지는 않아요']],
    },
    see: ['contain', 'overflow', 'cv-auto', 'idea-containing-block', 'will-change-transform', 'idea-stacking-context'],
    kw: '컨테인 페인트 잘림 그리기 최적화 성능 렌더링 배지 잘림 fixed 가두기 화면 밖 건너뛰기',
  },
  {
    id: 'container-inline-size', name: 'container-type: inline-size', ko: '너비를 묻는 칸', cat: 'etc', lv: 2, kind: 'val', since: 2023,
    easy: '이 칸의 너비가 얼마인지 안의 것들이 물을 수 있게 해요. 같은 카드가 좁은 칸에서는 세로로, 넓은 칸에서는 가로로 바뀌어요.',
    pro: '너비를 내용이 아니라 바깥이 정한다는 약속이에요. 그래서 내용만큼 넓어지는 자리에 주면 너비가 0 이 돼요. inline-block, width: max-content, flex 상자의 자식이 그래요. 그럴 때는 width 나 flex: 1 을 같이 줘요. 높이는 내용대로 늘어나요. @container 는 이 칸의 안쪽만 고칠 수 있고 칸 자신은 못 고쳐요. 그래서 카드를 감싸는 상자를 하나 더 둬요.',
    tips: ['갑자기 카드가 사라졌다면 너비가 0 이 된 거예요. flex 상자의 자식인지부터 봐요.', '물을 칸을 하나도 안 정하면 @container 안의 크기 조건은 늘 거짓이라 아무것도 안 바뀌어요.'],
    demo: {
      html: `<div class="two">
  <div class="box"><p><img src="${PIC}" alt="">제주 21도</p></div>
  <div class="box wide"><p><img src="${PIC}" alt="">제주 21도</p></div>
</div>`,
      css: `.two { display: grid; grid-template-columns: 78px; gap: 10px; justify-items: start; width: 244px; }
.box { width: 78px; }
.wide { width: 236px; }
.box p { margin: 0; overflow: hidden; border-radius: 10px; background: #dbe1ff; color: #16205e; font-size: 13px; font-weight: 700; line-height: 22px; }
.box img { display: block; width: 100%; height: 44px; object-fit: cover; }
@container (min-width: 160px) { .box p { display: flex; align-items: center; gap: 16px; background: #ffd65a; font-size: 20px; } .box img { width: 100px; height: 62px; } }`,
      prop: 'container-type',
      vals: [['inline-size', '넓은 칸의 카드만 노란 가로 카드가 돼요'], ['normal', '너비를 물을 수 없어 둘 다 세로 카드예요 (초깃값)'], ['size', '높이까지 가둬서 두 칸이 납작해지고 겹쳐요']],
    },
    see: ['container-type', 'at-container', 'idea-container-query', 'make-container-card', 'contain', 'vs-media-container'],
    kw: '컨테이너 쿼리 안먹힘 너비 0 사라짐 부모 너비에 따라 반응형 카드 인라인 사이즈 칸 크기 기준',
  },
  {
    id: 'cv-auto', name: 'content-visibility: auto', ko: '볼 때만 그리는 칸', cat: 'etc', lv: 3, kind: 'val', since: 2025,
    easy: '화면에서 먼 칸은 속을 그리지 않고 빈 상자로 뒀다가, 가까워지면 그려요. 항목이 수백 개인 긴 페이지가 빨리 열려요.',
    pro: '건너뛴 칸은 높이를 몰라 0 으로 셈해요. contain-intrinsic-size: auto 300px 을 같이 주면 처음에는 300px 로 치고, 한 번 그린 뒤에는 실제 높이를 기억해요. 안 그린 글도 페이지에서 찾기와 #id 링크, Tab 으로 닿고 그때 바로 그려져요. 큰 덩어리마다 하나씩 주는 것이 좋아요. 화면에 처음부터 보이는 칸에는 얻는 것이 없어요.',
    tips: ['JS 로 안의 요소 크기를 재면 건너뛴 칸의 배치까지 그때 셈해요. 여러 칸을 재면 빨라진 것이 도로 사라져요.', '다 그려진 뒤에도 상자 밖은 잘려요. 안쪽 카드의 그림자가 잘리면 칸에 padding 을 줘요.'],
    html: `<div class="day">월요일 맑음, 18도</div>
<div class="day">화요일 비, 15도</div>
<p>여기부터 화면 밖</p>
<div class="day far">수요일 흐림, 16도</div>
<div class="day far">목요일 맑음, 19도</div>`,
    code: `.day {
  content-visibility: auto;
  contain-intrinsic-size: auto 38px;
  width: 260px;
  margin-bottom: 8px;
  border-radius: 8px;
  background: #3451c6;
  color: #fff;
  line-height: 38px;
  text-align: center;
}
p {
  margin: 0 0 8px;
  border-top: 3px solid #b3400a;
  color: #b3400a;
}
/* 화면 밖의 칸이 어떤 모습인지 보려고 일부러 숨겨 둬요 */
.far {
  content-visibility: hidden;
  outline: 2px dashed #8a93b5;
  outline-offset: -2px;
  background: none;
}`,
    see: ['content-visibility', 'contain-intrinsic-size', 'contain-paint', 'html:attr-loading', 'idea-render-steps', 'contain'],
    kw: '긴 페이지 느림 렌더링 최적화 화면 밖 안 그리기 지연 렌더링 가상 스크롤 대신 첫 화면 빠르게 스크롤바 튐',
  },

  // ── content 로 만들어 넣기
  {
    id: 'content-attr', name: 'content: attr(data-temp) "도"', ko: '속성 값 꺼내 보이기', cat: 'etc', lv: 2, kind: 'val',
    easy: 'HTML 의 속성에 적어 둔 값을 꺼내 화면에 보여 줘요. 칸마다 다른 숫자나 꼬리표를 CSS 규칙 하나로 붙일 수 있어요.',
    pro: '글자는 쉼표나 더하기 없이 띄어서 이어요. 이 요소에 적힌 속성만 꺼낼 수 있고 부모나 자식의 것은 못 읽어요. 속성이 없으면 빈 글자가 되니 뒤에 적은 단위만 덩그러니 남아요. [data-temp] 를 선택자에 붙이면 속성이 있는 것에만 나와요. 꺼낸 값은 언제나 글자 그대로라, 안에 태그를 적어도 태그로 바뀌지 않아요.',
    tips: ['낭독기는 읽지만 글을 고르거나 복사할 때, 페이지에서 찾을 때는 빠져요. 꼭 필요한 값은 HTML 에 글로 적어요.', '브라우저의 번역도 이 글은 건너뛰어요. 여러 말로 보여 줄 사이트라면 숫자나 기호만 넣어요.'],
    demo: {
      html: `<ul class="city">
  <li class="box" data-temp="18">서울</li>
  <li class="box" data-temp="21">제주</li>
  <li class="box" data-temp="-3">강릉</li>
</ul>`,
      css: `.city { display: grid; gap: 8px; width: 220px; margin: 0; padding: 0; list-style: none; }
.box { display: flex; justify-content: space-between; align-items: center; height: 40px; padding: 0 8px 0 16px; border-radius: 12px; background: #dbe1ff; color: #16205e; font-size: 18px; font-weight: 700; }
.box::after { padding: 0 14px; border-radius: 9px; background: #b3400a; color: #fff; line-height: 30px; }`,
      prop: 'content',
      pseudo: '::after',
      vals: [['attr(data-temp) "도"', 'data-temp 의 숫자 뒤에 도를 붙여요'], ['attr(data-temp)', '숫자만 꺼내요'], ['"도"', '속성을 안 읽어 단위만 남아요'], ['none', '꼬리표가 생기지 않아요']],
    },
    see: ['content', 'fn-attr', 'fn-attr-type', 'html:attr-data', 'content-empty', 'before'],
    kw: '데이터 속성 화면에 표시 data-label 툴팁 글 CSS로 글자 넣기 속성 값 가져오기 단위 붙이기 배지 숫자',
  },
  {
    id: 'content-empty', name: 'content: ""', ko: '빈 채로 만드는 상자', cat: 'etc', lv: 2, kind: 'val',
    easy: '글자 없이 빈 상자만 하나 만들어요. 말풍선의 꼬리, 밑줄, 동그란 점처럼 HTML 에 태그를 더하지 않고 꾸밈을 붙일 때 써요.',
    pro: '이 줄이 없으면 ::before 와 ::after 는 크기와 색을 다 적어도 안 나와요. 만들어진 상자는 글자처럼 놓여서 width 와 height 가 안 들어요. display: block 이나 position: absolute 를 같이 줘요. 요소 하나에 앞뒤로 둘까지 붙일 수 있어요. img 와 글을 적는 input 에는 안 생기니 감싼 상자에 줘요.',
    tips: ['안 보이면 content, display 나 position, width 와 height 차례로 있는지 봐요. 셋 가운데 하나가 빠진 일이 많아요.', 'flex 나 grid 상자에 주면 이것도 자식 하나로 쳐요. 칸 하나를 차지해서 사이가 벌어질 수 있어요.', '따옴표 사이에 빈칸을 넣으면 빈 글자가 아니에요. 글 가운데에 끼면 한 칸만큼 벌어지지만, display: block 이나 position: absolute 를 주면 사라져서 빈 따옴표와 같아요.'],
    demo: {
      html: `<div class="talk">
  <p class="box">내일 비 온대요</p>
</div>`,
      css: `.talk { padding-bottom: 26px; }
.box { position: relative; margin: 0; padding: 22px 30px; border-radius: 22px; background: #3451c6; color: #fff; font-size: 21px; font-weight: 700; }
.box::after { position: absolute; top: calc(100% - 2px); left: 44px; width: 40px; height: 30px; background: #3451c6; color: #b3400a; clip-path: polygon(0 0, 100% 0, 20% 100%); }`,
      prop: 'content',
      pseudo: '::after',
      vals: [['""', '빈 상자가 생겨 꼬리가 돼요'], ['none', '상자가 안 생겨 꼬리가 없어요']],
    },
    see: ['content', 'before', 'content-attr', 'make-speech-bubble', 'position-absolute'],
    kw: '가상 요소 안보임 before 안나옴 after 안나옴 빈 따옴표 말풍선 꼬리 꾸밈 넣기 컨텐트 비우기 clearfix',
  },
  {
    id: 'content-url', name: 'content: url(…)', ko: '글 앞에 그림 끼우기', cat: 'etc', lv: 2, kind: 'val',
    easy: '글의 앞이나 뒤에 그림 파일을 글자처럼 끼워 넣어요. 링크마다 같은 아이콘을 붙일 때 HTML 을 건드리지 않아도 돼요.',
    pro: '그림은 파일의 원래 크기로 나와요. 가상 요소에 width 를 줘도 상자만 바뀌고 그림은 안 줄어들어요. 크기가 맞는 파일을 쓰거나, 빈 content 에 배경 그림을 깔고 background-size 로 맞춰요. 뒤에 빗금을 긋고 낭독기가 읽을 글을 적을 수 있어요. 꾸밈이면 url(…) / "" 처럼 비워서 읽지 않게 해요.',
    tips: ['img 에 바로 주면 src 의 그림 대신 이 그림이 나와요. 이때는 width 와 height 도 들어요.', '그림 파일이 없으면 자리째 빠지거나 깨진 표시가 나와요. 꼭 보여야 하는 그림은 img 로 넣어요.', '빗금은 2024년에 세 브라우저가 다 알아들어요. 그보다 옛 판은 선언을 버리니 빗금 없는 줄을 앞에 한 번 더 적어요.'],
    html: `<p class="raw">오늘은 맑아요</p>
<p class="fit">내일도 맑아요</p>`,
    code: `p {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 250px;
  margin: 0 0 10px;
  background: #dbe1ff;
  color: #16205e;
  font-size: 20px;
  font-weight: 700;
}
.raw::before {
  content: url(weather.svg) / "";
}
.fit::before {
  content: "";
  width: 60px;
  height: 45px;
  background: url(weather.svg) center / contain;
}`,
    see: ['content', 'content-empty', 'background-size', 'before', 'fn-url', 'html:img'],
    kw: '아이콘 넣기 글 앞 이미지 가상 요소 이미지 크기 조절 안됨 before 그림 크기 콘텐트 유알엘 대체 텍스트',
  },
  {
    id: 'content-open-quote', name: 'content: open-quote', ko: '여는 따옴표 넣기', cat: 'etc', lv: 3, kind: 'val',
    easy: '글의 언어에 맞는 여는 따옴표를 넣어요. 따옴표 글자를 직접 적지 않아서, 언어가 바뀌면 모양도 알아서 바뀌어요.',
    pro: '모양은 quotes 속성에서 꺼내 와요. 이 값을 만날 때마다 겹친 깊이가 하나 늘고, 그다음 여는 따옴표는 안쪽 짝을 써요. 그래서 인용문에 큰 여는 따옴표만 꾸며 넣고 닫지 않으면 뒤에 오는 q 가 작은따옴표로 나와요. 닫는 쪽의 ::after 에 close-quote 를 적어요. 닫는 글자를 안 보이고 싶으면 no-close-quote 가 깊이만 되돌려 줘요.',
    tips: ['따옴표가 필요한 짧은 인용이면 q 태그를 써요. 열고 닫는 것이 처음부터 들어 있어요.', '크게 꾸미는 따옴표는 line-height 를 1 보다 작게 줘요. 글꼴이 위아래로 잡는 빈자리가 커서 줄이 벌어져요.'],
    demo: {
      html: `<blockquote class="box">비 오는 제주도<br>참 좋았어요.</blockquote>`,
      css: `.box { box-sizing: border-box; width: 236px; margin: 0; padding: 16px 20px; border-left: 8px solid #3451c6; background: #fff; color: #1b1d22; text-align: left; font-size: 20px; line-height: 1.5; quotes: "“" "”" "‘" "’"; }
.box::before { display: block; height: 34px; color: #b3400a; font: 700 76px/1 Georgia, serif; }`,
      prop: 'content',
      pseudo: '::before',
      vals: [['open-quote', '큰 여는 따옴표가 글 위에 놓여요'], ['close-quote', '앞에 연 것이 없어서 아무 글자도 안 나와요'], ['no-open-quote', '글자는 안 나오고 겹친 깊이만 늘어요']],
    },
    see: ['content', 'quotes', 'html:q', 'html:blockquote', 'make-quote-mark', 'before'],
    kw: '큰따옴표 자동 인용문 꾸미기 여는 따옴표 오픈 쿼트 작은따옴표로 나옴 블록 인용 따옴표 모양 close-quote',
  },
  {
    id: 'break-before-page', name: 'break-before: page', ko: '새 쪽에서 시작하기', cat: 'etc', lv: 2, kind: 'val',
    easy: '종이에 뽑을 때 이 요소부터 새 쪽에서 시작해요. 여행 안내서의 날짜마다, 보고서의 장마다 종이를 나눌 때 써요.',
    pro: '화면에서는 아무 일도 없고 인쇄와 PDF 저장에서만 나뉘어요. 블록으로 놓인 요소에 들어요. 감싼 상자가 flex 나 grid 면 브라우저에 따라 안 나뉠 수 있으니 @media print 안에서 display: block 으로 되돌려요. 첫 장에는 주지 않아도 돼요. .day + .day 처럼 앞에 같은 것이 있을 때만 걸면 깔끔해요. 제목 바로 뒤에서 끊기는 것을 막는 것은 break-after: avoid 이고, 아직 크롬과 엣지만 따라요.',
    tips: ['화면에서 바로 확인하려면 브라우저의 인쇄 미리보기를 열어요. 개발자 도구의 인쇄 흉내에서는 쪽이 안 나뉘어요.', '날마다 내용이 짧으면 종이가 거의 빈 채로 나와요. 그럴 때는 break-inside: avoid 로 쪼개지지만 않게 해요.'],
    html: `<section class="day">
  <h2>첫째 날</h2>
  <p>바닷가 걷기, 맑음</p>
</section>
<section class="day">
  <h2>둘째 날</h2>
  <p>산에 오르기, 흐림</p>
</section>`,
    code: `.day + .day { break-before: page; }

/* 화면에서도 쪽이 나뉘는 곳을 보여 줘요 */
@media screen {
  .day {
    width: 180px;
    padding: 12px 18px;
    background: #fff;
    color: #1b1d22;
    box-shadow: 0 2px 8px #16205e59;
  }
  .day + .day { margin-top: 26px; }
  .day + .day::before {
    content: "여기서 새 쪽";
    display: block;
    margin: -34px -40px 16px;
    border-top: 3px dashed #b3400a;
    color: #b3400a;
    font-size: 13px;
    text-align: right;
  }
}
h2, p { margin: 0; }`,
    see: ['break-before', 'break-inside-avoid', 'mq-print', 'idea-print', 'at-page'],
    kw: '인쇄 페이지 나누기 프린트 새 페이지 pdf 쪽 나눔 page-break 종이 넘기기 장마다 새 쪽 강제 개행',
  },
] satisfies CssEntry[]

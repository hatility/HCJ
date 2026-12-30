// 왜 안 되지? (둘째 묶음): 선택자 · 문법 · 글자 · 배경 · 움직임이 뜻대로 안 될 때. 배치에 관한 것은 why2.ts 에 있어요.
import type { CssEntry } from '../../types'

/** 마우스를 올린 순간은 그림에 안 나와서, 그 모습에 화살표를 그려 넣어 흉내 내요 */
const hovered = (css: string, html: string, at: string) => `<style>.room { position: relative; padding: 0 0 12px; } .hand { position: absolute; width: 36px; } ${css}</style><div class="room">${html}<svg class="hand" viewBox="0 0 32 32" style="${at}"><path d="M8 4v19l5-4 3 8 4-2-3-7h6Z" fill="#15181d" stroke="#fff" stroke-width="2"/></svg></div>`
const HOVER_CARD = '.card { padding: 14px 20px; background: #3451c6; color: #fff; font-size: 20px; } b { display: block; } '
const HOVER_SKY = '.sky { position: relative; width: 130px; height: 100px; background: linear-gradient(#15181d, #15181d) 50% 0 / 2px 100% no-repeat #c9d6ff; } .sun { position: absolute; top: 28px; left: 50%; width: 44px; height: 44px; border-radius: 50%; background: #b3400a; } '
/** 바뀌는 중간은 멈춘 그림 하나로 안 보여서, 세 장면을 나란히 놓아요 */
const film = (looks: string[], times: string[], tall = 84) => `<style>.film { display: grid; grid-template: ${tall}px auto / repeat(3, 40px); gap: 4px 6px; font-size: 14px; text-align: center; } .film i { height: 100%; border-radius: 6px; background: #3451c6; }</style><div class="film">${looks.map((s) => `<i style="${s}"></i>`).join('')}${times.map((t) => `<span>${t}</span>`).join('')}</div>`
/** 화면 폭이 달라야 드러나는 것은 넓은 창과 휴대폰을 작게 그려 흉내 내요 */
const WIDE = '.win { width: 130px; border: 3px solid #15181d; border-radius: 10px; font-size: 18px; text-align: center; } .win b { display: block; border-bottom: 3px solid #15181d; } .days { display: grid; grid-auto-rows: minmax(28px, auto); gap: 8px; height: 80px; padding: 8px; } .days p { margin: 0; align-content: center; background: #a3b8f8; }'
const PHONE = '.phone { overflow: hidden; width: 88px; height: 112px; padding: 10px 6px; border: 4px solid #15181d; border-radius: 14px; } .phone b { display: block; line-height: 1.2; } .phone i { display: block; height: 7px; margin: 7px 2px 0; border-radius: 4px; background: #c4cad4; }'
const LINES = '<i></i><i></i><i style="width: 60%"></i>'

export default [
  {
    id: 'why-vertical-align', name: '글이 위쪽에 붙어 있어요', ko: '글줄과 표 칸에만 듣는 속성', cat: 'why', lv: 2, kind: 'why',
    easy: 'vertical-align: middle 을 줘도 글이 위쪽에 그대로 있으면, 그 요소가 블록이라서 듣지 않는 거예요. 상자에 align-content: center 를 주면 안의 글이 가운데로 와요.',
    pro: 'vertical-align 은 글줄에 놓인 것이 이웃 글자와 높이를 맞출 때 써요. 안의 내용을 위아래로 옮기는 것은 표 칸에서뿐이에요. 적용 대상이 아닌 요소에 적은 선언은 오류 없이 지나가서 까닭을 찾기 어려워요. align-content 는 크롬 123, 사파리 17.4, 파이어폭스 125(2024년)부터 블록에서도 들어요. 더 옛 브라우저까지 챙기려면 display: flex 와 align-items: center 를 함께 줘요.',
    tips: ['그래도 위에 있으면 상자에 높이가 있는지 봐요. 높이가 글만큼이면 옮겨 갈 자리가 없어요.', '아이콘을 옆의 글자와 맞추려는 것이면 상자가 아니라 아이콘에 vertical-align: middle 을 줘요.'],
    html: `<div class="today">맑음</div>`,
    bad: `.today {
  width: 110px;
  height: 90px;
  background: #ffd65a;
  font-size: 22px;
  text-align: center;
  vertical-align: middle;
}`,
    code: `.today {
  width: 110px;
  height: 90px;
  background: #ffd65a;
  font-size: 22px;
  text-align: center;
  align-content: center;
}`,
    see: ['vertical-align', 'align-content', 'why-vertical-center', 'idea-center', 'display-table-cell'],
    kw: '세로가운데정렬 위아래가운데 수직정렬 세로정렬안됨 vertical-align안먹힘 middle안됨 글자가운데안됨',
  },
  {
    id: 'why-inline-style-wins', name: '사진이 작은 채로 있어요', ko: 'style 속성이 이김', cat: 'why', lv: 2, kind: 'why',
    easy: 'CSS 에 너비를 새로 적어도 그대로면, 태그에 style="width: 48px" 처럼 박힌 값이 있는지 봐요. style 속성은 선택자로 고른 규칙을 늘 이겨요. 그 속성을 지우거나, CSS 쪽에 !important 를 붙여요.',
    pro: 'style 속성은 명시도를 견주기 전에 이미 이겨 있어요. 그래서 #id 를 몇 개 이어 붙여도 못 넘고, !important 가 붙은 선언만 넘어요. 글쓰기 도구나 지도 위젯이 만든 태그, 자바스크립트의 el.style 로 넣은 값도 모두 style 속성이에요. HTML 을 고칠 수 있으면 값을 class 로 옮기는 것이 먼저예요. !important 는 남이 만들어 주는 HTML 이라 손댈 수 없을 때 써요.',
    tips: ['크롬의 개발자 도구에서는 스타일 칸 맨 위의 element.style 이 이 속성이에요. 여기에 값이 있는지부터 봐요.', '높이까지 박혀 있으면 너비만 바꿨을 때 사진이 눌려요. height: auto !important 도 함께 적어요.'],
    html: `<img class="photo" style="width: 48px" src="mountain.svg" alt="한라산">`,
    bad: `.photo {
  width: 130px;
  border-radius: 12px;
}`,
    code: `.photo {
  width: 130px !important;
  border-radius: 12px;
}`,
    see: ['idea-ways', 'idea-important', 'why-specificity', 'html:attr-style', 'js:style'],
    kw: 'css안먹힘 인라인스타일덮어쓰기 인라인스타일이김 style속성 우선순위 덮어쓰기안됨 이미지크기안바뀜 에디터 위젯 element.style',
  },
  {
    id: 'why-image-blur', name: '그림이 뿌옇게 보여요', ko: '작은 그림을 크게 늘림', cat: 'why', lv: 2, kind: 'why',
    easy: '가로 10칸짜리 그림을 120px 로 늘리면, 모자란 칸을 이웃한 색으로 섞어 채워서 흐려져요. 점을 찍어 그린 그림이면 image-rendering: pixelated 로 또렷해지고, 사진이면 더 큰 파일이 있어야 해요.',
    pro: '요즘 휴대폰과 노트북은 CSS 의 1px 을 화면의 점 둘이나 셋으로 그려요. 그래서 200px 자리에 놓을 사진이면 가로 400px 이나 600px 짜리 파일이 있어야 또렷해요. srcset 에 작은 것과 큰 것을 함께 적어 두면 브라우저가 화면에 맞는 것을 골라 받아요. 아이콘과 로고는 SVG 로 두면 얼마로 키워도 흐려지지 않아요.',
    tips: ['srcset 없이 넣은 그림이면 파일의 진짜 너비를 콘솔에서 img.naturalWidth 로 볼 수 있어요. 보여 주는 너비보다 작으면 늘린 거예요.', '점 그림의 칸이 들쭉날쭉하면 크기를 원래의 두 배, 세 배로 딱 맞춰요. 10px 짜리면 115px 보다 120px 이 나아요.', 'background-size: cover 로 깐 배경도 작은 파일이면 똑같이 흐려져요.'],
    html: `<img class="icon" alt="우산" src="data:image/png;base64,
iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKAQMAAAC3/F3+AAAABlBMVEX///80UcanB5WiAAAA
IUlEQVR42mPgYWCwZ2Cob2D4fwCEJjkwsDCAkAoDgwQDAGnQBd91iTxzAAAAAElFTkSuQmCC">`,
    bad: `.icon {
  width: 120px;
  height: 120px;
}`,
    code: `.icon {
  width: 120px;
  height: 120px;
  image-rendering: pixelated;
}`,
    see: ['image-rendering', 'image-pixelated', 'html:attr-srcset', 'background-size', 'unit-x'],
    kw: '사진이흐리게나와요 이미지흐림 사진흐릿 화질저하 화질깨짐 뿌연이미지 레티나 고해상도 아이콘흐림 도트그림 픽셀',
  },
  {
    id: 'why-shadow-hidden', name: '머리글 그림자가 안 보여요', ko: '뒤에 오는 칸이 덮음', cat: 'why', lv: 2, kind: 'why',
    easy: '머리글에 준 그림자가 사라졌다면, 바로 뒤에 오는 칸의 바탕색이 그 위를 덮은 거예요. 머리글에 position: relative 를 주면 뒤의 칸보다 위에 그려져서 그림자가 드러나요.',
    pro: '그림자는 자리를 차지하지 않고 이웃한 칸 위로 번져요. 그런데 브라우저는 보통 블록의 배경을 HTML 에 나온 차례대로 칠해요. 그래서 나중에 칠한 칸이 앞 칸의 그림자를 덮어요. position 을 준 요소는 그렇지 않은 요소를 다 칠한 다음에 그려요. 뒤의 칸에도 position 이 있으면 다시 나온 차례로 겨루니, 그때는 머리글에 z-index: 1 을 더해요.',
    tips: ['화면에 붙여 둔 머리글(sticky)인데 안 보이면, 뒤의 어느 칸이 position 을 가졌는지 찾아 z-index 로 정리해요.', '뒤에 칸이 없는 쪽까지 잘려 보이면 덮인 것이 아니라 부모의 overflow 가 자른 거예요.'],
    html: `<header class="top">여행 기록</header>
<main class="days">1일째 제주</main>`,
    bad: `.top {
  padding: 14px 20px;
  background: #fff;
  box-shadow: 0 8px 14px rgb(0 0 0 / 0.5);
}

.days {
  padding: 30px 20px;
  background: #c9d6ff;
}`,
    code: `.top {
  position: relative;
  padding: 14px 20px;
  background: #fff;
  box-shadow: 0 8px 14px rgb(0 0 0 / 0.5);
}

.days {
  padding: 30px 20px;
  background: #c9d6ff;
}`,
    see: ['box-shadow', 'z-index', 'position-relative', 'idea-stacking-context', 'why-shadow-clipped', 'why-top-ignored'],
    kw: '그림자안보임 box-shadow안먹힘 헤더그림자 그림자안나옴 그림자가려짐 섀도우 네비게이션그림자',
  },
  {
    id: 'why-percent-line', name: '단추 글자가 아래로 처져요', ko: '줄 높이에 여백이 더해짐', cat: 'why', lv: 2, kind: 'why',
    easy: '글자를 가운데 놓으려고 line-height 를 높이와 똑같이 적었는데 위쪽 padding 까지 있으면, 그만큼 글자가 내려가요. line-height 를 빼고 align-items: center 로 맞추면 여백이 얼마든 가운데예요.',
    pro: 'box-sizing: border-box 인 상자의 56px 에는 위아래 여백이 들어 있어요. 글이 놓일 자리는 32px 뿐인데 56px 짜리 줄을 넣으니, 줄이 위에서 12px 내려온 곳에서 시작해 밑으로 넘쳐요. 글자는 그 줄의 한가운데라 단추의 가운데보다 12px 낮아요. display 를 inline-flex 로 바꾸면 여백과 글자 크기를 나중에 고쳐도 다시 셈할 것이 없어요.',
    tips: ['button 태그는 line-height 를 안 적으면 안의 글을 저절로 위아래 가운데에 둬요. 이 일은 대개 단추처럼 꾸민 a 에서 생겨요.', 'line-height 로 맞추려면 위아래 padding 이 0 이고 글이 한 줄일 때만 써요. 두 줄이 되면 상자를 넘어요.', '맞춘 뒤에도 1px 쯤 치우쳐 보이면 글꼴마다 글자 위아래의 빈 곳이 달라서예요.'],
    html: `<a class="go" href="#trip">여행 보기</a>`,
    bad: `.go {
  box-sizing: border-box;
  display: inline-block;
  height: 56px;
  padding: 12px 22px;
  background: #3451c6;
  color: #fff;
  line-height: 56px;
  text-decoration: none;
}`,
    code: `.go {
  box-sizing: border-box;
  display: inline-flex;
  height: 56px;
  padding: 12px 22px;
  background: #3451c6;
  color: #fff;
  align-items: center;
  text-decoration: none;
}`,
    see: ['line-height', 'box-sizing', 'align-center', 'make-btn-basic', 'why-vertical-align'],
    kw: '버튼글자가운데안됨 버튼텍스트정렬 글자아래로내려감 line-height가운데 세로정렬 쏠림 처짐 텍스트중앙',
  },
  {
    id: 'why-specificity', name: '뒤에 적어도 안 먹어요', ko: '앞의 선택자가 더 셈', cat: 'why', lv: 2, kind: 'why',
    easy: '분명히 적은 색이 안 나오면, 같은 요소를 더 자세히 고른 규칙이 따로 있는 거예요. .card p 가 .warn 보다 세서 뒤에 적어도 못 이겨요. .card .warn 으로 적으면 이겨요.',
    pro: '부딪힌 선언은 적은 차례보다 명시도를 먼저 견줘요. .card p 는 (0, 1, 1)이고 .warn 은 (0, 1, 0)이라 여기서 져요. .card .warn 은 (0, 2, 0)이라 이겨요. 거꾸로 바탕 규칙을 :where(.card) p 로 적어 (0, 0, 1)로 낮춰 두면, 나중에 class 하나로 언제든 덮을 수 있어요.',
    tips: ['개발자 도구에서 그 요소를 고르면 진 선언에 줄이 그어져 있고, 이긴 규칙이 그 위에 나와요.', '내 규칙이 목록에 아예 없으면 세기 문제가 아니에요. 선택자가 틀렸거나 파일이 안 이어진 거예요.', '급하다고 !important 를 붙이면 다음에는 그것을 이기려고 또 붙이게 돼요.'],
    html: `<div class="card">
  <p class="warn">강풍 주의</p>
</div>`,
    bad: `.card p {
  padding: 16px;
  background: #e3e7ee;
  font-size: 20px;
}

.warn { background: #ffd65a; }`,
    code: `.card p {
  padding: 16px;
  background: #e3e7ee;
  font-size: 20px;
}

.card .warn { background: #ffd65a; }`,
    see: ['idea-specificity', 'where', 'why-order', 'idea-devtools', 'html:why-css-not-linked'],
    kw: 'css안먹힘 css안먹음 스타일안덮어써짐 스타일적용안됨 우선순위 명시도 덮어쓰기안됨 클래스안먹힘 색안바뀜 배경색안바뀜 !important',
  },
  {
    id: 'why-order', name: '덧붙인 class 가 안 먹어요', ko: '바탕 규칙을 뒤에 적음', cat: 'why', lv: 2, kind: 'why',
    easy: 'class="tag sunny" 로 둘을 붙였는데 .sunny 의 색이 안 나오면, CSS 에서 .tag 를 더 뒤에 적은 거예요. 힘이 같으면 나중에 적은 규칙이 이겨요. 바탕을 먼저, 바꿀 것을 뒤에 적어요.',
    pro: 'class="sunny tag" 로 자리를 바꿔 적어도 똑같아요. 두 선택자의 명시도가 (0, 1, 0)으로 같아서, 스타일시트에서 뒤에 나온 .tag 의 background 가 이겨요. 이 차례는 파일 하나로 끝나지 않고 HTML 에 link 를 적은 차례대로 죽 이어 세요. 그래서 초기화, 라이브러리, 내 꾸밈 순서로 불러요. 차례에 기대기 싫으면 @layer 로 층을 나눠요.',
    tips: ['라이브러리의 단추 색이 안 바뀌면 내 CSS 파일을 그보다 먼저 부르고 있는지 봐요.', '바꿀 값이 변수라면 .tag 에서 var(--bg) 를 쓰고 .sunny 에서는 --bg 만 정해요. 그러면 적는 차례가 상관없어요.'],
    html: `<p class="tag">흐림</p>
<p class="tag sunny">맑음</p>`,
    bad: `.sunny { background: #ffd65a; }

.tag {
  margin: 8px 0;
  padding: 6px 26px;
  border-radius: 99px;
  background: #e3e7ee;
  font-size: 20px;
}`,
    code: `.tag {
  margin: 8px 0;
  padding: 6px 26px;
  border-radius: 99px;
  background: #e3e7ee;
  font-size: 20px;
}

.sunny { background: #ffd65a; }`,
    see: ['idea-cascade', 'why-specificity', 'why-media-order', 'at-layer', 'html:attr-class'],
    kw: '클래스두개 클래스안먹힘 css순서 나중에적은것 덮어씀 라이브러리덮어쓰기 부트스트랩 스타일순서',
  },
  {
    id: 'why-semicolon', name: '두 줄이 함께 안 먹어요', ko: '세미콜론이 빠짐', cat: 'why', lv: 2, kind: 'why',
    easy: '선언 끝에 세미콜론(;)이 없으면 브라우저는 다음 줄까지 한 값으로 읽어요. 그래서 빠뜨린 줄과 그 아랫줄이 함께 사라져요. 세미콜론 하나만 찍으면 둘 다 돌아와요.',
    pro: '바탕색을 #ffd65a border: 3px dashed #b3400a 까지로 읽어요. 그런 색은 없으니 선언 하나로 쳐서 통째로 버려요. 버리는 단위가 선언이라 그다음 줄부터는 멀쩡해요. 마지막 선언에는 안 찍어도 되지만, 그 밑에 줄을 하나 더하는 순간 이 일이 생기니 늘 찍어 둬요.',
    tips: ['안 먹는 줄이 나란히 둘이면 위쪽 줄의 끝부터 봐요.', '개발자 도구의 스타일 칸에는 두 줄이 한 줄로 붙어서 나오고, 그 옆에 경고 표시가 붙어요.', '세미콜론 자리에 쉼표를 찍어도 똑같이 두 줄이 사라져요.'],
    html: `<p class="ticket">제주행 09:40</p>`,
    bad: `.ticket {
  padding: 20px 16px;
  background: #ffd65a
  border: 3px dashed #b3400a;
  font-size: 18px;
}`,
    code: `.ticket {
  padding: 20px 16px;
  background: #ffd65a;
  border: 3px dashed #b3400a;
  font-size: 18px;
}`,
    see: ['idea-rule', 'why-brace-missing', 'why-comment-slash', 'idea-devtools', 'html:why-style-attr'],
    kw: '세미콜론 쌍반점 빠짐 빼먹음 css안먹힘 한줄안먹힘 배경색안나옴 문법오류 테두리안나옴',
  },
  {
    id: 'why-brace-missing', name: '그 아래가 다 안 먹어요', ko: '닫는 중괄호가 빠짐', cat: 'why', lv: 2, kind: 'why',
    easy: '어느 줄부터 아래가 통째로 안 먹으면, 마지막으로 먹은 규칙의 끝에 닫는 중괄호 } 가 있는지 봐요. 안 닫으면 그 아래 규칙이 모두 그 안에 든 것으로 읽혀요.',
    pro: '요즘 브라우저는 규칙 안에 규칙을 적는 중첩을 알아들어요. .city 를 안 닫으면 .temp 는 ‘.city 안에 든 .temp’ 가 돼요. 여기서는 셋이 나란한 형제라 아무것도 안 골라져요. 마침 그 안에 든 요소였다면 멀쩡해 보여서 더 늦게 알아채요. @media 를 안 닫았을 때는 그 화면 폭에서만 아래가 먹어요.',
    tips: ['편집기에서 여는 중괄호에 커서를 두면 짝이 함께 칠해져요. 짝이 엉뚱한 데 있거나 없으면 거기예요.', '거꾸로 } 가 하나 더 있으면 바로 다음 규칙 하나만 죽고 그 뒤는 멀쩡해요.', '편집기의 자동 정리를 돌리면 안 닫은 곳부터 줄이 밀려 들어가서 눈에 띄어요.'],
    html: `<p class="city">제주</p>
<p class="temp">18도</p>
<p class="sky">맑음</p>`,
    bad: `p {
  margin: 0;
  padding: 6px 30px;
}

.city {
  background: #3451c6;
  color: #fff;

.temp { background: #ffd65a; }

.sky { background: #a3b8f8; }`,
    code: `p {
  margin: 0;
  padding: 6px 30px;
}

.city {
  background: #3451c6;
  color: #fff;
}

.temp { background: #ffd65a; }

.sky { background: #a3b8f8; }`,
    see: ['idea-rule', 'nesting', 'why-semicolon', 'why-comment-slash', 'at-media'],
    kw: '중괄호빠짐 괄호안닫음 css중간부터안먹힘 아래전부안됨 밑에css안먹음 문법오류 갑자기깨짐',
  },
  {
    id: 'why-comment-slash', name: '주석 아래가 통째로 안 먹어요', ko: '// 는 CSS 주석이 아님', cat: 'why', lv: 2, kind: 'why',
    easy: '주석 바로 아래 규칙만 사라졌다면, 주석을 // 로 적었는지 봐요. CSS 의 주석은 /* 로 열고 */ 로 닫는 것 하나뿐이에요.',
    pro: 'CSS 에는 한 줄 주석이 없어서, // 부터 여는 중괄호 앞까지를 모두 선택자로 읽어요. 그런 선택자는 없으니 규칙 하나를 버리고, 그다음 규칙부터는 멀쩡해요. 중괄호 안에서는 세미콜론까지가 버려져요. 그래서 선언 앞에 // 를 붙이면 주석처럼 잘 꺼지지만, // 뒤에 말만 적으면 다음 줄의 선언이 함께 죽어요. Sass 는 // 를 알아들어서, 거기서 옮겨 온 코드에 자주 남아 있어요.',
    tips: ['<!-- --> 도 CSS 의 주석이 아니에요. 그 안에 말을 적으면 // 와 똑같이 아래 규칙이 사라져요.', '/* 로 고쳤는데 더 많이 사라졌으면 */ 를 빠뜨린 거예요. 다음에 나오는 */ 까지 모두 주석이 돼요.'],
    html: `<div class="sun"></div>
<p>오늘 맑음</p>`,
    bad: `// 해 그림
.sun {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: #ffd65a;
}

p { font-weight: 700; }`,
    code: `/* 해 그림 */
.sun {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: #ffd65a;
}

p { font-weight: 700; }`,
    see: ['idea-comment', 'idea-rule', 'why-semicolon', 'why-brace-missing', 'idea-sass'],
    kw: '주석안됨 한줄주석 슬래시두개 css주석 주석처리 다음줄안먹힘 규칙사라짐 scss주석',
  },
  {
    id: 'why-class-dot', name: '꾸밈이 통째로 안 먹어요', ko: 'class 앞의 점이 빠짐', cat: 'why', lv: 2, kind: 'why',
    easy: '규칙 하나만 조금도 안 먹으면 선택자의 첫 글자를 봐요. card 라고만 적으면 <card> 라는 태그를 찾아요. class 로 붙인 이름은 .card 처럼 점을 찍어야 골라요.',
    pro: '점이 없는 이름은 태그 선택자예요. HTML 에 없는 태그여도 문법은 맞아서, 브라우저는 오류 없이 ‘아무도 안 맞는 규칙’ 으로 남겨 둬요. 그래서 개발자 도구에서도 그 요소의 스타일 목록에 아예 안 나와요. id 는 #card, 속성은 [data-card] 처럼 저마다 앞 글자가 달라요. 숫자로 시작하는 .2026 은 규칙이 통째로 버려지니 이름은 글자로 시작해요.',
    tips: ['HTML 에는 점을 안 찍어요. class=".card" 로 적으면 이름이 달라져서 또 안 맞아요.', '점이 있는데도 안 먹으면 대소문자를 봐요. .Card 와 class="card" 는 서로 다른 이름이에요.', '모든 규칙이 안 먹으면 점 문제가 아니라 CSS 파일이 안 이어진 거예요.'],
    html: `<div class="card">
  <p>제주</p>
  <b>18도</b>
</div>`,
    bad: `card {
  padding: 14px 24px;
  border-radius: 20px;
  background: #3451c6;
  color: #fff;
  text-align: center;
}

p { margin: 0; }

b { font-size: 32px; }`,
    code: `.card {
  padding: 14px 24px;
  border-radius: 20px;
  background: #3451c6;
  color: #fff;
  text-align: center;
}

p { margin: 0; }

b { font-size: 32px; }`,
    see: ['sel-class', 'vs-id-class', 'why-selector-space', 'idea-devtools', 'html:attr-class', 'html:why-css-not-linked'],
    kw: 'css안먹힘 css적용안됨 클래스안먹힘 클래스선택자 점빠짐 스타일적용안됨 하나만안먹음 선택자틀림',
  },
  {
    id: 'why-selector-space', name: '한 줄만 키우는 게 안 돼요', ko: '선택자에 빈칸이 하나 더', cat: 'why', lv: 2, kind: 'why',
    easy: 'temp 와 big 이 한 태그에 같이 붙어 있는데 .temp .big 으로 띄우면, temp 안에 든 big 을 찾아요. 그런 것은 없으니 아무 일도 안 생겨요. .temp.big 처럼 붙여요.',
    pro: '선택자의 빈칸은 보기 좋으라고 넣는 것이 아니라 ‘안에 든’ 이라는 뜻이에요. 붙여 적으면 한 요소가 갖춰야 할 조건이 하나씩 늘어나요. a :hover 가 링크가 아니라 링크 안의 그림에 걸리는 것도 이 빈칸 때문이에요. 쉼표와 > 의 앞뒤에 넣은 빈칸은 뜻이 없어서 마음대로 띄워도 돼요.',
    tips: ['HTML 은 거꾸로예요. class="temp big" 처럼 띄어야 이름이 둘이 돼요.', '안쪽 요소를 고르려던 것이면 빈칸이 맞아요. big 이 temp 와 같은 태그에 있는지, 그 안에 있는지부터 봐요.', '규칙 안에 규칙을 넣어 적었다면 .big 이 아니라 &.big 이에요. & 가 없으면 빈칸이 있는 것과 같아요.'],
    html: `<p class="temp">3도</p>
<p class="temp big">18도</p>`,
    bad: `.temp {
  margin: 0;
  font-size: 20px;
}

.temp .big {
  color: #b3400a;
  font-size: 48px;
}`,
    code: `.temp {
  margin: 0;
  font-size: 20px;
}

.temp.big {
  color: #b3400a;
  font-size: 48px;
}`,
    see: ['sel-compound', 'sel-descendant', 'nesting', 'why-class-dot', 'why-descendant-wide', 'html:attr-class'],
    kw: '클래스두개 클래스여러개 다중클래스 클래스안먹힘 붙여쓰기 띄어쓰기 선택자안먹힘 hover안됨',
  },
  {
    id: 'why-descendant-wide', name: '안쪽 줄까지 꾸며져요', ko: '빈칸은 몇 겹이든 고름', cat: 'why', lv: 2, kind: 'why',
    easy: '바깥 줄에만 주려던 테두리가 안쪽 목록에도 생겼다면 .menu li 의 빈칸 때문이에요. 빈칸은 몇 겹 안에 있든 다 골라요. .menu > li 로 적으면 바로 아래 한 겹만 골라요.',
    pro: '브라우저는 li 하나하나에서 위로 거슬러 올라가며 .menu 가 있는지 찾아요. 안쪽 li 도 몇 칸 위에 .menu 가 있으니 맞는 거예요. > 는 바로 위 부모 하나만 봐요. 다만 글자색처럼 물려받는 속성은 바깥 줄에만 줘도 안쪽으로 내려가요. 남이 만든 부품이 안에 들어올 자리라면 .menu-item 처럼 class 를 따로 붙이는 쪽이 튼튼해요.',
    tips: ['메뉴의 링크라면 .menu > li > a 처럼 끝까지 한 겹씩 이어요. .menu > li a 는 안쪽 링크까지 다시 골라요.', '바깥은 그대로 두고 안쪽만 되돌리려면 .menu li li 에 border: 0 을 적어요.'],
    html: `<ul class="menu">
  <li>서울</li>
  <li>제주
    <ul>
      <li>우도</li>
    </ul>
  </li>
</ul>`,
    bad: `ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.menu li {
  margin: 6px;
  padding: 4px 14px;
  border: 3px solid #3451c6;
}`,
    code: `ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.menu > li {
  margin: 6px;
  padding: 4px 14px;
  border: 3px solid #3451c6;
}`,
    see: ['sel-child', 'vs-descendant-child', 'pick-not-nested', 'pick-nested-list', 'idea-inheritance', 'why-selector-space'],
    kw: '서브메뉴 하위메뉴 자식선택자 자손선택자 안쪽까지적용 자식까지적용 중첩목록 드롭다운메뉴 다같이바뀜 테두리겹침',
  },
  {
    id: 'why-invalid-list', name: '함께 적은 것이 다 안 먹어요', ko: '틀린 선택자가 하나 섞임', cat: 'why', lv: 3, kind: 'why',
    easy: '쉼표로 묶은 선택자는 하나만 틀려도 모두 함께 버려져요. li:first 는 CSS 에 없는 말이라 멀쩡한 h3 까지 꾸밈을 잃었어요. :first-child 로 고치면 둘 다 돌아와요.',
    pro: '선택자 목록에 모르는 것이 있으면 규칙 전체를 버리도록 정해져 있어요. :first, :eq(0), :visible 은 jQuery 가 만든 이름이라 CSS 의 선택자로는 못 써요. :is(h3, li:first) 로 감싸면 모르는 것만 빠지고 h3 는 살아요. 가상 요소는 :is() 에 못 넣어요. ::-webkit-slider-thumb 과 ::-moz-range-thumb 처럼 브라우저마다 이름이 다른 것은 규칙을 따로 적어요.',
    tips: ['맨 끝에 쉼표가 하나 남아도 규칙이 통째로 버려져요. 줄 하나를 지운 뒤에 자주 생겨요.', '콘솔에 CSS.supports("selector(li:first)") 를 치면 브라우저가 아는 선택자인지 참과 거짓으로 알려 줘요.'],
    html: `<h3>준비물</h3>
<ul>
  <li>우산</li>
  <li>지도</li>
</ul>`,
    bad: `ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

h3, li {
  margin: 0 0 6px;
  padding: 3px 26px;
  font-size: 20px;
}

h3, li:first {
  background: #4f7a5a;
  color: #fff;
}`,
    code: `ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

h3, li {
  margin: 0 0 6px;
  padding: 3px 26px;
  font-size: 20px;
}

h3, li:first-child {
  background: #4f7a5a;
  color: #fff;
}`,
    see: ['sel-list', 'is', 'first-child', 'at-supports', 'why-comment-slash', 'why-specificity'],
    kw: '쉼표 콤마 선택자목록 여러개한번에 jquery :first 다안먹힘 규칙사라짐 -webkit- -moz- 슬라이더꾸미기',
  },
  {
    id: 'why-unit-missing', name: '적은 크기대로 안 나와요', ko: '숫자 뒤에 단위가 없음', cat: 'why', lv: 2, kind: 'why',
    easy: '너비와 높이를 적었는데 꿈쩍도 안 하면 숫자 뒤를 봐요. width: 110 처럼 단위가 없으면 브라우저는 그 줄을 없는 것으로 쳐요. 110px 로 적어야 길이가 돼요.',
    pro: 'CSS 의 길이는 단위까지 있어야 값이 돼요. 0 만 단위 없이 적을 수 있어요. 거꾸로 line-height: 1.5, opacity, z-index, flex: 1 은 원래 숫자만 적는 값이에요. HTML 의 width="110" 과 SVG 의 속성은 숫자만 적는 것이 맞아서, 옮겨 적다가 자주 헷갈려요. 자바스크립트로 el.style.width = 110 을 넣을 때도 똑같이 무시되니 문자열 110px 로 넣어요.',
    tips: ['width: 110 px 처럼 띄어 적어도 버려져요. 숫자와 단위는 붙여요.', '<!doctype html> 이 없는 옛 문서는 숫자만 적은 너비도 px 로 읽어 줘요. doctype 을 넣고 배치가 무너졌다면 단위부터 찾아요.'],
    html: `<div class="box">제주</div>`,
    bad: `.box {
  width: 110;
  height: 90;
  background: #a3b8f8;
  font-size: 20px;
  text-align: center;
}`,
    code: `.box {
  width: 110px;
  height: 90px;
  background: #a3b8f8;
  font-size: 20px;
  text-align: center;
}`,
    see: ['unit-px', 'width', 'why-calc-space', 'why-semicolon', 'vs-unitless-line-height', 'html:idea-quirks-mode'],
    kw: 'width안먹힘 height안먹힘 너비안먹힘 크기안바뀜 px빠짐 단위빠짐 픽셀 크기조절안됨 사이즈',
  },
  {
    id: 'why-calc-space', name: '단추가 아랫줄로 떨어져요', ko: 'calc 빼기에 빈칸이 없음', cat: 'why', lv: 2, kind: 'why',
    easy: '입력 칸 옆에 있어야 할 단추가 아랫줄로 떨어졌다면 빼기의 앞뒤를 봐요. calc(100%-70px) 처럼 붙이면 그 줄이 버려져서 입력 칸이 원래 너비로 돌아가요. calc(100% - 70px) 로 띄워요.',
    pro: 'CSS 에서는 빼기표가 이름의 글자로도 쓰여요. 그래서 붙여 적으면 셈인지 이름의 일부인지, 음수 -70px 인지 가릴 수 없어서 틀린 값으로 쳐요. 한쪽만 띄어도 안 되고, 더하기도 마찬가지예요. 곱하기와 나누기는 붙여 적어도 돼요. min(), max(), clamp() 안에서 바로 셈할 때도 이 규칙을 따라요.',
    tips: ['띄었는데도 그대로면 단위를 봐요. calc(100% - 70) 은 길이에서 그냥 숫자를 뺄 수 없어서 버려져요.', '셈하지 않는 길도 있어요. 폼에 display: flex 를, 입력 칸에 flex: 1 과 min-width: 0 을 주면 남는 자리를 알아서 채워요.'],
    html: `<form>
  <input value="제주" aria-label="도시">
  <button>찾기</button>
</form>`,
    bad: `form { width: 156px; }

input, button {
  box-sizing: border-box;
  height: 52px;
  border: 3px solid #3451c6;
  font-weight: 700;
}

input { width: calc(100%-70px); }

button {
  width: 60px;
  background: #3451c6;
  color: #fff;
}`,
    code: `form { width: 156px; }

input, button {
  box-sizing: border-box;
  height: 52px;
  border: 3px solid #3451c6;
  font-weight: 700;
}

input { width: calc(100% - 70px); }

button {
  width: 60px;
  background: #3451c6;
  color: #fff;
}`,
    w: 180,
    see: ['fn-calc', 'why-unit-missing', 'fn-min', 'flex-1', 'make-search-box', 'why-flex-min-width'],
    kw: 'calc안먹힘 calc안됨 계산식 빼기 띄어쓰기 100%빼기 너비계산 줄바뀜 버튼밑으로 입력칸옆에버튼',
  },
  {
    id: 'why-var-missing', name: '단추가 사라졌어요', ko: '변수 이름의 철자가 다름', cat: 'why', lv: 2, kind: 'why',
    easy: 'var() 에 적은 이름이 만들어 둔 변수와 한 글자라도 다르면 그 색은 없는 것이 돼요. 바탕이 투명해지고 흰 글자만 남아서 단추가 사라진 듯 보여요. 두 이름을 똑같이 맞춰요.',
    pro: 'var() 가 든 선언은 화면에 그릴 때에야 값을 알 수 있어서, 이름이 틀려도 바로 버리지 않아요. 변수가 없는 것을 알았을 때는 앞에 다른 background 를 적어 뒀더라도 그것은 이미 진 다음이에요. 그래서 그 색으로 돌아가지 않고 초깃값인 투명이 돼요. 이것을 ‘계산값 시점에 무효’ 라고 해요. 글자색처럼 상속되는 속성은 부모의 색을 받아요. var(--main, #3451c6) 처럼 대신할 값을 적어 두면 이런 때에도 색이 남아요.',
    tips: ['이름이 같아 보이면 대소문자와 붙임표를 봐요. --btn-bg 와 --btnBg, --Main 과 --main 은 서로 다른 변수예요.', '이름이 맞는데도 투명하면 변수에 든 값을 봐요. 색 앞의 # 를 빠뜨려도 똑같이 사라져요.'],
    html: `<p>내일 떠나요</p>
<button class="go">예약하기</button>`,
    bad: `:root { --main: #3451c6; }

.go {
  min-height: 52px;
  padding: 0 20px;
  border: 0;
  background: var(--mian);
  color: #fff;
  font-size: 20px;
}`,
    code: `:root { --main: #3451c6; }

.go {
  min-height: 52px;
  padding: 0 20px;
  border: 0;
  background: var(--main);
  color: #fff;
  font-size: 20px;
}`,
    see: ['fn-var', 'fn-var-fallback', 'why-var-scope', 'idea-custom-property', 'idea-computed-value', 'make-btn-basic'],
    kw: 'css변수안됨 css변수안먹힘 var안먹힘 버튼안보임 배경색사라짐 투명해짐 오타 사용자정의속성',
  },
  {
    id: 'why-var-scope', name: '카드 밖에는 색이 없어요', ko: '카드 안에서만 사는 변수', cat: 'why', lv: 2, kind: 'why',
    easy: '변수는 그것을 적은 요소와 그 안쪽에서만 쓸 수 있어요. .card 에 적은 색을 카드 밖에서 꺼내면 아무것도 안 나와요. 여러 곳에서 쓸 색이면 :root 로 옮겨요.',
    pro: 'CSS 변수도 color 처럼 물려받는 속성이라 부모에서 자식으로만 내려가요. 옆이나 위로는 안 가요. 문서의 맨 바깥인 :root 에 두면 모두가 물려받아요. 이 성질을 거꾸로 쓰면, 바탕값은 :root 에 두고 카드 하나에만 --main 을 다시 적어서 그 안의 색만 바꿀 수 있어요.',
    tips: [':root 에서 --line: 2px solid var(--main) 으로 만든 변수는 거기서 셈이 끝나요. 카드에서 --main 만 바꿔도 --line 은 그대로예요.', '자바스크립트로 넣은 변수도 같아요. 모두가 쓰게 하려면 document.documentElement 의 style 에 넣어요.'],
    html: `<div class="card">
  <p class="tag">맑음</p>
</div>
<p class="tag">흐림</p>`,
    bad: `.card {
  --main: #ffd65a;
  margin-bottom: 12px;
  padding: 10px;
  border: 3px solid #3451c6;
}

.tag {
  margin: 0;
  padding: 7px 24px;
  background: var(--main);
  font-size: 18px;
}`,
    code: `:root { --main: #ffd65a; }

.card {
  margin-bottom: 12px;
  padding: 10px;
  border: 3px solid #3451c6;
}

.tag {
  margin: 0;
  padding: 7px 24px;
  background: var(--main);
  font-size: 18px;
}`,
    see: ['root', 'idea-custom-property', 'idea-inheritance', 'why-var-missing', 'idea-component-variables', 'idea-color-tokens'],
    kw: 'css변수안됨 변수범위 스코프 전역변수 :root 변수안먹힘 다른곳에서안됨 밖에서안됨 var',
  },
  {
    id: 'why-link-color', name: '링크만 파란색이에요', ko: '링크에 따로 있는 기본 색', cat: 'why', lv: 2, kind: 'why',
    easy: '상자에 color: #fff 를 줘도 그 안의 링크는 파란색으로 남아요. 링크에는 브라우저가 미리 정해 둔 색이 있어서 부모의 색을 물려받지 않아요. a 에 color: inherit 을 주면 둘레의 글과 같아져요.',
    pro: '물려받은 값은 그 요소를 고른 규칙이 하나도 없을 때만 쓰여요. 브라우저의 기본 스타일시트가 링크를 직접 고르고 있으니, 부모 쪽 선언에 !important 를 붙여도 링크에는 닿지 않아요. 방문한 링크의 보라색도 같은 한 줄로 함께 맞춰져요. 본문 속 링크라면 밑줄은 남겨 둬요. 색까지 같아지면 누를 수 있는 곳인지 알 길이 밑줄뿐이에요.',
    tips: ['그래도 그대로면 내 CSS 나 라이브러리에 a { color: … } 가 또 있는지 봐요. 나중에 적힌 쪽이 이겨요.', '메뉴의 링크만 바꾸려면 .menu a 처럼 좁혀 적어요. a 에 바로 주면 본문의 링크까지 색을 잃어요.'],
    html: `<div class="notice">
  <b>내일은 비</b>
  <a href="#rain">자세히</a>
</div>`,
    bad: `.notice {
  padding: 18px 20px;
  background: #3451c6;
  color: #fff;
  font-size: 20px;
}

.notice b { display: block; }`,
    code: `.notice {
  padding: 18px 20px;
  background: #3451c6;
  color: #fff;
  font-size: 20px;
}

.notice b { display: block; }

.notice a { color: inherit; }`,
    see: ['val-inherit', 'link', 'idea-inheritance', 'idea-style-origin', 'why-button-font', 'why-hover-order'],
    kw: 'a태그색안바뀜 링크색안바뀜 링크색바꾸기 하이퍼링크색 파란글자 보라색글자 color안먹힘 글자색안바뀜',
  },
  {
    id: 'why-button-font', name: '단추 글자만 작아요', ko: '글꼴을 안 물려받음', cat: 'why', lv: 2, kind: 'why',
    easy: '폼에 글자 크기를 줘도 입력 칸과 단추의 글자는 작은 채로 남아요. 이 칸들의 글꼴은 브라우저가 따로 정해 두거든요. font: inherit 한 줄이면 둘레의 글과 똑같아져요.',
    pro: '크롬과 파이어폭스는 13.3333px, 맥의 사파리는 11px 을 기본으로 줘요. 글꼴 이름도 달라서, 본문에 웹 글꼴을 깔아도 단추만 시스템 글꼴로 남아요. font 는 단축 속성이라 inherit 하나로 크기와 굵기, 줄 높이까지 함께 물려받아요. 글자색과 letter-spacing 은 font 에 들어 있지 않아서 따로 inherit 을 줘야 해요.',
    tips: ['textarea 와 select 도 같이 적어요. 빠뜨리면 크롬과 파이어폭스에서 textarea 만 타자기 글꼴로 남아요.', 'font-family 만 물려받게 하면 크기는 그대로 작아요. font 로 한꺼번에 받아요.'],
    html: `<div class="ask">
  <p>어디로?</p>
  <input value="제주" aria-label="도시">
  <button>찾기</button>
</div>`,
    bad: `.ask {
  width: 110px;
  font-size: 26px;
}

.ask p { margin: 0; }

input, button {
  box-sizing: border-box;
  width: 100%;
  min-height: 44px;
}`,
    code: `.ask {
  width: 110px;
  font-size: 26px;
}

.ask p { margin: 0; }

input, button {
  box-sizing: border-box;
  width: 100%;
  min-height: 44px;
  font: inherit;
}`,
    see: ['font', 'val-inherit', 'idea-form-style', 'idea-inheritance', 'make-input', 'why-link-color'],
    kw: '버튼폰트 버튼글꼴 입력칸글꼴 input폰트 button폰트적용안됨 글씨작음 글꼴안바뀜 textarea글꼴 폼',
  },
  {
    id: 'why-font-fallback', name: '글꼴이 안 바뀌어요', ko: '글꼴 파일을 안 불러옴', cat: 'why', lv: 2, kind: 'why',
    easy: 'font-family 에 이름만 적는다고 글꼴이 따라오지 않아요. 보는 사람의 기기에 없으면 뒤에 적은 sans-serif 로 나와요. @font-face 로 그 이름에 글꼴 파일을 이어 줘요.',
    pro: '내 컴퓨터에서만 잘 보였다면 거기에 그 글꼴이 깔려 있어서예요. @font-face 의 font-family 는 내가 붙이는 이름이라 아래에서 쓰는 이름과 글자까지 같아야 해요. 예시는 기기에 든 글꼴을 local() 로 꺼냈지만, 보통은 url(trip.woff2) 로 파일을 받아요. 그 주소는 HTML 이 아니라 CSS 파일이 있는 곳에서부터 세요.',
    tips: ['네트워크 칸에서 글꼴 파일을 찾아봐요. 404 면 주소가 틀렸고, 부른 적이 없으면 이름이 서로 달라요.', '따옴표로 감싼 이름 뒤에 쉼표가 빠지거나, 숫자로 시작하는 낱말이 든 이름에 따옴표가 없으면 그 줄이 통째로 버려져요.', '영어만 바뀌고 한글은 그대로면 그 글꼴에 한글이 들어 있지 않은 거예요.'],
    html: `<h2>Jeju 2026</h2>`,
    bad: `h2 {
  width: 110px;
  font-family: 'Trip Title', sans-serif;
  font-size: 44px;
  line-height: 1.1;
}`,
    code: `@font-face {
  font-family: 'Trip Title';
  src: local('Georgia'), local('Times New Roman');
}

h2 {
  width: 110px;
  font-family: 'Trip Title', sans-serif;
  font-size: 44px;
  line-height: 1.1;
}`,
    views: [
      `<style>h2 { width: 110px; font: 700 44px/1.1 sans-serif; }</style><h2>Jeju 2026</h2>`,
      `<style>h2 { width: 110px; font: 700 44px/1.1 Georgia, 'Times New Roman', serif; }</style><h2>Jeju 2026</h2>`,
    ],
    see: ['at-font-face', 'font-family', 'idea-web-font', 'idea-font-fallback', 'at-font-src', 'why-font-weight'],
    kw: '폰트안바뀜 폰트적용안됨 font-family안먹힘 웹폰트안나옴 글씨체안바뀜 구글폰트 woff2 한글폰트',
  },
  {
    id: 'why-font-weight', name: '굵기를 올려도 똑같아요', ko: '그 굵기가 없는 글꼴', cat: 'why', lv: 2, kind: 'why',
    easy: '500 을 줘도 400 과 똑같다면 글꼴에 500 짜리 굵기가 없는 거예요. 브라우저는 가진 것 가운데 가까운 것으로 대신해요. 있는 굵기를 적거나, 그 굵기의 파일을 더 불러와요.',
    pro: '대신할 굵기를 고르는 차례가 정해져 있어요. 500 은 400 부터 찾고, 600 은 더 굵은 700 부터 찾아요. 그래서 400 과 700 만 있는 글꼴에서는 500 을 줘도 아무 일이 없다가 600 에서 갑자기 굵어져요. 굵은 것이 하나도 없으면 획을 덧칠해 흉내 내는데, 획이 많은 한글은 뭉개져 보여요. 가변 글꼴은 파일 하나에 굵기가 이어져 있어서 500 도 그대로 나와요.',
    tips: ['@font-face 를 굵기마다 적었으면 font-weight 도 하나씩 적었는지 봐요. 안 적으면 모두 400 으로 올라가서 마지막 것만 쓰여요.', '웹 글꼴 서비스의 주소에는 고른 굵기만 들어 있어요. 500 을 쓰려면 그 주소부터 다시 받아요.'],
    html: `<p>Seoul</p>
<p class="here">Jeju</p>`,
    bad: `p {
  margin: 0;
  font-family: Georgia, serif;
  font-size: 40px;
  line-height: 1.3;
}

.here { font-weight: 500; }`,
    code: `p {
  margin: 0;
  font-family: Georgia, serif;
  font-size: 40px;
  line-height: 1.3;
}

.here { font-weight: 700; }`,
    see: ['font-weight', 'at-font-weight-range', 'at-font-face', 'font-synthesis', 'idea-web-font', 'why-font-fallback'],
    kw: 'font-weight안먹힘 글자굵기안됨 볼드안됨 폰트굵기안바뀜 600 미디엄 세미볼드 굵기차이없음 가변폰트',
  },
  {
    id: 'why-korean-break', name: '낱말이 반으로 갈라져요', ko: '한글은 글자마다 끊김', cat: 'why', lv: 2, kind: 'why',
    easy: '영어는 띄어쓰기에서만 줄이 바뀌지만 한글은 글자 사이 어디서나 바뀌어요. 그래서 ‘우산을’ 이 두 줄로 갈라져요. word-break: keep-all 을 주면 한글도 띄어쓴 자리에서만 바뀌어요.',
    pro: '한글 문서는 글자마다 끊는 법과 띄어쓰기에서 끊는 법을 둘 다 써 왔고, CSS 는 앞의 것을 기본으로 삼았어요. lang="ko" 를 적어도 이 기본은 안 바뀌어요. 물려받는 속성이라 body 에 한 번 주면 페이지 전체에 들어요. 대신 오른쪽 끝이 들쭉날쭉해지니, 제목에는 text-wrap: balance 를 더해 줄 길이를 고르게 맞춰요.',
    tips: ['keep-all 을 준 뒤 긴 주소가 칸을 뚫고 나가면 overflow-wrap: anywhere 를 짝으로 더해요.', '줄이 바뀌는 자리마다 <br> 을 넣어 맞추지 않아요. 화면 폭이 달라지면 엉뚱한 데서 끊겨요.'],
    html: `<p class="say">내일은 <mark>우산을</mark> 챙겨요</p>`,
    bad: `.say {
  width: 112px;
  font-size: 26px;
}

mark { background: #ffd65a; }`,
    code: `.say {
  width: 112px;
  font-size: 26px;
  word-break: keep-all;
}

mark { background: #ffd65a; }`,
    views: [
      `<style>.say { width: 112px; font-size: 26px; word-break: normal; } mark { background: #ffd65a; }</style><p class="say">내일은 <mark>우산을</mark> 챙겨요</p>`,
      `<style>.say { width: 112px; font-size: 26px; word-break: keep-all; } mark { background: #ffd65a; }</style><p class="say">내일은 <mark>우산을</mark> 챙겨요</p>`,
    ],
    see: ['break-keep-all', 'word-break', 'vs-word-break-wrap', 'idea-korean-type', 'wrap-balance', 'why-long-word'],
    kw: '한글줄바꿈 단어잘림 단어중간에줄바꿈 한글줄바꿈이상 글자잘림 줄바꿈이상함 단어중간에줄바뀜 keep-all 띄어쓰기단위 어절',
  },
  {
    id: 'why-long-word', name: '긴 주소가 상자를 뚫고 나가요', ko: '끊을 자리가 없는 글', cat: 'why', lv: 2, kind: 'why',
    easy: '띄어쓰기가 없는 긴 주소나 파일 이름은 줄을 바꿀 자리가 없어서 옆으로 쭉 나가요. 상자에 overflow-wrap: anywhere 를 주면 넘칠 때만 글자 사이에서 끊어서 안에 담아요.',
    pro: '브라우저는 글을 잃느니 상자를 넘치는 쪽을 골라요. 그래서 주소 하나가 페이지 전체에 가로 스크롤을 만들기도 해요. 댓글과 제목처럼 남이 적은 글이 들어오는 자리에는 처음부터 넣어 두면 좋아요. 물려받는 속성이라 body 에 줄 수도 있는데, 그때는 overflow-wrap: break-word 로 줘요. anywhere 로 주면 표와 플렉스의 칸이 짧은 낱말까지 쪼개질 만큼 좁아지기도 해요.',
    tips: ['그대로면 white-space: nowrap 이나 pre 가 위에서 내려왔는지 봐요. 그러면 끊을 자리가 있어도 줄이 안 바뀌어요.', '보기 좋은 자리에서 끊고 싶으면 주소의 빗금 뒤마다 <wbr> 을 넣어요. 넘칠 때만 거기서 바뀌어요.'],
    html: `<p class="link">https://example.com/jejuwinterphotos2026</p>`,
    bad: `.link {
  width: 120px;
  padding: 10px;
  background: #ffd65a;
  font-size: 16px;
}`,
    code: `.link {
  width: 120px;
  padding: 10px;
  background: #ffd65a;
  font-size: 16px;
  overflow-wrap: anywhere;
}`,
    w: 200,
    see: ['overflow-wrap', 'wrap-anywhere', 'vs-word-break-wrap', 'why-horizontal-scroll', 'why-ellipsis', 'html:wbr'],
    kw: '긴글자넘침 url넘침 글자넘침 글자가넘쳐요 이메일넘침 영어줄바꿈안됨 줄바꿈안됨 글자가밖으로 word-wrap break-word 삐져나옴',
  },
  {
    id: 'why-ellipsis', name: '글 끝에 … 가 안 나와요', ko: '셋 가운데 둘이 빠짐', cat: 'why', lv: 2, kind: 'why',
    easy: 'text-overflow: ellipsis 만 적으면 글은 그냥 다음 줄로 넘어가요. 줄을 못 바꾸게 하는 white-space: nowrap 과 넘친 것을 가리는 overflow: hidden 까지, 셋이 모여야 … 이 나와요.',
    pro: 'text-overflow 는 ‘넘쳐서 잘린 자리에 무엇을 그릴까’ 만 정해요. nowrap 이 없으면 넘치지 않고 hidden 이 없으면 잘리지 않으니 그릴 자리가 안 생겨요. 넘치려면 너비도 정해져 있어야 해요. span 같은 인라인 요소는 너비를 줘도 안 들어서, 셋을 다 적어도 그대로예요. display: block 이나 inline-block 을 더해요.',
    tips: ['글을 감싼 상자가 플렉스의 칸이면 그 상자에 min-width: 0 을 줘요. 칸이 글 길이만큼 늘어나 버려서 넘칠 일이 없거든요.', '표의 칸이면 table 에 너비와 table-layout: fixed 를 줘요. 안 그러면 표가 글을 따라 넓어져요.'],
    html: `<p class="name">제주 겨울 바다 여행 사진</p>`,
    bad: `.name {
  width: 96px;
  padding: 10px;
  background: #c9d6ff;
  font-size: 20px;
  text-overflow: ellipsis;
}`,
    code: `.name {
  width: 96px;
  padding: 10px;
  overflow: hidden;
  background: #c9d6ff;
  font-size: 20px;
  text-overflow: ellipsis;
  white-space: nowrap;
}`,
    see: ['text-overflow', 'ellipsis', 'space-nowrap', 'idea-truncate', 'why-line-clamp', 'why-flex-min-width'],
    kw: '말줄임안됨 말줄임표 점점점 ellipsis안먹힘 한줄자르기 글자자르기 긴제목 text-overflow안됨 nowrap',
  },
  {
    id: 'why-line-clamp', name: '두 줄에서 안 잘려요', ko: '짝이 되는 선언이 없음', cat: 'why', lv: 2, kind: 'why',
    easy: '-webkit-line-clamp: 2 는 혼자서는 아무 일도 안 해요. display: -webkit-box 와 -webkit-box-orient: vertical 이 함께 있어야 줄을 세요. overflow: hidden 까지 네 줄이 한 벌이에요.',
    pro: '옛 플렉스박스인 -webkit-box 에 딸린 속성이라, 세로로 쌓는 그 상자에서만 들어요. 이름은 낡았어도 표준에 이 짝이 그대로 적혀 있어서 세 브라우저가 모두 지켜요. 접두사 없는 line-clamp 는 아직 어느 브라우저의 정식 판에도 없어요. 다른 규칙이 display 를 flex 나 block 으로 덮으면 그 자리에서 풀려요. 개발자 도구에서 display 가 살아 있는지부터 봐요.',
    tips: ['아래쪽 padding 이 있으면 잘린 셋째 줄이 그 사이로 비쳐요. 여백은 바깥 상자에 줘요.', '빌드 도구가 -webkit-box-orient 를 낡은 줄로 보고 지울 때가 있어요. 브라우저가 받은 CSS 에 남아 있는지 봐요.'],
    html: `<p class="memo">바다는 맑고 바람이 조금 불었어요. 내일은 우도에 가요.</p>`,
    bad: `.memo {
  overflow: hidden;
  width: 112px;
  padding: 0 8px;
  background: #ffd65a;
  font-size: 18px;
  -webkit-line-clamp: 2;
}`,
    code: `.memo {
  display: -webkit-box;
  overflow: hidden;
  width: 112px;
  padding: 0 8px;
  background: #ffd65a;
  font-size: 18px;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}`,
    see: ['line-clamp', 'idea-truncate', 'why-ellipsis', 'make-fade-more', 'overflow-hidden', 'idea-vendor-prefix'],
    kw: '여러줄말줄임 두줄말줄임 세줄말줄임 line-clamp안먹힘 말줄임안됨 -webkit-box 줄수제한 글자자르기',
  },
  {
    id: 'why-line-height-overlap', name: '큰 글자가 서로 겹쳐요', ko: '물려받은 px 줄 높이', cat: 'why', lv: 2, kind: 'why',
    easy: '본문에 맞춘 line-height: 22px 이 제목까지 내려가면, 글자는 40px 인데 줄은 22px 이라 윗줄과 아랫줄이 겹쳐요. 1.4 처럼 단위 없이 적으면 글자 크기에 맞춰 줄도 커져요.',
    pro: 'px 은 그대로, em 과 % 는 부모에서 셈을 끝낸 길이로 내려가요. 단위 없는 수만 그 수 그대로 내려가서 자식이 제 글자 크기에 곱해요. 그래서 줄 높이는 body 에 1.6 처럼 수로 한 번 적고, 큰 제목에서만 1.2 쯤으로 좁혀요. 제목이 한 줄일 때는 멀쩡해 보이다가, 휴대폰에서 두 줄이 될 때에야 드러나는 일이 많아요.',
    tips: ['수로 바꿨는데도 겹치면 제목을 고른 규칙을 봐요. font: 700 40px/22px 의 빗금 뒤도 줄 높이예요.', '글자의 위아래가 잘려 나가면 겹친 것이 아니에요. 상자의 overflow: hidden 이 넘친 글자를 자른 거예요.'],
    html: `<article>
  <h2>제주 여행</h2>
</article>`,
    bad: `article {
  width: 100px;
  line-height: 22px;
}

h2 {
  margin: 0;
  font-size: 40px;
}`,
    code: `article {
  width: 100px;
  line-height: 1.4;
}

h2 {
  margin: 0;
  font-size: 40px;
}`,
    see: ['line-height', 'vs-unitless-line-height', 'idea-inheritance', 'idea-type-scale', 'why-em-nested', 'font'],
    kw: '글자겹침 줄겹침 줄간격안됨 행간 줄간격좁음 제목겹침 모바일제목 line-height안먹힘 텍스트겹침',
  },
  {
    id: 'why-em-nested', name: '안으로 갈수록 글자가 커져요', ko: 'em 은 겹치면 곱해짐', cat: 'why', lv: 2, kind: 'why',
    easy: 'font-size 에 쓴 em 은 부모 글자의 몇 배라는 뜻이에요. li 안에 li 가 또 있으면 1.4배의 1.4배로 곱해져요. 1.4rem 으로 바꾸면 몇 겹 안이든 같은 크기가 돼요.',
    pro: '16px 이 세 겹을 지나면 22.4px, 31.4px, 43.9px 로 불어나요. 0.9em 이면 거꾸로 안쪽이 점점 작아져서 못 읽게 돼요. 퍼센트로 적은 글자 크기도 부모가 기준이라 똑같이 곱해지고요. rem 은 html 의 글자 크기만 봐요. 글자 크기에는 rem 을 쓰고, 글자에 딸린 여백과 아이콘에 em 을 쓰면 겹칠 일이 없어요.',
    tips: ['맨 바깥 ul 에만 크기를 주는 길도 있어요. 안쪽 li 는 계산이 끝난 크기를 물려받기만 하니 em 이어도 안 불어나요.', '바꿨는데도 한 곳만 다르면 code 나 small 처럼 브라우저가 크기를 따로 둔 태그가 끼어 있는지 봐요.'],
    html: `<ul>
  <li>제주
    <ul>
      <li>우도
        <ul>
          <li>등대</li>
        </ul>
      </li>
    </ul>
  </li>
</ul>`,
    bad: `ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

li { font-size: 1.4em; }`,
    code: `ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

li { font-size: 1.4rem; }`,
    see: ['unit-em', 'unit-rem', 'vs-em-rem', 'font-size', 'idea-percentage', 'why-line-height-overlap'],
    kw: '글자점점커짐 글자점점작아짐 폰트크기이상함 중첩목록 em누적 em곱해짐 글씨크기다름 rem',
  },
  {
    id: 'why-list-dot', name: '목록 점이 밖으로 나가요', ko: '점 놓을 여백을 지움', cat: 'why', lv: 2, kind: 'why',
    easy: '목록의 점은 ul 의 왼쪽 padding 자리에 찍혀요. 여백을 초기화하며 padding: 0 을 주면 점이 상자 밖으로 밀려나요. 화면 왼쪽 끝이면 아예 안 보여요. 왼쪽 여백을 돌려주면 돼요.',
    pro: '브라우저는 처음부터 ul 과 ol 에 왼쪽 여백 40px 을 줘요. 점은 li 의 바깥쪽에 그려지는 것이 기본값이라, li 에 padding 을 줘서는 글만 밀리고 점은 안 따라 들어와요. list-style-position: inside 로 점을 글줄 안에 넣는 길도 있어요. 대신 글이 두 줄이 되면 둘째 줄이 점 밑에서 시작해요.',
    tips: ['자리가 있는데도 점이 없으면 list-style: none 이 걸린 거예요. 라이브러리의 초기화 CSS 는 여백과 점을 함께 지울 때가 많아요.', 'li 에 display: flex 를 주면 목록의 줄이 아니게 되어 점이 사라져요. 안에 span 을 하나 두고 거기에 줘요.', 'overflow: hidden 인 상자에서는 밖으로 나간 점이 잘려서, 원래 없던 것처럼 보여요.'],
    html: `<ul>
  <li>우산</li>
  <li>지도</li>
</ul>`,
    bad: `ul {
  box-sizing: border-box;
  width: 104px;
  margin: 0 0 0 28px;
  padding: 0;
  background: #ffd65a;
  font-size: 26px;
}`,
    code: `ul {
  box-sizing: border-box;
  width: 104px;
  margin: 0 0 0 28px;
  padding: 0 0 0 32px;
  background: #ffd65a;
  font-size: 26px;
}`,
    see: ['list-style-position', 'list-style', 'marker', 'idea-reset', 'make-check-list', 'html:ul'],
    kw: 'li점안나옴 리스트점사라짐 불릿안보임 목록기호 번호안나옴 ol숫자안보임 ul들여쓰기 왼쪽으로삐져나옴',
  },
  {
    id: 'why-opacity-child', name: '글자까지 흐려져요', ko: '통째로 비치는 opacity', cat: 'why', lv: 2, kind: 'why',
    easy: '글 뒤의 바탕만 비치게 하려고 opacity 를 주면 글자까지 함께 옅어져요. opacity 는 안에 든 것까지 통째로 비치게 하거든요. 바탕색을 rgb(255 255 255 / 0.4) 로 적으면 바탕만 비쳐요.',
    pro: '요소와 자식을 한 장의 그림으로 합친 다음 그 그림을 옅게 하는 속성이에요. 그래서 자식에 opacity: 1 을 적어도 되살아나지 않아요. 물려받은 값이 아니라 이미 합쳐진 뒤의 일이라서요. 바탕이 사진이라 색으로 못 바꾸면, ::before 를 뒤에 깔고 거기에만 opacity 를 줘요.',
    tips: ['변수에 담은 색이면 color-mix(in srgb, var(--main) 40%, transparent) 로 비치게 해요.', '뒤의 사진을 흐릿하게 만들려던 것이면 opacity 가 아니라 backdrop-filter: blur(8px) 예요.'],
    html: `<div class="photo">
  <p>제주 18도</p>
</div>`,
    bad: `.photo {
  width: 120px;
  padding: 24px 0;
  background: url(mountain.svg) center / cover;
}

p {
  margin: 0;
  background: #fff;
  opacity: 0.4;
  font: 700 24px/1.8 sans-serif;
  text-align: center;
}`,
    code: `.photo {
  width: 120px;
  padding: 24px 0;
  background: url(mountain.svg) center / cover;
}

p {
  margin: 0;
  background: rgb(255 255 255 / 0.4);
  font: 700 24px/1.8 sans-serif;
  text-align: center;
}`,
    see: ['opacity', 'vs-opacity-alpha', 'fn-rgb', 'fn-color-mix', 'backdrop-filter', 'idea-overlay'],
    kw: '배경만투명 배경투명도 투명도글자까지 글자투명해짐 자식투명도 반투명배경 rgba 투명배경 글씨흐려짐 자식도흐려짐',
  },
  {
    id: 'why-background-gone', name: '배경 그림이 안 나와요', ko: '안이 비어 높이가 0', cat: 'why', lv: 2, kind: 'why',
    easy: '배경은 상자가 있는 만큼만 칠해져요. 안이 빈 div 는 높이가 0 이라서 그림 주소가 맞아도 보일 자리가 없어요. height 나 aspect-ratio 로 높이를 주면 나와요.',
    pro: 'img 는 파일의 크기로 제 높이를 갖지만, 배경으로 깐 그림은 상자의 크기에 아무 영향을 안 줘요. 너비는 블록이라 저절로 차고 높이만 0 이 돼요. 화면 폭이 바뀌어도 사진 비율을 지키려면 height 대신 aspect-ratio: 16 / 9 를 줘요. 뜻이 있는 사진이면 img 로 넣는 것이 맞아요. 배경 그림은 화면 낭독기가 못 읽고, 인쇄할 때도 대개 빠져요.',
    tips: ['높이가 있는데도 비어 있으면 주소를 봐요. CSS 파일에 적은 주소는 HTML 이 아니라 그 CSS 파일이 있는 곳부터 세요.', '뒤에 background: #fff 같은 줄이 또 있으면 그림까지 지워져요. 색만 바꿀 때는 background-color 로 적어요.'],
    html: `<b>한라산</b>
<div class="photo"></div>`,
    bad: `.photo {
  width: 130px;
  background: url(mountain.svg) center / cover;
}`,
    code: `.photo {
  width: 130px;
  height: 80px;
  background: url(mountain.svg) center / cover;
}`,
    see: ['background-image', 'aspect-ratio', 'why-height-percent', 'vs-cover-contain', 'html:img', 'html:why-image-broken'],
    kw: 'background-image안나옴 배경이미지안됨 배경사진 url안됨 빈div 높이0 이미지경로 배경안보임',
  },
  {
    id: 'why-gradient-repeat', name: '바탕색이 줄무늬가 돼요', ko: '화면보다 짧은 html', cat: 'why', lv: 2, kind: 'why',
    easy: 'body 에 준 그라디언트가 가로줄로 되풀이되면 페이지가 화면보다 짧은 거예요. 내용 높이만큼만 그리고 나머지는 이어 붙이거든요. html 에 min-height: 100% 를 주면 한 번에 번져요.',
    pro: 'html 에 배경이 없으면 body 의 배경이 화면 전체로 번져 나가요. 이때 그림 한 장의 크기는 html 상자의 높이예요. 글이 한 줄이면 50px 쯤 되는 그림이 되고, background-repeat 의 초깃값이 repeat 이라 그것을 이어 붙여요. 글이 화면보다 길면 저절로 사라지는 일이라, 짧은 페이지에서만 보여요.',
    tips: ['no-repeat 만 주면 줄무늬는 없어져도 아래쪽이 하얗게 남아요. 높이부터 채워요.', 'html 에도 배경색이 있으면 body 의 그라디언트는 글이 있는 만큼만 칠해져요. 배경은 둘 가운데 한 곳에만 줘요.', 'body 에 min-height: 100vh 를 주는 길도 있어요. 이때 body 의 margin 을 안 지우면 스크롤이 생겨요.'],
    html: `<p>오늘 맑음</p>`,
    bad: `body {
  background: linear-gradient(#5b8def, #ffd65a);
}`,
    code: `html { min-height: 100%; }

body {
  background: linear-gradient(#5b8def, #ffd65a);
}`,
    views: [
      `<style>.win { width: 124px; height: 108px; padding: 4px 10px; border: 3px solid #15181d; border-radius: 10px; background: linear-gradient(#5b8def, #ffd65a) 0 0 / 100% 27px; font-size: 14px; }</style><div class="win">오늘 맑음</div>`,
      `<style>.win { width: 124px; height: 108px; padding: 4px 10px; border: 3px solid #15181d; border-radius: 10px; background: linear-gradient(#5b8def, #ffd65a); font-size: 14px; }</style><div class="win">오늘 맑음</div>`,
    ],
    see: ['fn-linear-gradient', 'background-repeat', 'background-attachment', 'min-height', 'why-height-percent', 'make-sunset'],
    kw: '그라데이션반복 그라데이션줄무늬 배경반복 배경색끊김 body배경 배경이짧음 linear-gradient 그라데이션안됨',
  },
  {
    id: 'why-radius-image', name: '사진 모서리만 뾰족해요', ko: '자식은 따로 안 잘림', cat: 'why', lv: 2, kind: 'why',
    easy: '카드를 둥글게 깎아도 안에 든 사진은 네모난 채로 튀어나와요. border-radius 는 카드의 바탕과 테두리만 깎고 자식은 안 잘라요. 카드에 overflow: hidden 을 주면 둥근 선을 따라 잘려요.',
    pro: 'overflow 의 초깃값이 visible 이라, 모서리를 넘은 자식도 그대로 그려요. hidden 이나 clip 이면 테두리 안쪽의 둥근 선이 자르는 선이 돼요. 카드 밖으로 나와야 하는 딱지나 말풍선이 있으면 그것까지 잘려요. 그때는 사진에 직접 border-radius: 24px 24px 0 0 을 줘요. 안쪽 반지름은 바깥 28px 에서 테두리 4px 을 뺀 값이라야 틈이 안 보여요.',
    tips: ['표는 border-collapse: collapse 이면 테두리가 둥글어지지 않고 네모난 채로 남아요. separate 로 바꾸고 border-spacing: 0 을 줘요.', '영상과 지도(iframe)도 네모난 채로 튀어나와요. 감싼 상자에 똑같이 줘요.'],
    html: `<div class="card">
  <img src="mountain.svg" alt="한라산">
  <p>제주</p>
</div>`,
    bad: `.card {
  width: 120px;
  border: 4px solid #3451c6;
  border-radius: 28px;
}

.card img {
  display: block;
  width: 100%;
}

.card p { margin: 4px 20px; }`,
    code: `.card {
  overflow: hidden;
  width: 120px;
  border: 4px solid #3451c6;
  border-radius: 28px;
}

.card img {
  display: block;
  width: 100%;
}

.card p { margin: 4px 20px; }`,
    see: ['border-radius', 'overflow-hidden', 'idea-nested-radius', 'why-overflow-absolute', 'why-tooltip-clipped', 'border-collapse'],
    kw: '이미지모서리둥글게 border-radius안먹힘 라운드안됨 사진모서리 카드이미지 튀어나옴 테이블모서리둥글게',
  },
  {
    id: 'why-hover-order', name: '올려도 링크 색이 그대로예요', ko: 'hover 를 먼저 적음', cat: 'why', lv: 2, kind: 'why',
    easy: 'a:hover 를 a:link 보다 먼저 적으면 마우스를 올려도 색이 안 바뀌어요. 올린 동안에도 a:link 는 계속 맞고, 힘이 같으면 뒤에 적은 쪽이 이기거든요. link, visited, hover, active 차례로 적어요.',
    pro: '가상 클래스는 하나가 켜지면 다른 것이 꺼지는 스위치가 아니에요. 안 가 본 링크에 마우스를 올리면 :link 와 :hover 가 함께 맞아요. 넷의 명시도는 모두 (0, 1, 1)로 같아서 적은 차례로 가려요. a:active 는 맨 뒤라야 누르는 동안의 색이 보여요. :link 대신 a 로 바탕색을 주면 명시도가 한 칸 낮아서 차례를 안 따져도 돼요.',
    tips: ['가 본 링크만 안 바뀌면 a:visited 가 a:hover 보다 뒤에 있는 거예요.', '휴대폰에는 올려 둘 마우스가 없어요. 눌렀을 때 색이 남아 버리면 @media (hover: hover) 안에 적어요.', '키보드로 온 사람에게도 보이게 a:hover, a:focus-visible 로 함께 적어요.'],
    html: `<a href="#trip">여행 일정</a>`,
    bad: `a { font-size: 28px; }

a:hover { color: #b3400a; }

a:link { color: #3451c6; }`,
    code: `a { font-size: 28px; }

a:link { color: #3451c6; }

a:hover { color: #b3400a; }`,
    views: [hovered('a { color: #3451c6; font-size: 28px; }', '<a href="#trip">여행 일정</a>', 'left: 62px; top: 30px'), hovered('a { color: #b3400a; font-size: 28px; }', '<a href="#trip">여행 일정</a>', 'left: 62px; top: 30px')],
    see: ['hover', 'link', 'active', 'why-order', 'idea-specificity', 'idea-hover-touch'],
    kw: '호버안됨 hover안먹힘 마우스올려도 링크호버색 a:hover안됨 visited 방문한링크 링크색안바뀜',
  },
  {
    id: 'why-hover-child', name: '올리면 글자가 안 읽혀요', ko: '자식에 따로 준 색', cat: 'why', lv: 2, kind: 'why',
    easy: '카드에 마우스를 올릴 때 글자를 하얗게 바꿔도, 안쪽 p 에 따로 준 색이 있으면 그 글은 안 바뀌어요. 물려받은 색은 직접 준 색을 못 이겨요. .card:hover p 로 안쪽까지 골라서 바꿔요.',
    pro: '색 이름을 한곳에 모으면 고칠 줄이 줄어요. 카드에 --ink 를 두고 p 에는 color: var(--ink) 를 적어요. 그러면 .card:hover 에서 --ink 만 바꿔도 안쪽 글이 모두 따라와요. p 를 조금 옅게 하려던 것이면 회색을 적는 대신 color-mix(in srgb, currentColor 70%, transparent) 로 적어요. 부모의 색을 바탕으로 섞으니 카드가 하얀 글자로 바뀌면 함께 하얘져요.',
    tips: ['안쪽 아이콘만 그대로면 svg 에 fill 색이 박혀 있는 거예요. fill: currentColor 로 적으면 글자색을 따라와요.', '개발자 도구의 :hov 를 눌러 :hover 를 켜 두면 마우스를 떼고도 그 모습을 살펴볼 수 있어요.'],
    html: `<a class="card" href="#trip">
  <b>제주</b>
  <p>맑음 18도</p>
</a>`,
    bad: `.card {
  display: block;
  padding: 14px 20px;
  background: #dbe1ff;
  color: #15181d;
  font-size: 20px;
  text-decoration: none;
}

.card p {
  margin: 0;
  color: #4a5160;
}

.card:hover {
  background: #3451c6;
  color: #fff;
}`,
    code: `.card {
  display: block;
  padding: 14px 20px;
  background: #dbe1ff;
  color: #15181d;
  font-size: 20px;
  text-decoration: none;
}

.card p {
  margin: 0;
  color: #4a5160;
}

.card:hover {
  background: #3451c6;
  color: #fff;
}

.card:hover p { color: #fff; }`,
    views: [hovered(HOVER_CARD + 'p { margin: 0; color: #4a5160; }', '<div class="card"><b>제주</b><p>맑음 18도</p></div>', 'left: 104px; top: 60px'), hovered(HOVER_CARD + 'p { margin: 0; }', '<div class="card"><b>제주</b><p>맑음 18도</p></div>', 'left: 104px; top: 60px')],
    see: ['hover', 'pick-parent-hover', 'idea-inheritance', 'fn-color-mix', 'why-link-color', 'why-specificity'],
    kw: '호버자식 부모호버 hover글자색 카드호버 호버안됨 자식색안바뀜 아이콘색안바뀜 svg호버 글자안보임',
  },
  {
    id: 'why-transition-none', name: '스르르 안 열리고 뚝 열려요', ko: 'auto 높이는 못 이음', cat: 'why', lv: 2, kind: 'why',
    easy: '접어 둔 40px 에서 auto 로 바꾸면 transition 을 적어도 단번에 열려요. auto 는 숫자가 아니라서 사이의 높이를 셈할 수 없거든요. 열린 높이도 120px 처럼 숫자로 적으면 이어져요.',
    pro: '높이를 미리 알 수 없으면 그리드를 써요. 감싼 상자에 display: grid 와 grid-template-rows: 0fr 을 주고, 열 때 1fr 로 바꿔요. 그러면 내용 높이까지 부드럽게 늘어나요. 안쪽 상자에는 overflow: hidden 이 있어야 해요. :root 에 interpolate-size: allow-keywords 를 적으면 auto 도 이어지지만 아직 크롬과 엣지만 돼요. display: none 을 block 으로 바꾸는 것도 사이 값이 없어서 뚝 바뀌어요.',
    tips: ['max-height: 1000px 로 흉내 내면 닫을 때 한참 있다가 움직여요. 보이지 않는 높이부터 지나가기 때문이에요.', '그라디언트 배경도 이어지지 않아요. 두 배경을 겹쳐 두고 위쪽의 opacity 를 바꿔요.', '숫자로 바꿨는데도 뚝 열리면 transition 에 적은 속성 이름이 height 인지 봐요.'],
    html: `<div class="menu">
  <b>여행지</b>
  <p>서울</p>
  <p>제주</p>
</div>`,
    bad: `.menu {
  overflow: hidden;
  width: 120px;
  height: 40px;
  background: #3451c6;
  color: #fff;
  line-height: 40px;
  text-align: center;
  transition: height 0.4s;
}

.menu:hover { height: auto; }

.menu p { margin: 0; }`,
    code: `.menu {
  overflow: hidden;
  width: 120px;
  height: 40px;
  background: #3451c6;
  color: #fff;
  line-height: 40px;
  text-align: center;
  transition: height 0.4s;
}

.menu:hover { height: 120px; }

.menu p { margin: 0; }`,
    views: [film(['height: 28px', 'height: 84px', 'height: 84px'], ['0초', '0.2초', '0.4초']), film(['height: 28px', 'height: 56px', 'height: 84px'], ['0초', '0.2초', '0.4초'])],
    see: ['transition', 'interpolate-size', 'fn-calc-size', 'make-accordion', 'why-transition-one-way', 'js:why-transition-skip'],
    kw: 'transition안됨 transition안먹힘 트랜지션안됨 애니메이션안됨 height:auto 아코디언 드롭다운 부드럽게안됨 display',
  },
  {
    id: 'why-transition-one-way', name: '뗄 때만 뚝 바뀌어요', ko: 'hover 에만 적은 전환', cat: 'why', lv: 2, kind: 'why',
    easy: '마우스를 올릴 때는 스르르 바뀌는데 떼면 뚝 돌아오나요? transition 을 :hover 안에만 적어서, 떼는 순간 그 줄도 함께 사라진 거예요. 평소 규칙으로 옮기면 오갈 때 모두 부드러워요.',
    pro: '브라우저는 ‘바뀐 뒤의 모습’ 에 적힌 transition 을 봐요. 올릴 때는 :hover 쪽을, 뗄 때는 평소 쪽을 보는데 거기에 아무것도 없으면 0초예요. 일부러 이렇게 쓰기도 해요. 평소 쪽에 0.6s, :hover 쪽에 0.1s 를 적으면 올릴 때는 재빨리 켜지고 뗄 때는 천천히 꺼져요. 자바스크립트로 class 를 붙였다 뗄 때도 똑같아요.',
    tips: ['transition: all 로 적으면 뜻하지 않은 것까지 움직여요. 바꿀 속성의 이름을 적어요.', '옮긴 뒤에도 뚝 돌아오면, 평소 규칙보다 뒤에 있는 다른 규칙이 transition 을 덮는지 봐요.'],
    html: `<a class="go" href="#trip">출발</a>`,
    bad: `.go {
  display: inline-block;
  padding: 12px 32px;
  background: #3451c6;
  color: #fff;
  font-size: 20px;
}

.go:hover {
  background: #b3400a;
  transition: background 0.4s;
}`,
    code: `.go {
  display: inline-block;
  padding: 12px 32px;
  background: #3451c6;
  color: #fff;
  font-size: 20px;
  transition: background 0.4s;
}

.go:hover {
  background: #b3400a;
}`,
    views: [film(['background: #b3400a', 'background: #3451c6', 'background: #3451c6'], ['뗄 때', '0.2초', '0.4초'], 48), film(['background: #b3400a', 'background: #744968', 'background: #3451c6'], ['뗄 때', '0.2초', '0.4초'], 48)],
    see: ['transition', 'hover', 'transition-duration', 'why-transition-none', 'make-hover-lift', 'idea-perf-animation'],
    kw: '호버애니메이션 마우스뗄때 돌아올때 transition안됨 한쪽만 올릴때만 부드럽게안됨 hover끝날때 뚝끊김',
  },
  {
    id: 'why-animation-reset', name: '끝나면 처음으로 돌아가요', ko: '끝 모습을 안 남김', cat: 'why', lv: 2, kind: 'why',
    easy: '도착하자마자 제자리로 튕겨 돌아오는 것은 고장이 아니라 기본 동작이에요. 애니메이션은 끝나는 순간 손을 떼고 원래 CSS 로 돌려놓아요. animation 에 forwards 를 더하면 마지막 모습에 머물러요.',
    pro: '키프레임을 거꾸로 짜면 forwards 없이도 돼요. 도착한 모습을 요소의 CSS 에 적고 키프레임에는 from 만 두면, 원래 모습으로 돌아오는 것이 곧 도착이에요. 움직임이 꺼진 브라우저에서도 끝 모습이 보여서 이쪽이 더 튼튼해요. forwards 로 붙든 값은 보통 규칙을 이겨서, 끝난 뒤에 :hover 로 같은 속성을 바꾸려 해도 안 바뀌어요.',
    tips: ['되풀이하는 움직임이 한 바퀴마다 툭 튀면 forwards 가 아니라 alternate 를 더해요. 갔던 길을 되짚어 와요.', '시작을 기다리는 동안 끝난 모습이 먼저 보이면 backwards 나 both 를 줘요.'],
    html: `<div class="road">
  <div class="ball"></div>
</div>
<div class="ends">
  <span>출발</span>
  <span>도착</span>
</div>`,
    bad: `.road {
  width: 130px;
  border-bottom: 5px solid #8b93a1;
}

.ball {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #3451c6;
  animation: go 1s;
}

.ends {
  display: flex;
  width: 130px;
  justify-content: space-between;
}

@keyframes go {
  to { translate: 86px 0; }
}`,
    code: `.road {
  width: 130px;
  border-bottom: 5px solid #8b93a1;
}

.ball {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #3451c6;
  animation: go 1s forwards;
}

.ends {
  display: flex;
  width: 130px;
  justify-content: space-between;
}

@keyframes go {
  to { translate: 86px 0; }
}`,
    still: 1,
    see: ['anim-forwards', 'animation-fill-mode', 'vs-fill-mode', 'anim-alternate', 'at-keyframes', 'why-transition-one-way'],
    kw: '애니메이션끝나면 원래대로돌아감 애니메이션끝나고원래대로 애니메이션끝나면돌아감 애니메이션유지 마지막모습유지 애니메이션끊김 제자리로 fill-mode 초기화됨',
  },
  {
    id: 'why-transform-inline', name: '글자가 안 돌아가요', ko: '돌릴 수 없는 인라인', cat: 'why', lv: 2, kind: 'why',
    easy: 'span 이나 a 에 rotate(-14deg) 를 줘도 꿈쩍하지 않으면 그 요소가 인라인이라서예요. transform 은 글줄에 흐르는 글자에는 안 들어요. display: inline-block 을 주면 돌아가요.',
    pro: '인라인 요소는 줄이 바뀌면 두 조각으로 나뉠 수 있어서, 어디를 가운데로 삼아 돌릴지 정할 상자 하나가 없어요. 그래서 표준이 인라인 상자를 transform 의 대상에서 뺐어요. rotate, scale, translate 속성도 똑같아요. 줄에 놓여도 통째로 하나인 img 와 button 은 그냥 돌아가고, 플렉스나 그리드의 바로 아래 자식이면 span 도 돌아가요.',
    tips: ['@keyframes 가 멀쩡한데 span 만 안 움직일 때도 까닭이 같아요. display 부터 봐요.', '물결치는 글자를 만들려고 한 글자씩 나눴다면 white-space: pre 도 함께 줘요. 안 그러면 띄어쓰기가 사라져요.'],
    html: `<p>제주행 <span class="stamp">출발</span></p>`,
    bad: `p {
  width: 100px;
  font-size: 22px;
}

.stamp {
  padding: 2px 14px;
  border: 4px solid #b3400a;
  color: #b3400a;
  font: 700 28px/1.5 sans-serif;
  transform: rotate(-14deg);
}`,
    code: `p {
  width: 100px;
  font-size: 22px;
}

.stamp {
  display: inline-block;
  padding: 2px 14px;
  border: 4px solid #b3400a;
  color: #b3400a;
  font: 700 28px/1.5 sans-serif;
  transform: rotate(-14deg);
}`,
    see: ['transform', 'display-inline-block', 'rotate', 'idea-block-inline', 'why-inline-width', 'make-text-stamp'],
    kw: 'transform안됨 transform안먹힘 rotate안됨 회전안됨 scale안됨 span회전 글자회전 애니메이션안됨 inline',
  },
  {
    id: 'why-transform-overwrite', name: '올리면 옆으로 튀어요', ko: 'transform 을 덮어씀', cat: 'why', lv: 3, kind: 'why',
    easy: '마우스를 올릴 때 옆으로 튀면 :hover 의 transform 이 앞의 것을 지운 거예요. 가운데로 당기던 translateX(-50%) 가 사라졌어요. 자리는 translate 속성에 따로 적어요.',
    pro: '같은 속성을 다시 적으면 더해지지 않고 통째로 바뀌어요. 한 줄에 translateX(-50%) scale(1.4) 를 다 적어도 되지만, 쓰는 곳마다 앞의 것을 외워 적어야 해요. 2022년부터는 translate, rotate, scale 이 저마다 따로 된 속성이라 하나만 바꿀 수 있어요. 움직임(@keyframes)으로 transform 을 바꿀 때도 원래 있던 이동이 지워져서 똑같은 일이 생겨요.',
    tips: ['transform: translateX(-50%) 를 그대로 두고 scale 속성만 더하면 조금 어긋나요. 옮긴 거리까지 함께 커지기 때문이에요.', '올리자마자 떨리듯 깜빡이면 작아지거나 옮겨 가면서 마우스를 벗어난 거예요. 바깥 상자에 :hover 를 줘요.'],
    html: `<div class="sky">
  <div class="sun"></div>
</div>`,
    bad: `.sky {
  position: relative;
  width: 130px;
  height: 100px;
  background: #c9d6ff;
}

.sun {
  position: absolute;
  top: 28px;
  left: 50%;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #b3400a;
  transform: translateX(-50%);
}

.sun:hover { transform: scale(1.4); }`,
    code: `.sky {
  position: relative;
  width: 130px;
  height: 100px;
  background: #c9d6ff;
}

.sun {
  position: absolute;
  top: 28px;
  left: 50%;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #b3400a;
  translate: -50% 0;
}

.sun:hover { transform: scale(1.4); }`,
    views: [hovered(HOVER_SKY + '.sun { transform: scale(1.4); }', '<div class="sky"><i class="sun"></i></div>', 'left: 80px; top: 46px'), hovered(HOVER_SKY + '.sun { translate: -50% 0; transform: scale(1.4); }', '<div class="sky"><i class="sun"></i></div>', 'left: 58px; top: 46px')],
    see: ['transform', 'translate', 'scale', 'vs-transform-individual', 'why-center-off', 'make-hover-lift'],
    kw: '호버하면움직임 튐 위치틀어짐 transform두개 transform여러개 transform덮어쓰기 scale하면옆으로 가운데깨짐',
  },
  {
    id: 'why-before-missing', name: '덧붙인 꾸밈이 안 나와요', ko: 'content 를 안 적음', cat: 'why', lv: 2, kind: 'why',
    easy: '::before 와 ::after 는 content 가 있어야 생겨요. 크기와 색을 다 적어도 content 가 없으면 아무것도 안 만들어져요. 넣을 글이 없는 꾸밈이라도 빈 따옴표로 content: \'\' 를 적어요.',
    pro: '아무것도 안 적으면 content 가 none 으로 셈해져서 상자를 만들지 않아요. 빈 따옴표는 ‘길이가 0 인 글’ 이라 상자가 생겨요. 갓 생긴 상자는 인라인이라 width 와 height 가 안 들어요. display: block 이나 position: absolute 를 함께 줘요. ::marker 와 ::first-line 처럼 원래 있던 것을 꾸미는 가상 요소에는 content 가 없어도 돼요.',
    tips: ['content 가 있는데도 안 보이면 크기를 봐요. 빈 글에 인라인이면 너비도 높이도 0 이에요.', '글을 넣을 때 따옴표를 빼면 그 줄이 버려져요. content: new 가 아니라 content: "new" 로 적어요.', 'z-index: -1 을 줬다면 부모의 배경 뒤로 숨은 것일 수 있어요. 부모에 isolation: isolate 를 줘요.'],
    html: `<div class="news">소식</div>`,
    bad: `.news {
  position: relative;
  width: 96px;
  background: #3451c6;
  color: #fff;
  font-size: 24px;
  line-height: 80px;
  text-align: center;
}

.news::after {
  position: absolute;
  top: -14px;
  right: -14px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #ffd65a;
}`,
    code: `.news {
  position: relative;
  width: 96px;
  background: #3451c6;
  color: #fff;
  font-size: 24px;
  line-height: 80px;
  text-align: center;
}

.news::after {
  content: '';
  position: absolute;
  top: -14px;
  right: -14px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #ffd65a;
}`,
    see: ['before', 'content', 'content-empty', 'make-badge', 'why-before-img', 'why-inline-width'],
    kw: 'before안나옴 after안나옴 가상요소안됨 가상요소안보임 의사요소 ::before안먹힘 content빠짐 꾸밈안보임',
  },
  {
    id: 'why-before-img', name: '사진 위 딱지가 안 보여요', ko: 'img 에는 안 생김', cat: 'why', lv: 2, kind: 'why',
    easy: 'img 에 ::before 를 붙이면 아무것도 안 생겨요. 가상 요소는 태그의 안쪽에 들어가는데, img 는 안쪽이 통째로 사진 파일이라 넣을 자리가 없거든요. 사진을 감싼 상자에 붙여요.',
    pro: 'img 처럼 파일이 제자리를 채우는 것을 대체 요소라고 해요. CSS 는 그 속을 건드릴 수 없어서 ::after 도 똑같이 안 나와요. video 와 iframe 도 같아요. 글자를 적는 input 과 textarea 도 브라우저가 속을 그려서 안 생겨요. button 은 안에 글을 담는 태그라 생겨요. 크롬에서는 그림 주소가 깨졌을 때만 딱지가 보여서 더 헷갈려요.',
    tips: ['딱지가 사진이 아니라 페이지 구석에 가 있으면 감싼 상자에 position: relative 가 없는 거예요.', '입력 칸 안에 넣을 돋보기 그림은 감싼 상자의 ::before 로 얹거나, input 의 배경 그림으로 깔아요.'],
    html: `<div class="photo">
  <img src="mountain.svg" alt="한라산" width="130" height="90">
</div>`,
    bad: `.photo {
  position: relative;
  width: 130px;
}

.photo img { display: block; }

.photo img::before {
  content: '제주';
  position: absolute;
  top: 8px;
  left: 8px;
  padding: 0 14px;
  background: #ffd65a;
  font-size: 24px;
}`,
    code: `.photo {
  position: relative;
  width: 130px;
}

.photo img { display: block; }

.photo::before {
  content: '제주';
  position: absolute;
  top: 8px;
  left: 8px;
  padding: 0 14px;
  background: #ffd65a;
  font-size: 24px;
}`,
    see: ['before', 'content', 'idea-replaced-element', 'why-before-missing', 'make-badge', 'html:img'],
    kw: 'img에before 이미지before안됨 이미지after안나옴 input에before 사진위에글자 이미지위에글자 뱃지안보임 가상요소안됨',
  },
  {
    id: 'why-nth-child-off', name: '엉뚱한 줄이 칠해져요', ko: '제목까지 함께 셈', cat: 'why', lv: 2, kind: 'why',
    easy: '둘째 글에 색을 주려고 p:nth-child(2) 를 적었는데 첫째 글이 칠해져요. nth-child 는 p 만 세지 않고 위에 있는 제목부터 세거든요. p:nth-of-type(2) 로 적으면 p 끼리만 세요.',
    pro: '앞에 붙인 p 는 세는 범위를 좁히지 않아요. 먼저 모든 형제를 세고, 그다음에 그것이 p 인지 봐요. 그래서 제목을 넣거나 빼면 칠해지는 줄이 한 칸씩 밀려요. nth-of-type 은 태그 이름만 보니, .note:nth-of-type(2) 도 ‘둘째 .note’ 가 아니에요. class 가 같은 것끼리 세려면 :nth-child(2 of .note) 로 적어요. 화면에 안 보이는 script 나 template 태그도 형제라서 함께 세요.',
    tips: ['p:first-child 가 안 먹는 것도 까닭이 같아요. 첫째 자식은 제목이니 p:first-of-type 으로 적어요.', '검색으로 걸러 숨긴 줄도 그대로 세요. 줄무늬가 어긋나면 :nth-child(even of :not([hidden])) 로 적어요.'],
    html: `<section>
  <h3>제주</h3>
  <p>어제</p>
  <p>오늘</p>
  <p>내일</p>
</section>`,
    bad: `h3, p {
  margin: 0 0 4px;
  padding: 0 32px;
  font-size: 20px;
}

p { background: #e3e7ee; }

p:nth-child(2) { background: #ffd65a; }`,
    code: `h3, p {
  margin: 0 0 4px;
  padding: 0 32px;
  font-size: 20px;
}

p { background: #e3e7ee; }

p:nth-of-type(2) { background: #ffd65a; }`,
    see: ['nth-child', 'nth-of-type', 'vs-nth-child-of-type', 'pick-nth-of', 'first-of-type', 'pick-zebra-table'],
    kw: 'nth-child안됨 nth-child안먹힘 nth-child이상함 몇번째 첫번째만안됨 first-child안됨 짝수홀수 줄무늬 한칸밀림',
  },
  {
    id: 'why-media-ignored', name: '넓혀도 배치가 그대로예요', ko: 'and 뒤에 빈칸이 없음', cat: 'why', lv: 2, kind: 'why',
    easy: '창을 넓혀도 아무 일이 없으면 @media 줄의 빈칸부터 봐요. and(min-width: 320px) 처럼 붙여 적으면 조건이 깨져서 늘 거짓이 돼요. and 와 괄호 사이를 한 칸 띄워요.',
    pro: '낱말 바로 뒤에 괄호가 오면 CSS 는 함수로 읽어요. and() 라는 함수는 없으니 조건이 통째로 not all, 곧 ‘아무 데도 안 맞음’ 으로 바뀌어요. 안에 든 규칙이 틀린 것은 아니라서 콘솔에는 대개 아무 말도 안 나와요. 쉼표로 조건을 여럿 적었으면 틀린 것만 이렇게 되고 나머지는 살아요. 괄호 없는 @media min-width: 320px 과 단위를 빠뜨린 (min-width: 320) 도 늘 거짓이에요.',
    tips: ['콘솔에 matchMedia("(min-width: 320px)").matches 를 쳐 보면, 그 조건이 지금 맞는지 참과 거짓으로 알려 줘요.', '조건 안에서는 변수를 못 써요. (min-width: var(--wide)) 도 늘 거짓이니 숫자로 적어요.', '휴대폰에서만 안 먹으면 HTML 의 head 에 meta name="viewport" 가 있는지 봐요.'],
    html: `<div class="days">
  <p>서울</p>
  <p>제주</p>
</div>`,
    bad: `.days {
  display: grid;
  gap: 8px;
}

.days p {
  margin: 0;
  padding: 16px;
  background: #a3b8f8;
}

@media screen and(min-width: 320px) {
  .days { grid-template-columns: 1fr 1fr; }
}`,
    code: `.days {
  display: grid;
  gap: 8px;
}

.days p {
  margin: 0;
  padding: 16px;
  background: #a3b8f8;
}

@media screen and (min-width: 320px) {
  .days { grid-template-columns: 1fr 1fr; }
}`,
    views: [
      `<style>${WIDE}</style><div class="win"><b>폭 900px</b><div class="days"><p>서울</p><p>제주</p></div></div>`,
      `<style>${WIDE} .days { grid-template-columns: 1fr 1fr; }</style><div class="win"><b>폭 900px</b><div class="days"><p>서울</p><p>제주</p></div></div>`,
    ],
    see: ['at-media', 'mq-logic', 'mq-range', 'why-media-order', 'mq-breakpoints', 'html:why-mobile-tiny'],
    kw: '미디어쿼리안됨 미디어쿼리안먹힘 반응형안됨 @media안됨 화면크기 min-width안됨 max-width안됨 띄어쓰기 and',
  },
  {
    id: 'why-media-order', name: '휴대폰에서도 제목이 커요', ko: '@media 를 앞에 적음', cat: 'why', lv: 2, kind: 'why',
    easy: '@media 안에 적었다고 규칙이 더 세지지는 않아요. 힘이 같으면 뒤에 적은 쪽이 이기니, 조건을 먼저 적으면 그 아래의 바탕 규칙에 져요. @media 를 바탕 규칙보다 뒤로 옮겨요.',
    pro: 'h1 은 @media 의 안에 있든 밖에 있든 명시도가 (0, 0, 1)이에요. 좁은 화면에서는 두 규칙이 함께 맞고, 나중에 나온 52px 이 이겨요. 개발자 도구에서 26px 에 줄이 그어져 있으면 조건은 맞았는데 진 것이고, 목록에 아예 없으면 조건이 안 맞은 거예요. @supports 와 @container 도 명시도에 아무것도 안 보태서 똑같이 바탕 규칙 뒤에 적어요.',
    tips: ['뒤로 옮겨도 그대로면 바탕 쪽이 더 센 거예요. .top h1 로 적어 뒀다면 @media 안에서도 .top h1 로 적어요.', '휴대폰용 CSS 를 따로 나눴으면 <link> 의 차례를 봐요. 바탕이 되는 파일보다 뒤에 불러요.'],
    html: `<h1>제주 여행</h1>
<p>바람이 많이 부는 날에는 숲길을 걸어요.</p>`,
    bad: `@media (max-width: 800px) {
  h1 { font-size: 26px; }
}

h1 {
  margin: 0;
  font-size: 52px;
  line-height: 1.2;
}`,
    code: `h1 {
  margin: 0;
  font-size: 52px;
  line-height: 1.2;
}

@media (max-width: 800px) {
  h1 { font-size: 26px; }
}`,
    views: [
      `<style>${PHONE} b { font-size: 38px; }</style><div class="phone"><b>제주 여행</b>${LINES}</div>`,
      `<style>${PHONE} b { font-size: 19px; }</style><div class="phone"><b>제주 여행</b>${LINES}</div>`,
    ],
    see: ['at-media', 'why-order', 'vs-min-max-media', 'idea-mobile-first', 'idea-specificity', 'why-media-ignored'],
    kw: '미디어쿼리안먹힘 미디어쿼리안됨 모바일안됨 모바일적용안됨 반응형안됨 모바일글자크기 max-width안먹힘 휴대폰에서안바뀜',
  },
  {
    id: 'why-dark-input', name: '입력 칸만 하얗게 떠요', ko: '어두운 화면인 줄 모름', cat: 'why', lv: 2, kind: 'why',
    easy: '바탕을 검게 칠해도 입력 칸과 단추는 하얗게 남아요. 브라우저는 내가 칠한 색을 보고 어두운 화면인지 짐작하지 않거든요. color-scheme: dark 를 적어 알려 주면 부품도 어둡게 그려요.',
    pro: 'color-scheme 의 초깃값은 normal 이에요. 이때 브라우저는 페이지를 밝은 화면으로 쳐서, 사용자의 기기가 어두운 화면이어도 부품을 밝게 그려요. 스크롤 막대까지 함께 바뀌려면 맨 바깥인 :root 에 적어요. 기기의 설정을 따라가는 사이트면 light dark 로 적어요. 단추로 바꾸는 사이트면 :root[data-theme="dark"] 에만 dark 를 적어요.',
    tips: ['칸에 background: #fff 를 따로 적어 뒀으면 흰 바탕에 흰 글자가 돼요. light-dark(#fff, #22262e) 로 바꿔요.', '자동 완성으로 채운 칸만 색이 다르면 브라우저가 칠한 거예요. :autofill 을 골라 안쪽 그림자로 덮어요.', '페이지가 뜰 때 하얗게 번쩍이면 <meta name="color-scheme" content="dark"> 를 head 에 넣어요.'],
    html: `<input value="제주" aria-label="도시">
<button>찾기</button>`,
    bad: `body {
  padding: 4px 12px 12px;
  background: #15181d;
}

input, button {
  display: block;
  box-sizing: border-box;
  width: 100px;
  min-height: 44px;
  margin-top: 8px;
  font-size: 20px;
}`,
    code: `:root { color-scheme: dark; }

body {
  padding: 4px 12px 12px;
  background: #15181d;
}

input, button {
  display: block;
  box-sizing: border-box;
  width: 100px;
  min-height: 44px;
  margin-top: 8px;
  font-size: 20px;
}`,
    see: ['color-scheme', 'idea-dark-mode', 'mq-prefers-color-scheme', 'fn-light-dark', 'autofill', 'html:meta-color-scheme'],
    kw: '다크모드안됨 다크모드인풋 input배경흰색 입력칸하얀색 검색창흰색 스크롤바하얀색 select다크모드 어두운테마 버튼하얀색',
  },
  {
    id: 'why-checkbox-color', name: '체크 상자 색이 안 바뀌어요', ko: '배경색을 안 쓰는 부품', cat: 'why', lv: 2, kind: 'why',
    easy: '체크 상자는 브라우저가 통째로 그려 주는 부품이라, background 를 적어도 파란색 그대로예요. 칠할 색은 accent-color 로 알려 줘요. 라디오 단추와 범위 막대도 이 한 줄로 바뀌어요.',
    pro: '브라우저의 기본 스타일시트가 체크 상자에 appearance: auto 를 걸어 둬요. 그동안은 기기의 부품 모습을 그대로 쓰느라 배경, 테두리, 글자색을 모두 못 본 척해요. 너비와 높이, margin 은 들어요. 네모의 모양이나 체크 표시까지 바꾸려면 appearance: none 으로 벗기고 새로 그려요. 벗긴 뒤에는 거꾸로 background 와 border 가 듣고 accent-color 가 안 들어요.',
    tips: ['accent-color 를 줬는데도 그대로면 라이브러리가 벌써 모양을 벗겨 둔 거예요. :checked 의 배경색을 바꿔요.', '노란색처럼 밝은 색을 주면 체크 표시가 검어지거나 색이 조금 진해져요. 잘 보이게 브라우저가 맞춘 거예요.'],
    html: `<label>
  <input type="checkbox" checked>
  우산
</label>`,
    bad: `label {
  display: grid;
  justify-items: center;
  font-size: 24px;
}

input {
  width: 76px;
  height: 76px;
  background: #b3400a;
}`,
    code: `label {
  display: grid;
  justify-items: center;
  font-size: 24px;
}

input {
  width: 76px;
  height: 76px;
  accent-color: #b3400a;
}`,
    see: ['accent-color', 'appearance-none', 'idea-custom-checkbox', 'make-checkbox', 'html:input-checkbox', 'why-dark-input'],
    kw: '체크박스색 체크박스색바꾸기 체크박스배경색 체크박스꾸미기 라디오버튼색 checkbox색안바뀜 input색안바뀜 체크색',
  },
  {
    id: 'why-hidden-display', name: '숨긴 칸이 그대로 보여요', ko: '내 display 가 이김', cat: 'why', lv: 2, kind: 'why',
    easy: 'hidden 속성은 브라우저가 적어 둔 display: none 일 뿐이에요. 그 상자에 display: flex 를 주면 내 CSS 가 이겨서 다시 나타나요. .alert[hidden] 을 골라 display: none 을 더해요.',
    pro: '브라우저의 기본 스타일시트는 명시도를 견주기도 전에 내 CSS 에 져요. 그래서 flex, grid, block 가운데 무엇을 적어도 hidden 이 풀려요. 닫아 둔 dialog 와 popover 도 똑같아요. dialog { display: flex } 로 적으면 열지 않은 창까지 보여요. dialog[open] 과 :popover-open 에만 적어요. 곳곳에서 되풀이되면 [hidden] { display: none !important; } 을 초기화 CSS 에 한 번 적어 둬요.',
    tips: ['자바스크립트로 el.hidden = true 를 했는데 안 사라지는 것도 이 일이에요. 속성은 붙었는데 CSS 에서 진 거예요.', '[hidden] { display: none } 만 적으면 .alert 와 힘이 같아서, 앞에 적으면 져요. 뒤에 적거나 !important 를 붙여요.'],
    html: `<section>
  <p>제주 맑음</p>
  <div class="alert" hidden>태풍 주의</div>
</section>`,
    bad: `section {
  width: 120px;
  height: 104px;
  background: #c9d6ff;
  font-size: 22px;
}

p {
  margin: 0;
  padding: 8px 12px;
}

.alert {
  display: flex;
  padding: 10px 12px;
  background: #b3400a;
  color: #fff;
}`,
    code: `section {
  width: 120px;
  height: 104px;
  background: #c9d6ff;
  font-size: 22px;
}

p {
  margin: 0;
  padding: 8px 12px;
}

.alert {
  display: flex;
  padding: 10px 12px;
  background: #b3400a;
  color: #fff;
}

.alert[hidden] { display: none; }`,
    see: ['html:attr-hidden', 'idea-style-origin', 'display-none', 'vs-hide', 'idea-hide', 'html:vs-hidden'],
    kw: 'hidden안됨 hidden안먹힘 숨기기안됨 안숨겨짐 display:none안됨 display:flex hidden속성 요소숨기기 안사라짐 el.hidden',
  },
  {
    id: 'why-import-late', name: '불러온 CSS 가 안 먹어요', ko: '@import 는 맨 앞에만', cat: 'why', lv: 2, kind: 'why',
    easy: '@import 는 CSS 파일의 맨 앞에서만 들어요. 위에 다른 규칙이 하나라도 있으면 브라우저가 그 줄을 무시해서, 불러온 꾸밈이 하나도 안 나와요. 맨 윗줄로 옮겨요.',
    pro: '맨 앞에 두게 한 것은 차례 때문이에요. 불러온 규칙이 늘 내 규칙보다 먼저 온 셈이 되어서, 힘이 같으면 내 것이 이겨요. @font-face 와 :root 의 변수도 규칙이라 그 아래에 적으면 안 들어요. 앞에 와도 되는 것은 주석, @charset, @layer 차례 문장, 다른 @import 뿐이에요. 파일 여럿을 그냥 이어 붙여 하나로 만들면 둘째 파일의 @import 가 한가운데로 밀려서 같은 일이 생겨요.',
    tips: ['맨 앞인데도 안 나오면 네트워크 칸에서 404 인지 봐요. 주소는 HTML 이 아니라 CSS 파일이 있는 곳부터 세요.', '웹 글꼴 서비스가 준 @import 를 파일 중간에 붙여 넣으면 글꼴이 안 나와요. 맨 위로 올리거나 <link> 로 바꿔요.'],
    html: `<p class="file">여행 지도</p>`,
    bad: `.file {
  width: 80px;
  padding: 16px 24px;
  background: #dbe1ff;
  font-size: 34px;
}

@import 'style.css';`,
    code: `@import 'style.css';

.file {
  width: 80px;
  padding: 16px 24px;
  background: #dbe1ff;
  font-size: 34px;
}`,
    views: [
      `<style>.file { width: 80px; padding: 16px 24px; background: #dbe1ff; font-size: 34px; }</style><p class="file">여행 지도</p>`,
      `<style>.file { width: 80px; padding: 16px 24px; background: #dbe1ff; font-size: 34px; color: #3451c6; font-weight: 700; }</style><p class="file">여행 지도</p>`,
    ],
    see: ['at-import', 'vs-import-link', 'at-import-layer', 'html:link-stylesheet', 'html:why-css-not-linked', 'why-order'],
    kw: '@import안됨 import안먹힘 css불러오기 css파일여러개 구글폰트안됨 웹폰트안나옴 css합치기 외부css안먹힘 css안먹힘',
  },
] satisfies CssEntry[]

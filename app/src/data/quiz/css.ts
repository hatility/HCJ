// CSS 수준 알아보기: 단계마다 열두 문제 (앞의 여덟은 묶음(FAMILIES) 여덟 갈래에서 하나씩, 뒤의 넷은 더 낸 문제)
import type { Quiz } from '../../types'

export default [
  // ─── 1 입문: 속성 이름과 하는 일 ───
  {
    id: 'css-1-01', lv: 1, topic: 'box',
    q: '테두리와 내용 사이를 띄워서 상자 안쪽에 여백을 주는 속성은 무엇일까요?',
    pick: ['padding', 'margin', 'gap', 'border-spacing'],
    why: 'padding 은 테두리 안쪽의 여백이에요. margin 은 테두리 바깥을 띄워서 다른 상자와 거리를 둬요.',
    see: ['padding', 'margin', 'idea-box-model'],
  },
  {
    id: 'css-1-02', lv: 1, topic: 'color',
    q: '글자의 색을 바꾸는 속성은 무엇일까요?',
    pick: ['color', 'font-color', 'text-color', 'background-color'],
    why: '글자색은 color 로 정해요. font-color 와 text-color 는 CSS 에 없는 속성이라 적어도 아무 일도 일어나지 않아요.',
    see: ['color', 'background-color', 'val-color-names'],
  },
  {
    id: 'css-1-03', lv: 1, topic: 'type',
    q: '글자를 굵게 만드는 선언은 무엇일까요?',
    pick: ['font-weight: bold', 'font-style: bold', 'text-decoration: bold', 'font-size: bold'],
    why: '굵기는 font-weight 가 맡아요. font-style 은 기울임(italic)을, text-decoration 은 밑줄 같은 선을 정해요.',
    see: ['font-weight', 'font-style', 'text-decoration'],
  },
  {
    id: 'css-1-04', lv: 1, topic: 'layout',
    q: '안에 든 상자들을 가로로 나란히 늘어놓으려고 해요. 부모 상자에 무엇을 적을까요?',
    pick: ['display: flex', 'display: block', 'float: center', 'position: row'],
    why: 'display: flex 를 준 상자 안의 아이템은 기본으로 가로 한 줄에 늘어서요. float 에는 center 가 없고, position 에는 row 가 없어요.',
    see: ['display', 'flex-direction', 'gap'],
  },
  {
    id: 'css-1-05', lv: 1, topic: 'motion',
    q: '마우스를 올리면 손가락 모양 커서가 나오게 하는 선언은 무엇일까요?',
    pick: ['cursor: pointer', 'cursor: hand', 'cursor: finger', 'pointer-events: auto'],
    why: '손가락 모양은 pointer 예요. hand 는 아주 옛날 브라우저만 알아듣던 값이고, finger 는 없는 값이에요.',
    see: ['cursor', 'hover', 'pointer-events'],
  },
  {
    id: 'css-1-06', lv: 1, topic: 'select',
    q: 'class="note" 가 붙은 요소를 고르는 선택자는 무엇일까요?',
    pick: ['.note', '#note', 'note', '[note]'],
    why: '점(.)은 class 로, 샵(#)은 id 로 골라요. 아무것도 붙이지 않은 note 는 <note> 라는 태그를 찾아요.',
    see: ['sel-class', 'sel-id', 'sel-type', 'html:attr-class'],
  },
  {
    id: 'css-1-07', lv: 1, topic: 'value',
    q: '색 코드 #ff0000 은 무슨 색일까요?',
    pick: ['빨강', '초록', '파랑', '검정'],
    why: '# 뒤의 여섯 자리는 두 자리씩 빨강, 초록, 파랑의 양이에요. ff 는 가장 많음, 00 은 없음이라 빨강만 가득해요.',
    see: ['val-hex', 'fn-rgb', 'val-color-names'],
  },
  {
    id: 'css-1-08', lv: 1, topic: 'rule',
    q: 'p { color: red; } 에서 color 는 무엇이라고 부를까요?',
    pick: ['속성', '선택자', '값', '단위'],
    why: 'p 는 꾸밀 요소를 고르는 선택자, color 는 무엇을 바꿀지 정하는 속성, red 는 그 값이에요.',
    see: ['idea-rule', 'sel-type', 'color'],
  },
  {
    id: 'css-1-09', lv: 1, topic: 'box',
    q: '상자의 모서리를 둥글게 깎는 속성은 무엇일까요?',
    pick: ['border-radius', 'border-round', 'border-style', 'outline-offset'],
    why: 'border-radius 는 모서리를 둥글게 깎아요. border-style 은 선의 모양을 정하고, border-round 는 CSS 에 없는 속성이에요.',
    see: ['border-radius', 'border-style', 'border'],
  },
  {
    id: 'css-1-10', lv: 1, topic: 'type',
    q: '문단의 글자를 가로 가운데로 맞추는 선언은 무엇일까요?',
    pick: ['text-align: center', 'font-align: center', 'vertical-align: middle', 'text-indent: center'],
    why: 'text-align 은 줄 안의 글자를 가로로 맞춰요. vertical-align 은 세로 자리를 맞추고, font-align 은 CSS 에 없는 속성이에요.',
    see: ['text-align', 'vertical-align', 'text-indent'],
  },
  {
    id: 'css-1-11', lv: 1, topic: 'rule',
    q: 'CSS 파일에 설명을 적어 두려고 해요. 브라우저가 읽지 않고 넘어가는 주석은 어떻게 쓸까요?',
    pick: ['/* 제목의 색 */', '// 제목의 색', '<!-- 제목의 색 -->', '# 제목의 색'],
    why: 'CSS 의 주석은 /* 로 열고 */ 로 닫아요. // 는 JS 에서, <!-- --> 는 HTML 에서 쓰는 주석이에요.',
    see: ['idea-comment', 'idea-rule', 'html:comment'],
  },
  {
    id: 'css-1-12', lv: 1, topic: 'select',
    q: '.btn:hover { … } 규칙은 언제 쓰일까요?',
    pick: ['마우스가 단추 위에 올라가 있는 동안', '단추를 누르고 있는 동안', '단추를 한 번 누른 뒤부터 계속', '페이지가 처음 열릴 때 한 번'],
    why: ':hover 는 마우스를 올려 둔 동안만 맞아요. 마우스가 벗어나면 평소 모습으로 돌아가고, 누르고 있는 동안은 :active 가 맡아요.',
    see: ['hover', 'active', 'focus'],
  },

  // ─── 2 기초: 박스 모델, 선택자, 단위, 플렉스 ───
  {
    id: 'css-2-01', lv: 2, topic: 'box',
    q: '이 상자가 화면에서 차지하는 너비는 테두리까지 몇 픽셀일까요? box-sizing 은 초깃값 그대로예요.',
    code: `.box {
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  margin: 10px;
}`,
    pick: ['250px', '200px', '270px', '225px'],
    why: 'content-box 에서는 200 에 양쪽 padding 40 과 테두리 10 을 더해 250 이에요. margin 은 상자 바깥이라 넣지 않아요.',
    see: ['idea-box-model', 'box-sizing', 'width', 'padding'],
  },
  {
    id: 'css-2-02', lv: 2, topic: 'color',
    q: '상자의 배경만 반쯤 비치게 하고 글자는 또렷하게 두려고 해요. 어떻게 적을까요?',
    pick: ['background-color: rgba(52, 81, 198, 0.5)', 'opacity: 0.5', 'filter: opacity(0.5)', 'color: transparent'],
    why: 'opacity 와 filter: opacity() 는 글자와 안의 요소까지 통째로 흐리게 해요. 배경만 비치게 하려면 배경색에 투명도를 넣어요.',
    see: ['opacity', 'fn-rgb', 'background-color', 'filter'],
  },
  {
    id: 'css-2-03', lv: 2, topic: 'type',
    q: '긴 제목을 한 줄로 자르고 끝에 말줄임표(…)를 붙이려고 해요. text-overflow: ellipsis 와 함께 꼭 있어야 하는 두 가지는 무엇일까요?',
    pick: ['white-space: nowrap 과 overflow: hidden', 'display: flex 와 gap: 0', 'word-break: keep-all 과 overflow: visible', 'line-height: 1 과 height: 1em'],
    why: 'text-overflow 는 넘친 글자를 어떻게 보일지만 정해요. 줄바꿈을 막는 nowrap 과 넘친 부분을 자르는 overflow: hidden 이 있어야 … 이 나타나요.',
    see: ['text-overflow', 'white-space', 'overflow', 'line-clamp'],
  },
  {
    id: 'css-2-04', lv: 2, topic: 'layout',
    q: 'display: flex 인 상자에서 아이템들을 세로 가운데에 맞추려고 해요. flex-direction 은 초깃값 그대로예요. 무엇을 적을까요?',
    pick: ['align-items: center', 'justify-content: center', 'vertical-align: middle', 'text-align: center'],
    why: '가로로 늘어선 플렉스에서 세로 맞춤은 align-items 가 맡아요. justify-content 는 가로를 맞추고, vertical-align 은 플렉스 아이템에 통하지 않아요.',
    see: ['align-items', 'justify-content', 'vertical-align', 'flex-direction'],
  },
  {
    id: 'css-2-05', lv: 2, topic: 'motion',
    q: '단추에 마우스를 올릴 때와 뗄 때 모두 색이 부드럽게 바뀌게 하려면 transition 을 어디에 적을까요?',
    pick: ['평소 규칙 (.btn)', ':hover 규칙 (.btn:hover)', ':active 규칙 (.btn:active)', '@keyframes 안'],
    why: ':hover 규칙에만 적으면 올릴 때만 부드럽고 뗄 때는 뚝 돌아가요. 평소 규칙에 적어야 양쪽 모두 이어져요.',
    see: ['transition', 'hover', 'transition-duration'],
  },
  {
    id: 'css-2-06', lv: 2, topic: 'select',
    q: '선택자 .menu a 는 어떤 요소를 고를까요?',
    pick: ['.menu 안에 있는 모든 a (몇 겹 안이든)', '.menu 의 바로 아래 자식인 a 만', 'class 가 menu 인 a', '.menu 바로 다음에 오는 a'],
    why: '띄어 쓴 선택자는 자손 선택자라서 깊이와 상관없이 안에 있는 것을 다 골라요. 바로 아래 자식만 고르려면 .menu > a 로 적어요.',
    see: ['sel-descendant', 'sel-child', 'sel-compound', 'sel-next'],
  },
  {
    id: 'css-2-07', lv: 2, topic: 'value',
    q: 'html 의 글자 크기는 16px, .box 의 글자 크기는 20px 이에요. .box 에 준 padding: 2rem 은 몇 픽셀일까요?',
    pick: ['32px', '40px', '2px', '36px'],
    why: 'rem 은 늘 뿌리 요소(html)의 글자 크기를 기준으로 해요. 16 의 두 배라 32px 이고, 2em 이었다면 .box 를 기준으로 40px 이에요.',
    see: ['unit-rem', 'unit-em', 'unit-px'],
  },
  {
    id: 'css-2-08', lv: 2, topic: 'rule',
    q: '두 규칙이 같은 p 에 걸려요. p 의 글자색은 무엇일까요?',
    code: `p {
  color: blue;
}

p {
  color: green;
}`,
    pick: ['초록', '파랑', '검정', '파랑과 초록을 섞은 청록'],
    why: '선택자가 같아서 명시도도 같으면 뒤에 적은 규칙이 이겨요. 색이 섞이지는 않아요.',
    see: ['idea-cascade', 'idea-specificity', 'idea-rule'],
  },
  {
    id: 'css-2-09', lv: 2, topic: 'color',
    q: '.box 의 배경에서 파란색은 어디에 있을까요?',
    code: `.box {
  background-image: linear-gradient(to right, white, blue);
}`,
    pick: ['오른쪽 끝', '왼쪽 끝', '위쪽 끝', '한가운데'],
    why: 'to right 는 오른쪽으로 가면서 색이 바뀐다는 뜻이에요. 먼저 적은 white 가 왼쪽 끝에, 나중에 적은 blue 가 오른쪽 끝에 와요.',
    see: ['fn-linear-gradient', 'background-image', 'background'],
  },
  {
    id: 'css-2-10', lv: 2, topic: 'layout',
    q: '요소를 보이지 않게 하되, 차지하던 자리는 그대로 비워 두려고 해요. 무엇을 적을까요?',
    pick: ['visibility: hidden', 'display: none', 'position: absolute', 'float: none'],
    why: 'visibility: hidden 은 보이지만 않고 자리는 그대로 남아요. display: none 은 요소가 없는 것처럼 자리까지 사라져요.',
    see: ['visibility', 'display', 'idea-hide', 'opacity'],
  },
  {
    id: 'css-2-11', lv: 2, topic: 'motion',
    q: '상자 셋이 가로로 나란히 있어요. 가운데 상자에 마우스를 올리면 옆의 두 상자는 어떻게 될까요?',
    code: `.box:hover {
  transform: scale(1.2);
}`,
    pick: ['제자리에 그대로 있어요', '커진 만큼 옆으로 밀려나요', '같이 1.2배로 커져요', '다음 줄로 내려가요'],
    why: 'transform 은 그려지는 모습만 바꾸고 차지하는 자리는 그대로 둬요. 그래서 옆 상자를 밀지 않고, 커진 만큼 겹쳐 보여요.',
    see: ['transform', 'scale', 'hover', 'idea-flow'],
  },
  {
    id: 'css-2-12', lv: 2, topic: 'value',
    q: '.child 는 너비가 300px 인 .parent 안에 있어요. .parent 에 padding 은 없어요. .child 의 너비는 몇 픽셀일까요?',
    code: `.child {
  width: calc(100% - 40px);
}`,
    pick: ['260px', '300px', '40px', '340px'],
    why: 'calc() 는 단위가 다른 값을 섞어 셈해요. 100% 는 부모의 너비 300px 이라 40 을 빼면 260px 이에요. 빼기 기호의 양옆은 꼭 띄어 써요.',
    see: ['fn-calc', 'unit-percent', 'width'],
  },

  // ─── 3 중급: 명시도, 그리드, 위치 잡기, 반응형, 변수, 전환 ───
  {
    id: 'css-3-01', lv: 3, topic: 'box',
    q: '.child 는 .parent 안에 있어요. .child 의 너비는 몇 픽셀일까요? box-sizing 은 초깃값 그대로예요.',
    code: `.parent {
  position: relative;
  width: 300px;
  padding: 20px;
}

.child {
  position: absolute;
  width: 50%;
}`,
    pick: ['170px', '150px', '200px', '340px'],
    why: 'absolute 요소의 퍼센트는 position 을 준 가장 가까운 조상의 padding 상자가 기준이에요. 300 에 양쪽 padding 40 을 더한 340 의 절반이라 170px 이에요.',
    see: ['position', 'idea-containing-block', 'width', 'unit-percent'],
  },
  {
    id: 'css-3-02', lv: 3, topic: 'color',
    q: '.box 의 배경색은 무엇일까요?',
    code: `.box {
  background-color: #ffd65a;
  background: url(weather.svg) no-repeat;
}`,
    pick: ['transparent (투명)', '#ffd65a (노랑)', 'black (검정)', 'currentColor (글자색)'],
    why: '단축 속성 background 는 적지 않은 세부 속성을 모두 초깃값으로 되돌려요. 그래서 앞에 적은 배경색이 초깃값 transparent 로 덮여요.',
    see: ['background', 'background-color', 'idea-shorthand'],
  },
  {
    id: 'css-3-03', lv: 3, topic: 'type',
    q: '.box 안에 있는 h2 의 줄 높이(line-height)는 몇 픽셀일까요?',
    code: `.box {
  font-size: 10px;
  line-height: 150%;
}

.box h2 {
  font-size: 30px;
}`,
    pick: ['15px', '45px', '30px', '22.5px'],
    why: '퍼센트로 준 line-height 는 .box 에서 15px 로 계산된 뒤 그 픽셀 값을 물려줘요. 단위 없이 1.5 로 적었다면 h2 에서 다시 계산해 45px 이 돼요.',
    see: ['line-height', 'unit-number', 'unit-percent', 'idea-inheritance'],
  },
  {
    id: 'css-3-04', lv: 3, topic: 'layout',
    q: '셋째 칸의 너비는 몇 픽셀일까요? 칸 안의 글은 짧아요.',
    code: `.grid {
  display: grid;
  width: 440px;
  grid-template-columns: 100px 1fr 2fr;
  gap: 20px;
}`,
    pick: ['200px', '226.67px', '213.33px', '293.33px'],
    why: 'fr 은 고정 칸과 틈을 빼고 남은 자리를 나눠요. 440 에서 100 과 틈 둘(40)을 빼면 300 이고, 2fr 은 그 3분의 2 인 200px 이에요.',
    see: ['grid-template-columns', 'unit-fr', 'gap'],
  },
  {
    id: 'css-3-05', lv: 3, topic: 'motion',
    q: 'transition: all 0.3s 를 줬어요. 부드럽게 이어지지 않고 한 번에 바뀌는 것은 무엇일까요?',
    pick: ['display: none 에서 block 으로', 'opacity: 0 에서 1 로', 'width: 100px 에서 200px 로', 'background-color 를 다른 색으로'],
    why: 'display 는 중간값이 없어서 한 번에 바뀌어요. 나타나고 사라지는 것을 부드럽게 하려면 display 대신 opacity 와 visibility 를 바꿔요.',
    see: ['transition', 'transition-behavior', 'opacity', 'display'],
  },
  {
    id: 'css-3-06', lv: 3, topic: 'select',
    q: '<p id="intro" class="lead"> 의 글자색은 무엇일까요?',
    code: `#intro {
  color: red;
}

p.lead {
  color: blue;
}

.lead {
  color: green;
}`,
    pick: ['빨강', '파랑', '초록', '검정'],
    why: 'id 가 든 #intro 의 명시도 (1, 0, 0)이 p.lead 의 (0, 1, 1)보다 높아요. 뒤에 적은 순서는 명시도가 같을 때만 따져요.',
    see: ['idea-specificity', 'sel-id', 'sel-class', 'idea-cascade'],
  },
  {
    id: 'css-3-07', lv: 3, topic: 'value',
    q: '.card 안에 있는 p 의 글자색은 무엇일까요?',
    code: `:root {
  --main: blue;
}

.card {
  --main: green;
}

.card p {
  color: var(--main);
}`,
    pick: ['초록', '파랑', '검정', '투명'],
    why: '사용자 정의 속성도 물려받아요. p 는 가장 가까운 조상인 .card 의 --main 값 green 을 써요.',
    see: ['fn-var', 'idea-custom-property', 'idea-inheritance'],
  },
  {
    id: 'css-3-08', lv: 3, topic: 'rule',
    q: '화면 너비가 1000px 일 때 .box 의 width 는 무엇일까요?',
    code: `.box {
  width: 100%;
}

@media (min-width: 600px) {
  .box {
    width: 50%;
  }
}

@media (min-width: 900px) {
  .box {
    width: 33%;
  }
}`,
    pick: ['33%', '50%', '100%', 'auto'],
    why: '1000px 이면 두 @media 조건이 모두 맞아요. 선택자가 같아 명시도가 같으니 뒤에 적은 33% 가 이겨요.',
    see: ['at-media', 'mq-width', 'idea-cascade', 'idea-responsive'],
  },
  {
    id: 'css-3-09', lv: 3, topic: 'box',
    q: '이 상자에서 글이 들어가는 내용 칸의 너비는 몇 픽셀일까요?',
    code: `.box {
  box-sizing: border-box;
  width: 200px;
  padding: 20px;
  border: 5px solid black;
}`,
    pick: ['150px', '200px', '250px', '160px'],
    why: 'border-box 에서는 width 가 테두리까지 잰 너비예요. 200 에서 양쪽 padding 40 과 테두리 10 을 빼면 내용 칸은 150px 이에요.',
    see: ['box-sizing', 'idea-box-model', 'width', 'padding'],
  },
  {
    id: 'css-3-10', lv: 3, topic: 'type',
    q: '좁은 카드에서 한글 문장이 낱말 한가운데에서 줄이 바뀌어요. 띄어쓰기 자리에서만 줄이 바뀌게 하려면 무엇을 적을까요?',
    pick: ['word-break: keep-all', 'word-break: break-all', 'white-space: nowrap', 'overflow-wrap: anywhere'],
    why: 'keep-all 은 한글, 한자, 일본 글자 사이에서 줄을 바꾸지 않아서 띄어쓰기 자리에서만 줄이 바뀌어요. break-all 은 거꾸로 어느 글자 사이에서나 줄을 바꿔요.',
    see: ['word-break', 'overflow-wrap', 'white-space'],
  },
  {
    id: 'css-3-11', lv: 3, topic: 'select',
    q: '선택자 p:nth-child(2) 는 어느 요소를 고를까요?',
    code: `<div>
  <h2>오늘의 날씨</h2>
  <p>서울 맑음</p>
  <p>부산 흐림</p>
</div>`,
    codeLang: 'html',
    pick: ['서울 맑음이 적힌 p', '부산 흐림이 적힌 p', '두 p 모두', '아무것도 고르지 않아요'],
    why: ':nth-child(2) 는 형제 가운데 둘째인 요소가 p 일 때 골라요. 둘째 자식은 서울 문단이에요. p 끼리만 세려면 :nth-of-type(2) 를 써요.',
    see: ['nth-child', 'nth-of-type', 'first-child'],
  },
  {
    id: 'css-3-12', lv: 3, topic: 'rule',
    q: '<p id="intro"> 의 글자색은 무엇일까요?',
    code: `p {
  color: red !important;
}

#intro {
  color: blue;
}`,
    pick: ['빨강', '파랑', '보라', '검정'],
    why: '!important 가 붙은 선언은 명시도를 견주기 전에 먼저 따져요. 그래서 id 선택자의 파랑보다 p 의 빨강이 이겨요.',
    see: ['idea-important', 'idea-specificity', 'idea-cascade'],
  },

  // ─── 4 고급: 동작 원리 ───
  {
    id: 'css-4-01', lv: 4, topic: 'box',
    q: '.child 는 .parent 의 첫 자식이에요. .child 의 위쪽 마진이 .parent 밖으로 빠져나가요. .parent 에 무엇을 적어야 마진이 .parent 안에 남을까요?',
    code: `.parent {
  background-color: #dbe1ff;
}

.child {
  margin-top: 20px;
}`,
    pick: ['display: flow-root', 'margin-top: 0', 'height: auto', 'position: relative'],
    why: '부모에 위쪽 테두리와 안쪽 여백이 없으면 첫 자식의 위쪽 마진이 부모의 마진과 겹쳐요. flow-root 는 새 블록 서식 맥락(BFC)을 만들어 이 겹침을 끊어요.',
    see: ['idea-margin-collapse', 'idea-bfc', 'margin', 'display'],
  },
  {
    id: 'css-4-02', lv: 4, topic: 'color',
    q: 'body 의 높이는 100px 인데 화면 전체가 연파랑으로 칠해져요. 까닭은 무엇일까요? html 에는 아무것도 적지 않았어요.',
    code: `body {
  height: 100px;
  background-color: #dbe1ff;
}`,
    pick: ['html 에 배경이 없으면 body 의 배경을 캔버스 전체에 칠해서', 'body 의 height 는 화면 높이보다 작아지지 않아서', '배경색은 상자 바깥의 margin 까지 칠해져서', 'background-color 는 물려받는 속성이라 모든 요소에 퍼져서'],
    why: 'html 에 배경이 없으면 브라우저는 body 의 배경을 html 로 옮겨 문서 아래의 캔버스 전체에 칠해요. html 에 따로 배경을 주면 body 의 배경은 body 상자 안에만 칠해져요.',
    see: ['background-color', 'background', 'idea-inheritance', 'html:body'],
  },
  {
    id: 'css-4-03', lv: 4, topic: 'type',
    q: 'div 안에 img 하나만 넣었는데 그림 아래에 몇 픽셀의 틈이 생겨요. 까닭은 무엇일까요?',
    pick: ['img 가 인라인이라 글자의 기준선에 놓이고, 그 아래 글자 꼬리 자리가 남아서', 'img 에 기본으로 margin-bottom 이 있어서', 'div 에 기본으로 padding-bottom 이 있어서', '그림 파일 아래쪽에 투명한 줄이 있어서'],
    why: 'img 는 인라인이라 기준선(baseline)에 놓이고, 그 아래로 글자 꼬리 자리가 남아요. display: block 이나 vertical-align: middle 을 주면 틈이 사라져요.',
    see: ['vertical-align', 'display', 'idea-block-inline', 'html:img'],
  },
  {
    id: 'css-4-04', lv: 4, topic: 'layout',
    q: '.child 는 .a 안에 있고, .a 와 .b 는 형제예요. .child 와 .b 가 겹치면 어느 쪽이 위에 보일까요?',
    code: `.a {
  position: relative;
  z-index: 1;
}

.a .child {
  position: relative;
  z-index: 999;
}

.b {
  position: relative;
  z-index: 2;
}`,
    pick: ['.b 가 위에 보여요', '.child 가 위에 보여요', '.child 는 .a 의 배경 아래로 숨어요', '겹친 곳이 반쯤 비쳐 보여요'],
    why: '.a 는 z-index 를 준 position 요소라 쌓임 맥락을 만들어요. .child 의 999 는 .a 안에서만 통하고, 밖에서는 .a 의 1 과 .b 의 2 를 견줘요.',
    see: ['z-index', 'idea-stacking-context', 'position', 'isolation'],
  },
  {
    id: 'css-4-05', lv: 4, topic: 'motion',
    q: '상자를 오른쪽으로 100px 옮기는 움직임을 만들어요. 브라우저가 프레임마다 할 일이 가장 적은 방법은 무엇일까요?',
    pick: ['transform: translateX(100px) 로 옮기기', 'position: relative 에서 left 를 0 부터 100px 까지 바꾸기', 'margin-left 를 0 부터 100px 까지 바꾸기', '앞에 둔 빈 상자의 width 를 늘려 밀기'],
    why: 'left, margin, width 를 바꾸면 프레임마다 배치(레이아웃)와 그리기를 다시 해요. transform 은 배치를 건드리지 않아 보통 합성(composite) 단계만 다시 해서 가장 가벼워요.',
    see: ['transform', 'translate', 'will-change', 'transition'],
  },
  {
    id: 'css-4-06', lv: 4, topic: 'select',
    q: '#nav 안에 있는 a 의 글자색은 무엇일까요?',
    code: `:where(#nav) a {
  color: red;
}

a {
  color: green;
}`,
    pick: ['초록', '빨강', '링크의 기본색 (파랑)', '검정'],
    why: ':where() 는 안에 든 선택자와 상관없이 명시도가 0이라 두 규칙 모두 (0, 0, 1)이에요. 그래서 뒤에 적은 초록이 이기고, :is() 였다면 빨강이 이겨요.',
    see: ['where', 'is', 'idea-specificity'],
  },
  {
    id: 'css-4-07', lv: 4, topic: 'value',
    q: '화면 너비는 1000px 이고 .title 은 .side 안에 있어요. .title 의 글자 크기는 몇 픽셀일까요?',
    code: `.side {
  container-type: inline-size;
  width: 300px;
}

.title {
  font-size: 10cqi;
}`,
    pick: ['30px', '100px', '10px', '16px'],
    why: 'cqi 는 가장 가까운 크기 컨테이너가 가진 인라인 크기(가로쓰기에서는 너비)의 1% 예요. 300px 의 10% 라 30px 이고, 화면을 따르는 10vw 였다면 100px 이에요.',
    see: ['unit-cq', 'at-container', 'container', 'unit-vw'],
  },
  {
    id: 'css-4-08', lv: 4, topic: 'rule',
    q: '<p id="intro"> 의 글자색은 무엇일까요?',
    code: `@layer base, theme;

@layer theme {
  #intro {
    color: red;
  }
}

@layer base {
  #intro {
    color: blue;
  }
}

p {
  color: green;
}`,
    pick: ['초록', '빨강', '파랑', '검정'],
    why: '계층(@layer)에 넣지 않은 규칙은 어느 계층의 규칙보다도 앞서요. 명시도는 같은 계층 안에서만 견주므로 명시도가 낮은 p 의 초록이 이겨요.',
    see: ['at-layer', 'idea-cascade', 'idea-specificity'],
  },
  {
    id: 'css-4-09', lv: 4, topic: 'color',
    q: '.box 의 테두리는 끊어진 선이에요. 선과 선 사이의 빈 곳에는 무엇이 보일까요?',
    code: `.box {
  border: 10px dashed black;
  background-color: #ffd65a;
}`,
    pick: ['.box 의 배경색 (노랑)', '.box 뒤에 있는 페이지의 바탕', '테두리 색 (검정)', '흰색'],
    why: '배경은 기본으로 테두리 아래까지 칠해져요. background-clip 의 초깃값이 border-box 라서 그래요. 테두리 안쪽까지만 칠하려면 padding-box 로 바꿔요.',
    see: ['background-clip', 'border-style', 'background-color', 'idea-box-model'],
  },
  {
    id: 'css-4-10', lv: 4, topic: 'layout',
    q: '긴 제목에 말줄임표(…)가 나오지 않고 .main 이 .row 밖으로 넘쳐요. .main 에 무엇을 적어야 할까요?',
    code: `.row {
  display: flex;
  width: 300px;
}

.main {
  flex: 1;
}

.main h2 {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}`,
    pick: ['min-width: 0', 'flex-shrink: 1', 'flex-grow: 0', 'display: block'],
    why: '플렉스 아이템의 min-width 초깃값 auto 는 아이템이 내용의 가장 좁은 너비보다 줄어들지 못하게 해요. min-width: 0 을 주면 줄어들 수 있어서 말줄임표가 나와요.',
    see: ['min-width', 'flex', 'flex-shrink', 'text-overflow'],
  },
  {
    id: 'css-4-11', lv: 4, topic: 'motion',
    q: '움직임이 끝난 1초 뒤에 .box 는 어떻게 보일까요?',
    code: `.box {
  opacity: 0;
  animation: show 1s;
}

@keyframes show {
  to {
    opacity: 1;
  }
}`,
    pick: ['다시 보이지 않아요 (opacity: 0)', '또렷하게 남아 있어요 (opacity: 1)', '반쯤 비쳐 보여요 (opacity: 0.5)', '움직임이 처음부터 다시 돌아요'],
    why: 'animation-fill-mode 의 초깃값 none 은 움직임이 끝나면 원래 값으로 되돌려요. 끝 모습을 그대로 두려면 forwards 를 더해요.',
    see: ['animation-fill-mode', 'animation', 'at-keyframes', 'opacity'],
  },
  {
    id: 'css-4-12', lv: 4, topic: 'value',
    q: '.child 는 .parent 안에 있는 블록 요소예요. .child 의 위쪽 padding 은 몇 픽셀일까요?',
    code: `.parent {
  width: 400px;
  height: 100px;
}

.child {
  padding-top: 50%;
}`,
    pick: ['200px', '50px', '100px', '0px'],
    why: 'padding 과 margin 의 퍼센트는 위아래 쪽이어도 부모의 너비를 기준으로 해요. 400 의 절반이라 200px 이에요.',
    see: ['unit-percent', 'padding', 'idea-containing-block'],
  },
] satisfies Quiz[]

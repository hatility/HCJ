// 개념: CSS 가 어떻게 정해지는지
import type { CssEntry } from '../../types'

export default [
  {
    id: 'idea-rule', name: '규칙의 생김새', ko: '선택자와 선언 블록', cat: 'idea', lv: 1, kind: 'idea',
    easy: 'CSS 규칙은 무엇을 꾸밀지 고르는 선택자와, 어떻게 꾸밀지 적는 중괄호 { } 로 이뤄져요. 중괄호 안에는 ‘속성: 값;’ 꼴의 선언을 한 줄씩 적어요.',
    pro: '규칙은 선택자 목록과 선언 블록으로 되어 있어요. 선언은 속성 이름과 쌍점(:), 값이고, 선언끼리는 쌍반점(;)으로 나눠요. 브라우저는 모르는 속성이나 잘못된 값이 든 선언 하나만 건너뛰고 나머지는 그대로 써요. 하지만 쉼표로 묶은 선택자 가운데 하나라도 잘못되면 규칙 전체를 버려요.',
    tips: ['마지막 선언의 쌍반점은 빠져도 되지만, 늘 찍어 두면 줄을 더할 때 실수가 없어요.', '10 px 처럼 숫자와 단위를 띄우면 그 선언은 무시되니 붙여 써요.', '닫는 중괄호 } 를 빠뜨리면 그 아래 규칙들까지 엉뚱하게 읽혀요.'],
    code: `h1 {
  color: #3451c6;
  font-size: 28px;
}

.today {
  padding: 8px;
  background: #ffd65a;
}`,
    html: `<h1>오늘의 날씨</h1>
<p class="today">서울은 맑음, 18도예요.</p>
<p>
  h1 이 선택자, color 가 속성, 그 뒤가 값이에요.
  ‘속성: 값;’ 한 줄을 선언이라고 해요.
</p>`,
    see: ['sel-type', 'sel-class', 'idea-comment', 'idea-ways', 'idea-cascade', 'idea-shorthand', 'idea-property-order'],
    kw: '문법 구조 형식 선택자 중괄호 속성 값 세미콜론 콜론 규칙집합 rule set 쓰는법',
    mdn: 'Web/CSS/Syntax',
  },
  {
    id: 'idea-comment', name: '주석', ko: '코드 속 메모', cat: 'idea', lv: 1, kind: 'idea',
    easy: '/* 와 */ 사이에 적은 글은 화면에 나오지 않는 메모예요. 코드의 뜻을 적어 두거나, 규칙을 잠시 끌 때 써요.',
    pro: '주석은 /* 로 시작해 처음 만나는 */ 에서 끝나요. 그래서 주석 안에 주석을 넣을 수 없어요. // 로 시작하는 한 줄 주석은 CSS 에 없어서, 그 뒤의 글이 다음 선택자에 섞여 규칙 하나가 통째로 무시될 수 있어요. 파일을 압축하는 도구는 보통 주석을 지워요.',
    tips: ['/* 를 열고 */ 를 빠뜨리면 그 아래 CSS 가 모두 주석이 돼요.', '지우기 아까운 규칙은 주석으로 감싸 두면 나중에 되살리기 쉬워요.', '편집기에서 ⌘ + / 나 Ctrl + / 를 누르면 고른 줄을 주석으로 바꿔요.'],
    code: `/* 오늘의 날씨 카드 */
.card {
  padding: 12px;
  background: #dbe1ff;
  /* border: 3px solid #b3400a; */
}

/* 아래 규칙은 잠시 꺼 뒀어요
.card {
  background: #ffd65a;
}
*/`,
    html: `<div class="card">서울 맑음, 18도</div>
<p>주석 기호 /* */ 를 지우면 꺼 둔 꾸밈이 살아나요.</p>`,
    see: ['idea-rule', 'html:comment', 'js:comment', 'idea-ways'],
    kw: '코멘트 설명 주석처리 끄기 주석달기 슬래시 별표 한줄주석',
    mdn: 'Web/CSS/CSS_syntax/Comments',
  },
  {
    id: 'idea-ways', name: 'CSS 넣는 곳', ko: 'CSS 를 적는 세 곳', cat: 'idea', lv: 1, kind: 'idea',
    easy: 'CSS 는 세 곳에 적을 수 있어요. 태그의 style 속성, HTML 안의 style 태그, 그리고 link 로 잇는 .css 파일이에요.',
    pro: 'style 속성(인라인 스타일)은 그 요소 하나에만 듣고, 선택자로 고른 규칙보다 늘 앞서요. 다만 !important 가 붙은 선언에는 져요. style 태그와 link 로 부른 파일은 힘이 같아서, 명시도가 같으면 문서에서 뒤에 나온 쪽이 이겨요. 여러 페이지가 함께 쓰는 꾸밈은 파일로 빼면 브라우저가 한 번 받아 둔 것을 다시 쓰고, 고칠 곳도 한 곳이에요.',
    tips: ['style 속성에는 :hover 나 @media 를 쓸 수 없어요.', 'CSS 파일 안에는 <style> 태그를 쓰지 않고 규칙만 적어요.', 'link 의 rel="stylesheet" 를 빠뜨리면 파일을 CSS 로 쓰지 않아요.'],
    code: `/* 이 칸의 CSS 는 문서의 style 태그 안에 들어가요 */
.tag {
  color: #4f7a5a;
  font-weight: 700;
}`,
    html: `<!-- 연습 폴더의 style.css 파일을 이어요 -->
<link rel="stylesheet" href="style.css">

<p style="color: #b3400a">1. style 속성: 이 줄 하나에만 들어요.</p>
<p class="tag">2. style 태그: CSS 칸의 규칙이 들어요.</p>
<p class="file">3. link 로 이은 CSS 파일의 규칙이 들어요.</p>`,
    see: ['html:style', 'html:link', 'html:attr-style', 'idea-cascade', 'at-import', 'idea-rule'],
    kw: '인라인스타일 내부스타일 외부스타일시트 스타일시트 연결 적용방법 style 태그 link',
  },
  {
    id: 'idea-cascade', name: '캐스케이드', ko: '이기는 규칙 정하기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '같은 요소에 여러 규칙이 서로 다른 값을 줄 때, 어느 값을 쓸지 정하는 차례예요. 보통은 더 자세히 고른 규칙이 이기고, 같으면 뒤에 적은 규칙이 이겨요.',
    pro: '브라우저는 출처와 중요도(!important), 계층(@layer), 명시도, 나온 차례 순으로 견줘요. 앞에서 승부가 나면 뒤는 보지 않아요. 출처에는 브라우저 기본, 사용자, 사이트 작성자가 있고 보통은 작성자가 이겨요. style 속성은 계층과 명시도보다 먼저 견줘서 선택자로 고른 규칙을 이겨요. 이긴 값이 없으면 물려받거나 초깃값을 써요.',
    tips: ['값이 안 바뀌면 개발자 도구에서 줄이 그어진 선언과 그 위의 이긴 규칙을 찾아봐요.', '뒤에 적은 규칙이 이기는 것은 명시도가 같을 때뿐이에요.', '!important 를 쓰기 전에 선택자를 정리하거나 @layer 로 차례를 나눌 수 있는지 봐요.'],
    code: `.hot {
  color: #b3400a;
}

p {
  color: #3451c6;
}

p {
  color: #4f7a5a;
}`,
    html: `<p>p 규칙이 둘이라 뒤에 적은 초록이 이겨요.</p>
<p class="hot">.hot 은 앞에 있어도 더 자세히 골라서 주황이 이겨요.</p>
<p style="color: #3451c6">이 줄은 style 속성의 파랑이 이겨요.</p>`,
    see: ['idea-specificity', 'idea-inheritance', 'idea-important', 'at-layer', 'idea-ways', 'val-global', 'idea-cascade-layers'],
    kw: '우선순위 덮어쓰기 겹침 순서 적용안됨 안먹음 cascade 스타일충돌',
    mdn: 'Web/CSS/Cascade',
  },
  {
    id: 'idea-specificity', name: '명시도', ko: '선택자의 세기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '선택자가 얼마나 자세히 골랐는지를 점수로 매긴 것이에요. 두 규칙이 부딪히면 점수가 높은 쪽이 이기고, id 는 class 보다, class 는 태그보다 세요.',
    pro: '명시도는 세 칸 (a, b, c) 로 세요. a 는 id, b 는 class 와 속성 선택자와 가상 클래스, c 는 태그와 가상 요소의 수예요. 왼쪽 칸부터 견주므로 class 가 열 개라도 id 하나를 못 이겨요. * 와 결합자는 0 이에요. :is( ) 와 :not( ), :has( ) 는 안에서 가장 센 것을, :where( ) 는 늘 0 을 줘요.',
    tips: ['꾸밈은 id 보다 class 로 하면 나중에 덮어쓰기 쉬워요.', ':where( ) 로 감싸면 명시도가 0 이 되어 덮어쓰기 쉬운 바탕 꾸밈을 만들 수 있어요.', 'style 속성과 !important 는 명시도로 견주지 않고 그보다 먼저 따져요.'],
    code: `#today {
  color: #b3400a;
}

.city.sunny {
  color: #4f7a5a;
}

p {
  color: #3451c6;
}`,
    html: `<p>p 는 (0, 0, 1) 이라 파랑이에요.</p>
<p class="city sunny">.city.sunny 는 (0, 2, 0) 이라 초록이 이겨요.</p>
<p id="today" class="city sunny">#today 는 (1, 0, 0) 으로 가장 세서 주황이에요.</p>`,
    see: ['idea-cascade', 'sel-id', 'sel-class', 'where', 'idea-important', 'at-layer'],
    kw: '우선순위 점수 특정성 specificity 이기는선택자 덮어쓰기 id class 태그',
    mdn: 'Web/CSS/Specificity',
  },
  {
    id: 'idea-inheritance', name: '상속', ko: '부모 값 물려받기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '부모 요소에 준 꾸밈을 안에 든 자식이 저절로 물려받는 것이에요. 글자색과 글꼴은 물려받고, 테두리와 여백은 물려받지 않아요.',
    pro: '상속되는 속성은 주로 글자에 관한 것(color, font, line-height 등)이에요. 자식에 정한 값이 없으면 부모의 계산된 값을 받아요. inherit 은 상속되지 않는 속성도 부모 값을 받게 하고, initial 은 초깃값으로 되돌려요. unset 은 상속되는 속성이면 inherit, 아니면 initial 처럼 해요. 사용자 정의 속성(--)도 기본으로 상속돼요.',
    tips: ['button 과 input 은 글꼴을 물려받지 않으니 font: inherit 을 주어 맞춰요.', 'a 의 글자색은 브라우저 기본 꾸밈이 따로 정해서, 부모 색을 쓰려면 color: inherit 을 줘요.', 'line-height 는 1.5 처럼 단위 없이 적어야 자식이 자기 글자 크기로 다시 계산해요.'],
    code: `.card {
  color: #3451c6;
  font-weight: 700;
  border: 2px solid #3451c6;
  padding: 4px 12px;
}

/* 물려받지 않는 속성도 부모 값을 받게 해요 */
.keep {
  border: inherit;
}`,
    html: `<div class="card">
  <p>글자색과 굵기는 부모에게서 물려받았어요.</p>
  <p>테두리는 물려받지 않아요.</p>
  <p class="keep">inherit 을 적으면 테두리도 받아요.</p>
</div>`,
    see: ['val-global', 'idea-cascade', 'color', 'font-family', 'idea-custom-property', 'all'],
    kw: 'inherit 자식 전달 상속되는속성 inheritance initial unset',
    mdn: 'Web/CSS/Inheritance',
  },
  {
    id: 'idea-important', name: '!important', ko: '중요 선언 표시', cat: 'idea', lv: 2, kind: 'idea',
    easy: '선언 끝에 !important 를 붙이면 다른 규칙의 명시도나 차례와 상관없이 그 값이 이겨요. 급할 때 쓰기 쉽지만 나중에 고치기 어려워져요.',
    pro: '중요 선언은 보통 선언보다 앞 단계에서 견줘서, 보통 선언과 style 속성을 모두 이겨요. 중요 선언끼리는 style 속성, 계층, 명시도, 차례 순으로 다시 견주는데, 계층은 거꾸로 앞 계층이 이겨요. 출처도 거꾸로라서 사용자와 브라우저 기본의 중요 선언이 작성자의 것을 이겨요. 애니메이션의 값도 중요 선언을 이기지 못해요.',
    tips: ['!important 를 !important 로 이기는 싸움이 시작되면 끝이 없어요.', '값 뒤, 쌍반점 앞에 color: red !important; 처럼 적어요.', '덮어쓰기가 어려울 때는 먼저 @layer 나 선택자 정리로 풀 수 있는지 봐요.'],
    code: `#today {
  color: #3451c6;
}

p {
  color: #b3400a !important;
}`,
    html: `<p id="today" style="color: #4f7a5a">
  #today 와 style 속성이 더 세지만, !important 가 붙은 주황이 이겨요.
</p>`,
    see: ['idea-cascade', 'idea-specificity', 'at-layer', 'idea-ways', 'html:attr-style'],
    kw: '임포턴트 우선순위 강제 덮어쓰기 무조건 important 느낌표 최우선',
    mdn: 'Web/CSS/important',
  },
  {
    id: 'idea-box-model', name: '박스 모델', ko: '상자의 네 겹', cat: 'idea', lv: 1, kind: 'idea',
    easy: '모든 요소는 네 겹으로 된 상자예요. 안에서부터 내용, 안쪽 여백(padding), 테두리(border), 바깥 여백(margin) 순서예요.',
    pro: 'width 와 height 가 어디까지를 재는지는 box-sizing 이 정해요. 초깃값 content-box 는 내용만 재서 여백과 테두리만큼 상자가 커지고, border-box 는 테두리까지 포함해요. 바깥 여백은 상자의 크기에 들어가지 않고 배경도 칠해지지 않아요.',
    tips: ['* { box-sizing: border-box } 를 맨 위에 두면 크기 계산이 쉬워져요.', '위아래로 맞닿은 바깥 여백은 큰 쪽 하나로 합쳐져요.'],
    code: `.box {
  width: 160px;
  padding: 16px;
  border: 6px solid #3451c6;
  margin: 20px;
  background: #dbe1ff;
}`,
    html: `<div class="box">내용</div>`,
    see: ['padding', 'border', 'margin', 'box-sizing', 'idea-margin-collapse', 'width', 'idea-devtools'],
    kw: '박스모델 상자 여백 테두리 콘텐츠 구조',
    mdn: 'Web/CSS/CSS_box_model/Introduction_to_the_CSS_box_model',
  },
  {
    id: 'idea-block-inline', name: '블록과 인라인', ko: '상자가 놓이는 두 꼴', cat: 'idea', lv: 2, kind: 'idea',
    easy: '블록은 줄 전체를 차지해서 위에서 아래로 쌓이고, 인라인은 글자처럼 옆으로 이어져 놓여요. div 와 p 는 블록, span 과 a 는 인라인이에요.',
    pro: '블록 상자는 너비를 정하지 않으면 담는 블록의 너비를 채우고, width 와 height, 위아래 margin 이 모두 들어요. 인라인 상자에는 width 와 height, 위아래 margin 이 듣지 않아요. 위아래 padding 과 border 는 그려지지만 줄 간격을 밀어내지 않아요. inline-block 은 글자처럼 놓이면서 크기와 여백은 블록처럼 다뤄요.',
    tips: ['span 에 width 가 듣지 않으면 display 를 inline-block 이나 block 으로 바꿔요.', 'img 와 button 은 글자처럼 놓이지만 크기를 줄 수 있어요.', '블록인지 인라인인지는 태그가 아니라 display 값이 정하니, CSS 로 언제든 바꿀 수 있어요.'],
    code: `div, p {
  margin: 6px 0;
  background: #dbe1ff;
}

span, a {
  width: 200px;
  background: #ffd65a;
}`,
    html: `<div>div 는 블록이라 줄 전체를 차지해요.</div>
<p>p 도 블록이라 새 줄에서 시작해요.</p>
<span>span 은 인라인이라</span>
<a href="#">a 와 함께</a>
<span>옆으로 이어져요.</span>
<p>span 에 준 width 는 듣지 않아요.</p>`,
    see: ['display', 'idea-flow', 'html:idea-block-inline', 'width', 'html:span', 'html:div'],
    kw: '인라인블록 inline-block 줄바꿈 옆으로 나란히 display 차이 블록요소 인라인요소',
    mdn: 'Web/CSS/CSS_display/Block_and_inline_layout_in_normal_flow',
  },
  {
    id: 'idea-flow', name: '일반 흐름', ko: '기본으로 놓이는 차례', cat: 'idea', lv: 2, kind: 'idea',
    easy: 'CSS 로 자리를 따로 정하지 않으면 요소는 HTML 에 적힌 차례대로 놓여요. 블록은 위에서 아래로, 인라인은 글자처럼 옆으로 이어져요.',
    pro: '일반 흐름(normal flow)은 블록 서식과 인라인 서식으로 상자를 놓는 기본 방식이에요. position: absolute 와 fixed 는 요소를 흐름에서 빼서, 다른 요소가 그 자리가 빈 것처럼 놓여요. float 도 흐름에서 빠지지만 글자는 그 둘레를 비켜 가요. position: relative 와 transform 은 자리를 그대로 두고 보이는 곳만 옮겨요.',
    tips: ['flex 와 grid 는 안쪽 아이템을 놓는 방식만 바꾸고, 바깥에서는 블록처럼 흐름을 따라요.', 'absolute 로 뺀 요소는 부모의 높이에 들어가지 않아서 부모가 납작해질 수 있어요.', 'HTML 의 차례를 보이는 차례와 맞춰 두면 키보드와 화면 낭독기로 쓰기 좋아요.'],
    code: `.box {
  padding: 6px 10px;
  margin: 4px 0;
  background: #dbe1ff;
}

/* 흐름에서 빠지면 뒤의 상자가 그 자리로 올라와요 */
.out {
  position: absolute;
  right: 16px;
  background: #ffd65a;
}`,
    html: `<div class="box">1. 서울</div>
<div class="box out">2. 부산 (흐름에서 빠짐)</div>
<div class="box">3. 제주</div>
<div class="box">4. 강릉</div>
<p>2번 상자의 class 에서 out 을 지우면 다시 차례대로 놓여요.</p>`,
    see: ['idea-block-inline', 'position', 'float', 'idea-bfc', 'display', 'writing-mode', 'position-static'],
    kw: '노멀플로우 normal flow out-of-flow 기본배치 차례대로 문서흐름 흐름에서빠짐 순서',
    mdn: 'Web/CSS/CSS_display/Flow_layout',
  },
  {
    id: 'idea-margin-collapse', name: '마진 겹침', ko: '바깥 여백 합쳐짐', cat: 'idea', lv: 3, kind: 'idea',
    easy: '위아래로 맞닿은 두 블록의 바깥 여백(margin)은 더해지지 않고 큰 쪽 하나만 남아요. 아래 여백 20px 과 위 여백 30px 이 만나면 사이는 50px 이 아니라 30px 이에요.',
    pro: '블록의 위아래 margin 만 겹치고 왼쪽과 오른쪽은 겹치지 않아요. 형제 사이, 부모와 첫째나 마지막 자식 사이(사이에 테두리, 안쪽 여백, 글이 없을 때), 내용이 없는 빈 블록의 위아래에서 일어나요. 음수가 섞이면 양수 가운데 가장 큰 값과 음수 가운데 가장 작은 값을 더해요. 플렉스와 그리드의 아이템, float 와 absolute 요소, 새 BFC 를 만든 부모와 그 자식 사이에서는 겹치지 않아요.',
    tips: ['자식의 위쪽 margin 이 부모 밖으로 새어 나가면 부모에 display: flow-root 나 padding 을 줘요.', '간격을 한쪽(예: 아래쪽 margin)으로만 주면 헷갈리지 않아요.', '플렉스나 그리드에서는 gap 으로 간격을 주면 겹침을 걱정하지 않아도 돼요.'],
    code: `.wrap {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.flex {
  display: flex;
  flex-direction: column;
}
.a, .b {
  padding: 6px;
  background: #dbe1ff;
}
.a { margin-bottom: 20px; }
.b { margin-top: 30px; }`,
    html: `<div class="wrap">
  <div>
    <div class="a">아래 margin 20px</div>
    <div class="b">위 margin 30px</div>
  </div>
  <div class="flex">
    <div class="a">아래 margin 20px</div>
    <div class="b">위 margin 30px</div>
  </div>
</div>
<p>왼쪽 블록은 큰 쪽인 30px 만, 오른쪽 flex 는 더한 50px 이 벌어져요.</p>`,
    see: ['margin', 'idea-bfc', 'idea-box-model', 'gap', 'display', 'idea-flow'],
    kw: '마진상쇄 margin collapse 여백합쳐짐 마진무시 마진병합 마진붕괴',
    mdn: 'Web/CSS/CSS_box_model/Mastering_margin_collapsing',
  },
  {
    id: 'idea-bfc', name: '블록 서식 맥락', ko: '독립된 배치 구역', cat: 'idea', lv: 3, kind: 'idea',
    easy: '안쪽의 배치가 바깥과 섞이지 않게 나누는 구역이에요. 이 구역은 안에 든 float 까지 감싸고, 자식의 margin 이 밖으로 새어 나가지 않게 막아요.',
    pro: '블록 서식 맥락(BFC)은 블록 상자들이 놓이는 독립된 배치 구역이에요. 루트 요소와 float, absolute, fixed, inline-block 요소가 새로 만들어요. overflow 값이 visible 도 clip 도 아닌 블록, display: flow-root, 플렉스와 그리드의 아이템, contain: layout 도 만들어요. 새 BFC 는 안의 float 를 높이에 넣고, 바깥 float 와 겹치지 않으며, 자식과 margin 이 겹치지 않아요.',
    tips: ['float 를 감싸려고 쓰던 overflow: hidden 은 넘친 것을 잘라 버리니, 이제는 display: flow-root 를 써요.', 'BFC 는 부모와 자식 사이의 margin 겹침만 막고, 안쪽 형제끼리는 여전히 겹쳐요.', 'flex 나 grid 로 바꿔도 비슷한 효과가 나지만 안쪽 배치까지 바뀌어요.'],
    code: `.box {
  margin-bottom: 12px;
  border: 2px solid #3451c6;
}
.sun {
  float: left;
  width: 60px;
  height: 60px;
  margin-right: 8px;
  background: #ffd65a;
}

/* 새 BFC 를 만들어서 float 까지 감싸요 */
.root {
  display: flow-root;
}`,
    html: `<div class="box root">
  <div class="sun"></div>
  display: flow-root 라서 float 까지 감싸요.
</div>
<div class="box">
  <div class="sun"></div>
  그냥 블록은 float 를 감싸지 못해 테두리가 납작해요.
</div>`,
    see: ['display', 'float', 'clear', 'overflow', 'idea-margin-collapse', 'contain'],
    kw: 'BFC block formatting context 블록서식문맥 float 감싸기 clearfix 클리어픽스 flow-root 높이0 부모높이',
    mdn: 'Web/CSS/CSS_display/Block_formatting_context',
  },
  {
    id: 'idea-stacking-context', name: '쌓임 맥락', ko: '겹침 순서의 묶음', cat: 'idea', lv: 3, kind: 'idea',
    easy: '겹친 요소의 앞뒤 차례(z-index)는 같은 묶음 안에서만 견줘요. 부모가 묶음을 만들면 자식의 z-index 가 아무리 커도, 부모보다 위에 놓인 바깥 요소는 넘지 못해요.',
    pro: '쌓임 맥락은 루트 요소, z-index 를 숫자로 준 relative 와 absolute 요소, fixed 와 sticky 요소가 만들어요. z-index 를 준 플렉스와 그리드 아이템, opacity 가 1 보다 작은 요소, transform 이나 filter 가 있는 요소, isolation: isolate 도 만들어요. 그 안의 요소들은 맥락 안에서만 순서를 다투고, 밖에서는 맥락 전체가 한 덩어리로 겨뤄요.',
    tips: ['z-index 가 듣지 않으면 position 이 있는지, 부모가 쌓임 맥락을 만들었는지부터 봐요.', 'isolation: isolate 는 다른 꾸밈 없이 쌓임 맥락만 만들어요.', 'transform 이나 opacity 를 더했더니 겹침 순서가 바뀌었다면 이 때문이에요.'],
    code: `.a, .b, .child {
  position: relative;
  padding: 10px;
}
.a {
  z-index: 1;
  width: 200px;
  background: #dbe1ff;
}
.child {
  z-index: 999;
  background: #ffd65a;
}
.b {
  z-index: 2;
  width: 200px;
  margin: -24px 0 0 90px;
  background: #3451c6;
  color: #fff;
}`,
    html: `<div class="a">
  .a (z-index: 1)
  <div class="child">.child (z-index: 999)</div>
</div>
<div class="b">.b (z-index: 2) 가 위에 와요.</div>
<p>.a 의 z-index: 1 을 지우면 .child 가 위로 올라와요.</p>`,
    see: ['z-index', 'position', 'isolation', 'opacity', 'transform', 'idea-containing-block'],
    kw: '스태킹컨텍스트 stacking context z-index 안먹음 겹침순서 위로올리기 앞뒤 레이어',
    mdn: 'Web/CSS/CSS_positioned_layout/Stacking_context',
  },
  {
    id: 'idea-containing-block', name: '포함 블록', ko: '크기와 자리의 기준', cat: 'idea', lv: 3, kind: 'idea',
    easy: '요소의 퍼센트 크기와 자리를 잴 때 기준이 되는 상자예요. 보통은 부모지만, position: absolute 면 position 을 준 가장 가까운 조상이 기준이에요.',
    pro: 'static, relative, sticky 요소는 가장 가까운 블록 컨테이너 조상의 내용 상자가 기준이에요. absolute 는 position 이 static 이 아닌 가장 가까운 조상의 안쪽 여백 상자를, fixed 는 뷰포트를 기준으로 삼아요. 다만 조상에 transform, filter, perspective 등이 있으면 그 조상이 absolute 와 fixed 의 기준이 돼요. width 와 padding, margin 의 퍼센트는 모두 기준 상자의 너비로 재요.',
    tips: ['absolute 요소가 엉뚱한 곳에 붙으면 기준 삼을 조상에 position: relative 를 줘요.', 'padding-top: 50% 처럼 위아래 퍼센트도 기준 상자의 너비로 재요.', 'fixed 요소가 화면에 붙지 않고 스크롤을 따라가면 조상에 transform 이 있는지 봐요.'],
    code: `.outer {
  position: relative;
  width: 300px;
  height: 120px;
  padding: 10px;
  background: #dbe1ff;
}

.inner {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 50%;
  background: #ffd65a;
}`,
    html: `<div class="outer">
  .outer (position: relative)
  <div class="inner">width: 50% 의 기준은 .outer 예요.</div>
</div>
<p>.outer 의 position: relative 를 지우면 기준이 화면으로 바뀌어요.</p>`,
    see: ['position', 'unit-percent', 'width', 'transform', 'idea-stacking-context', 'inset'],
    kw: 'containing block 담는블록 부모 absolute 퍼센트 relative 위치',
    mdn: 'Web/CSS/Containing_block',
  },
  {
    id: 'idea-shorthand', name: '단축 속성', ko: '여럿을 한 줄에 적기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '여러 세부 속성을 한 줄로 묶어 적는 속성이에요. margin: 10px 20px 은 위아래 10px, 왼쪽과 오른쪽 20px 을 한 번에 정해요.',
    pro: '단축 속성은 적지 않은 세부 속성을 모두 초깃값으로 되돌려요. 그래서 background-color 를 먼저 적고 background 를 뒤에 색 없이 적으면 색이 사라져요. 값이 넷이면 위, 오른쪽, 아래, 왼쪽의 시계 방향이고, 셋이면 위, 좌우, 아래, 둘이면 위아래와 좌우예요. border 처럼 값의 순서가 자유로운 것도 있고, font 처럼 크기 뒤에 글꼴을 적어야 하는 것도 있어요.',
    tips: ['하나만 바꿀 때는 margin-top 처럼 세부 속성을 써야 다른 값을 지우지 않아요.', '단축 속성에 inherit 같은 전역 값을 쓸 때는 그 값 하나만 적어요.', '개발자 도구에서 단축 속성을 펼치면 세부 속성마다 들어간 값을 볼 수 있어요.'],
    code: `.box {
  margin: 8px 0;
  padding: 8px 16px;
  background: #dbe1ff;
}

.ok {
  border: 4px solid;
  border-color: #b3400a;
}

/* 단축 속성을 뒤에 적으면 앞의 세부 속성을 덮어요 */
.oops {
  border-color: #b3400a;
  border: 4px solid;
}`,
    html: `<div class="box ok">단축 속성 뒤에 세부 속성: 주황 테두리</div>
<div class="box oops">세부 속성 뒤에 단축 속성: 주황이 사라져요</div>`,
    see: ['margin', 'padding', 'background', 'border', 'font', 'flex'],
    kw: '줄여쓰기 shorthand 축약 시계방향 세부속성 longhand',
    mdn: 'Web/CSS/Shorthand_properties',
  },
  {
    id: 'idea-custom-property', name: '사용자 정의 속성', ko: 'CSS 변수', cat: 'idea', lv: 2, kind: 'idea',
    easy: '--main 처럼 이름 앞에 하이픈 둘(--)을 붙여 값을 담아 두는 CSS 변수예요. var(--main) 으로 꺼내 쓰고, 한 곳만 고치면 쓰는 곳이 모두 바뀌어요.',
    pro: '사용자 정의 속성은 다른 속성처럼 캐스케이드를 거치고 자식에게 상속돼요. 그래서 :root 에 두면 문서 전체에서, .card 에 두면 그 안에서만 다른 값을 쓸 수 있어요. 이름은 대문자와 소문자를 가려요. 값은 쓰일 때까지 글자로 남아서, 맞지 않는 값이 들어가면 쓰는 쪽 속성이 상속값이나 초깃값으로 돌아가요.',
    tips: ['var(--size, 16px) 처럼 쉼표 뒤에 변수가 없을 때 쓸 값을 적을 수 있어요.', '--gap: 10 을 담았다면 var(--gap)px 이 아니라 calc(var(--gap) * 1px) 로 써요.', "JS 에서 el.style.setProperty('--main', 'red') 로 바꾸면 쓰는 곳이 모두 바뀌어요."],
    code: `:root {
  --main: #3451c6;
  --space: 12px;
}

.card {
  margin-bottom: 8px;
  padding: var(--space);
  border: 2px solid var(--main);
  color: var(--main);
}

.warm {
  --main: #b3400a;
}`,
    html: `<div class="card">서울 맑음: :root 의 --main 을 써요.</div>
<div class="card warm">제주 비: .warm 에서 --main 을 바꿨어요.</div>`,
    see: ['fn-var', 'at-property', 'idea-inheritance', 'root', 'fn-calc', 'js:style', 'idea-color-tokens'],
    kw: '커스텀프로퍼티 custom property var 테마 색모음 대시두개 디자인토큰',
    mdn: 'Web/CSS/Using_CSS_custom_properties',
  },
  {
    id: 'idea-vendor-prefix', name: '제조사 접두어', ko: '브라우저별 앞 글자', cat: 'idea', lv: 3, kind: 'idea',
    easy: '-webkit-, -moz- 처럼 속성 이름 앞에 붙는 글자예요. 아직 표준이 되기 전의 기능을 어느 브라우저가 먼저 시험 삼아 만들었는지 나타내요.',
    pro: '-webkit- 은 크롬과 사파리, -moz- 는 파이어폭스, -ms- 는 옛 인터넷 익스플로러가 쓰던 접두어예요. 요즘은 새 기능을 접두어 없이 설정 속에서 시험하므로 새로 붙일 일은 드물어요. 다만 -webkit-line-clamp 처럼 접두어 붙은 이름이 오히려 널리 쓰이는 것이 남아 있어요. 둘 다 적을 때는 접두어 붙은 것을 앞에, 표준 이름을 뒤에 적어요.',
    tips: ['접두어는 손으로 챙기기보다 빌드 도구가 붙이게 하는 편이 안전해요.', '::-webkit-scrollbar 처럼 선택자에도 접두어가 있고, 그런 것은 일부 브라우저에서만 들어요.', '접두어 붙은 것만 적고 표준 이름을 빠뜨리면 다른 브라우저에서는 듣지 않을 수 있어요.'],
    code: `.title {
  font-size: 32px;
  font-weight: 800;
  color: #ffd65a;
  -webkit-text-stroke: 1px #3451c6;
}

.clamp {
  width: 260px;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}`,
    html: `<p class="title">제주 여행</p>
<p class="clamp">
  제주는 바람이 많이 불어요. 오늘은 맑지만 내일은 비가 온대요.
  우산과 충전기, 물병을 챙기고 지도도 꼭 넣어 가요.
</p>`,
    see: ['line-clamp', 'appearance', 'at-supports', 'scrollbar-color', 'idea-cascade'],
    kw: '벤더프리픽스 vendor prefix 접두사 webkit moz ms 호환 크로스브라우징',
    mdn: 'Glossary/Vendor_Prefix',
  },
  {
    id: 'idea-responsive', name: '반응형', ko: '화면 크기에 맞추기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '휴대폰부터 넓은 PC 까지 화면 크기에 맞춰 배치와 글자가 알맞게 바뀌게 만드는 방법이에요. 화면 너비 조건(@media)과 늘고 줄어드는 단위를 함께 써요.',
    pro: '먼저 head 에 <meta name="viewport" content="width=device-width, initial-scale=1"> 을 넣어야 휴대폰이 페이지를 줄여서 보여 주지 않아요. 작은 화면용 CSS 를 바탕으로 쓰고 min-width 조건으로 큰 화면을 덧붙이는 모바일 먼저 방식이 흔해요. 고정 px 대신 %, fr, rem, clamp( ), max-width 를 쓰면 조건 없이도 많이 맞춰져요.',
    tips: ['그림에는 max-width: 100% 와 height: auto 를 줘서 칸보다 커지지 않게 해요.', 'repeat(auto-fill, minmax(160px, 1fr)) 로 칸을 나누면 조건 없이도 칸 수가 바뀌어요.', '개발자 도구의 기기 모드에서 여러 화면 크기를 바로 볼 수 있어요.'],
    code: `h1 {
  font-size: clamp(22px, 6vw, 36px);
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 8px;
}

.cards div {
  padding: 10px;
  background: #dbe1ff;
}`,
    html: `<h1>오늘의 날씨</h1>
<div class="cards">
  <div>서울 맑음</div>
  <div>부산 흐림</div>
  <div>제주 비</div>
  <div>강릉 눈</div>
  <div>전주 맑음</div>
</div>
<p>minmax 의 120px 을 200px 로 바꾸면 한 줄의 칸 수가 줄어요.</p>`,
    see: ['at-media', 'mq-width', 'at-container', 'fn-clamp', 'unit-rem', 'html:meta'],
    kw: '반응형웹 반응형디자인 모바일대응 모바일퍼스트 뷰포트 메타태그 브레이크포인트 responsive',
    mdn: 'Learn/CSS/CSS_layout/Responsive_Design',
  },
  {
    id: 'idea-reset', name: '초기화', ko: '기본 꾸밈 지우기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '브라우저는 제목의 크기, 목록의 점, 바깥 여백 같은 기본 꾸밈을 미리 입혀 둬요. 이것을 지우거나 고르게 맞춰서 깨끗한 바탕에서 시작하는 방법이에요.',
    pro: '브라우저의 기본 스타일시트는 브라우저마다 조금씩 달라요. 모두 지우는 리셋과, 다른 점만 맞추고 쓸모 있는 기본값은 남기는 노멀라이즈가 있어요. 요즘은 꼭 필요한 몇 줄만 두는 작은 초기화를 많이 써요. box-sizing: border-box, body 의 margin: 0, 그림의 max-width: 100% 같은 것이에요.',
    tips: ['목록의 점을 지우면 화면 낭독기가 목록으로 알리지 않기도 하니, 필요하면 role="list" 를 붙여요.', 'h1 같은 제목의 크기까지 지웠다면 제목마다 크기를 다시 정해 줘요.', 'all: unset 은 초점 표시 같은 쓸모 있는 기본 꾸밈까지 지우니 조심해요.'],
    code: `.wrap {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.wrap > div {
  border: 1px dashed #3451c6;
}

/* 오른쪽 칸에만 초기화를 줘요 */
.after * {
  margin: 0;
  padding: 0;
  font-size: inherit;
  list-style: none;
}`,
    html: `<div class="wrap">
  <div>
    <h2>기본 꾸밈</h2>
    <ul><li>우산</li><li>충전기</li></ul>
  </div>
  <div class="after">
    <h2>초기화한 뒤</h2>
    <ul><li>우산</li><li>충전기</li></ul>
  </div>
</div>`,
    see: ['idea-cascade', 'box-sizing', 'all', 'val-global', 'list-style', 'sel-universal'],
    kw: '리셋 css reset 노멀라이즈 normalize 기본스타일 여백없애기 기본값',
  },
  {
    id: 'idea-logical', name: '논리 속성', ko: '글 방향 기준 속성', cat: 'idea', lv: 3, kind: 'idea',
    easy: 'left, right, top 대신 글이 흐르는 방향을 기준으로 적는 속성이에요. 가로쓰기에서 margin-inline-start 는 왼쪽이지만, 오른쪽에서 왼쪽으로 쓰는 글에서는 오른쪽이 돼요.',
    pro: 'inline 은 글자가 이어지는 방향, block 은 줄이 쌓이는 방향이에요. start 와 end 는 그 방향의 시작과 끝이라 writing-mode 와 direction 에 따라 실제 쪽이 바뀌어요. width 는 inline-size, height 는 block-size, top 은 inset-block-start 로 바꿔 적을 수 있어요. 여러 언어를 쓰는 사이트나 세로쓰기에서도 꾸밈을 한 벌로 맞출 수 있어요.',
    tips: ['margin-inline 처럼 -start, -end 가 없는 것은 양쪽을 한 번에 정해요.', '가로쓰기에서 padding-block 은 위아래, padding-inline 은 좌우예요.', 'text-align 에도 left, right 대신 start, end 를 쓸 수 있어요.'],
    code: `.card {
  margin-block: 8px;
  padding-inline: 12px;
  border-inline-start: 6px solid #b3400a;
  background: #dbe1ff;
}

.vertical {
  height: 150px;
  writing-mode: vertical-rl;
}`,
    html: `<p class="card">왼쪽에서 오른쪽으로 쓰는 글이라 굵은 줄이 왼쪽에 있어요.</p>
<p class="card" dir="rtl">dir="rtl" 이면 같은 CSS 인데 줄이 오른쪽에 생겨요</p>
<p class="card vertical">세로쓰기에서는 줄이 위에 생겨요</p>`,
    see: ['margin-inline', 'padding-inline', 'inline-size', 'writing-mode', 'direction', 'inset'],
    kw: 'logical properties inline block start end 왼쪽오른쪽대신 rtl 아랍어 세로쓰기 다국어',
    mdn: 'Web/CSS/CSS_logical_properties_and_values',
  },
] satisfies CssEntry[]

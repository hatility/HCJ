// 개념: 태그를 쓰기 전에 알면 좋은 것
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'idea-tag', name: '태그와 요소', ko: '태그', cat: 'idea', lv: 1, kind: 'idea',
    easy: '꺾쇠로 감싼 낱말이 태그예요. 여는 태그와 닫는 태그 사이에 내용을 넣으면, 그 전체를 요소라고 불러요.',
    pro: '태그는 글에 적는 표시이고 요소는 브라우저가 그것을 읽어 만든 것이에요. 닫는 태그를 빼먹어도 브라우저가 알아서 닫지만, 어디서 닫힐지는 규칙에 따라 달라서 뜻밖의 구조가 될 수 있어요.',
    tips: ['닫는 태그에는 빗금(/)이 들어가요.', '태그 이름은 대소문자를 가리지 않지만 소문자로 쓰는 것이 관례예요.'],
    code: `<p>문단 하나예요.</p>
<p>이 안에 <strong>굵은 글자</strong>가 들어 있어요.</p>`,
    see: ['idea-attr', 'idea-nesting', 'idea-void', 'p', 'strong'],
    kw: '엘리먼트 element 꺾쇠 여는 닫는',
    mdn: 'Glossary/Tag',
  },
  {
    id: 'idea-attr', name: '속성과 값', ko: '요소에 붙이는 설정', cat: 'idea', lv: 1, kind: 'idea',
    easy: '여는 태그 안에 이름="값" 꼴로 적어서 요소에 정보를 더해요. 링크의 주소, 그림의 설명 글이 모두 속성이에요.',
    pro: '속성은 여는 태그에만 적고 띄어쓰기로 여러 개를 이어요. 값은 큰따옴표로 감싸는 것이 보통이고 작은따옴표도 돼요. disabled, required, checked 처럼 값 없이 이름만 적는 속성은 있으면 켜지고 없으면 꺼져요. 그래서 disabled="false" 라고 적어도 켜져요. 같은 속성을 두 번 적으면 처음 것만 써요. 속성 이름은 대소문자를 가리지 않아요.',
    tips: ['값 없는 속성을 끄려면 속성을 아예 지워요. ="false" 는 소용없어요.', '값에 띄어쓰기가 있으면 꼭 따옴표로 감싸요. 안 그러면 첫 낱말까지만 값이 돼요.', '같은 속성을 두 번 적지 않아요. 뒤의 것은 버려져요.'],
    code: `<a href="#weather" title="오늘의 날씨로 가요">오늘의 날씨</a>
<img id="weather" src="weather.svg" alt="해와 구름" width="120" height="90">
<p><input type="text" placeholder="도시 이름" required></p>
<button type="button" disabled>예약 마감</button>`,
    see: ['idea-tag', 'attr-class', 'attr-id', 'attr-disabled', 'js:get-attribute', 'css:sel-attr', 'idea-boolean-attr'],
    kw: '어트리뷰트 attribute 속성값 불리언 속성 boolean 따옴표 이름과 값',
    mdn: 'Glossary/Attribute',
  },
  {
    id: 'idea-nesting', name: '중첩', ko: '태그 겹치는 순서', cat: 'idea', lv: 1, kind: 'idea',
    easy: '태그 안에 다른 태그를 넣을 수 있어요. 이때 나중에 연 태그를 먼저 닫아요. 상자 안에 상자를 넣는 것과 같아요.',
    pro: '바깥 요소를 부모, 안쪽 요소를 자식이라고 불러요. 닫는 순서가 엇갈리면 브라우저가 오류를 고쳐 가며 읽는데, 그 결과가 쓴 뜻과 다를 수 있어요. <b>가<i>나</b>다</i> 는 <b>가<i>나</i></b><i>다</i> 로 읽혀요. 넣을 수 있는 것도 정해져 있어요. p 안에 div 를 넣으면 p 가 거기서 닫히고, a 안에는 a 나 button 을 넣을 수 없어요.',
    tips: ['안쪽 태그는 들여써요. 어디서 열고 닫는지 한눈에 보여요.', '나중에 연 것을 먼저 닫아요. <b><i>…</i></b> 처럼요.', '화면이 이상하면 개발자 도구의 요소 탭에서 실제로 만들어진 구조를 봐요.'],
    code: `<!-- 맞아요: 나중에 연 em 을 먼저 닫아요 -->
<p>내일은 <strong>비가 <em>많이</em> 와요</strong>.</p>

<!-- 틀려요: 닫는 순서가 엇갈렸어요 -->
<p>내일은 <strong>비가 <em>많이</strong> 와요</em>.</p>`,
    see: ['idea-tag', 'idea-block-inline', 'p', 'js:dom-tree', 'js:parent-element'],
    kw: '네스팅 nesting 감싸기 포함 부모 자식 트리 들여쓰기 닫는 순서 태그 안에 태그',
  },
  {
    id: 'idea-block-inline', name: '블록과 인라인', ko: '요소가 놓이는 꼴', cat: 'idea', lv: 1, kind: 'idea',
    easy: '블록 요소는 줄 전체를 차지해서 늘 새 줄에서 시작해요. 인라인 요소는 글자처럼 줄 안에 나란히 놓여요.',
    pro: 'div, p, h1, ul 은 블록, span, a, strong, img 는 인라인이 기본이에요. 블록에는 width, height, 위아래 margin 이 먹어요. span 같은 인라인 요소에는 width 와 height 가 먹지 않고, 위아래 margin 도 줄을 밀어내지 않아요(img 는 예외). 이 꼴은 브라우저 기본 CSS 의 display 가 정한 것이라 display 로 바꿀 수 있어요. 지금 HTML 표준은 어디에 무엇을 넣을지를 플로우 콘텐츠, 구문 콘텐츠라는 말로 정해요.',
    tips: ['span 에 width 가 안 먹으면 display: inline-block 이나 block 을 줘요.', 'span 이나 strong 안에 div, p 를 넣지 않아요.', '여러 상자를 가로로 늘어놓을 때는 플렉스가 편해요.'],
    code: `<div>div 는 줄 전체를 차지해요.</div>
<p>p 도 새 줄에서 시작해요.</p>
<span>span 과</span> <strong>strong 은</strong>
<a href="/weather">a 처럼</a> 나란히 놓여요.`,
    css: `div, p { background: #dbe1ff; }
span, strong, a { background: #ffd65a; }`,
    see: ['div', 'span', 'p', 'css:display', 'css:idea-block-inline', 'css:idea-flow', 'idea-content-categories'],
    kw: '블록 레벨 인라인 레벨 inline block 인라인 블록 inline-block 줄바꿈 한 줄 가로 배치 세로 배치',
    mdn: 'Glossary/Block-level_content',
  },
  {
    id: 'idea-void', name: '빈 요소', ko: '닫는 태그 없는 요소', cat: 'idea', lv: 2, kind: 'idea',
    easy: '안에 내용을 넣지 않아서 닫는 태그가 없는 요소예요. 줄바꿈 br, 그림 img, 입력 칸 input 이 대표적이에요.',
    pro: 'area, base, br, col, embed, hr, img, input, link, meta, source, track, wbr 이 빈 요소예요. <br /> 처럼 끝에 빗금을 붙여도 되지만 HTML 에서는 아무 뜻이 없어서 <br> 과 같아요. 빗금이 꼭 필요한 곳은 XHTML 과 JSX 예요. 빈 요소가 아닌 것을 <div /> 처럼 적으면 닫히지 않고 여는 태그로만 읽혀서, 뒤의 내용이 모두 그 안으로 들어가요. SVG 와 MathML 안에서는 빗금이 진짜로 닫아요.',
    tips: ['<div /> 나 <span /> 은 닫히지 않아요. 꼭 </div> 를 적어요.', '<br> 과 <br /> 은 HTML 에서 똑같아요. 한 가지로 맞춰 쓰면 돼요.', '</br> 이나 </img> 같은 닫는 태그는 적지 않아요.'],
    code: `<p>제주 여행<br>사흘 내내 비가 왔어요.</p>
<img src="weather.svg" alt="해와 구름" width="120" height="90">
<hr>
<label>도시 <input type="text"></label>
<p>빗금을 붙여도 같아요.<br />이렇게요.</p>`,
    see: ['br', 'img', 'input', 'hr', 'meta', 'idea-tag'],
    kw: 'void element 셀프 클로징 self-closing 슬래시 단독 태그 홀 태그 닫는 태그 없음',
    mdn: 'Glossary/Void_element',
  },
  {
    id: 'idea-semantic', name: '시맨틱 태그', ko: '뜻에 맞는 태그', cat: 'idea', lv: 2, kind: 'idea',
    easy: '생김새가 아니라 뜻을 보고 태그를 골라요. 제목은 h1, 메뉴는 nav, 단추는 button 처럼요. 그래야 사람도 기계도 내용을 잘 알아봐요.',
    pro: '화면 낭독기는 태그의 뜻으로 제목, 목록, 랜드마크를 알려 주고 그 사이를 건너뛰게 해 줘요. button 은 Tab 으로 초점을 받고 Enter 와 Space 로 눌리지만, div 로 만든 단추에는 tabindex, role, 키 처리를 모두 손으로 붙여야 해요. 검색 엔진과 브라우저의 읽기 모드도 태그의 뜻을 봐요. 생김새는 CSS 로 얼마든지 바꿀 수 있으니 태그는 뜻으로 골라요.',
    tips: ['크게 보이려고 h1 을, 굵게 하려고 strong 을 쓰지 않아요. 생김새는 CSS 가 맡아요.', '누르는 것은 button, 다른 곳으로 가는 것은 a 로 만들어요.', '예시에서 Tab 키를 눌러 봐요. div 로 만든 단추에는 초점이 가지 않아요.'],
    code: `<!-- 생김새만 흉내 낸 div -->
<div class="title">오늘의 날씨</div>
<div class="btn">새로 고침</div>

<!-- 뜻이 있는 태그 -->
<h1>오늘의 날씨</h1>
<button type="button">새로 고침</button>`,
    css: `.title {
  font-size: 2em;
  font-weight: bold;
}
.btn {
  display: inline-block;
  padding: 1px 6px;
  border: 1px solid #767676;
  border-radius: 4px;
  background: #efefef;
}`,
    see: ['div', 'header', 'nav', 'button', 'idea-a11y', 'idea-old-tags'],
    kw: '시맨틱 semantic 시멘틱 의미 있는 태그 의미론 웹 표준 마크업 SEO 검색엔진최적화 div 남용',
    mdn: 'Glossary/Semantics',
  },
  {
    id: 'idea-head-body', name: 'head 와 body', ko: '문서의 두 부분', cat: 'idea', lv: 2, kind: 'idea',
    easy: 'HTML 문서는 두 부분으로 나뉘어요. head 에는 페이지에 대한 정보를, body 에는 화면에 보일 내용을 적어요.',
    pro: 'head 는 브라우저와 검색 엔진이 읽는 곳이에요. 제목(title), 글자 방식과 화면 크기(meta), CSS(link, style), 스크립트(script)를 둬요. body 는 사용자가 보는 곳이라 제목, 글, 그림, 폼이 다 여기 들어가요. head 에 p 처럼 보이는 요소를 적으면 브라우저가 head 를 닫고 body 에 넣어요. 그래서 문서는 언제나 html 아래 head 와 body 두 갈래가 돼요.',
    tips: ['화면에 보일 것은 모두 body 에 적어요.', 'title 은 head 에, 화면의 큰 제목 h1 은 body 에 적어요.', 'script 는 head 에 두려면 defer 를 붙이고, 아니면 body 끝에 둬요.'],
    code: `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="utf-8">
    <title>오늘의 날씨</title>
    <style>h1 { color: #3451c6; }</style>
  </head>
  <body>
    <h1>오늘의 날씨</h1>
    <p>head 의 title 은 탭에, body 의 h1 은 화면에 보여요.</p>
  </body>
</html>`,
    see: ['head', 'body', 'title', 'meta', 'doctype', 'js:dom-tree'],
    kw: '헤드 바디 머리 본문 문서 구조 뼈대 기본 구조 html 구조',
  },
  {
    id: 'idea-a11y', name: '접근성', ko: '누구나 쓰는 페이지', cat: 'idea', lv: 2, kind: 'idea',
    easy: '눈이 잘 안 보이거나 마우스를 쓰기 어려운 사람도 페이지를 쓸 수 있게 만드는 일이에요. 그림에 alt, 입력 칸에 label 을 다는 것부터 시작해요.',
    pro: '기본은 다섯 가지예요. 그림에는 alt, 입력 칸에는 label 을 달아요. 제목은 h1 부터 차례로 써서 목차가 되게 해요. 모든 기능을 키보드(Tab, Enter, Space)로 쓸 수 있고 초점 테두리가 보이게 해요. 글자와 배경의 명암비는 WCAG AA 기준으로 보통 글자 4.5:1, 큰 글자 3:1 이상이에요. ARIA 는 맞는 HTML 요소가 없을 때만 써요.',
    tips: ['outline: none 으로 초점 테두리를 지우지 않아요. 키보드 사용자가 길을 잃어요.', '색만으로 뜻을 알리지 않아요. 글자나 기호를 함께 써요.', '마우스를 놓고 Tab 키로만 페이지를 써 보면 문제가 바로 보여요.'],
    code: `<h1>여행 신청</h1>
<img src="weather.svg" alt="해 옆에 흰 구름이 떠 있는 그림"
  width="120" height="90">
<form action="#">
  <h2>신청하는 사람</h2>
  <label for="who">이름</label>
  <input id="who" name="who" autocomplete="name" required>
  <button>신청 보내기</button>
</form>`,
    see: ['attr-alt', 'label', 'h1', 'attr-aria', 'idea-semantic', 'css:focus-visible'],
    kw: 'a11y 웹 접근성 스크린 리더 시각 장애 키보드탐색 WCAG 명도 대비 색 대비 장애',
    mdn: 'Web/Accessibility',
  },
  {
    id: 'idea-entity', name: '문자 참조', ko: '특수 문자 적는 법', cat: 'idea', lv: 2, kind: 'idea',
    easy: '< 나 & 처럼 HTML 에서 특별한 뜻이 있는 글자를 화면에 그대로 보이게 적는 방법이에요. & 로 시작해서 ; 로 끝나요.',
    pro: '이름으로 적는 &lt; &gt; &amp; &quot; &nbsp; &copy; 와 번호로 적는 &#169;(10진수), &#xA9;(16진수)가 있어요. 글 속의 < 와 & 는 태그나 참조의 시작으로 읽힐 수 있어서 &lt; 와 &amp; 로 적어요. 속성 값 안에서는 감싼 따옴표와 같은 따옴표를 &quot; 로 적어요. UTF-8 문서라면 ©, ₩ 같은 글자는 그냥 적어도 돼요.',
    tips: ['끝의 ; 을 빼먹지 않아요. 몇몇은 없어도 되지만 헷갈리기 쉬워요.', '빈칸을 여러 개 두려고 &nbsp; 를 늘어놓지 않아요. 간격은 CSS 로 줘요.', '&nbsp; 로 이은 낱말은 줄 끝에서 나뉘지 않아요.'],
    code: `<p>&lt;p&gt; 는 문단 태그예요.</p>
<p>서울 &amp; 부산 여행</p>
<p>여행 경비 120,000&nbsp;원</p>
<p>&copy; 2026 나의 여행 기록</p>
<p>&#169; 와 &#xA9; 도 같은 글자예요.</p>`,
    see: ['pre', 'code', 'idea-tag', 'js:inner-html', 'js:text-content', 'css:content', 'char-ellipsis'],
    kw: '엔티티 entity 특수 기호 이스케이프 escape 꺾쇠 nbsp 띄어쓰기 저작권 기호 공백넣기',
    mdn: 'Glossary/Character_reference',
  },
  {
    id: 'idea-old-tags', name: '옛날 태그', ko: '이제 쓰지 않는 태그', cat: 'idea', lv: 2, kind: 'idea',
    easy: '<center>, <font>, <marquee>, <big> 처럼 예전에 생김새를 정하던 태그는 이제 쓰지 않아요. 생김새는 CSS 로 정해요.',
    pro: '표준에서 빠진 태그도 옛 페이지를 위해 브라우저가 아직 그려 주지만, 표준에 맞지 않아요. center 는 text-align: center 나 margin-inline: auto 로, font 는 color, font-family, font-size 로, big 은 font-size 로 바꿔요. marquee 처럼 저절로 흐르는 글은 읽기 어렵고 멈출 수 없어서 피해요. tt 는 code 나 kbd, strike 는 s 나 del, acronym 은 abbr 로 바꿔요.',
    tips: ['b, i, u, s, small 은 뜻이 새로 정해져서 지금도 써요.', '옛 강좌의 코드를 따라 할 때는 그 태그가 아직 표준인지 먼저 확인해요.', '꼭 움직이는 글이 필요하면 CSS 애니메이션으로 만들고 멈출 수 있게 해요.'],
    code: `<!-- 옛날 방식: 이제 쓰지 않아요 -->
<center><font color="#3451c6" size="5">나의 여행 기록</font></center>

<!-- 지금 방식: 뜻은 태그로, 생김새는 CSS 로 -->
<h1 class="logo">나의 여행 기록</h1>`,
    css: `.logo {
  text-align: center;
  color: #3451c6;
}`,
    see: ['idea-semantic', 's', 'abbr', 'css:text-align', 'css:font-size', 'css:animation', 'old-font', 'old-marquee'],
    kw: 'deprecated obsolete 폐기 비표준 마퀴 흐르는 글자 tt strike acronym frame 옛날 html 폰트 센터',
  },
] satisfies HtmlEntry[]

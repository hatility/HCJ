// 글 묶음과 목록: 문단, 인용, 그림 설명 같은 덩어리와 줄줄이 늘어놓는 것
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'p', name: '<p>', ko: '문단', cat: 'block', lv: 1, kind: 'el', box: 'block',
    easy: '글의 한 문단이에요. 문단과 문단 사이는 브라우저가 알아서 한 줄쯤 띄워 줘요.',
    pro: '안에는 글자와 a, strong, img 같은 인라인 요소만 넣어요. div, ul, table 같은 블록 요소를 적으면 브라우저가 그 앞에서 p 를 닫아 버리고, 남은 </p> 는 빈 문단이 돼요. 위아래 여백은 브라우저 기본 CSS 가 준 1em 이에요. 인용이나 연락처처럼 더 알맞은 요소가 있으면 그것을 써요.',
    tips: ['줄을 띄우려고 빈 <p></p> 를 넣지 않아요. 간격은 CSS 의 margin 으로 줘요.', 'p 안에 div 나 ul 을 넣지 않아요. 문단이 거기서 끊겨요.', '문단 안에서 줄만 바꿀 때는 br 을 써요.'],
    code: `<p>제주에 도착하자 비가 내렸어요.</p>
<p>우산을 쓰고 바닷가를 걸었어요.<br>
빗소리가 듣기 좋았어요.</p>`,
    parent: ['main', 'section', 'article', 'div'], child: ['a', 'strong', 'em', 'br'], role: 'paragraph',
    see: ['br', 'h1', 'div', 'idea-nesting', 'css:margin', 'css:line-height'],
    kw: '피 paragraph 단락 본문 글 문장 줄글',
  },
  {
    id: 'hr', name: '<hr>', ko: '주제 바꿈 선', cat: 'block', lv: 2, kind: 'el', box: 'block', void: true,
    easy: '이야기의 주제가 바뀌는 곳에 넣는 가로줄이에요. 브라우저가 얇은 선으로 그려 줘요.',
    pro: '문단 사이에서 주제가 넘어가는 곳을 뜻해요. 이야기의 장면이 바뀌거나 다른 이야깃거리로 넘어갈 때 써요. 꾸밈으로 선만 긋고 싶으면 CSS 의 border 를 써요. hr 의 모양은 CSS 의 border, height, background 로 바꿀 수 있어요.',
    tips: ['꾸밈용 선은 CSS 의 border 로 그려요.', '구역마다 제목이 있으면 그 사이에 hr 을 따로 넣지 않아도 돼요.', '닫는 태그가 없어요.'],
    code: `<p>첫째 날은 서울에서 박물관을 돌았어요.</p>
<hr>
<p>다음 날에는 기차를 타고 부산으로 갔어요.</p>`,
    parent: ['main', 'section', 'article', 'div'], role: 'separator',
    see: ['p', 'section', 'idea-void', 'css:border', 'css:border-style', 'role-separator'],
    kw: '에이치알 가로줄 가로선 구분선 줄 긋기 horizontal rule 수평선',
  },
  {
    id: 'pre', name: '<pre>', ko: '그대로 보이는 글', cat: 'block', lv: 2, kind: 'el', box: 'block',
    easy: '적은 그대로 띄어쓰기와 줄바꿈을 살려서 보여 줘요. 코드나 시처럼 모양이 중요한 글에 써요.',
    pro: '브라우저 기본 CSS 가 white-space: pre 와 고정폭 글꼴을 줘서 빈칸과 줄바꿈이 그대로 보여요. 여는 태그 바로 뒤의 줄바꿈 하나는 빠져요. 안도 HTML 로 읽으므로 < 와 & 는 &lt; 와 &amp; 로 적어요. 긴 줄은 접히지 않고 옆으로 넘치니 white-space: pre-wrap 이나 overflow: auto 를 줘요.',
    tips: ['코드를 보여 줄 때는 <pre><code> 로 감싸서 뜻을 더해요.', '< 를 그대로 적으면 태그로 읽혀요. &lt; 로 적어요.', '긴 줄이 넘치면 CSS 로 overflow: auto 를 줘요.'],
    code: `<pre>
구름이
    둥실
        둥실
</pre>
<pre><code>&lt;p&gt;오늘의 날씨&lt;/p&gt;</code></pre>`,
    parent: ['main', 'section', 'figure', 'div'], child: ['code', 'samp', 'kbd'], role: '없음',
    see: ['code', 'samp', 'idea-entity', 'css:white-space', 'css:font-family', 'idea-whitespace', 'css:make-code-block'],
    kw: '프리 preformatted 서식 그대로 띄어쓰기 유지 공백 유지 코드 블록 고정폭',
  },
  {
    id: 'blockquote', name: '<blockquote>', ko: '긴 인용', cat: 'block', lv: 2, kind: 'el', box: 'block',
    easy: '다른 곳에서 가져온 긴 말이나 글을 따로 떼어 인용해요. 브라우저가 양옆을 들여서 보여 줘요.',
    pro: 'cite 속성에 출처 주소를 적을 수 있지만 화면에는 보이지 않아요. 누가 한 말인지는 blockquote 밖에 적어야 해서, figure 로 감싸고 figcaption 에 출처를 두는 방법을 많이 써요. 양옆 들여쓰기는 브라우저 기본 CSS 의 margin 이에요. 문장 안의 짧은 인용은 q 를 써요.',
    tips: ['들여쓰기만 하려고 쓰지 않아요. 여백은 CSS 로 줘요.', '출처는 blockquote 안이 아니라 밖의 figcaption 이나 문단에 적어요.', 'cite 속성의 주소는 화면에 안 보여요. 보여 줘야 하면 링크로 따로 적어요.'],
    code: `<figure>
  <blockquote>
    <p>천 리 길도 한 걸음부터.</p>
  </blockquote>
  <figcaption>우리 속담</figcaption>
</figure>`,
    attrs: [['cite', '인용한 곳의 주소 (화면에 안 보여요)', 'https://…']],
    parent: ['main', 'article', 'section', 'figure'], child: ['p', 'ul', 'ol'], role: 'blockquote',
    see: ['q', 'cite', 'figure', 'figcaption', 'css:quotes', 'vs-quote', 'css:make-quote-mark', 'make-review'],
    kw: '블록쿼트 인용문 인용구 명언 따온 글 발췌',
  },
  {
    id: 'figure', name: '<figure>', ko: '설명 붙는 묶음', cat: 'block', lv: 2, kind: 'el', box: 'block',
    easy: '그림, 표, 코드처럼 본문이 가리키는 덩어리 하나를 설명 글과 함께 묶어요. 설명은 figcaption 에 적어요.',
    pro: '본문에서 ‘그림 1’ 처럼 가리키는, 혼자서도 뜻이 통하는 내용에 써요. 자리를 옮겨 부록에 두어도 본문 흐름이 깨지지 않는 것이 기준이에요. figcaption 은 첫째나 마지막 자식으로 하나만 둬요. 그 글이 figure 의 접근성 이름으로 저절로 쓰이지는 않아서, 이름이 필요하면 figure 의 aria-labelledby 에 figcaption 의 id 를 적어요. 브라우저 기본 CSS 가 양옆에 40px 여백을 줘요.',
    tips: ['그림마다 figure 로 감쌀 필요는 없어요. 설명을 붙일 때 써요.', 'figcaption 이 있어도 img 의 alt 는 따로 적어요.', '양옆 여백이 싫으면 CSS 로 margin 을 0 으로 줘요.'],
    code: `<figure>
  <img src="weather.svg" alt="해 옆에 흰 구름이 떠 있는 그림"
    width="120" height="90">
  <figcaption>그림 1. 구름 조금, 오늘의 날씨</figcaption>
</figure>`,
    parent: ['main', 'article', 'section'], child: ['img', 'figcaption', 'pre', 'blockquote'], role: 'figure',
    see: ['figcaption', 'img', 'blockquote', 'pre', 'attr-alt', 'css:make-polaroid'],
    kw: '피규어 도판 그림 묶기 사진 설명 캡션 삽화',
  },
  {
    id: 'figcaption', name: '<figcaption>', ko: '그림 설명', cat: 'block', lv: 2, kind: 'el', box: 'block',
    easy: 'figure 로 묶은 그림이나 표에 붙이는 설명 글이에요. 그림의 위나 아래에 둬요.',
    pro: 'figure 의 첫째나 마지막 자식으로만 둘 수 있고, figure 하나에 하나만 둬요. 화면 낭독기는 이 글을 figure 안의 글로 읽어 줘요. figure 의 이름으로 쓰려면 figure 의 aria-labelledby 에 이 요소의 id 를 적어요. 그림을 말로 풀어 쓰는 일은 img 의 alt 가 맡고, figcaption 에는 보는 사람에게도 필요한 설명을 적어요.',
    tips: ['alt 와 같은 글을 되풀이하지 않아요. 화면 낭독기가 두 번 읽어요.', 'figure 밖에서는 쓰지 않아요. 그냥 설명 문단이면 p 를 써요.'],
    code: `<figure>
  <img src="mountain.svg" alt="해가 뜬 초록 산" width="160" height="100">
  <figcaption>강릉 여행 첫날 아침에 본 해돋이</figcaption>
</figure>`,
    parent: ['figure'], child: ['a', 'em', 'strong', 'cite'],
    see: ['figure', 'img', 'attr-alt', 'caption', 'blockquote'],
    kw: '피그캡션 캡션 caption 사진 설명 도판 설명 그림 제목',
  },
  {
    id: 'ul', name: '<ul>', ko: '순서 없는 목록', cat: 'list', lv: 1, kind: 'el', box: 'block',
    easy: '차례가 중요하지 않은 것들을 점을 찍어 늘어놓는 목록이에요. 항목 하나하나는 li 로 적어요.',
    pro: '바로 안에는 li 만 둘 수 있어요(script, template 은 예외). 점 모양은 CSS 의 list-style-type 으로 바꾸고, 왼쪽 들여쓰기는 브라우저 기본 CSS 의 padding-inline-start: 40px 이에요. 점을 없앤 메뉴도 목록으로 적으면 화면 낭독기가 항목 수를 알려 줘요. 다만 사파리는 list-style: none 인 목록을 목록으로 알리지 않을 때가 있어서, 그럴 때는 role="list" 를 붙여요.',
    tips: ['ul 바로 안에 p 나 div 를 넣지 않아요. 먼저 li 로 감싸요.', '점을 없애려면 CSS 로 list-style: none 을 줘요.', '차례가 중요하면 ol 을 써요.'],
    code: `<ul>
  <li>우산</li>
  <li>충전기</li>
  <li>물병</li>
</ul>`,
    parent: ['nav', 'main', 'section', 'li'], child: ['li'], role: 'list',
    see: ['ol', 'li', 'menu', 'dl', 'css:list-style', 'css:list-style-type', 'vs-ul-ol-dl', 'make-class-page'],
    kw: '유엘 불릿 글머리 기호 리스트 점 목록 unordered list 리스트 만들기',
  },
  {
    id: 'ol', name: '<ol>', ko: '번호 목록', cat: 'list', lv: 1, kind: 'el', box: 'block',
    easy: '차례가 중요한 것들을 번호를 붙여 늘어놓는 목록이에요. 할 일의 순서나 순위처럼 차례를 바꾸면 뜻이 달라지는 것에 써요.',
    pro: 'start 로 시작 번호를, reversed 로 거꾸로 세기를, type 으로 번호 꼴(1, a, A, i, I)을 정해요. li 의 value 로 그 항목의 번호를 바꾸면 뒤의 항목도 그 번호에 이어서 매겨져요. 번호는 CSS 의 list-item 카운터로 매겨서 ::marker 로 꾸밀 수 있어요.',
    tips: ['번호를 글로 직접 적지 않아요. 항목을 끼워 넣어도 ol 이 번호를 다시 매겨 줘요.', '번호 꼴은 CSS 의 list-style-type 으로 바꾸면 한글 번호처럼 더 많은 꼴을 쓸 수 있어요.', '바로 안에는 li 만 둬요.'],
    code: `<ol>
  <li>날씨를 알아봐요.</li>
  <li>준비물을 챙겨요.</li>
  <li>기차표를 사요.</li>
</ol>
<p>가 보고 싶은 도시 (3위부터)</p>
<ol reversed>
  <li>전주</li>
  <li>강릉</li>
  <li>제주</li>
</ol>`,
    attrs: [['start', '시작 번호', '3'], ['reversed', '번호를 거꾸로 세요'], ['type', '번호 꼴', '1 · a · A · i · I']],
    parent: ['main', 'section', 'article', 'li'], child: ['li'], role: 'list',
    see: ['ul', 'li', 'css:list-style-type', 'css:counter-reset', 'css:marker', 'attr-reversed-start', 'make-steps', 'make-recipe'],
    kw: '오엘 번호 매기기 순서 목록 숫자 목록 ordered list 순위 단계',
  },
  {
    id: 'li', name: '<li>', ko: '목록 항목', cat: 'list', lv: 1, kind: 'el', box: 'etc',
    easy: '목록의 한 줄이에요. ul, ol, menu 안에 넣고 하나에 항목 하나를 적어요.',
    pro: '기본 display 가 list-item 이라서 앞에 점이나 번호(마커)가 붙어요. 안에 ul 이나 ol 을 넣으면 하위 목록이 돼요. ol 안에서는 value 로 이 항목의 번호를 정할 수 있어요. 닫는 태그 </li> 는 빼도 되지만 적는 것이 읽기 좋아요.',
    tips: ['하위 목록은 li 안에 넣어요. ul 바로 안에 ul 을 넣지 않아요.', 'li 는 ul, ol, menu 밖에서 쓰지 않아요.'],
    code: `<ul>
  <li>준비물
    <ul>
      <li>우산</li>
      <li>충전기</li>
    </ul>
  </li>
  <li>숙소 예약</li>
</ul>`,
    attrs: [['value', 'ol 안에서 이 항목의 번호', '10']],
    parent: ['ul', 'ol', 'menu'], child: ['a', 'p', 'ul', 'ol'], role: 'listitem (ul · ol · menu 안에 있을 때)',
    see: ['ul', 'ol', 'menu', 'css:list-style', 'css:marker'],
    kw: '엘아이 리스트 아이템 list item 목록 줄 하위 목록 중첩 목록',
  },
  {
    id: 'dl', name: '<dl>', ko: '용어 설명 목록', cat: 'list', lv: 2, kind: 'el', box: 'block',
    easy: '이름과 그 설명을 짝지어 늘어놓는 목록이에요. 이름은 dt, 설명은 dd 로 적어요.',
    pro: '용어 풀이뿐 아니라 ‘기온: 18도’ 처럼 이름과 값이 짝을 이루는 정보에도 써요. dt 여러 개에 dd 하나, dt 하나에 dd 여러 개도 돼요. 짝마다 div 로 한 번 감쌀 수 있어서 CSS 로 꾸미기 쉬워요. 대화를 적는 데에는 쓰지 않아요.',
    tips: ['짝을 꾸미고 싶으면 dt 와 dd 를 div 로 감싸요. 다른 요소로는 감싸지 않아요.', '들여쓰기하려고 dl 과 dd 를 쓰지 않아요.'],
    code: `<dl>
  <dt>맑음</dt>
  <dd>구름이 거의 없이 해가 잘 드는 날씨예요.</dd>
  <dt>흐림</dt>
  <dd>구름이 하늘을 많이 덮은 날씨예요.</dd>
</dl>`,
    parent: ['main', 'section', 'article', 'aside'], child: ['dt', 'dd', 'div'],
    see: ['dt', 'dd', 'ul', 'div', 'dfn', 'make-boarding-pass', 'make-maintenance', 'make-id-card'],
    kw: '디엘 정의 목록 설명 목록 용어집 description list definition list 키 값 짝',
  },
  {
    id: 'dt', name: '<dt>', ko: '용어', cat: 'list', lv: 2, kind: 'el', box: 'block',
    easy: 'dl 목록에서 설명할 이름이나 용어예요. 바로 뒤에 오는 dd 가 그 설명이에요.',
    pro: 'dl 안에서 dd 앞에 둬요. 같은 것을 가리키는 이름이 여럿이면 dt 를 잇달아 적고 dd 하나로 풀어요. 안에 header, footer, 제목, section 같은 구역 요소는 넣을 수 없어요. 용어를 처음 풀이하는 자리라면 안에 dfn 을 넣어 뜻을 더해요.',
    tips: ['굵게 보이고 싶으면 CSS 로 font-weight 를 줘요. 기본은 굵지 않아요.', 'dl 밖에서는 쓰지 않아요.'],
    code: `<dl>
  <dt>여행 경비</dt>
  <dt>여행비</dt>
  <dd>여행에 드는 돈이에요. 이번에는 120000원이 들었어요.</dd>
</dl>`,
    parent: ['dl', 'div'], child: ['dfn', 'a', 'strong'], role: 'term',
    see: ['dl', 'dd', 'dfn'],
    kw: '디티 정의할 말 키 key term 표제어',
  },
  {
    id: 'dd', name: '<dd>', ko: '용어 풀이', cat: 'list', lv: 2, kind: 'el', box: 'block',
    easy: 'dl 목록에서 바로 앞의 dt 를 풀어 주는 설명이에요. 브라우저가 조금 들여서 보여 줘요.',
    pro: '바로 앞 dt 의 설명이나 값이에요. dd 를 여러 개 이어 적으면 뜻이나 값이 여럿이라는 말이 돼요. 안에는 문단, 목록 같은 블록 내용도 넣을 수 있어요. 들여쓰기는 브라우저 기본 CSS 의 margin-inline-start: 40px 이에요.',
    tips: ['들여쓰기만 하려고 dd 를 쓰지 않아요. 여백은 CSS 로 줘요.', '들여쓰기를 없애려면 CSS 로 margin-left: 0 을 줘요.'],
    code: `<dl>
  <dt>제주</dt>
  <dd>비, 12도</dd>
  <dd>바람이 세요.</dd>
  <dt>강릉</dt>
  <dd>눈, -2도</dd>
</dl>`,
    parent: ['dl', 'div'], child: ['p', 'ul', 'a'], role: 'definition',
    see: ['dl', 'dt', 'p'],
    kw: '디디 정의 값 value description 설명',
  },
  {
    id: 'menu', name: '<menu>', ko: '명령 단추 목록', cat: 'list', lv: 3, kind: 'el', box: 'block',
    easy: '누를 수 있는 단추들을 목록으로 묶을 때 써요. 생김새와 쓰는 법은 ul 과 같아요.',
    pro: '표준은 사용자가 실행할 명령을 늘어놓은 도구 막대(툴바)를 순서 없는 목록으로 나타낸다고 해요. 브라우저는 ul 과 똑같이 그리고, 화면 낭독기에도 목록(list)으로 알려요. 예전 표준의 오른쪽 클릭 메뉴(type="context")와 menuitem 은 없어졌어요. 키보드로 움직이는 메뉴 위젯은 menu 만으로 생기지 않아서 ARIA 와 JS 가 따로 필요해요.',
    tips: ['menu 를 쓴다고 펼침 메뉴가 생기지 않아요. 생김새는 ul 과 같아요.', '사이트의 이동 메뉴는 menu 가 아니라 nav 로 만들어요.'],
    code: `<menu>
  <li><button type="button">복사</button></li>
  <li><button type="button">붙여넣기</button></li>
  <li><button type="button">지우기</button></li>
</menu>`,
    parent: ['div', 'header', 'section'], child: ['li'], role: 'list',
    see: ['ul', 'li', 'button', 'nav', 'attr-role', 'role-menu', 'role-toolbar'],
    kw: '메뉴 툴바 toolbar 도구 막대 명령 모음 단추 모음',
  },
] satisfies HtmlEntry[]

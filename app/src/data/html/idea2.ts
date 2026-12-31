// 개념: 주소 · 글자 · 구조 · 검사처럼 태그 밖에서 알아 둘 것
import type { HtmlEntry } from '../../types'
import { PIC, PIC2 } from '../stage'

const pictures = `<picture>
  <source
    media="(max-width: 400px)"
    srcset="night.svg"
    width="100"
    height="140">
  <img src="mountain.svg" alt="해가 뜬 산" width="160" height="100">
</picture>
<p>좁은 칸 안에서는 비율을 지키며 줄어들어요.</p>
<div class="narrow">
  <img src="mountain.svg" alt="해가 뜬 산" width="160" height="100">
</div>`

const mistakes = `<h1>제주 여행</h1>
<!-- p 안에는 div 를 넣을 수 없어요 -->
<p>비가 와요<div>우산을 챙겨요.</div></p>
<!-- img 에 alt 가 없어요 -->
<img src="mountain.svg" width="160" height="100">
<!-- 같은 id 를 두 번 썼어요 -->
<h2 id="day">첫째 날</h2>
<h2 id="day">둘째 날</h2>
<p>화면은 멀쩡해 보여도 검사기는 주석을 단 곳을 모두 오류로 알려 줘요.</p>`

export default [
  {
    id: 'idea-url-path', name: '상대 주소와 절대 주소', ko: '파일 주소 적는 법', cat: 'idea', lv: 2, kind: 'idea',
    easy: '링크나 그림의 주소는 처음부터 끝까지 다 적을 수도 있고, 지금 문서를 기준으로 짧게 적을 수도 있어요. 다 적은 것을 절대 주소, 짧게 적은 것을 상대 주소라고 해요.',
    pro: 'https: 처럼 방식부터 적으면 절대 주소예요. /trips/jeju.html 처럼 / 로 시작하면 그 사이트의 맨 위에서, jeju.html 이나 ./jeju.html 은 지금 문서가 있는 폴더에서, ../ 는 한 칸 위 폴더에서 찾아요. 폴더는 주소의 마지막 / 까지라서 /diary 와 /diary/ 는 기준이 달라요. ?q=1 이나 #weather 만 적으면 지금 주소에서 그 부분만 바꿔요. CSS 파일 안의 url() 은 HTML 이 아니라 그 CSS 파일을 기준으로 풀려요.',
    tips: ['HTML 파일을 두 번 눌러 열면 / 로 시작하는 주소가 컴퓨터의 맨 위 폴더를 가리켜서 깨져요.', '서버는 주소의 대소문자를 가리기도 해요. 파일 이름과 똑같이 적어요.', '주소를 나누는 기호는 / 예요. 윈도의 폴더 구분 기호 \\ 를 쓰지 않아요.'],
    code: `<p>이 문서의 기준 주소로 풀면 이렇게 돼요.</p>
<ul>
  <li><a href="jeju.html">jeju.html</a></li>
  <li><a href="./photos/rain.html">./photos/rain.html</a></li>
  <li><a href="../busan.html">../busan.html</a></li>
  <li><a href="/about.html">/about.html</a></li>
  <li><a href="https://example.com/jeju">https://example.com/jeju</a></li>
</ul>
<script>
  for (const link of document.querySelectorAll('li a')) {
    link.after(\`: \${link.href}\`);
  }
</script>`,
    see: ['attr-href', 'base', 'a', 'link', 'css:fn-url', 'js:url'],
    kw: '상대 경로 절대 경로 경로 path url 슬래시 ../ ./ 루트 경로 폴더 경로 링크 깨짐 그림 안 보임 파일 위치',
    mdn: 'Learn/Common_questions/Web_mechanics/What_is_a_URL',
  },
  {
    id: 'idea-encoding', name: '문자 인코딩', ko: '글자 저장 방식', cat: 'idea', lv: 2, kind: 'idea',
    easy: '컴퓨터는 글자를 숫자로 바꿔 저장해요. 그 바꾸는 규칙이 문자 인코딩이고 웹에서는 UTF-8 을 써요. 저장한 규칙과 읽는 규칙이 다르면 글자가 깨져요.',
    pro: 'UTF-8 은 유니코드의 모든 글자를 1바이트에서 4바이트로 적어요. 영어 글자와 숫자는 1바이트, 한글 한 글자는 3바이트예요. 파일을 저장한 인코딩과 브라우저가 읽는 인코딩이 다르면 알아볼 수 없는 글자가 나와요. 그래서 파일을 UTF-8 로 저장하고, meta charset 과 서버의 Content-Type 도 utf-8 로 맞춰요. 주소에 든 한글은 UTF-8 바이트를 %EC%A0%9C 같은 퍼센트 인코딩으로 바꿔 보내요.',
    tips: ['옛 한글 파일은 EUC-KR 로 저장된 것이 많아요. 깨져 보이면 편집기에서 UTF-8 로 바꿔 저장해요.', 'JS 의 length 는 바이트 수가 아니에요. 바이트로 길이를 재는 서버에서는 한글 한 글자가 3이 되기도 해요.', 'form 으로 보내는 값도 문서의 인코딩으로 바뀌어 가요. 문서를 UTF-8 로 두면 서버도 UTF-8 로 받으면 돼요.'],
    code: `<p>글자: <b id="word">제주</b></p>
<ul>
  <li>글자 수: <output id="chars"></output></li>
  <li>UTF-8 바이트 수: <output id="bytes"></output></li>
  <li>주소에 넣을 때: <output id="url"></output></li>
</ul>
<script>
  const word = document.querySelector('#word').textContent;
  const bytes = new TextEncoder().encode(word);
  document.querySelector('#chars').value = word.length;
  document.querySelector('#bytes').value = bytes.length;
  document.querySelector('#url').value = encodeURIComponent(word);
</script>`,
    see: ['meta-charset', 'idea-entity', 'idea-url-path', 'js:text-encoder', 'js:encode-uri-component', 'js:string-length'],
    kw: '인코딩 encoding utf-8 utf8 유니코드 unicode 한글 깨짐 글자 깨짐 euc-kr 바이트 퍼센트 인코딩 url 인코딩 BOM',
    mdn: 'Glossary/Character_encoding',
  },
  {
    id: 'idea-whitespace', name: '공백 처리', ko: '빈칸과 줄바꿈 처리', cat: 'idea', lv: 2, kind: 'idea',
    easy: 'HTML 에서는 빈칸을 여러 번 치거나 줄을 바꿔도 화면에는 빈칸 하나로 보여요. 줄을 바꾸려면 br 이나 p 를, 빈칸을 그대로 두려면 pre 나 CSS 를 써요.',
    pro: '빈칸, 탭, 줄바꿈이 이어지면 빈칸 하나로 줄여 그리고, 줄의 맨 앞과 맨 끝 빈칸은 지워요. CSS 의 white-space 가 normal 일 때의 동작이라서 pre 요소나 white-space: pre-wrap 에서는 쓴 그대로 남아요. 공백은 DOM 에서 지워지지 않고 글자 노드로 남아요. 그래서 inline-block 상자 사이에 줄바꿈이 있으면 빈칸 하나만큼 틈이 생겨요. &nbsp; 는 줄지 않고 줄바꿈도 막는 빈칸이에요.',
    tips: ['pre 와 textarea 는 여는 태그 바로 뒤의 줄바꿈 하나를 버려요. 첫 줄을 다음 줄에 적어도 돼요.', 'inline-block 사이의 틈이 싫으면 부모에 display: flex 를 주고 gap 으로 간격을 정해요.', 'JS 의 textContent 는 줄이기 전의 공백까지 그대로 돌려줘요. 화면에 보이는 대로 받으려면 innerText 를 써요.'],
    code: `<p>서울은     맑음,
    부산은 흐림.</p>
<pre>서울은     맑음,
    부산은 흐림.</pre>
<p>내일은&nbsp;&nbsp;&nbsp;비가 와요.</p>
<p>
  <span class="tag">우산</span>
  <span class="tag">충전기</span><span class="tag">물병</span>
</p>`,
    css: `pre { font-family: inherit; }
.tag {
  display: inline-block;
  padding: 0 6px;
  border: 1px solid #3451c6;
  background: #dbe1ff;
}`,
    see: ['pre', 'br', 'idea-entity', 'css:white-space', 'css:white-space-collapse', 'js:inner-text'],
    kw: '공백 띄어쓰기 여러 칸 띄어쓰기 안 됨 줄바꿈 무시 엔터 안 먹힘 whitespace 공백 접기 nbsp 인라인 블록 틈 공백 노드',
    mdn: 'Web/API/Document_Object_Model/Whitespace',
  },
  {
    id: 'idea-dom', name: 'HTML 과 DOM', ko: '읽어서 만든 나무 구조', cat: 'idea', lv: 2, kind: 'idea',
    easy: '브라우저는 HTML 글을 읽어서 요소들이 부모와 자식으로 이어진 나무 구조를 만들어요. 이것이 DOM 이고, 화면도 CSS 도 JS 도 모두 이 DOM 을 봐요.',
    pro: 'HTML 파서는 틀린 곳이 있어도 멈추지 않고, 표준에 정해진 규칙대로 고쳐 가며 DOM 을 만들어요. html, head, body 를 빼면 채워 넣고, p 안에서 div 를 만나면 p 를 거기서 닫아요. 고치는 규칙이 표준에 있어서 요즘 브라우저는 같은 HTML 로 같은 DOM 을 만들어요. HTML 에 적은 속성은 처음 값이고 DOM 객체의 속성은 지금 값이에요. 사용자가 고친 입력 칸의 값은 value 속성이 아니라 JS 의 input.value 에 있어요.',
    tips: ['표에 tbody 를 안 적어도 DOM 에는 생겨요. 그래서 CSS 의 table > tr 은 아무것도 고르지 못해요.', '틀린 HTML 도 오류 없이 그려져서 실수를 놓치기 쉬워요. 문법 검사기로 미리 찾아요.', 'innerHTML 에 넣은 HTML 도 같은 규칙으로 고쳐 읽혀서 DOM 이 돼요.'],
    code: `<div id="src">
  <p>오늘의 날씨<div>맑음</div></p>
  <ul><li>우산<li>물병</ul>
</div>
<p>브라우저가 만든 DOM 이에요.</p>
<pre id="out"></pre>
<script>
  const src = document.querySelector('#src');
  document.querySelector('#out').textContent = src.innerHTML.trim();
</script>`,
    see: ['idea-nesting', 'idea-tag', 'idea-validator', 'js:dom-tree', 'js:inner-html', 'js:get-attribute'],
    kw: '돔 document object model 문서 객체 모델 파싱 파서 오류 고치기 태그 자동 닫힘 attribute property 프로퍼티 렌더링',
    mdn: 'Glossary/DOM',
  },
  {
    id: 'idea-landmarks', name: '랜드마크', ko: '페이지의 큰 구역 표시', cat: 'idea', lv: 2, kind: 'idea',
    easy: '머리, 메뉴, 본문, 꼬리처럼 페이지의 큰 구역을 화면 낭독기가 알아보게 하는 표시예요. header, nav, main, footer 같은 태그를 쓰면 저절로 생겨요.',
    pro: 'header 는 banner, nav 는 navigation, main 은 main, footer 는 contentinfo, search 는 search 랜드마크가 돼요. body 나 main 에 놓인 aside 는 complementary 가 돼요. section 과 form 은 aria-label 같은 이름이 붙을 때만 region 과 form 이 돼요. header 와 footer 는 article, aside, main, nav, section 안에 있으면 랜드마크가 아니에요. 화면 낭독기 사용자는 랜드마크 목록을 열어 구역 사이를 바로 건너가요.',
    tips: ['같은 종류의 랜드마크가 둘 이상이면 aria-label 로 이름을 달아 구별해요.', '모든 내용을 어느 한 랜드마크 안에 넣어요. 밖에 남은 글은 건너뛰다 놓치기 쉬워요.', 'section 마다 이름을 붙이면 랜드마크가 너무 많아져요. 크게 나뉘는 곳에만 붙여요.'],
    code: `<header>
  나의 여행 기록
  <nav aria-label="주 메뉴">
    <a href="#trips">여행</a>
    <a href="#weather">날씨</a>
  </nav>
</header>
<main>
  <h1 id="trips">제주 여행</h1>
  <section id="weather" aria-label="오늘의 날씨">비, 15도</section>
</main>
<aside>알아 두기: 우산을 챙겨요.</aside>
<footer>© 2026 나의 여행 기록</footer>`,
    css: `header, nav, main, section, aside, footer {
  margin: 4px 0;
  padding: 4px 8px;
  border: 1px dashed #3451c6;
}
header::before { content: 'banner'; }
nav::before { content: 'navigation'; }
main::before { content: 'main'; }
section::before { content: 'region'; }
aside::before { content: 'complementary'; }
footer::before { content: 'contentinfo'; }
::before {
  display: block;
  font-size: 12px;
  color: #b3400a;
}`,
    see: ['main', 'nav', 'header', 'aside', 'idea-heading-structure', 'attr-role', 'idea-skip-link'],
    kw: '랜드마크 landmark banner navigation contentinfo complementary region 스크린 리더 구역 이동 영역 건너뛰기 aria-label',
    mdn: 'Web/Accessibility/ARIA/Roles/landmark_role',
  },
  {
    id: 'idea-heading-structure', name: '제목 구조', ko: '제목으로 짜는 목차', cat: 'idea', lv: 2, kind: 'idea',
    easy: 'h1 부터 h6 까지의 제목은 페이지의 목차가 돼요. 큰 주제는 작은 숫자로, 그 아래 주제는 한 단계 큰 숫자로 차례를 맞춰 써요.',
    pro: '제목의 단계는 h1~h6 의 숫자로만 정해져요. section 이나 article 로 감싼다고 단계가 저절로 내려가지 않아요. 예전 표준에 있던 이런 규칙(문서 개요 알고리즘)은 브라우저가 따른 적이 없어서 2022년에 표준에서 빠졌어요. 화면 낭독기는 제목만 모아 목록으로 보여 주고, 사용자는 그 목록으로 원하는 곳에 바로 가요. 보이는 제목이 없는 구역에 제목이 필요하면 화면에서만 감춘 제목을 둬요.',
    tips: ['제목은 그 아래 내용을 알려 주게 지어요. ‘더 보기’ 같은 제목은 목록에서 뜻이 없어요.', 'section 안이라고 h1 을 다시 쓰지 않아요. 단계에 맞는 숫자를 직접 골라요.', '작게 보여야 하는 제목도 숫자는 구조대로 고르고, 크기는 CSS 로 맞춰요.'],
    code: `<h1>나의 여행 기록</h1>
<h2>제주 여행</h2>
<h3>첫째 날: 비</h3>
<h3>둘째 날: 흐림</h3>
<h2>강릉 여행</h2>
<h3>첫째 날: 눈</h3>
<p>제목만 모은 목차예요.</p>
<ul id="toc"></ul>
<script>
  for (const heading of document.querySelectorAll('h1, h2, h3')) {
    const item = document.createElement('li');
    item.textContent = \`\${heading.tagName} \${heading.textContent}\`;
    item.className = heading.localName;
    document.querySelector('#toc').append(item);
  }
</script>`,
    css: `.h2 { margin-left: 20px; }
.h3 { margin-left: 40px; }`,
    see: ['h1', 'hgroup', 'section', 'idea-landmarks', 'idea-a11y', 'css:font-size', 'make-slide'],
    kw: '헤딩 구조 제목 단계 heading 순서 목차 아웃라인 outline 문서 개요 h1 하나만 제목 건너뛰기 스크린 리더 제목 이동',
    mdn: 'Web/HTML/Element/Heading_Elements',
  },
  {
    id: 'idea-form-validation', name: '폼 검사', ko: '브라우저의 입력 검사', cat: 'idea', lv: 2, kind: 'idea',
    easy: 'required, type, pattern 같은 속성만 적어도 브라우저가 보내기 전에 값을 검사해요. 맞지 않으면 보내지 않고 그 칸에 안내 풍선을 띄워요.',
    pro: '검사는 보내기 단추를 누를 때 돌아요. 맨 먼저 틀린 칸으로 초점을 옮기고 안내 풍선을 띄워요. 칸마다 맞는지는 늘 계산되어 있어서, CSS 의 :invalid 와 :user-invalid, JS 의 validity 로 언제든 볼 수 있어요. 풍선의 생김새는 브라우저가 정하지만 글은 setCustomValidity() 로 바꿀 수 있어요. form 의 novalidate 나 단추의 formnovalidate 는 검사를 건너뛰고, disabled 나 readonly 인 칸은 검사하지 않아요.',
    tips: ['setCustomValidity() 로 글을 넣은 칸은 계속 틀린 칸으로 남아요. 맞으면 빈 글로 다시 불러 지워요.', 'JS 의 form.submit() 은 검사를 건너뛰어요. 검사까지 하려면 requestSubmit() 을 불러요.', 'checkValidity() 는 맞는지만 알려 주고, reportValidity() 는 안내 풍선까지 띄워요.'],
    code: `<form action="#">
  <label>
    도시 (두 글자 이상)
    <input name="city" required minlength="2">
  </label>
  <label>
    인원 (1~5명)
    <input type="number" name="count" min="1" max="5">
  </label>
  <label>
    이메일
    <input type="email" name="mail">
  </label>
  <button>신청</button>
  <button formnovalidate>임시 저장</button>
</form>`,
    css: `label { display: block; }
input:user-invalid { outline: 2px solid #b3400a; }`,
    attrs: [['required', '비워 두면 안 돼요'], ['type', 'email, url, number 는 꼴도 검사해요', 'email · url · number'], ['pattern', '정규식으로 적은 꼴과 맞아야 해요', '[0-9]{5}'], ['min · max · step', '숫자와 날짜의 범위와 간격', '1 · 5'], ['minlength · maxlength', '글자 수의 범위', '2 · 20'], ['novalidate · formnovalidate', '검사를 건너뛰어요 (form 과 단추)']],
    see: ['attr-required', 'attr-pattern', 'attr-novalidate', 'css:user-invalid', 'js:event-invalid', 'form', 'idea-form-errors'],
    kw: '유효성 검사 폼 검증 validation 입력값 검사 필수 입력 오류메시지 안내 풍선 checkValidity reportValidity setCustomValidity validity',
    mdn: 'Web/HTML/Constraint_validation',
  },
  {
    id: 'idea-seo', name: '검색 엔진 최적화', ko: '검색에 잘 나오게 하기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '검색 엔진이 페이지를 잘 알아보고 찾는 사람에게 보여 주게 다듬는 일이에요. 줄여서 SEO 라고 하고, 좋은 제목과 뜻에 맞는 태그가 바탕이에요.',
    pro: '검색 엔진의 로봇(크롤러)은 페이지를 받아 HTML 을 읽어요. title, h1, 본문 글, 그림의 alt, 링크의 글이 무엇에 관한 페이지인지 알려 줘요. 같은 내용이 여러 주소에 있으면 <link rel="canonical"> 로 대표 주소를 알리고, 검색에 싣지 않을 페이지에는 <meta name="robots" content="noindex"> 를 적어요. 로봇은 href 가 있는 a 를 따라가요. JS 로만 그리는 내용은 늦게 읽히거나 빠지기도 해요.',
    tips: ['링크 글은 ‘여기’ 대신 갈 곳을 알려 주는 말로 적어요. 검색 엔진도 링크 글을 읽어요.', 'robots.txt 로 막은 페이지는 noindex 를 읽지 못해요. 검색에서 빼려면 막지 말고 noindex 를 적어요.', '숨긴 글에 낱말을 잔뜩 넣는 꼼수는 오히려 검색에서 밀려날 수 있어요.'],
    code: `<head>
  <title>제주 여행 - 나의 여행 기록</title>
  <meta
    name="description"
    content="비 오는 제주에서 사흘을 보낸 기록이에요.">
  <link rel="canonical" href="https://example.com/trips/jeju">
</head>
<body>
  <h1>제주 여행</h1>
  <p>다음 여행은 <a href="/trips/gangneung">강릉 여행 기록</a>에서 이어져요.</p>
</body>`,
    see: ['title', 'meta-description', 'meta-og', 'attr-microdata', 'idea-semantic', 'attr-rel', 'link-canonical', 'meta-robots'],
    kw: 'SEO 검색 노출 검색 순위 크롤러 크롤링 색인 인덱싱 canonical 캐노니컬 noindex robots robots.txt 사이트맵 sitemap',
    mdn: 'Glossary/SEO',
  },
  {
    id: 'idea-responsive-images', name: '반응형 그림', ko: '화면에 맞는 그림 고르기', cat: 'idea', lv: 3, kind: 'idea',
    easy: '휴대폰부터 넓은 PC 까지 화면에 맞는 그림을 보여 주는 방법이에요. 칸에 맞춰 줄어들게 하고, 필요한 크기의 파일만 받게 해요.',
    pro: '풀 문제가 무엇인지부터 나눠요. 같은 그림의 크기만 다르면 img 의 srcset 과 sizes 로 브라우저가 고르게 해요. 화면마다 다르게 자른 그림을 보여 주려면 picture 의 source 에 media 를 적어요. AVIF 같은 새 꼴은 source 의 type 으로 먼저 내밀어요. 어느 경우든 img 에 width 와 height 를 적고 CSS 로 max-width: 100% 와 height: auto 를 주면, 비율을 지키며 줄고 그림이 오기 전에도 자리가 잡혀요.',
    tips: ['아이콘처럼 단순한 그림은 SVG 한 장이면 돼요. 어느 크기에서나 또렷해요.', 'CSS 배경 그림에는 srcset 을 쓸 수 없어요. image-set() 이나 @media 로 골라요.', '개발자 도구의 네트워크 탭에서 실제로 받은 파일을 확인해요. 화면 너비를 바꿔 가며 봐요.'],
    code: pictures,
    view: pictures.replace('night.svg', PIC2).replace(/mountain\.svg/g, PIC),
    css: `img {
  max-width: 100%;
  height: auto;
}
.narrow {
  width: 90px;
  border: 1px dashed #3451c6;
}`,
    attrs: [['srcset · sizes', '크기만 다른 같은 그림 후보와 표시 너비', 'a.png 480w, b.png 960w'], ['media', 'picture 안의 source 를 쓸 화면 조건', '(max-width: 400px)'], ['type', '그림 파일의 꼴. 못 쓰는 꼴은 건너뛰어요', 'image/avif · image/webp'], ['width · height', '그림의 본래 크기. 비율을 미리 알려요', '160 · 100'], ['loading', '화면 가까이 올 때 받아요', 'lazy']],
    see: ['picture', 'attr-srcset', 'attr-width-height', 'attr-loading', 'css:fn-image-set', 'css:idea-responsive', 'idea-image-formats'],
    kw: '반응형 이미지 responsive images 레티나 고해상도 아트 디렉션 art direction webp avif 이미지 최적화 그림 크기 줄이기',
    mdn: 'Learn/HTML/Multimedia_and_embedding/Responsive_images',
  },
  {
    id: 'idea-web-components', name: '웹 컴포넌트', ko: '직접 만드는 태그', cat: 'idea', lv: 3, kind: 'idea',
    easy: '<weather-card> 처럼 이름에 하이픈이 든 태그를 직접 만들어 쓰는 기술이에요. 안쪽 구조와 꾸밈을 감싸 두어서 바깥과 섞이지 않아요.',
    pro: '세 가지를 함께 써요. customElements.define() 으로 태그 이름과 동작을 잇는 사용자 정의 요소, 안쪽을 바깥 CSS 와 querySelector 에서 떼어 두는 그림자 DOM, 틀을 적는 template 과 쓰는 쪽의 내용을 받는 slot 이에요. 그림자 DOM 은 JS 의 attachShadow() 나 HTML 의 <template shadowrootmode="open"> 으로 만들어요. color 처럼 물려받는 CSS 속성과 CSS 변수는 안쪽까지 물려 가요.',
    tips: ['태그 이름에는 하이픈을 꼭 넣고 소문자로 지어요. 하이픈이 없으면 define() 이 오류를 내요.', '<weather-card /> 처럼 적어도 닫히지 않아요. 늘 닫는 태그를 적어요.', 'label 의 for 나 aria-labelledby 는 그림자 DOM 의 안과 밖을 넘어 이어지지 않아요.'],
    code: `<weather-card>
  <template shadowrootmode="open">
    <style>p { background: #dbe1ff; }</style>
    <p>오늘의 날씨: <slot>맑음</slot></p>
  </template>
  비
</weather-card>
<p>카드 밖의 문단에는 카드 안의 꾸밈이 닿지 않아요.</p>
<script>
  class WeatherCard extends HTMLElement {}
  customElements.define('weather-card', WeatherCard);
</script>`,
    css: `p { border-left: 4px solid #b3400a; }`,
    see: ['template', 'slot', 'attr-part', 'attr-slot', 'js:custom-elements', 'js:shadow-dom'],
    kw: '웹 컴포넌트 web components 커스텀 엘리먼트 custom elements 사용자 정의 태그 shadow dom 섀도 돔 그림자 돔 캡슐화 재사용 declarative shadow dom',
    mdn: 'Web/API/Web_components',
  },
  {
    id: 'idea-validator', name: 'HTML 문법 검사기', ko: '문법 검사기', cat: 'idea', lv: 2, kind: 'idea',
    easy: 'HTML 이 표준 문법에 맞게 쓰였는지 검사해 주는 도구예요. 브라우저는 틀린 곳도 알아서 고쳐 그려서, 눈으로는 실수를 찾기 어려워요.',
    pro: 'W3C 의 Nu HTML 검사기가 대표적이에요. 주소나 파일, 붙여 넣은 글을 검사해요. 엇갈린 닫는 태그, 넣을 수 없는 곳의 요소, 겹친 id, alt 가 없는 img, 없어진 태그와 속성을 줄 번호와 함께 알려 줘요. 오류(Error)는 표준에 어긋난 것이고, 경고(Warning)는 고치면 좋은 것이에요. 문법만 보는 도구라서, 화면 낭독기로 쓰기 편한지나 보기 좋은지는 따로 살펴야 해요.',
    tips: ['주소로 검사하면 JS 가 나중에 만든 HTML 은 빠져요. 개발자 도구에서 복사해 붙여 넣어 검사해요.', '오류가 많으면 맨 위부터 고쳐요. 앞의 실수 하나가 뒤에 오류를 줄줄이 만들기도 해요.', 'Node.js 가 있으면 터미널에서 npx vnu-jar index.html 로 같은 검사기를 내 컴퓨터에서 돌려요. 파일을 밖으로 보내지 않아요.'],
    code: mistakes,
    view: mistakes.replace('mountain.svg', PIC),
    see: ['idea-dom', 'idea-nesting', 'attr-id', 'attr-alt', 'idea-old-tags', 'idea-a11y'],
    kw: '밸리데이터 validator 유효성 검사 마크업 검사 W3C 검사기 Nu Html Checker 린트 lint 오류 찾기 표준 검사 html 검사',
    mdn: 'Learn/HTML/Introduction_to_HTML/Debugging_HTML',
  },
] satisfies HtmlEntry[]

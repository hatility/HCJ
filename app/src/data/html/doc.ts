// 문서 뼈대와 구역 나누기
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'doctype', name: '<!doctype html>', ko: '문서형 선언', cat: 'doc', lv: 1, kind: 'idea',
    easy: '이 파일이 요즘 HTML 문서라고 브라우저에 알리는 첫 줄이에요. 모든 HTML 파일의 맨 위에 한 번 적어요.',
    pro: '태그가 아니라 문서의 종류를 밝히는 선언이에요. 없으면 브라우저가 옛 페이지를 흉내 내는 쿼크 모드로 그려서 퍼센트 높이, 표 안의 글자 크기 같은 계산이 표준과 달라져요. 대소문자는 가리지 않아요. HTML 4 와 XHTML 시절의 긴 선언 대신 이 한 줄이면 돼요. 쿼크 모드인지는 document.compatMode 가 BackCompat 인지로 알 수 있어요.',
    tips: ['맨 첫 줄에 둬요. 앞에 올 수 있는 것은 빈 줄과 주석뿐이에요.', '빠져도 화면은 나오지만 CSS 가 뜻밖에 다르게 보일 수 있어요.'],
    code: `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="utf-8">
    <title>나의 여행 기록</title>
  </head>
  <body>
    <h1>나의 여행 기록</h1>
    <p>다녀온 도시와 그날의 날씨를 적어요.</p>
  </body>
</html>`,
    see: ['html', 'head', 'body', 'idea-head-body', 'js:document', 'idea-quirks-mode', 'meta-x-ua-compatible'],
    kw: '독타입 DOCTYPE 문서 형식 html5 표준 모드 쿼크 모드 quirks',
    mdn: 'Glossary/Doctype',
  },
  {
    id: 'html', name: '<html>', ko: '문서 전체 틀', cat: 'doc', lv: 1, kind: 'el', box: 'block', nosee: true,
    easy: 'HTML 문서 전체를 감싸는 가장 바깥 요소예요. 안에는 head 와 body 를 하나씩 넣어요.',
    pro: '문서의 뿌리(루트) 요소라서 CSS 의 :root 가 이 요소를 골라요. lang 에 문서의 언어를 적으면 화면 낭독기가 알맞은 발음으로 읽고, 번역 제안과 hyphens 의 낱말 나누기, 글꼴 고르기에도 쓰여요. 여는 태그와 닫는 태그를 빼도 브라우저가 만들어 주지만, lang 을 적으려면 여는 태그가 있어야 해요.',
    tips: ['lang="ko" 를 꼭 적어요. 빠지면 화면 낭독기가 한국어를 다른 언어처럼 읽을 수 있어요.', 'html 바로 안에는 head 와 body 만 둬요.'],
    code: `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="utf-8">
    <title>나의 여행 기록</title>
  </head>
  <body>
    <p>어서 오세요.</p>
  </body>
</html>`,
    attrs: [['lang', '문서의 언어', 'ko · en · ja'], ['dir', '글을 쓰는 방향', 'ltr · rtl · auto']],
    child: ['head', 'body'],
    see: ['doctype', 'head', 'body', 'attr-lang', 'css:root'],
    kw: '루트 최상위 html 태그 언어 설정 한국어 설정',
  },
  {
    id: 'head', name: '<head>', ko: '문서 머리', cat: 'doc', lv: 1, kind: 'el', box: 'hidden', nosee: true,
    easy: '페이지에 대한 정보를 담는 곳이에요. 탭에 뜨는 제목, 글자 방식, 불러올 CSS 처럼 본문에는 안 보이는 것을 넣어요.',
    pro: '안에는 title, meta, link, style, script, base 같은 메타데이터 요소만 들어가요. title 은 꼭 하나 있어야 하고 base 는 하나까지예요. 화면에 보이는 요소를 적으면 브라우저가 거기서 head 를 닫고 그 요소부터 body 에 넣어요. 여는 태그와 닫는 태그는 빼도 브라우저가 만들어 줘요.',
    tips: ['p 나 div 를 head 에 넣지 않아요. 그 자리에서 head 가 닫히고 body 로 옮겨져요.', '화면 위쪽의 머리 영역은 head 가 아니라 header 로 만들어요.', 'meta charset 은 head 의 맨 앞에 둬요.'],
    code: `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>제주 여행 - 나의 여행 기록</title>
  <link rel="icon" href="weather.svg">
  <style>body { background: #f4f8ff; }</style>
</head>`,
    parent: ['html'], child: ['title', 'meta', 'link', 'style'],
    see: ['title', 'meta', 'link', 'body', 'idea-head-body', 'header', 'idea-head-order'],
    kw: '헤드 머리말 메타데이터 문서 정보 페이지 설정',
  },
  {
    id: 'title', name: '<title>', ko: '탭에 뜨는 제목', cat: 'doc', lv: 1, kind: 'el', box: 'hidden', nosee: true,
    easy: '브라우저 탭과 즐겨찾기에 뜨는 페이지 제목이에요. 검색 결과에도 대개 이 글이 제목으로 나와요.',
    pro: 'head 안에 하나만 두고 글자만 적어요. 안에 태그를 적어도 꾸밈이 되지 않고 글자 그대로 보여요. 화면 낭독기는 페이지를 열면 이 제목부터 읽어 줘요. 페이지마다 내용이 드러나게 다르게 짓고, 그 페이지만의 이름을 앞에 두면 탭이 많을 때 알아보기 쉬워요. JS 에서는 document.title 로 읽고 바꿔요.',
    tips: ['모든 페이지에 같은 제목을 달지 않아요. 탭과 검색 결과에서 구별이 안 돼요.', '화면에 보이는 큰 제목은 title 이 아니라 h1 이에요.', '너무 길면 탭과 검색 결과에서 잘려요.'],
    code: `<head>
  <title>제주 여행 - 나의 여행 기록</title>
</head>`,
    parent: ['head'],
    see: ['head', 'h1', 'meta', 'js:document', 'js:document-title', 'make-about-page'],
    kw: '타이틀 탭 이름 페이지 이름 문서 제목 검색결과제목',
  },
  {
    id: 'meta', name: '<meta>', ko: '문서 정보', cat: 'doc', lv: 1, kind: 'el', box: 'hidden', void: true, nosee: true,
    easy: '화면에는 안 보이지만 브라우저와 검색 사이트에 페이지 정보를 알려 줘요. 글자가 깨지지 않게 하고, 휴대폰에서 알맞은 크기로 보이게 해요.',
    pro: 'charset 은 문서 맨 앞 1024바이트 안에 있어야 해요. name 과 content 를 짝으로 설명, 뷰포트, 테마 색을 적어요. property 로 시작하는 것은 공유할 때 보이는 오픈 그래프 정보예요.',
    tips: ['<meta charset="utf-8"> 은 head 의 맨 처음에 둬요.', 'viewport 를 빼면 휴대폰에서 PC 화면을 줄여 놓은 것처럼 보여요.'],
    code: `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="다섯 도시의 오늘 날씨를 알려 줘요">`,
    attrs: [['charset', '글자를 적는 방식', 'utf-8'], ['name', '정보의 종류', 'viewport · description · theme-color'], ['content', '정보의 내용'], ['property', '공유 미리보기 정보', 'og:title · og:image']],
    parent: ['head'],
    see: ['head', 'title', 'link', 'idea-theme-color', 'meta-generator'],
    kw: '메타 뷰포트 인코딩 한글 깨짐 오픈그래프',
  },
  {
    id: 'link', name: '<link>', ko: '바깥 파일 잇기', cat: 'doc', lv: 1, kind: 'el', box: 'hidden', void: true, nosee: true,
    easy: '바깥의 CSS 파일이나 탭에 뜨는 작은 아이콘을 이 페이지에 이어 줘요. 무엇을 잇는지는 rel 에, 파일 주소는 href 에 적어요.',
    pro: 'rel 값에 따라 하는 일이 달라요. stylesheet 는 CSS 를 불러오는데, 다 받을 때까지 화면 그리기를 미뤄요. media 가 지금 환경과 맞지 않는 CSS 는 적용하지 않아요. icon 은 탭 아이콘이고, preload 는 곧 쓸 파일을 미리 받아 둬요(as 로 종류를 꼭 적어요). preconnect 는 다른 서버와 미리 연결해 둬요. stylesheet, preload 처럼 몇몇 rel 만 body 에 둘 수 있어요.',
    tips: ['누르는 링크는 link 가 아니라 a 예요. link 는 화면에 보이지 않아요.', 'rel="stylesheet" 가 빠지면 CSS 로 쓰지 않아요.', '파일 주소가 틀려도 화면에는 아무 알림이 없어요. 꾸밈이 안 먹으면 주소부터 살펴요.'],
    code: `<head>
  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="print.css" media="print">
  <link rel="icon" href="weather.svg" type="image/svg+xml">
</head>`,
    attrs: [['rel', '무엇을 잇는지', 'stylesheet · icon · preload · preconnect'], ['href', '이을 파일의 주소'], ['media', '이 조건일 때만 써요', 'print · (max-width: 600px)'], ['as', 'preload 로 받을 파일의 종류', 'style · script · font · image'], ['type', '파일의 종류', 'text/css · image/svg+xml'], ['crossorigin', '다른 서버의 파일을 받는 방식', 'anonymous · use-credentials']],
    parent: ['head'],
    see: ['style', 'head', 'a', 'attr-rel', 'css:at-import', 'idea-manifest', 'link-stylesheet'],
    kw: '스타일시트 외부 css 연결 css 파일 불러오기 파비콘 favicon 아이콘 프리로드',
  },
  {
    id: 'style', name: '<style>', ko: 'CSS 적는 곳', cat: 'doc', lv: 1, kind: 'el', box: 'hidden', nosee: true,
    easy: 'CSS 를 HTML 파일 안에 바로 적는 곳이에요. 보통 head 에 두고, 안의 규칙이 페이지 전체에 적용돼요.',
    pro: '안의 글은 HTML 이 아니라 CSS 로 읽어요. media 를 적으면 그 조건에서만 적용돼요. 명시도가 같으면 나중에 나온 규칙이 이기므로, link 로 부른 CSS 와 style 의 순서가 결과를 바꿀 수 있어요. type="text/css" 는 이제 적지 않아도 돼요. 여러 페이지가 같이 쓰는 CSS 는 파일로 빼서 link 로 부르는 것이 좋아요.',
    tips: ['style 안에서는 /* */ 로 주석을 달아요. <!-- --> 로 감싸도 규칙이 그대로 적용돼요.', '페이지가 여럿이면 CSS 파일로 빼요. 고칠 때 한 곳만 고치면 돼요.', 'style 요소와 style 속성은 달라요. 속성은 그 요소 하나에만 적용돼요.'],
    code: `<head>
  <style>
    h1 { color: #3451c6; }
    .temp { font-weight: bold; }
  </style>
</head>
<body>
  <h1>오늘의 날씨</h1>
  <p>서울은 맑음, <span class="temp">18도</span></p>
</body>`,
    attrs: [['media', '이 조건일 때만 적용해요', 'print · (max-width: 600px)'], ['nonce', '보안 정책(CSP)이 허락한 표시']],
    parent: ['head'],
    see: ['link', 'attr-style', 'head', 'css:idea-ways', 'css:idea-cascade', 'svg-style'],
    kw: '스타일 태그 내부 스타일시트 css 넣기 임베디드 css',
  },
  {
    id: 'base', name: '<base>', ko: '기준 주소', cat: 'doc', lv: 3, kind: 'el', box: 'hidden', void: true, nosee: true,
    easy: '페이지 안의 짧은 주소들이 어디를 기준으로 할지 정해요. 링크가 기본으로 열릴 곳도 정할 수 있어요.',
    pro: '문서에 하나만 두고, href 가 있는 base 가 여럿이면 첫 번째만 써요. href 를 가진 base 는 주소를 쓰는 다른 요소보다 앞에 둬야 해요. a, img, link, script, form 의 짧은 주소가 모두 이 주소를 기준으로 풀려요. href="#menu" 같은 쪽 안 링크도 base 를 기준으로 풀려서 다른 페이지로 가 버릴 수 있어요.',
    tips: ['#으로 시작하는 링크도 base 주소를 따라가요. 쪽 안 이동이 깨지기 쉬워요.', 'head 의 앞쪽, 주소를 쓰는 다른 요소보다 먼저 둬요.', '쓸 일이 드물어요. 주소를 / 로 시작하게 적는 편이 덜 헷갈려요.'],
    code: `<head>
  <base href="/trips/" target="_blank">
</head>
<body>
  <p>base 를 기준으로 풀면 두 링크는 여기로 가요.</p>
  <p><a href="jeju.html">제주 여행</a></p>
  <p><a href="#top">맨 위로</a></p>
  <script>
    for (const link of document.links) {
      link.after(\`: \${link.href}\`);
    }
  </script>
</body>`,
    attrs: [['href', '짧은 주소의 기준이 될 주소', '/trips/ · https://…'], ['target', '링크가 기본으로 열릴 곳', '_self · _blank']],
    parent: ['head'],
    see: ['a', 'link', 'attr-href', 'attr-target', 'js:url'],
    kw: '베이스 기본 경로 상대 경로 상대 주소 절대 경로 기준 url',
  },
  {
    id: 'body', name: '<body>', ko: '문서 본문', cat: 'doc', lv: 1, kind: 'el', box: 'block',
    easy: '화면에 보이는 내용을 모두 담는 곳이에요. 제목, 글, 그림, 단추는 다 body 안에 적어요.',
    pro: '문서에 하나만 있어요. 브라우저 기본 CSS 가 margin: 8px 을 줘서 내용이 화면 가장자리에서 조금 떨어져요. 여는 태그와 닫는 태그를 빼도 브라우저가 만들어 줘요. onload 처럼 body 에 적는 몇몇 이벤트 속성은 실제로는 window 의 이벤트예요. JS 에서는 document.body 로 바로 닿아요.',
    tips: ['화면 가장자리의 빈틈은 body 의 기본 margin 이에요. CSS 로 margin: 0 을 주면 없어져요.', 'bgcolor 같은 꾸밈 속성은 이제 쓰지 않아요. CSS 로 꾸며요.'],
    code: `<body>
  <h1>나의 여행 기록</h1>
  <p>다녀온 도시와 그날의 날씨를 적어요.</p>
</body>`,
    parent: ['html'], child: ['header', 'main', 'footer', 'div'], role: '없음',
    see: ['html', 'head', 'main', 'idea-head-body', 'css:margin', 'js:event-load'],
    kw: '바디 본문 화면 내용 몸통 페이지 내용',
  },
  {
    id: 'comment', name: '<!-- -->', ko: '주석', cat: 'doc', lv: 1, kind: 'idea',
    easy: '<!-- 와 --> 사이에 적은 글은 화면에 나오지 않아요. 코드에 메모를 남기거나 잠깐 안 보이게 할 부분을 막아 둘 때 써요.',
    pro: '화면에 그려지지 않을 뿐 받은 HTML 에 그대로 들어 있어서 누구나 소스 보기로 읽을 수 있어요. 처음 나오는 --> 에서 끝나므로 주석 안에 주석을 넣을 수 없어요. 지금 HTML 표준은 주석 안의 -- 를 막지 않지만 옛 규칙과 XHTML 에서는 오류이고, --!> 도 주석을 끝내요. 그래서 주석 안에는 -- 를 쓰지 않는 것이 안전해요. DOM 에는 주석 노드로 남아요.',
    tips: ['비밀번호나 내부 주소를 주석에 적지 않아요. 소스 보기로 다 보여요.', 'style 과 script 안에서는 그 언어의 주석(/* */, //)을 써요.', '편집기에서 Ctrl + / (맥은 Cmd + /)를 누르면 주석으로 바꾸고 되돌려요.'],
    code: `<!-- 가 본 차례대로 적어요 -->
<h2>가 본 도시</h2>
<p>서울</p>
<!-- <p>부산</p> 사진을 고르는 중이라 잠시 숨겨요 -->
<p>제주</p>`,
    see: ['idea-tag', 'doctype', 'css:idea-comment', 'js:comment', 'old-conditional-comment'],
    kw: '코멘트 comment 메모 숨기기 주석 처리 주석 달기',
  },
  {
    id: 'header', name: '<header>', ko: '머리 영역', cat: 'section', lv: 1, kind: 'el', box: 'block',
    easy: '페이지나 글의 머리 부분이에요. 사이트 이름과 로고, 메뉴처럼 맨 위에 오는 것을 묶어요.',
    pro: '가장 가까운 article, section 같은 구역이나 페이지 전체의 머리말이에요. 페이지 전체의 header 는 화면 낭독기에서 배너 랜드마크(banner)가 되어 바로 건너갈 수 있어요. article, section 같은 구역이나 main 안의 header 는 그 부분의 머리말일 뿐 랜드마크는 아니에요. 안에 header 나 footer 를 넣을 수 없어요.',
    tips: ['head 와 헷갈리지 않아요. header 는 화면에 보이는 머리 영역이에요.', '한 페이지에 여러 번 써도 돼요. 글마다 머리말을 둘 수 있어요.', '제목 하나뿐이면 header 로 감싸지 않고 h1 만 써도 돼요.'],
    code: `<header>
  <h1>나의 여행 기록</h1>
  <nav>
    <a href="/trips">여행 목록</a>
    <a href="/weather">오늘의 날씨</a>
  </nav>
</header>`,
    parent: ['body', 'main', 'article', 'section'], child: ['h1', 'nav', 'hgroup', 'search'],
    role: 'banner (article · aside · main · nav · section 밖에 있을 때만)',
    see: ['footer', 'nav', 'main', 'h1', 'head', 'idea-semantic', 'make-travel-blog'],
    kw: '헤더 머리말 상단 로고 머리글 배너 상단 메뉴',
  },
  {
    id: 'nav', name: '<nav>', ko: '이동 메뉴', cat: 'section', lv: 1, kind: 'el', box: 'block',
    easy: '다른 페이지나 이 페이지의 다른 곳으로 가는 주요 링크를 묶어요. 사이트 맨 위의 메뉴가 대표적이에요.',
    pro: '화면 낭독기에서 내비게이션 랜드마크(navigation)가 되어 메뉴로 바로 건너갈 수 있어요. 링크 묶음마다 쓰지 말고 주요한 이동 메뉴에만 써요. 한 페이지에 nav 가 여럿이면 aria-label 로 ‘주 메뉴’, ‘쪽 번호’ 처럼 이름을 붙여 구별해요. 링크를 ul 과 li 로 적으면 화면 낭독기가 몇 개인지 함께 알려 줘요.',
    tips: ['푸터의 작은 링크까지 모두 nav 로 감쌀 필요는 없어요.', 'nav 가 둘 이상이면 aria-label 로 이름을 달아요.'],
    code: `<nav aria-label="주 메뉴">
  <ul>
    <li><a href="/trips">여행 목록</a></li>
    <li><a href="/weather">오늘의 날씨</a></li>
    <li><a href="/packing">준비물</a></li>
  </ul>
</nav>`,
    attrs: [['aria-label', '메뉴의 이름 (nav 가 여럿일 때)', '주 메뉴 · 쪽 번호']],
    parent: ['header', 'body', 'aside', 'footer'], child: ['ul', 'ol', 'a'], role: 'navigation',
    see: ['a', 'ul', 'header', 'menu', 'attr-aria', 'css:list-style', 'make-nav', 'role-navigation'],
    kw: '내비게이션 네비게이션 네비 메뉴바 메뉴 바 gnb 탐색 링크 모음',
  },
  {
    id: 'main', name: '<main>', ko: '중심 내용', cat: 'section', lv: 1, kind: 'el', box: 'block',
    easy: '페이지의 중심 내용을 감싸요. 머리 영역, 메뉴, 꼬리 영역처럼 여러 페이지에 되풀이되는 부분은 빼고 그 페이지만의 내용을 넣어요.',
    pro: '화면 낭독기에서 메인 랜드마크(main)가 되어 본문으로 바로 건너갈 수 있어요. 보이는 main 은 한 문서에 하나만 둘 수 있고, 더 두려면 나머지에 hidden 을 붙여요. 조상은 html, body, div, 이름 없는 form, 사용자 정의 요소만 될 수 있어서 header, nav, article, section 안에 넣지 않아요. ‘본문 바로 가기’ 링크의 목적지로 자주 써요.',
    tips: ['한 페이지에 보이는 main 은 하나만 둬요.', 'header, footer, section 안에 넣지 않아요. 보통 body 바로 아래에 둬요.', '맨 앞에 ‘본문 바로 가기’ 링크를 두면 키보드 사용자가 메뉴를 건너뛸 수 있어요.'],
    code: `<header>나의 여행 기록</header>
<main>
  <h1>제주 여행</h1>
  <p>사흘 내내 비가 와서 우산을 꼭 챙겼어요.</p>
</main>
<footer>© 2026 나의 여행 기록</footer>`,
    parent: ['body', 'div'], child: ['h1', 'section', 'article', 'p'], role: 'main',
    see: ['header', 'footer', 'section', 'article', 'idea-semantic', 'idea-a11y', 'make-404', 'make-shop-page'],
    kw: '메인 본문 콘텐츠 핵심 내용 랜드마크 본문 바로가기 skip link',
  },
  {
    id: 'section', name: '<section>', ko: '주제 구역', cat: 'section', lv: 1, kind: 'el', box: 'block',
    easy: '한 가지 주제로 묶이는 구역이에요. 보통 맨 앞에 그 구역의 제목을 달아요.',
    pro: '목차에 한 줄로 들어갈 만한 덩어리에 써요. 꾸미거나 배치하려고 감쌀 뿐이면 div 가 맞아요. 혼자 떼어 내도 뜻이 통하는 글이면 article 이 더 맞아요. aria-label 이나 aria-labelledby 로 이름이 붙으면 화면 낭독기에서 영역 랜드마크(region)가 되고, 이름이 없으면 특별한 역할이 없어요.',
    tips: ['제목을 달 수 없는 덩어리라면 div 가 맞는지 다시 봐요.', '꾸미려고 감싸는 것이면 section 대신 div 를 써요.', '제목의 id 를 aria-labelledby 에 적으면 그 제목이 구역의 이름이 돼요.'],
    code: `<section aria-labelledby="today">
  <h2 id="today">오늘의 날씨</h2>
  <p>서울은 맑고 18도예요.</p>
</section>
<section>
  <h2>내일의 날씨</h2>
  <p>내일은 비가 와요.</p>
</section>`,
    attrs: [['aria-labelledby', '이름이 될 제목의 id', 'today'], ['aria-label', '구역의 이름']],
    parent: ['main', 'article', 'body'], child: ['h1', 'p', 'article', 'div'], role: 'region (이름이 붙었을 때만)',
    see: ['article', 'div', 'h1', 'main', 'idea-semantic', 'attr-aria', 'vs-section-div', 'make-travel-blog'],
    kw: '섹션 구역 영역 단원 챕터 묶음',
  },
  {
    id: 'article', name: '<article>', ko: '독립된 글', cat: 'section', lv: 2, kind: 'el', box: 'block',
    easy: '그것만 떼어 내도 뜻이 통하는 한 편의 글이에요. 블로그 글, 뉴스 기사, 댓글, 상품 카드에 써요.',
    pro: '다른 곳에 옮겨 실어도 뜻이 온전한지가 기준이에요. 보통 제목을 두고, 글쓴이와 날짜는 안의 header 나 footer 에 적어요. article 안에 article 을 넣으면 바깥 글에 딸린 글이라는 뜻이라서, 글에 달린 댓글을 이렇게 적어요. 날짜는 time 요소에 담으면 기계도 읽을 수 있어요.',
    tips: ['카드 목록의 카드처럼 되풀이되는 덩어리 하나하나에 잘 맞아요.', '꾸밈용 묶음에는 쓰지 않아요. 그럴 때는 div 를 써요.'],
    code: `<article>
  <h2>강릉에서 본 첫눈</h2>
  <p>바닷가에 눈이 내려서 한참 걸었어요.</p>
  <footer>
    글쓴이 가람, <time datetime="2026-12-10">12월 10일</time>
  </footer>
</article>`,
    parent: ['main', 'section', 'article'], child: ['header', 'h1', 'p', 'footer'], role: 'article',
    see: ['section', 'aside', 'header', 'footer', 'time', 'idea-semantic', 'vs-article-section', 'make-card'],
    kw: '아티클 게시글 게시물 포스트 기사 블로그 글 카드 댓글',
  },
  {
    id: 'aside', name: '<aside>', ko: '곁들인 내용', cat: 'section', lv: 2, kind: 'el', box: 'block',
    easy: '본문과 관계있지만 빼도 흐름이 끊기지 않는 곁가지 내용이에요. 관련 글 목록, 알아 두기 상자, 광고 같은 것을 넣어요.',
    pro: '본문 바깥에 두면 사이드바처럼 페이지 전체에 곁들인 내용이 되고, article 안에 두면 그 글에만 딸린 덧붙임이 돼요. article 이나 section 같은 구역 밖에 둔 aside 는 화면 낭독기에서 보조 랜드마크(complementary)가 돼요. 옆에 놓이는 것은 CSS 가 정하는 일이고, aside 는 자리가 아니라 뜻을 나타내요.',
    tips: ['옆에 두고 싶다는 이유만으로 쓰지 않아요. 자리는 CSS 로 잡아요.', '꼭 읽어야 하는 내용이면 aside 가 아니라 본문에 넣어요.'],
    code: `<main>
  <h1>전주 여행</h1>
  <p>골목을 따라 하루 종일 걸었어요.</p>
  <aside>
    <h2>알아 두기</h2>
    <p>걸을 일이 많으니 물병과 모자를 챙겨요.</p>
  </aside>
</main>`,
    parent: ['body', 'main', 'article'], child: ['h1', 'p', 'nav', 'ul'],
    role: 'complementary (article · aside · nav · section 안에서는 이름이 붙었을 때만)',
    see: ['main', 'article', 'section', 'nav', 'css:float', 'css:grid-template-columns', 'make-cookie-banner'],
    kw: '어사이드 사이드바 옆 칸 곁다리 부가 정보 관련 글 팁 상자',
  },
  {
    id: 'footer', name: '<footer>', ko: '꼬리 영역', cat: 'section', lv: 1, kind: 'el', box: 'block',
    easy: '페이지나 글의 꼬리 부분이에요. 만든 곳, 연락처, 저작권처럼 맺음 정보를 넣어요.',
    pro: '가장 가까운 article, section 같은 구역이나 페이지 전체의 꼬리말이에요. 페이지 전체의 footer 는 화면 낭독기에서 콘텐츠 정보 랜드마크(contentinfo)가 돼요. 글 안의 footer 에는 글쓴이나 날짜, 관련 링크를 적어요. 꼭 맨 아래에 둘 필요는 없고, 안에 header 나 footer 를 넣을 수 없어요.',
    tips: ['연락처는 footer 안에서 address 로 감싸면 뜻이 분명해져요.', '페이지 전체의 footer 는 하나면 충분해요.'],
    code: `<footer>
  <p>여행을 다녀올 때마다 새 기록을 올려요.</p>
  <p><small>© 2026 하늘</small></p>
</footer>`,
    parent: ['body', 'main', 'article', 'section'], child: ['p', 'address', 'nav', 'small'],
    role: 'contentinfo (article · aside · main · nav · section 밖에 있을 때만)',
    see: ['header', 'address', 'small', 'main', 'idea-semantic', 'css:idea-sticky-footer', 'make-footer', 'rel-privacy-policy'],
    kw: '푸터 바닥글 하단 꼬리말 저작권 카피라이트 copyright 사업자 정보',
  },
  {
    id: 'h1', name: '<h1> ~ <h6>', ko: '제목', cat: 'section', lv: 1, kind: 'el', box: 'block',
    easy: '제목이에요. 숫자가 작을수록 큰 제목이라서 h1 이 가장 크고 h6 이 가장 작아요.',
    pro: '글자 크기가 아니라 문서의 목차를 만드는 태그예요. 화면 낭독기 사용자는 제목만 골라 듣고 건너뛰므로 단계를 건너뛰지 않는 것이 좋아요. h1 에는 페이지의 주제를 적어요.',
    tips: ['글자를 크게 하려고 쓰지 않아요. 크기는 CSS 로 정해요.', 'h2 다음에 h4 처럼 단계를 건너뛰지 않아요.', 'h1 은 한 페이지에 하나만 두는 것이 좋아요.'],
    code: `<h1>나의 여행 기록</h1>
<h2>제주 여행</h2>
<h3>첫째 날</h3>
<p>비가 와서 우산을 샀어요.</p>`,
    parent: ['header', 'main', 'section', 'article'], child: ['span', 'a', 'em'], role: 'heading',
    see: ['hgroup', 'p', 'section', 'idea-semantic', 'css:font-size', 'attr-headingoffset', 'make-club-page'],
    kw: '헤딩 머리글 큰 글씨 heading h2 h3 h4 h5 h6 소제목',
  },
  {
    id: 'hgroup', name: '<hgroup>', ko: '제목과 부제 묶음', cat: 'section', lv: 3, kind: 'el', box: 'block',
    easy: '제목 하나와 거기에 딸린 부제나 짧은 소개 글을 한데 묶어요.',
    pro: '안에는 h1~h6 가운데 하나와 그 앞뒤의 p 만 들어가요. 부제를 h2 로 적으면 목차에서 따로 한 칸이 되지만, hgroup 안의 p 로 적으면 제목에 딸린 글이 돼요. 예전 표준에서는 제목 여러 개를 묶는 요소였는데, 지금은 제목 하나와 p 를 묶는 요소로 바뀌었어요.',
    tips: ['부제를 h2 로 적지 말고 hgroup 안의 p 로 적어요.', 'hgroup 안에 제목은 하나만 둬요.'],
    code: `<hgroup>
  <h1>나의 여행 기록</h1>
  <p>다섯 도시의 날씨와 풍경</p>
</hgroup>`,
    parent: ['header', 'main', 'section', 'article'], child: ['h1', 'p'], role: 'group',
    see: ['h1', 'header', 'p', 'section'],
    kw: '부제목 부제 서브타이틀 subtitle 태그라인 슬로건 헤딩 그룹',
  },
  {
    id: 'address', name: '<address>', ko: '연락처', cat: 'section', lv: 2, kind: 'el', box: 'block',
    easy: '페이지나 글을 만든 사람에게 연락하는 방법을 적어요. 전자 우편, 전화번호, 사무실 주소 같은 것이에요.',
    pro: '가장 가까운 article 의 연락처를, 없으면 문서 전체의 연락처를 뜻해요. 그래서 연락처가 아닌 아무 우편 주소에는 쓰지 않아요. 안에 제목, section 같은 구역 요소, header, footer, address 를 넣을 수 없어요. 브라우저 기본 CSS 가 글자를 기울여요.',
    tips: ['본문에 나오는 아무 주소에나 쓰지 않아요. 연락처일 때만 써요.', '기울어진 글자가 싫으면 CSS 로 font-style: normal 을 줘요.'],
    code: `<footer>
  <address>
    글쓴이 하늘<br>
    <a href="mailto:hello@example.com">hello@example.com</a><br>
    <a href="tel:0200000000">02-0000-0000</a>
  </address>
</footer>`,
    parent: ['footer', 'article', 'body'], child: ['a', 'br', 'p'], role: 'group',
    see: ['footer', 'a', 'br', 'article', 'css:font-style', 'make-author-box'],
    kw: '어드레스 주소 이메일 전화번호 저자 정보 사업자 정보',
  },
  {
    id: 'search', name: '<search>', ko: '찾기 구역', cat: 'section', lv: 2, kind: 'el', box: 'block', since: 2023,
    easy: '찾기나 거르기에 쓰는 입력 칸과 단추를 감싸는 구역이에요. 화면 낭독기 사용자가 찾기 칸으로 바로 갈 수 있어요.',
    pro: '화면 낭독기에서 찾기 랜드마크(search)가 돼요. 예전에는 form 에 role="search" 를 붙였는데, 이제 이 요소로 감싸면 돼요. 값을 보내려면 안에 form 을 따로 둬요. 찾은 결과를 보여 주는 곳에는 쓰지 않아요.',
    tips: ['찾은 결과 목록은 search 밖에 둬요.', '안의 입력 칸에는 label 로 이름을 꼭 붙여요.', '아주 오래된 브라우저까지 챙기려면 <form role="search"> 를 써요.'],
    code: `<search>
  <form action="#">
    <label for="q">도시 찾기</label>
    <input type="search" id="q" name="q">
    <button>찾기</button>
  </form>
</search>`,
    parent: ['header', 'main', 'aside', 'nav'], child: ['form', 'label', 'input', 'button'], role: 'search',
    see: ['form', 'input-search', 'label', 'header', 'attr-role', 'make-search-form', 'rel-search', 'make-search-page'],
    kw: '서치 검색 검색창 검색 상자 찾기 칸 필터 거르기 랜드마크',
  },
  {
    id: 'div', name: '<div>', ko: '뜻 없는 묶음', cat: 'section', lv: 1, kind: 'el', box: 'block',
    easy: '아무 뜻 없이 여러 요소를 한 덩어리로 묶는 상자예요. CSS 로 꾸미거나 자리를 잡으려고 감쌀 때 써요.',
    pro: '뜻이 없는 일반 묶음이라 화면 낭독기와 검색 엔진에 아무것도 알려 주지 않아요. 그래서 header, nav, main, section, article 처럼 뜻이 맞는 요소가 있으면 그것을 먼저 쓰고, 맞는 것이 없을 때 div 를 써요. 플렉스나 그리드로 배치할 때 감싸는 상자로 가장 많이 쓰여요. dl 안에서는 dt 와 dd 한 묶음을 감쌀 수 있어요.',
    tips: ['누르는 것은 div 대신 button 으로 만들어요. div 는 키보드로 누를 수 없어요.', 'div 만 겹겹이 쌓지 말고 뜻이 있는 요소부터 골라요.'],
    code: `<div class="card">
  <h2>부산</h2>
  <p>흐림, 9도</p>
</div>`,
    css: `.card {
  width: 180px;
  padding: 4px 16px;
  border: 1px solid #d5d9e0;
  border-radius: 8px;
}`,
    parent: ['body', 'main', 'section', 'div'], child: ['div', 'p', 'h1', 'span'], role: '없음',
    see: ['span', 'section', 'idea-semantic', 'attr-class', 'css:display', 'css:flex-direction'],
    kw: '디브 디비전 division 상자 박스 컨테이너 래퍼 wrapper 감싸기 레이아웃',
  },
] satisfies HtmlEntry[]

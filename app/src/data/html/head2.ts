// 문서 뼈대: meta 와 link 를 쓰는 대표 꼴
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'meta-charset', name: '<meta charset>', ko: '글자 방식 알리기', cat: 'doc', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '이 문서의 글자를 어떤 방식으로 읽을지 브라우저에 알려요. head 의 맨 앞에 <meta charset="utf-8"> 을 두면 한글이 깨지지 않아요.',
    pro: 'charset 선언은 문서의 맨 앞 1024바이트 안에 다 들어 있어야 해요. 늦게 나오면 브라우저가 다른 방식으로 읽다가 처음부터 다시 읽기도 해요. 서버가 Content-Type 헤더에 charset 을 보내면 그쪽이 meta 보다 앞서요. 한 문서에 하나만 두고, 옛 꼴인 http-equiv="Content-Type" 선언과 함께 쓰지 않아요. 값은 utf-8 하나만 써요(대소문자는 가리지 않아요). JS 에서는 document.characterSet 으로 확인해요.',
    tips: ['meta 로 선언만 한다고 파일이 UTF-8 이 되지는 않아요. 편집기에서 파일도 UTF-8 로 저장해요.', '한글이 깨지면 meta 선언, 파일의 저장 방식, 서버의 헤더가 모두 utf-8 인지 차례로 살펴요.', 'utf8 처럼 하이픈을 빼도 브라우저는 알아듣지만, 표준대로 utf-8 로 적어요.'],
    code: `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="utf-8">
    <title>오늘의 날씨</title>
  </head>
  <body>
    <p>서울은 맑음, 18도예요.</p>
  </body>
</html>`,
    attrs: [['charset', '글자를 적는 방식', 'utf-8'], ['http-equiv="Content-Type"', '같은 일을 하는 옛 꼴. charset 과 함께 쓰지 않아요', 'text/html; charset=utf-8']],
    parent: ['head'],
    see: ['meta', 'idea-encoding', 'head', 'attr-http-equiv', 'doctype', 'attr-accept-charset'],
    kw: '캐릭터셋 charset 문자 인코딩 문자셋 utf-8 utf8 한글 깨짐 글자 깨짐 인코딩 선언',
    mdn: 'Web/HTML/Element/meta#charset',
  },
  {
    id: 'meta-viewport', name: '<meta name="viewport">', ko: '휴대폰 화면 맞추기', cat: 'doc', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '휴대폰에서 페이지를 화면 너비에 맞춰 그리게 해요. 이 줄이 없으면 휴대폰이 PC 화면을 통째로 줄여 보여 줘서 글자가 아주 작아져요.',
    pro: '이 메타가 없으면 휴대폰 브라우저는 980px 쯤의 넓은 가상 화면에 그린 뒤 줄여서 보여 줘요. width=device-width 는 그리는 너비를 기기의 CSS 픽셀 너비에 맞추고, initial-scale=1 은 처음 배율을 1로 둬요. 그래서 이 줄이 있어야 @media (max-width: 600px) 같은 조건이 휴대폰에서 맞아요. content 의 값은 쉼표로 나눠 적어요. PC 브라우저는 이 메타를 보지 않아요.',
    tips: ['maximum-scale=1 이나 user-scalable=no 로 확대를 막지 않아요. 글자를 키워 봐야 하는 사람이 못 읽어요.', '노치가 있는 화면의 끝까지 쓰려면 viewport-fit=cover 를 적고, CSS 의 env(safe-area-inset-top) 으로 여백을 줘요.', '화면 자판이 뜰 때 페이지를 줄일지는 interactive-widget 으로 정해요. 모든 브라우저가 따르지는 않아요.'],
    code: `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>오늘의 날씨</title>
  </head>
  <body>
    <h1>오늘의 날씨</h1>
    <p>휴대폰에서 열어도 글자가 알맞은 크기로 보여요.</p>
  </body>
</html>`,
    attrs: [['content', '아래 값들을 쉼표로 나눠 적어요', 'width=device-width, initial-scale=1'], ['width', '페이지를 그릴 너비', 'device-width'], ['initial-scale', '처음 열 때의 배율', '1'], ['viewport-fit', '노치 둘레까지 화면을 쓸지', 'auto · contain · cover'], ['interactive-widget', '화면 자판이 뜰 때 크기를 바꾸는 방식', 'resizes-visual · resizes-content'], ['user-scalable', 'no 로 확대를 막을 수 있지만 쓰지 않아요', 'yes · no']],
    parent: ['head'],
    see: ['meta', 'head', 'css:idea-responsive', 'css:at-media', 'css:fn-env', 'css:unit-dvh', 'meta-viewport-options'],
    kw: '뷰포트 반응형 모바일 최적화 모바일 화면 글자가 작게 보임 device-width 확대 축소 핀치 줌 노치 safe area 휴대폰 휴대폰화면에맞게',
    mdn: 'Web/HTML/Viewport_meta_tag',
  },
  {
    id: 'meta-description', name: '<meta name="description">', ko: '페이지 요약 글', cat: 'doc', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '이 페이지가 무엇에 관한 것인지 한두 문장으로 요약해 적어요. 화면에는 보이지 않고, 검색 결과에서 제목 아래 설명으로 쓰이기도 해요.',
    pro: 'content 에 적은 글을 검색 엔진이 결과의 설명으로 쓰기도 하지만 늘 그렇지는 않아요. 찾은 말과 더 잘 맞는 문장이 본문에 있으면 그것을 대신 보여 줘요. 공유 미리보기는 og:description 이 없을 때 이 글을 쓰는 곳이 많아요. 한 페이지에 하나만 두고 글자만 적어요. 태그를 적어도 꾸밈이 되지 않아요.',
    tips: ['페이지마다 그 내용에 맞게 다르게 적어요. 같은 설명이 되풀이되면 검색 결과에서 구별이 안 돼요.', '너무 길면 검색 결과에서 잘려요. 중요한 말을 앞에 둬요.', 'keywords 메타는 요즘 검색 엔진이 거의 보지 않아요.'],
    code: `<head>
  <title>제주 여행 - 나의 여행 기록</title>
  <meta
    name="description"
    content="사흘 내내 비가 온 제주 여행 기록이에요. 준비물도 적었어요.">
</head>
<body>
  <h1>제주 여행</h1>
  <p>요약 글은 화면에 보이지 않아요.</p>
</body>`,
    attrs: [['name', 'description 으로 적어요', 'description'], ['content', '페이지를 요약한 한두 문장']],
    parent: ['head'],
    see: ['meta', 'title', 'meta-og', 'idea-seo', 'head', 'meta-keywords'],
    kw: '메타 디스크립션 설명 문구 검색 결과 설명 스니펫 snippet 검색 엔진 최적화 SEO 키워드 메타 keywords',
    mdn: 'Web/HTML/Element/meta/name#description',
  },
  {
    id: 'meta-og', name: '<meta property="og:…">', ko: '공유 미리보기', cat: 'doc', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '메신저나 SNS 에 링크를 붙였을 때 보이는 제목, 설명, 그림을 정해요. og: 로 시작하는 meta 태그로 적어요.',
    pro: '오픈 그래프(Open Graph)라는 규칙이에요. name 이 아니라 property 에 og:title 같은 이름을 적고, 값은 content 에 적어요. og:title, og:type, og:image, og:url 이 기본이고 og:description 과 og:site_name 을 자주 더해요. 미리보기를 만드는 프로그램은 대개 JS 를 돌리지 않아서, 이 태그는 서버가 보낸 HTML 에 처음부터 있어야 해요. og:image 와 og:url 은 https:// 로 시작하는 절대 주소로 적어요.',
    tips: ['미리보기는 공유 서비스가 저장해 둬요. 태그를 고쳐도 한동안 옛 미리보기가 보이기도 해요.', 'og:image:alt 로 그림 설명을, og:image:width 와 og:image:height 로 크기를 함께 알려 주면 좋아요.', 'og:locale 은 ko_KR 처럼 밑줄로 적어요. lang 에 쓰는 ko-KR 과 꼴이 달라요.'],
    code: `<head>
  <meta property="og:type" content="article">
  <meta property="og:title" content="제주 여행 - 나의 여행 기록">
  <meta property="og:description" content="사흘 내내 비가 온 제주 이야기">
  <meta property="og:image" content="https://example.com/img/jeju.png">
  <meta property="og:image:alt" content="비구름에 덮인 한라산">
  <meta property="og:url" content="https://example.com/trips/jeju">
  <meta property="og:locale" content="ko_KR">
</head>`,
    attrs: [['og:title', '미리보기의 제목'], ['og:description', '제목 아래의 짧은 설명'], ['og:image', '미리보기 그림의 절대 주소', 'https://example.com/jeju.png'], ['og:url', '이 페이지의 대표 주소'], ['og:type', '내용의 종류', 'website · article'], ['og:site_name', '사이트 이름', '나의 여행 기록']],
    parent: ['head'],
    see: ['meta', 'meta-description', 'title', 'idea-seo', 'idea-url-path', 'meta-og-image', 'meta-og-type', 'meta-twitter-card'],
    kw: '오픈그래프 open graph og 태그 og:image 썸네일 링크 미리보기 링크 카드 공유 썸네일 메신저 미리보기',
  },
  {
    id: 'link-icon', name: '<link rel="icon">', ko: '탭 아이콘', cat: 'doc', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '브라우저 탭과 즐겨찾기에 보이는 작은 그림을 정해요. 이런 그림을 파비콘이라고 해요.',
    pro: 'rel="icon" 인 link 를 여럿 두면 브라우저가 type 과 sizes 를 보고 알맞은 것을 골라요. 아이콘을 적지 않으면 브라우저는 사이트 맨 위의 /favicon.ico 를 찾아봐요. SVG 아이콘은 어느 크기에서나 또렷하지만, 못 쓰는 브라우저를 위해 ICO 나 PNG 를 함께 두는 일이 많아요. 휴대폰 홈 화면에 더할 때 쓰는 큰 그림은 rel="apple-touch-icon" 으로 따로 적어요. 예전에 쓰던 rel="shortcut icon" 의 shortcut 은 없어도 돼요.',
    tips: ['아이콘을 바꿔도 탭에는 옛 그림이 남아 있기도 해요. 주소에 ?v=2 를 붙이면 새로 받아요.', '개발자 도구에 favicon.ico 의 404 오류가 보이면, 아이콘 link 를 적거나 그 파일을 둬요.', 'sizes 는 32x32 처럼 영어 x 로 적어요. 곱하기 기호 × 를 쓰면 읽지 못해요.'],
    code: `<head>
  <link rel="icon" href="favicon.ico" sizes="32x32">
  <link rel="icon" href="weather.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="icon-180.png">
</head>`,
    attrs: [['rel', 'icon 으로 적어요', 'icon · apple-touch-icon'], ['href', '아이콘 그림의 주소', 'weather.svg'], ['type', '그림 파일의 종류', 'image/svg+xml · image/png'], ['sizes', '그림의 크기', '32x32 · any']],
    parent: ['head'],
    see: ['link', 'attr-rel', 'head', 'meta-og', 'idea-url-path', 'link-apple-touch-icon', 'link-mask-icon'],
    kw: '파비콘 favicon 사이트 아이콘 즐겨찾기 아이콘 favicon.ico 홈 화면 아이콘 apple-touch-icon',
    mdn: 'Web/HTML/Attributes/rel#icon',
  },
  {
    id: 'link-preload', name: '<link rel="preload">', ko: '미리 받아 두기', cat: 'doc', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true, since: 2021,
    easy: '곧 쓸 파일을 브라우저가 미리 받아 두게 해요. CSS 안에서 늦게 찾게 되는 글꼴이나 큰 그림을 일찍 받아서 페이지가 빨리 떠요.',
    pro: 'preload 는 지금 페이지에서 꼭 쓸 파일을 일찍 받아 둘 뿐, 실행하거나 적용하지는 않아요. as 로 파일의 종류를 꼭 적어요. as 가 빠지면 아예 미리 받지 않고, 종류가 틀리면 같은 파일을 두 번 받아요. 글꼴은 같은 서버의 것이어도 crossorigin 을 붙여야 해요. preconnect 는 파일 없이 다른 서버와 연결만 미리 맺고, modulepreload 는 JS 모듈을 받아 읽어 둬요.',
    tips: ['받아 두고 쓰지 않으면 콘솔에 경고가 떠요. 정말 곧 쓰는 파일에만 적어요.', '너무 많이 미리 받으면 정작 먼저 필요한 파일이 늦어져요.', '다른 서버의 글꼴을 쓸 때는 그 서버에 preconnect 를 함께 적어요. 이때도 crossorigin 을 붙여요.'],
    code: `<head>
  <link rel="preconnect" href="https://cdn.example.com" crossorigin>
  <link
    rel="preload"
    href="fonts/travel.woff2"
    as="font"
    type="font/woff2"
    crossorigin>
  <link rel="preload" href="mountain.svg" as="image">
  <link rel="modulepreload" href="count.js">
  <link rel="stylesheet" href="style.css">
</head>`,
    attrs: [['rel="preload"', '이 페이지에서 곧 쓸 파일을 일찍 받아요'], ['as', '받을 파일의 종류 (꼭 적어요)', 'font · style · script · image · fetch'], ['crossorigin', '글꼴처럼 CORS 로 받는 파일에 붙여요', 'anonymous'], ['rel="preconnect"', '다른 서버와 연결만 미리 맺어요'], ['rel="modulepreload"', 'JS 모듈을 미리 받아 읽어 둬요'], ['rel="prefetch"', '다음 페이지에서 쓸 파일을 받아 두라는 귀띔이에요']],
    parent: ['head'],
    see: ['link', 'attr-as', 'link-modulepreload', 'attr-crossorigin', 'attr-fetchpriority', 'attr-imagesrcset', 'css:at-font-face', 'idea-resource-hints'],
    kw: '프리로드 preload 프리커넥트 preconnect 미리 불러오기 웹폰트 빨리 로딩 성능 최적화 리소스 힌트 modulepreload prefetch dns-prefetch',
    mdn: 'Web/HTML/Attributes/rel/preload',
  },
] satisfies HtmlEntry[]

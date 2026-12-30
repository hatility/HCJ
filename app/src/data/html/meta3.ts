// head 안에 적는 것들의 셋째 묶음: 공유 미리보기의 칸들, 옛 meta, link 와 rel 의 남은 값들, JSON-LD, 자동 채우기의 남은 값들
import type { HtmlEntry } from '../../types'

/** 메신저에 뜨는 미리보기 카드 (og:… 항목들이 같이 써요) */
const SHARE = `.share {
  display: grid;
  gap: 4px;
  width: 250px;
  margin: 0;
  padding: 12px 14px;
  border: 1px solid #c3c9dc;
  border-radius: 14px;
  background: #fff;
  color: #1b1d22;
}
.share small { color: #5b6070; }
.share mark {
  padding: 2px 4px;
  border-radius: 4px;
  background: #ffd65a;
  color: #1b1d22;
}`

/** 자동 채우기 폼의 바탕 (auto-… 항목들이 같이 써요) */
const FORM = `p { margin: 0 0 12px; }
label {
  display: block;
  margin-bottom: 4px;
}
input, select {
  box-sizing: border-box;
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #8a90a6;
  border-radius: 8px;
  background: #fff;
  color: #1b1d22;
  font: inherit;
}`

export default [
  {
    id: 'meta-og-title', name: '<meta property="og:title">', ko: '공유 카드의 제목', cat: 'meta', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '주소를 메신저나 SNS 에 붙였을 때 카드에 굵게 보일 제목을 정해요. 탭에 보이는 title 과 다르게 적어도 돼요.',
    pro: 'title 은 탭, 즐겨찾기, 검색 결과에서 읽는 글이라 사이트 이름까지 붙이는 일이 많아요. 카드에는 사이트 이름이 따로 나오니 og:title 에는 글의 제목만 적어요. 이 줄이 없을 때 title 을 대신 쓰는 서비스가 많지만, 그러기로 정해진 것은 아니에요. 구글은 검색 결과의 제목을 정할 때 title, h1 과 함께 og:title 도 살펴본다고 밝혔어요.',
    tips: ['두 줄이 넘으면 잘리는 카드가 많아요. 꼭 읽혀야 할 말을 앞에 적어요.', '페이지마다 다르게 적어요. 틀에 한 번 적어 두고 잊으면 모든 글이 같은 제목으로 공유돼요.', 'name 이 아니라 property 에 적어요. 둘을 바꿔 적으면 못 읽는 서비스가 있어요.'],
    code: `<head>
  <title>비 오는 제주 사흘 | 나의 여행 기록</title>
  <meta
    property="og:title"
    content="비 오는 제주 사흘">
</head>
<body>
  <p class="tab">비 오는 제주 사흘 | 나의 여…</p>
  <p class="share">
    <strong><mark>비 오는 제주 사흘</mark></strong>
    <small>example.com</small>
  </p>
</body>`,
    css: `.tab {
  width: 220px;
  margin: 0 0 16px;
  padding: 10px 14px;
  border-radius: 10px 10px 0 0;
  background: #dbe1ff;
  color: #1b1d22;
  font-size: 14px;
}
${SHARE}`,
    attrs: [['property', '정할 칸의 이름', 'og:title'], ['content', '카드에 보일 제목', '비 오는 제주 사흘']],
    parent: ['head'],
    see: ['meta-og', 'title', 'meta-og-description', 'meta-og-site-name', 'meta-og-image', 'why-og-old'],
    kw: '링크 제목 카톡 제목 공유 제목 바꾸기 미리보기 제목 오픈그래프 타이틀 title 과 다르게',
  },
  {
    id: 'meta-og-description', name: '<meta property="og:description">', ko: '공유 카드의 설명', cat: 'meta', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '공유 카드에서 제목 아래에 보일 한두 문장을 정해요. 누르면 무엇을 읽게 될지 알려 주는 자리예요.',
    pro: '오픈 그래프 규칙에서는 꼭 있어야 하는 칸이 아니고, 한두 문장으로 적으라고 해요. 검색 결과에 쓰는 name="description" 과는 따로 있는 칸이에요. 같은 글이어도 되지만, 검색한 사람은 답을 찾는 중이고 공유받은 사람은 대화하는 중이라 다르게 적기도 해요. 카드가 작으면 설명을 아예 안 보여 주는 서비스도 있으니, 꼭 알아야 할 말은 제목에 적어요.',
    tips: ['본문의 첫 문장을 저절로 넣게 해 두면 날짜나 메뉴 글이 들어가기도 해요. 몇 쪽은 직접 붙여 보고 확인해요.', '줄바꿈과 태그는 먹지 않아요. 한 줄로 이어지는 글로 적어요.', '글 안에 큰따옴표가 있으면 content 가 거기서 끝나요. &quot; 로 바꿔 적어요.'],
    code: `<head>
  <meta
    property="og:description"
    content="우산 하나로 걸은 바닷길 이야기예요.">
  <meta property="og:title" content="비 오는 제주 사흘">
</head>
<body>
  <p class="share">
    <strong>비 오는 제주 사흘</strong>
    <mark>우산 하나로 걸은 바닷길 이야기예요.</mark>
    <small>example.com</small>
  </p>
</body>`,
    css: SHARE,
    attrs: [['property', '정할 칸의 이름', 'og:description'], ['content', '한두 문장으로 된 설명', '우산 하나로 걸은 바닷길 이야기예요.']],
    parent: ['head'],
    see: ['meta-og', 'meta-description', 'meta-og-title', 'meta-twitter-card', 'char-quot'],
    kw: '링크 설명 공유 설명 카톡 미리보기 글 요약 오픈그래프 디스크립션 설명이 안 나옴',
  },
  {
    id: 'meta-og-url', name: '<meta property="og:url">', ko: '공유 글의 대표 주소', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '같은 글이 여러 주소로 퍼져도 하나로 알아보게 대표 주소를 적어요. 주소 뒤에 ?from=mail 같은 꼬리가 붙는 사이트에 쓸모 있어요.',
    pro: '오픈 그래프는 이 주소를 그 글의 변하지 않는 이름표로 봐요. 그래서 꼬리나 # 뒤를 뺀, https 로 시작하는 절대 주소를 적어요. 검색 엔진에 대표 주소를 알리는 것은 rel="canonical" 이고 이 줄이 대신하지 못해요. 둘을 같은 주소로 맞춰 적어요. 서비스에 따라 카드에 보이는 주소나 눌렀을 때 가는 곳도 이 값을 따라요.',
    tips: ['모든 쪽에 첫 화면 주소를 적어 두는 실수가 많아요. 그러면 어떤 글을 공유해도 첫 화면으로 묶일 수 있어요.', '주소를 바꿀 때 이 값도 바뀌어요. 옛 주소에서 새 주소로 이어 주는 일을 잊지 않아요.', '시험 서버의 주소가 그대로 남아 있지 않은지, 올린 뒤에 페이지 소스를 열어 봐요.'],
    code: `<head>
  <meta
    property="og:url"
    content="https://example.com/jeju">
  <link rel="canonical" href="https://example.com/jeju">
</head>
<body>
  <ul>
    <li>/jeju?from=mail</li>
    <li>/jeju?from=chat</li>
    <li>/jeju#photo</li>
  </ul>
  <p>모두 <strong>/jeju</strong> 하나로 봐요</p>
</body>`,
    css: `ul {
  width: 220px;
  margin: 0;
  padding: 0;
  border-right: 4px solid #3451c6;
  list-style: none;
}
li {
  margin: 8px 0;
  color: #5b6070;
}
p {
  width: 220px;
  text-align: right;
}
strong {
  padding: 4px 10px;
  border-radius: 8px;
  background: #3451c6;
  color: #fff;
}`,
    attrs: [['property', '정할 칸의 이름', 'og:url'], ['content', '꼬리를 뺀 절대 주소', 'https://example.com/jeju']],
    parent: ['head'],
    see: ['meta-og', 'link-canonical', 'meta-og-type', 'idea-seo', 'js:web-share'],
    kw: '공유 주소 대표 주소 utm 꼬리 떼기 파라미터 같은 글 여러 주소 오픈그래프 url canonical 차이',
  },
  {
    id: 'meta-og-site-name', name: '<meta property="og:site_name">', ko: '공유 카드의 사이트 이름', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '글의 제목과 따로, 이 글이 실린 사이트의 이름을 알려요. 카드의 위나 아래에 작은 글씨로 보이는 이름이에요.',
    pro: '큰 사이트에 딸린 글이라면 그 전체의 이름을 적어요. 모든 쪽에 같은 값을 적고, 글마다 바뀌는 말은 og:title 에 적어요. 보여 줄지는 서비스가 정해서, 이름 대신 주소만 나오는 카드도 있어요. 구글이 검색 결과에 보일 사이트 이름을 고를 때도 첫 화면의 이 값을 함께 살펴봐요. 거기서 바라는 이름을 가장 또렷이 알리는 길은 JSON-LD 의 WebSite 예요.',
    tips: ['site 와 name 사이는 밑줄이에요. og:site-name 이나 og:sitename 은 없는 이름이에요.', 'og:title 끝에 사이트 이름을 또 붙이면 카드에 같은 말이 두 번 나와요.', '주소 example.com 이 아니라 사람들이 부르는 이름을 적어요.'],
    code: `<head>
  <meta
    property="og:site_name"
    content="나의 여행 기록">
  <meta property="og:title" content="강릉에서 만난 첫눈">
</head>
<body>
  <p class="share">
    <small><mark>나의 여행 기록</mark></small>
    <strong>강릉에서 만난 첫눈</strong>
  </p>
  <p class="share">
    <small><mark>나의 여행 기록</mark></small>
    <strong>전주에서 걸은 골목</strong>
  </p>
</body>`,
    css: `${SHARE}
.share + .share { margin-top: 10px; }`,
    attrs: [['property', '정할 칸의 이름', 'og:site_name'], ['content', '사이트 전체의 이름', '나의 여행 기록']],
    parent: ['head'],
    see: ['meta-og', 'json-website', 'meta-og-title', 'meta-application-name', 'title'],
    kw: '사이트 이름 공유 카드 출처 이름 브랜드 이름 오픈그래프 sitename 사이트명 표시',
  },
  {
    id: 'meta-og-locale', name: '<meta property="og:locale">', ko: '공유 글의 언어', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '공유 카드에 적은 제목과 설명이 어느 나라 말인지 알려요. 안 적으면 미국 영어로 보기로 정해져 있어서, 한국어 글이면 ko_KR 로 적어요.',
    pro: '꼴은 언어_나라예요. 언어는 소문자, 나라는 대문자로 적고 사이는 밑줄로 이어요. 같은 글이 다른 말로도 있으면 og:locale:alternate 를 말마다 한 줄씩 더해요. 이 줄은 그런 말이 있다고만 할 뿐 주소는 담지 않아요. 검색 엔진에 말마다의 주소를 알리는 일은 hreflang 이 맡고, 브라우저와 낭독기가 보는 언어는 html 태그의 lang 이 정해요.',
    tips: ['html 의 lang 은 ko 나 ko-KR 이에요. 하이픈과 밑줄을 서로 바꿔 적기 쉬워요.', '영어로 된 쪽에는 그쪽의 값인 en_US 를 적어요. 사이트 틀에 ko_KR 을 박아 두면 모든 쪽이 한국어가 돼요.'],
    code: `<head>
  <meta
    property="og:locale" content="ko_KR">
  <meta
    property="og:locale:alternate" content="en_US">
  <meta property="og:locale:alternate" content="ja_JP">
</head>
<body>
  <p class="now">ko_KR <span>지금 이 글</span></p>
  <p>en_US <span lang="en">English</span></p>
  <p>ja_JP <span lang="ja">日本語</span></p>
</body>`,
    css: `p {
  display: flex;
  justify-content: space-between;
  width: 220px;
  margin: 0 0 8px;
  padding: 10px 14px;
  border: 1px solid #c3c9dc;
  border-radius: 10px;
}
.now {
  border-color: #3451c6;
  background: #3451c6;
  color: #fff;
  font-weight: 700;
}`,
    attrs: [['og:locale', '이 글의 언어와 나라. 안 적으면 en_US 로 봐요', 'ko_KR'], ['og:locale:alternate', '같은 글이 있는 다른 말. 말마다 한 줄', 'en_US']],
    parent: ['head'],
    see: ['meta-og', 'attr-lang', 'link-alternate-lang', 'attr-hreflang', 'idea-i18n'],
    kw: '오픈그래프 언어 한국어 설정 ko_KR ko-KR 차이 로케일 다국어 공유 locale 밑줄',
  },
  {
    id: 'meta-og-video', name: '<meta property="og:video">', ko: '공유 글에 딸린 영상', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '이 글에 딸린 영상 파일의 주소를 알려요. 받아 주는 서비스는 카드 안에서 바로 틀어 주기도 해요.',
    pro: '영상의 종류는 og:video:type 에, 크기는 og:video:width 와 og:video:height 에 적어요. og:image 에 딸린 칸들과 같은 꼴이에요. 카드에서 틀어 줄지는 서비스가 정하고, 허락한 사이트의 영상만 트는 곳도 있어요. 그래서 og:image 를 꼭 함께 적어요. 영상을 못 트는 곳에서는 그 그림이 카드에 떠요. 영상 하나가 주인공인 쪽이면 og:type 을 video.other 로 적어요.',
    tips: ['딸린 칸은 제 영상 바로 뒤에 적어요. 영상이 둘이면 어느 영상의 크기인지를 차례로 알아봐요.', '영상이 있는 웹 페이지가 아니라 영상 자체의 주소를 적어요.', '소리만 있는 파일은 og:audio 라는 칸이 따로 있어요.'],
    code: `<head>
  <meta property="og:video"
    content="https://example.com/jeju.mp4">
  <meta property="og:video:type" content="video/mp4">
  <meta property="og:video:width" content="1280">
  <meta property="og:video:height" content="720">
  <meta property="og:image"
    content="https://example.com/jeju.png">
</head>
<body>
  <figure>
    <img src="mountain.svg" alt="해가 뜬 산">
    <figcaption>제주의 아침, 영상으로 보기</figcaption>
  </figure>
</body>`,
    css: `figure {
  position: relative;
  width: 250px;
  margin: 0;
  border: 1px solid #c3c9dc;
  border-radius: 14px;
  overflow: hidden;
}
img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}
figcaption { padding: 10px 14px; }
/* 그림 위의 재생 표시 */
figure::before {
  content: "";
  position: absolute;
  top: 46px;
  left: 101px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgb(27 29 34 / 0.8);
}
figure::after {
  content: "";
  position: absolute;
  top: 60px;
  left: 119px;
  border: 10px solid transparent;
  border-left: 17px solid #fff;
  border-right: 0;
}`,
    attrs: [['og:video', '영상 파일의 절대 주소', 'https://example.com/jeju.mp4'], ['og:video:type', '영상 파일의 종류', 'video/mp4'], ['og:video:width', '영상의 너비 (픽셀)', '1280'], ['og:video:height', '영상의 높이 (픽셀)', '720']],
    parent: ['head'],
    see: ['meta-og', 'meta-og-image', 'meta-og-type', 'video', 'attr-poster'],
    kw: '동영상 공유 미리보기 영상 카드에서 재생 오픈그래프 비디오 og:audio 링크 영상 재생',
  },
  {
    id: 'meta-og-article', name: '<meta property="article:…">', ko: '글의 날짜와 쓴 사람', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '공유하는 것이 글일 때 언제 썼는지, 누가 썼는지, 어느 묶음에 드는지를 더 알려요. 신문 기사나 블로그 글에 써요.',
    pro: 'og:type 을 article 로 적었을 때 쓰는 칸들이에요. 앞머리가 og: 가 아니라 article: 이에요. 날짜는 2026-12-24T09:00+09:00 처럼 적고, 끝의 +09:00 이 한국 시각이라는 뜻이에요. article:author 에는 이름이 아니라 쓴 사람을 소개하는 쪽의 주소를 적기로 되어 있어요. article:tag 는 낱말마다 한 줄씩 적어요. 카드에 보여 줄지는 서비스마다 달라요.',
    tips: ['검색 결과의 날짜를 바라고 적는 것이라면 이 칸이 아니라 JSON-LD 의 Article 을 적어요.', '고친 때는 article:modified_time 에 따로 적어요. 처음 쓴 날을 덮어쓰지 않아요.', '첫 화면이나 목록처럼 글이 아닌 쪽에는 적지 않아요. 거기는 og:type 이 website 예요.'],
    code: `<head>
  <meta property="article:published_time"
    content="2026-12-24T09:00+09:00">
  <meta property="article:author"
    content="https://example.com/narae">
  <meta property="article:section" content="제주">
  <meta property="og:type" content="article">
</head>
<body>
  <p class="share">
    <small><mark>제주</mark></small>
    <strong>비 오는 날의 바닷길</strong>
    <small><mark>12월 24일</mark> <mark>나래</mark></small>
  </p>
</body>`,
    css: SHARE,
    attrs: [['article:published_time', '처음 올린 때', '2026-12-24T09:00+09:00'], ['article:modified_time', '마지막으로 고친 때'], ['article:author', '쓴 사람을 소개하는 쪽의 주소', 'https://example.com/narae'], ['article:section', '글이 든 큰 묶음의 이름', '제주'], ['article:tag', '글에 붙인 낱말. 하나에 한 줄']],
    parent: ['head'],
    see: ['meta-og-type', 'json-article', 'time', 'meta-author', 'article'],
    kw: '기사 날짜 발행일 작성자 글쓴이 published_time modified_time 오픈그래프 블로그 섹션 태그',
  },
  {
    id: 'meta-googlebot', name: '<meta name="googlebot">', ko: '구글 로봇에게만 말하기', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '검색 로봇 모두가 아니라 구글의 로봇에게만 이 쪽을 어떻게 다룰지 알려요. 적는 값은 name="robots" 와 같아요.',
    pro: '구글은 robots 와 googlebot 을 모두 읽고, 하지 말라는 말을 다 더해서 따라요. robots 에 nofollow, googlebot 에 noindex 가 있으면 구글에게는 noindex, nofollow 가 돼요. 두 줄이 어긋나면 더 엄한 쪽을 따라요. 그래서 robots 로 막아 둔 것을 googlebot 의 index 로 풀 수는 없어요. 뉴스 결과만 다르게 하려면 googlebot-news 를 써요. 구글이 알아듣는 로봇 이름은 이 둘뿐이에요.',
    tips: ['모든 검색 엔진에 같은 말을 하려면 robots 한 줄이면 돼요. 꼭 달라야 할 때만 나눠 적어요.', '이 줄은 구글이 쪽을 읽어야 알 수 있어요. robots.txt 로 막아 둔 쪽에서는 아무 일도 못 해요.', 'index, follow 는 원래 그런 것이라 적지 않아도 돼요.'],
    code: `<head>
  <meta name="googlebot" content="noindex">
  <meta name="robots" content="nofollow">
  <title>시험 중인 지도</title>
</head>
<body>
  <dl>
    <dt>구글 로봇</dt>
    <dd class="no">싣지 않기</dd>
    <dd class="no">링크 안 따라가기</dd>
    <dt>다른 로봇</dt>
    <dd>실어도 돼요</dd>
    <dd class="no">링크 안 따라가기</dd>
  </dl>
</body>`,
    css: `dl {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  width: 280px;
  margin: 0;
}
dt {
  grid-column: 1 / -1;
  font-weight: 700;
}
dd {
  margin: 0;
  padding: 10px 8px;
  border-radius: 8px;
  background: #dbe1ff;
  color: #1b1d22;
  font-size: 14px;
  text-align: center;
}
.no {
  background: #b3400a;
  color: #fff;
}`,
    attrs: [['name', '말을 들을 로봇', 'googlebot · googlebot-news'], ['content', '지킬 것. 쉼표로 이어요', 'noindex, nofollow']],
    parent: ['head'],
    see: ['meta-robots', 'rel-nofollow', 'idea-seo', 'link-canonical', 'meta-notranslate'],
    kw: '구글봇 구글만 검색 막기 크롤러 noindex 구글 검색 제외 구글봇 뉴스 robots 차이',
  },
  {
    id: 'meta-notranslate', name: '<meta name="google" content="notranslate">', ko: '크롬 번역 권하기 끄기', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '크롬이 이 쪽을 번역할지 물어보지 않게 해요. 외국어를 배우는 쪽처럼 원래 글 그대로 읽혀야 할 때 적어요.',
    pro: '크롬은 head 바로 안에 있는 name="google" 인 meta 에서 이 값을 찾아요. 구글 검색 결과에서 제목과 설명을 번역해 보여 주는 일을 막는 줄은 이름이 달라요. 구글의 안내는 name="googlebot" 에 같은 값을 적으라고 해요. 둘 다 막으려면 두 줄을 적어요. 어느 쪽도 표준은 아니에요. 표준에 있는 translate="no" 는 쪽 전체는 물론 낱말 하나에도 붙일 수 있어요.',
    tips: ['번역이 꼭 필요한 사람도 있어요. 화면이 깨져서 막는 것이라면 깨지는 까닭부터 고쳐요.', '이름이나 코드 몇 군데만 지키려면 그 요소에 translate="no" 를 붙여요.', '한국어 쪽인데 번역하겠냐고 묻는다면 html 의 lang 이 en 으로 남아 있는지 먼저 봐요.'],
    code: `<head>
  <meta name="google" content="notranslate">
  <meta name="googlebot" content="notranslate">
  <title>여행 영어 한마디</title>
</head>
<body>
  <p class="ask"><s>이 페이지를 번역할까요?</s></p>
  <p lang="en">Where is the bus stop?</p>
  <p>버스 정류장이 어디예요?</p>
</body>`,
    css: `.ask {
  width: 220px;
  margin: 0 0 18px;
  padding: 12px 16px;
  border: 2px dashed #8a90a6;
  border-radius: 12px;
  color: #5b6070;
}
[lang="en"] {
  margin: 0 0 4px;
  color: #3451c6;
  font-size: 20px;
  font-weight: 700;
}`,
    attrs: [['name="google"', '크롬이 번역을 권할지 볼 때 읽어요'], ['name="googlebot"', '검색 결과의 제목과 설명을 번역할지 볼 때 읽어요'], ['content', '번역하지 않기', 'notranslate']],
    parent: ['head'],
    see: ['attr-translate', 'attr-lang', 'meta-googlebot', 'idea-i18n', 'meta-robots'],
    kw: '번역 막기 크롬 번역창 안 뜨게 구글 번역 끄기 자동 번역 팝업 번역하시겠습니까 노트랜스레이트',
  },
  {
    id: 'meta-pragma', name: '<meta http-equiv="pragma"> · expires', ko: '옛날의 캐시 막기', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true, old: true,
    easy: '브라우저가 옛 화면을 담아 두지 못하게 하려고 적던 줄이에요. 이제는 적지 않고, 서버가 보내는 Cache-Control 로 정해요.',
    pro: 'HTML 표준이 정한 http-equiv 의 값에는 pragma, expires, cache-control 이 없어요. 담아 둘지는 파일을 받을 때 함께 온 응답 헤더를 보고 정하는데, meta 는 그 파일 안에 든 글이라 자리가 맞지 않아요. 사이에 있는 저장 서버도 HTML 속을 읽지 않아요. 게다가 Pragma 는 원래 브라우저가 보내는 요청에 붙이던 헤더였고, HTTP 표준에서도 이제는 쓰지 말라고 해요.',
    tips: ['늘 새것인지 확인받고 쓰게 하려면 서버에서 Cache-Control: no-cache 를 보내요. 아예 담지 못하게 하려면 no-store 예요.', 'CSS 나 그림이 옛것으로 보이면 파일 이름이나 주소의 꼬리를 바꿔요. HTML 의 meta 로는 고쳐지지 않아요.', '인터넷에서 베낀 세 줄짜리 묶음이 보이면 지워도 돼요. 지우기 전에 서버의 헤더부터 챙겨요.'],
    code: `<head>
  <meta http-equiv="pragma" content="no-cache">
  <meta http-equiv="expires" content="0">
  <title>오늘의 날씨</title>
</head>
<body>
  <h2>옛날에는</h2>
  <p class="old">HTML 안의 meta 로 적었어요</p>
  <h2>지금은</h2>
  <p>서버가 Cache-Control: no-cache</p>
</body>`,
    css: `h2 {
  margin: 0 0 6px;
  font-size: 14px;
}
p {
  width: 250px;
  margin: 0 0 16px;
  padding: 12px 14px;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font-size: 15px;
}
.old {
  background: #e3e6f0;
  color: #5b6070;
  text-decoration: line-through;
}`,
    attrs: [['http-equiv="pragma"', '옛날 꼴. 표준에 없는 값이에요', 'no-cache'], ['http-equiv="expires"', '옛날 꼴. 표준에 없는 값이에요', '0']],
    parent: ['head'],
    see: ['js:header-cache-control', 'js:idea-http-cache', 'meta-refresh', 'meta-x-ua-compatible', 'meta-csp'],
    kw: '캐시 막기 캐시 안되게 no-cache 옛 화면이 보임 새로고침 해야 바뀜 프라그마 메타 캐시',
    mdn: 'Web/HTTP/Reference/Headers/Pragma',
  },
  {
    id: 'meta-apple-status-bar', name: 'apple-mobile-web-app-status-bar-style', ko: '아이폰 시계 줄의 모양', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '홈 화면에 놓은 사이트를 앱처럼 열었을 때, 시계와 배터리가 있는 맨 윗줄을 어떻게 그릴지 정해요.',
    pro: '값은 셋이에요. default 는 여느 때의 모습, black 은 까만 줄이고, 둘 다 페이지가 그 줄 아래에서 시작해요. black-translucent 는 줄의 바탕이 비치고 페이지가 화면 맨 위부터 그려져서, 본문의 윗부분이 시계와 겹쳐요. 사파리 안에서 볼 때는 아무 일도 없어요. 애플이 만든 이름이라 표준에 없고, 안드로이드의 윗줄 색은 theme-color 로 정해요.',
    tips: ['black-translucent 를 쓰면 머리 부분에 padding-top: env(safe-area-inset-top) 을 줘요. 안 그러면 제목이 시계에 가려요.', '사파리로 열어서는 확인할 수 없어요. 홈 화면에 놓고 그 아이콘으로 열어 봐요.', '값에는 색을 적을 수 없어요. 윗줄을 내 색으로 칠하려면 black-translucent 로 두고 페이지의 바탕색이 비치게 해요.'],
    code: `<head>
  <meta
    name="apple-mobile-web-app-status-bar-style"
    content="black-translucent">
  <meta name="viewport"
    content="width=device-width, viewport-fit=cover">
</head>
<body>
  <p><b>10:00</b>default</p>
  <p class="black"><b>10:00</b>black</p>
  <p class="clear"><b>10:00</b>black- translucent</p>
</body>`,
    css: `body {
  display: flex;
  gap: 10px;
}
p {
  box-sizing: border-box;
  width: 88px;
  height: 130px;
  margin: 0;
  border: 3px solid #1b1d22;
  border-radius: 14px;
  background: linear-gradient(#fff 26px, #3451c6 26px);
  color: #fff;
  font-size: 13px;
  text-align: center;
  overflow: hidden;
}
b {
  display: block;
  height: 26px;
  margin-bottom: 14px;
  color: #1b1d22;
  line-height: 26px;
}
.black { background: linear-gradient(#1b1d22 26px, #3451c6 26px); }
.black b, .clear b { color: #fff; }
.clear { background: #3451c6; }`,
    attrs: [['default', '여느 때의 모습. 페이지는 그 아래에서 시작해요'], ['black', '까만 줄. 페이지는 그 아래에서 시작해요'], ['black-translucent', '바탕이 비치고 페이지가 맨 위부터 그려져요']],
    parent: ['head'],
    see: ['meta-apple-web-app', 'css:fn-env', 'idea-theme-color', 'meta-viewport-options', 'link-apple-touch-icon'],
    kw: '상태바 색 아이폰 상단바 시계 가림 노치 겹침 스테이터스바 웹앱 status bar 투명 상태 표시줄',
  },
  {
    id: 'meta-mobile-web-app', name: '<meta name="mobile-web-app-capable">', ko: '홈 화면에서 앱처럼 열기', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '안드로이드의 크롬에서 홈 화면에 놓은 사이트를 주소 막대 없이 앱처럼 열게 해요. 웹 앱 매니페스트가 나오기 전부터 쓰던 줄이에요.',
    pro: 'content 에 yes 를 적어요. 애플의 apple-mobile-web-app-capable 에서 apple- 을 뗀 이름이고, 표준에는 없어요. 크롬은 애플의 이름만 적은 쪽을 열면 콘솔에 이 이름도 함께 적으라고 알려요. 이 줄은 앱처럼 열지만 정하고, 이름과 아이콘, 처음 열 주소는 담지 못해요. 새로 만든다면 매니페스트에 display: standalone 을 적는 것이 먼저예요.',
    tips: ['콘솔의 deprecated 경고는 애플의 줄을 지우라는 말이 아니에요. 이 줄을 하나 더 적으면 사라져요.', '주소 막대가 없으면 뒤로 가기 단추도 안 보일 수 있어요. 페이지 안에 돌아갈 길을 둬요.', '앱처럼 열렸는지는 CSS 의 @media (display-mode: standalone) 으로 알아봐요.'],
    code: `<head>
  <meta name="mobile-web-app-capable"
    content="yes">
  <meta name="apple-mobile-web-app-capable"
    content="yes">
  <title>여행 가방</title>
</head>
<body>
  <p><span>example.com</span>안 적으면</p>
  <p>적으면</p>
</body>`,
    css: `body {
  display: flex;
  gap: 16px;
}
p {
  box-sizing: border-box;
  width: 110px;
  height: 150px;
  margin: 0;
  padding: 8px;
  border: 4px solid #1b1d22;
  border-radius: 16px;
  background: #dbe1ff;
  color: #1b1d22;
  font-weight: 700;
  text-align: center;
}
span {
  display: block;
  margin-bottom: 20px;
  padding: 5px 0;
  border-radius: 99px;
  background: #fff;
  color: #5b6070;
  font-size: 12px;
  font-weight: 400;
}`,
    attrs: [['name', '크롬이 보는 이름', 'mobile-web-app-capable'], ['content', '앱처럼 열기', 'yes']],
    parent: ['head'],
    see: ['idea-manifest', 'link-manifest', 'meta-apple-web-app', 'css:mq-display-mode', 'meta-application-name'],
    kw: '홈 화면에 추가 전체 화면 주소창 없애기 안드로이드 웹앱 capable deprecated 경고 콘솔 경고 PWA',
  },
  {
    id: 'link-manifest', name: '<link rel="manifest">', ko: '매니페스트 파일 잇기', cat: 'meta', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '앱처럼 설치할 때 쓸 이름과 아이콘을 적은 파일이 어디 있는지 알려요. 모든 쪽의 head 에 같은 줄을 적어요.',
    pro: '파일의 속은 JSON 이고 이름은 보통 site.webmanifest 로 지어요. 이 줄이 여럿이면 문서에서 맨 앞의 하나만 써요. 브라우저는 필요하다고 볼 때 이 파일을 받고, 그동안 페이지의 load 이벤트를 늦추지 않아요. 같은 사이트의 파일이어도 쿠키 없이 받아 가요. 로그인한 사람만 받을 수 있는 자리에 두었다면 crossorigin="use-credentials" 를 붙여야 받아져요. PC 의 파이어폭스는 윈도우에서만 이 파일을 써요.',
    tips: ['시험 서버에 비밀번호를 걸어 두면 이 파일만 401 로 막히는 일이 많아요. 위의 crossorigin 을 붙이면 풀려요.', '잘 이어졌는지는 크롬 개발자 도구의 Application 탭에서 봐요. 읽은 이름과 아이콘, 빠진 칸이 나와요.', 'CSP 를 쓴다면 manifest-src 에서도 이 파일을 허락해야 해요.'],
    code: `<head>
  <link
    rel="manifest"
    href="/site.webmanifest">
  <title>여행 가방: 준비물을 적고 챙기는 곳</title>
</head>
<body>
  <p>
    <img src="weather.svg" alt="" width="52" height="52">
    <strong>여행 가방</strong>
    <small>example.com</small>
    <span>설치</span>
  </p>
</body>`,
    css: `p {
  display: grid;
  grid-template-columns: 52px 1fr auto;
  gap: 2px 12px;
  align-items: center;
  width: 260px;
  margin: 0;
  padding: 16px;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 2px 12px rgb(0 0 0 / 0.25);
  color: #1b1d22;
}
img {
  grid-row: span 2;
  border-radius: 12px;
  object-fit: cover;
}
small {
  grid-column: 2;
  color: #5b6070;
}
span {
  grid-area: 1 / 3 / span 2;
  padding: 10px 16px;
  border-radius: 99px;
  background: #3451c6;
  color: #fff;
}`,
    attrs: [['rel', 'manifest 로 적어요', 'manifest'], ['href', '매니페스트 파일의 주소', '/site.webmanifest'], ['crossorigin', '쿠키를 함께 보내 받아요', 'use-credentials']],
    parent: ['head'],
    see: ['idea-manifest', 'attr-crossorigin', 'link-apple-touch-icon', 'meta-mobile-web-app', 'idea-theme-color'],
    kw: '매니페스트 연결 webmanifest 401 오류 PWA 설치 단추 안뜸 앱처럼 설치 manifest.json 홈 화면',
    mdn: 'Web/HTML/Reference/Attributes/rel/manifest',
  },
  {
    id: 'link-mask-icon', name: '<link rel="mask-icon">', ko: '사파리 고정 탭 그림', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true, old: true,
    easy: '맥의 사파리에서 탭을 고정했을 때 보일 한 가지 색 그림을 정하던 줄이에요. 이제 새 사이트에는 적지 않아도 돼요.',
    pro: '애플이 만든 이름이라 표준에는 없어요. 그림은 모두 까맣게 칠한 SVG 로 만들고, 사파리가 그 모양을 본떠서 color 에 적은 색으로 칠했어요. 애플의 옛 안내는 viewBox 를 0 0 16 16 으로 하고 겹 없이 한 장으로 그리라고 해요. 지금 사파리는 rel="icon" 의 SVG 도 읽어요. 그 한 줄이면 다른 브라우저의 탭까지 함께 챙겨요.',
    tips: ['옛 아이콘 만들기 도구가 준 safari-pinned-tab.svg 가 이 파일이에요. 남아 있어도 해가 되지는 않아요.', '여기에 쓰던 까만 그림을 rel="icon" 에 그대로 옮기지 않아요. 어두운 탭에서 안 보여요.'],
    code: `<head>
  <link
    rel="mask-icon"
    href="/pinned.svg"
    color="#3451c6">
  <link rel="icon" type="image/svg+xml" href="/icon.svg">
</head>
<body>
  <p><i class="ink"></i>만든 그림</p>
  <p><i></i>고정한 탭</p>
</body>`,
    css: `body {
  display: flex;
  gap: 40px;
  text-align: center;
}
i {
  display: block;
  width: 72px;
  height: 72px;
  margin: 0 auto 10px;
  background: #3451c6;
  clip-path: polygon(0 100%, 35% 20%, 55% 60%, 70% 40%, 100% 100%);
}
.ink { background: #1b1d22; }`,
    attrs: [['rel', 'mask-icon 으로 적어요', 'mask-icon'], ['href', '까맣게만 칠한 SVG 의 주소', '/pinned.svg'], ['color', '모양에 칠할 색', '#3451c6']],
    parent: ['head'],
    see: ['link-icon', 'link-icon-svg', 'idea-favicon-set', 'link-apple-touch-icon', 'css:mask-image'],
    kw: '사파리 고정 탭 아이콘 safari-pinned-tab 핀 탭 마스크 아이콘 한 색 파비콘 지워도 되나',
  },
  {
    id: 'link-expect', name: '<link rel="expect">', ko: '이 요소까지 읽고 그리기', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true, since: 2026,
    easy: '문서를 읽다가 꼭 필요한 부분이 다 오기 전에는 화면을 그리지 않게 해요. 반만 그려졌다가 밀리는 첫 화면을 막아요.',
    pro: '기다릴 요소의 id 를 href 에 #list 처럼 적고 blocking="render" 를 함께 적어요. 그 요소의 닫는 태그까지 읽으면 그리기 시작해요. 요소가 끝내 안 나와도 문서를 다 읽으면 풀려요. 주로 페이지를 옮길 때의 움직임(view transition)이 새 화면의 모습을 제대로 알고 시작하게 하려고 써요. 크롬 124, 사파리 18.2 부터 되고, 파이어폭스는 162(2026년 12월)부터 돼요.',
    tips: ['맨 아래 요소를 기다리게 하면 빈 화면이 그만큼 길어져요. 처음 보이는 부분에서 가장 아래 것만 골라요.', '그림이나 글꼴은 기다리지 않아요. HTML 을 거기까지 읽었는지만 봐요.', 'media 를 붙이면 넓은 화면에서만 기다리게 할 수 있어요.'],
    code: `<head>
  <link
    rel="expect"
    href="#list"
    blocking="render">
</head>
<body>
  <section>
    <p>안 적으면 여기까지 먼저</p>
    <h2>오늘의 날씨</h2>
  </section>
  <section>
    <p>적으면 목록까지 한 번에</p>
    <h2>오늘의 날씨</h2>
    <ul id="list">
      <li>서울 맑음</li>
      <li>제주 비</li>
    </ul>
  </section>
</body>`,
    css: `body {
  display: flex;
  gap: 14px;
}
section {
  box-sizing: border-box;
  width: 128px;
  height: 180px;
  padding: 10px 12px;
  border: 2px solid #8a90a6;
  border-radius: 12px;
}
p {
  margin: 0 0 10px;
  font-size: 13px;
}
h2 {
  margin: 0 0 8px;
  color: #3451c6;
  font-size: 16px;
}
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  margin-top: 6px;
  padding: 6px 8px;
  border-radius: 6px;
  background: #dbe1ff;
  color: #1b1d22;
  font-size: 14px;
}`,
    attrs: [['rel', 'expect 로 적어요', 'expect'], ['href', '같은 문서 안에서 기다릴 요소', '#list'], ['blocking', '그리기를 미뤄요. 꼭 함께 적어요', 'render'], ['media', '이 조건이 맞을 때만 기다려요', '(min-width: 600px)']],
    parent: ['head'],
    see: ['attr-blocking', 'css:at-view-transition', 'css:idea-view-transition', 'link-preload', 'attr-id'],
    kw: '첫 화면 깜빡임 렌더링 막기 화면 밀림 뷰 트랜지션 렌더 블로킹 반만 보임 blocking render',
    mdn: 'Web/HTML/Reference/Attributes/rel#expect',
  },
  {
    id: 'link-alternate-stylesheet', name: '<link rel="alternate stylesheet">', ko: '골라 입는 스타일', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '큰 글씨나 진한 색처럼 보는 사람이 고를 수 있는 CSS 를 더 달아 둬요. 고르기 전에는 화면에 쓰지 않아요.',
    pro: 'title 에 적은 글이 고를 때 보이는 이름이라 꼭 있어야 해요. title 이 없는 stylesheet 는 늘 쓰고, title 만 있는 stylesheet 는 처음에 골라져 있는 옷이에요. 고르는 메뉴는 파이어폭스에만 있어요. 크롬은 옛날에 지원하다가 48 판에서 그만뒀고, 사파리는 지원한 적이 없어요. 그래서 실제로는 화면에 고르는 단추를 두고 JS 로 link 의 disabled 를 바꿔요.',
    tips: ['크롬은 고르지 않은 파일도 낮은 순서로 받아요. 옷이 많으면 그만큼 더 받게 돼요.', 'JS 로 켤 때는 disabled 를 true 로 했다가 false 로 바꿔요. 처음부터 false 라서 그냥 false 를 넣으면 안 켜져요.', '밝게와 어둡게를 고르는 일이라면 파일을 나누지 말고 CSS 의 light-dark() 를 써요.'],
    code: `<head>
  <link rel="alternate stylesheet"
    title="큰 글씨" href="style.css?look=big">
  <link rel="stylesheet"
    title="보통" href="style.css">
</head>
<body>
  <p>보통 <span>내일은 비가 와요.</span></p>
  <p class="big">큰 글씨 <span>내일은 비가 와요.</span></p>
</body>`,
    css: `p {
  width: 250px;
  margin: 0 0 10px;
  padding: 12px 14px;
  border: 1px solid #c3c9dc;
  border-radius: 12px;
  color: #5b6070;
  font-size: 13px;
}
p:not(.big) { outline: 3px solid #3451c6; }
span {
  display: block;
  margin-top: 4px;
  color: #3451c6;
  font-size: 16px;
}
.big span { font-size: 27px; }`,
    attrs: [['rel', '두 낱말을 띄어 적어요', 'alternate stylesheet'], ['title', '고를 때 보이는 이름. 꼭 적어요', '큰 글씨'], ['href', 'CSS 파일의 주소', 'style.css']],
    parent: ['head'],
    see: ['link-stylesheet', 'css:fn-light-dark', 'css:idea-dark-mode', 'js:make-theme-toggle', 'attr-title'],
    kw: '테마 바꾸기 큰 글씨 보기 스타일 고르기 대체 스타일시트 여러 테마 고대비 스킨 바꾸기',
    mdn: 'Web/HTML/Reference/Attributes/rel/alternate_stylesheet',
  },
  {
    id: 'link-icon-svg', name: '<link rel="icon" type="image/svg+xml">', ko: '밝기 따라 바뀌는 탭 그림', cat: 'meta', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: 'SVG 파일 한 장으로 밝은 탭과 어두운 탭에서 색이 다른 아이콘을 만들어요. 까만 아이콘이 어두운 탭에 묻히는 일을 막아요.',
    pro: 'SVG 파일 안에 style 을 넣고 그 속에 prefers-color-scheme 조건을 적어요. 페이지의 CSS 는 아이콘 파일 안까지 닿지 않아서, 색은 꼭 파일 안에서 정해요. link 의 media 로 아이콘 두 장을 나누는 길도 있지만 파이어폭스는 아이콘의 media 를 보지 않아요. 사파리는 26 판부터 SVG 아이콘을 읽어요. 못 읽는 곳을 위해 PNG 를 한 줄 더 적어 둬요.',
    tips: ['바꿀 줄 모르는 브라우저도 있으니, 조건 밖에 적는 첫 색을 두 바탕에서 모두 보이는 색으로 골라요.', '탭의 밝기는 페이지가 아니라 기기나 브라우저의 설정을 따라요. 사이트 안의 어둡게 단추로는 안 바뀌어요.', '서버가 .svg 를 image/svg+xml 로 보내지 않으면 아이콘이 비어 보여요.'],
    code: `<head>
  <link rel="icon" sizes="48x48" href="/icon.png">
  <link rel="icon"
    type="image/svg+xml" href="/icon.svg">
</head>
<body>
  <svg viewBox="0 0 32 32" width="64" height="64">
    <style>
      path { fill: #3451c6; }
      @media (prefers-color-scheme: dark) {
        path { fill: #ffd65a; }
      }
    </style>
    <path d="M0 28 11 6l7 11 4-5 10 16z"/>
  </svg>
  <p>밝은 탭</p>
  <p class="dark">어두운 탭</p>
</body>`,
    css: `p {
  width: 180px;
  margin: 10px 0 0;
  padding: 10px 14px;
  border-radius: 10px 10px 0 0;
  background: #e3e6f0;
  color: #1b1d22;
}
p::before {
  content: "";
  display: inline-block;
  width: 18px;
  height: 18px;
  margin-right: 10px;
  background: #3451c6;
  clip-path: polygon(0 90%, 35% 15%, 57% 50%, 68% 35%, 100% 90%);
  vertical-align: -3px;
}
.dark {
  background: #1b1d22;
  color: #fff;
}
.dark::before { background: #ffd65a; }`,
    attrs: [['rel', 'icon 으로 적어요', 'icon'], ['type', '못 읽는 브라우저가 건너뛰게 종류를 알려요', 'image/svg+xml'], ['href', 'SVG 파일의 주소', '/icon.svg']],
    parent: ['head'],
    see: ['link-icon', 'idea-favicon-set', 'css:mq-prefers-color-scheme', 'svg', 'why-favicon'],
    kw: '다크 모드 파비콘 어두운 탭 아이콘 안 보임 svg favicon 파비콘 색 바꾸기 벡터 아이콘',
  },
  {
    id: 'link-media', name: '<link media="…">', ko: '지금 필요한 CSS 먼저', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '인쇄할 때나 넓은 화면에서만 쓰는 CSS 를 따로 두고 조건을 적어요. 지금 조건에 안 맞는 파일은 첫 화면을 붙잡지 않아요.',
    pro: '조건이 안 맞는 CSS 도 받기는 해요. 다만 그리기를 멈춰 세우지 않고, 크롬은 받는 순서도 가장 뒤로 미뤄요. 나중에 창이 넓어지거나 인쇄를 누르면 그때 바로 쓰려는 거예요. rel="preload" 에서는 달라서, 조건이 안 맞으면 아예 받지 않아요. 휴대폰과 PC 에서 큰 그림이 다를 때 preload 에 media 를 적으면 맞는 한 장만 미리 받아요.',
    tips: ['몇 줄뿐인 규칙은 나누지 않아요. 파일이 늘어 생기는 요청이 아끼는 것보다 커요.', '조건은 @media 뒤에 적는 것과 같은 꼴이에요. 괄호를 빼먹으면 늘 안 맞는 조건이 돼요.', '개발자 도구의 네트워크 탭에서 우선순위 칸을 켜면 뒤로 밀렸는지 보여요.'],
    code: `<head>
  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="wide.css"
    media="(min-width: 5000px)">
  <link rel="stylesheet" href="print.css"
    media="print">
</head>
<body>
  <ol>
    <li>style.css</li>
    <li class="paint">첫 화면 그리기</li>
    <li class="late">wide.css</li>
    <li class="late">print.css</li>
  </ol>
</body>`,
    view: `<head>
  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="style.css?for=wide"
    media="(min-width: 5000px)">
  <link rel="stylesheet" href="style.css?for=print"
    media="print">
</head>
<body>
  <ol>
    <li>style.css</li>
    <li class="paint">첫 화면 그리기</li>
    <li class="late">wide.css</li>
    <li class="late">print.css</li>
  </ol>
</body>`,
    css: `ol {
  width: 270px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  width: 90px;
  margin-bottom: 8px;
  padding: 8px 10px;
  border-radius: 8px;
  background: #3451c6;
  color: #fff;
  font-size: 14px;
}
.paint {
  width: 110px;
  margin-left: 110px;
  background: #ffd65a;
  color: #1b1d22;
  font-weight: 700;
}
.late {
  margin-left: 150px;
  background: #dbe1ff;
  color: #1b1d22;
}`,
    attrs: [['media', '이 조건이 맞을 때만 써요', 'print · (min-width: 600px)'], ['rel', '무엇을 잇는지. preload 에도 media 를 적어요', 'stylesheet · preload']],
    parent: ['head'],
    see: ['attr-media', 'link-stylesheet', 'link-preload', 'attr-blocking', 'css:mq-print', 'css:at-media'],
    kw: '렌더링 막는 CSS 렌더 블로킹 첫 화면 빠르게 인쇄용 css 나누기 조건부 스타일 모바일만 css',
    mdn: 'Web/HTML/Reference/Elements/link#media',
  },
  {
    id: 'rel-bookmark', name: 'rel="bookmark"', ko: '이 글만의 주소', cat: 'meta', lv: 3, kind: 'attr',
    easy: '글이 여러 개 늘어선 쪽에서, 이 링크가 바로 이 글 하나의 변하지 않는 주소라고 알려요. 글 제목이나 날짜에 건 링크에 적어요.',
    pro: '가리키는 것은 링크를 감싼 가장 가까운 article 이에요. article 이 없으면 링크가 든 구역의 글로 봐요. 댓글처럼 article 안에 article 이 있으면 안쪽 것의 주소가 돼요. a 와 area 에만 쓰고 head 의 link 에는 쓸 수 없어요. 브라우저의 즐겨찾기에 넣어 주는 기능이 아니에요. 브라우저는 아무 일도 하지 않고, 글을 모아 가는 프로그램이 읽어요.',
    tips: ['목록이 밀리면 바뀌는 주소에는 적지 않아요. /blog?page=2 가 아니라 /blog/jeju 처럼 그 글에만 붙은 주소여야 해요.', '더 보기 링크와 제목 링크가 같은 곳이면 제목 하나에만 적어도 넉넉해요.'],
    code: `<article>
  <h2><a href="/log/12" rel="bookmark">첫눈 온 강릉</a></h2>
  <p>아침부터 눈이 내렸어요.</p>
</article>
<article>
  <h2><a href="/log/11" rel="bookmark">전주의 골목</a></h2>
  <p>한 시간 넘게 걸었어요.</p>
</article>`,
    css: `article {
  width: 250px;
  margin: 0 0 14px;
  padding-left: 14px;
  border-left: 4px solid #3451c6;
}
h2 {
  margin: 0;
  font-size: 18px;
}
p { margin: 4px 0 0; }
a { color: #3451c6; }
[rel~="bookmark"]::after {
  content: attr(href);
  margin-left: 8px;
  color: #5b6070;
  font-size: 13px;
  font-weight: 400;
}`,
    attrs: [['rel', '링크와의 관계. 띄어쓰기로 여럿 적어요', 'bookmark'], ['href', '이 글 하나만의 주소', '/log/12']],
    see: ['article', 'attr-rel', 'link-canonical', 'link-rss', 'rel-tag'],
    kw: '퍼머링크 고유 주소 permalink 글 주소 블로그 목록 제목 링크 북마크 즐겨찾기 아님',
    mdn: 'Web/HTML/Reference/Attributes/rel#bookmark',
  },
  {
    id: 'rel-tag', name: 'rel="tag"', ko: '이 글에 붙인 꼬리표', cat: 'meta', lv: 3, kind: 'attr',
    easy: '글 아래에 다는 꼬리표 링크에 적어요. 이 글이 가리키는 쪽의 주제에 드는 글이라고 알려요.',
    pro: '꼬리표가 붙는 대상은 가까운 article 이 아니라 이 문서 전체예요. 그래서 글 하나를 보여 주는 쪽에 알맞고, 여러 글을 늘어놓은 목록에서는 어느 글의 꼬리표인지 나타내지 못해요. 사이트의 인기 꼬리표를 모아 둔 곳에도 적지 않아요. 그것은 지금 문서의 주제가 아니니까요. a 와 area 에만 써요. 브라우저가 따로 하는 일은 없어요.',
    tips: ['꼬리표는 목록(ul)으로 묶어요. 낭독기가 몇 개인지 먼저 알려 줘서 건너뛰기 쉬워요.', '# 기호를 글에 적으면 낭독기가 하나하나 읽어요. CSS 의 ::before 로 붙이고 대체 글을 비워요.'],
    code: `<h2>비 오는 날의 바닷길</h2>
<p>우산 하나로 두 시간을 걸었어요.</p>
<ul>
  <li><a href="/tag/jeju" rel="tag">제주</a></li>
  <li><a href="/tag/rain" rel="tag">비</a></li>
  <li><a href="/tag/walk" rel="tag">걷기</a></li>
</ul>`,
    css: `h2 {
  margin: 0 0 6px;
  font-size: 18px;
}
p { margin: 0 0 16px; }
ul {
  display: flex;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
[rel~="tag"] {
  display: block;
  padding: 10px 14px;
  border-radius: 99px;
  background: #dbe1ff;
  color: #1b1d22;
  text-decoration: none;
}
[rel~="tag"]::before {
  content: "#";
  content: "#" / "";
  color: #3451c6;
  font-weight: 700;
}`,
    attrs: [['rel', '링크와의 관계. 띄어쓰기로 여럿 적어요', 'tag'], ['href', '그 주제의 글을 모은 쪽', '/tag/jeju']],
    see: ['attr-rel', 'rel-bookmark', 'ul', 'meta-keywords', 'meta-og-article', 'css:content'],
    kw: '해시태그 링크 블로그 태그 꼬리표 주제 분류 태그 구름 키워드 링크 카테고리',
    mdn: 'Web/HTML/Reference/Attributes/rel#tag',
  },
  {
    id: 'rel-help', name: 'rel="help"', ko: '도움말로 가는 링크', cat: 'meta', lv: 3, kind: 'attr',
    easy: '칸 옆에 두는 도움말 링크에 적어요. 이 칸을 어떻게 채우는지 알려 주는 쪽으로 간다는 뜻이에요.',
    pro: 'a 에 적으면 링크를 감싼 부모 요소와 그 안의 것에 대한 도움말이 돼요. 그래서 칸과 링크를 한 p 나 div 로 함께 묶어요. head 의 link 에 적으면 문서 전체의 도움말이에요. 표준은 F1 같은 키를 눌렀을 때 이 쪽을 열어 줄 수도 있다고 하지만, 그렇게 하라고 정한 것은 아니에요. 화면에 물음표를 그려 주지도 않으니 모양은 CSS 로 직접 정해요.',
    tips: ['물음표 하나만 적으면 어디로 가는지 알 수 없어요. 무엇에 대한 도움말인지 글로 적어요.', '적던 폼이 날아가지 않게 새 창으로 열거나, 짧은 말이면 링크 대신 칸 밑에 바로 적어요.', '한두 문장짜리 설명은 aria-describedby 로 칸에 이어 줘요. 낭독기가 칸과 함께 읽어요.'],
    code: `<p>
  <label for="code">예약 번호</label>
  <input id="code" name="code">
  <a href="/help/code" target="_blank" rel="help">
    예약 번호 찾는 법
  </a>
</p>`,
    css: `p {
  width: 230px;
  margin: 0;
}
label {
  display: block;
  margin-bottom: 6px;
  font-weight: 700;
}
input {
  box-sizing: border-box;
  width: 100%;
  padding: 11px 12px;
  border: 1px solid #8a90a6;
  border-radius: 8px;
  font: inherit;
}
[rel~="help"] {
  display: inline-block;
  padding: 12px 0;
  color: #3451c6;
  cursor: help;
}
[rel~="help"]::before {
  content: "?";
  content: "?" / "";
  display: inline-block;
  width: 22px;
  margin-right: 8px;
  border-radius: 50%;
  background: #3451c6;
  color: #fff;
  font-weight: 700;
  line-height: 22px;
  text-align: center;
}`,
    attrs: [['rel', '링크와의 관계. 띄어쓰기로 여럿 적어요', 'help'], ['href', '도움말이 있는 쪽', '/help/code'], ['target', '적던 폼을 그대로 두고 새 창으로 열어요', '_blank']],
    see: ['attr-rel', 'attr-target', 'label', 'aria-describedby', 'css:cursor'],
    kw: '도움말 링크 물음표 아이콘 입력칸 설명 헬프 안내 폼 도움말 F1',
    mdn: 'Web/HTML/Reference/Attributes/rel#help',
  },
  {
    id: 'rel-author', name: 'rel="author"', ko: '쓴 사람으로 가는 링크', cat: 'meta', lv: 3, kind: 'attr',
    easy: '글쓴이의 이름에 건 링크에 적어요. 이 글을 쓴 사람을 더 알 수 있는 쪽으로 간다는 뜻이에요.',
    pro: 'a 에 적으면 가장 가까운 article 을 쓴 사람이고, 감싼 article 이 없으면 문서 전체를 쓴 사람이에요. head 의 link 에 적으면 늘 문서 전체예요. 주소는 소개 쪽이어도 되고 mailto: 로 시작하는 메일 주소여도 돼요. meta 의 author 는 이름만 글로 적는 자리이고 이것은 주소를 이어요. 옛 문서의 rev="made" 는 같은 뜻으로 읽어요.',
    tips: ['구글은 옛날에 이 값으로 검색 결과에 글쓴이 사진을 붙였지만 2014년에 그만뒀어요. 지금은 JSON-LD 의 author 를 읽어요.', '메일 주소를 그대로 적으면 광고 메일을 모으는 프로그램도 읽어 가요. 소개 쪽 주소가 나아요.'],
    code: `<article>
  <h2>비 오는 제주 사흘</h2>
  <p>
    <img src="weather.svg" alt="">
    <a href="/people/narae" rel="author">나래</a>
    <time datetime="2026-12-24">12월 24일</time>
  </p>
</article>`,
    css: `article {
  width: 250px;
  padding-bottom: 14px;
  border-bottom: 1px solid #c3c9dc;
}
h2 {
  margin: 0 0 14px;
  font-size: 22px;
}
p {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
}
img {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
}
[rel~="author"] {
  padding: 10px 0;
  color: #3451c6;
  font-weight: 700;
}
time { color: #5b6070; }`,
    attrs: [['rel', '링크와의 관계. 띄어쓰기로 여럿 적어요', 'author'], ['href', '쓴 사람을 소개하는 쪽이나 메일 주소', '/people/narae']],
    see: ['meta-author', 'address', 'article', 'rel-me', 'json-article'],
    kw: '글쓴이 링크 작성자 필자 소개 저자 프로필 링크 rev made 블로그 작가',
    mdn: 'Web/HTML/Reference/Attributes/rel#author',
  },
  {
    id: 'rel-search', name: 'rel="search"', ko: '사이트 안 찾기 알리기', cat: 'meta', lv: 3, kind: 'attr',
    easy: '이 사이트에서 글을 찾는 방법을 알려요. head 에 적어 두면 브라우저의 주소 막대에서 바로 이 사이트 안을 찾게 할 수 있어요.',
    pro: 'link 로 적고 OpenSearch 라는 XML 파일을 가리켜요. 그 파일에는 찾기의 이름(16자까지)과 {searchTerms} 가 든 주소를 적어요. 크롬은 첫 화면에서 이 줄을 보면 사이트를 검색 엔진 목록에 넣지만 꺼 둔 채로 둬요. 보는 사람이 설정에서 켜야 쓸 수 있어요. 본문의 a 에 적으면 찾기 화면으로 가는 링크라는 뜻이고, 이때 브라우저가 하는 일은 없어요.',
    tips: ['title 은 XML 안의 ShortName 과 똑같이 적어요.', 'XML 의 주소 속에 & 가 있으면 &amp; 로 적어요. 하나만 그대로 두어도 파일 전체를 못 읽어요.', '이것만 믿고 화면의 찾기 칸을 빼지 않아요. 이런 기능이 있는 줄 모르는 사람이 훨씬 많아요.'],
    code: `<head>
  <link
    rel="search"
    type="application/opensearchdescription+xml"
    title="여행 기록" href="/search.xml">
</head>
<body>
  <p class="bar"><b>여행 기록에서 찾기</b> 제주</p>
  <p><a href="/search" rel="search">찾기 화면으로 가기</a></p>
</body>`,
    css: `.bar {
  width: 240px;
  margin: 0 0 10px;
  padding: 7px;
  border: 2px solid #3451c6;
  border-radius: 99px;
  font-size: 15px;
}
b {
  display: inline-block;
  margin-right: 6px;
  padding: 6px 12px;
  border-radius: 99px;
  background: #3451c6;
  color: #fff;
  font-size: 13px;
}
a {
  display: inline-block;
  padding: 10px 0;
  color: #3451c6;
}`,
    attrs: [['rel', '링크와의 관계. 띄어쓰기로 여럿 적어요', 'search'], ['type', '가리키는 파일의 종류', 'application/opensearchdescription+xml'], ['title', '찾기의 이름. XML 안의 이름과 같게', '여행 기록'], ['href', '찾는 방법을 적은 XML 파일의 주소', '/search.xml']],
    see: ['search', 'role-search', 'make-search-form', 'input-search', 'attr-rel'],
    kw: '오픈서치 opensearch 주소창에서 사이트 검색 탭 키 검색 사이트 내 검색 검색 엔진 추가 osd.xml',
    mdn: 'Web/XML/Guides/OpenSearch',
  },
  {
    id: 'rel-external', name: 'rel="external"', ko: '바깥 사이트 표시', cat: 'meta', lv: 3, kind: 'attr',
    easy: '이 링크가 우리 사이트가 아닌 곳으로 나간다고 적어 둬요. 이 값을 골라 CSS 로 바깥 표시를 붙일 때 쓸모 있어요.',
    pro: '브라우저가 하는 일은 없어요. 새 창으로 열어 주지도, 주소를 숨겨 주지도 않아요. 새 창은 target 이, 원래 창을 지키는 일은 noopener 가, 온 곳을 숨기는 일은 noreferrer 가 맡아요. a, area, form 에 쓰고 link 에는 쓰지 못해요. 표시만 하려면 값을 하나하나 적는 대신 a[href^="https:"] 같은 CSS 선택자로 고르는 길도 있어요.',
    tips: ['옛날에는 표준을 지키려고 target 대신 이 값을 적고 JS 로 새 창을 열었어요. 그런 코드가 남아 있는지 보고 지워요.', '화살표 그림만으로는 낭독기가 몰라요. CSS 의 content 에 대체 글을 적거나 링크 글에 밝혀요.'],
    code: `<ul>
  <li><a href="/weather">오늘의 날씨</a></li>
  <li><a href="/trip">제주 여행</a></li>
  <li>
    <a href="https://example.com" rel="external">버스 시간표</a>
  </li>
</ul>`,
    css: `ul {
  width: 210px;
  margin: 0;
  padding: 0;
  list-style: none;
}
a {
  display: flex;
  justify-content: space-between;
  padding: 12px 4px;
  border-bottom: 1px solid #c3c9dc;
  color: #3451c6;
}
[rel~="external"] { color: #b3400a; }
[rel~="external"]::after {
  content: "↗";
  content: "↗" / "바깥 사이트";
  font-weight: 700;
}`,
    attrs: [['rel', '링크와의 관계. 띄어쓰기로 여럿 적어요', 'external · external noopener'], ['href', '바깥 사이트의 주소', 'https://example.com']],
    see: ['attr-rel', 'attr-target', 'rel-noopener', 'rel-nofollow', 'idea-link-safety'],
    kw: '외부 링크 표시 바깥 링크 아이콘 새 창 안 열림 아웃링크 화살표 외부 사이트 익스터널',
    mdn: 'Web/HTML/Reference/Attributes/rel#external',
  },
  {
    id: 'rel-opener', name: 'rel="opener"', ko: '새 창과 이어 두기', cat: 'meta', lv: 3, kind: 'attr',
    easy: '새 창에서 원래 창을 다룰 수 있게 둘 사이를 이어 둬요. 주소 찾기 창에서 고른 값을 원래 폼에 넣어 줄 때처럼 써요.',
    pro: 'target="_blank" 로 연 창은 요즘 브라우저가 저절로 끊어서 window.opener 가 null 이에요. 이 값을 적으면 새 창의 JS 가 window.opener 로 원래 창에 닿아요. 같은 사이트끼리면 원래 창의 요소까지 만지고, 다른 사이트면 postMessage 로 말을 보내거나 주소를 옮기는 정도만 돼요. 표준은 noopener 를 함께 적으면 끊는 쪽을 따르게 해요.',
    tips: ['우리 사이트의 쪽에만 적어요. 남의 사이트에 적으면 그쪽이 원래 창을 가짜 화면으로 옮길 수 있어요.', '서버가 Cross-Origin-Opener-Policy 를 보내면 이 값을 적어도 끊길 수 있어요. null 이 나오면 그 헤더를 봐요.', '값 하나만 받으면 되는 일은 dialog 로 같은 화면에서 여는 편이 쉬워요. 휴대폰에서는 창이 둘이면 헷갈려요.'],
    code: `<p>
  <label for="place">받을 곳</label>
  <input id="place" name="place" value="서울">
</p>
<a href="/find-place" target="_blank" rel="opener">
  새 창에서 주소 찾기
</a>`,
    css: `label {
  display: block;
  margin-bottom: 6px;
}
p { margin: 0; }
input {
  box-sizing: border-box;
  width: 170px;
  padding: 10px 12px;
  border: 2px solid #3451c6;
  border-radius: 8px;
  font: inherit;
}
/* 새 창에서 원래 칸으로 이어진 선 */
[rel~="opener"] {
  display: block;
  position: relative;
  width: 150px;
  margin: 22px 0 0 90px;
  padding: 24px 14px 14px;
  border: 1px solid #8a90a6;
  border-radius: 10px;
  background: linear-gradient(#dbe1ff 12px, transparent 12px);
  color: #3451c6;
}
[rel~="opener"]::before {
  content: "";
  position: absolute;
  top: -23px;
  left: -50px;
  width: 48px;
  height: 60px;
  border: solid #3451c6;
  border-width: 0 0 3px 3px;
  border-radius: 0 0 0 12px;
}`,
    attrs: [['rel', '링크와의 관계. 띄어쓰기로 여럿 적어요', 'opener'], ['target', '새 창으로 열기', '_blank']],
    see: ['rel-noopener', 'attr-target', 'js:window-open', 'js:post-message', 'dialog'],
    kw: 'window.opener null 부모 창 새 창에서 값 넘기기 팝업 주소 찾기 창 이어지기 오프너 opener 안됨',
    mdn: 'Web/HTML/Reference/Attributes/rel#opener',
  },
  {
    id: 'rel-privacy-policy', name: 'rel="privacy-policy" · rel="terms-of-service"', ko: '약관과 처리방침 링크', cat: 'meta', lv: 3, kind: 'attr',
    easy: '쪽 맨 아래의 링크 가운데 어느 것이 개인정보 처리방침이고 어느 것이 이용 약관인지 프로그램도 알아보게 적어요.',
    pro: 'privacy-policy 는 이 문서에서 정보를 어떻게 모으고 쓰는지 적은 쪽이고, terms-of-service 는 만든 쪽과 쓰는 사람 사이의 약속을 적은 쪽이에요. 둘 다 RFC 6903 에서 나온 이름이고 link, a, area 에 써요. 브라우저가 하는 일은 없고, 적었다고 법으로 할 일을 다 한 것도 아니에요. 한 쪽에 두 글이 다 있으면 # 뒤에 그 자리의 id 를 붙여 가리켜요.',
    tips: ['privacy 나 terms 처럼 줄여 적으면 다른 값이 돼요. 낱말 사이에 하이픈까지 그대로 적어요.', '새 약관으로 바꿔도 옛 약관을 볼 길을 남겨 둬요. 언제 것에 동의했는지 묻는 사람이 있어요.'],
    code: `<footer>
  <a href="/privacy" rel="privacy-policy">개인정보 처리방침</a>
  <a href="/terms" rel="terms-of-service">이용 약관</a>
  <p>나의 여행 기록</p>
</footer>`,
    css: `footer {
  display: grid;
  grid-template-columns: auto auto;
  width: 224px;
  padding: 10px 18px 16px;
  border-radius: 12px;
  background: #1b1d22;
}
a {
  padding: 12px 0;
  color: #fff;
}
[rel~="privacy-policy"] { font-weight: 700; }
p {
  grid-column: 1 / -1;
  margin: 0;
  padding-top: 10px;
  border-top: 1px solid #5b6070;
  color: #c3c9dc;
  font-size: 14px;
}`,
    attrs: [['rel="privacy-policy"', '정보를 모으고 쓰는 방법을 적은 쪽', '/privacy'], ['rel="terms-of-service"', '쓰는 사람과의 약속을 적은 쪽', '/terms']],
    see: ['footer', 'attr-rel', 'link-license', 'small', 'make-signup'],
    kw: '개인정보처리방침 이용약관 푸터 링크 약관 동의 프라이버시 정책 사이트 바닥',
    mdn: 'Web/HTML/Reference/Attributes/rel#privacy-policy',
  },
  {
    id: 'json-website', name: 'JSON-LD WebSite', ko: '검색에 뜨는 사이트 이름', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden',
    easy: '검색 결과에서 주소 위에 보일 사이트의 이름을 알려요. 첫 화면 한 쪽에만 적으면 돼요.',
    pro: '구글은 name 과 url 을 꼭 적으라고 하고, 줄인 이름이 있으면 alternateName 에 더 적으라고 해요. 적는 곳은 https://example.com/ 처럼 주소의 맨 앞, 곧 첫 화면이에요. 이름은 도메인이나 서브도메인마다 하나예요. example.com/blog 같은 아래 폴더에 다른 이름을 줄 수는 없어요. title 과 og:site_name 도 함께 살펴보니 모두 같은 이름으로 맞춰요. 적은 대로 나온다는 약속은 아니에요.',
    tips: ['옛 글에 나오는 SearchAction 은 검색 결과 안에 찾기 칸을 띄우던 것이에요. 구글이 그 기능을 없애서 새로 적지 않아도 돼요.', '이름을 바꿔도 바로 안 바뀌어요. 구글이 첫 화면을 다시 읽어 갈 때까지 기다려야 해요.', 'www 가 붙은 첫 화면이 따로 열린다면 두 곳에 같은 내용을 적어요.'],
    code: `<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "나의 여행 기록",
    "alternateName": "여행 기록",
    "url": "https://example.com/"
  }
</script>
<p>
  <img src="mountain.svg" alt="">
  <mark>나의 여행 기록</mark>
  <small>https://example.com</small>
</p>
<h3>비 오는 제주 사흘</h3>`,
    css: `p {
  display: grid;
  grid-template-columns: 44px 1fr;
  gap: 2px 12px;
  align-items: center;
  width: 250px;
  margin: 0;
}
img {
  grid-row: span 2;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
}
mark {
  justify-self: start;
  padding: 2px 6px;
  border-radius: 4px;
  background: #ffd65a;
  color: #1b1d22;
  font-weight: 700;
}
small { color: #5b6070; }
h3 {
  margin: 12px 0 0;
  color: #3451c6;
  font-weight: 400;
}`,
    attrs: [['@type', '무엇에 대한 정보인지', 'WebSite'], ['name', '사이트의 이름', '나의 여행 기록'], ['alternateName', '줄인 이름. 여럿이면 배열로', '여행 기록'], ['url', '첫 화면의 주소', 'https://example.com/']],
    parent: ['head', 'body'],
    see: ['idea-structured-data', 'meta-og-site-name', 'json-organization', 'title', 'idea-seo'],
    kw: '검색 결과 사이트 이름 안 나옴 도메인만 나옴 구글 사이트명 바꾸기 schema 구조화 데이터 SearchAction',
  },
  {
    id: 'json-organization', name: 'JSON-LD Organization', ko: '단체의 이름과 로고', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden',
    easy: '회사나 동아리 같은 단체의 이름, 로고, 연락처를 검색 엔진에 알려요. 첫 화면이나 단체 소개 쪽 하나에 적어요.',
    pro: '구글은 꼭 적어야 하는 칸을 두지 않았고, 맞는 칸을 되도록 많이 적으라고 해요. 이름이 같은 다른 단체와 가려내거나, 검색 결과에 보일 로고를 고르는 데 써요. 로고는 가로와 세로가 112픽셀보다 작지 않고 흰 바탕에서도 보여야 해요. sameAs 에는 그 단체를 소개하는 다른 사이트의 주소를 적어요. 여럿이면 배열로 적어요.',
    tips: ['사람이 찾아오는 가게나 센터라면 더 자세한 LocalBusiness 쪽을 적어요.', '흰 글씨뿐인 로고는 흰 바탕에 묻혀요. 바탕까지 칠한 그림을 따로 만들어요.', '모든 쪽에 되풀이해서 적지 않아도 돼요. 한 곳에 두면 고칠 때도 한 번이에요.'],
    code: `<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "하늘 여행 모임",
    "url": "https://example.com/",
    "logo": "https://example.com/logo.png",
    "sameAs": ["https://example.org/@sky"]
  }
</script>
<section>
  <img src="weather.svg" alt="하늘 여행 모임 로고">
  <h2>하늘 여행 모임</h2>
  <p>한 달에 한 번 함께 걸어요.</p>
  <a href="https://example.org/@sky">소식 보는 곳</a>
</section>`,
    css: `section {
  width: 240px;
  border: 1px solid #c3c9dc;
  border-radius: 14px;
  overflow: hidden;
}
img {
  display: block;
  width: 100%;
  height: 90px;
  object-fit: contain;
  background: #dbe1ff;
}
h2 {
  margin: 14px 16px 4px;
  font-size: 19px;
}
p {
  margin: 0 16px;
  color: #5b6070;
  font-size: 14px;
}
a {
  display: inline-block;
  padding: 12px 16px;
  color: #3451c6;
}`,
    attrs: [['name', '단체의 이름', '하늘 여행 모임'], ['logo', '로고 그림의 주소. 112픽셀부터', 'https://example.com/logo.png'], ['sameAs', '이 단체를 소개하는 다른 사이트의 주소'], ['telephone', '나라 번호까지 적은 전화번호', '+82-2-1234-5678']],
    parent: ['head', 'body'],
    see: ['idea-structured-data', 'json-local-business', 'json-website', 'address', 'rel-me'],
    kw: '회사 정보 검색 로고 안 나옴 지식 패널 단체 소개 sameAs schema 구조화 데이터 기업 정보',
  },
  {
    id: 'json-breadcrumb', name: 'JSON-LD BreadcrumbList', ko: '검색 결과의 길 표시', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden',
    easy: '이 쪽이 사이트의 어디쯤 있는지 차례로 알려요. 검색 결과에 긴 주소 대신 제주 › 숙소 같은 길이 보이게 돼요.',
    pro: '길의 한 칸이 ListItem 하나이고, position 은 1부터 세요. 구글은 적어도 두 칸은 있어야 읽어요. 칸마다 name 과 item(주소)을 적는데, 마지막 칸은 지금 쪽이라 item 을 빼도 돼요. 주소의 폴더를 그대로 옮기지 말고 사람이 찾아 들어오는 길을 적으라고 해요. 맨 앞의 첫 화면은 넣지 않아도 돼요. 구글은 이 길을 PC 의 검색 결과에서만 보여 줘요.',
    tips: ['이것을 적어도 화면에 길이 생기지는 않아요. 보는 사람이 쓸 길은 nav 로 따로 만들어요.', '한 상품이 두 갈래에 들면 BreadcrumbList 를 배열로 두 벌 적어도 돼요.', 'position 을 0부터 세거나 문자열로 적는 실수가 많아요. 1, 2, 3 을 따옴표 없이 적어요.'],
    code: `<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [{
      "@type": "ListItem",
      "position": 1,
      "name": "제주",
      "item": "https://example.com/jeju"
    }, {
      "@type": "ListItem",
      "position": 2,
      "name": "숙소"
    }]
  }
</script>
<small>example.com <mark>› 제주 › 숙소</mark></small>
<h3>바다가 보이는 숙소 다섯 곳</h3>
<p>창문을 열면 바로 파도 소리가 들려요.</p>`,
    css: `small {
  color: #5b6070;
  font-size: 15px;
}
mark {
  padding: 3px 6px;
  border-radius: 4px;
  background: #ffd65a;
  color: #1b1d22;
}
h3 {
  width: 270px;
  margin: 10px 0 6px;
  color: #3451c6;
  font-weight: 400;
}
p {
  width: 260px;
  margin: 0;
  font-size: 14px;
}`,
    attrs: [['itemListElement', '길의 칸들을 차례로 담은 배열'], ['position', '몇 번째 칸인지. 1부터 세요', '1'], ['name', '그 칸의 이름', '제주'], ['item', '그 칸의 주소. 마지막 칸은 빼도 돼요', 'https://example.com/jeju']],
    parent: ['head', 'body'],
    see: ['make-breadcrumb', 'idea-structured-data', 'nav', 'ol', 'link-canonical'],
    kw: '빵부스러기 브레드크럼 경로 표시 검색 결과 주소 대신 길 breadcrumb schema 현재 위치',
  },
  {
    id: 'json-article', name: 'JSON-LD Article', ko: '글의 제목과 날짜', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden',
    easy: '이 쪽이 글이라는 것과 제목, 쓴 사람, 올린 날을 검색 엔진에 또렷이 알려요. 블로그 글이나 기사에 적어요.',
    pro: '블로그 글이면 BlogPosting, 뉴스 기사면 NewsArticle 로 더 좁혀 적어도 돼요. 구글은 꼭 적어야 하는 칸을 두지 않았고 headline, image, datePublished, dateModified, author 를 권해요. 날짜에는 +09:00 같은 시간대를 붙여요. 안 붙이면 구글 로봇이 있는 곳의 시각으로 읽어서 하루가 어긋날 수 있어요. 쓴 사람이 여럿이면 한 칸에 이어 적지 말고 author 를 배열로 나눠요.',
    tips: ['author 의 name 에는 이름만 적어요. 글 나래, 기자 나래처럼 붙이는 말은 빼요.', '오타 하나 고치고 dateModified 를 오늘로 바꾸지 않아요. 내용이 정말 달라졌을 때만 바꿔요.', '화면에 보이는 제목, 날짜와 같아야 해요. 글을 고칠 때 둘 다 한 자료에서 나오게 만들어요.'],
    code: `<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "비 오는 제주 사흘",
    "datePublished": "2026-12-24T09:00+09:00",
    "author": { "@type": "Person", "name": "나래" }
  }
</script>
<article>
  <h2>비 오는 제주 사흘</h2>
  <p>
    나래, <time datetime="2026-12-24">2026년 12월 24일</time>
  </p>
  <p>첫날부터 비가 왔어요. 우산을 쓰고 바닷길을 걸었어요.</p>
</article>`,
    css: `article { width: 260px; }
h2 {
  margin: 0;
  padding-bottom: 10px;
  border-bottom: 4px solid #3451c6;
  font-size: 25px;
}
h2 + p {
  color: #3451c6;
  font-size: 14px;
  font-weight: 700;
}
p { margin: 10px 0 0; }`,
    attrs: [['@type', '글의 종류', 'Article · BlogPosting · NewsArticle'], ['headline', '글의 제목', '비 오는 제주 사흘'], ['datePublished', '처음 올린 때. 시간대까지', '2026-12-24T09:00+09:00'], ['dateModified', '내용을 고친 때'], ['author', '쓴 사람. Person 이나 Organization'], ['image', '글을 대표하는 그림의 주소']],
    parent: ['head', 'body'],
    see: ['idea-structured-data', 'article', 'meta-og-article', 'rel-author', 'time'],
    kw: '블로그 글 기사 구조화 데이터 검색 날짜 틀림 작성자 표시 BlogPosting NewsArticle schema',
  },
  {
    id: 'json-faq', name: 'JSON-LD FAQPage', ko: '자주 묻는 질문 정보', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden',
    easy: '질문과 답이 짝지어 있는 쪽이라고 알려요. 예전에는 구글 검색 결과에 질문이 펼쳐졌지만, 2026년 5월 7일부터는 나오지 않아요.',
    pro: '구글은 2023년에 이 표시를 정부와 건강 쪽의 큰 사이트로 줄였고, 2026년 5월에 아예 없앤 뒤 안내 문서도 내렸어요. schema.org 의 낱말로는 그대로 남아 있어서 적어도 틀린 것은 아니에요. 다만 구글 검색의 모습을 바꾸려고 새로 적을 까닭은 없어요. 질문은 Question 의 name 에, 답은 acceptedAnswer 의 text 에 적고, 둘 다 화면에도 보이는 글이어야 해요.',
    tips: ['예전에 적어 둔 것을 서둘러 지우지 않아도 돼요. 검색에 보이는 효과만 없어졌어요.', '이것을 꼭 넣으라는 글을 만나면 쓴 날을 봐요. 2026년 5월보다 앞선 안내가 많이 남아 있어요.', '사람에게 쓸모 있는 것은 화면의 질문 목록이에요. details 와 summary 로 만들어요.'],
    code: `<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [{
      "@type": "Question",
      "name": "비가 와도 가나요?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "네, 우산을 챙겨 오세요."
      }
    }]
  }
</script>
<details open>
  <summary>비가 와도 가나요?</summary>
  <p>네, 우산을 챙겨 오세요.</p>
</details>`,
    css: `details {
  width: 250px;
  border-radius: 12px;
  background: #dbe1ff;
  color: #1b1d22;
}
summary {
  padding: 14px 16px;
  font-weight: 700;
}
p {
  margin: 0;
  padding: 14px 16px;
  border-top: 2px solid #fff;
}
p::before {
  content: "답 ";
  color: #3451c6;
  font-weight: 700;
}`,
    attrs: [['mainEntity', '질문들을 담은 배열'], ['Question', '질문 하나. name 에 질문을 적어요'], ['acceptedAnswer', '그 질문의 답. text 에 적어요']],
    parent: ['head', 'body'],
    see: ['make-faq', 'make-faq-page', 'details', 'idea-structured-data', 'idea-seo'],
    kw: 'FAQ 리치 결과 안 나옴 사라짐 자주 묻는 질문 검색 노출 schema 질문 답 구조화 데이터 2026',
  },
  {
    id: 'json-event', name: 'JSON-LD Event', ko: '행사의 날짜와 장소', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden',
    easy: '공연이나 모임이 언제 어디서 열리는지 검색 엔진에 알려요. 행사 하나를 소개하는 쪽마다 하나씩 적어요.',
    pro: '구글이 꼭 적으라는 칸은 name, startDate, location 이고, location 에는 주소까지 있어야 해요. 다만 구글의 행사 찾기는 정해진 나라와 언어에서만 나오고, 그 목록에 한국은 없어요(2026년 12월). 취소되면 지우지 말고 eventStatus 를 EventCancelled 로 바꿔요. 날짜와 장소는 그대로 둬요. 미뤄졌는데 새 날을 모르면 EventPostponed 로 적어요.',
    tips: ['시각에는 +09:00 을 붙여요. 외국에서 찾는 사람에게도 바른 때로 보여요.', '시각을 아직 모르면 2026-12-31 처럼 날짜만 적어요. 00:00 을 채워 넣으면 한밤에 여는 행사가 돼요.', '온라인으로만 여는 행사는 구글의 행사 찾기에 나오지 않아요.'],
    code: `<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": "강릉 해맞이",
    "startDate": "2026-12-31T23:00+09:00",
    "location": {
      "@type": "Place",
      "name": "강릉 바닷가",
      "address": "강원특별자치도 강릉시 바닷길 12"
    }
  }
</script>
<section>
  <time datetime="2026-12-31T23:00">12월 <b>31</b> 밤 11시</time>
  <h2>강릉 해맞이 <small>강릉 바닷가</small></h2>
</section>`,
    css: `section {
  display: flex;
  gap: 16px;
  align-items: center;
}
time {
  width: 76px;
  padding: 12px 0;
  border-radius: 12px;
  background: #b3400a;
  color: #fff;
  font-size: 14px;
  text-align: center;
}
b {
  display: block;
  font-size: 34px;
  line-height: 1.2;
}
h2 {
  margin: 0;
  font-size: 21px;
}
small {
  display: block;
  margin-top: 6px;
  font-size: 15px;
  font-weight: 400;
}`,
    attrs: [['name', '행사의 이름', '강릉 해맞이'], ['startDate', '시작하는 때', '2026-12-31T23:00+09:00'], ['endDate', '끝나는 때'], ['location', '열리는 곳. name 과 address 를 적어요'], ['eventStatus', '취소나 미뤄짐', 'https://schema.org/EventCancelled']],
    parent: ['head', 'body'],
    see: ['idea-structured-data', 'attr-microdata', 'time', 'json-local-business', 'address'],
    kw: '행사 공연 모임 일정 검색 노출 취소된 행사 표시 schema 이벤트 구조화 데이터 콘서트',
  },
  {
    id: 'json-recipe', name: 'JSON-LD Recipe', ko: '만드는 법과 걸리는 시간', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden',
    easy: '요리 쪽에서 재료, 차례, 걸리는 시간을 검색 엔진에 알려요. 결과에 사진과 시간이 함께 보일 수 있어요.',
    pro: '구글이 꼭 적으라는 것은 name 과 image 예요. 시간은 PT15M 처럼 적어요. PT 뒤에 숫자를 두고 시간은 H, 분은 M 을 붙여서 한 시간 반이면 PT1H30M 이에요. 준비하는 prepTime 과 불에 올리는 cookTime 은 함께 적고, 아니면 totalTime 하나로 적어요. 재료는 한 가지를 한 칸에, 만드는 차례는 HowToStep 으로 하나씩 나눠요. 먹을 것이 아닌 만들기에는 쓰지 않아요.',
    tips: ['걸리는 시간에 15분이라고 적으면 못 읽어요. PT15M 꼴로 적고 화면에만 우리말로 보여 줘요.', '만드는 차례 글에 1단계 같은 번호를 붙이지 않아요. 배열의 차례가 번호예요.', '사진은 다 만든 음식이어야 해요. 재료 사진이나 로고는 맞지 않아요.'],
    code: `<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Recipe",
    "name": "따뜻한 귤차",
    "image": "https://example.com/tea.jpg",
    "totalTime": "PT15M",
    "recipeIngredient": ["귤 3개", "꿀 2큰술", "물 500ml"]
  }
</script>
<section>
  <h2>따뜻한 귤차</h2>
  <p><time datetime="PT15M">15분</time>이면 돼요</p>
  <ul>
    <li>귤 3개</li> <li>꿀 2큰술</li> <li>물 500ml</li>
  </ul>
</section>`,
    css: `section {
  display: grid;
  grid-template-columns: 96px 130px;
  gap: 6px 18px;
}
/* 귤차 한 잔 */
section::before {
  content: "";
  grid-row: span 3;
  align-self: center;
  box-sizing: border-box;
  width: 96px;
  height: 96px;
  border: 10px solid #dbe1ff;
  border-radius: 50%;
  background: #f2a03d;
}
h2 {
  margin: 0;
  font-size: 20px;
}
p { margin: 0; }
time {
  color: #b3400a;
  font-weight: 700;
}
ul {
  margin: 0;
  padding-left: 18px;
}`,
    attrs: [['name', '음식의 이름', '따뜻한 귤차'], ['image', '다 만든 음식 사진의 주소'], ['totalTime', '모두 걸리는 시간', 'PT15M · PT1H30M'], ['recipeIngredient', '재료. 한 가지에 한 칸'], ['recipeInstructions', '만드는 차례. HowToStep 을 차례로']],
    parent: ['head', 'body'],
    see: ['make-recipe', 'idea-structured-data', 'time', 'json-article', 'ol'],
    kw: '레시피 요리법 조리 시간 PT15M 검색 결과 사진 재료 목록 schema 요리 블로그 구조화 데이터',
  },
  {
    id: 'json-product', name: 'JSON-LD Product', ko: '상품의 값과 재고', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden',
    easy: '상품 하나를 파는 쪽에서 이름, 값, 재고를 검색 엔진에 알려요. 결과에 값이나 별점이 함께 보일 수 있어요.',
    pro: '구글은 name 과 함께 offers(값), review(후기), aggregateRating(별점 평균) 가운데 적어도 하나를 적으라고 해요. price 에는 쉼표와 원을 뺀 숫자만 적고, 어느 나라 돈인지는 priceCurrency 에 KRW 로 적어요. 재고는 availability 에 InStock 이나 OutOfStock 으로 적어요. 한 쪽에 상품 하나일 때 쓰는 것이라, 여러 상품을 늘어놓은 목록에는 맞지 않아요.',
    tips: ['값을 바꾸면 여기도 함께 바뀌어야 해요. 화면과 다른 값이 검색 결과에 남으면 손님이 가장 먼저 알아채요.', '받지도 않은 별점을 적지 않아요. 구글이 규칙을 어긴 것으로 보고 그 사이트의 표시를 뺄 수 있어요.', '달러처럼 소수점이 있는 돈은 29.90 처럼 점으로 적어요. 쉼표를 쓰지 않아요.'],
    code: `<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "접는 여행 우산",
    "offers": {
      "@type": "Offer",
      "price": 18000,
      "priceCurrency": "KRW",
      "availability": "https://schema.org/InStock"
    }
  }
</script>
<section>
  <h2>접는 여행 우산</h2>
  <p><strong>18,000원</strong> 재고 있음</p>
</section>`,
    css: `section {
  width: 210px;
  padding: 16px;
  border: 1px solid #c3c9dc;
  border-radius: 14px;
}
/* 펼친 우산 */
section::before {
  content: "";
  display: block;
  width: 130px;
  height: 65px;
  margin: 0 auto 16px;
  border-radius: 130px 130px 0 0;
  background: repeating-conic-gradient(
    from -90deg at 50% 100%,
    #3451c6 0 36deg,
    #8fa4f2 36deg 72deg
  );
}
h2 {
  margin: 0 0 6px;
  font-size: 17px;
}
p {
  margin: 0;
  color: #4f7a5a;
  font-size: 14px;
}
strong {
  margin-right: 8px;
  color: #b3400a;
  font-size: 20px;
}`,
    attrs: [['offers', '파는 조건. Offer 하나나 여럿'], ['price', '숫자만 적은 값', '18000'], ['priceCurrency', '어느 나라 돈인지', 'KRW · USD'], ['availability', '재고', 'https://schema.org/InStock'], ['aggregateRating', '별점의 평균과 후기 수']],
    parent: ['head', 'body'],
    see: ['idea-structured-data', 'css:make-product-card', 'make-checkout-page', 'json-organization', 'js:json-stringify'],
    kw: '쇼핑몰 상품 가격 검색 결과 별점 재고 표시 품절 schema 구조화 데이터 리치 결과 KRW',
  },
  {
    id: 'json-local-business', name: 'JSON-LD LocalBusiness', ko: '가게의 주소와 여는 때', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden',
    easy: '사람이 찾아오는 가게나 센터의 주소, 전화번호, 여는 시간을 검색 엔진에 알려요. 오시는 길을 적은 쪽에 넣어요.',
    pro: '구글이 꼭 적으라는 것은 name 과 address 예요. @type 은 되도록 좁혀 적어요. 식당이면 Restaurant, 여행 안내소면 TouristInformationCenter 예요. 여는 때가 요일마다 다르면 openingHoursSpecification 을 여러 벌 적어요. 밤 6시에 열어 새벽 3시에 닫으면 하루치 한 벌에 18:00 과 03:00 을 적어요. 온종일 쉬는 날은 opens 와 closes 를 모두 00:00 으로 적어요.',
    tips: ['전화번호는 +82 부터 적어요. 앞의 0 은 빼고 +82-64-123-4567 처럼 이어요.', '명절에 쉬는 날은 화면의 안내문만 바꾸고 여기를 잊기 쉬워요. validFrom 과 validThrough 로 그 기간만 따로 적어요.', '지도 앱에 나오는 가게 정보는 이것으로 바뀌지 않아요. 지도 서비스에 따로 등록해요.'],
    code: `<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "TouristInformationCenter",
    "name": "제주 여행자 센터",
    "address": "제주특별자치도 제주시 바닷길 12",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Saturday", "Sunday"],
      "opens": "10:00",
      "closes": "17:00"
    }
  }
</script>
<h2>제주 여행자 센터</h2>
<address>제주시 바닷길 12</address>
<p>토요일, 일요일 <b>10:00 ~ 17:00</b></p>`,
    css: `h2 {
  width: 250px;
  margin: 0;
  padding: 12px 0;
  border-radius: 10px 10px 0 0;
  background: #4f7a5a;
  color: #fff;
  font-size: 18px;
  text-align: center;
}
address, p {
  box-sizing: border-box;
  width: 250px;
  margin: 0;
  padding: 12px 16px;
  border: solid #4f7a5a;
  border-width: 0 2px;
  font-style: normal;
}
p {
  padding-top: 0;
  border-bottom-width: 2px;
  border-radius: 0 0 10px 10px;
}
b {
  display: block;
  margin-top: 4px;
  font-size: 24px;
}`,
    attrs: [['@type', '가게의 종류. 좁을수록 좋아요', 'Restaurant · Store · TouristInformationCenter'], ['address', '찾아올 주소'], ['telephone', '나라 번호부터 적은 전화번호', '+82-64-123-4567'], ['openingHoursSpecification', '여는 요일과 시각'], ['geo', '위도와 경도. 소수점 아래로 적어도 다섯 자리']],
    parent: ['head', 'body'],
    see: ['idea-structured-data', 'address', 'make-contact-page', 'json-organization', 'make-contact-card'],
    kw: '가게 정보 영업시간 매장 주소 오시는 길 지역 가게 휴무일 schema 구조화 데이터 전화번호',
  },
  {
    id: 'auto-street-address', name: 'autocomplete="address-line1"', ko: '두 칸으로 나눈 주소', cat: 'autofill', lv: 2, kind: 'attr',
    easy: '주소를 도로 이름 칸과 동, 호수 칸으로 나눠 받을 때 적어요. 저장해 둔 주소가 줄마다 나뉘어 제 칸에 들어가요.',
    pro: '한 칸에 다 받는 street-address 를 줄로 쪼갠 값이에요. 세 줄까지 있어서 address-line3 도 써요. 저장된 주소가 한 줄뿐이면 둘째 칸은 빈 채로 남아요. 그러니 둘째 칸은 required 로 막지 않아요. 도시와 시, 도는 이 줄에 들어 있지 않고 address-level1, address-level2 로 따로 받아요. 줄바꿈을 담을 수 없는 input 에는 street-address 보다 이쪽이 맞아요.',
    tips: ['street-address 와 address-line1 을 한 폼에 섞어 적지 않아요. 같은 주소가 두 번 들어가요.', '주소 찾기 창을 쓰면 그 결과는 첫 칸에 넣고, 커서를 둘째 칸으로 옮겨 줘요.', '한국 주소를 외국 꼴로 저장해 둔 사람도 있어요. 채워진 뒤에도 고칠 수 있게 칸을 열어 둬요.'],
    code: `<form action="#" method="post">
  <p>
    <label for="line1">도로명 주소</label>
    <input id="line1" name="line1"
      autocomplete="address-line1" required>
  </p>
  <p>
    <label for="line2">동, 호수 (없으면 비워요)</label>
    <input id="line2" name="line2"
      autocomplete="address-line2">
  </p>
</form>`,
    css: `form { width: 240px; }
${FORM}
/* 저장된 주소가 두 칸에 나뉘어 들어간 모습을 흉내 내요 */
p {
  margin: 0 0 8px;
  padding: 6px 12px 8px;
  border-left: 5px solid #3451c6;
  background: #dbe1ff;
  color: #1b1d22;
}
p::after {
  display: block;
  margin-top: 4px;
  color: #3451c6;
  font-weight: 700;
}
p:has([autocomplete="address-line1"])::after { content: "↑ 바닷길 12"; }
p:has([autocomplete="address-line2"])::after { content: "↑ 하늘 빌라 302호"; }`,
    attrs: [['address-line1', '주소의 첫 줄. 도로 이름과 번호'], ['address-line2', '주소의 둘째 줄. 동, 층, 호수'], ['address-line3', '주소의 셋째 줄'], ['street-address', '나누지 않고 한 칸에 받을 때. textarea 에 적어요']],
    see: ['auto-address', 'auto-postal-code', 'auto-country', 'make-address-form', 'attr-autocomplete'],
    kw: '상세 주소 칸 동 호수 도로명 주소 두 줄 주소 나누기 address-line1 배송지 자동 입력',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#address-line1',
  },
  {
    id: 'auto-postal-code', name: 'autocomplete="postal-code"', ko: '우편번호 저절로 채우기', cat: 'autofill', lv: 2, kind: 'attr',
    easy: '저장해 둔 주소에서 우편번호만 꺼내 채워 줘요. 다섯 자리 번호를 외우지 않아도 돼요.',
    pro: '우편번호는 수가 아니라 글자예요. type="number" 로 받으면 수로 셈할 때 04524 의 앞 0 이 사라지고, 위아래 단추까지 생겨요. 그래서 type 은 그대로 두고 inputmode="numeric" 으로 숫자판만 띄워요. 영국의 SW1A 1AA 처럼 글자가 섞인 나라도 있어요. 외국 주소도 받는다면 inputmode 와 숫자만 받는 pattern 을 빼요. 미국에서 ZIP code 라고 부르는 것도 이 값이에요.',
    tips: ['zip 이나 zipcode 는 없는 값이에요. 칸의 name 은 마음대로 지어도 autocomplete 는 postal-code 로 적어요.', '옛 여섯 자리 번호가 저장된 사람도 있어요. maxlength 로 자르지 말고 틀렸다고 알려 줘요.', '저절로 채워져도 주소 찾기를 다시 하지 않게 해요. 채워진 값으로 다음 칸까지 이어 가요.'],
    code: `<form action="#" method="post">
  <label for="zip">우편번호</label>
  <input id="zip" name="zip" inputmode="numeric"
    pattern="[0-9]{5}" title="숫자 다섯 자리"
    autocomplete="postal-code" placeholder="04524" required>
</form>`,
    css: `${FORM}
/* 편지 봉투의 우편번호 자리 */
form {
  width: 230px;
  padding: 58px 20px 20px;
  border: 1px solid #c3c9dc;
  background: linear-gradient(150deg, #dbe1ff 34%, #fff 34.5%);
  box-shadow: 0 4px 12px rgb(0 0 0 / 0.15);
  color: #1b1d22;
}
input {
  border: 2px solid #b3400a;
  font-size: 24px;
  letter-spacing: 10px;
}`,
    attrs: [['autocomplete', '채울 값의 종류', 'postal-code · shipping postal-code'], ['inputmode', '숫자판을 띄워요', 'numeric'], ['pattern', '받을 꼴', '[0-9]{5}']],
    see: ['auto-address', 'auto-street-address', 'attr-inputmode', 'attr-pattern', 'make-address-form'],
    kw: '우편번호 자동 입력 zip zipcode 앞 0 사라짐 다섯 자리 숫자 칸 우편 번호 칸',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#postal-code',
  },
  {
    id: 'auto-country', name: 'autocomplete="country"', ko: '나라 저절로 고르기', cat: 'autofill', lv: 3, kind: 'attr',
    easy: '나라를 고르는 목록에서 저장해 둔 나라를 골라 줘요. 이백 개쯤 되는 목록을 내려가며 찾지 않아도 돼요.',
    pro: 'country 는 KR, JP 같은 두 글자 나라 번호이고, country-name 은 사람이 읽는 나라 이름이에요. 목록(select)이면 option 의 value 에 두 글자 번호를 적고 country 를 써요. 글로 적는 칸이면 country-name 을 써요. 번호는 ISO 3166-1 이라는 표준을 따라서 한국은 KR 이에요. 한국어를 뜻하는 ko 와 헷갈리기 쉬워요. 전화의 나라 번호 +82 는 tel-country-code 라는 다른 값이에요.',
    tips: ['value 에 1, 2 같은 내부 번호를 적어 두면 어느 나라인지 못 알아볼 수 있어요. 두 글자 번호로 바꿔요.', '나라에 따라 우편번호와 주소의 꼴이 달라져요. 주소보다 먼저 고르게 둬요.', '고르면 폼을 새로 그리는 사이트는 조심해요. 이미 채워진 다른 칸이 지워지기도 해요.'],
    code: `<form action="#" method="post">
  <label for="country">어디로 보낼까요</label>
  <select id="country" name="country"
    autocomplete="country" size="4">
    <option value="KR" selected>대한민국</option>
    <option value="JP">일본</option>
    <option value="FR">프랑스</option>
    <option value="CA">캐나다</option>
  </select>
</form>`,
    css: `form { width: 220px; }
label {
  display: block;
  margin-bottom: 8px;
}
select {
  width: 100%;
  padding: 6px;
  border: 1px solid #8a90a6;
  border-radius: 10px;
  font: inherit;
}
option {
  display: flex;
  justify-content: space-between;
  padding: 7px 10px;
  border-radius: 6px;
}
option::after {
  content: attr(value);
  opacity: 0.7;
}`,
    attrs: [['country', '두 글자 나라 번호. select 에 알맞아요', 'KR'], ['country-name', '나라 이름. 글로 적는 칸에 알맞아요', '대한민국']],
    see: ['select', 'option', 'auto-address', 'auto-tel', 'js:intl-display-names'],
    kw: '국가 선택 자동 나라 목록 KR 국가 코드 ISO 3166 country-name 해외 배송 나라 고르기',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#country',
  },
  {
    id: 'auto-given-name', name: 'autocomplete="given-name"', ko: '성과 이름 나눠 채우기', cat: 'autofill', lv: 2, kind: 'attr',
    easy: '성 칸과 이름 칸이 따로 있을 때 적어요. 항공권처럼 여권에 적힌 대로 나눠 받아야 하는 폼에서 써요.',
    pro: 'family-name 이 성이고 given-name 이 이름이에요. first name, last name 은 나라마다 앞뒤가 달라서, 값의 이름이 자리 대신 뜻으로 되어 있어요. 그래서 한국 폼처럼 성을 먼저 두어도 값만 맞으면 제자리에 들어가요. 가운데 이름은 additional-name, 님이나 박사 같은 부름말은 honorific-prefix 와 honorific-suffix 예요. 나눌 까닭이 없으면 name 한 칸이 가장 나아요.',
    tips: ['firstname 이나 last-name 은 없는 값이에요. 적어도 아무 종류로도 알아보지 못해요.', '성이 두 글자인 사람도, 성이 없는 나라의 사람도 있어요. 한 글자만 받게 막지 않아요.', '여권 영문 이름을 받는 칸이면 저장된 한글 이름이 들어올 수 있어요. 영문으로 적으라고 칸 옆에 써 둬요.'],
    code: `<form action="#" method="post">
  <p>
    <label for="family">성</label>
    <input id="family" name="family"
      autocomplete="family-name" placeholder="김" required>
  </p>
  <p>
    <label for="given">이름</label>
    <input id="given" name="given"
      autocomplete="given-name" placeholder="하늘" required>
  </p>
</form>`,
    css: `${FORM}
/* 비행기 표처럼 가운데를 뜯는 선 */
form {
  display: grid;
  grid-template-columns: 78px 150px;
  border: 1px solid #3451c6;
  border-radius: 14px;
  background: linear-gradient(#3451c6 26px, #fff 26px);
  color: #1b1d22;
}
p {
  margin: 0;
  padding: 38px 12px 16px;
}
p + p { border-left: 2px dashed #3451c6; }`,
    attrs: [['family-name', '성', '김'], ['given-name', '이름', '하늘'], ['additional-name', '가운데 이름'], ['honorific-prefix', '이름 앞에 붙이는 부름말', 'Dr.']],
    see: ['auto-name', 'attr-autocomplete', 'attr-placeholder', 'auto-nickname', 'input-text'],
    kw: '성 이름 따로 first name last name 영문 이름 여권 이름 항공권 이름 칸 나누기 성씨',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#given-name',
  },
  {
    id: 'auto-cc-exp', name: 'autocomplete="cc-exp"', ko: '카드 유효 기간 채우기', cat: 'autofill', lv: 3, kind: 'attr',
    easy: '저장해 둔 카드가 언제까지 쓸 수 있는지를 채워 줘요. 한 칸이면 cc-exp, 월과 년을 나누면 두 값을 따로 적어요.',
    pro: 'cc-exp 는 월과 년을 함께, cc-exp-month 는 월만, cc-exp-year 는 년만이에요. 표준에서 월은 1부터 12까지의 수, 년은 2027 같은 네 자리로 봐요. 그래서 년 목록의 value 는 27 보다 2027 로 두는 편이 안전해요. 한 칸으로 받으면 카드에 적힌 월, 년 차례 그대로 치면 돼서 손이 덜 가요. 12/27 과 12/2027 이 모두 들어올 수 있으니 서버가 둘 다 읽게 해요.',
    tips: ['maxlength="5" 로 막으면 12/2027 이 12/20 으로 잘려요. 그러면 2020년에 끝난 카드가 돼요.', '빗금은 사람이 치게 하지 말고 없어도 받아요. 숫자판에는 빗금이 없는 휴대폰이 많아요.', '두 칸으로 나눌 때 년, 월로 뒤집지 않아요. 카드에는 월이 먼저 적혀 있어요.'],
    code: `<form action="#" method="post">
  <fieldset>
    <legend>유효 기간</legend>
    <input name="exp" inputmode="numeric" autocomplete="cc-exp"
      aria-label="월과 년" placeholder="12/27">
  </fieldset>
  <fieldset>
    <legend>나눠 받으면</legend>
    <input name="month" inputmode="numeric" placeholder="12"
      autocomplete="cc-exp-month" aria-label="월">
    <input name="year" inputmode="numeric" placeholder="2027"
      autocomplete="cc-exp-year" aria-label="년">
  </fieldset>
</form>`,
    css: `${FORM}
fieldset {
  display: flex;
  gap: 8px;
  box-sizing: border-box;
  width: 240px;
  margin: 0 0 12px;
  padding: 8px 14px 14px;
  border: 2px solid #3451c6;
  border-radius: 12px;
}
legend {
  padding: 0 6px;
  color: #3451c6;
  font-weight: 700;
}
input {
  min-width: 0;
  font-size: 20px;
  text-align: center;
}`,
    attrs: [['cc-exp', '월과 년을 한 칸에', '12/27'], ['cc-exp-month', '월만', '12'], ['cc-exp-year', '년만', '2027']],
    see: ['auto-cc', 'auto-cc-csc', 'make-payment-form', 'attr-inputmode', 'input-month'],
    kw: '카드 만료일 유효기간 월 년 칸 mm/yy 만료 날짜 잘림 결제 폼 expiry 카드 기간',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#cc-exp',
  },
  {
    id: 'auto-cc-csc', name: 'autocomplete="cc-csc"', ko: '카드 보안 코드 칸', cat: 'autofill', lv: 3, kind: 'attr',
    easy: '카드 뒷면의 세 자리 숫자를 적는 칸이라고 알려요. 카드 번호나 비밀번호가 잘못 들어가는 일을 막아 줘요.',
    pro: 'CVC, CVV, CID 처럼 카드 회사마다 부르는 이름이 다르지만 값은 cc-csc 하나예요. 대개 뒷면의 세 자리이고, 앞면에 네 자리가 적힌 카드도 있어요. 카드를 채워도 이 칸은 비어 있는 일이 많아요. 저장해 두지 않은 사람이 많고, 다시 확인하려고 남겨 두기도 해요. 결제가 끝난 뒤에 이 번호를 서버에 남기는 일은 카드 업계의 보안 규정이 금지해요.',
    tips: ['type="password" 로 가리면 비밀번호 관리자가 저장하겠냐고 물어보거나 비밀번호를 넣기도 해요. 글자 칸으로 둬요.', '세 자리로 못 박지 않아요. maxlength 는 4로 둬요.', '어디에 적힌 숫자인지 모르는 사람이 많아요. 칸 옆에 카드 뒷면 그림이나 짧은 말을 둬요.'],
    code: `<form action="#" method="post">
  <label for="csc">카드 뒷면의 세 자리</label>
  <input id="csc" name="csc" inputmode="numeric"
    maxlength="4" placeholder="123"
    autocomplete="cc-csc" required>
</form>`,
    css: `/* 카드 뒷면: 까만 띠와 서명 자리 */
form {
  display: grid;
  grid-template-columns: 1fr 74px;
  gap: 10px;
  align-items: center;
  width: 220px;
  padding: 74px 18px 24px;
  border-radius: 16px;
  background: linear-gradient(
    #8fa4f2 20px,
    #1b1d22 20px 56px,
    #8fa4f2 56px
  );
  color: #1b1d22;
}
label { font-size: 14px; }
input {
  box-sizing: border-box;
  width: 100%;
  padding: 10px 0;
  border: 3px solid #b3400a;
  border-radius: 8px;
  background: #fff;
  color: #1b1d22;
  font: inherit;
  font-size: 20px;
  text-align: center;
}`,
    attrs: [['autocomplete', '채울 값의 종류', 'cc-csc'], ['inputmode', '숫자판을 띄워요', 'numeric'], ['maxlength', '네 자리 카드도 있어요', '4']],
    see: ['auto-cc', 'auto-cc-exp', 'make-payment-form', 'attr-maxlength', 'auto-current-password'],
    kw: 'cvc cvv 보안코드 카드 뒷면 세 자리 cvc 자동 입력 안됨 시큐리티 코드 CID',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#cc-csc',
  },
  {
    id: 'auto-shipping', name: 'autocomplete="shipping …"', ko: '받는 곳과 내는 곳', cat: 'autofill', lv: 3, kind: 'attr',
    easy: '한 폼에서 물건 받을 주소와 카드에 딸린 주소를 함께 물을 때, 어느 쪽 칸인지 값 앞에 붙여 알려요.',
    pro: '혼자 쓰는 값이 아니라 shipping postal-code 처럼 다른 값 앞에 붙이는 낱말이에요. 앞의 낱말이 같은 칸끼리 한 묶음이 돼서, 받는 곳을 골라 채워도 내는 곳의 칸은 그대로예요. 이름, 전화번호, 이메일 앞에도 붙여요. 전화번호처럼 집과 휴대폰을 나누는 값이면 shipping mobile tel 처럼 shipping 이 먼저 와요. 주소가 하나뿐인 폼에는 안 붙여도 돼요.',
    tips: ['받는 곳과 내는 곳이 같은 사람이 대부분이에요. 같아요 체크 상자를 먼저 두고, 껐을 때만 둘째 주소를 보여 줘요.', '한 묶음 안에서 한 칸이라도 빠뜨리면 그 칸만 따로 놀아요. 이름부터 우편번호까지 모두 붙여요.'],
    code: `<form action="#" method="post">
  <fieldset>
    <legend>받는 곳</legend>
    <input aria-label="받는 곳 우편번호" name="ship-zip"
      autocomplete="shipping postal-code" placeholder="63100">
  </fieldset>
  <fieldset>
    <legend>내는 곳</legend>
    <input aria-label="내는 곳 우편번호" name="bill-zip"
      autocomplete="billing postal-code" placeholder="04524">
  </fieldset>
</form>`,
    css: `form {
  display: flex;
  gap: 12px;
}
fieldset {
  box-sizing: border-box;
  width: 126px;
  min-width: 0;
  margin: 0;
  padding: 12px;
  border: 0;
  border-radius: 12px;
  background: #4f7a5a;
}
fieldset + fieldset { background: #3451c6; }
legend {
  float: left;
  margin-bottom: 10px;
  padding: 0;
  color: #fff;
  font-weight: 700;
}
input {
  clear: both;
  box-sizing: border-box;
  width: 100%;
  padding: 10px;
  border: 0;
  border-radius: 8px;
  background: #fff;
  color: #1b1d22;
  font: inherit;
}`,
    attrs: [['shipping', '물건을 받을 곳. 다른 값 앞에 붙여요', 'shipping street-address'], ['billing', '카드나 계산서에 딸린 곳. 다른 값 앞에 붙여요', 'billing street-address']],
    see: ['auto-address', 'auto-section', 'make-address-form', 'fieldset', 'make-checkout-page'],
    kw: '배송지 청구지 주소 두 개 받는 사람 결제 주소 같은 주소 배송 청구 billing shipping 뜻',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#shipping',
  },
  {
    id: 'auto-section', name: 'autocomplete="section-…"', ko: '여러 사람 칸 묶기', cat: 'autofill', lv: 3, kind: 'attr',
    easy: '한 폼에서 두 사람의 정보를 받을 때 칸을 사람마다 묶어요. 한 사람을 채워도 다른 사람의 칸은 바뀌지 않아요.',
    pro: 'section- 뒤에 마음대로 지은 이름을 붙여 값의 맨 앞에 적어요. 이름이 같은 칸끼리 한 묶음이에요. 이름은 묶는 데만 쓰여서, section-child 라고 적어도 브라우저가 아이의 정보를 찾아오지는 않아요. 차례는 section-, 그다음 shipping 이나 billing, 마지막이 값이에요. 이 낱말이 없으면 표준은 같은 폼의 같은 값을 모두 똑같이 채우게 해요.',
    tips: ['fieldset 으로 나눠 두는 것만으로는 묶이지 않아요. 눈에 보이는 묶음과 이 묶음을 둘 다 해요.', '한 줄 더하기로 사람을 늘리는 폼은 section-guest1, section-guest2 처럼 번호까지 바꿔 줘요.'],
    code: `<form action="#" method="post">
  <fieldset>
    <legend>첫째 여행자</legend>
    <input aria-label="첫째 여행자 이름" name="guest1"
      autocomplete="section-guest1 name" placeholder="봄">
  </fieldset>
  <fieldset>
    <legend>둘째 여행자</legend>
    <input aria-label="둘째 여행자 이름" name="guest2"
      autocomplete="section-guest2 name" placeholder="여름">
  </fieldset>
</form>`,
    css: `${FORM}
fieldset {
  display: grid;
  grid-template-columns: 44px 1fr;
  gap: 4px 12px;
  align-items: center;
  width: 230px;
  margin: 0 0 14px;
  padding: 0;
  border: 0;
}
/* 사람 그림: 머리와 어깨 */
fieldset::before {
  content: "";
  height: 48px;
  background:
    radial-gradient(circle at 50% 12px, #3451c6 11px, transparent 12px),
    radial-gradient(circle at 50% 48px, #3451c6 21px, transparent 22px);
}
fieldset + fieldset { filter: hue-rotate(150deg); }
legend {
  padding: 0 0 4px 56px;
  font-weight: 700;
}`,
    attrs: [['section-이름', '묶음의 이름. 하이픈 뒤는 마음대로 지어요', 'section-guest1 name'], ['차례', 'section-, 그다음 shipping 이나 billing, 마지막이 값', 'section-guest1 shipping tel']],
    see: ['auto-shipping', 'auto-name', 'fieldset', 'attr-autocomplete', 'auto-organization'],
    kw: '동행자 정보 두 명 입력 같은 값이 다 들어감 이름이 똑같이 채워짐 묶음 나누기 단체 예약 폼',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#section-',
  },
  {
    id: 'auto-webauthn', name: 'autocomplete="username webauthn"', ko: '로그인 칸에 패스키 띄우기', cat: 'autofill', lv: 3, kind: 'attr', since: 2024,
    easy: '아이디 칸을 눌렀을 때 저장된 계정과 함께 패스키도 권하게 해요. 고르면 지문이나 얼굴로 바로 들어가요.',
    pro: 'webauthn 은 값의 맨 끝에 덧붙이는 낱말이고 input 과 textarea 에만 들어요. 이것만 적어서는 아무것도 안 떠요. 페이지가 열릴 때 JS 로 navigator.credentials.get() 을 mediation: \'conditional\' 로 불러 둬야 해요. 그러면 창을 띄우지 않고 기다리다가, 보는 사람이 목록에서 패스키를 고르면 답이 와요. 크롬 108, 사파리 16, 파이어폭스 122 부터 되고, https 여야 해요.',
    tips: ['부르기 전에 PublicKeyCredential.isConditionalMediationAvailable() 로 되는 브라우저인지 물어봐요.', '패스키로 들어오기 단추도 따로 둬요. 단추를 누르면 기다리던 요청을 먼저 끊고 새로 불러요.', '비밀번호 칸이 남아 있으면 그 칸에는 current-password 를 그대로 적어요.'],
    code: `<form action="#" method="post">
  <label for="user">아이디</label>
  <input id="user" name="user"
    autocomplete="username webauthn" required>
  <button>다음</button>
</form>`,
    css: `form {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 6px 8px;
  width: 250px;
}
label {
  grid-column: 1 / -1;
  font-weight: 700;
}
input {
  min-width: 0;
  padding: 11px 12px;
  border: 2px solid #3451c6;
  border-radius: 8px;
  font: inherit;
}
button {
  padding: 11px 16px;
  border: 0;
  border-radius: 8px;
  background: #3451c6;
  color: #fff;
  font: inherit;
}
/* 칸을 누르면 뜨는 목록을 흉내 낸 그림이에요 */
form::after {
  content: "나래\\A 패스키로 로그인";
  grid-column: 1 / -1;
  padding: 12px 14px 12px 58px;
  border-radius: 10px;
  background:
    radial-gradient(circle at 24px 34px, #fff 3px, transparent 4px),
    radial-gradient(circle at 26px 34px, #b3400a 11px, transparent 12px),
    linear-gradient(#b3400a 0 0) 34px 32px / 16px 5px no-repeat,
    #fff;
  box-shadow: 0 2px 12px rgb(0 0 0 / 0.3);
  color: #1b1d22;
  line-height: 1.5;
  white-space: pre;
}`,
    attrs: [['username', '로그인할 때 적는 아이디 칸'], ['webauthn', '패스키도 함께 권해요. 늘 맨 끝에 적어요'], ['current-password webauthn', '비밀번호 칸에도 덧붙일 수 있어요']],
    see: ['js:passkey', 'auto-username', 'auto-current-password', 'make-login', 'js:credentials'],
    kw: '패스키 자동 완성 지문 로그인 얼굴 로그인 비밀번호 없이 passkey 안뜸 conditional ui 웹오쓴',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#webauthn',
  },
  {
    id: 'auto-url', name: 'autocomplete="url"', ko: '내 사이트 주소 채우기', cat: 'autofill', lv: 3, kind: 'attr',
    easy: '저장해 둔 내 홈페이지 주소를 채워 줘요. 소개 글이나 댓글에서 내 블로그 주소를 묻는 칸에 적어요.',
    pro: '같은 묶음의 사람이나 회사에 딸린 웹 페이지 주소예요. 남의 글을 붙여 넣는 링크 칸에는 쓰지 않아요. type="url" 과는 하는 일이 달라요. type 은 꼴을 검사하고 자판을 바꾸고, 이 값은 무엇을 채울지 정해요. 가까운 값으로 사진의 주소인 photo 와 메신저의 주소인 impp 가 있어요. 표준에는 있지만 저장해 둔 사람이 드물어서 안 채워지는 일이 많아요.',
    tips: ['type="url" 은 https:// 가 빠지면 보내기를 막아요. example.com 만 적는 사람이 많으니 글자 칸으로 받아 서버에서 붙여 줘도 돼요.', '받은 주소를 링크로 걸 때는 http 나 https 로 시작하는지 서버에서 꼭 봐요. javascript: 로 시작하는 주소가 들어올 수 있어요.'],
    code: `<form action="#" method="post">
  <label for="site">내 블로그 주소</label>
  <input type="url" id="site" name="site"
    autocomplete="url"
    placeholder="https://example.com">
</form>`,
    css: `/* 브라우저 창처럼 생긴 칸 */
form {
  width: 250px;
  border: 1px solid #8a90a6;
  border-radius: 12px;
  background:
    radial-gradient(circle at 18px 20px, #b3400a 5px, transparent 6px),
    radial-gradient(circle at 36px 20px, #ffd65a 5px, transparent 6px),
    radial-gradient(circle at 54px 20px, #4f7a5a 5px, transparent 6px),
    #dbe1ff;
  color: #1b1d22;
}
label {
  display: block;
  padding: 9px 14px 9px 76px;
  font-size: 14px;
}
input {
  box-sizing: border-box;
  width: calc(100% - 20px);
  margin: 0 10px 14px;
  padding: 11px 16px;
  border: 1px solid #8a90a6;
  border-radius: 99px;
  background: #fff;
  color: #1b1d22;
  font: inherit;
}`,
    attrs: [['url', '내 홈페이지나 회사 사이트의 주소', 'https://example.com'], ['photo', '나를 나타내는 그림의 주소'], ['impp', '메신저의 주소. 앞에 home 이나 work 를 붙일 수 있어요']],
    see: ['input-url', 'attr-autocomplete', 'auto-nickname', 'auto-organization', 'rel-me'],
    kw: '홈페이지 주소 자동 입력 블로그 주소 칸 웹사이트 칸 photo impp 프로필 링크 입력',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#url',
  },
  {
    id: 'auto-nickname', name: 'autocomplete="nickname"', ko: '별명 저절로 채우기', cat: 'autofill', lv: 3, kind: 'attr',
    easy: '진짜 이름 대신 화면에 보일 별명을 묻는 칸에 적어요. 이름 칸으로 잘못 알고 본명이 들어가는 일을 막아 줘요.',
    pro: '표준은 이 값을 전체 이름 대신 쓰는 짧은 이름으로 정해요. 로그인할 때 적는 아이디라면 별명처럼 생겼어도 username 이에요. 둘을 바꿔 적으면 비밀번호 관리자가 별명을 아이디로 저장해요. 별명을 저장해 두는 곳이 많지 않아서 아무것도 안 뜰 수 있어요. 그래도 적어 두면 무슨 칸인지는 분명해져요. 권하는 것이 아예 없어야 하면 off 를 적어요.',
    tips: ['칸의 name 이 username 이나 name 이면 브라우저가 헷갈리기도 해요. name 도 nickname 으로 맞춰요.', '이미 쓰는 별명인지는 다 적은 뒤에 알려 줘요. 한 글자마다 빨간 글을 띄우면 적기 어려워요.'],
    code: `<form action="#" method="post">
  <label for="nickname">뭐라고 부를까요?</label>
  <input id="nickname" name="nickname"
    autocomplete="nickname" placeholder="걷는 구름"
    maxlength="12" required>
</form>`,
    css: `/* 말풍선처럼 생긴 칸 */
form {
  position: relative;
  width: 210px;
  margin-bottom: 18px;
  padding: 18px 20px 22px;
  border-radius: 22px;
  background: #ffd65a;
  color: #1b1d22;
}
form::after {
  content: "";
  position: absolute;
  top: 100%;
  left: 34px;
  border: solid transparent;
  border-width: 0 22px 18px 0;
  border-top: 18px solid #ffd65a;
  border-bottom: 0;
}
label {
  display: block;
  margin-bottom: 8px;
  font-weight: 700;
}
input {
  box-sizing: border-box;
  width: 100%;
  padding: 11px 14px;
  border: 0;
  border-radius: 12px;
  background: #fff;
  color: #1b1d22;
  font: inherit;
}`,
    attrs: [['nickname', '화면에 보일 별명', '걷는 구름'], ['username', '로그인할 때 적는 아이디. 별명과 달라요'], ['name', '진짜 이름 전체']],
    see: ['auto-username', 'auto-name', 'make-signup', 'attr-autocomplete', 'attr-maxlength'],
    kw: '닉네임 자동 입력 별명 칸 필명 본명 들어감 활동명 표시 이름 대화명',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#nickname',
  },
] satisfies HtmlEntry[]

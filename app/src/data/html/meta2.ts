// head 안에 적는 것들: meta 와 link, rel 의 값들
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'meta-robots', name: '<meta name="robots">', ko: '검색에 실을지 정하기', cat: 'meta', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '검색 사이트의 로봇에게 이 쪽을 검색 결과에 실을지, 안의 링크를 따라가도 되는지 알려요.',
    pro: 'noindex 는 검색 결과에 싣지 말라는 뜻이고, nofollow 는 이 쪽의 링크를 따라가지 말라는 뜻이에요. 여러 값은 쉼표로 이어요. 안 적으면 실어도 되고 따라가도 되는 것으로 봐요. 로봇이 이 줄을 읽어야 들으니, robots.txt 로 그 쪽을 막아 두면 noindex 도 읽지 못해요. PDF 처럼 HTML 이 아닌 파일은 서버의 X-Robots-Tag 헤더로 알려요.',
    tips: ['만들던 중에 넣은 noindex 를 열고 나서 지우지 않으면 검색에 안 나와요. 열기 전에 꼭 확인해요.', '약속일 뿐이라 막아 주지는 못해요. 남이 보면 안 되는 쪽은 로그인 뒤에 둬요.', '로봇 하나에게만 말하려면 name 에 robots 대신 그 로봇의 이름을 적어요.'],
    code: `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="utf-8">
    <meta name="robots" content="noindex, nofollow">
    <title>나만 보는 여행 계획</title>
  </head>
  <body>
    <h1>나만 보는 여행 계획</h1>
  </body>
</html>`,
    attrs: [['content', '실을지와 따라갈지를 쉼표로 이어 적어요', 'noindex, nofollow'], ['noindex', '검색 결과에 싣지 않기'], ['nofollow', '안의 링크를 따라가지 않기'], ['nosnippet', '결과에 글 미리보기를 싣지 않기'], ['max-image-preview', '그림 미리보기의 크기', 'none · standard · large']],
    parent: ['head'],
    see: ['meta', 'meta-description', 'link-canonical', 'rel-nofollow', 'idea-seo', 'meta-site-verification'],
    kw: '검색 안 나오게 구글 네이버 노출 막기 색인 noindex nofollow 크롤러 봇 SEO',
    mdn: 'Web/HTML/Reference/Elements/meta/name/robots',
  },
  {
    id: 'meta-viewport-options', name: 'viewport 의 값들', ko: '노치와 자판 챙기기', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: 'viewport 메타에 더 적을 수 있는 값들이에요. 휴대폰의 노치 둘레까지 그릴지, 화면 자판이 뜰 때 페이지를 줄일지 정해요.',
    pro: 'viewport-fit 을 안 적으면 노치와 둥근 모서리를 피해서 그려요. cover 로 적으면 화면 끝까지 그리고, 가려지는 크기는 CSS 의 env(safe-area-inset-left) 같은 값으로 알 수 있어요. interactive-widget 을 안 적으면 자판이 떠도 페이지의 높이는 그대로예요. resizes-content 로 적으면 높이가 줄어서, 아래에 붙인 단추가 자판 위로 올라와요. 안드로이드의 크롬 108 과 파이어폭스 133 부터 되고, 사파리는 27.3(2026년 12월)부터 돼요.',
    tips: ['cover 만 적고 여백을 안 주면, 휴대폰을 눕혔을 때 글의 첫머리가 노치에 가려요. env() 로 여백을 꼭 같이 줘요.', '확대를 막는 maximum-scale=1 은 적지 않아요. 아이폰은 iOS 10 부터 듣지 않고, 다른 휴대폰에서는 글을 못 읽는 사람이 생겨요.', '27.3 보다 앞선 사파리까지 챙기려면 자판을 뺀 높이를 JS 의 visualViewport 로 재요.'],
    code: `<head>
  <meta name="viewport" content="
    width=device-width,
    initial-scale=1,
    viewport-fit=cover,
    interactive-widget=resizes-content
  ">
</head>
<body>
  <p>휴대폰을 눕혔을 때의 모습이에요.</p>
  <div class="phone">안 적으면 양옆이 비어요</div>
  <div class="phone cover">cover 는 끝까지 칠해요</div>
</body>`,
    css: `.phone {
  position: relative;
  box-sizing: border-box;
  width: 260px;
  height: 88px;
  margin-bottom: 10px;
  padding: 26px 0 0 42px;
  border: 5px solid #1b1d22;
  border-radius: 22px;
  background: linear-gradient(#3451c6 0 0) center / 190px 100% no-repeat;
  color: #fff;
  font-size: 14px;
}
.phone::before {
  content: "";
  position: absolute;
  inset: 18px auto 18px 0;
  width: 13px;
  border-radius: 0 8px 8px 0;
  background: #1b1d22;
}
.cover { background-size: 100% 100%; }`,
    attrs: [['viewport-fit=cover', '노치와 둥근 모서리 둘레까지 그려요'], ['viewport-fit=contain', '가리는 것이 없는 네모 안에만 그려요'], ['interactive-widget=resizes-visual', '자판이 떠도 페이지의 높이는 그대로예요 (안 적었을 때)'], ['interactive-widget=resizes-content', '페이지의 높이가 줄어서 아래 단추가 자판 위로 올라와요'], ['interactive-widget=overlays-content', '아무것도 줄이지 않고 자판이 위를 덮어요']],
    parent: ['head'],
    see: ['meta-viewport', 'css:fn-env', 'css:unit-dvh', 'css:idea-responsive', 'meta-apple-web-app'],
    kw: '뷰포트 노치 safe area 안전 영역 키보드가 단추를 가림 viewport-fit 확대 막기 user-scalable 홈 막대 여백',
    mdn: 'Web/HTML/Reference/Elements/meta/name/viewport',
  },
  {
    id: 'meta-color-scheme', name: '<meta name="color-scheme">', ko: '밝기 미리 알리기', cat: 'meta', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true, since: 2022,
    easy: '이 문서가 밝은 화면과 어두운 화면을 다 받는다고 알려요. CSS 를 받기 전부터 바탕을 알맞은 색으로 칠해서, 어두운 방에서 하얗게 번쩍이지 않아요.',
    pro: 'CSS 의 color-scheme 을 :root 에 적은 것과 하는 일은 같고 때가 달라요. CSS 파일을 기다리지 않고 HTML 을 읽자마자 알 수 있어요. light dark 로 적으면 기기의 설정을 따르고, 바탕과 글자, 입력 칸, 스크롤 막대가 함께 바뀌어요. only light 는 브라우저가 마음대로 어둡게 바꾸는 것까지 막아요. 문서에 하나만 적어요.',
    tips: ['어두운 화면을 아직 안 만들었으면 적지 않아요. 바탕과 입력 칸만 까매져서 더 어색해져요.', 'CSS 의 :root 에도 color-scheme 이 있으면 그쪽이 이겨요. 두 값을 같게 맞춰요.', '번쩍임이 남아 있으면 body 의 바탕색을 JS 로 늦게 바꾸고 있지 않은지 봐요. 바탕색은 CSS 의 light-dark() 로 적어요.'],
    code: `<head>
  <meta
    name="color-scheme"
    content="light dark">
  <title>밤 산책 지도</title>
</head>
<body>
  <h1>밤 산책 지도</h1>
  <p>content 를 dark 로 고치면 바탕과 칸이 까매져요.</p>
  <input aria-label="도시" placeholder="도시 이름">
  <button>찾기</button>
</body>`,
    css: `body { color: CanvasText; }`,
    attrs: [['content', '받을 수 있는 밝기. 띄어쓰기로 나눠요', 'light dark'], ['light dark', '둘 다 받아요. 기기의 설정을 따라요'], ['dark', '늘 어둡게 그려요'], ['only light', '늘 밝게 그려요. 브라우저가 어둡게 바꾸지 못해요'], ['normal', '정하지 않아요 (안 적은 것과 같아요)']],
    parent: ['head'],
    see: ['idea-theme-color', 'css:color-scheme', 'css:fn-light-dark', 'css:mq-prefers-color-scheme', 'css:idea-dark-mode'],
    kw: '다크 모드 어두운 모드 컬러 스킴 흰 화면 번쩍임 깜빡임 야간 모드 새로고침 하얗게 FOUC',
    mdn: 'Web/HTML/Reference/Elements/meta/name/color-scheme',
  },
  {
    id: 'meta-referrer', name: '<meta name="referrer">', ko: '떠날 때 남기는 주소', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '이 문서에서 다른 사이트로 가거나 파일을 받을 때, 지금 주소를 얼마나 알려 줄지 한 번에 정해요. 주소에 초대 번호처럼 남이 보면 안 되는 것이 있을 때 써요.',
    pro: '이렇게 넘겨주는 주소를 리퍼러라고 해요. 링크, 그림, CSS, fetch 까지 이 문서가 보내는 요청에 모두 걸려요. 링크 하나만 다르게 하려면 그 태그에 referrerpolicy 를 적어요. 안 적으면 다른 사이트에는 example.com 처럼 사이트까지만 알리고 그 뒤는 빼요. no-referrer 로 적으면 그것마저 알리지 않아요. 서버가 Referrer-Policy 머리말로 보내도 같은 일을 해요.',
    tips: ['비밀번호를 다시 정하는 주소처럼 열쇠가 든 페이지에는 no-referrer 를 적어요. 옛 브라우저는 주소를 통째로 넘겼어요.', 'no-referrer 로 두면 상대 사이트의 방문 기록에 내 사이트가 안 남아요. 함께 일하는 곳이라면 origin 이 나아요.', 'JS 로 이 줄을 지워도 정책은 그대로 남아요. 되돌리려면 다른 값을 적은 줄을 새로 넣어요.'],
    code: `<head>
  <meta
    name="referrer"
    content="no-referrer">
  <title>초대받은 여행</title>
</head>
<body>
  <p>지금 주소: /trip?invite=8f3k</p>
  <p><a href="https://example.com">날씨 사이트로 가기</a></p>
  <p>날씨 사이트가 아는 주소: <mark>없어요</mark></p>
</body>`,
    attrs: [['content', '얼마나 알릴지', 'no-referrer'], ['no-referrer', '아무것도 알리지 않아요'], ['strict-origin-when-cross-origin', '내 사이트에는 전체, 다른 사이트에는 사이트 주소만 (안 적었을 때)'], ['same-origin', '내 사이트 안에서만 알려요'], ['origin', '늘 사이트 주소만 알려요'], ['unsafe-url', '늘 전체를 알려요. 쓰지 않는 게 좋아요']],
    parent: ['head'],
    see: ['attr-referrerpolicy', 'rel-noreferrer', 'meta', 'meta-csp', 'js:fetch-options'],
    kw: '리퍼러 레퍼러 referer 유입 경로 숨기기 주소 새 나감 개인정보 초대 링크 토큰',
    mdn: 'Web/HTML/Reference/Elements/meta/name/referrer',
  },
  {
    id: 'meta-author', name: '<meta name="author">', ko: '글쓴이 적기', cat: 'meta', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '이 글을 누가 썼는지 문서 정보에 적어요. 화면에는 안 보이니, 읽는 사람에게 알릴 이름은 본문에도 따로 적어요.',
    pro: 'content 에는 한 사람의 이름만 적고, 둘이 썼으면 meta 를 하나씩 따로 둬요. 글을 모으는 프로그램이나 읽기 모드가 이 값을 읽어요. 파이어폭스의 읽기 모드는 이 이름을 제목 아래에 보여 줘요. 글쓴이를 소개하는 페이지로 잇고 싶으면 a 나 link 에 rel="author" 를 적어요.',
    tips: ['여럿이 쓰는 블로그는 글마다 이름이 달라야 해요. 서식에 한 사람의 이름이 박혀 있지 않은지 봐요.', '메일 주소는 적지 않아요. 주소를 모으는 로봇이 가져가서 스팸이 늘어요.', '검색 순위와는 상관이 없어요. 검색 결과에 글쓴이를 알리는 것은 구조화 데이터가 맡아요.'],
    code: `<head>
  <meta
    name="author"
    content="나래">
  <title>비 오는 제주의 사흘</title>
</head>
<body>
  <article>
    <h1>비 오는 제주의 사흘</h1>
    <p>글쓴이 <a rel="author" href="/people/narae">나래</a></p>
    <p>사흘 내내 비가 왔지만 숲길이 좋았어요.</p>
  </article>
</body>`,
    attrs: [['name', 'author 로 적어요', 'author'], ['content', '글쓴이 한 사람의 이름', '나래']],
    parent: ['head'],
    see: ['meta', 'address', 'attr-rel', 'meta-og-type', 'idea-structured-data'],
    kw: '글쓴이 저자 작성자 만든 사람 작가 이름 어서 byline 기자',
    mdn: 'Web/HTML/Reference/Elements/meta/name#author',
  },
  {
    id: 'meta-application-name', name: '<meta name="application-name">', ko: '웹 앱의 이름', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '이 웹 앱의 이름을 제목과 따로 알려요. 탭 제목은 화면마다 바뀌어도 앱의 이름은 하나로 남아요.',
    pro: '웹 앱일 때만 적고, 글을 읽는 보통 페이지에는 적지 않아요. 브라우저는 즐겨찾기처럼 앱을 부르는 자리에서 title 대신 이 이름을 쓸 수 있어요. 언어마다 이름이 다르면 lang 을 붙여 하나씩 적어요. 설치하는 앱의 이름은 웹 앱 매니페스트의 name 과 short_name 에 적어요.',
    tips: ['페이지마다 다르게 적지 않아요. 바뀌는 말은 title 에, 바뀌지 않는 이름은 여기에 적어요.', '아이폰 홈 화면에 보일 이름은 apple-mobile-web-app-title 로 따로 정해요.'],
    code: `<head>
  <meta
    name="application-name"
    content="여행 가방">
  <title>준비물 3개 남음 - 여행 가방</title>
</head>
<body>
  <dl>
    <dt>탭 제목 (title)</dt>
    <dd>준비물 3개 남음 - 여행 가방</dd>
    <dt>앱 이름 (application-name)</dt>
    <dd>여행 가방</dd>
  </dl>
</body>`,
    css: `dt { color: #5b6070; }
dd {
  margin: 0 0 12px;
  font-size: 18px;
  font-weight: 700;
}`,
    attrs: [['name', 'application-name 으로 적어요', 'application-name'], ['content', '앱의 짧은 이름', '여행 가방'], ['lang', '이름이 쓰인 언어. 언어마다 한 줄씩 적어요', 'ko · en']],
    parent: ['head'],
    see: ['title', 'idea-manifest', 'meta-apple-web-app', 'meta', 'js:document-title'],
    kw: '애플리케이션 네임 앱 이름 프로그램 이름 서비스 이름 즐겨찾기 이름 PWA 이름',
    mdn: 'Web/HTML/Reference/Elements/meta/name#application-name',
  },
  {
    id: 'meta-generator', name: '<meta name="generator">', ko: '문서를 만든 도구', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '이 문서를 어떤 프로그램이 만들었는지 남기는 자리예요. 블로그나 사이트를 만들어 주는 도구가 저절로 넣어요.',
    pro: '손으로 쓴 문서에는 적지 않는 것이 규칙이에요. 브라우저가 하는 일은 달라지지 않아요. 어떤 도구가 얼마나 쓰이는지 조사하거나, 사이트를 고치러 온 사람이 무엇으로 만들었는지 알아볼 때 읽어요.',
    tips: ['도구의 판 번호까지 적혀 있으면 이미 알려진 빈틈을 노리기 쉬워요. 도구 설정에서 번호를 뺄 수 있는지 봐요.', '번호를 감춰도 빈틈은 그대로 있어요. 도구를 새 판으로 올리는 것이 먼저예요.', '남의 사이트가 무엇으로 만들어졌는지 궁금하면, 페이지 소스를 열어 generator 를 찾아봐요.'],
    code: `<head>
  <meta
    name="generator"
    content="여행 블로그 도구 3.2">
  <title>나의 여행 기록</title>
</head>
<body>
  <h1>나의 여행 기록</h1>
  <p>글만 적으면 도구가 HTML 로 바꿔 줘요.</p>
  <footer><small>여행 블로그 도구로 만들었어요.</small></footer>
</body>`,
    attrs: [['name', 'generator 로 적어요', 'generator'], ['content', '프로그램의 이름. 판 번호를 붙이기도 해요', '여행 블로그 도구 3.2']],
    parent: ['head'],
    see: ['meta', 'meta-author', 'footer', 'js:idea-framework'],
    kw: '제너레이터 만든 프로그램 블로그 도구 CMS 무엇으로 만들었는지 판 번호 숨기기',
    mdn: 'Web/HTML/Reference/Elements/meta/name#generator',
  },
  {
    id: 'meta-format-detection', name: '<meta name="format-detection">', ko: '전화 링크 안 만들기', cat: 'meta', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '아이폰 사파리가 숫자를 전화번호로 알고 저절로 링크로 바꾸는 것을 꺼요. 예매 번호처럼 긴 숫자가 있는 페이지에 써요.',
    pro: '아이폰의 사파리는 전화번호처럼 생긴 글자를 찾아서, 누르면 전화가 걸리는 링크로 바꿔요. content 에 telephone=no 를 적으면 이 문서에서는 바꾸지 않아요. 직접 적은 전화 링크는 그대로 움직여요. 애플이 만든 이름이라 HTML 표준에는 없고, PC 와 안드로이드의 브라우저는 그냥 지나가요.',
    tips: ['끈 다음에는 진짜 전화번호를 a 태그로 직접 감싸요. 안 그러면 눌러서 걸 수 없어요.', '숫자에 밑줄이 생기는데 PC 에서는 안 보인다면 대개 이것 때문이에요. 진짜 아이폰에서 확인해요.'],
    code: `<head>
  <meta
    name="format-detection"
    content="telephone=no">
</head>
<body>
  <h1>강릉 가는 기차표</h1>
  <p>예매 번호 <strong>0212-0000-0000</strong></p>
  <p>문의 <a href="tel:+82-2-0000-0000">02-0000-0000</a></p>
</body>`,
    attrs: [['name', 'format-detection 으로 적어요', 'format-detection'], ['content', '끌 것을 적어요', 'telephone=no']],
    parent: ['head'],
    see: ['idea-special-links', 'input-tel', 'a', 'meta-apple-web-app'],
    kw: '아이폰 숫자 파란 밑줄 전화번호 자동 링크 끄기 사파리 숫자 링크 telephone=no 전화 걸림',
  },
  {
    id: 'meta-apple-web-app', name: '<meta name="apple-mobile-web-app-title">', ko: '아이폰 홈 화면 이름', cat: 'meta', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '아이폰 홈 화면에 이 사이트를 놓았을 때, 아이콘 아래에 보일 이름을 정해요. 긴 제목 대신 짧은 이름을 적어요.',
    pro: '안 적으면 title 의 글을 이름으로 써요. 같이 쓰는 것이 둘 더 있어요. apple-mobile-web-app-capable 을 yes 로 적으면 주소 막대 없이 앱처럼 열리고, apple-mobile-web-app-status-bar-style 은 그때 맨 위 상태 표시줄의 모양을 정해요. iOS 26 부터는 capable 을 안 적어도 홈 화면에 놓은 사이트가 앱처럼 열려요. 모두 애플이 만든 이름이라 표준에는 없어요.',
    tips: ['이름이 길면 아이콘 아래에서 잘려요. 대여섯 글자로 줄여요.', '상태 표시줄을 black-translucent 로 두면 본문이 시계 자리까지 올라가요. 위 여백을 env(safe-area-inset-top) 으로 줘요.', '안드로이드는 웹 앱 매니페스트의 short_name 을 봐요. 두 곳에 같은 이름을 적어 둬요.'],
    code: `<head>
  <title>여행 가방: 준비물을 적고 챙기는 곳</title>
  <meta
    name="apple-mobile-web-app-title"
    content="여행 가방">
</head>
<body>
  <figure>
    <img src="weather.svg" alt="" width="64" height="64">
    <figcaption>여행 가방</figcaption>
  </figure>
  <p>홈 화면에는 긴 title 대신 이 이름이 보여요.</p>
</body>`,
    css: `figure {
  width: 130px;
  margin: 0;
  padding: 20px 0 12px;
  border-radius: 18px;
  background: linear-gradient(#8fa4f2, #3451c6);
  color: #fff;
  font-size: 13px;
  text-align: center;
}
img {
  border-radius: 15px;
  object-fit: cover;
}`,
    attrs: [['apple-mobile-web-app-title', '아이콘 아래에 보일 이름', '여행 가방'], ['apple-mobile-web-app-capable', '주소 막대 없이 앱처럼 열지', 'yes'], ['apple-mobile-web-app-status-bar-style', '앱처럼 열렸을 때 상태 표시줄의 모양', 'default · black · black-translucent']],
    parent: ['head'],
    see: ['link-apple-touch-icon', 'idea-manifest', 'meta-application-name', 'meta-viewport-options', 'css:mq-display-mode', 'meta-apple-status-bar'],
    kw: '홈 화면에 추가 아이폰 앱 이름 전체 화면 주소창 없애기 capable status-bar-style 상태바 웹앱',
  },
  {
    id: 'meta-og-image', name: '<meta property="og:image">', ko: '공유할 때 뜨는 그림', cat: 'meta', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '메신저나 SNS 에 주소를 붙였을 때 함께 뜨는 그림을 정해요. 가로 1200, 세로 630 픽셀로 넓게 만든 그림을 많이 써요.',
    pro: 'content 에는 https 부터 다 적은 절대 주소를 적어요. og:image:width 와 og:image:height 는 그림의 크기를, og:image:alt 는 그림을 설명하는 글을 알려요. 이 셋은 제 그림 바로 뒤에 적어요. 그림을 여럿 적으면 서로 겹칠 때 첫 번째를 먼저 써요. 네이버 검색은 가로와 세로가 150 픽셀보다 크고, 긴 쪽이 짧은 쪽의 세 배를 넘지 않는 그림을 권해요.',
    tips: ['글자는 그림의 가운데에 모아요. 서비스마다 네모나 더 납작한 꼴로 가장자리를 잘라요.', 'SVG 는 못 읽는 곳이 많아요. PNG 나 JPG 로 만들어요.', '그림만 바꿔 올리면 한동안 옛 그림이 떠요. 파일 이름을 바꾸면 새로 받아 가요.'],
    code: `<head>
  <meta
    property="og:image"
    content="https://example.com/jeju.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="해가 뜬 산">
</head>
<body>
  <a href="https://example.com/jeju">
    <img src="mountain.svg" alt="해가 뜬 산">
    <strong>제주 여행 - 나의 여행 기록</strong>
    <small>example.com</small>
  </a>
</body>`,
    css: `a {
  display: grid;
  gap: 2px;
  width: 240px;
  padding-bottom: 10px;
  border: 1px solid #d5d9e6;
  border-radius: 14px;
  overflow: hidden;
  color: inherit;
  text-decoration: none;
}
img {
  width: 100%;
  aspect-ratio: 1200 / 630;
  object-fit: cover;
}
strong, small { padding: 0 12px; }
small { color: #5b6070; }`,
    attrs: [['og:image', '그림의 절대 주소', 'https://example.com/jeju.png'], ['og:image:width', '그림의 너비 (픽셀)', '1200'], ['og:image:height', '그림의 높이 (픽셀)', '630'], ['og:image:alt', '그림을 설명하는 글', '해가 뜬 산'], ['og:image:type', '그림 파일의 종류', 'image/png']],
    parent: ['head'],
    see: ['meta-og', 'meta-twitter-card', 'meta-og-type', 'idea-alt-text', 'idea-image-formats', 'meta-og-video'],
    kw: '썸네일 링크 미리보기 그림 안 뜸 공유 이미지 카톡 섬네일 오픈그래프 크기 1200x630',
  },
  {
    id: 'meta-og-type', name: '<meta property="og:type">', ko: '공유할 글의 종류', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '나누는 페이지가 사이트의 첫 화면인지 글 한 편인지 알려요. 첫 화면은 website, 블로그 글이나 기사는 article 로 적어요.',
    pro: '안 적으면 website 로 봐요. article 로 적으면 쓴 때를 article:published_time 으로, 갈래를 article:section 으로 더 알릴 수 있어요. 쓴 때는 2026-12-24T10:00+09:00 처럼 적고, article:author 에는 이름이 아니라 글쓴이를 소개하는 주소를 적어요. 그 밖에 book, profile, video.movie, music.song 이 있어요.',
    tips: ['첫 화면을 만들 때 적은 website 가 모든 글에 그대로 남기 쉬워요. 글을 보여 주는 서식만 article 로 바꿔요.', '종류를 바꿔도 메신저의 카드 모양은 대개 그대로예요. 제목과 그림을 먼저 챙겨요.', '검색 결과에 날짜나 별점을 띄우는 것은 이 태그가 아니라 구조화 데이터예요.'],
    code: `<head>
  <meta
    property="og:type"
    content="article">
  <meta
    property="article:published_time"
    content="2026-12-24T10:00+09:00">
  <meta property="article:section" content="제주">
</head>
<body>
  <div class="page home">첫 화면은 website</div>
  <div class="page post">글 한 편은 article</div>
</body>`,
    css: `body {
  display: flex;
  gap: 14px;
}
.page {
  box-sizing: border-box;
  width: 124px;
  height: 150px;
  padding: 8px;
  border: 1px solid #c3c9dc;
  border-radius: 10px;
  background-repeat: no-repeat;
  font-size: 12px;
  text-align: center;
}
.home {
  --tile: linear-gradient(#dbe1ff 0 0);
  background-image: var(--tile), var(--tile), var(--tile), var(--tile);
  background-position: 12px 36px, 64px 36px, 12px 88px, 64px 88px;
  background-size: 46px 46px;
}
.post {
  background-image: linear-gradient(#3451c6 0 0),
    repeating-linear-gradient(#d5d9e6 0 5px, #fff 5px 13px);
  background-position: 12px 38px, 12px 60px;
  background-size: 70px 10px, 100px 78px;
}`,
    attrs: [['og:type', '페이지의 종류', 'website · article'], ['article:published_time', '글을 처음 올린 때', '2026-12-24T10:00+09:00'], ['article:modified_time', '마지막으로 고친 때'], ['article:section', '글이 든 갈래', '제주'], ['article:tag', '글에 붙인 낱말. 하나에 한 줄씩 적어요', '비'], ['article:author', '글쓴이를 소개하는 주소', 'https://example.com/narae']],
    parent: ['head'],
    see: ['meta-og', 'meta-og-image', 'idea-structured-data', 'article', 'attr-datetime'],
    kw: '오픈그래프 종류 website article 블로그 글 기사 발행일 published_time 공유 글 날짜',
  },
  {
    id: 'meta-twitter-card', name: '<meta name="twitter:card">', ko: 'X 에 붙일 때의 카드', cat: 'meta', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: 'X(예전 트위터)에 주소를 붙였을 때, 그림을 옆에 작게 둘지 위에 크게 펼칠지 정해요.',
    pro: 'summary 는 작은 네모 그림이 글 옆에 붙고, summary_large_image 는 넓은 그림이 글 위에 놓여요. 제목과 그림은 twitter:title, twitter:image 가 없으면 og:title, og:image 를 대신 읽어요. 그래서 공유 정보를 이미 적어 둔 페이지에는 대개 이 한 줄만 더하면 돼요. og 로 시작하는 이름은 property 에, twitter 로 시작하는 이름은 name 에 적어요.',
    tips: ['summary 는 넓은 그림의 가운데만 네모나게 보여 줘요. 그림 속 글자가 잘리면 summary_large_image 로 바꿔요.', '이 값을 보고 그림을 크게 펼치는 다른 대화 앱도 있어요. X 를 안 써도 적어 둘 만해요.', '카드의 생김새는 서비스가 때때로 바꿔요. 올리기 전에 나만 보는 곳에 주소를 붙여 봐요.'],
    code: `<head>
  <meta
    name="twitter:card"
    content="summary_large_image">
  <meta property="og:title" content="제주 여행">
  <meta property="og:image" content="https://example.com/jeju.png">
</head>
<body>
  <div class="small">
    <img src="mountain.svg" alt="">
    <p>summary</p>
  </div>
  <div class="large">
    <img src="mountain.svg" alt="">
    <p>summary_large_image</p>
  </div>
</body>`,
    css: `div {
  width: 240px;
  margin-bottom: 12px;
  border: 1px solid #d5d9e6;
  border-radius: 14px;
  overflow: hidden;
}
p { margin: 10px 12px; }
img {
  display: block;
  object-fit: cover;
}
.small {
  display: flex;
  align-items: center;
}
.small img {
  width: 72px;
  height: 72px;
}
.large img {
  width: 100%;
  aspect-ratio: 1200 / 630;
}`,
    attrs: [['summary', '작은 네모 그림이 글 옆에 붙어요'], ['summary_large_image', '넓은 그림이 글 위에 놓여요'], ['twitter:title', '제목. 없으면 og:title 을 써요'], ['twitter:image', '그림 주소. 없으면 og:image 를 써요'], ['twitter:image:alt', '그림을 설명하는 글']],
    parent: ['head'],
    see: ['meta-og', 'meta-og-image', 'meta-description', 'title', 'idea-seo'],
    kw: '트위터 카드 엑스 링크 카드 트윗 미리보기 그림 크게 SNS 공유 summary_large_image',
  },
  {
    id: 'meta-refresh', name: '<meta http-equiv="refresh">', ko: '몇 초 뒤 저절로 옮기기', cat: 'meta', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '몇 초 뒤에 페이지를 새로 고치거나 다른 주소로 옮겨요. 읽던 사람을 놀라게 하니 되도록 쓰지 않아요.',
    pro: 'content 에 숫자만 적으면 그만큼 뒤에 새로 고치고, 주소까지 적으면 그곳으로 옮겨요. 시간은 페이지가 다 뜬 뒤부터 세요. 몇 초를 기다리게 하면 크롬과 사파리에서는 뒤로 가기를 눌러도 이 페이지로 돌아왔다가 또 옮겨 가요. 주소가 바뀐 것이라면 서버가 301 로 알려 주는 길이 먼저예요. 서버를 만질 수 없을 때만 0초로 쓰고, 본문에도 같은 곳으로 가는 링크를 둬요.',
    tips: ['화면 낭독기를 쓰거나 천천히 읽는 사람은 다 읽기 전에 화면이 바뀌어요. 새로 고침은 단추로 두고 사람이 누르게 해요.', '구글은 0초로 적으면 주소가 아주 바뀐 것으로, 그보다 길면 잠깐 옮긴 것으로 봐요.', '날씨나 점수처럼 자주 바뀌는 칸은 페이지를 통째로 새로 고치지 말고, JS 의 fetch 로 그 칸만 바꿔요.'],
    code: `<head>
  <meta
    http-equiv="refresh"
    content="10; url=weather.svg">
</head>
<body>
  <h1>날씨 페이지가 이사했어요</h1>
  <p>10초 뒤에 새 주소로 옮겨요.</p>
  <p><a href="weather.svg">기다리지 않고 지금 가기</a></p>
</body>`,
    attrs: [['http-equiv', 'refresh 로 적어요', 'refresh'], ['content="300"', '300초 뒤에 지금 페이지를 새로 고쳐요'], ['content="5; url=…"', '5초 뒤에 적은 주소로 옮겨요'], ['content="0; url=…"', '뜨자마자 옮겨요. 꼭 써야 한다면 이렇게 적어요']],
    parent: ['head'],
    see: ['attr-http-equiv', 'js:location', 'js:polling', 'js:idea-http-status', 'meta'],
    kw: '메타 리프레시 자동 새로고침 자동 이동 리다이렉트 redirect 페이지 이동 주소 바뀜 301',
    mdn: 'Web/HTML/Reference/Elements/meta/http-equiv#refresh',
  },
  {
    id: 'meta-csp', name: '<meta http-equiv="content-security-policy">', ko: '써도 되는 것 정하기', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '그림, 스크립트, CSS 를 어디에서 가져와도 되는지 브라우저에 알려요. 누가 댓글 같은 곳에 몰래 끼워 넣은 스크립트가 돌지 않게 막아 줘요.',
    pro: 'CSP(콘텐츠 보안 정책)라고 해요. default-src 로 바탕을 정하고 img-src, script-src 처럼 종류마다 따로 적어요. 사이는 세미콜론으로 나눠요. script-src 를 적으면 HTML 안에 바로 적은 script 와 onclick 도 막히고, 꼭 써야 하는 script 는 nonce 나 해시로 하나씩 허락해요. head 밖에 적으면 듣지 않아요. frame-ancestors, sandbox, report-uri 는 meta 로 쓸 수 없어서, 되도록 서버의 Content-Security-Policy 머리말로 보내요.',
    tips: ['꾸밈이 사라지거나 그림이 안 뜨면 개발자 도구의 콘솔을 봐요. 어느 정책이 무엇을 막았는지 적혀 있어요.', "script-src 에 'unsafe-inline' 을 적으면 몰래 끼워 넣은 스크립트도 함께 돌아요. 막으려던 일이 그대로 일어나요.", '켜기 전에 서버의 Content-Security-Policy-Report-Only 머리말로 먼저 살펴봐요. 막지 않고 무엇이 걸리는지만 알려 줘요.'],
    code: `<!doctype html>
<html lang="ko">
<head>
  <meta
    http-equiv="content-security-policy"
    content="script-src-attr 'none'">
  <title>제주 여행 기록</title>
</head>
<body>
  <h1>제주 여행 기록</h1>
  <p>댓글에 붙은 이 그림이 제목을 몰래 바꾸려고 해요.</p>
  <img src="weather.svg" alt="해와 구름" width="120" height="90"
    onload="document.querySelector('h1').textContent = '바뀐 제목'">
  <p>meta 를 지우면 막는 것이 없어서 제목이 바뀌어요.</p>
</body>
</html>`,
    attrs: [['default-src', '따로 적지 않은 종류에 두루 쓰는 바탕', "'self'"], ['script-src', '스크립트를 가져와도 되는 곳', "'self' https://cdn.example.com"], ['script-src-attr', "onclick 처럼 태그에 적은 스크립트. 'none' 이면 모두 막아요", "'none'"], ['img-src', '그림을 가져와도 되는 곳', "'self' data:"], ['connect-src', 'fetch 로 말을 걸어도 되는 곳', "'self'"], ['upgrade-insecure-requests', 'http 주소를 https 로 바꿔서 받아요']],
    parent: ['head'],
    see: ['attr-http-equiv', 'attr-nonce', 'js:idea-xss', 'attr-integrity', 'attr-on', 'attr-sandbox'],
    kw: 'CSP 콘텐츠 보안 정책 XSS 막기 스크립트 막힘 Refused to load 인라인 스크립트 안됨 보안 헤더',
    mdn: 'Web/HTML/Reference/Elements/meta/http-equiv#content-security-policy',
  },
  {
    id: 'meta-site-verification', name: '<meta name="google-site-verification">', ko: '내 사이트라고 알리기', cat: 'meta', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '검색 사이트의 관리 도구에 이 사이트의 주인이 나라고 알리는 줄이에요. 도구가 준 글자를 그대로 붙여 넣어요.',
    pro: '구글 서치 콘솔에 사이트를 등록하면 계정마다 다른 값을 줘요. 로그인하지 않아도 열리는 첫 화면의 head 에 넣고 확인을 눌러요. 네이버 서치어드바이저는 naver-site-verification 이라는 이름을 써요. 확인한 뒤에도 때때로 다시 살펴보니 지우지 않아요. 함께 관리하는 사람이 있으면 저마다 받은 줄을 나란히 둬요. HTML 을 고칠 수 없으면 파일을 올리거나 DNS 에 적는 방법도 있어요.',
    tips: ['값은 대문자와 소문자까지 그대로 복사해요. 한 글자만 달라도 확인되지 않아요.', '사이트를 새로 꾸미며 head 를 갈아 끼울 때 이 줄이 자주 사라져요. 그러면 얼마 뒤 관리 도구를 못 쓰게 돼요.', '주인이라고 알리는 줄일 뿐이에요. 적는다고 검색에 더 잘 나오지는 않아요.'],
    code: `<head>
  <meta
    name="google-site-verification"
    content="도구가 준 글자">
  <meta
    name="naver-site-verification"
    content="도구가 준 글자">
  <title>나의 여행 기록</title>
</head>
<body>
  <h1>나의 여행 기록</h1>
  <p>이 첫 화면은 로그인하지 않아도 열려요.</p>
</body>`,
    attrs: [['google-site-verification', '구글 서치 콘솔에 쓰는 이름'], ['naver-site-verification', '네이버 서치어드바이저에 쓰는 이름'], ['content', '관리 도구가 준 글자를 그대로 붙여요']],
    parent: ['head'],
    see: ['meta', 'idea-seo', 'meta-robots', 'link-canonical', 'js:idea-dns'],
    kw: '서치 콘솔 서치어드바이저 소유 확인 소유권 확인 사이트 등록 구글 등록 네이버 등록 웹마스터 도구',
  },
  {
    id: 'meta-keywords', name: '<meta name="keywords">', ko: '옛날의 검색 낱말', cat: 'meta', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true, old: true,
    easy: '검색에 걸릴 낱말을 쉼표로 나눠 적던 자리예요. 지금은 구글 같은 검색 엔진이 보지 않아서 적지 않아도 돼요.',
    pro: '본문과 상관없는 낱말을 잔뜩 적는 사이트가 많아서 믿을 수 없게 됐어요. 구글은 2009년에 순위를 정할 때 쓰지 않는다고 밝혔고 지금도 그대로예요. HTML 표준에는 이름이 남아 있어서 적어도 틀린 것은 아니지만, 얻는 것이 없어요. 찾는 말은 title, 제목, 본문에 자연스럽게 적어요.',
    tips: ['keywords 를 꼭 넣으라는 글을 만나면 오래된 안내라고 보면 돼요.', '사이트 안의 찾기 기능이 이 값을 읽고 있기도 해요. 지우기 전에 한 번 확인해요.'],
    code: `<head>
  <!-- 검색 엔진이 보지 않아요 -->
  <meta
    name="keywords"
    content="제주, 여행, 비, 우산">
  <!-- 대신 이 두 줄을 잘 적어요 -->
  <title>비 오는 제주 여행 준비물</title>
  <meta name="description" content="우산보다 비옷이 편했어요.">
</head>
<body>
  <h1>비 오는 제주 여행 준비물</h1>
  <p>바람이 세서 우산보다 비옷이 편했어요.</p>
</body>`,
    attrs: [['name', 'keywords 로 적어요', 'keywords'], ['content', '쉼표로 나눈 낱말들', '제주, 여행, 비, 우산']],
    parent: ['head'],
    see: ['meta-description', 'title', 'idea-seo', 'meta', 'h1'],
    kw: '키워드 메타 태그 검색 키워드 검색어 넣기 태그 낱말 SEO 해시태그',
    mdn: 'Web/HTML/Reference/Elements/meta/name#keywords',
  },
  {
    id: 'meta-x-ua-compatible', name: '<meta http-equiv="x-ua-compatible">', ko: '옛 IE 를 위한 줄', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true, old: true,
    easy: '인터넷 익스플로러가 페이지를 옛날 방식으로 그리지 않게 하던 줄이에요. 이제 쓰는 사람이 거의 없어서 적지 않아도 돼요.',
    pro: '인터넷 익스플로러에는 옛 사이트를 위해 일부러 옛 방식으로 그리는 모드가 있었어요. content="IE=edge" 로 적으면 그 모드에 빠지지 않고 가장 새 방식으로 그렸어요. 표준이 허락하는 값도 이것 하나뿐이고, 지금의 브라우저는 이 줄을 읽어도 아무 일도 하지 않아요. 익스플로러 11 의 지원은 2022년 6월에 끝났어요.',
    tips: ['복사해 온 서식에 이 줄이 남아 있으면 지워도 돼요. 크롬, 사파리, 파이어폭스에서는 달라지는 것이 없어요.', '회사의 옛 시스템을 엣지의 IE 모드로 여는 곳에서는 아직 듣기도 해요. 그런 페이지라면 지우기 전에 확인해요.'],
    code: `<head>
  <!-- 이제는 없어도 돼요 -->
  <meta
    http-equiv="x-ua-compatible"
    content="IE=edge">
  <!-- 지금은 이 두 줄로 시작해요 -->
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body>
  <h1>부산 날씨</h1>
  <p>첫 줄이 있어도 없어도 똑같이 보여요.</p>
</body>`,
    attrs: [['http-equiv', 'x-ua-compatible 로 적어요', 'x-ua-compatible'], ['content', '표준이 허락하는 값은 하나뿐이에요', 'IE=edge']],
    parent: ['head'],
    see: ['attr-http-equiv', 'idea-quirks-mode', 'doctype', 'meta-viewport', 'meta-charset'],
    kw: '인터넷 익스플로러 IE 호환성 보기 호환 모드 edge 옛 브라우저 크로스 브라우징',
    mdn: 'Web/HTML/Reference/Elements/meta/http-equiv#x-ua-compatible',
  },
  {
    id: 'link-stylesheet', name: '<link rel="stylesheet">', ko: 'CSS 파일 잇기', cat: 'meta', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '바깥에 둔 CSS 파일을 이 문서에 이어요. media 를 붙이면 화면이 넓을 때나 인쇄할 때처럼 조건이 맞을 때만 써요.',
    pro: '브라우저는 CSS 를 다 받을 때까지 화면 그리기를 미뤄요. 그래야 꾸밈 없는 글이 먼저 번쩍 보이지 않아요. media 가 맞지 않는 파일도 받기는 하지만, 그리기를 기다리게 하지는 않아요. 파일이 여럿이고 명시도가 같으면 뒤에 적은 파일의 규칙이 이겨요. 서버가 그 파일을 text/css 로 보내지 않으면 쓰지 않아요.',
    tips: ['화면 크기마다 파일을 나눠도 안 맞는 파일까지 다 받아요. 덜 받으려고 나누는 것이라면 파일 하나에 @media 로 적어요.', '고친 CSS 가 안 보이면 브라우저가 옛 파일을 쓰고 있을 때가 많아요. 주소 뒤에 물음표와 판 번호를 붙이면 새로 받아요.', '먼저 깔 규칙을 위에, 덮어쓸 규칙을 아래에 이어요. 차례가 바뀌면 고친 것이 안 먹어요.'],
    code: `<head>
  <link
    rel="stylesheet"
    href="style.css"
    media="(min-width: 200px)">
</head>
<body>
  <p class="file">이 글이 파랗다면 style.css 를 쓰는 중이에요.</p>
  <p>media 를 print 로 고치면 검은 글로 돌아와요.</p>
</body>`,
    attrs: [['rel', 'stylesheet 로 적어요', 'stylesheet'], ['href', 'CSS 파일의 주소', 'style.css'], ['media', '이 조건이 맞을 때만 써요', 'print · (min-width: 600px)'], ['disabled', '있으면 받지도 않아요. JS 로 떼면 그때 받아서 써요'], ['title', '고를 수 있는 꾸밈의 이름. rel="alternate stylesheet" 와 함께 적어요. 고르는 메뉴는 파이어폭스에만 있어요', '큰 글씨']],
    parent: ['head'],
    see: ['link', 'style', 'attr-media', 'css:idea-cascade', 'css:at-media', 'attr-blocking', 'link-alternate-stylesheet'],
    kw: '스타일시트 css 연결 안됨 css 안먹힘 외부 스타일 인쇄용 css 조건 캐시 새로고침',
    mdn: 'Web/HTML/Reference/Attributes/rel#stylesheet',
  },
  {
    id: 'link-canonical', name: '<link rel="canonical">', ko: '대표 주소 알리기', cat: 'meta', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '같은 글이 여러 주소로 열릴 때, 검색에 실을 대표 주소 하나를 알려요. 뒤에 꼬리표가 붙은 주소들까지 하나로 모아 줘요.',
    pro: '명령이 아니라 강한 귀띔이에요. 검색 엔진은 본문이 정말 같은지, 사이트 지도와 링크가 어느 주소를 쓰는지도 함께 보고 대표를 골라요. https 부터 다 적은 절대 주소를 head 안에 하나만 적고, 대표 페이지 자신에도 같은 줄을 둬요. PDF 처럼 HTML 이 아닌 파일은 서버의 Link 머리말로 알려요.',
    tips: ['목록의 2쪽, 3쪽을 모두 1쪽으로 모으지 않아요. 2쪽부터 있는 글이 검색에서 빠질 수 있어요.', '만들 때 쓰던 시험용 주소가 남아 있기 쉬워요. 사이트를 열기 전에 href 가 진짜 주소인지 봐요.', 'noindex 와 함께 적지 않아요. 싣지 말라는 말과 이 주소로 실으라는 말이 부딪혀요.'],
    code: `<head>
  <link
    rel="canonical"
    href="https://example.com/jeju">
  <title>제주 여행 기록</title>
</head>
<body>
  <ul>
    <li>example.com/jeju?from=mail</li>
    <li>example.com/jeju?sort=new</li>
    <li>www.example.com/jeju</li>
  </ul>
  <p>example.com/jeju</p>
</body>`,
    css: `ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  width: fit-content;
  margin-bottom: 6px;
  padding: 4px 12px;
  border: 1px solid #c3c9dc;
  border-radius: 99px;
  color: #5b6070;
}
p {
  margin: 0;
  color: #3451c6;
  font-size: 18px;
  font-weight: 700;
}
p::before {
  content: "↓ 검색에는 이 주소 하나로 모여요";
  display: block;
  margin: 10px 0 2px;
  color: #1b1d22;
  font-size: 13px;
  font-weight: 400;
}`,
    attrs: [['rel', 'canonical 로 적어요', 'canonical'], ['href', '대표 주소. https 부터 다 적어요', 'https://example.com/jeju']],
    parent: ['head'],
    see: ['idea-seo', 'meta-robots', 'link-alternate-lang', 'idea-url-path', 'link', 'link-rss'],
    kw: '캐노니컬 카노니컬 대표 URL 중복 페이지 중복 콘텐츠 같은 글 여러 주소 utm 파라미터 검색 중복',
    mdn: 'Web/HTML/Reference/Attributes/rel#canonical',
  },
  {
    id: 'link-alternate-lang', name: '<link rel="alternate" hreflang="en">', ko: '다른 말로 된 같은 글', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '같은 글을 여러 나라 말로 만들었을 때 서로의 주소를 알려 줘요. 검색 엔진이 찾는 사람의 말에 맞는 페이지를 골라 보여 줘요.',
    pro: '자기 자신까지 넣은 똑같은 목록을 언어마다 적어요. 한쪽만 가리키면 검색 엔진이 믿지 않아요. hreflang 에는 언어를 먼저 적고 나라는 뒤에 붙여요. 한국어는 ko 이고 나라를 뜻하는 kr 이 아니에요. 영국 영어는 en-GB 예요. 맞는 말이 없는 사람에게 보여 줄 페이지는 x-default 로 적어요. 같은 목록을 사이트 지도 파일이나 서버의 Link 머리말로 알려도 돼요.',
    tips: ['영어 페이지의 canonical 은 영어 페이지를 가리켜야 해요. 한국어 페이지를 가리키면 영어 페이지가 검색에서 빠져요.', '접속한 나라를 보고 다른 말로 저절로 옮기지 않아요. 여행 중인 사람과 검색 로봇이 원하는 페이지를 못 봐요.', '이 줄은 사람에게 안 보여요. 화면에도 말을 고르는 링크를 둬요.'],
    code: `<head>
  <link hreflang="ko"
    rel="alternate" href="https://example.com/ko/">
  <link hreflang="en"
    rel="alternate" href="https://example.com/en/">
  <link hreflang="x-default"
    rel="alternate" href="https://example.com/">
</head>
<body>
  <dl>
    <dt>한국어로 찾은 사람</dt>
    <dd>오늘의 제주 날씨</dd>
    <dt>영어로 찾은 사람</dt>
    <dd lang="en">Jeju weather today</dd>
  </dl>
</body>`,
    css: `dt { color: #5b6070; }
dd {
  width: 240px;
  margin: 4px 0 14px;
  padding: 10px 14px;
  border: 1px solid #c3c9dc;
  border-radius: 10px;
  color: #3451c6;
  font-size: 17px;
}`,
    attrs: [['rel', 'alternate 로 적어요', 'alternate'], ['hreflang', '그 페이지의 언어. 나라는 뒤에 붙여요', 'ko · en · en-GB · x-default'], ['href', '그 페이지의 절대 주소', 'https://example.com/en/']],
    parent: ['head'],
    see: ['attr-hreflang', 'attr-lang', 'link-canonical', 'idea-i18n', 'idea-seo'],
    kw: '다국어 영어 페이지 번역 페이지 언어별 주소 x-default 해외 검색 글로벌 alternate 대체 언어',
    mdn: 'Web/HTML/Reference/Attributes/rel#alternate',
  },
  {
    id: 'link-rss', name: '<link rel="alternate" type="application/rss+xml">', ko: '새 글 알림 주소', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '새 글 목록을 담은 RSS 파일이 어디 있는지 알려요. 구독 프로그램에 사이트 주소만 넣어도 이 줄을 보고 찾아가요.',
    pro: 'RSS 는 글의 제목, 주소, 쓴 때를 차례로 담은 XML 파일이에요. type="application/rss+xml" 로 적고, Atom 이라는 다른 꼴이면 type="application/atom+xml" 로 적어요. title 은 구독 목록에 보일 이름이에요. 여럿을 적으면 첫 번째가 기본이 돼요. 본문에 둔 a 링크는 저절로 찾을 때 쓰이지 않으니 head 에도 꼭 적어요.',
    tips: ['브라우저는 대개 RSS 가 있다고 화면에 알려 주지 않아요. 본문에도 RSS 링크를 하나 둬요.', 'RSS 파일의 주소를 바꾸면 구독하던 사람이 새 글을 못 받아요. 옛 주소를 새 주소로 이어 둬요.', '팟캐스트도 RSS 로 나눠요. 소리 파일의 주소를 글마다 함께 담아요.'],
    code: `<head>
  <link
    rel="alternate"
    type="application/rss+xml"
    title="나의 여행 기록"
    href="/feed.xml">
</head>
<body>
  <p><a href="/feed.xml">RSS 로 새 글 받기</a></p>
  <h2>구독 프로그램에서 보면</h2>
  <ul>
    <li>비 오는 제주의 사흘 <small>오늘</small></li>
    <li>강릉에서 만난 첫눈 <small>어제</small></li>
  </ul>
</body>`,
    css: `h2 {
  margin: 18px 0 8px;
  font-size: 14px;
}
ul {
  width: 260px;
  margin: 0;
  padding: 0;
  border: 1px solid #c3c9dc;
  border-radius: 10px;
  list-style: none;
}
li {
  display: flex;
  justify-content: space-between;
  padding: 10px 14px;
}
li + li { border-top: 1px solid #e3e6f0; }
small { color: #5b6070; }`,
    attrs: [['rel', 'alternate 로 적어요', 'alternate'], ['type', '새 글 목록의 꼴', 'application/rss+xml · application/atom+xml'], ['title', '구독 목록에 보일 이름', '나의 여행 기록'], ['href', '그 파일의 주소', '/feed.xml']],
    parent: ['head'],
    see: ['link', 'attr-type', 'attr-rel', 'article', 'idea-seo'],
    kw: 'RSS 피드 구독 새 글 알림 atom 팟캐스트 구독기 feed 블로그 구독',
    mdn: 'Web/HTML/Reference/Attributes/rel#alternate',
  },
  {
    id: 'link-apple-touch-icon', name: '<link rel="apple-touch-icon">', ko: '아이폰 홈 화면 그림', cat: 'meta', lv: 2, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '아이폰 홈 화면에 이 사이트를 놓았을 때 보일 아이콘을 정해요. 가로와 세로가 180 픽셀인 PNG 그림 하나면 돼요.',
    pro: '아이폰은 탭에 쓰는 rel="icon" 그림을 홈 화면에 쓰지 않아요. 이 줄이 없으면 사이트 맨 위의 apple-touch-icon.png 를 찾아봐요. 웹 앱 매니페스트에도 아이콘이 있으면 이 줄에 적은 것이 이겨요. 아이패드는 167 이나 152 픽셀을 쓰는데, 180 하나만 둬도 알아서 줄여요. 표준에는 없는 값이지만 오래전부터 널리 써요.',
    tips: ['둥근 모서리는 아이폰이 깎아요. 그림은 네모로 꽉 채우고 미리 둥글리지 않아요.', '바탕을 투명하게 비워 두면 까맣게 채워져요. 바탕색까지 칠한 PNG 로 만들어요.', '그림을 바꿔도 이미 홈 화면에 놓은 아이콘은 그대로예요. 지우고 다시 놓아야 바뀌어요.'],
    code: `<head>
  <link
    rel="apple-touch-icon"
    sizes="180x180"
    href="icon-180.png">
</head>
<body>
  <figure>
    <img src="mountain.svg" alt="">
    <figcaption>올리는 그림</figcaption>
  </figure>
  <figure class="home">
    <img src="mountain.svg" alt="">
    <figcaption>홈 화면</figcaption>
  </figure>
</body>`,
    css: `body {
  display: flex;
  gap: 22px;
}
figure {
  margin: 0;
  font-size: 13px;
  text-align: center;
}
img {
  display: block;
  width: 88px;
  height: 88px;
  margin-bottom: 6px;
  object-fit: cover;
}
.home img { border-radius: 20px; }`,
    attrs: [['rel', 'apple-touch-icon 으로 적어요', 'apple-touch-icon'], ['href', '아이콘 그림의 주소. PNG 로 만들어요', 'icon-180.png'], ['sizes', '그림의 크기', '180x180']],
    parent: ['head'],
    see: ['link-icon', 'meta-apple-web-app', 'idea-manifest', 'link', 'attr-sizes'],
    kw: '아이폰 앱 아이콘 홈 화면에 추가 아이콘 애플 터치 아이콘 180x180 아이콘 까맣게 웹앱 아이콘',
    mdn: 'Web/HTML/Reference/Attributes/rel#apple-touch-icon',
  },
  {
    id: 'link-preconnect', name: '<link rel="preconnect">', ko: '서버에 미리 이어 두기', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '곧 쓸 다른 서버와 미리 연결해 둬요. 글꼴이나 그림을 그 서버에서 받을 때, 연결하느라 기다리는 시간이 줄어요.',
    pro: '다른 서버에서 처음 받을 때는 주소를 찾고, 연결하고, 암호로 주고받자는 약속까지 맺은 다음에야 파일이 와요. 이 줄을 적으면 CSS 를 읽는 동안 그 앞일을 끝내 둬요. 글꼴처럼 CORS 로 받는 파일은 쿠키를 보내지 않는 다른 연결을 써요. 그래서 crossorigin 을 붙여야 그 연결이 준비돼요. 한 서버에서 그림과 글꼴을 다 받으면 붙인 줄과 안 붙인 줄을 둘 다 적어요. 귀띔이라 브라우저가 건너뛸 수도 있어요.',
    tips: ['내 사이트의 주소는 적지 않아요. 페이지를 받으면서 이미 이어져 있어요.', '어느 서버가 늦는지는 개발자 도구의 네트워크 탭에서 봐요. 파일을 누르면 연결에 걸린 시간이 따로 나와요.', '조금 늦게 떠도 되는 지도나 동영상 서버라면 주소만 미리 찾는 dns-prefetch 로 충분해요.'],
    code: `<head>
  <link rel="preconnect"
    href="https://cdn.example.com"
    crossorigin>
</head>
<body>
  <h2>그냥 두면</h2>
  <ol>
    <li>CSS 읽기</li>
    <li class="connect">연결하기</li>
    <li>글꼴 받기</li>
  </ol>
  <h2>미리 이어 두면</h2>
  <ol class="early">
    <li>CSS 읽기</li>
    <li class="connect">연결하기</li>
    <li>글꼴 받기</li>
  </ol>
</body>`,
    css: `h2 {
  margin: 0 0 6px;
  font-size: 14px;
}
ol {
  display: grid;
  grid-template-columns: repeat(3, 88px);
  gap: 4px;
  margin: 0 0 16px;
  padding: 0;
  list-style: none;
}
li {
  padding: 8px 4px;
  border-radius: 6px;
  background: #dbe1ff;
  font-size: 14px;
  text-align: center;
}
.connect { background: #ffd65a; }
/* CSS 를 읽는 동안 밑에서 함께 연결해요 */
.early .connect { grid-area: 2 / 1; }
.early li:last-child { grid-area: 1 / 2; }
body::after {
  content: "오른쪽에 있을수록 나중에 하는 일이에요.";
  color: #5b6070;
  font-size: 13px;
}`,
    attrs: [['rel', 'preconnect 로 적어요', 'preconnect'], ['href', '이어 둘 서버의 주소. 서버 이름까지만 적어요', 'https://cdn.example.com'], ['crossorigin', '글꼴이나 fetch() 처럼 CORS 로 받을 때 붙여요']],
    parent: ['head'],
    see: ['link-dns-prefetch', 'link-preload', 'idea-resource-hints', 'attr-crossorigin', 'js:idea-https', 'js:idea-cdn'],
    kw: '프리커넥트 미리 연결 웹폰트 느림 글꼴 늦게 뜸 CDN 연결 시간 TLS 핸드셰이크 첫 화면 빠르게',
    mdn: 'Web/HTML/Reference/Attributes/rel/preconnect',
  },
  {
    id: 'link-dns-prefetch', name: '<link rel="dns-prefetch">', ko: '서버 번호 미리 찾기', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true, since: 2024,
    easy: '곧 쓸 다른 서버의 번호를 미리 찾아 둬요. 브라우저는 이름이 아니라 번호로 서버를 찾아가는데, 그 번호를 묻는 시간을 아껴요.',
    pro: '이름으로 번호를 찾는 일을 DNS 라고 해요. 대개 금방 끝나지만, 통신이 느린 곳에서는 새 서버를 만날 때마다 조금씩 늦어져요. 이 줄은 번호까지만 찾고 연결은 하지 않아요. 그래서 여러 서버에 적어도 부담이 작아요. 파이어폭스는 127 부터 https 페이지에서도 되고, 아이폰 사파리는 26 부터 돼요. 귀띔이라 모르는 브라우저는 그냥 지나가고, 페이지는 똑같이 떠요.',
    tips: ['href 에는 서버 이름까지만 적어요. 뒤에 파일 이름을 붙여도 쓰이지 않아요.', '내 사이트의 주소는 적어도 소용없어요. 페이지를 받을 때 이미 찾은 번호예요.', '첫 화면에 꼭 쓰는 서버라면 preconnect 로 연결까지 해 둬요. 이 줄은 조금 뒤에 쓸 서버에 알맞아요.'],
    code: `<head>
  <link
    rel="dns-prefetch"
    href="https://img.example.com">
  <link
    rel="dns-prefetch"
    href="https://map.example.com">
</head>
<body>
  <dl>
    <dt>img.example.com</dt>
    <dd>203.0.113.7</dd>
    <dt>map.example.com</dt>
    <dd>203.0.113.9</dd>
  </dl>
</body>`,
    css: `dl {
  display: grid;
  grid-template-columns: 150px 120px;
  width: fit-content;
  margin: 0 0 10px;
  border: 1px solid #c3c9dc;
  border-radius: 10px;
}
dt, dd {
  margin: 0;
  padding: 10px 14px;
}
dd {
  color: #3451c6;
  font-weight: 700;
}
dl::before, dl::after {
  padding: 8px 14px;
  background: #dbe1ff;
  font-size: 13px;
}
dl::before {
  content: "서버 이름";
  border-radius: 9px 0 0;
}
dl::after {
  content: "찾은 번호";
  grid-area: 1 / 2;
  border-radius: 0 9px 0 0;
}
body::after {
  content: "연결은 아직이에요. 번호만 미리 알아 뒀어요.";
  color: #5b6070;
  font-size: 13px;
}`,
    attrs: [['rel', 'dns-prefetch 로 적어요', 'dns-prefetch'], ['href', '번호를 찾아 둘 서버의 주소', 'https://img.example.com']],
    parent: ['head'],
    see: ['link-preconnect', 'js:idea-dns', 'idea-resource-hints', 'link-preload', 'link'],
    kw: 'DNS 프리페치 도메인 미리 조회 IP 주소 찾기 이미지 서버 느림 외부 서버 리소스 힌트 디엔에스',
    mdn: 'Web/HTML/Reference/Attributes/rel/dns-prefetch',
  },
  {
    id: 'link-prefetch', name: '<link rel="prefetch">', ko: '다음 것 미리 받기', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '다음에 열 페이지에서 쓸 파일을 한가할 때 받아 둬요. 그 페이지를 열면 이미 받아 둔 것이라 바로 보여요.',
    pro: '지금 페이지에 쓸 것을 먼저 받고, 이 파일은 가장 낮은 순위로 받아서 브라우저의 캐시에 넣어 둬요. 같은 사이트의 다음 페이지에서 쓸 파일에만 뜻이 있어요. 캐시를 사이트마다 따로 두는 브라우저가 많아서, 다른 사이트로 넘어가면 받아 둔 것을 못 써요. 크롬과 파이어폭스는 https 페이지에서 되고, 사파리는 아직 안 돼요. 귀띔이라 브라우저가 안 받을 수도 있어요.',
    tips: ['지금 페이지에서 쓸 파일이면 preload 로 적어요. prefetch 로 적으면 맨 나중에 받아서 오히려 늦어요.', '서버가 no-store 로 보내는 파일은 캐시에 담지 못해요. 미리 받은 것은 버려지고 또 받아요.', '다음 페이지를 통째로 준비하려면 speculationrules 가 나아요. 이 줄은 그림이나 CSS 같은 파일에 알맞아요.'],
    code: `<head>
  <link
    rel="prefetch"
    href="night.svg">
</head>
<body>
  <section>
    <h2>지금 페이지</h2>
    <img class="kept" src="night.svg" alt="받아 둔 밤 하늘 그림">
    <p>안 보이게 받아 둬요</p>
  </section>
  <section>
    <h2>다음 페이지</h2>
    <img src="night.svg" alt="별이 뜬 밤 하늘">
    <p>누르면 바로 보여요</p>
  </section>
</body>`,
    css: `body {
  display: flex;
  gap: 12px;
}
section {
  width: 140px;
  padding: 12px;
  border: 1px solid #c3c9dc;
  border-radius: 10px;
  text-align: center;
}
h2 {
  margin: 0 0 10px;
  font-size: 14px;
}
img {
  display: block;
  height: 96px;
  margin: 0 auto 8px;
}
.kept {
  outline: 2px dashed #3451c6;
  outline-offset: 2px;
  opacity: 0.3;
}
p {
  margin: 0;
  color: #5b6070;
  font-size: 13px;
}`,
    attrs: [['rel', 'prefetch 로 적어요', 'prefetch'], ['href', '다음 페이지에서 쓸 파일의 주소', 'night.svg'], ['crossorigin', '글꼴처럼 CORS 로 받는 파일에 붙여요']],
    parent: ['head'],
    see: ['link-preload', 'script-speculationrules', 'idea-resource-hints', 'js:idea-http-cache', 'link'],
    kw: '프리페치 다음 페이지 미리 받기 미리 다운로드 캐시에 담기 페이지 이동 빠르게 사파리 안됨 한가할 때',
    mdn: 'Web/HTML/Reference/Attributes/rel/prefetch',
  },
  {
    id: 'link-modulepreload', name: '<link rel="modulepreload">', ko: '모듈 미리 받기', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true, since: 2023,
    easy: 'JS 모듈을 미리 받아 둬요. 모듈이 다른 모듈을 부르고 그 모듈이 또 부르는 사이트에서, 차례로 기다리는 시간을 줄여요.',
    pro: '브라우저는 모듈을 받아서 열어 봐야 그 안의 import 를 알 수 있어요. 그래서 이어진 모듈이 한 단계씩 늦게 와요. 이 줄을 적으면 한꺼번에 받아요. preload 와 달리 받은 코드를 읽어 두기까지 해요. 돌리는 것은 정말로 부를 때예요. 그 모듈이 부르는 것까지 알아서 받아 줄지는 브라우저마다 달라요. 필요한 모듈을 한 줄씩 모두 적는 편이 확실해요.',
    tips: ['모듈이 아닌 보통 스크립트에는 쓰지 않아요. 그때는 rel="preload" 와 as="script" 를 적어요.', '묶는 도구(번들러)가 이 줄을 저절로 넣어 주기도 해요. 손으로 적기 전에 만들어진 HTML 을 먼저 봐요.', '첫 화면에 쓰는 모듈만 적어요. 나중에 import() 로 부를 것까지 적으면 나눠 둔 보람이 없어요.'],
    code: `<head>
  <link
    rel="modulepreload"
    href="count.js">
</head>
<body>
  <p>trip.js 안에서 count.js 를 불러요.</p>
  <h2>그냥 두면</h2>
  <ol>
    <li>trip.js 받기</li>
    <li>count.js 받기</li>
  </ol>
  <h2>미리 받으면</h2>
  <ol class="early">
    <li>trip.js 받기</li>
    <li>count.js 받기</li>
  </ol>
</body>`,
    css: `p { margin: 0 0 14px; }
h2 {
  margin: 0 0 6px;
  font-size: 14px;
}
ol {
  margin: 0 0 14px;
  padding: 0;
  list-style: none;
}
li {
  width: 116px;
  margin-bottom: 4px;
  padding: 6px 10px;
  border-radius: 6px;
  background: #dbe1ff;
  font-size: 14px;
}
/* trip.js 를 다 받아야 count.js 를 알게 돼요 */
li + li {
  margin-left: 136px;
  background: #ffd65a;
}
.early li + li { margin-left: 0; }
body::after {
  content: "오른쪽에 있을수록 나중에 하는 일이에요.";
  color: #5b6070;
  font-size: 13px;
}`,
    attrs: [['rel', 'modulepreload 로 적어요', 'modulepreload'], ['href', '미리 받을 모듈의 주소', 'count.js'], ['as', '모듈이 쓰일 곳. 안 적으면 script 로 봐요', 'script · worker'], ['integrity', '파일이 바뀌지 않았는지 견줄 값']],
    parent: ['head'],
    see: ['link-preload', 'js:module-script', 'js:import', 'js:import-dynamic', 'attr-as', 'idea-resource-hints'],
    kw: '모듈 프리로드 module preload import 느림 모듈 여러 개 폭포수 워터폴 번들러 ES 모듈 미리 불러오기',
    mdn: 'Web/HTML/Reference/Attributes/rel/modulepreload',
  },
  {
    id: 'link-next-prev', name: '<link rel="prev"> · <link rel="next">', ko: '이어지는 글의 앞뒤', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '여러 편으로 이어지는 글에서 바로 앞 편과 바로 뒤 편의 주소를 알려요. 여행 일기처럼 차례가 있는 글에 써요.',
    pro: '첫 편에는 prev 를, 마지막 편에는 next 를 적지 않아요. 브라우저는 next 를 보고 다음 편을 미리 받아 둘 수 있어요. 구글은 이제 이 줄을 쓰지 않고 본문의 a 링크를 따라가지만, 보는 검색 엔진도 있어요. 그래서 화면에도 앞뒤로 가는 a 링크를 꼭 둬요. 같은 값을 그 a 에도 적을 수 있고, 뜻은 같아요.',
    tips: ['앞 편은 previous 가 아니라 prev 로 적어요.', '목록을 번호로 나눈 페이지에도 써요. 2쪽에서는 1쪽이 prev 이고 3쪽이 next 예요.', '링크 글을 앞, 뒤로만 적지 말고 그 편의 이름을 적어요. 어디로 가는지 알고 누를 수 있어요.'],
    code: `<head>
  <title>제주 여행 2일째</title>
  <link rel="prev" href="/trip/1">
  <link rel="next" href="/trip/3">
</head>
<body>
  <h1>제주 여행 2일째</h1>
  <p>비가 그쳐서 바닷가를 오래 걸었어요.</p>
  <nav aria-label="앞뒤 편">
    <a href="/trip/1" rel="prev">1일째</a>
    <a href="/trip/3" rel="next">3일째</a>
  </nav>
</body>`,
    css: `h1 {
  margin: 0;
  font-size: 20px;
}
nav {
  display: flex;
  justify-content: space-between;
  width: 260px;
  padding-top: 12px;
  border-top: 1px solid #c3c9dc;
}
a {
  padding: 10px 14px;
  border-radius: 8px;
  background: #dbe1ff;
  color: #1b1d22;
  text-decoration: none;
}
[rel="prev"]::before { content: "‹ "; }
[rel="next"]::after { content: " ›"; }`,
    attrs: [['rel="prev"', '바로 앞 편. 첫 편에는 안 적어요', '/trip/1'], ['rel="next"', '바로 뒤 편. 마지막 편에는 안 적어요', '/trip/3'], ['href', '그 편의 주소', '/trip/3']],
    parent: ['head'],
    see: ['make-pagination', 'nav', 'link-canonical', 'link-prefetch', 'attr-rel'],
    kw: '이전 글 다음 글 페이지 나누기 페이지네이션 연재 시리즈 이전 다음 링크 1편 2편 previous',
    mdn: 'Web/HTML/Reference/Attributes/rel#next',
  },
  {
    id: 'link-license', name: '<link rel="license">', ko: '가져다 써도 되는 조건', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', void: true, nosee: true,
    easy: '이 문서의 글이나 사진을 가져다 써도 되는지 적어 둔 페이지를 알려요. 출처만 적으면 되는지 같은 조건을 거기에 적어요.',
    pro: '문서에서 가장 중요한 내용에 걸리는 조건이에요. 사진 한 장을 소개하는 페이지라면 그 사진의 조건이고, 머리와 바닥의 글까지 다 써도 된다는 뜻은 아니에요. 어디까지인지 헷갈릴 만하면 화면에 글로도 또렷이 적어요. a 에 적어도 뜻은 같고 사람에게도 보여요. 옛 문서의 rel="copyright" 는 같은 뜻의 옛 이름이에요. 이제는 쓰지 않아요.',
    tips: ['조건이 안 적혀 있다고 마음대로 써도 되는 것은 아니에요. 그럴 때는 만든 사람에게 먼저 물어봐요.', '조건을 새로 짓기 어려우면 CC BY 처럼 널리 쓰는 것을 골라요. 그 조건의 공식 주소를 href 에 적어요.', '사진마다 조건이 다르면 이 한 줄로는 모자라요. 사진 밑에 하나씩 적고 구조화 데이터로도 알려요.'],
    code: `<head>
  <link
    rel="license"
    href="/license">
</head>
<body>
  <figure>
    <img src="mountain.svg" alt="해가 뜬 산">
    <figcaption>
      나래가 그린 산의 아침
      <a href="/license" rel="license">출처를 적으면 써도 돼요</a>
    </figcaption>
  </figure>
</body>`,
    css: `figure {
  width: 240px;
  margin: 0;
  border: 1px solid #c3c9dc;
  border-radius: 10px;
}
img {
  display: block;
  width: 100%;
  border-radius: 9px 9px 0 0;
}
figcaption { padding: 12px 14px; }
a {
  display: block;
  margin-top: 6px;
  color: #3451c6;
}`,
    attrs: [['rel', 'license 로 적어요', 'license'], ['href', '조건을 적은 페이지의 주소', '/license']],
    parent: ['head'],
    see: ['figure', 'small', 'footer', 'idea-structured-data', 'attr-rel'],
    kw: '라이선스 라이센스 저작권 출처 표시 사진 써도 되나 이용 조건 CC 크리에이티브 커먼즈 copyright 퍼가기',
    mdn: 'Web/HTML/Reference/Attributes/rel#license',
  },
  {
    id: 'rel-noopener', name: 'rel="noopener"', ko: '새 창과 이어짐 끊기', cat: 'meta', lv: 2, kind: 'attr',
    easy: '새로 연 창이 원래 창을 건드리지 못하게 둘 사이를 끊어요. 잘 모르는 사이트를 새 창으로 열 때 지켜 줘요.',
    pro: '끊지 않으면 새 창의 스크립트가 window.opener 로 원래 창을 다른 주소로 옮길 수 있어요. 새 창을 보는 사이에 원래 창이 가짜 로그인 화면으로 바뀌는 식이에요. target="_blank" 로 열면 요즘 브라우저가 저절로 끊어요. 하지만 target 에 이름을 적은 창과 window.open() 으로 연 창은 저절로 끊기지 않아요. 두 창이 서로 이야기해야 하면 거꾸로 rel="opener" 를 적어요.',
    tips: ['이름 붙인 창은 같은 창을 다시 쓰는데, noopener 를 적으면 누를 때마다 새 창이 열려요. 다만 그 이름의 창이 이미 열려 있으면 그 창을 쓰고, 이어짐도 안 끊겨요.', '어디서 왔는지는 그대로 알려져요. 그것까지 숨기려면 noreferrer 를 적어요.', 'window.open() 에 noopener 를 넣으면 null 을 돌려줘요. 연 창을 JS 로 다룰 일이 없을 때만 넣어요.'],
    code: `<p>
  <a href="https://example.com" target="help">이름만 적기</a>
</p>
<p>
  <a href="https://example.com" target="map" rel="noopener">noopener</a>
</p>
<p>
  <a href="https://example.com" target="_blank">_blank</a>
</p>`,
    css: `p {
  display: flex;
  align-items: center;
  margin: 0 0 10px;
  text-align: center;
}
a {
  width: 96px;
  padding: 10px 0;
  border: 1px solid #c3c9dc;
  border-radius: 8px;
  color: #3451c6;
}
p::before {
  content: "이어짐";
  order: 1;
  width: 64px;
  border-bottom: 3px solid #b3400a;
  color: #b3400a;
  font-size: 13px;
}
/* 끊긴 것은 점선으로 */
p:has([rel~="noopener"], [target="_blank"])::before {
  content: "끊김";
  border-bottom: 3px dotted #c3c9dc;
  color: #5b6070;
}
p::after {
  content: "새 창";
  order: 2;
  padding: 10px 16px;
  border: 1px solid #c3c9dc;
  border-radius: 8px;
}`,
    attrs: [['rel', '링크와의 관계. 띄어쓰기로 여럿 적어요', 'noopener'], ['target', '열 곳. 이름을 적으면 그 이름의 창을 다시 써요', '_blank · help']],
    see: ['rel-noreferrer', 'attr-target', 'attr-rel', 'idea-link-safety', 'js:window-open', 'rel-external', 'rel-opener'],
    kw: '노오프너 새 탭 보안 window.opener 탭 내빙 피싱 blank 같이 쓰기 원래 창 바뀜 opener',
    mdn: 'Web/HTML/Reference/Attributes/rel/noopener',
  },
  {
    id: 'rel-noreferrer', name: 'rel="noreferrer"', ko: '어디서 왔는지 숨기기', cat: 'meta', lv: 2, kind: 'attr',
    easy: '링크를 눌러 다른 사이트로 갈 때 어느 사이트에서 왔는지 알리지 않아요. 내 사이트를 알리고 싶지 않은 링크에 적어요.',
    pro: '링크를 누르면 브라우저는 Referer 라는 머리말에 지금 사이트의 주소를 담아 보내요. 이 값을 적으면 그 머리말을 아예 보내지 않고, 받는 쪽의 document.referrer 도 빈 글이 돼요. 안 적어도 다른 사이트에는 페이지 주소까지는 가지 않고 사이트 주소만 가는데, 그것마저 숨겨요. noopener 도 함께 적은 것으로 쳐요. a, area, form 에 적어요.',
    tips: ['이렇게 온 손님은 받는 쪽의 방문 통계에서 주소를 직접 친 사람처럼 보여요.', '손님을 보내고 대가를 받는 제휴 링크에는 조심해요. 내가 보낸 손님으로 세지 못할 수 있어요.', '문서의 모든 링크에 걸 때는 하나씩 적지 않아요. 이름이 referrer 인 meta 한 줄이면 돼요.'],
    code: `<p>
  <a href="https://example.com">부산 여행 사이트</a>
</p>
<p>
  <a href="https://example.com" rel="noreferrer">부산 여행 사이트</a>
</p>`,
    css: `p { margin: 0 0 16px; }
/* 받는 사이트가 아는 것 */
p::after {
  content: "‘나의 여행 기록’에서 오셨네요!";
  display: block;
  width: fit-content;
  margin-top: 8px;
  padding: 10px 14px;
  border-radius: 4px 14px 14px;
  background: #dbe1ff;
  color: #1b1d22;
}
p:has([rel~="noreferrer"])::after {
  content: "어디서 오셨는지 모르겠어요.";
  background: #e9ebf2;
  color: #5b6070;
}`,
    attrs: [['rel', '링크와의 관계. 띄어쓰기로 여럿 적어요', 'noreferrer'], ['referrerpolicy', '아예 숨기지 않고 얼마나 알릴지 고를 때 써요', 'origin · same-origin']],
    see: ['meta-referrer', 'attr-referrerpolicy', 'rel-noopener', 'attr-rel', 'idea-link-safety'],
    kw: '노리퍼러 리퍼러 숨기기 유입 경로 referer 안 보내기 어디서 왔는지 개인정보 방문 통계 direct',
    mdn: 'Web/HTML/Reference/Attributes/rel/noreferrer',
  },
  {
    id: 'rel-nofollow', name: 'rel="nofollow"', ko: '추천 아닌 링크 표시', cat: 'meta', lv: 2, kind: 'attr',
    easy: '링크는 걸지만 추천하는 것은 아니라고 검색 엔진에 알려요. 조심하라고 보여 주는 나쁜 사이트의 주소 같은 곳에 적어요.',
    pro: '검색 엔진은 링크를 추천으로 여겨서, 링크를 많이 받은 페이지를 더 믿어요. 이 값은 그 추천에서 빼 달라는 귀띔이에요. 사람이 누르면 똑같이 열리고 브라우저의 동작도 그대로예요. 대개 이 링크를 따라가지 않지만, 검색 엔진이 다른 길로 그 페이지를 알게 되면 검색에 실려요. 페이지의 모든 링크에 걸려면 이름이 robots 인 meta 에 nofollow 를 적어요.',
    tips: ['내 사이트의 페이지를 검색에서 숨기려고 쓰지 않아요. 그때는 그 페이지에 noindex 를 적어요.', '손님이 적은 링크에는 ugc, 돈을 받은 링크에는 sponsored 라는 더 또렷한 값이 있어요.', '바깥 링크마다 버릇처럼 붙이지 않아요. 믿고 알려 주는 곳이면 그냥 걸어 둬요.'],
    code: `<p>
  예약하기 전에
  <a href="https://example.com/safe">안전하게 예약하는 법</a>을 읽어요.
</p>
<p>
  이런 가짜 사이트를 조심해요.
  <a href="https://example.com/fake" rel="nofollow">제주 숙소 90% 할인</a>
</p>`,
    css: `p { max-width: 280px; }
a { color: #3451c6; }
[rel~="nofollow"] {
  color: #b3400a;
  text-decoration-style: dotted;
}
[rel~="nofollow"]::after {
  content: "추천 아님";
  display: inline-block;
  margin-left: 6px;
  padding: 1px 8px;
  border-radius: 99px;
  background: #fff0d6;
  font-size: 12px;
}`,
    attrs: [['rel', '링크와의 관계. 띄어쓰기로 여럿 적어요', 'nofollow']],
    see: ['rel-ugc-sponsored', 'meta-robots', 'idea-seo', 'attr-rel', 'a'],
    kw: '노팔로우 노팔로 검색 엔진 링크 추천 백링크 SEO 링크 따라가지 않기 구글 링크 점수',
    mdn: 'Web/HTML/Reference/Attributes/rel#nofollow',
  },
  {
    id: 'rel-ugc-sponsored', name: 'rel="ugc" · rel="sponsored"', ko: '손님 글 · 광고 링크', cat: 'meta', lv: 3, kind: 'attr',
    easy: '좋아서 추천한 링크가 아니라고 검색 엔진에 알려요. 손님이 댓글에 적은 링크에는 ugc, 돈을 받고 건 링크에는 sponsored 를 적어요.',
    pro: 'ugc 는 사용자가 만든 내용(user generated content)을 줄인 말이에요. 구글이 2019년에 nofollow 를 더 잘게 나누며 만든 값이라 HTML 표준의 목록에는 없어요. 브라우저는 아무 일도 하지 않고 검색 엔진만 읽어요. 값은 띄어쓰기로 여럿 적을 수 있어요. 이 값을 모르는 검색 엔진도 있으니 nofollow 를 나란히 적어 두면 좋아요. 예전처럼 nofollow 만 적어 둔 광고 링크는 그대로 둬도 돼요.',
    tips: ['댓글을 화면에 넣는 코드에서 저절로 붙게 해요. 사람이 하나씩 붙이면 꼭 빠져요.', '돈이나 물건을 받고 건 링크에 표시가 없으면 검색에서 불이익을 받을 수 있어요.', '이 값은 로봇만 읽어요. 사람에게는 화면의 글로 광고라고 알려요.'],
    code: `<article>
  <h2>여름의 댓글</h2>
  <p>저는 이 시장도 좋았어요.</p>
  <a href="https://example.com/busan" rel="ugc nofollow">부산 시장 지도</a>
</article>
<aside>
  <h2>광고</h2>
  <a href="https://example.com/bag" rel="sponsored">가벼운 여행 가방</a>
</aside>`,
    css: `article, aside {
  width: 230px;
  margin-bottom: 12px;
  padding: 12px 14px;
  border-radius: 4px 14px 14px;
  background: #e9ebf2;
}
aside {
  border: 2px dashed #ffd65a;
  border-radius: 10px;
  background: #fffaf0;
}
h2 {
  margin: 0 0 6px;
  color: #5b6070;
  font-size: 13px;
}
p { margin: 0 0 4px; }
a { color: #3451c6; }
a::after {
  margin-left: 6px;
  padding: 1px 7px;
  border-radius: 99px;
  background: #3451c6;
  color: #fff;
  font-size: 12px;
}
[rel~="ugc"]::after { content: "ugc"; }
[rel~="sponsored"]::after { content: "sponsored"; }`,
    attrs: [['rel', '링크와의 관계. 띄어쓰기로 여럿 적어요', 'ugc nofollow · sponsored'], ['href', '손님이 적은 주소면 http 나 https 로 시작하는지 먼저 봐요', 'https://example.com/busan']],
    see: ['rel-nofollow', 'make-comments', 'idea-seo', 'idea-link-safety', 'attr-rel'],
    kw: '댓글 링크 광고 링크 협찬 제휴 링크 스팸 댓글 스폰서 유료 링크 구글 불이익 사용자 글',
    mdn: 'Web/HTML/Reference/Attributes/rel',
  },
  {
    id: 'rel-me', name: 'rel="me"', ko: '나의 다른 계정', cat: 'meta', lv: 3, kind: 'attr',
    easy: '이 링크가 같은 사람의 다른 계정이라고 알려요. 내 소개 페이지에서 사진 계정이나 블로그로 가는 링크에 적어요.',
    pro: '사람 사이를 링크로 나타내려고 만든 XFN 이라는 약속에서 왔어요. 브라우저는 이 값으로 아무 일도 하지 않고, 다른 서비스가 읽어요. 내 사이트가 어떤 계정을 가리키고 그 계정의 소개 칸도 내 사이트를 가리키면, 둘을 같은 사람으로 보고 확인 표시를 붙여 주는 서비스가 있어요. 화면에 안 보이게 알리려면 head 에 같은 rel 을 적은 link 를 둬요.',
    tips: ['확인이 안 되면 두 주소를 한 글자씩 견줘 봐요. 끝의 빗금이나 www 하나가 달라서 어긋나는 일이 많아요.', 'JS 로 나중에 넣은 링크는 읽지 못하는 서비스가 많아요. 서버가 보내는 HTML 에 있어야 해요.', '누구나 볼 수 있는 표시예요. 따로 두고 싶은 계정은 잇지 않아요.'],
    code: `<section>
  <img src="mountain.svg" alt="">
  <h2>나래</h2>
  <p>걸으면서 찍고 적어요.</p>
  <a href="https://example.com/narae" rel="me">사진 모음</a>
  <a href="https://example.org/@narae" rel="me">짧은 글</a>
</section>`,
    css: `section {
  width: 220px;
  padding: 18px;
  border: 1px solid #c3c9dc;
  border-radius: 14px;
  text-align: center;
}
img {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  object-fit: cover;
}
h2 {
  margin: 8px 0 2px;
  font-size: 18px;
}
p {
  margin: 0 0 12px;
  color: #5b6070;
  font-size: 14px;
}
a {
  display: inline-block;
  padding: 8px 12px;
  border-radius: 99px;
  background: #dbe1ff;
  color: #1b1d22;
  font-size: 14px;
}
[rel~="me"]::after {
  content: " ✓";
  color: #3451c6;
}`,
    attrs: [['rel', '링크와의 관계. 띄어쓰기로 여럿 적어요', 'me'], ['href', '같은 사람의 다른 페이지', 'https://example.com/narae']],
    see: ['make-profile-card', 'attr-rel', 'meta-author', 'address', 'link'],
    kw: '본인 확인 내 계정 연결 소셜 계정 인증 표시 프로필 링크 XFN 같은 사람 relme 자기소개',
    mdn: 'Web/HTML/Reference/Attributes/rel/me',
  },
  {
    id: 'script-json', name: '<script type="application/json">', ko: '문서에 담아 둔 자료', cat: 'meta', lv: 2, kind: 'idea', box: 'hidden',
    easy: '화면에 안 보이는 자료를 문서 안에 담아 둬요. 서버가 HTML 을 만들 때 함께 넣어 두면, JS 가 따로 받지 않고 바로 꺼내 써요.',
    pro: 'type 이 브라우저가 아는 스크립트 종류가 아니면 돌리지 않고 글자로만 둬요. 표준에서는 이런 것을 데이터 블록이라고 불러요. 안의 글자는 textContent 로 꺼내고 JSON.parse() 로 바꿔서 써요. src 를 적어도 파일을 받아 오지 않으니 자료는 태그 안에 바로 적어요. 돌아가는 코드가 아니라서 인라인 스크립트를 막는 CSP 에도 걸리지 않아요.',
    tips: ['사용자가 적은 글을 담을 때는 < 를 모두 \'\\u003c\' 로 바꿔요. 글 속에 </script> 가 있으면 거기서 태그가 끝나 버려요.', '비밀번호나 열쇠는 담지 않아요. 화면에 안 보여도 페이지 소스를 열면 다 보여요.', 'JSON 은 깐깐해요. 이름도 큰따옴표로 감싸고, 끝에 쉼표를 남기거나 주석을 적지 않아요.'],
    code: `<script type="application/json" id="cities">
  [
    { "name": "서울", "temp": -3 },
    { "name": "부산", "temp": 6 },
    { "name": "제주", "temp": 11 }
  ]
</script>
<ul id="list"></ul>
<script>
  const data = document.querySelector('#cities').textContent;
  for (const city of JSON.parse(data)) {
    const li = document.createElement('li');
    li.textContent = \`\${city.name} \${city.temp}도\`;
    document.querySelector('#list').append(li);
  }
</script>`,
    css: `ul {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  padding: 12px 16px;
  border-radius: 10px;
  background: #dbe1ff;
  font-weight: 700;
}`,
    attrs: [['type', '담은 자료의 종류', 'application/json'], ['id', 'JS 가 찾을 이름', 'cities']],
    parent: ['head', 'body'],
    see: ['script', 'js:json-parse', 'js:text-content', 'attr-data', 'template', 'idea-structured-data'],
    kw: 'JSON 문서에 넣기 서버 자료 넘기기 초기 데이터 데이터 블록 화면에 안보임 HTML 에 JSON 넣기 하이드레이션',
    mdn: 'Web/HTML/Reference/Elements/script/type',
  },
  {
    id: 'script-speculationrules', name: '<script type="speculationrules">', ko: '다음 페이지 미리 그리기', cat: 'meta', lv: 3, kind: 'idea', box: 'hidden', nosee: true,
    easy: '다음에 누를 만한 링크를 골라 그 페이지를 미리 준비해 둬요. 그래서 누르자마자 떠요. 지금은 크롬과 엣지에서만 돼요.',
    pro: 'prefetch 로 적으면 문서만 받아 두고, prerender 로 적으면 안 보이는 탭에서 스크립트까지 돌려 다 그려 둬요. where 는 이 페이지의 링크 가운데 맞는 것을 고르고, urls 는 주소를 바로 적어요. 언제 시작할지는 eagerness 로 정해요. 안 적으면 where 는 누르는 순간에, urls 는 곧바로 시작해요. 크롬과 엣지 109 부터 되고 where 와 eagerness 는 121 부터예요. 사파리는 27.3(2026년 12월)부터 되지만 prefetch 만 알아요. 파이어폭스는 아직 몰라요. 모르는 브라우저는 이 글을 그냥 지나가요.',
    tips: ['로그아웃처럼 열기만 해도 일이 벌어지는 주소는 not 으로 꼭 빼요. 누르지도 않았는데 로그아웃돼요.', '미리 그릴 때도 스크립트가 돌아요. 방문 수는 document.prerendering 이 거짓이 된 뒤에 세요.', '처음에는 moderate 로 써요. 마우스를 잠깐 올려 둔 링크만 준비해서 헛일이 적어요.'],
    code: `<script type="speculationrules">
  {
    "prerender": [{
      "where": { "href_matches": "/trip/*" },
      "eagerness": "moderate"
    }]
  }
</script>
<p><a href="/trip/jeju">제주 여행</a></p>
<p><a href="/trip/busan">부산 여행</a></p>
<output></output>
<script>
  const ok = HTMLScriptElement.supports?.('speculationrules');
  document.querySelector('output').value = ok
    ? '이 브라우저는 이 규칙을 읽어요.'
    : '이 브라우저는 아직 몰라요. 링크는 그대로 열려요.';
</script>`,
    css: `p {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0 0 10px;
}
a { color: #3451c6; }
/* 안 보이는 탭에서 벌어지는 일을 그림으로 흉내 내요 */
p::after {
  content: "마우스를 올리면 준비해요";
  padding: 10px 14px;
  border: 1px dashed #c3c9dc;
  border-radius: 8px;
  color: #5b6070;
  font-size: 13px;
}
p:hover::after {
  content: "안 보이는 탭에 그려 뒀어요";
  border: 1px solid #3451c6;
  background: #dbe1ff;
  color: #1b1d22;
}
output { font-size: 14px; }`,
    attrs: [['prerender', '보이지 않는 곳에서 다 그려 둘 페이지'], ['prefetch', '문서만 받아 둘 페이지'], ['where', '이 페이지의 링크 가운데 고르는 조건', '{ "href_matches": "/trip/*" }'], ['urls', '고르지 않고 주소를 바로 적을 때', '["/trip/jeju"]'], ['eagerness', '언제 시작할지', 'conservative · moderate · eager · immediate']],
    parent: ['head', 'body'],
    see: ['link-prefetch', 'idea-resource-hints', 'script', 'js:idea-web-vitals', 'script-json'],
    kw: '스페큘레이션 룰 프리렌더 prerender 다음 페이지 미리 그리기 즉시 이동 페이지 빨리 열기 크롬 전용',
    mdn: 'Web/HTML/Reference/Elements/script/type/speculationrules',
  },
] satisfies HtmlEntry[]

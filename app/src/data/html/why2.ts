// 왜 안 되지? (그림 · 글자 · 태그 · 폼 · 끼워 넣기): bad 는 안 되는 HTML, code 는 고친 HTML 이에요.
// 그려서는 볼 수 없는 것(깨진 한글, 휴대폰, 서버가 받은 값)은 views 에 그 순간의 화면을 흉내 내요. 카드 반쪽(106px)에서도 읽히게 글자는 크게, 말은 적게.
import type { HtmlEntry } from '../../types'
import { PIC } from '../stage'

/** 너비와 높이를 적은 대로 늘어나는 산 그림. SVG 는 비율을 지켜서, 사진처럼 찌그러지게 바꿨어요 */
const PHOTO = PIC.replace('viewBox=', "width='160'%20height='100'%20preserveAspectRatio='none'%20viewBox=")
/** 안 될 때와 고친 뒤를 같은 틀에 그려요 */
const both = (draw: (ok: boolean) => string): [string, string] => [draw(false), draw(true)]
/** 브라우저 창 하나: 위는 주소창, 아래는 페이지 */
const win = (bar: string, page: string, css = '') => `<style>
.win { width: 152px; border: 2px solid #15181d; border-radius: 9px; overflow: hidden; background: #fff; }
.bar { min-height: 12px; border-bottom: 2px solid #15181d; background: #e3e6ee; }
${css}
</style><div class="win"><div class="bar">${bar}</div>${page}</div>`
/** 누른 자리를 가리키는 화살표 */
const CURSOR = '<svg class="cur" viewBox="0 0 14 20" width="24" height="34"><path d="M1 1v15l4-3.5 2.6 6 2.6-1.2-2.6-5.8H13z" fill="#15181d" stroke="#fff" stroke-width="1.5"/></svg>'

export default [
  {
    id: 'why-image-squashed', name: '그림이 찌그러져요', ko: '원본과 다른 가로세로 비율', cat: 'why', lv: 2, kind: 'why',
    easy: '산이 홀쭉해지고 해가 달걀처럼 보이면 width 와 height 의 비율이 원본과 다른 거예요. 원본이 1600×1000 이면 160 과 100 처럼 같은 비율로 적어요.',
    pro: '두 속성을 적으면 칸의 크기가 정해지고, 그림은 그 칸을 빈틈없이 채우려고 늘어나요(CSS 의 object-fit 초깃값이 fill 이에요). 정사각형 자리에 꼭 넣어야 하면 CSS 로 object-fit: cover 를 줘요. 비율은 지키고 넘치는 가장자리만 잘려요.',
    tips: ['속성은 맞는데 좁은 화면에서만 눌리면 CSS 를 봐요. max-width: 100% 를 준 그림에는 height: auto 도 있어야 해요.', '플렉스 상자에 바로 넣은 그림은 높이를 안 정하면 옆 칸의 키만큼 위아래로 늘어나요. 그림에 align-self: center 를 줘요.'],
    bad: `<img src="hallasan.jpg" alt="눈 덮인 한라산" width="160" height="160">
<p>한라산의 겨울</p>`,
    code: `<img src="hallasan.jpg" alt="눈 덮인 한라산" width="160" height="100">
<p>한라산의 겨울</p>`,
    view: `<img src="${PHOTO}" alt="눈 덮인 한라산" width="160" height="100">
<p>한라산의 겨울</p>`,
    views: both((ok) => `<style>img { display: block; }</style><img src="${PHOTO}" alt="" width="128" height="${ok ? 80 : 128}">`),
    see: ['attr-width-height', 'why-image-broken', 'img', 'css:object-fit', 'css:why-image-stretch'],
    kw: '그림 이미지 사진 찌그러짐 늘어남 눌림 비율깨짐 비율안맞음 홀쭉',
  },
  {
    id: 'why-picture-order', name: '넓은 화면용 그림이 안 나와요', ko: 'source 차례가 거꾸로', cat: 'why', lv: 3, kind: 'why',
    easy: 'picture 는 위에서부터 보다가 처음 맞는 source 에서 멈춰요. 480px 조건이 먼저 있으면 아주 넓은 화면도 거기서 끝나요. 가장 넓은 조건을 맨 위에 적어요.',
    pro: 'CSS 의 @media 는 맞는 규칙이 다 듣고 뒤에 적은 것이 이겨요. picture 는 거꾸로 앞에 적은 것이 이겨요. CSS 를 작은 화면부터 적던 버릇대로 옮기면 이렇게 돼요. min-width 는 큰 수부터, max-width 는 작은 수부터 적어요. 파일 꼴을 type 으로 고를 때도 가볍고 새로운 꼴을 앞에 둬요.',
    tips: ['창을 넓혀도 그림이 그대로면, 개발자 도구의 콘솔에 $0.currentSrc 를 쳐요. 요소 창에서 고른 img 가 지금 쓰는 파일이 나와요.', 'img 뒤에 적은 source 는 읽지 않아요. source 를 다 적은 다음 마지막에 img 를 둬요.'],
    bad: `<picture>
  <source media="(min-width: 480px)" srcset="night.svg">
  <source media="(min-width: 720px)" srcset="mountain.svg">
  <img src="weather.svg" alt="제주의 하늘">
</picture>`,
    code: `<picture>
  <source media="(min-width: 720px)" srcset="mountain.svg">
  <source media="(min-width: 480px)" srcset="night.svg">
  <img src="weather.svg" alt="제주의 하늘">
</picture>`,
    views: both((ok) => win('', `<div class="page"><img src="${ok ? 'mountain' : 'night'}.svg" alt=""></div>`, `.page { display: grid; place-items: center; height: 95px; }
.page img { display: block; height: ${ok ? 95 : 84}px; }`)),
    see: ['picture', 'source', 'vs-picture-srcset', 'css:why-media-order', 'css:at-media'],
    kw: 'picture source 순서 반응형이미지 그림안바뀜 큰그림안나옴 작은그림만나옴 미디어쿼리',
  },
  {
    id: 'why-text-garbled', name: '한글이 깨져 나와요', ko: 'charset 줄이 없음', cat: 'why', lv: 2, kind: 'why', nosee: true,
    easy: '브라우저가 파일을 다른 글자 표로 읽으면 한글이 알 수 없는 글자로 바뀌어 나와요. head 맨 앞에 <meta charset="utf-8"> 을 적어 어느 표인지 알려 줘요.',
    pro: '파일에는 글자가 아니라 번호가 들어 있어요. 어느 표의 번호인지 안 적으면 브라우저가 어림해요. 한국어로 쓰는 크롬과 사파리는 옛 한글 표(EUC-KR)로, 파이어폭스는 .com 같은 주소면 서유럽 표로 읽어서 ‘제주’ 가 ‘ì\u00a0œì£¼’ 처럼 나와요. 내 컴퓨터에서 바로 연 파일은 잘 맞히는 브라우저가 많아서, 서버에 올린 뒤에야 깨진 것을 알게 되기도 해요.',
    tips: ['줄을 적었는데도 깨지면 편집기의 아래쪽 줄에 UTF-8 이라고 나오는지 봐요. 다른 이름이면 UTF-8 로 다시 저장해요.', '제목은 멀쩡하고 데이터베이스에서 온 글만 깨지면 HTML 이 아니라 그 글을 넣고 꺼내는 쪽의 글자 표를 봐요.'],
    bad: `<!doctype html>
<html lang="ko">
<head>
  <title>제주 날씨</title>
</head>
<body>
  <h1>제주 날씨</h1>
  <p>오늘은 맑음</p>
</body>
</html>`,
    code: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <title>제주 날씨</title>
</head>
<body>
  <h1>제주 날씨</h1>
  <p>오늘은 맑음</p>
</body>
</html>`,
    views: both((ok) => `<style>
h1 { margin: 0; font-size: 28px; line-height: 1.3; }
p { margin: 8px 0 0; font-size: 20px; }
</style><h1>${ok ? '제주 날씨' : '�쒖＜ �좎뵪'}</h1><p>${ok ? '오늘은 맑음' : '�ㅻ뒛�� 留묒쓬'}</p>`),
    see: ['meta-charset', 'idea-encoding', 'head', 'js:header-content-type'],
    kw: '한글깨짐 글자깨짐 외계어 물음표 네모 인코딩 utf-8 euc-kr charset 깨진글자',
  },
  {
    id: 'why-mobile-tiny', name: '휴대폰에서 글씨가 깨알 같아요', ko: 'viewport 줄이 없음', cat: 'why', lv: 2, kind: 'why', nosee: true,
    easy: '휴대폰은 따로 말해 주지 않으면 페이지를 넓은 PC 화면으로 그린 다음 통째로 줄여서 보여 줘요. head 에 viewport 줄을 적으면 제 너비에 맞춰 그려요.',
    pro: '휴대폰이 없던 때에 만든 사이트도 한눈에 보이게 하려는 옛 배려예요. 980px 너비로 그린 것을 390px 화면에 맞추니 글자가 본래의 40% 로 줄어요. font-size 를 키워서 맞추면 PC 에서 너무 커져요. 이 줄을 적고 나면 그동안 가려졌던 문제가 보일 수 있어요. 너비를 px 로 못 박은 상자가 화면 밖으로 나가면 max-width: 100% 로 바꿔요.',
    tips: ['initial-scale=1 까지 다 적어요. 빠지면 화면보다 넓은 표가 하나만 있어도 안드로이드의 크롬이 페이지 전체를 줄여요.', '창을 좁힌 PC 브라우저에서는 이 문제가 안 보여요. 개발자 도구의 기기 흉내 단추를 켜거나 진짜 휴대폰으로 봐요.'],
    bad: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <title>제주 여행</title>
</head>
<body>
  <h1>제주 여행</h1>
  <p>오늘은 맑아요.</p>
</body>
</html>`,
    code: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>제주 여행</title>
</head>
<body>
  <h1>제주 여행</h1>
  <p>오늘은 맑아요.</p>
</body>
</html>`,
    views: both((ok) => `<style>
.phone { box-sizing: border-box; width: 92px; height: 138px; padding: 12px 7px; border: 5px solid #15181d; border-radius: 15px; background: #fff; }
.phone div { width: ${ok ? 80 : 200}px; scale: ${ok ? 1 : 0.3}; transform-origin: 0 0; }
.phone b { display: block; font-size: 26px; line-height: 1.2; }
.phone span { display: block; margin-top: 8px; font-size: 17px; line-height: 1.35; }
</style><div class="phone"><div><b>제주 여행</b><span>오늘은 맑아요.</span></div></div>`),
    see: ['meta-viewport', 'meta-viewport-options', 'css:at-media', 'css:why-media-ignored', 'css:why-horizontal-scroll'],
    kw: '모바일 글씨작음 모바일글씨작음 작아요 모바일글씨작아요 모바일화면작게나옴 휴대폰에서작게보임 글자작게나옴 화면작음 확대해야보임 뷰포트 반응형안됨 폰에서작음 모바일에서깨져요',
  },
  {
    id: 'why-space-collapsed', name: '빈칸이 하나로 줄어들어요', ko: '이어진 빈칸은 하나로 침', cat: 'why', lv: 2, kind: 'why',
    easy: '사이를 벌리려고 스페이스 키를 여러 번 눌러도 화면에는 한 칸만 남아요. 친 그대로 보여야 하는 글은 p 대신 pre 로 감싸요.',
    pro: '빈칸을 이렇게 줄여 주지 않으면, 보기 좋게 들여쓴 코드의 빈칸이 모두 화면에 나와요. pre 는 글꼴도 고정폭으로 바꿔요. 글꼴은 그대로 두고 싶으면 CSS 로 white-space: pre-wrap 을 줘요. 칸을 맞추려고 띄운 것이라면 빈칸이 답이 아니에요. 글자마다 폭이 달라서 줄마다 어긋나니 표나 그리드로 놓아요.',
    tips: ['두 낱말 사이를 조금 벌리고 싶을 뿐이면 word-spacing 이나 margin 으로, 글자 사이는 letter-spacing 으로 벌려요.', '입력 칸에 친 빈칸은 값에 다 남아 있어요. 저장한 글에서만 줄어 보이면 보여 주는 요소의 white-space 를 봐요.'],
    bad: `<h3>여행 신청서</h3>
<p>이름 (      )</p>`,
    code: `<h3>여행 신청서</h3>
<pre>이름 (      )</pre>`,
    see: ['idea-whitespace', 'pre', 'why-line-break', 'char-nbsp', 'css:white-space'],
    kw: '공백 띄어쓰기 공백여러개안됨 스페이스 여러칸 빈칸사라짐 공백안됨 스페이스안먹힘 간격안벌어짐',
  },
  {
    id: 'why-line-break', name: '줄을 바꿔 적어도 이어져요', ko: '줄바꿈도 빈칸으로 침', cat: 'why', lv: 2, kind: 'why',
    easy: '코드에서 Enter 를 쳐서 나눈 줄이 화면에서는 나란히 붙어 나와요. 줄을 바꿀 자리에 <br> 을 적어요. 이야기가 바뀌는 곳이면 p 를 하나 더 써요.',
    pro: '코드의 줄바꿈은 화면에서 빈칸 하나가 돼요. 그래서 낱말 가운데에서 줄을 바꾸면 ‘맑 음’ 처럼 없던 빈칸이 생겨요. 누가 적은 글을 보여 주는 자리라면 br 을 끼워 넣는 대신 CSS 로 white-space: pre-line 을 줘요. 글에 든 줄바꿈이 그대로 살아나요.',
    tips: ['화면이 좁아서 저절로 넘어간 줄은 br 로 고치지 않아요. 기기마다 넘어가는 자리가 달라서 br 로 맞추면 다른 화면에서 더 이상해져요.', '글에 \\n 이라고 적어도 줄이 안 바뀌어요. 그건 자바스크립트 같은 언어의 문자열에서 쓰는 표시예요.'],
    bad: `<p>서울 맑음
제주 비</p>`,
    code: `<p>서울 맑음<br>
제주 비</p>`,
    see: ['br', 'p', 'why-space-collapsed', 'vs-br-p', 'css:white-space'],
    kw: '줄바꿈 엔터 줄바꿈이안돼요 개행 줄안바뀜 엔터안먹힘 줄바꿈안됨 한줄로나옴 다음줄 br 엔터쳐도줄안바뀜',
  },
  {
    id: 'why-tag-as-text', name: '태그가 글자 그대로 보여요', ko: '꺾쇠를 &lt; 로 적음', cat: 'why', lv: 2, kind: 'why',
    easy: '굵게 하려고 적은 <b> 가 화면에 글자로 나오면 꺾쇠가 &lt; 로 바뀌어 들어간 거예요. 코드에서 &lt; 는 < 로, &gt; 는 > 로 되돌려요.',
    pro: '블로그나 게시판의 글쓰기 칸은 꺾쇠를 이렇게 바꿔서 저장해요. 남이 적은 태그가 화면을 망가뜨리거나 스크립트를 돌리지 못하게 막는 거예요. 태그를 쓰게 해 주는 곳이라면 글쓰기 칸을 HTML 로 적는 모드로 바꾼 다음 다시 붙여 넣어요. 어떤 태그는 되고 어떤 태그는 안 된다면, 그곳에서 정해 둔 태그만 남기는 거예요.',
    tips: ['화면에 꺾쇠 대신 &lt; 라는 글이 나오면 두 번 바뀐 거예요. 저장할 때와 보여 줄 때 가운데 한 번만 바꿔야 해요.', '자바스크립트로 넣은 글이라면 textContent 가 태그를 글자로 보여 준 거예요. 요소를 만들어 넣는 쪽이 안전해요.'],
    bad: `<p>&lt;b&gt;비&lt;/b&gt;가 와요.</p>`,
    code: `<p><b>비</b>가 와요.</p>`,
    see: ['idea-entity', 'char-lt-gt', 'why-tag-vanish', 'js:why-text-tag'],
    kw: '태그보임 태그그대로나옴 태그안먹힘 html안먹힘 꺾쇠 lt gt 이스케이프 소스보임',
  },
  {
    id: 'why-tag-vanish', name: '적은 태그가 안 보이고 글이 커져요', ko: '꺾쇠를 그냥 적음', cat: 'why', lv: 2, kind: 'why',
    easy: '글에서 보여 주려고 적은 <h1> 을 브라우저는 진짜 태그로 읽어요. 그래서 이름은 사라지고 뒤의 글이 제목이 돼요. 꺾쇠를 &lt; 와 &gt; 로 적어요.',
    pro: '꺾쇠 바로 뒤가 영문자면, 브라우저는 모르는 이름이어도 오류를 내거나 글자로 되돌려 놓지 않아요. 꺾쇠부터 꺾쇠까지를 태그로 치고 화면에서 뺄 뿐이에요. 그래서 메일 주소를 <bom@example.com> 처럼 꺾쇠로 감싸 적어도 통째로 사라져요. 코드를 여러 줄 옮겨 적을 때는 편집기의 바꾸기로 & 를 먼저, 그다음 < 를 바꾸면 빠뜨리지 않아요.',
    tips: ['pre 나 code 로 감싸기만 해서는 안 돼요. 그 안의 꺾쇠도 태그로 읽으니 똑같이 바꿔 적어요.', '사라진 낱말은 페이지 소스 보기(Ctrl+U)에는 그대로 있어요. 화면과 견줘 보면 어디인지 바로 보여요.'],
    bad: `<p><h1> 은 제목</p>`,
    code: `<p>&lt;h1&gt; 은 제목</p>`,
    see: ['idea-entity', 'char-lt-gt', 'code', 'pre', 'why-tag-as-text'],
    kw: '태그사라짐 태그안보임 코드보여주기 꺾쇠안보임 부등호안보임 글씨커짐 이스케이프 escape',
  },
  {
    id: 'why-bold-spread', name: '뒤의 글까지 다 굵어져요', ko: '닫는 b 태그를 빠뜨림', cat: 'why', lv: 2, kind: 'why',
    easy: 'b 는 </b> 를 만날 때까지 굵기를 놓지 않아요. 문단이 바뀌어도 이어져서 아래 글까지 모두 굵어져요. 굵기가 끝날 자리에 </b> 를 적어요.',
    pro: 'p 는 다음 p 가 나오면 저절로 닫혀요. b, i, a 처럼 글자를 꾸미는 태그는 달라요. 브라우저는 안 닫힌 것을 기억해 뒀다가 문단이 끝나면 바로 다시 열어요. 그래서 한 곳만 빠뜨려도 페이지 끝까지 번져요. 문단을 통째로 굵게 할 생각이었다면 b 대신 class 를 붙이고 CSS 의 font-weight 로 정해요.',
    tips: ['개발자 도구의 요소 창에는 적지도 않은 <b> 가 뒤의 문단들을 감싸고 있어요. 처음 나오는 곳의 바로 윗줄을 고쳐요.', '닫는 자리에 / 를 빼먹고 <b> 를 한 번 더 적어도 똑같이 번져요. 여닫는 짝의 수를 세어 봐요.'],
    bad: `<p><b>내일은 비</p>
<p>우산을 챙겨요.</p>
<p>모레는 맑아요.</p>`,
    code: `<p><b>내일은 비</b></p>
<p>우산을 챙겨요.</p>
<p>모레는 맑아요.</p>`,
    see: ['b', 'idea-nesting', 'why-link-spread', 'idea-validator', 'css:font-weight'],
    kw: '굵게 볼드 전부굵음 다굵어짐 글씨굵음 태그안닫음 닫는태그 진하게 bold',
  },
  {
    id: 'why-link-spread', name: '뒤의 글까지 링크가 돼요', ko: '닫는 a 태그를 빠뜨림', cat: 'why', lv: 2, kind: 'why',
    easy: '‘지도 보기’ 에만 건 링크가 아래 제목과 글까지 이어지면 </a> 를 빠뜨린 거예요. 링크가 끝나는 글자 바로 뒤에 </a> 를 적어요.',
    pro: '안 닫은 a 는 문단이 끝나면 바로 다시 열려서 뒤의 제목과 문단을 통째로 감싸요. 멈추는 것은 다음 a 를 만났을 때예요. 그래서 메뉴처럼 링크가 줄지어 있으면 티가 안 나다가, 마지막 링크 뒤의 글에서야 드러나요. 보기만 나쁜 것이 아니에요. 글을 고르려고 누른 사람이 엉뚱한 곳으로 가고, 낭독기는 아래 글을 모두 링크로 읽어요.',
    tips: ['CSS 로 밑줄과 색을 없앤 사이트에서는 눈에 안 띄어요. 글 위에 마우스를 올려 손 모양이 되는지 봐요.', '그림이나 카드를 a 로 감쌀 때 자주 빠뜨려요. 편집기에서 <a> 를 누르면 짝이 되는 </a> 가 함께 밝아져요.'],
    bad: `<p><a href="#map">지도 보기</p>
<h3>준비물</h3>
<p>우산, 충전기</p>`,
    code: `<p><a href="#map">지도 보기</a></p>
<h3>준비물</h3>
<p>우산, 충전기</p>`,
    see: ['a', 'why-bold-spread', 'why-nested-a', 'idea-nesting', 'idea-validator'],
    kw: '링크번짐 전부링크 다링크됨 밑줄 파란글씨 태그안닫음 a태그 하이퍼링크',
  },
  {
    id: 'why-link-file', name: '누르면 엉뚱한 주소로 가요', ko: 'https:// 를 빠뜨림', cat: 'why', lv: 2, kind: 'why',
    easy: 'https:// 가 없으면 브라우저는 내 사이트 안의 파일 이름으로 여겨요. 그래서 내 주소 뒤에 이어 붙어 없는 페이지로 가요. 주소는 https:// 부터 통째로 적어요.',
    pro: '점이 든 이름이라고 브라우저가 사이트로 알아보지는 않아요. example.com 은 index.html 처럼 파일 이름일 수도 있어서, 내 페이지가 있는 폴더에서 찾아요. 주소창에 칠 때 그냥 열리는 것은 브라우저가 앞을 대신 채워 주기 때문이에요. 바깥 페이지를 이을 때는 그 페이지를 열고 주소창에서 복사해 와요. 빠뜨릴 일이 없어요.',
    tips: ['메일과 전화도 똑같아요. bom@example.com 만 적으면 파일로 찾으니 앞에 mailto: 를, 전화번호 앞에는 tel: 을 붙여요.', '손님이 적어 준 주소로 링크를 만든다면 https:// 로 시작하는지 먼저 봐요. javascript: 로 시작하는 나쁜 주소도 그때 걸러져요.'],
    bad: `<a href="example.com/jeju">제주 여행 지도</a>`,
    code: `<a href="https://example.com/jeju">제주 여행 지도</a>`,
    views: both((ok) => win(`${ok ? '<b>https://</b>' : '<s>내 사이트/</s>'}<br>example.com/jeju`, ok ? '<img src="mountain.svg" alt="">' : '<p>404</p>', `.bar { padding: 3px 8px; font-size: 17px; line-height: 1.25; }
.bar b { color: #3451c6; }
.bar s { color: #b3400a; font-weight: 700; text-decoration: none; }
.win img { display: block; width: 152px; height: 70px; object-fit: cover; }
.win p { margin: 0; color: #b3400a; font-size: 40px; font-weight: 700; line-height: 70px; text-align: center; }`)),
    see: ['attr-href', 'idea-url-path', 'vs-absolute-relative-url', 'idea-special-links', 'why-image-broken'],
    kw: '링크안됨 링크이상함 404 페이지없음 외부링크 주소이어짐 다른사이트로안감 https',
  },
  {
    id: 'why-comment-eats', name: '아래쪽이 통째로 사라져요', ko: '주석을 안 닫음', cat: 'why', lv: 2, kind: 'why',
    easy: '어느 줄부터 페이지가 비었으면 그 위의 주석을 봐요. --> 로 닫지 않은 주석은 뒤의 글을 모두 메모로 삼켜요. 빼기 기호 둘과 > 로 닫아요.',
    pro: '주석은 처음 만나는 --> 까지예요. 하나도 없으면 문서 끝까지 이어지고, 아래에 다른 주석이 있으면 그 끝에서 같이 끝나요. 그래서 둘 사이만 사라지고 나머지는 멀쩡해 보이기도 해요. 오류는 뜨지 않지만 삼켜진 글은 파일에 남아 있어요. 페이지 소스 보기를 열면 글자색이 바뀌기 시작한 줄이 바로 그 자리예요.',
    tips: ['빼기 기호를 하나만 적은 -> 나 사이를 띄운 -- > 는 닫은 것으로 치지 않아요. 붙여서 --> 로 적어요.', '거꾸로 화면에 --> 가 글자로 나오면 주석 안에 주석을 넣은 거예요. 안쪽 --> 에서 이미 끝나 버렸어요.'],
    bad: `<h3>제주 여행</h3>
<!-- 여름 사진으로 바꾸기 ->
<img src="mountain.svg" alt="한라산" width="120" height="75">
<p>오늘은 맑아요.</p>`,
    code: `<h3>제주 여행</h3>
<!-- 여름 사진으로 바꾸기 -->
<img src="mountain.svg" alt="한라산" width="120" height="75">
<p>오늘은 맑아요.</p>`,
    views: both((ok) => `<style>
h3, p { margin: 0; font-size: 24px; line-height: 34px; }
p { font-size: 20px; line-height: 28px; }
img { display: block; margin: 5px 0; }
</style><h3>제주 여행</h3>${ok ? `<img src="${PIC}" alt="" width="104" height="65"><p>오늘은 맑아요.</p>` : ''}`),
    see: ['comment', 'why-script-self-close', 'why-quote-missing', 'idea-validator', 'css:why-comment-slash'],
    kw: '주석 내용사라짐 아래안보임 페이지안나옴 빈화면 통째로사라짐 반만나옴 comment',
  },
  {
    id: 'why-quote-missing', name: '가운데 글이 사라져요', ko: '닫는 따옴표를 빠뜨림', cat: 'why', lv: 2, kind: 'why',
    easy: '글 한 토막이 없어지고 앞뒤가 이상하게 이어지면 속성의 따옴표를 봐요. 닫지 않으면 다음 따옴표까지를 모두 속성 값으로 읽어요. 빠진 큰따옴표를 채워요.',
    pro: '이 예에서 href 의 값은 #jeju 에서 끝나지 않고 다음 줄의 class= 까지 이어져요. 태그는 그다음 꺾쇠에서야 끝나서, 남은 글이 링크가 돼요. 아래에 따옴표가 하나도 없으면 문서 끝까지 사라져요. 편집기에서 본문이 속성 값과 같은 색으로 칠해져 있으면, 색이 바뀌기 시작한 태그를 고치면 돼요.',
    tips: ['문서 프로그램에서 붙여 넣은 둥근 따옴표(“ ”)는 따옴표로 쳐 주지 않아요. 지우고 자판으로 다시 쳐요.', '값 안에 큰따옴표가 또 있어도 거기서 끝나 버려요. 바깥을 작은따옴표로 감싸거나 안쪽을 &quot; 로 적어요.'],
    bad: `<p>내일 <a href="#jeju>제주</a>에 가요.</p>
<p class="tip">우산을 챙겨요.</p>`,
    code: `<p>내일 <a href="#jeju">제주</a>에 가요.</p>
<p class="tip">우산을 챙겨요.</p>`,
    see: ['idea-attr', 'char-quot', 'char-curly-quote', 'why-comment-eats', 'idea-validator', 'css:why-brace-missing'],
    kw: '따옴표 글사라짐 내용잘림 글자없어짐 링크이상함 태그깨짐 큰따옴표 quote',
  },
  {
    id: 'why-css-not-linked', name: 'CSS 를 이었는데 꾸밈이 없어요', ko: 'rel 을 안 적음', cat: 'why', lv: 2, kind: 'why',
    easy: 'link 를 적었는데도 화면이 밋밋하면 rel="stylesheet" 가 있는지 봐요. 이 말이 없으면 브라우저는 무슨 파일인지 몰라서 받지도 않아요.',
    pro: 'link 는 아이콘, 글꼴, 대표 주소도 이어요. 그래서 무엇으로 쓸 파일인지를 rel 이 알려 줘야 해요. 개발자 도구의 네트워크 창을 열고 새로 고치면 까닭이 갈려요. style.css 가 목록에 아예 없으면 rel 을, 404 로 나오면 href 의 주소를, 200 인데 안 먹으면 CSS 파일 안을 고쳐요.',
    tips: ['CSS 파일 안에 <style> 을 적으면 바로 다음 규칙이 통째로 버려져요. 파일에는 규칙만 적어요.', '새로 만든 CSS 파일을 저장하지 않은 채 보고 있지는 않은지 봐요. 편집기 탭에 점이 찍혀 있으면 아직 저장 전이에요.'],
    bad: `<link href="style.css">
<p class="file">서울은 맑음</p>`,
    code: `<link rel="stylesheet" href="style.css">
<p class="file">서울은 맑음</p>`,
    views: both((ok) => `<p>서울은 맑음</p>${ok ? '<style>p { color: #3451c6; font-weight: 700; }</style>' : ''}`),
    see: ['link-stylesheet', 'link', 'why-style-attr', 'vs-css-three-ways', 'css:why-order'],
    kw: 'CSS안먹힘 css적용안됨 css안먹힘 스타일적용안됨 스타일안됨 디자인안나옴 css연결안됨 css파일안불러옴 stylesheet',
  },
  {
    id: 'why-style-attr', name: '색도 크기도 안 먹어요', ko: '세미콜론을 빠뜨림', cat: 'why', lv: 2, kind: 'why',
    easy: 'style 속성에 둘을 적었는데 둘 다 안 먹으면 사이의 ; 를 봐요. 빠지면 뒤의 것까지 색 이름으로 읽다가 모두 버려요. 선언 하나마다 ; 로 끝내요.',
    pro: '브라우저는 ; 가 나올 때까지를 한 값으로 읽어요. 그러면 색이 ‘#b3400a font-size: 28px’ 이 되는데, 그런 색은 없어서 color 도 font-size 도 남지 않아요. 그 뒤에 ; 로 나눈 선언이 더 있으면 거기서부터는 다시 살아나요. 셋이 넘으면 class 를 붙이고 CSS 로 옮겨요. 빠진 ; 를 빨간 밑줄로 알려 주는 편집기도 많아요.',
    tips: ['style="color=red" 처럼 = 로 적거나 { } 로 감싸도 안 먹어요. 이름과 값 사이는 : 이에요.', '글꼴 이름은 작은따옴표로 감싸요. 큰따옴표를 쓰면 style 속성이 거기서 끝나요.'],
    bad: `<p style="color: #b3400a font-size: 28px">내일은 비</p>`,
    code: `<p style="color: #b3400a; font-size: 28px">내일은 비</p>`,
    see: ['attr-style', 'why-css-not-linked', 'css:why-semicolon', 'vs-css-three-ways'],
    kw: '스타일안먹힘 인라인스타일 색안바뀜 글자크기안바뀜 세미콜론 style안됨 글자색안됨',
  },
  {
    id: 'why-script-self-close', name: '스크립트 아래가 텅 비어요', ko: 'script 를 안 닫음', cat: 'why', lv: 2, kind: 'why',
    easy: 'script 뒤의 글이 하나도 안 보이면 <script src="…" /> 처럼 줄여 닫은 거예요. HTML 은 이 / 를 없는 셈 쳐요. 바로 뒤에 </script> 를 적어요.',
    pro: '브라우저는 </script> 를 만날 때까지를 모두 자바스크립트로 여겨요. src 가 있으면 안의 글은 읽지도 않으니 콘솔에 오류도 안 떠요. 끝까지 못 만나면 그 스크립트마저 돌지 않아요. img 나 br 에 / 를 붙여도 탈이 없던 것은 원래 닫는 태그가 없는 요소여서예요. 줄여 닫기는 XML 과 JSX 의 규칙이고, HTML 안에서는 SVG 와 수식에서만 통해요.',
    tips: ['iframe, textarea, title 도 닫지 않으면 뒤의 글을 똑같이 삼켜요. 안이 비어도 닫는 태그를 적어요.', '자바스크립트 문자열 안에 </script> 라고 적으면 거꾸로 거기서 끝나 버려요. / 앞에 \\ 를 붙여 적어요.'],
    bad: `<h3>준비물</h3>
<script src="count.js" data-who="여행" defer />
<ul>
  <li>우산</li>
  <li>지도</li>
</ul>`,
    code: `<h3>준비물</h3>
<script src="count.js" data-who="여행" defer></script>
<ul>
  <li>우산</li>
  <li>지도</li>
</ul>`,
    see: ['script', 'idea-void', 'why-comment-eats', 'idea-validator'],
    kw: '스크립트 빈화면 아래안나옴 화면하얗게 내용사라짐 script닫기 자체닫기 슬래시 자바스크립트가안돼요 자바스크립트가실행이안돼요 js가안먹어요',
  },
  {
    id: 'why-button-submits', name: '누르면 화면이 새로 고침돼요', ko: 'type 없는 단추', cat: 'why', lv: 2, kind: 'why',
    easy: '폼 안의 단추는 따로 적지 않으면 모두 보내기 단추예요. 누르는 순간 폼이 보내져서 화면이 새로 열리고 적던 글이 사라져요. 보내는 단추가 아니면 type="button" 을 적어요.',
    pro: 'action 을 안 적은 폼은 지금 주소로 보내요. 그래서 새로 고친 것처럼 보여요. 주소 끝에 ?name=봄 같은 글이 새로 붙었다면 틀림없이 이 일이에요. 자바스크립트로 막을 때는 단추의 click 이 아니라 form 의 submit 에서 event.preventDefault() 를 불러요. 그래야 어느 보내기 단추로 보내든 다 막혀요.',
    tips: ['콘솔에 찍은 글이 나왔다가 바로 지워지는 것도 이 때문일 때가 많아요. 코드가 틀린 것이 아니라 페이지가 새로 열린 거예요.', '단추가 아니라 링크를 눌렀을 때도 그러면 href 를 봐요. 비워 둔 href="" 는 지금 페이지를 다시 열어요.'],
    bad: `<form>
  <label>이름 <input name="name"></label>
  <button>주소 찾기</button>
  <button>보내기</button>
</form>`,
    code: `<form>
  <label>이름 <input name="name"></label>
  <button type="button">주소 찾기</button>
  <button>보내기</button>
</form>`,
    views: both((ok) => win(ok ? '' : '↻ ?name=봄', `<div class="in">${ok ? '봄' : ''}</div><div class="btn">주소 찾기${CURSOR}</div>`, `.bar { box-sizing: border-box; height: 29px; padding: 0 9px; color: #b3400a; font-size: 18px; font-weight: 700; line-height: 26px; }
.in { height: 30px; margin: 10px 10px 8px; padding: 0 9px; border: 2px solid #8b93a1; border-radius: 6px; font-size: 20px; line-height: 28px; }
.btn { position: relative; margin: 0 10px 14px; border-radius: 6px; background: #3451c6; color: #fff; font-size: 19px; line-height: 34px; text-align: center; }
.cur { position: absolute; right: -4px; bottom: -14px; }`)),
    see: ['vs-button-types', 'attr-type', 'why-enter-no-submit', 'js:event-submit', 'js:prevent-default'],
    kw: '버튼누르면새로고침 페이지새로고침 버튼클릭하면새로고침 입력사라짐 글날아감 깜빡임 원치않는전송 submit 버튼',
  },
  {
    id: 'why-value-missing', name: '적은 값이 서버에 안 가요', ko: 'name 을 안 적음', cat: 'why', lv: 2, kind: 'why',
    easy: '폼을 보냈는데 어느 칸만 빠져서 오면 그 칸에 name 이 있는지 봐요. id 만 적은 칸은 보내지 않아요. 서버가 부를 이름을 name 에 적어요.',
    pro: '서버는 ‘이름=값’ 의 짝으로 받아요. 이름이 없으면 무슨 값인지 알 수 없으니 브라우저가 보낼 때 빼요. 화면에는 잘 적히고 오류도 뜨지 않아서 놓치기 쉬워요. name 을 적었는데도 비어 있으면 서버 쪽 코드가 기다리는 이름과 견줘 봐요. city 와 City 는 다른 이름이에요.',
    tips: ['정말 무엇이 갔는지는 개발자 도구의 네트워크 창에서 봐요. 보낸 요청을 누르고 페이로드를 열면 이름과 값이 다 나와요.', 'name 이 있는데도 빠지면 그 칸이 disabled 인지, form 태그 바깥에 있는지 차례로 봐요.'],
    bad: `<form>
  <label>이름 <input name="name" value="봄"></label>
  <label>도시 <input id="city" value="제주"></label>
  <button>보내기</button>
</form>`,
    code: `<form>
  <label>이름 <input name="name" value="봄"></label>
  <label>도시 <input id="city" name="city" value="제주"></label>
  <button>보내기</button>
</form>`,
    views: both((ok) => `<style>
.got { width: 132px; border: 2px solid #15181d; border-radius: 8px; overflow: hidden; font-size: 20px; }
.got b { display: block; padding: 2px 11px; background: #15181d; color: #fff; font-size: 17px; }
.got p { display: flex; justify-content: space-between; margin: 0; padding: 6px 11px; }
.got p + p { border-top: 2px solid #dfe3ec; background: ${ok ? '#dbe1ff' : '#fbe3d6'}; }
.got p + p span { color: ${ok ? '#3451c6' : '#b3400a'}; font-weight: 700; }
</style><div class="got"><b>받은 값</b><p>이름 <span>봄</span></p><p>도시 <span>${ok ? '제주' : '없음'}</span></p></div>`),
    see: ['attr-name', 'vs-name-id', 'why-disabled-not-sent', 'why-input-outside', 'js:form-data'],
    kw: '값안넘어감 폼전송안됨 서버에안감 데이터안옴 name빠짐 null 파라미터 빈값',
  },
  {
    id: 'why-checkbox-on', name: '체크한 값이 on 으로 와요', ko: 'value 를 안 적음', cat: 'why', lv: 2, kind: 'why',
    easy: '무엇을 골랐는지는 안 오고 on 이라는 글자만 오면 체크 상자에 value 가 없는 거예요. 상자마다 value="우산" 처럼 보낼 값을 적어요.',
    pro: '상자 옆의 ‘우산’ 은 사람이 읽는 이름표일 뿐이고 보내지 않아요. 보낼 값을 따로 안 적으면 켜졌다는 뜻으로 on 이 가요. 상자가 여럿이면 name 은 같게, value 는 저마다 다르게 적어요. 그러면 item 이라는 이름으로 고른 것만 차례로 가요. 약관 동의처럼 상자가 하나뿐이면 on 으로 받아도 충분해요.',
    tips: ['둘을 골랐는데 하나만 남으면 받는 쪽을 봐요. 같은 이름을 모두 꺼내야 해요. 자바스크립트라면 FormData 의 getAll() 이에요.', '안 고른 상자는 off 로 오지도 않아요. 이름이 통째로 빠지니 서버에서는 ‘없으면 안 고른 것’ 으로 다뤄요.'],
    bad: `<form>
  <label><input type="checkbox" name="item" checked> 우산</label>
  <label><input type="checkbox" name="item" checked> 지도</label>
  <button>보내기</button>
</form>`,
    code: `<form>
  <label><input type="checkbox" name="item" value="우산" checked> 우산</label>
  <label><input type="checkbox" name="item" value="지도" checked> 지도</label>
  <button>보내기</button>
</form>`,
    views: both((ok) => `<style>
p { margin: 0; font-size: 22px; line-height: 44px; white-space: nowrap; }
b { padding: 3px 10px; border-radius: 8px; background: ${ok ? '#dbe1ff' : '#fbe3d6'}; color: ${ok ? '#3451c6' : '#b3400a'}; }
</style>${['우산', '지도'].map((v) => `<p>${v} ➜ <b>${ok ? v : 'on'}</b></p>`).join('')}`),
    see: ['input-checkbox', 'attr-value', 'why-radio-many', 'js:why-checkbox-value', 'js:form-data'],
    kw: '체크박스 on 값이상함 체크박스값 value안옴 선택값안넘어감 checkbox 여러개선택',
  },
  {
    id: 'why-radio-many', name: '하나만 골라야 하는데 둘이 골라져요', ko: 'name 이 서로 다름', cat: 'why', lv: 2, kind: 'why',
    easy: '라디오는 name 이 같은 것끼리만 서로 풀어 줘요. 서울과 제주의 name 이 다르면 둘 다 골라진 채로 남아요. 한 물음에 딸린 답에는 같은 name 을 적어요.',
    pro: 'name 을 id 처럼 번호를 붙여 적다가 많이 틀려요. label 과 잇는 id 는 저마다 달라야 하고, 묶는 name 은 같아야 해요. 무엇을 골랐는지는 value 로 나눠요. 이름이 같아도 다른 폼에 들어 있으면 한 묶음이 아니에요. 묶음이 되면 화살표 키로 옮겨 다니며 고를 수도 있어요.',
    tips: ['거꾸로 다른 물음의 답이 풀려 버리면 두 물음이 같은 name 을 쓰는 거예요. 물음마다 이름을 나눠요.', '여러 개를 골라도 되는 물음이면 라디오가 아니라 체크 상자를 써요.'],
    bad: `<p>어디로 갈까요?</p>
<label><input type="radio" name="city" value="서울"> 서울</label>
<label><input type="radio" name="city2" value="제주"> 제주</label>`,
    code: `<p>어디로 갈까요?</p>
<label><input type="radio" name="city" value="서울"> 서울</label>
<label><input type="radio" name="city" value="제주"> 제주</label>`,
    views: both((ok) => `<style>
label { display: block; font-size: 26px; line-height: 46px; }
input { width: 24px; height: 24px; margin: 0 8px 0 0; vertical-align: -3px; accent-color: #3451c6; }
</style><label><input type="radio" name="a" checked>서울</label><label><input type="radio" name="${ok ? 'a' : 'b'}" checked>제주</label>`),
    see: ['input-radio', 'vs-checkbox-radio', 'attr-name', 'fieldset', 'why-checkbox-on'],
    kw: '라디오버튼 중복선택 라디오버튼여러개선택됨 여러개선택됨 하나만선택안됨 선택안풀림 라디오안됨 radio 둘다선택',
  },
  {
    id: 'why-label-dead', name: '글을 눌러도 체크가 안 돼요', ko: 'for 와 id 가 다름', cat: 'why', lv: 2, kind: 'why',
    easy: 'label 은 for 에 적은 이름과 똑같은 id 를 찾아가요. 한 글자만 달라도 글을 눌렀을 때 아무 일이 없어요. 둘을 같게 맞추거나 label 로 상자를 감싸요.',
    pro: '손끝으로 누르는 휴대폰에서는 작은 상자보다 글이 훨씬 누르기 쉬워요. 짝이 어긋나면 낭독기도 이 상자가 무엇인지 읽어 주지 못해요. 눈으로는 알 수 없으니 개발자 도구에서 상자를 고르고 접근성 창의 이름을 봐요. 비어 있으면 이어지지 않은 거예요. label 로 감싸면 for 를 맞출 일이 없어서 틀릴 일도 없어요.',
    tips: ['for 에 name 을 적지 않았는지, 대문자와 소문자까지 같은지 봐요. agree 와 Agree 는 남남이에요.', '글 가운데의 링크를 누르면 체크가 아니라 링크로 가요. ‘약관 보기’ 는 label 밖에 따로 둬요.'],
    bad: `<input type="checkbox" id="agree">
<label for="agre">동의해요</label>`,
    code: `<input type="checkbox" id="agree">
<label for="agree">동의해요</label>`,
    views: both((ok) => `<style>
div { position: relative; padding: 22px 0 26px; font-size: 25px; line-height: 1; white-space: nowrap; }
input { width: 26px; height: 26px; margin: 0 8px 0 0; vertical-align: -4px; accent-color: #3451c6; }
.cur { position: absolute; right: 8px; bottom: 0; width: 28px; height: 40px; }
</style><div><input type="checkbox"${ok ? ' checked' : ''}>동의해요${CURSOR}</div>`),
    see: ['label', 'attr-for', 'why-id-twice', 'input-checkbox', 'vs-label-aria-label'],
    kw: '라벨클릭안됨 글자눌러도안됨 체크박스안눌림 label안됨 연결안됨 동의체크 라벨 for',
  },
  {
    id: 'why-enter-no-submit', name: 'Enter 를 쳐도 안 보내져요', ko: '보내기 단추가 없음', cat: 'why', lv: 2, kind: 'why',
    easy: '칸이 하나일 때는 Enter 로 보내지더니 둘이 되자 안 되면, 폼 안에 보내기 단추가 없어서예요. <button>보내기</button> 를 넣어요.',
    pro: 'Enter 는 폼의 첫 보내기 단추를 대신 눌러 주는 키예요. 누를 단추가 없으면 글 칸이 하나뿐인 폼만 보내요. 칸이 둘부터는 덜 적은 채로 나갈 수 있어서 가만히 있어요. type="button" 은 보내기 단추로 치지 않고, 보내기 단추가 disabled 인 동안에도 Enter 가 먹통이에요. 단추가 눈에 보이지 않으면 Enter 를 모르는 사람은 보낼 길이 없으니 감추지 않는 편이 좋아요.',
    tips: ['Enter 를 쳤는데 엉뚱한 단추가 눌리면 보내기보다 앞에 type 을 안 적은 단추가 있는 거예요. 거기에 type="button" 을 적어요.', 'textarea 안에서는 Enter 가 늘 줄바꿈이에요. 고장이 아니에요.'],
    bad: `<form>
  <label>이름 <input name="name" value="봄"></label>
  <label>도시 <input name="city" value="제주"></label>
</form>`,
    code: `<form>
  <label>이름 <input name="name" value="봄"></label>
  <label>도시 <input name="city" value="제주"></label>
  <button>보내기</button>
</form>`,
    views: both((ok) => `<style>
.f { box-sizing: border-box; width: 124px; height: 78px; font-size: 20px; }
.f i { display: block; margin-bottom: 8px; padding: 0 10px; border: 2px solid #8b93a1; border-radius: 6px; font-style: normal; line-height: 31px; }
.sent { display: grid; place-items: center; margin-bottom: 0; border-radius: 10px; background: #4f7a5a; color: #fff; font-weight: 700; }
.key { width: 100px; margin: 12px auto 0; border: 2px solid #15181d; border-bottom-width: 6px; border-radius: 8px; background: #eef0f5; font-size: 20px; font-weight: 700; line-height: 32px; text-align: center; }
</style>${ok ? '<div class="f sent">보냈어요</div>' : '<div class="f"><i>봄</i><i>제주</i></div>'}<div class="key">Enter ↵</div>`),
    see: ['button', 'form', 'why-button-submits', 'vs-button-types', 'js:event-submit'],
    kw: '엔터전송안됨 엔터안먹힘 엔터키 submit안됨 폼전송안됨 검색안됨 엔터쳐도 전송버튼',
  },
  {
    id: 'why-required-ignored', name: '빈칸인데 그냥 보내져요', ko: '폼의 검사를 꺼 둠', cat: 'why', lv: 2, kind: 'why',
    easy: 'required 를 적었는데도 빈칸으로 보내지면 form 에 novalidate 가 있는지 봐요. 브라우저의 검사를 모두 끄는 말이에요. 지우면 빈칸에서 멈추고 알려 줘요.',
    pro: '검사를 자바스크립트로 직접 만들 때 적는 말이라, 남의 코드를 옮겨 오다 딸려 오는 일이 많아요. novalidate 가 없는데도 그냥 나가면 보내는 방법을 봐요. 자바스크립트의 form.submit() 은 검사를 거치지 않으니 form.requestSubmit() 으로 바꿔요. 누르면 fetch 로 바로 보내는 단추도 마찬가지예요. form.reportValidity() 로 먼저 물어보고 보내요.',
    tips: ['보내기 단추에 formnovalidate 가 적혀 있어도 검사를 건너뛰어요.', '칸이 form 밖에 있거나 readonly 면 required 를 적어도 보지 않아요.'],
    bad: `<form novalidate>
  <label>이름 <input name="name" required></label>
  <button>보내기</button>
</form>`,
    code: `<form>
  <label>이름 <input name="name" required></label>
  <button>보내기</button>
</form>`,
    views: both((ok) => `<style>
div { box-sizing: border-box; width: 132px; }
.in { height: 40px; border: 3px solid ${ok ? '#b3400a' : '#8b93a1'}; border-radius: 6px; }
.tip { position: relative; margin-top: 14px; padding: 6px 12px; border: 2px solid #15181d; border-radius: 6px; font-size: 19px; line-height: 1.3; }
.tip::before { content: ''; position: absolute; top: -9px; left: 18px; width: 13px; height: 13px; border: solid #15181d; border-width: 2px 0 0 2px; background: #fff; rotate: 45deg; }
.sent { margin-top: 14px; border-radius: 6px; background: #4f7a5a; color: #fff; font-size: 21px; font-weight: 700; line-height: 46px; text-align: center; }
</style><div class="in"></div>${ok ? '<div class="tip">이 입력란을 작성하세요.</div>' : '<div class="sent">보냈어요</div>'}`),
    see: ['attr-required', 'attr-novalidate', 'attr-formnovalidate', 'idea-form-validation', 'js:form-request-submit'],
    kw: 'required안먹힘 필수입력안됨 빈값전송 검사안됨 유효성검사 필수항목 빈칸전송 novalidate',
  },
  {
    id: 'why-maxlength-number', name: '숫자가 끝없이 적혀요', ko: '글자 수를 안 세는 칸', cat: 'why', lv: 2, kind: 'why',
    easy: 'maxlength="4" 를 적었는데 숫자가 계속 들어가면 type="number" 라서예요. 이 칸은 글자 수를 세지 않아요. type="text" 에 inputmode="numeric" 을 적어요.',
    pro: 'number 는 글이 아니라 크기가 있는 수를 적는 칸이라, 글자 수 대신 min 과 max 로 크기를 정해요. 그마저도 더 치는 것을 막지는 않고 보낼 때 알려 줘요. 예약 번호나 인증 번호는 더하고 빼지 않는 숫자예요. 수로 다루면 0427 이 427 이 되기도 해서 글자 칸이 맞아요. inputmode="numeric" 은 휴대폰에서 숫자 자판을 띄워요.',
    tips: ['한글이나 영문까지 막으려면 pattern="[0-9]{4}" 를 더해요. 네 자리 숫자가 아니면 보낼 때 알려 줘요.', 'text 로 바꿨는데도 넘치면 자바스크립트가 넣은 값인지 봐요. maxlength 는 사람이 치고 붙여 넣는 것만 막아요.'],
    bad: `<label>예약 번호 네 자리
  <input type="number" maxlength="4">
</label>`,
    code: `<label>예약 번호 네 자리
  <input type="text" inputmode="numeric" maxlength="4">
</label>`,
    views: both((ok) => `<style>
label { display: block; font-size: 20px; }
input { box-sizing: border-box; width: 132px; height: 46px; margin-top: 6px; padding: 0 9px; border: 2px solid #15181d; border-radius: 7px; color: ${ok ? '#15181d' : '#b3400a'}; font: 700 24px system-ui, sans-serif; }
</style><label>네 자리<br><input type="text" value="${ok ? '0427' : '0427191'}"></label>`),
    see: ['attr-maxlength', 'input-number', 'vs-number-tel', 'inputmode-numeric', 'attr-pattern'],
    kw: 'maxlength안먹힘 글자수제한안됨 자릿수제한 숫자제한 최대길이 number길이 숫자칸 인증번호',
  },
  {
    id: 'why-decimal-step', name: '소수를 적으면 오류가 떠요', ko: 'step 을 안 적음', cat: 'why', lv: 2, kind: 'why',
    easy: '12.5 를 적었는데 12 나 13 만 된다는 풍선이 뜨면, 1씩 건너뛰는 수만 받는 칸이라서예요. step="0.1" 을 적으면 소수 한 자리까지 받아요.',
    pro: 'number 칸의 간격은 안 적으면 1 이에요. 둘째 자리까지 받으려면 0.01, 자릿수를 안 정하려면 any 를 적어요. 간격은 min 에서부터 세요. min="0.5" 만 적으면 0.5, 1.5, 2.5 가 맞는 값이고 2 는 틀린 값이 돼요. 금액 칸에 step="1000" 을 적었을 때 1500 이 걸리는 것도 같은 까닭이에요.',
    tips: ['어떤 페이지에서는 소수가 그냥 되기도 해요. min 이 없으면 처음 넣어 둔 value 에서부터 간격을 세서, 12.5 로 시작한 칸은 12.5 를 받아요.', '휴대폰 자판에 점이 없으면 inputmode="numeric" 을 적었는지 봐요. decimal 로 바꾸면 점이 나와요.'],
    bad: `<form>
  <label>강수량
    <input type="number" name="rain" min="0" value="12.5">
  </label>
  <button>보내기</button>
</form>`,
    code: `<form>
  <label>강수량
    <input type="number" name="rain" min="0" step="0.1" value="12.5">
  </label>
  <button>보내기</button>
</form>`,
    views: both((ok) => `<style>
div { box-sizing: border-box; width: 132px; }
.in { padding: 0 11px; border: 3px solid ${ok ? '#4f7a5a' : '#b3400a'}; border-radius: 6px; font-size: 25px; font-weight: 700; line-height: 42px; }
.tip { position: relative; margin-top: 14px; padding: 6px 12px; border: 2px solid #15181d; border-radius: 6px; font-size: 19px; line-height: 1.3; }
.tip::before { content: ''; position: absolute; top: -9px; left: 18px; width: 13px; height: 13px; border: solid #15181d; border-width: 2px 0 0 2px; background: #fff; rotate: 45deg; }
</style><div class="in">12.5${ok ? ' ✓' : ''}</div>${ok ? '' : '<div class="tip">유효 값은 12 및 13입니다.</div>'}`),
    see: ['attr-step', 'input-number', 'attr-min-max', 'inputmode-decimal', 'why-maxlength-number'],
    kw: '소수점안됨 소수입력안됨 유효한값 가장근접한 step오류 number소수 숫자칸오류 점안찍힘',
  },
  {
    id: 'why-select-first', name: '안 골랐는데 벌써 골라져 있어요', ko: '빈 첫 항목이 없음', cat: 'why', lv: 2, kind: 'why',
    easy: '손대지도 않은 목록에 서울이 골라져 있으면, 깜빡하고 안 고른 사람도 서울로 보내져요. 맨 앞에 value 가 빈 ‘골라 주세요’ 를 넣어요.',
    pro: '펼침 목록은 빈 채로 둘 수 없어서 브라우저가 첫 항목을 골라 둬요. 그러면 서울을 고른 사람과 그냥 지나친 사람을 나중에 가릴 수 없어요. 첫 항목의 value 를 비우고 select 에 required 를 적으면, 안 골랐을 때 멈추고 알려 줘요. 한번 고른 다음 다시 ‘골라 주세요’ 로 돌아가지 못하게 하려면 그 항목에 disabled 와 selected 를 함께 적어요.',
    tips: ['value="" 를 빼먹으면 ‘골라 주세요’ 라는 글이 값이 돼요. required 도 고른 것으로 보고 넘어가요.', '자바스크립트로 목록을 새로 채우면 다시 첫 항목이 골라져요. 채운 다음에 select.value 를 정해요.'],
    bad: `<label>떠나는 곳
  <select name="city" required>
    <option>서울</option>
    <option>부산</option>
  </select>
</label>`,
    code: `<label>떠나는 곳
  <select name="city" required>
    <option value="">골라 주세요</option>
    <option>서울</option>
    <option>부산</option>
  </select>
</label>`,
    views: both((ok) => `<style>
label { display: block; font-size: 20px; }
select { display: block; width: 138px; height: 46px; margin-top: 6px; padding: 0 5px; border: 2px solid #15181d; border-radius: 7px; background: #fff; color: ${ok ? '#4a505c' : '#b3400a'}; font: 700 20px system-ui, sans-serif; }
</style><label>떠나는 곳<select><option>${ok ? '골라 주세요' : '서울'}</option></select></label>`),
    see: ['select', 'option', 'attr-selected', 'attr-required', 'why-required-ignored'],
    kw: 'select 첫항목 기본값 셀렉트박스 드롭다운 선택하세요 선택안했는데 저절로선택 콤보박스',
  },
  {
    id: 'why-date-value', name: '날짜 칸이 비어 있어요', ko: '날짜를 점으로 적음', cat: 'why', lv: 2, kind: 'why',
    easy: 'value 에 날짜를 넣었는데 칸이 텅 비었으면 적은 꼴이 달라서예요. 2026.12.24 가 아니라 2026-12-24 로 적어요. 한 자리 달과 날에는 05 처럼 0 을 붙여요.',
    pro: '칸에 2026. 12. 24. 로 보여도 그것은 보는 사람의 언어에 맞춘 모습이에요. 코드에서는 어느 나라에서나 연-월-일 한 가지로만 적어요. 꼴이 틀리면 오류 없이 빈칸이 되고, 크롬만 콘솔에 노란 글로 알려 줘요. 시각까지 고르는 datetime-local 은 2026-12-24T09:30 처럼 사이에 T 를 넣고, month 는 2026-12 까지만 적어요.',
    tips: ['min 과 max 도 같은 꼴로 적어요. 점으로 적으면 아무 말 없이 무시돼서 지난 날짜까지 받아요.', '자바스크립트로 넣은 날짜가 하루 어긋나면 toISOString() 을 썼는지 봐요. 우리나라에서는 아침 9시 전까지 어제가 나와요.'],
    bad: `<label>떠나는 날
  <input type="date" value="2026.12.24">
</label>`,
    code: `<label>떠나는 날
  <input type="date" value="2026-12-24">
</label>`,
    views: both((ok) => `<style>
p { margin: 0; font-size: 20px; }
div { width: 134px; margin-top: 6px; border: 2px solid #15181d; border-radius: 7px; color: ${ok ? '#15181d' : '#8b93a1'}; font-size: 20px; font-weight: ${ok ? 700 : 400}; line-height: 44px; text-align: center; }
</style><p>떠나는 날</p><div>${ok ? '2026. 12. 24.' : '연도. 월. 일.'}</div>`),
    see: ['input-date', 'attr-value', 'attr-min-max', 'input-datetime-local', 'js:why-date-yesterday'],
    kw: '날짜안나옴 날짜기본값 날짜안들어감 date빈칸 날짜형식 달력 연월일',
  },
  {
    id: 'why-file-upload', name: '사진은 안 가고 이름만 가요', ko: 'enctype 을 안 적음', cat: 'why', lv: 2, kind: 'why',
    easy: '올린 사진은 서버에 없고 jeju.jpg 라는 글자만 와 있으면, 폼이 파일을 싣지 못한 거예요. form 에 enctype="multipart/form-data" 를 적어요.',
    pro: '보통 폼은 값을 한 줄로 이어 붙인 글로 보내요. 글에는 사진을 담을 수 없으니 파일 이름만 적어 보내요. multipart/form-data 는 칸마다 봉투를 나눠서 파일의 내용까지 넣어요. method="post" 도 함께 있어야 해요. 주소에는 파일을 붙일 수 없어서, get 이면 enctype 을 적어도 이름만 가요.',
    tips: ['작은 사진은 되는데 큰 사진만 안 되면 서버가 받는 크기를 넘은 거예요. 네트워크 창에 413 이 찍혀요.', 'fetch 로 보낸다면 body 에 new FormData(form) 을 넣고 Content-Type 헤더는 지워요. 직접 적으면 서버가 봉투를 나누지 못해요.'],
    bad: `<form method="post">
  <label>사진 <input type="file" name="photo" accept="image/*"></label>
  <button>올리기</button>
</form>`,
    code: `<form method="post" enctype="multipart/form-data">
  <label>사진 <input type="file" name="photo" accept="image/*"></label>
  <button>올리기</button>
</form>`,
    views: both((ok) => `<style>
.box { box-sizing: border-box; display: grid; place-items: center; width: 136px; height: 88px; border: 2px ${ok ? 'solid #15181d' : 'dashed #b3400a'}; border-radius: 8px; overflow: hidden; }
.box img { display: block; width: 136px; }
.box b { color: #b3400a; font-size: 24px; }
p { margin: 6px 0 0; font-size: 18px; line-height: 1.3; text-align: center; }
</style><div class="box">${ok ? '<img src="mountain.svg" alt="">' : '<b>jeju.jpg</b>'}</div><p>${ok ? 'jeju.jpg' : '사진 없음'}</p>`),
    see: ['attr-enctype', 'input-file', 'vs-get-post', 'js:form-data', 'js:http-413'],
    kw: '파일업로드안됨 사진업로드 이미지안올라감 파일이름만 첨부파일 multipart 업로드실패 파일전송',
  },
  {
    id: 'why-disabled-not-sent', name: '막아 둔 칸의 값이 안 가요', ko: 'disabled 칸은 안 보냄', cat: 'why', lv: 2, kind: 'why',
    easy: '못 고치게 disabled 를 적은 칸은 보낼 때도 통째로 빠져요. 보여만 주고 값은 보내야 하면 disabled 를 readonly 로 바꿔요.',
    pro: 'disabled 는 ‘지금은 쓰지 않는 칸’ 이라는 뜻이라 없는 것처럼 다뤄요. readonly 는 ‘고칠 수만 없는 칸’ 이라 값이 함께 가고, 글자를 골라 복사할 수도 있어요. select 와 체크 상자에는 readonly 가 없어요. 그때는 막아 둔 채로 두고 같은 name 의 hidden 칸에 값을 적어 보내요. 고칠 수 없어 보여도 개발자 도구로는 바꿀 수 있어요. 가격 같은 값은 서버가 다시 정해요.',
    tips: ['칸에는 disabled 가 없는데도 빠지면 감싼 fieldset 을 봐요. 거기에 적혀 있으면 안의 칸이 모두 빠져요.', '두 번 못 누르게 보내기 단추를 막을 때는 form 의 submit 에서 막아요. click 에서 막으면 폼이 아예 안 가요.'],
    bad: `<form>
  <label>예약 번호 <input name="code" value="A17" disabled></label>
  <label>이름 <input name="name" value="봄"></label>
  <button>보내기</button>
</form>`,
    code: `<form>
  <label>예약 번호 <input name="code" value="A17" readonly></label>
  <label>이름 <input name="name" value="봄"></label>
  <button>보내기</button>
</form>`,
    views: both((ok) => `<style>
i { display: block; box-sizing: border-box; width: 132px; margin-bottom: 12px; padding: 0 11px; border: 2px solid ${ok ? '#15181d' : '#c3c8d2'}; border-radius: 6px; background: ${ok ? '#fff' : '#eceef3'}; color: ${ok ? '#15181d' : '#7b8290'}; font-size: 22px; font-style: normal; line-height: 38px; }
b { display: block; color: #3451c6; font-size: 21px; line-height: 1.35; }
s { color: #b3400a; }
</style><i>A17</i><b>${ok ? 'code=A17' : '<s>code=A17</s>'}<br>name=봄</b>`),
    see: ['vs-readonly-disabled', 'attr-readonly', 'attr-disabled', 'input-hidden', 'why-value-missing'],
    kw: 'disabled값안감 비활성화 값빠짐 readonly 수정금지 고정값전송 폼값누락 입력막기',
  },
  {
    id: 'why-textarea-space', name: '글 칸에 빈칸이 들어 있어요', ko: '태그 사이의 들여쓰기', cat: 'why', lv: 2, kind: 'why',
    easy: 'textarea 는 두 태그 사이의 빈칸까지 적은 글로 여겨요. 그래서 안내 글이 숨고 커서가 몇 칸 들어가 있어요. <textarea></textarea> 로 딱 붙여 적어요.',
    pro: '코드를 보기 좋게 맞춰 주는 도구가 둘을 떼어 놓기도 해요. 눈에는 안 보여도 빈칸은 글이라서 required 도 채운 것으로 보고 넘어가요. 여는 태그 바로 뒤의 줄바꿈 하나만은 브라우저가 빼 줘요. 그래서 처음 글을 넣어 둘 때는 다음 줄 왼쪽 끝에서부터 적어도 돼요.',
    tips: ['처음 글이 아예 안 나오면 value="…" 로 적지 않았는지 봐요. textarea 에는 value 속성이 없어요.', '저장한 글을 고칠 때마다 앞의 빈칸이 늘어나면, 글을 끼워 넣는 서버의 코드에 들여쓰기가 섞인 거예요.'],
    bad: `<label>남길 말
  <textarea rows="3" placeholder="날씨는 어땠나요?">
  </textarea>
</label>`,
    code: `<label>남길 말
  <textarea rows="3" placeholder="날씨는 어땠나요?"></textarea>
</label>`,
    views: both((ok) => `<style>
p { margin: 0; font-size: 20px; }
div { box-sizing: border-box; width: 138px; height: 78px; margin-top: 6px; padding: 7px 9px; border: 2px solid #15181d; border-radius: 7px; color: #6b7280; font-size: 20px; line-height: 1.4; }
b { display: inline-block; width: 26px; height: 28px; border-right: 3px solid #15181d; background: #f6cdb6; vertical-align: top; }
</style><p>남길 말</p><div>${ok ? '날씨는<br>어땠나요?' : '<b></b>'}</div>`),
    see: ['textarea', 'attr-placeholder', 'idea-whitespace', 'attr-required', 'js:string-trim'],
    kw: 'textarea공백 textarea빈칸 placeholder안보임 앞에공백 들여쓰기 안내글안나옴 텍스트에어리어',
  },
  {
    id: 'why-input-outside', name: '폼 아래에 둔 칸만 안 가요', ko: 'form 태그 바깥에 있음', cat: 'why', lv: 2, kind: 'why',
    easy: '한 화면에 있는데도 </form> 뒤에 적은 칸은 값이 안 가요. 폼은 자기 안에 든 칸만 모아서 보내요. 칸에 form="trip" 처럼 폼의 id 를 적어서 이어요.',
    pro: '화면에 보이는 자리와 코드의 자리는 달라요. CSS 로 바로 옆에 붙여 놓아도 코드에서 form 밖이면 남이에요. 먼저 칸을 form 안으로 옮겨 보고, 옆 칸이나 표 때문에 옮길 수 없을 때 form 속성을 써요. 이렇게 이은 칸은 required 검사도 같이 받아요. 화면 맨 아래에 붙박아 둔 보내기 단추도 form 속성으로 이을 수 있어요.',
    tips: ['form 안에 또 form 을 적었다면 안쪽 </form> 에서 바깥 폼까지 닫혀요. 그 뒤의 칸은 폼 밖이 되기 쉬워요.', 'form 속성에는 name 이나 #trip 이 아니라 id 를 그대로 적어요. 글자가 다르면 어느 폼에도 안 들어가요.'],
    bad: `<form id="trip">
  <label>이름 <input name="name" value="봄"></label>
  <button>보내기</button>
</form>
<label>남길 말 <input name="memo" value="창가 자리"></label>`,
    code: `<form id="trip">
  <label>이름 <input name="name" value="봄"></label>
  <button>보내기</button>
</form>
<label>남길 말 <input name="memo" form="trip" value="창가 자리"></label>`,
    views: both((ok) => `<style>
.form, .out { box-sizing: border-box; width: 136px; border-radius: 9px; font-size: 21px; line-height: 33px; text-align: center; }
.form { padding: 5px 8px 7px; border: 3px solid #3451c6; background: #dbe1ff; }
.form span { display: block; border-radius: 6px; background: #fff; }
.form b { display: block; margin-top: 5px; border-radius: 6px; background: #3451c6; color: #fff; font-size: 18px; line-height: 28px; }
.line { width: 6px; height: 12px; margin: auto; background: ${ok ? '#3451c6' : 'none'}; }
.out { border: 3px ${ok ? 'solid #3451c6' : 'dashed #b3400a'}; background: ${ok ? '#dbe1ff' : '#fff'}; color: ${ok ? '#15181d' : '#b3400a'}; }
</style><div class="form"><span>봄</span><b>보내기</b></div><div class="line"></div><div class="out">창가 자리</div>`),
    see: ['attr-form', 'form', 'why-value-missing', 'why-nested-form', 'why-disabled-not-sent'],
    kw: '폼밖 form밖 값안감 form바깥 버튼이폼밖에 칸하나빠짐 한칸만안감 값누락',
  },
  {
    id: 'why-video-autoplay', name: '영상이 저절로 안 틀어져요', ko: '소리를 안 끔', cat: 'why', lv: 2, kind: 'why',
    easy: '갑자기 소리가 나면 놀라니 브라우저는 소리 나는 영상을 저절로 틀지 않아요. autoplay 옆에 muted 를 함께 적으면 틀어져요.',
    pro: '그 사이트에서 이미 무언가를 눌렀거나 영상을 자주 본 사람에게는 소리가 있어도 틀어 주기도 해요. 그래서 만드는 사람의 화면에서는 되는데 처음 온 사람에게는 멈춰 있어요. 확인할 때는 새 창을 열고 아무것도 누르지 않은 채로 봐요. 소리를 들려주려면 단추를 두고, 눌렀을 때 video.muted 를 false 로 바꿔요.',
    tips: ['소리가 아예 없는 영상도 크롬은 muted 가 있어야 틀어요. 사파리와 파이어폭스에서만 된다면 이 차이예요.', 'muted 를 적었는데도 아이폰에서만 멈춰 있으면 저전력 모드인지, playsinline 을 빠뜨리지 않았는지 봐요.'],
    bad: `<video src="jeju.mp4" autoplay loop playsinline
  width="240" height="135"></video>`,
    code: `<video src="jeju.mp4" autoplay muted loop playsinline
  width="240" height="135"></video>`,
    views: both((ok) => `<style>
.v { position: relative; width: 152px; height: 95px; border-radius: 9px; background: #15181d; overflow: hidden; }
.v img { display: block; width: 152px; height: 95px; opacity: ${ok ? 1 : 0.45}; }
.v b { position: absolute; inset: 0; display: grid; place-items: center; color: #fff; font-size: 46px; }
.v i { position: absolute; left: 0; bottom: 0; width: ${ok ? 90 : 0}px; height: 8px; background: #b3400a; }
p { display: flex; justify-content: space-between; margin: 5px 3px 0; font-size: 19px; font-weight: 700; line-height: 1.3; }
</style><div class="v"><img src="mountain.svg" alt="">${ok ? '' : '<b>▶</b>'}<i></i></div><p>${ok ? '0:07<span>소리 끔</span>' : '0:00'}</p>`),
    see: ['attr-autoplay', 'attr-loop-muted', 'attr-playsinline', 'video', 'js:msg-not-allowed-play'],
    kw: '자동재생안됨 autoplay안됨 영상안틀어짐 배경영상 비디오멈춤 아이폰자동재생 저절로재생 muted',
  },
  {
    id: 'why-youtube-embed', name: '넣은 영상이 안 나와요', ko: '보는 주소를 넣음', cat: 'why', lv: 2, kind: 'why',
    easy: '주소창에서 복사한 영상 주소는 페이지 전체의 주소라서 끼워 넣지 못하게 막혀 있어요. 영상의 공유 단추에서 ‘퍼가기’ 를 골라 나온 주소를 src 에 적어요.',
    pro: '사이트들은 자기 페이지가 남의 페이지 안에 몰래 들어가지 않게 막아 둬요. 그 대신 영상만 담은 주소를 따로 열어 두고, 거기에는 대개 embed 라는 말이 들어 있어요. 퍼가기 창이 주는 코드를 통째로 옮기면 title 과 allow 까지 함께 와서 전체 화면 단추도 살아 있어요. 올린 사람이 퍼가기를 막은 영상은 끼워 넣을 길이 없어요. 그런 영상은 링크로 이어요.',
    tips: ['주소는 맞는데 재생 창에 오류 번호가 뜨면 내 컴퓨터에서 파일로 연 페이지인지 봐요. 어디에 끼워졌는지 모르면 틀어 주지 않는 곳이 있어요. 서버에 올려서 봐요.', '영상은 나오는데 전체 화면 단추가 안 먹으면 allow="fullscreen" 이 빠진 거예요.'],
    bad: `<iframe src="https://example.com/watch?v=jeju" title="제주 여행 영상"
  width="240" height="135"></iframe>
<p><a href="https://example.com/watch?v=jeju">영상 사이트에서 보기</a></p>`,
    code: `<iframe src="https://example.com/embed/jeju" title="제주 여행 영상"
  width="240" height="135"></iframe>
<p><a href="https://example.com/watch?v=jeju">영상 사이트에서 보기</a></p>`,
    view: `<iframe src="jeju.mp4" title="제주 여행 영상"
  width="240" height="135"></iframe>
<p><a href="about:blank">영상 사이트에서 보기</a></p>`,
    views: both((ok) => `<style>
.v { position: relative; display: grid; place-content: center; justify-items: center; width: 156px; height: 102px; border-radius: 9px; background: #e3e6ee; color: #4a505c; font-size: 17px; line-height: 1.3; overflow: hidden; }
.v svg { margin-bottom: 7px; }
.v img { position: absolute; width: 164px; left: -4px; }
.v b { position: relative; padding: 5px 15px; border-radius: 10px; background: #15181d; color: #fff; font-size: 26px; }
</style><div class="v">${ok ? '<img src="mountain.svg" alt=""><b>▶</b>' : '<svg viewBox="0 0 24 28" width="36" height="42" fill="none" stroke="#4a505c" stroke-width="2"><path d="M3 1h12l6 6v20H3z M8 13v2 M16 13v2 M8 22q4-4 8 0"/></svg>연결을 거부했어요.'}</div>`),
    see: ['iframe', 'why-iframe-blank', 'vs-iframe-embed', 'attr-allow', 'idea-iframe-safety'],
    kw: '유튜브안나옴 동영상퍼가기 영상삽입 embed 연결을거부했습니다 영상안뜸 소스코드',
  },
  {
    id: 'why-iframe-blank', name: '끼워 넣은 사이트가 안 떠요', ko: '그 사이트가 막아 둠', cat: 'why', lv: 2, kind: 'why',
    easy: '주소를 바로 열면 잘 나오는데 iframe 에서만 텅 비거나 찡그린 종이 그림이 뜨면, 그 사이트가 끼워 넣기를 막아 둔 거예요. 내 코드로는 못 풀어요. 링크로 바꿔서 이어 줘요.',
    pro: '로그인 페이지나 은행이 남의 화면 속에 몰래 들어가면, 진짜인 줄 알고 비밀번호를 적거나 단추를 누르게 돼요. 그래서 많은 사이트가 X-Frame-Options 나 frame-ancestors 라는 말을 응답에 실어 보내요. 브라우저는 그 말을 따르느라 빈칸이나 오류 그림만 보여 줘요. 내가 만든 사이트라면 서버에서 frame-ancestors 에 끼워 넣을 곳의 주소를 적어 허락해요.',
    tips: ['정말 막힌 것인지는 콘솔에서 봐요. frame 이라는 말이 든 빨간 글이 있으면 이 까닭이에요.', '내 사이트는 https 인데 끼운 주소가 http 로 시작해도 비어 보여요. 이때는 주소를 https 로 바꿔 봐요.'],
    bad: `<h3>제주 지도</h3>
<iframe src="https://example.com/map" title="제주 지도"
  width="240" height="135"></iframe>`,
    code: `<h3>제주 지도</h3>
<a href="https://example.com/map" target="_blank">지도 열기</a>`,
    view: `<h3>제주 지도</h3>
<a href="about:blank" target="_blank">지도 열기</a>`,
    views: both((ok) => win('', `<h3>제주 지도</h3>${ok ? '<div class="go">지도 열기 ↗</div>' : '<div class="hole"></div>'}`, `h3 { margin: 9px 11px; font-size: 21px; line-height: 1.2; }
.hole { height: 62px; margin: 0 11px 12px; border: 2px solid #8b93a1; }
.go { margin: 14px 11px 30px; border-radius: 7px; background: #3451c6; color: #fff; font-size: 19px; line-height: 36px; text-align: center; }`)),
    see: ['iframe', 'why-youtube-embed', 'idea-iframe-safety', 'js:header-frame-options', 'js:header-csp'],
    kw: 'iframe안나옴 아이프레임빈칸 연결을거부했습니다 사이트삽입 x-frame-options 페이지넣기 지도안뜸 흰화면',
  },
  {
    id: 'why-anchor-jump', name: '눌러도 그 자리로 안 가요', ko: '그 이름의 id 가 없음', cat: 'why', lv: 2, kind: 'why',
    easy: '#map 링크는 id 가 map 인 곳을 찾아가요. id 에 # 까지 적으면 다른 이름이 돼서, 주소만 바뀌고 화면은 그대로예요. # 를 빼고 id="map" 으로 적어요.',
    pro: 'href 의 # 는 ‘이 페이지 안에서’ 라는 표시라서 이름에 들어가지 않아요. 짝을 못 찾아도 오류가 뜨지 않으니 콘솔에 document.getElementById("map") 을 쳐 봐요. null 이 나오면 이름이 다른 거예요. class 에 적은 이름은 찾지 않고, 대문자와 소문자도 가려요.',
    tips: ['가기는 가는데 제목이 위쪽 머리말에 가려지면 그 제목에 CSS 의 scroll-margin-top 을 줘요.', '화면이 바뀐 뒤에 자바스크립트로 그려지는 자리라면, 주소로 바로 들어왔을 때는 아직 없어서 못 가요. 다 그린 다음 scrollIntoView() 로 옮겨요.'],
    css: `.trip {
  height: 120px;
  overflow: auto;
}
.trip p { margin-bottom: 140px; }`,
    bad: `<div class="trip">
  <a href="#map">지도로 가기</a>
  <h3>준비물</h3>
  <p>우산, 충전기, 물병</p>
  <h3 id="#map">지도</h3>
  <img src="mountain.svg" alt="한라산 가는 길">
</div>`,
    code: `<div class="trip">
  <a href="#map">지도로 가기</a>
  <h3>준비물</h3>
  <p>우산, 충전기, 물병</p>
  <h3 id="map">지도</h3>
  <img src="mountain.svg" alt="한라산 가는 길">
</div>`,
    views: both((ok) => win('', `<div class="page"><i></i>${ok ? '<b>지도</b><img src="mountain.svg" alt="">' : `<u>지도로 가기${CURSOR}</u><b>준비물</b>우산, 물병`}</div>`, `.page { position: relative; height: 100px; padding: 7px 11px; font-size: 19px; line-height: 1.4; overflow: hidden; }
.page b { display: block; margin: ${ok ? '0 0 4px' : '7px 0 0'}; font-size: 21px; }
.page img { display: block; width: 116px; }
.page u { position: relative; color: #3451c6; }
.page i { position: absolute; right: 3px; ${ok ? 'bottom' : 'top'}: 4px; width: 7px; height: 38px; border-radius: 4px; background: #8b93a1; }
.cur { position: absolute; right: -14px; top: 10px; }`)),
    see: ['idea-fragment-links', 'attr-id', 'attr-href', 'css:scroll-margin', 'js:scroll-into-view'],
    kw: '앵커안됨 페이지이동안됨 스크롤안됨 목차링크 바로가기안됨 해시 안움직임 anchor',
  },
  {
    id: 'why-table-crooked', name: '표의 칸이 어긋나요', ko: '줄마다 칸 수가 다름', cat: 'why', lv: 2, kind: 'why',
    easy: '어느 줄부터 칸이 왼쪽으로 밀리고 오른쪽 끝이 비면 그 줄의 td 가 모자란 거예요. 줄마다 칸 수를 맞추고, 적을 것이 없는 칸도 빈 td 로 남겨 둬요.',
    pro: '브라우저는 내용을 보고 자리를 맞춰 주지 않아요. 적힌 차례대로 왼쪽부터 채울 뿐이에요. 칸을 합친 표는 셈이 달라져요. colspan="2" 는 두 칸으로 세고, 위에서 rowspan 으로 내려온 칸이 있으면 그 줄에는 td 를 하나 덜 적어요. 둘을 섞은 표라면 종이에 네모를 그려 번호를 매겨 보는 것이 빨라요.',
    tips: ['거꾸로 한 줄만 오른쪽으로 튀어나오면 td 가 하나 많은 거예요. rowspan 을 넣고 아래 줄의 td 를 안 지웠을 때 자주 그래요.', '칸 수는 맞는데 머리와 본문의 세로줄이 안 맞으면 table 을 둘로 나눠 적지 않았는지 봐요. 한 table 안에 있어야 너비를 같이 맞춰요.'],
    css: `table { border-collapse: collapse; }
td, th {
  padding: 5px 8px;
  border: 1px solid #8b93a1;
}`,
    bad: `<table>
  <tr><th>도시</th><th>날씨</th><th>기온</th></tr>
  <tr><td>서울</td><td>맑음</td><td>18</td></tr>
  <tr><td>제주</td><td>21</td></tr>
</table>`,
    code: `<table>
  <tr><th>도시</th><th>날씨</th><th>기온</th></tr>
  <tr><td>서울</td><td>맑음</td><td>18</td></tr>
  <tr><td>제주</td><td>비</td><td>21</td></tr>
</table>`,
    see: ['td', 'attr-colspan', 'attr-rowspan', 'vs-colspan-rowspan', 'css:why-table-width'],
    kw: '표깨짐 표밀림 칸밀림 칸안맞음 테이블깨짐 줄안맞음 표어긋남 칸합치기',
  },
  {
    id: 'why-nested-p', name: '상자 꾸밈이 글에 안 먹어요', ko: 'p 안에 넣은 div', cat: 'why', lv: 2, kind: 'why',
    easy: 'p 안에는 div 를 넣을 수 없어서 브라우저가 div 앞에서 p 를 먼저 닫아요. 그래서 색칠한 상자는 텅 비고 글은 그 아래로 빠져나와요. 바깥의 p 를 div 로 바꿔요.',
    pro: 'p 는 글 한 문단을 담는 태그예요. ul, h2, form 을 안에 적어도 똑같이 밀려나요. CSS 로 div 를 display: inline 으로 바꿔도 소용없어요. 꾸미기 훨씬 전, HTML 을 읽을 때 태그 이름만 보고 정하는 일이거든요. 문장 속의 한 조각이면 div 대신 span 을 써요. span 은 p 안에 있어도 돼요.',
    tips: ['페이지 소스 보기에는 내가 적은 그대로 나와서 멀쩡해 보여요. 개발자 도구의 요소 창을 열어야 브라우저가 다시 짠 구조가 보여요.', '글쓰기 도구가 만든 글을 p 로 감싸 보여 줄 때 자주 생겨요. 그 안에 이미 p 와 ul 이 들어 있으니 div 로 감싸요.'],
    css: `.card {
  padding: 14px 16px;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
}`,
    bad: `<p class="card">
  <div>제주, 맑음</div>
</p>`,
    code: `<div class="card">
  <div>제주, 맑음</div>
</div>`,
    see: ['p', 'div', 'idea-nesting', 'vs-span-div', 'idea-validator'],
    kw: 'p안에div 스타일안먹힘 배경안나옴 상자비어있음 글이밖으로 문단깨짐 중첩 태그겹침',
  },
  {
    id: 'why-nested-form', name: '맨 아래 단추가 먹통이에요', ko: '폼 안에 또 넣은 폼', cat: 'why', lv: 3, kind: 'why',
    easy: '폼 안에 폼을 또 넣으면 안쪽 </form> 에서 바깥 폼까지 닫혀요. 그래서 맨 아래 단추를 눌러도 아무 일이 없어요. 안쪽은 form 대신 div 로 묶어요.',
    pro: '브라우저는 폼을 읽는 동안 또 만난 <form> 을 못 본 척해요. 그러니 먼저 나온 </form> 이 바깥 폼의 끝이 돼요. 안쪽 단추는 바깥 폼의 action 으로 보내고, 그 아래의 칸과 단추는 어느 폼에도 들지 못해요. 단추 하나만 다른 주소로 보내면 되는 일이면 그 단추에 formaction 을 적어요. 폼이 정말 둘이어야 하면 나란히 놓고 칸마다 form 속성으로 이어요.',
    tips: ['내가 적은 폼은 하나뿐인데도 그러면, 쓰고 있는 게시판이나 쇼핑몰 틀이 페이지를 이미 form 으로 감싸고 있는지 봐요.', '요소 창에서 안쪽 form 태그가 아예 안 보이면 이 문제예요.'],
    bad: `<form action="/order">
  <label>이름 <input name="name" value="봄"></label>
  <form action="/coupon">
    <label>쿠폰 <input name="code" value="A17"></label>
    <button type="button">쿠폰 쓰기</button>
  </form>
  <button>예약하기</button>
</form>`,
    code: `<form action="/order">
  <label>이름 <input name="name" value="봄"></label>
  <div>
    <label>쿠폰 <input name="code" value="A17"></label>
    <button type="button">쿠폰 쓰기</button>
  </div>
  <button>예약하기</button>
</form>`,
    views: both((ok) => `<style>
div { box-sizing: border-box; width: 138px; }
.b { position: relative; border-radius: 8px; background: #3451c6; color: #fff; font-size: 22px; font-weight: 700; line-height: 46px; text-align: center; }
.cur { position: absolute; right: 2px; bottom: -14px; }
.r { margin-top: 20px; border-radius: 8px; font-size: 21px; line-height: 42px; text-align: center; ${ok ? 'background: #4f7a5a; color: #fff;' : 'border: 2px dashed #b3400a; color: #b3400a;'} }
</style><div class="b">예약하기${CURSOR}</div><div class="r">${ok ? '예약됐어요' : '반응 없음'}</div>`),
    see: ['form', 'attr-form', 'attr-formaction', 'why-input-outside', 'idea-nesting'],
    kw: '폼안에폼 중첩폼 form안에form 버튼안눌림 버튼먹통 전송안됨 제출안됨 반응없음',
  },
  {
    id: 'why-nested-a', name: '안쪽 링크가 카드 밖으로 나가요', ko: '링크 안에 또 링크', cat: 'why', lv: 3, kind: 'why',
    easy: '카드 전체를 a 로 감싸고 그 안에 예약 링크를 또 넣으면 안쪽 링크가 카드 밖으로 빠져나와요. 카드는 div 로 바꾸고 제목과 예약에 저마다 a 를 적어요.',
    pro: '링크 안에 링크가 있으면 눌렀을 때 어디로 갈지 정할 수 없어요. 그래서 브라우저는 둘째 <a> 를 만나는 순간 첫째를 닫아 버려요. 카드 어디를 눌러도 제목의 링크로 가게 하고 싶으면, 카드에 position: relative 를 주고 제목의 a 에 단 ::after 를 position: absolute 와 inset: 0 으로 카드만큼 펼쳐요. 예약 링크에도 position: relative 를 줘야 그 위로 올라와요.',
    tips: ['a 안에 button 을 넣는 것도 규칙에 어긋나요. 밖으로 빠져나오지는 않아서 눈에 안 띄지만, 누르면 단추의 일과 링크의 일이 함께 일어나요.', '손님이 쓴 글을 카드에 그대로 넣었다면 그 글 속의 링크 때문일 수 있어요. 목록에서는 글자만 뽑아서 보여 줘요.'],
    css: `.card {
  display: block;
  padding: 10px 14px;
  border: 2px solid #3451c6;
  border-radius: 10px;
}`,
    bad: `<a class="card" href="#jeju">
  제주 여행<br>
  <a href="#book">예약</a>
</a>`,
    code: `<div class="card">
  <a href="#jeju">제주 여행</a><br>
  <a href="#book">예약</a>
</div>`,
    see: ['a', 'idea-nesting', 'why-link-spread', 'idea-buttons-vs-links', 'css:position'],
    kw: 'a안에a 링크중첩 카드링크 링크깨짐 버튼안에링크 카드전체클릭 안쪽링크 겹친링크',
  },
  {
    id: 'why-id-twice', name: '둘째를 눌렀는데 첫째가 켜져요', ko: '같은 id 를 두 번 씀', cat: 'why', lv: 2, kind: 'why',
    easy: '지도를 눌렀는데 우산이 켜지면 두 상자의 id 가 같은 거예요. label 은 그 이름을 가진 첫째 칸만 찾아가요. 둘째의 id 와 for 를 새 이름으로 바꿔요.',
    pro: 'id 는 한 페이지에 하나뿐이라고 약속한 이름이에요. 둘이어도 오류는 안 나고, 찾는 쪽이 앞의 것만 봐요. getElementById 는 첫째만 돌려주고 #item 링크도 첫째 자리로 가요. 그런데 CSS 의 #item 은 둘 다 꾸며서 눈으로는 멀쩡해 보여요. 목록을 되풀이해 만들 때는 item-1, item-2 처럼 번호를 붙이거나, label 로 칸을 감싸서 id 없이 이어요.',
    tips: ['겹쳤는지는 콘솔에서 세어 봐요. document.querySelectorAll("#item").length 가 2 이상이면 겹친 거예요.', '여럿에 똑같이 붙이고 싶은 이름이면 id 가 아니라 class 예요.'],
    bad: `<p>
  <input type="checkbox" id="item">
  <label for="item">우산</label>
</p>
<p>
  <input type="checkbox" id="item">
  <label for="item">지도</label>
</p>`,
    code: `<p>
  <input type="checkbox" id="item">
  <label for="item">우산</label>
</p>
<p>
  <input type="checkbox" id="item2">
  <label for="item2">지도</label>
</p>`,
    views: both((ok) => `<style>
p { position: relative; margin: 0; font-size: 26px; line-height: 48px; }
input { width: 25px; height: 25px; margin: 0 10px 0 0; vertical-align: -3px; accent-color: #3451c6; }
.cur { position: absolute; left: 74px; top: 24px; width: 28px; height: 40px; }
</style><p><input type="checkbox"${ok ? '' : ' checked'}>우산</p><p><input type="checkbox"${ok ? ' checked' : ''}>지도${CURSOR}</p>`),
    see: ['attr-id', 'vs-id-class', 'why-label-dead', 'attr-for', 'js:get-element-by-id'],
    kw: 'id중복 아이디중복 같은id 첫번째만됨 둘째안됨 체크박스잘못눌림 첫번째만선택 중복아이디',
  },
  {
    id: 'why-svg-cropped', name: '아이콘을 줄였더니 잘려요', ko: 'viewBox 가 없음', cat: 'why', lv: 2, kind: 'why',
    easy: '크기를 줄였는데 그림은 그대로이고 왼쪽 위만 보이면 viewBox 가 없는 거예요. 그림을 그린 크기를 viewBox="0 0 200 200" 으로 적으면 통째로 줄어들어요.',
    pro: 'width 와 height 는 들여다보는 창의 크기예요. viewBox 가 없으면 좌표 1 이 늘 1px 이라, 200 으로 그린 우산을 100 짜리 창으로 보게 돼요. viewBox 를 적으면 브라우저가 그 네모를 창에 맞춰 줄이거나 키워요. 그린 크기를 모르면 요소 창에서 svg 를 고르고 콘솔에 $0.getBBox() 를 쳐요. 도형이 차지한 자리가 x, y, 너비, 높이로 나와요.',
    tips: ['파일을 img 로 넣었을 때는 멀쩡했는데 태그로 옮겨 적으니 잘리기도 해요. img 는 파일에 적힌 width 와 height 를 viewBox 대신 써 줘요.', '가장자리만 살짝 잘리면 선의 굵기 때문이에요. 선은 좌표의 양옆으로 반씩 번지니 viewBox 를 그만큼 넓혀요.'],
    bad: `<svg width="100" height="100">
  <path d="M20 110a80 80 0 0 1 160 0z" fill="#3451c6"/>
  <path d="M100 110v50a15 15 0 0 0 30 0"
    fill="none" stroke="#b3400a" stroke-width="12"/>
</svg>`,
    code: `<svg width="100" height="100" viewBox="0 0 200 200">
  <path d="M20 110a80 80 0 0 1 160 0z" fill="#3451c6"/>
  <path d="M100 110v50a15 15 0 0 0 30 0"
    fill="none" stroke="#b3400a" stroke-width="12"/>
</svg>`,
    see: ['svg-viewbox', 'svg', 'svg-preserveaspectratio', 'svg-icon', 'why-svg-black'],
    kw: 'svg잘림 아이콘잘림 그림잘림 일부만보임 svg크기 크기안줄어듦 뷰박스 viewbox',
  },
  {
    id: 'why-svg-black', name: '선 그림이 까맣게 채워져요', ko: 'fill 을 안 적음', cat: 'why', lv: 2, kind: 'why',
    easy: 'SVG 도형의 안쪽은 색을 안 적으면 검은색으로 칠해져요. 선만 그린 그림도 그래요. fill="none" 을 적어 안쪽을 비워 둬요.',
    pro: '끝이 열린 선에도 안쪽이 있어요. 칠할 때만 처음과 끝을 곧은 선으로 이었다고 치고 그 안을 채워요. 도형이 여럿이면 바깥 svg 에 fill="none" 을 한 번만 적어요. 안의 도형이 모두 물려받고, 칠하고 싶은 도형에만 색을 따로 적으면 돼요.',
    tips: ['fill="none" 을 적었는데도 까맣다면 CSS 를 봐요. 그 도형에 fill 을 준 규칙이 있으면 속성은 져요.', '이번에는 아무것도 안 보인다면 stroke 가 빠진 거예요. 선의 색은 적지 않으면 none 이라 그려지지 않아요.'],
    bad: `<svg viewBox="0 0 120 80" width="120">
  <path d="M5 70L35 20l20 30 20-35 40 55"
    stroke="#3451c6" stroke-width="6"/>
</svg>
<p>한라산 등산길</p>`,
    code: `<svg viewBox="0 0 120 80" width="120">
  <path d="M5 70L35 20l20 30 20-35 40 55"
    stroke="#3451c6" stroke-width="6" fill="none"/>
</svg>
<p>한라산 등산길</p>`,
    see: ['svg-presentation-attr', 'css:fill', 'css:stroke', 'svg-polyline', 'why-svg-cropped'],
    kw: 'svg가까맣게나와요 svg까만색 svg검정 아이콘까맣게 아이콘검은색 속이채워짐 선만그리기 테두리만 색안먹힘',
  },
  {
    id: 'why-tab-order', name: 'Tab 을 누르면 엉뚱한 칸으로 가요', ko: 'tabindex 가 1 이상', cat: 'why', lv: 2, kind: 'why',
    easy: 'Tab 을 눌렀는데 맨 끝의 날짜 칸부터 간다면 거기에 tabindex="1" 이 적혀 있는 거예요. 그 속성을 지우면 HTML 에 적은 차례대로 가요.',
    pro: '1 이상을 적은 칸은 페이지의 다른 칸과 링크를 모두 제치고 먼저 들러요. 하나만 적어도 머리글의 메뉴까지 그 뒤로 밀리니, 번호로 맞추려면 페이지 전체에 매겨야 해요. 차례를 바꾸고 싶으면 HTML 에서 자리를 옮겨요. tabindex 는 0 과 -1 만 써요. 0 은 원래 들르지 않는 요소를 제 차례에 끼우고, -1 은 Tab 이 건너뛰게 해요.',
    tips: ['tabindex 가 없는데도 뒤죽박죽이면 CSS 의 order 나 row-reverse 때문이에요. 보이는 자리만 옮겨지고 Tab 은 HTML 의 차례를 따라요.', '지금 어느 칸에 있는지 안 보이면 콘솔에 document.activeElement 를 쳐요. 초점이 있는 요소가 나와요.'],
    bad: `<form>
  <label>이름 <input name="name"></label>
  <label>도시 <input name="city"></label>
  <label>날짜 <input name="day" tabindex="1"></label>
</form>`,
    code: `<form>
  <label>이름 <input name="name"></label>
  <label>도시 <input name="city"></label>
  <label>날짜 <input name="day"></label>
</form>`,
    views: both((ok) => `<style>
div { position: relative; box-sizing: border-box; width: 140px; height: 36px; margin: 3px 3px 10px; padding-left: 50px; border: 2px solid #8a90a2; border-radius: 8px; font-size: 22px; line-height: 32px; }
b { position: absolute; left: 7px; top: 2px; width: 28px; border-radius: 50%; background: #dbe1ff; line-height: 28px; text-align: center; }
.on { border-color: #3451c6; box-shadow: 0 0 0 3px #3451c6; }
.on b { background: #3451c6; color: #fff; }
</style>${['이름', '도시', '날짜'].map((t, i) => { const n = ok ? i + 1 : [2, 3, 1][i]; return `<div${n === 1 ? ' class="on"' : ''}><b>${n}</b>${t}</div>` }).join('')}`),
    see: ['attr-tabindex', 'idea-focus-order', 'css:order', 'js:active-element', 'idea-a11y'],
    kw: '탭순서 탭키 초점순서 포커스순서 순서꼬임 탭이동 키보드이동 칸건너뜀',
  },
  {
    id: 'why-dialog-behind', name: '창을 띄웠는데 뒤가 눌려요', ko: 'open 속성으로 엶', cat: 'why', lv: 3, kind: 'why',
    easy: 'open 은 창을 보이게만 하고 뒤를 막지는 않아요. showModal() 로 열면 뒤가 어두워지고, 창을 닫을 때까지 뒤의 단추가 눌리지 않아요.',
    pro: 'showModal() 은 창을 맨 위층에 올리고, 뒤쪽은 누르지도 Tab 으로 들르지도 못하게 해요. Esc 로 닫히고, 뒤를 덮은 막은 CSS 의 ::backdrop 으로 꾸며요. show() 로 열면 open 을 켠 것과 같아서 뒤가 막히지 않아요. 자바스크립트 없이 열려면 단추에 commandfor="ask" 와 command="show-modal" 을 적어요. 2025년 12월부터 크롬, 사파리, 파이어폭스에서 모두 돼요.',
    tips: ['showModal() 에서 오류가 나면 dialog 태그에 open 이 적혀 있는지 봐요. 이미 열린 창은 뒤를 막는 창으로 바꿀 수 없어요.', 'div 로 만든 창이면 뒤쪽을 감싼 요소에 inert 를 붙여요. 어두운 막으로 덮기만 하면 Tab 으로는 여전히 뒤로 가요.'],
    bad: `<button id="go">여행 지우기</button>
<dialog id="ask" aria-label="여행 지우기">
  <p>정말 지울까요?</p>
  <form method="dialog"><button>네</button></form>
</dialog>

<script>
  const ask = document.querySelector('#ask');
  document.querySelector('#go').onclick = () => {
    ask.open = true;
  };
</script>`,
    code: `<button id="go">여행 지우기</button>
<dialog id="ask" aria-label="여행 지우기">
  <p>정말 지울까요?</p>
  <form method="dialog"><button>네</button></form>
</dialog>

<script>
  const ask = document.querySelector('#ask');
  document.querySelector('#go').onclick = () => {
    ask.showModal();
  };
</script>`,
    views: both((ok) => `<style>
.page { position: relative; box-sizing: border-box; width: 150px; height: 132px; padding: 8px; border-radius: 9px; background: #dbe1ff; overflow: hidden; }
.go { width: 104px; border-radius: 8px; background: ${ok ? '#3451c6' : '#b3400a'}; color: #fff; font-size: 22px; font-weight: 700; line-height: 40px; text-align: center; }
.dim { position: absolute; inset: 0; background: rgb(0 0 0 / 0.68); }
.ask { position: absolute; inset: 66px 10px auto; border: 2px solid #15181d; border-radius: 9px; background: #fff; font-size: 22px; line-height: 50px; text-align: center; }
.cur { position: absolute; left: 88px; top: 24px; }
</style><div class="page"><div class="go">지우기</div>${ok ? '<div class="dim"></div>' : ''}<div class="ask">지울까요?</div>${CURSOR}</div>`),
    see: ['dialog', 'js:dialog-show-modal', 'attr-command', 'css:backdrop', 'attr-inert', 'vs-dialog-popover'],
    kw: '모달 팝업 뒤클릭 배경클릭 뒤가눌림 배경안막힘 안어두워짐 다이얼로그',
  },
  {
    id: 'why-favicon', name: '탭 아이콘이 안 바뀌어요', ko: '브라우저가 옛것을 기억함', cat: 'why', lv: 2, kind: 'why', nosee: true,
    easy: '파일을 새 그림으로 덮어썼는데 탭에는 옛 그림이 남는 것은 브라우저가 전에 받은 것을 기억해서예요. 주소 끝에 ?v=2 를 붙이면 처음 보는 파일로 알고 새로 받아요.',
    pro: '탭 아이콘은 다른 그림보다 오래 담아 두는 편이라 새로 고침으로는 잘 안 바뀌어요. ?v=2 는 파일을 고르는 데 쓰이지 않는 꼬리표예요. 서버는 같은 파일을 내주고, 브라우저만 다른 주소로 여겨요. 다음에 또 바꾸면 3 으로 올려요. link 를 페이지마다 적어 두었다면 모든 페이지에서 바꿔야 해요.',
    tips: ['아이콘의 주소를 주소창에 바로 치고 새로 고침해 봐요. 그래도 옛 그림이면 브라우저 탓이 아니라 새 파일이 서버에 안 올라간 거예요.', '옛것도 새것도 안 뜨면 link 를 봐요. head 안에 있는지, rel="icon" 과 파일 주소가 맞는지 차례로 살펴요.'],
    bad: `<head>
  <title>제주 날씨</title>
  <link rel="icon" href="weather.svg">
</head>
<body>
  <h3>제주 날씨</h3>
</body>`,
    code: `<head>
  <title>제주 날씨</title>
  <link rel="icon" href="weather.svg?v=2">
</head>
<body>
  <h3>제주 날씨</h3>
</body>`,
    views: both((ok) => `<style>
.win { width: 150px; border: 2px solid #c9d0e6; border-radius: 11px; background: #c9d0e6; overflow: hidden; }
.tab { display: flex; box-sizing: border-box; align-items: center; gap: 8px; width: 126px; height: 58px; padding: 0 10px; border-radius: 10px 10px 0 0; background: #fff; font-size: 24px; font-weight: 700; translate: 8px 8px; }
.tab svg { flex: none; width: 40px; height: 40px; }
.page { margin-top: 8px; border-top: 2px solid #c9d0e6; background: #fff; color: ${ok ? '#4f7a5a' : '#b3400a'}; font-size: 23px; line-height: 52px; text-align: center; }
</style><div class="win"><div class="tab"><svg viewBox="0 0 24 24">${ok
      ? '<circle cx="12" cy="12" r="6" fill="#f0a500"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2" stroke="#f0a500" stroke-width="2.4"/>'
      : '<path d="M1 13a11 11 0 0 1 22 0z" fill="#3451c6"/><path d="M12 13v7a2 2 0 0 0 4 0" fill="none" stroke="#3451c6" stroke-width="2.4"/>'}</svg>제주</div><div class="page">${ok ? '새 그림' : '옛 그림'}</div></div>`),
    see: ['link-icon', 'link-icon-svg', 'link-apple-touch-icon', 'js:idea-http-cache', 'why-og-old'],
    kw: '파비콘안바뀜 파비콘 favicon 탭그림 아이콘안바뀜 캐시 옛날아이콘 아이콘그대로 favicon.ico404',
  },
  {
    id: 'why-og-old', name: '링크 미리보기가 옛 그림이에요', ko: '메신저가 기억해 둠', cat: 'why', lv: 2, kind: 'why', nosee: true,
    easy: '새 그림으로 바꿨는데 링크를 붙이면 옛 그림이 뜨는 것은 메신저가 전에 읽은 것을 다시 써서예요. 그림을 새 이름으로 올리고, 붙이는 주소 끝에 ?v=2 를 더해요.',
    pro: '메신저는 한 번 읽은 페이지의 제목과 그림을 주소로 기억해요. 얼마 동안 기억하는지는 메신저마다 달라요. 붙이는 주소가 달라지면 페이지를 다시 읽고, 그림의 이름이 달라지면 그림도 다시 받아요. 기억해 둔 것을 지우는 화면을 개발자 사이트에 둔 메신저도 있어요. 거기에 페이지 주소를 넣으면 ?v=2 없이도 새로 읽어요.',
    tips: ['이미 보낸 대화 속의 미리보기는 대개 그대로 남아요. 고친 다음 새로 보내서 확인해요.', '새 그림마저 안 뜨면 페이지 소스 보기에서 og:image 를 찾아요. https:// 부터 다 적어야 하고, 자바스크립트로 나중에 넣은 것은 못 읽는 곳이 많아요.'],
    bad: `<head>
  <title>제주 여행</title>
  <meta property="og:title" content="제주 여행">
  <meta property="og:image" content="https://example.com/trip.jpg">
</head>
<body>
  <h3>제주 여행</h3>
</body>`,
    code: `<head>
  <title>제주 여행</title>
  <meta property="og:title" content="제주 여행">
  <meta property="og:image" content="https://example.com/trip-2.jpg">
</head>
<body>
  <h3>제주 여행</h3>
</body>`,
    views: both((ok) => `<style>
div { width: 150px; border-radius: 14px 14px 14px 3px; background: #e3e6ee; overflow: hidden; }
svg { display: block; width: 150px; height: 84px; }
p { margin: 0; padding: 0 12px; font-size: 23px; font-weight: 700; line-height: 46px; }
</style><div><svg viewBox="0 0 150 84"><path d="M0 0h150v84H0z" fill="${ok ? '#bfd7ff' : '#1f2a5c'}"/><path d="M0 84l40-34 26 22 30-26 54 38z" fill="${ok ? '#4f7a5a' : '#0f1738'}"/><text x="75" y="42" text-anchor="middle" font-size="38" font-weight="800" fill="${ok ? '#15181d' : '#fff'}">${ok ? 2026 : 2025}</text></svg><p>제주 여행</p></div>`),
    see: ['meta-og-image', 'meta-og', 'meta-og-url', 'js:idea-http-cache', 'why-favicon'],
    kw: '미리보기안바뀜 공유이미지 카톡미리보기 썸네일안바뀜 옛날썸네일 og이미지 오픈그래프 캐시',
  },
] satisfies HtmlEntry[]

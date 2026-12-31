// 요소별 속성 (표 · 그림 · 창 · 미디어 · 문서): 정해진 태그에서만 뜻이 있어요
import type { HtmlEntry } from '../../types'
import { PIC } from '../stage'

export default [
  {
    id: 'attr-headers', name: 'headers', ko: '이어진 머리 칸', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'td 나 th 태그에 그 칸을 설명하는 머리 칸(th)의 id 를 적어요. 머리 칸이 여러 겹인 복잡한 표를 화면 낭독기가 바르게 읽게 해요.',
    pro: 'td 와 th 에 적고, 같은 표에 있는 th 의 id 를 빈칸으로 나눠 적어요. 화면에는 아무것도 바뀌지 않아요. headers 가 있으면 브라우저가 줄과 칸으로 짐작하던 머리 칸 대신 적은 것을 써요. 그래서 위의 묶음 머리 칸까지 함께 적어요. 머리 칸이 두 겹 이상이거나 칸을 합쳐서 줄과 칸으로 짐작하기 어려운 표에 써요. 화면 낭독기마다 읽어 주는 정도가 달라요.',
    tips: ['headers 에는 머리 칸의 글이 아니라 id 를 적어요.', '머리 칸이 한 줄, 한 칸뿐인 단순한 표는 th 의 scope 로 충분해요.', '한 페이지에 표가 여럿이면 id 가 겹치지 않게 표마다 앞말을 붙여요.'],
    code: `<table>
  <tr>
    <th rowspan="2">도시</th>
    <th id="am" colspan="2">오전</th>
  </tr>
  <tr>
    <th id="sky">날씨</th>
    <th id="temp">기온</th>
  </tr>
  <tr>
    <th id="jeju">제주</th>
    <td headers="jeju am sky">비</td>
    <td headers="jeju am temp">15도</td>
  </tr>
</table>`,
    css: `table { border-collapse: collapse; }
th, td {
  padding: 4px 10px;
  border: 1px solid #c9ced8;
}
th { background: #eef1f6; }`,
    attrs: [['th 의 id 들', '이 칸을 설명하는 머리 칸의 id (빈칸으로 나눠요)', 'jeju am sky']],
    mdn: 'Web/HTML/Element/td#headers',
    see: ['td', 'th', 'attr-scope', 'attr-colspan', 'table', 'idea-a11y'],
    kw: '헤더스 표 머리글 연결 복잡한 표 접근성 스크린 리더 표 읽기 셀 연결 td headers th id',
  },
  {
    id: 'attr-decoding', name: 'decoding', ko: '그림을 푸는 때', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'img 태그에서, 받은 그림 파일을 화면에 그릴 수 있게 푸는(디코딩) 일을 언제 할지 브라우저에 귀띔해요. 보통은 적지 않아도 돼요.',
    pro: '값은 sync, async, auto(초깃값) 예요. sync 는 그림을 다 풀 때까지 기다렸다가 주변 글과 함께 한 번에 그려요. async 는 글을 먼저 그리고 그림은 다 풀리면 그려요. auto 는 브라우저가 골라요. 귀띔일 뿐이라 브라우저가 따르지 않을 수도 있어요. JS 의 img.decode() 는 그림이 다 풀리면 끝나는 Promise 를 돌려줘서, 그림을 화면에 넣기 전에 기다릴 수 있어요.',
    tips: ['대부분은 적지 않아도 돼요. 큰 그림이 많아 화면이 버벅일 때 async 를 시험해 봐요.', '첫 화면의 큰 그림에 async 를 적으면 글보다 늦게 떠서 깜빡여 보일 수 있어요.', 'loading 은 받는 때를, decoding 은 받은 뒤 푸는 때를 정해요.'],
    code: `<img src="mountain.svg" alt="해가 뜬 산" width="160" height="100"
  decoding="async">
<img src="night.svg" alt="달이 뜬 밤의 산" width="100" height="140"
  decoding="sync">
<p>async 는 글을 먼저 그리고, sync 는 그림과 함께 그려요.</p>`,
    attrs: [['async', '글을 먼저 그리고 그림은 풀리면 그려요'], ['sync', '그림이 다 풀릴 때까지 기다렸다 함께 그려요'], ['auto', '브라우저가 골라요 (초깃값)']],
    mdn: 'Web/HTML/Element/img#decoding',
    see: ['img', 'attr-loading', 'attr-fetchpriority', 'attr-width-height', 'attr-src'],
    kw: '디코딩 이미지 디코딩 비동기 디코딩 그림 그리기 decode 렌더링 버벅임 성능',
  },
  {
    id: 'attr-fetchpriority', name: 'fetchpriority', ko: '받는 차례 귀띔', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'img, link, script 태그에서 이 파일을 다른 파일보다 먼저 받을지 나중에 받을지 브라우저에 귀띔해요. 첫 화면의 큰 그림을 빨리 띄울 때 써요.',
    pro: '값은 high, low, auto(초깃값) 예요. 브라우저는 파일의 종류와 자리로 받는 차례를 정하는데, 이 값은 같은 종류 사이에서 차례를 올리거나 내려요. 첫 화면에서 가장 큰 그림(LCP)에 high 를 적으면 더 빨리 떠요. 넘기는 그림판의 숨은 그림처럼 급하지 않은 것은 low 로 내려요. 귀띔일 뿐이라 정확한 차례는 브라우저가 정해요. JS 의 fetch() 에서는 priority 옵션이 같은 일을 해요.',
    tips: ['high 를 여기저기 적으면 모두 같아져서 쓸모가 없어요. 정말 급한 한두 개에만 적어요.', 'loading="lazy" 와 high 를 함께 적지 않아요. 늦게 받으라는 말과 서로 부딪혀요.', 'CSS 의 배경 그림을 빨리 받으려면 link rel="preload" 에 fetchpriority="high" 를 함께 적어요.'],
    code: `<img src="mountain.svg" alt="해가 뜬 산" width="160" height="100"
  fetchpriority="high">
<img src="night.svg" alt="달이 뜬 밤의 산" width="100" height="140"
  fetchpriority="low" loading="lazy">
<link rel="preload" href="weather.svg" as="image" fetchpriority="high">
<p>첫 화면의 큰 그림은 high, 급하지 않은 그림은 low 로 귀띔해요.</p>`,
    attrs: [['high', '같은 종류의 파일보다 먼저 받아요'], ['low', '같은 종류의 파일보다 나중에 받아요'], ['auto', '브라우저가 정해요 (초깃값)']],
    mdn: 'Web/HTML/Element/img#fetchpriority',
    see: ['img', 'attr-loading', 'link-preload', 'attr-decoding', 'script', 'js:fetch-options'],
    kw: '페치 프라이어리티 우선순위 로딩 우선순위 LCP 첫 화면 그림 빨리 이미지 속도 성능 preload 우선',
    since: 2024,
  },
  {
    id: 'attr-crossorigin', name: 'crossorigin', ko: '다른 출처로 받는 방식', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'img, script, link, audio, video 태그에서 다른 출처(다른 사이트)의 파일을 받을 때, 그 서버에 허락(CORS)을 구하며 받을지 정해요. 받은 그림을 canvas 로 다루거나 글꼴을 받을 때 필요해요.',
    pro: '속성이 없으면 허락을 구하지 않고 받아요. 그래서 그림은 보이지만 canvas 에 그린 뒤 픽셀을 읽을 수 없고, 스크립트 오류는 "Script error." 로만 보여요. anonymous 는 다른 출처에 쿠키 같은 자격 증명 없이 허락을 구하고, use-credentials 는 자격 증명까지 함께 보내요. 값 없이 적거나 모르는 값이면 anonymous 예요. 허락을 구했는데 서버가 Access-Control-Allow-Origin 머리말로 허락하지 않으면 파일을 아예 쓰지 않아요.',
    tips: ['link rel="preload" 로 글꼴을 미리 받을 때는 crossorigin 을 꼭 적어요. 빼면 같은 글꼴을 두 번 받아요.', 'crossorigin 을 적은 뒤 그림이 안 뜨면 그 서버가 CORS 를 허락하는지 먼저 봐요.', '다른 출처의 파일에 integrity 를 적을 때는 crossorigin 도 함께 적어요.'],
    code: `<img src="mountain.svg" alt="해가 뜬 산" width="160" height="100"
  crossorigin="anonymous">
<script src="weather.js" crossorigin="anonymous"></script>
<link rel="preload" href="travel.woff2" as="font" type="font/woff2"
  crossorigin>
<p>다른 출처에서 받는다면 그 서버가 CORS 로 허락해야 써요.</p>`,
    view: `<img src="${PIC}" alt="해가 뜬 산" width="160" height="100" crossorigin="anonymous">
<script src="weather.js" crossorigin="anonymous"></script>
<link rel="preload" href="travel.woff2" as="font" type="font/woff2" crossorigin>
<p>다른 출처에서 받는다면 그 서버가 CORS 로 허락해야 써요.</p>`,
    attrs: [['anonymous', '다른 출처에는 쿠키 없이 허락을 구해요 (값 없이 적어도 같아요)'], ['use-credentials', '쿠키 같은 자격 증명까지 보내며 허락을 구해요'], ['속성 없음', '허락을 구하지 않고 받아요 (canvas 로 픽셀을 못 읽어요)']],
    see: ['attr-integrity', 'img', 'script', 'link-preload', 'js:canvas-2d', 'js:fetch-options'],
    kw: '크로스오리진 CORS 교차 출처 다른 도메인 이미지 캔버스 오염 tainted canvas 글꼴 preload Script error anonymous',
    mdn: 'Web/HTML/Attributes/crossorigin',
  },
  {
    id: 'attr-integrity', name: 'integrity', ko: '파일 지문 확인', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'script 와 link 태그에 받을 파일의 지문(해시)을 적어요. 받은 파일의 지문이 다르면 브라우저가 쓰지 않아서, 남의 서버에 둔 파일이 몰래 바뀌어도 안전해요.',
    pro: '값은 sha256-, sha384-, sha512- 뒤에 파일 내용의 해시를 base64 로 적은 것이에요. 빈칸으로 나눠 여럿을 적으면 가장 강한 방식의 값 가운데 하나만 맞아도 돼요. 맞지 않으면 스크립트는 돌지 않고 CSS 는 쓰이지 않아요. 다른 출처의 파일은 CORS 로 받아야 지문을 볼 수 있어서 crossorigin 을 함께 적어요. script, 그리고 rel 이 stylesheet, preload, modulepreload 인 link 에 써요.',
    tips: ['파일을 고치면 지문도 다시 만들어 적어요. 안 그러면 그 파일을 쓰지 않아요.', '지문은 openssl dgst -sha384 -binary 파일 | openssl base64 -A 로 만들 수 있어요.', '주로 CDN 처럼 남의 서버에서 받는 파일에 적어요.'],
    code: `<link rel="stylesheet" href="style.css"
  integrity="sha256-ne2bEh4SLScuE0ehnrBhlBNX6Q46SnRO5+KrjO0Qjco="
  crossorigin="anonymous">
<p class="file">지문이 맞으면 이 글이 파랗고 굵어요.</p>
<p>integrity 의 글자를 하나만 고쳐 보세요. 파일이 막혀서 검은 글이 돼요.</p>`,
    view: `<link rel="stylesheet" href="style.css">
<p style="color: #3451c6; font-weight: 700">지문이 맞으면 파란 글</p>
<p>지문이 다르면 검은 글</p>`,
    attrs: [['sha256-해시', 'SHA-256 으로 만든 지문'], ['sha384-해시', 'SHA-384 로 만든 지문 (CDN 에서 흔히 써요)'], ['sha512-해시', 'SHA-512 로 만든 지문'], ['값 여럿', '빈칸으로 나눠요. 가장 강한 방식의 값 가운데 하나만 맞으면 돼요']],
    see: ['attr-crossorigin', 'script', 'link', 'attr-referrerpolicy', 'js:crypto-subtle', 'attr-nonce'],
    kw: '인테그리티 무결성 SRI 하위 리소스 무결성 해시 CDN 보안 지문 sha384 sha256 파일 변조',
    mdn: 'Web/Security/Subresource_Integrity',
  },
  {
    id: 'attr-referrerpolicy', name: 'referrerpolicy', ko: '어디서 왔는지 알리기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'a, img, iframe, script, link 태그에서 그 주소로 가거나 파일을 받을 때, 지금 페이지의 주소(리퍼러)를 얼마나 알려 줄지 정해요.',
    pro: '안 적으면 문서의 정책을 따르고, 그것도 없으면 strict-origin-when-cross-origin 이에요. 이 값은 같은 출처에는 전체 주소를, 다른 출처에는 출처(https 와 도메인)만 보내고, https 에서 http 로 갈 때는 보내지 않아요. no-referrer 는 늘 보내지 않고, origin 은 늘 출처만, same-origin 은 같은 출처에만 전체 주소를 보내요. 주소의 # 뒤는 어떤 값이든 보내지 않아요. 문서 전체의 정책은 meta name="referrer" 나 Referrer-Policy 머리말로 정해요.',
    tips: ['unsafe-url 은 https 페이지의 주소까지 http 로 흘려 보내서 쓰지 않는 게 좋아요.', 'a 의 rel="noreferrer" 는 리퍼러를 보내지 않고, 새 창이 이 페이지를 건드리지 못하게도 해요.', '받는 쪽 페이지는 JS 의 document.referrer 로 보낸 주소를 읽어요.'],
    code: `<p><a href="/trips/jeju.html">제주 여행 (초깃값)</a></p>
<p>
  <a href="/trips/busan.html" referrerpolicy="no-referrer">
    부산 여행 (어디서 왔는지 알리지 않아요)
  </a>
</p>
<img src="mountain.svg" alt="해가 뜬 산" width="160" height="100"
  referrerpolicy="origin">`,
    attrs: [['strict-origin-when-cross-origin', '같은 출처에는 전체 주소, 다른 출처에는 출처만 (초깃값)'], ['no-referrer', '보내지 않아요'], ['origin', '늘 출처만 보내요'], ['same-origin', '같은 출처에만 전체 주소를 보내요'], ['strict-origin', '출처만 보내고, https 에서 http 로 갈 때는 보내지 않아요'], ['unsafe-url', '늘 전체 주소를 보내요 (쓰지 않는 게 좋아요)']],
    see: ['attr-rel', 'a', 'img', 'iframe', 'meta', 'js:fetch-options'],
    kw: '리퍼러 폴리시 리퍼러 정책 referer 유입 경로 출처 숨기기 noreferrer 개인정보 보호 링크 정보',
    mdn: 'Web/HTTP/Headers/Referrer-Policy',
  },
  {
    id: 'attr-sandbox', name: 'sandbox', ko: '페이지 속 창 가두기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'iframe 태그에 적어서, 안에 띄운 페이지가 할 수 있는 일을 막아요. 값 없이 적으면 거의 모두 막고, allow- 로 시작하는 값으로 하나씩 풀어 줘요.',
    pro: '값 없이 적으면 스크립트, 폼 보내기, 새 창, alert 같은 창, 바깥 페이지 옮기기를 모두 막아요. 안의 페이지를 다른 출처로 다뤄서 쿠키와 저장소도 쓸 수 없어요. allow-scripts, allow-forms 처럼 풀 것을 빈칸으로 나눠 적어요. allow-scripts 와 allow-same-origin 을 함께 주면 같은 출처의 페이지는 sandbox 를 스스로 풀 수 있어서, 둘을 함께 주지 않아요. 값을 바꾸면 다음에 페이지를 열 때부터 적용돼요.',
    tips: ['사용자가 쓴 HTML 처럼 믿을 수 없는 내용을 띄울 때는 sandbox 를 꼭 적어요.', 'alert() 를 쓰게 하려면 allow-modals, 새 창을 열게 하려면 allow-popups 를 더해요.', '서버에서 Content-Security-Policy: sandbox 머리말로도 같은 일을 해요.'],
    code: `<iframe title="막은 창" sandbox width="240" height="60"
  srcdoc="<p id='o'>막혔어요</p><script>o.textContent='돌았어요'</script>">
</iframe>
<iframe title="스크립트만 푼 창" sandbox="allow-scripts" width="240" height="60"
  srcdoc="<p id='o'>막혔어요</p><script>o.textContent='돌았어요'</script>">
</iframe>`,
    // 카드 그림에서는 스크립트가 돌지 않아서, 돌고 난 모습을 적어 둬요
    view: `<iframe title="막은 창" sandbox width="240" height="60" srcdoc="<p>막혔어요</p>"></iframe>
<iframe title="스크립트만 푼 창" sandbox width="240" height="60" srcdoc="<p>돌았어요</p>"></iframe>`,
    attrs: [['sandbox', '값 없이 적으면 거의 모두 막아요'], ['allow-scripts', '스크립트를 돌게 해요'], ['allow-forms', '폼을 보낼 수 있게 해요'], ['allow-popups', '새 창을 열 수 있게 해요'], ['allow-modals', 'alert() 같은 창을 띄울 수 있게 해요'], ['allow-same-origin', '원래 출처로 다뤄요 (쿠키와 저장소를 써요)']],
    mdn: 'Web/HTML/Element/iframe#sandbox',
    see: ['iframe', 'attr-srcdoc', 'attr-allow', 'attr-crossorigin', 'js:post-message', 'idea-iframe-safety', 'attr-credentialless'],
    kw: '샌드박스 아이프레임 보안 격리 iframe 제한 allow-scripts allow-same-origin 남의 HTML 안전하게 띄우기 임베드 보안',
  },
  {
    id: 'attr-allow', name: 'allow', ko: '창에 줄 기능 허락', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'iframe 태그에 적어서, 안에 띄운 페이지가 카메라, 위치, 전체 화면 같은 기능을 쓸 수 있게 허락해요. 다른 출처의 페이지는 허락이 없으면 이런 기능을 못 써요.',
    pro: '기능 이름 뒤에 허락할 출처를 적고, 기능이 여럿이면 쌍반점(;)으로 나눠요. 출처를 안 적으면 iframe 의 src 출처만 허락해요. * 는 모든 출처, \'self\' 는 이 페이지와 같은 출처예요. 카메라 같은 강한 기능은 다른 출처의 iframe 에서 처음부터 막혀 있고, 허락해도 사용자에게 다시 물어요. 바깥 페이지가 못 쓰는 기능은 안쪽에 넘겨줄 수도 없어요.',
    tips: ['allowfullscreen 은 allow="fullscreen *" 과 같아요. 새로 쓸 때는 allow 를 써요.', '기능은 쉼표가 아니라 쌍반점(;)으로 나눠요.', '영상 서비스의 퍼가기 코드에 붙은 allow 는 필요한 기능만 남기고 지워요.'],
    code: `<iframe title="날씨 영상" width="240" height="60"
  allow="fullscreen; autoplay; picture-in-picture"
  srcdoc="<p>전체 화면과 자동 재생을 허락받은 창이에요.</p>">
</iframe>
<iframe title="내 위치 날씨" width="240" height="60"
  allow="geolocation"
  srcdoc="<p>위치를 물어볼 수 있는 창이에요.</p>">
</iframe>`,
    attrs: [['기능 이름', 'src 의 출처에 허락해요', 'fullscreen'], ['기능 이름 *', '모든 출처에 허락해요', 'geolocation *'], ['기능 이름 \'self\'', '이 페이지와 같은 출처에만 허락해요', 'camera \'self\''], ['기능; 기능', '쌍반점으로 여럿을 이어요', 'camera; microphone']],
    see: ['iframe', 'attr-sandbox', 'attr-srcdoc', 'js:get-user-media', 'js:geolocation', 'js:fullscreen', 'js:header-permissions-policy'],
    kw: '얼로우 권한 정책 Permissions Policy 기능 정책 iframe 카메라 허용 전체 화면 허용 위치 허용 자동 재생 허용 allowfullscreen',
    mdn: 'Web/HTTP/Guides/Permissions_Policy#embedded_frame_syntax',
  },
  {
    id: 'attr-srcdoc', name: 'srcdoc', ko: '창에 바로 쓰는 HTML', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'iframe 태그에 띄울 페이지를 주소 대신 HTML 글로 바로 적어요. 따로 파일을 만들지 않고 작은 페이지를 띄울 때 써요.',
    pro: '값은 HTML 문서 전체이고, 창의 주소는 about:srcdoc 이 돼요. 짧은 주소는 바깥 페이지의 주소를 기준으로 풀어요. src 와 함께 적으면 srcdoc 이 이겨요. sandbox 가 없으면 바깥 페이지와 같은 출처로 다뤄서 안의 스크립트가 바깥 페이지를 건드릴 수 있어요. 그래서 믿을 수 없는 내용에는 sandbox 를 꼭 함께 적어요. 속성 값 안의 " 는 &quot; 로, & 는 &amp; 로 적어요.',
    tips: ['값 안에서 작은따옴표를 쓰면 &quot; 를 덜 써도 돼요.', 'JS 로 iframe.srcdoc 을 바꾸면 창의 페이지를 새로 그려요.', 'srcdoc 속성을 지우면 그때부터 src 의 주소를 띄워요.'],
    code: `<iframe title="오늘의 날씨" width="240" height="60"
  srcdoc="<style>p { color: #3451c6; }</style><p>서울은 맑고 18도예요.</p>">
</iframe>
<iframe title="srcdoc 이 이겨요" src="mountain.svg" width="240" height="60"
  srcdoc="<p>src 가 있어도 이 글이 보여요.</p>">
</iframe>`,
    attrs: [['HTML 글', '창에 띄울 문서 전체', '<p>맑아요</p>']],
    mdn: 'Web/HTML/Element/iframe#srcdoc',
    see: ['iframe', 'attr-sandbox', 'attr-src', 'attr-allow', 'idea-entity'],
    kw: '소스독 srcdoc iframe 에 html 직접 넣기 인라인 iframe 미리보기 창 about:srcdoc 코드 미리보기',
  },
  {
    id: 'attr-playsinline', name: 'playsinline', ko: '제자리에서 재생', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'video 태그에 적어서, 아이폰에서 영상을 재생할 때 전체 화면으로 바뀌지 않고 페이지 안 제자리에서 재생하게 해요.',
    pro: '불리언 속성이고 video 에만 뜻이 있어요. 아이폰의 브라우저는 이 속성이 없으면 재생할 때 영상을 전체 화면으로 키우기도 해요. 배경으로 까는 영상은 autoplay, muted 와 함께 꼭 적어요. 아이패드, 안드로이드, PC 에서는 원래 제자리에서 재생해서 달라지는 것이 없어요. 적어도 사용자는 컨트롤의 단추로 전체 화면을 볼 수 있어요. JS 에서는 video.playsInline 으로 읽고 바꾸는데, 파이어폭스에는 이 속성이 없어요.',
    tips: ['아이폰에서 꼭 시험해 봐요. PC 의 브라우저로는 차이가 보이지 않아요.', 'playsinline 은 전체 화면을 막는 속성이 아니에요. 재생할 때 저절로 커지지 않게만 해요.', '옛 코드의 webkit-playsinline 은 이제 적지 않아도 돼요.'],
    code: `<video width="200" height="125" controls playsinline poster="mountain.svg">
  <source src="jeju.webm" type="video/webm">
  <source src="jeju.mp4" type="video/mp4">
  영상을 재생할 수 없는 브라우저예요.
</video>
<p>아이폰에서도 전체 화면으로 바뀌지 않고 이 자리에서 재생돼요.</p>`,
    attrs: [['playsinline', '값 없이 적어요. 페이지 안 제자리에서 재생해요']],
    mdn: 'Web/HTML/Element/video#playsinline',
    see: ['video', 'attr-autoplay', 'attr-controls', 'attr-poster', 'js:fullscreen'],
    kw: '플레이즈인라인 아이폰 영상 전체화면 iOS 인라인 재생 배경 영상 자동재생 아이폰 video playsinline',
  },
  {
    id: 'attr-preload', name: 'preload', ko: '미리 받아 둘 만큼', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'video, audio 태그에서 재생을 누르기 전에 파일을 얼마나 미리 받아 둘지 브라우저에 귀띔해요.',
    pro: '값은 none, metadata, auto 예요. none 은 누를 때까지 받지 않고, metadata 는 길이와 크기 같은 앞부분만, auto 는 필요하면 파일 전체까지 받아도 된다는 뜻이에요. 값 없이 적으면 auto 이고, 속성이 없으면 브라우저가 정하는데 표준은 metadata 를 권해요. 귀띔이라서 휴대폰은 데이터를 아끼려고 auto 를 따르지 않기도 해요. autoplay 가 있으면 재생해야 하니 preload 보다 autoplay 가 먼저예요.',
    tips: ['영상이 많은 페이지는 none 과 poster 를 함께 적어 처음 열 때 받는 양을 줄여요.', 'link 의 rel="preload" 와는 다른 것이에요. 이 속성은 video, audio 에만 써요.', 'none 이면 누르기 전에는 길이를 몰라서 재생 시간이 비어 보여요.'],
    code: `<p>누를 때 받아요 (none)</p>
<audio controls preload="none" src="beep.wav"></audio>
<p>길이만 먼저 받아요 (metadata)</p>
<audio controls preload="metadata" src="beep.wav"></audio>`,
    attrs: [['none', '누를 때까지 받지 않아요'], ['metadata', '길이와 크기 같은 앞부분만 받아요'], ['auto', '필요하면 전체를 받아요 (값 없이 적어도 auto)']],
    mdn: 'Web/HTML/Element/video#preload',
    see: ['video', 'audio', 'attr-poster', 'attr-autoplay', 'link-preload', 'attr-loading'],
    kw: '프리로드 미리 받기 영상 데이터 절약 오디오 미리 불러오기 메타데이터 video preload audio preload',
  },
  {
    id: 'attr-content', name: 'content', ko: '문서 정보의 값', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'meta 태그에서 name 이나 http-equiv 로 정한 정보의 값을 적어요. 이름은 name 에, 값은 content 에 적는 짝이에요.',
    pro: 'meta 에 name, http-equiv, itemprop 이 있으면 content 를 꼭 적어요. charset 이 있는 meta 에는 적지 않아요. 값의 꼴은 짝이 되는 이름이 정해요. viewport 는 width=device-width 처럼 쉼표로 이은 설정, theme-color 는 색, robots 는 noindex, nofollow 같은 낱말이에요. 값은 글로만 다루고 HTML 로 풀지 않아요. CSS 의 content 속성과는 이름만 같아요.',
    tips: ['description 의 content 는 검색 결과에 보일 수 있으니 한두 문장으로 적어요.', 'keywords 의 content 는 요즘 검색 엔진이 거의 보지 않아요.', '값 안에 " 를 넣으려면 &quot; 로 적어요.'],
    code: `<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="제주와 부산의 오늘 날씨를 알려 줘요.">
<meta name="theme-color" content="#3451c6">
<meta name="robots" content="noindex">
<p>meta 는 화면에 안 보여서, CSS 로 content 를 꺼내 보였어요.</p>`,
    css: `/* meta 가 든 head 는 원래 숨어 있어요. head 부터 보이게 해요 */
head, meta[name] { display: block; }
head { margin: 12px; }
meta[name] {
  color: #4f7a5a;
  font: 13px/1.6 system-ui, sans-serif;
}
meta::after { content: attr(name) " = " attr(content); }`,
    attrs: [['name="viewport" 의 값', '화면 너비 설정', 'width=device-width, initial-scale=1'], ['name="description" 의 값', '페이지 설명 한두 문장', '제주 날씨 안내'], ['name="theme-color" 의 값', '브라우저 테두리 색', '#3451c6'], ['name="robots" 의 값', '검색 엔진에 주는 말', 'noindex, nofollow'], ['http-equiv 의 값', '흉내 낼 HTTP 머리말의 값', 'img-src \'self\'']],
    mdn: 'Web/HTML/Element/meta#content',
    see: ['meta', 'meta-viewport', 'meta-description', 'attr-http-equiv', 'meta-og', 'css:content'],
    kw: '콘텐트 메타 값 meta content 메타 태그 값 뷰포트 값 설명 값 theme-color robots noindex',
  },
  {
    id: 'attr-http-equiv', name: 'http-equiv', ko: 'HTTP 머리말 흉내', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'meta 태그에 적어서, 서버가 보내는 HTTP 머리말(헤더) 몇 가지를 HTML 안에서 흉내 내요. 값은 content 에 적어요.',
    pro: '쓸 수 있는 이름은 정해져 있어요. content-security-policy 는 보안 정책을, refresh 는 몇 초 뒤 새로 고치거나 다른 주소로 옮기기를, content-type 은 글자 인코딩을 정해요. 여기에 없는 cache-control, x-frame-options 같은 이름은 무시돼요. 보안 정책은 head 안에 적어야 하고, 적은 자리 뒤에 오는 것부터 막아요. frame-ancestors 같은 몇 가지 지시어는 meta 로 줄 수 없어서 서버 머리말로 보내요.',
    tips: ['refresh 로 다른 주소로 옮기면 읽던 사람이 헷갈리고 뒤로 가기도 어려워요. 옮기기는 서버에서 해요.', '보안 정책은 되도록 서버의 머리말로 보내요. meta 로는 일부만 줄 수 있어요.', 'x-ua-compatible 은 옛 IE 를 위한 것이라 이제 쓰지 않아도 돼요.'],
    code: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta http-equiv="content-security-policy" content="img-src 'none'">
  <title>보안 정책 시험</title>
</head>
<body>
  <img src="mountain.svg" alt="해가 뜬 산" width="160" height="100">
  <p>보안 정책이 그림을 막아서 alt 글만 보여요.</p>
</body>
</html>`,
    attrs: [['content-security-policy', '보안 정책 (head 안에 적어요)', 'img-src \'self\''], ['refresh', '몇 초 뒤 새로 고치거나 옮겨요', '5; url=/weather'], ['content-type', '글자 인코딩 (meta charset 과 같아요)', 'text/html; charset=utf-8'], ['default-style', '먼저 쓸 CSS 묶음의 이름', '밝은 화면'], ['x-ua-compatible', '옛 IE 를 위한 것 (이제 안 써요)', 'IE=edge']],
    mdn: 'Web/HTML/Reference/Elements/meta/http-equiv',
    see: ['meta', 'attr-content', 'meta-charset', 'attr-integrity', 'attr-referrerpolicy', 'attr-sandbox', 'meta-refresh', 'meta-csp'],
    kw: '에이치티티피 이퀴브 http-equiv 메타 리프레시 자동 새로고침 CSP 콘텐츠 보안 정책 meta refresh 리다이렉트 헤더 흉내',
  },
  {
    id: 'attr-shadowrootmode', name: 'shadowrootmode', ko: '그림자 DOM 붙이기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'template 태그에 적으면, 브라우저가 HTML 을 읽을 때 그 내용을 감싼 요소의 그림자 DOM 으로 바로 붙여요. JS 없이 웹 컴포넌트의 속을 HTML 로 적는 방법이에요.',
    pro: '값은 open 과 closed 예요. 브라우저는 페이지를 처음 읽을 때 template 을 감싼 요소에 그림자 루트를 붙이고, template 자체는 남기지 않아요. open 이면 JS 의 el.shadowRoot 로 들어갈 수 있고, closed 면 null 이에요. 안의 style 은 그림자 DOM 안에만 적용돼요. innerHTML 로 넣으면 그냥 template 으로 남고, JS 로 넣을 때는 setHTMLUnsafe() 를 써요. 서버에서 미리 그린 웹 컴포넌트를 보낼 때 써요.',
    tips: ['바깥의 CSS 선택자는 그림자 DOM 안을 꾸미지 못해요. 다만 color 처럼 물려받는 값은 들어가요.', 'closed 는 보안 장치가 아니에요. 바깥 JS 가 쉽게 들어가지 못하게 할 뿐이에요.', '한 요소에는 그림자 루트가 하나라서, template 을 둘 적으면 뒤의 것은 그냥 template 으로 남아요.'],
    code: `<div>
  <template shadowrootmode="open">
    <style>p { color: #3451c6; }</style>
    <p>오늘의 날씨: <slot>알 수 없음</slot></p>
  </template>
  맑음, 18도
</div>
<p>바깥의 p 는 파란색이 아니에요.</p>`,
    attrs: [['open', '바깥 JS 가 el.shadowRoot 로 들어갈 수 있어요'], ['closed', 'el.shadowRoot 가 null 이에요'], ['shadowrootdelegatesfocus', '그림자 루트를 누르면 안의 첫 칸에 초점을 넘겨요']],
    mdn: 'Web/HTML/Element/template#shadowrootmode',
    see: ['template', 'slot', 'idea-web-components', 'js:shadow-dom', 'js:custom-elements', 'css:host', 'attr-shadowroot-options'],
    kw: '섀도루트모드 선언적 섀도 DOM 그림자 DOM 웹 컴포넌트 SSR 서버 렌더링 template shadowroot shadow dom',
    since: 2024,
  },
  {
    id: 'attr-media', name: 'media', ko: '쓸 화면 조건', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'link, style, source, meta 태그에 미디어 쿼리를 적어서, 화면이 그 조건에 맞을 때만 쓰게 해요. 인쇄할 때만 쓰는 CSS, 좁은 화면에만 쓰는 그림 등을 나눠요.',
    pro: '값은 CSS 의 @media 와 같은 미디어 쿼리이고, 안 적으면 all 이에요. link 와 style 은 조건이 맞을 때만 CSS 를 적용해요. 맞지 않는 link 의 CSS 도 받기는 하지만, 낮은 차례로 받아서 첫 화면을 막지 않아요. picture 안의 source 는 위에서부터 조건이 맞는 첫 번째를 골라요. meta name="theme-color" 에 적으면 밝은 화면과 어두운 화면의 색을 따로 정해요. 창 크기가 바뀌면 조건을 다시 따져요.',
    tips: ['인쇄용 CSS 는 media="print" 로 따로 이으면 화면을 그리는 데 방해가 되지 않아요.', 'picture 의 source 는 위에서부터 고르니 더 까다로운 조건을 위에 적어요.', '미디어 쿼리를 잘못 적으면 not all 로 쳐서 어디에도 쓰이지 않아요.'],
    code: `<link rel="stylesheet" href="print.css" media="print">
<meta name="theme-color" content="#ffffff"
  media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#1b1d22"
  media="(prefers-color-scheme: dark)">
<style media="(max-width: 500px)">
  p { color: #d9480f; }
</style>
<p>창이 500px 보다 좁으면 이 글이 주황색이 돼요.</p>`,
    attrs: [['print', '인쇄할 때만'], ['(max-width: 500px)', '창 너비가 500px 이하일 때'], ['(prefers-color-scheme: dark)', '어두운 화면을 쓸 때'], ['screen and (orientation: portrait)', '세로로 긴 화면일 때']],
    mdn: 'Web/HTML/Element/link#media',
    see: ['link', 'style', 'source', 'picture', 'css:at-media', 'css:mq-print', 'link-media'],
    kw: '미디어 미디어 쿼리 인쇄용 CSS 다크 모드 theme-color 반응형 이미지 조건부 CSS link media print',
  },
  {
    id: 'attr-kind', name: 'kind · srclang', ko: '자막의 종류와 언어', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'track 태그에서 그 자막 파일이 어떤 종류인지(kind), 어느 나라 말인지(srclang) 적어요. 브라우저는 이 값으로 자막 메뉴를 만들어요.',
    pro: 'kind 를 안 적으면 subtitles 이고, 모르는 값이면 metadata 로 다뤄요. subtitles 는 말을 옮긴 자막, captions 는 소리까지 글로 적은 자막이라 듣기 어려운 사람을 위한 것이에요. descriptions 는 화면을 말로 풀어 주는 글, chapters 는 장면 목차예요. metadata 는 화면에 안 보이고 JS 가 cuechange 이벤트로 읽어 써요. srclang 에는 ko, en 같은 언어 태그를 적고, kind 가 subtitles 면 꼭 적어야 해요.',
    tips: ['브라우저의 자막 메뉴에는 주로 subtitles 와 captions 만 보여요.', 'default 는 subtitles 와 captions 를 통틀어 하나에만 적어요.', '한국어는 ko 예요. kr 은 카누리어라는 다른 말이에요.'],
    code: `<!-- crossorigin: 이 실행 창은 출처가 따로라서 자막을 받으려고 적었어요 -->
<video src="jeju.mp4" poster="mountain.svg" width="240" height="150" controls
  crossorigin>
  <track kind="subtitles" src="jeju-en.vtt" srclang="en" label="English">
  <track kind="captions" src="jeju-ko.vtt" srclang="ko"
    label="한국어 (소리 포함)" default>
  <track kind="chapters" src="jeju-chapters.vtt" srclang="ko">
  <track kind="metadata" src="jeju-data.vtt">
</video>`,
    attrs: [['subtitles', '말을 옮긴 자막 (초깃값)'], ['captions', '소리까지 적은 자막'], ['descriptions', '화면을 말로 풀어 주는 글'], ['chapters', '장면 목차'], ['metadata', '화면에 안 보이고 JS 가 읽어요'], ['srclang', '자막의 언어', 'ko · en · ja']],
    mdn: 'Web/HTML/Element/track#kind',
    see: ['track', 'video', 'audio', 'attr-label', 'attr-lang', 'css:cue'],
    kw: '카인드 자막 종류 캡션 서브타이틀 자막 언어 srclang WebVTT vtt 챕터 자막 메뉴 track kind',
  },
  {
    id: 'attr-hreflang', name: 'hreflang', ko: '갈 곳의 언어', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'a 와 link 태그에서 이어진 페이지가 어느 나라 말로 쓰였는지 알려요. 검색 엔진에 같은 글의 다른 언어 페이지를 알려 줄 때 많이 써요.',
    pro: '값은 lang 과 같은 언어 태그예요(ko, en, ja, en-GB). 화면에는 보이지 않고, 링크의 동작도 바뀌지 않아요. head 의 link rel="alternate" 에 적으면 검색 엔진이 사용자의 언어에 맞는 페이지를 보여 줘요. 이때 언어마다 서로를 모두 적고, 맞는 언어가 없을 때 보여 줄 페이지는 x-default 로 적어요. lang 은 이 요소의 글이 쓰인 말이고, hreflang 은 이어진 페이지의 말이에요.',
    tips: ['다른 언어 페이지끼리 서로를 가리켜야 검색 엔진이 믿어요. 한쪽만 적으면 무시될 수 있어요.', '언어를 고르는 링크의 글은 그 언어로 적어요. English, 日本語 처럼요.', 'CSS 의 a[hreflang] 선택자로 다른 언어 링크에 표시를 붙일 수 있어요.'],
    code: `<link rel="alternate" hreflang="ko" href="/ko/jeju.html">
<link rel="alternate" hreflang="en" href="/en/jeju.html">
<link rel="alternate" hreflang="ja" href="/ja/jeju.html">
<link rel="alternate" hreflang="x-default" href="/en/jeju.html">
<p><a href="/en/jeju.html" hreflang="en" lang="en">Jeju travel guide</a></p>
<p><a href="/ja/jeju.html" hreflang="ja" lang="ja">済州旅行ガイド</a></p>`,
    css: `a[hreflang]::after {
  content: " (" attr(hreflang) ")";
  color: #4f7a5a;
}`,
    attrs: [['ko · en · ja', '언어 태그', 'en'], ['en-GB · zh-Hant', '지역이나 글자까지 밝힌 언어 태그'], ['x-default', '맞는 언어가 없을 때 보여 줄 페이지 (link 에서)']],
    mdn: 'Web/HTML/Element/a#hreflang',
    see: ['attr-lang', 'attr-href', 'link', 'a', 'attr-rel', 'idea-seo'],
    kw: '에이치레프랭 다국어 SEO 언어별 페이지 x-default 번역 페이지 연결 alternate 검색 엔진 언어 hreflang',
  },
] satisfies HtmlEntry[]

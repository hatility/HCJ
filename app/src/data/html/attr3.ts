// 속성 넷째 묶음: 값 하나를 언제 쓰는지, 그리고 이름만 보고는 알기 어려운 속성
import type { HtmlEntry } from '../../types'

const FONT = 'font-family="system-ui, sans-serif"'
/** 휴대폰 화면 자판 그림. hot 은 그 자판에서 눈여겨볼 키라서 파랗게 칠해요 */
const board = (field: string, rows: string[][], hot: string[]) => {
  const keys = rows.flatMap((row, y) => row.map((k, x) => {
    const w = 232 / row.length, on = hot.includes(k)
    return `<rect x="${(4 + x * w).toFixed(1)}" y="${38 + y * 24}" width="${(w - 4).toFixed(1)}" height="20" rx="4" fill="${on ? '#3451c6' : '#fff'}"/><text x="${(2 + (x + 0.5) * w).toFixed(1)}" y="${52 + y * 24}" font-size="${k === '.' ? 24 : 12}" text-anchor="middle" fill="${on ? '#fff' : '#1b1d22'}">${k}</text>`
  }))
  return `<svg width="240" height="${40 + rows.length * 24}" ${FONT}><rect x="1" y="1" width="238" height="26" rx="5" fill="#fff" stroke="#3451c6" stroke-width="2"/><text x="10" y="19" font-size="13" fill="#1b1d22">${field}</text><rect y="33" width="240" height="${rows.length * 24 + 7}" rx="6" fill="#c9ced8"/>${keys.join('')}</svg>`
}
/** 영상 위에 무엇을 덮어 그려요. 영상 주소는 code 와 짝이 맞게 하나예요 */
const film = (over: string, more = '') => `<div style="position: relative; width: 224px; height: 126px; background: #1b1d22"><video src="jeju.mp4" style="width: 224px; height: 126px; object-fit: cover; display: block">${more}</video><svg width="224" height="126" ${FONT} style="position: absolute; inset: 0">${over}</svg></div>`

export default [
  {
    id: 'attr-usemap', name: 'usemap · ismap', ko: '그림과 링크 자리 잇기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'img 태그의 usemap 에 #이름 을 적으면, 그 이름의 map 에 적어 둔 자리들이 그림 위에서 링크가 돼요. ismap 은 누른 자리를 서버에 보내요.',
    pro: 'usemap 은 # 뒤의 글을 map 의 name 과 견줘요. 대소문자까지 같아야 이어져요. ismap 은 href 가 있는 a 안의 img 에 적는 불리언 속성이에요. 누르면 /where?72,31 처럼 주소 뒤에 가로와 세로 자리가 붙어요. 자리의 뜻은 서버가 풀어야 해서, 키보드로는 고를 수 없고 요즘은 거의 쓰지 않아요.',
    tips: ['usemap="trip" 처럼 # 을 빼면 오류도 없이 이어지지 않아요.', 'ismap 그림에는 테두리와 안쪽 여백을 주지 않아요. 브라우저마다 0 으로 세는 자리가 달라요.', '페이지에 map 이 여럿이면 name 을 모두 다르게 지어요.'],
    code: `<img src="mountain.svg" alt="해가 뜬 산" usemap="#trip"
  width="160" height="100">
<map name="trip">
  <area shape="circle" coords="118,30,16" href="#sun" alt="해">
  <area shape="rect" coords="10,50,90,100" href="#hill" alt="산">
</map>
<p id="sun">해: 아침 7시에 떠요.</p>
<p id="hill">산: 두 시간이면 올라요.</p>
<a href="/where">
  <img src="mountain.svg" alt="지도에서 자리 고르기" ismap
    width="160" height="100">
</a>`,
    view: `<style>.m { position: relative; display: inline-block; width: 118px; font-size: 12px } .m img { width: 118px; display: block } .m > a:not(.w) { position: absolute; border: 2px dashed #b3400a; background: #ffffffb3; color: #7a2b06; text-align: center } .m b { display: block; text-align: center; font-size: 13px }</style>
<div class="m"><img src="mountain.svg" alt=""><a href="#sun" style="left: 66px; top: 4px; width: 38px; height: 34px; border-radius: 50%; line-height: 34px">해</a><a href="#hill" style="left: 8px; top: 40px; width: 54px; height: 28px; line-height: 28px">산</a><b>usemap: 링크 둘</b></div>
<div class="m"><a class="w" href="/where"><img src="mountain.svg" alt=""></a><svg width="20" height="20" style="position: absolute; left: 44px; top: 22px"><circle cx="10" cy="10" r="7" fill="none" stroke="#b3400a" stroke-width="3"/></svg><b>ismap: ?72,31</b></div>`,
    css: ':target { background: #ffd65a; }',
    attrs: [['usemap', 'map 의 name 앞에 # 을 붙여 적어요', '#trip'], ['ismap', '누른 자리를 링크 주소 뒤에 붙여 보내요']],
    see: ['map', 'area', 'attr-coords', 'img', 'svg-a', 'attr-name'],
    kw: '유즈맵 이미지맵 이미지 맵 그림 지도 부분 링크 그림 일부 클릭 좌표 보내기 안됨',
    mdn: 'Web/HTML/Element/img#usemap',
  },
  {
    id: 'attr-coords', name: 'coords · shape', ko: '누를 자리의 좌표', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'area 태그에서 누를 자리의 꼴을 shape 로 고르고, 그림 위의 어디인지 coords 에 숫자로 적어요. 숫자의 차례는 꼴마다 달라요.',
    pro: 'shape 를 안 적거나 모르는 값을 적으면 rect 로 읽어요. 좌표는 그림 파일의 픽셀이 아니라 화면에 그려진 그림의 CSS 픽셀이에요. 자리가 겹치면 먼저 적은 area 가 이겨요. default 는 coords 없이 그림 전체를 맡아요. 숫자에 % 를 붙여도 비율로 셈하지 않고 숫자만 읽어요.',
    tips: ['default 는 맨 뒤에 적어요. 앞에 적으면 파이어폭스에서는 다른 자리를 모두 가려요.', '그림이 화면에 맞춰 줄어들면 자리가 어긋나요. 크기가 바뀌는 그림이면 SVG 안의 링크로 만들어요.', 'poly 는 꼭짓점을 테두리 따라 차례로 적어요. 마지막 점은 첫 점과 저절로 이어져요.'],
    code: `<img src="mountain.svg" alt="산과 해" usemap="#places"
  width="160" height="100">
<map name="places">
  <area shape="circle" coords="118,30,14" href="#sun" alt="해">
  <area shape="poly" coords="0,100,30,72,60,100" href="#rock" alt="바위">
  <area shape="rect" coords="84,60,160,100" href="#hill" alt="언덕">
  <area shape="default" href="#sky" alt="하늘">
</map>
<p>
  <span id="sun">해</span>
  <span id="rock">바위</span>
  <span id="hill">언덕</span>
  <span id="sky">하늘</span>
</p>`,
    view: `<div style="position: relative; width: 240px"><img src="mountain.svg" alt="" width="240" height="150" style="display: block; opacity: 0.45"><svg viewBox="0 0 160 100" width="240" height="150" ${FONT} font-size="8" font-weight="700" fill="#16205e" style="position: absolute; inset: 0"><g fill="#3451c633" stroke="#3451c6" stroke-width="1.5"><a href="#sun"><circle cx="118" cy="30" r="14"/></a><a href="#rock"><path d="M0 100 30 72 60 100Z"/></a><a href="#hill"><rect x="84" y="60" width="75" height="39"/></a></g><a href="#sky"><text x="4" y="11">circle 118,30,14</text></a><text x="4" y="64">poly 0,100,30,72 …</text><text x="88" y="76">rect 84,60,</text><text x="88" y="87">160,100</text></svg></div>`,
    css: ':target { background: #ffd65a; }',
    attrs: [['rect', '왼쪽 위와 오른쪽 아래', '84,60,160,100'], ['circle', '가운데와 반지름', '118,30,14'], ['poly', '꼭짓점을 차례로', '0,100,30,72,60,100'], ['default', '나머지 전체. coords 를 적지 않아요']],
    see: ['area', 'map', 'attr-usemap', 'svg-polygon', 'svg-a', 'css:clip-path'],
    kw: '좌표 코디네이트 셰이프 이미지맵 좌표 구하기 원 네모 다각형 자리 어긋남 반응형',
    mdn: 'Web/HTML/Element/area#coords',
  },
  {
    id: 'attr-allowfullscreen', name: 'allowfullscreen', ko: '창 속 전체 화면 허락', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'iframe 태그에 적으면 안에 띄운 다른 사이트의 영상이나 지도가 화면을 가득 채울 수 있어요. 퍼 온 영상의 전체 화면 단추가 안 될 때 살펴봐요.',
    pro: '불리언 속성이라 이름만 적어요. 같은 출처의 창은 없어도 되고, 다른 출처의 창은 이것이나 allow="fullscreen" 이 있어야 해요. allow 에 fullscreen 을 따로 정해 두면 그쪽을 따라요. 창이 여러 겹이면 겹마다 허락해야 해요. 안쪽 페이지는 document.fullscreenEnabled 로 허락됐는지 알 수 있어요.',
    tips: ['allowfullscreen="false" 라고 적어도 허락돼요. 막으려면 속성을 지워요.', 'JS 로 나중에 켜면 크롬과 파이어폭스에서는 그대로예요. 안쪽 페이지를 다시 열어야 바뀌어요.', '아이폰의 사파리는 요소를 전체 화면으로 만드는 기능이 없어서, 이 속성을 적어도 달라지지 않아요.'],
    code: `<iframe title="제주 여행 영상" src="jeju.mp4"
  width="240" height="150" allowfullscreen></iframe>
<p>재생 막대의 전체 화면 단추를 눌러 보세요.</p>`,
    view: film(`<g fill="none" stroke="#ffd65a" stroke-width="5"><path d="M8 34V8H34M190 8H216V34M216 92V118H190M34 118H8V92"/></g><rect x="52" y="49" width="120" height="28" rx="14" fill="#1b1d22"/><text x="112" y="68" text-anchor="middle" font-size="14" fill="#fff">화면 가득 보기</text>`),
    see: ['iframe', 'attr-allow', 'attr-sandbox', 'idea-embed-video', 'js:fullscreen', 'css:fullscreen'],
    kw: '올로우풀스크린 전체화면 안됨 유튜브 퍼가기 영상 크게 보기 풀스크린 아이프레임 전체 화면 버튼 비활성',
    mdn: 'Web/HTML/Element/iframe#allowfullscreen',
  },
  {
    id: 'attr-credentialless', name: 'credentialless', ko: '쿠키 없이 창 열기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'iframe 태그에 적으면 안의 페이지를 쿠키와 저장된 기록 없이 새 손님처럼 열어요. 로그인한 사이트를 넣어도 로그인 안 한 모습이 떠요.',
    pro: '크롬과 엣지 110(2023년)부터 되고, 사파리와 파이어폭스는 아직 지원하지 않아요. 주로 Cross-Origin-Embedder-Policy 헤더를 보내는 페이지에서 써요. 그런 페이지에는 허락 헤더가 없는 남의 창이 막히는데, 이 속성을 적으면 쿠키 없이 여는 대신 막히지 않아요. 안쪽 페이지는 window.credentialless 가 true 예요.',
    tips: ['로그인이 있어야 하는 결제 창이나 댓글 창에는 쓰지 않아요. 매번 로그아웃한 모습이에요.', '모르는 브라우저는 속성을 무시하고 쿠키와 함께 열어요. 개인정보를 지키는 방법으로 믿지 않아요.', '안쪽 페이지가 할 일을 막는 속성이 아니에요. 그 일은 sandbox 가 해요.'],
    code: `<iframe title="날씨" src="weather.svg" credentialless
  width="130" height="100"></iframe>
<p id="note"></p>
<script>
  const ok = 'credentialless' in HTMLIFrameElement.prototype;
  document.querySelector('#note').textContent = ok
    ? '이 브라우저는 쿠키 없이 창을 열어요.'
    : '이 브라우저는 아직 credentialless 를 지원하지 않아요.';
</script>`,
    view: `<style>.w { display: inline-block; box-sizing: border-box; width: 118px; padding: 8px; border: 2px solid #c9ced8; border-radius: 6px; background: #fff; font-size: 13px; line-height: 1.5; text-align: center } .w img { height: 34px; display: block; margin: 0 auto 4px } .n { border-color: #3451c6; border-style: dashed } .w small { display: block; color: #545b68; font-size: 12px }</style>
<div class="w"><svg width="34" height="34" style="display: block; margin: 0 auto 4px"><circle cx="17" cy="17" r="16" fill="#4f7a5a"/><circle cx="17" cy="13" r="6" fill="#fff"/><path d="M6 28a11 9 0 0 1 22 0" fill="#fff"/></svg><b>봄 님, 안녕!</b><small>그냥 iframe</small></div>
<div class="w n"><img src="weather.svg" alt=""><b>로그인하세요</b><small>credentialless</small></div>`,
    see: ['iframe', 'attr-sandbox', 'attr-crossorigin', 'attr-referrerpolicy', 'idea-iframe-safety', 'js:cookie'],
    kw: '크리덴셜리스 쿠키 없이 익명 아이프레임 anonymous iframe COEP cross-origin isolation SharedArrayBuffer 로그인 풀림',
    mdn: 'Web/HTTP/Guides/IFrame_credentialless',
  },
  {
    id: 'attr-default', name: 'default', ko: '처음부터 켤 자막', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'track 태그에 적으면 영상을 열었을 때 그 자막이 처음부터 켜져 있어요. 안 적으면 보는 사람이 자막 메뉴에서 직접 켜야 해요.',
    pro: '불리언 속성이에요. subtitles 와 captions 를 통틀어 하나에만 적어요. 보는 사람이 브라우저나 기기에서 자막을 따로 정해 두었으면 그 설정이 앞설 수 있어요. kind="metadata" 에 적으면 화면에는 안 보이지만 파일을 읽어서 cuechange 이벤트가 와요. 처음에만 뜻이 있어서, 나중에는 JS 로 video.textTracks 의 mode 를 바꿔요.',
    tips: ['이미 열린 영상에서 track 의 default 를 바꿔도 자막은 그대로예요. mode 를 showing 으로 바꿔요.', '두 자막에 default 를 적어도 하나만 켜져요. 어느 것을 켤지 하나로 정해 적어요.', '소리 없이 저절로 트는 영상에는 default 자막을 켜 두면 내용을 바로 알 수 있어요.'],
    code: `<video controls muted width="240" src="jeju.mp4" crossorigin>
  <track default srclang="ko" label="한국어" src="jeju-ko.vtt">
  <track srclang="en" label="English" src="jeju-en.vtt">
</video>`,
    view: film('<rect x="42" y="84" width="140" height="26" rx="3" fill="#000000cc"/><text x="112" y="102" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">제주 바다예요.</text><rect x="152" y="8" width="64" height="22" rx="4" fill="#ffd65a"/><text x="184" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="#1b1d22">자막 켜짐</text>', '<track srclang="ko" src="jeju-ko.vtt"><track srclang="en" src="jeju-en.vtt">'),
    see: ['track', 'attr-kind', 'video', 'idea-captions', 'js:text-track', 'attr-srclang'],
    kw: '디폴트 자막 기본 자막 자동 켜기 처음부터 자막 자막 안나옴 캡션 기본값 cc',
    mdn: 'Web/HTML/Element/track#default',
  },
  {
    id: 'attr-formnovalidate', name: 'formnovalidate', ko: '검사 없이 보내는 단추', cat: 'eattr', lv: 2, kind: 'attr',
    easy: '보내기 단추에 적으면, 그 단추로 보낼 때만 필수 칸이나 꼴을 검사하지 않아요. 덜 쓴 글을 임시 저장하는 단추에 알맞아요.',
    pro: '불리언 속성이고 type 이 submit 이나 image 인 단추에서만 들어요. 칸에서 Enter 를 누르면 폼의 첫 보내기 단추를 누른 것으로 쳐요. 그래서 임시 저장이 맨 앞에 있으면 Enter 로는 검사 없이 가 버려요. JS 의 requestSubmit(단추) 도 그 단추의 속성을 따르고, 단추를 안 넘기면 검사해요. 검사를 건너뛸 뿐 빈 값도 그대로 보내요.',
    tips: ['올리기 단추를 임시 저장보다 앞에 적어요. 차례를 눈에만 바꾸려면 CSS 의 order 를 써요.', '임시 저장을 눌러도 빈 필수 칸은 :user-invalid 가 돼요. 빨간 꾸밈을 줬다면 그때 빨개져요.', '서버도 임시 저장과 올리기를 나눠 검사해요. 단추에 name 과 value 를 적으면 어느 쪽인지 알 수 있어요.'],
    code: `<form action="#" method="post">
  <label for="title">일기 제목 (필수)</label>
  <input id="title" name="title" required>
  <button type="submit" name="to" value="post">올리기</button>
  <button type="submit" name="to" value="draft" formnovalidate>
    임시 저장
  </button>
</form>`,
    view: `<svg width="240" height="132" ${FONT} font-size="13"><text x="2" y="14" fill="#1b1d22">일기 제목 (필수)</text><rect x="1" y="22" width="238" height="26" rx="4" fill="#fff" stroke="#8a90a0"/><rect x="1" y="58" width="112" height="30" rx="6" fill="#eceef3" stroke="#8a90a0"/><text x="57" y="78" text-anchor="middle" fill="#1b1d22">올리기</text><rect x="127" y="58" width="112" height="30" rx="6" fill="#3451c6"/><text x="183" y="78" text-anchor="middle" fill="#fff">임시 저장</text><text x="57" y="112" text-anchor="middle" fill="#b3400a" font-weight="700">빈칸이라 막혀요</text><text x="183" y="112" text-anchor="middle" fill="#2f5d3b" font-weight="700">그대로 보내요</text></svg>`,
    css: `input {
  display: block;
  margin: 4px 0 8px;
}`,
    see: ['attr-novalidate', 'attr-formmethod', 'attr-required', 'idea-form-validation', 'js:constraint-validation', 'css:user-invalid'],
    kw: '폼노밸리데이트 임시 저장 검사 건너뛰기 필수 무시 유효성 검사 끄기 취소 단추 뒤로 단추',
    mdn: 'Web/HTML/Element/button#formnovalidate',
  },
  {
    id: 'attr-formtarget', name: 'formtarget', ko: '결과를 열 곳 바꾸기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: '보내기 단추에 적으면, 그 단추로 보낸 결과를 어디에 띄울지 바꿔요. 적던 폼을 그대로 두고 결과만 새 탭이나 페이지 속 창에서 볼 때 써요.',
    pro: '값은 a 태그의 target 과 같아요. _blank, _self, _parent, _top 이나 창의 이름을 적어요. iframe 의 name 을 적으면 결과가 그 창 안에 떠서 페이지가 바뀌지 않아요. 단추에 없으면 form 의 target 을, 그것도 없으면 base 의 target 을 따라요. submit 이벤트를 막고 fetch 로 보내는 폼에서는 쓰이지 않아요.',
    tips: ['이름이 같은 iframe 이 없으면 새 탭이 열려요. name 의 대소문자까지 맞는지 봐요.', '새 탭에 여는 단추라면 글에도 새 탭이라고 적어 둬요.', '이 실행 창은 폼을 진짜로 보내지 않아요. 내 페이지에 옮겨서 눌러 봐요.'],
    code: `<form action="/weather">
  <label for="city">도시</label>
  <input id="city" name="city" value="제주">
  <button type="submit">이 탭</button>
  <button type="submit" formtarget="_blank">새 탭</button>
  <button type="submit" formtarget="result">아래 창</button>
</form>
<iframe name="result" title="날씨 결과" width="240" height="70"
  srcdoc="<p>결과가 여기에 떠요.</p>"></iframe>`,
    view: `<svg width="240" height="136" ${FONT} font-size="13"><g fill="#eceef3" stroke="#8a90a0"><rect x="1" y="1" width="70" height="28" rx="6"/><rect x="81" y="1" width="70" height="28" rx="6"/></g><rect x="161" y="1" width="78" height="28" rx="6" fill="#3451c6"/><g text-anchor="middle"><text x="36" y="20" fill="#1b1d22">이 탭</text><text x="116" y="20" fill="#1b1d22">새 탭</text><text x="200" y="20" fill="#fff">아래 창</text></g><path d="M200 31V48" stroke="#3451c6" stroke-width="3"/><path d="M193 46h14l-7 9z" fill="#3451c6"/><rect x="2" y="58" width="236" height="76" rx="4" fill="#fff" stroke="#3451c6" stroke-width="2"/><text x="14" y="78" font-size="11" fill="#545b68">iframe name="result"</text><text x="14" y="106" font-size="19" font-weight="700" fill="#1b1d22">제주 비, 15도</text></svg>`,
    attrs: [['_blank', '새 탭에 띄워요'], ['_self', '지금 창에 띄워요'], ['이름', '그 이름의 iframe 이나 탭에 띄워요', 'result']],
    see: ['attr-formaction', 'attr-formmethod', 'attr-target', 'target-named', 'iframe', 'form'],
    kw: '폼타깃 폼타겟 결과 새창 새 탭으로 보내기 미리보기 iframe 에 결과 페이지 안 바뀌게',
    mdn: 'Web/HTML/Element/button#formtarget',
  },
  {
    id: 'attr-formenctype', name: 'formenctype', ko: '단추마다 싸는 방식', cat: 'eattr', lv: 3, kind: 'attr',
    easy: '보내기 단추에 적으면, 그 단추로 보낼 때만 값을 싸는 방식을 바꿔요. 사진까지 보내는 단추에는 multipart/form-data 를 적어요.',
    pro: 'form 의 enctype 보다 앞서요. method 나 formmethod 가 post 일 때만 듣고, get 이면 무시돼요. 모르는 값을 적으면 폼의 설정이 아니라 application/x-www-form-urlencoded 를 써요. 이 방식으로는 파일 칸에서 파일 이름만 가요. JS 의 button.formEnctype 은 속성이 없으면 빈 글자를 돌려줘요.',
    tips: ['파일 칸이 있는 폼은 form 에 multipart/form-data 를 적어 두는 편이 안전해요. 단추 하나만 빠뜨려도 파일이 안 가요.', '무엇이 갔는지는 개발자 도구의 네트워크 칸에서 요청의 본문(페이로드)을 열어 봐요.'],
    code: `<form action="#" method="post">
  <label for="photo">여행 사진</label>
  <input id="photo" type="file" name="photo">
  <button type="submit">이름만 보내기</button>
  <button type="submit" formenctype="multipart/form-data">
    사진까지 보내기
  </button>
</form>`,
    view: `<svg width="240" height="136" ${FONT} font-size="12"><rect x="1" y="1" width="112" height="134" rx="6" fill="#fff" stroke="#c9ced8" stroke-width="2"/><rect x="127" y="1" width="112" height="134" rx="6" fill="#eef4ef" stroke="#4f7a5a" stroke-width="2"/><g text-anchor="middle" fill="#1b1d22"><text x="57" y="20" font-weight="700">안 적으면</text><text x="183" y="20" font-weight="700">multipart</text><text x="57" y="72" font-family="monospace">photo=sea.jpg</text><text x="183" y="42" font-family="monospace">sea.jpg</text><text x="57" y="122" fill="#b3400a">이름만 가요</text><text x="183" y="122" fill="#2f5d3b">사진도 가요</text></g><g transform="translate(147 50)"><rect width="72" height="50" fill="#bfd7ff"/><circle cx="53" cy="15" r="7" fill="#ffd65a"/><path d="M0 50 22 20 38 38 50 28 72 50Z" fill="#4f7a5a"/></g></svg>`,
    css: `button {
  display: block;
  margin-top: 8px;
}`,
    attrs: [['application/x-www-form-urlencoded', '이름=값 을 & 로 이어요. 모르는 값도 이것으로 봐요'], ['multipart/form-data', '칸마다 나눠 담아 파일까지 보내요'], ['text/plain', '줄마다 하나씩 적은 글. 확인할 때만 써요']],
    see: ['attr-enctype', 'attr-formmethod', 'attr-formaction', 'input-file', 'why-file-upload', 'attr-method'],
    kw: '폼엔크타입 인코딩 타입 파일 전송 멀티파트 multipart 사진 안 올라감 파일 이름만 감',
    mdn: 'Web/HTML/Element/button#formenctype',
  },
  {
    id: 'attr-popovertargetaction', name: 'popovertargetaction', ko: '열기만 · 닫기만', cat: 'eattr', lv: 3, kind: 'attr', since: 2024,
    easy: 'popovertarget 단추가 할 일을 하나로 정해요. show 는 열기만, hide 는 닫기만 해요. 여는 단추와 닫는 단추를 따로 둘 때 써요.',
    pro: '안 적거나 모르는 값을 적으면 toggle 이에요. show 는 이미 열린 팝오버에, hide 는 이미 닫힌 팝오버에 아무 일도 하지 않아요. 그래서 여러 번 눌러도 결과가 같아요. 팝오버 안의 닫기 단추에는 hide 를 적으면 뜻이 분명해요. 새로 쓴다면 command 의 show-popover 와 hide-popover 로도 같은 일을 해요.',
    tips: ['open 이나 close 라고 적으면 오류 없이 toggle 로 움직여요. 값은 show 와 hide 예요.', 'popovertarget 없이 이 속성만 적으면 아무 일도 없어요.', 'x 표만 있는 닫기 단추에는 aria-label="닫기" 를 적어요.'],
    code: `<button type="button" popovertarget="pack"
  popovertargetaction="show">준비물 보기</button>
<div id="pack" popover="manual">
  <p>우산, 충전기, 물병</p>
  <button type="button" popovertarget="pack"
    popovertargetaction="hide">다 챙겼어요</button>
</div>`,
    view: `<svg width="240" height="128" ${FONT} font-size="13"><rect x="1" y="1" width="106" height="30" rx="6" fill="#3451c6"/><text x="54" y="21" text-anchor="middle" fill="#fff">준비물 보기</text><text x="118" y="21" font-weight="700" fill="#3451c6">show 열기만</text><rect x="1" y="42" width="238" height="84" rx="8" fill="#fff" stroke="#1b1d22" stroke-width="2"/><text x="14" y="66" fill="#1b1d22">우산, 충전기, 물병</text><rect x="13" y="82" width="106" height="30" rx="6" fill="#b3400a"/><text x="66" y="102" text-anchor="middle" fill="#fff">다 챙겼어요</text><text x="130" y="102" font-weight="700" fill="#b3400a">hide 닫기만</text></svg>`,
    attrs: [['toggle', '열려 있으면 닫고, 닫혀 있으면 열어요 (초깃값)'], ['show', '열기만 해요'], ['hide', '닫기만 해요']],
    see: ['attr-popovertarget', 'attr-popover', 'popover-manual', 'command-toggle-popover', 'attr-command', 'js:popover-api'],
    kw: '팝오버타깃액션 팝오버 닫기 버튼 열기만 닫기만 show hide toggle 다시 눌러도 안 닫히게',
    mdn: 'Web/HTML/Element/button#popovertargetaction',
  },
  {
    id: 'attr-disablepictureinpicture', name: 'disablepictureinpicture', ko: '작은 창 재생 막기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'video 태그에 적으면 영상을 화면 구석의 작은 창으로 빼내는 기능(PIP)을 막아요. 배경 영상처럼 따로 볼 까닭이 없는 영상에 써요.',
    pro: '크롬과 사파리는 단추와 메뉴에서 이 기능을 빼요. 파이어폭스는 영상 위에 뜨는 단추만 숨기고, 보는 사람은 다른 길로 여전히 작은 창을 켤 수 있어요. 속성이 있는데 JS 로 requestPictureInPicture() 를 부르면 InvalidStateError 가 나요. JS 에서는 video.disablePictureInPicture 로 읽고 써요.',
    tips: ['강의나 긴 영상에는 쓰지 않는 편이 좋아요. 다른 일을 하며 보려는 사람이 불편해져요.', '영상을 지켜 주는 기능이 아니에요. 작은 창만 없앨 뿐 화면 녹화는 막지 못해요.'],
    code: `<video src="jeju.mp4" controls muted disablepictureinpicture
  width="240"></video>
<p>재생 막대의 메뉴에 작은 창 재생이 없어요.</p>`,
    view: film('<rect width="224" height="126" fill="#1b1d2280"/><rect x="118" y="58" width="96" height="58" rx="5" fill="#fff" stroke="#fff" stroke-width="2"/><rect x="122" y="62" width="88" height="50" fill="#bfd7ff"/><path d="M122 112 148 84 168 102 184 90 210 112Z" fill="#4f7a5a"/><path d="M116 56 216 118M216 56 116 118" stroke="#d3441c" stroke-width="6"/><text x="12" y="28" font-size="14" font-weight="700" fill="#fff">작은 창으로 못 빼요</text>'),
    see: ['video', 'attr-controlslist', 'attr-disableremoteplayback', 'attr-controls', 'js:picture-in-picture', 'css:picture-in-picture'],
    kw: '피아이피 PIP 화면 속 화면 작은 창 끄기 비활성화 픽처인픽처 떠 있는 영상 배경 영상',
    mdn: 'Web/HTML/Element/video#disablepictureinpicture',
  },
  {
    id: 'attr-controlslist', name: 'controlslist', ko: '재생 막대에서 빼기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'video 와 audio 의 재생 막대에서 내려받기, 전체 화면, 재생 속도 같은 단추를 골라서 숨겨요. 크롬과 엣지에서만 돼요.',
    pro: 'controls 가 있을 때만 뜻이 있고, 숨길 것을 빈칸으로 나눠 적어요. 사파리와 파이어폭스는 이 속성을 지원하지 않아서 저마다의 막대를 그대로 보여 줘요. JS 의 video.controlsList 는 classList 처럼 add, remove 로 다뤄요. 아는 값인지는 controlsList.supports 로 확인해요. 모든 브라우저에서 같은 단추를 보이려면 controls 를 빼고 직접 만들어요.',
    tips: ['nodownload 는 단추만 숨겨요. 마우스 오른쪽 메뉴나 개발자 도구로는 여전히 받을 수 있어요.', 'noplaybackrate 는 신중히 써요. 천천히 들어야 알아듣는 사람이 있어요.', 'controlslist 의 list 앞에 s 가 있어요. controllist 로 적으면 무시돼요.'],
    code: `<video src="jeju.mp4" controls muted width="240"
  controlslist="nodownload noplaybackrate"></video>
<p id="note"></p>
<script>
  const ok = 'controlsList' in HTMLMediaElement.prototype;
  document.querySelector('#note').textContent = ok
    ? '재생 막대의 메뉴에서 내려받기와 재생 속도가 빠졌어요.'
    : '이 브라우저는 controlslist 를 지원하지 않아요.';
</script>`,
    view: film('<rect x="66" y="10" width="150" height="82" rx="6" fill="#fff"/><g font-size="13"><text x="78" y="31" fill="#9a4a2a" text-decoration="line-through">내려받기</text><text x="78" y="56" fill="#9a4a2a" text-decoration="line-through">재생 속도</text><text x="78" y="81" font-weight="700" fill="#1b1d22">작은 창으로 보기</text></g><rect y="100" width="224" height="26" fill="#1b1d22cc"/><path d="M12 106v14l11-7z" fill="#fff"/><path d="M34 113h160" stroke="#fff" stroke-width="3"/><g fill="#ffd65a"><circle cx="210" cy="107" r="2"/><circle cx="210" cy="113" r="2"/><circle cx="210" cy="119" r="2"/></g>'),
    attrs: [['nodownload', '내려받기를 숨겨요'], ['nofullscreen', '전체 화면을 숨겨요'], ['noplaybackrate', '재생 속도를 숨겨요'], ['noremoteplayback', '다른 기기로 보내기를 숨겨요']],
    see: ['attr-controls', 'video', 'audio', 'attr-disablepictureinpicture', 'attr-disableremoteplayback', 'js:media-element'],
    kw: '컨트롤리스트 다운로드 버튼 숨기기 영상 다운로드 막기 nodownload 재생 속도 숨기기 전체 화면 버튼 없애기',
    mdn: 'Web/HTML/Element/video#controlslist',
  },
  {
    id: 'attr-disableremoteplayback', name: 'disableremoteplayback', ko: 'TV로 보내기 막기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'video 와 audio 태그에 적으면 TV 나 스피커로 보내는 단추를 숨겨요. 효과음이나 배경 영상처럼 다른 기기로 보낼 까닭이 없는 것에 써요.',
    pro: '불리언 속성이에요. 크롬 121(2024년)과 사파리가 지원하고, 파이어폭스는 아직 지원하지 않아요. 단추를 숨기는 데 그치지 않고 그 요소의 원격 재생 자체를 막아요. controlslist="noremoteplayback" 은 재생 막대의 단추만 빼는 크롬 계열의 값이라 서로 달라요. JS 에서는 el.disableRemotePlayback 으로 읽고 써요.',
    tips: ['근처에 보낼 기기가 없으면 원래 단추가 안 보여요. 속성이 듣는지 보려면 같은 와이파이에 TV 가 있어야 해요.', '화면을 통째로 TV 에 비추는 미러링은 막지 못해요.'],
    code: `<video src="jeju.mp4" controls muted disableremoteplayback
  width="240"></video>
<p>둘레에 TV 가 있어도 보내기 단추가 나오지 않아요.</p>`,
    view: film('<rect width="224" height="126" fill="#1b1d22b3"/><g fill="none" stroke="#fff" stroke-width="4"><rect x="128" y="24" width="80" height="50" rx="4"/><path d="M152 84h32"/><rect x="20" y="36" width="26" height="46" rx="4"/></g><path d="M56 58h58" stroke="#fff" stroke-width="4" stroke-dasharray="6 6"/><path d="M74 46l22 24M96 46 74 70" stroke="#ff7a52" stroke-width="6"/><text x="112" y="112" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">TV 로 못 보내요</text>'),
    see: ['video', 'audio', 'attr-controlslist', 'attr-disablepictureinpicture', 'attr-controls', 'js:media-element'],
    kw: '원격 재생 크롬캐스트 에어플레이 airplay cast 캐스트 버튼 숨기기 티비로 보내기 스피커 리모트',
    mdn: 'Web/HTML/Element/video#disableremoteplayback',
  },
  {
    id: 'attr-accept-charset', name: 'accept-charset', ko: '보낼 글자의 방식', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'form 태그에서 보낼 글자를 어떤 방식(인코딩)으로 바꿀지 정해요. EUC-KR 만 읽는 옛 서버로 한글을 보낼 때나 만나는 속성이에요.',
    pro: '안 적으면 페이지의 인코딩을 따라요. 표준에서는 이제 UTF-8 만 바른 값이지만, 브라우저는 euc-kr 같은 옛 이름도 따라요. 그 방식에 없는 글자는 &#128512; 처럼 번호로 바뀌어 가요. 여럿을 적으면 아는 첫 이름만 써요. 값이 빈 숨긴 칸의 name 을 _charset_ 으로 두면 브라우저가 실제로 쓴 방식을 적어 보내요.',
    tips: ['UTF-8 페이지에서 UTF-8 서버로 보내면 적지 않아도 돼요.', '서버에서 한글이 깨지면 이 속성보다 먼저 페이지의 meta charset 과 서버가 읽는 방식을 맞춰 봐요.', 'fetch 와 URLSearchParams 는 이 속성과 상관없이 늘 UTF-8 로 보내요.'],
    code: `<form action="/find" accept-charset="euc-kr">
  <label for="city">옛 서버에서 찾기</label>
  <input id="city" name="city" value="제주">
  <input type="hidden" name="_charset_">
  <button type="submit">찾기</button>
</form>`,
    view: `<svg width="240" height="128" ${FONT}><text x="0" y="24" font-size="24" font-weight="700" fill="#1b1d22">제주</text><g font-size="12" fill="#545b68"><text x="0" y="50">UTF-8 (안 적으면)</text><text x="0" y="98">euc-kr</text></g><g font-family="monospace" font-weight="700"><rect y="56" width="240" height="24" rx="4" fill="#dbe1ff"/><text x="8" y="73" font-size="13" fill="#16205e">%EC%A0%9C%EC%A3%BC</text><rect y="104" width="240" height="24" rx="4" fill="#ffd65a"/><text x="8" y="121" font-size="13" fill="#1b1d22">%C1%A6%C1%D6</text></g></svg>`,
    see: ['form', 'meta-charset', 'attr-enctype', 'attr-action', 'js:encode-uri-component', 'js:text-encoder'],
    kw: '억셉트 캐릭터셋 인코딩 한글 깨짐 euc-kr utf-8 cp949 옛 서버 폼 한글 물음표',
    mdn: 'Web/HTML/Element/form#accept-charset',
  },
  {
    id: 'attr-webkitdirectory', name: 'webkitdirectory', ko: '폴더째 올리기', cat: 'eattr', lv: 3, kind: 'attr', since: 2025,
    easy: '파일 올리기 칸에 적으면 파일 하나가 아니라 폴더를 골라요. 그 폴더 속의 파일이 아래 폴더까지 한꺼번에 들어와요.',
    pro: '이름에 webkit 이 붙었지만 파이어폭스도 지원해요. 휴대폰은 늦어서 아이폰은 18.4, 안드로이드 크롬은 132(둘 다 2025년)부터 폴더를 고를 수 있어요. 파일마다 webkitRelativePath 에 고른 폴더부터의 길이 들어 있어요. 빈 폴더는 파일이 없어서 목록에 나오지 않아요. 폼으로 보내면 사파리는 파일 이름만 보내니, 폴더 구조가 필요하면 그 길도 함께 보내요.',
    tips: ['크롬은 점으로 시작하는 숨은 파일까지 넣어요. 올리기 전에 이름을 보고 걸러요.', '폴더 하나에 파일이 수천 개일 수 있어요. 개수와 크기를 먼저 보여 주고 올려요.', '파일 몇 개만 고르고 싶은 사람도 있어요. multiple 만 적은 칸을 따로 둬요.'],
    code: `<label for="trip">여행 폴더</label>
<input id="trip" type="file" webkitdirectory>
<ol id="list"><li>아직 고르지 않았어요.</li></ol>
<script>
  const input = document.querySelector('#trip');
  input.addEventListener('change', () => {
    const rows = [...input.files].slice(0, 10).map((file) => {
      const li = document.createElement('li');
      li.textContent = file.webkitRelativePath;
      return li;
    });
    document.querySelector('#list').replaceChildren(...rows);
  });
</script>`,
    view: `<svg width="240" height="132" ${FONT} font-size="13" fill="#1b1d22"><path d="M2 8h20l5 6h23v26H2z" fill="#ffd65a" stroke="#8a6a00" stroke-width="1.5"/><text x="60" y="30" font-size="15" font-weight="700">제주여행</text><path d="M14 42v76M14 60h14M14 88h14M14 118h14" fill="none" stroke="#8a90a0" stroke-width="2"/><g font-family="monospace"><text x="36" y="65">제주여행/일정.pdf</text><text x="36" y="93">제주여행/1일차/바다.jpg</text><text x="36" y="123">제주여행/2일차/산.jpg</text></g></svg>`,
    see: ['input-file', 'attr-multiple', 'attr-accept', 'make-upload-list', 'js:input-files', 'js:event-drop-files'],
    kw: '웹킷디렉토리 폴더 업로드 폴더 올리기 폴더 선택 디렉터리 여러 파일 한꺼번에 directory',
    mdn: 'Web/API/HTMLInputElement/webkitdirectory',
  },
  {
    id: 'attr-alpha', name: 'alpha · colorspace', ko: '비치는 색 고르기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: '색 고르는 칸에 alpha 를 적으면 얼마나 비칠지까지 고를 수 있어요. colorspace 는 더 넓은 범위의 색을 고르게 해요. alpha 는 아직 사파리만 돼요.',
    pro: '사파리 18.4(2025년)부터 되고, 크롬은 159 까지 지원하지 않아요. 파이어폭스는 colorspace 만 149(2026년)부터 되고, alpha 는 시험판에만 있어요. alpha 를 적은 칸의 value 는 #3451c6 꼴이 아니라 color(srgb 0.2 0.32 0.78 / 0.5) 꼴이에요. colorspace="display-p3" 이면 color(display-p3 …) 꼴로 와요. 지원하지 않는 브라우저는 비침을 버리고 #3451c6 처럼 여섯 자리로 줘요.',
    tips: ['값의 꼴이 브라우저마다 달라요. 글자를 잘라 쓰지 말고 CSS 색 자리에 그대로 넣어요.', '어디서나 비침을 고르게 하려면 color 칸 옆에 type="range" 칸을 하나 더 둬요.'],
    code: `<label for="ink">띠 색</label>
<input id="ink" type="color" alpha value="#3451c680">
<p id="box" style="padding-left: 12px">제주는 맑음</p>
<script>
  const ink = document.querySelector('#ink');
  const box = document.querySelector('#box');
  const paint = () => {
    box.style.borderLeft = \`24px solid \${ink.value}\`;
    box.textContent = 'alpha' in ink
      ? ink.value
      : \`이 브라우저는 아직 alpha 를 몰라요: \${ink.value}\`;
  };
  ink.addEventListener('input', paint);
  paint();
</script>`,
    view: `<svg width="240" height="120" ${FONT} font-size="13"><defs><pattern id="ck" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#fff"/><path d="M0 0h8v8H0zM8 8h8v8H8z" fill="#b9bfcc"/></pattern><linearGradient id="fade"><stop stop-color="#3451c6" stop-opacity="0"/><stop offset="1" stop-color="#3451c6"/></linearGradient></defs><rect width="240" height="64" rx="6" fill="url(#ck)"/><rect width="240" height="64" rx="6" fill="#3451c6" fill-opacity="0.5"/><rect y="76" width="240" height="18" rx="9" fill="url(#ck)"/><rect y="76" width="240" height="18" rx="9" fill="url(#fade)"/><circle cx="120" cy="85" r="11" fill="#fff" stroke="#1b1d22" stroke-width="3"/><text x="120" y="116" text-anchor="middle" fill="#1b1d22">비침 50%</text></svg>`,
    attrs: [['alpha', '비침까지 고르게 해요'], ['colorspace="limited-srgb"', '보통 색 범위 (초깃값)'], ['colorspace="display-p3"', '더 진한 색까지 고르는 넓은 범위']],
    see: ['input-color', 'input-range', 'css:opacity', 'css:fn-color', 'css:mq-color-gamut', 'js:make-color-picker'],
    kw: '알파 투명도 투명한 색 불투명도 컬러 피커 color picker rgba 디스플레이 P3 넓은 색',
    mdn: 'Web/HTML/Element/input/color',
  },
  {
    id: 'attr-ol-type', name: 'type', ko: '번호의 생김새', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'ol 태그에 적어서 번호를 1, 2, 3 대신 a, b, c 나 로마 숫자로 바꿔요. 글에서 ‘b 항목’ 처럼 번호를 가리켜 말할 때 써요.',
    pro: '값은 1, a, A, i, I 다섯뿐이고 대소문자를 가려요. 그 밖의 값은 무시되고 숫자로 나와요. 브라우저가 CSS 의 list-style-type 으로 바꿔 주는 것이라서, CSS 를 따로 적으면 CSS 가 이겨요. 번호의 꼴이 뜻의 한 부분인 약관이나 시험 문제에는 type 을, 보기 좋게 꾸미는 것이면 CSS 를 써요.',
    tips: ['type="가" 는 듣지 않아요. 가, 나, 다로 매기려면 CSS 의 list-style-type: hangul 을 쓰는데, 파이어폭스에서는 -moz-hangul 이라고 적어야 들어요.', 'start 는 type="a" 여도 숫자로 적어요. c 부터 세려면 start="3" 이에요.', 'ul 과 li 에 적는 type 은 옛 방식이에요. 점의 모양은 CSS 로 바꿔요.'],
    code: `<div class="row">
  <ol type="1"><li>서울<li>부산</ol>
  <ol type="a"><li>서울<li>부산</ol>
  <ol type="A"><li>서울<li>부산</ol>
  <ol type="i"><li>서울<li>부산</ol>
  <ol type="I"><li>서울<li>부산</ol>
</div>`,
    css: `.row {
  display: grid;
  grid-template-columns: repeat(3, 80px);
}
ol {
  margin: 0 0 8px;
  padding-left: 28px;
}
li::marker {
  color: #b3400a;
  font-weight: bold;
}`,
    attrs: [['1', '숫자 (초깃값)', '1, 2, 3'], ['a', '영어 소문자', 'a, b, c'], ['A', '영어 대문자', 'A, B, C'], ['i', '로마 숫자 소문자', 'i, ii, iii'], ['I', '로마 숫자 대문자', 'I, II, III']],
    see: ['ol', 'attr-li-value', 'attr-reversed-start', 'css:list-style-type', 'css:marker-korean-formal', 'li'],
    kw: '번호 모양 알파벳 목록 로마 숫자 abc 목록 가나다 번호 바꾸기 소문자 대문자 순서 목록',
    mdn: 'Web/HTML/Element/ol#type',
  },
  {
    id: 'attr-li-value', name: 'value', ko: '한 줄의 번호 정하기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'ol 안의 li 에 적어서 그 줄의 번호를 직접 정해요. 공동 2위가 둘이라 다음이 4위인 순위표처럼, 번호가 하나씩 늘지 않을 때 써요.',
    pro: '정수만 적고 0 과 음수도 돼요. 다음 줄은 그 번호에서 1 씩 이어 세고, reversed 목록이면 1 씩 줄어요. 소수는 버림해서 읽고, 숫자로 시작하지 않는 값은 무시해요. 번호의 꼴은 ol 의 type 을 따라서, type="a" 에서 value="3" 은 c 로 나와요. JS 의 li.value 는 속성이 없으면 화면의 번호가 아니라 0 을 돌려줘요.',
    tips: ['목록이 중간에 끊겼다 이어지는 것이면 첫 li 의 value 보다 ol 의 start 가 알맞아요.', '줄을 끼워 넣거나 지우면 적어 둔 번호를 손으로 고쳐야 해요. 꼭 필요한 줄에만 적어요.', 'ul 의 점에는 보이는 것이 없어요. 번호가 있는 ol 에 적어요.'],
    code: `<p>비가 많이 온 도시</p>
<ol>
  <li>제주 42mm</li>
  <li value="2">부산 30mm</li>
  <li value="2">강릉 30mm</li>
  <li value="4">서울 12mm</li>
</ol>`,
    css: `ol { font-size: 18px; }
li[value="2"] { background: #ffd65a; }`,
    see: ['li', 'ol', 'attr-reversed-start', 'attr-ol-type', 'make-ranking', 'css:counter-set'],
    kw: '번호 건너뛰기 공동 순위 동점 순위표 번호 직접 목록 번호 바꾸기 중간 번호 li 번호',
    mdn: 'Web/HTML/Element/li#value',
  },
  {
    id: 'target-blank', name: 'target="_blank" · "_self"', ko: '새 탭 링크 표시하기', cat: 'eattr', lv: 2, kind: 'attr',
    easy: '_blank 는 누를 때마다 새 탭을 열고, _self 는 지금 탭에서 열어요. 새 탭으로 가는 링크는 누르기 전에 알 수 있게 표시를 붙여요.',
    pro: '링크에 target 이 없으면 base 태그의 target 을 따라요. 그래서 base target="_blank" 로 모든 링크를 새 탭으로 돌린 페이지에서는, 제자리에서 열 링크에 _self 를 적어요. _self 를 적을 일은 거의 이때뿐이에요. _blank 로 연 탭은 window.opener 가 null 이라서 원래 탭을 건드리지 못해요. 어디서 왔는지(Referer)까지 숨기려면 rel="noreferrer" 를 더해요.',
    tips: ['화살표 그림만 붙이면 낭독기는 몰라요. 새 탭이라는 글도 함께 넣어요.', 'JS 의 window.open 은 누른 직후가 아니면 막혀요. 새 탭을 여는 일은 링크에 맡기는 편이 확실해요.', '게시판 글처럼 남이 쓴 링크를 새 탭으로 열 때도 noopener 가 저절로 붙어요. target 에 이름을 지으면 안 붙어요.'],
    code: `<p>
  <a href="weather.svg" target="_blank">
    제주 날씨 <span class="tag">새 탭</span>
  </a>
</p>
<p>
  <a href="mountain.svg" target="_self">한라산 사진</a>
</p>`,
    view: `<svg width="240" height="118" ${FONT} font-size="13"><rect y="26" width="240" height="92" rx="4" fill="#fff" stroke="#8a90a0"/><path d="M4 27V8q0-6 6-6h84q6 0 6 6v19z" fill="#fff" stroke="#8a90a0"/><path d="M106 27V8q0-6 6-6h92q6 0 6 6v19z" fill="#3451c6"/><text x="52" y="19" text-anchor="middle" fill="#1b1d22">나의 여행</text><text x="158" y="19" text-anchor="middle" font-weight="700" fill="#fff">+ 제주 날씨</text><a href="weather.svg"><text x="14" y="62" font-size="15" fill="#3451c6" text-decoration="underline">제주 날씨</text></a><rect x="84" y="47" width="50" height="21" rx="10" fill="#ffd65a"/><text x="109" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#1b1d22">새 탭</text><a href="mountain.svg"><text x="14" y="98" font-size="15" fill="#3451c6" text-decoration="underline">한라산 사진</text></a></svg>`,
    css: `.tag {
  padding: 2px 8px;
  border-radius: 10px;
  background: #ffd65a;
  color: #1b1d22;
  font-size: 12px;
}`,
    see: ['attr-target', 'vs-target', 'target-named', 'base', 'idea-link-safety', 'css:pick-blank-link'],
    kw: '타깃 블랭크 새창링크 새탭링크 새 탭에서 열기 외부 링크 아이콘 blank self noopener',
    mdn: 'Web/HTML/Element/a#target',
  },
  {
    id: 'target-top', name: 'target="_parent" · "_top"', ko: '창 밖으로 열기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'iframe 안에 든 페이지의 링크를 창 안이 아니라 바깥 페이지에서 열어요. _parent 는 한 겹 바깥, _top 은 맨 바깥 탭 전체예요.',
    pro: '창이 한 겹이면 둘은 같은 곳을 가리키고, 창 속에 창이 있을 때만 달라요. iframe 안이 아니면 둘 다 _self 와 같아요. 바깥 페이지가 sandbox 를 적었다면 allow-top-navigation 이나 allow-top-navigation-by-user-activation 을 풀어 줘야 _top 이 들어요. 남의 사이트에 끼워 넣는 위젯이나 결제 창이 끝난 뒤 전체 화면으로 넘길 때 써요.',
    tips: ['창 안에 사이트가 통째로 또 뜬다면 링크에 _top 이 빠졌는지 봐요.', '이 실행 창은 바깥으로 나가는 링크를 막아 둬서 _parent 를 눌러도 그대로예요. 내 페이지에서 눌러 봐요.'],
    code: `<iframe title="날씨 위젯" width="240" height="110"
  srcdoc="
    <p><a href='weather.svg'>이 창 안에서 보기</a></p>
    <p><a href='weather.svg' target='_parent'>한 겹 밖에서 보기</a></p>
    <p><a href='weather.svg' target='_top'>탭 전체로 보기</a></p>
  "></iframe>`,
    view: `<svg width="240" height="136" ${FONT} font-size="14" font-weight="700"><rect x="1.5" y="1.5" width="237" height="133" rx="6" fill="#ffd65a" stroke="#8a6a00" stroke-width="3"/><text x="12" y="23" fill="#1b1d22">_top 탭 전체</text><rect x="16" y="33" width="208" height="90" rx="5" fill="#a9d0b4" stroke="#2f5d3b" stroke-width="3"/><text x="28" y="55" fill="#1b1d22">_parent 한 겹 밖</text><rect x="32" y="65" width="176" height="46" rx="4" fill="#fff" stroke="#3451c6" stroke-width="3"/><text x="44" y="93" fill="#3451c6">_self 이 창 안</text></svg>`,
    attrs: [['_parent', '이 창을 품은 바로 바깥 페이지'], ['_top', '가장 바깥 페이지. 탭 전체가 바뀌어요']],
    see: ['attr-target', 'iframe', 'attr-sandbox', 'sandbox-scripts', 'target-named', 'idea-iframe-safety'],
    kw: '타깃 탑 페어런트 parent top 아이프레임 밖으로 iframe 링크 전체 화면으로 이동 부모 창 창 안에 또 뜸',
    mdn: 'Web/HTML/Element/a#target',
  },
  {
    id: 'target-named', name: 'target="이름"', ko: '같은 창 다시 쓰기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'target 에 이름을 지어 적으면 그 이름의 창에서 링크가 열려요. 링크 여럿이 창 하나를 돌려 쓰게 하거나, 페이지 속 iframe 의 내용을 바꿀 때 써요.',
    pro: 'iframe 의 name 과 같으면 그 창에 열려요. 그런 이름이 없으면 새 탭을 만들어 이름을 붙이고, 다음부터 같은 이름의 링크는 그 탭을 다시 써요. 대소문자를 가리고, 밑줄로 시작하는 이름은 쓰지 않아요. _blank 와 달리 새로 연 탭에 window.opener 가 남아서, 열린 페이지가 원래 탭의 주소를 바꿀 수 있어요.',
    tips: ['남의 사이트를 이름 지은 탭에 열지 않아요. rel="noopener" 를 붙이면 안전하지만 누를 때마다 새 탭이 생겨요.', 'iframe 에 id 만 적으면 이어지지 않아요. name 이 있어야 해요.', '이 실행 창은 링크를 따라가지 않아요. 내 페이지로 옮기면 아래 창의 그림이 바뀌어요.'],
    code: `<nav>
  <a href="mountain.svg" target="screen">산</a>
  <a href="night.svg" target="screen">밤</a>
  <a href="weather.svg" target="screen">날씨</a>
</nav>
<iframe name="screen" title="고른 그림" src="mountain.svg"
  width="180" height="120"></iframe>`,
    view: `<style>.tabs { display: flex; gap: 6px; margin-bottom: 6px } .tabs a { flex: 1; padding: 3px 0; border-radius: 5px; background: #e6e9f0; color: #1b1d22; font-size: 13px; text-align: center; text-decoration: none } .tabs .on { background: #3451c6; color: #fff } .scr { width: 200px; border: 2px solid #3451c6; border-radius: 5px; font-size: 12px } .scr img { display: block; width: 196px; height: 84px; object-fit: cover }</style>
<div class="tabs"><a class="on" href="mountain.svg">산</a><a href="night.svg">밤</a><a href="weather.svg">날씨</a></div>
<div class="scr"><img src="mountain.svg" alt="">&nbsp;name="screen"</div>`,
    see: ['attr-target', 'target-blank', 'attr-name', 'iframe', 'attr-formtarget', 'js:window-open'],
    kw: '타깃 이름 네임드 창 재사용 같은 탭에 열기 iframe 안에 링크 열기 왼쪽 메뉴 오른쪽 내용 프레임',
    mdn: 'Web/HTML/Element/a#target',
  },
  {
    id: 'inputmode-numeric', name: 'inputmode="numeric" · "tel"', ko: '숫자 자판 띄우기', cat: 'eattr', lv: 2, kind: 'attr', since: 2021,
    easy: '휴대폰에서 숫자만 큼직하게 있는 자판을 띄워요. 인증 번호, 카드 번호처럼 셈하지 않는 숫자에는 numeric, 전화번호에는 tel 을 써요.',
    pro: 'tel 자판에는 숫자와 함께 *, #, + 처럼 전화에 쓰는 키가 있어요. numeric 자판에는 대개 소수점이 없어요. type="number" 는 1e5 도 받고 위아래 단추도 붙어서, 셈할 수량이 아니면 type="text" 에 inputmode="numeric" 이 알맞아요. 전화번호는 type="tel" 만 적어도 전화 자판이 뜨니 inputmode 를 따로 적지 않아요.',
    tips: ['문자로 받은 인증 번호 칸에는 autocomplete="one-time-code" 를 함께 적어요. 자판 위에 번호가 바로 떠요.', '자판만 숫자일 뿐 글자를 붙여 넣을 수 있어요. pattern 으로 꼴을 함께 정해요.', '생김새와 키의 차례는 휴대폰과 자판 앱마다 달라요.'],
    code: `<label for="code">문자로 받은 번호 여섯 자리</label>
<input id="code" name="code" inputmode="numeric"
  pattern="[0-9]{6}" maxlength="6" autocomplete="one-time-code">`,
    view: board('481 205', [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], ['', '0', '지움']], ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']),
    see: ['attr-inputmode', 'inputmode-decimal', 'vs-number-tel', 'input-tel', 'auto-one-time-code', 'make-otp'],
    kw: '인풋모드 숫자 키패드 숫자 키보드 휴대폰 숫자만 인증번호 전화 자판 카드번호 모바일 뉴메릭',
    mdn: 'Web/HTML/Global_attributes/inputmode',
  },
  {
    id: 'inputmode-decimal', name: 'inputmode="decimal"', ko: '소수점 있는 자판', cat: 'eattr', lv: 2, kind: 'attr', since: 2021,
    easy: '숫자 자판에 소수점 키를 더해서 띄워요. 거리 12.5km, 몸무게, 환율처럼 소수를 적는 칸에 써요.',
    pro: '소수점 키가 마침표일지 쉼표일지는 휴대폰의 언어와 지역이 정해요. 독일어처럼 쉼표를 소수점으로 쓰는 곳에서는 12,5 로 들어올 수 있어요. 그래서 type="text" 로 받았다면 쉼표를 마침표로 바꾼 뒤에 숫자로 바꿔요. type="number" 를 쓰면 값은 늘 마침표로 와요. 이때 소수를 받으려면 step="0.1" 이나 step="any" 를 함께 적어요.',
    tips: ['빼기 키가 없는 자판이 많아요. 영하의 기온을 받는 칸이면 영상과 영하를 고르는 칸을 따로 둬요.', '소수가 필요 없는 수량에는 numeric 을 써요. 소수점 키가 있으면 잘못 누르기 쉬워요.'],
    code: `<label for="km">걸은 거리 (km)</label>
<input id="km" name="km" inputmode="decimal"
  pattern="[0-9]+([.,][0-9]+)?" placeholder="예: 12.5">`,
    view: board('12.5', [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], ['.', '0', '지움']], ['.']),
    see: ['attr-inputmode', 'inputmode-numeric', 'input-number', 'attr-step', 'js:number-convert', 'attr-pattern'],
    kw: '데시멀 소수점 키보드 소수 입력 점 없는 자판 숫자 키패드 소수점 안 나옴 콤마 거리 무게',
    mdn: 'Web/HTML/Global_attributes/inputmode',
  },
  {
    id: 'inputmode-email', name: 'inputmode="email" · "url"', ko: '골뱅이 있는 자판', cat: 'eattr', lv: 2, kind: 'attr', since: 2021,
    easy: 'email 은 @ 와 마침표가, url 은 빗금과 마침표가 바로 보이는 자판을 띄워요. ‘아이디 또는 이메일’ 처럼 둘 다 받는 칸에 알맞아요.',
    pro: '메일만 받는 칸이면 type="email" 이 먼저예요. 자판도 바뀌고 꼴도 검사해 줘요. 그런데 type="email" 은 @ 가 없는 아이디를 막아요. 그래서 둘 다 받는 로그인 칸은 type="text" 에 inputmode="email" 을 적어요. url 도 같아서, 주소와 찾을 말을 함께 받는 칸이면 type="url" 대신 inputmode="url" 을 써요.',
    tips: ['type="text" 라서 첫 글자가 대문자로 켜지기도 해요. autocapitalize="none" 을 함께 적어요.', '맞춤법 밑줄도 거슬려요. spellcheck="false" 로 꺼 둬요.'],
    code: `<label for="who">아이디 또는 이메일</label>
<input id="who" name="who" inputmode="email"
  autocomplete="username" autocapitalize="none" spellcheck="false">
<label for="site">블로그 주소 또는 이름</label>
<input id="site" name="site" inputmode="url" autocapitalize="none">`,
    view: board('bom@example.com', [['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'], ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'], ['z', 'x', 'c', 'v', 'b', 'n', 'm'], ['123', '@', '빈칸', '.', '이동']], ['@', '.']),
    css: `input {
  display: block;
  margin-bottom: 8px;
}`,
    see: ['attr-inputmode', 'input-email', 'input-url', 'auto-username', 'attr-autocapitalize', 'attr-spellcheck'],
    kw: '이메일 키보드 골뱅이 앳 자판 메일 자판 주소 자판 슬래시 닷컴 로그인 칸 아이디 이메일 겸용',
    mdn: 'Web/HTML/Global_attributes/inputmode',
  },
  {
    id: 'inputmode-none', name: 'inputmode="none"', ko: '화면 자판 안 띄우기', cat: 'eattr', lv: 3, kind: 'attr', since: 2021,
    easy: '칸을 눌러도 휴대폰 자판이 올라오지 않아요. 페이지에 숫자판이나 달력을 직접 만들어 뒀을 때, 자판이 그 위를 가리지 않게 해요.',
    pro: 'readonly 와 달리 칸은 그대로 살아 있어요. 초점과 커서가 있고, 이어진 진짜 키보드나 바코드 읽개로는 적을 수 있고, 붙여넣기와 폼 검사도 돼요. 화면 자판만 안 뜨니까 대신 적을 방법을 페이지가 꼭 줘야 해요. JS 로 value 를 바꾸면 input 이벤트가 일어나지 않아요. 다른 코드가 그 이벤트를 기다린다면 직접 일으켜요.',
    tips: ['직접 만든 숫자판이 보이기 전에는 적지 않아요. JS 가 안 돌면 아무것도 적을 수 없어요.', '숫자판의 단추에는 type="button" 을 꼭 적어요. 빼면 누를 때 폼이 보내져요.', '숫자만 받으면 되는 보통 칸은 inputmode="numeric" 이 더 편해요. 손에 익은 자판이니까요.'],
    code: `<label for="pin">사물함 번호</label>
<input id="pin" inputmode="none" maxlength="4" autocomplete="off">
<div id="pad">
  <button type="button">1</button>
  <button type="button">2</button>
  <button type="button">3</button>
</div>
<script>
  const pin = document.querySelector('#pin');
  document.querySelector('#pad').addEventListener('click', (e) => {
    const key = e.target.closest('button');
    if (key && pin.value.length < 4) pin.value += key.textContent;
  });
</script>`,
    view: `<svg width="240" height="140" ${FONT}><rect x="1" y="1" width="238" height="138" rx="12" fill="#eceef3" stroke="#1b1d22" stroke-width="2"/><rect x="14" y="12" width="212" height="28" rx="5" fill="#fff" stroke="#3451c6" stroke-width="2"/><text x="24" y="32" font-size="16" fill="#1b1d22">213</text><path d="M54 17v18" stroke="#3451c6" stroke-width="2"/><g fill="#1b1d22"><circle cx="60" cy="74" r="22"/><circle cx="120" cy="74" r="22"/><circle cx="180" cy="74" r="22"/></g><g fill="#fff" font-size="20" font-weight="700" text-anchor="middle"><text x="60" y="81">1</text><text x="120" y="81">2</text><text x="180" y="81">3</text></g><text x="120" y="124" text-anchor="middle" font-size="13" font-weight="700" fill="#b3400a">휴대폰 자판은 안 떠요</text></svg>`,
    css: `button {
  width: 44px;
  height: 44px;
  margin-top: 8px;
}`,
    see: ['attr-inputmode', 'attr-readonly', 'attr-virtualkeyboardpolicy', 'inputmode-numeric', 'js:virtual-keyboard', 'js:barcode-detector'],
    kw: '키보드 안 뜨게 자판 숨기기 가상 키보드 막기 키패드 직접 만들기 바코드 스캐너 모바일 키보드 가림',
    mdn: 'Web/HTML/Global_attributes/inputmode',
  },
  {
    id: 'accept-image', name: 'accept="image/*"', ko: '사진만 고르게 하기', cat: 'eattr', lv: 2, kind: 'attr',
    easy: '파일 고르는 창에서 사진과 그림만 고를 수 있게 해요. 휴대폰에서는 사진첩이나 카메라로 바로 이어지기도 해요.',
    pro: 'image/* 에는 JPG, PNG 뿐 아니라 GIF, SVG, HEIC 도 들어가요. 서버가 다룰 수 있는 것만 받으려면 image/jpeg, image/png, image/webp 처럼 하나씩 적어요. 고른 사진은 올리기 전에 URL.createObjectURL(파일) 로 만든 주소를 img 에 넣어 바로 보여 줘요. 다 쓴 주소는 URL.revokeObjectURL 로 놓아 줘요.',
    tips: ['SVG 안에는 스크립트가 들 수 있어요. 남이 올린 것을 보여 줄 사이트라면 SVG 는 빼는 편이 안전해요.', '아이폰 사진은 HEIC 로 올 수 있어요. 크롬에서는 그대로 안 보이니 서버에서 JPG 로 바꿔요.', '사진에는 찍은 곳의 위치가 들어 있을 수 있어요. 공개하기 전에 서버에서 지워요.'],
    code: `<label for="photo">여행 사진</label>
<input id="photo" type="file" accept="image/*">
<p><img id="show" alt="" width="160"></p>
<script>
  const show = document.querySelector('#show');
  document.querySelector('#photo').addEventListener('change', (e) => {
    const file = e.target.files[0];
    URL.revokeObjectURL(show.src);
    if (!file) return;
    show.src = URL.createObjectURL(file);
    show.alt = \`고른 사진: \${file.name}\`;
  });
</script>`,
    view: `<svg width="240" height="136" ${FONT}><rect width="240" height="136" rx="8" fill="#eceef3"/><text x="12" y="20" font-size="13" font-weight="700" fill="#1b1d22">사진 고르기</text>${[['#bfd7ff', '#4f7a5a', '#ffd65a'], ['#1f2a5c', '#0f1738', '#f4f1d0'], ['#ffd9b8', '#3451c6', '#ff9a5a'], ['#cfe8f7', '#8a6a4a', '#fff'], ['#e8d8ff', '#5d4a8a', '#ffd65a'], ['#bfe6cf', '#2f5d3b', '#fff']].map(([sky, hill, sun], i) => `<g transform="translate(${12 + (i % 3) * 73} ${30 + Math.floor(i / 3) * 50})"><rect width="68" height="45" fill="${sky}"/><circle cx="50" cy="13" r="6" fill="${sun}"/><path d="M0 45 22 18 38 36 50 25 68 45Z" fill="${hill}"/>${i === 1 ? '<rect x="1.5" y="1.5" width="65" height="42" fill="none" stroke="#ff7a00" stroke-width="4"/><circle cx="12" cy="12" r="8" fill="#ff7a00"/><path d="M8 12l3 3 5-6" fill="none" stroke="#fff" stroke-width="2"/>' : ''}</g>`).join('')}</svg>`,
    see: ['attr-accept', 'input-file', 'attr-capture', 'accept-media', 'js:blob-file', 'js:file-info'],
    kw: '이미지만 업로드 사진만 올리기 사진 첨부 갤러리 카메라 미리보기 jpg png heic 이미지 파일 제한',
    mdn: 'Web/HTML/Attributes/accept',
  },
  {
    id: 'accept-media', name: 'accept="video/*" · "audio/*"', ko: '영상 · 소리만 고르기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: '파일 고르는 창에서 video/* 는 영상만, audio/* 는 소리 파일만 고르게 해요. 여행 영상이나 녹음 파일을 받는 칸에 써요.',
    pro: '고를 수 있다고 브라우저가 틀 수 있는 것은 아니에요. 영상 파일의 속 꼴(코덱)은 여러 가지라서, video.canPlayType(file.type) 로 틀 수 있을지 먼저 물어봐요. 영상은 크기가 커서 file.size 를 보고 올리기 전에 알려 주는 편이 좋아요. 길이는 video 에 넣은 뒤 loadedmetadata 이벤트에서 duration 으로 읽어요.',
    tips: ['아이폰의 사파리는 accept 에서 audio/* 를 지원하지 않아요. 소리를 받는 칸은 아이폰으로도 꼭 눌러 봐요.', '휴대폰 영상은 1분에 100MB 가 넘기도 해요. 받을 수 있는 크기를 칸 옆에 적어 둬요.', '서버에도 받을 수 있는 크기의 한도가 있어요. 큰 파일만 실패하면 그 설정부터 봐요.'],
    code: `<p>
  <label for="clip">여행 영상</label>
  <input id="clip" type="file" accept="video/*">
</p>
<p>
  <label for="voice">파도 소리</label>
  <input id="voice" type="file" accept="audio/*">
</p>
<p id="size">파일을 고르면 크기를 알려 줘요.</p>
<script>
  document.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const mb = (file.size / 1024 / 1024).toFixed(1);
    document.querySelector('#size').textContent = \`\${mb}MB\`;
  });
</script>`,
    view: `<svg width="240" height="130" ${FONT} font-size="13"><rect width="240" height="60" rx="6" fill="#1b1d22"/><g fill="#fff">${[8, 24, 40, 56, 72, 88].map((x) => `<rect x="${x}" y="5" width="8" height="6"/><rect x="${x}" y="49" width="8" height="6"/>`).join('')}</g><rect x="8" y="15" width="88" height="30" fill="#ff9a5a"/><path d="M44 21v18l16-9z" fill="#fff"/><text x="110" y="27" font-weight="700" fill="#fff">바다.mp4</text><text x="110" y="46" fill="#d5d9e2">video/* 0:12</text><rect y="70" width="240" height="60" rx="6" fill="#dcefe2"/><g fill="#2f5d3b">${[10, 24, 38, 18, 44, 30, 14, 36, 22, 8].map((h, i) => `<rect x="${8 + i * 9}" y="${100 - h / 2}" width="5" height="${h}" rx="2"/>`).join('')}</g><text x="110" y="97" font-weight="700" fill="#1b1d22">파도 소리.m4a</text><text x="110" y="116" fill="#3d4a41">audio/* 0:47</text></svg>`,
    see: ['attr-accept', 'accept-image', 'input-file', 'attr-capture', 'idea-media-formats', 'js:media-recorder'],
    kw: '동영상 업로드 영상만 올리기 음성 파일 녹음 파일 mp3 mp4 용량 제한 비디오 오디오 첨부',
    mdn: 'Web/HTML/Attributes/accept',
  },
  {
    id: 'accept-extension', name: 'accept=".pdf,.hwp"', ko: '확장자로 고르기', cat: 'eattr', lv: 2, kind: 'attr',
    easy: '점을 붙인 확장자를 쉼표로 이어 적으면 그 파일만 고르게 해요. 한글 문서처럼 종류 이름이 제각각인 파일은 확장자로 적는 편이 확실해요.',
    pro: '확장자는 대소문자를 가리지 않아서 .pdf 하나로 일정.PDF 도 골라요. hwp 는 브라우저마다 종류를 다르게 알려 줘요. 같은 파일도 file.type 이 application/x-hwp 이거나 빈 글자예요. 그래서 file.type 으로 거르면 멀쩡한 한글 문서가 막히기도 해요. 고른 뒤에 볼 때는 file.name 의 끝을 보고, 마지막 확인은 서버가 해요.',
    tips: ['점을 빼고 pdf 라고 적으면 바른 값이 아니라서 거르지 못해요.', '요즘 한글은 .hwpx 로도 저장해요. .hwp 만 적으면 빠져요.', 'PC 의 고르는 창에는 모든 파일을 보여 주는 메뉴가 있기도 해요. 다른 파일도 들어온다고 보고 확인해요.'],
    code: `<label for="plan">여행 계획서 (PDF, 한글)</label>
<input id="plan" type="file" accept=".pdf,.hwp,.hwpx">
<p id="out">아직 고르지 않았어요.</p>
<script>
  document.querySelector('#plan').addEventListener('change', (e) => {
    const name = e.target.files[0]?.name ?? '';
    const ok = /\\.(pdf|hwpx?)$/i.test(name);
    document.querySelector('#out').textContent = ok
      ? \`\${name} 을 받았어요.\`
      : 'PDF 나 한글 파일을 골라 주세요.';
  });
</script>`,
    view: `<svg width="240" height="136" ${FONT} font-size="13"><rect x="1" y="1" width="238" height="134" rx="6" fill="#fff" stroke="#8a90a0"/><rect x="2" y="35" width="236" height="26" fill="#dbe1ff"/>${[['계획.pdf', '#c0361a', 1], ['예산.hwp', '#2563b8', 1], ['예약.hwpx', '#2563b8', 1], ['바다.jpg', '#8a90a0', 0], ['지도.zip', '#8a90a0', 0]].map(([n, c, on], i) => `<g opacity="${on ? 1 : 0.4}"><path d="M14 ${13 + i * 26}h9l4 4v12H14z" fill="${c}"/><text x="38" y="${27 + i * 26}" fill="#1b1d22">${n}</text><text x="226" y="${27 + i * 26}" text-anchor="end" fill="#545b68">${on ? '고를 수 있어요' : '흐려요'}</text></g>`).join('')}</svg>`,
    see: ['attr-accept', 'input-file', 'accept-image', 'why-file-upload', 'js:find-file-ext', 'js:file-info'],
    kw: '확장자 제한 pdf만 올리기 한글 파일 hwp hwpx 첨부파일 형식 엑셀 문서만 파일 형식 제한',
    mdn: 'Web/HTML/Attributes/accept',
  },
  {
    id: 'pattern-korean', name: 'pattern="[가-힣]{2,}"', ko: '한글 이름만 받기', cat: 'eattr', lv: 2, kind: 'attr',
    easy: '이름 칸에 완성된 한글만 두 글자부터 받아요. ㅋㅋ 처럼 자음만 적거나 영어, 숫자, 빈칸이 섞이면 보내지지 않아요.',
    pro: '가-힣 은 가 부터 힣 까지 완성된 글자 11,172개예요. ㄱ 이나 ㅏ 같은 낱자는 이 안에 없어요. 맥의 파일 이름에서 복사한 한글은 겉보기는 같아도 낱자로 풀려 있을 수 있고, 그러면 맞지 않아요. 이때는 JS 의 normalize() 로 합친 뒤 넣어요. 낱자까지 받으려면 \\p{Script=Hangul} 을 써요.',
    tips: ['{2,4} 처럼 위쪽을 막지 않아요. 다섯 자가 넘는 이름도 있어요.', '한국에 사는 외국인은 영어 이름만 있기도 해요. 꼭 한글이어야 하는 칸인지 먼저 생각해요.', 'title 에 ‘한글로 적어요’ 처럼 풀어 적어요. 안내 풍선에 함께 뜨기도 해요.'],
    code: `<label>
  가람 <input value="가람" pattern="[가-힣]{2,}" title="한글만">
</label>
<label>
  낱자 <input value="봄ㅋㅋ" pattern="[가-힣]{2,}" title="한글만">
</label>
<label>
  영어 <input value="Haneul" pattern="[가-힣]{2,}" title="한글만">
</label>`,
    css: `label {
  display: block;
  margin-bottom: 6px;
}
input {
  width: 110px;
  border: 3px solid;
  font-size: 16px;
}
input:valid { border-color: #4f7a5a; }
input:invalid { border-color: #b3400a; }
label:has(:valid)::after { content: ' 맞아요'; }
label:has(:invalid)::after { content: ' 막혀요'; }`,
    see: ['attr-pattern', 'pattern-english', 'attr-title', 'js:find-korean-only', 'js:find-jamo', 'js:string-normalize'],
    kw: '한글만 입력 이름 유효성 검사 한글 정규식 자음 막기 초성 가-힣 이름 칸 패턴',
    mdn: 'Web/HTML/Attributes/pattern',
  },
  {
    id: 'pattern-phone', name: 'pattern="01[016789]-?…"', ko: '휴대폰 번호 받기', cat: 'eattr', lv: 2, kind: 'attr',
    easy: '휴대폰 번호의 꼴인지 확인해요. 하이픈 뒤에 ? 를 붙여 두면 010-1234-5678 도, 붙여 쓴 01012345678 도 모두 받아요.',
    pro: 'type="tel" 은 자판만 바꾸고 꼴은 검사하지 않아서 pattern 을 함께 적어요. 하이픈은 대괄호 밖에 둬요. [0-9-] 처럼 안에 그냥 적으면 정규식 전체가 틀린 것이 되고, 브라우저는 검사를 통째로 건너뛰어 무엇이든 통과시켜요. 안에 꼭 넣으려면 [0-9\\-] 로 적어요. 02 나 031 로 시작하는 집 전화까지 받으려면 앞자리를 0[0-9]{1,2} 로 넓혀요.',
    tips: ['빈칸으로 띄어쓴 010 1234 5678 은 막혀요. 하이픈 자리를 [\\- ]? 로 바꾸면 받을 수 있어요.', '저장하기 전에 서버에서 숫자만 남겨요. 꼴이 섞이면 같은 번호를 다른 사람으로 봐요.', '꼴만 봐요. 진짜 그 사람의 번호인지는 문자로 확인해요.'],
    code: `<form action="#">
  <label for="phone">휴대폰 번호</label>
  <input id="phone" name="phone" type="tel" autocomplete="tel"
    pattern="01[016789]-?[0-9]{3,4}-?[0-9]{4}"
    title="010-1234-5678 처럼 적어요" required>
  <button type="submit">확인</button>
</form>`,
    view: `<svg width="240" height="110" ${FONT} text-anchor="middle"><g font-size="22" font-weight="700"><rect x="0" y="6" width="58" height="40" rx="5" fill="#ffd65a"/><text x="29" y="34" fill="#1b1d22">010</text><text x="68" y="33" fill="#545b68">-</text><rect x="78" y="6" width="74" height="40" rx="5" fill="#3451c6"/><text x="115" y="34" fill="#fff">1234</text><text x="160" y="33" fill="#545b68">-</text><rect x="168" y="6" width="72" height="40" rx="5" fill="#4f7a5a"/><text x="204" y="34" fill="#fff">5678</text></g><g font-family="monospace" font-size="11" font-weight="700" fill="#1b1d22"><text x="31" y="66">01[01…]</text><text x="115" y="66">[0-9]{3,4}</text><text x="204" y="66">[0-9]{4}</text></g><text x="120" y="98" font-size="14" fill="#2f5d3b" font-weight="700">01012345678 도 맞아요</text></svg>`,
    see: ['attr-pattern', 'input-tel', 'inputmode-numeric', 'js:find-phone', 'js:make-phone-input', 'js:regex-v-flag'],
    kw: '휴대폰번호 유효성 검사 핸드폰 번호 정규식 하이픈 자동 전화번호 형식 010 패턴 안먹힘',
    mdn: 'Web/HTML/Attributes/pattern',
  },
  {
    id: 'pattern-zip', name: 'pattern="[0-9]{5}"', ko: '우편번호 다섯 자리', cat: 'eattr', lv: 2, kind: 'attr',
    easy: '숫자 다섯 개가 딱 맞아야 통과해요. 2015년 8월부터 우편번호가 여섯 자리에서 다섯 자리로 바뀌어서, 옛 번호를 적으면 막혀요.',
    pro: '{5} 는 앞의 것이 정확히 다섯 번이라는 뜻이고, 값 전체를 견주니 여섯 개여도 막혀요. \\d{5} 로 적어도 같아요. \\d 는 0 부터 9 만 뜻해서 전각 숫자 １２３ 은 막아요. 서울의 번호는 0 으로 시작해요. JS 에서 Number 로 바꾸면 01234 가 1234 가 되니 글자 그대로 저장해요.',
    tips: ['maxlength="5" 를 함께 적으면 여섯째 글자는 아예 안 들어가요. 붙여 넣은 옛 번호가 잘린 채 통과할 수도 있어요.', 'autocomplete="postal-code" 를 적으면 저장해 둔 번호를 브라우저가 채워 줘요.', '엑셀로 내보내면 앞의 0 이 사라지기 쉬워요. 그 칸을 글자로 정해 둬요.'],
    code: `<form action="#">
  <label for="zip">우편번호</label>
  <input id="zip" name="zip" inputmode="numeric"
    pattern="[0-9]{5}" title="숫자 다섯 자리"
    autocomplete="postal-code" required>
  <button type="submit">확인</button>
</form>`,
    view: `<svg width="240" height="112" ${FONT} text-anchor="middle">${[...'03051'].map((n, i) => `<rect x="${8 + i * 46}" y="4" width="40" height="50" rx="5" fill="#fff" stroke="#3451c6" stroke-width="3"/><text x="${28 + i * 46}" y="39" font-size="27" font-weight="700" fill="#1b1d22">${n}</text>`).join('')}<text x="120" y="98" font-size="20" fill="#8a4a30" text-decoration="line-through">110-122</text></svg>`,
    see: ['attr-pattern', 'auto-postal-code', 'inputmode-numeric', 'attr-maxlength', 'js:find-zip', 'js:regex-count'],
    kw: '우편번호 유효성 검사 5자리 숫자만 다섯자리 zipcode 집코드 주소 칸 앞자리 0 사라짐',
    mdn: 'Web/HTML/Attributes/pattern',
  },
  {
    id: 'pattern-password', name: 'pattern="(?=.*[0-9]).{8,}"', ko: '비밀번호 규칙 걸기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: '여덟 자 이상이고 숫자가 꼭 들어가야 한다는 규칙을 한 줄로 적어요. (?= ) 조각을 이어 붙이면 영어, 기호 같은 조건을 더할 수 있어요.',
    pro: '(?=.*[0-9]) 는 어딘가에 숫자가 있는지만 미리 보고 자리는 옮기지 않아요. 그래서 여러 개를 앞에 늘어놓아도 뒤의 .{8,} 이 처음부터 다시 길이를 세요. minlength 는 사용자가 고친 값만 보지만 pattern 은 처음부터 들어 있던 값도 봐요. 어느 규칙이 어긋났는지는 따로 알려 주지 않아서, 칸 옆에 규칙을 글로 적어 aria-describedby 로 이어요.',
    tips: ['규칙을 많이 거는 것보다 길게 짓게 하는 편이 더 안전해요.', '기호를 몇 개만 허락하지 않아요. 비밀번호 관리 앱이 만든 값이 막혀요.', 'autocomplete="new-password" 를 적으면 브라우저가 새 비밀번호를 지어 주기도 해요.'],
    code: `<form action="#">
  <label for="pw">새 비밀번호</label>
  <input id="pw" type="password" name="pw" required
    pattern="(?=.*[A-Za-z])(?=.*[0-9]).{8,}"
    autocomplete="new-password" aria-describedby="rule">
  <p id="rule">영어와 숫자를 넣어 여덟 자 이상 지어요.</p>
  <button type="submit">바꾸기</button>
</form>`,
    view: `<svg width="240" height="132" ${FONT} font-size="14"><rect x="1" y="1" width="238" height="32" rx="5" fill="#fff" stroke="#b3400a" stroke-width="2"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<circle cx="${18 + i * 16}" cy="17" r="5" fill="#1b1d22"/>`).join('')}${[['.{8,}', '여덟 자 이상', 1], ['(?=.*[A-Za-z])', '영어 있어요', 1], ['(?=.*[0-9])', '숫자 없어요', 0]].map(([re, t, ok], i) => `<g transform="translate(0 ${44 + i * 30})"><circle cx="11" cy="11" r="10" fill="${ok ? '#4f7a5a' : '#b3400a'}"/><path d="${ok ? 'M6 11l4 4 6-8' : 'M7 7l8 8M15 7l-8 8'}" fill="none" stroke="#fff" stroke-width="2.5"/><text x="28" y="16" fill="#1b1d22">${t}</text><text x="238" y="16" text-anchor="end" font-size="11" font-family="monospace" fill="#545b68">${re}</text></g>`).join('')}</svg>`,
    see: ['attr-pattern', 'input-password', 'idea-password-ux', 'auto-new-password', 'js:find-password', 'js:regex-lookahead'],
    kw: '비밀번호 정규식 영문 숫자 조합 8자 이상 특수문자 포함 비번 규칙 유효성 검사 lookahead 암호',
    mdn: 'Web/HTML/Attributes/pattern',
  },
  {
    id: 'pattern-username', name: 'pattern="[a-z][a-z0-9_]{3,15}"', ko: '아이디 규칙 걸기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: '영어 소문자로 시작하고 소문자, 숫자, 밑줄만 쓴 네 자에서 열여섯 자 아이디만 받아요. 첫 글자의 규칙을 따로 적는 것이 요령이에요.',
    pro: '첫 조각 [a-z] 가 첫 글자를, 뒤의 {3,15} 가 나머지를 맡아서 모두 4~16자예요. pattern 은 대소문자를 가리고, 정규식처럼 i 깃발을 붙일 수 없어요. 대문자도 받으려면 [A-Za-z] 로 적어요. 하이픈을 더하려면 [a-z0-9_\\-] 처럼 역슬래시를 붙여요. 이미 쓰는 아이디인지는 서버에 물어봐야 알아요.',
    tips: ['휴대폰은 첫 글자를 대문자로 켜기도 해요. autocapitalize="none" 을 적어 막아요.', '대문자를 받는다면 서버에서 소문자로 바꿔 견줘요. Bom 과 bom 이 다른 사람이 되면 헷갈려요.', 'admin 처럼 운영자로 보이는 아이디는 pattern 이 아니라 서버의 목록으로 막아요.'],
    code: `<form action="#">
  <label for="uid">아이디</label>
  <input id="uid" name="uid" required
    pattern="[a-z][a-z0-9_]{3,15}"
    title="소문자로 시작해 4~16자. 소문자, 숫자, 밑줄"
    autocomplete="username" autocapitalize="none" spellcheck="false">
  <button type="submit">확인</button>
</form>`,
    view: `<svg width="240" height="124" ${FONT} font-size="15" font-weight="700" text-anchor="middle">${[['bom_23', 0, 0, 1], ['garam', 124, 0, 1], ['23bom', 0, 44, 0], ['Bom23', 124, 44, 0], ['bom', 0, 88, 0], ['na-rae', 124, 88, 0]].map(([t, x, y, ok]) => `<rect x="${+x + 1}" y="${+y + 1}" width="114" height="32" rx="16" fill="${ok ? '#4f7a5a' : '#fff'}" stroke="${ok ? '#4f7a5a' : '#b3400a'}" stroke-width="2"${ok ? '' : ' stroke-dasharray="5 4"'}/><text x="${+x + 58}" y="${+y + 22}" fill="${ok ? '#fff' : '#b3400a'}"${ok ? '' : ' text-decoration="line-through"'}>${t}</text>`).join('')}</svg>`,
    see: ['attr-pattern', 'auto-username', 'attr-autocapitalize', 'pattern-password', 'js:find-username', 'js:make-validate'],
    kw: '아이디 정규식 유효성 검사 영문 숫자 아이디 규칙 소문자만 언더바 중복 확인 회원가입 아이디 형식',
    mdn: 'Web/HTML/Attributes/pattern',
  },
  {
    id: 'pattern-english', name: 'pattern="[A-Za-z]+( [A-Za-z]+)*"', ko: '여권 영어 이름 받기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: '영어 글자와 낱말 사이의 빈칸 하나만 받아요. 비행기 표나 호텔을 예약할 때처럼 여권에 적힌 영어 이름을 받는 칸에 써요.',
    pro: '( [A-Za-z]+)* 는 빈칸 하나와 낱말의 짝이 몇 번이고 이어질 수 있다는 뜻이에요. 그래서 앞뒤의 빈칸이나 두 칸 띄어쓰기는 막혀요. CSS 의 text-transform: uppercase 로 대문자로 보이게 해도 보내지는 값은 적은 그대로 소문자예요. 대문자로 저장하려면 서버나 JS 의 toUpperCase() 로 바꿔요.',
    tips: ['이름에 하이픈이나 작은따옴표가 든 사람도 있어요. 외국 사람의 이름도 받는 칸이면 그 기호를 더해요.', '성과 이름을 칸 둘로 나눠 받아요. 한 칸이면 어느 쪽이 성인지 알 수 없어요.', '여권에 적힌 그대로 적어 달라고 칸 옆에 써 둬요. 한 글자만 달라도 표를 못 쓸 수 있어요.'],
    code: `<form action="#">
  <label for="family">성 (여권의 영어)</label>
  <input id="family" name="family" autocomplete="family-name"
    pattern="[A-Za-z]+( [A-Za-z]+)*" title="영어로 적어요" required>
  <label for="given">이름 (여권의 영어)</label>
  <input id="given" name="given" autocomplete="given-name"
    pattern="[A-Za-z]+( [A-Za-z]+)*" title="영어로 적어요" required>
  <button type="submit">확인</button>
</form>`,
    view: `<svg width="240" height="138" ${FONT}><rect width="240" height="138" rx="8" fill="#e3ebe5"/><rect width="240" height="24" rx="8" fill="#2c4470"/><text x="12" y="17" font-size="12" font-weight="700" fill="#fff">여권 PASSPORT</text><rect x="12" y="34" width="56" height="66" fill="#fff"/><circle cx="40" cy="58" r="13" fill="#8a90a0"/><path d="M18 100a22 22 0 0 1 44 0" fill="#8a90a0"/><g fill="#545b68" font-size="11"><text x="82" y="44">성</text><text x="82" y="82">이름</text></g><g fill="#1b1d22" font-size="18" font-weight="700"><text x="82" y="62">HAN</text><text x="82" y="101">GA RAM</text></g><text x="12" y="126" font-size="13" font-family="monospace" fill="#1b1d22" textLength="216">HAN&lt;&lt;GA&lt;RAM&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</text></svg>`,
    css: `input {
  display: block;
  margin: 4px 0 8px;
}`,
    see: ['attr-pattern', 'pattern-korean', 'auto-given-name', 'js:find-english', 'css:text-transform', 'js:string-to-upper-case'],
    kw: '영문 이름 영어만 입력 여권 이름 로마자 대문자 영문명 유효성 검사 항공권 예약 영어 정규식',
    mdn: 'Web/HTML/Attributes/pattern',
  },
  {
    id: 'sandbox-scripts', name: 'sandbox="allow-scripts"', ko: '하나씩 풀어 주기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: '가둔 iframe 에 스크립트만 돌게 풀어 줘요. 폼, 새 창, 저장소는 여전히 막혀 있고, 필요하면 allow- 값을 빈칸으로 이어 하나씩 더해요.',
    pro: 'allow-scripts 만 주면 안쪽 페이지의 출처는 null 이에요. 그래서 localStorage 와 쿠키를 만지면 SecurityError 가 나요. 새 창도 막혀서 window.open 은 null 을 돌려주고, 파이어폭스는 오류를 내요. 저장소까지 필요하면 allow-same-origin 을 더하되, 안쪽 페이지가 우리 사이트와 다른 출처일 때만 그래요. 창이 겹치면 안쪽 창은 바깥 창이 막은 것을 풀 수 없어요.',
    tips: ['allow-script 처럼 s 를 빠뜨려도 화면에는 오류가 안 떠요. 창이 멈춰 있으면 글자부터 봐요.', '모두 막은 채 시작해서, 콘솔에 뜬 막힌 까닭을 보고 필요한 값만 더해요.', '파일 내려받기는 allow-downloads, 결과를 새 탭에 여는 폼은 allow-popups 도 있어야 해요.'],
    code: `<iframe title="날씨 위젯" sandbox="allow-scripts"
  width="240" height="90" srcdoc="
    <p id='run'>스크립트: 막혔어요</p>
    <p id='store'>저장소: 막혔어요</p>
    <script>
      run.textContent = '스크립트: 돌아요';
      localStorage.setItem('city', '제주');
      store.textContent = '저장소: 써져요';
    </script>
  "></iframe>`,
    view: `<svg width="240" height="136" ${FONT} font-size="14">${[['allow-scripts', '스크립트', 1], ['allow-forms', '폼 보내기', 0], ['allow-popups', '새 창', 0], ['allow-same-origin', '저장소', 0]].map(([v, t, on], i) => `<g transform="translate(0 ${i * 34})"><rect x="1" y="1" width="238" height="30" rx="5" fill="${on ? '#e2f0e6' : '#fff'}" stroke="#c9ced8"/><text x="12" y="21" font-weight="700" fill="#1b1d22">${t}</text><text x="188" y="20" text-anchor="end" font-size="10" font-family="monospace" fill="#545b68">${v}</text><rect x="198" y="7" width="34" height="18" rx="9" fill="${on ? '#4f7a5a' : '#8a90a0'}"/><circle cx="${on ? 223 : 207}" cy="16" r="7" fill="#fff"/></g>`).join('')}</svg>`,
    attrs: [['allow-scripts', '스크립트를 돌려요'], ['allow-forms', '폼을 보내요'], ['allow-popups', '새 창과 새 탭을 열어요'], ['allow-modals', 'alert, confirm 같은 창을 띄워요'], ['allow-downloads', '파일을 내려받아요'], ['allow-same-origin', '제 출처를 지켜서 저장소와 쿠키를 써요']],
    see: ['attr-sandbox', 'iframe', 'attr-allow', 'attr-srcdoc', 'idea-iframe-safety', 'target-top'],
    kw: '샌드박스 allow scripts 허용 아이프레임 스크립트 안됨 iframe 막힘 권한 풀기 allow-same-origin allow-popups',
    mdn: 'Web/HTML/Element/iframe#sandbox',
  },
  {
    id: 'attr-is', name: 'is', ko: '원래 태그에 기능 더하기', cat: 'attr', lv: 3, kind: 'attr',
    easy: 'button 같은 원래 태그에 내가 만든 기능을 얹어요. 새 태그를 처음부터 만들지 않아도 초점, Enter 키, 폼 보내기가 그대로 돼요.',
    pro: 'class 가 HTMLButtonElement 처럼 그 태그의 클래스를 이어받고, customElements.define 의 셋째 값에 { extends: \'button\' } 을 넘겨요. 이름에는 하이픈이 꼭 있어야 해요. 사파리는 이 방식을 지원하지 않아요. 크롬과 파이어폭스에서만 기능이 붙고, 사파리에서는 보통 단추로 남아요. JS 로 만들 때는 createElement(\'button\', { is: \'count-button\' }) 로 적어요.',
    tips: ['이미 있는 요소에 나중에 is 를 붙여도 기능이 생기지 않아요. 처음 만들 때부터 있어야 해요.', '사파리에서도 꼭 돼야 하는 기능이면 하이픈이 든 새 태그 안에 button 을 넣어 만들어요.', '정의에서 extends 를 빼먹으면 단추가 그대로 보통 단추예요.'],
    code: `<button type="button" is="count-button">좋아요 0</button>
<p>사파리에서는 눌러도 수가 늘지 않아요.</p>
<script>
  class CountButton extends HTMLButtonElement {
    count = 0;
    connectedCallback() {
      this.onclick = () => {
        this.count += 1;
        this.textContent = \`좋아요 \${this.count}\`;
      };
    }
  }
  customElements.define('count-button', CountButton, {
    extends: 'button',
  });
</script>`,
    view: `<svg width="240" height="120" ${FONT} font-size="15" text-anchor="middle"><rect x="1" y="6" width="96" height="40" rx="8" fill="#eceef3" stroke="#8a90a0" stroke-width="2"/><text x="49" y="32" fill="#1b1d22">button</text><text x="120" y="35" font-size="24" font-weight="700" fill="#1b1d22">+</text><rect x="143" y="6" width="96" height="40" rx="8" fill="#fff" stroke="#3451c6" stroke-width="2" stroke-dasharray="6 4"/><text x="191" y="32" fill="#3451c6">수 세기</text><rect x="50" y="68" width="140" height="46" rx="8" fill="#3451c6"/><text x="120" y="97" font-size="18" font-weight="700" fill="#fff">좋아요 3</text></svg>`,
    see: ['js:custom-elements', 'idea-web-components', 'button', 'attr-part', 'attr-slot', 'css:defined'],
    kw: '커스텀 엘리먼트 확장 customized built-in extends 버튼 상속 웹 컴포넌트 사파리 안됨 내장 요소',
    mdn: 'Web/HTML/Global_attributes/is',
  },
  {
    id: 'attr-virtualkeyboardpolicy', name: 'virtualkeyboardpolicy', ko: '자판 띄울 때 정하기', cat: 'attr', lv: 3, kind: 'attr',
    easy: '글을 고치는 자리를 눌렀을 때 휴대폰 자판을 저절로 띄울지 정해요. manual 이면 내가 정한 때에 JS 로 띄워요. 크롬 계열에서만 돼요.',
    pro: '값은 auto(초깃값)와 manual 이에요. manual 이면 누르거나 초점이 와도 자판이 안 뜨고, navigator.virtualKeyboard 의 show() 와 hide() 를 불러야 떠요. 표를 고치는 화면에서 한 번 누르면 칸만 고르고, 두 번 누르면 자판을 띄우는 식으로 써요. 크롬 94(2021년)부터 되고, 사파리와 파이어폭스는 아직 지원하지 않아요.',
    tips: ['자판을 띄우는 단추를 눈에 보이게 둬요. 없으면 휴대폰에서 글을 적을 길이 없어요.', '아예 자판이 필요 없는 칸이면 여러 브라우저에서 되는 inputmode="none" 을 써요.', 'show() 는 https 페이지에서, 고칠 수 있는 자리에 초점이 있을 때만 들어요.'],
    code: `<p id="memo" contenteditable virtualkeyboardpolicy="manual">
  제주 3일차 일정
</p>
<button type="button" id="open">자판 띄우기</button>
<script>
  document.querySelector('#open').addEventListener('click', () => {
    document.querySelector('#memo').focus();
    navigator.virtualKeyboard?.show();
  });
</script>`,
    view: `<svg width="240" height="138" ${FONT} font-size="12"><rect x="2" y="2" width="104" height="134" rx="12" fill="#fff" stroke="#1b1d22" stroke-width="3"/><rect x="134" y="2" width="104" height="134" rx="12" fill="#fff" stroke="#1b1d22" stroke-width="3"/><g fill="#1b1d22"><text x="14" y="30">제주 3일차</text><text x="146" y="30">제주 3일차</text></g><path d="M75 18v16M207 18v16" stroke="#3451c6" stroke-width="2"/><rect x="14" y="98" width="80" height="26" rx="6" fill="#3451c6"/><text x="54" y="115" text-anchor="middle" fill="#fff">자판 띄우기</text><path d="M112 70h10l0-6 8 9-8 9v-6h-10z" fill="#b3400a"/><path d="M136 78h100v46q0 10-10 10h-80q-10 0-10-10z" fill="#c9ced8"/><g fill="#fff">${[84, 101, 118].flatMap((y) => [142, 160, 178, 196, 214].map((x) => `<rect x="${x}" y="${y}" width="15" height="12" rx="2"/>`)).join('')}</g></svg>`,
    css: `[contenteditable] {
  padding: 8px;
  border: 1px solid #8a90a0;
}`,
    attrs: [['auto', '누르면 저절로 떠요 (초깃값)'], ['manual', 'JS 로 부를 때만 떠요']],
    see: ['inputmode-none', 'attr-contenteditable', 'attr-inputmode', 'js:virtual-keyboard', 'css:fn-env-keyboard', 'css:make-keyboard'],
    kw: '버추얼 키보드 폴리시 가상 키보드 자동으로 안 뜨게 자판 수동 show hide 모바일 편집기',
    mdn: 'Web/HTML/Global_attributes/virtualkeyboardpolicy',
  },
  {
    id: 'attr-headingoffset', name: 'headingoffset', ko: '제목 단계 내리기', cat: 'attr', lv: 3, kind: 'attr',
    easy: '적은 수만큼 그 안의 제목 단계를 한꺼번에 내려요. 1 을 적으면 안의 h1 을 화면 낭독기가 2단계 제목으로 알려 줘요.',
    pro: '따로 쓴 글을 다른 페이지에 끼워 넣을 때, 글 속의 h1, h2 를 고치지 않고 단계를 맞춰요. 값은 0 에서 8 이고, 겹쳐 적으면 더해져요. 안쪽 요소에 headingreset 을 적으면 바깥의 수를 더하지 않아요. 사파리 27.3 과 파이어폭스 162(둘 다 2026년 12월)부터 되고, 크롬은 159 까지 실험 설정을 켜야 해요.',
    tips: ['기본 글자 크기와 여백도 단계를 따라 함께 바뀌어요. 다만 CSS 에서 h1 로 골라 준 꾸밈은 그대로예요.', '모르는 브라우저에서는 h1 이 여럿인 페이지가 돼요. 아직은 태그의 숫자를 맞춰 적는 편이 안전해요.', '제목의 크기를 바꾸려고 쓰는 속성이 아니에요.'],
    code: `<h1>나의 여행 기록</h1>
<article headingoffset="1">
  <h1>제주 여행</h1>
  <h2>첫째 날</h2>
</article>
<p id="note"></p>
<script>
  const ok = 'headingOffset' in HTMLElement.prototype;
  document.querySelector('#note').textContent = ok
    ? '글 속의 제목이 한 단계씩 내려가요.'
    : '이 브라우저는 아직 headingoffset 을 지원하지 않아요.';
</script>`,
    view: `<svg width="240" height="132" ${FONT} font-size="14"><g font-weight="700" fill="#1b1d22"><text x="0" y="22">나의 여행 기록</text><text x="16" y="70">제주 여행</text><text x="16" y="108">첫째 날</text></g><rect x="5" y="38" width="232" height="90" rx="6" fill="none" stroke="#3451c6" stroke-width="2" stroke-dasharray="6 4"/><g font-size="13" font-weight="700" text-anchor="middle"><rect x="186" y="6" width="44" height="22" rx="5" fill="#1b1d22"/><text x="208" y="22" fill="#fff">1단계</text>${[['h1', 53, 2], ['h2', 91, 3]].map(([t, y, n]) => `<text x="136" y="${+y + 17}" fill="#8a4a30" text-decoration="line-through">${t}</text><path d="M154 ${+y + 10}h18l0-5 8 7-8 7v-5h-18z" fill="#3451c6"/><rect x="186" y="${y}" width="44" height="24" rx="5" fill="#3451c6"/><text x="208" y="${+y + 17}" fill="#fff">${n}단계</text>`).join('')}</g></svg>`,
    attrs: [['0 ~ 8', '안쪽 제목에 더할 단계', '1'], ['headingreset', '바깥에서 더한 수를 여기서 끊어요']],
    see: ['h1', 'idea-heading-structure', 'role-heading', 'css:heading', 'css:heading-fn', 'article'],
    kw: '헤딩 오프셋 제목 단계 조정 h1 여러 개 headingreset 제목 레벨 글 끼워 넣기 개요 아웃라인',
    mdn: 'Web/HTML/Reference/Global_attributes/headingoffset',
  },
  {
    id: 'attr-interestfor', name: 'interestfor', ko: '올리면 뜨는 창 잇기', cat: 'attr', lv: 3, kind: 'attr',
    easy: '링크나 단추에 적으면, 마우스를 올리거나 Tab 키로 옮겨 갔을 때 이어 둔 팝오버가 저절로 떠요. 미리보기나 도움말을 JS 없이 만들어요.',
    pro: 'a, area, button 에 대상의 id 를 적어요. 올린 뒤 4분의 1초쯤 지나야 떠서, 지나가는 마우스에는 안 떠요. 이 틈은 CSS 의 interest-delay 로 바꿔요. 누르는 일은 그대로 남아서, 링크는 눌러서 옮겨 가고 올려서 미리 봐요. 크롬과 엣지 142(2025년)부터 되고, 사파리와 파이어폭스는 아직 지원하지 않아요. 표준으로 다듬는 중이라 바뀔 수 있어요.',
    tips: ['대상에 popover 속성이 있어야 저절로 떠요. 도움말이면 popover="hint" 가 알맞아요.', '꼭 읽어야 하는 말은 여기에만 두지 않아요. 안 되는 브라우저에서는 끝내 안 보여요.', '아이디가 없는 곳을 가리켜도 오류가 안 떠요. 안 뜨면 id 부터 견줘요.'],
    code: `<p>
  내일은 <a href="#jeju" interestfor="card">제주</a> 로 가요.
</p>
<div id="card" popover="hint">
  <b>제주</b> 비, 15도
</div>
<p id="note"></p>
<script>
  if (!('interestForElement' in HTMLButtonElement.prototype)) {
    document.querySelector('#note').textContent =
      '이 브라우저는 아직 interestfor 를 지원하지 않아요.';
  }
</script>`,
    view: `<svg width="240" height="134" ${FONT} font-size="16"><text x="4" y="24" fill="#1b1d22">내일은 <a href="#jeju" fill="#3451c6" font-weight="700" text-decoration="underline">제주</a> 로 가요.</text><path d="M74 24l0 18 5-4 4 9 4-2-4-8h7z" fill="#1b1d22" stroke="#fff"/><rect x="46" y="52" width="160" height="78" rx="8" fill="#fff" stroke="#8a90a0" stroke-width="2"/><path d="M70 90a13 13 0 0 1 25-5 11 11 0 0 1 2 21H72a9 9 0 0 1-2-16z" fill="#8fa9d8"/><path d="M74 112l-3 7M84 112l-3 7M94 112l-3 7" stroke="#3451c6" stroke-width="3"/><text x="116" y="84" font-weight="700" fill="#1b1d22">제주</text><text x="116" y="108" fill="#1b1d22">비, 15도</text></svg>`,
    see: ['popover-hint', 'attr-popover', 'attr-title', 'css:interest-source', 'js:event-interest'],
    kw: '인터레스트포 호버 카드 마우스 올리면 미리보기 툴팁 JS 없이 hover card 링크 미리보기 interest invoker',
    mdn: '',
  },
  {
    id: 'attr-elementtiming', name: 'elementtiming', ko: '그려진 때 재기', cat: 'attr', lv: 3, kind: 'attr',
    easy: '그림이나 글에 이름표를 붙여 두면, 그것이 화면에 언제 그려졌는지 JS 로 알 수 있어요. 대표 사진이 빨리 뜨는지 살필 때 써요.',
    pro: 'PerformanceObserver 로 element 종류를 받으면 identifier 에 적은 이름이, startTime 에 그려진 때(밀리초)가 와요. 그림은 loadTime 에 다 받은 때도 들어 있어요. 글은 그 요소가 바로 품은 글자만 재서, 글이 p 안에 있으면 바깥 div 가 아니라 p 에 적어요. 크롬 77(2019년)과 엣지 79 부터만 되고, 사파리와 파이어폭스는 아직 지원하지 않아요.',
    tips: ['가장 큰 것이 언제 그려졌는지만 알면 되면 largest-contentful-paint 로 받아요. 세 브라우저가 다 지원해요.', '먼저 떠 버린 것을 놓치지 않게 buffered: true 를 넘겨요. 먼저 그려진 기록도 와요.', '속성은 그려지기 전에 있어야 해요. 이미 그려진 것에 붙이면 늦어요.'],
    code: `<img src="mountain.svg" alt="한라산" width="160" height="100"
  elementtiming="hero">
<p id="out">이 브라우저는 그려진 때를 알려 주지 않아요.</p>
<script>
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      const ms = Math.round(entry.startTime);
      document.querySelector('#out').textContent =
        \`\${entry.identifier}: \${ms}ms 에 그려졌어요.\`;
    }
  }).observe({ type: 'element', buffered: true });
</script>`,
    view: `<div style="width: 240px"><img src="mountain.svg" alt="" width="112" height="70" style="display: block; margin-left: 104px"><svg width="240" height="54" ${FONT} font-size="12"><path d="M160 0v14" stroke="#b3400a" stroke-width="3"/><path d="M4 18h232" stroke="#8a90a0" stroke-width="4"/><path d="M4 18h156" stroke="#3451c6" stroke-width="4"/><circle cx="160" cy="18" r="7" fill="#b3400a"/><text x="4" y="42" fill="#545b68">0</text><text x="160" y="44" text-anchor="middle" font-size="15" font-weight="700" fill="#b3400a">hero 420ms</text></svg></div>`,
    see: ['js:performance-observer', 'js:performance-mark', 'attr-fetchpriority', 'attr-loading', 'img', 'js:performance-now'],
    kw: '엘리먼트 타이밍 렌더링 시간 측정 그림 뜨는 시간 성능 LCP 로딩 속도 페인트 시점 히어로 이미지',
    mdn: 'Web/HTML/Attributes/elementtiming',
  },
  {
    id: 'contenteditable-plaintext', name: 'contenteditable="plaintext-only"', ko: '꾸밈 없이 고쳐 쓰기', cat: 'attr', lv: 3, kind: 'attr', since: 2025,
    easy: '화면에서 바로 고쳐 쓰되 글자만 받아요. 다른 곳에서 복사한 굵은 글이나 링크를 붙여 넣어도 꾸밈은 빠지고 글만 들어와요.',
    pro: '붙여넣기뿐 아니라 Ctrl+B 같은 꾸밈 단축키도 듣지 않아요. CSS 가 white-space: pre-wrap 이면 줄을 바꿀 때 태그가 아니라 줄바꿈 글자가 들어가요. 그래서 textContent 만 읽어도 글과 줄이 그대로 와요. true 로 두면 줄마다 div 가 생기고 복사한 태그까지 따라 들어와요. 파이어폭스는 136(2025년 3월)부터 지원해요.',
    tips: ['CSS 에 white-space: pre-wrap 을 꼭 적어요. 없으면 사파리와 파이어폭스에서는 textContent 에 줄이 남지 않아요. 크롬만 저절로 넣어 줘요.', '폼과 함께 보낼 글이면 textarea 가 나아요. 글에 맞춰 늘어나게 하려면 field-sizing: content 를 써요.', '무엇을 적는 자리인지 aria-label 로 이름을 붙이고 role="textbox" 도 적어요.'],
    code: `<div class="memo" role="textbox" aria-label="여행 메모"
  aria-multiline="true" contenteditable="plaintext-only">제주는 맑음</div>
<p>굵은 글을 복사해서 위에 붙여 보세요: <b>내일은 비</b></p>`,
    view: `<svg width="240" height="132" ${FONT} font-size="12"><text x="0" y="13" fill="#545b68">true</text><rect x="1" y="20" width="238" height="38" rx="5" fill="#fff" stroke="#8a90a0"/><text x="12" y="45" font-size="17" fill="#1b1d22">제주는 <tspan font-weight="800" fill="#b3400a">맑고</tspan> <tspan text-decoration="underline" fill="#3451c6">따뜻해요</tspan></text><text x="0" y="81" fill="#545b68">plaintext-only</text><rect x="1" y="88" width="238" height="38" rx="5" fill="#fff" stroke="#3451c6" stroke-width="2"/><text x="12" y="113" font-size="17" fill="#1b1d22">제주는 맑고 따뜻해요</text></svg>`,
    css: `.memo {
  min-height: 60px;
  padding: 8px;
  border: 2px solid #3451c6;
  white-space: pre-wrap;
}`,
    see: ['attr-contenteditable', 'textarea', 'css:field-sizing', 'css:white-space', 'role-textbox', 'js:text-content'],
    kw: '플레인텍스트 서식 없이 붙여넣기 꾸밈 제거 텍스트만 편집 가능 붙여넣기 스타일 제거 에디터 메모',
    mdn: 'Web/HTML/Global_attributes/contenteditable',
  },
  {
    id: 'dir-rtl', name: 'dir="rtl"', ko: '오른쪽부터 쓰기', cat: 'attr', lv: 3, kind: 'attr',
    easy: '그 요소의 글과 칸을 오른쪽부터 놓아요. 아랍어나 히브리어로 된 글, 또는 페이지 속의 한 부분에 lang 과 짝을 지어 적어요.',
    pro: '페이지 전체가 아니라 인용이나 카드 하나에만 적어도 그 안쪽이 모두 따라요. 안에 왼쪽부터 쓰는 글이 있으면 그 요소에 dir="ltr" 을 다시 적어요. 전화번호, 코드, 영어 이름이 그런 자리예요. CSS 에서는 :dir(rtl) 로 고르면 물려받은 요소까지 맞아요. [dir="rtl"] 은 속성을 직접 적은 요소에만 맞아요.',
    tips: ['글을 오른쪽으로 붙이려고 쓰지 않아요. 한글 문장의 마침표가 앞으로 가 버려요. 그 일은 text-align 이 해요.', 'lang="ar" 만 적어서는 방향이 안 바뀌어요. 둘 다 적어요.', '전화번호의 + 가 뒤로 가 있으면 그 번호에 dir="ltr" 이 빠진 거예요.'],
    code: `<div class="card">
  <img src="weather.svg" alt="" width="56">
  <p>오늘의 날씨<br><b>18도</b></p>
</div>
<div class="card" lang="ar" dir="rtl">
  <img src="weather.svg" alt="" width="56">
  <p>الطقس اليوم<br><b>18°</b></p>
</div>`,
    css: `.card {
  display: flex;
  gap: 12px;
  align-items: center;
  width: 220px;
  margin-bottom: 8px;
  border-inline-start: 6px solid #3451c6;
  padding-inline-start: 10px;
  background: #eef0ff;
}
.card p { margin: 4px 0; }`,
    see: ['attr-dir', 'dir-auto', 'idea-rtl', 'attr-lang', 'css:dir', 'css:direction-rtl'],
    kw: '알티엘 아랍어 페이지 히브리어 오른쪽에서 왼쪽 right to left 좌우 반전 거울 방향 바꾸기 ltr',
    mdn: 'Web/HTML/Global_attributes/dir',
  },
  {
    id: 'dir-auto', name: 'dir="auto"', ko: '글 보고 방향 정하기', cat: 'attr', lv: 3, kind: 'attr',
    easy: '적힌 글의 첫 글자를 보고 왼쪽부터인지 오른쪽부터인지 저절로 정해요. 댓글, 채팅, 이름처럼 어느 나라 말이 올지 모르는 글에 써요.',
    pro: '숫자와 문장 부호는 방향이 없어서 건너뛰고, 처음 만나는 한글, 영어, 아랍어 글자로 정해요. 그런 글자가 하나도 없으면 왼쪽부터예요. bdi 나 dir 을 따로 적은 안쪽 요소의 글은 보지 않아요. 요소마다 따로 정하니 목록 전체가 아니라 댓글 하나하나에 적어요. textarea 와 pre 에서는 줄마다 방향을 따로 정해요.',
    tips: ['영어 이름으로 시작하는 아랍어 문장은 왼쪽부터로 잘못 봐요. 말을 알면 rtl 을 직접 적어요.', '글을 받는 input 과 textarea 에도 적어 두면 적는 동안 방향이 맞춰져요.', '방향까지 서버로 보내려면 칸에 dirname 을 함께 적어요.'],
    code: `<ul class="chat">
  <li dir="auto">제주는 지금 맑아요!</li>
  <li dir="auto">مرحبا!</li>
  <li dir="auto">18도, 바람 조금</li>
  <li dir="auto">شكرا!</li>
</ul>`,
    css: `.chat {
  width: 220px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.chat li {
  margin-bottom: 5px;
  padding: 3px 10px;
  border-inline-start: 5px solid #b3400a;
  background: #f1f2f6;
}`,
    see: ['attr-dir', 'dir-rtl', 'bdi', 'attr-dirname', 'css:unicode-bidi'],
    kw: '디르 오토 방향 자동 다국어 댓글 채팅 아랍어 섞인 글 느낌표 앞으로 감 사용자 이름 양방향',
    mdn: 'Web/HTML/Global_attributes/dir',
  },
  {
    id: 'hidden-until-found', name: 'hidden="until-found"', ko: '찾으면 나타나는 글', cat: 'attr', lv: 3, kind: 'attr',
    easy: '접어서 숨긴 글을 페이지 안 찾기(Ctrl+F)로도 찾게 해 줘요. 찾은 글이 그 안에 있으면 저절로 펼쳐져요. 자주 묻는 질문에 알맞아요.',
    pro: '펼쳐지기 바로 전에 beforematch 이벤트가 오고, 그다음 브라우저가 hidden 속성을 지워요. 단추의 aria-expanded 는 이때 JS 로 맞춰요. #id 링크로 들어와도 펼쳐져요. 크롬 102, 파이어폭스 148(2026년)부터 되고, 사파리 26.2 는 펼치기는 하지만 찾은 자리로 정확히 굴러가지 않아요. 모르는 브라우저에서는 보통 hidden 처럼 숨어 있어요.',
    tips: ['상자는 자리에 남고 내용만 숨어요. 테두리와 여백은 안쪽 요소에 줘요. 바깥에 주면 빈 상자가 보여요.', 'span 처럼 글자 사이에 놓이는 요소에는 안 들어서 글이 그대로 보여요. div 나 section 에 적어요.', '누르면 여닫는 제목을 둘 자리라면 details 가 더 쉬워요.'],
    code: `<h3>비가 오면 어떻게 하나요?</h3>
<div id="rain" hidden="until-found">
  <p>배가 뜨지 않으면 모두 환불해 드려요.</p>
</div>
<p><a href="#rain">답 펼치기</a></p>
<p id="note">Ctrl+F 로 ‘환불’ 을 찾아보세요.</p>
<script>
  document.querySelector('#rain').addEventListener('beforematch', () => {
    document.querySelector('#note').textContent = '숨은 글을 찾았어요.';
  });
</script>`,
    view: `<svg width="240" height="134" ${FONT} font-size="13"><rect x="1" y="1" width="238" height="132" rx="6" fill="#fff" stroke="#8a90a0"/><rect x="104" y="8" width="128" height="28" rx="6" fill="#1b1d22"/><circle cx="118" cy="21" r="5" fill="none" stroke="#fff" stroke-width="2"/><path d="M122 25l5 5" stroke="#fff" stroke-width="2"/><text x="134" y="27" fill="#fff">환불</text><text x="222" y="27" text-anchor="end" fill="#c9ced8">1/1</text><text x="12" y="62" font-weight="700" fill="#1b1d22">비가 오면 어떻게 하나요?</text><path d="M12 74h216v48H12z" fill="#eef4ef"/><rect x="20" y="98" width="28" height="18" fill="#ff9a2e"/><text x="21" y="91" fill="#1b1d22">배가 뜨지 않으면 모두</text><a href="#rain"><text x="21" y="112" fill="#1b1d22">환불해 드려요.</text></a></svg>`,
    see: ['attr-hidden', 'details', 'vs-hidden', 'make-faq', 'css:content-visibility', 'aria-expanded'],
    kw: '언틸 파운드 페이지 내 검색 컨트롤 에프 숨긴 글 찾기 접힌 내용 검색 안됨 아코디언 beforematch',
    mdn: 'Web/HTML/Global_attributes/hidden',
  },
  {
    id: 'popover-auto', name: 'popover="auto"', ko: '하나만 열리는 창', cat: 'attr', lv: 2, kind: 'attr', since: 2024,
    easy: '바깥을 누르거나 Esc 를 누르면 저절로 닫히고, 다른 것을 열면 먼저 열린 것이 닫혀요. 메뉴처럼 한 번에 하나만 보이면 되는 것에 써요.',
    pro: '값 없이 popover 만 적은 것과 같아요. 다만 하위 메뉴처럼 안에 든 팝오버를 열 때는 바깥 팝오버가 닫히지 않아요. 팝오버 안의 단추로 여는 것도 한 식구로 쳐요. Esc 는 가장 나중에 연 것부터 하나씩 닫아요. 닫히기 전에 beforetoggle 이벤트가 오지만, 닫히는 것을 막을 수는 없어요.',
    tips: ['적던 글이 있는 창에는 쓰지 않아요. 바깥을 잘못 누르면 닫혀 버려요.', '메뉴 둘이 같이 열려 있으면 값을 살펴봐요. auto 의 오타는 manual 로 읽혀서 저절로 안 닫혀요.', '팝오버 안에서 단추를 누른다고 닫히지는 않아요. 메뉴를 고른 뒤에는 hide 단추나 JS 로 닫아요.'],
    code: `<button type="button" popovertarget="city">도시</button>
<button type="button" popovertarget="day">날짜</button>
<div id="city" popover="auto">
  <p>서울, 부산, 제주</p>
</div>
<div id="day" popover="auto">
  <p>오늘, 내일, 주말</p>
</div>`,
    view: `<svg width="240" height="136" ${FONT} font-size="14"><rect x="1" y="1" width="80" height="30" rx="6" fill="#eceef3" stroke="#8a90a0"/><rect x="101" y="1" width="80" height="30" rx="6" fill="#3451c6"/><text x="41" y="21" text-anchor="middle" fill="#1b1d22">도시</text><text x="141" y="21" text-anchor="middle" fill="#fff">날짜</text><rect x="2" y="40" width="84" height="84" rx="6" fill="none" stroke="#8a90a0" stroke-width="2" stroke-dasharray="4 5"/><text x="44" y="87" text-anchor="middle" font-size="12" fill="#545b68">저절로 닫힘</text><rect x="101" y="40" width="120" height="94" rx="6" fill="#fff" stroke="#3451c6" stroke-width="2"/><rect x="103" y="42" width="116" height="30" rx="4" fill="#dbe1ff"/><g fill="#1b1d22"><text x="115" y="62">오늘</text><text x="115" y="92">내일</text><text x="115" y="122">주말</text></g></svg>`,
    css: '[popover] { padding: 4px 16px; }',
    see: ['attr-popover', 'popover-manual', 'popover-hint', 'attr-popovertarget', 'js:popover-api', 'css:popover-open'],
    kw: '팝오버 오토 드롭다운 메뉴 바깥 누르면 닫기 바깥 클릭 닫힘 하나만 열기 light dismiss 자동 닫힘',
    mdn: 'Web/HTML/Global_attributes/popover',
  },
  {
    id: 'popover-manual', name: 'popover="manual"', ko: '닫을 때까지 남는 창', cat: 'attr', lv: 2, kind: 'attr', since: 2024,
    easy: '바깥을 눌러도, Esc 를 눌러도 그대로 떠 있어요. 여러 개가 한꺼번에 떠도 돼서, 저장했다는 알림(토스트)을 쌓아 보여 줄 때 알맞아요.',
    pro: '단추의 popovertarget 이나 command, JS 의 hidePopover() 로 닫아야 닫혀요. 다른 auto 팝오버를 열어도 닫히지 않고, 스스로도 남을 닫지 않아요. popover 에 모르는 값을 적으면 manual 이 돼요. 알림은 뜬다고 저절로 읽히지 않으니, role="status" 를 적고 연 다음에 글을 넣어 낭독기가 알게 해요.',
    tips: ['닫는 단추를 꼭 넣어요. 없으면 화면을 가린 채 영영 남아요.', '몇 초 뒤에 저절로 닫는다면 넉넉히 둬요. 천천히 읽는 사람이 있고, 되돌리기 단추가 있으면 더 길어야 해요.', '모두 같은 자리에 떠서 겹쳐 보여요. 여럿이면 CSS 로 자리를 비켜 줘요.'],
    code: `<button type="button" popovertarget="saved">저장</button>
<div id="saved" popover="manual">
  여행 기록을 저장했어요.
  <button type="button" popovertarget="saved"
    popovertargetaction="hide">닫기</button>
</div>`,
    view: `<svg width="240" height="136" ${FONT} font-size="13"><rect x="1" y="1" width="238" height="134" rx="6" fill="#eceef3"/><g fill="#c9ced8"><rect x="14" y="14" width="120" height="10" rx="5"/><rect x="14" y="32" width="80" height="10" rx="5"/></g>${[['사진 3장을 올렸어요.', 52], ['여행 기록을 저장했어요.', 92]].map(([t, y]) => `<rect x="14" y="${y}" width="212" height="34" rx="7" fill="#1b1d22"/><text x="26" y="${+y + 22}" fill="#fff">${t}</text><text x="214" y="${+y + 22}" text-anchor="end" font-weight="700" fill="#ffd65a">닫기</text>`).join('')}</svg>`,
    css: `[popover] {
  inset: auto 16px 16px auto;
  border: 0;
  padding: 10px 14px;
  background: #1b1d22;
  color: #fff;
}`,
    see: ['attr-popover', 'popover-auto', 'attr-popovertargetaction', 'role-status', 'css:make-toast', 'js:make-toast'],
    kw: '팝오버 매뉴얼 토스트알림 저절로 안 닫히게 바깥 눌러도 유지 여러 개 띄우기 스낵바 안 닫힘',
    mdn: 'Web/HTML/Global_attributes/popover',
  },
  {
    id: 'popover-hint', name: 'popover="hint"', ko: '메뉴 위의 도움말', cat: 'attr', lv: 3, kind: 'attr', since: 2026,
    easy: '도움말처럼 잠깐 뜨는 작은 창이에요. 열려 있는 메뉴를 닫지 않고 그 위에 떠요. 바깥을 누르거나 Esc 를 누르면 닫혀요.',
    pro: 'auto 로 만든 도움말은 뜨는 순간 열려 있던 메뉴를 닫아 버려요. hint 는 다른 hint 만 닫고 auto 는 그대로 둬요. 크롬 151, 파이어폭스 153, 사파리 27.3(2026년)부터 지금의 규칙대로 돼요. 모르는 브라우저는 manual 로 읽어요. 그래서 바깥을 눌러도 안 닫히니, 마우스가 떠날 때 JS 로 닫는 코드를 함께 둬요.',
    tips: ['hint 만으로는 마우스를 올려도 안 떠요. JS 로 열거나 interestfor 로 이어요.', '마우스만으로 띄우지 않아요. focus 와 blur 도 함께 이어야 키보드로도 볼 수 있어요.', '도움말 글을 단추와 aria-describedby 로 이으면 낭독기가 단추 이름 뒤에 읽어 줘요.'],
    code: `<button type="button" id="share" aria-describedby="tip">공유</button>
<div id="tip" popover="hint" role="tooltip">
  여행 기록의 주소를 복사해요.
</div>
<script>
  const share = document.querySelector('#share');
  const tip = document.querySelector('#tip');
  for (const type of ['mouseenter', 'focus']) {
    share.addEventListener(type, () => {
      if (!tip.matches(':popover-open')) tip.showPopover();
    });
  }
  for (const type of ['mouseleave', 'blur']) {
    share.addEventListener(type, () => tip.hidePopover());
  }
</script>`,
    view: `<svg width="240" height="136" ${FONT} font-size="14"><rect x="1" y="1" width="118" height="134" rx="7" fill="#fff" stroke="#8a90a0" stroke-width="2"/><rect x="4" y="50" width="112" height="34" rx="4" fill="#dbe1ff"/><g fill="#1b1d22"><text x="16" y="32">고치기</text><text x="16" y="72">공유</text><text x="16" y="112">지우기</text></g><path d="M118 67l12-9v18z" fill="#1b1d22"/><rect x="129" y="42" width="110" height="50" rx="7" fill="#1b1d22"/><g fill="#fff" font-size="13"><text x="140" y="63">주소를</text><text x="140" y="81">복사해요</text></g></svg>`,
    see: ['attr-popover', 'popover-auto', 'attr-interestfor', 'role-tooltip', 'css:idea-anchor-tooltip', 'js:make-tooltip'],
    kw: '팝오버 힌트 툴팁 말풍선 도움말 메뉴 안 닫히게 마우스 올리면 설명 tooltip 메뉴 위에 띄우기',
    mdn: 'Web/HTML/Global_attributes/popover',
  },
  {
    id: 'command-show-modal', name: 'command="show-modal"', ko: '막는 창 바로 열기', cat: 'attr', lv: 2, kind: 'attr', since: 2025,
    easy: '단추를 누르면 JS 없이 dialog 를 띄우고 뒤쪽을 막아요. 지우기 전에 한 번 더 묻는 창처럼, 답을 받아야 넘어가는 것에 써요.',
    pro: 'JS 의 showModal() 과 같아요. 맨 위층에 뜨고, 뒤쪽은 누를 수 없고, 초점이 창 안으로 옮겨 가며, Esc 로 닫혀요. 닫으면 초점이 누른 단추로 돌아오는데, 사파리에서는 키보드로 눌렀을 때만 그래요. 이미 열린 창에는 아무 일도 하지 않아요. 그래서 dialog 에 open 을 적어 두었다면 뒤를 막는 창으로 바뀌지 않아요. 뒤를 막지 않는 show() 에 맞는 명령은 없어요.',
    tips: ['dialog 에 open 속성을 적어 두지 않아요. 단추가 고장 난 것처럼 보여요.', '되돌릴 수 없는 일을 묻는 창이면 취소 단추에 autofocus 를 줘요. Enter 를 잘못 눌러도 안전해요.', '사파리는 26.2(2025년 12월)부터예요. 옛 판까지 챙기려면 showModal() 을 부르는 JS 를 함께 둬요.'],
    code: `<button type="button" commandfor="ask" command="show-modal">
  기록 지우기
</button>
<dialog id="ask" aria-labelledby="ask-title">
  <h2 id="ask-title">정말 지울까요?</h2>
  <form method="dialog">
    <button autofocus>취소</button>
    <button value="delete">지우기</button>
  </form>
</dialog>`,
    view: `<svg width="240" height="138" ${FONT} font-size="14"><rect width="240" height="138" rx="6" fill="#fff"/><g fill="#c9ced8"><rect x="14" y="12" width="150" height="12" rx="6"/><rect x="14" y="32" width="200" height="12" rx="6"/><rect x="14" y="114" width="110" height="12" rx="6"/></g><rect width="240" height="138" rx="6" fill="#1b1d22" opacity="0.62"/><rect x="34" y="24" width="172" height="92" rx="8" fill="#fff"/><text x="120" y="56" text-anchor="middle" font-size="16" font-weight="700" fill="#1b1d22">정말 지울까요?</text><g text-anchor="middle"><rect x="48" y="74" width="66" height="28" rx="6" fill="#fff" stroke="#3451c6" stroke-width="3"/><text x="81" y="93" fill="#1b1d22">취소</text><rect x="126" y="74" width="66" height="28" rx="6" fill="#b3400a"/><text x="159" y="93" fill="#fff">지우기</text></g></svg>`,
    see: ['attr-command', 'dialog', 'command-close', 'vs-dialog-popover', 'js:dialog-show-modal', 'css:backdrop'],
    kw: '쇼 모달 모달 열기 JS 없이 팝업창 띄우기 확인 창 삭제 확인 대화 상자 뒤 배경 막기 commandfor',
    mdn: 'Web/HTML/Element/button#command',
  },
  {
    id: 'command-close', name: 'command="close" · "request-close"', ko: '닫기와 물어보고 닫기', cat: 'attr', lv: 3, kind: 'attr', since: 2025,
    easy: 'close 는 dialog 를 바로 닫고, request-close 는 닫아도 되는지 먼저 물어봐요. 적던 글이 사라질 수 있는 창에는 request-close 를 써요.',
    pro: 'request-close 는 cancel 이벤트를 먼저 일으켜요. 여기서 preventDefault() 를 부르면 창이 그대로 남아요. Esc 로 닫을 때도 같은 이벤트가 와서, 확인하는 코드를 한 곳에만 두면 돼요. close 는 cancel 없이 닫아요. 둘 다 단추의 value 를 dialog 의 returnValue 로 넘겨요. request-close 는 크롬 139, 파이어폭스 144, 사파리 26.2(모두 2025년)부터예요.',
    tips: ['cancel 을 늘 막아 두지 않아요. 보는 사람이 창에 갇혀요. 적은 글이 있을 때만 막아요.', 'Esc 를 이어서 누르면 cancel 을 막아도 닫히기도 해요. 적던 글은 따로 저장해 둬요.', '저장 단추처럼 다 끝낸 뒤 닫는 것은 close 로 충분해요.'],
    code: `<button type="button" commandfor="diary" command="show-modal">
  일기 쓰기
</button>
<dialog id="diary" aria-label="일기 쓰기">
  <textarea aria-label="오늘의 일기">제주는 맑음</textarea>
  <p id="warn"></p>
  <button commandfor="diary" command="request-close">닫기</button>
  <button commandfor="diary" command="close">버리고 닫기</button>
</dialog>
<script>
  document.querySelector('#diary').addEventListener('cancel', (e) => {
    if (!document.querySelector('textarea').value) return;
    e.preventDefault();
    document.querySelector('#warn').textContent = '적던 글이 있어요.';
  });
</script>`,
    view: `<svg width="240" height="138" ${FONT} font-size="13"><rect x="1" y="1" width="238" height="136" rx="8" fill="#fff" stroke="#1b1d22" stroke-width="2"/><rect x="12" y="12" width="216" height="40" rx="4" fill="#fff" stroke="#8a90a0"/><text x="22" y="37" fill="#1b1d22">제주는 맑음</text><rect x="12" y="60" width="216" height="26" rx="4" fill="#ffd65a"/><text x="22" y="78" font-weight="700" fill="#1b1d22">적던 글이 있어요.</text><g text-anchor="middle"><rect x="12" y="96" width="90" height="30" rx="6" fill="#3451c6"/><text x="57" y="116" fill="#fff">닫기</text><rect x="112" y="96" width="116" height="30" rx="6" fill="#fff" stroke="#b3400a" stroke-width="2"/><text x="170" y="116" fill="#b3400a">버리고 닫기</text></g></svg>`,
    attrs: [['close', '묻지 않고 닫아요'], ['request-close', 'cancel 이벤트로 물어보고 닫아요']],
    see: ['attr-command', 'command-show-modal', 'attr-closedby', 'dialog', 'js:dialog-return-value', 'js:event-dialog-close'],
    kw: '모달 닫기 JS 없이 닫기 버튼 저장 안 한 글 경고 닫기 막기 cancel 이벤트 requestClose 나가기 확인',
    mdn: 'Web/HTML/Element/button#command',
  },
  {
    id: 'command-toggle-popover', name: 'command="toggle-popover"', ko: '명령으로 여닫기', cat: 'attr', lv: 3, kind: 'attr', since: 2025,
    easy: '단추를 누를 때마다 팝오버를 열고 닫아요. popovertarget 과 하는 일이 같지만, dialog 를 여는 단추와 같은 방식으로 적을 수 있어요.',
    pro: '열기 전에 팝오버에 command 이벤트가 와요. 여기서 preventDefault() 를 부르면 열리지 않아서, 로그인한 사람에게만 메뉴를 여는 식으로 쓸 수 있어요. 열기만 하려면 show-popover, 닫기만 하려면 hide-popover 를 적어요. popovertarget 은 2024년부터, command 는 2025년 12월부터 세 브라우저에서 모두 돼요.',
    tips: ['두 방식을 한 단추에 같이 적어도 돼요. 새 브라우저는 command 만 따르고, 옛 브라우저는 popovertarget 을 써요.', '대상에 popover 속성이 없으면 아무 일도 없어요.', '팝오버 하나만 여닫는다면 짧은 popovertarget 으로 충분해요.'],
    code: `<button type="button" commandfor="menu" command="toggle-popover"
  popovertarget="menu">여행 메뉴</button>
<div id="menu" popover>
  <a href="#plan">일정 짜기</a>
  <a href="#pack">준비물</a>
</div>`,
    view: `<svg width="240" height="130" ${FONT} font-size="14" text-anchor="middle"><g><rect x="1" y="1" width="100" height="34" rx="6" fill="#3451c6"/><text x="51" y="23" fill="#fff">여행 메뉴</text><rect x="139" y="1" width="100" height="34" rx="6" fill="#3451c6"/><text x="189" y="23" fill="#fff">여행 메뉴</text></g><rect x="140" y="44" width="98" height="84" rx="7" fill="#fff" stroke="#1b1d22" stroke-width="2"/><g fill="#1b1d22"><a href="#plan"><text x="189" y="77">일정 짜기</text></a><a href="#pack"><text x="189" y="109">준비물</text></a></g><g fill="none" stroke="#b3400a" stroke-width="3"><path d="M106 12h24M124 6l7 6-7 6M134 26h-24M116 20l-7 6 7 6"/></g><text x="51" y="90" font-size="13" fill="#545b68">누를 때마다</text></svg>`,
    css: `#menu a {
  display: block;
  padding: 8px;
}`,
    attrs: [['toggle-popover', '닫혀 있으면 열고, 열려 있으면 닫아요'], ['show-popover', '열기만 해요'], ['hide-popover', '닫기만 해요']],
    see: ['attr-command', 'attr-popovertarget', 'attr-popover', 'attr-popovertargetaction', 'command-show-modal', 'js:event-command'],
    kw: '토글 팝오버 commandfor 메뉴 열고 닫기 show-popover hide-popover JS 없이 메뉴 버튼 invoker',
    mdn: 'Web/HTML/Element/button#command',
  },
] satisfies HtmlEntry[]

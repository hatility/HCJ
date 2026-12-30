// 헷갈리는 짝 (이어서): 그림과 단추, 문서의 얼개, 표, 글, 이름 붙이기, 주소와 받는 때, 그림과 영상의 파일 꼴을 견줘요. 꼴은 vs.ts 와 같아요
import type { HtmlEntry } from '../../types'

/** 24×18 짜리 진짜 PNG. 크게 늘리면 흐려지는 것을 보여 줘요 */
const SMALL = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAASCAYAAABB7B6eAAABy0lEQVR4AayUSy87URjGn5n+q81p+3dJU4QNEom4hFj4BBY+gZ2QiI3ERuKrEBtB4jNYW9kVO0u3uLWhpk6YKeM8R4ZpnV5Em77n8r7nfX7ve2Yy9k3Bn7p59I/V7DfVPjWnbPjYhIUxVPm1yKMqkTpuaiptu5Y4JVpkFn+B2BSptGRu68vligm4YlzvCQrHtLPOYAQwJ17YR9vFGtrPVpA5nUEiv6c6ySrYBMMNmxFQTM8jmdtGrHiohaz3ZyTvNuBbMQX47EYHGhjKALwCWtw5QMS9+pGeyO1q38urBykl3t88FBypfdWGCgAfaBbWW9F4np1QtCMB9HUJdLdHMdgjUHIlCDUllQGK6QXQPDFiOovz1KoWTYloWbwnLXQ3JkgZIMiySw9wOpeDLZx/w7gUi4hkpr98lQt2xM54deGYEcA3R3bMIt+/g6uBfaQm19E7Oof/FZWHhbhmZwTxGrmnGQG3QweMIe9mwPb1Rg0UUFPdf/iqjIBAIRoJVr+b47HvZ1QTYEeicKT3K/X8kwfmBUk1Aazk+sFDo3Z276GE7+oJqQnggdaU0BWxqnrGgpgTNn6uT8KOpq59nNjqc70EtWiqMMWoaWHpAwAA//9zCYYnAAAABklEQVQDAD9O/l8VxaMFAAAAAElFTkSuQmCC'

export default [
  {
    id: 'vs-svg-png', name: 'svg / png', ko: '아이콘 그림과 캡처 그림', cat: 'vs', lv: 2, kind: 'vs',
    easy: '아이콘, 로고, 도표처럼 선과 면으로 된 그림은 svg 로 저장해요. 화면 캡처처럼 점이 모인 그림은 png 로 저장해요.',
    pro: 'svg 는 어디에 어떤 도형을 그릴지 글로 적은 파일이에요. 화면에 맞춰 그때그때 다시 그려서, 파일 하나로 작은 단추부터 큰 현수막까지 써요. png 는 점마다 색을 적은 파일이라 만든 크기보다 늘리면 흐려져요. 배율이 2배인 화면까지 또렷하려면 보일 크기의 두 배로 만들어요. 둘 다 투명한 곳을 담고, 몇 번을 다시 저장해도 색이 뭉개지지 않아요.',
    tips: ['사진을 svg 로 바꾸지 않아요. 도형 수천 개로 쪼개져서 파일이 커지고 그리는 데도 오래 걸려요.', 'svg 파일에 width 와 height 가 없으면 img 로 불렀을 때 칸을 꽉 채워요. 갑자기 커졌다면 크기부터 봐요.'],
    code: `<figure>
  <img src="weather.svg" alt="해와 구름" width="112" height="84">
  <figcaption>svg</figcaption>
</figure>
<figure>
  <img src="weather-24.png" alt="해와 구름" width="112" height="84">
  <figcaption>png (24×18)</figcaption>
</figure>`,
    view: `<figure>
  <img src="weather.svg" alt="해와 구름" width="112" height="84">
  <figcaption>svg</figcaption>
</figure>
<figure>
  <img src="${SMALL}" alt="해와 구름" width="112" height="84">
  <figcaption>png (24×18)</figcaption>
</figure>`,
    css: `figure {
  display: inline-block;
  margin: 0 8px 0 0;
}
img { display: block; }
figcaption {
  color: #3451c6;
  font-weight: 700;
}`,
    vs: {
      of: ['svg', 'png'],
      rows: [
        ['크게 늘리면', '늘 또렷해요', '흐려져요'],
        ['파일에 적힌 것', '도형을 그리는 법', '점마다의 색'],
        ['알맞은 그림', '아이콘, 로고, 도표', '화면 캡처, 오려 낸 그림'],
        ['색 바꾸기', '코드로 넣으면 CSS 로 돼요', '파일을 새로 만들어요'],
        ['파일이 커질 때', '도형이 많을 때', '가로세로가 클 때'],
        ['투명한 곳', '담아요', '담아요'],
      ],
    },
    see: ['idea-image-formats', 'svg-inline-vs-file', 'vs-png-jpg-webp', 'vs-svg-canvas', 'svg-viewbox', 'attr-srcset'],
    kw: '아이콘 파일 확장자 로고 흐려요 깨져요 선명하게 레티나 벡터 피엔지 에스브이지',
  },
  {
    id: 'vs-alt-title', name: 'alt / title', ko: '대신하는 글과 풍선 글', cat: 'vs', lv: 2, kind: 'vs',
    easy: '그림에 무엇이 있는지는 늘 alt 에 적어요. title 은 마우스를 올려야 뜨는 덧말이라, 몰라도 되는 것만 적거나 아예 안 적어요.',
    pro: '옛날 어떤 브라우저는 alt 를 풍선으로 띄웠어요. 그래서 아직도 둘을 같은 것으로 아는 사람이 많아요. 지금은 alt 를 적어도 풍선이 뜨지 않아요. 거꾸로 title 만 적으면 낭독기가 그것을 이름으로 쓰기도 하고, 크롬과 사파리는 깨진 그림 자리에 보여 주기도 해요. 하지만 파이어폭스는 빈칸으로 둬요. 기댈 수 있는 것은 alt 하나예요.',
    tips: ['둘에 같은 말을 적지 않아요. 낭독기가 이름으로 한 번, 설명으로 또 한 번 읽기도 해요.', '꾸밈 그림을 alt="" 로 비웠으면 title 도 적지 않아요. 크롬에서는 title 때문에 건너뛰지 않는 그림이 돼요.'],
    code: `<figure>
  <img src="missing.png" alt="해가 뜬 산" width="118" height="74">
  <figcaption>alt 는 못 볼 때</figcaption>
</figure>
<figure>
  <img src="mountain.svg" alt="해가 뜬 산" title="강릉, 첫날"
    width="118" height="74">
  <figcaption>title 은 올려야</figcaption>
</figure>`,
    view: `<figure>
  <img src="missing.png" alt="해가 뜬 산" width="118" height="74">
  <figcaption>alt 는 못 볼 때</figcaption>
</figure>
<figure style="position: relative">
  <img src="mountain.svg" alt="" width="118" height="74">
  <svg width="20" height="26" viewBox="0 0 20 26" style="position: absolute;
    top: 12px; left: 26px"><path d="M2 2v19l5-4 3 7 4-2-3-6h6Z" fill="#fff"
    stroke="#1f2a5c" stroke-width="2" stroke-linejoin="round" /></svg>
  <span style="position: absolute; top: 40px; left: 36px; padding: 1px 8px;
    border: 1px solid #1f2a5c; background: #ffd65a">강릉, 첫날</span>
  <figcaption>title 은 올려야</figcaption>
</figure>`,
    css: `figure {
  display: inline-block;
  margin: 0 8px 0 0;
}
img {
  display: block;
  background: #dbe1ff;
  color: #1f2a5c;
  font-weight: 700;
}`,
    vs: {
      of: ['alt', 'title'],
      rows: [
        ['하는 일', '그림을 대신해요', '덧말을 달아요'],
        ['보이는 때', '그림이 안 나올 때', '마우스를 올렸을 때'],
        ['휴대폰에서', '같은 때에 보여요', '거의 볼 수 없어요'],
        ['화면 낭독기', '그림의 이름으로 읽어요', '설명으로 읽거나 안 읽어요'],
        ['그림마다', '꼭 적어요', '없어도 돼요'],
        ['붙이는 곳', 'img, area, 그림 단추', '어느 태그에나'],
      ],
    },
    see: ['attr-alt', 'attr-title', 'vs-alt-figcaption', 'vs-title-aria-label', 'idea-alt-text', 'css:idea-tooltip'],
    kw: '이미지 설명 대체 텍스트 툴팁 풍선 마우스 올리면 글자 그림 설명 타이틀 alt 안뜸',
  },
  {
    id: 'vs-button-types', name: 'submit / button / reset', ko: '단추의 세 가지 type', cat: 'vs', lv: 2, kind: 'vs',
    easy: '폼을 보내는 단추면 submit, JS 로 다른 일을 시키는 단추면 button 을 적어요. reset 은 적은 것을 한 번에 되돌려 버려서 거의 쓰지 않아요.',
    pro: '글자 칸에서 Enter 를 치면 브라우저는 폼의 첫 submit 단추를 누른 것으로 쳐요. type 을 빼먹은 단추도 submit 이에요. 그래서 맨 앞의 ‘주소 찾기’ 단추에 type 이 없으면, 이름을 적고 Enter 를 칠 때마다 주소 찾기가 열려요. reset 은 칸을 비우는 것이 아니라 페이지를 열 때 있던 값으로 되돌려요. 폼 밖에 있고 form 속성으로 잇지도 않았으면 셋 다 눌러도 아무 일이 없어요.',
    tips: ['단추를 눌렀는데 화면이 깜빡이고 적은 것이 사라지면 type 부터 봐요. 안 적어서 폼이 보내진 거예요.', 'JS 에서 보낼 때는 form.requestSubmit() 을 불러요. form.submit() 은 required 검사를 건너뛰어요.'],
    code: `<form action="#">
  <label>도시 <input name="city" value="제주"></label>
  <p><button type="submit">찾기</button> 폼을 보내요</p>
  <p><button type="button">지도</button> JS 를 기다려요</p>
  <p><button type="reset">취소</button> 처음 값이 돼요</p>
</form>`,
    view: `<p><button type="submit">submit</button> 폼을 보내요</p>
<p><button type="button">button</button> JS 를 기다려요</p>
<p><button type="reset">reset</button> 처음 값이 돼요</p>`,
    css: `p {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 6px 0;
}
button {
  min-width: 76px;
  height: 40px;
  border: 0;
  border-radius: 10px;
  background: #e8ecff;
  color: #1f2a5c;
  font: inherit;
  font-weight: 700;
}
[type="submit"] {
  background: #3451c6;
  color: #fff;
}
[type="reset"] {
  background: #ffe3d3;
  color: #8a3208;
}
input {
  width: 120px;
  padding: 6px 10px;
  font: inherit;
}`,
    vs: {
      of: ['submit', 'button', 'reset'],
      rows: [
        ['누르면', '폼을 보내요', '아무 일도 없어요', '처음 값으로 돌아가요'],
        ['type 을 빼면', '이것이 돼요', '적어야 해요', '적어야 해요'],
        ['칸의 검사', '거쳐요', '상관없어요', '상관없어요'],
        ['칸에서 Enter', '이 단추가 눌려요', '그대로예요', '그대로예요'],
        ['알맞은 곳', '로그인, 찾기, 저장', '펼치기, 더하기, 닫기', '거르기 조건 되돌리기'],
      ],
    },
    see: ['button', 'attr-type', 'form', 'input-reset', 'vs-button-input', 'js:form-request-submit', 'js:event-submit'],
    kw: '버튼 타입 새로고침됨 페이지 넘어감 폼 전송 막기 엔터 초기화 버튼 서브밋 리셋',
  },
  {
    id: 'vs-checkbox-switch', name: 'checkbox / switch', ko: '나중에 적용과 바로 적용', cat: 'vs', lv: 2, kind: 'vs',
    easy: '저장이나 보내기를 눌러야 적용되면 checkbox 를 둬요. 누르는 순간 바로 바뀌는 알림이나 소리 설정이면 switch 로 만들어요.',
    pro: 'switch 라는 태그는 없어요. 체크 상자에 role="switch" 를 적고 CSS 로 모양을 입혀요. 그러면 낭독기가 ‘체크됨’ 대신 ‘켜짐’ 이라고 해요. Space 로 켜는 것과 폼으로 보내는 값은 체크 상자와 똑같아요. 사파리는 17.4 부터 input 에 switch 속성만 적어도 스위치로 그리지만, 크롬과 파이어폭스는 아직 그 속성을 몰라요.',
    tips: ['스위치 아래에 저장 단추를 두지 않아요. 켜진 것을 보고 끝난 줄 알고 나가 버려요.', '약관에 동의하거나 여러 개를 고르는 자리에는 스위치가 어색해요. 종이의 네모 칸이 떠오르면 체크 상자예요.'],
    code: `<form action="#">
  <label><input type="checkbox" name="news"> 여행 소식 받기</label>
  <button type="submit">저장</button>
</form>
<label>
  <input type="checkbox" role="switch" class="switch" checked>
  비 소식 알림
</label>`,
    css: `form,
label {
  display: flex;
  align-items: center;
  gap: 8px;
}
form {
  gap: 14px;
  margin-bottom: 16px;
}
input {
  width: 22px;
  height: 22px;
  margin: 0;
}
button {
  height: 40px;
  padding: 0 14px;
  border: 0;
  border-radius: 10px;
  background: #e8ecff;
  color: #1f2a5c;
  font: inherit;
}
.switch {
  appearance: none;
  position: relative;
  width: 56px;
  height: 32px;
  border-radius: 99px;
  background: #7b8194;
}
.switch::before {
  content: '';
  position: absolute;
  top: 4px;
  left: 4px;
  border: 12px solid #fff;
  border-radius: 50%;
}
.switch:checked { background: #3451c6; }
.switch:checked::before { left: 28px; }`,
    vs: {
      of: ['checkbox', 'switch'],
      rows: [
        ['적용되는 때', '보내기나 저장을 누른 뒤', '누르는 바로 그때'],
        ['낭독기가 하는 말', '체크됨, 체크 안 됨', '켜짐, 꺼짐'],
        ['반쯤 고른 상태', '있어요', '없어요'],
        ['만드는 법', 'type="checkbox"', '거기에 role="switch" 와 CSS'],
        ['알맞은 곳', '동의, 여러 개 고르기', '알림, 어두운 화면, 소리'],
      ],
    },
    see: ['input-checkbox', 'role-switch', 'css:idea-toggle-switch', 'make-notify-settings', 'vs-checkbox-radio', 'css:appearance'],
    kw: '토글 스위치 체크박스 차이 켜고 끄기 온오프 설정 화면 자동 저장 토글버튼',
  },
  {
    id: 'vs-header-head', name: 'header / head', ko: '보이는 머리와 숨은 머리', cat: 'vs', lv: 2, kind: 'vs',
    easy: '화면 위쪽에 보이는 로고와 메뉴는 body 안의 header 에 넣어요. 탭에 뜨는 제목이나 CSS 를 잇는 줄처럼 브라우저가 볼 것은 head 에 적어요.',
    pro: 'head 는 문서에 하나뿐이고 body 보다 먼저 와요. header 는 body 안에서 몇 번이든 써서, 글 하나하나에도 둬요. head 안에 header 를 잘못 적으면 브라우저는 그 자리에서 head 를 닫아요. 그 뒤에 적은 meta 와 link 까지 모두 body 로 밀려나요. 화면은 멀쩡해 보여서, 공유 그림이나 설명이 안 나올 때가 돼서야 알게 돼요.',
    tips: ['개발자 도구에서 head 를 펼쳐 봐요. 적은 meta 가 거기에 없으면 앞에 엉뚱한 태그가 끼어 일찍 닫힌 거예요.', '‘제목을 바꿔 달라’ 는 말은 어느 제목인지 물어요. 탭의 제목은 head 의 title, 화면의 제목은 h1 이에요.'],
    code: `<html lang="ko">
  <head>
    <title>제주 여행</title>
  </head>
  <body>
    <header>
      <b>여행 기록</b>
      <a href="#days">날짜별</a>
    </header>
    <p>첫날은 비가 왔어요.</p>
  </body>
</html>`,
    view: `<div style="width: 250px; border: 2px solid #7b8194; border-radius: 12px; overflow: hidden">
  <div style="display: flex; align-items: end; gap: 10px; padding: 7px 10px 0; background: #d5d9e4">
    <span style="padding: 3px 14px; border-radius: 9px 9px 0 0; background: #ffd65a">제주 여행</span>
    <b style="color: #8a3208">head 의 title</b>
  </div>
  <header style="margin: 0; border-radius: 0">
    <b>여행 기록</b> <a href="#days">날짜별</a>
  </header>
  <p style="margin: 5px 12px">첫날은 비가 왔어요.</p>
</div>`,
    css: `header {
  display: flex;
  gap: 14px;
  padding: 6px 12px;
  border-radius: 8px;
  background: #dbe1ff;
}
header::after {
  content: 'header';
  margin-left: auto;
  color: #1f2a5c;
  font-weight: 700;
}
a { color: #1f2a5c; }`,
    vs: {
      of: ['header', 'head'],
      rows: [
        ['보이는지', '화면에 보여요', '화면에 안 보여요'],
        ['적는 자리', 'body 안', 'body 보다 앞'],
        ['넣는 것', '로고, 메뉴, 제목', 'title, meta, link'],
        ['몇 번', '여러 번 써도 돼요', '문서에 하나'],
        ['누가 보는지', '사람', '브라우저와 검색 로봇'],
      ],
    },
    see: ['header', 'head', 'vs-header-h1', 'idea-head-body', 'title', 'idea-head-order'],
    kw: '헤더 헤드 차이 상단 메뉴 어디에 메타태그 안먹힘 로고 넣는 곳 머리말',
  },
  {
    id: 'vs-header-h1', name: 'header / h1', ko: '머리 상자와 큰 제목', cat: 'vs', lv: 2, kind: 'vs',
    easy: 'h1 은 이 페이지가 무엇인지 말해 주는 제목 한 줄이에요. 그 제목을 로고나 날짜와 한데 묶을 때만 header 로 감싸요.',
    pro: 'header 는 상자일 뿐이라 감싸도 글자가 커지지 않고 문서의 목차에도 오르지 않아요. 목차를 이루는 것은 h1 부터 h6 까지예요. 그래서 header 안에 h1 을 넣는 것이 가장 흔한 꼴이에요. 무엇이 h1 인지는 페이지마다 달라요. 첫 화면에서는 사이트 이름이, 글 페이지에서는 그 글의 제목이 h1 이에요.',
    tips: ['모든 페이지에 똑같이 나오는 로고를 h1 으로 두지 않아요. 제목만 훑는 사람에게 모든 페이지가 같은 이름으로 들려요.', '제목 아래에 부제 한 줄만 붙는다면 header 보다 hgroup 이 맞아요.'],
    code: `<header>
  <a href="#home">여행 기록</a>
  <h1>비 오는 제주</h1>
  <p>12월 3일, 가람</p>
</header>`,
    css: `header {
  position: relative;
  padding: 10px 16px 12px;
  border: 3px solid #3451c6;
  border-radius: 12px;
}
h1 {
  margin: 2px 0;
  padding: 0 8px;
  background: #ffd65a;
  color: #1f2a5c;
  font-size: 26px;
}
p { margin: 0; }
header::after,
h1::after {
  color: #3451c6;
  font: 700 14px sans-serif;
}
header::after {
  content: 'header';
  position: absolute;
  top: 12px;
  right: 14px;
}
h1::after {
  content: 'h1';
  margin-left: 14px;
  color: #8a3208;
}`,
    vs: {
      of: ['header', 'h1'],
      rows: [
        ['무엇인지', '여럿을 묶는 상자', '제목 글 한 줄'],
        ['기본 모습', '꾸밈이 없어요', '크고 굵은 글자'],
        ['문서의 목차', '오르지 않아요', '맨 위에 올라요'],
        ['몇 번', '글마다 둘 수 있어요', '페이지에 하나가 좋아요'],
        ['안에 넣는 것', '제목, 로고, 메뉴, 날짜', '글자와 짧은 인라인 요소'],
      ],
    },
    see: ['header', 'h1', 'hgroup', 'vs-header-head', 'idea-heading-structure', 'make-nav'],
    kw: '헤더 제목 차이 헤딩 에이치원 로고 h1 써도 되나요 제목 태그 상단 영역',
  },
  {
    id: 'vs-nav-menu', name: 'nav / menu', ko: '이동 링크와 명령 단추', cat: 'vs', lv: 2, kind: 'vs',
    easy: '누르면 다른 곳으로 가는 링크를 묶을 때는 nav 로 감싸요. 복사, 저장처럼 그 자리에서 일하는 단추를 늘어놓을 때는 menu 를 써요.',
    pro: '이름만 보면 사이트 위쪽의 메뉴가 menu 일 것 같지만, 그것은 nav 예요. nav 는 목록이 아니라 구역이라서 안에 ul 을 또 둬요. 낭독기 사용자가 한 번에 찾아가는 랜드마크이기도 해요. menu 는 그 자체가 ul 과 같은 목록이라서 바로 안에 li 를 넣어요. 낭독기도 메뉴라고 하지 않고 목록이라고 알려요.',
    tips: ['눌러야 펼쳐지는 사이트 메뉴도 nav 예요. 펼치는 단추와 열리는 링크 목록을 모두 nav 안에 둬요.', 'menu 가 낯설면 ul 에 단추를 넣어도 괜찮아요. 브라우저와 낭독기가 다루는 법은 똑같아요.'],
    code: `<nav aria-label="여행지">
  <ul>
    <li><a href="#jeju">제주</a></li>
    <li><a href="#busan">부산</a></li>
    <li><a href="#jeonju">전주</a></li>
  </ul>
</nav>
<menu>
  <li><button type="button">복사</button></li>
  <li><button type="button">저장</button></li>
  <li><button type="button">인쇄</button></li>
</menu>`,
    css: `ul,
menu {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
nav { margin-bottom: 14px; }
nav ul::before { content: 'nav'; }
menu::before { content: 'menu'; }
nav ul::before,
menu::before {
  width: 46px;
  color: #b3400a;
  font-weight: 700;
}
a {
  color: #3451c6;
  line-height: 40px;
}
button {
  height: 40px;
  padding: 0 11px;
  border: 0;
  border-radius: 10px;
  background: #dbe1ff;
  color: #1f2a5c;
  font: inherit;
}`,
    vs: {
      of: ['nav', 'menu'],
      rows: [
        ['누르면', '다른 곳으로 가요', '그 자리에서 일해요'],
        ['안에 드는 것', '링크, 대개 ul 로 묶어서', 'li 에 넣은 단추'],
        ['화면 낭독기', '이동 영역으로 알려요', '목록으로 알려요'],
        ['기본 모습', '꾸밈이 없어요', 'ul 처럼 점과 들여쓰기'],
        ['알맞은 곳', '위쪽 메뉴, 목차, 쪽 번호', '글 고치기 도구, 사진 단추'],
      ],
    },
    see: ['nav', 'menu', 'make-nav', 'idea-buttons-vs-links', 'role-toolbar', 'role-menu'],
    kw: '메뉴 태그 네비게이션 내비 차이 상단 메뉴 툴바 도구 모음 무슨 태그 네브',
  },
  {
    id: 'vs-th-td', name: 'th / td', ko: '이름표 칸과 자료 칸', cat: 'vs', lv: 2, kind: 'vs',
    easy: '줄이나 열의 이름을 적는 칸이면 th, 거기에 딸린 값을 담는 칸이면 td 를 써요. 맨 윗줄뿐 아니라 줄마다 맨 앞의 이름 칸도 th 예요.',
    pro: '표를 눈으로 보면 위와 왼쪽을 훑어 값의 뜻을 알아요. 낭독기는 th 를 보고 그 일을 대신해서, 15도가 든 칸에 가면 ‘제주, 기온’ 을 같이 읽어 줘요. 모두 td 면 숫자만 들려요. 굵은 글자와 가운데 정렬은 기본 꾸밈일 뿐이라 CSS 로 바꿔도 뜻이 남아요. 거꾸로 td 를 굵게 칠한다고 이름표가 되지는 않아요.',
    tips: ['그 칸만 남기고 손으로 가려 봐요. 값이 아니라 무엇의 값인지를 말하는 칸이면 th 예요.', '맨 왼쪽 위는 ‘도시’ 처럼 적을 말이 있으면 th, 비워 두면 td 예요.'],
    code: `<table>
  <tr>
    <th scope="col">도시</th>
    <th scope="col">날씨</th>
    <th scope="col">기온</th>
  </tr>
  <tr>
    <th scope="row">서울</th>
    <td>맑음</td>
    <td>18도</td>
  </tr>
  <tr>
    <th scope="row">제주</th>
    <td>비</td>
    <td>15도</td>
  </tr>
</table>`,
    css: `table { border-collapse: collapse; }
th,
td {
  padding: 4px 10px;
  border: 2px solid #fff;
}
th {
  background: #3451c6;
  color: #fff;
}
td {
  background: #e8ecff;
  color: #1f2a5c;
}
th::after,
td::after {
  margin-left: 6px;
  font-size: 12px;
}
th::after { content: 'th'; }
td::after { content: 'td'; }`,
    vs: {
      of: ['th', 'td'],
      rows: [
        ['담는 것', '줄이나 열의 이름', '그 이름에 딸린 값'],
        ['화면 낭독기', '딸린 값마다 함께 읽어요', '이름 다음에 읽어요'],
        ['기본 모습', '굵게, 가운데로', '보통 글자, 왼쪽으로'],
        ['scope', '적어요. col 이나 row', '적지 않아요'],
        ['안에 못 넣는 것', '제목 태그, header, section', '거의 없어요'],
      ],
    },
    see: ['th', 'td', 'attr-scope', 'idea-table-a11y', 'vs-colspan-rowspan', 'make-timetable'],
    kw: '표 제목 칸 머리글 차이 테이블 헤더 굵은 칸 티에이치 티디 표 만들기',
  },
  {
    id: 'vs-colspan-rowspan', name: 'colspan / rowspan', ko: '옆으로, 아래로 합치기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '같은 줄의 옆 칸까지 넓히려면 colspan, 아랫줄까지 길게 늘이려면 rowspan 을 적어요. 둘은 합친 만큼 td 를 빼는 줄이 달라요.',
    pro: '이름이 헷갈리면 col 은 세로줄, row 는 가로줄로 풀어 봐요. colspan="2" 는 세로줄 둘을 차지하니 옆으로 넓어지고, rowspan="2" 는 가로줄 둘을 차지하니 아래로 길어져요. colspan 은 바로 그 tr 에서, rowspan 은 그 아래 tr 에서 td 를 빼요. 한 칸에 둘을 함께 적으면 네모지게 합쳐져요. 0 을 적었을 때도 달라서, rowspan 은 묶음의 끝까지 가고 colspan 은 1 로 봐요.',
    tips: ['줄마다 칸 수를 더해 봐요. colspan 은 적은 수만큼, 위에서 내려온 칸도 하나로 세서 모든 줄이 같아야 해요.', '합치기는 CSS 로 켜고 끌 수 없어요. 좁은 화면에서 풀어야 할 표라면 처음부터 합치지 않는 편이 나아요.'],
    code: `<table>
  <tr><td colspan="2">토요일</td></tr>
  <tr><td>서울</td><td>부산</td></tr>
</table>
<table>
  <tr><td rowspan="2">제주</td><td>오전</td></tr>
  <tr><td>오후</td></tr>
</table>`,
    css: `table {
  display: inline-table;
  border-collapse: collapse;
}
table + table { margin-left: 8px; }
td {
  height: 46px;
  padding: 0 11px;
  border: 2px solid #fff;
  background: #dbe1ff;
  color: #1f2a5c;
  text-align: center;
}
[colspan],
[rowspan] {
  background: #ffd65a;
  line-height: 1.3;
}
[colspan]::after,
[rowspan]::after {
  display: block;
  color: #8a3208;
  font-weight: 700;
}
[colspan]::after { content: 'colspan'; }
[rowspan]::after { content: 'rowspan'; }`,
    vs: {
      of: ['colspan', 'rowspan'],
      rows: [
        ['늘어나는 쪽', '옆으로', '아래로'],
        ['td 를 빼는 곳', '바로 그 줄', '그 아래 줄들'],
        ['너무 크게 적으면', '세로줄이 더 생겨요', '묶음의 끝에서 잘려요'],
        ['0 을 적으면', '1 로 봐요', '묶음의 끝까지 가요'],
        ['알맞은 곳', '여러 세로줄을 묶는 제목', '여러 줄에 걸친 값'],
      ],
    },
    see: ['attr-colspan', 'attr-rowspan', 'vs-th-td', 'why-table-crooked', 'make-timetable', 'idea-table-a11y'],
    kw: '셀 병합 칸 합치기 표 합치기 가로 세로 차이 콜스팬 로우스팬 헷갈려 시간표',
  },
  {
    id: 'vs-caption-figcaption', name: 'caption / figcaption', ko: '표 제목과 그림 설명', cat: 'vs', lv: 2, kind: 'vs',
    easy: '표의 제목은 table 안 맨 앞의 caption 에 적어요. 사진이나 도표에 붙는 설명은 figure 로 묶고 figcaption 에 적어요.',
    pro: 'caption 은 표의 이름이 돼요. 그래서 낭독기로 표에 들어서면 이 글부터 들려요. figcaption 은 보이는 설명일 뿐, 저절로 figure 의 이름이 되지 않아요. 표를 figure 로 감쌌다면 둘 가운데 하나만 적어요. figcaption 만 적으면 표의 이름이 비니, 그 id 를 table 의 aria-labelledby 에 적어 이어요.',
    tips: ['caption 은 표의 너비 안에서 꺾여요. 좁은 표에 긴 제목이 여러 줄로 쌓이면 table 에 min-width 를 줘요.', '사진 석 장을 figure 하나에 담고 figcaption 하나로 설명해도 돼요. 저마다 설명이 있으면 figure 를 나눠요.'],
    code: `<table>
  <caption>주말 기온</caption>
  <tr><th scope="row">서울</th><td>18도</td></tr>
  <tr><th scope="row">제주</th><td>15도</td></tr>
</table>
<figure>
  <img src="mountain.svg" alt="해가 뜬 산" width="112" height="70">
  <figcaption>첫날의 강릉</figcaption>
</figure>`,
    css: `table,
figure {
  display: inline-table;
  width: 112px;
  margin: 0 12px 0 0;
  vertical-align: bottom;
}
table { border-collapse: collapse; }
th,
td {
  padding: 5px 8px;
  border: 1px solid #9aa5e8;
}
img { display: block; }
caption,
figcaption {
  padding: 3px 8px;
  background: #ffd65a;
  color: #1f2a5c;
  font-weight: 700;
  text-align: center;
}`,
    vs: {
      of: ['caption', 'figcaption'],
      rows: [
        ['붙는 곳', '표', '그림, 도표, 코드, 인용문'],
        ['적는 자리', 'table 안의 맨 앞', 'figure 안의 맨 앞이나 맨 뒤'],
        ['이름이 되는지', '표의 이름이 돼요', '저절로는 안 돼요'],
        ['기본 모습', '표 위의 가운데', '적은 자리 그대로, 왼쪽'],
        ['자리 바꾸기', 'CSS 의 caption-side', '태그를 옮겨 적어요'],
      ],
    },
    see: ['caption', 'figcaption', 'vs-figure-img', 'vs-alt-figcaption', 'css:caption-side', 'aria-labelledby'],
    kw: '캡션 표 이름 넣기 그림 제목 사진 아래 글 차이 테이블 제목 설명 다는 법',
  },
  {
    id: 'vs-figure-img', name: 'figure / img', ko: '설명 달린 묶음과 그림', cat: 'vs', lv: 2, kind: 'vs',
    easy: '그림만 보이면 되는 자리에는 img 하나로 충분해요. ‘그림 1’ 처럼 설명을 붙여 한 덩어리로 다룰 때만 figure 로 감싸요.',
    pro: 'figure 는 그림을 보여 주는 태그가 아니라 묶는 상자예요. 그림이 없어도 되고, 표나 코드, 인용문, 영상을 담기도 해요. 본문 옆으로 빼거나 맨 뒤로 옮겨도 글이 이어지는지 봐요. 이어지면 figure 가 어울리고, 그 자리에 없으면 말이 안 되는 그림이면 문단 안의 img 로 둬요. 로고와 아이콘, 꾸밈 그림은 감싸지 않아요.',
    tips: ['img 를 figure 로 감쌌더니 그림이 안쪽으로 밀렸다면 고장이 아니에요. figure 에 기본으로 붙는 양옆 40px 이에요.', '그림을 누르면 크게 보이게 할 때는 a 나 button 으로 img 만 감싸요. figcaption 까지 감싸면 글을 골라 복사하기 어려워요.'],
    code: `<p>아침은 <img src="weather.svg" alt="해와 구름"
  width="40" height="30"> 이었어요.</p>
<figure>
  <img src="mountain.svg" alt="해가 뜬 산" width="96" height="60">
  <figcaption>그림 1.<br>강릉의 아침</figcaption>
</figure>`,
    css: `p { margin: 0 0 8px; }
p img { vertical-align: middle; }
figure {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 226px;
  margin: 0;
  padding: 8px;
  border: 2px dashed #b3400a;
  border-radius: 10px;
}`,
    vs: {
      of: ['figure', 'img'],
      rows: [
        ['하는 일', '설명과 함께 묶어요', '그림을 보여 줘요'],
        ['안에 넣는 것', '그림, 표, 코드, 인용문', '없어요. 닫는 태그도 없어요'],
        ['그림의 설명', 'figcaption 으로 보여 줘요', 'alt 에 적어 둬요'],
        ['놓이는 꼴', '줄 하나를 통째로', '글자처럼 줄 안에'],
        ['기본 여백', '위아래 1em, 양옆 40px', '없어요'],
        ['알맞은 곳', '번호 붙은 도표, 작품 사진', '아이콘, 로고, 글 속 그림'],
      ],
    },
    see: ['figure', 'img', 'figcaption', 'vs-caption-figcaption', 'vs-alt-figcaption', 'css:margin'],
    kw: '피규어 이미지 감싸기 차이 사진 넣을 때 여백 생김 그림이 안쪽으로 밀려요 언제',
  },
  {
    id: 'vs-code-pre', name: 'code / pre', ko: '코드라는 뜻과 줄 지키기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '문장 속의 짧은 코드는 code 로 감싸요. 여러 줄이면 줄바꿈과 들여쓰기가 남게 pre 안에 code 를 넣어요.',
    pro: 'code 는 컴퓨터 코드라는 뜻만 더해요. 여러 줄을 넣으면 줄바꿈이 빈칸 하나로 줄어서 한 줄로 붙어요. pre 는 적은 모양을 지킬 뿐 코드라는 뜻은 없어요. 그래서 코드 블록은 둘을 겹쳐 쓰고, 시나 글자로 그린 그림처럼 코드가 아닌 글은 pre 만 써요. pre 는 문단 안에 넣을 수 없어요. p 안에 적으면 브라우저가 그 앞에서 p 를 닫아요.',
    tips: ['pre 바로 뒤의 줄바꿈은 사라지지만 code 뒤의 것은 남아요. 맨 위에 빈 줄이 보이면 <pre><code> 에 코드를 바로 붙여 적어요.', 'HTML 을 가지런히 하려고 들여쓰면 그 빈칸까지 화면에 나와요. pre 안의 글은 맨 왼쪽부터 적어요.'],
    code: `<p>글자색은 <code>color</code> 로 바꿔요.</p>
<pre><code>h1 {
  color: blue;
}</code></pre>`,
    css: `p { margin: 0 0 10px; }
p code {
  padding: 2px 8px;
  border-radius: 6px;
  background: #dbe1ff;
  color: #1f2a5c;
}
pre {
  margin: 0;
  padding: 8px 14px;
  border-radius: 10px;
  background: #1f2a5c;
  color: #fff;
  font-size: 15px;
  line-height: 1.45;
}`,
    vs: {
      of: ['code', 'pre'],
      rows: [
        ['하는 일', '코드라고 알려요', '적은 모양을 지켜요'],
        ['줄바꿈', '빈칸 하나로 줄어요', '그대로 남아요'],
        ['놓이는 꼴', '글자처럼 줄 안에', '줄 하나를 통째로'],
        ['p 안에', '쓸 수 있어요', '쓸 수 없어요'],
        ['글꼴', '고정폭', '고정폭'],
        ['혼자 쓰는 곳', '속성 이름, 파일 이름', '시, 글자로 그린 그림'],
      ],
    },
    see: ['code', 'pre', 'vs-kbd-samp-code', 'css:white-space', 'idea-whitespace', 'char-lt-gt'],
    kw: '코드 블록 여러 줄 코드 보여 주기 줄바꿈 안됨 들여쓰기 사라짐 프리 태그',
  },
  {
    id: 'vs-kbd-samp-code', name: 'kbd / samp / code', ko: '누를 키, 나온 말, 코드', cat: 'vs', lv: 3, kind: 'vs',
    easy: '사람이 누르거나 쳐 넣을 것은 kbd, 컴퓨터가 화면에 내보낸 말은 samp, 프로그램에 적는 것은 code 로 감싸요.',
    pro: '생김새는 셋 다 고정폭 글꼴뿐이라 누가 만든 글자인지로 골라요. 겹치면 뜻이 더 좁아져요. kbd 안에 키마다 kbd 를 또 넣으면 함께 누르는 키가 되고, kbd 안의 samp 는 화면에 보이는 메뉴를 고르라는 뜻이에요. samp 안의 kbd 는 내가 친 글자가 화면에 다시 찍힌 것이에요. 낭독기는 대개 셋을 보통 글처럼 읽으니, 누르라는 말은 문장으로도 적어요.',
    tips: ['오류 글을 옮겨 적을 때는 samp 가 맞아요. 코드 블록에 넣으면 따라 쳐야 하는 줄 알아요.', '키 모양 테두리는 저절로 생기지 않아요. border 와 아래쪽 그림자를 줘서 키처럼 보이게 해요.'],
    code: `<p>누를 키 <kbd>Ctrl</kbd> + <kbd>S</kbd></p>
<p>나온 말 <samp>저장했어요.</samp></p>
<p>적는 것 <code>save();</code></p>`,
    css: `p { margin: 0 0 10px; }
kbd,
samp,
code {
  display: inline-block;
  margin-left: 4px;
  padding: 1px 10px;
  border-radius: 6px;
  font-size: 15px;
}
kbd {
  border: 1px solid #7b8194;
  background: #fff;
  box-shadow: 0 3px 0 #7b8194;
}
samp {
  background: #1f2a5c;
  color: #ffd65a;
}
code {
  background: #dbe1ff;
  color: #1f2a5c;
}`,
    vs: {
      of: ['kbd', 'samp', 'code'],
      rows: [
        ['만드는 쪽', '쓰는 사람', '컴퓨터', '짜는 사람'],
        ['담는 것', '키, 넣을 명령', '오류 글, 나온 결과', '태그, 함수, 파일 이름'],
        ['여러 줄이면', '드물어요', 'pre 안에 넣어요', 'pre 안에 넣어요'],
        ['역할 (ARIA)', '없어요', '없어요', 'code'],
        ['기본 모습', '고정폭 글꼴', '고정폭 글꼴', '고정폭 글꼴'],
      ],
    },
    see: ['kbd', 'samp', 'code', 'vs-code-pre', 'var', 'css:font-family'],
    kw: '단축키 표시 키보드 모양 터미널 결과 오류 메시지 적기 차이 자판 입력 출력',
  },
  {
    id: 'vs-mark-strong', name: 'mark / strong', ko: '형광펜과 중요한 말', cat: 'vs', lv: 2, kind: 'vs',
    easy: '검색한 낱말처럼 지금 눈에 띄어야 할 곳은 mark 로 칠해요. 누가 언제 읽어도 중요한 말은 strong 으로 감싸요.',
    pro: 'strong 은 글을 쓴 사람이 정해요. 그래서 글과 함께 늘 붙어 있어요. mark 는 읽는 때에 맞춰 붙였다 떼요. 다른 낱말을 찾으면 칠한 자리도 옮겨 가요. 남의 글을 옮기며 한 부분을 내가 짚어 줄 때도 mark 예요. 원래 글쓴이가 힘준 말이 아니라는 뜻이 되거든요. 낭독기는 대개 둘 다 따로 알려 주지 않아요.',
    tips: ['mark 는 글자색도 검정으로 바꿔요. 어두운 화면에 맞추려면 background 와 color 를 함께 정해요.', '글 속에서 찾은 낱말이 많으면 태그로 감싸지 않아도 돼요. JS 의 CSS.highlights 로 칠하면 HTML 이 그대로 남아요. 사파리는 17.2 부터 돼요.'],
    code: `<p>찾은 말: 바다</p>
<ul>
  <li>밤 <mark>바다</mark> 걷기</li>
  <li><mark>바다</mark> 앞 숙소</li>
</ul>
<p><strong>11시까지 방을 비워 주세요.</strong></p>`,
    css: `p { margin: 0; }
ul {
  margin: 0 0 8px;
  padding-left: 20px;
}`,
    vs: {
      of: ['mark', 'strong'],
      rows: [
        ['까닭', '지금 찾는 것이라서', '원래 중요해서'],
        ['언제까지', '찾는 말이 바뀌면 옮겨 가요', '늘 그 자리예요'],
        ['기본 모습', '노란 바탕, 검은 글자', '굵은 글자'],
        ['겹쳐 쓰면', '달라지지 않아요', '더 중요하다는 뜻'],
        ['알맞은 곳', '찾은 낱말, 내가 짚은 줄', '주의할 점, 마감'],
      ],
    },
    see: ['mark', 'strong', 'vs-strong-b', 'js:make-highlight-word', 'css:highlight', 'css:make-highlighter'],
    kw: '형광펜 하이라이트 검색어 강조 노란색 배경 차이 마크 스트롱 글자 칠하기',
  },
  {
    id: 'vs-abbr-dfn', name: 'abbr / dfn', ko: '줄임말과 풀이하는 낱말', cat: 'vs', lv: 3, kind: 'vs',
    easy: '줄여 쓴 말에 원래 말을 달아 주려면 abbr 을 써요. 낱말의 뜻을 바로 그 문장에서 풀어 주고 있으면 그 낱말을 dfn 으로 감싸요.',
    pro: '풀이가 있는 곳이 서로 달라요. abbr 은 title 속성에 숨겨 두고, dfn 은 같은 문단이나 구역, dl 의 짝 안에 글로 적혀 있어야 해요. 그래서 dfn 은 뜻을 푸는 한 곳에만 붙어요. 그 자리에 id 를 달아 두면 다른 글에서 링크로 불러올 수 있어요. 줄임말의 뜻을 풀어 주는 문장이라면 둘을 겹쳐서 dfn 안에 abbr 을 넣어요.',
    tips: ['누구나 아는 줄임말까지 abbr 로 감싸지 않아요. 점선 밑줄이 여기저기 생겨 링크로 잘못 봐요.', '한글은 기울이면 읽기 어려워요. dfn 에는 font-style: normal 을 주고 굵기나 색으로 티를 내요.'],
    code: `<p>도착 <abbr title="도착 예정 시각">ETA</abbr> 18:20</p>
<p><dfn>장마</dfn>는 여름에 여러 날 이어서 내리는 비예요.</p>`,
    view: `<p style="position: relative; margin-bottom: 40px">도착
  <abbr title="도착 예정 시각">ETA</abbr> 18:20
  <span style="position: absolute; top: 28px; left: 52px; padding: 0 10px;
    border: 1px solid #1f2a5c; background: #ffd65a">도착 예정 시각</span></p>
<p style="max-width: 220px"><dfn>장마</dfn>는 여름에 여러 날 이어서 내리는 비예요.</p>`,
    css: `p { margin: 0 0 14px; }
abbr,
dfn {
  color: #3451c6;
  font-size: 20px;
  font-weight: 700;
}
dfn { font-style: normal; }`,
    vs: {
      of: ['abbr', 'dfn'],
      rows: [
        ['하는 일', '줄이기 전의 말을 달아요', '뜻을 푸는 낱말을 짚어요'],
        ['풀이가 있는 곳', 'title 속성', '같은 문단이나 dl 짝의 글'],
        ['몇 번 쓰나', '나올 때마다 써도 돼요', '뜻을 푸는 한 곳만'],
        ['기본 모습', 'title 이 있으면 점선 밑줄', '기운 글자'],
        ['역할 (ARIA)', '없어요', 'term'],
        ['알맞은 곳', 'ETA, GMT', '용어 풀이, 규칙의 낱말'],
      ],
    },
    see: ['abbr', 'dfn', 'dl', 'attr-title', 'vs-alt-title', 'css:text-decoration-style'],
    kw: '약어 약자 용어 정의 뜻풀이 점선 밑줄 왜 생김 차이 준말 풀어쓰기',
  },
  {
    id: 'vs-time-data', name: 'time / data', ko: '날짜 달기와 값 달기', cat: 'vs', lv: 3, kind: 'vs',
    easy: '‘내일 저녁’ 처럼 적은 글에 정확한 날짜를 달아 두려면 time 을 써요. 방 번호처럼 날짜가 아닌 값은 data 에 달아요.',
    pro: '둘 다 화면에는 아무것도 더하지 않아요. 사람이 읽을 글에 기계가 읽을 값을 매달아 둘 뿐이에요. time 의 값은 꼴이 정해져 있어요. datetime 을 빼면 태그 사이의 글이 값이 되니, 그때는 글이 2026-12-24 같은 꼴이어야 해요. data 의 값은 꼴이 마음대로인 대신 value 를 꼭 적어야 해요. 값은 JS 나 검색 로봇이 읽어 갈 때 쓰여요.',
    tips: ['‘3일 전’ 처럼 날마다 바뀌는 글에 time 이 요긴해요. JS 가 datetime 만 읽고 글을 다시 적어 주면 돼요.', '글자에 딸린 값이 아니라 카드나 줄에 붙일 값이면 data 태그보다 data-id 같은 속성이 편해요.'],
    code: `<p>배는
  <time datetime="2026-12-24T18:00">내일 저녁 6시</time>에 떠나요.</p>
<p>방은
  <data value="R-204">바다가 보이는 방</data>이에요.</p>`,
    css: `p { margin: 0 0 10px; }
time,
data {
  display: inline-block;
  color: #3451c6;
  font-weight: 700;
  vertical-align: top;
}
time::after,
data::after {
  display: block;
  padding: 0 8px;
  background: #1f2a5c;
  color: #ffd65a;
  font: 700 13px/22px monospace;
}
time::after { content: attr(datetime); }
data::after { content: attr(value); }`,
    vs: {
      of: ['time', 'data'],
      rows: [
        ['달아 두는 값', '날짜, 시각, 걸린 시간', '그 밖의 무엇이든'],
        ['적는 속성', 'datetime', 'value'],
        ['속성을 빼면', '안의 글을 값으로 봐요', '잘못 적은 HTML 이에요'],
        ['값의 꼴', '정해져 있어요', '마음대로예요'],
        ['JS 로 읽기', 'el.dateTime', 'el.value'],
        ['알맞은 곳', '올린 날, 떠나는 시각', '물건 번호, 셈할 숫자'],
      ],
    },
    see: ['time', 'data', 'attr-datetime', 'attr-data', 'js:make-time-ago', 'js:dataset'],
    kw: '날짜 태그 시간 표시 기계가 읽는 값 차이 datetime 형식 데이터 태그 타임',
  },
  {
    id: 'vs-details-dialog', name: 'details / dialog', ko: '펼치는 상자와 뜨는 창', cat: 'vs', lv: 2, kind: 'vs',
    easy: '읽던 자리에서 더 볼 사람만 펼쳐 보게 하려면 details 를 써요. 하던 일을 멈추고 답을 받아야 하면 위로 뜨는 dialog 를 띄워요.',
    pro: 'details 를 펼치면 아래의 글이 그만큼 밀려 내려가요. 안의 글도 본문이라서 읽던 흐름이 끊기지 않아요. dialog 는 자리를 차지하지 않고 다른 것을 덮어요. showModal() 로 열면 초점이 창 안에 갇히고 뒤는 눌리지 않아요. details 는 summary 가 단추 노릇을 하지만, dialog 는 여는 단추를 따로 만들어 이어야 해요.',
    tips: ['약관이나 큰 표처럼 긴 글은 창에 넣지 않아요. 창 안에서 또 굴려야 해서 읽다가 놓쳐요. details 로 펼쳐요.', 'details 에 꼭 알아야 할 말을 접어 두지 않아요. 펼치지 않고 지나가면 있는 줄도 몰라요.'],
    code: `<details open>
  <summary>준비물</summary>
  우산, 지도, 충전기
</details>
<p>아홉 시에 모여요.</p>
<button type="button" commandfor="ask"
  command="show-modal">나가기</button>
<dialog id="ask" aria-label="나가기">
  <p>적은 것을 버리고 나갈까요?</p>
  <form method="dialog">
    <button>나가기</button>
  </form>
</dialog>`,
    view: `<div style="display: flex; gap: 14px; line-height: 1.4">
  <div style="box-sizing: border-box; width: 120px; height: 114px; padding: 9px 11px;
    border: 2px solid #9aa5e8; border-radius: 10px">
    <b>▾ 준비물</b>
    <div style="margin: 4px 0 10px; padding: 4px 8px; background: #ffd65a; color: #1f2a5c">우산, 지도</div>
    <div style="height: 8px; background: #d5d9e4"></div>
    <div style="height: 8px; margin-top: 8px; background: #d5d9e4"></div>
  </div>
  <div style="position: relative; box-sizing: border-box; width: 120px; height: 114px; padding: 11px;
    border: 2px solid #9aa5e8; border-radius: 10px">
    <div style="height: 8px; background: #d5d9e4"></div>
    <div style="height: 8px; margin-top: 8px; background: #d5d9e4"></div>
    <div style="height: 8px; margin-top: 8px; background: #d5d9e4"></div>
    <div style="height: 8px; margin-top: 8px; background: #d5d9e4"></div>
    <div style="height: 8px; margin-top: 8px; background: #d5d9e4"></div>
    <div style="position: absolute; top: 30px; left: 14px; right: 14px; padding: 12px 0;
      border-radius: 8px; background: #3451c6; color: #fff; text-align: center">나갈까요?</div>
  </div>
</div>`,
    css: `summary {
  padding: 8px 0;
  cursor: pointer;
}
button {
  height: 40px;
  padding: 0 14px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
}
dialog {
  border: 2px solid #9aa5e8;
  border-radius: 12px;
}`,
    vs: {
      of: ['details', 'dialog'],
      rows: [
        ['열면', '아래 글이 밀려요', '다른 것 위에 떠요'],
        ['뒤쪽 글', '이어서 읽어요', 'showModal() 이면 막혀요'],
        ['여는 단추', 'summary 가 맡아요', '따로 만들어 이어요'],
        ['닫기', '한 번 더 눌러요', 'Esc 나 창 안의 단추'],
        ['페이지에서 찾기', '새 브라우저는 펼쳐 줘요', '닫혀 있으면 못 찾아요'],
        ['알맞은 곳', '자주 묻는 질문, 자세한 표', '지울지 묻기, 로그인'],
      ],
    },
    see: ['details', 'dialog', 'vs-dialog-popover', 'make-accordion', 'make-modal', 'js:dialog-show-modal'],
    kw: '아코디언 모달 펼치기 접기 팝업 차이 더보기 열고 닫기 자바스크립트 없이 창',
  },
  {
    id: 'vs-disabled-inert', name: 'disabled / inert', ko: '하나 막기와 통째로 막기', cat: 'vs', lv: 3, kind: 'vs',
    easy: '지금 쓸 수 없는 단추나 입력 칸 하나에는 disabled 를 적어요. 열린 창 뒤의 페이지처럼 글과 링크까지 한꺼번에 막을 때는 inert 를 써요.',
    pro: 'disabled 는 단추, 입력 칸, fieldset 같은 폼 요소에만 먹어요. 흐려지고, 낭독기는 쓸 수 없는 단추라고 알려 줘요. inert 는 어느 태그에나 붙고 안의 것을 모두 막지만 모습은 그대로예요. 낭독기에는 아예 없는 것이 돼요. 폼을 보낼 때도 달라요. disabled 인 칸의 값은 빠지고, inert 안의 값은 막혀 있어도 함께 가요.',
    tips: ['inert 안에 빈 required 칸이 있으면 보내기를 눌러도 아무 말 없이 멈춰요. 알려 줄 칸으로 갈 수 없어서예요.', '매진된 표를 disabled 로 막으면 까닭도 옆에 적어요. 흐린 단추만 보고는 왜 안 되는지 몰라요.'],
    code: `<p>
  <button type="button" disabled>배 매진</button>
  <button type="button">기차</button>
</p>
<div class="box" inert>
  <label>도시 <input value="제주"></label>
  <a href="#days">일정 보기</a>
</div>`,
    css: `p { margin: 0 0 12px; }
button {
  height: 40px;
  margin-right: 6px;
  padding: 0 14px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
}
button:disabled {
  background: #d5d9e4;
  color: #5b6170;
}
.box {
  display: flex;
  align-items: center;
  gap: 12px;
  width: fit-content;
  padding: 10px 14px;
  border: 2px dashed #b3400a;
  border-radius: 10px;
}
.box[inert] > * { opacity: 0.4; }
input {
  width: 56px;
  padding: 4px 6px;
  font: inherit;
}`,
    vs: {
      of: ['disabled', 'inert'],
      rows: [
        ['막는 것', '단추나 칸. fieldset 이면 안의 칸 모두', '안에 든 것 모두'],
        ['붙이는 곳', '폼 요소에만', '어느 태그에나'],
        ['모습', '흐려져요', '그대로예요. CSS 로 흐리게 해요'],
        ['화면 낭독기', '쓸 수 없다고 알려요', '없는 것처럼 지나가요'],
        ['폼을 보내면', '값이 빠져요', '값이 같이 가요'],
        ['알맞은 곳', '매진된 표, 지난 날짜', '열린 창 뒤의 페이지'],
      ],
    },
    see: ['attr-disabled', 'attr-inert', 'vs-readonly-disabled', 'fieldset', 'aria-disabled', 'css:disabled'],
    kw: '비활성화 클릭 막기 버튼 막기 화면 잠그기 포커스 막기 뒤에 안눌리게 이너트',
  },
  {
    id: 'vs-fieldset-section', name: 'fieldset / section', ko: '칸 묶음과 글 구역', cat: 'vs', lv: 2, kind: 'vs',
    easy: '한 질문에 딸린 라디오나 주소 칸 몇 개를 묶을 때는 fieldset 이에요. 제목을 달아 페이지를 나눌 때는 section 을 써요.',
    pro: 'fieldset 은 legend 에 적은 글이 저절로 묶음의 이름이 돼요. 그래서 낭독기로 ‘기차’ 칸에 들어서면 ‘가는 방법’ 도 함께 들려요. section 은 제목을 적는 것만으로는 이름이 안 생겨서 aria-labelledby 로 이어야 해요. 폼이 길다고 모두 fieldset 으로 나눌 필요는 없어요. 묶음의 제목 없이 칸 이름만 들어도 알 수 있으면 section 과 h2 로 넉넉해요.',
    tips: ['긴 신청서는 둘을 함께 써요. 단계마다 section 과 h2 로 나누고, 그 안의 라디오 묶음만 fieldset 으로 감싸요.', '테두리가 예쁘다고 글을 fieldset 으로 감싸지 않아요. 낭독기에는 이름 없는 그룹으로 들려요.'],
    code: `<fieldset>
  <legend>가는 방법</legend>
  <label><input type="radio" name="way" checked> 기차</label>
  <label><input type="radio" name="way"> 배</label>
</fieldset>
<section>
  <h2>첫째 날</h2>
  <p>바닷가를 걸어요.</p>
</section>`,
    css: `fieldset {
  width: 200px;
  margin: 0 0 10px;
  padding: 4px 14px 8px;
  border: 2px solid #b3400a;
  border-radius: 10px;
}
legend {
  padding: 0 6px;
  color: #b3400a;
  font-weight: 700;
}
label { margin-right: 14px; }
section {
  padding-left: 14px;
  border-left: 6px solid #3451c6;
}
h2 {
  margin: 0;
  color: #3451c6;
  font-size: 18px;
}
p { margin: 0; }`,
    vs: {
      of: ['fieldset', 'section'],
      rows: [
        ['묶는 것', '한 질문에 딸린 칸들', '한 주제의 글과 그림'],
        ['제목을 적는 법', 'legend', 'h2 같은 제목 태그'],
        ['제목이 이름으로', '저절로 돼요', 'aria-labelledby 로 이어요'],
        ['한꺼번에 막기', 'disabled', 'inert'],
        ['기본 모습', '테두리와 그 위의 제목', '꾸밈이 없어요'],
        ['알맞은 곳', '라디오 묶음, 주소 칸', '소개, 일정, 후기'],
      ],
    },
    see: ['fieldset', 'legend', 'section', 'vs-section-div', 'vs-checkbox-radio', 'role-group'],
    kw: '입력칸 묶기 라디오 그룹 테두리 상자 폼 나누기 차이 필드셋 섹션 신청서',
  },
  {
    id: 'vs-label-aria-label', name: 'label / aria-label', ko: '보이는 이름과 들리는 이름', cat: 'vs', lv: 2, kind: 'vs',
    easy: '입력 칸의 이름은 화면에 보이는 label 로 적어요. 돋보기만 둔 찾기 칸처럼 글을 둘 자리가 정말 없을 때만 aria-label 을 써요.',
    pro: 'label 은 누구에게나 보이고 누르는 자리도 넓혀 줘요. 체크 상자처럼 작은 칸은 글을 눌러도 켜져요. aria-label 은 낭독기와 말로 조종하는 도구에만 닿아서, 눈으로 보는 사람은 그림만 보고 짐작해야 해요. 대신 붙는 곳이 넓어요. label 을 이을 수 없는 링크, 표, nav 에도 이름을 달 수 있어요. 둘을 함께 적으면 aria-label 만 읽혀요.',
    tips: ['옆에 ‘찾기’ 단추가 있으면 그 글을 칸의 이름으로 빌려 써요. aria-labelledby 에 단추의 id 를 적어요.', '페이지를 번역해서 보는 사람에게는 aria-label 이 옮겨지지 않을 때도 있어요. 보이는 글은 거의 옮겨져요.'],
    code: `<label for="city">떠나는 곳</label>
<input id="city" value="서울">
<div class="find">
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
    <circle cx="10" cy="10" r="6.5" />
    <path d="M15 15l6 6" />
  </svg>
  <input type="search" aria-label="여행지 찾기">
</div>`,
    view: `<label for="city">떠나는 곳</label>
<input id="city" value="서울">
<div class="find">
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
    <circle cx="10" cy="10" r="6.5" />
    <path d="M15 15l6 6" />
  </svg>
  <input type="search" aria-label="여행지 찾기" style="width: 84px">
  <span style="padding: 3px 10px; border-radius: 9px; background: #ffd65a; color: #1f2a5c">“여행지 찾기”</span>
</div>`,
    css: `label {
  margin-right: 8px;
  color: #3451c6;
  font-weight: 700;
}
input {
  box-sizing: border-box;
  width: 120px;
  height: 40px;
  padding: 0 10px;
  border: 2px solid #9aa5e8;
  border-radius: 8px;
  font: inherit;
}
.find {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 14px;
}
circle,
path {
  fill: none;
  stroke: #3451c6;
  stroke-width: 3;
  stroke-linecap: round;
}`,
    vs: {
      of: ['label', 'aria-label'],
      rows: [
        ['눈으로 보면', '보여요', '안 보여요'],
        ['글을 누르면', '칸에 커서가 들어가요', '누를 글이 없어요'],
        ['둘 다 적으면', '읽히지 않아요', '이쪽만 읽혀요'],
        ['적는 꼴', '따로 있는 태그', '칸에 적는 속성'],
        ['붙는 곳', '거의 입력 칸', '입력 칸, 링크, 표, nav'],
        ['알맞은 곳', '거의 모든 입력 칸', '돋보기만 있는 찾기 칸'],
      ],
    },
    see: ['label', 'aria-label', 'vs-title-aria-label', 'vs-placeholder-label', 'idea-accessible-name', 'make-search-form'],
    kw: '라벨 아리아라벨 입력창 이름 접근성 이름 차이 검색창 라벨 없이 스크린리더 낭독기',
  },
  {
    id: 'vs-labelledby-describedby', name: 'aria-labelledby / aria-describedby', ko: '이름 잇기와 설명 잇기', cat: 'vs', lv: 3, kind: 'vs',
    easy: '그것이 무엇인지 말해 주는 글은 aria-labelledby 로 이어 이름으로 삼아요. 주의할 점처럼 덧붙는 글은 aria-describedby 로 이어요.',
    pro: '낭독기는 대개 이름, 종류, 설명 차례로 읽어요. 이름은 늘 읽지만 설명은 조금 뜸을 들였다 읽기도 하고, 꺼 두고 쓰는 사람도 있어요. aria-labelledby 는 원래 있던 이름을 밀어내요. 아래 단추처럼 제 id 를 함께 적어야 ‘지우기’ 가 남아요. aria-describedby 는 이름을 건드리지 않고 뒤에 붙어요. 그래서 오류 글이나 적는 법은 이쪽에 이어요.',
    tips: ['id 를 잘못 적어도 아무 경고가 없어요. 개발자 도구의 접근성 창에서 이름과 설명이 잡혔는지 봐요.', '이름으로 이은 글을 눌러도 칸에 커서가 들어가지 않아요. 입력 칸이라면 label 이 먼저예요.'],
    code: `<h2 id="trip">제주 여행</h2>
<button type="button" id="del"
  aria-labelledby="del trip" aria-describedby="warn">지우기</button>
<p id="warn">되돌릴 수 없어요.</p>`,
    view: `<h2><b style="background: #dbe1ff">제주 여행</b> <small>이름</small></h2>
<button type="button">지우기</button>
<p><b style="background: #ffd65a; color: #1f2a5c">되돌릴 수 없어요.</b> <small>설명</small></p>`,
    css: `h2 {
  margin: 0 0 6px;
  font-size: 18px;
}
button {
  height: 40px;
  padding: 0 16px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
}
p { margin: 6px 0 0; }
b { padding: 2px 8px; }
small {
  margin-left: 4px;
  color: #b3400a;
  font-size: 15px;
}`,
    vs: {
      of: ['labelledby', 'describedby'],
      rows: [
        ['맡는 일', '이름', '덧붙는 설명'],
        ['읽는 차례', '맨 먼저', '이름과 종류를 읽은 뒤'],
        ['원래 이름은', '밀려나요', '그대로 남아요'],
        ['안 읽힐 때', '거의 없어요', '설명을 꺼 두면 안 읽혀요'],
        ['적는 값', 'id. 여럿이면 띄어 적어요', 'id. 여럿이면 띄어 적어요'],
        ['알맞은 글', '제목, 물건의 이름', '적는 법, 주의, 오류 글'],
      ],
    },
    see: ['aria-labelledby', 'aria-describedby', 'aria-description', 'vs-label-aria-label', 'idea-accessible-name', 'aria-errormessage'],
    kw: '접근성 이름 설명 차이 도움말 읽히게 id 연결 라벨드바이 디스크라이브드바이 안읽음',
  },
  {
    id: 'vs-src-href', name: 'src / href', ko: '가져올 주소와 갈 주소', cat: 'vs', lv: 2, kind: 'vs',
    easy: '그림, 영상, 스크립트처럼 이 자리에 가져와 쓸 파일은 src 에 적어요. 누르면 갈 곳처럼 이어만 둘 주소는 href 에 적어요.',
    pro: 'src 는 source, href 는 hypertext reference 를 줄인 말이에요. src 의 파일은 그 태그의 속을 채워서, 주소가 틀리면 그 자리가 깨지거나 비어요. a 의 href 는 누를 때까지 아무것도 받지 않아요. CSS 를 잇는 link 만 헷갈려요. 파일을 바로 받는데도 href 를 써요. CSS 는 어느 한 자리에 들어가는 것이 아니라 문서 전체와 이어지기 때문이에요.',
    tips: ['파일이 안 불러와지면 속성 이름부터 봐요. script 에 href 를, link 에 src 를 적으면 오류도 없이 지나가요.', '누르면 큰 사진이 열리게 하려면 둘을 함께 써요. a 의 href 에 큰 파일을, 안의 img 의 src 에 작은 파일을 적어요.'],
    code: `<figure>
  <img src="mountain.svg" alt="해가 뜬 산" width="112" height="70">
  <figcaption>src: 이리로</figcaption>
</figure>
<figure>
  <a href="mountain.svg">산 그림</a>
  <figcaption>href: 저리로</figcaption>
</figure>`,
    css: `figure {
  display: inline-block;
  margin: 0 12px 0 0;
  text-align: center;
  vertical-align: top;
}
img,
a {
  display: block;
  box-sizing: border-box;
  width: 112px;
  height: 70px;
}
a {
  padding-top: 21px;
  border: 2px dashed #3451c6;
  color: #3451c6;
}
a::after { content: ' ↗'; }
figcaption {
  margin-top: 4px;
  font-weight: 700;
}`,
    vs: {
      of: ['src', 'href'],
      rows: [
        ['하는 일', '가져와서 이 자리에 넣어요', '주소를 이어 둬요'],
        ['받는 때', '페이지를 열 때', '누를 때. CSS 는 바로 받아요'],
        ['주소가 틀리면', '그 자리가 비거나 깨져요', '눌렀을 때 못 찾는다고 해요'],
        ['쓰는 태그', 'img, script, iframe, video', 'a, link, area, base'],
        ['#이름 적기', '거의 안 써요', '페이지 안의 자리로 가요'],
      ],
    },
    see: ['attr-src', 'attr-href', 'vs-link-a', 'vs-link-script', 'idea-url-path', 'vs-absolute-relative-url'],
    kw: '소스 에이치레프 차이 주소 속성 경로 어디에 이미지 링크 헷갈림 불러오기',
  },
  {
    id: 'vs-link-a', name: 'link / a', ko: '파일 잇기와 누르는 링크', cat: 'vs', lv: 2, kind: 'vs',
    easy: '사람이 눌러서 옮겨 갈 링크는 a 로 만들어요. link 는 CSS 나 탭 아이콘을 이 문서에 잇는 태그라서 화면에 아무것도 나오지 않아요.',
    pro: 'link 는 이름과 달리 누르는 링크를 만들지 않아요. 닫는 태그가 없어서 글을 감싸지도 못해요. a 대신 적으면 글은 보이지만 누를 수 없는 보통 글이 돼요. 둘 다 href 와 rel 을 쓰지만 rel 에 적는 말이 달라요. stylesheet, icon, preload 는 link 의 것이고 nofollow, noopener 는 a 의 것이에요. next, prev, author 는 둘 다에 써요.',
    tips: ['CSS 의 :link 는 link 태그와 상관없어요. 아직 안 가 본 a 를 고르는 선택자예요.', '사이트 메뉴를 head 에 link 로 적으면 화면에 하나도 안 나와요. 사람이 볼 것은 a 로 body 에 적어요.'],
    code: `<link rel="stylesheet" href="style.css">
<p class="file">link: 이어 둔 CSS 가 칠한 글</p>
<p><a href="#jeju">a: 제주로 가기</a></p>`,
    view: `<link rel="stylesheet" href="style.css">
<p style="display: flex; align-items: center; gap: 12px">
  <b style="padding: 3px 12px; border: 2px dashed #7b8194; border-radius: 8px; color: #5b6170">link</b>
  화면에는 없어요
</p>
<p style="position: relative">
  <a href="#jeju" style="font-size: 26px; font-weight: 700">제주로 가기</a>
  <svg width="26" height="30" viewBox="0 0 26 30" style="position: absolute; top: 24px; left: 112px">
    <path d="M9 28 3 19q-1-4 4-2V5q0-3 2.5-3T12 5v8l9 2q3 1 2 5l-2 8Z" fill="#fff"
      stroke="#1f2a5c" stroke-width="2" stroke-linejoin="round" /></svg>
</p>`,
    css: `p { margin: 0 0 14px; }
a {
  color: #3451c6;
  line-height: 40px;
}`,
    vs: {
      of: ['link', 'a'],
      rows: [
        ['화면에는', '아무것도 안 보여요', '누를 글이 보여요'],
        ['쓰는 쪽', '브라우저가 알아서', '사람이 눌러서'],
        ['적는 곳', '대개 head', 'body'],
        ['닫는 태그', '없어요', '있어요'],
        ['rel 에 적는 말', 'stylesheet, icon', 'noopener, nofollow'],
        ['알맞은 곳', 'CSS 파일, 탭 아이콘', '다른 페이지, 페이지 안의 자리'],
      ],
    },
    see: ['link', 'a', 'vs-src-href', 'attr-rel', 'link-stylesheet', 'css:link'],
    kw: '링크 태그 하이퍼링크 차이 link 안눌림 클릭 안됨 css 연결 주소 연결 링크 거는 법',
  },
  {
    id: 'vs-link-script', name: 'link / script', ko: 'CSS 잇기와 JS 잇기', cat: 'vs', lv: 2, kind: 'vs',
    easy: 'CSS 파일은 link 의 href 에, JS 파일은 script 의 src 에 적어 이어요. script 는 파일만 이을 때도 닫는 태그를 꼭 적어요.',
    pro: 'link 는 닫는 태그가 없고, script 는 </script> 를 만날 때까지 모두 코드로 읽어요. 그래서 script 를 닫지 않으면 뒤의 글이 통째로 사라져요. 차례의 뜻도 달라요. CSS 는 힘이 같은 규칙이 부딪치면 뒤에 적은 파일이 이겨요. JS 는 앞에 적은 파일이 먼저 돌아서, 뒤의 파일이 앞의 것을 쓸 수 있어요. 둘 다 head 에 두고 script 에는 defer 를 붙이는 꼴이 무난해요.',
    tips: ['link 를 body 끝에 두지 않아요. 꾸밈 없는 글이 먼저 보였다가 갑자기 바뀌어요.', '파일 없이 그 자리에 바로 적을 때는 짝이 달라져요. CSS 는 style 태그에, JS 는 script 태그 사이에 적어요.'],
    code: `<head>
  <link rel="stylesheet" href="style.css">
  <script defer src="count.js" data-who="defer"></script>
</head>
<body>
  <p class="file">style.css 가 칠한 글이에요.</p>
  <ul>
    <li>우산</li>
    <li>지도</li>
  </ul>
</body>`,
    view: `<link rel="stylesheet" href="style.css">
<script src="count.js"></script>
<svg viewBox="0 0 250 118" width="250" height="118" font-size="15" font-weight="700">
  <path d="M14 4h66l22 22v88H14Z" fill="#dbe1ff" />
  <path d="M80 4v22h22" fill="#3451c6" />
  <text x="58" y="60" font-size="26" text-anchor="middle" fill="#1f2a5c">CSS</text>
  <text x="58" y="90" text-anchor="middle" fill="#1f2a5c">link href</text>
  <path d="M148 4h66l22 22v88h-88Z" fill="#ffd65a" />
  <path d="M214 4v22h22" fill="#b3400a" />
  <text x="192" y="60" font-size="26" text-anchor="middle" fill="#1f2a5c">JS</text>
  <text x="192" y="90" text-anchor="middle" fill="#1f2a5c">script src</text>
</svg>`,
    vs: {
      of: ['link', 'script'],
      rows: [
        ['잇는 것', 'CSS, 탭 아이콘, 글꼴', 'JS'],
        ['주소를 적는 곳', 'href', 'src'],
        ['닫는 태그', '없어요', '꼭 적어요'],
        ['여러 개면', '뒤의 규칙이 이겨요', '앞의 것이 먼저 돌아요'],
        ['받는 동안', '화면 그리기를 미뤄요', 'HTML 읽기도 멈춰요'],
        ['빠뜨리기 쉬운 것', 'rel="stylesheet"', 'defer'],
      ],
    },
    see: ['link', 'script', 'link-stylesheet', 'vs-defer-async', 'vs-css-three-ways', 'why-css-not-linked'],
    kw: 'css 연결 js 연결 외부 파일 불러오기 스타일시트 자바스크립트 파일 넣기 적용 안됨',
  },
  {
    id: 'vs-preload-prefetch', name: 'preload / prefetch / preconnect', ko: '지금 것, 다음 것, 연결만', cat: 'vs', lv: 3, kind: 'vs',
    easy: '지금 페이지에서 곧 쓸 파일은 preload, 다음 페이지에서 쓸 파일은 prefetch 로 적어요. 파일은 모르고 서버만 알 때는 preconnect 예요.',
    pro: 'HTML 에 적힌 img 와 script 는 브라우저가 알아서 일찍 찾아요. 그래서 CSS 속의 글꼴처럼 늦게 드러나는 것에만 힌트를 적어요. 같은 문서에 셋을 다 적으면 preload 한 것이 본문의 그림보다 먼저 오고, prefetch 한 것은 맨 위에 적어도 맨 나중에 와요. preconnect 는 아무것도 받지 않아요. 사파리는 prefetch 를 아직 몰라서, 안 받아도 탈이 없는 파일에만 써요.',
    tips: ['preload 로 받은 CSS 는 아직 먹지 않아요. rel="stylesheet" 로 한 번 더 이어야 꾸밈이 돼요.', '적기 전과 뒤를 네트워크 탭에서 견줘요. 첫 화면이 빨라지지 않았으면 지워요. 먼저 받는 것이 늘면 다른 것이 밀려요.'],
    code: `<head>
  <link rel="preload" href="mountain.svg" as="image">
  <link rel="prefetch" href="night.svg">
  <link rel="preconnect" href="https://cdn.example.com">
</head>
<body>
  <p>받는 때만 달라져요. 화면은 그대로예요.</p>
</body>`,
    view: `<link rel="preload" href="mountain.svg" as="image">
<link rel="prefetch" href="night.svg">
<link rel="preconnect" href="https://cdn.example.com">
<svg viewBox="0 0 252 114" width="252" height="114" font-size="14" text-anchor="middle">
  <rect x="18" y="3" width="48" height="56" rx="6" fill="#3451c6" />
  <path d="M42 15v28m-11-11 11 11 11-11" fill="none" stroke="#fff" stroke-width="5" />
  <rect x="102" y="3" width="48" height="56" rx="6" fill="none" stroke="#3451c6"
    stroke-width="3" stroke-dasharray="7 5" />
  <path d="M126 15v28m-11-11 11 11 11-11" fill="none" stroke="#3451c6" stroke-width="5" />
  <path d="M190 31h40" stroke="#b3400a" stroke-width="5" />
  <circle cx="186" cy="31" r="13" fill="#b3400a" />
  <circle cx="234" cy="31" r="13" fill="#b3400a" />
  <g font-weight="700">
    <text x="42" y="82">preload</text>
    <text x="126" y="82">prefetch</text>
    <text x="210" y="82">preconnect</text>
  </g>
  <text x="42" y="105">지금 쓸 것</text>
  <text x="126" y="105">다음에 쓸 것</text>
  <text x="210" y="105">연결만</text>
</svg>`,
    vs: {
      of: ['preload', 'prefetch', 'preconnect'],
      rows: [
        ['쓰는 때', '지금 페이지에서 곧', '다음 페이지에서', '서버만 알 때'],
        ['미리 하는 일', '파일 받기', '파일 받기', '서버와 연결하기'],
        ['받는 순위', 'as 의 종류를 따라요', '맨 나중이에요', '받지 않아요'],
        ['꼭 적을 것', 'as. 글꼴이면 crossorigin 도', '없어요', '글꼴이면 crossorigin'],
        ['사파리', '돼요', '아직 안 돼요', '돼요'],
        ['알맞은 곳', 'CSS 속의 글꼴', '다음 글의 그림', '사진을 주는 서버'],
      ],
    },
    see: ['link-preload', 'link-prefetch', 'link-preconnect', 'idea-resource-hints', 'attr-fetchpriority', 'idea-critical-path'],
    kw: '프리로드 프리페치 프리커넥트 차이 미리 불러오기 로딩 속도 글꼴 늦게 뜸 빠르게',
  },
  {
    id: 'vs-noopener-noreferrer', name: 'noopener / noreferrer', ko: '창 끊기와 온 곳 숨기기', cat: 'vs', lv: 3, kind: 'vs',
    easy: '새 창이 내 창을 건드리지 못하게만 하려면 noopener 로 충분해요. 어느 사이트에서 왔는지까지 숨겨야 할 때만 noreferrer 를 적어요.',
    pro: 'noreferrer 는 noopener 가 하는 일까지 해요. 그래서 둘을 나란히 적을 까닭이 없어요. target="_blank" 링크는 요즘 브라우저가 저절로 끊어 줘요. 크롬은 88, 파이어폭스는 79, 사파리는 12.1 부터예요. 숨기지 않아도 다른 사이트에는 페이지 주소가 아니라 사이트 주소까지만 가요. 주소 속의 검색어나 번호가 새어 나갈 걱정은 기본값만으로도 덜 수 있어요.',
    tips: ['rel="noopener noreferrer" 를 습관처럼 붙이면, 내가 보낸 손님을 받는 쪽이 세지 못해요. 서로 알려 주는 사이라면 빼요.', '내 사이트 안의 링크에는 둘 다 적지 않아요. noreferrer 를 적으면 내 방문 통계에서도 앞 페이지가 사라져요.'],
    code: `<p>
  <a href="https://example.com" target="_blank"
    rel="noopener">날씨 사이트</a>
  온 곳을 알려요.
</p>
<p>
  <a href="https://example.com" target="_blank"
    rel="noreferrer">숙소 사이트</a>
  온 곳을 숨겨요.
</p>`,
    view: `<a href="https://example.com"></a><a href="https://example.com"></a>
<svg viewBox="0 0 252 114" width="252" height="114" font-size="14" text-anchor="middle">
  <g fill="#fff" stroke="#3451c6" stroke-width="3">
    <path d="M2 4h54v44H2zM2 66h54v44H2z" />
    <path d="M156 4h94v44h-94z" />
  </g>
  <path d="M156 66h94v44h-94z" fill="#1f2a5c" />
  <path d="M60 36h28M124 36h28M60 98h28M124 98h28" stroke="#7b8194" stroke-width="3" />
  <path d="m100 30 12 12m0-12-12 12M100 92l12 12m0-12-12 12" stroke="#b3400a" stroke-width="4" />
  <g fill="#1f2a5c">
    <text x="29" y="31">내 창</text>
    <text x="29" y="93">내 창</text>
    <text x="106" y="22" font-weight="700">noopener</text>
    <text x="106" y="84" font-weight="700">noreferrer</text>
    <text x="203" y="31">온 곳 알아요</text>
  </g>
  <text x="203" y="93" fill="#ffd65a">온 곳 몰라요</text>
</svg>`,
    vs: {
      of: ['noopener', 'noreferrer'],
      rows: [
        ['막는 것', '새 창이 내 창을 건드리기', '거기에 더해 온 곳 알리기'],
        ['새 창의 opener', 'null 이에요', 'null 이에요'],
        ['받는 쪽 통계', '내 사이트에서 왔다고 나와요', '주소를 직접 친 것 같아요'],
        ['안 적으면', '_blank 는 저절로 돼요', '저절로 되지 않아요'],
        ['알맞은 곳', '이름 붙인 창으로 여는 링크', '온 곳이 비밀인 링크'],
      ],
    },
    see: ['rel-noopener', 'rel-noreferrer', 'idea-link-safety', 'target-blank', 'vs-target', 'attr-referrerpolicy'],
    kw: '새 창 링크 보안 rel 뭐 적어야 유입 경로 리퍼러 숨기기 노오프너 노리퍼러 둘 다',
  },
  {
    id: 'vs-absolute-relative-url', name: '상대 주소 / 절대 주소', ko: '줄여 적기와 다 적기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '내 사이트 안의 그림과 페이지는 상대 주소로 짧게 적어요. 다른 사이트로 가는 링크와 밖에 알려 줄 내 주소는 https 부터 다 적은 절대 주소예요.',
    pro: '상대 주소는 지금 문서의 주소에 이어 붙여 풀어요. 그래서 시험 서버에서도, 사이트 주소가 바뀐 뒤에도 고칠 것이 없어요. 절대 주소는 어디에 옮겨 적어도 같은 곳을 가리켜요. 내 문서를 떠나서 읽히는 것은 이쪽이어야 해요. 공유 카드의 그림을 적는 og:image, 대표 주소를 적는 canonical, 메일에 넣는 링크와 그림이 그래요.',
    tips: ['앞의 https 를 빼고 example.com 이라고만 적으면 상대 주소로 풀려요. 내 사이트에서 그런 이름의 파일을 찾다가 404 가 나요.', '모든 페이지에 똑같이 들어가는 메뉴와 로고는 / 로 시작하게 적어요. 폴더가 깊어져도 같은 곳을 찾아가요.'],
    code: `<p>상대 <a href="jeju.html">제주 글</a></p>
<p>절대
  <a href="https://example.com/jeju.html">제주 글</a></p>`,
    view: `<p style="margin: 0 0 12px">상대 주소
  <span style="display: block; padding: 5px 8px; border-radius: 8px; background: #e8ecff; color: #5b6170;
    font: 13px/22px monospace">https://example.com/<a href="jeju.html"
      style="padding: 3px 0; background: #ffd65a; color: #1f2a5c; font-weight: 700">jeju.html</a></span></p>
<p style="margin: 0">절대 주소
  <span style="display: block; padding: 5px 8px; border-radius: 8px; background: #e8ecff;
    font: 13px/22px monospace"><a href="https://example.com/jeju.html"
      style="padding: 3px 0; background: #ffd65a; color: #1f2a5c; font-weight: 700">https://example.com/jeju.html</a></span></p>`,
    vs: {
      of: ['상대 주소', '절대 주소'],
      rows: [
        ['적는 꼴', '파일 이름이나 / 로 시작', 'https 부터 끝까지'],
        ['기준', '지금 문서의 주소', '없어요. 늘 같은 곳이에요'],
        ['사이트를 옮기면', '고칠 것이 없어요', '하나하나 고쳐요'],
        ['메일에 붙이면', '엉뚱한 곳을 가리켜요', '그대로 열려요'],
        ['알맞은 곳', '내 사이트의 그림과 메뉴', '바깥 링크, og:image'],
      ],
    },
    see: ['idea-url-path', 'attr-href', 'base', 'link-canonical', 'meta-og', 'js:url'],
    kw: '상대경로 절대경로 차이 경로 이미지 안나옴 404 점점슬래시 링크 주소 적는 법 루트',
  },
  {
    id: 'vs-png-jpg-webp', name: 'png / jpg / webp', ko: '캡처용, 사진용, 만능', cat: 'vs', lv: 2, kind: 'vs',
    easy: '웹에 올릴 그림은 사진이든 캡처든 webp 로 저장하면 대개 가장 작아요. 남에게 파일로 줄 때는 사진은 jpg, 캡처는 png 가 무난해요.',
    pro: 'jpg 는 눈이 잘 못 느끼는 부분을 버려서 사진을 작게 만들어요. 대신 글자 둘레가 지저분해지고 투명한 곳을 못 담아요. png 는 하나도 버리지 않아서 글자가 또렷하지만, 사진을 담으면 jpg 의 몇 배로 커져요. webp 는 두 방식이 다 있어요. 사진은 버리는 쪽으로, 캡처는 안 버리는 쪽(무손실)으로 저장해요. 사파리도 14(2020년)부터 열어서 이제 모든 브라우저가 보여 줘요.',
    tips: ['jpg 를 열어 고치고 또 jpg 로 저장하면 할 때마다 조금씩 뭉개져요. 원본은 따로 두고 올릴 때만 내보내요.', '투명한 그림을 jpg 로 바꾸면 빈 곳이 흰색이나 검은색으로 채워져요. 로고 둘레에 네모가 생겼다면 이것부터 봐요.'],
    code: `<figure>
  <img src="weather.png" alt="해와 구름" width="74" height="54">
  <figcaption>png</figcaption>
</figure>
<figure>
  <img src="weather.jpg" alt="해와 구름" width="74" height="54">
  <figcaption>jpg</figcaption>
</figure>
<figure>
  <img src="weather.webp" alt="해와 구름" width="74" height="54">
  <figcaption>webp</figcaption>
</figure>`,
    view: `<figure>
  <img src="data:image/png;base64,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" alt="해와 구름" width="74" height="54">
  <figcaption>png</figcaption>
</figure>
<figure>
  <img src="data:image/jpeg;base64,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" alt="해와 구름" width="74" height="54">
  <figcaption>jpg</figcaption>
</figure>
<figure>
  <img src="data:image/webp;base64,UklGRiwFAABXRUJQVlA4WAoAAAAQAAAASQAANQAAQUxQSMcBAAANkGzbliIpN0a4u7u7O/nQH3B3mLvDe7FWj3rVHHcd8Qv9Anf9AGfsOrK0qIgCphExAaj5pDVDEjK1IgFIa8R/KJGU0CJEEhQxjBRwiUVBSeA0JABsJE8sCgoACkodg41kdJvQt8WPN0+eZQgAVQQthsFOgdUb+gFo1H1Uk7OVbwADahG4GAbp9Ary+6/evOUSALUIXhywcQ0Ktzz8archxKjYMBlld3XcplFg6nqU3/r1cBz18Hmo7m0MS+G3bn8M6zytvfIxhyhDAmgzwRMSlyImZAsspErj4Hv8fYAaUJhhVL00UMpKL299nhOjNJMTD4TMxDXz1nRnAp9spJw6Tjl8aeZr+AL4ZSOlIDYFvOzlaxB8s5FS+Q/G+aoiO/X17t780MDWF06tC44YDuLlco9poYGQwEA8YGd9cGmGEQ83Tx6PAWCaVYqox+1jUYB4VglJ4FaeqUyKAURSSACQXt8+aMPMCMC2iACwPwGc7TErBojkUQLYn0gzomSbB8D+RFoQKWmOWuRyLEU1R/D3J60divJJDamlLonE+lCKRLyAorDwajkGVT/qODy18CxEoamF91nEQalFNcVwKAqnqLLYUP6BAQBWUDggPgMAAFARAJ0BKkoANgA+aSiRRaQioZs63VRABoS2BDgC+AP0AW4BjuasCmIYcLRrnmvMnzAe/j1AcsB6nPMB+vX7Ae8p6L/QA/ZnrAPQA8tf9ufgo/cL9qvaSu9lICgBDMvFf9Db/f0OUN5uAwIFK4+fQLMToziH/owJkRRBTTptDSxnEmS7SO8pYkSLSsNxcfIXBJ01gAD9xP0G//+SD///IvRK6z7OF4riR28VlrR32mfdT5IsWJIoaiOIZbVXN/zem+a0S3Z/w/qrzIZj8UCwY+yANmtU+IxpPEOfANcSaJtN+cT+T1l7s9O10j8LnhG4R+Li2XVTmSevaeuFxW+b9Vb9WW93JS0ZQ7MYHX/t/BJH6QOQnmWhY4QwgkjTT6fLpH/iPN/MJDxcwSDM4EhHI+8V8ET/TqaEnLGL93FJX1EX3g+Yk0gCEiVP3t0iDPuv8LhnRCb0da47GPS/lJHuZ+gPOKaFZ5HhFzWITAG0R4p2nzQzz2v0YfvvHgCbiQ+flrgPU2FgutyIpVB1bdZBLAhOulNVRtuL/foDTXRmPdI68zz8YlxhKahjXk2uubJtLlv13XvClvxHSwPZvpXMZthrzlZf5JJ1Jw/GiG5Cu6wKUwATijjoOFHPumwOae3YCi6kuVfbBdKWhq30vg9NANJtuASFB4yR5pM6FdJHf6VE8K7CZo9dUKV5PGMZmfqCcLeNfwt1VPMTD29d10q3//+6lWNwQyai2Ed7v/H++Tu9aVf2dgUlRAG7X+xavXzNEF3Gy6ARYVXinYTw7M5P47z2JkgxybCWZqwS5W0H6qf8mgnrojBJ4A1PlK42WOD9aak/WMrj3J5TtX05BuaD+2qsD6ma0isleblNWf/evHFDqap8cH4L/Qh8xDVQvggRVQmY3zkyxbAPA9UNHSRf/+J33T8//z6ncafE5P6ej5LiZxIUm+oZOiG/2ADZlx6ywi/cSUSQPBXLDoMBK80gs/r+nwMLPz9rbPw1fusyJCj9bkmj3px5QtqOVUyFj53m42yvF7eZoRrIjvErg5AgS4Onoy7I2bO8fjka/LYLA6s88Vz5jlApRKeAN1M/6zlfiNwEyAkIswlYugFtYAAA" alt="해와 구름" width="74" height="54">
  <figcaption>webp</figcaption>
</figure>`,
    css: `figure {
  float: left;
  margin: 0;
  padding: 16px 4px 10px;
  background: repeating-linear-gradient(
    45deg, #ffd65a 0 8px, #ffe596 8px 16px);
}
img { display: block; }
figcaption {
  margin-top: 6px;
  color: #1f2a5c;
  font-weight: 700;
  text-align: center;
}`,
    vs: {
      of: ['png', 'jpg', 'webp'],
      rows: [
        ['알맞은 것', '캡처, 글자가 든 그림', '사진', '웹에 올릴 거의 모두'],
        ['버리는 색', '없어요', '조금 있어요', '골라서 정해요'],
        ['투명한 곳', '담아요', '못 담아요', '담아요'],
        ['사진을 담으면', '몇 배로 커요', '작아요', '대개 더 작아요'],
        ['열리는 곳', '어디서나', '어디서나', '2020년 뒤의 브라우저'],
      ],
    },
    see: ['vs-svg-png', 'idea-image-formats', 'vs-picture-srcset', 'picture', 'js:canvas-to-blob', 'css:image-rendering'],
    kw: '확장자 차이 제이피지 피엔지 웹피 avif 사진 용량 줄이기 배경 투명 뭐로 저장 jpeg',
  },
  {
    id: 'vs-mp4-webm', name: 'mp4 / webm', ko: '어디서나와 더 가볍게', cat: 'vs', lv: 2, kind: 'vs',
    easy: '파일을 하나만 둘 거면 어디서나 재생되는 mp4 로 만들어요. 용량을 줄이려고 webm 도 만들었다면 webm 을 먼저, mp4 를 맨 뒤에 적어요.',
    pro: 'mp4 와 webm 은 영상을 담는 상자의 이름이에요. 재생이 되는지는 안에 든 압축 방식(코덱)이 정해요. mp4 에는 대개 H.264 가, webm 에는 VP9 나 AV1 이 들어요. 브라우저는 source 를 위에서부터 보고 재생할 수 있는 첫 파일을 골라요. 그래서 누구나 되는 mp4 를 앞에 두면 webm 은 쓰일 일이 없어요. 아이폰은 iOS 17.4(2024년)부터 webm 을 제대로 재생해요.',
    tips: ['배경이 투명한 webm 은 사파리에서 투명한 곳이 검게 나와요. 스티커처럼 띄울 영상이면 사파리부터 봐요.', 'mp4 인데 소리만 나고 화면이 검다면 속이 HEVC 일 때가 많아요. H.264 로 다시 뽑아요.'],
    code: `<video controls muted playsinline
  width="240" height="150">
  <source src="jeju.webm" type="video/webm">
  <source src="jeju.mp4" type="video/mp4">
</video>`,
    view: `<video hidden preload="none">
  <source src="jeju.webm" type="video/webm">
  <source src="jeju.mp4" type="video/mp4">
</video>
<p style="display: flex; align-items: center; gap: 12px; width: 220px; margin: 0 0 8px; padding: 9px 14px;
  border-radius: 10px; background: #3451c6; color: #fff"><b>1</b>
  <b style="width: 66px; font-size: 21px">webm</b> 되면 이것</p>
<p style="display: flex; align-items: center; gap: 12px; width: 220px; margin: 0; padding: 9px 14px;
  border-radius: 10px; background: #ffd65a; color: #1f2a5c"><b>2</b>
  <b style="width: 66px; font-size: 21px">mp4</b> 안 되면 이것</p>`,
    vs: {
      of: ['mp4', 'webm'],
      rows: [
        ['재생되는 곳', '거의 어디서나', '옛 아이폰에서는 안 돼요'],
        ['하나만 둔다면', '이것으로 해요', '모자라요'],
        ['source 의 차례', '맨 뒤에', '맨 앞에'],
        ['안에 드는 코덱', '대개 H.264', 'VP9, AV1'],
        ['같은 화질이면', '대개 더 커요', '대개 더 작아요'],
        ['type 에 적는 말', 'video/mp4', 'video/webm'],
      ],
    },
    see: ['video', 'source', 'idea-media-formats', 'vs-video-gif', 'attr-type', 'js:media-element'],
    kw: '동영상 확장자 차이 영상 재생 안됨 아이폰 재생 안됨 코덱 h264 vp9 웹엠 엠피포',
  },
  {
    id: 'vs-video-gif', name: 'video / gif', ko: '짧은 영상과 움짤', cat: 'vs', lv: 2, kind: 'vs',
    easy: '웹 페이지에서 움직이는 화면은 짧아도 video 로 넣어요. gif 는 메신저나 메일처럼 그림만 붙일 수 있는 곳에 보낼 때 써요.',
    pro: '여섯 초짜리 이 예시는 mp4 가 28KB 인데, 초마다 열 장씩 담은 gif 로 바꾸니 500KB 를 넘었어요. gif 는 장마다 색을 256가지까지만 담아서, 노을처럼 서서히 바뀌는 색에 띠가 생겨요. 멈추거나 되감을 수도 없어요. 움짤처럼 보이게 하려면 video 에 autoplay, muted, loop, playsinline 을 함께 적어요. 저절로 돌면서도 용량은 작아요. 아래 실행 화면의 gif 는 아주 작게 줄여 담은 것이라 더 거칠어요.',
    tips: ['다섯 초 넘게 저절로 움직이는 것에는 멈출 방법이 있어야 해요. 어지러워서 글을 못 읽는 사람이 있어요.', '움직이는 webp 도 있어요. img 로 넣고 대개 gif 보다 작지만, 멈출 수 없는 것은 똑같아요.'],
    code: `<figure>
  <video src="jeju.mp4" controls muted loop playsinline
    width="200" height="125"></video>
  <figcaption>video: 멈추고 되감아요</figcaption>
</figure>
<figure>
  <img src="jeju.gif" alt="해가 지는 제주 바다"
    width="200" height="125">
  <figcaption>gif: 쉬지 않고 돌아요</figcaption>
</figure>`,
    view: `<video src="jeju.mp4" style="display: none" preload="none"></video>
<img src="data:image/gif;base64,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" alt="" style="display: none">
<p style="margin: 0"><b>mp4</b> 28KB</p>
<div style="width: 13px; height: 26px; margin-bottom: 10px; background: #3451c6"></div>
<p style="margin: 0"><b>gif</b> 500KB</p>
<div style="width: 236px; height: 26px; background: #b3400a"></div>`,
    css: `figure {
  display: inline-block;
  margin: 0 12px 10px 0;
}
video,
img { display: block; }`,
    vs: {
      of: ['video', 'gif'],
      rows: [
        ['용량', '작아요', '열 배를 넘기도 해요'],
        ['멈추기', 'controls 로 멈춰요', '멈출 수 없어요'],
        ['색', '거의 그대로', '장마다 256가지까지'],
        ['소리', '담아요', '못 담아요'],
        ['적는 태그', 'video', 'img'],
        ['알맞은 곳', '웹 페이지', '메신저, 메일'],
      ],
    },
    see: ['video', 'attr-autoplay', 'attr-loop-muted', 'vs-mp4-webm', 'css:mq-prefers-reduced-motion', 'why-video-autoplay'],
    kw: '움짤 짤 움직이는 그림 용량 큼 gif 느려요 gif 대신 영상 자동 반복 재생 지프',
  },
  {
    id: 'vs-role-tag', name: 'button / role="button"', ko: '진짜 단추와 이름만 단추', cat: 'vs', lv: 2, kind: 'vs',
    easy: '맞는 태그가 있으면 늘 태그를 써요. role 은 낭독기에 하는 말만 바꾸고 누르는 힘은 주지 않아서, 탭처럼 맞는 태그가 없을 때만 붙여요.',
    pro: 'button 은 초점, Enter 와 Space, disabled, 폼 보내기를 브라우저가 챙겨 줘요. div 에 role="button" 을 적으면 낭독기는 단추라고 하지만 거기까지예요. tabindex="0" 을 더해야 초점이 가고, 그래도 Enter 로는 안 눌려요. 키를 받는 JS 까지 있어야 단추가 돼요. nav 와 a, input, table 도 마찬가지예요. 태그를 쓰면 역할은 저절로 따라와요.',
    tips: ['단추의 기본 모양이 싫어서 div 를 골랐다면 button 에 all: unset 을 줘요. 모양만 지워지고 누르는 힘은 남아요. 초점 테두리는 다시 그려요.', '마우스를 치우고 Tab 과 Enter 로만 써 봐요. 건너뛰거나 안 눌리는 것이 이름만 단추예요.'],
    code: `<button type="button" class="btn">진짜 단추</button>
<div class="btn" role="button" tabindex="0">이름만 단추</div>
<p id="out">Tab 으로 가서 Enter 를 눌러 봐요.</p>
<script>
  const out = document.querySelector('#out');
  document.querySelectorAll('.btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      out.textContent = \`\${btn.textContent}: 눌렸어요.\`;
    });
  });
</script>`,
    view: `<table style="border-spacing: 0 8px; text-align: center; line-height: 1.2">
  <tr style="font-weight: 700"><td></td><td style="width: 56px">Tab</td><td style="width: 62px">Enter</td></tr>
  <tr><td class="btn">button</td>
    <td style="color: #2f6b3c; font-size: 26px">○</td><td style="color: #2f6b3c; font-size: 26px">○</td></tr>
  <tr><td class="btn">role</td>
    <td style="color: #b3400a; font-size: 26px">×</td><td style="color: #b3400a; font-size: 26px">×</td></tr>
</table>`,
    css: `.btn {
  box-sizing: border-box;
  width: 116px;
  height: 40px;
  margin-bottom: 8px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: 16px/40px sans-serif;
  text-align: center;
}`,
    vs: {
      of: ['button', 'role="button"'],
      rows: [
        ['키보드로 누르기', 'Enter 와 Space 로 돼요', 'JS 로 만들어야 해요'],
        ['Tab 으로 가기', '저절로 돼요', 'tabindex="0" 이 있어야 해요'],
        ['disabled', '먹어요', '안 먹어요'],
        ['폼 보내기', '돼요', '안 돼요'],
        ['화면 낭독기', '단추라고 해요', '단추라고 해요'],
        ['알맞은 곳', '거의 모든 단추', '태그를 못 바꾸는 옛 코드'],
      ],
    },
    see: ['attr-role', 'role-button', 'button', 'attr-tabindex', 'idea-semantic', 'css:val-unset'],
    kw: 'div 버튼 역할 속성 접근성 키보드 안눌림 엔터 안됨 시맨틱 태그 왜 써요 롤',
  },
  {
    id: 'vs-name-id', name: 'name / id', ko: '서버용 이름과 화면용 이름', cat: 'vs', lv: 2, kind: 'vs',
    easy: '폼을 보냈을 때 서버가 받을 이름은 name 에 적어요. label 이나 링크, CSS, JS 가 그 요소를 찾을 이름은 id 에 적어요.',
    pro: '둘은 서로를 대신하지 못해요. id 만 있는 칸은 무엇을 적어도 서버로 가지 않고, name 만 있는 칸은 label 의 for 로 이을 수 없어요. 그래서 입력 칸에는 같은 말로 둘 다 적는 것이 보통이에요. 겹쳐도 되는지는 반대예요. 라디오 묶음은 name 이 서로 같아야 하나만 골라지고, id 는 그때도 하나씩 달라야 해요.',
    tips: ['화면에는 멀쩡한데 서버에 값이 비어 오면 name 부터 봐요. id 만 적은 칸이 가장 흔한 까닭이에요.', '옛 글에 나오는 a 의 name 은 페이지 안의 자리 이름이에요. 지금은 그 자리의 태그에 id 를 붙여요.'],
    code: `<form action="#">
  <label for="city">여행할 도시</label>
  <input id="city" name="town" value="제주">
  <button type="submit">보내기</button>
</form>`,
    view: `<div style="position: relative; width: 246px; height: 114px; line-height: 1.4">
  <b style="padding: 3px 10px; border-radius: 8px; background: #dbe1ff; color: #1f2a5c">id</b>
  label 이 찾아요
  <div style="margin: 9px 0; padding: 6px 12px; border: 2px solid #1f2a5c; border-radius: 8px">제주</div>
  <b style="padding: 3px 10px; border-radius: 8px; background: #ffd65a; color: #1f2a5c">name</b>
  서버로 town=제주
</div>`,
    css: `label,
input {
  display: block;
  margin-bottom: 8px;
}
input,
button {
  height: 40px;
  padding: 0 12px;
  font: inherit;
}`,
    vs: {
      of: ['name', 'id'],
      rows: [
        ['쓰는 쪽', '값을 받는 서버', '이 페이지의 label, CSS, JS'],
        ['겹쳐도 되는지', '돼요. 라디오는 같아야 해요', '안 돼요. 문서에 하나예요'],
        ['빼먹으면', '값이 안 가요', '이름표를 for 로 못 이어요'],
        ['붙이는 곳', '입력 칸, 단추, iframe', '어느 태그에나'],
        ['CSS 로 고르기', '[name="town"]', '#city'],
        ['주소에 보이면', '?town=제주', '#city'],
      ],
    },
    see: ['attr-name', 'attr-id', 'attr-for', 'vs-id-class', 'why-value-missing', 'js:form-data'],
    kw: '네임 아이디 차이 input 이름 값이 안넘어감 전송 안됨 서버로 안가요 폼 데이터',
  },
  {
    id: 'vs-target', name: '_self / _blank', ko: '같은 탭과 새 탭', cat: 'vs', lv: 2, kind: 'vs',
    easy: '링크는 웬만하면 그대로 두어 같은 탭에서 열리게 해요. 신청서를 적다가 약관을 볼 때처럼 지금 화면을 잃으면 안 될 때만 _blank 로 새 탭에 열어요.',
    pro: '_self 는 초깃값이라 target 을 안 적은 것과 같아요. 이때는 누르는 사람이 고를 수 있어요. 그냥 누르면 제자리에서, Ctrl 이나 ⌘ 를 누른 채 누르면 새 탭에 열려요. _blank 를 적으면 고를 수 없게 돼요. 새 탭에는 지나온 기록이 없어서 뒤로 가기가 안 먹는 브라우저가 많아요. 화면 낭독기를 쓰면 탭이 바뀐 줄 모르기도 하니, 링크 글에 ‘새 탭’ 이라고 적어 알려요.',
    tips: ['밑줄을 빼고 blank 라고 적으면 이름이 blank 인 탭이 돼요. 다른 링크를 눌러도 새 탭이 안 생기고 그 탭의 화면만 바뀌어요.', '바깥 사이트라는 까닭만으로 새 탭을 열지 않아요. 휴대폰에서는 탭이 쌓이는 줄도 몰라요.'],
    code: `<p>
  <a href="https://example.com/jeju">제주 글 이어 읽기</a>
</p>
<form action="#">
  <label>이름 <input name="who" value="가람"></label>
  <a href="https://example.com/terms"
    target="_blank">약관 보기 (새 탭)</a>
  <button type="submit">신청하기</button>
</form>`,
    view: `<a href="https://example.com/jeju"></a><a href="https://example.com/terms"></a>
<svg viewBox="0 0 252 114" width="252" height="114" font-size="14" font-weight="700" text-anchor="middle">
  <path d="M2 28V10q0-7 7-7h42q7 0 7 7v18" fill="#3451c6" />
  <path d="M136 28V10q0-7 7-7h38q7 0 7 7v18" fill="#d5d9e4" />
  <path d="M192 28V10q0-7 7-7h38q7 0 7 7v18" fill="#ffd65a" />
  <path d="M2 28h114v84H2zM136 28h114v84H136z" fill="#fff" stroke="#3451c6" stroke-width="3" />
  <text x="30" y="21" fill="#fff">제주</text>
  <g fill="#1f2a5c">
    <text x="162" y="21">신청서</text>
    <text x="218" y="21">약관</text>
    <text x="59" y="66" font-size="21">_self</text>
    <text x="193" y="66" font-size="21">_blank</text>
  </g>
  <g fill="#5b6170">
    <text x="59" y="94">제자리에서</text>
    <text x="193" y="94">새 탭에서</text>
  </g>
</svg>`,
    css: `form {
  display: grid;
  gap: 10px;
  max-width: 240px;
  padding: 14px;
  border: 2px solid #9aa5e8;
  border-radius: 12px;
}
a { color: #3451c6; }
input {
  width: 120px;
  height: 40px;
  padding: 0 10px;
  font: inherit;
}
button {
  height: 40px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
}`,
    vs: {
      of: ['_self', '_blank'],
      rows: [
        ['열리는 곳', '지금 보던 탭', '새 탭'],
        ['적는 법', '안 적어도 돼요', 'target="_blank"'],
        ['뒤로 가기', '앞 화면으로 돌아가요', '대개 안 먹어요'],
        ['적던 신청서', '사라질 수 있어요', '옆 탭에 그대로 있어요'],
        ['여는 방법', '누르는 사람이 골라요', '늘 새 탭이에요'],
        ['알맞은 곳', '거의 모든 링크', '적는 도중에 볼 약관'],
      ],
    },
    see: ['attr-target', 'target-blank', 'target-named', 'vs-noopener-noreferrer', 'idea-link-safety', 'js:window-open'],
    kw: '새 탭으로 열기 새창 열기 링크 타겟 차이 현재창에서 열기 블랭크 셀프 뒤로가기 안됨',
  },
  {
    id: 'vs-lazy-eager', name: 'lazy / eager', ko: '다가가면 받기와 바로 받기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '첫 화면에 보이는 그림은 아무것도 안 적고 바로 받게 둬요. 굴려야 나오는 아래쪽 그림과 지도에만 loading="lazy" 를 적어요.',
    pro: 'eager 는 초깃값이라 적지 않은 것과 같아요. lazy 도 화면에 보이고 나서야 받는 것은 아니에요. 대개 화면 하나쯤 앞에서 미리 받기 시작해서 빈칸을 볼 일이 드물어요. 첫 화면의 큰 그림에 lazy 를 적으면 자리를 다 잡은 뒤에야 받기 시작해서 오히려 늦게 떠요. 접어 둔 details 나 숨긴 탭 속의 그림도 달라요. eager 는 안 펼쳐도 받고, lazy 는 펼칠 때 받아요.',
    tips: ['JS 로 img 를 만들 때는 src 보다 loading 을 먼저 적어요. 거꾸로 적으면 사파리는 그 자리에서 받아 버려요.', '한 번 굴리면 끝나는 짧은 페이지에는 적어도 달라지지 않아요. 모두 미리 받는 거리 안에 들어와요.'],
    code: `<details>
  <summary>산 (바로 받기)</summary>
  <img src="mountain.svg" alt="산" width="160" height="100">
</details>
<details>
  <summary>밤하늘 (lazy)</summary>
  <img src="night.svg" alt="밤하늘" width="100" height="140"
    loading="lazy">
</details>
<p id="out">받은 그림: </p>
<script>
  const out = document.querySelector('#out');
  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('load', () => {
      out.textContent += img.alt + ' ';
    });
  });
</script>`,
    view: `<img src="mountain.svg" alt="" style="display: none"><img src="night.svg" alt="" style="display: none">
<svg viewBox="0 0 252 114" width="252" height="114" font-size="15" text-anchor="middle">
  <g font-weight="700" fill="#1f2a5c">
    <text x="58" y="14">lazy</text>
    <text x="194" y="14">eager</text>
  </g>
  <path d="M2 22h112v44H2zM138 22h112v44H138z" fill="#dbe1ff" stroke="#3451c6" stroke-width="3" />
  <path d="m4 64 32-30 20 17 14-10 42 23ZM140 64l32-30 20 17 14-10 42 23Z" fill="#3451c6" />
  <path d="M3 74h110v38H3z" fill="none" stroke="#7b8194" stroke-width="2" stroke-dasharray="6 5" />
  <text x="58" y="99" fill="#5b6170">아직이에요</text>
  <path d="M137 73h114v40H137z" fill="#1f2a5c" />
  <circle cx="222" cy="87" r="8" fill="#ffd65a" />
  <path d="m137 113 34-26 22 16 16-9 42 19Z" fill="#7b8194" />
</svg>`,
    css: `details { margin-bottom: 6px; }
summary {
  padding: 8px 0;
  cursor: pointer;
}
img { display: block; }`,
    vs: {
      of: ['lazy', 'eager'],
      rows: [
        ['받는 때', '화면 가까이 왔을 때', '페이지를 열자마자'],
        ['적는 법', 'loading="lazy"', '안 적어도 돼요'],
        ['첫 화면의 그림', '늦게 떠요', '빨리 떠요'],
        ['끝까지 안 굴리면', '안 받고 끝나요', '그래도 다 받아요'],
        ['접어 둔 상자 속', '펼칠 때 받아요', '접혀 있어도 받아요'],
        ['알맞은 곳', '긴 목록, 댓글, 지도', '맨 위 사진, 로고'],
      ],
    },
    see: ['attr-loading', 'idea-lazy-loading', 'attr-fetchpriority', 'idea-layout-shift', 'js:make-lazy-image', 'iframe'],
    kw: '지연 로딩 레이지로딩 이미지 늦게 뜸 첫 화면 느림 스크롤하면 로딩 그림 나중에 불러오기 LCP',
  },
  {
    id: 'vs-css-three-ways', name: 'style 속성 / <style> / <link>', ko: 'CSS 를 넣는 세 길', cat: 'vs', lv: 2, kind: 'vs',
    easy: '사이트의 꾸밈은 CSS 파일에 모으고 link 로 이어요. 그 페이지에만 쓸 것은 style 태그에, JS 가 그때그때 바꾸는 값만 style 속성에 적어요.',
    pro: '셋이 한 요소에서 부딪치면 !important 가 없는 한 style 속성이 이겨요. style 태그와 link 로 부른 파일은 힘이 같아서, 명시도까지 같으면 뒤에 적은 쪽이 이겨요. 파일은 한 번 받으면 브라우저가 대개 갖고 있다가 다음 페이지에서 다시 써요. style 태그는 페이지마다 되풀이해 보내는 대신, 파일을 기다리지 않아서 첫 화면이 빨리 떠요. 그래서 첫 화면에 꼭 필요한 몇 줄만 style 태그에 넣기도 해요.',
    tips: ['급하다고 style 속성으로 고쳐 두면 나중에 파일을 고쳐도 안 바뀌어요. !important 로 이기기 시작하면 끝이 없어요.', '메일로 보내는 HTML 은 거꾸로예요. style 태그를 지우는 메일 앱이 있어서 태그마다 style 속성을 적어요.'],
    code: `<head>
  <link rel="stylesheet" href="style.css">
  <style>
    .page {
      color: #b3400a;
      font-weight: 700;
    }
  </style>
</head>
<body>
  <p class="file">link: 이은 페이지 모두</p>
  <p class="page">style 태그: 이 페이지</p>
  <p style="color: #4f7a5a; font-weight: 700">
    style 속성: 이 문단 하나
  </p>
</body>`,
    view: `<link rel="stylesheet" href="style.css">
<svg viewBox="0 0 252 114" width="252" height="114" font-size="14" text-anchor="middle">
  <g fill="#fff" stroke="#7b8194" stroke-width="2">
    <path d="M18 3h46v58H18zM103 3h46v58h-46zM176 15h42v46h-42z" />
    <path d="M185 9h42v46h-42z" />
    <path d="M194 3h42v46h-42z" />
  </g>
  <path d="M25 14h32M25 38h32M25 50h32" stroke="#d5d9e4" stroke-width="5" />
  <path d="M25 26h32M110 14h32M110 26h32M110 38h32M110 50h32M201 13h28M201 25h28M201 37h28"
    stroke="#3451c6" stroke-width="6" />
  <g font-weight="700" fill="#1f2a5c">
    <text x="41" y="84">style 속성</text>
    <text x="126" y="84">&lt;style></text>
    <text x="208" y="84">&lt;link></text>
  </g>
  <g fill="#5b6170">
    <text x="41" y="106">요소 하나</text>
    <text x="126" y="106">이 페이지</text>
    <text x="208" y="106">모든 페이지</text>
  </g>
</svg>`,
    vs: {
      of: ['style 속성', '<style>', '<link>'],
      rows: [
        ['닿는 곳', '그 요소 하나', '그 페이지', '이은 모든 페이지'],
        ['부딪치면', '이겨요', '뒤에 적은 쪽이 이겨요', '뒤에 적은 쪽이 이겨요'],
        [':hover, @media', '못 적어요', '적어요', '적어요'],
        ['다음 페이지에서', '또 보내요', '또 보내요', '받아 둔 것을 써요'],
        ['고칠 때', '태그마다', '페이지마다', '파일 한 곳'],
        ['알맞은 곳', 'JS 가 바꾸는 값', '첫 화면에 급한 몇 줄', '사이트의 꾸밈'],
      ],
    },
    see: ['attr-style', 'style', 'link-stylesheet', 'css:idea-cascade', 'css:vs-import-link', 'why-css-not-linked'],
    kw: 'css 적용 방법 인라인 스타일 내부 스타일 외부 스타일시트 css 어디에 써요 넣는 법 세가지',
  },
  {
    id: 'vs-meta-name-property', name: 'name / property / http-equiv', ko: 'meta 를 읽는 세 곳', cat: 'vs', lv: 3, kind: 'vs',
    easy: '검색 결과에 나올 요약은 meta 의 name 에, 메신저에 뜰 카드의 제목과 그림은 property 에 적어요. http-equiv 는 서버 머리말을 못 고칠 때만 써요.',
    pro: '셋 다 이름을 적는 속성이고 값은 똑같이 content 에 적어요. 갈리는 것은 읽는 쪽이에요. name 의 description 은 검색 엔진이, viewport 는 브라우저가 읽어요. property 는 RDFa 라는 바깥 규칙에서 온 속성이라 오픈 그래프의 og:title 같은 이름에 써요. http-equiv 는 브라우저가 서버의 머리말처럼 여기고 바로 따라요. 이름을 다른 속성에 적으면 브라우저는 오류도 없이 지나쳐요.',
    tips: ['twitter:card 는 공유 카드에 쓰는데도 name 에 적어요. property 는 og: 로 시작하는 쪽의 규칙이에요.', 'charset 은 셋 어디에도 들지 않아요. <meta charset="utf-8"> 처럼 혼자 적고, 셋보다 먼저 둬요.'],
    code: `<head>
  <meta charset="utf-8">
  <meta name="description" content="제주의 사흘 날씨">
  <meta property="og:title" content="제주 여행">
  <meta http-equiv="content-security-policy"
    content="object-src 'none'">
</head>
<body>
  <p>화면은 그대로예요. 읽는 쪽이 저마다 달라요.</p>
</body>`,
    view: `<svg viewBox="0 0 252 114" width="252" height="114" font-size="15" fill="#1f2a5c">
  <rect y="1" width="98" height="32" rx="8" fill="#dbe1ff" />
  <rect y="41" width="98" height="32" rx="8" fill="#ffd65a" />
  <rect y="81" width="98" height="32" rx="8" fill="#1f2a5c" />
  <g font-weight="700" text-anchor="middle">
    <text x="49" y="22">name</text>
    <text x="49" y="62">property</text>
    <text x="49" y="102" fill="#fff">http-equiv</text>
  </g>
  <path d="M104 17h22m-6-6 6 6-6 6M104 57h22m-6-6 6 6-6 6M104 97h22m-6-6 6 6-6 6" fill="none"
    stroke="#7b8194" stroke-width="3" />
  <g fill="none" stroke="#3451c6" stroke-width="3">
    <circle cx="147" cy="14" r="9" />
    <path d="m154 21 8 8M138 44h26v18h-13l-6 8v-8h-7zM138 84h26v26h-26zM138 92h26" />
  </g>
  <text x="176" y="22">검색 결과</text>
  <text x="176" y="62">메신저 카드</text>
  <text x="176" y="102">브라우저</text>
</svg>`,
    vs: {
      of: ['name', 'property', 'http-equiv'],
      rows: [
        ['읽는 쪽', '검색 엔진, 브라우저', '메신저, SNS', '브라우저'],
        ['적는 이름', 'viewport, description', 'og:title, og:image', 'refresh, 보안 정책'],
        ['하는 일', '페이지를 설명해요', '링크 카드를 채워요', '서버 말을 대신해요'],
        ['값을 적는 곳', 'content', 'content', 'content'],
        ['정한 곳', 'HTML 표준', 'RDFa 와 오픈 그래프', 'HTML 표준'],
        ['꼭 있어야 하나', 'viewport 는 있어야 해요', '공유할 페이지라면', '거의 필요 없어요'],
      ],
    },
    see: ['meta', 'meta-og', 'meta-description', 'attr-http-equiv', 'meta-twitter-card', 'idea-social-preview'],
    kw: '메타태그 종류 차이 네임 프로퍼티 오픈그래프 카톡 미리보기 안나옴 og 태그 검색 설명',
  },
  {
    id: 'vs-main-article', name: 'main / article', ko: '본문 자리와 글 한 편', cat: 'vs', lv: 2, kind: 'vs',
    easy: '메뉴와 꼬리말을 뺀 본문 자리는 main 으로 한 번만 감싸요. 그 안에서 따로 떼어 남에게 보내도 되는 글은 한 편마다 article 로 감싸요.',
    pro: 'main 은 자리를, article 은 덩어리를 가리켜요. 그래서 글이 하나뿐인 페이지에도 둘 다 둬요. main 안에 article 하나를 넣고, 글 아래의 추천 글과 이전 글 링크는 article 밖에 남겨요. 그래야 어디까지가 글인지 갈려요. 거꾸로 article 안에 main 을 넣지는 못해요. 낭독기에서 구역만 골라 건너뛸 때 main 은 목록에 오르고, article 은 오르지 않아요.',
    tips: ['main 이 둘이 되는 것은 대개 틀을 나눠 쓸 때예요. 바깥 틀에도 있고 안의 페이지에도 있으면 하나를 div 로 바꿔요.', '댓글도 article 로 감싸요. 글의 article 안에 넣으면 그 글에 딸린 글이라는 뜻이 돼요.'],
    code: `<header>가람의 여행</header>
<main>
  <article>
    <h2>제주</h2>
    <p>바람이 불어요.</p>
  </article>
  <article>
    <h2>강릉</h2>
    <p>바다가 맑아요.</p>
  </article>
</main>
<footer>2026 가람</footer>`,
    view: `<svg viewBox="0 0 252 114" width="252" height="114" font-size="15" font-weight="700" fill="#1f2a5c">
  <path d="M0 0h252v13H0zM0 101h252v13H0z" fill="#d5d9e4" />
  <rect x="2" y="21" width="248" height="72" rx="8" fill="#fff" stroke="#3451c6" stroke-width="3" />
  <text x="13" y="40" fill="#3451c6">main</text>
  <g fill="#ffd65a">
    <rect x="11" y="48" width="73" height="37" rx="6" />
    <rect x="90" y="48" width="73" height="37" rx="6" />
    <rect x="169" y="48" width="73" height="37" rx="6" />
  </g>
  <g text-anchor="middle">
    <text x="47" y="71">article</text>
    <text x="126" y="71">article</text>
    <text x="205" y="71">article</text>
  </g>
</svg>`,
    css: `header,
footer {
  padding: 6px 12px;
  background: #e8ecff;
  color: #1f2a5c;
}
main {
  display: flex;
  gap: 10px;
  margin: 8px 0;
  padding: 10px;
  border: 3px solid #3451c6;
  border-radius: 10px;
}
article {
  padding: 8px 14px;
  border-radius: 8px;
  background: #ffd65a;
  color: #1f2a5c;
}
h2,
p { margin: 0; }
h2 { font-size: 17px; }`,
    vs: {
      of: ['main', 'article'],
      rows: [
        ['몇 번 쓰는지', '한 페이지에 한 번', '글 수만큼'],
        ['감싸는 것', '메뉴를 뺀 본문 모두', '떼어 내도 되는 글 한 편'],
        ['두는 곳', '대개 body 바로 아래', '대개 main 안'],
        ['구역 건너뛰기', '목록에 올라요', '목록에 없어요'],
        ['목록 페이지면', '목록 전체를 감싸요', '글 카드마다 감싸요'],
        ['글 하나면', '글과 추천 글까지', '글의 제목부터 끝까지'],
      ],
    },
    see: ['main', 'article', 'vs-article-section', 'idea-landmarks', 'idea-skip-link', 'idea-semantic'],
    kw: '메인 아티클 차이 시맨틱 태그 본문 영역 블로그 글 감싸기 구조 짜기 레이아웃 태그',
  },
  {
    id: 'vs-hr-border', name: 'hr / border', ko: '주제 나눔과 꾸밈 선', cat: 'vs', lv: 2, kind: 'vs',
    easy: '첫날 이야기에서 둘째 날 이야기로 넘어가는 자리에는 hr 을 넣어요. 제목 밑줄이나 칸 사이처럼 보기 좋으라고 긋는 선은 CSS 의 border 예요.',
    pro: 'hr 은 선이 아니라 이야기가 바뀐다는 뜻을 적은 태그예요. 낭독기도 대개 구분선이 있다고 알려 줘요. 그래서 꾸밈으로 여러 개 넣으면 듣는 사람에게는 같은 말만 되풀이돼요. border 는 소리로 나오지 않고, 네 쪽 가운데 원하는 쪽에만 그을 수 있어요. CSS 를 못 받았거나 메일 앱이 CSS 를 지웠을 때도 hr 은 남고 border 는 사라져요.',
    tips: ['세로로 쌓는 flex 안에서는 hr 이 점처럼 쪼그라들어요. margin-inline: 0 을 주면 다시 펴져요.', 'hr 의 색을 바꿀 때는 border: 0 으로 먼저 지워요. border-top 만 바꾸면 아래에 옅은 회색 선이 남아요.'],
    code: `<h2>강릉 이틀</h2>
<p>첫날은 바다를 걸었어요.</p>
<hr>
<p>둘째 날은 산에 올랐어요.</p>`,
    view: `<div style="width: 250px; line-height: 1.4">
  <h2 style="display: flex; justify-content: space-between">강릉 이틀 <span style="color: #3451c6">border</span></h2>
  <p>첫날은 바다를 걸었어요.</p>
  <div style="display: flex; align-items: center; gap: 10px; color: #b3400a; font-size: 18px">
    <hr style="flex: 1; margin: 6px 0"><b>hr</b></div>
  <p>둘째 날은 산에 올랐어요.</p>
</div>`,
    css: `h2 {
  margin: 0 0 8px;
  padding-bottom: 3px;
  border-bottom: 3px solid #3451c6;
  font-size: 18px;
}
p { margin: 0; }
hr {
  margin: 12px 0;
  border: 0;
  border-top: 3px dashed #b3400a;
}`,
    vs: {
      of: ['hr', 'border'],
      rows: [
        ['뜻', '이야기가 바뀌는 곳', '없어요. 꾸밈이에요'],
        ['적는 곳', 'HTML 에 태그로', 'CSS 에 선언으로'],
        ['화면 낭독기', '대개 구분선이라고 해요', '아무 말도 안 해요'],
        ['긋는 자리', '문단과 문단 사이', '네 쪽 가운데 아무 데나'],
        ['CSS 가 안 오면', '선이 남아요', '선도 사라져요'],
        ['알맞은 곳', '장면이 바뀌는 문단 사이', '제목 밑, 메뉴 칸 사이'],
      ],
    },
    see: ['hr', 'role-separator', 'css:border', 'css:vs-underline-border', 'vs-br-p', 'css:margin'],
    kw: '가로줄 구분선 넣는 법 선 긋기 줄 긋기 밑줄 hr 색 바꾸기 hr 안보임 디바이더',
  },
  {
    id: 'vs-search-text', name: 'search / text', ko: '찾는 칸과 적는 칸', cat: 'vs', lv: 2, kind: 'vs',
    easy: '적은 말로 무언가를 찾거나 목록을 거르는 칸이면 type="search" 예요. 이름이나 주소처럼 적은 그대로 저장할 칸은 type="text" 로 둬요.',
    pro: '받는 글도, maxlength 같은 검사도, 서버로 가는 값도 똑같아요. 달라지는 것은 둘레의 도움이에요. search 는 낭독기에 찾기 칸이라고 들리고, 브라우저에 따라 한 번에 지우는 × 가 떠요. 안 뜨는 브라우저도 있으니 × 가 꼭 있어야 하면 지우는 단추를 따로 둬요. 휴대폰 자판의 Enter 만 찾기 모양으로 바꾸고 싶다면 type 은 그대로 두고 enterkeyhint="search" 를 적어요.',
    tips: ['× 로 지우면 그 자리에서는 input 이벤트가 나요. change 는 칸을 떠날 때 나니, 목록을 바로 되돌리려면 input 을 들어요.', '두 칸에 같은 width 를 줘도 search 가 더 좁아요. 처음부터 box-sizing 이 border-box 라서예요. text 에도 border-box 를 줘서 맞춰요.'],
    code: `<form action="#">
  <label>여행지 찾기
    <input type="search" name="q" value="제주"></label>
  <label>여행자 이름
    <input type="text" name="who" value="가람"></label>
</form>`,
    view: `<div style="display: grid; grid-template-columns: 58px 178px; gap: 14px; align-items: center; color: #1f2a5c">
  <b>search</b>
  <span style="display: flex; align-items: center; gap: 9px; height: 44px; padding: 0 12px;
    border: 2px solid #3451c6; border-radius: 99px">
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#3451c6" stroke-width="3">
      <circle cx="8" cy="8" r="6" /><path d="m13 13 6 6" /></svg>
    <span style="flex: 1">제주</span>
    <svg width="22" height="22" viewBox="0 0 22 22" stroke="#fff" stroke-width="2.5">
      <circle cx="11" cy="11" r="11" fill="#7b8194" stroke="none" /><path d="m7 7 8 8m0-8-8 8" /></svg></span>
  <b>text</b>
  <span style="height: 44px; padding: 0 14px; border: 2px solid #7b8194; border-radius: 6px;
    line-height: 44px">가람</span>
</div>`,
    css: `label {
  display: block;
  margin-bottom: 12px;
}
input {
  display: block;
  box-sizing: border-box;
  width: 200px;
  height: 40px;
  padding: 0 10px;
  font: inherit;
}`,
    vs: {
      of: ['search', 'text'],
      rows: [
        ['적는 말', '찾을 말', '저장할 말'],
        ['화면 낭독기', '찾기 칸이라고 해요', '글자 칸이라고 해요'],
        ['지우는 ×', '브라우저에 따라 떠요', '없어요'],
        ['Esc 를 누르면', '지워지기도 해요', '그대로예요'],
        ['휴대폰의 Enter', '찾기 단추로 바뀌어요', '이동이나 다음이에요'],
        ['보내는 값', '똑같아요', '똑같아요'],
      ],
    },
    see: ['input-search', 'input-text', 'make-search-form', 'search', 'attr-enterkeyhint', 'css:appearance'],
    kw: '검색창 만들기 인풋 타입 차이 검색 칸 엑스 버튼 지우기 돋보기 서치 텍스트 검색어 입력',
  },
  {
    id: 'vs-template-hidden', name: 'template / hidden', ko: '찍어 낼 틀과 숨긴 것', cat: 'vs', lv: 3, kind: 'vs',
    easy: '같은 꼴을 JS 로 여러 번 찍어 낼 때는 template 에 틀을 담아요. 이미 만들어 둔 하나를 지금만 감추려면 그 태그에 hidden 을 적어요.',
    pro: 'hidden 은 보이지도 들리지도 않을 뿐 살아 있는 요소예요. 안의 그림을 받고, script 가 돌고, 입력 칸의 값은 폼과 함께 보내져요. template 안의 것은 아직 페이지에 없는 셈이에요. script 도 안 돌고, 값도 안 보내지고, querySelector 로도 안 찾아져요. 꺼낼 때는 content 를 복사해서 붙여요. hidden 은 속성만 지우면 그 자리에 바로 나타나요.',
    tips: ['hidden 안에 빈 required 칸이 남아 있으면 단추를 눌러도 폼이 안 보내지고 까닭도 안 보여요. 감출 때 disabled 도 켜요.', '틀 안에 id 를 적어 두면 찍어 낸 수만큼 같은 id 가 생겨요. class 로 적거나 찍을 때마다 번호를 붙여요.'],
    code: `<ul id="list"></ul>
<p id="done" hidden>다 챙겼어요.</p>
<button type="button" id="add">하나 챙기기</button>
<template id="row">
  <li>챙긴 것: <b></b></li>
</template>
<script>
  const get = (id) => document.getElementById(id);
  const things = ['우산', '지도', '물병'];
  get('add').addEventListener('click', () => {
    if (!things.length) return;
    const li = get('row').content.cloneNode(true);
    li.querySelector('b').textContent = things.shift();
    get('list').append(li);
    get('done').hidden = things.length > 0;
  });
</script>`,
    view: `<svg viewBox="0 0 252 114" width="252" height="114" font-size="15" font-weight="700" fill="#1f2a5c">
  <text x="0" y="13">template</text>
  <text x="0" y="75">hidden</text>
  <path d="M2 23h52v28H2zM2 85h52v28H2z" fill="none" stroke="#7b8194" stroke-width="2.5" stroke-dasharray="6 4" />
  <path d="M62 37h20m-6-6 6 6-6 6M62 99h20m-6-6 6 6-6 6" fill="none" stroke="#7b8194" stroke-width="3" />
  <g fill="#3451c6">
    <rect x="92" y="22" width="48" height="30" rx="5" />
    <rect x="147" y="22" width="48" height="30" rx="5" />
    <rect x="202" y="22" width="48" height="30" rx="5" />
  </g>
  <rect x="92" y="84" width="48" height="30" rx="5" fill="#ffd65a" />
  <g font-size="14" text-anchor="middle">
    <g fill="#fff">
      <text x="116" y="42">우산</text>
      <text x="171" y="42">지도</text>
      <text x="226" y="42">물병</text>
    </g>
    <text x="116" y="104">끝!</text>
  </g>
</svg>`,
    css: `ul {
  margin: 0 0 10px;
  padding-left: 20px;
}
button {
  height: 40px;
  padding: 0 14px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: inherit;
}`,
    vs: {
      of: ['template', 'hidden'],
      rows: [
        ['보이게 하려면', 'JS 로 복사해 붙여요', '속성을 지워요'],
        ['나오는 수', '찍는 만큼', '하나'],
        ['안의 그림', '대개 안 받아요', '받아 둬요'],
        ['안의 script', '안 돌아요', '돌아요'],
        ['안의 입력 칸', '값이 안 보내져요', '값이 보내져요'],
        ['알맞은 곳', '목록의 줄, 카드', '나중에 보일 완료 글'],
      ],
    },
    see: ['template', 'attr-hidden', 'vs-hidden', 'js:template-clone', 'js:clone-node', 'css:why-hidden-display'],
    kw: '템플릿 태그 숨기기 차이 자바스크립트로 목록 추가 복제 안보이게 히든 반복 카드 찍어내기',
  },
  {
    id: 'vs-dl-table', name: 'dl / table', ko: '한 가지 정보와 견주는 표', cat: 'vs', lv: 2, kind: 'vs',
    easy: '숙소 하나의 주소와 들어가는 시간처럼 이름과 값이 한 짝씩이면 dl 로 적어요. 서울, 부산, 제주의 날씨를 서로 견줄 때는 table 이에요.',
    pro: 'dl 은 위에서 아래로만 읽는 목록이고, 표는 가로로도 세로로도 읽어요. 표의 칸은 어느 줄, 어느 열에 있는지가 곧 뜻이에요. 그래서 낭독기도 칸을 옮길 때 그 줄이나 열의 제목을 함께 읽어 줘요. 좁은 화면에서는 dl 이 편해요. 짝이 위아래로 쌓이기만 하면 되는데, 표는 넘쳐서 옆으로 밀어 봐야 해요. 두 열짜리 표의 첫 열이 모두 이름이라면 dl 로 옮길 만해요.',
    tips: ['똑같은 이름을 적은 dl 이 셋 넘게 이어지면 표로 바꿀 때예요. ‘기온’ 을 세 번 적는 대신 열 제목 하나로 끝나요.', 'dt 와 dd 를 나란히 놓으려면 dl 에 display: grid 를 줘요. dd 에는 왼쪽 여백 40px 이 있으니 margin: 0 으로 지워요.'],
    code: `<dl>
  <dt>도시</dt><dd>제주</dd>
  <dt>기온</dt><dd>18도</dd>
  <dt>비</dt><dd>60%</dd>
</dl>
<table>
  <tr>
    <th scope="col">도시</th>
    <th scope="col">기온</th>
    <th scope="col">비</th>
  </tr>
  <tr><th scope="row">서울</th><td>15도</td><td>0%</td></tr>
  <tr><th scope="row">제주</th><td>18도</td><td>60%</td></tr>
</table>`,
    view: `<div style="display: flex; gap: 22px; line-height: 1.5">
  <div>
    <b>dl</b>
    <dl style="margin: 4px 0 0"><dt>도시</dt><dd>제주</dd><dt>기온</dt><dd>18도</dd><dt>비</dt><dd>60%</dd></dl>
  </div>
  <div>
    <b>table</b>
    <table>
      <tr><th>도시</th><th>기온</th><th>비</th></tr>
      <tr><th>서울</th><td>15도</td><td>0%</td></tr>
      <tr><th>제주</th><td>18도</td><td>60%</td></tr>
    </table>
  </div>
</div>`,
    css: `dl {
  display: grid;
  grid-template-columns: max-content max-content;
  gap: 6px 10px;
  margin: 0 0 16px;
}
dt {
  color: #3451c6;
  font-weight: 700;
}
dd { margin: 0; }
table { border-collapse: collapse; }
th,
td {
  padding: 2px 8px;
  border: 1px solid #9aa5e8;
}
th {
  background: #dbe1ff;
  color: #1f2a5c;
}`,
    vs: {
      of: ['dl', 'table'],
      rows: [
        ['알맞은 자료', '하나를 풀어 적기', '여럿을 견주기'],
        ['읽는 방향', '위에서 아래로만', '가로로도 세로로도'],
        ['한 줄에 드는 값', '이름과 값 한 짝', '열을 늘린 만큼'],
        ['좁은 화면', '위아래로 쌓여요', '옆으로 밀어 봐요'],
        ['이름을 적는 곳', 'dt', 'th 와 caption'],
        ['보기', '숙소 정보, 용어 풀이', '도시별 날씨, 시간표'],
      ],
    },
    see: ['dl', 'table', 'vs-ul-ol-dl', 'vs-th-td', 'make-compare-table', 'idea-table-a11y'],
    kw: '정의 목록 표 차이 상세 정보 스펙 표시 이름 값 나열 데이터 보여주기 디엘 테이블',
  },
  {
    id: 'vs-icon-font-svg', name: '아이콘 글꼴 / svg', ko: '글자인 척하는 아이콘과 그림', cat: 'vs', lv: 2, kind: 'vs',
    easy: '새로 만드는 아이콘은 svg 로 넣어요. 아이콘 글꼴은 이미 그것으로 만들어 둔 사이트를 고칠 때만 이어서 써요.',
    pro: '아이콘 글꼴은 그림을 글자처럼 글꼴 파일에 담은 것이에요. 파일이 늦거나 막히면 그림 대신 네모나 영어 낱말이 보이고, 하나만 써도 파일을 통째로 받아요. 글자라서 색도 대개 하나뿐이에요. svg 는 HTML 안에 바로 적으면 따로 받을 것이 없어요. 쓰는 것만 넣고, 조각마다 색을 다르게 줄 수 있어요. 글자색과 글자 크기를 따라가는 일은 svg 도 currentColor 와 em 으로 해요.',
    tips: ['아이콘 글꼴만 든 단추는 낭독기에 이름이 없거나 엉뚱한 소리로 들려요. 단추에 aria-label 을 적고 아이콘은 aria-hidden="true" 로 숨겨요.', '잠금 모드를 켠 아이폰은 웹 글꼴을 막기도 해요. 아이콘 글꼴로만 만든 메뉴에는 네모만 남아요.'],
    code: `<p>글꼴 파일이 안 왔을 때예요.</p>
<button type="button">
  <span class="icon" aria-hidden="true">&#xf3c5;</span>
  글꼴
</button>
<button type="button">
  <svg viewBox="0 0 24 24" width="24" height="24"
    aria-hidden="true">
    <path d="M12 1a8 8 0 0 0-8 8c0 6 8 14 8 14s8-8 8-14a8 8 0 0 0-8-8Z"
      fill="currentColor" />
    <circle cx="12" cy="9" r="3" fill="#ffd65a" />
  </svg>
  svg
</button>`,
    view: `<svg viewBox="0 0 252 114" width="252" height="114" font-size="15" font-weight="700" text-anchor="middle">
  <rect x="1" y="1" width="118" height="112" rx="12" fill="#fff" stroke="#9aa5e8" stroke-width="2" />
  <rect x="133" y="1" width="118" height="112" rx="12" fill="#e8ecff" stroke="#9aa5e8" stroke-width="2" />
  <path d="M42 16h36v48H42zM42 16l36 48M78 16 42 64" fill="none" stroke="#7b8194" stroke-width="3" />
  <path d="M192 12a20 20 0 0 0-20 20c0 16 20 36 20 36s20-20 20-36a20 20 0 0 0-20-20Z" fill="#3451c6" />
  <circle cx="192" cy="32" r="8" fill="#ffd65a" />
  <g fill="#1f2a5c">
    <text x="60" y="94">아이콘 글꼴</text>
    <text x="192" y="94">svg</text>
  </g>
</svg>`,
    css: `p { margin: 0 0 10px; }
button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 48px;
  margin-right: 6px;
  vertical-align: top;
  padding: 0 16px;
  border: 2px solid #9aa5e8;
  border-radius: 12px;
  background: #fff;
  color: #3451c6;
  font: inherit;
}
.icon {
  font-family: 'Trip Icons', sans-serif;
  font-size: 24px;
  line-height: 1;
}`,
    vs: {
      of: ['아이콘 글꼴', 'svg'],
      rows: [
        ['파일이 막히면', '네모가 보여요', '그대로 보여요'],
        ['받는 양', '안 쓰는 아이콘까지', '쓰는 것만'],
        ['색', '대개 글자색 하나', '조각마다 다르게'],
        ['글자 크기 따르기', '저절로 돼요', 'em 으로 적으면 돼요'],
        ['화면 낭독기', '엉뚱하게 읽기도 해요', '이름을 붙이거나 숨겨요'],
        ['알맞은 곳', '이미 쓰고 있는 사이트', '새로 만드는 아이콘'],
      ],
    },
    see: ['svg-icon', 'svg-symbol', 'svg-a11y', 'css:at-font-face', 'svg-currentcolor', 'vs-svg-png'],
    kw: '아이콘 폰트 폰트어썸 네모로 나옴 아이콘 깨짐 아이콘 안보임 웹폰트 아이콘 넣는 법 벡터',
  },
  {
    id: 'vs-html-xhtml', name: 'HTML / XHTML', ko: '고쳐 읽기와 엄격하게 읽기', cat: 'vs', lv: 3, kind: 'vs',
    easy: '지금 만드는 웹 페이지는 모두 HTML 로 적어요. 한 글자만 어긋나도 오류가 나는 XHTML 은 전자책을 만들거나 옛 문서를 손볼 때나 만나요.',
    pro: 'HTML 은 닫는 태그가 빠지거나 차례가 꼬여도 브라우저가 고쳐서 보여 줘요. XHTML 은 XML 의 규칙을 따라서, 어긋난 곳을 만나면 멈추고 오류를 보여 줘요. 태그는 소문자로, 속성 값은 따옴표 안에, 닫는 태그는 모두 적어야 해요. 어느 쪽으로 읽을지는 문서의 첫 줄이 아니라 서버가 보내는 종류가 정해요. 첫 줄에 XHTML 이라고 적혀 있어도 text/html 로 오면 HTML 로 읽어요. 옛 사이트는 거의 다 그랬어요.',
    tips: ['br 뒤에 붙는 빗금은 XHTML 의 버릇이에요. HTML 에서는 없어도 되고, div 에 붙이면 안 닫혀서 뒤의 글까지 삼켜요.', '옛 XHTML 첫 줄을 <!doctype html> 로 바꾸면 표 속의 그림 아래에 틈이 생기기도 해요. img 에 display: block 을 줘요.'],
    code: `<p>읽을 코드 <code id="code"></code></p>
<p>HTML 로 읽으면 <b id="html"></b></p>
<p>XHTML 로 읽으면 <b id="xhtml"></b></p>
<script>
  const text = '<p>우산<br>지도</p>';
  const read = (type) => {
    const page = new DOMParser().parseFromString(text, type);
    return page.querySelector('parsererror') ? '오류' : '괜찮아요';
  };
  const show = (id, word) => {
    document.getElementById(id).textContent = word;
  };
  show('code', text);
  show('html', read('text/html'));
  show('xhtml', read('application/xhtml+xml'));
</script>`,
    view: `<svg viewBox="0 0 252 114" width="252" height="114" font-size="15" text-anchor="middle" fill="#1f2a5c">
  <rect width="252" height="28" rx="6" fill="#dbe1ff" />
  <text x="126" y="19" font-family="monospace" font-weight="700">우산&lt;br>지도</text>
  <rect x="1" y="37" width="118" height="76" rx="8" fill="#fff" stroke="#3451c6" stroke-width="2" />
  <rect x="133" y="37" width="118" height="76" rx="8" fill="#fff" stroke="#b3400a" stroke-width="2" />
  <g font-weight="700">
    <text x="60" y="56" fill="#3451c6">HTML</text>
    <text x="192" y="56" fill="#b3400a">XHTML</text>
  </g>
  <text x="60" y="79">우산</text>
  <text x="60" y="101">지도</text>
  <rect x="143" y="67" width="98" height="36" rx="5" fill="#b3400a" />
  <text x="192" y="91" font-size="17" font-weight="700" fill="#fff">오류!</text>
</svg>`,
    vs: {
      of: ['HTML', 'XHTML'],
      rows: [
        ['틀리게 적으면', '고쳐서 보여 줘요', '멈추고 오류를 내요'],
        ['대문자 태그', '똑같이 읽어요', '모르는 태그가 돼요'],
        ['닫는 태그', '빼도 되는 것이 있어요', '빠짐없이 적어요'],
        ['이름만 적은 속성', 'disabled 만으로 돼요', 'disabled="disabled"'],
        ['서버가 보낼 종류', 'text/html', 'application/xhtml+xml'],
        ['만나는 곳', '지금의 웹 페이지', '전자책, 2000년대 문서'],
      ],
    },
    see: ['doctype', 'idea-html-history', 'idea-parser-fix', 'idea-optional-tags', 'why-script-self-close', 'idea-mime'],
    kw: '엑스에이치티엠엘 닫는 빗금 br 슬래시 붙여야 하나 엄격한 html xml 옛날 문서 doctype 차이',
  },
  {
    id: 'vs-nbsp-space', name: '&nbsp; / 빈칸', ko: '붙여 두는 빈칸과 그냥 빈칸', cat: 'vs', lv: 2, kind: 'vs',
    easy: '낱말 사이는 늘 그냥 빈칸으로 띄워요. 5월 3일이나 100 미터처럼 두 줄로 갈라지면 읽기 나쁜 짝 사이에만 &nbsp; 를 적어요.',
    pro: '빈칸은 줄이 바뀌어도 되는 자리예요. 하필 거기서 줄이 끝나면 5월은 윗줄에, 3일은 아랫줄에 남아요. &nbsp; 는 그 자리를 막아요. 다만 한글은 글자 사이에서도 줄이 바뀌어서, &nbsp; 를 적어도 ‘3’ 과 ‘일’ 이 갈라질 수 있어요. word-break: keep-all 을 함께 줘야 통째로 내려가요. 이어 적은 빈칸은 하나로 줄고 &nbsp; 는 적은 만큼 벌어지지만, 자리를 벌리는 일은 gap 이나 margin 에 맡겨요.',
    tips: ['class 값이나 CSS 선택자에 섞이면 빈칸으로 안 쳐요. 맞게 적었는데 꾸밈이 안 먹으면 그 빈칸을 지우고 다시 쳐 봐요.', '붙여 넣은 글이 상자 밖으로 넘치면 빈칸이 모두 &nbsp; 가 아닌지 봐요. 영어나 keep-all 을 준 한글은 글 전체가 한 낱말이 돼요.'],
    code: `<p>출발 <mark>5월 3일</mark></p>
<p>출발 <mark>5월&nbsp;3일</mark></p>`,
    view: `<div style="display: flex; gap: 14px; font-weight: 700; text-align: center">
  <div><p>출발 <mark>5월 3일</mark></p>빈칸</div>
  <div><p>출발 <mark>5월&nbsp;3일</mark></p>&amp;nbsp;</div>
</div>`,
    css: `p {
  width: 4.4em;
  margin: 0 0 10px;
  padding: 6px 12px;
  border: 2px solid #9aa5e8;
  border-radius: 10px;
  font-size: 20px;
  line-height: 1.5;
  font-weight: 400;
  text-align: left;
  word-break: keep-all;
}
mark { background: #ffd65a; }`,
    vs: {
      of: ['&nbsp;', '빈칸'],
      rows: [
        ['줄이 갈리는지', '안 갈려요', '갈릴 수 있어요'],
        ['여러 개 적으면', '적은 만큼 벌어져요', '하나로 줄어요'],
        ['class 값에서', '빈칸으로 안 쳐요', '이름을 나눠요'],
        ['한글에서는', 'keep-all 과 함께 써요', '따로 할 것이 없어요'],
        ['글 전체에 쓰면', '상자를 넘치기도 해요', '알아서 줄이 바뀌어요'],
        ['알맞은 곳', '5월 3일, 100 미터', '낱말과 낱말 사이'],
      ],
    },
    see: ['char-nbsp', 'char-spaces', 'idea-whitespace', 'css:space-nowrap', 'css:white-space', 'css:word-break'],
    kw: '띄어쓰기 여러칸 공백 넣기 엔비에스피 줄바꿈 안되게 줄 안 나뉘게 단위 떨어짐 붙여쓰기',
  },
] satisfies HtmlEntry[]

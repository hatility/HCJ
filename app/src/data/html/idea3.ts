// 개념: 접근성 · 문서 · 성능 · 안전처럼 태그를 고르고 쓸 때 알아 둘 것
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'idea-buttons-vs-links', name: '단추와 링크', ko: '단추와 링크 고르기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '다른 곳으로 가면 링크(a), 이 페이지에서 무언가를 하면 단추(button)를 써요. 생김새가 아니라 누른 뒤에 일어나는 일로 골라요.',
    pro: 'a 는 주소로 옮겨 가는 것이라서 새 탭에서 열기, 주소 복사, 즐겨찾기, 방문 표시가 돼요. Enter 로 열리고, Space 를 누르면 페이지가 내려가요. button 은 Enter 와 Space 로 눌리고, 폼 안에서 type 을 안 적으면 submit 이에요. href="#" 나 div 에 click 을 붙여 흉내 내면 키보드, 화면 낭독기, 브라우저 기능이 어긋나요. 링크처럼 보이는 단추도, 단추처럼 보이는 링크도 CSS 로 만들 수 있으니 태그는 하는 일로 골라요.',
    tips: ['주소가 바뀌는지로 가려요. 바뀌면 a, 그대로면 button 이에요.', 'href="#" 로 단추를 흉내 내지 않아요. 새 탭으로 열면 지금 페이지가 하나 더 열려요.', '단추를 링크처럼, 링크를 단추처럼 보이게 하는 것은 CSS 로 해요. 태그를 바꾸지 않아요.'],
    code: `<p>Tab 으로 옮겨 다니며 Enter 와 Space 를 눌러 봐요.</p>
<a href="#news">날씨 소식으로 가기 (a)</a>
<button type="button">새로 고침 (button)</button>
<div class="fake">새로 고침 (div)</div>
<p id="out">아직 아무것도 누르지 않았어요.</p>
<h2 id="news">날씨 소식</h2>
<script>
  for (const el of document.querySelectorAll('a, button, .fake')) {
    el.addEventListener('click', () => {
      const out = document.querySelector('#out');
      out.textContent = \`눌렸어요: \${el.textContent}\`;
    });
  }
</script>`,
    css: `.fake {
  display: inline-block;
  padding: 1px 6px;
  border: 1px solid #767676;
  border-radius: 4px;
  background: #efefef;
}`,
    see: ['a', 'button', 'idea-semantic', 'attr-href', 'attr-role', 'js:event-click'],
    kw: '버튼 링크 차이 a 태그 button 태그 언제 href="#" javascript:void(0) div 클릭 가짜 버튼 role="button" 내비게이션 동작',
    mdn: 'Learn_web_development/Core/Accessibility/HTML#use_semantic_ui_controls_where_possible',
  },
  {
    id: 'idea-link-text', name: '링크 글', ko: '갈 곳을 알리는 링크 글', cat: 'idea', lv: 2, kind: 'idea',
    easy: '링크의 글만 읽어도 어디로 가는지 알 수 있게 적어요. ‘여기를 누르세요’, ‘더 보기’ 대신 ‘제주 여행 기록 보기’처럼 갈 곳을 적어요.',
    pro: '화면 낭독기 사용자는 링크만 모은 목록을 열어 고르기도 해요. 이때는 앞뒤 문장 없이 링크 글만 들려서 ‘여기’가 여럿이면 무엇이 무엇인지 알 수 없어요. 검색 엔진도 링크 글로 가리키는 페이지의 내용을 짐작해요. 카드마다 ‘더 보기’를 둬야 하면 화면에서만 감춘 글을 더하거나 aria-label 로 이름을 붙여요. 이때 aria-label 에 보이는 글이 그대로 들어 있어야 음성 명령으로 누르는 사람도 쓸 수 있어요. 보이는 글을 맨 앞에 두면 더 좋아요.',
    tips: ['주소를 그대로 링크 글로 쓰면 화면 낭독기가 한 글자씩 읽기도 해요. 짧은 이름을 붙여요.', '같은 글의 링크는 같은 곳으로 가게 해요. 글이 같은데 가는 곳이 다르면 헷갈려요.', '새 탭이나 내려받기처럼 뜻밖의 일이 생기면 ‘(새 탭)’, ‘(PDF, 2MB)’ 처럼 링크 글에 알려요.'],
    code: `<p>제주 여행 기록은 <a href="/trips/jeju">여기</a>를 누르세요.</p>
<p>강릉 날씨가 궁금하면 <a href="/weather/gangneung">더 보기</a></p>
<p><a href="/trips/busan">부산 여행 기록</a>도 있어요.</p>
<p>화면 낭독기의 링크 목록에는 이렇게 들려요.</p>
<ol id="links"></ol>
<script>
  for (const link of document.querySelectorAll('p a')) {
    const item = document.createElement('li');
    item.textContent = link.textContent;
    document.querySelector('#links').append(item);
  }
</script>`,
    see: ['a', 'attr-alt', 'idea-a11y', 'idea-seo', 'attr-aria', 'idea-buttons-vs-links'],
    kw: '링크 텍스트 앵커 텍스트 anchor text 여기를 클릭 click here 더보기 read more 의미 있는 링크 링크 목적 링크 목록 WCAG',
    mdn: 'Learn/HTML/Introduction_to_HTML/Creating_hyperlinks',
  },
  {
    id: 'idea-alt-text', name: '대체 글 쓰기', ko: '그림 설명 글 쓰는 법', cat: 'idea', lv: 2, kind: 'idea',
    easy: '그림이 그 자리에서 하는 일을 보고 alt 를 적어요. 뜻을 전하는 그림은 그 뜻을, 링크 속 그림은 갈 곳을, 꾸밈뿐인 그림은 alt="" 로 비워요.',
    pro: '대체 글은 그림을 못 보는 사람에게 같은 정보를 주는 글이라서, 그림마다 하는 일을 먼저 따져요. 옆 글과 같은 말을 하는 아이콘은 alt="" 로 비워야 두 번 읽히지 않아요. 단추나 링크 속 그림은 누르면 일어나는 일을 적어요. 그래프처럼 정보가 많은 그림은 alt 에 요점만 적고, 자세한 내용은 figcaption 이나 바로 옆 글로 풀어요. 글자를 그림으로 만들었으면 그 글자를 그대로 적어요. CSS 배경 그림에는 alt 를 줄 수 없어서, 뜻이 있는 그림은 img 로 넣어요.',
    tips: ['title 은 alt 를 대신하지 못해요. 마우스를 올려야 보이고 화면 낭독기도 늘 읽지는 않아요.', '같은 그림도 쓰인 자리에 따라 alt 가 달라져요. 그림 파일마다 alt 를 하나로 정해 두지 않아요.', 'svg 를 HTML 에 바로 넣으면 alt 가 없어요. role="img" 와 aria-label 로 이름을 붙여요.'],
    code: `<!-- 뜻을 전하는 그림: 그 뜻을 적어요 -->
<img src="weather.svg" alt="맑다가 구름이 조금 껴요" width="120" height="90">
<!-- 링크 속 그림: 갈 곳을 적어요 -->
<a href="/weather">
  <img src="weather.svg" alt="오늘의 날씨 보기" width="60" height="45">
</a>
<!-- 옆 글과 뜻이 같은 아이콘: 비워요 -->
<p><img src="weather.svg" alt="" width="24" height="18"> 맑음, 18도</p>`,
    css: `p img { vertical-align: middle; }`,
    see: ['attr-alt', 'img', 'figcaption', 'svg', 'idea-a11y', 'idea-link-text'],
    kw: '대체 텍스트 작성법 alt 쓰는 법 이미지 설명 꾸밈 이미지 장식 이미지 decorative 빈 alt 스크린 리더 이미지 읽기 alt 결정 트리 아이콘 alt',
    mdn: 'Web/HTML/Reference/Elements/img#authoring_meaningful_alternate_descriptions',
  },
  {
    id: 'idea-skip-link', name: '건너뛰기 링크', ko: '본문으로 건너뛰기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '페이지 맨 앞에 두는 ‘본문으로 건너뛰기’ 링크예요. 키보드로 쓰는 사람이 메뉴를 하나하나 지나지 않고 바로 본문으로 가게 해요.',
    pro: '페이지에서 맨 처음 초점을 받는 요소로 두고, href 에 main 의 id 를 적어요. 평소에는 화면 밖에 두었다가 초점을 받으면 보이게 해요. display: none 이나 visibility: hidden 으로 숨기면 초점을 못 받아서 쓸모가 없어요. #id 링크로 옮겨 가면 브라우저가 다음 Tab 의 시작점도 그 자리로 옮겨요. 주소의 # 을 화면 바꾸기에 쓰는 앱에서는 이 이동이 막히니, main 에 tabindex="-1" 을 주고 JS 로 focus() 를 불러요.',
    tips: ['랜드마크와 제목은 화면 낭독기 사용자의 길이 되지만, 키보드만 쓰는 사람에게는 이 링크가 길이에요.', 'Tab 을 한 번 눌러 검사해요. 링크가 보이고, 누른 뒤 다음 Tab 이 본문의 첫 링크로 가야 해요.', '보일 때 다른 요소에 가리지 않게 바탕색과 자리를 정해 둬요.'],
    code: `<a class="skip" href="#main">본문으로 건너뛰기</a>
<nav aria-label="주 메뉴">
  <a href="#trips">여행</a>
  <a href="#weather">날씨</a>
  <a href="#photos">사진</a>
</nav>
<main id="main" tabindex="-1">
  <h1 id="trips">제주 여행</h1>
  <p id="weather">오늘은 비가 와요. <a href="#photos">사진 보기</a></p>
  <p id="photos">비 오는 숲길 사진 세 장</p>
</main>
<script>
  // 주소의 # 을 화면 바꾸기에 쓰는 앱에서도 초점이 본문으로 가게 해요
  document.querySelector('.skip').addEventListener('click', () => {
    document.querySelector('#main').focus();
  });
</script>`,
    // 카드 그림은 멈춘 화면이라, 초점을 받아 나타난 모습으로 보여 줘요
    view: `<a class="skip" href="#main" style="position: static">본문으로 건너뛰기</a>
<nav aria-label="주 메뉴">
  <a href="#trips">여행</a>
  <a href="#weather">날씨</a>
  <a href="#photos">사진</a>
</nav>
<h1>제주 여행</h1>
<p>오늘은 비가 와요. <a href="#photos">사진 보기</a></p>`,
    css: `.skip {
  position: absolute;
  left: 8px;
  top: -40px;
  padding: 4px 8px;
  background: #3451c6;
  color: #fff;
}
.skip:focus { top: 8px; }`,
    see: ['idea-landmarks', 'main', 'attr-tabindex', 'idea-fragment-links', 'css:focus', 'js:focus', 'make-skip-nav'],
    kw: '스킵 링크 skip link skip navigation 본문 바로가기 바로가기 링크 메뉴 건너뛰기 키보드접근성 WCAG',
  },
  {
    id: 'idea-focus-order', name: '초점 차례', ko: 'Tab 키가 가는 차례', cat: 'idea', lv: 3, kind: 'idea',
    easy: 'Tab 키를 누르면 초점이 HTML 에 적힌 차례대로 옮겨 가요. 화면에 보이는 차례와 이 차례가 같아야 키보드로 쓰는 사람이 길을 잃지 않아요.',
    pro: '초점 차례는 DOM 의 차례를 따르고, CSS 로 자리를 옮겨도 바뀌지 않아요. flex 와 grid 의 order, row-reverse, grid-area 로 정한 자리, position 은 보이는 차례만 바꿔요. 그래서 뜻이 있는 차례는 HTML 에서 맞추고 CSS 는 꾸밈에만 써요. tabindex 에 양수를 적으면 그 요소들을 먼저 들러서 차례가 꼬여요. 크롬 137 부터는 CSS 의 reading-flow 로 초점 차례를 보이는 차례에 맞출 수 있지만, 사파리와 파이어폭스는 아직 지원하지 않아요.',
    tips: ['열린 창 뒤쪽처럼 지금 쓸 수 없는 구역은 inert 로 막아서 초점이 들어가지 않게 해요.', 'opacity: 0 이나 화면 밖으로 옮겨 숨긴 링크도 초점은 받아요. 숨길 때는 hidden 을 써요.', '마우스 없이 Tab 과 Shift+Tab 만으로 페이지를 끝까지 지나 보면 꼬인 곳이 바로 보여요.'],
    code: `<p>Tab 키를 눌러 보세요. 초점이 보이는 차례와 다르게 움직여요.</p>
<div class="row">
  <button type="button">서울 (첫째)</button>
  <button type="button">부산 (둘째)</button>
  <button type="button" class="front">제주 (셋째)</button>
</div>
<div class="row reverse">
  <button type="button">강릉 (넷째)</button>
  <button type="button">전주 (다섯째)</button>
</div>`,
    css: `.row {
  display: flex;
  gap: 8px;
  margin: 8px 0;
}
.front { order: -1; }
.reverse {
  flex-direction: row-reverse;
  justify-content: flex-end;
}
:focus-visible { outline: 3px solid #b3400a; }`,
    see: ['attr-tabindex', 'attr-inert', 'idea-skip-link', 'css:order', 'css:flex-direction', 'css:focus-visible'],
    kw: '포커스 순서 탭 순서 tab order focus order 키보드 이동 순서 reading-flow 읽기 순서 시각적 순서 DOM 순서 tabindex 양수',
    mdn: 'Web/HTML/Reference/Global_attributes/tabindex',
  },
  {
    id: 'idea-form-errors', name: '폼 오류 알리기', ko: '알아듣는 오류 안내', cat: 'idea', lv: 3, kind: 'idea',
    easy: '입력 칸에 틀린 값이 들어가면 무엇이 왜 틀렸는지 글로 알려요. 그 글이 어느 칸의 것인지 화면 낭독기도 알 수 있게 칸과 이어 줘요.',
    pro: '틀린 칸에는 aria-invalid="true" 를 붙이고, 오류 글을 담은 요소의 id 를 aria-describedby 에 적어요. 그러면 그 칸에 초점이 갈 때 이름, 틀렸다는 것, 오류 글을 함께 읽어 줘요. 보낼 때 틀린 곳이 있으면 첫 번째 틀린 칸으로 초점을 옮기거나, 폼 위에 오류 목록을 두고 칸마다 링크로 이어요. 초점은 그대로이고 글만 바뀌면 들리지 않으니 aria-live 영역이나 role="alert" 를 써요. 고치면 aria-invalid 와 오류 글을 함께 지워요.',
    tips: ['색만 빨갛게 바꾸지 않아요. 무엇이 틀렸고 어떻게 고치면 되는지 글로 적어요.', '예시처럼 novalidate 로 브라우저의 안내 풍선을 끄면, 막기와 알리기를 모두 직접 해야 해요.', 'aria-errormessage 도 있지만 화면 낭독기마다 읽는 정도가 달라서 aria-describedby 를 더 많이 써요.'],
    code: `<form id="trip" novalidate>
  <label for="mail">이메일</label>
  <input id="mail" type="email" required aria-describedby="mail-error">
  <p id="mail-error" class="error"></p>
  <button>여행 신청</button>
</form>
<script>
  const mail = document.querySelector('#mail');
  const error = document.querySelector('#mail-error');
  const message = '이메일을 trip@example.com 꼴로 적어 주세요.';
  document.querySelector('#trip').addEventListener('submit', (event) => {
    const bad = !mail.checkValidity();
    mail.setAttribute('aria-invalid', String(bad));
    error.textContent = bad ? message : '';
    if (bad) {
      event.preventDefault();
      mail.focus();
    }
  });
</script>`,
    css: `label { display: block; }
.error { color: #b3400a; }
[aria-invalid="true"] { outline: 2px solid #b3400a; }`,
    see: ['idea-form-validation', 'attr-aria', 'label', 'attr-required', 'js:constraint-validation', 'css:user-invalid', 'make-error-summary'],
    kw: '에러 메시지 오류 메시지 접근성 aria-invalid aria-describedby aria-live role="alert" 폼 검증 오류 표시 스크린 리더 오류 읽기 aria-errormessage 입력 오류',
    mdn: 'Web/Accessibility/ARIA/Attributes/aria-invalid',
  },
  {
    id: 'idea-table-a11y', name: '표 접근성', ko: '읽히는 표 만들기', cat: 'idea', lv: 3, kind: 'idea',
    easy: '표를 눈으로 못 보는 사람도 칸마다 무슨 값인지 알 수 있게 짜요. 제목은 caption, 머리 칸은 th 로 적고, 표는 자료를 보여 줄 때만 써요.',
    pro: '화면 낭독기는 표에 들어서면 caption 과 줄과 칸의 수를 알려 주고, 칸을 옮길 때마다 이어진 머리 칸을 함께 읽어요. 그래서 머리 칸을 th 로 적고, 윗줄과 왼쪽에 모두 머리 칸이 있으면 scope 를 적어요. 여러 겹인 표는 headers 로 잇거나 표를 나눠요. 칸 합치기와 표 안의 표는 읽는 차례를 헷갈리게 해요. 배치에 쓴 옛 표는 role="presentation" 으로 표의 뜻을 지워요. table 이나 tr 에 display: block 이나 grid 를 주면 브라우저에 따라 표의 뜻이 사라지기도 해요.',
    tips: ['좁은 화면을 위해 표를 overflow-x: auto 인 상자로 감싸면, 그 상자에 tabindex="0" 과 이름을 줘서 키보드로도 밀게 해요.', '빈 머리 칸을 두지 않아요. 맨 왼쪽 위 칸도 ‘도시’처럼 무엇의 이름인지 적어요.', '정렬할 수 있는 표는 머리 칸 안에 단추를 두고, 지금 정렬 중인 머리 칸에 aria-sort 를 적어요.'],
    code: `<div class="scroll" role="region" aria-labelledby="cap" tabindex="0">
  <table>
    <caption id="cap">도시별 오늘의 날씨</caption>
    <tr>
      <th scope="col">도시</th>
      <th scope="col">날씨</th>
      <th scope="col">기온</th>
    </tr>
    <tr><th scope="row">서울</th><td>맑음</td><td>18도</td></tr>
    <tr><th scope="row">제주</th><td>비</td><td>15도</td></tr>
  </table>
</div>`,
    css: `.scroll {
  max-width: 260px;
  overflow-x: auto;
}
table { border-collapse: collapse; }
th, td {
  padding: 4px 12px;
  border: 1px solid #7b88d9;
}`,
    see: ['table', 'caption', 'th', 'attr-scope', 'attr-headers', 'idea-a11y'],
    kw: '테이블 접근성 표 접근성 데이터 테이블 레이아웃 테이블 layout table role="presentation" 표 머리글 스크린 리더 표 읽기 반응형 표 가로 스크롤 aria-sort',
    mdn: 'Learn/HTML/Tables/Advanced',
  },
  {
    id: 'idea-boolean-attr', name: '불리언 속성', ko: '켜고 끄는 속성', cat: 'idea', lv: 2, kind: 'idea',
    easy: 'disabled, checked 처럼 값 없이 이름만 적는 속성이에요. 적혀 있으면 켜지고 지워야 꺼져서, disabled="false" 라고 적어도 켜져요.',
    pro: '맞는 꼴은 이름만, 빈 값(=""), 이름과 같은 값(disabled="disabled") 셋이에요. 다른 값을 적어도 켜지지만 true, false 같은 값은 틀린 HTML 이에요. JS 에서 el.disabled = false 처럼 DOM 객체의 속성으로 켜고 끄면 HTML 속성이 붙었다 떨어져요. 다만 checked 와 selected 속성은 처음 상태만 정해서 el.checked 를 바꿔도 그대로예요. getAttribute() 는 켜진 속성에서 빈 글자를 돌려줘서 if 문에서 거짓이 되니, 켜졌는지는 hasAttribute() 로 봐요. contenteditable, draggable, spellcheck, aria-* 는 true 와 false 를 고르는 속성이라 false 가 정말 꺼요.',
    tips: ['toggleAttribute(\'hidden\', 조건) 하나로 조건에 따라 속성을 붙이고 떼요.', 'CSS 의 [disabled] 는 값과 상관없이 속성이 있으면 골라요. 지금 상태는 :disabled 와 :checked 로 골라요.', 'hidden="false" 도 숨겨요. hidden 은 until-found 라는 값이 따로 있는 속성이에요.'],
    code: `<button type="button" disabled>disabled</button>
<button type="button" disabled="false">disabled="false"</button>
<p>
  <label><input type="checkbox" id="lock" checked> 신청 단추 잠그기</label>
</p>
<button type="button" id="apply">여행 신청</button>
<p><code id="html"></code></p>
<script>
  const lock = document.querySelector('#lock');
  const apply = document.querySelector('#apply');
  const show = () => {
    apply.disabled = lock.checked;
    document.querySelector('#html').textContent = apply.outerHTML;
  };
  lock.addEventListener('change', show);
  show();
</script>`,
    see: ['idea-attr', 'attr-disabled', 'attr-checked', 'attr-hidden', 'js:get-attribute', 'css:sel-attr'],
    kw: '불리언 속성 boolean attribute 논리 속성 값 없는 속성 disabled="false" checked="false" 속성 끄기 removeAttribute toggleAttribute hasAttribute 열거 속성 enumerated',
    mdn: 'Glossary/Boolean/HTML',
  },
  {
    id: 'idea-optional-tags', name: '빼도 되는 태그', ko: '생략할 수 있는 태그', cat: 'idea', lv: 3, kind: 'idea',
    easy: 'HTML 은 몇몇 태그를 빼고 적어도 브라우저가 알아서 채워 넣어요. 그래도 빼지 않고 적으면 구조가 한눈에 보이고 실수가 줄어요.',
    pro: '표준이 정한 곳에서만 뺄 수 있어요. html, head, body 는 몇 가지 조건만 맞으면 여는 태그와 닫는 태그를 모두 뺄 수 있어요. li, dt, dd, option, tr, td, th 는 다음 짝이 오거나 부모가 끝나면 닫는 태그를 빼도 돼요. p 는 div, ul, h1 같은 블록 요소가 뒤따르면 거기서 닫혀요. 그래서 p 안에 div 를 넣으면 p 가 먼저 닫히고 빈 p 가 하나 더 생겨요. 표의 tbody 는 적지 않아도 생겨요. 쿼크 모드에서는 table 이 앞의 p 를 닫지 않는 것처럼 규칙이 조금 달라요.',
    tips: ['뺄 수 있어도 한 가지 꼴로 맞춰 적어요. 섞여 있으면 어디서 닫혔는지 읽기 어려워요.', 'p 의 닫는 태그를 빼고 뒤에 span 같은 인라인 요소를 적으면 그 요소는 p 안으로 들어가요.', 'HTML 압축 도구 가운데에는 빼도 되는 태그를 일부러 지워 파일을 줄이는 것도 있어요.'],
    code: `<div id="src">
  <p>서울은 맑음
  <p>부산은 비
  <ul>
    <li>우산
    <li>물병
  </ul>
  <table>
    <tr><td>제주<td>18도
  </table>
</div>
<p>브라우저가 채워 넣은 태그까지 보여요.</p>
<pre id="out"></pre>
<script>
  const src = document.querySelector('#src');
  document.querySelector('#out').textContent = src.innerHTML.trim();
</script>`,
    see: ['idea-dom', 'idea-void', 'idea-nesting', 'p', 'tbody', 'idea-validator'],
    kw: '생략 가능한 태그 optional tags 닫는 태그 생략 태그 생략 암묵적 닫힘 자동 닫힘 html head body 생략 li 닫는 태그 p 닫는 태그',
  },
  {
    id: 'idea-quirks-mode', name: '쿼크 모드', ko: '옛 방식으로 그리기', cat: 'idea', lv: 3, kind: 'idea',
    easy: '맨 위에 <!doctype html> 이 없으면 브라우저는 아주 옛날 페이지로 보고 옛 규칙으로 그려요. 이것을 쿼크 모드라고 하고, CSS 가 뜻밖에 다르게 보여요.',
    pro: '모드는 셋이에요. <!doctype html> 이면 표준 모드이고, doctype 이 없거나 HTML 4.01 Transitional 같은 옛 선언을 주소 없이 적으면 쿼크 모드예요. XHTML 1.0 Transitional 같은 선언은 거의 표준 모드인데, 표 칸 안 그림의 줄 높이만 옛 방식으로 셈해요. 쿼크 모드에서는 부모 높이가 없어도 height: 100% 가 위쪽 조상이나 화면을 기준으로 먹고, 표 안 글자는 바깥 글자 크기를 물려받지 않아요. JS 의 document.compatMode 가 BackCompat 이면 쿼크 모드예요. iframe 의 srcdoc 문서는 doctype 이 없어도 늘 표준 모드예요.',
    tips: ['doctype 앞에는 빈 줄과 주석만 올 수 있어요. 서버가 그 앞에 글자를 하나라도 찍으면 쿼크 모드가 돼요.', '개발자 도구 콘솔에 document.compatMode 를 쳐 보면 지금 모드를 바로 알 수 있어요.', '쿼크 모드에서는 # 을 뺀 색이나 단위를 뺀 width: 100 도 먹어서, 실수를 늦게 알아채요.'],
    code: `<p>DOMParser 로 읽어 본 문서의 모드예요.</p>
<ul id="list"></ul>
<script>
  const docs = [
    '<!doctype html>',
    '<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">',
    '<!-- doctype 없음 -->',
  ];
  const parser = new DOMParser();
  for (const html of docs) {
    const mode = parser.parseFromString(html, 'text/html').compatMode;
    const name = mode === 'BackCompat' ? '쿼크 모드' : '표준 모드';
    const item = document.createElement('li');
    item.textContent = \`\${html}: \${name} (\${mode})\`;
    document.querySelector('#list').append(item);
  }
</script>`,
    see: ['doctype', 'idea-optional-tags', 'idea-validator', 'js:document', 'js:dom-parser', 'css:idea-box-model'],
    kw: '쿼크 모드 quirks mode 호환 모드 표준 모드 standards mode almost standards 거의 표준 모드 compatMode BackCompat CSS1Compat 독타입 없음 doctype 빠짐 limited quirks',
    mdn: 'Web/HTML/Quirks_Mode_and_Standards_Mode',
  },
  {
    id: 'idea-head-order', name: 'head 의 차례', ko: 'head 안에 놓는 차례', cat: 'idea', lv: 2, kind: 'idea',
    easy: 'head 안의 태그는 놓는 차례에 따라 페이지가 뜨는 빠르기와 글자가 깨지는지가 달라져요. 글자 방식부터 화면 설정, 제목, CSS, 스크립트 차례로 적어요.',
    pro: 'meta charset 은 문서의 첫 1024바이트 안에 있어야 해서 맨 앞에 둬요. base 는 주소를 쓰는 요소보다, 보안 정책 meta 는 막을 요소보다 앞에 와야 해요. CSS 는 다 받을 때까지 화면 그리기를 막고, 그냥 script 는 앞에 있는 CSS 를 다 받을 때까지 기다렸다 돌아요. 그래서 스크립트는 defer 나 type="module" 로 미뤄 두고, 다른 서버의 preconnect 는 일찍 적어요. description, og:, icon, manifest 처럼 그리기와 상관없는 것은 뒤쪽에 모아요.',
    tips: ['title 은 charset 과 viewport 다음에 두는 것이 관례예요. head 에 꼭 하나 있어야 해요.', 'description 이나 og: 끼리의 차례는 검색과 공유에 영향을 주지 않아요. 그리기에 쓰는 것만 앞에 두면 돼요.', '개발자 도구의 네트워크 탭에서 CSS 와 글꼴이 언제 받아지는지 보면 차례를 고칠 곳이 보여요.'],
    code: `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>제주 여행 - 나의 여행 기록</title>
  <link rel="preconnect" href="https://cdn.example.com">
  <link rel="stylesheet" href="style.css">
  <!-- count.js 는 지금까지 생긴 li 를 세어 페이지에 적어요 -->
  <script src="count.js" data-who="defer" defer></script>
  <meta name="description" content="비 오는 제주에서 사흘을 보낸 기록이에요.">
  <link rel="icon" href="weather.svg">
</head>
<body>
  <p class="file">이 글이 파랗다면 style.css 를 받은 거예요.</p>
  <ul>
    <li>우산</li>
    <li>물병</li>
  </ul>
</body>`,
    see: ['head', 'meta-charset', 'meta-viewport', 'title', 'link-preload', 'attr-defer'],
    kw: 'head 순서 head 태그 순서 메타 태그 순서 렌더링 차단 render blocking 로딩 속도 charset위치 head 정리 페이지 속도',
  },
  {
    id: 'idea-theme-color', name: 'theme-color · color-scheme', ko: '브라우저 색 맞추기', cat: 'idea', lv: 3, kind: 'idea',
    easy: 'theme-color 는 휴대폰 주소 막대나 설치한 웹 앱 창의 색을 정해요. color-scheme 은 페이지가 밝은 화면과 어두운 화면 가운데 무엇을 지원하는지 알려요.',
    pro: 'theme-color 의 content 에는 CSS 색을 적고, media 로 밝은 화면과 어두운 화면의 색을 따로 줄 수 있어요. 브라우저는 media 가 맞거나 없는 첫 번째 것을 써요. 지금은 안드로이드 크롬이 주소 막대를 칠하고, PC 크롬과 사파리 26 부터는 설치한 웹 앱에서만 써요. 파이어폭스는 쓰지 않아요. color-scheme 에 light dark 를 적으면 기기가 어두운 모드일 때 바탕, 글자, 입력 칸, 스크롤 막대를 브라우저가 어둡게 그려요. CSS 보다 먼저 읽혀서 처음 뜰 때 하얗게 번쩍이는 것도 막아요.',
    tips: ['media 가 없는 theme-color 를 앞에 두면 늘 그것만 쓰여요. media 를 단 것을 앞에 둬요.', 'light dark 로 바꾼 뒤에는 글자색을 직접 정한 곳을 어두운 모드에서 따로 맞춰요. 검은 바탕에 검은 글자가 되기 쉬워요.', '파이어폭스처럼 theme-color 를 쓰지 않는 브라우저도 있으니, 꼭 알려야 할 정보를 그 색에만 담지 않아요.'],
    code: `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="utf-8">
    <meta
      name="theme-color"
      content="#1b2a6b"
      media="(prefers-color-scheme: dark)">
    <meta name="theme-color" content="#3451c6">
    <meta name="color-scheme" content="light dark">
    <title>오늘의 날씨</title>
  </head>
  <body>
    <p>기기를 어두운 모드로 바꾸면 바탕과 입력 칸도 어두워져요.</p>
    <input type="search" placeholder="도시 이름">
    <button type="button">찾기</button>
  </body>
</html>`,
    css: `/* 어두운 모드에서도 글자색이 바탕을 따라가게 시스템 색을 써요 */
body { color: CanvasText; }`,
    attrs: [['name="theme-color"', '주소 막대나 앱 창의 색. content 에 CSS 색을 적어요', '#3451c6'], ['name="color-scheme"', '지원하는 밝기. content 에 적어요', 'light dark · only light'], ['media', 'theme-color 를 쓸 화면 조건', '(prefers-color-scheme: dark)']],
    see: ['meta', 'idea-manifest', 'css:color-scheme', 'css:mq-prefers-color-scheme', 'css:idea-dark-mode', 'css:val-system-color', 'meta-color-scheme'],
    kw: '테마 컬러 테마 색 주소창 색 주소 표시줄 색 상태 표시줄 다크 모드 어두운 모드 라이트 모드 prefers-color-scheme 흰 화면 번쩍임 깜빡임',
    mdn: 'Web/HTML/Element/meta/name/theme-color',
  },
  {
    id: 'idea-manifest', name: '웹 앱 매니페스트', ko: '설치할 수 있는 웹 앱', cat: 'idea', lv: 3, kind: 'idea',
    easy: '웹 앱 매니페스트는 페이지를 앱처럼 설치할 때 쓸 이름, 아이콘, 첫 화면, 창 모양을 적은 JSON 파일이에요. head 의 link rel="manifest" 로 이어요.',
    pro: '파일 이름은 보통 .webmanifest 로 짓고 application/manifest+json 으로 보내요. name, short_name, icons, start_url, display 가 기본이고, 크롬 계열은 이 칸들과 192px, 512px 아이콘이 있어야 설치를 권해요. start_url 과 icons 의 주소는 매니페스트 파일을 기준으로 풀려요. 매니페스트는 쿠키 없이 받아서, 로그인해야 받을 수 있다면 link 에 crossorigin="use-credentials" 를 붙여요. 사파리는 17 부터 PC 에서도 읽지만, PC 파이어폭스는 윈도우에서만 읽어요.',
    tips: ['display 를 standalone 으로 두면 주소 막대 없이 앱 창으로 열려요. 뒤로 가기 단추가 없으니 페이지 안에 길을 둬요.', 'id 를 적어 두면 나중에 start_url 을 바꿔도 같은 앱으로 알아봐요.', 'CSS 의 @media (display-mode: standalone) 으로 설치한 앱으로 열렸을 때만 꾸밈을 바꿔요.'],
    code: `<head>
  <link rel="manifest" href="trip.webmanifest">
  <meta name="theme-color" content="#3451c6">
</head>
<body>
  <p>trip.webmanifest 에 적는 내용이에요.</p>
  <pre>{
  "name": "나의 여행 기록",
  "short_name": "여행 기록",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#3451c6",
  "icons": [
    { "src": "icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}</pre>
</body>`,
    attrs: [['name · short_name', '앱 이름과 홈 화면에 보일 짧은 이름', '여행 기록'], ['icons', '크기별 아이콘 목록', '192x192 · 512x512'], ['start_url', '앱을 열면 처음 보일 주소', '/'], ['display', '창 모양', 'standalone · minimal-ui · browser'], ['theme_color', '앱 창의 색', '#3451c6'], ['id', '앱을 알아보는 이름', '/']],
    see: ['link', 'link-icon', 'idea-theme-color', 'attr-crossorigin', 'css:mq-display-mode', 'js:service-worker', 'js:idea-pwa'],
    kw: '매니페스트 manifest.json webmanifest PWA 프로그레시브 웹 앱 홈 화면에 추가 앱 설치 standalone 앱 아이콘 설치 가능 installable',
    mdn: 'Web/Manifest',
  },
  {
    id: 'idea-structured-data', name: '구조화 데이터', ko: '검색 엔진에 알리는 정보', cat: 'idea', lv: 3, kind: 'idea',
    easy: '페이지의 내용이 행사인지, 글인지, 가게인지를 검색 엔진이 정확히 알도록 정해진 꼴로 적는 정보예요. 화면에는 보이지 않아요.',
    pro: '요즘은 <script type="application/ld+json"> 안에 JSON-LD 로 적는 방법을 많이 써요. @context 에 어휘인 schema.org 를, @type 에 Event, Article 같은 종류를 적고 나머지 칸을 채워요. 브라우저는 이 script 를 돌리지 않고 자료로만 두고, head 와 body 어디에 둬도 돼요. 검색 엔진은 이 정보로 날짜나 별점이 붙은 리치 결과를 보여 주기도 하지만, 적었다고 늘 보여 주지는 않아요. 화면의 글과 다른 내용을 적으면 무시되거나 불이익을 받을 수 있어요.',
    tips: ['사용자가 쓴 글을 서버에서 JSON-LD 에 넣을 때는 < 를 \\u003c 로 바꿔요. 안 그러면 </script> 로 끊고 들어올 수 있어요.', '값은 JSON 이라서 끝에 쉼표 하나만 남아도 통째로 읽히지 않아요.', '검색 엔진이 주는 구조화 데이터 검사 도구로 빠진 칸이 없는지 확인해요.'],
    code: `<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": "제주 여행 사진 모임",
    "startDate": "2026-12-20T14:00+09:00",
    "location": {
      "@type": "Place",
      "name": "제주 여행자 센터"
    }
  }
</script>
<h2>제주 여행 사진 모임</h2>
<p>12월 20일 오후 2시, 제주 여행자 센터</p>`,
    see: ['attr-microdata', 'idea-seo', 'script', 'meta-og', 'time', 'js:json-parse', 'json-event', 'json-recipe'],
    kw: '구조화 데이터 구조화된 데이터 structured data JSON-LD 제이슨 엘디 schema.org 스키마 리치 결과 리치 스니펫 rich results 검색 결과 별점 ld+json',
  },
  {
    id: 'idea-resource-hints', name: '리소스 힌트', ko: '미리 연결하고 받기', cat: 'idea', lv: 3, kind: 'idea',
    easy: '곧 쓸 서버와 파일을 브라우저에 미리 알려서 페이지를 빨리 띄우게 돕는 link 태그들이에요. 무엇을 얼마나 미리 할지에 따라 rel 값이 달라요.',
    pro: 'dns-prefetch 는 다른 서버의 주소 찾기(DNS)만, preconnect 는 연결과 보안 협상까지 미리 해 둬요. preload 는 지금 페이지에서 곧 쓸 파일을 일찍 받아 두고, modulepreload 는 JS 모듈을 받아 읽어 둬요. prefetch 는 다음 페이지에서 쓸 파일을 한가할 때 받아 두는데, 사파리는 아직 지원하지 않아요. dns-prefetch, preconnect, prefetch 는 귀띔이라 브라우저가 따르지 않을 수도 있지만, preload 와 modulepreload 는 적은 대로 꼭 받아요. 미리 하는 일이 클수록 쓰지 않았을 때 버리는 것도 커요.',
    tips: ['preconnect 는 꼭 쓰는 다른 서버 두세 곳에만 적어요. 쓰지 않은 연결은 곧 닫혀서 헛일이 돼요.', 'preconnect 를 모르는 옛 브라우저를 위해 같은 주소에 dns-prefetch 를 함께 적기도 해요.', 'rel="prerender" 는 이제 쓰지 않아요. 크롬은 script type="speculationrules" 로 다음 페이지를 미리 그려요. 사파리는 27.3(2026년 12월)부터 이 규칙으로 미리 받기만 해요.'],
    code: `<head>
  <link rel="dns-prefetch" href="https://img.example.com">
  <link rel="preconnect" href="https://cdn.example.com" crossorigin>
  <link rel="preload" href="mountain.svg" as="image">
  <link rel="modulepreload" href="count.js">
  <link rel="prefetch" href="busan.html">
</head>
<body>
  <img src="mountain.svg" alt="해가 뜬 산" width="160" height="100">
  <p><a href="busan.html">다음 글: 부산 여행</a></p>
</body>`,
    attrs: [['rel="dns-prefetch"', '다른 서버의 주소(DNS)만 미리 찾아요. 가장 가벼워요', 'https://img.example.com'], ['rel="preconnect"', '다른 서버와 연결, 보안 협상까지 미리 해 둬요', 'https://cdn.example.com'], ['rel="preload"', '이 페이지에서 곧 쓸 파일을 일찍 받아요. as 를 꼭 적어요', 'mountain.svg'], ['rel="modulepreload"', 'JS 모듈을 받아 읽어 둬요', 'count.js'], ['rel="prefetch"', '다음 페이지에서 쓸 파일을 한가할 때 받아요. 사파리는 아직 안 돼요', 'busan.html']],
    see: ['link-preload', 'link-preconnect', 'link-dns-prefetch', 'link-prefetch', 'link-modulepreload', 'script-speculationrules', 'attr-fetchpriority', 'attr-as'],
    kw: '리소스 힌트 resource hints 프리커넥트 프리페치 프리로드 dns 프리페치 모듈 프리로드 미리 연결 미리 받기 로딩 최적화 speculation rules prerender 웹 성능',
    mdn: 'Web/Performance/Speculative_loading',
  },
  {
    id: 'idea-image-formats', name: '그림 파일 꼴', ko: '알맞은 그림 꼴 고르기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '그림의 종류에 맞는 파일 꼴을 고르면 더 작고 또렷하게 보여요. 사진은 AVIF, WebP, JPEG, 아이콘과 로고는 SVG, 투명한 그래픽은 PNG 나 WebP 를 써요.',
    pro: 'SVG 는 도형을 식으로 적은 벡터라서 아무리 키워도 또렷하고, 나머지는 점(픽셀)을 모은 비트맵이에요. 사진은 JPEG 보다 WebP 가, WebP 보다 AVIF 가 대개 더 작고, 둘 다 투명과 움직이는 그림도 담아요. PNG 는 손실이 없어서 글자나 선이 많은 그래픽에 맞아요. GIF 는 256색뿐이라 움직이는 그림은 짧은 영상으로 바꾸면 훨씬 작아요. 새 꼴은 picture 의 source 에 type 을 적어 먼저 내밀고, img 에는 JPEG 나 PNG 를 둬요. JPEG XL 은 2026년에 세 브라우저가 모두 읽게 됐어요.',
    tips: ['picture 는 type 으로 고른 파일을 받지 못해도 다음 후보로 넘어가지 않아요. 파일 이름을 꼭 확인해요.', 'JPEG 는 투명을 담지 못해요. 바탕이 비치는 그림은 PNG, WebP, AVIF 로 저장해요.', '사진을 PNG 로 저장하면 커지고, 로고를 JPEG 로 저장하면 가장자리가 뭉개져요.'],
    code: `<p>왼쪽은 SVG, 오른쪽은 작은 비트맵을 같은 크기로 키운 것이에요.</p>
<img src="weather.svg" alt="해와 구름 (SVG)" width="240" height="180">
<canvas id="bitmap" width="40" height="30" role="img"
  aria-label="해와 구름 (작은 비트맵을 키운 것)"></canvas>
<script>
  const picture = new Image();
  picture.addEventListener('load', () => {
    const ctx = document.querySelector('#bitmap').getContext('2d');
    ctx.drawImage(picture, 0, 0, 40, 30);
  });
  picture.src = 'weather.svg';
</script>`,
    css: `canvas {
  width: 240px;
  height: 180px;
  image-rendering: pixelated;
}`,
    attrs: [['type="image/avif"', 'AVIF. 사진을 가장 작게 줄이고 투명과 움직임도 담아요', '.avif'], ['type="image/webp"', 'WebP. JPEG 보다 작고 투명도 담아요', '.webp'], ['type="image/jpeg"', 'JPEG. 어디서나 열리는 사진 꼴. 투명은 못 담아요', '.jpg · .jpeg'], ['type="image/png"', 'PNG. 글자와 선이 많은 그래픽, 투명한 바탕', '.png'], ['type="image/svg+xml"', 'SVG. 아이콘, 로고, 도형. 키워도 또렷해요', '.svg'], ['type="image/gif"', 'GIF. 옛 움직이는 그림. 짧은 영상이나 WebP 로 바꿔요', '.gif']],
    see: ['idea-responsive-images', 'picture', 'source', 'img', 'svg', 'idea-media-formats'],
    kw: '이미지 포맷 이미지 형식 확장자 jpg jpeg png webp avif svg gif jxl 움짤 투명배경 이미지 용량 줄이기 벡터 비트맵 래스터 손실 압축 무손실',
    mdn: 'Web/Media/Formats/Image_types',
  },
  {
    id: 'idea-media-formats', name: '영상 · 소리 파일 꼴', ko: '재생되는 꼴 고르기', cat: 'idea', lv: 3, kind: 'idea',
    easy: '영상과 소리는 파일 꼴(컨테이너)과 그 안의 압축 방식(코덱)이 둘 다 맞아야 재생돼요. 영상은 MP4(H.264), 소리는 MP3 나 AAC 가 거의 어디서나 재생돼요.',
    pro: '.mp4, .webm 같은 확장자는 상자의 이름이고, 그 안의 영상과 소리는 코덱으로 따로 압축돼 있어요. 같은 MP4 라도 H.264 는 어디서나, H.265(HEVC)는 기기와 브라우저에 따라 재생돼요. VP9 나 AV1 같은 새 코덱은 더 작지만, 사파리는 AV1 을 풀어 주는 부품이 있는 기기에서만 재생해요. 그래서 source 의 type 에 codecs 까지 적은 새 꼴을 앞에, MP4(H.264 와 AAC)를 맨 뒤에 둬요. JS 의 canPlayType() 은 probably, maybe, 빈 글자 가운데 하나로 답하는데, codecs 를 빼고 물으면 대개 maybe 라고 해요.',
    tips: ['video 와 audio 안에 적은 글은 그 태그를 모르는 옛 브라우저에서만 보여요. 꼴을 못 읽을 때는 보이지 않아요.', 'MP4 는 인코딩할 때 목차(moov)를 앞에 두는 faststart 를 켜면 다 받기 전에 재생을 시작해요.', 'WAV 는 압축하지 않아서 커요. 짧은 효과음이 아니면 MP3 나 AAC 로 바꿔 올려요.'],
    code: `<audio controls>
  <source src="beep.ogg" type='audio/ogg; codecs="opus"'>
  <source src="beep.wav" type="audio/wav">
</audio>
<p>이 브라우저가 canPlayType() 으로 답한 값이에요.</p>
<ul id="list"></ul>
<script>
  const types = [
    'video/mp4; codecs="avc1.42E01E, mp4a.40.2"',
    'video/webm; codecs="vp9, opus"',
    'audio/ogg; codecs="opus"',
    'video/x-msvideo',
  ];
  const video = document.createElement('video');
  for (const type of types) {
    const item = document.createElement('li');
    item.textContent = \`\${type}: \${video.canPlayType(type) || '빈 글자'}\`;
    document.querySelector('#list').append(item);
  }
</script>`,
    attrs: [['type="video/mp4"', 'MP4. H.264 와 AAC 로 담으면 거의 어디서나 재생돼요', '.mp4'], ['type="video/webm"', 'WebM. VP9, AV1 같은 새 코덱으로 더 작아요', '.webm'], ['type="audio/mpeg"', 'MP3. 어디서나 재생되는 소리 꼴', '.mp3'], ['type="audio/mp4"', 'AAC. 같은 음질이면 MP3 보다 대개 작아요', '.m4a'], ['type="audio/ogg"', 'Ogg. Opus 나 Vorbis 소리를 담아요', '.ogg · .opus'], ['type="audio/wav"', 'WAV. 압축하지 않아서 커요', '.wav']],
    see: ['video', 'audio', 'source', 'track', 'idea-image-formats', 'js:media-element'],
    kw: '동영상 포맷 비디오 형식 오디오 형식 코덱 codec 컨테이너 container mp4 webm ogg mp3 aac m4a opus wav flac h264 h.264 h265 hevc av1 vp9 canPlayType 재생 안 됨 지원 형식',
    mdn: 'Web/Media/Formats/Containers',
  },
  {
    id: 'idea-link-safety', name: '링크 안전', ko: '안전하게 링크 걸기', cat: 'idea', lv: 3, kind: 'idea',
    easy: '새 탭으로 여는 링크와, 남이 적은 주소를 담는 링크는 조금 더 조심해요. 열린 페이지가 내 페이지를 건드리거나, 누르는 순간 나쁜 스크립트가 돌 수 있어요.',
    pro: 'target="_blank" 로 연 페이지는 예전에 window.opener 로 원래 탭을 가짜 로그인 페이지로 몰래 바꿀 수 있었어요(탭 내빙). 지금은 크롬 88, 파이어폭스 79, 사파리 12.1 부터 _blank 링크에 rel="noopener" 가 저절로 붙어서 막혀요. noreferrer 는 여기에 더해 어디서 왔는지도 숨겨요. JS 의 window.open() 은 저절로 막지 않으니 세 번째 인자에 \'noopener\' 를 적어요. 사용자가 적은 주소를 href 에 넣을 때는 javascript: 주소가 누르는 순간 돌지 않게 http: 와 https: 만 받아요.',
    tips: ['주소를 글자로 앞부분만 비교하면 대문자나 앞쪽 빈칸으로 빠져나가요. new URL() 로 풀어서 protocol 을 봐요.', '사용자가 올린 링크에는 rel="ugc nofollow" 를 붙여, 검색 엔진에 내가 보증하는 링크가 아니라고 알려요.', '서버가 Cross-Origin-Opener-Policy: same-origin 머리말을 보내면 다른 사이트 창과의 opener 연결을 모두 끊어요.'],
    code: `<!-- _blank 링크에는 이제 noopener 가 저절로 붙어요 -->
<a href="https://example.com/jeju" target="_blank">제주 날씨 (새 탭)</a>
<!-- 어디서 왔는지(Referer)도 숨기려면 noreferrer 를 적어요 -->
<a href="https://example.com/busan" target="_blank" rel="noreferrer">
  부산 날씨 (새 탭)
</a>
<p>사용자가 적은 주소는 http: 와 https: 만 링크로 넣어요.</p>
<ul id="list"></ul>
<script>
  const urls = ['https://example.com', 'JavaScript:alert(1)', '/busan'];
  for (const url of urls) {
    const { protocol } = new URL(url, document.baseURI);
    const ok = protocol === 'http:' || protocol === 'https:';
    const item = document.createElement('li');
    item.textContent = \`\${url}: \${ok ? '넣어요' : '막아요'}\`;
    document.querySelector('#list').append(item);
  }
</script>`,
    css: `a { display: block; }`,
    see: ['attr-target', 'attr-rel', 'attr-referrerpolicy', 'a', 'js:window-open', 'idea-iframe-safety', 'rel-noopener', 'rel-noreferrer'],
    kw: '탭내빙 탭 내빙 tabnabbing reverse tabnabbing noopener noreferrer window.opener target="_blank" 새 창 보안 링크 보안 javascript: 링크 XSS 사용자 입력 주소 ugc nofollow 외부 링크 COOP',
    mdn: 'Web/HTML/Attributes/rel/noopener',
  },
  {
    id: 'idea-iframe-safety', name: 'iframe 안전', ko: '페이지 속 창 지키기', cat: 'idea', lv: 3, kind: 'idea',
    easy: 'iframe 은 두 쪽을 다 지켜야 해요. 내가 남의 페이지를 넣을 때는 그 페이지가 할 수 있는 일을 줄이고, 남이 내 페이지를 몰래 넣어 속이지 못하게 막아요.',
    pro: '남의 내용을 넣을 때는 sandbox 로 할 일을 막고 꼭 필요한 allow- 값만 풀어요. allow 로 넘기는 카메라 같은 기능도 필요한 것만 적어요. 남이 내 페이지를 넣는 것은 서버가 보내는 Content-Security-Policy 의 frame-ancestors 로 막고, 옛 브라우저를 위해 X-Frame-Options 도 함께 보내요. 둘 다 meta 로 적으면 무시돼요. 막지 않으면 내 페이지를 투명하게 덮어 놓고 단추를 몰래 누르게 하는 클릭재킹을 당할 수 있어요. 창끼리는 postMessage 로 말을 주고받고, 받는 쪽은 event.origin 이나 event.source 로 보낸 곳을 꼭 확인해요.',
    tips: ['보내는 쪽은 \'*\' 대신 받을 곳의 출처를 적어요. 예시의 실행 창은 출처가 없는(null) 창이라서 \'*\' 를 썼어요.', 'CSP 의 frame-src 로 내 페이지에 띄울 수 있는 출처를 정해 두면, 몰래 끼워 넣은 iframe 도 막혀요.', '남의 페이지가 iframe 에 빈 창이나 오류 그림으로 뜨면 그 사이트가 frame-ancestors 나 X-Frame-Options 로 막아 둔 거예요. 콘솔에 까닭이 찍혀요.'],
    code: `<iframe id="box" title="손님이 쓴 날씨 메모" sandbox="allow-scripts"
  srcdoc="<p>제주는 비가 와요.</p>
  <script>parent.postMessage('우산 챙겨요', '*')</script>"></iframe>
<p id="out">아직 받은 말이 없어요.</p>
<script>
  const box = document.querySelector('#box');
  window.addEventListener('message', (event) => {
    // 내가 띄운 창에서 온 말만 받아요
    if (event.source !== box.contentWindow) return;
    document.querySelector('#out').textContent = \`받은 말: \${event.data}\`;
  });
</script>
<p>남이 내 페이지를 iframe 에 넣지 못하게 서버가 보내는 머리말이에요.</p>
<pre>Content-Security-Policy: frame-ancestors 'self'
X-Frame-Options: SAMEORIGIN</pre>`,
    css: `iframe {
  width: 240px;
  height: 60px;
  border: 1px solid #3451c6;
}`,
    see: ['iframe', 'attr-sandbox', 'attr-allow', 'attr-srcdoc', 'attr-http-equiv', 'js:post-message'],
    kw: 'iframe 보안 아이프레임 보안 클릭재킹 clickjacking UI redressing frame-ancestors X-Frame-Options SAMEORIGIN DENY iframe 막기 임베드 막기 postMessage origin 확인 frame-src CSP',
    mdn: 'Web/Security/Attacks/Clickjacking',
  },
  {
    id: 'idea-i18n', name: '국제화 (i18n)', ko: '여러 나라 말 지원', cat: 'idea', lv: 3, kind: 'idea',
    easy: '여러 나라 사람이 쓸 수 있게 페이지를 짜 두는 일이에요. 말은 lang 으로, 글 방향은 dir 로 알리고, 날짜와 숫자는 그 지역의 꼴에 맞춰 적어요.',
    pro: 'lang 은 화면 낭독기의 발음, 글꼴 고르기, 낱말 나누기(hyphens)에 쓰여요. 아랍어나 히브리어처럼 오른쪽에서 왼쪽으로 쓰는 말은 html 에 dir="rtl" 을 적고, CSS 는 margin-left 대신 margin-inline-start 같은 논리 속성으로 짜 두면 방향이 바뀌어도 그대로 맞아요. 사용자가 쓴 이름처럼 방향을 모르는 글은 dir="auto" 나 bdi 로 감싸요. 날짜, 숫자, 돈은 JS 의 Intl 이나 toLocaleString() 으로 적어요. 번역할 문장은 낱말을 이어 붙이지 말고 문장째 번역해요. 말마다 낱말 차례가 달라요.',
    tips: ['말 고르기 메뉴에 나라 국기를 쓰지 않아요. 한 말을 여러 나라가 쓰고, 한 나라도 여러 말을 써요.', '독일어처럼 같은 뜻이 더 길어지는 말이 많아요. 단추와 메뉴는 글이 길어져도 넘치지 않게 넉넉히 둬요.', '같은 내용의 다른 말 페이지는 link rel="alternate" 와 hreflang 으로 서로 이어 검색 엔진에 알려요.'],
    code: `<p>같은 날짜와 값을 말과 지역에 맞게 적어요.</p>
<ul id="list"></ul>
<script>
  const day = new Date(2026, 11, 20);
  const won = { style: 'currency', currency: 'KRW' };
  for (const lang of ['ko-KR', 'en-US', 'de-DE', 'ar-EG']) {
    const item = document.createElement('li');
    const date = day.toLocaleDateString(lang, { dateStyle: 'long' });
    const price = (12000).toLocaleString(lang, won);
    item.lang = lang;
    item.dir = 'auto';
    item.textContent = \`\${date} · \${price}\`;
    document.querySelector('#list').append(item);
  }
</script>`,
    css: `/* 오른쪽에서 왼쪽으로 쓰는 줄은 글머리표가 오른쪽에 붙어요 */
ul { padding-inline: 24px; }`,
    see: ['attr-lang', 'attr-dir', 'bdi', 'attr-hreflang', 'attr-translate', 'js:intl-date-time-format', 'attr-dirname'],
    kw: '국제화 i18n 다국어 지역화 현지화 l10n localization internationalization 번역 로케일 locale 언어 설정 RTL 오른쪽에서 왼쪽 아랍어 히브리어 Intl 날짜 형식 통화 형식 논리 속성',
    mdn: 'Glossary/Internationalization',
  },
  {
    id: 'idea-special-links', name: 'mailto: · tel: · sms:', ko: '메일 · 전화 · 문자 링크', cat: 'idea', lv: 2, kind: 'idea',
    easy: '링크 주소를 mailto:, tel:, sms: 로 시작하면 누를 때 메일 앱, 전화, 문자 앱이 열려요. 휴대폰에서 바로 연락하게 할 때 써요.',
    pro: '주소의 앞머리(스킴)에 따라 브라우저가 아니라 기기의 다른 앱이 열려요. mailto: 뒤에는 받는 사람을 쉼표로 여럿 적고, ?subject= 와 &body=, &cc= 로 제목, 본문, 참조를 미리 채워요. tel: 은 전화를 걸고, 나라 번호부터 적은 +82-2-0000-0000 꼴이면 어느 나라에서 눌러도 맞아요. 붙임표(-)는 읽기 좋게 넣는 것이라 빼도 돼요. sms: 는 문자 앱을 여는데, body 를 받는 꼴은 기기마다 조금 달라요. 페이지에 적은 메일 주소는 스팸을 보내는 프로그램도 쉽게 모아 가요.',
    tips: ['띄어쓰기나 & 가 든 제목과 본문은 JS 의 encodeURIComponent() 로 바꿔 넣어요. 줄바꿈은 %0D%0A 예요.', '메일 앱이 없는 PC 에서는 눌러도 아무 일이 없을 수 있어요. 링크 글에 주소나 번호를 함께 보여 줘요.', '아이폰 사파리는 글 속의 전화번호를 저절로 링크로 바꿔요. 원하지 않으면 meta name="format-detection" content="telephone=no" 를 적어요.'],
    code: `<p>
  <a href="mailto:trip@example.com?subject=제주%20여행%20문의&body=날짜:%20">
    메일로 묻기 (trip@example.com)
  </a>
</p>
<p><a href="tel:+82-2-0000-0000">전화 걸기 (02-0000-0000)</a></p>
<p><a href="sms:+82-10-0000-0000?body=우산%20챙겨요">문자 보내기</a></p>
<p>JS 로 제목을 바꿔 넣은 주소예요.</p>
<p><code id="out"></code></p>
<script>
  const subject = encodeURIComponent('제주 & 부산 여행');
  const href = \`mailto:trip@example.com?subject=\${subject}\`;
  document.querySelector('#out').textContent = href;
</script>`,
    css: `#out { overflow-wrap: anywhere; }`,
    see: ['attr-href', 'a', 'input-tel', 'input-email', 'idea-url-path', 'idea-link-text'],
    kw: '메일 링크 mailto 메일 보내기 링크 이메일 링크 전화 링크 tel 전화 걸기 sms 문자 보내기 링크 제목 미리 채우기 subject body cc 전화번호 자동 링크 format-detection 스킴 scheme',
    mdn: 'Web/HTML/Reference/Elements/a#href',
  },
  {
    id: 'idea-fragment-links', name: '#id 링크', ko: '페이지 안 바로 가기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '링크 주소를 #id 로 적으면 같은 페이지에서 그 id 가 붙은 곳으로 바로 옮겨 가요. 긴 글의 차례나 ‘맨 위로’ 링크에 써요.',
    pro: '주소 끝의 # 뒤(조각)는 그 id 를 가진 요소로 페이지를 굴려요. 같은 페이지 안에서는 다시 불러오지 않고, 방문 기록에 한 칸이 생겨서 뒤로 가기로 돌아와요. 맞는 id 가 없으면 a 의 name 을 찾고, # 만 적거나 #top 이면 맨 위로 가요. 옮겨 간 요소는 CSS 의 :target 으로 꾸밀 수 있고, 다음 Tab 의 시작점도 그곳으로 옮겨요. 위에 붙은 머리 막대가 제목을 가리면 그 요소에 scroll-margin-top 을 줘요. JS 는 hashchange 이벤트와 location.hash 로 알아채요.',
    tips: ['id 는 대소문자를 가려요. #Jeju 와 #jeju 는 다른 곳이에요.', '#:~:text=비%20오는 처럼 적으면 id 가 없어도 그 글이 있는 곳으로 가서 칠해 줘요. 2024년부터 세 브라우저 모두 돼요.', 'scroll-behavior: smooth 로 미끄러지듯 옮길 때는 prefers-reduced-motion 이 no-preference 일 때만 켜요.'],
    code: `<nav>
  <a href="#seoul">서울</a>
  <a href="#busan">부산</a>
  <a href="#제주">제주</a>
</nav>
<div class="page">
  <h2 class="bar">여행 일기</h2>
  <section id="seoul"><h3>서울</h3><p>맑음, 18도</p></section>
  <section id="busan"><h3>부산</h3><p>흐림, 16도</p></section>
  <section id="제주"><h3>제주</h3><p>비, 15도</p></section>
</div>`,
    css: `.page {
  height: 150px;
  overflow: auto;
  border: 1px solid #3451c6;
}
.bar {
  position: sticky;
  top: 0;
  margin: 0;
  background: #dbe1ff;
}
section {
  min-height: 140px;
  scroll-margin-top: 44px;
}`,
    see: ['attr-href', 'attr-id', 'css:target', 'css:scroll-margin', 'js:event-hashchange', 'idea-skip-link', 'old-name-anchor', 'make-toc'],
    kw: '앵커 링크 anchor link 책갈피 링크 북마크 링크 페이지 내 이동 해시 hash 프래그먼트 fragment 목차 링크 맨 위로 가기 고정헤더가림 scroll-margin-top :target 텍스트 조각 text fragment',
    mdn: 'Web/URI/Reference/Fragment',
  },
] satisfies HtmlEntry[]

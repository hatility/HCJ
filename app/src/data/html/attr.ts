// 공통 속성: 어느 태그에나 쓸 수 있어요
import type { HtmlEntry } from '../../types'
import { PIC } from '../stage'

export default [
  {
    id: 'attr-id', name: 'id', ko: '하나뿐인 이름', cat: 'attr', lv: 1, kind: 'attr',
    easy: '어느 태그에나 붙이는, 문서에서 하나뿐인 이름이에요. 링크로 그 자리에 가거나, label 과 입력 칸을 잇거나, JS 로 그 요소를 찾을 때 써요.',
    pro: '값은 빈칸 없이 적고 문서 전체에서 하나뿐이어야 해요. 주소 끝에 #id 를 붙이면 그 요소로 바로 가요. label 의 for, aria-labelledby 같은 속성도 id 로 요소를 가리켜요. 같은 id 가 둘이면 getElementById 와 #id 링크는 먼저 나오는 것만 찾아요. id 가 있는 요소는 window 의 같은 이름 변수로도 잡히지만, 여기에 기대지 않아요.',
    tips: ['같은 id 를 두 번 쓰지 않아요. 여러 요소에 붙일 이름은 class 로 붙여요.', 'id 로 꾸미면 우선순위가 높아서 나중에 덮어쓰기 어려워요. 꾸밈은 class 로 해요.', '숫자로 시작하는 id 는 CSS 에서 #1 처럼 바로 고를 수 없어요.'],
    code: `<a href="#jeju">제주로 가기</a>
<h2 id="seoul">서울</h2>
<p>맑음, 18도예요.</p>
<h2 id="jeju">제주</h2>
<p>비, 15도예요.</p>
<p>
  <label for="nick">별명</label>
  <input id="nick" name="nick">
</p>`,
    css: `#jeju { color: #3451c6; }`,
    attrs: [['이름', '빈칸 없이, 문서에서 하나만 쓰는 이름', 'jeju']],
    see: ['attr-class', 'attr-href', 'attr-for', 'css:sel-id', 'css:target', 'js:get-element-by-id', 'vs-id-class'],
    kw: '아이디 고유 이름 식별자 앵커 책갈피 해시',
    mdn: 'Web/HTML/Global_attributes/id',
  },
  {
    id: 'attr-class', name: 'class', ko: '묶음 이름', cat: 'attr', lv: 1, kind: 'attr',
    easy: '요소에 붙이는 이름표예요. 같은 이름을 여러 요소에 붙일 수 있어서, CSS 와 JS 가 그 이름으로 한꺼번에 골라요.',
    pro: '띄어쓰기로 여러 개를 적을 수 있고 차례는 상관없어요. CSS 에서는 .이름, JS 에서는 classList 로 다뤄요. 대소문자를 구별해요.',
    tips: ['이름은 생김새(red) 말고 하는 일(warning)로 지어요.', '숫자로 시작하는 이름은 CSS 에서 고르기 번거로워요.'],
    code: `<p class="note">그냥 알림이에요.</p>
<p class="note warning">조심하라는 알림이에요.</p>`,
    css: `.note {
  padding: 8px 12px;
  background: #eef0ff;
}
.warning { background: #ffe7c2; }`,
    see: ['attr-id', 'attr-style', 'css:sel-class', 'js:class-list'],
    kw: '클래스 이름표 스타일 묶기',
    mdn: 'Web/HTML/Global_attributes/class',
  },
  {
    id: 'attr-style', name: 'style', ko: '태그 안에 쓰는 CSS', cat: 'attr', lv: 2, kind: 'attr',
    easy: '어느 태그에나 붙여서 CSS 선언을 바로 적어요. 그 요소 하나에만 꾸밈이 들어가요.',
    pro: 'style 에 적은 선언은 스타일시트의 어떤 선택자보다 우선해요. 이것을 이기려면 스타일시트에서 !important 를 써야 해요. 선택자, :hover, @media 는 적을 수 없어요. 같은 꾸밈을 곳곳에 되풀이하게 되니 보통은 class 로 꾸미고, JS 가 그때그때 값을 바꿀 때 주로 써요. 보안 정책(CSP)이 인라인 스타일을 막으면 적용되지 않아요.',
    tips: ['같은 꾸밈을 여러 곳에 쓰면 class 로 묶어요. 고칠 때 한 곳만 고치면 돼요.', ':hover 나 @media 는 style 에 적을 수 없어요. CSS 파일이나 style 태그에 적어요.', 'JS 에서 el.style 로 바꾼 값도 이 style 속성에 들어가요.'],
    code: `<p>꾸미지 않은 문단이에요.</p>
<p style="color: #b3400a; font-weight: bold;">style 로 글자를 꾸민 문단이에요.</p>
<p style="background: #dbe1ff; padding: 8px;">이 문단에만 배경과 여백이 생겨요.</p>`,
    attrs: [['CSS 선언', '속성과 값을 쌍점(:)으로 잇고, 세미콜론(;)으로 나눠 여러 개를 적어요', 'color: red; padding: 8px']],
    see: ['attr-class', 'style', 'css:idea-ways', 'css:idea-specificity', 'css:idea-important', 'js:style'],
    kw: '인라인 스타일 인라인 CSS 직접 꾸미기 스타일 속성',
    mdn: 'Web/HTML/Global_attributes/style',
  },
  {
    id: 'attr-title', name: 'title', ko: '풍선 도움말', cat: 'attr', lv: 2, kind: 'attr',
    easy: '어느 태그에나 붙이는 덧붙임 설명이에요. 마우스를 올리고 잠깐 기다리면 작은 풍선 글로 떠요.',
    pro: '풍선의 생김새와 뜨는 때는 브라우저가 정해서 바꿀 수 없어요. 터치 화면과 키보드로는 볼 방법이 없으니 꼭 알아야 할 정보를 title 에만 두지 않아요. 화면 낭독기는 이름이 없는 요소에서 title 을 대신 읽기도 하지만 믿을 만하지 않아요. title 은 안쪽 요소에 물려 가서, 안쪽에 title="" 를 적으면 끌 수 있어요. abbr 에서는 줄임말의 원래 말을, iframe 에서는 담은 내용의 이름을 적어요.',
    tips: ['title 태그와는 다른 것이에요. title 태그는 탭에 보이는 문서의 제목이에요.', '휴대폰에서는 거의 볼 수 없으니 중요한 안내는 화면에 글로 적어요.', 'iframe 에는 title 로 무엇을 담았는지 적어요. 화면 낭독기가 그 이름을 읽어요.'],
    code: `<p><abbr title="HyperText Markup Language">HTML</abbr> 로 만든 페이지예요.</p>
<button type="button" title="준비물 목록에 더해요">더하기</button>
<p title="제주는 내일 비가 와요.">이 문단에 마우스를 올려 보세요.</p>`,
    attrs: [['설명 글', '마우스를 올리면 뜨는 글', '준비물 목록에 더해요'], ['""', '바깥 요소에서 물려받은 title 을 꺼요']],
    see: ['title', 'abbr', 'iframe', 'attr-aria', 'attr-alt', 'idea-a11y'],
    kw: '툴팁 tooltip 마우스 오버 호버 설명 말풍선',
    mdn: 'Web/HTML/Global_attributes/title',
  },
  {
    id: 'attr-lang', name: 'lang', ko: '글의 언어', cat: 'attr', lv: 2, kind: 'attr',
    easy: '어느 태그에나 붙여서 그 글이 어느 나라 말인지 알려요. 보통 html 태그에 lang="ko" 를 적고, 다른 말로 쓴 부분에만 따로 적어요.',
    pro: '화면 낭독기는 lang 을 보고 그 언어의 발음으로 읽어요. 브라우저는 이 값으로 글꼴을 고르고, hyphens: auto 의 줄 끝 하이픈 넣기와 q 태그의 따옴표 모양도 정해요. 자동 번역 기능도 원래 언어를 알아낼 때 이 값을 참고해요. 값은 BCP 47 언어 태그로 ko, en, en-US, ja 처럼 적어요. 안 적은 요소는 가장 가까운 조상의 lang 을 물려받아요.',
    tips: ['lang="kr" 은 한국어가 아니에요. 한국어는 ko 예요.', 'html 태그에 lang 을 빠뜨리면 화면 낭독기가 한국어를 다른 말의 발음으로 읽기도 해요.', '글 가운데 다른 나라 말이 섞이면 그 부분만 span 으로 감싸 lang 을 적어요.'],
    code: `<p lang="ko">오늘의 날씨는 <q>맑음</q> 이에요.</p>
<p lang="en">Today’s weather is <q>sunny</q>.</p>
<p lang="de">Heute ist es <q>sonnig</q>.</p>
<p lang="fr">Aujourd’hui, il fait <q>beau</q>.</p>
<p lang="ja">今日の天気は<q>晴れ</q>です。</p>`,
    attrs: [['ko', '한국어'], ['en', '영어'], ['en-US', '미국 영어 (언어 뒤에 지역)'], ['ja', '일본어'], ['zh-Hans', '간체자로 쓴 중국어'], ['""', '어느 언어인지 모른다는 뜻이에요']],
    see: ['html', 'attr-dir', 'attr-translate', 'q', 'css:lang', 'css:hyphens', 'idea-i18n', 'meta-og-locale'],
    kw: '언어 설정 한국어 영어 다국어 발음 언어 코드 ko en',
    mdn: 'Web/HTML/Global_attributes/lang',
  },
  {
    id: 'attr-dir', name: 'dir', ko: '글 쓰는 방향', cat: 'attr', lv: 3, kind: 'attr',
    easy: '어느 태그에나 붙여서 글을 왼쪽에서 오른쪽으로 쓸지, 오른쪽에서 왼쪽으로 쓸지 정해요. 아랍어와 히브리어처럼 오른쪽에서 시작하는 말에 써요.',
    pro: '값은 ltr, rtl, auto 예요. auto 는 글에서 방향이 뚜렷한 첫 글자를 보고 정해서, 사용자가 적은 글처럼 어느 말일지 모를 때 써요. 방향은 안쪽 요소에 물려 가고, 글의 정렬과 목록의 점, 표의 칸 차례, flex 의 흐름까지 뒤집혀요. CSS 의 direction 보다 dir 을 권해요. 방향은 글의 뜻에 딸린 정보라서 CSS 가 없어도 남아야 하기 때문이에요.',
    tips: ['아랍어나 히브리어로 쓴 페이지는 html 태그에 dir="rtl" 을 적어요.', '사용자가 적은 이름을 보여 줄 때는 dir="auto" 나 bdi 로 감싸요. 섞인 글의 차례가 꼬이지 않아요.', 'margin-left 대신 margin-inline-start 같은 논리 속성을 쓰면 rtl 에서도 알맞게 뒤집혀요.'],
    code: `<ul dir="ltr">
  <li>서울</li>
  <li>부산</li>
</ul>
<ul dir="rtl">
  <li>서울</li>
  <li>부산</li>
</ul>
<p dir="auto" lang="he">שלום</p>`,
    attrs: [['ltr', '왼쪽에서 오른쪽으로 (아무 데도 안 적으면 이 방향)'], ['rtl', '오른쪽에서 왼쪽으로'], ['auto', '방향이 뚜렷한 첫 글자를 보고 브라우저가 정해요']],
    see: ['attr-lang', 'bdi', 'bdo', 'css:direction', 'css:idea-logical', 'css:writing-mode', 'idea-i18n'],
    kw: '방향 글 방향 오른쪽부터 아랍어 히브리어 양방향 bidi rtl ltr',
    mdn: 'Web/HTML/Global_attributes/dir',
  },
  {
    id: 'attr-hidden', name: 'hidden', ko: '요소 숨기기', cat: 'attr', lv: 2, kind: 'attr',
    easy: '어느 태그에나 붙여서 그 요소를 화면에서 숨겨요. 지금은 필요 없지만 나중에 JS 로 보여 줄 것에 붙여 둬요.',
    pro: '브라우저의 기본 CSS 가 [hidden] 에 display: none 을 줘서, 자리도 차지하지 않고 화면 낭독기도 읽지 않아요. 그래서 CSS 에서 display 를 따로 주면 숨겨지지 않아요. hidden="until-found" 는 숨기되, 페이지 안 찾기(Ctrl+F)나 #id 링크로 찾아가면 저절로 열려요. 이때는 content-visibility: hidden 으로 숨겨서 찾기가 안의 글을 읽을 수 있어요. JS 에서는 el.hidden = true 로 켜고 꺼요.',
    tips: ['CSS 에서 display 를 주면 hidden 이 풀려요. [hidden]:not([hidden="until-found"]) { display: none !important; } 를 넣어 두면 막을 수 있어요.', 'hidden 은 화면 낭독기에서도 숨겨요. 눈에만 감추려면 CSS 로 따로 숨겨요.', 'hidden="false" 라고 적어도 숨겨져요. 보이게 하려면 속성을 지워요.'],
    code: `<p>hidden 이 없어요.</p>
<ul>
  <li>우산</li>
  <li>충전기</li>
</ul>
<p>충전기에 hidden 이 있어요.</p>
<ul>
  <li>우산</li>
  <li hidden>충전기</li>
</ul>`,
    attrs: [['hidden', '값 없이 이름만 적어요. 있으면 숨겨요'], ['until-found', '숨기되, 찾기나 #id 링크로 찾아가면 열려요']],
    see: ['attr-inert', 'details', 'css:display', 'css:visibility', 'js:element-hidden', 'idea-a11y', 'vs-hidden', 'hidden-until-found'],
    kw: '숨기기 감추기 안 보이게 display none 보이기 토글 until-found',
    mdn: 'Web/HTML/Global_attributes/hidden',
  },
  {
    id: 'attr-tabindex', name: 'tabindex', ko: '키보드 초점 차례', cat: 'attr', lv: 2, kind: 'attr',
    easy: '어느 태그에나 붙여서 Tab 키로 초점이 들를지, 몇 번째로 들를지 정해요. 초점은 키보드로 지금 고른 자리예요.',
    pro: '0 은 원래 초점을 받지 않는 요소도 문서 차례대로 Tab 키가 들르게 해요. -1 은 Tab 키로는 가지 않지만 JS 의 focus() 나 마우스로는 초점을 받아요. 대화 상자나 오류 안내로 초점을 옮길 때 써요. 1 이상의 양수는 그 숫자 차례로 먼저 들르고 나머지는 그 뒤에 들러서 차례가 꼬여요. 그래서 양수는 쓰지 않아요.',
    tips: ['양수(1, 2, 3)는 쓰지 않아요. 페이지 전체의 Tab 차례가 꼬여요.', 'div 에 tabindex="0" 을 붙여도 단추가 되지는 않아요. Enter 와 Space 로 눌리게 하려면 button 을 써요.', 'button, input, href 가 있는 a 는 tabindex 없이도 초점을 받아요. 다만 맥 사파리는 처음 설정에서 Tab 키가 단추와 링크를 건너뛰니 Option 키와 함께 눌러 확인해요.'],
    code: `<p>Tab 키를 눌러 보세요.</p>
<button type="button">단추는 원래 초점을 받아요</button>
<div tabindex="0">tabindex="0" 이라서 Tab 키가 들러요</div>
<div>tabindex 가 없는 div 는 건너뛰어요</div>
<div tabindex="-1" id="later">-1 이라서 Tab 키로는 가지 않아요</div>
<button type="button" onclick="document.getElementById('later').focus()">
  -1 인 곳에 초점 주기
</button>`,
    css: `div {
  margin: 6px 0;
  padding: 6px 10px;
  background: #eef0ff;
}
:focus { outline: 3px solid #b3400a; }`,
    attrs: [['0', '문서 차례대로 Tab 키가 들러요'], ['-1', 'Tab 키로는 가지 않고, JS 의 focus() 로 초점을 받아요'], ['1 이상', '그 숫자 차례로 먼저 들러요. 쓰지 않아요']],
    see: ['attr-autofocus', 'attr-inert', 'button', 'idea-a11y', 'js:focus', 'css:focus-visible', 'idea-focus-order'],
    kw: '탭 순서 포커스 키보드 이동 순서 접근성 tab order',
    mdn: 'Web/HTML/Global_attributes/tabindex',
  },
  {
    id: 'attr-data', name: 'data-*', ko: '직접 붙이는 자료', cat: 'attr', lv: 2, kind: 'attr',
    easy: '어느 태그에나 data- 로 시작하는 이름을 지어 붙여서, JS 와 CSS 가 쓸 값을 담아 둬요. 화면에는 보이지 않아요.',
    pro: 'data- 뒤의 이름은 소문자, 숫자, 하이픈으로 지어요. JS 에서는 el.dataset 으로 읽고 써요. data-feels-like 는 dataset.feelsLike 처럼 하이픈 뒤 글자가 대문자로 바뀌어요. 값은 늘 문자열이에요. CSS 에서는 [data-state="on"] 같은 속성 선택자로 골라요. content: attr(data-temp) 로 값을 화면에 꺼낼 수도 있어요. 화면 낭독기는 이 속성을 읽지 않아요.',
    tips: ['data- 뒤에 대문자를 쓰지 않아요. HTML 은 속성 이름을 소문자로 바꿔 읽어서 dataset 의 이름이 달라져요.', '숫자를 넣어도 꺼내면 문자열이에요. 셈하기 전에 Number() 로 바꿔요.', '꼭 보여야 할 정보는 data- 에 숨기지 말고 태그 안에 글로 적어요.'],
    code: `<button type="button" data-state="on">서울 날씨 알림</button>
<button type="button" data-state="off">부산 날씨 알림</button>
<p data-temp="18">서울</p>
<p data-temp="21">부산</p>
<script>
  for (const btn of document.querySelectorAll('[data-state]')) {
    btn.addEventListener('click', () => {
      btn.dataset.state = btn.dataset.state === 'on' ? 'off' : 'on';
    });
  }
</script>`,
    css: `[data-state="on"] {
  background: #3451c6;
  color: #fff;
}
[data-state="off"] {
  background: #eee;
  color: #5b6270;
}
[data-temp]::after {
  content: " " attr(data-temp) "도";
  color: #b3400a;
}`,
    attrs: [['data-이름="값"', '이름은 data- 뒤에 소문자와 하이픈으로 지어요', 'data-temp="18"'], ['el.dataset.이름', 'JS 에서 읽고 써요. 하이픈 뒤 글자는 대문자로 바뀌어요', 'el.dataset.feelsLike'], ['[data-이름="값"]', 'CSS 에서 그 값을 가진 요소를 골라요', '[data-state="on"]']],
    see: ['attr-class', 'attr-id', 'js:dataset', 'js:get-attribute', 'css:sel-attr-value', 'css:fn-attr'],
    kw: '데이터 속성 사용자 정의 속성 커스텀 속성 dataset 값 담기 data attribute',
    mdn: 'Web/HTML/Global_attributes/data-*',
  },
  {
    id: 'attr-aria', name: 'aria-*', ko: '화면 낭독기용 정보', cat: 'attr', lv: 2, kind: 'attr',
    easy: '화면 낭독기 같은 보조 기술에 요소의 이름과 상태를 알려요. 생김새와 동작은 바꾸지 않아요.',
    pro: 'ARIA 의 첫째 규칙은 알맞은 HTML 태그가 있으면 그것을 먼저 쓰는 거예요. 잘못 쓴 ARIA 는 안 쓴 것보다 해로워요. aria-label 은 보이는 글이 없는 요소에 이름을 붙여요. 다만 div, span, p 처럼 역할이 없는 태그에는 이름을 붙이지 않아요. aria-hidden="true" 는 낭독기에서 숨겨요. aria-expanded 는 펼침 단추가 열렸는지, aria-live 는 바뀐 내용을 바로 읽어 줄지 알려요. 상태가 바뀌면 JS 로 값도 함께 바꿔야 해요.',
    tips: ['초점을 받는 요소에 aria-hidden="true" 를 붙이지 않아요. 키보드로는 가는데 낭독기는 아무것도 읽지 않아요.', 'aria-label 은 보이는 글을 덮어써요. 화면에 보이는 이름과 다르게 짓지 않아요.', 'aria-live 영역은 처음부터 문서에 두고 내용만 바꿔요. 새로 만들면서 글을 넣으면 안 읽히기도 해요.'],
    code: `<button type="button" aria-label="닫기">×</button>
<p><span aria-hidden="true">★★★☆☆</span> 여행 만족도 5점 가운데 3점</p>
<button type="button" aria-expanded="false" aria-controls="items">
  준비물 펼치기
</button>
<ul id="items" hidden>
  <li>우산</li>
  <li>충전기</li>
</ul>
<script>
  const btn = document.querySelector('[aria-controls="items"]');
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    document.getElementById('items').hidden = open;
  });
</script>`,
    css: `[aria-expanded="true"] {
  background: #3451c6;
  color: #fff;
}`,
    attrs: [['aria-label', '보이는 글이 없을 때 붙이는 이름', '닫기'], ['aria-labelledby', '다른 요소의 글을 이름으로 써요. 그 요소의 id 를 적어요'], ['aria-describedby', '덧붙일 설명이 있는 요소의 id'], ['aria-hidden', 'true 면 화면 낭독기에서 숨겨요', 'true'], ['aria-expanded', '펼침 단추가 열렸는지', 'true · false'], ['aria-live', '바뀐 내용을 읽어 줄지', 'polite · assertive'], ['aria-current', '여러 개 가운데 지금 것', 'page']],
    see: ['attr-role', 'idea-a11y', 'attr-alt', 'attr-hidden', 'button', 'details'],
    kw: '아리아 접근성 웹 접근성 스크린 리더 보조 기술 a11y aria-label',
    mdn: 'Web/Accessibility/ARIA/Attributes',
  },
  {
    id: 'attr-role', name: 'role', ko: '요소의 역할', cat: 'attr', lv: 3, kind: 'attr',
    easy: '어느 태그에나 붙여서 그 요소가 무슨 일을 하는지 화면 낭독기에 알려요. 생김새와 동작은 바뀌지 않아요.',
    pro: 'button, nav, ul 같은 태그는 저마다 역할을 이미 가지고 있고, role 은 그 역할을 덮어써요. 그래서 nav 에 role="navigation" 처럼 같은 역할을 다시 적는 것은 쓸모없어요. 다른 역할로 덮으면 원래의 뜻을 잃어요. role="button" 을 단 div 는 낭독기에만 단추로 들리고 키보드로는 눌리지 않아요. 초점과 Enter, Space 키를 JS 로 맞춰야 해요. 그러니 먼저 알맞은 태그를 써요.',
    tips: ['role="button" 을 붙인 div 는 Tab 키가 들르지 않아요. 맥 사파리는 처음 설정에서 진짜 단추도 건너뛰니 Option 키와 함께 눌러 견줘요.', 'role="none" 은 태그의 뜻을 지워요. 꾸밈으로만 쓴 표처럼 드문 곳에만 써요.', '탭처럼 알맞은 태그가 없는 부품에는 tablist, tab, tabpanel 같은 역할을 붙여요.'],
    code: `<p>Tab 키를 눌러 보세요. role 만 붙인 div 에는 초점이 가지 않아요.</p>
<button type="button">진짜 단추</button>
<div role="button">role 만 붙인 div</div>
<p role="alert">내일은 비가 와요. 우산을 챙겨요.</p>`,
    css: `[role="button"] {
  display: inline-block;
  padding: 1px 8px;
  border: 1px solid #767676;
  border-radius: 4px;
  background: #efefef;
}`,
    attrs: [['button', '단추'], ['tab · tablist · tabpanel', '탭 부품의 탭, 탭 줄, 탭 내용'], ['dialog', '대화 상자'], ['alert', '바로 읽어 주는 급한 알림'], ['status', '하던 말을 마치고 읽어 주는 알림'], ['none', '태그의 뜻을 지워요 (presentation 과 같아요)']],
    see: ['attr-aria', 'idea-a11y', 'idea-semantic', 'button', 'nav', 'dialog', 'role-button'],
    kw: '롤 역할 접근성 ARIA 랜드마크 스크린 리더 시맨틱',
    mdn: 'Web/Accessibility/ARIA/Roles',
  },
  {
    id: 'attr-contenteditable', name: 'contenteditable', ko: '바로 고쳐 쓰기', cat: 'attr', lv: 3, kind: 'attr',
    easy: '어느 태그에나 붙여서 사용자가 화면에서 바로 그 글을 고쳐 쓸 수 있게 해요. 메모장이나 글쓰기 편집기를 만들 때 써요.',
    pro: '값은 true, false, plaintext-only 이고 값 없이 적어도 true 예요. 안쪽 요소도 함께 고칠 수 있게 되고, 안에서 false 로 일부를 막을 수 있어요. plaintext-only 는 굵게 같은 꾸밈 없이 글자만 받아요. 고친 내용은 폼과 함께 보내지지 않아서 JS 로 textContent 나 innerHTML 을 읽어 보내요. 고칠 때마다 input 이벤트가 일어나요.',
    tips: ['사용자가 고친 HTML 을 그대로 저장해 남에게 보여 주면 위험한 코드가 섞일 수 있어요. 서버에서 걸러요.', '고칠 수 있는 곳이라는 것을 테두리 같은 꾸밈으로 알려 줘요.', '폼으로 여러 줄 글을 받을 때는 textarea 가 더 쉬워요.'],
    code: `<p>보통 문단은 고칠 수 없어요.</p>
<p contenteditable="true">이 문단은 눌러서 고쳐 쓸 수 있어요.</p>
<p contenteditable="plaintext-only">여기는 꾸밈 없이 글자만 받아요.</p>`,
    css: `[contenteditable] {
  padding: 6px 10px;
  border: 1px dashed #3451c6;
}`,
    attrs: [['true', '고쳐 쓸 수 있어요. 값 없이 적어도 같아요'], ['false', '고칠 수 없어요. 고칠 수 있는 곳 안에서 일부를 막을 때 써요'], ['plaintext-only', '꾸밈 없이 글자만 고쳐요']],
    see: ['textarea', 'attr-spellcheck', 'attr-enterkeyhint', 'js:inner-html', 'js:event-input', 'css:read-only', 'js:design-mode', 'role-textbox'],
    kw: '편집 가능 에디터 편집기 위지윅 WYSIWYG 수정 가능 글 수정',
    mdn: 'Web/HTML/Global_attributes/contenteditable',
  },
  {
    id: 'attr-draggable', name: 'draggable', ko: '끌어 옮기기', cat: 'attr', lv: 3, kind: 'attr',
    easy: '어느 태그에나 붙여서 마우스로 그 요소를 끌 수 있게 해요. 어디에 놓을지와 놓았을 때 할 일은 JS 의 끌어 놓기 이벤트로 정해요.',
    pro: '값은 true 와 false 예요. href 가 있는 a 와 img 는 원래 끌 수 있고, 나머지 요소는 true 를 적어야 끌려요. 끌 수 있는 요소 안의 글자는 마우스로 고르기 어려워요. 끌기를 시작하면 dragstart, 놓을 곳 위에서는 dragover, 놓으면 drop 이벤트가 일어나요. drop 을 받으려면 dragover 에서 preventDefault() 를 불러야 해요.',
    tips: ['값 없이 draggable 만 적으면 끌리지 않아요. true 를 꼭 적어요.', '그림을 끌어 가지 못하게 하려면 img 에 draggable="false" 를 적어요.', 'drop 이 일어나지 않으면 dragover 에서 preventDefault() 를 불렀는지 봐요.'],
    code: `<p draggable="true">draggable="true" 인 문단은 끌려요.</p>
<p>그냥 문단은 끌면 글자가 골라져요.</p>
<img src="mountain.svg" alt="해가 뜬 산" width="80" height="50">
<img src="mountain.svg" alt="해가 뜬 산" width="80" height="50"
  draggable="false">
<p>왼쪽 그림은 끌리고, 오른쪽 그림은 끌리지 않아요.</p>`,
    view: `<p draggable="true">draggable="true" 인 문단은 끌려요.</p>
<p>그냥 문단은 끌면 글자가 골라져요.</p>
<img src="${PIC}" alt="해가 뜬 산" width="80" height="50">
<img src="${PIC}" alt="해가 뜬 산" width="80" height="50" draggable="false">
<p>왼쪽 그림은 끌리고, 오른쪽 그림은 끌리지 않아요.</p>`,
    css: `[draggable="true"] {
  padding: 6px 10px;
  background: #dbe1ff;
  cursor: grab;
}`,
    attrs: [['true', '끌 수 있어요'], ['false', '끌 수 없어요. 그림이나 링크를 못 끌게 할 때 써요']],
    see: ['img', 'a', 'js:event-drag', 'js:prevent-default', 'css:cursor', 'css:user-select'],
    kw: '드래그 드래그 앤 드롭 끌어 놓기 끌기 dnd 순서 바꾸기',
    mdn: 'Web/HTML/Global_attributes/draggable',
  },
  {
    id: 'attr-inert', name: 'inert', ko: '통째로 잠그기', cat: 'attr', lv: 3, kind: 'attr',
    easy: '어느 태그에나 붙여서 그 요소와 안쪽 전체를 쓸 수 없게 잠가요. 눌리지 않고, 초점도 가지 않고, 화면 낭독기도 읽지 않아요.',
    pro: '불리언 속성이에요. inert 인 구역은 누르기와 초점을 받지 않고, 글자도 골라지지 않아요. 크롬과 파이어폭스에서는 페이지 안 찾기에도 걸리지 않아요. 접근성 트리에서도 빠져요. 생김새는 그대로라서 흐리게 하는 꾸밈은 CSS 로 따로 줘요. 직접 만든 창을 띄울 때 뒤쪽 내용에 붙이면 좋아요. showModal() 로 연 dialog 는 브라우저가 바깥을 알아서 inert 처럼 막아요.',
    tips: ['보기에는 그대로라서 왜 안 눌리는지 헷갈려요. opacity 같은 꾸밈을 함께 줘요.', '단추 하나만 막으려면 inert 보다 disabled 가 알맞아요.', 'showModal() 로 연 dialog 를 쓰면 뒤쪽을 따로 inert 로 막지 않아도 돼요.'],
    code: `<fieldset>
  <legend>inert 없음</legend>
  <label>도시 <input></label> <button type="button">찾기</button>
</fieldset>
<fieldset inert>
  <legend>inert 있음</legend>
  <label>도시 <input></label> <button type="button">찾기</button>
</fieldset>`,
    css: `[inert] { opacity: 0.5; }`,
    attrs: [['inert', '값 없이 이름만 적어요. 있으면 잠기고 지우면 풀려요']],
    see: ['attr-hidden', 'attr-disabled', 'dialog', 'attr-tabindex', 'idea-a11y', 'css:pointer-events', 'css:interactivity'],
    kw: '비활성 잠그기 클릭 막기 포커스 막기 모달 배경 막기 상호 작용 막기',
    since: 2023,
    mdn: 'Web/HTML/Global_attributes/inert',
  },
  {
    id: 'attr-popover', name: 'popover', ko: '위에 띄우는 창', cat: 'attr', lv: 3, kind: 'attr',
    easy: '어느 태그에나 붙여서 그 요소를 다른 것들 위에 뜨는 작은 창으로 만들어요. 단추의 popovertarget 에 그 id 를 적으면 JS 없이 열고 닫혀요.',
    pro: '팝오버는 처음에 숨어 있다가, 열리면 맨 위 층(top layer)에 떠서 z-index 와 상관없이 다른 것을 덮어요. 값이 auto 면 바깥을 누르거나 Esc 키를 누를 때, 다른 auto 팝오버가 열릴 때 닫혀요. 값 없이 적어도 auto 예요. manual 은 직접 닫을 때까지 남아요. 단추의 popovertargetaction 으로는 열기만 할지 닫기만 할지 정해요. JS 로는 showPopover(), hidePopover(), togglePopover() 를 불러요. dialog 의 showModal() 과 달리 뒤쪽을 막지 않아요.',
    tips: ['기본으로 화면 한가운데에 떠요. 단추 옆에 붙이려면 CSS 로 자리를 따로 잡아요.', '뒤쪽을 막고 답을 받아야 하는 창이면 popover 대신 dialog 의 showModal() 을 써요.', 'popovertarget 은 button 이나 input 단추에만 적을 수 있어요.'],
    code: `<button type="button" popovertarget="tip">도움말</button>
<div id="tip" popover>
  <p>제주는 내일 비가 와요.</p>
  <button type="button" popovertarget="tip" popovertargetaction="hide">
    닫기
  </button>
</div>
<p>바깥을 누르거나 Esc 키를 눌러도 닫혀요.</p>`,
    css: `[popover] {
  padding: 4px 16px;
  border: 1px solid #3451c6;
  border-radius: 8px;
}`,
    attrs: [['auto', '바깥을 누르거나 Esc 를 누르면 닫혀요. 값 없이 적어도 같아요'], ['manual', '닫는 단추나 JS 로만 닫혀요'], ['popovertarget', '단추에 적는 속성. 열고 닫을 팝오버의 id', 'tip'], ['popovertargetaction', '단추가 할 일', 'toggle · show · hide']],
    see: ['dialog', 'button', 'vs-dialog-popover', 'details', 'css:popover-open', 'css:backdrop', 'css:idea-tooltip', 'js:event-beforetoggle'],
    kw: '팝오버 팝업 툴팁 드롭다운 메뉴 레이어 띄우기 top layer',
    since: 2024,
    mdn: 'Web/HTML/Global_attributes/popover',
  },
  {
    id: 'attr-autofocus', name: 'autofocus', ko: '열면 바로 초점', cat: 'attr', lv: 2, kind: 'attr',
    easy: '입력 칸이나 단추에 붙여서 페이지가 열리면 바로 그 요소에 초점이 가게 해요. dialog 나 팝오버 안에 두면 그것이 열릴 때 초점을 받아요.',
    pro: '불리언 속성이고, 본문에 하나, dialog 나 팝오버마다 하나씩만 둬요. 한곳에 여럿이면 처음 것만 써요. dialog 를 열거나 팝오버를 띄우면 그 안의 autofocus 요소가 초점을 받아요. 페이지가 열리자마자 초점을 옮기면 화면 낭독기 사용자는 앞의 내용을 건너뛰게 돼요. 그래서 찾기 페이지처럼 할 일이 뚜렷할 때만 써요. 다른 출처의 iframe 안에서는 브라우저가 막아요.',
    tips: ['본문에는 하나만 둬요. dialog 나 팝오버 안에는 따로 하나씩 둬도 돼요.', '휴대폰에서는 화면 자판이 바로 올라와 내용을 가리기도 해요.', '대화 상자 안의 첫 칸에 autofocus 를 두면 키보드 사용자가 바로 이어서 적을 수 있어요.'],
    code: `<button type="button" popovertarget="a">autofocus 있음</button>
<button type="button" popovertarget="b">autofocus 없음</button>
<div id="a" popover>
  <label>도시 이름 <input autofocus></label>
</div>
<div id="b" popover>
  <label>도시 이름 <input></label>
</div>
<p>단추를 눌러 열어 보세요. 첫 창은 칸에 바로 커서가 들어가요.</p>`,
    attrs: [['autofocus', '값 없이 이름만 적어요. 있으면 열릴 때 초점을 받아요']],
    see: ['attr-tabindex', 'attr-popover', 'dialog', 'input', 'js:focus', 'css:focus'],
    kw: '자동 포커스 오토포커스 자동 초점 커서 처음 포커스 바로 입력',
    mdn: 'Web/HTML/Global_attributes/autofocus',
  },
  {
    id: 'attr-inputmode', name: 'inputmode', ko: '휴대폰 자판 종류', cat: 'attr', lv: 2, kind: 'attr', since: 2021,
    easy: '입력 칸이나 contenteditable 요소에 붙여서 휴대폰에서 어떤 화면 자판을 띄울지 정해요. 숫자만 적는 칸에 숫자 자판을 띄우는 식이에요.',
    pro: '값은 none, text, decimal, numeric, tel, search, email, url 이에요. 자판만 바꿀 뿐 값을 검사하지는 않아서, 숫자 자판을 띄워도 글자가 들어올 수 있어요. 우편번호나 인증 번호처럼 셈하지 않는 숫자는 type="text" 에 inputmode="numeric" 과 pattern 을 함께 써요. type 이 email, tel, url 이면 알맞은 자판이 저절로 뜨니 따로 적지 않아도 돼요. none 은 화면 자판을 띄우지 않아요.',
    tips: ['값을 검사하지 않아요. 숫자만 받으려면 pattern="[0-9]*" 를 함께 적어요.', 'PC 에는 화면 자판이 없어서 달라지는 것이 없어요.', '알맞은 type 이 있으면 그것을 먼저 써요. inputmode 는 type 으로 안 될 때 써요.'],
    code: `<p>
  <label for="zip">우편번호</label>
  <input id="zip" inputmode="numeric" pattern="[0-9]*"
    autocomplete="postal-code">
</p>
<p>
  <label for="km">거리 (km)</label>
  <input id="km" inputmode="decimal">
</p>
<p>
  <label for="plain">그냥 글자 칸</label>
  <input id="plain">
</p>
<p>휴대폰에서 칸을 누르면 칸마다 다른 자판이 떠요.</p>`,
    attrs: [['numeric', '0 부터 9 까지의 숫자 자판'], ['decimal', '소수점이 있는 숫자 자판'], ['tel', '전화 걸 때 쓰는 숫자판'], ['email', '@ 가 있는 자판'], ['url', '/ 와 . 을 누르기 쉬운 자판'], ['search', 'Enter 자리에 찾기가 있는 자판'], ['none', '화면 자판을 띄우지 않아요']],
    see: ['attr-enterkeyhint', 'attr-type', 'input-number', 'input-tel', 'attr-pattern', 'attr-autocomplete', 'inputmode-email'],
    kw: '키패드 숫자키보드 가상키보드 모바일키보드 숫자 패드 소프트키보드',
    mdn: 'Web/HTML/Global_attributes/inputmode',
  },
  {
    id: 'attr-enterkeyhint', name: 'enterkeyhint', ko: 'Enter 키에 뜨는 글', cat: 'attr', lv: 3, kind: 'attr', since: 2021,
    easy: '입력 칸에 붙여서 휴대폰 화면 자판의 Enter 키에 어떤 글이나 그림을 띄울지 정해요. 누르면 하는 일은 바꾸지 않아요.',
    pro: '값은 enter, done, go, next, previous, search, send 예요. 어떻게 보일지는 운영체제와 언어 설정에 따라 달라요. Enter 키를 눌렀을 때의 동작은 그대로라서, 다음 칸으로 옮기기 같은 일은 JS 로 직접 해야 해요. input, textarea, contenteditable 요소에 써요.',
    tips: ['‘다음’을 띄워도 다음 칸으로 저절로 가지 않아요. keydown 이벤트로 직접 옮겨요.', '채팅 칸처럼 Enter 로 보내는 칸에는 send 를 적어요.', 'PC 의 자판에는 아무 변화가 없어요.'],
    code: `<p><label>이름 <input enterkeyhint="next"></label></p>
<p><label>남길 말 <input enterkeyhint="send"></label></p>
<p><label>도시 찾기 <input type="search" enterkeyhint="search"></label></p>
<p>휴대폰에서 칸을 누르면 Enter 키의 글이 달라져요.</p>`,
    attrs: [['enter', '줄을 바꿔요'], ['done', '다 적었어요'], ['go', '적은 곳으로 가요'], ['next', '다음 칸으로 가요'], ['previous', '앞 칸으로 가요'], ['search', '찾아요'], ['send', '보내요']],
    see: ['attr-inputmode', 'input-search', 'textarea', 'attr-contenteditable', 'js:event-keydown'],
    kw: '엔터 키 엔터키 리턴 키 모바일 키보드 완료 다음 전송 검색 자판',
    mdn: 'Web/HTML/Global_attributes/enterkeyhint',
  },
  {
    id: 'attr-spellcheck', name: 'spellcheck', ko: '맞춤법 검사', cat: 'attr', lv: 3, kind: 'attr',
    easy: '입력 칸이나 글 칸에 붙여서, 브라우저가 맞춤법이 틀린 낱말에 빨간 밑줄을 그을지 정해요.',
    pro: '값은 true 와 false 예요. 안 적으면 브라우저가 정해요. textarea 와 contenteditable 은 보통 검사하고, 한 줄 입력 칸은 브라우저마다 달라요. 안 적은 요소는 부모의 값을 따르기도 해요. 어떤 말로 검사할지는 사용자의 사전과 설정을 따르고 lang 을 참고하기도 해요. 일부 브라우저의 고급 맞춤법 기능은 글을 서버로 보내서 검사하니, 개인정보 칸에는 false 를 적기도 해요.',
    tips: ['이름, 아이디, 코드처럼 사전에 없는 말을 적는 칸은 false 로 꺼요.', 'translate 는 yes 와 no 를 쓰지만 spellcheck 는 true 와 false 를 써요.', '밑줄만 그을 뿐 글을 저절로 고치지는 않아요.'],
    code: `<p>
  <label for="spell">검사함</label>
  <textarea id="spell" spellcheck="true">Teh weathr is sunnny.</textarea>
</p>
<p>
  <label for="nospell">검사 안 함</label>
  <textarea id="nospell" spellcheck="false">Teh weathr is sunnny.</textarea>
</p>`,
    attrs: [['true', '맞춤법을 검사해요'], ['false', '검사하지 않아요']],
    see: ['textarea', 'input-text', 'attr-contenteditable', 'attr-lang', 'attr-translate', 'attr-autocorrect', 'attr-writingsuggestions', 'css:spelling-error'],
    kw: '맞춤법 철자 검사 빨간 밑줄 오타 스펠링 스펠체크 끄기',
    mdn: 'Web/HTML/Global_attributes/spellcheck',
  },
  {
    id: 'attr-translate', name: 'translate', ko: '번역할지 정하기', cat: 'attr', lv: 3, kind: 'attr', since: 2023,
    easy: '어느 태그에나 붙여서 브라우저의 자동 번역이 이 글을 번역할지 정해요. 이름처럼 그대로 두어야 할 글에 translate="no" 를 적어요.',
    pro: '값은 yes 와 no 이고, 안 적으면 부모의 값을 물려받아요. 맨 위의 초깃값은 yes 예요. 번역 기능이 이 값을 따를지는 그 기능에 달렸지만, 널리 쓰는 번역 기능은 대부분 따라요. 글뿐 아니라 alt, title, placeholder 처럼 번역할 만한 속성의 값에도 함께 걸려요. 사이트 전체를 막으려면 html 태그에 적어요.',
    tips: ['translate 의 값은 yes 와 no 예요. true 나 false 를 적으면 부모의 값을 따라요.', '이름이나 상표처럼 번역되면 뜻이 망가지는 곳에만 좁게 붙여요.'],
    code: `<p>숙소 이름은 <span translate="no">하늘바람</span> 이에요.</p>
<p>이 문단은 모두 번역돼요. 숙소 이름은 하늘바람 이에요.</p>
<p>찾을 때는 <kbd translate="no">Enter</kbd> 키를 눌러요.</p>`,
    attrs: [['yes', '번역해도 돼요 (맨 위의 초깃값)'], ['no', '번역하지 않고 그대로 둬요']],
    see: ['attr-lang', 'html', 'kbd', 'attr-title', 'attr-alt'],
    kw: '번역 금지 번역 막기 자동 번역 notranslate 번역 안 함',
    mdn: 'Web/HTML/Global_attributes/translate',
  },
  {
    id: 'attr-accesskey', name: 'accesskey', ko: '단축키', cat: 'attr', lv: 3, kind: 'attr',
    easy: '어느 태그에나 붙여서 키보드 단축키로 그 요소를 바로 누르거나 초점을 줄 수 있게 해요. 함께 누르는 키는 브라우저와 운영체제마다 달라요.',
    pro: '값에는 보통 글자 하나를 적어요. 윈도의 크롬과 엣지는 Alt, 파이어폭스는 Alt+Shift 와 함께 누르고, 맥에서는 Control+Option 과 함께 눌러요. 브라우저나 화면 낭독기가 이미 쓰는 단축키와 겹치면 어느 한쪽이 듣지 않아요. 어떤 키가 있는지 화면에 보이지 않아서 사용자가 알 길이 없어요. 그래서 잘 쓰지 않고, 쓴다면 화면에 단축키를 글로 알려 줘요.',
    tips: ['이미 쓰이는 단축키와 겹치지 않게 골라요. 겹치면 브라우저의 기능이 막히기도 해요.', '단축키가 있다는 것을 화면에 글로 알려 줘요.'],
    code: `<button type="button" accesskey="s" onclick="this.textContent = '저장했어요'">
  저장 (단축키 S)
</button>
<p>윈도의 크롬은 Alt+S, 맥은 Control+Option+S 를 눌러 보세요.</p>`,
    attrs: [['글자 하나', '함께 누를 키', 's']],
    see: ['attr-tabindex', 'kbd', 'button', 'idea-a11y', 'js:event-keydown'],
    kw: '접근 키 키보드 단축키 핫키 숏컷 Alt 키',
    mdn: 'Web/HTML/Global_attributes/accesskey',
  },
  {
    id: 'attr-on', name: 'on…', ko: '태그에 쓰는 이벤트', cat: 'attr', lv: 2, kind: 'attr',
    easy: '어느 태그에나 onclick 처럼 on 으로 시작하는 속성을 붙여서, 그 일이 일어나면 돌릴 JS 코드를 적어요. 요즘은 JS 쪽에서 addEventListener 로 다는 것을 더 권해요.',
    pro: '속성의 글은 event 를 넣는 값으로 받는 함수의 몸체가 되고, 그 안의 this 는 그 요소예요. 속성 하나에 코드를 하나만 달 수 있고, JS 에서 el.onclick 에 넣으면 덮어써요. addEventListener 는 같은 이벤트에 여럿을 달고 once 같은 선택지도 줄 수 있어요. 속성에서는 전역 함수만 부를 수 있어서 모듈 스크립트의 함수는 부르지 못해요. 보안 정책(CSP)이 인라인 스크립트를 막으면 돌지 않아요.',
    tips: ['type="module" 스크립트에서 만든 함수는 onclick 에서 부를 수 없어요. 전역 함수가 아니기 때문이에요.', '속성 안에서 return false 를 쓰면 기본 동작이 막혀요. addEventListener 에서는 preventDefault() 를 불러요.', 'HTML 과 JS 를 나눠 두면 고치기 쉬워요. 새로 짤 때는 addEventListener 를 써요.'],
    code: `<button type="button" onclick="this.textContent = '챙겼어요'">
  onclick 속성으로 우산 챙기기
</button>
<button type="button" id="pack">addEventListener 로 물병 챙기기</button>
<script>
  document.querySelector('#pack').addEventListener('click', (event) => {
    event.currentTarget.textContent = '챙겼어요';
  });
</script>`,
    attrs: [['onclick', '눌렀을 때'], ['oninput', '입력 칸의 값이 바뀔 때마다'], ['onchange', '값을 바꾸고 마쳤을 때'], ['onsubmit', 'form 을 보낼 때'], ['onload', '그림이나 문서를 다 받았을 때'], ['onkeydown', '키를 눌렀을 때']],
    see: ['js:add-event-listener', 'js:event-click', 'js:event-object', 'js:prevent-default', 'script', 'button'],
    kw: '이벤트 핸들러 인라인 이벤트 onclick 클릭 이벤트 onchange onload 이벤트 처리기 이벤트 속성',
    mdn: 'Web/HTML/Reference/Attributes#event_handler_attributes',
  },
] satisfies HtmlEntry[]

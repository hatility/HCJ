// 공통 속성: 입력 도움 · 보안 · 웹 컴포넌트 · 구조화 데이터
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'attr-autocapitalize', name: 'autocapitalize', ko: '자동 대문자 바꾸기', cat: 'attr', lv: 3, kind: 'attr',
    easy: '입력 칸에 영어를 적을 때 휴대폰 화면 자판이 대문자를 저절로 켤지 정해요. 문장 첫 글자, 낱말 첫 글자, 모든 글자 가운데 고를 수 있어요.',
    pro: '값은 none, sentences, words, characters 예요. off 는 none, on 은 sentences 와 같아요. 휴대폰의 화면 자판과 음성 입력이 이 값을 따르고, PC 의 자판으로 적을 때는 달라지는 것이 없어요. type 이 url, email, password 인 칸에는 듣지 않아요. 안 적으면 브라우저가 정하는데, form 에 적으면 값을 안 적은 칸들이 그 값을 따라요. 적는 순간의 자판만 돕고, 이미 들어간 값을 바꾸지는 않아요.',
    tips: ['한글에는 대문자가 없어요. 영어처럼 대소문자가 있는 글을 적을 때만 뜻이 있어요.', '아이디처럼 대소문자가 뜻을 가르는 칸은 none 으로 꺼요. spellcheck="false" 도 함께 적으면 좋아요.', '꼭 대문자로 받아야 한다면 보낸 값을 서버에서 바꿔요. 이 속성은 자판만 도와줘요.'],
    code: `<label>
  영어 이름
  <input autocapitalize="words">
</label>
<label>
  아이디
  <input autocapitalize="none" spellcheck="false">
</label>
<label>
  예약 코드
  <input autocapitalize="characters">
</label>
<p>휴대폰 화면 자판으로 영어를 적어 보면 대문자가 다르게 켜져요.</p>`,
    css: `label {
  display: block;
  margin-bottom: 8px;
}`,
    attrs: [['none · off', '대문자로 바꾸지 않아요'], ['sentences · on', '문장의 첫 글자를 대문자로'], ['words', '낱말마다 첫 글자를 대문자로'], ['characters', '모든 글자를 대문자로']],
    see: ['attr-inputmode', 'attr-spellcheck', 'attr-enterkeyhint', 'attr-autocomplete', 'input-text', 'css:text-transform'],
    kw: '오토캐피털라이즈 자동 대문자 대문자 끄기 첫 글자 대문자 모바일 키보드 가상 키보드 자동 수정',
    mdn: 'Web/HTML/Global_attributes/autocapitalize',
  },
  {
    id: 'attr-nonce', name: 'nonce', ko: '허락받은 코드 표시', cat: 'attr', lv: 3, kind: 'attr',
    easy: 'script 와 style 에 붙이는 일회용 암호 같은 값이에요. 서버가 보낸 보안 정책(CSP)의 값과 같아야 그 코드가 돌아요.',
    pro: '서버가 Content-Security-Policy 헤더에 script-src \'nonce-값\' 을 보내면, 같은 값의 nonce 를 단 script 만 돌아요. 누군가 몰래 끼워 넣은 스크립트는 값을 몰라서 막혀요. 값은 응답마다 새로 만든, 맞히기 어려운 난수여야 해요. 헤더로 정책을 받으면 브라우저가 속성 값을 지워서 getAttribute(\'nonce\') 는 빈 글을 돌려줘요. 값은 JS 의 el.nonce 에만 남아요.',
    tips: ['같은 값을 계속 쓰면 소용이 없어요. 서버가 응답마다 새 값을 만들어 넣어요.', 'onclick 같은 이벤트 속성은 nonce 로 허락할 수 없어요. addEventListener 로 옮겨요.', 'style 과 link 에도 붙일 수 있어요. 이때는 정책의 style-src 와 짝을 이뤄요.'],
    code: `<!-- 서버가 보낸 헤더
  Content-Security-Policy: script-src 'nonce-k3Hx9Qz2LmP0vB7tRw4YsA==' -->
<p id="out">기다리는 중</p>
<script nonce="k3Hx9Qz2LmP0vB7tRw4YsA==">
  const script = document.currentScript;
  document.querySelector('#out').textContent = \`nonce: \${script.nonce}\`;
</script>`,
    attrs: [['무작위 값', '응답마다 새로 만든, 맞히기 어려운 글자. 정책의 nonce- 뒤와 같게 적어요', 'k3Hx9Qz2LmP0vB7tRw4YsA==']],
    see: ['script', 'style', 'link', 'attr-on', 'attr-integrity', 'attr-http-equiv'],
    kw: '논스 CSP 콘텐츠 보안 정책 Content-Security-Policy 인라인 스크립트 허용 XSS 막기 보안 헤더 strict-dynamic',
    mdn: 'Web/HTML/Global_attributes/nonce',
  },
  {
    id: 'attr-part', name: 'part', ko: '바깥에서 꾸밀 부분', cat: 'attr', lv: 3, kind: 'attr', since: 2020,
    easy: '웹 컴포넌트 안쪽의 요소에 이름을 붙여서, 바깥 CSS 가 ::part() 로 그 요소를 꾸밀 수 있게 열어 줘요.',
    pro: '그림자 DOM 안은 바깥 CSS 가 닿지 않는데, part 를 붙인 요소만 호스트::part(이름) 으로 꾸밀 수 있어요. 값은 띄어쓰기로 여럿 적고, 같은 이름을 여러 요소에 붙여도 돼요. ::part() 뒤에 :hover 같은 상태는 붙일 수 있지만, :first-child 같은 구조 선택자나 자손 선택자는 붙일 수 없어요. 컴포넌트 안에 또 컴포넌트가 있으면 exportparts 로 안쪽 part 를 바깥에 넘겨요.',
    tips: ['part 는 그림자 DOM 안에서만 뜻이 있어요. 보통 문서의 요소에 붙이면 아무 일도 없어요.', '::part(sky) span 처럼 part 의 안쪽은 고를 수 없어요. 꾸밀 요소마다 part 를 붙여요.', '색 몇 가지만 바꾸게 하려면 CSS 변수가 더 가벼워요. 변수는 그림자 DOM 안까지 물려 가요.'],
    code: `<weather-card>
  <template shadowrootmode="open">
    <p>
      <span part="city">제주</span>
      <span part="sky rain">비</span>
      <span>15도</span>
    </p>
  </template>
</weather-card>
<p>바깥 CSS 는 part 를 붙인 두 곳만 꾸밀 수 있어요.</p>`,
    css: `weather-card::part(city) { font-weight: bold; }
weather-card::part(rain) { color: #3451c6; }
weather-card span { color: #b3400a; }`,
    attrs: [['이름', '바깥에 열어 줄 이름. 띄어쓰기로 여럿 적어요', 'city · sky rain']],
    see: ['attr-slot', 'idea-web-components', 'template', 'css:part', 'css:host', 'js:shadow-dom', 'attr-exportparts'],
    kw: '파트 ::part 쉐도우 파트 shadow parts 섀도 돔 꾸미기 그림자 돔 스타일 웹 컴포넌트 꾸미기 exportparts',
    mdn: 'Web/HTML/Global_attributes/part',
  },
  {
    id: 'attr-slot', name: 'slot', ko: '들어갈 자리 이름', cat: 'attr', lv: 3, kind: 'attr',
    easy: '웹 컴포넌트에 넣는 요소에 붙여서, 그 요소가 컴포넌트 틀의 어느 자리(slot)에 보일지 정해요.',
    pro: '그림자 DOM 을 가진 요소의 자식에 slot="이름" 을 적으면, 안쪽의 <slot name="이름"> 자리에 그려져요. 이름이 같은 자식이 여럿이면 문서 차례대로 한 자리에 모여요. 글자 노드에는 속성을 붙일 수 없어서 맨 글자는 늘 이름 없는 slot 으로 가요. 그리는 자리만 옮길 뿐 DOM 에서는 그대로 호스트의 자식이라, 바깥 CSS 와 querySelector 가 그대로 닿아요. JS 에서는 el.slot 으로 읽고 바꾸고, el.assignedSlot 으로 들어간 자리를 알아요.',
    tips: ['글자를 이름 있는 자리에 넣으려면 span 같은 요소로 감싸서 slot 을 붙여요.', 'slot 값을 바꾸면 들고 나는 slot 요소에 slotchange 이벤트가 일어나요.', '그림자 DOM 이 없는 요소 안에서는 slot 을 붙여도 아무 일도 없어요.'],
    code: `<trip-card>
  <template shadowrootmode="open">
    <p><b><slot></slot></b> 날씨: <slot name="sky">맑음</slot></p>
    <slot name="items"></slot>
  </template>
  제주 여행
  <span slot="sky">비</span>
  <p slot="items">우산을 챙겨요.</p>
  <p slot="items">물병을 챙겨요.</p>
</trip-card>`,
    attrs: [['이름', '들어갈 slot 의 name 과 같게 적어요', 'sky · items'], ['(안 적음)', '이름 없는 slot 으로 가요']],
    see: ['slot', 'template', 'attr-part', 'idea-web-components', 'css:slotted', 'js:shadow-dom', 'js:event-slotchange'],
    kw: '슬롯 named slot 이름 있는 슬롯 웹 컴포넌트 끼워 넣기 shadow dom 섀도 돔 그림자 돔 콘텐츠 넣기 assignedSlot slotchange',
    mdn: 'Web/HTML/Global_attributes/slot',
  },
  {
    id: 'attr-microdata', name: 'itemscope · itemtype · itemprop', ko: '기계가 읽는 정보 표시', cat: 'attr', lv: 3, kind: 'attr',
    easy: '화면의 글에 ‘이건 행사 이름’, ‘이건 날짜’ 같은 뜻을 붙여서, 검색 엔진 같은 프로그램이 내용을 정확히 읽게 해요. 화면은 바뀌지 않아요.',
    pro: 'itemscope 로 한 덩어리를 열고, itemtype 에 어휘의 주소를, 안쪽 요소의 itemprop 에 항목 이름을 적어요. 어휘는 보통 schema.org 를 써요. 값은 대개 요소의 글이지만 time 은 datetime, a 와 link 는 href, img 는 src, meta 는 content 에서 읽어요. 같은 정보를 <script type="application/ld+json"> 안에 JSON-LD 로 따로 적는 방법도 있고, 요즘은 이쪽을 더 많이 써요.',
    tips: ['itemprop 은 가장 가까운 itemscope 에 딸려요. 덩어리 밖에 두면 어디에도 들어가지 않아요.', '화면에 안 보이는 값은 <meta itemprop="…" content="…"> 로 적어요. 이 meta 는 body 안에 둬도 돼요.', '적은 정보가 화면의 글과 다르면 검색 엔진이 무시하기도 해요.'],
    code: `<article itemscope itemtype="https://schema.org/Event">
  <h2 itemprop="name">제주 여행 사진 모임</h2>
  <p>
    날짜:
    <time itemprop="startDate" datetime="2026-12-20T14:00">
      12월 20일 오후 2시
    </time>
  </p>
  <p itemprop="location" itemscope itemtype="https://schema.org/Place">
    장소: <span itemprop="name">제주 여행자 센터</span>
  </p>
</article>`,
    attrs: [['itemscope', '여기부터 한 덩어리의 정보예요. 값 없이 적어요'], ['itemtype', '어떤 종류의 덩어리인지 알리는 어휘 주소', 'https://schema.org/Event'], ['itemprop', '덩어리 안의 항목 이름', 'name · startDate · location'], ['itemid', '이 덩어리를 가리키는 하나뿐인 주소'], ['itemref', '덩어리 밖에 있는 요소의 id 를 적어 함께 묶어요']],
    see: ['idea-seo', 'time', 'data', 'meta', 'attr-content', 'script', 'idea-structured-data'],
    kw: '마이크로데이터 microdata 구조화 데이터 구조화된 데이터 스키마 schema.org 리치 결과 리치 스니펫 JSON-LD 검색 결과 꾸미기',
    mdn: 'Web/HTML/Microdata',
  },
] satisfies HtmlEntry[]

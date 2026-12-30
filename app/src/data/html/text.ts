// 글 속 표시: 문장 안에서 일부에 뜻을 줘요
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'a', name: '<a>', ko: '링크', cat: 'text', lv: 1, kind: 'el', box: 'inline',
    easy: '누르면 다른 페이지나 같은 페이지의 다른 곳으로 가는 링크예요. 어디로 갈지는 href 에 적어요.',
    pro: 'href 가 있어야 링크로 동작하고 초점을 받아요. target="_blank" 로 새 탭에 열면 브라우저가 rel="noopener" 를 알아서 적용해요. download 를 붙이면 열지 않고 내려받아요. 같은 사이트의 파일에만 먹고, 다른 사이트의 파일은 그냥 열어요.',
    tips: ['‘여기’, ‘더 보기’ 대신 어디로 가는지 알 수 있는 글을 써요.', '페이지를 옮기지 않고 무언가를 하는 것은 a 가 아니라 button 이에요.', 'a 안에 a 나 button 을 넣을 수 없어요.'],
    code: `<a href="https://example.com">예시 사이트로 가기</a>
<a href="#weather">오늘의 날씨로 내려가기</a>
<p id="weather">오늘은 맑고 18도예요.</p>`,
    attrs: [['href', '갈 곳의 주소', 'https://… · /about · #id · mailto:… · tel:…'], ['target', '어디에 열지', '_self · _blank'], ['rel', '이 링크와의 관계', 'noopener · nofollow · external'], ['download', '열지 않고 내려받아요 (같은 사이트의 파일만)', '파일 이름']],
    parent: ['p', 'li', 'nav'], child: ['span', 'img', 'strong'], role: 'link',
    see: ['attr-href', 'attr-target', 'attr-rel', 'nav', 'button', 'idea-buttons-vs-links', 'idea-link-text', 'css:link'],
    kw: '하이퍼링크 앵커 주소 이동 이미지에링크 이미지에링크걸기 사진누르면이동',
  },
  {
    id: 'strong', name: '<strong>', ko: '중요한 내용', cat: 'text', lv: 1, kind: 'el', box: 'inline',
    easy: '중요하거나 급하거나 위험한 내용을 표시해요. 똑같이 굵게 보이는 b 와 달리 중요하다는 뜻이 담겨요.',
    pro: 'HTML 표준은 strong 이 중요함, 심각함, 급함을 나타낸다고 정해요. 겹쳐 쓸수록 더 중요하다는 뜻이고, 브라우저는 font-weight: bolder 로 그려요. 접근성 역할은 strong 이지만, 화면 낭독기는 기본 설정에서 대개 따로 알려 주지 않아요.',
    tips: ['굵게 보이게만 하려면 CSS 의 font-weight 를 써요.', '문단 전체를 감싸면 정작 무엇이 중요한지 흐려져요.', '경고나 주의 사항 가운데 꼭 알아야 할 부분에 써요.'],
    code: `<p>내일 제주는 비가 와요.
  <strong>바람이 세서 배는 뜨지 않아요.</strong></p>`,
    parent: ['p', 'li', 'td'], role: 'strong',
    see: ['b', 'em', 'mark', 'idea-semantic', 'css:font-weight', 'vs-strong-b'],
    kw: '강조 굵게 굵은 글씨 볼드 bold 경고 스트롱',
  },
  {
    id: 'em', name: '<em>', ko: '힘줘 읽는 말', cat: 'text', lv: 1, kind: 'el', box: 'inline',
    easy: '말할 때 힘줘 읽는 낱말을 표시해요. 똑같이 기울어 보이는 i 는 결이 다른 말일 뿐, 힘줘 읽는다는 뜻은 없어요.',
    pro: 'em 은 강세(stress emphasis)를 나타내요. 같은 문장도 em 의 자리가 바뀌면 뜻이 바뀌고, 겹쳐 쓰면 더 세게 힘준다는 뜻이에요. 브라우저는 font-style: italic 으로 그리고, 접근성 역할은 emphasis 예요.',
    tips: ['중요하다는 뜻이면 em 이 아니라 strong 을 써요.', '작품 제목은 cite, 다른 나라 말은 i 처럼 기울여 쓰는 까닭에 맞춰 골라요.', '기울이기만 하려면 CSS 의 font-style 을 써요.'],
    code: `<p>저는 <em>제주</em>에 가요. (부산 말고)</p>
<p><em>제가</em> 제주에 가요. (다른 사람 말고)</p>`,
    parent: ['p', 'li', 'strong'], role: 'emphasis',
    see: ['i', 'strong', 'cite', 'css:font-style', 'vs-em-i'],
    kw: '기울임 이탤릭 italic 강조 강세 엠',
  },
  {
    id: 'b', name: '<b>', ko: '눈길 끄는 말', cat: 'text', lv: 2, kind: 'el', box: 'inline',
    easy: '특별히 중요하지는 않지만 눈에 띄게 하고 싶은 낱말에 써요. 똑같이 굵게 보이는 strong 과 달리 중요하다는 뜻은 없어요.',
    pro: 'HTML 표준은 b 를 중요함이나 강세 없이 눈길만 끌 글에 쓰라고 해요. 요약 속 핵심어, 소개 글 속 이름, 기사의 첫 문장 같은 것이에요. 알맞은 태그가 따로 없을 때 마지막으로 고르고, 브라우저는 font-weight: bolder 로 그려요.',
    tips: ['strong, em, mark, h1 가운데 맞는 것이 없을 때 b 를 골라요.', '뜻 없이 굵기만 바꾸려면 CSS 의 font-weight 를 써요.', '옛날에는 굵은 글씨(bold)라는 뜻이었지만 지금은 생김새가 아니라 쓰임으로 골라요.'],
    code: `<p><b>전주</b>는 한옥 마을로 알려진 도시예요.
  걸어서 둘러보기 좋아요.</p>`,
    parent: ['p', 'li'], role: '없음',
    see: ['strong', 'mark', 'em', 'css:font-weight'],
    kw: '굵게 굵은 글씨 볼드 bold 진하게',
  },
  {
    id: 'i', name: '<i>', ko: '결이 다른 말', cat: 'text', lv: 2, kind: 'el', box: 'inline',
    easy: '다른 나라 말, 학명, 속으로 한 생각처럼 주변 글과 결이 다른 말에 써요. 똑같이 기울어 보이는 em 과 달리 힘줘 읽는다는 뜻은 없어요.',
    pro: 'HTML 표준은 i 를 다른 목소리나 분위기의 글에 쓰라고 해요. 전문 용어, 다른 언어의 구절, 학명, 생각, 서양 글의 배 이름 같은 것이에요. 다른 언어라면 lang 을 함께 적어 화면 낭독기가 그 언어로 읽게 해요. 브라우저는 font-style: italic 으로 그려요.',
    tips: ['힘줘 읽는 말은 em, 작품 제목은 cite, 뜻을 풀어 주는 낱말은 dfn 이 맞아요.', 'class 로 왜 기울였는지 이름을 붙여 두면 나중에 한꺼번에 꾸미기 쉬워요.', '아이콘을 넣으려고 빈 i 를 쓰는 코드가 많지만, 뜻에 맞는 것은 span 이에요.'],
    code: `<p>떠나는 날 친구가 <i lang="fr">bon voyage</i>, 곧 즐거운 여행 되라고 했어요.</p>
<p><i>내일은 비가 올까?</i> 봄은 우산을 챙겼어요.</p>`,
    attrs: [['lang', '다른 언어일 때 그 언어', 'fr · en · ja'], ['class', '기울인 까닭을 나타내는 이름', 'term · thought']],
    parent: ['p', 'li', 'figcaption'], role: '없음',
    see: ['em', 'cite', 'dfn', 'attr-lang', 'css:font-style'],
    kw: '기울임 이탤릭 italic 외국어 아이콘',
  },
  {
    id: 'u', name: '<u>', ko: '밑줄 표시', cat: 'text', lv: 3, kind: 'el', box: 'inline',
    easy: '맞춤법이 틀린 낱말처럼, 말로 적지 않고 밑줄로만 표시해 둘 글에 써요. ins 도 밑줄로 보이지만 그쪽은 새로 더한 내용이라는 뜻이에요.',
    pro: 'HTML 표준은 u 를 말로 드러내지 않고 표시만 해 두는 주석에 쓰라고 해요. 맞춤법 틀림 표시, 중국어 글의 고유명사 표시가 대표적이에요. 기본 밑줄은 링크와 헷갈리기 쉬워서, 물결 밑줄이나 색으로 꾸밈을 바꾸는 것이 좋아요.',
    tips: ['밑줄 친 글은 링크로 오해받기 쉬우니 꼭 필요한 곳에만 써요.', '힘줘 읽는 말은 em, 작품 제목은 cite 처럼 더 알맞은 태그가 따로 있어요.', '꾸밈으로 밑줄만 긋고 싶다면 CSS 의 text-decoration 을 써요.'],
    code: `<p>여름의 메모: 제주에서 <u class="typo">몇일</u> 머물까?</p>`,
    css: `.typo { text-decoration: red wavy underline; }`,
    parent: ['p', 'li'], role: '없음',
    see: ['ins', 's', 'a', 'css:text-decoration'],
    kw: '밑줄 언더라인 underline 맞춤법 오타 물결',
  },
  {
    id: 's', name: '<s>', ko: '더는 맞지 않는 말', cat: 'text', lv: 2, kind: 'el', box: 'inline',
    easy: '할인 전 값처럼 이제는 맞지 않는 내용에 줄을 그어 보여 줘요. 문서를 고치면서 지운 내용이면 s 가 아니라 del 을 써요.',
    pro: 'HTML 표준은 s 를 더는 정확하지 않거나 관계없어진 내용에 쓰라고 해요. 문서를 고친 기록은 del 의 몫이에요. 브라우저는 줄을 그어 그리지만 화면 낭독기마다 알려 주는 정도가 달라서, 지난 값이라는 것을 글로도 적어 두면 좋아요.',
    tips: ['문서를 고친 기록이면 del, 지금은 맞지 않는 정보면 s 예요.', '‘정가’처럼 무슨 값인지 글로도 적어서 줄을 못 보는 사람도 알게 해요.', '꾸밈으로 줄만 긋고 싶다면 CSS 의 text-decoration: line-through 를 써요.'],
    code: `<p>제주 왕복 배표 <s>정가 120,000원</s> 이번 주만 99,000원</p>`,
    parent: ['p', 'li', 'td'], role: 'deletion',
    see: ['del', 'ins', 'css:text-decoration', 'old-strike'],
    kw: '취소선 가운데줄 strike strikethrough line-through 할인',
  },
  {
    id: 'mark', name: '<mark>', ko: '형광펜 표시', cat: 'text', lv: 2, kind: 'el', box: 'inline',
    easy: '형광펜을 칠하듯 지금 보는 사람에게 관련 있는 부분을 표시해요. 찾은 낱말처럼 그때 눈여겨볼 곳이라, 원래 중요한 내용을 뜻하는 strong 과 달라요.',
    pro: 'HTML 표준은 mark 를 다른 맥락과 관련이 있어서 참고하려고 칠한 글이라고 정해요. 찾기 결과 속 찾은 낱말, 인용문에서 옮긴 사람이 새로 짚어 주는 부분이 대표적이에요. 브라우저는 보통 노란 바탕에 검은 글자로 그려요.',
    tips: ['원래부터 중요한 내용이면 strong, 지금 눈여겨볼 곳이면 mark 예요.', '찾은 낱말을 칠할 때처럼 JS 로 그때그때 감싸 넣는 일이 많아요.', '칠한 색만으로는 뜻이 전해지지 않을 수 있으니 왜 칠했는지 글로도 알려 줘요.'],
    code: `<p>‘우산’으로 찾은 결과</p>
<ul>
  <li>준비물: <mark>우산</mark>, 충전기, 물병</li>
  <li>제주 여행: 비가 오니 <mark>우산</mark>을 챙겨요.</li>
</ul>`,
    parent: ['p', 'li', 'blockquote'], role: 'mark',
    see: ['strong', 'b', 'em', 'css:background-color', 'css:make-highlighter'],
    kw: '하이라이트 highlight 형광 검색어 칠하기 노란 바탕',
  },
  {
    id: 'small', name: '<small>', ko: '덧붙이는 말', cat: 'text', lv: 2, kind: 'el', box: 'inline',
    easy: '글씨를 작게 하는 태그가 아니라 덧붙이는 말을 표시해요. 저작권 표시, 법적 안내, 주의 사항처럼 본문에 곁들이는 짧은 글에 써요.',
    pro: 'HTML 표준은 small 을 덧붙이는 말(side comment)에 쓰라고 해요. 면책, 경고, 법적 제한, 저작권, 출처 같은 깨알 글씨가 그런 것이에요. em 이나 strong 의 뜻을 덜어 내지는 않아요. 여러 문단이나 목록처럼 긴 글에는 맞지 않고, 브라우저는 font-size: smaller 로 그려요.',
    tips: ['글씨만 작게 하려면 CSS 의 font-size 를 써요.', '여러 문단처럼 긴 글이 아니라 짧은 글에만 써요.', 'footer 의 저작권 표시에 자주 써요.'],
    code: `<p>제주 2박 3일 120,000원 <small>배표 포함</small></p>
<p><small>날씨에 따라 일정이 바뀔 수 있어요.</small></p>`,
    parent: ['p', 'footer', 'td'], role: '없음',
    see: ['footer', 'sub', 'sup', 'css:font-size'],
    kw: '작은 글씨 작은 글자 카피라이트 copyright 각주 깨알',
  },
  {
    id: 'span', name: '<span>', ko: '글 속 묶음', cat: 'text', lv: 1, kind: 'el', box: 'inline',
    easy: '뜻은 없이 글의 일부를 묶기만 해요. 묶은 부분에 class 를 붙여 CSS 로 꾸미거나 JS 로 고를 때 써요.',
    pro: 'span 은 그 자체로는 아무 뜻이 없는 인라인 묶음이에요. 줄 안에서 쓰는 div 라고 보면 되고, 접근성에서도 뜻이 없는 generic 으로 다뤄요. class, lang, dir 같은 공통 속성을 붙일 자리가 필요할 때 써요. 뜻이 맞는 태그가 있으면 그것을 먼저 써요.',
    tips: ['span 안에 div 나 p 같은 블록 요소를 넣지 않아요.', '눌러서 무언가를 하는 span 은 키보드로 쓸 수 없으니 button 을 써요.', '강조라면 strong, 날짜라면 time 처럼 뜻이 맞는 태그를 먼저 찾아봐요.'],
    code: `<p>오늘 서울은 <span class="temp">18도</span>, 맑음이에요.</p>`,
    css: `.temp {
  color: #b3400a;
  font-weight: 600;
}`,
    attrs: [['class', 'CSS 와 JS 가 고를 이름'], ['lang', '이 부분만 다른 언어일 때', 'en · ja'], ['dir', '글 방향', 'ltr · rtl · auto']],
    parent: ['p', 'a', 'button', 'li'], role: '없음',
    see: ['div', 'attr-class', 'strong', 'idea-block-inline', 'css:sel-class', 'vs-span-div'],
    kw: '스팬 인라인 감싸기 묶기 글자색 일부만',
  },
  {
    id: 'br', name: '<br>', ko: '줄바꿈', cat: 'text', lv: 1, kind: 'el', box: 'inline', void: true,
    easy: '그 자리에서 줄을 바꿔요. 주소나 시처럼 줄이 바뀌는 것이 내용의 일부일 때만 쓰고, 빈칸을 띄우는 데는 쓰지 않아요.',
    pro: 'HTML 표준은 br 을 시나 주소처럼 줄바꿈이 내용의 일부인 곳에만 쓰라고 해요. 생각의 덩어리를 나누려면 p 를, 위아래 사이를 띄우려면 CSS 의 margin 을 써요. 닫는 태그가 없는 빈 요소이고, <br> 과 <br /> 은 같아요.',
    tips: ['br 을 겹쳐 빈 줄을 만들지 말고 CSS 의 margin 으로 띄워요.', '사용자가 적은 글의 줄바꿈은 br 을 끼우는 대신 white-space: pre-line 으로 살릴 수 있어요.', '닫는 태그가 없어요.'],
    code: `<p>숙소 주소<br>
제주시 바람길 12, 2층</p>
<p>비 그친 아침<br>
우산을 접고 길을 나서요</p>`,
    parent: ['p', 'address', 'td'], role: '없음',
    see: ['wbr', 'p', 'address', 'pre', 'css:white-space', 'vs-br-p', 'make-lyrics'],
    kw: '줄바꿈 엔터 개행 다음 줄 newline',
  },
  {
    id: 'wbr', name: '<wbr>', ko: '끊어도 되는 자리', cat: 'text', lv: 3, kind: 'el', box: 'inline', void: true,
    easy: '긴 주소나 낱말에서 줄을 바꿔도 되는 자리를 알려 줘요. 자리가 모자랄 때만 그곳에서 줄이 바뀌고, 넉넉하면 아무 일도 없어요.',
    pro: 'wbr 은 줄바꿈 기회(line break opportunity)를 하나 만들어요. 줄이 넘칠 때만 그 자리에서 끊기고, 끊겨도 하이픈은 붙지 않아요. 띄어쓰기 없이 이어지는 긴 주소, 파일 이름, 코드 이름에 알맞아요. 닫는 태그가 없는 빈 요소예요.',
    tips: ['끊긴 자리에 하이픈(-)을 보이고 싶으면 wbr 대신 &shy; 를 넣어요.', '아무 곳에서나 끊어도 되면 CSS 의 overflow-wrap: anywhere 가 더 편해요.', '주소는 빗금(/) 뒤처럼 끊어도 읽기 쉬운 자리에 넣어요.'],
    code: `<p class="narrow">
  wbr 없이: jeju_trip_2026_12_10_rainy_morning.jpg
</p>
<p class="narrow">
  wbr 넣고: jeju_trip_<wbr>2026_12_10_<wbr>rainy_morning.jpg
</p>`,
    css: `.narrow {
  width: 12em;
  border: 1px dashed #9aa5e8;
}`,
    parent: ['p', 'a', 'td'], role: '없음',
    see: ['br', 'css:overflow-wrap', 'css:word-break', 'css:hyphens', 'old-nobr'],
    kw: '줄바꿈 기회 긴 주소 긴 단어 넘침 URL 끊기',
  },
  {
    id: 'code', name: '<code>', ko: '코드 조각', cat: 'text', lv: 2, kind: 'el', box: 'inline',
    easy: '글 속에 컴퓨터 코드를 적을 때 써요. 누르는 키는 kbd, 프로그램이 낸 결과는 samp, 변수 이름은 var 로 나눠 적어요.',
    pro: 'code 는 요소 이름, 파일 이름, 프로그램 조각처럼 컴퓨터가 알아보는 글을 나타내요. 여러 줄 코드는 pre 안에 code 를 넣어 띄어쓰기와 줄바꿈을 살려요. 어떤 언어인지는 class="language-css" 처럼 적는 것이 관례예요. 브라우저는 고정폭 글꼴(monospace)로 그리고, 접근성 역할은 code 예요.',
    tips: ['코드 속 < 와 & 는 태그나 문자 참조로 읽히지 않게 &lt; 와 &amp; 로 바꿔 적어요.', 'font-family 를 monospace 하나만 두면 글자가 작게 그려질 수 있으니 앞에 글꼴 이름을 함께 적어요.', 'code 만으로는 줄바꿈이 살지 않으니 여러 줄이면 pre 로 감싸요.'],
    code: `<p>글자색은 <code>color</code> 속성으로 바꿔요.</p>
<pre><code class="language-css">.rain {
  color: #3451c6;
}</code></pre>`,
    parent: ['p', 'pre', 'li'], role: 'code',
    see: ['pre', 'kbd', 'samp', 'var', 'idea-entity', 'css:font-family'],
    kw: '코드 블록 인라인 코드 고정폭 모노스페이스 소스 코드',
  },
  {
    id: 'kbd', name: '<kbd>', ko: '키보드 입력', cat: 'text', lv: 2, kind: 'el', box: 'inline',
    easy: '사용자가 누르는 키나 넣는 말을 표시해요. 프로그램 코드는 code, 프로그램이 내놓는 글은 samp 로 나눠 적어요.',
    pro: 'kbd 는 사용자의 입력을 나타내요. 주로 키보드 입력이지만 말로 하는 명령 같은 다른 입력에도 써요. 키 조합은 바깥 kbd 안에 키마다 kbd 를 넣어 적어요. 화면에 다시 찍혀 나온 입력은 samp 안에 kbd 를 넣어요. 브라우저는 고정폭 글꼴로 그려요.',
    tips: ['키마다 kbd 로 감싸고 CSS 로 테두리를 주면 자판의 키처럼 보여요.', '운영체제마다 누르는 키가 다르면 둘 다 적어 줘요.', '메뉴에서 고르는 항목은 kbd 안에 samp 를 넣어 적기도 해요.'],
    code: `<p>복사는 <kbd><kbd>Ctrl</kbd> + <kbd>C</kbd></kbd>,
  붙여 넣기는 <kbd><kbd>Ctrl</kbd> + <kbd>V</kbd></kbd> 예요.</p>`,
    css: `kbd kbd {
  padding: 1px 6px;
  border: 1px solid #9aa5e8;
  border-radius: 4px;
  background: #eef0ff;
}`,
    parent: ['p', 'li', 'samp'], child: ['kbd', 'samp'], role: '없음',
    see: ['code', 'samp', 'var', 'attr-accesskey', 'css:make-keycap', 'make-keyboard-table'],
    kw: '단축키 키보드 키 자판 키 조합 Ctrl 입력',
  },
  {
    id: 'samp', name: '<samp>', ko: '프로그램이 낸 글', cat: 'text', lv: 3, kind: 'el', box: 'inline',
    easy: '프로그램이나 컴퓨터가 내놓은 글을 표시해요. 사람이 넣는 입력은 kbd, 프로그램 코드는 code 로 나눠 적어요.',
    pro: 'samp 는 다른 프로그램이나 시스템이 내놓은 출력의 예나 옮긴 글을 나타내요. 오류 메시지, 터미널에 찍힌 결과 같은 것이에요. 여러 줄이면 pre 안에 넣고, 출력 속에 다시 찍혀 나온 사용자 입력은 samp 안에 kbd 로 적어요. 브라우저는 고정폭 글꼴로 그려요.',
    tips: ['오류 메시지를 그대로 옮길 때 쓰면 설명 글과 구분돼서 읽기 쉬워요.', '여러 줄 출력은 pre 로 감싸야 줄바꿈이 살아요.'],
    code: `<p>저장하면 <samp>여행 기록을 저장했어요.</samp> 라는 글이 떠요.</p>
<pre><samp>도시를 적으세요: <kbd>제주</kbd>
제주는 흐림, 18도예요.</samp></pre>`,
    parent: ['p', 'pre'], child: ['kbd'], role: '없음',
    see: ['kbd', 'code', 'var', 'pre'],
    kw: '출력 결과 콘솔 터미널 메시지 샘플',
  },
  {
    id: 'var', name: '<var>', ko: '변수 이름', cat: 'text', lv: 3, kind: 'el', box: 'inline',
    easy: '수식이나 프로그램에 나오는 변수 이름을 표시해요. 코드 조각 전체는 code, 누르는 키는 kbd, 프로그램이 낸 글은 samp 예요.',
    pro: 'var 는 수식이나 프로그래밍의 변수, 상수를 가리키는 이름, 함수의 매개변수를 나타내요. 글 속에서 바꿔 넣을 자리를 나타낼 때도 써요. 브라우저는 font-style: italic 으로 그려요. 복잡한 수식은 var 로 엮기보다 MathML(math 태그)로 적는 것이 알맞아요.',
    tips: ['수학의 변수처럼 기울여 쓰는 관례를 따를 때는 i 가 아니라 var 를 써요.', '아래첨자가 붙는 변수는 var 안에 sub 를 넣어 적어요.', '이름이 같아도 JS 의 var 와는 아무 관계가 없어요.'],
    code: `<p>여행 경비는 <var>하루 경비</var> × <var>날수</var> 로 셈해요.</p>
<p>원의 넓이는 π<var>r</var><sup>2</sup> 이에요.</p>`,
    parent: ['p', 'code', 'pre'], role: '없음',
    see: ['code', 'kbd', 'samp', 'math', 'js:var'],
    kw: '변수 수식 수학 매개변수 자리 표시',
  },
  {
    id: 'sub', name: '<sub>', ko: '아래첨자', cat: 'text', lv: 2, kind: 'el', box: 'inline',
    easy: 'H₂O 의 2처럼 글자 아래쪽에 작게 붙는 글자를 적어요. 위쪽에 붙는 글자는 sup 이에요.',
    pro: 'sub 는 화학식이나 수식의 아래첨자처럼 뜻이 있는 표기 관례에만 써요. 보기 좋게 내리려고 쓰지는 않아요. 브라우저는 vertical-align: sub 와 font-size: smaller 로 그려요. 접근성 역할은 subscript 예요.',
    tips: ['첨자 때문에 줄 사이가 벌어지면 CSS 로 sub 에 line-height: 0 을 줘요.', '복잡한 수식은 math 태그로 적어요.', '꾸밈으로 글자를 내리기만 하려면 CSS 의 vertical-align 을 써요.'],
    code: `<p>물은 H<sub>2</sub>O, 이산화탄소는 CO<sub>2</sub> 예요.</p>
<p><var>x</var><sub>1</sub> 과 <var>x</var><sub>2</sub> 를 더해요.</p>`,
    parent: ['p', 'td', 'var'], role: 'subscript',
    see: ['sup', 'small', 'math', 'css:vertical-align'],
    kw: '아래첨자 밑첨자 화학식 subscript 첨자',
  },
  {
    id: 'sup', name: '<sup>', ko: '위첨자', cat: 'text', lv: 2, kind: 'el', box: 'inline',
    easy: '제곱을 나타내는 2처럼 글자 위쪽에 작게 붙는 글자를 적어요. 아래쪽에 붙는 글자는 sub 예요.',
    pro: 'sup 은 거듭제곱, 각주 번호, 몇몇 언어의 줄임 표기처럼 뜻이 있는 표기 관례에만 써요. 브라우저는 vertical-align: super 와 font-size: smaller 로 그려요. 접근성 역할은 superscript 예요. 각주 번호는 sup 안에 각주로 가는 링크를 넣으면 편해요.',
    tips: ['첨자 때문에 줄 사이가 벌어지면 CSS 로 sup 에 line-height: 0 을 줘요.', '꾸밈으로 글자를 올리기만 하려면 CSS 의 vertical-align 을 써요.', '복잡한 수식은 math 태그로 적어요.'],
    code: `<p>숙소 방의 넓이는 20 m<sup>2</sup> 예요.</p>
<p>내일은 비가 와요.<sup><a href="#note1">1</a></sup></p>
<p id="note1"><small>1. 오늘 저녁 6시 예보예요.</small></p>`,
    parent: ['p', 'td', 'li'], role: 'superscript',
    see: ['sub', 'small', 'math', 'a', 'css:vertical-align', 'make-footnote'],
    kw: '위첨자 윗첨자 제곱 지수 각주 superscript',
  },
  {
    id: 'abbr', name: '<abbr>', ko: '줄임말', cat: 'text', lv: 2, kind: 'el', box: 'inline',
    easy: '줄임말을 표시하고 title 에 원래 말을 적어요. 이 자리에서 낱말의 뜻을 풀어 준다면 abbr 이 아니라 dfn 을 써요.',
    pro: 'title 이 있으면 그 값이 줄이기 전의 말이 되고, 마우스를 올리면 도움말로 떠요. 하지만 휴대폰이나 키보드로는 title 을 보기 어려우니, 처음 나올 때 본문에 풀어 쓰는 것이 가장 확실해요. 브라우저는 title 이 있는 abbr 에 점선 밑줄을 그어요.',
    tips: ['처음 나올 때 ‘HTML(HyperText Markup Language)’처럼 본문에 풀어 써 줘요.', 'acronym 은 이제는 쓰지 않으니 줄임말은 모두 abbr 로 적어요.', 'title 에는 줄이기 전의 말만 적고 다른 설명은 넣지 않아요.'],
    code: `<p><abbr title="HyperText Markup Language">HTML</abbr> 로 뼈대를 세우고
  <abbr title="Cascading Style Sheets">CSS</abbr> 로 꾸며요.</p>`,
    attrs: [['title', '줄이기 전의 말', 'HyperText Markup Language']],
    parent: ['p', 'dfn', 'td'], role: '없음',
    see: ['dfn', 'attr-title', 'idea-a11y', 'old-acronym'],
    kw: '약어 약자 줄임 두문자어 acronym 풀네임 툴팁',
  },
  {
    id: 'cite', name: '<cite>', ko: '작품 제목', cat: 'text', lv: 3, kind: 'el', box: 'inline',
    easy: '책, 영화, 노래 같은 작품의 제목을 표시해요. 남의 말을 옮기는 q 나 blockquote 와 달리 제목만 감싸요.',
    pro: 'HTML 표준은 cite 를 작품의 제목에 쓰라고 해요. 책, 글, 시, 노래, 영화, 게임, 그림, 전시, 프로그램이 모두 작품이에요. 사람 이름은 작품 제목이 아니라서 cite 로 감싸지 않아요. 브라우저는 font-style: italic 으로 그려요.',
    tips: ['q 와 blockquote 의 cite 속성은 출처 주소를 적는 칸이라 cite 태그와 다른 것이에요.', '말한 사람의 이름은 cite 로 감싸지 않고 그냥 글로 적어요.', '인용문 아래에 출처를 달 때는 figure 와 figcaption 안에 cite 를 넣어요.'],
    code: `<p>봄이 가장 좋아하는 책은 <cite>비 오는 날의 제주</cite>예요.</p>
<figure>
  <blockquote>길을 잃어야 새 길을 만나요.</blockquote>
  <figcaption>나래, <cite>나의 여행 기록</cite></figcaption>
</figure>`,
    parent: ['p', 'figcaption', 'li'], role: '없음',
    see: ['q', 'blockquote', 'figcaption', 'em', 'i', 'make-quote-block'],
    kw: '출처 책 제목 영화 제목 작품명 인용',
  },
  {
    id: 'q', name: '<q>', ko: '짧은 인용', cat: 'text', lv: 3, kind: 'el', box: 'inline',
    easy: '문장 안에 남의 말을 짧게 옮길 때 써요. 브라우저가 따옴표를 붙여 주고, 문단처럼 긴 인용은 blockquote, 작품 제목은 cite 를 써요.',
    pro: 'q 는 다른 곳에서 가져온 짧은 인용을 글 속에 넣어요. 따옴표는 브라우저가 ::before 와 ::after 로 붙이니 직접 적지 않아요. 따옴표의 꼴은 CSS 의 quotes 로 바꿀 수 있어요. cite 속성에 출처 주소를 적을 수 있지만 화면에는 보이지 않아요.',
    tips: ['따옴표를 직접 적으면 두 번 찍혀요.', '여러 문장이 이어지는 긴 인용은 blockquote 로 따로 떼어 적어요.', '빈정거리는 말처럼 인용이 아닌 곳에는 q 를 쓰지 않아요.'],
    code: `<p>가람이 <q>비 그친 제주 바다가 제일 예뻐요</q> 라고 했어요.</p>`,
    attrs: [['cite', '인용한 곳의 주소 (화면에는 안 보여요)']],
    parent: ['p', 'li', 'td'], role: '없음',
    see: ['blockquote', 'cite', 'css:quotes', 'css:before', 'attr-cite'],
    kw: '인용 따옴표 큰따옴표 인용문 quote 말 옮기기',
  },
  {
    id: 'dfn', name: '<dfn>', ko: '뜻을 푸는 낱말', cat: 'text', lv: 3, kind: 'el', box: 'inline',
    easy: '글에서 뜻을 풀어 주는 낱말을 표시해요. 줄임말임을 알리는 abbr 과 달리, 바로 이 자리에서 그 낱말을 정의한다는 뜻이에요.',
    pro: 'dfn 은 낱말이 정의되는 자리를 나타내고, 가장 가까운 문단이나 정의 목록의 짝, 구역 안에 그 뜻이 있어야 해요. 정의하는 낱말은 title 이 있으면 그 값이에요. 안에 title 있는 abbr 하나만 있으면 그 title, 아니면 글자 그대로예요. 브라우저는 기울여 그리고, 접근성 역할은 term 이에요.',
    tips: ['낱말이 나올 때마다 감싸지 않고, 뜻을 풀어 주는 한 곳에만 써요.', 'id 를 붙여 두면 다른 곳에서 링크로 그 정의를 가리킬 수 있어요.', '정의 목록(dl)에서는 dt 안에 dfn 을 넣기도 해요.'],
    code: `<p><dfn id="def-jangma">장마</dfn>는 여름철에 여러 날 이어서 비가 오는 때예요.</p>
<p>제주는 보통 6월에 <a href="#def-jangma">장마</a>가 시작돼요.</p>`,
    attrs: [['title', '정의하는 낱말 (안의 글자와 다를 때)'], ['id', '정의를 링크로 가리킬 때 쓰는 이름']],
    parent: ['p', 'dt', 'li'], child: ['abbr'], role: 'term',
    see: ['abbr', 'dl', 'dt', 'i'],
    kw: '정의 용어 용어 정의 낱말 풀이 term 개념어',
  },
  {
    id: 'time', name: '<time>', ko: '날짜와 시각', cat: 'text', lv: 2, kind: 'el', box: 'inline',
    easy: '날짜나 시각을 사람이 읽는 글로 보여 주면서, datetime 에는 컴퓨터가 읽는 꼴로 적어 둬요. 날짜나 시각이 아닌 값은 data 를 써요.',
    pro: 'datetime 에는 정해진 꼴로 적어요. 날짜는 2026-12-10, 시각은 19:30, 걸리는 시간은 PT2H 처럼 적어요. 시간대까지 적으려면 2026-12-10T19:30+09:00 처럼 써요. datetime 이 없으면 요소 안의 글자가 그 꼴을 따라야 해요. 프로그램이 이 값을 읽어 쓸 수 있고, 접근성 역할은 time 이에요.',
    tips: ['보이는 글은 ‘다음 주 목요일’처럼 자유롭게 써도 datetime 은 꼭 정해진 꼴로 적어요.', '달과 날은 2026-12-05 처럼 두 자리로 적어요.', '날짜와 시각을 함께 적을 때는 2026-12-10T19:30 처럼 사이에 T 를 넣어요.'],
    code: `<p>제주 여행은 <time datetime="2026-12-10">12월 10일</time>에 떠나요.</p>
<p>모임은 <time datetime="19:30">저녁 7시 30분</time>이에요.</p>
<p>바닷가 걷기는 <time datetime="PT2H">두 시간</time> 걸려요.</p>`,
    attrs: [['datetime', '컴퓨터가 읽는 날짜와 시각', '2026-12-10 · 19:30 · PT2H']],
    parent: ['p', 'li', 'td'], role: 'time',
    see: ['data', 'input-date', 'js:date-new', 'js:intl-date-time-format', 'attr-datetime', 'make-diary', 'make-terms-page'],
    kw: '날짜 시간 일시 기간 예약일 마감일',
  },
  {
    id: 'data', name: '<data>', ko: '기계가 읽는 값', cat: 'text', lv: 3, kind: 'el', box: 'inline',
    easy: '사람이 읽는 글을 보여 주면서 value 에는 기계가 읽는 값을 따로 적어 둬요. 날짜나 시각이라면 data 대신 time 을 써요.',
    pro: 'data 는 내용과 함께 value 에 기계가 읽는 꼴의 값을 담고, value 는 꼭 적어야 해요. 상품 번호나 꾸밈 없는 숫자처럼 프로그램이 정렬하고 셈할 값을 넣어요. JS 에서는 el.value 로 읽어요. 이름이 비슷한 data-* 속성과는 다른 것이에요.',
    tips: ['보이는 글은 ‘120,000원’, value 는 쉼표 없는 120000 처럼 기계가 읽기 쉽게 적어요.', '정렬이나 셈은 보이는 글이 아니라 value 를 읽어서 해요.', '요소에 숨은 값을 붙이기만 하려면 data-* 속성이 더 알맞아요.'],
    code: `<ul>
  <li>배표 <data value="60000">60,000원</data></li>
  <li>숙소 <data value="45000">45,000원</data></li>
  <li>먹거리 <data value="15000">15,000원</data></li>
</ul>`,
    attrs: [['value', '기계가 읽는 값 (꼭 적어요)', '120000 · A-01']],
    parent: ['p', 'li', 'td'], role: '없음',
    see: ['time', 'attr-data', 'attr-value', 'js:dataset'],
    kw: '데이터 값 상품 번호 가격 정렬 기계 판독',
  },
  {
    id: 'del', name: '<del>', ko: '지운 내용', cat: 'text', lv: 2, kind: 'el', box: 'inline',
    easy: '문서를 고치면서 지운 내용을 표시해요. 지금은 맞지 않는 정보를 보여 주는 s 와 달리, 고친 기록을 남길 때 써요.',
    pro: 'del 은 문서에서 지운 부분을 나타내고, 짝인 ins 와 함께 고친 기록을 보여 줘요. datetime 에 고친 때를, cite 에 까닭을 적은 문서 주소를 적을 수 있어요. 글 속에서도 쓰고 문단이나 목록을 통째로 감쌀 수도 있어요. 브라우저는 줄을 그어 그리고, 접근성 역할은 deletion 이에요.',
    tips: ['할인 전 값처럼 지금은 맞지 않는 정보는 del 이 아니라 s 예요.', '화면 낭독기마다 지운 것을 알려 주는 정도가 달라서, 꼭 필요하면 글로도 적어요.', 'datetime 은 2026-12-10 처럼 날짜만 적거나, 시각까지 적으려면 +09:00 같은 시간대를 붙여요.'],
    code: `<p>내일 제주 날씨는
  <del datetime="2026-12-10">맑음</del>
  <ins datetime="2026-12-10">비</ins>예요.</p>`,
    attrs: [['datetime', '지운 때', '2026-12-10 · 2026-12-10T09:00+09:00'], ['cite', '고친 까닭을 적은 문서의 주소']],
    parent: ['p', 'li', 'td'], role: 'deletion',
    see: ['ins', 's', 'time', 'css:text-decoration', 'old-strike', 'make-notice-page'],
    kw: '삭제 취소선 고친 기록 수정 이력 변경 내역',
  },
  {
    id: 'ins', name: '<ins>', ko: '더한 내용', cat: 'text', lv: 2, kind: 'el', box: 'inline',
    easy: '문서를 고치면서 새로 넣은 내용을 표시해요. u 도 밑줄로 보이지만, ins 는 고친 기록이라는 뜻이 있어요.',
    pro: 'ins 는 문서에 더한 부분을 나타내고, 짝인 del 과 함께 고친 기록을 보여 줘요. datetime 에 고친 때를, cite 에 까닭을 적은 문서 주소를 적어요. 문단 여러 개를 통째로 감쌀 수도 있어요. 브라우저는 밑줄을 그어 그리고, 접근성 역할은 insertion 이에요.',
    tips: ['밑줄이 링크로 오해받을 수 있으니 CSS 로 바탕색을 주는 것도 좋아요.', '고친 기록이 아니라 꾸밈으로 밑줄만 필요하면 CSS 의 text-decoration 을 써요.', '바꾼 것을 보여 줄 때는 del 다음에 ins 를 두면 읽기 쉬워요.'],
    code: `<p>준비물: 충전기, 물병, <ins>우산</ins></p>
<ins datetime="2026-12-10">
  <p>비 소식이 있어서 우산을 더했어요.</p>
</ins>`,
    attrs: [['datetime', '더한 때', '2026-12-10'], ['cite', '고친 까닭을 적은 문서의 주소']],
    parent: ['p', 'li', 'td'], role: 'insertion',
    see: ['del', 'u', 's', 'css:text-decoration', 'make-notice-page', 'make-changelog'],
    kw: '추가 삽입 밑줄 고친 기록 수정 이력 변경 내역',
  },
  {
    id: 'ruby', name: '<ruby>', ko: '읽는 소리 달기', cat: 'text', lv: 3, kind: 'el', box: 'inline',
    easy: '한자 위에 읽는 소리를 작게 달아요. 이렇게 단 글을 루비라고 하고, 소리는 rt 에, 루비를 못 그릴 때 보일 괄호는 rp 에 적어요.',
    pro: 'ruby 는 밑글에 루비 주석(ruby annotation)이라는 짧은 글을 붙이는 틀이에요. 동아시아 글에서 읽는 법이나 뜻을 달 때 주로 써요. 밑글과 rt 를 번갈아 적으면 글자마다 달리고, 낱말 뒤에 rt 하나를 두면 낱말 전체에 달려요. rb 와 rtc 는 이제는 쓰지 않아요.',
    tips: ['rp 로 괄호를 넣어 두면 루비를 못 그리는 곳에서도 漢字(한자)처럼 읽혀요.', 'rt 는 소리를 달 글자나 낱말의 바로 뒤에 둬요.'],
    code: `<p><ruby>漢<rt>한</rt>字<rt>자</rt></ruby>는 뜻을 담은 글자예요.</p>
<p><ruby>濟州<rp>(</rp><rt>제주</rt><rp>)</rp></ruby>로 여행을 가요.</p>`,
    parent: ['p', 'li', 'td'], child: ['rt', 'rp'], role: '없음',
    see: ['rt', 'rp', 'attr-lang', 'css:ruby-position', 'css:display-ruby'],
    kw: '루비 후리가나 읽는 법 발음 표기 한자 음 독음',
  },
  {
    id: 'rt', name: '<rt>', ko: '위에 다는 소리', cat: 'text', lv: 3, kind: 'el', box: 'etc',
    easy: 'ruby 안에서 밑글 위에 작게 보일 읽는 소리를 적어요. 괄호만 담는 rp 와 달리, 실제로 화면에 보이는 소리예요.',
    pro: 'rt 는 루비 주석의 글 부분이고, 바로 앞의 밑글에 달려요. 닫는 태그는 뒤에 rt 나 rp 가 오거나 ruby 가 끝나면 빼도 돼요. 브라우저는 밑글 위에 작은 글씨로 그려요.',
    tips: ['rt 는 ruby 안에서만 써요.', '닫는 태그를 빼도 되지만, 적어 두는 편이 덜 헷갈려요.', '소리 글의 색이나 크기는 rt 를 골라 CSS 로 바꿔요.'],
    code: `<p><ruby>江<rt>강</rt>陵<rt>릉</rt></ruby>은 바다가 가까운 도시예요.</p>`,
    css: `rt { color: #b3400a; }`,
    parent: ['ruby'], role: '없음',
    see: ['ruby', 'rp', 'css:font-size'],
    kw: '루비 텍스트 후리가나 윗주 읽는 소리 발음',
  },
  {
    id: 'rp', name: '<rp>', ko: '대신 보일 괄호', cat: 'text', lv: 3, kind: 'el', box: 'hidden',
    easy: '루비(한자 위에 단 소리)를 그리지 못하는 브라우저에서만 보일 괄호를 적어요. 루비를 그리는 브라우저에서는 숨겨지고 rt 의 소리만 위에 보여요.',
    pro: 'rp 는 rt 앞뒤에 하나씩 두는 대체 글이에요. 루비를 그리는 브라우저는 rp 를 display: none 으로 숨겨요. 못 그리는 곳에서는 漢字(한자)처럼 괄호 안에 소리가 보여요.',
    tips: ['요즘 주요 브라우저는 모두 루비를 그려서 rp 가 보일 일은 드물어요.', 'rp 안에는 괄호처럼 짧은 글만 넣어요.', 'rt 의 바로 앞과 바로 뒤에 하나씩 둬요.'],
    code: `<p>
  그릴 때: <ruby>漢字<rp>(</rp><rt>한자</rt><rp>)</rp></ruby>
</p>
<p class="plain">
  못 그릴 때: <ruby>漢字<rp>(</rp><rt>한자</rt><rp>)</rp></ruby>
</p>`,
    css: `/* 루비를 못 그리는 브라우저에서 보이는 모습을 흉내 내요 */
.plain ruby, .plain rt, .plain rp {
  display: inline;
  font-size: inherit;
}`,
    parent: ['ruby'], role: '없음',
    see: ['ruby', 'rt', 'css:display'],
    kw: '루비 괄호 대체 글 후리가나',
  },
  {
    id: 'bdi', name: '<bdi>', ko: '글 방향 떼어 놓기', cat: 'text', lv: 3, kind: 'el', box: 'inline',
    easy: '아랍어처럼 오른쪽에서 왼쪽으로 쓰는 글이 섞여도 주변 글의 차례가 흐트러지지 않게 떼어 놓아요. 방향을 dir 로 억지로 정하는 bdo 와 달리, 브라우저가 안의 글을 보고 알아서 정해요.',
    pro: 'bdi 는 안의 글을 양방향 글 처리에서 따로 떼어(isolate) 둘레 글의 순서가 흐트러지지 않게 해요. dir 의 기본값이 auto 라서 안의 첫 강한 방향 글자로 방향을 정하고, 부모의 dir 을 물려받지 않아요. 사용자 이름이나 검색어처럼 어떤 언어가 들어올지 모르는 글에 알맞아요.',
    tips: ['아랍어 이름 바로 뒤에 숫자가 오면 순서가 뒤바뀌기 쉬워서 특히 쓸모 있어요.', 'span 에 dir="auto" 를 주어도 비슷하게 떼어 놓을 수 있어요.', '사용자가 적은 이름을 목록으로 보여 줄 때 챙겨 두면 좋아요.'],
    code: `<p>여행 후기를 쓴 사람</p>
<ul>
  <li><bdi>나래</bdi>: 3개</li>
  <li><bdi>إيان</bdi>: 2개</li>
  <li>إيان: 2개 (bdi 없이)</li>
</ul>`,
    attrs: [['dir', '글 방향 (안 적으면 auto)', 'auto · ltr · rtl']],
    parent: ['li', 'p', 'td'], role: '없음',
    see: ['bdo', 'attr-dir', 'attr-lang', 'css:direction'],
    kw: '양방향 아랍어 히브리어 RTL 오른쪽에서 왼쪽 isolate 글 방향',
  },
  {
    id: 'bdo', name: '<bdo>', ko: '글 방향 덮어쓰기', cat: 'text', lv: 3, kind: 'el', box: 'inline',
    easy: '글자를 놓는 방향을 dir 로 억지로 정해요. 안의 글을 보고 방향을 알아서 정하는 bdi 와 달리, 브라우저의 판단을 무시하고 그대로 따르게 해요.',
    pro: 'bdo 는 유니코드 양방향 알고리즘을 덮어써요(override). 안의 글자를 dir 이 정한 방향으로 한 글자씩 늘어놓아요. dir 은 꼭 적어야 하고 ltr 이나 rtl 만 쓸 수 있어요. 글자를 보이는 차례대로 저장한 옛 자료를 바르게 보여 줄 때처럼 드문 경우에 써요.',
    tips: ['다른 요소의 dir="rtl" 은 줄의 방향만 바꾸고, 글자 차례까지 뒤집는 것은 bdo 예요.', '방향을 몰라서 생기는 문제라면 bdo 가 아니라 bdi 를 써요.', 'dir="auto" 는 bdo 에 쓸 수 없어요.'],
    code: `<p>그대로: 나의 여행 기록</p>
<p>거꾸로: <bdo dir="rtl">나의 여행 기록</bdo></p>`,
    attrs: [['dir', '글자를 놓을 방향 (꼭 적어요)', 'ltr · rtl']],
    parent: ['p', 'li'], role: '없음',
    see: ['bdi', 'attr-dir', 'css:direction'],
    kw: '양방향 오버라이드 override 글 방향 RTL 뒤집기',
  },
] satisfies HtmlEntry[]

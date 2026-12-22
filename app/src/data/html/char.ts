// 특수 문자: 자판에 없거나 태그로 읽히는 글자를 적는 법. 글자마다 [적는 법, 뜻, 번호] 를 적어요
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'char-nbsp', name: '&nbsp;', ko: '안 나뉘는 빈칸', cat: 'entity', lv: 2, kind: 'char',
    easy: '보통 빈칸과 똑같이 보이지만, 여기서는 줄이 나뉘지 않아요. 숫자와 단위처럼 떨어지면 어색한 짝을 붙여 둘 때 써요.',
    pro: 'U+00A0 글자예요. 보통 빈칸은 여러 개가 하나로 줄어들지만 이 빈칸은 적은 만큼 그대로 남아요. JS 의 trim() 과 정규식의 \\s 는 이 글자도 빈칸으로 봐요. 그렇지만 보통 빈칸과는 다른 글자라서 === 로 견주거나 split(\' \') 로 나누면 걸리지 않아요.',
    tips: ['사이를 벌리려고 여러 개를 늘어놓지 않아요. 간격은 CSS 의 margin 이나 gap 으로 줘요.', '다른 곳에서 복사해 온 글이 이상하게 안 찾아지면, 보통 빈칸 대신 이 글자가 섞였는지 봐요.'],
    code: `<p class="note">기온 18 도</p>
<p class="note">기온 18&nbsp;도</p>`,
    css: `.note {
  width: 4em;
  padding: 8px 12px;
  background: #dbe1ff;
  font-size: 20px;
}`,
    attrs: [['&nbsp;', '안 나뉘는 빈칸', '&#160;']],
    see: ['idea-entity', 'char-spaces', 'char-zero-width', 'idea-whitespace', 'css:white-space', 'css:space-nowrap'],
    kw: '공백 띄어쓰기 여러칸 줄바꿈 금지 엔비에스피 non-breaking space 빈칸 넣기 스페이스',
  },
  {
    id: 'char-lt-gt', name: '&lt; · &gt;', ko: '꺾쇠 글자 < >', cat: 'entity', lv: 2, kind: 'char',
    easy: '꺾쇠를 태그가 아니라 글자로 보이게 적는 법이에요. 화면에 태그 이름이나 부등호를 그대로 보여 줄 때 써요.',
    pro: '브라우저는 < 바로 뒤에 영문자가 오면 태그가 시작된다고 봐요. 그래서 a<b 라고 적으면 <b 부터 화면에서 사라져요. 뒤가 빈칸이나 숫자면 글자로 남고, 글 속의 > 는 그냥 적어도 괜찮아요. lt 는 less than(보다 작다), gt 는 greater than(보다 크다)을 줄인 이름이에요.',
    tips: ['사용자가 쓴 글을 innerHTML 로 넣으면 태그로 읽혀서 위험해요. textContent 로 넣으면 꺾쇠도 글자로만 보여요.', 'textContent 로 넣을 글은 미리 바꾸지 않아요. &lt; 로 바꿔 넣으면 화면에도 &lt; 가 그대로 보여요.'],
    code: `<p class="tag">&lt;b&gt;제주&lt;/b&gt;</p>
<p class="tag"><b>제주</b></p>`,
    css: `.tag {
  margin: 0;
  color: #3451c6;
  font-size: 36px;
}`,
    attrs: [['&lt;', '< 여는 꺾쇠, 보다 작다', '&#60;'], ['&gt;', '> 닫는 꺾쇠, 보다 크다', '&#62;']],
    see: ['idea-entity', 'char-amp', 'char-compare', 'pre', 'code', 'js:text-content', 'js:inner-html', 'js:make-escape-html'],
    kw: '부등호 꺾쇠 괄호 태그 글자로 보이기 태그 그대로 보여주기 less than greater than 작다 크다 이스케이프 코드 보여주기',
  },
  {
    id: 'char-amp', name: '&amp;', ko: '앤드 기호 &', cat: 'entity', lv: 2, kind: 'char',
    easy: '앤드 기호를 글자로 보이게 적는 법이에요. & 는 특수 문자를 시작하는 글자라서, 그냥 적으면 뒤의 글자까지 바뀔 때가 있어요.',
    pro: 'copy, reg, times, lt 처럼 오래된 이름은 뒤에 ; 이 없어도 바뀌어요. 그래서 글에 ?city=jeju&copy=2 를 그냥 적으면 &copy 가 © 로 보여요. 속성 값 안에서는 이름 뒤에 = 나 영문자, 숫자가 이어지면 바꾸지 않아요. 어디서든 &amp; 로 적으면 헷갈릴 일이 없어요.',
    tips: ['화면에 &lt; 나 &amp; 가 그대로 보이면 두 번 바꾼 거예요. 바꾸는 일은 한 번만 해요.', '주소에 넣을 값 안의 & 는 %26 으로 적어요. JS 의 encodeURIComponent() 가 바꿔 줘요.'],
    code: `<p class="big">제주 &amp; 강릉</p>
<p>그냥 ?city=jeju&copy=2</p>
<p>바꿔서 ?city=jeju&amp;copy=2</p>`,
    css: `p { margin: 0; }
.big {
  color: #3451c6;
  font-size: 40px;
}`,
    attrs: [['&amp;', '& 앤드', '&#38;']],
    see: ['idea-entity', 'char-lt-gt', 'char-copy', 'attr-href', 'idea-url-path', 'js:encode-uri-component', 'js:url-search-params'],
    kw: '앤드 엔드 앰퍼샌드 ampersand and 그리고 주소 물음표 amp 그대로 보임 두 번 바뀜',
  },
  {
    id: 'char-quot', name: '&quot; · &apos;', ko: '값 속의 따옴표', cat: 'entity', lv: 2, kind: 'char',
    easy: '속성 값은 따옴표로 감싸요. 값 안에 같은 따옴표가 또 나올 때, 값이 거기서 끊기지 않게 대신 적는 글자예요.',
    pro: '값을 큰따옴표로 감쌌다면 안의 작은따옴표는 그냥 적어도 돼요. 같은 따옴표가 또 나올 때만 바꿔 적고, 태그 밖의 글에서는 바꿀 필요가 없어요. &apos; 는 HTML5 에서 들어온 이름이에요. 그래서 오래된 글에는 같은 글자를 번호로 적은 &#39; 가 많아요.',
    tips: ['값이 중간에서 잘려 보이면 따옴표가 먼저 닫힌 거예요. 개발자 도구로 보면 모르는 속성이 붙어 있어요.', 'JS 의 value 나 setAttribute() 로 넣을 때는 바꾸지 않아요. 넣은 글자가 그대로 값이 돼요.'],
    code: `<label>그대로 <input value=""제주" 여행"></label>
<label>바꿔서 <input value="&quot;제주&quot; 여행"></label>`,
    css: `label {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
input {
  width: 150px;
  padding: 2px 8px;
  border: 2px solid #3451c6;
  border-radius: 8px;
  color: #3451c6;
  font-size: 28px;
}`,
    attrs: [['&quot;', '" 큰따옴표', '&#34;'], ['&apos;', '\' 작은따옴표', '&#39;']],
    see: ['idea-entity', 'idea-attr', 'char-curly-quote', 'attr-value', 'attr-title', 'js:string-escape'],
    kw: '쌍따옴표 큰따옴표 작은따옴표 속성 값 따옴표 넣기 quotation mark apostrophe 값이 잘려요 따옴표 안에 따옴표',
  },
  {
    id: 'char-copy', name: '&copy; · &reg; · &trade;', ko: '저작권과 상표 기호', cat: 'entity', lv: 2, kind: 'char',
    easy: '동그라미 안의 C 는 저작권, 동그라미 안의 R 은 등록을 마친 상표를 뜻해요. 작은 TM 은 상표로 쓰는 이름 옆에 붙여요.',
    pro: '저작권은 작품을 만든 때부터 생겨서 © 를 적지 않아도 지켜져요. 그래도 누구의 것인지 알리려고 © 뒤에 해와 이름을 적어요. ® 는 등록을 마친 상표에만 쓸 수 있고, ™ 는 등록하지 않은 상표에도 써요. ™ 는 처음부터 작게 올려 그린 글자라서 <sup> 으로 감싸지 않아도 돼요.',
    tips: ['(C) 라고 적어도 © 로 바뀌지 않아요. 글을 쓰는 프로그램이 대신 바꿔 주던 일이에요.', '저작권 글은 보통 <footer> 안에 두고 <small> 로 감싸요.'],
    code: `<p class="big">&copy; &reg; &trade;</p>
<footer><small>&copy; 2026 나의 여행 기록</small></footer>`,
    css: `.big {
  margin: 0;
  color: #3451c6;
  font-size: 48px;
}
footer {
  padding-top: 8px;
  border-top: 2px solid #dbe1ff;
}`,
    attrs: [['&copy;', '© 저작권', '&#169;'], ['&reg;', '® 등록한 상표', '&#174;'], ['&trade;', '™ 상표', '&#8482;']],
    see: ['idea-entity', 'footer', 'small', 'make-footer', 'link-license', 'char-section'],
    kw: '카피라이트 copyright 씨 동그라미 알 동그라미 registered trademark 티엠 저작권 표시 푸터 라이선스',
  },
  {
    id: 'char-middot', name: '&middot; · &bull;', ko: '가운뎃점과 글머리 점', cat: 'entity', lv: 2, kind: 'char',
    easy: '가운뎃점은 낱말과 낱말 사이에 찍는 작은 점이에요. 글머리 점은 줄 맨 앞에 찍는 굵고 둥근 점이에요.',
    pro: '한글 맞춤법에서는 가운뎃점의 앞뒤를 붙여 산·바다처럼 적어요. 화면의 메뉴나 정보 줄에서는 읽기 쉽게 양쪽을 띄우기도 해요. 모양이 비슷한 ㆍ(U+318D)는 옛 한글의 아래아라서, 찾기에서는 가운뎃점과 다른 글자로 봐요.',
    tips: ['줄마다 • 를 손으로 찍지 않아요. <ul> 로 묶으면 점이 저절로 붙고, 화면 낭독기가 몇 개짜리 목록인지도 알려 줘요.', 'CSS 의 content 에는 이름으로 적을 수 없어요. 글자를 그대로 넣거나 "\\B7" 로 적어요.'],
    code: `<p class="big">산<b>&middot;</b>바다</p>
<p class="big"><b>&bull;</b> 우산</p>`,
    css: `.big {
  margin: 0;
  font-size: 36px;
}
b { color: #b3400a; }`,
    attrs: [['&middot;', '· 가운뎃점', '&#183;'], ['&bull;', '• 글머리 점', '&#8226;']],
    see: ['idea-entity', 'ul', 'char-dash', 'css:list-style-type', 'css:marker-string', 'css:before'],
    kw: '중점 중간점 가운데점 점 찍기 불릿 글머리 기호 동그란 점 bullet middle dot 목록 점',
  },
  {
    id: 'char-ellipsis', name: '&hellip;', ko: '말줄임표', cat: 'entity', lv: 2, kind: 'char',
    easy: '점 세 개가 한 글자로 된 말줄임표예요. 말끝을 흐리거나 뒤를 줄였다고 알릴 때 써요.',
    pro: '마침표 셋과 달리 글자가 하나라서 JS 로 길이를 재면 1 이에요. 한글 맞춤법의 줄임표는 가운데에 여섯 점을 찍는 것이 원칙이고, 세 점만 찍거나 아래에 찍어도 돼요. CSS 의 text-overflow: ellipsis 가 넘친 글 끝에 붙이는 것도 이 글자예요.',
    tips: ['점만 있는 단추는 무엇을 하는지 알기 어려워요. aria-label="더 보기" 처럼 이름을 붙여요.', '끝의 ; 을 빼먹으면 바뀌지 않고 &hellip 이 그대로 보여요.'],
    code: `<p>비가 와서&hellip;</p>
<button aria-label="더 보기">&ctdot;</button>
<button aria-label="메뉴">&vellip;</button>`,
    css: `p {
  margin: 0 0 8px;
  color: #3451c6;
  font-size: 36px;
  line-height: 1.3;
}
button {
  width: 44px;
  height: 44px;
  font-size: 24px;
}`,
    attrs: [['&hellip;', '… 말줄임표', '&#8230;'], ['&ctdot;', '⋯ 가운데에 놓인 점 셋', '&#8943;'], ['&vellip;', '⋮ 세로로 놓인 점 셋', '&#8942;']],
    see: ['idea-entity', 'char-middot', 'aria-label', 'css:text-overflow', 'css:idea-truncate', 'js:make-shorten'],
    kw: '줄임표 점점점 쩜쩜쩜 점 세개 더보기 ellipsis 세로 점 메뉴 단추 생략',
  },
  {
    id: 'char-dash', name: '&ndash; · &mdash;', ko: '짧은 줄표와 긴 줄표', cat: 'entity', lv: 2, kind: 'char',
    easy: '자판에 있는 하이픈보다 길게 그은 줄이에요. 짧은 것은 몇 시부터 몇 시까지를, 긴 것은 덧붙이는 말을 나타낼 때 써요.',
    pro: '하이픈, 짧은 줄표, 긴 줄표는 서로 다른 글자예요. em 은 글자 크기만큼의 길이이고 en 은 그 반인데, 실제 길이는 글꼴마다 조금씩 달라요. 한글 맞춤법에서는 기간과 범위에 물결표(~)를 쓰고 하이픈도 허락해요. 긴 줄표는 부제의 앞뒤에 써요. 빼기 기호는 &minus; 가 따로 있어요.',
    tips: ['셈에 쓸 빼기는 자판의 하이픈이어야 해요. 줄표로 적힌 –3 을 Number() 에 넣으면 NaN 이 나와요.', '문서에서 복사한 명령은 -- 가 — 로 바뀌어 있을 때가 있어요. 말을 듣지 않으면 그 자리를 다시 적어요.'],
    code: `<p class="big">- &ndash; &mdash;</p>
<p>문 여는 시간 9:00&ndash;18:00</p>
<p>나의 여행 기록 &mdash; 제주 편</p>`,
    css: `p { margin: 0; }
.big {
  color: #b3400a;
  font-size: 48px;
  font-weight: 700;
  line-height: 1.2;
}`,
    attrs: [['&ndash;', '– 짧은 줄표', '&#8211;'], ['&mdash;', '— 긴 줄표', '&#8212;']],
    see: ['idea-entity', 'char-times', 'char-middot', 'char-shy', 'hr', 'time'],
    kw: '하이픈 대시 엔대시 엠대시 빼기 물결 기간 부터 까지 작대기 줄 긋기 en dash em dash hyphen',
  },
  {
    id: 'char-curly-quote', name: '&ldquo; · &rdquo;', ko: '굽은 따옴표', cat: 'entity', lv: 2, kind: 'char',
    easy: '여는 쪽과 닫는 쪽의 모양이 다른 따옴표예요. 자판의 곧은 따옴표보다 책에 찍힌 글처럼 보여요.',
    pro: '이름의 l 은 왼쪽, r 은 오른쪽이에요. d 가 붙으면 큰따옴표, s 가 붙으면 작은따옴표예요. 한글 맞춤법에서는 남의 말을 그대로 옮길 때 큰따옴표를, 마음속으로 한 말에 작은따옴표를 써요. <q> 로 감싸면 글의 언어에 맞는 따옴표를 브라우저가 붙여 줘요.',
    tips: ['코드의 따옴표는 자판의 곧은 " 이어야 해요. 속성 값을 “ ” 로 감싸면 따옴표까지 값으로 들어가요.', 'JS 에 “ 가 섞이면 문법 오류가 나요. 크롬은 Invalid or unexpected token 이라고 알려요. 복사해 온 코드에서 자주 생겨요.'],
    code: `<p class="big">"비" &ldquo;비&rdquo;</p>
<p>&ldquo;내일 떠나요?&rdquo;</p>
<p>&lsquo;우산을 챙겨야지.&rsquo;</p>`,
    css: `p { margin: 0; }
.big {
  color: #3451c6;
  font-family: Georgia, serif;
  font-size: 48px;
  line-height: 1.2;
}`,
    attrs: [['&ldquo;', '“ 여는 큰따옴표', '&#8220;'], ['&rdquo;', '” 닫는 큰따옴표', '&#8221;'], ['&lsquo;', '‘ 여는 작은따옴표', '&#8216;'], ['&rsquo;', '’ 닫는 작은따옴표', '&#8217;']],
    see: ['idea-entity', 'char-quot', 'q', 'blockquote', 'css:quotes', 'js:msg-invalid-token'],
    kw: '둥근 따옴표 큰따옴표 작은따옴표 대화 인용 말 옮기기 스마트 따옴표 smart quotes curly quote',
  },
  {
    id: 'char-guillemet', name: '&laquo; · &raquo;', ko: '겹꺾쇠 « »', cat: 'entity', lv: 2, kind: 'char',
    easy: '작은 꺾쇠를 둘 겹친 글자예요. 처음과 끝, 이전과 다음처럼 쪽을 넘기는 단추에 자주 써요.',
    pro: '원래는 프랑스어 같은 글에서 쓰는 따옴표예요. 오른쪽에서 왼쪽으로 쓰는 글(dir="rtl") 안에서는 좌우가 저절로 뒤집혀요. 화살표 글자인 &rarr; 는 뒤집히지 않아요. 책 이름을 감싸는 《 》 와는 다른 글자예요.',
    tips: ['글자만으로는 어디로 가는지 알기 어려워요. aria-label="다음" 처럼 이름을 붙여요.', '글자의 높이가 글꼴마다 조금씩 달라요. 자리를 꼭 맞춰야 하면 SVG 로 그려요.'],
    code: `<nav aria-label="쪽 이동">
  <a href="#first" aria-label="처음">&laquo;</a>
  <a href="#prev" aria-label="이전">&lsaquo;</a>
  <a href="#next" aria-label="다음">&rsaquo;</a>
  <a href="#last" aria-label="끝">&raquo;</a>
</nav>`,
    css: `nav {
  display: flex;
  gap: 8px;
}
a {
  width: 48px;
  border-radius: 8px;
  background: #dbe1ff;
  color: #3451c6;
  font-size: 36px;
  line-height: 52px;
  text-align: center;
  text-decoration: none;
}`,
    attrs: [['&laquo;', '« 왼쪽 겹꺾쇠', '&#171;'], ['&raquo;', '» 오른쪽 겹꺾쇠', '&#187;'], ['&lsaquo;', '‹ 왼쪽 홑꺾쇠', '&#8249;'], ['&rsaquo;', '› 오른쪽 홑꺾쇠', '&#8250;']],
    see: ['idea-entity', 'char-arrow', 'char-cjk-bracket', 'make-pagination', 'attr-dir', 'aria-label'],
    kw: '기유메 프랑스 따옴표 이전 다음 처음 끝 쪽 넘기기 더블 화살괄호 guillemet 꺽쇠 두개',
  },
  {
    id: 'char-cjk-bracket', name: '「 」 · 『 』 · 〈 〉', ko: '낫표와 화살괄호', cat: 'entity', lv: 2, kind: 'char',
    easy: '책이나 글, 노래의 제목을 감싸는 괄호예요. 낫처럼 꺾인 것이 낫표, 화살촉처럼 생긴 것이 화살괄호예요.',
    pro: '한글 맞춤법에서는 책과 신문의 이름을 겹낫표『 』나 겹화살괄호《 》로 감싸요. 그 안에 든 글의 제목이나 그림, 노래, 법의 이름은 홑낫표「 」나 홑화살괄호〈 〉로 감싸요. 겹은 큰따옴표로, 홑은 작은따옴표로 대신해도 돼요. 이름으로 적는 법이 없어서 글자를 그대로 넣거나 번호로 적어요.',
    tips: ['자판의 < > 로 제목을 감싸지 않아요. 영문 제목이면 태그로 읽혀서 통째로 사라져요.', '<cite> 는 글자를 기울여 보여 줘요. 낫표와 함께 쓸 때는 font-style: normal 로 세워요.'],
    code: `<p>『여행 기록』</p>
<p>「비 온 날」</p>
<p>〈바닷길〉</p>`,
    css: `p {
  margin: 0;
  color: #4f7a5a;
  font-size: 36px;
  line-height: 1.1;
}`,
    attrs: [['&#12302;', '『 여는 겹낫표', '&#x300E;'], ['&#12303;', '』 닫는 겹낫표', '&#x300F;'], ['&#12300;', '「 여는 홑낫표', '&#x300C;'], ['&#12301;', '」 닫는 홑낫표', '&#x300D;'], ['&#12298;', '《 여는 겹화살괄호', '&#x300A;'], ['&#12299;', '》 닫는 겹화살괄호', '&#x300B;'], ['&#12296;', '〈 여는 홑화살괄호', '&#x3008;'], ['&#12297;', '〉 닫는 홑화살괄호', '&#x3009;']],
    see: ['idea-entity', 'char-curly-quote', 'char-guillemet', 'char-lt-gt', 'cite', 'css:text-spacing-trim'],
    kw: '낫표 겹낫표 홑낫표 겹화살괄호 책 제목 괄호 작품 이름 노래 제목 법 이름 꺾쇠 괄호',
  },
  {
    id: 'char-times', name: '&times; · &divide; · &plusmn;', ko: '곱하기와 나누기 기호', cat: 'entity', lv: 2, kind: 'char',
    easy: '셈에 쓰는 곱하기, 나누기, 더하기 빼기 기호예요. 곱하기 기호는 창을 닫는 단추의 가위표로도 많이 써요.',
    pro: '곱하기 기호는 영문자 x 와 다른 글자예요. 높이와 너비가 숫자에 맞춰져 있어서 1920×1080 처럼 크기를 적을 때도 더 깔끔해요. &plusmn; 은 18±2 처럼 오르내리는 폭을 나타내요. 모두 보여 주기만 하는 글자라서 JS 의 셈에는 * 와 / 를 써요.',
    tips: ['닫기 단추에 × 만 넣으면 곱하기라고 읽힐 수 있어요. aria-label="닫기" 를 붙여요.', '영하의 기온은 &minus;5 처럼 적을 수 있어요. 하이픈보다 길고 + 와 높이가 맞아서 잘 보여요.'],
    code: `<p class="big">&times; &divide; &plusmn;</p>
<p class="toast">
  저장했어요 <button aria-label="닫기">&times;</button>
</p>`,
    css: `.big {
  margin: 0;
  color: #3451c6;
  font-size: 48px;
  line-height: 1.2;
}
.toast {
  margin: 0;
  padding: 4px 12px;
  border-radius: 8px;
  background: #dbe1ff;
}
button {
  border: 0;
  background: none;
  font-size: 24px;
}`,
    attrs: [['&times;', '× 곱하기', '&#215;'], ['&divide;', '÷ 나누기', '&#247;'], ['&plusmn;', '± 더하기 빼기', '&#177;'], ['&minus;', '− 빼기', '&#8722;']],
    see: ['idea-entity', 'char-dash', 'char-compare', 'char-math', 'css:make-close', 'aria-label', 'js:op-arithmetic'],
    kw: '곱셈 나눗셈 엑스 닫기 엑스표 X 버튼 더하기빼기 오차 multiply close times 빼기 마이너스',
  },
  {
    id: 'char-frac', name: '&frac12; · &frac14; · &frac34;', ko: '분수 글자', cat: 'entity', lv: 2, kind: 'char',
    easy: '2분의 1, 4분의 1, 4분의 3 을 한 글자로 만든 것이에요. 글 속에 분수를 작게 넣을 때 써요.',
    pro: '이름의 앞 숫자가 분자, 뒤 숫자가 분모예요. 글자로 있는 분수는 스무 가지쯤이에요. 다른 분수는 분수 빗금인 &frasl; 로 이어 적어요. 글꼴에 그 모양이 들어 있으면 CSS 의 font-variant-numeric: diagonal-fractions 로 3/10 을 분수 모양으로 바꿔도 돼요. 자리를 크게 쓰는 식은 <math> 의 <mfrac> 이 알맞아요.',
    tips: ['분수 글자 안의 숫자는 본문 크기에서 아주 작게 보여요. 꼭 읽어야 하는 값이면 글자를 키워요.', 'JS 의 Number() 는 분수 글자를 읽지 못해 NaN 을 줘요. 셈에 쓸 값은 0.5 처럼 따로 적어요.'],
    code: `<p class="big">&frac12; &frac14; &frac34;</p>
<p>하늘의 &frac34; 이 구름이에요.</p>`,
    css: `.big {
  margin: 0;
  color: #b3400a;
  font-size: 56px;
  line-height: 1.3;
}`,
    attrs: [['&frac12;', '½ 2분의 1', '&#189;'], ['&frac14;', '¼ 4분의 1', '&#188;'], ['&frac34;', '¾ 4분의 3', '&#190;'], ['&frac13;', '⅓ 3분의 1', '&#8531;'], ['&frac23;', '⅔ 3분의 2', '&#8532;'], ['&frac18;', '⅛ 8분의 1', '&#8539;'], ['&frasl;', '⁄ 분수 빗금', '&#8260;']],
    see: ['idea-entity', 'math-mfrac', 'char-sup-digit', 'sup', 'css:font-variant-numeric', 'js:number-convert'],
    kw: '이분의 일 반 절반 사분의 일 사분의 삼 분자 분모 나눗셈 half quarter fraction',
  },
  {
    id: 'char-deg', name: '&deg;', ko: '온도와 각도 기호', cat: 'entity', lv: 2, kind: 'char',
    easy: '숫자 오른쪽 위에 붙는 작은 동그라미예요. 기온을 적을 때는 뒤에 C 를 이어 적고, 각도는 동그라미만 붙여요.',
    pro: '한 글자로 된 ℃ 도 있지만, 유니코드는 ° 와 C 를 따로 적기를 권해요. 국제단위계는 45° 같은 각도는 숫자에 붙이고, 18 °C 같은 온도는 띄어 적어요. 위도와 경도의 분은 &prime; 로, 초는 &Prime; 로 적어요. CSS 에서 각도를 적을 때는 기호 대신 45deg 처럼 단위를 써요.',
    tips: ['작은 o 나 숫자 0 을 올려서 흉내 내지 않아요. 복사하면 18o 처럼 엉뚱한 글자가 남아요.', '숫자와 °C 를 띄우면 줄 끝에서 떨어질 수 있어요. 18&nbsp;&deg;C 처럼 안 나뉘는 빈칸으로 이어요.'],
    code: `<p class="now">18&deg;</p>
<p>제주 낮 최고 21&nbsp;&deg;C</p>
<p>제주시 북위 33&deg;30&prime;</p>`,
    css: `p { margin: 0; }
.now {
  color: #3451c6;
  font-size: 64px;
  font-weight: 700;
  line-height: 1;
}`,
    attrs: [['&deg;', '° 도', '&#176;'], ['&prime;', '′ 분', '&#8242;'], ['&Prime;', '″ 초', '&#8243;']],
    see: ['idea-entity', 'char-weather', 'char-nbsp', 'char-sup-digit', 'css:unit-deg', 'make-weather-card'],
    kw: '도씨 섭씨 화씨 기온 온도 기호 각도 위도 경도 동그라미 degree celsius 작은 동그라미',
  },
  {
    id: 'char-sup-digit', name: '&sup2; · &sup3;', ko: '제곱과 세제곱 글자', cat: 'entity', lv: 2, kind: 'char',
    easy: '넓이와 부피를 적을 때 단위 뒤에 붙는 작은 숫자예요. 태그 없이 글자 하나로 적을 수 있어요.',
    pro: '<sup> 은 보통 숫자를 작게 줄여 위로 올리는 태그이고, 이것은 처음부터 작게 그려 둔 글자예요. 그래서 줄 사이가 벌어지지 않아요. title 이나 placeholder 처럼 태그를 쓸 수 없는 곳에도 넣을 수 있어요. 이름이 있는 것은 1, 2, 3 뿐이고 나머지는 번호로 적어요.',
    tips: ['글만 복사하면 m² 는 그대로 남지만, <sup> 으로 적은 것은 m2 가 돼요.', 'JS 의 셈에는 쓸 수 없어요. 5 의 제곱은 5 ** 2 로 적어요.'],
    code: `<p><b>m&sup2;</b> 글자 하나</p>
<p><b>m<sup>2</sup></b> sup 태그</p>`,
    css: `p {
  margin: 0 0 8px;
  padding: 0 12px;
  background: #dbe1ff;
}
b {
  color: #3451c6;
  font-size: 36px;
  line-height: 1.2;
}`,
    attrs: [['&sup2;', '² 제곱', '&#178;'], ['&sup3;', '³ 세제곱', '&#179;'], ['&sup1;', '¹ 위에 붙는 1', '&#185;'], ['&#8308;', '⁴ 위에 붙는 4', '&#x2074;'], ['&#8322;', '₂ 아래에 붙는 2', '&#x2082;']],
    see: ['idea-entity', 'sup', 'sub', 'math-msup', 'char-frac', 'js:math-pow', 'char-number-circle'],
    kw: '제곱미터 세제곱미터 넓이 부피 평방미터 위첨자 작은 숫자 이승 삼승 square cubic superscript',
  },
  {
    id: 'char-arrow', name: '&larr; · &uarr; · &rarr; · &darr;', ko: '화살표 글자', cat: 'entity', lv: 2, kind: 'char',
    easy: '왼쪽, 위, 오른쪽, 아래를 가리키는 화살표 글자예요. 글자라서 색과 크기를 CSS 로 바꿀 수 있어요.',
    pro: '이름의 첫 글자는 방향을 뜻해요. l 은 왼쪽, u 는 위, r 은 오른쪽, d 는 아래이고 arr 은 화살표예요. UTF-8 문서라면 ← ↑ → ↓ 를 그대로 적어도 돼요. 화살표의 굵기와 높이는 글꼴마다 달라서, 아이콘으로 쓸 때는 SVG 가 자리를 맞추기 쉬워요.',
    tips: ['화면 낭독기는 오른쪽 화살표라고 읽거나 건너뛰어요. 꾸밈이면 aria-hidden="true" 로 감싸요.', '뜻이 화살표뿐인 단추에는 aria-label 로 다음이나 이전 같은 이름을 붙여요.'],
    code: `<p class="keys">&larr; &uarr; &rarr; &darr;</p>
<p>서울 &rarr; 부산 &rarr; 제주</p>`,
    css: `.keys {
  margin: 0;
  color: #3451c6;
  font-size: 36px;
}`,
    attrs: [['&larr;', '← 왼쪽', '&#8592;'], ['&uarr;', '↑ 위', '&#8593;'], ['&rarr;', '→ 오른쪽', '&#8594;'], ['&darr;', '↓ 아래', '&#8595;']],
    see: ['idea-entity', 'char-arrow-more', 'char-guillemet', 'aria-hidden', 'svg-icon', 'css:content', 'char-box'],
    kw: '화살표 방향 왼쪽 오른쪽 위 아래 arrow 방향키 다음 이전 뒤로',
  },
  {
    id: 'char-arrow-more', name: '&rArr; · &harr; · &crarr;', ko: '여러 가지 화살표', cat: 'entity', lv: 2, kind: 'char',
    easy: '두 줄 화살표, 양쪽 화살표, 엔터 화살표예요. 오고 가는 길이나 엔터 키를 글자 하나로 보여 줄 때 써요.',
    pro: '이름의 A 를 대문자로 적으면 줄이 두 개가 돼요. h 는 왼쪽과 오른쪽, v 는 위와 아래를 함께 가리키고, cr 은 줄 바꿈을 뜻해요. 수학에서는 ⇒ 를 이면, ⇔ 를 서로 같다는 뜻으로 써요. ↔ 와 ↗ 는 기기에 따라 이모지 그림으로 나오기도 해요. 뒤에 &#65038; 을 붙이면 글자 모양을 먼저 골라요.',
    tips: ['JS 의 화살표 함수는 이 글자가 아니라 = 와 > 를 붙인 => 로 적어요.', '새 창으로 열리는 링크를 ↗ 로만 알리지 않아요. 새 창이라는 말도 함께 적어요.'],
    code: `<p class="big">&rArr; &harr; &crarr;</p>
<p>서울 &harr; 부산 왕복</p>
<p>다 적었으면 <kbd>Enter &crarr;</kbd></p>`,
    css: `p { margin: 0; }
.big {
  color: #4f7a5a;
  font-size: 48px;
  line-height: 1.2;
}
kbd {
  padding: 0 8px;
  border: 1px solid #4f7a5a;
  border-radius: 4px;
}`,
    attrs: [['&rArr;', '⇒ 두 줄 오른쪽', '&#8658;'], ['&harr;', '↔ 양쪽', '&#8596;'], ['&crarr;', '↵ 엔터', '&#8629;'], ['&hArr;', '⇔ 두 줄 양쪽', '&#8660;'], ['&varr;', '↕ 위아래', '&#8597;'], ['&nearr;', '↗ 오른쪽 위', '&#8599;'], ['&orarr;', '↻ 시계 방향', '&#8635;']],
    see: ['idea-entity', 'char-arrow', 'char-guillemet', 'kbd', 'css:make-btn-arrow', 'js:arrow-function'],
    kw: '두줄 화살표 양쪽 화살표 양방향 왕복 엔터 화살표 줄바꿈 기호 새로고침 화살표 대각선 화살표 arrow enter return',
  },
  {
    id: 'char-check', name: '&check; · &cross;', ko: '체크와 가위표', cat: 'entity', lv: 2, kind: 'char',
    easy: '맞음과 틀림을 나타내는 글자예요. 챙긴 것과 빠뜨린 것, 되는 것과 안 되는 것을 한눈에 보여 줄 때 써요.',
    pro: '가는 ✓ 와 ✗ 는 이름이 있고, 굵은 ✔ 와 ✘ 는 번호로만 적어요. 굵은 체크는 이모지로도 쓰여서 기기에 따라 그림으로 나오기도 해요. 눌러서 켜고 끄는 칸이 필요하면 글자 대신 <input type="checkbox"> 를 써요. 그래야 키보드로도 누를 수 있어요.',
    tips: ['기호만 있으면 무슨 뜻인지 들리지 않을 수 있어요. 챙김, 빠뜨림 같은 말도 함께 적어요.', '색으로만 나누지 않아요. 체크와 가위표처럼 모양이 다르면 색을 구별하기 어려운 사람도 알아봐요.'],
    code: `<p class="yes">&check; &#10004; <small>우산 챙김</small></p>
<p class="no">&cross; &#10008; <small>충전기 빠뜨림</small></p>`,
    css: `p {
  margin: 0;
  font-size: 44px;
  line-height: 1.3;
}
small { font-size: 16px; }
.yes { color: #4f7a5a; }
.no { color: #b3400a; }`,
    attrs: [['&check;', '✓ 가는 체크', '&#10003;'], ['&cross;', '✗ 가는 가위표', '&#10007;'], ['&#10004;', '✔ 굵은 체크', '&#x2714;'], ['&#10008;', '✘ 굵은 가위표', '&#x2718;']],
    see: ['idea-entity', 'input-checkbox', 'char-times', 'char-star', 'css:make-check', 'css:list-style-type', 'char-number-circle'],
    kw: '체크 표시 브이 V 엑스표 맞음 틀림 완료 확인 준비물 체크리스트 check mark tick cross',
  },
  {
    id: 'char-star', name: '&star; · &starf;', ko: '빈 별과 채운 별', cat: 'entity', lv: 2, kind: 'char',
    easy: '속이 빈 별과 속을 채운 별이에요. 별점이나 즐겨찾기 표시를 그림 없이 글자로 그릴 수 있어요.',
    pro: 'starf 의 f 는 filled, 곧 채웠다는 뜻이에요. 글자라서 color 로 색을 바꾸고 font-size 로 키울 수 있어요. 노란 별 이모지는 &#11088; 로 적는 다른 글자이고, 그림이라서 color 를 줘도 색이 바뀌지 않아요.',
    tips: ['별을 그냥 늘어놓으면 화면 낭독기가 하나씩 읽어요. role="img" 와 aria-label 로 몇 점인지 알려 줘요.', '별점을 직접 고르게 하려면 <input type="radio"> 로 만들어요. 그래야 키보드로도 고를 수 있어요.'],
    code: `<p class="stars" role="img" aria-label="5점 만점에 4점">
  &starf;&starf;&starf;&starf;&star;
</p>
<p>바닷길 산책은 4점이에요.</p>`,
    css: `.stars {
  margin: 0;
  color: #b3400a;
  font-size: 48px;
  line-height: 1.2;
}`,
    attrs: [['&star;', '☆ 빈 별', '&#9734;'], ['&starf;', '★ 채운 별', '&#9733;']],
    see: ['idea-entity', 'make-star-rating', 'role-img', 'char-heart', 'css:make-rating', 'css:make-star', 'js:make-star-rating', 'char-phone'],
    kw: '별표 별점 평점 후기 즐겨찾기 별 모양 star rating 별 다섯개',
  },
  {
    id: 'char-heart', name: '&hearts; · &spades; · &clubs; · &diams;', ko: '하트와 카드 무늬', cat: 'entity', lv: 2, kind: 'char',
    easy: '놀이 카드에 그려진 네 무늬예요. 그 가운데 하트는 좋아요 단추에 많이 써요.',
    pro: '넷 다 속을 채운 글자이고 color 로 색을 바꿀 수 있어요. 속이 빈 하트는 이름이 없어서 &#9825; 로 적어요. 네 무늬는 이모지로도 쓰여서 기기에 따라 색이 든 그림으로 나오기도 해요. 글자 모양으로 두려면 바로 뒤에 &#65038; 을 붙여요.',
    tips: ['하트만 있는 단추에는 aria-label="좋아요" 로 이름을 붙여요. 눌린 상태는 aria-pressed 로 알려요.', '빈 하트와 채운 하트는 너비가 조금 다를 수 있어요. 바꿔 끼울 때 흔들리면 칸의 너비를 정해 둬요.'],
    code: `<p>&spades; <b>&hearts;</b> &clubs; <b>&diams;</b></p>
<button aria-pressed="true"><b>&hearts;</b> 좋아요 12</button>`,
    css: `p {
  margin: 0;
  font-size: 48px;
  line-height: 1.2;
}
b { color: #b3400a; }
button {
  padding: 8px 12px;
  border: 2px solid #b3400a;
  border-radius: 99px;
  background: none;
  font-size: 18px;
}`,
    attrs: [['&hearts;', '♥ 하트', '&#9829;'], ['&spades;', '♠ 스페이드', '&#9824;'], ['&clubs;', '♣ 클럽', '&#9827;'], ['&diams;', '♦ 다이아몬드', '&#9830;'], ['&#9825;', '♡ 속이 빈 하트', '&#x2661;']],
    see: ['idea-entity', 'char-star', 'char-emoji', 'aria-pressed', 'css:make-heart', 'css:font-variant-emoji', 'char-music'],
    kw: '하트 좋아요 찜 사랑 스페이드 클로버 다이아 트럼프 카드 무늬 heart like',
  },
  {
    id: 'char-currency', name: '&euro; · &pound; · &yen; · &cent;', ko: '돈 단위 기호', cat: 'entity', lv: 2, kind: 'char',
    easy: '나라마다 쓰는 돈의 단위를 글자 하나로 만든 기호예요. 유로, 파운드, 엔, 센트는 이름으로 적고 원은 번호로 적어요.',
    pro: '원 기호는 U+20A9 예요. 한글 글꼴 가운데는 역빗금을 원 기호 모양으로 그리는 것이 있어서, 눈에는 같아 보여도 다른 글자일 수 있어요. &yen; 은 일본의 엔과 중국의 위안에 함께 써요. 기호를 숫자 앞에 둘지 뒤에 둘지는 나라마다 달라요.',
    tips: ['금액을 나라에 맞게 적는 일은 JS 의 Intl.NumberFormat 에 맡겨요. 기호와 쉼표를 알아서 넣어 줘요.', '우리글에서는 기호보다 35,000원 처럼 적는 쪽이 읽기 쉬워요.'],
    code: `<p class="big">&euro; &pound; &yen; &cent; &#8361;</p>
<p>제주 가는 배표 &#8361;35,000</p>
<p>엽서 한 장 &euro;2.50</p>`,
    css: `p { margin: 0; }
.big {
  color: #4f7a5a;
  font-size: 44px;
  line-height: 1.3;
}`,
    attrs: [['&euro;', '€ 유로', '&#8364;'], ['&pound;', '£ 파운드', '&#163;'], ['&yen;', '¥ 엔, 위안', '&#165;'], ['&cent;', '¢ 센트', '&#162;'], ['&#8361;', '₩ 원', '&#x20A9;'], ['&dollar;', '$ 달러', '&#36;']],
    see: ['idea-entity', 'data', 'char-nbsp', 'css:font-variant-numeric', 'js:intl-number-format', 'js:make-won'],
    kw: '원화 원 기호 원 표시 통화 화폐 돈 유로 파운드 엔 위안 달러 센트 가격 금액 currency won',
  },
  {
    id: 'char-compare', name: '&ne; · &le; · &ge; · &asymp;', ko: '크기를 견주는 기호', cat: 'entity', lv: 2, kind: 'char',
    easy: '같지 않음, 작거나 같음, 크거나 같음, 거의 같음을 나타내요. 짐 무게나 기온의 범위를 짧게 적을 때 써요.',
    pro: '이름은 not equal, less than or equal, greater than or equal 을 줄인 말이에요. 코드에는 이 글자를 쓸 수 없어서 !== 와 <= 와 >= 로 적어요. 코드용 글꼴 가운데는 >= 를 ≥ 모양으로 이어 그리는 것도 있어요. 보이는 모양만 바뀐 것이라 복사하면 그대로 >= 예요.',
    tips: ['이상과 이하에는 그 수가 들어가고, 초과와 미만에는 들어가지 않아요. 초과는 &gt;, 미만은 &lt; 로 적어요.', '누구나 보는 안내에는 기호보다 10kg 이하 같은 말이 더 잘 읽혀요.'],
    code: `<p class="big">&ne; &le; &ge; &asymp;</p>
<p>들고 타는 짐 &le; 10kg</p>
<p>1마일 &asymp; 1.6km</p>`,
    css: `p { margin: 0; }
.big {
  color: #b3400a;
  font-size: 48px;
  line-height: 1.2;
}`,
    attrs: [['&ne;', '≠ 같지 않음', '&#8800;'], ['&le;', '≤ 작거나 같음', '&#8804;'], ['&ge;', '≥ 크거나 같음', '&#8805;'], ['&asymp;', '≈ 거의 같음', '&#8776;'], ['&equiv;', '≡ 항상 같음, 합동', '&#8801;']],
    see: ['idea-entity', 'char-lt-gt', 'char-times', 'math-mo', 'css:mq-range', 'js:op-compare'],
    kw: '부등호 이상 이하 초과 미만 다르다 같지 않다 약 대략 근사 비교 not equal less greater 작거나 같다 크거나 같다',
  },
  {
    id: 'char-math', name: '&infin; · &radic; · &sum; · &pi;', ko: '수학 기호 글자', cat: 'entity', lv: 2, kind: 'char',
    easy: '끝없음, 루트, 모두 더하기, 원주율을 나타내는 글자예요. 글 속에 기호 하나만 넣을 때 알맞아요.',
    pro: '글자라서 뒤에 오는 수에 맞춰 늘어나지 않아요. &radic;20 이라고 적으면 루트의 지붕이 20 을 덮지 못해요. 식을 제대로 그리려면 <math> 안에 <msqrt> 를 써요. 모두 더하기인 &sum; 과 그리스 글자 시그마 &Sigma; 는 닮았지만 다른 글자예요.',
    tips: ['JS 의 셈에는 이 글자를 쓸 수 없어요. Infinity, Math.sqrt(), Math.PI 를 써요.', '기호만 덩그러니 두면 뜻을 모르는 사람이 있어요. 처음 나올 때 말로도 풀어 줘요.'],
    code: `<p class="big">&infin; &radic; &sum; &pi;</p>
<p>글자 &radic;20</p>
<p>수식 <math><msqrt><mn>20</mn></msqrt></math></p>`,
    css: `p {
  margin: 0;
  font-size: 22px;
  line-height: 1.4;
}
.big {
  color: #3451c6;
  font-size: 48px;
  line-height: 1.2;
}`,
    attrs: [['&infin;', '∞ 끝없음', '&#8734;'], ['&radic;', '√ 루트', '&#8730;'], ['&sum;', '∑ 모두 더하기', '&#8721;'], ['&pi;', 'π 원주율', '&#960;'], ['&int;', '∫ 적분', '&#8747;'], ['&there4;', '∴ 그러므로', '&#8756;'], ['&ang;', '∠ 각', '&#8736;']],
    see: ['idea-entity', 'math', 'math-msqrt', 'math-munderover', 'char-greek', 'char-compare', 'js:math-pi'],
    kw: '무한대 루트 제곱근 시그마 합 파이 원주율 적분 인테그랄 그러므로 각 수학 infinity sum',
  },
  {
    id: 'char-greek', name: '&alpha; · &beta; · &Omega;', ko: '그리스 글자', cat: 'entity', lv: 2, kind: 'char',
    easy: '알파, 베타, 오메가 같은 그리스 글자예요. 과학과 수학에서 값의 이름이나 단위로 써요.',
    pro: '특수 문자의 이름은 대문자와 소문자를 가려요. &omega; 는 작은 오메가 ω 이고, &Omega; 는 큰 오메가 Ω 예요. 단위에 쓰는 마이크로는 &micro;(U+00B5)이고 그리스 글자 뮤는 &mu;(U+03BC)예요. 둘은 거의 똑같아 보여도 서로 다른 글자라서, 찾기에서 한쪽만 걸리기도 해요.',
    tips: ['µ 와 μ 를 같은 글자로 보고 싶으면 JS 의 normalize("NFKC") 를 거친 다음에 견줘요.', '수식에 쓰는 값의 이름이면 <math> 안의 <mi> 로 적어요. 글꼴과 사이를 수식에 맞게 그려 줘요.'],
    code: `<p class="big">&alpha; &beta; &Omega;</p>
<p>미세먼지 35 &micro;g/m&sup3;</p>
<p>하루 기온 차 &Delta;T = 12</p>`,
    css: `p { margin: 0; }
.big {
  color: #3451c6;
  font-family: Georgia, serif;
  font-size: 56px;
  line-height: 1.1;
}`,
    attrs: [['&alpha;', 'α 알파', '&#945;'], ['&beta;', 'β 베타', '&#946;'], ['&Omega;', 'Ω 큰 오메가', '&#937;'], ['&omega;', 'ω 작은 오메가', '&#969;'], ['&Delta;', 'Δ 큰 델타', '&#916;'], ['&theta;', 'θ 세타', '&#952;'], ['&mu;', 'μ 뮤', '&#956;'], ['&micro;', 'µ 마이크로 단위', '&#181;']],
    see: ['idea-entity', 'char-math', 'math-mi', 'var', 'attr-lang', 'char-sup-digit', 'js:string-normalize'],
    kw: '알파 베타 감마 오메가 델타 세타 뮤 마이크로 미세먼지 단위 옴 희랍 문자 greek alpha beta',
  },
  {
    id: 'char-section', name: '&sect; · &para; · &dagger;', ko: '절, 문단, 각주 표시', cat: 'entity', lv: 3, kind: 'char',
    easy: '긴 글에서 자리를 가리키는 기호예요. 차례로 몇째 절인지, 문단이 어디인지, 덧붙인 설명이 있는지를 알려요.',
    pro: '각주가 몇 개뿐이면 숫자 대신 *, †, ‡ 를 차례로 쓰기도 해요. § 를 겹친 §§ 는 여러 절을 뜻해요. 설명 문서를 모은 사이트에서는 제목 옆에 ¶ 나 # 를 두고, 누르면 그 자리로 가는 링크로 써요. 우리 법과 약관은 이 기호 대신 제3조처럼 말로 적어요.',
    tips: ['각주 표시는 누르면 설명으로 가는 링크로 만들어요. 기호만 두면 어디를 봐야 하는지 찾아야 해요.', '† 는 세상을 떠난 사람의 이름 옆에도 붙여요. 사람 이름에 각주를 달 때는 숫자를 써요.'],
    code: `<p class="big">&sect; &para; &dagger;</p>
<p>환불은 &sect;3 을 봐요.&dagger;</p>
<p><small>&dagger; 비가 와서 못 떠난 날은 빼요.</small></p>`,
    css: `p { margin: 0; }
.big {
  color: #4f7a5a;
  font-size: 52px;
  line-height: 1.2;
}`,
    attrs: [['&sect;', '§ 절', '&#167;'], ['&para;', '¶ 문단', '&#182;'], ['&dagger;', '† 각주', '&#8224;'], ['&Dagger;', '‡ 둘째 각주', '&#8225;']],
    see: ['idea-entity', 'make-footnote', 'sup', 'small', 'idea-fragment-links', 'char-copy', 'char-currency'],
    kw: '섹션 기호 조항 법 조문 단락 기호 각주 주석 십자가 칼표 단검표 section paragraph dagger footnote',
  },
  {
    id: 'char-spaces', name: '&ensp; · &emsp; · &thinsp;', ko: '너비가 다른 빈칸', cat: 'entity', lv: 3, kind: 'char',
    easy: '보통 빈칸보다 넓거나 좁은 빈칸이에요. 여러 개를 이어 적어도 하나로 줄어들지 않고 적은 만큼 벌어져요.',
    pro: '&emsp; 은 글자 크기만큼, &ensp; 은 그 반만큼 벌어지고, &thinsp; 은 보통 빈칸보다 좁아요. 실제 너비는 글꼴이 정해요. &numsp; 는 숫자 한 글자 너비라서 자릿수가 다른 숫자의 자리를 맞출 때 써요. JS 의 trim() 과 정규식의 \\s 는 이 글자들도 빈칸으로 봐요.',
    tips: ['자리를 벌리는 일은 CSS 의 margin, gap, text-indent 로 해요. 이 글자는 글 속에서 조금 띄울 때만 써요.', '줄이 나뉘지 않는 좁은 빈칸은 &#8239; 로 적어요. 숫자와 단위 사이에 알맞아요.'],
    code: `<p>서울<mark>&ensp;</mark>부산 <small>ensp</small></p>
<p>서울<mark>&emsp;</mark>부산 <small>emsp</small></p>
<p>서울<mark>&thinsp;</mark>부산 <small>thinsp</small></p>
<p>서울<mark> </mark>부산 <small>보통 빈칸</small></p>`,
    css: `p {
  margin: 0;
  font-size: 24px;
  line-height: 1.2;
}
mark { background: #ffd65a; }
small {
  color: #3451c6;
  font-size: 14px;
}`,
    attrs: [['&ensp;', '글자 크기의 반', '&#8194;'], ['&emsp;', '글자 크기만큼', '&#8195;'], ['&thinsp;', '보통 빈칸보다 좁게', '&#8201;'], ['&numsp;', '숫자 한 글자만큼', '&#8199;'], ['&hairsp;', '가장 좁게', '&#8202;']],
    see: ['char-nbsp', 'char-zero-width', 'idea-whitespace', 'css:text-indent', 'css:word-spacing', 'css:white-space', 'js:string-trim'],
    kw: '공백 넓은 빈칸 좁은 빈칸 전각 반각 띄어쓰기 여러 칸 탭 들여쓰기 em space en space thin space',
  },
  {
    id: 'char-shy', name: '&shy;', ko: '숨은 하이픈', cat: 'entity', lv: 3, kind: 'char',
    easy: '평소에는 보이지 않는 하이픈이에요. 긴 낱말이 줄 끝에 걸리면 이 자리에서 나뉘고, 그때만 하이픈이 보여요.',
    pro: '영어 이름은 soft hyphen 이고 shy 는 그것을 줄인 말이에요. CSS 의 hyphens 가 초깃값인 manual 이면 이 글자를 적은 자리에서 나뉘어요. none 이면 적어 두어도 나뉘지 않아요. <wbr> 도 나뉠 자리를 알려 주지만 하이픈을 그리지 않아요.',
    tips: ['안 보여도 글자로 남아 있어요. 낱말을 복사해서 찾으면 이 글자까지 따라가서 못 찾을 수 있어요.', '한글은 기본으로 글자 사이에서 줄이 나뉘니 넣지 않아도 돼요. 긴 영문 낱말에 써요.', 'word-break: keep-all 을 준 글이면 사파리는 이 자리를 나누지 않아요. 그 낱말에만 word-break: normal 을 줘요.'],
    code: `<p>thunderstorm</p>
<p>thunder&shy;storm</p>`,
    css: `p {
  width: 5em;
  margin: 0 0 8px;
  background: #dbe1ff;
  font-size: 24px;
  line-height: 1.3;
  word-break: normal;
}`,
    attrs: [['&shy;', '나뉠 때만 보이는 하이픈', '&#173;']],
    see: ['wbr', 'char-zero-width', 'char-dash', 'css:hyphens', 'css:hyphenate-character', 'css:overflow-wrap'],
    kw: '소프트 하이픈 긴 단어 줄바꿈 낱말 나누기 영어 단어 넘침 모바일 제목 soft hyphen syllable 샤이',
  },
  {
    id: 'char-zero-width', name: '&ZeroWidthSpace; · &zwj; · &zwnj;', ko: '너비 없는 글자', cat: 'entity', lv: 3, kind: 'char',
    easy: '자리를 차지하지 않아서 눈에 보이지 않는 글자예요. 줄이 나뉠 자리를 알리거나, 이모지 둘을 하나로 이을 때 써요.',
    pro: '&ZeroWidthSpace; 는 <wbr> 처럼 줄이 나뉘어도 되는 자리예요. &zwj; 는 양옆의 글자를 잇고, &zwnj; 는 이어지지 않게 떼어 놓아요. 아랍 글자처럼 옆 글자와 이어 쓰는 글에서 모양을 정할 때도 써요. 거꾸로 줄이 나뉘지 않게 막는 글자는 &NoBreak; 예요.',
    tips: ['복사한 글에 섞이면 눈에는 같은데 === 로는 다르다고 나와요. trim() 으로도 지워지지 않아요.', '주소와 코드에는 넣지 않아요. 복사하면 따라가서 까닭 모를 오류가 나요. 거기서는 <wbr> 을 써요.'],
    code: `<p class="big">&#128059; + &#10052;&#65039; = &#128059;&zwj;&#10052;&#65039;</p>
<p class="path">제주/&ZeroWidthSpace;바닷길/&ZeroWidthSpace;사진</p>`,
    css: `.big {
  margin: 0 0 8px;
  font-size: 36px;
  line-height: 1.2;
}
.path {
  width: 6em;
  background: #ffd65a;
  font-size: 18px;
  word-break: keep-all;
}`,
    attrs: [['&ZeroWidthSpace;', '줄이 나뉘어도 되는 자리', '&#8203;'], ['&zwj;', '양옆의 글자를 잇기', '&#8205;'], ['&zwnj;', '이어지지 않게 떼기', '&#8204;'], ['&NoBreak;', '줄이 나뉘지 않는 자리', '&#8288;']],
    see: ['wbr', 'char-shy', 'char-spaces', 'char-emoji', 'css:overflow-wrap', 'js:intl-segmenter'],
    kw: '폭 없는 공백 투명 글자 안 보이는 글자 이모지 합치기 조이너 유령 문자 zero width joiner non-joiner zwsp 제로폭',
  },
  {
    id: 'char-weather', name: '&#9728; · &#9729; · &#9730; · &#9731;', ko: '날씨 기호', cat: 'entity', lv: 2, kind: 'char',
    easy: '해, 구름, 우산, 눈사람을 그린 글자예요. 그림 파일이 없어도 날씨를 한눈에 보여 줄 수 있어요.',
    pro: '이름이 없어서 번호로만 적어요. 같은 글자라도 기기와 글꼴에 따라 한 가지 색의 글자로도, 색이 든 그림으로도 나와요. 바로 뒤에 &#65038; 을 붙이면 글자 모양을, &#65039; 를 붙이면 그림 모양을 먼저 골라요. CSS 의 color 는 글자 모양일 때만 들어요.',
    tips: ['모든 기기에서 똑같이 보여야 하면 글자 대신 SVG 아이콘을 써요.', '기호만으로는 뜻이 안 들릴 수 있어요. 맑음, 비 같은 말을 함께 적어요.'],
    code: `<p>
  &#9728;&#65038; &#9729;&#65038; &#9730;&#65038; &#9731;&#65038;
  <small>글자</small>
</p>
<p>
  &#9728;&#65039; &#9729;&#65039; &#9730;&#65039; &#9731;&#65039;
  <small>그림</small>
</p>`,
    css: `p {
  margin: 0;
  color: #3451c6;
  font-size: 36px;
  line-height: 1.4;
}
small { font-size: 14px; }`,
    attrs: [['&#9728;', '☀ 해', '&#x2600;'], ['&#9729;', '☁ 구름', '&#x2601;'], ['&#9730;', '☂ 우산', '&#x2602;'], ['&#9731;', '☃ 눈사람', '&#x2603;'], ['&#9748;', '☔ 비 오는 우산', '&#x2614;'], ['&#10052;', '❄ 눈송이', '&#x2744;'], ['&#65038;', '앞 글자를 글자 모양으로', '&#xFE0E;'], ['&#65039;', '앞 글자를 그림 모양으로', '&#xFE0F;']],
    see: ['idea-entity', 'char-emoji', 'char-deg', 'svg-icon', 'make-weather-card', 'css:font-variant-emoji'],
    kw: '태양 해 구름 우산 눈사람 비 눈 맑음 흐림 날씨 아이콘 weather sun cloud umbrella snowman',
  },
  {
    id: 'char-emoji', name: '&#128512;', ko: '번호로 적는 이모지', cat: 'entity', lv: 2, kind: 'char',
    easy: '이모지도 글자라서 저마다 번호가 있어요. 자판에서 찾기 어려운 이모지를 번호로 적어 넣을 수 있어요.',
    pro: '그림은 기기에 든 글꼴이 그려요. 그래서 같은 번호라도 기기마다 모습이 조금씩 달라요. 색이 든 그림이라 color 로는 바뀌지 않고, 새로 나온 이모지는 오래된 기기에서 네모로 보이기도 해요. JS 로 😀 의 길이를 재면 1 이 아니라 2 예요. 국기처럼 글자 여럿을 이어 만든 이모지도 있어요.',
    tips: ['화면 낭독기는 이모지의 이름을 하나하나 읽어요. 꾸밈이면 aria-hidden="true" 로 감싸고, 줄줄이 늘어놓지 않아요.', '국기는 나라 이름을 나타내는 글자 둘로 만들어요. 국기 그림이 없는 기기에서는 KR 같은 영문자로 보여요.'],
    code: `<p class="face">&#128512;</p>
<p>&#127752; &#127754; &#129523;</p>`,
    css: `p {
  margin: 0;
  font-size: 36px;
  line-height: 1.2;
  text-align: center;
}
.face { font-size: 64px; }`,
    attrs: [['&#128512;', '😀 활짝 웃는 얼굴', '&#x1F600;'], ['&#127752;', '🌈 무지개', '&#x1F308;'], ['&#127754;', '🌊 파도', '&#x1F30A;'], ['&#129523;', '🧳 여행 가방', '&#x1F9F3;'], ['&#127472;&#127479;', '🇰🇷 태극기', '&#x1F1F0;&#x1F1F7;']],
    see: ['idea-entity', 'char-weather', 'char-numeric', 'char-zero-width', 'aria-hidden', 'js:string-code-point', 'js:intl-segmenter'],
    kw: '이모티콘 그림 글자 웃는 얼굴 표정 무지개 파도 가방 국기 태극기 emoji unicode 유니코드',
  },
  {
    id: 'char-box', name: '&boxh; · &boxv; · &block;', ko: '선과 네모 글자', cat: 'entity', lv: 3, kind: 'char',
    easy: '이어 붙이면 선이 되는 글자와 속을 꽉 채운 네모 글자예요. 폴더 그림이나 막대그래프를 글자만으로 그릴 수 있어요.',
    pro: 'box 뒤의 글자는 선이 뻗는 쪽이에요. h 는 가로, v 는 세로이고, dr 은 아래와 오른쪽으로 뻗는 모서리예요. 대문자로 적으면 두 줄 선이 돼요. 글자 너비가 모두 같은 글꼴을 쓰고 line-height 를 1 에 가깝게 줄여야 선이 끊기지 않아요. 한글은 너비가 달라서 선 사이에 섞으면 자리가 어긋나요.',
    tips: ['화면 낭독기는 선 글자를 하나씩 읽으려고 해요. role="img" 와 aria-label 로 무엇을 그렸는지 알려 줘요.', '진짜 표와 그래프는 <table> 과 <meter> 로 만들어요. 글자로 그린 것은 좁은 화면에서 깨지기 쉬워요.'],
    code: `<pre role="img" aria-label="trip 폴더 안의 두 파일">trip/
&boxvr;&boxh; jeju.html
&boxur;&boxh; rain.css</pre>
<p role="img" aria-label="비 온 날: 서울 3일, 부산 5일">
  서울 &block;&block;&block;<br>
  부산 &block;&block;&block;&block;&block;
</p>`,
    css: `pre {
  margin: 0 0 8px;
  color: #4f7a5a;
  font-family: Menlo, Consolas, monospace;
  font-size: 18px;
  line-height: 1.2;
}
p {
  margin: 0;
  color: #b3400a;
  font-size: 22px;
  line-height: 1.2;
}`,
    attrs: [['&boxh;', '─ 가로선', '&#9472;'], ['&boxv;', '│ 세로선', '&#9474;'], ['&boxvr;', '├ 세로선에서 오른쪽으로', '&#9500;'], ['&boxur;', '└ 위와 오른쪽', '&#9492;'], ['&boxdr;', '┌ 아래와 오른쪽', '&#9484;'], ['&block;', '█ 꽉 찬 네모', '&#9608;'], ['&blk14;', '░ 옅은 네모', '&#9617;']],
    see: ['idea-entity', 'pre', 'role-img', 'meter', 'css:font-monospace', 'css:line-height'],
    kw: '폴더 구조 트리 그리기 네모 블록 막대 그래프 텍스트 그림 아스키 아트 테두리 글자 box drawing ascii tree',
  },
  {
    id: 'char-number-circle', name: '&#9312;', ko: '동그라미 숫자', cat: 'entity', lv: 2, kind: 'char',
    easy: '동그라미 안에 숫자가 든 글자예요. 차례를 보이거나 지도 위의 자리를 짧게 나타낼 때 써요.',
    pro: '1 부터 20 까지는 번호가 이어져 있어요. 9311 에 숫자를 더하면 그 글자의 번호가 돼요. 속을 채운 ❶ 이나 한글이 든 ㉠ 같은 글자도 있어요. 보기에는 숫자여도 셈에는 쓸 수 없어요. ① 은 JS 의 normalize("NFKC") 를 거치면 보통 숫자로 바뀌지만, ❶ 은 그대로 남아요.',
    tips: ['차례가 있는 목록은 <ol> 로 만들어요. 중간에 하나를 더 넣어도 번호가 저절로 맞아요.', '<ol> 의 번호를 이 모양으로 바꾸고 싶으면 CSS 의 @counter-style 을 써요.'],
    code: `<p class="big">&#9312; &#9313; &#9314;</p>
<p>&#9312; 지도 보기 &#9313; 표 사기 &#9314; 떠나기</p>`,
    css: `.big {
  margin: 0;
  color: #b3400a;
  font-size: 60px;
  line-height: 1.2;
}`,
    attrs: [['&#9312;', '① 동그라미 1', '&#x2460;'], ['&#9313;', '② 동그라미 2', '&#x2461;'], ['&#9314;', '③ 동그라미 3', '&#x2462;'], ['&#9331;', '⑳ 동그라미 20', '&#x2473;'], ['&#10102;', '❶ 속을 채운 1', '&#x2776;'], ['&#12896;', '㉠ 동그라미 기역', '&#x3260;']],
    see: ['idea-entity', 'ol', 'char-numeric', 'css:at-counter-style', 'css:marker', 'css:make-number-heading', 'js:string-normalize'],
    kw: '원 숫자 원문자 원번호 동그라미 1 순서 번호 매기기 차례 circled number 원 안에 숫자',
  },
  {
    id: 'char-phone', name: '&phone; · &#9993;', ko: '전화와 편지 기호', cat: 'entity', lv: 2, kind: 'char',
    easy: '전화기와 편지 봉투를 그린 글자예요. 연락처 앞에 두면 전화인지 메일인지 한눈에 보여요.',
    pro: '전화기는 이름이 있고 편지 봉투는 번호로만 적어요. 글자일 뿐이라 눌러도 아무 일이 일어나지 않아요. 누르면 전화를 걸게 하려면 주소가 tel: 로 시작하는 <a> 를 써요. 메일을 쓰게 하려면 mailto: 로 시작해요. 둘 다 기기에 따라 이모지 그림으로 나오기도 해요.',
    tips: ['번호 옆의 기호는 꾸밈이에요. aria-hidden="true" 로 감싸면 화면 낭독기가 번호만 읽어요.', '다른 아이콘과 크기나 굵기를 맞춰야 하면 글자 대신 SVG 아이콘을 써요.'],
    code: `<p>
  <span aria-hidden="true">&phone;</span>
  <a href="tel:+82-64-000-0000">064-000-0000</a>
</p>
<p>
  <span aria-hidden="true">&#9993;</span>
  <a href="mailto:trip@example.com">trip@example.com</a>
</p>`,
    css: `p {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0;
}
span {
  color: #4f7a5a;
  font-size: 48px;
  line-height: 1.1;
}`,
    attrs: [['&phone;', '☎ 전화기', '&#9742;'], ['&#9993;', '✉ 편지 봉투', '&#x2709;'], ['&#9743;', '☏ 속이 빈 전화기', '&#x260F;']],
    see: ['idea-entity', 'idea-special-links', 'address', 'aria-hidden', 'svg-icon', 'char-emoji'],
    kw: '전화 번호 아이콘 메일 이메일 봉투 우편 연락처 문의 phone telephone mail envelope',
  },
  {
    id: 'char-music', name: '&sung; · &#9835;', ko: '음표 기호', cat: 'entity', lv: 2, kind: 'char',
    easy: '음표를 그린 글자예요. 노래 제목 옆이나 소리를 켜는 단추에 써서 소리가 있다는 것을 알려요.',
    pro: '꼬리가 하나인 ♪ 는 &sung; 이라는 이름이 있고, 나머지 음표는 번호로 적어요. 악보에 쓰는 내림표, 제자리표, 올림표는 &flat;, &natural;, &sharp; 로 적어요. 올림표 ♯ 은 자판의 # 과 다른 글자예요. 글자만으로는 소리가 나지 않으니 소리는 <audio> 로 넣어요.',
    tips: ['자막에서는 노랫말의 앞뒤에 ♪ 를 붙여 말과 구별해요.', '음표만 있는 단추에는 aria-label="소리 켜기" 처럼 이름을 붙여요.'],
    code: `<p class="big">&#9833; &sung; &#9835; &#9836;</p>
<p>&sung; 파도 소리를 들으며 걸어요 &sung;</p>`,
    css: `.big {
  margin: 0;
  color: #3451c6;
  font-size: 56px;
  line-height: 1.2;
}`,
    attrs: [['&sung;', '♪ 8분음표', '&#9834;'], ['&#9835;', '♫ 이어진 8분음표', '&#x266B;'], ['&#9833;', '♩ 4분음표', '&#x2669;'], ['&#9836;', '♬ 이어진 16분음표', '&#x266C;'], ['&flat;', '♭ 내림표', '&#9837;'], ['&natural;', '♮ 제자리표', '&#9838;'], ['&sharp;', '♯ 올림표', '&#9839;']],
    see: ['idea-entity', 'audio', 'track', 'attr-controls', 'char-emoji', 'js:make-piano'],
    kw: '음악 노래 음표 소리 높은음 샵 플랫 악보 8분음표 자막 노래 표시 music note sharp flat',
  },
  {
    id: 'char-numeric', name: '&#44032; · &#xAC00;', ko: '번호로 적는 글자', cat: 'entity', lv: 2, kind: 'char',
    easy: '글자마다 정해진 번호를 적어 글자를 불러내는 법이에요. 이름이 없는 글자도, 자판에 없는 글자도 적을 수 있어요.',
    pro: '&# 뒤에 번호를 적고 ; 로 끝내요. 숫자만 적으면 열 개씩 세는 십진수, 앞에 x 를 붙이면 열여섯씩 세는 십육진수로 읽어요. 유니코드 표의 U+AC00 은 십육진수라서 &#xAC00; 으로 옮기면 돼요. 같은 글자를 CSS 에서는 "\\AC00", JS 에서는 "\\uAC00" 으로 적어요.',
    tips: ['x 를 빼먹으면 다른 글자가 나와요. &#x2665; 는 하트지만 &#2665; 는 인도 북쪽에서 쓰는 숫자예요.', '글자의 번호는 JS 의 "가".codePointAt(0) 로 알 수 있어요. 뒤에 toString(16) 을 붙이면 십육진수가 돼요.', '우리글까지 번호로 적지는 않아요. <meta charset="utf-8"> 이 있으면 그대로 적어도 돼요.'],
    code: `<p><code>&amp;#44032;</code> <b>&#44032;</b></p>
<p><code>&amp;#xAC00;</code> <b>&#xAC00;</b></p>`,
    css: `p { margin: 0; }
code { font-size: 20px; }
b {
  color: #3451c6;
  font-size: 48px;
  line-height: 1.2;
}`,
    attrs: [['&#44032;', '가', '&#xAC00;'], ['&#51228;', '제', '&#xC81C;'], ['&#51452;', '주', '&#xC8FC;'], ['&#65;', 'A', '&#x41;']],
    see: ['idea-entity', 'idea-encoding', 'char-emoji', 'css:content', 'js:string-code-point', 'js:string-escape', 'js:to-string-radix'],
    kw: '유니코드 번호 코드 포인트 십진수 십육진수 10진수 16진수 글자 번호 숫자 참조 unicode code point hex 한글 코드',
  },
] satisfies HtmlEntry[]

// 이제는 쓰지 않는 태그와 속성. 옛 코드를 읽을 때 찾아봐요. 지금은 무엇으로 바꿔 쓰는지를 같이 보여 줘요
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'old-center', name: '<center>', ko: '가운데로 (옛 태그)', cat: 'old', lv: 3, kind: 'el', box: 'block', old: true,
    easy: '안에 든 것을 모두 가운데로 모으던 옛날 태그예요. 지금은 CSS 의 text-align 이나 margin 으로 해요.',
    pro: 'HTML 4 에서 쓰지 않기를 권했고 HTML5 에서 표준에서 빠졌어요. 브라우저는 옛 페이지를 위해 지금도 그려 줘요. text-align: center 와 달리 글자뿐 아니라 안의 표나 너비를 정한 상자까지 가운데로 보내요. 그래서 바꿀 때는 글은 text-align: center, 상자는 margin-inline: auto 로 나눠 적어요.',
    tips: ['옛 코드의 align="center" 도 같은 일을 하던 속성이에요. 똑같이 CSS 로 바꿔요.', '이메일을 짤 때는 옛 메일 앱 때문에 아직 쓰는 사람도 있어요.'],
    code: `<!-- 옛날에는 -->
<center>나의 여행 기록</center>

<!-- 지금은 -->
<p class="title">나의 여행 기록</p>`,
    css: `center { background: #f0e6d8; }
.title {
  background: #dbe1ff;
  text-align: center;
}`,
    see: ['idea-old-tags', 'old-align', 'old-font', 'css:text-align', 'css:margin-auto', 'css:justify-center'],
    kw: '가운데 정렬 센터 중앙 옛날 태그 deprecated 폐기',
  },
  {
    id: 'old-font', name: '<font>', ko: '글자 꾸밈 (옛 태그)', cat: 'old', lv: 3, kind: 'el', box: 'inline', old: true,
    easy: '글자의 색과 크기, 글꼴을 바꾸던 옛 태그예요. 지금은 CSS 의 color, font-size, font-family 로 꾸며요.',
    pro: 'size 는 1 부터 7 까지이고 안 적으면 3 이에요. +2 처럼 적으면 3 에서 두 단계 키운 5 가 돼요. 7 은 보통 글자의 세 배예요. 1999년의 HTML 4.01 이 이미 쓰지 말라고 했고, 지금 표준에는 없어요. 브라우저는 옛 페이지를 위해 그대로 그려 줘요. font 에 바로 건 CSS 는 이 속성을 이기지만, 둘레의 p 에 건 CSS 는 못 이겨요.',
    tips: ['색 이름을 틀려도 무시하지 않고 엉뚱한 색을 칠해요. color="weather" 라고 적으면 빨강이 나와요.', '옛 글을 옮길 때는 글자마다 적힌 색과 크기를 class 몇 개로 모아요. 나중에 색을 바꿀 때 한 줄만 고치면 돼요.'],
    code: `<!-- 옛날에는 -->
<p><font color="#b3400a" size="6">맑음</font> 서울 18도</p>

<!-- 지금은 -->
<p class="now"><span class="sky">맑음</span> 서울 18도</p>`,
    css: `p {
  margin: 0 0 8px;
  padding: 2px 12px;
  background: #f0e6d8;
}
.now { background: #dbe1ff; }
.sky {
  color: #b3400a;
  font-size: 32px;
}`,
    attrs: [['color', '글자 색', '#b3400a'], ['size', '1 부터 7 까지의 크기. 안 적으면 3', '6 · +2'], ['face', '글꼴 이름', 'serif']],
    see: ['idea-old-tags', 'old-big', 'old-center', 'css:color', 'css:font-size', 'css:font-family'],
    kw: '폰트 글자색 글자크기 글씨체 서체 꾸미기 face 옛날코드',
  },
  {
    id: 'old-marquee', name: '<marquee>', ko: '흐르는 글 (옛 태그)', cat: 'old', lv: 3, kind: 'el', box: 'inline', old: true, still: 0.35,
    easy: '글이 전광판처럼 옆으로 흘러가던 옛 태그예요. 지금도 움직이지만 쓰지 않아요. 꼭 흐르게 해야 하면 CSS 애니메이션으로 만들어요.',
    pro: '안 적으면 오른쪽에서 나와 왼쪽으로 끝없이 흘러요. 어느 표준에도 실리지 않은 채 널리 퍼졌어요. 지금 HTML 표준은 쓰지 말라고 하면서도 어떻게 그릴지는 적어 뒀어요. 그래서 크롬, 사파리, 파이어폭스에서 모두 움직여요. JS 로는 stop() 과 start() 로 멈추고 다시 흐르게 해요.',
    tips: ['5초 넘게 저절로 움직이는 글에는 멈출 방법이 있어야 해요. 예시의 아래쪽은 마우스를 올리면 멈춰요.', '움직임 줄이기를 켜면 파이어폭스는 글을 멈춰 보여 주지만, 크롬과 사파리는 그대로 흘려요.', '급한 소식일수록 흘리지 않아요. 글이 지나가 버리면 다시 올 때까지 읽을 수 없어요.'],
    code: `<!-- 옛날에는 -->
<marquee>제주에 비가 와요. 우산을 챙겨요.</marquee>

<!-- 지금은 -->
<div class="news">
  <p>제주에 비가 와요. 우산을 챙겨요.</p>
</div>`,
    css: `marquee,
.news {
  width: 240px;
  padding: 8px 0;
  background: #f0e6d8;
}
.news {
  overflow: hidden;
  background: #dbe1ff;
}
.news p {
  width: max-content;
  margin: 0;
  animation: pass 8s linear infinite;
}
.news:hover p { animation-play-state: paused; }
@keyframes pass {
  from { translate: 240px; }
  to { translate: -100%; }
}
@media (prefers-reduced-motion: reduce) {
  .news p { animation: none; }
}`,
    attrs: [['direction', '흐르는 쪽. 안 적으면 left', 'right · up · down'], ['behavior', '한 번 들어와 멈추거나(slide) 양쪽으로 튕겨요(alternate)', 'alternate'], ['scrollamount', '한 번에 옮기는 거리. 안 적으면 6', '3'], ['scrolldelay', '옮기고 쉬는 시간(밀리초). 안 적으면 85', '100'], ['loop', '되풀이할 횟수. 안 적으면 끝없이', '2']],
    see: ['css:make-marquee', 'old-blink', 'css:animation-play-state', 'css:mq-prefers-reduced-motion', 'idea-old-tags'],
    kw: '마퀴 전광판 흘러가는글 자막 공지 움직이는글씨 스크롤 광고판',
  },
  {
    id: 'old-blink', name: '<blink>', ko: '깜빡이는 글 (옛 태그)', cat: 'old', lv: 3, kind: 'el', box: 'inline', old: true, still: 0.1,
    easy: '글자를 깜빡이게 하던 옛 태그예요. 지금은 어느 브라우저에서도 깜빡이지 않고 보통 글자로만 보여요.',
    pro: '한 번도 표준이 된 적이 없어요. 끝까지 깜빡여 주던 파이어폭스도 2013년에 나온 23판에서 뺐어요. 이제는 모르는 태그로 읽어서 안의 글만 나와요. CSS 에도 text-decoration: blink 가 남아 있어 적을 수는 있지만, 깜빡이지 않아요. 꼭 깜빡여야 하면 @keyframes 로 만들고 몇 번 뒤에 멈추게 해요.',
    tips: ['1초에 세 번 넘게 번쩍이면 발작을 일으킬 수 있어요. 예시는 1초에 한 번씩, 세 번만 깜빡여요.', '아주 사라지게 하지 말고 흐려지게만 해요. 사라진 동안에는 글을 읽을 수 없어요.', '급하게 뜬 소식은 깜빡임보다 role="alert" 가 확실해요. 새로 나타나는 순간 화면 낭독기가 읽어 줘요.'],
    code: `<!-- 옛날에는. 이제는 깜빡이지 않아요 -->
<p><blink>비행기가 늦어져요</blink></p>

<!-- 지금은 -->
<p class="alert">비행기가 늦어져요</p>`,
    css: `p {
  margin: 0 0 8px;
  padding: 8px 14px;
  background: #f0e6d8;
}
.alert {
  background: #b3400a;
  color: #fff;
  font-weight: bold;
  animation: call 1s steps(1) 3;
}
@keyframes call {
  50% { opacity: 0.4; }
}
@media (prefers-reduced-motion: reduce) {
  .alert { animation: none; }
}`,
    see: ['old-marquee', 'role-alert', 'css:at-keyframes', 'css:fn-steps', 'css:make-blink-cursor'],
    kw: '블링크 깜빡깜빡 깜박이 반짝이는글 번쩍 점멸 경고',
    mdn: 'Glossary/blink_element',
  },
  {
    id: 'old-big', name: '<big>', ko: '크게 (옛 태그)', cat: 'old', lv: 3, kind: 'el', box: 'inline', old: true,
    easy: '둘레 글자보다 한 단계 크게 하던 옛 태그예요. 지금은 CSS 의 font-size 로 키우고, 중요한 말이면 strong 도 함께 써요.',
    pro: '한 번 감싸면 둘레 글자의 1.2배, 두 번 겹치면 1.44배가 돼요. 크게 보일 뿐 뜻이 없는 태그라 HTML5 에서 빠졌고, 브라우저는 아직 크게 그려 줘요. 짝이던 small 은 지금도 써요. 작은 글자가 아니라 저작권이나 유의 사항 같은 덧붙이는 글이라는 뜻으로 바뀌어 남았어요.',
    tips: ['제목이라서 키우는 것이면 big 도 font-size 도 아니고 h1 에서 h6 을 써요. 그래야 낭독기와 검색이 제목인 줄 알아요.', '겹칠 때마다 커지는 것이 싫으면 em 대신 rem 으로 크기를 적어요.'],
    code: `<!-- 옛날에는 -->
<p>서울은 지금 <big><big>18도</big></big>예요.</p>

<!-- 지금은 -->
<p class="now">서울은 지금 <strong>18도</strong>예요.</p>`,
    css: `p {
  margin: 0 0 8px;
  padding: 4px 12px;
  background: #f0e6d8;
}
.now { background: #dbe1ff; }
strong { font-size: 1.5em; }`,
    see: ['small', 'strong', 'old-font', 'css:font-size', 'css:unit-em'],
    kw: '빅 큰글씨 글자키우기 글자크기 확대 small반대',
  },
  {
    id: 'old-strike', name: '<strike>', ko: '가운데 줄 (옛 태그)', cat: 'old', lv: 3, kind: 'el', box: 'inline', old: true,
    easy: '글자 가운데에 줄을 긋던 옛 태그예요. 지금은 지운 글이면 del, 이제 맞지 않는 정보면 s 로 바꿔요.',
    pro: '셋 다 기본 모양은 CSS 의 text-decoration: line-through 로 똑같아요. strike 는 줄을 그었다는 것만 말하고 왜 그었는지는 말하지 않아서 표준에서 빠졌어요. s 도 HTML 4.01 에서는 쓰지 말라던 태그였어요. HTML5 가 ‘이제 맞지 않는 것’이라는 뜻을 주어 되살렸어요.',
    tips: ['한꺼번에 찾아 바꾸지 말고 하나씩 봐요. 같은 줄이라도 지운 글과 지난 정보가 섞여 있어요.', '뜻 없이 꾸밈으로 그은 줄이면 태그를 빼고 CSS 의 text-decoration 만 남겨요.'],
    code: `<!-- 옛날에는 -->
<p><strike>우산 챙기기</strike></p>

<!-- 지금은: 지운 글이나 끝낸 일 -->
<p class="now"><del>우산 챙기기</del></p>

<!-- 지금은: 이제 맞지 않는 정보 -->
<p class="now">출발 <s>18:30</s> 19:10</p>`,
    css: `p {
  margin: 0 0 8px;
  padding: 4px 14px;
  background: #f0e6d8;
}
.now { background: #dbe1ff; }`,
    see: ['vs-del-s', 's', 'del', 'css:text-decoration-line', 'idea-old-tags'],
    kw: '스트라이크 취소선 가로줄 삭선 줄긋기 지운글 할인가',
  },
  {
    id: 'old-tt', name: '<tt>', ko: '타자기 글꼴 (옛 태그)', cat: 'old', lv: 3, kind: 'el', box: 'inline', old: true,
    easy: '글자를 타자기로 친 듯한 글꼴로 바꾸던 옛 태그예요. 지금은 코드면 code, 누를 키면 kbd, 컴퓨터가 내놓은 글이면 samp 를 써요.',
    pro: '이름은 글자를 찍어 보내던 기계 teletype 에서 왔어요. 글자 너비가 모두 같은 고정폭 글꼴로 바꿀 뿐, 무엇을 적은 글인지는 말하지 않아서 빠졌어요. code, kbd, samp 도 기본 글꼴이 같아서, 태그 이름만 바꿔도 모습은 그대로예요. 뜻 없이 글꼴만 바꿀 때는 CSS 의 font-family: monospace 를 써요.',
    tips: ['모두 code 로 바꾸지 말고 무엇을 적은 것인지 봐요. 식의 변수 이름이면 var 가 맞아요.', '숫자 줄을 맞추려던 것이면 CSS 의 font-variant-numeric: tabular-nums 가 나아요. 글꼴은 그대로이고 숫자 너비만 같아져요.'],
    code: `<!-- 옛날에는 -->
<p><tt>weather.txt</tt> 를 열어요.</p>

<!-- 지금은 -->
<p class="now"><code>weather.txt</code> 를 열어요.</p>
<p class="now"><kbd>Enter</kbd> 를 눌러요.</p>`,
    css: `p {
  margin: 0 0 8px;
  padding: 4px 14px;
  background: #f0e6d8;
}
.now { background: #dbe1ff; }
kbd {
  padding: 0 6px;
  border: 1px solid #3451c6;
  border-radius: 4px;
}`,
    see: ['code', 'kbd', 'samp', 'var', 'css:font-monospace', 'idea-old-tags'],
    kw: '티티 텔레타이프 고정폭 모노스페이스 코드글꼴 teletype 같은너비',
  },
  {
    id: 'old-nobr', name: '<nobr>', ko: '줄 안 바꾸기 (옛 태그)', cat: 'old', lv: 3, kind: 'el', box: 'inline', old: true,
    easy: '안의 글이 줄 끝에서 둘로 나뉘지 않게 붙들던 옛 태그예요. 지금은 CSS 의 white-space: nowrap 으로 똑같이 해요.',
    pro: '어느 표준에도 실린 적이 없지만 널리 쓰여서, 지금도 세 브라우저가 모두 알아들어요. 칸보다 긴 글도 줄을 바꾸지 않고 그대로 밖으로 삐져나가요. 안에 wbr 을 넣으면 크롬만 그 자리에서 줄을 바꿔요. 사파리와 파이어폭스는 끝까지 한 줄로 둬요.',
    tips: ['전화번호, 날짜, 값처럼 짧은 말에만 써요. 긴 문장을 감싸면 휴대폰에서 화면이 옆으로 밀려요.', '낱말 둘만 붙이면 될 때는 그 사이의 빈칸을 &nbsp; 로 바꿔도 돼요.'],
    code: `<!-- 그냥 두면 -->
<p class="plain">출발하는 날은 12월 24일</p>

<!-- 옛날에는 -->
<p>출발하는 날은 <nobr>12월 24일</nobr></p>

<!-- 지금은 -->
<p class="now">출발하는 날은 <span>12월 24일</span></p>`,
    css: `p {
  width: 140px;
  margin: 0 0 8px;
  padding: 2px 8px;
  background: #f0e6d8;
}
.plain {
  background: none;
  outline: 1px dashed #9aa5e8;
}
.now { background: #dbe1ff; }
.now span { white-space: nowrap; }`,
    see: ['css:white-space', 'css:space-nowrap', 'char-nbsp', 'wbr', 'idea-old-tags'],
    kw: '노브레이크 줄바꿈막기 한줄로 전화번호안잘리게 붙여두기 nowrap',
  },
  {
    id: 'old-acronym', name: '<acronym>', ko: '머리글자 (옛 태그)', cat: 'old', lv: 3, kind: 'el', box: 'inline', old: true,
    easy: '낱말의 머리글자를 모아 만든 말을 표시하던 옛 태그예요. 지금은 줄인 말이면 무엇이든 abbr 하나로 적어요.',
    pro: '줄인 말 가운데 머리글자를 모은 것은 acronym, 나머지는 abbr 로 나눠 쓰게 했어요. 그런데 어느 쪽인지 헷갈리는 말이 많아서 HTML5 가 abbr 하나로 합쳤어요. 브라우저가 그리는 모양은 지금도 똑같아요. title 이 있으면 둘 다 점선 밑줄이 생기고, 마우스를 올리면 풀이가 떠요.',
    tips: ['옛 코드는 태그 이름만 abbr 로 바꾸면 끝이에요. title 은 그대로 둬요.', 'CSS 에 acronym 을 골라 꾸민 규칙이 남아 있는지도 같이 찾아봐요. 태그만 바꾸면 꾸밈이 사라져요.'],
    code: `<!-- 옛날에는 -->
<p>도착은 <acronym title="한국 표준시">KST</acronym> 10시예요.</p>

<!-- 지금은 -->
<p class="now">도착은 <abbr title="한국 표준시">KST</abbr> 10시예요.</p>`,
    css: `p {
  margin: 0 0 8px;
  padding: 4px 14px;
  background: #f0e6d8;
}
.now { background: #dbe1ff; }`,
    attrs: [['title', '풀어 쓴 말', '한국 표준시']],
    see: ['abbr', 'attr-title', 'old-tt', 'idea-old-tags'],
    kw: '아크로님 애크로님 약자 약어 줄임말 이니셜 두문자 풀이',
  },
  {
    id: 'old-applet', name: '<applet>', ko: '자바 넣기 (옛 태그)', cat: 'old', lv: 3, kind: 'el', box: 'inline', old: true,
    easy: '자바로 만든 작은 프로그램을 페이지에 넣던 옛 태그예요. 지금은 어느 브라우저에서도 돌아가지 않고, 안에 적어 둔 글만 보여요.',
    pro: '계산기나 움직이는 지도처럼 HTML 로 못 하던 것을 자바 프로그램으로 채우던 태그예요. 자바를 돌려 주던 플러그인은 보안 문제로 브라우저에서 모두 빠졌어요. 자바도 2026년에 나온 26판에서 애플릿 기능을 없앴어요. 이제는 모르는 태그로 읽어요. 같은 일은 JS 와 canvas 로 하고, 다른 파일을 넣을 때는 object 나 embed 를 써요.',
    tips: ['옛 페이지에 자바가 필요하다는 안내 글이 덩그러니 보이면 이 태그가 남아 있는 거예요.', '자바스크립트와 자바는 이름만 닮은 다른 언어예요. 애플릿을 JS 로 옮기려면 처음부터 새로 짜야 해요.'],
    code: `<!-- 옛날에는. 이제는 안의 글만 보여요 -->
<applet code="Weather.class" width="200" height="90">
  날씨를 보려면 자바가 필요해요.
</applet>

<!-- 지금은 -->
<img src="weather.svg" alt="해와 구름" width="96" height="72">`,
    css: `applet {
  display: block;
  margin-bottom: 8px;
  padding: 8px 12px;
  background: #f0e6d8;
}`,
    attrs: [['code', '돌릴 자바 프로그램 파일', 'Weather.class'], ['archive', '여러 파일을 묶은 것', 'weather.jar'], ['codebase', '파일들이 있는 폴더', '/java/'], ['width · height', '프로그램이 그려질 크기', '200']],
    see: ['object', 'embed', 'canvas', 'iframe', 'idea-old-tags'],
    kw: '애플릿 자바 java 플러그인 플래시 jar 옛날게임 실행안됨',
    mdn: 'Web/HTML/Reference/Elements/object',
  },
  {
    id: 'old-frameset', name: '<frameset> · <frame>', ko: '화면 나누기 (옛 태그)', cat: 'old', lv: 3, kind: 'el', box: 'etc', old: true,
    easy: '창을 칸으로 나눠 칸마다 다른 문서를 띄우던 옛 태그예요. 지금은 한 문서를 CSS 로 나누고, 다른 문서가 꼭 필요한 곳에만 iframe 을 써요.',
    pro: 'cols 나 rows 에 칸의 크기를 적고, 안에 frame 을 칸 수만큼 넣어요. 이런 문서에는 body 가 없고 그 자리에 frameset 이 와요. body 를 먼저 적으면 frameset 은 버려져요. 표준에서는 빠졌지만 세 브라우저 모두 아직 그려 줘서, 예시는 작은 창 안에 옛 문서를 통째로 띄웠어요. 나뉜 칸의 경계는 끌어서 옮길 수도 있어요.',
    tips: ['칸 안에서 다른 문서로 옮겨 가도 주소창은 그대로예요. 그래서 보던 쪽을 즐겨찾기하거나 남에게 보낼 수 없었어요.', '휴대폰에서도 칸 수가 그대로라 글이 손톱만 해져요. CSS 그리드로 바꾸고 좁은 화면에서는 한 칸으로 내려요.', '쪽마다 같은 메뉴를 넣으려고 쓰던 것이면, 이제는 서버나 빌드 도구가 메뉴를 합쳐 넣게 해요.'],
    code: `<!-- 옛날에는 -->
<iframe title="칸을 나눈 옛 문서" srcdoc='
  <frameset cols="40%,60%">
    <frame src="weather.svg">
    <frame src="mountain.svg">
  </frameset>'></iframe>

<!-- 지금은 -->
<div class="split">
  <img src="weather.svg" alt="해와 구름">
  <img src="mountain.svg" alt="산과 해">
</div>`,
    css: `iframe,
.split {
  box-sizing: border-box;
  width: 240px;
  height: 84px;
  border: 6px solid #f0e6d8;
}
.split {
  display: grid;
  grid-template-columns: 2fr 3fr;
  gap: 6px;
  margin-top: 8px;
  border-color: #dbe1ff;
  background: #dbe1ff;
}
.split img {
  width: 100%;
  height: 72px;
  object-fit: cover;
}`,
    attrs: [['cols · rows', '칸의 너비나 높이. * 는 남은 만큼', '30%,*'], ['src', 'frame 이 띄울 문서', 'menu.html'], ['name', 'a 의 target 에 적을 칸 이름', 'main'], ['noresize', 'frame 의 경계를 끌어 옮기지 못하게 해요'], ['frameborder', '칸 사이의 선. 없애려면 0', '0']],
    see: ['iframe', 'attr-target', 'css:grid-template-columns', 'css:display-grid', 'idea-old-tags'],
    kw: '프레임셋 프레임 frame noframes 화면분할 창나누기 왼쪽메뉴 고정메뉴',
  },
  {
    id: 'old-bgcolor', name: 'bgcolor · text · link', ko: '색 (옛 속성)', cat: 'old', lv: 3, kind: 'attr', old: true,
    easy: '페이지와 표의 바탕색, 글자색, 링크 색을 태그에 바로 적던 옛 속성이에요. 지금은 모두 CSS 로 정해요.',
    pro: 'bgcolor 는 body 와 표의 태그에 적고, text 와 link 는 body 에만 적어요. 표준에서는 빠졌지만 세 브라우저 모두 아직 칠해 줘요. 다만 힘이 가장 약한 꾸밈으로 쳐서, 같은 요소의 색을 정한 CSS 가 하나라도 있으면 져요. bgcolor 는 background-color 로, text 는 color 로 옮겨요. link 는 a:link 의 color 가 돼요.',
    tips: ['옛 코드는 ffd65a 처럼 # 을 빼고 적어도 색이 나왔어요. CSS 로 옮길 때는 # 을 꼭 붙여요.', '바탕색만 옮기고 글자색을 빠뜨리면 어두운 바탕에 검은 글자가 남아요. 둘은 늘 함께 옮겨요.', 'p 나 div 에는 적어도 듣지 않아요. 글 뒤를 칠하려고 한 칸짜리 표를 만들던 까닭이에요.'],
    code: `<!-- 옛날에는 -->
<iframe title="색을 적은 옛 문서" srcdoc='
  <body bgcolor="#16205e" text="#ffffff" link="#ffd65a">
    오늘 밤은 <a href="#star">별이 많아요</a>.
  </body>'></iframe>

<!-- 지금은 -->
<p class="night">오늘 밤은 <a href="#star">별이 많아요</a>.</p>`,
    css: `iframe,
.night {
  box-sizing: border-box;
  width: 240px;
  height: 60px;
  margin: 0 0 8px;
  border: 6px solid #f0e6d8;
}
.night {
  padding: 8px;
  border-color: #dbe1ff;
  background-color: #16205e;
  color: #fff;
}
.night a { color: #ffd65a; }`,
    attrs: [['bgcolor', '바탕색. body, table, tr, td 에', '#16205e'], ['text', '글자색. body 에만', '#ffffff'], ['link', '링크 색. body 에만', '#ffd65a'], ['vlink · alink', '가 본 링크의 색과 누르는 동안의 색', '#9aa5e8'], ['background', '바탕 그림. body 와 표에', 'night.svg']],
    see: ['old-font', 'old-table-border', 'css:background-color', 'css:color', 'css:link', 'idea-old-tags'],
    kw: '배경색 바탕색 글씨색 vlink alink 비지컬러 표색깔 옛날홈페이지',
    mdn: 'Web/HTML/Reference/Elements/body',
  },
  {
    id: 'old-align', name: 'align · valign', ko: '정렬 (옛 속성)', cat: 'old', lv: 3, kind: 'attr', old: true,
    easy: '글이나 표의 칸에서 내용을 어느 쪽에 붙일지 적던 옛 속성이에요. 지금은 CSS 의 text-align 과 vertical-align 으로 해요.',
    pro: 'align 은 가로, valign 은 세로예요. 같은 align 이라도 어디에 적었느냐에 따라 하는 일이 달라요. td 나 p 에서는 안의 글을 정렬해요. table 과 img 에 left 나 right 를 적으면 그 자체가 옆으로 떠서 글이 감싸 흘러요. 그래서 CSS 로 옮길 때 글은 text-align, 표와 그림은 float 나 margin 이에요. 칸에 valign 을 안 적으면 세로로 가운데예요.',
    tips: ['칸마다 적힌 align 을 하나씩 옮기지 않아요. td:nth-child(3) 처럼 열을 골라 규칙 하나로 모아요.', '숫자 열은 오른쪽, 글 열은 왼쪽에 맞추면 자릿수가 한눈에 들어와요.'],
    code: `<!-- 옛날에는 -->
<table>
  <tr>
    <td align="left" valign="top">서울</td>
    <td align="center">부산</td>
    <td align="right" valign="bottom">제주</td>
  </tr>
</table>

<!-- 지금은 -->
<table class="now">
  <tr>
    <td class="start">서울</td>
    <td class="center">부산</td>
    <td class="end">제주</td>
  </tr>
</table>`,
    css: `table {
  width: 240px;
  margin-bottom: 8px;
}
td {
  width: 33%;
  height: 56px;
  background: #f0e6d8;
}
.now td { background: #dbe1ff; }
.start { vertical-align: top; }
.center { text-align: center; }
.end {
  text-align: end;
  vertical-align: bottom;
}`,
    attrs: [['align', '가로로 붙일 쪽', 'left · center · right'], ['valign', '세로로 붙일 쪽. 표의 칸과 줄에', 'top · middle · bottom']],
    see: ['old-center', 'css:text-align', 'css:vertical-align', 'css:margin-auto', 'css:float', 'td'],
    kw: '얼라인 왼쪽 오른쪽 가운데맞춤 세로정렬 위로붙이기 표정렬',
    mdn: 'Web/HTML/Reference/Elements/td',
  },
  {
    id: 'old-table-border', name: 'border · cellpadding · cellspacing', ko: '표의 선 (옛 속성)', cat: 'old', lv: 3, kind: 'attr', old: true,
    easy: '표의 선, 칸 안쪽의 여백, 칸 사이의 틈을 table 태그에 바로 적던 옛 속성이에요. 지금은 CSS 의 border, padding, border-spacing 으로 해요.',
    pro: 'border 의 수는 표 바깥 선에만 먹고, 칸의 선은 1px 로 똑같이 생겨요. cellpadding 은 모든 칸의 padding 이고 안 적으면 1px 이에요. cellspacing 은 칸 사이의 틈이고 안 적으면 2px 이에요. CSS 에 border-collapse: collapse 가 있으면 이 틈은 없어져요.',
    tips: ['선이 두 줄로 보이는 것은 표와 칸이 저마다 선을 그리고 그 사이에 틈이 있어서예요. border-collapse: collapse 로 합쳐요.', 'CSS 로 옮길 때 border 를 table 에만 적으면 바깥 선만 생겨요. th 와 td 에도 적어요.'],
    code: `<!-- 옛날에는 -->
<table border="3" cellpadding="8" cellspacing="5">
  <tr><td>서울</td><td>맑음</td></tr>
  <tr><td>부산</td><td>비</td></tr>
</table>

<!-- 지금은 -->
<table class="now">
  <tr><td>서울</td><td>맑음</td></tr>
  <tr><td>부산</td><td>비</td></tr>
</table>`,
    css: `table {
  display: inline-table;
  margin-right: 10px;
  background: #f0e6d8;
}
.now {
  border-collapse: collapse;
  background: #dbe1ff;
}
.now td {
  padding: 8px;
  border: 1px solid #3451c6;
}`,
    attrs: [['border', '표 바깥 선의 굵기', '1'], ['cellpadding', '모든 칸의 안쪽 여백. 안 적으면 1', '8'], ['cellspacing', '칸과 칸 사이의 틈. 안 적으면 2', '5'], ['rules · frame', '선을 어디에 그을지', 'rows · void']],
    see: ['table', 'css:border-collapse', 'css:border-spacing', 'css:padding', 'css:make-table', 'old-bgcolor'],
    kw: '보더 셀패딩 셀스페이싱 표테두리 두줄 겹선 칸간격 표여백',
    mdn: 'Web/HTML/Reference/Elements/table',
  },
  {
    id: 'old-name-anchor', name: '<a name>', ko: '자리 이름 (옛 속성)', cat: 'old', lv: 3, kind: 'attr', old: true,
    easy: '문서 안의 한 자리에 이름을 붙이려고 빈 a 태그를 깃발처럼 꽂던 옛 방법이에요. 지금은 제목 같은 요소에 id 를 바로 붙여요.',
    pro: 'href="#이름" 을 누르면 브라우저는 같은 id 를 먼저 찾고, 없을 때만 a 의 name 을 찾아요. 지금 표준은 낡았지만 틀리지는 않은 것으로 쳐서, 검사기도 오류가 아니라 주의만 줘요. a 말고 p 나 div 에 적은 name 은 자리가 되지 않아요. 입력 칸의 name 은 서버로 보낼 이름이라 전혀 다른 속성이고, 지금도 꼭 써요.',
    tips: ['이미 퍼진 주소는 끊기지 않아요. name 에 있던 이름을 그대로 id 로 옮기면 옛 링크도 같은 곳으로 와요.', '도착한 제목을 :target 으로 칠하고 싶으면 id 여야 해요. name 이면 빈 a 태그만 골라져서 아무것도 안 보여요.'],
    code: `<!-- 옛날에는: 제목 앞에 빈 태그를 꽂았어요 -->
<a name="jeju"></a>
<h3>제주</h3>

<!-- 지금은: 제목에 바로 붙여요 -->
<h3 id="busan">부산</h3>

<p><a href="#jeju">제주로</a> <a href="#busan">부산으로</a></p>`,
    css: `a[name]::before,
h3[id]::before {
  margin-right: 8px;
  padding: 2px 8px;
  background: #f0e6d8;
  font: 13px monospace;
  content: '<a name="jeju">';
}
h3[id]::before {
  background: #dbe1ff;
  content: 'id="busan"';
}
h3 { margin: 4px 0 12px; }
:target { background: #ffd65a; }`,
    attrs: [['name', 'a 에 적는 자리 이름. 지금은 id 로', 'jeju'], ['href', '그 자리로 가는 주소', '#jeju']],
    see: ['attr-id', 'idea-fragment-links', 'a', 'attr-name', 'css:target', 'css:scroll-margin'],
    kw: '앵커 네임 책갈피 북마크 목차 바로가기 페이지안이동 안가짐',
    mdn: 'Web/HTML/Reference/Elements/a',
  },
  {
    id: 'old-table-layout', name: '표로 화면 짜기', ko: '칸에 화면을 담던 법', cat: 'old', lv: 3, kind: 'idea', old: true,
    easy: '선을 숨긴 표의 칸에 머리와 메뉴, 글을 나눠 담아 화면을 짜던 옛 방법이에요. 지금은 뜻에 맞는 태그를 쓰고 CSS 그리드로 나눠요.',
    pro: 'CSS 로 칸을 나누기 어렵던 때에는 표가 줄과 칸을 맞추는 가장 쉬운 길이었어요. 대신 글의 차례가 화면 모양에 묶이고, 휴대폰에서 메뉴를 글 아래로 내릴 수 없어요. 낭독기가 메뉴와 글을 몇 행 몇 열의 표로 읽기도 해요. 표는 이제 도시별 기온처럼 줄과 칸에 저마다 뜻이 있는 자료에만 써요.',
    tips: ['당장 못 고치는 옛 표에는 role="none" 을 적어요. 낭독기가 표라고 말하지 않고 안의 글만 읽어요.', '메일 편지는 아직 표로 짜요. 메일 앱마다 알아듣는 CSS 가 달라서예요.', '줄과 칸의 제목을 붙일 수 있으면 진짜 표이고, 붙일 말이 없으면 배치예요.'],
    code: `<!-- 옛날에는 -->
<table width="240" cellspacing="4" cellpadding="8">
  <tr><td colspan="2">나의 여행 기록</td></tr>
  <tr><td width="50">메뉴</td><td>제주에서 보낸 사흘</td></tr>
</table>

<!-- 지금은 -->
<div class="page">
  <header>나의 여행 기록</header>
  <nav>메뉴</nav>
  <main>제주에서 보낸 사흘</main>
</div>`,
    css: `td { background: #f0e6d8; }
.page {
  display: grid;
  grid-template-columns: 66px 1fr;
  gap: 4px;
  width: 232px;
  margin: 8px 4px 0;
}
.page > * {
  padding: 8px;
  background: #dbe1ff;
}
.page header { grid-column: 1 / -1; }`,
    see: ['table', 'idea-semantic', 'role-none', 'css:display-grid', 'css:grid-template-areas', 'old-frameset'],
    kw: '테이블레이아웃 표배치 레이아웃 화면구성 옛날홈페이지 이메일템플릿 메일',
    mdn: 'Web/CSS/Guides/Grid_layout',
  },
  {
    id: 'old-conditional-comment', name: '<!--[if IE]>', ko: '익스플로러용 주석', cat: 'old', lv: 3, kind: 'idea', old: true,
    easy: '옛 익스플로러만 안을 읽고 다른 브라우저는 주석으로 넘기던 글이에요. 익스플로러에만 다른 CSS 나 스크립트를 줄 때 썼어요.',
    pro: '익스플로러 5 부터 9 까지 알아들었고, 10 부터는 익스플로러도 보통 주석으로 넘겨요. [if lt IE 9] 처럼 판을 골라 적을 수 있었어요. 예시의 첫 묶음은 통째로 주석이라 안 보여요. 둘째 묶음은 앞뒤의 주석을 따로 닫아서 안의 글이 주석 밖에 있어요. 그래서 다른 브라우저에만 보여요.',
    tips: ['지금은 브라우저의 이름이 아니라 그 기능이 되는지를 물어요. CSS 기능은 @supports 나 JS 의 CSS.supports() 로 물어요.', '옛 페이지에 남은 [if lt IE 9] 묶음은 지워도 돼요. 이제 읽는 곳은 회사에서 켜 둔 엣지의 IE 모드 정도예요.', '메일 편지의 [if mso] 는 지우지 않아요. 윈도우의 클래식 아웃룩이 아직 읽어요.'],
    code: `<!-- 옛날에는 -->
<!--[if lte IE 9]>
  <p>익스플로러 9 까지만 이 글을 보여 줬어요.</p>
<![endif]-->

<!--[if !IE]><!-->
  <p>다른 브라우저에는 이 글이 보여요.</p>
<!--<![endif]-->

<!-- 지금은: CSS 에게 그 기능이 되는지 물어요 -->
<p class="now">그리드가 되는 브라우저에 보여요.</p>`,
    css: `p {
  margin: 0 0 8px;
  padding: 6px 12px;
  background: #f0e6d8;
}
.now {
  display: none;
  background: #dbe1ff;
}
@supports (display: grid) {
  .now { display: block; }
}`,
    attrs: [['lt IE 9', '9 보다 낮은 판'], ['lte IE 9', '9 까지의 판'], ['gt IE 8', '8 보다 높은 판'], ['!IE', '익스플로러가 아닌 것']],
    see: ['comment', 'css:at-supports', 'js:css-supports', 'doctype', 'idea-quirks-mode'],
    kw: '조건부주석 익스플로러 IE 인터넷익스플로러 if lt IE html5shiv 아웃룩 mso 구형브라우저',
  },
] satisfies HtmlEntry[]

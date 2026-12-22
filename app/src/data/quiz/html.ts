// HTML 수준 알아보기: 1 입문, 2 기초, 3 중급, 4 고급. 단계마다 열두 문제, pick 의 첫째가 정답이에요.
import type { Quiz } from '../../types'

export default [
  // ─── 1 입문: 이름을 알아보는 수준 ───
  {
    id: 'html-1-01', lv: 1, topic: 'frame',
    q: '페이지에서 가장 큰 제목을 쓰는 태그는 무엇일까요?',
    pick: ['<h1>', '<h6>', '<title>', '<header>'],
    why: '제목은 h1 부터 h6 까지 있고 숫자가 작을수록 큰 제목이에요. title 은 브라우저 탭에 보이는 이름이고, header 는 머리 부분을 묶는 틀이에요.',
    see: ['h1', 'title', 'header'],
  },
  {
    id: 'html-1-02', lv: 1, topic: 'text',
    q: '누르면 다른 페이지로 가는 링크를 만드는 태그는 무엇일까요?',
    pick: ['<a>', '<link>', '<nav>', '<href>'],
    why: 'a 의 href 에 갈 곳을 적으면 링크가 돼요. link 는 head 에서 CSS 파일을 잇는 태그이고, href 는 a 에 붙이는 속성이에요.',
    see: ['a', 'attr-href', 'link'],
  },
  {
    id: 'html-1-03', lv: 1, topic: 'media',
    q: 'alt 에 적은 글은 언제 쓰일까요?',
    code: `<img src="weather.svg" alt="구름 사이로 나온 해">`,
    pick: ['그림이 안 보일 때 대신 보이거나 읽혀요', '마우스를 올리면 그림 위에 말풍선으로 떠요', '그림 아래에 설명 글로 늘 함께 보여요', '그림을 내려받을 때 파일 이름으로 쓰여요'],
    why: 'alt 는 그림을 대신하는 글이라서 그림이 뜨지 않으면 그 자리에 보이고, 화면 낭독기가 읽어 줘요. 마우스를 올렸을 때 뜨는 말풍선은 title 속성이 만들어요.',
    see: ['attr-alt', 'img', 'attr-title'],
  },
  {
    id: 'html-1-04', lv: 1, topic: 'table',
    q: '이 표는 화면에 어떻게 보일까요?',
    code: `<table>
  <tr><td>서울</td><td>맑음</td></tr>
  <tr><td>부산</td><td>흐림</td></tr>
</table>`,
    pick: ['가로 두 줄, 줄마다 칸 둘', '가로 네 줄, 줄마다 칸 하나', '가로 한 줄에 칸 넷', '가로 두 줄, 줄마다 칸 하나'],
    why: 'tr 하나가 가로줄 하나이고, 그 안의 td 하나하나가 칸이에요. tr 이 둘이고 저마다 td 가 둘이라서 두 줄, 두 칸이에요.',
    see: ['tr', 'td', 'table'],
  },
  {
    id: 'html-1-05', lv: 1, topic: 'form',
    q: '사용자가 글자를 적는 한 줄짜리 칸을 만드는 태그는 무엇일까요?',
    pick: ['<input>', '<label>', '<button>', '<form>'],
    why: 'input 은 type 에 따라 여러 가지 칸이 되고, type 을 안 적으면 한 줄 글자 칸이에요. label 은 칸의 이름표, form 은 칸들을 묶어 보내는 틀이에요.',
    see: ['input', 'input-text', 'label', 'textarea'],
  },
  {
    id: 'html-1-06', lv: 1, topic: 'active',
    q: 'script 태그 안에는 무엇을 적을까요?',
    code: `<p id="out"></p>
<script>
  document.querySelector('#out').textContent = '맑음';
</script>`,
    pick: ['JS 코드', 'CSS 꾸밈', '화면에 그대로 보일 글', '그림 파일의 주소'],
    why: 'script 에는 JS 를 적거나 src 로 JS 파일을 불러와요. CSS 는 style 태그에 적거나 link 로 불러와요.',
    see: ['script', 'style', 'noscript'],
  },
  {
    id: 'html-1-07', lv: 1, topic: 'attr',
    q: '여러 요소에 같은 이름표를 붙여 CSS 로 한꺼번에 꾸밀 때 쓰는 속성은 무엇일까요?',
    pick: ['class', 'id', 'name', 'title'],
    why: 'class 는 여러 요소에 같은 이름을 붙일 수 있어서 CSS 의 .이름 으로 한꺼번에 골라요. id 는 페이지 안에서 하나뿐인 이름이에요.',
    see: ['attr-class', 'attr-id', 'css:sel-class'],
  },
  {
    id: 'html-1-08', lv: 1, topic: 'idea',
    q: '태그 안에 태그를 바르게 넣은 것은 무엇일까요?',
    pick: ['<p>내일은 <strong>비가</strong> 와요</p>', '<p>내일은 <strong>비가</p> 와요</strong>', '<p>내일은 <strong>비가 와요</p>', '</p>내일은 <strong>비가</strong> 와요<p>'],
    why: '나중에 연 태그를 먼저 닫아요. 상자 안에 상자를 넣듯 안쪽 요소는 바깥 요소 안에서 열리고 닫혀야 해요.',
    see: ['idea-nesting', 'idea-tag', 'strong'],
  },
  {
    id: 'html-1-09', lv: 1, topic: 'text',
    q: '줄마다 1, 2, 3 번호가 저절로 붙는 목록을 만드는 태그는 무엇일까요?',
    pick: ['<ol>', '<ul>', '<li>', '<dl>'],
    why: 'ol 은 차례가 있는 목록이라서 줄 앞에 번호가 저절로 붙어요. ul 은 점이 찍히는 목록이고, li 는 목록의 한 줄이에요.',
    see: ['ol', 'ul', 'li'],
  },
  {
    id: 'html-1-10', lv: 1, topic: 'frame',
    q: '화면에는 보이지 않는 메모를 HTML 에 남기려면 어떻게 적을까요?',
    pick: ['<!-- 여기부터 날씨 표 -->', '// 여기부터 날씨 표', '/* 여기부터 날씨 표 */', '<memo>여기부터 날씨 표</memo>'],
    why: 'HTML 의 주석은 <!-- 로 열고 --> 로 닫아요. // 는 JS 의 주석이고, /* */ 는 CSS 와 JS 의 주석이에요.',
    see: ['comment', 'idea-tag'],
  },
  {
    id: 'html-1-11', lv: 1, topic: 'form',
    q: '여행 일기처럼 여러 줄의 글을 적는 칸을 만드는 태그는 무엇일까요?',
    pick: ['<textarea>', '<input>', '<select>', '<label>'],
    why: 'textarea 는 줄을 바꿔 가며 길게 적는 칸이에요. input 의 글자 칸은 한 줄만 받고, select 는 목록에서 고르는 칸이에요.',
    see: ['textarea', 'input-text', 'select'],
  },
  {
    id: 'html-1-12', lv: 1, topic: 'attr',
    q: 'img 태그에서 그림 파일의 주소를 적는 속성은 무엇일까요?',
    pick: ['src', 'href', 'alt', 'name'],
    why: '그림이나 영상처럼 페이지 안에 불러오는 것의 주소는 src 에 적어요. href 는 a 나 link 가 가리키는 곳의 주소예요.',
    see: ['attr-src', 'attr-href', 'img'],
  },

  // ─── 2 기초: 혼자 간단한 페이지를 만드는 수준 ───
  {
    id: 'html-2-01', lv: 2, topic: 'frame',
    q: 'title 에 적은 글은 어디에 보일까요?',
    code: `<head>
  <meta charset="utf-8">
  <title>나의 여행 기록</title>
</head>`,
    pick: ['브라우저 탭', '페이지 맨 위의 큰 제목', '페이지 맨 아래', '마우스를 올리면 뜨는 말풍선'],
    why: 'title 은 탭과 즐겨찾기에 쓰이는 문서의 이름이에요. 페이지 안의 큰 제목은 body 에 h1 으로 따로 적어요.',
    see: ['title', 'head', 'h1'],
  },
  {
    id: 'html-2-02', lv: 2, topic: 'text',
    q: '화면에 어떻게 보일까요?',
    code: `<p>서울
    부산</p>
<p>제주</p>`,
    pick: ['첫 줄에 ‘서울 부산’, 다음 줄에 ‘제주’ 가 보여요', '세 낱말이 저마다 다른 줄에 보여요', '세 낱말이 모두 한 줄에 보여요', '‘서울’ 과 ‘부산’ 사이가 네 칸 벌어져 보여요'],
    why: 'HTML 은 줄 바꿈과 이어진 빈칸을 띄어쓰기 한 칸으로 줄여요. p 는 줄 전체를 차지해서 다음 p 는 새 줄에서 시작해요.',
    see: ['p', 'br', 'pre', 'idea-block-inline'],
  },
  {
    id: 'html-2-03', lv: 2, topic: 'media',
    q: '그림을 넣는 코드예요. 꼭 더해야 할 것은 무엇일까요?',
    code: `<img src="mountain.svg">`,
    pick: ['그림을 말로 풀어 쓴 alt', '닫는 태그 </img>', 'src 값을 감싸는 작은따옴표', '그림의 이름을 적는 name'],
    why: 'alt 가 없으면 그림을 볼 수 없는 사람은 무슨 그림인지 알 수 없어요. img 는 닫는 태그가 없고, 속성값은 큰따옴표로 감싸도 돼요.',
    see: ['img', 'attr-alt', 'idea-void'],
  },
  {
    id: 'html-2-04', lv: 2, topic: 'table',
    q: 'th 로 적은 칸은 td 와 무엇이 다를까요?',
    code: `<table>
  <tr><th>도시</th><th>날씨</th></tr>
  <tr><td>서울</td><td>맑음</td></tr>
</table>`,
    pick: ['머리 칸이라서 굵게, 가운데 맞춰 보여요', '칸 두 개를 합친 너비가 돼요', '표 바깥 위쪽에 따로 보여요', '글자가 기울어져 보여요'],
    why: 'th 는 가로줄이나 세로줄의 머리 칸이에요. 기본으로 굵고 가운데 맞춰 보이고, 화면 낭독기는 칸을 읽을 때 이 머리를 함께 알려 줘요.',
    see: ['th', 'td', 'attr-scope', 'caption'],
  },
  {
    id: 'html-2-05', lv: 2, topic: 'form',
    q: '폼을 보냈는데 적은 이름이 보내지지 않았어요. 무엇이 빠졌을까요?',
    code: `<form>
  <input placeholder="이름">
  <button>보내기</button>
</form>`,
    pick: ['input 의 name', 'button 의 type="submit"', 'input 의 value', 'form 의 id'],
    why: '폼은 name 이 있는 칸의 값만 name=값 꼴로 보내요. button 은 type 을 안 적으면 submit 이라서 이대로도 폼을 보내요.',
    see: ['attr-name', 'form', 'button', 'input'],
  },
  {
    id: 'html-2-06', lv: 2, topic: 'attr',
    q: '링크를 누르면 어떻게 될까요?',
    code: `<a href="#tomorrow">내일 날씨 보기</a>
<p>오늘은 맑아요.</p>
<h2 id="tomorrow">내일 날씨</h2>`,
    pick: ['‘내일 날씨’ 제목으로 옮겨 가요', 'tomorrow 라는 파일을 찾아 열어요', '새 탭에 같은 페이지가 열려요', '아무 일도 일어나지 않아요'],
    why: 'href 에 # 과 id 를 적으면 같은 페이지에서 그 id 가 붙은 요소로 옮겨 가요. 그래서 id 는 페이지 안에서 하나뿐이어야 해요.',
    see: ['attr-id', 'attr-href', 'a'],
  },
  {
    id: 'html-2-07', lv: 2, topic: 'active',
    q: '누르면 펼쳐지고 다시 누르면 접히는 글을 JS 없이 만들 때 쓰는 짝은 무엇일까요?',
    pick: ['<details> 와 <summary>', '<fieldset> 과 <legend>', '<section> 과 <h2>', '<dl> 과 <dt>'],
    why: 'details 안의 summary 가 늘 보이는 제목이 되고, 누르면 나머지 내용이 펼쳐져요. 펼친 상태는 open 속성으로 남아요.',
    see: ['details', 'summary', 'dialog'],
  },
  {
    id: 'html-2-08', lv: 2, topic: 'idea',
    q: '화면에 몇 줄로 보일까요?',
    code: `<span>서울</span>
<span>부산</span>
<div>제주</div>
<div>강릉</div>`,
    pick: ['세 줄', '네 줄', '두 줄', '한 줄'],
    why: 'span 은 글자처럼 옆으로 이어지는 인라인이고, div 는 줄 전체를 차지하는 블록이에요. 그래서 두 span 이 한 줄, div 가 하나에 한 줄씩이에요.',
    see: ['idea-block-inline', 'span', 'div'],
  },
  {
    id: 'html-2-09', lv: 2, topic: 'form',
    q: '‘도시’ 글자를 눌러도 칸에 커서가 들어가게 하려면 label 에 무엇을 적어야 할까요?',
    code: `<label>도시</label>
<input id="city" name="town">`,
    pick: ['for="city"', 'for="town"', 'id="city"', 'name="town"'],
    why: 'label 의 for 에 칸의 id 를 적으면 둘이 이어져요. name 은 값을 보낼 때 쓰는 이름이라서 for 에 적어도 이어지지 않아요.',
    see: ['attr-for', 'label', 'attr-id', 'attr-name'],
  },
  {
    id: 'html-2-10', lv: 2, topic: 'form',
    q: '‘맑음’ 을 고른 뒤 ‘비’ 를 누르면 어떻게 될까요?',
    code: `<label><input type="radio" name="sky"> 맑음</label>
<label><input type="radio" name="weather"> 비</label>`,
    pick: ['둘 다 고른 채로 남아요', '‘맑음’ 이 풀리고 ‘비’ 만 골라져요', '‘비’ 는 눌러도 골라지지 않아요', '둘 다 풀려요'],
    why: 'radio 는 name 이 같은 것끼리 한 묶음이 되어 하나만 골라져요. 여기는 name 이 달라서 서로 다른 묶음이고, 둘 다 골라져요.',
    see: ['input-radio', 'attr-name', 'fieldset'],
  },
  {
    id: 'html-2-11', lv: 2, topic: 'attr',
    q: '이 링크를 누르면 어떻게 될까요?',
    code: `<a href="jeju.html" target="_blank">제주 여행 보기</a>`,
    pick: ['새 탭에 jeju.html 이 열려요', '지금 탭에서 jeju.html 로 옮겨 가요', 'jeju.html 파일을 내려받아요', '새 탭에 빈 페이지가 열려요'],
    why: 'target="_blank" 는 링크를 새 탭에 열라는 뜻이에요. 안 적으면 지금 탭에서 옮겨 가고, 내려받게 하는 것은 download 속성이에요.',
    see: ['attr-target', 'a', 'attr-download', 'attr-rel'],
  },
  {
    id: 'html-2-12', lv: 2, topic: 'media',
    q: '화면에 어떻게 보일까요?',
    code: `<p>도착을 알리는 소리</p>
<audio src="beep.wav"></audio>`,
    pick: ['문단만 보이고 audio 는 보이지 않아요', '문단 아래에 재생 단추만 하나 보여요', '문단 아래에 재생 단추와 소리 조절 막대가 보여요', '문단 아래에 ‘beep.wav’ 라는 글자가 보여요'],
    why: 'audio 는 controls 를 적어야 재생 단추와 조절 막대가 보여요. controls 가 없으면 화면에 아무것도 그리지 않아요.',
    see: ['audio', 'attr-controls', 'video'],
  },

  // ─── 3 중급: 일로 쓰는 수준 (시맨틱, 폼 검사, 접근성, 미디어) ───
  {
    id: 'html-3-01', lv: 3, topic: 'frame',
    q: 'article 로 감싸기에 가장 알맞은 것은 무엇일까요?',
    code: `<article>
  <h2>제주 여행 첫째 날</h2>
  <p>비가 와서 박물관에 갔어요.</p>
</article>`,
    pick: ['따로 떼어 옮겨도 뜻이 통하는 글 한 편', '머리부터 꼬리까지 페이지 전체를 감싸는 틀', '본문 옆에 곁들이는 광고나 덧붙임 글', '꾸밈을 주려고 여러 요소를 묶는 상자'],
    why: 'article 은 소식, 블로그 글, 댓글처럼 홀로 옮겨도 뜻이 통하는 글이에요. 곁들이는 내용은 aside, 꾸밈만을 위한 상자는 div 를 써요.',
    see: ['article', 'section', 'aside', 'div'],
  },
  {
    id: 'html-3-02', lv: 3, topic: 'form',
    q: '칸에 ‘bom’ 만 적고 단추를 누르면 어떻게 될까요?',
    code: `<form>
  <label>이메일 <input type="email" name="mail" required></label>
  <button>날씨 소식 받기</button>
</form>`,
    pick: ['보내지 않고 그 칸에 안내를 띄워요', '적은 ‘bom’ 그대로 서버로 보내요', '칸을 비우고 처음부터 다시 적게 해요', '뒤에 @ 를 알아서 붙여서 보내요'],
    why: 'type="email" 인 칸은 보내기 전에 @ 가 든 이메일 꼴인지 브라우저가 검사해요. 어긋나면 보내지 않고 그 칸에 안내를 띄워요.',
    see: ['input-email', 'attr-required', 'form', 'css:user-invalid'],
  },
  {
    id: 'html-3-03', lv: 3, topic: 'media',
    q: '이 영상이 브라우저에 막히지 않고 저절로 재생되게 하려면 무엇을 더해야 할까요?',
    code: `<video src="intro.mp4" autoplay></video>`,
    pick: ['muted', 'controls', 'loop', 'preload="auto"'],
    why: '브라우저는 소리가 나는 자동 재생을 대개 막고, muted 로 소리를 끄면 허락해요. 아이폰에서는 playsinline 도 같이 적어요.',
    see: ['video', 'attr-autoplay', 'attr-controls'],
  },
  {
    id: 'html-3-04', lv: 3, topic: 'table',
    q: 'scope="row" 는 무슨 뜻일까요?',
    code: `<table>
  <tr><th>도시</th><th>기온</th></tr>
  <tr><th scope="row">서울</th><td>3도</td></tr>
</table>`,
    pick: ['이 th 가 같은 가로줄 칸들의 머리라는 뜻', '이 th 가 같은 세로줄 칸들의 머리라는 뜻', '이 칸이 가로로 두 칸을 차지한다는 뜻', '이 줄을 표 맨 위에 붙여 둔다는 뜻'],
    why: 'scope="row" 인 th 는 그 가로줄의 머리이고, scope="col" 은 그 세로줄의 머리예요. 화면 낭독기는 3도를 읽을 때 머리인 서울을 함께 알려 줄 수 있어요.',
    see: ['attr-scope', 'th', 'attr-colspan'],
  },
  {
    id: 'html-3-05', lv: 3, topic: 'attr',
    q: '화면 낭독기는 이 단추의 이름을 무엇이라고 읽을까요?',
    code: `<button type="button" aria-label="지도 열기">
  <svg width="20" height="20" aria-hidden="true">
    <circle cx="10" cy="10" r="8"/>
  </svg>
</button>`,
    pick: ['지도 열기', '이름 없이 ‘단추’ 라고만 읽어요', '그림', 'svg'],
    why: '그림만 든 단추는 글이 없어서 이름이 비어요. aria-label 에 적은 글이 단추의 이름이 되어 화면 낭독기가 읽어 줘요.',
    see: ['attr-aria', 'button', 'svg', 'idea-a11y'],
  },
  {
    id: 'html-3-06', lv: 3, topic: 'active',
    q: '대화 상자의 닫기 단추를 누르면 어떻게 될까요?',
    code: `<dialog open>
  <p>내일은 비가 와요.</p>
  <form method="dialog">
    <button>닫기</button>
  </form>
</dialog>`,
    pick: ['폼을 보내지 않고 대화 상자를 닫아요', '폼을 보내고 페이지를 새로 열어요', '아무 일도 일어나지 않아요', '대화 상자는 그대로 두고 폼만 지워요'],
    why: 'method="dialog" 인 폼은 값을 보내는 대신 자신을 감싼 dialog 를 닫아요. 누른 단추에 value 가 있으면 그 값이 dialog 의 returnValue 에 남아요.',
    see: ['dialog', 'form', 'js:dialog-show-modal'],
  },
  {
    id: 'html-3-07', lv: 3, topic: 'text',
    q: '‘충전기는 꼭 챙겨야 해요’ 처럼 중요한 안내를 감싸기에 가장 알맞은 태그는 무엇일까요?',
    pick: ['<strong>', '<b>', '<em>', '<mark>'],
    why: 'strong 은 중요하다는 뜻을 담아요. b 는 뜻 없이 눈에 띄게만 하고, em 은 힘주어 읽는 강세, mark 는 찾은 말을 칠하는 형광펜이에요.',
    see: ['strong', 'b', 'em', 'mark'],
  },
  {
    id: 'html-3-08', lv: 3, topic: 'idea',
    q: '이 코드를 button 으로 바꿔야 하는 까닭은 무엇일까요?',
    code: `<div class="btn" onclick="save()">기록하기</div>`,
    pick: ['키보드로는 초점을 옮기거나 누를 수 없어요', 'div 안의 글자는 화면에 보이지 않아요', 'div 에는 onclick 을 쓸 수 없어요', '마우스로 눌러도 save() 가 불리지 않아요'],
    why: 'div 는 초점을 받지 못하고 Enter 와 Space 에도 답하지 않아요. 화면 낭독기도 단추라고 알려 주지 않지만, button 은 이것을 다 해 줘요.',
    see: ['idea-a11y', 'button', 'attr-tabindex', 'attr-role'],
  },
  {
    id: 'html-3-09', lv: 3, topic: 'form',
    q: '단추를 누르면 무엇이 보내질까요?',
    code: `<form>
  <label>도시 <input name="city" value="제주" disabled></label>
  <label>기온 <input name="temp" value="18" readonly></label>
  <button>보내기</button>
</form>`,
    pick: ['temp=18 만 보내져요', 'city=제주 만 보내져요', 'city=제주 와 temp=18 이 다 보내져요', '아무것도 보내지지 않아요'],
    why: 'disabled 인 칸은 고칠 수도 없고 값도 보내지지 않아요. readonly 인 칸은 고칠 수만 없고 값은 그대로 보내져요.',
    see: ['attr-disabled', 'attr-readonly', 'form', 'attr-name'],
  },
  {
    id: 'html-3-10', lv: 3, topic: 'media',
    q: 'loading="lazy" 를 적은 그림은 언제 받을까요?',
    code: `<img src="night.svg" alt="별이 뜬 밤하늘"
  width="100" height="140" loading="lazy">`,
    pick: ['스크롤해서 그림 가까이 왔을 때 받아요', '다른 것을 모두 받은 뒤 맨 마지막에 받아요', '사용자가 그림 자리를 눌렀을 때 받아요', '페이지를 두 번째로 열 때부터 받아요'],
    why: 'lazy 는 그림이 화면 가까이 올 때까지 받기를 미뤄요. 그래서 첫 화면에 보이는 그림에는 쓰지 않고, 아래쪽 그림에 써요.',
    see: ['attr-loading', 'img', 'attr-width-height', 'attr-fetchpriority'],
  },
  {
    id: 'html-3-11', lv: 3, topic: 'frame',
    q: '휴대폰에서 열면 PC 화면을 통째로 줄인 것처럼 글자가 아주 작아요. head 에 무엇을 더해야 할까요?',
    code: `<head>
  <meta charset="utf-8">
  <title>나의 여행 기록</title>
</head>`,
    pick: ['<meta name="viewport" content="width=device-width, initial-scale=1">', '<meta name="description" content="도시별 날씨 기록">', '<meta http-equiv="refresh" content="5">', '<link rel="icon" href="favicon.svg">'],
    why: 'viewport 메타가 없으면 휴대폰은 넓은 가상 화면에 그린 뒤 줄여서 보여 줘요. width=device-width 를 적어야 기기 너비에 맞춰 그려요.',
    see: ['meta-viewport', 'meta', 'meta-description', 'head'],
  },
  {
    id: 'html-3-12', lv: 3, topic: 'idea',
    q: '화면에 ‘<p> 는 문단이에요’ 라는 글자가 그대로 보이게 하려면 어떻게 적을까요?',
    pick: ['&lt;p&gt; 는 문단이에요', '<p> 는 문단이에요', '"<p>" 는 문단이에요', '\\<p\\> 는 문단이에요'],
    why: '< 를 그대로 적으면 브라우저가 태그의 시작으로 읽어요. 글자로 보이려면 < 는 &lt; 로, > 는 &gt; 로 적어요.',
    see: ['idea-entity', 'code', 'pre'],
  },

  // ─── 4 고급: 동작 원리까지 아는 수준 (파싱 규칙, 콘텐츠 모델, ARIA, 성능) ───
  {
    id: 'html-4-01', lv: 4, topic: 'frame',
    q: '브라우저가 이 문서를 읽고 나면 meta 는 어디에 놓일까요?',
    code: `<!doctype html>
<html>
<head>
  <title>여행 기록</title>
  <p>반가워요</p>
  <meta name="description" content="도시별 날씨 기록">
</head>
<body></body>
</html>`,
    pick: ['body 안, p 뒤', 'head 안, title 뒤', 'head 와 body 사이', '버려져서 어디에도 없어요'],
    why: 'head 에 들어갈 수 없는 p 를 만나면 파서가 head 를 닫고 body 를 열어요. 그래서 그 뒤의 meta 는 body 안에 놓여요.',
    see: ['head', 'body', 'meta', 'idea-head-body'],
  },
  {
    id: 'html-4-02', lv: 4, topic: 'text',
    q: 'body 바로 안에 쓴다고 할 때 HTML 규칙에 맞는 것은 무엇일까요?',
    pick: ['<a href="jeju.html"><div>제주 여행</div></a>', '<p><div>제주 여행</div></p>', '<a href="jeju.html"><button>제주 여행</button></a>', '<ul><p>제주 여행</p></ul>'],
    why: 'a 는 부모가 받아 주는 것을 그대로 품는 투명한 요소라서 body 안에서는 div 도 품을 수 있어요. 다만 단추나 다른 링크처럼 누를 수 있는 것은 넣을 수 없어요.',
    see: ['a', 'idea-nesting', 'p', 'ul'],
  },
  {
    id: 'html-4-03', lv: 4, topic: 'table',
    q: '브라우저가 만든 요소 나무(DOM)에서 tr 의 부모는 무엇일까요?',
    code: `<table>
  <tr><td>서울</td><td>맑음</td></tr>
</table>`,
    pick: ['tbody', 'table', 'thead', 'body'],
    why: 'table 바로 안에 tr 을 쓰면 파서가 tbody 를 만들어 감싸요. 그래서 CSS 의 table > tr 선택자는 이 줄을 고르지 못해요.',
    see: ['tbody', 'tr', 'table', 'js:dom-tree'],
  },
  {
    id: 'html-4-04', lv: 4, topic: 'form',
    q: '단추가 없는 이 폼의 칸에 글을 적고 Enter 를 누르면 어떻게 될까요?',
    code: `<form>
  <label>찾을 도시 <input name="q"></label>
</form>`,
    pick: ['폼이 보내져요', '아무 일도 일어나지 않아요', '보낼 단추가 없다는 안내가 떠요', '칸의 글이 지워져요'],
    why: '보내기 단추가 없어도 글 칸이 하나뿐이면 Enter 로 폼을 보내요. 이것을 암묵적 제출이라고 하고, 글 칸이 둘 이상이면 단추가 있어야 Enter 로 보내져요.',
    see: ['form', 'input-text', 'input-submit', 'js:event-submit'],
  },
  {
    id: 'html-4-05', lv: 4, topic: 'media',
    q: 'img 에 width 와 height 를 적으면 무엇이 좋아질까요?',
    code: `<img src="weather.svg" alt="구름 사이로 나온 해"
  width="120" height="90" loading="lazy">`,
    pick: ['그림이 오기 전에 자리를 잡아 둬요', '그 크기에 맞춰 더 작은 파일을 받아요', '다른 그림보다 먼저 내려받기 시작해요', '작은 화면에서도 더 선명하게 보여요'],
    why: '브라우저는 width 와 height 로 그림이 차지할 크기와 비율을 미리 알아요. 그래서 그림이 오기 전에 자리를 잡아 두어 화면이 밀리지 않아요.',
    see: ['attr-width-height', 'img', 'attr-loading', 'css:aspect-ratio'],
  },
  {
    id: 'html-4-06', lv: 4, topic: 'active',
    q: '첫째 details 가 열린 채로 둘째 details 를 열면 어떻게 될까요?',
    code: `<details name="trip" open>
  <summary>준비물</summary>
  <p>우산과 충전기를 챙겨요.</p>
</details>
<details name="trip">
  <summary>가는 길</summary>
  <p>서울에서 기차로 가요.</p>
</details>`,
    pick: ['첫째 details 가 저절로 닫혀요', '둘 다 열린 채로 있어요', '둘째는 열리지 않아요', '두 details 가 하나로 합쳐져요'],
    why: 'name 이 같은 details 는 한 묶음이 되어 한 번에 하나만 열려요. 하나를 열면 같은 묶음의 다른 것은 저절로 닫혀요.',
    see: ['details', 'summary'],
  },
  {
    id: 'html-4-07', lv: 4, topic: 'attr',
    q: '이 단추의 접근성 이름(화면 낭독기가 읽는 이름)은 무엇일까요?',
    code: `<span id="find">도시 찾기</span>
<button type="button" aria-labelledby="find" aria-label="검색">찾기</button>`,
    pick: ['도시 찾기', '검색', '찾기', '검색 찾기'],
    why: '접근성 이름은 aria-labelledby, aria-label, 단추 안의 글 차례로 찾아요. 앞의 것이 있으면 뒤의 것은 쓰지 않아요.',
    see: ['attr-aria', 'idea-a11y', 'label'],
  },
  {
    id: 'html-4-08', lv: 4, topic: 'idea',
    q: '브라우저가 읽고 나면 p 는 어디에 놓일까요?',
    code: `<div class="card" />
<p>제주</p>`,
    pick: ['div 안', 'div 뒤에 나란히', 'body 밖', '버려져서 어디에도 없어요'],
    why: 'div 같은 HTML 요소에 붙은 끝의 / 는 아무 뜻이 없어서 무시돼요. 그래서 div 가 열린 채로 남고 뒤의 p 가 그 안에 들어가요.',
    see: ['idea-void', 'div', 'br'],
  },
  {
    id: 'html-4-09', lv: 4, topic: 'text',
    q: '브라우저가 읽고 나면 p 요소는 몇 개일까요?',
    code: `<p>오늘의 날씨<div>맑음</div></p>`,
    pick: ['둘', '하나', '셋', '없어요'],
    why: 'p 안에 div 가 오면 파서가 p 를 먼저 닫아요. 남은 </p> 는 짝이 없어서, 그 자리에 빈 p 가 하나 더 생겨요.',
    see: ['p', 'idea-optional-tags', 'idea-nesting', 'div'],
  },
  {
    id: 'html-4-10', lv: 4, topic: 'active',
    q: 'b.js 가 a.js 보다 먼저 받아졌어요. 어느 것이 먼저 실행될까요?',
    code: `<head>
  <script src="a.js" defer></script>
  <script src="b.js" defer></script>
</head>`,
    pick: ['a.js 가 먼저 실행돼요', 'b.js 가 먼저 실행돼요', '두 파일이 동시에 실행돼요', '그때그때 달라서 알 수 없어요'],
    why: 'defer 는 문서를 다 읽은 뒤에 적힌 차례대로 실행해요. 받아진 차례대로 바로 실행하는 것은 async 예요.',
    see: ['attr-defer', 'attr-async', 'script'],
  },
  {
    id: 'html-4-11', lv: 4, topic: 'form',
    q: '체크한 채로 폼을 보내면 무엇이 보내질까요?',
    code: `<form>
  <label><input type="checkbox" name="remind" checked> 비 소식 알림</label>
  <button>보내기</button>
</form>`,
    pick: ['remind=on', 'remind=true', 'remind=checked', 'remind=1'],
    why: 'checkbox 는 value 를 안 적으면 값이 on 이에요. 체크하지 않으면 이름과 값이 아예 보내지지 않아요.',
    see: ['input-checkbox', 'attr-value', 'attr-checked', 'attr-name'],
  },
  {
    id: 'html-4-12', lv: 4, topic: 'idea',
    q: '이 단추는 누를 수 있을까요?',
    code: `<button type="button" disabled="false">기록하기</button>`,
    pick: ['누를 수 없어요', '마우스로도 키보드로도 누를 수 있어요', '키보드로만 누를 수 있어요', '한 번만 누를 수 있어요'],
    why: 'disabled 는 값 없이 이름만 적는 속성이라서 적혀 있기만 하면 켜져요. 끄려면 false 를 적는 것이 아니라 속성을 아예 빼요.',
    see: ['idea-boolean-attr', 'attr-disabled', 'button'],
  },
] satisfies Quiz[]

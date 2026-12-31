// 개념: 파일 · 주소 · 서버 · 접근성 · 폼처럼 태그 밖에서 알아 둘 것
import type { HtmlEntry } from '../../types'
import { PIC } from '../stage'

// 카드 그림에 같이 쓰는 꾸밈. 눈에 안 보이는 일을 상자와 화살표로 그려요
const G = `<style>
.g { width: 224px; font-size: 17px; font-weight: 600; line-height: 1.35; text-align: center; color: #16205e; }
.g * { margin: 0; box-sizing: border-box; font-style: normal; }
.r { display: flex; align-items: center; justify-content: center; gap: 8px; }
.f { flex: 1; min-width: 0; }
.b { padding: 7px 6px; border-radius: 8px; background: #dbe1ff; }
.y { background: #ffd65a; color: #1b1d22; }
.w { background: #fff; border: 2px solid #9aa5e8; }
.d { background: none; border: 2px dashed #9aa3b8; color: #5b6472; }
.u { background: #3451c6; color: #fff; }
.n { color: #b3400a; }
.o { color: #3f6a4b; }
.s { font-size: 14px; font-weight: 500; color: #4a5060; }
.a { color: #3451c6; font-size: 22px; line-height: 1; }
code { font: 600 15px/1.4 ui-monospace, Menlo, monospace; }
.say { position: relative; padding: 6px 10px; border-radius: 12px; background: #16205e; color: #fff; }
.say::before { content: ''; position: absolute; left: -7px; top: 50%; margin-top: -6px; border: 6px solid transparent; border-left: 0; border-right-color: #16205e; }
</style>`

// 그림 속 작은 아이콘: 컴퓨터 · 서버 · 휴대폰 · 폴더 · 파일 · 로봇
const PC = '<svg viewBox="0 0 48 36" width="48" height="36"><rect x="8" y="3" width="32" height="22" rx="3" fill="#fff" stroke="#3451c6" stroke-width="3"/><path d="M3 31h42" stroke="#3451c6" stroke-width="4" stroke-linecap="round"/></svg>'
const SERVER = '<svg viewBox="0 0 40 40" width="40" height="40"><g fill="#fff" stroke="#3451c6" stroke-width="3"><rect x="4" y="4" width="32" height="14" rx="3"/><rect x="4" y="22" width="32" height="14" rx="3"/></g><g fill="#4f7a5a"><circle cx="12" cy="11" r="2.5"/><circle cx="12" cy="29" r="2.5"/></g></svg>'
const PHONE = '<svg viewBox="0 0 24 40" width="24" height="40"><rect x="3" y="3" width="18" height="34" rx="4" fill="#fff" stroke="#3451c6" stroke-width="3"/><path d="M10 31h4" stroke="#3451c6" stroke-width="2.5" stroke-linecap="round"/></svg>'
const FOLDER = '<svg viewBox="0 0 24 20" width="24" height="20"><path d="M2 4a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" fill="#ffd65a" stroke="#a87f00" stroke-width="1.6"/></svg>'
const FILE = '<svg viewBox="0 0 18 22" width="18" height="22"><path d="M2 2h9l5 5v13H2z" fill="#fff" stroke="#3451c6" stroke-width="2"/><path d="M11 2v5h5" fill="none" stroke="#3451c6" stroke-width="2"/></svg>'
const ROBOT = '<svg viewBox="0 0 40 40" width="40" height="40"><path d="M20 5v7" stroke="#3451c6" stroke-width="3"/><circle cx="20" cy="5" r="3.5" fill="#ffd65a" stroke="#3451c6" stroke-width="2"/><rect x="6" y="12" width="28" height="23" rx="6" fill="#fff" stroke="#3451c6" stroke-width="3"/><circle cx="15" cy="22" r="3" fill="#3451c6"/><circle cx="25" cy="22" r="3" fill="#3451c6"/><path d="M15 29h10" stroke="#3451c6" stroke-width="2.5" stroke-linecap="round"/></svg>'

export default [
  {
    id: 'idea-url-parts', name: '주소의 부분', ko: '주소 조각마다 하는 일', cat: 'idea', lv: 2, kind: 'idea',
    easy: '주소는 조각마다 맡은 일이 달라요. 도메인은 어느 서버인지, 경로는 그 안의 어느 파일인지를 가리켜요. ? 뒤는 덧붙이는 값, # 뒤는 페이지 안의 자리예요.',
    pro: 'https: 는 주고받는 방법이고, // 뒤가 서버의 이름이에요. 이름 뒤에 :8080 처럼 포트가 붙기도 하는데, https 의 443 과 http 의 80 은 적지 않아요. 도메인은 큰 글자와 작은 글자를 가리지 않지만 경로는 가리는 서버가 많아요. # 뒤는 서버로 보내지 않고 브라우저만 봐요. 그래서 # 뒤만 바뀌면 페이지를 새로 받지 않아요. 한글이나 빈칸은 %EC%A0%9C 같은 꼴로 바뀌어 전해져요.',
    tips: ['/ 로 끝나는 경로는 폴더예요. 서버는 보통 그 안의 index.html 을 찾아 보내 줘요.', '덧붙이는 값이 여럿이면 ? 를 또 쓰지 않고 & 로 이어요. ?day=2&size=big 처럼요.', '링크가 미심쩍으면 // 다음에 처음 나오는 / 나 ? 나 # 의 바로 앞을 봐요. 진짜 도메인은 그 끝부분이에요.'],
    code: `<label>주소
  <input id="url" value="https://example.com/trips/jeju.html?day=2#map">
</label>
<dl>
  <dt id="protocol">https:</dt><dd>주고받는 방법</dd>
  <dt id="host">example.com</dt><dd>어느 서버</dd>
  <dt id="pathname">/trips/jeju.html</dt><dd>어느 파일</dd>
  <dt id="search">?day=2</dt><dd>덧붙이는 값</dd>
  <dt id="hash">#map</dt><dd>안의 자리</dd>
</dl>
<script>
  const url = document.querySelector('#url');
  url.addEventListener('input', () => {
    let parts;
    try { parts = new URL(url.value); } catch { return; }
    for (const dt of document.querySelectorAll('dt')) {
      dt.textContent = parts[dt.id] || '(없음)';
    }
  });
</script>`,
    view: `<dl>
  <dt id="protocol">https:</dt><dd>주고받는 방법</dd>
  <dt id="host">example.com</dt><dd>어느 서버</dd>
  <dt id="pathname">/trips/jeju.html</dt><dd>어느 파일</dd>
  <dt id="search">?day=2</dt><dd>덧붙이는 값</dd>
  <dt id="hash">#map</dt><dd>안의 자리</dd>
</dl>`,
    css: `#url {
  box-sizing: border-box;
  width: 100%;
  margin-bottom: 12px;
  padding: 6px;
  font: inherit;
}
dl {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 4px 10px;
}
dt {
  justify-self: start;
  padding: 1px 8px;
  border-radius: 6px;
  background: #e6e9ef;
  font-family: monospace;
}
dd { margin: 0; }
#host { background: #ffd65a; }
#pathname { background: #c9d4ff; }
#search { background: #cfe6d5; }
#hash { background: #ffd2bd; }`,
    see: ['idea-query-string', 'idea-domain', 'idea-url-path', 'idea-fragment-links', 'attr-href', 'js:url'],
    kw: 'URL 구조 유알엘 구성 프로토콜 호스트 포트 경로 path 쿼리 query 해시 hash fragment 인터넷 주소 뜻 링크 주소 읽는 법',
    mdn: 'Learn_web_development/Howto/Web_mechanics/What_is_a_URL',
  },
  {
    id: 'idea-form-ux', name: '폼 잘 만들기', ko: '채우기 쉬운 폼', cat: 'idea', lv: 2, kind: 'idea',
    easy: '사람이 적을 일을 줄이는 것이 먼저예요. 꼭 필요한 것만 묻고, 이름표는 칸 바로 위에, 칸은 세로로 한 줄로 세워요. 단추에는 누르면 될 일을 적어요.',
    pro: 'autocomplete 를 적으면 브라우저가 이름, 전화번호, 주소를 대신 채워 줘요. type 과 inputmode 는 휴대폰 자판을 알맞게 바꿔요. placeholder 는 적는 순간 사라지니 이름표로 쓰지 않아요. 적는 꼴을 알려 줄 글은 칸 아래에 두고 aria-describedby 로 이어요. 틀렸다는 말은 다 적고 칸을 나온 뒤에, 그 칸 바로 곁에 보여 줘요. 이때 이미 적은 값은 지우지 않아요.',
    tips: ['칸마다 ‘이 값이 없으면 일을 못 하나요?’ 하고 물어봐요. 아니면 빼거나 (선택)을 붙여요.', '전화번호의 - 나 빈칸은 사람에게 맞추라고 하지 말고, 받은 뒤에 코드로 지워요.', '아이폰은 칸의 글자가 16px 보다 작으면 누를 때 화면을 키워요. 칸의 글자는 16px 부터 써요.'],
    code: `<form>
  <h2>제주 숙소 예약</h2>
  <label for="name">이름</label>
  <input id="name" name="name" autocomplete="name" required>
  <label for="tel">전화번호</label>
  <input id="tel" name="tel" type="tel" autocomplete="tel"
    aria-describedby="tel-help" required>
  <p id="tel-help">숫자만 적어도 돼요.</p>
  <label for="memo">남길 말 (선택)</label>
  <input id="memo" name="memo">
  <button>예약하기</button>
</form>`,
    view: `${G}<style>
.g i { display: block; height: 20px; border: 2px solid #9aa3b8; border-radius: 5px; background: #fff; }
.g .many { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; }
</style>
<div class="g r" style="gap: 20px; align-items: stretch">
  <div class="f">
    <p class="n">다 묻기</p>
    <div class="many"><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <p class="b s" style="margin-top: 8px; background: #d9dce3">확인</p>
  </div>
  <div class="f" style="text-align: left">
    <p class="o" style="text-align: center">꼭 필요한 것만</p>
    <p class="s">이름</p><i></i>
    <p class="s">전화번호</p><i></i>
    <p class="b u" style="margin-top: 6px; padding: 3px; text-align: center; font-size: 15px">예약하기</p>
  </div>
</div>`,
    css: `form {
  display: grid;
  gap: 4px;
  max-width: 260px;
}
h2 { margin: 0 0 8px; }
label { font-weight: 600; }
input, button {
  margin-bottom: 8px;
  padding: 8px;
  font: inherit;
}
#tel { margin-bottom: 0; }
#tel-help {
  margin: 0 0 8px;
  color: #555;
}
button {
  border: 0;
  border-radius: 8px;
  background: #3451c6;
  color: #fff;
}`,
    see: ['idea-form-journey', 'idea-form-errors', 'idea-password-ux', 'label', 'attr-inputmode', 'attr-autocomplete'],
    kw: '폼 UX 유엑스 사용성 회원가입 폼 디자인 입력 칸 줄이기 라벨 위치 플레이스홀더 대신 이탈 줄이기 자동 완성 모바일 폼',
    mdn: 'Learn_web_development/Extensions/Forms/How_to_structure_a_web_form',
  },
  {
    id: 'idea-form-journey', name: '폼이 가는 길', ko: '폼을 보내면 벌어지는 일', cat: 'idea', lv: 2, kind: 'idea',
    easy: '보내기를 누르면 브라우저가 칸을 검사하고, name 이 붙은 값을 모아, action 에 적은 주소로 보내요. 서버가 돌려준 답은 새 페이지로 열려요.',
    pro: '규칙에 어긋난 칸이 있으면 거기서 멈춰요. 다 맞으면 submit 이벤트가 나고, 여기서 preventDefault() 를 부르면 보내지 않아요. 값은 GET 이면 주소의 ? 뒤에, POST 면 요청 본문에 담겨 가요. name 이 없는 칸, disabled 인 칸, 켜지 않은 체크 상자는 빠져요. 서버는 저장한 뒤에 답을 바로 그리지 않고 결과 페이지로 옮겨 가게(303) 하는 것이 좋아요. 그래야 새로 고침을 눌러도 두 번 보내지지 않아요.',
    tips: ['서버에 값이 안 오면 name 부터 봐요. id 만 적은 칸은 보내지지 않아요.', '브라우저의 검사는 누구나 건너뛸 수 있어요. 서버에서도 꼭 다시 살펴요.', 'JS 로 보낼 때는 requestSubmit() 을 불러요. submit() 은 검사와 submit 이벤트를 건너뛰어요.'],
    code: `<form>
  <label>가는 도시 <input name="city" value="제주" required></label>
  <button>보내기</button>
</form>
<ol>
  <li>브라우저가 빈칸이 없는지 검사해요.</li>
  <li>name 이 붙은 값을 모아요. <b></b></li>
  <li>action 의 주소로 보내요.</li>
  <li>서버의 답이 새 페이지로 열려요.</li>
</ol>
<script>
  const form = document.querySelector('form');
  form.addEventListener('submit', (event) => {
    // 이 예시는 보낼 서버가 없어서 2번까지만 하고 멈춰요
    event.preventDefault();
    const city = new FormData(form).get('city');
    document.querySelector('b').textContent = \`city=\${city}\`;
    document.querySelector('ol').className = 'sent';
  });
</script>`,
    view: `${G}<div class="g r" style="align-items: stretch; gap: 6px">
  <div class="b" style="display: grid; align-content: center; gap: 6px; width: 72px">
    <p>폼</p>
    <p style="background: #fff; border: 2px solid #9aa5e8; border-radius: 5px; font-size: 15px">제주</p>
    <p class="u" style="border-radius: 5px; padding: 2px; font-size: 15px">보내기</p>
  </div>
  <div class="f" style="display: grid; gap: 14px; align-content: center">
    <div><code>city=제주</code><p class="a">⟶</p></div>
    <div><p class="a">⟵</p><p style="font-size: 15px">새 페이지</p></div>
  </div>
  <div class="b y" style="display: grid; place-content: center; width: 54px">서버</div>
</div>`,
    css: `ol {
  display: grid;
  gap: 6px;
  padding: 0;
  list-style: none;
  counter-reset: step;
}
li {
  padding: 6px 10px;
  border-radius: 8px;
  background: #eceef3;
  counter-increment: step;
}
li::before { content: counter(step) '. '; }
.sent li:nth-child(-n + 2) { background: #dbe1ff; }`,
    see: ['form', 'attr-action', 'attr-method', 'attr-name', 'idea-query-string', 'js:event-submit', 'idea-captcha'],
    kw: '폼 전송 과정 submit 순서 form 데이터 어디로 가나 GET POST 차이 서버로 보내기 새로고침 중복 전송 PRG 303 폼 원리',
    mdn: 'Learn_web_development/Extensions/Forms/Sending_and_retrieving_form_data',
  },
  {
    id: 'idea-image-weight', name: '사진 용량', ko: '사진 가볍게 하기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '휴대폰 사진은 가로가 4000픽셀쯤이라 그대로 넣으면 페이지가 느려요. 화면에 보일 크기로 줄여서 저장한 뒤에 넣어요. 가로와 세로를 반으로 줄이면 픽셀은 4분의 1이 돼요.',
    pro: 'width 속성이나 CSS 로 작게 보여도 파일은 원래 크기 그대로 받아요. 먼저 픽셀 수를 줄이고, 그다음 webp 나 avif 처럼 작게 담는 꼴로 저장해요. 품질은 마지막에 조금씩 낮춰 봐요. 화면의 점이 촘촘한 기기도 있어서 보일 너비의 두 배쯤이면 넉넉해요. 화면 폭마다 다른 크기를 주려면 srcset 과 sizes 를 써요. 받는 양은 개발자 도구의 네트워크 창에서 봐요.',
    tips: ['원본은 따로 두고 사본을 줄여요. 한번 줄인 사진은 다시 키워도 흐릿해요.', '휴대폰 사진에는 찍은 곳의 위치가 들어 있기도 해요. 올리기 전에 위치 정보도 지워요.', '투명한 곳이 없는 사진을 png 로 저장하지 않아요. 같은 사진이 몇 배로 무거워져요.'],
    code: `<label>줄인 너비
  <input type="range" min="400" max="4000" step="400" value="800">
</label>
<div class="photo">4000 × 3000
  <div class="small"></div>
</div>
<p id="out">800 × 600 으로 줄이면 픽셀이 4%만 남아요.</p>
<script>
  const range = document.querySelector('input');
  range.addEventListener('input', () => {
    const width = Number(range.value);
    const rate = width / 4000;
    document.querySelector('.small').style.width = \`\${rate * 100}%\`;
    const left = Math.round(rate * rate * 100);
    document.querySelector('#out').textContent =
      \`\${width} × \${width * 0.75} 으로 줄이면 픽셀이 \${left}%만 남아요.\`;
  });
</script>`,
    view: `${G}<div class="g" style="position: relative; width: 208px; height: 138px; border-radius: 6px; background: #bfd0ff; padding: 10px; text-align: right">
  <p>4000 × 3000</p><p class="s">휴대폰 사진</p>
  <div style="position: absolute; left: 0; bottom: 0; width: 42px; height: 28px; background: #ffd65a; border: 2px solid #b3400a"></div>
  <p class="n" style="position: absolute; left: 50px; bottom: 2px">800 × 600</p>
</div>`,
    css: `.photo {
  position: relative;
  width: 240px;
  height: 180px;
  margin-top: 12px;
  background: #bfd0ff;
  text-align: right;
}
.small {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 20%;
  aspect-ratio: 4 / 3;
  background: #ffd65a;
}`,
    see: ['idea-image-formats', 'idea-responsive-images', 'idea-lazy-loading', 'attr-srcset', 'js:canvas-to-blob', 'js:idea-web-vitals'],
    kw: '이미지 최적화 용량 줄이기 압축 리사이즈 사진 크기 줄이기 페이지 느림 이미지 무거움 webp 변환 해상도 픽셀 EXIF 위치 정보',
    mdn: 'Learn_web_development/Extensions/Performance/Multimedia',
  },
  {
    id: 'idea-parser-fix', name: '파서의 고쳐 읽기', ko: '틀린 HTML 고쳐 읽기', cat: 'idea', lv: 3, kind: 'idea',
    easy: 'HTML 은 틀리게 적어도 오류가 나지 않아요. 브라우저가 정해진 규칙대로 고쳐서 읽어요. 그 모양이 내 생각과 달라서 화면이 이상해질 때가 있어요.',
    pro: '고치는 규칙이 표준에 다 적혀 있어서 어느 브라우저나 똑같이 고쳐요. 표 안에 바로 적은 글은 표 앞으로 나가고, 안 적은 tbody 는 채워 넣어요. 안 닫은 li 와 p 는 다음 것이 오면 닫혀요. 안 닫은 b 나 a 는 문단이 끝나도 살아나서 다음 문단까지 이어져요. 짝이 없는 </div> 는 버려요. 고친 결과는 개발자 도구의 요소 창에, 적은 그대로는 페이지 소스에 보여요.',
    tips: ['화면이 이상하면 요소 창과 페이지 소스를 견줘 봐요. 서로 다른 곳이 고쳐 읽은 곳이에요.', 'innerHTML 에 넣은 글도 같은 규칙으로 고쳐 읽어요. 넣은 글과 읽은 글이 다를 수 있어요.', '브라우저가 고쳐 준다고 틀린 채로 두지 않아요. 문법 검사기에 넣으면 틀린 줄을 알려 줘요.'],
    code: `<label for="mine">적은 것 (고쳐 보세요)</label>
<textarea id="mine" rows="4" spellcheck="false">
<table>합계
  <tr><td>18도
</table>
</textarea>
<p>브라우저가 읽은 것</p>
<pre></pre>
<script>
  const mine = document.querySelector('#mine');
  const read = () => {
    const page = new DOMParser().parseFromString(mine.value, 'text/html');
    document.querySelector('pre').textContent = page.body.innerHTML;
  };
  mine.addEventListener('input', read);
  read();
</script>`,
    view: `${G}<div class="g r" style="width: 236px; gap: 4px; align-items: stretch; text-align: left">
  <div class="b f w"><p class="s">적은 것</p>
    <code>&lt;table&gt;<br>&nbsp;<b class="y" style="border-radius: 4px">합계</b><br>&nbsp;&lt;tr&gt;…</code></div>
  <p class="a" style="align-self: center">→</p>
  <div class="b f"><p class="s">읽은 것</p>
    <code><b class="y" style="border-radius: 4px">합계</b><br>&lt;table&gt;<br>&nbsp;<b class="n">&lt;tbody&gt;</b><br>&nbsp;&nbsp;&lt;tr&gt;…</code></div>
</div>`,
    css: `textarea {
  display: block;
  box-sizing: border-box;
  width: 100%;
  font: 15px/1.5 monospace;
}
pre {
  padding: 10px;
  border-radius: 8px;
  background: #dbe1ff;
  white-space: pre-wrap;
}`,
    see: ['idea-dom', 'idea-optional-tags', 'idea-validator', 'idea-view-source', 'why-nested-p', 'why-bold-spread'],
    kw: 'HTML 파서 파싱 오류 수정 자동 닫기 닫는 태그 빼먹음 태그 안 닫음 표 밖으로 나감 foster parenting tbody 저절로 생김 DOMParser',
  },
  {
    id: 'idea-content-categories', name: '콘텐츠 갈래', ko: '태그 안에 넣을 수 있는 것', cat: 'idea', lv: 3, kind: 'idea',
    easy: '태그마다 안에 넣을 수 있는 것이 정해져 있어요. div 안에는 거의 무엇이든 돼요. p 와 제목 안에는 글자, a, strong, img 처럼 문장 속에 놓는 것만 넣어요.',
    pro: '표준은 본문에 쓰는 거의 모든 요소를 흐름 콘텐츠라고 하고, 그 가운데 문장 속에 놓는 것을 구문 콘텐츠라고 해요. p, h1~h6, span, button 안에는 구문 콘텐츠만 넣어요. a 는 부모를 따라가서, div 안의 a 에는 문단이나 제목도 넣을 수 있어요. 다만 a 와 button 안에는 a, button, input 처럼 누르는 것을 넣지 않아요. ul 바로 안은 li, tr 바로 안은 th 와 td 자리예요.',
    tips: ['p 안에 div 를 적으면 p 가 먼저 닫혀요. 문단 안에서 묶을 때는 span 을 써요.', 'button 안에 div 를 넣어도 화면에는 잘 나와요. 그래도 틀린 것이라 문법 검사기가 알려 줘요.', 'MDN 의 요소 문서에는 ‘가능한 콘텐츠’ 라는 줄이 있어요. 헷갈리면 그 줄부터 봐요.'],
    code: `<p>파란 테두리는 흐름, 노란 바탕은 구문 콘텐츠예요.</p>
<section>
  <h2>제주 <em>날씨</em></h2>
  <p>오늘은 <strong>비</strong>가 와요. <a href="#pack">준비물</a></p>
  <ul id="pack">
    <li>우산 <span>2개</span></li>
  </ul>
</section>`,
    view: `${G}<style>
.g .s { padding: 0; background: none; }
.g .chip { display: inline-block; padding: 0 7px; border-radius: 6px; background: #fff; font: 600 15px/1.6 ui-monospace, Menlo, monospace; color: #16205e; text-decoration: none; }
</style>
<div class="g b" style="border: 2px solid #3451c6; padding: 8px 10px 10px">
  <p style="text-align: left">흐름 <span class="s">div 안에</span></p>
  <p><span class="chip">p</span> <span class="chip">h2</span> <span class="chip">ul</span> <span class="chip">table</span></p>
  <div class="b y" style="margin-top: 8px">
    <p style="text-align: left">구문 <span class="s">p 안에</span></p>
    <p><a class="chip" href="#pack">a</a> <span class="chip">strong</span> <span class="chip">img</span></p>
  </div>
</div>`,
    css: `section, h2, section p, ul {
  padding: 6px 10px;
  outline: 2px solid #3451c6;
}
ul { padding-left: 28px; }
em, strong, a, span {
  padding: 0 4px;
  background: #ffd65a;
}`,
    see: ['idea-block-inline', 'idea-nesting', 'why-nested-p', 'why-nested-a', 'idea-parser-fix', 'idea-validator'],
    kw: '콘텐츠 모델 flow content phrasing content 플로우 프레이징 p 안에 div a 안에 div 버튼 안에 넣기 중첩 규칙 허용 태그 투명',
    mdn: 'Web/HTML/Guides/Content_categories',
  },
  {
    id: 'idea-accessible-name', name: '접근 가능한 이름', ko: '읽어 주는 이름의 차례', cat: 'idea', lv: 3, kind: 'idea',
    easy: '화면 낭독기는 단추와 링크를 이름으로 읽어요. 이름은 aria-labelledby, aria-label, 안의 글이나 label, title 차례로 찾고, 먼저 나온 것 하나만 써요.',
    pro: '이름을 줄 수 있는 곳이 여럿이라 차례가 정해져 있어요. HTML 이 주는 이름은 요소마다 달라요. 단추와 링크는 안의 글, 입력 칸은 label, 그림은 alt, fieldset 은 legend, 표는 caption 이에요. aria-label 은 이것보다 앞서요. 그래서 글이 있는 단추에 붙이면 보이는 글은 읽히지 않아요. 음성으로 누르는 사람은 보이는 글을 말하니, 이름에 그 글이 들어 있어야 해요. title 은 다른 것이 하나도 없을 때만 이름이 돼요.',
    tips: ['이름이 비면 낭독기는 ‘단추’ 라고만 읽어요. 아이콘만 있는 단추부터 찾아봐요.', '개발자 도구의 접근성 칸에 셈이 끝난 이름이 나와요. 낭독기를 켜지 않아도 볼 수 있어요.', '이름으로 안 쓰인 title 은 설명이 돼서, 이름 뒤에 한 번 더 읽히기도 해요.'],
    code: `<h3 id="trip">제주 여행</h3>
<ol>
  <li>
    <button aria-labelledby="trip" aria-label="열기">자세히</button>
    <q>제주 여행, 단추</q>
  </li>
  <li>
    <button aria-label="열기">자세히</button> <q>열기, 단추</q>
  </li>
  <li>
    <button>자세히</button> <q>자세히, 단추</q>
  </li>
  <li>
    <button title="날씨 보기">
      <img src="weather.svg" alt="" width="24" height="18">
    </button>
    <q>날씨 보기, 단추</q>
  </li>
</ol>`,
    view: `${G}<style>
.g .k { display: grid; grid-template-columns: 20px 1fr auto; gap: 6px; align-items: center; padding: 3px 8px; border-radius: 6px; text-align: left; color: #6a7180; }
.g .k.on { background: #ffd65a; color: #1b1d22; }
</style>
<div class="g" style="width: 236px">
  <div class="k on"><span>1</span><code>aria-labelledby</code><span>제주</span></div>
  <div class="k"><span>2</span><code>aria-label</code><s>열기</s></div>
  <div class="k"><span>3</span><span>안의 글</span><s>자세히</s></div>
  <div class="k"><span>4</span><code>title</code><s>보기</s></div>
  <img src="weather.svg" alt="" hidden>
</div>`,
    css: `ol { padding-left: 24px; }
li { margin: 8px 0; }
button {
  min-width: 72px;
  padding: 6px 12px;
}
q {
  margin-left: 6px;
  padding: 4px 10px;
  border-radius: 12px;
  background: #16205e;
  color: #fff;
}`,
    see: ['aria-label', 'aria-labelledby', 'label', 'attr-alt', 'idea-aria-first-rule', 'idea-screen-reader'],
    kw: '접근성 이름 accessible name 네임 계산 accname 우선순위 aria-label title 어느 게 먼저 버튼 이름 없음 스크린 리더 이름 음성 명령',
    mdn: 'Glossary/Accessible_name',
  },
  {
    id: 'idea-aria-first-rule', name: 'ARIA 첫째 규칙', ko: '맞는 태그가 먼저', cat: 'idea', lv: 2, kind: 'idea',
    easy: '맞는 태그가 있으면 aria-* 를 붙이지 말고 그 태그를 써요. 체크 상자는 div 를 꾸며 흉내 내지 않고 type="checkbox" 인 input 으로 만들어요.',
    pro: 'role 과 aria-* 는 화면 낭독기에 들려줄 말만 바꿔요. 누르기, 키보드, 초점, 폼으로 보내기는 하나도 생기지 않아서 tabindex 와 JS 로 만들어야 해요. 그래서 ARIA 를 쓰는 규칙의 첫째가 ‘맞는 HTML 이 있으면 그것을 쓴다’ 예요. nav 에 role="navigation" 처럼 이미 가진 뜻을 또 적지도 않아요. ARIA 는 탭 묶음처럼 맞는 태그가 없을 때나, 펼쳐졌는지(aria-expanded) 같은 상태를 알릴 때 써요.',
    tips: ['잘못 붙인 ARIA 는 없느니만 못해요. 낭독기는 적힌 대로 믿고 읽어요.', '원래 뜻을 덮는 role 은 쓰지 않아요. h2 를 단추로 만들지 말고 h2 안에 button 을 넣어요.', '초점을 받는 것에 aria-hidden="true" 를 적지 않아요. 키보드로는 가는데 아무 말도 안 들려요.'],
    code: `<p>둘 다 Tab 으로 옮겨 가서 Space 를 눌러 봐요.</p>
<div role="checkbox" aria-checked="false" tabindex="0">우산 (div)</div>
<label><input type="checkbox"> 우산 (input)</label>
<script>
  // input 은 저절로 되는 일을 div 는 하나하나 만들어야 해요
  const fake = document.querySelector('[role="checkbox"]');
  const toggle = () => {
    const on = fake.getAttribute('aria-checked') === 'true';
    fake.setAttribute('aria-checked', String(!on));
  };
  fake.addEventListener('click', toggle);
  fake.addEventListener('keydown', (event) => {
    if (event.key !== ' ') return;
    event.preventDefault();
    toggle();
  });
</script>`,
    view: `${G}<style>
.g .pile code { display: block; margin-top: 3px; font-size: 14px; white-space: nowrap; border-radius: 5px; background: #ffe0d2; color: #7a2c06; }
</style>
<div class="g r" style="align-items: stretch; gap: 12px">
  <div class="f pile"><p class="n">div 로 흉내</p>
    <code>role</code><code>aria-checked</code><code>tabindex</code><code>click</code><code>keydown</code></div>
  <div class="f" style="display: grid; grid-template-rows: auto 1fr"><p class="o">태그 하나</p>
    <div class="b" style="display: grid; align-content: center; gap: 8px; margin-top: 3px"><code>&lt;input&gt;</code><span><input type="checkbox" checked style="width: 20px; height: 20px; vertical-align: -3px"> 우산</span></div></div>
</div>`,
    css: `[role="checkbox"]::before { content: '☐ '; }
[role="checkbox"][aria-checked="true"]::before { content: '☑ '; }
[role="checkbox"] {
  width: fit-content;
  margin-bottom: 8px;
}`,
    see: ['idea-semantic', 'attr-role', 'attr-aria', 'idea-buttons-vs-links', 'input-checkbox', 'idea-accessible-name'],
    kw: 'ARIA 아리아 규칙 no aria is better than bad aria 네이티브 태그 우선 role 남용 div 버튼 커스텀 체크박스 접근성 시맨틱',
    mdn: 'Web/Accessibility/ARIA',
  },
  {
    id: 'idea-live-region', name: '라이브 영역', ko: '바뀐 것을 읽어 주는 자리', cat: 'idea', lv: 3, kind: 'idea',
    easy: '화면 한쪽의 글이 바뀌어도 화면 낭독기는 모르고 지나가요. role="status" 를 붙인 자리의 글을 바꾸면, 초점은 그대로 두고 바뀐 글을 읽어 줘요.',
    pro: '장바구니에 담겼다는 말, 찾은 개수, 저장했다는 말처럼 초점을 옮길 일이 아닌 소식에 써요. status 는 하던 말이 끝난 뒤에, alert 는 하던 말을 끊고 읽어요. 이런 자리는 페이지가 열릴 때부터 비워 둔 채로 있어야 해요. 글과 자리를 한꺼번에 넣으면 못 읽는 낭독기가 있어요. 셈한 결과라면 output 태그가, 대화처럼 아래로 쌓이는 글이면 role="log" 가 맞아요.',
    tips: ['hidden 으로 감춘 자리는 글을 넣어도 안 읽어요. 눈에만 감추는 CSS 를 써요.', '1초마다 바뀌는 시계나 글자 수에는 붙이지 않아요. 쉬지 않고 말해서 다른 것을 못 들어요.', '단추를 누를 때마다 바로 읽게 하지 말고, 여러 번 바뀌면 마지막 것만 알려요.'],
    code: `<p>노란 자리는 처음부터 비워 둔 곳이에요.</p>
<button type="button">우산 챙기기</button>
<p role="status"></p>
<script>
  let count = 0;
  document.querySelector('button').addEventListener('click', () => {
    count += 1;
    // 자리는 처음부터 두고 글만 바꿔요
    document.querySelector('[role="status"]').textContent =
      \`우산을 챙겼어요. 모두 \${count}개예요.\`;
  });
</script>`,
    view: `${G}<style>
.g .sp { width: 26px; height: 26px; flex: none; }
</style>
<div class="g" style="display: grid; gap: 12px; text-align: left">
  <div class="r" style="justify-content: flex-start"><div class="b w"><code>&lt;p&gt;</code><p>3개 챙김</p></div>
    <span class="say" style="background: #d9dce3; color: #5b6472; margin-left: 6px">…</span></div>
  <div class="r" style="justify-content: flex-start"><div class="b y"><code>role="status"</code><p>3개 챙김</p></div>
    <span class="say" style="margin-left: 2px">3개<br>챙김</span></div>
</div>`,
    css: `[role="status"] {
  min-height: 1.5em;
  padding: 8px 12px;
  border-radius: 8px;
  background: #ffd65a;
}`,
    see: ['aria-live', 'role-status', 'role-alert', 'output', 'role-log', 'css:idea-visually-hidden'],
    kw: '라이브 리전 live region 알림 읽기 토스트 접근성 바뀐 내용 읽어주기 aria-live polite assertive 스크린 리더 안 읽음 장바구니 담김',
    mdn: 'Web/Accessibility/ARIA/Guides/Live_regions',
  },
  {
    id: 'idea-lazy-loading', name: '늦게 받기', ko: '보일 때 받는 사진', cat: 'idea', lv: 2, kind: 'idea',
    easy: '긴 페이지의 아래쪽 사진은 처음부터 받지 않고, 화면에 가까워질 때 받게 할 수 있어요. 아래쪽 img 에 loading="lazy" 를 적으면 돼요.',
    pro: '브라우저는 그림이 보이든 안 보이든 HTML 을 읽는 대로 받기 시작해요. 미뤄 두면 첫 화면에 쓸 것을 먼저 받고, 끝까지 안 내린 사람은 그만큼 덜 받아요. 얼마나 가까워지면 받을지는 브라우저가 정해요. 첫 화면의 사진까지 미루면 자리를 다 셈한 뒤에야 받기 시작해서 오히려 늦어요. 아래쪽 iframe 에도 같은 속성을 적어요. CSS 의 배경 그림에는 이 속성이 없어요.',
    tips: ['첫 화면에 보이는 사진은 빼고 적어요. 목록이라면 처음 몇 장은 그냥 둬요.', 'width 와 height 를 같이 적어요. 늦게 온 사진이 글을 밀지 않아요.', 'JS 로 직접 만들기 전에 이 속성부터 써요. 자료를 이어 받는 목록만 IntersectionObserver 로 해요.'],
    code: `<p id="log">받은 사진 0장</p>
<p class="gap">아래로 내려 보세요.</p>
<img src="mountain.svg" alt="산" width="160" height="100" loading="lazy">
<p class="gap">더 내려 보세요.</p>
<img src="night.svg" alt="밤하늘" width="100" height="140" loading="lazy">
<script>
  let count = 0;
  for (const photo of document.querySelectorAll('img')) {
    photo.addEventListener('load', () => {
      count += 1;
      document.querySelector('#log').textContent = \`받은 사진 \${count}장\`;
    });
  }
</script>`,
    view: `${G}<div class="g r" style="gap: 12px; align-items: stretch">
  <div style="width: 116px">
    <div style="padding: 5px; border: 3px solid #1b1d22; border-radius: 10px"><img src="mountain.svg" alt="" style="display: block; width: 100%; height: 58px; object-fit: cover; border-radius: 4px"></div>
    <div class="b d" style="margin: 6px 8px 0; height: 46px"><img src="night.svg" alt="" hidden></div>
  </div>
  <div style="display: grid; grid-template-rows: 74px 46px; align-items: center; text-align: left"><p class="o">보이면<br>받아요</p><p class="s" style="font-size: 16px">아직이에요</p></div>
</div>`,
    css: `#log {
  position: sticky;
  top: 0;
  margin: 0;
  padding: 8px 12px;
  background: #ffd65a;
}
.gap { height: 3000px; }`,
    see: ['attr-loading', 'vs-lazy-eager', 'idea-layout-shift', 'idea-image-weight', 'js:intersection-observer', 'idea-critical-path'],
    kw: '레이지 로딩 lazy loading 지연 로딩 이미지 늦게 불러오기 스크롤하면 로드 첫 화면 빠르게 데이터 절약 무한 스크롤 사진',
    mdn: 'Web/Performance/Guides/Lazy_loading',
  },
  {
    id: 'idea-critical-path', name: '중요 렌더링 경로', ko: '첫 화면이 그려지는 길', cat: 'idea', lv: 3, kind: 'idea',
    easy: '브라우저는 HTML 을 위에서부터 읽다가 script 를 만나면 멈추고, CSS 를 다 받을 때까지 그리지 않아요. 기다리게 하는 파일을 줄이면 첫 화면이 빨리 떠요.',
    pro: 'HTML 로 DOM 을, CSS 로 CSSOM 을 만들고, 둘을 합쳐 자리를 잡은 뒤에 칠해요. defer 도 async 도 없는 script 는 받아서 다 돌릴 때까지 HTML 읽기를 막아요. defer 는 읽는 동안 받아 두었다가 다 읽은 뒤에 적힌 차례대로 돌려요. async 는 받는 대로 바로 돌려서 차례가 없어요. 그림은 첫 칠을 막지 않아요. 프린트용처럼 지금 안 쓰는 CSS 는 link 에 media 를 적으면 기다리지 않아요.',
    tips: ['통계나 채팅처럼 밖에서 가져온 script 부터 봐요. defer 나 async 가 없으면 그 서버가 느릴 때 내 페이지도 멈춰요.', 'CSS 안의 @import 는 앞 파일을 받고서야 다음 파일을 알아요. link 를 나란히 적는 편이 빨라요.', '첫 화면의 큰 사진에는 fetchpriority="high" 를 적고, loading="lazy" 는 빼요.'],
    code: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <title>오늘의 날씨</title>
  <link rel="stylesheet" href="style.css">
  <!-- defer 를 지우면 body 를 읽기 전에 돌아서 오류가 나요 -->
  <script src="count.js" defer data-who="날씨"></script>
</head>
<body>
  <h1>오늘의 날씨</h1>
  <ul>
    <li>서울 <b class="file">맑음</b></li>
    <li>부산 <b class="file">흐림</b></li>
  </ul>
</body>
</html>`,
    view: `<link rel="stylesheet" href="style.css"><script src="count.js"></script>${G}<style>
.g .bar { display: flex; gap: 2px; font-size: 15px; }
.g .bar span { padding: 3px 0; border-radius: 4px; background: #c3cffb; }
.g .bar .x { background: #ffb596; color: #5e1f02; }
.g .bar .go { background: #ffd65a; color: #1b1d22; }
</style>
<div class="g" style="width: 236px; text-align: left">
  <p class="n">script 가 막음</p>
  <div class="bar" style="text-align: center"><span style="width: 48px">HTML</span><span class="x" style="width: 78px">기다림</span><span style="width: 48px">HTML</span><span class="go" style="width: 56px">화면</span></div>
  <p class="o" style="margin-top: 10px">defer 를 붙임</p>
  <div class="bar" style="text-align: center"><span style="width: 98px">HTML</span><span class="go" style="width: 56px">화면</span></div>
  <div class="bar" style="margin-top: 2px; text-align: center"><span style="width: 98px; background: #cfe6d5; color: #24482f">받기</span></div>
</div>`,
    see: ['idea-head-order', 'script', 'css:idea-critical-css', 'js:idea-browser-render', 'idea-lazy-loading', 'idea-resource-hints'],
    kw: '크리티컬 렌더링 패스 critical rendering path 첫 화면 느림 흰 화면 오래 렌더링 차단 render blocking defer async 차이 로딩 순서 FCP',
    mdn: 'Web/Performance/Guides/Critical_rendering_path',
  },
  {
    id: 'idea-layout-shift', name: '레이아웃 밀림', ko: '늦은 그림에 밀리는 글', cat: 'idea', lv: 2, kind: 'idea',
    easy: '그림의 자리를 미리 비워 두지 않으면, 그림이 늦게 뜨는 순간 아래 글이 밀려 내려가요. img 에 width 와 height 를 적으면 자리가 먼저 생겨요.',
    pro: '브라우저는 그림을 받기 전에는 크기를 몰라요. width 와 height 를 적으면 그 비율로 자리를 먼저 잡아요. CSS 로 max-width: 100% 와 height: auto 를 줘도 비율은 지켜져요. 늦게 끼어드는 광고와 알림 띠, 모양이 다른 글꼴로 바뀌는 순간도 글을 밀어요. 이 밀림을 재는 점수를 CLS 라고 하고, 0.1 이하면 좋다고 봐요. 사람이 누른 뒤 0.5초 안에 생긴 밀림은 세지 않아요.',
    tips: ['높이를 모르는 광고나 지도 칸은 min-height 로 자리를 먼저 비워 둬요.', '위쪽에 알림 띠를 나중에 끼워 넣지 않아요. 처음부터 자리를 두거나 글 위에 겹쳐 띄워요.', '개발자 도구에서 네트워크를 느리게 하고 다시 열면 밀리는 곳이 눈에 보여요.'],
    code: `<button type="button">사진이 도착하면</button>
<div class="two">
  <article>
    <img alt="">
    <p>자리를 안 비워서 밀려요.</p>
  </article>
  <article>
    <img alt="" width="160" height="100">
    <p>자리가 있어서 그대로예요.</p>
  </article>
</div>
<script>
  document.querySelector('button').addEventListener('click', () => {
    for (const photo of document.querySelectorAll('img')) {
      photo.src = 'mountain.svg';
    }
  });
</script>`,
    view: `${G}<style>
.g .page { width: 100px; height: 126px; padding: 8px; border: 2px solid #9aa5e8; border-radius: 8px; background: #fff; }
.g .page p { font-size: 15px; }
.g .page img { display: block; width: 100%; height: 48px; object-fit: cover; border-radius: 4px; }
</style>
<div class="g r" style="align-items: flex-start; gap: 6px">
  <div class="page"><p>읽던 글</p><p class="u" style="border-radius: 6px; margin-top: 6px; padding: 3px">단추</p></div>
  <p class="a" style="align-self: center">→</p>
  <div class="page" style="border-color: #b3400a"><div style="height: 48px; background: url(&quot;${PIC}&quot;) center / cover; border-radius: 4px"></div><p class="n" style="line-height: 1">↓</p><p>읽던 글</p><p class="u" style="border-radius: 6px; margin-top: 2px; padding: 0 3px">단추</p></div>
</div>`,
    css: `.two {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 12px;
}
article {
  padding: 8px;
  border: 1px solid #9aa5e8;
}
img {
  display: block;
  max-width: 100%;
  height: auto;
}`,
    see: ['attr-width-height', 'img', 'js:idea-web-vitals', 'css:aspect-ratio', 'idea-lazy-loading', 'css:font-display'],
    kw: 'CLS 씨엘에스 cumulative layout shift 화면 밀림 덜컹 글이 튐 이미지 로딩 중 밀림 광고 때문에 밀림 레이아웃 시프트 자리 잡기',
    mdn: 'Glossary/CLS',
  },
  {
    id: 'idea-emmet', name: 'Emmet', ko: '짧게 적고 펼치기', cat: 'idea', lv: 2, kind: 'idea',
    easy: 'ul>li*3 처럼 짧게 적으면 편집기가 태그로 펼쳐 주는 기능이에요. 똑같은 태그를 여러 번 적을 때 손이 크게 줄어요.',
    pro: '> 는 안쪽, + 는 나란히, * 는 되풀이, ^ 는 한 칸 위, ( ) 는 묶음이에요. #main 은 id, .card 는 class, [title=비] 는 속성, 중괄호는 안에 넣을 글이에요. $ 는 되풀이 번호예요. 태그를 안 적으면 부모에 맞춰 ul 안은 li, table 안은 tr, 그 밖은 대개 div 로 펼쳐요. 빈 HTML 파일에서 ! 를 펼치면 문서의 뼈대가 나와요. 편집기의 기능이라 브라우저는 이 글을 몰라요.',
    tips: ['펼치는 키는 편집기마다 달라요. VS Code 는 적는 동안 뜨는 목록에서 Emmet 을 골라 Enter 를 눌러요.', '중간에 빈칸을 넣지 않아요. ul > li 가 아니라 ul>li 로 붙여 적어요.', '뼈대의 lang 은 처음에 en 이에요. 한국어 페이지면 lang="ko" 로 바꿔요.'],
    code: `<p>편집기에 적은 것</p>
<pre>ul.trip>li{$일째}*3</pre>
<p>펼쳐진 것</p>
<ul class="trip">
  <li>1일째</li>
  <li>2일째</li>
  <li>3일째</li>
</ul>`,
    view: `${G}<div class="g">
  <code class="b y" style="display: inline-block; padding: 4px 14px; font-size: 21px">ul&gt;li*3</code>
  <p class="a" style="margin: 3px 0">↓</p>
  <code class="b" style="display: block; padding: 5px 18px; text-align: left; line-height: 1.25">&lt;ul&gt;<br>&nbsp;&nbsp;&lt;li&gt;&lt;/li&gt;<br>&nbsp;&nbsp;&lt;li&gt;&lt;/li&gt;<br>&nbsp;&nbsp;&lt;li&gt;&lt;/li&gt;<br>&lt;/ul&gt;</code>
</div>`,
    css: `pre {
  padding: 8px 12px;
  border-radius: 8px;
  background: #ffd65a;
  font-size: 18px;
}
.trip {
  padding: 8px 32px;
  border-radius: 8px;
  background: #dbe1ff;
}`,
    see: ['idea-editor', 'idea-nesting', 'idea-indent', 'ul', 'doctype', 'attr-class'],
    kw: '에밋 엠멧 젠코딩 zen coding 자동 완성 느낌표 탭 html 뼈대 빨리 치기 단축 입력 lorem 태그 여러 개 한 번에 vscode',
  },
  {
    id: 'idea-file-structure', name: '폴더 구조', ko: '폴더 나누기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '사이트 하나는 폴더 하나로 만들어요. 맨 위에 index.html 을 두고 사진은 images, 꾸밈은 css 폴더에 모아요. 어디에 무엇이 있는지 바로 보여요.',
    pro: '폴더 모양이 그대로 주소가 돼요. trips 폴더의 jeju.html 은 /trips/jeju.html 로 열려요. 그 파일에서 images 폴더의 사진을 부를 때는 ../images/jeju.webp 처럼 한 칸 위로 올라가요. 파일을 다른 폴더로 옮기면 그 안에 적은 주소와 그 파일을 가리키던 링크를 함께 고쳐요. 폴더 이름은 정해진 것이 없고, 사람들이 많이 쓰는 이름을 따르면 남이 알아보기 쉬워요.',
    tips: ['파일이 열 개도 안 되면 더 잘게 나누지 않아요. 찾기 어려워졌을 때 나눠도 늦지 않아요.', '비밀번호나 원본 문서는 이 폴더에 두지 않아요. 통째로 올리면 누구나 주소로 열 수 있어요.', '도구가 만든 dist 나 build 폴더는 손으로 고치지 않아요. 원본을 고치고 다시 만들어요.'],
    code: `<ul>
  <li class="dir">my-trip
    <ul>
      <li>index.html</li>
      <li class="dir">trips
        <ul><li>jeju.html</li></ul>
      </li>
      <li class="dir">images
        <ul><li>jeju.webp</li></ul>
      </li>
      <li class="dir">css
        <ul><li>style.css</li></ul>
      </li>
    </ul>
  </li>
</ul>`,
    view: `${G}<style>
.g .t { display: grid; gap: 5px; text-align: left; }
.g .t p { display: flex; align-items: center; gap: 8px; font-family: ui-monospace, Menlo, monospace; font-size: 16px; line-height: 1.3; }
.g .t p + p { margin-left: 26px; }
</style>
<div class="g"><div class="t">
  <p>${FOLDER} my-trip</p>
  <p>${FILE} index.html</p>
  <p>${FOLDER} css</p>
  <p>${FOLDER} images</p>
  <p>${FOLDER} trips</p>
</div></div>`,
    css: `ul {
  margin: 0;
  padding-left: 24px;
  list-style: none;
}
li { line-height: 1.9; }
li::before {
  content: '';
  display: inline-block;
  width: 10px;
  height: 14px;
  margin-right: 8px;
  border: 2px solid #3451c6;
  vertical-align: -3px;
}
.dir::before {
  width: 18px;
  height: 12px;
  border-color: #a87f00;
  border-radius: 3px;
  background: #ffd65a;
  vertical-align: -2px;
}`,
    see: ['idea-index-html', 'idea-file-name', 'idea-url-path', 'css:idea-file-split', 'idea-hosting', 'why-image-broken'],
    kw: '프로젝트 폴더 정리 디렉터리 구조 assets images css js 폴더 파일 정리 어디에 두나 루트 폴더 사이트 폴더 만들기 dist',
    mdn: 'Learn_web_development/Getting_started/Environment_setup/Dealing_with_files',
  },
  {
    id: 'idea-file-name', name: '파일 이름', ko: '파일 이름 짓기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '파일 이름은 그대로 주소가 돼요. 영어 소문자와 숫자로 짓고, 낱말 사이는 빈칸 대신 - 로 이어요. 제주 여행 페이지라면 jeju-trip.html 처럼요.',
    pro: '빈칸은 %20, 한글은 %EC%A0%9C 처럼 바뀌어서 주소가 길고 알아보기 어려워져요. 윈도우와 맥은 대개 Jeju.jpg 와 jeju.jpg 를 같은 파일로 보지만, 많은 서버는 다른 파일로 봐요. 그래서 내 컴퓨터에서 잘 나오던 사진이 올린 뒤에 안 나오기도 해요. ? 와 # 과 % 는 주소에서 따로 뜻이 있으니 이름에 쓰지 않아요. 구글 검색의 안내서도 낱말 사이에 _ 보다 - 를 쓰라고 권해요.',
    tips: ['IMG_2031.jpg 대신 jeju-beach.jpg 처럼 무엇인지 적어요. 나중에 찾을 때도 편해요.', '맥에서 지은 한글 이름은 다른 컴퓨터에서 ‘ㅈㅔㅈㅜ’ 처럼 풀어져 보이기도 해요.', '이미 알려진 파일의 이름은 바꾸지 않아요. 바꾸면 그 주소로 걸어 둔 링크가 모두 끊겨요.'],
    code: `<label>파일 이름
  <input id="file" value="제주 여행.html">
</label>
<p>주소에서는 이렇게 보여요.</p>
<p id="url">/%EC%A0%9C%EC%A3%BC%20%EC%97%AC%ED%96%89.html</p>
<script>
  const file = document.querySelector('#file');
  file.addEventListener('input', () => {
    document.querySelector('#url').textContent =
      \`/\${encodeURIComponent(file.value)}\`;
  });
</script>`,
    view: `${G}<style>
.g .u1 { overflow: hidden; margin-top: 3px; font: 600 14px/1.4 ui-monospace, Menlo, monospace; white-space: nowrap; text-overflow: ellipsis; }
</style>
<div class="g" style="display: grid; gap: 14px; text-align: left">
  <div><p class="r" style="justify-content: flex-start">${FILE} 제주 여행.html</p>
    <p class="u1 n">/%EC%A0%9C%EC%A3%BC%20%EC</p></div>
  <div><p class="r" style="justify-content: flex-start">${FILE} jeju-trip.html</p>
    <p class="u1 o" style="font-size: 17px">/jeju-trip.html</p></div>
</div>`,
    css: `#file {
  padding: 6px 8px;
  font: inherit;
}
#url {
  padding: 8px 12px;
  border-radius: 8px;
  background: #dbe1ff;
  font-family: monospace;
  overflow-wrap: anywhere;
}`,
    see: ['idea-file-structure', 'idea-index-html', 'idea-url-parts', 'why-image-broken', 'js:encode-uri-component', 'idea-seo'],
    kw: '파일명 규칙 이름 규칙 하이픈 언더바 밑줄 대소문자 띄어쓰기 한글 파일명 깨짐 퍼센트 인코딩 올리면 이미지 안 나옴 케밥',
  },
  {
    id: 'idea-index-html', name: 'index.html', ko: '폴더의 첫 페이지', cat: 'idea', lv: 2, kind: 'idea',
    easy: '주소에 파일 이름을 안 적으면 서버는 그 폴더의 index.html 을 찾아 보내 줘요. 그래서 사이트의 첫 페이지 이름은 index.html 로 지어요.',
    pro: 'example.com/ 을 열면 맨 위 폴더의 index.html 이 나와요. /trips/ 를 열면 trips 폴더의 것이 나와요. 이 이름은 브라우저가 아니라 서버의 설정이 정하고, 대부분 처음부터 index.html 로 맞춰져 있어요. 그 파일이 없으면 못 찾는다(404)거나 볼 수 없다(403)고 답해요. 폴더 안의 파일 목록을 다 보여 주는 서버도 있어요. 폴더마다 하나씩 두면 /trips/jeju/ 처럼 짧은 주소를 쓸 수 있어요.',
    tips: ['이름은 모두 소문자로 적어요. Index.html 이나 index.htm 은 못 찾는 서버가 있어요.', '첫 페이지로 가는 링크에는 / 만 적어요. /index.html 까지 적으면 같은 페이지의 주소가 둘이 돼요.', '더블 클릭으로 연 파일에서는 폴더 링크를 눌러도 index.html 이 안 열려요. 서버로 열어서 봐요.'],
    code: `<label>주소 example.com
  <input id="path" value="/trips/">
</label>
<p>서버가 찾는 파일 <b id="file">/trips/index.html</b></p>
<script>
  const path = document.querySelector('#path');
  path.addEventListener('input', () => {
    // / 로 끝나면 폴더를 부른 것이라 첫 페이지를 찾아요
    const rest = path.value.endsWith('/') ? 'index.html' : '';
    document.querySelector('#file').textContent = path.value + rest;
  });
</script>`,
    view: `${G}<style>
.g .t p { display: flex; align-items: center; gap: 8px; padding: 3px 8px; border-radius: 6px; font-family: ui-monospace, Menlo, monospace; font-size: 16px; line-height: 1.4; }
</style>
<div class="g">
  <p class="w" style="padding: 4px 12px; border-radius: 99px; text-align: left; font-size: 16px">example.com/</p>
  <p class="a" style="margin: 4px 0">↓</p>
  <div class="t b" style="display: grid; gap: 2px">
    <p>${FILE} about.html</p>
    <p class="y">${FILE} index.html</p>
    <p>${FOLDER} trips</p>
  </div>
</div>`,
    css: `#path {
  width: 140px;
  padding: 6px 8px;
  font: inherit;
}
#file {
  padding: 4px 10px;
  border-radius: 8px;
  background: #ffd65a;
}`,
    see: ['idea-file-structure', 'idea-url-parts', 'idea-hosting', 'idea-local-file', 'idea-file-name', 'js:http-404'],
    kw: '인덱스 html 왜 index 인가 첫 화면 파일 메인 페이지 대문 홈 화면 home.html main.html 404 폴더 목록 보임 기본 문서 directory index',
  },
  {
    id: 'idea-view-source', name: '페이지 소스 보기', ko: '남의 HTML 들여다보기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '어느 페이지든 그 페이지의 HTML 을 볼 수 있어요. 빈 곳에서 마우스 오른쪽 단추를 눌러 ‘페이지 소스 보기’ 를 고르면, 서버가 보낸 HTML 이 그대로 나와요.',
    pro: '소스 보기는 받은 글 그대로이고, 개발자 도구의 요소 창은 브라우저가 고쳐 읽고 JS 가 바꾼 뒤의 모습이에요. 그래서 둘이 다르기도 해요. 소스에 script 만 있고 글이 거의 없으면 JS 로 그리는 사이트예요. 크롬에서는 윈도우 Ctrl+U, 맥 Cmd+Option+U 로 바로 열려요. 사파리는 설정의 고급 칸에서 웹 개발자용 기능을 켜야 메뉴가 생겨요.',
    tips: ['보고 배우는 것은 좋지만 글, 사진, 코드를 그대로 가져다 쓰지 않아요. 만든 사람의 것이에요.', 'HTML 에 적은 것은 누구나 볼 수 있어요. 주석이나 숨긴 칸에 비밀번호를 적어 두지 않아요.', '소스 창에서 <title 이나 og: 를 찾아보면, 남들은 어떻게 적었는지 빨리 볼 수 있어요.'],
    code: `<h2>오늘의 날씨</h2>
<ul>
  <li>서울 맑음</li>
</ul>
<script>
  // 소스 보기에는 서울 한 줄뿐이에요. 나머지는 JS 가 나중에 넣어요
  for (const text of ['부산 흐림', '제주 비']) {
    const item = document.createElement('li');
    item.textContent = text;
    document.querySelector('ul').append(item);
  }
</script>`,
    view: `${G}<style>
.g .menu { position: absolute; left: 66px; top: 16px; width: 150px; padding: 5px; border: 1px solid #b9bfcc; border-radius: 8px; background: #fff; box-shadow: 0 4px 14px rgb(0 0 0 / 0.18); text-align: left; font-size: 15px; font-weight: 500; color: #1b1d22; }
.g .menu p { padding: 3px 8px; border-radius: 5px; }
</style>
<div class="g" style="position: relative; height: 132px; border-radius: 10px; background: #dbe1ff; padding: 10px; text-align: left">
  <p>날씨</p>
  <div class="menu"><p>뒤로</p><p>새로고침</p><p class="u" style="font-weight: 700">페이지 소스 보기</p><p>검사</p></div>
  <svg style="position: absolute; left: 52px; top: 4px" width="20" height="24" viewBox="0 0 20 24"><path d="M2 1v18l5-4 3 7 3-1-3-7h7z" fill="#1b1d22" stroke="#fff" stroke-width="1.5"/></svg>
</div>`,
    see: ['idea-devtools-elements', 'idea-parser-fix', 'idea-dom', 'comment', 'idea-page-title', 'js:idea-ssr'],
    kw: '소스 보기 view-source 뷰 소스 컨트롤 유 다른 사이트 코드 보기 어떻게 만들었는지 HTML 훔쳐보기 오른쪽 클릭 원본 코드',
  },
  {
    id: 'idea-devtools-elements', name: '요소 창', ko: '화면에서 바로 고쳐 보기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '개발자 도구의 요소 창에서는 지금 보는 화면의 글과 속성을 그 자리에서 고쳐 볼 수 있어요. 내 화면에서만 바뀌고, 새로 고침하면 원래대로 돌아와요.',
    pro: '궁금한 곳에서 마우스 오른쪽 단추를 눌러 ‘검사’ 를 고르면 그 태그가 바로 잡혀요. 크롬에서는 글이나 속성을 두 번 눌러 고치고, Delete 로 지우고, H 로 숨기고, 끌어서 자리를 옮겨요. 되돌리기는 Ctrl+Z(맥은 Cmd+Z)예요. 창 안에서 Ctrl+F 를 누르면 글이나 선택자로 찾아요. 고른 요소는 콘솔에서 $0 으로 부를 수 있어요. 사파리와 파이어폭스도 하는 일은 비슷하고 키가 조금 달라요.',
    tips: ['마음에 드는 모습이 나오면 파일에 옮겨 적어요. 여기서 고친 것은 저장되지 않아요.', '글이 아주 길거나 없을 때 모양이 깨지는지 이 창에서 바로 시험해 봐요.', '누구나 이렇게 화면을 고칠 수 있어요. 그래서 화면을 찍은 사진만으로는 진짜인지 알 수 없어요.'],
    code: `<h2>제주 여행</h2>
<p>위 제목에서 오른쪽 단추를 눌러 ‘검사’ 를 고르고 글을 고쳐 봐요.</p>
<p id="log">아직 그대로예요.</p>
<script>
  const title = document.querySelector('h2');
  const watcher = new MutationObserver(() => {
    document.querySelector('#log').textContent =
      \`고쳤어요: \${title.textContent}\`;
  });
  watcher.observe(title, {
    characterData: true,
    childList: true,
    subtree: true,
  });
</script>`,
    view: `${G}<style>
.g .panel { padding: 8px 10px; border-radius: 0 0 8px 8px; background: #23283a; text-align: left; }
.g .panel code { display: block; font-size: 16px; line-height: 1.6; color: #9db4ff; white-space: nowrap; }
.g .edit { padding: 1px 5px; border-radius: 3px; background: #fff; color: #1b1d22; box-shadow: 0 0 0 2px #ffd65a; }
</style>
<div class="g">
  <p style="padding: 8px; border: 2px solid #23283a; border-bottom: 0; border-radius: 8px 8px 0 0; font-size: 22px">부산 여행</p>
  <div class="panel">
    <code>&lt;body&gt;</code>
    <code>&nbsp;&lt;h2&gt;<span class="edit">부산 여행<span style="font-weight: 400">|</span></span>&lt;/h2&gt;</code>
  </div>
</div>`,
    css: `#log {
  padding: 8px 12px;
  border-radius: 8px;
  background: #ffd65a;
}`,
    see: ['css:idea-devtools', 'js:idea-devtools', 'idea-view-source', 'idea-dom', 'js:mutation-observer', 'idea-parser-fix'],
    kw: '개발자 도구 요소 탭 엘리먼트 elements 검사 F12 inspect 화면 글자 바꾸기 임시로 고치기 새로고침하면 사라짐 화면 조작 캡처',
    mdn: 'Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools',
  },
  {
    id: 'idea-hosting', name: '호스팅', ko: '인터넷에 올리기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '내 컴퓨터에 있는 파일은 나만 볼 수 있어요. 늘 켜져 있는 서버에 파일을 올리면 주소를 아는 누구나 볼 수 있어요. 그 자리를 빌리는 것을 호스팅이라고 해요.',
    pro: 'HTML, CSS, JS, 사진만 있는 사이트는 파일을 그대로 보내 주는 정적 호스팅이면 충분해요. 로그인이나 저장이 필요하면 서버에서 프로그램도 돌릴 수 있는 곳을 골라요. 올리는 방법은 파일을 끌어다 놓기, FTP, Git 저장소와 잇기처럼 여러 가지예요. 올린 뒤에는 https 로 열리는지 봐요. 고쳤는데 옛 모습이 나오면 브라우저나 서버가 담아 둔 사본(캐시)일 때가 많아요.',
    tips: ['올리기 전에 C: 나 file: 로 시작하는 주소가 남았는지 찾아봐요. 내 컴퓨터에서만 열리는 주소예요.', '다 올렸으면 와이파이를 끈 휴대폰으로 열어 봐요. 거기서 보이면 정말 올라간 거예요.', '올린 폴더의 파일은 누구나 열어 볼 수 있어요. 비밀번호나 연습 파일은 빼고 올려요.'],
    code: `<table>
  <caption>올리면 파일마다 주소가 생겨요</caption>
  <tr>
    <th>내 컴퓨터의 my-trip 폴더</th>
    <th>인터넷 주소</th>
  </tr>
  <tr>
    <td>index.html</td>
    <td>https://example.com/</td>
  </tr>
  <tr>
    <td>trips/jeju.html</td>
    <td>https://example.com/trips/jeju.html</td>
  </tr>
</table>`,
    view: `${G}<div class="g r" style="width: 236px; gap: 4px; align-items: center; font-size: 16px">
  <div style="width: 50px">${PC}<p>나만</p></div>
  <div style="width: 48px"><p class="n" style="font-size: 15px">올리기</p><p class="a">→</p></div>
  <div class="b y" style="width: 60px; padding: 12px 4px">${SERVER}<p>서버</p></div>
  <p class="a">→</p>
  <div style="width: 48px">${PHONE}<p>누구나</p></div>
</div>`,
    css: `table { border-collapse: collapse; }
caption {
  padding-bottom: 8px;
  text-align: left;
}
th, td {
  padding: 6px 10px;
  border: 1px solid #9aa5e8;
  text-align: left;
  overflow-wrap: anywhere;
}
th { background: #dbe1ff; }`,
    see: ['idea-domain', 'idea-index-html', 'idea-static-dynamic', 'js:idea-deploy', 'js:idea-localhost', 'js:idea-https'],
    kw: '웹 호스팅 사이트 올리기 배포 퍼블리싱 서버 빌리기 정적 호스팅 FTP 업로드 남들에게 보여 주기 인터넷에 공개 홈페이지 올리는 법',
    mdn: 'Learn_web_development/Getting_started/Your_first_website/Publishing_your_website',
  },
  {
    id: 'idea-domain', name: '도메인', ko: '내 주소 갖기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '도메인은 example.com 처럼 사람이 외우기 쉬운 서버의 이름이에요. 아무도 안 쓰는 이름을 골라 정해진 기간 동안 빌리고, 그 이름이 어느 서버로 갈지 내가 정해요.',
    pro: '이름은 등록해 주는 회사에서 빌려요. 그다음 DNS 설정에 그 이름이 가리킬 서버의 IP 주소(A)나 다른 이름(CNAME)을 적어요. 바꾼 것이 퍼지는 데 시간이 걸려서, 한동안 옛 서버로 가는 사람도 있어요. trip.example.com 같은 하위 도메인은 따로 빌리지 않고 얼마든지 만들어요. https 로 열려면 그 이름으로 된 인증서가 있어야 하는데, 저절로 넣어 주는 호스팅이 많아요.',
    tips: ['기간이 끝나면 다른 사람이 가져갈 수 있어요. 자동 연장을 켜고, 알림을 받을 메일도 맞는지 봐요.', '도메인만 빌리면 아직 아무것도 안 열려요. 파일을 둘 서버가 따로 있어야 해요.', '서버를 옮겨도 이름은 그대로예요. 가리키는 곳만 바꾸면 되니 걸어 둔 링크가 안 끊겨요.'],
    code: `<p class="name">
  <span class="sub">trip.</span><span class="mine">example</span><span
    class="top">.com</span>
</p>
<ul>
  <li><b class="sub">trip</b> 하위 도메인, 내가 마음대로 더해요.</li>
  <li><b class="mine">example</b> 내가 고르는 이름이에요.</li>
  <li><b class="top">.com</b> 정해진 것에서 골라요. .kr 도 있어요.</li>
</ul>`,
    view: `${G}<style>
.g .p3 { display: grid; grid-template-columns: auto auto auto; justify-content: center; gap: 6px 3px; }
.g .p3 b { padding: 6px 7px; font: 700 22px/1.2 ui-monospace, Menlo, monospace; }
.g .p3 p { font-size: 15px; line-height: 1.3; }
.g .c1 { border-radius: 8px 0 0 8px; background: #c3cffb; }
.g .c2 { background: #ffd65a; color: #1b1d22; }
.g .c3 { border-radius: 0 8px 8px 0; background: #cfe6d5; }
</style>
<div class="g" style="width: 240px">
  <div class="p3"><b class="c1">trip.</b><b class="c2">example</b><b class="c3">.com</b><p>마음껏</p><p>내가 고른<br>이름</p><p>고르는<br>끝</p></div>
</div>`,
    css: `.name {
  font-size: 26px;
  font-weight: 700;
}
.sub, .mine, .top { padding: 2px 6px; }
.sub { background: #c3cffb; }
.mine { background: #ffd65a; }
.top { background: #cfe6d5; }
ul {
  padding: 0;
  list-style: none;
}
li { margin: 10px 0; }`,
    see: ['js:idea-dns', 'idea-hosting', 'idea-url-parts', 'js:idea-https', 'link-canonical', 'js:find-domain'],
    kw: '도메인 사기 도메인 연결 사이트 이름 닷컴 .kr 서브도메인 하위 도메인 네임서버 A 레코드 CNAME 주소 만들기 홈페이지 주소 등록',
    mdn: 'Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name',
  },
  {
    id: 'idea-editor', name: '코드 편집기', ko: '코드를 적는 프로그램', cat: 'idea', lv: 2, kind: 'idea',
    easy: 'HTML 은 글자뿐이라 메모장으로도 적을 수 있어요. 코드 편집기는 태그를 색으로 나눠 보여 주고, 적는 동안 다음에 올 것을 골라 넣게 해 줘서 훨씬 편해요.',
    pro: 'VS Code 같은 편집기에서는 파일 하나가 아니라 사이트 폴더를 통째로 열어요. 그래야 파일 사이를 오가고, 모든 파일에서 한꺼번에 찾고, 주소를 적을 때 파일 이름을 골라 넣을 수 있어요. 저장할 때 들여쓰기를 맞춰 주는 기능(포매터)을 켜면 손이 덜 가요. 문서 편집 프로그램은 따옴표를 “ ” 로 바꾸고 꾸밈 정보를 섞어 저장해서 코드를 적을 수 없어요.',
    tips: ['파일 이름이 .html 로 끝나야 색이 나와요. 메모장은 index.html.txt 로 저장하기도 하니 끝까지 봐요.', '저장해야 브라우저에 보여요. 탭의 파일 이름 옆에 점이 있으면 아직 저장하지 않은 거예요.', '문자 인코딩은 UTF-8 로 저장해요. 다른 것으로 저장하면 한글이 깨져요.'],
    code: `<button type="button">색 끄고 켜기</button>
<pre class="on">
<b>&lt;h1</b> <i>class</i>=<u>"city"</u><b>&gt;</b>제주<b>&lt;/h1&gt;</b>
<b>&lt;p&gt;</b>비, 18도<b>&lt;/p&gt;</b>
<b>&lt;a</b> <i>id</i>=<u>"more"</u><b>&gt;</b>더 보기<b>&lt;/a&gt;</b>
</pre>
<script>
  document.querySelector('button').addEventListener('click', () => {
    document.querySelector('pre').classList.toggle('on');
  });
</script>`,
    view: `${G}<style>
.g .ed { overflow: hidden; height: 142px; border-radius: 9px; background: #23283a; text-align: left; }
.g .ed code { display: block; padding-left: 10px; font-size: 16px; line-height: 1.55; color: #e7eaf3; white-space: nowrap; }
.g .ed em { color: #7d86a3; margin-right: 8px; }
.g .ed b { color: #8fb0ff; }
.g .ed .pop { position: absolute; left: 62px; top: 84px; width: 104px; padding: 3px; border-radius: 5px; background: #3a4160; }
.g .ed .pop code { padding: 0 7px; border-radius: 3px; font-size: 15px; line-height: 1.45; }
</style>
<div class="g" style="position: relative"><div class="ed">
  <p style="padding: 3px 12px; background: #171b29; color: #fff; font-size: 14px">index.html</p>
  <code style="margin-top: 3px"><em>1</em><b>&lt;h1&gt;</b>제주<b>&lt;/h1&gt;</b></code>
  <code><em>2</em><b>&lt;im</b>|</code>
  <div class="pop"><code class="u">img</code><code>input</code></div>
</div></div>`,
    css: `pre {
  padding: 10px 14px;
  border-radius: 8px;
  background: #23283a;
  color: #e7eaf3;
  font-size: 16px;
  line-height: 1.7;
}
pre * {
  font-style: normal;
  font-weight: 400;
  text-decoration: none;
}
.on b { color: #8fb0ff; }
.on i { color: #ffd65a; }
.on u { color: #a5d6b4; }`,
    see: ['idea-emmet', 'idea-indent', 'idea-file-structure', 'idea-encoding', 'idea-local-file', 'why-text-garbled'],
    kw: '에디터 editor vscode 브이에스코드 비주얼 스튜디오 코드 메모장 코딩 프로그램 추천 어디에 코드 쓰나 자동 완성 문법 강조 IDE',
  },
  {
    id: 'idea-local-file', name: 'file:// 과 http://', ko: '더블 클릭으로 연 파일', cat: 'idea', lv: 2, kind: 'idea',
    easy: 'HTML 파일을 더블 클릭하면 주소가 file:// 로 시작해요. 글과 그림은 잘 보여도 다른 파일을 읽는 JS 는 막혀요. 그때는 내 컴퓨터에 작은 서버를 켜서 열어요.',
    pro: 'file:// 로 연 페이지는 옆에 있는 파일도 남의 것으로 봐요. 그래서 fetch, type="module" 인 script, video 의 자막이 막혀요. / 로 시작하는 주소는 사이트의 맨 위가 아니라 컴퓨터의 맨 위에서 찾아요. 서버로 열면 주소가 http://localhost:3000/ 처럼 바뀌고 모두 돼요. 위치나 카메라처럼 https 에서만 되는 기능도 localhost 에서는 쓸 수 있어요.',
    tips: ['콘솔에 CORS 라는 말이 나오고 주소가 file:// 로 시작하면, 코드가 아니라 여는 방법이 문제예요.', 'Python 이 깔려 있으면 폴더에서 python3 -m http.server 한 줄로 서버가 켜져요. 편집기의 확장으로도 돼요.', '인터넷에 올리기 전에는 꼭 서버로 열어 봐요. 더블 클릭으로는 되던 주소가 안 되기도 해요.'],
    code: `<p>이 페이지의 주소는 <b id="how"></b> 로 시작해요.</p>
<table>
  <tr><td></td><th>file://</th><th>http://</th></tr>
  <tr><th>글, CSS, 그림</th><td>돼요</td><td>돼요</td></tr>
  <tr><th>fetch()</th><td class="no">막혀요</td><td>돼요</td></tr>
  <tr><th>모듈 script</th><td class="no">막혀요</td><td>돼요</td></tr>
  <tr><th>/ 로 시작하는 주소</th><td>컴퓨터 맨 위</td><td>사이트 맨 위</td></tr>
</table>
<script>
  document.querySelector('#how').textContent = location.protocol;
</script>`,
    view: `${G}<style>
.g .win { overflow: hidden; border: 2px solid #9aa5e8; border-radius: 8px; background: #fff; text-align: left; }
.g .win code { display: block; padding: 3px 10px; background: #e6e9ef; font-size: 15px; white-space: nowrap; }
.g .win p { padding: 5px 10px; }
</style>
<div class="g" style="display: grid; gap: 10px">
  <div class="win"><code><b class="n">file://</b>/…/index.html</code><p class="n">fetch ✕ &nbsp; 모듈 ✕</p></div>
  <div class="win"><code><b class="o">http://</b>localhost:3000/</code><p class="o">fetch ○ &nbsp; 모듈 ○</p></div>
</div>`,
    css: `table { border-collapse: collapse; }
th, td {
  padding: 6px 10px;
  border: 1px solid #9aa5e8;
  text-align: left;
}
.no { background: #ffd2bd; }`,
    see: ['js:idea-localhost', 'js:idea-same-origin', 'idea-url-path', 'idea-index-html', 'js:fetch', 'idea-hosting'],
    kw: '로컬 파일 file 프로토콜 더블클릭 CORS 오류 origin null 모듈 안 됨 fetch 안 됨 로컬 서버 켜기 라이브 서버 live server http.server',
    mdn: 'Learn_web_development/Howto/Tools_and_setup/set_up_a_local_testing_server',
  },
  {
    id: 'idea-html-history', name: 'HTML 의 역사', ko: 'HTML 이 걸어온 길', cat: 'idea', lv: 2, kind: 'idea',
    easy: 'HTML 은 1990년대 초, 연구소의 문서를 링크로 잇는 말로 시작했어요. 규칙을 아주 까다롭게 하려던 때도 있었지만, 지금은 옛 페이지가 깨지지 않게 조금씩 더해 가요.',
    pro: '1997년에 HTML 3.2 와 4 가 나왔어요. 2000년의 XHTML 1.0 은 하나만 틀려도 멈추는 XML 의 규칙을 따랐어요. 2004년에는 브라우저를 만드는 사람들이 WHATWG 를 꾸렸어요. 이미 있는 페이지와 맞는 쪽으로 HTML 을 이어 갔고, 이것이 HTML5 가 됐어요. 2019년부터는 W3C 도 함께 WHATWG 의 문서 하나를 표준으로 삼아요. 그래서 font 같은 옛 태그도 쓰지는 말라고 하지만 여전히 그려져요.',
    tips: ['옛 책을 볼 때는 나온 해를 봐요. 표로 화면을 나누거나 font 로 색을 주는 것은 오래된 방법이에요.', '<br /> 의 / 는 XHTML 때의 버릇이에요. 지금 HTML 에서는 있으나 없으나 같아요.', '옛 태그가 보인다고 다 지우지 않아도 돼요. 고칠 일이 생긴 곳부터 새 방법으로 바꿔요.'],
    code: `<ol>
  <li><time>1997</time> HTML 3.2, HTML 4</li>
  <li><time>2000</time> 엄격한 XHTML 1.0</li>
  <li><time>2004</time> WHATWG 가 모임</li>
  <li><time>2014</time> W3C 의 HTML5</li>
  <li><time>2019</time> 표준이 하나로</li>
</ol>`,
    css: `ol {
  margin: 0;
  padding: 0 0 0 20px;
  list-style: none;
}
li {
  position: relative;
  padding: 1px 0 1px 18px;
  border-left: 3px solid #3451c6;
  font-size: 16px;
}
li::before {
  content: '';
  position: absolute;
  left: -9px;
  top: 7px;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: #ffd65a;
}
time {
  margin-right: 6px;
  color: #3451c6;
  font-weight: 700;
}`,
    see: ['idea-living-standard', 'idea-old-tags', 'doctype', 'idea-quirks-mode', 'old-font', 'idea-parser-fix'],
    kw: 'HTML 역사 언제 만들었나 버전 HTML4 XHTML HTML5 차이 월드 와이드 웹 CERN W3C WHATWG 유래 옛날 HTML 팀 버너스리',
  },
  {
    id: 'idea-living-standard', name: '살아 있는 표준', ko: '번호 없는 HTML', cat: 'idea', lv: 2, kind: 'idea',
    easy: 'HTML6 은 나오지 않아요. 지금의 HTML 은 번호를 매기지 않고 표준 문서 하나를 계속 고쳐 가요. 그래서 첫 줄의 <!doctype html> 에도 번호가 없어요.',
    pro: '표준 문서는 WHATWG 의 HTML Living Standard 예요. 새 기능은 브라우저를 만드는 곳 둘 이상이 뜻을 보이고 시험까지 갖춰야 들어가요. 있던 것을 빼는 일은 드물어서 옛 페이지도 그대로 열려요. HTML5 는 W3C 가 2014년에 낸 판의 이름이고, 요즘은 새 웹 기능을 두루 부르는 말로도 써요. 표준에 적혔어도 아직 안 되는 브라우저가 있을 수 있으니 지원은 태그마다 따로 봐요.',
    tips: ['‘HTML5 를 지원하나요?’ 대신 ‘dialog 를 지원하나요?’ 처럼 쓰려는 것 하나를 두고 물어요.', '첫 줄은 <!doctype html> 이면 돼요. HTML 4 때의 긴 doctype 을 베껴 넣지 않아요.', 'HTML5 라고 적힌 강의도 바탕은 그대로 맞아요. dialog 나 popover 처럼 나중에 생긴 것만 더 익혀요.'],
    code: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <title>나의 여행 기록</title>
</head>
<body>
  <h1>나의 여행 기록</h1>
  <details>
    <summary>첫 줄에 번호가 있나요?</summary>
    <p>없어요. 새로 생긴 태그도 이 첫 줄 그대로 써요.</p>
  </details>
</body>
</html>`,
    view: `${G}<style>
.g .v { display: flex; gap: 6px; }
.g .v span { flex: 1; padding: 7px 0; border-radius: 6px; background: #d9dce3; color: #4a5060; font-size: 16px; }
.g .go { position: relative; margin: 14px 16px 0 0; padding: 12px; border-radius: 8px 0 0 8px; background: #3451c6; color: #fff; font-size: 20px; }
.g .go::after { content: ''; position: absolute; left: 100%; top: -8px; border: 34px solid transparent; border-width: 34px 0 34px 22px; border-left-color: #3451c6; }
</style>
<div class="g">
  <div class="v"><span>HTML 4</span><span>HTML5</span><span style="background: none; border: 2px dashed #b3400a; color: #b3400a; text-decoration: line-through">HTML6</span></div>
  <p class="go">HTML, 계속 고침</p>
</div>`,
    see: ['doctype', 'idea-html-history', 'idea-caniuse', 'css:idea-baseline', 'idea-old-tags', 'details'],
    kw: 'HTML5 다음 버전 HTML6 언제 나오나 최신 버전 몇 living standard 리빙 스탠더드 WHATWG 표준 문서 html 버전 확인 doctype 뜻',
    mdn: 'Glossary/HTML5',
  },
  {
    id: 'idea-caniuse', name: '브라우저 지원 확인', ko: '써도 되는지 알아보기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '새로 나온 태그나 속성은 아직 안 되는 브라우저가 있을 수 있어요. 쓰기 전에 MDN 문서의 지원 표나 caniuse 라는 사이트에서 어디서 되는지 봐요.',
    pro: '브라우저는 모르는 태그를 만나면 span 처럼 안의 글만 보여 주고, 모르는 속성은 없는 셈 쳐요. 오류로 멈추지는 않아요. 그래서 안 돼도 글을 읽는 데 문제가 없는 기능이라면 먼저 넣어도 괜찮아요. 안 되면 일을 못 하는 기능은 있는지 살펴보고 다른 길을 줘요. JS 로는 어느 태그에나 쓰는 속성이면 HTMLElement.prototype 에 있는지를 in 으로 물어요.',
    tips: ['표의 작은 글씨까지 읽어요. 일부만 된다고 적힌 칸은 하필 내가 쓰려는 것이 빠져 있기도 해요.', '아이폰의 브라우저는 이름이 달라도 대개 사파리와 같은 엔진이에요. 표에서 iOS 사파리 칸을 봐요.', '브라우저 이름을 읽어서 나누지 않아요. 그 기능이 있는지를 바로 물어야 오래가요.'],
    code: `<p>지금 이 브라우저에서는</p>
<ul>
  <li data-name="popover">popover 속성</li>
  <li data-name="inert">inert 속성</li>
  <li data-name="translate">translate 속성</li>
  <li data-name="teleport">teleport 속성 (지어낸 이름)</li>
</ul>
<script>
  for (const item of document.querySelectorAll('li')) {
    const ok = item.dataset.name in HTMLElement.prototype;
    item.className = ok ? 'ok' : 'no';
  }
</script>`,
    view: `${G}<style>
.g .tb { display: grid; grid-template-columns: 84px 1fr 1fr; gap: 5px; align-items: center; font-size: 16px; }
.g .tb b { padding: 3px 0; border-radius: 6px; font-size: 18px; line-height: 1.2; }
.g .yes { background: #cfe6d5; color: #24482f; }
.g .nop { background: #ffd2bd; color: #7a2c06; }
</style>
<div class="g"><div class="tb">
  <span></span><span>dialog</span><span>새 태그</span>
  <span>크롬</span><b class="yes">○</b><b class="yes">○</b>
  <span>사파리</span><b class="yes">○</b><b class="nop">✕</b>
  <span>파이어폭스</span><b class="yes">○</b><b class="nop">✕</b>
</div></div>`,
    css: `ul {
  padding: 0;
  list-style: none;
}
li {
  margin: 6px 0;
  padding: 6px 12px;
  border-radius: 8px;
}
.ok { background: #cfe6d5; }
.no { background: #ffd2bd; }
.ok::after { content: ': 돼요'; }
.no::after { content: ': 안 돼요'; }`,
    see: ['css:idea-baseline', 'css:at-supports', 'idea-progressive-enhancement', 'idea-living-standard', 'js:op-in', 'attr-popover'],
    kw: '캔아이유즈 can i use 브라우저 호환성 크로스 브라우징 지원 브라우저 확인 사파리에서 안 됨 크롬만 됨 feature detection 기능 감지',
    mdn: 'Glossary/Baseline/Compatibility',
  },
  {
    id: 'idea-mime', name: 'MIME 타입', ko: '파일의 종류 이름', cat: 'idea', lv: 3, kind: 'idea',
    easy: '서버는 파일을 보낼 때 text/html 이나 image/png 처럼 종류를 함께 알려 줘요. 브라우저는 파일 이름이 아니라 이것을 보고, 페이지로 그릴지 글로 보여 줄지 정해요.',
    pro: '큰 갈래/자세한 이름 꼴이고, 응답의 Content-Type 헤더에 담겨 와요. HTML 이 text/plain 으로 오면 태그가 글자 그대로 보여요. CSS 가 text/css 로 오지 않으면 doctype 이 있는 페이지는 그 CSS 를 안 써요. 모듈 script 도 JS 종류가 아니면 안 돌아요. HTML 에서는 source, link, script 의 type 과 input 의 accept 에 이 이름을 적어요. 받을 수 없는 종류의 source 는 받지 않고 넘어가요.',
    tips: ['자주 보는 것은 text/css, text/javascript, image/webp, image/svg+xml, video/mp4, application/json 이에요.', 'svg 만 안 보이면 서버가 image/svg+xml 로 보내는지 개발자 도구의 네트워크 창에서 봐요.', '파일 이름의 끝을 바꿔도 내용은 안 바뀌어요. png 를 webp 로 하려면 다시 저장해야 해요.'],
    code: `<button type="button" data-type="text/html">text/html 로</button>
<button type="button" data-type="text/plain">text/plain 으로</button>
<iframe title="받은 파일" width="260" height="120"></iframe>
<script>
  // 내용은 똑같고, 알려 주는 종류만 달라요
  const file = '<h1>제주</h1><p>비, 18도</p>';
  for (const button of document.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      const type = \`\${button.dataset.type}; charset=utf-8\`;
      const blob = new Blob([file], { type });
      document.querySelector('iframe').src = URL.createObjectURL(blob);
    });
  }
  document.querySelector('button').click();
</script>`,
    view: `${G}<style>
.g .win { height: 74px; padding: 8px 6px; border: 2px solid #9aa5e8; border-radius: 0 0 8px 8px; background: #fff; text-align: left; }
.g .tag { padding: 4px 0; border-radius: 8px 8px 0 0; background: #ffd65a; color: #1b1d22; }
.g .tag code { font-size: 15px; }
</style>
<div class="g" style="width: 236px">
  <p class="s" style="margin-bottom: 6px; font-size: 16px">같은 파일이라도</p>
  <div class="r" style="gap: 10px">
    <div class="f"><p class="tag"><code>text/html</code></p><div class="win"><p style="font-size: 23px; color: #1b1d22">제주</p><p style="font-size: 15px; font-weight: 400; color: #1b1d22">비</p></div></div>
    <div class="f"><p class="tag"><code>text/plain</code></p><div class="win"><code style="font-weight: 400; color: #1b1d22; font-size: 13px; line-height: 1.8; white-space: nowrap">&lt;h1&gt;제주&lt;/h1&gt;<br>&lt;p&gt;비&lt;/p&gt;</code></div></div>
  </div>
</div>`,
    css: `iframe {
  display: block;
  margin-top: 12px;
  border: 2px solid #9aa5e8;
  border-radius: 8px;
}`,
    see: ['js:header-content-type', 'attr-type', 'attr-accept', 'source', 'js:msg-mime-module', 'why-css-not-linked'],
    kw: '마임 타입 mime type 미디어 타입 media type content-type image/png text/html 파일 형식 octet-stream 열지 않고 다운로드됨 nosniff 확장자',
    mdn: 'Web/HTTP/Guides/MIME_types',
  },
  {
    id: 'idea-favicon-set', name: '파비콘 한 벌', ko: '탭 아이콘 한 벌', cat: 'idea', lv: 2, kind: 'idea',
    easy: '같은 그림이 탭, 홈 화면, 검색 결과에 저마다 다른 크기로 쓰여요. svg 하나, 작은 png 하나, 아이폰 홈 화면에 쓸 180픽셀 png 하나면 넉넉해요.',
    pro: 'svg 는 어느 크기에서나 또렷해서 탭에 좋아요. 사파리는 26 부터 써요. 옛 브라우저와 구글 검색 결과는 svg 를 쓰지 않으니, 48픽셀보다 큰 png 나 ico 도 함께 적어요. rel="apple-touch-icon" 은 아이폰 홈 화면에 쓰여요. 안드로이드에 앱처럼 놓이게 하려면 매니페스트에 192 와 512픽셀 png 를 적어요. 아무것도 적지 않으면 브라우저는 맨 위 폴더의 favicon.ico 를 찾아봐요.',
    tips: ['16픽셀로 줄여도 알아볼 수 있는지 봐요. 이름을 다 적기보다 첫 글자 하나나 단순한 모양이 나아요.', '크기마다 스무 개씩 만들어 주는 도구가 많지만 다 적을 필요는 없어요. 위의 셋부터 넣어요.', '아이폰에 쓸 그림은 바탕까지 꽉 칠해요. 투명한 곳은 까맣게 나와요.'],
    code: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <title>나의 여행 기록</title>
  <link rel="icon" href="/icon.svg" type="image/svg+xml">
  <link rel="icon" href="/icon-96.png" type="image/png" sizes="96x96">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
</head>
<body>
  <h1>나의 여행 기록</h1>
  <p>그림은 화면이 아니라 탭과 홈 화면에 나와요.</p>
</body>
</html>`,
    view: `<a href="/icon.svg" hidden></a><a href="/icon-96.png" hidden></a><a href="/apple-touch-icon.png" hidden></a><a href="/site.webmanifest" hidden></a>${G}<style>
.g .ic { display: block; background: url("${PIC}") 60% center / auto 100%; }
.g .tab { display: flex; align-items: center; gap: 8px; width: 128px; padding: 9px 10px; border-radius: 10px 10px 0 0; background: #fff; box-shadow: 0 0 0 2px #9aa5e8; font-size: 15px; white-space: nowrap; }
</style>
<div class="g r" style="gap: 20px; align-items: flex-end">
  <div><div class="tab"><i class="ic" style="width: 20px; height: 20px; border-radius: 4px"></i>여행 기록</div>
    <p class="s" style="margin-top: 12px; font-size: 16px">탭</p></div>
  <div><i class="ic" style="width: 76px; height: 76px; border-radius: 18px"></i>
    <p class="s" style="margin-top: 8px; font-size: 16px">홈 화면</p></div>
</div>`,
    see: ['link-icon', 'link-apple-touch-icon', 'why-favicon', 'idea-manifest', 'link-manifest', 'make-svg-logo'],
    kw: '파비콘 만들기 favicon 크기 사이즈 몇 픽셀 ico png svg 탭 아이콘 홈 화면 아이콘 애플 터치 아이콘 192 512 기본 세트',
    mdn: 'Glossary/Favicon',
  },
  {
    id: 'idea-social-preview', name: '링크 미리보기', ko: '메신저에 뜨는 카드', cat: 'idea', lv: 2, kind: 'idea',
    easy: '메신저에 주소를 붙이면 제목과 그림이 담긴 카드가 떠요. 메신저가 내 페이지의 head 를 읽어 만드는 거라, og: 로 시작하는 meta 를 적으면 내가 정할 수 있어요.',
    pro: '주소를 붙이는 순간 메신저의 서버가 그 페이지를 받아 og:title, og:description, og:image 를 읽어요. 없으면 title 과 본문에서 짐작하거나 카드를 안 띄워요. 그림은 가로 1200, 세로 630픽셀로 많이 만들고, https 부터 다 적은 주소를 써요. 메신저는 대개 JS 를 돌리지 않아서, 서버가 보내는 HTML 에 처음부터 있어야 해요. 로그인해야 보이는 페이지와 내 컴퓨터의 localhost 는 메신저가 들어올 수 없어요.',
    tips: ['긴 제목은 잘려요. 중요한 말을 앞에 두고, 그림 속 글자는 크게 몇 낱말만 넣어요.', '나에게 보내는 대화방에 먼저 붙여 봐요. 한번 읽은 것은 기억해 두니 퍼뜨리기 전에 확인해요.', '페이지마다 다른 제목과 그림을 넣어요. 다 같으면 어느 글의 링크인지 알 수 없어요.'],
    code: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <title>제주 여행 | 나의 여행 기록</title>
  <meta property="og:title" content="비 오는 제주에서 사흘">
  <meta property="og:description" content="숲길과 바다, 우산 하나">
  <meta property="og:image" content="https://example.com/jeju.png">
</head>
<body>
  <p>메신저는 위의 글을 읽어서 이런 카드를 그려요.</p>
  <div class="card"><b></b><p></p></div>
  <script>
    const read = (name) =>
      document.querySelector(\`[property="og:\${name}"]\`).content;
    document.querySelector('.card b').textContent = read('title');
    document.querySelector('.card p').textContent = read('description');
  </script>
</body>
</html>`,
    view: `${G}<style>
.g .chat { padding: 10px; border-radius: 12px; background: #b9cbe0; }
.g .msg { overflow: hidden; width: 172px; margin-left: auto; border-radius: 10px; background: #fff; text-align: left; }
.g .msg div { height: 58px; background: url("${PIC}") center / cover; }
.g .msg p { padding: 5px 9px 0; font-size: 16px; color: #1b1d22; }
.g .msg p + p { padding: 0 9px 6px; font-size: 13px; font-weight: 400; color: #5b6472; }
</style>
<div class="g"><div class="chat"><div class="msg"><div></div><p>비 오는 제주</p><p>example.com</p></div></div></div>`,
    css: `.card {
  overflow: hidden;
  width: 260px;
  border-radius: 12px;
  background: #eef0ff;
}
.card::before {
  content: '';
  display: block;
  height: 130px;
  background: url(mountain.svg) center / cover;
}
.card b {
  display: block;
  padding: 10px 12px 0;
}
.card p {
  margin: 0;
  padding: 2px 12px 12px;
  color: #555;
}`,
    see: ['meta-og', 'meta-og-image', 'meta-og-title', 'why-og-old', 'title', 'idea-page-title'],
    kw: '카톡 링크 미리보기 카카오톡 썸네일 공유 카드 오픈 그래프 open graph og 태그 이미지 안 뜸 섬네일 디스코드 슬랙 SNS 공유 임베드',
  },
  {
    id: 'idea-sitemap', name: 'sitemap.xml', ko: '사이트의 주소 목록', cat: 'idea', lv: 2, kind: 'idea',
    easy: '사이트에 있는 페이지의 주소를 모아 적은 파일이에요. 검색 엔진에 이런 페이지가 있다고 알려 줘서, 링크만 따라가서는 찾기 어려운 페이지도 찾게 해요.',
    pro: 'urlset 안에 페이지마다 url 을 두고, 그 안의 loc 에 https 부터 다 적은 주소를 적어요. lastmod 에는 내용이 정말 바뀐 날만 적어요. 파일 하나에 5만 개, 압축을 풀어서 50MB 까지 담아요. 맨 위 폴더에 두고, robots.txt 에 Sitemap: 줄로 알리거나 검색 회사의 사이트 관리 화면에 넣어요. 적었다고 꼭 검색에 나오는 것은 아니에요. 페이지가 몇 안 되고 서로 링크로 이어져 있으면 없어도 돼요.',
    tips: ['지금 열리는 대표 주소만 적어요. noindex 를 단 페이지나 옮겨진 옛 주소는 빼요.', '손으로 적으면 금세 낡아요. 사이트를 만드는 도구가 저절로 만들어 주는지 먼저 봐요.', '주소에 & 가 있으면 &amp; 로 적어요. XML 은 이것 하나만 틀려도 파일을 다 못 읽어요.'],
    code: `<nav>
  <a href="https://example.com/">첫 페이지</a>
  <a href="https://example.com/trips/jeju">제주 여행</a>
  <a href="https://example.com/trips/busan">부산 여행</a>
</nav>
<p>이 링크들로 만든 sitemap.xml</p>
<pre></pre>
<script>
  const links = [...document.querySelectorAll('nav a')];
  const urls = links.map((a) => {
    const url = a.href.replaceAll('&', '&amp;');
    return \`  <url><loc>\${url}</loc></url>\`;
  });
  document.querySelector('pre').textContent = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
  ].join('\\n');
</script>`,
    view: `<a href="https://example.com/" hidden></a><a href="https://example.com/trips/jeju" hidden></a><a href="https://example.com/trips/busan" hidden></a>${G}<style>
.g .paper { overflow: hidden; width: 146px; border: 2px solid #9aa5e8; border-radius: 8px; background: #fff; text-align: left; }
.g .paper p { padding: 3px 10px; font: 600 15px/1.5 ui-monospace, Menlo, monospace; }
.g .paper p:first-child { background: #ffd65a; color: #1b1d22; }
</style>
<div class="g r" style="gap: 6px">
  <div class="paper"><p>sitemap.xml</p><p>/</p><p>/trips/jeju</p><p>/trips/busan</p></div>
  <p class="a">→</p>
  <div><svg viewBox="0 0 40 40" width="44" height="44"><circle cx="17" cy="17" r="12" fill="#fff" stroke="#3451c6" stroke-width="4"/><path d="M26 26l10 10" stroke="#3451c6" stroke-width="5" stroke-linecap="round"/></svg><p>검색</p></div>
</div>`,
    css: `nav {
  display: flex;
  gap: 12px;
}
pre {
  overflow: auto;
  padding: 10px 12px;
  border-radius: 8px;
  background: #dbe1ff;
}`,
    see: ['idea-robots-txt', 'idea-seo', 'link-canonical', 'meta-robots', 'idea-hosting', 'idea-url-parts'],
    kw: '사이트맵 만들기 xml 구글 서치 콘솔 네이버 서치어드바이저 제출 검색 등록 색인 크롤링 urlset loc lastmod 검색에 안 나옴',
  },
  {
    id: 'idea-robots-txt', name: 'robots.txt', ko: '검색 로봇에게 부탁하기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '검색 로봇 같은 프로그램에게 어느 폴더에는 들어오지 말아 달라고 적어 두는 글 파일이에요. 부탁일 뿐이라, 남이 보면 안 되는 것을 숨기는 데는 쓰지 않아요.',
    pro: '사이트의 맨 위, 곧 /robots.txt 에만 둬요. User-agent 에 어느 로봇인지, Disallow 에 오지 말 경로를, Allow 에 그 안에서 열어 둘 경로를 적어요. 둘이 겹치면 더 길게 맞는 쪽이 이겨요. 들어오지 않을 뿐이라, 다른 사이트가 링크하면 주소가 검색에 나오기도 해요. 검색에서 빼려면 막지 말고 그 페이지에 noindex 를 적어요. trip.example.com 처럼 하위 도메인이 있으면 거기에도 따로 둬요.',
    tips: ['‘Disallow: /’ 한 줄이면 사이트 전체에 못 들어와요. 시험용 파일을 그대로 올리지 않았는지 봐요.', '숨기고 싶은 주소를 여기에 적으면 오히려 알려 주는 셈이에요. 누구나 열어 볼 수 있는 파일이에요.', 'CSS 와 JS 폴더는 막지 않아요. 로봇도 페이지를 그려 봐야 무슨 내용인지 알아요.'],
    code: `<pre>User-agent: *
Disallow: /admin/
Disallow: /draft/</pre>
<label>주소 <input value="/admin/login.html"></label>
<p id="out">들어오지 말아 주세요.</p>
<script>
  const path = document.querySelector('input');
  path.addEventListener('input', () => {
    const rules = document.querySelector('pre').textContent;
    const closed = rules.match(/(?<=Disallow: ).+/g) ?? [];
    const no = closed.some((start) => path.value.startsWith(start));
    document.querySelector('#out').textContent =
      no ? '들어오지 말아 주세요.' : '들어와도 돼요.';
  });
</script>`,
    view: `${G}<style>
.g .gate { display: flex; justify-content: space-between; gap: 10px; padding: 9px 12px; border-radius: 8px; }
</style>
<div class="g r" style="gap: 14px">
  <div>${ROBOT.replace('width="40" height="40"', 'width="62" height="62"')}<p>로봇</p></div>
  <div class="f" style="display: grid; gap: 10px">
    <p class="gate" style="background: #cfe6d5; color: #24482f"><code>/trips/</code>○</p>
    <p class="gate" style="background: #ffd2bd; color: #7a2c06"><code>/admin/</code>✕</p>
  </div>
</div>`,
    css: `pre {
  padding: 10px 12px;
  border-radius: 8px;
  background: #dbe1ff;
}
input {
  padding: 6px 8px;
  font: inherit;
}
#out {
  padding: 8px 12px;
  border-radius: 8px;
  background: #ffd65a;
}`,
    see: ['meta-robots', 'idea-sitemap', 'idea-seo', 'idea-hosting', 'attr-rel', 'js:http-403'],
    kw: '로봇 txt 로봇츠 크롤러 막기 검색 막기 구글봇 GPTBot AI 수집 막기 disallow allow user-agent 사이트 긁어 가기 검색 제외',
    mdn: 'Glossary/Robots.txt',
  },
  {
    id: 'idea-email-html', name: '메일용 HTML', ko: '메일을 표로 짜는 까닭', cat: 'idea', lv: 3, kind: 'idea',
    easy: '메일은 브라우저가 아니라 메일 앱이 그려요. 앱마다 알아듣는 CSS 가 달라요. 그래서 flex 나 grid 대신 어디서나 되는 표로 자리를 잡고, 꾸밈은 태그마다 style 에 적어요.',
    pro: 'script 는 거의 모든 메일 앱이, 밖에 둔 CSS 파일은 지메일 같은 많은 앱이 지우고, head 의 style 태그까지 지우는 앱도 있어요. 그래서 꾸밈을 태그의 style 속성에 하나하나 적어요. 너비는 600픽셀 안팎으로 잡아요. 그림은 처음에 가려 두는 앱이 많으니, 그림 없이도 읽히게 글과 alt 를 적고 주소는 https 부터 다 적어요. 자리 잡기에 쓴 표에는 role="presentation" 을 적어요. 그래야 화면 낭독기가 표로 읽지 않아요.',
    tips: ['꾸민 편지와 글자뿐인 편지를 함께 보내요. 꾸밈을 끄고 읽는 사람과 앱이 있어요.', '보내기 전에 휴대폰의 메일 앱과 웹 메일, 컴퓨터의 메일 프로그램에서 하나씩 받아 봐요.', '폼은 넣지 않아요. 막는 앱이 많으니, 답을 받으려면 페이지로 가는 링크를 단추처럼 꾸며 넣어요.'],
    code: `<table role="presentation" width="100%" cellpadding="16">
  <tr>
    <td align="center" style="background: #dbe1ff">
      <table role="presentation" width="280" cellpadding="12"
        style="background: #ffffff">
        <tr>
          <td style="font-size: 20px; color: #3451c6">내일은 제주예요</td>
        </tr>
        <tr>
          <td style="font-size: 16px">비가 와요. 우산을 챙겨요.</td>
        </tr>
      </table>
    </td>
  </tr>
</table>`,
    view: `${G}<style>
.g .mail { width: 104px; height: 92px; padding: 7px; border: 2px solid #9aa5e8; border-radius: 8px; background: #fff; }
.g .mail i { display: block; border-radius: 4px; background: #c3cffb; }
.g .mail i.k { background: #ffd65a; }
</style>
<div class="g r" style="align-items: flex-start; gap: 16px">
  <div><p class="n" style="margin-bottom: 5px">flex 로</p><div class="mail"><i style="width: 40px; height: 22px"></i><i class="k" style="width: 24px; height: 22px; margin-top: 4px"></i><i style="width: 58px; height: 16px; margin-top: 4px"></i></div></div>
  <div><p class="o" style="margin-bottom: 5px">표로</p><div class="mail"><i style="height: 20px"></i><div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 6px"><i class="k" style="height: 46px"></i><i style="height: 46px"></i></div></div></div>
</div>`,
    see: ['make-email-letter', 'attr-style', 'table', 'role-none', 'old-table-layout', 'idea-special-links'],
    kw: '이메일 HTML 뉴스레터 만들기 메일 템플릿 아웃룩 깨짐 지메일 스타일 안 먹힘 인라인 스타일 테이블 레이아웃 메일 디자인 이미지 안 보임',
  },
  {
    id: 'idea-rtl', name: 'RTL', ko: '오른쪽에서 쓰는 글', cat: 'idea', lv: 3, kind: 'idea',
    easy: '아랍어와 히브리어는 오른쪽에서 왼쪽으로 써요. html 에 dir="rtl" 을 적으면 글뿐 아니라 메뉴와 칸의 차례까지 거울처럼 뒤집혀요.',
    pro: 'lang 은 어느 말인지, dir 은 어느 쪽에서 쓰는지를 알려 주니 둘 다 적어요. 표의 칸, flex 와 grid 의 차례, 목록의 점은 저절로 뒤집혀요. margin-left 처럼 왼쪽이라고 못 박은 CSS 는 그대로 남으니 margin-inline-start 같은 논리 속성으로 적어요. 앞뒤를 가리키는 화살표는 손으로 뒤집어요. 재생 단추, 로고, 전화번호와 시각 같은 숫자는 뒤집지 않아요.',
    tips: ['아랍어를 몰라도 돼요. html 에 dir="rtl" 만 적어 보면 뒤집히지 않은 곳이 바로 보여요.', '아랍어는 글자가 서로 이어져요. letter-spacing 으로 벌리면 사파리에서는 글자가 끊겨 보여요.', '글 속의 영어 이름이나 번호 때문에 마침표가 엉뚱한 쪽으로 가면 그 부분만 bdi 로 감싸요.'],
    code: `<article lang="ko" dir="ltr">
  <h3>오늘의 날씨</h3>
  <p><img src="weather.svg" alt="" width="60" height="45"> 맑음</p>
  <button type="button">다음</button>
</article>
<article lang="ar" dir="rtl">
  <h3>طقس اليوم</h3>
  <p><img src="weather.svg" alt="" width="60" height="45"> مشمس</p>
  <button type="button">التالي</button>
</article>`,
    view: `${G}<style>
.g .pg { display: grid; grid-template-columns: auto 1fr; gap: 7px; width: 106px; padding: 9px; border-radius: 8px; background: #dbe1ff; text-align: start; }
.g .pg p { grid-column: 1 / -1; }
.g .pg i { height: 7px; border-radius: 4px; background: #7d8ddb; }
.g .pg b { justify-self: end; grid-column: 1 / -1; padding: 1px 10px; border-radius: 6px; background: #3451c6; color: #fff; font-size: 14px; }
</style>
<div class="g r" style="align-items: stretch; gap: 12px">
  <div class="pg" dir="ltr"><p style="font-size: 16px">오늘 날씨</p><img src="weather.svg" alt="" width="40" height="30"><div style="display: grid; gap: 5px; align-content: center"><i></i><i style="width: 60%"></i></div><b>다음</b></div>
  <div class="pg" dir="rtl" style="background: #ffe9a8"><p style="font-size: 16px">طقس اليوم</p><img src="weather.svg" alt="" width="40" height="30"><div style="display: grid; gap: 5px; align-content: center"><i></i><i style="width: 60%"></i></div><b>التالي</b></div>
</div>`,
    css: `article {
  width: 220px;
  margin-bottom: 12px;
  padding: 10px 14px;
  border-inline-start: 6px solid #3451c6;
  background: #eef0ff;
}
h3, p { margin: 0 0 8px; }
p {
  display: flex;
  align-items: center;
  gap: 8px;
}`,
    see: ['dir-rtl', 'attr-dir', 'bdi', 'css:idea-logical', 'idea-i18n', 'idea-language-tag'],
    kw: '알티엘 right to left 아랍어 히브리어 오른쪽부터 읽는 언어 좌우 반전 거울 레이아웃 뒤집기 방향 direction 아랍권 LTR bidi',
    mdn: 'Glossary/RTL',
  },
  {
    id: 'idea-captions', name: '영상 자막', ko: '자막 넣기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '소리를 못 듣거나 소리를 끄고 보는 사람을 위해 영상에 자막을 붙여요. 시간과 글을 적은 .vtt 파일을 만들고, video 안에 track 으로 이어요.',
    pro: '.vtt 파일은 첫 줄에 WEBVTT 라고 적고, 빈 줄을 두고, 언제부터 언제까지인지와 그때 보일 글을 적어요. 말만이 아니라 (파도 소리) 처럼 뜻이 있는 소리도 적어요. 말하는 사람이 화면에 없으면 이름도 적어요. 소리가 있는 녹화 영상에 자막을 다는 것은 접근성 기준(WCAG)에서 맨 먼저 지킬 A 단계예요. 영상에 글자를 박아 넣으면 끄거나 키울 수 없고, 찾기와 번역도 안 돼요.',
    tips: ['저절로 만들어 준 자막은 이름과 숫자를 자주 틀려요. 그대로 쓰지 말고 들으면서 고쳐요.', '한 번에 두 줄까지만, 다 읽을 만큼 오래 띄워요. 길면 나눠서 이어 보여 줘요.', '자막이 안 뜨면 시간의 점을 봐요. SRT 파일처럼 00:02,000 으로 적으면 그 줄은 버려져요.'],
    code: `<video src="jeju.mp4" width="320" height="200" controls crossorigin>
  <track src="jeju-ko.vtt" kind="captions" srclang="ko"
    label="한국어" default>
</video>
<p>jeju-ko.vtt 의 앞부분</p>
<pre>WEBVTT

00:00.000 --> 00:02.000
(파도 소리)

00:02.000 --> 00:04.000
제주 바다 위로 해가 떠요.</pre>`,
    view: `<a href="jeju.mp4" hidden></a><a href="jeju-ko.vtt" hidden></a>${G}<div class="g" style="position: relative; overflow: hidden; height: 136px; border-radius: 10px; background: url(&quot;${PIC}&quot;) center / cover">
  <p style="position: absolute; left: 50%; bottom: 36px; transform: translateX(-50%); padding: 3px 12px; border-radius: 4px; background: rgb(0 0 0 / 0.8); color: #fff; font-size: 19px; white-space: nowrap">(파도 소리)</p>
  <div style="position: absolute; left: 0; right: 0; bottom: 0; display: flex; align-items: center; gap: 10px; height: 28px; padding: 0 10px; background: #1b1d22; color: #fff">
    <svg width="12" height="14" viewBox="0 0 12 14"><path d="M1 1l10 6-10 6z" fill="#fff"/></svg><i style="flex: 1; height: 4px; border-radius: 2px; background: linear-gradient(90deg, #ffd65a 35%, #6b7180 0)"></i><b style="padding: 0 5px; border: 2px solid #ffd65a; border-radius: 4px; font-size: 12px; line-height: 1.4; color: #ffd65a">자막</b>
  </div>
</div>`,
    css: `video {
  max-width: 100%;
  height: auto;
}
pre {
  padding: 10px 12px;
  border-radius: 8px;
  background: #dbe1ff;
}`,
    see: ['track', 'video', 'attr-kind', 'attr-srclang', 'css:cue', 'idea-wcag'],
    kw: '자막 파일 만들기 vtt 웹브이티티 srt 변환 캡션 청각 장애 소리 끄고 보기 동영상 자막 안 나옴 폐쇄 자막 subtitles captions 차이',
    mdn: 'Web/Media/Guides/Audio_and_video_delivery/Adding_captions_and_subtitles_to_HTML5_video',
  },
  {
    id: 'idea-color-contrast', name: '글자 대비', ko: '잘 읽히는 글자색', cat: 'idea', lv: 2, kind: 'idea',
    easy: '연한 회색 글자는 멋져 보여도 햇빛 아래나 눈이 침침할 때 안 읽혀요. 글자와 바탕의 밝기 차이를 재서, 보통 글은 4.5 대 1 이상으로 맞춰요.',
    pro: '큰 글은 3 대 1 이면 돼요. 큰 글은 24픽셀부터이고, 굵은 글이면 18.66픽셀부터예요. 로고와 꺼 둔 단추는 빼고 봐요. 자주 놓치는 것은 placeholder, 작은 안내 글, 사진 위의 글이에요. 사진은 자리마다 밝기가 달라서, 글 뒤에 어두운 막을 깔아야 고르게 읽혀요. 문장 속 링크를 색만으로 구별하려면 둘레의 글과도 3 대 1 이 나야 해요. 밑줄을 그대로 두면 그 걱정이 없어요.',
    tips: ['개발자 도구의 요소 고르기 화살표를 글 위에 올리면 대비 값이 같이 떠요. 손으로 셈하지 않아도 돼요.', '어두운 화면을 따로 만들었으면 거기서도 다시 재요. 바탕이 바뀌면 값도 바뀌어요.', '노란 단추에 흰 글자는 1.4 대 1 뿐이에요. 밝은 색 단추에는 어두운 글자를 써요.'],
    code: `<label>글자색 <input type="color" value="#9099ad"></label>
<p id="text">오늘은 비가 와요.</p>
<p>흰 바탕과 <b id="ratio"></b> 대 1</p>
<script>
  const picker = document.querySelector('input');
  const light = (from) => {
    const c = parseInt(picker.value.slice(from, from + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const show = () => {
    const sum = 0.2126 * light(1) + 0.7152 * light(3) + 0.0722 * light(5);
    const ratio = Math.floor((1.05 / (sum + 0.05)) * 100) / 100;
    document.querySelector('#text').style.color = picker.value;
    document.querySelector('#ratio').textContent = ratio;
  };
  picker.addEventListener('input', show);
  show();
</script>`,
    view: `${G}<style>
.g .bt { display: grid; grid-template-columns: 128px auto; gap: 10px 14px; align-items: center; justify-content: center; }
.g .bt p { padding: 10px 0; border-radius: 10px; background: #ffd65a; font-size: 20px; line-height: 1.3; }
.g .bt b { font-size: 21px; text-align: left; }
</style>
<div class="g"><div class="bt">
  <p style="color: #fff">예약하기</p><b class="n">1.4 ✕</b>
  <p style="color: #1b1d22">예약하기</p><b class="o">12 ○</b>
</div></div>`,
    css: `#text {
  padding: 12px 16px;
  border: 1px solid #9aa5e8;
  background: #fff;
  font-size: 20px;
}`,
    see: ['css:idea-contrast', 'idea-wcag', 'css:color', 'input-color', 'css:placeholder', 'idea-a11y'],
    kw: '명암비 대비비 색 대비 검사 글자 안 보임 회색 글씨 흐림 4.5:1 접근성 색 컬러 콘트라스트 contrast ratio 저시력 노안 배경색',
    mdn: 'Web/Accessibility/Guides/Understanding_WCAG/Perceivable/Color_contrast',
  },
  {
    id: 'idea-touch-target', name: '누르는 크기', ko: '손가락으로 누를 크기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '손가락 끝은 마우스 화살표보다 훨씬 커요. 단추와 링크가 작거나 붙어 있으면 옆의 것이 눌려요. 누르는 자리는 44픽셀쯤으로 넉넉하게 잡고 사이도 띄워요.',
    pro: '접근성 기준(WCAG 2.2)은 AA 에서 가로세로 24픽셀, AAA 에서 44픽셀을 말해요. 24픽셀보다 작아도 가운데에 그린 지름 24픽셀 동그라미가 옆의 것과 겹치지 않으면 돼요. 문장 속 링크는 빼고 봐요. 그림은 작게 두고 누르는 자리만 넓히려면 padding 을 줘요. 체크 상자는 글까지 label 로 감싸면 글을 눌러도 켜져서, CSS 없이도 자리가 넓어져요.',
    tips: ['지우기처럼 되돌릴 수 없는 단추는 자주 누르는 단추에서 멀리 떼어 둬요.', '닫기 단추, 쪽 번호, 달력의 날짜가 자주 작아요. 이 셋부터 재 봐요.', '진짜 휴대폰을 한 손에 들고 엄지로만 눌러 봐요. 컴퓨터의 휴대폰 화면 흉내로는 알 수 없어요.'],
    code: `<p>글자를 눌러 보세요. 어느 쪽이 켜지나요?</p>
<p><input type="checkbox" aria-label="우산"> 우산</p>
<p><label><input type="checkbox"> 우산 (label 로 감쌈)</label></p>
<p>쪽 번호를 엄지로 눌러 보세요.</p>
<p class="tight"><button>1</button><button>2</button><button>3</button></p>
<p class="wide"><button>1</button><button>2</button><button>3</button></p>`,
    view: `${G}<style>
.g .row { position: relative; display: flex; justify-content: center; }
.g .row b { display: grid; place-content: center; background: #3451c6; color: #fff; }
.g .row i { position: absolute; border-radius: 50%; border: 3px solid #b3400a; background: rgb(255 150 100 / 0.45); width: 46px; height: 46px; }
</style>
<div class="g" style="display: grid; gap: 18px">
  <div class="row" style="gap: 3px; padding: 12px 0">${['1', '2', '3', '4'].map((n) => `<b style="width: 22px; height: 22px; border-radius: 4px; font-size: 13px">${n}</b>`).join('')}<i style="left: 89px; top: 0"></i></div>
  <div class="row" style="gap: 12px">${['1', '2', '3'].map((n) => `<b style="width: 52px; height: 52px; border-radius: 10px; font-size: 20px">${n}</b>`).join('')}<i style="left: 89px; top: 3px; border-color: #3f6a4b; background: rgb(170 225 185 / 0.45)"></i></div>
</div>`,
    css: `label {
  display: inline-block;
  padding: 10px 14px;
  border-radius: 8px;
  background: #dbe1ff;
}
.tight button {
  width: 20px;
  height: 20px;
  padding: 0;
}
.wide {
  display: flex;
  gap: 8px;
}
.wide button {
  width: 44px;
  height: 44px;
  font-size: 18px;
}`,
    see: ['css:idea-hover-touch', 'label', 'button', 'idea-wcag', 'css:padding', 'css:mq-any-hover'],
    kw: '터치 영역 터치 타겟 버튼 크기 몇 픽셀 48px 44px 24px 모바일 버튼 작음 잘못 눌림 엄지 탭 영역 넓히기 클릭 영역',
  },
  {
    id: 'idea-wcag', name: 'WCAG', ko: '웹 접근성 기준', cat: 'idea', lv: 3, kind: 'idea',
    easy: '누구나 쓸 수 있는 페이지인지 따져 보는 국제 기준이에요. 가장 바탕이 A, 보통 목표로 삼는 것이 AA, 더 높은 것이 AAA 예요. AA 라고 말하려면 A 도 다 지켜야 해요.',
    pro: 'W3C 가 내는 Web Content Accessibility Guidelines 의 줄임말이에요. 2023년에 나온 2.2 에는 확인할 항목이 86개 있고, A 가 31개, AA 가 24개, AAA 가 31개예요. 항목은 네 원칙 아래에 모여 있어요. 알아볼 수 있게, 다룰 수 있게, 이해할 수 있게, 튼튼하게예요. AAA 는 다 지킬 수 없는 내용도 있어서 사이트 전체의 목표로는 권하지 않아요. 우리나라에도 이것과 결이 같은 국가 표준 지침이 있어요.',
    tips: ['자동 검사 도구는 일부만 찾아요. 키보드로 써 보고 낭독기로 들어 보는 일을 꼭 함께 해요.', '번호로 찾으면 빨라요. 1.4.3 은 글자 대비, 2.1.1 은 키보드, 2.4.7 은 보이는 초점이에요.', '다 만들고 나서 고치기는 어려워요. 태그를 고르고 폼을 짤 때부터 맞춰요.'],
    code: `<h2>네 가지 원칙</h2>
<dl>
  <dt>알아볼 수 있게</dt>
  <dd>그림에 alt, 영상에 자막이 있어요.</dd>
  <dt>다룰 수 있게</dt>
  <dd>마우스 없이도 끝까지 할 수 있어요.</dd>
  <dt>이해할 수 있게</dt>
  <dd>틀린 칸과 고칠 방법을 글로 알려요.</dd>
  <dt>튼튼하게</dt>
  <dd>맞는 태그를 써서 낭독기도 알아들어요.</dd>
</dl>`,
    view: `${G}<style>
.g .st { display: flex; align-items: flex-end; gap: 6px; }
.g .st div { flex: 1; display: grid; align-content: center; border-radius: 8px 8px 0 0; background: #c3cffb; font-size: 16px; }
.g .st b { font-size: 26px; line-height: 1.2; }
</style>
<div class="g"><div class="st">
  <div style="height: 62px"><b>A</b>바탕</div>
  <div class="y" style="height: 94px; background: #ffd65a"><b>AA</b>보통 목표</div>
  <div style="height: 128px"><b>AAA</b>더 높게</div>
</div></div>`,
    css: `dl {
  display: grid;
  gap: 6px;
}
dt {
  padding: 6px 12px;
  border-radius: 8px;
  background: #dbe1ff;
  font-weight: 700;
}
dd { margin: 0 0 8px 12px; }`,
    see: ['idea-a11y', 'idea-color-contrast', 'idea-keyboard-only', 'idea-touch-target', 'idea-captions', 'idea-screen-reader'],
    kw: '더블유캐그 웹 접근성 지침 A AA AAA 차이 등급 웹 접근성 인증 KWCAG 한국형 접근성 법 장애인차별금지법 체크리스트 2.2 2.1',
    mdn: 'Web/Accessibility/Guides/Understanding_WCAG',
  },
  {
    id: 'idea-screen-reader', name: '화면 낭독기', ko: '화면 낭독기 켜 보기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '화면 낭독기는 화면의 글과 태그의 뜻을 소리로 읽어 주는 프로그램이에요. 윈도우와 맥, 휴대폰에 이미 들어 있으니 내 페이지에서 한번 켜고 들어 봐요.',
    pro: '윈도우의 내레이터는 Ctrl+Win+Enter, 맥의 VoiceOver 는 Cmd+F5 로 켜고 꺼요. 안드로이드의 톡백은 설정의 접근성에, 아이폰의 VoiceOver 는 설정의 손쉬운 사용에 있어요. 낭독기는 글과 함께 ‘제목 2’, ‘링크’, ‘단추’ 처럼 태그의 뜻을 말해요. 쓰는 사람은 처음부터 다 듣지 않고 제목에서 제목으로, 링크에서 링크로 건너뛰어요. 그래서 제목 태그와 링크 글이 길잡이가 돼요.',
    tips: ['휴대폰에서 켜면 누르는 법이 바뀌어요. 한 번은 읽기, 두 번은 누르기예요. 끄는 법부터 알아 둬요.', '눈을 감고 예약 하나를 끝까지 해 봐요. 막히는 곳이 고칠 곳이에요.', '낭독기마다 말투가 조금씩 달라요. 말을 똑같이 맞추려 하지 말고 뜻이 통하는지만 봐요.'],
    code: `<main>
  <h2>제주 여행</h2>
  <img src="weather.svg" alt="맑다가 흐림" width="60" height="45">
  <a href="#map">길 찾기</a>
  <button type="button">예약하기</button>
</main>
<p>낭독기는 이렇게 읽어요. (흉내)</p>
<ol></ol>
<script>
  const kinds = { H2: '제목 2', IMG: '그림', A: '링크', BUTTON: '단추' };
  for (const el of document.querySelectorAll('main > *')) {
    const item = document.createElement('li');
    item.textContent = \`\${el.alt ?? el.textContent}, \${kinds[el.tagName]}\`;
    document.querySelector('ol').append(item);
  }
</script>`,
    view: `<a href="#map" hidden></a>${G}<style>
.g .hear { display: grid; grid-template-columns: 78px 1fr; gap: 9px 14px; align-items: center; }
.g .hear .say { text-align: left; font-size: 16px; white-space: nowrap; }
</style>
<div class="g" style="width: 236px"><div class="hear">
  <b style="font-size: 20px">제주</b><span class="say">제주, 제목 2</span>
  <img src="weather.svg" alt="" width="52" height="39" style="margin: 0 auto"><span class="say">맑음, 그림</span>
  <b class="u" style="padding: 5px 0; border-radius: 7px; font-size: 15px">예약</b><span class="say">예약, 단추</span>
</div></div>`,
    css: `ol {
  display: grid;
  gap: 6px;
  padding: 0;
  list-style: none;
}
li {
  width: fit-content;
  padding: 4px 12px;
  border-radius: 12px;
  background: #16205e;
  color: #fff;
}`,
    see: ['idea-accessible-name', 'idea-a11y', 'idea-heading-structure', 'attr-alt', 'idea-keyboard-only', 'js:speech-synthesis'],
    kw: '스크린 리더 screen reader 보이스오버 voiceover 톡백 talkback 내레이터 narrator NVDA JAWS 센스리더 시각 장애 켜는 법 끄는 법 읽어 주는 프로그램',
    mdn: 'Glossary/Screen_reader',
  },
  {
    id: 'idea-keyboard-only', name: '키보드로만 쓰기', ko: '마우스 없이 써 보기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '마우스를 치우고 Tab, Enter, Space, 화살표 키만으로 내 페이지를 끝까지 써 봐요. 갈 수 없는 단추와 안 보이는 초점이 바로 드러나요.',
    pro: '손을 떨거나 눈이 안 보이는 사람은 키보드로만 쓰기도 해요. Tab 은 다음으로, Shift+Tab 은 앞으로 가요. 링크는 Enter 로, 단추는 Enter 나 Space 로 누르고, 라디오 단추는 화살표로 골라요. 볼 것은 넷이에요. 누르는 것마다 갈 수 있는지, 지금 어디인지 보이는지, 가는 차례가 맞는지, 들어간 곳에서 나올 수 있는지예요. div 에 click 만 붙인 것은 Tab 이 그냥 지나가요.',
    tips: ['맥의 사파리는 처음에 Tab 으로 링크에 가지 않아요. 설정의 고급 칸에서 켜거나 Option+Tab 을 눌러요.', '떠 있는 창은 Esc 로 닫히고, 닫은 뒤에 초점이 원래 누른 단추로 돌아오는지 봐요.', '초점 테두리가 안 보이면 CSS 에서 outline: none 을 찾아요. 대신할 표시 없이 지운 거예요.'],
    code: `<p>Tab 으로 ‘예약하기’ 까지 가 보세요.</p>
<a href="#map">지도 보기</a>
<label><input type="radio" name="day" checked> 토요일</label>
<label><input type="radio" name="day"> 일요일</label>
<div class="fake">못 가는 단추 (div)</div>
<button type="button">예약하기</button>
<p id="log">아직 아무 데도 안 갔어요.</p>
<script>
  document.addEventListener('focusin', (event) => {
    const place = event.target.closest('a, label, button');
    document.querySelector('#log').textContent =
      \`지금 여기: \${place.textContent.trim()}\`;
  });
</script>`,
    view: `<a href="#map" hidden></a>${G}<style>
.g .kb { display: grid; grid-template-columns: auto 1fr; gap: 8px 14px; align-items: center; text-align: left; }
.g .kb b { padding: 2px 0 1px; border: 2px solid #1b1d22; border-bottom-width: 5px; border-radius: 7px; background: #fff; color: #1b1d22; font-size: 16px; text-align: center; }
</style>
<div class="g" style="width: 200px"><div class="kb">
  <b style="width: 84px">Tab</b><span>다음으로</span>
  <b>Enter</b><span>누르기</span>
  <b>Space</b><span>켜고 끄기</span>
  <b>Esc</b><span>닫기</span>
</div></div>`,
    css: `a, label, button, .fake {
  display: block;
  width: fit-content;
  margin: 8px 0;
}
.fake {
  padding: 2px 8px;
  border: 1px solid #767676;
  border-radius: 4px;
  background: #efefef;
}
#log {
  padding: 8px 12px;
  border-radius: 8px;
  background: #ffd65a;
}`,
    see: ['idea-focus-order', 'attr-tabindex', 'css:focus-visible', 'idea-skip-link', 'idea-buttons-vs-links', 'why-tab-order'],
    kw: '키보드 접근성 탭 키로 이동 마우스 안 쓰기 키보드 내비게이션 초점 안 보임 포커스 이동 키보드 트랩 갇힘 탭 안 됨 단축키',
    mdn: 'Web/Accessibility/Guides/Understanding_WCAG/Keyboard',
  },
  {
    id: 'idea-captcha', name: '캡차', ko: '사람인지 확인하기', cat: 'idea', lv: 3, kind: 'idea',
    easy: '광고 글을 마구 올리는 프로그램을 막으려고 사람인지 묻는 장치예요. 비뚤어진 글자를 옮겨 적는 시험은 사람도 힘들어서, 요즘은 눈에 안 띄는 방법부터 써요.',
    pro: '가장 가벼운 것은 함정 칸이에요. 사람 눈에 안 보이는 칸을 두고, 거기에 값이 들어 있으면 프로그램이 채운 것으로 봐요. 폼을 열자마자 보낸 것이나 한곳에서 너무 자주 오는 것을 거르는 방법도 있어요. 그래도 많이 오면 캡차 서비스를 쓰고, 받은 결과는 꼭 서버에서 확인해요. 접근성 기준(WCAG 2.2)은 로그인할 때 글자를 옮겨 적는 시험만 두지 말라고 해요. 다른 길도 함께 둬요.',
    tips: ['함정 칸에는 낭독기와 Tab 이 들르지 않게 해요. 사람이 채우면 그 사람이 막혀요.', '함정 칸에 autocomplete="off" 를 적어요. 브라우저의 자동 완성이 채워 버리기도 해요.', '처음부터 넣지 않아요. 광고 글이 정말 오기 시작하면 가벼운 것부터 하나씩 더해요.'],
    code: `<form>
  <label>여행 후기 <input name="review" required></label>
  <div class="trap" aria-hidden="true">
    <input name="website" tabindex="-1" autocomplete="off">
  </div>
  <button>올리기</button>
</form>
<p id="out">위 폼에는 안 보이는 칸이 하나 더 있어요.</p>
<script>
  const form = document.querySelector('form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    // 진짜 폼에서는 이 확인을 서버가 해요
    const filled = new FormData(form).get('website') !== '';
    document.querySelector('#out').textContent =
      filled ? '프로그램이 채운 것 같아요.' : '사람이 적은 글이에요.';
  });
</script>`,
    view: `${G}<style>
.g .odd { display: flex; justify-content: center; gap: 3px; padding: 11px 0; border-radius: 8px; background: repeating-linear-gradient(24deg, #d9dce3 0 5px, #eceef3 5px 11px); font: 700 25px/1 Georgia, serif; color: #4a5060; }
</style>
<div class="g r" style="align-items: stretch; gap: 14px">
  <div class="f" style="display: grid; align-content: center; gap: 8px"><div class="odd"><span style="transform: rotate(-18deg)">k</span><span style="transform: rotate(14deg) translateY(4px)">7</span><span style="transform: rotate(-9deg) translateY(-3px)">R</span><span style="transform: rotate(20deg)">q</span></div><p class="n" style="font-size: 16px">사람도<br>힘들어요</p></div>
  <div class="f" style="display: grid; align-content: center; gap: 8px"><div class="b d r" style="gap: 4px; padding: 5px 0; font-size: 16px">${ROBOT.replace('width="40" height="40"', 'width="36" height="36"')}함정</div><p class="o" style="font-size: 16px">로봇만<br>걸려요</p></div>
</div>`,
    css: `.trap {
  position: absolute;
  left: -9999px;
}
#out {
  padding: 8px 12px;
  border-radius: 8px;
  background: #ffd65a;
}`,
    see: ['idea-form-journey', 'idea-form-validation', 'aria-hidden', 'attr-tabindex', 'attr-autocomplete', 'idea-wcag'],
    kw: '캡챠 captcha 리캡차 recaptcha 로봇이 아닙니다 자동 가입 막기 스팸 막기 봇 차단 허니팟 honeypot 자동 등록 방지 문자 턴스타일',
  },
  {
    id: 'idea-password-ux', name: '편한 비밀번호 칸', ko: '비밀번호 칸 잘 만들기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '비밀번호는 섞는 것보다 긴 것이 중요해요. 지킬 규칙은 적기 전에 보여 주고, 보기 단추를 두고, 붙여넣기를 막지 않아요.',
    pro: 'autocomplete 부터 적어요. 로그인에는 current-password, 가입에는 new-password 를 적으면 비밀번호 관리자가 채우거나 새로 만들어 줘요. 미국 표준기술연구소(NIST)의 지침은 비밀번호만 쓰면 15자 이상, 다른 확인과 함께 쓰면 8자 이상을 받으라고 해요. 적어도 64자까지는 받아 주고, 글자를 섞게 하거나 때마다 바꾸게 하지 말라고도 해요. 대신 널리 알려진 비밀번호는 걸러요. 서버에는 되돌릴 수 없게 바꿔서 저장해요.',
    tips: ['‘한 번 더 적기’ 칸 대신 보기 단추를 둬요. 적은 것을 눈으로 확인하는 편이 빨라요.', 'maxlength 로 짧게 자르지 않아요. 잘린 줄 모르고 가입하면 다음에 로그인이 안 돼요.', '틀리면 ‘아이디나 비밀번호가 달라요’ 라고 해요. 어느 쪽인지 말하면 그 아이디가 있다는 것을 남이 알아요.'],
    code: `<form>
  <label for="pw">새 비밀번호</label>
  <p id="rule">15자 이상이면 돼요. 빈칸도 쓸 수 있어요.</p>
  <input id="pw" name="password" type="password" required
    minlength="15" autocomplete="new-password" aria-describedby="rule">
  <label><input id="show" type="checkbox"> 비밀번호 보기</label>
  <button>가입하기</button>
</form>
<script>
  const show = document.querySelector('#show');
  show.addEventListener('change', () => {
    const pw = document.querySelector('#pw');
    pw.type = show.checked ? 'text' : 'password';
  });
</script>`,
    view: `${G}<style>
.g .fd { display: flex; align-items: center; justify-content: space-between; padding: 7px 8px 7px 14px; border: 2px solid #3451c6; border-radius: 9px; background: #fff; color: #1b1d22; }
.g .fd b { padding: 3px 10px; border-radius: 6px; background: #3451c6; color: #fff; font-size: 15px; }
.g .ch { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; margin-top: 12px; }
.g .ch span { padding: 6px 0; border-radius: 8px; background: #cfe6d5; color: #24482f; font-size: 16px; }
.g .ch .no { background: #ffd2bd; color: #7a2c06; text-decoration: line-through; }
</style>
<div class="g">
  <div class="fd"><span style="font-size: 19px; letter-spacing: 1px">비 오는 숲길</span><b>가리기</b></div>
  <div class="ch"><span>길게</span><span>붙여넣기</span><span class="no">기호 꼭</span><span class="no">달마다 바꾸기</span></div>
</div>`,
    css: `form {
  display: grid;
  gap: 8px;
  max-width: 280px;
}
#rule {
  margin: 0;
  color: #555;
}
#pw, button {
  padding: 8px;
  font: inherit;
}`,
    see: ['input-password', 'auto-new-password', 'auto-current-password', 'js:make-password-toggle', 'idea-form-ux', 'js:idea-password-hash'],
    kw: '비밀번호 규칙 특수문자 포함 몇 자리 비번 칸 비밀번호 보기 버튼 붙여넣기 금지 패스워드 매니저 회원가입 비밀번호 확인 NIST 패스키',
  },
  {
    id: 'idea-progressive-enhancement', name: '바탕부터 만들기', ko: 'JS 없이도 되는 바탕', cat: 'idea', lv: 3, kind: 'idea',
    easy: 'HTML 만으로 읽고 누르고 보낼 수 있게 먼저 만들어요. 그 위에 CSS 로 보기 좋게, JS 로 더 편하게 얹어요. JS 가 안 와도 할 일은 할 수 있어요.',
    pro: 'JS 는 생각보다 자주 빠져요. 파일을 아직 받는 중이거나, 연결이 끊겼거나, 다른 script 의 오류로 멈췄을 때예요. 옮겨 가기는 진짜 주소가 있는 a 로, 보내기는 action 이 있는 form 으로 두면 그때도 움직여요. JS 는 이미 되는 일을 가로채서 더 낫게 해요. 링크를 누르면 페이지를 옮기는 대신 창으로 띄우는 식이에요. noscript 는 JS 를 꺼 둔 사람에게만 보여서, 오류로 멈춘 때는 못 챙겨요.',
    tips: ['개발자 도구에서 자바스크립트를 끄고 다시 열어 봐요. 하얀 화면이 나오면 바탕이 없는 거예요.', 'JS 가 있어야만 쓸모 있는 단추는 JS 로 만들어 넣어요. 눌러도 아무 일 없는 단추가 안 남아요.', '모든 것을 JS 없이 되게 할 필요는 없어요. 읽기와 보내기처럼 꼭 해야 하는 일부터 챙겨요.'],
    code: `<a href="#rule">예약 규칙 보기</a>
<dialog aria-label="예약 규칙">
  <p>하루 전까지 바꿀 수 있어요.</p>
  <form method="dialog"><button>닫기</button></form>
</dialog>
<p id="rule">예약 규칙: 하루 전까지 바꿀 수 있어요.</p>
<script>
  // JS 가 오면 아래로 내려가는 대신 창으로 띄워요. 안 와도 링크는 돼요
  const dialog = document.querySelector('dialog');
  document.querySelector('a').addEventListener('click', (event) => {
    event.preventDefault();
    dialog.showModal();
  });
</script>`,
    view: `<a href="#rule" hidden></a>${G}<style>
.g .ly { display: grid; justify-items: center; gap: 5px; }
.g .ly p { padding: 7px 0; border-radius: 8px; }
.g .ly small { font-size: 15px; font-weight: 500; }
</style>
<div class="g"><div class="ly">
  <p style="width: 128px; border: 2px dashed #a87f00; background: #fff4cf; color: #1b1d22">JS <small>더 편하게</small></p>
  <p style="width: 176px; background: #c3cffb">CSS <small>보기 좋게</small></p>
  <p style="width: 224px; padding: 11px 0; background: #3451c6; color: #fff">HTML <small>읽고 누르고 보내기</small></p>
</div></div>`,
    css: `#rule {
  margin-top: 24px;
  padding: 10px;
  border-radius: 8px;
}
#rule:target { background: #ffd65a; }`,
    see: ['css:idea-progressive', 'noscript', 'idea-buttons-vs-links', 'form', 'idea-caniuse', 'js:prevent-default'],
    kw: '점진적 향상 progressive enhancement 우아한 퇴보 graceful degradation 자바스크립트 꺼도 되게 노스크립트 JS 없이 기본 기능 먼저 하얀 화면',
    mdn: 'Glossary/Progressive_Enhancement',
  },
  {
    id: 'idea-indent', name: '들여쓰기', ko: '속을 안으로 들여 적기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '태그 안에 든 것은 빈칸 두 개만큼 안으로 들여서 적어요. 화면은 똑같지만, 무엇이 무엇 안에 있는지와 빠뜨린 닫는 태그가 바로 보여요.',
    pro: '여는 태그와 닫는 태그를 같은 세로줄에 맞추고, 그 안의 것은 한 단계 더 들여요. 빈칸 두 개를 많이 쓰고, 네 개나 탭을 쓰는 곳도 있어요. 무엇이든 한 프로젝트 안에서는 하나로 맞춰요. 짧은 글만 든 태그는 한 줄로 둬도 돼요. 브라우저는 줄바꿈과 이어진 빈칸을 한 칸으로 여겨서 화면은 거의 안 달라져요. 나란한 단추 사이의 줄바꿈은 한 칸 틈이 되고, pre 와 textarea 안의 빈칸은 그대로 보여요.',
    tips: ['손으로 맞추지 않아도 돼요. 편집기의 문서 서식 기능(포매터)이 한 번에 맞춰 줘요.', '계단이 너무 깊어지면 없어도 되는 div 로 싸지 않았는지 봐요. 빼면 얕아져요.', '남이 만든 파일은 그 파일의 방식을 따라요. 들여쓰기만 바뀐 줄이 섞이면 무엇을 고쳤는지 안 보여요.'],
    code: `<!-- 붙여 적은 것 -->
<ul><li>서울<ul><li>맑음</li></ul></li><li>부산</li></ul>

<!-- 들여 적은 것: 화면은 똑같아요 -->
<ul>
  <li>서울
    <ul>
      <li>맑음</li>
    </ul>
  </li>
  <li>부산</li>
</ul>`,
    view: `${G}<style>
.g .cd { padding: 8px 10px; border-radius: 8px; text-align: left; }
.g .cd code { display: block; font-size: 15px; line-height: 1.42; }
.g .cd div { margin-left: 5px; padding-left: 11px; border-left: 2px solid #8fa0ee; }
</style>
<div class="g r" style="gap: 10px; align-items: stretch">
  <div class="f cd" style="background: #eceef3; color: #6a7180"><code>&lt;ul&gt;</code><code>&lt;li&gt;</code><code>&lt;p&gt;서울</code><code>&lt;/p&gt;</code><code>&lt;/li&gt;</code><code>&lt;/ul&gt;</code></div>
  <div class="cd" style="flex: 1.35; background: #dbe1ff"><code>&lt;ul&gt;</code><div><code>&lt;li&gt;</code><div><code>&lt;p&gt;서울</code><code>&lt;/p&gt;</code></div><code>&lt;/li&gt;</code></div><code>&lt;/ul&gt;</code></div>
</div>`,
    see: ['idea-nesting', 'idea-whitespace', 'idea-editor', 'why-space-collapsed', 'pre', 'idea-emmet'],
    kw: '인덴트 indent 탭 스페이스 몇 칸 코드 정렬 줄 맞추기 프리티어 prettier 포맷터 보기 좋게 정리 코드 지저분함 닫는 태그 찾기',
  },
  {
    id: 'idea-query-string', name: '쿼리 문자열', ko: '주소의 ? 뒤에 붙는 값', cat: 'idea', lv: 2, kind: 'idea',
    easy: '주소의 ? 뒤에 이름=값 꼴로 덧붙이는 글이에요. 같은 페이지에 무엇을 보여 줄지 알려 줘서, 찾은 결과나 둘째 쪽을 링크 하나로 보낼 수 있어요.',
    pro: '값이 여럿이면 & 로 이어요. form 의 method 가 get 이면 칸의 name 과 값이 저절로 이 꼴로 붙어요. 한글은 %EC%A0%9C 처럼, 폼에서 온 빈칸은 + 로 바뀌어요. 값은 모두 글자이고, 같은 이름이 여러 번 나와도 돼요. HTML 파일은 이 값을 스스로 읽지 못해요. 서버나 JS(URLSearchParams)가 읽어서 화면을 바꿔요. 주소는 방문 기록과 서버 기록에 남으니 비밀번호 같은 것은 넣지 않아요.',
    tips: ['남에게 보내고 싶은 화면은 고른 값을 주소에 남겨요. 새로 고침해도 그대로예요.', '사진 주소 뒤에 ?v=2 를 붙이면 같은 파일이라도 새 주소로 여겨 다시 받아요.', '링크에 붙은 utm_ 로 시작하는 값은 어디서 왔는지 세는 꼬리표예요. 지워도 대개 그대로 열려요.'],
    code: `<form>
  <label>도시 <input name="city" value="제주"></label>
  <label>며칠 <input name="day" type="number" value="2" min="1"></label>
</form>
<p id="url"></p>
<script>
  const form = document.querySelector('form');
  const show = () => {
    const values = new URLSearchParams(new FormData(form));
    document.querySelector('#url').textContent =
      \`https://example.com/weather?\${values}\`;
  };
  form.addEventListener('input', show);
  show();
</script>`,
    view: `${G}<style>
.g .fs { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; text-align: left; }
.g .fs p { padding: 3px 10px; border-radius: 7px; }
.g .qs { padding: 9px 0; border-radius: 9px; background: #eceef3; font: 600 18px/1.3 ui-monospace, Menlo, monospace; white-space: nowrap; }
.g .qs b { padding: 2px 3px; border-radius: 5px; }
.g .c1 { background: #c3cffb; }
.g .c2 { background: #ffd65a; color: #1b1d22; }
</style>
<div class="g" style="width: 236px">
  <div class="fs"><div><span class="s">도시</span><p class="c1">제주</p></div><div><span class="s">며칠</span><p class="c2">2</p></div></div>
  <p class="a" style="margin: 7px 0">↓</p>
  <p class="qs">?<b class="c1">city=제주</b>&amp;<b class="c2">day=2</b></p>
</div>`,
    css: `form {
  display: grid;
  gap: 8px;
  justify-items: start;
}
input {
  padding: 6px 8px;
  font: inherit;
}
#url {
  padding: 10px 12px;
  border-radius: 8px;
  background: #dbe1ff;
  font-family: monospace;
  overflow-wrap: anywhere;
}`,
    see: ['idea-url-parts', 'js:url-search-params', 'attr-method', 'attr-name', 'idea-form-journey', 'js:find-query'],
    kw: '쿼리 스트링 query string 쿼리 파라미터 물음표 뒤 주소 뒤 값 넘기기 GET 파라미터 utm 검색어 주소에 넣기 페이지 번호 ?page=2',
  },
  {
    id: 'idea-embed-map', name: '지도 퍼가기', ko: '지도 넣기', cat: 'idea', lv: 2, kind: 'idea',
    easy: '지도 사이트의 퍼가기에서 iframe 코드를 복사해 붙이면 움직이는 지도가 들어가요. 지도만 두지 말고 주소 글과 길 찾기 링크를 꼭 함께 적어요.',
    pro: 'iframe 에는 title 로 어디의 지도인지 적고, 아래쪽에 있으면 loading="lazy" 로 보일 때 받게 해요. 퍼가기 코드는 너비가 600 처럼 고정된 것이 많아서, CSS 로 width: 100% 를 줘야 휴대폰에서 안 넘쳐요. 휴대폰에서는 페이지를 내리다가 손가락이 지도에 걸려 지도만 움직이기도 해요. 그래서 옆에 여백을 두고 높이도 화면의 절반쯤으로 잡아요. 위치만 알리면 되는 페이지라면 주소와 링크만으로도 넉넉해요.',
    tips: ['‘3번 출구에서 걸어서 5분’ 처럼 오는 길을 글로도 적어요. 지도를 못 보는 사람과 종이로 뽑은 사람이 읽어요.', '키(API 키)를 받아 JS 로 넣는 지도는 그 키를 내 도메인에서만 쓰게 묶어 둬요. 누구나 볼 수 있는 값이에요.', '지도 화면을 찍어서 그림으로 올리기 전에 쓰는 조건을 읽어요. 지도에도 만든 곳의 권리가 있어요.'],
    code: `<h2>여행 안내소 오는 길</h2>
<!-- src 에는 퍼가기에서 받은 주소가 들어가요 -->
<iframe src="mountain.svg" title="여행 안내소 지도"
  loading="lazy"></iframe>
<address>
  제주시 바람길 12, 1층<br>
  버스 정류장에서 걸어서 3분
</address>
<p><a href="https://example.com/map?to=jeju">길 찾기</a></p>`,
    view: `<a href="mountain.svg" hidden></a>${G}<div class="g">
  <svg viewBox="0 0 224 84" width="224" height="84" style="display: block; border-radius: 9px">
    <path d="M0 0h224v84H0z" fill="#dfeadf"/><path d="M0 60c60-14 120 18 224-8v32H0z" fill="#bcd4f7"/>
    <path d="M-4 30h232M70-4v92M158-4v92" stroke="#fff" stroke-width="9"/>
    <path d="M112 62c-12-15-17-22-17-31a17 17 0 0 1 34 0c0 9-5 16-17 31z" fill="#b3400a"/><circle cx="112" cy="31" r="6.5" fill="#fff"/>
  </svg>
  <p style="margin-top: 7px; font-size: 16px">제주시 바람길 12</p>
  <p style="font-size: 16px"><a href="https://example.com/map?to=jeju">길 찾기</a></p>
</div>`,
    css: `iframe {
  width: 100%;
  max-width: 420px;
  height: 220px;
  border: 0;
  border-radius: 12px;
  background: #dbe1ff;
}
address { font-style: normal; }`,
    see: ['iframe', 'make-map-embed', 'why-iframe-blank', 'address', 'idea-lazy-loading', 'idea-iframe-safety'],
    kw: '지도 삽입 구글 지도 카카오맵 네이버 지도 넣기 임베드 퍼가기 iframe 지도 오시는 길 약도 찾아오는 길 지도 반응형 지도 API',
  },
  {
    id: 'idea-embed-video', name: '영상 퍼가기', ko: '영상 넣는 두 가지 길', cat: 'idea', lv: 2, kind: 'idea',
    easy: '내가 가진 영상 파일은 video 태그로, 영상 사이트에 올린 것은 그 사이트가 주는 iframe 으로 넣어요. 길고 무거운 영상은 영상 사이트에 맡기는 편이 편해요.',
    pro: 'video 는 내 서버의 파일을 그대로 틀어요. 꾸미기는 자유롭지만, 연결이 느린 사람에게 낮은 화질을 주는 일은 내가 따로 해야 해요. iframe 은 그 일을 영상 사이트가 해 줘요. 대신 재생기 파일을 많이 받고, 본 기록이 그 사이트에 남기도 해요. 어느 쪽이든 width 와 height 를 적거나 aspect-ratio 로 자리를 비워 두고, iframe 에는 title 을 적어요. 소리가 나는 채로 저절로 트는 것은 대개 막혀요.',
    tips: ['주소창의 주소를 iframe 에 넣으면 대개 막혀요. 공유 메뉴의 ‘퍼가기’ 가 주는 코드를 써요.', '처음에는 사진과 재생 단추만 두고, 누르면 iframe 을 넣는 방법도 있어요. 첫 화면이 훨씬 가벼워요.', '남의 영상을 내려받아 내 서버에 올리지 않아요. 퍼가기가 열려 있는 영상만 iframe 으로 넣어요.'],
    code: `<h3>내 파일은 video</h3>
<video src="jeju.mp4" width="320" height="200" controls></video>
<h3>영상 사이트의 것은 iframe</h3>
<!-- src 에는 퍼가기에서 받은 주소가 들어가요 -->
<iframe src="mountain.svg" title="제주 바다 영상"
  width="320" height="200" loading="lazy" allowfullscreen></iframe>`,
    view: `<a href="jeju.mp4" hidden></a><a href="mountain.svg" hidden></a>${G}<style>
.g .v { position: relative; height: 66px; border-radius: 8px; background: url("${PIC}") center / cover; }
.g .v svg { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); }
</style>
<div class="g r" style="gap: 12px; align-items: flex-start">
  <div class="f"><code>&lt;video&gt;</code><div class="v" style="margin: 6px 0"><svg width="34" height="34" viewBox="0 0 34 34"><circle cx="17" cy="17" r="17" fill="#1b1d22"/><path d="M13 10l12 7-12 7z" fill="#fff"/></svg></div><p style="font-size: 16px">내 파일</p></div>
  <div class="f"><code>&lt;iframe&gt;</code><div style="margin: 6px 0; padding: 6px; border: 2px dashed #b3400a; border-radius: 10px"><div class="v" style="height: 50px"><svg width="28" height="28" viewBox="0 0 34 34"><circle cx="17" cy="17" r="17" fill="#b3400a"/><path d="M13 10l12 7-12 7z" fill="#fff"/></svg></div></div><p style="font-size: 16px">영상 사이트</p></div>
</div>`,
    css: `video, iframe {
  max-width: 100%;
  border: 0;
  border-radius: 12px;
}`,
    see: ['video', 'iframe', 'why-youtube-embed', 'why-video-autoplay', 'idea-captions', 'make-video-embed'],
    kw: '유튜브 영상 넣기 동영상 삽입 임베드 embed 퍼가기 소스 코드 video iframe 차이 반응형 유튜브 16:9 mp4 올리기 자동 재생',
    mdn: 'Learn_web_development/Core/Structuring_content/HTML_video_and_audio',
  },
  {
    id: 'idea-page-title', name: '페이지 제목', ko: '좋은 탭 제목 짓기', cat: 'idea', lv: 2, kind: 'idea',
    easy: 'title 은 탭과 검색 결과, 즐겨찾기에 보이는 이름이에요. 그 페이지에만 있는 말을 앞에 두고 사이트 이름은 뒤에 붙여요. 페이지마다 달라야 해요.',
    pro: '탭은 좁아서 앞의 몇 글자만 보여요. 사이트 이름이 앞에 있으면 여러 탭이 다 같아 보여요. 화면 낭독기도 페이지가 열리면 이 글부터 읽어요. 접근성 기준(WCAG)도 무슨 페이지인지 알 수 있는 제목을 맨 먼저 지킬 A 단계로 둬요. 검색 결과의 제목은 대개 여기서 오지만, 검색 엔진이 h1 같은 다른 글로 바꾸기도 해요. 정해진 글자 수는 없어요. 길면 뒤가 잘리니 중요한 말부터 적어요.',
    tips: ['‘Document’ 나 ‘제목 없음’ 이 남지 않았는지 봐요. 편집기가 만든 뼈대를 안 고친 거예요.', '틀린 칸이 있는 폼이라면 제목도 ‘오류: 숙소 예약’ 처럼 바꿔요. 어느 탭에 문제가 있는지 바로 알아요.', '화면을 JS 로 바꾸는 사이트는 document.title 도 함께 바꿔요. 안 바꾸면 방문 기록이 다 같은 이름이에요.'],
    code: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <title>제주 사흘 여행 | 나의 여행 기록</title>
</head>
<body>
  <p>사이트 이름이 앞이면 탭이 다 같아 보여요.</p>
  <ul>
    <li>나의 여행 기록 | 제주</li>
    <li>나의 여행 기록 | 부산</li>
  </ul>
  <p>그 페이지의 말이 앞이면 바로 찾아요.</p>
  <ul>
    <li>제주 | 나의 여행 기록</li>
    <li>부산 | 나의 여행 기록</li>
  </ul>
</body>
</html>`,
    view: `${G}<style>
.g .tabs { display: flex; gap: 4px; padding: 6px 6px 0; border-radius: 9px 9px 0 0; background: #c9cede; }
.g .tabs p { overflow: hidden; width: 96px; padding: 7px 0 7px 10px; border-radius: 8px 8px 0 0; background: #fff; color: #1b1d22; font-size: 16px; text-align: left; white-space: nowrap; text-overflow: clip; }
.g .bar { display: flex; align-items: center; gap: 8px; }
.g .bar b { font-size: 22px; }
</style>
<div class="g" style="display: grid; gap: 16px; width: 236px">
  <div class="bar"><div class="tabs"><p>나의 여행 기록 | 제주</p><p>나의 여행 기록 | 부산</p></div><b class="n">✕</b></div>
  <div class="bar"><div class="tabs"><p>제주 | 나의 여행 기록</p><p>부산 | 나의 여행 기록</p></div><b class="o">○</b></div>
</div>`,
    css: `ul {
  display: flex;
  gap: 4px;
  margin: 0;
  padding: 6px 6px 0;
  border-radius: 9px 9px 0 0;
  background: #c9cede;
  list-style: none;
}
li {
  overflow: hidden;
  width: 104px;
  padding: 8px 0 8px 10px;
  border-radius: 8px 8px 0 0;
  background: #fff;
  white-space: nowrap;
}`,
    see: ['title', 'h1', 'js:document-title', 'idea-seo', 'idea-social-preview', 'js:make-tab-title'],
    kw: '타이틀 태그 title 작성법 탭 이름 Document 바꾸기 검색 결과 제목 사이트 이름 구분 기호 제목 길이 몇 글자 SEO 제목 브라우저 제목',
    mdn: 'Web/HTML/Reference/Elements/title',
  },
  {
    id: 'idea-language-tag', name: 'ko · ko-KR · en-US', ko: '언어 태그', cat: 'idea', lv: 2, kind: 'idea',
    easy: 'lang 에는 언어를 ko, en 처럼 정해진 짧은 이름으로 적어요. 한국어 페이지면 ko 만으로 돼요. 나라마다 말이 달라서 가려야 할 때만 en-US 처럼 지역을 붙여요.',
    pro: '언어, 글자, 지역 차례로 - 로 이어요. zh-Hant-TW 는 번체로 적은 대만의 중국어예요. 언어는 소문자, 지역은 대문자로 적는 것이 버릇일 뿐 크고 작은 글자는 가리지 않아요. 꼭 필요한 만큼만 적어요. 낭독기는 이것을 보고 목소리를 고르고, 브라우저는 글꼴과 따옴표 모양, 번역할지를 정해요. hreflang 과 track 의 srclang, JS 의 Intl 도 같은 꼴을 써요. meta 의 og:locale 은 ko_KR 처럼 밑줄로 적으니 섞지 않아요.',
    tips: ['kr, jp, cn 은 나라 이름이라 lang 에 적으면 틀려요. 한국어는 ko, 일본어는 ja, 중국어는 zh 예요.', '글 중간의 다른 말은 span 에 lang="en" 을 적어 감싸요. 낭독기가 그 말의 소리로 읽어요.', '한자가 낯선 모양으로 나오면 lang 을 봐요. 같은 글자도 일본어와 중국어의 모양이 달라요.'],
    code: `<label>언어 태그
  <input id="tag" value="zh-Hant-TW">
</label>
<p id="name">중국어(번체, 대만)</p>
<script>
  const tag = document.querySelector('#tag');
  const names = new Intl.DisplayNames('ko', { type: 'language' });
  const read = (text) => {
    try {
      return names.of(text);
    } catch {
      return '언어 태그의 꼴이 아니에요.';
    }
  };
  tag.addEventListener('input', () => {
    document.querySelector('#name').textContent = read(tag.value);
  });
</script>`,
    view: `${G}<style>
.g .lt { display: grid; grid-template-columns: auto auto 24px; gap: 8px 12px; align-items: center; justify-content: center; text-align: left; }
.g .lt code { padding: 5px 10px; border-radius: 7px; background: #dbe1ff; font-size: 18px; text-align: center; }
.g .lt b { font-size: 20px; line-height: 1; }
</style>
<div class="g"><div class="lt">
  <code>ko</code><span>한국어</span><b class="o">○</b>
  <code>en-US</code><span>미국 영어</span><b class="o">○</b>
  <code style="background: #ffd2bd; color: #7a2c06; text-decoration: line-through">kr</code><span class="n">나라 이름</span><b class="n">✕</b>
</div></div>`,
    css: `#tag {
  padding: 6px 8px;
  font: inherit;
}
#name {
  padding: 10px 14px;
  border-radius: 8px;
  background: #dbe1ff;
  font-size: 18px;
}`,
    see: ['attr-lang', 'attr-hreflang', 'idea-i18n', 'js:intl-display-names', 'css:lang', 'link-alternate-lang'],
    kw: 'lang ko kr 차이 언어 코드 국가 코드 ko-KR en-US en-GB zh-CN 언어 태그 목록 BCP 47 로케일 locale 다국어 한국어 설정',
    mdn: 'Glossary/BCP_47_language_tag',
  },
  {
    id: 'idea-static-dynamic', name: '정적 · 동적 페이지', ko: '미리 만든 것과 그때 만든 것', cat: 'idea', lv: 2, kind: 'idea',
    easy: '누가 열어도 같은 파일을 그대로 보내면 정적 페이지예요. 로그인한 사람의 이름처럼, 열 때마다 서버가 HTML 을 새로 만들어 보내면 동적 페이지예요.',
    pro: '정적 페이지는 파일이 곧 답이라 빠르고, 고장 날 것이 적고, 어느 호스팅에나 올릴 수 있어요. 동적 페이지는 물을 때마다 프로그램이 저장된 자료를 읽어 HTML 을 만들어요. 그 사이의 방법도 있어요. 올리기 전에 도구로 페이지를 한꺼번에 찍어 두거나, 정적 페이지를 연 뒤 바뀌는 곳만 JS 로 받아 와요. 소개 글과 사전은 정적으로, 예약과 장바구니는 동적으로 만드는 것이 자연스러워요.',
    tips: ['화면이 움직인다고 동적 페이지는 아니에요. 서버가 그때그때 다르게 만드는지로 갈라요.', '첫 사이트는 정적으로 시작해요. 글이 많아져 손으로 고치기 힘들 때 도구를 더해도 늦지 않아요.', '남이 적은 글을 HTML 에 넣어 만들 때는 < 와 & 와 따옴표를 &lt; 같은 꼴로 바꿔요. 안 바꾸면 남의 script 가 돌아요.'],
    code: `<p>정적: 누가 열어도 같은 파일</p>
<pre>&lt;h1&gt;제주 여행&lt;/h1&gt;</pre>
<p>동적: 물을 때마다 만든 HTML</p>
<label>여는 사람
  <select>
    <option>봄</option>
    <option>가람</option>
  </select>
</label>
<pre id="made"></pre>
<script>
  // 서버가 하는 일을 흉내 낸 것이에요
  const who = document.querySelector('select');
  const make = () => {
    document.querySelector('#made').textContent =
      \`<h1>\${who.value} 님의 여행</h1>\`;
  };
  who.addEventListener('change', make);
  make();
</script>`,
    view: `${G}<style>
.g .sd { display: grid; grid-template-columns: 44px 44px 20px 1fr 1fr; gap: 12px 6px; align-items: center; }
.g .sd p { padding: 12px 0; border-radius: 8px; background: #dbe1ff; font-size: 16px; }
</style>
<div class="g" style="width: 236px"><div class="sd">
  <span>정적</span><span>${FILE.replace('width="18" height="22"', 'width="32" height="39"')}</span><span class="a">→</span><p>제주</p><p>제주</p>
  <span>동적</span><span>${SERVER}</span><span class="a">→</span><p class="y" style="background: #ffd65a">봄 님</p><p style="background: #cfe6d5; color: #24482f">가람 님</p>
</div></div>`,
    css: `pre {
  padding: 10px 12px;
  border-radius: 8px;
  background: #dbe1ff;
}
#made { background: #ffd65a; }`,
    see: ['idea-hosting', 'js:idea-ssr', 'js:idea-client-server', 'js:idea-spa', 'idea-view-source', 'idea-index-html'],
    kw: '정적 웹 동적 웹 차이 static dynamic 정적 사이트 생성기 SSG SSR 서버에서 만드는 페이지 PHP 로그인 페이지 데이터베이스 연결 호스팅 고르기',
  },
] satisfies HtmlEntry[]

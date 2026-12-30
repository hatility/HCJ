// 공통 속성과 요소별 속성 셋째 묶음: 새로 생긴 속성, 그리고 이미 있는 항목에서 짧게만 다룬 속성을 깊게
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'attr-autocorrect', name: 'autocorrect', ko: '맞춤법 자동 고침', cat: 'attr', lv: 3, kind: 'attr', since: 2026,
    easy: '글을 적는 동안 틀린 낱말을 저절로 고쳐 주는 기능을 켤지 끌지 정해요. 아이디나 지명처럼 고치면 안 되는 칸에서 꺼요.',
    pro: '값은 on 과 off 이고, 빈 값이나 모르는 값은 on 으로 쳐요. 안 적으면 on 이지만, form 에 적으면 값을 안 적은 칸들이 그 값을 따라요. type 이 email, url, password 인 칸은 on 을 적어도 늘 꺼져 있어요. 실제로 고치는 일은 운영체제와 화면 자판이 해서, 자동 고침이 없는 환경에서는 달라지는 것이 없어요. JS 의 el.autocorrect 는 참이나 거짓으로 읽고 써요.',
    tips: ['아이디, 예약 코드, 지명처럼 사전에 없는 말을 받는 칸은 off 로 꺼요.', 'spellcheck 는 틀린 곳에 밑줄만 긋고, autocorrect 는 글을 바꿔 버려요. 둘은 따로 정해요.', '크롬은 2026년 9월에 나온 153 판부터 지원해요. 그 전 판에서는 아무 일도 없어요.'],
    code: `<form action="#">
  <label>
    여행 일기
    <textarea name="diary"></textarea>
  </label>
  <label>
    아이디
    <input name="id" autocorrect="off" autocapitalize="none" spellcheck="false">
  </label>
  <label>
    숙소 예약 코드
    <input name="code" autocorrect="off">
  </label>
</form>
<p>휴대폰 화면 자판으로 영어를 틀리게 적어 보면 차이가 보여요.</p>`,
    css: `label {
  display: block;
  margin-bottom: 8px;
}`,
    attrs: [['on', '자동 고침을 켜요 (빈 값도 on)'], ['off', '자동 고침을 꺼요']],
    see: ['attr-spellcheck', 'attr-autocapitalize', 'attr-inputmode', 'attr-writingsuggestions', 'attr-autocomplete', 'input-text'],
    kw: '오토코렉트 자동 수정 자동 교정 맞춤법 고침 끄기 오타 수정 모바일 키보드 화면 자판',
    mdn: 'Web/HTML/Global_attributes/autocorrect',
  },
  {
    id: 'attr-exportparts', name: 'exportparts', ko: '안쪽 part 넘기기', cat: 'attr', lv: 3, kind: 'attr', since: 2020,
    easy: '웹 컴포넌트 안에 든 또 다른 컴포넌트의 part 를 바깥 CSS 에도 열어 줘요. 겹겹이 든 컴포넌트를 바깥에서 꾸밀 때 써요.',
    pro: '그림자 DOM 안에 놓인 안쪽 호스트 요소에 적어요. 값은 쉼표로 나눈 part 이름이고, 안쪽이름: 바깥이름 꼴로 적으면 바깥에서는 새 이름으로 불러요. 넘긴 part 만 바깥의 ::part() 가 고를 수 있고, 이름을 바꿔 넘겼으면 원래 이름으로는 고르지 못해요. 한 번에 한 겹씩만 넘어가서, 세 겹이면 가운데 겹에서도 다시 넘겨야 해요.',
    tips: ['이름은 쉼표로 나눠요. part 처럼 띄어쓰기로 나누면 하나도 넘어가지 않아요.', '바깥에서 이름이 겹치지 않게 temp: badge-temp 처럼 바꿔 넘기면 좋아요.', '넘기지 않은 안쪽 part 는 바깥 CSS 가 아무리 불러도 닿지 않아요.'],
    code: `<trip-card>
  <template shadowrootmode="open">
    <p>
      제주
      <weather-badge exportparts="sky, temp: badge-temp">
        <template shadowrootmode="open">
          <span part="sky">비</span>
          <span part="temp">15도</span>
        </template>
      </weather-badge>
    </p>
  </template>
</trip-card>`,
    css: `trip-card::part(sky) { color: #3451c6; }
trip-card::part(badge-temp) { font-weight: bold; }`,
    attrs: [['이름', '안쪽 part 를 같은 이름으로 넘겨요', 'sky'], ['안쪽이름: 바깥이름', '이름을 바꿔 넘겨요', 'temp: badge-temp'], ['여럿', '쉼표로 나눠 적어요', 'sky, temp']],
    see: ['attr-part', 'attr-slot', 'idea-web-components', 'css:part', 'css:host', 'template'],
    kw: '익스포트파츠 export parts 파트 넘기기 중첩 컴포넌트 shadow parts 섀도 돔 그림자 돔 바깥에서 꾸미기',
    mdn: 'Web/HTML/Global_attributes/exportparts',
  },
  {
    id: 'attr-writingsuggestions', name: 'writingsuggestions', ko: '이어 쓸 말 추천', cat: 'attr', lv: 3, kind: 'attr',
    easy: '글을 적는 동안 브라우저나 운영체제가 이어질 말을 미리 보여 주는 추천 기능을 켤지 끌지 정해요.',
    pro: '값은 true 와 false 이고, 빈 값이나 모르는 값은 true 로 쳐요. 안 적으면 부모를 따라서, form 이나 body 에 false 를 적으면 그 안의 칸이 모두 꺼져요. 그 안에서 true 를 다시 적은 칸만 켜져요. 추천을 실제로 보여 줄지는 브라우저와 운영체제가 정해요. JS 의 el.writingSuggestions 는 \'true\' 나 \'false\' 글자로 읽어요. 크롬과 사파리는 지원하고, 파이어폭스는 아직 지원하지 않아요.',
    tips: ['받아쓰기나 단어 시험처럼 추천이 답을 알려 주면 안 되는 칸에서 꺼요.', '맞춤법 밑줄은 spellcheck, 자동 고침은 autocorrect 가 따로 맡아요.', '파이어폭스는 아직 이 기능이 없어서 속성을 적어도 달라지는 것이 없어요.'],
    code: `<form action="#" writingsuggestions="false">
  <label>
    받아쓰기 답
    <input name="answer">
  </label>
  <label>
    여행 일기 (추천 켜기)
    <textarea name="diary" writingsuggestions="true"></textarea>
  </label>
  <p id="note"></p>
</form>
<script>
  const ok = 'writingSuggestions' in HTMLElement.prototype;
  document.querySelector('#note').textContent = ok
    ? '이 브라우저는 writingsuggestions 를 알아요.'
    : '이 브라우저는 아직 writingsuggestions 를 지원하지 않아요.';
</script>`,
    css: 'label { display: block; }',
    attrs: [['true', '추천을 켜요 (빈 값도 true)'], ['false', '추천을 꺼요. 안쪽 요소도 따라 꺼져요']],
    see: ['attr-autocorrect', 'attr-spellcheck', 'attr-autocomplete', 'attr-contenteditable', 'textarea'],
    kw: '라이팅 서제스천 글쓰기 추천 문장 추천 예측 입력 인라인 추천 자동 완성 끄기 predictive text',
    mdn: 'Web/HTML/Global_attributes/writingsuggestions',
  },
  {
    id: 'attr-sizes', name: 'sizes', ko: '그림이 차지할 너비', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'img 의 srcset 에 너비(w)를 적은 그림 후보 가운데 무엇을 받을지 고를 수 있게, 그림이 화면에서 얼마나 넓게 보일지 미리 알려 줘요.',
    pro: '값은 (미디어 조건) 길이 짝을 쉼표로 나열하고, 맨 끝에 조건 없는 길이를 둬요. 브라우저는 조건이 맞는 첫 짝을 쓰고, 맞는 것이 없으면 100vw 로 봐요. 조건은 그림이 든 상자가 아니라 화면 너비로 따져요. 길이에 % 는 쓸 수 없고 vw, px, calc() 는 돼요. loading="lazy" 인 그림은 auto 를 적어 그려진 너비를 그대로 쓸 수 있고, 2026년부터 세 브라우저가 모두 지원해요. link rel="icon" 의 sizes 는 뜻이 달라서 아이콘의 크기를 16x16 처럼 적어요.',
    tips: ['sizes 는 srcset 에 w 를 적었을 때만 뜻이 있어요. 1x, 2x 로 적었으면 필요 없어요.', '조건은 앞에서부터 따져요. 좁은 화면의 조건을 먼저, 조건 없는 길이를 맨 끝에 적어요.', 'auto 는 loading="lazy" 일 때만 들어요. auto, 400px 처럼 적으면 auto 를 모르는 브라우저는 400px 을 써요.'],
    code: `<p>어느 파일을 받았는지 보이게 두 파일을 다른 그림으로 넣었어요.</p>
<p>sizes="80px": 작은 파일(320w)을 받아요.</p>
<img src="weather.svg"
  srcset="weather.svg 320w, mountain.svg 1280w"
  sizes="80px" alt="여행 그림" width="80">
<p>sizes="400px": 큰 파일(1280w)을 받아요.</p>
<img src="weather.svg"
  srcset="weather.svg 320w, mountain.svg 1280w"
  sizes="400px" alt="여행 그림" width="400">`,
    css: `img {
  max-width: 100%;
  height: auto;
}`,
    attrs: [['(조건) 길이', '조건이 맞을 때 쓸 너비. 쉼표로 이어 적어요', '(max-width: 600px) 100vw'], ['길이', '맨 끝에 두는 조건 없는 너비', '480px · 50vw · calc(100vw - 32px)'], ['auto', 'loading="lazy" 인 그림에서 그려진 너비를 그대로 써요'], ['link 의 sizes', '아이콘 파일의 크기', '16x16 32x32 · any']],
    see: ['attr-srcset', 'img', 'source', 'attr-loading', 'idea-responsive-images', 'attr-imagesrcset'],
    kw: '사이즈 반응형 이미지 그림 고르기 표시 너비 vw sizes auto 고해상도 레티나 아이콘 크기',
    mdn: 'Web/HTML/Element/img#sizes',
  },
  {
    id: 'attr-loop-muted', name: 'loop · muted', ko: '되풀이와 소리 끄기', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'video 와 audio 태그에서 loop 는 끝나면 처음부터 다시 틀고, muted 는 소리를 끈 채로 시작해요. 둘 다 값 없이 이름만 적어요.',
    pro: 'loop 가 있으면 끝에 닿는 순간 처음으로 돌아가서 ended 이벤트가 일어나지 않고, el.ended 도 늘 false 예요. 그 대신 처음으로 옮겨 갈 때마다 seeking 과 seeked 이벤트가 일어나요. muted 속성은 처음 상태만 정하고 JS 의 defaultMuted 와 이어져 있어요. 지금 소리가 꺼졌는지는 el.muted 가 알려 줘요. 사용자가 소리를 켜도 속성은 그대로 남고, 이미 있는 요소에 속성을 붙여도 소리는 꺼지지 않아요. muted 는 volume 값을 바꾸지 않아요.',
    tips: ['loop 를 켠 채로 ended 이벤트를 기다리면 영영 오지 않아요.', 'JS 로 소리를 끄고 켤 때는 setAttribute 가 아니라 el.muted 를 바꿔요.', '소리가 나는 자동 재생은 막히기 쉬워서, 저절로 틀 영상에는 muted 를 함께 적어요.'],
    code: `<p>loop: 짧은 소리가 끝없이 되풀이돼요.</p>
<audio src="beep.wav" controls loop></audio>
<p>muted: 소리를 끈 채로 시작해요. 켜도 속성은 남아요.</p>
<audio src="beep.wav" controls muted></audio>`,
    attrs: [['loop', '끝나면 처음부터 다시 틀어요'], ['muted', '소리를 끈 채로 시작해요. JS 의 defaultMuted 와 같아요']],
    see: ['attr-autoplay', 'attr-controls', 'audio', 'video', 'js:media-element', 'js:event-media'],
    kw: '루프 반복 재생 무한 반복 음소거 뮤트 소리 끄기 defaultMuted 배경 음악 반복 ended 안 옴',
    mdn: 'Web/HTML/Element/audio#loop',
  },
  {
    id: 'attr-async', name: 'async', ko: '받는 대로 실행', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'script 태그에 적으면 JS 파일을 받는 동안 페이지 읽기를 멈추지 않고, 다 받는 순간 바로 실행해요. 다른 스크립트와의 차례는 지키지 않아요.',
    pro: 'src 가 있는 보통 script 에서만 뜻이 있고, 코드를 태그 안에 바로 쓴 script 에서는 무시돼요. defer 와 함께 적으면 async 로 동작해요. DOMContentLoaded 는 async 스크립트를 기다리지 않아서, 그보다 먼저도 나중에도 실행될 수 있어요. JS 로 만든 script 요소는 속성이 없어도 async 처럼 받는 대로 실행해요. 넣은 차례대로 돌려야 하면 el.async = false 로 바꿔요. type="module" 에 적으면 다른 모듈과의 차례를 따지지 않고 준비되는 대로 실행하고, 태그 안에 쓴 모듈에도 들어요.',
    tips: ['서로 기대는 파일에는 쓰지 않아요. 앞의 파일이 늦게 오면 뒤의 파일이 먼저 실행돼요.', 'async 스크립트가 찾는 요소는 아직 읽지 않았을 수도 있어요. 화면을 다루는 코드는 defer 가 안전해요.', '통계처럼 혼자 도는 코드에 알맞아요. 차례가 중요하면 defer 를 써요.'],
    code: `<!-- count.js 는 지금까지 생긴 li 를 세어 페이지에 적어요 -->
<script async src="count.js" data-who="async"></script>
<ul>
  <li>우산</li>
  <li>충전기</li>
</ul>
<script>
  const made = document.createElement('script');
  document.body.append(\`JS 로 만든 script 의 async: \${made.async}. \`);
</script>`,
    attrs: [['async', '받는 대로 바로 실행해요. 차례가 정해지지 않아요'], ['async 와 defer', '둘 다 적으면 async 로 동작해요'], ['el.async = false', 'JS 로 만든 script 를 넣은 차례대로 실행해요']],
    see: ['attr-defer', 'script', 'attr-nomodule', 'js:module-script', 'js:event-dom-content-loaded', 'js:current-script'],
    kw: '어싱크 비동기 스크립트 비동기 로딩 스크립트 순서 동적 스크립트 createElement 렌더링 차단 막지 않기',
    mdn: 'Web/HTML/Element/script#async',
  },
  {
    id: 'attr-nomodule', name: 'nomodule', ko: '옛 브라우저용 스크립트', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'script 태그에 적으면, 모듈(type="module")을 아는 브라우저는 그 스크립트를 실행하지 않아요. 모듈을 모르는 옛 브라우저만 실행해요.',
    pro: '모듈 스크립트와 짝을 지어, 새 브라우저에는 모듈을, 옛 브라우저에는 따로 만든 보통 스크립트를 주는 데 써요. 옛 브라우저는 type="module" 을 모르는 종류로 보고 건너뛰고, nomodule 은 모르는 속성이라 그냥 실행해요. 새 브라우저는 nomodule 이 붙은 보통 스크립트를 src 가 있든 없든 실행하지 않아요. type="module" 에 함께 적으면 nomodule 을 무시하고 실행해요. 2018년부터 주요 브라우저가 모두 모듈을 지원해서 요즘은 쓸 일이 드물어요.',
    tips: ['요즘 브라우저만 지원한다면 nomodule 스크립트와 그 파일은 지워도 돼요.', 'JS 가 꺼진 브라우저를 위한 것이 아니에요. 그때 보일 내용은 noscript 에 적어요.', '옛 브라우저용 파일은 보통 빌드 도구가 모듈 코드를 바꿔 만들어요.'],
    code: `<p id="out">어느 쪽이 실행될까요?</p>
<script type="module">
  document.querySelector('#out').textContent = '모듈을 아는 브라우저예요.';
</script>
<script nomodule>
  document.querySelector('#out').textContent = '모듈을 모르는 옛 브라우저예요.';
</script>`,
    attrs: [['nomodule', '모듈을 아는 브라우저에서는 실행하지 않아요. 값 없이 적어요']],
    see: ['script', 'attr-async', 'attr-defer', 'js:module-script', 'noscript', 'js:import'],
    kw: '노모듈 옛날 브라우저 구형 브라우저 대비 레거시 번들 폴리필 module nomodule 짝 모듈 미지원',
    mdn: 'Web/HTML/Element/script#nomodule',
  },
  {
    id: 'attr-step', name: 'step', ko: '값의 간격', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'number, range, date, time 같은 input 태그에서 값이 몇씩 건너뛸지 정해요. 칸 옆의 화살표나 위아래 키를 누르면 그만큼 오르내려요.',
    pro: '간격은 min 에서부터 세고, min 이 없으면 value 속성의 값에서부터 세요. 그 줄에 맞지 않는 값은 stepMismatch 로 검사에 걸리고, 크롬은 가장 가까운 두 값을 알려 줘요. 화살표 키와 stepUp() 은 맞지 않는 값에서도 줄에 맞는 다음 값으로 가요. 단위는 칸마다 달라서 date 는 날, time 은 초예요. 0, 음수, 숫자가 아닌 값은 무시하고 초깃값을 써요. any 면 간격을 따지지 않지만, 이때 stepUp() 은 오류를 내요. range 는 값을 가장 가까운 줄로 옮겨요.',
    tips: ['min="0.2" step="0.5" 면 0.2, 0.7, 1.2 처럼 min 에서부터 센 값만 맞아요.', '처음 value 가 줄에 맞지 않으면 사용자가 손대기 전부터 :invalid 예요.', 'time 에 step="1" 을 적으면 초까지 골라요. 안 적으면 60초라서 분까지만 골라요.'],
    code: `<form action="#">
  <label for="km">거리 (0.5 km 씩)</label>
  <input type="number" id="km" name="km" min="0" step="0.5" value="1.3">
  <label for="day">떠나는 날 (월요일만)</label>
  <input type="date" id="day" name="day" min="2026-12-07" step="7">
  <label for="at">떠나는 시각 (초까지)</label>
  <input type="time" id="at" name="at" step="1" value="09:30:15">
  <button type="submit">보내기</button>
</form>`,
    css: `label { display: block; }
input:invalid { outline: 2px solid #b3400a; }`,
    attrs: [['숫자', '이만큼씩 건너뛰어요. 칸에 따라 단위가 달라요', '1 · 0.5 · 900'], ['any', '간격을 따지지 않아요'], ['date 의 step', '며칠씩 건너뛸지', '7'], ['time 의 step', '몇 초씩 건너뛸지 (초깃값 60)', '1 · 900']],
    see: ['attr-min-max', 'input-number', 'input-range', 'input-time', 'css:valid', 'js:constraint-validation'],
    kw: '스텝 간격 단위 증감 소수 입력 0.1 단위 30분 단위 stepUp stepDown stepMismatch 화살표 키',
    mdn: 'Web/HTML/Attributes/step',
  },
  {
    id: 'attr-minlength', name: 'minlength', ko: '가장 적은 글자 수', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'input 과 textarea 태그에 적어야 하는 글자 수의 아래 한계를 정해요. 모자라면 폼을 보낼 때 브라우저가 막아요.',
    pro: '사용자가 직접 고친 값만 검사해요. value 속성으로 미리 넣거나 JS 로 넣은 값은 짧아도 걸리지 않고 그대로 보내져요. 빈 값도 검사하지 않으니 꼭 받으려면 required 를 함께 적어요. 글자 수는 JS 문자열의 length 처럼 세어서, 한글 한 글자는 1 이고 이모지는 2 가 되기도 해요. 걸린 칸은 validity.tooShort 가 true 이고 :invalid 에 맞아요. text, search, url, tel, email, password 칸과 textarea 에 써요.',
    tips: ['미리 채운 값은 짧아도 그대로 보내져요. 서버에서도 길이를 다시 검사해요.', ':invalid 는 적는 도중에도 바로 붙어요. 다 적은 뒤에 알리려면 :user-invalid 로 꾸며요.', 'maxlength 는 적는 것부터 막지만, minlength 는 보낼 때만 막아요.'],
    code: `<form action="#">
  <label for="nick">별명 (네 글자부터)</label>
  <input id="nick" name="nick" minlength="4" value="봄">
  <p>미리 넣은 ‘봄’ 은 한 글자지만 걸리지 않아요. 한 글자를 더 적어 보세요.</p>
  <button type="submit">보내기</button>
</form>`,
    css: 'input:invalid { outline: 2px solid #b3400a; }',
    attrs: [['숫자', '보낼 때 있어야 하는 가장 적은 글자 수', '4']],
    see: ['attr-maxlength', 'attr-required', 'attr-pattern', 'css:user-invalid', 'js:constraint-validation', 'idea-form-validation'],
    kw: '최소 글자 수 최소 길이 글자수 제한 민렝스 tooShort 짧은 입력 막기 비밀번호길이',
    mdn: 'Web/HTML/Attributes/minlength',
  },
  {
    id: 'attr-rowspan', name: 'rowspan', ko: '아래로 칸 합치기', cat: 'eattr', lv: 2, kind: 'attr',
    easy: '표의 td 와 th 태그에서 한 칸이 아래로 몇 줄을 차지할지 정해요. 같은 값이 여러 줄에 걸칠 때 칸을 하나로 합쳐요.',
    pro: '합친 칸은 그 칸이 든 묶음(thead, tbody, tfoot) 안에서만 늘어나요. 적은 수가 묶음에 남은 줄보다 많으면 묶음 끝에서 잘려서, 다음 tbody 나 tfoot 으로 넘어가지 않아요. 아래 줄에서는 합친 칸이 차지한 자리만큼 td 를 빼고 적어요. 0 은 그 묶음의 끝까지라는 뜻이에요. 사파리는 18.4 부터 그렇게 다루고, 그 전에는 1 로 봤어요. 65534 보다 크면 65534 로 봐요.',
    tips: ['묶음을 넘어 합쳐야 하면 두 tbody 를 하나로 합쳐요. rowspan 을 크게 적어도 넘어가지 않아요.', '아래 줄의 td 를 빼지 않으면 칸이 오른쪽으로 밀려 표가 깨져요.', '묶음 전체의 제목 칸이면 th 에 scope="rowgroup" 을 함께 적어요.'],
    code: `<table>
  <tbody>
    <tr><th rowspan="3" scope="rowgroup">제주</th><td>월</td><td>비</td></tr>
    <tr><td>화</td><td>흐림</td></tr>
    <tr><td>수</td><td>맑음</td></tr>
  </tbody>
  <tbody>
    <tr><th rowspan="3" scope="rowgroup">부산</th><td>월</td><td>맑음</td></tr>
    <tr><td>화</td><td>비</td></tr>
  </tbody>
  <tfoot>
    <tr><td colspan="3">부산은 3줄을 적었지만 tbody 끝에서 잘려요.</td></tr>
  </tfoot>
</table>`,
    css: `table { border-collapse: collapse; }
th, td {
  border: 1px solid #7b88d9;
  padding: 4px 12px;
}`,
    attrs: [['숫자', '아래로 차지할 줄 수 (초깃값 1)', '2 · 3'], ['0', '그 묶음의 끝까지 (사파리는 18.4 부터)']],
    see: ['attr-colspan', 'td', 'th', 'tbody', 'attr-scope', 'idea-table-a11y', 'make-timetable'],
    kw: '로우스팬 행 병합 세로 병합 셀 병합 세로로 합치기 표 칸 합치기 rowspan 0 tbody 넘기',
    mdn: 'Web/HTML/Element/td#rowspan',
  },
  {
    id: 'attr-span', name: 'span', ko: '세로줄 몇 개 묶기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: '표의 col 과 colgroup 태그에서 그 태그 하나가 세로줄 몇 개를 맡을지 정해요. 여러 세로줄에 같은 바탕색이나 너비를 줄 때 써요.',
    pro: '초깃값은 1 이고 1 부터 1000 까지 적어요. 0 이나 숫자가 아닌 값은 1 로, 1000 보다 크면 1000 으로 봐요. 세로줄은 칸 수가 아니라 표의 눈금으로 세요. 그래서 colspan="2" 인 칸 하나는 세로줄 둘에 걸쳐요. colgroup 안에 col 이 있으면 colgroup 의 span 은 무시하고 col 들의 span 만 따져요. 세로줄에 먹는 CSS 는 background, border, width, visibility 뿐이에요.',
    tips: ['col 이 든 colgroup 에 span 을 함께 적으면 헷갈리기만 해요. 한쪽에만 적어요.', 'colspan 으로 합친 칸이 있으면 세로줄을 칸이 아니라 눈금으로 세어요.', 'JS 의 col.span 으로 읽고 바꿔요. 범위를 벗어난 값은 1 이나 1000 으로 맞춰져요.'],
    code: `<table>
  <colgroup>
    <col>
    <col span="2" class="temp">
  </colgroup>
  <tr><th rowspan="2">도시</th><th colspan="2">기온</th></tr>
  <tr><th>최저</th><th>최고</th></tr>
  <tr><td>서울</td><td>-3도</td><td>6도</td></tr>
  <tr><td>부산</td><td>2도</td><td>10도</td></tr>
</table>`,
    css: `table { border-collapse: collapse; }
th, td {
  border: 1px solid #7b88d9;
  padding: 4px 12px;
}
.temp { background: #dbe1ff; }`,
    attrs: [['숫자', '맡을 세로줄 수 (초깃값 1, 1000 까지)', '2']],
    see: ['col', 'colgroup', 'attr-colspan', 'table', 'css:table-layout'],
    kw: '스팬 열 묶기 열 그룹 세로줄 묶음 열 배경색 열 너비 column span col span',
    mdn: 'Web/HTML/Element/col#span',
  },
  {
    id: 'attr-abbr', name: 'abbr', ko: '머리 칸의 짧은 이름', cat: 'eattr', lv: 3, kind: 'attr',
    easy: '표의 th 태그에 그 머리 칸을 짧게 부를 이름을 적어요. 화면에는 보이지 않고, 화면 낭독기 같은 프로그램이 칸을 읽을 때 쓸 수 있어요.',
    pro: '다른 칸을 읽으면서 이 머리 칸을 덧붙여 말할 때, 긴 글 대신 쓰라고 적어 두는 이름이에요. 꼭 줄임말이 아니어도 돼서, 다르게 부르는 말이나 풀어 쓴 말도 적을 수 있어요. 실제로 이 이름을 읽어 주는지는 화면 낭독기마다 달라요. td 의 abbr 은 이제는 쓰지 않아요. 글 속의 줄임말을 풀어 주는 abbr 태그와는 다른 것이에요.',
    tips: ['화면에 보이지 않으니, 사람에게 꼭 알려야 할 말은 머리 칸의 글에 적어요.', '머리 칸의 글 자체를 짧게 줄일 수 있으면 그 편이 더 나아요.', 'CSS 의 th[abbr] 선택자로 abbr 이 붙은 칸만 고를 수 있어요.'],
    code: `<table>
  <tr>
    <th scope="col">도시</th>
    <th scope="col" abbr="최저">아침 최저 기온 (섭씨)</th>
    <th scope="col" abbr="최고">낮 최고 기온 (섭씨)</th>
  </tr>
  <tr><th scope="row">서울</th><td>-3도</td><td>6도</td></tr>
  <tr><th scope="row">부산</th><td>2도</td><td>10도</td></tr>
</table>`,
    css: `table { border-collapse: collapse; }
th, td {
  border: 1px solid #7b88d9;
  padding: 4px 12px;
}`,
    attrs: [['짧은 이름', '다른 곳에서 이 머리 칸을 부를 때 쓸 말', '최저 · 최고']],
    see: ['th', 'attr-scope', 'attr-headers', 'idea-table-a11y', 'abbr', 'idea-a11y'],
    kw: '애브 머리글 줄임 이름 헤더 줄임말 표 제목 칸 짧게 접근성 스크린 리더',
    mdn: 'Web/HTML/Element/th#abbr',
  },
  {
    id: 'attr-formmethod', name: 'formmethod · formenctype · formtarget · formnovalidate', ko: '단추마다 보내는 방식', cat: 'eattr', lv: 3, kind: 'attr',
    easy: '폼 안의 보내기 단추에 적으면, 그 단추로 보낼 때만 보내는 방식, 담는 꼴, 결과를 열 곳, 검사할지를 바꿔요. 한 폼에서 단추마다 다르게 보낼 수 있어요.',
    pro: 'formmethod 는 get, post, dialog 가운데 하나이고, 안 적으면 폼의 method 를, 모르는 값이면 get 을 써요. dialog 는 보내지 않고 둘러싼 dialog 를 닫으며 단추의 value 를 returnValue 로 넘겨요. 둘러싼 dialog 가 없으면 아무 일도 없어요. dialog 로 닫을 때도 검사가 먼저 돌아서, 빈 필수 칸이 있으면 닫히지 않아요. formenctype 은 post 로 보낼 때만 듣고, formtarget 은 결과를 열 곳을 정해요. formnovalidate 는 이 단추로 보낼 때 검사를 건너뛰어요.',
    tips: ['닫기 단추에서 formnovalidate 를 빼면, 필수 칸이 빈 채로는 창이 닫히지 않아요.', 'submit 이벤트의 e.submitter 로 어느 단추를 눌렀는지 알아요. dialog 로 닫을 때도 이벤트가 와요.', 'JS 의 button.formMethod 는 속성이 없으면 빈 글자예요. 그때는 form.method 가 실제 방식이에요.'],
    code: `<dialog open aria-label="도시 찾기">
  <form action="#" method="post">
    <label for="city">가고 싶은 도시</label>
    <input id="city" name="city" required>
    <button type="submit">저장</button>
    <button type="submit" formmethod="get">찾기</button>
    <button type="submit" formmethod="dialog" formnovalidate
      value="cancel">닫기</button>
  </form>
</dialog>
<p id="out"></p>
<script>
  const form = document.querySelector('form');
  form.addEventListener('submit', (e) => {
    const how = e.submitter.formMethod || form.method;
    const out = document.querySelector('#out');
    out.textContent = \`\${e.submitter.textContent} 단추로 보내는 방식: \${how}\`;
    if (how !== 'dialog') e.preventDefault();
  });
</script>`,
    attrs: [['formmethod', '이 단추로 보낼 방식', 'get · post · dialog'], ['formenctype', 'post 로 보낼 때 담는 꼴', 'multipart/form-data'], ['formtarget', '결과를 열 곳', '_blank · _self'], ['formnovalidate', '이 단추로 보낼 때는 검사를 건너뛰어요']],
    see: ['attr-formaction', 'attr-method', 'attr-novalidate', 'dialog', 'button', 'js:event-submit', 'make-modal'],
    kw: '폼메서드 버튼별 전송 방식 단추마다 다르게 보내기 formenctype formtarget formnovalidate 대화 상자 닫기 단추 검사 건너뛰기 submitter returnValue',
    mdn: 'Web/HTML/Element/button#formmethod',
  },
  {
    id: 'attr-details-name', name: 'name', ko: '하나만 펼치는 묶음', cat: 'eattr', lv: 2, kind: 'attr', since: 2024,
    easy: 'details 태그 여러 개에 같은 name 을 적으면 한 묶음이 돼요. 한 번에 하나만 펼쳐져서, 하나를 열면 열려 있던 것이 저절로 닫혀요.',
    pro: '같은 문서, 또는 같은 그림자 루트 안에서 name 이 같은 details 가 한 묶음이고, form 은 따지지 않아요. 처음부터 open 을 여럿 적으면 읽으면서 맨 앞의 것만 남고 나머지는 닫혀요. JS 로 open 을 켜도 같은 묶음의 열린 것이 닫히고, 닫힌 쪽에도 toggle 이벤트가 일어나요. 모두 닫는 것은 막지 않아요. JS 로 name 을 바꿔 열린 것이 있는 묶음에 넣으면, 바꾼 쪽이 닫혀요.',
    tips: ['라디오 단추와 달리 화살표 키로 옮겨 다니지 않아요. 탭 키로 하나씩 가요.', '모두 닫힌 상태도 될 수 있어요. 늘 하나가 열려 있어야 하면 탭 목록(tablist)을 만들어요.', '서로 견주어 읽어야 하는 내용은 묶지 않아요. 하나를 열면 다른 것이 닫혀 불편해요.'],
    code: `<details name="day" open>
  <summary>첫째 날: 서울</summary>
  <p>경복궁을 걷고, 저녁에는 한강에서 쉬어요.</p>
</details>
<details name="day">
  <summary>둘째 날: 부산</summary>
  <p>해운대에서 바다를 보고, 시장에 가요.</p>
</details>
<details name="day">
  <summary>셋째 날: 제주</summary>
  <p>비가 오면 박물관에, 맑으면 오름에 올라요.</p>
</details>`,
    css: 'details[open] > summary { color: #3451c6; }',
    attrs: [['이름', '같은 이름끼리 한 묶음이 돼요', 'day']],
    see: ['details', 'summary', 'attr-open', 'attr-name', 'js:event-toggle', 'css:details-content'],
    kw: '아코디언 하나만 열기 하나만 펼치기 배타적 details name exclusive accordion 디테일 묶음 접기 펼치기',
    mdn: 'Web/HTML/Element/details#name',
  },
  {
    id: 'attr-closedby', name: 'closedby', ko: '대화 상자 닫는 방법', cat: 'eattr', lv: 3, since: 2026, kind: 'attr',
    easy: 'dialog 태그를 사용자가 어떻게 닫을 수 있는지 정해요. 창 바깥을 눌러도 닫히게 하거나, Esc 키로도 닫히지 않게 할 수 있어요.',
    pro: '값은 셋이에요. any 는 Esc 키나 휴대폰의 뒤로 가기 같은 닫기 요청에도, 창 바깥을 누를 때도 닫혀요. closerequest 는 닫기 요청에만 닫히고, none 은 둘 다 아니라서 단추나 코드로만 닫아요. 안 적으면 showModal() 로 연 창은 closerequest, 그냥 연 창은 none 처럼 굴어요. JS 의 dialog.closedBy 는 지금 실제로 쓰는 값을 알려 줘요. 크롬 134, 파이어폭스 141 에 이어 사파리도 27.3(2026년 12월)부터 지원해요. 모르는 브라우저는 속성이 없는 것처럼 굴어요.',
    tips: ['none 으로 둔 창에는 닫는 단추를 꼭 넣어요. 키보드만 쓰는 사람이 갇히지 않게요.', '적던 글이 사라질 수 있는 폼 창에는 any 를 피해요. 바깥을 잘못 눌러도 닫혀요.', '사파리 27.2 까지는 이 속성을 몰라요. 거기서는 none 이어도 Esc 로 닫혀요.'],
    code: `<button type="button" commandfor="tip" command="show-modal">날씨 팁</button>
<button type="button" commandfor="storm" command="show-modal">태풍 알림</button>
<dialog id="tip" closedby="any" aria-label="날씨 팁">
  <p>바깥을 누르거나 Esc 를 눌러도 닫혀요.</p>
</dialog>
<dialog id="storm" closedby="none" aria-label="태풍 알림">
  <p>태풍이 와요. 확인을 눌러야 닫혀요.</p>
  <button type="button" commandfor="storm" command="close">확인</button>
</dialog>
<p id="note"></p>
<script>
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    document.querySelector('#note').textContent =
      '이 브라우저는 아직 closedby 를 지원하지 않아요.';
  }
</script>`,
    attrs: [['any', '닫기 요청에도, 창 바깥을 누를 때도 닫혀요'], ['closerequest', 'Esc 키 같은 닫기 요청에만 닫혀요 (모달 창의 기본)'], ['none', '사용자가 닫을 수 없어요. 단추나 코드로만 닫아요 (모달이 아닌 창의 기본)']],
    see: ['dialog', 'attr-command', 'attr-open', 'js:dialog-show-modal', 'css:backdrop', 'js:event-dialog-close'],
    kw: '클로즈드바이 대화 상자 닫기 바깥 클릭으로 닫기 light dismiss 라이트 디스미스 Esc 막기 모달 닫기 방지 closedBy',
    mdn: 'Web/HTML/Element/dialog#closedby',
  },
  {
    id: 'attr-command', name: 'command · commandfor', ko: '단추에 명령 잇기', cat: 'eattr', lv: 3, kind: 'attr', since: 2025,
    easy: 'button 태그의 commandfor 에 대상 요소의 id 를, command 에 할 일을 적으면 JS 없이 대화 상자나 팝오버를 열고 닫아요.',
    pro: '정해진 명령은 dialog 의 show-modal, close, request-close 와 팝오버의 toggle-popover, show-popover, hide-popover 예요. -- 로 시작하는 이름은 직접 만드는 명령이라, 대상에 command 이벤트만 일어나요. e.command 로 이름을 읽어 JS 로 처리해요. 이 이벤트를 preventDefault() 로 막으면 정해진 동작도 멈춰요. close 는 단추의 value 를 returnValue 로 넘겨요. 폼 안에서 type 을 안 적은 명령 단추는 보내지도 명령하지도 않아요.',
    tips: ['폼 안의 명령 단추에는 type="button" 을 꼭 적어요. 안 적으면 눌러도 아무 일이 없어요.', '직접 만드는 명령은 --up 처럼 -- 로 시작해요. 그 밖의 모르는 이름은 무시돼요.', 'popovertarget 보다 나중에 생긴 방법이에요. 팝오버뿐 아니라 dialog 도 다뤄요.'],
    code: `<button type="button" commandfor="trip" command="show-modal">여행 계획</button>
<dialog id="trip" aria-label="여행 계획">
  <p>제주에서 사흘을 묵어요.</p>
  <button type="button" commandfor="trip" command="close">닫기</button>
</dialog>
<p>
  <button type="button" commandfor="temp" command="--up">기온 올리기</button>
  <output id="temp">18</output>도
</p>
<script>
  const temp = document.querySelector('#temp');
  temp.addEventListener('command', (e) => {
    if (e.command === '--up') temp.value = Number(temp.value) + 1;
  });
</script>`,
    attrs: [['commandfor', '명령을 받을 요소의 id', 'trip'], ['show-modal · close · request-close', 'dialog 를 모달로 열고, 닫고, 닫기를 요청해요'], ['toggle-popover · show-popover · hide-popover', '팝오버를 토글하고, 열고, 닫아요'], ['--이름', '직접 만드는 명령. 대상에 command 이벤트만 일어나요', '--up']],
    see: ['attr-popovertarget', 'dialog', 'attr-popover', 'button', 'js:dialog-show-modal', 'attr-closedby'],
    kw: '커맨드 커맨드포 invoker commands 인보커 JS 없이 대화 상자 열기 팝오버 열기 command 이벤트 사용자 명령 단추 동작 commandForElement',
    mdn: 'Web/HTML/Element/button#command',
  },
  {
    id: 'attr-shadowroot-options', name: 'shadowrootclonable · shadowrootdelegatesfocus · shadowrootserializable', ko: '그림자 루트 설정', cat: 'eattr', lv: 3, kind: 'attr', since: 2024,
    easy: 'template 태그로 그림자 DOM 을 만들 때, 복사하면 따라갈지, 초점을 안쪽으로 넘길지, HTML 로 꺼낼 때 함께 나올지를 정해요.',
    pro: '셋 다 값 없이 이름만 적고, shadowrootmode 가 있는 template 에서만 들어요. clonable 이면 cloneNode() 로 호스트를 복사할 때 그림자 루트도 함께 복사돼요. delegatesfocus 면 호스트를 focus() 하거나 안쪽의 초점이 없는 곳을 누를 때 안쪽 첫 칸으로 초점이 가요. serializable 이면 getHTML({ serializableShadowRoots: true }) 결과에 그림자 루트가 template 으로 나와요. JS 의 attachShadow() 옵션 clonable, delegatesFocus, serializable 과 같아요.',
    tips: ['clonable 이 없으면 cloneNode() 로 만든 사본에는 그림자 DOM 이 없어서 내용이 비어 보여요.', 'innerHTML 은 그림자 루트를 늘 빼요. getHTML() 도 serializableShadowRoots 옵션을 줘야 꺼내요.', '안쪽에 초점이 있을 때 호스트에 테두리를 그리려면 :focus-within 을 써요.'],
    code: `<weather-card>
  <template shadowrootmode="open"
    shadowrootclonable
    shadowrootdelegatesfocus
    shadowrootserializable>
    <p>제주의 날씨</p>
    <input value="비" aria-label="날씨">
  </template>
</weather-card>
<p id="out"></p>
<script>
  const card = document.querySelector('weather-card');
  const copy = card.cloneNode(true);
  const html = card.getHTML({ serializableShadowRoots: true });
  document.querySelector('#out').textContent =
    \`사본의 그림자 루트: \${copy.shadowRoot ? '있어요' : '없어요'}, \` +
    \`getHTML 에 template: \${html.includes('<template') ? '나와요' : '없어요'}\`;
</script>`,
    css: `weather-card {
  display: block;
  padding: 8px;
}
weather-card:focus-within {
  outline: 2px solid #3451c6;
}`,
    attrs: [['shadowrootclonable', 'cloneNode() 로 복사할 때 그림자 루트도 복사해요'], ['shadowrootdelegatesfocus', '호스트가 받은 초점을 안쪽 첫 칸으로 넘겨요'], ['shadowrootserializable', 'getHTML() 이 그림자 루트를 꺼낼 수 있게 해요']],
    see: ['attr-shadowrootmode', 'template', 'idea-web-components', 'js:shadow-dom', 'js:clone-node', 'css:host'],
    kw: '섀도 루트 그림자 루트 선언형 섀도 돔 declarative shadow dom 복제 cloneNode getHTML 직렬화 포커스 위임 delegatesFocus clonable serializable',
    mdn: 'Web/HTML/Element/template#shadowrootclonable',
  },
  {
    id: 'attr-srclang', name: 'srclang · default', ko: '자막 언어와 기본 자막', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'track 태그에서 srclang 은 자막이 어느 나라 말인지 적고, default 는 사용자가 따로 고르지 않았을 때 켜 둘 자막을 정해요.',
    pro: '브라우저는 사용자의 자막 설정을 kind, srclang, label 과 견주어 켤 트랙을 골라요. default 는 사용자가 아무것도 고르지 않았을 때만 듣고, 사파리처럼 운영체제의 자막 설정을 따르는 브라우저는 default 가 있어도 켜지 않기도 해요. default 는 subtitles 와 captions 를 통틀어 하나, chapters 와 descriptions 도 하나씩만 적고, 여럿이면 앞의 것을 써요. metadata 에 적으면 화면에 보이지 않게(hidden) 읽어 들여요. 켜진 트랙의 mode 는 \'showing\' 이에요.',
    tips: ['srclang 에는 ko, en-US 같은 언어 태그를 적어요. kind 가 subtitles 면 srclang 은 꼭 적어요.', "default 는 바람일 뿐이에요. 꼭 켜야 하면 JS 로 그 트랙의 mode 를 'showing' 으로 바꿔요.", '같은 언어의 트랙이 둘이면 label 로 나눠요. 메뉴에는 label 이 보여요.'],
    code: `<!-- crossorigin: 이 실행 창은 출처가 따로라서 자막을 받으려고 적었어요 -->
<video src="jeju.mp4" poster="mountain.svg" controls width="320" crossorigin>
  <track kind="subtitles" src="jeju-en.vtt" srclang="en" label="English">
  <track kind="captions" src="jeju-ko.vtt" srclang="ko" label="한국어"
    default>
</video>
<p id="out"></p>
<script>
  setTimeout(() => {
    const on = [...document.querySelector('video').textTracks]
      .filter((t) => t.mode === 'showing')
      .map((t) => t.label);
    document.querySelector('#out').textContent =
      \`켜진 자막: \${on.join(', ') || '없음'}\`;
  }, 500);
</script>`,
    attrs: [['srclang', '자막의 언어 태그', 'ko · en · en-US'], ['default', '사용자가 고르지 않았을 때 켜 둘 트랙. 값 없이 적어요']],
    see: ['attr-kind', 'track', 'video', 'attr-lang', 'css:cue', 'js:media-element'],
    kw: '자막 언어 기본 자막 srclang default 트랙 자막 켜기 WebVTT 다국어 자막 textTracks mode showing',
    mdn: 'Web/HTML/Element/track#srclang',
  },
  {
    id: 'attr-dirname', name: 'dirname', ko: '글 방향도 함께 보내기', cat: 'eattr', lv: 3, kind: 'attr', since: 2023,
    easy: 'input 과 textarea 태그에 적으면, 폼을 보낼 때 적은 글이 왼쪽에서 쓰는 글(ltr)인지 오른쪽에서 쓰는 글(rtl)인지도 함께 보내요.',
    pro: 'dirname 에 적은 이름으로, 값이 ltr 이나 rtl 인 칸이 하나 더 보내져요. 보통 memo.dir 처럼 칸 이름 뒤에 .dir 을 붙여요. 적은 글에서 방향을 알아내려면 dir="auto" 를 함께 적어요. 없으면 글과 상관없이 칸이 물려받은 방향을 보내요. new FormData(form) 에도 이 값이 들어가요. 서버는 이 값을 보고 받은 글을 바른 방향으로 다시 보여 줄 수 있어요. 파이어폭스는 2023년에 나온 116 판부터 지원해요.',
    tips: ['dir="auto" 를 빼면 아랍어를 적어도 페이지의 방향(보통 ltr)을 보내요.', '아랍어, 히브리어처럼 오른쪽에서 쓰는 글을 받을 수 있는 칸에 적어요.', 'number, date 처럼 글이 아닌 값을 받는 칸에서는 듣지 않아요.'],
    code: `<form id="trip" action="#">
  <label for="memo">메모 (아랍어로 ‘비’)</label>
  <input id="memo" name="memo" dir="auto" dirname="memo.dir" value="مطر">
  <p id="out"></p>
</form>
<script>
  const form = document.querySelector('#trip');
  const show = () => {
    const pairs = [...new FormData(form)].map(([k, v]) => \`\${k}=\${v}\`);
    document.querySelector('#out').textContent = pairs.join(', ');
  };
  form.addEventListener('input', show);
  show();
</script>`,
    attrs: [['이름', '방향을 담아 보낼 칸의 이름', 'memo.dir']],
    see: ['attr-dir', 'attr-name', 'form', 'textarea', 'js:form-data', 'idea-i18n'],
    kw: '디어네임 글 방향 전송 텍스트 방향 rtl ltr 아랍어 히브리어 양방향 bidi 폼 전송 dir auto',
    mdn: 'Web/HTML/Attributes/dirname',
  },
  {
    id: 'attr-as', name: 'as', ko: '미리 받을 파일 종류', cat: 'eattr', lv: 3, kind: 'attr', since: 2021,
    easy: 'link 태그에 rel="preload" 로 파일을 미리 받을 때, 그 파일이 무엇(스타일, 그림, 글꼴 등)으로 쓰일지 알려 줘요.',
    pro: '값은 style, script, font, image, fetch, track 처럼 파일이 쓰일 곳이에요. preload 에 as 가 없거나 모르는 값이면 아무것도 미리 받지 않아요. as 는 받는 우선순위, 요청 헤더, 따를 CSP 규칙을 정해서, 나중에 쓰는 요청과 종류가 다르면 같은 파일을 두 번 받아요. font 와 fetch 는 CORS 로 받으니 crossorigin 을 함께 적어야 짝이 맞아요. rel="modulepreload" 는 as 를 안 적으면 script 로 봐요.',
    tips: ['as 를 빠뜨리면 미리 받지 않아요. 개발자 도구 콘솔의 경고를 확인해요.', 'fetch() 로 쓸 파일은 as="fetch" 에 crossorigin 까지 적어야 두 번 받지 않아요.', 'srcset 이 있는 그림은 href 대신 imagesrcset 과 imagesizes 로 미리 받아요.'],
    code: `<head>
  <link rel="preload" href="style.css" as="style">
  <link rel="preload" href="weather.svg" as="image">
  <link rel="preload" href="cities.json" as="fetch" crossorigin>
  <link rel="stylesheet" href="style.css">
</head>
<p class="file">오늘의 날씨</p>
<img src="weather.svg" alt="해와 구름" width="120" height="90">
<p id="out">제주의 날씨를 받는 중이에요.</p>
<script>
  const out = document.querySelector('#out');
  fetch('cities.json')
    .then((res) => res.json())
    .then((list) => {
      out.textContent = \`\${list[2].city}: \${list[2].weather}\`;
    });
</script>`,
    attrs: [['style · script', 'CSS 파일, JS 파일'], ['font', '글꼴 파일. crossorigin 을 꼭 함께 적어요'], ['image', '그림 파일'], ['fetch', 'fetch() 로 받을 파일. crossorigin 을 함께 적어요'], ['track', '자막 파일. 파이어폭스는 미리 받지 않아요']],
    see: ['link-preload', 'attr-crossorigin', 'attr-imagesrcset', 'attr-fetchpriority', 'idea-resource-hints', 'link'],
    kw: '애즈 preload as 미리 불러오기 프리로드 파일 종류 이중 다운로드 두 번 받기 crossorigin 폰트 미리 받기 modulepreload',
    mdn: 'Web/HTML/Element/link#as',
  },
  {
    id: 'attr-imagesrcset', name: 'imagesrcset · imagesizes', ko: '미리 받을 그림 후보', cat: 'eattr', lv: 3, kind: 'attr', since: 2023,
    easy: 'link 태그로 그림을 미리 받을 때, img 의 srcset 과 sizes 처럼 여러 후보를 적어 화면에 맞는 하나만 받게 해요.',
    pro: 'rel="preload" 에 as="image" 일 때만 들어요. 고르는 방법은 img 의 srcset, sizes 와 같아서, 값도 img 와 똑같이 적어야 미리 받은 파일을 그대로 써요. imagesrcset 을 아는 브라우저는 후보 가운데서 고르고, 모르는 브라우저는 href 를 받아요. CSS 배경이나 JS 가 늦게 넣는 큰 첫 화면 그림처럼, 브라우저가 늦게 알게 되는 그림을 앞당길 때 써요.',
    tips: ['img 와 값이 하나라도 다르면 같은 그림을 두 번 받을 수 있어요. 둘을 같이 고쳐요.', '화면 너비에 따라 다른 그림을 쓰는 picture 라면, link 마다 media 를 적어 나눠요.', '첫 화면의 큰 그림 하나에만 써요. 여기저기 쓰면 오히려 다른 파일이 늦어져요.'],
    code: `<head>
  <link rel="preload" as="image"
    imagesrcset="weather.svg 320w, mountain.svg 1280w"
    imagesizes="(max-width: 600px) 100vw, 400px">
</head>
<img src="weather.svg"
  srcset="weather.svg 320w, mountain.svg 1280w"
  sizes="(max-width: 600px) 100vw, 400px"
  alt="여행 그림" width="400">`,
    css: `img {
  max-width: 100%;
  height: auto;
}`,
    attrs: [['imagesrcset', 'img 의 srcset 과 같은 꼴의 후보 목록', 'a.jpg 480w, b.jpg 960w'], ['imagesizes', 'img 의 sizes 와 같은 꼴의 너비', '(max-width: 600px) 100vw, 400px']],
    see: ['link-preload', 'attr-as', 'attr-srcset', 'attr-sizes', 'attr-fetchpriority', 'idea-responsive-images'],
    kw: '이미지 소스셋 이미지사이즈 반응형 이미지 미리 받기 preload 이미지 srcset 프리로드 LCP 첫 화면 그림',
    mdn: 'Web/HTML/Element/link#imagesrcset',
  },
  {
    id: 'attr-blocking', name: 'blocking', ko: '첫 화면 미루기', cat: 'eattr', lv: 3, kind: 'attr', since: 2026,
    easy: 'head 안의 script, link, style 태그에 blocking="render" 를 적으면, 그 파일이 준비될 때까지 페이지를 화면에 그리지 않고 기다려요.',
    pro: '값은 지금 render 하나예요. body 를 읽기 전에 head 에 넣은 요소에만 듣고, 그 뒤에 넣은 요소에는 아무 일도 없어요. async 나 defer 스크립트에 적으면 그 스크립트가 실행될 때까지 첫 화면을 미뤄서, 화면이 바뀌며 깜빡이는 일을 막아요. link rel="expect" href="#id" 에 적으면 그 id 의 요소를 읽을 때까지 그리기를 미뤄요. 크롬은 105, 사파리는 18.2, 파이어폭스는 2026년 12월에 나온 162 판부터 지원해요.',
    tips: ['첫 화면이 그만큼 늦어져요. 꼭 필요한 작은 파일에만 적어요.', 'body 안에 적거나 JS 로 나중에 넣은 요소에서는 아무 일도 없어요.', '실행 차례는 바꾸지 않아요. defer 스크립트는 그대로 문서를 다 읽은 뒤에 실행돼요.'],
    code: `<head>
  <script defer src="count.js" data-who="render" blocking="render"></script>
  <link rel="expect" href="#list" blocking="render">
</head>
<body>
  <ul id="list">
    <li>우산</li>
    <li>충전기</li>
  </ul>
</body>`,
    attrs: [['render', '준비될 때까지 화면 그리기를 미뤄요']],
    see: ['script', 'attr-async', 'attr-defer', 'link', 'style', 'css:at-view-transition', 'link-expect'],
    kw: '블로킹 렌더 블로킹 render blocking 첫 화면 깜빡임 FOUC 그리기 미루기 rel expect 화면 전환',
    mdn: 'Web/HTML/Element/script#blocking',
  },
  {
    id: 'attr-ping', name: 'ping', ko: '링크 누름 알리기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'a 태그에 주소를 적어 두면, 사람이 그 링크를 눌러 이동할 때 브라우저가 그 주소로 짧은 알림을 따로 보내요. 어느 링크를 눌렀는지 셀 때 써요.',
    pro: '띄어쓰기로 나눈 주소마다 본문이 PING 인 POST 요청을 하나씩 보내요. 요청의 Ping-To 머리글에는 이동할 주소가 담기고, 경우에 따라 Ping-From 에 지금 페이지의 주소가 담겨요. 알림을 기다리지 않고 바로 이동해서, 세는 주소를 거쳐 돌려보내는 방법보다 빨라요. area 태그에도 써요. 크롬과 사파리는 보내지만, 파이어폭스는 browser.send_pings 설정을 켜지 않으면 보내지 않아요.',
    tips: ['파이어폭스는 기본으로 보내지 않아요. 꼭 세어야 하면 다른 방법도 함께 써요.', '알림 주소에 ?link=jeju 처럼 어느 링크인지 적어 두면 세기 쉬워요.', '광고 막기 도구나 개인정보 설정이 알림을 막기도 해요. 정확한 수로 믿지 않아요.'],
    code: `<p>링크를 누르면 이동하면서 /count 에 알림이 따로 가요.</p>
<a href="jeju.html" ping="/count?link=jeju">제주 날씨 보기</a>
<a href="busan.html" ping="/count?link=busan /stats">부산 날씨 보기</a>`,
    attrs: [['주소', '알림을 보낼 곳. 띄어쓰기로 나눠 여럿 적어요', '/count?link=jeju /stats']],
    see: ['a', 'attr-href', 'area', 'js:send-beacon', 'idea-link-safety', 'attr-referrerpolicy'],
    kw: '핑 링크 클릭 추적 클릭 수 세기 하이퍼링크 감사 hyperlink auditing Ping-To Ping-From sendBeacon',
    mdn: 'Web/HTML/Element/a#ping',
  },
] satisfies HtmlEntry[]

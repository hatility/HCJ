// 입력 칸 종류: input 은 type 에 따라 모양과 하는 일이 달라져요
import type { HtmlEntry } from '../../types'
import { PIC } from '../stage'

export default [
  {
    id: 'input-text', name: 'type="text"', ko: '한 줄 글자 칸', cat: 'input', lv: 1, kind: 'input', box: 'inline', void: true,
    easy: '한 줄짜리 글자를 적는 칸이에요. 이름이나 제목처럼 짧은 글을 받을 때 써요. type 을 안 적어도 이 칸이 돼요.',
    pro: 'type 의 초깃값이라서 type 을 빼거나 모르는 값을 적으면 text 가 돼요. 값에 줄바꿈은 들어가지 않아요. maxlength 와 minlength 로 길이를, pattern 으로 꼴을 검사해요. 휴대폰에서 뜨는 자판은 inputmode 로, 자동 완성은 autocomplete 로 따로 정해요.',
    tips: ['placeholder 는 label 을 대신하지 못해요. 적기 시작하면 사라져요.', '이메일, 전화번호, 숫자는 알맞은 type 을 쓰면 휴대폰 자판이 그에 맞게 떠요.', '여러 줄을 받으려면 textarea 를 써요.'],
    code: `<label for="nick">별명</label>
<input type="text" id="nick" name="nick" maxlength="10" placeholder="예: 하늘">`,
    attrs: [['value', '칸에 든 글자'], ['placeholder', '비어 있을 때 보이는 도움말'], ['maxlength · minlength', '글자 수의 범위', '10'], ['pattern', '맞아야 하는 꼴 (정규식)', '[가-힣]+'], ['autocomplete', '자동 완성의 종류', 'name · nickname · off'], ['size', '칸의 너비 (글자 수)', '20']],
    parent: ['label', 'form', 'p'], role: 'textbox',
    see: ['input', 'textarea', 'label', 'attr-placeholder', 'attr-maxlength', 'attr-pattern'],
    kw: '텍스트 입력창 텍스트 박스 문자 입력',
  },
  {
    id: 'input-password', name: 'type="password"', ko: '비밀번호 칸', cat: 'input', lv: 1, kind: 'input', box: 'inline', void: true,
    easy: '적은 글자가 점으로 가려져서 옆 사람이 볼 수 없는 칸이에요. 비밀번호를 받을 때 써요.',
    pro: '화면에서만 가릴 뿐 값은 암호로 바뀌지 않고 그대로 보내져요. 그래서 HTTPS 에서 method="post" 로 보내야 해요. autocomplete 에 current-password(로그인)나 new-password(가입, 바꾸기)를 적어요. 그러면 비밀번호 관리 프로그램이 알맞게 채우거나 새로 만들어 줘요. 글자 칸이지만 암묵적 ARIA 역할은 없어요.',
    tips: ['가려질 뿐 암호화되지는 않아요. HTTPS 가 아닌 곳에서는 받지 않아요.', '붙여넣기를 막지 않아요. 비밀번호 관리 프로그램을 쓰는 사람이 불편해져요.', '가입 화면에는 autocomplete="new-password", 로그인 화면에는 "current-password" 를 적어요.'],
    code: `<form action="#" method="post">
  <label for="pw">비밀번호</label>
  <input type="password" id="pw" name="pw" minlength="8"
    autocomplete="current-password" required>
  <button type="submit">들어가기</button>
</form>`,
    attrs: [['autocomplete', '자동 완성의 종류', 'current-password · new-password'], ['minlength · maxlength', '글자 수의 범위', '8'], ['required', '비워 두면 보낼 수 없어요'], ['pattern', '맞아야 하는 꼴 (정규식)']],
    parent: ['label', 'form', 'p'], role: '없음',
    see: ['input-text', 'form', 'attr-autocomplete', 'attr-maxlength', 'attr-required'],
    kw: '비밀번호 패스워드 비번 별표 마스킹 pw',
  },
  {
    id: 'input-email', name: 'type="email"', ko: '이메일 칸', cat: 'input', lv: 2, kind: 'input', box: 'inline', void: true,
    easy: '이메일 주소를 적는 칸이에요. 휴대폰에서는 @ 가 있는 자판이 뜨고, 주소 꼴이 아니면 보낼 때 브라우저가 알려 줘요.',
    pro: '보낼 때 값이 이메일 주소 꼴인지 브라우저가 검사해요. 검사가 느슨해서 a@b 처럼 점이 없는 주소도 통과하니, 더 깐깐하게 보려면 pattern 을 더해요. 값의 앞뒤 공백은 저절로 빠져요. multiple 을 적으면 쉼표로 나눈 여러 주소를 받아요.',
    tips: ['꼴만 볼 뿐 진짜 있는 주소인지는 몰라요. 확인 메일을 보내서 알아봐요.', 'autocomplete="email" 을 적으면 브라우저가 저장해 둔 주소를 채워 줘요.', '빈 칸은 검사를 통과해요. 꼭 받아야 하면 required 를 적어요.'],
    code: `<form action="#">
  <label for="mail">이메일</label>
  <input type="email" id="mail" name="mail" autocomplete="email" required>
  <button type="submit">소식 받기</button>
</form>`,
    attrs: [['multiple', '쉼표로 나눠 여러 주소를 받아요'], ['autocomplete', '자동 완성의 종류', 'email'], ['required', '비워 두면 보낼 수 없어요'], ['pattern', '더 깐깐하게 볼 꼴 (정규식)'], ['placeholder', '비어 있을 때 보이는 도움말', 'name@example.com']],
    parent: ['label', 'form', 'p'], role: 'textbox',
    see: ['input-text', 'input-tel', 'input-url', 'attr-required', 'attr-pattern', 'attr-autocomplete'],
    kw: '이메일 골뱅이 전자 우편 e-mail 지메일',
  },
  {
    id: 'input-number', name: 'type="number"', ko: '숫자 칸', cat: 'input', lv: 2, kind: 'input', box: 'inline', void: true,
    easy: '숫자를 적는 칸이에요. 옆의 작은 화살표나 키보드의 위아래 키로 값을 올리고 내릴 수 있고, 휴대폰에서는 숫자 자판이 떠요.',
    pro: 'min, max, step 으로 범위와 간격을 정하고, 어긋나면 보낼 때 브라우저가 막아요. step 의 초깃값이 1 이라서 소수를 받으려면 step="0.1" 이나 step="any" 를 적어요. value 는 문자열이고, 숫자로 읽을 수 없는 것이 적혀 있으면 빈 문자열이 돼요. 숫자로 바로 받으려면 JS 의 valueAsNumber 를 써요. 1e3 처럼 지수를 쓴 꼴도 숫자로 쳐요. 칸 옆의 작은 화살표는 CSS 로 없애요. 크롬과 사파리에서는 ::-webkit-inner-spin-button 에 appearance: none 을, 파이어폭스에서는 input 에 appearance: textfield 를 줘요.',
    tips: ['전화번호나 우편번호처럼 셈하지 않는 숫자에는 쓰지 않아요. text 에 inputmode="numeric" 을 써요.', 'JS 에서 value 는 문자열이에요. 더하기 전에 숫자로 바꿔요.', 'step 을 안 적으면 간격이 1 이라서 1.5 같은 소수는 검사에 걸려요.'],
    code: `<form action="#">
  <label for="days">머무는 날</label>
  <input type="number" id="days" name="days" value="2" min="1" max="10">
  <button type="submit">다음</button>
</form>`,
    attrs: [['min · max', '넣을 수 있는 범위', '1 · 10'], ['step', '올리고 내리는 간격', '1 · 0.1 · any'], ['value', '칸에 든 숫자'], ['placeholder', '비어 있을 때 보이는 도움말']],
    parent: ['label', 'form', 'p'], role: 'spinbutton',
    see: ['input-range', 'input-tel', 'output', 'attr-min-max', 'attr-inputmode', 'js:number-convert', 'role-spinbutton'],
    kw: '숫자만 입력 넘버 수량 개수 나이 스피너 증감 숫자 화살표 없애기 위아래 화살표 webkit-inner-spin-button webkit-outer-spin-button',
  },
  {
    id: 'input-tel', name: 'type="tel"', ko: '전화번호 칸', cat: 'input', lv: 2, kind: 'input', box: 'inline', void: true,
    easy: '전화번호를 적는 칸이에요. 휴대폰에서 누르면 전화 걸 때 쓰는 숫자판이 떠요.',
    pro: '나라마다 전화번호 꼴이 달라서 브라우저는 아무 검사도 하지 않아요. 글자를 적어도 통과하니 꼴을 맞추려면 pattern 을 적어요. 값은 하이픈과 맨 앞의 0 을 그대로 둔 문자열이에요. 그래서 전화번호는 number 가 아니라 tel 로 받아요. autocomplete="tel" 을 적으면 저장해 둔 번호를 채워 줘요.',
    tips: ['type="tel" 만으로는 검사하지 않아요. 꼴을 맞추려면 pattern 을 함께 적어요.', '어떤 꼴로 적어야 하는지 label 에 글로 알려 줘요.', 'pattern 은 값 전체가 맞아야 통과해요. 앞뒤에 ^ 와 $ 를 붙이지 않아도 돼요.'],
    code: `<form action="#">
  <label for="phone">전화번호 (010-0000-0000)</label>
  <input type="tel" id="phone" name="phone" autocomplete="tel"
    pattern="010-[0-9]{4}-[0-9]{4}" required>
  <button type="submit">보내기</button>
</form>`,
    attrs: [['pattern', '맞아야 하는 꼴 (정규식)', '010-[0-9]{4}-[0-9]{4}'], ['autocomplete', '자동 완성의 종류', 'tel'], ['placeholder', '비어 있을 때 보이는 도움말', '010-0000-0000'], ['maxlength', '적을 수 있는 글자 수', '13'], ['required', '비워 두면 보낼 수 없어요']],
    parent: ['label', 'form', 'p'], role: 'textbox',
    see: ['input-number', 'input-text', 'input-email', 'attr-pattern', 'attr-autocomplete', 'attr-inputmode', 'meta-format-detection'],
    kw: '핸드폰 연락처 telephone 폰번호 전화번호',
  },
  {
    id: 'input-url', name: 'type="url"', ko: '웹 주소 칸', cat: 'input', lv: 2, kind: 'input', box: 'inline', void: true,
    easy: '웹 주소를 적는 칸이에요. 휴대폰에서는 빗금(/)과 점을 누르기 쉬운 자판이 뜨고, 주소 꼴이 아니면 보낼 때 브라우저가 알려 줘요.',
    pro: 'https:// 같은 스킴으로 시작하는 절대 주소여야 통과해요. 그래서 example.com 만 적으면 걸려요. 스킴의 종류는 따지지 않아서 ftp: 나 mailto: 로 시작해도 통과해요. https 만 받으려면 pattern="https://.*" 를 더해요. 값의 앞뒤 공백은 저절로 빠지고, 빈 값은 통과해요.',
    tips: ['https:// 까지 적어야 한다는 것을 placeholder 나 도움말로 알려 줘요.', '꼴만 볼 뿐 그 주소가 진짜 열리는지는 알 수 없어요.'],
    code: `<form action="#">
  <label for="site">홈페이지 주소</label>
  <input type="url" id="site" name="site"
    placeholder="https://example.com" required>
  <button type="submit">보내기</button>
</form>`,
    attrs: [['placeholder', '비어 있을 때 보이는 도움말', 'https://example.com'], ['pattern', '더 깐깐하게 볼 꼴 (정규식)', 'https://.*'], ['autocomplete', '자동 완성의 종류', 'url'], ['required', '비워 두면 보낼 수 없어요']],
    parent: ['label', 'form', 'p'], role: 'textbox',
    see: ['input-text', 'input-email', 'a', 'attr-pattern', 'attr-placeholder', 'js:url', 'auto-url'],
    kw: '유알엘 링크 사이트 http 인터넷',
  },
  {
    id: 'input-search', name: 'type="search"', ko: '검색어 칸', cat: 'input', lv: 2, kind: 'input', box: 'inline', void: true,
    easy: '검색어를 적는 칸이에요. 글자 칸과 거의 같지만 브라우저에 따라 지우는 단추(×)가 생기고, 휴대폰 자판의 Enter 가 검색 단추로 바뀌어요.',
    pro: '동작은 text 와 같고 뜻과 생김새만 달라요. 역할이 searchbox 라서 화면 낭독기가 검색 칸이라고 알려 줘요. 검색 폼은 method="get" 으로 두어 검색어가 주소에 남게 해요. 그래야 결과를 즐겨찾기에 넣거나 남에게 보낼 수 있어요. 폼을 search 요소로 감싸면 검색 구역으로 바로 찾아갈 수 있어요.',
    tips: ['돋보기 그림만 두지 말고 label 을 붙여요. 화면에서 숨기더라도 이름은 있어야 해요.', '브라우저마다 생김새가 달라요. 똑같이 맞추려면 CSS 의 appearance: none 으로 기본 꾸밈을 지워요.'],
    code: `<form action="#" method="get">
  <label for="q">도시 찾기</label>
  <input type="search" id="q" name="q" placeholder="제주">
  <button type="submit">찾기</button>
</form>`,
    attrs: [['name', '폼으로 보낼 때의 이름', 'q'], ['placeholder', '비어 있을 때 보이는 도움말'], ['list', '추천 검색어를 담은 datalist 의 id'], ['autocomplete', '자동 완성을 쓸지', 'on · off']],
    parent: ['form', 'label', 'search'], role: 'searchbox',
    see: ['search', 'input-text', 'form', 'datalist', 'attr-enterkeyhint', 'attr-placeholder'],
    kw: '검색 검색창 서치 찾기 지우기 webkit-search-cancel-button',
  },
  {
    id: 'input-checkbox', name: 'type="checkbox"', ko: '체크 상자', cat: 'input', lv: 1, kind: 'input', box: 'inline', void: true,
    easy: '눌러서 켜고 끄는 네모 상자예요. 여러 개 가운데 원하는 만큼 고를 수 있어요.',
    pro: '체크했을 때만 name 과 value 가 보내지고, 체크하지 않으면 아무것도 가지 않아요. value 를 안 적으면 값은 on 이에요. checked 속성은 처음 상태만 정하고, 지금 상태는 JS 의 checked 로 읽어요. 같은 name 을 여러 상자에 주면 체크한 값이 모두 보내져요. 반쯤 고른 표시(indeterminate)는 JS 로만 켤 수 있고 보내는 값과는 상관없어요.',
    tips: ['체크하지 않으면 값이 아예 가지 않아요. 서버에서는 그 이름이 없으면 꺼진 것으로 봐요.', '상자가 작으니 label 로 이어서 글자를 눌러도 체크되게 해요.', '여럿 가운데 하나만 골라야 하면 radio 를 써요.'],
    code: `<form action="#">
  <p>
    <input type="checkbox" id="umbrella" name="pack" value="umbrella" checked>
    <label for="umbrella">우산</label>
  </p>
  <p>
    <input type="checkbox" id="charger" name="pack" value="charger">
    <label for="charger">충전기</label>
  </p>
  <p>
    <input type="checkbox" id="remind" name="remind">
    <label for="remind">출발 전날 알려 주세요</label>
  </p>
  <button type="submit">저장</button>
</form>`,
    attrs: [['checked', '처음부터 체크해 둬요'], ['value', '체크했을 때 보낼 값 (안 적으면 on)'], ['name', '폼으로 보낼 때의 이름'], ['required', '체크해야 보낼 수 있어요'], ['disabled', '누를 수 없게 막아요']],
    parent: ['label', 'fieldset', 'form'], role: 'checkbox',
    see: ['input-radio', 'label', 'fieldset', 'attr-checked', 'css:checked', 'css:accent-color', 'make-filter-form', 'make-multi-check'],
    kw: '체크박스 체크 동의 다중 선택 토글 박스',
  },
  {
    id: 'input-radio', name: 'type="radio"', ko: '하나만 고르기', cat: 'input', lv: 1, kind: 'input', box: 'inline', void: true,
    easy: '여러 개 가운데 하나만 고르는 동그란 단추예요. name 이 같은 것끼리 한 묶음이 되어, 하나를 고르면 다른 것은 풀려요.',
    pro: '같은 폼 안에서 name 이 같은 radio 가 한 묶음이에요. 고른 것의 value 만 보내지므로 value 를 꼭 적어요. 안 적으면 모두 on 이라서 무엇을 골랐는지 알 수 없어요. 키보드에서는 Tab 으로 묶음에 한 번 들어가고 화살표 키로 옮겨 가며 골라요. 묶음 가운데 하나에만 required 를 적어도 묶음 전체에 걸려요.',
    tips: ['name 이 다르면 서로 다른 묶음이라서 둘 다 골라져요.', '한번 고르면 눌러서 풀 수 없어요. ‘고르지 않음’이 필요하면 그런 보기를 하나 더 둬요.', '묶음의 질문은 fieldset 과 legend 로 적어요.'],
    code: `<form action="#">
  <fieldset>
    <legend>어떻게 갈까요?</legend>
    <label><input type="radio" name="way" value="train" checked> 기차</label>
    <label><input type="radio" name="way" value="bus"> 버스</label>
  </fieldset>
  <button type="submit">고르기</button>
</form>`,
    attrs: [['name', '묶음의 이름 (같아야 한 묶음)'], ['value', '골랐을 때 보낼 값'], ['checked', '처음부터 골라 둬요'], ['required', '묶음에서 하나는 골라야 해요']],
    parent: ['label', 'fieldset', 'form'], role: 'radio',
    see: ['input-checkbox', 'fieldset', 'legend', 'select', 'attr-checked', 'css:checked', 'vs-checkbox-radio', 'make-seat-form'],
    kw: '라디오 버튼 단일 선택 택일 동그라미',
  },
  {
    id: 'input-range', name: 'type="range"', ko: '밀어서 고르기', cat: 'input', lv: 2, kind: 'input', box: 'inline', void: true,
    easy: '손잡이를 좌우로 밀어서 값을 고르는 막대예요. 소리 크기나 밝기처럼 정확한 숫자보다 대략의 정도가 중요할 때 써요.',
    pro: 'min, max, step 의 초깃값은 0, 100, 1 이에요. value 를 안 적으면 한가운데 값이 되고, 범위를 벗어난 값은 범위 안으로 맞춰져요. 그래서 빈 값이 될 수 없어요. 지금 값이 화면에 보이지 않으니 output 으로 따로 보여 줘요. 끄는 동안에는 input 이벤트가, 손을 떼면 change 이벤트가 일어나요. 손잡이의 모양까지 바꾸려면 input 에 appearance: none 을 주고, 크롬과 사파리에서는 ::-webkit-slider-thumb 을, 파이어폭스에서는 ::-moz-range-thumb 을 꾸며요.',
    tips: ['지금 값이 몇인지 보이지 않아요. 숫자를 옆에 따로 보여 줘요.', '정확한 숫자를 받아야 하면 number 가 나아요.', '채워진 막대의 색은 CSS 의 accent-color 로 바꿔요. 손잡이까지 물드는 것은 크롬뿐이에요.'],
    code: `<label for="volume">알림 소리 크기</label>
<input type="range" id="volume" name="volume" min="0" max="10" value="3"
  oninput="this.nextElementSibling.value = this.value">
<output for="volume">3</output>`,
    attrs: [['min · max', '고를 수 있는 범위', '0 · 100'], ['step', '움직이는 간격', '1 · 0.1 · any'], ['value', '고른 값'], ['list', '눈금으로 쓸 datalist 의 id']],
    parent: ['label', 'form', 'p'], role: 'slider',
    see: ['input-number', 'output', 'datalist', 'attr-min-max', 'css:accent-color', 'js:event-input', 'role-slider'],
    kw: '레인지 슬라이더 조절 바 볼륨 드래그 슬라이더 꾸미기 손잡이 모양 webkit-slider-thumb webkit-slider-runnable-track moz-range-thumb moz-range-track',
  },
  {
    id: 'input-date', name: 'type="date"', ko: '날짜 고르기', cat: 'input', lv: 2, kind: 'input', box: 'inline', void: true, since: 2021,
    easy: '달력에서 날짜를 고르는 칸이에요. 브라우저가 달력을 띄워 줘요.',
    pro: '화면에 보이는 꼴은 사용자의 언어 설정을 따르지만 value 는 늘 YYYY-MM-DD 예요. min 과 max 로 받을 날짜의 범위를 정하고, 범위를 벗어난 값은 폼을 보낼 때 브라우저가 막아요. 달력에서 범위 밖의 날짜를 아예 못 고르게 하는지는 브라우저마다 달라요. 아이폰 사파리는 고를 수 있게 둬요. JS 에서는 valueAsDate 로 Date 를 바로 받을 수 있어요.',
    tips: ['보이는 꼴은 브라우저마다 달라요. 꼴을 똑같이 맞춰야 하면 직접 만든 달력을 써요.', '값을 읽으면 늘 2026-12-10 같은 꼴이에요.'],
    code: `<label>출발 날짜
  <input type="date" value="2026-12-10" min="2026-12-01" max="2026-12-31">
</label>`,
    attrs: [['value', '고른 날짜', 'YYYY-MM-DD'], ['min · max', '고를 수 있는 범위'], ['step', '며칠씩 건너뛸지', '7']],
    parent: ['label', 'form'], role: '없음',
    see: ['input', 'input-time', 'input-datetime-local', 'input-month', 'attr-min-max', 'js:date-new', 'make-booking-form', 'js:show-picker'],
    kw: '달력 캘린더 날짜 선택 datepicker',
  },
  {
    id: 'input-time', name: 'type="time"', ko: '시각 고르기', cat: 'input', lv: 2, kind: 'input', box: 'inline', void: true, since: 2021,
    easy: '시와 분을 고르는 칸이에요. 알람이나 기차가 떠나는 시각처럼, 날짜 없이 시각만 받을 때 써요.',
    pro: '화면에는 사용자 설정에 따라 오전, 오후로 보여도 value 는 늘 24시간 꼴의 HH:MM 이에요. 초까지 받으면 HH:MM:SS 가 돼요. step 은 초 단위이고 초깃값이 60 이라서 처음에는 분까지만 골라요. min 과 max 도 같은 꼴로 적고, JS 의 valueAsNumber 는 자정부터 지난 밀리초예요.',
    tips: ['value 에는 14:30 처럼 두 자리 24시간 꼴로 적어요. 2:30 PM 같은 꼴은 빈 값이 돼요.', '휴대폰에서는 시계나 돌리는 바퀴 꼴의 고르는 창이 떠요.', '날짜와 시각을 함께 받으려면 datetime-local 을 써요.'],
    code: `<label for="visit">박물관에 갈 시각</label>
<input type="time" id="visit" name="visit" value="14:30"
  min="09:00" max="18:00" step="900">`,
    attrs: [['value', '고른 시각 (24시간 꼴)', 'HH:MM'], ['min · max', '고를 수 있는 범위', '09:00 · 18:00'], ['step', '간격 (초 단위, 초깃값 60)', '900'], ['required', '비워 두면 보낼 수 없어요']],
    parent: ['label', 'form', 'p'], role: '없음',
    see: ['input-date', 'input-datetime-local', 'time', 'attr-min-max', 'js:intl-date-time-format'],
    kw: '시간 타임 피커 timepicker 시계 오전 오후 시간 선택',
  },
  {
    id: 'input-datetime-local', name: 'type="datetime-local"', ko: '날짜와 시각 고르기', cat: 'input', lv: 2, kind: 'input', box: 'inline', void: true, since: 2021,
    easy: '날짜와 시각을 한 칸에서 함께 고르는 칸이에요. 예약처럼 어느 날 몇 시인지 받을 때 써요.',
    pro: 'value 는 2026-12-24T09:30 처럼 날짜와 시각 사이에 T 를 넣은 꼴이에요. 이름의 local 처럼 시간대 정보가 없어서, 사용자가 있는 곳의 시각 그대로예요. 정확한 한 순간으로 남기려면 JS 에서 new Date(value) 로 바꾼 뒤 toISOString() 으로 보내요. 이 칸에서는 valueAsDate 를 쓸 수 없어요.',
    tips: ['옛 type="datetime" 은 표준에서 빠져서 글자 칸이 돼요. datetime-local 을 써요.', 'min 과 max 도 2026-12-01T09:00 처럼 T 를 넣은 꼴로 적어요.', '시간대가 다른 사용자가 있다면 어느 지역의 시각인지 화면에 함께 적어요.'],
    code: `<label for="depart">부산으로 떠나는 때</label>
<input type="datetime-local" id="depart" name="depart"
  value="2026-12-24T09:30" min="2026-12-20T00:00" max="2026-12-31T23:59">`,
    attrs: [['value', '고른 날짜와 시각', 'YYYY-MM-DDTHH:MM'], ['min · max', '고를 수 있는 범위', '2026-12-01T09:00'], ['step', '간격 (초 단위, 초깃값 60)', '1800'], ['required', '비워 두면 보낼 수 없어요']],
    parent: ['label', 'form', 'p'], role: '없음',
    see: ['input-date', 'input-time', 'time', 'attr-min-max', 'js:date-new', 'js:date-to-iso-string'],
    kw: '날짜 시간 일시 예약 일정 datetime 달력 캘린더 시간대',
  },
  {
    id: 'input-month', name: 'type="month"', ko: '달 고르기', cat: 'input', lv: 3, kind: 'input', box: 'inline', void: true,
    easy: '몇 년 몇 월인지 고르는 칸이에요. 날짜까지는 필요 없고 달만 받을 때 써요.',
    pro: 'value 는 2026-12 처럼 YYYY-MM 꼴이고, min 과 max 도 같은 꼴로 적어요. step 은 달 단위예요. JS 의 valueAsNumber 는 1970년 1월부터 센 달의 수예요. PC 의 파이어폭스와 사파리에는 달을 고르는 창이 없어서 글자 칸처럼 보여요.',
    tips: ['고르는 창이 없는 브라우저에서는 직접 적어야 해요. 2027-01 같은 꼴을 label 에 함께 적어 알려 줘요.', '날짜까지 받으려면 date, 한 주를 받으려면 week 를 써요.'],
    code: `<label for="trip">여행 갈 달 (예: 2027-01)</label>
<input type="month" id="trip" name="trip" value="2027-01" min="2026-12">`,
    attrs: [['value', '고른 달', 'YYYY-MM'], ['min · max', '고를 수 있는 범위', '2026-12'], ['step', '몇 달씩 건너뛸지', '3']],
    parent: ['label', 'form', 'p'], role: '없음',
    see: ['input-date', 'input-week', 'input-datetime-local', 'attr-min-max'],
    kw: '월 선택 연월 년월 몇 월 month picker 달력',
  },
  {
    id: 'input-week', name: 'type="week"', ko: '주 고르기', cat: 'input', lv: 3, kind: 'input', box: 'inline', void: true,
    easy: '몇 년의 몇째 주인지 고르는 칸이에요. 주마다 바뀌는 당번이나 시간표처럼 한 주를 통째로 받을 때 써요.',
    pro: 'value 는 2026-W50 처럼 YYYY-Www 꼴이에요. 주는 ISO 8601 규칙을 따라 월요일에 시작하고, 그해의 첫 목요일이 든 주가 1주예요. 그래서 12월 말이 다음 해의 1주가 되기도 하고, 53주까지 있는 해도 있어요. PC 의 파이어폭스와 사파리에는 주를 고르는 창이 없어서 글자 칸처럼 보여요.',
    tips: ['고르는 창이 없는 브라우저에서는 직접 적어야 해요. 2026-W50 같은 꼴을 label 에 함께 적어 알려 줘요.', 'W 는 대문자로 적어요. 2026-w50 은 맞지 않는 꼴이에요.', '1주가 1월 1일에 시작하지 않아요. 날짜로 바꿀 때는 ISO 주 규칙으로 셈해요.'],
    code: `<label for="duty">청소 당번 주 (예: 2026-W50)</label>
<input type="week" id="duty" name="duty" value="2026-W50" min="2026-W01">`,
    attrs: [['value', '고른 주', 'YYYY-Www'], ['min · max', '고를 수 있는 범위', '2026-W01 · 2026-W53'], ['step', '몇 주씩 건너뛸지', '2']],
    parent: ['label', 'form', 'p'], role: '없음',
    see: ['input-month', 'input-date', 'input-time', 'attr-min-max'],
    kw: '주차 몇째 주 주간 week 시간표 당번 ISO',
  },
  {
    id: 'input-color', name: 'type="color"', ko: '색 고르기', cat: 'input', lv: 2, kind: 'input', box: 'inline', void: true,
    easy: '색을 고르는 칸이에요. 누르면 브라우저나 운영체제가 주는 색 고르는 창이 떠요.',
    pro: 'value 를 읽으면 #3451c6 처럼 # 뒤에 16진수 여섯 자리가 오는 소문자 꼴이에요. 처음 값도 이 꼴로 적어요. 옛 브라우저는 red 나 #fff 처럼 다른 꼴로 적은 값을 검정(#000000)으로 바꿔요. 고르는 동안에는 input 이벤트가, 창을 닫으면 change 이벤트가 일어나요. 빈 값이 될 수 없어서 required 는 쓸 수 없어요.',
    tips: ['고르는 창의 생김새는 브라우저와 운영체제가 정해서 CSS 로 바꿀 수 없어요.', '고른 색을 바로 보여 주려면 input 이벤트에서 value 를 읽어요.', 'list 로 datalist 를 이으면 추천 색을 보여 주는 브라우저도 있어요.'],
    code: `<label for="pen">형광펜 색</label>
<input type="color" id="pen" name="pen" value="#ffd65a"
  oninput="this.nextElementSibling.value = this.value">
<output for="pen">#ffd65a</output>`,
    attrs: [['value', '고른 색 (소문자 16진수 여섯 자리)', '#ffd65a'], ['list', '추천 색을 담은 datalist 의 id'], ['disabled', '고를 수 없게 막아요']],
    parent: ['label', 'form', 'p'], role: '없음',
    see: ['input-range', 'output', 'datalist', 'css:accent-color', 'css:val-hex', 'js:event-input', 'js:eye-dropper', 'attr-alpha'],
    kw: '컬러 피커 color picker 색상 선택 팔레트 hex 스포이트',
  },
  {
    id: 'input-file', name: 'type="file"', ko: '파일 올리기', cat: 'input', lv: 2, kind: 'input', box: 'inline', void: true,
    easy: '내 기기에 있는 파일을 골라서 폼과 함께 보내는 칸이에요. 누르면 파일을 고르는 창이 떠요.',
    pro: '파일의 내용까지 보내려면 form 에 method="post" 와 enctype="multipart/form-data" 둘 다 꼭 적어요. 안 적으면 파일 이름만 가요. accept 는 고르는 창에서 먼저 보여 줄 종류일 뿐이라서 다른 파일도 고를 수 있어요. 보안 때문에 value 는 C:\\fakepath\\ 가 붙은 가짜 경로이고, JS 로는 빈 값으로 지우는 것만 돼요. 고른 파일은 JS 의 files 로 읽어요. 폴더를 통째로 고르게 하려면 webkitdirectory 를 적어요.',
    tips: ['accept 는 막아 주지 못해요. 파일의 종류와 크기는 서버에서 다시 검사해요.', '휴대폰에서 capture="environment" 를 적으면 뒤쪽 카메라가 바로 열려요.', '단추의 생김새는 CSS 의 ::file-selector-button 으로 꾸며요.'],
    code: `<form action="#" method="post" enctype="multipart/form-data">
  <label for="photo">여행 사진</label>
  <input type="file" id="photo" name="photo" accept="image/*" multiple>
  <button type="submit">올리기</button>
</form>`,
    attrs: [['accept', '고르는 창에 먼저 보일 파일 종류', 'image/* · .pdf'], ['multiple', '여러 파일을 한 번에 골라요'], ['capture', '휴대폰에서 카메라를 바로 열어요', 'user · environment'], ['required', '파일을 골라야 보낼 수 있어요'], ['name', '폼으로 보낼 때의 이름']],
    parent: ['label', 'form', 'p'], role: '없음',
    see: ['form', 'label', 'attr-multiple', 'css:file-selector-button', 'js:blob-file', 'js:form-data', 'js:show-open-file-picker', 'attr-webkitdirectory'],
    kw: '파일 첨부 업로드 사진 올리기 이미지 업로드 카메라 촬영 file upload 파일선택 폴더 올리기 폴더 업로드 webkitdirectory',
  },
  {
    id: 'input-hidden', name: 'type="hidden"', ko: '숨긴 값', cat: 'input', lv: 2, kind: 'input', box: 'hidden', void: true, nosee: true,
    easy: '화면에는 보이지 않지만 폼을 보낼 때 같이 가는 값이에요. 사용자가 고칠 필요가 없는 값을 실어 보내요.',
    pro: '그려지지 않으니 label 이 필요 없고, required 같은 브라우저의 검사도 받지 않아요. 숨겼을 뿐 비밀은 아니에요. 페이지 소스와 개발자 도구에서 누구나 보고 고쳐서 보낼 수 있어요. 그래서 가격이나 권한처럼 중요한 값은 서버에서 다시 확인해요. name 이 _charset_ 이면 보낼 때 쓰는 글자 인코딩의 이름(UTF-8 등)이 값으로 들어가요.',
    tips: ['비밀번호나 개인정보를 넣어 두지 않아요. 소스 보기로 다 보여요.', '숨긴 값도 name 이 없으면 보내지지 않아요.'],
    code: `<form action="#" method="get">
  <input type="hidden" name="city" value="jeju">
  <button type="submit">제주 날씨 보기</button>
</form>`,
    attrs: [['name', '폼으로 보낼 때의 이름'], ['value', '보낼 값'], ['form', '이을 form 의 id']],
    parent: ['form', 'fieldset'], role: '없음',
    see: ['form', 'attr-name', 'attr-value', 'input-text', 'js:form-data'],
    kw: '히든 숨김 필드 숨은 값 토큰 csrf 글 번호 전달',
  },
  {
    id: 'input-submit', name: 'type="submit"', ko: '보내기 단추', cat: 'input', lv: 2, kind: 'input', box: 'inline', void: true,
    easy: '누르면 폼을 보내는 단추예요. 단추에 보일 글자는 value 에 적어요.',
    pro: 'value 를 안 적으면 브라우저가 정한 글자(‘제출’ 같은 말)가 보여요. name 을 적으면 누른 단추의 name 과 value 가 함께 보내져서 어느 단추로 보냈는지 알 수 있어요. formaction, formmethod, formnovalidate 는 이 단추로 보낼 때만 폼의 설정을 바꿔요. 하는 일은 button type="submit" 과 같지만, 글자만 담을 수 있어서 그림이나 다른 태그는 넣지 못해요.',
    tips: ['value 는 보이는 글자이면서 보내는 값이에요. 글자를 바꾸면 서버가 받는 값도 바뀌어요.', '글자 칸에서 Enter 를 누르면 폼의 첫 보내기 단추를 누른 것으로 쳐요.', '아이콘이나 강조 글자를 넣으려면 button 을 써요.'],
    code: `<form action="#">
  <label for="title">여행 제목</label>
  <input type="text" id="title" name="title" required>
  <input type="submit" value="저장">
  <input type="submit" name="draft" value="임시 저장" formnovalidate>
</form>`,
    attrs: [['value', '단추에 보일 글자 (보내는 값도 돼요)'], ['name', '누른 단추를 알아볼 이름'], ['formaction', '이 단추로 보낼 때의 주소'], ['formmethod', '이 단추로 보낼 때의 방식', 'get · post'], ['formnovalidate', '이 단추로 보낼 때는 검사를 건너뛰어요'], ['disabled', '누를 수 없게 막아요']],
    parent: ['form', 'p', 'div'], role: 'button',
    see: ['button', 'form', 'input-reset', 'input-image', 'attr-value', 'js:event-submit'],
    kw: '서브밋 제출 전송 버튼 submit 확인 버튼 보내기 버튼',
  },
  {
    id: 'input-reset', name: 'type="reset"', ko: '되돌리기 단추', cat: 'input', lv: 3, kind: 'input', box: 'inline', void: true,
    easy: '누르면 폼의 모든 칸을 처음 상태로 되돌리는 단추예요. 단추에 보일 글자는 value 에 적어요.',
    pro: '칸을 비우는 것이 아니라 페이지를 열었을 때의 값으로 되돌려요. 처음 값은 HTML 에 적힌 value, checked, selected 속성이에요. 되돌리기 전에 form 에서 reset 이벤트가 일어나고, preventDefault() 로 막을 수 있어요. value 를 안 적으면 브라우저가 정한 글자가 보여요. 잘못 누르면 적은 것이 모두 사라져서 요즘은 거의 쓰지 않아요.',
    tips: ['보내기 단추 바로 옆에 두지 않아요. 잘못 누르기 쉬워요.', '빈 칸으로 되돌리고 싶으면 HTML 의 value 속성을 비워 둬요.', 'JS 에서는 form.reset() 으로 같은 일을 해요.'],
    code: `<form action="#">
  <label for="memo">여행 메모</label>
  <input type="text" id="memo" name="memo" value="우산 챙기기">
  <input type="reset" value="처음대로">
  <input type="submit" value="저장">
</form>`,
    attrs: [['value', '단추에 보일 글자'], ['disabled', '누를 수 없게 막아요'], ['form', '이을 form 의 id']],
    parent: ['form', 'p', 'div'], role: 'button',
    see: ['input-submit', 'button', 'form', 'attr-value', 'js:prevent-default', 'js:event-reset'],
    kw: '리셋 초기화 지우기 다시 쓰기 reset 버튼 원래대로',
  },
  {
    id: 'input-button', name: 'type="button"', ko: '일반 단추', cat: 'input', lv: 3, kind: 'input', box: 'inline', void: true,
    easy: '누르기만 할 뿐 저절로는 아무 일도 하지 않는 단추예요. 누르면 무엇을 할지는 JS 로 정해요.',
    pro: '폼 안에 있어도 폼을 보내지 않아요. 단추의 글자는 value 로만 정하고, value 가 없으면 글자 없는 빈 단추가 돼요. 하는 일은 button type="button" 과 같아요. 다만 button 은 안에 그림이나 다른 태그를 넣을 수 있고 ::before 같은 가상 요소도 붙어요. 그래서 새로 만들 때는 보통 button 을 써요.',
    tips: ['value 를 꼭 적어요. 안 적으면 무엇을 하는 단추인지 알 수 없어요.', '누를 때 할 일은 addEventListener 로 click 이벤트에 이어요.', '옛 코드에서 자주 보여요. button type="button" 으로 바꿔도 똑같이 돌아요.'],
    code: `<label for="people">함께 가는 사람</label>
<input type="number" id="people" name="people" value="1" min="1">
<input type="button" value="한 명 더"
  onclick="this.previousElementSibling.stepUp()">`,
    attrs: [['value', '단추에 보일 글자'], ['disabled', '누를 수 없게 막아요'], ['onclick', '누르면 할 일 (JS)']],
    parent: ['form', 'p', 'div'], role: 'button',
    see: ['button', 'input-submit', 'attr-on', 'js:event-click', 'js:add-event-listener', 'vs-button-input'],
    kw: '버튼 클릭 단추 input button 인풋 버튼 누름',
  },
  {
    id: 'input-image', name: 'type="image"', ko: '그림 보내기 단추', cat: 'input', lv: 3, kind: 'input', box: 'inline', void: true,
    easy: '그림으로 만든 보내기 단추예요. 누르면 폼을 보내면서, 그림의 어디를 눌렀는지도 함께 보내요.',
    pro: 'name 이 send 면 send.x 와 send.y 로, name 이 없으면 x 와 y 로 누른 자리의 좌표를 보내요. 좌표는 그림의 왼쪽 위에서부터 잰 CSS 픽셀이고, 키보드로 누르면 0 과 0 이에요. value 는 보내지 않아요. alt 가 단추의 이름이 되니 꼭 적고, formaction 같은 속성은 submit 과 똑같이 써요.',
    tips: ['alt 에는 생김새가 아니라 하는 일을 적어요. ‘보내기’, ‘찾기’처럼요.', '좌표가 필요 없으면 button 안에 img 를 넣는 편이 다루기 쉬워요.', '서버는 send.x 가 왔는지로 이 단추를 눌렀는지 알 수 있어요.'],
    code: `<form action="#">
  <label for="nick">별명</label>
  <input type="text" id="nick" name="nick">
  <input type="image" src="mountain.svg" alt="보내기" name="send"
    width="64" height="40">
</form>`,
    view: `<form action="#">
  <label for="nick">별명</label>
  <input type="text" id="nick" name="nick">
  <input type="image" src="${PIC}" alt="보내기" name="send" width="64" height="40">
</form>`,
    attrs: [['src', '단추로 쓸 그림 주소'], ['alt', '단추의 이름 (꼭 적어요)', '보내기'], ['width · height', '그림 크기 (픽셀)'], ['name', '좌표 앞에 붙을 이름', 'send'], ['formaction', '이 단추로 보낼 때의 주소']],
    parent: ['form', 'p', 'div'], role: 'button',
    see: ['input-submit', 'button', 'img', 'attr-alt', 'attr-src', 'map'],
    kw: '이미지 버튼 그림 버튼 좌표 클릭 위치 image submit 그래픽 버튼',
  },
] satisfies HtmlEntry[]

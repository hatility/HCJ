// 폼: 사용자가 적고, 고르고, 보내는 곳
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'form', name: '<form>', ko: '폼', cat: 'form', lv: 1, kind: 'el', box: 'block',
    easy: '입력 칸과 단추를 한데 묶는 틀이에요. 보내기 단추를 누르면 안에 적힌 값을 모아서 action 에 적은 주소로 보내요.',
    pro: 'method 의 초깃값은 get 이고, 값이 주소 뒤에 ?이름=값 꼴로 붙어요. post 는 값을 요청 본문에 실어서 주소에 남지 않아요. 찾기처럼 받아 오기만 하면 get, 예약처럼 무언가를 바꾸면 post 를 써요. 보내기 전에 브라우저가 required, type, pattern 같은 조건을 검사해요. 어긋나면 보내지 않고 그 칸에 안내를 띄워요. novalidate 를 적으면 이 검사를 건너뛰어요.',
    tips: ['name 이 없는 입력 칸의 값은 보내지지 않아요.', '비밀번호처럼 주소에 남으면 안 되는 값은 method="post" 로 보내요.', '브라우저의 검사는 쉽게 건너뛸 수 있으니 서버에서도 꼭 다시 검사해요.'],
    code: `<form action="#" method="post">
  <p>
    <label for="traveler">이름</label>
    <input id="traveler" name="traveler" required>
  </p>
  <p>
    <label for="count">인원</label>
    <input type="number" id="count" name="count" value="1" min="1">
  </p>
  <button type="submit">여행 신청하기</button>
</form>`,
    attrs: [['action', '값을 보낼 주소 (없으면 지금 페이지)', '/trip'], ['method', '보내는 방식', 'get · post · dialog'], ['novalidate', '브라우저의 검사를 건너뛰어요'], ['enctype', '값을 싸는 방식 (파일을 보낼 때)', 'multipart/form-data'], ['autocomplete', '자동 완성을 쓸지', 'on · off'], ['target', '결과를 어디에 열지', '_self · _blank']],
    parent: ['main', 'section', 'search', 'dialog'], child: ['label', 'input', 'fieldset', 'button'], role: 'form (이름이 있어야 랜드마크)',
    see: ['label', 'input', 'button', 'fieldset', 'attr-name', 'js:event-submit', 'attr-form', 'make-login'],
    kw: '양식 서식 제출 전송 submit 회원가입 로그인',
  },
  {
    id: 'label', name: '<label>', ko: '입력 칸 이름표', cat: 'form', lv: 1, kind: 'el', box: 'inline',
    easy: '입력 칸이 무엇을 적는 곳인지 알려 주는 이름표예요. 이름표를 누르면 이어진 칸에 커서가 들어가고, 체크 상자라면 체크가 돼요.',
    pro: 'for 에 입력 칸의 id 를 적거나, label 로 입력 칸을 감싸서 둘을 이어요. 이어진 label 의 글이 그 칸의 접근성 이름이 되어 화면 낭독기가 칸과 함께 읽어 줘요. label 하나는 칸 하나에만 이어져요. select, textarea, meter, output, progress 에도 붙일 수 있어요.',
    tips: ['placeholder 는 적기 시작하면 사라지니 label 을 대신하지 못해요.', 'for 에는 입력 칸의 name 이 아니라 id 를 적어요.', 'label 안에 링크나 단추를 넣지 않아요. 어디를 눌러야 칸이 선택되는지 헷갈려요.'],
    code: `<p>
  <label for="nick">별명</label>
  <input id="nick" name="nick">
</p>
<p>
  <label><input type="checkbox" name="agree"> 안내를 읽었어요</label>
</p>`,
    attrs: [['for', '이을 입력 칸의 id']],
    parent: ['form', 'p', 'div', 'fieldset'], child: ['input', 'select', 'textarea', 'span'], role: '없음',
    see: ['attr-for', 'input', 'fieldset', 'legend', 'attr-placeholder', 'idea-a11y', 'make-contact-form', 'rel-help'],
    kw: '레이블 라벨 스크린 리더 꼬리표',
  },
  {
    id: 'input', name: '<input>', ko: '입력 칸', cat: 'form', lv: 1, kind: 'el', box: 'inline', void: true,
    easy: '사용자가 글자를 적거나 값을 고르는 칸이에요. type 에 무엇을 적느냐에 따라 글자 칸, 체크 상자, 날짜 고르기처럼 모양과 하는 일이 달라져요.',
    pro: 'type 의 초깃값은 text 이고, 모르는 값을 적어도 text 로 다뤄요. 폼을 보낼 때 name 과 value 가 짝으로 가므로 name 이 없으면 보내지지 않아요. disabled 인 칸은 보내지지 않고 readonly 인 칸은 보내져요. 쓸 수 있는 검사 속성(required, pattern, min, max 등)은 type 마다 달라요.',
    tips: ['입력 칸마다 label 을 이어 줘요. placeholder 만으로는 모자라요.', 'JS 에서 value 를 읽으면 숫자 칸이어도 문자열이에요.', '닫는 태그가 없어요.'],
    code: `<p><label>이름 <input type="text" name="who"></label></p>
<p><label>개수 <input type="number" name="count" value="1" min="1"></label></p>
<p><label>받을 날 <input type="date" name="day"></label></p>
<p><label><input type="checkbox" name="wrap"> 포장해 주세요</label></p>`,
    attrs: [['type', '입력 칸의 종류', 'text · email · checkbox · date'], ['name', '폼으로 보낼 때의 이름'], ['value', '칸에 든 값'], ['placeholder', '비어 있을 때 보이는 도움말'], ['required', '비워 두면 보낼 수 없어요'], ['disabled', '쓸 수 없게 막고, 보내지도 않아요']],
    parent: ['label', 'form', 'p', 'fieldset'], role: 'type 에 따라 달라요',
    see: ['input-text', 'input-checkbox', 'label', 'form', 'attr-type', 'js:input-value'],
    kw: '입력 인풋 입력창 입력란 텍스트 박스 필드 글입력',
  },
  {
    id: 'button', name: '<button>', ko: '단추', cat: 'form', lv: 1, kind: 'el', box: 'inline',
    easy: '누르면 무언가 일어나는 단추예요. 무슨 일을 할지는 JS 로 정하고, 폼 안에서는 폼을 보내요.',
    pro: 'type 을 안 적으면 submit 이라서 폼 안의 단추는 누르는 순간 폼을 보내요. Enter 와 Space 로도 눌리고 초점도 저절로 받아요.',
    tips: ['폼 안에서 그냥 누르는 단추는 type="button" 을 꼭 적어요.', 'div 에 클릭을 붙이지 말고 button 을 써요. 키보드와 화면 낭독기가 알아봐요.', '그림만 있는 단추는 aria-label 로 이름을 붙여요.'],
    code: `<button type="button">일정에 담기</button>
<button type="button" disabled>매진</button>`,
    attrs: [['type', '누르면 하는 일', 'submit · button · reset'], ['disabled', '누를 수 없게 막아요'], ['name', '폼으로 보낼 때의 이름'], ['value', '폼으로 보낼 때의 값'], ['popovertarget', '누르면 여닫을 팝오버의 id']],
    parent: ['form', 'div', 'p'], child: ['span', 'img', 'svg'], role: 'button',
    see: ['input-submit', 'input-button', 'a', 'attr-disabled', 'js:event-click', 'css:cursor'],
    kw: '버튼 클릭 누르기',
  },
  {
    id: 'textarea', name: '<textarea>', ko: '여러 줄 글 칸', cat: 'form', lv: 1, kind: 'el', box: 'inline',
    easy: '여러 줄의 긴 글을 적는 칸이에요. 후기나 남길 말처럼 Enter 로 줄을 바꿔 가며 쓰는 글을 받을 때 써요.',
    pro: '처음 값은 value 속성이 아니라 여는 태그와 닫는 태그 사이에 적어요. 사이의 띄어쓰기와 줄바꿈이 그대로 값이 되고, 여는 태그 바로 뒤의 줄바꿈 하나만 빠져요. rows 와 cols 는 보이는 크기만 정하므로 글자 수는 maxlength 로 막아요. rows 의 초깃값은 2, cols 의 초깃값은 20 이에요.',
    tips: ['태그 사이를 보기 좋게 들여쓰면 그 빈칸까지 값에 들어가요.', '크기를 끌어서 바꾸는 손잡이는 CSS 의 resize 로 없애거나 세로로만 둘 수 있어요.', 'input 과 달리 닫는 태그가 꼭 있어야 해요.'],
    code: `<label for="memo">남길 말</label>
<textarea id="memo" name="memo" rows="3" cols="30">창가 자리 부탁해요.</textarea>`,
    attrs: [['rows', '보이는 줄 수', '3'], ['cols', '보이는 너비 (글자 수)', '30'], ['maxlength', '적을 수 있는 글자 수', '200'], ['placeholder', '비어 있을 때 보이는 도움말'], ['wrap', '보낼 때 줄바꿈을 넣을지', 'soft · hard'], ['name', '폼으로 보낼 때의 이름']],
    parent: ['form', 'label', 'p'], role: 'textbox',
    see: ['input-text', 'label', 'attr-maxlength', 'attr-placeholder', 'css:resize', 'js:input-value', 'vs-input-textarea', 'make-contact-form'],
    kw: '텍스트에어리어 메모 내용 본문 댓글 자기소개',
  },
  {
    id: 'select', name: '<select>', ko: '펼쳐 고르는 목록', cat: 'form', lv: 1, kind: 'el', box: 'inline',
    easy: '누르면 목록이 펼쳐지고 그 가운데 하나를 고르는 칸이에요. 고를 것 하나하나는 option 으로 적어요.',
    pro: '보내지는 값은 고른 option 의 value 이고, value 가 없으면 option 의 글자예요. selected 가 없으면 첫 option 이 골라져 있어요. multiple 을 적거나 size 를 2 이상으로 주면 펼쳐진 목록 상자가 돼요. 이때 역할도 listbox 로 바뀌어요. required 를 쓰려면 value="" 인 option 을 맨 앞에 둬요. 그것이 골라져 있으면 고르지 않은 것으로 쳐요.',
    tips: ['고를 것이 서너 개뿐이면 radio 가 한눈에 보여서 더 편해요.', '‘골라 주세요’ 같은 안내는 value="" 인 첫 option 으로 둬요.', '펼쳐진 목록은 브라우저나 운영체제가 따로 그려요. 크롬과 사파리는 appearance: base-select 로 꾸밀 수 있고, 파이어폭스는 아직이에요.'],
    code: `<form action="#">
  <label for="city">여행할 도시</label>
  <select id="city" name="city" required>
    <option value="">골라 주세요</option>
    <option value="busan">부산</option>
    <option value="jeju">제주</option>
  </select>
  <button type="submit">고르기</button>
</form>`,
    attrs: [['name', '폼으로 보낼 때의 이름'], ['multiple', '여러 개를 고를 수 있어요'], ['size', '한 번에 보이는 줄 수', '4'], ['required', '고르지 않으면 보낼 수 없어요'], ['disabled', '고를 수 없게 막아요']],
    parent: ['form', 'label', 'p'], child: ['option', 'optgroup'], role: 'combobox (multiple 이나 size 가 1보다 크면 listbox)',
    see: ['option', 'optgroup', 'datalist', 'input-radio', 'attr-selected', 'attr-multiple', 'vs-select-radio', 'make-refund-form'],
    kw: '셀렉트 드롭다운 콤보박스 선택 박스 풀다운 base-select picker selectedcontent',
  },
  {
    id: 'option', name: '<option>', ko: '고를 것 하나', cat: 'form', lv: 1, kind: 'el', box: 'etc',
    easy: 'select 나 datalist 의 목록에 들어가는, 고를 것 하나예요. 화면에 보이는 글자와 서버로 보내는 값을 따로 정할 수 있어요.',
    pro: 'value 를 안 적으면 태그 사이의 글자가 값이 돼요. selected 속성은 처음에 골라 둘 것만 정해요. 지금 골라져 있는지는 JS 의 selected 로 알아봐요. disabled 를 붙이면 보이지만 고를 수 없어요. datalist 안에서는 value 가 입력 칸에 들어갈 글자예요.',
    tips: ['보이는 글자를 고쳐도 서버가 받는 값은 그대로이도록 value 를 따로 적어요.', 'multiple 이 없는 select 에서 selected 를 여러 개 붙이면 마지막 것만 골라져요.'],
    code: `<label for="seat">기차 자리</label>
<select id="seat" name="seat">
  <option value="window">창가</option>
  <option value="aisle" selected>통로</option>
  <option value="table" disabled>탁자 앞 (매진)</option>
</select>`,
    attrs: [['value', '폼으로 보낼 값'], ['selected', '처음부터 골라 둬요'], ['disabled', '고를 수 없게 막아요'], ['label', '글자 대신 보여 줄 이름']],
    parent: ['select', 'optgroup', 'datalist'], role: 'option',
    see: ['select', 'optgroup', 'datalist', 'attr-selected', 'attr-value', 'attr-disabled'],
    kw: '옵션 선택지 보기 항목 메뉴',
  },
  {
    id: 'optgroup', name: '<optgroup>', ko: '고를 것 묶음', cat: 'form', lv: 2, kind: 'el', box: 'etc',
    easy: 'select 의 긴 목록을 갈래별로 묶고 묶음마다 제목을 붙여요. 제목은 label 속성에 적고, 제목 자체는 고를 수 없어요.',
    pro: '묶음의 제목은 label 속성의 값으로 보여요. disabled 를 붙이면 안의 option 을 한꺼번에 고를 수 없게 해요. optgroup 안에 optgroup 을 또 넣을 수는 없어서 묶음은 한 단계뿐이에요.',
    tips: ['묶음 제목은 태그 사이가 아니라 label 속성에 적어요.', '묶음 안에 묶음을 넣을 수 없어요.'],
    code: `<label for="trip">갈 곳</label>
<select id="trip" name="trip">
  <optgroup label="바다">
    <option>부산</option>
    <option>강릉</option>
  </optgroup>
  <optgroup label="산">
    <option>설악산</option>
    <option>한라산</option>
  </optgroup>
</select>`,
    attrs: [['label', '묶음의 제목'], ['disabled', '묶음 전체를 고를 수 없게 막아요']],
    parent: ['select'], child: ['option'], role: 'group',
    see: ['select', 'option', 'fieldset', 'attr-disabled'],
    kw: '옵션 그룹 분류 묶기 소제목 카테고리',
  },
  {
    id: 'datalist', name: '<datalist>', ko: '추천 값 목록', cat: 'form', lv: 2, kind: 'el', box: 'hidden',
    easy: '입력 칸에 적을 만한 값을 미리 알려 주는 목록이에요. 사용자는 목록에서 골라도 되고, 목록에 없는 값을 직접 적어도 돼요.',
    pro: 'datalist 자체는 화면에 보이지 않아요. input 의 list 속성에 datalist 의 id 를 적어서 이어요. 그러면 적는 글자에 맞는 option 이 칸 아래에 떠요. select 와 달리 목록 밖의 값도 받으니 값 검사는 따로 해야 해요. list 가 이어진 글자 칸은 역할이 combobox 로 바뀌어요. range 에 이으면 눈금으로 보여요.',
    tips: ['목록에 있는 값만 받으려면 select 를 써요.', 'input 의 list 에는 datalist 의 id 를 적어요. name 이 아니에요.', '추천이 뜨는 모양은 브라우저마다 다르고 CSS 로 꾸밀 수 없어요. 안드로이드 파이어폭스는 목록을 띄우지 않아요.'],
    code: `<label for="city">가고 싶은 도시</label>
<input id="city" name="city" list="cities">
<datalist id="cities">
  <option value="서울"></option>
  <option value="부산"></option>
  <option value="제주"></option>
  <option value="강릉"></option>
</datalist>`,
    attrs: [['id', 'input 의 list 속성에 적을 이름']],
    parent: ['form', 'label', 'p'], child: ['option'], role: 'listbox',
    see: ['input-text', 'select', 'option', 'input-search', 'input-range', 'attr-list', 'vs-datalist-select', 'make-lost-found'],
    kw: '데이터리스트 자동 완성 검색어 제안 콤보박스',
  },
  {
    id: 'fieldset', name: '<fieldset>', ko: '입력 칸 묶음', cat: 'form', lv: 2, kind: 'el', box: 'block',
    easy: '서로 관계있는 입력 칸을 테두리로 묶어요. 묶음의 제목은 맨 처음에 legend 로 적어요.',
    pro: '역할이 group 이고 legend 의 글이 그 이름이 돼요. 그래서 화면 낭독기가 안의 칸을 읽을 때 무엇에 대한 칸인지 함께 알려 줘요. radio 나 checkbox 여럿이 한 질문에 딸려 있을 때 특히 필요해요. disabled 를 붙이면 안의 입력 칸이 모두 막히고 값도 보내지지 않아요. 다만 첫 legend 안에 든 칸은 막히지 않아요.',
    tips: ['radio 묶음에는 fieldset 과 legend 로 질문을 붙여 줘요.', '테두리가 싫으면 CSS 로 border 를 없애고 태그는 그대로 둬요.', '기본 스타일에 min-width: min-content 가 있어서 좁은 화면에서 넘칠 수 있어요. min-width: 0 으로 풀어요.'],
    code: `<fieldset>
  <legend>방 고르기</legend>
  <input type="radio" id="sea" name="room" value="sea" checked>
  <label for="sea">바다 쪽 방</label>
  <input type="radio" id="hill" name="room" value="hill">
  <label for="hill">산 쪽 방</label>
</fieldset>`,
    attrs: [['disabled', '안의 입력 칸을 모두 막아요'], ['name', 'JS 에서 찾을 때의 이름'], ['form', '이을 form 의 id']],
    parent: ['form', 'section', 'div'], child: ['legend', 'label', 'input'], role: 'group',
    see: ['legend', 'input-radio', 'input-checkbox', 'form', 'attr-disabled', 'optgroup', 'make-survey', 'role-form'],
    kw: '필드셋 그룹 묶기 상자 구역',
  },
  {
    id: 'legend', name: '<legend>', ko: '묶음 제목', cat: 'form', lv: 2, kind: 'el', box: 'etc',
    easy: 'fieldset 으로 묶은 입력 칸들의 제목이에요. 테두리 선 위에 걸쳐서 보여요.',
    pro: 'fieldset 의 첫 자식으로 하나만 둬요. 그 글이 fieldset 의 접근성 이름이 되어, 화면 낭독기가 묶음에 들어갈 때 함께 읽어 줘요. 안에는 글자와 함께 h2 같은 제목 태그도 넣을 수 있어요. 테두리 위에 걸치는 자리는 브라우저가 따로 그리는 것이라 CSS 로 옮기기 까다로워요.',
    tips: ['fieldset 의 맨 처음에 하나만 둬요.', '제목은 짧게 써요. 화면 낭독기에 따라 칸마다 되풀이해 읽어요.'],
    code: `<fieldset>
  <legend>소식 받기</legend>
  <label><input type="checkbox" name="news" value="mail"> 이메일</label>
  <label><input type="checkbox" name="news" value="text"> 문자</label>
</fieldset>`,
    parent: ['fieldset'], role: '없음',
    see: ['fieldset', 'label', 'input-radio', 'input-checkbox', 'caption', 'figcaption'],
    kw: '레전드 범례 그룹 이름 캡션',
  },
  {
    id: 'output', name: '<output>', ko: '계산 결과', cat: 'form', lv: 3, kind: 'el', box: 'inline',
    easy: '계산한 값이나 사용자가 한 일의 결과를 보여 주는 자리예요. 개수를 바꾸면 합계가 바뀌는 곳처럼, JS 가 결과를 써넣는 곳에 써요.',
    pro: '역할이 status 라서 내용이 바뀌면 화면 낭독기가 하던 말을 끊지 않고 새 값을 읽어 줘요. for 에는 계산에 쓰인 입력 칸의 id 를 띄어쓰기로 나눠 적어요. name 을 붙여도 폼과 함께 보내지지는 않아요. JS 에서는 value 로 내용을 읽고 써요.',
    tips: ['값을 저절로 계산해 주지는 않아요. JS 로 value 를 바꿔 줘야 해요.', '서버로도 보내야 하는 값이면 hidden 입력 칸에 같이 넣어요.'],
    code: `<form oninput="total.value = people.value * 45000">
  <label for="people">여행 인원</label>
  <input id="people" name="people" type="number" value="2" min="1">
  <p>경비 <output name="total" for="people">90000</output>원</p>
</form>`,
    attrs: [['for', '계산에 쓰인 입력 칸의 id 들'], ['name', 'JS 에서 찾을 때의 이름'], ['form', '이을 form 의 id']],
    parent: ['form', 'p', 'label'], role: 'status',
    see: ['input-range', 'input-number', 'progress', 'meter', 'attr-for', 'js:event-input', 'role-status', 'make-translate-form'],
    kw: '아웃풋 출력 실시간 계산기 총액',
  },
  {
    id: 'progress', name: '<progress>', ko: '진행 막대', cat: 'form', lv: 2, kind: 'el', box: 'inline',
    easy: '일이 얼마나 끝났는지 보여 주는 막대예요. 파일 올리기처럼 끝이 있는 일에 써요. 남은 재고나 점수처럼 잰 값은 meter 로 보여 줘요.',
    pro: 'value 는 0 부터 max 까지이고 max 의 초깃값은 1 이에요. min 은 없어서 늘 0 에서 시작해요. value 를 빼면 얼마나 걸릴지 모르는 상태가 되어, 보통 막대가 움직이는 꼴로 보여요. 태그 사이의 글은 progress 를 모르는 옛 브라우저에서만 보여요.',
    tips: ['max 를 안 적으면 1 이라서 value="70" 은 꽉 찬 막대가 돼요.', '무엇이 진행되는지 label 로 이름을 붙여요.', '막대 색은 CSS 의 accent-color 로 바꿔요.'],
    code: `<p>
  <label for="upload">사진 올리는 중</label>
  <progress id="upload" value="70" max="100">70%</progress>
</p>
<p>
  <label for="wait">기다리는 중</label>
  <progress id="wait"></progress>
</p>`,
    attrs: [['value', '지금까지 한 만큼', '70'], ['max', '다 끝났을 때의 값', '100']],
    parent: ['label', 'p', 'div'], role: 'progressbar',
    see: ['meter', 'output', 'label', 'css:accent-color', 'css:appearance', 'vs-progress-meter', 'role-progressbar'],
    kw: '진행바 프로그레스바 프로그레스 로딩 바 진척 퍼센트 진행률 webkit-progress-bar webkit-progress-value moz-progress-bar',
  },
  {
    id: 'meter', name: '<meter>', ko: '잰 값 막대', cat: 'form', lv: 3, kind: 'el', box: 'inline',
    easy: '정해진 범위 안에서 잰 값을 막대로 보여 줘요. 남은 배터리, 저장 공간, 점수 같은 것이에요. 일이 얼마나 끝났는지는 progress 로 보여 줘요.',
    pro: 'min 과 max 의 초깃값은 0 과 1 이에요. low 와 high 로 범위를 낮은 구간, 가운데, 높은 구간으로 나눠요. optimum 은 어느 쪽이 좋은 값인지 알려 줘요. 브라우저는 보통 값이 좋은 구간에 있으면 초록, 한 구간 떨어지면 노랑, 반대쪽 끝이면 빨강으로 그려요. 키나 몸무게처럼 끝이 정해지지 않은 값에는 쓰지 않아요.',
    tips: ['색만으로는 뜻이 전해지지 않으니 숫자나 글도 함께 적어요.', '태그 사이에 값을 글로 적어 둬요. meter 를 모르는 브라우저에서 대신 보여요.', 'min 과 max 를 안 적으면 0 과 1 사이의 값만 뜻이 있어요.'],
    code: `<p>
  <label for="phone">휴대폰 배터리</label>
  <meter id="phone" value="15"
    min="0" max="100" low="20" high="60" optimum="100">15%</meter>
</p>
<p>
  <label for="camera">카메라 배터리</label>
  <meter id="camera" value="85"
    min="0" max="100" low="20" high="60" optimum="100">85%</meter>
</p>`,
    attrs: [['value', '잰 값'], ['min · max', '범위의 양 끝', '0 · 100'], ['low · high', '낮은 구간과 높은 구간의 경계', '20 · 60'], ['optimum', '가장 좋은 값', '100']],
    parent: ['label', 'p', 'div'], role: 'meter',
    see: ['progress', 'output', 'input-range', 'label', 'attr-high-low', 'role-meter'],
    kw: '미터 게이지 계기 수치 눈금 용량 webkit-meter-bar',
  },
] satisfies HtmlEntry[]

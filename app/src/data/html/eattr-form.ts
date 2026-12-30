// 요소별 속성 (폼 · 목록 · 글): 정해진 태그에서만 뜻이 있어요
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'attr-action', name: 'action', ko: '보낼 주소', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'form 태그에서 적은 값을 어느 주소로 보낼지 정해요. 안 적으면 지금 보고 있는 페이지의 주소로 보내요.',
    pro: '값은 주소이고, 짧은 주소는 지금 문서의 주소를 기준으로 풀어요. base 태그가 있으면 그 주소가 기준이에요. 안 적거나 비워 두면 지금 문서의 주소로 보내요. 값을 어떻게 실을지는 method 와 enctype 이 정해요. 보내기 단추에 formaction 이 있으면 그 단추로 보낼 때만 그 주소를 써요. JS 의 form.action 은 속성이 없어도 풀린 전체 주소를 돌려줘요.',
    tips: ['method="get" 이면 action 주소의 ? 뒤에 적은 값이 지워지고 폼의 값으로 바뀌어요. 늘 보낼 값은 hidden 칸에 넣어요.', 'JS 로 보내더라도 action 을 적어 두면, JS 가 꺼지거나 오류가 나도 폼이 그대로 동작해요.', '연습용 예시의 action="#" 은 지금 페이지로 다시 보낸다는 뜻이에요.'],
    code: `<form action="/trips/apply" method="post">
  <p>
    <label for="city">도시</label>
    <input id="city" name="city" value="제주">
  </p>
  <p>
    <label for="people">인원</label>
    <input id="people" type="number" name="people" value="2">
  </p>
  <button type="submit">신청하기</button>
</form>
<p>보내면 /trips/apply 주소로 city 와 people 이 가요.</p>`,
    attrs: [['/trips/apply', '사이트의 맨 위에서부터 찾는 주소'], ['apply', '지금 문서가 있는 폴더에서부터 찾는 주소'], ['""', '지금 문서의 주소로 보내요 (안 적은 것과 같아요)']],
    mdn: 'Web/HTML/Element/form#action',
    see: ['form', 'attr-method', 'attr-enctype', 'attr-formaction', 'attr-name', 'js:event-submit'],
    kw: '액션 전송 주소 제출 주소 폼 보낼 곳 서버 주소 폼 전송 url',
  },
  {
    id: 'attr-method', name: 'method', ko: '보내는 방식', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'form 태그에서 값을 어떻게 보낼지 정해요. get 은 값을 주소 뒤에 붙여 보내고, post 는 주소에 드러나지 않게 따로 실어 보내요.',
    pro: '초깃값은 get 이에요. get 은 값을 ?city=busan&people=2 처럼 주소 뒤에 붙이고, 이때 enctype 은 쓰지 않아요. post 는 값을 요청 본문에 enctype 의 꼴로 실어 보내요. dialog 는 dialog 안의 폼에서 쓰고, 보내는 대신 상자를 닫아요. 대소문자는 가리지 않고, put 이나 delete 처럼 모르는 값은 get 으로 다뤄요. 보내기 단추에 formmethod 가 있으면 그 단추로 보낼 때만 바뀌어요.',
    tips: ['put 이나 delete 같은 방식은 폼으로 보낼 수 없어요. 그런 요청은 JS 의 fetch 로 보내요.', 'post 도 값을 감추지는 않아요. 비밀번호는 https 주소에서 post 로 보내요.', 'post 로 받은 결과 페이지를 새로 고치면 다시 보낼지 묻는 창이 떠요. 받은 뒤 서버가 다른 주소로 옮겨 주면 막을 수 있어요.'],
    code: `<form action="/search" method="get">
  <label for="q">도시 찾기</label>
  <input id="q" name="city" value="부산">
  <button type="submit">찾기 (get)</button>
</form>
<form action="/diary" method="post">
  <label for="memo">오늘의 기록</label>
  <input id="memo" name="memo" value="비가 와요">
  <button type="submit">저장 (post)</button>
</form>`,
    attrs: [['get', '값을 주소 뒤에 ?이름=값 으로 붙여요 (초깃값)'], ['post', '값을 요청 본문에 실어 보내요'], ['dialog', 'dialog 안의 폼에서 보내지 않고 상자를 닫아요']],
    mdn: 'Web/HTML/Element/form#method',
    see: ['form', 'attr-action', 'attr-enctype', 'attr-formaction', 'dialog', 'js:fetch-options', 'vs-get-post'],
    kw: '메소드 메서드 겟 포스트 GET POST 전송 방식 요청 방식 쿼리 스트링 http',
  },
  {
    id: 'attr-enctype', name: 'enctype', ko: '값을 싸는 방식', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'form 태그에서 post 로 보낼 때 값을 어떤 꼴로 묶을지 정해요. 파일을 보내려면 multipart/form-data 를 적어야 해요.',
    pro: '초깃값은 application/x-www-form-urlencoded 예요. 이름=값 을 & 로 잇고, 빈칸은 + 로, 한글은 %EC%A0%9C 같은 꼴로 바꿔 실어요. multipart/form-data 는 칸마다 따로 나눠 담아서 파일의 내용까지 실을 수 있어요. text/plain 은 사람이 읽기는 좋지만 프로그램이 정확히 풀 수 없어서 거의 쓰지 않아요. method 가 get 이면 enctype 은 무시돼요. 보내기 단추에 formenctype 이 있으면 그 단추로 보낼 때만 바뀌어요.',
    tips: ['파일 칸이 있는데 multipart/form-data 를 빼면 파일 내용 없이 이름만 가요.', 'method="post" 를 빼먹으면 enctype 을 적어도 get 으로 주소에 붙어 버려요.', 'fetch 로 FormData 를 보낼 때는 Content-Type 을 직접 적지 않아요. 브라우저가 나눔 표시(boundary)까지 넣어 줘요.'],
    code: `<form action="/upload" method="post" enctype="multipart/form-data">
  <p>
    <label for="photo">여행 사진</label>
    <input id="photo" type="file" name="photo" accept="image/*">
  </p>
  <p>
    <label for="caption">사진 설명</label>
    <input id="caption" name="caption" value="비 오는 제주">
  </p>
  <button type="submit">올리기</button>
</form>`,
    attrs: [['application/x-www-form-urlencoded', '이름=값 을 & 로 이어요 (초깃값)'], ['multipart/form-data', '칸마다 따로 담아요. 파일을 보낼 때 꼭 써요'], ['text/plain', '줄마다 이름=값 을 적어요. 프로그램이 정확히 풀 수 없어요']],
    mdn: 'Web/HTML/Element/form#enctype',
    see: ['form', 'attr-method', 'input-file', 'attr-accept', 'js:form-data', 'js:fetch-options', 'attr-formenctype'],
    kw: '인코딩 타입 엔크타입 파일 업로드 멀티파트 form-data 업로드 안 됨 urlencoded 폼 데이터',
  },
  {
    id: 'attr-novalidate', name: 'novalidate', ko: '검사 건너뛰기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'form 태그에 붙여서, 보낼 때 브라우저가 하는 검사를 건너뛰게 해요. 검사를 JS 로 직접 하고 싶을 때 써요.',
    pro: '불리언 속성이에요. 보낼 때의 검사와 안내 풍선만 끄고, 칸의 값이 맞는지는 그대로 따져요. 그래서 CSS 의 :invalid 와 JS 의 checkValidity(), validity 는 그대로 쓸 수 있어요. 보내기 단추 하나에서만 건너뛰려면 그 단추에 formnovalidate 를 적어요. 임시 저장처럼 덜 채운 채로 보내야 할 때 알맞아요.',
    tips: ['novalidate 를 적었으면 JS 로 검사를 꼭 대신 해요. 안 그러면 빈 칸도 그대로 보내져요.', 'JS 의 form.submit() 은 검사와 submit 이벤트를 건너뛰어요. 검사를 거치려면 requestSubmit() 을 불러요.', 'novalidate 는 form 에, formnovalidate 는 보내기 단추에 적어요. 자리를 바꿔 적으면 듣지 않아요.'],
    code: `<form action="#">
  <label for="mail1">이메일</label>
  <input id="mail1" type="email" name="mail" value="bom@" required>
  <button type="submit">검사하고 보내기</button>
</form>
<form action="#" novalidate>
  <label for="mail2">이메일</label>
  <input id="mail2" type="email" name="mail" value="bom@" required>
  <button type="submit">검사 없이 보내기</button>
</form>`,
    attrs: [['novalidate', 'form 에 적어요. 이 폼은 보낼 때 검사하지 않아요'], ['formnovalidate', '보내기 단추에 적어요. 이 단추로 보낼 때만 검사하지 않아요']],
    mdn: 'Web/HTML/Element/form#novalidate',
    see: ['form', 'attr-required', 'attr-formaction', 'idea-form-validation', 'js:event-invalid', 'css:user-invalid'],
    kw: '유효성 검사 끄기 검증 끄기 노밸리데이트 브라우저 검사 해제 직접 검사 임시 저장 validation',
  },
  {
    id: 'attr-form', name: 'form', ko: '속할 폼 정하기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: '입력 칸이나 단추에 form 의 id 를 적어서, form 태그 밖에 있어도 그 폼의 한 칸으로 다루게 해요.',
    pro: 'button, input, select, textarea, fieldset, output, object 에 적을 수 있어요. 같은 문서에 있는 form 의 id 를 적으면, 어디에 있든 그 폼과 함께 보내지고 검사를 받아요. 다른 form 안에 있어도 form 속성이 이겨요. 적은 id 의 form 이 없으면 어느 폼에도 속하지 않아요. form 안에 form 을 넣을 수 없으니 표의 줄마다 폼이 필요할 때 이렇게 이어요. JS 에서는 el.form 으로 속한 폼을, form.elements 로 이어진 칸을 모두 찾아요.',
    tips: ['form 속성에는 폼의 name 이 아니라 id 를 적어요.', 'id 를 잘못 적으면 감싼 form 에서도 빠져서 그 칸만 보내지지 않아요.', 'form 안에 form 을 넣으면 안쪽 form 태그는 무시돼요. 겹치지 말고 form 속성으로 이어요.'],
    code: `<form id="trip" action="#">
  <label for="city">도시</label>
  <input id="city" name="city" value="강릉">
</form>
<p>아래 칸과 단추는 form 밖에 있지만 form="trip" 으로 이어졌어요.</p>
<label for="people">인원</label>
<input id="people" type="number" name="people" value="3" form="trip">
<button type="submit" form="trip">신청하기</button>`,
    attrs: [['폼의 id', '이 칸이 속할 form 의 id', 'trip']],
    mdn: 'Web/HTML/Element/input#form',
    see: ['form', 'attr-formaction', 'attr-id', 'fieldset', 'js:form-elements'],
    kw: '폼 밖 버튼 폼 외부 입력 폼 연결 표 안의 폼 중첩 폼 폼 아이디 form 속성',
  },
  {
    id: 'attr-formaction', name: 'formaction', ko: '단추마다 보낼 곳', cat: 'eattr', lv: 3, kind: 'attr',
    easy: '보내기 단추에 적어서, 그 단추를 눌렀을 때만 폼을 다른 주소로 보내요. 한 폼에서 저장과 임시 저장을 나눌 때 써요.',
    pro: 'button type="submit", input type="submit", input type="image" 에 적어요. 이 단추로 보낼 때만 formaction 은 action 을, formmethod 는 method 를, formenctype 은 enctype 을, formtarget 은 target 을 바꿔요. formnovalidate 는 검사를 건너뛰어요. 폼에 적힌 설정은 그대로라서 다른 단추에는 영향이 없어요. 글자 칸에서 Enter 를 누르면 폼의 첫 보내기 단추로 보낸 것으로 쳐서 그 단추의 설정을 따라요. JS 의 requestSubmit(단추) 도 마찬가지예요.',
    tips: ['Enter 로 보내면 첫 번째 보내기 단추의 설정을 따라요. 기본으로 쓸 단추를 맨 앞에 둬요.', 'type="button" 인 단추에 적으면 아무 일도 하지 않아요.', 'formtarget="_blank" 로 미리보기를 새 탭에 띄우면 쓰던 폼은 그대로 남아요.'],
    code: `<form action="/save" method="post">
  <label for="memo">오늘의 기록</label>
  <input id="memo" name="memo" required>
  <button type="submit">저장</button>
  <button type="submit" formaction="/draft" formnovalidate>임시 저장</button>
  <button type="submit" formaction="/preview" formtarget="_blank">
    미리보기
  </button>
</form>`,
    attrs: [['formaction', '이 단추로 보낼 주소', '/draft'], ['formmethod', '이 단추로 보낼 방식', 'get · post · dialog'], ['formenctype', '이 단추로 보낼 때 값을 싸는 방식', 'multipart/form-data'], ['formtarget', '이 단추로 보낸 결과를 열 곳', '_self · _blank'], ['formnovalidate', '이 단추로 보낼 때는 검사하지 않아요']],
    mdn: 'Web/HTML/Element/button#formaction',
    see: ['attr-action', 'attr-method', 'attr-novalidate', 'input-submit', 'button', 'attr-target', 'attr-formmethod'],
    kw: '폼액션 버튼마다 다른 주소 버튼별 전송 임시 저장 미리보기 formmethod formtarget formenctype formnovalidate 서브밋 버튼',
  },
  {
    id: 'attr-accept', name: 'accept', ko: '고를 파일 종류', cat: 'eattr', lv: 2, kind: 'attr',
    easy: '파일 올리기 칸에서 고르는 창에 어떤 종류의 파일을 먼저 보여 줄지 정해요. 사진만 받는 칸이면 image/* 를 적어요.',
    pro: '쉼표로 여러 개를 적고, 값은 세 가지 꼴이에요. .pdf 처럼 점으로 시작하는 확장자, image/png 같은 MIME 타입, image/* 처럼 그 갈래의 파일 모두예요. 고르는 창의 거름일 뿐 보낼 때 검사하지 않아서, 다른 종류의 파일도 들어올 수 있어요. 휴대폰에서 image/* 를 적으면 사진첩과 카메라를 고르는 메뉴가 뜨기도 해요. input type="file" 에만 뜻이 있어요.',
    tips: ['기기마다 확장자와 MIME 타입을 잇는 방식이 달라요. .jpg, .jpeg, image/jpeg 처럼 둘 다 적으면 덜 어긋나요.', '파일의 종류는 서버에서 내용을 보고 다시 확인해요. 이름만 바꾼 파일도 통과해요.', 'JS 의 file.type 은 확장자로 짐작한 값이에요. 비어 있을 때도 있어요.'],
    code: `<p>
  <label for="photo">여행 사진</label>
  <input id="photo" type="file" name="photo" accept="image/*">
</p>
<p>
  <label for="plan">일정표 (PDF)</label>
  <input id="plan" type="file" name="plan" accept=".pdf,application/pdf">
</p>
<p>
  <label for="any">아무 파일</label>
  <input id="any" type="file" name="any">
</p>`,
    attrs: [['image/*', '모든 그림 파일'], ['audio/* · video/*', '모든 소리 파일, 모든 영상 파일'], ['.pdf · .txt', '점으로 시작하는 확장자'], ['image/png · application/pdf', 'MIME 타입 하나'], ['image/*,.pdf', '쉼표로 여러 개를 이어 적어요']],
    see: ['input-file', 'attr-capture', 'attr-multiple', 'attr-enctype', 'js:blob-file', 'js:file-reader', 'accept-extension'],
    kw: '어셉트 파일 형식 제한 확장자 제한 이미지만 업로드 업로드 제한 MIME',
    mdn: 'Web/HTML/Attributes/accept',
  },
  {
    id: 'attr-capture', name: 'capture', ko: '바로 찍어 올리기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: '휴대폰에서 파일 올리기 칸을 누르면 사진첩 대신 카메라를 바로 열어요. 앞 카메라는 user, 뒤 카메라는 environment 예요.',
    pro: 'input type="file" 에 적고, accept 에 image/*, video/*, audio/* 처럼 무엇을 찍을지 함께 적어요. 휴대폰 브라우저는 고르는 창 대신 카메라나 녹음 화면을 바로 열고, 찍은 것이 고른 파일이 돼요. 값 없이 적으면 어느 카메라를 쓸지 브라우저가 정해요. PC 브라우저는 이 속성을 무시하고 평소처럼 고르는 창을 열어요. 페이지 안에 카메라 화면을 띄우려면 JS 의 getUserMedia() 를 써요.',
    tips: ['capture 가 있으면 사진첩의 사진을 고를 수 없는 기기가 많아요. 둘 다 받으려면 capture 를 빼요.', 'user 와 environment 를 그대로 따르는지는 기기와 브라우저마다 달라요.', 'PC 에서는 달라지는 것이 없으니 휴대폰으로 열어 봐요.'],
    code: `<p>
  <label for="selfie">얼굴 사진 (앞 카메라)</label>
  <input id="selfie" type="file" accept="image/*" capture="user">
</p>
<p>
  <label for="view">풍경 사진 (뒤 카메라)</label>
  <input id="view" type="file" accept="image/*" capture="environment">
</p>
<p>휴대폰에서 칸을 누르면 카메라가 바로 열려요.</p>`,
    attrs: [['user', '앞 카메라 (사용자를 보는 쪽)'], ['environment', '뒤 카메라 (바깥을 보는 쪽)'], ['capture', '값 없이 적으면 브라우저가 골라요']],
    see: ['input-file', 'attr-accept', 'attr-multiple', 'js:get-user-media', 'js:blob-file'],
    kw: '카메라 바로 열기 촬영 업로드 셀카 전면 카메라 후면 카메라 모바일 카메라 녹음 캡처',
    mdn: 'Web/HTML/Attributes/capture',
  },
  {
    id: 'attr-size', name: 'size', ko: '칸의 보이는 크기', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'input 태그에서는 칸이 몇 글자 너비로 보일지, select 태그에서는 목록이 몇 줄 펼쳐져 보일지 정해요.',
    pro: 'input 에서는 text, search, tel, url, email, password 칸에 쓰고 초깃값은 20 이에요. 브라우저가 글자의 평균 너비로 셈해서, 실제로 보이는 글자 수는 글꼴과 언어에 따라 달라요. 적을 수 있는 글자 수는 막지 않아요. select 에서는 한 번에 보이는 줄 수예요. 초깃값은 multiple 이 없으면 1, 있으면 4 이고, 2 이상이면 펼친 목록 상자로 그려요. CSS 의 width 와 height 가 있으면 CSS 가 이겨요.',
    tips: ['글자 수를 막으려면 size 가 아니라 maxlength 를 써요.', 'number 칸에는 size 가 듣지 않아요. 너비는 CSS 로 정해요.', '휴대폰 브라우저는 select 의 size 를 무시하고 평소의 고르는 창을 띄우기도 해요.'],
    code: `<p>
  <label for="zip">우편번호</label>
  <input id="zip" name="zip" size="5">
  <label for="addr">주소</label>
  <input id="addr" name="addr" size="30">
</p>
<label for="city">들를 도시</label>
<select id="city" name="city" size="3">
  <option>서울</option>
  <option>부산</option>
  <option>제주</option>
  <option>강릉</option>
</select>`,
    attrs: [['input 의 size', '보이는 글자 수 (초깃값 20)', '5 · 30'], ['select 의 size', '한 번에 보이는 줄 수 (초깃값 1, multiple 이면 4)', '3']],
    see: ['input-text', 'select', 'attr-maxlength', 'attr-multiple', 'attr-rows-cols', 'css:unit-ch'],
    kw: '사이즈 입력창 너비 칸 크기 글자 수 목록 줄 수 리스트 박스 셀렉트 높이',
    mdn: 'Web/HTML/Attributes/size',
  },
  {
    id: 'attr-list', name: 'list', ko: '추천 목록 잇기', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'input 태그에 datalist 의 id 를 적어서, 칸을 누르거나 적을 때 그 목록의 값을 추천해 보여 줘요.',
    pro: 'text, search, url, tel, email, number 칸과 date, time, range, color 같은 칸에 써요. password, checkbox, radio, file 칸에는 듣지 않아요. 칸에 들어가는 것은 option 의 value 이고, label 을 함께 보여 주는 브라우저도 있어요. disabled 인 option 은 추천하지 않아요. range 에 이으면 눈금으로, color 에 이으면 색 견본으로 보여 주는 브라우저가 있어요. JS 의 input.list 는 이어진 datalist 를 돌려주고, 읽기만 할 수 있어요.',
    tips: ['목록 밖의 값도 그대로 보내져요. 목록 안에서만 고르게 하려면 select 를 써요.', '이은 목록을 JS 로 바꾸려면 input.list 가 아니라 setAttribute(\'list\', id) 를 불러요.', 'label 과 value 가 다르면 칸에는 value 가 들어가요. 보이는 이름과 넣을 값을 헷갈리지 않게 적어요.'],
    code: `<label for="city">가고 싶은 도시</label>
<input id="city" name="city" list="cities">
<datalist id="cities">
  <option value="서울"></option>
  <option value="부산"></option>
  <option value="제주"></option>
</datalist>
<label for="temp">기온</label>
<input id="temp" type="range" min="-10" max="30" list="temps">
<datalist id="temps">
  <option value="-10"></option>
  <option value="10"></option>
  <option value="30"></option>
</datalist>`,
    attrs: [['datalist 의 id', '추천할 값을 담은 목록', 'cities']],
    mdn: 'Web/HTML/Element/input#list',
    see: ['datalist', 'option', 'input-text', 'input-range', 'select', 'attr-autocomplete'],
    kw: '리스트 자동 완성 자동완성 목록 검색어 제안 콤보박스 입력 추천 datalist 연결 눈금',
  },
  {
    id: 'attr-label', name: 'label', ko: '보여 줄 이름', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'option, optgroup, track 태그에서 목록이나 메뉴에 보여 줄 이름을 정해요. 이름표를 붙이는 label 태그와는 다른 속성이에요.',
    pro: 'option 에 적으면 목록에 내용 대신 label 을 보여 줘요. value 가 없을 때 보내는 값은 label 이 아니라 option 의 글이에요. optgroup 에서는 묶음의 제목이에요. 명세로는 첫 자식으로 legend 를 두면 그 글이 제목이 되어 label 을 빼도 돼요. 하지만 파이어폭스는 펼친 목록의 제목을 아직 label 에서만 가져와요. 그러니 legend 를 써도 label 을 함께 적어 둬요. track 에서는 자막을 고르는 메뉴에 보일 이름이에요. 이름표를 붙이는 label 태그나, 화면 낭독기에 이름을 알리는 aria-label 과는 다른 것이에요.',
    tips: ['입력 칸의 이름은 label 속성이 아니라 label 태그로 붙여요.', 'option 의 글을 비우고 label 만 적으면 value 가 없을 때 빈 값이 가요. 이때는 value 를 꼭 적어요.', '자막 track 이 여럿이면 label 을 적어 둬요. 메뉴에서 어느 자막인지 알아보기 쉬워져요.'],
    code: `<label for="city">도시</label>
<select id="city" name="city">
  <optgroup label="바다가 있는 곳">
    <option label="부산 (맑음)">부산</option>
    <option value="jeju">제주 (label 없음)</option>
  </optgroup>
  <optgroup label="산이 있는 곳">
    <option label="평창 (눈)">평창</option>
  </optgroup>
</select>`,
    attrs: [['option 의 label', '목록에 보일 이름 (없으면 option 의 글)', '부산 (맑음)'], ['optgroup 의 label', '묶음의 제목 (꼭 적어요)', '바다가 있는 곳'], ['track 의 label', '자막 메뉴에 보일 이름', '한국어 자막']],
    mdn: 'Web/HTML/Element/option#label',
    see: ['option', 'optgroup', 'track', 'label', 'attr-value', 'attr-aria'],
    kw: '라벨 속성 옵션 표시 이름 옵션 그룹 제목 자막 메뉴 이름 optgroup label option label track label',
  },
  {
    id: 'attr-rows-cols', name: 'rows · cols', ko: '글 칸의 줄 수와 너비', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'textarea 태그에서 글 칸이 몇 줄 높이(rows), 몇 글자 너비(cols)로 보일지 정해요. 적을 수 있는 글의 양은 바뀌지 않아요.',
    pro: 'rows 의 초깃값은 2, cols 의 초깃값은 20 이고, 0 보다 큰 정수만 받아요. 줄 높이와 글자의 평균 너비로 크기를 셈해서, 실제로 보이는 글자 수는 글꼴에 따라 달라요. CSS 의 width 와 height 가 있으면 CSS 가 이겨요. 사용자가 모서리를 끌어 크기를 바꾸면 style 속성에 width 와 height 가 적혀요. 끌어서 바꾸지 못하게 하려면 CSS 의 resize 를 써요.',
    tips: ['글자 수를 막으려면 rows, cols 가 아니라 maxlength 를 써요.', '한글은 영문보다 넓어서 한 줄에 cols 에 적은 수보다 적은 글자가 보여요.', '글이 rows 보다 길어지면 칸은 그대로이고 굴림막대가 생겨요.'],
    code: `<p>
  <label for="short">한 줄 소감</label>
  <textarea id="short" name="short" rows="1" cols="20"></textarea>
</p>
<p>
  <label for="diary">여행 일기</label>
  <textarea id="diary" name="diary" rows="5" cols="40"></textarea>
</p>
<p>
  <label for="memo">메모 (초깃값 2줄, 20글자)</label>
  <textarea id="memo" name="memo"></textarea>
</p>`,
    attrs: [['rows', '보이는 줄 수 (초깃값 2)', '5'], ['cols', '한 줄에 보이는 글자 수 (초깃값 20)', '40']],
    mdn: 'Web/HTML/Element/textarea#rows',
    see: ['textarea', 'attr-wrap', 'attr-maxlength', 'attr-size', 'css:resize', 'css:height'],
    kw: '로우 콜 rows cols 텍스트 영역 크기 여러 줄 입력 칸 높이 글 칸 너비 textarea 크기',
  },
  {
    id: 'attr-wrap', name: 'wrap', ko: '보낼 때 줄바꿈', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'textarea 태그에서, 칸 끝에서 저절로 꺾인 줄을 보낼 때 줄바꿈으로 넣을지 정해요. 초깃값 soft 는 넣지 않고, hard 는 넣어요.',
    pro: 'soft 는 화면에서만 꺾고, 보낼 때는 사용자가 Enter 로 바꾼 줄만 남겨요. hard 는 보낼 때 꺾인 자리마다 줄바꿈을 넣어요. 꺾는 너비를 cols 로 셈해서 hard 는 cols 와 함께 적도록 정해져 있어요. 넣은 줄바꿈은 보내는 값에만 생기고, 화면과 JS 의 textarea.value 에는 없어요. 보낼 때 줄바꿈은 모두 \\r\\n 이 돼요.',
    tips: ['보낸 글의 줄 모양을 화면과 같게 받아야 할 때만 hard 를 써요. 보통은 초깃값 soft 로 둬요.', 'hard 로 넣은 줄바꿈은 보낼 때만 생겨요. JS 로 value 를 읽어 보내면 들어 있지 않아요.', '꺾지 않고 옆으로 굴리려면 표준이 아닌 wrap="off" 보다 CSS 의 white-space: pre 를 써요.'],
    code: `<form action="#" method="post">
  <label>
    soft (초깃값)
    <textarea name="soft" cols="12">제주는 오늘 비가 와요.</textarea>
  </label>
  <label>
    hard
    <textarea name="hard" cols="12" wrap="hard">제주는 오늘 비가 와요.</textarea>
  </label>
  <button type="submit">보내 보기</button>
</form>`,
    attrs: [['soft', '저절로 꺾인 줄은 보낼 때 넣지 않아요 (초깃값)'], ['hard', '보낼 때 꺾인 자리마다 줄바꿈을 넣어요 (cols 와 함께)'], ['off', '꺾지 않고 옆으로 굴려요 (표준 값이 아니에요)']],
    mdn: 'Web/HTML/Element/textarea#wrap',
    see: ['textarea', 'attr-rows-cols', 'attr-maxlength', 'css:white-space', 'css:overflow-wrap'],
    kw: '랩 줄바꿈 자동 줄바꿈 하드 랩 소프트 랩 textarea 줄 바꿈 전송 개행 wrap hard',
  },
  {
    id: 'attr-high-low', name: 'low · high · optimum', ko: '좋고 나쁜 구간', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'meter 태그에서 낮은 구간과 높은 구간의 경계(low, high), 가장 좋은 값(optimum)을 정해요. 브라우저는 값이 좋은 구간에 있는지 보고 막대 색을 바꿔요.',
    pro: 'low 와 high 는 min 과 max 사이를 세 구간으로 나눠요. low 를 안 적으면 min, high 를 안 적으면 max 가 되고, 범위를 벗어난 값은 가까운 끝으로 당겨요. high 가 low 보다 작으면 low 와 같아져요. optimum 을 안 적으면 min 과 max 의 한가운데예요. optimum 이 든 구간에 값이 있으면 좋음(보통 초록), 바로 옆 구간이면 덜 좋음(노랑), 반대쪽 끝 구간이면 나쁨(빨강)으로 그려요. optimum 이 가운데 구간에 있으면 양쪽 끝이 모두 덜 좋음이라 빨강은 나오지 않아요.',
    tips: ['클수록 좋은 값이면 optimum 을 max 쪽에, 작을수록 좋은 값이면 min 쪽에 적어요.', '막대 색을 바꾸는 선택자는 브라우저마다 달라요. 색만 믿지 말고 글로도 값을 알려요.', 'low 를 high 보다 크게 적으면 가운데 구간이 없어져요.'],
    code: `<label>
  카메라 배터리 (클수록 좋아요)
  <meter max="100" low="20" high="60" optimum="100" value="85">85%</meter>
</label>
<label>
  미세먼지 (작을수록 좋아요)
  <meter max="150" low="30" high="80" optimum="0" value="120">120</meter>
</label>
<label>
  습도 (가운데가 좋아요)
  <meter max="100" low="40" high="60" optimum="50" value="75">75%</meter>
</label>`,
    css: 'label { display: block; }',
    attrs: [['low', '낮은 구간이 끝나는 값 (없으면 min)', '20'], ['high', '높은 구간이 시작하는 값 (없으면 max)', '60'], ['optimum', '가장 좋은 값 (없으면 한가운데)', '100']],
    mdn: 'Web/HTML/Element/meter#high',
    see: ['meter', 'progress', 'attr-min-max', 'attr-value', 'css:appearance'],
    kw: '로우 하이 옵티멈 게이지 색 미터 구간 배터리 표시 좋음 나쁨 meter 색깔 경고 구간',
  },
  {
    id: 'attr-open', name: 'open', ko: '펼친 상태', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'details 태그는 처음부터 펼쳐 두고, dialog 태그는 처음부터 보이게 해요. 값 없이 이름만 적어요.',
    pro: '불리언 속성이라 적기만 하면 켜져요. 체크 상자의 checked 는 눌러도 그대로지만, details 의 open 은 사용자가 summary 를 눌러 여닫을 때마다 붙었다 떨어져요. 그래서 CSS 의 details[open] 과 JS 의 el.open 으로 지금 상태를 알아요. 여닫힐 때는 toggle 이벤트가 오고, JS 로 open 을 바꿔도 와요. dialog 에 적으면 모달이 아닌 상자로 보여요. dialog 는 open 을 직접 붙이기보다 show(), showModal(), close() 로 여닫아요.',
    tips: ['open="false" 라고 적어도 열려요. 닫으려면 속성을 아예 빼요.', 'dialog 는 close() 로 닫아요. close(\'ok\') 처럼 넘긴 값은 returnValue 로 읽어요.', 'name 이 같은 details 는 하나만 열려요. 둘 다 open 으로 적으면 앞의 것만 열린 채로 남아요.'],
    code: `<details open>
  <summary>준비물</summary>
  <p>우산, 바람막이, 보조 배터리</p>
</details>
<details>
  <summary>숙소</summary>
  <p>바닷가 앞 작은 집이에요.</p>
</details>
<dialog open aria-label="날씨 알림">
  <p>오늘 오후에 비 소식이 있어요.</p>
</dialog>`,
    css: 'details[open] > summary { color: #3451c6; }',
    attrs: [['details 의 open', '처음부터 펼쳐요. 여닫을 때마다 붙었다 떨어져요'], ['dialog 의 open', '모달이 아닌 상자로 보여요. 보통은 show() 로 열어요']],
    mdn: 'Web/HTML/Element/details#open',
    see: ['details', 'dialog', 'summary', 'attr-checked', 'js:event-toggle', 'js:dialog-show-modal'],
    kw: '오픈 펼침 기본 펼치기 처음부터 열기 아코디언 열림 상태 details open dialog open 접기',
  },
  {
    id: 'attr-popovertarget', name: 'popovertarget · popovertargetaction', ko: '팝오버 여닫는 단추', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'button 태그에 팝오버의 id 를 적으면 JS 없이도 단추로 팝오버를 열고 닫아요. popovertargetaction 으로 열기만, 닫기만 하게 정할 수도 있어요.',
    pro: 'button, 그리고 type 이 button, submit, reset, image 인 input 에 적어요. 이어질 요소에는 popover 속성이 있어야 해요. popovertargetaction 의 초깃값은 toggle 이고, show 는 열기만, hide 는 닫기만 해요. 단추가 disabled 이거나 폼 안의 보내기 단추면 팝오버를 다루지 않아요. 이렇게 이으면 팝오버가 열렸는지를 브라우저가 화면 낭독기에 알려 주기도 해요. JS 에서는 button.popoverTargetElement 로 이어진 요소를 읽고 바꿔요.',
    tips: ['폼 안의 단추에는 type="button" 을 꼭 적어요. 빼면 보내기 단추가 되어 팝오버가 열리지 않아요.', '이어질 요소에 popover 속성이 없으면 눌러도 아무 일이 없어요.', '여닫기를 번갈아 하려면 popovertargetaction 을 빼요. 초깃값이 toggle 이에요.'],
    code: `<button type="button" popovertarget="weather">날씨 보기</button>
<button type="button" popovertarget="weather" popovertargetaction="show">
  열기만
</button>
<div id="weather" popover>
  <p>제주는 비, 15도예요.</p>
  <button type="button" popovertarget="weather" popovertargetaction="hide">
    닫기
  </button>
</div>
<form action="#">
  <button popovertarget="weather">보내기 단추라 열리지 않아요</button>
</form>`,
    css: `[popover] {
  padding: 12px;
  border: 1px solid #c9ced8;
  border-radius: 8px;
}`,
    attrs: [['popovertarget', '여닫을 팝오버의 id', 'weather'], ['popovertargetaction="toggle"', '열려 있으면 닫고 닫혀 있으면 열어요 (초깃값)'], ['popovertargetaction="show"', '열기만 해요'], ['popovertargetaction="hide"', '닫기만 해요']],
    mdn: 'Web/HTML/Element/button#popovertarget',
    see: ['attr-popover', 'button', 'dialog', 'js:popover-api', 'css:popover-open', 'js:event-toggle', 'attr-command', 'make-mega-menu'],
    kw: '팝오버 타겟 팝오버 버튼 팝업 열기 단추 토글 JS 없이 팝업 popover button 툴팁 메뉴 열기',
    since: 2024,
  },
  {
    id: 'attr-reversed-start', name: 'reversed · start', ko: '번호의 시작과 방향', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'ol 태그에서 번호를 몇부터 셀지(start), 거꾸로 셀지(reversed) 정해요. 목록이 중간에 끊겼다 이어질 때 써요.',
    pro: 'start 는 첫 항목의 번호이고 0 이나 음수도 적을 수 있어요. 값은 늘 숫자라서 type="a" 와 start="3" 을 함께 적으면 c 부터 세요. reversed 는 불리언 속성이고, start 가 없으면 항목 수에서 시작해 1 까지 줄어요. li 에 value 를 적어 한 항목의 번호를 바꾸면 다음 항목은 그 번호에서 이어 세요.',
    tips: ['목록 사이에 다른 글을 넣고 번호를 이으려면 뒤의 ol 에 start 를 적어요.', 'reversed 만 적으면 JS 의 ol.start 는 1 을 돌려줘요. 화면의 첫 번호와 달라요.', 'start 에는 숫자만 적어요. start="c" 처럼 글자를 적으면 무시돼요.'],
    code: `<ol>
  <li>공항으로 가요</li>
  <li>비행기를 타요</li>
</ol>
<p>여기서 잠깐 쉬어요.</p>
<ol start="3">
  <li>짐을 풀어요</li>
</ol>
<p>가고 싶은 도시 순위</p>
<ol reversed>
  <li>강릉</li>
  <li>부산</li>
  <li>제주</li>
</ol>`,
    attrs: [['start', '첫 항목의 번호 (늘 숫자로 적어요)', '3'], ['reversed', '번호를 거꾸로 세요 (값 없이 적어요)']],
    mdn: 'Web/HTML/Element/ol#reversed',
    see: ['ol', 'li', 'attr-type', 'css:counter-reset', 'css:list-style-type', 'css:marker'],
    kw: '리버스드 스타트 시작 번호 번호 거꾸로 역순 목록 순서 목록 번호 이어서 카운트다운 ol start reversed',
  },
  {
    id: 'attr-datetime', name: 'datetime', ko: '기계가 읽는 날짜', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'time, del, ins 태그에 컴퓨터가 읽을 수 있는 꼴로 날짜와 시간을 적어요. 화면에는 사람이 읽기 좋은 말을 쓰고, 정확한 값은 datetime 에 넣어요.',
    pro: 'time 에서는 2026, 2026-12, 2026-12-10 같은 날짜, 2026-W50 같은 주, 09:00 같은 시간을 적어요. 날짜와 시간은 T 나 빈칸으로 잇고, 끝에 Z 나 +09:00 을 붙여 시간대를 밝혀요. 걸린 시간은 PT2H30M 이나 2h 30m 처럼 적는데, 달과 해 단위는 쓸 수 없어요. del 과 ins 에서는 고친 날짜, 또는 시간대까지 붙인 날짜와 시간을 적어요. 브라우저는 이 값을 화면에 보이지 않고, JS 에서는 el.dateTime 으로 읽어요.',
    tips: ['해 없이 달과 날만 적을 때는 12-10 처럼 적어요.', '시간대를 안 붙이면 읽는 쪽이 시간대를 짐작해야 해요. 나라 밖 사람도 읽는 글이면 +09:00 을 붙여요.', 'JS 의 new Date().toISOString() 이 내는 값은 그대로 datetime 에 넣을 수 있어요.'],
    code: `<p>출발: <time datetime="2026-12-10T09:00+09:00">12월 10일 아침 9시</time></p>
<p>여행 달: <time datetime="2026-12">이번 달</time></p>
<p>배 타는 시간: <time datetime="PT2H30M">두 시간 반</time></p>
<p>
  첫날 묵을 곳:
  <del datetime="2026-12-09">부산</del>
  <ins datetime="2026-12-09">강릉</ins>
</p>`,
    css: `[datetime]::after {
  content: " [" attr(datetime) "]";
  color: #4f7a5a;
  font-size: 12px;
}`,
    attrs: [['2026-12-10', '날짜'], ['2026-12 · 2026', '달, 해'], ['2026-W50', '주 (그해의 50번째 주)'], ['09:00 · 09:00:30', '시간'], ['2026-12-10T09:00+09:00', '날짜와 시간, 시간대'], ['PT2H30M · 2h 30m', '걸린 시간 (time 에서만)']],
    mdn: 'Web/HTML/Element/time#datetime',
    see: ['time', 'del', 'ins', 'data', 'js:date-to-iso-string', 'css:fn-attr'],
    kw: '데이트타임 날짜 형식 시간 형식 ISO 8601 시간대 기간 표기 기계가 읽는 날짜 time datetime 수정 날짜',
  },
  {
    id: 'attr-cite', name: 'cite', ko: '인용한 곳의 주소', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'blockquote, q, del, ins 태그에 글을 가져온 곳이나 고친 까닭을 적은 문서의 주소를 적어요. 화면에는 보이지 않아요.',
    pro: '값은 주소이고, 짧은 주소는 문서의 주소를 기준으로 풀어요. 브라우저는 이 주소를 보여 주지도, 눌러 갈 수 있게 하지도 않아요. 검색 엔진이나 도구 같은 프로그램이 읽는 정보예요. 그래서 읽는 사람에게 출처를 알리려면 본문이나 figcaption 에 링크를 따로 적어요. JS 의 el.cite 는 풀린 전체 주소를 돌려줘요. 작품 이름을 적는 cite 태그와는 다른 것이에요.',
    tips: ['cite 속성에는 주소만 적어요. 사람 이름이나 책 이름은 본문의 cite 태그에 적어요.', 'CSS 의 attr(cite) 로 주소를 글로 보일 수는 있지만 눌러 갈 수는 없어요.', 'del 과 ins 의 cite 에는 고친 까닭을 적은 문서의 주소를 적어요.'],
    code: `<blockquote cite="/notes/jeju.html">
  <p>제주의 바람은 겨울에 가장 세요.</p>
</blockquote>
<p>
  친구가 말했어요.
  <q cite="/notes/gangneung.html">강릉은 오늘 맑아요.</q>
</p>
<p>
  출발 시간:
  <del cite="/notes/change.html">9시</del>
  <ins cite="/notes/change.html">10시</ins>
</p>`,
    css: `[cite]::after {
  content: " (" attr(cite) ")";
  color: #4f7a5a;
  font-size: 12px;
}`,
    attrs: [['주소', '가져온 곳이나 고친 까닭을 적은 문서', '/notes/jeju.html']],
    mdn: 'Web/HTML/Element/blockquote#cite',
    see: ['blockquote', 'q', 'del', 'ins', 'cite', 'figcaption'],
    kw: '사이트 인용 출처 인용 주소 출처 url 블록 인용 인용문 출처 표시 blockquote cite q cite',
  },
] satisfies HtmlEntry[]

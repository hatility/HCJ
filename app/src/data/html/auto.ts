// autocomplete 의 값들: 브라우저와 비밀번호 관리자가 무엇을 채워 줄지 정해요
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'auto-name', name: 'autocomplete="name"', ko: '이름 저절로 채우기', cat: 'autofill', lv: 2, kind: 'attr',
    easy: '브라우저에 저장해 둔 내 이름을 칸에 채워 줘요. 예약이나 신청서처럼 이름을 묻는 칸에 적어요.',
    pro: '성까지 붙인 전체 이름 하나를 채워요. 나라마다 이름의 꼴이 달라서, 표준도 성과 이름을 나누지 말고 한 칸으로 받으라고 권해요. 꼭 나눠야 하면 성에는 family-name, 이름에는 given-name 을 적어요. 화면에 보일 별명은 nickname 이에요. 이런 값을 적으면 브라우저뿐 아니라 보조 기술도 무슨 칸인지 알아요. 그래서 웹 접근성 지침(WCAG)도 자기 정보를 적는 칸에는 알맞은 값을 적으라고 해요.',
    tips: ['아무것도 안 뜨면 칸이 form 안에 있는지, name 이나 id 가 있는지, 보내기 단추가 있는지부터 봐요.', '같이 가는 친구의 이름처럼 남의 것을 적는 칸에는 적지 않아요. 내 이름이 들어가서 지우고 다시 적어야 해요.'],
    code: `<form action="#" method="post">
  <p>
    <label for="name">예약하는 사람</label>
    <input id="name" name="name" autocomplete="name" required>
  </p>
  <p>
    <label for="people">모두 몇 명</label>
    <input type="number" id="people" name="people" value="2" min="1">
  </p>
  <button>제주 숙소 예약하기</button>
</form>`,
    css: `p { margin: 0 0 14px; }
label {
  display: block;
  margin-bottom: 4px;
}
input {
  box-sizing: border-box;
  width: 220px;
  padding: 9px 12px;
  border: 1px solid #8a90a6;
  border-radius: 8px;
  font: inherit;
}
[type="number"] { width: 80px; }
button {
  padding: 9px 16px;
  border: 0;
  border-radius: 8px;
  background: #3451c6;
  color: #fff;
  font: inherit;
}
/* 칸을 누르면 브라우저가 이렇게 권해요 */
p:has([autocomplete="name"])::after {
  content: "나래";
  display: block;
  box-sizing: border-box;
  width: 220px;
  margin-top: 4px;
  padding: 9px 12px;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 2px 10px rgb(0 0 0 / 0.25);
  color: #3451c6;
  font-weight: 700;
}
form::after {
  content: "흰 상자는 흉내 낸 그림이에요.";
  display: block;
  margin-top: 12px;
  color: #5b6070;
  font-size: 13px;
}`,
    attrs: [['autocomplete', '채울 값의 종류', 'name · family-name · given-name'], ['name', '보낼 때 붙는 이름. 브라우저가 칸을 알아보는 데도 써요', 'name'], ['required', '비워 두면 보낼 수 없어요']],
    see: ['attr-autocomplete', 'auto-email', 'auto-organization', 'input-text', 'css:autofill'],
    kw: '이름 자동 입력 이름칸 자동 완성 성 이름 나누기 저장된 이름 안뜸 네임 예약자 이름',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#name',
  },
  {
    id: 'auto-email', name: 'autocomplete="email"', ko: '이메일 저절로 채우기', cat: 'autofill', lv: 2, kind: 'attr',
    easy: '저장해 둔 이메일 주소를 칸에 채워 줘요. 긴 주소를 손으로 치다가 한 글자 틀리는 일이 줄어요.',
    pro: '주소가 여럿 저장돼 있으면 목록에서 고르게 해요. 집에서 쓰는 메일과 회사 메일을 따로 받으면 autocomplete="work email" 처럼 앞에 home 이나 work 를 붙여요. 로그인할 때 적는 이메일 칸은 email 이 아니라 username 이에요. 그래야 비밀번호와 짝이 맞아요. type="email" 은 꼴을 검사하고 알맞은 자판을 띄울 뿐, 무엇을 채울지는 이 값이 정해요. 그래서 둘을 함께 적어요.',
    tips: ['같은 주소를 두 번 적게 하지 않아요. 두 칸 다 저절로 채워져서 틀린 주소를 못 잡아요. 대신 확인 메일을 보내요.', '칸의 name 이나 id 를 페이지를 열 때마다 바꾸지 않아요. 브라우저가 앞에서 본 칸인 줄 몰라요.'],
    code: `<form action="#" method="post">
  <label for="email">아침 날씨를 받을 이메일</label>
  <p>
    <input type="email" id="email" name="email"
      autocomplete="email" required>
    <button>받기</button>
  </p>
</form>`,
    css: `form {
  width: 250px;
  padding: 16px 16px 20px;
  border-radius: 14px;
  background: #dbe1ff;
}
label {
  display: block;
  margin-bottom: 10px;
  font-weight: 700;
}
p {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 6px;
  margin: 0;
}
input {
  min-width: 0;
  padding: 9px 12px;
  border: 1px solid #8a90a6;
  border-radius: 8px;
  font: inherit;
}
button {
  padding: 9px 16px;
  border: 0;
  border-radius: 8px;
  background: #3451c6;
  color: #fff;
  font: inherit;
}
/* 저장한 주소가 여럿이면 이렇게 고르게 해요 */
p:has([autocomplete="email"])::after {
  content: "narae@example.com\\A work@example.com";
  padding: 6px 12px;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 2px 10px rgb(0 0 0 / 0.25);
  color: #3451c6;
  font-size: 14px;
  line-height: 2;
  white-space: pre-line;
}
form::after {
  content: "흰 상자는 흉내 낸 그림이에요.";
  display: block;
  margin-top: 12px;
  color: #1b1d22;
  font-size: 13px;
}`,
    attrs: [['autocomplete', '채울 값의 종류', 'email · work email'], ['type', '꼴을 검사하고 @ 가 있는 자판을 띄워요', 'email']],
    see: ['auto-username', 'input-email', 'attr-autocomplete', 'make-newsletter', 'css:autofill'],
    kw: '메일 주소 자동 입력 이메일 자동 완성 저장된 이메일 안뜸 구독 칸 회사 메일 집 메일 이메일 칸',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#email',
  },
  {
    id: 'auto-username', name: 'autocomplete="username"', ko: '로그인 이름 채우기', cat: 'autofill', lv: 2, kind: 'attr',
    easy: '로그인할 때 적는 아이디 칸이라고 알려요. 비밀번호 관리자가 저장해 둔 계정을 권하고, 고르면 비밀번호까지 채워 줘요.',
    pro: '비밀번호와 짝이 되는 칸이면 아이디든 이메일이든 이 값을 적어요. 이메일로 로그인하면 type 은 email 로, autocomplete 는 username 으로 적어요. 비밀번호를 다음 화면에서 따로 묻는 사이트라면, 그 화면의 form 에도 앞에서 적은 아이디가 든 칸을 둬요. 그래야 어느 계정의 비밀번호인지 알아요. 패스키로도 들어오게 하려면 autocomplete="username webauthn" 으로 적고, JS 로 패스키를 물어봐요.',
    tips: ['로그인과 가입을 한 form 에 섞지 않아요. 저마다 form 으로 나눠야 엉뚱한 칸이 채워지지 않아요.', '가입 화면의 아이디 칸에도 적어요. 그래야 새 비밀번호를 어느 계정으로 저장할지 알아요.', 'JS 로 로그인하면 끝난 뒤에 폼을 화면에서 없애요. 그래야 브라우저가 로그인된 줄 알고 저장할지 물어봐요.'],
    code: `<form action="#" method="post">
  <p>
    <label for="email">이메일</label>
    <input type="email" id="email" name="email"
      autocomplete="username" required>
  </p>
  <p>
    <label for="current-password">비밀번호</label>
    <input type="password" id="current-password" name="password"
      autocomplete="current-password" required>
  </p>
  <button>로그인</button>
</form>`,
    css: `form {
  width: 220px;
  padding: 18px;
  border: 1px solid #c3c9dc;
  border-radius: 14px;
}
p { margin: 0 0 14px; }
label {
  display: block;
  margin-bottom: 4px;
}
input, button {
  box-sizing: border-box;
  width: 100%;
  padding: 9px 12px;
  border: 1px solid #8a90a6;
  border-radius: 8px;
  font: inherit;
}
button {
  border: 0;
  background: #3451c6;
  color: #fff;
}
/* 비밀번호 관리자는 계정과 비밀번호를 한 쌍으로 권해요 */
p:has([autocomplete^="username"])::after {
  content: "narae@example.com\\A ●●●●●●●●●●";
  display: block;
  margin-top: 4px;
  padding: 8px 12px;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 2px 10px rgb(0 0 0 / 0.25);
  color: #3451c6;
  font-size: 14px;
  white-space: pre-line;
}
form::after {
  content: "흰 상자는 흉내 낸 그림이에요.";
  display: block;
  margin-top: 12px;
  color: #5b6070;
  font-size: 13px;
}`,
    attrs: [['autocomplete', '채울 값의 종류', 'username · username webauthn'], ['type', '이메일로 로그인하면 email, 아이디면 안 적어요', 'email'], ['autocapitalize', '휴대폰이 아이디의 첫 글자를 크게 바꾸지 않게 해요', 'none']],
    see: ['auto-current-password', 'auto-email', 'make-login', 'attr-autocomplete', 'input-password'],
    kw: '아이디 자동 입력 로그인 자동 완성 비밀번호 관리자 계정 저장 안됨 패스키 유저네임 아이디 칸',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#username',
  },
  {
    id: 'auto-current-password', name: 'autocomplete="current-password"', ko: '저장한 비밀번호 채우기', cat: 'autofill', lv: 2, kind: 'attr',
    easy: '지금 쓰는 비밀번호를 묻는 칸이라고 알려요. 로그인할 때와, 중요한 일을 하기 전에 본인인지 다시 확인할 때 적어요.',
    pro: '비밀번호 관리자는 같은 form 안의 username 칸을 보고 어느 계정의 것을 채울지 정해요. 비밀번호만 다시 묻는 화면이라도 계정이 든 칸을 readonly 로 함께 둬요. 이 값이 없으면 브라우저가 칸의 이름과 둘레를 보고 짐작해요. 그래서 새로 정하는 칸에 옛 비밀번호가 들어가기도 해요. 비밀번호 보기 단추가 type 을 text 로 바꿔도 이 값은 그대로 두면 돼요.',
    tips: ['id 도 current-password 로 적어 두면 좋아요. 칸의 이름을 보고 짐작하는 프로그램도 제대로 알아봐요.', '문자로 받은 번호나 카드 비밀번호를 묻는 칸에는 적지 않아요. 로그인 비밀번호가 들어가요.'],
    code: `<form action="#" method="post">
  <h2>기록을 모두 지워요</h2>
  <p>
    <label for="email">계정</label>
    <input id="email" name="email" value="narae@example.com"
      autocomplete="username" readonly>
  </p>
  <p>
    <label for="current-password">비밀번호</label>
    <input type="password" id="current-password" name="password"
      autocomplete="current-password" required>
  </p>
  <button>확인하고 지우기</button>
</form>`,
    css: `form {
  width: 220px;
  padding: 18px;
  border-top: 6px solid #b3400a;
  border-radius: 10px;
  background: #fff3e0;
}
h2 {
  margin: 0 0 8px;
  font-size: 17px;
}
p { margin: 0 0 12px; }
label {
  display: block;
  margin-bottom: 2px;
  font-size: 14px;
}
input, button {
  box-sizing: border-box;
  width: 100%;
  padding: 9px 12px;
  border: 1px solid #8a90a6;
  border-radius: 8px;
  font: inherit;
}
[readonly] {
  padding: 0;
  border: 0;
  background: none;
  font-weight: 700;
}
button {
  border: 0;
  background: #b3400a;
  color: #fff;
}
/* 위에 적힌 계정의 비밀번호를 권해요 */
p:has([autocomplete="current-password"])::after {
  content: "저장한 비밀번호 쓰기";
  display: block;
  margin-top: 4px;
  padding: 8px 12px;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 2px 10px rgb(0 0 0 / 0.25);
  color: #3451c6;
  font-size: 14px;
}
form::after {
  content: "흰 상자는 흉내 낸 그림이에요.";
  display: block;
  margin-top: 12px;
  color: #5b6070;
  font-size: 13px;
}`,
    attrs: [['autocomplete', '채울 값의 종류', 'current-password'], ['type', '적은 글자를 점으로 가려요', 'password'], ['readonly', '계정 칸은 보여 주기만 하고 못 고치게 해요']],
    see: ['auto-new-password', 'auto-username', 'input-password', 'attr-readonly', 'js:make-password-toggle', 'make-withdraw'],
    kw: '비밀번호 자동 입력 저장된 비밀번호 로그인 비번 자동 완성 본인 확인 다시 묻기 커런트 패스워드',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#current-password',
  },
  {
    id: 'auto-new-password', name: 'autocomplete="new-password"', ko: '새 비밀번호 권해 주기', cat: 'autofill', lv: 2, kind: 'attr',
    easy: '새로 정하는 비밀번호 칸이라고 알려요. 가입하거나 비밀번호를 바꿀 때, 브라우저가 길고 튼튼한 것을 만들어 권해 줘요.',
    pro: '저장해 둔 비밀번호를 채우지 않고 새로 만들어 권하고, 폼을 보내면 저장할지 물어봐요. 비밀번호를 바꾸는 화면에서는 지금 것과 새것을 한 form 에 두고 값을 따로 적어요. 그러면 지금 칸에는 저장한 것이, 새 칸에는 새것이 들어가요. 확인하려고 한 번 더 묻는 칸이 있으면 거기에도 new-password 를 적어요. 값이 같은 칸에는 같은 비밀번호가 들어가요.',
    tips: ['글자 수를 짧게 막거나 특수 문자를 못 쓰게 하지 않아요. 브라우저가 만들어 준 비밀번호가 거절돼요.', '운영자가 남의 비밀번호를 정해 주는 화면에도 써요. off 를 적어도 채워지던 내 비밀번호가 이 값이면 대개 안 채워져요.'],
    code: `<form action="#" method="post">
  <p>
    <label for="current-password">지금 비밀번호</label>
    <input type="password" id="current-password" name="now"
      autocomplete="current-password" required>
  </p>
  <p>
    <label for="new-password">새 비밀번호 (열두 자 이상)</label>
    <input type="password" id="new-password" name="next" minlength="12"
      autocomplete="new-password" required>
  </p>
  <button>바꾸기</button>
</form>`,
    css: `p { margin: 0 0 14px; }
label {
  display: block;
  margin-bottom: 4px;
}
input {
  box-sizing: border-box;
  width: 230px;
  padding: 9px 12px;
  border: 1px solid #8a90a6;
  border-radius: 8px;
  font: inherit;
}
button {
  padding: 9px 16px;
  border: 0;
  border-radius: 8px;
  background: #4f7a5a;
  color: #fff;
  font: inherit;
}
/* 브라우저가 새로 만들어 권하는 비밀번호 */
p:has([autocomplete="new-password"])::after {
  content: "이 비밀번호를 쓸까요?\\A kR7m-q2Tz-xP9w-4Hd";
  display: block;
  box-sizing: border-box;
  width: 230px;
  margin-top: 4px;
  padding: 10px 12px;
  border-left: 5px solid #4f7a5a;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 2px 10px rgb(0 0 0 / 0.25);
  font-size: 15px;
  line-height: 1.7;
  white-space: pre-line;
}
form::after {
  content: "흰 상자는 흉내 낸 그림이에요.";
  display: block;
  margin-top: 12px;
  color: #5b6070;
  font-size: 13px;
}`,
    attrs: [['autocomplete', '채울 값의 종류', 'new-password'], ['minlength', '가장 짧은 글자 수', '12'], ['type', '적은 글자를 점으로 가려요', 'password']],
    see: ['auto-current-password', 'input-password', 'attr-minlength', 'make-signup', 'js:make-password-strength'],
    kw: '비밀번호 추천 강력한 비밀번호 비밀번호 제안 가입 비밀번호 변경 자동 생성 새 비번 뉴 패스워드',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#new-password',
  },
  {
    id: 'auto-one-time-code', name: 'autocomplete="one-time-code"', ko: '문자로 온 번호 채우기', cat: 'autofill', lv: 2, kind: 'attr',
    easy: '문자로 받은 인증 번호를 자판 위에 띄워서, 한 번 누르면 칸에 채워지게 해요.',
    pro: '아이폰과 맥의 사파리는 방금 받은 문자에서 번호를 찾아 권해 줘요. 문자의 마지막 줄을 @example.com #123456 꼴로 보내면 그 사이트에서만 권해서 가짜 사이트에 넣는 일을 막아요. 크롬에서 문자를 직접 읽으려면 WebOTP 라는 다른 기능을 써요.',
    tips: ['type="number" 대신 inputmode="numeric" 을 써요. 위아래 단추 없이 숫자 자판만 떠요.', '칸을 여섯 개로 나누면 채워 주기와 붙여넣기가 잘 안 돼요. 한 칸으로 두고 CSS 로 벌려요.'],
    code: `<form action="#" method="post">
  <label for="otp">문자로 받은 번호</label>
  <p>
    <input id="otp" name="otp" inputmode="numeric" maxlength="6"
      autocomplete="one-time-code">
    <button>확인</button>
  </p>
</form>`,
    css: `form {
  width: 250px;
  padding: 16px 16px 14px;
  border-radius: 14px;
  background: #16205e;
  color: #fff;
}
label {
  display: block;
  margin-bottom: 10px;
  font-weight: 700;
}
p {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 6px;
  margin: 0;
}
input {
  min-width: 0;
  padding: 9px 12px;
  border: 0;
  border-radius: 8px;
  font: inherit;
  letter-spacing: 6px;
}
button {
  padding: 9px 16px;
  border: 0;
  border-radius: 8px;
  background: #ffd65a;
  color: #16205e;
  font: inherit;
  font-weight: 700;
}
/* 문자가 오면 번호를 이렇게 권해요 */
p:has([autocomplete="one-time-code"])::after {
  content: "메시지에서 온 번호\\A 482913";
  padding: 6px 12px;
  border-radius: 8px;
  background: #fff;
  color: #3451c6;
  font-size: 14px;
  line-height: 1.7;
  white-space: pre-line;
}
form::after {
  content: "흰 상자는 흉내 낸 그림이에요.";
  display: block;
  margin-top: 10px;
  font-size: 13px;
}`,
    attrs: [['autocomplete', '채울 값의 종류', 'one-time-code'], ['inputmode', '띄울 자판', 'numeric'], ['maxlength', '번호의 자릿수', '6']],
    see: ['attr-autocomplete', 'attr-inputmode', 'attr-maxlength', 'make-otp', 'auto-current-password'],
    kw: 'OTP 인증번호 문자 인증 본인 확인 자동 입력 SMS 여섯자리',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete',
  },
  {
    id: 'auto-tel', name: 'autocomplete="tel"', ko: '전화번호 저절로 채우기', cat: 'autofill', lv: 2, kind: 'attr',
    easy: '저장해 둔 전화번호를 칸에 채워 줘요. 짐을 맡기거나 물건을 받을 때처럼 연락할 번호를 묻는 칸에 적어요.',
    pro: 'tel 은 나라 번호까지 붙은 전체 번호라서 +82 로 시작할 수 있어요. 나라 번호 없이 010 으로 시작하는 번호를 받으려면 tel-national 을 적어요. 집, 회사, 휴대폰 번호를 따로 받으면 autocomplete="mobile tel" 처럼 앞에 home, work, mobile 을 붙여요. 이 낱말은 전화번호, 이메일, 메신저 주소(impp) 앞에만 붙일 수 있어요. 채워 주는 일과 자판은 따로예요. 숫자판을 띄우려면 type="tel" 도 함께 적어요.',
    tips: ['pattern 으로 010-0000-0000 꼴만 받으면 저절로 채운 +82 번호가 거절돼요. 넓게 받고 서버에서 꼴을 맞춰요.', '번호를 세 칸으로 나누지 않아요. 한 칸으로 받아야 채워 주기도 붙여넣기도 잘 돼요.'],
    code: `<form action="#" method="post">
  <h2>가방 하나 맡기기</h2>
  <p>
    <label for="tel">찾을 때 연락할 번호</label>
    <input type="tel" id="tel" name="tel" autocomplete="tel" required>
  </p>
  <button>맡기기</button>
</form>`,
    css: `form {
  width: 210px;
  padding: 14px 20px 20px;
  border-radius: 70px 70px 16px 16px;
  background: #ffd65a;
}
/* 가방에 매다는 꼬리표의 구멍 */
form::before {
  content: "";
  display: block;
  width: 18px;
  height: 18px;
  margin: 0 auto 14px;
  border-radius: 50%;
  background: #fff;
}
h2 {
  margin: 0 0 12px;
  font-size: 18px;
  text-align: center;
}
p { margin: 0 0 14px; }
label {
  display: block;
  margin-bottom: 4px;
}
input {
  box-sizing: border-box;
  width: 100%;
  padding: 9px 12px;
  border: 1px solid #5b6070;
  border-radius: 8px;
  font: inherit;
}
button {
  padding: 9px 16px;
  border: 0;
  border-radius: 8px;
  background: #1b1d22;
  color: #fff;
  font: inherit;
}
/* 나라 번호까지 붙은 번호를 권해요 */
p:has([autocomplete="tel"])::after {
  content: "+82 10-0000-0000";
  display: block;
  margin-top: 4px;
  padding: 9px 12px;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 2px 10px rgb(0 0 0 / 0.25);
  color: #3451c6;
}
form::after {
  content: "흰 상자는 흉내 낸 그림이에요.";
  display: block;
  margin-top: 12px;
  color: #1b1d22;
  font-size: 13px;
}`,
    attrs: [['autocomplete', '채울 값의 종류', 'tel · tel-national · mobile tel'], ['type', '휴대폰에서 전화 거는 숫자판을 띄워요', 'tel']],
    see: ['input-tel', 'vs-number-tel', 'attr-autocomplete', 'attr-pattern', 'js:make-phone-format'],
    kw: '전화번호 자동 입력 휴대폰 번호 자동 완성 +82 나라 번호 국가 번호 연락처 칸 tel-national',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#tel',
  },
  {
    id: 'auto-address', name: 'autocomplete="street-address"', ko: '주소 저절로 채우기', cat: 'autofill', lv: 2, kind: 'attr',
    easy: '저장해 둔 주소를 칸에 채워 줘요. 물건 받을 곳처럼 주소를 묻는 칸에 적고, 우편번호 칸에는 postal-code 를 따로 적어요.',
    pro: 'street-address 는 길 이름, 건물 번호, 층과 호수까지예요. 도시와 우편번호, 나라는 들어 있지 않아요. 여러 줄일 수 있는 값이라 textarea 에 적어요. 한 줄짜리 input 으로 나눠 받으려면 address-line1 과 address-line2 를 적어요. 시와 도처럼 넓은 곳은 address-level1, 그 안의 시군구는 address-level2 예요. 받을 곳과 카드 주소를 함께 물으면 앞에 shipping 과 billing 을 붙여 갈라요.',
    tips: ['shipping 은 늘 앞에 적어요. 뒤에 붙이면 모르는 값이 돼서 안 적은 것과 같아져요.', '주소 찾기로만 적게 하려고 칸을 readonly 로 두면 저절로 안 채워지는 브라우저가 있어요.', '받는 사람의 이름 칸에는 autocomplete="shipping name" 을 적어요. 주소와 짝이 맞는 이름을 채워요.'],
    code: `<form action="#" method="post">
  <p>
    <label for="zip">우편번호</label>
    <input id="zip" name="zip" inputmode="numeric" size="6"
      autocomplete="shipping postal-code" required>
  </p>
  <p>
    <label for="address">기념품 받을 주소</label>
    <textarea id="address" name="address" rows="2"
      autocomplete="shipping street-address" required></textarea>
  </p>
  <button>여기로 보내기</button>
</form>`,
    css: `form {
  width: 230px;
  padding: 16px 18px 18px;
  border: 2px dashed #b3400a;
  background: #fff8e8;
}
/* 소포에 붙인 우표 */
form::before {
  content: "제주";
  float: right;
  padding: 12px 10px;
  border: 3px dotted #fff;
  background: #3451c6;
  color: #fff;
  font-size: 14px;
}
p { margin: 0 0 12px; }
label {
  display: block;
  margin-bottom: 4px;
}
input, textarea {
  box-sizing: border-box;
  max-width: 100%;
  padding: 8px 12px;
  border: 1px solid #8a90a6;
  border-radius: 8px;
  font: inherit;
}
textarea {
  width: 100%;
  vertical-align: top;
}
button {
  padding: 9px 16px;
  border: 0;
  border-radius: 8px;
  background: #b3400a;
  color: #fff;
  font: inherit;
}
/* 저장해 둔 주소를 이렇게 권해요 */
p:has([autocomplete$="street-address"])::after {
  content: "바닷길 12, 하늘 빌라 3층";
  display: block;
  margin-top: 4px;
  padding: 9px 12px;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 2px 10px rgb(0 0 0 / 0.25);
  color: #3451c6;
  font-size: 15px;
}
form::after {
  content: "흰 상자는 흉내 낸 그림이에요.";
  display: block;
  margin-top: 12px;
  color: #5b6070;
  font-size: 13px;
}`,
    attrs: [['autocomplete', '채울 값의 종류', 'street-address · shipping postal-code'], ['inputmode', '우편번호 칸에 숫자판을 띄워요', 'numeric'], ['rows', '주소 칸의 줄 수', '2']],
    see: ['make-address-form', 'textarea', 'attr-autocomplete', 'attr-readonly', 'auto-cc'],
    kw: '주소 자동 입력 배송지 우편번호 자동 완성 도로명 주소 상세 주소 받는 곳 택배 address-line1',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#street-address',
  },
  {
    id: 'auto-bday', name: 'autocomplete="bday"', ko: '생일 저절로 채우기', cat: 'autofill', lv: 3, kind: 'attr',
    easy: '저장해 둔 생일을 칸에 채워 줘요. 생일 할인이나 나이 확인처럼 태어난 날을 묻는 칸에 적어요.',
    pro: '해, 달, 날을 모두 담은 날짜 하나예요. 값은 2009-08-05 꼴이라 type="date" 칸에 그대로 들어가요. 칸을 셋으로 나누면 bday-year, bday-month, bday-day 를 저마다 적어요. 달과 날은 8 과 5 처럼 앞에 0 이 없는 수예요. select 로 고르게 할 때도 option 의 value 를 08 이 아니라 8 로 적어 둬요.',
    tips: ['사파리와 엣지는 저장해 둔 생일을 채워 줘요. 크롬과 파이어폭스에는 생일을 저장하는 자리가 없으니, 직접 적기도 쉬운지 휴대폰에서 눌러 봐요.', 'max 에 오늘 날짜를 적어 두면 아직 오지 않은 날을 생일로 적는 실수를 막아요.', '나이만 알면 되는 곳이면 생일을 묻지 않아요. 태어난 해만 받거나 나이대를 고르게 해요.'],
    code: `<form action="#" method="post">
  <h2>생일 달에는 전망대가 반값</h2>
  <p>
    <label for="bday">태어난 날</label>
    <input type="date" id="bday" name="bday" max="2026-12-31"
      autocomplete="bday" required>
  </p>
  <button>반값 표 받기</button>
</form>`,
    css: `form {
  width: 220px;
  padding: 0 18px 18px;
  border: 1px solid #c3c9dc;
  border-radius: 12px;
}
/* 달력처럼 머리에 띠를 둘러요 */
h2 {
  margin: 0 -18px 16px;
  padding: 12px 0;
  border-radius: 11px 11px 0 0;
  background: #b3400a;
  color: #fff;
  font-size: 16px;
  text-align: center;
}
p { margin: 0 0 14px; }
label {
  display: block;
  margin-bottom: 4px;
}
input {
  box-sizing: border-box;
  width: 100%;
  padding: 9px 12px;
  border: 1px solid #8a90a6;
  border-radius: 8px;
  font: inherit;
}
button {
  padding: 9px 16px;
  border: 0;
  border-radius: 8px;
  background: #b3400a;
  color: #fff;
  font: inherit;
}
/* 저장해 둔 생일을 이렇게 권해요 */
p:has([autocomplete="bday"])::after {
  content: "2009년 8월 5일";
  display: block;
  margin-top: 4px;
  padding: 9px 12px;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 2px 10px rgb(0 0 0 / 0.25);
  color: #3451c6;
}
form::after {
  content: "흰 상자는 흉내 낸 그림이에요.";
  display: block;
  margin-top: 12px;
  color: #5b6070;
  font-size: 13px;
}`,
    attrs: [['autocomplete', '채울 값의 종류', 'bday · bday-year · bday-month · bday-day'], ['type', '날짜를 고르는 칸으로 만들어요', 'date'], ['max', '고를 수 있는 가장 늦은 날', '2026-12-31']],
    see: ['input-date', 'attr-autocomplete', 'attr-min-max', 'auto-name', 'make-age-check'],
    kw: '생일 자동 입력 생년월일 자동 완성 태어난 날 나이 확인 birthday 생년월일 칸 생일 쿠폰',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#bday',
  },
  {
    id: 'auto-cc', name: 'autocomplete="cc-number"', ko: '카드 저절로 채우기', cat: 'autofill', lv: 2, kind: 'attr',
    easy: '저장해 둔 카드 번호를 칸에 채워 줘요. 유효 기간과 이름 칸에도 알맞은 값을 적어 두면, 카드를 고를 때 함께 채워져요.',
    pro: '카드 번호는 cc-number, 유효 기간은 cc-exp, 카드에 적힌 이름은 cc-name, 보안 코드(대개 뒷면의 세 자리)는 cc-csc 예요. 유효 기간을 두 칸으로 나누면 cc-exp-month 와 cc-exp-year 를 적어요. 카드 주소도 물으면 주소 값 앞에 billing 을 붙여요. 카드 번호는 셈하는 수가 아니라서 type="number" 를 쓰지 않아요. 글자 칸에 inputmode="numeric" 을 적고, 네 자리씩 나누지 말고 한 칸으로 받아요.',
    tips: ['크롬은 https 가 아닌 페이지에서는 카드를 채워 주지 않아요. 시험할 때 안 뜨면 주소부터 봐요.', '결제를 맡은 회사의 iframe 속 칸을 쓰면 대개 그 안에 이미 적혀 있어요. 내 폼에 따로 만들지 않아요.'],
    code: `<form action="#" method="post">
  <p>
    <label for="cc-number">카드 번호</label>
    <input id="cc-number" name="cc-number" inputmode="numeric"
      autocomplete="cc-number" required>
  </p>
  <p>
    <label for="cc-exp">유효 기간</label>
    <input id="cc-exp" name="cc-exp" inputmode="numeric" size="6"
      autocomplete="cc-exp" placeholder="월/년" required>
  </p>
  <button>38,000원 내기</button>
</form>`,
    css: `form {
  width: 240px;
  padding: 18px 20px 20px;
  border-radius: 18px;
  background: #3451c6;
  color: #fff;
}
/* 카드에 박힌 칩 */
form::before {
  content: "";
  display: block;
  width: 38px;
  height: 28px;
  margin-bottom: 14px;
  border-radius: 6px;
  background: #ffd65a;
}
p { margin: 0 0 12px; }
label {
  display: block;
  margin-bottom: 4px;
}
input {
  box-sizing: border-box;
  max-width: 100%;
  padding: 8px 12px;
  border: 0;
  border-radius: 8px;
  font: inherit;
}
#cc-number { width: 100%; }
button {
  padding: 9px 16px;
  border: 0;
  border-radius: 8px;
  background: #ffd65a;
  color: #1b1d22;
  font: inherit;
}
/* 브라우저는 끝의 네 자리만 보여 주고 고르게 해요 */
p:has([autocomplete="cc-number"])::after {
  content: "나래의 카드 ····0000";
  display: block;
  margin-top: 4px;
  padding: 9px 12px;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 2px 10px rgb(0 0 0 / 0.5);
  color: #3451c6;
}
form::after {
  content: "흰 상자는 흉내 낸 그림이에요.";
  display: block;
  margin-top: 12px;
  color: #dbe1ff;
  font-size: 13px;
}`,
    attrs: [['autocomplete', '채울 값의 종류', 'cc-number · cc-exp · cc-name · cc-csc'], ['inputmode', '띄울 자판', 'numeric'], ['placeholder', '유효 기간을 적는 차례를 알려 줘요', '월/년']],
    see: ['make-payment-form', 'attr-inputmode', 'attr-autocomplete', 'auto-address', 'js:payment-request'],
    kw: '카드 번호 자동 입력 신용카드 결제 폼 유효 기간 cvc cvv 카드 자동 완성 카드 안뜸 저장된 카드',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#cc-number',
  },
  {
    id: 'auto-organization', name: 'autocomplete="organization"', ko: '단체 이름 저절로 채우기', cat: 'autofill', lv: 3, kind: 'attr',
    easy: '저장해 둔 회사나 학교, 모임의 이름을 채워 줘요. 단체 예약이나 명함처럼 어디 사람인지 묻는 칸에 적어요.',
    pro: '같은 묶음의 이름이나 주소에 딸린 단체의 이름이에요. 맡은 일이나 직함은 organization-title 이라는 다른 값이에요. 한 폼에서 두 사람의 정보를 받으면 맨 앞에 section-a, section-b 같은 낱말을 붙여 묶음을 나눠요. autocomplete="section-a organization" 처럼 적으면, 앞의 낱말이 같은 칸끼리 한 사람의 것으로 채워져요. 하이픈 뒤의 글자는 마음대로 지어요.',
    tips: ['혼자 온 사람은 적을 것이 없어요. 꼭 있어야 하는 곳이 아니면 비워도 된다고 글로 알려 줘요.', '저장된 이름은 줄여 부르는 이름일 수 있어요. 서류에 쓸 것이면 정확한 이름을 적어 달라고 칸 밑에 써요.'],
    code: `<form action="#" method="post">
  <p>
    <label for="org">회사나 학교, 모임 이름</label>
    <input id="org" name="org" autocomplete="organization" required>
  </p>
  <p>
    <label for="name">연락받을 사람</label>
    <input id="name" name="name" autocomplete="name" required>
  </p>
  <button>단체로 신청하기</button>
</form>`,
    css: `/* 나란히 선 여러 사람 */
form::before {
  content: "";
  display: block;
  width: 220px;
  height: 40px;
  margin-bottom: 14px;
  background:
    radial-gradient(circle at 50% 10px, #3451c6 8px, transparent 9px),
    radial-gradient(circle at 50% 38px, #7f97ff 16px, transparent 17px);
  background-size: 44px 40px;
}
p { margin: 0 0 14px; }
label {
  display: block;
  margin-bottom: 4px;
}
input {
  box-sizing: border-box;
  width: 220px;
  padding: 9px 12px;
  border: 1px solid #8a90a6;
  border-radius: 8px;
  font: inherit;
}
button {
  padding: 9px 16px;
  border: 0;
  border-radius: 8px;
  background: #3451c6;
  color: #fff;
  font: inherit;
}
/* 저장해 둔 단체 이름을 이렇게 권해요 */
p:has([autocomplete="organization"])::after {
  content: "하늘 여행 모임";
  display: block;
  box-sizing: border-box;
  width: 220px;
  margin-top: 4px;
  padding: 9px 12px;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 2px 10px rgb(0 0 0 / 0.25);
  color: #3451c6;
}
form::after {
  content: "흰 상자는 흉내 낸 그림이에요.";
  display: block;
  margin-top: 12px;
  color: #5b6070;
  font-size: 13px;
}`,
    attrs: [['autocomplete', '채울 값의 종류', 'organization · organization-title'], ['name', '보낼 때 붙는 이름', 'org'], ['required', '꼭 있어야 할 때만 적어요']],
    see: ['auto-name', 'auto-address', 'attr-autocomplete', 'attr-required', 'input-text'],
    kw: '회사명 자동 입력 학교 이름 단체명 소속 기관 이름 자동 완성 세금계산서 명함 직함 section',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#organization',
  },
  {
    id: 'auto-off', name: 'autocomplete="off"', ko: '저절로 채우지 않기', cat: 'autofill', lv: 2, kind: 'attr',
    easy: '브라우저가 적은 값을 기억하거나 권하지 않게 해요. 한 번 쓰고 버리는 번호나, 여러 사람이 함께 쓰는 컴퓨터의 칸에 적어요.',
    pro: '적은 값을 기억하지도, 앞에 적은 값을 보여 주지도 말라는 뜻이에요. 표준은 다른 페이지에 갔다가 뒤로 오면 적던 글도 지우라고 해요. 크롬은 남겨 둘 때가 있어요. form 에 적으면 안의 칸이 모두 따르고, 칸에 따로 적은 값이 있으면 그쪽이 이겨요. 로그인 칸에서는 요즘 브라우저가 이 말을 일부러 듣지 않아요. 비밀번호 관리자가 채워 줘야 사람들이 길고 서로 다른 비밀번호를 쓸 수 있기 때문이에요.',
    tips: ['안전해 보이려고 모든 칸에 적지 않아요. 외우기 힘든 사람과 손이 불편한 사람이 가장 먼저 힘들어져요.', 'off 가 안 듣는다고 nope 같은 없는 값을 지어 적지 않아요. 보조 기술도 무슨 칸인지 모르게 돼요.', '내가 만든 목록이 뜨는 찾기 칸에도 적어요. 브라우저의 목록과 겹쳐 뜨지 않아요.'],
    code: `<form action="#" method="post">
  <h2>로비에 함께 쓰는 컴퓨터</h2>
  <p>
    <label for="guest">이름</label>
    <input id="guest" name="guest" required>
  </p>
  <p>
    <label for="room">방 번호</label>
    <input id="room" name="room" autocomplete="off" required>
  </p>
  <button>아침밥 신청하기</button>
</form>`,
    css: `h2 {
  margin: 0 0 14px;
  font-size: 16px;
}
form {
  display: grid;
  grid-template-columns: 118px 118px;
  gap: 0 12px;
}
h2, button { grid-column: 1 / -1; }
p { margin: 0 0 14px; }
label {
  display: block;
  margin-bottom: 4px;
}
input {
  box-sizing: border-box;
  width: 100%;
  padding: 9px 12px;
  border: 1px solid #8a90a6;
  border-radius: 8px;
  font: inherit;
}
button {
  padding: 9px 16px;
  border: 0;
  border-radius: 8px;
  background: #3451c6;
  color: #fff;
  font: inherit;
}
/* 그냥 두면 앞사람이 적은 글이 떠요 */
p::after {
  content: "여름\\A 가람\\A 하늘";
  display: block;
  margin-top: 4px;
  padding: 4px 12px;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 2px 10px rgb(0 0 0 / 0.25);
  color: #b3400a;
  line-height: 1.8;
  white-space: pre-line;
}
p:has([autocomplete="off"])::after {
  content: "아무것도\\A 안 떠요";
  box-shadow: none;
  color: #5b6070;
}
form::after {
  content: "흰 상자는 흉내 낸 그림이에요.";
  grid-column: 1 / -1;
  margin-top: 12px;
  color: #5b6070;
  font-size: 13px;
}`,
    attrs: [['autocomplete', '칸이나 form 에 적어요. 안 적으면 on 이에요', 'off · on']],
    see: ['attr-autocomplete', 'auto-new-password', 'auto-one-time-code', 'form', 'role-combobox'],
    kw: '자동 완성 끄기 자동 입력 막기 기억 안하게 공용 컴퓨터 이전 입력값 안뜨게 off 안먹힘 오프',
    mdn: 'Web/HTML/Reference/Attributes/autocomplete#off',
  },
] satisfies HtmlEntry[]

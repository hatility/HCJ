// 만들기 · 폼: 그대로 가져다 쓸 수 있는 폼. HTML 과 CSS 를 같이 보여 줘요
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'make-login', name: '로그인 폼', ko: '이메일과 비밀번호', cat: 'mform', lv: 2, kind: 'make',
    easy: '이메일과 비밀번호를 적고 들어가는 폼이에요. 칸마다 이름표를 달고, 저장해 둔 비밀번호가 저절로 채워지게 했어요.',
    pro: 'autocomplete 의 username 과 current-password 를 짝으로 적어야 비밀번호 관리자가 두 칸을 한 계정으로 알아봐요. type="email" 은 모양이 틀리면 보내기 전에 막아 주고, 휴대폰에 @ 가 있는 자판을 띄워요. method="post" 로 보내야 비밀번호가 주소에 남지 않아요. 맞는 비밀번호인지는 꼭 서버에서 확인해요.',
    tips: ['이메일 칸에도 autocomplete="username" 을 적어요. 로그인 이름으로 쓰는 칸이라는 뜻이에요.', '틀렸을 때는 이메일이 틀렸는지 비밀번호가 틀렸는지 알려 주지 않아요. 남의 계정이 있는지 알아낼 수 있어요.'],
    code: `<form class="login" action="#" method="post">
  <h2>로그인</h2>
  <label>
    이메일
    <input type="email" name="email" autocomplete="username" required>
  </label>
  <label>
    비밀번호
    <input type="password" name="password"
      autocomplete="current-password" required>
  </label>
  <label class="keep">
    <input type="checkbox" name="keep">
    이 기기에서 기억하기
  </label>
  <button>들어가기</button>
  <a href="#">비밀번호를 잊었어요</a>
</form>`,
    css: `.login {
  display: grid;
  gap: 10px;
  width: 280px;
  padding: 24px 24px 14px;
  border: 1px solid #d5d9e0;
  border-radius: 14px;
}
.login h2 { margin: 0; }
.login label {
  display: grid;
  gap: 4px;
  font-weight: 600;
}
.login input {
  padding: 10px 12px;
  border: 1px solid #8a90a0;
  border-radius: 8px;
  font: inherit;
}
.login .keep {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  font-weight: 400;
}
.login button {
  padding: 12px;
  border: 0;
  border-radius: 8px;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
.login a {
  padding: 8px;
  color: #3451c6;
  text-align: center;
}`,
    see: ['make-signup', 'form', 'input-password', 'auto-username', 'auto-current-password', 'css:make-input', 'make-login-page'],
    kw: '로그인 화면 로그인창 로그인 페이지 아이디 비밀번호 폼 만들기 회원',
  },
  {
    id: 'make-signup', name: '회원 가입 폼', ko: '규칙 안내와 새 비밀번호', cat: 'mform', lv: 2, kind: 'make', since: 2023,
    easy: '별명, 이메일, 새 비밀번호를 받는 폼이에요. 비밀번호의 규칙을 칸 바로 아래에 미리 적고, 맞게 적은 칸은 초록 줄로 바뀌어요.',
    pro: 'autocomplete="new-password" 를 적으면 비밀번호 관리자가 새 비밀번호를 만들어 권해요. 규칙 글은 aria-describedby 로 칸에 이어서 화면 낭독기가 칸의 이름 뒤에 읽어요. :user-valid 와 :user-invalid 는 사람이 칸을 만진 뒤에만 들어서, 열자마자 빨갛게 뜨지 않아요. 이미 쓰는 이메일인지, 비밀번호가 규칙에 맞는지는 서버에서 다시 확인해요.',
    tips: ['비밀번호를 두 번 적게 하기보다 적은 글자를 보여 주는 단추를 달아요. 틀린 곳을 눈으로 찾을 수 있어요.', '특수 문자를 꼭 넣으라는 규칙보다 길이를 봐요. 흔한 비밀번호인지는 서버에서 따로 걸러요.'],
    code: `<form class="signup" action="#" method="post">
  <h2>처음 오셨나요?</h2>
  <label>
    별명
    <input name="nick" autocomplete="nickname" maxlength="12" required>
  </label>
  <label>
    이메일
    <input type="email" name="email" autocomplete="username" required>
  </label>
  <label>
    새 비밀번호
    <input type="password" name="password" autocomplete="new-password"
      minlength="8" aria-describedby="rule" required>
  </label>
  <p id="rule">여덟 자 이상. 띄어 쓴 문장도 좋아요.</p>
  <button>가입하기</button>
  <p>이미 회원이면 <a href="#">로그인</a></p>
</form>`,
    css: `.signup {
  display: grid;
  gap: 12px;
  width: 290px;
  padding: 18px 24px 14px;
  border-top: 8px solid #4f7a5a;
  border-radius: 12px;
  background: #eef5f0;
  font-size: 16px;
}
.signup h2,
.signup p { margin: 0; }
.signup label {
  display: grid;
  gap: 4px;
  font-weight: 600;
}
.signup input {
  min-height: 44px;
  padding: 0 12px;
  border: 0;
  border-bottom: 3px solid #8a90a0;
  background: #fff;
  font: inherit;
  font-weight: 400;
}
.signup input:user-valid { border-color: #4f7a5a; }
.signup input:user-invalid { border-color: #c2334d; }
#rule {
  color: #3f5546;
  font-size: 14px;
}
.signup button {
  min-height: 48px;
  border: 0;
  border-radius: 8px;
  background: #4f7a5a;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
.signup a {
  display: inline-block;
  padding: 8px 6px;
  color: #2f5c3b;
}`,
    see: ['make-login', 'make-terms', 'auto-new-password', 'aria-describedby', 'css:user-invalid', 'js:make-password-strength'],
    kw: '회원가입 화면 가입 양식 새 계정 만들기 비밀번호 규칙 닉네임 sign up',
  },
  {
    id: 'make-search-form', name: '찾기 칸', ko: '여행지 찾기', cat: 'mform', lv: 2, kind: 'make',
    easy: '가고 싶은 곳을 적고 찾는 칸이에요. 이름표를 제목처럼 크게 두고, 칸과 단추를 알약 하나로 붙였어요.',
    pro: '찾기는 아무것도 바꾸지 않으니 method="get" 으로 보내요. 결과가 ?q=제주 같은 주소로 남아서 자주 찾는 말은 링크로 걸어 둘 수 있어요. enterkeyhint="search" 는 휴대폰 자판의 Enter 를 찾기 모양으로 맞춰 줘요. 칸의 초점 테두리를 지우는 대신 감싼 알약에 그려요. 지우기만 하면 키보드를 쓰는 사람이 어디에 있는지 알 수 없어요.',
    tips: ['name 은 q 처럼 짧게 적어요. 결과 주소에 그대로 보이는 이름이에요.', '적은 말을 결과 페이지의 칸에도 value 로 다시 채워요. 한 글자만 고쳐 다시 찾는 일이 많아요.'],
    code: `<search class="finder">
  <form action="#" method="get">
    <label for="q">어디로 떠나요?</label>
    <div>
      <input type="search" id="q" name="q" enterkeyhint="search"
        placeholder="예: 바다가 보이는 곳" required>
      <button>찾기</button>
    </div>
  </form>
  <p>
    많이 찾는 곳
    <a href="?q=제주">제주</a>
    <a href="?q=강릉">강릉</a>
    <a href="?q=전주">전주</a>
  </p>
</search>`,
    css: `.finder {
  width: 300px;
  padding: 22px 20px 12px;
  border-radius: 20px;
  background: #1f2a5c;
  color: #fff;
  font-size: 16px;
}
.finder label {
  display: block;
  margin-bottom: 12px;
  font-size: 24px;
  font-weight: 800;
}
.finder div {
  display: flex;
  padding: 4px;
  border-radius: 99px;
  background: #fff;
}
.finder div:has(input:focus-visible) {
  outline: 3px solid #ffd65a;
  outline-offset: 2px;
}
.finder input {
  flex: 1;
  min-width: 0;
  padding: 0 12px 0 16px;
  border: 0;
  outline: 0;
  background: none;
  color: #1d2130;
  font: inherit;
}
.finder button {
  min-height: 44px;
  padding: 0 20px;
  border: 0;
  border-radius: 99px;
  background: #ffd65a;
  color: #1f2a5c;
  font: inherit;
  font-weight: 700;
}
.finder p { margin: 8px 0 0; }
.finder a {
  display: inline-block;
  padding: 8px 6px;
  color: #ffd65a;
}`,
    see: ['search', 'input-search', 'vs-get-post', 'attr-enterkeyhint', 'css:make-search-box', 'js:make-live-search'],
    kw: '검색창 검색 폼 만들기 돋보기 검색바 주소에 검색어 서치 박스',
  },
  {
    id: 'make-contact-form', name: '문의 폼', ko: '종류와 내용 적어 보내기', cat: 'mform', lv: 2, kind: 'make',
    easy: '무엇에 대한 물음인지 고르고 내용을 적어 보내는 폼이에요. 종류를 먼저 받으면 답할 사람에게 바로 나눠 줄 수 있어요.',
    pro: 'select 의 첫 option 은 value="" 라서 고르지 않으면 required 에 걸려요. 답을 보낼 이메일은 로그인 이름이 아니니 autocomplete="email" 을 적어요. 글자 수는 maxlength 로 막고 서버에서도 똑같이 봐요. 문의 폼에는 기계가 쓴 광고 글이 많이 와요. 사람 눈에 안 보이는 빈 칸을 하나 두고, 거기에 글이 적혀 오면 서버에서 버리는 방법이 있어요.',
    tips: ['보낸 뒤에는 잘 받았다는 글과 언제 답하는지를 보여 줘요. 아무 말이 없으면 같은 글을 여러 번 보내요.', '전화번호와 주소까지 다 묻지 않아요. 답하는 데 쓰지 않는 칸은 빼요.'],
    code: `<form class="contact" action="#" method="post">
  <h2>무엇이 궁금한가요?</h2>
  <label>
    종류
    <select name="topic" required>
      <option value="">고르기</option>
      <option value="booking">예약</option>
      <option value="refund">환불</option>
      <option value="etc">그 밖</option>
    </select>
  </label>
  <label>
    답 받을 이메일
    <input type="email" name="email" autocomplete="email" required>
  </label>
  <label class="wide">
    내용
    <textarea name="message" rows="4" maxlength="1000"
      aria-describedby="hint" required></textarea>
  </label>
  <p id="hint">예약 번호가 있으면 함께 적어 주세요.</p>
  <button>보내기</button>
</form>`,
    css: `.contact {
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 14px;
  width: 340px;
  box-sizing: border-box;
  padding: 0 20px 20px;
  overflow: hidden;
  border: 2px solid #b3400a;
  border-radius: 4px;
  font-size: 16px;
}
.contact h2 {
  grid-column: 1 / -1;
  margin: 0 -20px;
  padding: 12px 20px;
  background: #b3400a;
  color: #fff;
  font-size: 20px;
}
.contact label {
  display: grid;
  gap: 4px;
  font-size: 14px;
  font-weight: 700;
}
.contact .wide { grid-column: 1 / -1; }
.contact :is(input, select, textarea) {
  box-sizing: border-box;
  width: 100%;
  min-height: 44px;
  padding: 8px 10px;
  border: 1px solid #a5735a;
  border-radius: 4px;
  background: #fdf3ed;
  font: inherit;
  font-size: 16px;
  font-weight: 400;
}
#hint {
  grid-column: 1 / -1;
  margin: 0;
  font-size: 14px;
}
.contact button {
  grid-column: 2;
  min-height: 46px;
  border: 0;
  border-radius: 4px;
  background: #b3400a;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    see: ['select', 'textarea', 'attr-maxlength', 'vs-input-textarea', 'input-email', 'js:make-char-counter'],
    kw: '문의하기 고객 센터 질문 보내기 1대1 문의 연락 폼 컨택트 contact',
  },
  {
    id: 'make-newsletter', name: '소식 받기', ko: '이메일 한 칸 폼', cat: 'mform', lv: 2, kind: 'make',
    easy: '이메일 하나만 받는 짧은 폼이에요. 얼마나 자주 오는지, 끊을 수 있는지를 칸 위에 먼저 적어서 마음 편히 적게 해요.',
    pro: 'type="email" 은 꼴만 볼 뿐, 적은 사람이 정말 그 주소의 주인인지는 알 수 없어요. 확인 메일을 한 통 보내고, 그 안의 링크를 눌러야 소식이 가게 해요. 남의 주소를 적어 넣는 장난도 이렇게 막아요. 항공 우편 같은 테두리는 그림 없이 배경 둘로 그렸어요. 줄무늬를 border-box 까지 깔고, 그 위에 종이색을 padding-box 까지만 덮어요.',
    tips: ['이름이나 생일까지 묻지 않아요. 적을 칸이 늘면 그만두는 사람도 늘어요.', '광고가 섞인 소식이면 받겠다는 동의를 따로 받아요. 보내는 메일마다 끊는 링크도 넣어요.'],
    code: `<form class="letter" action="#" method="post">
  <h2>한 주에 한 통, 여행 소식</h2>
  <p id="about">금요일 아침에 보내요. 언제든 끊을 수 있어요.</p>
  <label for="mail">이메일</label>
  <div>
    <input type="email" id="mail" name="email" autocomplete="email"
      aria-describedby="about" required>
    <button>받기</button>
  </div>
</form>`,
    css: `.letter {
  width: 280px;
  padding: 18px 20px 20px;
  border: 10px solid transparent;
  border-radius: 8px;
  background:
    linear-gradient(#fffdf6 0 0) padding-box,
    repeating-linear-gradient(
      -45deg,
      #d4483b 0 12px, #fff 0 24px, #3451c6 0 36px, #fff 0 48px
    ) border-box;
  font-size: 16px;
}
.letter h2 {
  margin: 0;
  font-size: 20px;
}
.letter p {
  margin: 4px 0 14px;
  color: #4a4f5e;
  font-size: 14px;
}
.letter label { font-weight: 700; }
.letter div {
  display: flex;
  margin-top: 4px;
}
.letter input {
  flex: 1;
  min-width: 0;
  min-height: 46px;
  box-sizing: border-box;
  padding: 0 12px;
  border: 2px solid #1d2130;
  border-right: 0;
  border-radius: 6px 0 0 6px;
  background: #fff;
  font: inherit;
}
.letter button {
  padding: 0 18px;
  border: 0;
  border-radius: 0 6px 6px 0;
  background: #1d2130;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    see: ['input-email', 'auto-email', 'aria-describedby', 'attr-required', 'make-email-letter', 'css:make-ribbon'],
    kw: '뉴스레터 구독 이메일 구독 폼 메일링 소식지 신청 알림 받기',
  },
  {
    id: 'make-address-form', name: '주소 폼', ko: '받는 사람과 보낼 곳', cat: 'mform', lv: 2, kind: 'make',
    easy: '물건을 받을 사람과 주소를 적는 폼이에요. 칸마다 무엇을 적는 곳인지 브라우저에 알려 줘서, 저장해 둔 주소가 한 번에 채워져요.',
    pro: 'autocomplete 값 앞의 shipping 은 받는 곳, billing 은 돈을 내는 사람의 주소라는 뜻이에요. 주소를 address-line1 과 address-line2 로 나누면 도로 이름과 동, 호수가 제자리에 들어가요. 우편번호는 앞의 0 이 사라지지 않게 글자 칸으로 받아요. pattern 이 어긋나면 title 에 적은 글이 안내에 함께 떠요.',
    tips: ['주소 찾기 창은 JS 로 이어요. 찾기가 안 될 때도 있으니 손으로 적는 칸은 남겨 둬요.', '나라마다 주소를 적는 차례가 달라요. 해외에서도 받는다면 나라를 맨 먼저 고르게 해요.', 'fieldset 을 격자로 두면 사파리에서 legend 가 칸 하나를 차지할 때가 있어요. width: fit-content 를 주면 테두리 위로 올라가요.'],
    code: `<form class="ship" action="#" method="post">
  <fieldset>
    <legend>받는 곳</legend>
    <label>
      받는 사람
      <input name="name" autocomplete="shipping name" required>
    </label>
    <label>
      우편번호
      <input name="zip" autocomplete="shipping postal-code"
        inputmode="numeric" pattern="[0-9]{5}" title="숫자 다섯 자리"
        maxlength="5" required>
    </label>
    <label class="wide">
      주소
      <input name="address1" autocomplete="shipping address-line1" required>
    </label>
    <label>
      동, 호수
      <input name="address2" autocomplete="shipping address-line2">
    </label>
    <label>
      전화번호
      <input type="tel" name="phone" autocomplete="shipping tel" required>
    </label>
  </fieldset>
  <button>이 주소로 받기</button>
</form>`,
    css: `.ship {
  width: 330px;
  font-size: 16px;
}
.ship fieldset {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 2px solid #5f4a1e;
  background: #fbf3df;
}
.ship legend {
  grid-column: 1 / -1;
  width: fit-content;
  margin-left: 12px;
  padding: 4px 12px;
  background: #5f4a1e;
  color: #fff;
  font-weight: 700;
}
.ship label {
  padding: 8px 12px 4px;
  border-bottom: 1px dashed #a08a55;
  font-size: 13px;
  font-weight: 600;
}
.ship label:nth-of-type(3n + 1) { border-right: 1px dashed #a08a55; }
.ship .wide { grid-column: 1 / -1; }
.ship input {
  box-sizing: border-box;
  width: 100%;
  min-height: 40px;
  padding: 0 4px;
  border: 0;
  background: none;
  font: inherit;
  font-size: 16px;
  font-weight: 400;
}
.ship button {
  width: 100%;
  min-height: 48px;
  margin-top: 10px;
  border: 0;
  background: #5f4a1e;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    see: ['auto-address', 'attr-autocomplete', 'fieldset', 'attr-pattern', 'vs-number-tel', 'js:make-phone-format'],
    kw: '배송지 입력 주소 입력 우편번호 찾기 택배 받는 분 배송 정보 폼',
  },
  {
    id: 'make-payment-form', name: '결제 폼', ko: '카드 번호와 유효 기간', cat: 'mform', lv: 3, kind: 'make',
    easy: '카드 번호, 유효 기간, 보안 코드를 적는 폼의 본보기예요. 모양과 자동 채우기를 익히는 용도이고, 진짜 결제는 결제 회사의 칸에서 받아요.',
    pro: '진짜 가게에서는 카드 번호를 내 폼으로 받지 않아요. 결제 회사가 주는 iframe 속의 칸에서 받으면 번호가 내 서버를 지나지 않아요. 지켜야 할 보안 규정도 크게 줄어요. cc-number, cc-exp, cc-csc 는 저장해 둔 카드를 채울 때 쓰는 이름이에요. 얼마를 낼지는 화면에서 온 값을 믿지 말고 서버에서 다시 셈해요.',
    tips: ['카드 번호는 네 자리씩 띄어 적는 사람이 많아요. 빈칸을 막지 말고 pattern 에 넣어 줘요.', '유효 기간의 해는 두 자리도 네 자리도 받아요. 크롬과 파이어폭스는 저장해 둔 카드를 12/2027 처럼 채울 때가 있어요.', '단추에는 ‘확인’ 대신 낼 돈을 적어요. 누르면 무슨 일이 일어나는지 바로 알 수 있어요.'],
    code: `<form class="pay" action="#" method="post">
  <fieldset>
    <legend>결제할 카드</legend>
    <label class="wide">
      카드 번호
      <input name="number" autocomplete="cc-number" inputmode="numeric"
        pattern="[0-9 ]{14,23}" placeholder="0000 0000 0000 0000" required>
    </label>
    <label>
      유효 기간
      <input name="exp" autocomplete="cc-exp" inputmode="numeric"
        pattern="[0-9]{2}/?([0-9]{2}|[0-9]{4})" placeholder="월/년" required>
    </label>
    <label>
      보안 코드
      <input name="csc" autocomplete="cc-csc" inputmode="numeric"
        pattern="[0-9]{3,4}" maxlength="4" required>
    </label>
  </fieldset>
  <button>68,000원 내기</button>
  <p>연습용이에요. 진짜 카드 번호는 적지 않아요.</p>
</form>`,
    css: `.pay {
  width: 310px;
  font-size: 16px;
}
.pay fieldset {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  min-width: 0;
  margin: 0 0 12px;
  padding: 18px;
  border: 0;
  border-radius: 18px;
  background: linear-gradient(135deg, #3b2a8c, #1f6fa8);
  color: #fff;
}
.pay legend {
  float: left;
  grid-column: 1 / -1;
  padding: 0;
  font-weight: 700;
}
.pay label { font-size: 14px; }
.pay .wide { grid-column: 1 / -1; }
.pay input {
  box-sizing: border-box;
  width: 100%;
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid #fff;
  border-radius: 8px;
  background: rgb(0 0 0 / 0.25);
  color: #fff;
  font: inherit;
  font-size: 16px;
}
.pay input::placeholder { color: #d6dcf2; }
.pay button {
  width: 100%;
  min-height: 50px;
  border: 0;
  border-radius: 99px;
  background: #1d2130;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
.pay p {
  margin: 8px 0 0;
  font-size: 14px;
  text-align: center;
}`,
    see: ['auto-cc', 'attr-autocomplete', 'iframe', 'idea-iframe-safety', 'make-receipt', 'js:payment-request'],
    kw: '카드 결제 화면 신용카드 입력 폼 cvc 유효기간 결제창 만들기',
  },
  {
    id: 'make-survey', name: '설문지', ko: '고르기와 길게 적기', cat: 'mform', lv: 2, kind: 'make',
    easy: '하나 고르기, 여러 개 고르기, 길게 적기를 차례로 묻는 폼이에요. 질문마다 묶어 둬서 어느 답이 어느 질문의 것인지 헷갈리지 않아요.',
    pro: '질문을 fieldset 의 legend 에 적으면 화면 낭독기가 답을 읽을 때 질문도 함께 알려 줘요. 꼭 받아야 하는 첫 질문에만 required 를 걸었어요. 여러 개 고른 답은 like=food&like=view 처럼 같은 이름으로 이어져 가요. 서버에서는 목록으로 받아요. 번호는 CSS 카운터로 붙여서, 질문을 끼우거나 빼도 저절로 다시 매겨져요.',
    tips: ['쉬운 질문을 앞에, 길게 적는 질문을 맨 뒤에 둬요. 앞에서 막히면 끝까지 가지 않아요.', '답을 미리 골라 두지 않아요. 그대로 보내는 사람이 섞여서 결과가 한쪽으로 쏠려요.'],
    code: `<form class="survey" action="#" method="post">
  <fieldset>
    <legend>이번 여행은 어땠나요?</legend>
    <label><input type="radio" name="mood" value="3" required> 좋음</label>
    <label><input type="radio" name="mood" value="2"> 보통</label>
    <label><input type="radio" name="mood" value="1"> 아쉬움</label>
  </fieldset>
  <fieldset>
    <legend>무엇이 좋았나요? (여러 개)</legend>
    <label><input type="checkbox" name="like" value="food"> 음식</label>
    <label><input type="checkbox" name="like" value="view"> 경치</label>
    <label><input type="checkbox" name="like" value="stay"> 숙소</label>
  </fieldset>
  <fieldset>
    <legend><label for="more">더 하고 싶은 말이 있나요?</label></legend>
    <textarea id="more" name="more" rows="3" maxlength="500"></textarea>
  </fieldset>
  <button>다 적었어요</button>
</form>`,
    css: `.survey {
  width: 290px;
  padding: 4px 20px 20px;
  border-left: 6px double #6b4fbb;
  background: #f8f5ff;
  font-size: 16px;
  accent-color: #6b4fbb;
  counter-reset: question;
}
.survey fieldset {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 18px;
  min-width: 0;
  margin: 0;
  padding: 4px 0 8px;
  border: 0;
}
.survey legend {
  padding: 12px 0 0;
  font-weight: 700;
}
.survey legend::before {
  counter-increment: question;
  content: counter(question) '. ';
  color: #6b4fbb;
}
.survey fieldset > label {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 40px;
}
.survey input {
  width: 20px;
  height: 20px;
  margin: 0;
}
.survey textarea {
  box-sizing: border-box;
  width: 100%;
  margin-top: 6px;
  padding: 8px 10px;
  border: 1px solid #8a7cb8;
  font: inherit;
}
.survey button {
  min-height: 46px;
  padding: 0 24px;
  border: 2px solid #6b4fbb;
  background: #fff;
  color: #54399f;
  font: inherit;
  font-weight: 700;
}`,
    see: ['fieldset', 'legend', 'vs-checkbox-radio', 'textarea', 'css:counter-increment', 'make-star-rating'],
    kw: '설문 조사 만들기 질문지 객관식 주관식 후기 조사 앙케트 서베이',
  },
  {
    id: 'make-booking-form', name: '숙소 예약 폼', ko: '날짜 둘과 사람 수', cat: 'mform', lv: 2, kind: 'make',
    easy: '들어가는 날과 나가는 날, 사람 수를 받는 폼이에요. 네 칸을 상자 하나로 묶어서 한눈에 훑고 고칠 수 있어요.',
    pro: '나가는 날이 들어가는 날보다 뒤인지는 HTML 만으로 볼 수 없어요. 들어가는 날을 고르면 JS 로 나가는 날의 min 을 다음 날로 바꾸고, 서버에서도 다시 봐요. 사람 수는 더하고 견주는 수라서 number 가 알맞아요. min 과 max 로 방에 묵을 수 있는 만큼만 받아요. 같은 방을 두 사람이 한꺼번에 누르기도 하니 빈 방인지는 마지막에 서버가 정해요.',
    tips: ['min 에 적을 오늘 날짜는 서버나 JS 로 넣어요. 글로 박아 두면 며칠 뒤에는 지난 날도 골라져요.', '몇 살까지가 아이인지 칸의 이름에 적어요. 숙소마다 기준이 달라요.'],
    code: `<form class="stay" action="#" method="post">
  <h2>바다 숙소 <small>하룻밤 68,000원</small></h2>
  <div>
    <label>
      들어가는 날
      <input type="date" name="from" min="2026-12-24" required>
    </label>
    <label>
      나가는 날
      <input type="date" name="to" min="2026-12-25" required>
    </label>
    <label>
      어른
      <input type="number" name="adult" value="2" min="1" max="6" required>
    </label>
    <label>
      아이 (12살까지)
      <input type="number" name="child" value="0" min="0" max="4" required>
    </label>
  </div>
  <button>예약하기</button>
</form>`,
    css: `.stay {
  width: 330px;
  font-size: 16px;
}
.stay h2 {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin: 0 0 10px;
  font-size: 20px;
}
.stay small {
  font-size: 15px;
  font-weight: 400;
}
.stay div {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2px;
  overflow: hidden;
  border: 2px solid #7d8190;
  border-radius: 14px;
  background: #7d8190;
}
.stay label {
  padding: 10px 12px 2px;
  background: #fff;
  font-size: 13px;
  font-weight: 700;
}
.stay label:focus-within { background: #fdeef1; }
.stay input {
  box-sizing: border-box;
  width: 100%;
  min-height: 40px;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  font-size: 16px;
  font-weight: 400;
}
.stay button {
  width: 100%;
  min-height: 50px;
  margin-top: 12px;
  border: 0;
  border-radius: 14px;
  background: #c2334d;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    see: ['input-date', 'input-number', 'attr-min-max', 'make-calendar', 'make-quantity', 'js:event-input'],
    kw: '호텔 예약 폼 체크인 체크아웃 날짜 고르기 인원 선택 숙박 펜션',
  },
  {
    id: 'make-photo-upload', name: '사진 올리기', ko: '끌어다 놓는 사진 칸', cat: 'mform', lv: 2, kind: 'make',
    easy: '사진을 여러 장 골라 올리는 폼이에요. 파일 칸을 크게 키워서, 누르지 않고 사진을 끌어다 놓아도 돼요.',
    pro: '파일 칸은 본래 끌어다 놓기를 받아요. 칸의 너비와 높이만 키우면 그 넓이만큼이 놓는 자리가 돼요. accept="image/*" 는 고르는 창에서 사진을 먼저 보여 줄 뿐 막지는 못해요. enctype="multipart/form-data" 를 빼면 사진 대신 파일 이름만 가요. 사진이 맞는지, 너무 크지 않은지는 서버에서 열어 보고 정해요.',
    tips: ['올릴 수 있는 크기를 미리 적어 둬요. 다 올린 다음에 안 된다고 하면 처음부터 다시 해야 해요.', '휴대폰 사진에는 찍은 곳의 좌표가 들어 있기도 해요. 남에게 보이기 전에 서버에서 지워요.'],
    code: `<form class="photos" action="#" method="post" enctype="multipart/form-data">
  <label for="files">여행 사진</label>
  <input type="file" id="files" name="photos" accept="image/*" multiple
    aria-describedby="limit" required>
  <p id="limit">여기에 끌어다 놓아도 돼요. 한 장에 10MB 까지.</p>
  <button>올리기</button>
</form>`,
    css: `.photos {
  display: grid;
  gap: 10px;
  width: 310px;
  font-size: 16px;
}
.photos label {
  font-size: 20px;
  font-weight: 700;
}
.photos input {
  box-sizing: border-box;
  width: 100%;
  height: 160px;
  padding: 36px 18px;
  border: 3px dashed #0b6e99;
  border-radius: 18px;
  background: #e6f4fa;
  font: inherit;
}
.photos input:hover { background: #d3ecf6; }
.photos input::file-selector-button {
  min-height: 46px;
  margin-right: 12px;
  padding: 0 22px;
  border: 0;
  border-radius: 99px;
  background: #0b6e99;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
.photos :is(input, p) { grid-area: 2 / 1; }
.photos p {
  align-self: end;
  margin: 0 21px 24px;
  color: #3d4a52;
  font-size: 14px;
  pointer-events: none;
}
.photos button {
  min-height: 46px;
  border: 2px solid #0b6e99;
  border-radius: 99px;
  background: #fff;
  color: #0b6e99;
  font: inherit;
  font-weight: 700;
}`,
    see: ['input-file', 'attr-accept', 'attr-multiple', 'attr-enctype', 'css:file-selector-button', 'js:make-image-preview'],
    kw: '이미지 업로드 파일 첨부 드래그 앤 드롭 여러 장 올리기 사진 첨부 폼',
  },
  {
    id: 'make-filter-form', name: '거르는 폼', ko: '지역과 값으로 추리기', cat: 'mform', lv: 2, kind: 'make',
    easy: '많은 숙소 가운데 지역과 값이 맞는 것만 추려 보는 폼이에요. 목록 옆에 좁게 세워 두기 좋아요.',
    pro: '거르기도 보기만 하는 일이라 method="get" 이에요. area=busan&area=jeju&min=3&max=10 처럼 고른 조건이 주소에 다 남아요. 그래서 뒤로 가기를 누르면 앞의 조건으로 돌아가요. 결과 페이지를 만드는 서버는 주소에 있는 조건대로 checked 와 value 를 다시 적어 줘요. 그래야 무엇을 골랐는지 그대로 보여요.',
    tips: ['‘모두 풀기’ 는 조건 없는 주소로 가는 링크로 둬요. type="reset" 은 비우는 것이 아니라 처음 연 때로 되돌려요.', '최소와 최대를 거꾸로 적는 사람이 있어요. 오류를 띄우지 말고 서버에서 둘을 바꿔 읽어요.'],
    code: `<search class="filter">
  <form action="#" method="get">
    <fieldset>
      <legend>지역</legend>
      <label>
        <input type="checkbox" name="area" value="seoul"> 서울
      </label>
      <label>
        <input type="checkbox" name="area" value="busan" checked> 부산
      </label>
      <label>
        <input type="checkbox" name="area" value="jeju" checked> 제주
      </label>
    </fieldset>
    <fieldset>
      <legend>하룻밤 값 (만 원)</legend>
      <div>
        <label>
          최소
          <input type="number" name="min" value="3" min="0">
        </label>
        <label>
          최대
          <input type="number" name="max" value="10" min="0">
        </label>
      </div>
    </fieldset>
    <button>숙소 추리기</button>
    <a href="?">모두 풀기</a>
  </form>
</search>`,
    css: `.filter {
  width: 190px;
  padding: 4px 16px 10px;
  border-radius: 10px;
  background: #e3f2ef;
  font-size: 16px;
  accent-color: #0f6b5f;
}
.filter fieldset {
  min-width: 0;
  margin: 0 0 12px;
  padding: 0;
  border: 0;
}
.filter legend {
  padding: 10px 0 2px;
  font-weight: 700;
}
.filter fieldset > label {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  border-bottom: 1px solid #9fcfc5;
}
.filter [type='checkbox'] {
  width: 20px;
  height: 20px;
  margin: 0;
}
.filter div {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.filter [type='number'] {
  box-sizing: border-box;
  width: 100%;
  min-height: 42px;
  padding: 0 8px;
  border: 1px solid #0f6b5f;
  border-radius: 6px;
  font: inherit;
}
.filter button {
  width: 100%;
  min-height: 46px;
  border: 0;
  border-radius: 6px;
  background: #0f6b5f;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
.filter a {
  display: block;
  padding: 10px;
  color: #0f6b5f;
  text-align: center;
}`,
    see: ['search', 'vs-get-post', 'vs-checkbox-radio', 'input-reset', 'css:make-sidebar', 'js:make-filter'],
    kw: '필터 검색 조건 상세 검색 옵션 가격 범위 사이드바 쇼핑몰 필터 폼',
  },
  {
    id: 'make-quantity', name: '수량 고르기', ko: '빼기와 더하기 단추', cat: 'mform', lv: 3, kind: 'make',
    easy: '숫자 양옆에 빼기와 더하기 단추를 단 칸이에요. 몇 개인지 바로 적어도 되고, 누르면 서버가 새 수로 다시 보여 줘요.',
    pro: '빼기와 더하기는 누르면 될 수를 value 에 미리 적어 둔 보내기 단추예요. 지금이 2 라서 1 과 3 이 적혀 있어요. ‘하나 더’ 가 아니라 ‘3 으로’ 라고 보내니 같은 요청이 두 번 가도 안전해요. 두 단추는 form="step" 으로 옆의 빈 폼에 이었어요. 한 폼에 두면 칸에서 Enter 를 눌렀을 때 첫 단추인 빼기가 눌려요.',
    tips: ['누르는 자리에서 바로 바뀌게 하려면 JS 로 stepUp() 과 stepDown() 을 불러요. 그때는 type="button" 으로 바꿔요.', '− 와 + 만 적은 단추는 이름이 기호로 읽혀요. aria-label 에 하는 일을 적어요.'],
    code: `<form class="amount" action="#" method="post">
  <label for="count">접이식 우산</label>
  <div>
    <button form="step" name="count" value="1" aria-label="하나 빼기">−</button>
    <input type="number" id="count" name="count" value="2" min="1" max="9"
      required>
    <button form="step" name="count" value="3" aria-label="하나 더">+</button>
  </div>
  <button>담기</button>
</form>
<form id="step" action="#" method="post"></form>`,
    css: `.amount {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  width: 270px;
  font-size: 16px;
}
.amount label {
  width: 100%;
  font-size: 20px;
  font-weight: 700;
}
.amount div {
  display: flex;
  border: 2px solid #1d2130;
  border-radius: 10px;
}
.amount div button {
  width: 46px;
  border: 0;
  border-radius: 8px;
  background: none;
  color: #1d2130;
  font-size: 24px;
}
.amount div button:hover { background: #ffe9a3; }
.amount input {
  width: 52px;
  min-height: 46px;
  padding: 0;
  border: 0;
  border-inline: 2px solid #1d2130;
  appearance: textfield;
  font: inherit;
  font-weight: 700;
  text-align: center;
}
.amount input::-webkit-inner-spin-button { appearance: none; }
.amount > button {
  flex: 1;
  min-height: 50px;
  border: 0;
  border-radius: 10px;
  background: #ffd65a;
  color: #1d2130;
  font: inherit;
  font-weight: 700;
}`,
    see: ['attr-form', 'input-number', 'attr-min-max', 'css:spin-button', 'js:make-counter', 'js:make-cart'],
    kw: '수량 버튼 플러스 마이너스 개수 조절 장바구니 증가 감소 스테퍼',
  },
  {
    id: 'make-terms', name: '약관 동의', ko: '꼭 할 동의와 고를 동의', cat: 'mform', lv: 2, kind: 'make',
    easy: '꼭 동의해야 하는 것과 골라도 되는 것을 나눠 보여 주는 폼이에요. 긴 글은 접어 두고 그 자리에서 펼쳐 봐요.',
    pro: 'required 를 적은 상자를 켜지 않으면 브라우저가 보내기를 막아요. ‘모두 동의’ 는 상자를 켜는 대신 agree=all 을 보내는 단추라서 JS 가 없어도 돼요. 상자가 꺼져 있어도 보내지게 formnovalidate 를 적었고, 서버가 이 값을 보고 모두 동의로 적어요. 누가 언제 약관의 몇 번째 판에 동의했는지도 함께 남겨요.',
    tips: ['고를 수 있는 동의를 미리 켜 두지 않아요. 스스로 켠 것만 동의로 쳐요.', '고른 대로 보내는 단추를 ‘모두 동의’ 보다 먼저 둬요. Enter 를 누르면 첫 단추가 눌려요.'],
    code: `<form class="terms" action="#" method="post">
  <h2>약관에 동의해 주세요</h2>
  <ul>
    <li>
      <label><input type="checkbox" name="use" required> (필수) 이용 약관</label>
      <details>
        <summary>글 보기</summary>
        <p>이 서비스를 쓰는 동안 지킬 약속이에요.</p>
      </details>
    </li>
    <li>
      <label><input type="checkbox" name="info" required> (필수) 개인정보</label>
      <details>
        <summary>글 보기</summary>
        <p>이메일을 받아 두고, 탈퇴하면 지워요.</p>
      </details>
    </li>
    <li>
      <label><input type="checkbox" name="news"> (선택) 소식 받기</label>
    </li>
  </ul>
  <button>고른 대로 동의</button>
  <button name="agree" value="all" formnovalidate>모두 동의</button>
</form>`,
    css: `.terms {
  width: 320px;
  font-size: 16px;
  accent-color: #3451c6;
}
.terms h2 {
  margin: 0 0 8px;
  font-size: 20px;
}
.terms ul {
  margin: 0 0 14px;
  padding: 0;
  border-top: 2px solid #1d2130;
  list-style: none;
}
.terms li {
  position: relative;
  border-bottom: 1px solid #c3c8d4;
}
.terms label {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 48px;
  margin-right: 80px;
}
.terms input {
  width: 22px;
  height: 22px;
  margin: 0;
}
.terms summary {
  position: absolute;
  top: 0;
  right: 0;
  padding: 12px 4px;
  color: #3451c6;
  font-size: 14px;
}
.terms p {
  margin: 0 0 12px;
  padding: 10px 12px;
  background: #eef0f5;
  font-size: 14px;
}
.terms button {
  min-height: 48px;
  padding: 0 20px;
  border: 2px solid #3451c6;
  border-radius: 8px;
  background: #fff;
  color: #3451c6;
  font: inherit;
  font-weight: 700;
}
.terms button:first-of-type {
  background: #3451c6;
  color: #fff;
}`,
    see: ['make-signup', 'input-checkbox', 'attr-required', 'details', 'attr-formaction', 'js:element-checked'],
    kw: '약관 동의 체크박스 전체 동의 필수 선택 개인정보 처리방침 동의서',
  },
  {
    id: 'make-otp', name: '인증 번호 칸', ko: '여섯 자리 번호 한 칸', cat: 'mform', lv: 2, kind: 'make',
    easy: '문자나 메일로 받은 여섯 자리를 적는 칸이에요. 칸은 하나인데 CSS 로 바탕에 상자 여섯을 그려서 여섯 칸처럼 보여요.',
    pro: '칸이 하나라서 문자로 온 번호가 한 번에 채워지고, 붙여넣기와 지우기도 그대로 돼요. 글자 하나의 너비 1ch 에 letter-spacing 26px 을 더한 만큼마다 상자를 하나씩 그렸어요. 숫자의 너비가 모두 같은 monospace 글꼴이라야 어긋나지 않아요. 번호가 맞는지, 시간이 지났는지, 몇 번 틀렸는지는 서버에서 봐요.',
    tips: ['‘다시 받기’ 에는 formnovalidate 를 적어요. 안 적으면 칸이 비었다고 막혀서 눌리지 않아요.', '몇 번 틀리면 서버에서 잠깐 막아요. 여섯 자리는 백만 가지뿐이라 기계로 다 넣어 볼 수 있어요.'],
    code: `<form class="otp" action="#" method="post">
  <label for="code">문자로 보낸 여섯 자리를 적어요</label>
  <input id="code" name="code" inputmode="numeric" autocomplete="one-time-code"
    pattern="[0-9]{6}" maxlength="6" aria-describedby="left" required>
  <p id="left">10분 동안 쓸 수 있어요.</p>
  <button>확인</button>
  <button name="again" value="yes" formnovalidate>다시 받기</button>
</form>`,
    view: `<form class="otp">
  <label for="code">문자로 보낸 여섯 자리를 적어요</label>
  <input id="code" name="code" value="061258">
  <p id="left">10분 동안 쓸 수 있어요.</p>
  <button>확인</button>
  <button name="again">다시 받기</button>
</form>`,
    css: `.otp {
  display: grid;
  justify-items: center;
  gap: 12px;
  width: 310px;
  font-size: 16px;
}
.otp label { font-weight: 700; }
.otp input {
  --box: calc(1ch + 18px);
  --step: calc(1ch + 26px);
  box-sizing: border-box;
  width: calc(6 * var(--step) + 12px);
  height: 58px;
  padding: 0 0 0 9px;
  border: 0;
  background:
    repeating-linear-gradient(
      90deg,
      #e5dcff 0 var(--box), transparent 0 var(--step)
    )
    0 0 / calc(6 * var(--step)) no-repeat;
  color: #3b2a8c;
  font: 700 28px monospace;
  letter-spacing: 26px;
}
.otp p {
  margin: 0;
  font-size: 14px;
}
.otp button {
  width: 200px;
  min-height: 46px;
  border: 0;
  border-radius: 99px;
  background: #5a3fc0;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
.otp [name='again'] {
  background: none;
  color: #5a3fc0;
  text-decoration: underline;
}`,
    see: ['auto-one-time-code', 'vs-number-tel', 'attr-inputmode', 'attr-pattern', 'css:unit-ch', 'css:letter-spacing'],
    kw: '인증번호 입력 문자 인증 6자리 otp 2단계 인증 본인 확인 sms 코드',
  },
  {
    id: 'make-star-rating', name: '별점 고르기', ko: '별이 된 라디오 다섯', cat: 'mform', lv: 3, kind: 'make', since: 2024,
    easy: '별을 눌러 1점에서 5점까지 고르는 폼이에요. 속은 라디오 다섯이라 키보드의 화살표로도 고를 수 있어요.',
    pro: '고른 별과 그 앞의 별을 채우는 일은 CSS 의 :has() 가 해요. label:has(~ label :checked) 는 ‘뒤에 고른 것이 있는 별’ 이라는 뜻이에요. 라디오는 지우지 않고 투명하게 별 위에 덮어 둬서, 누르면 골라지고 초점 테두리도 별 둘레에 보여요. content 의 / 뒤에 적은 빈 글은 화면 낭독기가 별 모양을 읽지 않게 해요.',
    tips: ['빈 별과 찬 별은 색뿐 아니라 모양도 달리해요. 색을 잘 못 가리는 사람도 몇 점인지 알 수 있어요.', '평균 별점을 보여 주는 자리에는 이 폼을 쓰지 않아요. 고를 것이 아니니 글과 그림으로 적어요.'],
    code: `<form class="stars" action="#" method="post">
  <fieldset>
    <legend>제주 여행은 어땠나요?</legend>
    <label>
      <input type="radio" name="star" value="1" required> <span>1점</span>
    </label>
    <label>
      <input type="radio" name="star" value="2"> <span>2점</span>
    </label>
    <label>
      <input type="radio" name="star" value="3"> <span>3점</span>
    </label>
    <label>
      <input type="radio" name="star" value="4"> <span>4점</span>
    </label>
    <label>
      <input type="radio" name="star" value="5"> <span>5점</span>
    </label>
  </fieldset>
  <button>별점 주기</button>
</form>`,
    view: `<form class="stars">
  <fieldset>
    <legend>제주 여행은 어땠나요?</legend>
    <label><input type="radio" name="star"> <span>1점</span></label>
    <label><input type="radio" name="star"> <span>2점</span></label>
    <label><input type="radio" name="star"> <span>3점</span></label>
    <label><input type="radio" name="star" checked> <span>4점</span></label>
    <label><input type="radio" name="star"> <span>5점</span></label>
  </fieldset>
  <button>별점 주기</button>
</form>`,
    css: `.stars {
  width: 290px;
  font-size: 16px;
  text-align: center;
}
.stars fieldset {
  display: flex;
  justify-content: center;
  margin: 0 0 14px;
  padding: 0;
  border: 0;
}
.stars legend {
  margin: 0 auto 8px;
  font-size: 18px;
  font-weight: 700;
}
.stars label {
  position: relative;
  width: 54px;
}
.stars label::before {
  content: '☆';
  content: '☆' / '';
  display: block;
  color: #8a6d1d;
  font-size: 44px;
  line-height: 1;
}
.stars label:has(:checked, ~ label :checked)::before {
  content: '★';
  content: '★' / '';
  color: #f0a500;
}
.stars input {
  position: absolute;
  inset: 0;
  margin: 0;
  border-radius: 8px;
  appearance: none;
}
.stars span { font-size: 14px; }
.stars button {
  min-height: 46px;
  padding: 0 28px;
  border: 0;
  border-radius: 99px;
  background: #ffd65a;
  color: #3d2f00;
  font: inherit;
  font-weight: 700;
}`,
    see: ['input-radio', 'fieldset', 'css:has', 'css:make-rating', 'js:make-star-rating', 'make-review'],
    kw: '별점 주기 리뷰 별 다섯개 평점 입력 후기 점수 rating 별표',
  },
  {
    id: 'make-range-form', name: '끄는 막대 폼', ko: '막대와 지금 값', cat: 'mform', lv: 3, kind: 'make',
    easy: '막대를 끌어서 값을 고르는 폼이에요. 막대만으로는 몇인지 알 수 없으니, 끄는 동안 지금 값을 위에 크게 보여 줘요.',
    pro: 'form 의 oninput 한 줄이 막대가 움직일 때마다 output 에 값을 옮겨 적어요. 이 폼에 있는 JS 는 이 한 줄뿐이에요. 폼 안에서 쓰는 oninput 에서는 칸의 name 을 그대로 변수처럼 쓸 수 있어요. 막대와 손잡이는 브라우저마다 고르는 이름이 달라요. 둘을 쉼표로 묶으면 모르는 이름 때문에 규칙이 통째로 버려지니 따로 적어요.',
    tips: ['output 의 처음 글을 막대의 value 와 똑같이 적어요. 안 그러면 한번 움직일 때까지 다른 값이 보여요.', '손잡이는 손가락보다 크게 키워요. 작으면 끌기도 어렵고 손끝에 가려 안 보여요.'],
    code: `<form class="warm" action="#" method="post" oninput="now.value = temp.value">
  <label for="temp">어떤 날씨에 걷고 싶어요?</label>
  <p><output name="now" for="temp">18</output>도</p>
  <input type="range" id="temp" name="temp" min="-10" max="35" value="18">
  <button>이 기온으로 찾기</button>
</form>`,
    css: `.warm {
  width: 300px;
  font-size: 16px;
  text-align: center;
}
.warm label { font-weight: 700; }
.warm p {
  margin: 4px 0;
  font-size: 44px;
  font-weight: 800;
  line-height: 1.2;
}
.warm input {
  width: 100%;
  height: 44px;
  margin: 0 0 12px;
  background: none;
  appearance: none;
}
.warm input::-webkit-slider-runnable-track {
  height: 16px;
  border-radius: 8px;
  background: linear-gradient(90deg, #3451c6, #ffd65a, #d4483b);
}
.warm input::-moz-range-track {
  height: 16px;
  border-radius: 8px;
  background: linear-gradient(90deg, #3451c6, #ffd65a, #d4483b);
}
.warm input::-webkit-slider-thumb {
  width: 36px;
  height: 36px;
  margin-top: -10px;
  border: 6px solid #1d2130;
  border-radius: 50%;
  background: #fff;
  appearance: none;
}
.warm input::-moz-range-thumb {
  box-sizing: border-box;
  width: 36px;
  height: 36px;
  border: 6px solid #1d2130;
  border-radius: 50%;
  background: #fff;
}
.warm button {
  min-height: 46px;
  padding: 0 24px;
  border: 0;
  border-radius: 12px;
  background: #1d2130;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    see: ['input-range', 'output', 'attr-on', 'css:slider-thumb', 'css:accent-color', 'js:event-input'],
    kw: '슬라이더 만들기 범위 입력 레인지 바 값 표시 드래그 조절 막대 range',
  },
  {
    id: 'make-radio-cards', name: '카드로 고르기', ko: '라디오를 카드 모양으로', cat: 'mform', lv: 2, kind: 'make', since: 2023,
    easy: '라디오를 그림이 든 큰 카드로 만들어요. 카드 어디를 눌러도 골라지고, 고른 카드는 테두리가 진해져요.',
    pro: 'label 이 카드를 통째로 감싸서 그림을 눌러도 라디오가 켜져요. 고른 모습은 label:has(:checked) 로 꾸며요. 라디오를 감추지 않고 구석에 남겨 둬서 테두리 색을 못 알아보는 사람도 무엇을 골랐는지 알 수 있어요. 그림은 곁의 글과 같은 뜻이라 alt 를 비웠어요. 안 비우면 화면 낭독기가 같은 말을 두 번 읽어요.',
    tips: ['카드 안에 ‘자세히’ 링크를 넣지 않아요. 고르려다 페이지가 바뀌어요. 링크는 label 밖에 둬요.', '카드는 서너 장까지가 좋아요. 더 많으면 견주기 어려우니 select 나 거르기를 같이 둬요.'],
    code: `<form class="pick" action="#" method="post">
  <fieldset>
    <legend>언제 떠날까요?</legend>
    <label>
      <input type="radio" name="when" value="day" required checked>
      <img src="mountain.svg" alt="" width="144" height="90">
      <b>낮 기차</b> 9시 출발
    </label>
    <label>
      <input type="radio" name="when" value="night">
      <img src="night.svg" alt="" width="144" height="90">
      <b>밤 기차</b> 23시 출발
    </label>
  </fieldset>
  <button>이걸로 할게요</button>
</form>`,
    css: `.pick {
  width: 320px;
  font-size: 16px;
}
.pick fieldset {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin: 0 0 14px;
  padding: 0;
  border: 0;
}
.pick legend {
  margin-bottom: 8px;
  font-size: 20px;
  font-weight: 700;
}
.pick label {
  position: relative;
  overflow: hidden;
  padding-bottom: 10px;
  border: 3px solid #c3c8d4;
  border-radius: 16px;
  font-size: 14px;
  text-align: center;
}
.pick label:has(:checked) {
  border-color: #a12a6b;
  background: #fbeaf3;
}
.pick input {
  position: absolute;
  top: 8px;
  left: 8px;
  width: 24px;
  height: 24px;
  margin: 0;
  accent-color: #a12a6b;
}
.pick img {
  display: block;
  width: 100%;
  object-fit: cover;
  object-position: top;
}
.pick b {
  display: block;
  margin-top: 8px;
  font-size: 17px;
}
.pick button {
  width: 100%;
  min-height: 48px;
  border: 0;
  border-radius: 16px;
  background: #a12a6b;
  color: #fff;
  font: inherit;
  font-weight: 700;
}`,
    see: ['input-radio', 'label', 'fieldset', 'vs-select-radio', 'css:make-radio-cards', 'css:has'],
    kw: '카드 선택 버튼 이미지 라디오 요금제 고르기 선택 카드 라디오 커스텀',
  },
] satisfies HtmlEntry[]

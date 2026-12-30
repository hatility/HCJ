// 만들기 · 폼(더하기): 묻고, 고르고, 고치고, 그만두는 폼. JS 없이 되는 것까지만 하고 나머지는 see 로 이어요
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'make-rsvp', name: '참석 여부 폼', ko: '모임에 올지 묻기', cat: 'mform', lv: 2, kind: 'make', since: 2023,
    easy: '모임에 올 수 있는지 묻는 초대장이에요. ‘못 가요’ 를 고르면 같이 올 사람을 묻는 칸은 사라져요.',
    pro: '‘못 가요’ 를 고르면 CSS 의 :has() 가 사람 수 칸을 감춰요. 감춘 칸의 값도 그대로 보내져요. 둘이라고 적었다가 마음을 바꾼 사람은 go=no&guests=2 를 보내게 돼요. 그래서 서버는 go 부터 보고, 못 온다는 답이면 사람 수를 버려요. ‘아직 몰라요’ 를 두면 답을 미루던 사람도 소식을 남겨요. 첫 radio 에만 required 를 적어도 셋 가운데 하나는 꼭 골라야 보내져요.',
    tips: ['언제까지 답하면 되는지, 나중에 바꿀 수 있는지를 함께 적어요.', '누구의 답인지 알아야 하면 사람마다 다른 초대 링크를 보내요. 이름을 적게 하면 같은 사람이 두 번 답하기도 해요.'],
    code: `<form class="rsvp" action="#" method="post">
  <h2>눈꽃 보러 가는 날</h2>
  <p>
    <time datetime="2027-01-09T10:00">1월 9일 토요일 10시</time>, 강릉역 앞
  </p>
  <fieldset>
    <legend>올 수 있나요?</legend>
    <label><input type="radio" name="go" value="yes" required> 갈게요</label>
    <label><input type="radio" name="go" value="no"> 못 가요</label>
    <label><input type="radio" name="go" value="later"> 아직 몰라요</label>
  </fieldset>
  <label class="with">
    같이 오는 사람 수
    <input type="number" name="guests" value="0" min="0" max="3">
  </label>
  <button>답 보내기</button>
</form>`,
    view: `<form class="rsvp">
  <h2>눈꽃 보러 가는 날</h2>
  <p>1월 9일 토요일 10시, 강릉역 앞</p>
  <fieldset>
    <legend>올 수 있나요?</legend>
    <label><input type="radio" name="go" checked> 갈게요</label>
    <label><input type="radio" name="go"> 못 가요</label>
    <label><input type="radio" name="go"> 아직 몰라요</label>
  </fieldset>
  <label class="with">
    같이 오는 사람 수
    <input type="number" name="guests" value="1">
  </label>
  <button>답 보내기</button>
</form>`,
    css: `.rsvp {
  box-sizing: border-box;
  width: min(320px, 100%);
  padding: 26px 24px 24px;
  border-radius: 8px;
  outline: 1px solid #e3c06b;
  outline-offset: -9px;
  background: #17453a;
  color: #fff6df;
  text-align: center;
}
.rsvp h2 {
  margin: 0;
  color: #f0cf7e;
  font: 700 26px/1.4 serif;
}
.rsvp p { margin: 0 0 14px; }
.rsvp fieldset {
  display: flex;
  gap: 8px;
  margin: 0;
  padding: 0;
  border: 0;
}
.rsvp legend {
  margin: 0 auto 8px;
  font-weight: 700;
}
.rsvp fieldset label {
  flex: 1;
  padding: 10px 0;
  border: 1px solid #e3c06b;
  border-radius: 8px;
}
.rsvp :is(button, label:has(:checked)) {
  background: #f0cf7e;
  color: #17453a;
  font-weight: 700;
}
.rsvp [type='radio'] {
  display: block;
  width: 20px;
  height: 20px;
  margin: 0 auto 4px;
  accent-color: #17453a;
}
.rsvp .with { line-height: 68px; }
.rsvp:has([value='no']:checked) .with { display: none; }
.rsvp [type='number'] {
  width: 64px;
  font: 700 16px/40px system-ui;
  text-align: center;
}
.rsvp button {
  width: 100%;
  border: 0;
  border-radius: 8px;
  font: 700 16px/48px system-ui;
}`,
    see: ['input-radio', 'fieldset', 'time', 'input-number', 'css:has', 'make-invitation', 'make-group-signup'],
    kw: '모임 참석 조사 참가 여부 초대장 답장 rsvp 결혼식 인원 파악 갈래 말래 출석',
  },
  {
    id: 'make-feedback', name: '의견 듣기', ko: '도움이 됐는지 묻기', cat: 'mform', lv: 2, kind: 'make',
    easy: '글 끝에서 도움이 됐는지 묻는 짧은 폼이에요. 엄지 단추 하나만 누르면 끝나고, 하고 싶은 말은 안 적어도 돼요.',
    pro: '단추 둘이 모두 보내기 단추예요. name 은 같고 value 만 달라서, 누른 단추의 값만 helpful=no 처럼 실려 가요. 누르면 바로 보내지니 글 칸은 단추보다 앞에 뒀어요. textarea 에서 누른 Enter 는 줄만 바꿔서 첫 단추가 잘못 눌리지 않아요. 엄지 그림은 하나이고, ‘모자랐어요’ 쪽은 CSS 의 rotate 로 뒤집었어요. 곁에 글이 있으니 svg 에는 aria-hidden 을 달아요.',
    tips: ['어느 글을 읽고 한 답인지도 같이 받아요. 글마다 action 의 주소를 다르게 적으면 돼요.', '누른 다음에는 잘 받았다고 알려 줘요. 화면이 그대로면 안 눌린 줄 알고 또 눌러요.'],
    code: `<form class="helpful" action="#" method="post">
  <h2>이 글이 도움이 됐나요?</h2>
  <label>
    더 있었으면 하는 것 (선택)
    <textarea name="more" rows="2" maxlength="300"></textarea>
  </label>
  <button name="helpful" value="yes">
    <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true">
      <path d="M2 10h4v11H2z"/>
      <path d="M8 21V10l4-8q3 0 3 3v4h5q2 0 2 2l-2 8q-1 2-2 2z"/>
    </svg>
    도움이 됐어요
  </button>
  <button name="helpful" value="no">
    <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true">
      <path d="M2 10h4v11H2z"/>
      <path d="M8 21V10l4-8q3 0 3 3v4h5q2 0 2 2l-2 8q-1 2-2 2z"/>
    </svg>
    모자랐어요
  </button>
</form>`,
    css: `.helpful {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  box-sizing: border-box;
  width: min(320px, 100%);
  padding: 18px 20px 20px;
  border-radius: 24px 24px 24px 4px;
  background: #ffe3d3;
  font-size: 16px;
}
.helpful :is(h2, label) { grid-column: 1 / -1; }
.helpful h2 {
  margin: 0;
  font-size: 21px;
}
.helpful textarea {
  box-sizing: border-box;
  width: 100%;
  margin-top: 4px;
  padding: 8px 12px;
  border: 1px solid #a5654a;
  border-radius: 12px;
  background: #fff;
  font: inherit;
}
.helpful button {
  display: grid;
  justify-items: center;
  gap: 4px;
  padding: 12px 0 10px;
  border: 2px solid #27316b;
  border-radius: 16px;
  background: #27316b;
  color: #fff;
  font: inherit;
  font-weight: 700;
}
.helpful svg { fill: currentcolor; }
.helpful [value='no'] {
  background: #fff;
  color: #27316b;
}
.helpful [value='no'] svg { rotate: 180deg; }`,
    see: ['button', 'vs-button-types', 'textarea', 'svg-a11y', 'make-star-rating', 'make-survey', 'css:rotate'],
    kw: '피드백 받기 도움이 되었나요 엄지 좋아요 싫어요 만족도 글 평가 의견 보내기 feedback',
  },
  {
    id: 'make-order-form', name: '주문서', ko: '물건마다 수를 적는 표', cat: 'mform', lv: 2, kind: 'make',
    easy: '여러 물건을 한 번에 주문하는 표예요. 줄마다 물건과 값이 있고, 살 만큼 수를 적어요. 안 살 것은 0 으로 둬요.',
    pro: '물건, 값, 수를 견주며 적으니 table 이 맞아요. 물건 이름을 label 로 감싸고 for 로 칸에 이었어요. 이름을 눌러도 칸으로 가고, 화면 낭독기도 ‘모자’ 라고 읽어요. 값은 보내지 않아요. 서버는 물건과 수만 받고, 값은 서버가 가진 것으로 셈해요. 값까지 폼에 담으면 개발자 도구로 1원이라 고쳐 보낼 수 있어요.',
    tips: ['모두 0 이어도 HTML 은 막지 못해요. 서버가 보고 하나는 적어 달라고 말해요.', '적는 동안 바뀌는 합계는 JS 가 있어야 해요. 없으면 다음 화면에서 합계를 보여 주고 한 번 더 확인받아요.'],
    code: `<form class="order" action="#" method="post">
  <table>
    <caption>여행 물건 주문서</caption>
    <thead>
      <tr>
        <th scope="col">물건</th>
        <th scope="col">하나 값</th>
        <th scope="col">수</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row"><label for="cap">모자</label></th>
        <td>15,000원</td>
        <td><input type="number" id="cap" name="cap" value="1" min="0"></td>
      </tr>
      <tr>
        <th scope="row"><label for="map">지도</label></th>
        <td>3,500원</td>
        <td><input type="number" id="map" name="map" value="2" min="0"></td>
      </tr>
      <tr>
        <th scope="row"><label for="mug">컵</label></th>
        <td>9,000원</td>
        <td><input type="number" id="mug" name="mug" value="0" min="0"></td>
      </tr>
    </tbody>
  </table>
  <fieldset>
    <legend>받는 방법</legend>
    <label><input type="radio" name="get" value="ship" required> 택배</label>
    <label><input type="radio" name="get" value="shop"> 가게에서</label>
  </fieldset>
  <button>주문하기</button>
</form>`,
    css: `.order {
  box-sizing: border-box;
  width: min(320px, 100%);
  padding: 14px 16px 16px;
  border: 3px double #2f6b3c;
  background: #fbfdf6;
  font-size: 16px;
}
.order table {
  width: 100%;
  border-collapse: collapse;
}
.order caption {
  padding-bottom: 10px;
  color: #2f6b3c;
  font-size: 22px;
  font-weight: 800;
}
.order :is(th, td) {
  padding: 4px 10px;
  border: 1px solid #2f6b3c;
  text-align: left;
  white-space: nowrap;
}
.order th:first-child { width: 100%; }
.order thead {
  background: #2f6b3c;
  color: #fff;
}
.order :is(th, td):nth-child(2) { text-align: right; }
.order th label {
  display: block;
  line-height: 40px;
}
.order [type='number'] {
  box-sizing: border-box;
  width: 60px;
  border: 0;
  background: #e3efdf;
  font: 700 16px/40px system-ui;
  text-align: center;
}
.order fieldset {
  display: flex;
  gap: 20px;
  margin: 12px 0;
  padding: 0;
  border: 0;
}
.order legend { font-weight: 700; }
.order fieldset label { line-height: 40px; }
.order button {
  width: 100%;
  border: 0;
  background: #2f6b3c;
  color: #fff;
  font: 700 16px/48px system-ui;
}`,
    see: ['table', 'attr-scope', 'attr-for', 'input-number', 'make-quantity', 'make-receipt', 'js:make-cart'],
    kw: '주문 양식 발주서 구매 신청서 공동 구매 수량 입력 표 물건 고르기 order form',
  },
  {
    id: 'make-report-form', name: '신고하기', ko: '까닭 하나와 덧붙일 말', cat: 'mform', lv: 2, kind: 'make',
    easy: '나쁜 글을 알리는 폼이에요. 무엇을 신고하는지 먼저 보여 주고, 까닭은 목록에서 하나만 고르게 해서 금방 끝나요.',
    pro: '어느 댓글인지는 type="hidden" 칸에 번호로 담아 보내요. 화면에 안 보여도 고칠 수 있는 값이라, 서버는 그 댓글이 정말 있는지부터 봐요. 까닭은 하나만 고르는 radio 예요. 그래야 몇 건인지 셀 수 있고 급한 것부터 볼 수 있어요. 신고할 글을 blockquote 에 그대로 옮겨 두면 잘못 누른 사람이 바로 알아차려요.',
    tips: ['누가 신고했는지 상대에게 알리지 않는다고 적어요. 그래야 마음 놓고 알려요.', '신고 수만 보고 글을 저절로 지우지 않아요. 여럿이 짜고 멀쩡한 글을 내리게 할 수 있어요.'],
    code: `<form class="report" action="#" method="post">
  <h2>이 댓글을 신고할까요?</h2>
  <blockquote>배표 싸게 팔아요. 돈부터 보내세요.</blockquote>
  <input type="hidden" name="comment" value="317">
  <fieldset>
    <legend>어떤 점이 문제인가요?</legend>
    <label>
      <input type="radio" name="why" value="scam" required> 속이려는 글이에요
    </label>
    <label>
      <input type="radio" name="why" value="hate"> 욕하거나 괴롭혀요
    </label>
    <label>
      <input type="radio" name="why" value="private"> 남의 개인정보가 있어요
    </label>
    <label><input type="radio" name="why" value="etc"> 그 밖의 문제예요</label>
  </fieldset>
  <label for="more">덧붙일 말 (선택)</label>
  <textarea id="more" name="more" rows="2" maxlength="300"></textarea>
  <button>신고하기</button>
  <p>누가 신고했는지는 알리지 않아요.</p>
</form>`,
    css: `.report {
  box-sizing: border-box;
  width: min(310px, 100%);
  padding: 0 20px 6px;
  border: 1px solid #c9ccd4;
  border-radius: 16px;
  font-size: 16px;
}
.report h2 {
  margin: 0 -20px;
  padding: 16px 20px 12px;
  border-radius: 16px 16px 0 0;
  background: #b3202c;
  color: #fff;
  font-size: 20px;
}
.report blockquote {
  margin: 14px 0;
  padding: 2px 0 2px 12px;
  border-left: 4px solid #c9ccd4;
  color: #4a4f5e;
}
.report fieldset {
  min-width: 0;
  margin: 0 0 12px;
  padding: 0;
  border: 0;
}
.report legend { font-weight: 700; }
.report fieldset label {
  display: flex;
  flex-direction: row-reverse;
  justify-content: space-between;
  align-items: center;
  min-height: 44px;
  border-bottom: 1px solid #dfe1e6;
}
.report input {
  width: 22px;
  height: 22px;
  margin: 0;
  accent-color: #b3202c;
}
.report textarea {
  box-sizing: border-box;
  width: 100%;
  margin: 4px 0 12px;
  padding: 8px 12px;
  border: 1px solid #8a90a0;
  border-radius: 8px;
  font: inherit;
}
.report button {
  width: 100%;
  border: 0;
  border-radius: 8px;
  background: #b3202c;
  color: #fff;
  font: 700 16px/48px system-ui;
}`,
    see: ['input-hidden', 'input-radio', 'fieldset', 'blockquote', 'attr-required', 'make-comments', 'make-contact-form'],
    kw: '신고 버튼 댓글 신고 게시글 신고 사유 고르기 욕설 신고 사기 광고 스팸 report',
  },
  {
    id: 'make-withdraw', name: '탈퇴하기', ko: '지워질 것부터 보이기', cat: 'mform', lv: 2, kind: 'make',
    easy: '회원을 그만두는 화면이에요. 무엇이 얼마나 지워지는지 수로 먼저 보여 주고, 본인인지 비밀번호로 한 번만 확인해요.',
    pro: '‘계속 쓸래요’ 는 돌아가기만 하니 a 이고, 탈퇴는 서버의 자료를 지우니 method="post" 인 폼의 단추예요. 링크만으로 지워지게 만들면 미리 받아 두는 프로그램이 눌러 버릴 수 있어요. 비밀번호 칸의 current-password 는 지금 쓰는 비밀번호를 적는 칸이라고 비밀번호 관리자에게 알려요. 지워질 것은 이름과 수가 짝이라 dl 로 적고, column-reverse 로 수를 위에 올렸어요.',
    tips: ['그만두는 길을 숨기거나 몇 번씩 붙잡지 않아요. 가입할 때보다 어렵지 않아야 해요.', '며칠 동안은 되돌릴 수 있게 두면 좋아요. 홧김에 누른 사람도, 남이 누른 계정도 살릴 수 있어요.', '법 때문에 남겨 두는 기록이 있으면 무엇을 얼마 동안 두는지 여기에 적어요.'],
    code: `<form class="leave" action="#" method="post">
  <h2>탈퇴하면 이만큼 지워져요</h2>
  <dl>
    <div>
      <dt>여행 기록</dt>
      <dd>118</dd>
    </div>
    <div>
      <dt>사진</dt>
      <dd>342</dd>
    </div>
    <div>
      <dt>쿠폰</dt>
      <dd>3</dd>
    </div>
  </dl>
  <p>7일 안에 다시 로그인하면 되살아나요.</p>
  <label>
    비밀번호
    <input type="password" name="password" autocomplete="current-password"
      required>
  </label>
  <a href="#">계속 쓸래요</a>
  <button>탈퇴하기</button>
</form>`,
    css: `.leave {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  width: min(310px, 100%);
  font-size: 16px;
}
.leave :is(h2, dl, p, label) {
  grid-column: 1 / -1;
  margin: 0;
}
.leave h2 { font-size: 21px; }
.leave dl {
  display: flex;
  gap: 8px;
}
.leave dl div {
  flex: 1;
  display: flex;
  flex-direction: column-reverse;
  padding: 10px 0;
  border: 2px dashed #8d2230;
  border-radius: 12px;
  color: #8d2230;
  text-align: center;
}
.leave dt { font-size: 14px; }
.leave dd {
  margin: 0;
  font: 800 32px/1.2 system-ui;
}
.leave label { font-weight: 700; }
.leave input {
  display: block;
  box-sizing: border-box;
  width: 100%;
  margin-top: 4px;
  padding: 0 12px;
  border: 1px solid #8a90a0;
  border-radius: 8px;
  font: 16px/44px system-ui;
}
.leave :is(a, button) {
  border: 2px solid #1d2130;
  border-radius: 8px;
  background: #1d2130;
  color: #fff;
  font: 700 16px/44px system-ui;
  text-align: center;
  text-decoration: none;
}
.leave button {
  border-color: #8d2230;
  background: #fff;
  color: #8d2230;
}`,
    see: ['auto-current-password', 'idea-buttons-vs-links', 'vs-get-post', 'dl', 'make-modal', 'css:flex-direction', 'js:make-confirm'],
    kw: '회원 탈퇴 페이지 계정 삭제 계정 지우기 탈퇴 버튼 그만두기 비밀번호 확인 delete account',
  },
  {
    id: 'make-password-change', name: '비밀번호 바꾸기', ko: '지금 것과 새것', cat: 'mform', lv: 2, kind: 'make',
    easy: '지금 비밀번호를 확인하고 새것으로 바꾸는 폼이에요. 두 칸의 색을 달리하고 화살표로 이어서 무엇을 적는 칸인지 헷갈리지 않아요.',
    pro: '지금 칸에는 current-password, 새 칸에는 new-password 를 적어요. 지금 칸은 저장해 둔 것으로 채워지고, 새 칸에는 튼튼한 것을 만들어 권해요. 계정을 readonly 칸으로 함께 둔 것은 비밀번호 관리자 때문이에요. 이 칸이 있어야 어느 계정의 것을 고쳐 저장할지 알아요. 지금 것을 다시 묻는 까닭은 로그인된 쿠키만 훔친 사람이 계정까지 빼앗지 못하게 하려는 것이에요.',
    tips: ['몇 달마다 꼭 바꾸라고 하지 않아요. 끝의 숫자만 하나 올리게 돼요. 새어 나갔을 때 바꾸게 해요.', '바꾼 뒤에는 메일로 알려요. 내가 바꾼 것이 아니면 그 메일을 보고 알아차려요.'],
    code: `<form class="newpass" action="#" method="post">
  <h2>비밀번호 바꾸기</h2>
  <label class="who">
    계정
    <input type="email" name="email" value="bom@example.com"
      autocomplete="username" readonly>
  </label>
  <label class="old">
    지금 비밀번호
    <input type="password" name="old" autocomplete="current-password" required>
  </label>
  <label class="new">
    새 비밀번호
    <input type="password" name="new" autocomplete="new-password"
      minlength="8" aria-describedby="rule" required>
    <small id="rule">여덟 자 이상, 지금 것과 다르게</small>
  </label>
  <button>바꾸기</button>
</form>`,
    css: `.newpass {
  box-sizing: border-box;
  width: min(310px, 100%);
  padding: 18px 18px 20px;
  border-radius: 20px;
  background: #232a3b;
  color: #fff;
  font: 700 16px/1.5 system-ui;
}
.newpass h2 { margin: 0; }
.newpass label { display: block; }
.newpass input {
  box-sizing: border-box;
  width: 100%;
  border: 0;
  background: none;
  color: inherit;
  font: 16px/40px system-ui;
}
.newpass .who {
  display: flex;
  align-items: center;
  gap: 10px;
  white-space: nowrap;
}
.newpass :is(.old, .new) {
  padding: 10px 14px 12px;
  border-radius: 14px;
  background: #c9cfdd;
  color: #1d2130;
}
.newpass :is(.old, .new) input {
  padding: 0 10px;
  border-radius: 8px;
  background: #fff;
}
.newpass .new {
  position: relative;
  margin: 18px 0 16px;
  background: #a6f0c6;
}
.newpass .new::before {
  content: '↓';
  content: '↓' / '';
  position: absolute;
  inset: -26px 24px auto auto;
  width: 36px;
  border-radius: 50%;
  background: #a6f0c6;
  font: 800 20px/36px system-ui;
  text-align: center;
}
.newpass button {
  width: 100%;
  border: 0;
  border-radius: 14px;
  background: #fff;
  color: #232a3b;
  font: 700 16px/48px system-ui;
}`,
    see: ['auto-current-password', 'auto-new-password', 'auto-username', 'attr-readonly', 'make-login', 'idea-password-ux', 'js:make-password-toggle'],
    kw: '비밀번호 변경 폼 비번 바꾸기 새 비밀번호 확인 패스워드 재설정 계정 보안 change password',
  },
  {
    id: 'make-profile-edit', name: '프로필 고치기', ko: '사진 · 별명 · 소개', cat: 'mform', lv: 2, kind: 'make',
    easy: '적어 둔 별명과 소개를 고치는 폼이에요. 지금 값이 칸에 들어 있어서 바꾸고 싶은 곳만 손대면 돼요.',
    pro: '지금 값은 input 이면 value 에, textarea 면 여는 태그와 닫는 태그 사이에 적어요. 여는 태그 바로 뒤의 하나만 빼고는 줄바꿈도 글로 들어가니 붙여 써요. 파일 칸에는 지금 사진을 미리 담아 둘 수 없어요. 브라우저가 막아 둔 일이라 지금 사진은 img 로 곁에 보여 줘요. 새로 고르지 않으면 빈 파일이 가요. 서버는 그때 옛 사진을 그대로 둬요.',
    tips: ['누구의 프로필인지는 로그인한 사람으로 정해요. 폼에 담긴 회원 번호를 믿으면 남의 것도 고칠 수 있어요.', '파일 칸을 숨기고 그림만 누르게 하면 무엇을 골랐는지 안 보여요. 숨기려면 JS 로 미리보기를 그려요.'],
    code: `<form class="me" action="#" method="post" enctype="multipart/form-data">
  <h2>내 프로필</h2>
  <img src="night.svg" alt="지금 사진: 밤하늘" width="88" height="88">
  <label>
    새 사진
    <input type="file" name="photo" accept="image/*">
  </label>
  <label class="wide">
    별명
    <input name="nick" value="하늘" autocomplete="nickname" maxlength="12"
      required>
  </label>
  <label class="wide">
    한 줄 소개
    <textarea name="bio" rows="2" maxlength="60">밤 기차를 좋아해요.</textarea>
  </label>
  <button>고친 대로 저장</button>
</form>`,
    css: `.me {
  display: grid;
  grid-template-columns: 88px 1fr;
  gap: 12px 16px;
  align-items: center;
  box-sizing: border-box;
  width: min(320px, 100%);
  padding: 16px 20px 20px;
  border-radius: 20px;
  background: linear-gradient(#ffd23f 76px, #fff6d6 0);
  font-size: 16px;
}
.me :is(h2, .wide, button) { grid-column: 1 / -1; }
.me h2 {
  margin: 0;
  font-size: 20px;
}
.me img {
  border: 4px solid #fff;
  border-radius: 50%;
  object-fit: cover;
}
.me label {
  min-width: 0;
  font-weight: 700;
}
.me :is(input, textarea) {
  display: block;
  box-sizing: border-box;
  width: 100%;
  margin-top: 4px;
  padding: 8px 12px;
  border: 2px solid #1d2130;
  border-radius: 10px;
  background: #fff;
  font: 16px/1.5 system-ui;
}
.me [type='file'] {
  padding: 0;
  border: 0;
  background: none;
  font-size: 13px;
}
.me ::file-selector-button {
  min-height: 40px;
  margin-right: 8px;
  padding: 0 12px;
  border: 2px solid #1d2130;
  border-radius: 10px;
  background: #fff;
  font: 700 14px system-ui;
}
.me button {
  border: 0;
  border-radius: 10px;
  background: #1d2130;
  color: #fff;
  font: 700 16px/48px system-ui;
}`,
    see: ['input-file', 'textarea', 'attr-value', 'attr-enctype', 'auto-nickname', 'make-profile-card', 'js:make-image-preview'],
    kw: '프로필 수정 내 정보 바꾸기 닉네임 변경 프로필 사진 변경 자기소개 마이페이지 edit profile',
  },
  {
    id: 'make-date-range', name: '기간 고르기', ko: '가는 날과 오는 날', cat: 'mform', lv: 2, kind: 'make', since: 2023,
    easy: '가는 날과 오는 날을 한 쌍으로 고르는 폼이에요. 편도를 고르면 오는 날 칸이 사라지고 가는 날만 남아요.',
    pro: '편도를 고르면 CSS 의 :has() 가 오는 날 칸을 감춰요. 이렇게 감출 수 있는 칸에는 required 를 적지 않아요. 빈 채로 숨으면 브라우저가 보내기를 막고도 안내를 띄울 자리가 없어요. 그러면 단추를 눌러도 아무 일이 없는 것처럼 보여요. 왕복인데 비었는지, 오는 날이 더 앞서는지는 서버가 봐요. 가는 날에 맞춰 min 을 옮기는 일은 JS 가 해요.',
    tips: ['결과 화면에 ‘2박 3일’ 을 함께 적어요. 하루 차이로 잘못 고른 것을 여기서 많이 알아차려요.', '오는 날을 가는 날보다 앞으로 골랐으면 둘을 바꿔서 보여 주고 맞는지 물어요. 다시 적게 하는 것보다 빨라요.'],
    code: `<form class="days" action="#" method="get">
  <fieldset>
    <legend>언제 떠나요?</legend>
    <label><input type="radio" name="trip" value="round" checked> 왕복</label>
    <label><input type="radio" name="trip" value="one"> 편도</label>
  </fieldset>
  <label class="go">
    가는 날
    <input type="date" name="go" value="2026-12-24" min="2026-12-24" required>
  </label>
  <label class="back">
    오는 날
    <input type="date" name="back" value="2026-12-26" min="2026-12-24">
  </label>
  <button>비행기 찾기</button>
</form>`,
    css: `.days {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  box-sizing: border-box;
  width: min(340px, 100%);
  padding: 14px 16px 16px;
  border-radius: 20px;
  background: #cfeafd;
  font-size: 16px;
}
.days fieldset {
  flex: 1 0 100%;
  margin: 0;
  padding: 0;
  border: 0;
}
.days legend {
  font-size: 21px;
  font-weight: 800;
}
.days fieldset label {
  display: inline-block;
  margin-right: 16px;
  line-height: 40px;
}
.days :is(.go, .back) {
  flex: 1 0 118px;
  min-width: 0;
  padding: 10px 12px 6px;
  border-radius: 14px;
  background: #fff;
  color: #0b4f86;
  font-weight: 700;
}
.days .back { color: #a03a0c; }
.days :is(.go, .back)::before {
  content: '✈\\FE0E';
  content: '✈\\FE0E' / '';
  float: right;
  font-size: 26px;
  line-height: 1;
}
.days .back::before { scale: -1 1; }
.days:has([value='one']:checked) .back { display: none; }
.days [type='date'] {
  width: 100%;
  border: 0;
  background: none;
  color: #1d2130;
  font: 16px/40px system-ui;
}
.days button {
  flex: 1 0 100%;
  border: 0;
  border-radius: 14px;
  background: #0b4f86;
  color: #fff;
  font: 700 16px/48px system-ui;
}`,
    see: ['input-date', 'attr-min-max', 'attr-required', 'css:has', 'make-booking-form', 'idea-form-validation', 'js:make-nights'],
    kw: '날짜 범위 선택 시작일 종료일 기간 선택 왕복 편도 항공권 검색 출발일 도착일 date range',
  },
  {
    id: 'make-multi-check', name: '여러 개 고르기', ko: '알약이 된 체크 상자', cat: 'mform', lv: 2, kind: 'make', since: 2023,
    easy: '마음에 드는 낱말을 눌러 여러 개 고르는 폼이에요. 알약처럼 생겼지만 속은 체크 상자라서 키보드의 Space 로도 켜고 꺼요.',
    pro: '상자를 지우지 않고 appearance: none 으로 모양만 바꿨어요. 켜면 + 가 ✓ 로 바뀌니 색을 못 가려도 알아봐요. 고른 것은 like=sea&like=snow 처럼 같은 이름으로 이어져 가고, 하나도 안 고르면 like 가 아예 안 가요. ‘하나는 꼭 고르기’ 는 required 로 못 해요. 체크 상자의 required 는 묶음이 아니라 그 상자 하나를 꼭 켜라는 뜻이에요. JS 나 서버가 봐요.',
    tips: ['몇 개까지 되는지 정했으면 질문에 먼저 적어요. 다 고른 다음에 안 된다고 하면 무엇을 뺄지 또 고민해요.', '스무 개가 넘으면 알약을 늘어놓지 말고, 찾아서 고르는 칸을 둬요.'],
    code: `<form class="likes" action="#" method="post">
  <fieldset>
    <legend>어떤 여행이 좋아요? (여러 개)</legend>
    <label><input type="checkbox" name="like" value="sea" checked> 바다</label>
    <label><input type="checkbox" name="like" value="hill"> 산</label>
    <label><input type="checkbox" name="like" value="food" checked> 시장</label>
    <label><input type="checkbox" name="like" value="train"> 밤 기차</label>
    <label><input type="checkbox" name="like" value="snow" checked> 눈</label>
    <label><input type="checkbox" name="like" value="camp"> 캠핑</label>
    <label><input type="checkbox" name="like" value="walk"> 오래 걷기</label>
    <label><input type="checkbox" name="like" value="art" checked> 그림</label>
  </fieldset>
  <button>여행지 추천받기</button>
</form>`,
    css: `.likes {
  width: min(310px, 100%);
  font-size: 17px;
}
.likes fieldset {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  min-width: 0;
  margin: 0 0 16px;
  padding: 0;
  border: 0;
}
.likes legend {
  margin-bottom: 12px;
  font-size: 19px;
  font-weight: 800;
}
.likes label {
  --c: #0f5fa8;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 0 18px 0 14px;
  border: 2px solid var(--c);
  border-radius: 99px;
  color: var(--c);
  font-weight: 700;
  line-height: 40px;
}
.likes label:nth-of-type(3n + 2) { --c: #1f6b3a; }
.likes label:nth-of-type(3n) { --c: #b0400a; }
.likes label:has(:checked) {
  background: var(--c);
  color: #fff;
}
.likes label:has(:focus-visible) {
  outline: 3px solid #1d2130;
  outline-offset: 2px;
}
.likes input {
  margin: 0;
  outline: 0;
  appearance: none;
  color: inherit;
  font: inherit;
}
.likes input::before { content: '+'; }
.likes input:checked::before { content: '✓'; }
.likes button {
  padding: 0 28px;
  border: 0;
  border-radius: 99px;
  background: #1d2130;
  color: #fff;
  font: 700 16px/48px system-ui;
}`,
    see: ['input-checkbox', 'vs-checkbox-radio', 'fieldset', 'why-checkbox-on', 'css:appearance', 'css:make-chip', 'js:make-select-all'],
    kw: '다중 선택 복수 선택 관심사 고르기 태그 선택 취향 칩 체크박스 버튼 모양 multi select',
  },
  {
    id: 'make-language-picker', name: '언어 고르기', ko: '저마다 제 글자로', cat: 'mform', lv: 2, kind: 'make', since: 2023,
    easy: '사이트를 어느 말로 볼지 고르는 폼이에요. 언어마다 그 말의 글자로 적어서, 한국어를 몰라도 제 말을 찾아요.',
    pro: '이름마다 lang 을 적으면 화면 낭독기가 그 말의 목소리로 읽어요. 글꼴도 그 말에 맞는 것으로 그려요. 오른쪽에서 왼쪽으로 쓰는 아랍어에는 dir="rtl" 을 더해서 동그라미까지 오른쪽에 와요. 보내는 값은 ko, en 같은 언어 꼬리표예요. 서버는 이 값을 쿠키에 적어 두고 다음부터 그 말로 보여 줘요. 제목과 단추에는 영어를 곁들여서 무엇을 하는 곳인지 알게 해요.',
    tips: ['깃발로 언어를 나타내지 않아요. 깃발은 나라의 것이라, 여러 나라가 함께 쓰는 말은 나타낼 수 없어요.', '브라우저의 언어만 보고 멋대로 바꾸지 않아요. 한 번 권하고, 고른 것은 기억해 둬요.'],
    code: `<form class="speak" action="#" method="post">
  <fieldset>
    <legend>언어 고르기 <span lang="en">Language</span></legend>
    <label lang="ko">
      <input type="radio" name="lang" value="ko" checked> 한국어
    </label>
    <label lang="en">
      <input type="radio" name="lang" value="en"> English
    </label>
    <label lang="ja">
      <input type="radio" name="lang" value="ja"> 日本語
    </label>
    <label lang="es">
      <input type="radio" name="lang" value="es"> Español
    </label>
    <label lang="th">
      <input type="radio" name="lang" value="th"> ภาษาไทย
    </label>
    <label lang="ar" dir="rtl">
      <input type="radio" name="lang" value="ar"> العربية
    </label>
  </fieldset>
  <button>바꾸기 <span lang="en">Change</span></button>
</form>`,
    css: `.speak {
  box-sizing: border-box;
  width: min(320px, 100%);
  padding: 18px 20px 20px;
  border-radius: 20px;
  background:
    radial-gradient(circle at 100% 0, #1b7f8c 90px, #0e6572 91px 130px, #0000 0)
    #0a4a55;
  color: #fff;
  font-size: 17px;
}
.speak fieldset {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  min-width: 0;
  margin: 0 0 14px;
  padding: 0;
  border: 0;
}
.speak legend {
  margin-bottom: 12px;
  font-size: 20px;
  font-weight: 800;
}
.speak legend span {
  display: block;
  font-size: 15px;
  font-weight: 400;
}
.speak label {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 46px;
  padding: 0 12px;
  border-radius: 10px;
  background: #fff;
  color: #0a4a55;
}
.speak label:has(:checked) {
  background: #ffd65a;
  font-weight: 700;
}
.speak input {
  width: 20px;
  height: 20px;
  margin: 0;
  accent-color: #0a4a55;
}
.speak button {
  width: 100%;
  border: 2px solid #fff;
  border-radius: 10px;
  background: none;
  color: #fff;
  font: 700 16px/44px system-ui;
}`,
    see: ['attr-lang', 'idea-language-tag', 'attr-dir', 'input-radio', 'idea-i18n', 'make-language-switch'],
    kw: '언어 선택 다국어 사이트 한국어 영어 바꾸기 번역 설정 글로벌 외국어 language selector',
  },
  {
    id: 'make-poll', name: '투표', ko: '골라야 보이는 결과', cat: 'mform', lv: 3, kind: 'make', since: 2023,
    easy: '여럿 가운데 하나를 고르는 투표예요. 지금까지의 결과는 하나를 고른 다음에 막대로 나와요. 먼저 보이면 많은 쪽으로 마음이 기울어요.',
    pro: '막대는 전체에서 얼마인지 보여 주는 meter 예요. 하나도 안 골랐을 때는 .poll:not(:has(:checked)) 규칙이 막대와 수를 감춰요. visibility: hidden 이라 자리는 남아서 골라도 칸이 밀리지 않고, 감춘 동안에는 화면 낭독기도 읽지 않아요. 수를 글로도 적었으니 막대에는 aria-hidden 을 달아요. 결과는 페이지에 이미 들어 있어요. 정말 비밀이어야 하면 고른 뒤에 서버가 보내요.',
    tips: ['한 사람이 한 번만 고르게 하는 일은 서버가 해요. 쿠키만 보면 지우고 또 할 수 있어요.', '비율만 두지 말고 몇 사람이 골랐는지도 적어요. 두 사람이 고른 50% 는 한 표예요.'],
    code: `<form class="poll" action="#" method="post">
  <fieldset>
    <legend>겨울 바다, 어디가 좋아요?</legend>
    <label>
      <input type="radio" name="city" value="gangneung" required>
      강릉 <b>52%</b>
    </label>
    <meter value="52" max="100" aria-hidden="true"></meter>
    <label>
      <input type="radio" name="city" value="jeju">
      제주 <b>31%</b>
    </label>
    <meter value="31" max="100" aria-hidden="true"></meter>
    <label>
      <input type="radio" name="city" value="busan">
      부산 <b>17%</b>
    </label>
    <meter value="17" max="100" aria-hidden="true"></meter>
  </fieldset>
  <button>투표하기</button>
  <p>146명이 골랐어요. 12월 31일까지예요.</p>
</form>`,
    view: `<form class="poll">
  <fieldset>
    <legend>겨울 바다, 어디가 좋아요?</legend>
    <label>
      <input type="radio" name="city" checked>
      강릉 <b>52%</b>
    </label>
    <meter value="52" max="100"></meter>
    <label>
      <input type="radio" name="city">
      제주 <b>31%</b>
    </label>
    <meter value="31" max="100"></meter>
    <label>
      <input type="radio" name="city">
      부산 <b>17%</b>
    </label>
    <meter value="17" max="100"></meter>
  </fieldset>
  <button>투표하기</button>
  <p>146명이 골랐어요. 12월 31일까지예요.</p>
</form>`,
    css: `.poll {
  width: min(310px, 100%);
  font-size: 17px;
}
.poll fieldset {
  min-width: 0;
  margin: 0 0 14px;
  padding: 0;
  border: 0;
}
.poll legend {
  font-size: 20px;
  font-weight: 800;
}
.poll label {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 4px 10px;
  margin-top: 12px;
}
.poll input {
  width: 22px;
  height: 22px;
  margin: 0;
  accent-color: #c2410c;
}
.poll meter {
  display: block;
  width: 100%;
  margin-top: 4px;
  height: 14px;
  border-radius: 7px;
  overflow: hidden;
  appearance: none;
  background: #ffe1cf;
}
.poll ::-webkit-meter-bar {
  height: 14px;
  border: 0;
  border-radius: 7px;
  background: #ffe1cf;
}
.poll ::-webkit-meter-optimum-value { background: #e8590c; }
.poll ::-moz-meter-bar { background: #e8590c; }
.poll:not(:has(:checked)) :is(b, meter) { visibility: hidden; }
.poll button {
  padding: 0 30px;
  border: 0;
  border-radius: 99px;
  background: #b93d08;
  color: #fff;
  font: 700 16px/46px system-ui;
}
.poll p {
  margin: 8px 0 0;
  font-size: 14px;
}`,
    see: ['meter', 'input-radio', 'make-survey', 'css:has', 'css:visibility', 'css:meter-value', 'js:make-poll'],
    kw: '투표 만들기 찬반 투표 결과 막대 퍼센트 그래프 인기 투표 득표율 설문 poll vote',
  },
  {
    id: 'make-upload-list', name: '서류 올리기', ko: '낸 것과 남은 것', cat: 'mform', lv: 2, kind: 'make',
    easy: '서류를 여러 가지 내야 할 때 쓰는 목록이에요. 낸 것에는 표시와 파일 이름이 남고, 아직 안 낸 것에만 파일 칸이 있어요.',
    pro: '파일 칸 하나에 multiple 로 다 받으면 무엇이 빠졌는지 알 수 없어요. 서류마다 줄과 이름을 따로 두면 빠진 것이 바로 보여요. 낸 서류는 서버가 이미 받아 둔 것이라 파일 칸이 없고, 이름과 크기만 글로 적어요. 지우기에는 formnovalidate 를 적어서 남은 칸이 비어 있어도 눌려요. ‘지우기’ 만 여럿이면 귀로는 구별이 안 되니 aria-label 에 서류 이름을 넣어요.',
    tips: ['한 가지씩 받아서 바로 남겨 둬요. 다 모아 한 번에 보내면 하나만 틀려도 처음부터 다시예요.', 'accept 에는 확장자와 종류를 섞어 적을 수 있어요. 고르는 창만 거르니, 정말 PDF 인지는 서버가 열어 봐요.'],
    code: `<form class="papers" action="#" method="post" enctype="multipart/form-data">
  <h2>여행 서류 3가지 중 2가지 냈어요</h2>
  <ul>
    <li class="done">
      여권 사본 <small>passport.pdf, 1.2MB</small>
      <button name="remove" value="passport" aria-label="여권 사본 지우기"
        formnovalidate>지우기</button>
    </li>
    <li class="done">
      배표 <small>ticket.jpg, 640KB</small>
      <button name="remove" value="ticket" aria-label="배표 지우기"
        formnovalidate>지우기</button>
    </li>
    <li>
      <label for="insurance">여행자 보험 증서</label>
      <small id="kinds">PDF 나 사진, 10MB 까지</small>
      <input type="file" id="insurance" name="insurance"
        accept=".pdf,image/*" aria-describedby="kinds" required>
    </li>
  </ul>
  <button>올리기</button>
</form>`,
    css: `.papers {
  width: min(320px, 100%);
  font-size: 16px;
}
.papers h2 { font-size: 18px; }
.papers ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
.papers li {
  position: relative;
  margin-bottom: 8px;
  padding: 8px 12px 8px 48px;
  border: 2px dashed #2b62c9;
  border-radius: 12px;
  font-weight: 700;
}
.papers .done {
  border: 2px solid #cfe8d6;
  background: #eaf6ee;
}
.papers li::before {
  content: '+';
  content: '+' / '';
  position: absolute;
  top: 14px;
  left: 12px;
  width: 24px;
  border-radius: 50%;
  background: #2b62c9;
  color: #fff;
  font: 800 15px/24px system-ui;
  text-align: center;
}
.papers .done::before {
  content: '✓';
  content: '✓' / '낸 것';
  background: #1f7a45;
}
.papers small {
  display: block;
  font-weight: 400;
}
.papers ::file-selector-button { min-height: 40px; }
.papers button {
  border: 0;
  border-radius: 8px;
  background: #2b62c9;
  color: #fff;
  font: 700 15px/44px system-ui;
}
.papers .done button {
  position: absolute;
  inset: 4px 4px auto auto;
  padding: 0 12px;
  background: none;
  color: #a3202f;
}
.papers > button { width: 100%; }`,
    see: ['input-file', 'attr-accept', 'attr-formnovalidate', 'attr-enctype', 'make-photo-upload', 'js:make-file-drop', 'js:make-file-size'],
    kw: '파일 업로드 목록 첨부 파일 여러 개 서류 제출 증빙 첨부 삭제 업로드 현황 필수 서류',
  },
  {
    id: 'make-lost-found', name: '분실물 찾기', ko: '찾아요 전단지 폼', cat: 'mform', lv: 2, kind: 'make',
    easy: '잃어버린 물건을 알리는 폼이에요. 무엇을, 어디서, 언제 잃었는지만 물어서 벽에 붙이는 전단 한 장처럼 짧아요.',
    pro: '‘잃어버린 곳’ 에는 datalist 를 이었어요. 자주 나오는 곳은 목록에서 고르고, 없는 곳은 그냥 적어요. 목록 밖의 값도 보내지니, 정해진 곳만 받아야 하면 select 로 바꿔요. 날짜의 max 에 오늘을 적어 두면 아직 오지 않은 날은 안내가 뜨고 보내지지 않아요. 아래의 뜯는 쪽지는 폼의 배경으로 그린 꾸밈이라 화면 낭독기가 읽지 않아요.',
    tips: ['전화번호를 게시판에 그대로 내걸지 않아요. 찾은 사람이 누르면 사이트가 가운데에서 이어 줘요.', '진짜 주인을 가릴 수 있게, 남들이 모를 생김새 하나는 글에 적지 말고 따로 받아 둬요.'],
    code: `<form class="lost" action="#" method="post">
  <h2>찾아요</h2>
  <label>
    잃어버린 것
    <input name="thing" placeholder="예: 파란 접는 우산" required>
  </label>
  <label>
    잃어버린 곳
    <input name="place" list="places" placeholder="예: 부산역" required>
  </label>
  <datalist id="places">
    <option>버스</option>
    <option>지하철</option>
    <option>공항</option>
    <option>숙소</option>
  </datalist>
  <label>
    잃어버린 날
    <input type="date" name="when" max="2026-12-24" required>
  </label>
  <button>전단 붙이기</button>
</form>`,
    css: `.lost {
  --strip: 70px;
  box-sizing: border-box;
  width: min(300px, 100%);
  padding: 14px 20px calc(var(--strip) + 16px);
  background:
    repeating-linear-gradient(
      90deg,
      #0000 0 20px, #7d766a 0 23px, #0000 0 34px, #7d766a 0 37px, #0000 0 60px
    )
    0 calc(100% - 10px) / 100% 48px no-repeat,
    repeating-linear-gradient(90deg, #f1e9d8 0 58px, #0000 0 60px)
    0 100% / 100% var(--strip) no-repeat,
    linear-gradient(#f1e9d8 0 0) 0 0 / 100% calc(100% - var(--strip)) no-repeat;
  font-size: 16px;
}
.lost h2 {
  margin: 0;
  color: #b81d1d;
  font: 900 44px/1.2 system-ui;
  letter-spacing: 10px;
  text-align: center;
}
.lost label {
  display: block;
  margin-top: 10px;
  font-weight: 700;
}
.lost input {
  display: block;
  box-sizing: border-box;
  width: 100%;
  min-height: 42px;
  padding: 0 4px;
  border: 0;
  border-bottom: 2px solid #1d2130;
  background: none;
  font: 16px system-ui;
}
.lost ::placeholder { color: #6a6458; }
.lost button {
  width: 100%;
  margin-top: 16px;
  border: 0;
  background: #b81d1d;
  color: #fff;
  font: 700 16px/48px system-ui;
}`,
    see: ['datalist', 'attr-list', 'vs-datalist-select', 'input-date', 'attr-min-max', 'make-report-form', 'css:fn-repeating-gradient'],
    kw: '분실물 신고 잃어버린 물건 유실물 센터 습득물 찾습니다 전단지 만들기 lost and found',
  },
  {
    id: 'make-group-signup', name: '단체 신청서', ko: '여러 사람 한 번에', cat: 'mform', lv: 3, kind: 'make',
    easy: '대표 한 사람이 여럿의 이름을 한 번에 적어 신청하는 폼이에요. 한 줄에 한 사람씩 적고, 남는 줄은 비워 둬요.',
    pro: '이름 칸은 모두 name="member" 라서 같은 이름의 값 여럿이 차례로 가요. 빈 줄은 빈 글로 가니 서버가 걸러요. 첫 줄은 적는 사람이라 autocomplete="name" 이고, 나머지는 off 예요. 남의 이름을 적는 줄에 내 이름이 채워지면 안 되니까요. ‘줄 더하기’ 도 보내기 단추예요. formnovalidate 라서 덜 적어도 보내지고, 서버가 적던 것을 담은 채 줄만 늘려서 다시 보여 줘요.',
    tips: ['Enter 를 누르면 폼의 첫 보내기 단추가 눌려요. 그래서 ‘신청하기’ 를 ‘줄 더하기’ 보다 앞에 뒀어요.', '사람마다 전화번호와 생일까지 묻지 않아요. 연락은 대표 한 사람이면 돼요.', '몇십 명이 넘으면 줄을 늘리지 말고 저마다 적는 링크를 보내요. 이름을 옮겨 적다 틀리는 일도 없어요.'],
    code: `<form class="group" action="#" method="post">
  <h2>겨울 캠프 신청서</h2>
  <fieldset>
    <legend>함께 가는 사람 이름</legend>
    <label>대표 <input name="member" autocomplete="name" required></label>
    <label>둘째 <input name="member" autocomplete="off"></label>
    <label>셋째 <input name="member" autocomplete="off"></label>
    <label>넷째 <input name="member" autocomplete="off"></label>
  </fieldset>
  <label class="phone">
    대표 전화번호
    <input type="tel" name="phone" autocomplete="tel"
      placeholder="010-1234-5678" required>
  </label>
  <button>신청하기</button>
  <button name="add" value="1" formnovalidate>줄 더하기</button>
</form>`,
    view: `<form class="group">
  <h2>겨울 캠프 신청서</h2>
  <fieldset>
    <legend>함께 가는 사람 이름</legend>
    <label>대표 <input name="member" value="가람"></label>
    <label>둘째 <input name="member" value="나래"></label>
    <label>셋째 <input name="member" value="하늘"></label>
    <label>넷째 <input name="member"></label>
  </fieldset>
  <label class="phone">
    대표 전화번호
    <input type="tel" name="phone" placeholder="010-1234-5678">
  </label>
  <button>신청하기</button>
  <button name="add">줄 더하기</button>
</form>`,
    css: `.group {
  box-sizing: border-box;
  width: min(310px, 100%);
  padding: 14px 20px 20px;
  border: 1px solid #b9c6dd;
  border-top: 12px solid #1d4fa8;
  background: #fff;
  font-size: 16px;
}
.group h2 {
  margin: 0 0 6px;
  font-size: 21px;
}
.group fieldset {
  min-width: 0;
  margin: 0 0 14px;
  padding: 0;
  border: 0;
}
.group legend { font-weight: 700; }
.group fieldset label {
  display: flex;
  align-items: center;
  gap: 14px;
  border-bottom: 1px solid #9db8e3;
  color: #1d4fa8;
  font-weight: 700;
}
.group fieldset label:first-of-type { border-top: 1px solid #9db8e3; }
.group fieldset input {
  flex: 1;
  min-width: 0;
  padding: 0 14px;
  border: 0;
  border-left: 4px double #d4483b;
  background: none;
  font: 17px/42px system-ui;
}
.group .phone { font-weight: 700; }
.group .phone input {
  display: block;
  box-sizing: border-box;
  width: 100%;
  margin: 4px 0 14px;
  padding: 0 14px;
  border: 1px solid #5b77ab;
  font: 16px/42px system-ui;
}
.group button {
  padding: 0 24px;
  border: 2px solid #1d4fa8;
  background: #1d4fa8;
  color: #fff;
  font: 700 16px/42px system-ui;
}
.group [name='add'] {
  background: none;
  color: #1d4fa8;
}`,
    see: ['attr-name', 'auto-name', 'auto-off', 'attr-formnovalidate', 'fieldset', 'make-rsvp', 'js:form-data'],
    kw: '단체 신청 폼 참가자 명단 여러 명 등록 팀 신청 인원 추가 줄 추가 입력칸 늘리기 group',
  },
  {
    id: 'make-comment-form', name: '댓글 쓰기', ko: '쓰는 대로 커지는 칸', cat: 'mform', lv: 2, kind: 'make',
    easy: '글 아래에 한마디를 남기는 폼이에요. 처음에는 낮은 칸이고, 적는 만큼 아래로 늘어나서 긴 글도 한눈에 보여요.',
    pro: '칸이 늘어나는 것은 CSS 의 field-sizing: content 덕분이에요. 끝없이 커지지 않게 max-height 를 함께 적어요. 이 속성을 모르는 옛 브라우저에서는 rows 만큼의 칸에 굴리는 막대가 생길 뿐이에요. maxlength 는 줄바꿈 하나를 한 글자로 치는데, 보낼 때는 줄바꿈이 두 글자로 바뀌어 가요. 서버가 500자를 딱 맞게 재면 줄을 많이 바꾼 글이 까닭 없이 거절돼요.',
    tips: ['로그인해야 쓸 수 있으면 칸을 보여 주기 전에 알려요. 다 적은 뒤에 로그인 화면이 뜨면 글이 사라져요.', '확인한 뒤에 보이는 댓글이면 보내자마자 그렇다고 알려 줘요. 안 보이면 같은 글을 또 올려요.'],
    code: `<form class="write" action="#" method="post">
  <label for="comment">봄, 한마디 남겨요</label>
  <textarea id="comment" name="comment" rows="2" maxlength="500"
    placeholder="다녀온 이야기를 들려주세요"
    aria-describedby="note" required></textarea>
  <p id="note">500자까지예요. 전화번호는 적지 않아요.</p>
  <label class="lock">
    <input type="checkbox" name="secret"> 글쓴이만 보기
  </label>
  <button>남기기</button>
</form>`,
    view: `<form class="write">
  <label for="comment">봄, 한마디 남겨요</label>
  <textarea id="comment" name="comment" rows="2">강릉은 눈이 무릎까지 왔어요. 장화를 꼭 챙기세요!</textarea>
  <p id="note">500자까지예요. 전화번호는 적지 않아요.</p>
  <label class="lock"><input type="checkbox" name="secret"> 글쓴이만 보기</label>
  <button>남기기</button>
</form>`,
    css: `.write {
  display: grid;
  grid-template-columns: 48px 1fr auto;
  gap: 4px 12px;
  align-items: center;
  box-sizing: border-box;
  width: min(330px, 100%);
  font-size: 16px;
}
.write::before {
  content: '봄';
  content: '봄' / '';
  grid-area: 2 / 1;
  align-self: start;
  border-radius: 50%;
  background: #6d3fb4;
  color: #fff;
  font: 700 20px/48px system-ui;
  text-align: center;
}
.write > :not(.lock, button) { grid-column: 2 / -1; }
.write > label:first-of-type { font-weight: 700; }
.write textarea {
  box-sizing: border-box;
  width: 100%;
  max-height: 220px;
  padding: 11px 14px;
  border: 1px solid #6d3fb4;
  border-radius: 4px 20px 20px;
  background: #f3ecfd;
  font: 16px/1.5 system-ui;
  field-sizing: content;
  resize: none;
}
.write ::placeholder { color: #5d5470; }
.write p {
  margin: 0;
  font-size: 14px;
}
.write .lock {
  grid-column: 2;
  line-height: 44px;
}
.write [type='checkbox'] {
  width: 20px;
  height: 20px;
  margin: 0 4px 0 0;
  accent-color: #6d3fb4;
  vertical-align: middle;
}
.write button {
  padding: 0 22px;
  border: 0;
  border-radius: 99px;
  background: #6d3fb4;
  color: #fff;
  font: 700 16px/44px system-ui;
}`,
    see: ['textarea', 'attr-maxlength', 'css:field-sizing', 'make-comments', 'js:make-comments', 'js:make-char-counter', 'js:make-autosave', 'make-guestbook'],
    kw: '댓글 입력창 댓글 폼 비밀 댓글 답글 쓰기 자동으로 늘어나는 textarea 높이 comment form',
  },
  {
    id: 'make-reaction', name: '표정으로 답하기', ko: '말 대신 누르는 단추', cat: 'mform', lv: 2, kind: 'make',
    easy: '글에 달린 표정을 하나 눌러 답하는 단추들이에요. 몇 사람이 눌렀는지 곁에 보이고, 내가 누른 것은 색이 달라요.',
    pro: '단추마다 value 가 달라서 누르면 바로 mood=love 가 보내져요. 내가 누른 단추에는 서버가 aria-pressed="true" 를 적어 돌려줘요. 화면 낭독기는 ‘눌림’ 이라 읽고, CSS 도 그 속성을 보고 칠해요. 그림 글자만 두면 낭독기가 ‘빨간 하트’ 처럼 그림의 이름을 읽어요. 그래서 aria-label 에 뜻과 수를 적었어요. 같은 것을 또 누르면 거두고, 다른 것을 누르면 바꾸는 일은 서버가 맡아요.',
    tips: ['슬픈 소식도 올라오는 곳이면 웃는 얼굴만 두지 않아요. 위로하는 표정을 하나 넣어요.', '그림 글자는 기기마다 다르게 생겼어요. 꼭 같아 보여야 하면 svg 로 그려 넣어요.'],
    code: `<article class="talk">
  <p>강릉은 지금 눈이 와요. 장화 신고 나갔는데 벌써 발목까지 쌓였어요.</p>
  <form action="#" method="post">
    <button name="mood" value="like" aria-pressed="false"
      aria-label="좋아요 12">👍 12</button>
    <button name="mood" value="love" aria-pressed="true"
      aria-label="사랑해요 8">❤️ 8</button>
    <button name="mood" value="wow" aria-pressed="false"
      aria-label="놀랐어요 5">😮 5</button>
    <button name="mood" value="sad" aria-pressed="false"
      aria-label="걱정돼요 2">😢 2</button>
  </form>
</article>`,
    css: `.talk {
  width: min(310px, 100%);
  font-size: 17px;
}
.talk p {
  margin: 0;
  padding: 16px 18px 34px;
  border-radius: 22px 22px 22px 4px;
  background: #dfe7f2;
}
.talk form {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: -22px 8px 0 14px;
}
.talk button {
  padding: 0 10px;
  border: 2px solid #b8c3d4;
  border-radius: 99px;
  background: #fff;
  color: #1d2130;
  font: 700 16px/40px system-ui;
}
.talk button:hover { background: #fff4cf; }
.talk [aria-pressed='true'] {
  border-color: #c2255c;
  background: #ffe3ec;
  color: #9c1546;
}
.talk button:focus-visible {
  outline: 3px solid #1d2130;
  outline-offset: 2px;
}`,
    see: ['aria-pressed', 'aria-label', 'char-emoji', 'button', 'make-feedback', 'css:make-btn-like', 'js:make-like'],
    kw: '이모지 반응 공감 단추 좋아요 하트 리액션 달기 슬랙 반응 감정 표현 emoji reaction',
  },
  {
    id: 'make-coupon-form', name: '할인 번호 쓰기', ko: '넣으면 줄어드는 값', cat: 'mform', lv: 2, kind: 'make',
    easy: '쿠폰에 적힌 번호를 넣어 값을 깎는 폼이에요. 무엇이 얼마나 깎였고 얼마를 내면 되는지 바로 아래에 보여 줘요.',
    pro: 'CSS 의 text-transform: uppercase 는 보이는 글자만 대문자로 바꿔요. winter10 이라고 적으면 보내지는 값도 winter10 이에요. 그래서 pattern 은 소문자도 받고, 대문자로 고치는 일은 서버가 해요. spellcheck="false" 를 적어야 뜻 없는 번호에 빨간 밑줄이 안 그어져요. ‘빼기’ 에는 formnovalidate 를 적어서 번호 칸이 비어 있어도 눌려요. 깎인 값은 서버가 셈해서 다시 보낸 것이에요.',
    tips: ['번호가 틀리면 까닭까지 알려요. 날짜가 지난 것인지, 산 값이 모자란 것인지에 따라 할 일이 달라요.', '번호를 자꾸 바꿔 넣어 보는 기계를 서버에서 막아요. 짧은 번호는 금방 맞혀요.'],
    code: `<form class="deal" action="#" method="post">
  <label for="coupon">할인 번호</label>
  <div class="code">
    <input id="coupon" name="coupon" pattern="[A-Za-z0-9]{6,12}"
      title="영문과 숫자 여섯 자에서 열두 자" placeholder="WINTER10"
      autocomplete="off" autocapitalize="characters" spellcheck="false"
      required>
    <button>쓰기</button>
  </div>
  <dl>
    <div>
      <dt>숙소 하룻밤</dt>
      <dd>68,000원</dd>
    </div>
    <div class="off">
      <dt>첫 여행 할인</dt>
      <dd>
        −6,800원
        <button name="remove" value="FIRST10" formnovalidate>빼기</button>
      </dd>
    </div>
    <div class="sum">
      <dt>낼 돈</dt>
      <dd>61,200원</dd>
    </div>
  </dl>
</form>`,
    css: `.deal {
  width: min(310px, 100%);
  font-size: 16px;
}
.deal label { font-weight: 700; }
.deal .code {
  display: flex;
  margin: 6px 0 14px;
  border: 3px dashed #a3124f;
  border-radius: 14px;
  background: #fff0f6;
}
.deal .code:has(input:focus-visible) { outline: 3px solid #1d2130; }
.deal input {
  flex: 1;
  min-width: 0;
  padding: 0 16px;
  border: 0;
  outline: 0;
  background: none;
  font: 700 20px/52px ui-monospace, monospace;
  letter-spacing: 3px;
  text-transform: uppercase;
}
.deal ::placeholder { color: #8a5c70; }
.deal button {
  border: 0;
  background: #a3124f;
  color: #fff;
  font: 700 16px/40px system-ui;
}
.deal .code button {
  padding: 0 20px;
  border-radius: 0 10px 10px 0;
}
.deal dl { margin: 0; }
.deal dl div {
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 40px;
}
.deal dd { margin: 0; }
.deal .off { color: #a3124f; }
.deal .off button {
  margin-right: -8px;
  padding: 0 8px;
  background: none;
  color: inherit;
  text-decoration: underline;
}
.deal .sum {
  border-top: 2px solid #1d2130;
  font: 800 22px/52px system-ui;
}`,
    see: ['attr-pattern', 'attr-autocapitalize', 'attr-spellcheck', 'attr-formnovalidate', 'make-coupon', 'css:text-transform', 'js:make-discount'],
    kw: '쿠폰 입력창 프로모션 코드 할인 코드 넣기 할인 적용 결제 금액 등록 promo code',
  },
  {
    id: 'make-refund-form', name: '환불 신청', ko: '돌려받을 돈부터', cat: 'mform', lv: 2, kind: 'make',
    easy: '산 표를 무르고 돈을 돌려받는 폼이에요. 가장 궁금한 돌려받을 돈을 맨 위에 크게 적고, 어떻게 나온 값인지도 곁에 적어요.',
    pro: '취소 값은 떠나는 날이 가까울수록 커지기도 해요. 화면을 띄워 놓고 자정을 넘길 수도 있어요. 그래서 서버는 단추가 눌린 때로 다시 셈하고, 값이 달라졌으면 새 금액으로 한 번 더 물어요. 카드로 낸 돈은 그 카드로 돌려주면 계좌 번호를 묻지 않아도 돼요. 까닭의 첫 option 은 value 가 비어서, 안 고르고 누르면 브라우저가 고르라고 알려 줘요.',
    tips: ['보낸 뒤에는 접수 번호와 돈이 들어오는 날을 메일로도 보내요. 소식이 없으면 같은 신청을 또 넣어요.', '까닭에 따라 돌려줄 돈이 달라지지 않으면 ‘(선택)’ 으로 바꿔요.'],
    code: `<form class="refund" action="#" method="post">
  <h2>부산 가는 표 환불</h2>
  <p>
    <strong>61,200원</strong>
    표 값 68,000원에서 취소 값 6,800원을 뺐어요.
  </p>
  <label>
    왜 무르나요?
    <select name="why" required>
      <option value="">고르기</option>
      <option value="weather">날씨가 나빠서</option>
      <option value="plan">일정이 바뀌어서</option>
      <option value="etc">그 밖의 까닭</option>
    </select>
  </label>
  <fieldset>
    <legend>어디로 돌려받을까요?</legend>
    <label>
      <input type="radio" name="to" value="card" required>
      낸 카드로 <small>3일에서 5일 뒤</small>
    </label>
    <label>
      <input type="radio" name="to" value="point">
      여행 포인트로 <small>바로</small>
    </label>
  </fieldset>
  <button>환불 신청하기</button>
</form>`,
    css: `.refund {
  box-sizing: border-box;
  width: min(310px, 100%);
  padding: 16px 20px 20px;
  border-radius: 4px 40px 4px 4px;
  background: #e2f0ea;
  font-size: 16px;
}
.refund h2 {
  margin: 0;
  font-size: 18px;
}
.refund p {
  margin: 0 0 14px;
  font-size: 14px;
}
.refund strong {
  display: block;
  color: #0c5f4c;
  font: 900 44px/1.3 system-ui;
  letter-spacing: -1px;
}
.refund strong::before {
  content: '↩';
  content: '↩' / '';
  margin-right: 8px;
}
.refund :is(label, legend) { font-weight: 700; }
.refund select {
  display: block;
  width: 100%;
  height: 44px;
  margin: 4px 0 12px;
  padding: 0 10px;
  border: 2px solid #0c5f4c;
  background: #fff;
  font: 16px system-ui;
}
.refund fieldset {
  min-width: 0;
  margin: 0 0 12px;
  padding: 0;
  border: 0;
}
.refund fieldset label {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  border-bottom: 1px solid #7fb5a3;
}
.refund small { margin-left: auto; }
.refund button {
  width: 100%;
  border: 0;
  border-radius: 4px;
  background: #0c5f4c;
  color: #fff;
  font: 700 16px/48px system-ui;
}`,
    see: ['select', 'input-radio', 'fieldset', 'strong', 'why-select-first', 'make-order-form', 'make-receipt'],
    kw: '환불 폼 취소 신청 반품 신청 예약 취소 수수료 취소 사유 돈 돌려받기 refund',
  },
  {
    id: 'make-seat-form', name: '좌석표 폼', ko: '열차 한 칸에서 고르기', cat: 'mform', lv: 3, kind: 'make', since: 2023,
    easy: '열차 한 칸의 자리를 그대로 늘어놓고 하나를 고르는 폼이에요. 창가와 통로가 눈에 보이고, 이미 찬 자리는 눌리지 않아요.',
    pro: '한 사람 자리라 radio 예요. 새로 고르면 먼저 고른 것은 저절로 풀리고, 화살표 키로도 옮겨 다녀요. 찬 자리는 disabled 라서 눌리지 않고 화살표도 건너뛰어요. 통로는 빈 칸을 끼우지 않고, C 자리를 grid-column: 4 로 한 칸 건너 놓아 만들었어요. 라디오는 지우지 않고 투명하게 자리 위에 덮어 둬서 초점 테두리도 자리 둘레에 보여요.',
    tips: ['고르는 사이에 남이 먼저 살 수 있어요. 서버가 보낸 때에 다시 보고, 늦었으면 가까운 빈자리를 권해요.', '여럿이 앉을 자리면 체크 상자로 바꿔요. 몇 자리까지인지는 HTML 로 막지 못해서 JS 나 서버가 세요.'],
    code: `<form class="seats" action="#" method="post">
  <fieldset>
    <legend>3호차, 어디에 앉을까요?</legend>
    <div class="car">
      <label><input type="radio" name="seat" value="1A" required> 1A</label>
      <label><input type="radio" name="seat" value="1B" disabled> 1B</label>
      <label><input type="radio" name="seat" value="1C"> 1C</label>
      <label><input type="radio" name="seat" value="1D"> 1D</label>
      <label><input type="radio" name="seat" value="2A"> 2A</label>
      <label><input type="radio" name="seat" value="2B"> 2B</label>
      <label><input type="radio" name="seat" value="2C" disabled> 2C</label>
      <label><input type="radio" name="seat" value="2D" disabled> 2D</label>
      <label><input type="radio" name="seat" value="3A" disabled> 3A</label>
      <label><input type="radio" name="seat" value="3B"> 3B</label>
      <label><input type="radio" name="seat" value="3C"> 3C</label>
      <label><input type="radio" name="seat" value="3D"> 3D</label>
    </div>
  </fieldset>
  <p>A 와 D 는 창가예요. ✕ 는 이미 찬 자리예요.</p>
  <button>이 자리로 할게요</button>
</form>`,
    view: `<form class="seats">
  <fieldset>
    <legend>3호차, 어디에 앉을까요?</legend>
    <div class="car">
      <label><input type="radio" name="seat"> 1A</label>
      <label><input type="radio" name="seat" disabled> 1B</label>
      <label><input type="radio" name="seat"> 1C</label>
      <label><input type="radio" name="seat" checked> 1D</label>
      <label><input type="radio" name="seat"> 2A</label>
      <label><input type="radio" name="seat"> 2B</label>
      <label><input type="radio" name="seat" disabled> 2C</label>
      <label><input type="radio" name="seat" disabled> 2D</label>
      <label><input type="radio" name="seat" disabled> 3A</label>
      <label><input type="radio" name="seat"> 3B</label>
      <label><input type="radio" name="seat"> 3C</label>
      <label><input type="radio" name="seat"> 3D</label>
    </div>
  </fieldset>
  <p>A 와 D 는 창가예요. ✕ 는 이미 찬 자리예요.</p>
  <button>이 자리로 할게요</button>
</form>`,
    css: `.seats {
  width: min(310px, 100%);
  font-size: 15px;
  text-align: center;
}
.seats fieldset {
  margin: 0;
  padding: 0;
  border: 0;
}
.seats legend {
  margin: 0 auto 10px;
  font: 800 19px system-ui;
}
.car {
  display: grid;
  grid-template-columns: 48px 48px 34px 48px 48px;
  justify-content: center;
  gap: 8px;
  padding: 14px 0;
  border: 0 dashed #2f86b5;
  border-inline-width: 12px;
  background: #e3e8ef;
}
.seats label {
  position: relative;
  border-radius: 14px 14px 6px 6px;
  background: #fff;
  box-shadow: inset 0 -8px #a9b8d8, 0 0 0 2px #4a5f8f;
  font-weight: 700;
  line-height: 44px;
}
.seats label:nth-of-type(4n + 3) { grid-column: 4; }
.seats input {
  position: absolute;
  inset: 0;
  margin: 0;
  border-radius: inherit;
  text-align: center;
  appearance: none;
}
.seats label:has(:checked) {
  background: #c2410c;
  color: #fff;
}
.seats label:has(:disabled) {
  background: #cdd3dd;
  color: #4b5262;
}
.seats :disabled::before { content: '✕'; }
.seats :disabled { font: 34px/44px system-ui; }
.seats button {
  padding: 0 28px;
  border: 0;
  border-radius: 99px;
  background: #c2410c;
  color: #fff;
  font: 700 16px/48px system-ui;
}`,
    see: ['input-radio', 'attr-disabled', 'fieldset', 'css:grid-column', 'css:has', 'css:make-theater-seats', 'js:make-seat-picker'],
    kw: '좌석 선택 자리 예약 기차 버스 비행기 좌석표 창가 통로 매진 자리 seat map',
  },
  {
    id: 'make-color-options', name: '색 · 크기 고르기', ko: '고르면 물드는 그림', cat: 'mform', lv: 3, kind: 'make', since: 2023,
    easy: '물건의 색과 크기를 고르는 폼이에요. 색 동그라미를 누르면 위의 우산이 그 색으로 바뀌고, 다 팔린 크기는 눌리지 않아요.',
    pro: '색을 고르면 CSS 의 :has() 가 폼의 --cloth 값을 바꾸고, 우산이 그 값으로 칠해져요. JS 는 없어요. 동그라미 곁에는 색의 이름을 꼭 적어요. 화면마다 색이 조금씩 다르고, 비슷한 색을 못 가리는 사람도 있어요. 다 팔린 크기는 빼지 않고 disabled 로 남겨요. 그래야 처음부터 없는 것인지 지금만 없는 것인지 알 수 있어요. 까닭도 글로 적어요.',
    tips: ['색마다 사진이 있으면 그림 대신 사진을 바꿔 끼워요. 장바구니에도 고른 색의 사진을 보여 줘요.', '다 고르기 전이라고 단추를 흐리게 잠그지 않아요. 누르면 브라우저가 빠진 것을 짚어 줘요.'],
    code: `<form class="item" action="#" method="post">
  <svg viewBox="0 0 120 92" width="170" height="130" aria-hidden="true">
    <path d="M60 8v66q0 10 8 10t8-10" fill="none" stroke="#5a4632"
      stroke-width="4" stroke-linecap="round"/>
    <path fill="var(--cloth)"
      d="M8 54a52 44 0 0 1 104 0q-13-9-26 0-13-9-26 0-13-9-26 0-13-9-26 0"/>
  </svg>
  <fieldset>
    <legend>색</legend>
    <label>
      <input type="radio" name="color" value="blue" required checked> 파랑
    </label>
    <label><input type="radio" name="color" value="yellow"> 노랑</label>
    <label><input type="radio" name="color" value="red"> 빨강</label>
  </fieldset>
  <fieldset>
    <legend>크기</legend>
    <label><input type="radio" name="size" value="s" required> 작게</label>
    <label><input type="radio" name="size" value="m"> 보통</label>
    <label>
      <input type="radio" name="size" value="l" disabled> 크게 (다 팔림)
    </label>
  </fieldset>
  <button>담기</button>
</form>`,
    css: `.item {
  --cloth: #2a5bd7;
  width: min(300px, 100%);
  font-size: 16px;
}
.item:has([value='yellow']:checked) { --cloth: #f5b700; }
.item:has([value='red']:checked) { --cloth: #d3302f; }
.item svg {
  display: block;
  margin: 0 auto;
}
.item fieldset {
  display: flex;
  gap: 4px 16px;
  margin: 0 0 8px;
  padding: 0;
  border: 0;
}
.item legend { font-weight: 700; }
.item label {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
}
.item input {
  width: 22px;
  height: 22px;
  margin: 0;
  accent-color: #1d2130;
}
.item [name='color'] {
  width: 36px;
  height: 36px;
  border: 4px solid #fff;
  border-radius: 50%;
  background: #2a5bd7;
  box-shadow: 0 0 0 1px #8a90a0;
  appearance: none;
}
.item [value='yellow'] { background: #f5b700; }
.item [value='red'] { background: #d3302f; }
.item [name='color']:checked { box-shadow: 0 0 0 3px #1d2130; }
.item [name='color']:focus-visible {
  outline: 3px solid #1d2130;
  outline-offset: 6px;
}
.item label:has(:disabled) { color: #5f6573; }
.item button {
  width: 100%;
  border: 0;
  border-radius: 10px;
  background: #1d2130;
  color: #fff;
  font: 700 16px/48px system-ui;
}`,
    see: ['input-radio', 'attr-disabled', 'css:has', 'css:idea-custom-property', 'make-radio-cards', 'make-quantity', 'css:make-product-card'],
    kw: '옵션 선택 색상 고르기 사이즈 선택 품절 상품 옵션 컬러칩 쇼핑몰 swatch 우산',
  },
  {
    id: 'make-notify-settings', name: '알림 설정', ko: '무엇을 어디로 받을지', cat: 'mform', lv: 3, kind: 'make', since: 2024,
    easy: '알림마다 휴대폰으로 받을지 메일로 받을지 켜고 끄는 표예요. 줄은 어떤 알림인지, 칸은 어디로 받는지 보여 줘요.',
    pro: '‘저장’ 을 눌러야 바뀌니 스위치가 아니라 체크 상자예요. 칸이 좁아 이름표를 둘 자리가 없어서 aria-label 에 ‘비 소식을 메일로’ 처럼 줄과 열을 이어 적었어요. ‘켬’ 과 ‘끔’ 은 CSS 로 그린 글이에요. 켜졌는지는 낭독기가 checked 를 보고 말하니, 빗금 뒤에 빈 글을 적어 두 번 읽지 않게 해요. 꺼진 상자는 아예 안 가요. 서버는 온 것만 켜고 나머지는 모두 꺼요.',
    tips: ['광고가 섞인 알림은 처음에 꺼 둬요. 스스로 켠 사람에게만 보내요.', '예약이 바뀌었다는 소식처럼 꼭 가야 하는 것은 disabled 로 두고 까닭을 적어요. 이 칸은 켜져 있어도 안 가니, 서버가 늘 켜 둬요.'],
    code: `<form class="alerts" action="#" method="post">
  <table>
    <caption>받을 알림</caption>
    <thead>
      <tr>
        <td></td>
        <th scope="col">휴대폰</th>
        <th scope="col">메일</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">비 소식</th>
        <td><input type="checkbox" name="phone" value="rain" checked
          aria-label="비 소식을 휴대폰으로"></td>
        <td><input type="checkbox" name="mail" value="rain"
          aria-label="비 소식을 메일로"></td>
      </tr>
      <tr>
        <th scope="row">예약이 바뀜</th>
        <td><input type="checkbox" name="phone" value="booking" checked
          aria-label="예약이 바뀌면 휴대폰으로"></td>
        <td><input type="checkbox" name="mail" value="booking" checked
          aria-label="예약이 바뀌면 메일로"></td>
      </tr>
      <tr>
        <th scope="row">할인 (광고)</th>
        <td><input type="checkbox" name="phone" value="sale"
          aria-label="할인 광고를 휴대폰으로"></td>
        <td><input type="checkbox" name="mail" value="sale"
          aria-label="할인 광고를 메일로"></td>
      </tr>
    </tbody>
  </table>
  <button>저장</button>
</form>`,
    css: `.alerts {
  box-sizing: border-box;
  width: min(320px, 100%);
  padding: 14px 18px 18px;
  border-radius: 24px;
  background: #ecebff;
  font-size: 16px;
}
.alerts table {
  width: 100%;
  border-collapse: collapse;
}
.alerts caption {
  padding-bottom: 4px;
  font-size: 21px;
  font-weight: 800;
  text-align: left;
}
.alerts :is(td, thead th) {
  width: 72px;
  padding: 4px 0;
  text-align: center;
}
.alerts tbody th { text-align: left; }
.alerts tbody tr { border-top: 1px solid #a9a5e0; }
.alerts input {
  width: 64px;
  height: 40px;
  margin: 0;
  border: 2px solid #6a66a3;
  border-radius: 12px;
  background: #fff;
  color: #54517f;
  appearance: none;
  font: 700 15px/36px system-ui;
  text-align: center;
}
.alerts input::before {
  content: '끔';
  content: '끔' / '';
}
.alerts :checked {
  border-color: #433bb8;
  background: #433bb8;
  color: #fff;
}
.alerts :checked::before {
  content: '켬';
  content: '켬' / '';
}
.alerts button {
  width: 100%;
  margin-top: 10px;
  border: 0;
  border-radius: 12px;
  background: #1f1b5c;
  color: #fff;
  font: 700 16px/48px system-ui;
}`,
    see: ['input-checkbox', 'vs-checkbox-switch', 'aria-label', 'table', 'idea-table-a11y', 'attr-scope', 'js:notification'],
    kw: '알림 켜고 끄기 푸시 알림 설정 화면 수신 동의 마케팅 수신 메일 받기 토글 표 settings',
  },
  {
    id: 'make-memo-form', name: '메모 적기', ko: '줄이 그어진 쪽지', cat: 'mform', lv: 2, kind: 'make',
    easy: '노란 쪽지에 적듯 메모를 남기는 폼이에요. 칸 바탕에 줄을 그어 둬서 글자가 줄 위에 가지런히 앉아요.',
    pro: '줄은 textarea 의 배경이에요. 줄 사이를 line-height 와 똑같은 32px 로 맞춰야 글자가 줄에서 벗어나지 않아요. background 끝의 local 은 배경을 글과 함께 움직이게 해요. 파이어폭스의 textarea 에서는 아직 안 돼요. 안 적으면 긴 글을 굴릴 때 줄은 가만히 있고 글자만 지나가요. 적어 둔 메모는 여는 태그와 닫는 태그 사이에 넣어요. 보기 좋게 들여쓰면 그 빈칸도 글이 되니 줄 맨 앞에 붙여 써요.',
    tips: ['저장을 누르기 전에 창을 닫으면 글이 사라져요. 적는 동안 남겨 두려면 JS 로 localStorage 에 담아요.', 'resize: vertical 로 높이만 바꾸게 둬요. 옆으로도 늘어나면 쪽지가 테이프 밖으로 삐져나와요.'],
    code: `<form class="memo" action="#" method="post">
  <label for="memo">떠나기 전에</label>
  <textarea id="memo" name="memo" rows="5" maxlength="300" required>
우산 챙기기
저녁 7시 배표 찾기
숙소에 늦는다고 전화</textarea>
  <button>붙여 두기</button>
</form>`,
    css: `.memo {
  position: relative;
  box-sizing: border-box;
  width: min(270px, 100%);
  margin-top: 14px;
  padding: 26px 20px 18px;
  background: linear-gradient(#ffe873, #ffdf4d);
  box-shadow: 0 14px 18px -12px rgb(80 60 0 / 0.6);
  font-size: 16px;
}
.memo::before {
  content: '';
  position: absolute;
  top: -12px;
  left: calc(50% - 50px);
  width: 100px;
  height: 28px;
  background: rgb(214 92 70 / 0.75);
  rotate: -3deg;
}
.memo label {
  font-size: 20px;
  font-weight: 800;
}
.memo textarea {
  display: block;
  box-sizing: border-box;
  width: 100%;
  margin: 6px 0 14px;
  padding: 0 4px;
  border: 0;
  background:
    repeating-linear-gradient(#0000 0 31px, #a88a12 0 32px)
    local;
  color: #2b2300;
  font: 17px/32px system-ui;
  resize: vertical;
}
.memo button {
  padding: 0 22px;
  border: 0;
  border-radius: 6px;
  background: #3d3200;
  color: #fff;
  font: 700 16px/44px system-ui;
}`,
    see: ['textarea', 'attr-maxlength', 'why-textarea-space', 'css:background-attachment', 'css:make-ruled-paper', 'css:resize', 'js:make-autosave'],
    kw: '메모장 만들기 포스트잇 노트 스티커 메모 쪽지 줄 노트 할 일 적기 textarea 꾸미기 memo',
  },
  {
    id: 'make-age-check', name: '나이 확인', ko: '태어난 날 세 칸', cat: 'mform', lv: 2, kind: 'make',
    easy: '태어난 해, 달, 날을 숫자로 적어 나이를 확인하는 폼이에요. 외우고 있는 날이라 달력을 넘겨 찾는 것보다 적는 편이 빨라요.',
    pro: '더하고 빼는 수가 아니라서 type="number" 대신 inputmode="numeric" 을 적어 숫자 자판만 띄워요. bday-year, bday-month, bday-day 를 적으면 사파리와 엣지가 저장해 둔 생일을 칸마다 나눠 채워요. 2월 30일처럼 없는 날인지, 몇 살인지는 서버가 셈해요. 우리나라에서는 만 14살이 안 된 사람의 개인정보를 받을 때 부모 같은 법정대리인의 동의가 있어야 해요.',
    tips: ['‘14살이 넘었나요?’ 라고 물으면 무엇을 눌러야 지나가는지 다 보여요. 태어난 날을 그냥 묻는 편이 정확해요.', '나이만 알면 되면 확인한 뒤에 날짜를 지워요. 갖고 있지 않은 것은 새어 나가지도 않아요.'],
    code: `<form class="age" action="#" method="post">
  <fieldset>
    <legend>언제 태어났나요?</legend>
    <label>
      <input name="year" inputmode="numeric" autocomplete="bday-year"
        pattern="(19|20)[0-9]{2}" title="2010 처럼 네 자리" maxlength="4"
        size="4" placeholder="2010" required>
      년
    </label>
    <label>
      <input name="month" inputmode="numeric" autocomplete="bday-month"
        pattern="0?[1-9]|1[0-2]" title="1에서 12까지" maxlength="2"
        size="2" placeholder="8" required>
      월
    </label>
    <label>
      <input name="day" inputmode="numeric" autocomplete="bday-day"
        pattern="0?[1-9]|[12][0-9]|3[01]" title="1에서 31까지" maxlength="2"
        size="2" placeholder="5" required>
      일
    </label>
  </fieldset>
  <p>다음 화면은 태어난 날에 따라 달라요.</p>
  <button>다음</button>
</form>`,
    css: `.age {
  width: min(310px, 100%);
  font-size: 16px;
  text-align: center;
}
.age fieldset {
  display: flex;
  justify-content: center;
  gap: 10px;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}
.age legend {
  margin: 0 auto 12px;
  font-size: 20px;
  font-weight: 800;
}
.age label { font-weight: 700; }
.age input {
  display: block;
  box-sizing: content-box;
  width: 2ch;
  margin-bottom: 4px;
  padding: 0 12px;
  border: 0;
  border-radius: 12px;
  background: linear-gradient(#2c3242 49%, #0b0d13 0 51%, #3a4155 0);
  color: #fff;
  font: 800 40px/76px system-ui;
  text-align: center;
}
.age [name='year'] { width: 4ch; }
.age ::placeholder { color: #a9b0c2; }
.age input:focus-visible {
  outline: 4px solid #f08c00;
  outline-offset: 2px;
}
.age p {
  margin: 10px 0 14px;
  font-size: 14px;
  word-break: keep-all;
}
.age button {
  padding: 0 44px;
  border: 0;
  border-radius: 12px;
  background: #f08c00;
  color: #1d2130;
  font: 800 17px/48px system-ui;
}`,
    see: ['auto-bday', 'attr-inputmode', 'attr-pattern', 'vs-number-tel', 'input-date', 'make-signup', 'js:make-age'],
    kw: '생년월일 입력 생일 적기 연령 확인 만 14세 미만 성인 인증 나이 제한 보호자 동의 age gate',
  },
  {
    id: 'make-translate-form', name: '번역 칸', ko: '적는 쪽과 읽는 쪽', cat: 'mform', lv: 3, kind: 'make',
    easy: '위에 한국어를 적으면 아래에 영어가 나오는 두 칸짜리 폼이에요. 가운데의 동그란 단추는 두 말의 자리를 서로 바꿔요.',
    pro: '번역한 글은 고칠 것이 아니라 결과라서 output 에 담아요. 내용이 바뀌면 화면 낭독기가 하던 말을 마친 뒤 읽어 주는 요소예요. 양쪽의 lang 은 저마다 그 말의 소리로 읽히게 해요. 한국어 목소리로 영어를 읽으면 알아듣기 어려워요. 옮기는 일은 이 폼이 하지 않아요. 보낸 글을 서버나 JS 의 번역 기능이 옮겨서 output 에 담아요.',
    tips: ['결과에는 translate="no" 를 적어요. 안 적으면 페이지를 통째로 번역해 보는 사람에게 이 칸까지 다시 옮겨져요.', '적는 대로 바로 옮기고 싶으면 JS 로 하되, 글자마다 보내지 말고 손이 잠깐 멈췄을 때 보내요.'],
    code: `<form class="trans" action="#" method="post">
  <div class="from">
    <label for="from">한국어</label>
    <textarea id="from" name="text" lang="ko" rows="2" maxlength="500"
      required>내일은 비가 와요.</textarea>
  </div>
  <button class="swap" name="swap" value="en-ko" aria-label="두 말 바꾸기"
    formnovalidate>⇅</button>
  <div class="to">
    <label for="to">영어</label>
    <output id="to" for="from" lang="en" translate="no">
      It will rain tomorrow.
    </output>
  </div>
  <button>번역하기</button>
</form>`,
    css: `.trans {
  position: relative;
  width: min(310px, 100%);
  overflow: hidden;
  border: 3px solid #14213d;
  border-radius: 20px;
  font-size: 16px;
}
.trans div {
  box-sizing: border-box;
  height: 124px;
  padding: 12px 18px;
}
.trans .to {
  background: #14213d;
  color: #fff;
}
.trans label {
  font-size: 14px;
  font-weight: 700;
}
.trans :is(textarea, output) {
  display: block;
  font: 700 22px/1.4 system-ui;
}
.trans textarea {
  box-sizing: border-box;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  resize: none;
}
.trans .from:has(:focus-visible) { box-shadow: inset 0 0 0 4px #fca311; }
.trans textarea:focus-visible { outline: 0; }
.trans button {
  width: 100%;
  border: 0;
  background: #fca311;
  color: #14213d;
  font: 800 17px/50px system-ui;
}
.trans .swap {
  position: absolute;
  top: 99px;
  right: 20px;
  width: 50px;
  border-radius: 50%;
  font-size: 26px;
}
.trans button:focus-visible {
  outline: 3px solid #fff;
  outline-offset: -6px;
}`,
    see: ['output', 'textarea', 'attr-lang', 'attr-translate', 'label', 'make-language-picker', 'js:translator'],
    kw: '번역기 만들기 한영 번역 두 칸 언어 바꾸기 단추 통역 결과 칸 파파고처럼 translator',
  },
] satisfies HtmlEntry[]

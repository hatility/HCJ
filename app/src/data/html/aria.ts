// aria-*: 화면 낭독기에 이름과 상태를 알려 주는 속성들. 눈에는 보이지 않아서, 낭독기가 읽는 말(say)로 보여 줘요
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'aria-label', name: 'aria-label', ko: '안 보이는 이름', cat: 'aria', lv: 2, kind: 'attr',
    easy: '화면에 글이 없는 단추나 입력 칸에 이름을 붙여요. 눈에는 안 보이고 화면 낭독기가 읽어 줘요.',
    pro: '적은 글이 그대로 이름이 되고, 안에 든 글이나 그림의 alt 는 이름에서 빠져요. 단추, 링크, 입력 칸, 그림, nav 처럼 이름을 가질 수 있는 것에 붙여요. p, span, 역할 없는 div 에는 표준이 못 붙이게 해요. 이름으로 쓸 글이 화면에 이미 있으면 label 이나 aria-labelledby 로 그 글을 이어요.',
    tips: ['화면에 글이 있는 단추라면 이름에도 그 글을 넣어요. 목소리로 화면을 다루는 사람은 보이는 글을 말해서 눌러요.', '이름에 단추나 링크라는 말은 넣지 않아요. 낭독기가 역할을 따로 읽어서 같은 말을 두 번 듣게 돼요.', '눈에 안 보여서 고칠 때 빠뜨리기 쉬워요. 단추가 하는 일이 바뀌면 이름도 같이 바꿔요.'],
    code: `<div class="map">
  <button type="button" aria-label="지도 크게 보기">+</button>
  <button type="button" aria-label="지도 작게 보기">−</button>
</div>`,
    css: `.map {
  box-sizing: border-box;
  display: grid;
  gap: 4px;
  place-content: center end;
  width: 220px;
  height: 96px;
  padding: 6px;
  border-radius: 10px;
  background:
    radial-gradient(circle at 42% 46%, #b3400a 7px, #0000 8px),
    linear-gradient(105deg, #0000 38%, #fff 38% 43%, #0000 43%),
    linear-gradient(8deg, #0000 48%, #fff 48% 60%, #0000 60%),
    #bfdcc2;
}
button {
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 8px;
  background: #fff;
  color: #3451c6;
  font: 700 24px/1 sans-serif;
}`,
    say: '지도 크게 보기, 단추',
    attrs: [['aria-label', '글 대신 읽을 이름', '지도 크게 보기'], ['aria-labelledby', '이름이 화면에 글로 있을 때. 둘 다 있으면 이쪽이 이겨요', 'title'], ['title', '마우스를 올리면 뜨는 글. 휴대폰에서는 거의 못 봐요']],
    see: ['aria-labelledby', 'attr-aria', 'vs-title-aria-label', 'label', 'attr-alt', 'css:make-btn-icon'],
    kw: '에어리어 라벨 아이콘 버튼 그림 단추 이름 없음 라벨 붙이기 스크린리더 접근성',
  },
  {
    id: 'aria-labelledby', name: 'aria-labelledby', ko: '보이는 글을 이름으로', cat: 'aria', lv: 2, kind: 'attr',
    easy: '화면에 이미 있는 글을 이름으로 삼아요. 그 글이 든 요소의 id 를 적으면 화면 낭독기가 그것을 이름으로 읽어요.',
    pro: 'id 를 띄어 여럿 적으면 적은 차례대로 글을 이어 이름 하나로 만들어요. 자기 id 를 같이 적으면 자기 글도 이름에 들어가요. aria-label, label, 안에 든 글보다 먼저라서 이것이 있으면 나머지는 이름에서 밀려나요. 가리킨 글이 hidden 으로 숨어 있어도 이름으로는 쓰여요.',
    tips: ['자세히라는 링크가 줄줄이 있으면 제목과 이어 줘요. 링크만 골라 들어도 어디로 가는지 알 수 있어요.', 'nav 나 section 은 안에 있는 제목과 이어 두면 편해요. 제목을 고치면 이름도 저절로 바뀌어요.', '철자를 조심해요. label 뒤에 l 이 하나 더 있어서, 빠뜨리면 표준에 없는 속성이 돼요.'],
    code: `<ul>
  <li>
    <span id="trip-1">제주 여행</span>
    <a href="#trip-1" id="more-1" aria-labelledby="trip-1 more-1">자세히</a>
  </li>
  <li>
    <span id="trip-2">강릉 여행</span>
    <a href="#trip-2" id="more-2" aria-labelledby="trip-2 more-2">자세히</a>
  </li>
</ul>`,
    css: `ul {
  width: 230px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  justify-content: space-between;
  padding: 10px 4px;
  border-bottom: 1px solid #a9b2c8;
}
a { color: #3451c6; }`,
    say: '제주 여행 자세히, 링크',
    attrs: [['aria-labelledby', '이름이 될 글의 id. 띄어서 여럿', 'trip-1 more-1'], ['id', '가리킬 글에 붙이는 이름', 'trip-1'], ['for', 'label 에서 입력 칸을 가리킬 때는 이쪽이 먼저예요', 'email']],
    see: ['aria-label', 'aria-describedby', 'label', 'attr-id', 'role-region', 'idea-landmarks'],
    kw: '라벨드바이 제목을 이름으로 글 이어 붙이기 자세히 보기 더보기 링크 이름 연결 접근성',
  },
  {
    id: 'aria-describedby', name: 'aria-describedby', ko: '덧붙이는 설명 잇기', cat: 'aria', lv: 2, kind: 'attr',
    easy: '입력 칸이나 단추 곁에 적어 둔 도움말을 그 요소와 이어요. 화면 낭독기가 이름을 읽은 다음 도움말까지 읽어 줘요.',
    pro: '값은 도움말이 든 요소의 id 예요. 띄어서 여럿 적으면 차례대로 이어 읽어요. 안에 목록이나 링크가 있어도 글만 뽑아 한 줄로 읽으니, 짧은 글에 알맞아요. 이름을 대신하지는 못해서 label 은 따로 있어야 해요.',
    tips: ['적는 동안 봐야 하는 조건은 placeholder 말고 이렇게 곁에 적어요. 글자를 적어도 사라지지 않아요.', '설명 읽기를 꺼 두고 쓰는 사람도 있어요. 꼭 들어야 하는 말은 이름에 넣어요.', '이어 둔 도움말이 길면 칸에 들를 때마다 다 듣게 돼요. 한 문장으로 줄여요.'],
    code: `<label for="number">예약 번호</label>
<input id="number" maxlength="6" aria-describedby="number-help">
<p id="number-help">문자로 받은 여섯 자리예요.</p>`,
    css: `label { font-weight: 700; }
input {
  box-sizing: border-box;
  display: block;
  width: 210px;
  height: 40px;
  margin: 4px 0;
  padding: 0 10px;
  border: 2px solid #3451c6;
  border-radius: 8px;
  font: inherit;
}
p {
  margin: 0;
  font-size: 14px;
}`,
    say: '예약 번호, 입력 칸, 문자로 받은 여섯 자리예요.',
    attrs: [['aria-describedby', '도움말의 id. 띄어서 여럿', 'number-help'], ['id', '도움말에 붙이는 이름', 'number-help'], ['for', 'label 과 입력 칸을 잇기. 이름은 이쪽이 맡아요', 'number']],
    see: ['aria-description', 'aria-details', 'aria-errormessage', 'label', 'attr-placeholder', 'idea-form-errors'],
    kw: '디스크라이브드바이 도움말 안내문 힌트 설명 연결 입력 조건 헬프 텍스트',
  },
  {
    id: 'aria-description', name: 'aria-description', ko: '설명을 바로 적기', cat: 'aria', lv: 3, kind: 'attr',
    easy: '이름 뒤에 덧붙여 읽을 설명을 속성에 바로 적어요. 설명으로 이을 글이 화면에 따로 없을 때 써요.',
    pro: 'WAI-ARIA 1.3 초안에서 새로 생긴 속성이에요. 값이 id 가 아니라 글이라는 점이 aria-describedby 와 달라요. 둘 다 있으면 aria-describedby 의 설명을 읽고 이 글은 버려요. 크롬, 사파리, 파이어폭스가 모두 받아 줘요. JS 에서는 el.ariaDescription 으로 읽고 바꿔요.',
    tips: ['이름을 대신하지 못해요. 그림뿐인 단추에 이것만 적으면 이름 없는 단추로 남아요.', '자리나 색으로만 보여 준 것을 말로 옮길 때 알맞아요. 누구나 봐야 하는 말이면 화면에 글로 적어요.'],
    code: `<div class="row" role="group" aria-label="12번째 줄">
  <button type="button" aria-description="창가 자리">12A</button>
  <button type="button" aria-description="통로 자리">12B</button>
  <button type="button" aria-description="통로 자리">12C</button>
  <button type="button" aria-description="창가 자리">12D</button>
</div>`,
    css: `.row {
  display: flex;
  gap: 4px;
  width: max-content;
  padding: 14px 8px;
  border: solid #3451c6;
  border-width: 0 8px;
}
button {
  width: 44px;
  height: 48px;
  padding: 0;
  border: 2px solid #3451c6;
  border-radius: 12px 12px 4px 4px;
  background: #fff;
  color: #26314f;
  font: 700 14px sans-serif;
}
button:nth-child(2) { margin-right: 20px; }`,
    say: '12A, 단추, 창가 자리',
    attrs: [['aria-description', '덧붙일 설명 글', '창가 자리'], ['aria-describedby', '설명이 화면에 있을 때. 둘 다 있으면 이쪽을 읽어요', 'help']],
    see: ['aria-describedby', 'aria-label', 'aria-details', 'attr-title', 'role-group', 'js:make-seat-picker'],
    kw: '디스크립션 설명 글 바로 적기 숨은 설명 덧붙이기 좌석 자리 표 1.3 새 속성',
  },
  {
    id: 'aria-details', name: 'aria-details', ko: '자세한 설명이 있는 곳', cat: 'aria', lv: 3, kind: 'attr',
    easy: '표나 목록으로 된 자세한 설명이 어디 있는지 이어 줘요. 그래프처럼 말 한마디로 다 옮기지 못하는 것에 써요.',
    pro: '값은 설명이 든 요소의 id 예요. 그 글을 곧바로 읽지 않고, 자세한 정보가 있다고만 알려서 찾아가게 해요. 글만 뽑지 않으니 표, 목록, 링크의 짜임이 그대로 남아요. 감춰 둔 것은 찾아갈 수 없어서, 가리키는 것은 누구나 볼 수 있게 둬요.',
    tips: ['이 연결을 아직 알려 주지 않는 낭독기도 있어요. 설명을 그림 바로 뒤에 두면 읽어 내려가다 만나요.', '그래프 옆에 표를 같이 두면 눈으로 보는 사람도 정확한 숫자를 읽을 수 있어요.'],
    code: `<div class="temps">
  <svg role="img" aria-label="도시별 기온 그래프" aria-details="numbers"
    viewBox="0 0 84 60" width="112">
    <path d="M4 60V18h20v42zM32 60V9h20v51zM60 60V6h20v54z" />
  </svg>
  <table id="numbers">
    <tr><th scope="row">서울</th><td>14도</td></tr>
    <tr><th scope="row">부산</th><td>17도</td></tr>
    <tr><th scope="row">제주</th><td>18도</td></tr>
  </table>
</div>`,
    css: `.temps {
  display: flex;
  gap: 20px;
  align-items: end;
}
svg {
  border-bottom: 2px solid #3451c6;
  fill: #3451c6;
}
table { border-collapse: collapse; }
th,
td { padding: 3px 6px; }`,
    say: '도시별 기온 그래프, 그림, 자세한 정보 있음',
    attrs: [['aria-details', '자세한 설명의 id', 'numbers'], ['id', '가리킬 표나 글에 붙이는 이름', 'numbers'], ['aria-describedby', '짧은 글 한 줄이면 이쪽', 'help']],
    see: ['aria-describedby', 'details', 'table', 'attr-alt', 'role-img', 'role-figure'],
    kw: '디테일스 긴 설명 그래프 설명 차트 표로 보기 longdesc 롱데스크 대체 텍스트',
  },
  {
    id: 'aria-hidden', name: 'aria-hidden', ko: '낭독기에만 감추기', cat: 'aria', lv: 2, kind: 'attr',
    easy: '화면에는 그대로 두고 화면 낭독기만 건너뛰게 해요. 꾸미는 그림이나 같은 말이 두 번 나오는 곳에 써요.',
    pro: 'true 를 적으면 그 요소와 안에 든 것이 모두 안 읽혀요. 안쪽에 false 를 적어도 되살아나지 않아요. 보이는 모습과 키보드에는 아무 영향이 없어서, 안에 단추가 있으면 초점이 그대로 가요. 화면에서도 없애려면 hidden, 보이지만 못 쓰게 하려면 inert 를 써요.',
    tips: ['단추나 링크처럼 초점이 가는 것과 그 바깥 상자에는 붙이지 않아요. Tab 으로 왔는데 무엇인지 안 들리게 돼요.', '크롬 콘솔에 Blocked aria-hidden 이라고 뜨면 초점이 있는 곳을 감춘 거예요. 창 뒤를 막는 일은 inert 로 해요.', 'alt="" 를 적은 그림에는 필요 없어요. 낭독기가 이미 건너뛰어요.'],
    code: `<p>
  <svg viewBox="0 0 24 24" width="64" aria-hidden="true">
    <circle cx="12" cy="12" r="5" />
    <path d="M12 1v3m0 16v3M1 12h3m16 0h3" />
    <path d="M4 4l2 2m12 12l2 2M4 20l2-2M18 6l2-2" />
  </svg>
  맑음 18도
</p>`,
    css: `p {
  display: flex;
  gap: 14px;
  align-items: center;
  margin: 0;
  font-size: 24px;
  font-weight: 700;
}
svg {
  fill: #ffd65a;
  stroke: #b3400a;
  stroke-width: 2;
  stroke-linecap: round;
}`,
    say: '맑음 18도',
    attrs: [['true', '이 요소와 안쪽을 낭독기에게 감춰요'], ['false', '감추지 않아요. 안 적은 것과 같아요']],
    see: ['attr-aria', 'attr-hidden', 'attr-inert', 'vs-hidden', 'role-none', 'attr-alt', 'make-thank-you'],
    kw: '에어리어 히든 안 읽게 하기 장식 아이콘 숨기기 스크린리더 무시 Blocked aria-hidden 경고',
  },
  {
    id: 'aria-expanded', name: 'aria-expanded', ko: '펼쳐졌는지 알리기', cat: 'aria', lv: 2, kind: 'attr',
    easy: '눌러서 펼치고 접는 단추가 지금 펼쳐졌는지 접혔는지 화면 낭독기에 알려요.',
    pro: '값은 true 와 false 예요. 안 적으면 펼치고 접는 것이 아닌 보통 단추로 알려요. 펼쳐지는 상자가 아니라 그것을 여닫는 단추에 붙여요. 값은 저절로 바뀌지 않아서, 누를 때마다 JS 로 같이 바꿔야 해요. details 안의 summary 와 popovertarget 을 적은 단추는 브라우저가 이 상태를 알아서 알려 줘요.',
    tips: ['접혀 있을 때도 false 를 적어 둬요. 그래야 누르면 펼쳐진다는 것을 처음부터 알 수 있어요.', '단추의 글을 펼치기와 접기로 바꾸면서 이 값도 바꾸면 두 번 알리는 셈이에요. 글은 그대로 두고 값만 바꿔요.'],
    code: `<button type="button" aria-expanded="false" aria-controls="items">
  준비물
</button>
<ul id="items" hidden>
  <li>우산</li>
  <li>충전기</li>
</ul>
<script>
  const btn = document.querySelector('button');
  const items = document.querySelector('#items');
  btn.addEventListener('click', () => {
    items.hidden = !items.hidden;
    btn.setAttribute('aria-expanded', String(!items.hidden));
  });
</script>`,
    css: `button {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 200px;
  min-height: 48px;
  padding: 0 18px;
  border: 0;
  border-radius: 10px;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
  font-weight: 700;
}
button::after {
  content: '';
  width: 8px;
  height: 8px;
  border: solid #3451c6;
  border-width: 0 3px 3px 0;
  rotate: 45deg;
  transition: rotate 0.2s;
}
button[aria-expanded="true"]::after { rotate: 225deg; }
ul {
  width: 200px;
  margin: 6px 0 0;
  padding: 10px 10px 10px 34px;
  border-radius: 10px;
  background: #eef0ff;
}`,
    say: '준비물, 단추, 접힘',
    attrs: [['aria-expanded', '펼쳐졌는지', 'true · false'], ['aria-controls', '여닫는 상자의 id', 'items']],
    see: ['attr-aria', 'aria-controls', 'aria-haspopup', 'details', 'button', 'js:get-attribute'],
    kw: '아코디언 메뉴 열림 닫힘 접기 펼치기 드롭다운 접근성 스크린리더',
  },
  {
    id: 'aria-controls', name: 'aria-controls', ko: '무엇을 바꾸는지 잇기', cat: 'aria', lv: 3, kind: 'attr',
    easy: '단추나 입력 칸이 화면의 어느 것을 바꾸는지 이어 줘요. 바뀌는 쪽의 id 를 적어요.',
    pro: '탭과 그 내용, 찾는 칸과 결과, 펼침 단추와 목록처럼 떨어져 있는 둘을 이어요. 이어 주기만 하고 실제로 바꾸는 일은 JS 가 해요. 한 번에 여럿을 바꾸면 id 를 띄어서 다 적어요. role="combobox" 에서는 띄울 목록을 이 속성으로 이어야 해요.',
    tips: ['이것을 듣고 이어진 곳으로 건너가게 해 주는 낭독기는 드물어요. 바뀌는 것을 되도록 바로 뒤에 둬요.', '눌러서 여닫는 것이라면 이것보다 aria-expanded 가 먼저예요. 열렸는지는 그쪽이 알려 줘요.'],
    code: `<div class="album">
  <label for="size">사진 크기</label>
  <input type="range" id="size" min="60" max="140" value="120"
    aria-controls="photo">
  <img src="mountain.svg" id="photo" alt="산과 해" width="120">
</div>
<script>
  const size = document.querySelector('#size');
  const photo = document.querySelector('#photo');
  size.addEventListener('input', () => {
    photo.width = size.value;
  });
</script>`,
    css: `.album {
  display: grid;
  grid-template: 1fr 1fr / 96px 140px;
  column-gap: 14px;
}
label {
  align-self: end;
  font-weight: 700;
}
input {
  width: 96px;
  margin: 6px 0 0;
  accent-color: #3451c6;
}
img {
  grid-area: 1 / 2 / 3;
  align-self: center;
  border-radius: 8px;
}`,
    say: '사진 크기, 슬라이더, 120',
    attrs: [['aria-controls', '바뀌는 것의 id. 띄어서 여럿', 'photo'], ['id', '바뀌는 쪽에 붙이는 이름', 'photo'], ['aria-expanded', '여닫는 단추라면 열렸는지도', 'true · false']],
    see: ['aria-expanded', 'aria-owns', 'role-combobox', 'role-tablist', 'input-range', 'js:make-tabs'],
    kw: '컨트롤스 조종 연결 탭 패널 잇기 단추와 상자 바뀌는 곳 슬라이더 관계',
  },
  {
    id: 'aria-haspopup', name: 'aria-haspopup', ko: '뜨는 것 미리 알리기', cat: 'aria', lv: 3, kind: 'attr',
    easy: '누르면 메뉴나 목록, 대화 상자가 떠오르는 단추라고 미리 알려요. 누르기 전에 무엇이 뜰지 들려요.',
    pro: '값은 떠오르는 상자의 role 과 같아야 해요. true 는 menu 라는 뜻이고, 안 적거나 모르는 말을 적으면 false 예요. 띄우는 일은 JS 나 popover 가 하고, 지금 떠 있는지는 aria-expanded 로 알려요. role="combobox" 는 적지 않아도 listbox 로 알아들어요.',
    tips: ['링크를 모아 펼치는 사이트 메뉴에는 적지 않아요. 화살표 키로 고르는 프로그램 메뉴로 알아들어요.', '마우스를 올리면 뜨는 짧은 도움말은 여기에 들지 않아요. 그때는 aria-describedby 로 이어요.'],
    code: `<button type="button" id="day" aria-haspopup="dialog">가는 날</button>
<dialog aria-labelledby="ask">
  <h2 id="ask">언제 떠날까요?</h2>
  <form method="dialog">
    <button value="24일">24일</button>
    <button value="25일">25일</button>
  </form>
</dialog>
<script>
  const day = document.querySelector('#day');
  const box = document.querySelector('dialog');
  day.addEventListener('click', () => box.showModal());
  box.addEventListener('close', () => {
    if (box.returnValue) day.textContent = \`가는 날 \${box.returnValue}\`;
  });
</script>`,
    css: `button {
  min-height: 44px;
  padding: 0 16px;
  border: 2px solid #3451c6;
  border-radius: 10px;
  background: #fff;
  color: #26314f;
  font: inherit;
}
#day::before {
  content: '';
  display: inline-block;
  width: 16px;
  height: 11px;
  margin-right: 10px;
  border: 2px solid #3451c6;
  border-top-width: 7px;
  border-radius: 4px;
}
#day::after {
  content: '';
  display: inline-block;
  margin-left: 12px;
  border: 6px solid #0000;
  border-top-color: #3451c6;
  translate: 0 3px;
}
dialog {
  border: 0;
  border-radius: 14px;
}
h2 {
  margin: 0 0 12px;
  font-size: 18px;
}`,
    say: '가는 날, 단추, 대화 상자 열기',
    attrs: [['menu', '할 일을 고르는 메뉴. true 도 같은 뜻'], ['listbox', '하나 고르는 목록 상자'], ['tree', '펼치고 접는 나무 목록'], ['grid', '칸을 오가는 표. 달력 같은 것'], ['dialog', '대화 상자'], ['false', '뜨는 것이 없어요. 안 적은 것과 같아요']],
    see: ['aria-expanded', 'dialog', 'role-menu', 'role-listbox', 'role-tooltip', 'attr-popovertarget', 'js:dialog-show-modal'],
    kw: '해즈팝업 드롭다운 메뉴 버튼 팝업 뜨는 단추 날짜 고르기 펼침 메뉴 모달 열기',
  },
  {
    id: 'aria-current', name: 'aria-current', ko: '여럿 중에 지금 것', cat: 'aria', lv: 2, kind: 'attr',
    easy: '늘어선 것 가운데 지금 것이 무엇인지 알려요. 지금 보는 쪽의 링크, 오늘 날짜, 지금 단계에 붙여요.',
    pro: '무엇의 지금인지에 따라 값 여섯 가운데 하나를 골라요. false 와 빈 글은 안 적은 것과 같고, 그 밖의 모르는 말은 true 로 쳐요. 어느 요소에나 쓸 수 있고, 한 묶음에서는 하나에만 붙여요. 색이나 굵은 글씨로만 나타내던 것을 말로도 들려주는 속성이에요.',
    tips: ['꾸밈을 class 로 따로 달지 말고 CSS 에서 [aria-current] 로 골라요. 보이는 것과 들리는 것이 어긋나지 않아요.', '쪽마다 같은 머리 메뉴를 쓰면 옮겨 다는 것을 잊기 쉬워요. 지금 주소와 견주어 저절로 붙게 해요.', '탭에서 고른 것을 알릴 때는 aria-selected 를 써요. 이것은 고른 것이 아니라 지금 있는 자리예요.'],
    code: `<ol>
  <li>화 <b>22</b></li>
  <li>수 <b>23</b></li>
  <li aria-current="date">목 <b>24</b></li>
  <li>금 <b>25</b></li>
  <li>토 <b>26</b></li>
</ol>`,
    css: `ol {
  display: flex;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  gap: 4px;
  width: 44px;
  padding: 10px 0;
  border-radius: 12px;
  text-align: center;
}
b { font-size: 20px; }
[aria-current] {
  background: #3451c6;
  color: #fff;
}`,
    say: '목 24, 현재 날짜',
    attrs: [['page', '링크들 가운데 지금 보는 쪽'], ['step', '차례가 있는 일에서 지금 단계'], ['location', '흐름도처럼 이어진 그림에서 지금 자리'], ['date', '달력에서 오늘'], ['time', '시간표에서 지금 시간'], ['true', '위에 맞는 것이 없을 때']],
    see: ['aria-selected', 'make-breadcrumb', 'make-nav', 'make-steps', 'make-calendar', 'css:pick-current-link', 'make-docs-page'],
    kw: '커런트 현재 페이지 오늘 날짜 표시 지금 메뉴 활성 active 선택된 메뉴',
  },
  {
    id: 'aria-selected', name: 'aria-selected', ko: '고른 것인지 알리기', cat: 'aria', lv: 2, kind: 'attr',
    easy: '탭이나 목록 상자에서 지금 어느 것을 골랐는지 알려요. 고른 것에 true, 나머지에 false 를 적어요.',
    pro: 'role 이 tab, option, row, gridcell, treeitem 인 것에 써요. 보통 단추나 링크에 적으면 뜻이 없어요. 안 적으면 고를 수 없는 것으로 치는 역할도 있어서, 고르지 않은 것에도 false 를 적어 둬요. select 안의 option 은 브라우저가 알아서 알려 줘요.',
    tips: ['고른 탭만 tabindex 가 0 이고 나머지는 -1 이에요. Tab 은 탭 줄에 한 번만 들르고, 그 안은 화살표로 옮겨요.', '값만 바꾸면 화면은 그대로예요. CSS 에서 [aria-selected="true"] 를 골라 꾸며요.'],
    code: `<div role="tablist" aria-label="제주 날씨">
  <button role="tab" aria-selected="true" aria-controls="sky">오늘</button>
  <button role="tab" aria-selected="false" aria-controls="sky"
    tabindex="-1">내일</button>
</div>
<p role="tabpanel" id="sky" aria-label="고른 날 날씨" tabindex="0">맑음, 18도</p>
<script>
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const pick = (now) => {
    tabs.forEach((tab, i) => tab.setAttribute('aria-selected', i === now));
    tabs.forEach((tab, i) => { tab.tabIndex = i === now ? 0 : -1; });
    tabs[now].focus();
    document.querySelector('p').textContent = ['맑음, 18도', '비, 12도'][now];
  };
  tabs.forEach((tab, i) => tab.addEventListener('click', () => pick(i)));
  tabs.forEach((tab, i) => tab.addEventListener('keydown', (e) => {
    if (/Left|Right/.test(e.key)) pick(1 - i);
  }));
</script>`,
    css: `div { display: flex; }
button {
  width: 100px;
  height: 42px;
  border: 0;
  border-bottom: 3px solid #a9b2c8;
  background: none;
  color: inherit;
  font: inherit;
}
[aria-selected="true"] {
  border-color: #3451c6;
  color: #3451c6;
  font-weight: 700;
}
p {
  margin: 0;
  padding: 14px;
  font-size: 18px;
}`,
    say: '오늘, 탭, 선택됨',
    attrs: [['aria-selected', '골랐는지', 'true · false'], ['role', '무엇을 고르는지', 'tab · option · row'], ['tabindex', '탭에서는 고른 것만 0', '0 · -1']],
    see: ['role-tablist', 'role-listbox', 'aria-current', 'aria-multiselectable', 'option', 'js:make-tabs'],
    kw: '셀렉티드 고른 탭 선택 표시 활성 탭 목록 상자 선택됨 탭 메뉴 selected 안먹힘',
  },
  {
    id: 'aria-checked', name: 'aria-checked', ko: '체크됐는지 알리기', cat: 'aria', lv: 2, kind: 'attr',
    easy: '직접 만든 체크 상자나 스위치가 켜졌는지 꺼졌는지 알려요. 묶음에서 일부만 고른 상태도 알릴 수 있어요.',
    pro: '값은 true, false, mixed 예요. mixed 는 일부만 골랐다는 뜻이고, 라디오와 스위치에 적으면 false 로 쳐요. input type="checkbox" 에는 표준이 못 적게 해요. 그쪽은 브라우저가 진짜 상태를 알려 줘요. 일부만 고른 모습은 JS 의 indeterminate 로 만들어요.',
    tips: ['되도록 진짜 체크 상자를 써요. 모양만 바꾸고 싶으면 appearance: none 으로 지우고 새로 그려요.', '아래 것이 하나 바뀔 때마다 위의 값도 다시 셈해요. 위만 true 로 남으면 화면과 말이 달라져요.', 'button 에 role 을 붙이면 초점과 스페이스 키는 저절로 돼요. div 로 만들면 둘 다 직접 챙겨야 해요.'],
    code: `<div class="pack">
  <button type="button" role="checkbox" aria-checked="mixed">준비물</button>
  <label><input type="checkbox" checked> 우산</label>
  <label><input type="checkbox"> 충전기</label>
</div>
<script>
  const all = document.querySelector('button');
  const boxes = [...document.querySelectorAll('input')];
  all.addEventListener('click', () => {
    const on = all.getAttribute('aria-checked') !== 'true';
    boxes.forEach((box) => { box.checked = on; });
    all.setAttribute('aria-checked', on);
  });
  document.querySelector('.pack').addEventListener('change', () => {
    const count = boxes.filter((box) => box.checked).length;
    all.setAttribute('aria-checked', ['false', 'mixed', 'true'][count]);
  });
</script>`,
    css: `.pack {
  display: grid;
  gap: 8px;
}
button {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: 700 17px sans-serif;
}
button::before {
  content: '' / '';
  width: 20px;
  height: 20px;
  border: 2px solid #3451c6;
  border-radius: 5px;
  background: #3451c6;
  color: #fff;
  line-height: 20px;
}
[aria-checked="false"]::before { background: none; }
[aria-checked="mixed"]::before { content: '−' / ''; }
[aria-checked="true"]::before { content: '✓' / ''; }
label { margin-left: 32px; }
input { accent-color: #3451c6; }`,
    say: '준비물, 체크 상자, 일부 체크됨',
    attrs: [['true', '켜졌어요'], ['false', '꺼졌어요'], ['mixed', '일부만 켜졌어요. 라디오와 스위치에서는 안 통해요']],
    see: ['role-checkbox', 'role-switch', 'input-checkbox', 'aria-pressed', 'css:indeterminate', 'js:element-checked'],
    kw: '체크드 체크 상태 전체 선택 모두 선택 일부 선택 mixed 반만 체크 토글',
  },
  {
    id: 'aria-pressed', name: 'aria-pressed', ko: '눌린 채인지 알리기', cat: 'aria', lv: 2, kind: 'attr',
    easy: '한 번 누르면 눌린 채로 있고 다시 누르면 풀리는 단추의 상태예요. 찜하기, 음소거, 굵은 글씨 단추에 써요.',
    pro: '단추에만 쓰고 값은 true 와 false 예요. 안 적으면 누를 때 한 번 일하고 마는 보통 단추예요. 그래서 안 눌렸을 때도 false 를 적어야 눌러 두는 단추인 줄 알아요. 여러 줄을 골랐는데 일부만 굵은 때처럼 섞인 상태에는 mixed 도 있어요. 값은 누를 때마다 JS 로 바꿔요.',
    tips: ['눌렸다고 이름까지 바꾸지 않아요. 찜 풀기, 눌림으로 들리면 찜한 것인지 푼 것인지 헷갈려요.', '재생과 멈춤처럼 글이나 그림이 바뀌는 단추에는 안 써요. 이름을 바꾸거나 이 값을 바꾸거나 하나만 해요.', '색만 바꾸면 못 알아보는 사람이 있어요. 속을 채우거나 테두리를 바꿔 모양으로도 달라지게 해요.'],
    code: `<button type="button" aria-pressed="true">
  <svg viewBox="0 0 24 24" width="30" aria-hidden="true">
    <path d="M12 21Q2 13 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2q0 5-10 13z" />
  </svg>
  제주 찜하기
</button>
<script>
  const btn = document.querySelector('button');
  btn.addEventListener('click', () => {
    const on = btn.getAttribute('aria-pressed') === 'true';
    btn.setAttribute('aria-pressed', !on);
  });
</script>`,
    css: `button {
  display: flex;
  gap: 10px;
  align-items: center;
  height: 56px;
  padding: 0 20px;
  border: 2px solid #b3400a;
  border-radius: 28px;
  background: #fff;
  color: #26314f;
  font: 700 17px sans-serif;
}
path {
  fill: none;
  stroke: #b3400a;
  stroke-width: 2;
}
[aria-pressed="true"] { background: #ffe9dc; }
[aria-pressed="true"] path { fill: #b3400a; }`,
    say: '제주 찜하기, 전환 단추, 눌림',
    attrs: [['true', '눌린 채예요'], ['false', '눌러 둘 수 있지만 지금은 안 눌렸어요'], ['mixed', '고른 것들 가운데 일부만 눌린 상태예요']],
    see: ['button', 'aria-checked', 'role-switch', 'aria-expanded', 'role-toolbar', 'css:pick-aria-state', 'make-reaction'],
    kw: '토글 버튼 프레스드 좋아요 찜 하트 누름 눌림 상태 음소거 on off 전환 버튼',
  },
  {
    id: 'aria-disabled', name: 'aria-disabled', ko: '못 쓰는 상태 알리기', cat: 'aria', lv: 2, kind: 'attr',
    easy: '지금은 못 쓰는 단추라고 알리면서 초점은 그대로 가게 해요. 왜 못 쓰는지 들려주고 싶을 때 disabled 대신 써요.',
    pro: 'disabled 는 초점과 누르기를 막아 주지만 이것은 알리기만 해요. 그래서 누르면 click 이 그대로 일어나요. 일하지 않게 막는 것은 JS 로, 흐린 모습은 CSS 로 직접 해요. 묶음에 적으면 안에 든 단추와 입력 칸까지 못 쓰는 것으로 알려요.',
    tips: ['disabled 와 함께 적지 않아요. disabled 만 적어도 낭독기는 못 쓰는 단추라고 읽어요.', '누르면 아무 반응이 없는 채로 두지 않아요. 무엇을 먼저 해야 하는지 글로 알려 줘요.', 'form 의 보내기 단추라면 click 에서 e.preventDefault() 를 불러요. 입력 칸에서 Enter 를 눌러도 이 click 이 일어나서 함께 막혀요.'],
    code: `<label><input type="checkbox"> 유의 사항을 읽었어요</label>
<button type="button" aria-disabled="true">예매하기</button>
<p role="status"></p>
<script>
  const agree = document.querySelector('input');
  const book = document.querySelector('button');
  const note = document.querySelector('p');
  agree.addEventListener('change', () => {
    book.setAttribute('aria-disabled', !agree.checked);
  });
  book.addEventListener('click', () => {
    note.textContent = agree.checked ? '예매했어요.' : '먼저 읽고 체크해 주세요.';
  });
</script>`,
    css: `label {
  display: block;
  margin-bottom: 10px;
}
button {
  width: 210px;
  height: 46px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: 700 16px sans-serif;
}
[aria-disabled="true"] {
  background: #c9cedb;
  color: #4d566b;
}
p { margin: 8px 0 0; }`,
    say: '예매하기, 단추, 사용할 수 없음',
    attrs: [['true', '지금은 못 써요. 초점은 가요'], ['false', '쓸 수 있어요. 안 적은 것과 같아요']],
    see: ['attr-disabled', 'button', 'aria-readonly', 'attr-inert', 'aria-describedby', 'js:event-click'],
    kw: '디스에이블드 비활성 버튼 흐린 단추 못 누르게 초점 남기기 회색 버튼 사용불가',
  },
  {
    id: 'aria-readonly', name: 'aria-readonly', ko: '고칠 수 없는 값', cat: 'aria', lv: 3, kind: 'attr',
    easy: '볼 수는 있지만 고칠 수는 없는 값이라고 알려요. readonly 속성이 듣지 않는 체크 상자나 직접 만든 칸에 써요.',
    pro: '체크 상자, 스위치, 라디오 묶음, 목록 상자, 슬라이더, 표의 칸처럼 값을 가진 것에 써요. 알리기만 하니 못 고치게 막는 일은 JS 로 해요. 못 쓰는 것(aria-disabled)이 아니라 정해져 있다는 뜻이라, 초점은 그대로 가고 값도 읽혀요.',
    tips: ['글을 적는 input 과 textarea 에는 readonly 속성을 써요. 알리는 일과 막는 일을 다 해 줘요.', '체크 상자에 disabled 를 주면 폼을 보낼 때 값이 빠져요. 값은 보내고 바꾸지만 못하게 하려면 이렇게 해요.'],
    code: `<label>
  <input type="checkbox" checked aria-readonly="true">
  들고 타는 가방 (기본)
</label>
<label>
  <input type="checkbox">
  부치는 가방
</label>
<script>
  const fixed = document.querySelector('[aria-readonly="true"]');
  fixed.addEventListener('click', (e) => e.preventDefault());
</script>`,
    css: `label {
  display: flex;
  gap: 10px;
  align-items: center;
  width: 210px;
  height: 40px;
  padding: 0 12px;
  border: 1px solid #a9b2c8;
  border-radius: 8px;
}
label + label { margin-top: 6px; }
label:has([aria-readonly="true"]) {
  border-style: dashed;
  background: #e6e9f1;
  color: #3d4557;
}
input { accent-color: #3451c6; }
[aria-readonly="true"] { accent-color: #737988; }`,
    say: '들고 타는 가방 (기본), 체크 상자, 체크됨, 읽기 전용',
    attrs: [['true', '볼 수만 있고 못 고쳐요'], ['false', '고칠 수 있어요. 안 적은 것과 같아요']],
    see: ['attr-readonly', 'aria-disabled', 'vs-readonly-disabled', 'input-checkbox', 'role-grid', 'js:prevent-default'],
    kw: '리드온리 읽기 전용 수정 못하게 체크박스 고정 잠금 바꿀 수 없음 readonly 안먹힘',
  },
  {
    id: 'aria-required', name: 'aria-required', ko: '꼭 채워야 하는 칸', cat: 'aria', lv: 2, kind: 'attr',
    easy: '보내기 전에 꼭 채워야 한다고 알려요. required 를 붙일 수 없는 고르기 묶음이나 직접 만든 입력 칸에 써요.',
    pro: '알리기만 하고, 비어 있어도 보내기를 막지 않아요. input, select, textarea 에는 required 를 써요. 막는 일까지 해 주고 이 속성은 따로 안 적어도 돼요. 라디오는 하나하나가 아니라 그것을 묶은 role="radiogroup" 에 적어요. 아무것도 안 고른 채 보내면 어떻게 할지는 JS 로 정해요.',
    tips: ['별표는 낭독기에게 감춰요. 이 속성이 이미 꼭 골라야 한다고 말해 줘서 별표라는 말까지 들을 까닭이 없어요.', '별표가 무슨 뜻인지는 폼 맨 위에 한 줄로 적어요. 모두가 아는 약속은 아니에요.'],
    code: `<fieldset role="radiogroup" aria-required="true">
  <legend>자리 고르기 <span aria-hidden="true">*</span></legend>
  <label><input type="radio" name="seat" value="window"> 창가</label>
  <label><input type="radio" name="seat" value="aisle"> 통로</label>
</fieldset>`,
    css: `fieldset {
  display: flex;
  gap: 8px;
  margin: 0;
  padding: 0;
  border: 0;
}
legend {
  margin-bottom: 8px;
  padding: 0;
  font-weight: 700;
}
span { color: #b3400a; }
label {
  box-sizing: border-box;
  width: 100px;
  padding: 12px 14px;
  border: 2px solid #a9b2c8;
  border-radius: 10px;
}
label:has(:checked) { border-color: #3451c6; }
input { accent-color: #3451c6; }`,
    say: '자리 고르기, 라디오 묶음, 필수',
    attrs: [['true', '꼭 채워야 해요'], ['false', '안 채워도 돼요. 안 적은 것과 같아요']],
    see: ['attr-required', 'role-radiogroup', 'fieldset', 'input-radio', 'aria-invalid', 'css:pick-required-label'],
    kw: '리콰이어드 필수 입력 별표 꼭 적기 필수 항목 표시 라디오 필수 required 대신',
  },
  {
    id: 'aria-invalid', name: 'aria-invalid', ko: '잘못 적은 칸 알리기', cat: 'aria', lv: 2, kind: 'attr',
    easy: '적은 값이 잘못됐다고 알려요. 빨간 테두리로만 보여 주던 것을 화면 낭독기에도 들려줘요.',
    pro: '안 적으면 false 이고, 정해지지 않은 말을 적으면 true 로 쳐요. 알리기만 하므로 빨갛게 칠하기와 보내기 막기는 따로 해요. type="email" 이나 pattern 에 안 맞는 값은 브라우저가 알아서 잘못됐다고 알려요. 두 칸을 견주어야 아는 잘못처럼 브라우저가 모르는 것에 써요.',
    tips: ['아직 손대지 않은 칸에는 달지 않아요. 폼에 들어서자마자 다 틀렸다고 들려요.', '고치면 바로 false 로 돌려요. 맞게 고쳤는데도 계속 틀렸다고 읽으면 무엇이 문제인지 알 수 없어요.', '테두리 색은 CSS 에서 [aria-invalid="true"] 로 골라 칠해요. 따로 class 를 달면 둘 중 하나를 빠뜨려요.'],
    code: `<label>가는 날 <input type="date" value="2026-12-24"></label>
<label>
  오는 날
  <input type="date" value="2026-12-20" aria-invalid="true">
</label>
<script>
  const [go, back] = document.querySelectorAll('input');
  const check = () => {
    back.setAttribute('aria-invalid', back.value < go.value);
  };
  go.addEventListener('change', check);
  back.addEventListener('change', check);
</script>`,
    css: `label {
  display: flex;
  gap: 12px;
  align-items: center;
}
label + label { margin-top: 8px; }
input {
  box-sizing: border-box;
  width: 165px;
  height: 40px;
  padding: 0 10px;
  border: 2px solid #a9b2c8;
  border-radius: 8px;
  background: #fff;
  color: #26314f;
  font: inherit;
}
[aria-invalid="true"] {
  border-color: #b3400a;
  background: #ffe9dc;
}`,
    say: '오는 날, 날짜 칸, 입력 오류',
    attrs: [['true', '잘못된 값이에요'], ['false', '잘못된 것이 없어요. 안 적은 것과 같아요'], ['spelling', '맞춤법이 틀렸어요'], ['grammar', '문법이 틀렸어요']],
    see: ['aria-errormessage', 'idea-form-errors', 'aria-required', 'css:user-invalid', 'js:constraint-validation', 'js:make-validate'],
    kw: '인밸리드 오류 표시 빨간 테두리 입력 오류 검사 틀린 칸 에러 폼 유효성',
  },
  {
    id: 'aria-errormessage', name: 'aria-errormessage', ko: '잘못된 까닭 잇기', cat: 'aria', lv: 3, kind: 'attr',
    easy: '잘못 적은 칸과 그 까닭이 적힌 글을 이어요. 칸이 틀렸다고 알릴 때 왜 틀렸는지도 같이 들려요.',
    pro: '값은 오류 글이 든 요소의 id 예요. 같은 칸에 aria-invalid="true" 가 있을 때만 통해요. 값이 맞을 때는 그 글을 감춰 둬요. 늘 보이는 도움말은 aria-describedby 로, 틀렸을 때만 나오는 글은 이것으로 이어요.',
    tips: ['오류 글에는 role="alert" 도 붙여요. 글이 나타나는 때 바로 들리고, 칸으로 돌아오면 이 속성이 다시 들려줘요.', '아직 이 연결을 읽지 않는 낭독기도 있어요. 꼭 들려야 하면 aria-describedby 로 잇는 편이 널리 통해요.', '무엇이 틀렸는지만 말고 어떻게 고치는지도 적어요. 잘못된 값이에요 만으로는 고칠 수 없어요.'],
    code: `<label for="code">할인 번호</label>
<input id="code" value="12A4" aria-invalid="true" aria-errormessage="why">
<p id="why" role="alert">숫자 네 자리로 적어 주세요.</p>
<script>
  const code = document.querySelector('#code');
  const why = document.querySelector('#why');
  code.addEventListener('input', () => {
    const ok = /^\\d{4}$/.test(code.value);
    code.setAttribute('aria-invalid', !ok);
    why.hidden = ok;
  });
</script>`,
    css: `label { font-weight: 700; }
input {
  box-sizing: border-box;
  display: block;
  width: 220px;
  height: 40px;
  margin: 4px 0;
  padding: 0 12px;
  border: 2px solid #4f7a5a;
  border-radius: 8px;
  font: inherit;
}
[aria-invalid="true"] { border-color: #b3400a; }
p {
  width: 220px;
  margin: 0;
  color: #b3400a;
  font-size: 14px;
  font-weight: 700;
}`,
    say: '할인 번호, 입력 칸, 입력 오류, 숫자 네 자리로 적어 주세요.',
    attrs: [['aria-errormessage', '오류 글의 id', 'why'], ['aria-invalid', '꼭 같이. true 일 때만 오류 글을 읽어요', 'true'], ['role', '오류 글에. 나타날 때 바로 읽어요', 'alert'], ['aria-describedby', '틀리지 않아도 늘 들려줄 도움말', 'help']],
    see: ['aria-invalid', 'aria-describedby', 'idea-form-errors', 'role-alert', 'attr-pattern', 'js:constraint-validation'],
    kw: '에러 메시지 오류 문구 틀린 이유 입력 오류 안내 잘못된 까닭 폼 검사',
  },
  {
    id: 'aria-live', name: 'aria-live', ko: '바뀌면 읽어 주는 곳', cat: 'aria', lv: 2, kind: 'attr',
    easy: '초점이 다른 곳에 있어도 이 안의 글이 바뀌면 읽어 줘요. 저장했어요 같은 알림이 나타나는 자리에 붙여요.',
    pro: '안 적으면 off 예요. 처음부터 들어 있던 글은 안 읽고, 그 뒤에 바뀐 것만 읽어요. role="status" 와 role="log" 는 저절로 polite 예요. role="alert" 는 assertive 예요. 뜻이 맞는 role 이 있으면 그쪽을 써요. 초점은 옮기지 않으니 단추가 든 안내라면 대화 상자로 만들어요.',
    tips: ['상자는 비어 있더라도 처음부터 화면에 두고 글만 나중에 넣어요. 상자째 새로 끼워 넣으면 놓치는 낭독기가 있어요.', 'assertive 는 하던 말을 끊을 수 있어요. 연결이 끊겼거나 시간이 다 된 것처럼 급한 일에만 써요.', '화면에 글을 두지 않고 읽히기만 하려면 JS 의 ariaNotify() 가 있어요. 2026년에 세 브라우저가 다 지원하게 됐어요.'],
    code: `<p aria-live="polite">제주행 탑승구는 7번이에요.</p>
<button type="button">다음 소식</button>
<script>
  const news = [
    '부산행은 10분 늦게 떠나요.',
    '강릉행 탑승을 시작했어요.',
    '제주행 탑승구는 7번이에요.',
  ];
  const board = document.querySelector('p');
  document.querySelector('button').addEventListener('click', () => {
    news.push(news.shift());
    board.textContent = news.at(-1);
  });
</script>`,
    css: `p {
  box-sizing: border-box;
  width: 250px;
  margin: 0 0 10px;
  padding: 14px 12px;
  border-radius: 8px;
  background: #26314f;
  color: #ffd65a;
  font-weight: 700;
  text-align: center;
}
button {
  height: 40px;
  padding: 0 14px;
  border: 1px solid #a9b2c8;
  border-radius: 8px;
  background: #fff;
  color: #26314f;
  font: inherit;
}`,
    say: '제주행 탑승구는 7번이에요.',
    attrs: [['polite', '하던 말이 끝나면 읽어요. 거의 이것을 써요'], ['assertive', '급한 소식으로 쳐요. 하던 말을 끊고 읽기도 해요'], ['off', '바뀌어도 읽지 않아요. 안 적은 것과 같아요']],
    see: ['role-status', 'role-alert', 'role-log', 'aria-atomic', 'aria-relevant', 'output', 'js:make-toast'],
    kw: '라이브 리전 알림 읽어 주기 토스트 실시간 저장했어요 폴라이트 안 읽어요 ariaNotify',
  },
  {
    id: 'aria-atomic', name: 'aria-atomic', ko: '통째로 읽게 하기', cat: 'aria', lv: 3, kind: 'attr',
    easy: '글이 조금만 바뀌어도 그 자리의 글을 처음부터 다시 읽게 해요. 숫자 하나만 바뀌는 글에 써요.',
    pro: 'aria-live 를 적은 상자에 같이 적어요. 안 적으면 false 이고 바뀐 조각만 읽어요. true 면 상자의 이름까지 함께 통째로 읽어요. role="status" 와 role="alert" 는 저절로 true 예요. role="log" 는 false 예요.',
    tips: ['안 적으면 23 이라고만 들려서 무엇이 23 인지 알 수 없어요. 숫자만 따로 감싸 바꾸는 코드에서 자주 빠뜨려요.', '대화처럼 새 줄이 쌓이는 곳에는 쓰지 않아요. 한 줄이 올 때마다 지난 말까지 다시 다 읽어요.'],
    code: `<div class="heat">
  <button type="button" value="-1" aria-label="낮추기">−</button>
  <p aria-live="polite" aria-atomic="true">방 온도 <b>22</b>도</p>
  <button type="button" value="1" aria-label="높이기">+</button>
</div>
<script>
  let temp = 22;
  document.querySelector('.heat').addEventListener('click', (e) => {
    temp += Number(e.target.value ?? 0);
    document.querySelector('b').textContent = temp;
  });
</script>`,
    css: `.heat {
  display: flex;
  gap: 12px;
  align-items: center;
}
p {
  box-sizing: border-box;
  width: 96px;
  height: 96px;
  margin: 0;
  padding: 14px 8px 0;
  border: 6px solid #ffd65a;
  border-radius: 50%;
  font-size: 14px;
  line-height: 1.3;
  text-align: center;
}
b { font-size: 28px; }
button {
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: #3451c6;
  color: #fff;
  font: 700 22px/1 sans-serif;
}`,
    say: '방 온도 22도',
    attrs: [['true', '조금만 바뀌어도 통째로 읽어요'], ['false', '바뀐 조각만 읽어요. 안 적은 것과 같아요']],
    see: ['aria-live', 'aria-relevant', 'role-status', 'role-timer', 'role-log', 'output'],
    kw: '아토믹 전체 읽기 숫자만 읽어요 라이브 리전 통째 다시 읽기 온도 개수 알림',
  },
  {
    id: 'aria-relevant', name: 'aria-relevant', ko: '읽어 줄 변화 고르기', cat: 'aria', lv: 3, kind: 'attr',
    easy: '바뀌면 읽어 주는 곳에서 어떤 변화를 읽을지 골라요. 새로 생긴 줄만 읽고 고친 글은 넘어가게 할 수 있어요.',
    pro: '값을 띄어서 여럿 적어요. 안 적으면 additions text 라서 새로 생긴 것과 바뀐 글을 읽고, 지워진 것은 안 읽어요. aria-live 가 있는 곳에서만 뜻이 있어요. 낭독기에 부탁하는 것이라 꼭 지켜진다고 볼 수는 없어요.',
    tips: ['거의 안 적어도 돼요. 시간 표시가 자꾸 바뀌어 같은 줄을 되풀이해 읽을 때 additions 만 남겨요.', 'removals 는 지켜 주는 낭독기가 드물어요. 사라진 것을 꼭 알리려면 나래 님이 나갔어요 처럼 글로 적어요.'],
    code: `<ul aria-live="polite" aria-relevant="additions">
  <li>나래 님이 들어왔어요. <small>1분 전</small></li>
  <li>하늘 님이 들어왔어요. <small>방금</small></li>
</ul>
<button type="button">다음 사람</button>
<script>
  const list = document.querySelector('ul');
  const names = ['여름', '가람', '봄', '나래', '하늘'];
  document.querySelector('button').addEventListener('click', () => {
    const [old, last] = list.children;
    const row = last.cloneNode(true);
    names.push(names.shift());
    row.firstChild.data = \`\${names.at(-1)} 님이 들어왔어요. \`;
    last.lastElementChild.textContent = '1분 전';
    old.remove();
    list.append(row);
  });
</script>`,
    css: `ul {
  width: 240px;
  margin: 0 0 10px;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 7px 10px;
  border-left: 4px solid #a9b2c8;
  font-size: 14px;
}
li:last-child {
  border-color: #3451c6;
  font-weight: 700;
}
button {
  height: 40px;
  padding: 0 14px;
  border: 1px solid #a9b2c8;
  border-radius: 8px;
  background: #fff;
  color: #26314f;
  font: inherit;
}`,
    say: '하늘 님이 들어왔어요. 방금',
    attrs: [['additions', '새로 생긴 요소'], ['text', '안에서 바뀐 글'], ['removals', '지워진 요소와 글'], ['all', '셋 다']],
    see: ['aria-live', 'aria-atomic', 'aria-busy', 'role-log', 'role-feed', 'js:append'],
    kw: '렐러번트 라이브 리전 새 글만 읽기 지워진 것 추가된 것 채팅 시간 바뀔 때마다 읽어요',
  },
  {
    id: 'aria-busy', name: 'aria-busy', ko: '바꾸는 중이라 알리기', cat: 'aria', lv: 3, kind: 'attr',
    easy: '이 부분을 아직 채우는 중이니 조금 기다리라고 알려요. 불러오기 시작할 때 true, 다 채우면 false 로 바꿔요.',
    pro: '안 적으면 false 예요. 여러 조각을 차례로 넣을 때, 첫 조각을 넣기 전에 켜고 마지막 조각을 넣은 뒤에 꺼요. 그사이 낭독기는 바뀐 것을 모아 두었다가 false 가 되면 한 번에 읽을 수 있어요. 기다릴지는 낭독기가 정해요. 표준은 그래도 된다고만 말해요.',
    tips: ['오류가 나도 꼭 false 로 돌려요. true 로 남으면 그 안을 건너뛰는 낭독기가 있어요.', '이것을 읽어 주지 않는 낭독기도 많아요. 오래 걸리면 불러오는 중이라는 글도 화면에 보여 줘요.'],
    code: `<section aria-label="제주 날씨" aria-live="polite" aria-busy="true">
  <p></p>
  <p></p>
</section>
<script>
  const card = document.querySelector('section');
  const [sky, temp] = card.children;
  setTimeout(() => {
    sky.textContent = '맑음';
    temp.textContent = '18도';
    card.setAttribute('aria-busy', false);
  }, 3000);
</script>`,
    css: `section {
  box-sizing: border-box;
  width: 220px;
  height: 92px;
  padding: 16px 16px 16px 78px;
  border-radius: 14px;
  background: radial-gradient(circle at 42px, #ffd65a 23px, #0000 24px) #eef0ff;
}
p {
  height: 24px;
  margin: 0 0 10px;
  font-size: 18px;
  line-height: 24px;
}
p + p { width: 60%; }
[aria-busy="true"] {
  background: radial-gradient(circle at 42px, #c4cbdc 23px, #0000 24px) #eceff5;
}
[aria-busy="true"] p {
  border-radius: 6px;
  background: #c4cbdc;
}`,
    say: '제주 날씨, 영역, 작업 중',
    attrs: [['true', '지금 채우는 중이에요'], ['false', '다 됐어요. 안 적은 것과 같아요']],
    see: ['aria-live', 'role-progressbar', 'role-feed', 'progress', 'js:make-load-more', 'js:fetch'],
    kw: '비지 로딩 중 불러오는 중 스켈레톤 뼈대 화면 기다리기 회색 자리 표시 loading',
  },
  {
    id: 'aria-modal', name: 'aria-modal', ko: '뒤가 막힌 창 알리기', cat: 'aria', lv: 3, kind: 'attr',
    easy: '이 창이 떠 있는 동안 뒤쪽은 쓸 수 없다고 알려요. 이것을 보고 창 안에만 머무는 화면 낭독기가 있어요.',
    pro: 'role 이 dialog 나 alertdialog 인 것에만 써요. 알리기만 할 뿐 뒤를 막지는 않아요. 뒤를 inert 로 막고, 초점을 창 안으로 옮기고, Esc 로 닫히게 하는 일은 직접 해요. 닫은 뒤에는 초점을 눌렀던 단추로 돌려놔요. dialog 요소를 showModal() 로 열면 브라우저가 이 일을 다 해 줘서 이 속성도 안 적어요.',
    tips: ['새로 만든다면 showModal() 로 여는 dialog 가 먼저예요. 이것은 이미 div 로 만든 창을 고칠 때 써요.', '닫는 단추는 꼭 창 안에 둬요. 밖에 두면 뒤가 막혀서 나갈 길이 없어요.', '뒤를 그대로 쓸 수 있는 안내 창에는 적지 않아요. 낭독기를 쓰는 사람만 뒤로 못 가게 돼요.'],
    code: `<main inert><button type="button">여행 기록 저장</button></main>
<div role="dialog" aria-modal="true" aria-labelledby="done">
  <p id="done">저장했어요</p>
  <button type="button">닫기</button>
</div>
<script>
  const box = document.querySelector('[role="dialog"]');
  const [save, close] = document.querySelectorAll('button');
  const toggle = (on) => {
    box.hidden = !on;
    save.parentElement.inert = on;
    (on ? close : save).focus();
  };
  save.addEventListener('click', () => toggle(true));
  close.addEventListener('click', () => toggle(false));
  box.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggle(false);
  });
</script>`,
    css: `main {
  box-sizing: border-box;
  width: 236px;
  height: 108px;
  padding: 10px;
  border: 2px solid #a9b2c8;
  border-radius: 10px;
}
main[inert] {
  background: #c9cedb;
  opacity: 0.55;
}
button {
  height: 40px;
  padding: 0 16px;
  border: 0;
  border-radius: 8px;
  background: #3451c6;
  color: #fff;
  font: inherit;
}
[role="dialog"] {
  position: relative;
  box-sizing: border-box;
  width: 170px;
  margin: -98px 0 0 54px;
  padding: 10px 14px;
  border-radius: 12px;
  background: #fff;
  color: #26314f;
  box-shadow: 0 6px 20px #26314f66;
  text-align: center;
}
p {
  margin: 0 0 8px;
  font-weight: 700;
}`,
    say: '저장했어요, 대화 상자',
    attrs: [['aria-modal', '뒤가 막혔는지', 'true · false'], ['role', '이 둘에만 써요', 'dialog · alertdialog'], ['inert', '뒤쪽 상자에 적어요. 정말로 막는 것은 이쪽']],
    see: ['dialog', 'role-dialog', 'role-alertdialog', 'attr-inert', 'js:dialog-show-modal', 'make-modal'],
    kw: '모달 팝업 레이어 창 뒤 막기 초점 가두기 포커스 트랩 배경 못 누르게',
  },
  {
    id: 'aria-activedescendant', name: 'aria-activedescendant', ko: '초점은 둔 채 가리키기', cat: 'aria', lv: 3, kind: 'attr',
    easy: '초점은 바깥 상자에 둔 채, 안에 든 것 가운데 지금 어느 것에 와 있는지 알려요. 화살표로 고르는 목록에 써요.',
    pro: '값은 지금 가리키는 것의 id 하나예요. 초점을 받는 상자에 적고, 화살표를 누를 때마다 JS 로 바꿔요. 가리키는 것은 그 상자 안에 있거나 aria-owns 나 aria-controls 로 이어져 있어야 해요. 진짜 초점은 바깥에 있어서 :focus 로는 안 골라지니, 지금 것의 꾸밈도 따로 줘요.',
    tips: ['글자를 적으면서 목록을 고르는 칸처럼 초점을 옮길 수 없을 때 써요. 옮길 수 있으면 tabindex 를 0 과 -1 로 바꾸는 쪽이 쉬워요.', '목록이 길면 가리키는 것이 화면 밖에 있을 수 있어요. scrollIntoView() 로 보이게 굴려 줘요.', '목록을 다시 그렸으면 이 값도 다시 적어요. 없어진 id 를 가리키면 아무것도 안 들려요.'],
    code: `<ul role="listbox" tabindex="0" aria-label="도시" aria-activedescendant="c2">
  <li role="option" id="c1" aria-selected="false">서울</li>
  <li role="option" id="c2" aria-selected="true">부산</li>
  <li role="option" id="c3" aria-selected="false">제주</li>
</ul>
<script>
  const list = document.querySelector('ul');
  const items = list.querySelectorAll('li');
  const point = (now) => {
    items.forEach((item) => item.setAttribute('aria-selected', item === now));
    list.setAttribute('aria-activedescendant', now.id);
  };
  items.forEach((item) => item.addEventListener('click', () => point(item)));
  list.addEventListener('keydown', (e) => {
    const now = list.querySelector('[aria-selected="true"]');
    if (e.key === 'ArrowDown') point(now.nextElementSibling ?? now);
    if (e.key === 'ArrowUp') point(now.previousElementSibling ?? now);
    if (e.key.startsWith('Arrow')) e.preventDefault();
  });
</script>`,
    css: `ul {
  width: 200px;
  margin: 0;
  padding: 4px;
  border: 3px solid #3451c6;
  border-radius: 12px;
  list-style: none;
}
ul:focus {
  outline: 4px solid #a3b8f8;
}
li {
  padding: 4px 12px;
  border-radius: 6px;
}
[aria-selected="true"] {
  background: #ffd65a;
  color: #26314f;
  font-weight: 700;
}`,
    say: '부산, 선택됨, 3개 중 2번째',
    attrs: [['aria-activedescendant', '지금 가리키는 것의 id 하나', 'c2'], ['tabindex', '초점은 바깥 상자만 받아요', '0'], ['id', '가리킬 것마다 하나씩', 'c1']],
    see: ['role-listbox', 'role-combobox', 'aria-selected', 'attr-tabindex', 'js:make-autocomplete', 'js:event-keydown'],
    kw: '액티브디센던트 화살표로 고르기 키보드 목록 초점 안 옮기고 자동완성 목록 콤보박스 포커스',
  },
  {
    id: 'aria-owns', name: 'aria-owns', ko: '떨어진 것을 자식으로', cat: 'aria', lv: 3, kind: 'attr',
    easy: '코드에서는 바깥에 있지만 뜻으로는 안에 든 것을 이어 줘요. 화면 낭독기가 그것까지 한 묶음으로 읽어요.',
    pro: 'id 를 띄어 여럿 적으면, 원래 있던 자식 다음에 적은 차례대로 붙어요. 한 요소의 주인은 하나뿐이에요. 서로가 서로의 자식이 되게 이으면 안 돼요. 화면에 놓인 자리와 Tab 으로 가는 차례는 그대로예요. 감춘 요소는 이어도 나타나지 않아요. 코드에서 안으로 옮길 수 있으면 그렇게 하고 이것은 쓰지 않아요.',
    tips: ['자리만 떨어져 보이게 하려는 것이라면 CSS 로 옮겨요. 코드에서 안에 있으면 이을 것이 없어요.', '들리는 차례와 보이는 차례가 달라지지 않게 해요. 화면을 보면서 듣는 사람은 읽는 곳을 놓쳐요.'],
    code: `<div class="plan">
  <ul aria-label="첫날 일정" aria-owns="late">
    <li>10시 폭포</li>
    <li>14시 오름</li>
  </ul>
  <div role="listitem" id="late">18시 바다</div>
</div>`,
    css: `.plan {
  display: flex;
  gap: 34px;
  align-items: center;
}
ul {
  margin: 0;
  padding: 10px 14px 10px 30px;
  border: 2px solid #3451c6;
  border-radius: 10px;
  line-height: 1.9;
}
#late {
  position: relative;
  padding: 10px 12px;
  border: 2px dashed #3451c6;
  border-radius: 10px;
}
#late::before {
  content: '';
  position: absolute;
  top: 50%;
  right: 100%;
  width: 34px;
  border-top: 2px dashed #3451c6;
}`,
    say: '첫날 일정, 목록, 3개 항목',
    attrs: [['aria-owns', '자식으로 삼을 것의 id. 띄어서 여럿', 'late'], ['id', '떨어져 있는 것에 붙여요', 'late'], ['role', '안에 있었다면 가졌을 역할', 'listitem']],
    see: ['aria-controls', 'aria-activedescendant', 'role-list', 'role-tree', 'ul', 'idea-focus-order'],
    kw: '오운즈 부모 자식 관계 떨어진 요소 묶기 트리 포털 코드 차례 소속',
  },
  {
    id: 'aria-autocomplete', name: 'aria-autocomplete', ko: '채워 주는 방식 알리기', cat: 'aria', lv: 3, kind: 'attr',
    easy: '글자를 적으면 어떤 도움이 나오는지 알려요. 고를 목록이 뜨는지, 칸 안에 나머지 글자가 채워지는지를 적어요.',
    pro: 'combobox, textbox, searchbox 역할에 쓰고, 안 적으면 none 이에요. list 나 both 라면 떠오른 목록을 aria-controls 로 이어요. 떠 있는지는 aria-expanded 로 알려요. 목록을 거르고 띄우는 일은 JS 가 해요. 이름이 비슷한 autocomplete 속성은 브라우저가 전에 적은 값을 채워 주게 하는 다른 속성이에요.',
    tips: ['고를 것이 정해져 있으면 input 의 list 와 datalist 부터 써 봐요. JS 없이 목록이 떠요.', '이 역할은 화살표로 목록을 오가고 Enter 로 고르는 것까지 약속해요. 다 갖춘 코드는 함께 보기에 이어 뒀어요.', 'list 라고 적었으면 고르기 전에는 적던 글을 바꾸지 않아요. 글자가 멋대로 바뀌면 지우고 다시 적게 돼요.'],
    code: `<label for="city">도시</label>
<input id="city" role="combobox" value="제" autocomplete="off"
  aria-autocomplete="list" aria-expanded="true" aria-controls="cities">
<ul role="listbox" id="cities" aria-label="도시">
  <li role="option">제주</li>
  <li role="option">제천</li>
  <li role="option" hidden>전주</li>
</ul>
<script>
  const city = document.querySelector('#city');
  const items = [...document.querySelectorAll('li')];
  city.addEventListener('input', () => {
    items.forEach((item) => {
      item.hidden = !item.textContent.startsWith(city.value);
    });
    city.setAttribute('aria-expanded', items.some((item) => !item.hidden));
  });
</script>`,
    css: `label { font-weight: 700; }
input {
  box-sizing: border-box;
  width: 160px;
  height: 36px;
  margin-left: 8px;
  padding: 0 12px;
  border: 2px solid #3451c6;
  border-radius: 8px;
  font: inherit;
}
ul {
  width: 156px;
  margin: 4px 0 0 41px;
  padding: 0;
  border: 1px solid #a9b2c8;
  border-radius: 8px;
  box-shadow: 0 4px 12px #26314f33;
  list-style: none;
}
[aria-expanded="false"] + ul { display: none; }
li { padding: 4px 12px; }
li::first-letter {
  color: #3451c6;
  font-weight: 700;
}`,
    say: '도시, 콤보 상자, 자동 완성',
    attrs: [['list', '맞는 것을 모아 목록으로 띄워요'], ['inline', '칸 안에 나머지 글자를 미리 채워요'], ['both', '목록도 띄우고 칸도 채워요'], ['none', '아무 도움도 없어요. 안 적은 것과 같아요']],
    see: ['role-combobox', 'aria-controls', 'attr-autocomplete', 'attr-list', 'datalist', 'js:make-autocomplete'],
    kw: '오토컴플리트 자동완성 추천 검색어 콤보박스 목록 뜨는 칸 미리 채우기 autocomplete 차이',
  },
  {
    id: 'aria-multiline', name: 'aria-multiline', ko: '여러 줄 적는 칸', cat: 'aria', lv: 3, kind: 'attr',
    easy: '직접 만든 글 칸에 여러 줄을 적을 수 있다고 알려요. Enter 를 누르면 보내지지 않고 줄이 바뀐다는 뜻이에요.',
    pro: 'role 이 textbox 나 searchbox 인 것에만 써요. 표준에서는 안 적으면 false, 곧 한 줄 칸이에요. 그런데 크롬은 contenteditable 이면 여러 줄 칸이라고 알려서, 한 줄짜리에도 false 를 적어 둬요. 알리기만 하니 Enter 로 정말 줄이 바뀌는지는 따로 챙겨요. 글만 적는 칸이라면 textarea 가 먼저예요. 역할과 이 상태가 저절로 붙고 폼으로도 보내져요.',
    tips: ['textarea 로 안 되는 칸에만 contenteditable 과 같이 써요. 굵은 글씨나 사진을 섞어 적는 편집기가 그래요.', 'label 의 for 로는 이런 칸과 이어지지 않아요. 이름은 aria-labelledby 나 aria-label 로 붙여요.', '폼을 보낼 때 이 칸의 글은 빠져요. 보내기 전에 숨은 input 으로 옮겨 담아요.'],
    code: `<p id="title">여행 이야기</p>
<div class="note" role="textbox" aria-multiline="true"
  aria-labelledby="title" contenteditable="true">
  <p>제주에서 <b>바다</b>를 봤어요.</p>
  <p>바람이 많이 불었어요.</p>
</div>`,
    css: `#title {
  margin: 0 0 4px;
  font-weight: 700;
}
.note {
  box-sizing: border-box;
  width: 230px;
  min-height: 72px;
  padding: 0 12px;
  border: 2px solid #3451c6;
  border-radius: 8px;
  background: repeating-linear-gradient(#0000 0 32px, #a3b8f8 32px 33px);
}
.note p {
  margin: 0;
  line-height: 33px;
}`,
    say: '여행 이야기, 입력 칸, 여러 줄',
    attrs: [['aria-multiline', '여러 줄인지', 'true · false'], ['role', '직접 만든 글 칸', 'textbox'], ['contenteditable', '글을 적을 수 있게 해요', 'true']],
    see: ['textarea', 'role-textbox', 'attr-contenteditable', 'aria-placeholder', 'vs-input-textarea', 'aria-labelledby'],
    kw: '멀티라인 여러줄 입력 줄바꿈 편집기 에디터 글쓰기 칸 엔터',
  },
  {
    id: 'aria-multiselectable', name: 'aria-multiselectable', ko: '여럿 고를 수 있는지', cat: 'aria', lv: 3, kind: 'attr',
    easy: '직접 만든 목록에서 하나만이 아니라 여럿을 고를 수 있다고 알려요. 묶음 전체에 한 번만 적어요.',
    pro: 'listbox, grid, tree, tablist 처럼 안의 것을 고르는 역할에 써요. 안 적으면 하나만 고르는 묶음이에요. 고를 수 있는 것마다 aria-selected 를 true 나 false 로 다 적어 둬요. 실제로 여럿이 골라지게 하는 일은 JS 가 해요. select multiple 은 브라우저가 알아서 알려 줘요.',
    tips: ['몇 개 안 되면 체크 상자를 늘어놓는 쪽이 만들기도 쓰기도 쉬워요.', '화살표로는 자리만 옮기고, 고르고 푸는 것은 스페이스로 해요. 옮길 때마다 골라지면 여럿을 고를 수 없어요.'],
    code: `<ul role="listbox" aria-label="준비물" aria-multiselectable="true"
  aria-orientation="horizontal">
  <li role="option" aria-selected="true" tabindex="0">우산</li>
  <li role="option" aria-selected="false" tabindex="-1">모자</li>
  <li role="option" aria-selected="true" tabindex="-1">물병</li>
</ul>
<script>
  document.querySelectorAll('li').forEach((item) => {
    const flip = () => {
      item.setAttribute('aria-selected', item.ariaSelected === 'false');
    };
    item.addEventListener('click', flip);
    item.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') item.nextElementSibling?.focus();
      if (e.key === 'ArrowLeft') item.previousElementSibling?.focus();
      if (e.key === ' ') flip();
    });
  });
</script>`,
    css: `ul {
  display: flex;
  gap: 8px;
  margin: 0;
  padding: 4px;
  list-style: none;
}
li {
  display: grid;
  gap: 6px;
  width: 64px;
  padding: 12px 0;
  border: 2px solid #a9b2c8;
  border-radius: 12px;
  text-align: center;
}
li::before {
  content: '+' / '';
  width: 26px;
  height: 26px;
  margin: 0 auto;
  border-radius: 50%;
  background: #e6e9f1;
  color: #4d566b;
  line-height: 26px;
}
[aria-selected="true"] { border-color: #3451c6; }
[aria-selected="true"]::before {
  content: '✓' / '';
  background: #3451c6;
  color: #fff;
}`,
    say: '준비물, 목록 상자, 다중 선택',
    attrs: [['aria-multiselectable', '여럿 고를 수 있는지', 'true · false'], ['role', '고르는 묶음', 'listbox · grid · tree'], ['aria-selected', '안에 든 것마다 골랐는지', 'true · false']],
    see: ['aria-selected', 'role-listbox', 'attr-multiple', 'input-checkbox', 'aria-orientation', 'role-grid'],
    kw: '멀티셀렉트 다중 선택 여러 개 고르기 중복 선택 복수 선택 목록 상자',
  },
  {
    id: 'aria-orientation', name: 'aria-orientation', ko: '가로인지 세로인지', cat: 'aria', lv: 3, kind: 'attr',
    easy: '가로로 늘어놓았는지 세로로 늘어놓았는지 알려요. 어느 화살표 키로 옮겨 다닐지 짐작할 수 있어요.',
    pro: '안 적었을 때의 방향은 역할마다 달라요. 도구 모음, 탭 줄, 슬라이더, 구분선은 가로이고, 목록 상자, 메뉴, 나무 목록은 세로예요. 이와 다르게 놓았을 때만 적으면 돼요. 알리기만 하므로 놓는 방향은 CSS 로, 화살표 키는 JS 로 같이 맞춰요.',
    tips: ['세로로 세웠으면 왼쪽 오른쪽이 아니라 위아래 화살표로 옮기게 해요. 말과 키가 다르면 더 헷갈려요.', '세로 슬라이더는 만들 필요가 없어요. input type="range" 에 writing-mode: vertical-lr 을 주면 세로로 서요.', '화면이 좁아져 세로줄이 가로줄로 바뀌면 이 값과 화살표 키도 JS 로 바꿔 줘요.'],
    code: `<div class="edit">
  <div role="toolbar" aria-label="사진 고치기" aria-orientation="vertical">
    <button type="button" value="brightness(1.3)">밝게</button>
    <button type="button" value="grayscale(1)">흑백</button>
    <button type="button" value="none">처음</button>
  </div>
  <img src="mountain.svg" alt="산과 해" width="160">
</div>
<script>
  const tools = [...document.querySelectorAll('button')];
  const photo = document.querySelector('img');
  tools.forEach((tool, i) => {
    tool.tabIndex = i ? -1 : 0;
    tool.addEventListener('click', () => { photo.style.filter = tool.value; });
    tool.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') tools[i + 1]?.focus();
      if (e.key === 'ArrowUp') tools[i - 1]?.focus();
    });
  });
</script>`,
    css: `.edit {
  display: flex;
  gap: 8px;
}
[role="toolbar"] {
  display: grid;
  gap: 4px;
}
button {
  width: 60px;
  height: 32px;
  border: 0;
  border-radius: 8px;
  background: #3451c6;
  color: #fff;
  font: 700 14px sans-serif;
}
img { border-radius: 8px; }`,
    say: '사진 고치기, 도구 모음, 세로',
    attrs: [['horizontal', '가로로 늘어놓았어요'], ['vertical', '세로로 늘어놓았어요']],
    see: ['role-toolbar', 'role-tablist', 'role-separator', 'role-slider', 'css:writing-mode', 'js:event-keydown'],
    kw: '오리엔테이션 가로 세로 방향 화살표 키 세로 탭 세로 메뉴 세로 슬라이더',
  },
  {
    id: 'aria-placeholder', name: 'aria-placeholder', ko: '빈칸의 본보기 글', cat: 'aria', lv: 3, kind: 'attr',
    easy: '직접 만든 글 칸이 비었을 때 보여 주는 본보기 글을 화면 낭독기에도 알려요. 무엇을 적을지 짧게 귀띔해요.',
    pro: 'role 이 textbox 나 searchbox 인 것에 써요. 이것만 적으면 화면에는 안 보여서, 같은 글을 빈칸에 직접 그려요. CSS 의 attr() 로 이 값을 가져다 쓰면 한 번만 적어도 돼요. input 과 textarea 에는 placeholder 를 쓰고, 둘을 같이 적지 않아요. 이름표를 대신하지는 못해요.',
    tips: ['contenteditable 은 글을 다 지워도 br 하나가 남아서 :empty 에 안 걸려요. 글이 없으면 속을 비워 줘요.', '그려 넣은 글을 낭독기가 한 번 더 읽지 않게, content 에서 / 뒤에 빈 글을 적어요.'],
    code: `<p id="name">소감</p>
<div class="box" role="textbox" contenteditable="true"
  aria-multiline="false" aria-labelledby="name"
  aria-placeholder="바다가 예뻤어요"></div>
<script>
  const box = document.querySelector('.box');
  box.addEventListener('input', () => {
    if (!box.textContent) box.replaceChildren();
  });
  box.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') e.preventDefault();
  });
</script>`,
    css: `#name {
  margin: 0 0 6px;
  font-weight: 700;
}
.box {
  box-sizing: border-box;
  width: 230px;
  min-height: 44px;
  padding: 8px 4px;
  border-bottom: 3px solid #3451c6;
  font-size: 18px;
}
.box:empty::before {
  content: attr(aria-placeholder) / '';
  color: #5f687c;
  font-style: italic;
}`,
    say: '소감, 입력 칸, 바다가 예뻤어요',
    attrs: [['aria-placeholder', '본보기 글', '바다가 예뻤어요'], ['role', '직접 만든 글 칸', 'textbox'], ['placeholder', 'input 과 textarea 에는 이쪽이 먼저예요', '바다가 예뻤어요']],
    see: ['attr-placeholder', 'role-textbox', 'attr-contenteditable', 'aria-multiline', 'css:fn-attr', 'vs-placeholder-label'],
    kw: '플레이스홀더 힌트 글 빈 칸 안내 흐린 글씨 contenteditable 본보기 편집 칸',
  },
  {
    id: 'aria-level', name: 'aria-level', ko: '몇 단계인지 알리기', cat: 'aria', lv: 3, kind: 'attr',
    easy: '제목이 몇 단계인지, 나무 목록에서 얼마나 깊은 곳에 있는지를 숫자로 알려요. 1 이 맨 위예요.',
    pro: '1 이상의 정수를 heading, treeitem, row 역할에 적어요. 묶음이 아니라 안에 든 것 하나하나에 적어요. 제목은 h1 에서 h6 까지가 먼저이고, 태그를 못 바꿀 때만 role="heading" 과 같이 써요. 나무 목록은 group 으로 겹쳐 두면 브라우저가 깊이를 세어 주니, 납작하게 늘어놓았을 때 적어요.',
    tips: ['제목에 7 이상은 적지 않아요. 2단계 제목으로 잘못 읽는 낭독기가 있어요.', '들여쓰기를 이 숫자로 정하면 편해요. CSS 에서 [aria-level="2"] 로 골라 왼쪽을 띄워요.'],
    code: `<ul role="tree" aria-label="사진첩">
  <li role="treeitem" aria-level="1">2026년</li>
  <li role="treeitem" aria-level="2">제주</li>
  <li role="treeitem" aria-level="3">바다</li>
  <li role="treeitem" aria-level="3">오름</li>
</ul>
<script>
  const items = [...document.querySelectorAll('[role="treeitem"]')];
  items.forEach((item, i) => {
    item.tabIndex = i ? -1 : 0;
    item.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') items[i + 1]?.focus();
      if (e.key === 'ArrowUp') items[i - 1]?.focus();
    });
  });
</script>`,
    css: `ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  width: 190px;
  padding: 2px 0;
}
li::before {
  content: '' / '';
  display: inline-block;
  width: 14px;
  height: 14px;
  margin-right: 8px;
  border-radius: 3px;
  background: #3451c6;
}
[aria-level="1"] { font-weight: 700; }
[aria-level="2"] { margin-left: 24px; }
[aria-level="3"] { margin-left: 48px; }
[aria-level="2"]::before { background: #a3b8f8; }
[aria-level="3"]::before {
  border-radius: 50%;
  background: #ffd65a;
}`,
    say: '제주, 나무 목록 항목, 2단계',
    attrs: [['aria-level', '몇 단계인지. 1 부터', '1 · 2 · 3'], ['role', '어떤 것의 단계인지', 'heading · treeitem · row'], ['aria-expanded', '펼치고 접을 수 있는 항목이라면', 'true · false']],
    see: ['role-heading', 'role-tree', 'h1', 'idea-heading-structure', 'aria-posinset', 'ul'],
    kw: '레벨 제목 단계 깊이 나무 목록 트리 들여쓰기 h7 폴더 계층',
  },
  {
    id: 'aria-posinset', name: 'aria-posinset · aria-setsize', ko: '몇 개 중 몇 번째', cat: 'aria', lv: 3, kind: 'attr',
    easy: '전체 몇 개 가운데 몇 번째인지 알려요. 사진이나 글을 조금씩 불러와서 화면에 일부만 있을 때 써요.',
    pro: 'aria-posinset 은 1 부터 세는 자리이고 aria-setsize 는 전체 개수예요. 묶음이 아니라 안에 든 것 하나하나에 둘을 같이 적어요. 모두 코드에 있으면 브라우저가 세어 주니 적지 않아요. 전체가 몇 개인지 모르면 aria-setsize 에 -1 을 적어요. li, option, tab, treeitem, article 같은 것에 쓸 수 있어요.',
    tips: ['aria-setsize 에는 지금 불러온 개수가 아니라 전체 개수를 적어요. 3개 중 1번째로 들리면 그것이 다인 줄 알아요.', '중간에 하나를 끼워 넣거나 지우면 뒤의 번호도 다시 매겨요.', '아래로 내릴수록 글이 이어지는 화면은 article 마다 이 둘을 적고 role="feed" 로 묶어요.'],
    code: `<ul role="list" aria-label="제주 사진">
  <li aria-posinset="5" aria-setsize="24">
    <img src="weather.svg" alt="해와 구름">
  </li>
  <li aria-posinset="6" aria-setsize="24">
    <img src="mountain.svg" alt="산과 해">
  </li>
  <li aria-posinset="7" aria-setsize="24">
    <img src="night.svg" alt="밤하늘">
  </li>
</ul>`,
    css: `ul {
  display: flex;
  gap: 6px;
  width: max-content;
  margin: 0;
  padding: 10px;
  border-radius: 10px;
  background: #26314f;
  list-style: none;
}
li {
  color: #fff;
  font-size: 13px;
  text-align: center;
}
li::after {
  content: attr(aria-posinset) ' / ' attr(aria-setsize) / '';
}
img {
  display: block;
  width: 70px;
  height: 56px;
  margin-bottom: 4px;
  border-radius: 4px;
  object-fit: cover;
  object-position: 80% 15%;
}`,
    say: '산과 해, 그림, 24개 중 6번째',
    attrs: [['aria-posinset', '몇 번째인지. 1 부터', '6'], ['aria-setsize', '전체 몇 개인지. 모르면 -1', '24']],
    see: ['aria-rowcount', 'aria-level', 'role-feed', 'role-list', 'li', 'js:make-load-more'],
    kw: '포즈인셋 셋사이즈 순서 번호 개수 무한 스크롤 더 보기 사진첩 몇번째 전체 개수',
  },
  {
    id: 'aria-rowcount', name: 'aria-rowcount · aria-rowindex', ko: '표의 몇째 줄인지', cat: 'aria', lv: 3, kind: 'attr',
    easy: '긴 표에서 일부 줄만 화면에 있을 때, 전체가 몇 줄이고 지금 줄이 몇째인지 알려요.',
    pro: 'aria-rowcount 는 표에, aria-rowindex 는 줄(tr)마다 적어요. 번호는 1 부터이고 머리 줄도 한 줄로 쳐요. 아래로 갈수록 커져야 하고 사이가 비어도 괜찮아요. 전체가 몇 줄인지 모르면 aria-rowcount 에 -1 을 적어요. 모든 줄이 코드에 있으면 브라우저가 세어 주니 둘 다 적지 않아요.',
    tips: ['스크롤할 때 보이는 줄만 갈아 끼우는 표에 필요해요. 줄을 바꿀 때 번호도 같이 바꿔요.', '휴대폰에는 이 번호를 안 읽는 낭독기가 많아요. 전체가 얼마나 되는지 caption 에 글로도 적어요.'],
    code: `<table aria-rowcount="366">
  <caption>서울 기온 (365일)</caption>
  <tr aria-rowindex="1"><th scope="col">날짜</th><th scope="col">기온</th></tr>
  <tr aria-rowindex="358"><td>12월 23일</td><td>-2도</td></tr>
  <tr aria-rowindex="359"><td>12월 24일</td><td>1도</td></tr>
</table>`,
    css: `table {
  border-collapse: collapse;
  width: 240px;
}
caption {
  padding-bottom: 4px;
  font-weight: 700;
}
th,
td {
  padding: 4px 12px;
  border-bottom: 1px solid #a9b2c8;
  text-align: left;
}
tr::before {
  content: attr(aria-rowindex) / '';
  display: table-cell;
  width: 40px;
  color: #3451c6;
  font-size: 13px;
  font-weight: 700;
  text-align: right;
  vertical-align: middle;
}
tr:nth-child(2) > * { border-top: 3px double #a9b2c8; }`,
    say: '12월 24일, 359번째 줄',
    attrs: [['aria-rowcount', '전체 줄 수. 머리 줄도 쳐요', '366'], ['aria-rowindex', '이 줄이 몇째인지. 1 부터', '359']],
    see: ['aria-colcount', 'aria-posinset', 'table', 'idea-table-a11y', 'role-grid', 'role-table'],
    kw: '로우카운트 로우인덱스 표 줄 번호 가상 스크롤 긴 표 일부만 행 번호 데이터 많은 표',
  },
  {
    id: 'aria-colcount', name: 'aria-colcount · aria-colindex', ko: '표의 몇째 칸인지', cat: 'aria', lv: 3, kind: 'attr',
    easy: '옆으로 긴 표에서 일부 칸만 화면에 있을 때, 전체가 몇 칸이고 지금 칸이 몇째인지 알려요.',
    pro: 'aria-colcount 는 표에 적고, 모르면 -1 이에요. aria-colindex 는 th 와 td 마다 적어요. 남은 칸이 사이 없이 이어져 있고 합친 칸도 없으면 줄(tr)에 첫 칸의 번호만 적어도 돼요. 번호는 1 부터이고 여러 칸을 합친 칸에는 시작하는 번호를 적어요.',
    tips: ['좁은 화면에서 display: none 으로 칸을 숨기는 표도 여기에 들어요. 숨긴 칸은 낭독기에게 없는 칸이에요.', '번호보다 머리 칸이 먼저예요. th 와 scope 를 제대로 적으면 14시, 4도처럼 뜻으로 들려요.'],
    code: `<table aria-colcount="25">
  <tr>
    <th scope="row" aria-colindex="1">시각</th>
    <th scope="col" aria-colindex="15">13시</th>
    <th scope="col" aria-colindex="16">14시</th>
  </tr>
  <tr>
    <th scope="row" aria-colindex="1">기온</th>
    <td aria-colindex="15">3도</td>
    <td aria-colindex="16">4도</td>
  </tr>
</table>`,
    css: `table {
  border-collapse: separate;
  border-spacing: 4px;
}
th,
td {
  width: 62px;
  height: 36px;
  border-radius: 8px;
  background: #eef0ff;
  text-align: center;
}
[aria-colindex="1"] {
  width: 52px;
  background: none;
}
[aria-colindex="15"] { border-left: 4px dotted #3451c6; }
[aria-colindex="16"] {
  background: #3451c6;
  color: #fff;
}`,
    say: '4도, 14시, 25칸 중 16번째',
    attrs: [['aria-colcount', '전체 칸 수. 모르면 -1', '25'], ['aria-colindex', '이 칸이 몇째인지. 1 부터', '16']],
    see: ['aria-rowcount', 'table', 'attr-scope', 'idea-table-a11y', 'role-grid', 'make-timetable'],
    kw: '컬카운트 컬인덱스 열 번호 가로로 긴 표 열 숨기기 옆으로 스크롤 일부 칸만',
  },
  {
    id: 'aria-sort', name: 'aria-sort', ko: '정렬한 방향 알리기', cat: 'aria', lv: 2, kind: 'attr',
    easy: '표를 어느 칸으로, 어느 방향으로 늘어놓았는지 알려요. 정렬하는 데 쓴 머리 칸에 붙여요.',
    pro: '머리 칸(columnheader, rowheader)에만 쓰고, 한 번에 한 칸에만 적어요. 다른 칸으로 정렬하면 앞의 칸에서는 떼요. 안 적으면 none 이에요. 줄을 정말로 옮기는 일은 JS 가 해요. 늘어놓은 줄이 바뀌면 이 값도 같이 바꿔요.',
    tips: ['누르는 것은 th 안의 button 이에요. th 에 click 만 달면 키보드로는 정렬할 수 없어요.', '화살표는 CSS 에서 [aria-sort="ascending"] 으로 그려요. 보이는 방향과 들리는 방향이 늘 같아요.', '누른 뒤 바뀐 방향을 저절로 말해 주지 않는 낭독기가 있어요. 기온 높은 순이에요 같은 글을 role="status" 로 알려요.'],
    code: `<table>
  <tr>
    <th scope="col">도시</th>
    <th scope="col" aria-sort="descending">
      <button type="button">기온</button>
    </th>
  </tr>
  <tr><td>제주</td><td>18도</td></tr>
  <tr><td>부산</td><td>17도</td></tr>
  <tr><td>서울</td><td>14도</td></tr>
</table>
<script>
  const th = document.querySelector('[aria-sort]');
  const rows = [...document.querySelectorAll('tr')].slice(1);
  th.querySelector('button').addEventListener('click', () => {
    const down = th.getAttribute('aria-sort') === 'descending';
    th.setAttribute('aria-sort', down ? 'ascending' : 'descending');
    document.querySelector('tbody').append(...rows.reverse());
  });
</script>`,
    css: `table {
  border-collapse: collapse;
  width: 220px;
}
th,
td {
  height: 26px;
  padding: 0 12px;
  border-bottom: 1px solid #a9b2c8;
  text-align: left;
}
[aria-sort] { background: #dbe1ff; }
button {
  padding: 4px 0;
  border: 0;
  background: none;
  color: #26314f;
  font: inherit;
}
button::after {
  content: ' ▼' / '';
  color: #3451c6;
}
[aria-sort="ascending"] button::after { content: ' ▲' / ''; }`,
    say: '기온, 머리 칸, 내림차순 정렬',
    attrs: [['ascending', '작은 것부터 (가나다, 1 2 3)'], ['descending', '큰 것부터'], ['other', '그 밖의 방법으로 정렬했어요'], ['none', '이 칸으로 정렬하지 않았어요. 안 적은 것과 같아요']],
    see: ['th', 'idea-table-a11y', 'attr-scope', 'role-table', 'role-status', 'js:make-sort-table'],
    kw: '정렬 소트 오름차순 내림차순 표 정렬 화살표 높은 순 낮은 순 테이블 헤더 클릭',
  },
  {
    id: 'aria-valuenow', name: 'aria-valuenow · aria-valuemin · aria-valuemax', ko: '지금 값과 양 끝 값', cat: 'aria', lv: 3, kind: 'attr',
    easy: '직접 만든 진행 막대나 슬라이더가 지금 몇인지 숫자로 알려요. 가장 작은 값과 가장 큰 값도 같이 적어요.',
    pro: 'progressbar, slider, meter 는 양 끝을 안 적으면 0 과 100 으로 쳐요. spinbutton 은 안 적으면 끝이 없는 것이에요. 진행 막대는 낭독기가 몇 퍼센트인지로 바꿔 읽어요. 슬라이더는 대개 적은 숫자 그대로 읽지만, 휴대폰에서는 퍼센트로 읽기도 해요. 얼마나 됐는지 모르는 진행 막대라면 aria-valuenow 를 아예 빼요.',
    tips: ['progress, meter, input type="range" 로 되는 것이면 그쪽이 먼저예요. 거기에는 이 셋을 적지 않아요. 브라우저가 알아서 알려요.', '그림만 움직이고 숫자를 안 바꾸면 끝까지 처음 값으로 들려요. 한 함수에서 둘을 같이 바꿔요.', '값에는 숫자만 적어요. 70% 처럼 단위를 붙이지 않고, 말로 읽히려면 aria-valuetext 를 더해요.'],
    code: `<div class="ring" role="progressbar" aria-label="사진 올리기"
  aria-valuenow="70" aria-valuemin="0" aria-valuemax="100">70%</div>
<script>
  const ring = document.querySelector('.ring');
  let now = 70;
  const timer = setInterval(() => {
    now += 5;
    ring.setAttribute('aria-valuenow', now);
    ring.style.setProperty('--now', \`\${now}%\`);
    ring.textContent = \`\${now}%\`;
    if (now === 100) clearInterval(timer);
  }, 1500);
</script>`,
    css: `.ring {
  --now: 70%;
  display: grid;
  width: 96px;
  height: 96px;
  border-radius: 50%;
  background:
    radial-gradient(circle, #fff 35px, #0000 36px),
    conic-gradient(#3451c6 var(--now), #c9cedb 0);
  color: #26314f;
  font-size: 22px;
  font-weight: 700;
  place-content: center;
}`,
    say: '사진 올리기, 진행 막대, 70%',
    attrs: [['aria-valuenow', '지금 값', '70'], ['aria-valuemin', '가장 작은 값. 대개 안 적으면 0', '0'], ['aria-valuemax', '가장 큰 값. 대개 안 적으면 100', '100'], ['aria-valuetext', '숫자 대신 읽을 말', '거의 다 올렸어요']],
    see: ['aria-valuetext', 'progress', 'meter', 'role-progressbar', 'role-slider', 'css:make-ring-progress'],
    kw: '밸류나우 진행률 퍼센트 프로그레스바 로딩 바 최솟값 최댓값 게이지 슬라이더 값',
  },
  {
    id: 'aria-valuetext', name: 'aria-valuetext', ko: '숫자 대신 읽는 말', cat: 'aria', lv: 3, kind: 'attr',
    easy: '슬라이더 값을 숫자 대신 말로 읽게 해요. 2 라고만 들리면 뜻을 모르는 값에 보통 같은 말을 붙여요.',
    pro: '적어 두면 aria-valuenow 의 숫자 대신 이 글을 읽어요. 직접 만든 slider, progressbar, meter, spinbutton 에 써요. input type="range" 에도 적을 수 있어요. 숫자는 그대로 남아 있어야 하니 aria-valuenow 나 value 를 지우지 않아요. 값이 바뀌어도 이 글은 안 따라오니 input 이벤트에서 같이 고쳐요.',
    tips: ['숫자만으로 뜻이 통하면 적지 않아요. 나이나 개수는 그냥 숫자로 듣는 편이 빨라요.', '한 칸 옮길 때마다 처음부터 다시 들려요. 한두 낱말로 짧게 적어요.', '같은 말을 화면에도 보여 줘요. 눈으로 보는 사람도 2 가 무슨 뜻인지 알아야 해요.'],
    code: `<label for="wind">바람 세기</label>
<b>보통</b>
<input type="range" id="wind" min="1" max="3" value="2" aria-valuetext="보통">
<script>
  const wind = document.querySelector('#wind');
  wind.addEventListener('input', () => {
    const word = ['약함', '보통', '강함'][wind.value - 1];
    wind.setAttribute('aria-valuetext', word);
    document.querySelector('b').textContent = word;
  });
</script>`,
    css: `label { font-size: 18px; }
b {
  margin-left: 10px;
  padding: 4px 14px;
  border-radius: 16px;
  background: #ffd65a;
  color: #26314f;
  font-size: 20px;
}
input {
  display: block;
  width: 230px;
  height: 28px;
  margin: 16px 0 0;
  accent-color: #3451c6;
}`,
    say: '바람 세기, 슬라이더, 보통',
    attrs: [['aria-valuetext', '숫자 대신 읽을 말', '보통'], ['aria-valuenow', '직접 만든 슬라이더의 지금 값', '2'], ['value', 'input type="range" 의 지금 값', '2']],
    see: ['aria-valuenow', 'input-range', 'role-slider', 'role-spinbutton', 'output', 'js:event-input'],
    kw: '밸류텍스트 슬라이더 글자 값 단위 읽기 약함 보통 강함 별점 요일 크기 이름',
  },
  {
    id: 'aria-keyshortcuts', name: 'aria-keyshortcuts', ko: '단축키 알리기', cat: 'aria', lv: 3, kind: 'attr',
    easy: '이 단추나 입력 칸을 바로 쓰는 단축키를 알려요. 이름을 읽은 다음 어떤 키를 누르면 되는지 들려줘요.',
    pro: 'Control+K 처럼 누르고 있을 키를 먼저, 마지막에 누를 키를 뒤에 적고 + 로 이어요. 여럿이면 띄어서 적어요. 이름은 JS 의 event.key 와 같아서 맥의 커맨드 키는 Meta 예요. 스페이스는 Space, 더하기는 Plus 로 적어요. 알리기만 하니 키를 눌렀을 때 할 일은 keydown 에서 직접 해요.',
    tips: ['눈으로 보는 사람도 알 수 있게 kbd 로 화면에도 보여 줘요. 모르는 단축키는 없는 것과 같아요.', '브라우저나 낭독기가 이미 쓰는 키와 겹치지 않는지 봐요. 글자 하나만 누르는 단축키는 특히 자주 부딪쳐요.'],
    code: `<label for="find">도시 찾기</label>
<div class="find">
  <input type="search" id="find" aria-keyshortcuts="Control+K Meta+K">
  <kbd aria-hidden="true">Ctrl K</kbd>
</div>
<script>
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      document.querySelector('#find').focus();
    }
  });
</script>`,
    css: `label { font-weight: 700; }
.find {
  display: flex;
  align-items: center;
  width: 236px;
  margin-top: 6px;
}
input {
  box-sizing: border-box;
  width: 100%;
  height: 46px;
  padding: 0 78px 0 14px;
  border: 2px solid #a9b2c8;
  border-radius: 23px;
  font: inherit;
}
input:focus {
  border-color: #3451c6;
  outline: 3px solid #a3b8f8;
}
kbd {
  margin-left: -72px;
  padding: 3px 8px;
  border: 1px solid #a9b2c8;
  border-bottom-width: 4px;
  border-radius: 6px;
  background: #fff;
  color: #26314f;
  font: 700 13px sans-serif;
  pointer-events: none;
}`,
    say: '도시 찾기, 검색 칸, Ctrl+K',
    attrs: [['aria-keyshortcuts', '단축키. 띄어서 여럿', 'Control+K Meta+K'], ['accesskey', '브라우저가 정한 키와 같이 누르는 단축키', 'k']],
    see: ['attr-accesskey', 'kbd', 'css:make-keycap', 'js:make-shortcut', 'js:event-keydown', 'js:key-modifiers'],
    kw: '키쇼트컷 단축키 컨트롤 커맨드 키보드로 찾기 열기 핫키 hotkey ctrl cmd',
  },
  {
    id: 'aria-roledescription', name: 'aria-roledescription', ko: '역할을 다른 말로', cat: 'aria', lv: 3, kind: 'attr',
    easy: '낭독기가 역할을 부르는 말을 바꿔요. 묶음이라고만 읽을 것을 슬라이드나 일정표처럼 알아듣기 쉬운 말로 들려줘요.',
    pro: '부르는 말만 바뀌고 역할은 그대로예요. 쓰는 법이나 상태가 새로 생기지 않아요. role 이 group 이나 region 인 묶음에 알맞아요. 역할 없는 div 와 span 에는 못 쓰고, 빈 글을 적으면 안 적은 것과 같아요. 화면에 안 보이는 글이니 페이지와 같은 말로 적어요.',
    tips: ['단추나 체크 상자에는 쓰지 않아요. 하트라고 읽히면 누를 수 있는 것인지 알 수 없어요.', '휴대폰에서는 이 말을 무시하고 원래 역할로 읽는 낭독기가 있어요. 이 말이 빠져도 뜻이 통해야 해요.', '이름에 같은 말을 또 넣지 않아요. 제주 슬라이드, 슬라이드로 들려요.'],
    code: `<div role="group" aria-roledescription="슬라이드" aria-label="강릉">
  <img src="night.svg" alt="밤하늘" width="150">
</div>
<button type="button">다음 장</button>
<script>
  const slide = document.querySelector('[role="group"]');
  const photo = document.querySelector('img');
  const trips = [
    ['제주', 'mountain.svg', '산과 해'],
    ['강릉', 'night.svg', '밤하늘'],
  ];
  document.querySelector('button').addEventListener('click', () => {
    const [name, file, alt] = trips[0];
    slide.setAttribute('aria-label', name);
    photo.src = file;
    photo.alt = alt;
    trips.reverse();
  });
</script>`,
    css: `[role="group"] {
  position: relative;
  float: left;
  margin: 0 22px 10px 0;
  border-radius: 8px;
  box-shadow:
    6px 5px 0 #a3b8f8,
    12px 10px 0 #dbe1ff;
}
[role="group"]::after {
  content: attr(aria-label) / '';
  position: absolute;
  left: 10px;
  bottom: 8px;
  padding: 2px 10px;
  border-radius: 12px;
  background: #fff;
  color: #26314f;
  font-weight: 700;
}
img {
  display: block;
  height: 90px;
  border-radius: 8px;
  object-fit: cover;
  object-position: 0 12%;
}
button {
  height: 40px;
  margin-top: 25px;
  border: 0;
  border-radius: 8px;
  background: #3451c6;
  color: #fff;
  font: inherit;
}`,
    say: '강릉, 슬라이드',
    attrs: [['aria-roledescription', '역할 대신 읽을 말', '슬라이드'], ['role', '원래 역할. 꼭 있어야 해요', 'group · region'], ['aria-label', '이 묶음의 이름', '강릉']],
    see: ['role-group', 'role-region', 'attr-role', 'aria-label', 'role-application', 'js:make-carousel'],
    kw: '롤디스크립션 역할 이름 바꾸기 슬라이드 캐러셀 사진 넘기기 그룹 대신 읽기',
  },
] satisfies HtmlEntry[]

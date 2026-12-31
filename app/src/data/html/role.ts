// role: 요소가 무슨 일을 하는 것인지 화면 낭독기에 알려 주는 이름표. 알맞은 태그가 있으면 그 태그를 먼저 써요
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'role-button', name: 'role="button"', ko: '단추라고 알리기', cat: 'role', lv: 2, kind: 'role',
    easy: '누르면 일이 일어나는 단추라고 화면 낭독기에 알려요. button 태그에는 저절로 붙어 있으니, 태그를 바꿀 수 없는 곳에만 적어요.',
    pro: '역할을 붙여도 눌리는 힘은 생기지 않아요. tabindex="0" 으로 초점을 받게 하고, Enter 와 스페이스로 눌리게 JS 로 챙겨요. button 태그는 Enter 를 누르는 순간에, 스페이스에서 손을 떼는 순간에 눌려요. 안에 제목이나 목록을 넣어도 그 뜻은 사라지고 글만 이름이 돼요. aria-pressed 를 더하면 눌린 채로 있는 단추가 돼요.',
    tips: ['스페이스를 받으면 e.preventDefault() 를 꼭 불러요. 안 부르면 누를 때마다 페이지가 한 화면씩 내려가요.', 'disabled 는 span 에 적어도 아무 일을 안 해요. aria-disabled 로 알리고 누르는 일은 JS 에서 막아요.', '눌러서 다른 곳으로 간다면 단추처럼 생겼어도 링크예요. 이 역할 대신 a 태그를 써요.'],
    code: `<p>다음 여행지는 <output>제주</output></p>
<span class="next" role="button" tabindex="0">다른 곳 보기</span>
<script>
  const cities = ['서울', '부산', '제주', '강릉', '전주'];
  let now = 2;
  const change = () => {
    now = (now + 1) % cities.length;
    document.querySelector('output').textContent = cities[now];
  };
  const next = document.querySelector('.next');
  next.addEventListener('click', change);
  next.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    change();
  });
</script>`,
    css: `p {
  width: 200px;
  margin: 0 0 12px;
  padding-bottom: 12px;
  border-bottom: 2px dashed #a9b2c8;
  text-align: center;
}
output {
  display: block;
  color: #3451c6;
  font-size: 42px;
  font-weight: 800;
  line-height: 1.2;
}
.next {
  display: block;
  width: 200px;
  border-radius: 22px;
  background: #3451c6;
  color: #fff;
  font-weight: 700;
  line-height: 44px;
  text-align: center;
  cursor: pointer;
}`,
    say: '다른 곳 보기, 단추',
    attrs: [['tabindex', '0 을 적어야 초점이 와요', '0'], ['aria-pressed', '켜고 끄는 단추일 때 눌렸는지', 'true · false'], ['aria-expanded', '무언가를 펼치는 단추일 때 펼쳐졌는지', 'true · false'], ['aria-disabled', '지금은 못 누르는지. disabled 대신 써요', 'true · false']],
    see: ['button', 'idea-buttons-vs-links', 'attr-tabindex', 'aria-pressed', 'role-link', 'js:event-keydown'],
    kw: '롤 버튼 div 버튼 가짜 단추 span 클릭 커스텀 버튼 엔터 키보드로 안눌림',
  },
  {
    id: 'role-link', name: 'role="link"', ko: '링크라고 알리기', cat: 'role', lv: 3, kind: 'role',
    easy: '누르면 다른 곳으로 가는 링크라고 알려요. a 태그에 href 를 적으면 저절로 되니, 지금은 갈 수 없는 링크를 알릴 때 써요.',
    pro: 'href 를 뺀 a 는 링크가 아니라 보통 글로 읽혀요. role="link" 와 aria-disabled="true" 를 적으면 지금은 못 가는 링크라고 알려요. span 을 진짜 링크로 만들려면 tabindex="0" 과 Enter 를 받는 JS 가 더 있어야 해요. 그래도 새 탭으로 열기나 주소 복사는 안 돼요. 단추와 달리 스페이스로는 열리지 않는 것이 링크의 약속이에요.',
    tips: ['막힌 링크에는 href 를 남겨 두지 않아요. aria-disabled 는 알리기만 해서, 누르면 그대로 옮겨 가요.', '창을 열거나 값을 바꾸는 것에는 붙이지 않아요. 링크라고 들으면 페이지가 바뀔 거라고 생각해요.', '자리를 남길 까닭이 없으면 막힌 링크를 아예 지워요. 앞뒤로 넘기는 것처럼 짝이 있을 때만 남겨요.'],
    code: `<div class="days">
  <section id="day-1">
    <h2>1일째</h2>
    <a role="link" aria-disabled="true">이전 날</a>
    <a href="#day-2">다음 날</a>
  </section>
  <section id="day-2">
    <h2>2일째</h2>
    <a href="#day-1">이전 날</a>
    <a role="link" aria-disabled="true">다음 날</a>
  </section>
</div>`,
    css: `.days {
  display: flex;
  width: 220px;
  overflow: hidden;
  border: 1px solid #a9b2c8;
  border-radius: 12px;
}
section {
  display: grid;
  flex: none;
  grid-template-columns: 1fr 1fr;
  width: 100%;
}
h2 {
  grid-column: 1 / -1;
  margin: 0;
  background: linear-gradient(#dbe1ff, #fff);
  color: #26314f;
  font-size: 26px;
  line-height: 76px;
  text-align: center;
}
a {
  border-top: 1px solid #a9b2c8;
  color: #3451c6;
  font-weight: 700;
  line-height: 44px;
  text-align: center;
}
[aria-disabled="true"] {
  background: #e6e9f1;
  color: #5f687c;
  font-weight: 400;
}`,
    say: '이전 날, 링크, 사용할 수 없음',
    attrs: [['aria-disabled', '지금은 갈 수 없는 링크라고 알려요', 'true'], ['href', 'a 에 적으면 역할이 저절로 링크가 돼요', '#day-2'], ['tabindex', 'a 가 아닌 것으로 만들 때 0 을 적어요', '0']],
    see: ['a', 'attr-href', 'idea-buttons-vs-links', 'aria-disabled', 'role-button', 'attr-role'],
    kw: '롤 링크 비활성 링크 막힌 링크 disabled 링크 a 태그 못누르게 이전 다음 회색 링크',
  },
  {
    id: 'role-heading', name: 'role="heading"', ko: '제목이라고 알리기', cat: 'role', lv: 3, kind: 'role',
    easy: '이 글이 제목이라고 알려요. h1 부터 h6 까지의 태그가 먼저이고, 태그를 바꿀 수 없는 글에만 단계와 함께 적어요.',
    pro: 'aria-level 에 몇 단계 제목인지 적어요. 빠뜨리면 브라우저가 2단계로 쳐서 글의 짜임이 엉켜요. 태그처럼 여섯 단계까지만 써요. 7 이상은 2단계로 잘못 읽는 낭독기가 있어요. 역할만 제목이 될 뿐 글씨 크기와 여백은 그대로예요. 낭독기에는 제목만 골라 건너뛰는 키가 있는데, 글씨만 키운 문단은 거기에 걸리지 않아요.',
    tips: ['단계는 글씨 크기가 아니라 글의 짜임을 보고 정해요. 2단계 아래에 곧바로 4단계를 두지 않아요.', 'h2 에 또 붙이지 않아요. 단계가 틀렸다면 aria-level 로 덮지 말고 태그를 h3 로 바꿔요.', '단추나 링크를 안에 넣어도 그대로 살아 있어요. 펼치는 목록의 제목은 제목 안에 단추를 넣어 만들어요.'],
    code: `<div role="heading" aria-level="1">제주 여행</div>
<div role="heading" aria-level="2">첫째 날</div>
<div role="heading" aria-level="3">성산 일출봉</div>
<div role="heading" aria-level="2">둘째 날</div>`,
    css: `[role="heading"] {
  margin: 0 0 6px;
  color: #26314f;
  font-weight: 700;
  line-height: 28px;
}
[role="heading"]::before {
  content: attr(aria-level) / '';
  display: inline-block;
  width: 28px;
  margin-right: 10px;
  border-radius: 8px;
  background: #3451c6;
  color: #fff;
  font-size: 15px;
  text-align: center;
  vertical-align: top;
}
[aria-level="1"] { font-size: 25px; }
[aria-level="2"] {
  margin-left: 24px;
  font-size: 19px;
}
[aria-level="3"] {
  margin-left: 48px;
  font-size: 16px;
}`,
    say: '첫째 날, 제목, 2단계',
    attrs: [['aria-level', '몇 단계 제목인지. 꼭 적어요', '1 · 2 · 3'], ['id', '이 제목을 구역의 이름으로 이을 때', 'day-1']],
    see: ['h1', 'aria-level', 'idea-heading-structure', 'role-region', 'attr-role'],
    kw: '롤 헤딩 제목 역할 h 태그 대신 div 제목 p 제목 일곱 단계 h7 목차',
  },
  {
    id: 'role-img', name: 'role="img"', ko: '여러 조각을 그림 하나로', cat: 'role', lv: 2, kind: 'role',
    easy: '여러 글자나 조각으로 그린 것을 그림 한 장이라고 알려요. 조각을 하나씩 읽는 대신 붙여 둔 이름을 한 번만 읽어요.',
    pro: 'aria-label 이나 aria-labelledby 로 이름을 꼭 붙여요. 안에 든 글은 따로 읽히지 않으니, 누르는 것이나 꼭 들어야 하는 글은 넣지 않아요. 파일로 된 그림은 img 태그와 alt 가 먼저예요. 글자로 만든 별점, CSS 로 그린 그림, 페이지에 적은 svg 처럼 img 를 못 쓰는 것에 붙여요. ARIA 1.3 초안에는 뜻이 같은 image 라는 이름도 생겼어요.',
    tips: ['곁에 4점이라고 글로 적혀 있으면 별은 aria-hidden="true" 로 감춰요. 같은 말을 두 번 들을 까닭이 없어요.', 'svg 는 브라우저마다 다르게 알려져요. 이 역할과 이름을 같이 적어 두면 어디서나 그림 하나로 읽혀요.', '이름은 생김새가 아니라 뜻으로 지어요. 주황 별 네 개보다 5점 가운데 4점이 알아듣기 쉬워요.'],
    code: `<p>성산 일출봉은 어땠나요?</p>
<div class="stars" role="img" aria-label="별점 5점 가운데 4점">
  <span>★</span>
  <span>★</span>
  <span>★</span>
  <span>★</span>
  <span class="empty">★</span>
</div>`,
    css: `p {
  margin: 0 0 4px;
  font-weight: 700;
  text-align: center;
}
.stars {
  display: flex;
  justify-content: center;
  width: 220px;
  padding: 6px 0 12px;
  border-radius: 12px;
  background: #ffe9dc;
  color: #b3400a;
  font-size: 42px;
  line-height: 1.2;
}
.empty { color: #c9cedb; }`,
    say: '별점 5점 가운데 4점, 그림',
    attrs: [['aria-label', '그림의 이름. 꼭 있어야 해요', '별점 5점 가운데 4점'], ['aria-labelledby', '이름이 될 글이 화면에 있을 때 그 글의 id', 'caption'], ['aria-hidden', '뜻 없는 꾸밈이면 이름 대신 감춰요', 'true']],
    see: ['img', 'attr-alt', 'svg', 'aria-label', 'role-figure', 'make-star-rating'],
    kw: '롤 이미지 별점 읽기 svg 접근성 이모지 글자 그림 아이콘 묶기 대체 텍스트',
  },
  {
    id: 'role-figure', name: 'role="figure"', ko: '설명이 붙은 그림', cat: 'role', lv: 3, kind: 'role',
    easy: '설명이 딸린 그림이나 표, 코드 한 덩어리라고 알려요. figure 태그가 이미 하는 일이라, div 로 짜인 곳을 고칠 때 써요.',
    pro: 'img 와 달리 안에 든 것이 그대로 살아 있어요. 사진의 alt 를 하나씩 읽고, 표를 넣었으면 칸도 옮겨 다닐 수 있어요. 이름은 aria-labelledby 로 설명 글과 이어 줘요. 이어 두지 않으면 설명 글이 곁에 있어도 이름 없는 덩어리로 들려요. figcaption 태그는 figure 안에서만 쓰니, div 로 만들 때 설명은 p 로 적어요.',
    tips: ['사진 한 장뿐이고 설명 글이 없으면 img 와 alt 로 넉넉해요. 감쌀수록 들을 말만 늘어요.', '설명이 여러 문장이면 제목이 될 한 줄만 이름으로 잇고, 나머지는 aria-describedby 로 이어요.', '본문에서 그림 1처럼 가리킬 때는 그 번호를 설명 글 맨 앞에 적어요. 이름으로 들려서 찾아가기 쉬워요.'],
    code: `<div class="pair" role="figure" aria-labelledby="caption">
  <img src="mountain.svg" alt="해가 뜬 산" width="128" height="80">
  <img src="night.svg" alt="달이 뜬 산" width="57" height="80">
  <p id="caption">산의 낮과 밤</p>
</div>`,
    css: `.pair {
  display: grid;
  grid-template-columns: auto auto;
  gap: 8px;
  width: max-content;
  padding: 10px 10px 8px;
  border: 1px solid #a9b2c8;
  border-radius: 12px;
}
img { border-radius: 6px; }
p {
  grid-column: 1 / -1;
  margin: 0;
  color: #26314f;
  font-size: 14px;
  text-align: center;
}`,
    say: '산의 낮과 밤, 설명 붙은 그림',
    attrs: [['aria-labelledby', '이름이 될 설명 글의 id', 'caption'], ['aria-describedby', '이름 말고 더 긴 설명이 있을 때', 'note'], ['aria-details', '표나 목록으로 된 자세한 설명이 있을 때', 'numbers']],
    see: ['figure', 'figcaption', 'role-img', 'aria-labelledby', 'aria-details', 'attr-alt'],
    kw: '롤 피규어 사진 설명 캡션 그림 번호 도표 여러 사진 묶기 이미지 묶음',
  },
  {
    id: 'role-list', name: 'role="list" · role="listitem"', ko: '목록이라고 알리기', cat: 'role', lv: 2, kind: 'role',
    easy: '여럿이 늘어선 목록이라고 알려요. 모두 몇 개인지 먼저 말해 주는 낭독기가 많아요. ul 과 li 태그로 쓰면 저절로 돼요.',
    pro: '사파리는 list-style: none 으로 점을 지운 ul 과 ol 을 목록으로 알리지 않아요. 자리를 잡으려고 목록 태그를 쓴 곳이 너무 많아서 일부러 그렇게 했어요. nav 안에 든 것은 점이 없어도 목록으로 알려요. 그 밖의 곳에서 몇 개인지가 중요하면 ul 에 role="list" 를 붙여요. div 로 만들 때는 안의 것마다 listitem 을 붙이고, 사이에 다른 것을 끼우지 않아요.',
    tips: ["list-style-type: '' 처럼 빈 글자를 주면 점은 안 보이면서 사파리도 목록으로 알려요. 역할을 안 붙여도 돼요.", '두세 개를 나란히 놓았을 뿐이면 목록으로 만들지 않아요. 들를 때마다 개수부터 듣게 돼요.', '하나를 고르는 것이라면 listbox 를 써요. 목록은 읽고 지나가는 것이에요.'],
    code: `<ul class="cities" role="list" aria-label="들를 도시">
  <li>서울</li>
  <li>부산</li>
  <li>제주</li>
</ul>
<div class="bag" role="list" aria-label="준비물">
  <div role="listitem">우산</div>
  <div role="listitem">충전기</div>
</div>`,
    css: `.cities {
  display: flex;
  gap: 6px;
  width: 220px;
  margin: 0 0 12px;
  padding: 0;
  list-style: none;
}
.cities li {
  flex: 1;
  border-radius: 18px;
  background: #3451c6;
  color: #fff;
  font-weight: 700;
  line-height: 36px;
  text-align: center;
}
.bag {
  width: 220px;
  border-top: 1px solid #a9b2c8;
}
.bag div {
  border-bottom: 1px solid #a9b2c8;
  line-height: 34px;
}`,
    say: '들를 도시, 목록, 3개 항목',
    attrs: [['aria-label', '무엇의 목록인지. 앞에 제목이 있으면 없어도 돼요', '들를 도시'], ['aria-setsize', '아직 다 안 실은 목록의 전체 개수. 안의 것마다 적어요', '24']],
    see: ['ul', 'li', 'css:list-style', 'aria-posinset', 'role-listbox', 'role-feed'],
    kw: '롤 리스트 리스트아이템 점 없애기 사파리 보이스오버 목록 안읽힘 list-style none 몇 개',
  },
  {
    id: 'role-separator', name: 'role="separator"', ko: '나누는 선과 막대', cat: 'role', lv: 3, kind: 'role',
    easy: '칸과 칸 사이를 나누는 선이에요. 그저 선이면 hr 태그를 쓰고, 끌어서 칸의 크기를 바꾸는 막대를 만들 때 이 역할을 써요.',
    pro: '초점을 받게 하면 움직이는 막대가 돼서 aria-valuenow 에 지금 자리를 적어야 해요. 값은 0 부터 100 까지가 기본이에요. 화살표로 조금씩 움직이고, Enter 로 칸을 접었다가 되돌려요. Home 과 End 로 양 끝까지 보내도 좋아요. 이름은 막대가 아니라 크기가 바뀌는 칸의 이름으로 지어요. 세로로 선 막대에는 aria-orientation="vertical" 을 적어요. 안 적으면 가로예요.',
    tips: ['마우스로 끄는 것만 만들지 않아요. 손이 떨리는 사람에게는 화살표 키가 더 쉬워요.', '선은 가늘어도 잡는 자리는 넓게 둬요. 1픽셀 선은 잡기가 무척 어려워요.', '휴대폰에서도 끌리게 하려면 touch-action: none 이 있어야 해요. 없으면 막대 대신 페이지가 움직여요.'],
    code: `<div class="split">
  <p>서울<br>부산<br>제주</p>
  <div role="separator" tabindex="0" aria-orientation="vertical"
    aria-label="도시 목록" aria-valuenow="40"></div>
</div>
<script>
  const [list, bar] = document.querySelector('.split').children;
  const resize = (percent) => {
    bar.ariaValueNow = Math.round(Math.min(100, Math.max(0, percent)));
    list.style.width = \`\${bar.ariaValueNow}%\`;
  };
  bar.onkeydown = (e) => {
    const step = { ArrowLeft: -10, ArrowRight: 10 }[e.key];
    if (step) resize(+bar.ariaValueNow + step);
  };
  bar.onpointerdown = (e) => bar.setPointerCapture(e.pointerId);
  bar.onpointermove = (e) => {
    if (e.buttons) resize(((e.pageX - list.offsetLeft) / 230) * 100);
  };
</script>`,
    css: `.split {
  display: flex;
  width: 230px;
  height: 116px;
  overflow: hidden;
  border-radius: 12px;
  background:
    radial-gradient(circle at 76% 34%, #ffd65a 17px, #0000 18px),
    linear-gradient(#0000 70%, #4f7a5a 70%),
    #bfd7ff;
}
p {
  box-sizing: border-box;
  width: 40%;
  margin: 0;
  overflow: hidden;
  background: #fff;
  box-shadow: inset 0 0 0 1px #a9b2c8;
  line-height: 38px;
  text-align: center;
  white-space: nowrap;
}
[role="separator"] {
  flex: none;
  width: 24px;
  margin: 0 -12px;
  background:
    radial-gradient(circle, #fff 2px, #0000 3px) center / 24px 10px repeat-y,
    linear-gradient(90deg, #0000 5px, #3451c6 5px 19px, #0000 19px);
  cursor: col-resize;
  touch-action: none;
}`,
    say: '도시 목록, 구분선, 40',
    attrs: [['aria-valuenow', '막대의 지금 자리. 움직이는 막대에 꼭 적어요', '40'], ['aria-orientation', '막대가 선 방향. 안 적으면 가로', 'vertical'], ['aria-controls', '크기가 바뀌는 칸의 id', 'list'], ['tabindex', '0 을 적어야 움직이는 막대가 돼요', '0']],
    see: ['hr', 'aria-valuenow', 'aria-orientation', 'css:make-split', 'css:resize', 'js:pointer-capture'],
    kw: '세퍼레이터 스플리터 구분선 칸 크기 조절 드래그로 너비 바꾸기 창 나누기 분할 막대',
  },
  {
    id: 'role-none', name: 'role="none"', ko: '태그의 뜻 지우기', cat: 'role', lv: 3, kind: 'role',
    easy: '태그가 가진 뜻만 지우고 안에 든 글은 그대로 남겨요. 줄을 맞추려고 쓴 표를 낭독기가 표로 읽지 않게 할 때 써요.',
    pro: 'presentation 과 똑같은 역할의 새 이름이에요. 표나 목록에 붙이면 tr, td, li 의 뜻도 같이 지워져요. 초점을 받거나 aria-label 같은 공통 속성이 붙은 요소라면, 브라우저가 무시하고 원래 뜻을 알려요. 배치는 CSS 로 하는 것이 먼저라서, 고칠 수 없는 옛 표에나 붙여요. 탭이나 메뉴를 ul 로 짤 때 사이에 낀 li 에도 붙여요.',
    tips: ['aria-hidden="true" 와 달라요. 그쪽은 안의 글까지 통째로 감추고, 이쪽은 글은 남기고 뜻만 지워요.', '기온표처럼 진짜 자료가 든 표에는 붙이지 않아요. 어느 숫자가 어느 도시의 것인지 알 수 없게 돼요.', 'img 에 붙이면 그림이 아예 없는 것이 돼요. 꾸밈 그림은 alt="" 로 적는 쪽이 짧고 분명해요.'],
    code: `<table role="none">
  <tr>
    <td><img src="weather.svg" alt="" width="96"></td>
    <td>
      <b>제주 18도</b><br>
      대체로 맑아요.
    </td>
  </tr>
</table>`,
    css: `table {
  border-collapse: collapse;
  outline: 2px dashed #a9b2c8;
}
td {
  padding: 10px;
  border: 1px dashed #a9b2c8;
}
img { display: block; }
b {
  color: #3451c6;
  font-size: 20px;
}`,
    say: '제주 18도 대체로 맑아요.',
    attrs: [['none', 'ARIA 1.1 에 생긴 이름'], ['presentation', '예전부터 쓰던 이름. 하는 일은 같아요']],
    see: ['aria-hidden', 'old-table-layout', 'attr-alt', 'table', 'role-tablist', 'idea-semantic'],
    kw: '롤 논 프레젠테이션 presentation 의미 제거 시맨틱 없애기 레이아웃 표 배치용 표 메일',
  },
  {
    id: 'role-banner', name: 'role="banner"', ko: '사이트의 머리', cat: 'role', lv: 3, kind: 'role',
    easy: '사이트 이름과 로고가 있는 맨 위 구역이라고 알려요. 페이지의 header 태그에는 저절로 붙어 있어서, header 를 못 쓸 때만 적어요.',
    pro: '이름은 배너지만 광고 띠가 아니라 사이트 전체의 머리라는 뜻이에요. 로고, 사이트 이름, 찾는 칸처럼 어느 페이지에서나 같은 것을 담아요. 그 페이지만의 제목은 main 안에 둬요. 한 페이지에 하나만 두고, 다른 랜드마크 안에 넣지 않아요. iframe 으로 넣은 페이지는 따로 쳐서 저마다 하나씩 가질 수 있어요.',
    tips: ['할인 띠나 쿠키 안내에는 붙이지 않아요. 그런 것은 이름을 붙인 region 이 맞아요.', '휴대폰용과 PC 용 머리를 둘 다 넣어 두었다면 안 쓰는 쪽은 display: none 으로 감춰요. 그래야 하나만 들려요.', '머리 안에 이동 메뉴가 있으면 nav 로 한 번 더 감싸요. 두 구역을 따로 찾아갈 수 있어요.'],
    code: `<div class="page">
  <div class="top" role="banner">
    <b>나의 여행 기록</b>
    <a href="#trip">제주</a>
  </div>
  <main id="trip">
    <h1>제주 여행</h1>
    <p>첫째 날은 비가 왔어요.</p>
  </main>
</div>`,
    css: `.page {
  width: 230px;
  overflow: hidden;
  border: 1px solid #a9b2c8;
  border-radius: 12px;
}
.top {
  display: flex;
  justify-content: space-between;
  padding: 16px 14px;
  background: #3451c6;
  color: #fff;
}
.top a { color: #fff; }
main {
  padding: 12px 14px;
  color: #5f687c;
  font-size: 14px;
}
h1 {
  margin: 0;
  font-size: 16px;
}
p { margin: 0; }`,
    say: '배너 랜드마크, 나의 여행 기록',
    attrs: [['aria-label', '하나뿐이면 안 적어요. 둘일 때만 이름을 달리 붙여요']],
    see: ['header', 'idea-landmarks', 'role-navigation', 'role-contentinfo', 'role-region'],
    kw: '롤 배너 헤더 사이트 상단 로고 영역 랜드마크 맨 위 광고 배너 아님 header 대신',
  },
  {
    id: 'role-navigation', name: 'role="navigation"', ko: '길잡이 구역', cat: 'role', lv: 3, kind: 'role',
    easy: '다른 곳으로 가는 링크를 모은 길잡이라고 알려요. nav 태그가 하는 일이라, 감싼 div 를 nav 로 바꿀 수 없을 때만 적어요.',
    pro: '한 페이지에 여러 번 써도 되고, 그때는 이름을 서로 다르게 붙여요. 목록 위아래에 쪽 번호를 똑같이 두 번 둔 때처럼 링크가 모두 같으면 이름도 같게 지어요. 사파리는 점을 지운 목록도 이 안에 있으면 목록으로 알려요. 화면 일부만 바꾸는 탭은 다른 곳으로 가는 것이 아니라서 길잡이가 아니에요.',
    tips: ['ul 에 바로 붙이지 않아요. 목록이라는 뜻이 지워져서 링크가 몇 개인지 못 들어요. 밖에 감싼 div 에 붙여요.', '지금 보고 있는 페이지의 링크에는 aria-current="page" 를 적어요. 색으로만 알리면 소리로는 몰라요.', '안에 role="menu" 를 넣지 않아요. 그것은 프로그램의 메뉴라서 Tab 이 아니라 화살표로 움직여야 해요.'],
    code: `<div class="page">
  <div class="menu" role="navigation" aria-label="주 메뉴">
    <ul>
      <li><a href="#today" aria-current="page">날씨</a></li>
      <li><a href="#trip">여행지</a></li>
      <li><a href="#bag">준비물</a></li>
    </ul>
  </div>
  <main id="today">오늘의 날씨</main>
</div>`,
    css: `.page {
  display: grid;
  grid-template-columns: 96px 1fr;
  width: 230px;
  overflow: hidden;
  border: 1px solid #a9b2c8;
  border-radius: 12px;
}
.menu {
  padding: 4px;
  background: #3451c6;
}
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
a {
  display: block;
  padding-left: 12px;
  border-radius: 8px;
  color: #fff;
  line-height: 40px;
  text-decoration: none;
}
[aria-current="page"] {
  background: #fff;
  color: #3451c6;
  font-weight: 700;
}
main {
  padding: 12px;
  color: #5f687c;
}`,
    say: '주 메뉴, 내비게이션 랜드마크',
    attrs: [['aria-label', '길잡이가 둘 이상일 때 서로 다른 이름', '주 메뉴'], ['aria-labelledby', '메뉴의 제목이 화면에 있을 때 그 글의 id', 'menu-title'], ['aria-current', '지금 보고 있는 곳의 링크에', 'page']],
    see: ['nav', 'make-nav', 'aria-current', 'role-menu', 'role-list', 'idea-landmarks'],
    kw: '롤 내비게이션 네비게이션 메뉴 사이드바 이동 링크 모음 랜드마크 nav 대신 gnb lnb',
  },
  {
    id: 'role-main', name: 'role="main"', ko: '본문 구역', cat: 'role', lv: 3, kind: 'role',
    easy: '이 페이지의 본문이라고 알려요. 낭독기를 쓰는 사람이 머리와 메뉴를 건너뛰고 바로 여기로 올 수 있어요. main 태그를 먼저 써요.',
    pro: '보이는 본문은 한 페이지에 하나예요. 페이지를 새로 열지 않고 화면만 갈아 끼우는 사이트라면 본문 상자는 그대로 두고 안의 내용만 바꿔요. article 이나 section 에 붙이면 원래의 뜻이 사라져요. 밖을 감싼 div 에 붙여요. 다른 페이지 안에 끼워 넣을 조각을 만든다면 붙이지 않아요. 그 페이지에 본문이 이미 있어요.',
    tips: ['페이지마다 되풀이되는 것은 밖에 둬요. 본문으로 왔는데 메뉴부터 들리면 건너뛴 보람이 없어요.', '새 내용을 불러오는 동안 이 상자를 통째로 지웠다 만들지 않아요. 읽고 있던 자리를 잃어요.'],
    code: `<div class="page">
  <header>나의 여행 기록</header>
  <nav aria-label="주 메뉴">메뉴</nav>
  <div class="main" role="main">
    <h1>제주 여행</h1>
    <p>비자림을 걸었어요.</p>
  </div>
  <footer>2026</footer>
</div>`,
    css: `.page {
  display: grid;
  grid-template-columns: 54px 1fr;
  gap: 4px;
  width: 230px;
}
header,
nav,
footer {
  padding: 4px 8px;
  border-radius: 6px;
  background: #e6e9f1;
  color: #5f687c;
  font-size: 12px;
}
header,
footer { grid-column: 1 / -1; }
.main {
  padding: 10px 14px 12px;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
}
h1 {
  margin: 0;
  font-size: 22px;
}
p { margin: 0; }`,
    say: '메인 랜드마크, 제주 여행',
    attrs: [['id', '본문 바로 가기 링크가 찾아올 이름', 'content'], ['aria-busy', '본문을 새로 불러오는 동안', 'true']],
    see: ['main', 'idea-skip-link', 'idea-landmarks', 'aria-busy', 'role-complementary'],
    kw: '롤 메인 본문 바로가기 중심 내용 랜드마크 콘텐츠 영역 건너뛰기 main 대신 SPA',
  },
  {
    id: 'role-complementary', name: 'role="complementary"', ko: '곁들이는 구역', cat: 'role', lv: 3, kind: 'role',
    easy: '본문을 돕지만 따로 떼어 놓아도 뜻이 통하는 구역이라고 알려요. aside 로 감싸면 똑같으니 그 태그가 먼저예요.',
    pro: '지금 날씨, 관련 글 목록, 준비물처럼 본문 곁에 두는 것에 맞아요. 본문과 나란한 자리에 두고 다른 구역 안에 깊이 넣지 않아요. aside 태그는 article 이나 section 안에 들어가면 이름을 붙여야만 이 역할이 돼요. 본문과 아무 상관이 없는 것은 곁들이가 아니라서 이름을 붙인 region 이 맞아요.',
    tips: ['하나뿐이어도 안의 제목과 이어 이름을 붙여요. 이름이 없으면 보조라는 말만 들려서 무엇인지 들어가 봐야 해요.', '글 사이에 낀 한두 줄짜리 덧붙임에는 note 가 맞아요. 이 역할은 일부러 찾아올 만큼 큰 구역에 붙여요.', '꼭 읽어야 하는 말은 여기에만 두지 않아요. 이 구역을 통째로 건너뛰는 사람이 있어요.'],
    code: `<div class="page">
  <main>
    <h1>제주 여행</h1>
    <p>비자림을 걸었어요. 숲 냄새가 좋았어요.</p>
  </main>
  <div class="side" role="complementary" aria-labelledby="bag">
    <h2 id="bag">준비물</h2>
    <p>우산<br>물병<br>모자</p>
  </div>
</div>`,
    css: `.page {
  display: grid;
  grid-template-columns: 1fr 92px;
  width: 240px;
  overflow: hidden;
  border: 1px solid #a9b2c8;
  border-radius: 12px;
}
main {
  padding: 12px;
  color: #5f687c;
  font-size: 14px;
}
h1,
h2 {
  margin: 0 0 4px;
  font-size: 17px;
}
p { margin: 0; }
.side {
  padding: 12px;
  background: #3451c6;
  color: #fff;
}`,
    say: '준비물, 보조 랜드마크',
    attrs: [['aria-labelledby', '안에 있는 제목의 id', 'bag'], ['aria-label', '안에 제목이 없을 때의 이름', '관련 글']],
    see: ['aside', 'role-note', 'role-region', 'role-main', 'idea-landmarks'],
    kw: '롤 컴플리멘터리 사이드바 옆 칸 관련 글 곁다리 보조 랜드마크 aside 대신',
  },
  {
    id: 'role-contentinfo', name: 'role="contentinfo"', ko: '사이트의 꼬리', cat: 'role', lv: 3, kind: 'role',
    easy: '만든 곳, 저작권, 약관처럼 사이트에 대한 정보를 모은 맨 아래 구역이라고 알려요. footer 태그를 쓸 수 있으면 적지 않아요.',
    pro: '페이지의 내용이 아니라 그 내용에 대한 정보라는 뜻이에요. 한 페이지에 하나만 둬요. footer 태그는 div 안에 있어도 이 역할이 돼요. article 이나 section 같은 구역 안에 들어가면 잃어요. 글 하나에 딸린 쓴 사람과 날짜는 여기가 아니라 그 글 안에 적어요.',
    tips: ['아래로 내릴 때마다 글이 이어지는 페이지에서는 꼬리에 닿지 못해요. 더 보기 단추로 바꾸거나 같은 링크를 옆 칸에도 둬요.', '도움말과 연락처는 모든 페이지에서 같은 차례로 둬요. 한 번 찾은 사람은 다음에도 그 자리를 찾아와요.'],
    code: `<div class="page">
  <main>여행 기록 24개</main>
  <div class="foot" role="contentinfo">
    <p><a href="#about">만든 사람</a> <a href="#rules">이용 약관</a></p>
    <small>© 2026 나의 여행 기록</small>
  </div>
</div>`,
    css: `.page {
  width: 230px;
  overflow: hidden;
  border: 1px solid #a9b2c8;
  border-radius: 12px;
}
main {
  padding: 10px 14px 26px;
  color: #5f687c;
}
.foot {
  padding: 14px;
  background: #3451c6;
  color: #fff;
}
p {
  display: flex;
  gap: 16px;
  margin: 0 0 4px;
  font-weight: 700;
}
a { color: #fff; }
small { font-size: 13px; }`,
    say: '콘텐츠 정보 랜드마크',
    attrs: [['aria-label', '하나뿐이면 안 적어요. 둘일 때만 이름을 달리 붙여요']],
    see: ['footer', 'make-footer', 'role-banner', 'role-article', 'idea-landmarks'],
    kw: '롤 콘텐트인포 푸터 꼬리말 하단 저작권 약관 회사 정보 랜드마크 footer 대신',
  },
  {
    id: 'role-region', name: 'role="region"', ko: '이름 붙은 구역', cat: 'role', lv: 3, kind: 'role',
    easy: '머리, 본문, 곁들이는 아니지만 따로 찾아올 만한 구역이라고 알려요. section 태그에 이름을 붙이면 저절로 돼요.',
    pro: 'aria-labelledby 나 aria-label 로 이름을 꼭 붙여요. 이름이 없으면 랜드마크로 치지 않아요. 안에서 따로 굴러가는 상자에는 이 역할과 tabindex="0" 을 같이 붙여요. 그래야 키보드로 들어가 화살표로 굴릴 수 있고, 들어온 곳이 어디인지도 들려요. 알아서 초점을 주는 브라우저도 있지만 저마다 달라서 적어 두는 쪽이 안전해요.',
    tips: ['좁은 화면에서 넘치는 표도 이 상자로 감싸요. 표는 그대로 두고 상자만 옆으로 굴러가요.', '초점이 왔을 때 테두리가 보여야 해요. 눈으로 보는 사람도 여기를 굴릴 수 있다는 것을 알아요.', '접었다 펴는 칸이 많은 페이지에서는 칸마다 붙이지 않아요. 구역 목록이 너무 길어져요.'],
    code: `<h2 id="hourly">시간별 날씨</h2>
<div class="hours" role="region" aria-labelledby="hourly" tabindex="0">
  <p>9시 <b>14도</b></p>
  <p>10시 <b>15도</b></p>
  <p>11시 <b>17도</b></p>
  <p>12시 <b>18도</b></p>
  <p>13시 <b>18도</b></p>
  <p>14시 <b>17도</b></p>
</div>`,
    css: `h2 {
  margin: 0 0 8px;
  font-size: 17px;
}
.hours {
  display: flex;
  width: 226px;
  overflow-x: auto;
  border-radius: 12px;
  background: #3451c6;
  color: #fff;
}
.hours:focus-visible {
  outline: 3px solid #ffd65a;
  outline-offset: -3px;
}
p {
  flex: none;
  width: 62px;
  margin: 0;
  padding: 14px 0;
  text-align: center;
}
p + p { border-left: 1px solid #fff4; }
b {
  display: block;
  font-size: 18px;
}`,
    say: '시간별 날씨, 영역 랜드마크',
    attrs: [['aria-labelledby', '구역의 제목 id. 이름이 꼭 있어야 해요', 'hourly'], ['tabindex', '안에서 굴러가는 상자에 초점을 줘요', '0']],
    see: ['section', 'aria-labelledby', 'idea-landmarks', 'css:overflow-x', 'attr-tabindex', 'role-group'],
    kw: '롤 리전 스크롤 상자 접근성 가로 스크롤 표 키보드로 굴리기 구역 이름 랜드마크 section',
  },
  {
    id: 'role-search', name: 'role="search"', ko: '찾는 구역', cat: 'role', lv: 2, kind: 'role',
    easy: '찾는 칸과 거르는 단추를 모은 구역이라고 알려요. search 태그로 감싸는 것과 같고, form 에 바로 붙이면 태그를 하나 덜 써요.',
    pro: 'form 에 붙이면 낭독기가 폼이 아니라 찾기 구역으로 알려요. 값을 보내는 일은 그대로예요. 글을 적는 칸이 없어도 골라서 거르는 구역이면 써요. 찾은 결과는 밖에 두고, 몇 개를 찾았는지는 role="status" 로 알려요. 사이트 전체를 찾는 칸과 목록을 거르는 칸이 같이 있으면 이름을 붙여 갈라요.',
    tips: ['input 에 바로 붙이지 않아요. 입력 칸이라는 뜻이 지워져서 글을 적는 곳인지 알 수 없어요.', '적는 대로 바로 걸러 주면 찾기 단추가 없어도 돼요. 대신 몇 개가 남았는지 그때그때 알려요.', '지금도 이렇게 쓴 사이트가 아주 많아요. 잘 돌아가고 있으면 search 태그로 서둘러 바꿀 까닭은 없어요.'],
    code: `<form class="find" role="search" aria-label="여행지">
  <input type="search" name="word" aria-label="도시 이름" value="제주">
  <button>찾기</button>
  <label><input type="checkbox" name="dry" checked> 비 안 오는 곳</label>
  <label><input type="checkbox" name="near"> 두 시간 안에 가는 곳</label>
</form>`,
    css: `.find {
  display: grid;
  grid-template-columns: 1fr 64px;
  gap: 8px;
  width: 226px;
  padding: 12px;
  border-radius: 14px;
  background: #3451c6;
  color: #fff;
}
[type="search"],
button {
  box-sizing: border-box;
  width: 100%;
  height: 40px;
  border: 0;
  border-radius: 8px;
  font: inherit;
}
[type="search"] { padding: 0 10px; }
button {
  background: #ffd65a;
  color: #26314f;
  font-weight: 700;
}
label { grid-column: 1 / -1; }
[type="checkbox"] {
  width: 18px;
  height: 18px;
  accent-color: #ffd65a;
  vertical-align: -4px;
}`,
    say: '여행지, 찾기 랜드마크',
    attrs: [['aria-label', '무엇을 찾는 곳인지. 찾기 구역이 둘이면 꼭 적어요', '여행지'], ['action', 'form 일 때 찾을 말을 보낼 주소', '/trips']],
    see: ['search', 'role-searchbox', 'make-search-form', 'role-status', 'form', 'js:make-live-search', 'role-form'],
    kw: '롤 서치 검색창 검색 폼 필터 거르기 검색 영역 랜드마크 form role search',
  },
  {
    id: 'role-form', name: 'role="form"', ko: '적어 보내는 구역', cat: 'role', lv: 3, kind: 'role',
    easy: '적어서 보내는 칸을 모은 구역이라고 알려요. form 태그에 이름을 붙이면 저절로 되니, div 로 짜인 옛 폼에나 적어요.',
    pro: '이름이 있어야 낭독기의 구역 목록에 나와요. 화면에 보이는 제목을 aria-labelledby 로 잇는 것이 가장 좋아요. 역할만 붙인 div 는 폼처럼 움직이지 않아요. 칸에서 Enter 를 눌러도 보내지지 않고, required 를 적어도 빈칸인 채 넘어가요. 그래서 되도록 form 태그로 바꿔요. 찾는 폼에는 이것 대신 search 를 붙여요.',
    tips: ['모든 폼에 이름을 붙일 것까지는 없어요. 문의나 예약처럼 일부러 찾아오는 폼에만 붙여요.', '페이지가 통째로 폼 하나라면 붙이지 않아도 돼요. 본문으로 가면 바로 폼이 나와요.', '칸 하나하나에 붙이지 않아요. 칸에는 label 이, 칸의 묶음에는 fieldset 이 있어요.'],
    code: `<div class="ask" role="form" aria-labelledby="ask">
  <h2 id="ask">여행 물어보기</h2>
  <label>이름 <input name="who" autocomplete="name" value="가람"></label>
  <label>도시 <input name="city" value="강릉"></label>
  <button type="button">보내기</button>
</div>`,
    css: `.ask {
  display: grid;
  grid-template-columns: 132px 72px;
  gap: 8px;
  width: max-content;
  padding: 0 12px 12px;
  border: 2px solid #3451c6;
  border-radius: 12px;
}
h2 {
  grid-column: 1 / -1;
  margin: 0 -12px;
  padding: 6px 12px;
  background: #3451c6;
  color: #fff;
  font-size: 16px;
}
label {
  display: flex;
  gap: 8px;
  align-items: center;
}
label:first-of-type { grid-column: 1 / -1; }
input {
  flex: 1;
  width: 0;
  height: 38px;
  border: 1px solid #a9b2c8;
  border-radius: 8px;
  font: inherit;
  text-indent: 8px;
}
button {
  height: 40px;
  border: 0;
  border-radius: 8px;
  background: #26314f;
  color: #fff;
  font: 700 15px sans-serif;
}`,
    say: '여행 물어보기, 폼 랜드마크',
    attrs: [['aria-labelledby', '폼의 제목 id. 이름이 꼭 있어야 해요', 'ask'], ['aria-label', '보이는 제목이 없을 때의 이름', '문의']],
    see: ['form', 'fieldset', 'role-search', 'role-group', 'attr-required', 'idea-landmarks'],
    kw: '롤 폼 서식 양식 입력 구역 랜드마크 문의 폼 form 이름 붙이기 div 폼',
  },
  {
    id: 'role-article', name: 'role="article"', ko: '따로 떼어도 되는 글', cat: 'role', lv: 3, kind: 'role',
    easy: '그것만 떼어 내도 뜻이 통하는 글 한 편이라고 알려요. article 태그가 하는 일이라, 태그를 못 바꾸는 글 목록에나 적어요.',
    pro: '랜드마크가 아니라서 구역 목록에는 나오지 않아요. 글에서 글로 건너뛰는 키가 있는 낭독기는 이 역할을 보고 움직여요. 글 안에 또 넣은 글은 바깥 글에 딸린 것이라는 뜻이라서 댓글에 맞아요. 계속 이어서 불러오는 글 목록이라면 감싼 상자에 feed 를 붙이고 글마다 몇 번째인지도 알려요.',
    tips: ['이름은 제목과 이어 둬요. 댓글처럼 제목이 없는 글은 나래의 댓글처럼 쓴 사람으로 지어요.', '글을 둘로 나누어 앞쪽만 보여 줄 때도 article 은 하나예요. 이어지는 글을 새 글로 만들지 않아요.'],
    code: `<div class="post" role="article" aria-labelledby="post">
  <h2 id="post">비 오는 제주</h2>
  <p>숲이 한결 짙어 보였어요.</p>
  <div class="reply" role="article" aria-label="나래의 댓글">
    <p>저도 우산 챙겨서 갈래요.</p>
  </div>
</div>`,
    css: `.post {
  width: 206px;
  padding: 12px 14px;
  border-radius: 14px;
  background: #dbe1ff;
  color: #26314f;
}
h2 {
  margin: 0;
  font-size: 18px;
}
p { margin: 0; }
.reply {
  margin: 10px 0 0 22px;
  padding: 8px 12px;
  border-radius: 12px 12px 0 12px;
  background: #fff;
  font-size: 14px;
}`,
    say: '비 오는 제주, 글',
    attrs: [['aria-labelledby', '글 제목의 id', 'post'], ['aria-label', '제목이 없는 글의 이름', '나래의 댓글'], ['aria-posinset', 'feed 안에 있을 때 몇 번째 글인지', '3']],
    see: ['article', 'role-feed', 'make-comments', 'vs-article-section', 'aria-posinset'],
    kw: '롤 아티클 글 한 편 댓글 게시물 포스트 기사 게시글 블로그 article 대신',
  },
  {
    id: 'role-application', name: 'role="application"', ko: '키를 넘겨받는 구역', cat: 'role', lv: 3, kind: 'role',
    easy: '안에서 누르는 키를 낭독기가 가로채지 않고 페이지에 넘기는 구역이에요. 지도나 그림판처럼 조작을 모두 직접 만든 곳에만 써요.',
    pro: '낭독기는 화살표와 글자 키를 글을 읽어 내려가는 단축키로 써요. 이 안에서는 그것이 꺼지고 거의 모든 키를 JS 가 받아요. 대신 글을 한 줄씩 읽을 수도 없어서, 초점이 가지 않는 글은 듣기 어려워요. 이름을 꼭 붙이고, 꼭 읽어야 할 글은 aria-describedby 로 이어요. 슬라이더나 탭처럼 맞는 역할이 있으면 그것이 먼저예요. 그런 역할 안에서는 낭독기가 알아서 화살표를 넘겨줘요.',
    tips: ['body 나 본문 전체에 붙이지 않아요. 낭독기로 페이지를 읽을 길이 막혀요.', '어떤 키를 쓰는지 글로 적어 둬요. 여기서는 낭독기가 조작 방법을 알려 주지 못해요.', '움직인 결과를 output 으로 들려줘요. 눈으로 못 보면 키를 눌러도 아무 일이 없는 것 같아요.'],
    code: `<div class="photo" role="application" tabindex="0" aria-label="사진 자르기">
  <img src="mountain.svg" alt="해가 뜬 산" width="160" height="100">
  <span></span>
</div>
<output>화살표로 틀을 옮겨요.</output>
<script>
  const frame = document.querySelector('span');
  let x = 70;
  let y = 10;
  frame.parentNode.addEventListener('keydown', (e) => {
    if (!e.key.startsWith('Arrow')) return;
    e.preventDefault();
    x += { ArrowLeft: -10, ArrowRight: 10 }[e.key] ?? 0;
    y += { ArrowUp: -10, ArrowDown: 10 }[e.key] ?? 0;
    x = Math.min(90, Math.max(0, x));
    y = Math.min(50, Math.max(0, y));
    frame.style.translate = \`\${x}px \${y}px\`;
    document.querySelector('output').textContent = \`왼쪽 \${x}, 위쪽 \${y}\`;
  });
</script>`,
    css: `.photo {
  position: relative;
  width: 160px;
  height: 100px;
  overflow: hidden;
  border-radius: 8px;
}
.photo:focus-visible {
  outline: 3px solid #3451c6;
  outline-offset: 2px;
}
span {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 70px;
  height: 50px;
  border: 3px solid #fff;
  outline: 160px solid #0f1738b3;
  translate: 70px 10px;
}
output {
  display: block;
  margin-top: 8px;
}`,
    say: '사진 자르기, 응용 프로그램',
    attrs: [['aria-label', '무엇을 하는 곳인지. 꼭 적어요', '사진 자르기'], ['tabindex', '들어올 수 있게 초점을 줘요', '0'], ['aria-describedby', '쓰는 법을 적은 글의 id', 'help'], ['aria-roledescription', '응용 프로그램 대신 읽을 말', '지도']],
    see: ['attr-tabindex', 'aria-roledescription', 'aria-describedby', 'role-slider', 'role-toolbar', 'js:event-keydown'],
    kw: '롤 어플리케이션 애플리케이션 단축키 안먹힘 화살표 키 가로채기 지도 게임 그림판 포커스 모드',
  },
  {
    id: 'role-note', name: 'role="note"', ko: '덧붙이는 글', cat: 'role', lv: 3, kind: 'role',
    easy: '본문에 덧붙이는 짧은 글이라고 알려요. 알아 두면 좋은 말을 색 상자에 따로 담았을 때, 그 뜻을 소리로도 전해요.',
    pro: '같은 뜻을 가진 HTML 태그가 없어서 p 나 div 에 이 역할을 붙여요. 랜드마크가 아니라 글을 읽어 내려가다 만나는 것이에요. 일부러 찾아올 만큼 큰 곁들이라면 aside 를 써요. 방금 생긴 일을 바로 알리는 상자에는 alert 나 status 가 맞아요. 이 역할은 글이 바뀌어도 스스로 읽어 주지 않아요.',
    tips: ['조심하라는 뜻을 색이나 그림으로만 전하지 않아요. 글 맨 앞에 알아 두기, 조심 같은 말을 적어요.', '이 역할을 따로 말해 주지 않는 낭독기도 있어요. 붙이지 않아도 뜻이 통하게 글을 써요.'],
    code: `<p>한라산에는 12월부터 눈이 쌓여요.</p>
<p class="memo" role="note">
  <b>알아 두기</b>
  눈신은 입구에서 빌려줘요.
</p>`,
    css: `p {
  width: 220px;
  margin: 0;
}
.memo {
  box-sizing: border-box;
  margin: 10px 0 0 14px;
  padding: 10px 14px 14px;
  background: linear-gradient(315deg, #0000 13px, #ffe48f 14px);
  color: #26314f;
  font-size: 14px;
  rotate: -2deg;
}
b { display: block; }`,
    say: '메모, 알아 두기 눈신은 입구에서 빌려줘요.',
    attrs: [['aria-label', '덧붙임이 여럿일 때 구별할 이름', '신발 안내'], ['aria-details', '본문의 말에서 이 덧붙임을 가리킬 때', 'memo']],
    see: ['aside', 'role-complementary', 'aria-details', 'role-status', 'css:make-alert-box'],
    kw: '롤 노트 메모 참고 안내 상자 팁 박스 주의 사항 콜아웃 callout 알아두기',
  },
  {
    id: 'role-group', name: 'role="group"', ko: '함께 묶인 것들', cat: 'role', lv: 2, kind: 'role',
    easy: '서로 딸린 단추나 칸을 한 묶음으로 알려요. 묶음의 이름을 먼저 읽어 줘서, 빼기와 더하기가 무엇의 단추인지 알 수 있어요.',
    pro: '폼의 입력 칸을 묶을 때는 fieldset 과 legend 가 먼저예요. 단추 묶음처럼 fieldset 이 어울리지 않는 곳에 이 역할을 써요. region 과 달리 구역 목록에는 나오지 않아요. 조작은 하나도 바뀌지 않아서 안의 것을 Tab 으로 하나씩 들러요. 화살표로 옮겨 다니게 하려면 toolbar 나 radiogroup 을 써요. 나무 목록에서 가지를 묶을 때도 이 역할을 붙여요.',
    tips: ['이름을 꼭 붙여요. 이름 없는 묶음은 들어가도 무엇의 묶음인지 말해 주지 못해요.', '묶음 안에 묶음을 겹겹이 넣지 않아요. 칸 하나에 들를 때마다 바깥 이름까지 줄줄이 들려요.'],
    code: `<div class="people" role="group" aria-labelledby="who">
  <span id="who">떠나는 사람</span>
  <button type="button" aria-label="빼기">−</button>
  <output>2명</output>
  <button type="button" aria-label="더하기">+</button>
</div>
<script>
  const [minus, plus] = document.querySelectorAll('button');
  let people = 2;
  const change = (step) => {
    people = Math.min(9, Math.max(1, people + step));
    document.querySelector('output').textContent = \`\${people}명\`;
  };
  minus.addEventListener('click', () => change(-1));
  plus.addEventListener('click', () => change(1));
</script>`,
    css: `.people {
  display: grid;
  grid-template-columns: 48px 1fr 48px;
  align-items: center;
  width: 200px;
  padding: 10px;
  border: 1px solid #a9b2c8;
  border-radius: 16px;
  text-align: center;
}
#who {
  grid-column: 1 / -1;
  margin-bottom: 6px;
  font-weight: 700;
}
button {
  height: 48px;
  border: 0;
  border-radius: 50%;
  background: #dbe1ff;
  color: #3451c6;
  font: 700 26px/1 sans-serif;
}
output {
  font-size: 26px;
  font-weight: 700;
}`,
    say: '떠나는 사람, 묶음, 빼기, 단추',
    attrs: [['aria-labelledby', '묶음의 이름이 될 글의 id', 'who'], ['aria-label', '이름이 화면에 없을 때', '떠나는 사람'], ['aria-disabled', '묶음 전체를 지금 못 쓸 때', 'true']],
    see: ['fieldset', 'make-quantity', 'role-radiogroup', 'role-toolbar', 'role-region', 'aria-labelledby'],
    kw: '롤 그룹 버튼 그룹 묶기 단추 묶음 관련 칸 모으기 fieldset 대신 수량 인원',
  },
  {
    id: 'role-radiogroup', name: 'role="radiogroup" · role="radio"', ko: '하나만 고르는 묶음', cat: 'role', lv: 3, kind: 'role',
    easy: '여럿 가운데 하나만 고르는 묶음과 그 안의 고를 것이에요. input type="radio" 를 CSS 로 꾸며도 거의 다 되니 그쪽을 먼저 써요.',
    pro: '묶음에는 이름을, 고를 것에는 aria-checked 를 꼭 적어요. Tab 은 묶음에 한 번만 들러 고른 것에 멈춰요. 안에서는 화살표로 옮기고, 옮기는 대로 바로 골라져요. 끝에서 더 가면 처음으로 돌아와요. 그래서 고른 것만 tabindex 가 0 이고 나머지는 -1 이에요. 아직 아무것도 안 골랐을 때는 스페이스로 골라요.',
    tips: ['처음에 아무것도 안 골라 두었다면 첫째에 tabindex="0" 을 줘요. 모두 -1 이면 Tab 으로 들어올 수 없어요.', '고르자마자 페이지를 옮기지 않아요. 화살표로 지나가기만 해도 골라져서 원하는 것에 닿지 못해요.', '폼을 보낼 때 고른 값이 실리지 않아요. 숨긴 input 에 옮겨 적거나 진짜 라디오를 써요.'],
    code: `<div class="rides" role="radiogroup" aria-label="타고 갈 것">
  <span role="radio" aria-checked="true" tabindex="0">기차</span>
  <span role="radio" aria-checked="false" tabindex="-1">버스</span>
  <span role="radio" aria-checked="false" tabindex="-1">비행기</span>
</div>
<script>
  const rides = [...document.querySelectorAll('[role="radio"]')];
  const pick = (now) => rides.forEach((ride, i) => {
    ride.ariaChecked = i === now;
    ride.tabIndex = i === now ? 0 : -1;
    if (i === now) ride.focus();
  });
  rides.forEach((ride, i) => {
    ride.addEventListener('click', () => pick(i));
    ride.addEventListener('keydown', (e) => {
      const step = { ArrowLeft: 2, ArrowRight: 1 }[e.key];
      if (step) pick((i + step) % 3);
    });
  });
</script>`,
    css: `.rides {
  display: flex;
  width: 222px;
  padding: 4px;
  border-radius: 28px;
  background: #e6e9f1;
}
[role="radio"] {
  flex: 1;
  border-radius: 24px;
  color: #4d566b;
  line-height: 46px;
  text-align: center;
  cursor: pointer;
}
[aria-checked="true"] {
  background: #3451c6;
  color: #fff;
  font-weight: 700;
}
[role="radio"]:focus-visible {
  outline: 3px solid #26314f;
  outline-offset: 2px;
}`,
    say: '기차, 라디오 단추, 체크됨',
    attrs: [['aria-checked', '골랐는지. radio 마다 꼭 적어요', 'true · false'], ['aria-required', '꼭 골라야 하는지. 묶음에 적어요', 'true'], ['tabindex', '고른 것은 0, 나머지는 -1', '0 · -1']],
    see: ['input-radio', 'aria-checked', 'aria-required', 'make-radio-cards', 'role-group', 'vs-checkbox-radio'],
    kw: '라디오그룹 라디오 버튼 하나만 선택 세그먼트 컨트롤 segmented 커스텀 라디오 화살표 이동',
  },
  {
    id: 'role-checkbox', name: 'role="checkbox"', ko: '직접 만든 체크 상자', cat: 'role', lv: 3, kind: 'role',
    easy: '다른 태그로 만든 칸을 체크 상자라고 알려요. input type="checkbox" 를 CSS 로 꾸미는 쪽이 먼저이고, 그럴 수 없을 때만 써요.',
    pro: 'aria-checked 에 true 나 false 를 적고 누를 때마다 JS 로 바꿔요. 빠뜨리면 체크 안 된 것으로 쳐요. 스페이스로 켜고 꺼요. 단추와 달리 Enter 는 약속에 없어요. 폼을 보낼 때 값이 실리지 않고, label 을 눌러도 켜지지 않고, required 로 막지도 못해요. 진짜 체크 상자를 쓰면 이 모두가 저절로 돼요.',
    tips: ['안에 든 것은 글로만 읽혀요. 약관 보기 같은 링크를 안에 넣으면 링크인 줄 모르니 밖에 둬요.', 'button 태그에 붙이면 초점과 스페이스가 저절로 돼요. Enter 로도 눌리는 것만 진짜와 달라요.', '이름에 체크됨이라는 말을 넣지 않아요. 상태는 aria-checked 가 말해 줘요.'],
    code: `<div class="item" role="checkbox" aria-checked="true" tabindex="0">우산</div>
<div class="item" role="checkbox" aria-checked="false" tabindex="0">모자</div>
<script>
  for (const item of document.querySelectorAll('.item')) {
    const toggle = () => {
      item.ariaChecked = item.ariaChecked !== 'true';
    };
    item.addEventListener('click', toggle);
    item.addEventListener('keydown', (e) => {
      if (e.key !== ' ') return;
      e.preventDefault();
      toggle();
    });
  }
</script>`,
    css: `.item {
  box-sizing: border-box;
  display: inline-grid;
  place-items: center;
  width: 104px;
  height: 104px;
  margin-right: 8px;
  padding: 12px 0 8px;
  border: 2px dashed #737988;
  border-radius: 18px;
  font-weight: 700;
  cursor: pointer;
}
.item::before {
  content: '';
  width: 14px;
  height: 28px;
  border: solid #c9cedb;
  border-width: 0 8px 8px 0;
  rotate: 45deg;
}
[aria-checked="true"] {
  border: 2px solid #3451c6;
  background: #3451c6;
  color: #fff;
}
[aria-checked="true"]::before { border-color: #ffd65a; }
.item:focus-visible {
  outline: 3px solid #26314f;
  outline-offset: 2px;
}`,
    say: '우산, 체크 상자, 체크됨',
    attrs: [['aria-checked', '체크됐는지. mixed 는 일부만', 'true · false · mixed'], ['tabindex', '0 을 적어야 초점이 와요', '0'], ['aria-readonly', '보여 주기만 하고 못 바꿀 때', 'true']],
    see: ['input-checkbox', 'aria-checked', 'role-switch', 'css:idea-custom-checkbox', 'vs-checkbox-radio', 'js:event-keydown'],
    kw: '롤 체크박스 커스텀 체크박스 div 체크 선택 카드 여러 개 고르기 스페이스 토글',
  },
  {
    id: 'role-switch', name: 'role="switch"', ko: '켜고 끄는 단추', cat: 'role', lv: 3, kind: 'role',
    easy: '누르면 바로 켜지고 꺼지는 스위치라고 화면 낭독기에 알려요. 체크 상자에 붙이면 체크됨 대신 켜짐과 꺼짐으로 읽어요.',
    pro: 'input type="checkbox" 에 붙이면 켜진 상태를 브라우저가 checked 로 알아서 알려 줘요. button 에 붙이면 aria-checked 를 JS 로 바꿔야 해요. 값은 true 와 false 뿐이고, 체크 상자와 달리 mixed(일부만 켜짐)는 쓸 수 없어요. 안의 내용은 글로만 읽혀서, 스위치 안에 제목이나 링크를 넣지 않아요.',
    tips: ['켜는 순간 바로 바뀌는 설정에 써요. 보내기를 눌러야 바뀌는 폼에는 보통 체크 상자가 나아요.', '이름은 비 소식 알림처럼 무엇을 켜는지로 지어요. 켜졌는지에 따라 이름까지 바꾸지 않아요.', '스페이스로도 켜고 꺼져야 해요. 체크 상자에 붙이면 저절로 돼요.'],
    code: `<label class="switch">
  비 소식 알림
  <input type="checkbox" role="switch" checked>
</label>`,
    css: `.switch {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}
input {
  appearance: none;
  width: 48px;
  height: 28px;
  margin: 0;
  border-radius: 14px;
  background: radial-gradient(circle at 14px, #fff 10px, #0000 11px) no-repeat;
  background-color: #737988;
}
input:checked {
  background-position-x: 20px;
  background-color: #3451c6;
}`,
    say: '비 소식 알림, 스위치, 켜짐',
    attrs: [['aria-checked', '켜졌는지. 체크 상자에 붙이면 안 적어요', 'true · false'], ['aria-label', '보이는 이름이 없을 때의 이름']],
    see: ['role-checkbox', 'aria-checked', 'input-checkbox', 'label', 'css:appearance', 'css:checked'],
    kw: '토글 스위치 on off 켜기 끄기 설정 아이폰 스위치 접근성',
  },
  {
    id: 'role-textbox', name: 'role="textbox"', ko: '직접 만든 적는 칸', cat: 'role', lv: 3, kind: 'role',
    easy: '글을 적는 칸이라고 알려요. input 과 textarea 가 먼저이고, 사진 밑이나 글 가운데를 바로 고치게 만든 곳에 써요.',
    pro: 'contenteditable 은 글을 고칠 수 있게 할 뿐, 입력 칸이라는 역할을 주지는 않아요. 그래서 이 역할과 이름을 같이 적어요. 한 줄짜리면 Enter 를 JS 로 막고 aria-multiline="false" 를 적어요. 안 적으면 크롬은 여러 줄 칸이라고 알려요. 폼과 함께 보내지지 않으니 보내기 전에 textContent 를 읽어 숨긴 input 에 옮겨요. input 처럼 이름표가 이어지지도 않아서 aria-labelledby 를 써요.',
    tips: ['contenteditable="plaintext-only" 면 붙여 넣은 글의 굵기와 색이 안 따라와요.', '한글을 맞추는 동안의 Enter 도 keydown 으로 와요. Enter 로 보내는 칸이면 e.isComposing 인 때는 건너뛰어요.', '적던 글을 JS 로 다시 그리면 커서가 맨 앞으로 튀어요. 초점이 떠난 다음에 다듬어요.'],
    code: `<div class="photo">
  <img src="mountain.svg" alt="해가 뜬 산" width="144" height="90">
  <div role="textbox" aria-label="사진 이름" aria-multiline="false"
    contenteditable="plaintext-only">첫눈 온 날</div>
</div>
<script>
  const name = document.querySelector('[role="textbox"]');
  name.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    name.blur();
  });
</script>`,
    css: `.photo {
  width: 144px;
  padding: 10px 10px 8px;
  background: #fff;
  box-shadow: 0 2px 10px #26314f59;
  rotate: -3deg;
}
img { display: block; }
[role="textbox"] {
  margin-top: 8px;
  border-bottom: 2px dashed #3451c6;
  color: #26314f;
  font-weight: 700;
  line-height: 30px;
  text-align: center;
}
[role="textbox"]:focus-visible {
  border-bottom-style: solid;
  outline: 0;
  background: #dbe1ff;
}`,
    say: '사진 이름, 입력 칸, 첫눈 온 날',
    attrs: [['aria-label', '무엇을 적는 칸인지. 꼭 있어야 해요', '사진 이름'], ['aria-multiline', '여러 줄을 적는 칸인지', 'true · false'], ['aria-placeholder', '빈칸일 때 보여 주는 본보기 글', '사진 이름을 적어요'], ['aria-readonly', '지금은 못 고치는지', 'true']],
    see: ['input', 'textarea', 'attr-contenteditable', 'aria-multiline', 'aria-placeholder', 'role-searchbox'],
    kw: '롤 텍스트박스 에디터 편집기 글 바로 고치기 인라인 편집 div 입력창 contenteditable 안읽힘',
  },
  {
    id: 'role-searchbox', name: 'role="searchbox"', ko: '찾을 말을 적는 칸', cat: 'role', lv: 3, kind: 'role',
    easy: '찾을 말을 적는 칸이라고 알려요. input type="search" 에는 저절로 붙어 있어요. type="text" 를 바꿀 수 없을 때만 적어요.',
    pro: '하는 일은 보통 입력 칸과 같고 읽는 말만 검색 칸으로 바뀌어요. type="search" 가 덤으로 주는 지우기 단추는 따라오지 않아요. 휴대폰 자판의 Enter 자리를 찾기로 바꾸려면 enterkeyhint="search" 를 같이 적어요. 적는 동안 추천 말이 목록으로 뜨면 이것 대신 combobox 를 써요.',
    tips: ['칸에 붙이는 역할이에요. 칸과 단추를 감싼 구역에는 role="search" 를 붙여요.', '지우기 단추가 거슬려서 text 를 쓴다면 type 은 search 로 두고 CSS 로 감춰요. ::-webkit-search-cancel-button 이에요.', '돋보기 그림은 이름이 되지 못해요. label 이나 aria-label 로 무엇을 찾는 칸인지 적어요.'],
    code: `<input type="text" role="searchbox" aria-label="도시 이름"
  enterkeyhint="search" value="주">
<ul>
  <li hidden>서울</li>
  <li hidden>부산</li>
  <li>제주</li>
  <li hidden>강릉</li>
  <li>전주</li>
</ul>
<script>
  const box = document.querySelector('input');
  const cities = document.querySelectorAll('li');
  box.addEventListener('input', () => {
    for (const city of cities) {
      city.hidden = !city.textContent.includes(box.value);
    }
  });
</script>`,
    css: `input {
  box-sizing: border-box;
  width: 210px;
  height: 44px;
  padding: 0 14px 0 44px;
  border: 2px solid #3451c6;
  border-radius: 22px;
  background:
    radial-gradient(circle at 22px 18px, #0000 5px, #3451c6 6px 8px, #0000 9px),
    linear-gradient(45deg, #0000 46%, #3451c6 46% 54%, #0000 54%)
      26px 22px / 10px 10px no-repeat;
  font: inherit;
}
ul {
  width: 180px;
  margin: 8px 0 0 14px;
  padding: 0;
  list-style: none;
}
li {
  border-bottom: 1px solid #c9cedb;
  line-height: 38px;
}`,
    say: '도시 이름, 검색 칸, 주',
    attrs: [['aria-label', '무엇을 찾는 칸인지', '도시 이름'], ['enterkeyhint', '휴대폰 자판의 Enter 자리에 적을 말', 'search'], ['aria-controls', '바로바로 걸러지는 목록의 id', 'cities']],
    see: ['input-search', 'role-search', 'role-combobox', 'role-textbox', 'attr-enterkeyhint', 'js:make-live-search'],
    kw: '롤 서치박스 검색창 검색어 입력 찾기 칸 input search x 버튼 없애기 실시간 검색',
  },
  {
    id: 'role-combobox', name: 'role="combobox"', ko: '적으면서 고르는 칸', cat: 'role', lv: 3, kind: 'role',
    easy: '글을 적으면 아래에 고를 것이 뜨는 칸이라고 알려요. 고르기만 하면 select, 추천 말만 보여 주면 datalist 로 되니 그것을 먼저 써요.',
    pro: '역할은 감싼 상자가 아니라 입력 칸에 바로 붙여요. ARIA 1.1 때는 상자에 붙이라고 해서 옛 글에는 그렇게 적혀 있어요. aria-expanded 로 열렸는지, aria-controls 로 어느 목록인지 알려요. 아래 화살표로 목록에 들어가고, Enter 로 고르고, Esc 로 닫아요. 그동안에도 초점은 입력 칸에 두고 aria-activedescendant 로 고를 것을 가리켜요.',
    tips: ['목록이 떴다고 초점을 목록으로 옮기지 않아요. 옮기면 이어서 적을 수가 없어요.', '화살표로 고를 것을 옮기는 코드는 aria-activedescendant 의 예시에 있어요. 목록 대신 입력 칸에서 키를 받게 고쳐 써요.', '추천이 몇 개 떴는지 말해 주지 않는 낭독기도 있어요. 곁에 role="status" 로 세 곳을 찾았다고 알려요.'],
    code: `<input role="combobox" aria-label="도시" autocomplete="off" value="부"
  aria-expanded="true" aria-controls="list" aria-activedescendant="city-1">
<ul id="list" role="listbox" aria-label="도시">
  <li id="city-1" role="option" aria-selected="true">부산</li>
  <li id="city-2" role="option" aria-selected="false">부여</li>
</ul>
<script>
  const box = document.querySelector('input');
  const list = document.querySelector('ul');
  const open = (yes) => {
    list.hidden = !yes;
    box.ariaExpanded = yes;
  };
  box.addEventListener('input', () => open(box.value !== ''));
  box.addEventListener('keydown', (e) => e.key === 'Escape' && open(false));
  list.addEventListener('click', (e) => {
    box.value = e.target.textContent;
    open(false);
  });
</script>`,
    css: `input {
  box-sizing: border-box;
  width: 210px;
  height: 44px;
  padding: 0 12px;
  border: 2px solid #26314f;
  border-radius: 10px;
  font: inherit;
}
input[aria-expanded="true"] { border-radius: 10px 10px 0 0; }
ul {
  box-sizing: border-box;
  width: 210px;
  margin: 0;
  padding: 0;
  overflow: hidden;
  border: 2px solid #26314f;
  border-top: 0;
  border-radius: 0 0 10px 10px;
  list-style: none;
}
li {
  padding-left: 12px;
  line-height: 40px;
}
[aria-selected="true"] {
  background: #ffd65a;
  color: #26314f;
  font-weight: 700;
}`,
    say: '도시, 콤보 상자, 펼쳐짐, 부',
    attrs: [['aria-expanded', '목록이 떴는지. 꼭 적어요', 'true · false'], ['aria-controls', '뜨는 목록의 id. 꼭 적어요', 'list'], ['aria-activedescendant', '지금 가리키는 고를 것의 id', 'city-1'], ['aria-autocomplete', '추천을 어떻게 보여 주는지', 'list · both · none'], ['aria-haspopup', '뜨는 것이 목록이 아닐 때 그 종류', 'grid · tree · dialog']],
    see: ['datalist', 'select', 'aria-activedescendant', 'aria-autocomplete', 'role-listbox', 'js:make-autocomplete'],
    kw: '롤 콤보박스 자동완성 추천 검색어 셀렉트 박스 커스텀 select 검색되는 셀렉트 드롭다운',
  },
  {
    id: 'role-listbox', name: 'role="listbox" · role="option"', ko: '고르는 목록', cat: 'role', lv: 3, kind: 'role',
    easy: '고르는 목록과 그 안의 고를 것이에요. select 로 되면 그것이 먼저이고, 색 견본처럼 꾸민 목록을 늘 펼쳐 둘 때 써요.',
    pro: '목록에는 이름을, 고를 것에는 aria-selected 를 적어요. 초점은 목록에 한 번만 멈추고 안에서는 위아래 화살표로 옮겨요. 다섯 개가 넘으면 Home 과 End 로 양 끝에 가게 해요. 일곱 개가 넘으면 글자를 쳐서 찾아가게도 해요. 고를 것 안의 내용은 글로만 읽혀요. 단추나 링크가 들어 있다면 grid 를 써요.',
    tips: ['고를 것의 이름을 모두 같은 말로 시작하지 않아요. 앞부분을 매번 다 들어야 하고 글자를 쳐서 찾기도 어려워요.', '화살표를 누를 때 페이지까지 같이 굴러가면 keydown 에서 e.preventDefault() 를 불러요.', '링크를 모은 메뉴에는 붙이지 않아요. 고른 값이 남는 목록에 쓰는 역할이에요.'],
    code: `<ul role="listbox" aria-label="바탕색" tabindex="0" aria-activedescendant="sea">
  <li id="sea" role="option" aria-selected="true">바다색</li>
  <li id="forest" role="option" aria-selected="false">숲색</li>
  <li id="sunset" role="option" aria-selected="false">노을색</li>
</ul>
<script>
  const list = document.querySelector('ul');
  const pick = (next) => {
    if (!next) return;
    list.querySelector('[aria-selected="true"]').ariaSelected = false;
    next.ariaSelected = true;
    list.setAttribute('aria-activedescendant', next.id);
  };
  list.addEventListener('click', (e) => pick(e.target.closest('li')));
  list.addEventListener('keydown', (e) => {
    const now = list.querySelector('[aria-selected="true"]');
    if (e.key === 'ArrowDown') pick(now.nextElementSibling);
    if (e.key === 'ArrowUp') pick(now.previousElementSibling);
  });
</script>`,
    css: `ul {
  width: 180px;
  margin: 0;
  padding: 0;
  overflow: hidden;
  border: 1px solid #a9b2c8;
  border-radius: 12px;
  list-style: none;
}
ul:focus-visible { outline: 3px solid #26314f; }
li {
  --swatch: #3451c6;
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 0 12px;
  line-height: 42px;
}
li::before {
  content: '';
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--swatch);
}
li:nth-child(2) { --swatch: #4f7a5a; }
li:nth-child(3) { --swatch: #e0762f; }
[aria-selected="true"] {
  background: #dbe1ff;
  color: #26314f;
  font-weight: 700;
}`,
    say: '바다색, 선택됨, 3개 중 1번째',
    attrs: [['aria-selected', '골랐는지. option 마다 적어요', 'true · false'], ['aria-activedescendant', '초점을 목록에 둔 채 가리키는 것의 id', 'sea'], ['aria-multiselectable', '여럿을 고를 수 있는지', 'true'], ['aria-orientation', '옆으로 늘어놓은 목록이면', 'horizontal']],
    see: ['select', 'aria-selected', 'aria-multiselectable', 'role-combobox', 'role-grid', 'vs-select-radio'],
    kw: '롤 리스트박스 옵션 선택 목록 색 고르기 커스텀 셀렉트 화살표로 고르기 option 꾸미기',
  },
  {
    id: 'role-slider', name: 'role="slider"', ko: '끌어서 맞추는 조절기', cat: 'role', lv: 3, kind: 'role',
    easy: '정해진 범위 안에서 값을 맞추는 조절기라고 알려요. 곧은 막대면 input type="range" 가 먼저이고, 둥근 다이얼처럼 못 만드는 모양에 써요.',
    pro: 'aria-valuenow 에 지금 값을 꼭 적어요. 양 끝이 0 과 100 이 아니면 aria-valuemin 과 aria-valuemax 도 적어요. 오른쪽과 위 화살표는 올리고, 왼쪽과 아래 화살표는 내려요. Home 과 End 는 양 끝으로 보내요. 숫자만 들어서는 모를 값이면 aria-valuetext 에 읽을 말을 적어요. 손잡이가 둘이면 손잡이마다 이 역할과 이름을 따로 붙여요.',
    tips: ['휴대폰 낭독기에서는 직접 만든 조절기가 안 움직이기도 해요. range 로 되는 모양이면 역할부터 찾지 않아요.', '칸이 많으면 Page Up 과 Page Down 으로 크게 움직이게 해요. 화살표를 백 번 누르게 하지 않아요.', '가장 작은 값과 큰 값 두 손잡이도 range 두 개를 겹쳐 만들 수 있어요. 키보드는 그대로 따라와요.'],
    code: `<div class="dial" role="slider" tabindex="0" aria-label="가는 방향"
  aria-valuemax="7" aria-valuenow="1" aria-valuetext="북동"></div>
<script>
  const names = ['북', '북동', '동', '남동', '남', '남서', '서', '북서'];
  const dial = document.querySelector('.dial');
  const turn = (to) => {
    dial.ariaValueNow = (to + 8) % 8;
    dial.ariaValueText = names[dial.ariaValueNow];
    dial.style.setProperty('--turn', \`\${dial.ariaValueNow * 45}deg\`);
  };
  dial.addEventListener('keydown', (e) => {
    if (e.key.startsWith('Arrow')) e.preventDefault();
    if (/ArrowRight|ArrowUp/.test(e.key)) turn(+dial.ariaValueNow + 1);
    if (/ArrowLeft|ArrowDown/.test(e.key)) turn(+dial.ariaValueNow - 1);
  });
  dial.addEventListener('click', (e) => {
    const angle = Math.atan2(e.offsetY - 64, e.offsetX - 64);
    turn(Math.round((angle / Math.PI) * 4) + 2);
  });
</script>`,
    css: `.dial {
  position: relative;
  width: 128px;
  height: 128px;
  border-radius: 50%;
  background:
    radial-gradient(#eef1fa 50px, #0000 51px),
    repeating-conic-gradient(from -2deg, #fff 0 4deg, #0000 4deg 45deg),
    #3451c6;
  cursor: pointer;
}
.dial::before {
  content: '';
  position: absolute;
  inset: 16px 48px;
  background: linear-gradient(#b3400a 50%, #a9b2c8 50%);
  clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%);
  rotate: var(--turn, 45deg);
}
.dial::after {
  content: attr(aria-valuetext);
  position: absolute;
  inset: 42px;
  border-radius: 50%;
  background: #26314f;
  color: #fff;
  font: 700 17px/44px sans-serif;
  text-align: center;
}
.dial:focus-visible {
  outline: 3px solid #26314f;
  outline-offset: 2px;
}`,
    say: '가는 방향, 슬라이더, 북동',
    attrs: [['aria-valuenow', '지금 값. 꼭 적어요', '1'], ['aria-valuemin', '가장 작은 값. 안 적으면 0', '0'], ['aria-valuemax', '가장 큰 값. 안 적으면 100', '7'], ['aria-valuetext', '숫자 대신 읽을 말', '북동'], ['aria-orientation', '위아래로 끄는 막대면', 'vertical']],
    see: ['input-range', 'aria-valuenow', 'aria-valuetext', 'role-spinbutton', 'role-separator', 'css:accent-color'],
    kw: '롤 슬라이더 조절 막대 다이얼 노브 손잡이 범위 선택 레인지 볼륨 커스텀 슬라이더',
  },
  {
    id: 'role-spinbutton', name: 'role="spinbutton"', ko: '올리고 내리는 숫자 칸', cat: 'role', lv: 3, kind: 'role',
    easy: '위아래 화살표로 숫자를 올리고 내리는 칸이라고 알려요. input type="number" 와 type="time" 이 먼저이고, 그것으로 안 되는 모양에 써요.',
    pro: '보이는 글과 aria-valuenow 를 늘 같이 바꿔요. 위 화살표는 올리고 아래 화살표는 내려요. Home 과 End 는 가장 작은 값과 큰 값으로 보내요. Page Up 과 Page Down 은 크게 건너뛰어요. 슬라이더와 달리 양 끝 값의 기본이 없어요. 끝이 있으면 aria-valuemin 과 aria-valuemax 를 적어요. 곁에 더하기와 빼기 단추를 두어도 초점은 숫자 칸에만 오게 해요.',
    tips: ['휴대폰에는 화살표 키가 없어요. 눌러서 올리고 내리는 자리를 꼭 같이 둬요.', '59분에서 올리면 0분이 되게 할지, 거기서 멈출지 정해요. 시각은 한 바퀴 도는 쪽이 편해요.', '숫자를 바로 쳐 넣을 수도 있으면 좋아요. 9시에서 23시까지 열네 번을 누르지 않아도 돼요.'],
    code: `<div class="clock" role="group" aria-label="떠나는 시각">
  <span role="spinbutton" tabindex="0" aria-label="시"
    aria-valuemin="0" aria-valuemax="23" aria-valuenow="9">09</span>
  <span role="spinbutton" tabindex="0" aria-label="분"
    aria-valuemin="0" aria-valuemax="59" aria-valuenow="30">30</span>
</div>
<script>
  for (const part of document.querySelectorAll('[role="spinbutton"]')) {
    const change = (step) => {
      const size = +part.ariaValueMax + 1;
      part.ariaValueNow = (+part.ariaValueNow + step + size) % size;
      part.textContent = part.ariaValueNow.padStart(2, '0');
    };
    part.addEventListener('click', (e) => change(e.offsetY < 56 ? 1 : -1));
    part.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') change(1);
      if (e.key === 'ArrowDown') change(-1);
    });
  }
</script>`,
    css: `.clock {
  display: flex;
  width: max-content;
  border-radius: 18px;
  background: #26314f;
  color: #fff;
}
[role="spinbutton"] {
  display: grid;
  gap: 10px;
  place-content: center;
  width: 96px;
  height: 112px;
  border-radius: 18px;
  font: 700 46px/1 sans-serif;
  text-align: center;
  cursor: pointer;
}
[role="spinbutton"]::before,
[role="spinbutton"]::after {
  content: '';
  justify-self: center;
  width: 22px;
  height: 11px;
  background: #ffd65a;
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
}
[role="spinbutton"]::after { rotate: 180deg; }
[role="spinbutton"]:focus-visible {
  outline: 3px solid #ffd65a;
  outline-offset: -5px;
}`,
    say: '시, 숫자 칸, 9',
    attrs: [['aria-valuenow', '지금 값', '9'], ['aria-valuemin', '가장 작은 값. 적지 않으면 끝이 없어요', '0'], ['aria-valuemax', '가장 큰 값. 적지 않으면 끝이 없어요', '23'], ['aria-valuetext', '단위까지 읽어 주고 싶을 때', '9시']],
    see: ['input-number', 'input-time', 'aria-valuenow', 'role-slider', 'role-group', 'make-quantity'],
    kw: '롤 스핀버튼 스피너 숫자 증가 감소 시간 선택 타임피커 위아래 화살표 커스텀 number',
  },
  {
    id: 'role-progressbar', name: 'role="progressbar"', ko: '얼마나 됐는지 막대', cat: 'role', lv: 3, kind: 'role',
    easy: '오래 걸리는 일이 얼마나 됐는지 보여 주는 막대라고 알려요. 보통은 progress 태그면 되고, 비행기 길처럼 마음대로 그린 막대에 붙여요.',
    pro: 'aria-valuenow 는 안 바꾸면 0 부터 100 사이예요. 언제 끝날지 모르면 이 속성을 아예 빼요. 그러면 하는 중인데 얼마인지는 모른다고 알려요. 손으로 바꾸는 막대가 아니라서 초점은 받지 않아요. 페이지의 한 곳을 불러오는 중이라면 그곳에 aria-busy="true" 를 적어요. 그곳의 aria-describedby 로 이 막대도 가리켜요.',
    tips: ['막대 안에 60% 라고 글을 넣어도 낭독기는 그 글을 따로 읽지 않아요. aria-valuenow 로 알려요.', '막대에 aria-live 를 붙이지 않아요. 숫자가 바뀔 때마다 끼어들어 말해요. 다 됐을 때만 role="status" 로 알려요.', '금세 끝나는 일에는 막대를 띄우지 않아요. 번쩍하고 사라지면 무슨 일이 있었나 싶어요.'],
    code: `<p id="job">지도 내려받는 중</p>
<div class="route" role="progressbar" aria-labelledby="job" aria-valuenow="60">
  <span></span>
</div>
<script>
  const route = document.querySelector('.route');
  const timer = setInterval(() => {
    const now = +route.ariaValueNow + 5;
    route.ariaValueNow = now;
    route.firstElementChild.style.width = \`\${now}%\`;
    if (now === 100) clearInterval(timer);
  }, 600);
</script>`,
    css: `p {
  margin: 0 0 12px;
  font-weight: 700;
  text-align: center;
}
.route {
  width: 226px;
  border-radius: 28px;
  background:
    radial-gradient(circle, #737988 2px, #0000 3px) 0 / 12px 100% repeat-x,
    #e6e9f1;
}
span {
  display: block;
  width: 60%;
  height: 56px;
  border-radius: 28px;
  background: #3451c6;
  transition: width 0.5s;
}
span::after {
  content: '';
  display: block;
  width: 40px;
  height: 40px;
  margin-left: auto;
  background: #fff;
  clip-path: polygon(
    100% 50%, 88% 42%, 62% 42%, 36% 4%, 24% 4%, 36% 42%, 16% 42%, 8% 26%, 0 26%,
    5% 50%, 0 74%, 8% 74%, 16% 58%, 36% 58%, 24% 96%, 36% 96%, 62% 58%, 88% 58%
  );
  translate: -10px 8px;
}
@media (prefers-reduced-motion: reduce) {
  span { transition: none; }
}`,
    say: '지도 내려받는 중, 진행 막대, 60%',
    attrs: [['aria-valuenow', '지금까지 된 만큼. 모르면 빼요', '60'], ['aria-labelledby', '무슨 일인지 적은 글의 id', 'job'], ['aria-valuemax', '끝. 안 적으면 100', '24'], ['aria-valuetext', '백분율 대신 읽을 말', '24장 중 9장']],
    see: ['progress', 'vs-progress-meter', 'aria-valuenow', 'aria-busy', 'role-status', 'css:make-progress'],
    kw: '롤 프로그레스바 진행률 로딩 바 퍼센트 올리기 내려받기 게이지 스피너 불러오는 중',
  },
  {
    id: 'role-meter', name: 'role="meter"', ko: '범위 안의 양', cat: 'role', lv: 3, kind: 'role',
    easy: '정해진 범위 안에서 지금 얼마인지 보여 주는 눈금이라고 알려요. meter 태그로 되면 그쪽을 쓰고, 물병처럼 직접 그린 눈금에만 붙여요.',
    pro: 'aria-valuenow 를 꼭 적어요. 값은 aria-valuemin 과 aria-valuemax 사이에 둬요. 낭독기는 셋을 셈해서 백분율로 읽는 때가 많아요. 500 가운데 300 을 60% 로 읽으면 알기 어려우니 aria-valuetext 에 읽을 말을 적어요. meter 태그의 low 나 high 처럼 모자란 구간을 알리는 속성은 없어요. 모자란다는 것은 글로 알려요.',
    tips: ['남은 양을 색으로만 알리지 않아요. 곁에 숫자를 적으면 누구나 정확히 읽어요.', '끝을 향해 가는 일에는 progressbar 를 써요. 물은 줄었다 늘었다 하지만 올리기는 끝나면 사라져요.'],
    code: `<div class="bottle" role="meter" aria-label="남은 물"
  aria-valuemin="0" aria-valuemax="500" aria-valuenow="300"
  aria-valuetext="300밀리리터"></div>
<button type="button">한 모금 마시기</button>
<script>
  const bottle = document.querySelector('.bottle');
  document.querySelector('button').addEventListener('click', () => {
    const water = Math.max(0, bottle.ariaValueNow - 50);
    bottle.ariaValueNow = water;
    bottle.ariaValueText = \`\${water}밀리리터\`;
    bottle.style.setProperty('--water', \`\${water / 5}%\`);
  });
</script>`,
    css: `.bottle {
  display: inline-grid;
  justify-items: center;
  margin-right: 18px;
  vertical-align: middle;
}
.bottle::before {
  content: '';
  width: 26px;
  height: 14px;
  border-radius: 5px 5px 0 0;
  background: #26314f;
}
.bottle::after {
  content: '';
  width: 56px;
  height: 92px;
  border: 4px solid #26314f;
  border-radius: 16px;
  background:
    linear-gradient(#6f93f0, #3451c6) bottom / 100% var(--water, 60%) no-repeat,
    #fff;
}
button {
  height: 44px;
  padding: 0 14px;
  border: 2px solid #3451c6;
  border-radius: 22px;
  background: #fff;
  color: #3451c6;
  font: 700 15px sans-serif;
}`,
    say: '남은 물, 눈금, 300밀리리터',
    attrs: [['aria-valuenow', '지금 값. 꼭 적어요', '300'], ['aria-valuemin', '가장 작은 값. 안 적으면 0', '0'], ['aria-valuemax', '가장 큰 값. 안 적으면 100', '500'], ['aria-valuetext', '백분율 대신 읽을 말', '300밀리리터']],
    see: ['meter', 'vs-progress-meter', 'role-progressbar', 'aria-valuetext', 'aria-valuenow'],
    kw: '롤 미터 게이지 눈금 배터리 남은 양 용량 저장 공간 점수 커스텀 게이지',
  },
  {
    id: 'role-tablist', name: 'role="tablist" · role="tab" · role="tabpanel"', ko: '탭 세 짝', cat: 'role', lv: 2, kind: 'role',
    easy: '탭 줄과 탭 하나하나, 탭이 여는 칸을 짝지어 알려요. 같은 일을 하는 HTML 태그가 없어서 역할을 직접 붙여요.',
    pro: 'Tab 은 고른 탭에 한 번만 멈추고, 한 번 더 누르면 열린 칸으로 가요. 탭끼리는 좌우 화살표로 옮기고, 끝에서 더 가면 처음으로 돌아와요. Home 과 End 로 양 끝 탭에 가게 해도 좋아요. 칸에는 aria-labelledby 로 그 탭을, 탭에는 aria-controls 로 그 칸을 이어요. 칸 안에 초점을 받을 것이 없으면 칸에 tabindex="0" 을 줘요.',
    tips: ['누르면 다른 페이지로 가는 줄은 탭처럼 생겼어도 nav 와 링크로 만들어요. 탭은 이 페이지 안에서 칸만 바꿔요.', '칸을 불러오는 데 오래 걸리면 화살표로는 초점만 옮기고 Enter 로 열게 해요. 지나가는 탭마다 불러오지 않아요.', '가로 탭에서는 위아래 화살표를 가로채지 않아요. 페이지를 굴리는 키예요.'],
    code: `<div role="tablist" aria-label="비행기 표">
  <button role="tab" id="t0" aria-controls="p0"
    aria-selected="true">갈 때</button>
  <button role="tab" id="t1" aria-controls="p1"
    aria-selected="false" tabindex="-1">올 때</button>
</div>
<p role="tabpanel" id="p0" aria-labelledby="t0" tabindex="0">08:10 서울 출발</p>
<p role="tabpanel" id="p1" aria-labelledby="t1" tabindex="0"
  hidden>19:30 제주 출발</p>
<script>
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const open = (now) => tabs.forEach((tab, i) => {
    tab.ariaSelected = i === now;
    tab.tabIndex = i === now ? 0 : -1;
    document.querySelector('#p' + i).hidden = i !== now;
    if (i === now) tab.focus();
  });
  tabs.forEach((tab, i) => {
    tab.onclick = () => open(i);
    tab.onkeydown = (e) => { if (/Left|Right/.test(e.key)) open(1 - i); };
  });
</script>`,
    css: `[role="tablist"] {
  display: flex;
  gap: 4px;
  width: 220px;
}
[role="tab"] {
  flex: 1;
  height: 42px;
  border: 0;
  border-radius: 12px 12px 0 0;
  background: #e6e9f1;
  color: #4d566b;
  font: 15px sans-serif;
}
[aria-selected="true"] {
  background: #3451c6;
  color: #fff;
  font-weight: 700;
}
[role="tabpanel"] {
  width: 188px;
  margin: 0;
  padding: 18px 16px;
  border-radius: 0 0 12px 12px;
  background:
    radial-gradient(circle at 0, #fff 9px, #0000 10px),
    radial-gradient(circle at 100%, #fff 9px, #0000 10px),
    #3451c6;
  color: #fff;
  font-size: 21px;
  font-weight: 700;
  text-align: center;
}
:focus-visible {
  outline: 3px solid #ffd65a;
  outline-offset: -5px;
}`,
    say: '갈 때, 탭, 선택됨',
    attrs: [['aria-selected', '고른 탭인지. tab 마다 적어요', 'true · false'], ['aria-controls', '이 탭이 여는 칸의 id. tab 에 적어요', 'p1'], ['aria-labelledby', '이 칸을 여는 탭의 id. tabpanel 에 적어요', 't1'], ['tabindex', '고른 탭은 0, 나머지는 -1', '0 · -1'], ['aria-orientation', '탭을 세로로 세웠을 때', 'vertical']],
    see: ['make-tabs', 'aria-selected', 'aria-controls', 'js:make-tabs', 'css:make-tab-bar', 'role-toolbar'],
    kw: '탭리스트 탭 패널 탭 메뉴 탭 만들기 화살표로 탭 이동 접근성 탭 전환 칸 바꾸기',
  },
  {
    id: 'role-menu', name: 'role="menu" · role="menuitem"', ko: '누르면 뜨는 메뉴', cat: 'role', lv: 3, kind: 'role',
    easy: '이름 바꾸기, 지우기처럼 일을 시키는 항목이 모인 메뉴라고 알려요. 다른 곳으로 가는 사이트 메뉴에는 쓰지 않고 nav 로 만들어요.',
    pro: '이 안에서는 낭독기가 글 읽기를 멈추고 화살표를 페이지에 넘겨요. 그래서 프로그램의 메뉴처럼 움직이게 다 만들어야 해요. 열면 첫 항목으로 초점이 가고, 위아래 화살표로 옮기고, Enter 로 골라요. Esc 는 닫고 연 단추로 돌아와요. Tab 은 항목을 하나씩 들르지 않고 메뉴를 닫으며 빠져나가요. 글자를 쳐서 항목을 찾아가게도 하면 좋아요.',
    tips: ['사이트 메뉴에 붙이면 링크라는 뜻이 사라져서 링크를 모은 목록에 안 나와요. 메뉴라고 들으면 화살표로 옮기려 하는데, 링크는 Tab 으로 다녀요.', '메뉴 안에는 고를 항목만 둬요. 설명 글이나 입력 칸을 끼우면 낭독기로는 닿지 못해요.', '항목이 서너 개뿐이면 펼치는 단추와 보통 단추 목록으로도 넉넉해요. 만들 조작이 훨씬 줄어요.'],
    code: `<button type="button" aria-haspopup="menu" aria-expanded="false">사진</button>
<div class="menu" role="menu" aria-label="사진" hidden>
  <button role="menuitem" tabindex="-1">이름 바꾸기</button>
  <button role="menuitem" tabindex="-1">내려받기</button>
  <button role="menuitem" tabindex="-1">지우기</button>
</div>
<script>
  const [button, menu] = document.querySelectorAll('button, .menu');
  const toggle = () => {
    menu.hidden = !menu.hidden;
    button.ariaExpanded = !menu.hidden;
    (menu.hidden ? button : menu.firstElementChild).focus();
  };
  for (const one of [button, menu]) one.addEventListener('click', toggle);
  menu.addEventListener('keydown', (e) => {
    if (/Escape|Tab/.test(e.key)) toggle();
    if (e.key === 'ArrowDown') e.target.nextElementSibling?.focus();
    if (e.key === 'ArrowUp') e.target.previousElementSibling?.focus();
  });
</script>`,
    view: `<button type="button" aria-haspopup="menu" aria-expanded="true">사진</button>
<div class="menu" role="menu" aria-label="사진">
  <button role="menuitem" tabindex="-1">이름 바꾸기</button>
  <button role="menuitem" tabindex="-1">내려받기</button>
  <button role="menuitem" tabindex="-1">지우기</button>
</div>`,
    css: `button {
  display: block;
  height: 40px;
  padding: 0 14px;
  border: 0;
  font: 15px sans-serif;
  text-align: left;
}
[aria-haspopup] {
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font-weight: 700;
}
[aria-haspopup]::after {
  content: '';
  display: inline-block;
  margin-left: 10px;
  border: 5px solid #0000;
  border-top-color: currentcolor;
  border-bottom: 0;
}
.menu {
  width: 170px;
  margin: 4px 10px 10px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 2px 10px #26314f66;
}
[role="menuitem"] {
  width: 100%;
  height: 36px;
  border-radius: 12px;
  background: none;
  color: #26314f;
}
[role="menuitem"]:last-child { color: #b3400a; }
[role="menuitem"]:focus {
  outline: 2px solid #3451c6;
  outline-offset: -2px;
  background: #dbe1ff;
}`,
    say: '이름 바꾸기, 메뉴 항목',
    attrs: [['aria-haspopup', '메뉴를 여는 단추에', 'menu'], ['aria-expanded', '메뉴를 여는 단추에. 떠 있는지', 'true · false'], ['tabindex', '항목은 -1. 화살표로만 옮겨요', '-1'], ['aria-disabled', '지금 못 고르는 항목', 'true']],
    see: ['menu', 'aria-haspopup', 'role-menubar', 'nav', 'make-dropdown', 'js:make-dropdown'],
    kw: '롤 메뉴 메뉴아이템 드롭다운 팝업 메뉴 더보기 점 세개 컨텍스트 메뉴 오른쪽 클릭 menuitem',
  },
  {
    id: 'role-menubar', name: 'role="menubar"', ko: '늘 보이는 메뉴 줄', cat: 'role', lv: 3, kind: 'role',
    easy: '프로그램 창 맨 위의 파일, 보기처럼 늘 떠 있는 메뉴 줄이라고 알려요. 문서 편집기 같은 웹 프로그램에 쓰고, 보통 사이트에는 쓰지 않아요.',
    pro: 'Tab 은 이 줄에 한 번만 멈추고, 안에서는 좌우 화살표로 옮겨요. 펼치는 메뉴가 딸린 항목에는 aria-haspopup="menu" 와 aria-expanded 를 적어요. 아래 화살표나 Enter 로 펼치고, 펼친 채 좌우 화살표를 누르면 옆 항목의 메뉴로 넘어가요. 켜고 끄는 항목은 menuitemcheckbox, 하나만 고르는 항목은 menuitemradio 로 적어요.',
    tips: ['단추 몇 개를 늘어놓았을 뿐이면 toolbar 가 맞아요. 메뉴 줄은 펼치는 메뉴가 여럿 딸린 큰 프로그램에 어울려요.', '옮겨 간 항목으로 tabindex="0" 도 같이 옮겨요. 나갔다가 돌아왔을 때 마지막에 있던 항목으로 와요.'],
    code: `<div class="bar" role="menubar" aria-label="사진">
  <button role="menuitem" value="rotate(180deg)">거꾸로</button>
  <button role="menuitem" value="scaleX(-1)" tabindex="-1">뒤집기</button>
  <button role="menuitem" value="none" tabindex="-1">처음대로</button>
</div>
<img src="mountain.svg" alt="해가 뜬 산" width="150" height="94">
<script>
  const photo = document.querySelector('img');
  const items = [...document.querySelectorAll('[role="menuitem"]')];
  items.forEach((item, i) => {
    item.addEventListener('click', () => (photo.style.transform = item.value));
    item.addEventListener('keydown', (e) => {
      const step = { ArrowLeft: 2, ArrowRight: 1 }[e.key];
      if (!step) return;
      const next = items[(i + step) % 3];
      [item.tabIndex, next.tabIndex] = [-1, 0];
      next.focus();
    });
  });
</script>`,
    css: `.bar {
  display: flex;
  width: 230px;
  border-radius: 10px 10px 0 0;
  background: #26314f;
}
button {
  height: 40px;
  padding: 0 13px;
  border: 0;
  border-radius: 10px;
  background: none;
  color: #fff;
  font: 15px sans-serif;
}
button:focus-visible {
  outline: 2px solid #ffd65a;
  outline-offset: -4px;
}
img {
  display: block;
  padding: 10px 40px;
  border-radius: 0 0 10px 10px;
  background: #e6e9f1;
}`,
    say: '사진, 메뉴 모음, 거꾸로',
    attrs: [['aria-label', '무엇에 쓰는 메뉴 줄인지', '사진'], ['aria-haspopup', '펼치는 메뉴가 딸린 항목에', 'menu'], ['aria-orientation', '세로로 세웠을 때. 안 적으면 가로', 'vertical'], ['tabindex', '지금 있는 항목만 0, 나머지는 -1', '0 · -1']],
    see: ['role-menu', 'role-toolbar', 'nav', 'aria-haspopup', 'aria-orientation', 'js:event-keydown'],
    kw: '롤 메뉴바 메뉴 모음 프로그램 메뉴 파일 편집 보기 상단 메뉴 웹앱 데스크톱 메뉴',
  },
  {
    id: 'role-toolbar', name: 'role="toolbar"', ko: '단추를 모은 줄', cat: 'role', lv: 3, kind: 'role',
    easy: '자주 쓰는 단추를 한곳에 모은 도구 모음이라고 알려요. 단추가 많아도 Tab 은 한 번만 들르고, 안에서는 화살표로 옮겨 다녀요.',
    pro: 'menu 태그가 뜻은 비슷하지만 낭독기에는 보통 목록으로 알려져서, 이 역할을 따로 붙여야 해요. 단추, 체크 상자, 고르기 칸이 셋 이상 모였을 때 묶어요. 지금 있는 것만 tabindex 가 0 이고 나머지는 -1 이에요. 좌우 화살표로 옮기고 Home 과 End 로 양 끝에 가요. 세로로 세웠으면 aria-orientation="vertical" 을 적고 위아래 화살표를 써요.',
    tips: ['화살표까지 만들 형편이 안 되면 role="group" 을 붙여요. 그러면 Tab 으로 하나씩 들러도 약속에 어긋나지 않아요.', '글을 적는 칸은 되도록 넣지 않아요. 글자 사이를 오가는 화살표와 부딪쳐요. 꼭 넣는다면 맨 끝에 둬요.', '지금 못 쓰는 단추는 disabled 대신 aria-disabled 로 막아요. 화살표로 지나가며 무슨 도구가 있는지 알 수 있어요.'],
    code: `<div role="toolbar" aria-label="글 꾸미기" aria-controls="memo">
  <button value="bold" aria-pressed="true">굵게</button>
  <button value="slant" aria-pressed="false" tabindex="-1">기울게</button>
  <button value="line" aria-pressed="false" tabindex="-1">밑줄</button>
</div>
<p id="memo" class="bold">제주에 첫눈이 와요.</p>
<script>
  const { classList } = document.querySelector('#memo');
  const tools = [...document.querySelectorAll('button')];
  tools.forEach((tool, i) => {
    tool.onclick = () => { tool.ariaPressed = classList.toggle(tool.value); };
    tool.addEventListener('keydown', (e) => {
      const step = { ArrowLeft: 2, ArrowRight: 1 }[e.key];
      if (!step) return;
      const next = tools[(i + step) % 3];
      [tool.tabIndex, next.tabIndex] = [-1, 0];
      next.focus();
    });
  });
</script>`,
    css: `[role="toolbar"] {
  display: flex;
  width: 222px;
  overflow: hidden;
  border: 1px solid #a9b2c8;
  border-radius: 12px 12px 0 0;
  background: #e6e9f1;
}
button {
  flex: 1;
  height: 44px;
  border: 0;
  background: none;
  color: #26314f;
  font: 16px sans-serif;
}
button:nth-child(1) { font-weight: 700; }
button:nth-child(2) { font-style: italic; }
button:nth-child(3) { text-decoration: underline; }
[aria-pressed="true"] {
  background: #3451c6;
  color: #fff;
}
button:focus-visible {
  outline: 3px solid #ffd65a;
  outline-offset: -4px;
}
p {
  width: 198px;
  margin: 0;
  padding: 16px 12px;
  border: solid #a9b2c8;
  border-width: 0 1px 1px;
  border-radius: 0 0 12px 12px;
  font-size: 18px;
}
.bold { font-weight: 700; }
.slant { font-style: italic; }
.line { text-decoration: underline; }`,
    say: '글 꾸미기, 도구 모음, 굵게',
    attrs: [['aria-label', '무엇을 하는 도구인지. 둘 이상이면 꼭 적어요', '글 꾸미기'], ['aria-controls', '도구가 바꾸는 것의 id', 'memo'], ['aria-orientation', '세로로 세웠을 때. 안 적으면 가로', 'vertical'], ['tabindex', '지금 있는 것만 0, 나머지는 -1', '0 · -1']],
    see: ['role-group', 'role-menubar', 'aria-orientation', 'aria-pressed', 'menu', 'css:make-btn-group'],
    kw: '롤 툴바 도구 막대 에디터 버튼 줄 편집 도구 서식 버튼 묶음 화살표 이동 로빙 탭인덱스',
  },
  {
    id: 'role-tree', name: 'role="tree" · role="treeitem"', ko: '펼치는 나무 목록', cat: 'role', lv: 3, kind: 'role',
    easy: '폴더처럼 가지를 펼치고 접는 목록이라고 알려요. 여러 겹으로 들어가는 파일 목록에 쓰고, 한 겹만 펼치면 details 로 넉넉해요.',
    pro: '오른쪽 화살표는 접힌 가지를 펼치고, 이미 펼쳐졌으면 첫 자식으로 가요. 왼쪽 화살표는 접고, 접을 것이 없으면 부모로 가요. 위아래 화살표는 지금 보이는 줄 사이를 옮겨 다녀요. Home, End, 글자를 쳐서 찾아가기도 있으면 좋아요. aria-expanded 는 자식이 있는 것에만 적고, 자식들은 role="group" 으로 묶어요.',
    tips: ['자식이 없는 것에 aria-expanded="false" 를 적지 않아요. 펼칠 것이 있는 줄 알고 자꾸 눌러 봐요.', '사이트의 옆 메뉴에는 잘 쓰지 않아요. 링크 목록과 펼치는 단추로 만들면 누구나 Tab 으로 쓸 수 있어요.', '가지를 펼칠 때 서버에서 불러온다면 코드에 일부만 있어요. aria-level, aria-setsize, aria-posinset 을 손으로 적어요.'],
    code: `<ul role="tree" aria-label="여행 사진">
  <li role="treeitem" aria-expanded="true" tabindex="0">제주
    <ul role="group"><li role="treeitem" tabindex="-1">바다</li></ul>
  </li>
  <li role="treeitem" aria-expanded="false" tabindex="-1">강릉
    <ul role="group"><li role="treeitem" tabindex="-1">등대</li></ul>
  </li>
</ul>
<script>
  const [tree, ...items] = document.querySelectorAll('[role^="tree"]');
  tree.addEventListener('click', ({ target }) => {
    target.ariaExpanded &&= target.ariaExpanded === 'false';
  });
  tree.addEventListener('keydown', ({ key, target }) => {
    const step = { ArrowUp: -1, ArrowDown: 1 }[key] ?? 0;
    const seen = items.filter((item) => item.offsetParent);
    seen[seen.indexOf(target) + step]?.focus();
    if (/Left|Right/.test(key)) target.ariaExpanded &&= key === 'ArrowRight';
  });
</script>`,
    css: `ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
[role="tree"] { width: 190px; }
[role="group"] { margin-left: -22px; }
li {
  --icon: #3451c6;
  padding-left: 58px;
  background:
    linear-gradient(var(--icon) 0 0) 24px 10px / 14px 6px no-repeat,
    linear-gradient(var(--icon) 0 0) 24px 13px / 28px 18px no-repeat;
  color: #26314f;
  line-height: 42px;
  cursor: pointer;
}
[aria-expanded] { --icon: #ffc83d; }
[aria-expanded]::before {
  content: '';
  float: left;
  width: 11px;
  height: 14px;
  margin: 14px 0 0 -54px;
  background: #26314f;
  clip-path: polygon(0 0, 100% 50%, 0 100%);
}
[aria-expanded="true"]::before { rotate: 90deg; }
[aria-expanded="false"] [role="group"] { display: none; }
li:focus-visible {
  border-radius: 8px;
  outline: 2px solid #3451c6;
  outline-offset: -2px;
}`,
    say: '제주, 나무 목록 항목, 펼쳐짐',
    attrs: [['aria-expanded', '가지가 펼쳐졌는지. 자식이 있을 때만', 'true · false'], ['aria-selected', '고른 것인지. 고를 수 있는 나무 목록이면', 'true'], ['aria-level', '몇 겹째인지. 겹쳐 적었으면 저절로 알아요', '2'], ['aria-multiselectable', '여럿을 고를 수 있는지. tree 에 적어요', 'true']],
    see: ['details', 'aria-expanded', 'aria-level', 'role-group', 'role-list', 'js:make-accordion'],
    kw: '롤 트리 트리뷰 트리아이템 폴더 구조 파일 탐색기 계층 목록 펼치기 접기 하위 메뉴',
  },
  {
    id: 'role-table', name: 'role="table" · role="row" · role="cell"', ko: '직접 그린 표', cat: 'role', lv: 3, kind: 'role',
    easy: '다른 태그로 그린 것을 표와 줄, 칸이라고 알려요. table 태그가 훨씬 짧고 확실하니, 이미 div 로 짜여 바꿀 수 없는 표에만 붙여요.',
    pro: '셋이 다 있어야 표로 읽혀요. 줄은 table 이나 rowgroup 안에, 칸은 row 안에 들어가요. 머리 칸은 cell 대신 columnheader 와 rowheader 로 적어요. 그래야 칸마다 무엇의 값인지 들려요. 읽기만 하는 표에 쓰고, 칸을 고르거나 고치는 표에는 grid 를 써요. colspan 속성은 td 와 th 의 것이라서, 합친 칸은 aria-colspan 으로 적어요.',
    tips: ['table 태그에 display: block 이나 flex 를 주면 표로 안 읽는 브라우저가 있었어요. 이 역할들을 table, tr, td 에 도로 붙이면 돌아와요.', '몇 줄 몇 칸인지는 브라우저가 세어 줘요. 많은 줄 가운데 일부만 그렸을 때만 aria-rowcount 를 적어요.'],
    code: `<div class="cities" role="table" aria-label="도시별 날씨">
  <div role="row">
    <span role="columnheader">도시</span>
    <span role="columnheader">기온</span>
    <span role="columnheader">비</span>
  </div>
  <div role="row">
    <span role="rowheader">서울</span>
    <span role="cell">14도</span>
    <span role="cell">없음</span>
  </div>
  <div role="row">
    <span role="rowheader">부산</span>
    <span role="cell">17도</span>
    <span role="cell">조금</span>
  </div>
</div>`,
    css: `.cities {
  display: grid;
  gap: 6px;
  width: 226px;
}
[role="row"] {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-radius: 20px;
  background: #dbe1ff;
  color: #26314f;
  line-height: 40px;
  text-align: center;
}
[role="row"]:first-child {
  background: none;
  font-size: 14px;
  line-height: 24px;
}
[role="rowheader"] {
  border-radius: 20px;
  background: #3451c6;
  color: #fff;
  font-weight: 700;
}`,
    say: '17도, 부산, 기온, 3행 2열',
    attrs: [['aria-label', '표의 이름. 화면에 제목이 있으면 aria-labelledby', '도시별 날씨'], ['aria-sort', '이 줄로 정렬했을 때. 머리 칸에 적어요', 'ascending'], ['aria-rowcount', '일부만 그린 표의 전체 줄 수', '365'], ['aria-colspan', '합친 칸이 몇 칸인지', '2']],
    see: ['table', 'role-grid', 'idea-table-a11y', 'aria-rowcount', 'aria-sort', 'role-none'],
    kw: '롤 테이블 div 표 그리드 표 줄 칸 columnheader rowheader rowgroup 표 안읽힘 카드형 표',
  },
  {
    id: 'role-grid', name: 'role="grid"', ko: '칸을 옮겨 다니는 표', cat: 'role', lv: 3, kind: 'role',
    easy: '칸을 하나씩 옮겨 다니며 고르거나 고치는 표라고 알려요. 달력이나 좌석표에 쓰고, 읽기만 하는 표는 table 태그로 넉넉해요.',
    pro: 'Tab 은 표에 한 번만 멈추고, 안에서는 네 방향 화살표로 칸을 옮겨요. Home 과 End 는 그 줄의 양 끝으로, Ctrl 과 같이 누르면 표의 처음과 끝으로 가요. table 태그에 붙이면 tr 과 td 는 저절로 줄과 칸이 돼요. div 로 짜면 row 와 gridcell 을 붙여요. 고를 수 있는 칸에는 aria-selected 를 적어요. 글을 고치는 표라면 못 고치는 칸에 aria-readonly 를 적어요.',
    tips: ['CSS 의 display: grid 와는 이름만 같아요. 사진을 바둑판처럼 놓았다고 이 역할을 붙이지 않아요.', '칸 안에 단추나 링크가 하나뿐이면 칸이 아니라 그것에 초점을 줘요. 멈췄다가 한 번 더 들어갈 까닭이 없어요.', '글을 고치는 칸은 Enter 로 들어가고 Esc 로 나오게 해요. 안에서는 화살표가 글자 사이를 오가야 해요.'],
    code: `<table role="grid" aria-label="방 고르기">
  <tr><td>31</td><td tabindex="0" aria-selected="true">32</td><td>33</td></tr>
  <tr><td>21</td><td>22</td><td>23</td></tr>
  <tr><td>11</td><td>12</td><td>13</td></tr>
</table>
<script>
  const rooms = [...document.querySelectorAll('td')];
  const pick = (now) => rooms.forEach((room, i) => {
    room.ariaSelected = i === now;
    room.tabIndex = i === now ? 0 : -1;
    if (i === now) room.focus();
  });
  rooms.forEach((room, i) => {
    room.addEventListener('click', () => pick(i));
    room.addEventListener('keydown', (e) => {
      const step = { Left: -1, Right: 1, Up: -3, Down: 3 }[e.key.slice(5)];
      if (rooms[i + step]) pick(i + step);
    });
  });
</script>`,
    css: `table {
  padding: 8px 14px 4px;
  border-radius: 10px 10px 0 0;
  border-spacing: 8px;
  background: #26314f;
}
td {
  width: 44px;
  height: 36px;
  padding: 0;
  border-radius: 4px;
  background: #4d566b;
  color: #fff;
  text-align: center;
  cursor: pointer;
}
[aria-selected="true"] {
  background: #ffd65a;
  box-shadow: 0 0 12px #ffd65a;
  color: #26314f;
  font-weight: 700;
}
td:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 2px;
}`,
    say: '32, 선택됨, 1행 2열',
    attrs: [['aria-selected', '고른 칸인지', 'true · false'], ['aria-readonly', '못 고치는 표나 칸인지', 'true'], ['aria-multiselectable', '여럿을 고를 수 있는지. grid 에 적어요', 'true'], ['tabindex', '지금 있는 칸만 0, 나머지는 -1', '0 · -1']],
    see: ['table', 'role-table', 'aria-selected', 'aria-colcount', 'js:make-calendar', 'js:make-seat-picker'],
    kw: '롤 그리드 데이터 그리드 엑셀 같은 표 달력 날짜 고르기 칸 이동 gridcell 화살표로 표 이동',
  },
  {
    id: 'role-dialog', name: 'role="dialog"', ko: '직접 띄운 창', cat: 'role', lv: 2, kind: 'role',
    easy: '페이지 위에 따로 뜬 창이라고 알려요. dialog 태그면 적지 않아도 되고, div 에 popover 를 적어 띄운 창 같은 것에 붙여요.',
    pro: 'aria-labelledby 로 창의 제목을 이름으로 이어요. 열리면 초점을 창 안으로 옮기고, 닫으면 열었던 단추로 돌려보내요. popover 속성은 열고 닫기와 Esc, 초점 되돌리기를 맡아 주지만 창이라는 역할과 이름은 주지 않아요. 뒤를 막는 창이라면 aria-modal="true" 를 더하고 Tab 을 안에서만 돌게 해야 해요. 그럴 때는 dialog 태그의 showModal() 이 훨씬 쉬워요.',
    tips: ['창 안에 누를 것을 하나는 둬요. 닫기 단추마저 없으면 초점이 갈 곳도, 손가락으로 닫을 길도 없어요.', '글이 긴 창이면 첫 단추 말고 제목에 tabindex="-1" 을 주고 초점을 보내요. 그래야 글부터 들려요.', '눌러서 뜨는 달력이나 설정 판도 이 역할이에요. 여는 단추에 aria-haspopup="dialog" 를 적어요.'],
    code: `<button type="button" popovertarget="rain"
  aria-haspopup="dialog">비 소식</button>
<div id="rain" popover role="dialog" aria-labelledby="rain-title">
  <h2 id="rain-title">세 시부터 비</h2>
  <p>작은 우산이면 돼요.</p>
  <button type="button" popovertarget="rain" autofocus>닫기</button>
</div>`,
    view: `<div id="rain" role="dialog" aria-labelledby="rain-title">
  <h2 id="rain-title">세 시부터 비</h2>
  <p>작은 우산이면 돼요.</p>
  <button type="button">닫기</button>
</div>`,
    css: `#rain {
  box-sizing: border-box;
  position-area: right span-bottom;
  width: 200px;
  margin: 0 8px;
  padding: 34px 16px 12px;
  border: 1px solid #a9b2c8;
  border-radius: 16px;
  background:
    repeating-linear-gradient(105deg, #0000 0 10px, #3451c6 11px 12px)
      0 0 / 100% 26px no-repeat,
    linear-gradient(#bfd7ff 26px, #fff 26px);
  box-shadow: 0 4px 14px #26314f4d;
}
h2 {
  margin: 0;
  font-size: 19px;
}
p { margin: 0 0 10px; }
button {
  height: 40px;
  padding: 0 16px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: 700 15px sans-serif;
}`,
    say: '세 시부터 비, 대화 상자',
    attrs: [['aria-labelledby', '창 제목의 id. 이름이 꼭 있어야 해요', 'rain-title'], ['aria-modal', '뒤를 막은 창일 때', 'true'], ['aria-describedby', '짧은 안내까지 이어 읽게 할 때', 'rain-text']],
    see: ['dialog', 'aria-modal', 'attr-popover', 'role-alertdialog', 'vs-dialog-popover', 'js:dialog-show-modal'],
    kw: '롤 다이얼로그 팝업 창 모달 레이어 팝오버 역할 떠 있는 창 닫기 포커스 가두기',
  },
  {
    id: 'role-alertdialog', name: 'role="alertdialog"', ko: '답을 기다리는 경고 창', cat: 'role', lv: 3, kind: 'role',
    easy: '답을 받아야 넘어가는 경고 창이라고 알려요. 지우기처럼 되돌릴 수 없는 일 앞에 띄우고, dialog 태그에 붙여 써요.',
    pro: '낭독기는 이것을 보통 창과 가려서 경고음을 내는 식으로 달리 알릴 수 있어요. 제목은 aria-labelledby 로, 경고하는 글은 aria-describedby 로 꼭 이어요. 그래야 창이 뜨자마자 무슨 일인지 다 들려요. showModal() 로 열면 뒤가 막혀서 Tab 이 창 뒤로 넘어가지 않고, Esc 로 닫혀요. 처음 초점은 그만두기처럼 아무 일도 안 생기는 단추에 둬요.',
    tips: ['단추에는 확인과 취소 대신 지우기, 그만두기처럼 생길 일을 적어요. 단추만 들어도 무엇을 고르는지 알 수 있어요.', '알리기만 하면 되는 말에는 alert 를 써요. 창을 띄우면 닫을 때까지 하던 일이 멈춰요.', '되돌리기를 만들 수 있다면 묻지 않는 쪽이 더 편해요. 먼저 지우고 되돌리기 단추를 보여 줘요.'],
    code: `<button type="button" id="clear">사진 지우기</button>
<dialog role="alertdialog" aria-labelledby="ask" aria-describedby="why">
  <h2 id="ask">사진 지우기</h2>
  <p id="why">지우면 되돌릴 수 없어요.</p>
  <form method="dialog">
    <button autofocus>그만두기</button>
    <button value="yes">지우기</button>
  </form>
</dialog>
<script>
  const clear = document.querySelector('#clear');
  const ask = document.querySelector('dialog');
  clear.addEventListener('click', () => ask.showModal());
  ask.addEventListener('close', () => {
    if (ask.returnValue === 'yes') clear.textContent = '다 지웠어요';
  });
</script>`,
    view: `<dialog open role="alertdialog" aria-labelledby="ask" aria-describedby="why">
  <h2 id="ask">사진 지우기</h2>
  <p id="why">지우면 되돌릴 수 없어요.</p>
  <form method="dialog">
    <button>그만두기</button>
    <button value="yes">지우기</button>
  </form>
</dialog>`,
    css: `button {
  height: 42px;
  padding: 0 16px;
  border: 1px solid #a9b2c8;
  border-radius: 10px;
  background: #fff;
  color: #26314f;
  font: 700 15px sans-serif;
}
dialog {
  box-sizing: border-box;
  width: 222px;
  padding: 0 14px 14px;
  overflow: hidden;
  border: 2px solid #b3400a;
  border-radius: 14px;
}
dialog::backdrop { background: #26314fb3; }
h2 {
  margin: 0 -14px 12px;
  padding: 8px 14px;
  background: #b3400a;
  color: #fff;
  font-size: 17px;
}
p { margin: 0 0 14px; }
form {
  display: flex;
  gap: 8px;
}
form button { flex: 1; }
[value="yes"] {
  border-color: #b3400a;
  background: #b3400a;
  color: #fff;
}`,
    say: '사진 지우기, 경고 대화 상자',
    attrs: [['aria-labelledby', '창 제목의 id. 꼭 적어요', 'ask'], ['aria-describedby', '경고하는 글의 id. 꼭 적어요', 'why'], ['aria-modal', 'showModal() 로 열면 안 적어도 돼요', 'true']],
    see: ['dialog', 'role-dialog', 'role-alert', 'aria-describedby', 'js:dialog-show-modal', 'make-modal'],
    kw: '롤 얼럿다이얼로그 삭제 확인 창 정말 지울까요 컨펌 confirm 되돌릴 수 없음 경고 팝업',
  },
  {
    id: 'role-tooltip', name: 'role="tooltip"', ko: '짧은 설명 말풍선', cat: 'role', lv: 3, kind: 'role',
    easy: '마우스를 올리거나 초점이 왔을 때 곁에 뜨는 짧은 설명이라고 알려요. 설명을 받는 단추와 이어 줘야 낭독기가 읽어 줘요.',
    pro: '역할만으로는 읽어 주지 않아요. 설명을 받는 단추나 칸에 aria-describedby 로 말풍선의 id 를 적어요. 마우스뿐 아니라 키보드로 초점이 왔을 때도 띄우고, Esc 로 지울 수 있게 해요. 마우스를 말풍선 위로 옮겨도 그대로 떠 있어야 해요. 말풍선은 초점을 받지 않으니 링크나 단추를 넣지 않아요. 누를 것이 있으면 role="dialog" 를 붙인 창으로 만들어요.',
    tips: ['휴대폰에는 마우스를 올리는 일이 없어요. 꼭 알아야 하는 말은 숨기지 말고 늘 보이게 적어요.', '그림뿐인 단추의 이름을 말풍선으로 보여 줄 때는 aria-labelledby 로 이어요. 그 글은 설명이 아니라 이름이에요.'],
    code: `<div class="hint">
  <button type="button" aria-describedby="tip">지도 내려받기</button>
  <span id="tip" role="tooltip">인터넷 없이도 열려요.</span>
</div>
<script>
  const hint = document.querySelector('.hint');
  const show = (on) => hint.classList.toggle('on', on);
  hint.addEventListener('mouseenter', () => show(true));
  hint.addEventListener('mouseleave', () => show(false));
  hint.addEventListener('focusin', () => show(true));
  hint.addEventListener('focusout', () => show(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') show(false);
  });
</script>`,
    view: `<div class="hint on">
  <button type="button" aria-describedby="tip">지도 내려받기</button>
  <span id="tip" role="tooltip">인터넷 없이도 열려요.</span>
</div>`,
    css: `.hint {
  display: grid;
  justify-items: center;
  width: max-content;
  pointer-events: none;
}
.on,
button { pointer-events: auto; }
[role="tooltip"] {
  order: -1;
  padding: 10px 14px 22px;
  background: #ffd65a;
  clip-path: polygon(
    0 0, 100% 0, 100% calc(100% - 12px), calc(50% + 10px) calc(100% - 12px),
    50% 100%, calc(50% - 10px) calc(100% - 12px), 0 calc(100% - 12px)
  );
  color: #26314f;
  font-weight: 700;
  visibility: hidden;
}
.on [role="tooltip"] { visibility: visible; }
button {
  height: 44px;
  margin-top: 4px;
  padding: 0 20px;
  border: 2px solid #3451c6;
  border-radius: 22px;
  background: #fff;
  color: #3451c6;
  font: 700 16px sans-serif;
}`,
    say: '지도 내려받기, 단추, 인터넷 없이도 열려요.',
    attrs: [['aria-describedby', '설명을 받는 쪽에 적는 말풍선의 id', 'tip'], ['aria-labelledby', '말풍선의 글이 곧 이름일 때', 'tip'], ['id', '말풍선에 붙이는 이름', 'tip']],
    see: ['aria-describedby', 'css:idea-tooltip', 'attr-title', 'attr-popover', 'role-dialog', 'vs-title-aria-label'],
    kw: '롤 툴팁 풍선 도움말 마우스 올리면 설명 호버 말풍선 title 대신 힌트 안읽힘',
  },
  {
    id: 'role-alert', name: 'role="alert"', ko: '바로 읽어 주는 알림', cat: 'role', lv: 2, kind: 'role',
    easy: '하던 말을 끊고서라도 곧바로 읽어 달라는 알림이에요. 멈췄다는 소식이나 오류처럼 지금 꼭 알아야 하는 말에만 써요.',
    pro: 'aria-live="assertive" 와 aria-atomic="true" 를 한꺼번에 적은 것과 같아요. 안에 글이 들어오거나 바뀔 때 읽어 주고, 페이지를 열 때 이미 있던 글은 읽지 않는 것이 보통이에요. 초점은 옮기지 않아요. 누를 것이 있는 경고라면 alertdialog 로 창을 띄워요. 같은 일을 하는 HTML 태그는 없어요.',
    tips: ['몇 초 뒤에 저절로 지우지 않아요. 다 듣기 전에 사라지면 무슨 말이었는지 찾을 길이 없어요.', '저장했다는 말처럼 급하지 않은 소식에는 status 를 써요. 글을 적다가 매번 끊기면 일을 할 수 없어요.', '상자째 새로 넣어도 대개 읽어 주지만, 빈 상자를 먼저 두고 글만 넣는 쪽이 더 확실해요.'],
    code: `<button type="button">케이블카 확인</button>
<p class="news" role="alert"></p>
<script>
  const news = document.querySelector('.news');
  document.querySelector('button').addEventListener('click', () => {
    news.textContent = '케이블카가 바람에 멈췄어요.';
  });
</script>`,
    view: `<p class="news" role="alert">케이블카가 바람에 멈췄어요.</p>`,
    css: `button {
  display: block;
  height: 42px;
  margin-bottom: 10px;
  padding: 0 16px;
  border: 0;
  border-radius: 10px;
  background: #26314f;
  color: #fff;
  font: 700 15px sans-serif;
}
.news { margin: 0; }
.news:not(:empty) {
  display: grid;
  grid-template-columns: 52px 1fr;
  align-items: center;
  width: 226px;
  border-radius: 12px;
  background: #b3400a;
  color: #fff;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.4;
  word-break: keep-all;
}
.news:not(:empty)::before {
  content: '';
  width: 10px;
  height: 92px;
  margin: auto;
  background:
    radial-gradient(circle at 50% 66px, #ffd65a 5px, #0000 6px),
    linear-gradient(#ffd65a 0 0) 50% 20px / 8px 34px no-repeat;
}`,
    say: '알림, 케이블카가 바람에 멈췄어요.',
    attrs: [['aria-atomic', '저절로 true. 바뀐 곳만 읽게 하려면 바꿔요', 'false'], ['aria-live', '저절로 assertive. 따로 안 적어요', 'assertive']],
    see: ['role-status', 'aria-live', 'role-alertdialog', 'aria-errormessage', 'make-alert', 'css:make-alert-box'],
    kw: '롤 얼럿 경고 메시지 오류 알림 에러 메시지 읽어주기 긴급 알림 안읽힘 assertive 토스트',
  },
  {
    id: 'role-status', name: 'role="status"', ko: '끼어들지 않는 알림', cat: 'role', lv: 2, kind: 'role',
    easy: '하던 말이 끝나면 이어서 읽어 주는 알림이에요. 몇 곳을 찾았는지처럼 급하지 않은 소식에 쓰고, output 태그에는 저절로 붙어 있어요.',
    pro: 'aria-live="polite" 와 aria-atomic="true" 를 한꺼번에 적은 것과 같아요. 그래서 숫자 하나만 바뀌어도 문장을 처음부터 다시 읽어 줘요. 비어 있더라도 처음부터 페이지에 두고 안의 글만 바꿔요. 셈한 결과를 보여 주는 자리라면 output 태그가 가장 짧아요. 그 밖의 글에는 p 나 div 에 이 역할을 붙여요.',
    tips: ['같은 글을 또 넣으면 바뀐 것이 없어서 대개 안 읽어요. 두 번째로 저장한 것도 알리려면 잠깐 비웠다가 넣어요.', '글자를 칠 때마다 알리지 않아요. 적기를 멈추고 조금 지난 다음 한 번만 바꿔요.', '화면에도 보이게 둬요. 걸러서 하나도 안 남았을 때 빈 화면만 보이면 누구나 어리둥절해요.'],
    code: `<label><input type="checkbox"> 15도 넘는 곳만</label>
<ul>
  <li data-temp="14">서울</li>
  <li data-temp="17">부산</li>
  <li data-temp="18">제주</li>
</ul>
<p role="status">세 곳을 찾았어요.</p>
<script>
  const cities = [...document.querySelectorAll('li')];
  const words = ['한 곳도 못', '한 곳을', '두 곳을', '세 곳을'];
  document.querySelector('input').addEventListener('change', (e) => {
    for (const city of cities) {
      city.hidden = e.target.checked && city.dataset.temp < 15;
    }
    const left = cities.filter((city) => !city.hidden).length;
    document.querySelector('p').textContent = \`\${words[left]} 찾았어요.\`;
  });
</script>`,
    css: `label {
  display: flex;
  gap: 8px;
  align-items: center;
}
input {
  width: 20px;
  height: 20px;
  margin: 0;
  accent-color: #3451c6;
}
ul {
  display: flex;
  gap: 6px;
  width: 220px;
  height: 58px;
  margin: 8px 0;
  padding: 0;
  list-style: none;
}
li {
  width: 68px;
  border-radius: 10px;
  background: #dbe1ff;
  color: #26314f;
  line-height: 26px;
  text-align: center;
}
li::after {
  content: attr(data-temp) '도';
  display: block;
  font-weight: 700;
}
p {
  width: 220px;
  margin: 0;
  border-radius: 10px;
  background: #4f7a5a;
  color: #fff;
  line-height: 38px;
  text-align: center;
}`,
    say: '세 곳을 찾았어요.',
    attrs: [['aria-live', '저절로 polite. 따로 안 적어요', 'polite'], ['aria-atomic', '저절로 true. 바뀐 곳만 읽게 하려면 바꿔요', 'false'], ['aria-label', '알림 칸이 여럿일 때의 이름', '찾은 결과']],
    see: ['output', 'role-alert', 'aria-live', 'role-log', 'css:make-toast', 'js:make-toast', 'make-quiz-page'],
    kw: '롤 스테이터스 상태 메시지 토스트 저장됨 알림 검색 결과 개수 조용히 알리기 polite',
  },
  {
    id: 'role-log', name: 'role="log"', ko: '아래로 쌓이는 글', cat: 'role', lv: 3, kind: 'role',
    easy: '새 글이 끝에 차례로 쌓이는 곳이라고 알려요. 채팅에 붙이면 새로 들어온 글만 하던 말 뒤에 이어 읽어 줘요.',
    pro: 'aria-live="polite" 가 들어 있고, status 와 달리 전체가 아니라 더해진 것만 읽어요. 차례에 뜻이 있는 글이라 새것은 늘 끝에 붙여요. 무엇이 쌓이는 곳인지 이름도 붙여요. 굴러가는 상자라면 tabindex="0" 을 줘서 지난 글도 키보드로 올려 보게 해요. 맞는 태그가 없으니 감싼 div 에 붙여요.',
    tips: ['위로 올려 지난 글을 읽는 중이면, 새 글이 와도 맨 아래로 끌고 가지 않아요.', '지난 글을 불러와 앞에 넣을 때는 잠깐 aria-live="off" 로 바꿔요. 안 그러면 옛 글이 새 글처럼 들려요.', '말이 쉴 새 없이 오가는 방에서는 읽어 주기를 끄는 단추를 같이 둬요.'],
    code: `<div class="chat" role="log" aria-label="여행 이야기" tabindex="0">
  <p>우산 챙겼어?</p>
  <p class="me">응, 두 개!</p>
</div>
<form>
  <input name="word" aria-label="보낼 말" required>
  <button>보내기</button>
</form>
<script>
  const chat = document.querySelector('.chat');
  document.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    const line = document.createElement('p');
    line.className = 'me';
    line.textContent = e.target.word.value;
    chat.append(line);
    chat.scrollTop = chat.scrollHeight;
    e.target.reset();
  });
</script>`,
    css: `.chat {
  box-sizing: border-box;
  width: 224px;
  height: 96px;
  padding: 10px;
  overflow: auto;
  border-radius: 14px 14px 0 0;
  background: #bfd7ff;
}
p {
  width: fit-content;
  margin: 0 0 6px;
  padding: 4px 12px;
  border-radius: 4px 14px 14px;
  background: #fff;
  color: #26314f;
}
.me {
  margin-left: auto;
  border-radius: 14px 4px 14px 14px;
  background: #ffd65a;
}
form {
  display: flex;
  width: 224px;
}
input {
  box-sizing: border-box;
  flex: 1;
  width: 0;
  height: 40px;
  border: 1px solid #a9b2c8;
  border-radius: 0 0 0 14px;
  font: inherit;
  text-indent: 8px;
}
button {
  padding: 0 14px;
  border: 0;
  border-radius: 0 0 14px 0;
  background: #26314f;
  color: #fff;
  font: 700 14px sans-serif;
}`,
    say: '응, 두 개!',
    attrs: [['aria-label', '무엇이 쌓이는 곳인지', '여행 이야기'], ['aria-live', '저절로 polite. 잠깐 조용히 하려면 바꿔요', 'off'], ['aria-relevant', '더해진 것 말고 지운 것도 알릴 때', 'additions removals'], ['tabindex', '굴러가는 상자에 초점을 줘요', '0']],
    see: ['aria-live', 'aria-relevant', 'role-status', 'role-feed', 'css:make-chat'],
    kw: '롤 로그 채팅 메시지 기록 대화창 새 메시지 읽기 알림 내역 게임 기록 콘솔',
  },
  {
    id: 'role-timer', name: 'role="timer"', ko: '흐르는 시간', cat: 'role', lv: 3, kind: 'role',
    easy: '남은 시간이나 지난 시간을 보여 주는 곳이라고 알려요. 초마다 바뀌어도 끼어들지 않고, 찾아가면 그때의 시간을 읽어 줘요.',
    pro: 'aria-live 가 off 로 정해져 있어서 글이 계속 바뀌어도 저절로 읽지 않아요. 어느 때부터 얼마나 지났는지, 어느 때까지 얼마나 남았는지를 재는 데 써요. 이 일을 하는 태그는 없어요. 비슷해 보이는 time 은 날짜와 시각을 기계도 읽게 적는 태그예요. 시간이 아닌 것을 하나씩 세는 숫자에는 이 역할이 맞지 않아요.',
    tips: ['1분 남았을 때처럼 중요한 때에만 곁의 role="status" 에 글을 넣어 알려요. 초마다 읽으면 아무 일도 못 해요.', '9:05 라고 적으면 아홉 시 오 분으로 들리기 쉬워요. 9분 5초라고 적으면 헷갈리지 않아요.', '시간이 다 되면 적던 것이 사라지는 페이지라면 시간을 늘리는 단추도 둬요. 읽고 적는 빠르기는 저마다 달라요.'],
    code: `<div class="gate">
  <p id="what">탑승까지</p>
  <p class="left" role="timer" aria-labelledby="what">9분 30초</p>
</div>
<script>
  const left = document.querySelector('.left');
  const end = Date.now() + 570000;
  const timer = setInterval(() => {
    const sec = Math.max(0, Math.round((end - Date.now()) / 1000));
    left.textContent = \`\${Math.floor(sec / 60)}분 \${sec % 60}초\`;
    if (sec === 0) clearInterval(timer);
  }, 1000);
</script>`,
    css: `.gate {
  width: 220px;
  padding: 16px 0;
  border-radius: 18px;
  background: #3451c6;
  color: #fff;
  text-align: center;
}
p { margin: 0; }
.left {
  color: #ffd65a;
  font-size: 40px;
  font-variant-numeric: tabular-nums;
  font-weight: 800;
  line-height: 1.3;
}`,
    say: '탑승까지, 타이머, 9분 30초',
    attrs: [['aria-labelledby', '무슨 시간인지 적은 글의 id', 'what'], ['aria-live', '저절로 off. 초마다 읽게 되니 안 바꿔요', 'off'], ['aria-atomic', '읽어 주게 할 때 통째로 읽도록', 'true']],
    see: ['time', 'aria-live', 'role-status', 'aria-atomic', 'js:make-countdown', 'js:make-stopwatch'],
    kw: '롤 타이머 카운트다운 남은 시간 초읽기 스톱워치 마감 시간 시계 지난 시간',
  },
  {
    id: 'role-feed', name: 'role="feed"', ko: '끝없이 이어지는 글', cat: 'role', lv: 3, kind: 'role',
    easy: '아래로 내릴수록 글이 이어서 들어오는 목록이라고 알려요. 낭독기를 쓰는 사람도 끝이 없는 목록을 글 하나씩 건너다닐 수 있어요.',
    pro: '안에는 article 만 둬요. 글마다 이름과 tabindex="0", 몇 번째인지 알리는 aria-posinset 을 적어요. 모두 몇 개인지 모르면 aria-setsize 는 -1 이에요. 초점이 간 글이 보이게 굴리고, 끝에 가까우면 다음 글을 불러오는 것이 약속이에요. Page Down 과 Page Up 으로 다음 글과 앞 글에 가요. Ctrl 과 End 로 목록 뒤로, Ctrl 과 Home 으로 목록 앞으로 빠져나가게 하면 더 좋아요. 새 글을 넣는 동안에는 aria-busy="true" 로 바꿨다가 되돌려요.',
    tips: ['더 보기 단추를 눌러서 늘리는 목록이면 보통 목록으로 넉넉해요. 만들기도 쓰기도 훨씬 쉬워요.', '글을 하나씩 건너다니는 키는 낭독기마다 달라요. 글마다 제목을 h2 로 적어 두면 제목으로도 찾아갈 수 있어요.', '읽는 동안 위쪽 글을 지우거나 끼워 넣지 않아요. 읽던 자리가 밀려나요.'],
    code: `<div class="feed" role="feed" aria-label="여행 기록">
  <article tabindex="0" aria-label="강릉 바다" aria-posinset="1"
    aria-setsize="-1">강릉 바다</article>
  <article tabindex="0" aria-label="다음 여행" aria-posinset="2"
    aria-setsize="-1">다음 여행</article>
</div>
<script>
  const feed = document.querySelector('.feed');
  feed.addEventListener('keydown', (e) => {
    const way = { PageDown: 'next', PageUp: 'previous' }[e.key];
    if (!way) return;
    e.preventDefault();
    e.target[\`\${way}ElementSibling\`]?.focus();
  });
  feed.addEventListener('scroll', () => {
    if (feed.scrollTop + 180 < feed.scrollHeight) return;
    feed.append(feed.lastElementChild.cloneNode(true));
    feed.lastElementChild.ariaPosInSet = feed.children.length;
  });
</script>`,
    css: `.feed {
  width: 210px;
  height: 138px;
  overflow: auto;
  scroll-padding: 40px 0;
  border-radius: 14px;
  background: #e6e9f1;
}
article {
  box-sizing: border-box;
  height: 86px;
  margin: 10px;
  padding: 50px 12px 0;
  border-radius: 10px;
  background:
    linear-gradient(#fff 0 0) 0 100% / 100% 42px no-repeat,
    radial-gradient(circle at 80% 16px, #ffd65a 9px, #0000 10px),
    linear-gradient(#bfd7ff 28px, #3451c6 28px);
  color: #26314f;
  font-weight: 700;
}
article::after {
  content: attr(aria-posinset) '번째';
  float: right;
  font-weight: 400;
}
article:focus-visible {
  outline: 3px solid #26314f;
  outline-offset: 2px;
}`,
    say: '강릉 바다, 글',
    attrs: [['aria-posinset', '몇 번째 글인지. article 에 적어요', '1'], ['aria-setsize', '모두 몇 개인지. 모르면 -1', '-1'], ['aria-busy', '새 글을 넣는 동안. feed 에 적어요', 'true · false'], ['tabindex', '글마다 초점을 받게 해요', '0']],
    see: ['role-article', 'aria-posinset', 'aria-busy', 'js:make-load-more', 'role-log', 'js:intersection-observer'],
    kw: '롤 피드 무한 스크롤 인피니트 스크롤 타임라인 새 글 불러오기 소식 목록 SNS',
  },
] satisfies HtmlEntry[]

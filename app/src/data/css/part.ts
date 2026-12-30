// 만들기 · 부품: 화면에 바로 가져다 쓰는 부품들. 알맞은 태그에 초점 모습과 누르는 자리까지 갖췄어요
import type { CssEntry } from '../../types'

export default [
  {
    id: 'make-card', name: '카드', ko: '올리면 떠오르는 상자', cat: 'part', lv: 2, kind: 'make',
    easy: '그림과 제목, 짧은 글을 한 상자에 담은 카드예요. 마우스를 올리면 살짝 떠올라서 누를 수 있다고 알려 줘요.',
    pro: '떠오르는 일은 translate 가 맡아요. 자리는 그대로 두고 그린 것만 옮겨서 옆의 카드가 밀리지 않아요. 그런데 카드가 6px 올라가면 아랫변을 가리키던 마우스는 카드 밖에 놓여요. 카드가 내려왔다 올라가기를 되풀이하며 떨려요. 그래서 올린 동안에는 링크의 ::after 를 뜬 만큼 아래로 늘여요. 이 ::after 는 카드의 어디를 눌러도 링크가 눌리게 넓혀 둔 것이에요. 초점 테두리도 여기에 그려서 카드 전체를 둘러요.',
    tips: ['box-shadow 를 바꾸면 움직이는 내내 그림자를 다시 그려요. 카드가 아주 많으면 ::before 에 미리 그려 두고 opacity 만 바꿔요.', '휴대폰에서는 손을 뗀 뒤에도 :hover 가 남아 카드가 계속 떠 있기도 해요. @media (hover: hover) 안에 적으면 마우스에서만 떠요.'],
    html: `<div class="cards">
  <article class="card">
    <img src="weather.svg" alt="">
    <h3><a href="#">강릉 여행</a></h3>
    <p>바닷길을 걸었어요.</p>
  </article>
  <article class="card up">
    <img src="mountain.svg" alt="">
    <h3><a href="#">제주 여행</a></h3>
    <p>산에서 해를 봤어요.</p>
  </article>
</div>`,
    code: `.cards {
  display: flex;
  gap: 18px;
  padding: 12px 6px 22px;
}
.card {
  position: relative;
  flex: 0 1 150px;
  border: 1px solid #d5d9e0;
  border-radius: 14px;
  background: #fff;
  transition: translate 0.2s, box-shadow 0.2s;
}
.card img {
  display: block;
  width: 100%;
  height: 88px;
  border-radius: 13px 13px 0 0;
  object-fit: cover;
}
.card h3 {
  margin: 10px 14px 0;
  font-size: 17px;
}
.card p {
  margin: 0 14px 12px;
  font-size: 14px;
}
.card a {
  color: inherit;
  text-decoration: none;
}
.card a::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 14px;
}

/* .up 은 떠오른 모습을 견줘 보려고 두었어요 */
.card:hover,
.up {
  translate: 0 -6px;
  box-shadow: 0 14px 22px rgb(16 24 40 / 0.22);
}
.card:hover a::after { bottom: -6px; }
.card a:focus-visible { outline: none; }
.card a:focus-visible::after {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .card { transition: none; }
}`,
    see: ['translate', 'box-shadow', 'hover', 'mq-hover', 'idea-card-grid', 'html:make-card'],
    kw: '카드 만들기 카드 UI 호버 효과 떠오르는 카드 그림자 카드 떨림 카드 전체 클릭 card hover',
  },
  {
    id: 'make-polaroid', name: '폴라로이드 사진', ko: '흰 테 두른 즉석 사진', cat: 'part', lv: 2, kind: 'make',
    easy: '사진 둘레에 흰 테를 두르고 아래쪽을 넓게 남겨 짧은 글을 적어요. 조금 기울이면 벽에 붙여 둔 사진처럼 보여요.',
    pro: '흰 테는 figure 의 흰 바탕과 padding 이에요. 사진은 aspect-ratio: 1 로 정사각형이 되고, 넘치는 곳은 object-fit: cover 가 잘라요. rotate 는 다 놓은 뒤에 그림만 돌려서 옆의 사진이 밀리지 않아요. margin 에 적은 -6px 이 두 장을 조금 겹쳐요. 마우스를 올린 사진은 rotate: 0deg 로 바로 서고 z-index 로 앞에 나와요. 종이테이프는 반쯤 비치는 ::before 한 조각이에요.',
    tips: ['기울인 만큼 모서리가 원래 자리 밖으로 나가요. 둘레에 여백을 넉넉히 두지 않으면 화면 끝에서 잘려요.', '여러 장을 같은 각도로 기울이면 일부러 맞춘 것처럼 보여요. :nth-child(3n) 처럼 세어서 각도를 조금씩 다르게 줘요.'],
    html: `<div class="wall">
  <figure class="photo">
    <img src="mountain.svg" alt="해가 뜬 산">
    <figcaption>제주, 맑음</figcaption>
  </figure>
  <figure class="photo">
    <img src="night.svg" alt="별이 뜬 밤하늘">
    <figcaption>강릉의 밤</figcaption>
  </figure>
</div>`,
    code: `body { background: #e9e2d6; }
.wall {
  display: flex;
  justify-content: center;
  padding: 18px 14px 12px;
}
.photo {
  position: relative;
  flex: 0 1 124px;
  margin: 0 -6px;
  padding: 9px;
  background: #fff;
  box-shadow: 0 3px 10px rgb(0 0 0 / 0.28);
  rotate: -5deg;
  transition: rotate 0.25s, scale 0.25s;
}
.photo:nth-child(2) { rotate: 4deg; }
.photo::before {
  content: '';
  position: absolute;
  top: -11px;
  left: calc(50% - 28px);
  width: 56px;
  height: 22px;
  background: rgb(255 214 90 / 0.8);
  rotate: -3deg;
}
.photo img {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}
.photo figcaption {
  padding-top: 9px;
  text-align: center;
}
.photo:hover {
  z-index: 1;
  rotate: 0deg;
  scale: 1.06;
}

@media (prefers-reduced-motion: reduce) {
  .photo { transition: none; }
}`,
    see: ['rotate', 'aspect-ratio', 'fit-cover', 'box-shadow', 'z-index', 'html:figure'],
    kw: '폴라로이드 즉석 사진 사진 액자 흰 테두리 기울어진 사진 앨범 종이테이프 polaroid',
  },
  {
    id: 'make-badge', name: '숫자 딱지', ko: '아이콘 귀퉁이의 수', cat: 'part', lv: 2, kind: 'make',
    easy: '새 알림이 몇 개인지 아이콘 귀퉁이에 빨간 동그라미로 알려 줘요. 장바구니나 쪽지함에도 잘 맞아요.',
    pro: '딱지는 position: absolute 로 얹어서 아이콘의 자리를 건드리지 않아요. min-width 를 height 와 같게 두고 양옆에 padding 을 줬어요. 그래서 한 자리 수는 동그라미이고, 99+ 처럼 길어지면 알약 모양으로 늘어나요. 둘레의 흰 테는 뒤의 바탕색과 같은 색이라 아이콘에서 오려 낸 것처럼 보여요. 글을 비워 두면 :empty 에 맞아 작은 점만 남아요.',
    tips: ['right 로 자리를 잡으면 수가 길어질 때 왼쪽으로 자라서 아이콘을 덮어요. left 로 잡으면 바깥쪽으로 자라요.', '낱말 없이 아이콘만 두려면 단추에 aria-label="알림 3개" 를 적어요. 수가 바뀌면 이 글도 함께 고쳐요.', '수가 0 이면 딱지를 지워요. 빨간 0 은 볼 것이 남은 것처럼 보여요.'],
    html: `<div class="icons">
  <button class="icon" type="button">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3a6 6 0 0 0-6 6v4l-2 4h16l-2-4V9a6 6 0 0 0-6-6z"/>
      <path d="M10 20.5h4"/>
    </svg>
    알림 <span class="badge">3</span>
  </button>
  <button class="icon" type="button">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 5.5h18v13H3z"/>
      <path d="m3 7 9 7 9-7"/>
    </svg>
    쪽지 <span class="badge">99+</span>
  </button>
  <button class="icon" type="button">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/>
      <path d="M12 10h.01"/>
    </svg>
    지도 <span class="badge" role="img" aria-label="새 소식"></span>
  </button>
</div>`,
    code: `.icons {
  display: flex;
  gap: 24px;
  padding: 16px 20px 12px 10px;
}
.icon {
  position: relative;
  width: 72px;
  padding: 12px 0 8px;
  border: 0;
  border-radius: 18px;
  background: #dbe1ff;
  color: #16205e;
  font: 700 14px/1.4 system-ui;
  cursor: pointer;
}
.icon svg {
  display: block;
  width: 30px;
  margin: 0 auto 3px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.badge {
  position: absolute;
  top: -10px;
  left: calc(100% - 18px);
  box-sizing: border-box;
  min-width: 26px;
  height: 26px;
  padding: 0 6px;
  border: 2px solid #fff;
  border-radius: 13px;
  background: #d9304f;
  color: #fff;
  font-size: 13px;
  line-height: 22px;
}
.badge:empty {
  top: -5px;
  left: calc(100% - 12px);
  min-width: 17px;
  height: 17px;
  padding: 0;
}
.icon:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}`,
    see: ['position-absolute', 'empty', 'min-width', 'border-radius', 'html:aria-label', 'make-btn-icon'],
    kw: '뱃지 배지 알림 개수 빨간 점 빨간 동그라미 장바구니 숫자 안 읽은 개수 badge notification',
  },
  {
    id: 'make-chip', name: '낱말 칩', ko: '하나씩 빼는 조각들', cat: 'part', lv: 2, kind: 'make',
    easy: '고른 조건이나 낱말을 알약 모양 조각으로 늘어놓아요. 자리가 모자라면 다음 줄로 흐르고, × 를 눌러 하나씩 빼요.',
    pro: 'flex-wrap: wrap 이 넘치는 조각을 다음 줄로 보내고, gap 하나가 가로와 세로 사이를 함께 띄워요. 조각의 max-width: 100% 와 글의 overflow: hidden 은 짝이에요. 둘 다 있어야 화면보다 긴 낱말이 밖으로 나가지 않고 말줄임표로 끝나요. × 는 작게 보이지만 단추는 가로세로 40px 이라 손가락으로도 잘 눌려요.',
    tips: ['단추마다 aria-label 에 무엇을 빼는지 적어요. 모두 “빼기” 라고만 적으면 낭독기로는 어느 것인지 몰라요.', '하나를 빼면 누르던 단추도 사라져서 초점이 갈 곳을 잃어요. JS 로 지운 뒤에는 다음 조각의 단추로 초점을 옮겨요.'],
    html: `<ul class="chips">
  <li class="chip">
    <span>제주</span>
    <button type="button" aria-label="제주 빼기">×</button>
  </li>
  <li class="chip">
    <span>맑은 날</span>
    <button type="button" aria-label="맑은 날 빼기">×</button>
  </li>
  <li class="chip">
    <span>바다가 보이는 방</span>
    <button type="button" aria-label="바다가 보이는 방 빼기">×</button>
  </li>
  <li class="chip">
    <span>2명</span>
    <button type="button" aria-label="2명 빼기">×</button>
  </li>
</ul>`,
    code: `.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  max-width: 280px;
  margin: 0;
  padding: 4px;
  list-style: none;
}
.chip {
  display: flex;
  align-items: center;
  max-width: 100%;
  border-radius: 20px;
  background: #dbe1ff;
  color: #16205e;
}
.chip span {
  overflow: hidden;
  padding-left: 16px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.chip button {
  flex: none;
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 50%;
  background: none;
  color: inherit;
  font-size: 20px;
  cursor: pointer;
}
.chip button:hover { background: #bcc8ff; }
.chip button:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: -3px;
}`,
    see: ['flex-wrap', 'gap', 'text-overflow', 'overflow-hidden', 'html:make-tag-list', 'js:make-filter'],
    kw: '칩 태그 해시태그 필터 조건 알약 모양 선택한 항목 지우기 여러 줄 chip tag pill',
  },
  {
    id: 'make-avatar', name: '동그란 얼굴', ko: '사진이 없으면 첫 글자', cat: 'part', lv: 2, kind: 'make',
    easy: '사람의 사진을 동그랗게 잘라 이름 곁에 보여 줘요. 사진을 올리지 않은 사람은 이름의 첫 글자를 대신 넣어요.',
    pro: '첫 글자를 바닥에 적어 두고, 사진이 있으면 position: absolute 로 그 위를 꽉 덮어요. border-radius: 50% 와 overflow: hidden 이 둘을 함께 동그랗게 잘라요. 너비와 높이를 em 으로 적은 것이 요령이에요. font-size 하나만 바꾸면 글자와 동그라미가 같은 비율로 커져요.',
    tips: ['사진 파일을 못 받으면 크롬은 귀퉁이에, 사파리는 한가운데에 깨진 표시를 얹어요. error 이벤트에서 img 를 지우면 첫 글자가 드러나요.', '이름이 바로 곁에 있으면 alt 를 비우고 첫 글자도 숨겨요. 그대로 두면 낭독기가 이름을 두 번 읽어요.'],
    html: `<ul class="people">
  <li>
    <span class="face big" aria-hidden="true">
      봄<img src="mountain.svg" alt="">
    </span>
    봄
  </li>
  <li>
    <span class="face" aria-hidden="true">여</span>
    여름
  </li>
  <li>
    <span class="face small" aria-hidden="true">가</span>
    가람
  </li>
</ul>`,
    code: `.people {
  display: flex;
  align-items: flex-end;
  gap: 22px;
  margin: 0;
  padding: 6px 10px;
  list-style: none;
  text-align: center;
}
.face {
  position: relative;
  display: grid;
  place-items: center;
  overflow: hidden;
  width: 2.4em;
  height: 2.4em;
  margin: 0 auto 6px;
  border-radius: 50%;
  background: #3451c6;
  color: #fff;
  font-size: 28px;
  font-weight: 700;
}
.face img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 크기는 font-size 하나로 바꿔요 */
.big { font-size: 42px; }
.small {
  background: #4f7a5a;
  font-size: 18px;
}`,
    see: ['border-radius', 'overflow-hidden', 'fit-cover', 'unit-em', 'make-avatar-stack', 'js:event-error'],
    kw: '아바타 프로필 사진 동그란 사진 원형 이미지 기본 프로필 첫 글자 이니셜 avatar',
  },
  {
    id: 'make-avatar-stack', name: '겹친 얼굴들', ko: '함께하는 사람 한 줄', cat: 'part', lv: 2, kind: 'make',
    easy: '함께하는 사람들의 얼굴을 조금씩 겹쳐 한 줄에 모아요. 모두 보여 줄 수 없을 때는 끝에 +3 처럼 남은 수를 적어요.',
    pro: '둘째 얼굴부터 margin-inline-start 에 음수를 줘서 앞 얼굴 쪽으로 당겨요. 뒤에 적은 것이 나중에 그려지니, 그냥 두면 뒷사람이 앞사람을 덮어요. 얼굴마다 두른 흰 테는 바탕과 같은 색이라 겹친 얼굴 사이에 틈이 있는 것처럼 보여요. 플렉스의 자식은 position 을 주지 않아도 z-index 가 들어요. 그래서 마우스를 올린 얼굴을 바로 맨 앞으로 꺼낼 수 있어요.',
    tips: ['첫 사람을 맨 위에 두려면 li 에 z-index: calc(10 - sibling-index()) 를 주고, 올렸을 때의 z-index 도 10 으로 키워요. 파이어폭스까지 되는 것은 2026년 8월부터예요.', '사진 위나 무늬 위에 놓으면 흰 테가 도드라져요. 그런 곳에서는 테를 없애고 mask 로 겹친 자리를 파내요.'],
    html: `<p class="trip">제주 여행을 함께 가는 일곱 사람</p>
<ul class="stack">
  <li><img src="mountain.svg" alt="봄"></li>
  <li><img src="night.svg" alt="여름"></li>
  <li><span role="img" aria-label="가람">가</span></li>
  <li><span role="img" aria-label="나래">나</span></li>
  <li><span role="img" aria-label="그 밖에 세 사람">+3</span></li>
</ul>`,
    code: `.trip { margin: 0 0 10px; }
.stack {
  display: flex;
  margin: 0;
  padding: 6px 0;
  list-style: none;
}
.stack li { transition: translate 0.2s; }
.stack li + li { margin-inline-start: -16px; }
.stack li:hover {
  z-index: 1;
  translate: 0 -5px;
}
.stack img,
.stack span {
  display: block;
  width: 58px;
  height: 58px;
  border: 3px solid #fff;
  border-radius: 50%;
  object-fit: cover;
}
.stack span {
  background: #4f7a5a;
  color: #fff;
  font-size: 20px;
  font-weight: 700;
  line-height: 58px;
  text-align: center;
}
.stack li:nth-child(4) span { background: #b3400a; }
.stack li:last-child span {
  background: #dbe1ff;
  color: #16205e;
}

@media (prefers-reduced-motion: reduce) {
  .stack li { transition: none; }
}`,
    see: ['margin-inline', 'z-index', 'make-avatar', 'fn-sibling-index', 'mask', 'idea-stacking-context'],
    kw: '아바타 그룹 겹친 프로필 참여자 목록 음수 마진 얼굴 겹치기 더하기 몇 명 avatar group stack',
  },
  {
    id: 'make-alert-box', name: '알림 상자', ko: '왼쪽이 굵은 쪽지', cat: 'part', lv: 2, kind: 'make',
    easy: '꼭 읽어야 할 말을 본문에서 떼어 눈에 띄게 담아요. 왼쪽 굵은 선의 색이 어떤 알림인지 먼저 알려 줘요.',
    pro: '색은 --tone 하나로 정해요. 선은 그 색을 그대로 쓰고, 바탕은 color-mix 로 흰색에 10% 만 섞어요. 다른 종류를 만들 때는 --tone 만 바꾼 클래스를 더하면 선과 바탕, 제목의 색이 함께 바뀌어요. 굵은 선이 있는 쪽은 모서리를 둥글리지 않았어요. border-left 만 굵은 채로 둥글리면 선의 양 끝이 초승달처럼 휘어요.',
    tips: ['색만 다르면 색을 가리기 어려운 사람에게는 같은 상자예요. “비 소식”, “바람 주의” 처럼 낱말로도 적어요.', '모서리를 모두 둥글리고 싶으면 border-left 를 빼요. 대신 ::before 로 안쪽에 짧은 세로 막대를 세워요.'],
    html: `<div class="note">
  <strong>비 소식</strong>
  <p>오후 3시부터 비가 와요. 우산을 챙겨요.</p>
</div>
<div class="note warn">
  <strong>바람 주의</strong>
  <p>제주로 가는 배가 오늘은 쉬어요.</p>
</div>`,
    code: `.note {
  --tone: #3451c6;
  max-width: 340px;
  margin: 0 0 12px;
  padding: 12px 16px;
  border-left: 6px solid var(--tone);
  border-radius: 0 10px 10px 0;
  background: color-mix(in srgb, var(--tone) 10%, #fff);
}
.warn { --tone: #b3400a; }
.note strong { color: var(--tone); }
.note p { margin: 2px 0 0; }`,
    see: ['border-sides', 'fn-color-mix', 'idea-custom-property', 'border-radius', 'html:make-alert', 'html:role-note'],
    kw: '알림 상자 경고 상자 안내문 주의 박스 콜아웃 왼쪽 굵은 선 강조 박스 alert callout notice',
  },
  {
    id: 'make-toast', name: '잠깐 뜨는 알림', ko: '아래에서 오르는 쪽지', cat: 'part', lv: 2, kind: 'make', w: 360, still: 0.5,
    easy: '저장했다는 말처럼 짧은 소식을 화면 아래에 잠깐 띄웠다가 거둬요. 하던 일을 막지 않고 알려 줄 때 써요.',
    pro: 'keyframes 하나에 올라오기, 머물기, 내려가기를 모두 담았어요. 4초 가운데 처음 8% 동안 올라와서 92% 까지 머물러요. from 과 to 에 visibility: hidden 을 함께 적어야 안 보이는 동안 눌리거나 읽히지 않아요. 한 번만 띄울 때는 infinite 를 forwards 로 바꿔요. 끝 모습에 머물러서 다시 나타나지 않아요. 마우스를 올리면 animation-play-state: paused 로 멈춰서 천천히 읽을 수 있어요. env() 는 휴대폰 아래쪽의 홈 막대에 가리지 않게 그만큼 더 띄워요.',
    tips: ['움직임 줄이기를 켠 사람에게는 흐려지기만 남겼어요. keyframes 의 값은 보통 선언보다 세서 !important 를 붙여야 이겨요.', '되돌리기 같은 단추를 넣으면 4초로는 모자라요. 사람이 닫을 때까지 두는 편이 나아요.'],
    html: `<main>
  <h3>나의 여행 기록</h3>
  <img src="mountain.svg" alt="해가 뜬 산">
</main>
<p class="toast" role="status">사진을 저장했어요.</p>`,
    code: `body { margin: 0; }
main {
  box-sizing: border-box;
  height: 234px;
  padding: 14px 20px;
  background: #eef1f6;
}
main h3 { margin: 0 0 8px; }
main img {
  width: 100%;
  height: 150px;
  border-radius: 12px;
  object-fit: cover;
}
.toast {
  position: fixed;
  right: 16px;
  bottom: calc(16px + env(safe-area-inset-bottom));
  left: 16px;
  width: fit-content;
  margin: 0 auto;
  padding: 12px 22px;
  border-radius: 12px;
  background: #16205e;
  color: #fff;
  box-shadow: 0 8px 20px rgb(0 0 0 / 0.3);
  /* 되풀이해 보려고 infinite 로 적었어요. 쓸 때는 forwards 로 바꿔요 */
  animation: toast 4s infinite;
}
.toast:hover { animation-play-state: paused; }

@keyframes toast {
  from, to {
    visibility: hidden;
    opacity: 0;
    translate: 0 100%;
  }
  8%, 92% {
    visibility: visible;
    opacity: 1;
    translate: 0 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .toast { translate: 0 0 !important; }
}`,
    see: ['position-fixed', 'at-keyframes', 'animation-play-state', 'visibility', 'fn-env', 'html:role-status', 'js:make-toast'],
    kw: '토스트 잠깐 알림 저장했어요 메시지 스낵바 아래에서 올라오는 알림 사라지는 알림 toast snackbar 토스트알림 토스트메시지',
  },
  {
    id: 'make-progress', name: '진행 막대', ko: '채워지는 가로 막대', cat: 'part', lv: 2, kind: 'make',
    easy: '일이 얼마나 되었는지를 막대가 찬 만큼으로 보여 줘요. 수 하나만 바꾸면 막대의 길이와 옆의 글이 함께 바뀌어요.',
    pro: '--now 에 적은 수가 두 곳에 쓰여요. 하나는 막대예요. 끝까지 찬 막대를 translate 로 남은 만큼 왼쪽에 밀어 둬요. 너비를 줄이는 것과 달리 2% 만 찼을 때도 둥근 끝이 찌그러지지 않아요. 다른 하나는 글이에요. content 는 수를 바로 받지 못해요. 그래서 counter-reset 으로 카운터에 담은 뒤 counter() 로 꺼내요.',
    tips: ['카운터에는 정수만 담겨요. --now: 72.5 처럼 소수를 적으면 막대는 맞는데 글만 0% 로 나와요.', '낭독기는 aria-valuenow 의 수를 읽어요. JS 로 --now 를 바꿀 때 이 수도 함께 바꿔요.', '모양을 손보지 않아도 되면 progress 태그에 accent-color 만 줘요. 읽어 주는 일까지 태그가 맡아요.'],
    html: `<div class="load">
  <span id="map">지도 내려받기</span>
  <div class="bar" role="progressbar" aria-labelledby="map"
    aria-valuenow="72"></div>
</div>
<div class="load photo">
  <span id="photo">사진 올리기</span>
  <div class="bar" role="progressbar" aria-labelledby="photo"
    aria-valuenow="30"></div>
</div>`,
    code: `.load {
  --now: 72;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 6px;
  max-width: 300px;
  margin: 0 0 18px;
}
.photo { --now: 30; }
.bar {
  grid-column: 1 / -1;
  overflow: hidden;
  height: 16px;
  border-radius: 8px;
  background: #dbe1ff;
}
.bar::before {
  content: '';
  display: block;
  height: 100%;
  border-radius: 8px;
  background: #3451c6;
  translate: calc(var(--now) * 1% - 100%);
  transition: translate 0.4s;
}
.load::after {
  counter-reset: now var(--now);
  content: counter(now) '%';
  grid-area: 1 / 2;
  font-weight: 700;
}

@media (prefers-reduced-motion: reduce) {
  .bar::before { transition: none; }
}`,
    see: ['idea-custom-property', 'fn-counter', 'translate', 'accent-color', 'html:progress', 'html:role-progressbar', 'js:make-scroll-progress'],
    kw: '프로그레스 바 진행률 퍼센트 막대 로딩 게이지 다운로드 진행 채워지는 막대 progress bar',
  },
  {
    id: 'make-ring-progress', name: '동그란 진행 표시', ko: '차오르는 고리', cat: 'part', lv: 3, kind: 'make',
    easy: '얼마나 했는지를 둥근 고리가 찬 만큼으로 보여 줘요. 한가운데에 수를 적을 수 있어서 좁은 자리에 잘 맞아요.',
    pro: 'conic-gradient 는 12시에서 시계 방향으로 색을 돌려 칠해요. 노란색은 72% 에서 끝내고 다음 색은 0 에 적었어요. 앞의 자리보다 작은 값은 앞의 자리로 맞춰져서, 두 색이 번지지 않고 딱 갈라져요. 그 위에 바탕색 동그라미를 radial-gradient 로 한 겹 더 얹어 가운데를 가려요. mask 로 뚫으면 안에 적은 글까지 함께 잘리는데, 이렇게 덮으면 글이 남아요.',
    tips: ['가운데는 뚫린 것이 아니라 바탕색으로 칠한 것이에요. 사진 위에 놓을 때는 ‘도넛’ 항목처럼 mask 로 뚫고 글은 밖에 둬요.', '그라디언트는 transition 으로 이어지지 않아요. @property 로 --now 를 숫자로 등록하면 부드럽게 차올라요.'],
    html: `<div class="ring" role="progressbar"
  aria-label="지도 내려받기" aria-valuenow="72">
  <b>72%</b>
  <span>지도 받는 중</span>
</div>`,
    code: `body { background: #16205e; }
.ring {
  --now: 72;
  display: grid;
  place-content: center;
  width: 160px;
  height: 160px;
  margin: 8px auto;
  border-radius: 50%;
  /* 먼저 적은 것이 위에 그려져요 */
  background:
    radial-gradient(closest-side, #16205e 84%, transparent 85%),
    conic-gradient(#ffd65a calc(var(--now) * 1%), #46539c 0);
  color: #fff;
  text-align: center;
}
.ring b {
  font-size: 38px;
  line-height: 1.2;
}`,
    see: ['fn-conic-gradient', 'fn-radial-gradient', 'background-image', 'at-property', 'make-donut', 'html:role-progressbar'],
    kw: '원형 진행률 도넛 게이지 동그란 프로그레스 원형 로딩 링 퍼센트 원 달성률 circular progress ring',
  },
  {
    id: 'make-stepper', name: '단계 표시', ko: '지금 몇째인지 보는 줄', cat: 'part', lv: 3, kind: 'make', since: 2023,
    easy: '예약이나 가입처럼 여러 단계를 거칠 때 지금 어디쯤인지 보여 줘요. 지나온 단계에는 체크 표시가, 지금 단계에는 테가 생겨요.',
    pro: 'HTML 에서 바꿀 것은 aria-current="step" 을 어느 칸에 두는지뿐이에요. li:has(~ [aria-current]) 는 뒤쪽 형제 가운데 지금 단계가 있는 칸, 곧 이미 지나온 칸에 맞아요. 잇는 선은 li + li::after 예요. 둘째 칸부터 있어서 첫 칸 앞에는 선이 없어요. 앞 동그라미의 끝에서 제 동그라미 앞까지 left 와 right 로 자리를 잡아요. 번호는 counter 가 매겨서 단계를 끼워 넣어도 고칠 것이 없어요.',
    tips: ['단계 이름이 길면 좁은 화면에서 서로 부딪쳐요. 그럴 때는 지금 단계의 이름만 남기고 나머지는 번호만 보여 줘요.', '지나온 단계로 돌아갈 수 있게 하려면 그 칸에만 링크를 넣어요. 아직 못 가는 단계까지 링크로 만들지 않아요.'],
    html: `<ol class="steps">
  <li>날짜</li>
  <li>숙소</li>
  <li aria-current="step">짐 싸기</li>
  <li>떠나기</li>
</ol>`,
    code: `.steps {
  display: flex;
  max-width: 340px;
  margin: 0;
  padding: 10px 0;
  list-style: none;
  text-align: center;
  counter-reset: step;
}
.steps li {
  position: relative;
  flex: 1;
  min-width: 70px;
  color: #555b66;
  counter-increment: step;
}
.steps li::before {
  content: counter(step);
  display: block;
  width: 36px;
  margin: 0 auto 6px;
  border: 2px solid #7b8494;
  border-radius: 50%;
  background: #fff;
  font-weight: 700;
  line-height: 36px;
}
.steps li + li::after {
  content: '';
  position: absolute;
  top: 19px;
  right: calc(50% + 25px);
  left: calc(-50% + 25px);
  height: 3px;
  background: #c3c9d4;
}

/* 지금 단계와 지나온 단계 */
.steps [aria-current],
.steps li:has(~ [aria-current]) { color: #3451c6; }
.steps [aria-current] { font-weight: 700; }
.steps [aria-current]::before {
  border-color: #3451c6;
  box-shadow: 0 0 0 4px #dbe1ff;
}
.steps li:has(~ [aria-current])::before {
  content: '✓';
  border-color: #3451c6;
  background: #3451c6;
  color: #fff;
}
.steps [aria-current]::after,
.steps li:has(~ [aria-current])::after { background: #3451c6; }`,
    see: ['has', 'sel-sibling', 'fn-counter', 'pick-previous', 'html:aria-current', 'html:make-steps', 'js:make-wizard'],
    kw: '스테퍼 단계 표시줄 진행 단계 예약 단계 가입 단계 동그라미 번호 이어진 선 stepper steps wizard',
  },
  {
    id: 'make-timeline', name: '세로 시간 줄', ko: '점과 선으로 잇는 하루', cat: 'part', lv: 2, kind: 'make',
    easy: '하루 일정이나 지나온 일을 위에서 아래로 이어 보여 줘요. 왼쪽에 시각, 가운데에 점과 선, 오른쪽에 할 일이 와요.',
    pro: '점은 li::before, 선은 li::after 예요. 선은 top 과 bottom 을 함께 적어서 글이 몇 줄이 되든 li 의 높이를 따라 다음 점까지 늘어나요. 칸 사이를 margin 이나 gap 으로 벌리면 그 자리에서 선이 끊겨요. 그래서 li 의 안쪽에 padding-bottom 으로 벌렸어요. 마지막 칸은 :not(:last-child) 로 빼서 줄이 점에서 끝나요.',
    tips: ['넓은 화면이라고 글을 왼쪽과 오른쪽에 번갈아 두면 눈이 줄마다 건너다녀요. 한쪽에 모아 두는 편이 훑어보기 좋아요.', '지금 하는 일의 점만 속까지 색을 채우면 어디까지 왔는지 보여요. 지난 일은 점과 선을 흐리게 해요.'],
    html: `<ol class="day">
  <li>
    <time datetime="09:00">9:00</time>
    <h3>공항 도착</h3>
    <p>짐을 찾고 버스를 타요.</p>
  </li>
  <li>
    <time datetime="12:30">12:30</time>
    <h3>시장에서 점심</h3>
    <p>따뜻한 국수를 먹어요.</p>
  </li>
  <li>
    <time datetime="15:00">15:00</time>
    <h3>바닷길 걷기</h3>
    <p>모자와 물병을 챙겨요.</p>
  </li>
</ol>`,
    code: `.day {
  max-width: 290px;
  margin: 0;
  padding: 4px;
  list-style: none;
}
.day li {
  position: relative;
  display: grid;
  grid-template-columns: 46px 1fr;
  column-gap: 44px;
  padding-bottom: 16px;
}
.day time {
  color: #3451c6;
  font-weight: 700;
  text-align: right;
}
.day h3 {
  margin: 0;
  font-size: 16px;
  line-height: 24px;
}
.day p {
  grid-column: 2;
  margin: 0;
  font-size: 14px;
}
.day li::before {
  content: '';
  position: absolute;
  top: 5px;
  left: 60px;
  width: 8px;
  height: 8px;
  border: 4px solid #3451c6;
  border-radius: 50%;
}
.day li:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 24px;
  bottom: -2px;
  left: 67px;
  width: 2px;
  background: #a9b6ef;
}`,
    see: ['position-absolute', 'pick-not-last', 'before', 'grid-template-columns', 'html:time', 'html:make-itinerary'],
    kw: '타임라인 세로 타임라인 일정표 연혁 하루 일정 점과 선 시간 순서 여행 일정 timeline',
  },
  {
    id: 'make-tab-bar', name: '아래 탭 줄', ko: '휴대폰 앱 같은 메뉴', cat: 'part', lv: 2, kind: 'make', w: 360,
    easy: '휴대폰 화면의 맨 아래에 늘 붙어 있는 메뉴예요. 자주 가는 곳 서넛을 엄지손가락이 닿는 자리에 둬요.',
    pro: 'position: fixed 와 bottom: 0 이라서 글을 굴려도 바닥에 붙어 있어요. 대신 문서의 흐름에서 빠져요. body 에 탭 줄만큼 padding-bottom 을 주지 않으면 맨 끝의 글이 탭 줄에 가려요. flex: 1 이 탭의 너비를 똑같이 나눠요. env(safe-area-inset-bottom) 은 홈 막대가 있는 휴대폰에서만 값이 생겨서, 그만큼 탭을 위로 올려요. 지금 있는 탭은 aria-current="page" 로 알리고 꾸밈도 그 속성에 걸어요.',
    tips: ['아이폰에서는 viewport 메타에 viewport-fit=cover 가 있어야 env() 에 값이 생겨요. 적지 않으면 대개 0 이에요.', '탭이 여섯쯤 되면 글자가 작아지고 옆 탭을 잘못 눌러요. 다섯까지만 두고 나머지는 ‘더 보기’ 에 모아요.'],
    html: `<main>
  <h3>오늘의 날씨</h3>
  <img src="weather.svg" alt="구름 사이로 나온 해">
</main>
<nav class="tabs" aria-label="큰 메뉴">
  <a href="#" aria-current="page">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m4 11 8-7 8 7v9H4z"/>
    </svg>
    처음
  </a>
  <a href="#">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>
    </svg>
    지도
  </a>
  <a href="#">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 3h12v18l-6-4-6 4z"/>
    </svg>
    기록
  </a>
</nav>`,
    code: `body {
  margin: 0;
  padding-bottom: calc(72px + env(safe-area-inset-bottom));
  background: #eaf2ff;
}
main {
  padding: 14px 20px;
  text-align: center;
}
main h3 { margin: 0; }
main img { height: 104px; }
.tabs {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  padding-bottom: env(safe-area-inset-bottom);
  border-top: 1px solid #c3c9d4;
  background: #fff;
}
.tabs a {
  flex: 1;
  padding: 8px 0 6px;
  color: #555b66;
  font-size: 13px;
  text-align: center;
  text-decoration: none;
}
.tabs svg {
  display: block;
  width: 24px;
  margin: 0 auto 2px;
  padding: 4px 18px;
  border-radius: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linejoin: round;
}
.tabs [aria-current] {
  color: #3451c6;
  font-weight: 700;
}
.tabs [aria-current] svg { background: #dbe1ff; }
.tabs a:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: -3px;
}`,
    see: ['position-fixed', 'fn-env', 'flex-1', 'pick-current-link', 'html:nav', 'html:meta-viewport-options'],
    kw: '하단 탭바 바텀 내비게이션 아래 메뉴 앱 메뉴 하단 고정 메뉴 홈 지도 내 정보 bottom navigation tab bar',
  },
  {
    id: 'make-input', name: '적는 칸', ko: '누를 때와 틀렸을 때', cat: 'part', lv: 2, kind: 'make', since: 2023,
    easy: '글을 적는 칸을 세 가지 모습으로 꾸며요. 가만히 있을 때, 눌러서 적고 있을 때, 잘못 적었을 때가 눈으로 바로 나뉘어요.',
    pro: '눌렀을 때의 굵은 테는 border 대신 outline 으로 그려요. border 를 굵게 바꾸면 안의 글이 그만큼 밀려 들썩여요. 잘못 적은 모습은 :user-invalid 에 걸어요. 사람이 적고 나간 뒤에야 맞아요. :invalid 로 적으면 아직 비어 있을 뿐인 필수 칸까지 처음부터 빨개져요. 서버나 JS 가 틀렸다고 알려 줄 때는 aria-invalid 를 "true" 로 바꿔요. 그 모습도 :is() 로 함께 묶었어요.',
    tips: ['글자가 16px 보다 작으면 아이폰에서 칸을 누르는 순간 화면이 저절로 커져요.', '빨간 테만으로는 무엇이 틀렸는지 몰라요. 고칠 방법을 글로 적고 aria-describedby 로 칸에 이어요.', '테두리를 너무 옅게 하면 어디가 칸인지 안 보여요. 바탕과 3:1 은 넘어야 해요.'],
    html: `<form class="form">
  <label for="name">이름</label>
  <input id="name" type="text" value="봄" autocomplete="name">
  <label for="place">갈 곳</label>
  <input class="on" id="place" type="text" placeholder="제주">
  <label for="mail">메일</label>
  <input id="mail" type="email" value="bom@" autocomplete="email"
    aria-invalid="true" aria-describedby="error">
  <p id="error">@ 뒤에 주소를 마저 적어요.</p>
</form>`,
    code: `.form {
  display: grid;
  grid-template-columns: max-content minmax(0, 220px);
  align-items: center;
  gap: 12px;
  padding: 6px;
}
.form label { font-weight: 700; }
.form input {
  box-sizing: border-box;
  width: 100%;
  height: 46px;
  padding: 0 14px;
  border: 1px solid #7b8494;
  border-radius: 10px;
  background: #fff;
  color: #1b1d22;
  font-size: 16px;
}
.form input::placeholder {
  color: #555b66;
  opacity: 1;
}
.form input:is(:user-invalid, [aria-invalid='true']) {
  border-color: #d9304f;
  background: #fff3f5;
}
#error {
  grid-column: 2;
  margin: -6px 0 0;
  color: #c0213f;
  font-size: 14px;
}

/* .on 은 눌렀을 때의 모습을 견줘 보려고 두었어요 */
.form input:focus,
.on {
  outline: 3px solid #3451c6;
  outline-offset: -1px;
}`,
    see: ['focus', 'user-invalid', 'outline', 'vs-border-outline', 'html:aria-invalid', 'html:idea-form-errors', 'js:make-validate'],
    kw: '인풋 입력창 텍스트 필드 포커스 스타일 오류 표시 빨간 테두리 잘못된 입력 폼 꾸미기 input text field',
  },
  {
    id: 'make-floating-label', name: '떠오르는 이름 칸', ko: '위로 비켜서는 이름', cat: 'part', lv: 3, kind: 'make',
    easy: '빈칸 안에 적혀 있던 이름이 글을 적으면 작아지며 위로 올라가요. 자리를 아끼면서도 무슨 칸인지 계속 보여요.',
    pro: 'label 을 input 뒤에 적어야 + 로 고를 수 있어요. 이름을 올리는 때는 세 가지예요. 칸을 눌렀을 때, 글이 있을 때, 브라우저가 저장해 둔 값을 채웠을 때예요. 글이 있는지는 :not(:placeholder-shown) 으로 알아내요. placeholder 속성이 아예 없으면 이 선택자가 늘 맞아서, 빈칸 하나를 넣어 뒀어요. 이름은 font-size 대신 scale 로 줄여서 움직이는 동안 글 자리를 다시 재지 않아요.',
    tips: ['placeholder 자리를 이름이 차지해서 적는 본보기를 넣을 곳이 없어요. 꼭 있어야 하면 칸 아래에 글로 적어요.', '이름이 길면 좁은 화면에서 칸 밖으로 넘쳐요. 한두 낱말로 짧게 적어요.'],
    html: `<div class="field">
  <input id="city" type="text" placeholder=" " value="강릉">
  <label for="city">가고 싶은 곳</label>
</div>
<div class="field">
  <input id="who" type="text" placeholder=" ">
  <label for="who">함께 갈 사람</label>
</div>`,
    code: `.field {
  position: relative;
  max-width: 280px;
  margin: 0 0 16px;
}
.field input {
  box-sizing: border-box;
  width: 100%;
  height: 60px;
  padding: 22px 15px 4px;
  border: 1px solid #7b8494;
  border-radius: 10px;
  background: #fff;
  color: #1b1d22;
  font-size: 17px;
}
.field label {
  position: absolute;
  top: 18px;
  left: 16px;
  color: #555b66;
  transform-origin: 0 0;
  transition: translate 0.15s, scale 0.15s;
}
.field input:is(:focus, :not(:placeholder-shown), :autofill) + label {
  translate: 0 -11px;
  scale: 0.85;
}
.field input:focus {
  outline: 3px solid #3451c6;
  outline-offset: -1px;
}
.field input:focus + label { color: #3451c6; }

@media (prefers-reduced-motion: reduce) {
  .field label { transition: none; }
}`,
    see: ['placeholder-shown', 'sel-next', 'autofill', 'scale', 'make-input', 'html:label', 'html:vs-placeholder-label'],
    kw: '플로팅 라벨 떠오르는 라벨 입력창 이름 올라가기 머티리얼 입력창 placeholder 라벨 움직이기 floating label',
  },
  {
    id: 'make-search-box', name: '찾기 칸', ko: '안에 돋보기가 든 칸', cat: 'part', lv: 2, kind: 'make',
    easy: '글을 적는 칸 안에 돋보기를 넣어서 무엇을 하는 칸인지 한눈에 알려 줘요. 글을 적으면 오른쪽의 / 표시는 비켜요.',
    pro: '돋보기는 position: absolute 로 칸 위에 얹어요. 글이 그 밑에 깔리지 않게 input 의 왼쪽 padding 을 넓혀요. 얹은 그림은 누르는 것을 가로채요. pointer-events: none 을 줘야 돋보기를 눌러도 칸에 글을 적을 수 있어요. / 표시는 비어 있을 때만 보여요. 글이 있으면 :not(:placeholder-shown) 이 맞아서 뒤따르는 kbd 를 숨겨요. 크롬과 사파리는 그 자리에 지우는 × 를 그려 줘요.',
    tips: ['placeholder 는 글을 적는 순간 사라져요. 칸의 이름은 aria-label 로 따로 적어요.', '/ 를 눌러 칸으로 가는 일은 JS 가 맡아요. 그 일을 만들지 않으면 kbd 도 빼요.', '파이어폭스는 지우는 × 를 그려 주지 않아요. 꼭 있어야 하면 단추를 만들어 둬요.'],
    html: `<form class="search" role="search">
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="10" cy="10" r="7"/>
    <path d="m15 15 6 6"/>
  </svg>
  <input type="search" placeholder="어디로 갈까요?"
    aria-label="여행지 찾기">
  <kbd>/</kbd>
</form>
<p class="more">요즘 많이 찾는 곳은 제주와 강릉이에요.</p>`,
    code: `.search {
  position: relative;
  max-width: 300px;
  padding-top: 4px;
}
.search svg {
  position: absolute;
  top: 17px;
  left: 16px;
  width: 22px;
  fill: none;
  stroke: #555b66;
  stroke-width: 2.5;
  stroke-linecap: round;
  pointer-events: none;
}
.search input {
  appearance: none;
  box-sizing: border-box;
  width: 100%;
  height: 50px;
  padding: 0 46px 0 48px;
  border: 1px solid #7b8494;
  border-radius: 14px;
  background: #f1f4f9;
  color: #1b1d22;
  font-size: 16px;
}
.search input::placeholder {
  color: #555b66;
  opacity: 1;
}
.search input:focus {
  outline: 3px solid #3451c6;
  outline-offset: -1px;
}
.search kbd {
  position: absolute;
  top: 17px;
  right: 14px;
  width: 24px;
  border-radius: 6px;
  background: #fff;
  box-shadow: 0 0 0 1px #7b8494;
  line-height: 24px;
  text-align: center;
  pointer-events: none;
}
.search input:not(:placeholder-shown) ~ kbd { display: none; }
.more {
  margin: 10px 4px;
  color: #555b66;
}`,
    see: ['position-absolute', 'pointer-events-none', 'placeholder-shown', 'search-cancel-button', 'html:input-search', 'html:make-search-form', 'js:make-shortcut'],
    kw: '검색창 검색바 돋보기 아이콘 검색 상자 입력창 안에 아이콘 넣기 슬래시 단축키 search box bar',
  },
  {
    id: 'make-select', name: '고르는 칸', ko: '내가 그린 화살표', cat: 'part', lv: 2, kind: 'make',
    easy: '누르면 목록이 펼쳐지는 고르는 칸을 다른 칸과 같은 모양으로 맞춰요. 브라우저마다 다르던 화살표도 직접 그려요.',
    pro: 'appearance: none 이 운영체제의 모양과 화살표를 함께 지워요. select 에는 ::after 가 생기지 않아서, 감싼 상자에 ::after 를 달아 화살표를 그려요. 네모의 오른쪽과 아래쪽 테두리만 남겨 45도 돌린 것이에요. 이 조각이 칸 위에 얹혀 있으니 pointer-events: none 을 줘야 화살표를 눌러도 목록이 열려요. 펼친 목록은 여전히 브라우저나 운영체제가 따로 그려서 여기 적은 꾸밈을 거의 따르지 않아요.',
    tips: ['펼친 목록까지 꾸미는 appearance: base-select 는 크롬 135 와 사파리 27 부터 돼요. 파이어폭스는 아직이에요.', '고를 것이 다섯 개 안쪽이면 라디오로 늘어놓는 편이 나아요. 누르지 않아도 무엇이 있는지 보여요.'],
    html: `<label class="name" for="city">갈 곳</label>
<div class="pick">
  <select id="city">
    <option>제주</option>
    <option>강릉</option>
    <option>전주</option>
  </select>
</div>
<label class="name" for="room">묵을 방</label>
<div class="pick">
  <select id="room" disabled>
    <option>갈 곳을 먼저 골라요</option>
  </select>
</div>`,
    code: `.name { font-weight: 700; }
.pick {
  position: relative;
  max-width: 270px;
  margin: 6px 0 14px;
}
.pick select {
  appearance: none;
  box-sizing: border-box;
  width: 100%;
  height: 48px;
  padding: 0 44px 0 15px;
  border: 1px solid #7b8494;
  border-radius: 10px;
  background: #fff;
  color: #1b1d22;
  font-size: 16px;
}
.pick::after {
  content: '';
  position: absolute;
  top: 17px;
  right: 19px;
  width: 8px;
  height: 8px;
  border: solid #3451c6;
  border-width: 0 3px 3px 0;
  rotate: 45deg;
  pointer-events: none;
}
.pick select:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
.pick select:disabled {
  border-color: #c3c9d4;
  background: #eef0f3;
  color: #555b66;
  opacity: 1;
}
.pick:has(:disabled)::after { border-color: #8b93a3; }`,
    see: ['appearance-none', 'pointer-events-none', 'picker-select', 'picker-icon', 'html:select', 'html:vs-select-radio'],
    kw: '셀렉트 박스 드롭다운 선택 상자 화살표 바꾸기 콤보박스 select 꾸미기 커스텀 셀렉트 custom select',
  },
  {
    id: 'make-radio-cards', name: '카드로 고르기', ko: '고른 카드만 파랗게', cat: 'part', lv: 2, kind: 'make', since: 2023,
    easy: '작은 동그라미 대신 카드를 통째로 눌러 하나를 골라요. 고른 카드는 테두리와 바탕이 파랗게 바뀌어요.',
    pro: 'label 이 라디오를 감싸서 카드의 어디를 눌러도 골라져요. .room:has(:checked) 는 고른 라디오를 품은 카드에 맞아요. 초점은 작은 라디오가 받지만, :has(:focus-visible) 로 카드 전체에 테를 둘러요. 동그라미는 appearance: none 으로 지우고 다시 그렸어요. 고르면 테두리를 7px 로 굵게 해서 가운데만 비워 둬요. 같은 name 이라서 화살표 키로도 옮겨 다니며 골라요.',
    tips: ['라디오를 display: none 으로 감추면 키보드로 갈 수 없어요. 안 보이게 하려면 opacity: 0 을 쓰고 자리는 남겨 둬요.', '여럿을 고르게 하려면 checkbox 로 바꿔요. 이때는 동그라미도 네모로 바꿔야 여럿을 골라도 된다고 알아채요.'],
    html: `<fieldset class="rooms">
  <legend>묵을 방</legend>
  <label class="room">
    <input type="radio" name="room" value="sea" checked>
    <b>바다 방</b>
    <span>90000원</span>
  </label>
  <label class="room">
    <input type="radio" name="room" value="garden">
    <b>정원 방</b>
    <span>70000원</span>
  </label>
  <label class="room">
    <input type="radio" name="room" value="attic" disabled>
    <b>다락방</b>
    <span>다 찼어요</span>
  </label>
</fieldset>`,
    code: `.rooms {
  display: grid;
  gap: 10px;
  max-width: 290px;
  margin: 0;
  padding: 4px;
  border: 0;
}
.rooms legend {
  padding: 0 0 8px;
  font-weight: 700;
}
.room {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 14px;
  border: 2px solid #c3c9d4;
  border-radius: 12px;
  cursor: pointer;
}
.room span {
  margin-left: auto;
  padding-left: 36px;
}
.room input {
  appearance: none;
  flex: none;
  box-sizing: border-box;
  width: 22px;
  height: 22px;
  margin: 0;
  border: 2px solid #7b8494;
  border-radius: 50%;
  outline: none;
}
.room input:checked { border: 7px solid #3451c6; }
.room:has(:checked) {
  border-color: #3451c6;
  background: #eef1ff;
}
.room:has(:focus-visible) {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
.room:has(:disabled) {
  background: #eef0f3;
  color: #555b66;
  cursor: not-allowed;
}`,
    see: ['has', 'pick-checked-label', 'appearance-none', 'focus-visible', 'html:make-radio-cards', 'html:input-radio'],
    kw: '라디오 카드 카드 선택 고른 카드 강조 옵션 카드 요금 선택 라디오 버튼 꾸미기 radio card selectable',
  },
  {
    id: 'make-rating', name: '별점', ko: '고른 별까지 노랗게', cat: 'part', lv: 3, kind: 'make', since: 2023,
    easy: '별 다섯 개로 얼마나 좋았는지 골라요. 마우스를 올리면 그 별까지 노랗게 켜지고, 누르면 그대로 남아요.',
    pro: '별을 모두 노랗게 칠해 두고, 고른 별의 뒤에 오는 것만 흐리게 지워요. ~ 는 뒤쪽 형제만 고를 수 있어서 이 방향이 알맞아요. 앞쪽을 칠하려고 별을 거꾸로 적고 뒤집던 방법도 있었어요. 그러면 화살표 키와 낭독기의 차례까지 거꾸로 돼요. 마우스를 올린 동안에는 :has(label:hover) 가 맞아서 이미 고른 것보다 지금 가리키는 별을 먼저 보여 줘요.',
    tips: ['별마다 라디오가 들어 있어 폼으로 보내면 value 의 수가 가요. 이름은 별 모양 대신 aria-label 의 “별 4개” 로 읽혀요.', '4.5 점처럼 점수를 보여 주기만 할 때는 라디오를 쓰지 않아요. 점수는 글로 적고 별은 꾸밈으로만 둬요.'],
    html: `<fieldset class="stars">
  <legend>제주 여행은 어땠나요?</legend>
  <label>
    <input type="radio" name="star" value="1" aria-label="별 1개">★
  </label>
  <label>
    <input type="radio" name="star" value="2" aria-label="별 2개">★
  </label>
  <label>
    <input type="radio" name="star" value="3" aria-label="별 3개">★
  </label>
  <label>
    <input type="radio" name="star" value="4" aria-label="별 4개"
      checked>★
  </label>
  <label>
    <input type="radio" name="star" value="5" aria-label="별 5개">★
  </label>
</fieldset>`,
    code: `body {
  background: #16205e;
  color: #fff;
}
.stars {
  --off: #6673ad;
  display: flex;
  justify-content: center;
  margin: 0;
  padding: 4px 8px 12px;
  border: 0;
}
.stars legend {
  width: 100%;
  padding: 0;
  font-size: 17px;
  text-align: center;
}
.stars label {
  position: relative;
  padding: 0 4px;
  border-radius: 8px;
  color: #ffd65a;
  font-size: 42px;
  line-height: 1.3;
  cursor: pointer;
}
.stars input {
  position: absolute;
  opacity: 0;
}

/* 고른 별, 또는 가리키는 별의 뒤쪽만 흐리게 */
.stars label:hover ~ label,
.stars:not(:has(label:hover)) label:has(:checked) ~ label,
.stars:not(:has(label:hover, :checked)) label { color: var(--off); }

.stars label:has(:focus-visible) {
  outline: 3px solid #ffd65a;
  outline-offset: 2px;
}

/* 고대비 테마에서는 별이 모두 같은 색이 되어서 흐린 색을 따로 줘요 */
@media (forced-colors: active) {
  .stars { --off: GrayText; }
}`,
    see: ['sel-sibling', 'has', 'hover', 'checked', 'html:make-star-rating', 'html:vs-checkbox-radio', 'js:make-star-rating'],
    kw: '별점 주기 별 다섯 개 평점 후기 점수 별 채우기 만족도 리뷰 star rating',
  },
  {
    id: 'make-table', name: '보기 좋은 표', ko: '줄무늬와 붙는 머리', cat: 'part', lv: 2, kind: 'make',
    easy: '긴 표를 정한 높이 안에서 굴려 봐요. 머리 줄은 늘 남아 있고, 한 줄 걸러 바탕을 깔아서 옆줄과 헷갈리지 않아요.',
    pro: 'position: sticky 는 머리의 th 마다 줘요. top: 0 은 감싼 상자의 위 끝이라서, 상자를 굴려도 머리가 거기에 붙어 있어요. 바탕색을 꼭 칠해야 밑으로 지나가는 줄이 비치지 않아요. border-collapse: collapse 로 두면 굴릴 때 머리의 아랫금이 사라져요. 그래서 separate 로 두고 사이만 0 으로 줄였어요. 수는 오른쪽에 맞추고 tabular-nums 로 숫자의 너비를 같게 해서 자리끼리 견주기 쉬워요.',
    tips: ['걸러 보기로 몇 줄을 숨기면 nth-child 는 숨은 줄까지 세요. 무늬가 어긋나면 :nth-child(even of :not([hidden])) 으로 바꿔요.', '크롬과 파이어폭스에서는 굴리는 상자에 Tab 으로 갈 수 있어요. 사파리는 tabindex="0" 을 적어야 키보드로도 굴릴 수 있어요.'],
    html: `<div class="scroll" role="region" aria-labelledby="week"
  tabindex="0">
  <table>
    <caption id="week">내일의 날씨</caption>
    <thead>
      <tr><th>곳</th><th>하늘</th><th>비 올 확률</th></tr>
    </thead>
    <tbody>
      <tr><th>서울</th><td>맑음</td><td>0%</td></tr>
      <tr><th>강릉</th><td>흐림</td><td>30%</td></tr>
      <tr><th>전주</th><td>흐림</td><td>40%</td></tr>
      <tr><th>부산</th><td>비</td><td>80%</td></tr>
      <tr><th>제주</th><td>비</td><td>100%</td></tr>
    </tbody>
  </table>
</div>`,
    code: `.scroll {
  overflow: auto;
  max-width: 320px;
  height: 196px;
  border: 1px solid #c3c9d4;
  border-radius: 12px;
}
table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
}
caption {
  padding: 8px;
  font-weight: 700;
}
th,
td {
  padding: 9px 16px;
  text-align: left;
}
thead th {
  position: sticky;
  top: 0;
  border-bottom: 3px solid #ffd65a;
  background: #3451c6;
  color: #fff;
}
tbody tr:nth-child(even) { background: #edf0fd; }
:is(th, td):last-child {
  font-variant-numeric: tabular-nums;
  text-align: right;
}
.scroll:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}`,
    see: ['position-sticky', 'border-collapse', 'pick-zebra-table', 'pick-nth-of', 'font-variant-numeric', 'html:idea-table-a11y'],
    kw: '테이블 꾸미기 줄무늬 표 표 머리 고정 제목 줄 고정 스크롤 표 얼룩말 무늬 sticky header zebra table',
  },
  {
    id: 'make-dropdown', name: '내려오는 메뉴', ko: '단추 아래로 덮는 목록', cat: 'part', lv: 2, kind: 'make',
    easy: '단추를 누르면 그 아래로 할 일들이 내려와요. 아래의 사진이나 글을 밀지 않고 위에 겹쳐서 나타나요.',
    pro: '감싼 details 에 position: relative 를, 목록에 position: absolute 를 줘요. 그래서 목록은 단추를 기준으로 자리를 잡고 아래 것을 밀지 않아요. left 대신 right: 0 을 쓴 까닭은 단추가 화면 오른쪽에 있어서예요. 왼쪽에 맞추면 목록이 화면 밖으로 나가요. summary 의 세모는 list-style: none 으로 지워요. 대신 테두리 두 변으로 화살표를 그리고 [open] 일 때 뒤집어요.',
    tips: ['목록이 다른 것에 가리면 z-index 를 키우기 전에 조상을 봐요. overflow: hidden 이면 잘리고, 쌓임 맥락이 생겼으면 그 밖으로 못 나와요.', ':hover 로 여는 메뉴는 키보드로 못 열고 휴대폰에서도 쓰기 어려워요. :focus-within 을 더해도 초점을 옮기기 전에는 닫을 수 없어요.', '화면 맨 아래에서는 목록이 밖으로 나가요. 앵커로 붙이고 position-try-fallbacks: flip-block 을 주면 위로 뒤집혀요.'],
    html: `<div class="top">
  <b>제주 여행</b>
  <details class="menu" open>
    <summary>더 보기</summary>
    <div class="list">
      <button type="button">글 고치기</button>
      <button type="button">사진 올리기</button>
      <button class="bad" type="button">지우기</button>
    </div>
  </details>
</div>
<img class="photo" src="mountain.svg" alt="해가 뜬 산">`,
    code: `.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 280px;
}
.menu { position: relative; }
.menu summary {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 40px;
  padding: 0 14px;
  border: 1px solid #7b8494;
  border-radius: 10px;
  list-style: none;
  cursor: pointer;
}
.menu summary::after {
  content: '';
  width: 7px;
  height: 7px;
  border: solid #3451c6;
  border-width: 0 2px 2px 0;
  rotate: 45deg;
}
.menu[open] summary::after { rotate: 225deg; }
.list {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 1;
  width: max-content;
  padding: 6px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 8px 26px rgb(16 24 40 / 0.35);
}
.list button {
  display: block;
  width: 100%;
  padding: 10px 40px 10px 12px;
  border: 0;
  border-radius: 8px;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.list button:hover { background: #e4e9ff; }
.list .bad { color: #c0213f; }
.menu :focus-visible { outline: 3px solid #b3400a; }
.photo {
  width: 280px;
  height: 148px;
  margin-top: 10px;
  border-radius: 12px;
  object-fit: cover;
}`,
    see: ['position-absolute', 'z-index', 'idea-stacking-context', 'position-try-fallbacks', 'html:make-dropdown', 'html:details', 'js:make-dropdown'],
    kw: '드롭다운 메뉴 더보기 메뉴 펼쳐지는 메뉴 내려오는 목록 화살표 뒤집기 점 세 개 메뉴 dropdown menu 드롭다운메뉴',
  },
  {
    id: 'make-accordion', name: '여닫는 글', ko: '화살표가 도는 질문들', cat: 'part', lv: 2, kind: 'make',
    easy: '제목을 누르면 아래로 글이 펼쳐지는 줄이에요. 열리면 화살표가 빙 돌아 위를 보고, 글이 스르르 내려와요.',
    pro: '화살표는 네모의 두 변만 남긴 ::after 예요. [open] 이 붙으면 45deg 에서 -135deg 로 돌아 위를 봐요. 펼치는 높이는 ::details-content 를 0 에서 auto 로 늘여요. 숫자에서 auto 까지 이어지게 하는 interpolate-size 는 크롬만 알아요. 다른 브라우저에서는 움직임 없이 한 번에 열려요. 닫히는 동안에도 글이 보이려면 content-visibility 를 allow-discrete 로 함께 이어요.',
    tips: ['여백은 details 가 아니라 summary 에 줘요. details 에 준 padding 은 눌러도 열리지 않아요.', '화살표를 ▼ 같은 글자로 넣으면 낭독기가 그 글자까지 읽어요. 테두리로 그리면 조용해요.', '사파리 18.3 까지는 list-style: none 으로 세모가 안 지워져요. 그래서 ::-webkit-details-marker 도 함께 숨겼어요.'],
    html: `<details class="fold" open>
  <summary>비가 와도 배가 뜨나요?</summary>
  <p>비에는 떠요. 바람이 세면 쉬니 아침에 확인해요.</p>
</details>
<details class="fold">
  <summary>짐은 몇 개까지 실어 줘요?</summary>
  <p>한 사람에 두 개까지 실어 줘요.</p>
</details>
<details class="fold">
  <summary>표를 다른 날로 바꿀 수 있나요?</summary>
  <p>떠나기 하루 전까지 바꿔 줘요.</p>
</details>`,
    code: `.fold {
  max-width: 300px;
  border-bottom: 1px solid #c3c9d4;
  interpolate-size: allow-keywords;
}
.fold summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 11px 8px;
  font-weight: 700;
  list-style: none;
  cursor: pointer;
}
.fold summary::-webkit-details-marker { display: none; }
.fold summary::after {
  content: '';
  flex: none;
  width: 8px;
  height: 8px;
  border: solid #3451c6;
  border-width: 0 3px 3px 0;
  rotate: 45deg;
  transition: rotate 0.25s;
}
.fold[open] summary { color: #3451c6; }
.fold[open] summary::after { rotate: -135deg; }
.fold summary:focus-visible {
  border-radius: 8px;
  outline: 3px solid #b3400a;
}
.fold p {
  margin: 0;
  padding: 0 8px 14px;
}
.fold::details-content {
  overflow: clip;
  block-size: 0;
  transition: block-size 0.25s, content-visibility 0.25s allow-discrete;
}
.fold[open]::details-content { block-size: auto; }

@media (prefers-reduced-motion: reduce) {
  .fold summary::after,
  .fold::details-content { transition: none; }
}`,
    see: ['details-content', 'interpolate-size', 'rotate', 'details-marker', 'html:make-accordion', 'html:attr-details-name', 'js:make-accordion'],
    kw: '아코디언 접었다 펴기 자주 묻는 질문 FAQ 펼치기 접기 화살표 회전 부드럽게 열리기 accordion collapse',
  },
  {
    id: 'make-modal', name: '떠 있는 창', ko: '뒤를 어둡게 덮는 창', cat: 'part', lv: 2, kind: 'make', w: 360, since: 2025,
    easy: '하던 일을 잠깐 멈추고 꼭 답을 들어야 할 때 화면 한가운데에 띄워요. 뒤쪽은 어두워져서 창만 눈에 들어와요.',
    pro: 'command="show-modal" 로 연 창은 맨 위 층에 올라가서 z-index 로 다툴 일이 없어요. 뒤를 덮는 막은 ::backdrop 이에요. 화면보다 긴 창은 브라우저가 크기를 줄이고 안에서 굴려 줘요. 나타날 때의 첫 모습은 @starting-style 에 적어요. open 을 적어 둔 창은 모달이 아니라서 막이 없어요. 그래서 :not(:modal) 일 때만 아주 큰 그림자로 막을 흉내 냈어요. 한 번 닫고 단추를 누르면 진짜 막이 나와요.',
    tips: ['dialog 에 display: flex 를 바로 주면 닫혀 있을 때도 보여요. .modal[open] 처럼 열렸을 때만 줘요.', '뒤의 화면이 함께 굴러가면 :root:has(:modal) { overflow: hidden; } 을 더해요. 화면이 옆으로 밀리면 scrollbar-gutter: stable 도 줘요.'],
    html: `<main>
  <h3>제주 여행</h3>
  <img src="mountain.svg" alt="해가 뜬 산">
  <button class="btn" type="button" commandfor="ask"
    command="show-modal">기록 지우기</button>
</main>
<!-- open 은 모습을 보려고 적었어요. 쓸 때는 빼요 -->
<dialog class="modal" id="ask" aria-labelledby="title" open>
  <h3 id="title">이 기록을 지울까요?</h3>
  <p>사진 12장도 함께 사라져요.</p>
  <form method="dialog">
    <button class="btn">그대로 둘래요</button>
    <button class="btn bad">지울게요</button>
  </form>
</dialog>`,
    code: `body { background: #eef1f6; }
main img {
  display: block;
  width: 200px;
  margin: 8px 0;
  border-radius: 12px;
}
h3 { margin: 0; }
.btn {
  height: 42px;
  padding: 0 18px;
  border: 0;
  border-radius: 10px;
  background: #dbe1ff;
  color: #16205e;
  font: inherit;
  cursor: pointer;
}
.bad {
  background: #c0213f;
  color: #fff;
}
.btn:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}
.modal {
  position: fixed;
  inset: 0;
  box-sizing: border-box;
  width: 290px;
  padding: 24px;
  border: 0;
  border-radius: 18px;
  text-align: center;
}
.modal p { margin: 6px 0 18px; }
.modal::backdrop { background: rgb(16 24 40 / 0.6); }
.modal:not(:modal) { box-shadow: 0 0 0 100vmax rgb(16 24 40 / 0.6); }
.modal[open] { transition: opacity 0.2s, translate 0.2s; }

@starting-style {
  .modal[open] {
    opacity: 0;
    translate: 0 16px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .modal[open] { transition: none; }
}`,
    see: ['backdrop', 'modal', 'at-starting-style', 'html:make-modal', 'html:dialog', 'html:attr-command', 'js:make-modal'],
    kw: '모달 팝업 창 다이얼로그 확인 창 정말 지울까요 배경 어둡게 레이어 팝업 화면 가운데 창 modal dialog',
  },
  {
    id: 'make-chat', name: '채팅 말풍선', ko: '왼쪽은 남, 오른쪽은 나', cat: 'part', lv: 2, kind: 'make',
    easy: '주고받은 말을 말풍선으로 쌓아요. 다른 사람의 말은 왼쪽에 하얗게, 내 말은 오른쪽에 파랗게 보여요.',
    pro: '플렉스를 세로로 두고 align-self 로 저마다 왼쪽과 오른쪽 끝에 붙여요. 이렇게 붙인 말풍선은 글만큼만 넓어져요. 길어지면 max-width: 78% 에서 멈추고 줄을 바꿔요. 이름 쪽 모서리만 4px 로 작게 해서 말이 나온 곳을 가리켜요. 같은 사람이 이어서 말하면 .me + .me 가 맞아서 이름을 감추고 모서리를 모두 둥글려요. overflow-wrap: anywhere 는 빈칸 없이 긴 주소가 말풍선을 뚫고 나가지 않게 해요.',
    tips: ['낭독기에는 왼쪽과 오른쪽이 들리지 않아요. 내 말에도 이름을 적어 두면 누구의 말인지 알 수 있어요.', '새 말이 저절로 더해지는 창이면 감싼 상자에 role="log" 를 적어요. 맨 아래로 굴리는 일은 JS 로 해요.'],
    html: `<ol class="chat">
  <li><b>나래</b><p>내일 강릉 날씨 봤어요?</p></li>
  <li class="me"><b>나</b><p>네, 오후부터 비가 와요.</p></li>
  <li class="me"><b>나</b><p>우산은 제가 챙길게요.</p></li>
</ol>`,
    code: `body { background: #dfe7f5; }
.chat {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 290px;
  max-width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
}
.chat li {
  align-self: flex-start;
  max-width: 78%;
}
.chat b {
  display: block;
  margin: 0 4px 2px;
  font-size: 13px;
}
.chat p {
  margin: 0;
  padding: 8px 14px;
  border-radius: 4px 18px 18px;
  background: #fff;
  overflow-wrap: anywhere;
}
.chat .me { align-self: flex-end; }
.me b { text-align: right; }
.me p {
  border-radius: 18px 4px 18px 18px;
  background: #3451c6;
  color: #fff;
}

/* 이어서 한 말: 이름은 눈에서만 감춰요 */
.me + .me b {
  position: absolute;
  overflow: hidden;
  width: 1px;
  height: 1px;
}
.me + .me p { border-radius: 18px; }`,
    see: ['align-self', 'border-radius-corners', 'overflow-wrap', 'sel-next', 'make-speech-bubble', 'html:role-log'],
    kw: '채팅창 채팅 화면 말풍선 메시지 대화창 메신저 문자 왼쪽 오른쪽 말풍선 채팅 UI chat bubble message',
  },
  {
    id: 'make-price-tag', name: '값 이름표', ko: '구멍에 끈을 꿴 표', cat: 'part', lv: 3, kind: 'make',
    easy: '끈에 달린 종이 이름표처럼 물건의 값을 보여 줘요. 값이 내렸을 때는 옛값에 줄을 긋고 새 값을 크게 적어요.',
    pro: '왼쪽이 뾰족한 모양은 clip-path: polygon() 이 잘라요. 구멍은 배경을 칠하지 않은 자리예요. radial-gradient 의 가운데를 transparent 로 비워서 뒤쪽이 그대로 보여요. 잘라 낸 상자에 그림자를 바로 주면 그림자까지 잘려요. 그래서 감싼 .tag 에 drop-shadow 를 줘요. 이 필터는 눈에 보이는 모양을 따라가서 구멍 안에도 그늘이 생겨요. 끈은 z-index: -1 로 표의 뒤에 두어 구멍에 꿴 것처럼 보여요.',
    tips: ['뾰족한 끝과 구멍은 px 로, 나머지는 % 로 적어요. 글이 길어져 표가 넓어져도 끝의 모양은 그대로예요.', '가운뎃줄을 읽어 주는지는 낭독기마다 달라요. 중요한 값이면 “원래 값” 을 글로도 적어요.'],
    html: `<div class="tag">
  <p>
    여행용 우산<br>
    <del>15000원</del> <ins>12000원</ins>
  </p>
</div>`,
    code: `body { background: #dfe9dc; }
.tag {
  position: relative;
  width: fit-content;
  margin: 40px auto 18px;
  filter: drop-shadow(0 5px 5px rgb(0 0 0 / 0.3));
  rotate: -6deg;
}
.tag p {
  margin: 0;
  padding: 16px 24px 16px 64px;
  border-radius: 0 12px 12px 0;
  background: radial-gradient(
    circle at 36px 50%, transparent 8px, #ffd65a 9px);
  color: #16205e;
  clip-path: polygon(0 50%, 34px 0, 100% 0, 100% 100%, 34px 100%);
}
.tag del { color: #5c4500; }
.tag ins {
  font-size: 26px;
  font-weight: 700;
  text-decoration: none;
}
.tag::before {
  content: '';
  position: absolute;
  z-index: -1;
  top: -30px;
  left: 14px;
  width: 40px;
  height: 72px;
  border: 3px solid #8a5a2b;
  border-radius: 50%;
  rotate: -14deg;
}`,
    see: ['clip-path', 'fn-drop-shadow', 'fn-radial-gradient', 'make-ticket', 'html:del', 'html:vs-del-s'],
    kw: '가격표 가격 태그 할인 가격 세일 표시 구멍 뚫린 이름표 끈 달린 라벨 price tag sale',
  },
] satisfies CssEntry[]

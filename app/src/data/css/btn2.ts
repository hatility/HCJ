// 만들기 · 단추 더하기: 올리면 움직이는 단추, 켜고 끄는 단추, 고르는 단추
import type { CssEntry } from '../../types'

export default [
  {
    id: 'make-btn-shine', name: '빛이 지나가는 단추', ko: '비스듬한 빛줄기 하나', cat: 'btn', lv: 2, kind: 'make',
    easy: '올리면 유리에 빛이 스치듯 밝은 줄이 단추를 가로질러요. 예매나 신청처럼 그 화면에서 가장 중요한 단추 하나에 써요.',
    pro: '빛은 흰 그라디언트를 입힌 ::before 예요. 단추 왼쪽 밖에 숨겨 두었다가 오른쪽 밖까지 밀어요. transition 은 :hover 쪽에만 적었어요. 브라우저는 바뀐 뒤의 모습에 적힌 시간을 써요. 그래서 올릴 때만 지나가고, 떠날 때 거꾸로 되돌아오지 않아요. z-index: -1 로 글자 밑에 깔고, isolation: isolate 로 빛이 단추 뒤까지 빠지지 않게 가둬요.',
    tips: ['밝은 바탕에 짙은 글이면 빛이 지날 때 글이 더 또렷해져요. 짙은 바탕에 흰 글이면 빛을 훨씬 옅게 해요.', '저절로 되풀이되게 두지 않아요. 눈이 자꾸 단추로 끌려가서 옆의 글을 읽기 어려워요.'],
    html: `<button class="btn">배표 사기</button>
<button class="btn mid">기차표 사기</button>`,
    code: `.btn {
  position: relative;
  isolation: isolate;
  display: block;
  width: 240px;
  margin-bottom: 16px;
  padding: 16px;
  border: 0;
  border-radius: 12px;
  background: #e8a91c;
  color: #3a2500;
  font: inherit;
  font-size: 22px;
  font-weight: 800;
  overflow: hidden;
  cursor: pointer;
}
.btn::before {
  content: '';
  position: absolute;
  z-index: -1;
  top: 0;
  bottom: 0;
  left: 0;
  width: 40%;
  background: linear-gradient(90deg, #fff0, #fffd, #fff0);
  translate: -130%;
  transform: skewX(-20deg);
}

/* 지나가는 중의 모습을 견줘 보려고 두었어요 */
.mid::before { translate: 90%; }
.btn:hover { background: #f2b62f; }
.btn:hover::before,
.btn:focus-visible::before {
  translate: 280%;
  transition: translate 0.6s;
}
.btn:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .btn:hover::before,
  .btn:focus-visible::before { transition: none; }
}`,
    see: ['translate', 'transition', 'isolation-isolate', 'z-index-minus', 'make-btn-gradient', 'idea-motion-safe'],
    kw: '빛나는 버튼 반짝이는 버튼 광택 샤인 효과 호버 애니메이션 유리 버튼 빛줄기 button shine effect',
  },
  {
    id: 'make-btn-slide', name: '옆에서 색이 차는 단추', ko: '글자색까지 잘라 바꾸기', cat: 'btn', lv: 3, kind: 'make',
    easy: '올리면 왼쪽부터 색이 밀고 들어와요. 색이 닿은 글자만 흰색으로 바뀌어서 한 글자가 두 색으로 나뉘는 순간도 또렷해요.',
    pro: '같은 글을 ::after 로 한 장 더 겹쳐요. 위 장은 바탕과 글자색을 뒤집어 두고, clip-path 로 오른쪽부터 다 잘라 숨겨요. 올리면 자른 자리가 옆으로 물러나면서 드러나요. color 를 transition 하면 글자 전체가 한꺼번에 변해서 이런 경계가 생기지 않아요. 위 장의 padding 이 단추와 같아야 두 글이 꼭 포개져요. content 의 빗금 뒤를 비우면 낭독기가 같은 글을 두 번 읽지 않아요.',
    tips: ['data-text 와 단추의 글은 함께 고쳐요. 하나만 바꾸면 색이 차면서 다른 말로 바뀌어요.', '글이 두 줄이 되어도 포개져요. 다만 span 이나 아이콘은 attr() 로 옮길 수 없어서 글만 있는 단추에 써요.'],
    html: `<a class="btn" href="#" data-text="부산 가는 기차">부산 가는 기차</a>
<a class="btn mid" href="#" data-text="강릉 가는 버스">강릉 가는 버스</a>`,
    code: `.btn {
  position: relative;
  display: block;
  width: max-content;
  margin-bottom: 16px;
  padding: 14px 32px;
  border: 3px solid #b3400a;
  border-radius: 10px;
  color: #b3400a;
  font-size: 24px;
  font-weight: 800;
  text-decoration: none;
}
.btn::after {
  content: attr(data-text);
  content: attr(data-text) / '';
  position: absolute;
  inset: 0;
  padding: inherit;
  background: #b3400a;
  color: #fff;
  clip-path: inset(0 100% 0 0);
  transition: clip-path 0.35s;
}

/* 차오르는 중의 모습을 견줘 보려고 두었어요 */
.mid::after { clip-path: inset(0 46% 0 0); }
.btn:hover::after,
.btn:focus-visible::after { clip-path: inset(0); }
.btn:focus-visible {
  outline: 3px solid #16205e;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .btn::after { transition: none; }
}`,
    see: ['clip-path', 'fn-inset', 'content-attr', 'position-absolute', 'make-btn-fill', 'make-text-half'],
    kw: '버튼 호버 채우기 왼쪽에서 색 채우기 글자색 반전 슬라이드 버튼 두 색 글자 button slide fill',
  },
  {
    id: 'make-btn-border-draw', name: '테두리가 그려지는 단추', ko: '두 모서리에서 나온 선', cat: 'btn', lv: 3, kind: 'make',
    easy: '올리면 마주 보는 두 모서리에서 선이 나와 단추를 둘러요. 바탕을 채우지 않아서 조용한 화면에도 잘 어울려요.',
    pro: '선 넷은 ::before 의 배경 네 장이에요. 위와 왼쪽 선은 왼쪽 위 모서리에, 아래와 오른쪽 선은 오른쪽 아래 모서리에 붙어 있어요. 그래서 background-size 를 키우면 저마다 그 모서리에서 자라요. 크기는 둘만 적었어요. 배경보다 값이 적으면 처음부터 되풀이해서 쓰니, 가로선과 세로선에 번갈아 들어가요. 옅은 테두리를 덮으려고 inset 을 그 두께만큼 밖으로 뺐어요.',
    tips: ['곧은 선 넷이라서 둥근 모서리는 따라가지 못해요. 둥근 단추는 SVG 의 rect 를 stroke-dashoffset 으로 그어요.', '4px 은 border 와 inset, background-size 에 모두 들어 있어요. 두께를 바꿀 때는 셋을 함께 고쳐요.'],
    html: `<button class="btn">하늘길 살펴보기</button>
<button class="btn mid">바닷길 살펴보기</button>`,
    code: `.btn {
  position: relative;
  display: block;
  width: 250px;
  margin-bottom: 18px;
  padding: 14px;
  border: 4px solid #dccdf3;
  background: none;
  color: #55239a;
  font: inherit;
  font-size: 22px;
  font-weight: 800;
  cursor: pointer;
}
.btn::before {
  --line: linear-gradient(#6b2fb3 0 0);
  content: '';
  position: absolute;
  inset: -4px;
  background:
    var(--line) 0 0,
    var(--line) 0 0,
    var(--line) 100% 100%,
    var(--line) 100% 100%;
  background-repeat: no-repeat;
  background-size: 0 4px, 4px 0;
  transition: background-size 0.4s;
}

/* 그려지는 중의 모습을 견줘 보려고 두었어요 */
.mid::before { background-size: 62% 4px, 4px 62%; }
.btn:hover::before,
.btn:focus-visible::before { background-size: 100% 4px, 4px 100%; }
.btn:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 7px;
}

@media (prefers-reduced-motion: reduce) {
  .btn::before { transition: none; }
}`,
    see: ['bg-layers', 'background-size', 'background-position', 'inset', 'idea-line-draw', 'make-btn-outline'],
    kw: '버튼 테두리 애니메이션 선 그리기 보더 호버 효과 테두리 그려지기 선 버튼 border draw animation',
  },
  {
    id: 'make-btn-split', name: '둘로 나뉜 단추', ko: '큰 일 옆의 작은 선택', cat: 'btn', lv: 3, kind: 'make', since: 2026,
    easy: '큰 쪽을 누르면 늘 하는 일을 바로 하고, 화살표를 누르면 다른 방법이 아래로 펼쳐져요. 보내기나 저장처럼 갈래가 있는 일에 써요.',
    pro: '단추 둘을 2px 만 띄워 붙이고 바깥 모서리만 둥글렸어요. 펼쳐지는 목록은 popover 예요. 화살표에 popovertarget 만 적으면 JS 없이 열리고, 바깥을 누르거나 Esc 를 눌러도 닫혀요. 연 단추가 저절로 기준이 되어서 position-area 로 그 아래 자리를 바로 적을 수 있어요. span-left 는 화살표의 오른쪽 끝에 맞추고 왼쪽으로 펴라는 뜻이에요. 아래에 자리가 모자라면 위로 뒤집혀요. 이 예시에서도 위로 펼쳐져요.',
    tips: ['지우기처럼 되돌리기 어려운 일은 목록 안에만 둬요. 큰 쪽에는 가장 자주 하고 안전한 일을 둬요.', '화살표 칸도 넉넉하게 잡아요. 좁으면 옆의 큰 단추가 잘못 눌려서 바로 일이 벌어져요.'],
    html: `<img class="photo" src="mountain.svg" alt="해가 뜬 초록 산">
<div class="split">
  <button>사진 보내기</button>
  <button class="more" popovertarget="ways" aria-label="다르게 보내기"></button>
</div>
<div class="ways" id="ways" popover>
  <a href="#">작게 줄여 보내기</a>
  <a href="#">주소만 보내기</a>
</div>`,
    code: `.photo {
  width: 240px;
  height: 100px;
  border-radius: 14px;
  object-fit: cover;
}
.split {
  display: flex;
  gap: 2px;
  width: max-content;
}
.split button {
  padding: 16px 26px;
  border: 0;
  border-radius: 14px 0 0 14px;
  background: #0b6b6b;
  color: #fff;
  font: inherit;
  font-size: 22px;
  font-weight: 700;
  cursor: pointer;
}
.split .more {
  width: 60px;
  padding: 0;
  border-radius: 0 14px 14px 0;
}
.more::before {
  content: '';
  display: block;
  width: 10px;
  height: 10px;
  margin: -6px auto 0;
  border: solid #fff;
  border-width: 0 3px 3px 0;
  rotate: 45deg;
}
.split button:hover { background: #084f4f; }
.split button:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 3px;
}
.ways {
  inset: auto;
  margin: 8px 0;
  padding: 6px;
  border: 1px solid #9fb5b5;
  border-radius: 12px;
  position-area: bottom span-left;
  position-try-fallbacks: flip-block;
}
.ways a {
  display: block;
  padding: 10px 16px;
  border-radius: 8px;
  color: #0b4a4a;
  text-decoration: none;
}
.ways a:hover,
.ways a:focus-visible { background: #dcefee; }`,
    see: ['html:attr-popover', 'position-area-span', 'position-try-fallbacks', 'popover-open', 'make-btn-group', 'make-dropdown'],
    kw: '스플릿 버튼 드롭다운 버튼 화살표 버튼 나눠진 버튼 옵션 버튼 더 많은 선택 split button',
  },
  {
    id: 'make-btn-toggle', name: '눌려 있는 단추', ko: '켠 채로 남는 글자 도구', cat: 'btn', lv: 2, kind: 'make', since: 2023,
    easy: '누르면 들어간 채로 남고, 다시 누르면 올라와요. 글을 굵게 하거나 밑줄을 긋는 도구처럼 켜고 끄는 단추에 써요.',
    pro: '체크 상자를 단추처럼 꾸민 것이에요. 켜졌는지는 브라우저가 기억하고 낭독기도 알려 줘요. appearance: none 으로 네모를 지운 input 을 label 위에 펴 두었어요. 어디를 눌러도 바뀌고, 초점 테두리도 단추 둘레에 그려져요. 켜진 단추는 색만 다르지 않고 그림자의 두께만큼 내려앉아요. 아래 글은 :has() 로 어느 단추가 켜졌는지 보고 따라 바뀌어요.',
    tips: ['진짜 글 편집기에서는 고른 글자만 바꿔야 해요. 그때는 button 에 aria-pressed 를 달고 JS 로 켜고 꺼요.', '왼쪽, 가운데, 오른쪽 맞춤처럼 하나만 켜져야 하면 체크 상자를 라디오로 바꿔요. CSS 는 그대로 들어요.'],
    html: `<div class="note">
  <div class="tools" role="group" aria-label="글자 꾸미기">
    <label>
      <input type="checkbox" value="b" aria-label="굵게" checked><b>가</b>
    </label>
    <label>
      <input type="checkbox" value="i" aria-label="기울이기"><i>가</i>
    </label>
    <label>
      <input type="checkbox" value="u" aria-label="밑줄" checked><u>가</u>
    </label>
  </div>
  <p>봄비 오는 제주</p>
</div>`,
    code: `.tools {
  display: flex;
  gap: 12px;
}
.tools label {
  position: relative;
  display: grid;
  place-items: center;
  width: 66px;
  height: 56px;
  border: 1px solid #aab1c0;
  border-radius: 12px;
  background: #f3f4f8;
  box-shadow: 0 6px #aab1c0;
  font-size: 26px;
  transition: translate 0.1s, box-shadow 0.1s;
}
.tools label:has(:checked) {
  border-color: #23255e;
  background: #3a3d8f;
  box-shadow: 0 0 #23255e;
  color: #fff;
  translate: 0 6px;
}
.tools input {
  appearance: none;
  position: absolute;
  inset: 0;
  margin: 0;
  border-radius: inherit;
  cursor: pointer;
}
.tools input:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 3px;
}

/* 켜진 단추에 맞춰 글이 바뀌어요 */
.note p {
  margin: 24px 0 0;
  font-size: 30px;
}
.note:has([value='b']:checked) p { font-weight: 800; }
.note:has([value='i']:checked) p { font-style: italic; }
.note:has([value='u']:checked) p { text-decoration: underline; }`,
    see: ['has', 'checked', 'appearance-none', 'make-btn-3d', 'make-segmented', 'html:aria-pressed', 'html:role-toolbar'],
    kw: '토글 버튼 누른 상태 유지 굵게 기울임 밑줄 버튼 에디터 툴바 켜짐 꺼짐 버튼 toggle button',
  },
  {
    id: 'make-btn-like', name: '하트 단추', ko: '누르면 빨개지는 하트', cat: 'btn', lv: 3, kind: 'make', since: 2023,
    easy: '누르면 빈 하트가 한 번 튀면서 빨갛게 차고, 옆의 수도 하나 늘어요. 글이나 사진에 마음을 남기는 단추예요.',
    pro: 'JS 없이 체크 상자로 켜고 꺼요. 누르는 동안 :active 가 하트를 70% 로 줄이고, 손을 떼면 제 크기로 돌아와요. cubic-bezier 의 둘째 값이 1 보다 커서 제 크기를 조금 지나쳤다가 돌아오니 튀는 것처럼 보여요. @keyframes 로 만들면 켜져 있던 하트가 페이지를 열 때마다 튀어요. 수는 --n 에서 시작하는 카운터이고, 켜지면 counter-increment 가 하나를 더해요.',
    tips: ['늘어난 수는 내 화면에만 보여요. 모두의 수를 세려면 눌릴 때마다 JS 로 서버에 알려요.', '빈 하트와 찬 하트로 나눠 그려요. 분홍과 빨강처럼 색만 바꾸면 눌렀는지 못 알아보는 사람이 있어요.'],
    html: `<label class="like" style="--n: 128">
  <input type="checkbox">
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 21Q2 14 2 9a5 5 0 0 1 10-2 5 5 0 0 1 10 2q0 5-10 12z"/>
  </svg>
  좋아요
</label>
<label class="like" style="--n: 128">
  <input type="checkbox" checked>
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 21Q2 14 2 9a5 5 0 0 1 10-2 5 5 0 0 1 10 2q0 5-10 12z"/>
  </svg>
  좋아요
</label>`,
    code: `.like {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  width: max-content;
  margin-bottom: 14px;
  padding: 10px 24px 10px 18px;
  border: 2px solid #c9b3b9;
  border-radius: 99px;
  font-size: 22px;
  font-weight: 700;
  counter-reset: like var(--n);
}
.like::after {
  content: counter(like);
  font-variant-numeric: tabular-nums;
}
.like:has(:checked) {
  border-color: #c8143f;
  background: #ffecf0;
  counter-increment: like;
}
.like input {
  appearance: none;
  position: absolute;
  inset: 0;
  margin: 0;
  border-radius: inherit;
  cursor: pointer;
}
.like input:focus-visible {
  outline: 3px solid #16205e;
  outline-offset: 4px;
}
.like svg {
  width: 36px;
  fill: #fff0;
  stroke: #c8143f;
  stroke-width: 2;
  transition: scale 0.4s cubic-bezier(0.3, 2.5, 0.5, 1), fill 0.2s;
}
.like :checked + svg { fill: #c8143f; }
.like:active svg {
  scale: 0.7;
  transition-duration: 0.1s;
}

@media (prefers-reduced-motion: reduce) {
  .like:active svg { scale: 1; }
}`,
    see: ['checked', 'active', 'fn-cubic-bezier', 'counter-increment', 'make-heart', 'html:make-svg-heart', 'js:make-like'],
    kw: '좋아요 버튼 하트 버튼 찜하기 관심 버튼 하트 채우기 하트 애니메이션 좋아요 수 like button 좋아요버튼',
  },
  {
    id: 'make-btn-download', name: '내려받기 단추', ko: '파일의 꼴과 크기까지', cat: 'btn', lv: 2, kind: 'make',
    easy: '화살표 그림 옆에 무엇을 받는지, 그 아래에 어떤 파일이고 얼마나 큰지 적어요. 누르기 전에 받을지 말지 정할 수 있어요.',
    pro: '파일을 받는 것은 주소로 가는 일이라서 a 로 만들고 download 를 붙여요. 그림 칸은 svg 의 padding 과 배경이에요. 칸을 따로 만들지 않아도 단추 높이만큼 늘어나요. 화살표와 받침을 path 두 개로 나눠 그린 덕분에 올렸을 때 화살표만 위에서 떨어뜨릴 수 있어요. SVG 안에서는 translate 의 px 이 화면의 px 이 아니라 viewBox 의 눈금이에요.',
    tips: ['파일을 바꾸면 적어 둔 크기도 함께 고쳐요. 자주 바뀌는 파일이면 크기를 서버나 빌드 도구가 적게 해요.', '새 화면으로 옮겨 가는 링크에는 이 그림을 쓰지 않아요. 받아진 줄 알고 내려받기 폴더를 찾아봐요.'],
    html: `<a class="down" href="mountain.svg" download="산 그림.svg">
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path class="arrow" d="M12 3v12m-6-6 6 6 6-6"/>
    <path d="M4 17v4h16v-4"/>
  </svg>
  <span>산 그림 내려받기 <small>SVG 그림 · 0.3KB</small></span>
</a>`,
    code: `.down {
  display: flex;
  width: max-content;
  border-radius: 14px;
  background: #1f6d51;
  color: #fff;
  font-size: 21px;
  font-weight: 700;
  line-height: 1.4;
  text-decoration: none;
  overflow: hidden;
}
.down svg {
  width: 36px;
  padding: 0 18px;
  background: #124534;
  fill: none;
  stroke: currentcolor;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.down span { padding: 14px 24px 14px 18px; }
.down small {
  display: block;
  font-size: 15px;
  font-weight: 500;
}
.down:hover { background: #195a43; }
.down:hover .arrow,
.down:focus-visible .arrow { animation: drop 0.4s; }
.down:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 3px;
}
@keyframes drop {
  from {
    opacity: 0;
    translate: 0 -10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .down:hover .arrow,
  .down:focus-visible .arrow { animation: none; }
}`,
    see: ['html:attr-download', 'stroke-linecap', 'at-keyframes', 'make-btn-arrow', 'html:make-download-box', 'pick-file-link'],
    kw: '다운로드 버튼 파일 받기 내려받기 아이콘 pdf 받기 파일 크기 표시 저장 버튼 download button',
  },
  {
    id: 'make-btn-close', name: '닫기 단추', ko: '사진 위에서도 보이는 단추', cat: 'btn', lv: 2, kind: 'make', since: 2022,
    easy: '창이나 사진의 오른쪽 위 모서리에 두는 둥근 가위표예요. 뒤의 그림이 밝아도 어두워도 묻히지 않아요.',
    pro: '어두운 동그라미에 흰 테두리를 둘렀어요. 밝은 하늘 위에서는 어두운 바탕이, 밤 사진 위에서는 흰 테두리가 모양을 지켜요. 보이는 동그라미는 36px 이지만 단추의 padding 까지 눌려서 누르는 자리는 52px 이에요. form method="dialog" 안의 단추를 누르면 그 dialog 가 닫혀요. 그래서 JS 가 없어도 돼요. 사진과 단추는 그리드의 같은 칸에 넣어 겹쳤어요.',
    tips: ['× 를 글자로 적으면 글꼴마다 크기와 높이가 달라서 한가운데에서 비켜나요. 선 두 개로 그리면 늘 가운데예요.', '창 안에서 맨 먼저 적어요. 창이 열리면 첫 단추에 초점이 가니 Enter 만 눌러도 닫혀요.'],
    html: `<!-- open 은 모습을 보려고 적었어요. 쓸 때는 빼고 showModal() 로 열어요 -->
<dialog class="peek" open aria-label="사진 크게 보기">
  <form method="dialog">
    <button class="close" aria-label="닫기">
      <svg viewBox="0 0 24 24"><path d="m7 7 10 10m0-10L7 17"/></svg>
    </button>
    <img src="mountain.svg" alt="노란 해가 뜬 초록 산">
  </form>
</dialog>`,
    code: `.peek {
  padding: 0;
  border: 0;
  border-radius: 18px;
  overflow: hidden;
}
.peek form { display: grid; }
.peek img {
  grid-area: 1 / 1;
  width: 260px;
}
.close {
  grid-area: 1 / 1;
  z-index: 1;
  place-self: start end;
  padding: 8px;
  border: 0;
  background: none;
  cursor: pointer;
}
.close svg {
  display: block;
  width: 32px;
  border: 2px solid #fff;
  border-radius: 50%;
  background: rgb(16 24 40 / 0.8);
  stroke: #fff;
  stroke-width: 2.5;
  stroke-linecap: round;
}
.close:hover svg { background: #a3123a; }
.close:focus-visible {
  border-radius: 50%;
  outline: 3px solid #a3123a;
  outline-offset: -6px;
}`,
    see: ['grid-area', 'z-index', 'make-close', 'make-btn-icon', 'make-modal', 'html:attr-method', 'html:dialog'],
    kw: '닫기 버튼 엑스 버튼 x 버튼 창 닫기 사진 위 버튼 모달 닫기 가위표 버튼 close button',
  },
  {
    id: 'make-btn-sizes', name: '단추 크기 세 가지', ko: '글자 크기만 바꾸는 단추', cat: 'btn', lv: 2, kind: 'make',
    easy: '같은 단추를 작게, 보통, 크게 세 가지로 써요. 글자 크기 한 줄만 바꾸면 여백과 모서리까지 알맞게 따라와요.',
    pro: 'padding 과 border-radius 를 em 으로 적었어요. em 은 그 단추의 글자 크기를 1 로 재는 단위라서, 크기를 고르는 class 에는 font-size 만 있으면 돼요. px 로 적으면 크기마다 여백과 모서리를 다시 적어야 하고, 하나를 빠뜨리면 짜임이 어긋나요. 작은 단추는 셈대로라면 높이가 39px 이에요. min-height 가 40px 밑으로 내려가지 않게 받쳐 줘요.',
    tips: ['큰 단추는 한 화면에 하나만 둬요. 모두 크면 무엇부터 눌러야 할지 알 수 없어요.', '안에 넣는 아이콘도 width: 1.2em 처럼 적어요. 글자와 함께 커지고 작아져요.'],
    html: `<button class="btn small">작게</button>
<button class="btn">보통</button>
<button class="btn big">크게</button>`,
    code: `.btn {
  min-height: 40px;
  padding: 0.6em 1.2em;
  border: 0;
  border-radius: 0.5em;
  background: #3451c6;
  color: #fff;
  font: inherit;
  font-size: 20px;
  font-weight: 700;
  vertical-align: middle;
  cursor: pointer;
}
.small { font-size: 14px; }
.big { font-size: 30px; }
.btn:hover { background: #26399a; }
.btn:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 3px;
}`,
    see: ['unit-em', 'min-height', 'vs-em-rem', 'idea-component-variables', 'idea-utility-first', 'make-btn-basic'],
    kw: '버튼 크기 작은 버튼 큰 버튼 스몰 라지 사이즈 변형 btn-sm btn-lg em 여백 button size',
  },
  {
    id: 'make-btn-top', name: '맨 위로 단추', ko: '글 끝에 내려앉는 단추', cat: 'btn', lv: 2, kind: 'make',
    easy: '긴 글을 내리는 동안 오른쪽 아래에서 따라오다가, 끝에 닿으면 글 밑에 자리를 잡아요. 누르면 처음으로 올라가요.',
    pro: 'position: sticky 인 단추는 원래 자리가 화면보다 아래에 있는 동안 bottom 에 붙어서 따라와요. 글을 끝까지 내리면 제자리인 마지막 줄 밑에 멈춰요. fixed 로 띄운 단추는 끝에서도 마지막 줄을 가리지만, 이 단추는 제 몫의 줄이 있어서 가리지 않아요. 누르면 #start 로 올라가고, 다음 Tab 도 그 제목 뒤에서 이어져요. 부드럽게 올라가는 것은 움직임을 줄여 달라고 한 사람에게는 걸지 않았어요.',
    tips: ['진짜 페이지에서는 body 의 맨 끝에 두고 href="#" 로 적어요. 빈 # 은 문서의 맨 위라는 뜻이에요.', '짧은 글에는 필요 없어요. 화면을 두세 번 넘겨야 하는 긴 글에만 둬요.'],
    html: `<article class="page" tabindex="0">
  <h3 id="start">제주에서 보낸 사흘</h3>
  <p>첫날은 비가 와서 우산을 쓰고 시장부터 갔어요. 국수가 따뜻했어요.</p>
  <p>이튿날은 하늘이 갰어요. 오름에 올라 바다를 한참 내려다봤어요.</p>
  <p>마지막 날은 바람이 셌어요. 모자를 붙잡고 바닷길을 걸었어요.</p>
  <a class="top" href="#start" aria-label="맨 위로">↑</a>
</article>`,
    code: `.page {
  width: 250px;
  height: 170px;
  padding: 16px 18px;
  border: 1px solid #b9c1cf;
  border-radius: 16px;
  font-size: 17px;
  overflow: auto;
}
.page h3 {
  margin: 0;
  scroll-margin-top: 16px;
}
.top {
  position: sticky;
  bottom: 14px;
  display: block;
  width: 56px;
  margin-left: auto;
  border-radius: 50%;
  background: #16205e;
  box-shadow: 0 4px 12px rgb(16 32 94 / 0.4);
  color: #fff;
  font-size: 26px;
  font-weight: 800;
  line-height: 56px;
  text-align: center;
  text-decoration: none;
}
.top:hover { background: #3451c6; }
.page:focus-visible,
.top:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: no-preference) {
  .page { scroll-behavior: smooth; }
}`,
    see: ['position-sticky', 'scroll-behavior', 'scroll-margin', 'vs-fixed-sticky', 'make-btn-float', 'js:make-back-to-top'],
    kw: '맨 위로 버튼 탑 버튼 위로 가기 스크롤 올리기 처음으로 화살표 버튼 back to top',
  },
  {
    id: 'make-btn-swap', name: '글이 바뀌는 단추', ko: '밀려 올라오는 둘째 글', cat: 'btn', lv: 2, kind: 'make',
    easy: '올리면 적힌 글이 위로 밀려 나가고 다음 글이 올라와요. 상품 이름이 ‘보러 가기’로 바뀌는 단추에 써요.',
    pro: '글 두 개를 위아래로 쌓고, 상자의 높이를 한 칸으로 잘라 둘째 글을 감춰요. 올리면 둘 다 제 높이만큼 위로 밀어요. translate 의 % 는 자기 크기로 재는 값이라, height 와 line-height 를 함께 바꾸면 -100% 는 늘 한 칸이에요. 글이 둘 다 HTML 에 있어서 낭독기는 ‘제주 2박 3일 자리 보러 가기’ 처럼 이어서 읽어요. 그렇게 들려도 말이 되는 짝으로 적어요.',
    tips: ['손가락으로 누르면 둘째 글을 볼 틈이 없이 다음 화면으로 넘어가요. 꼭 알아야 하는 말은 첫째 글에 둬요.', '첫째 글을 opacity 로 지우며 바꾸면 두 글이 겹쳐 보이는 순간이 생겨요. 밀어내면 겹치지 않아요.'],
    html: `<a class="swap" href="#">
  <span>제주 2박 3일</span>
  <span>자리 보러 가기</span>
</a>
<a class="swap mid" href="#">
  <span>부산 당일치기</span>
  <span>자리 보러 가기</span>
</a>`,
    code: `.swap {
  display: block;
  width: 240px;
  height: 64px;
  margin-bottom: 16px;
  border-radius: 14px;
  background: #7a2e5d;
  color: #fff;
  font-size: 23px;
  font-weight: 700;
  line-height: 64px;
  text-align: center;
  text-decoration: none;
  overflow: hidden;
}
.swap span {
  display: block;
  transition: translate 0.3s;
}
.swap span + span {
  background: #ffc6e0;
  color: #4a1636;
}

/* 바뀌는 중의 모습을 견줘 보려고 두었어요 */
.mid span { translate: 0 -72%; }
.swap:hover span,
.swap:focus-visible span { translate: 0 -100%; }
.swap:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .swap span { transition: none; }
}`,
    see: ['translate', 'overflow-hidden', 'vs-translate-top', 'idea-hover-touch', 'make-btn-fill', 'make-flip-card'],
    kw: '글자 바뀌는 버튼 텍스트 교체 호버 글 바꾸기 위로 올라가는 글자 두 줄 버튼 text swap button',
  },
  {
    id: 'make-btn-progress', name: '진행이 보이는 단추', ko: '올린 만큼 차는 단추', cat: 'btn', lv: 3, kind: 'make',
    easy: '누른 단추가 왼쪽부터 차오르면서 몇 % 까지 올렸는지 보여 줘요. 사진처럼 올리는 데 시간이 걸리는 일에 써요.',
    pro: '차오르는 부분은 배경 그라디언트 한 장이고, 너비는 --now 에 1% 를 곱한 값이에요. 숫자도 같은 변수를 counter-reset 에 넣어 적어요. JS 는 --now 하나만 정수로 바꾸면 돼요. 막대와 숫자가 서로 어긋날 일이 없어요. 글은 찬 곳과 빈 곳에 걸쳐 있으니 두 색 모두에서 읽혀야 해요. 그래서 이때만 밝은 바탕에 짙은 글로 바꿨어요.',
    tips: ['disabled 를 걸면 방금 누른 단추에서 초점이 사라져요. aria-disabled 로 알리고, 또 눌리는 것은 JS 가 막아요.', '차오르는 모습은 낭독기에 들리지 않아요. 다 올렸다는 말은 role="status" 인 상자에도 적어서 알려요.', '얼마나 남았는지 모르는 일에는 도는 동그라미를 써요. 거짓으로 차오르다 멈추면 고장으로 보여요.'],
    html: `<button class="up">사진 올리기</button>
<button class="up" style="--now: 62" aria-disabled="true">올리는 중</button>
<button class="up done">다 올렸어요</button>`,
    code: `.up {
  display: block;
  width: 250px;
  margin-bottom: 12px;
  padding: 11px;
  border: 2px solid #0f5e8c;
  border-radius: 12px;
  background: #0f5e8c;
  color: #fff;
  font: inherit;
  font-size: 20px;
  font-weight: 700;
  cursor: pointer;
}
.up[aria-disabled] {
  background: linear-gradient(#8fcbee 0 0) no-repeat #fff;
  background-size: calc(var(--now) * 1%) 100%;
  color: #06283d;
  counter-reset: now var(--now);
  cursor: progress;
  transition: background-size 0.3s;
}
.up[aria-disabled]::after {
  content: ' ' counter(now) '%';
  font-variant-numeric: tabular-nums;
}
.up.done {
  border-color: #1f6d51;
  background: #1f6d51;
}
.done::before { content: '✓ '; }
.up:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 3px;
}`,
    see: ['background-size', 'fn-calc', 'fn-counter', 'make-btn-loading', 'make-progress', 'html:aria-disabled', 'js:file-reader-progress'],
    kw: '업로드 버튼 진행률 버튼 퍼센트 버튼 올리는 중 로딩 바 버튼 진행 막대 완료 표시 progress button',
  },
  {
    id: 'make-day-night', name: '낮과 밤 스위치', ko: '해가 달로 바뀌는 스위치', cat: 'btn', lv: 3, kind: 'make',
    easy: '누르면 해가 건너가며 초승달이 되고 하늘도 밤으로 바뀌어요. 밝은 화면과 어두운 화면을 오가는 스위치에 써요.',
    pro: '체크 상자 하나로 그렸어요. 해와 달은 같은 ::before 예요. 꺼졌을 때는 노란 동그라미이고, 켜지면 바탕을 투명하게 비우고 안쪽 그림자를 한쪽으로 밀어요. 가장자리에 남은 그림자가 초승달이 돼요. 그림자가 조금씩 밀려 들어오는 동안에는 해가 이지러지는 것처럼 보여요. role="switch" 를 붙이면 낭독기가 켜짐과 꺼짐으로 읽어요. 구름과 별은 그라디언트라서 바로 바뀌어요.',
    tips: ['화면까지 바꾸려면 :root:has(.sky:checked) { color-scheme: dark; } 를 더하고, 색은 light-dark() 로 적어 둬요.', '다음에 왔을 때도 고른 대로 열리게 하는 일은 CSS 가 못 해요. JS 로 저장해 둬요.'],
    html: `<input type="checkbox" role="switch" class="sky" aria-label="밤 화면">
<input type="checkbox" role="switch" class="sky" aria-label="밤 화면" checked>`,
    code: `.sky {
  appearance: none;
  position: relative;
  display: block;
  width: 150px;
  height: 66px;
  margin: 0 0 16px;
  border-radius: 99px;
  background:
    radial-gradient(circle at 76px 68px, #fff 14px, #fff0 15px),
    radial-gradient(circle at 98px 60px, #fff 17px, #fff0 18px),
    radial-gradient(circle at 122px 62px, #fff 20px, #fff0 21px),
    #3f9fe6;
  cursor: pointer;
  transition: background-color 0.4s;
}
.sky::before {
  content: '';
  position: absolute;
  top: 9px;
  left: 9px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #ffd65a;
  transition: 0.4s;
}
.sky:checked {
  background:
    radial-gradient(circle at 34px 20px, #fff 2px, #fff0 3px),
    radial-gradient(circle at 66px 36px, #fff 3px, #fff0 4px),
    radial-gradient(circle at 30px 48px, #fff 2px, #fff0 3px),
    #16205e;
}
.sky:checked::before {
  background: #ffd65a00;
  box-shadow: inset -15px 6px #fff5cf;
  translate: 84px;
}
.sky:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 3px;
}

/* 고대비 테마에서는 원래의 체크 상자로 돌려놔요 */
@media (forced-colors: active) {
  .sky { appearance: auto; }
  .sky::before { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .sky,
  .sky::before { transition: none; }
}`,
    see: ['checked', 'box-shadow', 'fn-radial-gradient', 'make-moon', 'idea-toggle-switch', 'html:role-switch', 'js:make-theme-toggle'],
    kw: '다크 모드 스위치 해 달 토글 라이트 다크 전환 야간 모드 버튼 밝기 전환 dark mode toggle sun moon',
  },
  {
    id: 'make-segmented', name: '붙어 있는 고르기 단추', ko: '고른 칸으로 가는 바탕', cat: 'btn', lv: 3, kind: 'make', since: 2023,
    easy: '하루, 한 주, 한 달처럼 두세 가지 보기에서 하나를 골라요. 흰 바탕이 고른 칸으로 미끄러져서 어디로 옮겼는지 눈으로 따라가요.',
    pro: '흰 바탕은 칸마다 칠한 것이 아니라 ::before 한 장이에요. 너비가 꼭 한 칸이라서 translate 의 100% 가 옆 칸까지의 거리예요. 몇째 칸이 골라졌는지는 :has() 로 알아내요. 안에는 라디오가 들어 있어요. Tab 은 한 번만 멈추고, 그 안에서는 화살표 키로 옮겨 다녀요. ::before 의 투명한 테두리는 바탕색이 사라지는 고대비 테마에서 선으로 나타나요.',
    tips: ['칸을 늘리면 칸 수와 너비 셈, translate 줄을 함께 고쳐요. anchor() 로 고른 칸을 따라가게 하면 셈이 없어지지만, 파이어폭스에서는 아직 미끄러지지 않고 툭 옮겨 가요.', '글의 길이가 서로 많이 다르거나 보기가 다섯을 넘으면 어울리지 않아요. 그때는 select 가 나아요.'],
    html: `<div class="seg" role="radiogroup" aria-label="날씨를 볼 기간">
  <label><input type="radio" name="span">하루</label>
  <label><input type="radio" name="span" checked>한 주</label>
  <label><input type="radio" name="span">한 달</label>
</div>`,
    code: `.seg {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  width: 290px;
  padding: 6px;
  border-radius: 18px;
  background: #d3dae6;
  font-size: 22px;
  font-weight: 700;
}
.seg::before {
  content: '';
  position: absolute;
  top: 6px;
  bottom: 6px;
  left: 6px;
  box-sizing: border-box;
  width: calc((100% - 12px) / 3);
  border: 2px solid transparent;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 2px 6px rgb(16 24 40 / 0.3);
  transition: translate 0.25s;
}
.seg:has(:nth-child(2) > :checked)::before { translate: 100%; }
.seg:has(:nth-child(3) > :checked)::before { translate: 200%; }
.seg label {
  position: relative;
  padding: 12px 0;
  border-radius: 12px;
  color: #3f4756;
  text-align: center;
}
.seg label:has(:checked) { color: #16205e; }
.seg input {
  appearance: none;
  position: absolute;
  inset: 0;
  margin: 0;
  border-radius: inherit;
  cursor: pointer;
}
.seg input:focus-visible {
  outline: 3px solid #b3400a;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .seg::before { transition: none; }
}`,
    see: ['has', 'nth-child', 'translate', 'appearance-none', 'make-tabs', 'html:role-radiogroup', 'html:input-radio'],
    kw: '세그먼트 컨트롤 탭 버튼 하나만 고르기 미끄러지는 배경 기간 선택 토글 그룹 라디오 버튼 꾸미기 segmented control',
  },
  {
    id: 'make-number-stepper', name: '사람 수 고르기', ko: '하나씩 넘기는 수', cat: 'btn', lv: 3, kind: 'make', since: 2024,
    easy: '빼기와 더하기를 누르면 가운데 수가 하나씩 바뀌어요. 함께 갈 사람이나 표의 장수처럼 대여섯까지만 고르는 칸에 써요.',
    pro: '수마다 라디오가 하나씩 있어요. 고른 것만 가운데에 보이고, 바로 앞의 라디오는 :has(+ label :checked) 로 찾아 빼기 모양으로 그려요. 바로 뒤의 라디오는 더하기가 돼요. 그러니 빼기를 누르는 것은 앞의 수를 고르는 것과 같아요. 나머지는 가운데에 겹쳐 두고 보이지도 눌리지도 않게 해요. 첫 수에서는 앞이 없어서 빼기가 사라져요. JS 가 없어도 고른 수가 폼에 실려요.',
    tips: ['열을 넘게 세야 하면 라디오가 너무 많아져요. input type="number" 옆에 단추를 두고 JS 로 바꿔요.', '휴대폰에서 빠르게 두 번 누르면 화면이 커지기도 해요. label 에 touch-action: manipulation 을 더하면 막혀요.'],
    html: `<fieldset class="party">
  <legend>몇 명이 떠나요?</legend>
  <div class="count">
    <label><input type="radio" name="n" value="1">1</label>
    <label><input type="radio" name="n" value="2" checked>2</label>
    <label><input type="radio" name="n" value="3">3</label>
    <label><input type="radio" name="n" value="4">4</label>
  </div>
</fieldset>`,
    code: `.party {
  padding: 0;
  border: 0;
  font-size: 20px;
  font-weight: 700;
}
.count {
  display: grid;
  grid-template-columns: 60px 80px 60px;
  width: max-content;
  margin-top: 10px;
  padding: 6px;
  border-radius: 99px;
  background: #e6dccf;
}
.count label {
  position: relative;
  grid-area: 1 / 2;
  display: grid;
  place-content: center;
  height: 60px;
  border-radius: 50%;
  font-size: 34px;
  opacity: 0;
  pointer-events: none;
}
.count label:has(:checked) { opacity: 1; }

/* 고른 수의 바로 앞과 바로 뒤 */
.count label:has(+ label :checked),
.count label:has(:checked) + label {
  grid-area: 1 / 1;
  background: #7a4a1e;
  color: #fff;
  font-size: 0;
  opacity: 1;
  pointer-events: auto;
}
.count label:has(:checked) + label { grid-area: 1 / 3; }
.count label:has(+ label :checked)::after,
.count label:has(:checked) + label::after {
  content: '−';
  content: '−' / '';
  margin-top: -6px;
  font-size: 34px;
}
.count label:has(:checked) + label::after {
  content: '+';
  content: '+' / '';
}
.count input {
  appearance: none;
  position: absolute;
  inset: 0;
  margin: 0;
  border-radius: 50%;
  cursor: pointer;
}
.count input:focus-visible { outline: 3px solid #b3400a; }`,
    see: ['has', 'pick-previous', 'sel-next', 'grid-area', 'touch-action', 'html:make-quantity', 'html:input-radio'],
    kw: '수량 버튼 플러스 마이너스 인원 선택 스테퍼 증가 감소 버튼 더하기 빼기 number stepper',
  },
] satisfies CssEntry[]

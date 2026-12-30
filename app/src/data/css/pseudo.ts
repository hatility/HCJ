// 상태 · 가상 요소: 상태로 고르거나, 없는 요소를 만들어요
// 무대는 그림자 DOM 안이라 :root 와 :target 은 칠해지지 않아요. 상태는 무대를 직접 만져 보면 칠해져요
import type { CssEntry } from '../../types'

/** 마우스 · 키보드로 만지면 바뀌는 상태를 눈에 띄게 칠하는 선언 */
const TOUCHED = 'background: #ffd65a; outline: 2px solid #b3400a'

export default [
  {
    id: 'hover', name: ':hover', ko: '마우스를 올렸을 때', cat: 'pseudo', lv: 1, kind: 'sel',
    easy: '마우스를 요소 위에 올려 두는 동안만 골라요. 단추나 링크에 마우스를 올렸을 때 색을 바꾸는 데 많이 써요.',
    pro: '마우스가 가리키는 요소와 그 조상이 모두 :hover 에 맞아요. 터치 화면에는 올려 두는 동작이 없어서, 누르면 :hover 가 붙고 다른 곳을 누를 때까지 그대로 남기도 해요. 마우스가 있는 기기에서만 꾸미려면 @media (hover: hover) 안에 적어요.',
    tips: ['굵기나 테두리 두께를 바꾸면 옆 요소가 밀리니, 색이나 그림자처럼 자리를 차지하지 않는 것을 바꿔요.', '키보드로 옮겨 다니는 사람도 알아볼 수 있게 :focus-visible 에도 같은 꾸밈을 줘요.', '마우스를 올려야만 열리는 메뉴는 터치 화면에서 쓰기 어려우니 눌러도 열리게 만들어요.'],
    sel: {
      html: `<p>단추에 마우스를 올려 보세요.</p>
<button>서울</button>
<button>부산</button>
<button>제주</button>`,
      pick: 'button:hover',
      decl: TOUCHED,
    },
    see: ['active', 'focus-visible', 'transition', 'cursor', 'mq-hover', 'js:event-mouseenter', 'pick-siblings-dim', 'mq-any-hover'],
    kw: '마우스올리면 호버 마우스 오버 마우스오버 올리기 롤오버 가리키기',
    mdn: 'Web/CSS/:hover',
  },
  {
    id: 'active', name: ':active', ko: '누르고 있을 때', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: '마우스 단추를 누르고 있는 동안만 골라요. 단추를 누르는 순간 눌린 느낌을 줄 때 써요.',
    pro: '마우스의 주 단추(보통 왼쪽)를 누른 때부터 뗄 때까지 맞아요. 누른 요소를 품은 조상도 함께 맞고, label 을 누르면 그 label 과 이어진 입력 칸도 맞아요. 누르는 시간은 아주 짧아서 색을 살짝 바꾸거나 조금 내려앉히는 정도의 꾸밈에 알맞아요. 휴대폰에서 링크나 단추를 누를 때 저절로 번쩍이는 색은 -webkit-tap-highlight-color: transparent 로 꺼요.',
    tips: ['명시도가 같으면 뒤에 적은 것이 이기니, :active 는 :hover 보다 뒤에 적어요.', '누를 때 크기를 바꾸면 옆 요소가 흔들리니 transform 이나 그림자로 눌린 느낌을 줘요.', '켜고 끄는 상태는 :active 가 아니라 :checked 나 [aria-pressed="true"] 로 골라요.'],
    sel: {
      html: `<p>단추를 꾹 누르고 있어 보세요.</p>
<button>서울</button>
<button>부산</button>
<button>제주</button>`,
      pick: 'button:active',
      decl: TOUCHED,
    },
    see: ['hover', 'focus', 'checked', 'transform', 'html:button', '-webkit-tap-highlight-color', 'make-btn-ripple', 'navigation-source'],
    kw: '액티브 누를 때 클릭 중 눌림 눌린 상태 press mousedown webkit-tap-highlight-color 터치 번쩍임 파란 배경 없애기',
    mdn: 'Web/CSS/:active',
  },
  {
    id: 'focus', name: ':focus', ko: '초점을 받았을 때', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: '입력 칸을 누르거나 Tab 키로 옮겨 와서, 키보드 입력을 받을 차례가 된 요소를 골라요. 이런 상태를 초점(포커스)이라고 해요.',
    pro: '초점은 한 번에 한 요소만 가져요. 입력 칸, 단추, href 가 있는 링크, tabindex 를 준 요소처럼 초점을 받을 수 있는 요소만 골라요. 키보드로 옮겼을 때뿐 아니라 마우스로 눌렀을 때도 맞아요.',
    tips: ['outline: none 으로 초점 테두리를 지우면 키보드를 쓰는 사람이 지금 어디 있는지 알 수 없어요.', '마우스로 누를 때는 테두리를 숨기고 싶다면 :focus 대신 :focus-visible 을 꾸며요.', '맥의 사파리는 단추를 마우스로 눌러도 초점을 주지 않아요.'],
    sel: {
      html: `<p>입력 칸을 눌러 보세요.</p>
<p><input placeholder="떠날 도시"></p>
<p><input placeholder="도착할 도시"></p>`,
      pick: 'input:focus',
      decl: TOUCHED,
    },
    see: ['focus-visible', 'focus-within', 'outline', 'html:attr-tabindex', 'js:focus', 'js:event-focus'],
    kw: '포커스 초점 탭 키 입력 중 선택된 칸 커서',
    mdn: 'Web/CSS/:focus',
  },
  {
    id: 'focus-visible', name: ':focus-visible', ko: '키보드 초점 표시', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: '초점을 받은 요소 가운데 브라우저가 테두리를 보여 줘야 한다고 본 때만 골라요. Tab 키로 옮겨 오면 맞고, 단추를 마우스로 누르면 보통 맞지 않아요.',
    pro: '언제 맞을지는 브라우저가 정해요. 단추는 키보드로 옮겨 왔을 때 맞고, 글자를 적는 입력 칸은 마우스로 눌러도 맞아요. 요즘 브라우저는 기본 초점 테두리를 :focus-visible 로 그려요. 그래서 :focus 에 outline: none 을 적으면 키보드로 옮겼을 때의 테두리까지 지워져요.',
    tips: ['초점 꾸밈은 :focus 대신 :focus-visible 에 주면 마우스로 단추를 누를 때는 나타나지 않아요.', '사파리는 처음 설정에서 Tab 키가 단추와 링크를 건너뛰니 Option 키와 함께 눌러 확인해요.'],
    sel: {
      html: `<p>마우스로 누를 때와 Tab 키로 옮길 때를 견줘 보세요.</p>
<button>서울 날씨</button>
<input placeholder="도시 이름">`,
      pick: ':focus-visible',
      decl: TOUCHED,
    },
    see: ['focus', 'focus-within', 'outline', 'outline-offset', 'html:attr-tabindex', 'idea-focus-ring', 'vs-focus', 'pick-label-focus'],
    kw: '포커스 링 테두리 키보드 탭 이동 접근성 아웃라인 focus ring',
    since: 2022,
    mdn: 'Web/CSS/:focus-visible',
  },
  {
    id: 'focus-within', name: ':focus-within', ko: '안에 초점이 있을 때', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: '자기 자신이나 안에 든 요소가 초점을 받으면 골라요. 입력 칸을 누르면 그 칸을 감싼 상자 전체를 꾸밀 수 있어요.',
    pro: ':focus 인 요소 자신과 그 조상을 모두 골라요. 그래서 div:focus-within 처럼 넓게 적으면 바깥의 div 까지 한꺼번에 골라져요. 초점이 상자 밖으로 나가면 바로 풀려서, 펼친 메뉴를 키보드로 다니는 동안 열어 두는 데도 써요.',
    tips: ['꾸밀 상자에 클래스를 붙여 .search:focus-within 처럼 좁혀 적어요.', '마우스로 누를 때는 빼고 키보드로 옮겼을 때만 꾸미려면 :has(:focus-visible) 을 써요.'],
    sel: {
      html: `<p>칸을 눌러 보세요.</p>
<fieldset>
  <legend>출발</legend> <input placeholder="도시">
</fieldset>
<fieldset>
  <legend>도착</legend> <input placeholder="도시">
</fieldset>`,
      pick: 'fieldset:focus-within',
      decl: TOUCHED,
    },
    see: ['focus', 'focus-visible', 'has', 'html:fieldset', 'html:label', 'js:event-focusin'],
    kw: '포커스 위드인 안쪽 포커스 감싼 상자 강조 폼 묶음 입력 중',
    mdn: 'Web/CSS/:focus-within',
  },
  {
    id: 'link', name: ':link · :visited', ko: '링크의 방문 여부', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: ':link 는 아직 가 보지 않은 링크를, :visited 는 이미 가 본 링크를 골라요. href 가 있는 a 만 링크로 쳐요.',
    pro: 'href 가 있는 a 와 area 는 늘 둘 가운데 하나에 맞아요. 방문 기록이 새 나가지 않게 :visited 에는 color, background-color, border-color, outline-color 처럼 색 속성만 먹고, 투명도는 방문하지 않았을 때의 값을 따라요. JS 의 querySelectorAll 이나 getComputedStyle 은 방문한 링크도 방문하지 않은 것처럼 알려 줘요.',
    tips: ['명시도가 같으면 뒤에 적은 것이 이기니, :link, :visited, :hover, :active 차례로 적어요.', ':visited 의 background-color 는 방문하지 않은 링크에도 바탕색이 있어야 보여요.', '방문했든 안 했든 모든 링크를 고르려면 :any-link 를 써요.'],
    sel: {
      html: `<p><a href="#seoul">서울 날씨</a></p>
<p><a href="#jeju">제주 날씨</a></p>
<p><a>부산 날씨 (준비 중)</a></p>`,
      pick: 'a:link',
      decl: 'color: #b3400a; font-weight: 700',
    },
    see: ['hover', 'active', 'target', 'color', 'html:a', 'html:attr-href', 'any-link'],
    kw: '링크 방문한 링크 방문 안 한 링크 비지티드 any-link 링크 색',
    mdn: 'Web/CSS/:link',
  },
  {
    id: 'target', name: ':target', ko: '주소가 가리키는 요소', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: '주소 끝의 #이름과 id 가 같은 요소를 골라요. 목차의 링크를 눌러 내려간 곳을 눈에 띄게 꾸밀 때 써요.',
    pro: '주소가 jeju.html#weather 이면 id 가 weather 인 요소가 :target 이 돼요. 한 문서에서 하나만 맞고, 링크나 뒤로 가기로 # 뒤가 바뀌면 다시 정해져요. 이 무대는 페이지 안에 따로 떼어 둔 조각이라 주소와 이어지지 않아서, 처음부터 끝까지 칠해지는 것이 없어요.',
    tips: ['위에 붙은 머리말에 가려지면 대상 요소에 scroll-margin-top 을 줘서 조금 아래에 멈추게 해요.', 'history.pushState() 로 주소만 바꾸면 :target 은 바뀌지 않아요.'],
    sel: {
      html: `<section id="seoul">
  <h3>서울</h3>
  <p>흐림, 12도예요.</p>
</section>
<section id="jeju">
  <h3>제주</h3>
  <p>맑음, 18도예요.</p>
</section>`,
      pick: 'section:target',
      decl: TOUCHED,
    },
    see: ['link', 'sel-id', 'scroll-margin', 'scroll-behavior', 'html:attr-id', 'js:location', 'make-list-detail'],
    kw: '타겟 해시 앵커 목차 바로가기 책갈피 주소 조각',
    mdn: 'Web/CSS/:target',
  },
  {
    id: 'first-child', name: ':first-child', ko: '첫째 자식', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: '형제 가운데 맨 앞에 있는 요소를 골라요. p:first-child 는 첫째 자식이면서 p 인 요소예요.',
    pro: ':nth-child(1) 과 같아요. 종류를 따지지 않고 모든 형제 요소를 세므로, h3 가 첫째 자식인 곳에서는 p:first-child 가 아무것도 고르지 못해요. 같은 종류 가운데 첫째를 고르려면 :first-of-type 을 써요.',
    tips: ['첫째를 뺀 나머지만 꾸미려면 li:not(:first-child) 나 li + li 로 적어요.', '태그 사이의 글자는 세지 않아서, 글자 뒤에 처음 나온 요소도 :first-child 예요.'],
    sel: {
      html: `<section>
  <h3>서울</h3>
  <p>흐림이에요.</p>
</section>
<section>
  <p>제주는 맑음이에요.</p>
  <p>모자를 챙겨요.</p>
</section>`,
      pick: 'p:first-child',
    },
    see: ['last-child', 'first-of-type', 'nth-child', 'only-child', 'not', 'sel-next'],
    kw: '첫 번째 처음 맨 앞 첫째 요소 first',
    mdn: 'Web/CSS/:first-child',
  },
  {
    id: 'last-child', name: ':last-child', ko: '마지막 자식', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: '형제 가운데 맨 뒤에 있는 요소를 골라요. 목록의 마지막 줄만 밑줄을 없앨 때처럼, 끝 하나만 다르게 꾸밀 때 써요.',
    pro: ':nth-last-child(1) 과 같아요. 종류를 따지지 않고 모든 형제 가운데 마지막인지 보므로, 뒤에 단추 같은 다른 요소가 하나라도 있으면 p:last-child 는 맞지 않아요. 같은 종류 가운데 마지막을 고르려면 :last-of-type 을 써요.',
    tips: ['JS 로 목록 끝에 요소를 더하면 :last-child 도 새 요소로 옮겨 가요.', '칸마다 아래 여백을 주고 마지막만 지우는 대신, 부모를 flex 나 grid 로 두고 gap 을 줘도 돼요.'],
    sel: {
      html: `<section>
  <p>서울은 흐림이에요.</p>
  <p>제주는 맑음이에요.</p>
</section>
<section>
  <p>부산은 비가 와요.</p>
  <button>더 보기</button>
</section>`,
      pick: 'p:last-child',
    },
    see: ['first-child', 'nth-last-child', 'first-of-type', 'only-child', 'gap', 'pick-last-row', 'pick-last-if-odd'],
    kw: '마지막 끝 맨 뒤 마지막 요소 last',
    mdn: 'Web/CSS/:last-child',
  },
  {
    id: 'only-child', name: ':only-child', ko: '하나뿐인 자식', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: '형제 없이 혼자 있는 요소를 골라요. 목록에 줄이 하나뿐일 때처럼, 혼자일 때만 다르게 꾸밀 때 써요.',
    pro: ':first-child:last-child 와 같은 요소를 고르지만 명시도는 (0, 1, 0)으로 더 낮아요. 종류를 따지지 않고 모든 형제 요소를 세요. 같은 종류가 하나뿐인지 보려면 :only-of-type 을 써요.',
    tips: ['사이에 글자만 있고 다른 요소가 없으면 혼자인 것으로 쳐요.', '카드가 하나뿐일 때 너비를 꽉 채우는 것처럼, 개수에 따라 배치를 바꿀 때 써요.'],
    sel: {
      html: `<ul>
  <li>서울</li>
</ul>
<ul>
  <li>부산</li>
  <li>제주</li>
</ul>`,
      pick: 'li:only-child',
    },
    see: ['first-child', 'last-child', 'empty', 'has', 'first-of-type'],
    kw: '하나만 혼자 유일 단독 외톨이 only',
    mdn: 'Web/CSS/:only-child',
  },
  {
    id: 'nth-child', name: ':nth-child()', ko: '몇 번째 자식', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: '형제 가운데 몇 번째인지로 골라요. 숫자, 짝수(even), 홀수(odd), 3n 같은 식을 적을 수 있어요.',
    pro: 'An+B 에서 n 은 0부터 커지는 수예요. 종류와 상관없이 모든 형제를 세므로 p:nth-child(2) 는 둘째 자식이면서 p 인 요소예요. of 뒤에 선택자를 적으면 그 선택자에 맞는 형제만 세요.',
    tips: ['첫째는 1이에요. 0부터 세지 않아요.', '같은 종류끼리만 세려면 :nth-of-type() 을 써요.', '-n+3 은 앞에서 셋까지예요.'],
    sel: {
      html: `<ul>
  <li>서울</li>
  <li>부산</li>
  <li>제주</li>
  <li>강릉</li>
  <li>전주</li>
</ul>`,
      pick: 'li:nth-child(odd)',
    },
    see: ['first-child', 'last-child', 'nth-of-type', 'nth-last-child', 'not', 'fn-sibling-index', 'pick-odd', 'make-twinkle'],
    kw: '짝수 홀수 번째 줄무늬 표 얼룩말 n번째',
    mdn: 'Web/CSS/:nth-child',
  },
  {
    id: 'nth-last-child', name: ':nth-last-child()', ko: '뒤에서 몇 번째', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '형제 가운데 뒤에서부터 세어 몇 번째인지로 골라요. 마지막 둘처럼 끝에서부터 고를 때 써요.',
    pro: ':nth-child() 와 같은 An+B 식을 쓰되, 마지막 형제를 1로 세요. -n+2 는 뒤에서 둘까지예요. li:first-child:nth-last-child(3) 은 형제가 꼭 셋일 때의 첫째라서, 개수에 따라 꾸밈을 바꾸는 데 쓰여요.',
    tips: [':nth-last-child(1) 은 :last-child 와 같아요.', '같은 종류끼리 뒤에서 세려면 :nth-last-of-type() 을 써요.'],
    sel: {
      html: `<ul>
  <li>서울</li>
  <li>부산</li>
  <li>제주</li>
  <li>강릉</li>
  <li>전주</li>
</ul>`,
      pick: 'li:nth-last-child(-n+2)',
    },
    see: ['nth-child', 'last-child', 'nth-of-type', 'has', 'sel-sibling', 'pick-before-last'],
    kw: '뒤에서 끝에서 마지막 몇 개 거꾸로 개수에 따라',
    mdn: 'Web/CSS/:nth-last-child',
  },
  {
    id: 'first-of-type', name: ':first-of-type · :last-of-type', ko: '같은 태그의 처음과 끝', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: '같은 태그끼리만 세어서 처음과 마지막을 골라요. p:first-of-type 은 앞에 제목이 있어도 첫 번째 p 를 골라요.',
    pro: '형제 가운데 태그 이름이 같은 것만 세요. 클래스는 따지지 않아서 .note:first-of-type 은 첫 번째 .note 가 아니라, 같은 태그 가운데 첫째이면서 class 가 note 인 요소예요. 태그 이름 없이 :first-of-type 만 적으면 태그마다 하나씩 골라요.',
    tips: ['클래스가 같은 것 가운데 첫째를 고르려면 :nth-child(1 of .note) 를 써요.', ':first-of-type 은 :nth-of-type(1) 과, :last-of-type 은 :nth-last-of-type(1) 과 같아요.'],
    sel: {
      html: `<section>
  <h3>서울</h3>
  <p>흐림이에요.</p>
</section>
<section>
  <p>제주는 맑음이에요.</p>
  <p>모자를 챙겨요.</p>
</section>`,
      pick: 'p:first-of-type',
    },
    see: ['first-child', 'last-child', 'nth-of-type', 'nth-child', 'sel-type'],
    kw: '첫 번째 마지막 같은 종류 타입 처음 끝 of-type',
    mdn: 'Web/CSS/:first-of-type',
  },
  {
    id: 'nth-of-type', name: ':nth-of-type()', ko: '같은 태그 중 몇 번째', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: '같은 태그끼리만 세어서 몇 번째인지로 골라요. 사이에 다른 태그가 끼어 있으면 세지 않고 건너뛰어요.',
    pro: ':nth-child() 와 같은 An+B 식과 odd, even 을 써요. 다른 점은 태그 이름이 같은 형제만 센다는 것이에요. 클래스나 속성은 세는 데 쓰지 않으니, 클래스가 같은 것끼리 세려면 :nth-child(2 of .note) 를 써요.',
    tips: ['글과 사진이 섞인 곳에서 사진만 번갈아 꾸밀 때 img:nth-of-type(odd) 처럼 써요.', '뒤에서부터 세려면 :nth-last-of-type() 을 써요.'],
    sel: {
      html: `<h3>여행 준비물</h3>
<p>우산</p>
<span>충전기</span>
<p>물병</p>
<p>지도</p>`,
      pick: 'p:nth-of-type(2)',
    },
    see: ['nth-child', 'first-of-type', 'nth-last-child', 'sel-type', 'vs-nth-child-of-type'],
    kw: '같은 종류 몇 번째 타입 짝수 홀수 of-type',
    mdn: 'Web/CSS/:nth-of-type',
  },
  {
    id: 'not', name: ':not()', ko: '빼고 고르기', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: '괄호 안의 선택자에 맞지 않는 요소를 골라요. li:not(.done) 은 class 가 done 이 아닌 li 예요.',
    pro: '괄호 안에 쉼표로 여러 선택자를 적으면 그 가운데 어느 것에도 맞지 않는 요소를 골라요. 명시도는 :not 자체가 아니라 괄호 안에서 가장 센 선택자를 따라서 :not(#a) 는 (1, 0, 0)이에요. 가상 요소는 괄호에 넣을 수 없어요.',
    tips: ['태그 없이 :not(.done) 만 적으면 html 과 body 까지 모든 요소를 고르니 li:not(.done) 처럼 좁혀요.', ':not(:first-child) 처럼 다른 가상 클래스와 함께 써서 첫째를 뺀 나머지를 골라요.', '명시도를 올리지 않으려면 :where(:not(.done)) 처럼 :where() 로 감싸요.'],
    sel: {
      html: `<ul>
  <li>우산</li>
  <li class="done">충전기</li>
  <li>물병</li>
  <li class="done">지도</li>
  <li>모자</li>
</ul>`,
      pick: 'li:not(.done)',
    },
    see: ['is', 'where', 'has', 'first-child', 'idea-specificity', 'pick-no-class', 'pick-not-several'],
    kw: '아닌 제외 빼기 부정 나머지',
    mdn: 'Web/CSS/:not',
  },
  {
    id: 'is', name: ':is()', ko: '여러 선택자 묶기', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: '괄호 안의 선택자 가운데 하나라도 맞으면 골라요. section h3, article h3 처럼 길어지는 것을 :is(section, article) h3 로 줄여 써요.',
    pro: '명시도는 괄호 안에서 가장 센 선택자를 따라요. 그래서 :is(.trip, #today) h3 는 .trip 안의 h3 를 고를 때도 (1, 0, 1)이에요. 괄호 안에 틀리거나 브라우저가 모르는 선택자가 섞여도 그것만 빼고 나머지로 골라요. 가상 요소는 넣을 수 없어요.',
    tips: ['명시도가 너무 높아지면 같은 일을 하면서 명시도가 0인 :where() 를 써요.', '쉼표 목록은 하나만 틀려도 규칙 전체가 버려지지만, :is() 로 감싸면 틀린 것만 빠져요.', 'CSS 중첩의 & 도 :is() 처럼 동작해요.'],
    sel: {
      html: `<section class="trip"><h3>서울</h3></section>
<section id="today"><h3>제주</h3></section>
<section><h3>강릉</h3></section>`,
      pick: ':is(.trip, #today) h3',
    },
    see: ['where', 'not', 'has', 'sel-list', 'nesting', 'idea-specificity', 'vs-is-where', 'pick-locked-field'],
    kw: '묶기 그룹 여러 개 중 하나 줄여 쓰기 matches any',
    since: 2021,
    mdn: 'Web/CSS/:is',
  },
  {
    id: 'where', name: ':where()', ko: '명시도 없이 묶기', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: ':is() 처럼 괄호 안의 선택자 가운데 하나라도 맞으면 골라요. 다른 점은 우선순위를 따질 때 세지 않아서, 다른 규칙이 쉽게 덮어쓸 수 있다는 것이에요.',
    pro: '괄호 안에 무엇을 넣든 :where() 의 명시도는 (0, 0, 0)이에요. 바깥에 붙인 선택자만 세므로 :where(.trip, #today) h3 는 (0, 0, 1)이에요. 덮어쓰기 쉬워야 하는 초기화 CSS 나 라이브러리의 바탕 꾸밈에 알맞아요. :is() 처럼 틀린 선택자가 섞여도 나머지로 골라요.',
    tips: ['클래스 하나로도 덮어써지니, 꼭 지켜야 하는 꾸밈은 :where() 로 감싸지 않아요.', '초기화 CSS 를 :where() 로 감싸 두면 뒤에 적는 꾸밈이 쉽게 이겨요.'],
    sel: {
      html: `<section class="trip"><h3>서울</h3></section>
<section id="today"><h3>제주</h3></section>
<section><h3>강릉</h3></section>`,
      pick: ':where(.trip, #today) h3',
    },
    see: ['is', 'not', 'idea-specificity', 'idea-reset', 'at-layer', 'idea-cascade'],
    kw: '명시도 0 낮추기 초기화 리셋 덮어쓰기 쉽게',
    since: 2021,
    mdn: 'Web/CSS/:where',
  },
  {
    id: 'has', name: ':has()', ko: '안에 든 것으로 고르기', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: '괄호 안의 것을 품고 있는 요소를 골라요. 켜진 체크 상자가 든 label 처럼, 안에 든 것을 보고 부모를 꾸밀 수 있어요.',
    pro: '괄호 안의 선택자는 고를 요소를 기준으로 읽어요. :has(> img) 는 바로 아래 자식, :has(+ p) 는 바로 뒤 형제가 있는지 봐요. 그래서 부모나 앞의 형제를 고를 수 있어요. 명시도는 괄호 안에서 가장 센 것을 따르고, :has() 안에 :has() 를 넣을 수는 없어요.',
    tips: ['form:has(:user-invalid) 처럼 쓰면 틀린 칸이 있는 폼 전체를 꾸밀 수 있어요.', 'body:has(.open) 처럼 넓은 곳에 걸면 화면이 바뀔 때마다 다시 따지느라 느려질 수 있어요.'],
    sel: {
      html: `<p>상자를 켜고 꺼 보세요.</p>
<p><label><input type="checkbox" checked> 우산</label></p>
<p><label><input type="checkbox"> 충전기</label></p>
<p><label><input type="checkbox"> 물병</label></p>`,
      pick: 'label:has(:checked)',
      decl: TOUCHED,
    },
    see: ['not', 'is', 'checked', 'focus-within', 'sel-next', 'sel-child', 'idea-has-patterns', 'pick-previous'],
    kw: '부모 선택자 부모 고르기 포함 가진 관계',
    since: 2023,
    mdn: 'Web/CSS/:has',
  },
  {
    id: 'empty', name: ':empty', ko: '빈 요소', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: '안에 아무것도 없는 요소를 골라요. 내용이 빠진 칸이나 알림 상자를 숨기거나 따로 꾸밀 때 써요.',
    pro: '자식 요소도 글자도 없어야 맞아요. 띄어쓰기나 줄바꿈 하나도 글자로 쳐서 <li> </li> 는 비지 않은 것이 돼요. 주석은 세지 않아서 <li><!-- --></li> 는 :empty 예요. ::before 로 덧붙인 글자는 HTML 이 아니라서 따지지 않아요.',
    tips: ['여는 태그와 닫는 태그 사이에서 줄을 바꿔 적으면 :empty 가 맞지 않아요.', 'img 나 input 처럼 내용을 품지 않는 요소도 :empty 에 맞아요.', '빈 알림 상자를 숨기려면 .alert:empty { display: none } 처럼 써요.'],
    sel: {
      html: `<ul>
  <li>서울</li>
  <li></li>
  <li> </li>
  <li><!-- 준비 중 --></li>
  <li>제주</li>
</ul>`,
      pick: 'li:empty',
    },
    see: ['before', 'only-child', 'has', 'not', 'display', 'pick-empty-cell'],
    kw: '빈 칸 비어 있는 내용 없음 공백 빈 요소 숨기기',
    mdn: 'Web/CSS/:empty',
  },
  {
    id: 'root', name: ':root', ko: '문서의 맨 바깥 요소', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: '문서의 맨 바깥 요소를 골라요. HTML 문서에서는 html 요소예요. 사이트 전체에 쓸 색이나 크기를 한곳에 모아 둘 때 써요.',
    pro: 'HTML 문서에서는 html 요소를 고르지만 명시도가 (0, 1, 0)이라 html 보다 세요. --main: #3451c6 같은 사용자 정의 속성을 여기에 모아 두면 모든 요소가 물려받아요. 그림자 DOM 안의 스타일에서는 아무것도 고르지 못해서 :host 를 대신 써요. 이 무대도 그림자 DOM 안이라 칠해지는 것이 없어요.',
    tips: ['사용자 정의 속성은 :root 에 모아 두고 var(--main) 처럼 꺼내 써요.', '어두운 화면에서 쓸 색은 @media (prefers-color-scheme: dark) 안의 :root 에서 바꿔요.'],
    sel: {
      html: `<p>서울은 흐림이에요.</p>
<p>제주는 맑음이에요.</p>`,
      pick: ':root',
      decl: 'background: #ffd65a',
    },
    see: ['fn-var', 'idea-custom-property', 'mq-prefers-color-scheme', 'sel-type', 'html:html'],
    kw: '루트 최상위 html 요소 문서 전체 변수 모아 두기 전역',
    mdn: 'Web/CSS/:root',
  },
  {
    id: 'checked', name: ':checked', ko: '체크된 상태', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: '체크 상자나 라디오 단추가 켜져 있을 때 골라요. 사용자가 누를 때마다 바로 다시 정해져요.',
    pro: 'checkbox 와 radio 인 input 이 켜져 있거나, select 안에서 골라 둔 option 일 때 맞아요. checked 속성이 아니라 지금 상태를 보므로, 사용자가 끄면 속성이 남아 있어도 맞지 않아요. 상자 자체는 꾸밀 수 있는 것이 적어서 :checked + label 이나 :has(:checked) 로 옆이나 부모를 꾸미는 일이 많아요.',
    tips: ['켜진 상자의 색만 바꾸려면 accent-color 가 가장 간단해요.', 'input:checked + label 은 label 이 input 바로 뒤에 있을 때만 맞고, :has() 를 쓰면 차례에 매이지 않아요.', 'JS 에서는 checked 속성 대신 input.checked 값으로 지금 상태를 읽어요.'],
    sel: {
      html: `<p>상자를 켜고 꺼 보세요.</p>
<label><input type="checkbox" checked> 우산</label>
<label><input type="checkbox"> 충전기</label>
<label><input type="radio" name="city" checked> 서울</label>
<label><input type="radio" name="city"> 제주</label>`,
      pick: 'input:checked',
      decl: 'outline: 3px solid #b3400a; outline-offset: 2px',
    },
    see: ['has', 'indeterminate', 'disabled', 'sel-sibling', 'accent-color', 'html:input-checkbox', 'idea-toggle-switch', 'pick-checked-label'],
    kw: '체크 체크박스 라디오 선택됨 켜짐 토글 체크 표시',
    mdn: 'Web/CSS/:checked',
  },
  {
    id: 'disabled', name: ':disabled', ko: '쓸 수 없는 폼 요소', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: 'disabled 를 붙여 쓸 수 없게 만든 단추와 입력 칸을 골라요. 지금은 누를 수 없다고 흐리게 보여 줄 때 써요.',
    pro: 'button, input, select, textarea, option, optgroup, fieldset 처럼 끌 수 있는 요소에만 맞아요. fieldset 에 disabled 를 주면 안의 폼 요소도 모두 :disabled 가 되는데, 첫째 legend 안에 든 것은 빼요.',
    tips: ['끈 단추는 눌리지도 않고 초점도 받지 못하니, 왜 못 쓰는지 옆에 글로 알려 줘요.', '[disabled] 는 속성만 보고 :disabled 는 지금 상태를 봐서, fieldset 때문에 꺼진 칸은 :disabled 로만 골라져요.', 'div 처럼 끌 수 없는 요소는 :enabled 에도 :disabled 에도 맞지 않아요.'],
    sel: {
      html: `<button>예약하기</button>
<button disabled>예약 마감</button>
<p><label>출발 <input value="서울"></label></p>
<p><label>도착 <input value="제주" disabled></label></p>`,
      pick: ':disabled',
    },
    see: ['read-only', 'required', 'sel-attr', 'cursor', 'html:attr-disabled', 'html:fieldset', 'enabled'],
    kw: '비활성 사용 불가 꺼짐 회색 단추 끄기',
    mdn: 'Web/CSS/:disabled',
  },
  {
    id: 'required', name: ':required · :optional', ko: '꼭 채울 칸', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: ':required 는 required 를 붙여 꼭 채워야 하는 입력 칸을, :optional 은 비워도 되는 칸을 골라요.',
    pro: 'input, select, textarea 에 맞고, p 나 div 처럼 폼 요소가 아닌 것은 둘 다 맞지 않아요. required 가 붙었는지만 보고 값을 채웠는지는 따지지 않아요. 채웠는지는 :valid 와 :invalid 로 골라요.',
    tips: ['required 를 붙이면 화면 낭독기가 꼭 채울 칸이라고 읽어 주니, 눈으로 보이는 표시도 함께 둬요.', '체크 상자에 required 를 주면 켜야만 폼을 보낼 수 있어요.'],
    sel: {
      html: `<p><label>도시 <input required></label></p>
<p><label>날짜 <input type="date" required></label></p>
<p><label>메모 <input></label></p>`,
      pick: 'input:required',
    },
    see: ['valid', 'user-invalid', 'disabled', 'placeholder-shown', 'html:attr-required'],
    kw: '필수 입력 꼭 채우기 필수 항목 선택 사항 별표',
    mdn: 'Web/CSS/:required',
  },
  {
    id: 'valid', name: ':valid · :invalid', ko: '맞는 값과 틀린 값', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: '입력 칸의 값이 정해 둔 규칙에 맞으면 :valid, 틀리면 :invalid 로 골라요. 사용자가 적을 때마다 바로 다시 정해져요.',
    pro: 'required, type="email", min, max, pattern 같은 규칙을 지금 값으로 따져요. 규칙이 없는 칸은 :valid 이고, disabled 나 readonly 인 칸은 검사하지 않아서 둘 다 맞지 않아요. 페이지를 열자마자 정해지므로 빈 필수 칸은 아무것도 적기 전부터 :invalid 예요. form 과 fieldset 도 안의 칸에 따라 맞아요.',
    tips: ['틀린 칸을 붉게 칠할 때는 :invalid 대신 :user-invalid 를 쓰면 처음부터 붉어지지 않아요.', 'type="email" 칸은 비어 있으면 :valid 라서, 꼭 채워야 하면 required 도 적어요.', 'JS 의 setCustomValidity() 로 오류 문구를 넣으면 그 칸도 :invalid 가 돼요.'],
    sel: {
      html: `<p><label>도시 <input required></label></p>
<p><label>기온 <input type="number" max="45" value="18"></label></p>
<p><label>메일 <input type="email" value="jeju"></label></p>`,
      pick: 'input:invalid',
      decl: TOUCHED,
    },
    see: ['user-invalid', 'required', 'placeholder-shown', 'has', 'html:attr-pattern', 'html:attr-min-max', 'in-range'],
    kw: '유효성 검사 유효 무효 틀린 값 오류 표시 validation',
    mdn: 'Web/CSS/:valid',
  },
  {
    id: 'user-invalid', name: ':user-invalid', ko: '건드린 뒤의 틀린 값', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '사용자가 칸에 무언가를 적고 다른 곳으로 옮겨 간 뒤에, 값이 틀렸을 때만 골라요. 처음 연 화면은 칠해지지 않아요.',
    pro: ':invalid 와 같은 규칙으로 따지지만, 사용자가 값을 고치고 칸을 떠나거나 폼을 보내려 한 뒤에야 맞아요. 그래서 처음부터 오류 꾸밈이 보이지 않게 하려고 JS 로 붙이던 클래스를 대신할 수 있어요. 맞는 값일 때 고르는 짝인 :user-valid 도 있어요.',
    tips: ['칸을 눌렀다가 아무것도 적지 않고 떠나기만 하면 칠해지지 않아요.', '오류 문구도 함께 보이려면 input:user-invalid + .error 처럼 바로 뒤 요소를 이어 꾸며요.'],
    sel: {
      html: `<p>메일 칸에 jeju 처럼 적고 다른 곳을 눌러 보세요.</p>
<p><label>메일 <input type="email" required></label></p>
<p><label>도시 <input required></label></p>`,
      pick: 'input:user-invalid',
      decl: TOUCHED,
    },
    see: ['valid', 'required', 'has', 'focus', 'html:input-email', 'user-valid', 'pick-error-text'],
    kw: '사용자 입력 뒤 유효성 오류 늦게 보이기 user-valid 검사',
    since: 2023,
    mdn: 'Web/CSS/:user-invalid',
  },
  {
    id: 'placeholder-shown', name: ':placeholder-shown', ko: '안내 글이 보일 때', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '입력 칸에 placeholder 안내 글이 보이는 동안 골라요. 사용자가 무언가를 적으면 더는 맞지 않아요.',
    pro: 'placeholder 속성이 있는 input 과 textarea 가 비어 있어서 안내 글이 보일 때 맞아요. 값이 들어 있으면 맞지 않으니 :not(:placeholder-shown) 은 무언가 적은 칸을 고르는 데 쓰여요. 안내 글의 글자색은 이 가상 클래스가 아니라 ::placeholder 로 꾸며요.',
    tips: ['placeholder 는 적기 시작하면 사라지니 label 을 대신할 수 없어요.', '칸 위로 떠오르는 label 은 input:not(:placeholder-shown) + label 처럼 적어서 만들어요.'],
    sel: {
      html: `<p>칸에 글자를 적어 보세요.</p>
<p><input placeholder="떠날 도시"></p>
<p><input placeholder="도착할 도시" value="제주"></p>`,
      pick: 'input:placeholder-shown',
      decl: TOUCHED,
    },
    see: ['placeholder', 'focus', 'not', 'valid', 'html:attr-placeholder'],
    kw: '플레이스홀더 안내 글 빈 칸 비어 있을 때 떠 있는 라벨 floating label',
    mdn: 'Web/CSS/:placeholder-shown',
  },
  {
    id: 'read-only', name: ':read-only · :read-write', ko: '고칠 수 없는 요소', cat: 'pseudo', lv: 3, since: 2020, kind: 'sel',
    easy: ':read-only 는 사용자가 고칠 수 없는 요소를, :read-write 는 고칠 수 있는 입력 칸을 골라요. readonly 를 붙인 칸은 읽기만 돼요.',
    pro: ':read-write 는 readonly 도 disabled 도 없는 글자 입력 칸과 textarea, contenteditable 요소에 맞아요. 나머지 모든 요소는 :read-only 라서 p 나 div 도 골라져요. 그래서 input:read-only 처럼 태그를 붙여 좁혀 써요.',
    tips: ['readonly 칸의 값은 폼과 함께 보내지지만 disabled 칸의 값은 보내지지 않아요.', '체크 상자와 라디오 단추에는 readonly 가 듣지 않아서, 못 바꾸게 하려면 disabled 를 써요.'],
    sel: {
      html: `<p><label>출발 <input value="서울" readonly></label></p>
<p><label>도착 <input value="제주"></label></p>
<p><label>메모 <textarea>우산 챙기기</textarea></label></p>`,
      pick: 'input:read-only',
    },
    see: ['disabled', 'focus', 'user-select', 'html:attr-readonly', 'html:attr-contenteditable'],
    kw: '읽기 전용 고칠 수 없음 수정 불가 편집 가능 readonly',
    mdn: 'Web/CSS/:read-only',
  },
  {
    id: 'indeterminate', name: ':indeterminate', ko: '정해지지 않은 상태', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '켜졌는지 꺼졌는지 아직 정해지지 않은 폼 요소를 골라요. 하나도 고르지 않은 라디오 묶음이나 값이 없는 진행 막대가 그래요.',
    pro: '세 가지에 맞아요. JS 로 indeterminate 를 true 로 둔 체크 상자, 같은 name 묶음에서 하나도 켜지지 않은 라디오 단추, value 가 없는 progress 예요. 체크 상자의 이 상태는 HTML 속성으로는 만들 수 없고, 사용자가 누르면 풀려요.',
    tips: ['목록의 일부만 골랐을 때 모두 고르기 상자를 반쯤 켠 모양으로 보여 줄 때 써요.', '값이 없는 progress 는 얼마나 걸릴지 모르는 일을 기다릴 때 써요.'],
    sel: {
      html: `<p>도시를 하나 골라 보세요.</p>
<label><input type="radio" name="city"> 서울</label>
<label><input type="radio" name="city"> 제주</label>
<p><progress></progress> 날씨 받는 중</p>
<p><progress value="70" max="100"></progress> 70%</p>`,
      pick: ':indeterminate',
      decl: 'outline: 3px solid #b3400a; outline-offset: 2px',
    },
    see: ['checked', 'disabled', 'html:input-checkbox', 'html:input-radio', 'html:progress', 'default'],
    kw: '중간 상태 미정 반쯤체크 일부 선택 모두 선택 진행 중',
    mdn: 'Web/CSS/:indeterminate',
  },
  {
    id: 'lang', name: ':lang()', ko: '언어로 고르기', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: 'lang 속성으로 정한 언어로 골라요. :lang(en) 은 영어로 적힌 요소예요. 언어마다 따옴표나 글꼴을 다르게 줄 때 써요.',
    pro: '요소 자신에게 lang 이 없어도 조상에게서 물려받은 언어로 따져요. en 은 en-US, en-GB 처럼 뒤에 지역이 붙은 언어도 골라요. 반면 [lang|="en"] 은 lang 속성이 직접 붙은 요소만 골라요.',
    tips: ['html 에 lang="ko" 를 적어 두어야 :lang(ko) 와 화면 낭독기의 발음이 맞게 동작해요.', '언어마다 quotes 를 다르게 주면 q 요소의 따옴표 모양도 바뀌어요.'],
    sel: {
      html: `<p>오늘의 날씨</p>
<p lang="en">Today's weather</p>
<p lang="en-US">Sunny, <b>18</b> degrees</p>
<p lang="ko">맑음, 18도</p>`,
      pick: ':lang(en)',
    },
    see: ['sel-attr-value', 'quotes', 'font-family', 'html:attr-lang', 'dir'],
    kw: '언어 영어 한국어 다국어 language',
    mdn: 'Web/CSS/:lang',
  },
  {
    id: 'modal', name: ':modal', ko: '바깥을 막은 대화 상자', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: 'showModal() 로 연 대화 상자처럼, 닫기 전에는 바깥을 누를 수 없게 막아 둔 요소를 골라요.',
    pro: 'dialog 를 showModal() 로 열면 맞고, open 속성이나 show() 로 열면 맞지 않아요. 열린 동안에는 바깥 문서를 누르거나 Tab 키로 옮겨 갈 수 없어요. 무대의 dialog 는 open 속성으로 열어 두어서 칠해지지 않아요. 선택자를 dialog[open] 으로 바꾸면 견줘 볼 수 있어요.',
    tips: ['뒤 화면을 덮는 막은 :modal 이 아니라 ::backdrop 으로 꾸며요.', 'showModal() 로 연 dialog 는 맨 위 층에 올라가서 z-index 없이도 모든 것 위에 보여요.'],
    sel: {
      html: `<p>open 속성으로 연 대화 상자예요.</p>
<dialog open>내일은 비가 와요. 우산을 챙겨요.</dialog>`,
      pick: 'dialog:modal',
      decl: TOUCHED,
    },
    see: ['backdrop', 'popover-open', 'fullscreen', 'html:dialog', 'js:dialog-show-modal', 'open', 'pick-dialog-open'],
    kw: '모달 대화 상자 다이얼로그 팝업 창 레이어',
    since: 2022,
    mdn: 'Web/CSS/:modal',
  },
  {
    id: 'popover-open', name: ':popover-open', ko: '열린 팝오버', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: 'popover 속성을 단 요소가 열려 있는 동안 골라요. 단추를 누르면 떠오르는 작은 안내 상자를 꾸밀 때 써요.',
    pro: 'popover 요소는 닫혀 있을 때 보이지 않다가, 열리면 맨 위 층에 올라가면서 :popover-open 에 맞아요. popovertarget 을 단 단추나 JS 의 showPopover() 로 열어요. 무대도 처음에는 닫혀 있어서 칠해지는 것이 없고, 단추를 누르면 열리면서 칠해져요.',
    tips: ['popover 를 값 없이 쓰면 auto 라서 바깥을 누르거나 Esc 키를 누르면 저절로 닫혀요.', '서서히 나타나게 하려면 @starting-style 을 써요. 서서히 사라지게도 하려면 transition-behavior: allow-discrete 를 더하는데, 팝오버는 아직 크롬과 엣지에서만 돼요.'],
    sel: {
      html: `<p>단추를 눌러 열고, 바깥을 눌러 닫아 보세요.</p>
<button popovertarget="tip">날씨 보기</button>
<div popover id="tip">내일은 비가 와요. 우산을 챙겨요.</div>`,
      pick: ':popover-open',
      decl: 'background: #ffd65a; border: 2px solid #b3400a',
    },
    see: ['modal', 'backdrop', 'at-starting-style', 'transition-behavior', 'html:attr-popover', 'open'],
    kw: '팝오버 말풍선 툴팁 떠 있는 상자 열림 메뉴',
    since: 2024,
    mdn: 'Web/CSS/:popover-open',
  },
  {
    id: 'fullscreen', name: ':fullscreen', ko: '전체 화면인 요소', cat: 'pseudo', lv: 3, since: 2023, kind: 'sel',
    easy: '화면 전체를 채워 보여 주는 중인 요소를 골라요. 영상이나 지도를 크게 볼 때 모양을 바꾸는 데 써요.',
    pro: 'JS 의 requestFullscreen() 으로 전체 화면이 된 요소에 맞아요. 사용자가 브라우저 메뉴나 F11 키로 창 전체를 키운 것과는 상관없어요. 무대에는 전체 화면인 요소가 없어서 처음부터 칠해지는 것이 없어요.',
    tips: ['전체 화면 뒤의 검은 바탕은 ::backdrop 으로 바꿔요.', '전체 화면이 된 요소는 브라우저가 너비와 높이를 화면에 꽉 차게 맞춰요.', '아이폰의 사파리에는 전체 화면 기능이 없어서(아이패드는 돼요), 아이폰에서는 이 꾸밈이 쓰이지 않아요.'],
    sel: {
      html: `<div class="map">제주 지도</div>
<p>지도는 전체 화면일 때만 칠해져요.</p>`,
      pick: '.map:fullscreen',
      decl: TOUCHED,
    },
    see: ['backdrop', 'modal', 'js:fullscreen', 'html:video'],
    kw: '전체 화면 풀스크린 최대화 화면 가득 전체화면',
    mdn: 'Web/CSS/:fullscreen',
  },
  {
    id: 'before', name: '::before · ::after', ko: '앞뒤에 덧붙이기', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: 'HTML 을 고치지 않고 요소의 내용 앞이나 뒤에 꾸밈을 덧붙여요. content 에 넣을 글자를 적어야 나타나요.',
    pro: '요소의 첫 자식과 마지막 자식 자리에 생기는 가상 요소예요. 기본은 인라인이고 content 가 없으면 만들어지지 않아요. img 같은 대체 요소와 글자를 적는 input 에는 생기지 않지만, appearance: none 을 준 체크 상자와 라디오 단추에는 생겨요.',
    tips: ["content: '' 처럼 비워 두더라도 content 는 꼭 적어요.", '여기 넣은 글자는 복사되지 않고, 화면 낭독기마다 읽는 방식이 달라요. 꼭 필요한 내용은 HTML 에 적어요.'],
    sel: {
      html: `<p class="pick">제주</p>
<p>부산</p>
<p class="pick">강릉</p>`,
      pick: '.pick::before',
      decl: "content: '추천 '; color: #b3400a; font-weight: 700",
    },
    see: ['content', 'marker', 'first-letter', 'fn-attr', 'fn-counter', 'make-line-title', 'vs-before-element', 'make-org-chart'],
    kw: '가상 요소 꾸밈 아이콘 붙이기 pseudo element after',
    mdn: 'Web/CSS/::before',
  },
  {
    id: 'placeholder', name: '::placeholder', ko: '안내 글 꾸미기', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: '입력 칸이 비어 있을 때 보이는 안내 글을 꾸며요. 안내 글의 색이나 굵기를 바꿀 때 써요.',
    pro: 'placeholder 속성이 있는 input 과 textarea 의 안내 글에만 생기는 가상 요소예요. 글꼴, color, background 처럼 ::first-line 에 쓸 수 있는 속성만 먹어요. 칸 자체를 고르는 :placeholder-shown 과 달리 안내 글자만 꾸며요.',
    tips: ['안내 글은 흐릿해서 잘 안 읽히기 쉬우니 바탕과 밝기 차이를 넉넉히 둬요.', '파이어폭스는 글자색을 반쯤 비치게 해서 안내 글을 그려요. 브라우저마다 같게 보이려면 color 를 직접 적어요.', '안내 글은 적기 시작하면 사라지니 칸의 이름은 label 에 적어요.'],
    sel: {
      html: `<p><input placeholder="떠날 도시"></p>
<p><input placeholder="도착할 도시" value="제주"></p>
<p><textarea placeholder="여행 메모"></textarea></p>`,
      pick: 'input::placeholder',
      decl: 'color: #b3400a',
    },
    see: ['placeholder-shown', 'caret-color', 'first-line', 'color', 'html:attr-placeholder'],
    kw: '플레이스홀더 안내 문구 힌트 글자색 흐린 글씨 webkit-input-placeholder',
    mdn: 'Web/CSS/::placeholder',
  },
  {
    id: 'selection', name: '::selection', ko: '끌어서 고른 글자', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: '사용자가 마우스로 끌어서 고른 글자 부분을 꾸며요. 고른 곳의 바탕색과 글자색을 바꿀 때 써요.',
    pro: 'color, background-color, text-decoration, text-shadow 처럼 정해진 속성만 먹어요. 크기나 굵기처럼 글자 자리를 바꾸는 속성은 쓸 수 없어요. 요소마다 따로 줄 수 있어서, 고른 범위가 여러 요소에 걸치면 요소마다 제 꾸밈으로 칠해요.',
    tips: ['바탕만 바꾸면 글자가 잘 안 보일 수 있으니 color 도 함께 정해요.', '바탕은 background-color 로 정하고, 그림이나 그라디언트는 먹지 않아요.', '아이폰과 아이패드의 사파리는 ::selection 을 지원하지 않아서, 고른 글자가 기기의 기본 색으로 칠해져요.'],
    sel: {
      html: `<p>글자를 끌어서 골라 보세요.</p>
<p class="memo">내일은 비가 와요. 우산을 챙겨요.</p>
<p>제주는 맑음이에요.</p>`,
      pick: '.memo::selection',
      decl: 'background-color: #ffd65a; color: #16205e',
    },
    see: ['placeholder', 'user-select', 'color', 'background-color', 'first-line', 'highlight', 'search-text'],
    kw: '드래그 선택 영역 블록 지정 하이라이트 고른 글자 색',
    mdn: 'Web/CSS/::selection',
  },
  {
    id: 'first-line', name: '::first-line', ko: '첫 줄 꾸미기', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '문단의 첫 줄만 꾸며요. 창 너비가 바뀌어 줄이 다시 나뉘면 꾸밈이 붙는 글자도 따라 바뀌어요.',
    pro: '블록 상자의 첫 줄 글자에만 생기는 가상 요소예요. 글꼴, color, background, letter-spacing, text-decoration 처럼 글자에 쓰는 속성만 먹고 margin, padding 은 듣지 않아요. span 같은 인라인 요소에는 생기지 않아요.',
    tips: ['옛 문법대로 :first-line 처럼 콜론 하나로 적어도 동작해요.', '줄이 어디서 나뉠지는 화면 너비와 글꼴에 따라 달라서, 첫 줄에만 중요한 내용을 담지 않아요.'],
    sel: {
      html: `<p class="memo">
  제주는 오늘 맑고 바람이 조금 불어요.
  낮 기온은 18도라서 가벼운 겉옷이면 충분해요.
</p>
<p>서울은 흐리고 저녁에 비가 와요. 우산을 챙겨요.</p>`,
      pick: '.memo::first-line',
      decl: 'color: #3451c6; font-weight: 700',
    },
    see: ['first-letter', 'before', 'selection', 'font-weight', 'text-transform'],
    kw: '첫 줄 첫째 줄 문단 시작 리드 문장 강조',
    mdn: 'Web/CSS/::first-line',
  },
  {
    id: 'first-letter', name: '::first-letter', ko: '첫 글자 꾸미기', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '문단의 첫 글자만 꾸며요. 잡지처럼 첫 글자를 크게 키워 시작을 눈에 띄게 할 때 써요.',
    pro: '블록 상자의 첫 줄 맨 앞 글자에 생기는 가상 요소예요. 글자 앞의 따옴표 같은 문장 부호도 함께 골라요. 글꼴, color, background, margin, padding, border, float 같은 속성이 먹어요. 앞에 ::before 가 있으면 그 글자가 첫 글자가 돼요.',
    tips: ['여러 줄 높이로 키운 첫 글자는 float: left 와 함께 써서 옆으로 글이 흐르게 해요.', 'span 같은 인라인 요소에는 생기지 않으니 block 이나 inline-block 인 요소에 써요.'],
    sel: {
      html: `<p class="memo">제주는 오늘 맑아요.</p>
<p class="memo">"부산은 비가 와요."</p>
<p>서울은 흐림이에요.</p>`,
      pick: '.memo::first-letter',
      decl: 'font-size: 2em; color: #3451c6',
    },
    see: ['first-line', 'before', 'float', 'font-size', 'text-transform', 'initial-letter', 'make-drop-cap'],
    kw: '첫 글자 드롭 캡 머리글자 크게 첫 문자 drop cap',
    mdn: 'Web/CSS/::first-letter',
  },
  {
    id: 'marker', name: '::marker', ko: '목록 앞 표시 꾸미기', cat: 'pseudo', lv: 2, kind: 'sel',
    easy: '목록 줄 앞의 점이나 번호를 꾸며요. 글자는 그대로 두고 번호의 색이나 크기만 바꿀 때 써요.',
    pro: 'display: list-item 인 요소의 앞 표시에 생기는 가상 요소예요. 글꼴 속성, color, content, white-space, 애니메이션과 전환 속성처럼 정해진 것만 먹고 background, margin, padding 은 듣지 않아요. 더 많이 꾸미려면 list-style: none 으로 표시를 없애고 ::before 를 써요.',
    tips: ['표시의 모양만 바꿀 때는 ::marker 의 content 보다 list-style-type 이 더 간단해요.', 'li 가 아니어도 display: list-item 을 주면 ::marker 가 생겨요.', '사파리는 27.2 판까지 ::marker 의 content 를 알아듣지 못해요. 색과 글꼴 속성은 먹어요.'],
    sel: {
      html: `<ol>
  <li>서울</li>
  <li>부산</li>
</ol>
<ul>
  <li>우산</li>
  <li>충전기</li>
</ul>`,
      pick: 'ol li::marker',
      decl: 'color: #b3400a; font-weight: 700',
    },
    see: ['list-style-type', 'list-style', 'before', 'counter-reset', 'fn-counter', 'html:li', 'display-list-item', 'marker-leading-zero'],
    kw: '목록 번호 글머리 기호 점 불릿 리스트 색 bullet',
    mdn: 'Web/CSS/::marker',
  },
  {
    id: 'backdrop', name: '::backdrop', ko: '맨 위 층 뒤의 막', cat: 'pseudo', lv: 3, kind: 'sel', since: 2022,
    easy: '대화 상자나 팝오버가 떠오를 때 그 뒤의 화면 전체를 덮는 막을 꾸며요. 뒤를 어둡게 하거나 흐리게 할 때 써요.',
    pro: 'showModal() 로 연 dialog, 열린 popover, 전체 화면인 요소처럼 맨 위 층에 올라간 요소마다 그 바로 아래에 생겨요. 화면 전체를 덮는 크기로 그려지고, 모달 대화 상자의 막은 기본으로 옅게 어두워요. 무대의 단추를 누르면 팝오버가 열리면서 화면 전체에 파란 막이 덮여요.',
    tips: ['backdrop-filter: blur(4px) 를 함께 주면 뒤 화면을 흐리게 할 수 있어요.', '막도 서서히 어두워지게 하려면 ::backdrop 에 transition 과 @starting-style 을 따로 줘요. 닫을 때 서서히 걷히는 것은 아직 크롬과 엣지에서만 돼요.'],
    sel: {
      html: `<p>단추를 눌러 열고, 바깥을 눌러 닫아 보세요.</p>
<button popovertarget="tip">날씨 보기</button>
<div popover id="tip">내일은 비가 와요. 우산을 챙겨요.</div>`,
      pick: '[popover]::backdrop',
      decl: 'background: rgb(52 81 198 / 30%)',
    },
    see: ['modal', 'popover-open', 'fullscreen', 'backdrop-filter', 'html:dialog', 'html:attr-popover'],
    kw: '백드롭 배경 막 어둡게 오버레이 딤 모달 뒤 dim',
    mdn: 'Web/CSS/::backdrop',
  },
  {
    id: 'file-selector-button', name: '::file-selector-button', ko: '파일 고르기 단추', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: 'type="file" 입력 칸 안의 파일 선택 단추를 꾸며요. 사이트의 다른 단추와 모양을 맞출 때 써요.',
    pro: 'input type="file" 안에 브라우저가 넣어 둔 단추를 고르는 가상 요소예요. 단추처럼 background, border, padding, color 같은 꾸밈이 먹어요. 단추 옆의 파일 이름 글자는 input 자체를 꾸며서 바꿔요. 예전에는 ::-webkit-file-upload-button 처럼 브라우저마다 다른 이름을 썼어요.',
    tips: ['단추에 마우스를 올렸을 때는 input::file-selector-button:hover 처럼 이어 적어요.', '단추에 적힌 글자는 브라우저와 언어 설정이 정해서 CSS 로 바꿀 수 없어요.'],
    sel: {
      html: `<p><label>여권 <input type="file"></label></p>
<p><label>사진 <input type="file" class="photo"></label></p>`,
      pick: '.photo::file-selector-button',
      decl: 'background: #ffd65a; border: 2px solid #b3400a; border-radius: 6px',
    },
    see: ['placeholder', 'appearance', 'cursor', 'html:input-file', 'make-upload-box'],
    kw: '파일 선택 단추 업로드 버튼 첨부 파일 올리기',
    since: 2021,
    mdn: 'Web/CSS/::file-selector-button',
  },
] satisfies CssEntry[]

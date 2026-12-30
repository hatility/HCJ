// 선택자: 어느 요소를 꾸밀지 골라요
import type { CssEntry } from '../../types'

export default [
  {
    id: 'sel-universal', name: '*', ko: '모든 요소 고르기', cat: 'sel', lv: 2, kind: 'sel',
    easy: '별표(*) 하나로 모든 요소를 골라요. .card * 처럼 다른 선택자와 이어 쓰면 그 안에 든 모든 요소를 골라요.',
    pro: '전체 선택자라고 해요. 명시도는 (0, 0, 0)이라서 * 에 준 값은 다른 선택자로 쉽게 덮어써요. ::before 같은 가상 요소는 고르지 않아서 *::before 를 따로 적어요. .a * 는 a 안의 모든 자손을, .a > * 는 바로 아래 자식만 골라요.',
    tips: ['* 에 글자색을 주면 모든 요소가 그 색을 직접 가져서 부모의 색을 물려받지 않아요.', 'box-sizing 을 처음에 맞출 때는 *, *::before, *::after 를 함께 적어요.', '*.note 처럼 다른 선택자 앞에 붙은 * 는 빼도 뜻이 같아요.'],
    sel: {
      html: `<div class="card">
  <h3>오늘의 날씨</h3>
  <p>제주는 맑음, 18도예요.</p>
  <span>내일은 비가 와요.</span>
</div>
<p>카드 밖의 글이에요.</p>`,
      pick: '.card *',
    },
    see: ['sel-type', 'sel-child', 'idea-specificity', 'idea-inheritance', 'idea-reset', 'box-sizing'],
    kw: '별표 애스터리스크 전체 선택자 와일드카드 모두 universal *',
    mdn: 'Web/CSS/Universal_selectors',
  },
  {
    id: 'sel-type', name: '태그 이름', ko: '태그 선택자', cat: 'sel', lv: 1, kind: 'sel',
    easy: 'p, h1, li 처럼 태그 이름을 그대로 적어서, 그 태그로 쓴 요소를 모두 골라요.',
    pro: '타입 선택자라고도 하고, 명시도는 (0, 0, 1)이에요. HTML 문서에서는 태그 이름의 대소문자를 가리지 않아요. 페이지 안의 같은 태그를 모두 고르므로 body, a, h1 같은 바탕 꾸밈에 쓰고, 일부만 꾸밀 때는 클래스를 써요. 다른 선택자와 붙여 쓸 때는 p.note 처럼 태그 이름이 맨 앞에 와요.',
    tips: ['한 곳만 바꾸려면 태그 선택자 말고 클래스를 붙여서 골라요.', 'div 나 span 처럼 흔한 태그에 꾸밈을 주면 생각지 못한 곳까지 바뀌어요.'],
    sel: {
      html: `<h3>나의 여행 기록</h3>
<p>서울에서 기차를 탔어요.</p>
<div>부산에 도착했어요.</div>
<p>저녁에는 비가 왔어요.</p>`,
      pick: 'p',
    },
    see: ['sel-class', 'sel-universal', 'sel-compound', 'idea-specificity', 'html:idea-tag', 'at-namespace'],
    kw: '타입 선택자 요소 선택자 태그명 element type selector',
    mdn: 'Web/CSS/Type_selectors',
  },
  {
    id: 'sel-class', name: '.이름', ko: '클래스 선택자', cat: 'sel', lv: 1, kind: 'sel',
    easy: 'class 에 그 이름이 붙은 요소를 모두 골라요. 점(.)을 찍고 이름을 적어요.',
    pro: '명시도는 (0, 1, 0)이에요. .a.b 처럼 붙여 쓰면 두 이름을 모두 가진 요소만 골라요. 이름은 대소문자를 구별해요.',
    tips: ['HTML 에는 점 없이 class="note", CSS 에는 점을 붙여 .note 로 적어요.', '띄어쓴 .a .b 는 a 안에 있는 b 라는 뜻이라 붙여 쓴 것과 달라요.'],
    sel: {
      html: `<p class="note">알림이에요.</p>
<p>그냥 문단이에요.</p>
<p class="note big">큰 알림이에요.</p>
<span class="big">큰 글자예요.</span>`,
      pick: '.note',
    },
    see: ['sel-id', 'sel-type', 'sel-compound', 'idea-specificity', 'html:attr-class', 'idea-naming'],
    kw: '클래스 점 선택 class selector .',
    mdn: 'Web/CSS/Class_selectors',
  },
  {
    id: 'sel-id', name: '#이름', ko: '아이디 선택자', cat: 'sel', lv: 1, kind: 'sel',
    easy: 'id 가 그 이름인 요소를 골라요. 샵(#)을 찍고 id 를 적어요. id 는 문서에 하나뿐이라 요소 하나를 콕 집어 골라요.',
    pro: '명시도는 (1, 0, 0)이라서 클래스를 아무리 많이 이어 붙여도 이길 수 없어요. 이름은 대소문자를 가려요. 같은 id 가 여러 개면 HTML 로는 틀렸지만 CSS 는 모두 골라요. 숫자로 시작하는 id 는 #1 처럼 적을 수 없어서 [id="1"] 로 골라요.',
    tips: ['명시도가 너무 높아 덮어쓰기 어려우니, 꾸밈은 클래스로 하고 id 는 링크 목적지나 JS 에 써요.', 'HTML 에는 # 없이 id="today", CSS 에는 # 를 붙여 #today 로 적어요.'],
    sel: {
      html: `<p id="today">오늘은 맑음이에요.</p>
<p>내일은 흐림이에요.</p>
<p class="today">모레는 비가 와요.</p>`,
      pick: '#today',
    },
    see: ['sel-class', 'sel-attr', 'idea-specificity', 'target', 'html:attr-id'],
    kw: '아이디 샵 해시 고유 하나만 id selector #',
    mdn: 'Web/CSS/ID_selectors',
  },
  {
    id: 'sel-attr', name: '[속성]', ko: '속성 선택자', cat: 'sel', lv: 2, kind: 'sel',
    easy: '대괄호 안에 속성 이름을 적어서, 그 속성이 붙은 요소를 골라요. 값이 무엇인지는 따지지 않아요.',
    pro: '명시도는 클래스와 같은 (0, 1, 0)이에요. [disabled] 처럼 값 없이 쓰는 속성이나 값이 빈 title="" 도 속성이 있으니 골라요. HTML 문서에서 속성 이름은 대소문자를 가리지 않아요. a[title] 처럼 태그 이름과 붙여 쓰면 그 태그에서만 골라요.',
    tips: ['값까지 따지려면 [type="checkbox"] 처럼 = 와 값을 적어요.', '[disabled] 처럼 상태를 나타내는 속성으로 고르면 클래스를 따로 붙이지 않아도 돼요.'],
    sel: {
      html: `<p title="맑음, 최고 18도">서울</p>
<p>부산</p>
<p title="">제주</p>
<button disabled>예약하기</button>
<button>지도 보기</button>`,
      pick: '[title]',
    },
    see: ['sel-attr-value', 'sel-class', 'sel-compound', 'disabled', 'html:attr-title', 'html:attr-data'],
    kw: '대괄호 꺾쇠 괄호 속성 있는지 attribute selector',
    mdn: 'Web/CSS/Attribute_selectors',
  },
  {
    id: 'sel-attr-value', name: '[속성="값"]', ko: '속성 값으로 고르기', cat: 'sel', lv: 2, kind: 'sel',
    easy: '속성의 값을 보고 골라요. = 는 값이 똑같을 때, ^= 는 그 글자로 시작할 때, $= 는 끝날 때, *= 는 어딘가에 들어 있을 때 골라요.',
    pro: '~= 는 띄어쓰기로 나눈 낱말 가운데 하나가 같을 때 골라요. |= 는 값이 같거나, 그 값 뒤에 하이픈이 이어질 때(lang="ko-KR") 골라요. 닫는 괄호 앞에 i 를 적으면 [type="a" i] 처럼 영어 대소문자를 가리지 않아요. 명시도는 어떤 꼴이든 (0, 1, 0)이에요.',
    tips: ['값에 띄어쓰기나 기호가 있으면 따옴표로 꼭 감싸고, 없더라도 감싸 두면 안전해요.', '입력 칸에 사용자가 적은 글자는 value 속성을 바꾸지 않아서 [value="…"] 로는 고를 수 없어요.', '[class~="note"] 는 .note 와 같은 요소를 골라요.'],
    sel: {
      html: `<ul>
  <li data-weather="rain">서울</li>
  <li data-weather="rain-light">부산</li>
  <li data-weather="sun">제주</li>
  <li data-weather="rain snow">강릉</li>
</ul>`,
      pick: '[data-weather="rain"]',
    },
    see: ['sel-attr', 'sel-class', 'lang', 'html:attr-data', 'html:attr-lang', 'pick-external-link', 'pick-class-starts', 'pick-hash-link'],
    kw: '속성값 시작 끝 포함 들어있는 대소문자 무시 ^= $= *= ~= |= attribute value',
    mdn: 'Web/CSS/Attribute_selectors',
  },
  {
    id: 'sel-list', name: 'A, B', ko: '여러 선택자 한꺼번에', cat: 'sel', lv: 1, kind: 'sel',
    easy: '쉼표로 선택자를 이어 적으면 그 가운데 하나라도 맞는 요소를 모두 골라요. 같은 꾸밈을 여러 곳에 한 번에 줄 때 써요.',
    pro: '선택자 목록이라고 해요. h1, h2, .title 에 준 규칙은 같은 선언을 세 규칙으로 나눠 쓴 것과 같아요. 명시도는 목록 전체가 아니라 요소에 맞은 선택자마다 따로 계산해요. 목록 안에 하나라도 틀리거나 브라우저가 모르는 선택자가 있으면 규칙 전체가 버려져요. :is() 로 감싸면 모르는 것만 빼고 나머지는 살아요.',
    tips: ['쉼표를 빠뜨려 h1 h2 로 적으면 h1 안의 h2 라는 뜻이 돼요.', '-webkit- 이 붙은 것처럼 다른 브라우저가 모르는 선택자는 목록에 섞지 말고 따로 적어요.', '목록이 길어지면 한 줄에 선택자 하나씩 적어야 읽기 쉬워요.'],
    sel: {
      html: `<h3>오늘의 날씨</h3>
<p>서울은 흐림이에요.</p>
<h4>내일의 날씨</h4>
<p class="note">부산은 비가 와요.</p>
<span>제주는 맑음이에요.</span>`,
      pick: 'h3, h4, .note',
    },
    see: ['sel-type', 'sel-class', 'is', 'where', 'idea-specificity'],
    kw: '쉼표 콤마 그룹 묶기 여러 개 동시에 group selector list',
    mdn: 'Web/CSS/Selector_list',
  },
  {
    id: 'sel-descendant', name: 'A B', ko: '안에 든 요소 고르기', cat: 'sel', lv: 1, kind: 'sel',
    easy: '두 선택자를 띄어쓰면 앞 요소 안에 든 뒤 요소를 골라요. 바로 아래든, 몇 겹 안쪽이든 모두 골라요.',
    pro: '사이의 띄어쓰기를 자손 결합자라고 해요. 명시도는 양쪽을 더한 값이라 nav a 는 (0, 0, 2)예요. 앞 요소는 바로 위 부모가 아니어도 되고, 위로 거슬러 올라가며 하나라도 맞으면 돼요.',
    tips: ['바로 아래 자식만 고르려면 띄어쓰기 대신 > 를 써요.', '.menu.on 과 .menu .on 은 띄어쓰기 하나 차이로 뜻이 전혀 달라요.', '선택자를 길게 이어 쓸수록 명시도가 올라가 나중에 덮어쓰기 어려워요.'],
    sel: {
      html: `<nav>
  <p>여행지 <b>서울</b></p>
  <b>부산</b>
</nav>
<b>제주</b>`,
      pick: 'nav b',
    },
    see: ['sel-child', 'sel-compound', 'sel-list', 'idea-specificity', 'has'],
    kw: '자손 선택자 하위 선택자 띄어쓰기 공백 안쪽 descendant combinator',
    mdn: 'Web/CSS/Descendant_combinator',
  },
  {
    id: 'sel-child', name: 'A > B', ko: '바로 아래 자식 고르기', cat: 'sel', lv: 2, kind: 'sel',
    easy: '앞 요소의 바로 아래에 있는 자식만 골라요. 자식 안에 더 깊이 든 손자는 고르지 않아요.',
    pro: '> 를 자식 결합자라고 해요. 결합자는 명시도에 들어가지 않아서 양쪽 선택자의 명시도만 더해요. > 앞뒤의 띄어쓰기는 있어도 없어도 같아요. 겹친 목록에서 바깥 한 겹만 꾸미거나, .card > * 처럼 카드의 자식마다 간격을 줄 때 자주 써요.',
    tips: ['표에서 table > tr 이 안 맞는 것은 브라우저가 tbody 를 저절로 넣어 tr 이 그 자식이 되기 때문이에요.', '안쪽 구조가 한 겹만 바뀌어도 고르지 못하게 되니, 구조가 자주 바뀌는 곳에서는 조심해요.'],
    sel: {
      html: `<div class="trip">
  <p>서울</p>
  <section>
    <p>부산</p>
  </section>
  <p>제주</p>
</div>`,
      pick: '.trip > p',
    },
    see: ['sel-descendant', 'sel-next', 'sel-universal', 'first-child', 'has'],
    kw: '자식 선택자 꺾쇠 부등호 바로 아래 직계 child combinator',
    mdn: 'Web/CSS/Child_combinator',
  },
  {
    id: 'sel-next', name: 'A + B', ko: '바로 다음 형제 고르기', cat: 'sel', lv: 2, kind: 'sel',
    easy: '앞 요소 바로 뒤에 붙어 있는 형제 하나를 골라요. 둘이 같은 부모 안에 나란히 있어야 해요.',
    pro: '+ 를 다음 형제 결합자라고 해요. 사이에 다른 요소가 끼면 고르지 않지만, 글자나 주석은 끼어 있어도 상관없어요. h2 + p 로 제목 바로 뒤 첫 문단만 꾸미거나, li + li 로 첫째를 뺀 모든 li 에 위 여백이나 줄을 줄 때 써요.',
    tips: ['앞쪽 형제는 고를 수 없으니, 뒤의 것을 보고 앞의 것을 고르려면 :has() 를 써요.', '+ 는 바로 다음 하나, ~ 는 뒤에 오는 형제 모두예요.'],
    sel: {
      html: `<h3>서울</h3>
<p>흐림, 12도예요.</p>
<p>우산을 챙겨요.</p>
<h3>제주</h3>
<p>맑음, 18도예요.</p>`,
      pick: 'h3 + p',
    },
    see: ['sel-sibling', 'sel-child', 'has', 'first-child', 'not', 'pick-etc-option', 'pick-double-heading'],
    kw: '인접 형제 결합자 더하기 플러스 바로 뒤 다음 요소 adjacent sibling',
    mdn: 'Web/CSS/Next-sibling_combinator',
  },
  {
    id: 'sel-sibling', name: 'A ~ B', ko: '뒤에 오는 형제 고르기', cat: 'sel', lv: 2, kind: 'sel',
    easy: '앞 요소보다 뒤에 있는 형제를 모두 골라요. 바로 뒤가 아니어도 같은 부모 안에 있으면 골라요.',
    pro: '~ 를 일반 형제 결합자라고 해요. 앞 요소보다 앞에 있는 형제는 고르지 않아요. input:checked ~ .panel 처럼 체크 상자의 상태로 뒤의 요소를 바꾸는 데 자주 쓰였어요. 요즘은 :has() 로 부모나 앞의 요소도 고를 수 있어요.',
    tips: ['체크 상자로 뒤의 요소를 바꾸려면 체크 상자가 HTML 에서 그 요소보다 앞에 있어야 해요.', '사이에 다른 태그가 끼어 있어도 같은 부모 안이면 골라요.'],
    sel: {
      html: `<p>서울</p>
<h3>남은 여행지</h3>
<p>부산</p>
<div>제주</div>
<p>강릉</p>`,
      pick: 'h3 ~ p',
    },
    see: ['sel-next', 'checked', 'has', 'sel-child'],
    kw: '일반 형제 결합자 물결 틸드 뒤 형제 general sibling subsequent ~',
    mdn: 'Web/CSS/Subsequent-sibling_combinator',
  },
  {
    id: 'sel-compound', name: 'A.b', ko: '붙여 써서 좁히기', cat: 'sel', lv: 2, kind: 'sel',
    easy: '선택자를 띄우지 않고 붙여 쓰면 모든 조건을 다 갖춘 요소만 골라요. p.note 는 class 가 note 인 p 예요.',
    pro: '이렇게 붙인 덩어리를 복합 선택자라고 해요. 태그 이름이나 * 는 맨 앞에 한 번만 오고, 클래스, id, 속성, 가상 클래스는 차례 상관없이 이어 붙여요. 명시도는 붙인 선택자를 모두 더해서 p.note 는 (0, 1, 1)이에요. 사이를 띄우면 안에 든 것을 고르는 뜻이 되어 전혀 달라져요.',
    tips: ['.a.b 는 두 클래스를 다 가진 요소, .a .b 는 a 안의 b 예요.', '명시도를 올리려고 div.box 처럼 붙이기보다 클래스 하나로 고르는 편이 덮어쓰기 쉬워요.'],
    sel: {
      html: `<p class="note">서울은 흐림이에요.</p>
<div class="note">부산은 비가 와요.</div>
<p>제주는 맑음이에요.</p>
<p class="note new">강릉에 눈이 와요.</p>`,
      pick: 'p.note',
    },
    see: ['sel-class', 'sel-type', 'sel-descendant', 'sel-attr', 'idea-specificity'],
    kw: '복합 선택자 붙여쓰기 교집합 둘 다 동시에 여러 클래스 compound',
  },
  {
    // 선택자 무대는 맨 바깥에 놓인 & 를 칠하지 못해서(그림자 DOM 의 :scope), 진짜 문서로 돌리는 code 로 보여 줘요
    id: 'nesting', name: '&', ko: '규칙 안에 규칙 넣기', cat: 'sel', lv: 2, kind: 'idea',
    easy: '규칙 안에 다른 규칙을 넣어 써요. & 는 바깥 규칙의 선택자를 뜻해서, &:hover 는 이 요소에 마우스를 올렸을 때예요.',
    pro: '중첩 선택자 & 는 바깥 선택자를 :is() 로 감싼 것처럼 동작해요. 그래서 명시도도 바깥 목록에서 가장 높은 것을 따라요. .trip { p { } } 는 .trip p 와 같아요. &.on 처럼 붙이면 같은 요소, & .on 처럼 띄우면 안에 든 요소예요. Sass 와 달리 &-title 처럼 이름을 이어 붙일 수는 없어요. @media 도 규칙 안에 넣을 수 있어요.',
    tips: ['& 없이 :hover 만 적으면 안에 든 요소의 :hover 가 되니, 붙여 쓸 때는 &:hover 로 적어요.', 'Sass 의 &__title 처럼 클래스 이름을 이어 붙이는 쓰임은 CSS 에서는 작동하지 않아요.', '너무 깊이 넣으면 명시도가 높아지고 읽기 어려우니 세 겹 안쪽으로 써요.'],
    code: `.trip {
  padding: 8px;
  background: #eef0ff;
  & p {
    color: #3451c6;
  }
  &:hover {
    background: #ffd65a;
  }
  @media (min-width: 400px) {
    font-size: 20px;
  }
}`,
    html: `<div class="trip">
  <p>서울</p>
  <p>부산</p>
</div>
<p>여행지 밖의 글이에요.</p>`,
    since: 2023,
    see: ['sel-descendant', 'sel-compound', 'is', 'hover', 'at-media', 'idea-specificity', 'mq-nested'],
    kw: '중첩 네스팅 Sass 사스 SCSS 앰퍼샌드 부모 선택자 nesting',
    mdn: 'Web/CSS/Nesting_selector',
  },
] satisfies CssEntry[]

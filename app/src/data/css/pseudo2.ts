// 상태 · 가상 요소 (둘째 묶음): 같은 태그로 세기, 폼 상태, 글 방향, 웹 컴포넌트, 자막과 주소 글자
// 그림자 DOM 이나 @scope 가 있어야 보이는 것(:scope · :state() · :host · ::slotted() · ::part())은
// 선택자 무대(그림자 DOM 안)로는 칠할 수 없어서, sel.ts 의 nesting 처럼 kind: 'idea' 로 두고 code 로 보여 줘요
import type { CssEntry } from '../../types'

/** 값을 고치면 바뀌는 상태를 눈에 띄게 칠하는 선언 (pseudo.ts 와 같은 색) */
const TOUCHED = 'background: #ffd65a; outline: 2px solid #b3400a'

export default [
  {
    id: 'nth-last-of-type', name: ':nth-last-of-type()', ko: '같은 태그 뒤에서 몇 번째', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '같은 태그끼리만 세되, 뒤에서부터 세어 몇 번째인지로 골라요. 사이에 다른 태그가 끼어 있으면 세지 않고 건너뛰어요.',
    pro: ':nth-of-type() 과 같은 An+B 식과 odd, even 을 쓰고, 같은 태그의 마지막 형제를 1로 세요. 태그 이름만 보고 클래스나 속성은 세는 데 쓰지 않아요. :nth-last-child() 와 달리 괄호 안에 of 선택자를 적는 문법은 없어요. :nth-last-of-type(1) 은 :last-of-type 과 같아요.',
    tips: ['-n+2 를 적으면 같은 태그 가운데 뒤에서 둘까지 골라요.', '뒤에서 둘째 자식이 span 이면 p:nth-last-child(2) 는 아무것도 못 고르지만, 이 선택자는 span 을 건너뛰고 세요.', '클래스가 같은 것끼리 뒤에서 세려면 :nth-last-child(1 of .note) 를 써요.'],
    sel: {
      html: `<h3>여행 준비물</h3>
<p>우산</p>
<p>충전기</p>
<p>지도</p>
<span>물병</span>
<p>모자</p>`,
      pick: 'p:nth-last-of-type(2)',
    },
    see: ['nth-of-type', 'nth-last-child', 'first-of-type', 'only-of-type', 'sel-type'],
    kw: '뒤에서 끝에서 거꾸로 같은 종류 마지막 몇 개 타입 of-type',
    mdn: 'Web/CSS/:nth-last-of-type',
  },
  {
    id: 'only-of-type', name: ':only-of-type', ko: '하나뿐인 같은 태그', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '형제 가운데 같은 태그가 자기 하나뿐인 요소를 골라요. 태그가 다른 형제는 곁에 있어도 돼요.',
    pro: ':first-of-type:last-of-type 과 같은 요소를 고르지만 명시도는 (0, 1, 0)으로 더 낮아요. 태그 이름만 보고 클래스는 따지지 않아요. 형제가 아예 없어야 맞는 :only-child 와 달리, 제목 아래 문단이 하나뿐일 때처럼 다른 태그와 함께 있어도 골라요.',
    tips: ['태그 없이 :only-of-type 만 적으면 태그마다 하나뿐인 것을 모두 골라서 생각보다 많이 칠해져요.', '글에 그림이 하나뿐일 때만 그림을 크게 보여 주려면 img:only-of-type 처럼 써요.'],
    sel: {
      html: `<section>
  <h3>서울</h3>
  <p>흐림이에요.</p>
</section>
<section>
  <h3>제주</h3>
  <p>맑음이에요.</p>
  <p>모자를 챙겨요.</p>
</section>`,
      pick: 'p:only-of-type',
    },
    see: ['only-child', 'first-of-type', 'nth-of-type', 'nth-last-of-type', 'sel-type'],
    kw: '하나만 혼자 유일 같은 종류 단독 타입 of-type',
    mdn: 'Web/CSS/:only-of-type',
  },
  {
    id: 'in-range', name: ':in-range · :out-of-range', ko: '범위 안과 밖의 값', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: 'min 과 max 로 범위를 정한 입력 칸에서 값이 범위 안이면 :in-range, 벗어나면 :out-of-range 로 골라요. 값을 고칠 때마다 다시 정해져요.',
    pro: 'number, range, date, time 처럼 min, max 를 쓸 수 있는 input 에서 범위를 정했을 때만 맞아요. 범위가 없는 칸은 둘 다 맞지 않고, disabled 나 readonly 인 칸도 검사하지 않아서 맞지 않아요. 비어 있는 칸은 범위를 벗어난 것이 아니라서 :in-range 예요. range 입력은 브라우저가 값을 범위 안으로 맞춰서 늘 :in-range 예요. 범위를 벗어난 칸은 :invalid 에도 맞아요.',
    tips: ['step 에 맞지 않는 값은 범위 안이라 :in-range 지만 :invalid 예요.', '칸 옆에 범위를 알리는 글을 두고 input:out-of-range + .hint 처럼 그 글을 붉게 바꾸면 무엇이 틀렸는지 알기 쉬워요.', '처음 연 화면부터 칠해지는 것이 싫으면 :user-invalid 로 사용자가 고친 뒤에만 꾸며요.'],
    sel: {
      html: `<p>기온을 고쳐 보세요. (-20도에서 40도까지)</p>
<p><label><input type="number" min="-20" max="40" value="18"> 서울</label></p>
<p><label><input type="number" min="-20" max="40" value="52"> 부산</label></p>
<p><label><input type="number" min="-20" max="40"> 제주</label></p>
<p><label><input type="number" value="52"> 강릉 (범위 없음)</label></p>`,
      pick: 'input:out-of-range',
      decl: TOUCHED,
    },
    see: ['valid', 'user-invalid', 'required', 'html:attr-min-max', 'html:input-number', 'html:input-range'],
    kw: '범위 최소 최대 범위 밖 범위 안 넘침 min max 숫자 칸 out-of-range',
    mdn: 'Web/CSS/:in-range',
  },
  {
    id: 'default', name: ':default', ko: '기본으로 정해 둔 것', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '여럿 가운데 처음부터 기본으로 정해 둔 것을 골라요. checked 를 붙인 상자, selected 를 붙인 option, 폼의 첫째 제출 단추가 그래요.',
    pro: '사용자가 다른 것을 골라도 처음 정해 둔 것에 그대로 맞아요. 지금 켜진 것을 고르는 :checked 와 다른 점이에요. 체크 상자와 라디오 단추는 checked 속성이, option 은 selected 속성이 있어야 맞아요. 폼 안에서는 글자 칸에서 Enter 키를 누를 때 대신 눌리는 첫째 제출 단추가 맞아요.',
    tips: ['selected 를 단 option 이 없으면 처음 보이는 첫 option 은 :checked 이지만 :default 는 아니에요.', '폼을 처음대로 되돌리면(reset) 켜짐과 고름이 :default 인 것으로 돌아가요.', 'label:has(:default) 처럼 쓰면 추천하는 항목의 글자에 따로 표시를 붙일 수 있어요.'],
    sel: {
      html: `<p>다른 것을 골라도 처음 정해 둔 것이 칠해져요.</p>
<label><input type="radio" name="sky" checked> 맑음</label>
<label><input type="radio" name="sky"> 비</label>
<label><input type="checkbox" checked> 우산</label>
<label><input type="checkbox"> 모자</label>
<p>
  <select size="3" aria-label="도시">
    <option>서울</option>
    <option selected>부산</option>
    <option>제주</option>
  </select>
</p>`,
      pick: ':default',
      decl: 'outline: 2px solid #b3400a; background: #ffd65a',
    },
    see: ['checked', 'indeterminate', 'html:attr-checked', 'html:attr-selected', 'html:option', 'html:input-submit'],
    kw: '기본값 기본 선택 처음 선택 추천 checked selected 기본 단추',
    mdn: 'Web/CSS/:default',
  },
  {
    id: 'autofill', name: ':autofill', ko: '자동 완성으로 채운 칸', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '브라우저가 저장해 둔 이름, 주소, 메일로 자동으로 채운 입력 칸을 골라요. 사용자가 값을 고치면 더는 맞지 않아요.',
    pro: '브라우저의 자동 완성이 값을 넣은 input 에 맞아요. 예전에는 :-webkit-autofill 로 적었고, 지금도 그 이름이 함께 동작해요. 파이어폭스에서는 아이디와 비밀번호를 채운 칸에만 맞아요. 크롬 같은 브라우저는 자동 완성 칸의 바탕색과 글자색을 !important 로 칠해 두어서 background-color 로는 바꿀 수 없어요. 무대에서는 브라우저가 칸을 채워 주기 전에는 칠해지는 것이 없어요.',
    tips: ['바탕색은 box-shadow: inset 0 0 0 40px #fff 처럼 안쪽 그림자로 덮어서 바꿔요.', 'autocomplete 에 name, email 같은 값을 알맞게 적어야 브라우저가 맞는 정보를 채워요.', '테두리와 outline 은 바꿀 수 있어서, 자동으로 채운 칸을 알려 주는 표시로 쓰기 좋아요.'],
    sel: {
      html: `<p>저장해 둔 정보로 칸을 채우면 칠해져요.</p>
<p><label>이름 <input autocomplete="name"></label></p>
<p><label>메일 <input type="email" autocomplete="email"></label></p>
<p><label>도시 <input autocomplete="address-level2"></label></p>`,
      pick: 'input:autofill',
      decl: 'outline: 3px solid #b3400a; outline-offset: 2px',
    },
    see: ['html:attr-autocomplete', 'valid', 'box-shadow', 'placeholder-shown', 'focus'],
    kw: '자동 완성 자동 채우기 autocomplete 저장된 정보 노란 배경 파란 배경 webkit-autofill',
    mdn: 'Web/CSS/:autofill',
  },
  {
    id: 'dir', name: ':dir()', ko: '글 방향으로 고르기', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '글이 왼쪽에서 오른쪽으로 흐르는지(ltr), 오른쪽에서 왼쪽으로 흐르는지(rtl)로 골라요. 아랍어처럼 오른쪽부터 쓰는 글을 따로 꾸밀 때 써요.',
    pro: 'HTML 의 dir 속성으로 정해진 방향을 봐요. 조상에게서 물려받은 방향과, dir="auto" 가 글자를 보고 정한 방향도 따져요. 그래서 dir 속성이 직접 붙은 요소만 고르는 [dir="rtl"] 보다 정확해요. CSS 의 direction 속성으로 바꾼 방향은 보지 않아요. 괄호 안에는 ltr 이나 rtl 을 적어요.',
    tips: ['[dir="rtl"] p 는 안에서 dir="ltr" 로 되돌린 문단까지 고르지만, p:dir(rtl) 은 고르지 않아요.', '여백과 테두리를 margin-inline-start 같은 논리 속성으로 주면 방향마다 따로 꾸미지 않아도 돼요.'],
    sel: {
      html: `<p>오늘의 날씨: 맑음</p>
<div dir="rtl">
  <p>제주: 비</p>
  <p dir="ltr">부산: 흐림</p>
</div>
<p dir="auto">طقس اليوم</p>`,
      pick: 'p:dir(rtl)',
    },
    see: ['lang', 'direction', 'idea-logical', 'html:attr-dir', 'html:bdi', 'sel-attr-value'],
    kw: '방향 글 방향 오른쪽에서 왼쪽 rtl ltr 아랍어 히브리어 dir auto 양방향',
    since: 2023,
    mdn: 'Web/CSS/:dir',
  },
  {
    id: 'scope', name: ':scope', ko: '기준이 되는 요소', cat: 'pseudo', lv: 3, kind: 'idea',
    easy: '지금 기준이 되는 요소를 가리켜요. @scope 안에서는 범위의 뿌리 요소이고, 그 밖의 CSS 에서는 html 요소예요.',
    pro: '쓰는 곳에 따라 가리키는 요소가 달라요. @scope 규칙 안에서는 범위를 정한 뿌리 요소이고, 스타일시트의 맨 바깥에서는 :root 와 같아요. JS 의 querySelectorAll() 에 적으면 메서드를 부른 요소 자신이라, :scope > li 처럼 바로 아래 자식만 고를 수 있어요. 명시도는 다른 가상 클래스처럼 (0, 1, 0)이에요.',
    tips: [':scope > p 처럼 쓰면 범위 안에서도 뿌리 바로 아래 것만 골라서 안쪽 깊은 곳까지 번지지 않아요.', 'JS 의 querySelector() 에는 > li 처럼 결합자로 시작하는 선택자를 넣을 수 없어서 :scope > li 로 적어요.', '스타일시트 맨 바깥의 :scope 는 :root 와 같아서 따로 쓸 일이 드물어요.'],
    code: `@scope (.card) {
  :scope {
    padding: 8px 12px;
    border: 2px solid #3451c6;
  }
  /* 뿌리 바로 아래 p 만 골라요 */
  :scope > p {
    color: #b3400a;
    font-weight: 700;
  }
}

/* @scope 밖에서는 :root 와 같아요 */
:scope {
  background: #f4f5ff;
}`,
    html: `<div class="card">
  <p>제주 맑음: 뿌리 바로 아래 p 예요.</p>
  <div>
    <p>부산 흐림: 한 겹 더 안이라 그대로예요.</p>
  </div>
</div>
<p>카드 밖의 p 예요. 페이지 바탕은 :scope 가 칠했어요.</p>`,
    see: ['at-scope', 'root', 'sel-child', 'nesting', 'js:query-selector-all'],
    kw: '스코프 범위 뿌리 기준 요소 @scope querySelectorAll 바로 아래 자식 scoping root',
    mdn: 'Web/CSS/:scope',
  },
  {
    id: 'state', name: ':state()', ko: '직접 만든 상태', cat: 'pseudo', lv: 3, kind: 'idea',
    easy: '직접 만든 태그(웹 컴포넌트)가 JS 로 켜 둔 상태를 골라요. :checked 처럼 상태에 따라 꾸밈을 바꿀 수 있어요.',
    pro: '사용자 정의 요소가 attachInternals() 로 받은 ElementInternals 의 states 에 이름을 더하면 :state(이름) 에 맞아요. 속성과 달리 바깥 코드가 바꿀 수 없고, 요소가 스스로 켜고 끄는 상태를 CSS 에 알려 줘요. 그림자 DOM 안의 CSS 에서는 :host(:state(rainy)) 처럼 써요. 명시도는 다른 가상 클래스처럼 (0, 1, 0)이에요.',
    tips: ['states 는 Set 처럼 add(), delete(), has() 로 다뤄요.', 'attachInternals() 는 요소마다 한 번만 부를 수 있어서, 받은 것을 클래스 안에 넣어 두고 써요.', '예전 크롬은 :--rainy 처럼 하이픈 둘을 붙인 꼴로 썼어요. 지금은 :state(rainy) 로 적어요.'],
    code: `weather-card {
  display: inline-block;
  padding: 10px 16px;
  border-radius: 8px;
  background: #dbe1ff;
  cursor: pointer;
}

/* JS 가 states 에 rainy 를 더하면 맞아요 */
weather-card:state(rainy) {
  background: #3451c6;
  color: #fff;
}
weather-card:state(rainy)::after {
  content: ' 비';
}`,
    html: `<p>카드를 눌러 상태를 켜고 꺼 보세요.</p>
<weather-card>제주</weather-card>
<script>
  customElements.define('weather-card', class extends HTMLElement {
    #internals = this.attachInternals();
    connectedCallback() {
      this.addEventListener('click', () => {
        const states = this.#internals.states;
        if (states.has('rainy')) states.delete('rainy');
        else states.add('rainy');
      });
    }
  });
</script>`,
    since: 2024,
    see: ['defined', 'host', 'checked', 'js:custom-elements', 'html:idea-web-components', 'js:element-internals'],
    kw: '커스텀 상태 사용자 정의 상태 CustomStateSet ElementInternals attachInternals 웹 컴포넌트 상태',
    mdn: 'Web/CSS/:state',
  },
  {
    id: 'defined', name: ':defined', ko: '정의를 마친 요소', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '브라우저가 아는 요소를 골라요. p 같은 기본 태그는 늘 맞고, 직접 만든 태그는 JS 로 정의를 마친 뒤부터 맞아요.',
    pro: 'HTML 의 기본 요소와, customElements.define() 으로 등록을 마친 사용자 정의 요소에 맞아요. 등록하기 전의 사용자 정의 요소는 아무 동작이 없는 요소라서 :not(:defined) 로 골라져요. JS 파일이 늦게 받아지는 동안 덜 만들어진 모습이 보이지 않게 숨길 때 써요. 무대의 weather-card 는 정의하지 않은 태그예요.',
    tips: ['weather-card:not(:defined) { visibility: hidden; } 처럼 숨겨 두면 정의가 끝나는 순간 나타나요.', '숨길 때 display: none 대신 visibility: hidden 을 쓰면 정의 전에도 자리를 잡아 두어 화면이 덜 밀려요.', 'JS 에서는 customElements.whenDefined() 로 정의가 끝나기를 기다릴 수 있어요.'],
    sel: {
      html: `<p>오늘의 날씨</p>
<weather-card>제주 맑음</weather-card>
<weather-card>서울 흐림</weather-card>
<p>weather-card 는 아직 정의하지 않은 태그예요.</p>`,
      pick: ':not(:defined)',
    },
    see: ['state', 'host', 'not', 'js:custom-elements', 'html:idea-web-components'],
    kw: '정의된 요소 사용자 정의 요소 커스텀 엘리먼트 웹 컴포넌트 등록 깜빡임 FOUC whenDefined',
    mdn: 'Web/CSS/:defined',
  },
  {
    id: 'host', name: ':host · :host()', ko: '컴포넌트 자기 자신', cat: 'pseudo', lv: 3, kind: 'idea',
    easy: '웹 컴포넌트가 안에 따로 품은 작은 문서(그림자 DOM)의 CSS 에서, 그 컴포넌트 자신을 골라요. :host(.hot) 처럼 괄호를 쓰면 조건에 맞을 때만 골라요.',
    pro: '그림자 DOM 안에 둔 style 에서만 뜻이 있고, 바깥 문서의 CSS 에서는 아무것도 고르지 못해요. 그림자 DOM 안에서는 주인 요소의 태그나 클래스가 보이지 않는 것으로 쳐서, :host.hot 이 아니라 :host(.hot) 로 적어요. 바깥 문서가 같은 요소에 준 보통 선언이 :host 의 선언을 이기니, :host 에는 덮어써도 되는 기본 꾸밈을 적어요. 명시도는 :host 가 (0, 1, 0), :host(.hot) 이 (0, 2, 0)이에요.',
    tips: ['사용자 정의 요소는 처음에 인라인이라 :host { display: block; } 을 먼저 적어 두면 다루기 쉬워요.', '!important 를 붙인 선언끼리는 반대로 그림자 DOM 안의 것이 이겨요.', '바깥 조상에 따라 꾸미는 :host-context() 는 모든 브라우저가 지원하지는 않아요.'],
    code: `/* 바깥 문서의 규칙이 그림자 DOM 의 :host 를 이겨요 */
weather-card {
  border-color: #b3400a;
}`,
    html: `<weather-card class="hot">
  <template shadowrootmode="open">
    <style>
      :host {
        display: block;
        padding: 8px 12px;
        border: 2px solid #3451c6;
      }
      :host(.hot) {
        background: #ffd65a;
      }
    </style>
    <b>제주</b> 맑음, 18도
  </template>
</weather-card>
<p>class 의 hot 을 지우면 노란 바탕이 사라져요.</p>`,
    see: ['slotted', 'part', 'state', 'root', 'html:attr-shadowrootmode', 'js:shadow-dom'],
    kw: '호스트 그림자 돔 섀도 돔 shadow dom 웹 컴포넌트 컴포넌트 자신 host-context 섀도 루트',
    mdn: 'Web/CSS/:host',
  },
  {
    id: 'slotted', name: '::slotted()', ko: '슬롯에 넣은 요소', cat: 'pseudo', lv: 3, kind: 'idea',
    easy: '웹 컴포넌트의 그림자 DOM 안에서, 바깥에서 slot 자리에 넣어 준 요소를 골라 꾸며요.',
    pro: '그림자 DOM 안에 둔 style 에서만 써요. 괄호 안에는 p.warn 처럼 붙여 쓴 선택자 하나만 적을 수 있고, slot 에 바로 들어간 요소만 골라요. 그 요소의 안쪽 자식이나 글자는 고르지 못해요. 넣은 요소는 바깥 문서에 있어서 바깥 CSS 로도 꾸며지고, 둘이 부딪히면 바깥 문서의 보통 선언이 이겨요. 명시도는 가상 요소 하나에 괄호 안 선택자의 명시도를 더한 값이에요.',
    tips: ['::slotted(p span) 처럼 띄어쓴 선택자는 틀린 값이라 그 규칙이 통째로 무시돼요.', '넣은 요소의 안쪽까지 꾸미려면 바깥 문서의 CSS 에 적어요.', '넣은 요소는 slot 에게서 물려받으니, 글자색이나 글꼴은 slot 을 감싼 요소에 줘도 돼요.'],
    code: `/* 넣은 요소는 바깥 문서에 있어서 이 규칙도 들어요 */
weather-card p {
  margin: 4px 0;
  font-weight: 700;
}`,
    html: `<weather-card>
  <template shadowrootmode="open">
    <style>
      ::slotted(p) {
        padding: 2px 8px;
        background: #dbe1ff;
      }
      ::slotted(.warn) {
        background: #ffd65a;
      }
    </style>
    <b>오늘의 날씨</b>
    <slot></slot>
  </template>
  <p>서울은 흐려요.</p>
  <p class="warn">제주는 비가 와요.</p>
</weather-card>`,
    see: ['host', 'part', 'html:slot', 'html:attr-slot', 'js:shadow-dom', 'has-slotted'],
    kw: '슬롯 slot 넣은 요소 끼워 넣은 내용 그림자 돔 섀도 돔 웹 컴포넌트 light dom',
    mdn: 'Web/CSS/::slotted',
  },
  {
    id: 'part', name: '::part()', ko: '바깥에 열어 둔 부품', cat: 'pseudo', lv: 3, since: 2020, kind: 'idea',
    easy: '웹 컴포넌트가 part 속성으로 이름을 붙여 열어 둔 안쪽 요소를, 바깥 문서의 CSS 에서 골라 꾸며요.',
    pro: '그림자 DOM 안의 요소는 바깥 선택자로 고를 수 없지만, part="city" 처럼 이름을 붙이면 weather-card::part(city) 로 꾸밀 수 있어요. 컴포넌트가 꾸며도 되는 부품만 골라 여는 셈이에요. 뒤에 :hover 같은 상태는 붙일 수 있지만, :first-child 같은 자리 선택자나 자손 선택자는 이을 수 없어요. 바깥에서 준 보통 선언이 그림자 DOM 안의 꾸밈을 이겨요.',
    tips: ['part 속성에는 part="sky temp" 처럼 이름을 여럿 적을 수 있어요.', '안쪽 컴포넌트의 부품을 한 번 더 바깥으로 보이려면 exportparts 속성으로 넘겨줘요.', 'part 가 없는 안쪽 요소에는 물려받는 속성과 사용자 정의 속성만 스며들어요.'],
    code: `weather-card::part(city) {
  color: #b3400a;
  font-size: 22px;
}
weather-card::part(temp) {
  font-weight: 700;
}

/* part 가 없는 안쪽 요소는 이렇게 고를 수 없어요 */
weather-card b {
  text-decoration: underline;
}`,
    html: `<weather-card>
  <template shadowrootmode="open">
    <style>
      b {
        color: #3451c6;
      }
    </style>
    <b part="city">제주</b>
    <span part="sky temp">맑음, 18도</span>
    <b>바람 조금</b>
  </template>
</weather-card>`,
    see: ['host', 'slotted', 'hover', 'html:attr-part', 'js:shadow-dom'],
    kw: '파트 part exportparts 부품 그림자 돔 섀도 돔 웹 컴포넌트 바깥에서 꾸미기 shadow parts',
    mdn: 'Web/CSS/::part',
  },
  {
    id: 'cue', name: '::cue', ko: '자막 꾸미기', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: '영상의 자막 글자를 꾸며요. track 요소로 붙인 자막의 색과 바탕을 바꿀 때 써요.',
    pro: 'video 에 track 으로 붙인 WebVTT 자막의 글줄(cue)에 생기는 가상 요소예요. ::cue(b) 처럼 괄호를 쓰면 자막 안의 b 나 클래스를 단 부분만 골라요. color, background, font, text-shadow, opacity, outline 처럼 글자에 쓰는 속성만 먹고, margin 이나 padding 은 듣지 않아요. 무대의 영상을 재생하면 자막이 그 색으로 나와요. 사파리는 자막 메뉴에서 한국어를 골라야 보여요.',
    tips: ['자막의 자리와 줄 맞춤은 CSS 가 아니라 WebVTT 파일의 줄마다 붙이는 설정(line, position, align)으로 정해요.', '자막 바탕은 영상 위에서도 잘 읽히게 반쯤 비치는 어두운 색을 많이 써요. 맥의 크롬은 컴퓨터의 자막 설정이 앞서서 이 바탕이 안 나올 수 있어요.', '말하는 사람을 <v 가람> 으로 적은 자막은 ::cue(v[voice="가람"]) 처럼 사람마다 색을 줘요. 파이어폭스는 괄호를 쓴 ::cue() 를 아직 몰라요.'],
    sel: {
      html: `<p>재생을 눌러 보세요. 자막에 색이 칠해져요.</p>
<video controls muted width="288" height="180" src="jeju.mp4">
  <track kind="captions" src="jeju-ko.vtt" srclang="ko" label="한국어"
    default>
</video>`,
      pick: 'video::cue',
      decl: 'font-size: 18px; color: #ffd65a; background: rgb(22 32 94 / 80%)',
    },
    see: ['html:track', 'html:video', 'html:attr-kind', 'text-shadow', 'selection', 'past-future'],
    kw: '자막 캡션 서브타이틀 WebVTT vtt 비디오 자막 색 cue 큐',
    mdn: 'Web/CSS/::cue',
  },
  {
    id: 'target-text', name: '::target-text', ko: '주소로 찾아간 글자', cat: 'pseudo', lv: 3, kind: 'sel', since: 2024,
    easy: '주소 끝에 #:~:text= 와 찾을 글을 붙여 페이지를 열면, 브라우저가 그 글로 굴러가서 칠해 줘요. 그 칠한 글자를 꾸며요.',
    pro: '글 조각 주소(text fragment)로 찾아간 글자에 생기는 가상 요소예요. jeju.html#:~:text=우산 처럼 열면 브라우저가 처음 나오는 ‘우산’으로 굴러가서 칠해요. color, background-color, text-decoration, text-shadow 처럼 글자에 쓰는 속성만 먹어요. 무대는 주소와 이어지지 않아서 칠해지는 것이 없어요.',
    tips: ['주소가 가리키는 요소 전체를 꾸미는 :target 과 달리, 찾아간 글자만 칠해요.', 'text=첫말,끝말 처럼 쉼표로 나누면 두 말 사이의 글 전체를 골라요.', '#:~: 뒤의 글은 찾는 데만 쓰이고 location.hash 에는 보이지 않아요.'],
    sel: {
      html: `<p>무대는 주소와 이어지지 않아서 칠해지지 않아요.</p>
<p class="memo">제주는 비가 와요. 우산을 챙겨요.</p>
<p><code>jeju.html#:~:text=우산</code></p>`,
      pick: '.memo::target-text',
      decl: 'background: #ffd65a; color: #16205e',
    },
    see: ['target', 'selection', 'link', 'html:a', 'js:location', 'highlight'],
    kw: '글 조각 텍스트 프래그먼트 text fragment 하이라이트 찾아간 글자 공유 링크 scroll to text',
    mdn: 'Web/CSS/::target-text',
  },
] satisfies CssEntry[]

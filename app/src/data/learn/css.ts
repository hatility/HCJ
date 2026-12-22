// CSS 배우기: 첫 규칙부터 스스로 움직이기까지 열다섯 단계 (여행 기록과 날씨 카드를 조금씩 꾸며 가요)
import type { Lesson } from '../../types'

export default [
  {
    id: 'css-01',
    title: '첫 규칙',
    goal: '선택자로 요소를 골라 글자색을 바꿀 수 있어요.',
    body: [
      'CSS 는 HTML 이 어떻게 보일지 정해요. 규칙 하나는 `선택자 { 속성: 값; }` 꼴이에요.',
      '`h1 { color: tomato; }` 는 모든 h1 의 글자색을 토마토색으로 바꿔요. 여기서 `h1` 은 선택자, `color` 는 속성, `tomato` 는 값이에요.',
      '`속성: 값;` 한 줄을 선언이라고 해요. 속성 뒤에는 쌍점(:)을, 값 뒤에는 쌍반점(;)을 찍어요.',
      '색은 `red` 같은 영어 이름이나 `#3451c6` 같은 코드로 적어요. 코드는 # 뒤에 빨강, 초록, 파랑의 양을 두 자리씩 이어 적어요.',
    ],
    start: {
      html: `<h1>나의 여행 기록</h1>
<p>다음 달에 제주로 떠나요.</p>`,
      css: `h1 {
  color: black;
}
`,
    },
    edit: ['css'],
    steps: [
      { text: 'h1 의 글자색 black 을 다른 색 이름으로 바꿔 보세요.', check: "css('h1', 'color') !== 'rgb(0, 0, 0)'", hint: 'tomato, crimson, royalblue 처럼 영어 색 이름을 적어요.' },
      { text: 'p 를 고르는 규칙을 새로 만들어 글자색을 바꿔 보세요.', check: "css('p', 'color') !== 'rgb(0, 0, 0)'", hint: 'h1 규칙 아래에 p { color: gray; } 처럼 적어요.' },
      { text: '색 하나를 # 으로 시작하는 코드로 적어 보세요.', check: "/:\\s*#([0-9a-f]{3}|[0-9a-f]{6})\\b/i.test(src.css)", hint: '#3451c6 은 파랑, #b3400a 는 주황이에요.' },
    ],
    answer: {
      css: `h1 {
  color: tomato;
}

p {
  color: #3451c6;
}
`,
    },
    see: ['css:idea-rule', 'css:color', 'css:sel-type', 'css:val-color-names', 'css:val-hex'],
  },
  {
    id: 'css-02',
    title: 'class 로 고르기',
    goal: 'class 를 붙인 요소만 골라 꾸밀 수 있어요.',
    body: [
      '`p` 처럼 태그 이름으로 고르면 그 태그가 모두 바뀌어요. 몇 개만 고르려면 HTML 에서 요소에 class 로 이름표를 붙여요.',
      'HTML 에는 `class="sunny"` 처럼 점 없이 적어요. CSS 에서는 `.sunny` 처럼 이름 앞에 점을 찍고, 이것을 클래스 선택자라고 해요.',
      '같은 class 를 여러 요소에 붙일 수 있어요. `class="sunny hot"` 처럼 띄어 쓰면 한 요소에 이름을 여럿 붙일 수도 있어요.',
      '이름은 보통 영어 소문자와 하이픈(-)으로 지어요. 대문자와 소문자를 가려서 `.Sunny` 와 `.sunny` 는 다른 이름이에요.',
    ],
    start: {
      html: `<h1>오늘의 날씨</h1>
<p class="sunny">서울 맑음</p>
<p>부산 흐림</p>
<p>제주 맑음</p>
<p>강릉 눈</p>
<p>전주 비</p>`,
      css: `.sunny {
  color: #b3400a;
}
`,
    },
    edit: ['css', 'html'],
    steps: [
      { text: 'HTML 칸에서 제주의 p 태그에도 class="sunny" 를 붙여 보세요.', check: "$$('.sunny').length >= 2", hint: '<p class="sunny">제주 맑음</p> 처럼 여는 태그 안에 적어요.' },
      { text: '강릉의 p 태그에는 class="snow" 를 붙여 보세요.', check: "!!$('.snow')", hint: '따옴표 안의 이름이 snow 인지, 따옴표를 닫았는지 봐요.' },
      { text: 'CSS 칸에 .snow 규칙을 새로 써서 글자색을 바꿔 보세요.', check: "/\\.snow\\s*[{,]/.test(src.css) && css('.snow', 'color') !== 'rgb(0, 0, 0)'", hint: '.sunny 규칙을 본떠 .snow { color: #3451c6; } 처럼 적어요.' },
    ],
    answer: {
      css: `.sunny {
  color: #b3400a;
}

.snow {
  color: #3451c6;
}
`,
      html: `<h1>오늘의 날씨</h1>
<p class="sunny">서울 맑음</p>
<p>부산 흐림</p>
<p class="sunny">제주 맑음</p>
<p class="snow">강릉 눈</p>
<p>전주 비</p>`,
    },
    see: ['css:sel-class', 'html:attr-class', 'css:sel-type', 'css:sel-id', 'css:sel-compound'],
  },
  {
    id: 'css-03',
    title: '글자 꾸미기',
    goal: '글자의 크기, 굵기, 줄 높이를 바꿀 수 있어요.',
    body: [
      '글자는 세 가지를 자주 바꿔요. `font-size` 는 크기, `font-weight` 는 굵기, `line-height` 는 줄 높이예요.',
      '크기는 `18px` 처럼 픽셀(px)로 적어요. 픽셀은 화면의 아주 작은 점 하나예요. 브라우저의 기본 글자 크기는 보통 16px 이에요.',
      '굵기는 `bold` 나 `700` 처럼 적어요. 숫자로 적을 때는 400 이 보통 굵기, 700 이 `bold` 와 같아요.',
      '줄 높이는 `1.6` 처럼 단위 없이 적으면 글자 크기의 1.6배가 돼요. 긴 글은 1.5 에서 1.8 사이가 읽기 편해요.',
    ],
    start: {
      html: `<h1>제주 여행</h1>
<p class="note">
  비행기에서 내리자 바람이 시원했어요. 바닷가를 따라 한참 걸었어요.
  저녁에는 하늘이 붉게 물들었어요.
</p>
<p class="cost">여행 경비 120000원</p>`,
      css: `.note {
  font-size: 16px;
}

.cost {
  color: #b3400a;
}
`,
    },
    edit: ['css'],
    steps: [
      { text: '.note 의 글자를 16px 보다 크게 키워 보세요.', check: "parseFloat(css('.note', 'font-size')) > 16", hint: 'font-size: 16px 의 숫자를 18 이나 20 으로 바꿔요.' },
      { text: '.note 에 line-height 를 넣어 줄 사이를 넓혀 보세요.', check: "parseFloat(css('.note', 'line-height')) > parseFloat(css('.note', 'font-size')) * 1.25", hint: '.note 규칙에 line-height: 1.6; 처럼 단위 없이 적어요.' },
      { text: '.cost 의 글자를 굵게 해 보세요.', check: "parseFloat(css('.cost', 'font-weight')) >= 600", hint: 'font-weight: bold; 나 font-weight: 700; 을 적어요.' },
    ],
    answer: {
      css: `.note {
  font-size: 18px;
  line-height: 1.6;
}

.cost {
  color: #b3400a;
  font-weight: 700;
}
`,
    },
    see: ['css:font-size', 'css:font-weight', 'css:line-height', 'css:unit-px', 'css:font-family'],
  },
  {
    id: 'css-04',
    title: '배경과 모서리',
    goal: '상자에 배경색을 칠하고 모서리를 둥글게 깎을 수 있어요.',
    body: [
      '`background-color` 는 상자의 뒤를 색으로 채워요. 글자색을 정하는 `color` 와 짝을 지어 자주 써요.',
      '`border-radius` 는 모서리를 둥글게 깎아요. `12px` 이면 반지름이 12px 인 곡선으로 깎고, 값이 클수록 더 둥글어요.',
      '`999px` 처럼 아주 큰 값을 주면 짧은 쪽 양 끝이 반원이 되어 알약 모양이 돼요. 꼬리표나 단추에 자주 써요.',
      '글자색과 배경색은 차이가 커야 잘 읽혀요. 흰 바탕에 흰 글자는 보이지 않아요.',
    ],
    start: {
      html: `<p>오늘의 날씨 <span class="tag">맑음</span></p>
<div class="card">
  <h2>서울</h2>
  <p>낮 기온은 18도, 바람이 조금 불어요.</p>
</div>`,
      css: `.card {
  padding: 16px;
}

.tag {
  padding: 2px 10px;
  color: white;
}
`,
    },
    edit: ['css'],
    steps: [
      { text: '.card 에 배경색을 칠해 보세요.', check: "css('.card', 'background-color') !== 'rgba(0, 0, 0, 0)'", hint: '.card 규칙에 background-color: #dbe1ff; 처럼 적어요.' },
      { text: '.card 의 모서리를 둥글게 깎아 보세요.', check: "['top-left', 'top-right', 'bottom-right', 'bottom-left'].some((c) => parseFloat(css('.card', 'border-' + c + '-radius')) > 0)", hint: '.card 규칙에 border-radius: 12px; 를 더해요.' },
      { text: '.tag 에 배경색을 칠해서 흰 글자가 보이게 해 보세요.', check: "!['rgba(0, 0, 0, 0)', 'rgb(255, 255, 255)'].includes(css('.tag', 'background-color'))", hint: '흰 글자가 잘 보이게 #3451c6 같은 진한 색을 골라요.' },
      { text: '.tag 의 모서리를 크게 깎아 알약 모양으로 만들어 보세요.', check: "parseFloat(css('.tag', 'border-top-left-radius')) >= 10", hint: '.tag 규칙에 border-radius: 999px; 를 적어요.' },
    ],
    answer: {
      css: `.card {
  padding: 16px;
  background-color: #dbe1ff;
  border-radius: 12px;
}

.tag {
  padding: 2px 10px;
  color: white;
  background-color: #3451c6;
  border-radius: 999px;
}
`,
    },
    see: ['css:background-color', 'css:border-radius', 'css:color', 'css:background', 'css:padding'],
  },
  {
    id: 'css-05',
    title: '상자의 네 겹',
    goal: 'padding, border, margin 으로 상자의 안팎을 띄울 수 있어요.',
    body: [
      '모든 요소는 네 겹으로 된 상자예요. 안에서부터 내용, 안쪽 여백(`padding`), 테두리(`border`), 바깥 여백(`margin`) 순서예요.',
      '`padding` 은 테두리 안쪽을 띄워요. 배경색은 여백까지 칠해지고, 여백만큼 상자가 커져요. `margin` 은 테두리 바깥을 띄워 옆의 상자를 밀어내고, 배경색이 칠해지지 않아요.',
      '`border: 2px solid #3451c6` 처럼 굵기, 모양, 색을 한 번에 적어요. 모양은 실선 `solid`, 끊어진 선 `dashed`, 점선 `dotted` 를 자주 써요.',
      '값을 하나만 적으면 네 쪽이 모두 같아요. `8px 16px` 처럼 둘을 적으면 위아래가 8px, 왼쪽과 오른쪽이 16px 이에요.',
    ],
    start: {
      html: `<div class="card">서울 맑음 18도</div>
<div class="card">부산 흐림 15도</div>
<div class="card">제주 비 16도</div>`,
      css: `.card {
  background-color: #dbe1ff;
}
`,
    },
    edit: ['css'],
    steps: [
      { text: '.card 에 padding 을 넣어 글자와 가장자리 사이를 띄워 보세요.', check: "['top', 'right', 'bottom', 'left'].some((s) => parseFloat(css('.card', 'padding-' + s)) > 0)", hint: '.card 규칙에 padding: 12px 16px; 처럼 적어요.' },
      { text: '.card 에 테두리를 그려 보세요.', check: "['top', 'right', 'bottom', 'left'].some((s) => parseFloat(css('.card', 'border-' + s + '-width')) > 0)", hint: 'border: 2px solid #3451c6; 처럼 굵기, 모양, 색을 같이 적어요. 모양이 빠지면 선이 안 보여요.' },
      { text: '.card 에 margin 을 넣어 카드끼리 떨어지게 해 보세요.', check: "['top', 'bottom'].some((s) => parseFloat(css('.card', 'margin-' + s)) > 0)", hint: 'margin-bottom: 12px; 나 margin: 12px 0; 을 적어요.' },
    ],
    answer: {
      css: `.card {
  background-color: #dbe1ff;
  padding: 12px 16px;
  border: 2px solid #3451c6;
  margin-bottom: 12px;
}
`,
    },
    see: ['css:idea-box-model', 'css:padding', 'css:border', 'css:margin', 'css:box-sizing'],
  },
  {
    id: 'css-06',
    title: '크기와 가운데',
    goal: '상자의 너비를 정하고 가운데에 놓을 수 있어요.',
    body: [
      '`width` 는 너비, `height` 는 높이를 정해요. `300px` 처럼 딱 정할 수도 있고, `100%` 처럼 부모 상자를 기준으로 정할 수도 있어요.',
      '`max-width` 는 이보다 넓어지지 말라는 뜻이에요. 화면이 넓으면 그 값에서 멈추고, 좁으면 같이 줄어들어서 휴대폰에서도 넘치지 않아요.',
      '부모보다 좁은 블록 상자는 `margin: 0 auto` 로 가운데에 놓아요. 위아래는 0, 왼쪽과 오른쪽은 `auto` 라서 남는 자리를 양쪽이 똑같이 나눠 가져요.',
    ],
    start: {
      html: `<div class="card">
  <img src="mountain.svg" alt="산과 해">
  <p>강릉에서 맞은 아침이에요. 산 너머로 해가 떠올랐어요.</p>
</div>`,
      css: `.card {
  padding: 16px;
  background-color: #dbe1ff;
  border-radius: 12px;
}
`,
    },
    edit: ['css'],
    steps: [
      { text: '그림(img)에 width: 100% 를 줘서 카드 너비에 꽉 차게 해 보세요.', check: "Math.abs($('img').offsetWidth - ($('.card').clientWidth - parseFloat(css('.card', 'padding-left')) - parseFloat(css('.card', 'padding-right')))) < 2", hint: 'img { width: 100%; } 규칙을 새로 써요.' },
      { text: '.card 에 max-width 를 줘서 너무 넓어지지 않게 해 보세요.', check: "parseFloat(css('.card', 'max-width')) > 0", hint: '.card 규칙에 max-width: 320px; 처럼 적어요.' },
      { text: 'margin: 0 auto 로 카드를 가운데에 놓아 보세요.', check: "/margin[^:;{}]*:[^;{}]*\\bauto\\b/.test(src.css) && Math.abs(parseFloat(css('.card', 'margin-left')) - parseFloat(css('.card', 'margin-right'))) < 1", hint: '.card 규칙에 margin: 0 auto; 를 더해요. 너비가 정해져 있어야 가운데로 가요.' },
    ],
    answer: {
      css: `.card {
  max-width: 320px;
  margin: 0 auto;
  padding: 16px;
  background-color: #dbe1ff;
  border-radius: 12px;
}

img {
  width: 100%;
}
`,
    },
    see: ['css:width', 'css:max-width', 'css:margin', 'css:val-auto', 'css:unit-percent'],
  },
  {
    id: 'css-07',
    title: '나란히 놓기',
    goal: 'display: flex 와 gap 으로 상자를 가로로 늘어놓을 수 있어요.',
    body: [
      '블록 상자는 줄 전체를 차지해서 위에서 아래로 쌓여요. 부모에 `display: flex` 를 주면 안의 상자들이 가로로 나란히 늘어서요.',
      '`display: flex` 를 준 부모를 플렉스 컨테이너, 그 안의 상자를 플렉스 아이템이라고 해요. 늘어놓을 상자가 아니라 **부모**에 적어요.',
      '`gap` 은 아이템 사이의 틈을 정해요. 맨 앞과 맨 끝에는 틈이 생기지 않아서 `margin` 으로 띄우는 것보다 편해요.',
      '아이템이 한 줄에 다 들어가지 않으면 `flex-wrap: wrap` 으로 다음 줄로 넘겨요. 기본값 `nowrap` 은 줄을 바꾸지 않아요.',
    ],
    start: {
      html: `<div class="list">
  <div class="item">우산</div>
  <div class="item">충전기</div>
  <div class="item">물병</div>
  <div class="item">지도</div>
  <div class="item">모자</div>
</div>`,
      css: `.list {
  padding: 12px;
  background-color: #eef0ff;
}

.item {
  padding: 8px 14px;
  background-color: #3451c6;
  color: white;
  border-radius: 8px;
}
`,
    },
    edit: ['css'],
    steps: [
      { text: '.list 에 display: flex 를 넣어 준비물을 가로로 늘어놓아 보세요.', check: "['flex', 'inline-flex'].includes(css('.list', 'display'))", hint: '.item 이 아니라 부모인 .list 에 적어요.' },
      { text: 'gap 으로 상자 사이를 띄워 보세요.', check: "parseFloat(css('.list', 'column-gap')) > 0", hint: '.list 규칙에 gap: 8px; 를 더해요.' },
      { text: 'flex-wrap: wrap 을 넣어 좁은 화면에서는 다음 줄로 넘어가게 해 보세요.', check: "css('.list', 'flex-wrap') === 'wrap'", hint: '.list 규칙에 적어요. 실행 화면이 넓으면 다섯 개가 한 줄에 다 들어가서 달라 보이지 않을 수 있어요.' },
    ],
    answer: {
      css: `.list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px;
  background-color: #eef0ff;
}

.item {
  padding: 8px 14px;
  background-color: #3451c6;
  color: white;
  border-radius: 8px;
}
`,
    },
    see: ['css:display', 'css:gap', 'css:flex-wrap', 'css:flex-direction', 'css:justify-content'],
  },
  {
    id: 'css-08',
    title: '가운데 맞추기',
    goal: 'justify-content 와 align-items 로 아이템을 가운데에 놓을 수 있어요.',
    body: [
      '플렉스 아이템은 두 방향으로 맞춰요. 늘어선 방향(가로)은 `justify-content` 가 맡아요. 그와 직각인 방향(세로)은 `align-items` 가 맡아요.',
      '`justify-content: center` 는 가운데로 모아요. `space-between` 은 양 끝에 붙이고 사이를 똑같이 벌리고, `flex-end` 는 끝으로 모아요.',
      '`align-items` 를 적지 않으면 아이템이 위아래로 늘어나 부모의 높이를 꽉 채워요. `center` 를 주면 늘어나지 않고 세로 가운데에 놓여요.',
      '둘 다 `center` 로 주면 상자의 한가운데에 놓여요. 무언가를 가운데에 놓을 때 가장 많이 쓰는 짝이에요.',
    ],
    start: {
      html: `<header class="bar">
  <strong>나의 여행 기록</strong>
  <button>새 기록</button>
</header>
<div class="hero">
  <p>내일은 비가 와요.</p>
</div>`,
      css: `.bar {
  display: flex;
  height: 64px;
  padding: 0 16px;
  background-color: #dbe1ff;
}

.hero {
  display: flex;
  height: 160px;
  background-color: #ffd65a;
}
`,
    },
    edit: ['css'],
    steps: [
      { text: '.bar 의 justify-content 에 space-between 을 넣어 양 끝으로 벌려 보세요.', check: "css('.bar', 'justify-content') === 'space-between'", hint: '.bar 규칙 안에 한 줄을 더해요.' },
      { text: '.bar 에 align-items: center 를 넣어 세로 가운데에 맞춰 보세요.', check: "css('.bar', 'align-items') === 'center'", hint: '위아래로 늘어나 있던 단추가 제 높이로 줄어들어요.' },
      { text: '.hero 의 글을 가로세로 모두 한가운데에 놓아 보세요.', check: "(() => { const a = $('.hero').getBoundingClientRect(), b = $('.hero p').getBoundingClientRect(); return Math.abs(a.left + a.right - b.left - b.right) < 4 && Math.abs(a.top + a.bottom - b.top - b.bottom) < 4 })()", hint: '.hero 규칙에 justify-content 와 align-items 를 둘 다 center 로 적어요.' },
    ],
    answer: {
      css: `.bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 64px;
  padding: 0 16px;
  background-color: #dbe1ff;
}

.hero {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 160px;
  background-color: #ffd65a;
}
`,
    },
    see: ['css:justify-content', 'css:align-items', 'css:display', 'css:flex-direction', 'css:place-items'],
  },
  {
    id: 'css-09',
    title: '마우스를 올리면',
    goal: ':hover 와 transition 으로 마우스에 답하는 단추를 만들 수 있어요.',
    body: [
      '`:hover` 는 마우스가 요소 위에 있는 동안만 규칙을 써요. `.btn:hover` 처럼 선택자 뒤에 붙이고, 이런 것을 가상 클래스라고 해요.',
      '그냥 바꾸면 색이 한순간에 뚝 바뀌어요. 평소 규칙에 `transition: background-color 0.3s` 를 적어 두면 0.3초 동안 이어져요.',
      '`transition` 은 `:hover` 가 아니라 평소 규칙에 적어요. 그래야 마우스를 올릴 때와 뗄 때 모두 부드러워요.',
      '`transform: translateY(-2px)` 는 요소를 위로 2px 옮겨 그려요. 자리는 그대로라서 옆의 요소를 밀어내지 않아요.',
    ],
    start: {
      html: `<button class="btn">내일 날씨 보기</button>`,
      css: `.btn {
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  background-color: #3451c6;
  color: white;
  font-size: 16px;
  cursor: pointer;
}
`,
    },
    edit: ['css'],
    steps: [
      { text: '.btn:hover 규칙을 만들어 마우스를 올리면 배경색이 바뀌게 해 보세요.', check: "/:hover[^{]*[{][^}]*\\b(background|color)/.test(src.css)", hint: '.btn:hover { background-color: #b3400a; } 처럼 적어요.' },
      { text: '.btn 에 transition 을 넣어 색이 부드럽게 바뀌게 해 보세요.', check: "css('.btn', 'transition-duration').split(',').some((t) => parseFloat(t) > 0)", hint: '.btn 규칙에 transition: background-color 0.3s; 를 더해요.' },
      { text: ':hover 일 때 transform: translateY(-2px) 로 단추가 살짝 떠오르게 해 보세요.', check: "/:hover[^{]*[{][^}]*\\b(transform|translate)\\s*:/.test(src.css)", hint: '떠오를 때도 부드럽게 하려면 transition 에 transform 0.3s 를 쉼표로 이어 적어요.' },
    ],
    answer: {
      css: `.btn {
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  background-color: #3451c6;
  color: white;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s, transform 0.3s;
}

.btn:hover {
  background-color: #b3400a;
  transform: translateY(-2px);
}
`,
    },
    see: ['css:hover', 'css:transition', 'css:transform', 'css:cursor', 'css:transition-duration'],
  },
  {
    id: 'css-10',
    title: '화면 너비에 맞추기',
    goal: '@media 로 화면 너비에 따라 모양을 바꿀 수 있어요.',
    body: [
      '`@media` 는 조건이 맞을 때만 안에 든 규칙을 써요. 화면 너비에 따라 모양이 바뀌는 페이지를 반응형이라고 해요.',
      '`@media (min-width: 500px) { … }` 는 화면 너비가 500px 이상일 때만 써요. 중괄호 안에는 평소처럼 규칙을 적어요.',
      '좁은 화면에 맞는 규칙을 먼저 쓰고, 넓은 화면에서 바꿀 것만 `@media` 안에 덧붙여요. 이렇게 하면 휴대폰에서도 깨지지 않아요.',
      '여기서 화면은 실행 화면을 말해요. 실행 화면이 500px 보다 좁으면 바뀐 모습이 보이지 않으니 숫자를 줄여서 확인해 보세요.',
    ],
    start: {
      html: `<h1>오늘의 날씨</h1>
<div class="cities">
  <div class="city">서울 맑음 18도</div>
  <div class="city">부산 흐림 15도</div>
  <div class="city">제주 비 16도</div>
</div>`,
      css: `h1 {
  font-size: 24px;
}

.cities {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.city {
  padding: 16px;
  background-color: #dbe1ff;
  border-radius: 8px;
}
`,
    },
    edit: ['css'],
    steps: [
      { text: 'CSS 칸 맨 아래에 @media (min-width: 500px) 규칙을 만들어 보세요.', check: "/@media[^{]*\\(\\s*((min|max)-)?width\\b/.test(src.css)", hint: '@media (min-width: 500px) { } 를 적고 중괄호의 짝이 맞는지 봐요.' },
      { text: '그 안에서 .cities 의 flex-direction 을 row 로 바꿔 가로로 늘어놓아 보세요.', check: "/@media[^{]*[{][\\s\\S]*flex-(direction|flow)\\s*:\\s*row/.test(src.css)", hint: '@media 의 중괄호 안에 .cities { flex-direction: row; } 를 적어요.' },
      { text: '같은 @media 안에서 h1 의 글자도 크게 키워 보세요.', check: "/@media[^{]*[{][\\s\\S]*font-size/.test(src.css)", hint: '한 @media 안에 규칙을 몇 개든 같이 넣을 수 있어요.' },
    ],
    answer: {
      css: `h1 {
  font-size: 24px;
}

.cities {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.city {
  padding: 16px;
  background-color: #dbe1ff;
  border-radius: 8px;
}

@media (min-width: 500px) {
  .cities {
    flex-direction: row;
  }

  h1 {
    font-size: 32px;
  }
}
`,
    },
    see: ['css:at-media', 'css:mq-width', 'css:idea-responsive', 'css:flex-direction', 'css:font-size'],
  },
  {
    id: 'css-11',
    title: '격자로 놓기',
    goal: 'display: grid 로 상자를 가로세로 칸에 맞춰 놓을 수 있어요.',
    body: [
      '`display: flex` 는 한 줄로 늘어놓아요. 가로와 세로를 함께 맞춰 바둑판처럼 놓으려면 부모에 `display: grid` 를 줘요. 이런 배치를 격자(그리드)라고 해요.',
      '`grid-template-columns` 는 세로 칸을 몇 개, 얼마나 넓게 둘지 정해요. `1fr 1fr 1fr` 은 너비가 같은 세 칸이에요. `fr` 은 남는 자리를 나눠 갖는 몫이에요.',
      '같은 값이 이어지면 `repeat(3, 1fr)` 로 줄여 적어요. 아이템은 왼쪽 위부터 차례로 칸을 채우고, 한 줄이 차면 다음 줄로 넘어가요.',
      '`gap` 은 플렉스에서처럼 칸 사이의 틈을 정해요. 아이템에 `grid-column: span 2` 를 주면 그 아이템만 두 칸을 차지해요.',
    ],
    start: {
      html: `<h1>오늘의 날씨</h1>
<div class="cities">
  <div class="city wide">서울 맑음 18도</div>
  <div class="city">부산 흐림 15도</div>
  <div class="city">제주 비 16도</div>
  <div class="city">강릉 눈 -3도</div>
  <div class="city">전주 맑음 12도</div>
</div>`,
      css: `.cities {
  padding: 12px;
  background-color: #eef0ff;
}

.city {
  padding: 16px;
  background-color: #dbe1ff;
  border-radius: 8px;
}
`,
    },
    edit: ['css'],
    steps: [
      { text: '.cities 에 display: grid 를 넣어 보세요.', check: "['grid', 'inline-grid'].includes(css('.cities', 'display'))", hint: '.city 가 아니라 부모인 .cities 에 적어요. 아직은 모습이 달라지지 않아요.' },
      { text: 'grid-template-columns 로 칸을 셋으로 나눠 보세요.', check: "new Set($$('.city').map((e) => Math.round(e.getBoundingClientRect().left))).size === 3", hint: '.cities 규칙에 grid-template-columns: repeat(3, 1fr); 를 적어요.' },
      { text: 'gap 으로 칸 사이를 띄워 보세요.', check: "parseFloat(css('.cities', 'column-gap')) > 0", hint: '.cities 규칙에 gap: 8px; 를 더해요.' },
      { text: '.wide 규칙을 새로 써서 서울 카드가 두 칸을 차지하게 해 보세요.', check: "$('.wide').offsetWidth > $$('.city')[1].offsetWidth * 1.5", hint: '.wide { grid-column: span 2; } 를 적어요.' },
    ],
    answer: {
      css: `.cities {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  padding: 12px;
  background-color: #eef0ff;
}

.city {
  padding: 16px;
  background-color: #dbe1ff;
  border-radius: 8px;
}

.wide {
  grid-column: span 2;
}
`,
    },
    see: ['css:grid-template-columns', 'css:unit-fr', 'css:fn-repeat', 'css:gap', 'css:grid-column'],
  },
  {
    id: 'css-12',
    title: '자리 잡기',
    goal: 'position 으로 요소를 부모의 구석에 띄워 놓을 수 있어요.',
    body: [
      '요소는 보통 적힌 차례대로 놓여요. `position` 을 쓰면 그 흐름에서 꺼내 원하는 자리에 놓을 수 있어요.',
      '`position: absolute` 를 준 요소는 흐름에서 빠져 다른 요소 위에 떠요. 자리는 `top`, `right`, `bottom`, `left` 로 정해요. `top: 12px` 은 위에서 12px 떨어진 곳이에요.',
      '기준은 `position` 을 준 가장 가까운 조상이에요. 그래서 기준으로 삼을 부모에 `position: relative` 를 적어요. `relative` 만 적으면 부모의 자리는 바뀌지 않아요.',
      '그런 조상이 없으면 페이지의 맨 위를 기준으로 삼아서 엉뚱한 곳으로 가요. 꼬리표가 카드 밖으로 나가면 부모부터 살펴봐요.',
    ],
    start: {
      html: `<h1>오늘의 날씨</h1>
<div class="card">
  <span class="badge">비</span>
  <h2>제주</h2>
  <p>내일은 비가 와요. 우산을 챙겨요.</p>
</div>`,
      css: `.card {
  padding: 16px;
  background-color: #dbe1ff;
  border-radius: 12px;
}

.badge {
  padding: 2px 10px;
  background-color: #3451c6;
  color: white;
  border-radius: 999px;
}
`,
    },
    edit: ['css'],
    steps: [
      { text: '.card 에 position: relative 를 넣어 꼬리표의 기준으로 삼아 보세요.', check: "css('.card', 'position') === 'relative'", hint: '.card 규칙 안에 한 줄을 더해요. 아직은 모습이 달라지지 않아요.' },
      { text: '.badge 에 position: absolute 를 넣어 흐름에서 꺼내 보세요.', check: "css('.badge', 'position') === 'absolute'", hint: '.badge 규칙 안에 position: absolute; 를 적어요.' },
      { text: '.badge 에 top 과 right 를 12px 로 줘서 카드의 오른쪽 위 구석에 놓아 보세요.', check: "(() => { const a = $('.card').getBoundingClientRect(), b = $('.badge').getBoundingClientRect(); return css('.badge', 'position') === 'absolute' && Math.abs(a.right - b.right) < 40 && b.top - a.top >= 0 && b.top - a.top < 40 })()", hint: '.badge 규칙에 top: 12px; 와 right: 12px; 를 한 줄씩 적어요. 카드 밖으로 나가면 .card 의 position 을 봐요.' },
    ],
    answer: {
      css: `.card {
  position: relative;
  padding: 16px;
  background-color: #dbe1ff;
  border-radius: 12px;
}

.badge {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 2px 10px;
  background-color: #3451c6;
  color: white;
  border-radius: 999px;
}
`,
    },
    see: ['css:position', 'css:top', 'css:inset', 'css:z-index', 'css:idea-containing-block'],
  },
  {
    id: 'css-13',
    title: '그림자 넣기',
    goal: 'box-shadow 로 상자가 살짝 떠 있는 것처럼 보이게 할 수 있어요.',
    body: [
      '`box-shadow` 는 상자 뒤에 그림자를 깔아요. 카드가 바닥에서 살짝 떠 있는 것처럼 보여요.',
      '`box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2)` 처럼 적어요. 차례로 오른쪽으로 옮길 거리, 아래로 옮길 거리, 번지는 정도, 색이에요.',
      '색은 `rgba(0, 0, 0, 0.2)` 같은 옅은 검정이 자연스러워요. 마지막 숫자는 진하기예요. 0 은 투명, 1 은 조금도 비치지 않는 색이에요.',
      '그림자는 자리를 차지하지 않아서 옆의 요소를 밀어내지 않아요. 글자의 그림자는 `text-shadow` 로 넣고, 값을 적는 차례는 같아요.',
    ],
    start: {
      html: `<div class="hero">
  <h1>강릉 여행</h1>
  <div class="card">
    <h2>오늘의 날씨</h2>
    <p>눈이 와요. 기온은 -3도예요.</p>
  </div>
</div>`,
      css: `.hero {
  padding: 24px;
  background-color: #3451c6;
}

h1 {
  color: white;
}

.card {
  padding: 16px;
  background-color: white;
  border-radius: 12px;
}
`,
    },
    edit: ['css'],
    steps: [
      { text: '.card 에 box-shadow 를 넣어 보세요.', check: "css('.card', 'box-shadow') !== 'none'", hint: '.card 규칙에 box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2); 처럼 적어요.' },
      { text: '번지는 정도(셋째 숫자)를 10px 이상으로 키워 그림자를 부드럽게 해 보세요.', check: "parseFloat((css('.card', 'box-shadow').replace(/[a-z-]+\\([^)]*\\)/g, '').match(/-?[\\d.]+px/g) || [])[2]) >= 10", hint: '0 4px 12px 에서 12px 이 번지는 정도예요. 0 이면 가장자리가 또렷한 그림자가 돼요.' },
      { text: 'h1 에 text-shadow 를 넣어 글자 뒤에도 그림자를 깔아 보세요.', check: "css('h1', 'text-shadow') !== 'none'", hint: 'h1 규칙에 text-shadow: 0 2px 4px rgba(0, 0, 0, 0.4); 를 더해요.' },
    ],
    answer: {
      css: `.hero {
  padding: 24px;
  background-color: #3451c6;
}

h1 {
  color: white;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.4);
}

.card {
  padding: 16px;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}
`,
    },
    see: ['css:box-shadow', 'css:text-shadow', 'css:fn-rgb', 'css:fn-drop-shadow', 'css:border-radius'],
  },
  {
    id: 'css-14',
    title: '변수로 색 모으기',
    goal: '자주 쓰는 색에 이름을 붙여 한곳에서 바꿀 수 있어요.',
    body: [
      '같은 색을 여러 곳에 적으면 바꿀 때 하나하나 찾아 고쳐야 해요. 색에 이름을 붙여 한곳에 모아 두면 한 번만 고치면 돼요.',
      '이름은 `--main: #3451c6;` 처럼 하이픈 두 개로 시작해요. 이것을 사용자 정의 속성이라고 하고, 흔히 CSS 변수라고 불러요.',
      '변수는 보통 `:root { … }` 안에 적어요. `:root` 는 문서의 맨 위 요소인 html 을 골라요. 여기 적은 변수는 페이지 어디서나 쓸 수 있어요.',
      '쓸 때는 `color: var(--main);` 처럼 `var()` 안에 이름을 넣어요. 변수의 값을 바꾸면 그 변수를 쓴 곳이 모두 함께 바뀌어요.',
    ],
    start: {
      html: `<h1>나의 여행 기록</h1>
<p>다음 달에 제주로 떠나요.</p>
<button class="btn">새 기록</button>`,
      css: `:root {
  --main: #3451c6;
}

h1 {
  color: #3451c6;
}

.btn {
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  background-color: #3451c6;
  color: white;
}
`,
    },
    edit: ['css'],
    steps: [
      { text: 'h1 의 color 값을 var(--main) 으로 바꿔 보세요.', check: "/h1\\s*[{][^}]*color\\s*:\\s*var\\(\\s*--main\\b/.test(src.css)", hint: 'color: #3451c6; 을 color: var(--main); 으로 고쳐요. 색은 그대로예요.' },
      { text: '.btn 의 background-color 값도 var(--main) 으로 바꿔 보세요.', check: "/\\.btn\\s*[{][^}]*background(-color)?\\s*:\\s*var\\(\\s*--main\\b/.test(src.css)", hint: 'background-color: var(--main); 으로 고쳐요.' },
      { text: ':root 에 있는 --main 의 값을 다른 색으로 바꿔 보세요. 제목과 단추가 함께 바뀌어요.', check: "css('h1', 'color') !== 'rgb(52, 81, 198)' && css('h1', 'color') === css('.btn', 'background-color')", hint: '--main: #b3400a; 처럼 고쳐요. 앞의 두 가지를 먼저 해야 함께 바뀌어요.' },
      { text: ':root 에 --point 변수를 새로 만들고, p 규칙을 써서 글자색으로 써 보세요.', check: "css(':root', '--point') !== '' && /(^|[\\s}])p\\s*[{][^}]*color\\s*:\\s*var\\(\\s*--point\\b/.test(src.css)", hint: ':root 안에 --point: #4f7a5a; 를 더하고, p { color: var(--point); } 를 적어요.' },
    ],
    answer: {
      css: `:root {
  --main: #b3400a;
  --point: #4f7a5a;
}

h1 {
  color: var(--main);
}

p {
  color: var(--point);
}

.btn {
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  background-color: var(--main);
  color: white;
}
`,
    },
    see: ['css:idea-custom-property', 'css:fn-var', 'css:root', 'css:idea-color-tokens', 'css:color'],
  },
  {
    id: 'css-15',
    title: '스스로 움직이기',
    goal: '@keyframes 와 animation 으로 요소가 스스로 움직이게 할 수 있어요.',
    body: [
      '`transition` 은 마우스를 올릴 때처럼 값이 바뀌어야 움직여요. 가만히 있어도 스스로 움직이게 하려면 `@keyframes` 와 `animation` 을 써요.',
      '`@keyframes float { … }` 처럼 움직임에 이름을 붙이고, 안에 `from`(처음)과 `to`(끝)의 모습을 적어요. 그 사이는 브라우저가 이어 줘요.',
      '움직일 요소에는 이름, 걸리는 시간, 되풀이할 횟수를 차례로 적어요(`animation: float 2s infinite`). `infinite` 는 끝없이 되풀이한다는 뜻이에요.',
      '`alternate` 를 더하면 끝까지 갔다가 거꾸로 돌아와서 뚝 끊기지 않아요. 움직임이 많으면 어지러우니 꼭 필요한 곳에만 써요.',
    ],
    start: {
      html: `<h1>오늘의 날씨</h1>
<img class="sun" src="weather.svg" alt="해와 구름">
<p>서울은 맑아요.</p>`,
      css: `.sun {
  width: 120px;
}

@keyframes float {
  from {
    transform: translateY(0);
  }
}
`,
    },
    edit: ['css'],
    steps: [
      { text: '@keyframes float 안의 from 아래에 to 를 쓰고, transform: translateY(-12px) 로 끝 모습을 정해 보세요.', check: "/\\b(to|100%)\\s*[{][^}]*(transform|translate)\\s*:/.test(src.css)", hint: 'from { … } 을 본떠 to { transform: translateY(-12px); } 를 적어요. 중괄호의 짝이 맞는지 봐요.' },
      { text: '.sun 에 animation: float 2s 를 넣어 그림을 움직여 보세요.', check: "css('.sun', 'animation-name') !== 'none' && css('.sun', 'animation-duration').split(',').some((t) => parseFloat(t) > 0)", hint: '.sun 규칙에 적어요. 이름은 @keyframes 뒤에 적은 float 와 같아야 해요.' },
      { text: 'animation 에 infinite 를 더해 끝없이 되풀이하게 해 보세요.', check: "css('.sun', 'animation-iteration-count').split(',').some((t) => t.trim() === 'infinite')", hint: 'animation: float 2s infinite; 처럼 한 칸 띄고 이어 적어요.' },
      { text: 'alternate 도 더해 올라갔다가 부드럽게 내려오게 해 보세요.', check: "css('.sun', 'animation-direction').includes('alternate')", hint: 'animation: float 2s infinite alternate; 로 적어요.' },
    ],
    answer: {
      css: `.sun {
  width: 120px;
  animation: float 2s infinite alternate;
}

@keyframes float {
  from {
    transform: translateY(0);
  }

  to {
    transform: translateY(-12px);
  }
}
`,
    },
    see: ['css:at-keyframes', 'css:animation', 'css:animation-iteration-count', 'css:animation-direction', 'css:transform'],
  },
] satisfies Lesson[]

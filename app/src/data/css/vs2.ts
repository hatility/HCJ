// 헷갈리는 짝 둘째 묶음: 값과 값, 옛 방법과 새 방법까지 견줘요. 쓰는 꼴은 vs.ts 와 같아요
import type { CssEntry } from '../../types'

export default [
  {
    id: 'vs-border-shadow', name: 'border / box-shadow', ko: '테두리 선, 그림자 선', cat: 'vs', lv: 3, kind: 'vs',
    easy: '늘 보이는 테두리는 border 로 그려요. 골랐을 때 굵어지는 선이나 두 겹 선은 box-shadow 로 그리면 자리를 안 차지해서 옆이 안 밀려요.',
    pro: '그림자로 선을 그리려면 흐림을 0 으로 두고 퍼짐만 줘요. 0 0 0 4px 이면 굵기 4px 인 선이에요. 쉼표로 이으면 겹마다 색을 달리할 수 있고, inset 을 붙이면 안쪽에 그려져요. 다만 점선은 못 만들고, 부모가 overflow: hidden 이면 잘려요. 고대비 테마에서는 그림자가 모두 사라지니, 선이 없으면 칸인 줄 모를 입력 칸에는 border 를 남겨 둬요.',
    tips: ['아래쪽에만 그으려면 inset 을 붙이고 세로로만 -3px 밀어요. 골라도 높이가 안 흔들리는 탭이 돼요.', '그림자로 그린 선은 눌러도 그 요소가 눌리지 않아요. 누르는 자리는 테두리까지예요.'],
    html: `<p>border</p>
<div>
  <b>14</b><b class="border">15</b><b>16</b>
</div>
<p>box-shadow</p>
<div>
  <b>14</b><b class="shadow">15</b><b>16</b>
</div>`,
    code: `p { margin: 0 0 6px; }
div {
  display: flex;
  gap: 14px;
  align-items: center;
  margin-bottom: 8px;
}
b {
  padding: 6px 16px;
  background: #d3ddfc;
}
.border { border: 8px solid #b3400a; }
.shadow { box-shadow: 0 0 0 4px #fff, 0 0 0 8px #b3400a; }`,
    vs: {
      of: ['border', 'box-shadow'],
      rows: [
        ['자리', '차지해요. 옆이 밀려요', '안 차지해요'],
        ['여러 겹', '같은 색 두 줄까지', '겹마다 다른 색으로'],
        ['선의 모양', '실선, 점선, 두 줄', '실선만'],
        ['고대비 테마', '남아요', '사라져요'],
        ['알맞은 곳', '칸, 표, 입력 칸', '고른 칸, 겹 테두리'],
      ],
    },
    see: ['border', 'box-shadow', 'vs-border-outline', 'vs-box-drop-shadow', 'mq-forced-colors', 'idea-focus-ring'],
    kw: '박스쉐도우 테두리 이중 테두리 두겹 선택하면 밀림 흔들림 자리 안 차지하는 선 그림자로 선 긋기',
  },
  {
    id: 'vs-auto-full', name: 'width: auto / 100%', ko: '알맞게 차기, 꽉 채우기', cat: 'vs', lv: 2, kind: 'vs',
    easy: 'div 같은 블록은 width 를 안 적으면(auto) 여백까지 빼고 알맞게 차요. 입력 칸, 단추, 그림처럼 제 크기가 있는 것을 칸에 꽉 채울 때만 100% 를 적어요.',
    pro: 'auto 는 부모의 너비에서 바깥 여백, 테두리, 안쪽 여백을 먼저 빼고 남은 것을 써요. 100% 는 그것들을 안 보고 부모의 너비를 그대로 써서, 더해진 만큼 밖으로 나가요. box-sizing: border-box 를 주면 테두리와 안쪽 여백은 들어오지만 바깥 여백만큼은 여전히 넘쳐요. 가로로 늘어놓은 플렉스 아이템과 absolute 요소의 auto 는 부모가 아니라 내용만큼이에요.',
    tips: ['블록에 적은 width: 100% 가 말썽이면 고치기 전에 지워 봐요. 원래 없어도 되던 줄일 때가 많아요.', '여백을 빼고 꽉 채우는 stretch 라는 값도 있어요. 크롬과 사파리 27(2026년)에서 되고, 파이어폭스는 아직이에요.'],
    html: `<div>
  <p class="auto">auto</p>
  <p class="full">100%</p>
</div>`,
    code: `div {
  width: 160px;
  margin-right: 48px;
  border: 3px dashed #3451c6;
}
p {
  margin: 12px 16px;
  padding: 8px 14px;
  background: #ffd65a;
}
.auto { width: auto; }
.full { width: 100%; }`,
    vs: {
      of: ['auto', '100%'],
      rows: [
        ['여백을 주면', '그만큼 좁아져요', '밖으로 넘쳐요'],
        ['div, p', '부모를 알맞게 채워요', '대개 안 적어도 돼요'],
        ['img, input', '제 크기 그대로예요', '칸을 꽉 채워요'],
        ['가로 플렉스 안', '내용만큼', '한 줄을 다 쓰려고 해요'],
        ['알맞은 곳', '거의 모든 블록', '입력 칸, 단추, 그림'],
      ],
    },
    see: ['width', 'val-auto', 'vs-box-sizing', 'vs-width-max-width', 'why-width-overflow', 'vs-flex-basis-width'],
    kw: '너비 100퍼센트 넘침 삐져나옴 오토 차이 width 안 적으면 꽉 채우기 가득 stretch fill-available',
  },
  {
    id: 'vs-flex-wrap-grid', name: 'flex-wrap / grid', ko: '줄 바꾼 뒤의 마지막 줄', cat: 'vs', lv: 2, kind: 'vs',
    easy: '여러 줄로 놓을 때, 길이가 제각각인 이름표는 flex-wrap 으로, 너비가 똑같아야 하는 카드는 grid 로 놓아요. 마지막 줄에 몇 개만 남으면 가장 달라 보여요.',
    pro: 'flex-wrap 은 줄마다 남는 자리를 따로 나눠요. 아이템에 flex: 1 1 60px 을 주면, 마지막 줄에 남은 둘이 한 줄을 반씩 차지해요. 늘지 않게 flex: 0 1 60px 으로 바꾸면 이번에는 줄마다 오른쪽 끝이 비어요. grid 는 열을 먼저 나눠 두고 채워서, 몇 개가 남든 위의 칸과 너비가 같아요.',
    tips: ['마지막 줄을 가운데로 모으려면 flex-wrap 에 justify-content: center 를 줘요. grid 는 열에 매여 있어서 남은 것만 옮기기 어려워요.', '카드 너비를 calc(33.3% - 8px) 로 셈하고 있다면 grid 로 바꿀 때예요. 간격은 gap 이 알아서 빼 줘요.'],
    html: `<p>flex-wrap</p>
<div class="flex">
  <b>1</b><b>2</b><b>3</b><b>4</b><b>5</b>
</div>
<p>grid</p>
<div class="grid">
  <b>1</b><b>2</b><b>3</b><b>4</b><b>5</b>
</div>`,
    code: `p { margin: 0; }
div {
  gap: 6px;
  width: 210px;
  margin-bottom: 6px;
}
b {
  background: #3451c6;
  color: #fff;
  text-align: center;
}
b:nth-child(n + 4) { background: #b3400a; }
.flex {
  display: flex;
  flex-wrap: wrap;
}
.flex b { flex: 1 1 60px; }
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
}`,
    vs: {
      of: ['flex-wrap', 'grid'],
      rows: [
        ['마지막 줄', '남은 것끼리 넓어져요', '위의 칸과 너비가 같아요'],
        ['줄마다 칸 수', '내용에 따라 달라요', '모든 줄이 같아요'],
        ['너비를 적는 곳', '아이템의 flex', '부모의 열'],
        ['남은 것 가운데로', '한 줄이면 돼요', '어려워요'],
        ['알맞은 곳', '이름표, 단추 줄', '카드 목록, 사진첩'],
      ],
    },
    see: ['flex-wrap', 'display-grid', 'vs-flex-grid', 'grid-auto-fill', 'idea-card-grid', 'vs-flex-1-auto'],
    kw: '플렉스 랩 그리드 차이 마지막 줄 늘어남 넓어짐 두 개만 남음 카드 여러 줄 태그 목록 줄바꿈',
  },
  {
    id: 'vs-flex-1-auto', name: 'flex: 1 / auto / none', ko: '똑같이, 얹어서, 그대로', cat: 'vs', lv: 2, kind: 'vs',
    easy: '너비를 똑같이 나누려면 flex: 1, 제 글만큼 갖고 남는 자리를 나눠 얹으려면 flex: auto 예요. 아이콘처럼 크기를 지켜야 하는 것에는 flex: none 을 줘요.',
    pro: '셋은 출발하는 너비가 달라요. 1 은 0 에서, auto 와 none 은 제 크기에서 시작해요. 글의 너비가 30, 50, 100px 인 셋을 300px 에 넣으면 1 은 모두 100px 이 돼요. auto 는 남는 120px 을 40px 씩 얹어 70, 90, 140px 이고, none 은 안 늘어서 120px 이 빈 채로 남아요. 아무것도 안 적으면 none 과 닮았는데, 자리가 모자랄 때 줄어드는 것만 달라요.',
    tips: ['찾기 줄은 셋을 섞어 만들어요. 돋보기 아이콘과 단추는 none, 글자를 적는 칸만 1 이에요.', 'flex: 1 1 200px 처럼 크기를 적으면 0 이 아니라 200px 에서 시작해요. 줄이 바뀌는 카드에 많이 써요.'],
    html: `<p>flex: 1</p>
<div class="one"><b>비</b><b>맑음</b><b>구름 조금</b></div>
<p>flex: auto</p>
<div class="auto"><b>비</b><b>맑음</b><b>구름 조금</b></div>
<p>flex: none</p>
<div class="none"><b>비</b><b>맑음</b><b>구름 조금</b></div>`,
    code: `p { margin: 0; }
div {
  display: flex;
  gap: 4px;
  width: 230px;
  margin-bottom: 4px;
  background: #d3ddfc;
}
b {
  padding: 0 6px;
  background: #3451c6;
  color: #fff;
}
.one b { flex: 1; }
.auto b { flex: auto; }
.none b { flex: none; }`,
    vs: {
      of: ['flex: 1', 'flex: auto', 'flex: none'],
      rows: [
        ['출발하는 너비', '0', '제 크기', '제 크기'],
        ['자리가 남으면', '똑같아져요', '똑같이 얹어요', '그대로예요'],
        ['자리가 모자라면', '줄어요', '줄어요', '안 줄어요'],
        ['풀어 쓰면', '1 1 0%', '1 1 auto', '0 0 auto'],
        ['알맞은 곳', '너비가 같은 칸', '꽉 찬 메뉴', '아이콘, 사진'],
      ],
    },
    see: ['flex-1', 'flex-auto', 'flex-none', 'flex', 'vs-grow-shrink', 'vs-flex-basis-width'],
    kw: '플렉스 원 오토 논 차이 flex 1 뜻 너비 똑같이 균등 분할 남는 공간 채우기 안 줄어들게',
  },
  {
    id: 'vs-id-class', name: '#id / .class', ko: '하나만, 여럿이', cat: 'vs', lv: 2, kind: 'vs',
    easy: '꾸밈은 늘 class 로 해요. id 는 문서에 하나뿐인 이름이라, # 링크로 찾아갈 자리를 표시하거나 label 과 입력 칸을 이을 때 붙여요.',
    pro: 'CSS 로는 둘 다 고를 수 있어서 처음에는 차이를 못 느껴요. 문제는 고칠 때 나타나요. id 하나는 class 를 몇 개 이어도 못 이겨서, 그 자리만 조금 바꾸려 해도 또 id 를 적거나 !important 를 부르게 돼요. class 는 한 요소에 여럿 붙이고 여러 요소가 나눠 쓰니 조각처럼 맞출 수 있어요. 같은 id 를 둘에 붙이면 CSS 는 모두 칠하지만, # 링크와 label 은 첫째만 찾아요.',
    tips: ['이미 붙어 있는 id 로 꾸며야 하면 [id="today"] 로 적어요. 고르는 것은 같은데 세기가 class 하나만큼이에요.', 'id 로 쓴 규칙을 class 로 바꾸면 세기가 약해져요. 지고 있던 다른 규칙이 살아나지 않는지 화면을 살펴요.'],
    html: `<section>#today
  <p id="today">id="today"</p>
  <p>제주</p>
  <p>강릉</p>
</section>
<section>.rain
  <p class="rain">class="rain"</p>
  <p>제주</p>
  <p class="rain">class="rain"</p>
</section>`,
    code: `section {
  display: inline-block;
  width: 116px;
}
p {
  margin: 4px 8px 0 0;
  padding: 2px 8px;
  background: #eef0ff;
}

#today { background: #ffd65a; }
.rain { background: #ffd65a; }`,
    vs: {
      of: ['#id', '.class'],
      rows: [
        ['같은 이름은', '문서에 하나만', '몇 군데든'],
        ['한 요소에', '하나만 붙여요', '여러 개 붙여요'],
        ['명시도', '(1, 0, 0)', '(0, 1, 0)'],
        ['덮어쓰기', '어려워요', '쉬워요'],
        ['알맞은 곳', '링크로 갈 자리, label 잇기', '꾸밈 전부'],
      ],
    },
    see: ['sel-id', 'sel-class', 'idea-specificity', 'html:attr-id', 'html:attr-class', 'vs-important-specificity'],
    kw: '아이디 클래스 차이 샵 점 언제 쓰나 id class 구분 우선순위 하나만 여러 개 중복',
  },
  {
    id: 'vs-hex-rgb', name: '#ff8800 / rgb(255 136 0)', ko: '같은 색을 적는 두 꼴', cat: 'vs', lv: 2, kind: 'vs',
    easy: '적는 꼴만 다르고 똑같은 색이에요. 디자인 도구에서 받은 색은 #ff8800 그대로 붙여 넣고, 투명도를 주거나 값을 변수로 바꿀 때는 rgb() 로 적어요.',
    pro: '# 뒤의 두 자리씩이 빨강, 초록, 파랑이에요. 16진수라서 앞자리에 16 을 곱하고 뒷자리를 더하면 rgb() 의 숫자가 나와요. 88 은 8 곱하기 16 더하기 8 이라 136 이고, 가장 큰 ff 는 255 예요. 뒤에 80 을 붙인 #ff880080 은 rgb(255 136 0 / 0.5) 와 같아요. 어느 쪽으로 적어도 브라우저는 rgb() 꼴로 바꿔서 기억하니, 색도 빠르기도 다르지 않아요.',
    tips: ['붙여 넣은 색이 안 먹으면 자릿수를 세어 봐요. # 뒤는 셋, 넷, 여섯, 여덟 자리만 돼요.', '숫자를 손으로 고쳐 조금 더 밝은 색을 만들기는 어려워요. 그럴 때는 hsl() 이나 oklch() 로 옮겨 적어요.'],
    html: `<p><span></span><b>빨강</b><b>초록</b><b>파랑</b></p>
<p class="hex"><span>#</span><b>ff</b><b>88</b><b>00</b></p>
<p class="rgb"><span>rgb</span><b>255</b><b>136</b><b>0</b></p>`,
    code: `p {
  display: grid;
  grid-template-columns: 44px 56px 56px 56px;
  margin: 0 0 6px;
  text-align: center;
}
.hex, .rgb {
  font-size: 22px;
  line-height: 42px;
}
.hex { background: #ff8800; }
.rgb { background: rgb(255 136 0); }`,
    vs: {
      of: ['#ff8800', 'rgb(255 136 0)'],
      rows: [
        ['적는 법', '16진수 두 자리씩', '0 에서 255 까지의 수'],
        ['반쯤 비치게', '뒤에 80 을 붙여요', '뒤에 / 0.5 를 붙여요'],
        ['짧게 적기', '#f80', '못 해요'],
        ['칸마다 변수', '못 넣어요', '넣을 수 있어요'],
        ['알맞은 곳', '받아 온 색 붙여넣기', '비치는 색, 그림자'],
      ],
    },
    see: ['val-hex', 'fn-rgb', 'vs-hsl-oklch', 'vs-opacity-alpha', 'fn-relative-color', 'val-color-names'],
    kw: '헥스 코드 RGB 변환 색상 코드 차이 샵 여섯 자리 16진수 계산 투명도 80 rgba 바꾸기',
  },
  {
    id: 'vs-color-background', name: 'color / background-color', ko: '글자의 색, 뒤의 색', cat: 'vs', lv: 2, kind: 'vs',
    easy: '글자색은 color 로, 글자 뒤의 바탕은 background-color 로 바꿔요. 둘은 짝이라서, 하나를 바꾸면 다른 하나도 같이 정해야 글이 잘 읽혀요.',
    pro: 'color 는 글자만 물들이지 않아요. 색을 따로 안 정한 밑줄과 테두리, 목록의 점이 모두 이 색을 따라가고, 안에 든 요소도 물려받아요. background-color 는 물려주지 않아요. 안의 요소까지 칠해진 것처럼 보이는 까닭은 자식의 바탕이 투명해서 뒤가 비치기 때문이에요. 칠은 안쪽 여백과 테두리 밑까지 가고 바깥 여백에는 안 닿아요.',
    tips: ['font-color 라는 속성은 없어요. 글자색은 그냥 color 예요.', '색만 바꾸는데 background: red 로 적으면 먼저 준 배경 그림까지 지워져요. background-color 로 적어요.'],
    html: `<p class="color">color <u>밑줄</u></p>
<p class="background">background-color <u>밑줄</u></p>`,
    code: `p {
  width: fit-content;
  margin: 0 0 12px;
  padding: 8px 14px;
  border: 4px solid;
  font-size: 18px;
}
.color { color: #b3400a; }
.background { background-color: #ffd65a; }`,
    vs: {
      of: ['color', 'background-color'],
      rows: [
        ['칠하는 것', '글자', '글자 뒤의 상자'],
        ['따라 바뀌는 것', '밑줄, 테두리, 목록의 점', '없어요'],
        ['안의 요소에', '물려줘요', '안 물려줘요'],
        ['안 정하면', '부모의 글자색', '투명해요'],
        ['그라디언트', '못 써요', 'background 에 적어요'],
      ],
    },
    see: ['color', 'background-color', 'val-currentcolor', 'idea-contrast', 'idea-inheritance', 'background'],
    kw: '글자색 배경색 차이 폰트 컬러 font-color 글씨 색 바꾸기 바탕색 배경이 바뀜 테두리 색 같이 바뀜',
  },
  {
    id: 'vs-fr-percent', name: 'fr / %', ko: '남은 몫, 전체의 몫', cat: 'vs', lv: 2, kind: 'vs',
    easy: '그리드의 칸은 fr 로 나눠요. 사이 간격을 뺀 나머지를 나눠서 딱 맞아요. % 는 간격을 안 빼서 넘치니, 그림이나 막대의 너비를 부모에 견줘 정할 때 써요.',
    pro: '너비가 300px 이고 gap 이 20px 인 두 칸을 볼게요. 1fr 1fr 은 간격을 뺀 280px 을 나눠 140px 씩이에요. 50% 50% 는 150px 씩에 간격까지 더해 320px 이 돼서 20px 이 넘쳐요. 긴 낱말이 들어오면 fr 칸은 그만큼 넓어지고, % 칸은 정한 너비를 지켜서 글이 칸을 넘어요.',
    tips: ['3 대 7 로 나눈다면 30% 70% 대신 3fr 7fr 로 적어요. 나중에 간격을 넣어도 안 넘쳐요.', '줄의 높이를 % 로 나누려면 그리드의 높이가 정해져 있어야 해요. 안 그러면 글이 칸 밖으로 나와요.'],
    html: `<p>1fr 1fr 1fr</p>
<div class="fr"><b></b><b></b><b></b></div>
<p>33.3% 33.3% 33.3%</p>
<div class="percent"><b></b><b></b><b></b></div>`,
    code: `p { margin: 0; }
div {
  display: grid;
  gap: 16px;
  width: 180px;
  margin: 0 40px 10px 0;
  border: 3px dashed #3451c6;
}
b {
  height: 30px;
  background: #ffd65a;
}
.fr { grid-template-columns: 1fr 1fr 1fr; }
.percent { grid-template-columns: 33.3% 33.3% 33.3%; }`,
    vs: {
      of: ['fr', '%'],
      rows: [
        ['gap 이 있으면', '빼고 나눠요', '안 빼서 넘쳐요'],
        ['긴 낱말이 들면', '칸이 넓어져요', '글이 칸을 넘어요'],
        ['쓸 수 있는 곳', '그리드의 열과 줄', '거의 모든 길이'],
        ['calc() 안에', 'px 과 못 섞어요', '섞을 수 있어요'],
        ['알맞은 곳', '칸 나누기', '그림과 막대의 너비'],
      ],
    },
    see: ['unit-fr', 'unit-percent', 'grid-template-columns', 'gap', 'vs-fr-auto', 'why-grid-overflow'],
    kw: '에프알 퍼센트 차이 그리드 넘침 gap 때문에 삐져나옴 칸 나누기 비율 33% 50% 간격 빼기',
  },
  {
    id: 'vs-fr-auto', name: '1fr / auto', ko: '나머지 전부, 내용만큼', cat: 'vs', lv: 2, kind: 'vs',
    easy: '내용만큼만 차지할 열은 auto, 남는 자리를 다 가져갈 열은 1fr 이에요. 이름은 딱 맞게, 설명은 넓게 놓으려면 auto 1fr 로 적어요.',
    pro: '1fr 이 하나라도 있으면 auto 는 글을 한 줄로 편 너비에서 멈추고 나머지는 1fr 이 가져가요. auto 만 있으면 남는 자리를 저희끼리 똑같이 나눠 얹어요. 그래서 1fr 1fr 은 글과 상관없이 반반이고, auto auto 는 글이 긴 쪽이 더 넓어요. 자리가 모자라면 auto 열도 줄을 바꿔 가며 가장 긴 낱말의 너비까지 좁아져요.',
    tips: ['로고, 찾기 칸, 단추가 한 줄인 머리말은 auto 1fr auto 예요. 가운데만 늘어나고 줄어요.', 'auto 열이 남는 자리를 먹지 않게 하려면 상자에 justify-content: start 를 줘요.'],
    html: `<p>1fr 1fr</p>
<div class="fr"><b>낮</b><span>맑고 바람이 불어요</span></div>
<p>auto auto</p>
<div class="auto"><b>낮</b><span>맑고 바람이 불어요</span></div>
<p>auto 1fr</p>
<div class="both"><b>낮</b><span>맑고 바람이 불어요</span></div>`,
    code: `p { margin: 0; }
div {
  display: grid;
  width: 250px;
  margin-bottom: 4px;
}
b {
  padding-inline: 6px;
  background: #3451c6;
  color: #fff;
}
span {
  padding-inline: 6px;
  background: #ffd65a;
}
.fr { grid-template-columns: 1fr 1fr; }
.auto { grid-template-columns: auto auto; }
.both { grid-template-columns: auto 1fr; }`,
    vs: {
      of: ['1fr', 'auto'],
      rows: [
        ['같이 두면', '나머지를 다 가져가요', '내용만큼에서 멈춰요'],
        ['저희끼리면', '똑같이 나눠요', '내용에 똑같이 얹어요'],
        ['글이 길어지면', '줄을 바꾸며 버텨요', '열이 넓어져요'],
        ['알맞은 곳', '본문, 찾기 칸', '이름, 아이콘, 단추'],
      ],
    },
    see: ['unit-fr', 'val-auto', 'grid-template-columns', 'vs-fr-percent', 'vs-flex-1-auto', 'fn-minmax'],
    kw: '그리드 오토 1fr 차이 내용만큼 나머지 채우기 라벨 너비 자동 auto 1fr auto 머리말 열 너비',
  },
  {
    id: 'vs-width-max-width', name: 'width / max-width', ko: '꼭 그만큼, 많아야 그만큼', cat: 'vs', lv: 2, kind: 'vs',
    easy: '글이 든 칸에는 max-width 를 줘요. 좁은 화면에서는 같이 줄어서 휴대폰에서도 안 넘쳐요. width 는 아이콘이나 얼굴 사진처럼 크기가 늘 같아야 하는 것에 써요.',
    pro: 'max-width 는 한계만 정하고 너비 자체는 안 정해요. 블록은 원래 부모를 채우니까, 부모가 넓으면 한계에 걸리고 좁으면 부모를 따라가요. 그림이나 입력 칸처럼 저절로 안 늘어나는 것은 width: 100% 를 같이 적어야 그렇게 돼요. width: min(100%, 600px) 한 줄도 같은 뜻이에요. 셋이 부딪히면 min-width 가 가장 세고, 그다음이 max-width, width 예요.',
    tips: ['휴대폰에서 화면이 옆으로 굴러가면 width: 1200px 처럼 큰 수를 적어 둔 곳부터 찾아요.', 'max-width 만 주면 왼쪽에 붙어요. 가운데로 보내려면 margin-inline: auto 를 더해요.'],
    html: `<div>
  <p class="width">width</p>
</div>
<div>
  <p class="max">max-width</p>
</div>`,
    code: `/* 너비가 100px 인 작은 화면 둘이에요 */
div {
  display: inline-block;
  width: 100px;
  height: 100px;
  border: 4px solid #1f2a5c;
  border-radius: 12px;
}
div + div { margin-left: 44px; }
p {
  box-sizing: border-box;
  margin: 16px 0;
  padding: 12px 6px;
  background: #ffd65a;
}
.width { width: 140px; }
.max { max-width: 140px; }`,
    vs: {
      of: ['width', 'max-width'],
      rows: [
        ['화면이 좁으면', '그대로라 넘쳐요', '같이 줄어요'],
        ['화면이 넓으면', '그 너비예요', '그 너비에서 멈춰요'],
        ['둘 다 적으면', '져요', '이겨요'],
        ['초깃값', 'auto', 'none (한계 없음)'],
        ['알맞은 곳', '아이콘, 얼굴 사진', '글, 카드, 페이지 틀'],
      ],
    },
    see: ['width', 'max-width', 'min-width', 'vs-auto-full', 'vs-height-min-height', 'idea-responsive'],
    kw: '너비 최대 너비 차이 맥스위드스 고정 너비 휴대폰 넘침 가로 스크롤 반응형 줄어들게 최대 폭',
  },
  {
    id: 'vs-height-min-height', name: 'height / min-height', ko: '딱 그만큼, 적어도 그만큼', cat: 'vs', lv: 2, kind: 'vs',
    easy: '글이 든 상자에는 min-height 를 줘요. 글이 짧으면 그 높이를 지키고 길면 상자가 따라 커져요. height 는 사진, 지도, 안을 굴려 보는 목록처럼 높이가 안 바뀌어야 하는 것에 써요.',
    pro: 'height 를 넘긴 글은 상자 밖으로 흘러나와 아래의 글과 겹쳐요. 상자는 적어 둔 높이만큼만 자리를 차지하기 때문이에요. 다른 나라 말로 옮기거나 글자를 키워 보는 사람이 있으면 글의 높이는 언제든 달라져요. 그래서 지금 글에 맞춰 잰 height 는 언젠가 넘쳐요. 거꾸로 안을 굴려 보게 하려면 넘쳐야 하니, overflow: auto 는 height 나 max-height 와 같이 써요.',
    tips: ['min-height 만 준 부모에서는 자식의 height: 100% 가 안 먹어요. 부모를 display: grid 로 바꾸면 자식이 저절로 그 높이로 늘어나요.', '넘친 글을 overflow: hidden 으로 가리면 그 글은 아무도 못 읽어요. height 를 min-height 로 바꾸는 것이 먼저예요.'],
    html: `<div class="height">
  <b>height</b> 낮에는 맑고 밤부터 비가 와요.
</div>
<div class="min">
  <b>min-height</b> 낮에는 맑고 밤부터 비가 와요.
</div>`,
    code: `div {
  display: inline-block;
  width: 96px;
  margin-right: 12px;
  padding: 4px 8px;
  background: #ffd65a;
  vertical-align: top;
}
b { display: block; }
.height { height: 44px; }
.min { min-height: 44px; }`,
    vs: {
      of: ['height', 'min-height'],
      rows: [
        ['글이 길어지면', '밖으로 흘러나와요', '상자가 따라 커져요'],
        ['글이 짧으면', '그 높이예요', '그 높이예요'],
        ['overflow: auto', '넘치면 안이 굴러가요', '커져서 안 굴러가요'],
        ['자식의 100%', '이 높이만큼이에요', '안 먹어요'],
        ['알맞은 곳', '사진, 지도, 굴리는 목록', '글이 든 칸, 첫 화면'],
      ],
    },
    see: ['height', 'min-height', 'max-height', 'overflow', 'why-height-percent', 'vs-width-max-width'],
    kw: '높이 최소 높이 차이 글이 넘침 상자 밖으로 삐져나옴 글자 겹침 늘어나게 자동 높이 안 늘어남',
  },
  {
    id: 'vs-text-align-margin-auto', name: 'text-align / margin: auto', ko: '글 가운데, 상자 가운데', cat: 'vs', lv: 2, kind: 'vs',
    easy: '글자나 그림을 가운데로 모으려면 그것을 담은 상자에 text-align: center 를 줘요. 상자 자체를 가운데로 옮기려면 그 상자의 너비를 정하고 margin-inline: auto 를 줘요.',
    pro: 'text-align 은 줄에 놓이는 것만 옮겨요. 글자와 그림, inline-block 이 여기에 들어요. 블록 자식은 꿈쩍하지 않는데, 물려받는 속성이라 그 안의 글은 같이 가운데로 가요. 상자는 그대로이고 글만 움직였다면 이 때문이에요. margin-inline: auto 는 옮길 상자에 직접 적어요. 너비를 안 정한 블록은 부모를 꽉 채워서 나눌 자리가 없고, inline 이나 inline-block 인 요소에서는 auto 가 0 이 돼요.',
    tips: ['사진은 글자처럼 줄에 놓여서 margin: auto 가 안 먹어요. display: block 을 같이 주거나 부모에 text-align 을 줘요.', '긴 문단까지 가운데로 모으면 줄의 첫머리가 들쭉날쭉해서 읽기 힘들어요. 제목과 짧은 글에만 써요.'],
    html: `<div>
  <p class="text">text-align</p>
  <p class="margin">margin: auto</p>
</div>`,
    code: `div {
  width: 220px;
  padding: 10px 0;
  border: 3px dashed #3451c6;
}
p {
  width: 130px;
  margin: 0;
  padding: 10px 8px;
  background: #ffd65a;
}
p + p { margin-top: 10px; }
.text { text-align: center; }
.margin { margin-inline: auto; }`,
    vs: {
      of: ['text-align', 'margin: auto'],
      rows: [
        ['옮기는 것', '안의 글과 그림', '상자 자체'],
        ['적는 곳', '글을 담은 상자', '옮길 상자'],
        ['너비를 안 정하면', '그래도 먹어요', '꽉 차서 그대로예요'],
        ['안의 요소에', '물려줘요', '안 물려줘요'],
        ['알맞은 곳', '제목, 짧은 글, 그림', '카드, 본문 칸, 표'],
      ],
    },
    see: ['text-align', 'margin-auto', 'idea-center', 'why-margin-auto', 'why-text-align-block', 'vs-center-ways'],
    kw: '가운데 정렬 안됨 텍스트 얼라인 마진 오토 글자만 가운데 상자 가운데 이미지 가운데 div 가운데',
  },
  {
    id: 'vs-center-ways', name: 'grid / flex / absolute', ko: '한가운데 놓는 세 방법', cat: 'vs', lv: 2, kind: 'vs',
    easy: '하나를 한가운데 두는 일은 grid 와 place-items: center 두 줄이 가장 짧아요. 여럿을 나란히 모아 둘 때는 flex, 사진 위에 겹쳐 얹을 때는 absolute 를 써요.',
    pro: 'grid 와 flex 는 부모에 적어요. grid 에 여럿을 넣으면 한 줄에 하나씩 놓여 위아래로 벌어지고, flex 는 한 줄에 나란히 모여요. absolute 는 부모와 자신에 나눠 적어요. 부모에는 position: relative 를 줘요. 자신은 top 과 left 를 50% 로 옮긴 다음, translate: -50% -50% 로 제 크기의 반만큼 되돌려요. 자리를 안 차지해서 밑의 사진을 안 밀어요.',
    tips: ['absolute 로 가운데 둔 것은 글이 길어져도 부모가 안 커져서 밖으로 넘쳐요. 글이 든 카드는 grid 나 flex 로 놓아요.', 'grid 에 여럿을 넣고도 한 덩어리로 모으려면 place-items 대신 place-content: center 를 줘요.'],
    html: `<div class="grid"><b>grid</b></div>
<div class="flex"><b>flex</b><b>flex</b></div>
<div class="absolute"><b>absolute</b></div>`,
    code: `div {
  position: relative;
  width: 210px;
  height: 46px;
  margin-bottom: 6px;
  background: #d3ddfc;
}
b {
  padding: 0 8px;
  background: #ffd65a;
}
.grid {
  display: grid;
  place-items: center;
}
.flex {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
}
.absolute { background: url(mountain.svg) center / cover; }
.absolute b {
  position: absolute;
  top: 50%;
  left: 50%;
  translate: -50% -50%;
}`,
    vs: {
      of: ['grid', 'flex', 'absolute'],
      rows: [
        ['알맞은 때', '하나를 둘 때', '여럿을 한 줄로', '위에 얹을 때'],
        ['적는 곳', '부모', '부모', '부모와 자신'],
        ['적을 줄 수', '두 줄', '세 줄', '다섯 줄'],
        ['여럿을 넣으면', '위아래로 벌어져요', '나란히 모여요', '한자리에 겹쳐요'],
        ['글이 길어지면', '부모도 커져요', '부모도 커져요', '부모를 넘어요'],
      ],
    },
    see: ['idea-center', 'place-items', 'justify-center', 'position-absolute', 'make-centered-card', 'why-vertical-center'],
    kw: '정중앙 가운데 정렬 방법 세로 가운데 수직 중앙 div 센터 플렉스 그리드 앱솔루트 50% translate 뭐가 좋나',
  },
  {
    id: 'vs-static-relative', name: 'static / relative', ko: '기준이 되나, 안 되나', cat: 'vs', lv: 2, kind: 'vs',
    easy: 'static 은 position 을 안 적은 보통 상태예요. 안에 넣은 absolute 요소가 이 상자의 귀퉁이에 붙게 하려면 relative 를 줘요. 그럴 일이 없으면 안 적고 둬요.',
    pro: 'relative 만 적고 top 이나 left 를 안 주면 보이는 자리는 하나도 안 바뀌어요. 눈에 안 보이는 셋이 바뀌어요. top 과 left 가 먹기 시작하고, z-index 로 앞뒤를 정할 수 있고, 안의 absolute 요소가 여기를 기준으로 삼아요. 기준이 될 상자를 못 만난 absolute 요소는 바깥으로 계속 찾아 나가요. 끝까지 없으면 첫 화면의 귀퉁이에 붙어요.',
    tips: ['relative 를 안 줬는데도 꼬리표가 그 상자에 붙으면, 상자에 transform 이나 filter 가 있는지 봐요. 그것도 기준이 돼요.', '습관처럼 모든 상자에 주면 나중에 넣은 absolute 요소가 엉뚱한 상자에 붙어요. 기준이 될 하나에만 줘요.'],
    html: `<section>
  <div class="static">static <b>꼬리표</b></div>
  <div class="relative">relative <b>꼬리표</b></div>
</section>`,
    code: `section {
  position: relative;
  width: 230px;
  padding: 34px 12px 12px;
  border: 3px dashed #3451c6;
}
div {
  width: 150px;
  padding: 10px;
  background: #d3ddfc;
}
div + div { margin-top: 10px; }
.static { position: static; }
.relative { position: relative; }
b {
  position: absolute;
  top: 0;
  right: 0;
  padding: 0 6px;
  background: #b3400a;
  color: #fff;
}`,
    vs: {
      of: ['static', 'relative'],
      rows: [
        ['안의 absolute', '더 바깥에 붙어요', '이 상자에 붙어요'],
        ['top, left', '안 먹어요', '그만큼 밀려 보여요'],
        ['z-index', '플렉스, 그리드 아이템만 먹어요', '먹어요'],
        ['적는 일', '되돌릴 때만', '기준으로 삼을 때'],
        ['알맞은 곳', '거의 모든 요소', '꼬리표를 얹을 카드'],
      ],
    },
    see: ['position-static', 'position-relative', 'position-absolute', 'idea-containing-block', 'why-absolute-far', 'vs-positions'],
    kw: '포지션 스태틱 렐러티브 차이 기본값 relative 왜 쓰나 부모 기준 absolute 엉뚱한 곳 기준점',
  },
  {
    id: 'vs-absolute-fixed', name: 'absolute / fixed', ko: '상자에 붙기, 화면에 붙기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '사진 귀퉁이의 꼬리표처럼 페이지와 함께 굴러가야 하면 absolute 를 써요. 맨 위로 가기 단추처럼 아무리 굴려도 화면에 남아야 하면 fixed 를 써요.',
    pro: '둘 다 흐름에서 빠져 자리를 안 차지하고 너비가 내용만큼 줄어요. 다른 것은 기준뿐이에요. absolute 는 position 을 준 가장 가까운 조상이 기준이라, 그 조상이 굴러가면 같이 굴러가요. fixed 는 조상을 안 보고 지금 보이는 화면에 붙어요. 다만 조상에 transform 이나 filter 가 있으면 거기에 갇혀서 absolute 처럼 굴러가요. 예시에서는 contain 으로 일부러 가뒀어요.',
    tips: ['휴대폰에서 fixed 로 띄운 단추가 마지막 줄을 가려요. 페이지 끝에 단추의 높이만큼 padding-bottom 을 둬요.', '화면을 덮는 창은 fixed 로 직접 만들기보다 dialog 를 showModal() 로 띄워요. 조상에 transform 이 있어도 안 갇혀요.'],
    html: `<div>
  <section>
    <p>서울 맑음<br>부산 구름<br>제주 바람<br>강릉 눈</p>
    <p>전주 맑음<br>대구 흐림<br>목포 안개<br>속초 눈</p>
    <b class="absolute">absolute</b>
  </section>
</div>
<div>
  <section>
    <p>서울 맑음<br>부산 구름<br>제주 바람<br>강릉 눈</p>
    <p>전주 맑음<br>대구 흐림<br>목포 안개<br>속초 눈</p>
    <b class="fixed">fixed</b>
  </section>
</div>`,
    code: `/* contain 이 fixed 를 이 작은 화면 안에 가둬요 */
div {
  display: inline-block;
  contain: layout;
  overflow: hidden;
  width: 100px;
  height: 120px;
  margin-right: 8px;
  border: 4px solid #1f2a5c;
}
p { margin: 0 8px; }
b {
  top: 86px;
  right: 6px;
  padding: 2px 8px;
  background: #ffd65a;
}
.absolute { position: absolute; }
.fixed { position: fixed; }
section {
  position: relative;
  margin-top: -64px;
  animation: scroll 2s infinite alternate;
}
@keyframes scroll { from { margin-top: 0; } }
@media (prefers-reduced-motion: reduce) {
  section { animation: none; }
}`,
    still: 0.95,
    vs: {
      of: ['absolute', 'fixed'],
      rows: [
        ['페이지를 굴리면', '같이 굴러가요', '화면에 남아요'],
        ['기준', 'position 을 준 조상', '보이는 화면'],
        ['기준이 없으면', '첫 화면에 붙어요', '늘 있어요'],
        ['자리', '안 차지해요', '안 차지해요'],
        ['알맞은 곳', '꼬리표, 닫기 단추', '떠 있는 단추, 아래 메뉴'],
      ],
    },
    see: ['position-absolute', 'position-fixed', 'vs-positions', 'vs-fixed-sticky', 'why-fixed-in-transform', 'make-btn-float'],
    kw: '앱솔루트 픽스드 차이 화면 고정 스크롤해도 그대로 따라오는 버튼 플로팅 버튼 같이 올라감 위치 고정',
  },
  {
    id: 'vs-fixed-sticky', name: 'fixed / sticky', ko: '늘 붙기, 닿으면 붙기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '처음부터 화면에 떠 있을 것은 fixed, 제자리에 있다가 굴려서 끝에 닿으면 멈출 것은 sticky 예요. 머리말은 본문 첫머리를 안 가리는 sticky 쪽이 쉬워요.',
    pro: 'sticky 는 제 높이만큼 자리를 지켜서, 굴리기 전에는 아래의 글을 안 가려요. fixed 는 자리를 비우고 떠올라서, 본문에 머리말 높이만큼 padding-top 을 줘야 하고 높이가 바뀌면 그 값도 고쳐야 해요. 대신 sticky 는 부모 안에서만 붙어 있어요. 부모가 다 지나가면 같이 밀려 나가서, 도시마다 제목을 달면 다음 제목이 앞 제목을 밀어내요. fixed 는 페이지 끝까지 남아요.',
    tips: ['sticky 머리말이 조금 굴리면 사라진다면 부모가 짧은 거예요. 머리말 하나만 감싼 상자를 빼고 body 바로 아래에 둬요.', '붙은 순간에만 그림자를 주려면 @container scroll-state(stuck: top) 을 써요. 아직 크롬에서만 돼요.'],
    html: `<div>
  <section tabindex="0">
    <h4>가을 여행</h4>
    <b class="fixed">fixed</b>
    <p>서울 맑음<br>부산 구름<br>제주 바람<br>강릉 눈</p>
    <p>전주 맑음<br>대구 흐림<br>목포 안개<br>속초 눈</p>
  </section>
</div>
<div>
  <section tabindex="0">
    <h4>가을 여행</h4>
    <b class="sticky">sticky</b>
    <p>서울 맑음<br>부산 구름<br>제주 바람<br>강릉 눈</p>
    <p>전주 맑음<br>대구 흐림<br>목포 안개<br>속초 눈</p>
  </section>
</div>`,
    code: `/* 작은 화면 둘이에요. 안을 굴려 보세요 */
div {
  display: inline-block;
  contain: layout;
  width: 104px;
  margin-right: 8px;
  border: 4px solid #1f2a5c;
}
section {
  overflow: auto;
  height: 120px;
}
h4, p { margin: 10px 8px; }
b {
  display: block;
  inset: 0 0 auto;
  padding: 2px 8px;
  background: #b3400a;
  color: #fff;
}
.fixed { position: fixed; }
.sticky { position: sticky; }`,
    vs: {
      of: ['fixed', 'sticky'],
      rows: [
        ['처음 자리', '화면의 정한 곳', '글 속의 제자리'],
        ['자리', '비워요. 첫 글을 가려요', '지켜요. 첫 글을 안 가려요'],
        ['부모가 끝나면', '그대로 남아요', '같이 밀려 나가요'],
        ['top 을 안 적으면', '있던 자리에 떠요', '안 붙어요'],
        ['알맞은 곳', '떠 있는 단추, 아래 메뉴', '머리말, 목록의 제목'],
      ],
    },
    see: ['position-fixed', 'position-sticky', 'idea-sticky-header', 'at-container-scroll-state', 'why-sticky-dead', 'vs-absolute-fixed'],
    kw: '픽스드 스티키 차이 헤더 고정 상단 고정 메뉴 스크롤하면 붙는 메뉴 본문이 가려짐 따라다니는 머리말',
  },
  {
    id: 'vs-overflow', name: 'hidden / clip / auto / scroll', ko: '자르기 둘, 굴리기 둘', cat: 'vs', lv: 3, kind: 'vs',
    easy: '넘친 글을 굴려서 보게 하려면 auto, 사진을 액자에 맞춰 자르려면 hidden 을 써요. clip 은 안의 sticky 를 살려 둔 채 자를 때, scroll 은 막대 자리를 늘 비워 둘 때만 골라요.',
    pro: 'hidden 은 막대만 없는 스크롤 상자예요. 손으로는 못 굴려도 스크립트나 # 링크로는 안이 밀려요. auto 와 scroll 도 스크롤 상자라서, 셋은 안에 든 sticky 를 저에게 붙들어 둬요. clip 만 스크롤 상자가 아니라서 안이 절대로 안 밀리고 sticky 도 그냥 지나가요. auto 와 scroll 은 안 넘칠 때만 달라요. 막대가 내용 위에 뜨는 맥과 휴대폰에서는 이 차이도 안 보여요.',
    tips: ['overflow-x: hidden 만 적으면 세로가 auto 로 바뀌어 뜻밖의 세로 막대가 생기기도 해요. 가로만 자르려면 overflow-x: clip 이에요.', '접은 메뉴를 height: 0 과 hidden 으로 감춰도 Tab 키는 안의 링크로 들어가요. visibility: hidden 도 같이 줘요.'],
    html: `<div class="hidden">
  <b>hidden</b> 낮에는 맑고 밤부터 비가 와요. 우산을 챙겨요.
</div>
<div class="clip">
  <b>clip</b> 낮에는 맑고 밤부터 비가 와요. 우산을 챙겨요.
</div>
<br>
<div class="auto" tabindex="0">
  <b>auto</b> 낮에는 맑고 밤부터 비가 와요. 우산을 챙겨요.
</div>
<div class="scroll" tabindex="0">
  <b>scroll</b> 낮에는 맑고 밤부터 비가 와요. 우산을 챙겨요.
</div>`,
    code: `div {
  display: inline-block;
  width: 100px;
  height: 58px;
  margin: 0 8px 8px 0;
  padding-left: 6px;
  background: #d3ddfc;
  vertical-align: top;
}
.hidden { overflow: hidden; }
.clip { overflow: clip; }
.auto { overflow: auto; }
.scroll { overflow: scroll; }

/* 막대가 숨는 기기에서도 보이게 칠해요 */
div { scrollbar-color: auto; }
div::-webkit-scrollbar {
  width: 10px;
  height: 10px;
  background: #ffd65a;
}
div::-webkit-scrollbar-thumb { background: #b3400a; }`,
    vs: {
      of: ['hidden', 'clip', 'auto', 'scroll'],
      rows: [
        ['손으로 굴리기', '안 돼요', '안 돼요', '돼요', '돼요'],
        ['스크립트로', '돼요', '안 돼요', '돼요', '돼요'],
        ['스크롤 막대', '없어요', '없어요', '넘칠 때만', '늘'],
        ['안의 sticky', '갇혀요', '안 갇혀요', '갇혀요', '갇혀요'],
        ['알맞은 곳', '사진, 액자', '옆으로 샌 것', '목록, 표', '늘 긴 목록'],
      ],
    },
    see: ['overflow', 'overflow-hidden', 'overflow-clip', 'overflow-auto', 'overflow-scroll', 'why-sticky-overflow'],
    kw: '오버플로우 히든 클립 오토 스크롤 차이 넘치는 부분 자르기 스크롤바 안 보임 sticky 안먹힘 잘림',
  },
  {
    id: 'vs-space-between-around', name: 'space-between / around / evenly', ko: '양 끝의 틈이 달라요', cat: 'vs', lv: 2, kind: 'vs',
    easy: '머리말처럼 양 끝을 벽에 붙이려면 space-between 이에요. 진행 단계처럼 줄 전체에 고르게 놓으려면 space-evenly 를 써요. space-around 는 끝의 틈이 사이의 절반이라 똑같이 나눈 탭에 어울려요.',
    pro: '남는 자리를 틈의 수로 나누는 셈이 달라요. 셋을 놓고 120px 이 남으면 between 은 사이 두 군데로 나눠 60px 씩이에요. evenly 는 양 끝까지 네 군데로 나눠 30px 씩이고, around 는 저마다 양옆에 여백을 둬서 여섯 군데, 20px 씩이에요. 이웃한 여백 둘이 맞닿아 사이가 40px 로 보여요. 자리가 모자라면 셋 다 앞에서부터 붙어 놓이고 뒤로 넘쳐요.',
    tips: ['개수가 바뀌는 목록에는 gap 도 같이 줘요. 자리가 딱 맞으면 남는 것이 없어서 셋 다 서로 붙어 버려요.', '여러 줄일 때는 align-content 에도 같은 값을 쓸 수 있어요. 줄과 줄 사이를 같은 셈으로 벌려요.'],
    html: `<p>space-between</p>
<div class="between"><b>1</b><b>2</b><b>3</b></div>
<p>space-around</p>
<div class="around"><b>1</b><b>2</b><b>3</b></div>
<p>space-evenly</p>
<div class="evenly"><b>1</b><b>2</b><b>3</b></div>`,
    code: `p { margin: 0; }
div {
  display: flex;
  width: 240px;
  margin-bottom: 4px;
  background: #ffd65a;
}
b {
  width: 40px;
  background: #3451c6;
  color: #fff;
  text-align: center;
}
.between { justify-content: space-between; }
.around { justify-content: space-around; }
.evenly { justify-content: space-evenly; }`,
    vs: {
      of: ['space-between', 'space-around', 'space-evenly'],
      rows: [
        ['양 끝의 틈', '없어요', '사이의 절반', '사이와 같아요'],
        ['120px 을 셋이', '0 60 60 0', '20 40 40 20', '30 30 30 30'],
        ['하나뿐이면', '앞에 붙어요', '가운데로 와요', '가운데로 와요'],
        ['알맞은 곳', '머리말, 쪽 이동', '아래쪽 탭', '진행 단계, 별점'],
      ],
    },
    see: ['justify-space-between', 'justify-space-around', 'justify-space-evenly', 'justify-content', 'gap', 'align-content'],
    kw: '스페이스 비트윈 어라운드 이븐리 차이 간격 똑같이 양쪽 끝 정렬 균등 배치 여백 똑같게 벌리기',
  },
  {
    id: 'vs-place-items-content', name: 'place-items / place-content', ko: '칸 안에서, 칸을 통째로', cat: 'vs', lv: 3, kind: 'vs',
    easy: '저마다 제 칸의 가운데에 놓으려면 place-items 를 써요. 여러 칸을 한 덩어리로 모아 상자의 가운데에 놓으려면 place-content 예요. 아이템이 하나뿐이면 둘이 똑같아 보여요.',
    pro: 'items 는 칸의 크기를 그대로 두고 칸 안의 아이템만 옮겨요. content 는 칸을 옮기는 것이라, 칸을 다 더해도 상자가 남을 때만 먹어요. 열이 1fr 이면 남는 너비가 없어서 가로로는 아무 일도 안 생겨요. auto 인 열은 가만두면 남는 자리를 나눠 가져 넓어져요. 여기에 place-content: center 를 주면 내용만큼으로 줄어 가운데에 모여요.',
    tips: ['하나만 다른 자리에 두려면 그 아이템에 place-self 를 줘요. 칸을 통째로 옮기는 content 에는 하나만 빼는 길이 없어요.', '둘은 같이 써도 돼요. content 로 묶음을 모으고, items 로 그 안의 키가 다른 아이콘과 글을 맞춰요.'],
    html: `<section>place-items
  <div class="items"><b>1</b><b>2</b><b>3</b><b>4</b></div>
</section>
<section>place-content
  <div class="content"><b>1</b><b>2</b><b>3</b><b>4</b></div>
</section>`,
    code: `section {
  display: inline-block;
  margin-right: 12px;
  vertical-align: top;
}
div {
  display: grid;
  grid-template-columns: auto auto;
  gap: 4px;
  width: 108px;
  height: 104px;
  background: #d3ddfc;
}
b {
  width: 30px;
  background: #3451c6;
  color: #fff;
  text-align: center;
}
.items { place-items: center; }
.content { place-content: center; }`,
    vs: {
      of: ['place-items', 'place-content'],
      rows: [
        ['옮기는 것', '칸 안의 아이템', '줄과 열 전체'],
        ['auto 인 열', '넓어진 채예요', '내용만큼 줄어요'],
        ['열이 1fr 이면', '그래도 먹어요', '가로는 안 먹어요'],
        ['하나만 다르게', 'place-self 로 돼요', '안 돼요'],
        ['알맞은 곳', '아이콘 칸, 달력', '한데 모은 단추판'],
      ],
    },
    see: ['place-items', 'place-content', 'place-self', 'vs-align-items-content', 'justify-items', 'vs-center-ways'],
    kw: '플레이스 아이템 콘텐트 차이 그리드 가운데 정렬 흩어짐 벌어짐 한데 모으기 place-items 안먹힘',
  },
  {
    id: 'vs-grow-shrink', name: 'flex-grow / flex-shrink', ko: '남을 때, 모자랄 때', cat: 'vs', lv: 3, kind: 'vs',
    easy: '자리가 남을 때 누가 늘지는 flex-grow, 모자랄 때 누가 줄지는 flex-shrink 로 정해요. 빈자리를 채울 찾기 칸에는 grow 를 1 로, 찌그러지면 안 되는 아이콘에는 shrink 를 0 으로 줘요.',
    pro: '둘이 한 줄에서 같이 일하는 때는 없어요. 처음 크기를 모두 더해 보고, 상자보다 작으면 grow 만, 크면 shrink 만 봐요. 초깃값도 달라요. grow 는 0 이라 시키지 않으면 안 늘고, shrink 는 1 이라 가만두면 다 같이 줄어요. grow 는 적은 숫자대로 나누지만, shrink 는 거기에 처음 크기를 곱해서 큰 것이 더 많이 줄어요.',
    tips: ['값을 바꿔도 그대로라면 거꾸로 만지고 있을 때가 많아요. 자리가 남는데 shrink 를, 모자라는데 grow 를 고치고 있는지 봐요.', 'flex-wrap: wrap 을 주면 모자라기 전에 줄부터 바뀌어서 shrink 가 일할 틈이 거의 없어요.'],
    html: `<p>flex-grow</p>
<div class="wide">
  <b>0</b><b class="grow">1</b>
</div>
<p>flex-shrink</p>
<div class="narrow">
  <b class="keep">0</b><b>1</b>
</div>`,
    code: `/* 네 칸 모두 100px 에서 시작해요 */
p { margin: 0 0 4px; }
div {
  display: flex;
  margin-bottom: 8px;
  outline: 3px dashed #3451c6;
}
b {
  flex-basis: 100px;
  background: #d3ddfc;
  line-height: 34px;
  text-align: center;
}
b:last-child { background: #ffd65a; }
.wide { width: 240px; }
.narrow { width: 140px; }
.grow { flex-grow: 1; }
.keep { flex-shrink: 0; }`,
    vs: {
      of: ['flex-grow', 'flex-shrink'],
      rows: [
        ['일하는 때', '자리가 남을 때', '자리가 모자랄 때'],
        ['초깃값', '0 (안 늘어요)', '1 (줄어요)'],
        ['나누는 셈', '적은 숫자대로', '큰 것이 더 많이'],
        ['어디까지', 'max-width 까지', '가장 긴 낱말까지'],
        ['흔히 쓰는 값', '채울 칸에 1', '아이콘, 사진에 0'],
      ],
    },
    see: ['flex-grow', 'flex-shrink', 'flex', 'vs-flex-1-auto', 'why-flex-shrink', 'why-flex-min-width'],
    kw: '플렉스 그로우 슈링크 차이 늘어나기 줄어들기 안 늘어남 안 줄어듦 찌그러짐 남는 공간 0 1 뜻',
  },
  {
    id: 'vs-transform-individual', name: 'transform / translate · rotate · scale', ko: '한 줄에 묶기, 따로 적기', cat: 'vs', lv: 3, kind: 'vs',
    easy: '마우스를 올리면 돌려 둔 카드가 커지는 것처럼, 하나만 따로 바꾸려면 rotate, scale, translate 로 나눠 적어요. 기울이기(skew)를 쓰거나 겹치는 차례가 중요하면 transform 에 묶어요.',
    pro: 'transform 은 속성 하나예요. :hover 에서 transform: scale(1.4) 로 다시 적으면 평소에 준 rotate() 가 통째로 사라져요. 따로 적은 scale 은 rotate 를 안 건드리고, 저마다 다른 시간으로 움직일 수도 있어요. 대신 겹치는 차례가 정해져 있어요. 어떻게 적든 옮기고, 돌리고, 키워요. transform 은 적은 차례대로라서, 돌린 다음 옮기면 기운 쪽으로 가요. 둘을 같이 적으면 합쳐져요.',
    tips: ['움직임 둘을 겹칠 때 편해요. 흔들리기는 rotate 로, 떠오르기는 translate 로 키프레임을 나누면 서로 안 지워요.', '따로 적는 셋은 2022년부터 세 브라우저에서 다 돼요. 더 옛 브라우저까지 챙길 때는 transform 에 묶어요.'],
    html: `<p>transform</p>
<div>
  <b class="all">평소</b><b class="all on">올리면</b>
</div>
<p>rotate, scale</p>
<div>
  <b class="each">평소</b><b class="each on">올리면</b>
</div>`,
    code: `/* .on 은 마우스를 올린 모습이에요 */
p { margin: 0; }
b {
  display: inline-block;
  margin: 14px 26px 14px 8px;
  padding: 2px 12px;
  background: #ffd65a;
}

.all { transform: rotate(-12deg); }
.all.on { transform: scale(1.4); }

.each { rotate: -12deg; }
.each.on { scale: 1.4; }`,
    vs: {
      of: ['transform', '따로 적기'],
      rows: [
        ['하나만 바꾸면', '나머지가 지워져요', '나머지는 남아요'],
        ['겹치는 차례', '적은 차례대로', '옮기고 돌리고 키워요'],
        ['시간을 다르게', '한꺼번에 움직여요', '저마다 정해요'],
        ['기울이기', 'skew() 로 돼요', '없어요'],
        ['알맞은 곳', '한 번에 굳힐 모양', '올렸을 때, 겹친 움직임'],
      ],
    },
    see: ['transform', 'translate', 'rotate', 'scale', 'why-transform-overwrite', 'fn-transform'],
    kw: '트랜스폼 덮어씌워짐 회전 사라짐 hover 하면 원래대로 여러 개 같이 쓰기 순서 개별 속성 scale rotate 같이',
  },
  {
    id: 'vs-easing', name: 'linear / ease / ease-in / ease-out', ko: '같은 시간, 다른 빠르기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '나타날 때는 ease-out, 사라질 때는 ease-in, 빙글빙글 도는 것은 linear 가 어울려요. 단추의 색이 바뀌는 정도라면 안 적어도 걸리는 ease 로 충분해요.',
    pro: '걸리는 시간은 넷이 똑같고, 그동안 나아가는 모양만 달라요. 시간이 절반 지났을 때 ease 는 80%, ease-out 은 68%, linear 는 50%, ease-in 은 32% 를 가 있어요. 처음에 확 나가는 ease 와 ease-out 은 누르자마자 움직여서 재빠르게 느껴져요. ease-in 은 거꾸로 가장 빠를 때 끝나요. 멈추는 자리가 눈에 보이면 뚝 끊긴 것 같으니, 화면 밖으로 나가거나 사라지는 것에만 써요.',
    tips: ['이름의 in 은 들어갈 때, out 은 나올 때예요. 그쪽이 느려요. ease-in 은 처음이, ease-out 은 끝이 부드러워요.', '개발자 도구에서 빠르기 이름 옆의 작은 곡선을 누르면, 곡선을 손으로 휘어 보면서 고를 수 있어요.'],
    html: `<p>linear <b class="linear"></b></p>
<p>ease <b class="ease"></b></p>
<p>ease-in <b class="ease-in"></b></p>
<p>ease-out <b class="ease-out"></b></p>`,
    code: `p {
  display: grid;
  grid-template-columns: 70px 150px;
  margin: 0 0 6px;
  padding-left: 8px;
  background: #dbe1ff;
}
/* 가는 길의 절반에서 출발해서, 멈춰 있어도 차이가 보여요 */
b {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #b3400a;
  animation: go 2s -0.7s infinite;
}
.linear { animation-timing-function: linear; }
.ease { animation-timing-function: ease; }
.ease-in { animation-timing-function: ease-in; }
.ease-out { animation-timing-function: ease-out; }

@keyframes go {
  70%, 100% { translate: 126px; }
}
@media (prefers-reduced-motion: reduce) {
  b { animation-play-state: paused; }
}`,
    still: 0,
    vs: {
      of: ['linear', 'ease', 'ease-in', 'ease-out'],
      rows: [
        ['느린 곳', '없어요', '끝', '처음', '끝'],
        ['절반이 지나면', '50%', '80%', '32%', '68%'],
        ['느낌', '기계처럼', '재빠르게', '무겁게', '사뿐하게'],
        ['알맞은 곳', '도는 표시', '색 바꾸기', '사라지기', '나타나기'],
      ],
    },
    see: ['transition-timing-function', 'ease-linear', 'ease-ease', 'ease-in', 'ease-out', 'ease-in-out'],
    kw: '이징 이지인 이지아웃 차이 가속 감속 애니메이션 속도 곡선 부드럽게 딱딱함 easing 뭐 쓰지',
  },
  {
    id: 'vs-fill-mode', name: 'none / forwards / backwards / both', ko: '기다릴 때와 끝난 뒤', cat: 'vs', lv: 3, kind: 'vs',
    easy: '끝난 모습으로 남기려면 forwards, 늦게 출발하는 것을 첫 장면으로 세워 두려면 backwards 를 줘요. 둘 다 바라면 both, 끝나고 제자리로 돌아와도 되면 안 적어요(none).',
    pro: 'forwards 는 끝난 뒤만, backwards 는 기다리는 때만 챙겨요. animation-delay 가 없으면 기다리는 때도 없어서 backwards 는 할 일이 없어요. 투명했다가 나타나는 카드에 늦은 출발만 주면, 다 보이는 채로 기다리다가 출발하는 순간 툭 사라져요. 이때 backwards 나 both 가 있어야 해요. reverse 로 돌리면 기다릴 때 to 의 모습, 끝난 뒤에 from 의 모습이 돼요.',
    tips: ['카드를 하나씩 차례로 나타나게 할 때는 delay 만 다르게 주고 both 를 같이 적어요. 안 그러면 뒤의 카드가 먼저 다 보여요.', 'forwards 나 both 로 남은 값은 :hover 규칙보다 세요. 나타난 카드가 마우스에 꿈쩍하지 않으면 backwards 로 바꿔 봐요.'],
    html: `<table>
  <tr>
    <th>값</th><th>기다릴 때</th><th>끝난 뒤</th>
  </tr>
  <tr>
    <th>none</th><td><b></b></td><td><b></b></td>
  </tr>
  <tr class="forwards">
    <th>forwards</th><td><b></b></td><td><b></b></td>
  </tr>
  <tr class="backwards">
    <th>backwards</th><td><b></b></td><td><b></b></td>
  </tr>
  <tr class="both">
    <th>both</th><td><b></b></td><td><b></b></td>
  </tr>
</table>`,
    code: `th { text-align: left; }
td {
  width: 76px;
  background: #dbe1ff;
}
/* 왼쪽 끝이 원래 자리예요. 99초 뒤에 출발하니 아직 기다려요 */
b {
  display: block;
  width: 20px;
  height: 20px;
  background: #b3400a;
  animation: go 1s 99s;
}
/* 99초 전에 출발한 셈이라 벌써 끝났어요 */
td + td b { animation-delay: -99s; }

.forwards b { animation-fill-mode: forwards; }
.backwards b { animation-fill-mode: backwards; }
.both b { animation-fill-mode: both; }

@keyframes go {
  from { translate: 28px; }
  to { translate: 56px; }
}`,
    vs: {
      of: ['none', 'forwards', 'backwards', 'both'],
      rows: [
        ['기다릴 때', '원래 모습', '원래 모습', '첫 장면', '첫 장면'],
        ['끝난 뒤', '원래 모습', '끝 장면', '원래 모습', '끝 장면'],
        ['알맞은 곳', '되풀이', '사라지기', '늦은 출발', '차례로 나타나기'],
      ],
    },
    see: ['animation-fill-mode', 'anim-forwards', 'animation-delay', 'at-keyframes', 'why-animation-reset', 'vs-anim-direction'],
    kw: '애니메이션 끝나면 원래대로 돌아감 마지막 모습 유지 멈춘 상태 유지 처음에 깜빡임 딜레이 포워드 백워드',
  },
  {
    id: 'vs-fill-stroke', name: 'fill / stroke', ko: '안을 칠하기, 선 긋기', cat: 'vs', lv: 2, kind: 'vs',
    easy: 'SVG 도형의 안쪽은 fill, 둘레의 선은 stroke 로 칠해요. 속이 찬 아이콘은 fill 로, 선으로 그린 아이콘은 stroke 로 색을 바꿔요.',
    pro: '초깃값이 거꾸로예요. fill 은 검정이라 아무것도 안 적어도 안이 까맣게 차고, stroke 는 none 이라 색을 적어야 선이 생겨요. 선은 윤곽에 반씩 걸쳐 그려져요. 그래서 같은 도형이라도 선을 그으면 굵기의 반만큼 커 보이고, 그림 틀의 가장자리에서는 잘려요. 둘은 따로따로라 같이 써도 되고, HTML 상자의 바탕과 테두리에는 안 먹어요.',
    tips: ['아이콘의 fill 을 바꿨더니 속이 꽉 차 뭉개졌다면 선으로 그린 그림이에요. fill: none 으로 되돌리고 stroke 를 바꿔요.', '색 자리에 currentColor 를 적어 두면 어느 쪽이든 color 하나로 바뀌어요. 단추의 글자색과도 저절로 맞아요.'],
    html: `<section>fill
  <svg class="fill" viewBox="0 0 64 56" aria-hidden="true">
    <path d="M20 46h26a10 10 0 0 0 0-20a15 15 0 0 0-28-4a12 12 0 0 0 2 24z"/>
  </svg>
</section>
<section>stroke
  <svg class="stroke" viewBox="0 0 64 56" aria-hidden="true">
    <path d="M20 46h26a10 10 0 0 0 0-20a15 15 0 0 0-28-4a12 12 0 0 0 2 24z"/>
  </svg>
</section>`,
    code: `section {
  display: inline-block;
  margin-right: 10px;
}
svg {
  display: block;
  width: 108px;
}
.fill { fill: #3451c6; }
.stroke {
  fill: none;
  stroke: #3451c6;
  stroke-width: 5;
}`,
    vs: {
      of: ['fill', 'stroke'],
      rows: [
        ['칠하는 곳', '도형의 안쪽', '둘레의 선'],
        ['초깃값', '검정', 'none (선 없음)'],
        ['같이 쓰는 것', 'fill-opacity', 'stroke-width'],
        ['그림의 크기', '그대로예요', '굵기의 반만큼 커져요'],
        ['알맞은 곳', '속이 찬 아이콘, 글자', '선 아이콘, 지도의 길'],
      ],
    },
    see: ['fill', 'stroke', 'stroke-width', 'val-currentcolor', 'idea-svg-css', 'paint-order'],
    kw: '필 스트로크 차이 svg 색 안 바뀜 아이콘 색 바꾸기 까맣게 나옴 검은색 선 아이콘 채우기 윤곽선',
  },
  {
    id: 'vs-anim-direction', name: 'normal / reverse / alternate', ko: '앞으로, 거꾸로, 오가기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '한쪽으로 계속 도는 것은 안 적어도 되는 normal, 둥실둥실 왔다 갔다 하는 것은 alternate 를 써요. reverse 는 만들어 둔 움직임을 거꾸로 한 번 더 쓰고 싶을 때 골라요.',
    pro: '키프레임은 하나인데 읽는 방향만 달라요. normal 은 한 번 끝날 때마다 처음 자리로 툭 튀어요. alternate 는 짝수 번째를 거꾸로 읽어서 튀는 데가 없어요. 거꾸로 읽을 때는 빠르기도 뒤집혀서 ease-in 이 ease-out 처럼 보여요. alternate 에서는 가는 길이 한 번, 오는 길이 또 한 번이에요. 한 번만 갔다 오려면 횟수를 2 로 적어요.',
    tips: ['나타난 창을 닫을 때 reverse 만 더하면 안 움직여요. 이름이 같은 애니메이션은 다시 시작하지 않거든요. 키프레임을 다른 이름으로 하나 더 둬요.', '끝에서부터 시작해서 오가게 하려면 alternate-reverse 를 적어요. 그네 둘을 엇갈리게 흔들 때 좋아요.'],
    html: `<p>normal → → <b class="normal"></b></p>
<p>reverse ← ← <b class="reverse"></b></p>
<p>alternate → ← <b class="alternate"></b></p>`,
    code: `p {
  display: grid;
  grid-template-columns: 112px 120px;
  margin: 0 0 10px;
  padding-left: 8px;
  background: #dbe1ff;
}
b {
  width: 30px;
  background: #b3400a;
  animation: go 1.6s linear infinite;
}
.normal { animation-direction: normal; }
.reverse { animation-direction: reverse; }
.alternate { animation-direction: alternate; }

@keyframes go { to { translate: 90px; } }
@media (prefers-reduced-motion: reduce) {
  b { animation: none; }
}`,
    still: 0.2,
    vs: {
      of: ['normal', 'reverse', 'alternate'],
      rows: [
        ['첫 번째', '앞으로', '거꾸로', '앞으로'],
        ['두 번째', '다시 앞으로', '다시 거꾸로', '거꾸로'],
        ['이어지는 곳', '툭 튀어요', '툭 튀어요', '매끄러워요'],
        ['한 번만 돌면', '끝 장면까지', '첫 장면까지', '끝 장면까지'],
        ['알맞은 곳', '빙글빙글 도는 것', '거꾸로 도는 것', '숨쉬기, 그네'],
      ],
    },
    see: ['animation-direction', 'anim-alternate', 'anim-infinite', 'animation-iteration-count', 'vs-fill-mode', 'vs-easing'],
    kw: '애니메이션 왔다갔다 반복 되돌아오기 거꾸로 재생 리버스 얼터네이트 끊김 뚝뚝 튐 왕복',
  },
  {
    id: 'vs-scale-width', name: 'scale / width', ko: '커 보이기, 진짜 넓어지기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '마우스를 올렸을 때 잠깐 커 보이게 하려면 scale, 정말로 넓어져서 옆의 것이 비켜야 하면 width 를 바꿔요. scale 은 글자까지 통째로 커지고 이웃 위에 겹쳐요.',
    pro: 'scale 은 다 그린 그림을 늘이는 것이라 자리는 그대로예요. offsetWidth 로 재면 커지기 전의 너비가 나오고, getBoundingClientRect() 는 커진 너비를 알려 줘요. width 는 자리부터 다시 셈해서 안의 글이 새로 나뉘고 옆과 아래가 밀려요. 움직이게 하면 장면마다 그 셈을 되풀이해서 무거워요. 그래도 접었다 펴는 옆 메뉴처럼 글이 눌려 보이면 안 되는 것은 width 로 해요.',
    tips: ['커진 카드가 다음 카드 밑으로 들어가면 z-index: 1 을 같이 줘요. position 을 준 카드끼리는 뒤에 적은 것이 위예요.', '플렉스 줄에서 width 를 키웠는데 그만큼 안 넓어지면, 자리가 모자라 도로 줄어든 거예요. flex-shrink: 0 을 줘요.'],
    html: `<p>scale</p>
<div>
  <b>서울</b><b class="scale">부산</b><b>제주</b>
</div>
<p>width</p>
<div>
  <b>서울</b><b class="width">부산</b><b>제주</b>
</div>`,
    code: `p { margin: 0 0 8px; }
div {
  display: flex;
  gap: 6px;
  margin-bottom: 14px;
}
b {
  width: 56px;
  background: #d3ddfc;
  line-height: 32px;
  text-align: center;
}
.scale, .width { background: #ffd65a; }

/* 둘 다 56px 의 1.5배, 84px 로 보여요 */
.scale { scale: 1.5; }
.width { width: 84px; }`,
    vs: {
      of: ['scale', 'width'],
      rows: [
        ['이웃', '안 밀려요. 겹쳐요', '옆으로 밀려요'],
        ['안의 글자', '같이 커져요', '크기는 그대로예요'],
        ['높이', '같이 커져요', '글에 따라 달라져요'],
        ['움직일 때', '가벼워요', '무거워요'],
        ['알맞은 곳', '올리면 커지는 카드', '접었다 펴는 메뉴'],
      ],
    },
    see: ['scale', 'width', 'idea-perf-animation', 'transform-origin', 'vs-translate-top', 'flex-shrink'],
    kw: '확대 크기 키우기 hover 커지게 옆으로 밀림 안 밀리게 글자까지 커짐 스케일 너비 차이 버벅임',
  },
  {
    id: 'vs-gradients', name: 'linear / radial / conic', ko: '한쪽으로, 둥글게, 빙 돌아', cat: 'vs', lv: 2, kind: 'vs',
    easy: '한쪽 끝에서 다른 쪽 끝으로 번지는 바탕은 linear, 한 점에서 빛처럼 퍼지는 것은 radial 이에요. 시곗바늘처럼 빙 돌며 바뀌는 것은 conic 이고, 원그래프도 이것으로 그려요.',
    pro: '색을 차례로 늘어놓는 것은 같고, 색 앞에 적는 것이 달라요. linear 는 to right 나 45deg 처럼 방향을 적어요. radial 은 circle 같은 모양을, conic 은 from 90deg 처럼 시작하는 각도를 적어요. 둘 다 at 뒤에 가운데를 정할 수 있어요. 색의 자리는 linear 와 radial 이 % 나 px, conic 이 % 나 각도로 적어요. 앞에 repeating- 을 붙이면 줄무늬, 과녁, 부챗살이 돼요.',
    tips: ['conic 의 첫 색과 끝 색이 다르면 맨 위에 선이 하나 보여요. 부드럽게 잇고 싶으면 끝에 첫 색을 한 번 더 적어요.', '파랑에서 노랑으로 갈 때 가운데가 탁하면 괄호 맨 앞에 in oklch 를 더해 봐요. 색을 섞는 길이 달라져요.'],
    html: `<section><i class="linear"></i>linear</section>
<section><i class="radial"></i>radial</section>
<section><i class="conic"></i>conic</section>`,
    code: `section {
  display: inline-block;
  margin-right: 8px;
  text-align: center;
}
i {
  display: block;
  width: 76px;
  height: 76px;
}
.linear { background: linear-gradient(90deg, #3451c6, #ffd65a, #b3400a); }
.radial { background: radial-gradient(#3451c6, #ffd65a, #b3400a); }
.conic { background: conic-gradient(#3451c6, #ffd65a, #b3400a); }`,
    vs: {
      of: ['linear', 'radial', 'conic'],
      rows: [
        ['색이 가는 길', '한쪽으로 곧게', '바깥으로 둥글게', '한 바퀴 빙'],
        ['맨 앞에 적는 것', '방향', '모양과 가운데', '각도와 가운데'],
        ['안 적으면', '위에서 아래로', '가운데의 타원', '맨 위에서 시작'],
        ['알맞은 곳', '배경, 단추', '빛, 그림자, 점', '원그래프'],
      ],
    },
    see: ['fn-linear-gradient', 'fn-radial-gradient', 'fn-conic-gradient', 'fn-repeating-gradient', 'fn-gradient-in', 'make-pie'],
    kw: '그라데이션 종류 그러데이션 차이 선형 원형 방사형 원뿔 무지개 배경 번지는 색 원그래프 리니어 래디얼 코닉',
  },
  {
    id: 'vs-mask-clip', name: 'mask / clip-path', ko: '서서히 가리기, 딱 자르기', cat: 'vs', lv: 3, kind: 'vs',
    easy: '동그라미나 말풍선처럼 가장자리가 또렷한 모양으로 자르려면 clip-path 를 써요. 끝이 서서히 사라지게 하거나 그림의 모양을 빌려 쓰려면 mask 예요.',
    pro: 'clip-path 는 선 하나로 안과 밖을 나눠서 반쯤 보이는 곳이 없어요. mask 는 가리개 그림의 투명도를 따라가서 반투명한 곳은 반투명하게 보여요. 누르는 자리도 달라요. clip-path 로 잘린 곳을 누르면 그 뒤의 것이 눌리고, mask 로 가린 곳은 안 보여도 그대로 눌려요. 모양을 움직이기에는 clip-path 가 편해요. 같은 함수끼리는 숫자만 바꿔도 부드럽게 이어져요.',
    tips: ['아이콘 파일을 mask 에 넣고 background-color 를 주면 원하는 색으로 찍혀요. img 로 넣으면 못 바꾸는 색이에요.', 'HTML 파일을 더블클릭해서 열면 크롬과 사파리에서는 mask 에 그림 파일을 쓴 요소가 통째로 안 보여요. 서버로 띄워서 봐요.'],
    html: `<section>mask
  <img class="mask" src="mountain.svg" alt="">
</section>
<section>clip-path
  <img class="clip" src="mountain.svg" alt="">
</section>`,
    code: `section {
  display: inline-block;
  margin-right: 14px;
}
img {
  display: block;
  width: 104px;
  height: 104px;
  object-fit: cover;
}
.mask { mask: radial-gradient(closest-side, #000 40%, transparent); }
.clip { clip-path: circle(); }`,
    vs: {
      of: ['mask', 'clip-path'],
      rows: [
        ['가장자리', '서서히 비칠 수 있어요', '늘 또렷해요'],
        ['모양을 적는 법', '그림, 그라디언트', '도형 함수, 점'],
        ['가린 곳을 누르면', '눌려요', '안 눌려요'],
        ['모양 움직이기', '까다로워요', '쉬워요'],
        ['알맞은 곳', '흐려지는 끝, 아이콘', '동그라미, 말풍선'],
      ],
    },
    see: ['mask', 'clip-path', 'mask-image', 'mask-gradient', 'fn-basic-shape', 'idea-svg-css'],
    kw: '마스크 클립패스 차이 이미지 모양대로 자르기 페이드 서서히 사라짐 투명해지게 아이콘 색 바꾸기 안 보임',
  },
  {
    id: 'vs-filter-backdrop', name: 'filter / backdrop-filter', ko: '나를 흐리기, 뒤를 흐리기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '사진 자체에 흐림이나 흑백을 입히려면 filter 를 써요. 글은 또렷하게 두고 뒤에 비치는 사진만 흐리게 하려면 backdrop-filter 예요.',
    pro: 'filter 는 요소를 자식까지 한 장으로 합친 다음 효과를 줘요. 판에 blur(3px) 를 주면 판 위의 글까지 뭉개지고, 자식에서 되돌릴 길이 없어요. backdrop-filter 는 요소 밑에 벌써 그려진 것을 떠서 흐리고, 요소는 그 위에 또렷하게 올려요. 그래서 바탕이 비쳐야 해요. 불투명한 색을 깔면 아무 일도 없는 것처럼 보여요. 적는 함수는 똑같고, 둘을 같이 적어도 돼요.',
    tips: ['배경 사진을 흐렸더니 글까지 흐려졌다면 사진을 ::before 로 옮기고 그것에만 filter 를 줘요. 글은 자식이라 같이 흐려진 거예요.', '흑백 사진에 마우스를 올리면 색이 돌아오는 꾸밈은 filter 예요. grayscale(1) 을 :hover 에서 grayscale(0) 으로 바꿔요.'],
    html: `<section>filter
  <div><b class="filter">제주 18도</b></div>
</section>
<section>backdrop-filter
  <div><b class="backdrop">제주 18도</b></div>
</section>`,
    code: `section {
  display: inline-block;
  margin-right: 10px;
}
div {
  display: grid;
  place-items: center;
  width: 110px;
  height: 92px;
  background: url(mountain.svg) center / cover;
}
b {
  padding: 16px 12px;
  background: rgb(255 255 255 / 0.4);
}
.filter { filter: blur(3px); }
.backdrop { backdrop-filter: blur(5px); }`,
    vs: {
      of: ['filter', 'backdrop-filter'],
      rows: [
        ['흐려지는 것', '나와 내 자식 모두', '내 뒤에 비친 것'],
        ['안의 글', '같이 흐려져요', '또렷해요'],
        ['바탕색', '아무래도 돼요', '비쳐야 보여요'],
        ['다 되는 때', '아주 예전부터', '2024년부터'],
        ['알맞은 곳', '흑백 사진, 그림자', '유리판, 비치는 머리말'],
      ],
    },
    see: ['filter', 'backdrop-filter', 'fn-blur', 'make-glass', 'vs-opacity-alpha', 'vs-box-drop-shadow'],
    kw: '필터 백드롭 차이 블러 배경만 흐리게 글자까지 흐려짐 유리 효과 글래스 뒤 흐림 배경 이미지 블러',
  },
  {
    id: 'vs-radius-px-percent', name: '12px / 50% / 999px', ko: '카드, 동그라미, 알약', cat: 'vs', lv: 2, kind: 'vs',
    easy: 'border-radius 에 무엇을 적을지예요. 카드와 입력 칸의 모서리는 12px 처럼 길이로 적어요. 정사각형 사진을 동그랗게 자를 때는 50%, 양 끝이 반원인 알약 모양은 999px 이에요.',
    pro: '길이로 적으면 상자가 커져도 모서리의 둥글기가 그대로예요. 50% 는 가로 반지름을 너비의 반, 세로 반지름을 높이의 반으로 잡아서 넓은 상자는 달걀 모양이 돼요. 999px 처럼 상자보다 큰 값은 이웃한 모서리와 안 겹칠 때까지 모두 같은 비율로 줄어요. 그래서 반지름이 짧은 변의 반이 되고, 양 끝이 딱 반원이에요. 정사각형에서는 50% 와 999px 이 똑같은 동그라미예요.',
    tips: ['가로로 긴 사진에 50% 를 주면 달걀이 돼요. aspect-ratio: 1 과 object-fit: cover 로 정사각형부터 만들어요.', '카드에 퍼센트를 쓰면 카드가 넓어질 때마다 모서리도 커져서 크기가 다른 카드끼리 안 맞아요. 카드는 길이로 적어요.'],
    html: `<div>
  <b class="px">12px</b><b class="half">50%</b><b class="pill">999px</b>
</div>
<div class="square">
  <b class="px"></b><b class="half"></b><b class="pill"></b>
</div>`,
    code: `div {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}
b {
  width: 78px;
  height: 46px;
  background: #3451c6;
  color: #fff;
  line-height: 46px;
  text-align: center;
}
.square b {
  width: 46px;
  margin-inline: 16px;
}
.px { border-radius: 12px; }
.half { border-radius: 50%; }
.pill { border-radius: 999px; }`,
    vs: {
      of: ['12px', '50%', '999px'],
      rows: [
        ['넓은 상자에서', '살짝 둥글어요', '달걀 모양', '알약 모양'],
        ['정사각형에서', '살짝 둥글어요', '동그라미', '동그라미'],
        ['상자가 커지면', '그대로예요', '같이 커져요', '늘 반원이에요'],
        ['알맞은 곳', '카드, 입력 칸', '얼굴 사진', '단추, 이름표'],
      ],
    },
    see: ['border-radius', 'make-btn-pill', 'make-avatar', 'unit-percent', 'idea-nested-radius', 'aspect-ratio'],
    kw: '보더 래디우스 둥글게 원 만들기 동그랗게 타원 됨 찌그러짐 알약 버튼 모서리 50% 100% 9999px 차이',
  },
  {
    id: 'vs-underline-border', name: 'text-decoration / border-bottom', ko: '글자의 밑줄, 상자의 밑줄', cat: 'vs', lv: 2, kind: 'vs',
    easy: '글 속의 링크나 낱말에 긋는 밑줄은 text-decoration 이에요. 제목 아래를 끝까지 가르는 선은 border-bottom 으로 그어요. 하나는 글자를 따라가고 하나는 상자를 따라가요.',
    pro: 'text-decoration 은 줄마다 글자 길이만큼 그어지고, g 나 j 처럼 내려오는 글자를 만나면 끊겨요. 굵기는 text-decoration-thickness, 거리는 text-underline-offset 으로 정해요. 자리를 안 차지해서 아래가 안 밀려요. border-bottom 은 상자의 맨 아래에 하나만 그어지고 굵기만큼 자리를 차지해요. 다만 링크처럼 인라인인 요소에 주면 이것도 줄마다 그어져요.',
    tips: ['예전에는 밑줄을 굵게 하거나 띄우려고 링크에 border-bottom 을 썼어요. 2021년부터는 text-decoration 쪽만으로 다 돼요.', '물결 밑줄은 text-decoration 에만 있어요. underline wavy 로 적고, 맞춤법이 틀린 낱말을 표시할 때 써요.'],
    html: `<section>text-decoration
  <p class="text">Jeju 봄 여행<br>사진 모음</p>
</section>
<section>border-bottom
  <p class="border">Jeju 봄 여행<br>사진 모음</p>
</section>`,
    code: `section {
  display: inline-block;
  margin-right: 10px;
}
p {
  width: 108px;
  margin: 6px 0 0;
  font-size: 18px;
}
.text {
  text-decoration: underline #b3400a;
  text-decoration-thickness: 3px;
}
.border { border-bottom: 3px solid #b3400a; }`,
    vs: {
      of: ['text-decoration', 'border-bottom'],
      rows: [
        ['선의 길이', '글자만큼', '상자만큼'],
        ['두 줄이 되면', '줄마다 그어요', '맨 아래에 하나예요'],
        ['내려오는 글자', '피해서 끊겨요', '안 닿아요'],
        ['자리', '안 차지해요', '굵기만큼 차지해요'],
        ['알맞은 곳', '링크, 강조한 낱말', '제목 아래 선, 고른 탭'],
      ],
    },
    see: ['text-decoration', 'border-sides', 'text-underline-offset', 'text-decoration-skip-ink', 'make-underline-grow', 'vs-border-shadow'],
    kw: '밑줄 긋는 법 밑줄 굵기 밑줄 간격 띄우기 언더라인 링크 밑줄 제목 밑줄 구분선 글자 길이만큼 보더 바텀',
  },
  {
    id: 'vs-letter-word-spacing', name: 'letter-spacing / word-spacing', ko: '글자 사이, 띄어쓴 사이', cat: 'vs', lv: 2, kind: 'vs',
    easy: '글자끼리 붙거나 벌어져 보이면 letter-spacing, 띄어쓴 자리만 넓히거나 좁히려면 word-spacing 을 써요. 한글 본문은 그대로 두는 것이 가장 잘 읽혀요.',
    pro: '띄어쓴 자리에는 letter-spacing 도 먹어요. 글자마다 뒤에 붙는 값이라, 10px 을 주면 앞 낱말의 끝 글자 뒤에 한 번, 빈칸 뒤에 한 번 붙어서 낱말 사이는 20px 이 벌어져요. 좁힐 때도 두 배로 좁아져요. 그래서 글자 사이를 줄이면 낱말끼리 붙어 보여요. word-spacing 은 빈칸에만 더해요. 둘 다 물려받고, 같이 주면 빈칸에서 합쳐져요.',
    tips: ['글자 사이를 -0.02em 줄였더니 낱말이 붙어 보이면 word-spacing: 0.04em 을 더해요. 줄어든 만큼 되돌아와요.', "제목을 벌리려고 '제 주 여 행' 처럼 빈칸을 넣지 않아요. 찾기에도 안 걸리고 낭독기도 한 글자씩 읽어요."],
    html: `<p>letter-spacing
  <b class="letter">내일은 제주로 가요</b>
</p>
<p>word-spacing
  <b class="word">내일은 제주로 가요</b>
</p>`,
    code: `p { margin: 0 0 12px; }
b {
  display: block;
  width: max-content;
  background: #ffd65a;
  font-size: 19px;
}
.letter { letter-spacing: 7px; }
.word { word-spacing: 28px; }`,
    vs: {
      of: ['letter-spacing', 'word-spacing'],
      rows: [
        ['벌어지는 곳', '모든 글자 사이', '띄어쓴 자리만'],
        ['10px 을 주면', '글자 10px, 낱말 20px', '낱말만 10px'],
        ['붙여 쓴 글에서', '그래도 벌어져요', '그대로예요'],
        ['다른 이름', '자간', '어간'],
        ['알맞은 곳', '영어 대문자, 큰 제목', '붙어 보이는 낱말'],
      ],
    },
    see: ['letter-spacing', 'word-spacing', 'font-kerning', 'word-break', 'idea-korean-type', 'text-align'],
    kw: '자간 어간 글자 간격 단어 간격 띄어쓰기 간격 넓게 좁게 레터 스페이싱 워드 스페이싱 글자 벌리기',
  },
  {
    id: 'vs-italic-oblique', name: 'italic / oblique', ko: '따로 그린 글자, 눕힌 글자', cat: 'vs', lv: 3, kind: 'vs',
    easy: '글자를 기울일 때는 italic 을 쓰면 돼요. oblique 는 기울기를 바꿀 수 있는 가변 글꼴에서 각도를 정할 때만 필요해요. 기기에 깔린 보통 글꼴에서는 둘이 거의 똑같이 보여요.',
    pro: 'italic 은 기울여 쓰는 글자로 따로 그려 둔 꼴이에요. 예시의 a 와 f 를 보면 획의 모양부터 달라요. oblique 는 똑바로 선 글자를 그대로 눕힌 꼴이에요. 기기에 깔린 글꼴은 기울인 꼴이 하나뿐이면 어느 쪽으로 적어도 대개 그것이 나와요. 예시의 글꼴도 그래서, 눕힌 꼴은 skewX() 로 본떠 그렸어요. 한글 글꼴처럼 하나도 없으면 브라우저가 똑바른 글자를 눕혀서 흉내 내요.',
    tips: ['한글을 기울이면 대개 억지로 눕힌 글자라 긴 글은 읽기 힘들어요. 강조하려면 굵기나 색을 바꿔요.', 'oblique 10deg 처럼 각도를 적어도 크롬과 사파리에서는 보통 글꼴이 그 각도로 안 기울어요. 기울기 축(slnt)이 든 가변 글꼴인지 봐요.'],
    html: `<section>보통 <b>afe</b></section>
<section>italic <b class="italic">afe</b></section>
<section>oblique <b class="oblique">afe</b></section>`,
    code: `section {
  display: inline-block;
  margin-right: 14px;
}
b {
  display: block;
  font: 50px/1.3 Georgia, serif;
}
.italic { font-style: italic; }

/* 이 글꼴은 oblique 라고 적어도 italic 이 나와서, 모양만 본떠요 */
.oblique { transform: skewX(-14deg); }`,
    vs: {
      of: ['italic', 'oblique'],
      rows: [
        ['글자의 꼴', '기울여 따로 그렸어요', '선 글자를 눕혔어요'],
        ['각도', '못 정해요', 'oblique 10deg'],
        ['글꼴에 하나뿐이면', '있는 것을 써요', '대개 있는 것을 써요'],
        ['처음부터 이런 태그', 'em, i, cite', '없어요'],
        ['알맞은 곳', '거의 모든 기울임', '가변 글꼴의 각도'],
      ],
    },
    see: ['font-style', 'font-synthesis', 'font-variation-settings', 'html:em', 'html:i', 'idea-korean-type'],
    kw: '이탤릭 오블리크 차이 기울임꼴 기울인 글씨 기울기 각도 안 기울어짐 한글 이탤릭 사선 글자',
  },
  {
    id: 'vs-marker-before', name: '::marker / ::before', ko: '있던 표시, 새로 단 표시', cat: 'vs', lv: 3, kind: 'vs',
    easy: '목록 앞에 있는 점이나 번호의 색과 굵기만 바꾸려면 ::marker 를 써요. 번호를 동그라미에 넣거나 자리를 옮기려면 원래 표시를 없애고 ::before 로 새로 달아요.',
    pro: '::marker 는 벌써 있는 표시를 꾸며요. 색, 글꼴, content 처럼 정해진 것만 먹고 background, padding, margin 은 무시돼요. ::before 는 없던 상자를 하나 만드는 것이라 무엇이든 꾸밀 수 있어요. 대신 list-style: none 으로 원래 표시를 지우고 content 를 적어야 해요. 번호는 counter(list-item) 으로 가져와요. 표시를 지운 목록은 사파리의 낭독기가 목록으로 안 읽어서 role="list" 를 붙여요.',
    tips: ['점과 글 사이를 벌리려는데 ::marker 에 margin 이 안 먹으면 li 에 padding-left 를 줘요. 점은 그대로 있고 글만 물러나요.', '::marker 의 content 로 점을 다른 글자로 바꾸는 것은 사파리에서 27.3(2026년 12월)부터 돼요. 그 전에는 list-style-type 에 적어요.'],
    html: `<section>::marker
  <ol class="marker">
    <li>우산</li>
    <li>지도</li>
    <li>모자</li>
  </ol>
</section>
<section>::before
  <ol class="before" role="list">
    <li>우산</li>
    <li>지도</li>
    <li>모자</li>
  </ol>
</section>`,
    code: `section {
  display: inline-block;
  width: 110px;
}
ol {
  margin: 4px 0 0;
  padding-left: 24px;
}
li { margin-bottom: 6px; }
.marker li::marker {
  color: #b3400a;
  font-weight: bold;
}
.before {
  padding-left: 0;
  list-style: none;
}
.before li::before {
  content: counter(list-item);
  display: inline-block;
  width: 24px;
  margin-right: 8px;
  border-radius: 50%;
  background: #b3400a;
  color: #fff;
  text-align: center;
}`,
    vs: {
      of: ['::marker', '::before'],
      rows: [
        ['하는 일', '있는 표시를 꾸며요', '새 상자를 만들어요'],
        ['바탕, 여백, 너비', '안 먹어요', '다 먹어요'],
        ['미리 할 일', '없어요', '표시 지우기, content'],
        ['번호', '저절로 나와요', 'counter() 로 꺼내요'],
        ['알맞은 곳', '점의 색, 번호의 굵기', '동그라미 번호, 체크'],
      ],
    },
    see: ['marker', 'before', 'list-style-type', 'marker-none', 'fn-counter', 'content'],
    kw: '목록 점 색 바꾸기 번호 색 바꾸기 li 점 꾸미기 불릿 동그라미 번호 마커 배경 안먹힘 여백 안먹힘',
  },
  {
    id: 'vs-hover-active', name: ':hover / :active', ko: '올려 둘 때, 누르는 동안', cat: 'vs', lv: 2, kind: 'vs',
    easy: '마우스를 올려 두기만 해도 달라지게 하려면 :hover, 누르고 있는 짧은 동안 눌린 느낌을 주려면 :active 를 써요. 단추에는 둘 다 주고 :active 를 뒤에 적어요.',
    pro: '누르고 있는 단추에는 마우스도 올라가 있어서 둘에 모두 맞아요. 세기가 같으니 뒤에 적은 쪽이 이겨요. :hover 를 뒤에 적으면 눌러도 아무 변화가 없는 단추가 돼요. 누른 채 단추 밖으로 나가면 :hover 는 풀리고 :active 는 손을 뗄 때까지 남아요. 휴대폰에는 올려 두는 동작이 없어서, 누른 :hover 가 다른 곳을 누를 때까지 안 풀리기도 해요.',
    tips: ['지금 보는 메뉴에 :active 를 쓰면 손을 떼자마자 풀려요. 그 일은 .active 같은 class 나 aria-current 가 해요. 이름만 닮았어요.', '링크를 네 가지로 꾸밀 때는 :link, :visited, :hover, :active 차례로 적어요. 뒤의 것이 이겨야 하는 차례예요.'],
    html: `<button>평소</button>
<button class="hover">:hover</button>
<button class="active">:active</button>`,
    code: `button {
  min-height: 48px;
  padding: 0 14px;
  border: 0;
  border-radius: 10px;
  background: #3451c6;
  color: #fff;
  font: bold 16px system-ui;
}
/* class 는 마우스 없이도 그 모습을 보려고 붙였어요 */
button:hover, .hover {
  background: #1f2a5c;
  box-shadow: 0 5px 8px rgb(0 0 0 / 0.35);
}
button:active, .active {
  background: #b3400a;
  box-shadow: none;
  translate: 0 4px;
}`,
    vs: {
      of: [':hover', ':active'],
      rows: [
        ['맞는 때', '올려 둔 동안', '누르고 있는 동안'],
        ['누른 채 벗어나면', '풀려요', '뗄 때까지 남아요'],
        ['적는 차례', '먼저', '뒤에'],
        ['휴대폰에서', '누른 뒤에 남기도 해요', '떼면 풀려요'],
        ['알맞은 곳', '누를 수 있다고 알리기', '눌렸다고 알리기'],
      ],
    },
    see: ['hover', 'active', 'vs-focus', 'mq-hover', 'why-hover-order', 'idea-hover-touch'],
    kw: '호버 액티브 차이 마우스 올렸을 때 클릭했을 때 누르는 순간 버튼 눌림 효과 active 안먹힘 클릭 색',
  },
  {
    id: 'vs-invalid-user-invalid', name: ':invalid / :user-invalid', ko: '처음부터, 건드린 뒤부터', cat: 'vs', lv: 2, kind: 'vs',
    easy: '틀린 칸을 붉게 칠할 때는 :user-invalid 를 써요. 사람이 적고 떠난 뒤에야 칠해져요. :invalid 는 아직 아무것도 안 적은 필수 칸까지 페이지를 열자마자 칠해요.',
    pro: '맞고 틀린 것을 따지는 규칙은 같아요. required, type, pattern 을 봐요. 다른 것은 때예요. :invalid 는 지금 값만 보고 늘 대답해요. :user-invalid 는 값을 고치고 칸을 떠나거나 보내기를 누른 다음부터 대답하고, 그 뒤로는 한 글자 고칠 때마다 바로 바뀌어요. 그래서 맞게 고치는 순간 붉은색이 사라져요. :invalid 는 form:invalid button 처럼 지금 다 채웠는지 물을 때 어울려요.',
    tips: ['빈 필수 칸을 눌렀다가 그냥 지나치면 :user-invalid 는 안 맞아요. 보내기를 눌러야 붉어져요.', ':user-invalid 는 2023년부터 세 브라우저에서 다 돼요. :invalid 와 쉼표로 묶으면 모르는 옛 브라우저가 둘 다 버리니 따로 적어요.'],
    html: `<label>:invalid
  <input class="now" type="email" placeholder="bom@example.com" required>
</label>
<label>:user-invalid
  <input class="later" type="email" placeholder="bom@example.com" required>
</label>`,
    code: `label {
  display: block;
  margin-bottom: 10px;
}
input {
  display: block;
  box-sizing: border-box;
  width: 214px;
  height: 42px;
  padding: 0 10px;
  border: 3px solid #7a83b8;
  border-radius: 8px;
  font-size: 16px;
}
.now:invalid { border-color: #b3400a; }
.later:user-invalid { border-color: #b3400a; }`,
    vs: {
      of: [':invalid', ':user-invalid'],
      rows: [
        ['페이지를 열면', '벌써 붉어요', '그대로예요'],
        ['적는 동안', '한 글자마다 따져요', '떠날 때까지 기다려요'],
        ['보내기를 누르면', '이미 붉어요', '빈 칸도 붉어져요'],
        ['맞게 고치면', '바로 풀려요', '바로 풀려요'],
        ['알맞은 곳', '보내기 단추 흐리게', '틀린 칸 알리기'],
      ],
    },
    see: ['valid', 'user-invalid', 'user-valid', 'make-input', 'pick-invalid-form', 'html:attr-required'],
    kw: '입력 칸 빨간 테두리 처음부터 빨개요 폼 검사 유효성 검사 필수 입력 이메일 형식 오류 표시 언제',
  },
  {
    id: 'vs-first-child-type', name: ':first-child / :first-of-type', ko: '맨 앞 하나, 태그마다 하나', cat: 'vs', lv: 2, kind: 'vs',
    easy: '형제 가운데 맨 앞의 하나를 고르려면 :first-child 를 써요. 제목 뒤에 오는 첫 문단은 p:first-of-type 으로 골라요. 태그를 안 적은 :first-of-type 은 태그마다 하나씩 골라요.',
    pro: ':first-child 는 태그를 안 가리고 맨 앞자리 하나예요. p:first-child 는 첫 문단이 아니라 맨 앞자리이면서 p 인 것이라서, 앞에 h4 가 있으면 아무것도 안 골라져요. :first-of-type 은 같은 태그끼리 줄을 세워 저마다 첫째를 골라요. 그래서 태그가 셋 섞인 상자에서는 셋이 골라져요. class 는 둘 다 안 봐요. 같은 class 가운데 첫째는 :nth-child(1 of .note) 로 골라요.',
    tips: ['띄어쓰기 하나로 뜻이 바뀌어요. .note :first-child 는 .note 안에서 맨 앞인 것들, .note:first-child 는 스스로 맨 앞인 .note 예요.', '카드 맨 위의 빈틈을 없애려고 첫 여백을 지울 때는 :first-child 예요. 앞에 제목이 있는 문단의 여백은 남아야 하니까요.'],
    html: `<div>:first-child
  <section class="child">
    <h4>h4</h4>
    <p>p</p>
    <p>p</p>
    <b>b</b>
  </section>
</div>
<div>:first-of-type
  <section class="type">
    <h4>h4</h4>
    <p>p</p>
    <p>p</p>
    <b>b</b>
  </section>
</div>`,
    code: `div {
  display: inline-block;
  width: 104px;
  margin-right: 10px;
}
section > * {
  display: block;
  margin: 4px 0 0;
  padding: 0 10px;
  background: #e3e6f5;
}

.child > :first-child { background: #ffd65a; }
.type > :first-of-type { background: #ffd65a; }`,
    vs: {
      of: [':first-child', ':first-of-type'],
      rows: [
        ['세는 법', '형제를 모두 한 줄로', '같은 태그끼리 따로'],
        ['한 상자에서', '하나를 골라요', '태그 종류만큼 골라요'],
        ['앞에 제목이 있으면', 'p 는 안 골라져요', '첫 p 를 골라요'],
        ['class', '안 봐요', '안 봐요'],
        ['알맞은 곳', '맨 앞의 여백 지우기', '제목 뒤의 첫 문단'],
      ],
    },
    see: ['first-child', 'first-of-type', 'vs-nth-child-of-type', 'pick-nth-of', 'last-child', 'vs-descendant-child'],
    kw: '첫 번째 요소 선택 첫 문단만 안먹힘 first-child 안됨 첫째 자식 같은 태그 첫 번째 맨 위 여백 없애기',
  },
  {
    id: 'vs-nesting-plain', name: '겹쳐 적기 / 풀어 적기', ko: '규칙 속에 넣기, 따로 두기', cat: 'vs', lv: 3, kind: 'vs',
    easy: '카드 하나의 꾸밈을 한곳에 모아 읽고 싶으면 규칙 안에 겹쳐 적고, 여기저기서 같이 쓰는 규칙은 풀어 적어요. 화면에 나오는 모습은 같아요. 세 겹이 넘으면 풀어요.',
    pro: '겹쳐 적은 .trip { b { … } } 는 .trip b 와 같은 것을 골라요. 그런데 세기는 달라질 수 있어요. 바깥에 .trip, #main 처럼 여럿을 적으면 안쪽 규칙은 어디서나 가장 센 #main 만큼 세져요. 풀어 적은 .trip b, #main b 는 저마다 제 세기예요. &-title 처럼 이름을 이어 붙이는 것은 Sass 나 Less 같은 도구에서만 돼요. 안쪽을 태그 이름으로 시작하는 것까지 세 브라우저에서 다 되는 것은 2023년 12월부터예요.',
    tips: ['파일에서 .trip b 를 찾으면 겹쳐 적은 규칙은 안 걸려요. 여럿이 함께 쓰는 이름은 풀어 적는 편이 찾기 쉬워요.', '바깥 요소에 마우스를 올린 것은 &:hover 로 붙여 적어요. & 를 빼고 :hover 만 적으면 안에 든 것들의 이야기가 돼요.'],
    html: `<pre class="trip"><b>겹쳐 적기</b>
.trip {
  b { … }
}</pre>
<pre class="flat"><b>풀어 적기</b>
.flat { … }
.flat b { … }</pre>`,
    code: `pre {
  display: inline-block;
  margin: 0 8px 0 0;
  font: 15px/1.6 monospace;
  vertical-align: top;
}

.trip {
  padding: 12px;
  background: #eef0ff;
  b { background: #ffd65a; }
}

.flat {
  padding: 12px;
  background: #eef0ff;
}
.flat b { background: #ffd65a; }`,
    vs: {
      of: ['겹쳐 적기', '풀어 적기'],
      rows: [
        ['모이는 곳', '한 규칙 안에', '규칙마다 따로'],
        ['바깥 이름', '한 번만 적어요', '줄마다 되풀이해요'],
        ['세기', '바깥에서 가장 센 것', '저마다 제 세기'],
        ['파일에서 찾기', '이름이 나뉘어 어려워요', '그대로 찾아져요'],
        ['알맞은 곳', '부품 하나의 꾸밈', '같이 쓰는 규칙'],
      ],
    },
    see: ['nesting', 'is', 'idea-specificity', 'idea-sass', 'at-scope', 'vs-descendant-child'],
    kw: 'css 네스팅 중첩 쓸까 말까 안쪽에 규칙 넣기 sass 처럼 앰퍼샌드 & 뜻 중괄호 안에 중괄호 안먹힘',
  },
  {
    id: 'vs-import-link', name: '@import / <link>', ko: '이어서 받기, 나란히 받기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '사이트의 CSS 파일은 HTML 에서 <link> 로 이어요. 여러 파일을 한꺼번에 받아서 빨라요. @import 는 빌드 도구가 한 파일로 합쳐 주거나 남의 CSS 를 계층에 넣을 때만 써요.',
    pro: '@import 로 부른 파일은 그 줄이 든 CSS 를 먼저 받아 봐야 있는 줄 알아요. a.css 가 b.css 를 부르고 b.css 가 또 다른 파일을 부르면 하나씩 차례로 기다려요. 그동안 첫 화면은 비어 있어요. <link> 는 HTML 을 읽는 동안 모두 보여서 나란히 받아요. @import 만 되는 일도 있어요. 주소 뒤에 layer(lib) 를 붙이면 그 파일의 보통 규칙이 모두 계층 밖의 내 규칙에 져요.',
    tips: ['내려받은 CSS 안에 @import 가 숨어 있기도 해요. 개발자 도구의 네트워크 칸에서 혼자 계단처럼 늦게 시작하는 CSS 를 찾아봐요.', '<link> 를 여러 개 적으면 세기가 같을 때 뒤의 파일이 이겨요. 라이브러리를 먼저, 내 CSS 를 나중에 둬요.'],
    html: `<p>@import</p>
<div class="import">
  <b>HTML</b><b>a.css</b><b>b.css</b>
</div>
<p>link</p>
<div class="link">
  <b>HTML</b><b>a.css</b><b>b.css</b>
</div>`,
    code: `/* 파일을 받는 때예요. 오른쪽으로 갈수록 나중이에요 */
p { margin: 0; }
div {
  display: grid;
  grid-template-columns: repeat(3, 72px);
  gap: 3px;
  margin-bottom: 10px;
}
b {
  background: #3451c6;
  color: #fff;
  text-align: center;
}
b:last-child { background: #b3400a; }

/* b.css 가 시작하는 칸이 달라요 */
.import b:last-child { grid-area: 2 / 3; }
.link b:last-child { grid-area: 2 / 2; }`,
    vs: {
      of: ['@import', '<link>'],
      rows: [
        ['받는 차례', '하나 읽고 그다음 것', '한꺼번에'],
        ['적는 곳', 'CSS 파일의 맨 앞', 'HTML 의 head'],
        ['계층에 넣기', 'layer(lib) 로 돼요', '못 해요'],
        ['인쇄할 때만', '주소 뒤에 print', 'media="print"'],
        ['알맞은 곳', '합쳐 줄 파일', '사이트의 CSS 전부'],
      ],
    },
    see: ['at-import', 'html:link', 'at-import-layer', 'at-layer', 'idea-ways', 'idea-critical-css'],
    kw: 'css 파일 연결 불러오기 외부 스타일시트 임포트 링크 차이 느림 로딩 순서 css 여러 개 합치기',
  },
  {
    id: 'vs-important-specificity', name: '!important / 센 선택자', ko: '값에 붙이기, 선택자 늘리기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '내 CSS 끼리 부딪히면 선택자를 조금 더 자세히 적어서 이겨요. !important 는 못 고치는 남의 CSS 를 덮을 때와, 늘 지켜져야 하는 숨김 class 에만 붙여요.',
    pro: '센 선택자는 명시도로 견줘서 이겨요. 다음 사람도 조금 더 세게 적거나 뒤에 적으면 다시 바꿀 수 있어요. !important 는 명시도를 보기 전에 이겨 버려서, 그 뒤로는 !important 를 붙인 것끼리만 다투게 돼요. 둘 다 피하는 길은 @layer 예요. 라이브러리를 앞 계층에 넣어 두면 내 규칙은 선택자가 약해도 이겨요. 다만 !important 끼리는 거꾸로 앞 계층이 이겨요.',
    tips: ['왜 지는지는 개발자 도구에 나와요. 줄이 그어진 선언이 진 것이고, 크롬에서는 선택자에 마우스를 올리면 명시도도 보여요.', '세기만 조금 올리려면 .btn.btn 처럼 같은 class 를 한 번 더 적어요. 부모 이름을 줄줄이 붙이는 것보다 옮겨 쓰기 쉬워요.'],
    html: `<div class="card">
  <p class="weak">.weak 은 져요</p>
  <p class="strong">.card .strong 은 이겨요</p>
  <p class="force">!important 도 이겨요</p>
</div>`,
    code: `/* 먼저 있던 규칙이에요. 세기는 (0, 1, 1) */
.card p {
  width: 200px;
  margin: 0 0 8px;
  padding: 6px 12px;
  background: #d3ddfc;
}

/* 셋 다 노랑으로 바꾸려고 해요 */
.weak { background: #ffd65a; }
.card .strong { background: #ffd65a; }
.force { background: #ffd65a !important; }`,
    vs: {
      of: ['!important', '센 선택자'],
      rows: [
        ['견주는 차례', '명시도보다 먼저', '계층 다음에'],
        ['style 속성을', '이겨요', '못 이겨요'],
        ['다시 덮으려면', '또 !important 로만', '조금 더 세게'],
        ['계층끼리는', '앞 계층이 이겨요', '뒤 계층이 이겨요'],
        ['알맞은 곳', '남의 CSS, 숨김 class', '내 CSS 전부'],
      ],
    },
    see: ['idea-important', 'idea-specificity', 'idea-cascade', 'at-layer', 'where', 'why-specificity'],
    kw: '임포턴트 우선순위 덮어쓰기 안먹힘 css 안 바뀜 무시됨 라이브러리 스타일 덮기 명시도 이기는 법',
  },
  {
    id: 'vs-inherit-initial', name: 'inherit / initial / unset / revert', ko: '무엇으로 되돌리나', cat: 'vs', lv: 3, kind: 'vs',
    easy: '부모와 똑같게 하려면 inherit, 브라우저가 처음 보여 주던 모습으로 되돌리려면 revert 를 써요. unset 은 꾸밈을 비우고 새로 꾸밀 때, initial 은 부모의 영향까지 끊을 때 써요.',
    pro: '부모가 주황 글씨일 때 링크의 글자색을 견줘 볼게요. inherit 과 unset 은 주황, initial 은 검정, revert 는 브라우저의 파랑이에요. border 처럼 안 물려받는 속성에서는 unset 도 initial 처럼 선을 지우고, inherit 만 부모의 선을 그대로 가져와요. unset 은 물려받는 속성이면 inherit 처럼, 아니면 initial 처럼 돼요. initial 은 태그를 안 봐서 div 의 display 까지 inline 으로 바꿔요.',
    tips: ['initial 을 처음 모습으로 알고 썼다가 제목의 크기와 굵기가 다 풀리곤 해요. 브라우저의 처음 모습은 revert 예요.', '@layer 를 나눠 쓴다면 revert-layer 도 있어요. 지금 계층에서 준 것만 걷어 내고 앞 계층의 값으로 돌아가요.'],
    html: `<div>
  <a class="inherit" href="#">inherit</a>
  <a class="initial" href="#">initial</a>
  <a class="unset" href="#">unset</a>
  <a class="revert" href="#">revert</a>
</div>`,
    code: `/* 바깥 상자가 부모예요 */
div {
  padding: 14px;
  border: 4px dashed #b3400a;
  color: #b3400a;
  font: bold 20px/1.8 system-ui;
}

.inherit { all: inherit; }
.initial { all: initial; }
.unset { all: unset; }
.revert { all: revert; }`,
    vs: {
      of: ['inherit', 'initial', 'unset', 'revert'],
      rows: [
        ['돌아가는 곳', '부모의 값', '표준의 초깃값', '둘 가운데 하나', '브라우저 기본'],
        ['링크의 색', '부모 색', '검정', '부모 색', '파랑'],
        ['단추의 선', '부모의 선', '없어요', '없어요', '원래 선'],
        ['제목의 굵기', '부모만큼', '보통', '부모만큼', '굵게'],
        ['알맞은 곳', '링크 색, 글꼴', '영향 끊기', '새로 꾸미기', '되살리기'],
      ],
    },
    see: ['val-inherit', 'val-initial', 'val-unset', 'val-revert', 'val-revert-layer', 'all'],
    kw: '초기화 되돌리기 원래대로 기본값으로 스타일 지우기 인헤릿 이니셜 언셋 리버트 차이 all unset',
  },
  {
    id: 'vs-css-sass-variable', name: '--변수 / $변수', ko: 'CSS 변수, Sass 변수', cat: 'vs', lv: 3, kind: 'vs',
    easy: '어두운 모드처럼 화면에서 바뀌어야 하는 값은 --main 같은 CSS 변수에 담아요. $main 같은 Sass 변수는 CSS 파일을 만들 때 값으로 바뀌고 사라져요. 화면 폭의 숫자처럼 미리 정해지는 값에 써요.',
    pro: '브라우저는 $main 이라는 이름을 한 번도 못 봐요. 파일을 만들 때 그 자리에 #3451c6 이 적히고 끝이라, 그 뒤로는 바꿀 길이 없어요. --main 은 브라우저 안에 살아 있는 속성이에요. 부모에게서 물려받고, class 하나나 JS 한 줄로 바꾸면 쓰는 곳이 모두 따라 바뀌어요. 대신 속성의 값 자리에만 쓸 수 있어요. @media 의 조건에는 Sass 변수만 돼요.',
    tips: ['Sass 파일에서 --main: $blue 라고 적으면 $blue 라는 글자가 그대로 나가요. 이때만 # 과 중괄호로 감싸 적어야 색이 들어가요.', '같은 색을 두 가지로 적어 두면 곧 어긋나요. 색과 간격은 CSS 변수로 모으고, 조건에 쓸 숫자만 Sass 변수로 남겨요.'],
    html: `<section>낮
  <b class="css">--main</b>
  <b class="sass">$main</b>
</section>
<section class="night">밤
  <b class="css">--main</b>
  <b class="sass">$main</b>
</section>`,
    code: `section {
  --main: #3451c6;
  --ink: #fff;
  display: inline-block;
  padding: 8px 14px 14px;
  background: #eef0ff;
}
.night {
  --main: #ffd65a;
  --ink: #1f2a5c;
  background: #1f2a5c;
  color: #fff;
}
b {
  display: block;
  margin-top: 8px;
  padding: 4px 12px;
}
.css {
  background: var(--main);
  color: var(--ink);
}
/* Sass 파일에는 background: $main; 이라고 적혀 있었어요 */
.sass {
  background: #3451c6;
  color: #fff;
}`,
    vs: {
      of: ['--변수', '$변수'],
      rows: [
        ['바뀌는 때', '화면에서 언제든', '파일을 만들 때만'],
        ['브라우저가 보는 것', '변수 그대로', '바꿔 넣은 값만'],
        ['물려받기', '자식이 물려받아요', '없어요'],
        ['@media 의 조건', '못 써요', '쓸 수 있어요'],
        ['알맞은 곳', '색, 글꼴, 간격', '화면 폭의 숫자'],
      ],
    },
    see: ['idea-custom-property', 'fn-var', 'idea-sass', 'idea-dark-mode', 'mq-breakpoints', 'vs-property-var'],
    kw: 'sass scss 변수 css 변수 차이 달러 변수 다크 모드 색 바꾸기 var 안먹힘 미디어쿼리에 변수 싸스',
  },
  {
    id: 'vs-property-var', name: '@property / --변수', ko: '종류를 알려 주기, 그냥 담기', cat: 'vs', lv: 3, kind: 'vs',
    easy: '값을 담아 여기저기서 쓰기만 한다면 그냥 담은 CSS 변수로 충분해요. 변수를 부드럽게 움직이거나 틀린 값이 들어오는 것을 막으려면 @property 로 무슨 값인지 먼저 알려 줘요.',
    pro: '그냥 담은 변수는 브라우저에게 글자일 뿐이에요. 0% 와 100% 사이에 무엇이 있는지 몰라서 움직임이 중간 없이 툭 바뀌어요. @property 로 퍼센트라고 알려 주면 40%, 50% 를 셈해서 부드럽게 이어요. 틀린 값이 올 때도 달라요. 그냥 담은 변수는 틀린 값을 들고 있다가 쓰는 곳을 망가뜨리고, 등록한 변수는 그 값을 버리고 초깃값이나 물려받은 값을 써요. 2024년부터 세 브라우저에서 다 돼요.',
    tips: ['그라디언트에는 transition 이 안 먹어요. 그 안의 각도나 색을 등록한 변수로 바꾸면 부드럽게 움직여요.', '등록한 이름은 페이지 전체에서 하나예요. 라이브러리와 겹치지 않게 --trip-angle 처럼 앞말을 붙여요.'],
    html: `<section>@property<b class="typed"></b></section>
<section>--변수<b class="plain"></b></section>`,
    code: `@property --typed {
  syntax: '<percentage>';
  inherits: false;
  initial-value: 0%;
}
section { display: inline-block; }
b {
  display: block;
  width: 92px;
  height: 92px;
  margin-right: 18px;
  border-radius: 50%;
  animation: fill 4s linear -1.6s infinite alternate;
}
/* 쉼표 뒤는 변수가 비어 있을 때 대신 쓰는 값이에요 */
.typed { background: conic-gradient(#3451c6 var(--typed, 40%), #d3ddfc 0); }
.plain { background: conic-gradient(#3451c6 var(--plain, 0%), #d3ddfc 0); }

@keyframes fill {
  from { --plain: 0%; }
  to {
    --typed: 100%;
    --plain: 100%;
  }
}
@media (prefers-reduced-motion: reduce) {
  b { animation-play-state: paused; }
}`,
    still: 0,
    vs: {
      of: ['@property', '--변수'],
      rows: [
        ['움직이면', '부드럽게 이어져요', '중간 없이 바뀌어요'],
        ['틀린 값이 오면', '버리고 초깃값으로', '쓰는 곳이 깨져요'],
        ['물려받기', '끌 수 있어요', '늘 물려받아요'],
        ['적는 일', '따로 한 번 등록해요', '바로 담아요'],
        ['알맞은 곳', '움직이는 색, 각도', '나머지 전부'],
      ],
    },
    see: ['at-property', 'idea-custom-property', 'fn-var', 'at-keyframes', 'js:css-register-property', 'vs-css-sass-variable'],
    kw: 'css 변수 애니메이션 안됨 변수 트랜지션 안먹힘 그라데이션 부드럽게 움직이기 프로퍼티 등록 타입',
  },
  {
    id: 'vs-min-max-media', name: '@media min-width / max-width', ko: '좁은 쪽부터, 넓은 쪽부터', cat: 'vs', lv: 2, kind: 'vs',
    easy: '새로 만드는 사이트는 좁은 화면을 바탕에 적고 min-width 로 넓은 화면을 덧붙여요. PC 화면만 있던 사이트를 휴대폰에 맞춰 고칠 때는 max-width 로 좁은 화면만 덮는 편이 빨라요.',
    pro: 'min-width: 600px 은 600px 이상, max-width: 600px 은 600px 이하에서 맞아요. 둘을 섞으면 딱 600px 에서 두 규칙이 함께 걸려요. 좁은 화면은 위에서 아래로 쌓기만 하면 돼서 바탕으로 삼기 쉬워요. 거꾸로 넓은 화면을 바탕에 두면, 나눠 둔 열을 좁은 화면에서 도로 풀어야 해서 지우는 규칙이 늘어요. min-width 는 작은 수부터, max-width 는 큰 수부터 적어야 뒤의 것이 알맞게 이겨요.',
    tips: ['경계가 겹치는 것이 싫으면 (width >= 600px) 와 (width < 600px) 로 적어요. 2023년부터 세 브라우저에서 다 돼요.', '한 파일에서 둘을 섞지 않아요. 어떤 폭에서 무엇이 이기는지 셈하느라 시간을 다 써요. 하나로 정하고 맞춰요.'],
    html: `<section>좁은 화면
  <div class="phone">
    <p class="min">min-width</p>
    <p class="max">max-width</p>
  </div>
</section>
<section>넓은 화면
  <div class="wide">
    <p class="min">min-width</p>
    <p class="max">max-width</p>
  </div>
</section>`,
    code: `/* 상자 둘로 본떠요. 진짜 화면이면 @container 자리에 @media 를 적어요 */
section {
  display: inline-block;
  margin-right: 8px;
}
div {
  container-type: inline-size;
  width: 92px;
  border: 4px solid #1f2a5c;
}
.wide { width: 128px; }
p {
  margin: 8px;
  padding: 4px 0;
  background: #e3e6f5;
  text-align: center;
}
@container (min-width: 110px) {
  .min { background: #ffd65a; }
}
@container (max-width: 110px) {
  .max { background: #ffd65a; }
}`,
    vs: {
      of: ['min-width', 'max-width'],
      rows: [
        ['맞는 화면', '그 폭 이상', '그 폭 이하'],
        ['바탕에 적는 것', '좁은 화면', '넓은 화면'],
        ['덧붙이는 일', '열을 나눠요', '열을 도로 풀어요'],
        ['적는 차례', '작은 수부터', '큰 수부터'],
        ['알맞은 곳', '새로 만드는 사이트', '이미 있는 PC 사이트'],
      ],
    },
    see: ['mq-width', 'mq-range', 'mq-breakpoints', 'idea-mobile-first', 'idea-responsive', 'vs-media-container'],
    kw: '미디어쿼리 민위드스 맥스위드스 차이 모바일 퍼스트 데스크톱 퍼스트 반응형 순서 뭐부터 600px 이상 이하',
  },
  {
    id: 'vs-reset-normalize', name: 'reset / normalize', ko: '싹 지우기, 고르게 맞추기', cat: 'vs', lv: 3, kind: 'vs',
    easy: '제목과 단추까지 모두 새로 그리는 서비스 화면은 리셋으로 기본 꾸밈을 싹 지우고 시작해요. 블로그나 안내문처럼 글이 많은 사이트는 기본 꾸밈을 남겨 두는 노멀라이즈가 편해요.',
    pro: '리셋은 제목의 크기, 목록의 점, 단추의 테두리를 모두 없애서 밋밋한 글만 남겨요. 그래서 쓰는 태그마다 모습을 다시 정해야 하고, 빠뜨린 태그는 본문과 똑같이 보여요. 노멀라이즈는 단추의 글자 크기나 안쪽 여백처럼 브라우저마다 다른 곳만 골라 같게 맞춰요. 제목은 여전히 제목처럼 보이니 바꾸고 싶은 것만 덮어쓰면 돼요.',
    tips: ['리셋으로 제목이 본문처럼 보여도 태그는 h2 그대로 둬요. 낭독기와 검색은 보이는 크기가 아니라 태그를 봐요.', '어느 쪽이든 @layer 에 넣어 맨 앞에 둬요. 그러면 선택자가 약한 내 규칙도 늘 이겨요.'],
    html: `<section class="reset">reset
  <h2>짐 싸기</h2>
  <ul>
    <li>우산</li>
    <li>모자</li>
  </ul>
</section>
<section class="normalize">normalize
  <h2>짐 싸기</h2>
  <ul>
    <li>우산</li>
    <li>모자</li>
  </ul>
</section>`,
    code: `section {
  display: inline-block;
  width: 96px;
  margin-right: 8px;
  padding: 8px 12px;
  background: #eef0ff;
  vertical-align: top;
}

/* 무슨 태그든 기본 꾸밈을 지워요 */
.reset * {
  margin: 0;
  padding: 0;
  font: inherit;
  list-style: none;
}

/* 제목의 크기와 여백만 어디서나 같게 맞춰요 */
.normalize h2 {
  margin: 4px 0;
  font-size: 1.5em;
}`,
    vs: {
      of: ['reset', 'normalize'],
      rows: [
        ['제목', '본문과 같아져요', '크고 굵은 그대로'],
        ['목록의 점', '사라져요', '남아요'],
        ['브라우저의 차이', '지워서 없애요', '다른 곳만 맞춰요'],
        ['그다음 할 일', '쓰는 태그 모두 꾸미기', '바꿀 것만 덮어쓰기'],
        ['알맞은 곳', '디자인이 따로 있는 앱', '글이 많은 사이트'],
      ],
    },
    see: ['idea-reset', 'all', 'val-revert', 'idea-style-origin', 'box-sizing', 'at-layer'],
    kw: '리셋 css 노멀라이즈 초기화 기본 스타일 없애기 여백 제거 브라우저 차이 뭐 써야 전체 선택자 별표',
  },
  {
    id: 'vs-aspect-padding', name: 'aspect-ratio / padding-top', ko: '비율 적기, 여백으로 버티기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '가로세로 비율을 지키는 칸은 aspect-ratio 한 줄로 만들어요. padding-top 을 퍼센트로 주는 것은 그 속성이 없던 때의 방법이에요. 옛 코드에서 만나면 뜻만 알아 두고 새로 쓰지 않아요.',
    pro: 'padding-top 의 퍼센트는 부모의 너비가 기준이에요. 56.25% 를 주면 너비의 16분의 9만큼 위가 비어요. 그런데 이것은 높이가 아니라 여백이라서, 글을 넣으면 그 아래로 밀리고 상자가 길어져요. 그래서 안에 넣은 것을 absolute 로 띄워 빈자리를 덮어야 했어요. aspect-ratio 는 높이를 정해 주는 것이라 글이 맨 위에서부터 들어가요. 2021년부터 세 브라우저에서 다 돼요.',
    tips: ['옛 코드를 바꿀 때는 셋을 같이 지워요. 부모의 padding-top 과 height: 0, 안에 든 것의 position: absolute 예요.', '지도나 영상을 끼운 iframe 에 width: 100% 와 aspect-ratio: 16 / 9 를 바로 줘요. 감싸는 div 가 필요 없어요.'],
    html: `<section>aspect-ratio
  <div class="ratio"><b>제주</b></div>
</section>
<section>padding-top
  <div class="padding"><b>제주</b></div>
</section>`,
    code: `section {
  display: inline-block;
  width: 112px;
  margin-right: 8px;
  vertical-align: top;
}
div { background: #d3ddfc; }
b {
  display: block;
  background: #ffd65a;
  text-align: center;
}

/* 둘 다 16 대 9 로 만들려고 해요 */
.ratio { aspect-ratio: 16 / 9; }
.padding { padding-top: 56.25%; }`,
    vs: {
      of: ['aspect-ratio', 'padding-top'],
      rows: [
        ['글을 넣으면', '맨 위부터 들어가요', '빈자리 아래로 밀려요'],
        ['적는 값', '16 / 9', '56.25%'],
        ['기준', '제 너비나 높이', '부모의 너비'],
        ['필요한 태그', '하나', '감싸는 것까지 둘'],
        ['알맞은 곳', '새로 만드는 칸 전부', '옛 코드 읽을 때'],
      ],
    },
    see: ['aspect-ratio', 'unit-percent', 'why-percent-padding', 'idea-percentage', 'idea-photo-ratio', 'object-fit'],
    kw: '비율 유지 16:9 유튜브 영상 반응형 56.25% 패딩 꼼수 정사각형 만들기 높이 0 iframe 비율',
  },
  {
    id: 'vs-grid-areas-lines', name: 'grid-area / grid-column', ko: '이름으로 놓기, 번호로 놓기', cat: 'vs', lv: 3, kind: 'vs',
    easy: '머리말, 메뉴, 본문처럼 자리가 정해진 페이지 틀은 이름으로 놓아요. 화면이 좁아지면 이름을 그린 줄만 다시 적어요. 사진 하나만 두 칸으로 넓히거나 조금 겹칠 때는 선 번호로 놓아요.',
    pro: '이름은 부모에 그려 두고 자식은 제 이름만 적어요. 그래서 배치를 바꿀 때 부모 한 곳만 고쳐요. 번호는 자식마다 몇 번 선에서 몇 번 선까지인지 적어요. 열을 하나 끼워 넣으면 그 뒤의 번호를 모두 고쳐야 해요. 대신 span 2 처럼 칸 수만 적을 수도 있어서 몇 개가 들어올지 몰라도 돼요. 이웃한 둘을 한 칸만 겹치게 놓는 것도 번호로 해요. 이름 하나는 네모난 자리를 통째로만 가리켜요.',
    tips: ['둘은 섞어 써도 돼요. grid-column: side / main 이라고 적으면 side 가 시작하는 선부터 main 이 끝나는 선까지 걸쳐요.', '어느 쪽으로 옮겨도 Tab 키와 낭독기는 HTML 에 적힌 차례로 가요. 읽는 차례는 태그의 차례로 맞춰요.'],
    html: `<section>이름
  <div class="areas">
    <b class="head">head</b>
    <b class="side">side</b>
    <b class="main">main</b>
  </div>
</section>
<section>번호
  <div class="lines">
    <b class="one">1 / 3</b>
    <b class="two">1 / 2</b>
    <b class="three">2 / 3</b>
  </div>
</section>`,
    code: `section {
  display: inline-block;
  margin-right: 10px;
}
div {
  display: grid;
  grid-template-columns: 46px 62px;
  grid-auto-rows: 40px;
  gap: 4px;
}
b {
  background: #d3ddfc;
  line-height: 40px;
  text-align: center;
}

.areas { grid-template-areas: 'head head' 'side main'; }
.head { grid-area: head; }
.side { grid-area: side; }
.main { grid-area: main; }

.one { grid-column: 1 / 3; }
.two { grid-column: 1 / 2; }
.three { grid-column: 2 / 3; }`,
    vs: {
      of: ['이름', '번호'],
      rows: [
        ['적는 곳', '부모에 한 번 그려요', '자식마다 적어요'],
        ['화면마다 바꾸기', '부모만 고쳐요', '번호를 다 고쳐요'],
        ['두 칸 넓히기', '이름을 이어 적어요', '몇 칸인지 적어요'],
        ['조금만 겹치기', '못 해요', '돼요'],
        ['알맞은 곳', '페이지의 큰 틀', '사진첩, 겹치는 그림'],
      ],
    },
    see: ['grid-template-areas', 'grid-area', 'grid-column', 'grid-row', 'why-grid-area-name', 'make-holy-grail'],
    kw: '그리드 영역 이름 선 번호 라인 배치 방법 grid-template-areas grid-row 차이 span 겹치기 레이아웃 뭐가 편해',
  },
  {
    id: 'vs-template-auto-rows', name: 'grid-template-rows / grid-auto-rows', ko: '정해 둔 줄, 생겨나는 줄', cat: 'vs', lv: 3, kind: 'vs',
    easy: '머리말, 본문, 꼬리말처럼 줄이 몇 개인지 아는 틀에는 grid-template-rows 를 써요. 카드가 몇 장 들어올지 모르는 목록에는 저절로 생기는 줄의 높이를 정하는 grid-auto-rows 를 써요.',
    pro: 'grid-template-rows: 40px 은 첫 줄 하나만 정해요. 둘째 줄부터는 저절로 생긴 줄이라 글의 높이만큼이에요. grid-auto-rows: 40px 은 그렇게 생긴 줄 모두에 먹어요. 둘을 같이 적으면 정해 둔 줄을 먼저 쓰고 그다음부터 grid-auto-rows 를 써요. 끝에서 첫째 선을 뜻하는 -1 은 정해 둔 줄까지만 세요. 줄이 저절로 생긴 목록에서 grid-row: 1 / -1 을 주면 한 줄만 차지해요.',
    tips: ['달력은 요일 줄만 grid-template-rows 로 낮게 두고 날짜 줄은 grid-auto-rows 로 맞춰요. 다섯 주든 여섯 주든 높이가 같아요.', '글이 늘어날 수 있으면 40px 대신 minmax(40px, auto) 로 적어요. 못 박은 높이를 넘긴 글은 아랫줄과 겹쳐요.'],
    html: `<section>template
  <div class="template">
    <b>1</b><b>2</b><b>3</b>
    <b>4</b><b>5</b><b>6</b>
  </div>
</section>
<section>auto
  <div class="auto">
    <b>1</b><b>2</b><b>3</b>
    <b>4</b><b>5</b><b>6</b>
  </div>
</section>`,
    code: `section {
  display: inline-block;
  margin-right: 12px;
  vertical-align: top;
}
div {
  display: grid;
  grid-template-columns: 48px 48px;
  gap: 4px;
}
b {
  background: #d3ddfc;
  text-align: center;
}

.template { grid-template-rows: 40px; }
.auto { grid-auto-rows: 40px; }

/* 노란 칸이 높이를 정해 준 줄이에요 */
.template b:nth-child(-n + 2) { background: #ffd65a; }
.auto b { background: #ffd65a; }`,
    vs: {
      of: ['template', 'auto'],
      rows: [
        ['정하는 줄', '적은 수만큼만', '저절로 생긴 줄 모두'],
        ['카드가 늘면', '글 높이로 들쭉날쭉', '높이가 그대로예요'],
        ['값이 여럿이면', '첫 줄부터 하나씩', '돌아가며 되풀이해요'],
        ['1 / -1 을 주면', '모든 줄에 걸쳐요', '한 줄만 차지해요'],
        ['알맞은 곳', '줄 수가 정해진 틀', '늘어나는 목록'],
      ],
    },
    see: ['grid-template-rows', 'grid-auto-columns', 'fn-minmax', 'grid-auto-flow', 'display-grid', 'vs-grid-areas-lines'],
    kw: '그리드 줄 높이 같게 첫 줄만 높이 적용됨 나머지 줄 높이 자동 행 암시적 트랙 카드 높이 통일 달력',
  },
  {
    id: 'vs-subgrid-nested', name: 'subgrid / 새 grid', ko: '부모 열 쓰기, 새로 나누기', cat: 'vs', lv: 3, kind: 'vs',
    easy: '목록의 줄마다 이름과 기온이 위아래로 딱 맞아야 하면 subgrid 를 써요. 줄마다 grid 를 새로 만들면 저마다 제 글에 맞춰 열을 나눠서 어긋나요. 이웃과 맞출 것이 없는 카드 안은 새 grid 로 충분해요.',
    pro: '새 grid 의 auto 열은 제 안에 든 글만 보고 너비를 정해요. 아랫줄에 더 긴 이름이 있어도 몰라요. subgrid 는 열을 만들지 않고 부모의 열을 빌려요. 모든 줄의 글을 함께 보고 가장 긴 것에 맞춘 너비라서 어느 줄이든 같은 자리에서 나뉘어요. 칸 수도 부모에서 차지한 만큼이에요. 그래서 줄마다 grid-column: 1 / -1 로 끝까지 걸쳐 줘요. 2023년부터 세 브라우저에서 다 돼요.',
    tips: ['subgrid 를 줬는데 이름과 기온이 위아래로 쌓이면 걸치기를 빠뜨린 거예요. 한 칸만 차지해서 나눌 열이 하나뿐이에요.', '열의 너비를 80px 처럼 못 박을 수 있으면 새 grid 로도 줄이 맞아요. 글이 얼마나 길지 모를 때 subgrid 가 필요해요.'],
    html: `<section>subgrid
  <dl class="sub">
    <div><dt>섬</dt><dd>12도</dd></div>
    <div><dt>바닷가</dt><dd>3도</dd></div>
    <div><dt>산골</dt><dd>-8도</dd></div>
  </dl>
</section>
<section>새 grid
  <dl class="own">
    <div><dt>섬</dt><dd>12도</dd></div>
    <div><dt>바닷가</dt><dd>3도</dd></div>
    <div><dt>산골</dt><dd>-8도</dd></div>
  </dl>
</section>`,
    code: `section {
  display: inline-block;
  margin-right: 12px;
}
dl, dd { margin: 0; }
dl, dl div {
  display: grid;
  gap: 4px;
}
dt, dd {
  padding: 3px 7px;
  background: #d3ddfc;
}
dd { background: #ffd65a; }

.sub { grid-template-columns: auto auto; }
.sub div {
  grid-column: 1 / -1;
  grid-template-columns: subgrid;
}

.own div { grid-template-columns: auto auto; }`,
    vs: {
      of: ['subgrid', '새 grid'],
      rows: [
        ['열의 너비', '모든 줄이 함께 정해요', '줄마다 따로 정해요'],
        ['이웃 줄과', '딱 맞아요', '어긋나요'],
        ['칸 수', '부모에서 차지한 만큼', '마음대로'],
        ['간격', '부모 것을 물려받아요', '새로 적어요'],
        ['알맞은 곳', '줄을 맞출 목록, 카드', '혼자 쓰는 카드 안'],
      ],
    },
    see: ['subgrid', 'display-grid', 'grid-template-columns', 'idea-equal-height', 'display-contents', 'grid-column'],
    kw: '서브그리드 중첩 그리드 줄 안 맞음 열 맞추기 카드 제목 높이 맞추기 그리드 안에 그리드 정렬 어긋남',
  },
  {
    id: 'vs-columns-grid', name: 'columns / grid', ko: '아래로 쌓기, 옆으로 놓기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '긴 글을 신문처럼 나누거나 키가 다른 사진을 빈틈없이 쌓을 때는 columns 를 써요. 새 글부터 차례대로 옆으로 봐야 하는 카드 목록과 페이지 틀은 grid 로 놓아요.',
    pro: 'columns 는 안에 든 것을 한 줄기로 보고 첫 단을 위에서 아래로 채운 다음 옆 단으로 넘어가요. 문단 하나도 여러 단에 이어 흐르고, 카드는 바로 위 카드 밑에 붙어요. 대신 둘째 글이 첫째의 옆이 아니라 아래로 가요. grid 는 자식 하나에 칸 하나를 주고 옆으로 채워요. 한 줄의 높이가 가장 큰 것에 맞춰져서 작은 카드 밑에는 빈자리가 남아요.',
    tips: ['columns 에 height 까지 정하면 넘친 만큼 단이 옆으로 더 생겨서 화면이 가로로 굴러가요. 높이는 내용에 맡겨요.', '옆으로 채우면서 빈틈도 없애는 display: grid-lanes 가 새로 나왔어요. 아직 사파리에서만 돼서 다른 곳에서 볼 모습도 정해 둬요.'],
    html: `<section>columns
  <div class="columns">
    <b>1</b><b>2</b><b>3</b><b>4</b><b>5</b><b>6</b>
  </div>
</section>
<section>grid
  <div class="grid">
    <b>1</b><b>2</b><b>3</b><b>4</b><b>5</b><b>6</b>
  </div>
</section>`,
    code: `section {
  display: inline-block;
  width: 108px;
  margin-right: 14px;
  vertical-align: top;
}
div { gap: 4px; }
b {
  display: block;
  height: 26px;
  background: #d3ddfc;
  text-align: center;
}
b:nth-child(3n + 1) {
  height: 52px;
  background: #ffd65a;
}

.columns { columns: 3; }
.columns b {
  break-inside: avoid;
  margin-bottom: 4px;
}
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
}`,
    vs: {
      of: ['columns', 'grid'],
      rows: [
        ['채우는 차례', '위에서 아래로', '왼쪽에서 오른쪽으로'],
        ['키가 다르면', '빈틈없이 붙어요', '줄마다 빈자리가 남아요'],
        ['긴 문단 하나', '여러 단에 이어져요', '한 칸에 다 들어가요'],
        ['여러 칸 걸치기', '모든 단에만 돼요', '몇 칸이든 돼요'],
        ['알맞은 곳', '긴 글, 사진 쌓기', '카드 목록, 페이지 틀'],
      ],
    },
    see: ['columns', 'column-count', 'display-grid', 'make-masonry', 'why-column-break', 'display-grid-lanes'],
    kw: '다단 컬럼 그리드 차이 메이슨리 핀터레스트 배치 세로로 채우기 순서 이상함 벽돌 쌓기 신문 단 나누기',
  },
] satisfies CssEntry[]

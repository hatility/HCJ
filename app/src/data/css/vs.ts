// 헷갈리는 짝: 비슷한 속성 · 값 · 선택자를 나란히 견줘요. 표(vs)의 한 줄은 [견줄 것, 첫째는, 둘째는 …] 이에요
import type { CssEntry } from '../../types'

export default [
  {
    id: 'vs-margin-padding', name: 'margin / padding', ko: '바깥 여백과 안쪽 여백', cat: 'vs', lv: 2, kind: 'vs',
    easy: '둘 다 빈 자리를 만들어요. margin 은 상자 바깥에서 남과 떨어지게 하고, padding 은 상자 안에서 내용과 테두리를 떨어뜨려요.',
    pro: '배경색은 padding 을 지나 테두리 밑까지 칠해지고 margin 은 늘 비쳐 보여요. 눌리는 자리도 테두리까지예요. 위아래로 붙은 블록의 margin 은 큰 쪽 하나로 합쳐지지만 padding 은 합쳐지지 않아요. margin 에는 음수와 auto 를 쓸 수 있고 padding 에는 못 써요. 퍼센트는 둘 다 담고 있는 상자의 너비가 기준이에요.',
    tips: ['단추를 누르기 쉽게 키우려면 margin 이 아니라 padding 을 늘려요.', '형제 사이를 벌릴 때는 margin 대신 부모의 gap 을 쓰면 끝에 남는 여백이 없어요.'],
    html: `<div class="wrap">
  <div class="margin">margin</div>
</div>
<div class="wrap">
  <div class="padding">padding</div>
</div>`,
    code: `.wrap {
  display: inline-block;
  background: #ffd65a;
}
.wrap div {
  background: #3451c6;
  color: #fff;
}
.margin { margin: 20px; }
.padding { padding: 20px; }`,
    vs: {
      of: ['margin', 'padding'],
      rows: [
        ['자리', '테두리 바깥', '테두리 안쪽'],
        ['배경색', '칠해지지 않아요', '칠해져요'],
        ['누르는 자리', '들어가지 않아요', '들어가요'],
        ['음수 · auto', '쓸 수 있어요', '쓸 수 없어요'],
        ['위아래가 만나면', '큰 쪽 하나로 합쳐져요', '둘 다 남아요'],
      ],
    },
    see: ['margin', 'padding', 'idea-box-model', 'idea-margin-collapse', 'vs-gap-margin', 'vs-box-sizing'],
    kw: '마진 패딩 차이 여백 간격 안쪽 바깥쪽 띄우기',
  },
  {
    id: 'vs-border-outline', name: 'border / outline', ko: '자리 있는 선, 없는 선', cat: 'vs', lv: 2, kind: 'vs',
    easy: '둘 다 상자를 두르는 선이에요. border 는 자리를 차지해서 이웃을 밀고, outline 은 자리 없이 위에 덧그려져요. 꾸미는 선은 border, 초점 표시는 outline 이에요.',
    pro: 'outline 은 크기 셈에 들어가지 않아서 붙였다 떼어도 배치가 그대로예요. 그래서 마우스를 올렸을 때 border 를 새로 붙이면 글이 밀리고, outline 은 안 밀려요. border 로 하려면 평소에 투명한 테두리를 미리 둬요. outline 은 이웃 위에 겹쳐 그려지고, 부모에 overflow: hidden 이 있으면 넘친 만큼 잘려요.',
    tips: ['배치를 살펴볼 때는 * { outline: 1px solid red } 가 좋아요. border 로 하면 크기가 바뀌어요.', 'outline: none 으로 초점 표시를 지우면 키보드로 쓰는 사람이 지금 자리를 잃어요.'],
    html: `<div>border
  <p></p><p class="border"></p><p></p>
</div>
<div>outline
  <p></p><p class="outline"></p><p></p>
</div>`,
    code: `div {
  display: inline-block;
  width: 110px;
  margin-right: 16px;
  vertical-align: top;
}
p {
  height: 34px;
  margin: 0;
  background: #3451c6;
}
.border, .outline { background: #ffd65a; }
.border { border: 8px solid #b3400a; }
.outline { outline: 8px solid #b3400a; }`,
    vs: {
      of: ['border', 'outline'],
      rows: [
        ['자리', '차지해요. 이웃이 밀려요', '없어요. 이웃 위에 겹쳐요'],
        ['그려지는 곳', '안쪽 여백의 바로 바깥', '테두리의 바깥'],
        ['한쪽만 긋기', 'border-top 처럼 따로 돼요', '네 쪽 함께만 돼요'],
        ['떨어뜨리기', '못 해요', 'outline-offset'],
        ['알맞은 곳', '칸과 단추 꾸미기', '초점 표시, 배치 살펴보기'],
      ],
    },
    see: ['border', 'outline', 'outline-offset', 'idea-focus-ring', 'vs-box-sizing', 'vs-focus'],
    kw: '테두리 아웃라인 보더 차이 선 긋기 밀림 흔들림 호버하면 움직여요 자리 차지',
  },
  {
    id: 'vs-box-sizing', name: 'content-box / border-box', ko: '너비에 무엇을 넣나', cat: 'vs', lv: 2, kind: 'vs',
    easy: 'width 가 어디까지인지 정하는 두 값이에요. content-box 는 글이 놓이는 안쪽만, border-box 는 안쪽 여백과 테두리까지 넣어요. 요즘은 모두 border-box 로 두고 시작해요.',
    pro: 'content-box 에서 보이는 너비는 width 에 좌우 padding 과 border 를 더한 값이고, border-box 에서는 width 그대로예요. 브라우저는 button, select, 체크 상자에 이미 border-box 를 주지만 글자를 적는 input(search 는 빼고)과 textarea 에는 안 줘요. 그래서 width: 100% 를 준 입력 칸만 옆으로 삐져나오는 일이 생겨요. margin 은 어느 쪽에도 안 들어가요.',
    tips: ['*, *::before, *::after { box-sizing: border-box } 를 맨 위에 적으면 페이지 전체가 같은 셈을 써요.', 'border-box 여도 여백과 테두리의 합이 width 보다 크면 상자가 그만큼 커져요.'],
    html: `<div class="ruler">width: 160px</div>
<div class="content">content-box</div>
<div class="border">border-box</div>`,
    code: `div {
  width: 160px;
  margin-bottom: 8px;
}
.ruler { border-bottom: 3px solid #b3400a; }
.content, .border {
  padding: 10px 20px;
  border: 6px solid #3451c6;
  background: #ffd65a;
}
.content { box-sizing: content-box; }
.border { box-sizing: border-box; }`,
    vs: {
      of: ['content-box', 'border-box'],
      rows: [
        ['width 가 재는 곳', '글이 놓이는 안쪽만', '안쪽 여백과 테두리까지'],
        ['width: 160px', '여백과 테두리만큼 더 넓어요', '보이는 너비가 160px'],
        ['width: 100%', '여백이 있으면 넘쳐요', '딱 맞아요'],
        ['초깃값', '이쪽이에요', '따로 적어야 해요'],
      ],
    },
    see: ['box-sizing', 'width', 'padding', 'idea-box-model', 'idea-reset', 'vs-margin-padding'],
    kw: '박스 사이징 보더박스 컨텐트박스 차이 너비가 넘쳐요 input 100% 삐져나옴 패딩 주면 커짐',
  },
  {
    id: 'vs-block-inline', name: 'block / inline / inline-block', ko: '줄과 크기의 세 가지', cat: 'vs', lv: 2, kind: 'vs',
    easy: '줄을 혼자 쓰는지, 크기를 줄 수 있는지가 달라요. 문단과 칸은 block, 글 속의 낱말은 inline, 글 옆에 놓이면서 크기도 필요한 이름표는 inline-block 이에요.',
    pro: 'inline 에 준 width 와 height 는 오류 없이 무시돼요. 위아래 padding 은 그려지지만 줄을 벌리지 않아서 윗줄과 겹쳐요. inline-block 을 여럿 늘어놓으면 HTML 의 줄바꿈이 빈칸 하나로 남아 사이에 틈이 생겨요. 나란히 놓는 것이 목적이면 부모에 display: flex 를 주는 편이 틈도 없고 높이도 맞아요.',
    tips: ['링크의 누르는 자리를 키우려고 padding 을 줄 때는 inline-block 이나 flex 로 바꿔요.', 'img 는 inline 이지만 제 크기가 있어서 width 와 height 가 들어요.'],
    html: `<p>앞 <span class="block">block</span> 뒤</p>
<p>앞 <span class="inline">inline</span> 뒤</p>
<p>앞 <span class="both">inline-block</span> 뒤</p>`,
    code: `p {
  width: 230px;
  margin: 0 0 8px;
  background: #eef0ff;
}
span {
  width: 130px;
  height: 36px;
  background: #ffd65a;
}
.block { display: block; }
.inline { display: inline; }
.both { display: inline-block; }`,
    vs: {
      of: ['block', 'inline', 'inline-block'],
      rows: [
        ['줄', '혼자 한 줄을 써요', '글 속에 섞여요', '글 속에 섞여요'],
        ['width · height', '들어요', '안 들어요', '들어요'],
        ['너비를 안 정하면', '부모를 꽉 채워요', '글자만큼', '글자만큼'],
        ['위아래 margin', '들어요', '안 들어요', '들어요'],
        ['줄 끝에 걸리면', '안의 글만 줄을 바꿔요', '상자가 둘로 나뉘어요', '상자째 넘어가요'],
        ['처음부터 그런 것', 'div, p, h1', 'span, a, strong', 'button, input'],
      ],
    },
    see: ['display-block', 'display-inline', 'display-inline-block', 'display', 'html:idea-block-inline', 'display-flex'],
    kw: '블록 인라인 인라인블록 차이 span 너비 안먹힘 width 안됨 옆으로 나란히 한 줄 차지',
  },
  {
    id: 'vs-hide', name: 'display: none / visibility: hidden / opacity: 0', ko: '감추는 세 가지', cat: 'vs', lv: 2, kind: 'vs',
    easy: '셋 다 안 보이지만 남는 것이 달라요. 아예 없애려면 display: none, 자리를 남기려면 visibility: hidden, 서서히 사라지게 하려면 opacity: 0 이에요.',
    pro: 'opacity: 0 은 눈에만 안 보일 뿐 제자리에서 눌리고 읽혀요. 그래서 사라지는 움직임에는 opacity 와 visibility 를 함께 바꿔요. transition 에 둘을 다 적으면 visibility 는 움직임이 끝날 때 hidden 이 돼서, 다 흐려진 뒤에는 눌리지 않아요. HTML 의 hidden 속성은 display: none 과 같은 일을 해요.',
    tips: ['낭독기에만 들려줄 글에는 셋 다 맞지 않아요. 자리를 1px 로 줄여 잘라 두는 방법을 써요.', '안 보이는데 키보드 초점이 가는 단추가 있으면 opacity: 0 만 준 곳을 찾아봐요.'],
    html: `<p><b>1</b> <b class="none">2</b> <b>3</b> display: none</p>
<p><b>1</b> <b class="hidden">2</b> <b>3</b> visibility: hidden</p>
<p><b>1</b> <b class="clear">2</b> <b>3</b> opacity: 0</p>
<small>2 가 있던 자리에 마우스를 올려 봐요. 하나만 나타나요.</small>`,
    code: `p {
  display: flex;
  gap: 6px;
  margin: 0 0 8px;
}
b {
  width: 40px;
  background: #3451c6;
  color: #fff;
  text-align: center;
}
.none { display: none; }
.hidden { visibility: hidden; }
.clear { opacity: 0; }

.none:hover, .hidden:hover, .clear:hover {
  display: block;
  visibility: visible;
  opacity: 1;
}`,
    vs: {
      of: ['display: none', 'visibility: hidden', 'opacity: 0'],
      rows: [
        ['자리', '사라져요', '남아요', '남아요'],
        ['마우스로 누르기', '안 돼요', '안 돼요', '눌려요'],
        ['키보드 초점', '안 가요', '안 가요', '가요'],
        ['화면 낭독기', '안 읽어요', '안 읽어요', '읽어요'],
        ['자식만 보이기', '안 돼요', 'visible 로 돼요', '안 돼요'],
        ['서서히 바꾸기', '따로 챙길 것이 많아요', '켜고 끄기만 돼요', '부드러워요'],
      ],
    },
    see: ['idea-hide', 'display', 'visibility', 'opacity', 'html:attr-hidden', 'at-starting-style'],
    kw: '숨기기 안 보이게 감추기 차이 디스플레이 논 비지빌리티 히든 오퍼시티 투명 자리 남음 눌림',
  },
  {
    id: 'vs-positions', name: 'relative / absolute / fixed / sticky', ko: '자리를 정하는 네 값', cat: 'vs', lv: 2, kind: 'vs',
    easy: '무엇을 기준으로 놓는지가 달라요. 제자리에서 조금 옮기면 relative, 부모의 귀퉁이에는 absolute, 화면에 붙박이면 fixed, 굴리다 멈추는 머리글은 sticky 예요.',
    pro: '초깃값인 static 에서는 top 이나 left 가 안 먹어요. absolute 의 기준을 만들 때는 부모에 position: relative 만 적고 옮기지는 않아요. fixed 도 transform 이나 filter 를 준 조상이 있으면 화면이 아니라 그 조상이 기준이 돼요. sticky 는 부모 상자를 벗어나지 못해서, 부모의 높이가 자기만 하면 멈출 자리가 없어요.',
    tips: ['sticky 가 안 먹으면 top 을 적었는지, 조상에 overflow: hidden 이 있는지부터 봐요.', 'absolute 가 엉뚱한 곳에 붙으면 부모에 position: relative 가 빠진 거예요.'],
    html: `<div><b class="relative">relative</b> 원래 자리 옆</div>
<div><b class="absolute">absolute</b> 빈자리가 없어요</div>
<div class="scroll">
  <b class="sticky">sticky</b>
  <p>굴려 봐요. 이름표는 위에 남아요.</p>
  <p>서울은 맑고 부산은 흐려요.</p>
  <p>제주는 비가 와요.</p>
</div>
<b class="fixed">fixed</b>`,
    code: `div {
  position: relative;
  width: 250px;
  height: 60px;
  border: 1px solid #9aa5e8;
}
b {
  padding: 2px 8px;
  background: #ffd65a;
}
.relative {
  position: relative;
  top: 24px;
}
.absolute {
  position: absolute;
  right: 0;
}
.scroll { overflow: auto; }
.sticky {
  position: sticky;
  top: 0;
}
.fixed {
  position: fixed;
  right: 0;
  bottom: 0;
}`,
    vs: {
      of: ['relative', 'absolute', 'fixed', 'sticky'],
      rows: [
        ['기준', '제자리', '기준이 된 조상', '화면', '가까운 스크롤 상자'],
        ['원래 자리', '비워 둬요', '없어져요', '없어져요', '남아 있어요'],
        ['굴리면', '같이 움직여요', '같이 움직여요', '그대로 있어요', '정한 자리에서 멈춰요'],
        ['알맞은 곳', '살짝 옮기기, 기준 되기', '이름표, 닫기 단추', '맨 위로 단추, 알림', '머리글, 표의 제목 줄'],
      ],
    },
    see: ['position', 'position-sticky', 'top', 'idea-containing-block', 'idea-sticky-header', 'z-index'],
    kw: '포지션 차이 앱솔루트 릴레이티브 픽스드 스티키 static 고정 겹치기 기준 안먹힘 상단 고정',
  },
  {
    id: 'vs-flex-grid', name: 'flex / grid', ko: '한 줄로, 바둑판으로', cat: 'vs', lv: 2, kind: 'vs',
    easy: 'flex 는 내용의 크기를 보며 한 줄로 놓고, grid 는 칸을 먼저 그려 두고 그 안에 놓아요. 메뉴와 단추 줄은 flex, 위아래 칸이 맞아야 하는 카드 목록은 grid 예요.',
    pro: '둘 다 gap 과 align-items 를 쓰고, 서로의 안에 넣어도 돼요. 페이지의 큰 틀은 grid 로 나누고 칸 안의 줄 세우기는 flex 로 하는 식이에요. flex-wrap 으로 줄을 바꾸면 줄마다 남는 자리를 따로 나눠서, 마지막 줄에 하나만 남으면 그것만 넓어지기도 해요. grid 는 모든 줄이 같은 열을 써서 그런 일이 없어요.',
    tips: ['고르기 어려우면 위아래 줄의 칸이 맞아야 하는지부터 물어요. 맞아야 하면 grid 예요.', 'grid 가 더 새것이라고 더 좋은 것은 아니에요. 한 줄짜리는 flex 가 짧아요.'],
    html: `<p>flex</p>
<div class="flex">
  <b>비</b><b>구름 많음</b><b>맑음</b><b>흐린 뒤 갬</b><b>눈</b>
</div>
<p>grid</p>
<div class="grid">
  <b>비</b><b>구름 많음</b><b>맑음</b><b>흐린 뒤 갬</b><b>눈</b>
</div>`,
    code: `p { margin: 0; }
div {
  gap: 6px;
  width: 260px;
  margin-bottom: 8px;
}
b {
  padding: 4px 8px;
  background: #3451c6;
  color: #fff;
}
.flex {
  display: flex;
  flex-wrap: wrap;
}
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
}`,
    vs: {
      of: ['flex', 'grid'],
      rows: [
        ['놓는 방향', '가로나 세로 한쪽', '가로와 세로 함께'],
        ['칸의 크기', '아이템의 내용이 정해요', '부모가 먼저 그려 둬요'],
        ['위아래 칸', '줄마다 따로라 안 맞아요', '늘 맞아요'],
        ['겹쳐 놓기', '음수 여백이나 position 을 써야 해요', '같은 칸에 놓으면 돼요'],
        ['알맞은 곳', '메뉴, 단추 줄, 이름표', '카드 목록, 페이지의 틀'],
      ],
    },
    see: ['display-flex', 'display-grid', 'flex-wrap', 'grid-template-columns', 'idea-card-grid', 'vs-float-flex'],
    kw: '플렉스 그리드 차이 언제 뭘 쓰나 레이아웃 배치 칸 맞추기 카드 목록 줄 맞춤 바둑판',
  },
  {
    id: 'vs-float-flex', name: 'float / flex', ko: '글이 감싸기, 나란히', cat: 'vs', lv: 2, kind: 'vs',
    easy: '사진 둘레로 글이 흘러 감싸게 하려면 float, 상자를 나란히 놓으려면 flex 예요. 배치를 float 로 하던 것은 flex 가 없던 때의 방법이에요.',
    pro: 'float 는 요소를 흐름에서 빼요. 안에 띄운 것만 있으면 부모의 높이가 0 이 되는데, 부모에 display: flow-root 를 주면 감싸요. 거꾸로 글이 그림을 감싸 흐르는 일은 flex 와 grid 로 할 수 없어서, 그때는 지금도 float 가 맞아요. shape-outside 를 더하면 네모가 아니라 동그라미를 따라 흘러요. flex 아이템에 준 float 는 무시돼요.',
    tips: ['옛 코드의 clearfix 는 float 로 무너진 부모의 높이를 세우는 묘수예요. 지금은 flow-root 한 줄이면 돼요.'],
    html: `<div class="float">
  <b>사진</b> float 는 글이 사진 옆을 지나
  아래까지 감싸며 흘러요. 바닷가를 오래 걸었어요.
</div>
<div class="flex">
  <b>사진</b>
  <span>flex 는 사진과 글이 저마다 제 칸에
  나란히 서요. 바닷가를 오래 걸었어요.</span>
</div>`,
    code: `div {
  width: 240px;
  margin-bottom: 10px;
  background: #eef0ff;
}
b {
  padding: 12px;
  background: #ffd65a;
  white-space: nowrap;
}
.float b {
  float: left;
  margin-right: 8px;
}
.flex {
  display: flex;
  gap: 8px;
}`,
    vs: {
      of: ['float', 'flex'],
      rows: [
        ['하는 일', '글이 둘레를 감싸 흘러요', '저마다 제 칸에 나란히 서요'],
        ['적는 곳', '띄울 요소', '부모'],
        ['부모의 높이', '띄운 것을 안 세요', '가장 큰 아이템에 맞춰요'],
        ['세로 가운데', '못 해요', 'align-items: center'],
        ['뒤에 오는 것', 'clear 로 끊어 줘야 해요', '영향을 안 받아요'],
      ],
    },
    see: ['float', 'display-flex', 'clear', 'display-flow-root', 'shape-outside', 'html:old-table-layout'],
    kw: '플로트 플렉스 차이 이미지 옆에 글 감싸기 클리어픽스 clearfix 부모 높이 0 무너짐 옛날 레이아웃',
  },
  {
    id: 'vs-align-items-content', name: 'align-items / align-content', ko: '줄 안에서, 줄끼리', cat: 'vs', lv: 3, kind: 'vs',
    easy: 'align-items 는 한 줄 안에서 키가 다른 아이템을 맞추고, align-content 는 여러 줄을 한 묶음으로 옮겨요. 줄과 줄 사이가 벌어져 있으면 content 쪽을 봐요.',
    pro: 'align-content 의 초깃값은 줄을 상자의 높이에 맞게 늘려요. 그래서 줄이 둘일 때 align-items: center 만 주면 저마다 제 줄의 가운데에 설 뿐, 줄 사이는 벌어진 채예요. 줄을 붙여 가운데로 모으려면 align-content: center 를 같이 줘요. 그리드에서는 align-items 가 칸 안의 세로 자리, align-content 가 칸 전체의 세로 자리예요.',
    tips: ['아이템이 한 줄뿐인 flex 에서는 align-items 만 알면 돼요.', 'place-items 는 items 둘을, place-content 는 content 둘을 한 줄로 적는 말이에요.'],
    html: `<section>align-items
  <div class="items">
    <b>1</b><b class="tall">2</b><b>3</b><b>4</b>
  </div>
</section>
<section>align-content
  <div class="content">
    <b>1</b><b class="tall">2</b><b>3</b><b>4</b>
  </div>
</section>`,
    code: `section {
  display: inline-block;
  vertical-align: top;
}
div {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  width: 104px;
  height: 130px;
  background: #eef0ff;
}
b {
  width: 50px;
  background: #3451c6;
  color: #fff;
  text-align: center;
}
.tall {
  height: 44px;
  background: #b3400a;
}
.items { align-items: center; }
.content { align-content: center; }`,
    vs: {
      of: ['align-items', 'align-content'],
      rows: [
        ['옮기는 것', '줄 안의 아이템', '줄 전체를 한 묶음으로'],
        ['줄이 하나면', '그 줄에서 맞춰요', 'nowrap 이면 안 먹어요'],
        ['space-between', '못 써요', '줄 사이를 벌려요'],
        ['하나만 다르게', 'align-self', '못 해요'],
      ],
    },
    see: ['align-items', 'align-content', 'align-self', 'flex-wrap', 'place-content', 'vs-justify-align'],
    kw: '얼라인 아이템 컨텐트 차이 줄 사이 벌어짐 flex wrap 세로 정렬 안먹힘 여러 줄 가운데',
  },
  {
    id: 'vs-justify-align', name: 'justify-* / align-*', ko: '늘어선 쪽, 엇갈린 쪽', cat: 'vs', lv: 2, kind: 'vs',
    easy: 'flex 에서 justify 는 아이템이 늘어선 쪽, align 은 그와 엇갈린 쪽을 맞춰요. 가로로 늘어놓으면 justify 가 좌우, align 이 위아래이고, 세로로 늘어놓으면 둘이 바뀌어요.',
    pro: '뒤에 붙는 말은 무엇을 옮기는지예요. -content 는 묶음 전체, -items 는 아이템 모두, -self 는 아이템 하나예요. 플렉스에서는 justify-items 와 justify-self 가 안 먹어요. 늘어선 줄에서 하나만 떼어 놓으려면 그 아이템에 margin-left: auto 를 줘요. 그리드에서는 여섯 가지가 모두 되고, 늘어놓는 방향과 상관없이 justify 가 좌우예요.',
    tips: ['세로 가운데가 안 되면 상자에 높이가 있는지 봐요. 높이가 내용만큼이면 옮길 자리가 없어요.', '두 쪽 다 가운데면 place-content: center 나 place-items: center 로 짧게 적어요.'],
    html: `<section>row
  <div class="row"><b>1</b><b>2</b></div>
</section>
<section>column
  <div class="column"><b>1</b><b>2</b></div>
</section>`,
    code: `section {
  display: inline-block;
  vertical-align: top;
}
div {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  width: 110px;
  height: 110px;
  background: #eef0ff;
}
b {
  padding: 4px 12px;
  background: #3451c6;
  color: #fff;
}
.row { flex-direction: row; }
.column { flex-direction: column; }`,
    vs: {
      of: ['justify-*', 'align-*'],
      rows: [
        ['플렉스에서', '늘어선 쪽(주축)', '엇갈린 쪽(교차축)'],
        ['row 일 때', '좌우', '위아래'],
        ['column 일 때', '위아래', '좌우'],
        ['그리드에서', '늘 좌우', '늘 위아래'],
        ['하나만 다르게', 'margin-left: auto', 'align-self'],
      ],
    },
    see: ['justify-content', 'align-items', 'flex-direction', 'justify-items', 'place-items', 'idea-center'],
    kw: '저스티파이 얼라인 차이 가로 정렬 세로 정렬 주축 교차축 헷갈림 가운데 안됨 column',
  },
  {
    id: 'vs-auto-fit-fill', name: 'auto-fit / auto-fill', ko: '빈 칸을 접는지', cat: 'vs', lv: 3, kind: 'vs',
    easy: '칸 수를 저절로 정하는 두 낱말이에요. 넣을 것이 모자랄 때 auto-fit 은 빈 칸을 접어 있는 것을 늘리고, auto-fill 은 빈 칸을 그대로 남겨요.',
    pro: '달라지는 것은 아이템이 첫 줄도 못 채울 때뿐이에요. 그래서 여섯 장을 넣고 만들 때는 모르다가, 검색 결과가 한 장일 때 드러나요. auto-fit 이면 그 한 장이 화면만큼 커져요. 제목처럼 grid-column: 1 / -1 로 끝까지 잇는 아이템이 하나라도 있으면 빈 칸이 없는 셈이라, auto-fit 도 접지 않고 auto-fill 과 같아져요.',
    tips: ['어느 쪽인지 모르겠으면 auto-fill 로 시작해요. 카드가 한 장이어도 크기가 안 튀어요.'],
    html: `<p>auto-fit</p>
<div class="fit"><b>서울</b><b>제주</b></div>
<p>auto-fill</p>
<div class="fill"><b>서울</b><b>제주</b></div>`,
    code: `p { margin: 0; }
div {
  display: grid;
  gap: 4px;
  width: 250px;
  margin-bottom: 8px;
  background: #d3ddfc;
}
.fit { grid-template-columns: repeat(auto-fit, minmax(56px, 1fr)); }
.fill { grid-template-columns: repeat(auto-fill, minmax(56px, 1fr)); }
b {
  padding: 8px;
  background: #3451c6;
  color: #fff;
}`,
    vs: {
      of: ['auto-fit', 'auto-fill'],
      rows: [
        ['빈 칸', '접어서 없애요', '그대로 남겨요'],
        ['있는 아이템', '줄 끝까지 늘어나요', '칸 하나의 크기예요'],
        ['한 줄이 넘치면', '둘이 같아요', '둘이 같아요'],
        ['알맞은 곳', '수가 정해진 안내 칸', '수가 바뀌는 카드 목록'],
      ],
    },
    see: ['grid-auto-fit', 'grid-auto-fill', 'fn-repeat', 'fn-minmax', 'grid-template-columns', 'idea-card-grid'],
    kw: '오토핏 오토필 차이 autofit autofill 그리드 카드가 너무 커짐 빈 칸 남음 반응형 칸 수',
  },
  {
    id: 'vs-gap-margin', name: 'gap / margin', ko: '사이에만, 양쪽에', cat: 'vs', lv: 2, kind: 'vs',
    easy: '아이템 사이를 고르게 벌릴 때는 부모에 gap, 하나만 따로 떼어 놓을 때는 그 요소에 margin 을 줘요. gap 은 맨 앞과 맨 뒤에 안 생겨요.',
    pro: 'flex 와 grid 에서는 margin 이 합쳐지지 않아요. 양쪽에 6px 씩 주면 사이는 12px 이 되고 양 끝에도 6px 이 남아요. 그래서 예전에는 :last-child 의 여백을 지우는 규칙이 꼭 따라다녔어요. gap 은 줄이 바뀐 곳에도 같은 간격을 두고, 아이템을 감춰도 빈 간격이 안 남아요. 보통 문단처럼 flex, grid, 다단이 아닌 곳에서는 gap 이 안 먹어요.',
    tips: ['margin-left: auto 는 남는 자리를 다 가져가요. 메뉴의 마지막 단추만 오른쪽 끝으로 보낼 때 써요.'],
    html: `<div class="gap"><b>gap</b><b>gap</b><b>gap</b></div>
<div class="margin"><b>margin</b><b>margin</b><b>margin</b></div>`,
    code: `div {
  display: flex;
  width: max-content;
  margin-bottom: 12px;
  background: #ffd65a;
}
b {
  padding: 10px;
  background: #3451c6;
  color: #fff;
}
.gap { gap: 16px; }
.margin b { margin: 0 8px; }`,
    vs: {
      of: ['gap', 'margin'],
      rows: [
        ['적는 곳', '부모', '요소 하나하나'],
        ['맨 앞과 맨 뒤', '안 생겨요', '생겨요'],
        ['이웃과 만나면', '간격 하나', '더해지거나 합쳐져요'],
        ['쓸 수 있는 곳', 'flex, grid, 다단', '표의 칸 말고는 어디서나'],
        ['하나만 다르게', '못 해요', '그 요소에만 줘요'],
      ],
    },
    see: ['gap', 'margin', 'vs-margin-padding', 'idea-margin-collapse', 'display-flex', 'idea-spacing-scale'],
    kw: '갭 마진 차이 간격 사이 띄우기 마지막 여백 없애기 gap 안먹힘 grid-gap 아이템 사이',
  },
  {
    id: 'vs-flex-basis-width', name: 'flex-basis / width', ko: '아이템의 처음 크기', cat: 'vs', lv: 3, kind: 'vs',
    easy: 'flex 아이템에 둘 다 적으면 flex-basis 가 이겨요. 늘고 줄기 전의 처음 크기는 flex-basis, 상자가 어디에 있든 쓸 너비는 width 로 적어요.',
    pro: '둘 다 처음 크기일 뿐이라 자리가 모자라면 줄어들어요. 안 줄게 하려면 flex-shrink: 0 을 줘요. flex: 1 은 flex-basis 를 0% 로 바꿔서, 같이 적은 width 가 아무 일도 안 하게 돼요. flex-basis 가 auto 일 때만 width 를 봐요. min-width 와 max-width 는 어느 쪽보다 세요.',
    tips: ['flex 아이템의 width 가 안 먹으면 flex: 1 이 같이 적혀 있는지 봐요.', 'flex-direction: column 으로 바꾸면 flex-basis 가 높이가 돼요. 좁은 화면에서 칸이 갑자기 길어지는 까닭이에요.'],
    html: `<div><b>width: 160px</b></div>
<div><b class="basis">flex-basis: 90px</b></div>
<div class="column"><b class="basis">column 에서는 높이가 90px</b></div>`,
    code: `div {
  display: flex;
  width: 230px;
  margin-bottom: 6px;
  background: #d3ddfc;
}
b {
  width: 160px;
  background: #ffd65a;
}
.basis { flex-basis: 90px; }
.column { flex-direction: column; }`,
    vs: {
      of: ['flex-basis', 'width'],
      rows: [
        ['둘 다 적으면', '이겨요', '져요'],
        ['row 일 때', '너비', '너비'],
        ['column 일 때', '높이', '너비'],
        ['플렉스 밖에서', '안 먹어요', '먹어요'],
        ['짧게 적기', 'flex: 1 1 200px', '따로 적어요'],
      ],
    },
    see: ['flex-basis', 'width', 'flex', 'flex-shrink', 'flex-1', 'min-width'],
    kw: '플렉스 베이시스 너비 차이 width 안먹힘 flex 1 무시 column 높이 이상해요 처음 크기',
  },
  {
    id: 'vs-intrinsic', name: 'min-content / max-content / fit-content', ko: '내용에 맞추는 셋', cat: 'vs', lv: 3, kind: 'vs',
    easy: '너비를 안의 내용에 맞추는 세 값이에요. 낱말 하나까지 좁히면 min-content, 한 줄로 쭉 펴면 max-content, 펴다가 부모에서 멈추면 fit-content 예요.',
    pro: '짧은 글에서는 max-content 와 fit-content 가 같아 보이고, 부모보다 길어질 때 갈려요. 한글은 글자마다 줄을 바꿀 수 있어서 min-content 가 한 글자 너비까지 좁아져요. word-break: keep-all 을 주면 낱말에서 멈춰요. 그리드의 열 크기에는 앞의 둘을 그대로 쓰고, fit-content 는 fit-content(200px) 처럼 가장 큰 크기를 괄호에 적어요.',
    tips: ['단추나 이름표가 부모만큼 늘어나면 width: fit-content 한 줄로 내용만큼 줄어요.', '사진의 설명을 사진 너비에 맞추려면 감싼 상자에 width: min-content 를 줘요.'],
    html: `<div>
  <p class="min">min-content 비 오는 날</p>
  <p class="max">max-content 비 오는 날의 바다</p>
  <p class="fit">fit-content 비 오는 날의 바다</p>
</div>`,
    code: `div {
  width: 160px;
  margin-right: 80px;
  background: #d3ddfc;
  word-break: keep-all;
}
p {
  margin: 0 0 8px;
  background: #ffd65a;
}
.min { width: min-content; }
.max { width: max-content; }
.fit { width: fit-content; }`,
    vs: {
      of: ['min-content', 'max-content', 'fit-content'],
      rows: [
        ['줄바꿈', '낱말마다 바꿔요', '안 바꿔요', '부모 끝에서 바꿔요'],
        ['부모보다 긴 글', '안 넘쳐요', '넘쳐요', '부모 너비에서 멈춰요'],
        ['짧은 글', '가장 긴 낱말만큼', '글만큼', '글만큼'],
        ['알맞은 곳', '사진에 맞춘 설명', '줄을 안 바꿀 표의 칸', '내용만 한 단추, 이름표'],
      ],
    },
    see: ['val-min-content', 'width', 'word-break', 'fn-fit-content', 'fn-calc-size', 'grid-template-columns'],
    kw: '민컨텐트 맥스컨텐트 핏컨텐트 차이 내용만큼 너비 글자 길이에 맞게 버튼 늘어남 자동 너비',
  },
  {
    id: 'vs-em-rem', name: 'em / rem', ko: '제 글자, 뿌리 글자', cat: 'vs', lv: 2, kind: 'vs',
    easy: '둘 다 글자 크기의 몇 배예요. em 은 그 요소의 글자 크기를, rem 은 페이지의 뿌리(html)를 봐요. 글자를 따라 커질 여백은 em, 나머지는 rem 이 다루기 쉬워요.',
    pro: 'font-size 에 쓴 em 만 부모의 글자 크기를 봐요. 그래서 겹친 목록에 font-size: 1.2em 을 주면 한 겹마다 1.2배씩 곱해져요. rem 은 몇 겹 안이든 같아요. html 의 글자를 62.5% 로 줄여 1rem 을 10px 로 맞추는 방법도 있지만, 본문 글자를 다시 키워야 하고 남이 만든 부품이 작아져요. 그냥 16 으로 나눠 적는 편이 안전해요.',
    tips: ['글자 크기가 뜻밖에 커졌으면 조상 가운데 또 em 을 쓴 곳이 있는지 봐요.', '@media 안의 em 과 rem 은 둘 다 브라우저의 기본 글자 크기가 기준이라 같아요.'],
    html: `<p><b class="em">em</b> <b class="em big">em</b></p>
<p><b class="rem">rem</b> <b class="rem big">rem</b></p>`,
    code: `p { margin: 0 0 10px; }
b {
  display: inline-block;
  background: #3451c6;
  color: #fff;
  font-size: 16px;
}
.big { font-size: 36px; }
.em { padding: 0.4em 1em; }
.rem { padding: 0.4rem 1rem; }`,
    vs: {
      of: ['em', 'rem'],
      rows: [
        ['기준', '그 요소의 글자 크기', 'html 의 글자 크기'],
        ['font-size 에 쓰면', '부모의 글자 크기', 'html 의 글자 크기'],
        ['겹치면', '곱해져요', '늘 같아요'],
        ['알맞은 곳', '단추의 여백, 아이콘, 자간', '글자 크기, 칸 사이'],
      ],
    },
    see: ['unit-em', 'unit-rem', 'vs-px-rem', 'font-size', 'idea-inheritance', 'vs-unitless-line-height'],
    kw: '이엠 렘 차이 글자 크기 단위 점점 커짐 곱해짐 62.5% 10px 무엇을 쓰나',
  },
  {
    id: 'vs-px-rem', name: 'px / rem', ko: '굳은 크기, 따라 크는 크기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '글자와 여백은 rem, 얇은 선과 그림자처럼 글자를 따라 커질 까닭이 없는 것은 px 로 적어요. 브라우저 설정에서 글자를 키워 둔 사람에게는 rem 만 커져요.',
    pro: '브라우저의 기본 글자 크기는 보통 16px 이고, 사용자가 설정에서 바꿀 수 있어요. rem 은 그 크기의 몇 배라 함께 커지고 px 은 그대로예요. 화면 확대(Ctrl 과 +)는 둘 다 커지니 그것만으로는 차이를 몰라요. html 에 font-size: 16px 을 적으면 사용자의 설정을 덮어써서 rem 을 쓰는 뜻이 사라져요. 바꾸려면 % 로 적어요.',
    tips: ['px 을 16 으로 나누면 rem 이에요. 24px 은 1.5rem 이에요.', '크롬의 설정에서 글꼴 크기를 ‘아주 크게’ 로 바꾸고 내 페이지를 한번 열어 봐요.'],
    html: `<p class="px">16px 로 적은 글</p>
<p class="rem">1rem 으로 적은 글</p>`,
    code: `/* 글자를 크게 해 둔 사람의 화면이라고 쳐요 */
html { font-size: 26px; }

p {
  margin: 0 0 8px;
  padding: 8px 12px;
}
.px {
  background: #d3ddfc;
  font-size: 16px;
}
.rem {
  background: #ffd65a;
  font-size: 1rem;
}`,
    vs: {
      of: ['px', 'rem'],
      rows: [
        ['글자를 키워 두면', '그대로예요', '함께 커져요'],
        ['화면을 확대하면', '커져요', '커져요'],
        ['기준', '없어요. 늘 같은 길이', 'html 의 글자 크기'],
        ['알맞은 곳', '테두리, 그림자, 작은 아이콘', '글자, 여백, 칸의 너비'],
      ],
    },
    see: ['unit-px', 'unit-rem', 'vs-em-rem', 'font-size', 'mq-breakpoints', 'html:idea-a11y'],
    kw: '픽셀 렘 차이 왜 rem 을 쓰나 변환 계산 16 나누기 접근성 글자 확대 브라우저 설정',
  },
  {
    id: 'vs-percent-vw', name: '% / vw', ko: '부모 기준, 화면 기준', cat: 'vs', lv: 2, kind: 'vs', w: 360,
    easy: '% 는 담고 있는 상자의 몇 퍼센트, vw 는 화면 너비의 몇 퍼센트예요. 상자 안을 나눌 때는 %, 상자와 상관없이 화면에 맞출 때만 vw 를 써요.',
    pro: '% 의 기준은 속성마다 달라요. width 와 padding 은 부모의 너비, font-size 는 부모의 글자 크기, translate 는 자기 크기예요. vw 는 어디에 적어도 화면이에요. 100vw 에는 세로 스크롤바의 너비까지 들어가서, 늘 보이는 스크롤바가 있는 컴퓨터에서는 가로로 조금 넘쳐요. 화면을 꽉 채울 때는 width: 100% 로 충분한지 먼저 봐요.',
    tips: ['가로 스크롤바가 까닭 없이 생기면 100vw 를 쓴 곳부터 찾아봐요.', '부품의 크기가 놓인 칸을 따르게 하려면 cqw 를 써요. 컨테이너 너비의 1% 예요.'],
    html: `<div>
  부모는 160px 이에요
  <p class="percent">50%</p>
  <p class="vw">50vw</p>
</div>`,
    code: `div {
  width: 160px;
  border: 2px dashed #3451c6;
}
p {
  margin: 8px 0;
  padding: 12px 0;
}
.percent {
  width: 50%;
  background: #ffd65a;
}
.vw {
  width: 50vw;
  background: #9aa5e8;
}`,
    vs: {
      of: ['%', 'vw'],
      rows: [
        ['기준', '담고 있는 상자', '화면의 너비'],
        ['부모가 좁으면', '함께 좁아져요', '그대로라 넘쳐요'],
        ['스크롤바', '빼고 재요', '넣고 재요'],
        ['알맞은 곳', '칸 나누기, 그림 맞추기', '화면에 따라 크는 제목'],
      ],
    },
    see: ['unit-percent', 'unit-vw', 'unit-cq', 'idea-fluid-type', 'idea-full-bleed', 'vs-vh-dvh'],
    kw: '퍼센트 뷰포트 차이 100vw 가로 스크롤 생김 화면 너비 부모 너비 넘침 100%',
  },
  {
    id: 'vs-vh-dvh', name: 'vh / svh / dvh', ko: '주소 줄이 보일 때', cat: 'vs', lv: 3, kind: 'vs',
    easy: '휴대폰은 굴리면 주소 줄이 숨어서 화면 높이가 바뀌어요. 100vh 는 주소 줄이 없는 높이라 아래가 잘리고, 100svh 는 주소 줄이 보일 때, 100dvh 는 지금 이 순간의 높이예요.',
    pro: '첫 화면을 꽉 채우는 칸에는 svh 가 무난해요. 처음 열었을 때 딱 맞고 굴려도 안 흔들려요. dvh 는 주소 줄이 움직일 때마다 높이가 바뀌어서, 안의 글이 출렁이거나 배치를 자꾸 다시 셈해요. 화면에 붙어 있는 채팅 창처럼 늘 꽉 차야 하는 것에 써요. 컴퓨터에서는 주소 줄이 안 숨어서 셋이 같아요.',
    tips: ['화면의 글자판이 올라와도 셋 다 안 바뀌어요. 입력 칸이 가려지면 다른 방법을 써야 해요.', '2022년부터 세 브라우저에서 다 돼요. 옛 기기까지 챙기려면 윗줄에 100vh 를 한 번 더 적어요.'],
    html: `<div class="phone">
  <i>주소 줄</i>
  <p class="vh">100vh <b>예약</b></p>
</div>
<div class="phone">
  <i>주소 줄</i>
  <p class="svh">100svh <b>예약</b></p>
</div>`,
    code: `/* 주소 줄이 보이는 휴대폰 둘을 본떠 그렸어요 */
.phone {
  display: inline-block;
  width: 100px;
  height: 150px;
  overflow: hidden;
  border: 3px solid #1f2a5c;
  border-radius: 12px;
}
i {
  display: block;
  height: 24px;
  background: #c9d0e4;
}
p {
  display: grid;
  align-content: space-between;
  margin: 0;
  text-align: center;
}
.vh { height: 150px; }
.svh { height: 126px; }
b {
  background: #3451c6;
  color: #fff;
  line-height: 36px;
}`,
    vs: {
      of: ['vh', 'svh', 'dvh'],
      rows: [
        ['주소 줄이 보일 때', '아래가 잘려요', '딱 맞아요', '딱 맞아요'],
        ['주소 줄이 숨으면', '딱 맞아요', '아래가 남아요', '딱 맞아요'],
        ['굴리는 동안', '안 바뀌어요', '안 바뀌어요', '높이가 바뀌어요'],
        ['알맞은 곳', '컴퓨터 화면', '첫 화면을 채우는 칸', '늘 꽉 차야 하는 창'],
      ],
    },
    see: ['unit-dvh', 'unit-vw', 'min-height', 'vs-percent-vw', 'mq-height', 'idea-sticky-footer'],
    kw: '100vh 모바일 잘림 아이폰 사파리 주소창 높이 하단 버튼 안보임 lvh 동적 뷰포트 휴대폰',
  },
  {
    id: 'vs-unitless-line-height', name: '1.6 / 1.6em', ko: '물려줄 때 달라져요', cat: 'vs', lv: 3, kind: 'vs',
    easy: 'line-height 에 숫자만 적으면 자식이 제 글자 크기로 다시 셈하고, em 이나 % 를 붙이면 부모에서 셈이 끝난 길이를 물려받아요. 그래서 늘 숫자만 적어요.',
    pro: '물려주는 것이 숫자냐 길이냐의 차이예요. 글자가 14px 인 상자에 1.6em 을 적으면 22.4px 로 굳어서 내려가요. 그 안에 30px 제목이 있어도 줄 높이는 22.4px 라 윗줄과 아랫줄이 겹쳐요. 1.6 이면 제목은 제 글자의 1.6배인 48px 이 돼요. 한 요소에만 쓰고 자식이 없으면 둘은 똑같아요.',
    tips: ['본문은 1.5 에서 1.8, 큰 제목은 1.2 에서 1.3 이 읽기 좋아요.', '단추 글자를 세로 가운데에 놓으려고 line-height: 40px 을 쓰면 글이 두 줄일 때 벌어져요. flex 로 맞춰요.'],
    html: `<div class="number">1.6
  <h3>오늘은 맑고 내일은 비가 와요</h3>
</div>
<div class="em">1.6em
  <h3>오늘은 맑고 내일은 비가 와요</h3>
</div>`,
    code: `div {
  display: inline-block;
  width: 160px;
  background: #eef0ff;
  font-size: 14px;
  vertical-align: top;
}
h3 {
  margin: 0;
  font-size: 30px;
}
.number { line-height: 1.6; }
.em { line-height: 1.6em; }`,
    vs: {
      of: ['1.6', '1.6em'],
      rows: [
        ['자식이 받는 것', '숫자 1.6', '셈이 끝난 길이'],
        ['16px 인 본문', '25.6px', '25.6px'],
        ['그 안의 40px 제목', '64px', '25.6px 라서 줄이 겹쳐요'],
        ['160% 로 적으면', '숫자와 달라요', '1.6em 과 같아요'],
      ],
    },
    see: ['line-height', 'unit-em', 'idea-inheritance', 'vs-em-rem', 'font-size', 'unit-number'],
    kw: '줄 간격 겹침 글자 겹쳐요 단위 없는 라인하이트 행간 em 퍼센트 차이 상속',
  },
  {
    id: 'vs-cover-contain', name: 'cover / contain', ko: '꽉 채우기, 다 보이기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '둘 다 그림의 비율을 지켜요. cover 는 칸을 꽉 채우고 넘친 가장자리를 자르고, contain 은 그림을 다 보여 주고 빈 곳을 남겨요. 사진은 cover, 로고는 contain 이 알맞아요.',
    pro: 'img 와 video 에는 object-fit 으로, 배경 그림에는 background-size 로 적어요. 두 속성의 초깃값은 달라요. object-fit 은 fill 이라 비율을 무시하고 늘이고, background-size 는 auto 라 원래 크기로 깔아요. cover 로 잘릴 때 object-fit 은 가운데가 남고, 배경은 왼쪽 위가 남아요. 얼굴이 잘리면 object-position 이나 background-position 으로 남길 자리를 골라요.',
    tips: ['object-fit 은 img 칸의 비율이 그림과 다를 때만 차이가 보여요. 너비와 높이를 다 정하거나 aspect-ratio 를 줘요.', 'contain 의 빈 곳은 투명해요. background 로 색을 깔아 주면 그림 둘레가 어색하지 않아요.'],
    html: `<p>cover
  <img class="cover" src="mountain.svg" alt="산과 해">
</p>
<p>contain
  <img class="contain" src="mountain.svg" alt="산과 해">
</p>`,
    code: `p {
  display: inline-block;
  margin: 0;
}
img {
  display: block;
  width: 110px;
  height: 130px;
  background: #ffd65a;
}
.cover { object-fit: cover; }
.contain { object-fit: contain; }`,
    vs: {
      of: ['cover', 'contain'],
      rows: [
        ['칸', '꽉 차요', '빈 곳이 남기도 해요'],
        ['그림', '가장자리가 잘려요', '모두 보여요'],
        ['비율', '지켜요', '지켜요'],
        ['알맞은 곳', '사진, 배경, 얼굴 그림', '로고, 지도, 상품 그림'],
      ],
    },
    see: ['object-fit', 'background-size', 'object-position', 'background-position', 'aspect-ratio', 'html:img'],
    kw: '커버 컨테인 차이 이미지 잘림 찌그러짐 꽉 채우기 비율 유지 썸네일 배경 사진 여백 사진이잘려요',
  },
  {
    id: 'vs-opacity-alpha', name: 'opacity / rgb( / 0.5)', ko: '글자까지 흐려지는지', cat: 'vs', lv: 2, kind: 'vs',
    easy: 'opacity 는 글자와 자식까지 통째로 흐리게 하고, 색에 붙인 투명도는 그 색 하나만 비치게 해요. 바탕만 비치게 하려면 rgb(255 255 255 / 0.5) 처럼 적어요.',
    pro: '부모에 준 opacity 는 자식에서 되돌릴 수 없어요. 자식까지 한 장의 그림으로 만든 다음 흐리게 하기 때문이에요. 1 보다 작은 opacity 는 새 쌓임 맥락을 만들어서 안의 z-index 가 바깥과 안 섞여요. 색의 투명도는 hsl( ) 과 oklch( ) 에도 빗금으로 적고, 여섯 자리 색 뒤에 80 을 붙인 #ffffff80 도 절반이에요.',
    tips: ['비치는 바탕 위의 글은 뒤에 무엇이 오느냐에 따라 안 읽혀요. 투명도를 0.8 안팎으로 높여 둬요.', '변수에 담은 색에 투명도만 더하려면 rgb(from var(--c) r g b / 0.5) 로 적어요.'],
    html: `<div>
  <p class="opacity">opacity: 0.5</p>
  <p class="alpha">rgb( / 0.5)</p>
</div>`,
    code: `div {
  width: 240px;
  padding: 6px;
  background: url("mountain.svg") center / cover;
}
p {
  margin: 8px;
  padding: 10px;
  color: #000;
  font-weight: 700;
}
.opacity {
  background: #fff;
  opacity: 0.5;
}
.alpha { background: rgb(255 255 255 / 0.5); }`,
    vs: {
      of: ['opacity', '색의 투명도'],
      rows: [
        ['흐려지는 것', '자식까지 통째로', '그 색 하나만'],
        ['안의 글자', '같이 흐려져요', '또렷해요'],
        ['자식에서 되돌리기', '못 해요', '색마다 따로 정해요'],
        ['알맞은 곳', '나타나고 사라지는 움직임', '비치는 바탕, 그림자, 선'],
      ],
    },
    see: ['opacity', 'fn-rgb', 'idea-stacking-context', 'idea-overlay', 'fn-color-mix', 'vs-hide'],
    kw: '투명도 차이 글자는 그대로 배경만 투명 rgba 알파 반투명 자식도 투명해짐 오퍼시티',
  },
  {
    id: 'vs-box-drop-shadow', name: 'box-shadow / drop-shadow()', ko: '네모대로, 모양대로', cat: 'vs', lv: 2, kind: 'vs',
    easy: 'box-shadow 는 상자의 네모를 따라, drop-shadow() 는 눈에 보이는 모양을 따라 그림자를 드리워요. 칸과 단추는 box-shadow, 투명한 그림과 말풍선은 drop-shadow() 예요.',
    pro: 'drop-shadow() 는 filter 에 적고, 꼬리가 달린 말풍선이나 바탕이 투명한 PNG 처럼 네모가 아닌 것에 써요. 흐림 값의 뜻이 달라서 같은 20px 라도 두 배쯤 더 퍼져요. 비슷하게 보이려면 절반인 10px 로 적어요. 퍼짐 값과 inset 은 box-shadow 에만 있어요. filter 는 요소를 그림으로 만든 뒤 셈하는 일이라 크고 많으면 느려져요.',
    tips: ['clip-path 로 자른 요소는 제 그림자까지 잘려요. 바깥을 한 겹 감싸고 거기에 drop-shadow() 를 줘요.'],
    html: `<p>box-shadow <b class="box">★</b></p>
<p>drop-shadow() <b class="drop">★</b></p>`,
    code: `p {
  display: inline-block;
  margin: 0 10px 10px 0;
}
b {
  display: block;
  width: 100px;
  color: #3451c6;
  font-size: 72px;
  line-height: 100px;
  text-align: center;
}
.box { box-shadow: 4px 6px 8px #6b7699; }
.drop { filter: drop-shadow(4px 6px 4px #6b7699); }`,
    vs: {
      of: ['box-shadow', 'drop-shadow()'],
      rows: [
        ['본뜨는 것', '상자의 네모', '눈에 보이는 모양'],
        ['적는 속성', 'box-shadow', 'filter'],
        ['퍼짐 · inset', '있어요', '없어요'],
        ['같은 흐림 값', '덜 퍼져요', '두 배쯤 더 퍼져요'],
        ['알맞은 곳', '칸, 단추, 떠 있는 창', '아이콘, 말풍선, 투명한 그림'],
      ],
    },
    see: ['box-shadow', 'fn-drop-shadow', 'filter', 'make-speech-bubble', 'clip-path', 'text-shadow'],
    kw: '그림자 차이 박스쉐도우 드롭쉐도우 PNG 그림자 투명 이미지 모양대로 말풍선 아이콘 그림자',
  },
  {
    id: 'vs-hsl-oklch', name: 'hsl() / oklch()', ko: '밝기가 눈에 같은지', cat: 'vs', lv: 3, kind: 'vs',
    easy: '둘 다 색상, 선명함, 밝기로 색을 적어요. 같은 밝기 값이라도 hsl() 은 색마다 달라 보이고 oklch() 는 비슷해 보여요. 여러 색을 한 벌로 맞출 때는 oklch() 예요.',
    pro: '예시의 아랫줄은 같은 색을 흑백으로 바꾼 것이에요. hsl() 은 노랑이 하얗고 파랑이 까매지지만 oklch() 는 고르게 회색이에요. 그래서 oklch() 는 색상 각도만 돌려도 글자와 바탕의 대비가 크게 안 흔들려요. 각도의 뜻도 달라요. 빨강이 hsl() 에서는 0, oklch() 에서는 29 쯤이에요. oklch() 는 2023년부터 세 브라우저에서 다 돼요.',
    tips: ['oklch() 의 밝기는 0 에서 1, 선명함은 0 에서 0.4 쯤이에요. 선명함을 너무 올리면 화면이 못 그려서 다른 색이 나와요.', '대비가 고르다고 늘 읽히는 것은 아니에요. 글자색은 4.5 대 1 을 넘는지 재 봐요.'],
    html: `<p>hsl(각도 80% 60%)</p>
<div class="hsl">
  <i style="--h: 0"></i><i style="--h: 60"></i><i style="--h: 120"></i>
  <i style="--h: 180"></i><i style="--h: 240"></i><i style="--h: 300"></i>
</div>
<p>oklch(0.72 0.12 각도)</p>
<div class="oklch">
  <i style="--h: 29"></i><i style="--h: 90"></i><i style="--h: 145"></i>
  <i style="--h: 200"></i><i style="--h: 260"></i><i style="--h: 330"></i>
</div>`,
    code: `p { margin: 0; }
div {
  display: flex;
  margin-bottom: 8px;
}
i { width: 42px; }
i::before, i::after {
  display: block;
  height: 24px;
  background: var(--c);
  content: "";
}
i::after { filter: grayscale(1); }
.hsl i { --c: hsl(var(--h) 80% 60%); }
.oklch i { --c: oklch(0.72 0.12 var(--h)); }`,
    vs: {
      of: ['hsl()', 'oklch()'],
      rows: [
        ['같은 밝기 값이면', '색마다 밝기가 달라 보여요', '비슷하게 보여요'],
        ['적는 차례', '색상, 채도, 밝기', '밝기, 선명함, 색상'],
        ['빨강의 각도', '0', '29 쯤'],
        ['더 넓은 색(P3)', '못 적어요', '적을 수 있어요'],
        ['알맞은 곳', '색 하나를 조금 바꾸기', '색 한 벌과 단계 만들기'],
      ],
    },
    see: ['fn-hsl', 'fn-oklch', 'idea-color-space', 'idea-color-tokens', 'fn-color-mix', 'fn-contrast-color'],
    kw: '색 공간 차이 밝기 고르게 팔레트 만들기 오케이엘씨에이치 명도 색상 각도 회색 흑백 비교',
  },
  {
    id: 'vs-transition-animation', name: 'transition / animation', ko: '바뀔 때, 저 혼자', cat: 'vs', lv: 2, kind: 'vs', still: 0.35,
    easy: 'transition 은 값이 바뀔 때 그 사이를 부드럽게 잇고, animation 은 정해 둔 장면을 저 혼자 보여 줘요. 마우스를 올린 단추는 transition, 빙글빙글 도는 표시는 animation 이에요.',
    pro: 'transition 은 중간에 되돌려도 지금 자리에서 부드럽게 돌아와요. animation 은 떼는 순간 처음 모습으로 튀고, 끝난 뒤 마지막 모습을 지키려면 animation-fill-mode: forwards 를 줘야 해요. transition 은 바뀌기 전의 값이 있어야 움직여서, 막 나타난 요소에는 @starting-style 로 첫 모습을 적어 줘요.',
    tips: ['transition 은 :hover 안이 아니라 평소 규칙에 적어요. 그래야 마우스를 뗄 때도 부드러워요.', '둘 다 움직임을 줄여 달라고 해 둔 사람에게는 꺼 줘요. @media (prefers-reduced-motion: reduce) 로 물어요.'],
    html: `<p>transition <b class="transition"></b></p>
<p>animation <b class="animation"></b></p>
<small>윗줄에 마우스를 올려 봐요.</small>`,
    code: `p {
  width: 220px;
  margin: 0 0 8px;
  background: #d3ddfc;
}
b {
  display: block;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #3451c6;
}
.transition { transition: translate 0.5s; }
p:hover .transition { translate: 188px; }
.animation { animation: go 1.5s infinite alternate; }

@keyframes go {
  to { translate: 188px; }
}

@media (prefers-reduced-motion: reduce) {
  .animation { animation: none; }
}`,
    vs: {
      of: ['transition', 'animation'],
      rows: [
        ['움직이는 때', '값이 바뀔 때만', '붙자마자 저 혼자'],
        ['장면', '처음과 끝 둘', '@keyframes 로 여럿'],
        ['되풀이', '못 해요', '몇 번이든 돼요'],
        ['중간에 그만두면', '지금 자리에서 돌아가요', '처음 모습으로 튀어요'],
        ['알맞은 곳', '마우스를 올린 단추, 여닫기', '불러오는 중, 눈길 끌기'],
      ],
    },
    see: ['transition', 'animation', 'at-keyframes', 'at-starting-style', 'mq-prefers-reduced-motion', 'idea-perf-animation'],
    kw: '트랜지션 애니메이션 차이 호버 부드럽게 저절로 움직임 반복 키프레임 언제 쓰나',
  },
  {
    id: 'vs-translate-top', name: 'translate / top', ko: '내 크기, 기준 상자', cat: 'vs', lv: 3, kind: 'vs',
    easy: '둘 다 요소를 옮겨요. 움직이게 할 때는 배치를 다시 셈하지 않는 translate, 기준 상자의 어디에 놓을지 정할 때는 top 을 써요. 퍼센트의 뜻도 서로 달라요.',
    pro: '예시의 부모는 120px, 노란 칸은 40px 이에요. top: 50% 는 부모의 절반인 60px, translate: 0 50% 는 제 높이의 절반인 20px 만 내려가요. 그래서 top: 50% 에 translate: 0 -50% 를 더하면 크기를 몰라도 딱 가운데예요. top 을 움직이면 장면마다 배치를 다시 셈하고, translate 는 다 그린 그림을 옮기기만 해서 느린 기기에서도 덜 끊겨요.',
    tips: ['translate 를 준 요소는 새 쌓임 맥락을 만들고, 안에 든 fixed 의 기준이 돼요.', '옛 코드에서는 transform: translateY(50%) 로 적어요. 같은 일이에요.'],
    html: `<div><b class="translate">translate: 0 50%</b></div>
<div><b class="top">top: 50%</b></div>`,
    code: `div {
  display: inline-block;
  width: 130px;
  height: 120px;
  background: #d3ddfc;
  vertical-align: top;
}
b {
  display: block;
  position: relative;
  height: 40px;
  background: #ffd65a;
}
.translate { translate: 0 50%; }
.top { top: 50%; }`,
    vs: {
      of: ['translate', 'top'],
      rows: [
        ['퍼센트의 기준', '제 크기', '기준 상자의 높이'],
        ['움직일 때', '그림만 옮겨서 부드러워요', '배치를 다시 셈해요'],
        ['position', '없어도 돼요', 'static 이면 안 먹어요'],
        ['쌓임 맥락', '새로 만들어요', '그대로예요'],
        ['알맞은 곳', '움직임, 살짝 옮기기', '자리 잡기'],
      ],
    },
    see: ['translate', 'top', 'fn-translate', 'idea-perf-animation', 'idea-center', 'transition'],
    kw: '트랜스레이트 탑 차이 이동 옮기기 애니메이션 끊김 버벅임 퍼센트 기준 가운데 -50%',
  },
  {
    id: 'vs-nth-child-of-type', name: ':nth-child() / :nth-of-type()', ko: '모두 세기, 같은 태그만', cat: 'vs', lv: 2, kind: 'vs',
    easy: '몇 번째인지 셀 때, :nth-child() 는 모든 형제를 세고 :nth-of-type() 은 같은 태그끼리만 세요. 제목과 문단이 섞여 있을 때 결과가 갈려요.',
    pro: 'p:nth-child(2) 는 둘째 문단이 아니라, 둘째 자식이면서 p 인 것이에요. 둘째 자식이 h4 면 아무것도 안 골라져요. :nth-of-type() 은 class 를 안 봐요. .note:nth-of-type(2) 는 같은 태그에서 둘째이면서 .note 인 것이에요. class 로 세려면 :nth-child(2 of .note) 로 적어요. 2023년부터 세 브라우저에서 다 돼요.',
    tips: ['형제가 모두 li 인 목록에서는 둘이 같아요. 그때는 짧은 :nth-child() 를 써요.'],
    html: `<div class="child">
  <h4>:nth-child(2)</h4>
  <p>첫째 p</p>
  <p>둘째 p</p>
  <p>셋째 p</p>
</div>
<div class="type">
  <h4>:nth-of-type(2)</h4>
  <p>첫째 p</p>
  <p>둘째 p</p>
  <p>셋째 p</p>
</div>`,
    code: `div {
  display: inline-block;
  width: 130px;
}
h4, p {
  margin: 0 0 4px;
  padding: 2px 8px;
}
p { background: #eef0ff; }

.child p:nth-child(2) { background: #ffd65a; }
.type p:nth-of-type(2) { background: #ffd65a; }`,
    vs: {
      of: [':nth-child()', ':nth-of-type()'],
      rows: [
        ['세는 것', '모든 형제', '태그가 같은 형제'],
        ['p 에 (2) 면', '둘째 자식이 p 일 때만', '둘째 p'],
        ['앞에 제목이 있으면', '차례가 밀려요', '안 밀려요'],
        ['class 로 세기', ':nth-child(2 of .note)', '못 해요'],
      ],
    },
    see: ['nth-child', 'nth-of-type', 'pick-nth-of', 'pick-odd', 'first-child', 'nth-last-child'],
    kw: 'nth child type 차이 몇 번째 안먹힘 순서 밀림 두번째 문단 클래스 번째 선택',
  },
  {
    id: 'vs-is-where', name: ':is() / :where()', ko: '명시도가 남는지', cat: 'vs', lv: 3, kind: 'vs',
    easy: '고르는 것은 똑같고 힘이 달라요. :is() 는 괄호 안에서 가장 센 선택자의 명시도를 갖고, :where() 는 늘 0 이에요. 나중에 쉽게 덮게 하려면 :where() 예요.',
    pro: '예시에서 맨 아래의 p 규칙은 :where(.b) p 를 덮지만 :is(.a) p 는 못 덮어요. :is() 에서 조심할 것은 괄호 안의 하나가 나머지까지 세게 만든다는 점이에요. :is(p, #today) 는 p 를 고를 때도 id 만큼 세요. :where() 는 초기화 CSS 나 남이 가져다 쓸 부품에 알맞아요. 둘 다 2021년부터 세 브라우저에서 돼요.',
    tips: ['내가 쓴 꾸밈이 안 먹는데 상대가 :is(#…) 라면 명시도가 숨어 있는 거예요. 개발자 도구에서 선택자에 마우스를 올려 봐요.'],
    html: `<div class="a">
  <p>:is(.a) p 는 안 져요</p>
</div>
<div class="b">
  <p>:where(.b) p 는 져요</p>
</div>`,
    code: `p {
  margin: 0 0 8px;
  padding: 12px 16px;
}

:is(.a) p { background: #ffd65a; }
:where(.b) p { background: #ffd65a; }

p { background: #d3ddfc; }`,
    vs: {
      of: [':is()', ':where()'],
      rows: [
        ['명시도', '괄호 안에서 가장 센 것', '늘 0'],
        ['뒤에 적은 p 규칙', '못 덮어요', '덮어요'],
        ['고르는 것', '똑같아요', '똑같아요'],
        ['틀린 선택자가 끼면', '그것만 빼요', '그것만 빼요'],
        ['알맞은 곳', '긴 선택자 줄이기', '초기화, 부품의 바탕 꾸밈'],
      ],
    },
    see: ['is', 'where', 'idea-specificity', 'idea-reset', 'at-layer', 'not'],
    kw: '이즈 웨어 차이 명시도 우선순위 0 덮어쓰기 안됨 선택자 묶기 줄이기 specificity',
  },
  {
    id: 'vs-descendant-child', name: 'A B / A > B', ko: '자손 모두, 바로 아래만', cat: 'vs', lv: 2, kind: 'vs',
    easy: '빈칸으로 이으면 안에 든 것을 몇 겹이든 모두 고르고, > 로 이으면 바로 아래 한 겹만 골라요. 겹친 목록에서 바깥 줄만 꾸밀 때 > 를 써요.',
    pro: '> 로 골랐어도 color 처럼 물려받는 속성은 안쪽까지 내려가요. border 와 padding 처럼 안 물려받는 것만 그 자리에 머물러요. 그래서 바깥 줄의 글자색만 바꾸려면 안쪽에 원래 색을 다시 줘야 해요. 명시도는 같아서 나중에 적은 쪽이 이겨요. HTML 을 한 겹 더 감싸면 > 는 안 맞게 되니, 구조가 자주 바뀌는 곳에는 class 가 튼튼해요.',
    tips: ['표에서 table > tr 은 아무것도 못 골라요. 브라우저가 사이에 tbody 를 넣기 때문이에요.'],
    html: `<section>.all li
  <ul class="all">
    <li>서울 <ul><li>경복궁</li></ul></li>
    <li>제주</li>
  </ul>
</section>
<section>.only > li
  <ul class="only">
    <li>서울 <ul><li>경복궁</li></ul></li>
    <li>제주</li>
  </ul>
</section>`,
    code: `section {
  display: inline-block;
  width: 130px;
  vertical-align: top;
}
ul {
  margin: 0;
  padding-left: 20px;
}
li {
  margin: 6px;
  padding: 2px 4px;
}

.all li { border: 2px solid #3451c6; }
.only > li { border: 2px solid #3451c6; }`,
    vs: {
      of: ['A B', 'A > B'],
      rows: [
        ['고르는 것', '안에 든 모든 B', '바로 아래의 B 만'],
        ['두 겹 안의 B', '골라요', '안 골라요'],
        ['한 겹 더 감싸면', '그대로 맞아요', '안 맞게 돼요'],
        ['명시도', '같아요', '같아요'],
        ['알맞은 곳', '글 전체의 링크', '겹친 목록의 바깥 줄, 메뉴'],
      ],
    },
    see: ['sel-descendant', 'sel-child', 'vs-next-sibling', 'idea-inheritance', 'idea-specificity', 'pick-owl'],
    kw: '자손 자식 선택자 차이 꺾쇠 부등호 바로 아래 하위 요소 모두 빈칸 공백 메뉴 1단계',
  },
  {
    id: 'vs-next-sibling', name: 'A + B / A ~ B', ko: '바로 다음, 뒤의 모두', cat: 'vs', lv: 2, kind: 'vs',
    easy: '+ 는 A 바로 다음에 오는 B 하나만, ~ 는 A 뒤에 오는 형제 B 를 모두 골라요. 제목 다음 첫 문단은 + 로, 체크하면 뒤의 것을 다 바꿀 때는 ~ 로 골라요.',
    pro: '둘 다 같은 부모를 둔 형제끼리만 통하고 앞쪽은 못 골라요. 앞의 형제는 :has( ) 로 거꾸로 물어요. b:has(+ .on) 은 .on 바로 앞의 b 예요. 사이에 있는 글자와 주석은 안 세지만, 다른 요소가 하나라도 끼면 + 는 안 맞아요. 두 기호 모두 명시도를 더하지 않아요.',
    tips: ['.card + .card 처럼 같은 것을 이으면 첫 장만 빼고 골라져요. 사이의 선이나 여백에 좋아요.'],
    html: `<p>.on + b</p>
<div class="next">
  <b>1</b><b class="on">.on</b><b>3</b><b>4</b><b>5</b>
</div>
<p>.on ~ b</p>
<div class="after">
  <b>1</b><b class="on">.on</b><b>3</b><b>4</b><b>5</b>
</div>`,
    code: `p { margin: 0; }
div {
  display: flex;
  gap: 6px;
  margin-bottom: 10px;
}
b {
  padding: 8px 14px;
  background: #d3ddfc;
}
.on {
  background: #3451c6;
  color: #fff;
}

.next .on + b { background: #ffd65a; }
.after .on ~ b { background: #ffd65a; }`,
    vs: {
      of: ['A + B', 'A ~ B'],
      rows: [
        ['고르는 수', '바로 다음 하나', '뒤에 있는 모두'],
        ['사이에 다른 것이', '있으면 안 골라요', '있어도 골라요'],
        ['앞의 형제', '못 골라요', '못 골라요'],
        ['알맞은 곳', '제목 다음 문단, 사이의 선', '체크하면 뒤의 것 바꾸기'],
      ],
    },
    see: ['sel-sibling', 'vs-descendant-child', 'has', 'pick-heading-next', 'pick-owl', 'checked'],
    kw: '형제 선택자 차이 플러스 물결 다음 요소 인접 일반 앞의 형제 이전 요소 체크박스',
  },
  {
    id: 'vs-before-element', name: '::before / :before', ko: '콜론 두 개, 하나', cat: 'vs', lv: 3, kind: 'vs',
    easy: '하는 일은 똑같아요. 지금은 콜론 두 개가 맞는 꼴이고, 하나로 적는 것은 아주 옛날 브라우저 때문에 남아 있는 표기예요. 새로 쓸 때는 두 개로 적어요.',
    pro: '콜론 하나는 :hover 처럼 상태나 차례를 묻는 가상 클래스, 둘은 ::before 처럼 문서에 없는 부분을 가리키는 가상 요소예요. 옛 표준에는 이 구별이 없었어요. 그래서 before, after, first-line, first-letter 넷만 콜론 하나로도 알아듣고, ::marker 나 ::selection 처럼 나중에 생긴 것은 하나로 적으면 규칙이 통째로 버려져요.',
    tips: ['콜론이 몇 개인지 헷갈리면 ‘요소의 일부’ 인지 물어요. 일부면 둘, 상태면 하나예요.'],
    html: `<p class="two">.two::before</p>
<p class="one">.one:before</p>
<ul>
  <li class="mark">.mark::marker</li>
  <li class="old">.old:marker 는 안 먹어요</li>
</ul>`,
    code: `p {
  margin: 0 0 6px;
  padding: 6px 12px;
  background: #eef0ff;
}

.two::before { content: "☂ "; }
.one:before { content: "☂ "; }

.mark::marker { color: #e8590c; }
.old:marker { color: #e8590c; }`,
    vs: {
      of: ['::before', ':before'],
      rows: [
        ['쓰임', '지금의 맞는 꼴', '옛 표기'],
        ['결과', '같아요', '같아요'],
        ['이렇게 되는 것', '모든 가상 요소', '::before 를 비롯한 넷뿐'],
        ['명시도', '태그 하나만큼', '태그 하나만큼'],
      ],
    },
    see: ['before', 'marker', 'first-letter', 'hover', 'idea-specificity', 'content'],
    kw: '콜론 한개 두개 차이 가상 요소 가상 클래스 비포 애프터 before after 쌍점 더블콜론',
  },
  {
    id: 'vs-focus', name: ':focus / :focus-visible / :focus-within', ko: '누가 초점을 받았을 때', cat: 'vs', lv: 2, kind: 'vs',
    easy: '초점이 가면 늘 맞는 것이 :focus, 초점을 눈에 보여 줘야 할 때만 맞는 것이 :focus-visible, 안의 어느 것이 초점을 받아도 상자가 맞는 것이 :focus-within 이에요.',
    pro: '단추를 마우스로 누르면 크롬과 파이어폭스에서는 :focus 가 맞지만 :focus-visible 은 안 맞아요. Tab 키로 옮겨 가면 둘 다 맞아요. 글자를 적는 input 은 마우스로 눌러도 :focus-visible 이 맞아요. 사파리는 단추를 마우스로 눌렀을 때 초점 자체를 안 줘서 셋 다 안 맞아요. 그러니 누른 것을 보여 주는 일에는 :active 를 써요.',
    tips: ['초점 고리는 :focus-visible 에 그려요. 마우스로 누를 때마다 고리가 남는 일이 없어져요.', ':focus-within 은 초점을 받은 것 자신도 골라요. 앞에 상자의 class 를 꼭 붙여요.'],
    html: `<button class="one">:focus</button>
<button class="two">:focus-visible</button>
<label class="three">:focus-within <input size="8"></label>
<p>마우스로 눌러 보고, Tab 키로도 옮겨 봐요.</p>`,
    code: `button, label {
  display: block;
  margin-bottom: 8px;
  padding: 8px 14px;
  border: 1px solid #9aa5e8;
  background: #eef0ff;
  font: inherit;
}

.one:focus { background: #ffd65a; }
.two:focus-visible { background: #ffd65a; }
.three:focus-within { background: #ffd65a; }`,
    vs: {
      of: [':focus', ':focus-visible', ':focus-within'],
      rows: [
        ['맞는 때', '초점이 가면 늘', '초점을 보여 줘야 할 때', '안의 것이 받아도'],
        ['단추를 마우스로', '맞아요', '안 맞아요', '맞아요'],
        ['Tab 키로 옮기면', '맞아요', '맞아요', '맞아요'],
        ['꾸며지는 것', '초점을 받은 것', '초점을 받은 것', '그것을 담은 상자'],
        ['알맞은 곳', '입력 칸의 바탕', '초점 고리', '찾기 상자, 펼친 메뉴'],
      ],
    },
    see: ['focus', 'focus-visible', 'focus-within', 'idea-focus-ring', 'active', 'vs-border-outline'],
    kw: '포커스 비저블 위딘 차이 클릭하면 테두리 파란 테두리 없애기 탭키 키보드 초점 고리 사파리 버튼',
  },
  {
    id: 'vs-word-break-wrap', name: 'word-break / overflow-wrap', ko: '늘 끊기, 넘칠 때만', cat: 'vs', lv: 2, kind: 'vs',
    easy: 'word-break 는 낱말을 어디서 끊을지의 규칙이고, overflow-wrap 은 넘칠 때만 꺼내는 마지막 수단이에요. 한글 낱말을 지키려면 앞의 것, 긴 주소를 막으려면 뒤의 것이에요.',
    pro: 'break-all 은 자리가 남아도 낱말 가운데를 잘라 줄을 꽉 채워요. anywhere 는 먼저 낱말째 다음 줄로 넘기고, 그래도 넘칠 때만 잘라요. 한국어 페이지에서는 둘을 같이 쓰는 짝이 좋아요. word-break: keep-all 로 낱말을 지키고 overflow-wrap: anywhere 로 긴 주소를 막으면, 보통 글은 띄어쓰기에서 끊기고 넘치는 것만 잘려요.',
    tips: ['keep-all 만 주면 띄어쓰기 없는 긴 글이 상자를 뚫고 나가요.', 'break-all 은 일련번호처럼 낱말이 없는 글에만 써요. 문장에 쓰면 읽기 어려워요.'],
    html: `<section>break-all
  <p class="break">사진은 example.com/jeju/winter-sea 에 있어요</p>
</section>
<section>anywhere
  <p class="wrap">사진은 example.com/jeju/winter-sea 에 있어요</p>
</section>`,
    code: `section {
  display: inline-block;
  margin-right: 8px;
  vertical-align: top;
}
p {
  width: 124px;
  margin: 0;
  padding: 8px 0;
  background: #d3ddfc;
}
.break { word-break: break-all; }
.wrap { overflow-wrap: anywhere; }`,
    vs: {
      of: ['word-break', 'overflow-wrap'],
      rows: [
        ['일하는 때', '늘', '낱말이 줄보다 길 때만'],
        ['보통 낱말', 'break-all 이면 잘려요', '안 잘려요'],
        ['한글에는', 'keep-all 로 낱말을 지켜요', '건드리지 않아요'],
        ['많이 쓰는 값', 'keep-all', 'anywhere'],
        ['알맞은 곳', '페이지 전체의 바탕', '댓글, 주소가 든 칸'],
      ],
    },
    see: ['word-break', 'overflow-wrap', 'text-wrap', 'hyphens', 'text-overflow', 'white-space'],
    kw: '줄바꿈 차이 단어 중간에 잘림 긴 주소 URL 넘침 한글 낱말 keep-all break-word 워드브레이크',
  },
  {
    id: 'vs-media-container', name: '@media / @container', ko: '화면 폭, 상자 폭', cat: 'vs', lv: 3, kind: 'vs',
    easy: '@media 는 화면의 폭을, @container 는 그 부품이 놓인 상자의 폭을 물어요. 페이지의 큰 틀을 바꿀 때는 @media, 카드 같은 부품을 바꿀 때는 @container 예요.',
    pro: '같은 카드를 넓은 본문과 좁은 옆 칸에 넣으면 @media 로는 둘을 다르게 꾸밀 수 없어요. 화면은 하나뿐이니까요. @container 를 쓰려면 카드를 감싼 조상에 container-type: inline-size 를 먼저 줘요. 물어보는 상자 자신은 못 꾸미고 안에 든 것만 꾸며요. 2023년부터 세 브라우저에서 다 돼요.',
    tips: ['어두운 모드, 인쇄, 움직임 줄이기는 화면과 사람에 관한 것이라 @media 로만 물어요.', '안 먹으면 container-type 을 준 요소가 부품 자신이 아니라 조상인지 봐요.'],
    html: `<div class="narrow">130px
  <b class="media">@media</b>
  <b class="box">@container</b>
</div>
<div class="wide">240px
  <b class="media">@media</b>
  <b class="box">@container</b>
</div>`,
    code: `div {
  container-type: inline-size;
  margin-bottom: 8px;
  background: #d3ddfc;
}
.narrow { width: 130px; }
.wide { width: 240px; }
b {
  display: block;
  margin: 2px;
  padding: 2px 8px;
}

@media (width > 200px) {
  .media { background: #ffd65a; }
}

@container (width > 200px) {
  .box { background: #ffd65a; }
}`,
    vs: {
      of: ['@media', '@container'],
      rows: [
        ['묻는 것', '화면 하나', '부품이 놓인 상자'],
        ['준비할 것', '없어요', '조상에 container-type'],
        ['칸마다 다르게', '못 해요', '돼요'],
        ['같이 쓰는 단위', 'vw · vh', 'cqw · cqi'],
        ['알맞은 곳', '페이지 틀, 어두운 모드, 인쇄', '카드, 상품 칸, 메뉴'],
      ],
    },
    see: ['at-media', 'at-container', 'container-type', 'unit-cq', 'idea-container-query', 'mq-breakpoints'],
    kw: '미디어쿼리 컨테이너쿼리 차이 반응형 부품 카드 크기에 따라 부모 너비 조건 화면 크기',
  },
] satisfies CssEntry[]

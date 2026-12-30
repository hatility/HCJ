// 놓는 방식: 요소가 어디에, 어떤 꼴로 놓일지 정해요
import type { CssEntry } from '../../types'

// 기준이 되는 점선 상자(position: relative) 안에 글줄과 상자. 상자를 스크롤할 수 있어서 sticky 도 보여요
const POS = '<div class="wrap"><p>서울</p><div class="box">상자</div><p>부산</p><p>제주</p><p>강릉</p><p>전주</p></div>'
const POS_CSS = '.wrap { position: relative; width: 200px; height: 118px; overflow: auto; outline: 1px dashed #9aa5e8; background: #f4f5ff; text-align: left; }\n.wrap p { margin: 0; padding: 3px 8px; }\n.box { width: 64px; padding: 4px 8px; background: #3451c6; color: #fff; font-weight: 600; }'
// 기준이 되는 빈 점선 상자 안에 상자 하나. top · inset 에 써요
const FRAME = '<div class="wrap"><div class="box">상자</div></div>'
const FRAME_CSS = '.wrap { position: relative; width: 220px; height: 120px; outline: 1px dashed #9aa5e8; background: #f4f5ff; }\n.box { padding: 6px 10px; background: #3451c6; color: #fff; font-weight: 600; }'
// 여러 문단이 든 글 상자. 다단 속성에 써요
const MULTI = '<div class="box"><p>첫째 날은 서울에서 시작해요. 아침에는 흐리지만 낮부터 맑아져요.</p><p>둘째 날은 부산으로 가요. 바닷바람이 세니 모자를 챙겨요.</p><p>셋째 날은 제주예요. 비가 오면 우산을 써요.</p></div>'
const MULTI_CSS = '.box { width: 240px; font-size: 12px; line-height: 1.5; text-align: left; column-gap: 12px; }\n.box p { margin: 0 0 6px; }'
// 두 단으로 나눈 글. 안의 요소 하나에 값을 줘요 (column-span · break-inside)
const COLS_CSS = '.multi { width: 240px; columns: 2; column-gap: 12px; font-size: 12px; line-height: 1.5; text-align: left; }\n.multi p { margin: 0 0 6px; }'

export default [
  {
    id: 'display', name: 'display', ko: '상자 놓는 꼴', cat: 'layout', lv: 1, kind: 'prop',
    easy: '요소가 줄 전체를 차지할지, 글자처럼 줄 안에 놓일지, 안의 것을 어떻게 늘어놓을지 정해요. none 을 주면 화면에서 사라져요.',
    pro: '값은 두 가지를 정해요. 바깥 값(block, inline)은 이 상자가 둘레에 놓이는 꼴이고, 안쪽 값(flow, flex, grid)은 안의 것을 놓는 방식이에요. 그래서 inline-block 은 inline flow-root, flex 는 block flex 를 줄인 말이에요. 초깃값은 inline 이지만 div 나 p 는 브라우저 기본 CSS 가 block 을 줘요. none 은 상자를 아예 만들지 않아 자리도 없고 화면 낭독기도 읽지 않아요. contents 는 자기 상자만 없애고 자식은 부모의 자식처럼 놓여요.',
    tips: ['display: none 은 자리까지 없애요. 자리는 남기고 숨기려면 visibility: hidden 을 써요.', 'inline 요소에는 width, height, 위아래 margin 이 먹지 않아요. inline-block 으로 바꾸면 먹어요.', 'display 는 중간값이 없어서 그냥 바꾸면 바로 사라져요. transition 에 display 0.3s allow-discrete 를 넣으면 opacity 가 다 흐려진 뒤에 사라져요. 파이어폭스는 아직이에요.'],
    demo: { on: 'row', css: '.box { gap: 8px; grid-template-columns: 1fr 1fr; }', vals: [['flex', '안의 것을 한 줄로 늘어놓기'], ['grid', '바둑판 칸에 놓기 (무대에 두 칸을 정해 뒀어요)'], ['block', '줄 전체를 차지하는 상자 (div 의 기본)'], ['inline', '바깥 상자가 글자처럼 놓여 너비와 높이가 먹지 않아요. 안의 div 는 block 이라 그대로 쌓여요 (초깃값)'], ['none', '상자를 아예 만들지 않기']] },
    syntax: '[ <display-outside> || <display-inside> ] | <display-listitem> | <display-internal> | <display-box> | <display-legacy>', init: 'inline', inh: false, anim: false,
    see: ['visibility', 'idea-block-inline', 'display-none', 'display-flex', 'display-grid', 'display-contents', 'vs-hide', 'idea-flow'],
    kw: '디스플레이 블록 인라인 인라인블록 inline-block 숨기기 none flex grid 배치 방식 나란히 옆으로나란히',
  },
  {
    id: 'position', name: 'position', ko: '자리 잡는 방법', cat: 'layout', lv: 2, kind: 'prop',
    easy: '요소를 보통 흐름에서 꺼내 원하는 자리에 놓을지 정해요. 자리는 top, left 같은 속성으로 적어요.',
    pro: 'static 은 보통 흐름이라 top 같은 값이 먹지 않아요. relative 는 제자리에서 옮기고 원래 자리는 비워 둬요. absolute 는 흐름에서 빠져서 static 이 아닌 가장 가까운 조상(포함 블록)의 안쪽 가장자리를 기준으로 놓여요. fixed 는 화면이 기준이지만, transform 이나 filter 가 있는 조상이 있으면 그 조상이 기준이 돼요. sticky 는 흐름에 있다가 가장 가까운 스크롤 상자의 가장자리에 정한 거리만큼 닿으면 붙어요. fixed 와 sticky 는 늘 쌓임 맥락을 만들어요.',
    tips: ['absolute 가 엉뚱한 곳에 붙으면 기준으로 삼을 부모에 position: relative 를 줘요.', 'sticky 가 안 붙으면 top 같은 기준 값을 적었는지, 조상에 overflow: hidden 이 있는지, 부모가 충분히 긴지 봐요.', 'absolute 와 fixed 는 자리를 차지하지 않아서 뒤의 요소가 그 밑으로 들어가요.'],
    demo: { html: POS, css: POS_CSS, base: 'top: 12px; left: 24px', vals: [['absolute', '점선 상자를 기준으로 놓고 자리는 비워요'], ['relative', '제자리에서 옮기고 자리는 남겨요'], ['fixed', '화면(여기서는 무대)을 기준으로'], ['sticky', '점선 상자를 스크롤하면 위쪽 12픽셀에 붙어요'], ['static', '옮기지 않음 (초깃값)']] },
    syntax: 'static | relative | absolute | fixed | sticky', init: 'static', inh: false, anim: false,
    see: ['position-absolute', 'position-fixed', 'position-sticky', 'vs-positions', 'top', 'inset', 'z-index', 'idea-containing-block'],
    kw: 'relative absolute 고정 헤더고정 상단고정 fixed sticky 포지션 위치 지정 절대 위치 상대 위치 따라다니기 화면고정',
  },
  {
    id: 'top', name: 'top · right · bottom · left', ko: '기준에서 떨어진 거리', cat: 'layout', lv: 2, kind: 'prop',
    easy: 'position 을 준 요소를 위, 오른쪽, 아래, 왼쪽에서 얼마나 떨어뜨릴지 정해요. top: 20px 은 위에서 20픽셀 떨어진 자리예요.',
    pro: 'position 이 static 이 아닐 때만 작동해요. relative 는 제자리에서 그만큼 옮기고, absolute 와 fixed 는 기준 상자의 그쪽 가장자리에서 그만큼 떨어뜨려요. sticky 에서는 스크롤 상자 가장자리와 지킬 거리예요. top 과 bottom 의 퍼센트는 기준 상자의 높이, left 와 right 는 너비가 기준이에요. absolute 에서 마주 보는 두 쪽을 함께 적고 크기가 auto 면 그 사이를 채우도록 늘어나요. relative 에서 둘을 함께 적으면 top 과 left(오른쪽에서 쓰는 글이면 right)가 이겨요.',
    tips: ['position 이 static 이면 값을 적어도 움직이지 않아요.', '한가운데 두려면 top: 50%; left: 50% 에 translate: -50% -50% 를 같이 써요.', '네 쪽을 한 번에 적으려면 inset 을 써요.'],
    demo: { html: FRAME, css: FRAME_CSS, base: 'position: absolute', prop: 'top', vals: [['20px', '위에서 20픽셀'], ['50%', '기준 상자 높이의 50%'], ['-10px', '음수면 위로 나가요'], ['auto', '흐름에 있을 때의 자리 (초깃값)']] },
    syntax: 'auto | <length-percentage>', init: 'auto', inh: false, applies: '위치가 잡힌 요소 (position 이 static 이 아닌 요소)', anim: true,
    see: ['position', 'inset', 'z-index', 'idea-containing-block', 'translate'],
    kw: '위치 오프셋 좌표 위에서 왼쪽에서 top left right bottom 띄우기',
  },
  {
    id: 'inset', name: 'inset', ko: '네 쪽 거리 한 번에', cat: 'layout', lv: 2, kind: 'prop',
    easy: 'top, right, bottom, left 를 한 줄에 적어요. inset: 0 을 주면 기준 상자를 가득 채워요.',
    pro: '값을 적는 차례는 margin 과 같아서 하나면 네 쪽 모두, 넷이면 위부터 시계 방향이에요. 이름은 논리 속성 무리에 들어 있지만 글 방향과 상관없이 화면의 위, 오른쪽, 아래, 왼쪽을 정해요. 글 방향을 따르려면 inset-block 과 inset-inline 을 써요. position 이 static 이 아닐 때만 작동해요.',
    tips: ['inset: 0 은 덮개나 배경 층처럼 부모를 꽉 채우는 요소를 만들 때 자주 써요.', 'inset: 0 에 width 와 height 를 정하고 margin: auto 를 주면 기준 상자의 한가운데에 놓여요.'],
    demo: { html: FRAME, css: FRAME_CSS, base: 'position: absolute', vals: [['0', '네 쪽 모두 0. 기준 상자를 가득 채워요'], ['10px 40px', '위아래 10, 좌우 40'], ['auto 0 0 auto', '오른쪽 아래 구석에'], ['20px auto auto 20px', '위와 왼쪽에서 20픽셀씩'], ['auto', '모두 auto (초깃값)']] },
    syntax: "<'top'>{1,4}", init: 'auto', inh: false, applies: '위치가 잡힌 요소 (position 이 static 이 아닌 요소)', anim: true,
    parts: ['top', 'right', 'bottom', 'left'],
    since: 2021,
    see: ['top', 'position', 'margin', 'idea-logical', 'idea-shorthand', 'inset-logical', 'idea-overlay', 'make-drawer'],
    kw: '인셋 꽉 채우기 위치 한 번에 top right bottom left 덮개 오버레이',
  },
  {
    id: 'z-index', name: 'z-index', ko: '쌓이는 차례', cat: 'layout', lv: 2, kind: 'prop',
    easy: '겹친 요소 가운데 무엇이 위로 올라올지 정해요. 수가 클수록 위에 놓여요.',
    pro: 'position 이 static 이 아닌 요소와 플렉스 아이템, 그리드 아이템에만 작동해요. 같은 쌓임 맥락 안에서만 수를 견주고, 수가 같으면 HTML 에서 뒤에 있는 것이 위에 와요. auto 가 아닌 값을 주면 그 요소가 새 쌓임 맥락이 돼요. 그러면 자식은 아무리 큰 수를 줘도 부모 바깥의 요소와는 부모의 차례로 견줘요. 음수면 부모 쌓임 맥락의 배경보다는 위, 보통 흐름의 요소보다는 아래에 그려져요.',
    tips: ['z-index 가 안 먹으면 position 이 있는지, 부모가 쌓임 맥락을 만들어 가두고 있지 않은지 봐요.', 'opacity 나 transform 이 있는 부모도 쌓임 맥락을 만들어요.', '9999 같은 큰 수로 겨루기보다 층마다 쓸 수를 정해 두면 관리하기 쉬워요.'],
    demo: { on: 'stack', vals: [['1', '나를 맨 위로'], ['-1', '나를 맨 아래로'], ['auto', 'HTML 차례대로 (초깃값)']] },
    syntax: 'auto | <integer>', init: 'auto', inh: false, applies: '위치가 잡힌 요소, 플렉스 아이템, 그리드 아이템', anim: true,
    see: ['position', 'idea-stacking-context', 'isolation', 'opacity', 'transform', 'idea-z-index-scale'],
    kw: '겹치기 위에올리기 맨앞으로 제트 인덱스 쌓임 순서 앞으로 뒤로 겹침 맨 위로 레이어 층',
  },
  {
    id: 'float', name: 'float', ko: '띄워서 글이 감싸기', cat: 'layout', lv: 2, kind: 'prop',
    easy: '요소를 왼쪽이나 오른쪽 끝으로 띄우고, 뒤에 오는 글이 그 둘레를 감싸게 해요. 글 옆에 사진을 놓을 때 써요.',
    pro: '띄운 요소는 보통 흐름에서 빠져 부모의 왼쪽이나 오른쪽 끝에 붙고, 뒤의 글과 인라인 요소가 그 옆을 감싸 흘러요. 띄우면 display 가 블록 쪽 값으로 바뀌어서 width 와 height 를 줄 수 있어요. 부모는 띄운 요소의 높이를 세지 않아서, 안에 띄운 것만 있으면 부모 높이가 0 이 돼요. 플렉스 아이템, 그리드 아이템, absolute 요소에는 먹지 않아요.',
    tips: ['부모가 띄운 요소를 감싸지 못하면 부모에 display: flow-root 를 줘요.', '칸을 나란히 놓는 배치는 float 대신 플렉스나 그리드로 해요. float 는 글이 그림을 감싸게 할 때 써요.', 'inline-start 와 inline-end 를 쓰면 글 방향이 바뀌어도 알맞은 쪽에 붙어요.'],
    demo: { html: '<div class="wrap"><div class="box">사진</div>제주는 아침에 흐리다가 낮부터 맑아져요. 바람이 세게 부니 모자는 끈이 있는 것으로 챙기고, 저녁에는 겉옷도 챙겨요.</div>', css: '.wrap { width: 230px; text-align: left; }\n.box { width: 56px; height: 44px; margin: 4px; display: grid; place-items: center; background: #3451c6; color: #fff; font-weight: 600; }', vals: [['left', '왼쪽에 띄우고 글이 오른쪽을 감싸요'], ['right', '오른쪽에 띄우고 글이 왼쪽을 감싸요'], ['none', '띄우지 않음 (초깃값)']] },
    syntax: 'left | right | none | inline-start | inline-end', init: 'none', inh: false, anim: false,
    see: ['clear', 'display', 'idea-bfc', 'idea-flow', 'flex-direction', 'html:img', 'vs-float-flex'],
    kw: '플로트 띄우기 글 감싸기 그림 옆 글 이미지 텍스트 감싸기 왼쪽 붙이기',
  },
  {
    id: 'clear', name: 'clear', ko: '띄운 것 아래로 내리기', cat: 'layout', lv: 3, kind: 'prop',
    easy: '앞에 띄운(float) 요소의 옆에 붙지 않고 그 아래로 내려가게 해요.',
    pro: 'left 는 왼쪽에 띄운 것, right 는 오른쪽에 띄운 것, both 는 양쪽 모두의 아래로 내려가요. 같은 블록 서식 맥락 안에서 앞서 나온 float 만 피해요. 블록 요소에 쓰는 속성이라 인라인 요소에는 먹지 않아요. 예전에는 부모가 float 를 감싸게 하려고 끝에 clear 를 준 빈 요소(clearfix)를 넣었어요. 지금은 부모에 display: flow-root 를 줘요.',
    tips: ['float 를 감싸려고 빈 div 에 clear 를 넣는 대신 부모에 display: flow-root 를 줘요.', '플렉스나 그리드 안에서는 float 가 먹지 않아서 clear 도 필요 없어요.'],
    demo: { html: '<div class="wrap"><b class="fl">왼쪽</b><b class="fr">오른쪽</b><p>내일은 비가 와요.</p></div>', css: '.wrap { width: 230px; text-align: left; }\n.wrap b { width: 56px; display: grid; place-items: center; color: #fff; }\n.fl { float: left; height: 40px; background: #3451c6; }\n.fr { float: right; height: 80px; background: #4f7a5a; }\n.wrap p { margin: 0; padding: 4px 8px; background: #ffd65a; }', target: 'p', vals: [['both', '띄운 것 모두의 아래로'], ['left', '왼쪽에 띄운 것의 아래로만'], ['none', '띄운 것 옆에 붙기 (초깃값)']] },
    syntax: 'none | left | right | both | inline-start | inline-end', init: 'none', inh: false, applies: '블록 수준 요소', anim: false,
    see: ['float', 'idea-bfc', 'display', 'idea-flow'],
    kw: '클리어 플로트 해제 float 해제 clearfix 아래로 내리기',
  },
  {
    id: 'visibility', name: 'visibility', ko: '자리 두고 숨기기', cat: 'layout', lv: 2, kind: 'prop',
    easy: '요소를 보이지 않게 숨기되, 차지하던 자리는 그대로 남겨요. hidden 을 주면 숨고 visible 을 주면 다시 보여요.',
    pro: 'hidden 은 상자를 그대로 두고 그리지만 않아서 자리를 차지해요. display: none 은 상자를 아예 만들지 않아 자리까지 사라지는 것이 다른 점이에요. 숨긴 요소는 눌리지 않고, 키보드 초점을 받지 않고, 화면 낭독기도 읽지 않아요. 물려받는 속성이라 자식에 visible 을 주면 그 자식만 다시 보여요. collapse 는 표의 줄과 열에서 자리까지 없애고, 그 밖의 요소에서는 대개 hidden 과 같아요.',
    tips: ['자리까지 없애려면 display: none 을 써요.', '숨긴 부모 안에서도 자식에 visibility: visible 을 주면 그 자식은 보여요. display: none 은 이렇게 되살릴 수 없어요.', 'opacity 와 visibility 에 함께 transition 을 주면 서서히 사라진 뒤에 숨겨져요.'],
    demo: { html: '<div class="row"><div>서울</div><div class="box">부산</div><div>제주</div></div>', css: '.row { display: flex; gap: 6px; }\n.row div { padding: 6px 12px; background: #3451c6; color: #fff; border-radius: 6px; }', vals: [['hidden', '안 보이지만 자리는 그대로'], ['visible', '보이기 (초깃값)']] },
    syntax: 'visible | hidden | collapse', init: 'visible', inh: true, anim: false,
    see: ['display', 'opacity', 'content-visibility', 'transition', 'html:attr-hidden', 'idea-hide', 'visibility-hidden', 'visibility-collapse'],
    kw: '숨기기 감추기 안 보이게 자리 유지 보이기 hidden 비저빌리티',
  },
  {
    id: 'isolation', name: 'isolation', ko: '섞기 범위 가두기', cat: 'layout', lv: 3, kind: 'prop',
    easy: '이 요소 안에서 일어나는 색 섞기(mix-blend-mode)가 바깥 배경까지 번지지 않게 가둬요.',
    pro: 'isolate 를 주면 그 요소가 새 쌓임 맥락이 되어 안쪽이 따로 한 덩어리로 그려져요. 그래서 안의 mix-blend-mode 는 이 요소 안의 것끼리만 섞이고 바깥 배경과는 섞이지 않아요. opacity 나 transform 도 쌓임 맥락을 만들지만 겉모습까지 바꿔요. isolation 은 겉모습은 그대로 두고 쌓임 맥락만 만들고 싶을 때도 써요.',
    tips: ['섞기가 바깥 배경까지 물들이면 섞는 요소의 부모에 isolation: isolate 를 줘요.', '안의 z-index 가 바깥 요소와 겨루지 않게 가둘 때도 써요. 부품을 만들 때 쓸모 있어요.'],
    demo: { html: '<div class="bg"><div class="box"><span>맑음</span><span>비</span></div></div>', css: '.bg { padding: 14px 18px; background: linear-gradient(90deg, #ffd65a, #3451c6); }\n.box span { display: inline-grid; place-items: center; width: 64px; height: 64px; border-radius: 50%; background: #b3400a; color: #fff; font-weight: 700; mix-blend-mode: multiply; }\n.box span + span { margin-left: -22px; background: #4f7a5a; }', vals: [['isolate', '섞기를 이 상자 안에 가두기'], ['auto', '바깥 배경과도 섞이기 (초깃값)']] },
    syntax: 'auto | isolate', init: 'auto', inh: false, anim: false,
    see: ['mix-blend-mode', 'z-index', 'idea-stacking-context', 'background-blend-mode', 'opacity'],
    kw: '아이솔레이션 격리 쌓임 맥락 만들기 섞기 가두기 블렌드 stacking context',
  },
  {
    id: 'columns', name: 'columns', ko: '여러 단으로 나누기', cat: 'layout', lv: 3, kind: 'prop',
    easy: '글을 신문처럼 여러 단으로 나눠요. 단의 수나 단 하나의 너비를 적어요.',
    pro: 'column-width 와 column-count 를 묶은 단축 속성이에요. column-count 는 단의 수이고, column-width 는 단의 바라는 너비예요. 단은 이 너비보다 넓어질 수 있지만, 상자가 더 좁을 때가 아니면 좁아지지 않아요. 둘 다 적으면 단의 수는 최대치가 되어 너비가 모자라면 단이 줄어요. 글은 첫 단을 채운 뒤 다음 단으로 넘어가고, 높이를 정하지 않으면 단의 길이가 고르게 맞춰져요. 단 사이는 column-gap 으로 띄워요.',
    tips: ['화면 너비에 따라 단 수가 바뀌게 하려면 column-count 보다 column-width 를 써요.', '문단이나 카드가 두 단에 걸쳐 잘리면 그 요소에 break-inside: avoid 를 줘요.', '단이 화면보다 길면 위아래로 오가며 읽어야 해요. 짧은 목록이나 글에 알맞아요.'],
    demo: { html: MULTI, css: MULTI_CSS, vals: [['2', '두 단으로'], ['3', '세 단으로'], ['50px', '50픽셀 넘는 단이 들어가는 만큼'], ['auto', '나누지 않음 (초깃값)']] },
    syntax: "<'column-width'> || <'column-count'>", init: 'auto auto', inh: false, applies: '블록 컨테이너 (표 바깥 상자는 빼고)', anim: true,
    parts: ['column-width', 'column-count'],
    see: ['column-rule', 'column-span', 'break-inside', 'gap', 'grid-template-columns'],
    kw: '다단 단 나누기 신문 칼럼 컬럼 multi-column 두 단 세 단',
  },
  {
    id: 'column-rule', name: 'column-rule', ko: '단 사이 줄', cat: 'layout', lv: 3, kind: 'prop',
    easy: '여러 단으로 나눈 글의 단과 단 사이에 세로줄을 그어요. 굵기, 모양, 색을 border 처럼 적어요.',
    pro: 'column-rule-width, column-rule-style, column-rule-color 를 묶은 단축 속성이에요. 줄은 자리를 차지하지 않고 column-gap 의 한가운데에 그려져서, 틈보다 굵으면 단의 글과 겹쳐요. 내용이 있는 두 단 사이에만 그려지고, 모양이 none 이면 굵기를 적어도 줄이 없어요.',
    tips: ['columns 나 column-count 로 단을 나눠야 줄이 생겨요.', '줄이 글에 붙어 보이면 column-gap 을 넓혀요.'],
    demo: { html: MULTI, css: MULTI_CSS, base: 'columns: 2', vals: [['2px solid #3451c6', '파란 실선'], ['1px dashed #b3400a', '주황 점선'], ['4px double #4f7a5a', '초록 두 줄'], ['none', '줄 없음 (초깃값)']] },
    syntax: "<'column-rule-width'> || <'column-rule-style'> || <'column-rule-color'>", init: 'medium none currentcolor', inh: false, applies: '다단 상자', anim: true,
    parts: ['column-rule-width', 'column-rule-style', 'column-rule-color'],
    see: ['columns', 'column-span', 'border', 'gap', 'break-inside'],
    kw: '단 구분선 세로줄 칼럼 선 컬럼 룰 다단 줄',
  },
  {
    id: 'column-span', name: 'column-span', ko: '모든 단 걸치기', cat: 'layout', lv: 3, kind: 'prop',
    easy: '여러 단으로 나눈 글 안의 제목 같은 요소를 모든 단에 걸쳐 가로로 길게 놓아요.',
    pro: 'all 을 준 요소 앞의 내용과 뒤의 내용은 따로따로 단으로 나뉘고, 그 요소는 그 사이에 가로로 길게 놓여요. 다단 상자 안의 블록 요소에 작동하고, float 나 absolute 요소에는 먹지 않아요. 다단 상자와 그 요소 사이에 새 블록 서식 맥락을 만드는 상자가 끼어 있어도 작동하지 않아요.',
    tips: ['다단 글의 큰 제목에 주면 제목은 가로로 길게, 본문은 그 아래에서 단으로 나뉘어요.', '지금은 all 과 none 만 쓸 수 있어서 두 단만 걸치게 할 수는 없어요.'],
    demo: { html: '<div class="multi"><h4 class="box">나의 여행 기록</h4><p>첫째 날은 서울에서 시작해요. 아침에는 흐리지만 낮부터 맑아져요.</p><p>둘째 날은 부산으로 가요. 바닷바람이 세니 모자를 챙겨요.</p></div>', css: COLS_CSS + '\n.box { margin: 0 0 6px; padding: 2px 6px; background: #dbe1ff; font-size: 14px; }', vals: [['all', '모든 단에 걸쳐 가로로'], ['none', '한 단 안에 (초깃값)']] },
    syntax: 'none | all', init: 'none', inh: false, applies: '다단 상자 안의 블록 요소', anim: false,
    see: ['columns', 'column-rule', 'break-inside', 'idea-bfc'],
    kw: '단 걸치기 다단 제목 컬럼 스팬 가로지르기 모든 단',
  },
  {
    id: 'break-inside', name: 'break-inside', ko: '안에서 끊지 않기', cat: 'layout', lv: 3, kind: 'prop',
    easy: '여러 단이나 인쇄한 쪽 사이에서 이 요소가 둘로 잘리지 않게 해요.',
    pro: 'avoid 는 할 수 있으면 요소를 통째로 다음 단이나 쪽으로 넘겨요. avoid-column 은 단 사이에서만, avoid-page 는 인쇄 쪽 사이에서만 피해요. 피해 달라는 부탁이라서 요소가 한 단이나 한 쪽보다 크면 결국 잘려요. 앞이나 뒤에서 끊는 것은 break-before 와 break-after 가 맡아요.',
    tips: ['다단 목록의 카드가 두 단에 걸쳐 잘리면 카드에 break-inside: avoid 를 줘요.', '인쇄할 때 표나 그림이 쪽 사이에서 잘리지 않게 할 때도 써요.', '옛 코드의 page-break-inside 는 이 속성의 옛 이름이에요.'],
    demo: { html: '<div class="multi"><p>첫째 날은 서울이에요. 아침에는 흐려요.</p><p class="box">둘째 날은 부산이에요. 바닷바람이 세니 모자를 꼭 챙기고, 저녁에는 비가 올 수 있어 우산도 챙겨요.</p><p>셋째 날은 제주예요.</p></div>', css: COLS_CSS + '\n.box { padding: 4px 6px; background: #dbe1ff; }', vals: [['avoid', '이 문단은 통째로 한 단에'], ['auto', '필요하면 단 사이에서 끊기 (초깃값)']] },
    syntax: 'auto | avoid | avoid-page | avoid-column | avoid-region', init: 'auto', inh: false, applies: '인라인 요소와 absolute 요소, 표의 열을 뺀 요소', anim: false,
    see: ['columns', 'column-span', 'break-before', 'mq-print', 'at-page'],
    kw: '단 나눔 방지 잘림 방지 쪽 나눔 페이지 나눔 인쇄 카드 잘림 page-break-inside',
  },
] satisfies CssEntry[]

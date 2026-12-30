// 글자 둘째 묶음: 글꼴 변형과 흉내, 꾸밈 선의 세부 속성, 세로쓰기와 한중일 줄바꿈, 양방향 글, 카운터 값
import type { CssEntry } from '../../types'

// 대소문자와 위첨자가 보이게 영어로만 쓴 두 줄 (한글은 대소문자가 없어요)
const CAPS = '<p class="box">Jeju Travel Log<br>Seoul to Busan</p>'
const CAPS_CSS = '.box {\n  margin: 0;\n  font-size: 22px;\n}'
// 기울인 꼴이 있는 영어와 없는 한글을 같이 기울이고, 굵은 꼴이 있는 한글을 굵게
const SYNTH = '<p class="box"><i>제주 여행 Jeju trip</i><br><b>오늘의 날씨</b> 맑음</p>'
// 소문자 높이가 크게 다른 두 글꼴로 같은 글을 같은 크기로 쓴 두 줄
const ADJUST = '<p class="box">Jeju travel 18°</p>\n<p class="box sans">Jeju travel 18°</p>'
const ADJUST_CSS = ".box {\n  margin: 0;\n  font-family: 'Times New Roman', serif;\n  font-size: 26px;\n}\n.sans { font-family: Verdana, sans-serif; }"
// 큰 글자와 작은 글자를 한 줄씩. 광학 크기 축이 있는 글꼴이면 두 줄의 생김새가 달라져요
const OPSZ = '<p class="box big">Jeju Travel</p>\n<p class="box">Jeju Travel</p>'
const OPSZ_CSS = '.box {\n  margin: 0;\n  font-size: 12px;\n}\n.big { font-size: 44px; }'
// 넓이 9.5em 에 일본어 두 줄과 한국어 한 줄. 일본어는 열째 글자가 작은 가나(ェ)와 々 라서 값마다 끊는 자리가 달라요.
// 사이트 바탕의 word-break: keep-all 이 무대로 물려 내려오니 normal 로 되돌리고, 한글 줄만 keep-all 로 둬요
const LB = '<p class="box" lang="ja">あすはプサンからフェリー</p>\n<p class="box" lang="ja">あしたのソウルは時々雨</p>\n<p class="box ko">오늘 제주는 오락가락하는 비</p>'
const LB_CSS = '.box {\n  margin: 0 0 6px;\n  width: 9.5em;\n  font-size: 15px;\n  line-height: 1.4;\n  background: #eef0ff;\n  text-align: left;\n  word-break: normal;\n}\n.box:lang(ja) { font-family: sans-serif; }\n.ko { word-break: keep-all; }'
// 아랍어로 쓴 도시 이름(두바이) 뒤에 숫자가 오는 문장. 떼어 두지 않으면 숫자가 도시 이름 앞으로 가요
const BIDI = '<p class="line">다음 여행지 <span class="box">دبي</span> 3박 4일</p>'
const BIDI_CSS = '.line {\n  margin: 0;\n  font-size: 20px;\n}\n.box { background: #ffd65a; }'
// 도시 목록에 CSS 카운터로 번호를 매겨요. 값은 둘째 줄(부산)에 들어가요
const TRIP = '<ul class="trip">\n  <li>서울</li>\n  <li class="box">부산</li>\n  <li>제주</li>\n  <li>강릉</li>\n</ul>'
const TRIP_CSS = ".trip {\n  margin: 0;\n  padding-left: 12px;\n  list-style: none;\n  text-align: left;\n  counter-reset: city;\n}\n.trip li { counter-increment: city; }\n.trip li::before {\n  content: counter(city) '. ';\n  color: #b3400a;\n  font-weight: 700;\n}"

export default [
  // ─── 글자 ───
  {
    id: 'font-variant', name: 'font-variant', ko: '글자 변형 한 번에 정하기', cat: 'font', lv: 3, kind: 'prop',
    easy: '영어 소문자를 작은 대문자로 바꾸는 small-caps 처럼, 글꼴에 든 여러 변형 꼴을 한 줄에 골라요.',
    pro: 'font-variant-caps, font-variant-numeric, font-variant-ligatures, font-variant-position 처럼 이름이 font-variant- 로 시작하는 세부 속성 일곱을 묶은 단축 속성이에요. 서로 다른 세부 속성의 값은 띄어서 함께 적고, 적지 않은 것은 normal 로 돌아가요. normal 과 none 은 혼자서만 쓰고, none 은 fi 같은 합자만 끄고 나머지는 normal 로 둬요. 글꼴에 작은 대문자 꼴이 없으면 브라우저가 대문자를 줄여 흉내 내요. font 단축 속성에는 normal 과 small-caps 만 적을 수 있어요.',
    tips: ['한글에는 대소문자가 없어서 small-caps 를 줘도 한글은 그대로예요.', '숫자 모양 하나만 바꾸려면 font-variant-numeric 을 써요. 단축 속성은 적지 않은 변형까지 normal 로 되돌려요.', '뒤에 font 단축 속성을 쓰면 여기서 고른 변형이 모두 초깃값으로 돌아가요.'],
    demo: { html: CAPS, css: CAPS_CSS, vals: [['small-caps', '소문자를 작은 대문자로'], ['all-small-caps', '대문자까지 모두 작은 대문자로'], ['super', '위첨자 꼴로 (font-variant-position 의 값)'], ['normal', '글꼴 그대로 (초깃값)']] },
    init: 'normal', inh: true, anim: false,
    parts: ['font-variant-ligatures', 'font-variant-caps', 'font-variant-alternates', 'font-variant-numeric', 'font-variant-east-asian', 'font-variant-position', 'font-variant-emoji'],
    see: ['font-variant-numeric', 'font-variant-ligatures', 'font-variant-caps', 'font-variant-east-asian', 'font-variant-position', 'font-variant-alternates', 'font-feature-settings', 'at-font-feature-values'],
    kw: '스몰 캡스 작은 대문자 small-caps 폰트 배리언트 합자 리가처 위첨자 오픈타입',
  },
  {
    id: 'font-kerning', name: 'font-kerning', ko: '글자 짝 사이 맞추기', cat: 'font', lv: 3, kind: 'prop',
    easy: 'A 와 V, T 와 o 처럼 나란히 두면 사이가 떠 보이는 글자 짝을 글꼴에 적힌 대로 좁힐지 정해요. 이렇게 짝마다 사이를 맞추는 것을 커닝이라고 해요.',
    pro: 'normal 은 글꼴에 든 커닝 정보를 쓰고, none 은 쓰지 않아요. auto 는 브라우저가 정하는데, 작은 글자에서는 커닝을 끄는 브라우저도 있어요. 커닝 정보가 없는 글꼴에서는 달라지지 않아요. 모든 글자 사이를 같은 만큼 바꾸는 letter-spacing 과 달리, 짝마다 글꼴이 정해 둔 만큼만 당기거나 벌려요. font-feature-settings 에 "kern" 을 함께 적으면 크롬과 파이어폭스에서는 그쪽이 이겨요. 사파리는 "kern" 을 따르지 않고 font-kerning 값만 봐요.',
    tips: ['큰 제목이나 로고 글자에서 짝 사이가 떠 보이면 normal 로 켜요.', '글자 사이를 고르게 벌리거나 좁히려면 letter-spacing 을 써요. 이 속성은 짝마다 정해진 간격만 켜고 꺼요.', '뒤에 font 단축 속성을 쓰면 이 값이 auto 로 돌아가요.'],
    demo: { html: '<p class="box">WAVY Today</p>', css: '.box {\n  margin: 0;\n  font-size: 40px;\n}', vals: [['none', '커닝을 끄기. 짝 사이가 떠요'], ['normal', '글꼴의 커닝 켜기'], ['auto', '브라우저가 정해요 (초깃값)']] },
    syntax: 'auto | normal | none', init: 'auto', inh: true, anim: false,
    see: ['letter-spacing', 'font-feature-settings', 'font-variant', 'font', 'font-family', 'text-rendering'],
    kw: '커닝 kerning 자간 조정 글자 짝 간격 kern 폰트 커닝 글자 사이',
  },
  {
    id: 'font-size-adjust', name: 'font-size-adjust', ko: '글꼴이 달라도 크기 맞추기', cat: 'font', lv: 3, kind: 'prop',
    easy: '글꼴마다 같은 크기라도 더 커 보이거나 작아 보여요. 소문자 높이 같은 기준을 맞춰서, 글꼴이 바뀌어도 비슷한 크기로 보이게 해요.',
    pro: '숫자는 글자 크기에 대한 소문자 높이(x-height)의 비율이에요. 브라우저는 쓰이는 글꼴마다 실제 비율을 재고, 소문자 높이가 font-size 에 이 숫자를 곱한 만큼 되게 글자 크기를 고쳐요. 숫자 앞에 cap-height(대문자 높이), ch-width(숫자 0 의 너비), ic-width 와 ic-height(한자 한 칸의 너비와 높이)를 적어 기준을 바꿀 수 있어요. from-font 는 처음 쓰이는 글꼴의 비율을 재어 그 숫자를 써요. font-size 의 계산값은 그대로라서 em 단위는 달라지지 않아요.',
    tips: ['웹 글꼴을 불러오는 동안 쓰는 대신 글꼴과 크기 차이가 줄어서, 글꼴이 바뀔 때 화면이 덜 흔들려요.', '한 줄에 여러 글꼴을 섞어 크기가 들쭉날쭉할 때도 이 속성으로 맞춰요.', '알맞은 숫자를 모르겠으면 from-font 를 줘요. 크롬과 파이어폭스는 잰 숫자를 자식에게 그대로 내려 줘요. 사파리는 자식의 글꼴로 다시 재서, 글꼴이 다른 자식은 크기가 그대로예요.'],
    demo: { html: ADJUST, css: ADJUST_CSS, vals: [['0.55', '소문자 높이를 글자 크기의 0.55배로'], ['0.4', '0.4배로. 두 글꼴이 함께 작아져요'], ['cap-height 0.8', '대문자 높이를 0.8배로'], ['none', '글꼴마다 생긴 대로 (초깃값)']] },
    syntax: 'none | [ ex-height | cap-height | ch-width | ic-width | ic-height ]? [ from-font | <number [0,∞]> ]', init: 'none', inh: true, anim: true,
    since: 2024,
    see: ['font-size', 'font-family', 'at-font-face', 'unit-ex', 'unit-ch', 'font', 'font-metric-override'],
    kw: '폰트 크기 보정 x-height 엑스하이트 소문자 높이 대체 글꼴 폴백 폰트 크기 맞춤 레이아웃 흔들림',
  },
  {
    id: 'font-synthesis', name: 'font-synthesis', ko: '없는 꼴 흉내 내기', cat: 'font', lv: 3, kind: 'prop', since: 2022,
    easy: '글꼴에 굵은 꼴이나 기울인 꼴이 없을 때, 브라우저가 획을 덧칠하거나 글자를 눕혀서 흉내 내도 되는지 정해요.',
    pro: 'weight(굵기), style(기울기), small-caps(작은 대문자), position(위첨자와 아래첨자) 가운데 적은 것만 흉내를 허락해요. 적지 않은 것은 막히고, none 은 모두 막아요. font-synthesis-weight 같은 세부 속성을 묶은 단축 속성이고, 크롬과 사파리는 아직 position 을 알아듣지 못해요. 글꼴에 진짜 굵은 꼴이나 기울인 꼴이 있으면 그 꼴을 써서 이 속성과 상관없어요. 한글 글꼴은 기울인 꼴이 없는 것이 많아서, 억지로 눕힌 한글이 어색할 때 꺼요.',
    tips: ['none 을 주면 굵은 꼴이 없는 글꼴에서 strong 이 보통 굵기로 보여요. 색 같은 다른 표시로 강조를 남겨요.', '한글이 억지로 눕는 것만 막으려면 font-synthesis: weight 처럼 style 을 빼고 적어요.', '굵은 웹 글꼴을 불러오지 않았는데 굵게 보인다면 브라우저가 흉내 낸 거예요.'],
    demo: { html: SYNTH, css: CAPS_CSS, vals: [['none', '흉내 내지 않기. 한글 기울임이 똑바로 서요'], ['weight', '굵기만 흉내 내기'], ['style', '기울기만 흉내 내기'], ['weight style', '굵기와 기울기 흉내 내기']] },
    syntax: 'none | [ weight || style || small-caps || position ]', init: 'weight style small-caps position', inh: true, anim: false,
    parts: ['font-synthesis-weight', 'font-synthesis-style', 'font-synthesis-small-caps', 'font-synthesis-position'],
    see: ['font-weight', 'font-style', 'font-variant', 'at-font-face', 'html:strong', 'html:em'],
    kw: '가짜 굵게 가짜 기울임 합성 볼드 이탤릭 흉내 faux bold 한글 이탤릭 폰트 합성',
  },
  {
    id: 'font-stretch', name: 'font-stretch', ko: '좁은 꼴 넓은 꼴 고르기', cat: 'font', lv: 3, kind: 'prop',
    easy: '글꼴에 든 좁은 꼴이나 넓은 꼴을 골라요. 글자를 억지로 늘이지 않아서, 그런 꼴이 없는 글꼴에서는 그대로예요.',
    pro: '키워드는 ultra-condensed 부터 ultra-expanded 까지 아홉 개이고, 퍼센트로도 적어요. 가장 좁은 것이 50%, 가운데인 normal 이 100%, 가장 넓은 것이 200% 예요. 딱 맞는 너비가 없으면 100% 까지는 더 좁은 꼴부터, 그보다 넓은 값은 더 넓은 꼴부터 찾아요. 너비 축(wdth)이 있는 가변 글꼴에서는 그 값을 축에 바로 넣어요. 새 명세는 이름을 font-width 로 바꿨지만, 크롬은 아직 font-stretch 만 알아들어요.',
    tips: ['글꼴에 그 꼴이 있어야 달라져요. 이 무대는 기기의 기본 글꼴을 써서, 기기에 따라 그대로일 수 있어요.', '글자를 억지로 늘이거나 줄이려면 transform: scaleX() 를 써요.', 'font 단축 속성에는 condensed 같은 키워드만 적고, 퍼센트는 적을 수 없어요.'],
    demo: { html: '<p class="box">Jeju Travel 2026<br>제주 여행 기록</p>', css: '.box {\n  margin: 0;\n  font-size: 24px;\n}', vals: [['condensed', '좁은 꼴 (75%)'], ['ultra-condensed', '가장 좁은 꼴 (50%)'], ['expanded', '넓은 꼴 (125%)'], ['normal', '보통 너비 (초깃값, 100%)']] },
    syntax: 'normal | <percentage [0,∞]> | ultra-condensed | extra-condensed | condensed | semi-condensed | semi-expanded | expanded | extra-expanded | ultra-expanded',
    init: 'normal', inh: true, anim: true,
    see: ['font-weight', 'font-variation-settings', 'font', 'at-font-face', 'transform'],
    kw: '글자 폭 장평 좁은 글꼴 넓은 글꼴 condensed expanded 폰트 너비 font-width 가변 폰트 wdth',
  },
  {
    id: 'font-optical-sizing', name: 'font-optical-sizing', ko: '크기에 맞춘 글자 모양', cat: 'font', lv: 3, since: 2020, kind: 'prop',
    easy: '글자 크기에 맞춰 글자 모양을 다듬을지 정해요. 작은 글자는 획을 굵고 넓게, 큰 글자는 가늘고 섬세하게 그려 읽기 좋게 해요.',
    pro: '광학 크기(opsz) 축이 있는 가변 글꼴에서만 뜻이 있어요. auto 는 그 축의 값을 지금 글자 크기에 맞추고, none 은 맞추지 않아요. 축이 없는 글꼴에서는 아무 일도 없어요. 축 값을 직접 정하려면 font-variation-settings 에 "opsz" 를 적는데, 그러면 그쪽이 이겨요.',
    tips: ['auto 가 초깃값이라 보통은 따로 적지 않아도 돼요.', '이 무대는 기기의 기본 글꼴을 써서, 기기에 따라 두 값이 똑같이 보일 수 있어요.', '제목과 본문의 글자 모양을 크기와 상관없이 같게 두고 싶으면 none 을 줘요.'],
    demo: { html: OPSZ, css: OPSZ_CSS, vals: [['none', '크기와 상관없이 같은 모양'], ['auto', '글자 크기에 맞춘 모양 (초깃값)']] },
    syntax: 'auto | none', init: 'auto', inh: true, anim: false,
    see: ['font-variation-settings', 'font-size', 'font-weight', 'font-stretch', 'at-font-face'],
    kw: '광학 크기 옵티컬 사이징 opsz 가변 폰트 작은 글자 큰 글자 모양',
  },

  // ─── 글 줄 · 정렬 ───
  {
    id: 'text-decoration-line', name: 'text-decoration-line', ko: '꾸밈 선 종류', cat: 'text', lv: 2, kind: 'prop',
    easy: '글자에 그을 선의 종류를 골라요. underline 은 밑줄, overline 은 윗줄, line-through 는 가운데 줄이에요.',
    pro: 'underline, overline, line-through 는 띄어서 여럿을 함께 적을 수 있고, none 은 선을 긋지 않아요. 색과 모양, 굵기는 건드리지 않고 선의 종류만 정하는 세부 속성이에요. spelling-error 와 grammar-error 는 브라우저가 맞춤법 검사에 쓰는 선 모양을 빌려 그려요. blink 는 이제는 쓰지 않는 값이라 알아듣기만 하고 깜빡이지는 않아요. 물려받지 않지만 그은 선은 안쪽 자식의 글자 위로 이어져요.',
    tips: ['text-decoration 단축 속성은 적지 않은 색과 모양까지 초깃값으로 돌려요. 선의 종류만 바꿀 때는 이 속성을 써요.', ':hover 에서 이 속성으로 밑줄만 켜면, 미리 정해 둔 선의 색과 굵기가 그대로 남아요.'],
    demo: { on: 'text', base: 'text-decoration-color: #b3400a', vals: [['underline overline', '밑줄과 윗줄을 함께'], ['line-through', '가운데 줄'], ['underline', '밑줄'], ['overline', '윗줄'], ['none', '선 없음 (초깃값)']] },
    syntax: 'none | [ underline || overline || line-through || blink ] | spelling-error | grammar-error', init: 'none', inh: false, anim: false,
    see: ['text-decoration', 'text-decoration-style', 'text-decoration-color', 'text-decoration-thickness', 'link', 'html:a', 'decoration-overline'],
    kw: '밑줄 윗줄 취소선 가운데줄 선 종류 언더라인 오버라인 라인 스루 밑줄 긋기',
  },
  {
    id: 'text-decoration-style', name: 'text-decoration-style', ko: '꾸밈 선 모양', cat: 'text', lv: 3, kind: 'prop',
    easy: '밑줄 같은 꾸밈 선을 실선, 두 줄, 점선, 끊긴 선, 물결 가운데 어떤 모양으로 그을지 정해요.',
    pro: '값은 solid, double, dotted, dashed, wavy 다섯 가지예요. 한 요소에 그은 밑줄, 윗줄, 가운데 줄은 모두 같은 모양이 돼요. 선의 종류는 text-decoration-line 이, 굵기는 text-decoration-thickness 가 정해요. 물려받는 속성은 아니지만, 부모가 그은 선은 자식의 글자 위로도 같은 모양으로 이어져요.',
    tips: ['모양만 정해서는 선이 생기지 않아요. text-decoration-line 이나 text-decoration 으로 선을 먼저 그어요.', '점선과 물결은 선이 가늘면 잘 안 보여요. text-decoration-thickness 로 조금 굵게 해요.', 'wavy 는 맞춤법 검사의 물결 밑줄과 닮아서 틀린 곳 표시로 보이기 쉬워요. 강조에는 아껴 써요.'],
    demo: { on: 'text', base: 'text-decoration-line: underline', vals: [['wavy', '물결'], ['double', '두 줄'], ['dotted', '점선'], ['dashed', '끊긴 선'], ['solid', '실선 (초깃값)']] },
    syntax: 'solid | double | dotted | dashed | wavy', init: 'solid', inh: false, anim: false,
    see: ['text-decoration', 'text-decoration-line', 'text-decoration-color', 'text-decoration-thickness', 'border-style'],
    kw: '물결 밑줄 점선 밑줄 두 줄 밑줄 이중 밑줄 밑줄 모양 wavy dotted dashed double',
  },
  {
    id: 'text-decoration-color', name: 'text-decoration-color', ko: '꾸밈 선 색', cat: 'text', lv: 2, kind: 'prop',
    easy: '밑줄 같은 꾸밈 선의 색을 정해요. 정하지 않으면 글자색을 따라가요.',
    pro: '초깃값 currentcolor 는 그 요소의 글자색이에요. 한 요소의 밑줄, 윗줄, 가운데 줄은 모두 같은 색이에요. 부모가 그은 선은 부모의 색으로 그려져서, 자식의 글자색이 달라도 선의 색은 그대로예요. 색이라서 transition 으로 부드럽게 바꿀 수 있어요.',
    tips: ['링크 밑줄을 글자보다 연하게 두고 마우스를 올리면 진하게 바꾸면 덜 거슬려요.', '선이 없으면 색만 정해도 보이지 않아요. text-decoration-line 이 none 이 아닌지 봐요.', '반투명한 색을 주면 글자는 또렷하게 두고 밑줄만 흐리게 할 수 있어요.'],
    demo: { on: 'text', base: 'text-decoration-line: underline; text-decoration-thickness: 3px', vals: [['#b3400a', '주황 밑줄'], ['#3451c6', '파란 밑줄'], ['rgb(52 81 198 / 35%)', '반투명한 파랑'], ['currentcolor', '글자색과 같게 (초깃값)']] },
    syntax: '<color>', init: 'currentcolor', inh: false, anim: true,
    see: ['text-decoration', 'text-decoration-line', 'color', 'val-currentcolor', 'transition', 'link'],
    kw: '밑줄 색 밑줄 색깔 밑줄 색상 링크 밑줄 색 취소선 색 언더라인 컬러',
  },
  {
    id: 'text-align-last', name: 'text-align-last', ko: '마지막 줄 정렬', cat: 'text', lv: 3, kind: 'prop',
    easy: '문단의 마지막 줄만 따로 정렬해요. 양쪽 맞춤한 문단의 끝줄을 가운데에 두거나, 끝줄까지 양쪽 끝에 맞출 때 써요.',
    pro: '마지막 줄은 문단의 끝줄과 br 같은 강제 줄바꿈 바로 앞의 줄이에요. auto 는 text-align 을 따르되, text-align 이 justify 면 마지막 줄을 start 쪽에 붙여요. justify 를 주면 그 줄들도 양쪽 끝까지 늘려요. 한 줄뿐인 글은 첫 줄이 곧 마지막 줄이라서 이 속성대로 놓여요. 물려받는 속성이에요.',
    tips: ['짧은 한 줄에 justify 를 주면 낱말이 양 끝으로 흩어져요. 단추나 제목에는 쓰지 않아요.', '마지막 줄이 한두 낱말뿐이면 justify 로 늘였을 때 틈이 아주 넓어져요.', 'text-align 이 justify 가 아니어도 작동해요. 왼쪽 맞춤 문단의 끝줄만 오른쪽에 둘 수도 있어요.'],
    demo: { on: 'text', html: '<p class="box">제주는 아침에 흐리다가 낮부터 맑아져요. 바람이 세니 모자를 챙겨요.</p>', css: '.box { word-break: keep-all; }', base: 'text-align: justify', vals: [['center', '마지막 줄을 가운데에'], ['justify', '마지막 줄도 양쪽 끝까지'], ['end', '마지막 줄을 끝 쪽에'], ['auto', 'text-align 을 따르고, justify 면 시작 쪽에 (초깃값)']] },
    syntax: 'auto | start | end | left | right | center | justify | match-parent', init: 'auto', inh: true, applies: '블록 컨테이너', anim: false,
    since: 2022,
    see: ['text-align', 'text-indent', 'text-wrap', 'hyphens', 'html:br', 'html:p'],
    kw: '마지막 줄 정렬 끝줄 정렬 양쪽 정렬 마지막 줄 justify 마지막 줄 가운데 텍스트 얼라인 라스트',
  },
  {
    id: 'text-emphasis', name: 'text-emphasis', ko: '드러냄표 찍기', cat: 'text', lv: 3, kind: 'prop',
    easy: '강조할 글자마다 위에 작은 점이나 동그라미를 찍어요. 한국어 문장 부호의 드러냄표처럼 중요한 낱말을 드러낼 때 써요.',
    pro: 'text-emphasis-style(모양)과 text-emphasis-color(색)를 묶은 단축 속성이에요. 모양은 dot, circle, double-circle, triangle, sesame 가운데 하나에 filled(채운 꼴)나 open(빈 꼴)을 붙이고, 따옴표 안에 글자 하나를 적어도 돼요. 표는 띄어쓰기와 문장 부호를 빼고 글자마다 하나씩 찍혀요. 자리는 text-emphasis-position 이 정하고, 초깃값은 가로쓰기에서 글자 위, 세로쓰기에서 오른쪽이에요. 이 자리는 단축 속성에 들어 있지 않아요.',
    tips: ['강조의 뜻이 있으면 em 이나 strong 태그로 감싸고, 이 속성에는 모양만 맡겨요.', '표를 글자 아래에 찍으려면 text-emphasis-position: under 를 따로 적어요.', '표가 들어갈 자리만큼 줄 사이가 벌어질 수 있어요. line-height 를 넉넉히 두면 줄 간격이 고르게 남아요.'],
    demo: { html: '<p class="line">내일 제주는<br><span class="box">오후부터 비</span>가 와요.</p>', css: '.line {\n  margin: 0;\n  font-size: 22px;\n  line-height: 2;\n}', vals: [['filled dot', '채운 점. 한국어 드러냄표와 닮았어요'], ['open circle', '속이 빈 동그라미'], ['filled sesame', '깨 모양. 일본어에서 흔해요'], ["'★' #b3400a", '적은 글자를 주황색으로'], ['none', '표 없음 (초깃값)']] },
    syntax: "<'text-emphasis-style'> || <'text-emphasis-color'>", init: 'none currentcolor', inh: true, anim: true,
    parts: ['text-emphasis-style', 'text-emphasis-color'],
    since: 2022,
    see: ['text-decoration', 'writing-mode', 'html:em', 'html:strong', 'html:ruby', 'html:attr-lang', 'text-emphasis-parts'],
    kw: '드러냄표 강조점 방점 글자 위 점 강조 표시 점 찍기 동그라미 표 emphasis mark 傍点',
  },
  {
    id: 'text-underline-position', name: 'text-underline-position', ko: '밑줄 긋는 자리', cat: 'text', lv: 3, since: 2020, kind: 'prop',
    easy: '밑줄을 글자의 기준선 가까이에 그을지, 글자의 맨 아래보다 더 아래에 그을지 정해요. 한글 밑줄이 글자에 붙어 보일 때 under 를 줘요.',
    pro: 'auto 는 브라우저가 정하는데, 영어 글자가 앉는 기준선(baseline)이나 그 조금 아래에 그어요. under 는 g, p 처럼 아래로 내려온 글자와 아래첨자보다 더 아래에 그어서 선이 글자를 지나지 않아요. from-font 는 글꼴 파일에 적힌 자리를 쓰고, 그 정보가 없으면 auto 처럼 그어요. left 와 right 는 세로쓰기에서 밑줄을 줄의 왼쪽이나 오른쪽에 두는 값이고, under 와 함께 적을 수 있어요.',
    tips: ['auto 에서는 밑줄이 g 나 y 의 꼬리를 피해 끊겨 그려지기도 해요. 끊기지 않은 선을 원하면 under 를 줘요.', '거리를 픽셀로 더 띄우려면 text-underline-offset 을 같이 써요.', '화학식처럼 아래첨자가 많은 글에 under 를 주면 밑줄이 첨자를 가르지 않아요.'],
    demo: { on: 'text', html: '<p class="box">강릉 여행 기록<br>Gangneung trip, H<sub>2</sub>O</p>', css: '.box {\n  font-size: 22px;\n  line-height: 1.8;\n}', base: 'text-decoration: underline', vals: [['under', '글자의 맨 아래보다 아래에'], ['from-font', '글꼴에 적힌 자리에'], ['auto', '브라우저가 정한 자리 (초깃값)']] },
    syntax: 'auto | [ from-font | under ] || [ left | right ]', init: 'auto', inh: true, anim: false,
    see: ['text-underline-offset', 'text-decoration', 'text-decoration-thickness', 'writing-mode', 'html:sub', 'html:a'],
    kw: '밑줄 위치 밑줄 아래로 밑줄 내리기 한글 밑줄 밑줄 겹침 언더라인 포지션 under',
  },
  {
    id: 'line-break', name: 'line-break', ko: '줄바꿈 규칙의 세기', cat: 'text', lv: 3, kind: 'prop',
    easy: '일본어의 작은 글자나 문장 부호 앞에서 줄을 바꿔도 되는지, 그 규칙을 얼마나 엄격하게 지킬지 정해요. 주로 중국어와 일본어 글에서 달라져요.',
    pro: 'strict 는 ェ, ッ 같은 작은 가나와 장음 부호 ー 가 줄 맨 앞에 오지 않게 막아요. normal 은 그런 글자 앞에서도 끊고, loose 는 々 나 ・ 같은 기호 앞에서까지 끊어서 좁은 단에서 줄이 덜 들쭉날쭉해요. auto 는 브라우저가 고르게 맡겨요. anywhere 는 낱말 가운데든 문장 부호 앞이든 아무 데서나 끊고, word-break: keep-all 도 넘어서요. 언어에 따라 달라지는 규칙이 있어서 lang 속성으로 언어를 알려야 해요.',
    tips: ['한글만 있는 글은 strict, normal, loose 의 차이가 거의 없어요. 한글 낱말 끊기는 word-break 로 다뤄요.', 'auto 의 규칙은 브라우저마다 조금씩 달라요. 결과를 맞춰야 하면 strict 나 normal 을 적어요.', '긴 주소만 넘치지 않게 끊으려면 anywhere 보다 overflow-wrap: anywhere 가 알맞아요.'],
    demo: { html: LB, css: LB_CSS, vals: [['strict', '작은 가나(ェ)를 줄 맨 앞에 두지 않기'], ['normal', '작은 가나 앞에서도 끊기'], ['loose', '々 앞에서도 끊기'], ['anywhere', '아무 데서나 끊기. 한글 낱말도 갈라요'], ['auto', '브라우저가 정해요 (초깃값)']] },
    syntax: 'auto | loose | normal | strict | anywhere', init: 'auto', inh: true, anim: false,
    see: ['word-break', 'overflow-wrap', 'white-space', 'text-wrap', 'hyphens', 'html:attr-lang', 'line-break-anywhere'],
    kw: '일본어 줄바꿈 금칙 처리 줄머리 금칙 작은 가나 엄격한 줄바꿈 strict loose anywhere 라인 브레이크',
  },
  {
    id: 'white-space-collapse', name: 'white-space-collapse', ko: '공백 접기와 살리기', cat: 'text', lv: 3, kind: 'prop',
    easy: 'HTML 에 적은 여러 칸 띄어쓰기와 줄바꿈을 한 칸으로 접을지, 적은 그대로 살릴지 정해요. 줄 끝에서 줄을 바꾸는 일은 건드리지 않아요.',
    pro: 'white-space 단축 속성이 묶는 두 세부 속성 가운데 공백을 맡은 쪽이에요. 줄을 바꿀지는 text-wrap-mode 가 맡아요. collapse 는 이어진 공백과 줄바꿈을 한 칸으로 접고, preserve 는 모두 살려요. preserve-breaks 는 줄바꿈만 살리고, break-spaces 는 preserve 처럼 살리되 줄 끝의 공백도 자리를 차지해요. 명세에 있는 discard 는 아직 알아듣는 브라우저가 없고, preserve-spaces 는 파이어폭스만 알아들어요.',
    tips: ['white-space: pre 는 white-space-collapse: preserve 에 text-wrap-mode: nowrap 을 더한 것과 같아요.', '뒤에 white-space 를 적으면 이 값도 덮어써요. 한 규칙 안에서는 둘 가운데 하나로 정해요.', '공백은 살리면서 긴 줄은 상자 안에서 바꾸려면 preserve 만 주면 돼요.'],
    demo: { html: '<p class="box">부산     맑음   20도\n강릉   흐림   15도, 저녁부터 비가 조금 와요.</p>', css: '.box {\n  margin: 0;\n  width: 210px;\n  padding: 6px 8px;\n  background: #eef0ff;\n  text-align: left;\n}', vals: [['preserve', '공백과 줄바꿈을 살리고 줄은 그대로 바꿔요'], ['preserve-breaks', '줄바꿈만 살리기'], ['break-spaces', '줄 끝 공백까지 자리 차지'], ['collapse', '한 칸으로 접기 (초깃값)']] },
    syntax: 'collapse | discard | preserve | preserve-breaks | preserve-spaces | break-spaces', init: 'collapse', inh: true, anim: false,
    since: 2024,
    see: ['white-space', 'text-wrap', 'tab-size', 'word-break', 'html:pre', 'html:textarea'],
    kw: '공백 유지 띄어쓰기 살리기 공백 접기 줄바꿈 유지 연속 공백 preserve 화이트 스페이스 콜랩스',
  },
  {
    id: 'text-orientation', name: 'text-orientation', ko: '세로쓰기 글자 방향', cat: 'text', lv: 3, kind: 'prop',
    easy: '세로쓰기에서 영어와 숫자를 옆으로 눕힐지, 한글처럼 똑바로 세울지 정해요. 가로쓰기에서는 아무 일도 없어요.',
    pro: 'mixed 는 한글과 한자는 세우고, 영어와 숫자처럼 가로로만 쓰는 글자는 시계 방향으로 90도 눕혀요. upright 는 모든 글자를 세우고, 이때 모든 글자를 왼쪽에서 오른쪽으로 쓰는 글자로 다뤄요. sideways 는 모든 글자를 눕혀서 가로쓰기 줄을 통째로 돌린 것처럼 보여요. writing-mode 가 vertical-rl 이나 vertical-lr 일 때만 작동해요.',
    tips: ['세로 간판처럼 영어까지 모두 세우려면 upright 를 줘요.', '두세 자리 숫자를 가로로 붙여 한 칸에 세우려면 text-combine-upright 를 써요.', 'upright 에서는 영어 낱말도 한 글자씩 세워져서 긴 영어는 읽기 힘들어요.'],
    demo: { html: '<p class="box">제주 3박 4일 Jeju trip</p>', css: '.box {\n  margin: 0 auto;\n  height: 140px;\n  padding: 4px;\n  background: #eef0ff;\n  font-size: 18px;\n}', base: 'writing-mode: vertical-rl', vals: [['upright', '모든 글자를 세우기'], ['sideways', '모든 글자를 눕히기'], ['mixed', '한글은 세우고 영어와 숫자는 눕히기 (초깃값)']] },
    syntax: 'mixed | upright | sideways', init: 'mixed', inh: true, applies: '표의 줄과 열, 그 묶음을 뺀 모든 요소', anim: false,
    since: 2020,
    see: ['writing-mode', 'text-combine-upright', 'direction', 'unicode-bidi', 'idea-logical'],
    kw: '세로쓰기 영어 세우기 세로 글자 방향 글자 눕히기 세로 간판 upright sideways 텍스트 오리엔테이션',
  },
  {
    id: 'text-combine-upright', name: 'text-combine-upright', ko: '세로쓰기 속 가로 묶음', cat: 'text', lv: 3, kind: 'prop', since: 2022,
    easy: '세로쓰기 안에서 두세 자리 숫자를 가로로 나란히 붙여 한 글자 칸에 세워요. 세로 글에 날짜나 기온을 넣을 때 써요.',
    pro: 'all 을 주면 그 요소 안의 글자를 모두 가로로 이어 한 글자 칸(1em)에 넣고, 넓으면 브라우저가 글자를 좁혀 맞춰요. 그래서 보통 숫자 두세 자만 span 으로 감싸 이 값을 줘요. 숫자만 골라 묶는 digits 값도 명세에 있지만, 아직 알아듣는 브라우저가 없어요. 세로쓰기에서만 작동하고 가로쓰기에서는 아무 일도 없어요.',
    tips: ['연도처럼 네 자리 숫자는 한 칸에 눌려 알아보기 힘들어요. text-orientation: upright 로 한 자씩 세우는 편이 나아요.', '묶을 글자만 span 으로 감싸서 줘요. 문단 전체에 주면 문단의 글이 한 칸으로 뭉쳐요.'],
    demo: { html: '<p class="v">제주 기온 <span class="box">18</span>도<br>습도 <span class="box">60</span>%</p>', css: '.v {\n  margin: 0 auto;\n  height: 130px;\n  writing-mode: vertical-rl;\n  font-size: 20px;\n  text-align: start;\n}', vals: [['all', '숫자를 가로로 붙여 한 칸에'], ['none', '숫자를 옆으로 눕힌 그대로 (초깃값)']] },
    syntax: 'none | all | [ digits <integer [2,4]>? ]', init: 'none', inh: true, anim: false,
    see: ['writing-mode', 'text-orientation', 'direction', 'html:span', 'html:time'],
    kw: '세로쓰기 숫자 가로 숫자 세로 글 날짜 세로 글 숫자 縦中横 tate-chu-yoko 텍스트 컴바인',
  },
  {
    id: 'unicode-bidi', name: 'unicode-bidi', ko: '양방향 글 처리 방식', cat: 'text', lv: 3, kind: 'prop',
    easy: '아랍어처럼 오른쪽에서 쓰는 글이 한국어 문장에 섞일 때, 그 부분의 글자 차례를 어떻게 정할지 정해요. direction 과 같이 써요.',
    pro: 'normal 은 따로 하는 일이 없어요. isolate 는 요소 안의 글을 바깥과 떼어 차례를 정해서, 안의 글이 바깥 글의 차례를 흔들지 않아요. embed 는 direction 쪽으로 단계를 하나 더 열지만 떼지는 않아요. bidi-override 는 유니코드 양방향 규칙을 무시하고 글자를 direction 차례대로 늘어놓고, isolate-override 는 그 일을 떼어서 해요. plaintext 는 isolate 처럼 떼되, 방향은 처음 나오는 방향이 뚜렷한 글자를 보고 정해요.',
    tips: ['방향을 모르는 사용자 글은 bdi 태그로 감싸요. CSS 를 못 불러와도 떼어져요.', 'all: unset 처럼 all 속성을 써도 이 속성과 direction 은 바뀌지 않아요.', '이 일은 HTML 의 dir 속성과 bdi, bdo 태그로 하는 것이 좋아요. 브라우저가 그 태그에 이 값을 미리 줘요.'],
    demo: { html: BIDI, css: BIDI_CSS, vals: [['isolate', '도시 이름을 떼어 두어 숫자가 제자리에'], ['bidi-override', '아랍 글자를 왼쪽부터 억지로 늘어놓기'], ['plaintext', '떼어 두고 방향은 글자를 보고 정하기'], ['normal', '떼지 않아 3 이 도시 이름 앞으로 가요 (초깃값)']] },
    syntax: 'normal | embed | isolate | bidi-override | isolate-override | plaintext', init: 'normal', inh: false, anim: false,
    see: ['direction', 'writing-mode', 'all', 'html:bdi', 'html:bdo', 'html:attr-dir'],
    kw: '양방향 bidi 바이디 아랍어 히브리어 rtl 글자 차례 뒤집기 isolate 유니코드 양방향 알고리즘',
  },

  // ─── 목록 · 표 꾸밈 ───
  {
    id: 'counter-set', name: 'counter-set', ko: '카운터 값 바꾸기', cat: 'listtable', lv: 3, kind: 'prop',
    easy: '세던 카운터의 값을 정한 수로 바꿔요. 번호를 매기다가 중간에서 다른 번호로 건너뛸 때 써요.',
    pro: '이름 뒤의 수로 값을 바꾸고, 수를 빼면 0 이에요. counter-reset 은 새 카운터를 만들어 따로 세기 시작하지만, counter-set 은 지금 세던 카운터의 값만 바꿔서 뒤의 요소가 그 값에서 이어 세요. 그 이름의 카운터가 없으면 이 요소에 새로 만들어요. 한 요소에서는 counter-reset, counter-increment, counter-set 차례로 처리해서, 올린 뒤에 정한 값이 보여요.',
    tips: ['목록 중간의 li 에 counter-set: list-item 10 을 주면 그 줄부터 10 으로 세요. li 의 value 속성과 같은 결과예요.', '같은 요소에 counter-increment 가 있어도 counter-set 이 나중이라 적은 값이 그대로 보여요.'],
    demo: { html: TRIP, css: TRIP_CSS, vals: [['city 5', '부산을 5 로 바꾸고 뒤는 이어 세기'], ['city 10', '10 으로 건너뛰기'], ['city', '수를 빼면 0'], ['none', '바꾸지 않음 (초깃값)']] },
    syntax: '[ <counter-name> <integer>? ]+ | none', init: 'none', inh: false, anim: false,
    since: 2023,
    see: ['counter-reset', 'counter-increment', 'fn-counter', 'content', 'before', 'html:li'],
    kw: '카운터 값 지정 번호 건너뛰기 번호 바꾸기 중간 번호 counter set 자동 번호 번호 매기기',
  },
] satisfies CssEntry[]

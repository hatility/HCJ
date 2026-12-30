// 글자 셋째 묶음: font-variant 세부 속성, 색 글꼴 팔레트, @font-face 서술자, 꾸밈 선 · 드러냄표 · 루비 · 한중일 글자 사이, 글자 테두리와 첫 글자 키우기
import type { CssEntry } from '../../types'

// 보통 합자(fi, fl)와 꾸밈 합자(st)가 든 영어 두 줄. 합자가 많은 맥의 세리프 글꼴부터 적어요
const LIG = '<p class="box">first flight<br>Jeju forecast</p>'
const LIG_CSS = ".box {\n  margin: 0;\n  font-family: 'Hoefler Text', 'Big Caslon', Palatino, serif;\n  font-size: 30px;\n}"
// 대소문자가 섞인 영어 두 줄. 둘째 줄의 AM 은 대문자 약어예요
const CAPS = '<p class="box">Jeju Travel Log<br>Busan at 9 AM</p>'
const CAPS_CSS = '.box {\n  margin: 0;\n  font-size: 26px;\n}'
// 일본어로 쓴 '제주의 날씨'. 済(濟) 気(氣)는 새 꼴과 옛 꼴이 따로 있는 한자예요
const EA = '<p class="box" lang="ja">済州の天気<br>Jeju 18°C</p>'
const EA_CSS = ".box {\n  margin: 0;\n  font-family: 'Hiragino Sans', 'Yu Gothic', 'Noto Sans CJK JP', sans-serif;\n  font-size: 26px;\n}"
// 위첨자가 어울리는 넓이 단위와 아래첨자가 어울리는 화학식
const POS = '<p class="line">방 넓이 20m<span class="box">2</span><br>물은 H<span class="box">2</span>O</p>'
const POS_CSS = '.line {\n  margin: 0;\n  font-size: 28px;\n  line-height: 1.5;\n}\n.box { color: #b3400a; }'
// 맥의 Iowan Old Style 은 salt(stylistic) 기능에 옛 꼴 s(ſ)가 들어 있어요
const ALT = '<p class="box">Quest Rest<br>first coast</p>\n<p class="tip">글꼴이나 브라우저에 따라 그대로일 수 있어요.</p>'
const ALT_CSS = "@font-feature-values 'Iowan Old Style' {\n  @stylistic {\n    long-s: 1;\n  }\n}\n.box {\n  margin: 0 0 8px;\n  font-family: 'Iowan Old Style', Georgia, serif;\n  font-size: 30px;\n}\n.tip {\n  margin: 0;\n  font-size: 13px;\n  color: #666;\n}"
// 색 글꼴이 아니면 팔레트를 바꿔도 그대로예요. 무대에 그 사실을 적어 둬요
const PAL = '<p class="box">제주 Jeju 2026</p>\n<p class="tip">보통 글꼴이라 색이 그대로예요. 색 글꼴에서만 바뀌어요.</p>'
const PAL_CSS = "@font-palette-values --trip {\n  font-family: '여행 아이콘';\n  override-colors: 0 #3451c6, 1 #ffd65a;\n}\n.box {\n  margin: 0 0 8px;\n  font-size: 30px;\n}\n.tip {\n  margin: 0;\n  font-size: 13px;\n  color: #666;\n}"
// 밑줄에 걸리는 j 와 한글 받침이 든 한 줄
const SKIP = '<p class="box">jeju 여름 바닷길</p>'
const SKIP_CSS = '.box {\n  margin: 0;\n  font-size: 30px;\n}'
// 드러냄표를 찍을 낱말을 span 으로 감싼 두 줄
const EMPH = '<p class="line">내일 제주는<br><span class="box">오후부터 비</span>가 와요.</p>'
const EMPH_CSS = '.line {\n  margin: 0;\n  font-size: 22px;\n  line-height: 2.2;\n}'
// 단추처럼 꾸민 글자. 위아래 padding 이 같아도 normal 에서는 글자가 한쪽으로 쏠려 보여요
const TBOX = '<p class="box">Jeju 제주 18도</p>'
const TBOX_CSS = '.box {\n  display: inline-block;\n  margin: 0;\n  padding: 6px 14px;\n  font-size: 26px;\n  line-height: 1.6;\n  color: #fff;\n  background: #3451c6;\n  border-radius: 8px;\n}'
// 커닝 짝(Tr, To, WA, AV)과 합자(ffi)가 든 영어 두 줄
const REND = '<p class="box">Travel Today<br>WAVY office</p>'
const REND_CSS = ".box {\n  margin: 0;\n  font-family: 'Hoefler Text', Palatino, Georgia, serif;\n  font-size: 30px;\n}"
// 한자 옆에 영문과 숫자가 붙은 줄. 아래 줄은 견줘 보라고 늘 띄우지 않아요
const AUTO = '<p class="box">濟州Jeju 18度</p>\n<p class="ref">濟州Jeju 18度</p>\n<p class="tip">위가 고른 값, 아래는 띄우지 않은 줄이에요.</p>'
const AUTO_CSS = '.box,\n.ref {\n  width: fit-content;\n  margin: 0 0 8px;\n  font-size: 28px;\n  background: #dbe1ff;\n}\n.ref {\n  text-autospace: no-autospace;\n  background: #eee;\n}\n.tip {\n  margin: 0;\n  font-size: 13px;\n  color: #666;\n}'
// 여덟 글자 너비에 '이번 주 일기 예보는'(여덟 글자)과 괄호로 시작하는 둘째 줄. 줄 맨 앞과 이어진 부호 사이의 빈 곳이 값마다 달라요
const TRIM = '<p class="box" lang="ja">今週の天気予報は「済州」（晴れ）</p>'
const TRIM_CSS = ".box {\n  width: 8em;\n  margin: 0;\n  text-align: left;\n  font-family: 'Hiragino Sans', 'Yu Gothic', 'Noto Sans CJK JP', sans-serif;\n  font-size: 26px;\n  background: #dbe1ff;\n}"
// 한자 위에 읽는 법을 단 루비 둘
const RUBY = '<p class="line"><ruby class="box">濟州<rt>제주</rt></ruby> 여행은 <ruby class="box">晴<rt>맑음</rt></ruby></p>'
const RUBY_CSS = '.line {\n  margin: 0;\n  font-size: 28px;\n  line-height: 2.4;\n}\nrt { color: #b3400a; }'
// 좁은 상자에 긴 영어 낱말. hyphens: auto 가 줄 끝에서 낱말을 끊어요
const HYPH = '<p class="box" lang="en">Jeju is extraordinarily beautiful and unforgettable.</p>'
const HYPH_CSS = '.box {\n  margin: 0;\n  width: 120px;\n  padding: 4px 6px;\n  font-size: 17px;\n  text-align: left;\n  background: #dbe1ff;\n}'
// 굵은 글자 한 줄. 테두리와 속 색이 잘 보여요
const BIG = '<p class="box">제주 여행</p>'
const STROKE_CSS = '.box {\n  margin: 0;\n  font-size: 44px;\n  font-weight: 800;\n  color: #ffd65a;\n}'
const FILL_CSS = '.box {\n  display: inline-block;\n  margin: 0;\n  font-size: 44px;\n  font-weight: 800;\n  color: #4f7a5a;\n}'
// 첫 글자를 키울 문단. 값은 --drop 변수로 받아 initial-letter 에 넣어요 (사파리는 -webkit- 이름만 알아들어서 둘 다 적어요)
const DROP = '<p class="box">제주는 아침에 흐리다가 낮부터 맑아져요. 바람이 세니 모자를 챙기고 저녁에는 겉옷도 챙겨요.</p>'
const DROP_CSS = '.box {\n  margin: 0;\n  width: 240px;\n  font-size: 15px;\n  line-height: 1.5;\n  text-align: left;\n}\n.box::first-letter {\n  initial-letter: var(--drop);\n  -webkit-initial-letter: var(--drop);\n  margin-right: 4px;\n  color: #3451c6;\n  font-weight: 700;\n}'

export default [
  // ─── 글꼴 ───
  {
    id: 'font-variant-ligatures', name: 'font-variant-ligatures', ko: '합자 켜고 끄기', cat: 'font', lv: 3, kind: 'prop',
    easy: 'fi 처럼 붙여 쓰면 부딪치는 글자들을 한 글자로 이어 그린 꼴을 합자라고 해요. 글꼴에 든 합자를 켜거나 꺼요.',
    pro: 'common-ligatures 는 fi, fl 같은 보통 합자(liga, clig), contextual 은 앞뒤 글자에 따라 바뀌는 꼴(calt)이고 처음부터 켜져 있어요. discretionary-ligatures 는 ct, st 같은 꾸밈 합자(dlig), historical-ligatures 는 옛 인쇄물의 합자(hlig)라서 켜야 나와요. 값 앞에 no- 를 붙이면 그 종류만 끄고, none 은 모두 꺼요. letter-spacing 이 0 이 아니면 브라우저는 꼭 필요하지 않은 합자를 쓰지 않아요.',
    tips: ['코딩 글꼴의 => 나 != 합자는 대개 calt 기능이라서 no-contextual 로 꺼요.', '한글 글꼴에는 합자가 거의 없어서 한글만 쓴 글은 달라지지 않아요.', "font-feature-settings: 'liga' 0 보다 이 속성이 나아요. 다른 기능은 건드리지 않고 합자만 바꿔요."],
    demo: { html: LIG, css: LIG_CSS, vals: [['discretionary-ligatures', 'st 같은 꾸밈 합자까지 켜기'], ['none', '합자를 모두 끄기. fi, fl 이 떨어져요'], ['no-common-ligatures', 'fi, fl 같은 보통 합자만 끄기'], ['normal', '글꼴이 정한 대로 (초깃값)']] },
    syntax: 'normal | none | [ <common-lig-values> || <discretionary-lig-values> || <historical-lig-values> || <contextual-alt-values> ]',
    init: 'normal', inh: true, anim: false,
    see: ['font-variant', 'font-feature-settings', 'letter-spacing', 'font-kerning', 'font-family'],
    kw: '리가처 ligature 합자 끄기 이음자 fi 합자 코딩 글꼴 합자 liga dlig calt 폰트 합자',
  },
  {
    id: 'font-variant-caps', name: 'font-variant-caps', ko: '작은 대문자 고르기', cat: 'font', lv: 3, kind: 'prop',
    easy: '영어 소문자를 소문자 높이만 한 작은 대문자로 바꿔 보여 줘요. 약어나 제목을 차분하게 꾸밀 때 써요.',
    pro: 'small-caps 는 소문자만, all-small-caps 는 대문자까지 작은 대문자로 그려요(smcp, c2sc). petite-caps 는 그보다 작은 꼴(pcap), unicase 는 대문자만 작게 줄여 소문자와 섞은 꼴(unic), titling-caps 는 큰 제목용 대문자(titl)예요. 글꼴에 작은 대문자가 없으면 브라우저가 대문자를 줄여 흉내 내고, petite-caps 는 small-caps 처럼 그려요. titling-caps 는 그 꼴이 없으면 달라지지 않아요. 흉내를 막으려면 font-synthesis-small-caps: none 을 줘요.',
    tips: ['모양만 바뀌고 글자는 그대로예요. 복사하거나 화면 낭독기가 읽으면 원래 글자가 나와요.', '대문자 약어(HTML, AM)에 all-small-caps 를 주면 본문 속에서 덜 튀어요.', '한글에는 대소문자가 없어서 어떤 값을 줘도 한글은 그대로예요.'],
    demo: { html: CAPS, css: CAPS_CSS, vals: [['all-small-caps', '대문자까지 모두 작은 대문자로'], ['small-caps', '소문자만 작은 대문자로'], ['unicase', '대문자만 작게. 사파리와 파이어폭스는 흉내 내지 않아요'], ['normal', '글꼴 그대로 (초깃값)']] },
    syntax: 'normal | small-caps | all-small-caps | petite-caps | all-petite-caps | unicase | titling-caps',
    init: 'normal', inh: true, anim: false,
    see: ['font-variant', 'text-transform', 'font-synthesis', 'font-feature-settings', 'html:abbr'],
    kw: '스몰캡 스몰 캡스 small caps 작은 대문자 약어 대문자 줄이기 smcp c2sc 유니케이스 타이틀 대문자',
  },
  {
    id: 'font-variant-east-asian', name: 'font-variant-east-asian', ko: '한중일 글자 꼴 고르기', cat: 'font', lv: 3, kind: 'prop',
    easy: '한자와 일본 글자의 여러 모양이 든 글꼴에서 옛 꼴과 새 꼴, 넓은 꼴과 좁은 꼴을 골라요. 주로 일본어와 중국어 글에서 써요.',
    pro: 'jis78, jis83, jis90, jis04 는 1978, 1983, 1990, 2004년 일본 표준의 한자 모양(jp78 같은 기능), simplified 와 traditional 은 간체와 번체 꼴(smpl, trad)이에요. full-width 는 영문과 숫자를 한자 한 칸 너비인 전각(fwid)으로, proportional-width 는 글자마다 제 너비(pwid)로 그려요. ruby 는 루비 글자에 맞춘 작은 꼴이에요. 같은 묶음끼리는 하나만, 다른 묶음은 함께 적어요. 글꼴에 그 꼴이 없으면 달라지지 않아요.',
    tips: ['한국어 글에서는 쓸 일이 드물어요. 한글에는 고를 꼴이 없고, 한국 글꼴에는 이런 한자 꼴이 없는 것이 많아요.', '글꼴이 일본 꼴을 고를 수 있게 일본어 글에는 lang="ja" 를 붙여요.', 'traditional 은 글자를 번체로 바꾸지 않고 모양만 바꿔요. 복사하면 원래 글자가 나와요.'],
    demo: { html: EA, css: EA_CSS, vals: [['traditional', '옛 꼴 한자로. 済 와 気 가 濟 와 氣 처럼'], ['full-width', '영문과 숫자를 한자 한 칸 너비로'], ['traditional full-width', '두 묶음을 함께'], ['normal', '글꼴 그대로 (초깃값)']] },
    syntax: 'normal | [ <east-asian-variant-values> || <east-asian-width-values> || ruby ]',
    init: 'normal', inh: true, anim: false,
    see: ['font-variant', 'font-feature-settings', 'html:attr-lang', 'font-family', 'html:ruby'],
    kw: '일본어 한자 이체자 JIS 전각 반각 간체 번체 옛 한자 신자체 구자체 한중일 CJK 전각 영숫자',
  },
  {
    id: 'font-variant-position', name: 'font-variant-position', ko: '위첨자 아래첨자 꼴', cat: 'font', lv: 3, kind: 'prop', since: 2023,
    easy: '글꼴에 든 위첨자와 아래첨자 꼴로 숫자나 글자를 작게 올리거나 내려 그려요. 줄 높이는 그대로 둬요.',
    pro: 'super 는 위첨자 꼴(sups), sub 는 아래첨자 꼴(subs)을 켜요. sup, sub 태그는 글자를 줄여 올리고 내려서 줄 간격이 벌어질 수 있지만, 이 속성은 글꼴이 그려 둔 꼴을 써서 줄 높이가 그대로예요. 명세는 그 꼴이 없으면 줄인 글자로 흉내 내라고 하지만, 크롬과 사파리는 흉내 내지 않아서 그런 글꼴에서는 그대로 보여요. 파이어폭스는 흉내 내요.',
    tips: ['sup 태그에 줄 때는 vertical-align: baseline 과 font-size: inherit 로 태그의 기본 꾸밈부터 풀어요.', '꼭 보여야 하는 단위는 꼴이 없는 글꼴을 생각해서 sup 태그나 ² 같은 글자로 써요.', 'font-variant: super 처럼 단축 속성에 적어도 돼요.'],
    demo: { html: POS, css: POS_CSS, vals: [['super', '위첨자 꼴로. 20m² 처럼'], ['sub', '아래첨자 꼴로. H₂O 처럼'], ['normal', '보통 꼴 (초깃값)']] },
    syntax: 'normal | sub | super', init: 'normal', inh: true, anim: false,
    see: ['html:sup', 'html:sub', 'vertical-align', 'font-variant', 'font-feature-settings', 'font-synthesis'],
    kw: '위 첨자 아래 첨자 superscript subscript 제곱 각주 번호 서수 sups subs 화학식',
  },
  {
    id: 'font-variant-alternates', name: 'font-variant-alternates', ko: '숨은 다른 꼴 꺼내기', cat: 'font', lv: 3, kind: 'prop', since: 2023,
    easy: '글꼴에 숨어 있는 꾸민 글자나 다른 모양의 글자를 꺼내 써요. 대부분은 @font-feature-values 로 붙인 이름을 불러서 켜요.',
    pro: 'historical-forms 는 옛 꼴(hist)을 바로 켜요. 나머지는 함수 꼴이고, 넣는 값은 @font-feature-values 에서 그 글꼴에 붙인 이름이에요. styleset() 은 ss01~ss20, character-variant() 는 cv01~cv99, swash() 는 swsh 와 cswh, stylistic() 은 salt, ornaments() 는 ornm, annotation() 은 nalt 기능을 켜요. 이름을 정하지 않았거나 글꼴에 그 기능이 없으면 그 값은 아무 일도 하지 않아요.',
    tips: ["이름 붙이기가 번거로우면 font-feature-settings: 'ss01' 처럼 기능 번호로 켜도 결과는 같아요.", '크롬은 기기에 깔린 글꼴 이름으로 만든 @font-feature-values 를 쓰지 않을 때가 있어요. @font-face 의 local() 로 등록한 이름을 써요.', '기능마다 든 모양은 글꼴이 정해요. 글꼴 소개에서 ss01 이 무엇인지 먼저 봐요.'],
    demo: { html: ALT, css: ALT_CSS, vals: [['stylistic(long-s)', 'salt 기능. 이 글꼴은 s 가 옛 꼴 ſ 로'], ['historical-forms', '옛 꼴(hist). 이 글꼴에는 없어서 그대로'], ['normal', '기본 꼴 (초깃값)']] },
    syntax: 'normal | [ stylistic(<feature-value-name>) || historical-forms || styleset(<feature-value-name>#) || character-variant(<feature-value-name>#) || swash(<feature-value-name>) || ornaments(<feature-value-name>) || annotation(<feature-value-name>) ]',
    init: 'normal', inh: true, anim: false,
    see: ['at-font-feature-values', 'font-feature-settings', 'font-variant', 'at-font-face', 'font-family'],
    kw: '스타일 세트 styleset 스와시 swash 대체 글자 꾸민 글자 장식 글자 ss01 salt 오픈타입 대체 글리프',
  },
  {
    id: 'font-palette', name: 'font-palette', ko: '색 글꼴 팔레트 고르기', cat: 'font', lv: 3, kind: 'prop', since: 2022,
    easy: '글자 하나에 여러 색이 칠해진 색 글꼴에서, 글꼴에 든 색 묶음(팔레트) 가운데 하나를 골라 글자색을 한꺼번에 바꿔요.',
    pro: 'COLR 표와 CPAL 팔레트가 든 색 글꼴(color font)에만 효과가 있어요. normal 은 글꼴의 기본 팔레트를 쓰고, 대개 0번이에요. light 와 dark 는 글꼴이 밝은 바탕용, 어두운 바탕용으로 표시해 둔 첫 팔레트를 쓰고, 그런 표시가 없으면 normal 과 같아요. --이름 꼴의 값은 @font-palette-values 로 만든 팔레트를 불러요. 보통 글꼴의 글자는 color 로 칠하니 이 속성으로는 달라지지 않아요.',
    tips: ['맥과 윈도의 기본 글꼴은 대부분 보통 글꼴이라 무대에서 달라지지 않아요. 색 글꼴을 @font-face 로 불러와야 보여요.', '@media (prefers-color-scheme: dark) 안에서 font-palette: dark 를 주면 어두운 화면에 맞는 색으로 바뀌어요.', '두 팔레트를 섞는 palette-mix() 와 팔레트를 부드럽게 바꾸는 애니메이션은 크롬만 지원해요.'],
    demo: { html: PAL, css: PAL_CSS, vals: [['dark', '어두운 바탕용 팔레트'], ['light', '밝은 바탕용 팔레트'], ['--trip', '@font-palette-values 로 만든 팔레트'], ['normal', '글꼴의 기본 팔레트 (초깃값)']] },
    syntax: 'normal | light | dark | <palette-identifier> | <palette-mix()>', init: 'normal', inh: true, anim: true,
    see: ['at-font-palette-values', 'at-font-face', 'mq-prefers-color-scheme', 'color', 'font-family'],
    kw: '컬러 폰트 color font 색 글꼴 팔레트 COLR CPAL 이모지 글꼴 색 아이콘 글꼴 색 다크 모드 글꼴',
  },
  {
    id: 'font-display', name: 'font-display', ko: '글꼴 받는 동안 보여 주기', cat: 'font', lv: 3, kind: 'at',
    easy: '@font-face 안에 적어요. 웹 글꼴 파일을 받는 동안 글자를 잠깐 숨길지, 다른 글꼴로 먼저 보여 줄지 정해요.',
    pro: '@font-face 의 서술자(규칙 안에 적는 속성 같은 것)예요. 받는 시간을 나눠서, 숨김 동안에는 글자를 안 보이게 그리고, 바꿈 동안에는 대신 글꼴로 보이다가 파일이 오면 바꿔요. 그 뒤에 온 파일은 쓰지 않아요. block 은 숨김 3초쯤에 바꿈이 끝없고, swap 은 숨김이 거의 없고 바꿈이 끝없어요. fallback 은 숨김이 아주 짧고 바꿈이 3초쯤이에요. optional 은 바꿈이 없어서 바로 오지 않으면 대신 글꼴로 남아요. auto 는 브라우저가 정하고 대개 block 과 같아요.',
    tips: ['한글 웹 글꼴은 파일이 커서 block 이면 글자가 한동안 안 보여요. 본문 글꼴에는 swap 이나 fallback 을 많이 써요.', 'swap 은 글꼴이 바뀌는 순간 줄이 밀릴 수 있어요. size-adjust 로 대신 글꼴의 크기를 맞추면 덜 흔들려요.', '아이콘 글꼴을 swap 으로 두면 받는 동안 엉뚱한 글자가 보여요. 아이콘 글꼴은 block 을 써요.'],
    code: `@font-face {
  font-family: '여행 제목';
  /* 실제로는 url('travel.woff2') 처럼 웹 글꼴 파일을 적어요 */
  src: local('Georgia'), local('Times New Roman');
  font-display: swap;
}

.title {
  font-family: '여행 제목', serif;
  font-size: 28px;
}`,
    html: `<p class="title">제주 여행 Jeju 2026</p>
<ul>
  <li>block: 잠깐 숨겼다가 받으면 보여요.</li>
  <li>swap: 대신 글꼴로 먼저 보여요.</li>
  <li>fallback: 3초쯤 안에 오면 바꿔요.</li>
  <li>optional: 바로 오지 않으면 바꾸지 않아요.</li>
</ul>`,
    syntax: 'auto | block | swap | fallback | optional', init: 'auto',
    see: ['at-font-face', 'unicode-range', 'font-metric-override', 'font-size-adjust', 'html:link-preload'],
    kw: 'FOUT FOIT 폰트 깜빡임 웹폰트 로딩 글꼴 늦게 뜸 글자 안 보임 폰트 디스플레이 swap 폰트 로드',
    mdn: 'Web/CSS/@font-face/font-display',
  },
  {
    id: 'unicode-range', name: 'unicode-range', ko: '글꼴을 쓸 글자 범위', cat: 'font', lv: 3, kind: 'at',
    easy: '@font-face 안에 적어요. 등록한 글꼴을 어떤 글자에만 쓸지 유니코드 번호의 범위로 정해요. 범위 밖의 글자는 다음 글꼴로 그려요.',
    pro: 'U+ 뒤에 16진수로 적어요. U+AC00-D7A3 처럼 하이픈으로 범위를 적고, U+4?? 처럼 물음표로 아무 숫자를 뜻하며, 쉼표로 여럿을 이어요. 브라우저는 페이지에 범위 안의 글자가 있을 때만 그 파일을 받아요. 그래서 큰 한글 글꼴을 여러 파일로 나눠 같은 이름에 범위만 달리 여러 번 등록하면, 쓰인 글자가 든 조각만 받아요.',
    tips: ['한글 완성형 글자는 U+AC00-D7A3, 영문과 숫자는 U+0000-007F 안에 있어요.', '범위가 겹치는 같은 이름의 @font-face 가 여럿이면 나중에 적은 것부터 찾아요.', '영문 글꼴에 한글이 없으면 font-family 맨 앞에 두기만 해도 영문은 그 글꼴, 한글은 다음 글꼴로 나와요. 숫자만 바꾸듯 일부 글자만 바꿀 때 범위를 써요.'],
    code: `/* 숫자(0~9)에만 Georgia 를 쓰는 글꼴 */
@font-face {
  font-family: '여행 숫자';
  src: local('Georgia'), local('Times New Roman');
  unicode-range: U+0030-0039;
}

.temp {
  font-family: '여행 숫자', sans-serif;
  font-size: 28px;
}`,
    html: `<p class="temp">제주 18도, 서울 -3도</p>
<p>숫자만 Georgia 로 보이고, 한글과 기호는 sans-serif 로 보여요.</p>`,
    syntax: '<unicode-range-token>#', init: 'U+0-10FFFF',
    see: ['at-font-face', 'font-display', 'font-family', 'font-metric-override'],
    kw: '유니코드 범위 글꼴 나누기 서브셋 subset 폰트 쪼개기 한글 웹폰트 용량 줄이기 부분 글꼴 숫자만 다른 글꼴',
    mdn: 'Web/CSS/@font-face/unicode-range',
  },
  {
    id: 'font-metric-override', name: 'size-adjust · ascent-override · descent-override · line-gap-override', ko: '대신 글꼴 크기 맞추기', cat: 'font', lv: 3, since: 2026, kind: 'at',
    easy: '@font-face 안에 적어요. 기기에 있는 글꼴의 크기와 위아래 높이를 고쳐 등록해서, 웹 글꼴과 비슷한 자리를 차지하게 만들어요.',
    pro: 'size-adjust 는 글자 모양과 높이 값을 함께 몇 퍼센트로 키우거나 줄여요. ascent-override 와 descent-override 는 기준선 위와 아래의 높이를, line-gap-override 는 줄 사이 여백을 글자 크기의 퍼센트로 바꾸고, 이 값에도 size-adjust 가 곱해져요. line-height: normal 의 줄 높이가 이 값들로 정해져요. 웹 글꼴을 받기 전에 쓸 대신 글꼴을 local() 로 등록하며 웹 글꼴에 맞추면, 글꼴이 바뀔 때 줄이 덜 밀려요. 사파리는 17 부터 size-adjust 를, 27.3(2026년 12월)부터 나머지 셋을 지원해요.',
    tips: ['font-size-adjust 는 요소마다 글자 크기를 고치고, size-adjust 는 @font-face 로 등록한 그 글꼴만 고쳐요.', '알맞은 값은 두 글꼴의 너비와 위아래 높이를 견줘 셈해요. 높이 값은 글꼴 파일의 hhea, OS/2 표에 적혀 있어요.', 'line-height 를 숫자로 정해 두면 브라우저마다 줄 높이가 같아져요. 나머지 셋을 모르는 옛 사파리에서도요.'],
    code: `/* 웹 글꼴(여기서는 Verdana)에 맞춰 대신 글꼴을 등록해요 */
@font-face {
  font-family: '맞춘 대신 글꼴';
  src: local('Times New Roman');
  size-adjust: 127%;
  ascent-override: 79%;
  descent-override: 17%;
  line-gap-override: 0%;
}

.web,
.raw,
.fit {
  width: fit-content;
  margin: 0 0 8px;
  font-size: 22px;
  background: #dbe1ff;
}
.web { font-family: Verdana, sans-serif; }
.raw { font-family: 'Times New Roman', serif; }
.fit { font-family: '맞춘 대신 글꼴', serif; }`,
    html: `<p class="web">Jeju travel 2026</p>
<p class="raw">Jeju travel 2026</p>
<p class="fit">Jeju travel 2026</p>
<p>첫 줄이 웹 글꼴, 둘째 줄이 그냥 쓴 대신 글꼴이에요.</p>
<p>셋째 줄은 맞춰 등록한 대신 글꼴이라 첫 줄과 크기가 거의 같아요.</p>`,
    syntax: 'size-adjust: <percentage [0,∞]> · ascent-override: normal | <percentage [0,∞]>', init: '100% · normal',
    see: ['at-font-face', 'font-display', 'font-size-adjust', 'line-height', 'unicode-range'],
    kw: '폰트 메트릭 덮어쓰기 대체 글꼴 맞춤 레이아웃 밀림 CLS 글꼴 바뀔 때 흔들림 폴백 폰트 크기 조정 size-adjust',
    mdn: 'Web/CSS/@font-face/size-adjust',
  },
  // ─── 글자 ───
  {
    id: 'text-decoration-skip-ink', name: 'text-decoration-skip-ink', ko: '밑줄이 글자 피해 가기', cat: 'text', lv: 3, kind: 'prop', since: 2022,
    easy: 'g, j, y 처럼 아래로 내려온 글자와 밑줄이 겹칠 때, 밑줄을 끊어 글자를 피해 가게 할지 정해요.',
    pro: '밑줄과 윗줄이 글자 모양을 지나는 곳에서 선을 끊고, 그 양옆도 조금 비워요. auto 는 브라우저가 글자 종류를 보고 정해서, 한글이나 한자는 끊지 않을 수 있어요. all 은 글자 종류와 상관없이 모두 끊고, none 은 끊지 않아요. 글자 가운데를 지나는 선(line-through)은 늘 이어져요. 글자마다 제 요소의 값을 따르니, 부모가 그은 밑줄도 자식에게 다른 값을 주면 그 글자에서만 달라져요. all 은 크롬이 2026년(148)부터 알아들어요.',
    tips: ['밑줄을 글자에서 떼려면 text-underline-offset 으로 선을 내려요. 그러면 끊기는 곳도 줄어요.', '끊긴 밑줄이 거슬리면 none 을 주고, 선을 조금 내리거나 얇게 해서 글자가 잘 읽히게 해요.', '한글 밑줄까지 끊으려면 all 을 줘요. 다만 사파리는 all 이어도 한글은 끊지 않아요.'],
    demo: { html: SKIP, css: SKIP_CSS, base: 'text-decoration: underline 3px #b3400a; text-underline-offset: 1px', vals: [['all', '글자 종류와 상관없이 끊기. 사파리는 한글은 그대로'], ['none', '끊지 않고 글자 위로 지나가기'], ['auto', '브라우저가 정하기. 영문은 끊어요 (초깃값)']] },
    syntax: 'auto | none | all', init: 'auto', inh: true, anim: false,
    see: ['text-decoration', 'text-underline-offset', 'text-decoration-thickness', 'text-underline-position', 'text-decoration-line'],
    kw: '밑줄 끊김 밑줄 글자 겹침 밑줄 끊기 밑줄 이어지게 디센더 skip ink 언더라인 끊김',
  },
  {
    id: 'text-emphasis-parts', name: 'text-emphasis-style · text-emphasis-color · text-emphasis-position', ko: '드러냄표 모양 색 자리', cat: 'text', lv: 3, kind: 'prop', since: 2022,
    easy: '드러냄표의 모양과 색, 찍는 자리를 하나씩 따로 정해요. 중국어 글처럼 표를 글자 아래에 찍으려면 자리를 바꿔요.',
    pro: 'text-emphasis-style(모양)과 text-emphasis-color(색)는 text-emphasis 단축 속성이 묶는 세부 속성이라, 하나만 바꿀 때 따로 적어요. 자리를 정하는 text-emphasis-position 은 단축 속성에 들어 있지 않아요. over 와 under 는 가로쓰기에서 글자 위와 아래, right 와 left 는 세로쓰기에서 글자 오른쪽과 왼쪽이에요. 초깃값은 over right 이고, right 는 적지 않아도 돼요. 한국어와 일본어는 위와 오른쪽, 중국어는 아래와 오른쪽에 찍는 것이 관례예요.',
    tips: ['뒤에 text-emphasis 단축 속성을 쓰면 적지 않은 모양과 색은 초깃값으로 돌아가요. 자리는 그대로예요.', '세로쓰기(writing-mode: vertical-rl)에서 표가 반대쪽에 찍히면 right 와 left 를 바꿔요.'],
    demo: { html: EMPH, css: EMPH_CSS, base: 'text-emphasis-style: filled dot; text-emphasis-color: #b3400a', prop: 'text-emphasis-position', vals: [['under', '글자 아래에. 중국어 글의 관례'], ['over', '글자 위에. 한국어와 일본어의 관례'], ['over right', '글자 위에, 세로쓰기에서는 오른쪽 (초깃값)']] },
    syntax: 'text-emphasis-style: none | [ [ filled | open ] || [ dot | circle | double-circle | triangle | sesame ] ] | <string> · text-emphasis-color: <color> · text-emphasis-position: [ over | under ] && [ right | left ]?',
    init: 'none · currentcolor · over right', inh: true,
    see: ['text-emphasis', 'writing-mode', 'ruby-position', 'html:em', 'html:attr-lang'],
    kw: '드러냄표 위치 강조점 아래 방점 위치 강조점 색 강조점 모양 글자 아래 점 着重号 傍点 emphasis position',
    mdn: 'Web/CSS/text-emphasis-position',
  },
  {
    id: 'text-box', name: 'text-box', ko: '글자 위아래 빈 곳 자르기', cat: 'text', lv: 3, kind: 'prop', since: 2026,
    easy: '글자 줄의 위아래에 생기는 빈 곳을 잘라, 단추나 배지 안의 글자가 위아래 한가운데에 오게 해요.',
    pro: 'text-box-trim(어느 쪽을 자를지)과 text-box-edge(어느 선까지 남길지)를 묶은 단축 속성이에요. trim-start 는 첫 줄의 위, trim-end 는 끝 줄의 아래, trim-both 는 둘 다 잘라요. 남길 선은 위와 아래를 차례로 적는데, 위는 cap(대문자 높이)이나 ex(소문자 높이), 아래는 alphabetic(영문 기준선)이 흔하고, text(글꼴의 글자 높이)는 하나만 적으면 위아래에 같이 쓰여요. 선만 적으면 trim-both 로 잘라요. 크롬은 2026년(154)부터 인라인 요소에도 적용해요.',
    tips: ['글자를 가운데로 맞추려고 위아래 padding 을 다르게 주던 일을 대신해요. 잘라 내면 padding 이 같아도 가운데로 보여요.', 'cap 과 alphabetic 은 영문에 맞춘 선이에요. 한글은 그 밖으로 조금 나올 수 있어서, 한글이 많으면 text 를 써 봐요.', '여러 줄이면 첫 줄의 위와 끝 줄의 아래만 잘라요. 줄 사이 간격은 그대로예요.'],
    demo: { html: TBOX, css: TBOX_CSS, vals: [['trim-both cap alphabetic', '대문자 위와 기준선 아래를 잘라요'], ['trim-start cap alphabetic', '위쪽만 잘라요'], ['trim-both text', '글꼴의 글자 높이까지만 남겨요'], ['normal', '자르지 않아요 (초깃값)']] },
    syntax: "normal | <'text-box-trim'> || <'text-box-edge'>", init: 'normal', inh: false, anim: false,
    applies: '블록 상자와 인라인 상자',
    parts: ['text-box-trim', 'text-box-edge'],
    see: ['line-height', 'padding', 'vertical-align', 'html:button', 'text-align'],
    kw: '리딩 트림 leading-trim 글자 위아래 여백 버튼 글자 세로 가운데 글자 위 공백 제거 cap height text-box-trim text-box-edge 텍스트 박스 트림',
  },
  {
    id: 'text-rendering', name: 'text-rendering', ko: '글자 그리는 방식 고르기', cat: 'text', lv: 3, kind: 'prop',
    easy: '글자를 빠르게 그릴지, 읽기 좋게 그릴지, 모양을 정확하게 그릴지 브라우저에 알려 줘요.',
    pro: '원래 SVG 의 속성이지만 HTML 글자에도 쓰여요. optimizeSpeed 는 빨리 그리려고 커닝(글자 짝 사이 맞추기)과 합자를 끌 수 있고, optimizeLegibility 는 둘을 켜요. geometricPrecision 은 작은 글자를 픽셀에 맞춰 다듬지 않고 글꼴에 그려진 모양대로 정확하게 그리려 해요. auto 는 브라우저가 정해요. 결과는 브라우저와 운영체제마다 달라요. 맥에서 사파리는 optimizeSpeed 일 때 커닝과 합자를 모두 끄고, 크롬은 합자만 꺼요.',
    tips: ['요즘 크롬과 사파리는 auto 에서도 커닝과 합자를 켜요. 본문 전체에 optimizeLegibility 를 주던 옛 습관은 쓸모가 줄었어요.', '커닝과 합자만 고르려면 font-kerning 과 font-variant-ligatures 를 써요. 뜻이 분명하고 브라우저마다 같게 움직여요.', '글자 크기를 조금씩 바꾸는 움직임에서 글자가 튀어 보이면 geometricPrecision 을 줘 봐요.'],
    demo: { html: REND, css: REND_CSS, vals: [['optimizeSpeed', '빠르게. 커닝이나 합자를 끌 수 있어요'], ['optimizeLegibility', '읽기 좋게. 커닝과 합자를 켜요'], ['geometricPrecision', '글꼴에 그려진 모양대로 정확하게'], ['auto', '브라우저가 정해요 (초깃값)']] },
    syntax: 'auto | optimizeSpeed | optimizeLegibility | geometricPrecision', init: 'auto', inh: true, anim: false,
    see: ['font-kerning', 'font-variant-ligatures', 'font-optical-sizing', 'letter-spacing', '-webkit-font-smoothing'],
    kw: '텍스트 렌더링 글자 렌더링 글꼴 렌더링 글자 선명하게 커닝 켜기 합자 켜기 optimizeLegibility 힌팅',
  },
  {
    id: 'text-autospace', name: 'text-autospace', ko: '한자와 영문 사이 띄우기', cat: 'text', lv: 3, kind: 'prop', since: 2025,
    easy: '한자나 일본 글자 바로 옆에 영문이나 숫자가 붙어 있을 때, 그 사이를 조금 띄워 읽기 쉽게 해요. 빈칸을 넣지 않고 간격만 넓혀요.',
    pro: 'normal 은 ideograph-alpha(한자와 영문 사이)와 ideograph-numeric(한자와 숫자 사이)을 함께 켠 것이고, 한자 한 칸의 1/8 만큼 띄워요. 사이에 빈칸이 이미 있으면 그대로 둬요. 명세의 초깃값은 normal 이지만 크롬, 사파리, 파이어폭스는 모두 no-autospace 로 시작해요. 크롬은 normal 과 no-autospace 만 알아듣고, 둘을 따로 켜는 값은 사파리와 파이어폭스만 지원해요. 명세는 한글을 빼지만, 크롬은 한글과 영문 사이도 띄우고 사파리는 띄우지 않아요.',
    tips: ['한국어 글은 낱말 사이를 띄어쓰니 대개 끈 채로 둬요. 크롬에서 켜면 붙여 쓴 한글과 영문 사이에도 틈이 생겨요.', '일본어나 중국어 글이면 html 요소에 text-autospace: normal 을 줘서 문서 전체가 물려받게 해요.', '틈은 글자가 아니라 간격이라서, 복사해도 빈칸이 들어가지 않아요.'],
    demo: { html: AUTO, css: AUTO_CSS, vals: [['normal', '한자와 영문, 숫자 사이를 띄우기'], ['no-autospace', '띄우지 않기 (브라우저의 초깃값)']] },
    syntax: 'normal | no-autospace | [ ideograph-alpha || ideograph-numeric || punctuation ] || [ insert | replace ] | auto',
    init: 'no-autospace (명세는 normal)', inh: true, anim: false,
    see: ['text-spacing-trim', 'letter-spacing', 'word-spacing', 'html:attr-lang', 'line-break'],
    kw: '한자 영문 간격 자동 띄어쓰기 중일 글자 사이 간격 자동 간격 한중일 영문 섞어 쓰기 CJK 간격 autospace',
  },
  {
    id: 'text-spacing-trim', name: 'text-spacing-trim', ko: '전각 부호 빈 곳 줄이기', cat: 'text', lv: 3, kind: 'prop',
    easy: '일본어와 중국어의 괄호와 문장 부호는 글자 한 칸을 다 차지해서 빈 곳이 커 보여요. 그 빈 반 칸을 줄일지 정해요.',
    pro: '「 」 （ ） 、 。 같은 전각 부호의 빈 반 칸을 다뤄요. normal 은 이어진 부호 사이의 빈 곳을 줄이고, 줄 끝의 부호는 자리가 모자랄 때만 줄여요. 줄 맨 앞의 여는 괄호는 그대로 둬요. trim-start 는 줄 맨 앞의 여는 괄호까지 줄이고, space-first 는 첫 줄과 강제로 바꾼 줄의 맨 앞만 남겨요. space-all 은 하나도 줄이지 않아요. 크롬은 이 네 값을 2024년(123)부터 지원하고, 사파리와 파이어폭스는 아직 지원하지 않아요.',
    tips: ['글꼴에 반 칸으로 그린 부호가 있어야 줄어들어요. 일본어 글꼴에는 대개 있어요.', '한국어 글은 너비가 좁은 부호를 주로 써서 거의 달라지지 않아요.', '@supports (text-spacing-trim: trim-start) 로 지원하는 브라우저에만 줄 수 있어요.'],
    demo: { html: TRIM, css: TRIM_CSS, base: 'text-spacing-trim: var(--trim)', prop: '--trim', vals: [['trim-start', '줄 맨 앞 여는 괄호까지 반 칸으로'], ['space-all', '하나도 줄이지 않기'], ['normal', '이어진 부호 사이만 줄이기 (초깃값)']] },
    init: 'normal', inh: true, anim: false,
    see: ['text-autospace', 'line-break', 'html:attr-lang', 'font-feature-settings', 'at-supports'],
    kw: '전각 괄호 반각 부호 약물 빈칸 일본어 괄호 간격 줄 앞 괄호 여백 문장 부호 간격 줄이기 halt 일본어 조판',
  },
  {
    id: 'ruby-position', name: 'ruby-position · ruby-align', ko: '루비 자리와 정렬', cat: 'text', lv: 3, kind: 'prop', since: 2024,
    easy: '한자 위에 읽는 법을 작게 다는 글(루비)을 글자 위에 둘지 아래에 둘지 정해요. ruby-align 은 루비와 글자를 어떻게 펼쳐 맞출지 정해요.',
    pro: '가로쓰기에서 over 는 글자 위, under 는 아래이고, 세로쓰기에서는 각각 오른쪽과 왼쪽이에요. 명세의 초깃값 alternate 는 루비가 두 겹일 때 위와 아래에 번갈아 두라는 뜻인데, 크롬과 사파리는 아직 알아듣지 못해서 over 로 시작해요. inter-character 는 대만의 주음 부호처럼 글자 오른쪽에 세워 두고, 사파리만 지원해요. ruby-align 은 글자와 루비 가운데 짧은 쪽을 start, center, space-between, space-around(초깃값)로 펼쳐요. 둘 다 물려받아서 문단에 줘도 돼요.',
    tips: ['루비 글은 rt 태그에 넣고, 루비를 모르는 곳을 위해 rp 태그로 괄호를 둘러 둬요.', '루비의 크기와 색은 rt 를 골라 꾸며요. 브라우저가 정한 크기는 본문의 절반쯤이에요.'],
    demo: { html: RUBY, css: RUBY_CSS, prop: 'ruby-position', vals: [['under', '읽는 법을 글자 아래에'], ['over', '글자 위에 (크롬과 사파리의 초깃값)']] },
    syntax: 'ruby-position: [ alternate || [ over | under ] ] | inter-character · ruby-align: start | center | space-between | space-around',
    init: 'alternate (크롬과 사파리는 over) · space-around', inh: true, anim: false,
    see: ['html:ruby', 'html:rt', 'html:rp', 'writing-mode', 'text-emphasis-parts', 'ruby-overhang'],
    kw: '루비 위치 루비 아래 독음 한자 읽기 후리가나 병음 주음 부호 루비 정렬 ruby align 발음 표기',
  },
  {
    id: 'hyphenate-character', name: 'hyphenate-character', ko: '낱말 끊을 때 붙는 표', cat: 'text', lv: 3, kind: 'prop', since: 2023,
    easy: 'hyphens 로 긴 영어 낱말을 줄 끝에서 끊을 때, 끊긴 자리에 붙는 표를 다른 글자로 바꿔요. 보통은 하이픈(-)이에요.',
    pro: '값은 따옴표로 감싼 글자이고, auto 는 글의 언어에 맞는 표를 브라우저가 골라요. hyphens: auto 로 끊은 자리와 &shy; 로 끊은 자리에 모두 쓰여요. 화면에만 그려지고 글에는 들어가지 않아서 복사하면 나오지 않아요. 함께 쓰는 hyphenate-limit-chars 는 끊을 낱말의 가장 짧은 길이와 앞뒤에 남길 글자 수를 숫자 셋으로 정해요(초깃값 auto). hyphenate-limit-chars 는 사파리가 27.3(2026년 12월)부터 지원해요.',
    tips: ['브라우저가 끊을 자리를 찾으려면 lang 이 있어야 해요. 영어 글이면 lang="en" 을 붙여요.', '표 없이 끊으려면 빈 문자열("")을 줘요.', '한글 글은 낱말 중간에서 줄을 바꿔도 표를 붙이지 않아요.'],
    demo: { html: HYPH, css: HYPH_CSS, base: 'hyphens: auto', vals: [['"="', '끊긴 자리에 = 를'], ['"~"', '끊긴 자리에 ~ 를'], ['""', '표 없이 끊기'], ['auto', '언어에 맞는 표. 영어는 - (초깃값)']] },
    syntax: 'auto | <string>', init: 'auto', inh: true, anim: false,
    see: ['hyphens', 'overflow-wrap', 'word-break', 'html:attr-lang', 'text-wrap'],
    kw: '하이픈바꾸기 하이픈문자 줄 끝 하이픈 끊는 표 소프트 하이픈 shy hyphenation 최소 글자 수 hyphenate-limit-chars',
  },
  {
    id: '-webkit-text-stroke', name: '-webkit-text-stroke', ko: '글자 테두리 긋기', cat: 'text', lv: 3, kind: 'prop',
    easy: '글자의 윤곽을 따라 테두리 선을 그어요. 굵기와 색을 띄어서 적고, 속을 비우면 테두리만 남은 글자가 돼요.',
    pro: '-webkit-text-stroke-width(굵기)와 -webkit-text-stroke-color(색)를 묶은 단축 속성이에요. 이름에 -webkit- 이 붙었지만 크롬, 사파리, 파이어폭스가 모두 지원하고, 브라우저들이 맞춰 가는 호환 명세(Compatibility)에도 올라 있어요. 선은 윤곽의 가운데에 그어져서 안쪽 절반이 글자 속을 덮어요. paint-order: stroke fill 을 주면 선을 먼저 그리고 그 위에 속을 칠해서 글자가 가늘어지지 않아요. 굵기는 길이나 thin, medium, thick 으로 적어요.',
    tips: ['테두리만 남기려면 -webkit-text-fill-color: transparent 를 함께 줘요.', '표준 속성만 쓰려면 SVG 의 text 요소에 stroke 를 주거나, text-shadow 를 여러 방향으로 겹쳐 둘러요.', '굵게 그을수록 한글 받침처럼 획이 많은 글자는 속이 메워져요. 굵은 글꼴이나 큰 글자에 써요.'],
    demo: { html: BIG, css: STROKE_CSS, vals: [['2px #3451c6', '파랑 2px 테두리'], ['6px #b3400a', '주황 6px 테두리. 속이 메워져요'], ['1px #222', '가는 검은 테두리'], ['0', '테두리 없음 (초깃값)']] },
    syntax: "<'-webkit-text-stroke-width'> || <'-webkit-text-stroke-color'>", init: '0 currentcolor', inh: true,
    parts: ['-webkit-text-stroke-width', '-webkit-text-stroke-color'],
    see: ['-webkit-text-fill-color', 'paint-order', 'text-shadow', 'stroke', 'idea-vendor-prefix'],
    kw: '글자 테두리 텍스트 테두리 글자 외곽선 윤곽선 아웃라인 글자 속 빈 글자 스트로크 text stroke outline 테두리 글씨',
    mdn: 'Web/CSS/-webkit-text-stroke',
  },
  {
    id: '-webkit-text-fill-color', name: '-webkit-text-fill-color', ko: '글자 속 칠하기', cat: 'text', lv: 3, kind: 'prop',
    easy: '글자 속을 칠할 색을 정해요. color 보다 먼저 쓰여요. background-clip: text 와 함께 transparent 를 주면 배경이 글자 모양대로 비쳐 보여요.',
    pro: '초깃값 currentcolor 는 color 를 그대로 따르고, 다른 색을 주면 글자 속만 그 색이 돼요. -webkit-text-stroke 처럼 currentcolor 를 쓰는 곳은 여전히 color 를 따라요. 다만 크롬은 밑줄도 이 색으로 그어요. background-clip: text 로 배경을 글자 모양으로 자르고 여기에 transparent 를 주면 그라디언트나 그림이 글자에 비쳐요. 이름에 -webkit- 이 붙었지만 호환 명세(Compatibility)에 있는 속성이라 크롬, 사파리, 파이어폭스가 모두 지원해요.',
    tips: ['그라디언트 글자는 color: transparent 로도 되지만, 그러면 테두리까지 투명해져요. 밑줄 색은 text-decoration-color 로 따로 적어야 브라우저마다 같아요.', '배경이 그림이면 그림을 못 받았을 때 글자가 안 보여요. 비슷한 색의 background-color 를 함께 줘요.', '@supports (background-clip: text) 로 감싸 두면 지원하지 않는 브라우저에서는 보통 글자로 보여요.'],
    demo: { html: BIG, css: FILL_CSS, base: 'background: linear-gradient(90deg, #3451c6, #b3400a); background-clip: text', vals: [['transparent', '속을 비워 배경 그라디언트가 비치게'], ['#3451c6', '파랑으로 칠하기. color 는 초록 그대로'], ['currentcolor', 'color 를 따라 초록으로 (초깃값)']] },
    syntax: '<color>', init: 'currentcolor', inh: true, anim: true,
    see: ['background-clip', '-webkit-text-stroke', 'color', 'fn-linear-gradient', 'at-supports', 'idea-gradient-text'],
    kw: '그러데이션 글자 그라데이션 텍스트 gradient text 무지개 글자 글자에 그림 글자 속 색 채우기 텍스트 채우기 배경 글자 모양',
    mdn: 'Web/CSS/-webkit-text-fill-color',
  },
  {
    id: 'initial-letter', name: 'initial-letter', ko: '첫 글자 크게 내려앉히기', cat: 'text', lv: 3, kind: 'prop',
    easy: '문단의 첫 글자를 여러 줄 높이로 키워서, 잡지처럼 본문 몇 줄에 걸쳐 내려앉게 해요. ::first-letter 에 줘요.',
    pro: '첫 숫자는 글자가 차지할 줄 수, 둘째 숫자는 내려앉을 줄 수예요. 3 은 세 줄 높이로 키워 세 줄을 내려앉히고, 3 2 는 세 줄 높이로 키워 두 줄만 내려앉혀 위로 솟게 해요. 둘째 자리에 drop(첫 숫자와 같게)이나 raise(한 줄만)를 적어도 돼요. 크롬과 사파리는 ::first-letter 에만 적용해요. 크롬은 2023년(110)부터 지원하고, 사파리는 -webkit-initial-letter 라고 적어야 하며, 파이어폭스는 아직 지원하지 않아요.',
    tips: ['사파리를 위해 -webkit-initial-letter 에 같은 값을 함께 적어요.', '첫 글자의 색과 굵기, 오른쪽 여백(margin-right)도 같은 ::first-letter 규칙에서 꾸며요.', '지원하지 않는 브라우저에서는 첫 글자가 보통 크기로 나와요. 그래도 읽히는 글에 써요.'],
    demo: { html: DROP, css: DROP_CSS, pseudo: '::first-letter', prop: '--drop', vals: [['3', '세 줄 높이로 키워 세 줄 내려앉히기'], ['3 2', '세 줄 높이, 두 줄만 내려앉아 위로 솟기'], ['2', '두 줄 높이'], ['normal', '키우지 않기 (초깃값)']] },
    syntax: 'normal | <number [1,∞]> <integer [1,∞]> | <number [1,∞]> && [ drop | raise ]?', init: 'normal', inh: false, anim: false,
    applies: '::first-letter (명세는 줄 맨 앞의 인라인 상자에도)',
    see: ['first-letter', 'float', 'line-height', 'font-size', 'at-supports', 'make-drop-cap'],
    kw: '드롭 캡 드롭캡 drop cap 첫 글자 크게 머리글자 잡지 첫 글자 장식 글자 이니셜 문단 첫 글자',
  },
  // ─── @규칙 ───
  {
    id: 'at-font-palette-values', name: '@font-palette-values', ko: '색 글꼴 팔레트 만들기', cat: 'at', lv: 3, kind: 'at', since: 2022,
    easy: '색 글꼴에 든 색 묶음(팔레트)에서 몇 가지 색만 바꾼 새 팔레트를 만들고 이름을 붙여요. 그 이름을 font-palette 에 적어 써요.',
    pro: '이름은 --trip 처럼 -- 로 시작해요. font-family 에 이 팔레트를 쓸 글꼴 이름을, base-palette 에 바탕이 될 팔레트를 번호나 light, dark 로 적어요. override-colors 에는 바꿀 색 번호와 새 색을 쉼표로 이어 적어요. 색 번호는 글꼴의 CPAL 표가 정한 차례라서 글꼴마다 뜻이 달라요. 만든 팔레트는 font-palette: --trip 으로 불러요. 색 글꼴이 아니면 아무 일도 일어나지 않아요.',
    tips: ['팔레트는 font-family 에 적은 글꼴에만 쓰여요. 같은 이름을 다른 글꼴에 쓰려면 규칙을 하나 더 만들어요.', '몇 번 색이 글자의 어느 부분인지는 글꼴마다 달라요. 글꼴 소개에서 먼저 알아봐요.', '어두운 화면용 팔레트를 하나 더 만들어 @media (prefers-color-scheme: dark) 안에서 바꿔 써도 돼요.'],
    code: `/* '여행 아이콘' 색 글꼴의 0번, 1번 색을 바꾼 팔레트 */
@font-palette-values --trip {
  font-family: '여행 아이콘';
  base-palette: 0;
  override-colors:
    0 #3451c6,
    1 #ffd65a;
}

.title {
  font-family: '여행 아이콘', sans-serif;
  font-size: 32px;
  font-palette: --trip;
}`,
    html: `<p class="title">제주 Jeju</p>
<p>'여행 아이콘' 이 색 글꼴이면 첫 줄이 파랑과 노랑으로 칠해져요.</p>
<p>여기서는 그 글꼴이 없어서 보통 글꼴로 보이고 색도 그대로예요.</p>`,
    syntax: '@font-palette-values <dashed-ident> { font-family: <family-name>#; base-palette: light | dark | <integer [0,∞]>; override-colors: [ <integer [0,∞]> <color> ]#; }',
    see: ['font-palette', 'at-font-face', 'at-font-feature-values', 'mq-prefers-color-scheme', 'font-family'],
    kw: '색 글꼴 팔레트 바꾸기 컬러 폰트 color font COLR CPAL override-colors base-palette 아이콘 글꼴 색 바꾸기 이모지 글꼴 색',
    mdn: 'Web/CSS/@font-palette-values',
  },
] satisfies CssEntry[]

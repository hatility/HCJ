// 새 속성 둘째 묶음: 모서리 모양 · 조각난 상자 · 가장자리 여백, 그림 자르기와 밝기, 줄과 낱말 맞추기, 글꼴 다듬기, 휴대폰 화면, 넘기는 점, 초점 차례
import type { CssEntry } from '../../types'
import { PIC } from '../stage'

// 무대 그림은 원래 크기가 없어요. 원래 크기를 기준으로 일하는 속성에는 크기를 적어 넣은 그림을 써요
const SIZED = PIC.replace('viewBox=', "width='160'%20height='100'%20viewBox=")
// 테두리와 그림자가 모서리 모양을 따라가는 것까지 보이는 표 한 장
const TICKET = '<div class="box"><b>제주 가는 표</b><span>10월 12일 아침</span></div>'
const TICKET_CSS = '.box { display: grid; place-content: center; width: 200px; height: 112px; border: 3px solid #3451c6; background: #dbe1ff; box-shadow: 0 8px 14px rgb(22 32 94 / 0.35); color: #16205e; }\n.box b { font-size: 18px; }'
// 좁은 줄에서 두 줄로 나뉘는 형광펜 글
const BREAK = '<p class="line"><span class="box">내일 제주에는 오후부터 비가 와요</span></p>'
const BREAK_CSS = '.line { margin: 0; width: 176px; font-size: 19px; line-height: 2.3; text-align: left; word-break: keep-all; }\n.box { padding: 5px 12px; border: 2px solid #b3400a; border-radius: 14px; background: #ffe9a8; }'
// 문단마다 위아래 여백이 있는 카드. 상자와 첫 문단 사이가 값마다 달라요
const TRIM = '<div class="box">\n  <p>오늘 서울은 맑아요.</p>\n  <p>내일은 비가 와요.</p>\n</div>'
const TRIM_CSS = '.box { width: 210px; padding: 8px; border: 2px dashed #9aa5e8; background: #eef0ff; text-align: left; }\n.box p { margin: 20px 0; padding: 4px 10px; background: #3451c6; color: #fff; }'
// 톱니가 있는 우표 틀과, 가장자리로 갈수록 흐린 틀. 검은 곳만 남아요.
// 크롬은 SVG 조각을 이어 붙이면 이음매에 흰 줄이 보여서 작은 PNG(120 × 120)로 만들었어요. 25px 는 카드로 줄여도 픽셀에 딱 떨어지는 두께예요
const STAMP = 'url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAB4BAMAAADLSivhAAAAMFBMVEUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaPxwLAAAAEHRSTlMAESIzRFVmd4iZqrvM3e7/dpUBFQAAAMxJREFUeNrtmbEOgzAQQ08d+Qrm/By/VHWOxH+w9G86oEqml0B3x+1mD8iKdBDdHW9xYI+mFbwLvLt9gncBzOluAO+i4p52ykPSbRHllXbJQ849rmdBE+PaG/L7FacI1+7ee8Br/naf1zmvnDuv/RfFyrWlhk1jxX1Uy1hxW5KCQX3WrGJYW0CQi9liaVTSkmjrqf0YZpgZZoaZYWaYGWaGmWFmmBlmhplhZpgZZoaZYWaYGWaGmWH/YpgQvyjBjxI5SWGXFLNpAZ8QLR7hkwbAXDqMxQAAAABJRU5ErkJggg==")'
const SOFT = "url(\"data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='60'%20height='60'%3E%3Cfilter%20id='b'%3E%3CfeGaussianBlur%20stdDeviation='4'/%3E%3C/filter%3E%3Crect%20x='10'%20y='10'%20width='40'%20height='40'%20filter='url(%23b)'/%3E%3C/svg%3E\")"
const EDGE = `<img class="box" src="${PIC}" alt="산과 해">\n<p class="note">이 브라우저는 아직 몰라서 자르지 않은 그림이 보여요.</p>`
const EDGE_CSS = `.box {\n  --stamp: ${STAMP};\n  --soft: ${SOFT};\n  display: block;\n  width: 200px;\n  height: 150px;\n  margin: 0 auto;\n  object-fit: cover;\n}\n.note {\n  display: none;\n  margin: 8px 0 0;\n  color: #b3400a;\n  font-size: 12px;\n}\n@supports not ((-webkit-mask-box-image: none) or (mask-border: none)) {\n  .note { display: block; }\n}`
// HDR 화면이 없어도 차이가 보이게, 눈부심을 그림으로 흉내 내요. 왼쪽은 늘 그대로고 오른쪽만 값을 따라가요
const GLOW = '<div class="pair">\n  <div>\n    <div class="photo"></div>\n    <div class="bar"><i></i></div>\n    누르지 않은 사진\n  </div>\n  <div class="box">\n    <div class="photo"></div>\n    <div class="bar"><i></i></div>\n    값을 준 사진\n  </div>\n</div>\n<p class="tip">막대의 세로줄이 화면의 흰색이에요. 흉내 낸 그림이에요.</p>'
const GLOW_CSS = '.pair { display: flex; justify-content: center; gap: 14px; font-size: 12px; }\n.photo { width: 112px; height: 78px; background: radial-gradient(circle, #fff 18px, #ffd65a 36px, #1f2a5c 68px); }\n.bar { position: relative; height: 8px; margin: 5px 0 2px; background: linear-gradient(#16205e, #16205e) 40px 0 / 2px 100% no-repeat #e4e6ef; }\n.bar i { display: block; width: 100%; height: 100%; background: #ffb300; opacity: 0.7; }\n@container style(--limit: constrained) {\n  .photo { background: radial-gradient(circle, #ffe9a8 14px, #1f2a5c 25px); }\n  .bar i { width: 58px; }\n}\n@container style(--limit: standard) {\n  .photo { background: radial-gradient(circle, #ffe9a8 14px, #1f2a5c 15px); }\n  .bar i { width: 41px; }\n}\n.tip { margin: 8px 0 0; color: #666; font-size: 12px; }'
// 긴 낱말과 짧은 낱말이 섞인 좁은 영어 문단
const LIMIT = '<p class="box" lang="en">Tomorrow in Jeju: wonderful weather, unbelievable sunshine.</p>'
const LIMIT_CSS = '.box { margin: 0; width: 96px; padding: 4px 8px; font-size: 15px; text-align: left; background: #dbe1ff; }'
// 따옴표로 시작하는 글. 점선이 글 상자의 왼쪽 끝이에요
const HANG = '<div class="box">\n  <p>“비가 와요.<br>우산을 챙겨요.”</p>\n</div>\n<p class="note">이 브라우저는 아직 몰라서 text-indent 로 흉내 냈어요.</p>'
const HANG_CSS = '.box { width: 196px; margin: 0 auto; padding-left: 1px; border-left: 2px dotted #b3400a; }\n.box p { margin: 0; font-size: 28px; font-weight: 700; text-align: left; }\n.note { display: none; margin: 10px 0 0; color: #b3400a; font-size: 12px; }\n@supports not (hanging-punctuation: first) {\n  .note { display: block; }\n  @container style(--hang: first) {\n    .box p { text-indent: -0.42em; }\n  }\n}'
// 글자 수가 저마다 다른 이름표. 너비는 모두 같아요
const LABELS = '<ul class="list">\n  <li><b class="box">도시</b>제주</li>\n  <li><b class="box">준비물</b>우산, 지도</li>\n  <li><b class="box">머무는 날</b>사흘</li>\n</ul>'
const LABELS_CSS = '.list { margin: 0; padding: 0; list-style: none; text-align: left; }\n.list li { display: flex; gap: 12px; margin: 6px 0; font-size: 17px; }\n.box { width: 104px; padding: 0 8px; background: #dbe1ff; color: #16205e; }'

// 한자 한 글자에 세 글자짜리 덧말. 앞의 것은 한글 옆, 뒤의 것은 빈칸 옆이에요. 아래 줄은 견줘 보라고 늘 걸치지 않아요
const OVER = '<p class="line"><ruby class="box">海<rt>바닷가</rt></ruby>에 <ruby class="box">虹<rt>무지개</rt></ruby> 보러 가요</p>\n<p class="line ref"><ruby>海<rt>바닷가</rt></ruby>에 <ruby>虹<rt>무지개</rt></ruby> 보러 가요</p>\n<p class="tip">위가 고른 값, 아래는 글자 위로 걸치지 않은 줄이에요.</p>'
const OVER_CSS = '.line { width: fit-content; margin: 0 auto 8px; font-size: 26px; line-height: 1.9; background: #dbe1ff; }\nrt { background: rgb(255 214 90 / 0.75); }\n.ref { ruby-overhang: none; background: #eee; }\n.tip { margin: 0; color: #666; font-size: 12px; }'
// 두 줄짜리 상자와 이름표. 점선이 이름표의 글자가 앉은 선이에요
const BASE = '<p class="line"><i class="rule"></i>준비물 <span class="box">우산<br>지도</span></p>'
const BASE_CSS = '.line { width: 210px; margin: 0; padding: 34px 0; font-size: 20px; text-align: left; }\n.rule { display: inline-block; position: relative; width: 210px; margin-right: -210px; border-bottom: 2px dashed #b3400a; }\n.box { margin-left: 8px; padding: 4px 14px; background: #dbe1ff; color: #16205e; }'
// 어두운 바탕의 흰 글. 맥이 아니어도 차이가 보이게 돋보기 안은 글자 테두리로 흉내 내요
const SMOOTH = '<div class="box">\n  <p>오늘의 날씨<br>제주는 맑아요</p>\n  <div class="lens">맑</div>\n</div>\n<p class="tip">돋보기는 맥에서 달라지는 굵기를 흉내 낸 그림이에요.</p>'
const SMOOTH_CSS = '.box { display: flex; align-items: center; justify-content: center; gap: 18px; padding: 12px 18px; background: #16205e; color: #fff; text-align: left; }\n.box p { margin: 0; font-size: 17px; }\n.lens { display: grid; place-items: center; width: 84px; height: 84px; border: 3px solid #9aa5e8; border-radius: 50%; font-size: 56px; line-height: 1; -webkit-text-stroke: 3px #fff; }\n@container style(--smooth: antialiased) {\n  .lens { -webkit-text-stroke-width: 0; }\n}\n.tip { margin: 8px 0 0; color: #666; font-size: 12px; }'
// 세운 휴대폰과 눕힌 휴대폰. 컴퓨터에서는 안 보이는 일이라 글자 크기를 그림으로 흉내 내요
const TURN = '<div class="box">\n  <div class="phone">제주는 맑고 바람이 세요.</div>\n  <div class="phone wide">제주는 맑고 바람이 세요.</div>\n</div>\n<p class="tip">휴대폰을 눕혔을 때를 흉내 낸 그림이에요.</p>'
const TURN_CSS = '.box { display: flex; align-items: center; justify-content: center; gap: 16px; }\n.phone { width: 66px; height: 112px; overflow: hidden; padding: 12px 6px; border: 3px solid #16205e; border-radius: 12px; background: #eef0ff; font-size: 10px; line-height: 1.5; text-align: left; word-break: keep-all; box-sizing: border-box; }\n.wide { width: 136px; height: 72px; padding: 8px 14px; font-size: 15px; }\n@container style(--adjust: 100%) {\n  .wide { font-size: 10px; }\n}\n@container style(--adjust: 130%) {\n  .phone { font-size: 13px; }\n}\n.tip { margin: 8px 0 0; color: #666; font-size: 12px; }'
// 날마다 잰 기온을 모두 더해 날수로 나누는 평균 수식
const MEAN = '<math class="box">\n  <mrow>\n    <mi>T</mi><mo>=</mo>\n    <mfrac><mn>1</mn><mi>n</mi></mfrac>\n    <munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover>\n    <msub><mi>t</mi><mi>i</mi></msub>\n  </mrow>\n</math>\n<p class="tip">날마다 잰 기온의 평균</p>'
const MEAN_CSS = '.box { font-size: 30px; }\n.tip { margin: 10px 0 0; color: #666; font-size: 12px; }'
// 손가락이 누르고 있는 목록. 덧칠 색(--tap)을 진짜 속성과 그림에 함께 써요
const TAP = '<div class="phone">\n  <a href="#">서울 날씨</a>\n  <a class="box" href="#">제주 날씨<i class="finger"></i></a>\n  <a href="#">부산 날씨</a>\n</div>\n<p class="tip">누르고 있는 순간을 흉내 낸 그림이에요.</p>'
const TAP_CSS = '.phone { width: 176px; margin: 0 auto; border: 3px solid #16205e; border-radius: 14px; background: #fff; overflow: hidden; text-align: left; }\n.phone a { display: block; position: relative; padding: 7px 14px; border-bottom: 1px solid #d5d9e0; color: #16205e; text-decoration: none; }\n.phone a:last-child { border: 0; }\n.phone .box { background: linear-gradient(var(--tap), var(--tap)); }\n.finger { position: absolute; right: 20px; top: 12px; width: 24px; height: 24px; border: 2px solid #16205e; border-radius: 50%; background: rgb(255 255 255 / 0.6); }\n.tip { margin: 8px 0 0; color: #666; font-size: 12px; }'
// 예약 카드. 잠기면 흐리게 하는 것은 이 무대의 opacity 예요
const LOCK = '<div class="box">\n  <div class="card">\n    <b>제주 여행</b>\n    <input value="10월 12일" aria-label="떠나는 날">\n    <button type="button">예약하기</button>\n  </div>\n  <p class="tip on">잠겼어요. 누르지도 적지도 못해요.</p>\n  <p class="tip off">누르고 적을 수 있어요.</p>\n  <p class="note">이 브라우저는 아직 몰라서 흐려 보여도 눌려요.</p>\n</div>'
const LOCK_CSS = '.card { display: grid; gap: 8px; width: 190px; margin: 0 auto; padding: 10px 14px; border: 1px solid #9aa5e8; background: #fff; text-align: left; }\n.card input { box-sizing: border-box; width: 100%; padding: 4px 8px; font: inherit; }\n.card button { padding: 5px 8px; border: 0; background: #3451c6; color: #fff; font: inherit; }\n.tip { margin: 8px 0 0; color: #666; font-size: 12px; }\n.on { display: none; }\n@container style(--act: inert) {\n  .card > * { opacity: 0.4; }\n  .on { display: block; }\n  .off { display: none; }\n}\n.note { display: none; margin: 8px 0 0; color: #b3400a; font-size: 12px; }\n@supports not (interactivity: inert) {\n  @container style(--act: inert) {\n    .on { display: none; }\n    .note { display: block; }\n  }\n}'
// 한 장씩 넘기는 도시 카드. 점의 자리는 scroll-marker-group 이, 점의 모양은 ::scroll-marker 가 맡아요
const DOTS = '<div class="box">\n  <div>서울<br>맑음</div>\n  <div>부산<br>흐림</div>\n  <div>제주<br>비</div>\n</div>'
const DOTS_CSS = '.box { display: flex; width: 220px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }\n.box > div { flex: 0 0 100%; box-sizing: border-box; padding: 18px; scroll-snap-align: center; background: #3451c6; color: #fff; font-size: 18px; }\n.box > div:nth-child(2) { background: #4f7a5a; }\n.box > div:nth-child(3) { background: #b3400a; }\n.box::scroll-marker-group { display: flex; align-items: center; justify-content: center; gap: 10px; height: 36px; }\n.box > div::scroll-marker { content: ""; width: 12px; height: 12px; border: 2px solid #3451c6; border-radius: 50%; }\n.box > div::scroll-marker:target-current { background: #3451c6; }'
// 긴 시간표. 지금 시각의 줄이 처음부터 보이는지 달라요
const NOW = '<div class="list">\n  <p>아침 8시 맑음</p>\n  <p>아침 9시 맑음</p>\n  <p>아침 10시 흐림</p>\n  <p>아침 11시 흐림</p>\n  <p class="box">지금 12시 비</p>\n  <p>낮 1시 비</p>\n  <p>낮 2시 흐림</p>\n  <p>낮 3시 맑음</p>\n</div>'
const NOW_CSS = '.list { width: 190px; height: 112px; overflow-y: auto; border: 2px solid #9aa5e8; background: #fff; text-align: left; }\n.list p { margin: 0; padding: 6px 12px; border-bottom: 1px solid #e4e6ef; }\n.list .box { background: #ffd65a; font-weight: 700; }'
// order 로 자리를 바꾼 링크. 동그라미 숫자는 Tab 을 눌렀을 때 초점이 가는 차례예요
const FLOW = '<div class="box">\n  <a class="a" href="#">저녁</a>\n  <a class="b" href="#">아침</a>\n  <a class="c" href="#">낮</a>\n</div>\n<p class="tip">동그라미 숫자가 Tab 이 가는 차례예요.</p>\n<p class="note">이 브라우저는 아직 몰라서 늘 HTML 차례로 가요.</p>'
const FLOW_CSS = '.box { display: flex; justify-content: center; gap: 12px; padding-top: 14px; }\n.box a { position: relative; padding: 16px 16px 10px; background: #dbe1ff; color: #16205e; font-weight: 600; text-decoration: none; }\n.a { order: 3; }\n.b { order: 1; }\n.c { order: 2; }\n.box a::before { position: absolute; left: 50%; top: -14px; width: 26px; margin-left: -13px; border-radius: 50%; background: #b3400a; color: #fff; line-height: 26px; }\n.a::before { content: "1"; }\n.b::before { content: "2"; }\n.c::before { content: "3"; }\n@container style(--flow: flex-visual) {\n  .a::before { content: "3"; }\n  .b::before { content: "1"; }\n  .c::before { content: "2"; }\n}\n.tip { margin: 12px 0 0; color: #666; font-size: 12px; }\n.note { display: none; margin: 4px 0 0; color: #b3400a; font-size: 12px; }\n@supports not (reading-flow: flex-visual) {\n  .note { display: block; }\n}'
// 높이를 정해 둔 세 단. 단 사이의 줄로 어디까지 찼는지 보여요
const FILL = '<div class="box">서울은 맑고 부산은 흐려요. 제주에는 오후부터 비가 와요. 우산과 겉옷을 챙겨요. 밤에는 바람이 세져요.</div>'
const FILL_CSS = '.box { columns: 3; column-gap: 14px; column-rule: 1px solid #9aa5e8; width: 250px; height: 124px; padding: 8px 10px; box-sizing: border-box; background: #eef0ff; text-align: left; word-break: keep-all; }'

export default [
  // ─── 테두리 ───
  {
    id: 'corner-shape', name: 'corner-shape', ko: '모서리 모양', cat: 'border', lv: 3, kind: 'prop',
    easy: '모서리를 어떤 모양으로 깎을지 정해요. 둥근 모서리뿐 아니라 표처럼 파낸 모서리, 비스듬히 깎은 모서리도 그림 없이 만들어요.',
    pro: '크롬은 139(2025년 8월)부터, 사파리는 27.3(2026년 12월)부터 돼요. 모르는 브라우저에서는 그냥 둥근 모서리가 보여요. 깎을 자리의 크기는 border-radius 가 정하고, corner-shape 는 그 안의 선 모양만 바꿔요. 그래서 border-radius 가 0 이면 아무 일도 없어요. 값은 왼쪽 위부터 시계 방향으로 넷까지 적어요. superellipse() 에 수를 넣으면 휘는 정도를 직접 정해요. bevel 은 0, round 는 1, squircle 은 2 와 같아요.',
    tips: ['테두리와 그림자도 깎은 모양을 따라가요. clip-path 로 깎으면 둘 다 잘려 나가요.', '모르는 브라우저에서도 어색하지 않게, 둥근 모서리로 보아도 괜찮은 크기를 border-radius 에 적어요.'],
    demo: { html: TICKET, css: TICKET_CSS, base: 'border-radius: 28px', vals: [['scoop', '안쪽으로 둥글게 파내기'], ['squircle', '네모와 동그라미의 중간'], ['bevel', '비스듬히 깎기'], ['notch', '네모나게 따내기'], ['bevel round', '두 대각선을 다르게'], ['round', '둥글게 (초깃값)']] },
    syntax: "<'corner-top-left-shape'>{1,4}", init: 'round', inh: false, anim: true, applies: 'border-radius 를 줄 수 있는 모든 요소',
    see: ['border-radius', 'border-radius-corners', 'clip-path', 'make-ticket', 'mask-border', 'fn-superellipse'], kw: '모서리 모양 스퀘어클 깎은 모서리 파낸 모서리 쿠폰 티켓 앱 아이콘 superellipse',
  },
  {
    id: 'box-decoration-break', name: 'box-decoration-break', ko: '줄마다 온전한 테두리', cat: 'border', lv: 3, kind: 'prop',
    easy: '글이 다음 줄로 넘어가면 테두리와 배경이 줄 끝에서 뚝 잘려요. clone 을 적으면 줄마다 온전한 상자를 따로 그려요. 형광펜이나 글 속 이름표에 써요.',
    pro: '처음 값 slice 는 길게 이어 그린 상자 하나를 잘라 나눈 모습이에요. clone 은 조각마다 테두리, 안쪽 여백, 둥근 모서리, 그림자, 배경을 새로 그려요. 사파리는 -webkit- 을 붙인 이름만 알고, 크롬도 130(2024년 10월) 전에는 그랬어요. 그래서 두 이름을 함께 적어요. 단이나 쪽 사이에서 나뉜 블록 상자는 파이어폭스와 크롬(130 부터)에서만 돼요.',
    tips: ['clone 이면 배경 그라디언트도 줄마다 처음부터 다시 그려져요.', '안쪽 여백이 윗줄과 겹치지 않게 line-height 를 넉넉히 줘요.'],
    demo: { html: BREAK, css: BREAK_CSS, base: '-webkit-box-decoration-break: var(--break); box-decoration-break: var(--break)', prop: '--break', vals: [['clone', '줄마다 온전한 상자'], ['slice', '한 상자를 잘라 나누기 (초깃값)']] },
    syntax: 'slice | clone', init: 'slice', inh: false, anim: false,
    see: ['display-inline', 'border-radius', 'break-inside', 'html:mark', 'columns'], kw: '형광펜 줄바꿈 테두리 잘림 배경 잘림 clone 여러 줄 배경 padding 줄마다',
  },

  // ─── 상자 ───
  {
    id: 'margin-trim', name: 'margin-trim', ko: '가장자리 여백 없애기', cat: 'box', lv: 3, kind: 'prop',
    easy: '상자 안 첫째 요소의 위 여백과 마지막 요소의 아래 여백을 없애요. 글 사이는 그대로 두고, 카드 위아래가 유난히 넓게 비는 것만 고쳐요.',
    pro: '사파리 16.4(2023년 3월)와 크롬 155(2026년 10월)부터 되고, 파이어폭스는 아직 몰라요. 여백은 자식이 갖고 있지만 없애는 일은 부모에 적어요. block 은 위아래 모두, block-start 는 첫째의 위, block-end 는 마지막의 아래만 없애요. 사파리 27.2 까지는 inline 값과 플렉스 · 그리드에서도 통하지만, 표준에서 빠져 27.3 부터는 안 돼요.',
    tips: ['파이어폭스까지 챙기려면 :first-child 에 margin-top: 0, :last-child 에 margin-bottom: 0 을 적어요.', '플렉스나 그리드에서 gap 으로 사이를 띄우면 처음부터 가장자리 여백이 생기지 않아요.'],
    demo: { html: TRIM, css: TRIM_CSS, vals: [['block', '위와 아래 모두 없애기'], ['block-start', '첫째의 위만'], ['block-end', '마지막의 아래만'], ['none', '없애지 않기 (초깃값)']] },
    syntax: 'none | block | [ block-start || block-end ]', init: 'none', inh: false, anim: false, applies: '블록 컨테이너와 다단 컨테이너',
    see: ['margin', 'idea-margin-collapse', 'first-child', 'last-child', 'gap', 'vs-gap-margin'], kw: '첫 문단 여백 마지막 여백 제거 카드 위아래 여백 margin 겹침 빈칸 생김',
  },

  // ─── 효과 ───
  {
    id: 'mask-border', name: 'mask-border', ko: '그림으로 가장자리 깎기', cat: 'effect', lv: 3, kind: 'prop',
    easy: '작은 그림 하나를 틀로 삼아 요소의 가장자리를 깎아요. 우표의 톱니나 흐린 테두리처럼 되풀이되는 모양을 어떤 크기의 상자에도 둘러요.',
    pro: '사파리는 17.2 부터 이 이름으로 되고, 크롬은 159 까지도 옛 이름인 -webkit-mask-box-image 로만 돼요. 파이어폭스는 둘 다 몰라요. 값을 적는 차례는 border-image 와 같아요. 그림, 그림에서 잘라 쓸 너비, / 뒤에 상자에 그릴 두께, 채우는 법이에요. 그림의 색은 쓰지 않고 투명한 정도만 봐서, 칠한 곳은 남고 빈 곳은 잘려요.',
    tips: ['사파리는 fill 을 빼면 가운데가 통째로 비어요. fill 을 꼭 적어요.', '모르는 브라우저에서는 네모난 그림이 그대로 보여요. 그래도 괜찮은 꾸밈에만 써요.', 'round 는 톱니가 중간에 끊기지 않게 크기를 조금 바꿔 개수를 맞춰요.'],
    demo: { html: EDGE, css: EDGE_CSS, base: '-webkit-mask-box-image: var(--edge); mask-border: var(--edge)', prop: '--edge', vals: [['var(--stamp) 40 fill / 25px round', '우표 톱니'], ['var(--stamp) 40 fill / 50px round', '톱니를 두 배로'], ['var(--soft) 24 fill / 24px', '가장자리를 흐리게'], ['none', '깎지 않기 (초깃값)']] },
    syntax: "<'mask-border-source'> || <'mask-border-slice'> [ / <'mask-border-width'>? [ / <'mask-border-outset'> ]? ]? || <'mask-border-repeat'> || <'mask-border-mode'>", init: 'none', inh: false, anim: true,
    see: ['mask', 'mask-image', 'border-image', 'clip-path', 'corner-shape', 'idea-vendor-prefix'], kw: '우표 모양 톱니 테두리 찢어진 종이 흐린 가장자리 webkit-mask-box-image 마스크 테두리',
  },
  {
    id: 'object-view-box', name: 'object-view-box', ko: '그림의 한 부분만', cat: 'effect', lv: 3, kind: 'prop',
    easy: '그림에서 고른 네모 부분만 그림 전체인 것처럼 보여 줘요. 사진 파일을 자르지 않고 해나 사람만 크게 보이고 싶을 때 써요.',
    pro: '크롬은 104(2022년 8월)부터, 사파리는 27.3(2026년 12월)부터 돼요. 파이어폭스는 아직 몰라요. inset() 은 네 변에서 잘라 낼 만큼을, xywh() 는 시작 자리와 너비, 높이를 적어요. 고른 부분이 그림의 원래 크기 노릇을 해서, width 만 정하면 높이는 그 부분의 비율을 따라가요. object-fit 과 object-position 은 그다음에 적용돼요. inset() 에 음수를 적으면 그림 둘레에 빈 자리가 생겨요.',
    tips: ['transition 이 돼서 마우스를 올렸을 때 한 곳으로 천천히 다가가는 효과를 낼 수 있어요.', '안 보이는 부분까지 파일은 모두 내려받아요. 용량을 줄이려면 파일을 잘라야 해요.'],
    demo: { html: `<img class="box" src="${SIZED}" alt="산과 해">`, css: '.box { display: block; width: 216px; background: #eef0ff; }', vals: [['inset(4% 4% 46% 46%)', '해가 있는 쪽만'], ['xywh(4px 38px 96px 60px)', '왼쪽 산만'], ['inset(-20%)', '둘레에 빈 자리 두기'], ['none', '그림 전체 (초깃값)']] },
    syntax: 'none | <basic-shape-rect>', init: 'none', inh: false, anim: true, applies: '대체 요소',
    see: ['object-fit', 'object-position', 'html:img', 'clip-path', 'aspect-ratio', 'fn-basic-shape'], kw: '사진 자르기 크롭 확대 일부분만 보이기 crop zoom 이미지 잘라서 보이기',
  },
  {
    id: 'dynamic-range-limit', name: 'dynamic-range-limit', ko: 'HDR 밝기 누르기', cat: 'effect', lv: 3, kind: 'prop',
    easy: 'HDR 사진과 영상은 화면의 흰색보다도 밝게 빛나요. 옆의 글이 어두워 보일 만큼 눈부시면 이 속성으로 가장 밝은 곳을 눌러요.',
    pro: '크롬 136(2025년 4월)과 사파리 26(2025년 9월)부터 되고 파이어폭스는 아직 몰라요. standard 는 화면의 흰색까지만, constrained 는 흰색보다 조금 더 밝게, no-limit 은 훨씬 밝게 보여 줘요. 물려받는 속성이라 상자 하나에 적으면 안의 사진에 모두 통해요. 보통 사진이나 HDR 을 못 보여 주는 화면에서는 어떤 값이든 똑같아요.',
    tips: ['작은 사진이 줄지어 있는 목록은 constrained 로 누르고, 크게 연 한 장만 no-limit 으로 풀어요.', 'HDR 화면인지는 @media (dynamic-range: high) 로 알아봐요.'],
    demo: { html: GLOW, css: GLOW_CSS, base: 'dynamic-range-limit: var(--limit)', prop: '--limit', vals: [['standard', '화면의 흰색까지만'], ['constrained', '흰색보다 조금 더 밝게'], ['no-limit', '훨씬 밝게 (초깃값)']] },
    syntax: 'standard | no-limit | constrained | <dynamic-range-limit-mix()>', init: 'no-limit', inh: true, anim: true,
    see: ['mq-dynamic-range', 'mq-color-gamut', 'fn-brightness', 'html:img', 'html:video'], kw: 'HDR 사진 눈부심 너무 밝은 사진 휴대폰 사진 밝기 하이라이트 고명암비',
  },
  {
    id: '-webkit-box-reflect', name: '-webkit-box-reflect', ko: '물에 비친 모습', cat: 'effect', lv: 3, kind: 'prop',
    easy: '요소 바로 옆에 거울에 비친 모습을 그려요. 호수에 비친 산이나 바닥에 비친 제목처럼 꾸밀 때 써요.',
    pro: '표준이 아닌 속성이에요. 크롬과 사파리에서는 오래전부터 되지만 파이어폭스에서는 비친 모습이 안 나와요. 값은 비출 쪽(below, above, left, right), 띄울 거리, 덧씌울 그림 차례로 적어요. 덧씌운 그림이 투명한 곳은 비친 모습도 투명해져요. 그래서 아래로 갈수록 진한 그라디언트를 넣으면 가까운 쪽은 또렷하고 멀수록 옅어요.',
    tips: ['비친 모습은 자리를 차지하지 않아서 아래 글과 겹쳐요. margin-bottom 으로 자리를 비워 둬요.', '크롬은 none 이라는 값을 몰라요. 없앨 때는 initial 을 적어요.', '모든 브라우저에서 보여야 하면 같은 그림을 하나 더 놓고 scale: 1 -1 로 뒤집은 뒤 mask 로 흐려요.'],
    demo: { html: `<img class="box" src="${PIC}" alt="산과 해">`, css: '.box { display: block; width: 100px; height: 80px; margin: 0 auto 78px; object-fit: cover; }', vals: [['below 2px linear-gradient(transparent 20%, rgb(0 0 0 / 0.6))', '아래로 갈수록 옅게'], ['below', '바로 아래에 그대로'], ['right 8px', '오른쪽에 8픽셀 띄워서'], ['initial', '비추지 않기 (초깃값으로)']] },
    syntax: '[ above | below | right | left ]? <length>? <image>?', init: 'none', inh: false, anim: false,
    see: ['transform', 'fn-scale', 'mask', 'fn-linear-gradient', 'idea-vendor-prefix'], kw: '반사 거울 물에 비친 그림자 리플렉션 reflection 뒤집힌 그림',
  },

  // ─── 글자 ───
  {
    id: 'hyphenate-limit-chars', name: 'hyphenate-limit-chars', ko: '끊을 낱말 길이', cat: 'text', lv: 3, since: 2026, kind: 'prop',
    easy: 'hyphens: auto 로 영어 낱말을 줄 끝에서 끊을 때, 몇 글자 이상인 낱말만 끊을지 정해요. 짧은 낱말까지 토막 나서 읽기 힘들 때 써요.',
    pro: '크롬 109(2023년 1월)와 파이어폭스 137(2025년 4월)부터, 사파리는 27.3(2026년 12월)부터 돼요. 수는 셋까지 적어요. 차례대로 낱말 전체, 하이픈 앞, 하이픈 뒤에 있어야 할 가장 적은 글자 수예요. 셋째를 빼면 둘째와 같아요. auto 는 브라우저가 정하는데, 표준은 낱말 전체 다섯 글자, 앞뒤 두 글자씩을 권해요.',
    tips: ['제목에서는 hyphens: manual 로 아예 끊지 않는 쪽이 읽기 좋아요.', '낱말을 끊으려면 문서에 lang="en" 처럼 언어가 적혀 있어야 해요.'],
    demo: { html: LIMIT, css: LIMIT_CSS, base: 'hyphens: auto', vals: [['10', '열 글자부터 끊기'], ['5 4 4', '앞뒤에 네 글자는 남기기'], ['auto', '브라우저에 맡기기 (초깃값)']] },
    syntax: '[ auto | <integer [0,∞]> ]{1,3}', init: 'auto', inh: true, anim: true,
    see: ['hyphens', 'hyphenate-character', 'overflow-wrap', 'text-wrap', 'html:attr-lang'], kw: '하이픈 글자 수 영어 낱말 끊김 줄바꿈 단어 잘림 hyphenation 최소 글자',
  },
  {
    id: 'hanging-punctuation', name: 'hanging-punctuation', ko: '부호를 밖으로', cat: 'text', lv: 3, kind: 'prop',
    easy: '글 맨 앞의 따옴표를 글 상자 밖으로 내보내요. 따옴표 때문에 첫 글자가 밀려 보이지 않게, 글자끼리 왼쪽을 맞출 때 써요.',
    pro: '사파리에서만 10 부터 되고, 크롬과 파이어폭스는 아직 몰라요. first 는 첫 줄 맨 앞의 여는 따옴표와 괄호를, last 는 마지막 줄 끝의 닫는 따옴표와 괄호를 내보내요. allow-end 는 줄 끝의 쉼표와 마침표가 안에 들어가지 않을 때만 밖에 두고, force-end 는 늘 밖에 둬요. 키보드로 치는 곧은 따옴표는 사파리 26.5 부터 내보내요.',
    tips: ['밖으로 나간 부호는 상자의 overflow: hidden 이나 화면 끝에 잘려요. 왼쪽에 여백을 남겨 둬요.', '다른 브라우저에서는 인용문에 text-indent: -0.42em 을 적어 비슷하게 맞춰요. 값은 글꼴마다 달라요.'],
    demo: { html: HANG, css: HANG_CSS, base: 'hanging-punctuation: var(--hang)', prop: '--hang', vals: [['first', '여는 따옴표를 밖으로'], ['none', '상자 안에 두기 (초깃값)']] },
    syntax: 'none | [ first || [ force-end | allow-end ] || last ]', init: 'none', inh: true, anim: false,
    see: ['text-indent', 'quotes', 'text-align', 'html:blockquote', 'text-spacing-trim', 'line-break'], kw: '따옴표 밖으로 인용문 왼쪽 맞춤 문장 부호 매달기 걸침 들여쓰기 어긋남',
  },
  {
    id: 'text-justify', name: 'text-justify', ko: '양 끝 맞춤 간격', cat: 'text', lv: 3, kind: 'prop',
    easy: 'text-align: justify 로 양 끝을 맞출 때 남는 자리를 낱말 사이에 둘지, 글자 사이에 둘지 정해요. 글자 수가 다른 이름표의 양 끝을 맞출 때 써요.',
    pro: '파이어폭스 55 와 크롬 145(2026년 2월)부터 되고 사파리는 아직 몰라요. inter-word 는 띄어쓰기만 넓히고, inter-character 는 글자 사이를 모두 넓혀요. auto 는 글을 보고 브라우저가 고르는데, 한글은 낱말 사이를, 일본어는 글자 사이를 벌려요. none 은 justify 를 적었어도 벌리지 않아요. 글자 자체는 그대로라서 찾기와 복사에도 문제가 없어요.',
    tips: ['justify 는 마지막 줄을 벌리지 않아요. 한 줄짜리 이름표에는 text-align-last: justify 를 함께 적어요.', '이름표에 전각 빈칸을 넣어 맞추면 화면 낭독기가 낱말을 끊어 읽어요. 이 속성으로 맞추는 쪽이 나아요.'],
    demo: { html: LABELS, css: LABELS_CSS, base: 'text-align-last: justify', vals: [['inter-character', '글자 사이를 벌리기'], ['inter-word', '띄어쓰기만 벌리기'], ['none', '벌리지 않기'], ['auto', '브라우저에 맡기기 (초깃값)']] },
    syntax: 'auto | none | inter-word | inter-character', init: 'auto', inh: true, anim: false,
    see: ['text-align', 'text-align-last', 'letter-spacing', 'word-spacing', 'html:label'], kw: '양쪽 맞춤 글자 간격 균등 분할 이름표 너비 맞추기 배분 정렬 justify',
  },
  {
    id: 'ruby-overhang', name: 'ruby-overhang', ko: '덧말 걸치기', cat: 'text', lv: 3, kind: 'prop',
    easy: '한자 위의 덧말이 한자보다 길 때, 옆 글자 위까지 걸쳐도 되는지 정해요. 걸치면 글자 사이가 벌어지지 않고, 막으면 어느 글자의 덧말인지 또렷해요.',
    pro: '사파리 18.2(2024년 12월)와 크롬 151(2026년 7월)부터 되고, 파이어폭스는 아직 몰라서 늘 걸치지 않아요. auto 는 얼마나 걸칠지 브라우저가 정해요. spaces 는 띄어쓰기처럼 빈 곳 위로만 걸쳐요. none 은 spaces 의 옛 이름이라 크롬에서는 둘이 똑같아요. 사파리는 27.2 까지 spaces 를 모르고, none 이면 빈 곳 위로도 걸치지 않아요.',
    tips: ['옆 글자에도 덧말이 있으면 auto 여도 그 덧말과 겹치게 걸치지는 않아요.', '덧말이 길면 걸치기보다 letter-spacing 이나 font-size 로 덧말 자체를 줄이는 쪽이 읽기 쉬워요.'],
    demo: { html: OVER, css: OVER_CSS, vals: [['auto', '옆 글자 위로 걸치기 (초깃값)'], ['spaces', '빈 곳 위로만'], ['none', 'spaces 의 옛 이름']] },
    syntax: 'auto | spaces', init: 'auto', inh: true, anim: false, applies: '루비의 덧말 상자',
    see: ['ruby-position', 'html:ruby', 'html:rt', 'letter-spacing', 'text-spacing-trim'], kw: '루비 덧말 겹침 후리가나 한자 읽는 법 글자 벌어짐 간격 요미가나',
  },
  {
    id: 'baseline-source', name: 'baseline-source', ko: '어느 줄에 맞출지', cat: 'text', lv: 3, kind: 'prop', mdn: '',
    easy: '글 옆에 놓인 여러 줄짜리 상자를 첫 줄에 맞출지, 마지막 줄에 맞출지 정해요. 이름표 옆의 상자가 혼자 위로 솟아 보일 때 써요.',
    pro: '크롬 111(2023년 3월)과 파이어폭스 115(2023년 7월)부터 되고 사파리는 아직 몰라요. 글자가 앉는 선을 밑선(baseline)이라고 해요. auto 는 상자의 종류마다 달라요. inline-block 은 마지막 줄의 밑선을, inline-flex 와 inline-grid 는 첫 줄의 밑선을 써요. 그래서 display 만 바꿔도 상자가 위아래로 움직여요. first 와 last 는 종류와 상관없이 쓸 줄을 정해요.',
    tips: ['사파리까지 맞추려면 부모를 플렉스로 만들고 align-items: baseline 을 적어요. 첫 줄끼리 맞아요.', '크롬에서는 textarea 에도 통해서, 이름표를 적는 칸의 첫 줄에 맞출 수 있어요.'],
    demo: { html: BASE, css: BASE_CSS, base: 'display: inline-block', vals: [['first', '첫 줄에 맞추기'], ['last', '마지막 줄에 맞추기'], ['auto', '상자 종류에 맡기기 (초깃값)']] },
    syntax: 'auto | first | last', init: 'auto', inh: false, anim: false, applies: '인라인으로 놓인 inline-block · inline-flex 같은 상자',
    see: ['vertical-align', 'align-baseline', 'display-inline-block', 'display-inline-flex', 'align-items'], kw: '기준선 밑선 정렬 inline-block 위로 올라감 이름표 어긋남 첫 줄 맞춤 textarea 라벨',
  },

  // ─── 글꼴 ───
  {
    id: 'font-variant-emoji', name: 'font-variant-emoji', ko: '기호를 그림으로', cat: 'font', lv: 3, kind: 'prop',
    easy: '해, 우산, 비행기처럼 글자로도 그림으로도 그릴 수 있는 기호를 어느 쪽으로 보일지 정해요. 단추의 기호가 혼자 알록달록하게 나올 때 써요.',
    pro: '크롬 131(2024년 11월)과 파이어폭스 141(2025년 7월)부터 되고 사파리는 아직 몰라요. text 는 글자색을 따르는 한 가지 색으로, emoji 는 색이 든 그림으로 보여요. unicode 는 기호마다 유니코드가 정해 둔 쪽을 따라요. normal 은 브라우저와 글꼴에 맡겨서 기기마다 다를 수 있어요. 기호 뒤에 고르는 문자(U+FE0E, U+FE0F)를 붙여 두었으면 그쪽이 먼저예요.',
    tips: ['사파리까지 챙기려면 기호 뒤에 &#xFE0E; 를 붙여 글자로, &#xFE0F; 를 붙여 그림으로 정해요.', 'emoji 는 숫자와 # 의 모양까지 바꿀 수 있어요. 문단 말고 기호만 감싼 요소에 적어요.'],
    demo: { html: '<p class="box">☀ ☂ ✈ ☎ ⌛ ⌚</p>', css: '.box { margin: 0; color: #3451c6; font-size: 36px; }', vals: [['emoji', '색이 든 그림으로'], ['text', '글자처럼 한 가지 색으로'], ['unicode', '유니코드가 정한 대로'], ['normal', '브라우저에 맡기기 (초깃값)']] },
    syntax: 'normal | text | emoji | unicode', init: 'normal', inh: true, anim: false,
    see: ['html:char-emoji', 'html:char-weather', 'font-variant', 'font-family', 'content'], kw: '이모지 이모티콘 기호 색 흑백 글자로 보이기 특수 문자 변형 선택자 FE0F',
  },
  {
    id: '-webkit-font-smoothing', name: '-webkit-font-smoothing', ko: '맥의 글자 굵기', cat: 'font', lv: 3, kind: 'prop',
    easy: '맥에서 글자의 가장자리를 다듬는 방법을 바꿔요. 어두운 바탕의 흰 글자가 디자인보다 굵어 보일 때 antialiased 를 적으면 가늘어져요.',
    pro: '표준이 아니고 맥에서만 달라져요. 윈도우나 휴대폰에서는 적어도 그대로예요. 맥은 글자를 또렷하게 하려고 획을 조금 부풀려 그려요. antialiased 는 부풀리지 않아서 font-weight 가 같아도 더 가늘어 보여요. 파이어폭스의 이름은 -moz-osx-font-smoothing 이고 값은 grayscale 이에요. 128부터는 -webkit- 이름도 알아들어요. 보통 body 에 두 줄을 나란히 적어요.',
    tips: ['흰 바탕의 작은 글자는 가늘어지면 오히려 읽기 어려워요. 어두운 바탕에만 적는 방법도 있어요.', '윈도우와 맥에서 굵기가 달라 보이는 것은 이 속성이 아니라 글자를 그리는 방법이 달라서예요. 굵기를 정할 때는 두 컴퓨터에서 모두 봐요.'],
    demo: { html: SMOOTH, css: SMOOTH_CSS, base: '-webkit-font-smoothing: var(--smooth)', prop: '--smooth', vals: [['antialiased', '부풀리지 않고 가늘게'], ['auto', '맥이 하는 대로 (초깃값)']] },
    syntax: 'auto | none | antialiased | subpixel-antialiased', init: 'auto', inh: true, anim: false, mdn: 'Web/CSS/font-smooth',
    see: ['font-weight', 'text-rendering', 'font-family', '-webkit-text-stroke', 'idea-vendor-prefix'], kw: '맥 글자 굵기 폰트 두꺼움 얇게 안티앨리어싱 antialiased 윈도우 맥 차이 font-smooth 글씨 번짐',
  },
  {
    id: 'text-size-adjust', name: 'text-size-adjust', ko: '눕혀도 같은 글자 크기', cat: 'font', lv: 3, kind: 'prop',
    easy: '휴대폰을 눕히면 브라우저가 글자만 따로 키우기도 해요. 100% 를 적으면 키우지 않고 정한 크기 그대로 보여 줘요.',
    pro: '휴대폰의 크롬은 이 이름으로, 아이폰의 사파리와 휴대폰의 파이어폭스는 -webkit- 을 붙인 이름으로 알아들어요. 컴퓨터에서는 무엇을 적어도 그대로예요. 휴대폰 브라우저는 컴퓨터 화면에 맞춘 넓은 글을 읽기 좋게 하려고 글자를 저절로 키워요. none 과 100% 는 저절로 키우지 말라는 뜻이고, 다른 퍼센트는 font-size 에 그만큼을 곱해요. 파이어폭스는 퍼센트를 몰라서 none 만 통해요.',
    tips: ['html 에 text-size-adjust: 100% 를 적을 때는 -webkit- 을 붙인 것도 함께 적어요.', '컴퓨터 브라우저로는 확인할 수 없어요. 진짜 휴대폰을 눕혀서 봐요.'],
    demo: { html: TURN, css: TURN_CSS, base: '-webkit-text-size-adjust: var(--adjust); text-size-adjust: var(--adjust)', prop: '--adjust', vals: [['100%', '정한 크기 그대로'], ['130%', '늘 1.3배로'], ['auto', '브라우저가 키우기도 함 (초깃값)']] },
    syntax: 'auto | none | <percentage [0,∞]>', init: 'auto', inh: true, anim: true,
    see: ['font-size', 'html:meta-viewport', 'mq-orientation', 'idea-reset', 'idea-vendor-prefix'], kw: '가로 모드 글자 커짐 휴대폰 눕히면 글자 크기 모바일 폰트 커짐 webkit-text-size-adjust 자동 확대',
  },
  {
    id: 'math-style', name: 'math-style · math-depth', ko: '수식의 크기', cat: 'font', lv: 3, kind: 'prop', since: 2023,
    easy: '분수나 합 기호가 든 수식을 넉넉하게 펼칠지, 글줄 높이에 맞게 줄일지 정해요. 문장 속에 넣은 수식이 줄 사이를 벌려 놓을 때 compact 를 써요.',
    pro: '<math> 는 저절로 compact 가 되고, display="block" 을 적은 <math> 는 normal 이 돼요. compact 에서는 합 기호와 분수가 작아지고, 위아래에 있던 범위가 기호 옆으로 가요. math-depth 는 위첨자처럼 몇 겹 안쪽에 있는 글자인지 세는 속성이에요. font-size: math 와 함께 쓰면 한 겹 들어갈 때마다 글자가 작아져요. math-depth 는 사파리 26.4(2026년 3월)부터 돼요.',
    tips: ['따로 한 줄을 차지하는 수식이면 이 속성보다 <math display="block"> 을 적어요.', 'compact 로 줄인 분수는 글자가 아주 작아져요. 본문의 글자 크기를 넉넉하게 정해요.'],
    demo: { html: MEAN, css: MEAN_CSS, prop: 'math-style', vals: [['normal', '넉넉하게, 범위는 위아래에 (초깃값)'], ['compact', '줄 높이에 맞게 줄이기']] },
    syntax: 'normal | compact', init: 'normal', inh: true, anim: false, mdn: 'Web/CSS/math-style',
    see: ['html:math', 'html:math-display', 'html:math-munderover', 'html:math-mfrac', 'font-size'], kw: '수식 크기 분수 작게 시그마 범위 위치 MathML 수학 공식 줄 간격 벌어짐',
  },

  // ─── 배경 ───
  {
    id: 'background-position-x', name: 'background-position-x · background-position-y', ko: '배경 가로 세로 자리', cat: 'bg', lv: 3, kind: 'prop',
    easy: '배경 그림의 자리를 가로와 세로 따로 정해요. 세로 자리는 그대로 두고 가로만 옮길 때, background-position 을 통째로 다시 적지 않아도 돼요.',
    pro: '-x 에는 left, center, right 를, -y 에는 top, center, bottom 을 쓰고 둘 다 길이와 퍼센트를 받아요. 뒤에 background-position 을 적으면 둘 다 덮여요. 배경이 여러 장이면 그림 차례대로 쉼표로 나눠 적어요. right 20px 처럼 끝에서부터 재는 꼴은 크롬 144(2026년 1월)부터 돼요. 더 옛날 크롬까지 챙기려면 background-position: right 20px center 처럼 한꺼번에 적어요.',
    tips: ['아이콘을 한 장에 모은 그림에서는 줄을 -y 로 고정하고, 올렸을 때 -x 만 옮겨 다른 칸을 보여 줘요.', '퍼센트는 상자에서 그림을 뺀 남은 자리를 기준으로 재요. 그림이 상자와 같은 크기면 움직이지 않아요.'],
    demo: { html: '<div class="box"></div>', css: `.box { width: 230px; height: 112px; background-color: #eef0ff; background-image: url("${PIC}"); background-repeat: no-repeat; background-size: 104px; }`, base: 'background-position-y: bottom', prop: 'background-position-x', vals: [['right', '오른쪽 끝에'], ['right 20px', '오른쪽에서 20픽셀'], ['center', '가운데에'], ['30px', '왼쪽에서 30픽셀'], ['0%', '왼쪽 끝에 (초깃값)']] },
    syntax: '[ center | [ [ left | right ]? <length-percentage>? ]! ]#', init: '0%', inh: false, anim: true, mdn: 'Web/CSS/background-position-x',
    see: ['background-position', 'background-size', 'background-repeat', 'background', 'background-origin'], kw: '배경 위치 따로 가로만 세로만 스프라이트 배경 움직이기 position-x position-y',
  },

  // ─── 다루기 ───
  {
    id: '-webkit-tap-highlight-color', name: '-webkit-tap-highlight-color', ko: '누를 때 덧칠 색', cat: 'ui', lv: 3, kind: 'prop',
    easy: '휴대폰에서 링크나 단추를 누르면 그 위에 반투명한 색이 잠깐 덮여요. 그 색을 바꾸거나 없애요.',
    pro: '표준은 아니지만 휴대폰의 크롬과 사파리가 모두 알아들어요. 파이어폭스는 몰라요. 처음 색은 브라우저마다 다른 반투명 색이에요. 직접 만든 누름 효과와 겹쳐 지저분해 보일 때 transparent 로 없애요. 물려받는 속성이라 html 에 한 번 적으면 안의 링크와 단추에 모두 통해요.',
    tips: ['없앴으면 :active 로 누른 표시를 직접 만들어요. 아무 표시가 없으면 눌렸는지 알 수 없어요.', '마우스로 누를 때는 나오지 않아요. 진짜 휴대폰에서 손가락으로 눌러 봐요.'],
    demo: { html: TAP, css: TAP_CSS, base: '-webkit-tap-highlight-color: var(--tap)', prop: '--tap', vals: [['rgb(255 179 0 / 0.5)', '반투명한 노랑'], ['rgb(0 0 0 / 0.25)', '반투명한 검정'], ['transparent', '덧칠 없애기']] },
    syntax: '<color>', init: '브라우저마다 다른 반투명 색', inh: true, anim: false,
    see: ['active', 'touch-action', 'user-select', 'mq-hover', 'idea-vendor-prefix'], kw: '모바일 터치 색 파란 네모 회색 깜빡임 클릭 배경색 없애기 하이라이트 제거 눌림 표시',
  },
  {
    id: 'interactivity', name: 'interactivity', ko: '통째로 못 쓰게', cat: 'ui', lv: 3, kind: 'prop',
    easy: '상자와 그 안의 단추, 링크, 입력 칸을 한꺼번에 못 쓰게 해요. 한 장씩 넘기는 카드에서 화면 밖의 장을 잠글 때 써요.',
    pro: '크롬 135(2025년 4월)부터이고 사파리와 파이어폭스는 아직 몰라요. HTML 의 inert 속성이 하는 일을 CSS 로 해요. 누르기, 초점 받기, 글자 고르기, 페이지 안 찾기가 모두 막히고 화면 낭독기도 읽지 않아요. 안의 자식에게 auto 를 적어도 풀리지 않아요. @container 의 스크롤 상태와 함께 쓰면 지금 보이는 장만 쓸 수 있게 만들 수 있어요.',
    tips: ['생김새는 바뀌지 않아요. 잠긴 줄 알 수 있게 opacity 를 낮추거나 가려요.', '모든 브라우저에서 막아야 하면 HTML 의 inert 를 적어요.', '단추 하나만 못 쓰게 할 때는 disabled 가 맞아요.'],
    demo: { html: LOCK, css: LOCK_CSS, base: 'interactivity: var(--act)', prop: '--act', vals: [['inert', '안의 것까지 모두 잠그기'], ['auto', '평소대로 (초깃값)']] },
    syntax: 'auto | inert', init: 'auto', inh: true, anim: false,
    see: ['html:attr-inert', 'pointer-events', 'user-select', 'at-container-scroll-state', 'disabled', 'scroll-marker-group'], kw: '비활성화 클릭 막기 inert 초점 막기 탭 막기 모달 뒤 배경 잠그기 못 누르게',
  },
  {
    id: 'scroll-marker-group', name: 'scroll-marker-group', ko: '넘기는 점의 자리', cat: 'ui', lv: 3, kind: 'prop',
    easy: '옆으로 넘기는 카드에 몇 번째인지 알려 주는 점이 놓일 자리를 만들어요. 점을 누르면 그 카드로 넘어가요. 자바스크립트가 없어도 돼요.',
    pro: '크롬 135(2025년 4월)부터이고 사파리와 파이어폭스는 아직 몰라요. 스크롤 상자에 적으면 점을 모아 두는 ::scroll-marker-group 이 생겨요. before 면 상자 앞에, after 면 상자 뒤에 놓여요. 크롬 154부터는 after tabs 처럼 적어 점을 탭으로 삼을 수 있고, 안 적으면 링크(links)예요. 점은 카드마다 ::scroll-marker 에 content 를 적어야 하나씩 생겨요. 모르는 브라우저에서는 점만 없고 손가락으로 넘기기는 그대로 돼요.',
    tips: ['점 묶음은 스크롤 상자의 안이 아니라 바로 옆에 생겨요. 그래서 함께 굴러가거나 잘리지 않아요.', 'before 와 after 는 Tab 이 가는 차례도 정해요. after 면 카드를 지난 다음 점으로 가요.'],
    demo: { html: DOTS, css: DOTS_CSS, vals: [['after', '상자 뒤(아래)에 두기'], ['before', '상자 앞(위)에 두기'], ['none', '만들지 않기 (초깃값)']] },
    syntax: 'none | [ [ before | after ] || [ links | tabs ] ]', init: 'none', inh: false, anim: false, applies: '스크롤 상자',
    see: ['scroll-marker', 'scroll-button', 'scroll-snap-type', 'scroll-snap-align', 'overflow-x', 'js:make-carousel'], kw: '캐러셀 점 페이지 표시 인디케이터 슬라이드 dots 카드 넘기기 자바스크립트 없이',
  },
  {
    id: 'scroll-initial-target', name: 'scroll-initial-target', ko: '처음 보일 자리', cat: 'ui', lv: 3, kind: 'prop', mdn: '',
    easy: '스크롤 상자가 처음 나올 때부터 이 요소가 보이게 미리 굴려 둬요. 긴 시간표를 지금 시각부터 보여 주거나, 대화창을 마지막 글부터 보여 줄 때 써요.',
    pro: '크롬 133(2025년 2월)부터이고 사파리와 파이어폭스는 아직 몰라요. 스크롤 상자가 아니라 보이고 싶은 요소에 적어요. nearest 는 이 요소를 감싼 가장 가까운 스크롤 상자에서 쓴다는 뜻이에요. 세로로 굴리는 상자에서는 요소가 맨 위에 와요. 여러 요소에 적으면 HTML 에 먼저 적힌 것을 골라요. 상자가 나온 뒤에 값을 바꿔도 아직 굴린 적이 없으면 그 자리로 옮겨 가고, 한 번 굴린 뒤에는 움직이지 않아요.',
    tips: ['다른 브라우저까지 챙기려면 자바스크립트의 scrollIntoView() 로 굴려요.', ':last-child 에 적어 두면 새 글이 올 때마다 따라 내려가지만, 한 번이라도 굴리고 나면 멈춰요. 늘 따라가게 하려면 자바스크립트로 굴려요.'],
    demo: { html: NOW, css: NOW_CSS, vals: [['nearest', '이 줄부터 보이기'], ['none', '맨 위부터 보이기 (초깃값)']] },
    syntax: 'none | nearest', init: 'none', inh: false, anim: false,
    see: ['js:scroll-into-view', 'scroll-snap-align', 'scroll-margin', 'overflow-anchor', 'scroll-behavior'], kw: '스크롤 시작 위치 처음부터 아래로 채팅 맨 아래 시간표 현재 시각 가운데부터 보이기',
  },

  // ─── 플렉스 ───
  {
    id: 'reading-flow', name: 'reading-flow', ko: 'Tab 이 가는 차례', cat: 'flex', lv: 3, kind: 'prop',
    easy: '플렉스나 그리드에서 자리를 옮기면 보이는 차례와 Tab 키가 가는 차례가 어긋나요. 부모에 이 속성을 적으면 초점이 보이는 차례대로 가요.',
    pro: '크롬 137(2025년 5월)부터이고 사파리와 파이어폭스는 아직 몰라요. flex-visual 은 눈에 보이는 차례를, flex-flow 는 플렉스가 놓는 방향을 따라가요. row-reverse 에서 둘이 달라져요. 그리드에는 grid-rows, grid-columns, grid-order 를 써요. 자식에게 reading-order 로 수를 적으면 작은 수부터 가요. 초점뿐 아니라 화면 낭독기가 읽는 차례도 함께 바뀌어요.',
    tips: ['모르는 브라우저는 HTML 에 적힌 차례로 가요. 그 차례로 읽어도 말이 통하게 HTML 부터 맞춰요.', 'tabindex 에 양수를 적어 맞추지 않아요. 페이지 전체의 차례가 꼬여요.'],
    demo: { html: FLOW, css: FLOW_CSS, base: 'reading-flow: var(--flow)', prop: '--flow', vals: [['flex-visual', '보이는 차례대로'], ['normal', 'HTML 차례대로 (초깃값)']] },
    syntax: 'normal | source-order | flex-visual | flex-flow | grid-rows | grid-columns | grid-order', init: 'normal', inh: false, anim: false, applies: '블록, 플렉스, 그리드 컨테이너',
    see: ['order', 'flex-direction', 'html:idea-focus-order', 'html:attr-tabindex', 'grid-auto-flow', 'idea-focus-ring'], kw: '탭 순서 포커스 순서 order 접근성 키보드 이동 읽는 순서 reading-order 화면 순서',
  },

  // ─── 배치 ───
  {
    id: 'column-fill', name: 'column-fill', ko: '단 채우는 법', cat: 'layout', lv: 3, kind: 'prop',
    easy: '글을 여러 단으로 나눌 때 단마다 고르게 나눌지, 앞 단부터 끝까지 채울지 정해요. 신문처럼 첫 단을 다 채우고 다음 단으로 넘길 때 auto 를 써요.',
    pro: '처음 값 balance 는 단의 길이를 되도록 같게 맞춰요. 그래서 상자가 높으면 아래가 비어요. auto 는 앞 단을 상자 높이까지 채운 다음 넘어가요. 높이를 정하지 않으면 크롬과 파이어폭스는 글을 첫 단에 모두 넣고, 사파리는 고르게 나눠요. auto 는 꼭 height 와 함께 적어요. balance-all 은 인쇄한 쪽마다 고르게 나누라는 값인데 아직 아는 브라우저가 없어요.',
    tips: ['높이를 정한 상자보다 글이 많으면 단이 오른쪽에 더 생겨 상자 밖으로 나가요.', 'column-span: all 로 가로지르는 제목의 앞쪽 글은 auto 를 적어도 고르게 나뉘어요.'],
    demo: { html: FILL, css: FILL_CSS, vals: [['auto', '앞 단부터 가득 채우기'], ['balance', '단마다 고르게 (초깃값)']] },
    syntax: 'auto | balance | balance-all', init: 'balance', inh: false, anim: false, applies: '다단 컨테이너',
    see: ['columns', 'column-count', 'column-span', 'break-inside', 'column-rule'], kw: '다단 높이 신문 단 채우기 첫 단부터 균형 단 길이 다름 빈 공간 컬럼',
  },
] satisfies CssEntry[]
